/* 날씨와 기후 변화 2차시 「복사 평형」 · 장면 그림과 실험 연결
   실험: wx2-core.js 의 WX2.createCup (적외선등과 검은 컵) · WX2.createMark (그래프에서 평형 시작 찾기)
   과학 약속: 모든 물체는 온도에 따라 복사 에너지를 방출한다(얼음도). 흡수 > 방출이면 온도가 오르고,
   흡수 = 방출이면 온도가 일정하다(복사 평형, 흡수·방출은 계속 일어남). 받는 에너지가 적으면 더 낮은 온도에서 평형.
   적외선(보이지 않음)은 물결 화살표로 그림. 크기·거리·막대 차이는 과장(화면에 밝힘). 온도는 예시값.
   이 차시에서 다루지 않음: 지구와 달·대기·온실 효과(3차시), 지구 복사 수치, 파장·계산식.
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
bindLab('sc-cup','#cupCv','#cupLog','#cupRe',function(){return WX2.createCup()});
bindLab('sc-mark','#markCv','#markLog','#markRe',function(){return WX2.createMark()});
}catch(e){console.error(e)}

try{
var IRA='#4fb4ff',LMP='#ff7a2a';
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
/* 해 */
function sun(c,x,y,r,t){var g=c.createRadialGradient(x,y,r*.2,x,y,r*2.2);g.addColorStop(0,'rgba(255,214,10,.55)');g.addColorStop(1,'rgba(255,214,10,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r*2.2,0,6.283);c.fill();
  var g2=c.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g2.addColorStop(0,'#fff7c2');g2.addColorStop(1,'#ffb300');c.fillStyle=g2;c.beginPath();c.arc(x,y,r*(1+.015*Math.sin(t*2)),0,6.283);c.fill()}
/* 도는 지구: 빛은 오른쪽(lx>0) 또는 왼쪽에서 */
function earth(c,x,y,r,t,fromRight){c.save();c.beginPath();c.arc(x,y,r,0,6.283);c.clip();
  c.fillStyle='#1d5fa8';c.fillRect(x-r,y-r,2*r,2*r);
  var L=[[-.6,-.45,.34,.22],[.1,-.2,.28,.42],[-.2,.35,.22,.2],[.55,.3,.2,.28],[-.8,.15,.16,.3],[.35,-.62,.3,.12]];
  for(var k=0;k<2;k++)L.forEach(function(q){var u=((q[0]+t*.05+k*2.4)%2.4+2.4)%2.4-1.2;var px=x+u*r,py=y+q[1]*r;var sq=Math.sqrt(Math.max(0,1-u*u));c.fillStyle='#3f8a3a';c.beginPath();c.ellipse(px,py,q[2]*r*sq+2,q[3]*r,0,0,6.283);c.fill()});
  c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.ellipse(x,y-r*.93,r*.6,r*.12,0,0,6.283);c.fill();c.beginPath();c.ellipse(x,y+r*.95,r*.55,r*.1,0,0,6.283);c.fill();
  var sh=c.createLinearGradient(x-r,0,x+r,0);if(fromRight){sh.addColorStop(0,'rgba(0,0,10,.78)');sh.addColorStop(.42,'rgba(0,0,10,.55)');sh.addColorStop(.6,'rgba(0,0,10,0)')}else{sh.addColorStop(.4,'rgba(0,0,10,0)');sh.addColorStop(.58,'rgba(0,0,10,.55)');sh.addColorStop(1,'rgba(0,0,10,.78)')}
  c.fillStyle=sh;c.fillRect(x-r,y-r,2*r,2*r);c.restore();
  c.strokeStyle='rgba(140,200,255,.45)';c.lineWidth=Math.max(3,r*.05);c.beginPath();c.arc(x,y,r*1.02,0,6.283);c.stroke()}
/* 검은 컵(작게) */
function miniCup(c,x,y,k,col){c.save();c.translate(x,y);c.scale(k,k);rr(c,-35,-110,70,110,8,col||'#1b1c1f');rr(c,-41,-120,82,12,5,'#2b2c30');c.fillStyle='rgba(255,255,255,.12)';c.fillRect(-27,-102,8,90);c.restore()}
/* 작은 흡수·방출 막대 */
function miniBars(c,x,y,a,e,w,lab){var U=w*.45,K=w*2.2;rr(c,x,y,U,22,6,'#6b7682');if(a>1e-3)rr(c,x+U+2,y,Math.min(w-U,a*K),22,6,LMP);rr(c,x,y+30,U+e*K,22,6,'#3aa0e8');
  if(lab){label(c,'흡수',x-10,y+18,'#ffd9b0',17,'right',800);label(c,'방출',x-10,y+48,'#bfe6ff',17,'right',800)}}

/* 도입 · 태양과 지구 (지구가 내보내는 것은 아직 그리지 않음) */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1180,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function therm(x,y,h,u,col){rr(c,x-14,y-h,28,h,14,'rgba(255,255,255,.14)');dot(c,x,y+16,24,col);rr(c,x-8,y-h*u,16,h*u+10,8,col);
    for(var k=1;k<=4;k++){c.fillStyle='rgba(255,255,255,.5)';c.fillRect(x+16,y-h*k/5,12,3)}}
  function draw(t){
    c.fillStyle='#050912';c.fillRect(0,0,W,H);sparkles(c,W,H,t*.2,50,'#fff',3);
    sun(c,150,330,110,t);
    /* 햇빛 (흐름) */
    for(var k=0;k<7;k++){var yy=210+k*40,ph=(t*.6+k*.13)%1;c.globalAlpha=.25+.35*Math.abs(Math.sin(t*2+k));c.strokeStyle='#ffd60a';c.lineWidth=4;c.setLineDash([30,26]);c.lineDashOffset=-t*80;c.beginPath();c.moveTo(280,yy);c.lineTo(560,yy+(330-yy)*.25);c.stroke();c.setLineDash([]);c.globalAlpha=1}
    earth(c,700,330,150,t,false);
    label(c,'태양',150,500,'#ffd60a',26,'center',900);label(c,'지구',700,540,'#c8e6ff',26,'center',900);
    if(st>=1)tag(c,'아주 오랫동안 받아 옴',420,140,'#ffd60a',22);
    /* 2단계: 받기만 한다면? 온도계가 끝없이 오름 (가정) */
    if(st===2){var u=.2+.8*((t*.35)%1);therm(1000,560,360,u,'#ff453a');tag(c,'받기만 한다면?',1000,150,'#ff8a80',22);label(c,'끝없이 ↑ ?',1000,640,'#ff8a80',24,'center',900)}
    /* 3단계: 실제로는 그러지 않음 → 컵과 등으로 흉내 */
    if(st>=3){therm(1000,560,360,.45+.01*Math.sin(t*2),'#ff9f0a');label(c,'?',1060,330,'#ffd60a',80,'center',900);label(c,'끝없이 오르지 않았어요',1000,640,'#ffd60a',22,'center',900);
      rr(c,40,580,560,150,18,'rgba(255,255,255,.08)');miniCup(c,470,700,.8);
      c.fillStyle='#8f9aa6';c.beginPath();c.moveTo(240,630);c.lineTo(290,606);c.lineTo(290,694);c.lineTo(240,670);c.closePath();c.fill();c.fillStyle='#ff5a2a';c.beginPath();c.ellipse(286,650,7,40,0,0,6.283);c.fill();
      label(c,'적외선등 = 태양',150,640,'#ffb067',22,'center',900);label(c,'검은 컵 = 지구',150,690,'#c8e6ff',22,'center',900)}
    label(c,'크기·거리 비율 아님',W-20,746,'rgba(255,255,255,.75)',18,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 개념 · 모든 물체는 복사 에너지를 방출·흡수 (얼음 포함) */
(function(){
  var cv=$('#allCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  /* [이름, x, 온도(℃, 예시), 그리기] */
  var OB=[['얼음',150,-5],['실온의 컵',410,25],['따뜻한 물',670,60],['켜진 적외선등',940,400]];
  function obj(i,x,y,ir){var T=OB[i][2],col=ir?WX2.irCol(i===3?1:WX2.irU(T)):null;
    if(i===0){c.fillStyle=col||'rgba(200,235,255,.9)';c.beginPath();c.moveTo(x-55,y-90);c.lineTo(x+45,y-100);c.lineTo(x+60,y-5);c.lineTo(x-50,y);c.closePath();c.fill();if(!ir){c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=3;c.beginPath();c.moveTo(x-30,y-70);c.lineTo(x-10,y-80);c.stroke()}}
    else if(i===1)miniCup(c,x,y,1,col||'#1b1c1f');
    else if(i===2){rr(c,x-45,y-95,90,95,10,col||'rgba(255,255,255,.22)');if(!ir){rr(c,x-41,y-70,82,66,8,'rgba(100,170,255,.55)');for(var k=0;k<3;k++){c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=3;c.beginPath();c.moveTo(x-14+k*14,y-110);c.quadraticCurveTo(x-24+k*14,y-130,x-14+k*14,y-150);c.stroke()}}}
    else{c.fillStyle=col||'#8f9aa6';c.beginPath();c.moveTo(x-50,y-50);c.lineTo(x+10,y-85);c.lineTo(x+10,y+5);c.lineTo(x-50,y-30);c.closePath();c.fill();c.fillStyle=ir?'#fff':'#ff5a2a';c.beginPath();c.ellipse(x+6,y-40,8,42,0,0,6.283);c.fill()}
  }
  function draw(t){
    c.fillStyle=st===2?WX2.irCol(.04):'#0c1824';c.fillRect(0,0,W,H);
    var Y=380,ir=st===2;
    for(var i=0;i<4;i++){var x=OB[i][1];
      /* 방출 화살표: 1단계부터, 2단계부터 온도에 따라 굵기·길이 다름 */
      if(st>=1){var T=OB[i][2],e=st>=2?Math.min(2.4,WX2.E(T)):1,len=st>=2?40+e*34:70,w=st>=2?2+e*2.2:4;
        [[-1,-1],[0,-1.2],[1,-1]].forEach(function(v,j){var L=Math.hypot(v[0],v[1]),sx=x+v[0]*30,sy=Y-110;wave_(sx,sy,sx+v[0]/L*len,sy+v[1]/L*len,IRA,w,t*6+j+i)})}
      obj(i,x,Y,ir);
      label(c,OB[i][0],x,Y+44,'#f5f5f7',24,'center',900);
      if(st===2)label(c,i===3?'매우 뜨거움':(i===0?'차가움':i===1?'미지근함':'따뜻함'),x,Y+76,'#c8d2dc',20,'center',700);
    }
    if(st===1)tag(c,'얼음도 내보내요!',150,140,'#64d2ff',24);
    if(st===2){WX2.irLegend(c,40,90,260);label(c,'적외선 카메라로 본 모습(색은 예시)',W-20,40,'rgba(255,255,255,.8)',20,'right',700)}
    /* 3단계 이후: 등이 내보낸 복사를 다른 물체가 흡수 */
    if(st>=3){c.globalAlpha=.9;[670,410,150].forEach(function(x,j){for(var k=0;k<2;k++)wave_(x+200,Y-62+k*26,x+64,Y-56+k*22,LMP,4,t*6+j+k)});c.globalAlpha=1;
      tag(c,'다른 물체가 내보낸 것을 흡수',560,560,'#ffb067',22)}
    if(st>=4){rr(c,40,600,1040,140,18,'rgba(255,255,255,.07)');
      miniBars(c,180,620,.12,.03,220,true);label(c,'흡수 > 방출 → 온도 ↑',290,708,'#ffb067',22,'center',900);
      miniBars(c,700,620,0,.06,220,true);label(c,'흡수 < 방출 → 온도 ↓',810,708,'#8fd0ff',22,'center',900);
      label(c,'(막대 길이는 예시)',1070,734,'rgba(255,255,255,.6)',16,'right',600)}
    if(st<2)label(c,'파란 물결: 내보내는 복사 · 주황 물결: 등에서 오는 복사',20,40,'rgba(255,255,255,.75)',19,'left',600);
  }
  function wave_(a,b,x,y,col,w,ph){WX2.wave(c,a,b,x,y,col,w,ph,5)}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-all',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 개념 · 복사 평형 (20 cm·40 cm 예시 그래프와 그때의 막대) */
(function(){
  var cv=$('#eqCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  var GX0=110,GX1=1080,GY0=470,GY1=90,TM=30,T0=23,T1=33;
  function gx(m){return GX0+(GX1-GX0)*m/TM}function gy(T){return GY0-(GY0-GY1)*(T-T0)/(T1-T0)}
  function Tc(d,m){return 25+(WX2.Teq(d)-25)*(1-Math.exp(-m/6))}
  function curve(d,col,dash,w){c.save();c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';if(dash)c.setLineDash(dash);c.beginPath();for(var m=0;m<=30.01;m+=.25){var x=gx(m),y=gy(Tc(d,m));if(m)c.lineTo(x,y);else c.moveTo(x,y)}c.stroke();c.restore()}
  function draw(t){
    c.fillStyle='#0c1824';c.fillRect(0,0,W,H);
    c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=1;for(var T=T0+1;T<=T1;T++){c.beginPath();c.moveTo(GX0,gy(T));c.lineTo(GX1,gy(T));c.stroke()}
    c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=2;c.beginPath();c.moveTo(GX0,GY1-10);c.lineTo(GX0,GY0);c.lineTo(GX1,GY0);c.stroke();
    for(T=T0+1;T<=T1;T+=2)label(c,String(T),GX0-12,gy(T)+7,'#c8d2dc',20,'right',600);
    for(var m=0;m<=TM;m+=6)label(c,String(m),gx(m),GY0+30,'#c8d2dc',20,'center',600);
    label(c,'온도(℃)',GX0-70,GY1-22,'#c8d2dc',20,'left',700);label(c,'시간(분)',GX1,GY0+58,'#c8d2dc',20,'right',700);
    /* 구간 강조 */
    var seg=st===1?[0,6]:st===2?[6,15]:st>=3?[18,30]:null;
    if(seg){rr(c,gx(seg[0]),GY1,gx(seg[1])-gx(seg[0]),GY0-GY1,0,st===3||st===4?'rgba(48,209,88,.14)':'rgba(255,159,67,.14)')}
    curve(20,'#ffd60a',null,5);label(c,'20 cm',gx(30)-6,gy(Tc(20,30))-14,'#ffd60a',22,'right',900);
    if(st>=4){curve(40,'#d9a5ff',[14,8],5);label(c,'40 cm',gx(30)-6,gy(Tc(40,30))-14,'#d9a5ff',22,'right',900)}
    /* 막대: 단계에 맞는 때 */
    var d=20,mm=seg?seg[0]+((t*.5)%1)*(seg[1]-seg[0]):null;if(st===3)mm=18+((t*.3)%1)*12;
    if(mm!=null){var T1_=Tc(20,mm);dot(c,gx(mm),gy(T1_),10,'#fff');
      var X0=200,U=200,K=900,yb=540,e=U+(WX2.E(T1_)-1)*K,a1=WX2.L(20)*K;
      label(c,'흡수',40,yb+30,'#ffd9b0',24,'left',800);rr(c,X0,yb,U,40,8,'#6b7682');label(c,'주변에서',X0+U/2,yb+28,'#fff',19,'center',700);rr(c,X0+U+2,yb,a1,40,8,LMP);label(c,'등에서',X0+U+2+a1/2,yb+28,'#1d1d1f',19,'center',800);
      label(c,'방출',40,yb+90,'#bfe6ff',24,'left',800);rr(c,X0,yb+60,e,40,8,'#3aa0e8');label(c,'컵에서 나감',X0+Math.min(e,260)/2,yb+88,'#fff',19,'center',700);
      var s=st===1?'흡수 > 방출 → 온도 오름':st===2?'방출이 늘어 차이가 줄어요 → 천천히 오름':'흡수 = 방출 → 온도 일정 (복사 평형)';
      label(c,s,40,700,st>=3?'#7cf29a':'#ffb067',28,'left',900);
      if(st>=3)label(c,'흡수·방출은 멈추지 않아요',1080,700,'#7cf29a',22,'right',800)}
    if(st>=4){var ya=gy(Tc(40,26));tag(c,'흡수가 적어 더 낮은 온도에서 평형',gx(16),ya+40,'#d9a5ff',21)}
    label(c,'예시값 · 막대 차이 과장',1080,40,'rgba(255,255,255,.7)',18,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-eq',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 표지 모션: 오른쪽 위의 태양 빛을 받는 지구 (화살표·숫자 없음). 지구 그림은 6차시 표지와 같은 것 */
var GLOBE=new Image();GLOBE.src='../../assets/img/earth-globe.png';
function globeLit(c,x,y,r,t){if(!(GLOBE.complete&&GLOBE.naturalWidth)){earth(c,x,y,r,t,true);return}
  c.drawImage(GLOBE,x-r,y-r,2*r,2*r);c.save();c.beginPath();c.arc(x,y,r,0,6.283);c.clip();var sh=c.createLinearGradient(x-r,0,x+r,0);sh.addColorStop(0,'rgba(0,0,10,.78)');sh.addColorStop(.42,'rgba(0,0,10,.55)');sh.addColorStop(.6,'rgba(0,0,10,0)');c.fillStyle=sh;c.fillRect(x-r,y-r,2*r,2*r);c.restore();
  c.strokeStyle='rgba(140,200,255,.45)';c.lineWidth=r*.05;c.beginPath();c.arc(x,y,r*1.02,0,6.283);c.stroke()}
COVER=function(c,W,H,t){
  c.fillStyle='#03060f';c.fillRect(0,0,W,H);
  for(var i=0;i<80;i++){var a=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1),b=(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1);c.globalAlpha=.2+.6*Math.abs(Math.sin(t*1.1+i));dot(c,a*W,b*H,1.2+((i*13)%3),'#fff')}c.globalAlpha=1;
  sun(c,1930,150,170,t);
  var g=c.createLinearGradient(1900,150,1300,520);g.addColorStop(0,'rgba(255,214,10,.16)');g.addColorStop(1,'rgba(255,214,10,0)');c.fillStyle=g;c.beginPath();c.moveTo(1900,40);c.lineTo(1250,330);c.lineTo(1350,760);c.lineTo(1920,330);c.closePath();c.fill();
  globeLit(c,1380,500,250,t);
};

/* 정리 카드 */
function endGraph(c,w,h,list,t){rr(c,0,0,w,h,16,'#0c1824');var X0=46,X1=w-24,Y0=h-36,Y1=30;
  c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.beginPath();c.moveTo(X0,Y1);c.lineTo(X0,Y0);c.lineTo(X1,Y0);c.stroke();
  label(c,'온도',X0+6,Y1+4,'#c8d2dc',16,'left',700);label(c,'시간',X1,Y0+26,'#c8d2dc',16,'right',700);
  list.forEach(function(q){c.save();c.strokeStyle=q[1];c.lineWidth=5;if(q[2])c.setLineDash(q[2]);c.beginPath();for(var m=0;m<=30;m+=.5){var T=25+(WX2.Teq(q[0])-25)*(1-Math.exp(-m/6)),x=X0+(X1-X0)*m/30,y=Y0-(Y0-Y1)*(T-24)/(42-24)*1.0;if(m)c.lineTo(x,y);else c.moveTo(x,y)}c.stroke();c.restore()});
  return {X0:X0,X1:X1,Y0:Y0,Y1:Y1}}
END=[
  /* ① 흡수 > 방출 → 온도 오름 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');miniCup(c,110,250,1.1);
    for(var k=0;k<3;k++)WX2.wave(c,10,150+k*26,68,160+k*20,LMP,5,t*6+k,4);
    var ph=(t*.25)%1,u=.25+.6*ph;rr(c,300,60,30,200,15,'rgba(255,255,255,.14)');rr(c,306,260-200*u,18,200*u,9,'#ff9f0a');dot(c,315,268,20,'#ff9f0a');
    miniBars(c,380,110,.16,.04,100,false);label(c,'흡수',380,98,'#ffd9b0',18,'left',800);label(c,'방출',380,186,'#bfe6ff',18,'left',800);
    label(c,'온도 ↑',w-20,h-24,'#ffb067',22,'right',900)},
  /* ② 흡수 = 방출 → 복사 평형 */
  function(c,w,h,t){var g=endGraph(c,w,h,[[20,'#ffd60a']],t);
    rr(c,g.X0+(g.X1-g.X0)*.6,g.Y1,(g.X1-g.X0)*.4,g.Y0-g.Y1,0,'rgba(48,209,88,.16)');
    var A=g.X0+(g.X1-g.X0)*.62;miniBars(c,A,g.Y0-66,.08,.08,90,false);
    label(c,'흡수 = 방출',g.X1-6,g.Y1+30,'#7cf29a',20,'right',900);c.globalAlpha=.8+.2*Math.sin(t*3);label(c,'온도 일정',g.X1-6,g.Y1+62,'#7cf29a',20,'right',900);c.globalAlpha=1},
  /* ③ 받는 에너지가 적으면 더 낮은 온도에서 평형 */
  function(c,w,h,t){var g=endGraph(c,w,h,[[10,'#ff9f0a'],[20,'#ffd60a'],[40,'#d9a5ff',[12,8]]],t);
    var Y=function(d){return g.Y0-(g.Y0-g.Y1)*(WX2.Teq(d)-24)/18};
    label(c,'10 cm',g.X1-4,Y(10)-10,'#ff9f0a',18,'right',900);label(c,'20 cm',g.X1-4,Y(20)-10,'#ffd60a',18,'right',900);label(c,'40 cm',g.X1-4,Y(40)+24,'#d9a5ff',18,'right',900);
    label(c,'멀수록 낮은 온도에서 평형',g.X0+12,g.Y1+40,'#f5f5f7',18,'left',800)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(2,function(c,w,h,t){EndFx.flow(c,[[0.093*w,0.833*h],[0.190*w,0.561*h],[0.316*w,0.334*h],[0.527*w,0.192*h],[0.738*w,0.157*h],[0.945*w,0.143*h]],t,3,'#ffc060');EndFx.flow(c,[[0.093*w,0.833*h],[0.211*w,0.697*h],[0.380*w,0.613*h],[0.633*w,0.585*h],[0.945*w,0.578*h]],t,3,'#ffe860');EndFx.flow(c,[[0.093*w,0.840*h],[0.253*w,0.777*h],[0.527*w,0.749*h],[0.945*w,0.742*h]],t,3,'#e0b8ff')});
