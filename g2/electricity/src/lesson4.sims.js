/* ============================================================
   전기 4차시 공통 도구 (2차시와 같은 규칙)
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
/* 장면의 단계(data-s) 읽기 */
function stepOf(sc){var m=0;$$('[data-s].on',sc).forEach(function(e){m=Math.max(m,+e.dataset.s||0)});return m}
/* 장면에서 돌아가는 그림 하나 (장면이 보일 때만 그린다) */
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

/* ============================================================
   전기 4차시 「전류, 전압, 저항 사이의 관계」 · 장면 그림과 시뮬레이션
   - 전지 직렬 연결 전구 · 전압-전류 측정(ohm-core) · 그래프 · 도선 속 전자와 원자의 충돌
   약속: 원자(+)는 제자리에서 떨기만 한다 · 움직이는 것은 전자(−)뿐 · 전류 I=V/R
         긴 니크롬선 10 Ω, 짧은 니크롬선 5 Ω · 전자의 이동은 눈에 보이게 크게 그렸다
   ============================================================ */
var PUR='#BF5AF2',GRN='#30D158',YEL='#FFD60A',PNK='#FF6FA8',GRY='#C9D3DE',CYN='#64D2FF';

/* ---------- 전지 n개 직렬 + 전구 (로컬 1120×760) ---------- */
function bulbFig(c,n,ph){
  var X0=200,X1=880,Y0=220,Y1=560,YC=390,CH=80,GP=14,tot=n*CH+(n-1)*GP,bt=YC-tot/2,bb=YC+tot/2;
  c.save();c.lineJoin='round';c.lineCap='round';
  function loop(){c.beginPath();c.moveTo(X0,bt);c.lineTo(X0,Y0);c.lineTo(X1,Y0);c.lineTo(X1,YC-60);c.moveTo(X1,YC+60);c.lineTo(X1,Y1);c.lineTo(X0,Y1);c.lineTo(X0,bb)}
  loop();c.strokeStyle='rgba(176,200,226,.6)';c.lineWidth=26;c.stroke();
  loop();c.strokeStyle='#17222f';c.lineWidth=20;c.stroke();
  /* 전지 */
  for(var i=0;i<n;i++){
    var y=bt+i*(CH+GP),cw=72;
    var g=c.createLinearGradient(X0-cw/2,0,X0+cw/2,0);g.addColorStop(0,'#2f7bd3');g.addColorStop(.35,'#59d0ff');g.addColorStop(1,'#1c4f94');
    c.beginPath();c.roundRect(X0-cw/2,y,cw,CH,10);c.fillStyle=g;c.fill();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=2.5;c.stroke();
    c.beginPath();c.roundRect(X0-15,y-11,30,12,3);c.fillStyle='#b9c6d4';c.fill();c.strokeStyle='rgba(20,30,45,.5)';c.lineWidth=2;c.stroke();   // 튀어나온 쪽 = (+)극
    txt2(c,'+',X0,y+30,'#fff',32);txt2(c,'−',X0,y+CH-16,'#14283a',34);                                                        // 납작한 쪽 = (−)극
  }
  pill(c,'전지 '+n+'개 (직렬)',X0+230,YC+8,CYN,26);
  /* 전구 : 전지 개수가 늘수록 밝아진다 */
  var b=n/3;
  c.save();c.shadowColor='rgba(255,214,10,'+(.9*b)+')';c.shadowBlur=70*b;
  var bg=c.createRadialGradient(X1-14,YC-18,6,X1,YC,66);bg.addColorStop(0,'rgba(255,248,200,'+(.35+.65*b)+')');bg.addColorStop(1,'rgba(255,196,40,'+(.12+.5*b)+')');
  c.beginPath();c.arc(X1,YC,62,0,6.2832);c.fillStyle='#17222f';c.fill();
  c.beginPath();c.arc(X1,YC,62,0,6.2832);c.fillStyle=bg;c.fill();c.restore();
  c.beginPath();c.arc(X1,YC,62,0,6.2832);c.strokeStyle='rgba(220,232,245,.8)';c.lineWidth=4;c.stroke();
  c.strokeStyle=b>.3?'#fff':'#c9a36a';c.lineWidth=5;c.beginPath();c.moveTo(X1,YC-60);c.lineTo(X1,YC-18);c.lineTo(X1-18,YC+6);c.lineTo(X1-6,YC-6);c.lineTo(X1+6,YC+6);c.lineTo(X1+18,YC-6);c.lineTo(X1,YC+18);c.lineTo(X1,YC+60);c.stroke();
  txt2(c,'전구',X1+100,YC+10,GRY,26);
  /* 전자 : (−)극에서 나와 (+)극으로 · 전지 개수가 늘수록 빨라진다 */
  var pts=[[X1,Y0],[X0,Y0],[X0,Y1],[X1,Y1],[X1,Y0]],lens=[],L=0,k;
  for(k=0;k<4;k++){var l=Math.hypot(pts[k+1][0]-pts[k][0],pts[k+1][1]-pts[k][1]);lens.push(l);L+=l}
  var sp=38,cnt=Math.floor(L/sp);
  for(var e=0;e<cnt;e++){
    var u=(e*sp+ph)%L,s=0;while(u>lens[s]){u-=lens[s];s++}
    var f=u/lens[s],x=pts[s][0]+(pts[s+1][0]-pts[s][0])*f,y=pts[s][1]+(pts[s+1][1]-pts[s][1])*f;
    if(Math.abs(x-X0)<66&&y>bt-12&&y<bb+12)continue;
    if(Math.hypot(x-X1,y-YC)<68)continue;
    c.beginPath();c.arc(x,y,7,0,6.2832);c.fillStyle='rgba(63,169,255,.4)';c.fill();c.strokeStyle='#3FA9FF';c.lineWidth=2.4;c.stroke();
    c.strokeStyle='#8fd0ff';c.lineWidth=2.4;c.beginPath();c.moveTo(x-3.4,y);c.lineTo(x+3.4,y);c.stroke();
  }
  c.restore();
}
try{
(function(){
  var cv=$('#bulbCv');if(!cv)return;
  var W=1120,H=760,n=1,ph=0,msg=$('#bulbMsg'),add=$('#bulbAdd');
  var T={1:'전지 1개를 연결했어요. 전구의 밝기를 잘 봐 두세요.',2:'전지 2개를 직렬로 연결했어요. 전구가 <b>더 밝아졌어요</b>. 전자도 더 빠르게 이동해요.',3:'전지 3개를 직렬로 연결했어요. 전구가 <b>훨씬 밝아졌어요</b>.'};
  function say(){msg.innerHTML=T[n];add.disabled=n>=3;add.style.opacity=n>=3?.45:1}
  add.addEventListener('click',function(){if(n<3){n++;say()}});
  $('#bulbRe').addEventListener('click',function(){n=1;say()});
  figLoop('sc-bulb',cv,W,H,function(c,dt){ph+=dt*30*n;bgFig(c,W,H);bulbFig(c,n,ph)},{enter:function(){n=1;say()}});
  say();
})();
}catch(e){console.warn(e)}

