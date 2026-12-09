/* ============================================================
   전기 3차시 공통 도구 (2차시와 같은 규칙)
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
   전기 3차시 「전류와 전압」 · 장면 그림과 시뮬레이션
   - 시계(도입) · 전기 회로 시뮬레이션 · 전류의 방향 · 물의 흐름 비유
   - 회로의 물리는 circuit-core.js (교사용·학생용 공통)
   약속: 원자핵(+)은 제자리 · 움직이는 것은 자유 전자(−)뿐 · 전자 개수는 늘거나 줄지 않는다
   ============================================================ */
var PUR='#BF5AF2',GRN='#30D158',YEL='#FFD60A',PNK='#FF6FA8',GRY='#C9D3DE';
function drawCirc(c,core,tx,ty,sc){c.save();c.translate(tx,ty);c.scale(sc,sc);core.draw(c);c.restore()}
function mkCore(look){var k=EECirc.createCircuit();k.setLook(look||{});return k}

/* ---------- 물의 흐름 모형 (로컬 540×365) ---------- */
var WL=1260;
function wpos(s){
  s=((s%WL)+WL)%WL;
  if(s<230)return [70,300-s];
  if(s<630)return [70+(s-230),70];
  if(s<860)return [470,70+(s-630)];
  return [470-(s-860),300];
}
function waterFig(c,ox,oy,t,o){
  var fl=o.flow==null?1:o.flow,ph0=o.ph||0;
  c.save();c.translate(ox,oy);
  c.lineJoin='round';c.lineCap='butt';
  function loop(){c.beginPath();c.moveTo(70,300);c.lineTo(70,70);c.lineTo(470,70);c.lineTo(470,300);c.closePath()}
  loop();c.strokeStyle='rgba(176,200,226,.65)';c.lineWidth=40;c.stroke();
  loop();c.strokeStyle='#14283a';c.lineWidth=34;c.stroke();
  loop();c.strokeStyle='rgba(60,150,255,.22)';c.lineWidth=30;c.stroke();
  /* 물방울 */
  for(var i=0;i<34;i++){var p=wpos(i*WL/34+ph0),jx=Math.sin(i*5.3)*5,jy=Math.cos(i*4.1)*5;
    c.beginPath();c.arc(p[0]+jx,p[1]+jy,7,0,6.2832);c.fillStyle='#5CC0FF';c.fill();
    c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.arc(p[0]+jx-2,p[1]+jy-2,2.2,0,6.2832);c.fill()}
  /* 펌프 */
  var py=185;
  c.save();c.translate(70,py);
  var pg=c.createLinearGradient(-42,0,42,0);pg.addColorStop(0,'#3a4a60');pg.addColorStop(.5,'#52667f');pg.addColorStop(1,'#2e3c50');
  c.beginPath();c.roundRect(-42,-56,84,112,18);c.fillStyle=pg;c.fill();c.strokeStyle='rgba(190,215,240,.8)';c.lineWidth=4;c.stroke();
  c.beginPath();c.arc(0,0,30,0,6.2832);c.fillStyle='#14283a';c.fill();c.strokeStyle='rgba(190,215,240,.55)';c.lineWidth=3;c.stroke();
  c.save();c.rotate(ph0*.05);c.strokeStyle='#9fd6ff';c.lineWidth=7;c.lineCap='round';
  for(var b=0;b<4;b++){c.rotate(1.5708);c.beginPath();c.moveTo(0,0);c.lineTo(0,-23);c.stroke()}
  c.restore();
  c.fillStyle='#9fd6ff';c.beginPath();c.moveTo(0,-46);c.lineTo(-10,-34);c.lineTo(10,-34);c.fill();
  c.restore();
  /* 물레방아 */
  var wy=185;
  c.save();c.translate(470,wy);
  c.beginPath();c.arc(0,0,48,0,6.2832);c.fillStyle='rgba(20,34,50,.55)';c.fill();c.strokeStyle='#c9a36a';c.lineWidth=6;c.stroke();
  c.rotate(ph0*.03);
  for(var k=0;k<8;k++){c.rotate(.7854);c.strokeStyle='#b38650';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,-46);c.stroke();
    c.fillStyle='#d9b27a';c.beginPath();c.roundRect(-9,-60,18,22,3);c.fill();c.strokeStyle='rgba(60,40,10,.5)';c.lineWidth=2;c.stroke()}
  c.beginPath();c.arc(0,0,10,0,6.2832);c.fillStyle='#e6c28a';c.fill();
  c.restore();
  /* 높이 차 */
  if(o.h>0.01){
    c.save();c.globalAlpha=o.h;
    c.setLineDash([8,8]);c.strokeStyle='rgba(48,209,88,.7)';c.lineWidth=2.5;
    c.beginPath();c.moveTo(205,92);c.lineTo(335,92);c.moveTo(205,278);c.lineTo(335,278);c.stroke();c.setLineDash([]);
    arr2(c,270,185,270,92,GRN,6);arr2(c,270,185,270,278,GRN,6);
    if(!o.nolabel)pill(c,'높이 차',270,193,GRN,24);
    c.restore();
  }
  c.restore();
}

