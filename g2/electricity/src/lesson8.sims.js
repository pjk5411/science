/* ============================================================
   전기 8차시 공통 도구 (7차시와 같은 규칙)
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
   약속: 코일은 전류가 흐를 때만 자석처럼 행동한다 · 결론은 [정답 보기] 뒤에만 보인다
   ============================================================ */
var YEL='#FFD60A',CYN='#64D2FF',ORG='#FF8A4C',GRY='#9fb0c2';
var C8=EECoil8;
function box8(c,x,y,w,h,r,f,s,lw){c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw||2;c.stroke()}}
function dots(c,x1,y1,x2,y2,t,col,n,r){for(var k=0;k<n;k++){var u=(t*.55+k/n)%1;c.beginPath();c.arc(x1+(x2-x1)*u,y1+(y2-y1)*u,r||7,0,6.2832);c.fillStyle=col;c.fill()}}

/* 8. 도입 · 코일은 어떻게 자석을 끌어당길까 */
try{
(function(){
  var cv=$('#coilIntroCv');if(!cv)return;var W=1120,H=760;
  figLoop('sc-coil-intro',cv,W,H,function(c,dt,t){
    bgFig(c,W,H);
    var on=Math.floor(t/2.4)%2===0;
    /* 코일 */
    var cx=560,cy=380;
    box8(c,cx-150,cy-95,300,190,20,'#8a6d3b','#e8d5a8',3);
    for(var li=0;li<7;li++){var lx=cx-128+li*42;
      c.beginPath();c.ellipse(lx,cy,12,95,0,0,6.2832);c.strokeStyle='#5d4a1e';c.lineWidth=6;c.stroke();
      c.beginPath();c.ellipse(lx,cy,12,95,0,-1.2,1.2);c.strokeStyle='#f5e6b8';c.lineWidth=4;c.stroke();}
    txt2(c,'코일',cx,cy+140,'#E6EDF5',28);
    /* 나침반 2개 : 전류가 흐를 때만 바늘이 돌아간다 */
    [[300,380],[820,380]].forEach(function(p,i){
      var ang=on?(-Math.PI/2+Math.sin(t*1.6+i)*0.9):-Math.PI/2;
      c.beginPath();c.arc(p[0],p[1],52,0,6.2832);c.fillStyle='rgba(233,238,244,.95)';c.fill();c.strokeStyle='#8fa3b8';c.lineWidth=3;c.stroke();
      var nx=p[0]+Math.cos(ang)*34,ny=p[1]+Math.sin(ang)*34,sx=p[0]-Math.cos(ang)*34,sy=p[1]-Math.sin(ang)*34;
      c.strokeStyle='#C0261C';c.lineWidth=6;c.beginPath();c.moveTo(sx,sy);c.lineTo(nx,ny);c.stroke();
      c.beginPath();c.arc(nx,ny,7,0,6.2832);c.fillStyle='#C0261C';c.fill();
      txt2(c,'N',nx+Math.cos(ang)*16,ny+Math.sin(ang)*16+6,'#C0261C',18);
    });
    /* 스위치 상태 */
    box8(c,60,600,240,90,16,on?'#2b3a1f':'#1c2733',on?'#FFD60A':'#5d6f82',3);
    txt2(c,on?'스위치 닫힘 · 전류 흐름':'스위치 열림 · 전류 없음',180,652,on?'#FFD60A':'#9fb0c2',24);
    txt2(c,on?'나침반 바늘이 돌아가요':'나침반 바늘은 원래 방향이에요',560,730,YEL,28);
  });
})();
}catch(e){console.warn(e)}

/* 8. 시뮬레이션 : 코어(coil8-core.js)는 학생 태블릿과 같아요 */
try{
(function(){
  var cv=$('#coilCv');if(!cv)return;var core=C8.createCoil(),log=$('#coilLog');
  function reset(){core.reset();log.innerHTML='';var b=$('#coilAns');if(b)b.textContent='정답 보기'}
  bindDrag(cv,core.W,core.H,core);
  var ansBtn=$('#coilAns');
  if(ansBtn)ansBtn.addEventListener('click',function(){
    core.revealed=!core.revealed;
    ansBtn.textContent=core.revealed?'정답 숨기기':'정답 보기';
  });
  $('#coilRe').addEventListener('click',reset);
  figLoop('sc-coil',cv,core.W,core.H,function(c,dt){
    core.step(dt);core.draw(c);
    core.take().forEach(function(s){var d=document.createElement('div');d.style.cssText='padding:7px 12px;border-radius:12px;background:rgba(255,255,255,.08)';d.innerHTML=s;log.appendChild(d);log.scrollTop=log.scrollHeight});
  },{enter:reset});
  window.__ee8=window.__ee8||{};window.__ee8.coil=core;
})();
}catch(e){console.warn(e)}

