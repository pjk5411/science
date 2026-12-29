/* 물질의 특성 5차시 「순물질과 혼합물」 · 장면 그림과 실험 연결
   실험: pr5-core.js 의 PR5.createSort (분류하기) · PR5.createLens (돋보기로 섞인 모습) · PR5.createEgg (소금물과 달걀) · PR5.createSalt (물과 소금물 끓이기)
   과학 약속: 순물질 = 한 가지 물질, 특정한 조건에서 밀도·녹는점·끓는점 일정. 혼합물 = 두 가지 이상의 순물질이 섞임, 섞인 비율에 따라 특성이 달라짐.
   균일 혼합물 = 어느 곳이나 같은 비율(소금물·설탕물·공기), 불균일 혼합물 = 곳마다 다름(흙탕물·화강암).
   소금물: 물에 녹인 소금이 많을수록 밀도가 큼, 1기압에서 100 °C보다 높은 온도에서 끓기 시작하고 끓는 동안 물만 기화해 진해져 온도가 계속 오름,
   물보다 낮은 온도에서 얼기 시작함. 「혼합물은 모두 순물질보다 높은 온도에서 끓는다」고 쓰지 않음(소금물처럼 고체가 녹은 경우만).
   14 K = 금의 질량이 전체의 24분의 14. 입자 모형의 크기·색·개수는 꾸몄음(화면에 밝힘). 같은 물질의 입자는 같은 모양·색.
   도입·표지에는 정답 문구·숫자를 그리지 않는다. 사람은 그리지 않는다.
   이 차시에서 다루지 않음: 혼합물 분리 방법(6·7차시), 원소·화합물·원자·분자·이온, 농도 계산, 끓는점 오름 이름·식.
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
bindLab('sc-sort','#sortCv','#sortLog','#sortRe',function(){return PR5.createSort()});
bindLab('sc-lens','#lensCv','#lensLog','#lensRe',function(){return PR5.createLens()});
bindLab('sc-egg','#eggCv','#eggLog','#eggRe',function(){return PR5.createEgg()});
bindLab('sc-salt','#saltCv','#saltLog','#saltRe',function(){return PR5.createSalt()});
}catch(e){console.error(e)}

try{
var TAU5=6.2832;
/* AI 일러스트 PNG (assets/img): 우유갑 */
var MILK5_IMG=new Image();MILK5_IMG.src='../../assets/img/milk-carton.png';
function hs5(i){var s=Math.sin(i*12.9898+4.1414)*43758.5453;return s-Math.floor(s)}
function cl5(v,a,b){return Math.max(a,Math.min(b,v))}
function concept5(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);draw(c,W,H,st,t);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;frame(0)}});
}
/* 금반지 (위에서 비스듬히 본 고리) · pure: 순금(진한 노랑) / 14 K(조금 옅고 붉은 기) */
function ring5(c,x,y,R,pure,t){
  var a=pure?['#fff3b0','#e7b41f','#a8740a']:['#fbefd2','#d9b36a','#9a7038'],th=R*.16;
  /* 고리의 두께(옆면): 조금 아래에 어둡게 한 번 더 */
  c.save();c.translate(0,th);c.globalAlpha=.9;var a0=a;a=pure?['#c99a1a','#8a5f08','#5a3d05']:['#b8935a','#7f5c30','#5a4022'];
  for(var k0=0;k0<2;k0++){c.save();c.beginPath();c.ellipse(x,y,R,R*.42,0,k0?0:Math.PI,k0?Math.PI:TAU5);c.ellipse(x,y+R*.08,R*.72,R*.26,0,k0?Math.PI:TAU5,k0?0:Math.PI,true);c.closePath();var g0=c.createLinearGradient(x-R,0,x+R,0);g0.addColorStop(0,a[0]);g0.addColorStop(.5,a[1]);g0.addColorStop(1,a[2]);c.fillStyle=g0;c.fill();c.restore()}
  c.restore();a=a0;c.fillStyle=pure?'#8a5f08':'#7f5c30';c.fillRect(x-R,y,R*.02+1,th);c.fillRect(x+R-1-R*.02,y,R*.02+1,th);
  for(var k=0;k<2;k++){c.save();c.beginPath();c.ellipse(x,y,R,R*.42,0,k?0:Math.PI,k?Math.PI:TAU5);c.ellipse(x,y+R*.08,R*.72,R*.26,0,k?Math.PI:TAU5,k?0:Math.PI,true);c.closePath();
    var g=c.createLinearGradient(x-R,y-R*.4,x+R,y+R*.4);g.addColorStop(0,a[0]);g.addColorStop(.45,a[1]);g.addColorStop(1,a[2]);c.fillStyle=g;c.fill();c.restore()}
  c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=2;c.beginPath();c.ellipse(x,y,R*.92,R*.36,0,3.4,4.6);c.stroke();
  var sp=(t*.6+(pure?0:.5))%1;c.globalAlpha=Math.sin(sp*Math.PI);c.fillStyle='#fff';var sx=x-R*.6+sp*R*1.2,sy=y-R*.36;c.beginPath();c.moveTo(sx,sy-10);c.lineTo(sx+3,sy);c.lineTo(sx,sy+10);c.lineTo(sx-3,sy);c.fill();c.beginPath();c.moveTo(sx-10,sy);c.lineTo(sx,sy+3);c.lineTo(sx+10,sy);c.lineTo(sx,sy-3);c.fill();c.globalAlpha=1}
