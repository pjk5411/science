/* 날씨와 기후 변화 6차시 「위도별 에너지와 대기 대순환의 역할」 · 장면 그림과 실험 연결
   실험: wx6-core.js 의 WX6.createBeam(햇빛 다발 비추기) · createLat(위도별 흡수·방출, 경계선) · createCarry(대순환 켜고 끄기)
   과학 약속: 1년 평균 예시 모형(수치·단위는 보이지 않음). 흡수 = 방출인 곳 약 38°. 저위도 남음, 고위도 부족, 지구 전체는 흡수 합 = 방출 합.
   햇빛은 나란히 들어오고, 극이 추운 까닭은 거리가 아니라 태양 고도. 대순환은 에너지를 옮길 뿐 만들지 않음.
   공기의 흐름(순환 3개)과 에너지가 옮겨지는 방향(적도 → 극)은 따로 그림. 전향력·자전 없는 순환은 5차시 도전에서만, 해류는 다음 단원.
   남음 = 빗금, 부족 = 점 무늬 (색만으로 구분하지 않음). 그래프 가로축은 땅 넓이에 비례(sin 위도), 화면에 밝힘.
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
/* 정답 단계에서만 정답 그림을 켜고, 그 앞 단계로 돌아가면 그 단계가 켠 것만 다시 끔 */
function byStep(at,lv){var mine=false;return function(core,s){var i=core.info();if(s>=at){var want=lv?Math.max(lv(s),i.reveal||0):true;if(!i.reveal||(lv&&i.reveal<want)){core.reveal(want);mine=true}}else if(mine){core.reveal(0);mine=false}}}
bindLab('sc-beam','#beamCv','#beamLog','#beamRe',function(){return WX6.createBeam()},byStep(2,function(){return 2}));
bindLab('sc-lat','#latCv','#latLog','#latRe',function(){return WX6.createLat()},byStep(1,function(s){return s>=2?2:1}));
bindLab('sc-carry','#carryCv','#carryLog','#carryRe',function(){return WX6.createCarry()},byStep(2,function(){return 2}));
}catch(e){console.error(e)}

