/* 물질의 특성 4차시 「녹는점과 끓는점」 · 장면 그림과 실험 연결
   실험: pr4-core.js 의 PR4.createMelt (녹는 온도·굳는 온도) · PR4.createBoil (끓는 온도·불 세기) · PR4.createMount (압력과 끓는 온도) · PR4.createState (온도에 따른 상태)
   과학 약속: 녹는 동안·끓는 동안 온도가 일정하고 그 온도가 녹는점·끓는점이다. 일정한 압력에서 양과 관계없이 같고 물질마다 다르다(물질의 특성).
   같은 물질의 녹는점과 어는점은 같다. 세게 끓여도 끓는 동안 온도는 그대로다. 끓는점은 압력이 높으면 높고 낮으면 낮다.
   값(1기압, 지도서): 팔미트산 녹는점 62.5 °C, 파라-다이클로로벤젠 약 53 °C, 에탄올 끓는점 약 78 °C(78.3), 물 0·100 °C, 갈륨 29.8 °C,
   텅스텐 3414 °C, 질소 끓는점 −195.8 °C. 산 위·압력솥의 끓는 온도는 대략값(core 의 bpWater·pAir).
   도입·표지에는 정답 문구·숫자를 그리지 않는다. 크기·시간은 과장(화면에 밝힘). 사람은 그리지 않는다.
   이 차시에서 다루지 않음: 순물질·혼합물(5차시), 혼합물의 끓는점·어는점, 증기 압력·융해열·기화열 용어와 계산, 분리(6·7차시).
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make,onStep){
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
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s,instant){if(onStep)onStep(core,s,instant);core.draw(c)}});
  return core;
}
bindLab('sc-melt','#meltCv','#meltLog','#meltRe',function(){return PR4.createMelt()});
bindLab('sc-boil','#boilCv','#boilLog','#boilRe',function(){return PR4.createBoil()});
bindLab('sc-mount','#mountCv','#mountLog','#mountRe',function(){return PR4.createMount()});
bindLab('sc-state','#stateCv','#stateLog','#stateRe',function(){return PR4.createState()});
}catch(e){console.error(e)}

try{
var TAU4=6.2832;
function hs4(i){var s=Math.sin(i*12.9898+4.1414)*43758.5453;return s-Math.floor(s)}
function cl4(v,a,b){return Math.max(a,Math.min(b,v))}
/* 개념 장면 공통: 단계(st)와 시간(t)으로 그림 */
function concept4(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);draw(c,W,H,st,t);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;frame(0)}});
}
/* 같은 열 출입 모형으로 가열(뜨거운 물중탕) → 냉각(찬물) 곡선 만들기 (core 와 같은 식) */
function curve4(s,m,tHot,tEnd){var u=PR4.SUB[s],T0=22,C=m*u.c,Hs=C*(u.mp-T0),Hl=Hs+m*u.L,H=0,T=T0,pts=[[0,T0]],K=.12*Math.pow(m/5,.3);
  for(var t=1;t<=tEnd*60;t++){var env=t<=tHot*60?90:20;H+=K*(env-T);T=H<Hs?T0+H/C:H<Hl?u.mp:u.mp+(H-Hl)/C;if(t%6===0)pts.push([t/60,T])}return pts}
