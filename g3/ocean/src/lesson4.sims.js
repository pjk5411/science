/* 수권과 해수의 순환 4차시 「해수의 연직 수온 분포 실험」 · 장면 그림과 실험 연결
   실험: oc4-core.js 의 OC4.createTank(수조 두 개: 등만 / 등 + 선풍기) · createSeason(동해의 계절별 연직 수온 분포)
   과학 약속: 적외선등 = 태양 복사 에너지(수면을 데움), 선풍기 = 바람(물을 섞음, 식히는 것이 핵심이 아님), 수조의 물 = 해수.
   등만 켜면 수면이 가장 따뜻하고 깊을수록 낮음 → 바람을 더하면 수면 근처에 수온이 거의 같은 구간(혼합층).
   여름: 표층 수온 높고 혼합층 얇음 · 겨울: 바람이 세서 혼합층 두꺼움 · 심해층: 계절과 관계없이 낮고 거의 일정.
   모형의 한계: 수조는 얕아서 등의 에너지가 바닥 가까이까지 닿을 수 있지만, 실제 바다는 수천 m라 깊은 곳까지 닿지 않음.
   표지·도입에는 수온 숫자·그래프·섞이는 흐름·층 이름을 그리지 않는다. 수온은 예시값.
   이 차시에서 다루지 않음: 염분(5차시), 해류(7차시), 밀도 계산, 전향력.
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
bindLab('sc-tank','#tankCv','#tankLog','#tankRe',function(){return OC4.createTank()});
bindLab('sc-season','#seasonCv','#seasonLog','#seasonRe',function(){return OC4.createSeason()});
}catch(e){console.error(e)}

try{
var TAU4=6.2832;
/* 실험대 위 수조 (유리 + 물, 물결) */
function tankPic(c,x,y,w,h,t,ww){c.fillStyle='rgba(60,140,220,.55)';c.fillRect(x,y+h*.08,w,h*.92);
  c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=3;c.beginPath();for(var k=0;k<=w;k+=8){var yy=y+h*.08+Math.sin(k*.05+t*(1.5+4*(ww||0)))*(2+5*(ww||0));if(k)c.lineTo(x+k,yy);else c.moveTo(x+k,yy)}c.stroke();
  c.strokeStyle='rgba(220,235,255,.9)';c.lineWidth=5;c.beginPath();c.moveTo(x,y-10);c.lineTo(x,y+h);c.lineTo(x+w,y+h);c.lineTo(x+w,y-10);c.stroke()}
