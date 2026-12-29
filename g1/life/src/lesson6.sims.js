/* 생물의 구성과 다양성 6차시 「생물의 5계」 · 장면 그림과 실험 연결
   실험: lf6-core.js 의 LF6.createGate · LF6.createBox (동물 그림은 LF5.animal)
   표지·도입에는 계 이름을 쓰지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 줄인 만큼 그림 속 글자(30px 이하)는 ×1.2 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.14):n)+'px'}))}});
  function take(){core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:26px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight})}
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);take();rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);e.preventDefault();if(core.down(p[0],p[1])){drag=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}}core.draw(c)});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $(reId).addEventListener('click',function(){core.reset();core.draw(c);if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  core.draw(c);
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-gate','#gateCv','#gateLog','#gateRe',function(){return LF6.createGate()});
bindLab('sc-box','#boxCv','#boxLog','#boxRe',function(){return LF6.createBox()});
}catch(e){console.error(e)}

try{
var TAU=6.28318;
function concept1(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return true};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=BK(scId,s),same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function card(c,x,y,w,h,on){rr(c,x-w/2,y-h/2,w,h,18,'#f4efe4');if(on){c.strokeStyle='#ffd60a';c.lineWidth=7;c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,18);c.stroke()}}
var A=LF5.animal, G=LF6.org, KD=LF6.KD;
/* ---------- 말미잘 ---------- */
function anemone(c,x,y,k,t){c.save();c.translate(x,y);c.scale(k,k);var i;
  c.fillStyle='#7c7466';c.beginPath();c.ellipse(0,92,110,26,0,0,TAU);c.fill();
  function arm(i,col){var a=-Math.PI+Math.PI*(i+.5)/15,sw=Math.sin(t*1.4+i)*10,L=86+((i*37)%5)*8;c.strokeStyle=col;c.lineCap='round';c.lineWidth=15;c.beginPath();c.moveTo(Math.cos(a)*30,-6);c.quadraticCurveTo(Math.cos(a)*L*.7+sw,-20+Math.sin(a)*L*.5,Math.cos(a)*L+sw*1.6,-6+Math.sin(a)*L);c.stroke();c.fillStyle='#ffd9e4';c.beginPath();c.arc(Math.cos(a)*L+sw*1.6,-6+Math.sin(a)*L,7,0,TAU);c.fill()}
  for(i=0;i<15;i+=2)arm(i,'#d8608c');
  var p=new Path2D('M-52 90 C-42 60 -46 26 -54 2 C-30 -18 30 -18 54 2 C46 26 42 60 52 90 C20 102 -20 102 -52 90Z');c.fillStyle='#c4486e';c.fill(p);c.strokeStyle='#7e2541';c.lineWidth=3;c.stroke(p);
  for(i=1;i<15;i+=2)arm(i,'#ee84ab');
  c.fillStyle='#7e2541';c.beginPath();c.ellipse(0,-4,20,8,0,0,TAU);c.fill();c.restore()}
function panel(c,x,y,w,h){rr(c,x,y,w,h,22,'#f4efe4')}
concept1('sc-intro','#introCv',function(c,W,H,st,t){var s=Math.max(1,st);
  panel(c,60,110,480,470);anemone(c,300,360,1.5,t);tag(c,'말미잘',300,630,'#fff',34);
  if(s>=2){panel(c,580,110,480,470);G(c,'shiitake',820,345,2.6);tag(c,'버섯',820,630,'#fff',34)}
  if(s>=3){label(c,'식물?',560,70,'#ffd60a',52,'center',900);tag(c,'겉모습만으로 정해도 될까?',560,710,'#ffe27a',32)}});
/* ---------- 핵 ---------- */
concept1('sc-nucleus','#nucCv',function(c,W,H,st,t,ok){var s=Math.max(1,st);
  function cell(x,y,nuc){c.save();c.translate(x,y);c.fillStyle=nuc?'#cfe6f2':'#e2d6f7';c.strokeStyle=nuc?'#4a7f9a':'#6a4aa0';c.lineWidth=6;c.beginPath();if(nuc)c.ellipse(0,0,190,150,0,0,TAU);else c.roundRect(-200,-100,400,200,100);c.fill();c.stroke();
    var i;for(i=0;i<40;i++){var a=(i*2.4),r=20+((i*53)%100);c.fillStyle='rgba(80,90,130,.35)';c.beginPath();c.arc(Math.cos(a)*r*1.4*(nuc?1:1.2),Math.sin(a)*r*(nuc?1:.65),4,0,TAU);c.fill()}
    if(nuc){c.fillStyle='#6c5a9e';c.beginPath();c.arc(-20,-10,58,0,TAU);c.fill();c.strokeStyle='#3d2f68';c.lineWidth=5;c.stroke()}
    else{c.strokeStyle='#5a3d96';c.lineWidth=5;c.beginPath();c.moveTo(-70,0);c.bezierCurveTo(-60,-60,-10,30,10,-30);c.bezierCurveTo(30,-70,90,20,40,30);c.bezierCurveTo(0,40,30,-10,-20,20);c.bezierCurveTo(-60,50,-90,30,-70,0);c.stroke()}
    c.restore()}
  cell(290,310,false);cell(830,310,true);
  tag(c,'세균의 세포',290,100,'#fff',30);tag(c,'아메바의 세포',830,100,'#fff',30);
  if(s>=3)tag(c,'퍼져 있는 유전물질',290,462,'#d9c4ff',26);
  tag(c,s>=1&&ok(1)?'뚜렷한 핵 없음':'?',290,540,'#d9c4ff',34);
  if(s>=1&&ok(1))tag(c,'핵 있음',830,540,'#9fd3ff',34);else tag(c,'?',830,540,'#9fd3ff',34);
  if(s>=2){rr(c,60,590,460,140,18,'#43327a');label(c,'원핵생물계',290,642,'#fff',34,'center',900);['lacto','ecoli','cyano'].forEach(function(k,i){G(c,k,150+i*140,690,.5)})}
  if(s>=4){rr(c,600,590,460,140,18,'#1f4a5c');label(c,'원생·균·식물·동물계',830,642,'#fff',30,'center',900);['paramecium','shiitake','fern','frog'].forEach(function(k,i){G(c,k,690+i*94,692,.48)})}});
