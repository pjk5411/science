/* ============================================================
   전기 7차시 공통 도구 (4차시와 같은 규칙)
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
   전기 7차시 「전기 에너지의 전환과 소비 전력」 · 장면 그림과 시뮬레이션
   약속: 에너지 알갱이는 모형 · 전류가 없어지는 것처럼 그리지 않는다 · 결과는 조작한 뒤에만 보인다
   ============================================================ */
var YEL='#FFD60A',CYN='#64D2FF',ORG='#FF8A4C',PUR='#C79BFF',GRY='#9fb0c2';
var B7=EEBill7;
function dots(c,x1,y1,x2,y2,t,col,n,r){for(var k=0;k<n;k++){var u=(t*.55+k/n)%1;c.beginPath();c.arc(x1+(x2-x1)*u,y1+(y2-y1)*u,r||7,0,6.2832);c.fillStyle=col;c.fill()}}
function wire7(c,x1,y1,x2,y2){c.beginPath();c.moveTo(x1,y1);c.bezierCurveTo(x1,(y1+y2)/2,x2,(y1+y2)/2,x2,y2);c.strokeStyle='#5d6f82';c.lineWidth=7;c.lineCap='round';c.stroke()}
function box7(c,x,y,w,h,r,f,s,lw){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw||2;c.stroke()}}
function strip(c,x,y,w){box7(c,x,y,w,70,22,'#e9eef4','#8fa3b8',3);for(var i=0;i<4;i++){var px=x+w*(i+.5)/4;c.beginPath();c.arc(px,y+35,23,0,6.2832);c.fillStyle='#cfd9e4';c.fill();box7(c,px-17,y+19,34,32,9,'#47566a','#dfe8f2')}}

/* 7. 도입 · 같은 콘센트, 다른 일 */
try{
(function(){
  var cv=$('#outletCv');if(!cv)return;var W=1120,H=760,D=[['fan','선풍기'],['heater','전기난로'],['lamp','전등'],['speaker','스피커']];
  figLoop('sc-outlet',cv,W,H,function(c,dt,t){
    bgFig(c,W,H);
    D.forEach(function(d,i){var x=160+i*267,px=135+850*(i+.5)/4;
      wire7(c,px,610,x,390);
      var u;for(var k=0;k<4;k++){u=(t*.4+k/4+i*.07)%1;var v=1-u,bx=v*v*v*px+3*v*v*u*px+3*v*u*u*x+u*u*u*x,by=v*v*v*610+3*v*v*u*500+3*v*u*u*500+u*u*u*390;c.beginPath();c.arc(bx,by,7,0,6.2832);c.fillStyle=YEL;c.fill()}
      B7.icon(c,d[0],x,260,220,true,t);txt2(c,d[1],x,94,'#E6EDF5',32);
    });
    strip(c,135,610,850);
    txt2(c,'같은 콘센트에서 전기를 받아요',560,730,YEL,28);
  });
})();
}catch(e){console.warn(e)}