/* ============================================================
   1. 도입 · 시계 (전지를 빼면 멈춘다)
   ============================================================ */
try{
(function(){
  var cv=$('#clockCv');if(!cv)return;
  var W=1120,H=760,sc=$('#sc-clock'),btn=$('#clkBtn'),msg=$('#clkMsg');
  var inn=true,bx=0,tm=10*3600+8*60+30,lastTick=0,moved=false;
  function say(s){if(msg.textContent!==s)msg.textContent=s}
  btn.addEventListener('click',function(){
    inn=!inn;moved=true;btn.textContent=inn?'전지 빼기':'전지 끼우기';
    say(inn?'전지를 끼우자 시계가 다시 움직여요.':'전지를 빼자 시계가 멈췄어요.');
  });
  figLoop('sc-clock',cv,W,H,function(c,dt,t){
    bx+=((inn?0:1)-bx)*Math.min(1,dt*5);
    if(inn&&bx<.05)tm+=dt;
    bgFig(c,W,H);
    var cx=470,cy=330,R=250;
    /* 벽시계 */
    var g=c.createRadialGradient(cx-60,cy-70,30,cx,cy,R+30);g.addColorStop(0,'#f6f7f9');g.addColorStop(1,'#d9dde3');
    c.beginPath();c.arc(cx,cy,R+22,0,6.2832);c.fillStyle='#2b3645';c.fill();
    c.beginPath();c.arc(cx,cy,R,0,6.2832);c.fillStyle=g;c.fill();
    c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=3;c.stroke();
    for(var i=0;i<60;i++){var a=i/60*6.2832-1.5708,big=i%5===0;c.strokeStyle=big?'#1d2733':'rgba(29,39,51,.55)';c.lineWidth=big?7:3;c.beginPath();c.moveTo(cx+Math.cos(a)*(R-(big?34:20)),cy+Math.sin(a)*(R-(big?34:20)));c.lineTo(cx+Math.cos(a)*(R-8),cy+Math.sin(a)*(R-8));c.stroke()}
    for(var n=1;n<=12;n++){var an=n/12*6.2832-1.5708;txt2(c,String(n),cx+Math.cos(an)*(R-68),cy+Math.sin(an)*(R-68)+13,'#1d2733',38)}
    var hh=(tm/3600)%12,mm=(tm/60)%60,ss=Math.floor(tm%60);
    function hand(a,len,w,col){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(cx-Math.cos(a)*len*.16,cy-Math.sin(a)*len*.16);c.lineTo(cx+Math.cos(a)*len,cy+Math.sin(a)*len);c.stroke()}
    hand(hh/12*6.2832-1.5708,R*.5,12,'#1d2733');hand(mm/60*6.2832-1.5708,R*.76,8,'#1d2733');hand(ss/60*6.2832-1.5708,R*.84,4,'#d4351c');
    c.beginPath();c.arc(cx,cy,12,0,6.2832);c.fillStyle='#1d2733';c.fill();
    /* 전지 칸 (시계 아래) */
    var ty=cy+R+84;
    c.beginPath();c.roundRect(cx-180,ty-42,360,84,16);c.fillStyle='rgba(255,255,255,.06)';c.fill();c.strokeStyle='rgba(190,215,240,.5)';c.lineWidth=3;c.setLineDash([10,8]);c.stroke();c.setLineDash([]);
    txt2(c,'전지 칸',cx-190,ty-52,'#9aa7b6',22,'right');
    /* 전지 : 칸 안 ↔ 오른쪽 밖 */
    var bxx=cx-120+bx*(820-(cx-120)),byy=ty-bx*70;
    c.save();c.translate(bxx,byy);
    var bg=c.createLinearGradient(0,-26,0,26);bg.addColorStop(0,'#59d0ff');bg.addColorStop(.18,'#2f7bd3');bg.addColorStop(1,'#1c4f94');
    c.beginPath();c.roundRect(0,-26,230,52,10);c.fillStyle=bg;c.fill();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=2.5;c.stroke();
    c.beginPath();c.roundRect(230,-11,16,22,4);c.fillStyle='#b9c6d4';c.fill();
    c.fillStyle='#e8eef5';c.fillRect(0,-26,34,52);c.fillStyle='#cfd8e2';c.fillRect(0,-26,34,52);
    txt2(c,'−',17,11,'#14283a',34);txt2(c,'+',204,11,'#fff',34);
    txt2(c,'건전지',117,9,'#fff',24);
    c.restore();
  });
})();
}catch(e){console.warn(e)}

