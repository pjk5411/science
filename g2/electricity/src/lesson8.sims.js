/* ============================================================
   전기 8차시 공통 도구 (4차시와 같은 규칙)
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
   전기 8차시 「전류가 흐르는 코일 주위의 자기장」 · 장면 그림과 시뮬레이션
   약속: 자기장은 계산값(coil8-core.js) · 자기력선은 그리지 않는다 · 결과와 극 표시는 조작한 뒤에만
   ============================================================ */
var YEL='#FFD60A',CYN='#64D2FF',ORG='#FF8A4C',GRY='#9fb0c2';
var K=EECoil8;
function box8(c,x,y,w,h,r,f,s,lw){K.box(c,x,y,w,h,r,f,s,lw)}

/* ---------- 오른손 : 코일 축(0,0) 기준, 네 손가락은 앞쪽에서 아래로, 엄지는 오른쪽
   (손등이 보이고 손가락이 아래를 향한 오른손은 엄지가 오른쪽) ---------- */
function rightHand(c){
  var skin=c.createLinearGradient(-130,-200,90,120);skin.addColorStop(0,'#f6c9a4');skin.addColorStop(.55,'#eab18a');skin.addColorStop(1,'#d8946f');
  var edge='#8f563c';
  c.lineJoin='round';c.lineCap='round';
  /* 팔 · 손등 · 엄지 (한 윤곽) */
  c.beginPath();
  c.moveTo(-104,-245);
  c.bezierCurveTo(-100,-205,-112,-178,-124,-150);
  c.bezierCurveTo(-138,-118,-132,-82,-122,-56);
  c.lineTo(76,-56);
  c.bezierCurveTo(82,-76,90,-86,106,-90);
  c.bezierCurveTo(132,-94,150,-84,178,-83);
  c.bezierCurveTo(206,-81,226,-92,228,-108);
  c.bezierCurveTo(229,-124,212,-134,188,-134);
  c.bezierCurveTo(160,-134,140,-136,118,-148);
  c.bezierCurveTo(94,-162,66,-172,42,-184);
  c.bezierCurveTo(22,-196,14,-216,12,-245);
  c.fillStyle=skin;c.fill();c.strokeStyle=edge;c.lineWidth=3.5;c.stroke();
  /* 엄지 마디 주름 · 손톱 */
  c.strokeStyle='rgba(143,86,60,.55)';c.lineWidth=2.5;
  c.beginPath();c.moveTo(150,-130);c.quadraticCurveTo(142,-110,150,-90);c.stroke();
  c.beginPath();c.moveTo(158,-128);c.quadraticCurveTo(152,-112,157,-96);c.stroke();
  c.save();c.translate(204,-111);c.rotate(.06);c.beginPath();c.ellipse(0,0,19,13,0,0,6.2832);c.fillStyle='#f8d9cb';c.fill();c.strokeStyle='rgba(143,86,60,.7)';c.lineWidth=2;c.stroke();
  c.beginPath();c.ellipse(-3,-4,9,3.5,0,0,6.2832);c.fillStyle='rgba(255,255,255,.55)';c.fill();c.restore();
  /* 손등의 힘줄 */
  c.strokeStyle='rgba(143,86,60,.28)';c.lineWidth=3;
  [[-92,-58],[-44,-58],[6,-58],[52,-58]].forEach(function(p,i){c.beginPath();c.moveTo(-62+i*18,-168);c.quadraticCurveTo(-76+i*34,-112,p[0],p[1]-14);c.stroke()});
  /* 네 손가락 : 새끼(왼쪽) → 검지(오른쪽) */
  [[-98,40,86],[-53,45,112],[-3,47,122],[48,46,108]].forEach(function(f){
    var x=f[0],w=f[1],e=f[2],h=w/2;
    c.beginPath();
    c.moveTo(x-h,-62);
    c.bezierCurveTo(x-h-3,-20,x-h+4,6,x-h+1,24);
    c.bezierCurveTo(x-h-1,52,x-h+4,e-30,x-h+6,e-16);
    c.bezierCurveTo(x-h+9,e+8,x+h-9,e+8,x+h-6,e-16);
    c.bezierCurveTo(x+h-4,e-30,x+h+1,52,x+h-1,24);
    c.bezierCurveTo(x+h-4,6,x+h+3,-20,x+h,-62);
    c.fillStyle=skin;c.fill();c.strokeStyle=edge;c.lineWidth=3.2;c.stroke();
    c.strokeStyle='rgba(143,86,60,.5)';c.lineWidth=2.4;
    c.beginPath();c.moveTo(x-h*.55,8);c.quadraticCurveTo(x,15,x+h*.55,8);c.stroke();
    c.beginPath();c.moveTo(x-h*.5,16);c.quadraticCurveTo(x,22,x+h*.5,16);c.stroke();
    c.beginPath();c.moveTo(x-h*.45,e-42);c.quadraticCurveTo(x,e-36,x+h*.45,e-42);c.stroke();
    c.beginPath();c.moveTo(x-h*.5,-50);c.quadraticCurveTo(x,-62,x+h*.5,-50);c.strokeStyle='rgba(143,86,60,.3)';c.stroke();
    c.beginPath();c.ellipse(x-h*.3,-18,h*.2,20,0,0,6.2832);c.fillStyle='rgba(255,236,220,.35)';c.fill();
  });
}