function lensBox(c,x,y,R,fn){c.save();c.beginPath();c.arc(x,y,R,0,TAU5);c.fillStyle='#0a1018';c.fill();c.clip();fn();c.restore();c.strokeStyle='#c9a86a';c.lineWidth=8;c.beginPath();c.arc(x,y,R,0,TAU5);c.stroke()}
/* 금속 격자 모형: kinds 배열 순서대로 (0 금 ○, 5 은 ▲, 6 구리 ■) */
function lattice5(c,x,y,R,mix,t){var r=R*.11,n=0;for(var j=-4;j<=4;j++)for(var i=-4;i<=4;i++){var px=x+i*r*2.15+(j%2?r:0),py=y+j*r*1.9;if(Math.hypot(px-x,py-y)>R-r*.4)continue;var k=4;if(mix){var h=hs5(n*7+3);k=h<.62?4:h<.8?5:6}PR5.pk(c,k,px+Math.sin(t*8+n)*1.2,py+Math.cos(t*7+n)*1.2,r);n++}}
/* 비커 (액체 색, 높이) */
function beak5(c,x,by,w,h,lv,col){c.fillStyle=col;c.fillRect(x-w/2+2,by-lv,w-4,lv-2);c.fillStyle='rgba(220,240,255,.5)';c.fillRect(x-w/2+2,by-lv,w-4,2);PR5.beakerGlass(c,x,by,w,h)}
function egg5(c,x,y,s){var EW=70*s,EH=92*s,g=c.createRadialGradient(x-EW*.2,y-EH*.25,4,x,y,EH*.7);g.addColorStop(0,'#fff8ea');g.addColorStop(.6,'#f1dcc0');g.addColorStop(1,'#c9a988');c.fillStyle=g;c.beginPath();
  for(var a=0;a<=40;a++){var u=a/40*TAU5,ex=Math.sin(u)*EW/2*(1-.12*Math.cos(u)),ey=-Math.cos(u)*EH/2;a?c.lineTo(x+ex,y+ey):c.moveTo(x+ex,y+ey)}c.closePath();c.fill();c.strokeStyle='rgba(120,90,60,.6)';c.lineWidth=2;c.stroke()}
/* 물·소금물 끓이기 곡선 (core 와 같은 식): salt = 물 100 g에 처음 녹인 소금 g */
function boilPts(salt,tEnd){var T=22,wat=100,pts=[[0,22]],Tb=function(){var s=salt/wat*100;return 100+.16*s+.0015*s*s},P=9500;
  for(var k=1;k<=tEnd*10;k++){var dm=.1,Cp=wat*4.18+salt*.88;if(T<Tb()-.01)T=Math.min(Tb(),T+P*dm/Cp);else{wat=Math.max(40,wat-P*.65*dm/2260);T=Tb()}pts.push([k/10,T])}return pts}
