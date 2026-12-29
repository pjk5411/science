/* 생물의 구성과 다양성 2차시 「세포의 구조와 기능」 · 장면 그림과 실험 연결
   실험: lf2-core.js 의 LF2.createExplore · LF2.createPress · LF2.createJob / 도입의 현미경 그림은 lf1-core.js 의 LF1
   과학 약속: 표지·도입에는 핵 밖의 구조를 그리지 않는다. 공통 구조(핵·세포막·세포질·마이토콘드리아), 식물 세포(세포벽·엽록체).
   엽록체 없는 식물 세포(양파 표피), 핵 없는 세포(사람의 다 자란 적혈구)가 있음. 액포 등 다른 세포소기관·세포가 작은 까닭·세포설은 다루지 않음.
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
bindLab('sc-explore','#exploreCv','#exploreLog','#exploreRe',function(){return LF2.createExplore()});
bindLab('sc-press','#pressCv','#pressLog','#pressRe',function(){return LF2.createPress()});
bindLab('sc-job','#jobCv','#jobLog','#jobRe',function(){return LF2.createJob()});
}catch(e){console.error(e)}

try{
var TAU=6.28318;
function cl1(v,a,b){return Math.max(a,Math.min(b,v))}
function concept1(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return true};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=BK(scId,s),same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
/* 움직이지 않는 세포 그림은 한 번만 그려 두고 다시 씀 */
var CA1={};
function pic(key,w,h,fn){if(!CA1[key]){var e=document.createElement('canvas');e.width=w*1.6;e.height=h*1.6;var q=e.getContext('2d');q.scale(1.6,1.6);fn(q);CA1[key]=e}return CA1[key]}
function put(c,key,x,y,w,h,fn){c.drawImage(pic(key,w,h,fn),x,y,w,h)}
function ring(c,x,y,r,col){c.strokeStyle=col||'#3c4655';c.lineWidth=8;c.beginPath();c.arc(x,y,r+3,0,TAU);c.stroke()}
/* 이름표: 점에서 글자까지 선 */
function lead(c,x,y,tx,ty,s,col,lc){c.strokeStyle=lc||col;c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(tx,ty);c.stroke();dot(c,x,y,lc?8:6,lc||col);tag(c,s,tx,ty+8,col,26,'rgba(8,12,18,.95)')}

/* ---------- 도입: 지난 시간에 본 두 세포 ---------- */
concept1('sc-intro','#introCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  [[290,'cheek','입안 상피세포','#9fc4ff',0],[830,'onion','양파 표피세포','#ffb0ba',120]].forEach(function(p,i){
    if(i===1&&s<2)return;
    put(c,'i'+p[1],p[0]-232,138,464,464,function(q){LF1.field(q,232,232,232,p[1],1,p[4],0,i?316:300,0)});ring(c,p[0],370,232);label(c,p[2],p[0],90,p[3],34,'center',900)});
  if(s>=3)label(c,'?',s>=2?560:290,420+6*Math.sin(t*2),'#ffd60a',120,'center',900);
  if(s===4)tag(c,'핵 말고 또 무엇이 있을까?',W/2,700,'#ffd60a',34)});
