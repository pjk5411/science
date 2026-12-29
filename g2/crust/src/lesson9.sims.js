/* 지권의 변화 9차시 「흔들리는 땅의 지도」 · 장면 그림과 실험 연결
   실험: cr9-core.js 의 CR9.createQuake · createOverlay · createProbe · createPark. 점·선은 실제 자료(USGS·GVP·Bird 2003).
   단원 정리 실험의 암석·지층 그림은 window.CR4(지층)·window.CR5(암석)를 빌려 씀.
   과학 약속: 화산대·지진대는 판의 경계와 거의 일치(모두는 아님), 지진≠화산, 판 경계의 종류는 다루지 않음.
   표지·도입·예상 화면에는 점의 분포(답)를 그리지 않음.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab9(scId,pre,make){
  var cv=$('#'+pre+'Cv');if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$('#'+pre+'Log');
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 줄인 만큼 그림 속 글자(30px 이하)는 ×1.15 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=24?Math.round(n*1.15):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:26px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight});
    rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);if(core.down(p[0],p[1])){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $('#'+pre+'Re').addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  $('#'+pre+'Clr').addEventListener('click',function(){log.innerHTML=''});
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab9('sc-quake','qk',function(){return CR9.createQuake()});
bindLab9('sc-over','ov',function(){return CR9.createOverlay()});
bindLab9('sc-probe','pb',function(){return CR9.createProbe()});
bindLab9('sc-park','pk',function(){return CR9.createPark()});
}catch(e){console.error(e)}

try{
var TAU=6.28318;
function concept9(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function pulse(t){return .65+.35*Math.sin(t*3)}
function ring(c,t,x,y,r,col){c.save();c.strokeStyle=col||'#fff';c.lineWidth=5;c.globalAlpha=pulse(t);c.setLineDash([12,9]);c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();c.setLineDash([]);c.restore()}
function bg(c,W,H){c.fillStyle='#0b1320';c.fillRect(0,0,W,H)}
var MAPS={};
function M(y){return MAPS[y]||(MAPS[y]=CR9.map(10,y,1100))}
/* 점 층은 한 번만 그려 두고 다시 씀 */
var LAYERS={};
function layer(key,paint){if(!LAYERS[key]){var cv=document.createElement('canvas');cv.width=2240;cv.height=1520;var g=cv.getContext('2d');g.setTransform(2,0,0,2,0,0);paint(g);LAYERS[key]=cv}return LAYERS[key]}
function put(c,cv,a){c.save();c.globalAlpha=a==null?1:a;c.drawImage(cv,0,0,1120,760);c.restore()}

/* ---------- 도입 · 세 곳의 소식 (점의 분포는 그리지 않음) ---------- */
function wave(c,x,y,w,t){c.save();c.strokeStyle='#ff9c80';c.lineWidth=5;c.lineJoin='round';c.beginPath();for(var i=0;i<=w;i+=3){var u=i/w,a=Math.exp(-Math.pow((u-.5)*5,2)),yy=y+Math.sin(i*.55+t*9)*26*a+Math.sin(i*.19)*3;i?c.lineTo(x+i,yy):c.moveTo(x+i,yy)}c.stroke();c.restore()}
concept9('sc-look','#lkCv',function(c,W,H,st,t,ok){
  bg(c,W,H);var m=M(116);CR9.base(c,m);
  var P=[['일본',139,37,'#ff9c80'],['아이슬란드',-19,64.8,'#ffd60a'],['칠레',-73,-38,'#9fd3ff']];
  P.forEach(function(p,i){if(st<i+1&&st<4)return;var q=m.p(p[1],p[2]);dot(c,q[0],q[1],10,p[3]);if(st===i+1||st>=4)ring(c,t,q[0],q[1],30,p[3]);var lx=Math.max(100,Math.min(1020,q[0]+(i===2?-60:0))),ly=q[1]+(i===0?58:i===1?64:-34);CR9.pill(c,p[0],lx,ly,p[3],30)});
  if(st===1){CR9.pill(c,'2011년 · 아주 큰 지진',220,62,'#ff9c80',30);wave(c,400,54,300,t)}
  if(st===2){CR9.pill(c,'2021년부터 · 용암 분출',560,62,'#ffd60a',30);var q=m.p(-19,64.8);for(var i=0;i<14;i++){var u=(t*.6+i/14)%1;dot(c,q[0]+Math.sin(i*5.1)*22*u,q[1]-8-u*56,5*(1-u)+2,i%2?'#ff7a1a':'#ffd60a')}}
  if(st===3){CR9.pill(c,'1960년 · 기록된 가장 큰 지진',560,62,'#9fd3ff',30)}
  if(st>=4){CR9.pill(c,'아무 곳에서나 일어날까?',560,64,'#ffd60a',38)}
  if(st<1)CR9.pill(c,'세계 지도',560,62,'#fff',30);
});

