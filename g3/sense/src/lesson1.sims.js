/* 자극과 반응 1차시 「눈과 보는 과정」 · 장면 그림과 실험 연결
   실험: se1-core.js 의 SE1.createBlind · createPath · createSpot (눈 그림은 eyeSide/eyeTop)
   과학 약속: 눈에서 빛이 나가는 그림은 그리지 않는다. 정답 이름표는 번호 빈칸이 열린 뒤에 나온다.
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
bindLab('sc-blind','#blCv','#blLog','#blRe',function(){return SE1.createBlind()});
bindLab('sc-path','#ptCv','#ptLog','#ptRe',function(){return SE1.createPath()});
bindLab('sc-spot','#spCv','#spLog','#spRe',function(){return SE1.createSpot()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,E=SE1,T=E.T,bx=E.box,lg=E.lg,rg=E.rg,el=function(c,x,y,rx,ry,a,f,l,w){c.beginPath();c.ellipse(x,y,rx,ry,a||0,0,TAU);if(f){c.fillStyle=f;c.fill()}if(l){c.strokeStyle=l;c.lineWidth=w||2;c.stroke()}};
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;tt=(ts-t0)/1000;frame(tt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};st=b.st;ok=b.ok;frame(tt)}});
}
/* 이름표 + 이음선 */
function lead(c,name,px,py,x,y,col){c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.moveTo(px,py);c.lineTo(x,y-12);c.stroke();E.dot(c,px,py,7,col);E.pill(c,name,x,y,col,38)}

/* 도입: 불 켠 방 → 불 끈 방 */
function apple(c,x,y,k){
  c.save();c.translate(x,y);c.scale(k,k);
  c.beginPath();c.moveTo(0,-44);c.bezierCurveTo(36,-72,84,-36,72,14);c.bezierCurveTo(62,62,30,82,0,66);c.bezierCurveTo(-30,82,-62,62,-72,14);c.bezierCurveTo(-84,-36,-36,-72,0,-44);c.closePath();
  c.fillStyle=rg(c,-26,-22,6,110,[[0,'#ff8a70'],[.45,'#d8352b'],[1,'#7d1414']]);c.fill();
  el(c,-30,-24,13,22,.6,'rgba(255,255,255,.45)');
  c.strokeStyle='#5a3a1c';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(0,-42);c.quadraticCurveTo(2,-66,16,-82);c.stroke();
  c.beginPath();c.moveTo(8,-64);c.bezierCurveTo(26,-90,56,-84,62,-70);c.bezierCurveTo(46,-52,22,-52,8,-64);c.fillStyle='#4f9a3a';c.fill();
  c.restore();
}
function room(c,W,H,lit,t){
  c.fillStyle=lit?lg(c,0,0,0,H,[[0,'#5b4a5e'],[1,'#3a2c34']]):'#030406';c.fillRect(0,0,W,H);
  if(lit){c.fillStyle=rg(c,560,110,20,620,[[0,'rgba(255,236,180,.55)'],[1,'rgba(255,236,180,0)']]);c.fillRect(0,0,W,H)}
  c.strokeStyle=lit?'#2a2028':'#10141a';c.lineWidth=6;c.beginPath();c.moveTo(560,0);c.lineTo(560,66);c.stroke();
  c.beginPath();c.moveTo(500,120);c.bezierCurveTo(505,72,535,62,560,62);c.bezierCurveTo(585,62,615,72,620,120);c.closePath();c.fillStyle=lit?'#e8b84a':'#11151b';c.fill();
  el(c,560,128,26,20,0,lit?'#fff6cf':'#0d1116');
  c.fillStyle=lit?lg(c,0,540,0,590,[[0,'#c99460'],[1,'#8a5a30']]):'#090a0c';rr(c,140,540,840,46,10,c.fillStyle);
  c.fillStyle=lit?'#6b4525':'#07080a';c.fillRect(200,586,36,174);c.fillRect(884,586,36,174);
  if(lit){el(c,560,546,100,12,0,'rgba(0,0,0,.3)');apple(c,560,462,1.2)}
}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  if(s<=1){room(c,W,H,true,t);E.pill(c,s?'불 켠 방 · 사과가 보여요':'방 안에 사과가 하나',560,700,'#ffd60a',44)}
  else if(s===2){room(c,W,H,false,t);T(c,'눈은 뜨고 있어요',560,330,'#8b98a8',52);T(c,'아무것도 보이지 않아요',560,410,'#8b98a8',52)}
  else{room(c,W,H,true,t);bx(c,0,0,W,H,0,'rgba(5,8,14,.88)');T(c,'사과도 눈도 그대로였는데',560,290,'#fff',52);T(c,'무엇이 있어야 ‘보일’까?',560,390,'#ffd60a',68,'center',900);T(c,'눈에 들어온 것은 어디까지 갈까?',560,500,'#cfe0ff',46)}
});

