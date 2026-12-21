/* 물질의 특성 6차시 「밀도·용해도 차를 이용한 혼합물의 분리」 · 장면 그림과 실험 연결
   실험: pr6-core.js 의 PR6.createFunnel (분별 깔때기) · PR6.createPlastic (플라스틱 조각) · PR6.createRecry (질산 칼륨 + 황산 구리(Ⅱ) 녹이고 식혀 거르기)
   과학 약속: 물과 식용유는 섞이지 않고(식용유가 물에 녹지 않음) 밀도가 달라 두 층 — 섞이지 않음 + 밀도 차, 두 까닭을 함께 씀(지도서 오개념 지도).
   분별 깔때기는 마개를 먼저 열고 꼭지를 돌려 아래층부터. 고체 혼합물은 고체를 녹이지 않고 밀도가 두 고체의 중간인 액체에.
   용해도 차: 녹였다 식히면 온도에 따라 용해도가 크게 변하는 물질(질산 칼륨)이 녹을 수 있는 양을 넘어 결정으로 나오고, 조금 섞인 물질(황산 구리(Ⅱ))은 녹아 있어 거름으로 나눔.
   지도서 참고 자료의 「물에 PS가 뜬다」는 지도서 보충 표의 밀도(PS 1.05~1.07)와 맞지 않아 쓰지 않음(물에서는 PP만 뜨고, PS·PET는 소금물로 나눔).
   도입·표지에는 정답 문구를 그리지 않는다. 사람은 그리지 않는다.
   이 차시에서 다루지 않음: 끓는점·녹는점 차 분리(7차시), 「증류」, 재결정·분별 결정 이름과 구별, 석출량 계산, 원심 분리의 원리.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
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
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-funnel','#funnelCv','#funnelLog','#funnelRe',function(){return PR6.createFunnel()});
bindLab('sc-plastic','#plasticCv','#plasticLog','#plasticRe',function(){return PR6.createPlastic()});
bindLab('sc-recry','#recryCv','#recryLog','#recryRe',function(){return PR6.createRecry()});
}catch(e){console.error(e)}

try{
var TAU6=6.2832;
function hs6(i){var s=Math.sin(i*12.9898+4.1414)*43758.5453;return s-Math.floor(s)}
function cl6(v,a,b){return Math.max(a,Math.min(b,v))}
function concept6(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);draw(c,W,H,st,t);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;frame(0)}});
}
/* 시험관 (두 층 / 한 층) · top: 'oil' | 'eth' | null */
function tube6(c,x,by,h,kind,t){var w=56,top=by-h;c.save();c.beginPath();c.moveTo(x-w/2,top);c.lineTo(x-w/2,by-w/2);c.arc(x,by-w/2,w/2,Math.PI,0,true);c.lineTo(x+w/2,top);c.closePath();c.clip();
  var lv=by-h*.78;if(kind==='eth'){c.fillStyle='rgba(170,215,240,.45)';c.fillRect(x-w,lv,2*w,h)}else{var mid=by-h*.42;c.fillStyle='rgba(120,180,240,.5)';c.fillRect(x-w,mid,2*w,h);c.fillStyle='rgba(240,200,70,.65)';c.fillRect(x-w,lv,2*w,mid-lv)}
  c.fillStyle='rgba(225,240,255,.6)';c.fillRect(x-w,lv,2*w,2);c.restore();
  c.strokeStyle='rgba(225,240,255,.9)';c.lineWidth=4;c.beginPath();c.moveTo(x-w/2,top);c.lineTo(x-w/2,by-w/2);c.arc(x,by-w/2,w/2,Math.PI,0,true);c.lineTo(x+w/2,top);c.stroke()}
