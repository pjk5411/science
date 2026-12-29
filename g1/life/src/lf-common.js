/* ============================================================
   생물의 구성과 다양성 단원 공통 그림 도구 (다른 단원과 같은 화풍·같은 규칙)
   - 그림은 모두 코드(canvas)로 그린다. 출판사 그림·사진은 쓰지 않는다.
   - 크기·거리·시간을 과장하면 화면에 밝힌다. 만든 수치는 「예시」라고 쓴다.
   - 색만으로 구분하지 않고 이름을 함께 쓴다.
   ============================================================ */
var FONT_SET=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'font');
function bigFont(c){Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*(1.2+.25*Math.min(1,Math.max(0,(.9-Math.min(innerWidth/1920,innerHeight/1080))/.3)))):n)+'px'}))}});return c}
/* 한 자리에 겹친 단계 카드: 다음 단계 카드가 나오면 앞 카드는 숨김 (오른쪽 칸 높이를 줄여 아래 쪽수·도구 버튼과 겹치지 않게) */
(function(){var st=document.createElement('style');st.textContent='.stslot>.st[data-s="2"].on~.st[data-s="1"]{opacity:0!important}';document.head.appendChild(st)})();
/* 그림 해상도: 실제로 보이는 픽셀만큼만 (너무 크게 그리면 태블릿·폰에서 버벅임) */
function rxD(cv){var k=+(cv.dataset&&cv.dataset.sc)||1,s=Math.min(Math.max(innerWidth,screen.width||0)/1920,Math.max(innerHeight,screen.height||0)/1080)||1;return Math.max(1,Math.min(2,(window.devicePixelRatio||1)*s*k*1.1))}
(function(){var st=document.createElement('style');st.textContent='.scene:not(#sc-end) .st{transition:none!important;transform:none!important}';document.head.appendChild(st)})();
/* 태블릿에서 제목이 커져도 그림(y 208)에 가려지지 않게 제목 묶음을 위로 (2026-12-22) */
(function(){var st=document.createElement('style');st.textContent='.scene:has(canvas[style*="top:208px"]) .head,.scene:has(canvas[style*="top: 208px"]) .head,.scene:has(canvas[style*="top:226px"]) .head,.scene:has(canvas[style*="top: 226px"]) .head{top:56px}';document.head.appendChild(st)})();
function hiDPI(cv,w,h){var d=rxD(cv),k=+(cv.dataset&&cv.dataset.sc)||1;cv.width=Math.round(w*d);cv.height=Math.round(h*d);cv.style.width=w*k+'px';cv.style.height=h*k+'px';var c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return bigFont(c)}
function randn(){var u=1-Math.random(),v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(6.283185*v)}
function rr(c,x,y,w,h,r,fill){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}}
function dot(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,6.2832);c.fill()}
function arrow(c,x1,y1,x2,y2,col,w){w=w||5;var L=Math.hypot(x2-x1,y2-y1);if(L<2)return;var ux=(x2-x1)/L,uy=(y2-y1)/L,h=Math.min(L*.42,Math.max(9,w*2.3)),hw=h*.5,bx=x2-ux*h,by=y2-uy*h;
  c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(bx,by);c.stroke();c.fillStyle=col;c.beginPath();c.moveTo(x2,y2);c.lineTo(bx-uy*hw,by+ux*hw);c.lineTo(bx+uy*hw,by-ux*hw);c.fill()}
function label(c,s,x,y,col,px,al,wt){c.fillStyle=col||'#f5f5f7';c.font=(wt||700)+' '+(px||26)+'px Pretendard Variable, system-ui';c.textAlign=al||'center';c.fillText(s,x,y)}
function tag(c,s,x,y,col,sz,bg){sz=sz||20;c.font='700 '+sz+'px Pretendard Variable, system-ui';var w=c.measureText(s).width+22,z=parseFloat((/([\d.]+)px/.exec(c.font)||[0,sz])[1]);c.fillStyle=bg||'rgba(15,15,20,.75)';c.beginPath();c.roundRect(x-w/2,y-z*1.02,w,z*1.5,9);c.fill();label(c,s,x,y,col,sz)}
function sparkles(c,W,H,t,n,col,seed){for(var i=0;i<n;i++){var a=(((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)+(seed||0))%1),b=(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1),x=a*W,y=(H*(1-((t*.05+b)%1))),s=1.5+3*Math.abs(Math.sin(t*2+i));c.globalAlpha=.2+.5*Math.abs(Math.sin(t*1.3+i));dot(c,x,y,s,col||'#fff')}c.globalAlpha=1}

