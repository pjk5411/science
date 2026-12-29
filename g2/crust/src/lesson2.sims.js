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
var TAU=6.28318,hs=CR2.hs,lump=CR2.lump,M=CR2.M,tex=CR2.texture;
function cl1(v,a,b){return Math.max(a,Math.min(b,v))}
function concept2(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  var ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();backdrop(c,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function backdrop(c,W,H){var g=c.createRadialGradient(W*.45,H*.3,40,W*.5,H*.55,W*.8);g.addColorStop(0,'#26374f');g.addColorStop(1,'#0a111b');c.fillStyle=g;c.fillRect(0,0,W,H)}
/* 개념 화면 약속: 카드 하나 = 요소 하나, 그림에서 지금 그 부분만 밝게 (퍼지는 고리 · 나머지는 흐리게) */
function pulse(c,x,y,r,t,col){for(var k=0;k<2;k++){var u=(t*.8+k*.5)%1;c.globalAlpha=(1-u)*.95;c.strokeStyle=col||'#ffd60a';c.lineWidth=6;c.beginPath();c.arc(x,y,r*(.82+.34*u),0,TAU);c.stroke()}c.globalAlpha=1}
function spot(c,x,y,r){var g=c.createRadialGradient(x,y,r*.2,x,y,r*1.35);g.addColorStop(0,'rgba(255,226,120,.34)');g.addColorStop(1,'rgba(255,226,120,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r*1.35,0,TAU);c.fill()}
function name(c,k,x,y,px){tag(c,M[k].n,x,y,'#fff',px||28,'rgba(27,38,52,.95)')}
function table(c,y,W,H){CRA.table(c,0,y,W,H-y);var g=c.createLinearGradient(0,y,0,H);g.addColorStop(0,'rgba(0,0,0,.05)');g.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=g;c.fillRect(0,y,W,H-y);c.fillStyle='rgba(255,230,190,.35)';c.fillRect(0,y,W,3)}
function plateS(c,x,y,w,h,k,seed){CR2.plate(c,x,y,w,h);if(k)CR2.powder(c,x+w*.2,y+h*.68,x+w*.8,y+h*.34,k,seed||5)}
function dropperS(c,x,y){var bg=c.createLinearGradient(x-20,0,x+20,0);bg.addColorStop(0,'#7d1f16');bg.addColorStop(.35,'#e65a47');bg.addColorStop(1,'#8e241a');rr(c,x-18,y-66,36,42,16,bg);rr(c,x-10,y-60,7,26,4,'rgba(255,255,255,.45)');var cg=c.createLinearGradient(x-22,0,x+22,0);cg.addColorStop(0,'#171c22');cg.addColorStop(.4,'#5a6676');cg.addColorStop(1,'#1d232b');rr(c,x-22,y-28,44,13,4,cg);
  c.fillStyle='rgba(215,235,255,.22)';c.strokeStyle='rgba(230,242,255,.95)';c.lineWidth=3;c.beginPath();c.moveTo(x-11,y-15);c.lineTo(x-11,y+40);c.lineTo(x-3,y+66);c.lineTo(x+3,y+66);c.lineTo(x+11,y+40);c.lineTo(x+11,y-15);c.closePath();c.fill();c.stroke();c.fillStyle='rgba(190,230,255,.6)';c.fillRect(x-8,y+10,16,28);c.fillStyle='rgba(255,255,255,.8)';c.fillRect(x-7,y-10,3,48)}
function bubbles(c,x,y,w,t,n){for(var i=0;i<n;i++){var u=(t*(.5+.5*hs(i))+hs(i*7))%1,bx=x+(hs(i*3)-.5)*w,by=y-u*90,r=3+8*hs(i*5);c.strokeStyle='rgba(255,255,255,'+(1-u)+')';c.fillStyle='rgba(220,242,255,'+(.35*(1-u))+')';c.lineWidth=2.4;c.beginPath();c.arc(bx,by,r,0,TAU);c.fill();c.stroke();dot(c,bx-r*.3,by-r*.3,r*.22,'rgba(255,255,255,'+(1-u)+')')}}
function foam(c,x,y,w,t){for(var i=0;i<26;i++)dot(c,x+(hs(i)-.5)*w,y+(hs(i*3)-.5)*18,3+5*hs(i*5)+Math.sin(t*14+i),'rgba(240,250,255,.85)')}
function clips(c,x,y,n,spread,seed){for(var i=0;i<n;i++)CR2.clip(c,x+(hs(seed+i)-.5)*spread,y+(hs(seed+i*3)-.5)*spread*.12,(hs(seed+i*5)-.5)*2.6,1.4)}
function clingClips(c,x,y,r){for(var i=0;i<13;i++){var a=.05+i/13*(TAU*.56)+hs(i)*.14;CR2.clip(c,x+Math.cos(a)*r*(.86+.12*hs(i*2)),y+Math.sin(a)*r*(.72+.1*hs(i*3)),a,1.3)}}

/* ---------- 도입: 암석 속 알갱이 ---------- */
function lens(c,x,y,r){c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();c.drawImage(tex('grains',420,420,3),x-r,y-r,2*r,2*r);var g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r*1.05);g.addColorStop(0,'rgba(255,255,255,.2)');g.addColorStop(.6,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.45)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore();
  var rim=c.createLinearGradient(x-r,y-r,x+r,y+r);rim.addColorStop(0,'#eef4fa');rim.addColorStop(.35,'#7d8997');rim.addColorStop(.7,'#c6d0da');rim.addColorStop(1,'#4b5563');c.strokeStyle=rim;c.lineWidth=20;c.beginPath();c.arc(x,y,r+4,0,TAU);c.stroke();c.save();c.translate(x,y);c.rotate(Math.PI*.25);var hd=c.createLinearGradient(0,-18,0,18);hd.addColorStop(0,'#b98a55');hd.addColorStop(.5,'#8a5f36');hd.addColorStop(1,'#4d3219');rr(c,r+14,-18,r*.55,36,14,hd);c.restore()}
var SPOT={};
/* (tx,ty) 가까이에서 그 광물 알갱이의 한가운데를 찾음 (돋보기 그림은 420 px 무늬를 지름 2r 로 늘린 것) */
function grainSpot(cx,cy,r,tx,ty,type){var key=type+'|'+tx+'|'+ty;if(SPOT[key])return SPOT[key];var k=2*r/420,u=(tx-cx+r)/k,v=(ty-cy+r)/k;
  for(var d=0;d<140;d+=4)for(var a=0;a<TAU;a+=d?4/d:TAU){var x=Math.round(u+Math.cos(a)*d),y=Math.round(v+Math.sin(a)*d);if(Math.hypot(x-210,y-210)>185)continue;
    if([[0,0],[13,0],[-13,0],[0,13],[0,-13],[9,9],[-9,9],[9,-9],[-9,-9]].every(function(o){return CR2.grainType(x+o[0],y+o[1],3)===type}))return SPOT[key]=[cx-r+x*k,cy-r+y*k]}
  return SPOT[key]=[tx,ty]}
concept2('sc-rock','#rockCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  if(s<=3){if(s===1){var k=760/460;c.save();c.translate(-150,0);c.scale(k,k);CRA.scene(c,t,{wind:false,flowerAt:[[170,0],[205,1],[240,2],[560,0],[600,1]]});c.restore()}else table(c,560,W,H);
    if(s===1){lump(c,610,500,205,'granite',5);tag(c,'암석',610,250,'#ffd60a',38);tag(c,'온통 한 가지 색일까?',560,724,'#fff',34)}
    else{c.globalAlpha=.5;lump(c,250,440,180,'granite',5);c.globalAlpha=1;var cx=760,cy=345,r=270;c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=3;c.setLineDash([9,8]);c.beginPath();c.moveTo(290,388);c.lineTo(cx-r*.82,cy-r*.58);c.moveTo(300,470);c.lineTo(cx-r*.82,cy+r*.58);c.stroke();c.setLineDash([]);c.beginPath();c.arc(295,430,46,0,TAU);c.stroke();lens(c,cx,cy,r);
      if(s===2)pulse(c,cx,cy,r+12,t);
      if(s===3){[['석영 · 반투명',430,60,640,230,'#46525f',0],['장석 · 분홍·흰색',890,60,860,250,'#8a5548',1],['흑운모 · 검은색',930,720,840,520,'#211d1a',3]].forEach(function(p){var q=grainSpot(cx,cy,r,p[3],p[4],p[6]);c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.moveTo(p[1],p[2]+(p[2]<300?14:-42));c.lineTo(q[0],q[1]);c.stroke();pulse(c,q[0],q[1],34,t);dot(c,q[0],q[1],8,'#fff');dot(c,q[0],q[1],4,'#e0245e');tag(c,p[0],p[1],p[2],'#fff',28,p[5])});
        tag(c,'알갱이 하나하나가 광물',270,700,'#ffd60a',30)}
      else tag(c,'색이 다른 알갱이가 모여 있어요',400,700,'#7cf29a',30)}}
  else{tag(c,ok(1)?'조암 광물 · 암석을 주로 이루는 광물':'암석을 주로 이루는 광물 여섯 가지',560,56,'#ffd60a',32);
    rr(c,20,86,356,660,20,'rgba(255,248,216,.1)');rr(c,392,86,708,660,20,'rgba(0,0,0,.32)');
    label(c,'밝은색',198,136,'#fff3b0',36,'center',900);label(c,'어두운색',746,136,'#a9c2da',36,'center',900);
    [['quartz',198,265],['feld',198,555],['biotite',510,265],['hornblende',748,265],['augite',986,265],['olivine',748,555]].forEach(function(p){lump(c,p[1],p[2],p[0]==='biotite'||p[0]==='olivine'?108:100,p[0],CR2.seed(p[0]));name(c,p[0],p[1],p[2]+150,30)})}
});

/* ---------- 개념 · 색과 조흔색 ---------- */
concept2('sc-cstreak','#cstCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  if(s<=2){tag(c,s===1?'색 · 눈에 보이는 색 — 밝은 광물':'색 · 눈에 보이는 색 — 어두운 광물',560,58,'#ffd60a',34);
    [['quartz',180,232,1],['feld',420,232,1],['biotite',690,232,2],['hornblende',940,232,2],['augite',310,578,2],['olivine',800,578,2]].forEach(function(p){var on=p[3]===s;if(on)spot(c,p[1],p[2],130);c.globalAlpha=on?1:.22;lump(c,p[1],p[2],on?112:96,p[0],CR2.seed(p[0]));name(c,p[0],p[1],p[2]+150);if(on||s===2)tag(c,p[3]===1?'밝은색':'어두운색',p[1],p[2]-132,p[3]===1?'#fff3b0':'#a9c2da',26);c.globalAlpha=1})}
  else if(s===3){var u=cl1((t*.35)%1.35,0,1),x=260+u*600,y=520-u*210;CR2.plate(c,90,150,940,530);if(u>.02)CR2.powder(c,260,575,x,y+55,'hematite',5);lump(c,x,y,110,'hematite',CR2.seed('hematite'));
    tag(c,'조흔판에 긁으면 광물 가루가 남아요',560,66,'#ffd60a',34);tag(c,ok(2)?'이 가루 색 = 조흔색':'이 가루 색을 무엇이라고 할까?',560,734,'#fff',30)}
  else if(s<=6){tag(c,'겉색은 모두 검게 보여도…',560,50,'#fff',32);var cur=s-4;
    ['magnetite','hematite','biotite'].forEach(function(k,i){var x=200+i*360,on=i===cur;if(on)spot(c,x,210,140);c.globalAlpha=i>cur?.2:on?1:.4;lump(c,x,208,on?118:100,k,CR2.seed(k));name(c,k,x,362);
      if(i<=cur){arrow(c,x,392,x,452,'#ffd60a',7);var v=on?cl1(t*.8,0,1):1;CR2.plate(c,x-150,470,300,200);if(v>.03)CR2.powder(c,x-90,606,x-90+180*v,538-0,k,i*9+3);tag(c,M[k].sn,x,728,k==='hematite'?'#ff9d86':'#fff',on?38:30)}c.globalAlpha=1;
      if(on){c.strokeStyle='#ffd60a';c.lineWidth=6;rr(c,x-158,462,316,218,24);c.stroke()}})}
  else{tag(c,'색이 여러 가지인 석영',560,50,'#fff',32);
    ['q0','q1','q2','q3','q4'].forEach(function(k,i){var x=130+i*215;lump(c,x,205,92,k,CR2.seed(k));tag(c,M[k].cn,x,355,'#fff',28,'rgba(27,38,52,.95)');arrow(c,x,380,x,440,'#ffd60a',6)});
    CR2.plate(c,30,462,1060,200);['q0','q1','q2','q3','q4'].forEach(function(k,i){var x=130+i*215;CR2.powder(c,x-70,615,x+70,515,k,i*7+2)});tag(c,'조흔색은 모두 흰색',560,730,'#ffd60a',36)}
});

