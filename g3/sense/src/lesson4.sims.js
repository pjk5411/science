/* 자극과 반응 4차시 「미각과 후각(혀와 코)」 · 장면 그림과 실험 연결
   실험: se4-core.js 의 SE4.createJuice · createTongue · createSmell (글씨·뇌는 SE1)
   과학 약속: 빈칸 정답은 열리기 전에 개념 그림에 쓰지 않는다. 물질(동그라미·마름모)과 신경의 자극을 구별한다. 혀의 부위별 맛 구분은 다루지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.12):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:26px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight;var im=e.querySelector('img');if(im)im.onload=function(){log.scrollTop=log.scrollHeight}});
    rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);if(core.down(p[0],p[1])){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-juice','#juCv','#juLog','#juRe',function(){return SE4.createJuice()});
bindLab('sc-tongue','#tgCv','#tgLog','#tgRe',function(){return SE4.createTongue()});
bindLab('sc-smell','#smCv','#smLog','#smRe',function(){return SE4.createSmell()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,E=SE1,V=SE4,T=E.T,bx=E.box,lg=E.lg,rg=E.rg;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,ss=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  var m={};
  function frame(t,dt){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok,function(k,v){if(m[k]==null)m[k]=v;m[k]+=(v-m[k])*Math.min(1,dt*3);return m[k]});c.restore()}
  var last=0;
  function lp(ts){if(!t0)t0=ts;var t=(ts-t0)/1000,dt=Math.min(.1,t-last);last=t;tt=t;frame(t,dt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;last=0;m={};cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};st=b.st;ok=b.ok;frame(tt,0)}});
}
/* 김이 나는 국그릇 */
function bowl(c,x,y,k,t){
  c.save();c.translate(x,y);c.scale(k,k);c.lineCap='round';
  for(var i=-2;i<=2;i++){c.strokeStyle='rgba(235,245,255,'+(.35+.25*Math.sin(t*2+i))+')';c.lineWidth=9;c.beginPath();c.moveTo(i*42,-30);for(var j=1;j<=6;j++){c.lineTo(i*42+Math.sin(j*1.1-t*3+i)*16,-30-j*28)}c.stroke()}
  c.fillStyle='#d9a14a';c.beginPath();c.ellipse(0,0,140,30,0,0,TAU);c.fill();
  c.fillStyle=lg(c,-140,0,140,0,[[0,'#2f5f9e'],[.4,'#6aa4e8'],[1,'#27507f']]);c.beginPath();c.moveTo(-142,0);c.bezierCurveTo(-130,90,-70,118,0,118);c.bezierCurveTo(70,118,130,90,142,0);c.quadraticCurveTo(0,52,-142,0);c.closePath();c.fill();c.strokeStyle='#dcecff';c.lineWidth=6;c.beginPath();c.ellipse(0,0,142,31,0,0,TAU);c.stroke();
  bx(c,-52,112,104,18,8,'#27507f');c.restore();
}
function blindfold(c,x,y,k){
  c.save();c.translate(x,y);c.scale(k,k);c.strokeStyle='#2b3550';c.lineWidth=16;c.beginPath();c.moveTo(-230,-6);c.quadraticCurveTo(0,26,230,-6);c.stroke();
  c.fillStyle='#3a4a74';c.strokeStyle='#8fa0c8';c.lineWidth=5;c.beginPath();c.moveTo(-160,-30);c.bezierCurveTo(-120,-58,-40,-52,0,-26);c.bezierCurveTo(40,-52,120,-58,160,-30);c.bezierCurveTo(176,20,120,58,70,52);c.bezierCurveTo(40,48,26,18,0,16);c.bezierCurveTo(-26,18,-40,48,-70,52);c.bezierCurveTo(-120,58,-176,20,-160,-30);c.closePath();c.fill();c.stroke();c.restore();
}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  if(s<=1){bowl(c,560,430,1.6,t);E.pill(c,'눈에 보이지 않는 냄새',560,700,'#ffd60a',44)}
  else if(s===2){bowl(c,360,460,1.25,t);T(c,'늘 먹던 국인데',800,330,'#fff',54,'center',900,560);T(c,'맛이 이상해요',800,410,'#9fd3ff',54,'center',900,560);E.pill(c,'코감기',800,540,'#9fd3ff',42)}
  else if(s===3){V.cup(c,300,420,2.1,'#f2c14a','');V.cup(c,820,420,2.1,'#f2c14a','');blindfold(c,560,170,1.25);T(c,'?',560,470,'#ffd60a',130,'center',900);E.pill(c,'컵 가',300,640,'#fff',42);E.pill(c,'컵 나',820,640,'#fff',42)}
  else{bowl(c,330,460,1.25,t);T(c,'음식의 맛은',780,330,'#fff',58,'center',900,560);T(c,'무슨 감각으로?',780,430,'#ffd60a',60,'center',900,560)}
});
/* 개념: 혀와 미각 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  if(s<=1){
    /* 위에서 본 혀 */
    c.save();c.translate(330,390);
    c.beginPath();c.moveTo(0,300);c.bezierCurveTo(-120,292,-176,160,-172,20);c.bezierCurveTo(-170,-130,-130,-300,0,-300);c.bezierCurveTo(130,-300,170,-130,172,20);c.bezierCurveTo(176,160,120,292,0,300);c.closePath();
    c.fillStyle=rg(c,0,0,20,340,[[0,'#ee8d94'],[1,'#b9505c']]);c.fill();c.strokeStyle='#7c2f3a';c.lineWidth=5;c.stroke();
    var r=E.rnd(8);for(var i=0;i<300;i++){var a=r()*TAU,d=Math.sqrt(r());E.dot(c,Math.cos(a)*d*150,Math.sin(a)*d*264,3+r()*4,'rgba(255,210,212,.7)')}
    c.strokeStyle='rgba(124,47,58,.7)';c.lineWidth=5;c.beginPath();c.moveTo(0,-240);c.lineTo(0,150);c.stroke();c.restore();
    T(c,'단맛 · 신맛',800,250,'#ffd60a',52,'center',900,540);T(c,'짠맛 · 쓴맛',800,350,'#ffd60a',52,'center',900,540);T(c,'감칠맛',800,450,'#ffd60a',52,'center',900,540);
    E.pill(c,'위에서 본 혀',800,600,'#fff',40);return}
  if(s===2){
    var G=V.papilla(c,120,90,1.4,{saliva:1,hi:{bud:ok(1)}});
    E.pill(c,'돌기',560,110,'#ffd2d6',42);
    if(ok(1))V.call(c,'맛봉오리',190,640,G.bud,'#ffd60a',44);else V.call(c,'?',190,640,G.bud,'#ffd60a',44);
    return}
  if(s===3||s===4){
    var B=V.bud(c,430,360,1.35,{hi:{cell:s===3},lit:s===4});
    for(var i=0;i<14;i++){var f=(t*.3+i/14)%1,x=B.pore[0]+Math.sin(i*2.4)*150*(1-f),y=30+f*(B.pore[1]+10-30);V.taste(c,x,y,8)}
    E.pill(c,'침에 녹은 물질',780,90,'#ff9dc0',36);
    if(ok(2))V.call(c,'맛세포',190,640,B.cell,'#ffd60a',42);else V.call(c,'?',190,640,B.cell,'#ffd60a',42);
    V.call(c,'미각신경',840,620,B.nerve,'#f58ab0',40);
    if(s===4){V.line(c,[B.nerve,[985,700],[955,430]],14,'#f58ab0');V.pulses(c,B.path.concat([[985,700],[955,430]]),t,5,'taste',11);E.brain(c,930,330,1,true);E.pill(c,'뇌',930,205,'#fff',42)}
    return}
  /* 피부감각 */
  c.save();c.translate(300,380);c.fillStyle='#d8362b';c.strokeStyle='#7c150f';c.lineWidth=5;c.beginPath();c.moveTo(-60,-130);c.bezierCurveTo(60,-150,110,-40,70,80);c.bezierCurveTo(50,150,0,190,-40,200);c.bezierCurveTo(-10,120,-30,80,-80,30);c.bezierCurveTo(-120,-20,-120,-120,-60,-130);c.closePath();c.fill();c.stroke();c.strokeStyle='#3f8f3a';c.lineWidth=22;c.lineCap='round';c.beginPath();c.moveTo(-55,-128);c.quadraticCurveTo(-60,-190,-10,-206);c.stroke();c.restore();
  c.save();c.translate(800,390);c.fillStyle=rg(c,-30,-40,20,170,[[0,'#cfe07a'],[1,'#7f9a2e']]);c.strokeStyle='#55691c';c.lineWidth=5;c.beginPath();c.moveTo(0,-110);c.bezierCurveTo(120,-150,180,-20,140,70);c.bezierCurveTo(100,160,-100,160,-140,70);c.bezierCurveTo(-180,-20,-120,-150,0,-110);c.closePath();c.fill();c.stroke();c.fillStyle='#5a7a22';c.beginPath();for(var k=0;k<4;k++){c.ellipse(Math.cos(k*1.57)*38,-116+Math.sin(k*1.57)*15,40,17,k*1.57,0,TAU)}c.fill();c.restore();
  E.pill(c,'매운맛',300,660,'#ff9d8f',46);E.pill(c,'떫은맛',800,660,'#cfe07a',46);E.pill(c,'피부감각',560,100,'#ffd60a',52);
});
/* 개념: 코와 후각 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  if(s<=1||s===4){
    var G=V.head(c,100,0,1,{hi:{epi:s<=1,nerve:s===4},brain:s===4});
    if(s<=1){for(var i=0;i<12;i++){var q=V.along(G.ortho,(t*.3+i/12)%1);V.smellDot(c,q[0],q[1],9)}
      E.pill(c,'냄새 나는 기체',190,600,'#ffd60a',36);V.call(c,'후각상피',900,120,G.epi,'#ffd60a',42)}
    else{V.pulses(c,G.olf,t*1.4,4,'smell',11);V.call(c,'후각신경',180,140,G.nerve,'#ffd95a',42);E.pill(c,'뇌',960,120,'#fff',42)}
    return}
  if(s===5){
    var G2=V.head(c,100,0,1,{hi:{epi:1}});
    for(var i=0;i<14;i++){var q=V.along(G2.ortho,(t*.3+i/14)%1);V.smellDot(c,q[0],q[1],9)}
    var f=Math.max(.12,1-(t%9)/7);V.pulses(c,G2.olf,t,Math.max(1,Math.round(4*f)),'smell',5+6*f);
    E.pill(c,'기체는 계속 들어와요',900,610,'#ffd60a',36);E.pill(c,'자극은 점점 약해져요',900,690,'#ff9d8f',36);return}
  var Z=V.epi(c,120,40,1.4,{lit:s>=3?.6+.4*Math.sin(t*4):0,hi:{mucus:s===2,cell:s===3}});
  for(var i=0;i<14;i++){var f=(t*.3+i/14)%1,p=Z.W([30+(i*97)%400,490-f*175]);V.smellDot(c,p[0],p[1],10)}
  if(ok(3))V.call(c,'점액',930,560,Z.mucus,'#eaff9a',44);else V.call(c,'?',930,560,Z.mucus,'#eaff9a',44);
  if(s>=3){if(ok(4))V.call(c,'후각세포',940,230,Z.cell,'#ffb45a',44);else V.call(c,'?',940,230,Z.cell,'#ffb45a',44)}
  E.pill(c,'뇌 쪽 ↑',930,100,'#cfe0ff',36);E.pill(c,'기체 물질',930,680,'#ffd60a',36);
});
/* 개념: 미각과 후각이 함께 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t){
  var clipOn=s>=4,G=V.head(c,100,0,1,{clip:clipOn,brain:s===3,hi:{tongue:s===1,epi:s===2,tnerve:s===1||s===3,nerve:s===2||s===3}});
  if(s>=1){for(var i=0;i<8;i++)V.taste(c,100+310+i*24,477+4*Math.sin(t*5+i),8);V.pulses(c,G.tas,t,4,'taste',10)}
  if(s>=2)for(var j=0;j<9;j++){var f=(t*.3+j/9)%1,p=V.along(G.retro,clipOn?f*.3:f);V.smellDot(c,p[0],p[1],9)}
  if(s>=2&&!clipOn)V.pulses(c,G.olf,t*1.4,3,'smell',10);
  if(s===1){V.call(c,'혀',190,640,G.tongue,'#ff9dc0',42);V.call(c,'미각신경',940,560,G.tnerve,'#f58ab0',40)}
  else if(s===2){V.call(c,'후각상피',190,140,G.epi,'#ffd60a',42);E.pill(c,'입 뒤쪽을 지나 코로',930,600,'#ffd60a',36)}
  else if(s===3){E.pill(c,'맛 + 냄새를 종합',180,110,'#ffd60a',40)}
  else if(clipOn){V.call(c,'코를 막음',160,200,G.nose,'#7cc4ff',40);E.pill(c,'기체가 위로 거의 못 가요',900,640,'#ff9d8f',36)}
});
/* 표지: 김 나는 국그릇과 주스 두 잔 (답·단서 없음) */
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,W,H,[[0,'#100c14'],[1,'#27202e']]);c.fillRect(0,0,W,H);
  c.fillStyle=rg(c,1450,430,60,640,[[0,'rgba(255,190,90,.28)'],[1,'rgba(255,190,90,0)']]);c.fillRect(0,0,W,H);
  c.fillStyle='#4a3526';c.fillRect(940,640,980,26);c.fillStyle='#2f2119';c.fillRect(940,666,980,60);
  bowl(c,1270,500,1.2,t);V.cup(c,1570,556,1.5,'#f2c14a','');V.cup(c,1750,556,1.5,'#f4a86a','');
  for(var i=0;i<30;i++){c.globalAlpha=.2+.2*Math.sin(t*1.4+i);E.dot(c,(((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*1920+t*12)%1920),90+((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*480)+Math.sin(t+i)*14,3,'#ffe7c0')}c.globalAlpha=1;
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#1d2f45'],[1,'#0b121c']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var B=V.bud(c,190,120,.56,{lit:1});for(var i=0;i<8;i++){var f=(t*.4+i/8)%1;V.taste(c,190+Math.sin(i*2.4)*70*(1-f),f*20,5)}V.pulses(c,B.path,t,3,'taste',7);E.brain(c,385,150,.55,true)},
  function(c,w,h,t){endBg(c,w,h);var Z=V.epi(c,118,8,.57,{lit:.6+.4*Math.sin(t*4)});for(var i=0;i<10;i++){var f=(t*.3+i/10)%1,p=Z.W([30+(i*97)%400,490-f*175]);V.smellDot(c,p[0],p[1],6)}},
  function(c,w,h,t){endBg(c,w,h);var G=V.head(c,60,2,.39,{brain:1});for(var i=0;i<6;i++){var q=V.along(G.retro,(t*.3+i/6)%1);V.smellDot(c,q[0],q[1],5)}V.pulses(c,G.tas,t,3,'taste',5);V.pulses(c,G.olf,t*1.4,2,'smell',5)}
];
}catch(e){console.error(e)}
runScenes();
