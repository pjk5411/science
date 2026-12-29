/* 물질의 특성 8차시 「혼합물 분리 실험 설계」 + 단원 정리 · 장면 그림과 실험 연결
   실험: pr8-core.js 의 PR8.createDesign (카놀라유 30 mL·녹말 5 g·소금 5 g·물 100 mL 혼합물을 도구로 직접 나눔, 내 순서 기록, 입자 수 보존)
   과학 약속: 카놀라유는 물에 녹지 않고 밀도가 작아 위층, 녹말은 녹지 않고 밀도가 커 가라앉음(시간 필요), 소금은 물에 녹아 물과 함께 움직이고
   소금물을 가열하면 물만 기화. 녹말은 데우지 않고 말림(물과 데우면 엉김). 한 번에 완전히 나뉘지 않음(녹말에 소금이 조금 남음).
   카놀라유·녹말은 혼합물(지도서 오개념 지도). 분리한 물질은 특성으로 확인(아이오딘 반응 청남색·밀도·결정), 맛보지 않음.
   지도서와 다르게 쓴 것: 탐구 예시 답안의 카놀라유 끓는점(300~350 °C)은 쓰지 않음(기름은 끓기 전에 분해되어 탐).
   「다르게 해 보기」의 염화 나트륨을 「짠 내가 나는지 냄새를 맡아」 확인하는 방법은 쓰지 않음(염화 나트륨은 냄새가 없음).
   도입·표지·예상 화면에는 정답 문구를 그리지 않는다. 사람은 그리지 않는다. 「증류」 용어는 쓰지 않는다.
   이 차시에서 다루지 않음: 「증류」 용어, 석출량 계산, 분별 결정·재결정 구별, 대단원 마무리 문항·창의 융합 프로젝트.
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
  /* 관찰 기록: 손가락·마우스로 끌어도 위아래로 넘어가게 (전체 화면에서 터치 스크롤이 막혀도 동작) */
  (function(){var y0=0,s0=0,on=false,id=null;
    log.addEventListener('pointerdown',function(e){on=true;id=e.pointerId;y0=e.clientY;s0=log.scrollTop;e.stopPropagation()});
    log.addEventListener('pointermove',function(e){if(!on||e.pointerId!==id)return;var r=log.getBoundingClientRect(),k=(log.offsetHeight||1)/(r.height||1);log.scrollTop=s0-(e.clientY-y0)*k;if(Math.abs(e.clientY-y0)>4)e.preventDefault()});
    ['pointerup','pointercancel','pointerleave'].forEach(function(n){log.addEventListener(n,function(){on=false})});
    log.addEventListener('wheel',function(e){e.stopPropagation()},{passive:true});
    ['click','touchstart','touchmove','mousedown'].forEach(function(n){log.addEventListener(n,function(e){e.stopPropagation()},{passive:true})})})();
  core.draw(c);
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-design','#designCv','#designLog','#designRe',function(){return PR8.createDesign()});
}catch(e){console.error(e)}

