/* 화학 반응 11차시 「열에너지가 출입하는 화학 반응 이용」 · 장면 그림과 실험 연결
   실험: react11-core.js 의 RX11.createPack (냉각 장치) · RX11.createLife (가스레인지 · 빵 반죽)
   과학 약속: 열 화살표(주황, 글자 「열」)는 늘 온도가 높은 쪽 → 낮은 쪽. 「냉기」는 이동하지 않는다. 열량은 쓰지 않는다.
   「흡열 반응은 계속 가열해야 한다」로 넓히지 않는다(제빵 소다에만). */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return;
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
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
}
bindLab('sc-lab1','#packCv','#packLog','#packRe',function(){return RX11.createPack()});
bindLab('sc-life','#lifeCv','#lifeLog','#lifeRe',function(){return RX11.createLife()});
}catch(e){console.error(e)}

try{
var HEAT='#ff9f43';
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
/* AI 일러스트 PNG (assets/img): 캠핑 텐트 · 음료 캔 · 질산 암모늄 병 · 물 주머니 */
var TENT_IMG=new Image();TENT_IMG.src='../../assets/img/tent.png';
var CAN_IMG=new Image();CAN_IMG.src='../../assets/img/drink-can.png';
var JAR_IMG=new Image();JAR_IMG.src='../../assets/img/ammonium-jar.png';
var WPOUCH_IMG=new Image();WPOUCH_IMG.src='../../assets/img/water-pouch.png';
/* 캔 */
function can(c,x,y,k,lab){
  if(CAN_IMG.complete&&CAN_IMG.naturalWidth){var h=150*k,w=h*CAN_IMG.naturalWidth/CAN_IMG.naturalHeight;c.drawImage(CAN_IMG,x-w/2,y-h/2,w,h);if(lab)label(c,lab,x,y+95*k,'#f5f5f7',20*k,'center',800);return}
  c.save();c.translate(x,y);c.scale(k,k);rr(c,-38,-70,76,140,14,'#c9d3de');rr(c,-38,-50,76,84,4,'#3d7fbf');label(c,lab||'음료',0,0,'#f5f5f7',20,'center',800);rr(c,-30,-80,60,14,6,'#aab6c2');c.restore()}
/* 텐트 */
function tent(c,x,y,k){
  if(TENT_IMG.complete&&TENT_IMG.naturalWidth){var w=350*k,h=w*TENT_IMG.naturalHeight/TENT_IMG.naturalWidth;c.drawImage(TENT_IMG,x-w/2,y-h,w,h);return}
  c.save();c.translate(x,y);c.scale(k,k);c.fillStyle='#d96c3f';c.beginPath();c.moveTo(-170,0);c.lineTo(0,-200);c.lineTo(170,0);c.closePath();c.fill();c.fillStyle='#7a3a22';c.beginPath();c.moveTo(-50,0);c.lineTo(0,-120);c.lineTo(50,0);c.closePath();c.fill();c.restore()}
/* 병(가루), 물 주머니 */
function jarP(c,x,y,lab){
  if(JAR_IMG.complete&&JAR_IMG.naturalWidth){var h=150,w=h*JAR_IMG.naturalWidth/JAR_IMG.naturalHeight;c.drawImage(JAR_IMG,x-w/2,y+64-h,w,h);if(lab)label(c,lab,x,y+92,'#f5f5f7',22,'center',800);return}
  rr(c,x-46,y-70,92,130,16,'rgba(220,232,244,.25)');rr(c,x-40,y-10,80,64,10,'#f1f1ea');rr(c,x-30,y-88,60,22,6,'#8a98a8');label(c,lab,x,y+92,'#f5f5f7',22,'center',800)}
function pouch(c,x,y,lab){
  if(WPOUCH_IMG.complete&&WPOUCH_IMG.naturalWidth){var w=126,h=w*WPOUCH_IMG.naturalHeight/WPOUCH_IMG.naturalWidth;c.drawImage(WPOUCH_IMG,x-w/2,y+10-h/2,w,h);if(lab)label(c,lab,x,y+80,'#f5f5f7',22,'center',800);return}
  rr(c,x-56,y-46,112,92,26,'rgba(127,190,255,.55)');c.strokeStyle='rgba(220,232,244,.8)';c.lineWidth=3;c.beginPath();c.moveTo(x-50,y-30);c.lineTo(x+50,y-30);c.stroke();label(c,lab,x,y+80,'#f5f5f7',22,'center',800)}
function thermo(c,x,y,h,u,lab){rr(c,x-10,y-h,20,h,10,'#e9edf2');dot(c,x,y+6,16,'#d0533e');rr(c,x-5,y-h*u,10,h*u,5,'#d0533e');if(lab)label(c,lab,x,y+46,'#c8d2dc',20,'center',700)}
function arm(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);rr(c,-170,-34,200,68,34,'#e2ad8c');c.fillStyle='#e8b796';c.beginPath();c.ellipse(40,0,42,36,0,0,6.283);c.fill();c.restore()}
function sun(c,x,y,t){for(var i=0;i<12;i++){var a=i/12*6.283+t*.2;c.strokeStyle='rgba(255,214,10,.55)';c.lineWidth=6;c.beginPath();c.moveTo(x+Math.cos(a)*70,y+Math.sin(a)*70);c.lineTo(x+Math.cos(a)*98,y+Math.sin(a)*98);c.stroke()}dot(c,x,y,56,'#ffd60a')}

