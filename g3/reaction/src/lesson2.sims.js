/* 화학 반응 2차시 「새로운 물질의 생성」 · 장면 그림과 실험 연결 (실험 계산·그림은 react2-core.js 의 RX2) */
try{
/* 실험 3가지: 캔버스 1120×760 에 같은 core 를 올리고, 관찰 기록을 아래로 쌓는다 */
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return;
  var c=hiDPI(cv,1120,760),core=RX2[make](),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 .80으로 줄인 만큼 그림 속 글자(30px 이하)는 ×1.32 (다른 그림은 ×1.2) */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.32):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:28px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight});
    rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);if(core.down(p[0],p[1])){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  /* 처음으로: 실험만 처음 상태로. 관찰 기록은 남겨서 앞 실험과 비교한다 (지우기는 [기록 지우기]만) */
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  core.draw(c);
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
}
bindLab('sc-gas','#gasCv','#gasLog','#gasRe','createGas');
bindLab('sc-view','#viewCv','#viewLog','#viewRe','createView');
bindLab('sc-ind','#indCv','#indLog','#indRe','createInd');
}catch(e){console.error(e)}

try{
/* ---------- 작은 그림들 ---------- */
function hsh(i,k){var h=Math.sin(i*127.1+k*311.7)*43758.5453;return h-Math.floor(h)}
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
/* 물컵 + 발포 알약: u = 녹은 정도(0~1), 기포는 알약 표면에서 생겨 위로 올라간다 */
function fizzGlass(c,x,y,w,h,t,u,drop){
  var top=y-h,surf=top+h*.16,bot=y-10;
  var g=c.createLinearGradient(0,surf,0,bot);g.addColorStop(0,'rgba(255,214,150,'+(.18+u*.3)+')');g.addColorStop(1,'rgba(255,170,80,'+(.22+u*.38)+')');
  c.fillStyle=g;c.beginPath();c.moveTo(x-w/2+6,surf);c.lineTo(x+w/2-6,surf);c.lineTo(x+w/2-14,bot);c.quadraticCurveTo(x,bot+10,x-w/2+14,bot);c.closePath();c.fill();
  /* 알약 */
  var ty=surf-150+drop*(bot-16-surf+150),tw=(w*.34)*(1-u*.92),th=Math.max(3,22*(1-u*.8));
  if(drop>0&&u<.98){rr(c,x-tw/2,ty-th/2,tw,th,th/2,'#fff4d6');c.strokeStyle='rgba(200,150,70,.7)';c.lineWidth=2;c.stroke()}
  /* 기포 */
  var on=drop>=1&&u<.98,n=Math.round(46*(on?1:0));
  for(var i=0;i<n;i++){var sp=.35+hsh(i,1)*.5,p=(t*sp+hsh(i,2))%1,bx=x-tw/2+hsh(i,3)*tw+Math.sin(t*3+i)*6*p,by=ty-p*(ty-surf);
    c.strokeStyle='rgba(255,255,255,'+(.85-p*.4)+')';c.lineWidth=2;c.beginPath();c.arc(bx,by,2.5+hsh(i,4)*5+p*3,0,6.2832);c.stroke()}
  if(on){c.fillStyle='rgba(255,250,235,.75)';for(var k=0;k<18;k++){dot(c,x-w/2+22+hsh(k,5)*(w-44),surf-2+Math.sin(t*4+k)*2,4+hsh(k,6)*7,'rgba(255,250,235,.7)')}}
  /* 유리컵 */
  c.strokeStyle='rgba(225,240,255,.9)';c.lineWidth=5;c.beginPath();c.moveTo(x-w/2,top);c.lineTo(x-w/2+14,bot);c.quadraticCurveTo(x,bot+12,x+w/2-14,bot);c.lineTo(x+w/2,top);c.stroke();
  c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=8;c.beginPath();c.moveTo(x-w/2+22,top+30);c.lineTo(x-w/2+32,bot-30);c.stroke();
  return {ty:ty}
}
function blueFlame(c,x,y,s,t){for(var i=0;i<7;i++){var a=-.9+i*.3,fx=x+Math.cos(a-1.5708)*0+i*s*15-s*45,h=s*(34+6*Math.sin(t*9+i*1.7));
  var g=c.createLinearGradient(fx,y,fx,y-h);g.addColorStop(0,'rgba(70,140,255,.95)');g.addColorStop(.7,'rgba(140,200,255,.7)');g.addColorStop(1,'rgba(200,230,255,0)');
  c.fillStyle=g;c.beginPath();c.moveTo(fx-s*6,y);c.quadraticCurveTo(fx-s*5,y-h*.6,fx,y-h);c.quadraticCurveTo(fx+s*5,y-h*.6,fx+s*6,y);c.fill()}}

/* 도입 · 물컵에 넣은 발포 알약 (12초마다 다시) */
(function(){
  var cv=$('#fizzCv');if(!cv)return;var W=1180,H=760,c=hiDPI(cv,W,H),rf=0,t0=0;
  function draw(t){
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#14202e');g.addColorStop(1,'#0b1118');c.fillStyle=g;c.fillRect(0,0,W,H);
    rr(c,0,600,W,160,0,'#3b2a1e');rr(c,0,592,W,14,0,'#5a4130');
    var cyc=t%14,drop=sm((cyc-.4)/1.6),u=sm((cyc-2.4)/9.5);
    /* 알약 통 */
    rr(c,170,420,120,180,22,'#e8eef5');rr(c,160,392,140,46,14,'#f2994a');label(c,'발포 알약',230,525,'#1d1d1f',26);
    fizzGlass(c,590,600,330,430,t,u,drop);
    if(cyc>12.4){c.globalAlpha=Math.min(1,(cyc-12.4)/.6);label(c,'다 녹고 기포가 멈췄어요',590,140,'#ffd60a',30);c.globalAlpha=1}
    else if(drop>=1){label(c,'부글부글…',590,140,'#cfe6ff',30)}
    tag(c,'물',830,330,'#cfe6ff',24);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(5);reg('sc-fizz',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 다시 보기 · 그대로 둔 석회수와 숨을 불어 넣은 석회수 (20초에 걸쳐 천천히 흐려짐) */
(function(){
  var cv=$('#limeCv');if(!cv)return;var W=840,H=730,c=hiDPI(cv,W,H),rf=0,t0=0;
  function tube(x,cl,t,blow){
    var top=170,bot=560,w=110;
    var g=c.createLinearGradient(0,280,0,bot);g.addColorStop(0,'rgba(200,230,255,.35)');g.addColorStop(1,'rgba(180,215,245,.45)');
    c.fillStyle=g;c.beginPath();c.moveTo(x-w/2+5,280);c.lineTo(x+w/2-5,280);c.lineTo(x+w/2-5,bot-w/2);c.arc(x,bot-w/2,w/2-5,0,Math.PI);c.closePath();c.fill();
    if(cl>0){c.fillStyle='rgba(250,250,250,'+(cl*.78)+')';c.beginPath();c.moveTo(x-w/2+5,280);c.lineTo(x+w/2-5,280);c.lineTo(x+w/2-5,bot-w/2);c.arc(x,bot-w/2,w/2-5,0,Math.PI);c.closePath();c.fill();
      for(var i=0;i<Math.round(cl*70);i++)dot(c,x-w/2+12+hsh(i,7)*(w-24),290+hsh(i,8)*(bot-300),1.8,'rgba(255,255,255,.95)')}
    if(blow){c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=10;c.lineCap='round';c.beginPath();c.moveTo(x+12,100);c.lineTo(x+12,bot-40);c.stroke();
      c.strokeStyle='#e86a5f';c.lineWidth=6;c.beginPath();c.moveTo(x+12,100);c.lineTo(x+12,bot-40);c.stroke();
      for(var b=0;b<14;b++){var p=(t*.8+hsh(b,9))%1;c.strokeStyle='rgba(255,255,255,'+(.9-p*.5)+')';c.lineWidth=2;c.beginPath();c.arc(x+12+Math.sin(t*4+b)*12*p,bot-44-p*(bot-330),4+hsh(b,1)*5,0,6.2832);c.stroke()}}
    c.strokeStyle='rgba(225,240,255,.95)';c.lineWidth=5;c.beginPath();c.moveTo(x-w/2,top);c.lineTo(x-w/2,bot-w/2);c.arc(x,bot-w/2,w/2,Math.PI,0,true);c.lineTo(x+w/2,top);c.stroke();
  }
  function draw(t){
    c.clearRect(0,0,W,H);rr(c,0,0,W,H,22,'#16222f');
    var cyc=t%26,cl=sm((cyc-2)/18);
    /* 시험관대: 뒤판 → 시험관 → 앞 받침 */
    rr(c,110,430,30,170,6,'#5a3d2a');rr(c,700,430,30,170,6,'#5a3d2a');rr(c,90,440,660,34,10,'#6b4a33');
    tube(260,0,t,false);tube(580,cl,t,cyc<21);
    rr(c,90,578,660,26,10,'#7a5638');
    label(c,'그대로 둔 석회수',260,650,'#f5f5f7',32);label(c,'숨을 불어 넣은 석회수',580,650,'#f5f5f7',32);
    tag(c,'맑아요',260,702,'#cfe6ff',26);tag(c,cl<.15?'맑아요':cl<.6?'흐려지는 중':'뿌옇게 흐려졌어요',580,702,'#ffd60a',26);
    label(c,'석회수',W/2,70,'#9fb3c8',30);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-lime',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 개념 · 주변의 예 4가지 ([다음 단계]마다 하나씩 나타남, 새로 생기는 물질을 글로 함께 쓴다) */
(function(){
  var cv=$('#exCv');if(!cv)return;var W=1680,H=350,c=hiDPI(cv,W,H),rf=0,t0=0,rev=[0,0,0,0];
  var NM=[['도시가스가 탄다','이산화 탄소와 물이 생겨요'],['김치가 익는다','신맛을 내는 물질이 생겨요'],['바나나 껍질이 검게 변한다','검은 물질이 생겨요'],['철이 녹슨다','녹이 생겨요']];
  function icon(i,x,y,t){
    var u=.5-.5*Math.cos(t*.5);c.save();c.translate(x,y);
    if(i===0){rr(c,-110,40,220,26,8,'#3a3f47');c.strokeStyle='#8b929c';c.lineWidth=8;c.beginPath();c.ellipse(0,30,70,14,0,0,6.2832);c.stroke();blueFlame(c,0,26,1.15,t);
      for(var k=0;k<5;k++){var p=(t*.4+k*.2)%1;c.globalAlpha=(1-p)*.6;dot(c,-30+k*15+Math.sin(t+k)*8,-30-p*70,6+p*6,'#d7dde5')}c.globalAlpha=1}
    else if(i===1){rr(c,-70,-58,140,118,20,'rgba(190,215,230,.55)');rr(c,-80,-74,160,20,8,'#7b8794');
      for(var k2=0;k2<7;k2++){c.fillStyle=k2%2?'#e8564a':'#f08a4b';c.beginPath();c.ellipse(-40+(k2%3)*40,-20+Math.floor(k2/3)*28,28,13,(k2%2?.5:-.4),0,6.2832);c.fill()}
      for(var q=0;q<5;q++){var pp=(t*.45+q*.2)%1;c.globalAlpha=1-pp;c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(-40+q*20,50-pp*90,4,0,6.2832);c.stroke();c.globalAlpha=1}}
    else if(i===2){c.rotate(-.25);c.lineCap='round';c.strokeStyle='#f2cf3a';c.lineWidth=34;c.beginPath();c.arc(0,-120,150,1.05,2.09);c.stroke();
      c.strokeStyle='#6b4a1f';c.lineWidth=8;c.beginPath();c.moveTo(-76,6);c.lineTo(-86,-6);c.stroke();
      for(var s=0;s<16;s++){if(s/16>u)continue;var a=1.1+hsh(s,3)*.9;dot(c,Math.cos(a)*150+hsh(s,4)*8-4,-120+Math.sin(a)*150+hsh(s,5)*16-8,4+hsh(s,6)*6,'#3b2a12')}}
    else {c.rotate(-.35);rr(c,-80,-10,150,20,4,'#9aa5b1');rr(c,-94,-30,18,60,5,'#9aa5b1');c.fillStyle='#9aa5b1';c.beginPath();c.moveTo(70,-10);c.lineTo(100,0);c.lineTo(70,10);c.fill();
      for(var r=0;r<34;r++){if(r/34>u)continue;dot(c,-86+(((Math.abs(Math.sin(r*12.9898+4.1)*43758.5453)%1)*164)),(((Math.abs(Math.sin(r*78.233+1.3)*24634.6345)%1)*18))-9,6+(r%3)*2,r%2?'#a4511f':'#c4702f')}}
    c.restore();
  }
  function draw(t){
    c.clearRect(0,0,W,H);rr(c,0,0,W,H,18,'#fff1ec');
    var now=performance.now();
    for(var k=0;k<4;k++){var x=210+k*420;
      if(!rev[k]){c.save();c.setLineDash([10,10]);c.strokeStyle='rgba(196,57,27,.22)';c.lineWidth=3;c.beginPath();c.roundRect?c.roundRect(x-195,14,390,322,16):c.rect(x-195,14,390,322);c.stroke();c.restore();continue}
      var a=rev[k]<0?1:Math.min(1,(now-rev[k])/600);c.save();c.globalAlpha=a;c.translate(0,(1-a)*18);
      icon(k,x,118,t);label(c,NM[k][0],x,268,'#1d1d1f',40);label(c,NM[k][1],x,320,'#C4391B',34);c.restore()}
  }
  function setN(s,instant){var n=s>=3?Math.min(4,s-2):0,now=performance.now();
    for(var k=0;k<4;k++){if(k<n){if(!rev[k])rev[k]=instant?-1:now}else rev[k]=0}
    if(!rf)draw(3)}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(3);reg('sc-def',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf);rf=0},step:setN});
})();

/* 표지 모션: 물컵 속에서 녹는 발포 알약과 쏟아지는 기포 (기체 이름은 알려 주지 않는다) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#05070d');g.addColorStop(1,'#1a1410');c.fillStyle=g;c.fillRect(0,0,W,H);
  var gl=c.createRadialGradient(1450,430,40,1450,430,520);gl.addColorStop(0,'rgba(255,170,70,.22)');gl.addColorStop(1,'rgba(255,170,70,0)');c.fillStyle=gl;c.fillRect(800,0,1120,900);
  var u=.15+.3*(.5-.5*Math.cos(t*.25));fizzGlass(c,1450,740,440,640,t,u,1);
  sparkles(c,W,H,t,46,'#ffe0b0',.7);
};

/* 정리 카드 */
END=[
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');
    /* 기포 → 석회수 흐림 */
    var cl=sm(((t%8)-1)/4);
    c.fillStyle='rgba(180,215,245,.35)';c.fillRect(302,90,106,148);c.fillStyle='rgba(250,250,250,'+(cl*.75)+')';c.fillRect(302,90,106,148);
    c.strokeStyle='rgba(225,240,255,.9)';c.lineWidth=4;c.beginPath();c.moveTo(300,50);c.lineTo(300,240);c.lineTo(410,240);c.lineTo(410,50);c.stroke();
    for(var b=0;b<12;b++){var p=(t*.7+hsh(b,2))%1;c.strokeStyle='rgba(255,255,255,'+(.9-p*.6)+')';c.lineWidth=2;c.beginPath();c.arc(120+Math.sin(t*3+b)*14,225-p*160,4+hsh(b,3)*6,0,6.2832);c.stroke()}
    arrow(c,190,170,280,170,'#ffd60a',6);label(c,'기포',120,278,'#cfe6ff',24);label(c,cl>.5?'뿌옇게 흐려짐':'석회수',355,278,'#ffd60a',24)},
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var u=sm(((t%6)-1)/2);
    RX2.co2(c,130,140,Math.sin(t)*.3,1);label(c,'이산화 탄소',130,225,'#f5f5f7',22);
    arrow(c,215,140,285,140,'#ffd60a',6);
    for(var i=0;i<9;i++)dot(c,330+(i%3)*42+hsh(i,1)*12,100+Math.floor(i/3)*36+hsh(i,2)*10,7+hsh(i,3)*4,'rgba(255,255,255,'+(.25+u*.75)+')');
    label(c,'하얀 알갱이',375,225,'#f5f5f7',22);label(c,'새로운 물질이 이어서 생겨요',w/2,286,'#ffd60a',24)},
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');
    rr(c,40,40,190,170,14,'rgba(255,255,255,.06)');rr(c,266,40,190,170,14,'rgba(255,214,10,.1)');
    label(c,'상태만 변함',135,82,'#9fd0ff',24);label(c,'성질이 변함',361,82,'#ffd60a',24);
    var p=(t*.6)%1;for(var k=0;k<4;k++){var q=(p+k*.25)%1;c.strokeStyle='rgba(255,255,255,'+(.9-q*.6)+')';c.lineWidth=2;c.beginPath();c.arc(100+k*24,195-q*90,6,0,6.2832);c.stroke()}
    label(c,'물이 끓음',135,245,'#cfe6ff',22);
    RX2.co2(c,361,145,Math.sin(t*.8)*.4,.9);label(c,'새로운 물질 생성',361,245,'#ffd60a',22);
    label(c,'기준은 새로운 물질',w/2,285,'#f5f5f7',22)}
];
}catch(e){console.error(e)}
runScenes();
