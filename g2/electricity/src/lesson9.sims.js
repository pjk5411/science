/* ============================================================
   전기 9차시 공통 도구 (4차시와 같은 규칙)
   ============================================================ */
function hi2(cv,w,h){var d=Math.min(2,(window.devicePixelRatio||1))*1.25;cv.width=Math.round(w*d);cv.height=Math.round(h*d);cv.style.width=w+'px';cv.style.height=h+'px';var c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return c}
function cl(v,a,b){return v<a?a:v>b?b:v}
function sm(u){u=cl(u,0,1);return u*u*(3-2*u)}
function ph(t,a,b){return sm((t-a)/(b-a))}
function toCv(cv,e,W,H){var r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
function txt2(c,s,x,y,col,px,al,wt){c.fillStyle=col;c.font=(wt||700)+' '+px+'px Pretendard Variable, Pretendard, system-ui, sans-serif';c.textAlign=al||'center';c.textBaseline='alphabetic';c.fillText(s,x,y)}
function bgFig(c,W,H){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c1824');g.addColorStop(1,'#09111a');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.strokeStyle='rgba(255,255,255,.028)';c.lineWidth=1;
  for(var i=0;i<Math.ceil(H/96)+1;i++){c.beginPath();c.moveTo(0,70+i*96);c.lineTo(W,70+i*96);c.stroke()}
  for(var j=0;j<Math.ceil(W/96)+1;j++){c.beginPath();c.moveTo(40+j*96,0);c.lineTo(40+j*96,H);c.stroke()}
}
function stepOf(sc){var m=0;$$('[data-s].on',sc).forEach(function(e){m=Math.max(m,+e.dataset.s||0)});return m}
function figLoop(id,cv,W,H,draw,hooks){
  var c=hi2(cv,W,H),rf=0,run=false,lt=0,t0=0;
  function tick(ts){if(!run)return;if(!lt){lt=ts;t0=ts}var dt=Math.min(.05,(ts-lt)/1000);lt=ts;draw(c,dt,(ts-t0)/1000);rf=requestAnimationFrame(tick)}
  function go(){if(run)return;run=true;lt=0;rf=requestAnimationFrame(tick)}
  function stop(){run=false;cancelAnimationFrame(rf)}
  var o={enter:function(){if(hooks&&hooks.enter)hooks.enter();go()},leave:stop};
  if(hooks&&hooks.step)o.step=hooks.step;
  if(id)reg(id,o);
  return {c:c,go:go,stop:stop};
}
function arr2(c,x1,y1,x2,y2,col,w){
  w=w||6;var L=Math.hypot(x2-x1,y2-y1);if(L<3)return;
  var ux=(x2-x1)/L,uy=(y2-y1)/L,h=Math.min(L*.5,Math.max(11,w*2.4)),hw=h*.52,bx=x2-ux*h,by=y2-uy*h;
  c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(bx,by);c.stroke();
  c.fillStyle=col;c.beginPath();c.moveTo(x2,y2);c.lineTo(bx-uy*hw,by+ux*hw);c.lineTo(bx+uy*hw,by-ux*hw);c.fill();
}
function pill(c,s,x,y,col,px,fillc){
  c.font='700 '+px+'px Pretendard Variable, Pretendard, system-ui, sans-serif';var w=c.measureText(s).width+28,hh=px*1.6;
  c.beginPath();c.roundRect(x-w/2,y-hh*.72,w,hh,hh/2);c.fillStyle=fillc||'rgba(12,16,24,.86)';c.fill();
  c.strokeStyle=col;c.globalAlpha*=.7;c.lineWidth=2;c.stroke();c.globalAlpha/=.7;txt2(c,s,x,y,col,px);
}

function bindDrag(cv,W,H,core,hooks){
  var drag=false;cv.style.touchAction='none';
  cv.addEventListener('pointerdown',function(e){var p=toCv(cv,e,W,H);if(core.down(p.x,p.y)){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}if(hooks&&hooks.down)hooks.down()}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=toCv(cv,e,W,H);core.move(p.x,p.y)});
  function end(){if(!drag)return;drag=false;core.up();if(hooks&&hooks.up)hooks.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
}
function say(el,s){if(el&&el.innerHTML!==s)el.innerHTML=s}



/* ============================================================
   전기 9차시 「자기장 속 코일이 받는 힘」 · 장면 그림과 시뮬레이션
   약속: 코일의 극·힘 화살표는 눌러서 확인한 뒤에만 · 전류가 없으면 힘도 없음 (force9-core.js)
   ============================================================ */
var YEL='#FFD60A',CYN='#64D2FF',ORG='#FF8A4C',GRY='#9fb0c2';
var K=EECoil8,F=EEForce9;
function box8(c,x,y,w,h,r,f,s,lw){K.box(c,x,y,w,h,r,f,s,lw)}

/* ---------- 선풍기 ---------- */
function fanBlades(c,x,y,r,a){
  for(var i=0;i<3;i++){c.save();c.translate(x,y);c.rotate(a+i*2.0944);
    var g=c.createLinearGradient(0,-r,r*.5,0);g.addColorStop(0,'rgba(120,200,255,.95)');g.addColorStop(1,'rgba(60,130,210,.9)');c.fillStyle=g;
    c.beginPath();c.moveTo(0,-14);c.bezierCurveTo(r*.28,-r*.5,r*.95,-r*.62,r*.9,-r*.12);c.bezierCurveTo(r*.86,r*.26,r*.36,r*.2,0,14);c.closePath();c.fill();c.restore()}
}
try{
(function(){
  var cv=$('#fanCv');if(!cv)return;var W=1120,H=760,a=0;
  figLoop('sc-fan',cv,W,H,function(c,dt,t){
    var s=stepOf($('#sc-fan'));bgFig(c,W,H);a+=dt*4.5;
    /* 선풍기 */
    K.line(c,[[250,360],[250,640]],'#8fa3b8',26);box8(c,140,636,220,40,18,'#5d6f82','#dfe8f2',2);
    K.disc(c,250,310,200,'rgba(255,255,255,.03)','#8fa3b8',5);
    fanBlades(c,250,310,180,a);
    for(var i=0;i<16;i++){var q=i*.3927;K.line(c,[[250+46*Math.cos(q),310+46*Math.sin(q)],[250+198*Math.cos(q),310+198*Math.sin(q)]],'rgba(200,215,230,.28)',2)}
    K.disc(c,250,310,46,'#33475c','#dfe8f2',4);txt2(c,'선풍기',250,724,'#E6EDF5',28);
    if(s>=1){
      c.setLineDash([8,10]);K.line(c,[[290,286],[560,130]],'rgba(255,214,10,.6)',2);K.line(c,[[290,334],[560,520]],'rgba(255,214,10,.6)',2);c.setLineDash([]);
      K.disc(c,780,325,230,'#101d2b','#FFD60A',3);
      /* 전동기 속: 양쪽 자석 + 가운데 감은 코일 (아직 극과 힘은 표시하지 않음) */
      [[-1,'#7f8fa1'],[1,'#7f8fa1']].forEach(function(m){c.strokeStyle=m[1];c.lineWidth=52;c.lineCap='butt';c.beginPath();c.arc(780,325,160,m[0]>0?-.72:Math.PI-.72,m[0]>0?.72:Math.PI+.72);c.stroke()});
      txt2(c,'자석',620,334,'#fff',26);txt2(c,'자석',940,334,'#fff',26);
      c.save();c.translate(780,325);c.rotate(a*.35);
      box8(c,-84,-34,168,68,14,'#26384a','#b9c8d8',2);
      for(var k=0;k<9;k++)K.line(c,[[-68+k*17,-48],[-58+k*17,48]],k%2?'#e39a52':'#c9733a',9);
      c.restore();K.disc(c,780,325,15,'#dfe8f2','#33475c',3);
      pill(c,'전동기 속 : 자석 + 구리 코일',780,596,YEL,26);
    }
    if(s>=2){
      K.magnet(c,590,690,150,54,true);
      var u=(t%3)/3,x=u<.45?820-52*sm(u/.45):768;
      c.save();c.translate(x,690);c.strokeStyle='#cdd7e2';c.lineWidth=4;c.beginPath();c.roundRect(-4,-12,52,24,12);c.stroke();c.beginPath();c.roundRect(4,-6,34,12,6);c.stroke();c.restore();
      txt2(c,'쇠 클립 : 붙어요',800,741,'#E6EDF5',22);
      K.magnet(c,930,690,110,54,true);K.line(c,[[1012,668],[1040,690],[1012,712],[1070,712]],'#e39a52',7);
      txt2(c,'구리선 : 그대로',1020,741,'#FFB98A',22);
    }
    if(s>=3){c.globalAlpha=.6+.4*Math.sin(t*4);txt2(c,'?',780,262,YEL,74);c.globalAlpha=1}
  });
})();
}catch(e){console.warn(e)}

/* ---------- 시뮬레이션 2개 (학생 태블릿과 같은 코어) ---------- */
function sim9(sceneId,cvId,make,logId,reBtn,key,after){
  try{
    var cv=$(cvId);if(!cv)return;var core=make(),log=$(logId);
    function reset(){core.reset();log.innerHTML='';if(after)after.reset()}
    bindDrag(cv,core.W,core.H,core);
    $(reBtn).addEventListener('click',reset);
    figLoop(sceneId,cv,core.W,core.H,function(c,dt){
      core.step(dt);core.draw(c);
      core.take().forEach(function(s){var d=document.createElement('div');d.style.cssText='padding:7px 12px;border-radius:12px;background:rgba(255,255,255,.08)';d.innerHTML=s;log.appendChild(d);log.scrollTop=log.scrollHeight});
    },{enter:reset});
    if(after)after.bind(core);
    window.__ee9=window.__ee9||{};window.__ee9[key]=core;
  }catch(e){console.warn(e)}
}
sim9('sc-swing','#swingCv',F.createSwing,'#swLog','#swRe','swing',(function(){
  var core=null,po=$('#swPole');
  function paint(){po.textContent=core.pole()?'코일의 극 숨기기':'코일의 극 보기'}
  return {bind:function(k){core=k;$('#swFlip').addEventListener('click',function(){core.flip()});po.addEventListener('click',function(){core.pole(!core.pole());paint()})},reset:function(){if(core)paint()}};
})());
sim9('sc-pole','#pole9Cv',F.createPole,'#p9Log','#p9Re','pole');

/* ---------- 개념 정리 그림 : 밀림 · 끌림 ---------- */
try{
(function(){
  var cv=$('#ruleCv');if(!cv)return;var W=1120,H=760;
  figLoop('sc-rule',cv,W,H,function(c,dt,t){
    var s=stepOf($('#sc-rule'));bgFig(c,W,H);
    var strong=s>=4&&(t%4)>2,amp=strong?.34:.17;
    [[0,1,'N'],[1,-1,'N']].forEach(function(r){
      var y0=r[0]*370+34,dir=r[1],sign=F.forceSign(dir,'N');
      if(s>=3&&r[0]===0){}
      var th=s>=1?sign*amp*(.9+.1*Math.sin(t*3)):0;
      box8(c,350,y0-14,60,16,5,'#33475c','#b9c8d8',2);
      c.setLineDash([6,9]);K.line(c,[[380,y0],[380,y0+292]],'rgba(255,255,255,.25)',2);c.setLineDash([]);
      F.swingCoil(c,380,y0,220,th,66,dir,t,s>=2);
      F.faceMagnet(c,640,y0+220,220,90,'N');
      txt2(c,'앞쪽 전류 '+(dir>0?'아래 ↓':'위 ↑'),150,y0+60,YEL,26);
      if(s>=1){var cx=380+220*Math.sin(th);F.arrow(c,cx+sign*24,y0+120,cx+sign*(strong?190:120),y0+120,sign>0?CYN:ORG,11)}
      if(s>=2)txt2(c,sign>0?'다른 극 : 끌어당겨요':'같은 극 : 밀어내요',900,y0+150,sign>0?CYN:ORG,27);
    });
    c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=2;c.beginPath();c.moveTo(40,380);c.lineTo(1080,380);c.stroke();
    if(s>=3)pill(c,'위와 아래는 전류의 방향만 달라요',900,380,YEL,24);
    if(s>=4)pill(c,strong?'센 전류 : 크게 움직여요':'약한 전류 : 조금 움직여요',900,60,strong?YEL:GRY,25);
  });
})();
}catch(e){console.warn(e)}

/* ---------- 확인 문제 그림 : 앞쪽 전류 위 → 코일 오른쪽 면 S, 자석 N → 끌림 ---------- */
try{
(function(){
  var sv=$('#moveSv');if(!sv)return;var h='';
  h+='<rect x="250" y="8" width="80" height="18" rx="6" fill="#33475c" stroke="#b9c8d8" stroke-width="2"/>';
  h+='<path d="M276 26 V86 M304 26 V86" stroke="#c9733a" stroke-width="6" stroke-linecap="round" fill="none"/>';
  [-15,-5,5,15].forEach(function(o){h+='<path d="M'+(290+o)+' 84 A24 80 0 0 0 '+(290+o)+' 244" fill="none" stroke="rgba(150,96,52,.65)" stroke-width="7"/>'});
  [-15,-5,5,15].forEach(function(o){var d='M'+(290+o)+' 84 A24 80 0 0 1 '+(290+o)+' 244';h+='<path d="'+d+'" fill="none" stroke="#8a4d1f" stroke-width="9"/><path d="'+d+'" fill="none" stroke="#e39a52" stroke-width="5"/>'});
  [-15,15].forEach(function(o){h+='<path d="M0 -15 L12 11 L-12 11 Z" fill="#FFD60A" transform="translate('+(290+o+24)+' 164)"/>'});
  h+='<rect x="500" y="119" width="110" height="90" fill="#E8432E"/><rect x="610" y="119" width="110" height="90" fill="#2F7BEA"/><rect x="500" y="119" width="220" height="90" rx="6" fill="none" stroke="#fff" stroke-width="3"/>';
  h+='<g font-family="Pretendard Variable, system-ui" font-weight="700" fill="#fff" text-anchor="middle"><text x="555" y="178" font-size="42">N</text><text x="665" y="178" font-size="42">S</text></g>';
  h+='<g font-family="Pretendard Variable, system-ui" font-weight="700" font-size="25" text-anchor="middle"><text x="130" y="172" fill="#f5f5f7">매달린 코일</text><text x="290" y="284" fill="#FFD60A">앞쪽 전류 : 위로 ↑</text><text x="610" y="248" fill="#f5f5f7">자석</text></g>';
  sv.innerHTML=h;
})();
}catch(e){console.warn(e)}

/* ---------- 표지 : 날개 네 개가 도는 드론 ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#071220');g.addColorStop(1,'#10283f');c.fillStyle=g;c.fillRect(0,0,W,H);
  sparkles(c,W,H,t,30,'#8fd0ff',8);
  var cx=1420+Math.sin(t*.7)*60,cy=420+Math.sin(t*1.6)*22,tilt=Math.sin(t*.7+1.2)*.05;
  c.save();c.translate(cx,cy);c.rotate(tilt);
  K.line(c,[[-330,-30],[-90,20]],'#8fa3b8',24);K.line(c,[[330,-30],[90,20]],'#8fa3b8',24);K.line(c,[[-210,-95],[-70,0]],'#5d6f82',18);K.line(c,[[210,-95],[70,0]],'#5d6f82',18);
  [[-210,-130,.72],[210,-130,.72],[-330,-72,1],[330,-72,1]].forEach(function(p,i){
    var s=p[2];box8(c,p[0]-30*s,p[1],60*s,58*s,14,'#3c4f63','#cfd8e2',3);
    c.save();c.translate(p[0],p[1]-12*s);c.scale(1,.2);
    c.fillStyle='rgba(150,215,255,.14)';c.beginPath();c.arc(0,0,150*s,0,6.2832);c.fill();
    for(var k=0;k<2;k++){c.save();c.rotate(t*17*(i%2?1:-1)+k*3.1416+i);var gb=c.createLinearGradient(0,0,150*s,0);gb.addColorStop(0,'rgba(220,240,255,.95)');gb.addColorStop(1,'rgba(120,200,255,.45)');c.fillStyle=gb;c.beginPath();c.moveTo(0,-12);c.quadraticCurveTo(90*s,-34,150*s,-6);c.quadraticCurveTo(80*s,18,0,12);c.fill();c.restore()}
    c.restore();K.disc(c,p[0],p[1]-12*s,9*s,'#dfe8f2')});
  var gr=c.createLinearGradient(0,-30,0,90);gr.addColorStop(0,'#f2f6fa');gr.addColorStop(1,'#8fa3b8');
  c.fillStyle=gr;c.beginPath();c.moveTo(-130,30);c.bezierCurveTo(-120,-46,120,-46,130,30);c.bezierCurveTo(110,84,-110,84,-130,30);c.fill();
  K.disc(c,0,66,32,'#22364a','#cfd8e2',4);K.disc(c,0,66,14,'#64D2FF');
  c.restore();
};

/* ---------- 정리 카드 안의 모션 (496×300) ---------- */
(function(){
  function bg0(c,W,H){c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H)}
  function rig(c,x,dir,face,th,t){
    box8(c,x-22,6,44,12,4,'#33475c');F.swingCoil(c,x,18,140,th,44,dir,t,false);
    F.faceMagnet(c,x+120,158,130,62,face);
  }
  function A(c,W,H,t){bg0(c,W,H);var on=(t%4)>1.6,th=on?-.24:0;
    rig(c,190,on?1:0,'N',th,t);if(on)F.arrow(c,150,70,70,70,ORG,10);
    txt2(c,on?'전류 흐름 → 힘을 받아요':'전류 없음 → 가만히',248,282,on?YEL:'#E6EDF5',26)}
  function B(c,W,H,t){bg0(c,W,H);var k=Math.floor(t/2)%2,dir=k?-1:1,sg=F.forceSign(dir,'N');
    rig(c,190,dir,'N',sg*.24,t);F.arrow(c,190+sg*20,70,190+sg*110,70,sg>0?CYN:ORG,10);
    txt2(c,'앞쪽 전류 '+(dir>0?'아래 ↓ → 밀려요':'위 ↑ → 끌려요'),248,282,sg>0?CYN:ORG,26)}
  function C9(c,W,H,t){bg0(c,W,H);var big=Math.floor(t/2)%2;
    rig(c,190,1,'N',big?-.4:-.14,t);F.arrow(c,150,70,big?40:100,70,ORG,big?14:8);
    txt2(c,big?'센 전류 → 큰 힘':'약한 전류 → 작은 힘',248,282,big?YEL:'#E6EDF5',26)}
  END=[A,B,C9];
})();
/* ---------- 정리 카드: 누를 때마다 하나씩 순서대로 열기 ---------- */
(function(){
  var box=$('#endCards');if(!box)return;
  var cards=$$('.ec',box),shown=0;
  var st=document.createElement('style');
  st.textContent='#sc-end .ec.lock{opacity:.42}#sc-end .ec.nxt{opacity:1;animation:ecPulse 1.6s ease-in-out infinite}'+
    '@keyframes ecPulse{0%,100%{box-shadow:inset 0 0 0 2px rgba(255,214,10,.15)}50%{box-shadow:inset 0 0 0 3px rgba(255,214,10,.75)}}'+
    '#sc-end .ec{transition:opacity .4s,background .3s,box-shadow .4s}';
  document.head.appendChild(st);
  function paint(){
    cards.forEach(function(cd,i){
      var on=i<shown;
      if(on&&!cd.classList.contains('on')){cd.classList.add('on');var cv=cd.querySelector('canvas.endc');if(cv)cv.__t0=0}
      if(!on&&cd.classList.contains('on'))cd.classList.remove('on');
      cd.classList.toggle('nxt',i===shown);cd.classList.toggle('lock',i>shown);
    });
    var h=$('#endHint');if(h)h.textContent=shown>=cards.length?'세 장 모두 열었어요':'카드를 누르면 순서대로 열려요 ('+shown+' / '+cards.length+')';
  }
  box.addEventListener('click',function(e){if(!e.target.closest('.ec'))return;if(shown<cards.length){shown++;paint()}});
  window.END_ENTER=function(){shown=0;paint()};
  paint();
})();

runScenes();
