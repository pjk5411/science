/* 수권과 해수의 순환 8차시 「해류의 역할과 단원 정리」 · 장면 그림과 실험 연결
   실험: oc8-core.js 의 OC8.createCarry(해류가 열을 나르면 · 위도별 수온 모형) · createDrift(바다 쓰레기는 어디로 · 관측 자료 · 수거 장치)
   과학 약속: 해류는 순환하며 저위도의 남는 에너지를 고위도로 옮겨 지구의 에너지를 재분배하고 기후에 영향을 줌(순환이 변하면 기후 변화 가능).
   대기도 열을 나름(한 줄). 바다 쓰레기는 해류를 따라 이동(모형), 순환 가운데에 모이는 것은 관측 사실로만(까닭 = 지구 자전은 다루지 않음).
   우리 바다: 쿠로시오에서 갈라진 따뜻한 해류가 남해·동해 쪽으로(한 줄, 남해가 따뜻한 가장 큰 까닭은 위도). 영화 속 과장 사례는 쓰지 않음.
   표지·도입에는 해류 화살표·쓰레기가 가는 길을 그리지 않음. 난류·한류는 색과 함께 선 무늬(실선/긴 점선)·글자로 구분.
   해안선은 Natural Earth 1:110m(북태평양, OC7) · 1:10m(우리나라 둘레, OC6) 실제 모양(퍼블릭 도메인).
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
bindLab('sc-carry','#carryCv','#carryLog','#carryRe',function(){return OC8.createCarry()});
bindLab('sc-drift','#driftCv','#driftLog','#driftRe',function(){return OC8.createDrift()});
}catch(e){console.error(e)}

try{
var TAU8=6.2832;
function sea8(c,x,y,w,h,t,n){var g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#174f86');g.addColorStop(1,'#1d6aa8');c.fillStyle=g;c.fillRect(x,y,w,h);
  for(var j=0;j<(n||14);j++){c.strokeStyle='rgba(255,255,255,'+(.05+.03*(j%3))+')';c.lineWidth=2;c.beginPath();for(var X=x;X<=x+w;X+=14){var yy=y+20+j*h/(n||14)+Math.sin(X*.012+t*(.5+.05*j)+j)*6;if(X>x)c.lineTo(X,yy);else c.moveTo(X,yy)}c.stroke()}}
/* 수거 장치 (U자 울타리 · 위에서 본 모습) */
function device8(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#ffd60a';c.lineWidth=6;c.beginPath();c.arc(0,0,40,.2*Math.PI,.8*Math.PI,true);c.stroke();
  c.fillStyle='#ff9f0a';for(var i=0;i<9;i++){var a=.2*Math.PI-i*(1.4*Math.PI/8);c.beginPath();c.arc(Math.cos(a)*40,Math.sin(a)*40,4,0,TAU8);c.fill()}
  c.fillStyle='#e5e5ea';c.strokeStyle='#3a3a3c';c.lineWidth=2;[.2,.8].forEach(function(f){var a=f*Math.PI;c.beginPath();c.rect(Math.cos(a)*40-9,Math.sin(a)*40-6,18,12);c.fill();c.stroke()});c.restore()}
/* 따뜻한 물·차가운 물 알갱이가 해류 길을 따라 (빨강 원 = 따뜻한 물 · 파랑 네모 = 차가운 물) */
function parcels8(c,m,cu,t,warm,n,sp){var P=cu.p,L=[0];for(var i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));var tot=L[L.length-1];
  for(var k=0;k<n;k++){var d=((t*(sp||6)+k*tot/n)%tot),j=1;while(j<L.length-1&&L[j]<d)j++;var f=(d-L[j-1])/(L[j]-L[j-1]||1),lo=P[j-1][0]+(P[j][0]-P[j-1][0])*f,la=P[j-1][1]+(P[j][1]-P[j-1][1])*f,X=m.px(lo),Y=m.py(la);
    c.fillStyle=warm?'#ff8a7a':'#7fd0ff';c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=1.5;if(warm){c.beginPath();c.arc(X,Y,6,0,TAU8);c.fill();c.stroke()}else{c.fillRect(X-5.5,Y-5.5,11,11);c.strokeRect(X-5.5,Y-5.5,11,11)}}}