/* 냄비 (옆에서 자른 모습) · oil: 기름 방울 양(0~1) */
function pot6(c,x,y,w,h,oil,t){var top=y-h;c.fillStyle='#3b414c';rr(c,x-w/2-14,top-10,w+28,22,10);c.fill();
  c.save();c.beginPath();c.moveTo(x-w/2,top);c.lineTo(x-w/2+10,y);c.lineTo(x+w/2-10,y);c.lineTo(x+w/2,top);c.closePath();c.clip();
  var g=c.createLinearGradient(0,top,0,y);g.addColorStop(0,'#c9773a');g.addColorStop(1,'#8a4a20');c.fillStyle=g;c.fillRect(x-w,top+30,2*w,h);
  for(var i=0;i<12;i++){c.fillStyle=['#e7c27a','#7aa35a','#f0e6d2'][i%3];c.beginPath();c.ellipse(x-w/2+30+hs6(i)*(w-60),top+80+hs6(i*3)*(h-110),14,8,hs6(i*5)*3,0,TAU6);c.fill()}
  var n=Math.round(10+60*oil);for(var k=0;k<n;k++){var px=x-w/2+16+hs6(k*7)*(w-32)+Math.sin(t*.8+k)*4,pr=5+9*hs6(k*11)*(.6+oil);PR6.oilDrop(c,px,top+34+Math.sin(t*1.4+k)*1.5,pr)}
  c.restore();c.strokeStyle='#9aa3b0';c.lineWidth=8;c.beginPath();c.moveTo(x-w/2,top);c.lineTo(x-w/2+10,y);c.lineTo(x+w/2-10,y);c.lineTo(x+w/2,top);c.stroke();
  c.strokeStyle='#5a6270';c.lineWidth=10;c.lineCap='round';c.beginPath();c.moveTo(x-w/2-8,top+20);c.lineTo(x-w/2-48,top+10);c.moveTo(x+w/2+8,top+20);c.lineTo(x+w/2+48,top+10);c.stroke();
  PR6.steam(c,x,top-20,t,3,60)}
/* 바다 기름 유출 (배·기름막이) */
function spill6(c,W,H,t,boom){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#7fb6e0');g.addColorStop(.35,'#bfe0f5');g.addColorStop(.36,'#1f5f8f');g.addColorStop(1,'#0c2f4a');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<9;i++){var y=H*.4+i*44;c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=2;c.beginPath();for(var x=0;x<=W;x+=20){var yy=y+Math.sin(x*.02+t+i)*5;x?c.lineTo(x,yy):c.moveTo(x,yy)}c.stroke()}
  c.save();c.beginPath();c.ellipse(W*.55,H*.62,300,90,0,0,TAU6);c.clip();var og=c.createRadialGradient(W*.55,H*.62,10,W*.55,H*.62,300);og.addColorStop(0,'rgba(20,18,14,.95)');og.addColorStop(.7,'rgba(60,50,30,.85)');og.addColorStop(1,'rgba(120,90,160,.35)');c.fillStyle=og;c.fillRect(0,0,W,H);c.restore();
  if(boom){c.strokeStyle='#ffb020';c.lineWidth=10;c.setLineDash([24,8]);c.beginPath();c.ellipse(W*.55,H*.62,330,112,0,0,TAU6);c.stroke();c.setLineDash([])}
  var bx=W*.2+Math.sin(t*.3)*10,by=H*.46;c.fillStyle='#d64040';c.beginPath();c.moveTo(bx-80,by);c.lineTo(bx+80,by);c.lineTo(bx+60,by+30);c.lineTo(bx-60,by+30);c.closePath();c.fill();c.fillStyle='#f2f2f2';c.fillRect(bx-36,by-40,56,40);c.fillStyle='#2b3340';c.fillRect(bx-28,by-32,16,12)}
/* 사금 그릇 · u: 흔든 정도 */
function pan6(c,x,y,u,t){c.fillStyle='#2b3138';c.beginPath();c.ellipse(x,y,250,70,0,0,TAU6);c.fill();c.fillStyle='rgba(120,180,240,.35)';c.beginPath();c.ellipse(x,y-6,220,56,0,0,TAU6);c.fill();
  var ns=Math.round(80*(1-u));for(var i=0;i<ns;i++){var a=hs6(i)*TAU6+t*.6*(u<1?1:0),r=60+hs6(i*3)*140;c.fillStyle=['#c9b38a','#a8946e','#d8c7a0'][i%3];c.beginPath();c.arc(x+Math.cos(a)*r,y-6+Math.sin(a)*r*.25,3.5,0,TAU6);c.fill()}
  for(var k=0;k<9;k++){var gx=x-40+hs6(k*7)*80,gy=y+4+hs6(k*5)*14;c.fillStyle='#ffd24a';c.beginPath();c.ellipse(gx,gy,5,3,hs6(k)*3,0,TAU6);c.fill();c.fillStyle='rgba(255,255,255,.8)';c.fillRect(gx-1,gy-2,2,2)}
  if(u>0){for(var j=0;j<20;j++){var v=(t*.7+hs6(j))%1;c.fillStyle='rgba(200,180,140,'+(.7*(1-v))+')';c.beginPath();c.arc(x+230+v*120,y-10+Math.sin(j)*20+v*40,3,0,TAU6);c.fill()}}}
