/* 자극과 반응 8차시 「여러 가지 반응」 · 장면 그림과 실험 연결
   실험: se8-core.js 의 SE8.createKnee · createWay · createSort (글씨·뇌는 SE1, 뇌를 자른 모형은 SE7)
   과학 약속: 빈칸 정답은 열리기 전에 개념 그림에 쓰지 않는다. 무조건반사 때도 자극은 대뇌로 전달된다.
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
bindLab('sc-knee','#knCv','#knLog','#knRe',function(){return SE8.createKnee()});
bindLab('sc-way','#wyCv','#wyLog','#wyRe',function(){return SE8.createWay()});
bindLab('sc-sort','#stCv','#stLog','#stRe',function(){return SE8.createSort()});
}catch(e){console.error(e)}

try{

var TAU=6.28318,E=SE1,R8=SE8,T=E.T,bx=E.box,lg=E.lg,rg=E.rg;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,ss=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  var m={};
  function frame(t,dt){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok,function(k,v){if(m[k]==null)m[k]=v;m[k]+=(v-m[k])*Math.min(1,dt*3);return m[k]});c.restore()}
  var last=0;
  function lp(ts){if(!t0)t0=ts;var t=(ts-t0)/1000,dt=Math.min(.1,t-last);last=t;tt=t;frame(t,dt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;last=0;m={};cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};st=b.st;ok=b.ok;frame(tt,0)}});
}


function ring(c,x,y,rx,ry,t,col){c.save();c.strokeStyle=col||'#ffd60a';c.lineWidth=6+2*Math.sin(t*4);c.setLineDash([16,11]);c.lineDashOffset=-t*20;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.stroke();c.restore()}
/* 냄비: (x,y) = 몸통 가운데 */
function pot(c,x,y,k,t){c.save();c.translate(x,y);c.scale(k,k);c.lineCap='round';
  bx(c,-230,118,460,34,10,'#2b3240','#59657a',3);
  for(var i=0;i<9;i++){var fx=-120+i*30,h=26+8*Math.sin(t*9+i*1.7);c.beginPath();c.moveTo(fx-12,118);c.quadraticCurveTo(fx-10,118-h*.6,fx,118-h);c.quadraticCurveTo(fx+10,118-h*.6,fx+12,118);c.fillStyle='#4aa8ff';c.fill()}
  bx(c,-196,-34,46,24,10,'#1c2230');bx(c,150,-34,46,24,10,'#1c2230');
  c.beginPath();c.moveTo(-160,-60);c.lineTo(160,-60);c.lineTo(150,70);c.quadraticCurveTo(145,96,110,96);c.lineTo(-110,96);c.quadraticCurveTo(-145,96,-150,70);c.closePath();c.fillStyle=lg(c,-160,0,160,0,[[0,'#7b8798'],[.35,'#eef3fa'],[1,'#69758a']]);c.fill();c.strokeStyle='#3d4655';c.lineWidth=4;c.stroke();
  c.beginPath();c.ellipse(0,-62,166,22,0,0,TAU);c.fillStyle='#c4cedc';c.fill();c.stroke();bx(c,-30,-104,60,24,10,'#1c2230');
  for(i=0;i<3;i++){var p=(t*.35+i/3)%1,sx=-90+i*90;c.strokeStyle='rgba(235,245,255,'+(.55*(1-p))+')';c.lineWidth=10;c.beginPath();c.moveTo(sx,-110-p*90);c.bezierCurveTo(sx-24,-140-p*90,sx+24,-160-p*90,sx,-200-p*90);c.stroke()}
  c.restore()}