/* ---------- 개념 · 굳기 ---------- */
function groove(c,x,y,n){for(var i=0;i<n;i++){var gx=x-90+hs(i)*140,gy=y-60+hs(i*3)*100;c.lineCap='round';c.strokeStyle='rgba(60,54,44,.85)';c.lineWidth=4;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx+50,gy+16);c.stroke();c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=2;c.beginPath();c.moveTo(gx+2,gy+4);c.lineTo(gx+52,gy+20);c.stroke()}}
function metalBar(c,x,y,w,h,r){var g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#dfe6ee');g.addColorStop(.3,'#8e99a6');g.addColorStop(.55,'#c3ccd6');g.addColorStop(1,'#414a55');rr(c,x,y,w,h,r,g)}
function saw(c,cx,cy,R,a){c.save();c.translate(cx,cy);var sh=c.createRadialGradient(-R*.3,-R*.3,R*.1,0,0,R);sh.addColorStop(0,'#eef3f8');sh.addColorStop(.55,'#9aa6b4');sh.addColorStop(1,'#66707d');c.fillStyle=sh;c.beginPath();c.arc(0,0,R,0,TAU);c.fill();
  c.rotate(a);c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2;for(var j=1;j<7;j++){c.beginPath();c.arc(0,0,R*j/7,hs(j)*6,hs(j)*6+2.2);c.stroke()}for(var k=0;k<22;k++){var an=k*TAU/22;c.save();c.rotate(an);metalBar(c,R-6,-14,26,28,5);c.restore()}c.restore();
  for(var m=0;m<22;m++){var am=a+m*TAU/22;lump(c,cx+Math.cos(am)*(R+14),cy+Math.sin(am)*(R+14),12,'diamond',2,true)}
  var hub=c.createRadialGradient(cx-10,cy-10,4,cx,cy,46);hub.addColorStop(0,'#d7dee6');hub.addColorStop(1,'#39424e');c.fillStyle=hub;c.beginPath();c.arc(cx,cy,46,0,TAU);c.fill();dot(c,cx,cy,12,'#121820')}
concept2('sc-chard','#chdCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  if(s===1){table(c,590,W,H);lump(c,720,450,210,'calcite',8);groove(c,700,420,Math.min(9,Math.floor((t*3)%12)));var x=470+Math.sin(t*3)*100;lump(c,x,330,140,'quartz',3);
    tag(c,'석영',x,160,'#fff',30,'rgba(27,38,52,.95)');tag(c,'방해석',880,668,'#fff',30,'rgba(27,38,52,.95)');tag(c,ok(3)?'긁힘에 얼마나 견딜까? → 굳기':'긁힘에 얼마나 견딜까?',560,58,'#ffd60a',34)}
  else if(s===2){table(c,520,W,H);spot(c,830,380,215);c.globalAlpha=.42;lump(c,295,370,185,'quartz',3);c.globalAlpha=1;lump(c,830,380,205,'calcite',8);groove(c,830,350,12);pulse(c,816,352,130,t);name(c,'quartz',295,660,32);name(c,'calcite',830,660,32);
    tag(c,'흠집 없음',295,100,'#7cf29a',34);tag(c,'흠집이 생김',830,100,'#ffb4a8',34);tag(c,'석영이 방해석보다 단단해요',560,736,'#ffd60a',34)}
  else if(s===3){var cx=560,cy=330,R=200;lump(c,560,640,250,'rock',9);saw(c,cx,cy,R,t*5);
    for(var j=0;j<28;j++){var u=(t*2.2+hs(j))%1;dot(c,600+u*300+hs(j)*40,535-Math.sin(u*3.14)*120*hs(j*3),4*(1-u)+1,j%2?'#ffd27a':'#fff2c0')}
    tag(c,'다이아몬드를 박은 톱날로 돌을 잘라요',560,62,'#ffd60a',34);tag(c,'아주 단단해서 잘 닳지 않아요',560,742,'#fff',30)}
  else{table(c,580,W,H);var u2=(t%3)/3,hit=u2>.35,a2=hit?0:-.9+u2/.35*.9;
    if(!hit)lump(c,520,505,130,'diamond',2);else{lump(c,400,560,62,'diamond',4);lump(c,648,565,58,'diamond',6);lump(c,520,555,82,'diamond',2);c.strokeStyle='#ffd60a';c.lineWidth=6;c.lineCap='round';for(var m=0;m<7;m++){var an=-Math.PI+m*Math.PI/6;c.beginPath();c.moveTo(520+Math.cos(an)*150,500+Math.sin(an)*140);c.lineTo(520+Math.cos(an)*205,500+Math.sin(an)*190);c.stroke()}}
    c.save();c.translate(960,hit?430:420);c.rotate(a2);var wd=c.createLinearGradient(0,-24,0,24);wd.addColorStop(0,'#c08a52');wd.addColorStop(.5,'#96653a');wd.addColorStop(1,'#56371c');rr(c,-390,-22,400,46,18,wd);metalBar(c,-462,-90,108,180,18);c.restore();
    tag(c,'세게 치면 깨질 수 있어요',560,66,'#ffb4a8',36);tag(c,'단단하다 ≠ 안 깨진다',560,736,'#ffd60a',34)}
});