/* ---------- 개념 · 점들의 모양 ---------- */
function qLayer(){return layer('q',function(g){CR9.quakes(g,M(70),0,CR9.Q.length,2.4,.82)})}
function vLayer(){return layer('v',function(g){CR9.volcs(g,M(70),3.8,.95)})}
concept9('sc-belt','#blCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st),m=M(70);bg(c,W,H);CR9.base(c,m);
  if(s===1)put(c,vLayer());
  else if(s===2)put(c,qLayer());
  else if(s===3){put(c,qLayer(),.8);put(c,vLayer())}
  else{put(c,qLayer(),.8);put(c,vLayer())}
  if(s===1)CR9.pill(c,ok(1)?'▲ 화산대':'▲ 화산 활동이 자주 일어나는 곳',560,680,'#ffd60a',34);
  if(s===2)CR9.pill(c,ok(2)?'● 지진대':'● 지진이 자주 일어나는 곳',560,680,'#ff9c80',34);
  if(s===3)CR9.pill(c,'좁고 긴 띠 모양으로 겹쳐요',560,680,'#7cf29a',34);
  if(s>=4){var q=m.p(85,29);ring(c,t,q[0],q[1],46,'#fff');CR9.pill(c,'히말라야: 지진 ●은 많고 화산 ▲은 드물어요',560,680,'#9fd3ff',32)}
  CR9.pill(c,s===1?'화산 분포':s===2?'큰 지진 분포 (10년)':'지진과 화산 분포',560,46,'#fff',30);
});

