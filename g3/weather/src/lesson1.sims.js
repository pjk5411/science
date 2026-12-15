/* 날씨와 기후 변화 1차시 「네 개의 권역으로 이루어진 대기권」 · 장면 그림과 실험 연결
   실험: wx1-core.js 의 WX1.createProbe (풍선·관측 로켓으로 기온 재기) · WX1.createLayers (현상 카드 놓기)
   과학 약속: 대기권은 높이에 따른 기온 변화로 네 권역으로 나눈다. 경계는 약 11·50·80 km(위도·계절에 따라 다름).
   열 화살표(주황)는 따뜻한 지표 → 공기. 자외선은 오존층에서 흡수된다. 열권은 기온이 높아도 공기가 매우 희박하다.
   그림의 높이는 비율이 아님(화면에 밝힘). 기온 선은 미국 표준 대기(1976) 예시값.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make,onStep){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 .80으로 줄인 만큼 그림 속 글자(30px 이하)는 ×1.32 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.32):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:28px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight});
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
/* 실험 장면 2단계(정답)에서 권역 이름을 보여 주고, 1단계 이하로 돌아가면 그 단계가 연 이름만 다시 숨김 */
var probeByStep=false;
bindLab('sc-probe','#probeCv','#probeLog','#probeRe',function(){return WX1.createProbe()},function(core,s){
  if(s>=2){if(!core.info().reveal){core.reveal(true);probeByStep=true}}
  else if(probeByStep){core.reveal(false);probeByStep=false}
});
bindLab('sc-layer','#layerCv','#layerLog','#layerRe',function(){return WX1.createLayers()});
}catch(e){console.error(e)}

try{
var HEAT='#ff9f43',UV='#bf5af2',COLD='#64d2ff';
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
/* 구름 */
function cloud(c,x,y,k,col){c.save();c.translate(x,y);c.scale(k,k);c.fillStyle=col||'#f2f5f8';c.beginPath();c.arc(-40,8,30,0,6.283);c.arc(0,-8,40,0,6.283);c.arc(42,6,30,0,6.283);c.arc(0,16,32,0,6.283);c.fill();c.restore()}
/* 눈 덮인 산 */
function mountain(c,x,y,w,h){c.fillStyle='#4f6a7d';c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x,y-h);c.lineTo(x+w/2,y);c.closePath();c.fill();
  c.fillStyle='#f4f8fb';c.beginPath();c.moveTo(x-w*.16,y-h*.68);c.lineTo(x,y-h);c.lineTo(x+w*.16,y-h*.68);c.lineTo(x+w*.08,y-h*.6);c.lineTo(x,y-h*.7);c.lineTo(x-w*.07,y-h*.6);c.closePath();c.fill()}
/* 열기구 (사람 없음) */
function hotBalloon(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);
  var g=c.createLinearGradient(-70,0,70,0);g.addColorStop(0,'#e8573f');g.addColorStop(.5,'#ffb347');g.addColorStop(1,'#e8573f');c.fillStyle=g;
  c.beginPath();c.moveTo(-28,70);c.bezierCurveTo(-90,30,-80,-90,0,-90);c.bezierCurveTo(80,-90,90,30,28,70);c.closePath();c.fill();
  c.strokeStyle='rgba(120,40,20,.5)';c.lineWidth=3;c.beginPath();c.moveTo(0,-90);c.lineTo(0,70);c.stroke();
  c.strokeStyle='#5a4632';c.lineWidth=2;c.beginPath();c.moveTo(-26,72);c.lineTo(-18,104);c.moveTo(26,72);c.lineTo(18,104);c.stroke();
  rr(c,-22,104,44,30,5,'#8a6a45');c.restore()}
/* 기상 관측 풍선(라디오존데) */
function wxBalloon(c,x,y,r){c.fillStyle='rgba(245,245,250,.92)';c.beginPath();c.ellipse(x,y,r,r*1.12,0,0,6.283);c.fill();
  c.strokeStyle='rgba(220,230,240,.8)';c.lineWidth=2;c.beginPath();c.moveTo(x,y+r*1.12);c.lineTo(x,y+r*1.12+70);c.stroke();rr(c,x-12,y+r*1.12+70,24,20,4,'#ff9f43')}

