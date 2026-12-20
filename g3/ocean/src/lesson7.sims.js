/* 수권과 해수의 순환 7차시 「해류가 생기는 까닭과 북태평양 아열대 순환」 · 장면 그림과 실험 연결
   실험: oc7-core.js 의 OC7.createFan(수조와 선풍기) · createGyre(북태평양에 바람 불기) · createWarm(해류 따라 수온 재기 · 난류와 한류)
   과학 약속: 해류는 대기 대순환으로 오랫동안 계속 부는 바람(무역풍·편서풍)이 해수 표면을 밀어 생김. 해안선이 해류의 길을 바꿈.
   북태평양 아열대 순환 = 북적도 해류 → 쿠로시오 해류 → 북태평양 해류 → 캘리포니아 해류 → 다시 북적도 해류(시계 방향, 이어진 순환).
   난류(쿠로시오: 저위도 → 고위도, 따뜻함)·한류(캘리포니아: 고위도 → 저위도, 차가움)는 색과 함께 글자·선 무늬(실선/긴 점선)로 구분.
   실제 해류가 바람 방향과 다르게 휘는 까닭(지구 자전)은 한 줄만, 계산하지 않음. 표지·도입에는 해류 화살표·이름을 그리지 않음.
   해안선은 Natural Earth 1:110m(퍼블릭 도메인) 실제 모양.
   이 차시에서 다루지 않음: 해류의 역할(열 운반·기후)·우리나라 주변 해류·바다 쓰레기(8차시), 심층 순환, 전향력.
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
bindLab('sc-fan','#fanCv','#fanLog','#fanRe',function(){return OC7.createFan()});
bindLab('sc-gyre','#gyreCv','#gyreLog','#gyreRe',function(){return OC7.createGyre()});
bindLab('sc-warm','#warmCv','#warmLog','#warmRe',function(){return OC7.createWarm()});
}catch(e){console.error(e)}

try{
var TAU7=6.2832;
/* 유리병 (코르크 · 쪽지) */
function bottle7(c,x,y,s,t,ang){c.save();c.translate(x,y);c.rotate((ang||0)+Math.sin(t*1.7)*.12);c.scale(s,s);
  c.fillStyle='rgba(170,230,210,.55)';c.strokeStyle='rgba(230,255,245,.9)';c.lineWidth=2;
  c.beginPath();c.moveTo(-34,-12);c.quadraticCurveTo(-40,0,-34,12);c.lineTo(10,12);c.quadraticCurveTo(18,12,22,5);c.lineTo(34,4);c.lineTo(34,-4);c.lineTo(22,-5);c.quadraticCurveTo(18,-12,10,-12);c.closePath();c.fill();c.stroke();
  c.fillStyle='#b07a45';c.fillRect(33,-4.5,8,9);
  c.fillStyle='#f3e9cf';c.save();c.rotate(-.08);c.fillRect(-26,-6,30,12);c.restore();c.strokeStyle='rgba(120,90,60,.6)';c.lineWidth=1;for(var i=0;i<3;i++){c.beginPath();c.moveTo(-23,-3+i*3);c.lineTo(0,-3+i*3);c.stroke()}
  c.fillStyle='rgba(255,255,255,.6)';c.fillRect(-28,-10,26,3);c.restore()}
function sea7(c,x,y,w,h,t,n){var g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#174f86');g.addColorStop(1,'#1d6aa8');c.fillStyle=g;c.fillRect(x,y,w,h);
  for(var j=0;j<(n||14);j++){c.strokeStyle='rgba(255,255,255,'+(.05+.03*(j%3))+')';c.lineWidth=2;c.beginPath();for(var X=x;X<=x+w;X+=14){var yy=y+20+j*h/(n||14)+Math.sin(X*.012+t*(.5+.05*j)+j)*6;if(X>x)c.lineTo(X,yy);else c.moveTo(X,yy)}c.stroke()}}

