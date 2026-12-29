/* 날씨와 기후 변화 3차시 「지구와 달의 온도 차이와 온실 효과」 · 장면 그림과 실험 연결
   실험: wx3-core.js 의 WX3.createGreen (대기 씌우기) · WX3.createBudget (복사 평형 숫자 카드)
   과학 약속: 지구와 달은 태양까지 거리가 거의 같고, 평균 온도 차이는 대기의 유무 때문이다.
   대기(온실 기체)는 지표 복사(적외선)를 흡수했다가 위·아래로 다시 방출한다 → 지표는 더 높은 온도에서 복사 평형.
   유리 뚜껑처럼 가두는 그림은 쓰지 않는다. 지구 전체로는 흡수 70 = 방출 70.
   달 온도는 숫자 없이 「훨씬 차가움」. 크기·거리 비율 아님(화면에 밝힘).
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make,onStep){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 .80으로 줄인 만큼 그림 속 글자(30px 이하)는 ×1.32 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.32):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:28px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight});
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
bindLab('sc-green','#greenCv','#greenLog','#greenRe',function(){return WX3.createGreen()});
bindLab('sc-budget','#budgetCv','#budgetLog','#budgetRe',function(){return WX3.createBudget()});
}catch(e){console.error(e)}

try{
var SUNC='#ffd60a',IRC='#ff6b4a',AIR='rgba(100,190,255,';
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
/* 물결(적외선): (x,y)에서 (dx,dy) 방향으로 길이 len */
function irWave(c,x,y,dx,dy,len,col,w){var L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;c.strokeStyle=col||IRC;c.lineWidth=w||4;c.lineCap='round';c.beginPath();for(var q=0;q<=len;q+=3){var s=Math.sin(q*.45)*6,xx=x+ux*q-uy*s,yy=y+uy*q+ux*s;if(q)c.lineTo(xx,yy);else c.moveTo(xx,yy)}c.stroke()}
/* 행성: 지구(대기 있음) · 달(대기 없음) */
function earth(c,x,y,r,glow){if(glow){var g=c.createRadialGradient(x,y,r*.9,x,y,r*1.28);g.addColorStop(0,AIR+'.55)');g.addColorStop(1,AIR+'0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r*1.3,0,6.283);c.fill()}
  var e=c.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);e.addColorStop(0,'#5fb0ff');e.addColorStop(1,'#1a4f8a');c.fillStyle=e;c.beginPath();c.arc(x,y,r,0,6.283);c.fill();
  c.save();c.beginPath();c.arc(x,y,r,0,6.283);c.clip();c.fillStyle='#4f8a3a';c.beginPath();c.ellipse(x-r*.25,y-r*.1,r*.35,r*.5,.4,0,6.283);c.fill();c.beginPath();c.ellipse(x+r*.4,y+r*.3,r*.3,r*.22,-.3,0,6.283);c.fill();c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(x+r*.1,y-r*.55,r*.45,r*.1,.1,0,6.283);c.fill();c.restore()}
function moon(c,x,y,r){var m=c.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);m.addColorStop(0,'#d9d9de');m.addColorStop(1,'#6e6e76');c.fillStyle=m;c.beginPath();c.arc(x,y,r,0,6.283);c.fill();
  [[-.3,-.2,.18],[.3,.25,.14],[.1,-.45,.1],[-.2,.45,.12]].forEach(function(k){dot(c,x+k[0]*r,y+k[1]*r,k[2]*r,'rgba(90,90,100,.45)')})}
function thermo(c,x,y,h,fr,col){rr(c,x-10,y,20,h,10,'rgba(255,255,255,.85)');rr(c,x-6,y+h-(h-8)*fr-4,12,(h-8)*fr+4,6,col||'#ff453a');dot(c,x,y+h+8,14,col||'#ff453a')}

