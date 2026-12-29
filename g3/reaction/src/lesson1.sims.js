/* 화학 반응 1차시 「물질의 변화」 · 장면 그림과 실험 연결 (실험 계산·그림은 react1-core.js 의 RX1) */
try{
/* 실험 3가지: 캔버스 1120×760 에 같은 core 를 올리고, 관찰 기록을 아래로 쌓는다 */
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return;
  var c=hiDPI(cv,1120,760),core=RX1[make](),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:23px;line-height:1.45;margin-top:10px;padding:8px 14px;border-radius:12px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);e.scrollIntoView({block:'nearest'})});
    rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);if(core.down(p[0],p[1])){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  /* 처음으로: 실험만 처음 상태로. 관찰 기록은 남겨서 앞 실험과 비교한다 (지우기는 [기록 지우기]만) */
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:12px;font-size:20px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);e.scrollIntoView&&e.scrollIntoView({block:'nearest'})}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  core.draw(c);
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
}
bindLab('sc-mg','#mgCv','#mgLog','#mgRe','createBench');
bindLab('sc-lens','#lensCv','#lensLog','#lensRe','createLens');
bindLab('sc-candle','#candleCv','#candleLog','#candleRe','createCandle');
}catch(e){console.error(e)}

try{
/* ---------- 작은 그림들 ---------- */
function iceCube(c,x,y,s,melt){c.save();c.translate(x,y);var h=s*(1-melt*.45);
  c.fillStyle='rgba(120,190,255,.45)';c.beginPath();c.ellipse(0,s*.5,s*(.55+melt*.4),s*.12,0,0,6.2832);c.fill();
  var g=c.createLinearGradient(-s/2,s/2-h,s/2,s/2);g.addColorStop(0,'rgba(240,252,255,.95)');g.addColorStop(1,'rgba(130,200,250,.75)');
  c.fillStyle=g;c.beginPath();c.roundRect(-s/2,s/2-h,s,h,s*.2);c.fill();c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=2.5;c.stroke();
  c.strokeStyle='rgba(255,255,255,.7)';c.beginPath();c.moveTo(-s*.28,s*.5-h*.75);c.lineTo(-s*.28,s*.5-h*.35);c.stroke();c.restore()}
function logWood(c,x,y,len,ang){c.save();c.translate(x,y);c.rotate(ang);var g=c.createLinearGradient(0,-20,0,20);g.addColorStop(0,'#9a6a40');g.addColorStop(1,'#4f321c');rr(c,-len/2,-20,len,40,20,g);
  c.strokeStyle='rgba(40,20,8,.5)';c.lineWidth=2;for(var i=-2;i<=2;i++){c.beginPath();c.moveTo(i*len*.14-14,-8+i%2*9);c.lineTo(i*len*.14+16,-6+i%2*9);c.stroke()}
  c.fillStyle='#c9966a';c.beginPath();c.ellipse(len/2-8,0,9,18,0,0,6.2832);c.fill();c.strokeStyle='#7a5133';c.beginPath();c.ellipse(len/2-8,0,4,9,0,0,6.2832);c.stroke();c.restore()}
function fire(c,x,y,s,t){var g=c.createRadialGradient(x,y-60*s,5,x,y-60*s,190*s);g.addColorStop(0,'rgba(255,170,60,.4)');g.addColorStop(1,'rgba(255,170,60,0)');dot(c,x,y-60*s,190*s,g);
  RX1.flame(c,x-46*s,y,s*.8,t+1.3);RX1.flame(c,x+48*s,y,s*.72,t+2.6);RX1.flame(c,x,y+4,s*1.15,t);
  for(var i=0;i<9;i++){var p=(t*.35+i/9)%1;c.globalAlpha=1-p;dot(c,x+Math.sin(i*2.7+t)*50*s*p+ (i-4)*8*s,y-90*s-p*180*s,3*s,'#ffd27a')}c.globalAlpha=1}

/* 도입 · 캠핑장 */
(function(){
  var cv=$('#campCv');if(!cv)return;var W=1180,H=760,c=hiDPI(cv,W,H),rf=0,t0=0;
  function draw(t){
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1730');g.addColorStop(.65,'#1b2b4a');g.addColorStop(1,'#101a14');c.fillStyle=g;c.fillRect(0,0,W,H);
    for(var i=0;i<60;i++){c.globalAlpha=.3+.6*Math.abs(Math.sin(t*.8+i));var h1=Math.sin(i*127.1)*43758.5,h2=Math.sin(i*311.7)*24634.6;dot(c,(h1-Math.floor(h1))*W,(h2-Math.floor(h2))*330,1.2+(i%3)*.8,'#fff')}c.globalAlpha=1;
    c.fillStyle='#0d1f18';c.beginPath();c.moveTo(0,470);for(var x=0;x<=W;x+=80){c.lineTo(x+40,400+(x*7%90));c.lineTo(x+80,480)}c.lineTo(W,H);c.lineTo(0,H);c.fill();
    c.fillStyle='#1a261b';c.beginPath();c.ellipse(W/2,760,820,210,0,0,6.2832);c.fill();
    for(var s=0;s<11;s++){var a=Math.PI*(s/10);dot(c,330+Math.cos(a)*190,632+Math.sin(a)*44,30,s%2?'#6b727c':'#565d66')}
    logWood(c,300,612,300,.28);logWood(c,360,612,300,-.28);fire(c,330,600,1.35,t);
    /* 뚜껑을 연 아이스박스 */
    var bx=700,by=450,m=.5-.5*Math.cos(t*.25);
    rr(c,bx+6,by-150,368,150,26,'#d9e6f2');rr(c,bx+26,by-132,328,104,16,'#b9cadb');
    rr(c,bx,by-40,380,90,22,'#1d4672');
    iceCube(c,790,426,100,m*.7);iceCube(c,896,420,112,m*.5);iceCube(c,1000,428,94,m*.8);
    rr(c,bx,by+10,380,210,26,'#2f6fb3');rr(c,bx,by+2,380,34,14,'#d9e6f2');rr(c,bx+24,by+62,332,134,18,'#3d85cd');rr(c,bx+150,by+80,80,20,10,'#d9e6f2');
    var dp=(t*.6)%1;c.globalAlpha=1-dp*.5;dot(c,1076,468+dp*210,7,'#9fd8ff');c.globalAlpha=1;
    c.fillStyle='rgba(140,200,255,.35)';c.beginPath();c.ellipse(1080,688,40+m*30,9,0,0,6.2832);c.fill();
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-camp',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 개념 · 예 6가지 */
(function(){
  var cv=$('#exCv');if(!cv)return;var W=1680,H=390,c=hiDPI(cv,W,H),rf=0,t0=0;
  var NM=['철사가 구부러진다','유리컵이 깨진다','물이 끓는다','김치가 익는다','쇠못이 녹슨다','종이가 탄다'];
  function icon(i,x,y,t){
    var u=.5-.5*Math.cos(t*.9);c.save();c.translate(x,y);
    if(i===0){c.strokeStyle='#8c98a6';c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(-90,20);c.quadraticCurveTo(0,20-u*110,90,20);c.stroke()}
    else if(i===1){c.strokeStyle='#4d9fd6';c.lineWidth=5;c.fillStyle='rgba(120,190,235,.28)';
      var d=u*22;[[-1,-d,-d*.2],[1,d,d*.5]].forEach(function(p){c.save();c.translate(p[1],p[2]);c.rotate(p[0]*u*.16);c.beginPath();c.moveTo(0,-52);c.lineTo(p[0]*46,-52);c.lineTo(p[0]*34,48);c.lineTo(0,48);c.lineTo(p[0]*12,14);c.lineTo(-p[0]*2,-12);c.closePath();c.fill();c.stroke();c.restore()})}
    else if(i===2){rr(c,-62,-24,124,70,12,'rgba(100,175,240,.45)');c.strokeStyle='#4d7fa8';c.lineWidth=5;c.beginPath();c.moveTo(-64,-50);c.lineTo(-64,46);c.lineTo(64,46);c.lineTo(64,-50);c.stroke();
      for(var b=0;b<7;b++){var p=(t*.7+b*.17)%1;c.strokeStyle='#2b6c9e';c.lineWidth=2;c.beginPath();c.arc(-42+b*14,40-p*62,4+p*6,0,6.2832);c.stroke()}
      RX1.flame(c,0,78,.2,t)}
    else if(i===3){rr(c,-58,-46,116,94,18,'rgba(190,215,230,.5)');rr(c,-66,-62,132,18,8,'#7b8794');
      for(var k=0;k<7;k++){c.fillStyle=k%2?'#e8564a':'#f08a4b';c.beginPath();c.ellipse(-34+(k%3)*34,-16+Math.floor(k/3)*24,24,12,(k%2?.5:-.4),0,6.2832);c.fill();c.fillStyle='#86b35a';dot(c,-28+(k%3)*32,-16+Math.floor(k/3)*24,4,'#86b35a')}
      for(var q=0;q<4;q++){var pp=(t*.45+q*.25)%1;c.globalAlpha=1-pp;dot(c,-30+q*20,36-pp*70,4,'#fff');c.globalAlpha=1}}
    else if(i===4){c.rotate(-.35);rr(c,-80,-10,150,20,4,'#9aa5b1');rr(c,-94,-30,18,60,5,'#9aa5b1');c.fillStyle='#9aa5b1';c.beginPath();c.moveTo(70,-10);c.lineTo(100,0);c.lineTo(70,10);c.fill();
      for(var r=0;r<34;r++){if(r/34>u)continue;dot(c,-86+(((Math.abs(Math.sin(r*12.9898+4.1)*43758.5453)%1)*164)),(((Math.abs(Math.sin(r*78.233+1.3)*24634.6345)%1)*18))-9,6+(r%3)*2,r%2?'#a4511f':'#c4702f')}}
    else {c.fillStyle='#fbf7ec';c.strokeStyle='#bbb29a';c.lineWidth=2;c.beginPath();c.moveTo(-56,-58);c.lineTo(56,-58);c.lineTo(56,38);for(var z=0;z<=8;z++)c.lineTo(56-z*14,38+(z%2?-12:6));c.closePath();c.fill();c.stroke();
      c.strokeStyle='#3a2a1c';c.lineWidth=9;c.beginPath();c.moveTo(56,34);for(var z2=0;z2<=8;z2++)c.lineTo(56-z2*14,34+(z2%2?-12:6));c.stroke();
      RX1.flame(c,-26,44,.42,t);RX1.flame(c,24,44,.5,t+2)}
    c.restore();
  }
  function draw(t){
    c.clearRect(0,0,W,H);
    [['물리 변화',0,'#0066cc','#eef5ff'],['화학 변화',1,'#C4391B','#fff1ec']].forEach(function(r){
      var y=r[1]*198;rr(c,0,y,1680,188,18,r[3]);label(c,r[0],130,y+108,r[2],36);
      for(var k=0;k<3;k++){var x=420+k*470;icon(r[1]*3+k,x,y+78,t);label(c,NM[r[1]*3+k],x,y+172,'#1d1d1f',26,'center',600)}
    });
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-def',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 표지 모션: 떠오르는 불티 · 녹는 얼음 (답을 알려 주지 않는 분위기 그림) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#05070d');g.addColorStop(1,'#101a2c');c.fillStyle=g;c.fillRect(0,0,W,H);
  logWood(c,1210,640,250,.3);logWood(c,1260,640,250,-.3);fire(c,1235,628,1.7,t);
  var m=.5-.5*Math.cos(t*.4);iceCube(c,1610,560,190,m*.7);
  c.globalAlpha=1;sparkles(c,W,H,t,50,'#ffd9a0',.3);
};

/* 정리 카드 */
END=[
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var u=.5-.5*Math.cos(t*.9);iceCube(c,130,150,120,u);label(c,'얼음 ↔ 물',130,270,'#cfe6ff',24);
    for(var i=0;i<6;i++){var sx=300+(i%3)*66,sy=100+Math.floor(i/3)*70,x=sx+u*Math.sin(t*2+i)*16,y=sy+u*(34+Math.cos(t*1.7+i)*14);RX1.atom(c,x-17,y+15,'H',10);RX1.atom(c,x+17,y+15,'H',10);RX1.atom(c,x,y,'O',18)}
    label(c,'물 분자 그대로',366,270,'#ffd60a',24)},
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var cyc=(t%5)/5,u=Math.max(0,Math.min(1,(cyc-.25)/.4));u=u*u*(3-2*u);
    /* 수소 분자 2 + 산소 분자 1 → 물 분자 2 (원자 수 그대로) */
    function L(p,q){return p+(q-p)*u}
    var H0=[[310,80],[334,80],[310,190],[334,190]],H1=[[118,159],[166,159],[318,159],[366,159]];
    for(var i=0;i<4;i++)RX1.atom(c,L(H0[i][0],H1[i][0]),L(H0[i][1],H1[i][1]),'H',16);
    var O0=[[125,135],[165,135]],O1=[[142,135],[342,135]];
    for(var k=0;k<2;k++)RX1.atom(c,L(O0[k][0],O1[k][0]),L(O0[k][1],O1[k][1]),'O',26);
    label(c,'원자가 다시 짝지어 새 분자',w/2,272,'#ffd60a',24)},
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');rr(c,206,170,84,100,10,'#efe6c8');c.fillStyle='#e9d58e';c.beginPath();c.ellipse(248,172,30,7,0,0,6.2832);c.fill();
    c.strokeStyle='#4a3a2a';c.lineWidth=5;c.beginPath();c.moveTo(248,172);c.lineTo(250,140);c.stroke();RX1.flame(c,250,142,.72,t);
    label(c,'연소',100,80,'#ff9a6b',28);label(c,'(화학)',100,114,'#ff9a6b',22);label(c,'융해·기화',396,196,'#9fd0ff',28);label(c,'(물리)',396,230,'#9fd0ff',22)}
];
}catch(e){console.error(e)}
runScenes();
