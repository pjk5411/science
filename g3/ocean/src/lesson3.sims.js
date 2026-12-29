/* 수권과 해수의 순환 3차시 「위도와 깊이에 따른 해수의 온도」 · 장면 그림과 실험 연결
   실험: oc3-core.js 의 OC3.createSST(해수면 수온 지도) · createBeam(손전등 모의실험) · createDive(깊이 따라 내려가기·층 나누기)
   과학 약속: 해수면 수온은 저위도에서 높고 고위도로 갈수록 낮음, 등수온선은 대체로 위도와 나란함(해류 때문에 굽은 곳 있음).
   까닭은 태양과의 거리가 아니라 햇빛이 비치는 높이(같은 넓이에 오는 에너지). 층상 구조: 혼합층(바람에 섞여 일정) · 수온 약층(급히 낮아짐, 대류 없는 안정한 층) · 심해층(낮고 일정).
   표지·도입에는 수온 숫자·층 이름·그래프를 그리지 않는다. 수온은 예시값.
   이 차시에서 다루지 않음: 계절별 동해 수온 분포·바람 세기와 혼합층 두께 실험(4차시), 염분, 해류, 밀도 계산.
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
bindLab('sc-sst','#sstCv','#sstLog','#sstRe',function(){return OC3.createSST()});
bindLab('sc-beam','#beamCv','#beamLog','#beamRe',function(){return OC3.createBeam()});
bindLab('sc-dive','#diveCv','#diveLog','#diveRe',function(){return OC3.createDive()});
}catch(e){console.error(e)}

try{
var TAU3=6.2832;
/* AI 일러스트 PNG (assets/img): 해파리 · 금붕어 */
var JELLY3_IMG=new Image();JELLY3_IMG.src='../../assets/img/jellyfish.png';
var FISH3_IMG=new Image();FISH3_IMG.src='../../assets/img/fish.png';
/* 해파리 (둥근 갓 + 물결 촉수) */
function jelly(c,x,y,s,t){
  if(JELLY3_IMG.complete&&JELLY3_IMG.naturalWidth){var jh=186*s,jw=jh*JELLY3_IMG.naturalWidth/JELLY3_IMG.naturalHeight;c.save();c.translate(x,y+Math.sin(t*2.2)*3*s);c.drawImage(JELLY3_IMG,-jw/2,-52*s,jw,jh);c.restore();return}
  c.save();c.translate(x,y);c.scale(s,s);var p=1+.06*Math.sin(t*2.2);
  for(var i=0;i<6;i++){var tx=-30+i*12;c.strokeStyle='rgba(255,190,230,.7)';c.lineWidth=3;c.beginPath();c.moveTo(tx,6);for(var k=1;k<=8;k++)c.lineTo(tx+Math.sin(t*2+k*.8+i)*6,6+k*11);c.stroke()}
  var g=c.createRadialGradient(-8,-18,4,0,-6,44);g.addColorStop(0,'rgba(255,225,245,.95)');g.addColorStop(1,'rgba(230,140,200,.75)');c.fillStyle=g;c.beginPath();c.moveTo(-42*p,6);c.bezierCurveTo(-44*p,-44,44*p,-44,42*p,6);c.quadraticCurveTo(28,14,14,6);c.quadraticCurveTo(0,14,-14,6);c.quadraticCurveTo(-28,14,-42*p,6);c.closePath();c.fill();
  c.fillStyle='#3b1033';c.beginPath();c.arc(-12,-14,4,0,TAU3);c.arc(12,-14,4,0,TAU3);c.fill();c.restore()}
/* 물고기 (유선형 몸 + 꼬리) */
function fish(c,x,y,s,t,col){
  if(FISH3_IMG.complete&&FISH3_IMG.naturalWidth){var fw=112*s,fh=fw*FISH3_IMG.naturalHeight/FISH3_IMG.naturalWidth;c.save();c.translate(x,y+Math.sin(t*3)*2*s);c.drawImage(FISH3_IMG,-fw/2,-fh/2,fw,fh);c.restore();return}
  c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col||'#ffb340';c.beginPath();c.moveTo(-40,0);c.bezierCurveTo(-20,-24,26,-24,40,0);c.bezierCurveTo(26,22,-20,22,-40,0);c.fill();
  var w=Math.sin(t*6)*6;c.beginPath();c.moveTo(-36,0);c.lineTo(-62,-18+w);c.lineTo(-58,0);c.lineTo(-62,18+w);c.closePath();c.fill();c.fillStyle='#1b1b1b';c.beginPath();c.arc(24,-5,4,0,TAU3);c.fill();c.restore()}