/* ---------- 개념 · 염산 반응과 자성 ---------- */
function magnet(c,mx,my){function half(x,col1,col2,ch){var g=c.createLinearGradient(0,my-55,0,my+55);g.addColorStop(0,col1);g.addColorStop(1,col2);rr(c,x,my-55,230,110,12,g);rr(c,x+8,my-46,214,16,8,'rgba(255,255,255,.28)');label(c,ch,x+115,my+15,'#fff',44,'center',900)}half(mx-230,'#ef5a4a','#8d2018','N');half(mx,'#4f8ff0','#17417f','S')}
concept2('sc-cacid','#cacCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  if(s===1){table(c,590,W,H);lump(c,540,460,215,'calcite',8);var u=(t*.9)%1;dropperS(c,530,130);if(u<.5){c.fillStyle='rgba(200,235,255,.95)';c.beginPath();c.arc(530,200+u*2*130,10,0,TAU);c.fill()}
    foam(c,530,320,140,t);bubbles(c,530,322,150,t,34);name(c,'calcite',540,708,34);tag(c,'묽은 염산',740,150,'#ffb4a8',30);tag(c,'거품 (이산화 탄소)',880,290,'#7cf29a',30)}
  else if(s===2){table(c,600,W,H);var mx=420,my=300;magnet(c,mx,my);
    var p=Math.min(1,(t*.6)%1.6);for(var i=0;i<8;i++){var x0=700+hs(i)*320,y0=480+hs(i*3)*150,x1=mx+236+hs(i*5)*30,y1=my-50+i*14;CR2.clip(c,x0+(x1-x0)*p,y0+(y1-y0)*p,(hs(i)-.5)*2*(1-p)+.1,2)}
    tag(c,ok(4)?'쇠붙이를 끌어당기는 성질 = 자성':'쇠붙이를 끌어당기는 성질은?',560,80,'#ffd60a',34);tag(c,'자석의 예',mx,460,'#fff',30)}
  else if(s===3){table(c,600,W,H);lump(c,560,370,235,'magnetite',CR2.seed('magnetite'));clingClips(c,560,370,220);clips(c,560,668,9,620,3);name(c,'magnetite',560,80,36);tag(c,'클립이 달라붙어요',560,744,'#ffd60a',32)}
  else{[['calcite',292,'염산에 거품 ○'],['magnetite',828,'클립이 붙음 ○']].forEach(function(p,i){rr(c,p[1]-262,20,524,490,22,'rgba(255,255,255,.07)');lump(c,p[1],250,150,p[0],CR2.seed(p[0]));if(i===0){foam(c,p[1]-6,170,100,t);bubbles(c,p[1]-6,172,110,t,24)}else clingClips(c,p[1],250,142);name(c,p[0],p[1],470,32);tag(c,p[2],p[1],70,'#7cf29a',32)});
    rr(c,30,524,1060,224,22,'rgba(255,255,255,.07)');label(c,'거품 ×, 클립 ×',220,648,'#dbe3ec',32,'center',900);['quartz','feld','hematite'].forEach(function(k,i){var x=530+i*220;lump(c,x,615,78,k,CR2.seed(k));name(c,k,x,734,26)})}
});