/* ============================================================
   2. 예상하기 · 정답 보기 전에는 그래프를 그리지 않는다 (축만)
   ============================================================ */
try{
(function(){
  var cv=$('#gdrawCv');if(!cv)return;
  var W=1120,H=760,sc=$('#sc-draw'),a=0,shown=false,t0=0;
  figLoop('sc-draw',cv,W,H,function(c,dt,t){
    var on=sc.classList.contains('show-ans');
    if(on&&!shown){shown=true;t0=t}
    if(!on&&shown){shown=false;a=0}
    if(on)a=Math.min(1,a+dt*.45);
    bgFig(c,W,H);
    EEOhm.drawGraph(c,170,80,800,520,{xmax:6,ymax:1.2,xstep:1,ystep:.2,fs:28,series:[
      {col:CYN,pts:[[0,0],[6,.6]],line:a,nodots:true},
      {col:PNK,pts:[[0,0],[6,1.2]],line:a,nodots:true}]});
    if(a>.95){pill(c,'긴 니크롬선',830,330,CYN,26);pill(c,'짧은 니크롬선',780,170,PNK,26)}
  },{enter:function(){a=0;shown=false}});
})();
}catch(e){console.warn(e)}

/* ============================================================
   3. 탐구 · 전압을 바꾸며 전류 측정 (ohm-core)
   ============================================================ */
