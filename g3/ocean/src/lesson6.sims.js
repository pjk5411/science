/* 수권과 해수의 순환 6차시 「우리나라 주변 바다의 수온과 염분」 · 장면 그림과 실험 연결
   실험: oc6-core.js 의 OC6.createSeas(관측소 9곳 수온·염분) · createRiver(한강·금강·양쯔강 강물과 염분)
   과학 약속: 남해 수온이 높은 까닭은 위도(태양 에너지) 중심, 쿠로시오에서 갈라진 따뜻한 해류는 한 줄만.
   황해 염분이 낮은 까닭은 큰 강물(담수) 중심. 동해는 강물이 적어 염분이 비교적 높음. 수치는 어느 가을날 예시값.
   하루 값은 날짜·날씨에 따라 달라지므로 상대적인 차이와 경향을 봄. 실제 값은 선생님이 실시간 해양 관측 자료로 따로 확인.
   표지·도입에는 수온·염분 숫자와 바다 순서를 그리지 않는다. 지도 색은 자료 표시, 바닷물 색은 염분과 관계없음.
   해안선은 Natural Earth 1:10m(퍼블릭 도메인) 실제 모양.
   이 차시에서 다루지 않음: 해류의 까닭·경로(7차시), 염분비, 밀도.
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
bindLab('sc-seas','#seasCv','#seasLog','#seasRe',function(){return OC6.createSeas()});
bindLab('sc-river','#riverCv','#riverLog','#riverRe',function(){return OC6.createRiver()});
}catch(e){console.error(e)}

try{
var TAU6=6.2832;
function seaPath6(c,m,pts){c.beginPath();pts.forEach(function(q,i){var x=m.px(q[0]),y=m.py(q[1]);if(i)c.lineTo(x,y);else c.moveTo(x,y)});c.closePath()}
/* 세 바다의 대략적인 영역 (강조용) */
var ZONE6=[[[128.4,38.7],[129.6,37.0],[129.6,35.9],[130.6,35.5],[132.5,36.0],[132.5,40.5],[129.0,40.5]],
  [[126.3,37.9],[126.2,35.6],[126.2,34.6],[125.0,33.9],[122.0,33.9],[120.0,36.2],[121.5,39.5],[124.8,39.8]],
  [[126.2,34.6],[126.6,34.3],[128.0,34.6],[129.2,35.1],[129.8,34.2],[128.6,33.0],[126.2,32.8],[125.0,33.9]]];