try{
var TAU8=6.2832;
function hs8(i){var s=Math.sin(i*12.9898+4.1414)*43758.5453;return s-Math.floor(s)}
function cl8(v,a,b){return Math.max(a,Math.min(b,v))}
function concept8(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);draw(c,W,H,st,t);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;frame(0)}});
}
/* 글자가 칸보다 길면 줄여서 씀 (bigFont 로 커져도 칸 안에) */
function fit8(c,s,x,y,maxW,col,px,al,wt){var p=px;label(c,s,-9999,-9999,col,p,al,wt);while(p>12&&c.measureText(s).width>maxW){p--;c.font=(wt||700)+' '+p+'px Pretendard Variable, system-ui'}label(c,s,x,y,col,p,al,wt)}
/* 비커 (밑 가운데 x, 밑 y, 폭, 높이) · bands: 아래부터 [두께(px), 종류] — 'st' 녹말 · 'sw' 소금물 · 'oil' 카놀라유 · 'mix' 섞인 것 · 'w' 물 · 'blue' 청남색 녹말 */
function bk8(c,x,by,w,h,bands,t,seed){
  var y=by-3;bands.forEach(function(b,bi){var hh=b[0],k=b[1];if(hh<=0)return;
    c.fillStyle=k==='st'?'rgba(240,234,220,.96)':k==='blue'?'rgba(40,58,150,.95)':k==='oil'?'rgba(240,198,60,.88)':k==='mix'?'rgba(205,215,220,.72)':k==='cw'?'rgba(215,212,200,.7)':k==='sw'?'rgba(120,180,235,.55)':'rgba(140,195,245,.38)';
    c.fillRect(x-w/2+3,y-hh,w-6,hh);
    if(k==='cw'){for(var j0=0;j0<60;j0++){c.fillStyle='rgba(252,250,244,.9)';c.beginPath();c.arc(x-w/2+8+hs8(j0*5+3)*(w-16),y-hh+5+hs8(j0*11+7)*(hh-10)+Math.sin(t+j0)*2,1.8,0,TAU8);c.fill()}}
    if(k==='mix'){for(var i=0;i<26;i++){var u=hs8(i*3+(seed||0)),v=hs8(i*7+1);c.fillStyle='rgba(255,210,70,.95)';c.beginPath();c.arc(x-w/2+10+u*(w-20),y-hh+8+v*(hh-16)+Math.sin(t*1.5+i)*3,3+2*hs8(i),0,TAU8);c.fill()}
      for(var j=0;j<50;j++){var u2=hs8(j*5+2),v2=hs8(j*11+4);c.fillStyle='rgba(252,250,244,.85)';c.beginPath();c.arc(x-w/2+8+u2*(w-16),y-hh+5+v2*(hh-10)+Math.sin(t+j)*2,1.8,0,TAU8);c.fill()}}
    if(k==='st'||k==='blue'){for(var q=0;q<w/6;q++){c.fillStyle=k==='blue'?'rgba(80,100,200,.9)':'rgba(255,255,255,.9)';c.beginPath();c.arc(x-w/2+6+hs8(q*9)*(w-12),y-2-hs8(q*13)*(hh-4),1.6,0,TAU8);c.fill()}}
    y-=hh;c.fillStyle='rgba(235,248,255,.35)';c.fillRect(x-w/2+3,y,w-6,1.5)});
  c.strokeStyle='rgba(225,240,255,.9)';c.lineWidth=4;c.lineJoin='round';c.beginPath();c.moveTo(x-w/2-8,by-h-6);c.lineTo(x-w/2,by-h+6);c.lineTo(x-w/2,by-8);c.quadraticCurveTo(x-w/2,by,x-w/2+8,by);c.lineTo(x+w/2-8,by);c.quadraticCurveTo(x+w/2,by,x+w/2,by-8);c.lineTo(x+w/2,by-h);c.stroke();
  c.strokeStyle='rgba(255,255,255,.2)';c.lineWidth=5;c.beginPath();c.moveTo(x-w/2+12,by-h+18);c.lineTo(x-w/2+12,by-22);c.stroke();
}
function dish8(c,x,by,w,fill,t){/* 페트리 접시 · fill: 'oil' 'st' 'salt' 'blue' 'brown' */
  if(fill==='oil'){c.fillStyle='rgba(240,198,60,.9)';c.fillRect(x-w/2+4,by-12,w-8,10)}
  else if(fill==='st'||fill==='blue'){for(var i=0;i<w/2.5;i++){c.fillStyle=fill==='blue'?(i%3?'#2b3a8f':'#4a5fc0'):'#f4efe4';c.beginPath();c.arc(x-w/2+8+hs8(i*3)*(w-16),by-5-hs8(i*7)*7,3.2,0,TAU8);c.fill()}}
  else if(fill==='salt'){for(var j=0;j<w/5;j++){var xx=x-w/2+8+hs8(j*5)*(w-16),yy=by-6-hs8(j*9)*6;c.fillStyle='#fff';c.fillRect(xx-3,yy-3,6,6);c.strokeStyle='rgba(150,170,190,.9)';c.lineWidth=1;c.strokeRect(xx-3,yy-3,6,6)}}
  else if(fill==='brown'){for(var k=0;k<w/5;k++){var x3=x-w/2+8+hs8(k*5)*(w-16),y3=by-6-hs8(k*9)*6;c.fillStyle='#fff';c.fillRect(x3-3,y3-3,6,6)}c.fillStyle='rgba(150,90,30,.55)';c.beginPath();c.ellipse(x,by-7,w*.2,6,0,0,TAU8);c.fill()}
  c.strokeStyle='rgba(225,240,255,.85)';c.lineWidth=3;c.beginPath();c.moveTo(x-w/2,by-18);c.lineTo(x-w/2,by);c.lineTo(x+w/2,by);c.lineTo(x+w/2,by-18);c.stroke();
}
function heater8(c,x,by,w,p){c.fillStyle='#3b414c';rr(c,x-w/2,by-36,w,36,8);c.fill();c.fillStyle='rgba(255,'+Math.round(110-60*p)+',40,'+(.2+.75*p)+')';rr(c,x-w/2+12,by-40,w-24,5,3);c.fill();c.fillStyle=p>.05?'#ff6b3d':'#555';c.beginPath();c.arc(x+w/2-16,by-18,6,0,TAU8);c.fill()}
function evap8(c,x,by,w,lvl,salt){/* 증발 접시: lvl 0~1 소금물 높이, salt 0~1 결정 */
  c.save();c.beginPath();c.moveTo(x-w/2,by-34);c.quadraticCurveTo(x-w/2+8,by,x-w/2+24,by);c.lineTo(x+w/2-24,by);c.quadraticCurveTo(x+w/2-8,by,x+w/2,by-34);c.closePath();c.clip();
  if(lvl>0){c.fillStyle='rgba(120,180,235,.6)';c.fillRect(x-w/2,by-4-28*lvl,w,30*lvl+4)}
  for(var i=0;i<salt*26;i++){var xx=x-w/2+22+hs8(i*5)*(w-44),yy=by-5-hs8(i*9)*5;c.fillStyle='#fff';c.fillRect(xx-3,yy-3,6,6)}c.restore();
  c.strokeStyle='rgba(235,235,230,.95)';c.lineWidth=4;c.beginPath();c.moveTo(x-w/2,by-34);c.quadraticCurveTo(x-w/2+8,by,x-w/2+24,by);c.lineTo(x+w/2-24,by);c.quadraticCurveTo(x+w/2-8,by,x+w/2,by-34);c.stroke()}