try{
(function(){
  var cv=$('#benchCv');if(!cv)return;
  var core=EEOhm.createBench(),W=core.W,H=core.H,msg=$('#benchMsg'),log=$('#benchLog'),rows={},drag=false;
  cv.style.touchAction='none';
  var NAME={long:'긴 니크롬선',short:'짧은 니크롬선'},COLS={long:CYN,short:PNK},seenDrag=false;
  function say(s){if(msg.innerHTML!==s)msg.innerHTML=s}
  function row(w){
    if(rows[w])return rows[w];
    var d=document.createElement('div');d.innerHTML='<div class="mid" style="font-size:21px;color:'+COLS[w]+'">'+NAME[w]+'</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px"></div>';
    log.appendChild(d);rows[w]=d.lastChild;return rows[w];
  }
  function chip(w,V,I){var s=document.createElement('span');s.className='mid';s.style.cssText='font-size:19px;padding:3px 10px;border-radius:10px;background:rgba(255,255,255,.08);white-space:nowrap';s.textContent=V.toFixed(1)+' V → '+I.toFixed(2)+' A';row(w).appendChild(s)}
  function syncBtns(){var w=core.info().wire;$$('#benchWire button').forEach(function(b){b.classList.toggle('sel',b.dataset.w===w)})}
  function reset(){core.reset();log.innerHTML='';rows={};seenDrag=false;syncBtns();say('전압이 0이라서 전류가 흐르지 않아요. 손잡이를 끌어 올려 보세요.')}
  figLoop('sc-bench',cv,W,H,function(c,dt){
    core.step(dt);core.draw(c);
    var i=core.info();
    if(i.drag)seenDrag=true;
    if(seenDrag&&i.V>0.05&&!i.drag&&msg.dataset.k!=='m'){}
  },{enter:reset});
  function onMsg(){var i=core.info();say('전압 <b>'+i.V.toFixed(1)+' V</b> · 전류 <b>'+i.I.toFixed(2)+' A</b><br>기록하기를 눌러 그래프에 점을 찍어요.')}
  cv.addEventListener('pointerdown',function(e){var p=toCv(cv,e,W,H);if(core.down(p.x,p.y)){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}onMsg()}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=toCv(cv,e,W,H);core.move(p.x,p.y);onMsg()});
  function end(){drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $$('#benchWire button').forEach(function(b){b.addEventListener('click',function(){
    if(core.setWire(b.dataset.w)){syncBtns();say(NAME[b.dataset.w]+'으로 바꿨어요. 전압을 올려 측정해 보세요.')}
    else say('먼저 <b>전압을 0</b>으로 낮춘 뒤에 니크롬선을 바꿔요.');
  })});
  $('#benchRec').addEventListener('click',function(){
    var i=core.info(),r=core.record();
    if(r==='ok'){chip(i.wire,i.V,i.I);say('<b>'+NAME[i.wire]+'</b> '+i.V.toFixed(1)+' V일 때 '+i.I.toFixed(2)+' A를 기록했어요.')}
    else if(r==='again')say('이미 기록한 전압이에요. 전압을 바꿔 다시 측정해 보세요.');
    else say('전압이 0이면 전류도 0이에요. 전압을 올려 보세요.');
  });
  $('#benchZero').addEventListener('click',function(){core.zero();say('전압을 0으로 낮췄어요. 니크롬선을 바꿀 수 있어요.')});
  $('#benchRe').addEventListener('click',reset);
  window.__ee4={bench:core};
})();
}catch(e){console.warn(e)}