/* ---------- 개념: 세포의 구조 ---------- */
concept1('sc-parts','#partsCv',function(c,W,H,st,t){
  var s=Math.max(1,st),A={x:290,y:380,r:210},P={x:610,y:160,w:440,h:440};
  label(c,'동물 세포',A.x,70,'#ffd0c8',34,'center',900);label(c,'식물 세포',P.x+P.w/2,70,'#d5ecb0',34,'center',900);
  put(c,'pa',0,0,W,H,function(q){LF2.animal(q,A.x,A.y,A.r,{});LF2.plant(q,P.x,P.y,P.w,P.h,{t:30})});
  var an=[A.x+LF2.AN[0]*A.r,A.y+LF2.AN[1]*A.r],pn=[P.x+LF2.PN[0]*P.w,P.y+LF2.PN[1]*P.h],am=[A.x+LF2.AM[0][0]*A.r,A.y+LF2.AM[0][1]*A.r],pm=[P.x+LF2.PM[0][0]*P.w,P.y+LF2.PM[0][1]*P.h];
  if(s===1){lead(c,an[0],an[1],A.x,660,'핵','#ffd60a');lead(c,pn[0],pn[1],P.x+120,660,'핵','#ffd60a')}
  if(s===2){lead(c,A.x-.9*A.r,A.y+.42*A.r,120,650,'세포막','#ffd60a');lead(c,A.x+20,A.y+40,400,680,'세포질','#ffd60a');lead(c,P.x+90,P.y+P.h-30,P.x+40,665,'세포막','#ffd60a');lead(c,P.x+P.w/2,P.y+P.h/2,P.x+300,680,'세포질','#ffd60a')}
  if(s===3){lead(c,am[0],am[1],450,130,'마이토콘드리아','#ffd60a');lead(c,pm[0],pm[1],P.x+P.w/2,680,'마이토콘드리아','#ffd60a')}
  if(s===4){var k=LF2.PC[1],p=[P.x+k[0]*P.w,P.y+k[1]*P.h];lead(c,p[0],p[1],P.x+120,118,'엽록체','#ffd60a');tag(c,'동물 세포에는 없어요',A.x,660,'#ff9f8a',30)}
  if(s===5){lead(c,P.x+P.w/2,P.y+10,P.x+P.w/2,118,'세포벽','#ffd60a');tag(c,'동물 세포에는 없어요',A.x,660,'#ff9f8a',30)}
});
/* ---------- 개념: 엽록체가 없는 식물 세포 ---------- */
concept1('sc-onion','#onionCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  label(c,'잎의 세포',290,80,'#d5ecb0',34,'center',900);put(c,'ol',60,120,460,460,function(q){LF2.plant(q,10,10,440,440,{t:30})});
  if(s>=2){label(c,'양파 표피세포',830,80,'#ffb0ba',34,'center',900);put(c,'oo',600,120,460,460,function(q){LF2.plant(q,10,10,440,440,{t:30,noChl:true})})}
  if(s===1)tag(c,'엽록체가 있어요',290,660,'#7cf29a',32);
  if(s===2)tag(c,'엽록체가 없어요',830,660,'#ffd60a',32);
  if(s===3){var p=.5+.5*Math.sin(t*3);[60,600].forEach(function(x){c.strokeStyle='rgba(255,214,10,'+(.4+.6*p)+')';c.lineWidth=7;c.beginPath();c.roundRect(x+4,124,452,452,56);c.stroke()});tag(c,ok(4)?'둘 다 세포벽이 있는 식물 세포':'노란 테두리는 무엇일까요?',W/2,660,'#ffd60a',34)}
});
/* ---------- 개념: 모양과 일 ---------- */
concept1('sc-shape','#shapeCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  [[14,'적혈구','#ffb4a8'],[206,'신경세포','#ffd60a'],[454,'상피세포','#7cf29a']].forEach(function(z){});
  var Z=[[14,'적혈구'],[262,'신경세포'],[510,'상피세포']];
  Z.forEach(function(z,i){var on=s>i;rr(c,14,z[0],W-28,236,18,'rgba(255,255,255,.06)');label(c,z[1],120,z[0]+128,on?'#fff':'#8d99aa',34,'center',900)});
  var y=132;
  if(s>=1){[0,1,2].forEach(function(i){var x=330+((t*60+i*260)%760);LF2.rbc(c,x,y,58)});c.strokeStyle='#d9776c';c.lineWidth=6;[-84,84].forEach(function(d){c.beginPath();c.moveTo(260,y+d);c.lineTo(1090,y+d);c.stroke()})}
  if(s>=2){LF2.neuron(c,380,380,34,600);var u=(t%2.4)/2.4;dot(c,380+600*u,380+Math.sin(u*6.28)*-5,11,'#fff27a')}
  if(s>=3){for(var i=0;i<8;i++)LF2.epi(c,270+i*102,556,102,140)}
});
/* ---------- 표지: 흐릿한 두 세포 (안의 구조·이름은 보이지 않음) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0a0f1c');g.addColorStop(1,'#18233a');c.fillStyle=g;c.fillRect(0,0,W,H);
  sparkles(c,W,H,t,50,'#9fd3ff',3);
  function glow(x,y,r){var q=c.createRadialGradient(x,y,10,x,y,r);q.addColorStop(0,'rgba(120,170,255,.28)');q.addColorStop(1,'rgba(120,170,255,0)');c.fillStyle=q;c.fillRect(x-r,y-r,2*r,2*r)}
  glow(1240,430,420);glow(1650,330,340);
  c.save();c.globalAlpha=.85;LF2.animal(c,1220+8*Math.sin(t*.6),450+10*Math.cos(t*.5),230,{plain:true});LF2.plant(c,1500+6*Math.cos(t*.5),120+8*Math.sin(t*.7),330,330,{plain:true});c.restore();
  [[1150,400],[1280,500],[1230,330],[1600,220],[1730,350],[1630,360]].forEach(function(p,i){var x=p[0]+14*Math.sin(t*.8+i),y=p[1]+12*Math.cos(t*.6+i*2),r=46+8*Math.sin(t+i);var q=c.createRadialGradient(x,y,2,x,y,r);q.addColorStop(0,'rgba(232,238,250,.55)');q.addColorStop(1,'rgba(232,238,250,0)');c.fillStyle=q;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()});
  label(c,'?',1330,730+6*Math.sin(t*1.5),'rgba(255,214,10,.9)',130,'center',900);
};
/* ---------- 정리 카드 ---------- */
END=[
 function(c,w,h,t){var k=Math.min(h*.84,w*.46);LF2.animal(c,w*.25,h*.5,k*.48,{});LF2.plant(c,w*.52,(h-k)/2,k,k,{});},
 function(c,w,h,t){var k=Math.min(h*.84,w*.46);LF2.plant(c,w*.25-k/2,(h-k)/2,k,k,{});LF2.plant(c,w*.75-k/2,(h-k)/2,k,k,{noChl:true})},
 function(c,w,h,t){var k=Math.min(h,w*.7);LF2.rbc(c,w*.13,h*.5,k*.16);LF2.neuron(c,w*.38,h*.5,k*.075,w*.2);var u=(t%2)/2;dot(c,w*.38+w*.2*u,h*.5,6,'#fff27a');for(var i=0;i<3;i++)LF2.epi(c,w*.69+i*w*.095,h*.5-w*.055,w*.095,w*.11)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(0,function(c,w,h,t){var k=EndFx.k(t,2,2);if(k===0){EndFx.ring(c,0.207*w,0.432*h,0.063*w,t);EndFx.ring(c,0.654*w,0.348*h,0.065*w,t)}if(k===1){EndFx.box(c,0.517*w,0.111*h,0.468*w,0.774*h,t)}});
EndFx.add(1,function(c,w,h,t){var k=EndFx.k(t,2,2);if(k===0){EndFx.ring(c,0.154*w,0.348*h,0.065*w,t);EndFx.ring(c,0.652*w,0.348*h,0.065*w,t)}if(k===1){EndFx.ring(c,0.084*w,0.223*h,0.038*w,t,'#ffffff');EndFx.ring(c,0.310*w,0.220*h,0.038*w,t,'#ffffff');EndFx.ring(c,0.432*w,0.422*h,0.038*w,t,'#ffffff');EndFx.ring(c,0.158*w,0.777*h,0.038*w,t,'#ffffff')}});