/* 달걀 */
function egg6(c,x,y,s,old){var EW=70*s,EH=92*s,g=c.createRadialGradient(x-EW*.2,y-EH*.25,4,x,y,EH*.7);g.addColorStop(0,'#fff8ea');g.addColorStop(.6,'#f1dcc0');g.addColorStop(1,'#c9a988');c.fillStyle=g;c.beginPath();
  for(var a=0;a<=40;a++){var u=a/40*TAU6,ex=Math.sin(u)*EW/2*(1-.12*Math.cos(u)),ey=-Math.cos(u)*EH/2;a?c.lineTo(x+ex,y+ey):c.moveTo(x+ex,y+ey)}c.closePath();c.fill();c.strokeStyle='rgba(120,90,60,.6)';c.lineWidth=2;c.stroke();
  c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(x,y-EH*.36,EW*(old?.32:.16),EH*(old?.14:.06),0,0,TAU6);c.fill()}
function beak6(c,x,by,w,h,lv,col){c.fillStyle=col;c.fillRect(x-w/2+2,by-lv,w-4,lv-2);c.fillStyle='rgba(220,240,255,.5)';c.fillRect(x-w/2+2,by-lv,w-4,2);PR6.beakerGlass(c,x,by,w,h)}
function cryst6(c,x,y,w,n,seed){for(var i=0;i<n;i++){var px=x-w/2+8+hs6(i*3+seed)*(w-16),py=y-4-hs6(i*7+seed)*Math.min(30,4+n*.4);c.save();c.translate(px,py);c.rotate(hs6(i*11)*3);c.fillStyle='rgba(246,248,252,.95)';c.fillRect(-8,-1.8,16,3.6);c.restore()}}
/* (그림 도구와 장면을 한 블록에 둠: 'use strict' 에서는 try 블록 안 function 이 블록 밖에서 안 보임) */
/* ---------- 도입 · 국에 뜬 기름 (정답 없음) ---------- */
concept6('sc-intro','#introCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  if(s<=2){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1d1a18');g.addColorStop(1,'#0e0c0b');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#3a3029';c.fillRect(0,600,W,160);
    pot6(c,W/2,590,520,330,s===2?1:.35,t);
    /* 국자 */c.strokeStyle='#c0c6cf';c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(W/2+230,140);c.lineTo(W/2+120,300);c.stroke();c.fillStyle='#d9dee6';c.beginPath();c.ellipse(W/2+108,318,46,22,-.5,0,TAU6);c.fill();
    if(s===2)tag(c,'기름이 너무 많아요!',W/2,90,'#ffd60a',32);else tag(c,'국 위에 동동 뜬 기름',W/2,90,'#e8eef6',30)}
  else if(s===3){spill6(c,W,H,t,false);tag(c,'바다에 기름이 흘러나왔어요',W/2,80,'#ffd60a',32)}
  else{c.fillStyle='#10161f';c.fillRect(0,0,W,H);
    [[200,'국과 기름'],[560,'플라스틱 조각'],[920,'섞인 고체 가루']].forEach(function(q,i){c.fillStyle='rgba(255,255,255,.06)';rr(c,q[0]-160,170,320,400,20);c.fill();
      if(i===0){c.save();c.translate(0,-40);pot6(c,q[0],520,220,180,.6,t);c.restore()}
      if(i===1){beak6(c,q[0],500,200,260,200,'rgba(120,180,240,.3)');for(var k=0;k<12;k++)PR6.chip(c,k%3,q[0]-70+hs6(k*3)*140,330+hs6(k*7)*150+Math.sin(t+k)*4,11,k)}
      if(i===2){c.fillStyle='rgba(255,255,255,.14)';c.beginPath();c.ellipse(q[0],460,110,30,0,0,TAU6);c.fill();for(var m=0;m<60;m++){c.fillStyle=m%7?'#f2f5f8':'#3d8bff';c.fillRect(q[0]-80+hs6(m*3)*160,450-hs6(m*7)*40*(1-Math.abs(hs6(m*3)-.5)*1.6),6,5)}}
      label(c,q[1],q[0],620,'#fff',30,'center',900);label(c,'?',q[0],250,'#ffd60a',70,'center',900)});
    tag(c,'어떤 특성으로 나눌 수 있을까?',W/2,90,'#ffd60a',32)}
});