/* ============================================================
   4. 결과 · 그래프 해석 (data-s 1~4)
   ============================================================ */
try{
(function(){
  var cv=$('#resCv');if(!cv)return;
  var W=1120,H=760,sc=$('#sc-result'),S={l:0,s:0,v3:0,dbl:0};
  var GX=170,GY=80,GW=800,GH=520,XM=6,YM=1.2;
  function X(v){return GX+GW*v/XM}function Y(i){return GY+GH-GH*i/YM}
  figLoop('sc-result',cv,W,H,function(c,dt){
    var s=stepOf(sc);function ease(v,tg,r){return v+(tg-v)*Math.min(1,dt*r)}
    S.l=Math.min(1,S.l+(s>=1?dt*.7:-dt*2));S.l=Math.max(0,S.l);
    S.s=Math.min(1,S.s+(s>=2?dt*.7:-dt*2));S.s=Math.max(0,S.s);
    S.v3=ease(S.v3,s>=3?1:0,3);S.dbl=ease(S.dbl,s>=4?1:0,3);
    bgFig(c,W,H);
    var L=[],Sh=[];for(var v=1;v<=6;v++){L.push([v,v/10]);Sh.push([v,v/5])}
    EEOhm.drawGraph(c,GX,GY,GW,GH,{xmax:XM,ymax:YM,xstep:1,ystep:.2,fs:28,series:[
      {col:CYN,pts:S.l>0?L.concat([[0,0]]):[],line:S.l},{col:PNK,pts:S.s>0?Sh.concat([[0,0]]):[],line:S.s}]});
    if(S.l>.98)pill(c,'긴 니크롬선',X(6)-20,Y(.6)+54,CYN,24);
    if(S.s>.98)pill(c,'짧은 니크롬선',X(4.9)-40,Y(.98)-34,PNK,24);
    if(S.v3>.02){
      c.save();c.globalAlpha=S.v3;
      c.setLineDash([9,9]);c.strokeStyle='rgba(255,214,10,.85)';c.lineWidth=3;
      c.beginPath();c.moveTo(X(3),Y(0));c.lineTo(X(3),Y(.6));c.stroke();
      c.beginPath();c.moveTo(GX,Y(.3));c.lineTo(X(3),Y(.3));c.moveTo(GX,Y(.6));c.lineTo(X(3),Y(.6));c.stroke();c.setLineDash([]);
      pill(c,'3 V',X(3),Y(0)-14,YEL,22);
      pill(c,'0.30 A',GX+100,Y(.3)+9,CYN,22);pill(c,'0.60 A',GX+100,Y(.6)+9,PNK,22);
      c.restore();
    }
    if(S.dbl>.02){
      c.save();c.globalAlpha=S.dbl;
      c.setLineDash([9,9]);c.strokeStyle='rgba(48,209,88,.85)';c.lineWidth=3;
      [2,4].forEach(function(v){c.beginPath();c.moveTo(X(v),Y(0));c.lineTo(X(v),Y(v/10));c.stroke();c.beginPath();c.moveTo(GX,Y(v/10));c.lineTo(X(v),Y(v/10));c.stroke()});c.setLineDash([]);
      pill(c,'2 V → 4 V : 2배',(X(2)+X(4))/2,Y(0)-48,GRN,22);
      pill(c,'0.2 A → 0.4 A : 2배',X(4)+150,Y(.4)+66,GRN,22);
      c.restore();
    }
  },{enter:function(){S.l=S.s=S.v3=S.dbl=0}});
})();
}catch(e){console.warn(e)}

/* ============================================================
   5. 저항이 생기는 까닭 · 도선 속 전자와 원자 (data-s 1~3)
   ============================================================ */