function part5(p,u){return p.slice(0,Math.max(2,Math.round(p.length*cl5(u,0,1))))}
/* (그림 도구와 장면을 한 블록에 둠: 'use strict' 에서는 try 블록 안 function 이 블록 밖에서 안 보임) */
/* ---------- 도입 · 순금 반지와 14 K 금반지 (정답 없음) ---------- */
concept5('sc-intro','#introCv',function(c,W,H,st,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1a1420');g.addColorStop(1,'#0d0c14');c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 벨벳 진열대 */
  c.fillStyle='#3a1f2e';rr(c,60,250,W-120,450,30);c.fill();c.fillStyle='#4a2a3c';rr(c,80,270,W-160,410,24);c.fill();
  var s=Math.max(1,st);
  if(s>=3){c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=3;c.setLineDash([10,8]);c.beginPath();c.moveTo(W/2,280);c.lineTo(W/2,670);c.stroke();c.setLineDash([])}
  ring5(c,300,450,170,true,t);ring5(c,820,450,170,false,t);
  label(c,'순금 반지',300,650,'#ffe27a',32,'center',800);label(c,'14 K 금반지',820,650,'#f3d9a4',32,'center',800);
  if(s===2){tag(c,'색이 조금 달라요',W/2,150,'#ffd60a',32)}
  if(s===3){tag(c,'따로 나누어 팔아요 · 왜?',W/2,150,'#ffd60a',32)}
  if(s>=4){label(c,'?',300,330,'#ffd60a',80,'center',900);label(c,'?',820,330,'#ffd60a',80,'center',900);tag(c,'물질을 나누는 기준은?',W/2,150,'#ffd60a',34)}
  if(s===1)tag(c,'둘 다 금이 들어 있어요',W/2,150,'#e8eef6',30);
});

/* ---------- 개념 · 순물질과 혼합물 ---------- */
concept5('sc-def','#defCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  if(s<=3){ring5(c,250,150,70,true,t);ring5(c,870,150,70,false,t);
    lensBox(c,250,440,190,function(){lattice5(c,250,440,190,false,t)});label(c,'순금',250,680,'#ffe27a',30,'center',900);label(c,'○ 금 한 종류',250,718,'#e8eef6',22,'center',700);
    if(s>=2){lensBox(c,870,440,190,function(){lattice5(c,870,440,190,true,t)});label(c,'14 K 금',870,680,'#f3d9a4',30,'center',900);label(c,'○ 금 · ▲ 은 · ■ 구리',870,718,'#e8eef6',22,'center',700)}
    else{label(c,'?',870,460,'rgba(255,255,255,.3)',90,'center',900)}
    if(s===3){var x0=560-170,y0=40,bw=340;c.fillStyle='rgba(0,0,0,.65)';rr(c,x0-20,y0-10,bw+40,150,16);c.fill();label(c,'14 K 금 전체 질량',560,y0+26,'#e8eef6',22,'center',800);
      for(var i=0;i<24;i++){c.fillStyle=i<14?'#e7b41f':'#9aa4b2';rr(c,x0+i*(bw/24),y0+46,bw/24-2,40,3);c.fill()}
      label(c,'금 24칸 중 14칸',560,y0+118,'#ffd60a',24,'center',900)}}
  else{var L=[['산소',[[3,8]],2],['구리',[[6,30]],0],['증류수',[[0,30]],1]],M=[['식초',[[0,24],[8,6]],1],['공기',[[2,8],[3,3]],2],['잠수용 기체',[[3,4],[2,4],[9,3]],2]];
    label(c,'● 순물질',300,70,'#9fd3ff',32,'center',900);label(c,'■ 혼합물',820,70,'#ffb878',32,'center',900);
    [L,M].forEach(function(A,col){A.forEach(function(q,i){var x=col?820:300,y=110+i*205;c.fillStyle='rgba(255,255,255,.06)';rr(c,x-230,y,460,185,16);c.fill();
      label(c,q[0],x-130,y+100,'#fff',30,'center',900);c.save();rr(c,x-20,y+15,230,155,12);c.clip();c.fillStyle='#0a1018';c.fillRect(x-20,y+15,230,155);PR5.cloud(c,x-14,y+20,218,145,q[1],q[2],t,i*13+col*7,11);c.restore()})});
    label(c,'잠수용 기체 · 산소 ▲, 질소 ○, 헬륨 ◆ 등',820,H-24,'rgba(255,255,255,.55)',18,'center',600)}
});