/* ---------- 표지 · 북태평양 위에 떠 있는 쓰레기 (해류·이동 길 없음) ---------- */
var CMAP8=null,CTR8=null;
COVER=function(c,W,H,t){
  if(!CMAP8)CMAP8=OC7.Map(0,0,1920,100,250,-5,64);var m=CMAP8;
  if(!CTR8){CTR8=[];for(var i=0;i<34;i++){var lo,la,k=0;do{lo=150+Math.random()*95;la=12+Math.random()*40;k++}while(OC7.isLand(lo,la)&&k<20);CTR8.push([lo,la,i%3,Math.random()*6])}}
  sea8(c,0,0,W,H,t,20);m.land(c,'#557043','rgba(20,30,15,.5)');
  CTR8.forEach(function(q){OC8.trash(c,m.px(q[0]),m.py(q[1])+Math.sin(t*1.2+q[3])*4,q[2],1.9,q[3]+Math.sin(t+q[3])*.25)});
  var e=c.createLinearGradient(0,0,1100,0);e.addColorStop(0,'rgba(6,20,38,.92)');e.addColorStop(.7,'rgba(6,20,38,.45)');e.addColorStop(1,'rgba(6,20,38,0)');c.fillStyle=e;c.fillRect(0,0,1100,H);
  label(c,'해안선: Natural Earth 자료 · 쓰레기 크기는 과장',W-30,1040,'rgba(255,255,255,.5)',20,'right',600);
};