/* ---------- 개념 · 겉 부분의 구조 ---------- */
function globe9(c,t){
  var cx=560,cy=390,r=300,o={lon:155,lat:12};   /* 지구본은 고정: 돌리면 매번 다시 그려 태블릿에서 버벅임 */
  CRA.globe(c,cx,cy,r,{lon:155,lat:12,atm:.06});
  c.save();c.strokeStyle='#04101f';c.lineCap='round';c.lineJoin='round';
  [[7,'#04101f'],[3.5,'#ffd60a']].forEach(function(w){c.lineWidth=w[0];c.strokeStyle=w[1];c.beginPath();CR9.B.forEach(function(l){var pen=false;l.forEach(function(p){var q=CRA.geo(p[1],p[0],cx,cy,r,o);if(q.vis){pen?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y);pen=true}else pen=false})});c.stroke()});
  c.restore();
}
/* 지구 겉 부분을 자른 그림: 깊이 0~200 km, 1 km = 2.3 px */
var SY=200,KM=2.3;
function yk(d){return SY+d*KM}
function section9(c,t,s){
  var x0=40,x1=1080;
  var sky=c.createLinearGradient(0,0,0,SY);sky.addColorStop(0,'#10223c');sky.addColorStop(1,'#2a4a6e');c.fillStyle=sky;c.fillRect(0,0,1120,760);
  var slide=s>=4?((t*16)%60):0;
  /* 아래 맨틀 (고체, 아주 천천히 움직임) */
  c.fillStyle='#7a3320';c.fillRect(x0,yk(100),x1-x0,yk(200)-yk(100));
  for(var i=0;i<240;i++){var gx=x0+((i*137.5+(s>=4?t*4:0))%(x1-x0-10)),gy=yk(104)+((i*59.3)%(yk(196)-yk(104)));dot(c,gx+5,gy,3+(i%3),i%2?'rgba(255,150,90,.28)':'rgba(40,10,5,.3)')}
  /* 판: 맨틀 윗부분 */
  c.save();c.beginPath();c.rect(x0,SY-90,x1-x0,yk(100)-SY+90);c.clip();c.translate(slide,0);
  c.fillStyle='#8a5a38';c.fillRect(x0-80,yk(20),x1-x0+160,yk(100)-yk(20));
  for(var j=0;j<300;j++){var mx=x0-70+(((Math.abs(Math.sin(j*12.9898+4.1)*43758.5453)%1)*(x1-x0+140))),my=yk(38)+(((Math.abs(Math.sin(j*78.233+1.3)*24634.6345)%1)*(yk(98)-yk(38))));dot(c,mx,my,2.5+(j%3),j%2?'rgba(255,205,150,.22)':'rgba(50,25,10,.3)')}
  /* 바다 지각 (왼쪽) · 대륙 지각 (오른쪽) */
  c.fillStyle='#1f5f93';c.fillRect(x0-80,SY,470,yk(8)-SY);
  c.fillStyle='#3d3f46';c.fillRect(x0-80,yk(8),470,yk(20)-yk(8));
  c.fillStyle='#b99a72';c.beginPath();c.moveTo(390,yk(20));c.lineTo(390,yk(8));c.lineTo(470,SY);c.lineTo(600,SY-14);c.lineTo(680,SY-70);c.lineTo(730,SY-42);c.lineTo(770,SY-82);c.lineTo(840,SY-20);c.lineTo(x1+80,SY-8);c.lineTo(x1+80,yk(36));c.lineTo(820,yk(36));c.lineTo(760,yk(48));c.lineTo(680,yk(46));c.lineTo(600,yk(36));c.lineTo(470,yk(32));c.closePath();c.fill();
  c.fillStyle='#b99a72';c.fillRect(x0-80,yk(20)-1,1,1);
  for(var k=0;k<90;k++){var qx=480+(((Math.abs(Math.sin(k*12.9898+4.1)*43758.5453)%1)*(x1-480+60))),qy=SY+6+(((Math.abs(Math.sin(k*78.233+1.3)*24634.6345)%1)*(yk(31)-SY-6)));dot(c,qx,qy,3+(k%3),k%2?'rgba(255,240,210,.35)':'rgba(80,55,30,.3)')}
  c.restore();
}
function brace(c,x,y0,y1,col,txt){c.save();c.strokeStyle=col;c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x-12,y0);c.lineTo(x,y0);c.lineTo(x,y1);c.lineTo(x-12,y1);c.stroke();c.restore();CR9.pill(c,txt,x-118,(y0+y1)/2+10,col,32)}
concept9('sc-plate','#plCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  if(s===1){bg(c,W,H);globe9(c,t);CR9.pill(c,'겉 부분은 여러 조각으로 나뉘어 있어요',560,52,'#fff',32);CR9.pill(c,ok(3)?'노란 선으로 나뉜 조각 하나하나 = 판':'노란 선 = 조각과 조각 사이',560,734,'#ffd60a',32);return}
  section9(c,t,s);
  var dim='rgba(4,8,16,.5)';
  if(s===2){c.fillStyle=dim;c.fillRect(40,yk(100),1040,yk(200)-yk(100))}
  CR9.pill(c,'바다',140,SY-22,'#9fd3ff',28);CR9.pill(c,'대륙',980,SY-40,'#fff',28);
  CR9.pill(c,'바다 지각',270,yk(14)+10,'#fff',24);CR9.pill(c,'대륙 지각',930,yk(18)+10,'#fff',26);
  CR9.pill(c,ok(4)?'맨틀의 윗부분':'지각 아래쪽 윗부분',420,yk(66),'#ffd0a0',28);CR9.pill(c,ok(4)?'그 아래 맨틀':'더 깊은 곳',420,yk(152),'#ffd0a0',28);
  if(s===2){c.save();c.strokeStyle='#ffd60a';c.lineWidth=6;c.globalAlpha=pulse(t);c.strokeRect(44,SY-2,1032,yk(100)-SY);c.restore();
    brace(c,1066,SY,yk(100),'#ffd60a',ok(3)?'판':'조각');CR9.pill(c,ok(4)?'지각 + 맨틀의 윗부분':'지각 + 그 아래 윗부분',560,710,'#e0b08a',34)}
  if(s===3){brace(c,600,SY,yk(36),'#9fd3ff','지각 약 35 km');brace(c,1066,SY,yk(100),'#ffd60a','약 100 km');CR9.pill(c,'판의 두께 ≠ 지각의 두께',560,710,'#ffd60a',36)}
  if(s>=4){arrow(c,420,SY-66,620,SY-66,'#7cf29a',10);CR9.pill(c,'1년에 몇 cm (크게 과장)',520,SY-98,'#7cf29a',32);CR9.pill(c,'판이 통째로 아주 느리게 움직여요',560,710,'#7cf29a',34)}
  /* 깊이 눈금 */
  [0,100,200].forEach(function(d){label(c,d+' km',52,yk(d)+(d===0?30:d===200?-8:8),'#fff',24,'left',800)});
});