/* 개념 1: 눈의 앞쪽 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  var R=250,cx=600,cy=380;
  var G=E.eyeSide(c,cx,cy,R,{hi:{cornea:s===2,iris:s===3,pupil:s===3,lens:s===4},nerve:.45});
  if(s>=1){[-44,0,44].forEach(function(h){c.strokeStyle='rgba(255,226,122,.9)';c.lineWidth=5;var x0=cx-1.06*R;c.beginPath();c.moveTo(60,cy+h);c.lineTo(x0,cy+h);if(s>=4){c.lineTo(cx+G.lensX,cy+h*.62);c.lineTo(cx+G.Rr,cy)}c.stroke();var f=(t*.5+h*.003+1)%1;E.dot(c,60+(x0-60)*f,cy+h,7,'#ffe27a')});E.pill(c,'빛 (자극)',130,cy-130,'#ffe27a',38)}
  if(s===1){E.pill(c,'눈',600,90,'#fff',44);E.pill(c,ok(1)?'감각기관':'?',600,706,'#ffd60a',48)}
  if(s>=2)lead(c,'각막',cx-1.07*R,cy-20,190,130,s===2?'#ffd60a':'#9fd3ff');
  if(s>=3){lead(c,'홍채',cx-.76*R,cy-.34*R,430,80,s===3?'#ffd60a':'#9fd3ff');lead(c,'동공',cx-.73*R,cy+4,250,690,s===3?'#ffd60a':'#9fd3ff')}
  if(s>=4)lead(c,ok(2)?'수정체':'?',cx-.57*R,cy+.2*R,540,710,'#ffd60a');
  if(!s)T(c,'눈을 옆에서 잘라 보면',600,80,'#cfe0ff',44);
});

/* 개념 2: 눈의 안쪽 */
function cells(c,x,y,r,t,gap){
  c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle='#24405a';c.fill();c.clip();
  c.fillStyle='#e98a6c';c.fillRect(x+10,y-r,r,r*2);
  for(var i=-6;i<=6;i++){var yy=y+i*22;if(gap&&Math.abs(i)<=1)continue;
    bx(c,x+6,yy-8,48,16,8,i%3?'#f4d7a0':'#c9e8ff','#7a5a2a',1.5);el(c,x+66,yy,11,9,0,'#d98a5a','#6b3418',1.5);
    c.strokeStyle='#efd68e';c.lineWidth=3;c.beginPath();c.moveTo(x+6,yy);if(gap)c.quadraticCurveTo(x-22,yy,x-30,y+(i<0?-14:14));else c.lineTo(x-34,yy);c.stroke()}
  if(gap){c.strokeStyle='#efd68e';c.lineWidth=34;c.beginPath();c.moveTo(x-34,y);c.lineTo(x+r,y);c.stroke()}
  c.restore();c.beginPath();c.arc(x,y,r,0,TAU);c.strokeStyle='#ffd60a';c.lineWidth=4;c.stroke();
}
concept('sc-c1b','#c2Cv',function(c,W,H,s,t,ok){
  var R=250,cx=390,cy=380;
  var G=E.eyeSide(c,cx,cy,R,{hi:{retina:s===1,nerve:s===3,fovea:s===4,disc:s===5},nerve:.5});
  if(s===1||s===2){var a=-.62,px=cx+Math.cos(a)*G.Rr,py=cy+Math.sin(a)*G.Rr;lead(c,'망막',px,py,740,80,s===1?'#ffd60a':'#9fd3ff')}
  if(s===2){c.strokeStyle='#ffd60a';c.lineWidth=2;c.beginPath();c.moveTo(cx+Math.cos(-.4)*G.Rr,cy+Math.sin(-.4)*G.Rr);c.lineTo(830,270);c.stroke();cells(c,930,280,130,t);E.pill(c,ok(3)?'시각세포':'?',930,470,'#ffd60a',44);
    for(var j=0;j<3;j++){var f=(t*.6+j/3)%1;E.dot(c,800+f*110,235+j*45,7,'#ffe27a')}}
  if(s===3){E.signal(c,G.path,t,3,11);lead(c,ok(4)?'시각신경':'?',G.path[18][0],G.path[18][1],900,710,'#ffd60a');E.pill(c,'뇌 쪽 →',980,cy+80,'#cfe0ff',38)}
  if(s===4){lead(c,'황반',cx+G.Rr,cy,860,cy-30,'#ffd60a');cells(c,940,560,110,t)}
  if(s===5){lead(c,ok(5)?'맹점':'?',cx+G.disc[0],cy+G.disc[1],880,690,'#ffd60a');cells(c,930,250,140,t,true);E.pill(c,'시각세포 없음',890,460,'#ff9d8f',36)}
  if(!s)T(c,'빛은 눈 속 어디에 닿을까?',560,70,'#cfe0ff',44);
});