/* ============================================================
   2. 예상하기 · 정답 보기 전에는 전자도 원자핵도 그리지 않는다
   ============================================================ */
try{
(function(){
  var cv=$('#drawCv');if(!cv)return;
  var W=1120,H=760,sc=$('#sc-draw'),core=mkCore({hud:false}),shown=false,t0=0,a=0;
  function init(){core.reset();core.setLook({hud:false});core.setAtoms(0);a=0;shown=false}
  init();
  figLoop('sc-draw',cv,W,H,function(c,dt,t){
    var on=sc.classList.contains('show-ans');
    if(on&&!shown){shown=true;t0=t}
    if(!on&&shown)init();
    a+=((on?1:0)-a)*Math.min(1,dt*3);core.setAtoms(a);
    if(on&&t-t0>1.4)core.setClosed(true);
    if(on&&t-t0>3.2)core.setArrows(true,false);
    core.step(dt);core.draw(c);
  },{enter:init});
})();
}catch(e){console.warn(e)}

/* ============================================================
   3. 해 보기 · 전기 회로 시뮬레이션 (circuit-core)
   ============================================================ */
try{
(function(){
  var cv=$('#cirCv');if(!cv)return;
  var core=EECirc.createCircuit(),W=core.W,H=core.H,msg=$('#cirMsg'),log=null,logged={open:false,closed:false,flipped:false},everClosed=false;
  var sw=$('#cirSw');
  cv.style.touchAction='none';
  function say(s){if(msg.textContent!==s)msg.textContent=s}
  function addLog(key,html){logged[key]=true;return;logged[key]=true;var d=document.createElement('div');d.className='mid';d.style.cssText='font-size:22px;line-height:1.4;padding:8px 12px;border-radius:12px;background:rgba(255,255,255,.07);animation:logIn .5s ease';d.innerHTML=html;log.appendChild(d)}
  var tOpen=0,tClosed=0,tFlip=0;
  function reset(){core.reset();logged={open:false,closed:false,flipped:false};everClosed=false;tOpen=tClosed=tFlip=0;sw.textContent='스위치 닫기';say('스위치가 열려 있어요. 전선 속 전자를 잘 살펴보세요.')}
  figLoop('sc-circuit',cv,W,H,function(c,dt){
    core.step(dt);core.draw(c);
    var i=core.info();
    sw.textContent=i.closed?'스위치 열기':'스위치 닫기';
    if(i.closed){everClosed=true;tOpen=0;if(i.v>.9)tClosed+=dt;if(i.flips>0&&i.v>.9)tFlip+=dt}
    else{tClosed=0;tFlip=0;if(everClosed)tOpen+=dt}
    /* 내가 직접 조작한 뒤에만, 한 줄씩 쌓인다 */
    if(tClosed>1.2)addLog('closed','<b>스위치를 닫았어요</b> 전자가 전지의 <b style="color:#FF8A65">(+)극</b> 쪽으로 일정하게 이동 → 전류가 <b style="color:#FFD60A">흘러요</b>, 전구에 불이 켜져요');
    if(logged.closed&&tFlip>1.2)addLog('flipped','<b>전지 방향을 바꿨어요</b> 전자의 이동 방향도 <b style="color:#FFD60A">반대</b>로 바뀌어요');
    if(logged.closed&&tOpen>1.2)addLog('open','<b>스위치를 열었어요</b> 전자가 불규칙하게 움직여요 → 전류가 <b style="color:#FFD60A">흐르지 않아요</b>, 전구가 꺼져요');
    if(!i.closed)say(everClosed?'스위치를 열면 전자가 다시 불규칙하게 움직이고 전구는 꺼져요.':'스위치가 열려 있어요. 전선 속 전자를 잘 살펴보세요.');
    else if(i.v<.9)say('스위치를 닫았어요. 전자가 움직이기 시작해요.');
    else if(i.flips>0)say('전지 방향을 바꿨어요. 전자는 이제 바뀐 (+)극 쪽으로 이동해요.');
    else say('전자가 일정한 방향으로 이동해요. 전지의 (+)극 쪽으로 가요.');
  });
  cv.addEventListener('pointerdown',function(e){var p=toCv(cv,e,W,H);if(core.down(p.x,p.y))e.preventDefault()});
  sw.addEventListener('click',function(){core.toggle()});
  $('#cirFlip').addEventListener('click',function(){core.flip()});
  $('#cirRe').addEventListener('click',reset);
  window.__ee3={circuit:core};
})();
}catch(e){console.warn(e)}