/* ---------- 개념 · 층이 생기는 두 까닭과 분별 깔때기 ---------- */
concept6('sc-layer','#layerCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  if(s<=3){var eth=s===3;tube6(c,230,660,480,eth?'eth':'oil',t);label(c,eth?'물 + 에탄올':'물 + 식용유',230,712,'#fff',30,'center',900);
    PR6.lens(c,700,330,230,function(){if(eth){PR6.cloud(c,470,100,460,460,[[0,30],[10,22]],1,t,3,17);return}
      PR6.cloud(c,470,100,460,224,[[7,18]],1,t,5,17);PR6.cloud(c,470,334,460,226,[[0,22]],1,t,7,17);c.strokeStyle='rgba(255,255,255,.6)';c.setLineDash([6,6]);c.lineWidth=2;c.beginPath();c.moveTo(470,330);c.lineTo(930,330);c.stroke();c.setLineDash([])});
    c.strokeStyle='#c9a86a';c.lineWidth=3;c.beginPath();c.moveTo(260,eth?420:440);c.lineTo(480,330);c.stroke();
    label(c,eth?'○ 물 · ▲ 에탄올 (고르게 섞임)':'■ 식용유 · ○ 물 (섞이지 않음)',700,612,'#e8eef6',26,'center',800);
    if(s===1)tag(c,'식용유는 물에 녹지 않아요 → 섞이지 않아요',720,690,'#7cf29a',26);
    if(s===2){tag(c,'식용유 0.92 g/mL',230,190,'#ffd166',24);tag(c,'물 1.00 g/mL',230,580,'#9fd3ff',24);tag(c,'밀도가 작은 식용유가 위로',720,690,'#ffd60a',26)}
    if(s===3)tag(c,'잘 섞이면 층이 생기지 않아요',720,690,'#ffb4a8',26);
    label(c,'입자 모형의 크기·개수는 꾸며 그렸어요',W-20,H-14,'rgba(255,255,255,.45)',18,'right',600)}
  else{/* 분별 깔때기 · 스포이트 */
    var fx=320,top=150;c.fillStyle='rgba(255,255,255,.05)';rr(c,40,40,560,680,18);c.fill();rr(c,640,40,440,680,18);c.fill();
    c.save();c.beginPath();c.moveTo(fx-24,top);c.quadraticCurveTo(fx-140,top+120,fx-14,top+330);c.lineTo(fx+14,top+330);c.quadraticCurveTo(fx+140,top+120,fx+24,top);c.closePath();c.clip();
    var u=(t*.12)%1,wl=top+170+u*160;c.fillStyle='rgba(240,200,70,.65)';c.fillRect(fx-150,top+90,300,wl-top-90);c.fillStyle='rgba(120,180,240,.5)';c.fillRect(fx-150,wl,300,top+340-wl);c.restore();
    c.strokeStyle='rgba(225,240,255,.9)';c.lineWidth=4;c.beginPath();c.moveTo(fx-24,top);c.quadraticCurveTo(fx-140,top+120,fx-14,top+330);c.lineTo(fx-7,top+430);c.moveTo(fx+24,top);c.quadraticCurveTo(fx+140,top+120,fx+14,top+330);c.lineTo(fx+7,top+430);c.stroke();
    c.fillStyle='#3a7bd5';rr(c,fx-50,top+372,100,16,7);c.save();c.translate(fx,top+380);c.rotate(1.57);c.fillStyle='#3a7bd5';rr(c,-50,-8,100,16,7);c.fill();c.restore();
    c.fillStyle='#8b5a2b';c.fillRect(fx+150,top+6,44,30);label(c,'① 마개를 빼요',490,top+80,'#ffd60a',22,'center',900);
    c.fillStyle='rgba(120,180,240,.8)';c.fillRect(fx-3,top+430,6,140);beak6(c,fx,690,140,150,40+u*70,'rgba(120,180,240,.5)');
    label(c,'② 꼭지를 열어',60,top+290,'#ffd60a',22,'left',900);label(c,'아래층(물)부터',60,top+322,'#ffd60a',22,'left',900);label(c,'받아요',60,top+354,'#ffd60a',22,'left',900);
    label(c,'양이 많을 때 · 분별 깔때기',320,82,'#e8eef6',26,'center',900);
    tube6(c,860,640,360,'oil',t);c.strokeStyle='#e8eef6';c.lineWidth=12;c.beginPath();c.moveTo(860,250);c.lineTo(860,350);c.stroke();c.fillStyle='#d64040';c.beginPath();c.ellipse(860,230,24,34,0,0,TAU6);c.fill();
    label(c,'양이 적을 때 · 스포이트',860,78,'#e8eef6',26,'center',900);label(c,'위층(식용유)을 덜어 내요',860,700,'#ffd166',24,'center',900)}
});