function steam8(c,x,y,t,n){for(var i=0;i<(n||3);i++){var ph=(t*.55+i/(n||3))%1;c.strokeStyle='rgba(255,255,255,'+(.4*(1-ph))+')';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(x-30+i*30,y-ph*46);c.quadraticCurveTo(x-40+i*30,y-14-ph*46,x-30+i*30,y-28-ph*46);c.stroke()}}
function dropper8(c,x,y,load){c.fillStyle='#d64545';rr(c,x-10,y-46,20,28,9);c.fill();c.strokeStyle='rgba(225,240,255,.9)';c.lineWidth=3;c.beginPath();c.moveTo(x-6,y-18);c.lineTo(x-6,y+44);c.lineTo(x,y+58);c.lineTo(x+6,y+44);c.lineTo(x+6,y-18);c.stroke();if(load){c.fillStyle=load;c.fillRect(x-4,y+6,8,40)}}
function potato8(c,x,y,s){c.fillStyle='#b78a4e';c.beginPath();c.ellipse(x,y,70*s,48*s,-.2,0,TAU8);c.fill();c.fillStyle='#8e6534';for(var i=0;i<6;i++){c.beginPath();c.ellipse(x-40*s+hs8(i*3)*80*s,y-26*s+hs8(i*7)*52*s,4*s,2.5*s,0,0,TAU8);c.fill()}c.strokeStyle='rgba(255,230,180,.25)';c.lineWidth=3;c.beginPath();c.ellipse(x-12*s,y-14*s,40*s,20*s,-.2,3.6,5.2);c.stroke()}
function grater8(c,x,y,s){c.fillStyle='#aeb6c2';rr(c,x-34*s,y-110*s,68*s,180*s,8);c.fill();c.fillStyle='#5b6472';for(var i=0;i<7;i++)for(var j=0;j<3;j++){c.beginPath();c.ellipse(x-18*s+j*18*s,y-90*s+i*22*s,5*s,2.5*s,0,0,TAU8);c.fill()}c.fillStyle='#3a414d';rr(c,x-12*s,y-140*s,24*s,34*s,6);c.fill()}
function pour8(c,lx,ly,w,h,sed,t,on,ty){c.save();c.translate(lx,ly);c.rotate(1.8);bk8(c,-w/2,h,w,h,[[sed,'st']],t,17);c.restore();if(on){var d=(t*1.5)%1;c.strokeStyle='rgba(140,195,245,.8)';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(lx+4,ly+4);c.quadraticCurveTo(lx+16,ly+30,lx+18,ty);c.stroke();c.fillStyle='rgba(170,215,250,.9)';c.beginPath();c.arc(lx+17,ly+20+d*(ty-ly-20),4,0,TAU8);c.fill()}}
function pslot8(c,x,y,w,h,on,title){c.fillStyle=on?'rgba(255,255,255,.08)':'rgba(255,255,255,.03)';rr(c,x,y,w,h,16);c.fill();c.strokeStyle=on?'rgba(255,214,10,.75)':'rgba(255,255,255,.12)';c.lineWidth=on?3:2;rr(c,x,y,w,h,16);c.stroke();if(title)fit8(c,title,x+w/2,y+40,w-30,on?'#ffd60a':'#8e98a8',26,'center',900)}

/* ---------- 도입 ---------- */
concept8('sc-intro','#introCv',function(c,W,H,s,t){
  PR8.bench(c,W,H,690);
  bk8(c,560,680,230,300,[[230,'mix']],t,2);label(c,'섞인 비커',560,724,'#e8eef6',26,'center',900);
  if(s>=1){potato8(c,110,330,1);grater8(c,250,470,1);arrow(c,170,560,190,600,'#c7d2e0',5);
    c.fillStyle='rgba(215,212,200,.75)';c.beginPath();c.ellipse(230,640,110,40,0,0,Math.PI);c.fill();c.strokeStyle='rgba(225,240,255,.9)';c.lineWidth=4;c.beginPath();c.moveTo(118,620);c.quadraticCurveTo(120,690,230,690);c.quadraticCurveTo(340,690,342,620);c.stroke();
    for(var i=0;i<30;i++){c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(140+hs8(i*3)*180,632+hs8(i*7)*40+Math.sin(t+i)*2,1.8,0,TAU8);c.fill()}
    label(c,'간 감자를 거른 물',230,724,'#e8eef6',24,'center',800)}
  if(s>=2){[['■','카놀라유','#ffd24a'],['●','녹말','#f4efe4'],['◆','소금','#e9eef5'],['○','물','#7cc4ff']].forEach(function(q,i){var y=150+i*56;c.fillStyle='rgba(255,255,255,.07)';rr(c,650,y-36,180,48,12);c.fill();fit8(c,q[0]+' '+q[1],740,y-2,168,q[2],26,'center',900)});
    label(c,'카놀라유 30 mL · 녹말 5 g',466,330,'#c7d2e0',22,'center',800);label(c,'소금 5 g · 물 100 mL',466,362,'#c7d2e0',22,'center',800)}
  if(s>=3){var T=[['분별 깔때기',0],['거름 장치',1],['가열 장치',2],['기울어진 판',3]];T.forEach(function(q,i){var x=944+(i%2)*114,y=110+Math.floor(i/2)*200;c.fillStyle='rgba(255,255,255,.06)';rr(c,x-56,y-60,112,160,12);c.fill();
      c.strokeStyle='rgba(225,240,255,.85)';c.lineWidth=3;c.beginPath();
      if(q[1]===0){c.moveTo(x-6,y-44);c.bezierCurveTo(x-34,y-20,x-30,y+30,x-4,y+46);c.lineTo(x-4,y+70);c.moveTo(x+6,y-44);c.bezierCurveTo(x+34,y-20,x+30,y+30,x+4,y+46);c.lineTo(x+4,y+70)}
      else if(q[1]===1){c.moveTo(x-30,y-40);c.lineTo(x-4,y+6);c.lineTo(x-4,y+60);c.moveTo(x+30,y-40);c.lineTo(x+4,y+6);c.lineTo(x+4,y+60)}
      else if(q[1]===2){c.rect(x-30,y+40,60,24);c.moveTo(x-28,y+30);c.quadraticCurveTo(x,y+48,x+28,y+30)}
      else {c.moveTo(x-32,y-10);c.lineTo(x+32,y+26);c.moveTo(x-20,y+60);c.lineTo(x+20,y+60)}c.stroke();
      fit8(c,q[0],x,y+84,110,'#c7d2e0',17,'center',800);label(c,'?',x+30,y-36,'#ffd60a',26,'center',900)})}
  if(s>=4){[0,1,2,3].forEach(function(i){var x=170+i*130,y=60;c.strokeStyle='#ffd60a';c.lineWidth=3;c.setLineDash([8,6]);rr(c,x-50,y-30,100,64,12);c.stroke();c.setLineDash([]);label(c,String(i+1),x,y+12,'#ffd60a',30,'center',900);if(i<3)arrow(c,x+56,y+2,x+76,y+2,'#ffd60a',4)});
    label(c,'우리 모둠의 분리 순서는?',365,150,'#fff',28,'center',900)}
});