/* ---------- 표지 · 적외선등과 선풍기가 놓인 수조 (숫자·화살표·층 없음) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1626');g.addColorStop(1,'#04070d');c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 실험대 */
  c.fillStyle='#3b2f26';c.fillRect(900,690,1000,26);c.fillStyle='#2a211b';c.fillRect(920,716,24,200);c.fillRect(1856,716,24,200);
  /* 수조 · 등 · 선풍기 (실제 크기 관계는 모형) */
  tankPic(c,1060,360,560,330,t,.35);
  OC4.lamp(c,1340,230,true,t);c.strokeStyle='#8e8e93';c.lineWidth=6;c.beginPath();c.moveTo(1340,160);c.lineTo(1340,110);c.lineTo(1760,110);c.lineTo(1760,690);c.stroke();
  c.save();c.translate(1720,300);c.scale(1.5,1.5);OC4.fan(c,0,0,.4,t,false);c.restore();
  /* 바다 쪽 실루엣 (멀리 파도) */
  c.strokeStyle='rgba(120,180,240,.25)';c.lineWidth=3;for(var j=0;j<4;j++){c.beginPath();for(var x=0;x<=900;x+=12){var yy=840+j*40+Math.sin(x*.012+t*.8+j)*10;if(x)c.lineTo(x,yy);else c.moveTo(x,yy)}c.stroke()}
  label(c,'수조 실험 · 크기는 모형',W-30,1040,'rgba(255,255,255,.45)',20,'right',600);
};
/* ---------- 도입 · 바다를 수조로 옮겨 오기 ---------- */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    /* 왼쪽: 바다 */
    var sk=c.createLinearGradient(0,0,0,250);sk.addColorStop(0,'#3e6c98');sk.addColorStop(1,'#9cc4e6');c.fillStyle=sk;rr(c,30,30,480,640,16);c.save();c.clip();c.fillRect(30,30,480,220);
    var sg=c.createLinearGradient(0,250,0,670);sg.addColorStop(0,'#2f86d8');sg.addColorStop(1,'#08203f');c.fillStyle=sg;c.fillRect(30,250,480,420);
    c.fillStyle='#ffd34d';c.beginPath();c.arc(140,100,40,0,TAU4);c.fill();
    c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=3;c.beginPath();for(var x=30;x<=510;x+=8){var yy=250+Math.sin(x*.05+t*2)*5;if(x>30)c.lineTo(x,yy);else c.moveTo(x,yy)}c.stroke();
    if(st>=2){for(var k=0;k<3;k++){var u=(t*.5+k/3)%1;c.globalAlpha=1-u;arrow(c,470-u*280,200+k*12,420-u*280,203+k*12,'#fff',4)}c.globalAlpha=1}
    c.restore();
    label(c,'바다',270,710,'#fff',26,'center',800);
    /* 오른쪽: 수조 */
    tankPic(c,640,330,400,320,t,st>=2?.4:0);
    OC4.lamp(c,840,200,st>=1,t);
    if(st>=2){c.save();c.translate(1060,290);OC4.fan(c,0,0,.5,t,false);c.restore()}
    label(c,'수조 실험',840,710,'#fff',26,'center',800);
    /* 짝 짓기 */
    if(st>=1){arrow(c,200,140,760,190,'rgba(255,214,10,.9)',4);tag(c,'태양 복사 에너지 → 적외선등',480,130,'#ffd60a',21)}
    if(st>=2){arrow(c,440,230,980,270,'rgba(255,255,255,.85)',4);tag(c,'바다 위의 바람 → 선풍기',700,300,'#fff',21)}
    if(st>=3){arrow(c,400,470,700,500,'rgba(100,210,255,.9)',4);tag(c,'해수 → 수조의 물',540,540,'#64d2ff',21)}
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();
/* ---------- 개념 · 바람은 식힐까, 섞을까 ---------- */
(function(){
  var cv=$('#mixCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    OC4.pair(c,60,40,1000,600,t,st);
    label(c,'A · 등만',60+210,738,'#fff',24,'center',800);label(c,'B · 등 + 바람',60+420+160+210,738,'#fff',24,'center',800);
    if(st>=1)tag(c,'위가 가장 따뜻',270,140,'#ffb07c',20);
    if(st>=2){tag(c,'위아래 물이 섞임',850,140,'#fff',20);tag(c,'수온이 거의 같은 층',850,250,'#ffd60a',20)}
    if(st>=3)tag(c,'받은 열(합계)은 거의 같아요',560,684,'#ff9f6b',20);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-mixc',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();
/* ---------- 정리 카드 모션 ---------- */
END=[
  function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);var T=OC4.tank(0);
    for(var i=0;i<5;i++){var y=40+i*51;c.fillStyle=OC4.tcol(T[i]);c.fillRect(150,y,200,46);label(c,[1,4,7,10,13][i]+' cm',140,y+31,'#c8d2dc',17,'right',800);label(c,T[i].toFixed(1)+' °C',250,y+31,'#0d1520',18,'center',900)}
    OC4.lamp(c,250,8,true,t)},
  function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);OC4.pair(c,20,6,w-40,h-30,t,3)},
  function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);var X=96,Y=30,GW=370,GH=230;c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.strokeRect(X,Y,GW,GH);
    var u=Math.min(1,t/1.6);[['sum','#ff9f6b'],['win','#9fd3ff']].forEach(function(q){var o=OC4.OBS[q[0]];c.strokeStyle=q[1];c.lineWidth=4;c.setLineDash(q[0]==='win'?[10,6]:[]);c.beginPath();for(var k=0;k<=60*u;k++){var d=k/60*500,x=X+OC4.sea(o.s,o.w,d)/30*GW,y=Y+d/500*GH;if(k)c.lineTo(x,y);else c.moveTo(x,y)}c.stroke();c.setLineDash([])});
    label(c,'여름',X+OC4.sea(.93,.07,0)/30*GW-24,Y+30,'#ff9f6b',17,'right',800);label(c,'겨울(점선)',X+OC4.sea(.49,.8,0)/30*GW+10,Y+150,'#9fd3ff',17,'left',800);
    label(c,'수온 →',X+GW,Y-8,'#c8d2dc',16,'right',800);label(c,'깊이 ↓',X-6,Y+GH,'#c8d2dc',16,'right',800)}
];
}catch(e){console.error(e)}

/* 표지 배경 그림(COVER)·정리 카드 그림(END) 돌리기 (oc-common.js runScenes) */
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(0,function(c,w,h,t){var k=EndFx.k(t,5,0.9);if(k===0){EndFx.box(c,0.302*w,0.136*h,0.405*w,0.157*h,t,'#ffffff')}if(k===1){EndFx.box(c,0.302*w,0.303*h,0.405*w,0.157*h,t,'#ffffff')}if(k===2){EndFx.box(c,0.302*w,0.474*h,0.405*w,0.157*h,t,'#ffffff')}if(k===3){EndFx.box(c,0.302*w,0.645*h,0.405*w,0.157*h,t,'#ffffff')}if(k===4){EndFx.box(c,0.302*w,0.815*h,0.405*w,0.157*h,t,'#ffffff')}});
EndFx.add(2,function(c,w,h,t){EndFx.flow(c,[[0.819*w,0.105*h],[0.819*w,0.129*h],[0.549*w,0.171*h],[0.369*w,0.223*h],[0.266*w,0.293*h],[0.228*w,0.380*h],[0.219*w,0.519*h],[0.217*w,0.864*h]],t,3,'#ffd0a0');EndFx.flow(c,[[0.517*w,0.105*h],[0.517*w,0.275*h],[0.384*w,0.328*h],[0.287*w,0.380*h],[0.238*w,0.467*h],[0.222*w,0.606*h],[0.219*w,0.864*h]],t,3,'#cfe8ff')});
