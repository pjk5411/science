/* 생식과 유전 8차시 「멘델의 유전 실험」 · 장면 그림과 실험 연결
   실험: rp8-core.js 의 RP8.createPollen · createPure · createCross (글씨·도형은 RP3 를 빌려 씀)
   과학 약속: 자가수분 = 같은 그루, 타가수분 = 다른 그루. 우성·열성·분리의 법칙과 비율은 9차시 몫.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.12):n)+'px'}))}});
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
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-pollen','#poCv','#poLog','#poRe',function(){return RP8.createPollen()});
bindLab('sc-pure','#puCv','#puLog','#puRe',function(){return RP8.createPure()});
bindLab('sc-cross','#crCv','#crLog','#crRe',function(){return RP8.createCross()});
}catch(e){console.error(e)}

try{
var E3=RP3,K=RP8,T3=E3.T,bx3=E3.box,el3=E3.el,dt3=E3.dot,ln3=E3.line;
function concept3(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,since=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,st,t,Math.max(0,t-since),ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;tt=(ts-t0)/1000;frame(tt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;tt=0;since=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};if(b.st!==st)since=tt;st=b.st;ok=b.ok;frame(tt)}});
}
function ez8(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
function note(c,str,y,col,px){bx3(c,110,y-10,900,80,20,'rgba(5,14,24,.95)','#ffd60a',3);T3(c,str,560,y+44,col||'#ffd60a',px||40,'center',900,860)}
function eight(g){var a=[],i;for(i=0;i<8;i++)a.push((g||'').indexOf(String(i))>=0?'G':'Y');return a}
/* 도입 */
concept3('sc-look','#lkCv',function(c,s,t,u){
  T3(c,'완두',560,66,'#fff',46,'center',900);
  K.plant(c,200,650,500,t);K.plant(c,940,650,460,t+2);
  K.pod(c,560,250,520,['Y','Y','Y','Y','Y','Y','Y'],{name:true});
  if(s>=2)K.pod(c,560,500,520,['G','G','G','G','G','G','G'],{name:true});
  if(s>=3)note(c,'특징은 어떻게 전달될까?',650);
});
/* 형질 · 대립형질: 일곱 가지 */
var TRAIT=['씨 모양','씨 색','꽃잎 색','꼬투리 모양','꼬투리 색','꽃 위치','줄기 키'];
var VAL=[['둥글다','주름지다'],['노란색','초록색'],['보라색','흰색'],['매끈하다','잘록하다'],['초록색','노란색'],['잎겨드랑이','줄기 끝'],['크다','작다']];
function podShape(c,x,y,col,pinch){
  c.beginPath();
  if(pinch){c.moveTo(x-60,y);c.bezierCurveTo(x-48,y-30,x-28,y-26,x-18,y-9);c.bezierCurveTo(x-8,y-28,x+10,y-28,x+18,y-9);c.bezierCurveTo(x+30,y-28,x+52,y-22,x+60,y-6);c.bezierCurveTo(x+52,y+24,x+30,y+24,x+18,y+8);c.bezierCurveTo(x+8,y+28,x-8,y+28,x-18,y+8);c.bezierCurveTo(x-30,y+28,x-50,y+24,x-60,y)}
  else{c.moveTo(x-60,y);c.bezierCurveTo(x-30,y-36,x+36,y-36,x+60,y-8);c.bezierCurveTo(x+30,y+30,x-30,y+30,x-60,y)}
  c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='#e8f7c8';c.lineWidth=2.5;c.stroke();
}
function icon(c,i,j,x,y){
  if(i===0)K.seed(c,x,y,28,'Y',{wrinkle:j===1});
  else if(i===1)K.seed(c,x,y,28,j?'G':'Y');
  else if(i===2)K.bloom(c,x,y+12,.8,j?'w':'p');
  else if(i===3)podShape(c,x,y,'#5f9e38',j===1);
  else if(i===4)podShape(c,x,y,j?'#e2c93f':'#5f9e38',false);
  else if(i===5){ln3(c,x,y+34,x,y-24,'#6ca544',7);K.leaf(c,x,y+6,-.5,.55);K.leaf(c,x,y+6,Math.PI+.5,.55);if(j)K.bloom(c,x,y-30,.55);else K.bloom(c,x+17,y-8,.55)}
  else{var h=j?30:66;ln3(c,x,y+34,x,y+34-h,'#6ca544',7);K.leaf(c,x,y+28-h*.5,-.5,.4);K.leaf(c,x,y+28-h*.5,Math.PI+.5,.4);dt3(c,x,y+34-h,7,'#c38be0');ln3(c,x-30,y+36,x+30,y+36,'#c77a4d',6)}
}
concept3('sc-c1','#c1Cv',function(c,s,t,u,ok){
  var i,j,y;
  T3(c,'완두의 특징',130,52,'#ffd9a8',36,'center',900,240);
  for(i=0;i<7;i++){
    y=78+i*96;bx3(c,20,y,1080,88,16,s>=3&&i===1?'rgba(255,214,10,.2)':'rgba(255,255,255,.07)',s>=3&&i===1?'#ffd60a':null,4);
    T3(c,TRAIT[i],140,y+56,'#fff',36,'center',900,230);
    for(j=0;j<2;j++){var x=360+j*400;if(j&&s<3)continue;icon(c,i,j,x,y+44);T3(c,VAL[i][j],x+185,y+56,'#e8eefc',36,'center',800,210)}
  }
});
/* 멘델과 완두 */
function drop(c,x,y,r,col){el3(c,x,y,r,r*.92,col,'rgba(255,255,255,.6)',3)}
concept3('sc-c2','#c2Cv',function(c,s,t,u,ok){
  if(s<=1){
    T3(c,'물감처럼 섞인다?',560,80,'#fff',46,'center',900);
    drop(c,240,300,110,'#d9463f');drop(c,560,300,110,'#f7f4ee');arrow(c,700,300,790,300,'#ffd60a',12);drop(c,920,300,110,'#f0a3a0');
    T3(c,'+',400,322,'#ffd60a',70,'center',900);
    T3(c,'빨강',240,470,'#fff',36,'center',800);T3(c,'하양',560,470,'#fff',36,'center',800);T3(c,'분홍',920,470,'#fff',36,'center',800);
    if(s===1)note(c,'19세기 사람들의 생각',610);
  }else{
    T3(c,'완두',560,66,'#fff',48,'center',900);
    K.plant(c,250,600,420,t);
    K.pod(c,780,200,500,eight('25'),{name:true});
    if(s>=3){T3(c,'대립형질이 뚜렷',780,330,'#ffd60a',38,'center',900);T3(c,'기르기 쉬움',780,395,'#ffd60a',38,'center',900);T3(c,'한 세대가 짧음',780,460,'#ffd60a',38,'center',900);T3(c,'자손의 수가 많음',780,525,'#ffd60a',38,'center',900)}
    if(s>=4){K.brush(c,330,190,'가');note(c,'원하는 꽃가루를 묻혀 교배',640)}
    else if(s===2)note(c,'직접 길러 확인하자',640);
  }
});
/* 수분 */
function fly(c,x0,y0,x1,y1,mx,my,t){var i;c.save();c.setLineDash([10,12]);c.strokeStyle='#ffd60a';c.lineWidth=5;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(mx,my,x1,y1);c.stroke();c.restore();
  for(i=0;i<3;i++){var k=(t*.35+i/3)%1,a=1-k;dt3(c,a*a*x0+2*a*k*mx+k*k*x1,a*a*y0+2*a*k*my+k*k*y1,9,'#ffd60a')}}