/* 8. 도입 · 떠 있는 액자 */
try{
(function(){
  var cv=$('#floatCv');if(!cv)return;var W=1120,H=760;
  figLoop('sc-float',cv,W,H,function(c,dt,t){
    var s=stepOf($('#sc-float'));bgFig(c,W,H);
    /* 받침판 */
    var gr=c.createLinearGradient(0,540,0,690);gr.addColorStop(0,'#8a5a34');gr.addColorStop(1,'#4e301b');
    box8(c,240,560,640,140,26,gr,'#c89667',3);
    c.beginPath();c.ellipse(560,560,300,42,0,0,6.2832);c.fillStyle='#9d6c42';c.fill();c.strokeStyle='#d3a577';c.lineWidth=3;c.stroke();
    if(s>=2){
      box8(c,300,588,520,92,16,'rgba(8,14,22,.88)','#64D2FF',3);
      [400,510,620,730].forEach(function(x){for(var k=0;k<4;k++){c.beginPath();c.ellipse(x,654-k*11,38,12,0,0,6.2832);c.strokeStyle=k%2?'#e39a52':'#b96f33';c.lineWidth=6;c.stroke()}});
      pill(c,'받침판 속 : 둥글게 감은 전선',560,730,CYN,24);
    }else txt2(c,'받침판',560,640,'#f1d7bd',28);
    /* 떠 있는 액자 : 천천히 돈다 */
    var y=290+Math.sin(t*1.3)*9,aw=.82+.18*Math.cos(t*.7),w=1;
    c.save();c.translate(560,y);c.scale(aw,1);
    box8(c,-170,-170,340,300,18,'#d9b26a','#fff0c8',5);box8(c,-142,-142,284,244,8,'#274d74');
    if(w>=0){
      c.fillStyle='#ffd76a';c.beginPath();c.arc(70,-80,34,0,6.2832);c.fill();
      c.fillStyle='#3f8f5a';c.beginPath();c.moveTo(-142,102);c.lineTo(-48,-44);c.lineTo(44,102);c.closePath();c.fill();
      c.fillStyle='#2f7048';c.beginPath();c.moveTo(-30,102);c.lineTo(62,-6);c.lineTo(142,102);c.closePath();c.fill();
    }else{box8(c,-120,-120,240,200,6,'#8a6a3c')}
    c.restore();
    box8(c,560-56*Math.max(.4,aw),y+130,112*Math.max(.4,aw),24,6,s>=1?'#E8432E':'#8f9bab','#fff',2);
    if(s>=1)pill(c,'작은 자석',760,y+148,'#FF8A7A',24);
    txt2(c,'아무것도 닿아 있지 않아요',200,300,'#E6EDF5',24);
    c.setLineDash([6,10]);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;c.beginPath();c.moveTo(430,y+166);c.lineTo(430,520);c.moveTo(690,y+166);c.lineTo(690,520);c.stroke();c.setLineDash([]);
  });
})();
}catch(e){console.warn(e)}