/* ---------- 표지 · 햇빛이 비치는 바다를 잘라 본 모습 (깊어질수록 어두워짐, 숫자·층 이름 없음) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#8fc4ee');g.addColorStop(.18,'#8fc4ee');g.addColorStop(.19,'#2f86d8');g.addColorStop(.55,'#123d72');g.addColorStop(1,'#02060f');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.fillStyle='#ffd34d';c.beginPath();c.arc(1700,90,56,0,TAU3);c.fill();
  /* 햇빛 줄기 (위에서만 밝음) */
  for(var i=0;i<9;i++){var x=900+i*120+Math.sin(t*.5+i)*20;var lg=c.createLinearGradient(0,200,0,560);lg.addColorStop(0,'rgba(255,240,170,.22)');lg.addColorStop(1,'rgba(255,240,170,0)');c.fillStyle=lg;c.beginPath();c.moveTo(x,200);c.lineTo(x+60,200);c.lineTo(x-40,560);c.lineTo(x-90,560);c.closePath();c.fill()}
  /* 물결 */
  c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=3;c.beginPath();for(var xw=0;xw<=W;xw+=10)c.lineTo(xw,196+Math.sin(xw*.02+t*1.5)*5);c.stroke();
  /* 해파리·물고기 */
  jelly(c,1180,420+Math.sin(t*.8)*20,1.6,t);fish(c,1500+Math.sin(t*.4)*60,330,1.2,t);fish(c,1350-Math.sin(t*.3)*80,600,.9,t,'#9fd3ff');
  /* 깊은 곳의 작은 빛 알갱이 */
  for(var p=0;p<40;p++){c.globalAlpha=.25+.3*Math.abs(Math.sin(t+p));c.fillStyle='#cfe8ff';c.beginPath();c.arc(((Math.abs(Math.sin(p*12.9898+4.1)*43758.5453)%1)*W),760+((Math.abs(Math.sin(p*78.233+1.3)*24634.6345)%1)*300),2,0,TAU3);c.fill()}c.globalAlpha=1;
  label(c,'바다를 잘라 본 모습 · 깊이는 줄여서 그림',W-30,1040,'rgba(255,255,255,.45)',20,'right',600);
};
/* ---------- 도입 · 해파리의 말 ---------- */
(function(){
  var cv=$('#jellyCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#8fc4ee');g.addColorStop(.12,'#8fc4ee');g.addColorStop(.13,'#2f86d8');g.addColorStop(1,'#06142c');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.fillStyle='#ffd34d';c.beginPath();c.arc(1020,46,32,0,TAU3);c.fill();
    fish(c,330,230,1.5,t);
    jelly(c,640,330,1.4,t);
    /* 말풍선 */
    c.fillStyle='#fff';rr(c,700,170,370,110,20);c.fill();c.beginPath();c.moveTo(720,260);c.lineTo(690,300);c.lineTo(760,270);c.fill();
    label(c,'더우면 더 깊은 곳으로',885,215,'#13213a',26,'center',800);label(c,'내려가 보세요!',885,255,'#13213a',26,'center',800);
    c.fillStyle='#fff';rr(c,120,90,320,70,18);c.fill();label(c,'여기는 조금 덥네요',280,135,'#13213a',24,'center',800);
    if(st>=2){/* 위에서 아래로 내려가는 길 (화살표는 움직임 방향: 아래로) */
      for(var k=0;k<5;k++){var u=(t*.25+k/5)%1;dot(c,330,300+u*380,5,'rgba(255,255,255,'+(1-u)+')')}arrow(c,250,320,250,640,'rgba(255,255,255,.75)',5);tag(c,'물고기가 내려간다면?',250,680,'#ffd60a',20)}
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-jelly',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();
/* ---------- 개념 · 층상 구조 ---------- */
(function(){
  var cv=$('#layerCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    c.fillStyle='#8fc4ee';c.fillRect(0,0,W,90);c.fillStyle='#ffd34d';c.beginPath();c.arc(980,46,30,0,TAU3);c.fill();
    if(st>=1){for(var i=0;i<4;i++){var y=18+i*11,x=(t*120+i*160)%(W+200)-100;arrow(c,x,y,x+90,y,'rgba(255,255,255,.85)',4)}label(c,'바람 →',W-300,84,'#13213a',22,'left',900)}
    OC3.column(c,40,90,W-300,650,t,st,{mix:.2});
    if(st>=1)tag(c,'혼합층',W-130,90+65+8,'#ffd60a',22);
    if(st>=2)tag(c,'수온 약층',W-130,90+130+115+8,'#ff9f8a',22);
    if(st>=3)tag(c,'심해층',W-130,90+130+228+130,'#7cf29a',22);
    if(st>=2){/* 따뜻한 물 위, 찬 물 아래 → 잘 섞이지 않음 */tag(c,'따뜻한 물 ↑ 위',260,280,'#ffb4a0',19);tag(c,'찬 물 ↓ 아래',260,420,'#9fd3ff',19)}
    if(st>=3)tag(c,'햇빛이 닿지 않아요',410,620,'#c8d2dc',19);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-layer',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();
/* ---------- 정리 카드 모션 ---------- */
END=[
  function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);for(var i=0;i<6;i++){var la=75-i*30,y=12+i*40;c.fillStyle=OC3.tcol(OC3.sst(-160,la));c.fillRect(40,y,416,36);label(c,(la>0?'북위 ':la<0?'남위 ':'적도 ')+(la?Math.abs(la)+'°':'0°'),60,y+26,'#0d1520',18,'left',900)}
    label(c,'저위도일수록 따뜻해요',248,h-12,'#fff',18,'center',800)},
  function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);OC3.column(c,20,20,w-180,h-40,t,3,{mix:.2});
    tag(c,'혼합층',w-80,56,'#ffd60a',17);tag(c,'수온 약층',w-80,140,'#ff9f8a',17);tag(c,'심해층',w-80,230,'#7cf29a',17)},
  function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);var X=90,Y=30,GW=370,GH=230;c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.strokeRect(X,Y,GW,GH);
    var u=Math.min(1,t/1.6);c.strokeStyle='#7cc4ff';c.lineWidth=4;c.beginPath();for(var k=0;k<=60*u;k++){var d=k/60*3000,T=OC3.prof('mid',d),y=Y+(d<=200?d*.35:d<=1000?70+(d-200)*.15:190+(d-1000)*.02),x=X+T/30*GW;if(k)c.lineTo(x,y);else c.moveTo(x,y)}c.stroke();
    label(c,'수온 →',X+GW,Y-8,'#c8d2dc',16,'right',800);label(c,'깊이 ↓',X-6,Y+GH,'#c8d2dc',16,'right',800)}
];
}catch(e){console.error(e)}