/* 도입 · 눈 덮인 산과 열기구 (온도 숫자·권역 이름 없음) */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1180,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function draw(t){
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1c4f86');g.addColorStop(.75,'#8fc5ec');g.addColorStop(.75,'#5a8a3c');g.addColorStop(1,'#3f6a28');c.fillStyle=g;c.fillRect(0,0,W,H);
    dot(c,1060,110,52,'#ffd60a');
    cloud(c,260+Math.sin(t*.2)*20,130,1.1);cloud(c,760+Math.sin(t*.25+1)*20,220,.9);
    mountain(c,330,570,620,440);
    /* 1단계: 산꼭대기 눈 반짝임 */
    if(st>=1){for(var i=0;i<6;i++){var a=(i*53)%60-30;c.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+i));dot(c,330+a*1.6,170+(i*29)%60,5,'#ffffff');c.globalAlpha=1}
      tag(c,'한여름에도 눈',330,104,'#f5f5f7',24)}
    /* 2단계: 열기구가 오르내림 */
    var by=st>=2?430-sm((t%8)/4)*170+sm(((t%8)-4)/4)*170:460;
    hotBalloon(c,860,by,1.1);
    if(st>=2)tag(c,'올라가면 쌀쌀',860,by-120,'#f5f5f7',24);
    /* 3단계: 더 높이는? */
    if(st>=3){c.globalAlpha=.6+.4*Math.sin(t*3);arrow(c,1060,620,1060,250,'#ffd60a',8);c.globalAlpha=1;label(c,'?',1060,220,'#ffd60a',72,'center',900)}
    label(c,'그림 속 크기와 높이는 실제 비율이 아니에요',W-24,746,'rgba(255,255,255,.85)',20,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 개념 · 네 권역과 기온이 변하는 까닭 (높이 비율 아님, 기온 선은 예시값) */
(function(){
  var cv=$('#whyCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  /* 높이(km) → 화면 y : 권역마다 칸 높이를 비슷하게(비율 아님) */
  var ZB=[0,11,50,80,120],YB=[720,560,390,230,40];
  function Y(z){for(var i=0;i<4;i++)if(z<=ZB[i+1]||i===3){var u=(Math.min(z,120)-ZB[i])/(ZB[i+1]-ZB[i]);return YB[i]+(YB[i+1]-YB[i])*u}}
  function X(T){return 900+1.75*T}
  var NAMES=['대류권','성층권','중간권','열권'],COL=['rgba(90,170,255,.22)','rgba(191,90,242,.20)','rgba(255,159,67,.18)','rgba(255,69,58,.18)'],TC=['#64d2ff','#d9a5ff','#ffb067','#ff8a80'];
  var DIR=['위로 갈수록 낮아짐','위로 갈수록 높아짐','위로 갈수록 낮아짐','위로 갈수록 높아짐'];
  function draw(t){
    c.fillStyle='#0a1320';c.fillRect(0,0,W,H);
    var hi=st>=2?st-2:-1;
    for(var i=0;i<4;i++){var y0=YB[i+1],y1=YB[i];c.fillStyle=COL[i];c.globalAlpha=(hi<0||hi===i)?1:.35;c.fillRect(0,y0,W,y1-y0);c.globalAlpha=1}
    /* 지표 */
    c.fillStyle='#3f6a28';c.fillRect(0,720,W,40);
    /* 경계선 */
    c.setLineDash([10,8]);c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=2;
    [1,2,3].forEach(function(i){c.beginPath();c.moveTo(0,YB[i]);c.lineTo(W,YB[i]);c.stroke()});c.setLineDash([]);
    ['약 11 km','약 50 km','약 80 km'].forEach(function(s,i){label(c,s,W-14,YB[i+1]-8,'rgba(255,255,255,.75)',18,'right',700)});
    /* 권역 이름 */
    for(i=0;i<4;i++){c.globalAlpha=(hi<0||hi===i)?1:.45;label(c,NAMES[i],22,YB[i+1]+34,TC[i],28,'left',900);c.globalAlpha=1}
    /* 그래프 축 */
    c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;c.beginPath();c.moveTo(X(-100),720);c.lineTo(X(100),720);c.stroke();
    [-100,-50,0,50,100].forEach(function(v){var x=X(v);c.beginPath();c.moveTo(x,720);c.lineTo(x,712);c.stroke();label(c,(v<0?'−'+(-v):v)+'',x,748,'rgba(255,255,255,.7)',17,'center',700)});
    label(c,'기온(℃)',X(100)+2,700,'rgba(255,255,255,.7)',17,'right',700);
    /* 기온 선 */
    c.lineWidth=6;c.lineJoin='round';
    for(i=0;i<4;i++){c.strokeStyle=(hi<0||hi===i)?'#ff9f0a':'rgba(255,159,10,.35)';c.beginPath();for(var z=ZB[i];z<=ZB[i+1]+.01;z+=.5){var px=X(WX1.T(z)),py=Y(z);if(z===ZB[i])c.moveTo(px,py);else c.lineTo(px,py)}c.stroke()}
    /* 1단계: 권역마다 기온 변화 방향 */
    if(st===1){for(i=0;i<4;i++){var ym=(YB[i]+YB[i+1])/2,zm=(ZB[i]+ZB[i+1])/2,xm=X(WX1.T(zm)),up=i%2===1;
      c.globalAlpha=.6+.4*Math.sin(t*3+i);arrow(c,xm+(up?-40:40),ym+40,xm+(up?40:-40),ym-40,'#ffd60a',5);c.globalAlpha=1;
      tag(c,DIR[i],xm+(i===3?-170:120),ym+8,'#ffd60a',18)}}
    /* 2단계: 대류권 · 데워진 지표 → 공기, 대류, 구름과 비 */
    if(st===2){
      for(var k=0;k<4;k++){var ax=200+k*120;c.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+k));arrow(c,ax,712,ax,668,HEAT,5);c.globalAlpha=1}
      label(c,'데워진 지표 → 공기',380,650,HEAT,20,'center',900);
      for(k=0;k<6;k++){var ph=(t*.25+k/6)%1,ang=ph*6.283;dot(c,560+Math.cos(ang)*60,640+Math.sin(ang)*44,6,'rgba(255,255,255,.8)')}
      label(c,'대류',560,716,'#f5f5f7',18,'center',800);
      cloud(c,160,600,.6);for(k=0;k<6;k++){var rv=(t*1.2+k/6)%1;c.strokeStyle='rgba(160,210,255,.9)';c.lineWidth=3;c.beginPath();c.moveTo(130+k*12,622+rv*80);c.lineTo(126+k*12,636+rv*80);c.stroke()}
    }
    /* 3단계: 성층권 · 오존층이 자외선 흡수 */
    if(st===3){
      var oy=Y(25);rr(c,150,oy-22,480,44,22,'rgba(191,90,242,.35)');label(c,'오존층',390,oy+8,'#f5f5f7',22,'center',900);
      for(k=0;k<5;k++){var sx=200+k*95,pr=(t*.6+k/5)%1,yy=50+pr*(oy-60);c.strokeStyle=UV;c.lineWidth=4;c.beginPath();for(var q=0;q<40;q++){var yq=yy-q*3;if(yq<50)break;var xq=sx+Math.sin(q*.6)*7;if(q)c.lineTo(xq,yq);else c.moveTo(xq,yq)}c.stroke()}
      label(c,'자외선',140,90,UV,22,'left',900);
      for(k=0;k<6;k++){c.globalAlpha=.3+.7*Math.abs(Math.sin(t*3+k));dot(c,200+k*80,oy,8,'#ffd60a');c.globalAlpha=1}
      label(c,'흡수한 에너지로 공기가 데워져요',390,oy-40,'#ffd60a',20,'center',900);
    }
    /* 4단계: 중간권 · 유성, 가장 추운 곳 */
    if(st===4){
      var mp=(t*.5)%1;c.strokeStyle='rgba(255,240,200,.9)';c.lineWidth=4;c.beginPath();c.moveTo(560-mp*300,250+mp*90);c.lineTo(560-mp*300+90,250+mp*90-28);c.stroke();dot(c,560-mp*300,250+mp*90,6,'#fff6d0');
      label(c,'유성',300,300,'#fff6d0',22,'center',900);
      var cy=Y(86),cx=X(WX1.T(86));dot(c,cx,cy,10+3*Math.sin(t*4),COLD);tag(c,'가장 추운 곳',cx+110,cy+8,COLD,18);
      label(c,'수증기가 거의 없어 구름·비가 없어요',380,360,'#c8d2dc',19,'center',800);
    }
    /* 5단계: 열권 · 희박한 공기, 오로라, 태양 에너지 직접 흡수 */
    if(st===5){
      for(k=0;k<3;k++){var xa=140+k*150;var gg=c.createLinearGradient(0,90,0,210);gg.addColorStop(0,'rgba(48,209,88,0)');gg.addColorStop(1,'rgba(48,209,88,.55)');c.fillStyle=gg;c.beginPath();c.moveTo(xa,210);for(var j=0;j<=10;j++)c.lineTo(xa+j*12,110+Math.sin(t*1.5+j*.7+k)*18);c.lineTo(xa+120,210);c.closePath();c.fill()}
      label(c,'오로라',330,80,'#30d158',22,'center',900);
      for(k=0;k<4;k++){var px2=560+((k*61+t*90)%160),py2=80+((k*37+t*55)%130);dot(c,px2,py2,5,'#f5f5f7')}
      label(c,'공기 매우 희박(입자 수 과장)',640,224,'#c8d2dc',18,'center',800);
      for(k=0;k<3;k++){c.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+k));arrow(c,1080,60+k*40,930,80+k*40,'#ffd60a',5);c.globalAlpha=1}
      label(c,'태양 에너지',1090,40,'#ffd60a',20,'right',900);
    }
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-why',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 표지 모션: 땅에서 별이 보이는 하늘까지, 올라가며 부푸는 관측 풍선 (숫자·권역 이름 없음) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#03060f');g.addColorStop(.35,'#0d2347');g.addColorStop(.75,'#3f86c4');g.addColorStop(1,'#a9d6f2');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<60;i++){var a=(i*97.13)%1,b=(i*61.7)%1;c.globalAlpha=(.2+.6*Math.abs(Math.sin(t*1.3+i)))*(1-b);dot(c,1100+a*820,b*420,1.5+2*((i*13)%3)/2,'#fff')}c.globalAlpha=1;
  /* 둥근 지구 */
  c.fillStyle='#3f6a28';c.beginPath();c.ellipse(1500,1600,1100,640,0,0,6.283);c.fill();
  c.strokeStyle='rgba(140,200,255,.55)';c.lineWidth=16;c.beginPath();c.ellipse(1500,1600,1110,650,0,3.6,5.8);c.stroke();
  cloud(c,1300,830,1.2);cloud(c,1760,760,1);
  var u=(t*.08)%1,by=900-u*700,r=40+u*50;c.globalAlpha=u>.92?(1-u)/.08:1;wxBalloon(c,1560,by,r);c.globalAlpha=1;
  label(c,'?',1700,260,'#ffd60a',90,'center',900);
};