/* ---------- 표지 ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05090f');g.addColorStop(1,'#0b1624');c.fillStyle=g;c.fillRect(0,0,W,H);
  sparkles(c,W,H,t,30,'#8fd0ff',9);
  /* 코일과 나침반 */
  c.save();c.translate(960,540);
  box8(c,-260,-110,520,220,24,'#8a6d3b','#e8d5a8',4);
  for(var li=0;li<9;li++){var lx=-220+li*55;
    c.beginPath();c.ellipse(lx,0,13,110,0,0,6.2832);c.strokeStyle='#5d4a1e';c.lineWidth=7;c.stroke();
    c.beginPath();c.ellipse(lx,0,13,110,0,-1.2,1.2);c.strokeStyle='#f5e6b8';c.lineWidth=4;c.stroke();}
  c.restore();
  [[560,300],[1360,300]].forEach(function(p,i){
    var ang=-Math.PI/2+Math.sin(t*1.4+i*2)*0.8;
    c.beginPath();c.arc(p[0],p[1],64,0,6.2832);c.fillStyle='rgba(233,238,244,.95)';c.fill();c.strokeStyle='#8fa3b8';c.lineWidth=4;c.stroke();
    var nx=p[0]+Math.cos(ang)*42,ny=p[1]+Math.sin(ang)*42,sx=p[0]-Math.cos(ang)*42,sy=p[1]-Math.sin(ang)*42;
    c.strokeStyle='#C0261C';c.lineWidth=7;c.beginPath();c.moveTo(sx,sy);c.lineTo(nx,ny);c.stroke();
    c.beginPath();c.arc(nx,ny,8,0,6.2832);c.fillStyle='#C0261C';c.fill();
  });
};

/* ---------- 정리 카드 안의 모션 (496×300) ---------- */
(function(){
  function A(c,W,H,t){
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    box8(c,22,118,110,64,14,'#2b3a1f',YEL);txt2(c,'코일',77,146,YEL,20);txt2(c,'자기장',77,170,YEL,20);
    var on=Math.floor(t/2)%2===0;
    [[300,90],[300,210]].forEach(function(p,i){
      var ang=on?(-Math.PI/2+Math.sin(t*1.5+i)*0.7):-Math.PI/2;
      c.beginPath();c.arc(p[0],p[1],34,0,6.2832);c.fillStyle='#e9eef4';c.fill();
      var nx=p[0]+Math.cos(ang)*24,ny=p[1]+Math.sin(ang)*24;
      c.strokeStyle='#C0261C';c.lineWidth=5;c.beginPath();c.moveTo(p[0]-Math.cos(ang)*24,p[1]-Math.sin(ang)*24);c.lineTo(nx,ny);c.stroke();
    });
    txt2(c,on?'전류가 흐르면 바늘이 돌아가요':'전류가 없으면 바늘은 그대로',248,272,'#E6EDF5',20);
  }
  function B(c,W,H,t){
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    var dir=Math.floor(t/2.4)%2===0?1:-1;
    txt2(c,'전류 방향을 바꾸면',248,40,'#E6EDF5',21);
    arr2(c,120,150,376,150,dir>0?'#FF6A3D':'#3FA9FF',8);
    txt2(c,dir>0?'N극 → 오른쪽':'N극 → 왼쪽',248,200,dir>0?'#FFD60A':'#64D2FF',26);
    txt2(c,'코일의 극도 전류 방향으로 정해져요',248,250,'#E6EDF5',20);
  }
  function Cx(c,W,H,t){
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    var k=0.3+0.7*Math.abs(Math.sin(t*0.8));
    txt2(c,'전류가 셀수록 자기장도 세져요',248,36,'#E6EDF5',21);
    box8(c,60,80,376,40,10,'rgba(255,255,255,.08)');
    box8(c,60,80,376*k,40,10,'#FFD60A');
    txt2(c,k<0.5?'조금':'많이',248,180,k<0.5?'#64D2FF':'#FFD60A',30);
    txt2(c,'나침반이 더 크게 돌아가고 클립이 더 많이 끌려와요',248,240,'#E6EDF5',20);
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
