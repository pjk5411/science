/* 수권과 해수의 순환 1차시 「수권의 분포」 · 장면 그림과 실험 연결
   실험: oc1-core.js 의 OC1.createDish(두 컵 증발 접시) · createSort(물 카드 나누기) · createDrops(1만 방울) · createGround(땅속 돋보기)
   과학 약속: 수권 = 해수·빙하·지하수·하천수·호수 등 지구에 분포하는 물. 비율은 지도서 자료(국토교통부 2012).
   지하수는 흙 알갱이 사이·암석 틈을 채운 물(동굴 속 강 아님). 결과·비율은 누른 뒤에만.
   표지 지구본: 실제 대륙 윤곽(Natural Earth, 퍼블릭 도메인), 구름·대기 두께는 과장. 표지에는 비율·정답을 쓰지 않는다.
   단원 문제(바다 쓰레기) 장면에는 해류 화살표·흐름을 그리지 않는다(답 단서). 쓰레기는 아무 방향으로 천천히 흔들림.
   이 차시에서 다루지 않음: 물의 활용 사례(2차시), 비율 수치 외우기, 대기 중 수증기·생물 속 물, 염류 이름.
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
bindLab('sc-dish','#dishCv','#dishLog','#dishRe',function(){return OC1.createDish()});
bindLab('sc-sort','#sortCv','#sortLog','#sortRe',function(){return OC1.createSort()});
bindLab('sc-drops','#dropCv','#dropLog','#dropRe',function(){return OC1.createDrops()});
bindLab('sc-ground','#gndCv','#gndLog','#gndRe',function(){return OC1.createGround()});
}catch(e){console.error(e)}

try{
var TAU1=6.2832;
/* ---------- 지구본 (정사영 · 실제 대륙 윤곽 OCW.LAND) ----------
   lon0: 가운데 경도, lat0: 기울기(위에서 내려다보는 정도), o.cloud: 구름 */