try{
(function(){
  var cv=$('#resistCv');if(!cv)return;
  var W=1120,H=760,sc=$('#sc-resist'),mA=EEOhm.createMicro({w:330,h:110,len:330,volt:3}),mB=EEOhm.createMicro({w:660,h:110,len:660,volt:3}),r=0,sm2=0,db=[0,0];
  function ease(v,tg,dt,rt){return v+(tg-v)*Math.min(1,dt*rt)}
  figLoop('sc-resist',cv,W,H,function(c,dt,t){
    var s=stepOf(sc);r=ease(r,s>=2?1:0,dt,3);sm2=ease(sm2,s>=3?1:0,dt,3);
    mA.step(dt);mB.step(dt);
    var sa=mA.stats().drift,sb=mB.stats().drift;db[0]=ease(db[0],sa,dt,2);db[1]=ease(db[1],sb,dt,2);
    bgFig(c,W,H);
    /* 한 줄 (1단계까지) → 두 줄 (2단계 이후) */
    var k=1-r;
    if(k>.02){
      c.save();c.globalAlpha=k;c.translate(296,250);c.scale(1.6,1.6);mA.draw(c,0,0);c.restore();
      c.save();c.globalAlpha=k;
      txt2(c,'(−)극 쪽',296,236,'#3FA9FF',24,'left');txt2(c,'(+)극 쪽',296+528,236,'#FF6A3D',24,'right');
      arr2(c,296+170,236-8,296+360,236-8,CYN,6);
      c.restore();
      if(s>=1){c.save();pill(c,'전자(−) : 이동해요',296+130,250+176+52,CYN,23);pill(c,'원자 : 제자리에서 떨어요',296+410,250+176+52,'#FF6A3D',23);
        pill(c,'노란 원 : 충돌',296+264,250+176+112,YEL,23);c.restore()}
    }
    if(r>.02){
      c.save();c.globalAlpha=r;
      txt2(c,'짧은 니크롬선',100,150,PNK,26,'left');mA.draw(c,100,170);
      txt2(c,'긴 니크롬선',100,370,CYN,26,'left');mB.draw(c,100,390);
      txt2(c,'(−)극 쪽',100,325,'#3FA9FF',22,'left');txt2(c,'(+)극 쪽',430,325,'#FF6A3D',22,'right');
      txt2(c,'같은 전압 3 V',100,560,'#E6EDF5',26,'left');
      /* 전자가 한쪽으로 가는 평균 빠르기 */
      var bx=800,bw=240,mx=Math.max(60,db[0],db[1]);
      txt2(c,'전자가 한쪽으로 가는',bx+bw/2,118,'#cfd8e2',22);txt2(c,'평균 빠르기',bx+bw/2,148,'#cfd8e2',22);
      [[db[0],PNK,215,'짧은 선'],[db[1],CYN,435,'긴 선']].forEach(function(q){
        c.fillStyle='rgba(255,255,255,.07)';c.beginPath();c.roundRect(bx,q[2],bw,34,10);c.fill();
        c.fillStyle=q[1];c.beginPath();c.roundRect(bx,q[2],Math.max(8,bw*Math.max(0,q[0])/(1.15*Math.max(25,mx))),34,10);c.fill();
        txt2(c,q[3],bx,q[2]-8,q[1],22,'left');
      });
      c.restore();
    }
    if(sm2>.02){c.save();c.globalAlpha=sm2;pill(c,'저항 : 작아요',100+330+150,150,PNK,24);pill(c,'저항 : 커요',100+660+10,370,CYN,24);c.restore()}
    txt2(c,'※ 전자의 움직임은 눈에 보이게 실제보다 크게 그렸어요',560,H-26,'rgba(220,228,238,.6)',22);
  },{enter:function(){r=0;sm2=0;mA.reseed();mB.reseed()}});
})();
}catch(e){console.warn(e)}