/* ---------- 표지 · 북태평양 위에 떠 있는 유리병 (해류 화살표·이름 없음) ---------- */
var CMAP7=null;
COVER=function(c,W,H,t){
  if(!CMAP7)CMAP7=OC7.Map(0,0,1920,100,250,-5,64);var m=CMAP7;
  sea7(c,0,0,W,H,t,20);m.land(c,'#557043','rgba(20,30,15,.5)');
  var e=c.createLinearGradient(0,0,1100,0);e.addColorStop(0,'rgba(6,20,38,.9)');e.addColorStop(.75,'rgba(6,20,38,.45)');e.addColorStop(1,'rgba(6,20,38,0)');c.fillStyle=e;c.fillRect(0,0,1100,H);
  var bx=m.px(186),by=m.py(31)+Math.sin(t*1.3)*6;
  for(var i=0;i<3;i++){var u=(t*.45+i/3)%1;c.strokeStyle='rgba(255,255,255,'+(.5*(1-u))+')';c.lineWidth=3;c.beginPath();c.ellipse(bx,by+18,40+u*120,(40+u*120)*.32,0,0,TAU7);c.stroke()}
  bottle7(c,bx,by,2.6,t,-.15);
  label(c,'해안선: Natural Earth 자료 · 유리병 크기는 과장',W-30,1040,'rgba(255,255,255,.5)',20,'right',600);
};