try{
var K=WX6.colors,RAD=Math.PI/180;
/* 그래프 그리기 (개념·도전·정리 카드 공용) : 상자 (x,y,w,h) 안에, 가로축 = sin(위도) */
function graph(c,x,y,w,h,o){o=o||{};
  var gx=function(u){return x+40+(w-60)*u},gy=function(v){return y+h-40-(h-70)*(v-.1)/1};
  var path=function(a,b){return function(){c.beginPath();var i,u;for(i=0;i<=60;i++){u=a+(b-a)*i/60;if(i)c.lineTo(gx(u),gy(WX6.Ax(u)));else c.moveTo(gx(u),gy(WX6.Ax(u)))}for(i=60;i>=0;i--){u=a+(b-a)*i/60;c.lineTo(gx(u),gy(WX6.Ex(u)))}c.closePath()}};
  c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.beginPath();c.moveTo(gx(0),gy(1.1));c.lineTo(gx(0),gy(.1));c.lineTo(gx(1)+4,gy(.1));c.stroke();
  (o.ticks||[0,30,60,90]).forEach(function(l){var X=gx(Math.sin(l*RAD));label(c,l+'°',X,gy(.1)+24,'rgba(255,255,255,.85)',o.fs||16,'center',800)});
  if(o.more)WX6.hatch(c,path(0,WX6.X0),K.MORE);if(o.less)WX6.dots(c,path(WX6.X0,1),K.LESS);
  var cur=function(f,col,dash){c.strokeStyle=col;c.lineWidth=4;c.setLineDash(dash||[]);c.beginPath();for(var i=0;i<=90;i++){var u=i/90;if(i)c.lineTo(gx(u),gy(f(u)));else c.moveTo(gx(u),gy(f(u)))}c.stroke();c.setLineDash([])};
  if(o.curves!==false){cur(WX6.Ax,K.ABS);cur(WX6.Ex,K.EMI,[10,6])}
  if(o.bound){var bx=gx(WX6.X0);c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(bx,gy(1.1));c.lineTo(bx,gy(.1));c.stroke();tag(c,'약 38°',bx,gy(1.1)+2,'#fff',o.fs||17)}
  return {gx:gx,gy:gy};
}

/* 도입 · 햇빛을 많이 받는 적도, 적게 받는 극 · 해마다 비슷한 온도 */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function thermo(x,y,hgt,v,name,col){rr(c,x-16,y,32,hgt,16,'rgba(255,255,255,.14)');dot(c,x,y+hgt+12,26,col);rr(c,x-8,y+10+(hgt-20)*(1-v),16,(hgt-20)*v+14,8,col);label(c,name,x,y+hgt+70,'#fff',22,'center',800)}
  function draw(t){
    c.fillStyle='#05070d';c.fillRect(0,0,W,H);
    WX6.sun(c,60,300,40,t);label(c,'태양',60,372,K.SUN,20,'center',800);
    var CX=430,CY=300,R=210;
    c.strokeStyle='rgba(255,214,10,.35)';c.lineWidth=3;for(var y=CY-R+14;y<=CY+R-14;y+=28){var xe=CX-Math.sqrt(R*R-(CY-y)*(CY-y));c.beginPath();c.moveTo(120,y);c.lineTo(xe,y);c.stroke()}
    var g=c.createRadialGradient(CX-60,CY-60,30,CX,CY,R);g.addColorStop(0,'#3f7fb8');g.addColorStop(1,'#17375a');c.fillStyle=g;c.beginPath();c.arc(CX,CY,R,0,6.2832);c.fill();
    c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.arc(CX,CY,R,-Math.PI/2,Math.PI/2);c.closePath();c.fill();
    c.strokeStyle='rgba(255,214,10,.75)';c.lineWidth=2;c.beginPath();c.moveTo(CX-R,CY);c.lineTo(CX+R,CY);c.stroke();label(c,'적도',CX+R+12,CY+7,'#ffd60a',18,'left',800);
    label(c,'극',CX,CY-R-12,'#fff',18,'center',800);
    /* 적도 · 극 온도계 (해마다) */
    var yr=st>=2?Math.floor(t*1.2)%5:0;
    thermo(820,140,280,.78,'적도 지방','#ff9f6a');thermo(980,140,280,.2,'극지방','#7fc8ff');
    if(st>=1){tag(c,'햇빛 많이',CX-R+40,CY-30,K.SUN,20);tag(c,'햇빛 적게',CX-70,CY-R+40,K.SUN,20)}
    if(st>=2){rr(c,740,560,340,60,14,'rgba(255,255,255,.08)');label(c,(2020+yr)+'년 · 1년 평균',910,600,'#fff',22,'center',800);label(c,'해마다 거의 같아요',910,660,'#ffd60a',22,'center',800)}
    if(st>=3){label(c,'?',CX+40,CY+110,'#ffd60a',90,'center',900)}
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 개념 · 위도에 따른 에너지 불균형 (그래프 + 적도에서 올라가는 공기) */
(function(){
  var cv=$('#conceptCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function draw(t){
    c.fillStyle='#05070d';c.fillRect(0,0,W,H);rr(c,20,20,W-40,H-40,18,'rgba(255,255,255,.04)');
    var G=graph(c,60,60,1000,560,{more:st>=1,less:st>=2,bound:st>=1,ticks:[0,10,20,30,45,60,90],fs:18});
    dot(c,560,46,8,K.ABS);label(c,'흡수 (태양 복사)',576,53,K.ABS,19,'left',800);c.strokeStyle=K.EMI;c.lineWidth=4;c.setLineDash([10,6]);c.beginPath();c.moveTo(810,46);c.lineTo(850,46);c.stroke();c.setLineDash([]);label(c,'방출 (지구 복사)',860,53,K.EMI,19,'left',800);
    label(c,'위도 (적도 → 북극, 땅 넓이에 비례)',560,670,'#e5e5ea',19,'center',800);
    if(st>=1)tag(c,'남음 (빗금)',G.gx(WX6.X0/2),G.gy(.42),K.MORE,22);
    if(st>=2)tag(c,'부족 (점 무늬)',G.gx((1+WX6.X0)/2),G.gy(.36),K.LESS,22);
    if(st>=3)tag(c,'지구 전체: 흡수 합 = 방출 합',560,720,'#fff',22);
    if(st>=4){/* 적도 쪽에서 데워진 공기가 올라감 */
      var x0=G.gx(.06),y0=G.gy(1.08);for(var k=0;k<3;k++){var u=((t*.5+k/3)%1);arrow(c,x0+k*34,y0+30-u*0,x0+k*34,y0-40-u*30,'#ff9f0a',5)}
      tag(c,'적도: 데워진 공기가 올라가요',G.gx(.06)+190,G.gy(1.08)-60,'#ff9f0a',20)}
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-concept',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 개념 · 대기 대순환의 역할 (에너지 운반 화살표와 공기의 흐름을 따로) */
(function(){
  var cv=$('#roleCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  var GX=60,GY=700,GR=400,HS=90;
  function P(lat,z){var f=lat*RAD,r=GR+z*HS;return [GX+r*Math.cos(f),GY-r*Math.sin(f)]}
  function draw(t){
    c.fillStyle='#05070d';c.fillRect(0,0,W,H);
    c.fillStyle='rgba(120,190,255,.12)';c.beginPath();c.arc(GX,GY,GR+HS,-Math.PI/2,0);c.lineTo(GX,GY);c.closePath();c.fill();
    var g=c.createRadialGradient(GX+60,GY-60,30,GX,GY,GR);g.addColorStop(0,'#3f7fb8');g.addColorStop(1,'#17375a');c.fillStyle=g;c.beginPath();c.moveTo(GX,GY);c.arc(GX,GY,GR,-Math.PI/2,0);c.closePath();c.fill();
    /* 저위도(빗금) · 고위도(점) */
    var sector=function(a0,a1){return function(){c.beginPath();c.moveTo(GX,GY);c.arc(GX,GY,GR,-a1*RAD,-a0*RAD);c.closePath()}};
    c.globalAlpha=.55;WX6.hatch(c,sector(0,38),K.MORE);WX6.dots(c,sector(38,90),K.LESS);c.globalAlpha=1;
    var p=P(16,-1.3);tag(c,'저위도: 남음',p[0],p[1],K.MORE,20);p=P(68,-1.6);tag(c,'고위도: 부족',p[0],p[1],K.LESS,20);
    /* 공기의 흐름: 순환 3개 (흐리게, 4단계에서 또렷하게) */
    var aa=st>=4?.9:.35;
    [0,1,2].forEach(function(i){var pts=[];for(var k=0;k<=48;k++){var th=k/48*6.2832,s=.5+.38*Math.cos(th),z=.5+.34*Math.sin(th);pts.push(P(i*30+s*30,z))}
      c.strokeStyle='rgba(200,220,255,'+aa+')';c.lineWidth=3;c.setLineDash([6,6]);c.beginPath();pts.forEach(function(q,k){if(k)c.lineTo(q[0],q[1]);else c.moveTo(q[0],q[1])});c.stroke();c.setLineDash([]);
      var sg=i%2===0?-1:1;[36,12].forEach(function(k){var p0=pts[k],p1=pts[sg<0?k-3:k+3];arrow(c,p0[0],p0[1],p1[0],p1[1],'rgba(200,220,255,'+aa+')',3)})});
    if(st>=4){var q=P(45,1.6);tag(c,'공기의 흐름: 순환 3개',q[0]+150,q[1]-30,'#dfe8ff',19)}
    /* 에너지 운반: 적도 → 극 */
    if(st>=1){var path=[];for(var k=0;k<=60;k++)path.push(P(6+78*k/60,1.25));
      c.strokeStyle='rgba(255,159,10,.35)';c.lineWidth=24;c.lineCap='round';c.beginPath();path.forEach(function(q,i){if(i)c.lineTo(q[0],q[1]);else c.moveTo(q[0],q[1])});c.stroke();
      var e=path[60],f=path[52];arrow(c,f[0],f[1],e[0]+(e[0]-f[0])*.5,e[1]+(e[1]-f[1])*.5,K.ENERGY,12);
      for(var m=0;m<12;m++){var u=((t*.12+m/12)%1),q2=path[Math.floor(u*58)];rr(c,q2[0]-10,q2[1]-10,20,20,4,'#fff3c4');c.strokeStyle=K.ENERGY;c.lineWidth=3;c.stroke()}
      var q3=P(30,1.9);tag(c,'에너지 운반: 저위도 → 고위도',q3[0]+60,q3[1],K.ENERGY,21)}
    if(st>=2){rr(c,690,40,420,110,16,'rgba(255,255,255,.07)');label(c,'남는 에너지',785,80,K.MORE,18,'center',900);label(c,'=',900,84,'#fff',26,'center',900);label(c,'부족한 에너지',1010,80,K.LESS,18,'center',900);label(c,'옮겨 나눌 뿐, 새로 생기지 않아요',900,130,'#fff',19,'center',800)}
    if(st>=3){rr(c,700,170,390,100,16,'rgba(255,255,255,.07)');label(c,'온도 차가 계속 커지지 않아요',895,230,'#ffd60a',21,'center',900)}
    label(c,'대기 두께 과장',W-16,H-14,'rgba(255,255,255,.7)',16,'right',700);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-role',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 도전 풀이 · 남는 넓이와 부족한 넓이 (넓이 막대는 정답 보기 뒤) */
(function(){
  var cv=$('#areaCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),sc=cv.closest('section');
  var sMore=WX6.integ(function(u){return WX6.Ax(u)-WX6.Ex(u)},0,WX6.X0),sLess=WX6.integ(function(u){return WX6.Ex(u)-WX6.Ax(u)},WX6.X0,1);
  function draw(){
    c.fillStyle='#05070d';c.fillRect(0,0,W,H);rr(c,20,20,W-40,H-40,18,'rgba(255,255,255,.04)');
    var G=graph(c,60,40,1000,540,{more:true,less:true,bound:true,ticks:[0,10,20,30,45,60,90],fs:18});
    tag(c,'남음 (빗금)',G.gx(WX6.X0/2),G.gy(.42),K.MORE,22);tag(c,'부족 (점 무늬)',G.gx((1+WX6.X0)/2),G.gy(.36),K.LESS,22);
    label(c,'위도 (땅 넓이에 비례)',560,630,'#e5e5ea',19,'center',800);
    var shown=sc&&sc.querySelector('.qa')&&getComputedStyle(sc.querySelector('.qa')).opacity>.5;
    if(shown){var k=420/Math.max(sMore,sLess);rr(c,190,664,k*sMore,26,8,K.MORE);label(c,'남는 넓이',178,686,K.MORE,19,'right',800);rr(c,190,700,k*sLess,26,8,K.LESS);label(c,'부족한 넓이',178,722,K.LESS,19,'right',800);label(c,'같아요',k*sMore+210,706,'#fff',22,'left',900)}
  }
  draw();var rf=0;function lp(){draw();rf=requestAnimationFrame(lp)}
  reg('sc-ch-area',{enter:function(){cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 표지 모션: 나란한 햇빛과 지구(earth-globe.png), 적도선과 적도·극의 온도계 (결과·수치 없음) */
var EARTH6=new Image();EARTH6.src='../../assets/img/earth-globe.png';
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#02040b');g.addColorStop(1,'#0b1f3a');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<70;i++){var a=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1),b=(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1);c.globalAlpha=.2+.6*Math.abs(Math.sin(t*1.1+i));dot(c,a*W,b*H,1.2+((i*13)%3)*.6,'#fff')}c.globalAlpha=1;
  var X=1420,Y=470,Rr=290;
  /* 나란한 햇빛 */
  for(var y=Y-Rr+16;y<=Y+Rr-16;y+=34){var xe=X-Math.sqrt(Rr*Rr-(Y-y)*(Y-y)),ph=(t*160+y*3)%120;c.strokeStyle='rgba(255,214,10,.25)';c.lineWidth=3;c.beginPath();c.moveTo(900,y);c.lineTo(xe,y);c.stroke();
    for(var xx=900+ph;xx<xe-30;xx+=120){c.strokeStyle='rgba(255,214,10,.8)';c.lineWidth=3;c.beginPath();c.moveTo(xx,y);c.lineTo(xx+40,y);c.stroke()}}
  /* 옅은 대기 빛 */
  var hl=c.createRadialGradient(X,Y,Rr*.94,X,Y,Rr*1.14);hl.addColorStop(0,'rgba(90,170,255,.26)');hl.addColorStop(1,'rgba(90,170,255,0)');c.fillStyle=hl;c.beginPath();c.arc(X,Y,Rr*1.14,0,6.2832);c.fill();
  /* 지구: AI 일러스트 earth-globe.png (원으로 클리핑) */
  c.save();c.beginPath();c.arc(X,Y,Rr,0,6.2832);c.clip();
  if(EARTH6.complete&&EARTH6.naturalWidth){
    c.drawImage(EARTH6,X-Rr,Y-Rr,2*Rr,2*Rr);
    var sh=c.createRadialGradient(X-Rr*.32,Y-Rr*.38,Rr*.3,X,Y,Rr*1.08);sh.addColorStop(.62,'rgba(3,8,18,0)');sh.addColorStop(1,'rgba(3,8,18,.4)');c.fillStyle=sh;c.fillRect(X-Rr,Y-Rr,2*Rr,2*Rr);
  }else{
    var gg=c.createRadialGradient(X-90,Y-100,40,X,Y,Rr);gg.addColorStop(0,'#3a86c8');gg.addColorStop(1,'#0f2f52');c.fillStyle=gg;c.fillRect(X-Rr,Y-Rr,2*Rr,2*Rr);
    c.fillStyle='rgba(240,248,255,.85)';c.fillRect(X-Rr,Y-Rr,2*Rr,52);
  }
  c.restore();
  c.strokeStyle='rgba(150,205,255,.5)';c.lineWidth=3;c.beginPath();c.arc(X,Y,Rr,0,6.2832);c.stroke();
  /* 적도선: 지구를 가로질러 적도 온도계 쪽으로 */
  c.strokeStyle='rgba(255,214,10,.75)';c.lineWidth=3;c.beginPath();c.moveTo(X-Rr,Y);c.lineTo(1746,Y);c.stroke();
  /* 온도계 두 개 (눈금 숫자 없음) · 지구 오른쪽에 나란히 */
  function th(x,y,v,col,name){rr(c,x-18,y,36,300,18,'rgba(255,255,255,.18)');dot(c,x,y+312,30,col);rr(c,x-9,y+12+276*(1-v),18,276*v+16,9,col);c.fillStyle='#fff';c.font='800 30px Pretendard Variable, system-ui';c.textAlign='center';c.fillText(name,x,y+390)}
  th(1770,120,.75+.02*Math.sin(t),'#ff9f6a','적도');th(1868,120,.2+.02*Math.sin(t+1),'#7fc8ff','극');
};

/* 정리 카드 */
END=[
  /* ① 저위도 남음: 흡수 막대 > 방출 막대 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');WX6.sun(c,60,70,26,t);
    var a=WX6.A(15),e=WX6.E(15),k=(w-180)/1.05,u=Math.min(1,t/1.2);
    label(c,'흡수',50,150,K.ABS,22,'left',900);rr(c,120,128,k*a*u,30,8,K.ABS);
    label(c,'방출',50,210,K.EMI,22,'left',900);rr(c,120,188,k*e*u,30,8,K.EMI);
    if(u>=1){var x1=120+k*e,x2=120+k*a;c.save();c.beginPath();c.rect(x1,120,x2-x1,46);c.clip();c.strokeStyle=K.MORE;c.lineWidth=3;c.beginPath();for(var q=x1-60;q<x2+60;q+=10){c.moveTo(q,166);c.lineTo(q+46,120)}c.stroke();c.restore();label(c,'남음',(x1+x2)/2,262,K.MORE,22,'center',900)}},
  /* ② 경계 약 38° 그래프 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');graph(c,6,10,w-12,h-10,{more:t>.6,less:t>1.2,bound:true,ticks:[0,38,90],fs:16})},
  /* ③ 대순환이 에너지를 옮김 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var GX=20,GY=h-16,R=Math.min(w-60,h-50);
    c.fillStyle='#2a5f93';c.beginPath();c.moveTo(GX,GY);c.arc(GX,GY,R*.8,-Math.PI/2,0);c.closePath();c.fill();
    var pts=[];for(var k=0;k<=40;k++){var f=(6+78*k/40)*RAD;pts.push([GX+R*.95*Math.cos(f),GY-R*.95*Math.sin(f)])}
    c.strokeStyle='rgba(255,159,10,.4)';c.lineWidth=16;c.lineCap='round';c.beginPath();pts.forEach(function(p,i){if(i)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1])});c.stroke();
    var e=pts[40],f=pts[35];arrow(c,f[0],f[1],e[0]+(e[0]-f[0])*.6,e[1]+(e[1]-f[1])*.6,K.ENERGY,9);
    for(var m=0;m<6;m++){var p=pts[Math.floor(((t*.2+m/6)%1)*38)];rr(c,p[0]-8,p[1]-8,16,16,3,'#fff3c4')}
    label(c,'저위도 → 고위도',w-20,40,K.ENERGY,22,'right',900)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(0,function(c,w,h,t){var k=EndFx.k(t,3,1.5);if(k===0){EndFx.box(c,0.236*w,0.418*h,0.591*w,0.125*h,t,'#ffffff')}if(k===1){EndFx.box(c,0.236*w,0.617*h,0.517*w,0.125*h,t,'#ffffff')}if(k===2){EndFx.box(c,0.741*w,0.390*h,0.089*w,0.181*h,t,'#ffffff')}});
EndFx.add(1,function(c,w,h,t){var u=(t/4)%1;var x=0.095*w+u*0.852*w;c.strokeStyle="rgba(255,255,255,.55)";c.lineWidth=2;c.setLineDash([6,6]);c.beginPath();c.moveTo(x,0.153*h);c.lineTo(x,0.861*h);c.stroke();c.setLineDash([]);EndFx.flow(c,[[0.095*w,0.209*h],[0.295*w,0.240*h],[0.464*w,0.310*h],[0.620*w,0.404*h],[0.781*w,0.554*h],[0.947*w,0.732*h]],t,4,'#ffe070');EndFx.flow(c,[[0.095*w,0.307*h],[0.295*w,0.334*h],[0.464*w,0.362*h],[0.620*w,0.404*h],[0.781*w,0.446*h],[0.947*w,0.467*h]],t,4,'#ff9a80')});