/* ============================================================
   6. 확인 문제 그림 · 전압-전류 그래프 (라벨은 A, B 뿐)
   ============================================================ */
try{
(function(){
  var sv=$('#qgraphSvg');if(!sv)return;
  var W=1120,H=300,cv=document.createElement('canvas');
  cv.className=sv.getAttribute('class')||'abs';cv.style.cssText=sv.getAttribute('style')||'';
  sv.parentNode.replaceChild(cv,sv);cv.id='qgraphSvg';
  figLoop('sc-q-graph',cv,W,H,function(c){
    c.clearRect(0,0,W,H);
    var gx=190,gy=46,gw=780,gh=170;
    EEOhm.drawGraph(c,gx,gy,gw,gh,{xmax:6,ymax:1.2,xstep:1,ystep:.4,fs:21,series:[
      {col:PNK,pts:[[0,0],[1,.2],[2,.4],[3,.6],[4,.8],[5,1],[6,1.2]]},{col:CYN,pts:[[0,0],[1,.1],[2,.2],[3,.3],[4,.4],[5,.5],[6,.6]]}]});
    pill(c,'A',gx+gw+44,gy+6,PNK,26);pill(c,'B',gx+gw+44,gy+gh-gh*.6/1.2+6,CYN,26);
  });
})();
}catch(e){console.warn(e)}

/* ---------- 표지 모션: 전지를 하나씩 더 연결하면 전구가 밝아진다 ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05090f');g.addColorStop(1,'#0b1624');c.fillStyle=g;c.fillRect(0,0,W,H);
  sparkles(c,W,H,t,40,'#8fd0ff',9);
  var T=t%9,n=T<3?1:T<6?2:3;
  c.save();c.translate(800,-30);c.scale(.95,.95);bulbFig(c,n,t*30*n);c.restore();
};

/* ---------- 정리 카드 안의 모션 (496×300) ---------- */
(function(){
  var mB=EEOhm.createMicro({w:420,h:96,len:420,volt:3}),mS=EEOhm.createMicro({w:210,h:64,len:210,volt:3}),mL=EEOhm.createMicro({w:420,h:64,len:420,volt:3}),lt=[0,0,0];
  function tick(i,t){var d=Math.min(.05,Math.max(0,t-lt[i]));if(t<lt[i])d=.016;lt[i]=t;return d}
  function A(c,W,H,t){
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    var T=t%8,f=ph(T,.4,3.6),a=1-ph(T,7,7.6);
    c.save();c.globalAlpha=a;
    var gx=84,gy=40,gw=360,gh=180;
    EEOhm.drawGraph(c,gx,gy,gw,gh,{xmax:6,ymax:1.2,xstep:2,ystep:.4,fs:17,series:[{col:CYN,pts:[[0,0],[6,.6]],line:f,nodots:true}]});
    var q=ph(T,3.6,4.4);c.globalAlpha=a*q;
    pill(c,'전압 2배 → 전류 2배',W/2+20,gy-8,GRN,21);
    c.restore();
  }
  function B(c,W,H,t){
    mB.step(tick(1,t));c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    mB.draw(c,38,70);
    label(c,'전자(−)가 원자와 충돌 → 저항',W/2,50,YEL,22);
    label(c,'(−)극 쪽',38,206,'#3FA9FF',19,'left');label(c,'(+)극 쪽',458,206,'#FF6A3D',19,'right');
    label(c,'저항의 단위 : Ω (옴)',W/2,260,'#E6EDF5',23);
  }
  function Cf(c,W,H,t){
    mS.step(tick(2,t));mL.step(tick(0,t));c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    mS.draw(c,38,30);label(c,'짧은 선 : 저항 작음 · 전류 큼',W/2,128,PNK,20);
    mL.draw(c,38,166);label(c,'긴 선 : 저항 큼 · 전류 작음',W/2,264,CYN,20);
  }
  END=[A,B,Cf];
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