/* 도입 · 컵 실험 → 지구와 달도 복사 평형 → 온도 차이 (달 온도 숫자 없음) */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1180,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function draw(t){
    c.fillStyle='#05080f';c.fillRect(0,0,W,H);sparkles(c,W,H,t*.2,40,'#fff');
    if(st<=1){
      /* 컵 실험 다시 보기: 전등 → 컵, 컵 → 주변 */
      dot(c,250,170,46,'#fff3b0');label(c,'전등',250,100,'#ffe680',24,'center',800);
      c.fillStyle='#c9ced6';c.beginPath();c.moveTo(500,380);c.lineTo(660,380);c.lineTo(640,600);c.lineTo(520,600);c.closePath();c.fill();
      label(c,'검은 컵',580,640,'#f5f5f7',22,'center',800);
      for(var k=0;k<3;k++){var p=(t*.8+k/3)%1;c.globalAlpha=.4+.6*(1-p);arrow(c,290+p*40,200+p*30,290+(p+.25)*200,200+(p+.25)*180,SUNC,6);c.globalAlpha=1}
      label(c,'흡수',420,250,SUNC,24,'center',800);
      for(k=0;k<3;k++){var q=(t*.8+k/3)%1;c.globalAlpha=1-q;irWave(c,680,420+k*50,1,0,60+q*120,IRC,4);c.globalAlpha=1}
      label(c,'방출',820,400,'#ffb3a1',24,'center',800);
      if(st===1){tag(c,'흡수 = 방출 → 온도 일정',580,720,'#30d158',28)}
      return;
    }
    /* 2·3단계: 지구와 달 */
    var sg=c.createRadialGradient(-40,380,20,-40,380,300);sg.addColorStop(0,'#fff6c0');sg.addColorStop(.35,'#ffd60a');sg.addColorStop(1,'rgba(255,214,10,0)');c.fillStyle=sg;c.fillRect(0,0,320,760);
    label(c,'태양',40,170,SUNC,26,'left',800);
    earth(c,500,400,110,true);moon(c,900,230,60);
    label(c,'지구',500,560,'#f5f5f7',28,'center',800);label(c,'달',900,336,'#f5f5f7',28,'center',800);
    [[500,400,110],[900,230,60]].forEach(function(o,i){
      for(var k=0;k<2;k++){var p=(t*.7+k/2+i*.3)%1;c.globalAlpha=.4+.6*(1-p);arrow(c,o[0]-o[2]-170+p*60,o[1]-40+k*80,o[0]-o[2]-30+p*20,o[1]-40+k*80,SUNC,6);c.globalAlpha=1}
      for(k=0;k<2;k++){var q=(t*.7+k/2+i*.3)%1;c.globalAlpha=1-q;irWave(c,o[0]+(k?1:-1)*o[2]*.5,o[1]-o[2]-8,0,-1,40+q*80,IRC,4);c.globalAlpha=1}
    });
    tag(c,'흡수 = 방출 · 복사 평형',700,660,'#30d158',24);
    if(st>=3){
      thermo(c,690,430,120,.72,'#ff453a');tag(c,'약 15 ℃',690,406,'#ffb067',24);
      thermo(c,1070,160,120,.2,'#64d2ff');tag(c,'훨씬 차가움',1060,136,'#64d2ff',22);
      c.globalAlpha=.6+.4*Math.sin(t*3);label(c,'?',700,110,'#ffd60a',80,'center',900);c.globalAlpha=1;
    }
    label(c,'크기·거리 비율 아님',W-24,746,'rgba(255,255,255,.75)',20,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 자료 · 태양, 지구, 달 (거리 비율 아님) */
(function(){
  var cv=$('#dataCv');if(!cv)return;var W=1120,H=880,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function draw(t){
    c.fillStyle='#05080f';c.fillRect(0,0,W,H);sparkles(c,W,H,t*.2,30,'#fff');
    var sg=c.createRadialGradient(-60,440,30,-60,440,340);sg.addColorStop(0,'#fff6c0');sg.addColorStop(.35,'#ffd60a');sg.addColorStop(1,'rgba(255,214,10,0)');c.fillStyle=sg;c.fillRect(0,0,360,880);
    label(c,'태양',40,200,SUNC,30,'left',800);
    earth(c,760,440,130,st>=3);moon(c,951,331,52);
    c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=2;c.setLineDash([6,8]);c.beginPath();c.ellipse(760,440,250,170,0,0,6.283);c.stroke();c.setLineDash([]);
    label(c,'지구',760,640,'#f5f5f7',30,'center',800);label(c,'달',951,412,'#f5f5f7',30,'center',800);
    if(st>=1){arrow(c,150,760,650,760,'#f5f5f7',5);arrow(c,650,760,150,760,'#f5f5f7',5);tag(c,'약 1억 5천만 km (둘 다)',420,740,'#f5f5f7',26)}
    if(st>=2){thermo(c,560,330,140,.72,'#ff453a');thermo(c,1070,370,110,.2,'#64d2ff')}
    if(st>=3){c.globalAlpha=.6+.4*Math.sin(t*3);tag(c,'대기',760,280,'#64d2ff',28);c.globalAlpha=1;tag(c,'대기 거의 없음',951,250,'#ff9f0a',22)}
    label(c,'크기·거리 비율 아님',W-20,866,'rgba(255,255,255,.75)',22,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-data',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 개념 · 온실 효과 과정 (단계마다 화살표가 하나씩 생김, 두께로만 양을 표시) */
(function(){
  var cv=$('#conceptCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  var AY0=250,AY1=420,GY=610;
  function flow(x1,y1,x2,y2,t,col,w,ir){var L=Math.hypot(x2-x1,y2-y1);c.globalAlpha=.35;if(ir){irWave(c,x1,y1,x2-x1,y2-y1,L-14,col,w)}else{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}c.globalAlpha=1;arrow(c,x2-(x2-x1)/L*30,y2-(y2-y1)/L*30,x2,y2,col,w);
    for(var k=0;k<3;k++){var p=(t*.6+k/3)%1;dot(c,x1+(x2-x1)*p,y1+(y2-y1)*p,w*.7,col)}}
  function draw(t){
    var g=c.createLinearGradient(0,0,0,GY);g.addColorStop(0,'#02040b');g.addColorStop(1,'#0f2a48');c.fillStyle=g;c.fillRect(0,0,W,GY);
    var ag=c.createLinearGradient(0,AY0,0,AY1);ag.addColorStop(0,AIR+'.12)');ag.addColorStop(.5,AIR+(st>=3?'.4)':'.22)'));ag.addColorStop(1,AIR+'.14)');c.fillStyle=ag;c.fillRect(0,AY0,W,AY1-AY0);
    label(c,'대기',20,AY0+34,'#bfe3ff',24,'left',800);label(c,'우주',20,226,'#c8d2dc',24,'left',800);
    c.fillStyle='#4f7a3a';c.fillRect(0,GY,W,H-GY);label(c,'지표',20,GY+44,'#fff',24,'left',800);
    var sg=c.createRadialGradient(120,0,10,120,0,160);sg.addColorStop(0,'#fff6c0');sg.addColorStop(.4,'#ffd60a');sg.addColorStop(1,'rgba(255,214,10,0)');c.fillStyle=sg;c.fillRect(0,0,300,170);label(c,'태양',190,40,SUNC,22,'left',800);
    if(st>=1){flow(150,90,250,GY-8,t,SUNC,12);if(st===1){c.globalAlpha=.4+.4*Math.sin(t*4);c.fillStyle='#ff9f43';c.fillRect(150,GY,240,18);c.globalAlpha=1;tag(c,'지표가 데워져요',300,GY+80,'#ffb067',22)}}
    if(st>=2){flow(420,GY-6,420,st>=3?(AY0+AY1)/2:60,t,IRC,12,true);tag(c,'적외선',500,GY-60,'#ffb3a1',22)}
    if(st>=3){for(var k=0;k<7;k++){c.globalAlpha=.35+.6*Math.abs(Math.sin(t*3+k));dot(c,380+k*20-60,(AY0+AY1)/2+Math.sin(k)*20,7,'#64d2ff');c.globalAlpha=1}tag(c,'온실 기체가 흡수',420,AY0-22,'#64d2ff',22)}
    if(st>=4){flow(700,AY0+10,700,60,t,IRC,10,true);flow(820,AY1-10,820,GY-6,t,'#ffb067',10,true);tag(c,'위(우주)로',780,110,'#ffb3a1',20);tag(c,'아래(지표)로',920,GY-70,'#ffd2a8',20)}
    if(st>=4){flow(520,GY-6,560,60,t,IRC,4,true);}
    if(st>=5){thermo(c,1040,GY-170,140,.75,'#ff453a');tag(c,'더 높은 온도에서 평형',900,GY+80,'#30d158',22);tag(c,'우주로: 흡수한 만큼',900,40,'#30d158',20)}
    label(c,'크기·두께 비율 아님',W-16,H-14,'rgba(255,255,255,.75)',18,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-concept',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 표지 모션: 햇빛을 받는 지구(옅은 대기)와 달 (숫자·화살표 없음). 지구 그림은 6차시 표지와 같은 것 */
var GLOBE=new Image();GLOBE.src='../../assets/img/earth-globe.png';
COVER=function(c,W,H,t){
  c.fillStyle='#02040a';c.fillRect(0,0,W,H);
  for(var i=0;i<80;i++){var a=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1),b=(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1);c.globalAlpha=.2+.6*Math.abs(Math.sin(t*1.2+i));dot(c,a*W,b*H*.75,1.4+((i*13)%3)/2,'#fff')}c.globalAlpha=1;
  var sg=c.createRadialGradient(W*.55,-200,40,W*.55,-200,900);sg.addColorStop(0,'rgba(255,230,140,.35)');sg.addColorStop(1,'rgba(255,230,140,0)');c.fillStyle=sg;c.fillRect(0,0,W,H);
  var r=210+6*Math.sin(t*.6);earth(c,1380,440,r,true);
  if(GLOBE.complete&&GLOBE.naturalWidth)c.drawImage(GLOBE,1380-r,440-r,2*r,2*r);
  moon(c,1740,250+10*Math.sin(t*.4),70);
  label(c,'?',1560,700,'#ffd60a',90,'center',900);
};

/* 정리 카드 */
END=[
  /* ① 거리는 비슷 · 대기 유무 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');earth(c,w*.3,h*.5,60,true);moon(c,w*.72,h*.5,40);
    label(c,'대기 ○',w*.3,h*.5+104,'#64d2ff',20,'center',800);label(c,'대기 ×',w*.72,h*.5+80,'#ff9f0a',20,'center',800);
    c.globalAlpha=.5+.5*Math.sin(t*3);arrow(c,w*.3-90,40,w*.3-50,h*.5-50,SUNC,5);arrow(c,w*.72-80,40,w*.72-40,h*.5-36,SUNC,5);c.globalAlpha=1},
  /* ② 대기가 흡수 → 위·아래로 다시 방출 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');c.fillStyle=AIR+'.3)';c.fillRect(16,h*.32,w-32,h*.22);c.fillStyle='#4f7a3a';c.fillRect(16,h*.78,w-32,h*.18);
    var p=(t*.6)%1;irWave(c,w*.3,h*.78,0,-1,h*.78-h*.43-10,IRC,4);irWave(c,w*.6,h*.43,0,-1,h*.43-30,IRC,4);irWave(c,w*.75,h*.5,0,1,h*.78-h*.5-6,'#ffb067',4);
    dot(c,w*.3,h*.78-(h*.78-h*.43)*p,6,IRC);label(c,'위로',w*.6,24,'#ffb3a1',18,'center',800);label(c,'아래로',w*.86,h*.7,'#ffd2a8',18,'center',800);label(c,'대기',30,h*.32+26,'#bfe3ff',18,'left',800)},
  /* ③ 흡수 70 = 방출 70 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var b=.5+.5*Math.sin(t*2);
    rr(c,w*.18,h*.3,w*.22,h*.5,10,'rgba(255,214,10,.85)');rr(c,w*.6,h*.3,w*.22,h*.5,10,'rgba(255,107,74,.85)');
    label(c,'흡수 70',w*.29,h*.25,SUNC,22,'center',800);label(c,'방출 70',w*.71,h*.25,'#ffb3a1',22,'center',800);
    c.globalAlpha=.6+.4*b;label(c,'=',w*.5,h*.6,'#30d158',48,'center',900);c.globalAlpha=1}
];
}catch(e){console.error(e)}
runScenes();