/* ---------- 특성 조사표 ---------- */
concept8('sc-table','#tableCv',function(c,W,H,s,t){
  var cols=['카놀라유','녹말','소금(염화 나트륨)','물'],sh=['■','●','◆','○'],cc=['#ffd24a','#f4efe4','#e9eef5','#7cc4ff'];
  var rows=[['밀도','(g/cm³)'],['물에 대한','용해도'],['끓는점','(1기압)'],['녹는점','(1기압)']];
  var V=[[['0.92'],['약 1.5'],['2.16'],['0.998']],
         [['녹지 않아요'],['녹지 않아요'],['물 100 g에','약 36 g'],['—']],
         [['끓기 전에','분해돼요(타요)'],['가열하면','타요'],['1413 °C'],['100 °C']],
         [['약 -10~-5 °C'],['가열하면','타요'],['801 °C'],['0 °C']]];
  var x0=24,cw0=200,cw=(W-48-cw0)/4,y0=24,rh0=92,rh=148;
  c.fillStyle='rgba(255,255,255,.06)';rr(c,x0,y0,W-48,rh0+rh*4,14);c.fill();
  cols.forEach(function(n,i){var cx=x0+cw0+cw*i+cw/2;label(c,sh[i],cx,y0+40,cc[i],28,'center',900);fit8(c,n,cx,y0+78,cw-16,cc[i],24,'center',900)});
  rows.forEach(function(r,j){var y=y0+rh0+rh*j;c.strokeStyle='rgba(255,255,255,.14)';c.lineWidth=2;c.beginPath();c.moveTo(x0+10,y);c.lineTo(W-34,y);c.stroke();
    var on=s>=(j<2?j+1:3);label(c,r[0],x0+cw0/2,y+rh/2-6,on?'#fff':'#8e98a8',26,'center',900);label(c,r[1],x0+cw0/2,y+rh/2+28,on?'#c7d2e0':'#6e7682',20,'center',700);
    for(var i=0;i<4;i++){var cx=x0+cw0+cw*i+cw/2,L=V[j][i];
      if(!on){label(c,'?',cx,y+rh/2+10,'#5c6676',32,'center',900);continue}
      L.forEach(function(ln,k){fit8(c,ln,cx,y+rh/2+10+(k-(L.length-1)/2)*34,cw-18,(j===0&&i!==3)?(i===0?'#9fd3ff':'#ffb06b'):'#fff',25,'center',800)})}
    if(on&&j===0){[0,1,2].forEach(function(i){var cx=x0+cw0+cw*i+cw-22;label(c,i?'↓':'↑',cx,y+36,i?'#ffb06b':'#9fd3ff',24,'center',900)});label(c,'물과 비교',x0+cw0+cw*3+cw/2,y+30,'#c7d2e0',18,'center',800)}});
  for(var i=0;i<4;i++){c.strokeStyle='rgba(255,255,255,.1)';c.beginPath();c.moveTo(x0+cw0+cw*i,y0+10);c.lineTo(x0+cw0+cw*i,y0+rh0+rh*4-10);c.stroke()}
  if(s>=4){var y=y0+rh0+rh*4+18;label(c,'+ 소금은 카놀라유에 녹지 않아요',W/2,y+24,'#ffd60a',24,'center',900)}
});