var GC6=[[130.7,38.2,'100,210,255'],[124.0,35.9,'255,214,10'],[127.9,33.6,'124,242,154']];
function glow6(c,m,i,t){var g=GC6[i],x=m.px(g[0]),y=m.py(g[1]),r=m.s*(i==2?1.7:2.3),a=.35+.12*Math.sin(t*2.5);var gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba('+g[2]+','+a+')');gr.addColorStop(1,'rgba('+g[2]+',0)');c.fillStyle=gr;c.fillRect(x-r,y-r,2*r,2*r)}
function flowArrow6(c,m,pts,col,t){c.save();c.setLineDash([12,10]);c.lineDashOffset=-t*30;c.strokeStyle=col;c.lineWidth=4;c.beginPath();pts.forEach(function(q,i){var x=m.px(q[0]),y=m.py(q[1]);if(i)c.lineTo(x,y);else c.moveTo(x,y)});c.stroke();c.restore();
  var a=pts[pts.length-2],b=pts[pts.length-1];arrow(c,m.px(a[0])+(m.px(b[0])-m.px(a[0]))*.6,m.py(a[1])+(m.py(b[1])-m.py(a[1]))*.6,m.px(b[0]),m.py(b[1]),col,4)}
function riverLines6(c,m,w){OC6.RIV.forEach(function(r){if(!r.path.length)return;c.strokeStyle='#7fd4ff';c.lineWidth=w||3;c.lineJoin='round';c.beginPath();r.path.forEach(function(q,i){var x=m.px(q[0]),y=m.py(q[1]);if(i)c.lineTo(x,y);else c.moveTo(x,y)});c.stroke()})}

/* ---------- 표지 · 세 바다에 둘러싸인 한반도 (숫자·순서 없음) ---------- */
var CMAP6=null;
COVER=function(c,W,H,t){
  if(!CMAP6)CMAP6=OC6.Map(0,0,1920,111.5,133.3,39.9,30.0);var m=CMAP6;
  var sg=c.createLinearGradient(0,0,0,H);sg.addColorStop(0,'#174f86');sg.addColorStop(1,'#1d6aa8');c.fillStyle=sg;c.fillRect(0,0,W,H);
  for(var j=0;j<20;j++){c.strokeStyle='rgba(255,255,255,'+(.05+.03*(j%3))+')';c.lineWidth=2;c.beginPath();for(var x=0;x<=W;x+=16){var yy=30+j*54+Math.sin(x*.01+t*(.5+.06*j)+j)*7;if(x)c.lineTo(x,yy);else c.moveTo(x,yy)}c.stroke()}
  m.land(c,'#557043','rgba(20,30,15,.5)');
  var e=c.createLinearGradient(0,0,1100,0);e.addColorStop(0,'rgba(6,20,38,.9)');e.addColorStop(.75,'rgba(6,20,38,.45)');e.addColorStop(1,'rgba(6,20,38,0)');c.fillStyle=e;c.fillRect(0,0,1100,H);
  [[130.4,38.3],[124.2,36.0],[128.0,33.9]].forEach(function(p,i){var x=m.px(p[0]),y=m.py(p[1]);c.save();c.translate(x,y);c.scale(1.6,1.6);OC6.buoy(c,0,0,t+i*.7);c.restore();
    var u=(t*.6+i*.33)%1,r=30+u*80;c.strokeStyle='rgba(255,214,10,'+(.55*(1-u))+')';c.lineWidth=3;c.beginPath();c.arc(x,y-66,r,0,TAU6);c.stroke()});
  label(c,'해안선: Natural Earth 자료 · 부이 크기는 과장',W-30,1040,'rgba(255,255,255,.5)',20,'right',600);
};
/* ---------- 도입 · 오늘의 해양 정보 ---------- */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0,m=OC6.Map(560,70,530,121.8,132.6,40.4,32.6);
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    /* 왼쪽: 휴대 전화 속 「오늘의 해양 정보」 */
    rr(c,40,40,460,680,40,'#1c1c1e');rr(c,58,80,424,600,22,'#0b2a4a');
    label(c,'오늘의 해양 정보',270,130,'#fff',30,'center',800);
    var sg=c.createLinearGradient(0,170,0,520);sg.addColorStop(0,'#7fb3dd');sg.addColorStop(.45,'#cfe3f3');sg.addColorStop(.46,'#2a7cc4');sg.addColorStop(1,'#0e3e6e');c.fillStyle=sg;c.fillRect(78,160,384,360);
    for(var j=0;j<4;j++){c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;c.beginPath();for(var x=78;x<=462;x+=10){var yy=340+j*40+Math.sin(x*.04+t*1.4+j)*4;if(x>78)c.lineTo(x,yy);else c.moveTo(x,yy)}c.stroke()}
    c.save();c.translate(270,330);c.scale(2.2,2.2);OC6.buoy(c,0,0,t);c.restore();
    if(st>=1)tag(c,'해양 관측 부이',270,300-110,'#ffd60a',22);
    rr(c,90,540,360,120,16,'rgba(255,255,255,.1)');label(c,'수온  ? °C',270,590,'#ffb07c',30,'center',800);label(c,'염분  ? psu',270,640,'#9fe0ff',30,'center',800);
    /* 오른쪽: 세 바다 */
    if(st>=2){c.save();c.beginPath();c.rect(m.x,m.y,m.w,m.h);c.clip();c.fillStyle='#1f5f9e';c.fillRect(m.x,m.y,m.w,m.h);
      [0,1,2].forEach(function(i){glow6(c,m,i,t+i)});
      m.land(c);[['동해',130.7,38.7],['황해',123.9,36.4],['남해',128.0,33.5]].forEach(function(q){label(c,q[0],m.px(q[1]),m.py(q[2]),'#fff',30,'center',900)});
      if(st>=3)[[130.7,37.7],[123.9,35.5],[128.0,32.9]].forEach(function(q,i){label(c,'?',m.px(q[0]),m.py(q[1])+Math.sin(t*3+i)*4,'#ffd60a',44,'center',900)});
      c.restore();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.strokeRect(m.x,m.y,m.w,m.h);
      label(c,'우리나라를 둘러싼 세 바다',m.x+m.w/2,m.y+m.h+40,'#fff',24,'center',800)}
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();
/* ---------- 개념 · 세 바다의 특징 ---------- */
(function(){
  var cv=$('#threeCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0,m=OC6.Map(20,40,600,119.4,132.6,40.4,31.2);
  var WARM=[[125.4,31.4],[127.3,32.8],[128.6,34.0],[129.0,34.7],[129.75,35.5],[130.3,36.8]];
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    c.save();c.beginPath();c.rect(m.x,m.y,m.w,m.h);c.clip();c.fillStyle='#1f5f9e';c.fillRect(m.x,m.y,m.w,m.h);
    var hi=st===1?2:st===2?1:st>=3?0:-1;if(hi>=0)glow6(c,m,hi,t);
    m.land(c);
    if(st===2){riverLines6(c,m,4);OC6.RIV.slice(0,3).forEach(function(r,i){var x=m.px(r.m[0]),y=m.py(r.m[1]);for(var k=0;k<7;k++){var u=((t*.5+k/7+i*.2)%1),d=r.dir;var px=x+d[0]*u*(i==2?150:60)+Math.sin(k*2.1)*u*14,py=y-d[1]*u*(i==2?150:60)+Math.cos(k*1.7)*u*14;c.fillStyle='rgba(235,248,255,'+(.8*(1-u))+')';c.beginPath();c.arc(px,py,4,0,TAU6);c.fill()}});
      [['한강',127.5,37.9],['금강',127.4,36.7],['양쯔강',120.6,32.6]].forEach(function(q){tag(c,q[0],m.px(q[1]),m.py(q[2]),'#bfe9ff',20)})}
    if(st===1){[34,38].forEach(function(l){c.strokeStyle='rgba(255,255,255,.4)';c.setLineDash([6,6]);c.lineWidth=2;c.beginPath();c.moveTo(m.x,m.py(l));c.lineTo(m.x+m.w,m.py(l));c.stroke();c.setLineDash([]);label(c,l+'°N',m.x+8,m.py(l)-8,'rgba(255,255,255,.8)',18,'left',800)});
      flowArrow6(c,m,WARM,'#ff9f6b',t);tag(c,'갈라진 따뜻한 해류 (7차시)',m.px(126.2),m.py(31.75),'#ffc9a3',17)}
    [['동해',130.6,39.0],['황해',123.6,36.4],['남해',128.0,33.2]].forEach(function(q,i){label(c,q[0],m.px(q[1]),m.py(q[2]),i===hi?'#fff':'rgba(255,255,255,.6)',30,'center',900)});
    c.restore();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.strokeRect(m.x,m.y,m.w,m.h);
    var RX=660;
    if(st<1)label(c,'세 바다는 왜 다를까?',870,360,'#ffd60a',32,'center',800);
    if(st===1){/* 같은 햇빛 다발이 비추는 넓이 (3차시와 같은 원리) */
      label(c,'같은 햇빛이 비추는 넓이',870,90,'#fff',24,'center',800);
      [[34,'남해 쪽',57],[38,'북쪽 바다',52]].forEach(function(p,i){var y0=150+i*230,ang=p[2]*Math.PI/180,w=90/Math.sin(ang);
        var xa=RX+60-120/Math.tan(ang);c.fillStyle='rgba(255,214,10,.25)';c.beginPath();c.moveTo(xa,y0);c.lineTo(xa+w,y0);c.lineTo(RX+60+w,y0+120);c.lineTo(RX+60,y0+120);c.closePath();c.fill();
        c.fillStyle='#1f5f9e';c.fillRect(RX,y0+120,420,20);c.fillStyle='#ffd60a';c.fillRect(RX+60,y0+120,w,8);
        label(c,p[1]+' (북위 '+p[0]+'°)',RX+240,y0+170,'#fff',22,'center',800);label(c,'비추는 넓이 '+(i?'더 넓음':'더 좁음'),RX+240,y0+200,i?'#9fd3ff':'#ffd60a',20,'center',800)});
      label(c,'봄·가을 한낮 햇빛 각도 예시',870,640,'rgba(255,255,255,.6)',18,'center',700)}
    if(st===2){label(c,'강물 = 염류가 거의 없는 담수',870,110,'#fff',24,'center',800);
      OC5c(c,RX+30,170,160,220,965,t,'먼바다');OC5c(c,RX+250,170,160,220,1215,t,'하구 근처');
      label(c,'염류는 그대로, 물이 늘어나요',870,470,'#9fe0ff',22,'center',800);label(c,'→ 염분이 낮아져요',870,506,'#9fe0ff',22,'center',800);
      label(c,'알갱이 = 염류 (과장)',870,640,'rgba(255,255,255,.6)',18,'center',700)}
    if(st>=3){label(c,'평균 깊이 (같은 비율)',870,90,'#fff',24,'center',800);
      var base=140,HH=440;[['동해',1700,'#64d2ff','▲'],['남해',100,'#7cf29a','■'],['황해',44,'#ffd60a','●']].forEach(function(q,i){var x=RX+14+i*150,h=Math.max(3,HH*q[1]/1700);
        c.fillStyle='rgba(255,255,255,.08)';c.fillRect(x,base,130,HH);c.fillStyle=q[2];c.fillRect(x,base,130,h);label(c,q[3]+' '+q[0],x+65,base+HH+34,'#fff',22,'center',800);label(c,'약 '+q[1]+' m',x+65,base+(h>60?h/2+8:h+28),h>60?'#0d1520':'#fff',18,'center',900)});
      label(c,'동해는 깊고 강물이 적게 흘러들어요',870,690,'#9fe0ff',22,'center',800)}
    c.restore()}
  /* 5차시와 같은 모양의 작은 통: 알갱이 수(염류)는 같고 물 양만 다름 */
  function OC5c(c,x,y,w,h,water,t,name){var top=y+h*(1-water/1400);c.fillStyle='rgba(255,255,255,.05)';c.fillRect(x,y,w,h);c.fillStyle='rgba(50,125,205,.85)';c.fillRect(x,top,w,y+h-top);
    for(var i=0;i<20;i++){var u=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1),v=(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1);c.fillStyle='#f5f5f7';c.beginPath();c.arc(x+12+u*(w-24)+Math.sin(t+i)*3,top+12+v*(y+h-top-24),5,0,TAU6);c.fill()}
    c.strokeStyle='rgba(220,235,255,.9)';c.lineWidth=4;c.beginPath();c.moveTo(x,y-6);c.lineTo(x,y+h);c.lineTo(x+w,y+h);c.lineTo(x+w,y-6);c.stroke();label(c,name,x+w/2,y+h+36,'#fff',22,'center',800)}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-three',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();
/* ---------- 정리 카드 모션 ---------- */
var EM6=null;function em6(){if(!EM6)EM6=OC6.Map(58,6,380,121.0,131.5,39.2,32.7);return EM6}
END=[
  function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);var m=em6();c.save();c.beginPath();c.rect(m.x,m.y,m.w,m.h);c.clip();c.fillStyle='#1f5f9e';c.fillRect(m.x,m.y,m.w,m.h);
    glow6(c,m,2,t);m.land(c);
    flowArrow6(c,m,[[125.4,32.0],[127.3,32.8],[128.6,34.0],[129.0,34.7],[129.75,35.5]],'#ff9f6b',t);label(c,'남해',m.px(128.0),m.py(33.25),'#fff',22,'center',900);c.restore();
    var sx=m.px(124.0),sy=m.py(33.4);dot(c,sx,sy,22,'#ffd60a');for(var k=0;k<8;k++){var a=k*TAU6/8+t*.4;c.strokeStyle='#ffd60a';c.lineWidth=3;c.beginPath();c.moveTo(sx+Math.cos(a)*28,sy+Math.sin(a)*28);c.lineTo(sx+Math.cos(a)*38,sy+Math.sin(a)*38);c.stroke()}},
  function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);var m=em6();c.save();c.beginPath();c.rect(m.x,m.y,m.w,m.h);c.clip();c.fillStyle='#1f5f9e';c.fillRect(m.x,m.y,m.w,m.h);
    glow6(c,m,1,t);
    OC6.RIV.slice(0,3).forEach(function(r,i){var x=m.px(r.m[0]),y=m.py(r.m[1]);for(var k=0;k<6;k++){var u=((t*.5+k/6+i*.2)%1);c.fillStyle='rgba(235,248,255,'+(.8*(1-u))+')';c.beginPath();c.arc(x+r.dir[0]*u*(i==2?90:40),y-r.dir[1]*u*(i==2?90:40)+Math.sin(k)*u*8,3.5,0,TAU6);c.fill()}});
    m.land(c);riverLines6(c,m,3);label(c,'황해',m.px(123.9),m.py(36.3),'#fff',22,'center',900);c.restore()},
  function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);var days=7,X=40,Y=30,GW=330,GH=200;label(c,'날마다 다른 염분 (예시)',w/2,Y-6,'#fff',18,'center',800);
    [['동해',33.8,'#64d2ff',[]],['황해',30.0,'#ffd60a',[8,6]]].forEach(function(q,qi){c.strokeStyle=q[2];c.lineWidth=3;c.setLineDash(q[3]);c.beginPath();for(var d=0;d<days;d++){var v=q[1]+Math.sin(d*1.7+qi*2+t*.6)*(qi?.9:.25),x=X+d*GW/(days-1),y=Y+20+(35-v)/7*GH;if(d)c.lineTo(x,y);else c.moveTo(x,y)}c.stroke();c.setLineDash([]);
      label(c,(qi?'● ':'▲ ')+q[0],X+GW+4,Y+20+(35-q[1])/7*GH+6,q[2],16,'left',800)});
    label(c,'하루 값보다 여러 날의 경향',w/2,Y+GH+60,'#9fe0ff',18,'center',800)}
];
}catch(e){console.error(e)}

/* 표지 배경 그림(COVER)·정리 카드 그림(END) 돌리기 (oc-common.js runScenes) */
runScenes();