/* ---------- 개념 · 분류 기준 ---------- */
concept5('sc-rule','#ruleCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  function line(y,title,lo,hi,step,dec,vals,col,k){c.fillStyle='rgba(255,255,255,.05)';rr(c,40,y,W-80,300,16);c.fill();label(c,title,70,y+40,'#e8eef6',26,'left',800);
    var x0=200,x1=W-110,X=function(v){return x0+(v-lo)/(hi-lo)*(x1-x0)},ay=y+258;c.strokeStyle='rgba(230,238,246,.8)';c.lineWidth=3;c.beginPath();c.moveTo(x0,ay);c.lineTo(x1,ay);c.stroke();
    for(var v=lo;v<=hi+1e-9;v+=step){c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=1;c.beginPath();c.moveTo(X(v),y+60);c.lineTo(X(v),ay);c.stroke();c.strokeStyle='rgba(230,238,246,.8)';c.lineWidth=3;c.beginPath();c.moveTo(X(v),ay-8);c.lineTo(X(v),ay+8);c.stroke();label(c,v.toFixed(dec),X(v),ay+32,'#c7d2e0',20,'center',700)}
    var u=cl5(t/2,0,1),n=Math.ceil(vals.length*u);
    if(u>=1&&vals[0]!==vals[vals.length-1]){var a=X(Math.min.apply(0,vals)),b=X(Math.max.apply(0,vals));c.fillStyle='rgba(255,184,120,.2)';c.fillRect(a-14,y+60,b-a+28,ay-y-64);tag(c,'범위로 나와요',(a+b)/2,y+40,'#ffb878',22)}
    else if(u>=1){c.strokeStyle='rgba(159,211,255,.6)';c.setLineDash([6,6]);c.lineWidth=2;c.beginPath();c.moveTo(X(vals[0]),y+60);c.lineTo(X(vals[0]),ay);c.stroke();c.setLineDash([]);tag(c,'모두 같은 값',X(vals[0])+130,y+40,'#9fd3ff',22)}
    for(var i=0;i<5;i++){var ry=y+80+i*34;label(c,(k===2?'제품 ':'병 ')+(i+1),x0-30,ry+7,'rgba(255,255,255,.6)',19,'right',700);if(i<n)PR5.mark(c,k,X(vals[i]),ry,10,col,false)}}
  if(s===1||s===2||s===3){line(30,'에탄올의 밀도 (g/mL, 20 °C)',.785,.795,.005,3,[.789,.789,.789,.789,.789],'#9fd3ff',0);
    if(s>=2)line(360,'우유의 밀도 (g/mL, 15 °C)',1.025,1.045,.005,3,[1.031,1.039,1.034,1.036,1.032],'#ffb878',2);
    if(s===3){tag(c,'20 °C · 1기압처럼 조건을 함께!',W/2,H-30,'#ffd60a',26)}}
  else{/* 우유갑 (AI PNG)과 돋보기 */var x=330,y=640;
    if(MILK5_IMG.complete&&MILK5_IMG.naturalWidth){var mh=372,mw=mh*MILK5_IMG.naturalWidth/MILK5_IMG.naturalHeight;c.drawImage(MILK5_IMG,x-mw/2,y-mh,mw,mh);
      label(c,'우유',x,y-mh+140,'#fff',44,'center',900);label(c,'원재료명',x,y-mh+236,'#333',20,'center',800);label(c,'원유 100 %',x,y-mh+274,'#c0392b',26,'center',900);
    }else{
    c.fillStyle='#f4f6fa';c.beginPath();c.moveTo(x-120,y);c.lineTo(x-120,y-300);c.lineTo(x-60,y-370);c.lineTo(x+60,y-370);c.lineTo(x+120,y-300);c.lineTo(x+120,y);c.closePath();c.fill();
    c.fillStyle='#3a7bd5';c.fillRect(x-120,y-250,240,90);label(c,'우유',x,y-192,'#fff',44,'center',900);c.fillStyle='#e8eef6';rr(c,x-100,y-140,200,110,10);c.fill();c.strokeStyle='#8a94a2';c.lineWidth=2;c.stroke();
    label(c,'원재료명',x,y-110,'#333',20,'center',800);label(c,'원유 100 %',x,y-70,'#c0392b',26,'center',900);}
    lensBox(c,820,360,230,function(){c.fillStyle='rgba(240,240,250,.12)';c.fillRect(590,130,460,460);PR5.cloud(c,620,160,400,400,[[0,44],[7,8],[8,6]],1,t,5,15)});
    label(c,'○ 물 · ■ 지방 · ◆ 단백질 등',820,650,'#e8eef6',24,'center',800);tag(c,'그래도 혼합물',820,90,'#ffb878',30)}
});

