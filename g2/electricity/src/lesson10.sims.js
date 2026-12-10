/* ============================================================
   전기 10차시 공통 도구 (4차시와 같은 규칙)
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
   전기 10차시 「전동기와 생활 속 활용」 · 장면 그림과 시뮬레이션 (motor10-core.js)
   ============================================================ */
var YEL='#FFD60A',CYN='#64D2FF',ORG='#FF8A4C',GRY='#9fb0c2',GRN='#30D158';
var K=EECoil8,M=EEMotor10;
function box10(c,x,y,w,h,r,f,s,lw){K.box(c,x,y,w,h,r,f,s,lw)}

/* ---------- 도입 : 한 번 움직이고 멈추는 코일 vs 계속 도는 날개 ---------- */
function blades(c,x,y,r,a,n){for(var i=0;i<n;i++){c.save();c.translate(x,y);c.rotate(a+i*6.2832/n);c.fillStyle='rgba(110,190,255,.92)';c.beginPath();c.moveTo(0,-12);c.bezierCurveTo(r*.3,-r*.5,r*.95,-r*.55,r*.9,-r*.1);c.bezierCurveTo(r*.84,r*.24,r*.34,r*.18,0,12);c.fill();c.restore()}K.disc(c,x,y,r*.2,'#33475c','#dfe8f2',3)}
try{
(function(){
  var cv=$('#stopCv');if(!cv)return;var W=1120,H=760,a=0;
  figLoop('sc-stop',cv,W,H,function(c,dt,t){
    var s=stepOf($('#sc-stop'));bgFig(c,W,H);a+=dt*4;
    var u=t%4,th=u<.6?0:.3*(1-Math.exp(-(u-.6)*3)*Math.cos((u-.6)*7));
    if(s<1){
      box10(c,246,70,70,18,6,'#33475c','#b9c8d8',2);EEForceLike(c,281,86,th,t);
      K.magnet(c,520,396,170,96,true);txt2(c,'한 번 움직이고 멈춤',330,640,ORG,30);
      blades(c,860,360,170,a,3);txt2(c,'쉬지 않고 회전',860,640,CYN,30);
      txt2(c,'?',680,200,YEL,90);
    }else{
      var ph0=s>=2?Math.PI+.5:2.2+.12*Math.sin(t*2);
      M.stators(c,560,380,194,200,150,1,false);M.rotor(c,560,380,170,ph0,1);
      txt2(c,'회전축을 단 코일을 자석 사이에 놓았어요',560,90,'#f5f5f7',30);
      if(s>=2){c.globalAlpha=.6+.4*Math.sin(t*4);txt2(c,'이 다음에는 어느 쪽으로 힘을 받을까?',560,680,YEL,32);c.globalAlpha=1}
    }
  });
  function EEForceLike(c,px,py,th,t){
    c.save();c.translate(px,py);c.rotate(th);
    K.line(c,[[-13,0],[-13,244]],'#c9733a',6);K.line(c,[[13,0],[13,244]],'#c9733a',6);
    [-14,-4,6,16].forEach(function(o){c.strokeStyle='#8a4d1f';c.lineWidth=9;c.beginPath();c.ellipse(o,310,22,72,0,0,6.2832);c.stroke();c.strokeStyle='#e39a52';c.lineWidth=5;c.stroke()});
    c.restore();
  }
})();
}catch(e){console.warn(e)}

/* ---------- 시뮬레이션 2개 (학생 태블릿과 같은 코어) ---------- */
function sim10(sceneId,cvId,make,logId,reBtn,key,after){
  try{
    var cv=$(cvId);if(!cv)return;var core=make(),log=$(logId);
    function reset(){core.reset();log.innerHTML='';if(after)after.paint(core)}
    bindDrag(cv,core.W,core.H,core);
    $(reBtn).addEventListener('click',reset);
    figLoop(sceneId,cv,core.W,core.H,function(c,dt){
      core.step(dt);core.draw(c);
      core.take().forEach(function(s){var d=document.createElement('div');d.style.cssText='padding:7px 12px;border-radius:12px;background:rgba(255,255,255,.08)';d.innerHTML=s;log.appendChild(d);log.scrollTop=log.scrollHeight});
    },{enter:reset});
    if(after){after.bind(core);after.paint(core)}
    window.__ee10=window.__ee10||{};window.__ee10[key]=core;
  }catch(e){console.warn(e)}
}
function tog(id,on,a,b){var e=$(id);if(!e)return;e.classList.toggle('ghost',!on);if(a)e.textContent=on?b:a}
sim10('sc-motor','#motorCv',M.createMotor,'#mtLog','#mtRe','motor',{
  paint:function(k){tog('#mtAuto',k.auto(),'정류자 연결','정류자 연결됨 ✓');tog('#mtStrong',k.strong(),'센 자석','센 자석 ✓')},
  bind:function(k){var me=this;
    $('#mtAuto').addEventListener('click',function(){k.auto(!k.auto());me.paint(k)});
    $('#mtStrong').addEventListener('click',function(){k.strong(!k.strong());me.paint(k)});
    $('#mtFlip').addEventListener('click',function(){k.flipMagnet()})}});