function boil4(v,Tb,tEnd){var T=22,C=.789*v*2.44+12,K=.3*Math.pow(v/10,.35),pts=[[0,22]];for(var t=1;t<=tEnd*60;t++){T=Math.min(78.3,T+K*(Tb-T)/C);if(t%6===0)pts.push([t/60,T])}return pts}
function partial(pts,u){var n=Math.max(2,Math.round(pts.length*cl4(u,0,1)));return pts.slice(0,n)}
/* 갈륨 덩어리 (은색 금속 고체) · 녹으면 웅덩이 */
function gallium(c,x,y,s,melt,t){
  var m=cl4(melt,0,1);
  if(m<1){var k=1-m;c.save();c.translate(x,y-s*.45*k);var g=c.createLinearGradient(-s,-s,s,s);g.addColorStop(0,'#f4f7fb');g.addColorStop(.45,'#a8b1bd');g.addColorStop(.7,'#dfe5ee');g.addColorStop(1,'#7d8794');
    c.fillStyle=g;c.beginPath();c.moveTo(-s*.62*k,-s*.4*k);c.lineTo(-s*.15*k,-s*.62*k);c.lineTo(s*.55*k,-s*.45*k);c.lineTo(s*.66*k,s*.3*k);c.lineTo(s*.1*k,s*.48*k);c.lineTo(-s*.58*k,s*.32*k);c.closePath();c.fill();
    c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=1.5;c.beginPath();c.moveTo(-s*.15*k,-s*.62*k);c.lineTo(-s*.05*k,s*.05*k);c.lineTo(s*.66*k,s*.3*k);c.stroke();c.restore()}
  if(m>0){var w=s*(.4+1.3*m),g2=c.createLinearGradient(x-w,y,x+w,y);g2.addColorStop(0,'#8e98a6');g2.addColorStop(.4,'#eef2f8');g2.addColorStop(1,'#9aa4b2');c.fillStyle=g2;c.beginPath();c.ellipse(x,y-3,w,8+5*m,0,0,TAU4);c.fill();
    c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(x-w*.3,y-6,w*.25,3,0,0,TAU4);c.fill()}
}
function dish(c,x,y,w){c.fillStyle='rgba(235,242,250,.9)';c.beginPath();c.ellipse(x,y,w,w*.18,0,0,TAU4);c.fill();c.fillStyle='rgba(200,212,226,.9)';c.beginPath();c.ellipse(x,y-3,w*.82,w*.12,0,0,TAU4);c.fill()}
/* 텅스텐 필라멘트 등 · 액체 질소 저장 용기 */
function lamp(c,x,y,s,t){c.fillStyle='#3b414c';rr(c,x-s*.32,y,s*.64,s*.4,8);c.fill();c.fillStyle='rgba(255,170,120,.16)';c.beginPath();c.arc(x,y-s*.45,s*.55,0,TAU4);c.fill();
  c.strokeStyle='rgba(255,230,210,.85)';c.lineWidth=3;c.beginPath();c.arc(x,y-s*.45,s*.55,Math.PI*.6,Math.PI*2.4);c.stroke();
  var gl=.75+.25*Math.sin(t*3);c.strokeStyle='rgba(255,'+Math.round(140+60*gl)+',80,1)';c.lineWidth=4;c.beginPath();for(var k=0;k<=40;k++){var u=k/40,xx=x-s*.28+u*s*.56,yy=y-s*.45+Math.sin(u*TAU4*5)*s*.07;k?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.stroke();
  var g=c.createRadialGradient(x,y-s*.45,4,x,y-s*.45,s*.9);g.addColorStop(0,'rgba(255,150,80,'+(.35*gl)+')');g.addColorStop(1,'rgba(255,150,80,0)');c.fillStyle=g;c.fillRect(x-s,y-s*1.4,s*2,s*2)}
function dewar(c,x,y,s,t){var g=c.createLinearGradient(x-s*.4,0,x+s*.4,0);g.addColorStop(0,'#8c96a3');g.addColorStop(.5,'#e3e8ef');g.addColorStop(1,'#7d8794');c.fillStyle=g;rr(c,x-s*.4,y-s,s*.8,s,18);c.fill();
  c.fillStyle='#5d6470';rr(c,x-s*.16,y-s-s*.16,s*.32,s*.18,6);c.fill();
  for(var k=0;k<7;k++){var u=(t*.25+k/7)%1;c.fillStyle='rgba(235,245,255,'+(.25*(1-u))+')';c.beginPath();c.arc(x+(hs4(k)-.5)*s*.2+u*s*.2,y-s*1.12-u*s*.3,s*.05+u*s*.08,0,TAU4);c.fill()}}
/* (그림 도구와 장면을 한 블록에 둠: 'use strict' 에서는 try 블록 안 function 이 블록 밖에서 안 보임) */
/* ---------- 도입 · 갈륨 (정답 문구·숫자 없음) ---------- */
concept4('sc-intro','#introCv',function(c,W,H,st,t){
  PR4.bench(c,W,H,600);
  if(st<=1){dish(c,W/2,560,170);gallium(c,W/2,548,110,0,t);tag(c,'갈륨 · 실온에서',W/2,150,'#9fd3ff',30)}
  else if(st===2){var x=W/2,by=600;PR4.water(c,x,by,300,190,'rgba(140,170,220,.34)');var m=cl4((t-.8)/3.5,0,1);gallium(c,x,by-14,70,m,t);PR4.beakerGlass(c,x,by,300,250);
    tag(c,'체온 정도의 따뜻한 물',x,300,'#ffb38a',26);tag(c,m<1?'넣으면…':'은색 액체가 되었어요 · 왜?',x,130,'#ffd60a',30)}
  else if(st===3){[[330,55],[790,110]].forEach(function(q,i){dish(c,q[0],560,150);gallium(c,q[0],548,q[1],0,t);label(c,i?'큰 조각':'작은 조각',q[0],650,'#e8eef6',28,'center',800);
      c.fillStyle='rgba(240,245,255,.9)';rr(c,q[0]+120,330,14,200,7);c.fill();c.fillStyle='#e53935';c.beginPath();c.arc(q[0]+127,536,13,0,TAU4);c.fill();label(c,'?',q[0]+127,310,'#ffd60a',40,'center',900)});
    tag(c,'녹기 시작하는 온도가 다를까?',W/2,150,'#7cf29a',30)}
  else{dish(c,330,560,150);gallium(c,330,548,55,0,t);dish(c,790,560,150);gallium(c,790,548,110,0,t);tag(c,'양이 다르면 상태가 변하는 온도는?',W/2,150,'#ffd60a',30)}
  label(c,'크기·시간은 실제와 달라요',W-20,H-14,'rgba(255,255,255,.55)',20,'right',600);
});

/* ---------- 개념 · 녹는점 (가열 곡선 · 어는점) ---------- */
(function(){
  var P5=curve4('pal',5,9,9),P10=curve4('pal',10,13,13),D=curve4('dcb',10,11,11),PF=curve4('pal',5,8,16);
  var G={x:150,y:120,w:880,h:470};
  concept4('sc-mp','#mpCv',function(c,W,H,st,t){
    var u=cl4(t/2.4,0,1),s=Math.max(1,st),tm=st>=4?16:13;
    PR4.axes(c,G,tm,0,100,st>=4?2:1,20,'가열 시간(분)','온도(°C)');
    var Y=function(v){return G.y+G.h-v/100*G.h},X=function(m){return G.x+m/tm*G.w};
    if(s<4){PR4.trace(c,G,s===1?partial(P5,u):P5,tm,0,100,0,'#ffd166',2);
      if(s>=2)PR4.trace(c,G,s===2?partial(P10,u):P10,tm,0,100,1,'#ff9f43',2);
      if(s>=3)PR4.trace(c,G,s===3?partial(D,u):D,tm,0,100,2,'#5ec8ff',2);
      if(u>=1||s>1){c.setLineDash([10,8]);c.strokeStyle='rgba(255,214,10,.8)';c.lineWidth=2;c.beginPath();c.moveTo(G.x,Y(62.5));c.lineTo(G.x+G.w,Y(62.5));c.stroke();c.setLineDash([]);
        tag(c,'녹는점 약 62.5 °C',X(4.2),Y(62.5)-22,'#ffd60a',24);if(s<3)tag(c,'녹는 중 · 온도 일정',X(4.2),Y(62.5)+44,'#e8eef6',20)}
      if(s===2&&u>=1){c.strokeStyle='#ff9f43';c.lineWidth=3;var a=X(2.1),b=X(10.2);c.beginPath();c.moveTo(a,Y(40));c.lineTo(b,Y(40));c.stroke();tag(c,'10 g은 녹는 데 더 오래 걸려요',(a+b)/2,Y(40)+38,'#ffb38a',20)}
      label(c,'● 팔미트산 5 g',G.x+24,Y(96),'#ffd166',22,'left',800);if(s>=2)label(c,'▲ 팔미트산 10 g',G.x+24,Y(89),'#ff9f43',22,'left',800);if(s>=3)label(c,'■ 파라-다이클로로벤젠 10 g',G.x+24,Y(82),'#5ec8ff',22,'left',800);
      if(s>=3&&(u>=1||s>3)){c.setLineDash([4,6]);c.strokeStyle='rgba(94,200,255,.8)';c.lineWidth=2;c.beginPath();c.moveTo(G.x,Y(53));c.lineTo(G.x+G.w,Y(53));c.stroke();c.setLineDash([]);tag(c,'녹는점 약 53 °C',X(10.5),Y(53)+40,'#5ec8ff',22)}}
    else{var k=cl4(t/3,0,1);PR4.trace(c,G,partial(PF,k),tm,0,100,0,'#ffd166',2);
      c.fillStyle='rgba(255,80,60,.1)';c.fillRect(X(0),G.y,X(8)-X(0),G.h);c.fillStyle='rgba(80,160,255,.1)';c.fillRect(X(8),G.y,X(16)-X(8),G.h);
      label(c,'뜨거운 물중탕 (가열)',X(4),G.y+28,'#ffb38a',22,'center',800);label(c,'찬물 (냉각)',X(12),G.y+28,'#9fd3ff',22,'center',800);
      if(k>=1){c.setLineDash([10,8]);c.strokeStyle='rgba(255,214,10,.8)';c.lineWidth=2;c.beginPath();c.moveTo(G.x,Y(62.5));c.lineTo(G.x+G.w,Y(62.5));c.stroke();c.setLineDash([]);
        tag(c,'녹는점',X(3.7),Y(62.5)-22,'#ffd60a',24);tag(c,'어는점',X(11.2),Y(62.5)-22,'#9fd3ff',24);tag(c,'같은 높이!',W/2,Y(62.5)+52,'#7cf29a',24)}
      label(c,'팔미트산 5 g',G.x+G.w,G.y+64,'#ffd166',22,'right',800)}
    label(c,'시간은 빨리 감았어요',W-20,H-12,'rgba(255,255,255,.5)',18,'right',600);
  });
})();

/* ---------- 개념 · 끓는점 ---------- */
(function(){
  var E10=boil4(10,92,10),E20=boil4(20,92,10),G={x:150,y:120,w:880,h:470};
  function pot(c,x,y,n,t,lab){c.fillStyle='#2b3038';rr(c,x-90,y,180,26,6);c.fill();c.fillStyle='#ff7a3d';for(var k=0;k<(n>20?9:4);k++){var fx=x-64+k*(n>20?16:40),fl=(n>20?16:8)+4*Math.sin(t*12+k);c.beginPath();c.moveTo(fx-6,y);c.quadraticCurveTo(fx,y-fl*2,fx+6,y);c.fill()}
    c.save();rr(c,x-110,y-190,220,180,16);c.clip();c.fillStyle='rgba(120,175,235,.42)';c.fillRect(x-110,y-150,220,150);c.fillStyle='rgba(230,245,255,.7)';c.fillRect(x-110,y-150,220,2);
    for(var b=0;b<n;b++){var u=(t*(.5+hs4(b)*.6)+hs4(b*3))%1;PR4.bubble(c,x-95+hs4(b*7)*190,y-14-u*134,3+4*hs4(b*5)+u*3,.85)}c.restore();
    c.strokeStyle='rgba(225,240,255,.9)';c.lineWidth=3;rr(c,x-110,y-190,220,180,16);c.stroke();
    c.fillStyle='#c9d3df';c.fillRect(x+60,y-240,6,200);tag(c,'100 °C',x+63,y-252,'#ffb38a',26);label(c,lab,x,y+70,'#e8eef6',28,'center',800)}
  concept4('sc-bp','#bpCv',function(c,W,H,st,t){
    var s=Math.max(1,st),u=cl4(t/2.4,0,1),Y=function(v){return G.y+G.h-v/100*G.h},X=function(m){return G.x+m/10*G.w};
    if(s<=2){PR4.axes(c,G,10,0,100,1,20,'가열 시간(분)','온도(°C)');PR4.trace(c,G,s===1?partial(E10,u):E10,10,0,100,0,'#ffd166',1);
      if(s>=2)PR4.trace(c,G,partial(E20,u),10,0,100,1,'#5ec8ff',1);
      if(u>=1||s>1){c.setLineDash([10,8]);c.strokeStyle='rgba(255,214,10,.8)';c.lineWidth=2;c.beginPath();c.moveTo(G.x,Y(78.3));c.lineTo(G.x+G.w,Y(78.3));c.stroke();c.setLineDash([]);tag(c,'끓는점 약 78 °C',X(1.4),Y(78.3)-22,'#ffd60a',24);tag(c,'끓는 중 · 온도 일정',X(7),Y(78.3)+44,'#e8eef6',20)}
      label(c,'에탄올 10 mL ●',G.x+G.w,G.y+G.h-60,'#ffd166',22,'right',800);if(s>=2)label(c,'에탄올 20 mL ▲',G.x+G.w,G.y+G.h-26,'#5ec8ff',22,'right',800)}
    else if(s===3){pot(c,300,560,6,t,'약한 불');pot(c,820,560,40,t,'센 불');tag(c,'기포 수는 달라도 온도는 같아요 · 1기압',W/2,110,'#7cf29a',28)}
    else{var sc={x:520,y0:640,y1:150};c.fillStyle='rgba(240,245,255,.9)';rr(c,sc.x-12,sc.y1-20,24,sc.y0-sc.y1+20,12);c.fill();c.fillStyle='#e53935';c.beginPath();c.arc(sc.x,sc.y0+18,24,0,TAU4);c.fill();
      var YY=function(v){return sc.y0-(v/120)*(sc.y0-sc.y1)};[0,20,40,60,80,100,120].forEach(function(v){c.strokeStyle='#c7d2e0';c.lineWidth=2;c.beginPath();c.moveTo(sc.x-30,YY(v));c.lineTo(sc.x-14,YY(v));c.stroke();label(c,String(v),sc.x-38,YY(v)+8,'#c7d2e0',20,'right',700)});
      [[100,'물 100 °C','#6fc0ff',1],[78.3,'에탄올 약 78 °C','#ffd166',-1]].forEach(function(q){var y=YY(q[0]);c.strokeStyle=q[2];c.lineWidth=4;c.beginPath();c.moveTo(sc.x+14,y);c.lineTo(sc.x+150,y);c.stroke();tag(c,q[1],sc.x+270,y+10,q[2],26)});
      tag(c,'끓는점은 물질마다 달라요 · 1기압',W/2,90,'#ffb4a8',26)}
    label(c,'입자·기포 크기는 과장했어요',W-20,H-12,'rgba(255,255,255,.5)',18,'right',600);
  });
})();

/* ---------- 개념 · 압력과 끓는점 ---------- */
(function(){
  function cooker(c,x,y,t,lab){c.fillStyle='#2b3038';rr(c,x-80,y,160,24,6);c.fill();c.fillStyle='#ff7a3d';for(var k=0;k<6;k++){var fx=x-55+k*22,fl=12+4*Math.sin(t*12+k);c.beginPath();c.moveTo(fx-6,y);c.quadraticCurveTo(fx,y-fl*2,fx+6,y);c.fill()}
    var g=c.createLinearGradient(x-110,0,x+110,0);g.addColorStop(0,'#8c96a3');g.addColorStop(.5,'#e3e8ef');g.addColorStop(1,'#7d8794');c.fillStyle=g;rr(c,x-110,y-170,220,166,18);c.fill();
    c.fillStyle='#5d6470';rr(c,x-120,y-190,240,26,10);c.fill();c.fillStyle='#d64040';rr(c,x-12,y-222,24,32,6);c.fill();c.fillStyle='#2b3038';rr(c,x+60,y-206,90,16,6);c.fill();
    var u=(t*.8)%1;c.fillStyle='rgba(240,248,255,'+(.4*(1-u))+')';c.beginPath();c.arc(x,y-236-u*60,10+u*16,0,TAU4);c.fill();label(c,lab,x,y+64,'#e8eef6',26,'center',800)}
  function rice(c,x,y,cooked){for(var k=0;k<46;k++){var a=hs4(k)*TAU4,r=hs4(k*3)*90;c.save();c.translate(x+Math.cos(a)*r,y+Math.sin(a)*r*.32);c.rotate(hs4(k*5)*3);c.fillStyle=cooked?'#fbfbf4':'rgba(240,236,214,.95)';c.beginPath();c.ellipse(0,0,cooked?11:8,cooked?6:4,0,0,TAU4);c.fill();if(!cooked){c.strokeStyle='rgba(200,190,150,.9)';c.lineWidth=1.5;c.stroke()}c.restore()}}
  concept4('sc-pres','#presCv',function(c,W,H,st,t){
    var s=Math.max(1,st);
    if(s===1){PR4.mountainBG(c,W,H,760);var hp=8849,sx=PR4.slopeX(hp)-30,sy=PR4.slopeY(hp);
      tag(c,'꼭대기 · 기압이 낮아요 → 약 71 °C에서 끓어요',W/2+40,sy+40,'#ffd60a',24);tag(c,'바닷가 · 1기압 → 100 °C에서 끓어요',300,600,'#9fd3ff',24);
      for(var k=0;k<40;k++){var y=40+hs4(k)*580,dens=(y-40)/600;if(hs4(k*7)<dens*.9){c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(860+hs4(k*3)*220,y,5,0,TAU4);c.fill()}}
      label(c,'공기 입자(과장)',970,660,'#c7d2e0',20,'center',700);label(c,'위로 갈수록 적어요',970,692,'#c7d2e0',20,'center',700)}
    else if(s===2){c.fillStyle='#232b36';c.fillRect(0,600,W,160);c.fillStyle='#2b3038';rr(c,W/2-120,560,240,30,8);c.fill();
      c.fillStyle='#596170';c.beginPath();c.ellipse(W/2,420,220,150,0,0,Math.PI);c.fill();c.fillStyle='#e9e3cf';c.beginPath();c.ellipse(W/2,424,200,40,0,0,TAU4);c.fill();rice(c,W/2,424,false);
      tag(c,'산 위에서 냄비로 지은 밥 · 쌀이 설익어요',W/2,150,'#ffd60a',28);tag(c,'끓는 물의 온도가 100 °C보다 낮아서',W/2,230,'#e8eef6',24)}
    else if(s===3){c.fillStyle='#232b36';c.fillRect(0,620,W,140);cooker(c,W/2,620,t,'압력솥');tag(c,'솥 안 압력이 높아요 → 약 119 °C에서 끓어요',W/2,110,'#ff9f43',28);label(c,'대략값이에요',W/2,170,'#c7d2e0',20,'center',600)}
    else{var G={x:170,y:120,w:860,h:470};PR4.axes(c,G,2,60,130,.5,10,'주위의 압력(기압)','물이 끓는 온도(°C)');
      var X=function(p){return G.x+p/2*G.w},Y=function(v){return G.y+G.h-(v-60)/70*G.h},u=cl4(t/2,0,1);
      c.strokeStyle='#9fd3ff';c.lineWidth=4;c.beginPath();for(var k=0;k<=60*u;k++){var p=.3+1.65*k/60,v=PR4.bpWater(p);k?c.lineTo(X(p),Y(v)):c.moveTo(X(p),Y(v))}c.stroke();
      if(u>=1){[[PR4.pAir(8849),'에베레스트산 꼭대기',0,110,40],[PR4.pAir(1947),'한라산 꼭대기',0,-130,-18],[1,'바닷가',0,110,40],[1.9,'압력솥',2,-90,44]].forEach(function(q){var x=X(q[0]),y=Y(PR4.bpWater(q[0]));PR4.mark(c,q[2],x,y,9,q[2]?'#ff9f43':'#ffd60a');tag(c,q[1]+' '+PR4.bpWater(q[0]).toFixed(0)+' °C',x+q[3],y+q[4],'#e8eef6',20)});
        tag(c,'압력이 높을수록 끓는점이 높아요',X(1.45),Y(68),'#7cf29a',24)}}
    label(c,'기압과 끓는 온도는 대략값',W-20,H-12,'rgba(255,255,255,.5)',18,'right',600);
  });
})();

/* ---------- 개념 · 녹는점과 끓는점의 이용 ---------- */
concept4('sc-use','#useCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  if(s===1){PR4.bench(c,W,H,600);var m=cl4((t-.6)/3,0,1);dish(c,W/2,560,160);gallium(c,W/2,548,80,m,t);
    var sx=180;[[36.5,'체온 약 36.5 °C','#ffb38a'],[29.8,'갈륨 녹는점 약 29.8 °C','#9fd3ff']].forEach(function(q,i){var y=470-q[0]*6;c.strokeStyle=q[2];c.lineWidth=4;c.beginPath();c.moveTo(sx,y);c.lineTo(sx+140,y);c.stroke();tag(c,q[1],sx+70,y+(i?40:-18),q[2],22)});
    tag(c,'녹는점이 체온보다 낮아요 → 녹아요',W/2+170,140,'#ffd60a',26)}
  else if(s===2){PR4.bench(c,W,H,640);lamp(c,W/2,560,300,t);tag(c,'텅스텐 필라멘트 · 녹는점 약 3414 °C',W/2,110,'#ffb38a',28);label(c,'매우 뜨거워져도 녹지 않아요',W/2,170,'#e8eef6',24,'center',700)}
  else if(s===3){PR4.bench(c,W,H,640);dewar(c,W/2,640,340,t);tag(c,'액체 질소 · 끓는점 약 −195.8 °C',W/2,110,'#9fd3ff',28);label(c,'온도가 매우 낮아 빠르게 얼려 보관해요',W/2,170,'#e8eef6',24,'center',700);label(c,'흰 김은 공기 속 수증기가 차가워져 생긴 작은 물방울이에요',W/2,H-46,'#c7d2e0',19,'center',600)}
  else{tag(c,'모르는 액체 · 끓는점 약 78 °C (1기압)',W/2,100,'#ffd60a',28);
    var C=[['에탄올','끓는점 약 78 °C','밀도 0.79 g/cm³',1],['물','끓는점 100 °C','밀도 1.00 g/cm³',0],['아세톤','끓는점 약 56 °C','밀도 0.79 g/cm³',0]];
    C.forEach(function(q,i){var x=210+i*350,y=240,ok=q[3]&&t>1.5;c.fillStyle=ok?'rgba(48,209,88,.22)':'rgba(255,255,255,.07)';rr(c,x-150,y,300,250,18);c.fill();c.strokeStyle=ok?'#30d158':'rgba(255,255,255,.25)';c.lineWidth=3;c.stroke();
      label(c,q[0],x,y+64,'#fff',38,'center',900);label(c,q[1],x,y+130,'#9fd3ff',26,'center',700);label(c,q[2],x,y+180,'#c7d2e0',24,'center',600);if(ok)label(c,'✓',x+118,y+50,'#30d158',40,'center',900)});
    label(c,'끓는점이 같은 물질도 있을 수 있어 밀도·녹는점을 함께 비교해요',W/2,600,'#e8eef6',24,'center',700)}
  label(c,'크기는 실제와 달라요',W-20,H-12,'rgba(255,255,255,.5)',18,'right',600);
});