/* ---------- 개념 · 고체 혼합물과 밀도 차 이용 ---------- */
concept6('sc-solid','#solidCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  if(s===1){var X=function(v){return 120+(v-.85)/(1.45-.85)*880};c.strokeStyle='rgba(230,238,246,.8)';c.lineWidth=3;c.beginPath();c.moveTo(100,170);c.lineTo(1020,170);c.stroke();
    for(var v=.9;v<=1.41;v+=.1){c.beginPath();c.moveTo(X(v),160);c.lineTo(X(v),180);c.stroke();label(c,v.toFixed(1),X(v),210,'#c7d2e0',22,'center',700)}
    label(c,'밀도 (g/cm³)',1020,250,'#e8eef6',22,'right',800);
    [[0,.91],[1,1.06],[2,1.39]].forEach(function(q){PR6.chip(c,q[0],X(q[1]),120,16,0);label(c,PR6.PL[q[0]].n,X(q[1]),88,PR6.PL[q[0]].col,24,'center',900)});
    var lv=1+.2*cl6((t-1)/2,0,1);c.fillStyle='rgba(120,180,240,.7)';c.fillRect(X(lv)-3,140,6,60);tag(c,lv<1.01?'물 1.00':'소금물 '+lv.toFixed(2),X(lv),260,'#9fd3ff',22);
    var by=680;beak6(c,560,by,420,330,260,lv<1.01?'rgba(120,180,240,.3)':'rgba(130,185,240,.48)');
    for(var i=0;i<12;i++){var k=i%3,d=[.91,1.06,1.39][k],fl=d<lv,x=380+hs6(i*5)*360,y=fl?by-262+(i%2)*6:by-16-(i%3)*12;PR6.chip(c,k,x,y,13,i)}
    label(c,'액체보다 밀도가 작으면 뜨고, 크면 가라앉아요',560,730,'#ffd60a',26,'center',900)}
  if(s===2){pan6(c,560,420,cl6(t/4,0,1),t);label(c,'사금 채취',560,150,'#fff',34,'center',900);label(c,'물에 흔들면 밀도가 작은 모래는 씻겨 나가고',560,580,'#e8eef6',26,'center',800);label(c,'밀도가 큰 금이 남아요',560,620,'#ffd24a',28,'center',900)}
  if(s===3){var bx=560,bb=650;beak6(c,bx,bb,460,420,360,'rgba(130,185,240,.45)');egg6(c,bx-90,bb-58,1.3,false);egg6(c,bx+100,bb-360+30,1.3,true);
    label(c,'신선한 달걀',bx-90,bb+44,'#fff',26,'center',900);label(c,'오래된 달걀',bx+250,bb-330,'#fff',26,'left',900);label(c,'(공기주머니가 커져',bx+250,bb-296,'#c7d2e0',20,'left',700);label(c,'밀도가 작아짐)',bx+250,bb-266,'#c7d2e0',20,'left',700);
    tag(c,'소금물 (약 10 %)',bx,170,'#9fd3ff',26)}
  if(s===4){spill6(c,W,H,t,true);tag(c,'기름막이로 막고 뜰채·흡착포로 걷어 내요',W/2,80,'#ffd60a',28);label(c,'기름은 바닷물과 섞이지 않고 밀도가 작아 위로 떠요',W/2,H-30,'#fff',24,'center',800)}
});