sim10('sc-spk','#spkCv',M.createSpeaker,'#spLog','#spRe','spk',{
  paint:function(k){tog('#spAc',k.ac(),'번갈아 흘리기','번갈아 흘리는 중 ✓');tog('#spFast',k.fast(),'빠르게','빠르게 ✓');tog('#spBig',k.big(),'전류 세게','전류 세게 ✓')},
  bind:function(k){var me=this;
    $('#spAc').addEventListener('click',function(){k.ac(!k.ac());me.paint(k)});
    $('#spFast').addEventListener('click',function(){k.fast(!k.fast());me.paint(k)});
    $('#spBig').addEventListener('click',function(){k.big(!k.big());me.paint(k)});
    $('#spkCv').addEventListener('pointerdown',function(){me.paint(k)})}});

/* ---------- 개념 : 전동기가 도는 네 순간 (시계 반대 방향) ---------- */
try{
(function(){
  var cv=$('#howCv');if(!cv)return;var W=1120,H=760;
  figLoop('sc-how',cv,W,H,function(c,dt,t){
    var s=stepOf($('#sc-how'));bgFig(c,W,H);
    var CX=560,CY=380,phi,dir=1,note,col='#f5f5f7';
    if(s<=1){phi=-2.2;note=s?'N극은 자석의 S극에 끌리고, N극에는 밀려요':'전류를 흘리면…';if(!s)dir=0}
    else if(s===2){var u=(t%3.4)/3.4;phi=-2.2+2.2*sm(u/.8);note='코일의 N극이 자석의 S극 쪽으로 돌아가요'}
    else if(s===3){var v=(t%3)/3;phi=0;dir=v<.45?1:-1;note=v<.45?'나란해지는 순간!':'전류의 방향이 바뀌었어요';col=YEL}
    else{phi=(t*1.1)%6.2832;dir=Math.sin(phi)>=0?-1:1;note='반 바퀴마다 방향이 바뀌며 계속 돌아요';col=GRN}
    M.stators(c,CX,CY,194,200,150,1,false);
    c.setLineDash([8,10]);c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=2;c.beginPath();c.arc(CX,CY,176,0,6.2832);c.stroke();c.setLineDash([]);
    M.rotor(c,CX,CY,170,phi,dir);
    if(s>=4)M.commutator(c,CX,CY,phi,1);
    if(s>=1&&s!==3){c.strokeStyle=GRN;c.lineWidth=8;c.lineCap='round';c.beginPath();c.arc(CX,CY,214,-2.15,-.95,false);c.stroke();K.head(c,CX+214*Math.cos(-2.15),CY+214*Math.sin(-2.15),-2.15-Math.PI/2,22,GRN);txt2(c,'도는 방향',CX,CY-236,GRN,24)}
    txt2(c,note,CX,690,col,32);
  });
})();
}catch(e){console.warn(e)}