/* ---------- 개념 · 균일 혼합물과 불균일 혼합물 ---------- */
concept5('sc-kind','#kindCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  /* 비커 + 위·아래 돋보기 (k: 크기 배율) */
  function two(x,by,k,mud,seed){var bw=230*k,bh=440*k,lv=390*k,R=96*k;
    if(mud){var g=c.createLinearGradient(0,by-lv,0,by);g.addColorStop(0,'rgba(150,120,80,.25)');g.addColorStop(1,'rgba(110,80,45,.85)');c.fillStyle=g;c.fillRect(x-bw/2+2,by-lv,bw-4,lv-2);c.fillStyle='#6b4f30';c.fillRect(x-bw/2+2,by-30*k,bw-4,28*k);PR5.beakerGlass(c,x,by,bw,bh)}
    else beak5(c,x,by,bw,bh,lv,'rgba(140,190,240,.30)');
    [by-lv+90*k,by-90*k].forEach(function(ly,i){var cxl=x+bw/2+R+40*k,cyl=i?by-R-10*k:by-lv+R-20*k;c.strokeStyle='#c9a86a';c.lineWidth=3;c.beginPath();c.arc(x,ly,30*k,0,TAU5);c.stroke();c.beginPath();c.moveTo(x+30*k,ly);c.lineTo(cxl-R,cyl);c.stroke();
      lensBox(c,cxl,cyl,R,function(){var q=R*.9;if(!mud)PR5.cloud(c,cxl-q,cyl-q,2*q,2*q,[[0,26],[1,6]],1,t,seed+i,13*k);else{PR5.cloud(c,cxl-q,cyl-q,2*q,2*q,[[0,24]],1,t,seed+i,12*k);for(var m=0;m<(i?5:1);m++){var gx=cxl+(hs5(m*3+i)-.5)*q*1.3,gy=cyl+(hs5(m*7+i)-.5)*q*1.3;c.fillStyle='#8a6438';c.beginPath();c.arc(gx,gy,24*k,0,TAU5);c.fill();c.strokeStyle='#5b3f20';c.lineWidth=2;c.stroke()}}});
      label(c,i?'아래':'위',cxl+R+14,cyl+8,'#e8eef6',24,'left',800)})}
  if(s===1){two(250,680,1,false,3);label(c,'소금물',250,724,'#fff',30,'center',900);tag(c,'위 · 아래 비율이 같아요',820,700,'#7cf29a',28)}
  else if(s===2){two(150,620,.82,false,3);label(c,'소금물',150,664,'#fff',28,'center',900);two(680,620,.82,true,9);label(c,'흙탕물',680,664,'#fff',28,'center',900);tag(c,'같아요',290,720,'#7cf29a',26);tag(c,'달라요',820,720,'#ffb878',26)}
  else if(s===3){two(250,680,1,false,3);label(c,'맑은 소금물 · 하루 뒤',250,724,'#fff',28,'center',900);
    var cx=900,cy=150;c.strokeStyle='#e8eef6';c.lineWidth=5;c.beginPath();c.arc(cx,cy,70,0,TAU5);c.stroke();c.lineWidth=6;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(t*2-1.57)*50,cy+Math.sin(t*2-1.57)*50);c.stroke();c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+30,cy);c.stroke();label(c,'오래 두어도',cx,cy+110,'#ffd60a',28,'center',900)}
  else{[['물',[[0,30]]],['소금물',[[0,25],[1,6]]],['설탕물',[[0,25],[8,5]]]].forEach(function(q,i){var x=190+i*370;beak5(c,x,380,200,260,210,'rgba(140,190,240,.28)');label(c,'?',x,290,'rgba(255,255,255,.35)',60,'center',900);
      lensBox(c,x,545,135,function(){PR5.cloud(c,x-125,420,250,250,q[1],1,t,i*5+1,13)});label(c,q[0],x,730,'#fff',30,'center',900)});
    tag(c,'겉모습은 똑같이 투명해요',W/2,70,'#ffd60a',28)}
});