/* ============================================================
   첫 장면(표지) 모션그래픽 · 정리 장면 모션
   - 차시 sims 에서 COVER = function(c,W,H,t){...} 를 정하면 표지 뒤 캔버스(1920×1080)에 그린다
   - END = [function(c,w,h,t){...}, ...] 를 정하면 정리 장면의 canvas.endc 마다 그린다
   ============================================================ */
var COVER=null,END=[];
/* 정리 카드: 멈춘 그림 위에 짧은 반복 강조 동작을 덧그림 (2026-12-29 점검). 쓰는 법: EndFx.add(카드 번호(0부터), function(c,w,h,t){...}) */
var EndFx={
  k:function(t,n,p){return Math.floor(t/(p||1.6))%n},
  ring:function(c,x,y,r,t,col){var u=(t*.9)%1;c.lineWidth=4;c.strokeStyle=col||'#ffd60a';c.globalAlpha=.55+.45*Math.sin(t*5);c.beginPath();c.arc(x,y,r,0,6.2832);c.stroke();c.globalAlpha=.8*(1-u);c.beginPath();c.arc(x,y,r+12*u,0,6.2832);c.stroke();c.globalAlpha=1},
  box:function(c,x,y,bw,bh,t,col){c.globalAlpha=.6+.4*Math.sin(t*5);c.lineWidth=5;c.strokeStyle=col||'#ffd60a';c.beginPath();c.roundRect(x,y,bw,bh,12);c.stroke();c.globalAlpha=1},
  flow:function(c,pts,t,p,col){var i,d=[],L=0;for(i=1;i<pts.length;i++){d.push(Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));L+=d[i-1]}var s=((t/(p||2))%1)*L;for(i=0;i<d.length-1&&s>d[i];i++)s-=d[i];var a=pts[i],b=pts[i+1],f=d[i]?Math.min(1,s/d[i]):0;c.fillStyle=col||'#fff';c.shadowColor=col||'#fff';c.shadowBlur=18;c.beginPath();c.arc(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,7,0,6.2832);c.fill();c.shadowBlur=0},
  add:function(i,fx){var f=END[i];if(!f)return;END[i]=function(c,w,h,t){f(c,w,h,t);c.save();fx(c,w,h,t);c.restore()}}
};
function runScenes(){
  var cv=$('#coverCv');if(cv&&COVER){var c=hiDPI(cv,1920,1080),rf=0,t0=0;
    function lp(ts){if(!t0)t0=ts;COVER(c,1920,1080,(ts-t0)/1000);rf=requestAnimationFrame(lp)}
    reg('sc-cover',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
  var ec=$$('#sc-end canvas.endc');if(ec.length&&END.length){var cs=ec.map(function(e){return hiDPI(e,+e.dataset.w,+e.dataset.h)}),rf2=0;
    function lp2(ts){cs.forEach(function(c,i){var e=ec[i];if(!e.__t0)e.__t0=ts;var t=(ts-e.__t0)/1000;if(END[i]){c.save();c.clearRect(0,0,+e.dataset.w,+e.dataset.h);END[i](c,+e.dataset.w,+e.dataset.h,t);c.restore()}});rf2=requestAnimationFrame(lp2)}
    reg('sc-end',{enter:function(){ec.forEach(function(e){e.__t0=0});if(typeof window.END_ENTER==='function')window.END_ENTER();cancelAnimationFrame(rf2);rf2=requestAnimationFrame(lp2)},leave:function(){cancelAnimationFrame(rf2)}})}
}