/* ============================================================
   4. 원리 · 전류의 방향 (data-s 1~4)
   ============================================================ */
try{
(function(){
  var cv=$('#dirCv');if(!cv)return;
  var W=1120,H=760,sc=$('#sc-dir'),core=mkCore({hud:false}),flipped=false;
  function init(){core.reset();core.setLook({hud:false});core.setClosed(true);flipped=false}
  init();
  figLoop('sc-dir',cv,W,H,function(c,dt){
    var s=stepOf(sc);
    core.setArrows(s>=1,s>=2);
    var want=s>=4;if(want!==flipped){core.flip();flipped=want}
    core.step(dt);core.draw(c);
  },{enter:init});
})();
}catch(e){console.warn(e)}

/* ============================================================
   5. 원리 · 전압과 물의 흐름 비유 (data-s 1~4)
   ============================================================ */
try{
(function(){
  var cv=$('#wtrCv');if(!cv)return;
  var W=1120,H=760,sc=$('#sc-water'),core=mkCore({hud:false,bg:false,labels:false}),S={sp:0,h:0,pr:0,ph:0};
  core.setClosed(true);
  var CS=.64,OY=190,CTY=OY+70-210*CS,CTX=470;
  function P(x,y){return [CTX+x*CS,CTY+y*CS]}
  function init(){S.sp=0;S.h=0;S.pr=0;S.ph=0;core.reset();core.setLook({hud:false,bg:false,labels:false});core.setClosed(true)}
  figLoop('sc-water',cv,W,H,function(c,dt,t){
    var s=stepOf(sc);function ease(v,tg,r){return v+(tg-v)*Math.min(1,dt*r)}
    S.sp=ease(S.sp,s>=2?1:0,2.4);S.h=1;S.pr=1;S.ph+=dt*120;
    S.pa=S.pa||[0,0,0,0,0];for(var k=0;k<5;k++)S.pa[k]=ease(S.pa[k],s>=3+k?1:0,4);
    core.step(dt);
    bgFig(c,W,H);
    var ox=-6+(1-S.sp)*330;
    waterFig(c,ox,OY,t,{ph:S.ph,h:S.h});
    if(S.sp>.02){c.save();c.globalAlpha=S.sp;drawCirc(c,core,CTX,CTY,CS);c.restore()}
    var act=s>=3&&s<=7?s-3:-1,HL='rgba(255,255,255,.2)';
    /* 물 쪽 이름표는 한꺼번에 · 전기 회로 쪽 이름표는 하나씩 (지금 짚는 것은 짝꿍 물 이름표가 밝아진다) */
    if(S.pr>.02){
      c.save();c.globalAlpha=S.pr;
      var wy=OY+262;
      arr2(c,ox+360,wy,ox+180,wy,YEL,7);
      pill(c,'물의 흐름',ox+270,OY+345,YEL,24,act===2?HL:null);
      pill(c,'펌프',ox+170,OY+130,PUR,24,act===0?HL:null);
      pill(c,'물레방아',ox+372,OY+130,PNK,24,act===3?HL:null);
      pill(c,'수도관',ox+270,OY+34,GRY,24,act===4?HL:null);
      c.restore();
    }
    var cxc=CTX+560*CS,P1=P(560,570-60),pb=P(560,570+16),pk=P(190+150,380),pl=P(930-160,390),pw=P(190+130,210-48),pv=P(560,300);
    if(S.pa[0]>.02){c.save();c.globalAlpha=S.pa[0];pill(c,'전지',pk[0],pk[1]+8,PUR,24);c.restore()}
    if(S.pa[1]>.02){c.save();c.globalAlpha=S.pa[1];pill(c,'전압',pv[0],pv[1],GRN,24);c.restore()}
    if(S.pa[2]>.02){c.save();c.globalAlpha=S.pa[2];arr2(c,P1[0]+90,P1[1],P1[0]-90,P1[1],YEL,6);pill(c,'전류',pb[0],pb[1]+34,YEL,24);c.restore()}
    if(S.pa[3]>.02){c.save();c.globalAlpha=S.pa[3];pill(c,'전구',pl[0],pl[1]+8,PNK,24);c.restore()}
    if(S.pa[4]>.02){c.save();c.globalAlpha=S.pa[4];pill(c,'전선',pw[0],pw[1],GRY,24);c.restore()}
    /* 제목 : 물의 흐름 / 전기 회로 · 그 아래 가운데에 지금 짚는 짝꿍 */
    txt2(c,'물의 흐름',ox+270,OY-30,'#9fd6ff',34);
    if(S.sp>.05){c.save();c.globalAlpha=S.sp;txt2(c,'전기 회로',cxc,OY-30,'#FFE27A',34);c.restore()}
    var PR=[['펌프','전지',PUR],['높이 차','전압',GRN],['물의 흐름','전류',YEL],['물레방아','전구',PNK],['수도관','전선',GRY]];
    for(var q=0;q<5;q++){
      var al=S.pa[q]*(q<4?1-Math.min(1,Math.max(0,S.pa[q+1])):1);
      if(al>.02){c.save();c.globalAlpha=al;
        pill(c,PR[q][0],ox+270,OY+470,PR[q][2],32);
        pill(c,PR[q][1],cxc,OY+470,PR[q][2],32);
        arr2(c,ox+270+150,OY+462,cxc-130,OY+462,'rgba(255,255,255,.55)',5);
        c.restore()}
    }
  },{enter:init});
})();
}catch(e){console.warn(e)}