/* ---------- 개념 · 혼합물의 특성 변화 ---------- */
(function(){
var PW=boilPts(0,16),PS=boilPts(20,16);
concept5('sc-mixprop','#mixpropCv',function(c,W,H,st,t){
  var s=Math.max(1,st),u=cl5(t/3,0,1);
  if(s===1){[[0,'물',false],[30,'소금 30 g',false],[60,'소금 60 g',true]].forEach(function(q,i){var x=190+i*370,by=650,lv=360,ES=1.35,rho=PR5.rhoSalt(q[0],300);beak5(c,x,by,280,450,lv,'rgba(120,180,240,'+(.28+q[0]/300)+')');
      var fl=rho>PR5.EGG_D,ey=fl?by-lv+92*ES*(PR5.EGG_D/rho)-46*ES:by-4-46*ES;egg5(c,x-20,ey,ES);label(c,q[1],x,by+50,'#fff',30,'center',900);tag(c,'밀도 '+rho.toFixed(2),x,by-490,fl?'#7cf29a':'#ffb38a',28)});
    label(c,'물은 모두 300 g · 밀도 단위 g/mL · 달걀 밀도 약 1.08(예시)',W/2,40,'rgba(255,255,255,.6)',20,'center',700)}
  if(s===2||s===3){var G={x:120,y:70,w:s===3?560:900,h:540};PR5.axes(c,G,16,96,108,4,2,'가열 시간(분)','온도(°C)');
    PR5.trace(c,G,part5(PW,u),16,96,108,0,'#7cc4ff',2);PR5.trace(c,G,part5(PS,u),16,96,108,2,'#ff9f80',2);
    label(c,'● 물',G.x+G.w-10,G.y+G.h-30,'#7cc4ff',24,'right',800);label(c,'■ 소금물 (물 100 g + 소금 20 g)',G.x+G.w-10,G.y+30,'#ff9f80',22,'right',800);
    if(u>=1&&s===2){tag(c,'100 °C 그대로',G.x+G.w*.7,G.y+G.h-(100-96)/12*G.h+36,'#7cc4ff',22);tag(c,'계속 높아져요',G.x+G.w*.75,G.y+G.h-(105.4-96)/12*G.h-34,'#ffb38a',22)}
    if(s===3){var x=900,by=620;beak5(c,x,by,220,300,170,'rgba(150,200,240,.4)');PR5.steam(c,x,by-320,t,3,40);
      for(var k=0;k<8;k++){var v=(t*.5+hs5(k))%1;PR5.pk(c,0,x-70+hs5(k*3)*140,by-170-v*200,11)}
      lensBox(c,x,by-80,70,function(){PR5.cloud(c,x-62,by-142,124,124,[[0,7],[1,4]],1,t,4,9)});
      label(c,'○ 물만 날아가요',x,by-410,'#7cc4ff',24,'center',800);label(c,'◆ 소금은 남아요',x,by+46,'#f5f5f5',24,'center',800)}}
  if(s===4){var G2={x:120,y:90,w:880,h:520},Y=function(v){return G2.y+G2.h-(v+6)/18*G2.h},X=function(m){return G2.x+m/20*G2.w};PR5.axes(c,G2,20,-6,12,4,2,'냉각 시간(분)','온도(°C)');
    var a=[[0,10],[4,0],[13,0],[16,-4],[20,-6]],b=[[0,10],[4.3,-2.1],[10,-3.2],[16,-5],[20,-6]];
    [[a,'#7cc4ff',0],[b,'#ff9f80',2]].forEach(function(q){var n=Math.max(2,Math.round(q[0].length*u+.4));c.strokeStyle=q[1];c.lineWidth=4;c.setLineDash(q[2]?[4,6]:[]);c.beginPath();q[0].slice(0,n).forEach(function(p,i){i?c.lineTo(X(p[0]),Y(p[1])):c.moveTo(X(p[0]),Y(p[1]))});c.stroke();c.setLineDash([]);q[0].slice(0,n).forEach(function(p){PR5.mark(c,q[2],X(p[0]),Y(p[1]),7,q[1],false)})});
    label(c,'● 물 · 0 °C에서 얼기 시작',X(9),Y(0)-16,'#7cc4ff',22,'center',800);if(u>=1)label(c,'■ 소금물 · 0 °C보다 낮은 온도에서 얼기 시작',X(1),Y(-5),'#ffb38a',22,'left',800);
    label(c,'예시 그래프',G2.x+G2.w,G2.y-14,'rgba(255,255,255,.5)',18,'right',600)}
});
})();