/* 8. 개념 · 자기력과 자기장 */
try{
(function(){
  var cv=$('#conCv');if(!cv)return;var W=1120,H=760;
  var PT=[[560,360],[560,660],[340,390],[780,390],[340,630],[780,630],[250,510],[870,510]];
  figLoop('sc-concept',cv,W,H,function(c,dt,t){
    var s=stepOf($('#sc-concept'));bgFig(c,W,H);
    if(s>=1){
      var k=Math.sin(t*2)*8;
      K.magnet(c,170+k,130,150,56,true);K.magnet(c,390-k,130,150,56,true);
      arr2(c,150+k,72,235+k,72,YEL,8);arr2(c,410-k,72,325-k,72,YEL,8);
      txt2(c,'다른 극 : 끌어당겨요',280,214,'#E6EDF5',27);
      K.magnet(c,730-k,130,150,56,true);K.magnet(c,950+k,130,150,56,false);
      arr2(c,750-k,72,665-k,72,ORG,8);arr2(c,930+k,72,1015+k,72,ORG,8);
      txt2(c,'같은 극 : 밀어내요',840,214,'#E6EDF5',27);
      c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=2;c.beginPath();c.moveTo(30,258);c.lineTo(1090,258);c.stroke();
    }
    if(s>=2){
      var g=c.createRadialGradient(560,510,60,560,510,360);g.addColorStop(0,'rgba(100,210,255,.22)');g.addColorStop(1,'rgba(100,210,255,0)');
      c.fillStyle=g;c.fillRect(120,262,880,496);
      if(s>=4)[430,690].forEach(function(x){var r=62+Math.sin(t*3)*6,g2=c.createRadialGradient(x,510,10,x,510,r+30);g2.addColorStop(0,'rgba(255,214,10,.75)');g2.addColorStop(1,'rgba(255,214,10,0)');c.fillStyle=g2;c.beginPath();c.arc(x,510,r+30,0,6.2832);c.fill()});
      K.magnet(c,560,510,260,72,true);
      pill(c,s>=4?'극 가까이가 가장 세요':'자기장 : 자기력이 작용하는 공간',560,724,s>=4?YEL:CYN,25);
      if(s>=3){PT.forEach(function(p){var b=K.field(p[0]-560,p[1]-510,130,36);K.compass(c,p[0],p[1],32,Math.atan2(b.y,b.x))});
        txt2(c,'빨간 쪽이 N극',150,300,'#FF8A7A',23);txt2(c,'(지구 자기장은 무시)',150,334,GRY,19,'center',600)}
    }
  });
})();
}catch(e){console.warn(e)}

/* 8. 시뮬레이션 2개 : 코어(coil8-core.js)는 학생 태블릿과 같아요 */
function sim8(sceneId,cvId,make,logId,reBtn,key,after){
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
    window.__ee8=window.__ee8||{};window.__ee8[key]=core;
  }catch(e){console.warn(e)}
}
sim8('sc-filing','#filCv',K.createFiling,'#filLog','#filRe','filing');
sim8('sc-coil','#coilCv',K.createCoil,'#coilLog','#coilRe','coil',(function(){
  var core=null,cp=$('#coilCp'),cl8=$('#coilClip'),po=$('#coilPole');
  function paint(){var m=core.mode();cp.classList.toggle('ghost',m!=='compass');cl8.classList.toggle('ghost',m!=='clip');po.textContent=core.pole()?'코일의 극 숨기기':'코일의 극 보기'}
  return {bind:function(k){core=k;cp.addEventListener('click',function(){core.setMode('compass');paint()});cl8.addEventListener('click',function(){core.setMode('clip');paint()});po.addEventListener('click',function(){core.pole(!core.pole());paint()})},
          reset:function(){if(core)paint()}};
})());