/* 7. 개념 · 전환과 소비 전력 */
try{
(function(){
  var cv=$('#conCv');if(!cv)return;var W=1120,H=760,t2=0;
  var O=[['lamp','빛에너지','#FFE16B'],['heater','열에너지',ORG],['fan','운동 에너지',CYN],['speaker','소리 에너지',PUR]];
  figLoop('sc-concept',cv,W,H,function(c,dt,t){
    var s=stepOf($('#sc-concept'));bgFig(c,W,H);
    if(s>=3)t2+=dt;else t2=0;
    box7(c,40,170,130,170,20,'#e9eef4','#8fa3b8',3);c.beginPath();c.arc(105,255,40,0,6.2832);c.fillStyle='#cfd9e4';c.fill();c.fillStyle='#17222f';c.fillRect(90,240,9,30);c.fillRect(112,240,9,30);
    txt2(c,'콘센트',105,376,GRY,24);
    box7(c,400,160,230,190,26,'#162433','#64D2FF',3);txt2(c,'전기 기구',515,266,'#E6EDF5',34);
    c.strokeStyle='#5d6f82';c.lineWidth=8;c.beginPath();c.moveTo(170,255);c.lineTo(400,255);c.stroke();
    if(s>=1){dots(c,175,255,395,255,t,YEL,6,8);txt2(c,'전기 에너지',285,222,YEL,28)}
    O.forEach(function(o,i){var y=84+i*115;
      if(s>=2){dots(c,636,255,762,y,t+i*.13,o[2],4,7);box7(c,772,y-48,316,96,20,'#121e2b',o[2],3);B7.icon(c,o[0],826,y,78,true,t);txt2(c,o[1],975,y+11,o[2],30)}
    });
    if(s>=3){
      var n=Math.min(5,Math.floor(t2%7)+0);
      box7(c,40,520,1040,214,24,'#101d2a','rgba(100,210,255,.4)',3);
      B7.icon(c,'lamp',130,626,130,n>0,t);txt2(c,'10 W 전등',130,716,'#E6EDF5',24);
      B7.dial(c,320,626,72,n,10,'rgba(100,210,255,.3)');txt2(c,n+'초',320,722,CYN,24);
      for(var i=0;i<5;i++){var x=450+i*122,on=i<n;box7(c,x,576,106,100,16,on?'#2b3a1f':'rgba(255,255,255,.05)',on?'#FFD60A':'rgba(255,255,255,.14)');txt2(c,on?'10 J':'',x+53,636,YEL,30);txt2(c,(i+1)+'초째',x+53,706,on?'#E6EDF5':'#6f7d8d',20)}
      txt2(c,n?'지금까지 '+(n*10)+' J':'1초마다 쓰는 양을 세어 봐요',752,556,'#E6EDF5',24);
    }
    if(s>=2)txt2(c,'※ 알갱이는 에너지를 나타낸 모형이에요',515,486,'rgba(220,228,238,.6)',19,'center',600);
  });
})();
}catch(e){console.warn(e)}

/* 7. 시뮬레이션 3개 : 코어(bill7-core.js)는 학생 태블릿과 같아요 */
function sim7(sceneId,cvId,make,logId,reBtn,key){
  try{
    var cv=$(cvId);if(!cv)return;var core=make(),log=$(logId);
    function reset(){core.reset();log.innerHTML=''}
    bindDrag(cv,core.W,core.H,core);
    $(reBtn).addEventListener('click',reset);
    figLoop(sceneId,cv,core.W,core.H,function(c,dt){
      core.step(dt);core.draw(c);
      core.take().forEach(function(s){var d=document.createElement('div');d.style.cssText='padding:7px 12px;border-radius:12px;background:rgba(255,255,255,.08)';d.innerHTML=s;log.appendChild(d);log.scrollTop=log.scrollHeight});
    },{enter:reset});
    window.__ee7=window.__ee7||{};window.__ee7[key]=core;
  }catch(e){console.warn(e)}
}
sim7('sc-plug','#plugCv',B7.createPlug,'#plugLog','#plugRe','plug');
sim7('sc-clock','#clockCv',B7.createClock,'#clockLog','#clockRe','clock');
sim7('sc-fee','#feeCv',B7.createBill,'#feeLog','#feeRe','fee');