/* ---------- 개념 · 특성으로 구별하기 ---------- */
function box(c,x,y,w,h,line1,col){var g=c.createLinearGradient(0,y-h/2,0,y+h/2);g.addColorStop(0,col||'#2a3a50');g.addColorStop(1,'#141e2b');rr(c,x-w/2,y-h/2,w,h,18,g);c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=2.5;c.stroke();label(c,line1,x,y+11,'#fff',31,'center',900)}
function link(c,x1,y1,x2,y2,s){arrow(c,x1,y1,x2,y2,'#93a9c0',6);if(s)tag(c,s,(x1+x2)/2,(y1+y2)/2+10,'#ffd60a',25)}
concept2('sc-cid','#cidCv',function(c,W,H,st,t){
  var s=Math.max(1,st),all=s>=5;
  function A(n){c.globalAlpha=(all||s===n)?1:.26}
  if(!all){if(s===1)spot(c,560,150,330);else if(s===2)spot(c,200,520,210);else if(s===3)spot(c,480,630,230);else spot(c,870,520,270)}
  A(1);box(c,560,52,310,76,'광물 조각');link(c,480,94,330,176,'어두운색');link(c,640,94,860,176,'밝은색');box(c,330,216,290,76,'어두운 광물');box(c,860,216,290,76,'밝은 광물');
  if(s>=2){A(2);link(c,330,256,330,316);box(c,330,356,350,76,'클립에 붙을까?','#2b5078');link(c,190,396,125,486,'예');lump(c,128,572,s===2?96:82,'magnetite',CR2.seed('magnetite'));if(s===2)clingClips(c,128,572,92);name(c,'magnetite',128,702,27)}
  if(s>=3){A(3);link(c,440,396,470,486,'아니요');box(c,470,526,250,72,'조흔색은?','#2b5078');link(c,400,564,352,628,'적갈색');link(c,540,564,590,628,'흰색');lump(c,352,676,52,'hematite',CR2.seed('hematite'));lump(c,592,676,56,'biotite',CR2.seed('biotite'));name(c,'hematite',352,744,23);name(c,'biotite',592,744,23)}
  if(s>=4){A(4);link(c,860,256,860,316);box(c,860,356,360,76,'염산에 거품?','#6b342d');link(c,770,396,745,486,'예');link(c,950,396,995,486,'아니요');
    lump(c,745,572,82,'calcite',8);if(s===4){foam(c,740,500,90,t);bubbles(c,740,502,90,t,16)}name(c,'calcite',745,702,27);lump(c,948,568,62,'quartz',3);lump(c,1052,576,58,'feld',14);tag(c,'석영·장석',1000,678,'#fff',25,'rgba(27,38,52,.95)');label(c,'다른 특성 더 확인',962,724,'#dbe3ec',23,'center',700)}
  c.globalAlpha=1;
  if(all)tag(c,'여러 특성 확인!',165,62,'#7cf29a',30);
});