/* ---------- 개념 · 선과 점 ---------- */
function ringP(lo,la){return (lo>=115&&lo<=180&&la>=-50&&la<=62&&!(lo<122&&la>24&&la<50)&&!(lo<125&&la<8&&la>-12))||(lo<-150&&(la>45||la<-10))||(lo>=-135&&lo<=-60&&la>=-58&&la<=62)}
function alpP(lo,la){return (lo>=-10&&lo<105&&la>=20&&la<=48)||(lo>=90&&lo<=128&&la>=-12&&la<20)}
function atlP(lo,la){return lo>=-46&&lo<=-5&&la>=-58&&la<=68&&!(lo>-12&&la>25&&la<50)}
function regionLayer(key,fn){return layer('r'+key,function(g){CR9.quakes(g,M(70),0,CR9.Q.length,2.8,.95,fn);CR9.volcs(g,M(70),4.2,1,fn)})}
function allLayer(){return layer('all',function(g){CR9.quakes(g,M(70),0,CR9.Q.length,2.3,.75);CR9.volcs(g,M(70),3.6,.9)})}
concept9('sc-match','#mtCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st),m=M(70);bg(c,W,H);CR9.base(c,m);
  if(s>=2&&s<=4){put(c,allLayer(),.22);CR9.bounds(c,m,2,'#7df9ff',.5);put(c,regionLayer(s,s===2?ringP:s===3?alpP:atlP))}
  else{put(c,allLayer());CR9.bounds(c,m,s===5?3+2*pulse(t):3,'#7df9ff',1)}
  if(s===1){CR9.pill(c,'하늘색 선 = 판의 경계',560,680,'#7df9ff',34)}
  if(s===2){CR9.pill(c,ok(5)?'태평양 가장자리 = 불의 고리':'태평양 가장자리를 따라 이어지는 띠',560,680,'#ff9c80',34)}
  if(s===3){CR9.pill(c,'알프스 → 히말라야 → 인도네시아',560,680,'#ffd60a',34)}
  if(s===4){CR9.pill(c,'대서양 한가운데 바다 밑의 띠',560,680,'#9fd3ff',34)}
  if(s>=5){var h=m.p(-156,20);ring(c,t,h[0],h[1],34,'#fff');CR9.pill(c,'하와이는 경계에서 멀어요',h[0],h[1]+74,'#fff',28);CR9.pill(c,'판이 만나는 경계에서 지진·화산 활동이 잦아요',560,680,'#7cf29a',34)}
  CR9.legend(c,350,20,{b:true});
});

