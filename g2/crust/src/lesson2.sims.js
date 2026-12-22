/* 지권의 변화 2차시 「광물의 특성」 · 장면 그림과 실험 연결
   실험: cr2-core.js 의 CR2.createStreak (색과 조흔색) · CR2.createScratch (굳기: 석영과 방해석) · CR2.createTest (염산 반응과 자성)
   과학 약속: 표지·도입·예상 화면에는 결과(조흔색·흠집·거품·클립)를 그리지 않는다. 광물 모양은 단순하게 그리고 크기·가루·거품은 과장이라 밝힌다.
   석영·방해석·장석·흑운모 조흔색 흰색, 자철석 검은색, 적철석 적갈색. 거품은 방해석, 클립은 자철석만. 굳기는 석영·방해석의 상대 비교.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make,onStep){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 줄인 만큼 그림 속 글자(30px 이하)는 ×1.2 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.2):n)+'px'}))}});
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
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s,instant){if(onStep)onStep(core,s,instant);core.draw(c)}});
  return core;
}
bindLab('sc-streak','#strkCv','#strkLog','#strkRe',function(){return CR2.createStreak()});
bindLab('sc-scratch','#scrCv','#scrLog','#scrRe',function(){return CR2.createScratch()});
bindLab('sc-test','#tstCv','#tstLog','#tstRe',function(){return CR2.createTest()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,hs=CR2.hs,lump=CR2.lump,M=CR2.M;
function cl1(v,a,b){return Math.max(a,Math.min(b,v))}
function concept2(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);draw(c,W,H,st,t);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;frame(0)}});
}
function name(c,k,x,y,px){tag(c,M[k].n,x,y,'#fff',px||26,'#1b2634')}
/* 화강암: 덩어리 모양 안에 석영(반투명 회색)·장석(분홍·흰)·흑운모(검은 판) 알갱이 */
function graniteShape(c,x,y,rx,ry,seed){c.beginPath();for(var i=0;i<14;i++){var a=i*TAU/14,k=.9+.18*hs(seed+i);var px=x+Math.cos(a)*rx*k,py=y+Math.sin(a)*ry*k;i?c.lineTo(px,py):c.moveTo(px,py)}c.closePath()}
function grains(c,x,y,w,h,s,seed){var cols=['#c9ced4','#d9a999','#2b2724','#efe6df','#d9a999','#bfc6cc'],nx=Math.ceil(w/s)+1,ny=Math.ceil(h/s)+1;
  c.fillStyle='#cdbdb2';c.fillRect(x,y,w,h);
  for(var j=0;j<ny;j++)for(var i=0;i<nx;i++){var id=i*31+j*17+seed,gx=x+i*s+(j%2)*s*.5+(hs(id)-.5)*s*.6,gy=y+j*s+(hs(id*3)-.5)*s*.6,kind=Math.floor(hs(id*5)*6),n=6;
    c.fillStyle=cols[kind];c.beginPath();for(var k=0;k<n;k++){var a=k*TAU/n+hs(id+k)*.7,r=s*(.5+.28*hs(id*7+k));var px=gx+Math.cos(a)*r,py=gy+Math.sin(a)*r*(kind===2?.55:1);k?c.lineTo(px,py):c.moveTo(px,py)}c.closePath();c.fill();
    c.strokeStyle='rgba(70,55,48,.35)';c.lineWidth=1.2;c.stroke();
    if(kind===0||kind===5){c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(gx-s*.12,gy-s*.14,s*.09,0,TAU);c.fill()}
    if(kind===2){c.strokeStyle='rgba(210,180,120,.6)';c.beginPath();c.moveTo(gx-s*.3,gy);c.lineTo(gx+s*.3,gy-s*.04);c.stroke()}}}
function granite(c,x,y,rx,ry,s){c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(x+rx*.1,y+ry*.92,rx*1.02,ry*.2,0,0,TAU);c.fill();
  c.save();graniteShape(c,x,y,rx,ry,4);c.clip();grains(c,x-rx*1.2,y-ry*1.2,rx*2.4,ry*2.4,s,9);var g=c.createRadialGradient(x-rx*.4,y-ry*.5,10,x,y,rx*1.2);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(1,'rgba(0,0,0,.42)');c.fillStyle=g;c.fillRect(x-rx*1.2,y-ry*1.2,rx*2.4,ry*2.4);c.restore();
  c.strokeStyle='rgba(40,32,28,.8)';c.lineWidth=2;graniteShape(c,x,y,rx,ry,4);c.stroke()}