/* ---------- 분리 순서의 예 (네 칸) ---------- */
concept8('sc-order','#orderCv',function(c,W,H,s,t){
  var P=[[16,16],[568,16],[16,392],[568,392]],pw=536,ph=352,nm=['가만히 두기','위층 덜기','따라내고 말리기','가열하기'];
  P.forEach(function(p,i){pslot8(c,p[0],p[1],pw,ph,s===i+1,s>i?(i+1)+' · '+nm[i]:String(i+1))});
  var u=cl8(t/2.5,0,1);
  /* 1 */
  (function(){var x=P[0][0]+190,by=P[0][1]+330,k=s===1?u:(s>1?1:0);
    bk8(c,x,by,170,230,k<1?[[26*k,'st'],[180-50*k,'mix'],[24*k,'oil']]:[[26,'st'],[130,'sw'],[24,'oil']],t,3);
    if(k>=1){label(c,'카놀라유',x+150,by-170,'#ffd24a',22,'left',900);label(c,'소금물',x+150,by-100,'#9fd3ff',22,'left',900);label(c,'녹말',x+150,by-20,'#f4efe4',22,'left',900)}})();
  /* 2 */
  if(s>=2){var x=P[1][0]+170,by=P[1][1]+330,k2=s===2?u:1;bk8(c,x,by,170,230,[[26,'st'],[134,'sw'],[24*(1-k2),'oil']],t,4);
    dropper8(c,x+20,by-230+Math.sin(t*2)*6,'rgba(240,198,60,.9)');var dx=P[1][0]+430;dish8(c,dx,by-10,140,k2>.3?'oil':null,t);label(c,'카놀라유',dx,by-40,'#ffd24a',22,'center',900)}
  /* 3 */
  if(s>=3){var by3=P[2][1]+330,k3=s===3?u:1,bx=P[2][0]+300;bk8(c,bx,by3,140,150,[[105*k3,'sw']],t,6);pour8(c,bx-48,by3-162,104,120,18,t,k3<1,by3-10-105*k3);
    dish8(c,P[2][0]+470,by3,100,k3>=1?'st':null,t);label(c,'녹말 말리기',P[2][0]+470,by3-40,'#f4efe4',20,'center',900)}
  /* 4 */
  if(s>=4){var x4=P[3][0]+268,by4=P[3][1]+320,k4=s===4?u:1;heater8(c,x4,by4,220,.9);evap8(c,x4,by4-38,200,1-k4,k4);if(k4<1)steam8(c,x4,by4-80,t,4);label(c,k4>=1?'소금이 남아요':'물이 기화해요',x4,by4-150,'#e8eef6',24,'center',900)}
});

/* ---------- 분리한 물질 확인 ---------- */
concept8('sc-check','#checkCv',function(c,W,H,s,t){
  var P=[[16,16],[388,16],[760,16]],pw=344,ph=440,nm=['녹말','카놀라유','소금'];
  P.forEach(function(p,i){pslot8(c,p[0],p[1],pw,ph,s===i+1,s>i?nm[i]+' 확인':'?')});
  var u=cl8(t/2,0,1);
  if(s>=1){var x=P[0][0]+90,y=P[0][1]+330,k=s===1?u:1;dish8(c,x,y,120,k>.5?'blue':'st',t);dish8(c,x+170,y,120,k>.5?'brown':'salt',t);
    label(c,'녹말',x,y+40,'#f4efe4',22,'center',900);label(c,'소금',x+170,y+40,'#e9eef5',22,'center',900);
    [x,x+170].forEach(function(xx){c.fillStyle='#5a3a1e';rr(c,xx-14,y-210,28,46,7);c.fill();c.fillStyle='#222';rr(c,xx-6,y-222,12,14,3);c.fill();var dy=(t*1.2)%1;if(k<1){c.fillStyle='#a0682e';c.beginPath();c.arc(xx,y-160+dy*130,5,0,TAU8);c.fill()}});
    if(k>.5){label(c,'청남색',x,y-120,'#9fb0ff',24,'center',900);label(c,'그대로',x+170,y-120,'#e0b080',24,'center',900)}}
  if(s>=2){var x2=P[1][0]+172,y2=P[1][1]+380,k2=s===2?u:1;bk8(c,x2,y2,180,220,[[150,'w']],t,7);
    if(k2<.6){dropper8(c,x2,y2-330,'rgba(240,198,60,.9)');c.fillStyle='rgba(240,198,60,.95)';c.beginPath();c.arc(x2,y2-262+k2/.6*100,7,0,TAU8);c.fill()}
    else{c.fillStyle='rgba(240,198,60,.95)';c.beginPath();c.ellipse(x2,y2-156,40,7,0,0,TAU8);c.fill();label(c,'물 위에 떠요',x2,y2-270,'#ffd24a',24,'center',900)}}
  if(s>=3){var x3=P[2][0]+172,y3=P[2][1]+230;c.save();c.beginPath();c.arc(x3,y3,110,0,TAU8);c.fillStyle='#0a1018';c.fill();c.clip();
    for(var i=0;i<7;i++){var cx=x3-70+hs8(i*3)*140,cy=y3-60+hs8(i*7)*120,sz=22+16*hs8(i*5);c.save();c.translate(cx,cy);c.rotate(hs8(i)*.8);c.fillStyle='rgba(245,248,252,.95)';c.fillRect(-sz/2,-sz/2,sz,sz);c.strokeStyle='rgba(150,170,190,.9)';c.lineWidth=2;c.strokeRect(-sz/2,-sz/2,sz,sz);c.fillStyle='rgba(200,215,230,.6)';c.beginPath();c.moveTo(-sz/2,-sz/2);c.lineTo(-sz/2+6,-sz/2-6);c.lineTo(sz/2+6,-sz/2-6);c.lineTo(sz/2,-sz/2);c.fill();c.restore()}
    c.restore();c.strokeStyle='#c9a86a';c.lineWidth=7;c.beginPath();c.arc(x3,y3,110,0,TAU8);c.stroke();label(c,'네모난 결정',x3,y3+150,'#e9eef5',24,'center',900);label(c,'물에 넣으면 다시 녹아요',x3,y3+186,'#c7d2e0',20,'center',800)}
  if(s>=4){var y4=480;pslot8(c,16,y4,1088,264,true,'');dish8(c,300,y4+170,150,'st',t);dish8(c,520,y4+170,150,'salt',t);label(c,'흰 가루 A',300,y4+214,'#fff',24,'center',900);label(c,'흰 가루 B',520,y4+214,'#fff',24,'center',900);
    label(c,'색만 보면 구별 안 돼요',820,y4+110,'#ff8a80',28,'center',900);label(c,'맛보면 안 돼요',820,y4+160,'#ff8a80',28,'center',900);label(c,'특성으로 확인해요',820,y4+210,'#7cf29a',28,'center',900)}
});

