/* 자극과 반응 5차시 「피부감각」 · 장면 그림과 실험 연결
   실험: se5-core.js 의 SE5.createStim · createTwo · createWater (글씨·뇌는 SE1)
   과학 약속: 빈칸 정답은 열리기 전에 개념 그림에 쓰지 않는다. 뇌로 가는 것은 신경의 자극(네모 점)이다. 느끼는 곳은 뇌.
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
bindLab('sc-stim','#stCv','#stLog','#stRe',function(){return SE5.createStim()});
bindLab('sc-two','#twCv','#twLog','#twRe',function(){return SE5.createTwo()});
bindLab('sc-water','#waCv','#waLog','#waRe',function(){return SE5.createWater()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,E=SE1,V=SE5,T=E.T,bx=E.box,lg=E.lg,rg=E.rg;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,ss=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  var m={};
  function frame(t,dt){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok,function(k,v){if(m[k]==null)m[k]=v;m[k]+=(v-m[k])*Math.min(1,dt*3);return m[k]});c.restore()}
  var last=0;
  function lp(ts){if(!t0)t0=ts;var t=(ts-t0)/1000,dt=Math.min(.1,t-last);last=t;tt=t;frame(t,dt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;last=0;m={};cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};st=b.st;ok=b.ok;frame(tt,0)}});
}
function cupHot(c,x,y,k,t){
  c.save();c.translate(x,y);c.scale(k,k);c.lineCap='round';
  for(var i=-1;i<=1;i++){c.strokeStyle='rgba(235,245,255,'+(.4+.2*Math.sin(t*2+i))+')';c.lineWidth=9;c.beginPath();c.moveTo(i*40,-120);for(var j=1;j<=5;j++)c.lineTo(i*40+Math.sin(j*1.1-t*3+i)*15,-120-j*26);c.stroke()}
  c.strokeStyle='#c2543a';c.lineWidth=22;c.beginPath();c.arc(84,-20,48,-1.35,1.35);c.stroke();
  c.fillStyle=lg(c,-90,0,90,0,[[0,'#a83f2a'],[.4,'#e8714f'],[1,'#8e3220']]);c.beginPath();c.moveTo(-92,-100);c.lineTo(92,-100);c.lineTo(82,86);c.quadraticCurveTo(0,108,-82,86);c.closePath();c.fill();
  c.fillStyle='#6b3a22';c.beginPath();c.ellipse(0,-100,92,20,0,0,TAU);c.fill();c.strokeStyle='#ffd2c2';c.lineWidth=5;c.stroke();c.restore();
}
function glassIce(c,x,y,k,t){
  c.save();c.translate(x,y);c.scale(k,k);c.lineJoin='round';
  c.fillStyle='rgba(90,170,255,.45)';c.beginPath();c.moveTo(-80,-80);c.lineTo(80,-80);c.lineTo(66,90);c.quadraticCurveTo(0,102,-66,90);c.closePath();c.fill();
  V.ice(c,-30,-62+Math.sin(t*1.6)*4,.7);V.ice(c,32,-46+Math.sin(t*1.6+2)*4,.62);
  c.strokeStyle='#dcecff';c.lineWidth=7;c.beginPath();c.moveTo(-92,-140);c.lineTo(-68,92);c.quadraticCurveTo(0,108,68,92);c.lineTo(92,-140);c.stroke();c.beginPath();c.ellipse(0,-140,92,18,0,0,TAU);c.stroke();
  for(var i=0;i<9;i++){E.dot(c,-62+(i*47)%124,-40+(i*31+t*6)%120,4,'rgba(225,245,255,.85)')}c.restore();
}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  if(s<=1){V.hand(c,500,420,1.25,0,{arm:420});V.warmpack(c,495,460,2,t);E.pill(c,'손난로',860,300,'#ffd60a',46)}
  else if(s===2){V.hand(c,560,400,1.15,-.25,{arm:450});V.feather(c,520+Math.sin(t*1.8)*90,330,1.5);E.pill(c,'깃털',900,200,'#9fd3ff',46)}
  else if(s===3){V.thorn(c,585,150+Math.sin(t*2)*6,2.2);V.hand(c,530,540,1.15,0,{arm:330});E.pill(c,'뾰족한 가시',880,200,'#7cf29a',46)}
  else{V.hand(c,330,400,1.15,0,{arm:450});T(c,'피부에 닿은 자극은',785,330,'#fff',54,'center',900,590);T(c,'어떻게 느낄까?',785,430,'#ffd60a',60,'center',900,590)}
});
/* 개념: 감각점 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  if(s<=1){
    V.hand(c,560,420,1.2,0,{arm:430});
    [['차가움',190,190,'#9fd3ff'],['따뜻함',190,400,'#ffb48a'],['촉감',190,610,'#7cf29a'],['눌림',920,260,'#c9b6ff'],['통증',920,500,'#ff9d8f']].forEach(function(q){E.pill(c,q[0],q[1],q[2],q[3],54)});return}
  var lit={},all=['pain','press','touch','cold','warm'];
  if(s===3){lit[all[Math.floor(t/1.6)%5]]=true}
  if(s===5){lit.touch=true}
  var G=V.skin(c,40,70,.98,{lit:lit,t:t,nerveHi:s===5});
  if(s===2){all.forEach(function(k){V.TYPES[k].at.forEach(function(p){var q=G.W(p);c.strokeStyle='rgba(255,214,10,'+(.5+.4*Math.sin(t*4))+')';c.lineWidth=4;c.beginPath();c.arc(q[0],q[1],28,0,TAU);c.stroke()})});
    E.pill(c,ok(1)?'감각점':'?',930,230,'#ffd60a',52);E.pill(c,'피부를 잘라 크게 본 모형',390,620,'#fff',32);return}
  if(s===3||s===4){
    var names=['통점','압점','촉점','냉점','온점'],feels=['통증','눌림','촉감','차가움','따뜻함'];
    all.forEach(function(k,i){var y=80+i*104,on=s===4?i===0:!!lit[k],col=V.TYPES[k].col;
      bx(c,790,y,300,88,16,on?'rgba(255,214,10,.22)':'rgba(255,255,255,.07)',on?'#ffd60a':'rgba(255,255,255,.25)',on?4:2);
      V.receptor(c,k,[828,y+48],false,0);
      if(s===4){var n=V.TYPES[k].at.length;for(var j=0;j<n;j++)E.dot(c,885+j*38,y+62,13,col);T(c,(i===0&&!ok(2))?'?':names[i],968,y+36,'#fff',34,'center',900,200)}
      else{T(c,(i===0&&!ok(2))?'?':names[i],905,y+57,col,36,'center',900,110);T(c,feels[i],1022,y+56,'#fff',30,'center',800,116)}});
    E.pill(c,s===4?'점의 수 = 모형 속 감각점의 수':'자극마다 받아들이는 곳이 달라요',390,620,'#fff',32);return}
  V.line(c,[G.out,[870,560],[930,430]],22,'#7a5a00');V.line(c,[G.out,[870,560],[930,430]],13,'#ffd95a');V.pulses(c,[G.out,[870,560],[930,430]],t,4,11);
  E.brain(c,945,330,1.05,true);E.pill(c,'뇌',945,190,'#fff',44);E.pill(c,ok(3)?'피부감각 신경':'?',800,640,'#ffd95a',40);E.pill(c,'감각점',180,100,'#7cf29a',36);
});
/* 개념: 분포 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  function patch(x,y,r,gap,label,col,two){
    c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle='#e9b896';c.fill();c.clip();
    var row=gap*.866;for(var j=-10;j<=10;j++)for(var i=-12;i<=12;i++){E.dot(c,x+(i+(Math.abs(j)%2)*.5)*gap,y+j*row,8,'#9a4a3a')}
    if(two){[-42,42].forEach(function(dx){c.strokeStyle='#fff';c.lineWidth=8;c.beginPath();c.arc(x+dx,y,19,0,TAU);c.stroke();c.strokeStyle='#1d5f96';c.lineWidth=3.5;c.stroke()})}
    c.restore();c.strokeStyle='#dfe6f0';c.lineWidth=8;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();E.pill(c,label,x,y+r+58,col,40);
  }
  if(s===3){
    V.hand(c,300,420,1.05,0,{arm:420});var p=V.H(300,420,1.05,0,[5,-218]);
    c.strokeStyle='#ffd60a';c.lineWidth=6;c.setLineDash([10,8]);c.beginPath();c.arc(p[0],p[1],46+4*Math.sin(t*4),0,TAU);c.stroke();c.setLineDash([]);E.pill(c,'손가락 끝',560,180,'#ffd60a',42);
    /* 입술 */
    c.save();c.translate(800,430);c.fillStyle='#c75f66';c.strokeStyle='#7c2f3a';c.lineWidth=6;c.beginPath();c.moveTo(-180,0);c.bezierCurveTo(-110,-60,-60,-96,0,-56);c.bezierCurveTo(60,-96,110,-60,180,0);c.bezierCurveTo(100,110,-100,110,-180,0);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(-180,0);c.bezierCurveTo(-80,18,-40,-10,0,6);c.bezierCurveTo(40,-10,80,18,180,0);c.stroke();c.restore();
    E.pill(c,'입술',800,610,'#ffd60a',42);return}
  var many=s>=2;
  patch(300,330,220,120,'감각점이 드문 곳','#c9b6ff',s===1||s>=2);
  patch(820,330,220,48,'감각점이 많은 곳','#7cf29a',s>=2);
  if(s===1)E.pill(c,'두 자극 → 감각점 사이가 넓으면 1개로 느끼기도',560,700,'#ffd60a',34);
  if(s===2)E.pill(c,ok(4)?'많은 곳이 더 민감':'많은 곳이 더  ?',560,700,'#ffd60a',42);
  if(s===4)E.pill(c,'부위마다, 사람마다 달라요',560,700,'#ffd60a',42);
});
/* 개념: 온도와 통증 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  function thermo(x,y,level,col){bx(c,x-22,y-230,44,260,22,'#eef4fb','#8fa0b8',4);E.dot(c,x,y+48,42,col);bx(c,x-10,y+20-level*220,20,level*220+20,8,col)}
  if(s<=2){
    var f=(Math.sin(t*.9)+1)/2,up=Math.cos(t*.9)>0;
    thermo(180,380,.15+.7*f,'#ff6b52');
    T(c,up?'온도가 높아지는 중':'온도가 낮아지는 중',660,150,up?'#ffb48a':'#9fd3ff',50,'center',900,700);
    [[500,'▲ 온점',up,'#ffb45a','warm'],[850,'◆ 냉점',!up,'#7cc4ff','cold']].forEach(function(q){
      var on=q[2];bx(c,q[0]-150,240,300,300,26,on?'rgba(255,214,10,.2)':'rgba(255,255,255,.06)',on?'#ffd60a':'rgba(255,255,255,.25)',on?5:2);
      c.save();c.translate(q[0],380);c.scale(3,3);V.receptor(c,q[4],[0,0],on,t);c.restore();E.pill(c,q[1],q[0],600,q[3],44)});
    if(s===1)E.pill(c,ok(5)?'온도의 변화를 받아들여요':'온도의  ?  를 받아들여요',660,690,'#ffd60a',38);
    else E.pill(c,'높아지면 온점 · 낮아지면 냉점',660,690,'#ffd60a',38);return}
  if(s===3){
    [[200,'다친 곳','#ff9d8f'],[560,'화상','#ffb45a'],[920,'동상','#9fd3ff']].forEach(function(q,i){
      bx(c,q[0]-165,140,330,450,26,'rgba(255,255,255,.07)',q[2],4);
      if(i===0)V.thorn(c,q[0],340,2.4);
      else if(i===1){c.save();c.translate(q[0],420);for(var j=-1;j<=1;j++){var h=130+26*Math.sin(t*6+j*2);c.fillStyle=j?'#ff8a3a':'#ffd23a';c.beginPath();c.moveTo(j*62-46,30);c.quadraticCurveTo(j*62-54,-h*.4,j*62+10*Math.sin(t*4+j),-h-(j?0:40));c.quadraticCurveTo(j*62+54,-h*.4,j*62+46,30);c.closePath();c.fill()}c.restore()}
      else{V.ice(c,q[0]-50,370,1.5);V.ice(c,q[0]+55,320,1.3);V.ice(c,q[0]+20,420,1.1)}
      E.pill(c,q[1],q[0],540,q[2],48)});
    E.pill(c,'위험을 알아차려 몸을 지켜요',560,680,'#ffd60a',42);return}
  var G=V.skin(c,40,80,.98,{lit:{pain:true,warm:true},t:t});
  V.line(c,[G.out,[880,560],[930,430]],22,'#7a5a00');V.line(c,[G.out,[880,560],[930,430]],13,'#ffd95a');V.pulses(c,[G.out,[880,560],[930,430]],t,4,11);
  E.brain(c,945,330,1.05,true);E.pill(c,'뜨겁고 아파요!',910,170,'#ff9d8f',40);E.pill(c,'온점 + 통점',390,630,'#fff',36);
});
/* 표지: 김 나는 컵과 얼음 컵 (답·단서 없음) */
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,W,H,[[0,'#100c14'],[1,'#1c2436']]);c.fillRect(0,0,W,H);
  c.fillStyle=rg(c,1240,430,40,460,[[0,'rgba(255,150,90,.28)'],[1,'rgba(255,150,90,0)']]);c.fillRect(0,0,W,H);
  c.fillStyle=rg(c,1680,430,40,420,[[0,'rgba(100,180,255,.26)'],[1,'rgba(100,180,255,0)']]);c.fillRect(0,0,W,H);
  c.fillStyle='#4a3526';c.fillRect(920,650,1000,24);c.fillStyle='#2f2119';c.fillRect(920,674,1000,50);
  cupHot(c,1230,546,1.2,t);glassIce(c,1660,536,1.15,t);
  V.hand(c,1446,316+Math.sin(t*1.2)*12,.82,Math.PI,{back:true,arm:480});
  for(var i=0;i<26;i++){c.globalAlpha=.2+.2*Math.sin(t*1.4+i);E.dot(c,(((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*1920+t*10)%1920),90+((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*480)+Math.sin(t+i)*14,3,'#ffe7c0')}c.globalAlpha=1;
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#1d2f45'],[1,'#0b121c']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var k=['pain','press','touch','cold','warm'][Math.floor(t/1.2)%5],l={};l[k]=true;V.skin(c,4,20,.63,{lit:l,t:t})},
  function(c,w,h,t){endBg(c,w,h);V.skin(c,4,60,.45,{lit:{touch:true},t:t});var P=[[346,242],[400,220],[420,160]];V.line(c,P,12,'#7a5a00');V.line(c,P,7,'#ffd95a');V.pulses(c,P,t,3,6);E.brain(c,420,120,.6,true)},
  function(c,w,h,t){endBg(c,w,h);[[130,58,'드문 곳'],[366,24,'많은 곳']].forEach(function(q){c.save();c.beginPath();c.arc(q[0],130,100,0,TAU);c.fillStyle='#e9b896';c.fill();c.clip();for(var j=-6;j<=6;j++)for(var i=-7;i<=7;i++)E.dot(c,q[0]+(i+(Math.abs(j)%2)*.5)*q[1],130+j*q[1]*.866,4,'#9a4a3a');c.restore();T(c,q[2],q[0],272,'#fff',30,'center',900)})}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(2,function(c,w,h,t){var k=EndFx.k(t,2,2),u=(t/2)%1;c.strokeStyle="#ffffff";c.lineWidth=4;c.globalAlpha=1-u;c.beginPath();c.arc(k?0.734*w:0.259*w,0.432*h,0.198*w*u,0,6.2832);c.stroke();c.globalAlpha=1});