function lens(c,x,y,r,t){c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();grains(c,x-r,y-r,2*r,2*r,r*.3,21);c.restore();
  c.strokeStyle='#3a434f';c.lineWidth=16;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();c.strokeStyle='#aeb9c6';c.lineWidth=7;c.stroke();
  c.strokeStyle='#8a6a45';c.lineWidth=22;c.lineCap='round';c.beginPath();c.moveTo(x+r*.74,y+r*.74);c.lineTo(x+r*1.2,y+r*1.2);c.stroke()}
function plateS(c,x,y,w,h,k,seed){CR2.plate(c,x,y,w,h);if(k)CR2.powder(c,x+w*.2,y+h*.68,x+w*.8,y+h*.34,k,seed||5)}
function dropperS(c,x,y){c.fillStyle='#c0392b';rr(c,x-16,y-62,32,38,14,'#c0392b');c.fillStyle='#2b333d';rr(c,x-20,y-28,40,11,4,'#2b333d');c.fillStyle='rgba(215,235,255,.25)';c.strokeStyle='rgba(230,242,255,.95)';c.lineWidth=3;c.beginPath();c.moveTo(x-10,y-17);c.lineTo(x-10,y+34);c.lineTo(x-3,y+58);c.lineTo(x+3,y+58);c.lineTo(x+10,y+34);c.lineTo(x+10,y-17);c.closePath();c.fill();c.stroke()}
function bubbles(c,x,y,w,t,n){for(var i=0;i<n;i++){var u=(t*(.5+.5*hs(i))+hs(i*7))%1,bx=x+(hs(i*3)-.5)*w,by=y-u*80;c.strokeStyle='rgba(255,255,255,'+(1-u)+')';c.fillStyle='rgba(220,242,255,'+(.3*(1-u))+')';c.lineWidth=2;c.beginPath();c.arc(bx,by,2+7*hs(i*5),0,TAU);c.fill();c.stroke()}}
function clips(c,x,y,n,spread,seed){for(var i=0;i<n;i++)CR2.clip(c,x+(hs(seed+i)-.5)*spread,y+(hs(seed+i*3)-.5)*spread*.35,(hs(seed+i*5)-.5)*2.6,1)}
function clingClips(c,x,y,r){for(var i=0;i<11;i++){var a=.15+i/11*(TAU*.55)+hs(i)*.15;CR2.clip(c,x+Math.cos(a)*r*1.02,y+Math.sin(a)*r*.86,a,1)}}