/* ---------- 표지 (정답·숫자 없음) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c1626');g.addColorStop(1,'#06090f');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<40;i++){var x=(hs5(i)*W+t*12*(hs5(i*3)-.5)+W)%W,y=(hs5(i*7)*H*.7+Math.sin(t*.4+i)*20);c.globalAlpha=.12+.18*hs5(i*5);PR5.pk(c,[0,1,3,7][i%4],x,y,6+10*hs5(i*9));c.globalAlpha=1}
  var by=700;c.fillStyle='#22262e';c.fillRect(0,by,W,H-by);c.fillStyle='#343a45';c.fillRect(0,by,W,8);
  /* 투명한 두 액체 · 흙탕물 · 화강암 · 금반지 (이름·답 없음) */
  [960,1180].forEach(function(x){beak5(c,x,by,190,320,250,'rgba(140,190,240,.30)');label(c,'?',x,by-345,'#ffd60a',64,'center',900)});
  c.save();var mg=c.createLinearGradient(0,by-250,0,by);mg.addColorStop(0,'rgba(150,120,80,.3)');mg.addColorStop(1,'rgba(110,80,45,.85)');c.fillStyle=mg;c.fillRect(1307,by-250,186,248);
  for(var k=0;k<30;k++){var a=t*.8+k,gx=1400+Math.cos(a)*70*hs5(k),gy=by-125+Math.sin(a*1.3)*100*hs5(k*3);c.fillStyle='#7a5a36';c.beginPath();c.arc(gx,gy,3+2*hs5(k),0,TAU5);c.fill()}c.restore();PR5.beakerGlass(c,1400,by,190,320);
  c.fillStyle='#c9c2b8';rr(c,1540,by-150,170,150,22);c.fill();for(var m=0;m<80;m++){c.fillStyle=['#e8e6e1','#e7b7a8','#2c2a2b'][m%3];c.beginPath();c.ellipse(1552+hs5(m*3)*146,by-140+hs5(m*5)*130,5,3.5,hs5(m),0,TAU5);c.fill()}
  ring5(c,1680,by+90,64,true,t);ring5(c,1840,by+90,64,false,t);
  var sh=c.createLinearGradient(0,0,W*.55,0);sh.addColorStop(0,'rgba(8,12,20,.85)');sh.addColorStop(1,'rgba(8,12,20,0)');c.fillStyle=sh;c.fillRect(0,0,W*.55,H);
};