/* ---------- 완전히 나뉘었을까? ---------- */
concept8('sc-notpure','#notpureCv',function(c,W,H,s,t){
  function lensP(x,y,R,ns,nn,lab){c.save();c.beginPath();c.arc(x,y,R,0,TAU8);c.fillStyle='#0a1018';c.fill();c.clip();for(var i=0;i<ns;i++)PR8.pk(c,'s',x-R*.6+hs8(i*3+1)*R*1.2,y-R*.5+hs8(i*7+2)*R*1.1,13);for(var j=0;j<nn;j++)PR8.pk(c,'n',x-R*.5+hs8(j*5+9)*R,y-R*.3+hs8(j*11+4)*R*.8,10);c.restore();
    c.strokeStyle='#c9a86a';c.lineWidth=7;c.beginPath();c.arc(x,y,R,0,TAU8);c.stroke();if(lab)label(c,lab,x,y+R+38,'#e8eef6',24,'center',900)}
  if(s<2){lensP(280,300,200,9,s>=1?2:0,s>=1?'말린 녹말 (입자 모형)':'말린 녹말');if(s>=1){label(c,'● 녹말 사이에',740,250,'#f4efe4',28,'left',900);label(c,'◆ 소금이 조금',740,300,'#e9eef5',28,'left',900);label(c,'함께 남았어요',740,350,'#e9eef5',28,'left',900)}return}
  if(s===2||s>=3){var N=[2,1,0],lab=['처음','한 번 씻기','두 번 씻기'];N.forEach(function(n,i){lensP(170+i*390,s>=3?170:280,s>=3?120:150,9,n,lab[i]);if(i<2)arrow(c,170+i*390+(s>=3?135:165),s>=3?170:280,170+(i+1)*390-(s>=3?135:165),s>=3?170:280,'#ffd60a',5)});
    if(s===2)label(c,'깨끗한 물로 씻고 가라앉혀 윗물 버리기',W/2,560,'#ffd60a',26,'center',900)}
  if(s>=3){var y=450;c.fillStyle='rgba(255,255,255,.06)';rr(c,40,y,1040,280,16);c.fill();
    c.fillStyle='rgba(240,198,60,.9)';c.beginPath();c.ellipse(220,y+140,130,90,0,0,TAU8);c.fill();var cols=['#b07a10','#7a5208','#e09a20'];for(var i=0;i<14;i++){var x=130+hs8(i*3)*180,yy=y+80+hs8(i*7)*120;c.fillStyle=cols[i%3];c.fillRect(x-8,yy-8,16,16)}
    label(c,'카놀라유',220,y+270,'#ffd24a',24,'center',900);label(c,'여러 가지 기름 성분이 섞인 혼합물',680,y+110,'#fff',28,'center',900);label(c,'→ 밀도·녹는 온도가 범위로 나타나요',680,y+170,'#c7d2e0',26,'center',800);label(c,'녹말도 얻은 곳에 따라 조금씩 달라요',680,y+226,'#c7d2e0',24,'center',800)}
});