/* ---------- 표지: 물중탕 속 시험관(녹는 흰 고체) · 끓는 플라스크 (숫자·정답 없음) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0e1a2b');g.addColorStop(1,'#2a1d18');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<26;i++){var u=(t*.04+hs4(i*3))%1;c.globalAlpha=.16;PR4.bubble(c,W*.48+hs4(i*7)*W*.5,H*(1-u),4+8*hs4(i*5));c.globalAlpha=1}
  c.fillStyle='#232b36';c.fillRect(0,742,W,338);
  /* 물중탕과 시험관: 흰 고체가 천천히 녹고 다시 굳기를 되풀이 */
  var bx=1040,by=742,ph=(Math.sin(t*.35)+1)/2;PR4.hotplate(c,bx,by-40,320,.9);
  PR4.water(c,bx,by-40,260,260,'rgba(130,170,230,.34)');
  c.save();PR4.tubePath(c,bx,by-56,380,70);c.closePath();c.clip();c.fillStyle='rgba(250,232,170,.3)';c.fillRect(bx-35,by-56-220,70,222);
  var w=64*(.3+.7*(1-ph)),h=220*(.25+.75*(1-ph));c.fillStyle='#f3efe4';rr(c,bx-w/2,by-54-h,w,h,10);c.fill();c.restore();PR4.tubeGlass(c,bx,by-56,380,70);
  c.fillStyle='rgba(110,170,235,.16)';c.fillRect(bx-128,by-300,256,258);PR4.beakerGlass(c,bx,by-40,260,330);PR4.steam(c,bx,by-390,t,3,40);
  /* 끓는 플라스크 */
  var fx=1560,fy=742;PR4.hotplate(c,fx,fy-36,300,1);PR4.water(c,fx,fy-36,240,200,'rgba(130,170,230,.34)');
  c.save();c.beginPath();c.moveTo(fx-26,fy-330);c.lineTo(fx-26,fy-220);c.lineTo(fx-90,fy-60);c.lineTo(fx+90,fy-60);c.lineTo(fx+26,fy-220);c.lineTo(fx+26,fy-330);c.closePath();c.clip();
  c.fillStyle='rgba(200,225,255,.28)';c.fillRect(fx-90,fy-150,180,92);for(var b=0;b<22;b++){var v=(t*.9+hs4(b))%1;PR4.bubble(c,fx-60+hs4(b*5)*120,fy-66-v*80,3+3*hs4(b*3),.85)}c.restore();
  c.strokeStyle='rgba(225,240,255,.92)';c.lineWidth=4;c.beginPath();c.moveTo(fx-26,fy-330);c.lineTo(fx-26,fy-220);c.lineTo(fx-90,fy-60);c.lineTo(fx+90,fy-60);c.lineTo(fx+26,fy-220);c.lineTo(fx+26,fy-330);c.stroke();
  c.fillStyle='rgba(110,170,235,.14)';c.fillRect(fx-118,fy-236,236,198);PR4.beakerGlass(c,fx,fy-36,240,280);
  var sh=c.createLinearGradient(0,0,W*.55,0);sh.addColorStop(0,'rgba(8,12,20,.85)');sh.addColorStop(1,'rgba(8,12,20,0)');c.fillStyle=sh;c.fillRect(0,0,W*.55,H);
};

