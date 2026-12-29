/* ============================================================
   전기 단원 공통 그림 도구 (열 단원 heat-common.js 와 같은 화풍·같은 규칙)
   - 그림은 모두 코드(SVG/canvas)로 그린다. 출판사 그림·사진은 쓰지 않는다.
   - 전하는 늘 같은 약속으로 그린다: (+)전기 = 주황·빨강, (−)전기 = 하늘·파랑.
   - 도체 안에서 실제로 움직이는 것은 전자(−)뿐이다. 원자핵(+)은 제자리에 그린다.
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
function sparkles(c,W,H,t,n,col,seed){for(var i=0;i<n;i++){var a=(((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)+(seed||0))%1),b=(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1),x=a*W,y=(H*(1-((t*.05+b)%1))),s=1.5+3*Math.abs(Math.sin(t*2+i));c.globalAlpha=.2+.5*Math.abs(Math.sin(t*1.3+i));dot(c,x,y,s,col||'#fff')}c.globalAlpha=1}

/* 전하 표시: 원 안에 + 또는 − */
function chg(c,x,y,r,sign,col){
  var pos=sign>0;
  col=col||(pos?'#FF6A3D':'#3FA9FF');
  c.beginPath();c.arc(x,y,r,0,6.2832);c.fillStyle=pos?'rgba(255,106,61,.18)':'rgba(63,169,255,.18)';c.fill();
  c.strokeStyle=col;c.lineWidth=Math.max(2,r*.16);c.stroke();
  c.strokeStyle=col;c.lineWidth=Math.max(2.4,r*.22);c.lineCap='round';
  c.beginPath();c.moveTo(x-r*.48,y);c.lineTo(x+r*.48,y);c.stroke();
  if(pos){c.beginPath();c.moveTo(x,y-r*.48);c.lineTo(x,y+r*.48);c.stroke()}
}
/* 빨대 (가운데 cx,cy 에서 ang 만큼 기울어진 막대) · col 은 빨대 색 */
function strawBar(c,cx,cy,L,th,ang,col,glow){
  c.save();c.translate(cx,cy);c.rotate(ang);
  if(glow){c.shadowColor=col;c.shadowBlur=glow}
  var g=c.createLinearGradient(0,-th/2,0,th/2);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(.35,col);g.addColorStop(1,col);
  rr(c,-L/2,-th/2,L,th,th/2,g);
  c.shadowBlur=0;
  c.strokeStyle='rgba(0,0,0,.22)';c.lineWidth=2;c.beginPath();c.roundRect(-L/2,-th/2,L,th,th/2);c.stroke();
  c.fillStyle='rgba(255,255,255,.35)';rr(c,-L/2+18,-th*.3,L-40,th*.16,th*.08,'rgba(255,255,255,.35)');
  c.restore();
}
/* 플라스틱 통 (위에서 본 모습) · 가운데 cx,cy 반지름 r */
function cupTop(c,cx,cy,r){
  c.save();
  var g=c.createRadialGradient(cx-r*.3,cy-r*.35,r*.1,cx,cy,r);
  g.addColorStop(0,'rgba(150,205,255,.30)');g.addColorStop(.75,'rgba(120,180,240,.16)');g.addColorStop(1,'rgba(90,150,220,.10)');
  c.beginPath();c.arc(cx,cy,r,0,6.2832);c.fillStyle=g;c.fill();
  c.strokeStyle='rgba(190,225,255,.78)';c.lineWidth=5;c.stroke();
  c.beginPath();c.arc(cx,cy,r*.9,0,6.2832);c.strokeStyle='rgba(190,225,255,.35)';c.lineWidth=2;c.stroke();
  c.beginPath();c.arc(cx-r*.34,cy-r*.36,r*.34,-2.5,-1.2);c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=6;c.lineCap='round';c.stroke();
  c.restore();
}
/* 털가죽 · 가운데 cx,cy, 폭 w, 높이 h */
function furPatch(c,cx,cy,w,h,t){
  var n=14,r=Math.min(w,h)*.21;
  c.save();c.translate(cx,cy);c.rotate(-.10);
  for(var i=0;i<n;i++){var a=i/n*6.2832,px=Math.cos(a)*w*.40,py=Math.sin(a)*h*.40;
    c.fillStyle=i%2?'#9a6d3f':'#87603a';
    c.beginPath();c.arc(px,py,r,0,6.2832);c.fill()}
  c.fillStyle='#b08a58';
  c.beginPath();c.ellipse(0,0,w*.40,h*.40,0,0,6.2832);c.fill();
  c.fillStyle='rgba(255,236,205,.16)';
  c.beginPath();c.ellipse(-w*.12,-h*.14,w*.19,h*.17,0,0,6.2832);c.fill();
  c.fillStyle='rgba(255,255,255,.10)';
  c.beginPath();c.ellipse(w*.10,h*.10,w*.13,h*.11,0,0,6.2832);c.fill();
  c.restore();
}
/* 빗 (머리 빗) · 가운데 cx,cy 에서 ang 만큼 기울어짐 · teeth 아래쪽 */
function comb(c,cx,cy,len,ang){
  c.save();c.translate(cx,cy);c.rotate(ang);
  var hh=42;
  var g=c.createLinearGradient(0,-hh/2,0,hh/2);g.addColorStop(0,'#e8eef5');g.addColorStop(.45,'#c9d6e4');g.addColorStop(1,'#9fb0c2');
  rr(c,-len/2,-hh/2,len,hh,14,g);
  c.strokeStyle='rgba(20,30,45,.35)';c.lineWidth=2.5;c.beginPath();c.roundRect(-len/2,-hh/2,len,hh,14);c.stroke();
  var n=Math.round(len/22),tw=(len-30)/n;
  for(var i=0;i<n;i++){var x=-len/2+15+i*tw+tw*.2;
    c.fillStyle='#c3d1e0';rr(c,x,hh/2-3,tw*.62,52,5,'#c3d1e0');
    c.strokeStyle='rgba(20,30,45,.25)';c.lineWidth=1.6;c.beginPath();c.roundRect(x,hh/2-3,tw*.62,52,5);c.stroke()}
  c.restore();
}
/* 전기력 화살표 + 이름표 · x1,y1 에서 x2,y2 방향 */
function forceArrow(c,x1,y1,x2,y2,txt){arrow(c,x1,y1,x2,y2,'#FFD60A',9);var mx=(x1+x2)/2,my=(y1+y2)/2;tag(c,txt,mx,my-34,'#FFD60A',26)}