/* ---------- 표지: 화산섬과 지진계 (분포는 그리지 않음) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05081a');g.addColorStop(.55,'#24213c');g.addColorStop(.72,'#6a3a3a');g.addColorStop(.73,'#0d2741');g.addColorStop(1,'#050f1e');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<110;i++){var x=(((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*1920)),y=(((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*420));c.globalAlpha=.2+.5*Math.abs(Math.sin(t*.8+i));dot(c,x,y,1.4+(i%3)*.6,'#dfeaff')}c.globalAlpha=1;
  CRA.volcano(c,1440,300,940,492,t);
  /* 바다 */
  var sea=c.createLinearGradient(0,786,0,1080);sea.addColorStop(0,'#123455');sea.addColorStop(1,'#050f1e');c.fillStyle=sea;c.fillRect(0,786,W,294);
  c.strokeStyle='rgba(255,170,110,.35)';c.lineWidth=4;for(var k=0;k<22;k++){var yy=800+((Math.abs(Math.sin(k*12.9898+4.1)*43758.5453)%1)*250),xx=1180+(((Math.abs(Math.sin(k*78.233+1.3)*24634.6345)%1)*520))+Math.sin(t+k)*14;c.beginPath();c.moveTo(xx,yy);c.lineTo(xx+40+(k%4)*20,yy);c.stroke()}
  /* 지진계 종이: 펜이 흔들리며 기록 */
  var px=1010,py=600,pw=800,ph=130;c.save();c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=26;c.shadowOffsetY=12;rr(c,px,py,pw,ph,16,'#efe8d8');c.restore();
  c.strokeStyle='rgba(120,100,70,.28)';c.lineWidth=1.5;for(var gx=px+20;gx<px+pw;gx+=40){c.beginPath();c.moveTo(gx,py+8);c.lineTo(gx,py+ph-8);c.stroke()}
  c.save();rr(c,px,py,pw,ph,16);c.clip();c.strokeStyle='#8b1e14';c.lineWidth=3;c.lineJoin='round';c.beginPath();var pen=px+pw-60,py0=py+ph/2,lastY=py0;
  for(var X=px+14;X<=pen;X+=3){var u=(X+t*90)%560,a=u>300&&u<440?Math.sin((u-300)/140*3.14159):0,yv=py0+Math.sin((X+t*90)*.21)*(3+a*46)+Math.sin((X+t*90)*.57)*a*12;X===px+14?c.moveTo(X,yv):c.lineTo(X,yv);lastY=yv}
  c.stroke();c.restore();
  c.strokeStyle='#31343c';c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(pen+70,py-24);c.lineTo(pen,lastY);c.stroke();dot(c,pen,lastY,7,'#8b1e14');dot(c,pen+70,py-24,13,'#4a4f5a');
};

/* ---------- 정리 카드 ---------- */
function endBg(c,w,h){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#223349');g.addColorStop(1,'#0b121c');c.fillStyle=g;c.fillRect(0,0,w,h)}
var EM=null,EC={};
function eMap(){return EM||(EM=CR9.map(8,16,480))}
function eLayer(key,paint){if(!EC[key]){var cv=document.createElement('canvas');cv.width=992;cv.height=600;var g=cv.getContext('2d');g.setTransform(2,0,0,2,0,0);paint(g);EC[key]=cv}return EC[key]}
END=[
 function(c,w,h,t){endBg(c,w,h);var m=eMap();CR9.base(c,m);c.drawImage(eLayer('a',function(g){CR9.quakes(g,m,0,CR9.Q.length,1.2,.8);CR9.volcs(g,m,2,.95)}),0,0,w,h);label(c,'▲ 화산대 · ● 지진대',w/2,h-16,'#ffd60a',29,'center',900)},
 function(c,w,h,t){endBg(c,w,h);c.fillStyle='#7a3320';c.fillRect(20,170,456,88);c.fillStyle='#8a5a38';c.fillRect(20,74,456,96);c.fillStyle='#1f5f93';c.fillRect(20,50,200,12);c.fillStyle='#3d3f46';c.fillRect(20,62,200,14);c.fillStyle='#b99a72';c.beginPath();c.moveTo(220,76);c.lineTo(250,50);c.lineTo(330,26);c.lineTo(390,48);c.lineTo(476,44);c.lineTo(476,90);c.lineTo(250,86);c.closePath();c.fill();
   c.strokeStyle='#ffd60a';c.lineWidth=5;c.globalAlpha=.6+.4*Math.sin(t*3);c.strokeRect(20,44,456,126);c.globalAlpha=1;label(c,'판 (약 100 km)',248,138,'#ffd60a',30,'center',900);label(c,'지각 + 맨틀 윗부분',w/2,h-12,'#fff',28,'center',900)},
 function(c,w,h,t){endBg(c,w,h);var m=eMap();CR9.base(c,m);c.drawImage(eLayer('a',function(g){CR9.quakes(g,m,0,CR9.Q.length,1.2,.8);CR9.volcs(g,m,2,.95)}),0,0,w,h);CR9.bounds(c,m,1.6,'#7df9ff',.6+.4*Math.sin(t*3));label(c,'경계에서 자주 일어나요',w/2,h-16,'#7df9ff',29,'center',900)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(0,function(c,w,h,t){var u=(t/3.2)%1,x=0.019*w+u*0.966*w,g=c.createLinearGradient(x-40,0,x+40,0);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(.5,"rgba(255,255,255,.28)");g.addColorStop(1,"rgba(255,255,255,0)");c.beginPath();c.rect(0.019*w,0.056*h,0.966*w,0.760*h);c.clip();c.fillStyle=g;c.fillRect(x-40,0.056*h,80,0.760*h)});