/* ---------- 생활 속 활용 : 선풍기 · 세탁기 · 드론 날개 · 자전거 바퀴 · 스피커 ---------- */
try{
(function(){
  var cv=$('#useCv');if(!cv)return;var W=1120,H=760;
  function fan(c,x,y,a){K.line(c,[[x,y],[x,y+120]],'#8fa3b8',16);box10(c,x-60,y+116,120,22,10,'#5d6f82');K.disc(c,x,y,96,'rgba(255,255,255,.04)','#8fa3b8',4);blades(c,x,y,86,a,3)}
  function washer(c,x,y,a){box10(c,x-100,y-110,200,236,18,'#dfe6ee','#8fa3b8',3);box10(c,x-84,y-96,110,22,8,'#33475c');K.disc(c,x+66,y-85,11,'#64D2FF');K.disc(c,x,y+24,74,'#1d2c3d','#8fa3b8',8);for(var i=0;i<5;i++){var q=a*.8+i*1.2566;K.disc(c,x+40*Math.cos(q),y+24+40*Math.sin(q),19,['#FF8A4C','#64D2FF','#30D158','#FFD60A','#e86bb0'][i])}}
  function drone(c,x,y,a){K.line(c,[[x-100,y],[x+100,y]],'#8fa3b8',14);box10(c,x-46,y-6,92,48,22,'#dfe6ee','#8fa3b8',3);[-100,100].forEach(function(d){box10(c,x+d-14,y-26,28,34,7,'#3c4f63','#cfd8e2',2);c.save();c.translate(x+d,y-32);c.scale(1,.24);c.fillStyle='rgba(150,215,255,.18)';c.beginPath();c.arc(0,0,76,0,6.2832);c.fill();c.rotate(a*3);K.line(c,[[-74,0],[74,0]],'#e8f4ff',12);c.restore()})}
  function bike(c,x,y,a){K.disc(c,x,y,96,null,'#cfd8e2',14);for(var i=0;i<8;i++){var q=a+i*.7854;K.line(c,[[x,y],[x+90*Math.cos(q),y+90*Math.sin(q)]],'#8fa3b8',3)}K.disc(c,x,y,36,'#33475c',YEL,4);txt2(c,'전동기',x,y+7,'#fff',19)}
  function spk(c,x,y,t){var d=Math.sin(t*9)*5;box10(c,x-90,y-110,180,232,22,'#26384a','#8fa3b8',3);K.disc(c,x,y+30,66,'#10151c','#cfd8e2',5);K.disc(c,x,y+30,42+d,'#56606c');K.disc(c,x,y+30,18+d*.5,'#a9b6c4');K.disc(c,x,y-62,24,'#10151c','#cfd8e2',4);for(var i=0;i<3;i++){var u=(t*.9+i/3)%1;c.strokeStyle='rgba(120,230,150,'+(1-u)*.9+')';c.lineWidth=5;c.beginPath();c.arc(x+92,y+20,14+u*54,-.8,.8);c.stroke()}}
  figLoop('sc-uses',cv,W,H,function(c,dt,t){
    var s=stepOf($('#sc-uses'));bgFig(c,W,H);var a=t*3.4;
    var items=[[200,200,'선풍기',function(x,y){fan(c,x,y,a)}],[560,200,'세탁기',function(x,y){washer(c,x,y,a)}],[920,200,'드론',function(x,y){drone(c,x,y+10,a)}],[290,560,'전기 자전거 바퀴',function(x,y){bike(c,x,y,a)}],[800,560,'스피커',function(x,y){spk(c,x,y,t)}]];
    items.forEach(function(it,i){var rot=i<4,hi=(rot&&s>=1)||(!rot&&s>=2),col=rot?CYN:GRN;
      if(hi)box10(c,it[0]-150,it[1]-150,300,330,24,rot?'rgba(100,210,255,.08)':'rgba(48,209,88,.1)',col,3);
      it[3](it[0],it[1]);txt2(c,it[2],it[0],it[1]+165,hi?col:'#E6EDF5',27)});
  });
})();
}catch(e){console.warn(e)}