function kettle(c,x,y,a){c.save();c.translate(x,y);c.rotate(a);c.lineCap='round';c.lineJoin='round';
  c.strokeStyle='#7a4a2a';c.lineWidth=20;c.beginPath();c.moveTo(-40,-84);c.bezierCurveTo(10,-160,110,-130,92,-40);c.stroke();
  c.beginPath();c.moveTo(-70,-20);c.bezierCurveTo(-120,-20,-112,-78,-150,-82);c.lineTo(-146,-98);c.bezierCurveTo(-96,-92,-96,-48,-60,-56);c.closePath();c.fillStyle='#d9a441';c.fill();c.strokeStyle='#7a5418';c.lineWidth=3;c.stroke();
  c.beginPath();c.moveTo(-60,-86);c.bezierCurveTo(-110,-40,-96,56,-50,70);c.lineTo(60,70);c.bezierCurveTo(110,50,116,-40,70,-86);c.closePath();c.fillStyle=lg(c,-100,0,110,0,[[0,'#c8912f'],[.35,'#ffe7a8'],[1,'#a8751f']]);c.fill();c.stroke();
  bx(c,-30,-108,64,24,10,'#7a4a2a');c.restore()}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  if(s<=1){var p=(Math.sin(t*1.4)+1)/2,a=-.42-.1*p;kettle(c,640,300,a);
    var sx=640+Math.cos(a)*-148+Math.sin(a)*90,sy=300+Math.sin(a)*-148+Math.cos(a)*-90;
    c.strokeStyle='rgba(150,210,255,.9)';c.lineWidth=13;c.lineCap='round';c.beginPath();c.moveTo(sx,sy);c.quadraticCurveTo(sx-60,sy+30,372,500);c.stroke();
    c.beginPath();c.moveTo(286,430);c.lineTo(458,430);c.lineTo(440,620);c.lineTo(304,620);c.closePath();c.fillStyle='rgba(200,230,255,.16)';c.fill();c.strokeStyle='#dff0ff';c.lineWidth=6;c.stroke();
    bx(c,300,520,144,94,6,'rgba(120,195,255,.6)');E.pill(c,'컵에 물 따르기',560,710,'#ffd60a',48)}
  else if(s===2){pot(c,380,450,1.15,t);var q=(t*.5)%1,back=q<.45?q/.45:q<.55?1:Math.max(0,1-(q-.55)/.12);
    SE5.hand(c,880-back*270,400,1,-1.45,{arm:420});if(q>.45&&q<.8)T(c,'앗!',660,200,'#ffd60a',90);E.pill(c,'자신도 모르게 손을 뗌',560,710,'#ff9d8f',48)}
  else if(s===3){var u=(Math.sin(t*1.5)+1)/2;E.dot(c,860,200,70+u*30,rg(c,860,200,8,100+u*30,[[0,'#fffdf0'],[1,'rgba(255,230,120,0)']]));
    c.beginPath();c.moveTo(180,400);c.quadraticCurveTo(500,170,820,400);c.quadraticCurveTo(500,620,180,400);c.closePath();c.fillStyle='#fbf7f2';c.fill();c.save();c.clip();E.dot(c,500,400,140,rg(c,500,400,30,140,[[0,'#3a2416'],[1,'#8a5a30']]));E.dot(c,500,400,86-u*50,'#07070a');E.dot(c,455,355,18,'#fff');c.restore();c.strokeStyle='#c99a80';c.lineWidth=10;c.stroke();
    E.pill(c,'밝아지면 동공이 작아짐',560,710,'#9fd3ff',48)}
  else{pot(c,300,470,.8,t);kettle(c,850,360,-.2);T(c,'?',575,350+Math.sin(t*3)*18,'#ffd60a',150);T(c,'두 반응은 무엇이 다를까?',560,690,'#fff',52,'center',900,900)}
});
/* 개념: 두 가지 반응 */
function legScene(c,x,y,k,t,period,delay){var q=t%period,a=q<delay?0:q<delay+.3?(q-delay)/.3*.62:q<delay+1?.62:Math.max(0,.62-(q-delay-1)*1.4);R8.sitter(c,x,y,k,a,{});R8.mallet(c,x+(period<4?36:-14)*k,y+(period<4?26:-40)*k-(q<.15?0:30),.7)}
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  var both=s>=4,A=s===1,B=s===2||s===3;
  c.save();c.globalAlpha=both||A||s===0?1:.22;legScene(c,380,330,.82,t,4.2,2.0);c.restore();
  c.save();c.globalAlpha=both||B||s===0?1:.22;legScene(c,900,330,.82,t,3.8,.6);c.restore();
  E.pill(c,'(가) 느끼고 들기',270,620,'#7cc4ff',38);E.pill(c,'(나) 아래를 치기',830,620,'#ffb4a8',38);
  if(ok(1))E.pill(c,'의식적 반응',270,700,'#ffd60a',40);if(ok(2))E.pill(c,'무조건반사',830,700,'#ffd60a',40);
  if(s===3)ring(c,900,410,120,130,t);
  if(s>=4)T(c,'(나)가 더 빨라요',830,80,'#7cf29a',40,'center',900,480);
});
/* 개념: 반응 경로 */
var P1=['org','sen','cord','cer'],P2=['cer','cord','mot','mus'],P3=['org','sen','cord','mot','mus'];
function segs(P){var o=[],i;for(i=1;i<P.length;i++)o.push(P[i-1]+'>'+P[i]);return o}
function run(c,P,t,sp,r){var L=R8.pathPts(P),n=R8.lenOf(L);R8.sig(c,R8.at(L,Math.min(n,(t*sp)%(n+200))),r||13)}
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  var hi=s===1?segs(P1):s===2?segs(P2):s===3||s===5?segs(P3):s===4?['org>sen','sen>cord','cord>cer']:null;
  R8.way(c,{hi:hi,names:{cord:ok(3)?'척수':'?'}});
  if(s===1)run(c,P1,t,320);if(s===2)run(c,P2,t,320);if(s===3)run(c,P3,t,320);if(s===4)run(c,['org','sen','cord','cer'],t,320);
  if(s===5){run(c,P3,t,320);E.pill(c,'대뇌를 거치지 않는 짧은 길',560,370,'#7cf29a',36)}
  if(s===1)E.pill(c,'올라가는 길',300,330,'#7cc4ff',38);if(s===2)E.pill(c,'내려오는 길',830,330,'#8fe3a0',38);
  if(s===4)E.pill(c,'뇌에서 느낌',830,230,'#c9b6ff',38);
});
/* 개념: 무조건반사의 중추 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  var key=s===1?'cord':s===2?'med':s===3?'mid':null;
  SE7.brainSec(c,520,280,1.18,{hi:key,t:t});
  function lab(k,name,x,y){var a=SE7.anchor(520,280,1.18,k),left=x<500;c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=3;c.beginPath();c.moveTo(x+(left?80:-80),y-14);c.lineTo(a[0],a[1]);c.stroke();E.dot(c,a[0],a[1],7,'#fff');E.pill(c,name,x,y,key===k?'#ffd60a':'#fff',42)}
  if(s>=1)lab('cord','척수',860,610);
  if(s>=2)lab('med',ok(4)?'숨골':'?',190,520);
  if(s>=3)lab('mid',ok(5)?'중간뇌':'?',190,420);
  if(s>=4){T(c,'대뇌의 판단을 기다리지 않아 빨라요',560,716,'#7cf29a',42,'center',900,1040)}
});
/* 표지: 냄비와 손 (답·단서 없음) */
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,W,H,[[0,'#0a1020'],[1,'#1d2233']]);c.fillRect(0,0,W,H);
  c.fillStyle=rg(c,1380,520,40,560,[[0,'rgba(255,160,70,.3)'],[1,'rgba(255,160,70,0)']]);c.fillRect(0,0,W,H);
  for(var i=0;i<36;i++){c.globalAlpha=.12+.16*Math.sin(t*1.3+i);E.dot(c,(i*211+t*7)%1920,60+(i*97)%640,3,'#cfe0ff')}c.globalAlpha=1;
  pot(c,1290,500,1.5,t);
  var q=(t*.3)%1,back=q<.5?q/.5:q<.58?1:Math.max(0,1-(q-.58)/.1);
  SE5.hand(c,1800-back*240,430,1.25,-1.45,{arm:600});
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#1d2f45'],[1,'#0b121c']]);c.fillRect(0,0,w,h)}
function mini(c,draw){c.save();c.translate(17,0);c.scale(.41,.39);draw();c.restore()}
END=[
  function(c,w,h,t){endBg(c,w,h);legScene(c,165,145,.4,t,4.2,2);legScene(c,385,145,.4,t,3.8,.6);T(c,'느끼고 들기',125,294,'#7cc4ff',26);T(c,'치기',350,294,'#ffb4a8',26)},
  function(c,w,h,t){endBg(c,w,h);mini(c,function(){R8.way(c,{});run(c,['org','sen','cord','cer','cord','mot','mus'],t,330,20)})},
  function(c,w,h,t){endBg(c,w,h);var k=['cord','med','mid'][Math.floor(t/1.6)%3];SE7.brainSec(c,232,128,.52,{hi:k,t:t});T(c,{cord:'척수',med:'숨골',mid:'중간뇌'}[k],420,280,'#ffd60a',32)}
];
}catch(e){console.error(e)}
runScenes();
