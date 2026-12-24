/* 자극과 반응 7차시 「자극을 전달하는 신경계 (2)」 · 장면 그림과 실험 연결
   실험: se7-core.js 의 SE7.createRoute · createMatch (글씨 도구는 SE1)
   과학 약속: 빈칸 정답은 열리기 전에 개념 그림에 쓰지 않는다. 눈의 자극은 척수를 지나지 않는다.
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
bindLab('sc-route','#rtCv','#rtLog','#rtRe',function(){return SE7.createRoute()});
bindLab('sc-match','#mtCv','#mtLog','#mtRe',function(){return SE7.createMatch()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,E=SE1,N7=SE7,T=E.T,bx=E.box,lg=E.lg,rg=E.rg;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;tt=(ts-t0)/1000;frame(tt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};st=b.st;ok=b.ok;frame(tt)}});
}
function ring(c,x,y,rx,ry,t,col){c.save();c.strokeStyle=col||'#ffd60a';c.lineWidth=5+2*Math.sin(t*4);c.setLineDash([16,11]);c.lineDashOffset=-t*20;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.stroke();c.restore()}
/* 몸 위의 점 → 화면 좌표 */
function onBody(P,x,y,k){return P.map(function(p){return [x+p[0]*k,y+p[1]*k]})}
function run(c,P,t,sp,off){N7.sig(c,N7.at(P,(t*sp+(off||0))%1),10)}
function heart(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,42);c.bezierCurveTo(-62,0,-52,-48,-22,-44);c.bezierCurveTo(-8,-42,0,-30,0,-22);c.bezierCurveTo(0,-30,8,-42,22,-44);c.bezierCurveTo(52,-48,62,0,0,42);c.closePath();c.fillStyle='#e0564f';c.fill();c.strokeStyle='#ffd0c8';c.lineWidth=3;c.stroke();c.restore()}
function drop(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.beginPath();c.moveTo(0,-34);c.bezierCurveTo(8,-18,22,-2,22,12);c.bezierCurveTo(22,42,-22,42,-22,12);c.bezierCurveTo(-22,-2,-8,-18,0,-34);c.closePath();c.fillStyle='#7cc4ff';c.fill();c.strokeStyle='#e8f6ff';c.lineWidth=3;c.stroke();c.restore()}
function bike(c,x,y,k,a){c.save();c.translate(x,y);c.scale(k,k);c.lineCap='round';c.lineJoin='round';
  [-190,190].forEach(function(w){c.strokeStyle='#dbe4f2';c.lineWidth=13;c.beginPath();c.arc(w,0,112,0,TAU);c.stroke();c.strokeStyle='rgba(219,228,242,.55)';c.lineWidth=3;for(var i=0;i<8;i++){var q=a+i*TAU/8;c.beginPath();c.moveTo(w,0);c.lineTo(w+Math.cos(q)*106,Math.sin(q)*106);c.stroke()}E.dot(c,w,0,13,'#dbe4f2')});
  function L(P,w,col){N7.line(c,P,w,col)}
  L([[-190,0],[-20,10],[-80,-150],[-190,0]],15,'#ff9f43');L([[-80,-150],[120,-140],[-20,10]],15,'#ff9f43');L([[190,0],[120,-140],[108,-196],[150,-206],[166,-188]],15,'#ff9f43');
  L([[-80,-150],[-92,-182]],12,'#c9d2de');L([[-122,-186],[-58,-186]],18,'#3a4457');
  E.dot(c,-20,10,30,'#8d99ae');var px=-20+Math.cos(a)*48,py=10+Math.sin(a)*48;L([[-20,10],[px,py]],10,'#c9d2de');L([[px-20,py],[px+20,py]],12,'#f2f6ff');c.restore()}