/* ---------- 도입 · 단원 처음의 질문 (쓰레기가 가는 길은 그리지 않음) ---------- */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0,m=OC7.Map(20,70,1080,112,254,0,60),TR=[];
  for(var i=0;i<26;i++){var lo,la,k=0;do{lo=150+Math.random()*90;la=14+Math.random()*34;k++}while(OC7.isLand(lo,la)&&k<20);TR.push([lo,la,i%3,Math.random()*6])}
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    c.save();c.beginPath();c.rect(m.x,m.y,m.w,m.h);c.clip();sea8(c,m.x,m.y,m.w,m.h,t,12);
    if(st>=2)OC7.CUR.forEach(function(cu){OC7.drawCur(c,m,cu,t,{kind:true,lw:6})});
    m.land(c);c.restore();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.strokeRect(m.x,m.y,m.w,m.h);
    label(c,'북태평양',m.px(170),m.py(53),'rgba(255,255,255,.8)',26,'center',800);
    if(st>=1){TR.forEach(function(q){OC8.trash(c,m.px(q[0]),m.py(q[1])+Math.sin(t*1.3+q[3])*3,q[2],1.3,q[3])});device8(c,m.px(205),m.py(31),1.1,t);tag(c,'쓰레기를 모으는 장치',m.px(205),m.py(31)-58,'#ffd60a',20);}
    if(st>=2)tag(c,'지난 시간: 시계 방향으로 이어진 해류',m.px(183),m.py(4),'#fff',20);
    if(st>=3){[[141,33],[228,33]].forEach(function(q,i){var X=m.px(q[0]),Y=m.py(q[1]);c.fillStyle='#f2f2f7';rr(c,X-9,Y-56,18,66,9,'#f2f2f7');c.fillStyle='#ff453a';c.beginPath();c.arc(X,Y+12,12,0,TAU8);c.fill();c.fillRect(X-4,Y-40,8,50);label(c,'?',X+30,Y-14,'#ffd60a',40,'center',900)});}
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* ---------- 개념 · 해류의 역할 (남는 에너지 → 부족한 곳, 재분배, 기후) ---------- */
(function(){
  var cv=$('#roleCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0,m=OC7.Map(470,402,630,112,254,8,58),Z0=OC8.zonal(0),Z1=OC8.zonal(1);
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    /* 위: 위도별로 받는 에너지(해) · 내보내는 에너지 (모양만, 날씨 단원 6차시와 같은 약속) */
    label(c,'위도별 에너지 (모양만 나타냄)',40,44,'#fff',22,'left',800);
    var x0=70,y0=330,bw=1000/9;
    for(var i=0;i<9;i++){var la=i*10+5,inE=Math.cos(la*Math.PI/180)*240+20,outE=150+70*Math.cos(la*Math.PI/180),X=x0+i*bw;
      c.fillStyle='#ffd60a';c.fillRect(X+10,y0-inE,bw/2-14,inE);c.fillStyle='#8e8e93';c.fillRect(X+bw/2,y0-outE,bw/2-14,outE);
      label(c,la+'°',X+bw/2,y0+26,'rgba(255,255,255,.75)',16,'center',700);
      if(st>=1){var d=inE-outE;label(c,Math.abs(d)<8?'비슷':d>0?'남음':'부족',X+bw/2,y0-Math.max(inE,outE)-10,Math.abs(d)<8?'#fff':d>0?'#ffb3ab':'#8ad2ff',17,'center',900)}}
    c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.beginPath();c.moveTo(x0,y0);c.lineTo(x0+1000,y0);c.stroke();
    c.fillStyle='#ffd60a';c.fillRect(760,30,22,16);label(c,'받는 에너지',790,45,'#fff',17,'left',700);c.fillStyle='#8e8e93';c.fillRect(910,30,22,16);label(c,'내보내는 에너지',940,45,'#fff',17,'left',700);
    if(st>=1){c.save();c.strokeStyle='rgba(255,107,94,.9)';c.lineWidth=7;c.setLineDash([16,10]);c.lineDashOffset=-t*30;c.beginPath();c.moveTo(x0+bw*1.5,y0-260);c.quadraticCurveTo(x0+bw*4.5,y0-330,x0+bw*7.5,y0-200);c.stroke();c.setLineDash([]);
      arrow(c,x0+bw*7.2,y0-216,x0+bw*7.6,y0-196,'#ff6b5e',7);c.restore();tag(c,'해류(와 대기)가 남는 에너지를 옮겨요',x0+bw*4.5,y0-300,'#ffd60a',20)}
    /* 아래 왼쪽: 해류가 있을 때 · 없을 때 위도별 수온 */
    rr(c,20,370,430,370,14,'rgba(255,255,255,.06)');label(c,'위도별 수온 (예시 모형)',235,404,'#fff',19,'center',800);
    var gx=function(v){return 70+(Math.max(-1.8,v)+4)/36*350},gy=function(la){return 700-la/60*270};
    c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1.5;c.beginPath();c.moveTo(70,gy(60));c.lineTo(70,700);c.lineTo(424,700);c.stroke();
    [0,30,60].forEach(function(la){label(c,la+'°',60,gy(la)+6,'rgba(255,255,255,.7)',15,'right',700)});[0,15,30].forEach(function(v){label(c,v+'°C',gx(v),724,'rgba(255,255,255,.7)',14,'center',700)});
    function pl(Z,col,dash){c.save();c.strokeStyle=col;c.lineWidth=4;c.setLineDash(dash||[]);c.beginPath();for(var i=0;i<25;i++){var X=gx(Z.T[i]),Y=gy(i*2.5);if(i)c.lineTo(X,Y);else c.moveTo(X,Y)}c.stroke();c.restore()}
    if(st>=3){pl(Z0,'#bfe6ff',[10,7]);pl(Z1,'#ffd60a');label(c,'점선: 해류 없음(가정)',250,440,'#bfe6ff',16,'left',800);label(c,'실선: 해류 있음',250,464,'#ffd60a',16,'left',800)}
    else label(c,'③에서 나와요',235,560,'rgba(255,255,255,.5)',18,'center',700);
    /* 아래 오른쪽: 북태평양에서 해류가 나르는 물 */
    c.save();c.beginPath();c.rect(m.x,m.y,m.w,m.h);c.clip();sea8(c,m.x,m.y,m.w,m.h,t,8);m.land(c);
    if(st>=2){OC7.drawCur(c,m,OC7.CUR[1],t,{kind:true,lw:5});OC7.drawCur(c,m,OC7.CUR[3],t,{kind:true,lw:5});parcels8(c,m,OC7.CUR[1],t,true,6,5);parcels8(c,m,OC7.CUR[3],t,false,6,5)}
    c.restore();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.strokeRect(m.x,m.y,m.w,m.h);
    if(st>=2){tag(c,'난류: 따뜻한 물 → 고위도',m.px(150),m.py(17),'#ffb3ab',17);tag(c,'한류: 차가운 물 → 저위도',m.px(222),m.py(17),'#bfe6ff',17)}
    else label(c,'②에서 나와요',m.x+m.w/2,m.y+m.h/2,'rgba(255,255,255,.6)',18,'center',700);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-role',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* ---------- 개념 · 우리 바다와 해류 (쿠로시오에서 갈라진 따뜻한 해류 · 쓰레기가 오가는 길) ---------- */
(function(){
  var cv=$('#koreaCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0,m=OC6.Map(110,24,900,118,138,42,29);
  var KUR={p:OC7.CUR[1].p.filter(function(q){return q[0]<142}),k:'난류'},BR={p:OC8.BRANCH,k:'난류'};
  var OUT=[[128.9,34.9],[130,34.4],[131.5,33.8],[133.5,33.2],[136,33.6]],IN=[[124,31.5],[125.4,32.6],[126.2,33.8]];
  function walk(P,u){var L=[0];for(var i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));var d=u*L[L.length-1],j=1;while(j<L.length-1&&L[j]<d)j++;var f=(d-L[j-1])/(L[j]-L[j-1]||1);return [P[j-1][0]+(P[j][0]-P[j-1][0])*f,P[j-1][1]+(P[j][1]-P[j-1][1])*f]}
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    c.save();c.beginPath();c.rect(m.x,m.y,m.w,m.h);c.clip();sea8(c,m.x,m.y,m.w,m.h,t,12);
    var mm={px:m.px,py:m.py};
    if(st>=1){OC7.drawCur(c,mm,KUR,t,{kind:true,lw:9});OC7.drawCur(c,mm,BR,t,{kind:true,lw:6})}
    m.land(c,'#5e7346','rgba(20,30,15,.6)');
    if(st>=3){for(var i=0;i<4;i++){var q=walk(BR.p,((t*.05+i/4)%1));OC8.trash(c,m.px(q[0]),m.py(q[1]),i%3,1.4,i)}
      for(var k=0;k<3;k++){var a=walk(OUT,((t*.06+k/3)%1)),b=walk(IN,((t*.07+k/3)%1));OC8.trash(c,m.px(a[0]),m.py(a[1]),(k+1)%3,1.4,k);OC8.trash(c,m.px(b[0]),m.py(b[1]),(k+2)%3,1.4,k)}}
    c.restore();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.strokeRect(m.x,m.y,m.w,m.h);
    label(c,'동해',m.px(132.5),m.py(39),'rgba(255,255,255,.85)',24,'center',800);label(c,'황해',m.px(123.5),m.py(36),'rgba(255,255,255,.85)',24,'center',800);label(c,'남해',m.px(126.9),m.py(34.05)+4,'rgba(255,255,255,.85)',20,'center',800);
    if(st>=1){tag(c,'쿠로시오 해류',m.px(133),m.py(30.6),'#ffb3ab',19);tag(c,'갈라진 따뜻한 해류',m.px(133.2),m.py(37.2),'#ffb3ab',19)}
    if(st>=2){[[128,34.2,'남해'],[130.5,37,'동해 남쪽']].forEach(function(q){var X=m.px(q[0]),Y=m.py(q[1]);c.strokeStyle='#ffd60a';c.lineWidth=3;c.setLineDash([6,5]);c.beginPath();c.arc(X,Y,34,0,TAU8);c.stroke();c.setLineDash([])})}
    if(st>=3)tag(c,'쓰레기도 해류를 타고 오가요',m.px(124.5),m.py(30),'#7cf29a',19);
    label(c,'난류는 실선 · 해류의 폭은 과장',W-20,H-12,'rgba(255,255,255,.55)',16,'right',700);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-korea',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* ---------- 문제 해결 · 단원 블록 모으기 ---------- */
(function(){
  var cv=$('#solveCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0,m=OC7.Map(560,74,520,112,254,5,60);
  var BL=[['수권','#30d158',1],['해수','#0a84ff',1],['수자원','#64d2ff',1],['수온','#ff9f0a',2],['염분','#bf5af2',2],['해류','#ff6b5e',2]];
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    label(c,'단원에서 모은 블록',40,46,'#fff',22,'left',800);
    BL.forEach(function(b,i){var on=st>=b[2],X=40+(i%3)*160,Y=74+Math.floor(i/3)*92;c.globalAlpha=on?1:.3;rr(c,X,Y,146,76,14,on?b[1]:'rgba(255,255,255,.15)');label(c,b[0],X+73,Y+48,'#fff',26,'center',900);c.globalAlpha=1});
    /* 쓰레기 길 예측 · 수거 지점 */
    c.save();c.beginPath();c.rect(m.x,m.y,m.w,m.h);c.clip();sea8(c,m.x,m.y,m.w,m.h,t,8);if(st>=2){OC7.CUR.forEach(function(cu){OC7.drawCur(c,m,cu,t,{lw:4,col:'rgba(255,214,10,.8)'})});device8(c,m.px(OC8.PATCH.lon),m.py(OC8.PATCH.lat),.7,t);
      var P=OC7.CUR[1].p,u=(t*.12)%1,i=Math.min(P.length-2,Math.floor(u*(P.length-1))),f=u*(P.length-1)-i;OC8.trash(c,m.px(P[i][0]+(P[i+1][0]-P[i][0])*f),m.py(P[i][1]+(P[i+1][1]-P[i][1])*f),0,1.2,0)}
    m.land(c);c.restore();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.strokeRect(m.x,m.y,m.w,m.h);
    label(c,st>=2?'해류로 쓰레기 길 예측 · 수거 지점 정하기':'?',m.x+m.w/2,m.y-14,st>=2?'#ffd60a':'rgba(255,255,255,.5)',18,'center',800);
    /* 바닷가: 바다로 들어가기 전에 막기 (강 하구 그물 · 모은 쓰레기 자루) */
    c.save();var bx=40,by=350,bw=1040,bh=380;rr(c,bx,by,bw,bh,14);c.clip();
    c.fillStyle='#bfe2fb';c.fillRect(bx,by,bw,150);c.fillStyle='#e9d8a6';c.beginPath();c.moveTo(bx,by+150);c.lineTo(bx+bw,by+190);c.lineTo(bx+bw,by+bh);c.lineTo(bx,by+bh);c.fill();
    c.fillStyle='#1d6aa8';c.beginPath();c.moveTo(bx,by+150);c.lineTo(bx+bw,by+190);c.lineTo(bx+bw,by+150);c.lineTo(bx+bw,by+150);c.quadraticCurveTo(bx+bw*.5,by+140,bx,by+150);c.fill();
    c.fillStyle='#2a7cc4';c.beginPath();c.moveTo(bx+120,by+bh);c.quadraticCurveTo(bx+150,by+280,bx+210,by+176);c.lineTo(bx+260,by+180);c.quadraticCurveTo(bx+200,by+290,bx+200,by+bh);c.fill();
    if(st>=3){c.strokeStyle='#ffd60a';c.lineWidth=4;for(var k=0;k<5;k++){c.beginPath();c.moveTo(bx+168+k*14,by+250-k*8);c.lineTo(bx+168+k*14,by+290-k*8);c.stroke()}label(c,'강 하구 그물',bx+220,by+330,'#ffd60a',18,'center',800);
      [[330,330],[380,350],[430,320]].forEach(function(q,i){c.fillStyle='#3a3a3c';c.beginPath();c.ellipse(bx+q[0],by+q[1],26,32,0,0,TAU8);c.fill();c.fillStyle='#636366';c.fillRect(bx+q[0]-6,by+q[1]-40,12,10)});label(c,'주운 쓰레기',bx+380,by+400,'#fff',18,'center',800);tag(c,'쓰레기가 바다로 들어가기 전에 막아요',bx+760,by+300,'#7cf29a',24)}
    else label(c,'?',bx+bw/2,by+300,'rgba(0,0,0,.35)',60,'center',900);
    c.restore();
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-solve',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* ---------- 정리 카드 그림 ---------- */
var EM8=[null,null,null];
END=[
  function(c,w,h,t){/* ① 난류는 따뜻한 물을 고위도로, 한류는 차가운 물을 저위도로 */
    if(!EM8[0])EM8[0]=OC7.Map(0,0,w,112,254,8,58);var m=EM8[0];c.save();c.translate(0,(h-m.h)/2);sea8(c,0,0,w,m.h,t,6);m.land(c);
    OC7.drawCur(c,m,OC7.CUR[1],t,{kind:true,lw:4});OC7.drawCur(c,m,OC7.CUR[3],t,{kind:true,lw:4});parcels8(c,m,OC7.CUR[1],t,true,4,5);parcels8(c,m,OC7.CUR[3],t,false,4,5);c.restore()},
  function(c,w,h,t){/* ② 쓰레기가 해류를 따라 */
    if(!EM8[1])EM8[1]=OC7.Map(0,0,w,112,254,5,60);var m=EM8[1];c.save();c.translate(0,(h-m.h)/2);sea8(c,0,0,w,m.h,t,6);m.land(c);
    OC7.CUR.forEach(function(cu){OC7.drawCur(c,m,cu,t,{lw:3,col:'rgba(255,214,10,.7)'})});
    for(var k=0;k<6;k++){var cu=OC7.CUR[k%4],P=cu.p,u=((t*.15+k/6)%1),i=Math.min(P.length-2,Math.floor(u*(P.length-1))),f=u*(P.length-1)-i;OC8.trash(c,m.px(P[i][0]+(P[i+1][0]-P[i][0])*f),m.py(P[i][1]+(P[i+1][1]-P[i][1])*f),k%3,1,k)}c.restore()},
  function(c,w,h,t){/* ③ 블록 모으기 */
    var B=[['수권','#30d158'],['해수','#0a84ff'],['수자원','#64d2ff'],['수온','#ff9f0a'],['염분','#bf5af2'],['해류','#ff6b5e']];
    B.forEach(function(b,i){var u=Math.min(1,Math.max(0,(t*.8-i*.3)%6)),X=30+(i%3)*150,Y=40+Math.floor(i/3)*110-(1-u)*40;c.globalAlpha=u;rr(c,X,Y,136,86,14,b[1]);label(c,b[0],X+68,Y+54,'#fff',28,'center',900);c.globalAlpha=1})}
];
}catch(e){console.error(e)}

/* 표지 배경 그림(COVER)·정리 카드 그림(END) 돌리기 (oc-common.js runScenes) */
runScenes();