/* 8. 개념 · 오른손 */
try{
(function(){
  var cv=$('#handCv');if(!cv)return;var W=1120,H=760,G={x:540,y:420,half:300,a:88,n:8,wind:1},rot=0;
  figLoop('sc-hand',cv,W,H,function(c,dt,t){
    var s=stepOf($('#sc-hand'));bgFig(c,W,H);
    var flow=s>=4?-1:1;rot+=((s>=4?Math.PI:0)-rot)*Math.min(1,dt*4);
    K.coilBack(c,G,13);K.coilFront(c,G,13);
    K.line(c,[[240,508],[240,700],[330,700]],'#c9733a',8);K.line(c,[[840,508],[840,700],[750,700]],'#c9733a',8);
    txt2(c,flow>0?'(+)에서':'(−)로',385,710,flow>0?'#FF8A7A':'#cfd8e2',26);txt2(c,flow>0?'(−)로':'(+)에서',695,710,flow>0?'#cfd8e2':'#FF8A7A',26);
    if(s>=1){K.head(c,240,610,flow>0?-Math.PI/2:Math.PI/2,15,YEL);K.head(c,840,610,flow>0?Math.PI/2:-Math.PI/2,15,YEL);K.frontArrows(c,G,flow,t,17)}
    if(s>=2){c.save();c.translate(G.x,G.y);c.rotate(rot);c.globalAlpha=.97;rightHand(c);c.restore();c.globalAlpha=1}
    if(s>=3){var n=flow>0;
      box8(c,n?890:100,392,130,60,14,'#E8432E','#fff',3);txt2(c,'N극',n?955:165,434,'#fff',34);
      box8(c,n?100:890,392,130,60,14,'#2F7BEA','#fff',3);txt2(c,'S극',n?165:955,434,'#fff',34);
      arr2(c,n?700:380,200,n?860:220,200,'#FF6A5A',12);txt2(c,'엄지 = 코일 속 자기장의 방향',n?880:230,160,'#FF8A7A',26)}
    if(s>=1)pill(c,'앞쪽 도선의 전류 : '+(flow>0?'아래로 ↓':'위로 ↑'),560,50,YEL,28);
  });
})();
}catch(e){console.warn(e)}

/* ---------- 전자석 기중기 (표지 · 생활 장면) ---------- */
function crane(c,x,y,on){
  c.strokeStyle='#e0a63a';c.lineWidth=16;c.lineCap='round';
  K.line(c,[[x,40],[x,y-60]],'#cfd8e2',6);
  box8(c,x-30,y-76,60,36,8,'#5d6f82','#dfe8f2',2);
  var gr=c.createLinearGradient(0,y-44,0,y+22);gr.addColorStop(0,'#8c9db0');gr.addColorStop(1,'#46586c');
  box8(c,x-110,y-44,220,66,20,gr,on?YEL:'#dfe8f2',on?5:3);
  for(var i=0;i<9;i++){box8(c,x-88+i*21,y-30,13,38,6,'#c9733a')}
  if(on){c.globalAlpha=.55;K.disc(c,x,y+28,8,YEL);c.globalAlpha=1}
}
function scrap(c,x,y,r,k){
  c.save();c.translate(x,y);c.rotate(r);var col=['#9aa9ba','#b7c3d0','#7f8fa1'][k%3];
  if(k%3===0){box8(c,-34,-12,68,24,5,col,'#e6edf5',2);K.disc(c,-20,0,5,'#3c4b5c');K.disc(c,20,0,5,'#3c4b5c')}
  else if(k%3===1){c.beginPath();for(var i=0;i<6;i++){var a=i*1.047;c.lineTo(26*Math.cos(a),26*Math.sin(a))}c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='#e6edf5';c.lineWidth=2;c.stroke();K.disc(c,0,0,11,'#3c4b5c')}
  else{box8(c,-38,-8,64,16,4,col,'#e6edf5',2);box8(c,20,-18,18,36,4,col,'#e6edf5',2)}
  c.restore();
}
try{
(function(){
  var cv=$('#useCv');if(!cv)return;var W=1120,H=760,GND=668,on=false,m={x:300,y:300},drag=false,S=[];
  var SW={x:900,y:70,w:190,h:70};
  function reset(){on=false;m.x=300;m.y=300;S=[];for(var i=0;i<9;i++)S.push({x:150+i*54+(i%2)*14,y:GND-16-(i%3)*10,r:(i*1.7)%1-.5,k:i,v:0,held:null,y0:GND-16-(i%3)*10})}
  reset();
  var core={down:function(x,y){if(x>SW.x&&x<SW.x+SW.w&&y>SW.y&&y<SW.y+SW.h){on=!on;return true}if(Math.abs(x-m.x)<150&&Math.abs(y-m.y)<110){drag=true;return true}return false},
    move:function(x,y){if(!drag)return;m.x=cl(x,130,990);m.y=cl(y,190,GND-70)},up:function(){drag=false}};
  bindDrag(cv,W,H,core);
  figLoop('sc-use',cv,W,H,function(c,dt,t){
    bgFig(c,W,H);
    box8(c,0,GND+8,W,H-GND-8,0,'#2a3745');box8(c,60,GND+8,560,10,3,'#556678');
    var held=S.filter(function(s){return s.held}).length;
    S.forEach(function(s){
      if(!on)s.held=null;
      else if(!s.held&&held<6&&Math.abs(s.x-m.x)<115&&s.y-(m.y+22)<95&&s.y>m.y){s.held={dx:cl(s.x-m.x,-85,85),dy:36+(held%2)*22};held++}
      if(s.held){s.x+=(m.x+s.held.dx-s.x)*Math.min(1,dt*18);s.y+=(m.y+s.held.dy-s.y)*Math.min(1,dt*18);s.v=0}
      else if(s.y<s.y0){s.v+=1500*dt;s.y=Math.min(s.y0,s.y+s.v*dt)}else{s.v=0}
      scrap(c,s.x,s.y,s.r,s.k)});
    /* 알루미늄 캔 : 끌려오지 않아요 */
    box8(c,780,GND-70,62,78,10,'#d7dee6','#fff',2);box8(c,780,GND-52,62,38,0,'#c0463a');txt2(c,'Al',811,GND-26,'#fff',22);
    txt2(c,'알루미늄 캔',811,GND+54,'#cfd8e2',23);txt2(c,'고철 (쇠)',330,GND+54,'#cfd8e2',23);
    crane(c,m.x,m.y,on);
    box8(c,SW.x,SW.y,SW.w,SW.h,18,on?'#2d3d16':'#1c2a3a',on?YEL:'#8fa3b8',3);txt2(c,on?'전류 흐름':'전류 끊김',SW.x+SW.w/2,SW.y+45,on?YEL:'#E6EDF5',28);
    txt2(c,'눌러서 켜고 끄기',995,176,GRY,20,'center',600);
    if(!drag&&!on){c.globalAlpha=.55+.45*Math.sin(t*4);txt2(c,'전자석을 끌어 고철 위로 옮겨 보세요',560,744,YEL,24);c.globalAlpha=1}
  },{enter:reset});
})();
}catch(e){console.warn(e)}