/* ---------- 도입: 암석 속 알갱이 ---------- */
concept2('sc-rock','#rockCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  if(s<=3){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1b2a3c');g.addColorStop(1,'#0d1520');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#3a332b';c.beginPath();c.ellipse(560,720,700,160,0,0,TAU);c.fill();
    for(var i=0;i<60;i++)dot(c,hs(i)*W,640+hs(i*3)*110,3+5*hs(i*5),['#6b5d4f','#8a7b6a','#544a40'][i%3]);
    if(s===1){granite(c,560,410,300,230,34);tag(c,'암석',560,110,'#ffd60a',34);label(c,'온통 한 가지 색일까?',560,700,'#fff',30,'center',900)}
    else{granite(c,270,440,220,180,26);var cx=760,cy=370,r=250;c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=3;c.setLineDash([9,8]);c.beginPath();c.moveTo(320,390);c.lineTo(cx-r*.93,cy-r*.3);c.moveTo(330,480);c.lineTo(cx-r*.75,cy+r*.66);c.stroke();c.setLineDash([]);
      c.beginPath();c.arc(320,435,48,0,TAU);c.stroke();lens(c,cx,cy,r,t);
      if(s===3){tag(c,'석영 · 반투명',560,110,'#fff',26,'#46525f');tag(c,'장석 · 분홍·흰색',830,110,'#fff',26,'#7a4a3c');tag(c,'흑운모 · 검은색',1000,690,'#fff',26,'#211d1a');
        [[560,126,700,290],[830,126,800,300],[990,662,860,480]].forEach(function(p){c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[2],p[3]);c.stroke();dot(c,p[2],p[3],7,'#fff')});
        tag(c,'이 알갱이 하나하나가 광물',300,700,'#ffd60a',30)}
      else tag(c,'색이 다른 알갱이가 모여 있어요',430,700,'#7cf29a',30)}}
  else{tag(c,'조암 광물 · 암석을 주로 이루는 광물',560,62,'#ffd60a',32);
    c.fillStyle='rgba(255,255,255,.08)';rr(c,30,100,330,630,18);c.fill();c.fillStyle='rgba(0,0,0,.35)';rr(c,380,100,710,630,18);c.fill();
    label(c,'밝은색',195,150,'#fff8d8',34,'center',900);label(c,'어두운색',735,150,'#9fb6cc',34,'center',900);
    [['quartz',195,270],['feld',195,540],['biotite',500,270],['hornblende',735,270],['augite',970,270],['olivine',735,540]].forEach(function(p,i){lump(c,p[1],p[2],p[0]==='olivine'?92:88,p[0],CR2.seed(p[0])+i);name(c,p[0],p[1],p[2]+132,28)})}
});

/* ---------- 개념 · 색과 조흔색 ---------- */
concept2('sc-cstreak','#cstCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  if(s===1){tag(c,'색 · 눈에 보이는 색',560,70,'#ffd60a',32);
    [['quartz',180,250],['feld',420,250],['biotite',660,250],['hornblende',900,250],['augite',300,530],['olivine',780,530]].forEach(function(p){lump(c,p[1],p[2],90,p[0],CR2.seed(p[0]));name(c,p[0],p[1],p[2]+130);tag(c,p[0]==='quartz'||p[0]==='feld'?'밝은색':'어두운색',p[1],p[2]-108,p[0]==='quartz'||p[0]==='feld'?'#fff3b0':'#9fb6cc',22)})}
  else if(s===2){var u=(t*.35)%1.3,uu=cl1(u,0,1),x=260+uu*560,y=520-uu*200;CR2.plate(c,120,190,880,480);if(uu>.02)CR2.powder(c,260,560,x,y+40,'hematite',5);lump(c,x,y,80,'hematite',47);
    tag(c,'조흔판에 긁으면 광물 가루가 남아요',560,80,'#ffd60a',32);tag(c,'이 가루 색 = 조흔색',560,730,'#fff',28)}
  else if(s===3){tag(c,'겉색은 모두 검게 보여도…',560,62,'#fff',30);
    [['magnetite',0],['hematite',1],['biotite',2]].forEach(function(p){var x=200+p[1]*360;lump(c,x,220,92,p[0],CR2.seed(p[0]));name(c,p[0],x,360);arrow(c,x,390,x,450,'#ffd60a',7);plateS(c,x-140,470,280,190,p[0],p[1]*9+3);tag(c,M[p[0]].sn,x,720,p[0]==='hematite'?'#ff9d86':'#fff',30)})}
  else{tag(c,'색이 여러 가지인 석영',560,62,'#fff',30);
    ['q0','q1','q2','q3','q4'].forEach(function(k,i){var x=140+i*210;lump(c,x,200,80,k,CR2.seed(k));tag(c,M[k].cn,x,330,'#fff',24,'#1b2634');arrow(c,x,350,x,410,'#ffd60a',6)});
    CR2.plate(c,40,430,1040,200);['q0','q1','q2','q3','q4'].forEach(function(k,i){var x=140+i*210;CR2.powder(c,x-60,575,x+60,490,k,i*7+2)});tag(c,'조흔색은 모두 흰색',560,700,'#ffd60a',34)}
});