/* ---------- 개념 · 용해도 차를 이용한 분리 (그래프 + 비커) ---------- */
(function(){
var G={x:130,y:70,w:520,h:500},X=function(T){return G.x+T/80*G.w},Y=function(m){return G.y+G.h-m/60*G.h};
function curves(c){PR6.axes(c,G,80,0,60,20,10,'온도(°C)','용해도(g/물 100 g)');[[PR6.KNO3,'#ffd60a',[]],[PR6.CUSO4,'#5aa0ff',[10,7]]].forEach(function(q){c.save();c.beginPath();c.rect(G.x,G.y-4,G.w,G.h+4);c.clip();c.strokeStyle=q[1];c.lineWidth=4;c.setLineDash(q[2]);c.beginPath();for(var T=0;T<=80;T++){T?c.lineTo(X(T),Y(PR6.solv(q[0],T))):c.moveTo(X(T),Y(PR6.solv(q[0],T)))}c.stroke();c.setLineDash([]);c.restore()});
  label(c,'● 질산 칼륨',X(26),Y(52),'#ffd60a',22,'left',900);label(c,'■ 황산 구리(Ⅱ)',X(44),Y(22),'#7cb6ff',22,'left',900)}
function state(T){var k=Math.min(30,PR6.solv(PR6.KNO3,T));return {kd:k,kc:30-k}}
concept6('sc-solsep','#solsepCv',function(c,W,H,st,t){
  var s=Math.max(1,st),T=s===1?80:s===2?80-77*cl6(t/5,0,1):3,q=state(T);
  if(s<=2){curves(c);c.strokeStyle='rgba(255,255,255,.45)';c.setLineDash([4,6]);c.lineWidth=2;c.beginPath();c.moveTo(X(T),G.y);c.lineTo(X(T),G.y+G.h);c.stroke();c.setLineDash([]);
    PR6.mark(c,0,X(T),Y(q.kd),10,'#ffd60a',false);PR6.mark(c,2,X(T),Y(2),9,'#5aa0ff',false);
    label(c,'물 100 g에 질산 칼륨 30 g · 황산 구리(Ⅱ) 2 g',G.x+G.w/2,G.y+G.h+80,'#c7d2e0',22,'center',700);
    var bx=900,bb=560;beak6(c,bx,bb,220,280,190,'rgba(70,140,255,.42)');if(q.kc>.2)cryst6(c,bx,bb-4,200,Math.round(q.kc*2.2),3);
    PR6.lens(c,bx,160,110,function(){PR6.cloud(c,bx-102,56,204,160,[[0,14],[13,Math.round(q.kd/2)],[12,1]],1,t,5,11);if(q.kc>.2)PR6.cloud(c,bx-60,220,120,34,[[13,Math.round(q.kc/2)]],0,t,7,10)});
    tag(c,Math.round(T)+' °C',bx,bb-224,'#ffb06b',26);
    if(s===1)tag(c,'두 물질 모두 녹아 있어요',bx,bb+60,'#9fd3ff',24);
    if(s===2&&T<19)tag(c,'질산 칼륨만 결정으로!',bx,bb+60,'#ffd60a',24);if(s===2&&T>=19)tag(c,'식히는 중…',bx,bb+60,'#c7d2e0',24)}
  if(s===3){var fx=340,fy=360;c.fillStyle='#4a4f58';c.fillRect(fx+150,140,12,580);c.fillRect(fx+60,fy-8,100,10);
    c.strokeStyle='rgba(225,240,255,.9)';c.lineWidth=5;c.beginPath();c.moveTo(fx-150,fy-190);c.lineTo(fx-10,fy);c.lineTo(fx-10,fy+140);c.moveTo(fx+150,fy-190);c.lineTo(fx+10,fy);c.lineTo(fx+10,fy+140);c.stroke();
    c.fillStyle='rgba(250,250,245,.9)';c.beginPath();c.moveTo(fx-130,fy-176);c.lineTo(fx+130,fy-176);c.lineTo(fx,fy-12);c.closePath();c.fill();cryst6(c,fx,fy-14,120,40,4);
    var u=(t*.5)%1;c.fillStyle='rgba(70,140,255,.6)';c.fillRect(fx-4,fy+140,8,u*60);beak6(c,fx,700,220,170,90,'rgba(70,140,255,.5)');
    label(c,'거름종이 위: 질산 칼륨 결정',fx,fy-206,'#f5f5f5',26,'center',900);label(c,'거른 용액: 황산 구리(Ⅱ)가 녹아 있어요',fx,742,'#9fd3ff',24,'center',900);
    PR6.lens(c,860,260,150,function(){PR6.cloud(c,720,120,280,280,[[13,22]],0,t,3,13)});label(c,'◆ 질산 칼륨만 모인 결정',860,450,'#e8eef6',24,'center',800);
    PR6.lens(c,860,600,100,function(){PR6.cloud(c,764,504,192,192,[[0,14],[12,2],[13,4]],1,t,9,11)});label(c,'○ 물 · ■ · ◆ 녹아 있음',860,735,'#e8eef6',22,'center',800)}
  if(s===4){curves(c);[[PR6.KNO3,'rgba(255,214,10,.55)'],[PR6.CUSO4,'rgba(90,160,255,.55)']].forEach(function(q){c.strokeStyle=q[1];c.lineWidth=14;c.lineCap='round';c.beginPath();for(var T=0;T<=30;T++){T?c.lineTo(X(T),Y(PR6.solv(q[0],T))):c.moveTo(X(T),Y(PR6.solv(q[0],T)))}c.stroke()});
    tag(c,'온도에 따라 크게 변해요',X(19),Y(38),'#ffd60a',22);tag(c,'조금 변해요',X(60),Y(34)+10,'#9fd3ff',22);
    c.fillStyle='rgba(255,255,255,.06)';rr(c,700,90,390,480,18);c.fill();
    ['녹였다가 식히면','온도에 따른 용해도 차가','큰 물질이 먼저','결정으로 나와요.','','조금 섞인 물질은','녹아 있는 채로 남아','거름으로 나눌 수 있어요.'].forEach(function(l,i){label(c,l,895,150+i*52,i<4?'#ffd60a':'#e8eef6',26,'center',900)})}
});
})();

