/* 동물과 에너지 2차시 「음식이 가는 길과 침」 · 장면 그림과 실험 연결
   실험: an2-core.js 의 AN2.createRoute · createSaliva (그림 도구는 AN1). 몸속 그림은 AN2.body.
   과학 약속: 표지에는 음식이 가는 길을 그리지 않는다. 정답 이름표는 번호 빈칸이 열린 뒤에 나온다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.12):n)+'px'}))}});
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
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-route','#rtCv','#rtLog','#rtRe',function(){return AN2.createRoute()});
bindLab('sc-saliva','#svCv','#svLog','#svRe',function(){return AN2.createSaliva()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,P=AN1,Q=AN2,T=P.T,bx=P.box,lg=P.lg,el=P.el;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function pill(c,s,x,y,col,px){c.font='800 '+px+'px Pretendard Variable, system-ui';var w=c.measureText(s).width+30,z=parseFloat((/([\d.]+)px/.exec(c.font)||[0,px])[1]);c.fillStyle='rgba(5,10,18,.92)';rr(c,x-w/2,y-z*1.05,w,z*1.5,12);c.fill();c.fillStyle=col;c.textAlign='center';c.fillText(s,x,y)}
/* 지금 설명하는 칸만 밝게 */
function panelBox(c,x,y,w,h,on,col,t){bx(c,x,y,w,h,22,on?'#1b2f47':'#121d2b',on?col:'rgba(255,255,255,.14)',on?5:2);if(on){c.save();c.globalAlpha=.3+.3*Math.sin(t*3);bx(c,x-6,y-6,w+12,h+12,26,null,col,4);c.restore()}}
function dim(c,x,y,w,h){bx(c,x,y,w,h,22,'rgba(8,13,22,.55)')}

/* 녹말 = 포도당이 길게 이어진 모형(육각형) */
function hexa(c,x,y,r,col){c.beginPath();for(var i=0;i<6;i++){var a=i*TAU/6;if(i)c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);else c.moveTo(x+r,y)}c.closePath();c.fillStyle=col||'#ffe9a8';c.fill();c.strokeStyle='#8a6a20';c.lineWidth=2.5;c.stroke()}
function chain(c,x,y,n,r,t,col){var pts=[],i;for(i=0;i<n;i++)pts.push([x+i*r*2.05,y+Math.sin(i*.8+(t||0))*r*.5]);c.strokeStyle='#8a6a20';c.lineWidth=5;c.beginPath();pts.forEach(function(p,i){if(i)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1])});c.stroke();pts.forEach(function(p){hexa(c,p[0],p[1],r,col)});return pts}

/* 도입: 밥 → 오래 씹기 → 질문 */
concept('sc-look','#lkCv',function(c,W,H,s,t){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#2c2338'],[1,'#121a28']]);c.fillRect(0,0,W,H);
  c.fillStyle=lg(c,0,400,0,450,[[0,'#c99b6a'],[1,'#7a5433']]);c.fillRect(0,400,W,44);
  P.riceBall(c,250,402,1.6);
  pill(c,'밥 한 입',250,500,'#ffe9a8',38);
  if(s>=1){bx(c,600,40,470,330,24,'#1b2f47','#ffd60a',3);T(c,'꼭꼭 씹는 중',835,100,'#ffd60a',38);
    el(c,835,230,95,95,0,'#f6f8fa','#8895a3',6);var a=t*1.4;c.strokeStyle='#c23a2e';c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(835,230);c.lineTo(835+Math.sin(a)*70,230-Math.cos(a)*70);c.stroke();el(c,835,230,9,9,0,'#333');for(var j=0;j<12;j++){var b=j*TAU/12;el(c,835+Math.sin(b)*80,230-Math.cos(b)*80,4,4,0,'#667')}
    T(c,'씹을수록 단맛이 나요',835,358,'#fff',34)}
  if(s>=2){bx(c,40,520,1040,200,24,'rgba(255,255,255,.06)','rgba(255,255,255,.22)',2);T(c,'밥의 주성분 녹말 (모형) : 작은 조각이 길게 이어진 큰 물질',560,578,'#cfe0ff',31);chain(c,130,650,22,21,t);T(c,'녹말 자체는 단맛이 거의 없어요',560,708,'#ffd60a',31)}
  if(s>=3){bx(c,0,0,W,H,0,'rgba(6,10,16,.94)');P.riceBall(c,560,430,1.7);T(c,'그런데 왜 달아질까?',560,560,'#ffd60a',68,'center',900);T(c,'삼킨 밥은 어디를 지나갈까?',560,660,'#fff',52,'center',900)}
});