/* ---------- 확인 문제 그림 : 코일 N극이 자석 S극을 마주 보는 순간 ---------- */
try{
(function(){
  var sv=$('#whenSv');if(!sv)return;var h='';
  function mag(x){return '<rect x="'+x+'" y="95" width="100" height="110" fill="#2F7BEA"/><rect x="'+(x+100)+'" y="95" width="100" height="110" fill="#E8432E"/><rect x="'+x+'" y="95" width="200" height="110" rx="6" fill="none" stroke="#fff" stroke-width="3"/><g font-size="40" fill="#fff"><text x="'+(x+50)+'" y="165">S</text><text x="'+(x+150)+'" y="165">N</text></g>'}
  h+='<g font-family="Pretendard Variable, system-ui" font-weight="700" text-anchor="middle">';
  h+='<rect x="40" y="95" width="100" height="110" fill="#2F7BEA"/><rect x="140" y="95" width="100" height="110" fill="#E8432E"/><rect x="40" y="95" width="200" height="110" rx="6" fill="none" stroke="#fff" stroke-width="3"/><g font-size="40" fill="#fff"><text x="90" y="165">S</text><text x="190" y="165">N</text></g>';
  h+=mag(660);
  h+='<rect x="270" y="112" width="360" height="76" rx="16" fill="#33475c" stroke="#b9c8d8" stroke-width="2"/>';
  for(var i=-5;i<=5;i++)h+='<path d="M'+(450+i*19-7)+' 100 L'+(450+i*19+7)+' 200" stroke="'+(i%2?'#e39a52':'#c9733a')+'" stroke-width="11" stroke-linecap="round"/>';
  h+='<circle cx="296" cy="150" r="27" fill="#2F7BEA" stroke="#fff" stroke-width="3"/><circle cx="604" cy="150" r="27" fill="#E8432E" stroke="#fff" stroke-width="3"/><circle cx="450" cy="150" r="13" fill="#dfe8f2"/>';
  h+='<g font-size="30" fill="#fff"><text x="296" y="161">S</text><text x="604" y="161">N</text></g>';
  h+='<g font-size="25" fill="#f5f5f7"><text x="450" y="252">돌던 코일</text><text x="140" y="252">고정된 자석</text><text x="760" y="252">고정된 자석</text></g></g>';
  sv.innerHTML=h;
})();
}catch(e){console.warn(e)}

/* ---------- 표지 : 돌아가는 바퀴와 날개 (원리는 보여 주지 않음) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#071220');g.addColorStop(1,'#122c40');c.fillStyle=g;c.fillRect(0,0,W,H);
  sparkles(c,W,H,t,30,'#8fd0ff',10);
  [[1480,380,230,1.6,'#64D2FF',6],[1180,560,120,-3,'#FFD60A',5],[1730,640,100,3.6,'#30D158',4]].forEach(function(w){
    var x=w[0],y=w[1],r=w[2],a=t*w[3];
    c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=r*.08;c.beginPath();c.arc(x,y,r*1.14,0,6.2832);c.stroke();
    for(var k=0;k<3;k++){c.strokeStyle=w[4];c.globalAlpha=.7-k*.2;c.lineWidth=r*.05;c.beginPath();c.arc(x,y,r*1.14,a*1.7+k*2.1,a*1.7+k*2.1+.9);c.stroke()}
    c.globalAlpha=1;
    for(var i=0;i<w[5];i++){c.save();c.translate(x,y);c.rotate(a+i*6.2832/w[5]);var gb=c.createLinearGradient(0,0,r,0);gb.addColorStop(0,w[4]);gb.addColorStop(1,'rgba(255,255,255,.25)');c.fillStyle=gb;c.beginPath();c.moveTo(0,-r*.06);c.bezierCurveTo(r*.3,-r*.38,r*.95,-r*.4,r*.96,-r*.06);c.bezierCurveTo(r*.9,r*.14,r*.34,r*.1,0,r*.06);c.fill();c.restore()}
    K.disc(c,x,y,r*.16,'#dfe8f2','#33475c',4);
  });
};

/* ---------- 정리 카드 안의 모션 (496×300) ---------- */
(function(){
  function bg0(c,W,H){c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H)}
  function motor(c,x,y,phi,s){M.stators(c,x,y,86,70,66,1,s);M.rotor(c,x,y,76,phi,Math.sin(phi)>=0?-1:1)}
  function A(c,W,H,t){bg0(c,W,H);motor(c,248,128,(t*1.4)%6.2832,false);txt2(c,'방향 바뀜 → 계속 회전',248,282,YEL,26)}
  function B(c,W,H,t){bg0(c,W,H);var big=Math.floor(t/2.5)%2;motor(c,248,128,(t*(big?4.2:1.4))%6.2832,big);txt2(c,big?'센 전류·센 자석 → 빠르게':'약할 때 → 느리게',248,282,big?YEL:'#E6EDF5',26)}
  function C10(c,W,H,t){bg0(c,W,H);blades(c,130,130,80,t*4,3);var d=Math.sin(t*9)*6;K.disc(c,360,130,76,'#10151c','#cfd8e2',5);K.disc(c,360,130,48+d,'#56606c');K.disc(c,360,130,20+d*.5,'#a9b6c4');
    txt2(c,'회전',130,250,CYN,28);txt2(c,'떨림',360,250,GRN,28)}
  END=[A,B,C10];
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