/* 표지 배경 그림(COVER)·정리 카드 그림(END) 돌리기 (oc-common.js runScenes) */
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(0,function(c,w,h,t){var k=EndFx.k(t,3,1.6);if(k===0){EndFx.box(c,0.082*w,0.307*h,0.838*w,0.125*h,t,'#ffffff');EndFx.box(c,0.082*w,0.439*h,0.838*w,0.125*h,t,'#ffffff')}if(k===1){EndFx.box(c,0.082*w,0.174*h,0.838*w,0.125*h,t,'#ffffff');EndFx.box(c,0.082*w,0.571*h,0.838*w,0.125*h,t,'#ffffff')}if(k===2){EndFx.box(c,0.082*w,0.042*h,0.838*w,0.125*h,t,'#ffffff');EndFx.box(c,0.082*w,0.704*h,0.838*w,0.125*h,t,'#ffffff')}});
EndFx.add(2,function(c,w,h,t){EndFx.flow(c,[[0.627*w,0.105*h],[0.627*w,0.275*h],[0.557*w,0.334*h],[0.443*w,0.387*h],[0.363*w,0.456*h],[0.316*w,0.544*h],[0.293*w,0.641*h],[0.287*w,0.735*h],[0.232*w,0.864*h]],t,3,'#ffffff')});