/* ---------- 표지 ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05090f');g.addColorStop(1,'#0b1624');c.fillStyle=g;c.fillRect(0,0,W,H);
  sparkles(c,W,H,t,30,'#8fd0ff',9);
  /* 집 단면 : 지붕 + 네 칸의 방 */
  c.beginPath();c.moveTo(1030,260);c.lineTo(1420,90);c.lineTo(1810,260);c.closePath();c.fillStyle='#223449';c.fill();c.strokeStyle='rgba(190,215,240,.45)';c.lineWidth=5;c.stroke();
  box7(c,1070,260,700,450,18,'#0f1c2b','rgba(190,215,240,.45)',5);
  c.strokeStyle='rgba(190,215,240,.3)';c.lineWidth=4;c.beginPath();c.moveTo(1420,260);c.lineTo(1420,710);c.moveTo(1070,485);c.lineTo(1770,485);c.stroke();
  B7.icon(c,'aircon',1245,325,160,true,t);B7.icon(c,'tv',1245,432,100,true,t);
  B7.icon(c,'lamp',1595,335,130,true,t);B7.icon(c,'laptop',1595,430,130,true,t);
  B7.icon(c,'fridge',1160,605,190,false,t);B7.icon(c,'micro',1315,610,130,true,t);
  B7.icon(c,'fan',1505,600,160,true,t);B7.icon(c,'dryer',1680,600,140,true,t);
  /* 계량기 */
  box7(c,1315,150,210,86,14,'#dfe5ec','#8fa3b8',4);box7(c,1335,164,170,40,6,'#111a24');
  txt2(c,String(Math.floor(t*3)%1000+100)+' kWh',1420,194,'#7CFFB2',28);
  box7(c,1370,214,100,12,4,'#9dacbb');box7(c,1372+(t*70)%86,214,12,12,3,'#C0261C');
};

/* ---------- 정리 카드 안의 모션 (496×300) ---------- */
(function(){
  function A(c,W,H,t){
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    box7(c,22,118,110,64,14,'#2b3a1f',YEL);txt2(c,'전기',77,146,YEL,20);txt2(c,'에너지',77,170,YEL,20);
    [['lamp','빛','#FFE16B'],['heater','열',ORG],['fan','운동',CYN],['speaker','소리',PUR]].forEach(function(o,i){var y=42+i*72;
      dots(c,138,150,300,y,t+i*.11,o[2],4,5);B7.icon(c,o[0],345,y,66,true,t);txt2(c,o[1],424,y+8,o[2],23)});
  }
  function B(c,W,H,t){
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    var n=Math.floor(t%6);
    txt2(c,'1초 동안 쓰는 전기 에너지',248,34,'#E6EDF5',21);
    [['lamp','10 W',10,70],['dryer','1000 W',1000,170]].forEach(function(r){
      B7.icon(c,r[0],60,r[3]+16,80,n>0,t);txt2(c,r[1],152,r[3]+24,CYN,22);
      for(var i=0;i<5;i++){var x=200+i*56;box7(c,x,r[3]-4,48,44,9,i<n?'#2b3a1f':'rgba(255,255,255,.05)',i<n?YEL:'rgba(255,255,255,.14)');if(i<n)txt2(c,r[2],x+24,r[3]+25,YEL,r[2]>99?16:20)}
      txt2(c,(n*r[2])+' J',336,r[3]+66,'#fff',20);
    });
    pill(c,'사용량 = 소비 전력 × 시간',248,272,YEL,20);
  }
  function Cx(c,W,H,t){
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    var k=Math.min(1,(t%6)/4),v=k*600,yb=262,h=220,col=['#30D158','#FFD60A','#FF6A3D'],lim=[0,200,400,600];
    for(var i=0;i<3;i++){c.globalAlpha=.15;c.fillStyle=col[i];c.fillRect(46,yb-lim[i+1]/600*h,86,200/600*h);c.globalAlpha=1;
      if(v>lim[i]){var top=Math.min(v,lim[i+1]);c.fillStyle=col[i];c.fillRect(46,yb-top/600*h,86,(top-lim[i])/600*h)}
      txt2(c,B7.RATE.low.unit[i]+'원',172,yb-(lim[i]+100)/600*h+7,col[i],20)}
    box7(c,46,yb-h,86,h,4,null,'#dfe8f2',3);txt2(c,'1 kWh의 값',90,292,GRY,18);
    B7.icon(c,'bulb',304,100,100,true,t);B7.icon(c,'lamp',420,100,100,true,t);
    txt2(c,'60 W',304,180,ORG,22);txt2(c,'10 W',420,180,CYN,22);txt2(c,'밝기가 같다면?',362,216,'#E6EDF5',20);
    pill(c,'작은 소비 전력으로!',362,256,'#30D158',19);
  }
  END=[A,B,Cx];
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