/* ============================================================
   6. 확인 문제 그림 · 전류의 방향 (아무 화살표 없이 → 정답 보기에서 화살표)
   ============================================================ */
try{
(function(){
  var sv=$('#qflowSvg');if(!sv)return;
  var W=1120,H=262,cv=document.createElement('canvas');
  cv.className=sv.getAttribute('class')||'abs';cv.style.cssText=sv.getAttribute('style')||'';
  sv.parentNode.replaceChild(cv,sv);cv.id='qflowSvg';
  var sc=$('#sc-q-flow'),core=mkCore({hud:false,bg:false,labels:false}),rv=0,CS=.46;
  core.setClosed(true);
  var TX=W/2-560*CS,TY=-20;
  function P(x,y){return [TX+x*CS,TY+y*CS]}
  figLoop('sc-q-flow',cv,W,H,function(c,dt,t){
    var on=sc.classList.contains('show-ans');
    rv+=((on?1:0)-rv)*Math.min(1,dt*2.2);
    core.step(dt);c.clearRect(0,0,W,H);
    drawCirc(c,core,TX,TY,CS);
    if(rv>.02){
      c.save();c.globalAlpha=rv;
      var e1=P(680,272),e2=P(440,272),i1=P(440,148),i2=P(680,148);
      arr2(c,e1[0],e1[1],e2[0],e2[1],'#64D2FF',6);pill(c,'전자의 이동 방향',(e1[0]+e2[0])/2,e1[1]+40,'#64D2FF',21);
      arr2(c,i1[0],i1[1],i2[0],i2[1],YEL,6);pill(c,'전류의 방향',(i1[0]+i2[0])/2,i1[1]-16,YEL,21);
      c.restore();
    }
  });
})();
}catch(e){console.warn(e)}