/* ---------- 개념 · 용해도 차를 이용한 분리의 예 ---------- */
concept6('sc-solex','#solexCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  function box(x,y,w,h,title,fn){c.fillStyle='rgba(255,255,255,.06)';rr(c,x,y,w,h,16);c.fill();fn(x+w/2,y+h/2);PR6.fit(c,title,x+w/2,y+h-20,w-16,'#fff',24,'center',900)}
  function chain(items,y){var n=items.length,w=(W-80-(n-1)*40)/n;items.forEach(function(it,i){var x=40+i*(w+40);box(x,y,w,300,it[0],it[1]);if(i<n-1)arrow(c,x+w+6,y+150,x+w+34,y+150,'#ffd60a',5)})}
  if(s===1){label(c,'사탕수수에서 설탕 얻기',W/2,70,'#ffd60a',34,'center',900);
    chain([['사탕수수',function(x,y){for(var i=0;i<4;i++){c.fillStyle=['#7aa35a','#8fb86a','#6a9350','#9ac073'][i];rr(c,x-60+i*32,y-110,22,200,8);c.fill();c.fillStyle='rgba(0,0,0,.25)';for(var j=0;j<4;j++)c.fillRect(x-60+i*32,y-90+j*50,22,4)}}],
      ['즙을 내요',function(x,y){beak6(c,x,y+70,140,150,90,'rgba(210,180,90,.6)')}],
      ['끓여 물을 줄여요',function(x,y){beak6(c,x,y+60,140,150,50,'rgba(200,160,70,.75)');PR6.steam(c,x,y-60,t,3,30);PR6.hotplate(c,x,y+64,150,1)}],
      ['식히면 설탕 결정',function(x,y){beak6(c,x,y+70,140,150,50,'rgba(200,160,70,.55)');cryst6(c,x,y+66,120,24,7)}]],170);
    label(c,'설탕은 온도에 따라 용해도가 크게 변해요',W/2,560,'#e8eef6',26,'center',800)}
  if(s===2){label(c,'천일염에서 깨끗한 소금 얻기',W/2,70,'#ffd60a',34,'center',900);
    chain([['천일염 + 흙·티끌',function(x,y){for(var m=0;m<50;m++){c.fillStyle=m%5?'#eef2f7':'#7a5a36';c.fillRect(x-60+hs6(m*3)*120,y-20+hs6(m*7)*60,7,6)}}],
      ['물에 녹여요',function(x,y){beak6(c,x,y+70,140,150,100,'rgba(150,140,120,.5)');for(var m=0;m<8;m++){c.fillStyle='#7a5a36';c.fillRect(x-50+hs6(m)*100,y+60-hs6(m*3)*6,6,5)}}],
      ['걸러요 (흙이 남아요)',function(x,y){c.strokeStyle='rgba(225,240,255,.9)';c.lineWidth=4;c.beginPath();c.moveTo(x-70,y-90);c.lineTo(x-6,y);c.lineTo(x-6,y+60);c.moveTo(x+70,y-90);c.lineTo(x+6,y);c.lineTo(x+6,y+60);c.stroke();for(var m=0;m<10;m++){c.fillStyle='#7a5a36';c.fillRect(x-20+hs6(m)*40,y-30-hs6(m*3)*20,6,5)}beak6(c,x,y+120,110,60,30,'rgba(140,190,240,.4)')}],
      ['물을 증발시켜요',function(x,y){c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.ellipse(x,y+50,90,22,0,0,TAU6);c.fill();cryst6(c,x,y+52,150,22,3);PR6.steam(c,x,y-40,t,3,30)}]],170);
    label(c,'녹지 않는 흙은 거름으로, 소금은 물을 증발시켜 결정으로 얻어요',W/2,560,'#e8eef6',24,'center',800)}
  if(s===3){label(c,'약품을 깨끗하게',W/2,70,'#ffd60a',34,'center',900);
    beak6(c,330,560,260,330,240,'rgba(200,210,230,.35)');for(var m=0;m<10;m++){c.fillStyle='#b67cff';c.beginPath();c.arc(260+hs6(m)*140,380+hs6(m*3)*140,5,0,TAU6);c.fill()}label(c,'합성한 약품 + 조금 섞인 불순물',330,620,'#fff',24,'center',900);
    arrow(c,520,420,620,420,'#ffd60a',6);label(c,'녹였다가 식혀요',570,390,'#ffd60a',22,'center',800);
    beak6(c,820,560,260,330,240,'rgba(200,170,255,.35)');cryst6(c,820,556,220,40,5);label(c,'약품만 결정으로 나와요',820,620,'#fff',24,'center',900);label(c,'불순물은 녹아 있어요',820,660,'#c7d2e0',22,'center',800)}
  if(s===4){label(c,'어떤 방법으로 나눌까?',W/2,70,'#ffd60a',34,'center',900);
    [['섞이지 않는 두 액체','밀도 차 → 층이 생겨요','분별 깔때기 · 스포이트','#ffd166'],['밀도가 다른 두 고체','녹이지 않는 중간 밀도 액체','뜨는 것 · 가라앉는 것','#9fd3ff'],['물에 녹는 두 고체','녹였다가 식혀요','결정을 걸러요','#7cf29a']].forEach(function(q,i){var x=50+i*350,y=140;c.fillStyle='rgba(255,255,255,.07)';rr(c,x,y,320,520,18);c.fill();c.strokeStyle=q[3];c.lineWidth=3;rr(c,x,y,320,520,18);c.stroke();
      PR6.fit(c,q[0],x+160,y+60,296,q[3],28,'center',900);arrow(c,x+160,y+100,x+160,y+180,'#e8eef6',5);PR6.fit(c,q[1],x+160,y+240,296,'#fff',24,'center',800);arrow(c,x+160,y+280,x+160,y+360,'#e8eef6',5);PR6.fit(c,q[2],x+160,y+420,296,'#fff',24,'center',800)})}
});