/* ---------- 개념 · 굳기 ---------- */
function groove(c,x,y,n){for(var i=0;i<n;i++){var gx=x-70+hs(i)*110,gy=y-40+hs(i*3)*70;c.strokeStyle='rgba(70,66,56,.9)';c.lineWidth=3.4;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx+38,gy+12);c.stroke();c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=1.6;c.beginPath();c.moveTo(gx+2,gy+3);c.lineTo(gx+40,gy+15);c.stroke()}}
function gem(c,x,y,s){var P=[[-1,-.25],[-.55,-.7],[.55,-.7],[1,-.25],[0,1]];c.fillStyle='#dff4ff';c.beginPath();P.forEach(function(p,i){i?c.lineTo(x+p[0]*s,y+p[1]*s):c.moveTo(x+p[0]*s,y+p[1]*s)});c.closePath();c.fill();
  [[[-1,-.25],[-.35,-.25],[0,1],'#9fd2f2'],[[-.35,-.25],[.35,-.25],[0,1],'#c9ecff'],[[.35,-.25],[1,-.25],[0,1],'#7fbfe6'],[[-.55,-.7],[-.35,-.25],[-1,-.25],'#eefaff'],[[-.55,-.7],[.55,-.7],[.35,-.25],'#b7e2fb'],[[-.55,-.7],[.35,-.25],[-.35,-.25],'#ffffff'],[[.55,-.7],[1,-.25],[.35,-.25],'#d8f1ff']].forEach(function(f){c.fillStyle=f[3];c.beginPath();for(var i=0;i<3;i++)i?c.lineTo(x+f[i][0]*s,y+f[i][1]*s):c.moveTo(x+f[i][0]*s,y+f[i][1]*s);c.closePath();c.fill();c.strokeStyle='rgba(70,120,160,.7)';c.lineWidth=1.5;c.stroke()})}
concept2('sc-chard','#chdCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  if(s===1){lump(c,700,450,190,'calcite',8);groove(c,690,440,Math.min(9,Math.floor((t*3)%12)));var x=520+Math.sin(t*3)*90;lump(c,x,330,120,'quartz',3);
    tag(c,'석영',x,180,'#fff',28,'#1b2634');tag(c,'방해석',860,680,'#fff',28,'#1b2634');tag(c,'긁힘에 얼마나 견딜까? → 굳기',560,80,'#ffd60a',32)}
  else if(s===2){lump(c,290,360,170,'quartz',3);lump(c,830,360,170,'calcite',8);groove(c,830,350,10);name(c,'quartz',290,590,30);name(c,'calcite',830,590,30);
    tag(c,'흠집 없음',290,150,'#7cf29a',30);tag(c,'흠집이 생김',830,150,'#ffb4a8',30);tag(c,'석영이 방해석보다 단단해요',560,700,'#ffd60a',34)}
  else if(s===3){c.fillStyle='#8a8f97';rr(c,150,520,820,150,14,'#8a8f97');for(var i=0;i<150;i++)dot(c,160+hs(i)*800,530+hs(i*3)*130,2+2*hs(i*5),'#6c7078');
    var cx=560,cy=360,R=180;c.save();c.translate(cx,cy);c.rotate(t*4);c.fillStyle='#c5cdd6';c.beginPath();c.arc(0,0,R,0,TAU);c.fill();c.fillStyle='#7d8793';c.beginPath();c.arc(0,0,44,0,TAU);c.fill();
    for(var k=0;k<20;k++){var a=k*TAU/20;c.save();c.rotate(a);gem(c,R+6,0,15);c.restore()}c.restore();
    for(var j=0;j<18;j++){var u=(t*2+hs(j))%1;dot(c,600+u*240+hs(j)*40,520-Math.sin(u*3.14)*90*hs(j*3),3*(1-u)+1,'#ffd27a')}
    tag(c,'다이아몬드를 박은 톱날로 돌을 잘라요',560,80,'#ffd60a',32);tag(c,'아주 단단해서 잘 닳지 않아요',560,730,'#fff',28)}
  else{var u2=(t%3)/3,hit=u2>.35,a2=hit?0:-.9+u2/.35*.9;
    c.fillStyle='#4a3a2c';rr(c,200,600,720,60,10,'#4a3a2c');
    if(!hit)gem(c,540,510,90);else{[[-100,30,-.5],[95,42,.6],[0,0,0]].forEach(function(p,i){c.save();c.translate(540+p[0],520+p[1]);c.rotate(p[2]);gem(c,0,0,i===2?52:42);c.restore()});c.strokeStyle='#ffd60a';c.lineWidth=5;for(var m=0;m<7;m++){var an=-Math.PI+m*Math.PI/6;c.beginPath();c.moveTo(540+Math.cos(an)*120,500+Math.sin(an)*110);c.lineTo(540+Math.cos(an)*165,500+Math.sin(an)*150);c.stroke()}}
    c.save();c.translate(900,420);c.rotate(a2);c.fillStyle='#9a6b3d';rr(c,-330,-18,340,36,14,'#9a6b3d');c.fillStyle='#6d7682';rr(c,-390,-66,90,140,14,'#6d7682');c.fillStyle='rgba(255,255,255,.25)';rr(c,-378,-56,18,118,8,'rgba(255,255,255,.25)');c.restore();
    tag(c,'세게 치면 깨질 수 있어요',560,80,'#ffb4a8',34);tag(c,'단단하다 ≠ 안 깨진다',560,730,'#ffd60a',30)}
});

