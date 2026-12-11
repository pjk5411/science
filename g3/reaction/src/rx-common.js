/* ============================================================
   화학 반응 단원 공통 그림 도구 (다른 단원과 같은 화풍·같은 규칙)
   - 그림은 모두 코드(canvas)로 그린다. 출판사 그림·사진은 쓰지 않는다.
   - 입자 모형: 산소 원자 O = 빨강, 수소 원자 H = 흰색, 탄소 원자 C = 회색. 항상 글자를 함께 쓴다.
   - 조작해도 원자의 종류와 수는 변하지 않는다.
   ============================================================ */
var FONT_SET=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'font');
function bigFont(c){Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.2):n)+'px'}))}});return c}
function hiDPI(cv,w,h){var d=Math.min(2,(window.devicePixelRatio||1))*1.25;cv.width=Math.round(w*d);cv.height=Math.round(h*d);cv.style.width=w+'px';cv.style.height=h+'px';var c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return bigFont(c)}
function randn(){var u=1-Math.random(),v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(6.283185*v)}
function rr(c,x,y,w,h,r,fill){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}}
function dot(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,6.2832);c.fill()}
function arrow(c,x1,y1,x2,y2,col,w){w=w||5;var L=Math.hypot(x2-x1,y2-y1);if(L<2)return;var ux=(x2-x1)/L,uy=(y2-y1)/L,h=Math.min(L*.42,Math.max(9,w*2.3)),hw=h*.5,bx=x2-ux*h,by=y2-uy*h;
  c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(bx,by);c.stroke();c.fillStyle=col;c.beginPath();c.moveTo(x2,y2);c.lineTo(bx-uy*hw,by+ux*hw);c.lineTo(bx+uy*hw,by-ux*hw);c.fill()}
function label(c,s,x,y,col,px,al,wt){c.fillStyle=col||'#f5f5f7';c.font=(wt||700)+' '+(px||26)+'px Pretendard Variable, system-ui';c.textAlign=al||'center';c.fillText(s,x,y)}
function tag(c,s,x,y,col,sz,bg){sz=sz||20;c.font='700 '+sz+'px Pretendard Variable, system-ui';var w=c.measureText(s).width+22;c.fillStyle=bg||'rgba(15,15,20,.75)';c.beginPath();c.roundRect(x-w/2,y-sz*1.02,w,sz*1.5,9);c.fill();label(c,s,x,y,col,sz)}
function sparkles(c,W,H,t,n,col,seed){for(var i=0;i<n;i++){var a=(i*97.13+(seed||0))%1,b=(i*61.7)%1,x=a*W,y=(H*(1-((t*.05+b)%1))),s=1.5+3*Math.abs(Math.sin(t*2+i));c.globalAlpha=.2+.5*Math.abs(Math.sin(t*1.3+i));dot(c,x,y,s,col||'#fff')}c.globalAlpha=1}

/* ============================================================
   첫 장면(표지) 모션그래픽 · 정리 장면 모션
   - 차시 sims 에서 COVER = function(c,W,H,t){...} 를 정하면 표지 뒤 캔버스(1920×1080)에 그린다
   - END = [function(c,w,h,t){...}, ...] 를 정하면 정리 장면의 canvas.endc 마다 그린다
   ============================================================ */
var COVER=null,END=[];
/* 정리 카드(모든 차시 공통): 처음엔 모두 닫힘 · 다음에 누를 카드는 노란 테두리가 깜박 · 뒤 카드는 흐리게 · 누를 때마다 하나씩 */
function endCards(){
  var box=$('#endCards');if(!box)return;var cards=$$('.ec',box),shown=0;
  function paint(){
    cards.forEach(function(cd,i){var on=i<shown;
      if(on&&!cd.classList.contains('on')){var cv=cd.querySelector('canvas.endc');if(cv)cv.__t0=0}
      cd.classList.toggle('on',on);cd.classList.toggle('nxt',i===shown);cd.classList.toggle('lock',i>shown)});
    var h=$('#endHint');if(h)h.textContent=shown>=cards.length?'모두 열었어요':'노란 카드를 눌러요 ('+shown+' / '+cards.length+')';
  }
  box.addEventListener('click',function(e){if(e.target.closest('.ec')&&shown<cards.length){shown++;paint()}});
  window.END_ENTER=function(){shown=0;paint()};paint();
}
function runScenes(){
  endCards();
  var cv=$('#coverCv');if(cv&&COVER){var c=hiDPI(cv,1920,1080),rf=0,t0=0;
    function lp(ts){if(!t0)t0=ts;COVER(c,1920,1080,(ts-t0)/1000);rf=requestAnimationFrame(lp)}
    reg('sc-cover',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
  var ec=$$('#sc-end canvas.endc');if(ec.length&&END.length){var cs=ec.map(function(e){return hiDPI(e,+e.dataset.w,+e.dataset.h)}),rf2=0;
    function lp2(ts){cs.forEach(function(c,i){var e=ec[i];if(!e.__t0)e.__t0=ts;var t=(ts-e.__t0)/1000;if(END[i]){c.save();c.clearRect(0,0,+e.dataset.w,+e.dataset.h);END[i](c,+e.dataset.w,+e.dataset.h,t);c.restore()}});rf2=requestAnimationFrame(lp2)}
    reg('sc-end',{enter:function(){ec.forEach(function(e){e.__t0=0});if(typeof window.END_ENTER==='function')window.END_ENTER();cancelAnimationFrame(rf2);rf2=requestAnimationFrame(lp2)},leave:function(){cancelAnimationFrame(rf2)}})}
}
