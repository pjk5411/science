/* 생물의 구성과 다양성 8차시 「생물다양성 보전 방법」 · 장면 그림과 실험 연결
   실험: lf8-core.js 의 LF8.createSave · LF8.createLevel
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
bindLab('sc-save','#saveCv','#saveLog','#saveRe',function(){return LF8.createSave()});
bindLab('sc-level','#levelCv','#levelLog','#levelRe',function(){return LF8.createLevel()});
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
var G=LF7.org, DEPS=[LF5.animal, LF6.org];   /* 5·6·7차시 생물 그림을 빌려 씀 */
var SC=LF8.scene;
function panel(c,x,y,w,h){rr(c,x,y,w,h,22,'#f4efe4')}
function at(c,x,y,k,w,h,t,fixed){c.save();c.translate(x,y);SC(c,k,w,h,t,fixed);c.restore()}
function ring(c,x,y,w,h){c.strokeStyle='#ffd60a';c.lineWidth=8;c.beginPath();c.roundRect(x,y,w,h,18);c.stroke()}
/* ---------- 도입 ---------- */
concept1('sc-intro','#introCv',function(c,W,H,st,t){var s=Math.max(1,st),i;
  if(s===1){c.fillStyle='#8cc06a';c.fillRect(0,0,W,H);c.fillStyle='#6fb4d8';c.beginPath();c.ellipse(870,380,200,150,0,0,TAU);c.fill();G(c,'reed',880,400,2);G(c,'oak',130,170,1.5);G(c,'grass',300,620,1.8);
    for(i=0;i<4;i++){var u=(t*.08+i/4)%1;LF5.animal(c,'frog',120+u*640,480-u*90+40*Math.sin(i*2)-14*Math.abs(Math.sin(t*5+i)),.85)}tag(c,'물가로 가는 길',560,700,'#ffe27a',32);return}
  at(c,20,20,0,1080,720,t,false);if(s>=3){label(c,'?',560,150+8*Math.sin(t*2),'#ffd60a',150,'center',900)}});
/* ---------- 원인 ---------- */
concept1('sc-cause','#causeCv',function(c,W,H,st,t,ok){var s=Math.max(1,st);
  LF8.CAUSE.forEach(function(q,i){var x=20+(i%2)*550,y=20+Math.floor(i/2)*368,on=i===s-1,seen=i<s;c.save();c.globalAlpha=seen?(on?1:.45):.15;at(c,x,y,i,530,296,t,false);panel(c,x,y+300,530,52);label(c,seen&&i!==0&&i!==2?q.nm:seen?(i===0?(ok(1)?'서식지 파괴':'살 곳이 사라짐'):(ok(2)?'외래종 유입':'밖에서 온 생물')):'?',x+265,y+337,'#2a241b',28,'center',900);c.restore();if(on)ring(c,x,y,530,352)})});
/* ---------- 방법 ---------- */
concept1('sc-how','#howCv',function(c,W,H,st,t){var s=Math.max(1,st);
  [['개인',1],['사회',0],['국가',2],['국제',null]].forEach(function(q,i){var x=20+(i%2)*550,y=20+Math.floor(i/2)*368,on=i===s-1,seen=i<s;c.save();c.globalAlpha=seen?(on?1:.45):.15;
    if(q[1]!==null)at(c,x,y,q[1],530,296,t,true);
    else{rr(c,x,y,530,296,16,'#20406a');c.strokeStyle='rgba(160,210,255,.6)';c.lineWidth=3;c.beginPath();c.arc(x+265,y+148,120,0,TAU);c.stroke();[.35,.7].forEach(function(k){c.beginPath();c.ellipse(x+265,y+148,120*k,120,0,0,TAU);c.stroke()});[-55,0,55].forEach(function(d){c.beginPath();c.moveTo(x+265-Math.sqrt(14400-d*d),y+148+d);c.lineTo(x+265+Math.sqrt(14400-d*d),y+148+d);c.stroke()});for(var k=0;k<4;k++){var a=t*.4+k*1.5708;G(c,'sparrow',x+265+190*Math.cos(a),y+148+100*Math.sin(a),.62)}}
    panel(c,x,y+300,530,52);label(c,q[0],x+265,y+337,'#2a241b',28,'center',900);c.restore();if(on)ring(c,x,y,530,352)})});
