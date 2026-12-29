/* 수권과 해수의 순환 2차시 「수자원과 지하수」 · 장면 그림과 실험 연결
   실험: oc2-core.js 의 OC2.createUses(물 쓰임 지도) · createFresh(바로 쓸 수 있는 담수 100칸) · createWell(마을 우물 단면) · createSpill(오염 물질)
   과학 약속: 수자원 = 사람이 살아가는 데 활용할 수 있는 물, 해수도 수자원(냉각수·담수화). 바로 쓸 수 있는 담수 중 지하수 98.7 %, 하천·호수 1.3 %.
   지하수는 빗물이 스며들어 채워지지만 채워지는 만큼보다 많이 쓰거나 오염되면 회복이 어렵다. 빗물은 바로 마시면 안 된다(먼지·대기 오염 물질).
   지하수는 흙 알갱이 사이 틈의 물(동굴 속 강 아님). 지반 침하는 천천히 내려앉는 모습만(과장), 싱크홀은 그리지 않음. 결과는 조작한 뒤에만.
   표지: 비 오는 마을을 잘라 본 모습 · 빗물이 스며드는 모습만, 지하수면 변화·화살표·답 없음.
   이 차시에서 다루지 않음: 대수층·자분정 용어, 물 부족 지수·1인당 수자원량 숫자, 물 발자국·가상수 숫자, 담수화 원리, 해양 에너지 상세, 수온·염분·해류.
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
bindLab('sc-uses','#usesCv','#usesLog','#usesRe',function(){return OC2.createUses()});
bindLab('sc-fresh','#freshCv','#freshLog','#freshRe',function(){return OC2.createFresh()});
bindLab('sc-well','#wellCv','#wellLog','#wellRe',function(){return OC2.createWell()});
bindLab('sc-spill','#spillCv','#spillLog','#spillRe',function(){return OC2.createSpill()});
}catch(e){console.error(e)}

try{
var TAU2=6.2832;
/* AI 일러스트 PNG (assets/img): 마을 집 */
var VILH_IMG=new Image();VILH_IMG.src='../../assets/img/village-house.png';
/* ---------- 표지 · 비 오는 마을을 잘라 본 모습 (빗물이 땅으로 스며듦 · 답·화살표 없음) ---------- */
COVER=function(c,W,H,t){
  var sk=c.createLinearGradient(0,0,0,560);sk.addColorStop(0,'#141c28');sk.addColorStop(1,'#43566c');c.fillStyle=sk;c.fillRect(0,0,W,H);
  /* 구름 */
  for(var k=0;k<7;k++){var x=180+k*270+Math.sin(t*.15+k)*20,y=70+(k%2)*30;c.fillStyle='rgba(120,135,155,.9)';c.beginPath();c.ellipse(x,y,150,44,0,0,TAU2);c.ellipse(x-90,y+18,90,34,0,0,TAU2);c.ellipse(x+90,y+18,100,34,0,0,TAU2);c.fill()}
  /* 비 */
  c.strokeStyle='rgba(190,220,255,.55)';c.lineWidth=2;for(var i=0;i<150;i++){var rx=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*W,ry=110+((t*420+(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*460)%460);c.beginPath();c.moveTo(rx,ry);c.lineTo(rx-5,ry+18);c.stroke()}
  var GY=560;
  /* 땅 단면 */
  c.fillStyle='#8f6a40';c.fillRect(0,GY,W,H-GY);
  for(var g=0;g<520;g++){var gx=((Math.abs(Math.sin(g*12.9898+4.1)*43758.5453)%1))*W,gy=GY+16+((Math.abs(Math.sin(g*78.233+1.3)*24634.6345)%1))*(H-GY-20);var gr=c.createRadialGradient(gx-2,gy-2,1,gx,gy,7);gr.addColorStop(0,'#e2c08c');gr.addColorStop(1,'#9c7444');c.fillStyle=gr;c.beginPath();c.arc(gx,gy,5+(g%3),0,TAU2);c.fill()}
  /* 아래쪽은 흙 틈이 물로 참 */
  c.fillStyle='rgba(50,120,215,.42)';c.fillRect(0,820,W,H-820);
  c.strokeStyle='rgba(140,210,255,.8)';c.lineWidth=3;c.setLineDash([14,10]);c.beginPath();c.moveTo(0,820);c.lineTo(W,820);c.stroke();c.setLineDash([]);
  /* 풀 */
  c.fillStyle='#5f9e48';c.fillRect(0,GY-8,W,14);c.strokeStyle='#7fc35f';c.lineWidth=3;for(var q=0;q<W;q+=10){c.beginPath();c.moveTo(q,GY-6);c.lineTo(q-3,GY-18-(q%30)/6);c.stroke()}
  /* 마을 집 (오른쪽) */
  function house(x,s){c.save();c.translate(x,GY-8);c.scale(s,s);c.fillStyle='#e9dcc6';c.fillRect(-60,-80,120,80);c.fillStyle='#b04a38';c.beginPath();c.moveTo(-76,-78);c.lineTo(0,-140);c.lineTo(76,-78);c.closePath();c.fill();
    c.fillStyle='#ffd77a';c.fillRect(-42,-62,30,26);c.fillRect(14,-62,30,26);c.fillStyle='#6b4a2e';c.fillRect(-12,-36,24,36);c.restore()}
  house(1180,1.1);house(1420,1.25);house(1660,1);
  /* 빗물이 흙 틈으로 스며드는 모습 (천천히 아래로) */
  for(var p=0;p<90;p++){var px=((Math.abs(Math.sin(p*12.9898+4.1)*43758.5453)%1)*W),u=((((Math.abs(Math.sin(p*78.233+1.3)*24634.6345)%1)+t*.05)%1)),py=GY+10+u*250;c.globalAlpha=Math.min(1,(1-u)*2);c.fillStyle='#9fd8ff';c.beginPath();c.arc(px+Math.sin(u*12+p)*6,py,4,0,TAU2);c.fill()}c.globalAlpha=1;
  label(c,'잘라 본 모습 · 흙 알갱이 크기는 과장',W-30,596,'rgba(255,255,255,.85)',22,'right',600);
};

/* ---------- 도입 · 틀어 둔 수돗물 ---------- */
(function(){
  var cv=$('#tapCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();
    c.fillStyle='#1a2330';c.fillRect(0,0,W,H);c.fillStyle='#d9dee5';c.fillRect(0,0,W,470);c.fillStyle='#c4cad3';for(var i=0;i<W;i+=70)c.fillRect(i,0,2,470);
    c.save();c.translate(0,150);
    /* 세면대 */
    c.fillStyle='#eef2f6';rr(c,180,330,520,110,30);c.fill();c.fillStyle='#b7c3cf';c.beginPath();c.ellipse(440,350,200,40,0,0,TAU2);c.fill();c.fillStyle='#6b7a89';c.beginPath();c.ellipse(440,358,18,7,0,0,TAU2);c.fill();
    c.fillStyle='#cfd6de';c.fillRect(420,440,40,240);
    /* 수도꼭지 */
    c.fillStyle='#9aa7b4';rr(c,404,200,72,40,10);c.fill();c.fillRect(456,220,70,22);c.fillStyle='#7d8b99';rr(c,506,236,24,30,6);c.fill();c.fillStyle='#c0392b';rr(c,416,182,48,18,6);c.fill();
    /* 흐르는 물 (계속 틀어 둠) */
    var g=c.createLinearGradient(512,266,530,266);g.addColorStop(0,'rgba(150,210,255,.6)');g.addColorStop(.5,'rgba(220,240,255,.95)');g.addColorStop(1,'rgba(150,210,255,.6)');c.fillStyle=g;c.fillRect(510,266,20,80);
    for(var k=0;k<8;k++){var u=(t*2+k/8)%1;c.fillStyle='rgba(230,245,255,.8)';c.fillRect(512,266+u*80,16,6)}
    c.fillStyle='rgba(150,210,255,.5)';c.beginPath();c.ellipse(520,350,40+Math.sin(t*6)*4,8,0,0,TAU2);c.fill();
    /* 칫솔과 컵 */
    c.fillStyle='rgba(160,210,255,.35)';c.beginPath();c.moveTo(600,300);c.lineTo(660,300);c.lineTo(652,380);c.lineTo(608,380);c.closePath();c.fill();c.strokeStyle='#eaf4ff';c.lineWidth=3;c.stroke();
    c.save();c.translate(260,300);c.rotate(-.5);c.fillStyle='#3aa0ff';rr(c,-6,-70,12,110,5);c.fill();c.fillStyle='#fff';c.fillRect(-7,-86,14,18);c.restore();
    c.restore();
    if(st>=2){/* 1만 방울 가운데 1방울 */
      c.fillStyle='rgba(0,0,0,.55)';rr(c,740,40,350,330,16);c.fill();c.fillStyle='#2f6fd0';c.fillRect(780,90,250,250);c.fillStyle='#e6f3ff';c.fillRect(780,90,250,4.4);c.fillStyle='#b07a3f';c.fillRect(780,94,250,1.9);
      c.fillStyle='#2fd0c0';c.fillRect(1026,336,4,4);c.strokeStyle='#ffd60a';c.lineWidth=3;c.beginPath();c.arc(1028,338,14+Math.sin(t*4)*2,0,TAU2);c.stroke();
      label(c,'지구의 물 1만 방울',905,74,'#fff',22,'center',800);label(c,'하천·호수 1방울',920,364,'#9ff5ea',20,'center',800)}
    label(c,'세면대 앞 · 물을 틀어 둔 채 양치하는 모습',20,H-20,'rgba(255,255,255,.6)',20,'left',700);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-tap',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* ---------- 개념 · 수자원 (마을 그림에 용도 이름표) ---------- */
(function(){
  var cv=$('#resCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();
    var dim=st===2?['plant','desal','bottle']:st===3?['factory','home','farm','bottle']:[];
    OC2.village(c,W,H,t,{labels:st>=1,dim:dim});
    if(st===2){tag(c,'공업 용수',510,382,'#ffd60a',20);tag(c,'생활 용수',690,382,'#ffd60a',20);tag(c,'농업 용수',870,382,'#ffd60a',20)}
    if(st===3){/* 바다에서 발전소·담수화 시설로 들어가는 바닷물 (물이 가는 방향) */
      arrow(c,40,330,100,296,'#9fd3ff',6);arrow(c,50,450,280,346,'#9fd3ff',6);
      tag(c,'냉각수',150,376,'#9fd3ff',20);tag(c,'짠맛 없애기',330,376,'#9fd3ff',20)}
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-res',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* ---------- 개념 · 지속가능하게 쓰기 (빗물 저금통과 돋보기) ---------- */
(function(){
  var cv=$('#keepCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();
    var sk=c.createLinearGradient(0,0,0,420);sk.addColorStop(0,'#3a4d63');sk.addColorStop(1,'#93aabf');c.fillStyle=sk;c.fillRect(0,0,W,H);
    c.strokeStyle='rgba(200,225,255,.6)';c.lineWidth=2;for(var i=0;i<70;i++){var rx=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*W,ry=((t*300+(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*420)%420);c.beginPath();c.moveTo(rx,ry);c.lineTo(rx-4,ry+14);c.stroke()}
    c.fillStyle='#6fa553';c.fillRect(0,520,W,H-520);
    /* 집 + 홈통 + 빗물 저금통 */
    if(VILH_IMG.complete&&VILH_IMG.naturalWidth){var hh2=300,hw2=hh2*VILH_IMG.naturalWidth/VILH_IMG.naturalHeight;c.drawImage(VILH_IMG,282-hw2/2,220,hw2,hh2)}
    else{c.fillStyle='#e9dcc6';c.fillRect(120,300,300,220);c.fillStyle='#b04a38';c.beginPath();c.moveTo(90,304);c.lineTo(270,170);c.lineTo(450,304);c.closePath();c.fill();
    c.fillStyle='#ffd77a';c.fillRect(160,350,70,60);c.fillRect(310,350,70,60);c.fillStyle='#6b4a2e';c.fillRect(240,430,50,90);}
    c.strokeStyle='#8c97a3';c.lineWidth=12;c.beginPath();c.moveTo(490,300);c.lineTo(510,300);c.lineTo(510,430);c.stroke();
    c.fillStyle='#2f7f62';rr(c,468,430,110,110,14);c.fill();c.fillStyle='rgba(120,190,255,.7)';var lvl=30+20*Math.sin(t*.3);c.fillRect(476,532-lvl,94,lvl);c.fillStyle='#d3e6dd';c.fillRect(468,430,110,10);
    label(c,'빗물 저금통',523,575,'#fff',22,'center',800);
    /* 화단에 물 주기 */
    if(st>=1){c.fillStyle='#4f7f3a';for(var f=0;f<6;f++){c.beginPath();c.arc(640+f*34,540,16,0,TAU2);c.fill()}c.fillStyle='#ff8ab0';for(var f2=0;f2<6;f2++){c.beginPath();c.arc(640+f2*34,526,7,0,TAU2);c.fill()}
      c.strokeStyle='#ffd60a';c.lineWidth=5;c.beginPath();c.moveTo(550,500);c.quadraticCurveTo(600,470,640,510);c.stroke();label(c,'화단·청소에 써요',740,600,'#ffd60a',22,'center',800)}
    /* 돋보기: 빗물 속 먼지 */
    if(st>=2){var zx=880,zy=250,zr=150;c.save();c.beginPath();c.arc(zx,zy,zr,0,TAU2);c.clip();c.fillStyle='#5f9be0';c.fillRect(zx-zr,zy-zr,zr*2,zr*2);
      for(var d=0;d<40;d++){var dx=zx-zr+((((Math.abs(Math.sin(d*12.9898+4.1)*43758.5453)%1)*(zr*2)+t*12)%(zr*2))),dy=zy-zr+(((Math.abs(Math.sin(d*78.233+1.3)*24634.6345)%1)*(zr*2)));c.fillStyle=d%3?'#5b4a3a':'#2b2b2b';c.beginPath();c.arc(dx,dy,3+(d%3),0,TAU2);c.fill()}
      c.restore();c.strokeStyle='#ffd60a';c.lineWidth=8;c.beginPath();c.arc(zx,zy,zr,0,TAU2);c.stroke();c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(zx-zr*.72,zy+zr*.72);c.lineTo(zx-zr*1.05,zy+zr*1.05);c.stroke();c.lineCap='butt';
      tag(c,'빗물 속 먼지·대기 오염 물질 (크게 그림)',zx,zy+zr+40,'#ffd60a',19)}
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-keep',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* ---------- 정리 카드 모션 ---------- */
END=[
  function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);
    OC2.building(c,'home',100,150,t,.9);OC2.building(c,'farm',250,150,t,.9);OC2.building(c,'factory',400,150,t,.9);
    label(c,'생활',100,215,'#fff',20,'center',800);label(c,'농업',250,215,'#fff',20,'center',800);label(c,'공업',400,215,'#fff',20,'center',800);
    OC2.icon(c,'sea',110,262,.45,t);arrow(c,150,262,330,262,'#9fd3ff',4);OC2.building(c,'plant',400,272,t,.5);label(c,'해수도 수자원',250,250,'#9fd3ff',18,'center',800)},
  function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);var u=Math.min(1,t/1.5),X=30,Y=110,BW=436,BH=80;
    c.fillStyle='rgba(255,255,255,.1)';rr(c,X,Y,BW,BH,12);c.fill();c.fillStyle='#9a6a35';c.fillRect(X,Y,BW*.987*u,BH);c.fillStyle='#2fd0c0';c.fillRect(X+BW*.987,Y,BW*.013*u+1,BH);
    label(c,'지하수 약 98.7 %',X+BW*.45,Y+50,'#fff',26,'center',900);label(c,'하천·호수 약 1.3 %',X+BW,Y+BH+40,'#9ff5ea',22,'right',800);arrow(c,X+BW-60,Y+BH+16,X+BW-6,Y+BH+2,'#9ff5ea',3);
    label(c,'바로 쓸 수 있는 담수',X,Y-18,'rgba(255,255,255,.75)',20,'left',800)},
  function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);c.fillStyle='#c69a62';c.fillRect(0,120,w,h-120);c.fillStyle='rgba(50,120,215,.5)';c.fillRect(0,200,w,h-200);
    c.strokeStyle='#9fe0ff';c.lineWidth=3;c.setLineDash([10,7]);c.beginPath();c.moveTo(0,200);c.lineTo(w,200);c.stroke();c.setLineDash([]);
    for(var i=0;i<6;i++){var u=(t*.4+i/6)%1;dot(c,60+i*24,120+u*78,4,'#9fd8ff')}label(c,'스며드는 빗물',110,100,'#9fd8ff',18,'center',800);
    c.fillStyle='#9aa7b4';c.fillRect(360,40,14,190);for(var j=0;j<4;j++){var v=(t*.5+j/4)%1;dot(c,367,220-v*170,4,'#ffd60a')}label(c,'퍼 올리는 물',367,30,'#ffd60a',18,'center',800);
    label(c,'채워지는 만큼만 쓰면 지하수면이 지켜져요',w/2,268,'#fff',19,'center',800)}
];
}catch(e){console.error(e)}

/* 표지 배경 그림(COVER)·정리 카드 그림(END) 돌리기 (oc-common.js runScenes) */
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(1,function(c,w,h,t){var k=EndFx.k(t,2,2);if(k===0){EndFx.box(c,0.061*w,0.366*h,0.869*w,0.272*h,t)}if(k===1){EndFx.ring(c,0.935*w,0.502*h,0.034*w,t)}});