concept3('sc-c3','#c3Cv',function(c,s,t,u,ok){
  var S=K.STIG,k;
  if(s<=2){
    T3(c,'같은 그루',280,62,'#ffd9a8',44,'center',900);
    K.plant(c,270,640,420,0,{flowers:false});
    K.inside(c,190,300,.62,{});K.inside(c,420,290,.62,{});
    if(s>=1)fly(c,194,265,420+S[0]*.62,290+S[1]*.62,300,110,t);
    ln3(c,560,100,560,590,'rgba(255,255,255,.25)',3);
    T3(c,'다른 그루',840,62,'#9fe8c4',44,'center',900);
    K.plant(c,720,640,360,0,{flowers:false});K.plant(c,960,640,360,0,{flowers:false});
    K.inside(c,720,300,.62,{});K.inside(c,970,300,.62,{});
    if(s>=2)fly(c,724,265,970+S[0]*.62,300+S[1]*.62,850,110,t);
    if(s===1)note(c,ok(3)?'자가수분':'같은 그루의 꽃가루',660);
    if(s===2)note(c,'타가수분',660);
  }else if(s===3){
    T3(c,'겉에서 본 완두 꽃',250,90,'#fff',40,'center',900);K.bloom(c,250,340,4);
    arrow(c,450,340,560,340,'#ffd60a',12);
    T3(c,'속을 보면',820,90,'#fff',40,'center',900);K.inside(c,810,360,1.4,{pollen:[1,1,1,1,1,1,1]});
    note(c,'꽃잎이 암술과 수술을 감싸요',640);
  }else{
    T3(c,'① 수술 없애기',230,80,'#fff',38,'center',900);T3(c,'② 꽃가루 묻히기',590,80,'#fff',38,'center',900);T3(c,'③ 봉지 씌우기',940,80,'#fff',38,'center',900);
    K.inside(c,220,340,.85,{noStamen:true});K.tweezers(c,250,200,true);
    K.inside(c,570,340,.85,{noStamen:true,pollen:['나','나','나','나','나','나']});K.brush(c,608,250+Math.sin(t*2)*6,'나');
    K.inside(c,930,340,.72,{noStamen:true});K.bag(c,930,340,.72);
    note(c,'원하는 꽃가루만 묻혀요',630);
  }
});
/* 순종 · 잡종 */
concept3('sc-c4','#c4Cv',function(c,s,t,u,ok){
  var i,n;
  if(s<=2){
    n=s<=0?1:3;
    T3(c,'자가수분을 되풀이',560,62,'#fff',46,'center',900);
    for(i=0;i<3;i++){var y=170+i*150;T3(c,(i+1)+'번째',140,y+14,'#cfd8ea',34,'center',800);if(i<n){K.pod(c,600,y,560,eight(s>=2&&i===0?'26':''),{name:true});}
      if(s>=2&&i===0){T3(c,'✕ 골라냄',985,y+14,'#ff9d8f',34,'center',900,200)}}
    if(s===1)note(c,ok(4)?'순종':'한 가지 특징만 나타나요',640);
    if(s===2){K.pod(c,600,170,560,eight('26'),{name:true});note(c,'다른 특징이 나온 것은 골라내기',640)}
  }else{
    T3(c,'순종',220,62,'#ffe680',42,'center',900);T3(c,'순종',900,62,'#b8ec86',42,'center',900);
    K.plant(c,220,400,240,t);K.plant(c,900,400,240,t+1,{});
    K.seed(c,370,330,44,'Y',{name:true});K.seed(c,750,330,44,'G',{name:true});
    T3(c,'×',560,260,'#ffd60a',90,'center',900);
    arrow(c,560,300,560,420,'#ffd60a',14);
    T3(c,'잡종 (자손 1대)',560,470,'#fff',44,'center',900);
    K.pod(c,560,600,420,['Y','Y','Y','Y','Y','Y'],{name:true});
  }
});
/* 실험 결과 */
concept3('sc-c5','#c5Cv',function(c,s,t,u,ok){
  var o={name:true,h:50};
  T3(c,'부모 (순종)',170,92,'#cfd8ea',36,'center',800);
  K.seed(c,430,80,48,'Y',{name:true});T3(c,'×',560,102,'#ffd60a',66,'center',900);K.seed(c,690,80,48,'G',{name:true});
  if(s>=1){arrow(c,560,135,560,188,'#ffd60a',12);T3(c,'자손 1대',170,272,'#fff',40,'center',900);K.pod(c,560,260,480,eight(''),o)}
  if(s>=2){arrow(c,900,270,900,440,'#ffd60a',12);T3(c,'자가수분',1010,365,'#ffd60a',34,'center',800,170);T3(c,'자손 2대',170,462,'#fff',40,'center',900);K.pod(c,560,450,480,eight('25'),o)}
  if(s===3){note(c,'섞였다면 초록색은 다시 못 나와요',600)}
  if(s>=4){note(c,'섞이지도, 사라지지도 않았어요',600)}
});
/* 가설 */
function fac(c,x,y,k,r){r=r||30;if(k==='a')dt3(c,x,y,r,'#ffd60a');else{c.fillStyle='#7fd4ff';c.beginPath();c.moveTo(x,y-r*1.1);c.lineTo(x+r*1.05,y+r*.8);c.lineTo(x-r*1.05,y+r*.8);c.closePath();c.fill()}}
function cell8(c,x,y,r){el3(c,x,y,r,r,'rgba(150,200,255,.12)','rgba(200,225,255,.8)',4)}
concept3('sc-c6','#c6Cv',function(c,s,t,u,ok){
  var k;
  if(s<=1){
    T3(c,'부모',300,90,'#fff',42,'center',900);T3(c,'부모',820,90,'#fff',42,'center',900);
    cell8(c,300,250,120);fac(c,260,250,'a',34);fac(c,340,250,'a',34);
    cell8(c,820,250,120);fac(c,780,250,'b',34);fac(c,860,250,'b',34);
    if(s===1){arrow(c,390,370,480,450,'#ffd60a',12);arrow(c,730,370,640,450,'#ffd60a',12);cell8(c,560,520,110);fac(c,522,520,'a',34);fac(c,598,520,'b',34);T3(c,'자손',760,535,'#fff',42,'center',900);note(c,'유전 인자는 한 쌍',660)}
  }else if(s===2){
    cell8(c,330,310,170);fac(c,275,310,'a',48);fac(c,385,310,'b',48);
    arrow(c,540,310,660,310,'#ffd60a',12);
    K.seed(c,850,310,130,'Y');T3(c,'겉으로는 노란색',850,500,'#ffe680',40,'center',900);T3(c,'두 가지를 모두 지님',330,540,'#fff',40,'center',900,460);
    note(c,'하나만 겉으로 나타나요',640);
  }else{
    k=s===3?ez8((u*.3)%1.6):1;
    cell8(c,170,310,110);
    if(s===3){fac(c,170-30,310,'a',30);fac(c,170+30,310,'b',30);
      cell8(c,490,170,80);cell8(c,490,450,80);fac(c,170+k*320,310-k*140,'a',30);fac(c,170+k*320,310+k*140,'b',30);
      T3(c,'생식세포',490,570,'#fff',40,'center',900);arrow(c,610,310,700,310,'#ffd60a',12);cell8(c,880,310,130);if(k>.95){fac(c,840,310,'a',36);fac(c,920,310,'b',36);}
      T3(c,'수정',880,500,'#fff',40,'center',900);note(c,'나누어졌다가 다시 쌍',640)}
    else{T3(c,'멘델의 유전 인자',300,110,'#fff',44,'center',900);fac(c,140,310,'a',44);fac(c,200,310,'b',44);
      arrow(c,330,310,520,310,'#ffd60a',14);T3(c,'오늘날',820,110,'#fff',44,'center',900);
      chromo8(c,780,310);chromo8(c,880,310);
      note(c,ok(5)?'유전자':'오늘날에는 무엇일까?',620)}
  }
});
function chromo8(c,x,y){c.lineCap='round';ln3(c,x,y-130,x,y+130,'#8fa8d8',52);ln3(c,x,y-50,x,y-20,'#ffd60a',52)}
/* 표지: 완두 밭 */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#16384a');g.addColorStop(.7,'#0f2a24');g.addColorStop(1,'#08160f');c.fillStyle=g;c.fillRect(0,0,W,H);
  var i;
  for(i=0;i<40;i++){var x=(i*233+t*7*(1+i%3))%W,y=(i*151+Math.sin(t*.4+i)*30)%H;dt3(c,x,y,2+i%3,'rgba(255,245,190,.2)')}
  for(i=0;i<5;i++){var px=1130+i*170;ln3(c,px+30,190,px+30,740,'#7a5a38',10);K.plant(c,px,740,420+(i%2)*90,t+i*1.7,{hue:i%2?'w':'p'})}
  K.pod(c,1270,620,300,['Y','Y','Y','Y','Y','Y'],{name:true});K.pod(c,1640,570,300,['G','G','G','G','G','G'],{name:true});
  ln3(c,1040,740,1920,740,'#4a3524',14);
};
function endBg8(c,w,h){c.fillStyle='#10202f';c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg8(c,w,h);K.seed(c,150,150+Math.sin(t)*6,70,'Y');K.seed(c,346,150-Math.sin(t)*6,70,'G')},
  function(c,w,h,t){endBg8(c,w,h);K.pod(c,260,75,360,eight(''),{name:true,h:38});arrow(c,248,135,248,170,'#ffd60a',9);K.pod(c,260,225,360,eight('25'),{name:true,h:38})},
  function(c,w,h,t){endBg8(c,w,h);var k=ez8((t*.35)%1.5);cell8(c,110,150,70);cell8(c,386,150,70);fac(c,90+k*130,150,'a',22);fac(c,406-k*130,150,'b',22);cell8(c,248,150,82)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(1,function(c,w,h,t){EndFx.flow(c,[[0.500*w,0.439*h],[0.500*w,0.544*h]],t,1.2,'#ffffff');EndFx.ring(c,0.411*w,0.760*h,0.044*w,t,'#ffffff');EndFx.ring(c,0.635*w,0.760*h,0.044*w,t,'#ffffff')});