/* ---------- 도입 · 바다를 건넌 유리병 (이동 경로는 그리지 않음) ---------- */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0,m=OC7.Map(20,70,1080,112,254,0,60);
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    c.save();c.beginPath();c.rect(m.x,m.y,m.w,m.h);c.clip();sea7(c,m.x,m.y,m.w,m.h,t,12);m.land(c);c.restore();
    c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.strokeRect(m.x,m.y,m.w,m.h);
    label(c,'북태평양',m.px(183),m.py(52),'rgba(255,255,255,.8)',26,'center',800);
    var A=[m.px(132.5),m.py(31.2)],B=[m.px(235.6),m.py(46.5)];
    if(st>=1){bottle7(c,A[0]+30,A[1]+24,1.1,t,0);tag(c,'출발: 일본 남쪽 바다',A[0]+40,A[1]+92,'#ffd60a',20);}
    if(st>=2){c.fillStyle='#e9d8a6';c.beginPath();c.ellipse(B[0]+6,B[1]+8,30,12,0,0,TAU7);c.fill();bottle7(c,B[0]+4,B[1]+2,1.1,t,.6);tag(c,'발견: 북아메리카 바닷가',B[0]-110,B[1]-40,'#ffd60a',20);}
    if(st>=3){label(c,'?',(A[0]+B[0])/2,m.py(36)+Math.sin(t*3)*5,'#ffd60a',80,'center',900);}
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* ---------- 개념 · 해류가 생기는 까닭 (바람이 수면을 밀어 줌 · 대기 대순환의 바람) ---------- */
(function(){
  var cv=$('#causeCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0,m=OC7.Map(152,328,816,112,254,0,60);
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    /* 위: 바다 단면 — 바람이 계속 불면 수면의 물이 밀려 흐름 */
    var g=c.createLinearGradient(0,40,0,300);g.addColorStop(0,'#a9d4f5');g.addColorStop(1,'#d9eefc');c.fillStyle=g;c.fillRect(40,30,1040,110);
    var sg=c.createLinearGradient(0,140,0,300);sg.addColorStop(0,'#2a7cc4');sg.addColorStop(1,'#0e3e6e');c.fillStyle=sg;c.fillRect(40,140,1040,150);
    c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2;c.beginPath();for(var x=40;x<=1080;x+=8){var y=140+Math.sin(x*.03-t*(st>=1?3:1))*4;if(x>40)c.lineTo(x,y);else c.moveTo(x,y)}c.stroke();
    if(st>=1){for(var i=0;i<4;i++){var o=((t*.5+i/4)%1);c.globalAlpha=1-Math.abs(o-.5)*1.6;arrow(c,60+o*900,70+i%2*30,140+o*900,70+i%2*30,'#1d3b5c',5)}c.globalAlpha=1;label(c,'계속 부는 바람',560,62,'#1d3b5c',24,'center',900);
      for(var k=0;k<14;k++){var px=40+((t*60*(1)+k*80)%1040),dep=150+(k%3)*12;c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(px,dep,4,0,TAU7);c.fill()}
      label(c,'겉의 바닷물이 밀려 흘러요',560,214,'#fff',26,'center',800);label(c,'깊은 곳은 바람의 영향이 약해요',560,270,'rgba(255,255,255,.7)',20,'center',700)}
    else label(c,'바다 겉면',560,230,'rgba(255,255,255,.7)',24,'center',700);
    /* 아래: 대기 대순환의 바람 (날씨 단원 5차시) */
    c.save();c.beginPath();c.rect(m.x,m.y,m.w,m.h);c.clip();c.fillStyle='#1f5f9e';c.fillRect(m.x,m.y,m.w,m.h);m.grid(c);m.land(c);c.restore();
    c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.strokeRect(m.x,m.y,m.w,m.h);
    [0,30,60].forEach(function(l){label(c,l+'°N',m.x+10,m.py(l)+(l===0?-6:l===60?22:-6),'rgba(255,255,255,.8)',16,'left',800)});
    if(st>=2){c.save();c.setLineDash([10,8]);c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.beginPath();c.moveTo(m.x,m.py(30));c.lineTo(m.x+m.w,m.py(30));c.stroke();c.restore();
      [[15,-1,'무역풍 (동 → 서)'],[45,1,'편서풍 (서 → 동)']].forEach(function(q){var y=m.py(q[0]);for(var i=0;i<5;i++){var o=((t*.35+i/5)%1),x=m.x+80+o*(m.w-160);x=q[1]>0?x:m.x+m.w-(x-m.x);c.globalAlpha=1-Math.abs(o-.5)*1.5;arrow(c,x-q[1]*50,y,x+q[1]*50,y,'#fff',5)}c.globalAlpha=1;tag(c,q[2],m.px(183),y-26,'#ffd60a',22)});}
    else label(c,'북태평양 위에는 어떤 바람이 불까요?',m.px(183),m.py(30)+8,'#fff',24,'center',800);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-cause',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* ---------- 개념 · 북태평양 아열대 순환 (단계마다 해류가 이어짐) ---------- */
(function(){
  var cv=$('#ringCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0,m=OC7.Map(20,60,1080,112,254,0,60);
  var SHOW=[[],[0],[0,1,2],[0,1,2,3]],TAGS=[[192,9.2,'북적도 해류'],[141,29.5,'쿠로시오 해류'],[190,46.6,'북태평양 해류'],[226,32.5,'캘리포니아 해류']];
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    c.save();c.beginPath();c.rect(m.x,m.y,m.w,m.h);c.clip();sea7(c,m.x,m.y,m.w,m.h,t,12);m.grid(c);m.land(c);
    SHOW[Math.min(st,3)].forEach(function(i){var cu=OC7.CUR[i];OC7.drawCur(c,m,cu,t,{kind:true,lw:8});});
    SHOW[Math.min(st,3)].forEach(function(i){var q=TAGS[i],cu=OC7.CUR[i];tag(c,q[2]+(cu.k?' · '+cu.k:''),m.px(q[0]),m.py(q[1]),cu.k==='난류'?'#ffb3ab':cu.k==='한류'?'#bfe6ff':'#ffd60a',22)});
    if(st>=1)tag(c,'무역풍',m.px(200),m.py(21),'#fff',18);if(st>=2)tag(c,'편서풍',m.px(200),m.py(53),'#fff',18);
    if(st>=3){var cx0=m.px(185),cy0=m.py(27);c.strokeStyle='rgba(255,214,10,.8)';c.lineWidth=4;c.beginPath();c.arc(cx0,cy0,70,-2.6,1.9);c.stroke();var a=1.9;arrow(c,cx0+70*Math.cos(a-.3),cy0+70*Math.sin(a-.3),cx0+70*Math.cos(a),cy0+70*Math.sin(a),'#ffd60a',4);label(c,'시계 방향',cx0,cy0+8,'#ffd60a',22,'center',900)}
    c.restore();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.strokeRect(m.x,m.y,m.w,m.h);
    if(st>=2){rr(c,40,m.y+m.h+22,520,64,14,'rgba(255,255,255,.08)');c.strokeStyle='#ff6b5e';c.lineWidth=6;c.beginPath();c.moveTo(60,m.y+m.h+54);c.lineTo(130,m.y+m.h+54);c.stroke();label(c,'난류: 실선',146,m.y+m.h+62,'#ffb3ab',22,'left',800);
      c.strokeStyle='#5ac8fa';c.setLineDash([18,10]);c.beginPath();c.moveTo(300,m.y+m.h+54);c.lineTo(370,m.y+m.h+54);c.stroke();c.setLineDash([]);label(c,'한류: 긴 점선',386,m.y+m.h+62,'#bfe6ff',22,'left',800)}
    label(c,'해류의 폭은 과장해서 그렸어요',W-24,H-16,'rgba(255,255,255,.55)',17,'right',700);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-ring',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* ---------- 정리 카드 그림 ---------- */
var EM7=[null,null];
END=[
  function(c,w,h,t){/* ① 바람이 겉물을 밀어 해류 */
    c.fillStyle='#bfe2fb';c.fillRect(0,0,w,110);var g=c.createLinearGradient(0,110,0,h);g.addColorStop(0,'#2a7cc4');g.addColorStop(1,'#0e3e6e');c.fillStyle=g;c.fillRect(0,110,w,h-110);
    for(var i=0;i<3;i++){var o=((t*.5+i/3)%1);c.globalAlpha=1-Math.abs(o-.5)*1.6;arrow(c,20+o*380,50+i*16,90+o*380,50+i*16,'#1d3b5c',5)}c.globalAlpha=1;label(c,'바람',w/2,36,'#1d3b5c',24,'center',900);
    for(var k=0;k<10;k++){var x=((t*70+k*52)%w);c.fillStyle='#fff';c.beginPath();c.arc(x,124+(k%2)*8,4,0,TAU7);c.fill()}
    label(c,'겉의 바닷물이 흘러요',w/2,200,'#fff',24,'center',800)},
  function(c,w,h,t){/* ② 시계 방향 순환 */
    if(!EM7[0])EM7[0]=OC7.Map(0,0,w,112,254,0,60);var m=EM7[0];c.save();c.translate(0,(h-m.h)/2);sea7(c,0,0,w,m.h,t,6);m.land(c);OC7.CUR.forEach(function(cu){OC7.drawCur(c,m,cu,t,{kind:true,lw:4})});c.restore()},
  function(c,w,h,t){/* ③ 난류와 한류 */
    if(!EM7[1])EM7[1]=OC7.Map(0,0,w,112,254,8,58);var m=EM7[1];c.save();c.translate(0,(h-m.h)/2);sea7(c,0,0,w,m.h,t,6);m.land(c);OC7.drawCur(c,m,OC7.CUR[1],t,{kind:true,lw:5});OC7.drawCur(c,m,OC7.CUR[3],t,{kind:true,lw:5});
    tag(c,'난류',m.px(150),m.py(30),'#ffb3ab',20);tag(c,'한류',m.px(222),m.py(30),'#bfe6ff',20);c.restore()}
];
}catch(e){console.error(e)}

/* 표지 배경 그림(COVER)·정리 카드 그림(END) 돌리기 (oc-common.js runScenes) */
runScenes();