concept('sc-look','#lkCv',function(c,s,t){
  c.fillStyle='rgba(255,255,255,.06)';c.fillRect(0,610,1120,150);
  for(var i=0;i<7;i++){var x=1180-((t*180+i*190)%1330);bx(c,x,668,90,12,6,'rgba(255,255,255,.35)')}
  bike(c,480,495,1.05,t*3.2);
  if(s===1){c.save();c.translate(860,210);c.beginPath();c.moveTo(-90,0);c.bezierCurveTo(-45,-62,45,-62,90,0);c.bezierCurveTo(45,56,-45,56,-90,0);c.closePath();c.fillStyle='#f7fbff';c.fill();c.strokeStyle='#e2a783';c.lineWidth=12;c.stroke();E.dot(c,Math.sin(t)*16,0,32,'#7a4a24');E.dot(c,Math.sin(t)*16,0,15,'#120a06');c.restore();E.pill(c,'보기',860,340,'#ffd60a',48)}
  if(s===2){var a=Math.sin(t*2)*.18;c.save();c.translate(880,230);N7.line(c,[[0,30],[-38,95],[38,95],[0,30]],10,'#c9d2de');c.rotate(a);N7.line(c,[[-150,20],[150,20]],14,'#9fd3ff');E.dot(c,-a*260,-14,28,'#ffd60a');c.restore();E.pill(c,'균형 잡기',880,400,'#9fd3ff',48)}
  if(s===3){heart(c,820,230,1.6+.18*Math.max(0,Math.sin(t*9)));drop(c,960,200+(t*60)%70,1.3);drop(c,1030,270+(t*60+35)%70,1);E.pill(c,'심장이 빨리, 땀',890,400,'#7cf29a',44)}
  if(s>=4){for(i=0;i<6;i++)T(c,'?',720+i*62,240+Math.sin(t*3+i)*30,'#ffd60a',80);T(c,'어디에서 맡을까?',880,390,'#fff',48,'center',900,440)}
});
/* 개념: 신경계의 구성 */
concept('sc-c1','#c1Cv',function(c,s,t,ok){
  var X=330,Y=22,K=.99,cns=s===0||s===1||s===2,pns=s===3||s===4;
  N7.body(c,X,Y,K,{cns:pns?0:1,pns:cns&&s>0?0:1});
  if(s===1){ring(c,X,Y+52*K,62,66,t);ring(c,X,Y+215*K,30,130,t);run(c,onBody([[0,330],[0,60]],X,Y,K),t,.45)}
  if(s===2){ring(c,X,Y+52*K,62,66,t);ring(c,X,Y+215*K,30,130,t)}
  if(s===3){[N7.ARM,N7.LEG].forEach(function(P,i){[-1,1].forEach(function(d){run(c,onBody(N7.mir(P,d),X,Y,K),t,.4,i*.3+(d>0?.5:0))})})}
  if(s===4){[-1,1].forEach(function(d){var A=onBody(N7.mir(N7.ARM,d),X,Y,K);run(c,d<0?A.slice().reverse():A,t,.4)})}
  if(s>=5){bx(c,X-9,Y+110,18,222,8,'rgba(232,224,200,.25)');for(var i=0;i<11;i++){bx(c,X-19,Y+112+i*20,38,15,6,null,'#f1e7c6',3)}ring(c,X,Y+222,48,132,t,'#fff2c0')}
  /* 이름표 */
  if(s<=1){E.pill(c,'뇌',650,90,'#ffd60a',48);E.pill(c,'척수',650,240,'#ffd60a',48);N7.line(c,[[606,76],[372,60]],3,'rgba(255,255,255,.5)');N7.line(c,[[590,228],[344,220]],3,'rgba(255,255,255,.5)');T(c,'뇌와 척수는',850,400,'#fff',40);T(c,'느끼고 판단해요',850,458,'#fff',40)}
  else if(s===2){E.pill(c,ok(1)?'중추신경계':'?',780,150,'#ffd60a',62);T(c,'= 뇌 + 척수',780,250,'#fff',46)}
  else if(s===3){E.pill(c,ok(2)?'말초신경계':'?',800,190,'#c9d8ff',62);T(c,'뇌와 척수에서',800,300,'#fff',40);T(c,'온몸으로 뻗은 신경',800,356,'#fff',40)}
  else if(s===4){E.pill(c,'감각신경',800,230,'#7cc4ff',52);E.pill(c,'운동신경',800,350,'#8fe3a0',52)}
  else{E.pill(c,'척추(뼈)',800,200,'#f1e7c6',50);E.pill(c,'척수(신경)',800,320,'#ffd60a',50);N7.line(c,[[690,188],[X+24,Y+180]],3,'rgba(255,255,255,.5)');N7.line(c,[[690,308],[X+5,Y+272]],3,'rgba(255,255,255,.5)')}
});
/* 개념: 감각신경과 운동신경 */
concept('sc-c2','#c2Cv',function(c,s,t,ok){
  if(s>=4){
    var box=function(x,y,w,h,s1,col){bx(c,x,y,w,h,18,'rgba(5,10,18,.9)',col,4);T(c,s1,x+w/2,y+h/2+15,col,42,'center',900,w-20)};
    var L=function(P){N7.line(c,P,5,'rgba(255,255,255,.5)')};
    L([[560,140],[560,200],[290,200],[290,260]]);L([[560,200],[830,200],[830,260]]);L([[290,360],[290,420],[170,420],[170,480]]);L([[290,420],[420,420],[420,480]]);L([[830,360],[830,420],[700,420],[700,480]]);L([[830,420],[960,420],[960,480]]);
    box(420,50,280,90,'신경계','#fff');box(110,260,360,100,'중추신경계','#ffd60a');box(650,260,360,100,'말초신경계','#c9d8ff');
    box(70,480,200,100,'뇌','#ffd60a');box(320,480,200,100,'척수','#ffd60a');box(580,480,240,100,'감각신경','#7cc4ff');box(850,480,240,100,'운동신경','#8fe3a0');return}
  var X=300,Y=22,K=.99;N7.body(c,X,Y,K,{cns:1,pns:.3});
  var SA=onBody(N7.off(N7.ARM,-7),X,Y,K),MA=onBody(N7.off(N7.ARM,7),X,Y,K);
  var a1=s===0||s===1||s>=3,a2=s===0||s>=2;
  c.save();c.translate(X,Y);c.scale(K,K);
  if(a1){N7.spl(c,N7.off(N7.ARM,-7));c.strokeStyle='#7cc4ff';c.lineWidth=6;c.stroke()}
  if(a2){N7.spl(c,N7.off(N7.ARM,7));c.strokeStyle='#8fe3a0';c.lineWidth=6;c.stroke()}
  c.restore();
  var up=SA.slice().reverse();
  if(s<=1||s>=3){run(c,up,t,.45);run(c,up,t,.45,.5)}
  if(s===2||s>=3){run(c,MA,t,.45,.25);run(c,MA,t,.45,.75)}
  if(s<=1){E.pill(c,'감각신경',800,230,'#7cc4ff',52);T(c,'감각기관 → 뇌와 척수',800,340,'#fff',42,'center',800,520)}
  else if(s===2){E.pill(c,'운동신경',800,230,'#8fe3a0',52);T(c,'뇌와 척수 → 몸의 각 기관',800,340,'#fff',42,'center',800,520)}
  else{E.pill(c,'감각신경 = 감각뉴런',800,200,'#7cc4ff',40);E.pill(c,'뇌·척수 = 연합뉴런',800,320,'#ffd60a',40);E.pill(c,'운동신경 = 운동뉴런',800,440,'#8fe3a0',40)}
});
/* 개념: 뇌 */
concept('sc-c3','#c3Cv',function(c,s,t,ok){
  var key=[null,'cer','cbl','dien','mid','med'][s]||null;
  N7.brainSec(c,390,300,1.22,{hi:key,t:t});
  var names={cer:['대뇌',820,90],cbl:['소뇌',820,90],dien:['사이뇌(간뇌)',880,90],mid:['중간뇌(중뇌)',880,90],med:['숨골(연수)',860,90]};
  if(!key){T(c,'뇌',900,200,'#fff',80);T(c,'머리뼈로 둘러싸여',900,300,'#cfe0ff',36);T(c,'보호돼요',900,348,'#cfe0ff',36);return}
  var n=names[key],a=N7.anchor(390,300,1.22,key);E.pill(c,n[0],n[1],n[2],N7.PART[key].col[0],48);N7.line(c,[[n[1]-130,n[2]+10],a],3,'rgba(255,255,255,.55)');E.dot(c,a[0],a[1],8,'#fff');
  var x=900,y=470;
  if(key==='cer'){bx(c,x-160,y-140,320,190,60,'#f2f6ff');E.dot(c,x-110,y+80,18,'#f2f6ff');E.dot(c,x-140,y+120,10,'#f2f6ff');T(c,['7 × 8 = ?','그때 그 노래 ♪','어느 길로 갈까?'][Math.floor(t/2)%3],x,y-32,'#1c1c1e',42,'center',900,290);T(c,'기억·판단·감정',x,y+190,'#fff',38)}
  if(key==='cbl'){var q=Math.sin(t*2)*.2;c.save();c.translate(x,y-20);N7.line(c,[[0,30],[-40,110],[40,110],[0,30]],10,'#c9d2de');c.rotate(q);N7.line(c,[[-150,20],[150,20]],14,'#9fd3ff');E.dot(c,-q*200,-14,28,'#ffd60a');c.restore();T(c,'자세와 균형',x,y+190,'#fff',38)}
  if(key==='dien'){bx(c,x-28,y-150,56,240,28,'#f2f6ff');E.dot(c,x,y+100,50,'#f2f6ff');E.dot(c,x,y+100,36,'#e0564f');bx(c,x-13,y-70+Math.sin(t)*6,26,170,12,'#e0564f');drop(c,x+100,y-40+(t*50)%80,1.2);T(c,'체온을 일정하게',x,y+190,'#fff',38)}
  if(key==='mid'){var lit=Math.floor(t/2.2)%2;c.save();c.translate(x,y-30);c.beginPath();c.moveTo(-140,0);c.bezierCurveTo(-70,-95,70,-95,140,0);c.bezierCurveTo(70,88,-70,88,-140,0);c.closePath();c.fillStyle='#f7fbff';c.fill();c.strokeStyle='#e2a783';c.lineWidth=14;c.stroke();E.dot(c,0,-2,56,'#7a4a24');E.dot(c,0,-2,lit?16:36,'#120a06');c.restore();T(c,lit?'밝은 곳: 동공 작아짐':'어두운 곳: 동공 커짐',x,y+110,'#ffd60a',36,'center',900,420);T(c,'눈의 운동·동공 크기',x,y+190,'#fff',36,'center',800,420)}
  if(key==='med'){heart(c,x,y-40,2+.22*Math.max(0,Math.sin(t*7)));T(c,'심장박동·호흡운동',x,y+120,'#fff',38,'center',900,420);T(c,'소화액 분비·기침·재채기',x,y+180,'#fff',34,'center',800,420)}
});
/* 개념: 척수 */
concept('sc-c4','#c4Cv',function(c,s,t,ok){
  var X=300,Y=22,K=.99;N7.body(c,X,Y,K,{cns:1,pns:.45});
  var SA=onBody(N7.off(N7.ARM,-7),X,Y,K),MA=onBody(N7.off(N7.ARM,7),X,Y,K),W=function(p){return [X+p[0]*K,Y+p[1]*K]};
  var up=SA.slice().reverse().concat([W([0,110]),W([0,50])]),down=[W([0,50]),W([0,110])].concat(MA);
  if(s<=1){ring(c,X,Y+215*K,32,128,t);E.pill(c,'숨골 아래',760,110,'#a9dcff',42);E.pill(c,'척수',760,220,'#ffd60a',54);N7.line(c,[[680,205],[X+14,Y+210]],3,'rgba(255,255,255,.55)');T(c,'척추(등뼈) 속에 들어 있어요',820,330,'#fff',36,'center',800,480)}
  else if(s===2){run(c,up,t,.34);run(c,down,t,.34,.5);E.pill(c,'뇌와 몸 사이의 통로',800,160,'#ffd60a',44);T(c,'감각신경 → 척수 → 뇌',800,300,'#7cc4ff',40,'center',800,480);T(c,'뇌 → 척수 → 운동신경',800,370,'#8fe3a0',40,'center',800,480)}
  else{
    var h=W([172,466]);bx(c,h[0]+4,h[1]-6,62,64,10,'#c9d2de');for(var i=0;i<3;i++){c.strokeStyle='rgba(255,150,120,'+(.5+.4*Math.sin(t*4+i))+')';c.lineWidth=5;c.beginPath();c.moveTo(h[0]+18+i*17,h[1]-14);c.bezierCurveTo(h[0]+6+i*17,h[1]-34,h[0]+30+i*17,h[1]-44,h[0]+18+i*17,h[1]-66);c.stroke()}
    var p=(t*.34)%1,inP=SA.slice().reverse(),join=W([0,150]),a=inP.concat([join]),back=[join].concat(MA.slice(1));
    if(p<.5)N7.sig(c,N7.at(a,p*2),10);else{N7.sig(c,N7.at(back,(p-.5)*2),10);if(s>=4)N7.sig(c,N7.at([join,W([0,50])],(p-.5)*2),10)}
    ring(c,join[0],join[1],34,34,t);
    E.pill(c,'뜨거운 것에 닿음',820,110,'#ff9d8f',40);E.pill(c,'척수가 곧바로 명령',820,240,'#ffd60a',42);T(c,'→ 손을 떼요',820,330,'#fff',40);
    if(s>=4){E.pill(c,'자극은 뇌에도 전달',820,450,'#a9dcff',42);T(c,'→ 뜨겁다고 느껴요',820,540,'#fff',40)}
  }
});
/* 개념: 다시 떠올리기 (이름표는 빈칸을 연 뒤에만) */
concept('sc-c5','#c5Cv',function(c,s,t,ok){
  var key=[null,'cer','dien','med',null][s]||null;
  N7.brainSec(c,430,300,1.22,{hi:key,t:t});
  if(key){var i=key==='cer'?3:key==='dien'?4:5,a=N7.anchor(430,300,1.22,key);E.pill(c,ok(i)?N7.PART[key].name:'?',900,100,'#ffd60a',56);N7.line(c,[[840,110],a],3,'rgba(255,255,255,.55)');E.dot(c,a[0],a[1],8,'#fff');
    if(key==='cer')T(c,'음악을 듣고',930,290,'#fff',40,'center',800,330),T(c,'옛일 기억 ♪',930,346,'#fff',40,'center',800,330);
    if(key==='dien')drop(c,900,280+(t*40)%60,1.6),T(c,'땀 → 체온 유지',900,440,'#fff',40,'center',800,400);
    if(key==='med')heart(c,900,290,1.7+.2*Math.max(0,Math.sin(t*9))),T(c,'심장박동',900,440,'#fff',40)}
  else if(s>=4){T(c,'균형? 동공?',900,240,'#ffd60a',52,'center',900,400);T(c,'빠른 반응?',900,320,'#ffd60a',52,'center',900,400)}
  else T(c,'어느 곳이 일했을까?',900,280,'#fff',44,'center',900,400);
});
/* 표지: 온몸의 신경을 지나는 신호 (이름표·답 없음) */
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,W,H,[[0,'#0a1020'],[1,'#17283a']]);c.fillRect(0,0,W,H);
  c.fillStyle=rg(c,1460,380,40,560,[[0,'rgba(124,196,255,.2)'],[1,'rgba(124,196,255,0)']]);c.fillRect(0,0,W,H);
  for(var i=0;i<40;i++){c.globalAlpha=.15+.2*Math.sin(t*1.3+i);E.dot(c,(i*211+t*8)%1920,70+(i*97)%620,3,'#cfe0ff')}c.globalAlpha=1;
  var X=1460,Y=36,K=.96;N7.body(c,X,Y,K,{cns:1,pns:1});
  [N7.ARM,N7.LEG].forEach(function(P,i){[-1,1].forEach(function(d){var Q=onBody(N7.mir(P,d),X,Y,K);run(c,(i+(d>0?1:0))%2?Q:Q.slice().reverse(),t,.3,i*.37+(d>0?.5:0))})});
  run(c,onBody([[0,330],[0,56]],X,Y,K),t,.35,.2);
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#1d2f45'],[1,'#0b121c']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);N7.body(c,248,8,.39,{});[-1,1].forEach(function(d){N7.sig(c,N7.at(onBody(N7.mir(N7.ARM,d),248,8,.39),(t*.4+(d>0?.5:0))%1),6)})},
  function(c,w,h,t){endBg(c,w,h);var K=['cer','cbl','dien','mid','med'];N7.brainSec(c,250,140,.55,{hi:K[Math.floor(t/1.6)%5],t:t})},
  function(c,w,h,t){endBg(c,w,h);N7.body(c,248,8,.39,{pns:.4});var P=onBody([[0,330],[0,56]],248,8,.39);N7.sig(c,N7.at(P,(t*.4)%1),7);N7.sig(c,N7.at(P,1-(t*.4)%1),7)}
];
}catch(e){console.error(e)}
runScenes();