/* ---------- 표지: 동굴 벽의 결정과 노랗게 반짝이는 두 돌 (어느 쪽이 금인지 보이지 않게 같은 모양·색) ---------- */
function glint(c,x,y,r){var g=c.createRadialGradient(x,y,0,x,y,r*.9);g.addColorStop(0,'rgba(255,252,225,.95)');g.addColorStop(1,'rgba(255,240,170,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r*.9,0,TAU);c.fill();c.strokeStyle='rgba(255,250,215,.95)';c.lineWidth=2.5;c.beginPath();c.moveTo(x-r*1.5,y);c.lineTo(x+r*1.5,y);c.moveTo(x,y-r*1.5);c.lineTo(x,y+r*1.5);c.stroke()}
function crystal(c,x,y,r,a,key,seed){c.save();c.translate(x,y);c.rotate(a);lump(c,0,-r*.6,r,key,seed,true);c.restore()}
COVER=function(c,W,H,t){
  c.drawImage(tex('cave',640,360,2),0,0,W,H);
  var lg=c.createRadialGradient(1430,430,40,1430,430,760);lg.addColorStop(0,'rgba(255,196,110,.3)');lg.addColorStop(.6,'rgba(255,170,90,.05)');lg.addColorStop(1,'rgba(0,0,0,.45)');c.fillStyle=lg;c.fillRect(0,0,W,H);
  [[1075,330,95,-.55],[1150,300,130,-.1],[1232,336,82,.42]].forEach(function(p,i){crystal(c,p[0],p[1],p[2],p[3],'crystal',i+2)});
  [[1650,250,100,-.4],[1735,232,140,.1],[1826,272,86,.55]].forEach(function(p,i){crystal(c,p[0],p[1],p[2],p[3],'q2',i+4)});
  crystal(c,1855,700,90,.35,'crystal',9);crystal(c,1000,705,70,-.5,'crystal',11);
  c.save();c.translate(1440,672);c.scale(1.32,.78);lump(c,0,0,300,'rock',4);c.restore();
  lump(c,1222,496,150,'gold',55);lump(c,1668,496,150,'gold',56);
  glint(c,1160,430,18+9*Math.sin(t*3));glint(c,1290,520,11+7*Math.sin(t*3+2));glint(c,1606,430,18+9*Math.sin(t*3+4));glint(c,1736,520,11+7*Math.sin(t*3+1));
  c.save();c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=24;c.fillStyle='rgba(255,214,10,'+(.8+.2*Math.sin(t*2))+')';c.font='900 180px Pretendard Variable';c.textAlign='center';c.fillText('?',1446,540);c.restore();
  var sh=c.createLinearGradient(0,0,1120,0);sh.addColorStop(0,'rgba(4,7,13,.96)');sh.addColorStop(.7,'rgba(4,7,13,.82)');sh.addColorStop(1,'rgba(4,7,13,0)');c.fillStyle=sh;c.fillRect(0,0,1120,H);
};

/* ---------- 정리 카드 ---------- */
END=[
 function(c,w,h,t){backdrop(c,w,h);lump(c,105,116,86,'granite',5);arrow(c,192,112,224,108,'#ffd60a',5);[['quartz',262],['feld',350],['biotite',444]].forEach(function(p){lump(c,p[1],112,40,p[0],CR2.seed(p[0]));label(c,M[p[0]].n,p[1],194,'#fff',20,'center',900)});label(c,'암석 속 알갱이 = 광물',w/2,h-26,'#ffd60a',24,'center',900)},
 function(c,w,h,t){backdrop(c,w,h);['magnetite','hematite','biotite'].forEach(function(k,i){var x=90+i*158;lump(c,x,70,52,k,CR2.seed(k));plateS(c,x-66,140,132,92,k,i*9+3);label(c,M[k].sn,x,274,'#fff',23,'center',900)})},
 function(c,w,h,t){backdrop(c,w,h);lump(c,86,104,62,'calcite',8);groove(c,104,110,3);label(c,'흠집',86,214,'#fff',23,'center',900);lump(c,248,112,62,'calcite',8);bubbles(c,246,76,66,t,12);label(c,'거품',248,214,'#fff',23,'center',900);lump(c,410,100,58,'magnetite',CR2.seed('magnetite'));clingClips(c,410,100,56);label(c,'클립',410,214,'#fff',23,'center',900);label(c,'굳기 · 염산 반응 · 자성',w/2,h-30,'#ffd60a',24,'center',900)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(0,function(c,w,h,t){EndFx.flow(c,[[0.388*w,0.373*h],[0.451*w,0.359*h]],t,1.2,'#ffd60a');var k=EndFx.k(t,3,1.6);if(k===0){EndFx.ring(c,0.530*w,0.373*h,0.097*w,t)}if(k===1){EndFx.ring(c,0.705*w,0.380*h,0.097*w,t)}if(k===2){EndFx.ring(c,0.897*w,0.373*h,0.097*w,t)}});
EndFx.add(1,function(c,w,h,t){var k=EndFx.k(t,3,1.6);if(k===0){EndFx.box(c,0.049*w,0.463*h,0.270*w,0.348*h,t)}if(k===1){EndFx.box(c,0.367*w,0.463*h,0.270*w,0.348*h,t)}if(k===2){EndFx.box(c,0.684*w,0.463*h,0.270*w,0.348*h,t)}});