/* ---------- 확인 문제 그림 : 앞쪽 전류가 위로 → (가)가 N극 ---------- */
try{
(function(){
  var sv=$('#poleSv');if(!sv)return;var G={x:450,y:150,half:220,a:80,n:7,wind:1};
  var h='<rect x="230" y="70" width="440" height="160" rx="12" fill="rgba(180,200,225,.14)" stroke="rgba(200,220,240,.35)" stroke-width="2"/>';
  var T=K.turns(G);
  function ln(p,col,w){return '<line x1="'+p[0][0]+'" y1="'+p[0][1]+'" x2="'+p[1][0]+'" y2="'+p[1][1]+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round"/>'}
  T.forEach(function(s){if(!s.front)h+=ln(s.p,'rgba(150,96,52,.6)',11)});
  h+='<path d="M230 230 V282 H170 M670 230 V282 H730" fill="none" stroke="#c9733a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
  T.forEach(function(s,i){if(s.front){h+=ln(s.p,'#8a4d1f',12)+ln(s.p,'#e39a52',7);
    var b=s.p[0],a=s.p[1],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,ang=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
    if(i%4<2)h+='<path d="M15 0 L-10 -11 L-10 11 Z" fill="#FFD60A" transform="translate('+mx+' '+my+') rotate('+ang+')"/>'}});
  h+='<g font-family="Pretendard Variable, system-ui" font-weight="700" font-size="36" fill="#f5f5f7" text-anchor="middle"><text x="150" y="162">(가)</text><text x="750" y="162">(나)</text></g>';
  h+='<text x="450" y="36" font-family="Pretendard Variable, system-ui" font-weight="700" font-size="26" fill="#FFD60A" text-anchor="middle">노란 화살표 = 전류의 방향</text>';
  sv.innerHTML=h;
})();
}catch(e){console.warn(e)}

/* ---------- 표지 : 전자석 기중기가 고철을 붙였다 내려놓는다 ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05090f');g.addColorStop(1,'#0b1624');c.fillStyle=g;c.fillRect(0,0,W,H);
  sparkles(c,W,H,t,34,'#8fd0ff',8);
  var u=t%9,ax=1230,bx=1640,top=260,low=560,x=ax,y=top,on=false,i;
  if(u<1.5){y=top+(low-top)*sm(u/1.5)}else if(u<2){y=low;on=true}else if(u<3.5){on=true;y=low-(low-top)*sm((u-2)/1.5)}
  else if(u<5.5){on=true;x=ax+(bx-ax)*sm((u-3.5)/2)}else if(u<6.8){x=bx;y=top;on=u<6}else{x=bx-(bx-ax)*sm((u-6.8)/2);y=top}
  box8(c,1040,690,800,16,6,'#33475c');
  c.fillStyle='#e0a63a';c.fillRect(1060,20,760,22);for(i=0;i<19;i++){c.fillStyle='#8a6420';c.fillRect(1070+i*40,20,12,22)}
  for(i=0;i<7;i++){var hx=-84+i*28,hy=36+(i%2)*22,r=(i*1.7)%1-.5,px,py;
    if(u<1.5){px=ax+hx;py=670-(i%3)*10}
    else if(on){px=x+hx;py=y+hy}
    else if(u>=6){var f=Math.min(1,(u-6)*(u-6)*5);px=bx+hx;py=(top+hy)+(670-(i%3)*10-top-hy)*f}
    else{px=ax+hx;py=670-(i%3)*10}
    if(u>=8.3){px=ax+hx;py=670-(i%3)*10;c.globalAlpha=sm((u-8.3)/.7)}
    scrap(c,px,py,r,i);c.globalAlpha=1}
  crane(c,x,y,on);
};

/* ---------- 정리 카드 안의 모션 (496×300) ---------- */
(function(){
  var PTS=null;
  function pts(){if(PTS)return PTS;PTS=[];for(var y=52;y<=230;y+=15)for(var x=-112;x<=112;x+=15){var dx=x+((y/15)%2)*6,dy=y-141;if(Math.abs(dx)<60&&Math.abs(dy)<30)continue;var b=K.field(dx,dy,52,23);PTS.push([dx,dy,Math.atan2(b.y,b.x),((x*7+y*13)%31)/10])}return PTS}
  function card0(c,W,H){c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H)}
  function A(c,W,H,t){
    card0(c,W,H);var k=sm(((t%6))/2);
    [124,372].forEach(function(cx,j){
      pts().forEach(function(p){var a=p[3]+(p[2]-p[3])*k,x=cx+p[0],y=141+p[1];c.strokeStyle='rgba(214,222,232,.75)';c.lineWidth=2;c.beginPath();c.moveTo(x-Math.cos(a)*6,y-Math.sin(a)*6);c.lineTo(x+Math.cos(a)*6,y+Math.sin(a)*6);c.stroke()});
      if(!j)K.magnet(c,cx,141,104,46,true);else{var G={x:cx,y:141,half:52,a:23,n:5,wind:1};K.coilBack(c,G,5);K.coilFront(c,G,5);K.frontArrows(c,G,1,t,6)}
    });
    txt2(c,'막대자석',124,276,'#E6EDF5',22);txt2(c,'전류가 흐르는 코일',372,276,YEL,22);
  }
  function B(c,W,H,t){
    card0(c,W,H);var flow=(t%6)<3?1:-1,n=flow>0,G={x:248,y:130,half:105,a:44,n:6,wind:1};
    K.coilBack(c,G,8);K.coilFront(c,G,8);K.frontArrows(c,G,flow,t,10);
    box8(c,52,112,72,38,10,n?'#2F7BEA':'#E8432E','#fff',2);txt2(c,n?'S':'N',88,139,'#fff',24);
    box8(c,372,112,72,38,10,n?'#E8432E':'#2F7BEA','#fff',2);txt2(c,n?'N':'S',408,139,'#fff',24);
    txt2(c,'앞쪽 전류 '+(n?'아래로 ↓':'위로 ↑'),248,38,YEL,23);
    K.compass(c,248,238,36,n?Math.PI:0);txt2(c,'코일 아래의',130,246,GRY,19,'center',600);txt2(c,'나침반',360,246,GRY,19,'center',600);
  }
  function C8(c,W,H,t){
    card0(c,W,H);var u=t%7,I=u<4?2*u/4:u<5?2:0,k=1.2*I,ang=Math.atan2(-1,k);
    var G={x:150,y:150,half:90,a:40,n:6,wind:1};K.coilBack(c,G,7);K.coilFront(c,G,7);if(I>.05)K.frontArrows(c,G,1,t*(.5+I),9);
    K.compass(c,340,150,48,ang);
    box8(c,60,36,320,16,8,'rgba(255,255,255,.1)');if(I>0)box8(c,60,36,160*I,16,8,YEL);txt2(c,I.toFixed(1)+' A',432,52,CYN,23);
    txt2(c,I<.05?'전류를 끊으면 사라져요':'전류가 셀수록 바늘이 더 돌아가요',248,262,I<.05?ORG:'#E6EDF5',22);
  }
  END=[A,B,C8];
})();