/* ---------- 표지 모션: 스위치를 닫으면 전자가 흐르고 전구가 켜진다 ---------- */
(function(){
  var cc=mkCore({hud:false,bg:false,labels:false}),lt=0;
  COVER=function(c,W,H,t){
    var dt=Math.min(.05,Math.max(0,t-lt));lt=t;
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05090f');g.addColorStop(1,'#0b1624');c.fillStyle=g;c.fillRect(0,0,W,H);
    sparkles(c,W,H,t,40,'#8fd0ff',9);
    var T=t%9;cc.setClosed(T>2.4&&T<7.2);cc.step(dt);
    var sc=.9,tx=880,ty=-10;
    drawCirc(c,cc,tx,ty,sc);
    var on=cc.info().closed;
    label(c,on?'스위치 닫힘':'스위치 열림',tx+560*sc,ty+640*sc+14,on?'#FFD60A':'rgba(220,228,238,.8)',28);
  };
})();

/* ---------- 정리 카드 안의 모션 (496×300) ---------- */
(function(){
  var CY=150,cA=mkCore({hud:false,bg:false,labels:false}),cB=mkCore({hud:false,bg:false,labels:false}),lt=[0,0,0],ph3=0;
  function cyc(t){return t%8}
  function tick(i,t){var d=Math.min(.05,Math.max(0,t-lt[i]));if(t<lt[i])d=.016;lt[i]=t;return d}
  var CS=.4,TX=496/2-560*CS,TY=CY-390*CS+4;
  function A(c,W,H,t){
    var T=cyc(t);cA.setClosed(T>1.2&&T<6.6);cA.step(tick(0,t));
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    drawCirc(c,cA,TX,TY,CS);
    var on=cA.info().v>.5;
    label(c,on?'전자가 일정하게 이동 = 전류':'전자가 불규칙하게 움직여요',W/2,34,on?YEL:'#9aa7b6',23);
  }
  function B(c,W,H,t){
    var T=cyc(t);cB.setClosed(true);cB.step(tick(1,t));
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    drawCirc(c,cB,TX,TY,CS);
    var a=ph(T,.6,1.4)*(1-ph(T,6.6,7.4));
    c.save();c.globalAlpha=a;
    var e1=[TX+680*CS,TY+272*CS],e2=[TX+440*CS,TY+272*CS],i1=[TX+440*CS,TY+148*CS],i2=[TX+680*CS,TY+148*CS];
    arr2(c,e1[0],e1[1],e2[0],e2[1],'#64D2FF',5);arr2(c,i1[0],i1[1],i2[0],i2[1],YEL,5);
    label(c,'전자',e1[0]-(e1[0]-e2[0])/2,e1[1]+30,'#64D2FF',20);
    label(c,'전류',(i1[0]+i2[0])/2,i1[1]-12,YEL,20);
    c.restore();
  }
  function Cf(c,W,H,t){
    ph3+=1.9;var T=cyc(t),h=ph(T,.5,1.3)*(1-ph(T,6.8,7.6));
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    c.save();c.translate(4,62);c.scale(.5,.5);waterFig(c,0,0,t,{ph:t*120,h:h,nolabel:true});c.restore();
    var q=ph(T,1.4,2.4)*(1-ph(T,6.6,7.4));
    c.save();c.globalAlpha=q;
    pill(c,'펌프 = 전지',380,112,PUR,21);pill(c,'높이 차 = 전압',380,172,GRN,21);pill(c,'물의 흐름 = 전류',380,232,YEL,21);
    c.restore();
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