/* 도입 · 한여름 캠핑장, 미지근한 음료, 가방 속 가루와 물 (온도 숫자·열 화살표 없음) */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1180,H=760,c=hiDPI(cv,W,H),rf=0,t0=0;
  function draw(t){
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2f7fc4');g.addColorStop(.62,'#9fd0f0');g.addColorStop(.62,'#5b8a3a');g.addColorStop(1,'#3f6a28');c.fillStyle=g;c.fillRect(0,0,W,H);
    sun(c,1020,130,t);tent(c,260,470,1.25);
    /* 아지랑이 */
    for(var i=0;i<4;i++){c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=4;c.beginPath();for(var x=0;x<240;x+=10){var yy=560+i*16+Math.sin(x*.06+t*3+i)*6;if(x)c.lineTo(120+x,yy);else c.moveTo(120+x,yy)}c.stroke()}
    rr(c,560,470,560,200,22,'rgba(0,0,0,.25)');
    can(c,650,560,1,'음료');jarP(c,820,570,'질산 암모늄');pouch(c,990,570,'물');
    label(c,'얼음 없음',840,440,'#f5f5f7',26,'center',800);
    label(c,'?',650,450,'#ffd60a',64,'center',900);
    label(c,'그림 속 물건의 크기는 실제 비율과 달라요',W-24,746,'rgba(255,255,255,.8)',20,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 정리 · 냉각 장치 세 장면: 가루만 → 녹을 때 → 팔을 댔을 때 */
(function(){
  var cv=$('#packSumCv');if(!cv)return;var W=1640,H=330,c=cv.getContext('2d'),d=rxD(cv);cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);var rf=0,t0=0;
  function bag(x,y,dark){rr(c,x-110,y-80,220,170,22,dark?'rgba(127,190,255,.45)':'rgba(220,232,244,.25)');c.strokeStyle='rgba(220,232,244,.8)';c.lineWidth=3;c.beginPath();c.moveTo(x-100,y-60);c.lineTo(x+100,y-60);c.stroke()}
  function grains(x,y,n,t,drop){for(var i=0;i<n;i++){var a=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1),b=(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1);dot(c,x-80+a*160,y+40+b*36+(drop?Math.sin(t*3+i)*2:0),5,'#f1f1ea')}}
  function draw(t){
    c.clearRect(0,0,W,H);
    for(var p=0;p<3;p++){rr(c,p*550,0,530,H,16,p===0?'#0c1824':p===1?'#0f1e2e':'#122336')}
    /* ① 가루만 */
    label(c,'① 가루만 넣었을 때',265,40,'#f5f5f7',26,'center',800);bag(220,170,false);grains(220,170,22,t,false);thermo(c,430,250,170,.55,'처음 그대로');
    /* ② 물이 나와 녹을 때 */
    var u=sm((t%6)/4);label(c,'② 물에 녹을 때',815,40,'#f5f5f7',26,'center',800);bag(770,170,true);grains(770,170,Math.round(22*(1-u)),t,true);
    for(var k=0;k<4;k++){var y=110+k*40;c.globalAlpha=.5+.5*Math.sin(t*3+k);arrow(c,600,y,650,y,HEAT,5);c.globalAlpha=1}
    label(c,'열',598,92,HEAT,24,'center',900);thermo(c,980,250,170,.55-.4*u,'내려감');
    /* ③ 팔을 댔을 때 */
    label(c,'③ 팔을 댔을 때',1365,40,'#f5f5f7',26,'center',800);bag(1500,170,true);arm(c,1270,170,.7);
    for(k=0;k<3;k++){var yy=145+k*25;c.globalAlpha=.5+.5*Math.sin(t*3+k);arrow(c,1334,yy,1386,yy,HEAT,5);c.globalAlpha=1}
    label(c,'열: 팔 → 지퍼 백',1365,300,HEAT,24,'center',900);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-pack-sum',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 표지 모션: 한여름 캠핑장, 미지근한 캔 (열 화살표·답 단서 없음) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1e5f99');g.addColorStop(.7,'#86c3ea');g.addColorStop(.7,'#4c7a30');g.addColorStop(1,'#33571f');c.fillStyle=g;c.fillRect(0,0,W,H);
  sun(c,1700,170,t);tent(c,1240,760,1.6);
  for(var i=0;i<4;i++){c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=5;c.beginPath();for(var x=0;x<100;x+=10){var yy=820+i*16+Math.sin(x*.05+t*3+i)*7;if(x)c.lineTo(1600+x,yy);else c.moveTo(1600+x,yy)}c.stroke()}
  can(c,1770,880,1.4);
  label(c,'?',1770,720,'#ffd60a',90,'center',900);
};

/* 정리 카드 */
END=[
  /* ① 발열 이용: 열이 물질 → 손 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var cx=w/2,cy=150;rr(c,cx-60,cy-70,120,140,18,'#f1ece2');label(c,'손난로',cx,cy+8,'#2a2a2a',22,'center',800);
    for(var k=0;k<6;k++){var a=k/6*6.283,ax=Math.cos(a),ay=Math.sin(a)*.75;c.globalAlpha=.5+.5*Math.sin(t*3+k);arrow(c,cx+ax*80,cy+ay*80,cx+ax*130,cy+ay*130,HEAT,5);c.globalAlpha=1}
    label(c,'열 방출 → 따뜻하게',w/2,284,HEAT,22,'center',900)},
  /* ② 흡수 이용: 열이 팔 → 냉각 팩 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');arm(c,170,150,.8);rr(c,250,90,170,120,22,'rgba(127,190,255,.55)');label(c,'냉각 팩',335,156,'#f5f5f7',22,'center',800);
    for(var k=0;k<3;k++){var y=118+k*32;c.globalAlpha=.5+.5*Math.sin(t*3+k);arrow(c,196,y,244,y,HEAT,5);c.globalAlpha=1}
    label(c,'열: 팔 → 냉각 팩',w/2,284,HEAT,22,'center',900)},
  /* ③ 제빵 소다: 열을 받는 동안 기포 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var on=Math.floor(t/3)%2===0,cx=w/2;c.fillStyle='#e7c48f';c.beginPath();c.ellipse(cx,140,130,on?62:54,0,0,6.283);c.fill();
    if(on){for(var i=0;i<10;i++){var v=(t*.6+i/10)%1;c.globalAlpha=1-v;dot(c,cx-100+i*22,150-v*60,6,'#fff6e0');c.globalAlpha=1}
      for(var k=0;k<4;k++)arrow(c,cx-90+k*60,250,cx-90+k*60,206,HEAT,5)}
    label(c,on?'가열 중: 기포가 생겨요':'가열을 멈추면 기포도 멈춰요',w/2,284,on?HEAT:'#c8d2dc',22,'center',900)}
];
}catch(e){console.error(e)}
runScenes();
