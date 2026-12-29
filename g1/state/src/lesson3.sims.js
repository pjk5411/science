/* 물질의 상태 변화 3차시 「세 가지 상태」 · 장면 그림과 실험 연결
   실험: st3-core.js 의 ST3.createPour (용기 옮기기) · ST3.createLens (입자 렌즈) · ST3.createDraw (입자 모형 그리기)
   과학 약속: 고체·액체·기체의 구별은 모양·부피(눈에 보이는 모습)와 입자 사이 거리·배열·움직임(입자 모형).
   세 상태 모형 모두 같은 입자 36개(또는 12개), 같은 크기·색. 평균 빠르기는 같게 그렸다(같은 온도).
   소금 가루는 알갱이 하나가 고체. 크기·기체의 듬성한 정도는 과장(화면에 밝힘). 분자라는 말은 쓰지 않는다.
   이 차시에서 다루지 않음: 상태 변화(4차시), 열의 출입(6·7차시), 기체 압력 정량·단위, 분자, 고체·액체 부피 비교(물의 예외).
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make,onStep){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 줄인 만큼 그림 속 글자(30px 이하)는 ×1.28 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.28):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:26px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight});
    rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);if(core.down(p[0],p[1])){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  core.draw(c);
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s,instant){if(onStep)onStep(core,s,instant);core.draw(c)}});
  return core;
}
bindLab('sc-pour','#pourCv','#pourLog','#pourRe',function(){return ST3.createPour()});
bindLab('sc-lens','#lensCv','#lensLog','#lensRe',function(){return ST3.createLens()});
bindLab('sc-draw','#drawCv','#drawLog','#drawRe',function(){return ST3.createDraw()});
}catch(e){console.error(e)}

try{
var TAU2=6.2832;
function cl2(v,a,b){return Math.max(a,Math.min(b,v))}

/* ---------- 얼음 탄산음료 컵 (옆에서 본 모습) · 도입과 표지가 같이 씀 · 입자·상태 이름은 그리지 않음 ---------- */
var BUB=[];for(var bi=0;bi<46;bi++)BUB.push({x:(((Math.abs(Math.sin(bi*12.9898+4.1)*43758.5453)%1)*100))/100,p:(((Math.abs(Math.sin(bi*78.233+1.3)*24634.6345)%1)*100))/100,s:.6+(bi*29%10)/14,w:(bi*13%7)});
function sodaCup(c,x,y,sc,t,lab){
  c.save();c.translate(x,y);c.scale(sc,sc);
  /* 컵 (위 넓고 아래 좁음) */
  var TW=230,BW=170,CH=420;
  c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(0,CH+10,BW+30,18,0,0,TAU2);c.fill();
  /* 음료 */
  var g=c.createLinearGradient(0,40,0,CH);g.addColorStop(0,'rgba(222,140,60,.92)');g.addColorStop(1,'rgba(168,84,28,.95)');
  c.fillStyle=g;c.beginPath();c.moveTo(-TW+12,56);c.lineTo(TW-12,56);c.lineTo(BW-8,CH-6);c.lineTo(-BW+8,CH-6);c.closePath();c.fill();
  c.fillStyle='rgba(255,230,190,.8)';c.beginPath();c.ellipse(0,56,TW-12,10,0,0,TAU2);c.fill();
  /* 기포 (줄기에서 위로 올라감) */
  BUB.forEach(function(b){var u=((t*.16*b.s+b.p)%1),yy=CH-20-u*(CH-80),xx=(-1+2*b.x)*(BW+(TW-BW)*u*.9-34)+Math.sin(t*3+b.w)*6,r=3+4*b.s*(.6+u*.6);
    c.fillStyle='rgba(255,245,225,'+(.35+.4*(1-u))+')';c.beginPath();c.arc(xx,yy,r,0,TAU2);c.fill();c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=1.2;c.stroke()});
  /* 얼음 */
  [[-110,70,92,86,-.12],[10,78,100,92,.1],[100,64,86,82,-.2],[-30,150,88,80,.18]].forEach(function(q,k){c.save();c.translate(q[0],q[1]+Math.sin(t*1.4+k*2)*4);c.rotate(q[4]+Math.sin(t*.9+k)*.05);
    c.fillStyle='rgba(210,238,252,.72)';rr(c,-q[2]/2,-q[3]/2,q[2],q[3],14);c.fill();c.fillStyle='rgba(255,255,255,.55)';rr(c,-q[2]/2+9,-q[3]/2+9,16,q[3]-24,7);c.fill();c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=3;rr(c,-q[2]/2,-q[3]/2,q[2],q[3],14);c.stroke();c.restore()});
  /* 컵 유리 */
  c.strokeStyle='rgba(235,245,255,.9)';c.lineWidth=9;c.lineJoin='round';c.beginPath();c.moveTo(-TW,40);c.lineTo(-BW,CH);c.lineTo(BW,CH);c.lineTo(TW,40);c.stroke();
  c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=5;c.beginPath();c.moveTo(-TW+30,70);c.lineTo(-BW+22,CH-40);c.stroke();
  /* 빨대 */
  c.strokeStyle='#e0554b';c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(90,-90);c.lineTo(50,CH-60);c.stroke();c.strokeStyle='#fff';c.lineWidth=14;c.setLineDash([16,22]);c.beginPath();c.moveTo(90,-90);c.lineTo(50,CH-60);c.stroke();c.setLineDash([]);
  c.restore();
}
/* 도입 */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function draw(t){now=t;c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a2433');g.addColorStop(1,'#0e1622');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.fillStyle='#2b3342';c.fillRect(0,640,W,120);
    sodaCup(c,560,150,1.12,t);
    if(st>=2){tag(c,'얼음',250,330,'#cfeaff',26);tag(c,'탄산음료',250,560,'#ffd0a0',26);tag(c,'기포',900,600,'#fff3d6',26)}
    if(st>=3){tag(c,'컵 위쪽의 빈 곳',330,200,'#c8d2dc',24)}
    if(st>=4)tag(c,'고체·액체·기체 중 어느 상태일까?',560,720,'#ffd60a',28);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* 개념 · 세 가지 상태 모형 나란히 (단계마다 한 칸씩) */
(function(){
  var cv=$('#concCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,lt=0,st=0,M=null;
  var BX=[{x:20,k:'solid',n:'고체',col:'#9fd3ff'},{x:390,k:'liquid',n:'액체',col:'#ffd60a'},{x:760,k:'gas',n:'기체',col:'#7cf29a'}],BW=340,BY=110,BH=520;
  function make(){M=BX.map(function(b){var m=ST3.stateCloud({x0:b.x+8,y0:BY+8,x1:b.x+BW-8,y1:BY+BH-8},b.k);m.track();return m})}
  make();
  function draw(){c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    BX.forEach(function(b,i){
      if(st<=i){c.fillStyle='rgba(255,255,255,.04)';rr(c,b.x,BY,BW,BH,14);c.fill();label(c,'?',b.x+BW/2,BY+BH/2+30,'rgba(255,255,255,.3)',110,'center',900);return}
      c.fillStyle='rgba(150,170,190,.07)';rr(c,b.x,BY,BW,BH,14);c.fill();
      if(b.k==='liquid'){c.fillStyle='rgba(70,150,230,.16)';c.fillRect(b.x+4,M[i].top,BW-8,BY+BH-4-M[i].top)}
      M[i].draw(c);
      c.strokeStyle='rgba(220,235,255,.85)';c.lineWidth=6;c.beginPath();c.moveTo(b.x,BY-6);c.lineTo(b.x,BY+BH);c.lineTo(b.x+BW,BY+BH);c.lineTo(b.x+BW,BY-6);c.stroke();
      label(c,b.n,b.x+BW/2,BY-26,b.col,34,'center',900)});
    if(st>=4)tag(c,'입자 36개 · 크기와 색은 모두 같아요',560,698,'#7cf29a',26);
    label(c,'입자 크기와 기체의 듬성한 정도는 과장했어요',W-20,H-12,'rgba(255,255,255,.5)',18,'right',600)}
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;for(var i=0;i<3;i++)if(st>i)M[i].step(dt);draw();rf=requestAnimationFrame(lp)}
  draw();reg('sc-conc',{enter:function(){lt=0;if(st===0)make();cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){if(s===0&&st>0)make();st=s;draw()}});
})();

/* ---------- 표지: 큰 얼음 탄산음료 컵 (입자·정답 없음) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#101826');g.addColorStop(1,'#1d2a3d');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.fillStyle='#262e3d';c.fillRect(0,880,W,200);
  sodaCup(c,1380,250,1.55,t);
  var sh=c.createLinearGradient(0,0,W*.62,0);sh.addColorStop(0,'rgba(8,12,20,.78)');sh.addColorStop(1,'rgba(8,12,20,0)');c.fillStyle=sh;c.fillRect(0,0,W*.62,H);
};

/* ---------- 정리 카드 : 고체 · 액체 · 기체 모형 ---------- */
var ECL=[null,null,null],ET3=[0,0,0],EK=['solid','liquid','gas'],ENM=['고체','액체','기체'],ECL_COL=['#9fd3ff','#ffd60a','#7cf29a'];
function endM(i,w,h){if(!ECL[i]){ECL[i]=ST3.stateCloud({x0:10,y0:46,x1:w-10,y1:h-8},EK[i]);ECL[i].track()}return ECL[i]}
function endDt(i,t){var dt=Math.min(.05,Math.max(0,t-ET3[i]));ET3[i]=t;return dt}
END=[0,1,2].map(function(i){return function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var m=endM(i,w,h);m.step(endDt(i,t));
  if(i===1){c.fillStyle='rgba(70,150,230,.16)';c.fillRect(10,m.top,w-20,h-8-m.top)}
  m.draw(c);c.strokeStyle='rgba(220,235,255,.7)';c.lineWidth=4;c.beginPath();c.moveTo(10,40);c.lineTo(10,h-6);c.lineTo(w-10,h-6);c.lineTo(w-10,40);c.stroke();
  label(c,ENM[i],w/2,34,ECL_COL[i],26,'center',900)}});
window.END_ENTER=function(){ECL=[null,null,null];ET3=[0,0,0]};
}catch(e){console.error(e)}
runScenes();