/* ---------- 단원 정리 ---------- */
concept1('sc-unit','#unitCv',function(c,W,H,st,t){var s=Math.max(1,st);
  [['세포 → 개체'],['다섯 계'],['생태계평형'],['함께 보전']].forEach(function(q,i){var x=20+(i%2)*550,y=20+Math.floor(i/2)*368,on=i===s-1,seen=i<s;c.save();c.globalAlpha=seen?(on?1:.45):.15;panel(c,x,y,530,352);var cx0=x+265,cy=y+150;
    if(i===0){[0,1,2].forEach(function(k){var px=x+80+k*185;if(k===0){c.fillStyle='#cfe6f2';c.strokeStyle='#4a7f9a';c.lineWidth=5;c.beginPath();c.ellipse(px,cy,52,44,0,0,TAU);c.fill();c.stroke();c.fillStyle='#6c5a9e';c.beginPath();c.arc(px-6,cy,17,0,TAU);c.fill()}else if(k===1){for(var m=0;m<6;m++){c.fillStyle='#f4c9c0';c.strokeStyle='#a85a52';c.lineWidth=3;c.beginPath();c.roundRect(px-50+(m%3)*34,cy-38+Math.floor(m/3)*40,32,36,8);c.fill();c.stroke()}}else LF5.animal(c,'jindo',px,cy,.8);if(k<2)arrow(c,px+68,cy,px+112,cy,'#b98600',7)})}
    if(i===1){['lacto','paramecium','shiitake','fern','frog'].forEach(function(k,j){LF6.org(c,k,x+62+j*102,cy+(j%2?30:-30),.55)})}
    if(i===2){var w=LF7.WEBS[1];c.save();c.translate(x+60,y+6);c.scale(.37,.42);LF7.drawWeb(c,w,null,{gone:[],less:[],more:[]},0);c.restore()}
    if(i===3){[['pine',-160],['bee',0],['reed',160]].forEach(function(p){G(c,p[0],cx0+p[1],cy+6*Math.sin(t*2+p[1]),1)})}
    label(c,q[0],cx0,y+330,'#2a241b',32,'center',900);c.restore();if(on)ring(c,x,y,530,352)})});
/* ---------- 표지 ---------- */
COVER=function(c,W,H,t){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#111f3a');g.addColorStop(.55,'#1d4650');g.addColorStop(1,'#1c3526');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.save();c.globalAlpha=Math.min(1,t*.8);at(c,960,110,0,860,586,t,false);c.restore();sparkles(c,W,600,t,24,'#bfe6ff',5)};
/* ---------- 정리 카드 ---------- */
END=[
 function(c,w,h,t){var k=Math.floor(t/1.6)%4;at(c,8,8,k,w-16,h-16,t,false);tag(c,LF8.CAUSE[k].nm,w/2,h-36,'#ffb4a8',22)},
 function(c,w,h,t){var k=Math.floor(t/1.6)%4;at(c,8,8,k,w-16,h-16,t,true);tag(c,LF8.CAUSE[k].fix,w/2,h-36,'#9ff0bb',22)},
 function(c,w,h,t){panel(c,8,8,w-16,h-16);var M=['frog','oak','bee','rabbit','reed'];M.forEach(function(k,j){var a=t*.5+j*1.2566;G(c,k,w/2+w*.3*Math.cos(a),h/2+h*.28*Math.sin(a),.55)})}
];
}catch(e){console.error(e)}
runScenes();