/* ---------- 개념 · 염산 반응과 자성 ---------- */
concept2('sc-cacid','#cacCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  if(s===1){lump(c,560,500,200,'calcite',8);var u=(t*.9)%1;dropperS(c,540,190);if(u<.5){c.fillStyle='rgba(200,235,255,.95)';c.beginPath();c.arc(540,250+u*2*120,9,0,TAU);c.fill()}
    c.fillStyle='rgba(195,232,255,.55)';c.beginPath();c.ellipse(540,375,60,18,0,0,TAU);c.fill();bubbles(c,540,372,130,t,28);name(c,'calcite',560,700,32);tag(c,'묽은 염산',740,190,'#ffb4a8',28);tag(c,'거품(이산화 탄소)',860,330,'#7cf29a',28)}
  else if(s===2){/* 막대자석 + 클립 */
    var mx=400,my=300;c.fillStyle='#c0392b';rr(c,mx-200,my-45,200,90,10,'#c0392b');c.fillStyle='#2f6fd6';rr(c,mx,my-45,200,90,10,'#2f6fd6');label(c,'N',mx-100,my+12,'#fff',36,'center',900);label(c,'S',mx+100,my+12,'#fff',36,'center',900);
    var p=Math.min(1,(t*.6)%1.6);for(var i=0;i<6;i++){var x0=660+hs(i)*260,y0=480+hs(i*3)*140,x1=mx+206+hs(i*5)*26,y1=my-40+i*16;CR2.clip(c,x0+(x1-x0)*p,y0+(y1-y0)*p,(hs(i)-.5)*2*(1-p)+.1,1.6)}
    tag(c,'쇠붙이를 끌어당기는 성질 = 자성',560,90,'#ffd60a',32);tag(c,'자석의 예',mx,460,'#fff',26)}
  else if(s===3){lump(c,560,370,200,'magnetite',31);clingClips(c,560,370,200);clips(c,560,660,7,360,3);name(c,'magnetite',560,110,32);tag(c,'클립이 달라붙어요',560,730,'#ffd60a',30)}
  else{[['calcite',290,'염산에 거품 ○'],['magnetite',830,'클립이 붙음 ○']].forEach(function(p,i){c.fillStyle='rgba(255,255,255,.06)';rr(c,p[1]-250,40,500,450,20,'rgba(255,255,255,.06)');lump(c,p[1],250,130,p[0],CR2.seed(p[0]));if(i===0){bubbles(c,p[1],160,120,t,18)}else clingClips(c,p[1],250,130);name(c,p[0],p[1],430,28);tag(c,p[2],p[1],90,'#7cf29a',30)});
    c.fillStyle='rgba(255,255,255,.06)';rr(c,40,520,1040,200,20,'rgba(255,255,255,.06)');label(c,'거품 ×, 클립 ×',210,630,'#c7d0da',28,'center',800);['quartz','feld','hematite'].forEach(function(k,i){var x=500+i*200;lump(c,x,600,62,k,CR2.seed(k));name(c,k,x,700,22)})}
});