/* ============================================================
   첫 장면(표지) 모션그래픽 · 정리 장면 모션
   - 차시 sims 에서 COVER = function(c,W,H,t){...} 를 정하면 표지 뒤 캔버스(1920×1080)에 그린다
   - END = [function(c,w,h,t){...}, ...] 를 정하면 정리 장면의 canvas.endc 마다 그린다
   ============================================================ */
var COVER=null,END=[];
function runScenes(){
  var cv=$('#coverCv');if(cv&&COVER){var c=hiDPI(cv,1920,1080),rf=0,t0=0;
    function lp(ts){if(!t0)t0=ts;COVER(c,1920,1080,(ts-t0)/1000);rf=requestAnimationFrame(lp)}
    reg('sc-cover',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
  var ec=$$('#sc-end canvas.endc');if(ec.length&&END.length){var cs=ec.map(function(e){return hiDPI(e,+e.dataset.w,+e.dataset.h)}),rf2=0;
    function lp2(ts){cs.forEach(function(c,i){var e=ec[i];if(!e.__t0)e.__t0=ts;var t=(ts-e.__t0)/1000;if(END[i]){c.save();c.clearRect(0,0,+e.dataset.w,+e.dataset.h);END[i](c,+e.dataset.w,+e.dataset.h,t);c.restore()}});rf2=requestAnimationFrame(lp2)}
    reg('sc-end',{enter:function(){ec.forEach(function(e){e.__t0=0});if(typeof window.END_ENTER==='function')window.END_ENTER();cancelAnimationFrame(rf2);rf2=requestAnimationFrame(lp2)},leave:function(){cancelAnimationFrame(rf2)}})}
}