/* 개념 1: 큰 영양소는 세포막을 못 지남 → 작게 분해 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#173049'],[1,'#101c2b']]);c.fillRect(0,0,W,H);
  T(c,'창자 속',300,52,'#cfe0ff',34);T(c,'몸속 (세포)',910,52,'#ffc9b8',34);
  bx(c,720,80,380,590,24,'rgba(232,130,110,.16)');
  var gap=[190,375,560],y,i;
  for(y=90;y<=660;y+=34){var hole=gap.some(function(g){return Math.abs(y-g)<34});if(!hole){el(c,704,y,15,15,0,'#f0a15c','#8a4a1e',2);el(c,744,y,15,15,0,'#f0a15c','#8a4a1e',2);c.strokeStyle='#d9b08a';c.lineWidth=4;c.beginPath();c.moveTo(718,y);c.lineTo(730,y);c.stroke()}}
  pill(c,'세포막',724,716,'#ffc48a',30);
  if(s<=1){var k=(t*.55)%1,x=s>=1?70+Math.sin(Math.min(1,k*1.4)*Math.PI)*110:90;chain(c,x,375,10,25,0);pill(c,'녹말',x+230,460,'#ffe9a8',36);if(s>=1){pill(c,'너무 커서 못 지나가요',360,590,'#ff9d8f',38)}}
  else if(s===2){[[90,170],[280,300],[120,430],[360,190],[420,470],[250,560]].forEach(function(p,i){chain(c,p[0]+Math.sin(t+i)*14,p[1],2,25,0)});
    for(i=0;i<3;i++){var f=(t*.28+i/3)%1;hexa(c,520+f*430,gap[i],25)}
    pill(c,'작게 잘린 조각이 막을 지나가요',370,716-60,'#7cf29a',34)}
  else{[['녹말','단맛 거의 없음',7,170,'#ffe9a8'],['엿당','단맛',2,375,'#ffd27a'],['포도당','단맛',1,580,'#ffb45c']].forEach(function(v,i){chain(c,80,v[3],v[2],25,0,v[4]);T(c,v[0],520,v[3]+2,v[4],44,'center',900);T(c,v[1],520,v[3]+54,'#cfe0ff',31);if(i<2){c.fillStyle='#fff';c.beginPath();c.moveTo(250,v[3]+125);c.lineTo(224,v[3]+88);c.lineTo(276,v[3]+88);c.fill();c.fillRect(240,v[3]+56,20,34)}});
    pill(c,'크기만이 아니라',912,330,'#ffd60a',36);pill(c,'물질이 달라져요',912,400,'#ffd60a',36)}
  if(s>=1)pill(c,ok(1)?'소화':'?',s>=3?410:360,s>=3?290:140,'#ffd60a',44);
});

/* 개념 2: 소화계 — 지금 설명하는 부분만 밝게 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  var K=.84,OX=10,a=.7+.3*Math.sin(t*4);
  c.save();c.translate(OX,0);c.scale(K,K);Q.body(c,0,0,1);
  var TUBE=['mouth','eso','sto','small','large','anus'],GL=['sal','liver','gall','panc'];
  if(s===1){TUBE.concat(GL).forEach(function(k){Q.glow(c,k,a*.8)})}
  if(s===2){TUBE.forEach(function(k){Q.glow(c,k,a)})}
  if(s===3){GL.forEach(function(k){Q.glow(c,k,a);Q.juice(c,k,(t*.45)%1)})}
  if(s>=4){var f=(t*.07)%1;Q.pline(c,Q.PTS);c.setLineDash([10,12]);c.lineDashOffset=-t*30;c.strokeStyle='#8fe3ff';c.lineWidth=6;c.lineCap='round';c.stroke();c.setLineDash([]);var p=Q.at(f*Q.TOTAL);el(c,p[0],p[1],11,11,0,'#fff','#0a66c2',4)}
  c.restore();
  function lab(name,bx0,by0,x,y,col){var X=OX+bx0*K,Y=by0*K;c.strokeStyle=col;c.lineWidth=2.5;c.beginPath();c.moveTo(X,Y);c.lineTo(x-78,y-10);c.stroke();el(c,X,Y,6,6,0,col);bx(c,x-78,y-42,196,56,12,'rgba(5,10,18,.94)',col,2);T(c,name,x+20,y-2,'#fff',36)}
  var TL=[['입',262,190,700,120],['식도',314,330,700,212],['위',415,520,700,330],['작은창자',370,745,700,560],['큰창자',442,720,700,650],['항문',302,884,700,738]];
  var GLB=[['침샘',320,184,700,150],['간',205,500,980,330],['쓸개',236,566,980,440],['이자',420,572,980,550]];
  if(s===2){TL.forEach(function(v){lab(v[0],v[1],v[2],v[3],v[4],'#ffd60a')});pill(c,ok(2)?'소화관':'?',940,90,'#ffd60a',46)}
  if(s===3){lab('침샘',320,184,760,150,'#9fd3ff');lab('간',200,490,760,330,'#9fd3ff');lab('쓸개',236,566,760,450,'#9fd3ff');lab('이자',420,572,760,570,'#9fd3ff');pill(c,ok(3)?'소화샘':'?',940,90,'#9fd3ff',46)}
  if(s===1){pill(c,'음식이 지나는 관',880,300,'#ffd60a',40);pill(c,'+ 액을 만드는 곳',880,400,'#9fd3ff',40)}
  if(s>=4){pill(c,'관 속은 바깥과',860,300,'#8fe3ff',42);pill(c,'이어진 길',860,380,'#8fe3ff',42);pill(c,'흡수되어야 몸속',860,520,'#ffd60a',42)}
  if(!s){T(c,'몸속을 들여다봐요',850,390,'#cfe0ff',42)}
});

/* 개념 3: 침 속 소화효소 (모형) */
function enzyme(c,x,y,r,open){c.beginPath();c.moveTo(x,y);c.arc(x,y,r,-Math.PI/2+open,-Math.PI/2-open+TAU);c.closePath();var g=c.createRadialGradient(x-r*.4,y-r*.2,4,x,y,r);g.addColorStop(0,'#c9f7dd');g.addColorStop(1,'#2f9e74');c.fillStyle=g;c.fill();c.strokeStyle='#14452a';c.lineWidth=3;c.stroke()}
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#173049'],[1,'#101c2b']]);c.fillRect(0,0,W,H);
  T(c,'녹말에 침을 섞으면 (모형)',560,54,'#cfe0ff',34);
  var i,cyc=(t*.32)%1,n=Math.min(5,Math.floor(cyc*7));
  for(i=0;i<6;i++){var x=110+i*170,cut=s>=1&&i<n;chain(c,x+(cut?0:0),250+(cut?(i%2?46:-30):0),2,30,0,cut?'#ffd27a':'#ffe9a8');if(!cut&&i<5){c.strokeStyle='#8a6a20';c.lineWidth=5;c.beginPath();c.moveTo(x+92,250);c.lineTo(x+140,250);c.stroke()}}
  if(s>=1){var ex=110+Math.min(5,cyc*7)*170-40;enzyme(c,ex,336,56,.35+.3*Math.abs(Math.sin(t*9)));pill(c,ok(5)?'아밀레이스':'?',Math.max(170,Math.min(940,ex)),456,'#7cf29a',40)}
  if(s>=1){pill(c,'녹말',180,140,'#ffe9a8',38);if(cyc>.75)pill(c,'엿당',900,140,'#ffd27a',38)}
  if(s>=2){bx(c,40,500,500,230,22,'#1b2f47','#7cf29a',3);T(c,'영양소를 작게 분해하는 물질',290,556,'#cfe0ff',30,'center',800,470);pill(c,ok(4)?'소화효소':'?',290,640,'#7cf29a',50);T(c,'효소 자신은 다시 쓰여요',290,706,'#fff',29,'center',800,470)}
  if(s>=3){bx(c,580,500,500,230,22,'#3a1f24','#ff9d8f',3);
    [[640,590],[672,566],[704,594]].forEach(function(p){el(c,p[0],p[1],20,20,0,'#d98be0','#5a2a66',3)});T(c,'단백질',672,660,'#fff',30);
    c.fillStyle='#f4c428';c.strokeStyle='#8a6a10';c.lineWidth=3;c.beginPath();c.moveTo(830,556);c.bezierCurveTo(856,590,870,612,830,624);c.bezierCurveTo(790,612,804,590,830,556);c.fill();c.stroke();T(c,'지방',830,660,'#fff',30);
    enzyme(c,990,590,48,.45);T(c,'✗',910,610,'#ff9d8f',62);T(c,'침은 이것은 분해하지 못해요',830,710,'#ffb4a8',30,'center',800,470)}
});