/* ---------- 단원 정리: 특성과 분리 ---------- */
concept8('sc-summary','#summaryCv',function(c,W,H,s,t){
  var P=[[16,16],[568,16],[16,392],[568,392]],pw=536,ph=352,nm=['밀도 차','용해도 차','끓는점 차','녹는점 차'],ex=['사금 채취 · 혈액 성분 나누기','사탕수수에서 설탕 얻기','원유에서 휘발유·등유 얻기','암석에서 금속 얻기'];
  P.forEach(function(p,i){pslot8(c,p[0],p[1],pw,ph,s===i+1,s>i?nm[i]:'');if(s>i)fit8(c,ex[i],p[0]+pw/2,p[1]+ph-22,pw-30,'#c7d2e0',22,'center',800)});
  /* 밀도: 분별 깔때기 두 층 */
  (function(){var x=P[0][0]+268,y=P[0][1]+56,on=s>=1;c.save();c.beginPath();c.moveTo(x-14,y);c.bezierCurveTo(x-90,y+50,x-80,y+160,x-8,y+210);c.lineTo(x+8,y+210);c.bezierCurveTo(x+80,y+160,x+90,y+50,x+14,y);c.closePath();c.clip();c.fillStyle=on?'rgba(240,198,60,.85)':'rgba(200,200,200,.2)';c.fillRect(x-100,y+40,200,60);c.fillStyle=on?'rgba(120,180,235,.6)':'rgba(200,200,200,.15)';c.fillRect(x-100,y+100,200,120);c.restore();
    c.strokeStyle='rgba(225,240,255,.85)';c.lineWidth=4;c.beginPath();c.moveTo(x-14,y);c.bezierCurveTo(x-90,y+50,x-80,y+160,x-8,y+210);c.lineTo(x-6,y+236);c.moveTo(x+14,y);c.bezierCurveTo(x+90,y+50,x+80,y+160,x+8,y+210);c.lineTo(x+6,y+236);c.stroke();})();
  /* 용해도: 곡선 두 개 + 결정 */
  (function(){var G={x:P[1][0]+90,y:P[1][1]+70,w:300,h:200},on=s>=2;c.strokeStyle='rgba(230,238,246,.8)';c.lineWidth=2.5;c.beginPath();c.moveTo(G.x,G.y);c.lineTo(G.x,G.y+G.h);c.lineTo(G.x+G.w,G.y+G.h);c.stroke();label(c,'용해도',G.x-10,G.y-12,'#c7d2e0',18,'left',800);label(c,'온도',G.x+G.w,G.y+G.h+28,'#c7d2e0',18,'right',800);
    c.strokeStyle=on?'#9fd3ff':'#5c6676';c.lineWidth=4;c.beginPath();c.moveTo(G.x,G.y+G.h-70);c.lineTo(G.x+G.w,G.y+G.h-80);c.stroke();c.strokeStyle=on?'#ffd60a':'#5c6676';c.beginPath();c.moveTo(G.x,G.y+G.h-20);c.quadraticCurveTo(G.x+G.w*.6,G.y+G.h-40,G.x+G.w,G.y+8);c.stroke();
    if(on){label(c,'차가 작음',G.x+G.w+8,G.y+G.h-74,'#9fd3ff',18,'left',800);label(c,'차가 큼',G.x+G.w-40,G.y-4,'#ffd60a',18,'right',800);}})();
  /* 끓는점: 플라스크 · 기체 · 식혀 모으기 */
  (function(){var x=P[2][0]+150,by=P[2][1]+290,on=s>=3;heater8(c,x,by,160,on?.8:0);c.strokeStyle='rgba(225,240,255,.85)';c.lineWidth=4;c.beginPath();c.arc(x,by-90,52,0,TAU8);c.moveTo(x-12,by-140);c.lineTo(x-12,by-190);c.moveTo(x+12,by-140);c.lineTo(x+12,by-180);c.lineTo(x+170,by-120);c.stroke();
    c.fillStyle=on?'rgba(150,200,240,.6)':'rgba(200,200,200,.15)';c.beginPath();c.arc(x,by-80,44,0,Math.PI);c.fill();if(on){for(var i=0;i<5;i++){var u=(t*.5+i/5)%1;PR8.pk(c,'w',x+20+u*150,by-176+u*56,6)}c.strokeStyle='rgba(150,200,240,.8)';c.lineWidth=6;c.beginPath();c.moveTo(x+176,by-116);c.lineTo(x+176,by-60);c.stroke()}bk8(c,x+190,by,80,90,[[on?30:0,'w']],t,9)})();
  /* 녹는점: 기울어진 판 */
  (function(){var x0=P[3][0]+90,y0=P[3][1]+86,on=s>=4;c.strokeStyle='#b8c0cb';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x0+300,y0+110);c.stroke();
    for(var i=0;i<8;i++){var xx=x0+30+hs8(i*5)*120;c.fillStyle='#9aa4b2';c.fillRect(xx-9,y0+(xx-x0)*110/300-24,18,18)}var u=on?(t%4)/2:0;for(var j=0;j<8;j++){if(on&&hs8(j*11)<u)continue;var x2=x0+40+hs8(j*7)*110;c.fillStyle='#e8eef6';c.beginPath();c.arc(x2,y0+(x2-x0)*110/300-14,8,0,TAU8);c.fill()}
    if(on){var d=(t*1.2)%1;c.fillStyle='#e8eef6';c.beginPath();c.arc(x0+310,y0+124+d*40,6,0,TAU8);c.fill()}heater8(c,x0+150,y0+200,220,on?.7:0)})();
});

/* ---------- 감자에서 녹말 ---------- */
concept8('sc-potato','#potatoCv',function(c,W,H,s,t){
  var P=[[16,16],[388,16],[760,16]],pw=344,ph=470,nm=['갈아서 거르기','가만히 두기','따라내고 말리기'];
  P.forEach(function(p,i){pslot8(c,p[0],p[1],pw,ph,s===i+1,s>i?(i+1)+' · '+nm[i]:String(i+1))});
  var u=cl8(t/2.5,0,1);
  /* 1 */
  (function(){var x=P[0][0]+172;potato8(c,x-70,P[0][1]+130,.8);grater8(c,x+60,P[0][1]+240,.9);if(s>=1){c.strokeStyle='#c9a86a';c.lineWidth=4;c.beginPath();c.ellipse(x,P[0][1]+330,110,22,0,0,TAU8);c.stroke();for(var i=0;i<12;i++){c.beginPath();c.moveTo(x-100+i*18,P[0][1]+322);c.lineTo(x-94+i*18,P[0][1]+340);c.stroke()}
      bk8(c,x,P[0][1]+450,200,90,[[60,'cw']],t,11);var d=(t*1.4)%1;c.fillStyle='rgba(225,222,210,.9)';c.beginPath();c.arc(x,P[0][1]+352+d*40,5,0,TAU8);c.fill()}})();
  /* 2 */
  if(s>=2){var x2=P[1][0]+172,by2=P[1][1]+440,k=s===2?u:1;bk8(c,x2,by2,190,300,k<1?[[40*k,'st'],[220-40*k,'cw']]:[[40,'st'],[180,'w']],t,12);
    if(k>=1){label(c,'녹말',x2,by2-14,'#1a1a1a',22,'center',900);label(c,'물',x2,by2-150,'#e8eef6',24,'center',900)}}
  /* 3 */
  if(s>=3){var by3=P[2][1]+340,k3=s===3?u:1,bx=P[2][0]+250;bk8(c,bx,by3,120,130,[[90*k3,'w']],t,13);pour8(c,bx-44,by3-142,96,110,18,t,k3<1,by3-10-90*k3);
    dish8(c,P[2][0]+172,P[2][1]+455,170,k3>=1?'st':null,t);if(k3>=1)label(c,'말리면 녹말 가루',P[2][0]+172,P[2][1]+415,'#f4efe4',22,'center',900)}
  if(s>=4){var y=500;c.fillStyle='rgba(255,255,255,.07)';rr(c,16,y,1088,244,16);c.fill();label(c,'단원 처음 내 생각',290,y+50,'#c7d2e0',26,'center',900);label(c,'지금 내 생각',830,y+50,'#ffd60a',26,'center',900);
    [0,1].forEach(function(i){for(var k=0;k<3;k++){c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2;c.beginPath();c.moveTo(60+i*540,y+100+k*48);c.lineTo(520+i*540,y+100+k*48);c.stroke()}});arrow(c,540,y+140,580,y+140,'#ffd60a',5)}
});