/* ---------- 개념 · 특성으로 구별하기 ---------- */
function box(c,x,y,w,h,line1,line2,col){rr(c,x-w/2,y-h/2,w,h,16,col||'#1b2634');c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2.5;c.stroke();if(line2){label(c,line1,x,y-6,'#fff',26,'center',900);label(c,line2,x,y+30,'#cfd8e3',21,'center',700)}else label(c,line1,x,y+10,'#fff',28,'center',900)}
function link(c,x1,y1,x2,y2,s,col){arrow(c,x1,y1,x2,y2,col||'#8fa3b8',5);if(s)tag(c,s,(x1+x2)/2,(y1+y2)/2+8,'#ffd60a',22)}
concept2('sc-cid','#cidCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  box(c,560,66,300,76,'광물 조각');
  link(c,500,106,330,196,'어두운색');link(c,620,106,860,196,'밝은색');
  box(c,330,234,270,72,'어두운 광물');box(c,860,234,270,72,'밝은 광물');
  if(s>=2){link(c,330,272,330,330);box(c,330,368,330,72,'클립에 붙을까?',null,'#24405e');link(c,200,406,130,500,'예');link(c,430,406,460,500,'아니요');
    lump(c,130,580,56,'magnetite',31);name(c,'magnetite',130,690,24);box(c,460,538,240,70,'조흔색은?',null,'#24405e');
    link(c,400,574,350,640,'적갈색');link(c,520,574,570,640,'흰색');lump(c,350,688,40,'hematite',47);lump(c,570,688,40,'biotite',22);tag(c,'적철석',350,748,'#fff',20,'#1b2634');tag(c,'흑운모',570,748,'#fff',20,'#1b2634')}
  if(s>=3){link(c,860,272,860,330);box(c,860,368,340,72,'염산에 거품?',null,'#5a2f2a');link(c,780,406,740,500,'예');link(c,950,406,990,500,'아니요');
    lump(c,740,576,56,'calcite',8);name(c,'calcite',740,690,24);lump(c,945,576,46,'quartz',3);lump(c,1045,576,46,'feld',14);tag(c,'석영·장석',995,664,'#fff',22,'#1b2634');label(c,'다른 특성 더 확인',995,706,'#cfd8e3',19,'center',700)}
  if(s>=4)tag(c,'여러 특성 확인!',170,70,'#7cf29a',26);
});