/* ---------- 정리 카드 ---------- */
(function(){
  var P5=curve4('pal',5,8,16);
  END=[
   function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var G={x:56,y:70,w:w-80,h:h-120},u=cl4(t/3,0,1);c.strokeStyle='rgba(230,238,246,.8)';c.lineWidth=2;c.beginPath();c.moveTo(G.x,G.y);c.lineTo(G.x,G.y+G.h);c.lineTo(G.x+G.w,G.y+G.h);c.stroke();
     var X=function(m){return G.x+m/16*G.w},Y=function(v){return G.y+G.h-v/100*G.h},pts=partial(P5,u);c.strokeStyle='#ffd166';c.lineWidth=4;c.beginPath();pts.forEach(function(p,i){i?c.lineTo(X(p[0]),Y(p[1])):c.moveTo(X(p[0]),Y(p[1]))});c.stroke();
     if(u>=1){c.setLineDash([8,6]);c.strokeStyle='rgba(255,214,10,.8)';c.lineWidth=2;c.beginPath();c.moveTo(G.x,Y(62.5));c.lineTo(G.x+G.w,Y(62.5));c.stroke();c.setLineDash([]);label(c,'녹는점',X(3.6),Y(62.5)-14,'#ffd60a',24,'center',900);label(c,'어는점',X(11.5),Y(62.5)-14,'#9fd3ff',24,'center',900)}
     label(c,'녹는점 = 어는점',w/2,44,'#ffd60a',Math.round(w*.05),'center',900);label(c,'시간',G.x+G.w,G.y+G.h+28,'#c7d2e0',20,'right',700)},
   function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');[[w*.27,4,'약한 불'],[w*.73,26,'센 불']].forEach(function(q){var x=q[0],y=h-60;c.save();rr(c,x-90,y-140,180,130,12);c.clip();c.fillStyle='rgba(120,175,235,.42)';c.fillRect(x-90,y-110,180,110);
       for(var b=0;b<q[1];b++){var u=(t*(.5+hs4(b)*.6)+hs4(b*3))%1;PR4.bubble(c,x-80+hs4(b*7)*160,y-14-u*96,2+3*hs4(b*5),.85)}c.restore();c.strokeStyle='rgba(225,240,255,.9)';c.lineWidth=3;rr(c,x-90,y-140,180,130,12);c.stroke();
       label(c,q[2],x,h-22,'#e8eef6',Math.round(w*.042),'center',800);tag(c,'100 °C',x,y-160,'#ffb38a',22)});
     label(c,'세게 끓여도 끓는점 그대로',w/2,40,'#7cf29a',Math.round(w*.05),'center',900)},
   function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');c.fillStyle='#6f6658';c.beginPath();c.moveTo(20,h-20);c.lineTo(w*.36,80);c.lineTo(w*.6,h-20);c.closePath();c.fill();c.fillStyle='rgba(240,246,252,.9)';c.beginPath();c.moveTo(w*.36,80);c.lineTo(w*.3,140);c.lineTo(w*.42,140);c.closePath();c.fill();
     label(c,'낮은 기압',w*.33,190,'#fff',22,'center',800);label(c,'끓는점↓',w*.33,222,'#9fd3ff',24,'center',900);
     var x=w*.8,y=h-30;var g=c.createLinearGradient(x-60,0,x+60,0);g.addColorStop(0,'#8c96a3');g.addColorStop(.5,'#e3e8ef');g.addColorStop(1,'#7d8794');c.fillStyle=g;rr(c,x-60,y-100,120,96,12);c.fill();c.fillStyle='#5d6470';rr(c,x-66,y-116,132,18,8);c.fill();c.fillStyle='#d64040';rr(c,x-8,y-136,16,22,4);c.fill();
     label(c,'압력솥',x,y-146,'#fff',22,'center',800);label(c,'끓는점↑',x,y-186,'#ff9f43',24,'center',900);
     label(c,'양과 무관 · 물질마다 다름',w/2,40,'#ffd60a',Math.round(w*.048),'center',900)}
  ];
})();
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(0,function(c,w,h,t){EndFx.flow(c,[[0.116*w,0.704*h],[0.137*w,0.596*h],[0.158*w,0.516*h],[0.184*w,0.460*h],[0.445*w,0.460*h],[0.485*w,0.390*h],[0.534*w,0.345*h],[0.561*w,0.460*h],[0.732*w,0.460*h],[0.759*w,0.551*h],[0.802*w,0.634*h],[0.865*w,0.683*h],[0.949*w,0.704*h]],t,5,'#ffffff')});
EndFx.add(2,function(c,w,h,t){var k=EndFx.k(t,2,2);if(k===0){EndFx.box(c,0.042*w,0.258*h,0.553*w,0.683*h,t,'#9fd0ff')}if(k===1){EndFx.box(c,0.658*w,0.188*h,0.278*w,0.711*h,t,'#ffb060')}});
