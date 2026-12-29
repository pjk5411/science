/* 자극과 반응 3차시 「청각과 평형감각을 담당하는 귀」 · 장면 그림과 실험 연결
   실험: se3-core.js 의 SE3.createDrum · createHear · createSpin · createTilt (글씨·뇌는 SE1)
   과학 약속: 빈칸 정답은 열리기 전에 개념 그림에 쓰지 않는다. 진동과 신경의 자극은 다르게 그린다.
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
bindLab('sc-drum','#dmCv','#dmLog','#dmRe',function(){return SE3.createDrum()});
bindLab('sc-hear','#hrCv','#hrLog','#hrRe',function(){return SE3.createHear()});
bindLab('sc-spin','#spCv','#spLog','#spRe',function(){return SE3.createSpin()});
bindLab('sc-tilt','#tlCv','#tlLog','#tlRe',function(){return SE3.createTilt()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,E=SE1,V=SE3,T=E.T,bx=E.box,lg=E.lg,rg=E.rg;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,ss=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  var m={};
  function frame(t,dt){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok,function(k,v){if(m[k]==null)m[k]=v;m[k]+=(v-m[k])*Math.min(1,dt*3);return m[k]});c.restore()}
  var last=0;
  function lp(ts){if(!t0)t0=ts;var t=(ts-t0)/1000,dt=Math.min(.1,t-last);last=t;tt=t;frame(t,dt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;last=0;m={};cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};st=b.st;ok=b.ok;frame(tt,0)}});
}
/* 종 */
function bell(c,x,y,k,sw){
  c.save();c.translate(x,y);c.rotate(sw||0);c.scale(k,k);c.lineJoin='round';
  c.strokeStyle='#8a6a20';c.lineWidth=10;c.beginPath();c.arc(0,-6,16,0,TAU);c.stroke();
  c.fillStyle=lg(c,-70,0,70,0,[[0,'#a8741c'],[.35,'#ffe08a'],[1,'#8f5f10']]);c.beginPath();c.moveTo(-18,6);c.bezierCurveTo(-56,18,-44,90,-82,126);c.quadraticCurveTo(0,148,82,126);c.bezierCurveTo(44,90,56,18,18,6);c.closePath();c.fill();c.strokeStyle='#6b4708';c.lineWidth=4;c.stroke();
  E.dot(c,0,146,15,'#6b4708');c.restore();
}
function waves(c,x,y,t,n,dir,col){for(var i=0;i<n;i++){var f=(t*.6+i/n)%1;c.globalAlpha=1-f;c.strokeStyle=col;c.lineWidth=6;c.beginPath();c.arc(x,y,60+f*230,dir-.55,dir+.55);c.stroke()}c.globalAlpha=1}
/* 회전의자 (사람 없음) */
function chair(c,x,y,k,t){
  c.save();c.translate(x,y);c.scale(k,k);c.lineCap='round';
  var a=t*2.2;
  c.strokeStyle='#8b97a8';c.lineWidth=16;for(var i=0;i<5;i++){var p=a+i*TAU/5;c.beginPath();c.moveTo(0,150);c.lineTo(Math.cos(p)*120,176+Math.sin(p)*30);c.stroke();E.dot(c,Math.cos(p)*120,188+Math.sin(p)*30,13,'#39424e')}
  c.lineWidth=26;c.beginPath();c.moveTo(0,40);c.lineTo(0,150);c.stroke();
  c.fillStyle='#2f5f9e';c.beginPath();c.ellipse(0,30,130,38,0,0,TAU);c.fill();c.fillStyle='#3f7fc4';c.beginPath();c.ellipse(0,18,130,38,0,0,TAU);c.fill();
  var bxp=Math.sin(a)*96,w=60+46*Math.abs(Math.cos(a));c.fillStyle='#3f7fc4';c.beginPath();c.roundRect(bxp-w/2,-170,w,150,30);c.fill();c.strokeStyle='#1f4470';c.lineWidth=5;c.stroke();c.strokeStyle='#8b97a8';c.lineWidth=14;c.beginPath();c.moveTo(bxp,-22);c.lineTo(bxp*.8,14);c.stroke();
  c.restore();
  c.strokeStyle='rgba(255,214,10,.75)';c.lineWidth=7;c.beginPath();c.ellipse(x,y-40*k,200*k,56*k,0,.25,2.6);c.stroke();
}
function beam(c,x,y,w,t){
  c.fillStyle='#8a5a30';c.fillRect(x+40,y+22,34,120);c.fillRect(x+w-74,y+22,34,120);
  c.fillStyle=lg(c,0,y,0,y+34,[[0,'#e2b071'],[1,'#a8703a']]);c.beginPath();c.roundRect(x,y,w,34,10);c.fill();
}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  if(s<=1){V.ear(c,330,120,.8,{});bell(c,170,170,1.3,Math.sin(t*5)*.18);waves(c,190,280,t,3,.32,'#ffe27a');E.pill(c,'종소리',190,520,'#ffe27a',40)}
  else if(s===2){chair(c,560,400,1.25,t);E.pill(c,'빙글빙글 도는 느낌',560,720,'#9fd3ff',42)}
  else if(s===3){beam(c,130,440,860,t);E.pill(c,'좁은 평균대',560,660,'#7cf29a',42)}
  else{bell(c,300,200,1.5,Math.sin(t*5)*.18);waves(c,330,320,t,3,0,'#ffe27a');T(c,'귀를 막으면',780,310,'#fff',58);T(c,'왜 잘 안 들릴까?',780,420,'#ffd60a',62,'center',900)}
});
/* 모형과 귀 */
concept('sc-c0','#c0Cv',function(c,W,H,s,t){
  var v=Math.sin(t*18);
  if(s<=1){bell(c,230,230,1.6,v*.05);for(var r=0;r<9;r++)for(var i=0;i<30;i++){var x=420+i*22,y=200+r*40;E.dot(c,x+13*Math.sin(i*.6-t*9),y,6,'rgba(160,215,255,.9)')}E.pill(c,'공기의 진동이 퍼져 나감',660,660,'#ffd60a',40);return}
  /* 왼쪽: 컵 모형, 오른쪽: 귀 */
  var wd=v*6;
  c.fillStyle='rgba(170,210,240,.12)';c.strokeStyle='rgba(210,235,255,.9)';c.lineWidth=5;c.beginPath();c.moveTo(80,330);c.lineTo(110,560);c.lineTo(290,560);c.lineTo(320,330);c.fill();c.stroke();
  c.strokeStyle=s===2?'#ffd60a':'rgba(190,240,255,.95)';c.lineWidth=s===2?10:5;c.beginPath();c.moveTo(78,330);c.quadraticCurveTo(200,330+wd*2,322,330);c.stroke();
  c.strokeStyle='#e8e2d4';c.lineWidth=3;c.beginPath();c.moveTo(200,330+wd);c.lineTo(200+wd,460);c.stroke();
  bx(c,172+wd,460,56,42,4,'#e2c494',s===3?'#ffd60a':'#8a6a40',s===3?7:2);
  E.pill(c,'컵 모형',200,620,'#fff',38);E.pill(c,'랩',120,290,s===2?'#ffd60a':'#fff',36);if(s>=3)E.pill(c,'유산지',200,546,s===3?'#ffd60a':'#fff',34);
  var G=V.ear(c,400,150,.74,{d:wd,hi:{drum:s===2,cochlea:s===3,bones:s===4}});
  E.pill(c,'귀',760,660,'#fff',38);
  V.call(c,'고막',690,130,G.W([456,290]),s===2?'#ffd60a':'#fff',36);
  if(s>=3)V.call(c,'달팽이관',990,620,G.cochlea,s===3?'#ffd60a':'#fff',36);
  if(s===4)V.call(c,'증폭하는 뼈',930,110,G.bones,'#ffd60a',36);
});
/* 개념: 소리를 듣는 과정 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  var on=s>=2,d=on?Math.sin(t*20)*4:0;
  var G=V.ear(c,20,70,.95,{d:d,cell:s>=4?.7+.3*Math.sin(t*5):0,hi:{pinna:s===2,canal:s===2,drum:s===2,bones:s===3,cochlea:s===4,anerve:s===4,tube:s===5}});
  c.strokeStyle='#ffd95a';c.lineWidth=18;c.lineCap='round';c.beginPath();c.moveTo(G.end[0],G.end[1]+8);c.lineTo(978,416);c.stroke();
  E.brain(c,1030,430,.62,s>=4);T(c,'뇌',1038,535,'#fff',36);
  if(s>=1&&s<=2)for(var i=0;i<4;i++){var f=(t*.6+i/4)%1;c.globalAlpha=.9;c.strokeStyle='#9fd3ff';c.lineWidth=6;c.beginPath();c.arc(20+f*190,375,42,-.9,.9);c.stroke();c.globalAlpha=1}
  if(s===4)V.pulses(c,G.an.concat([[978,416]]),t,4,10);
  V.call(c,'귓바퀴',120,48,G.pinna,s===2?'#ffd60a':'#fff',36);V.call(c,'바깥귀길',240,620,G.canal,s===2?'#ffd60a':'#fff',36);
  if(ok(1))V.call(c,'고막',400,140,G.W([454,290]),'#ffd60a',38);
  if(ok(2))V.call(c,'귓속뼈',560,76,G.bones,'#ffd60a',38);
  if(s>=3)V.call(c,'달팽이관',800,660,G.W([720,475]),s===3||s===4?'#ffd60a':'#fff',36);
  if(ok(3))E.pill(c,'주황 점: 청각세포',760,728,'#ff9d6b',34);
  if(s>=4)V.call(c,'청각신경',990,280,G.anerve,'#ffd95a',36);
  if(s>=5)V.call(c,'귀인두관',520,700,G.tube,'#c9b6ff',36);
});
/* 개념: 평형감각 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  if(s===2){
    var P=t%7,th=P<3.5?P*1.6:5.6,w=P<3.5?1.6:0,b=P<3.5?-.9*Math.exp(-P/1.6):.9*(1-Math.exp(-3.5/1.6))*Math.exp(-(P-3.5)/1.6);
    var tf=P<3.5?1.6*(P-1.6*(1-Math.exp(-P/1.6))):1.6*(3.5-1.6*(1-Math.exp(-3.5/1.6)))+1.6*(1-Math.exp(-3.5/1.6))*1.6*(1-Math.exp(-(P-3.5)/1.6));
    V.canal(c,560,390,230,th,tf,b);E.pill(c,w?'관이 돌기 시작':'관이 멈춤',560,80,'#9fd3ff',42);E.pill(c,'파란 점: 액체 · 주황: 감각세포',560,710,'#fff',38);return}
  if(s===3){V.stones(c,560,420,1.8,Math.sin(t*1.2)*.55);E.pill(c,'기울어지면 작은 돌이 움직임',560,80,'#7cf29a',42);E.pill(c,'흰 알갱이: 작은 돌',560,710,'#fff',38);return}
  var G=V.ear(c,20,70,.95,{hi:{semi:s===1||s===4,vest:s===1||s===4,bnerve:s===5}});
  c.strokeStyle='#f2b53a';c.lineWidth=18;c.lineCap='round';c.beginPath();c.moveTo(G.end[0],G.end[1]+4);c.lineTo(978,412);c.stroke();
  E.brain(c,1030,430,.62,s>=5);T(c,'뇌',1038,535,'#fff',36);
  if(s<=1){V.call(c,'회전·기울어짐을 받아들이는 곳',660,48,G.W([640,170]),'#ffd60a',38)}
  if(s>=4){V.call(c,'반고리관',560,56,G.W([596,160]),'#ffd60a',40);V.call(c,'안뜰',430,640,G.vest,'#ffd60a',40);E.pill(c,'반고리관 + 안뜰 = 안뜰기관',760,710,'#ffd60a',40)}
  if(s>=5){V.pulses(c,G.bn.concat([[978,412]]),t,4,10);V.call(c,'평형감각 신경',960,230,G.bnerve,'#f2b53a',36)}
});
/* 표지: 흔들리는 종과 빙글 도는 빈 회전의자 (답·단서 없음) */
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,W,H,[[0,'#0b0e18'],[1,'#17213a']]);c.fillRect(0,0,W,H);
  c.fillStyle=rg(c,1450,430,60,620,[[0,'rgba(120,170,255,.25)'],[1,'rgba(120,170,255,0)']]);c.fillRect(0,0,W,H);
  c.strokeStyle='#6b7488';c.lineWidth=5;c.beginPath();c.moveTo(1160,0);c.lineTo(1160,150);c.stroke();
  bell(c,1160,150,1.5,Math.sin(t*3)*.22);waves(c,1160,270,t,4,0,'#ffe27a');waves(c,1160,270,t+.5,4,Math.PI,'#ffe27a');
  chair(c,1540,450,1.1,t);
  for(var i=0;i<30;i++){c.globalAlpha=.2+.2*Math.sin(t*1.4+i);E.dot(c,(((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*1920+t*12)%1920),120+((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*580)+Math.sin(t+i)*14,3,'#cfe0ff')}c.globalAlpha=1;
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#1d2f45'],[1,'#0b121c']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var G=V.ear(c,10,8,.44,{d:Math.sin(t*20)*5,cell:.6+.4*Math.sin(t*5),hi:{anerve:1}});V.pulses(c,G.an,t,3,6)},
  function(c,w,h,t){endBg(c,w,h);V.canal(c,130,140,82,t*1.4,t*1.4-Math.sin(t)*.3,Math.sin(t)*.8);V.stones(c,365,160,.56,Math.sin(t*1.2)*.55);E.pill(c,'회전',130,284,'#ffd60a',33);E.pill(c,'기울어짐',365,284,'#ffd60a',33)},
  function(c,w,h,t){endBg(c,w,h);V.ear(c,-60,-22,.54,{d:Math.sin(t*2)*4,hi:{tube:1,drum:1}})}
];
}catch(e){console.error(e)}
runScenes();