/* ---------- 표지: 동굴 벽의 결정과 노랗게 반짝이는 두 돌 (어느 쪽이 금인지 보이지 않게 같은 모양·색) ---------- */
function prism(c,x,y,w,h,a,col){c.save();c.translate(x,y);c.rotate(a);c.fillStyle=CR2.shade(col,-.12,.93);c.beginPath();c.moveTo(-w/2,0);c.lineTo(-w/2,-h);c.lineTo(0,-h-w*.7);c.lineTo(0,0);c.closePath();c.fill();c.fillStyle=CR2.shade(col,.2,.93);c.beginPath();c.moveTo(0,0);c.lineTo(0,-h-w*.7);c.lineTo(w/2,-h);c.lineTo(w/2,0);c.closePath();c.fill();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;c.beginPath();c.moveTo(-w/2,-h);c.lineTo(0,-h+w*.2);c.lineTo(w/2,-h);c.moveTo(0,-h+w*.2);c.lineTo(0,0);c.stroke();c.restore()}
function glint(c,x,y,r){c.strokeStyle='rgba(255,250,210,.95)';c.lineWidth=3;c.beginPath();c.moveTo(x-r,y);c.lineTo(x+r,y);c.moveTo(x,y-r);c.lineTo(x,y+r);c.stroke();dot(c,x,y,r*.18,'#fff')}
COVER=function(c,W,H,t){
  c.fillStyle='#04070d';c.fillRect(0,0,W,H);
  var g=c.createRadialGradient(1440,420,60,1440,420,900);g.addColorStop(0,'#4a3b30');g.addColorStop(.55,'#231b18');g.addColorStop(1,'#04070d');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<130;i++){var x=940+hs(i)*1000,y=hs(i*3)*720,r=14+46*hs(i*5);c.fillStyle='rgba('+(70+40*hs(i*7)|0)+','+(56+30*hs(i*9)|0)+','+(46+26*hs(i*11)|0)+',.35)';c.beginPath();for(var k=0;k<7;k++){var a=k*TAU/7+hs(i+k),rd=r*(.7+.5*hs(i*13+k));k?c.lineTo(x+Math.cos(a)*rd,y+Math.sin(a)*rd*.7):c.moveTo(x+Math.cos(a)*rd,y+Math.sin(a)*rd*.7)}c.fill()}
  [[1090,300,46,110,-.5,'#d6e6f0'],[1140,290,56,150,-.12,'#d6e6f0'],[1192,305,40,90,.35,'#d6e6f0'],[1660,230,50,120,-.2,'#8d63b5'],[1718,238,62,160,.16,'#8d63b5'],[1776,250,40,86,.55,'#8d63b5'],[1800,640,44,96,.3,'#e7e5da'],[1010,640,38,82,-.4,'#e7e5da']].forEach(function(p){prism(c,p[0],p[1],p[2],p[3],p[4],p[5])});
  /* 바위 선반 */
  c.fillStyle='#4a3c31';c.beginPath();c.moveTo(980,620);c.lineTo(1100,566);c.lineTo(1420,584);c.lineTo(1800,560);c.lineTo(1880,620);c.lineTo(1760,700);c.lineTo(1080,708);c.closePath();c.fill();c.fillStyle='#62503f';c.beginPath();c.moveTo(980,620);c.lineTo(1100,566);c.lineTo(1420,584);c.lineTo(1800,560);c.lineTo(1880,620);c.lineTo(1420,634);c.closePath();c.fill();
  lump(c,1220,500,105,'gold',55);lump(c,1640,500,105,'gold',71);
  glint(c,1170,440,20+10*Math.sin(t*3));glint(c,1272,524,14+8*Math.sin(t*3+2));glint(c,1592,446,20+10*Math.sin(t*3+4));glint(c,1696,520,14+8*Math.sin(t*3+1));
  c.fillStyle='rgba(255,214,10,'+(.75+.2*Math.sin(t*2))+')';c.font='900 170px Pretendard Variable';c.textAlign='center';c.fillText('?',1430,520);
  var sh=c.createLinearGradient(0,0,1100,0);sh.addColorStop(0,'rgba(4,7,13,1)');sh.addColorStop(.72,'rgba(4,7,13,.88)');sh.addColorStop(1,'rgba(4,7,13,0)');c.fillStyle=sh;c.fillRect(0,0,1100,H);
};

/* ---------- 정리 카드 ---------- */
END=[
 function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);granite(c,140,h/2,110,96,18);[['quartz',298],['feld',374],['biotite',456]].forEach(function(p,i){lump(c,p[1],h/2-20,36,p[0],CR2.seed(p[0]));label(c,M[p[0]].n,p[1],h/2+52,'#fff',21,'center',800)});arrow(c,232,h/2-4,262,h/2-12,'#ffd60a',4);label(c,'암석을 이루는 알갱이 = 광물',w/2,h-24,'#ffd60a',23,'center',900)},
 function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);[['magnetite',0],['hematite',1],['biotite',2]].forEach(function(p){var x=90+p[1]*158;lump(c,x,70,42,p[0],CR2.seed(p[0]));plateS(c,x-66,135,132,96,p[0],p[1]*9+3);label(c,M[p[0]].sn,x,268,'#fff',22,'center',900)})},
 function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);lump(c,90,110,52,'calcite',8);groove(c,104,116,4);label(c,'방해석에 흠집',90,215,'#fff',20,'center',800);lump(c,250,120,52,'calcite',8);bubbles(c,250,82,56,t,10);label(c,'염산에 거품',250,215,'#fff',20,'center',800);lump(c,412,100,48,'magnetite',31);clingClips(c,412,100,48);label(c,'클립이 붙음',412,215,'#fff',20,'center',800);label(c,'굳기 · 염산 반응 · 자성',w/2,h-30,'#ffd60a',23,'center',900)}
];
}catch(e){console.error(e)}
runScenes();