function globe(c,cx,cy,R,lon0,lat0,t,o){
  o=o||{};var D=Math.PI/180,sl=Math.sin(lat0*D),cl0=Math.cos(lat0*D);
  function P(lon,lat){var la=lat*D,dl=(lon-lon0)*D,cosc=sl*Math.sin(la)+cl0*Math.cos(la)*Math.cos(dl),x=Math.cos(la)*Math.sin(dl),y=cl0*Math.sin(la)-sl*Math.cos(la)*Math.cos(dl);
    if(cosc<0){var h=Math.hypot(x,y)||1;x/=h;y/=h}return [cx+x*R,cy-y*R,cosc]}
  /* 대기 빛 */
  var ag=c.createRadialGradient(cx,cy,R*.96,cx,cy,R*1.14);ag.addColorStop(0,'rgba(120,190,255,.55)');ag.addColorStop(1,'rgba(120,190,255,0)');c.fillStyle=ag;c.beginPath();c.arc(cx,cy,R*1.14,0,TAU1);c.fill();
  var og=c.createRadialGradient(cx-R*.35,cy-R*.4,R*.1,cx,cy,R);og.addColorStop(0,'#3d8fe0');og.addColorStop(.7,'#1d5fae');og.addColorStop(1,'#0d3266');
  c.save();c.beginPath();c.arc(cx,cy,R,0,TAU1);c.fillStyle=og;c.fill();c.clip();
  /* 보이는 반구 밖으로 나가는 변은 지평선(원 둘레)을 따라 잇는다 */
  function V(lon,lat){var la=lat*D,dl=(lon-lon0)*D;return [Math.cos(la)*Math.sin(dl),cl0*Math.sin(la)-sl*Math.cos(la)*Math.cos(dl),sl*Math.sin(la)+cl0*Math.cos(la)*Math.cos(dl)]}
  function cut(a,b){var t=a[2]/(a[2]-b[2]),x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,h=Math.hypot(x,y)||1;return Math.atan2(y/h,x/h)}
  OCW.LAND.forEach(function(poly){
    var P3=poly.map(function(q){return V(q[0],q[1])}),vis=0,sx=0,sy=0;P3.forEach(function(q,i){if(q[2]>0)vis++;sx+=poly[i][0];sy+=poly[i][1]});
    if(!vis)return;var mlat=sy/poly.length,mlon=sx/poly.length,ice=mlat<-60||(mlat>62&&mlon>-75&&mlon<-10);
    /* 보이는 점에서 시작 */
    var n=P3.length,s0=0;while(P3[s0][2]<=0)s0++;
    c.beginPath();c.moveTo(cx+P3[s0][0]*R,cy-P3[s0][1]*R);var out=null;
    for(var k=1;k<=n;k++){var a=P3[(s0+k-1)%n],b=P3[(s0+k)%n];
      if(a[2]>0&&b[2]>0)c.lineTo(cx+b[0]*R,cy-b[1]*R);
      else if(a[2]>0&&b[2]<=0){out=cut(a,b);c.lineTo(cx+Math.cos(out)*R,cy-Math.sin(out)*R)}
      else if(a[2]<=0&&b[2]>0){var inn=cut(a,b),d=inn-out;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
        for(var m=1;m<=12;m++){var an=out+d*m/12;c.lineTo(cx+Math.cos(an)*R,cy-Math.sin(an)*R)}c.lineTo(cx+b[0]*R,cy-b[1]*R)}}
    c.closePath();c.fillStyle=ice?'#eef7ff':(Math.abs(mlat)<30?'#8aa65a':'#6f9a55');c.fill();
    if(!ice){c.strokeStyle='rgba(40,70,30,.35)';c.lineWidth=1;c.stroke()}
  });
  /* 북극 바다 얼음 */
  c.fillStyle='rgba(240,248,255,.85)';c.beginPath();for(var a=0;a<=360;a+=10){var p2=P(a,79+3*Math.sin(a*D*3));if(a)c.lineTo(p2[0],p2[1]);else c.moveTo(p2[0],p2[1])}c.closePath();var pole=P(0,90);if(pole[2]>0)c.fill();
  /* 구름 (경위도에 붙어 같이 돎) */
  if(o.cloud!==false){for(var k=0;k<46;k++){var clon=(Math.abs(Math.sin(k*12.9898+4.1)*43758.5453)%1)*360-180+t*1.5,clat=(Math.abs(Math.sin(k*78.233+1.3)*24634.6345)%1)*140-70,q2=P(clon,clat);if(q2[2]<.05)continue;var rr2=R*(.05+.04*((k*7)%5)/4)*q2[2];c.fillStyle='rgba(255,255,255,'+(.5*q2[2])+')';c.beginPath();c.ellipse(q2[0],q2[1],rr2*1.8,rr2*.7,(k%3)*.3,0,TAU1);c.fill()}}
  /* 낮·밤 */
  var sh=c.createRadialGradient(cx-R*.45,cy-R*.4,R*.2,cx,cy,R*1.05);sh.addColorStop(0,'rgba(255,255,255,.08)');sh.addColorStop(.6,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,10,30,.55)');c.fillStyle=sh;c.fillRect(cx-R,cy-R,2*R,2*R);
  c.restore();
}
COVER=function(c,W,H,t){
  c.fillStyle='#02050c';c.fillRect(0,0,W,H);
  for(var i=0;i<160;i++){var x=((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*W),y=((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*H),s=.6+((i*7)%10)/8;c.globalAlpha=.25+.55*Math.abs(Math.sin(t*.6+i));dot(c,x,y,s,'#fff')}c.globalAlpha=1;
  globe(c,1380,400,330,150-t*6,18,t,{});
  label(c,'구름 · 대기 두께는 과장',1730,770,'rgba(255,255,255,.45)',20,'center',600);
};

/* ---------- 단원 문제 · 위에서 본 바다와 쓰레기 (흐름·화살표 없음) ---------- */
(function(){
  var cv=$('#probCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  var TR=[];for(var i=0;i<46;i++)TR.push({x:60+(i*211.3)%1000,y:60+(i*97.7)%640,k:i%4,a:i*1.7});
  var PATCH=[];for(var j=0;j<60;j++){var an=j*2.4,r=18+Math.sqrt(j/60)*150;PATCH.push({x:640+Math.cos(an)*r*1.3,y:380+Math.sin(an)*r*.8,k:j%4,a:j})}
  function item(x,y,k,a,s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
    if(k===0){c.fillStyle='rgba(180,230,255,.85)';rr(c,-14,-5,24,10,4);c.fill();c.fillStyle='#3b82f6';c.fillRect(10,-3,6,6)}
    else if(k===1){c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.moveTo(-12,-8);c.quadraticCurveTo(0,-14,12,-6);c.quadraticCurveTo(14,6,2,10);c.quadraticCurveTo(-12,8,-12,-8);c.fill()}
    else if(k===2){c.strokeStyle='rgba(120,200,140,.85)';c.lineWidth=2;for(var q=-2;q<=2;q++){c.beginPath();c.moveTo(-12,q*4);c.lineTo(12,q*4+2);c.stroke();c.beginPath();c.moveTo(q*5,-10);c.lineTo(q*5+2,10);c.stroke()}}
    else{c.fillStyle='#f59e0b';rr(c,-9,-9,18,18,4);c.fill();c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-9,-2,18,4)}
    c.restore()}
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#15508f');g.addColorStop(1,'#0b2f5c');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.strokeStyle='rgba(255,255,255,.06)';c.lineWidth=2;for(var k=0;k<26;k++){var y0=(k*31.7)%H;c.beginPath();for(var x=0;x<=W;x+=20)c.lineTo(x,y0+Math.sin(x*.02+t*.8+k)*4);c.stroke()}
    TR.forEach(function(p,i){item(p.x+Math.sin(t*.4+i)*8,p.y+Math.cos(t*.35+i*1.3)*6,p.k,p.a+Math.sin(t*.5+i)*.3,1.4)});
    if(st>=2){c.fillStyle='rgba(255,255,255,.05)';c.beginPath();c.ellipse(640,380,230,150,0,0,TAU1);c.fill();PATCH.forEach(function(p,i){item(p.x+Math.sin(t*.4+i)*4,p.y+Math.cos(t*.3+i)*3,p.k,p.a,1.2)});tag(c,'쓰레기가 많이 모인 곳',640,195,'#ffd60a',24)}
    if(st>=3){/* 쓰레기를 모으는 장치(U자 모양 부유 울타리)와 배 */
      c.strokeStyle='#f2f2f2';c.lineWidth=7;c.beginPath();c.moveTo(250,560);c.quadraticCurveTo(330,700,470,610);c.stroke();c.strokeStyle='#ff9f0a';c.setLineDash([10,10]);c.lineWidth=4;c.beginPath();c.moveTo(250,560);c.quadraticCurveTo(330,700,470,610);c.stroke();c.setLineDash([]);
      c.fillStyle='#e5e7eb';c.beginPath();c.moveTo(200,520);c.lineTo(250,512);c.lineTo(262,532);c.lineTo(206,540);c.closePath();c.fill();c.fillStyle='#ef4444';c.fillRect(220,510,14,10);
      tag(c,'쓰레기를 모으는 장치',360,730,'#fff',20)}
    label(c,'바다를 위에서 본 모습',20,36,'rgba(255,255,255,.75)',22,'left',800);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-problem',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* ---------- 개념 · 수권 단면 ---------- */
(function(){
  var cv=$('#hydroCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();
    OC1.section(c,W,H,t,{show:st>=1?{sea:1,ice:1,river:1,lake:1,ground:st>=4}:{}});
    if(st>=2){tag(c,'짠맛이 나는 물',128,420,'#9fd3ff',20);tag(c,'짠맛이 거의 나지 않는 물 = 담수',650,170,'#ffd60a',20)}
    if(st>=3){c.strokeStyle='#ffd60a';c.lineWidth=4;c.setLineDash([10,8]);c.beginPath();c.ellipse(1040,185,95,60,0,0,TAU1);c.stroke();c.setLineDash([])}
    if(st>=4){/* 지하수 확대 말풍선 */
      var bx=470,by=640,br=86;c.strokeStyle='#ffd60a';c.lineWidth=3;c.beginPath();c.moveTo(bx+60,by-60);c.lineTo(620,470);c.stroke();
      c.save();c.beginPath();c.arc(bx,by,br,0,TAU1);c.fillStyle='#2e6fb8';c.fill();c.clip();
      for(var i=0;i<22;i++){var gx=bx-br+8+((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*(br*2-8)),gy=by-br+8+((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*(br*2-8)),r=13+(i*5)%7;var gg=c.createRadialGradient(gx-r*.3,gy-r*.3,2,gx,gy,r);gg.addColorStop(0,'#e2c08c');gg.addColorStop(1,'#9c7444');c.fillStyle=gg;c.beginPath();c.arc(gx,gy,r,0,TAU1);c.fill()}
      for(var q=0;q<10;q++){var u=(t*.03+q/10)%1;dot(c,bx+br-u*br*2,by-br+16+(q*37)%(br*2-30),3,'#dff1ff')}
      c.restore();c.strokeStyle='#ffd60a';c.lineWidth=5;c.beginPath();c.arc(bx,by,br,0,TAU1);c.stroke();
      tag(c,'흙 알갱이 사이의 물',bx,by-br-14,'#ffd60a',18)}
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-hydro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* ---------- 정리 카드 모션 ---------- */
END=[
  function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);var ids=['sea','ice','ground','river','lake'];
    ids.forEach(function(id,i){var x=i<3?90+i*158:170+(i-3)*158,y=i<3?82:216;OC1.icon(c,id,x,y,.95,t);label(c,OC1.NAMES[id],x,y+66,'#fff',20,'center',800)})},
  function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);var u=Math.min(1,t/1.5),X=30,Y=110,BW=436,BH=80;
    c.fillStyle='rgba(255,255,255,.1)';rr(c,X,Y,BW,BH,12);c.fill();c.fillStyle='#2f6fd0';rr(c,X,Y,BW*.975*u,BH,12);c.fill();c.fillStyle='#9fe0ff';c.fillRect(X+BW*.975,Y,BW*.025*u,BH);
    label(c,'해수 약 97.5 %',X+BW*.45,Y+50,'#fff',26,'center',900);label(c,'담수 약 2.5 %',X+BW,Y+BH+40,'#9fe0ff',22,'right',800);arrow(c,X+BW-60,Y+BH+16,X+BW-8,Y+BH+2,'#9fe0ff',3);
    label(c,'지구의 물 전체',X,Y-18,'rgba(255,255,255,.75)',20,'left',800)},
  function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);var u=Math.min(1,t/1.5),X=30,Y=110,BW=436,BH=80;
    c.fillStyle='rgba(255,255,255,.1)';rr(c,X,Y,BW,BH,12);c.fill();c.fillStyle='#e6f3ff';c.fillRect(X,Y,BW*.696*u,BH);c.fillStyle='#b07a3f';c.fillRect(X+BW*.696,Y,BW*.3*u,BH);c.fillStyle='#2fd0c0';c.fillRect(X+BW*.996,Y,Math.max(2,BW*.004)*u,BH);
    label(c,'빙하 약 70 %',X+BW*.35,Y+50,'#0d1520',24,'center',900);label(c,'지하수 약 30 %',X+BW*.85,Y+50,'#fff',20,'center',900);
    label(c,'하천·호수 아주 조금',X+BW,Y+BH+40,'#9ff5ea',22,'right',800);arrow(c,X+BW-40,Y+BH+16,X+BW-2,Y+BH+2,'#9ff5ea',3);
    label(c,'담수만 크게 본 모습',X,Y-18,'rgba(255,255,255,.75)',20,'left',800)}
];
}catch(e){console.error(e)}

/* 표지 배경 그림(COVER)·정리 카드 그림(END) 돌리기 (oc-common.js runScenes) */
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(1,function(c,w,h,t){var k=EndFx.k(t,2,2);if(k===0){EndFx.box(c,0.061*w,0.366*h,0.857*w,0.272*h,t,'#ffffff')}if(k===1){EndFx.ring(c,0.926*w,0.502*h,0.030*w,t);EndFx.ring(c,0.926*w,0.502*h,0.059*w,t)}});
EndFx.add(2,function(c,w,h,t){var k=EndFx.k(t,3,1.6);if(k===0){EndFx.box(c,0.059*w,0.366*h,0.612*w,0.272*h,t)}if(k===1){EndFx.box(c,0.669*w,0.366*h,0.266*w,0.272*h,t)}if(k===2){EndFx.box(c,0.470*w,0.676*h,0.477*w,0.125*h,t)}});