/* ---------- 정리 카드 ---------- */
(function(){
  var PW=boilPts(0,16),PS=boilPts(20,16);
  END=[
   function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');[[w*.27,false,'순물질','#9fd3ff'],[w*.73,true,'혼합물','#ffb878']].forEach(function(q){c.save();c.beginPath();c.arc(q[0],h*.5,96,0,TAU5);c.fillStyle='#0a1018';c.fill();c.clip();
       PR5.cloud(c,q[0]-90,h*.5-90,180,180,q[1]?[[0,9],[1,4],[3,3]]:[[0,15]],1,t,q[1]?7:3,12);c.restore();c.strokeStyle='#c9a86a';c.lineWidth=6;c.beginPath();c.arc(q[0],h*.5,96,0,TAU5);c.stroke();label(c,q[2],q[0],h-14,q[3],26,'center',900)});
     label(c,'한 가지 · 여러 가지',w/2,34,'#ffd60a',Math.round(w*.05),'center',900)},
   function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var G={x:64,y:60,w:w-96,h:h-110},u=cl5(t/3,0,1);c.strokeStyle='rgba(230,238,246,.8)';c.lineWidth=2;c.beginPath();c.moveTo(G.x,G.y);c.lineTo(G.x,G.y+G.h);c.lineTo(G.x+G.w,G.y+G.h);c.stroke();
     var X=function(m){return G.x+m/16*G.w},Y=function(v){return G.y+G.h-(v-96)/12*G.h};[[PW,'#7cc4ff',[]],[PS,'#ff9f80',[4,6]]].forEach(function(q){var p=part5(q[0],u);c.strokeStyle=q[1];c.lineWidth=4;c.setLineDash(q[2]);c.beginPath();p.forEach(function(a,i){var v=Math.max(96,a[1]);i?c.lineTo(X(a[0]),Y(v)):c.moveTo(X(a[0]),Y(v))});c.stroke();c.setLineDash([])});
     if(u>=1){label(c,'● 물 일정',X(11),Y(100)+30,'#7cc4ff',22,'center',900);label(c,'■ 소금물 계속↑',X(10),Y(106)-6,'#ffb38a',22,'center',900)}
     label(c,'끓는 동안의 온도',w/2,38,'#ffd60a',Math.round(w*.05),'center',900);label(c,'시간',G.x+G.w,G.y+G.h+28,'#c7d2e0',20,'right',700)},
   function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');[[w*.27,'균일','#7cf29a',false],[w*.73,'불균일','#ffb878',true]].forEach(function(q){var x=q[0]-90,y=50;c.fillStyle='#0a1018';rr(c,x,y,180,200,12);c.fill();c.save();rr(c,x,y,180,200,12);c.clip();
       if(!q[3])PR5.cloud(c,x+6,y+6,168,188,[[0,22],[1,6]],1,t,11,11);else{PR5.cloud(c,x+6,y+6,168,188,[[0,20]],1,t,12,11);for(var k=0;k<5;k++){c.fillStyle='#8a6438';c.beginPath();c.arc(x+30+hs5(k)*120,y+150+hs5(k*3)*40-(k===0?110:0),16,0,TAU5);c.fill();c.strokeStyle='#5b3f20';c.lineWidth=2;c.stroke()}}
       c.restore();c.strokeStyle='rgba(225,240,255,.7)';c.lineWidth=3;rr(c,x,y,180,200,12);c.stroke();label(c,q[1],q[0],h-14,q[2],26,'center',900)});
     label(c,'고르게 · 고르지 않게',w/2,34,'#ffd60a',Math.round(w*.05),'center',900)}
  ];
})();
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(1,function(c,w,h,t){EndFx.flow(c,[[0.131*w,0.833*h],[0.291*w,0.833*h],[0.304*w,0.676*h],[0.310*w,0.624*h],[0.935*w,0.624*h]],t,4,'#7cc4ff');EndFx.flow(c,[[0.131*w,0.833*h],[0.304*w,0.833*h],[0.310*w,0.599*h],[0.323*w,0.425*h],[0.506*w,0.401*h],[0.717*w,0.362*h],[0.935*w,0.300*h]],t,4,'#ffb38a')});