/* ---------- 다섯 무리 ---------- */
concept1('sc-five','#fiveCv',function(c,W,H,st,t,ok){var s=Math.max(1,st);
  var M=[['lacto','cyano'],['paramecium','kelp'],['shiitake','penic'],['pine','fern'],['jindo','frog']];
  KD.forEach(function(k,i){var x=16+i*220,on=i===s-1,seen=i<s,named=seen&&(i===1?ok(2):true);c.save();c.globalAlpha=on?1:seen?.55:.3;rr(c,x,60,208,640,18,'#18263a');rr(c,x,60,208,70,18,k.col);label(c,named?k.nm:'?',x+104,106,'#fff',28,'center',900);
    M[i].forEach(function(key,j){rr(c,x+12,160+j*262,184,236,14,'#f4efe4');G(c,key,x+104,262+j*262,key==='kelp'?.95:key==='jindo'||key==='frog'?.95:.9);label(c,LF6.SP[key].nm,x+104,378+j*262,'#2a241b',24,'center',900)});c.restore();
    if(on){c.strokeStyle='#ffd60a';c.lineWidth=7;c.beginPath();c.roundRect(x,60,208,640,18);c.stroke()}});
  tag(c,'나란한 다섯 무리',560,735,'#ffe27a',28)});
/* ---------- 헷갈리는 생물 ---------- */
concept1('sc-same','#sameCv',function(c,W,H,st,t){var s=Math.max(1,st);
  [['shiitake','버섯','균계',2],['kelp','미역','원생생물계',1],['cyano','남세균','원핵생물계',0],[null,'말미잘','동물계',4]].forEach(function(q,i){var x=40+(i%2)*540,y=24+Math.floor(i/2)*370,on=i===s-1,seen=i<s;c.save();c.globalAlpha=seen?(on?1:.55):.25;panel(c,x,y,500,340);if(q[0])G(c,q[0],x+170,y+170,1.55);else anemone(c,x+170,y+180,.95,t);label(c,q[1],x+390,y+140,'#2a241b',40,'center',900);if(seen){rr(c,x+306,y+180,168,62,14,KD[q[3]].col);label(c,q[2],x+390,y+221,'#fff',26,'center',900)}c.restore();if(on){c.strokeStyle='#ffd60a';c.lineWidth=8;c.beginPath();c.roundRect(x,y,500,340,22);c.stroke()}})});
/* ---------- 표지 ---------- */
COVER=function(c,W,H,t){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#111f3a');g.addColorStop(.55,'#1d4650');g.addColorStop(1,'#1c3526');c.fillStyle=g;c.fillRect(0,0,W,H);
  var P=[['lacto',1150,180,.95],['paramecium',1430,230,1.05],['shiitake',1720,190,1.1],['fern',1140,440,1.15],['amoeba',1700,440,1.1],['pine',1420,470,1.35],['frog',1180,650,1.15],['penic',1650,650,1.1],['jindo',920,620,1.15]];
  P.forEach(function(p,i){var u=Math.min(1,Math.max(0,(t-i*.3)*.9)),y=p[2]+6*Math.sin(t+i);c.save();c.globalAlpha=u;c.fillStyle='rgba(244,239,228,.93)';c.beginPath();c.ellipse(p[1],y,120*p[3],98*p[3],0,0,TAU);c.fill();G(c,p[0],p[1],y,p[3]*(.8+.2*u));c.restore()});sparkles(c,W,600,t,30,'#bfe6ff',5)};
/* ---------- 정리 카드 ---------- */
END=[
 function(c,w,h,t){rr(c,8,8,w-16,h-16,18,'#f4efe4');G(c,'lacto',w*.28,h*.45,.8);G(c,'amoeba',w*.72,h*.45,.8);tag(c,'핵 없음',w*.28,h-42,'#d9c4ff',22);tag(c,'핵 있음',w*.72,h-42,'#9fd3ff',22)},
 function(c,w,h,t){var k=Math.floor(t*1.2)%5,M=['lacto','paramecium','shiitake','fern','frog'];rr(c,8,8,w-16,h-16,18,'#f4efe4');G(c,M[k],w/2,h*.45,1.05);rr(c,w/2-120,h-72,240,48,12,KD[k].col);label(c,KD[k].nm,w/2,h-38,'#fff',26,'center',900)},
 function(c,w,h,t){rr(c,8,8,w-16,h-16,18,'#f4efe4');var k=Math.floor(t/1.4)%2;G(c,k?'fern':'shiitake',w/2,h*.45,1.15);tag(c,k?'광합성을 해요':'몸이 균사예요',w/2,h-42,'#ffe27a',24)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(0,function(c,w,h,t){var k=EndFx.k(t,2,2);if(k===0){EndFx.ring(c,0.274*w,0.453*h,0.139*w,t,'#8a5fd0')}if(k===1){EndFx.ring(c,0.707*w,0.443*h,0.046*w,t,'#e0007a')}});