/* ---------- 도전(교육과정 밖) : 곧은 전선 → 한 번 감기 → 여러 번 감기
   곧은 전선은 위에서 내려다본 판(B ∝ I/r), 고리와 코일은 축을 지나는 판(coil8-core 의 비오-사바르 계산).
   화면의 앞쪽 도선 전류가 아래면 N극(자기장)은 오른쪽. 지구 자기장은 뺀다. ---------- */
try{
(function(){
  var cv=$('#chalCv');if(!cv)return;var sc=$('#sc-chal'),W=1120,H=760,CX=560,CY=400,HOME={x:130,y:672};
  var SH=[null,{half:3,a:150},{half:210,a:105}],COIL={x:CX,y:CY,half:210,a:105,n:9,wind:1};
  var mode=0,flow=1,fe=false,feT=0,marks=[],cp={x:HOME.x,y:HOME.y},drag=false,seen={};
  var PTS=[];for(var y=140;y<=660;y+=26)for(var x=60;x<=1060;x+=26){var k=PTS.length;PTS.push([x+((k*37)%11)-5,y+((k*53)%11)-5,((k*29)%62)/10])}
  function B(x,y){
    var dx=x-CX,dy=y-CY;
    if(mode===0){var r2=dx*dx+dy*dy+1;return {x:flow*dy/r2*150,y:-flow*dx/r2*150}}
    var o=SH[mode],b=K.field(dx,dy,o.half,o.a);return {x:b.x*flow,y:b.y*flow};
  }
  function onWire(x,y,m){var dx=x-CX,dy=y-CY;if(mode===0)return Math.hypot(dx,dy)<34+m;var o=SH[mode];
    if(mode===1)return Math.abs(dx)<34+m&&Math.abs(dy)<o.a+24+m;return Math.abs(dx)<o.half+4+m&&Math.abs(Math.abs(dy)-o.a)<10+m}
  function pierce(c,x,y,out){K.disc(c,x,y,24,'#c9733a','#ffe0be',3);
    if(out)K.disc(c,x,y,7,'#fff');else{c.strokeStyle='#fff';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x-9,y-9);c.lineTo(x+9,y+9);c.moveTo(x+9,y-9);c.lineTo(x-9,y+9);c.stroke()}}
  function loopHalf(c,front){var a=SH[1].a;c.strokeStyle=front?'#e39a52':'rgba(150,96,52,.6)';c.lineWidth=front?13:10;c.lineCap='round';c.beginPath();c.ellipse(CX,CY,30,a,0,-Math.PI/2,Math.PI/2,!front);c.stroke()}
  function log(key,s){if(seen[key])return;seen[key]=1;var d=document.createElement('div');d.style.cssText='padding:5px 10px;border-radius:10px;background:rgba(255,255,255,.08)';d.textContent=s;var L=$('#chalLog');L.appendChild(d);L.scrollTop=L.scrollHeight}
  var SAY=['곧은 전선: 가루가 전선을 빙 둘러 동그라미를 그려요','한 번 감기: 가루가 고리 안을 지나 밖으로 돌아요','여러 번 감기: 코일 속은 나란히, 밖은 막대자석 둘레 모양'];
  function paintBtn(){$$('[data-m]',sc).forEach(function(b){b.classList.toggle('ghost',+b.dataset.m!==mode)});$('#chalFe').textContent=fe?'철 가루 치우기':'철 가루 뿌리기'}
  function clear(){marks=[];fe=false;feT=0;cp.x=HOME.x;cp.y=HOME.y}
  function reset(){mode=0;flow=1;seen={};$('#chalLog').innerHTML='';clear();paintBtn()}
  $$('[data-m]',sc).forEach(function(b){b.addEventListener('click',function(){mode=+b.dataset.m;clear();paintBtn()})});
  $('#chalFe').addEventListener('click',function(){fe=!fe;feT=0;if(fe)log('fe'+mode,SAY[mode]);paintBtn()});
  $('#chalFlip').addEventListener('click',function(){flow=-flow;if(marks.length)log('fl'+mode,'전류를 바꾸니 나침반의 N극이 모두 반대로 돌았어요')});
  $('#chalRe').addEventListener('click',reset);
  function move(x,y){cp.x=cl(x,60,1060);cp.y=cl(y,150,690)}
  bindDrag(cv,W,H,{down:function(x,y){if(Math.hypot(x-cp.x,y-cp.y)<60){drag=true;return true}return false},move:move,
    up:function(){drag=false;if(!onWire(cp.x,cp.y,20)&&Math.hypot(cp.x-HOME.x,cp.y-HOME.y)>70){
      marks=marks.filter(function(m){return Math.hypot(m.x-cp.x,m.y-cp.y)>56});marks.push({x:cp.x,y:cp.y});if(marks.length>12)marks.shift();cp.x=HOME.x;cp.y=HOME.y}}});
  function needle(c,x,y){var b=B(x,y);K.compass(c,x,y,30,Math.atan2(b.y,b.x))}
  figLoop('sc-chal',cv,W,H,function(c,dt,t){
    bgFig(c,W,H);
    if(fe){feT=Math.min(1,feT+dt/1.2);c.lineCap='round';c.lineWidth=2.4;
      PTS.forEach(function(p,i){if((i%17)/17>feT||onWire(p[0],p[1],6))return;
        var b=B(p[0],p[1]),m=Math.hypot(b.x,b.y),k=cl((mode===0?m*2.6:m*9),0,1)*feT,ang=Math.atan2(b.y,b.x),d=Math.atan2(Math.sin(ang-p[2]),Math.cos(ang-p[2]));
        if(d>Math.PI/2)d-=Math.PI;if(d<-Math.PI/2)d+=Math.PI;var a=p[2]+d*k;
        c.strokeStyle='rgba(214,222,232,'+(.45+.45*k)+')';c.beginPath();c.moveTo(p[0]-Math.cos(a)*9,p[1]-Math.sin(a)*9);c.lineTo(p[0]+Math.cos(a)*9,p[1]+Math.sin(a)*9);c.stroke()})}
    if(mode===0){pierce(c,CX,CY,flow>0);
      pill(c,flow>0?'판을 위에서 본 모습 · 전류가 판에서 나와요 (눈 쪽으로)':'판을 위에서 본 모습 · 전류가 판으로 들어가요',560,52,YEL,27);
    }else if(mode===1){var a=SH[1].a;loopHalf(c,false);loopHalf(c,true);
      pierce(c,CX,CY-a,flow>0);pierce(c,CX,CY+a,flow<0);
      K.head(c,CX+30,CY+flow*((t*60)%90-45),flow*Math.PI/2,15,YEL);
      pill(c,'고리를 옆에서 비스듬히 본 모습 · 앞쪽 전류 '+(flow>0?'아래로 ↓':'위로 ↑'),560,52,YEL,27);
    }else{K.coilBack(c,COIL,11);K.coilFront(c,COIL,11);K.frontArrows(c,COIL,flow,t,15);
      pill(c,'여러 번 감은 코일 · 앞쪽 전류 '+(flow>0?'아래로 ↓':'위로 ↑'),560,52,YEL,27)}
    marks.forEach(function(m){needle(c,m.x,m.y)});
    needle(c,cp.x,cp.y);
    box8(c,HOME.x+52,HOME.y-20,280,40,12,'#0c1824');txt2(c,'나침반을 끌어다 놓아요',HOME.x+192,HOME.y+8,GRY,22);
    if(mode===1)txt2(c,'● 눈 쪽으로 나오는 전류   × 들어가는 전류',1090,708,GRY,21,'right');
    txt2(c,'전류가 아주 세다고 보고 지구 자기장은 뺐어요',1090,740,GRY,21,'right');
  },{enter:reset});
})();
}catch(e){console.warn(e)}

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