/* 개념 3: 보는 과정 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  var cx=500,cy=300,R=180,ox=80;
  var G=E.eyeSide(c,cx,cy,R,{nerve:.5,hi:{cornea:s===2,lens:s===2,retina:s===4,nerve:s===5}});
  E.cat(c,ox,cy,1.1);
  if(s>=1){var top=[ox,cy-58],bot=[ox,cy+52],tI=G.W(G.hit(top[0]-cx,top[1]-cy)),bI=G.W(G.hit(bot[0]-cx,bot[1]-cy));
    if(s===1){[top,bot].forEach(function(p,i){c.strokeStyle=i?'#7fd6ff':'#ffe27a';c.lineWidth=4;var q=[cx-1.07*R,cy+(i?-18:18)];c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke();var f=(t*.6)%1;E.dot(c,p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f,7,c.strokeStyle)})}
    else{E.rays(c,G,top,tI,'#ffe27a',t);E.rays(c,G,bot,bI,'#7fd6ff',t+.5);if(s>=3){E.dot(c,tI[0],tI[1],9,'#ffe27a');E.dot(c,bI[0],bI[1],9,'#7fd6ff')}}}
  if(s>=5){E.signal(c,G.path,t,3,8);var e=G.path[G.path.length-1];E.signal(c,[e,[860,520],[950,500]],t,2,7)}
  E.brain(c,960,470,.95,s>=5);T(c,'뇌',960,618,s>=5?'#ffd60a':'#8b98a8',38);
  if(s===3){bx(c,800,40,280,230,18,'#101d2e','#ffd60a',3);T(c,'망막에 맺힌 상',940,86,'#ffd60a',34);c.save();c.translate(940,180);c.rotate(Math.PI);E.cat(c,0,0,1.1);c.restore()}
  var st=[['빛',112],['각막·수정체',330],['시각세포',560],['시각신경',785],['뇌',1003]],on=[0,0,1,1,2,3,4],idx=s>=5?3:s>=4?2:s>=2?1:s>=1?0:-1;
  st.forEach(function(v,i){var lit=i===idx||(s>=5&&i===4);bx(c,v[1]-98,660,196,74,14,lit?'#6b5200':'#1b2a3e',lit?'#ffd60a':'rgba(255,255,255,.25)',lit?4:2);T(c,v[0],v[1],709,'#fff',34,'center',800,188);if(i<4){T(c,'▶',v[1]+111,708,'#7d8b9c',22)}});
});

/* 표지: 가까이에서 본 눈 (답·단서 없음) */
function bigEye(c,x,y,k,t){
  c.save();c.translate(x,y);c.scale(k,k);c.lineCap='round';c.lineJoin='round';
  var ph=t%5.2,open=ph<.36?Math.abs(ph-.18)/.18:1;open=Math.max(.04,open);
  var up=-235*open+40*(1-open);
  function shape(){c.beginPath();c.moveTo(-390,18);c.bezierCurveTo(-270,up*.82,-60,up*1.1,110,up);c.bezierCurveTo(240,up*.86,320,-46*open+10,372,-6);c.bezierCurveTo(280,120,130,188,-30,180);c.bezierCurveTo(-190,172,-300,110,-390,18);c.closePath()}
  shape();c.fillStyle=rg(c,0,0,60,440,[[0,'#fbf7f3'],[.7,'#e7dbd6'],[1,'#b9948c']]);c.fill();
  c.save();shape();c.clip();
  var r=E.rnd(41),i;
  c.fillStyle=rg(c,-6,-14,30,176,[[0,'#3b1f0c'],[.32,'#7a4a1c'],[.62,'#a9702e'],[.9,'#6a4018'],[1,'#2c1807']]);c.beginPath();c.arc(-6,-14,176,0,TAU);c.fill();
  for(i=0;i<260;i++){var a=r()*TAU,a2=a+(r()-.5)*.14,r0=70+r()*30,r1=110+r()*60;c.strokeStyle=r()<.5?'rgba(231,183,107,.38)':'rgba(52,28,8,.4)';c.lineWidth=1.5+r()*2.4;c.beginPath();c.moveTo(-6+Math.cos(a)*r0,-14+Math.sin(a)*r0);c.quadraticCurveTo(-6+Math.cos(a2)*(r0+r1)/2,-14+Math.sin(a2)*(r0+r1)/2,-6+Math.cos(a)*r1,-14+Math.sin(a)*r1);c.stroke()}
  c.fillStyle='#0a0604';c.beginPath();c.arc(-6,-14,70,0,TAU);c.fill();
  c.fillStyle='rgba(255,255,255,.93)';c.beginPath();c.ellipse(-62,-78,30,24,-.5,0,TAU);c.fill();c.beginPath();c.ellipse(52,48,11,9,0,0,TAU);c.fill();
  c.fillStyle=lg(c,0,up,0,up+170,[[0,'rgba(60,20,15,.55)'],[1,'rgba(60,20,15,0)']]);c.fillRect(-400,up-20,800,200);
  c.restore();
  /* 눈 안쪽 구석 */
  c.fillStyle='#c9776f';c.beginPath();c.moveTo(372,-6);c.bezierCurveTo(350,2,322,22,318,42);c.bezierCurveTo(342,42,362,24,372,-6);c.fill();
  /* 눈꺼풀 선과 속눈썹 */
  c.strokeStyle='#4a2418';c.lineWidth=12;c.beginPath();c.moveTo(-390,18);c.bezierCurveTo(-270,up*.82,-60,up*1.1,110,up);c.bezierCurveTo(240,up*.86,320,-46*open+10,372,-6);c.stroke();
  c.strokeStyle='rgba(130,70,55,.8)';c.lineWidth=4;c.beginPath();c.moveTo(372,-6);c.bezierCurveTo(280,120,130,188,-30,180);c.bezierCurveTo(-190,172,-300,110,-390,18);c.stroke();
  c.strokeStyle='rgba(120,60,45,.55)';c.lineWidth=5;c.beginPath();c.moveTo(-360,-60);c.bezierCurveTo(-230,-310,110,-360,330,-110);c.stroke();
  var P=[[-390,18],[-270,up*.82],[-60,up*1.1],[110,up]],Q=[[110,up],[240,up*.86],[320,-46*open+10],[372,-6]];
  function bz(S,u){var v=1-u;return [v*v*v*S[0][0]+3*v*v*u*S[1][0]+3*v*u*u*S[2][0]+u*u*u*S[3][0],v*v*v*S[0][1]+3*v*v*u*S[1][1]+3*v*u*u*S[2][1]+u*u*u*S[3][1]]}
  for(i=0;i<54;i++){var f=i/54,p=f<.62?bz(P,f/.62):bz(Q,(f-.62)/.38),dx=(f-.56)*96,len=44+30*Math.sin(f*Math.PI)+(i%3)*9,dir=open>.5?-1:1;c.strokeStyle='#2a140c';c.lineWidth=3.4;c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo(p[0]+dx*.3,p[1]+dir*len*.8,p[0]+dx,p[1]+dir*len*.75);c.stroke()}
  for(i=0;i<22;i++){var u=(i+1)/23,v=bz([[-390,18],[-300,110],[-190,172],[-30,180]],u),w=bz([[-30,180],[130,188],[280,120],[372,-6]],u);[v,w].forEach(function(q){c.lineWidth=2;c.beginPath();c.moveTo(q[0],q[1]+2);c.quadraticCurveTo(q[0]-4,q[1]+16,q[0]+(q[0]>0?10:-10),q[1]+24);c.stroke()})}
  /* 눈썹 */
  for(i=0;i<300;i++){var g=r(),ex=-360+g*740+(r()-.5)*30,ey=-300-90*Math.sin(Math.min(1,g*1.15)*Math.PI*.82)+(r()-.5)*44*(1-g*.6)+g*40;c.strokeStyle='rgba(56,30,18,'+(.45+r()*.4)+')';c.lineWidth=2+r()*2.4;c.beginPath();c.moveTo(ex,ey);c.quadraticCurveTo(ex+22,ey-14,ex+48,ey-10+g*18);c.stroke()}
  c.restore();
}
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,W,H,[[0,'#101422'],[.55,'#7a4f42'],[1,'#a06a54']]);c.fillRect(0,0,W,H);
  c.fillStyle=rg(c,1360,420,60,760,[[0,'#e9b99b'],[.55,'#c48a70'],[1,'rgba(122,79,66,0)']]);c.fillRect(0,0,W,H);
  bigEye(c,1390,490,1,t);
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(8,10,18,.92)'],[.4,'rgba(8,10,18,.55)'],[.55,'rgba(8,10,18,0)']]);c.fillRect(0,0,W,H);
  for(var i=0;i<22;i++){var px=(((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*900+t*14)%900),py=420+((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*300)+Math.sin(t+i)*12;c.globalAlpha=.18+.18*Math.sin(t*1.5+i);E.dot(c,px,py,3,'#ffe9b0')}c.globalAlpha=1;
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#1d2f45'],[1,'#0b121c']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var G=E.eyeSide(c,210,150,118,{nerve:.55});
    var L=[['각막',-1.06,-.1,52,46],['수정체',-.58,.2,86,286],['망막',.55,-.68,372,46],['시각신경',1.25,.55,404,286]],k=Math.floor(t/1.3)%4;
    L.forEach(function(v,i){var on=i===k;c.strokeStyle=on?'#ffd60a':'rgba(255,255,255,.4)';c.lineWidth=2;c.beginPath();c.moveTo(210+v[1]*118,150+v[2]*118);c.lineTo(v[3],v[4]-10);c.stroke();E.pill(c,v[0],v[3],v[4],on?'#ffd60a':'#fff',31)})},
  function(c,w,h,t){endBg(c,w,h);var G=E.eyeSide(c,190,115,88,{nerve:.5});E.cat(c,42,115,.62);
    var tI=G.W(G.hit(42-190,-35)),bI=G.W(G.hit(42-190,30));E.rays(c,G,[42,80],tI,'#ffe27a',t);E.rays(c,G,[42,145],bI,'#7fd6ff',t+.5);E.signal(c,G.path,t,2,6);E.brain(c,410,170,.55,true);var e=G.path[G.path.length-1];E.signal(c,[e,[370,185]],t,1,5);
    T(c,'빛 → 시각세포',248,252,'#ffe9a8',33);T(c,'→ 시각신경 → 뇌',248,292,'#ffe9a8',33)},
  function(c,w,h,t){endBg(c,w,h);var ph=(Math.sin(t*.9)+1)/2,th=-28+26*ph,x=150+182*Math.tan(th*Math.PI/180),blind=Math.abs(th+E.BLIND)<=3;
    var G=E.eyeTop(c,150,238,56,{nerve:.4}),I=G.W(G.hit(G.N[0]-182,-(x-150)));
    c.strokeStyle='#ffe27a';c.lineWidth=2.5;c.beginPath();c.moveTo(x,34);c.lineTo(150,178);c.lineTo(I[0],I[1]);c.stroke();E.dot(c,I[0],I[1],6,blind?'#ff6b6b':'#7cf29a');T(c,'★',150,46,'#fff',34);E.cat(c,x,36,.42);
    bx(c,296,70,180,130,14,'#fff');T(c,'★',420,148,'#111',34);if(!blind)E.cat(c,420+(x-150)*.55,138,.42);T(c,blind?'안 보여요':'보여요',386,248,blind?'#ff9d8f':'#7cf29a',36)}
];
}catch(e){console.error(e)}
runScenes();