/* 정리 카드 */
END=[
  /* ① 높이에 따른 기온 변화로 네 권역 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var YB=[262,206,146,90,34],COL=['rgba(90,170,255,.28)','rgba(191,90,242,.26)','rgba(255,159,67,.24)','rgba(255,69,58,.24)'],N=['대류권','성층권','중간권','열권'];
    for(var i=0;i<4;i++){c.fillStyle=COL[i];c.fillRect(16,YB[i+1],w-32,YB[i]-YB[i+1]);label(c,N[i],30,YB[i+1]+34,'#f5f5f7',20,'left',800)}
    var xs=[330,250,330,250,360];c.strokeStyle='#ff9f0a';c.lineWidth=5;c.lineJoin='round';c.beginPath();for(i=0;i<5;i++){if(i)c.lineTo(xs[i],YB[i]);else c.moveTo(xs[i],YB[i])}c.stroke();
    var k=Math.floor(t*1.2)%4;c.globalAlpha=.7+.3*Math.sin(t*4);dot(c,(xs[k]+xs[k+1])/2,(YB[k]+YB[k+1])/2,8,'#ffd60a');c.globalAlpha=1;
    label(c,'기온 →',w-24,286,'rgba(255,255,255,.7)',16,'right',700)},
  /* ② 대류권: 구름·비 · 성층권: 오존층이 자외선 흡수 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');c.fillStyle='rgba(191,90,242,.22)';c.fillRect(16,16,w-32,128);c.fillStyle='rgba(90,170,255,.24)';c.fillRect(16,150,w-32,134);
    label(c,'성층권',30,46,'#d9a5ff',20,'left',900);label(c,'대류권',30,180,'#64d2ff',20,'left',900);
    rr(c,150,96,260,30,15,'rgba(191,90,242,.5)');label(c,'오존층',280,118,'#f5f5f7',18,'center',800);
    for(var k=0;k<3;k++){var sx=190+k*90,pr=(t*.7+k/3)%1;c.strokeStyle=UV;c.lineWidth=3;c.beginPath();for(var q=0;q<14;q++){var yq=24+pr*60+q*3;if(yq>94)break;var xq=sx+Math.sin(q*.7)*5;if(q)c.lineTo(xq,yq);else c.moveTo(xq,yq)}c.stroke()}
    label(c,'자외선 흡수',w-26,58,UV,18,'right',900);
    cloud(c,250,218,.55);for(k=0;k<5;k++){var rv=(t*1.2+k/5)%1;c.strokeStyle='rgba(160,210,255,.9)';c.lineWidth=3;c.beginPath();c.moveTo(225+k*12,236+rv*36);c.lineTo(221+k*12,248+rv*36);c.stroke()}
    label(c,'구름·비·눈',w-26,250,'#c8e6ff',18,'right',900)},
  /* ③ 중간권: 유성 · 열권: 오로라, 공기 희박 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');c.fillStyle='rgba(255,69,58,.2)';c.fillRect(16,16,w-32,128);c.fillStyle='rgba(255,159,67,.2)';c.fillRect(16,150,w-32,134);
    label(c,'열권',30,46,'#ff8a80',20,'left',900);label(c,'중간권',30,180,'#ffb067',20,'left',900);
    for(var k=0;k<2;k++){var xa=140+k*130;var gg=c.createLinearGradient(0,40,0,132);gg.addColorStop(0,'rgba(48,209,88,0)');gg.addColorStop(1,'rgba(48,209,88,.6)');c.fillStyle=gg;c.beginPath();c.moveTo(xa,132);for(var j=0;j<=8;j++)c.lineTo(xa+j*12,64+Math.sin(t*1.5+j*.7+k)*10);c.lineTo(xa+96,132);c.closePath();c.fill()}
    label(c,'오로라 · 공기 희박',w-26,58,'#30d158',18,'right',900);
    var mp=(t*.5)%1;c.strokeStyle='rgba(255,240,200,.9)';c.lineWidth=3;c.beginPath();c.moveTo(360-mp*220,196+mp*60);c.lineTo(360-mp*220+60,196+mp*60-18);c.stroke();dot(c,360-mp*220,196+mp*60,5,'#fff6d0');
    label(c,'유성',w-26,250,'#fff6d0',18,'right',900)}
];
}catch(e){console.error(e)}
runScenes();