/* ---------- 표지 (정답·숫자 없음) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a1512');g.addColorStop(1,'#07090d');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<26;i++){var x=(hs6(i)*W+t*10*(hs6(i*3)-.5)+W)%W,y=hs6(i*7)*H*.6+Math.sin(t*.4+i)*20;c.globalAlpha=.1+.15*hs6(i*5);PR6.oilDrop(c,x,y,6+10*hs6(i*9));c.globalAlpha=1}
  var by=720;c.fillStyle='#2a2622';c.fillRect(0,by,W,H-by);c.fillStyle='#3a342e';c.fillRect(0,by,W,8);
  pot6(c,1380,by,560,330,.8,t);
  beak6(c,1000,by,170,260,190,'rgba(120,180,240,.3)');for(var k=0;k<14;k++)PR6.chip(c,k%3,940+hs6(k*3)*120,by-30-hs6(k*7)*150+Math.sin(t+k)*5,12,k+t*.2);
  beak6(c,1760,by,150,220,150,'rgba(70,140,255,.42)');
  var sh=c.createLinearGradient(0,0,W*.5,0);sh.addColorStop(0,'rgba(8,10,14,.9)');sh.addColorStop(1,'rgba(8,10,14,0)');c.fillStyle=sh;c.fillRect(0,0,W*.5,H);
};

/* ---------- 정리 카드 ---------- */
END=[
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');tube6(c,w*.3,h-20,h-70,'oil',t);c.save();c.translate(w*.62,0);var u=(t*.25)%1;beak6(c,60,h-20,120,140,20+u*90,'rgba(120,180,240,.5)');c.strokeStyle='rgba(225,240,255,.85)';c.lineWidth=3;c.beginPath();c.moveTo(30,40);c.lineTo(54,78);c.lineTo(54,96);c.moveTo(90,40);c.lineTo(66,78);c.lineTo(66,96);c.stroke();c.fillStyle='rgba(120,180,240,.8)';c.fillRect(57,96,6,h-136-(20+u*90));c.restore();
   label(c,'섞이지 않고 밀도가 달라요',w/2,34,'#ffd60a',Math.round(w*.05),'center',900)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');beak6(c,w/2,h-20,w*.6,h-80,h-120,'rgba(130,185,240,.4)');for(var i=0;i<9;i++){var k=i%3,fl=k<2,y=fl?72+(i%2)*6:h-36-(i%3)*12;PR6.chip(c,k,w*.28+hs6(i*5)*w*.44,y+Math.sin(t*2+i)*2,11,i)}
   label(c,'중간 밀도 액체에 넣어요',w/2,34,'#ffd60a',Math.round(w*.05),'center',900)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var u=cl6((t%6)/4,0,1);beak6(c,w/2,h-20,w*.5,h-80,h-140,'rgba(70,140,255,.42)');cryst6(c,w/2,h-24,w*.46,Math.round(u*40),5);label(c,Math.round(80-77*u)+' °C',w*.85,h*.5,'#ffb06b',26,'center',900);
   label(c,'녹였다가 식혀 걸러요',w/2,34,'#ffd60a',Math.round(w*.05),'center',900)}
];
}catch(e){console.error(e)}
runScenes();