/* 표지: 김이 나는 밥 한 그릇 (가는 길·결과는 그리지 않음) */
function bowl(c,x,y,k,t){
  c.save();c.translate(x,y);c.scale(k,k);
  el(c,0,190,300,44,0,'rgba(0,0,0,.35)');
  var r=P.rnd(31),i;
  c.save();c.beginPath();c.moveTo(-262,0);c.bezierCurveTo(-240,-190,-60,-200,0,-196);c.bezierCurveTo(90,-204,240,-160,262,0);c.bezierCurveTo(150,70,-150,70,-262,0);c.closePath();
  c.fillStyle=P.rg(c,-50,-130,20,330,[[0,'#ffffff'],[.6,'#f3efe2'],[1,'#c9c1a8']]);c.fill();c.clip();
  for(i=0;i<620;i++){var px=-260+r()*520,py=-195+r()*250;el(c,px,py,12,6.4,r()*3.14,i%3?'#fffefa':'#ebe5d2','rgba(150,140,110,.4)',1.2)}
  c.restore();
  c.beginPath();c.moveTo(-272,-2);c.bezierCurveTo(-258,120,-150,176,-96,184);c.lineTo(96,184);c.bezierCurveTo(150,176,258,120,272,-2);c.bezierCurveTo(150,74,-150,74,-272,-2);c.closePath();
  c.fillStyle=lg(c,-270,0,270,0,[[0,'#1c4a78'],[.3,'#5b97cf'],[.55,'#3a74ab'],[1,'#153b61']]);c.fill();c.strokeStyle='#e8f2fa';c.lineWidth=7;c.beginPath();c.moveTo(-272,-2);c.bezierCurveTo(-150,74,150,74,272,-2);c.stroke();
  c.strokeStyle='rgba(235,245,255,.7)';c.lineWidth=4;for(i=-3;i<=3;i++){c.beginPath();c.arc(i*62,118-Math.abs(i)*7,17,0,TAU);c.stroke()}
  box2(c,-92,182,184,26);
  c.lineCap='round';for(i=0;i<4;i++){var f=(t*.18+i*.25)%1,sx=-130+i*86;c.strokeStyle='rgba(255,255,255,'+(.3*Math.sin(f*Math.PI))+')';c.lineWidth=13;c.beginPath();c.moveTo(sx,-200-f*110);c.bezierCurveTo(sx+42,-240-f*110,sx-42,-276-f*110,sx+10,-320-f*110);c.stroke()}
  c.restore();
}
function box2(c,x,y,w,h){bx(c,x,y,w,h,10,'#1d4670','#e8f2fa',3)}
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#332535'],[.6,'#54392f'],[1,'#33241c']]);c.fillRect(0,0,W,H);
  var i;c.fillStyle='rgba(255,255,255,.035)';for(i=0;i<16;i++)c.fillRect(i*130,0,62,560);
  c.fillStyle=P.rg(c,1430,200,30,900,[[0,'rgba(255,226,170,.42)'],[1,'rgba(255,226,170,0)']]);c.fillRect(0,0,W,H);
  c.fillStyle=lg(c,0,540,0,H,[[0,'#c99460'],[.5,'#a8713f'],[1,'#6b4525']]);c.fillRect(0,540,W,H-540);
  var r=P.rnd(12);c.strokeStyle='rgba(80,45,18,.3)';c.lineWidth=2;for(i=0;i<46;i++){var y=548+r()*520,x=r()*W;c.beginPath();c.moveTo(x-200,y);c.bezierCurveTo(x-60,y-8,x+80,y+8,x+220,y);c.stroke()}
  bowl(c,1400,500,1.08,t);
  /* 젓가락 · 숟가락 */
  c.lineCap='round';[[1730,300,1790,700],[1776,296,1826,700]].forEach(function(q){c.strokeStyle=lg(c,q[0],q[1],q[2],q[3],[[0,'#e9edf2'],[1,'#8e99a6']]);c.lineWidth=13;c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[2],q[3]);c.stroke()});
  c.strokeStyle='#b9c3ce';c.lineWidth=20;c.beginPath();c.moveTo(1050,720);c.quadraticCurveTo(1010,640,995,560);c.stroke();el(c,980,500,44,66,-.22,lg(c,940,440,1020,560,[[0,'#f4f7fa'],[1,'#8e99a6']]),'#7d8896',2);el(c,980,498,32,52,-.22,'rgba(90,105,120,.25)');
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(8,8,12,.7)'],[.45,'rgba(8,8,12,.25)'],[.6,'rgba(8,8,12,0)']]);c.fillRect(0,0,W,H);
  for(i=0;i<14;i++){var px=(((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*W+t*12)%W),py=120+((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*380)+Math.sin(t+i)*10;c.globalAlpha=.22+.18*Math.sin(t*1.7+i);el(c,px,py,3,3,0,'#ffe3ae')}c.globalAlpha=1;
};
function endBg(c,w,h){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1d2f45');g.addColorStop(1,'#0b121c');c.fillStyle=g;c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var K=.33;c.save();c.translate(10,2);c.scale(K,K);Q.body(c,0,0,1);Q.pline(c,Q.PTS);c.setLineDash([14,16]);c.lineDashOffset=-t*45;c.strokeStyle='#ffd60a';c.lineWidth=11;c.lineCap='round';c.stroke();c.setLineDash([]);c.restore();
    var o=Q.organAt((t*.11%1)*Q.TOTAL);['mouth','eso','sto','small','large','anus'].forEach(function(k,i){var y=46+i*46,on=o===k;bx(c,270,y-30,200,40,10,on?'#6b5200':'#1b2a3e',on?'#ffd60a':'rgba(255,255,255,.25)',2);T(c,Q.NAME[k],370,y+1,'#fff',31)})},
  function(c,w,h,t){endBg(c,w,h);var list=['sal','liver','gall','panc'],o=list[Math.floor(t/1.4)%4],K=.46;c.save();c.translate(-10,-42);c.scale(K,K);Q.body(c,0,0,1);Q.glow(c,o,1);Q.juice(c,o,(t/1.4)%1);c.restore();
    list.forEach(function(k,i){var y=72+i*58,on=o===k;bx(c,310,y-36,170,48,10,on?'#0f4a6e':'#1b2a3e',on?'#9fd3ff':'rgba(255,255,255,.25)',2);T(c,Q.NAME[k],395,y-1,'#fff',32)})},
  function(c,w,h,t){endBg(c,w,h);var cyc=(t*.3)%1,n=Math.floor(cyc*5);for(var i=0;i<4;i++){var x=50+i*118,cut=i<n;chain(c,x,110+(cut?(i%2?26:-16):0),2,22,0,cut?'#ffd27a':'#ffe9a8');if(!cut&&i<3){c.strokeStyle='#8a6a20';c.lineWidth=4;c.beginPath();c.moveTo(x+68,110);c.lineTo(x+96,110);c.stroke()}}
    enzyme(c,50+Math.min(4,cyc*5)*105,184,36,.35+.3*Math.abs(Math.sin(t*9)));T(c,'녹말 → 엿당',248,270,'#fff',36)}
];
}catch(e){console.error(e)}
runScenes();