/* ---------- 표지 (정답·숫자 없음) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0e1622');g.addColorStop(1,'#06090d');c.fillStyle=g;c.fillRect(0,0,W,H);
  var by=720;c.fillStyle='#1c1f25';c.fillRect(0,by,W,H-by);c.fillStyle='#2c313a';c.fillRect(0,by,W,8);
  bk8(c,1300,by,420,520,[[400,'mix']],t,21);
  /* 빈 그릇과 도구 (흐리게) */
  c.globalAlpha=.55;dish8(c,880,by,170,null,t);heater8(c,1700,by,230,0);evap8(c,1700,by-40,200,0,0);dropper8(c,1030,by-470+Math.sin(t)*10,null);c.globalAlpha=1;
  for(var j=0;j<30;j++){var x=(hs8(j)*W+t*16*(hs8(j*3)-.5)+W)%W,y=hs8(j*7)*H*.6+Math.sin(t*.4+j)*18;if(x<940&&y>200&&y<560)continue;c.globalAlpha=.1+.14*hs8(j*5);PR8.pk(c,['o','s','n','w'][j%4],x,y,6+8*hs8(j*9));c.globalAlpha=1}
  var sh=c.createLinearGradient(0,0,W*.55,0);sh.addColorStop(0,'rgba(6,9,13,.92)');sh.addColorStop(1,'rgba(6,9,13,0)');c.fillStyle=sh;c.fillRect(0,0,W*.55,H);
};

/* ---------- 정리 카드 ---------- */
END=[
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var rows=['밀도','용해도','끓는점','녹는점'];rows.forEach(function(r,i){var y=70+i*54;c.fillStyle='rgba(255,255,255,.07)';rr(c,24,y-30,w-48,44,10);c.fill();label(c,r,40,y,'#fff',Math.round(w*.045),'left',900);label(c,'✔',w-50,y,'#7cf29a',Math.round(w*.05),'center',900);var u=(t*.8-i*.3);if(u>0)c.fillStyle='rgba(255,214,10,'+Math.min(.3,u*.3)+')',rr(c,24,y-30,(w-48)*Math.min(1,u),44,10),c.fill()});label(c,'특성부터 조사',w/2,h-18,'#ffd60a',Math.round(w*.05),'center',900)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');bk8(c,90,h-20,120,190,[[18,'st'],[100,'sw'],[18,'oil']],t,31);arrow(c,160,h/2,200,h/2,'#ffd60a',5);dish8(c,260,h-60,90,'oil',t);dish8(c,360,h-60,90,'st',t);dish8(c,450,h-60,70,'salt',t);label(c,'■',260,h-100,'#ffd24a',26,'center',900);label(c,'●',360,h-100,'#f4efe4',26,'center',900);label(c,'◆',450,h-100,'#e9eef5',26,'center',900);label(c,'순서대로 나눠요',w/2,34,'#ffd60a',Math.round(w*.05),'center',900)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var k=(t%4)/2;dish8(c,130,h-40,150,k>1?'blue':'st',t);c.fillStyle='#5a3a1e';rr(c,116,h-220,28,46,7);c.fill();if(k<1){c.fillStyle='#a0682e';c.beginPath();c.arc(130,h-170+k*110,6,0,TAU8);c.fill()}
   c.strokeStyle='#ffd60a';c.lineWidth=5;c.beginPath();c.arc(360,h/2+20,70,.4,5.6);c.stroke();arrow(c,360+70*Math.cos(5.6),h/2+20+70*Math.sin(5.6),360+70*Math.cos(5.9),h/2+20+70*Math.sin(5.9),'#ffd60a',5);label(c,'되풀이',360,h/2+30,'#fff',Math.round(w*.05),'center',900);label(c,'확인하고 되풀이',w/2,34,'#ffd60a',Math.round(w*.05),'center',900)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(0,function(c,w,h,t){var k=EndFx.k(t,4,1);if(k===0){EndFx.box(c,0.049*w,0.136*h,0.905*w,0.153*h,t)}if(k===1){EndFx.box(c,0.049*w,0.314*h,0.905*w,0.153*h,t)}if(k===2){EndFx.box(c,0.049*w,0.491*h,0.905*w,0.153*h,t)}if(k===3){EndFx.box(c,0.049*w,0.672*h,0.905*w,0.153*h,t)}});
EndFx.add(1,function(c,w,h,t){var k=EndFx.k(t,3,1.4);if(k===0){EndFx.flow(c,[[0.321*w,0.502*h],[0.401*w,0.502*h]],t,1.2,'#ffffff');EndFx.box(c,0.432*w,0.557*h,0.181*w,0.251*h,t)}if(k===1){EndFx.box(c,0.633*w,0.557*h,0.186*w,0.251*h,t)}if(k===2){EndFx.box(c,0.833*w,0.557*h,0.148*w,0.251*h,t)}});
