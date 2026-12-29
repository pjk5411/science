/* 날씨와 기후 변화 9차시 「강수」 · 장면 그림과 실험 연결
   실험: wx9-core.js 의 WX9.createWarm (병합) · createCold (빙정) · createMelt (0 ℃ 높이) · createOrder (순서 카드) · createHail (도전 · 우박)
   과학 약속: 구름은 공기보다 가벼워서 뜨는 것이 아니다. 작은 물방울은 아주 천천히 떨어지고 상승 기류가 받쳐 구름에 머문다.
   구름 속 물방울·얼음 알갱이가 커져 무거워지면 떨어진다(강수). 따뜻한 구름: 물방울끼리 부딪쳐 합쳐짐(병합설).
   차가운 구름: 물방울에서 증발한 수증기가 얼음 알갱이에 달라붙어 커짐(빙정설). 떨어지다 녹으면 비, 녹지 않으면 눈.
   정성적으로만 다룸(크기·속도 숫자 없음). 빗방울은 눈물 모양으로 그리지 않음. 크기·개수는 과장(화면에 밝힘).
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 .80으로 줄인 만큼 그림 속 글자(30px 이하)는 ×1.3 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.3):n)+'px'}))}});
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
  return core;
}
bindLab('sc-warm','#warmCv','#warmLog','#warmRe',function(){return WX9.createWarm()});
bindLab('sc-cold','#coldCv','#coldLog','#coldRe',function(){return WX9.createCold()});
bindLab('sc-melt','#meltCv','#meltLog','#meltRe',function(){return WX9.createMelt()});
bindLab('sc-order','#orderCv','#orderLog','#orderRe',function(){return WX9.createOrder()});
bindLab('sc-ch-hail','#hailCv','#hailLog','#hailRe',function(){return WX9.createHail()});
}catch(e){console.error(e)}

try{
var DRP=WX9.drop,FLK=WX9.flake;
var CLOUD9S_IMG=new Image();CLOUD9S_IMG.src='../../assets/img/cloud.png';
function cloudG(c,x,y,w,h,col){c.fillStyle=col;c.beginPath();c.roundRect(x,y+h*.3,w,h*.7,h*.3);c.fill();var n=Math.max(3,Math.round(w/130));for(var i=0;i<n;i++){c.beginPath();c.arc(x+w*(i+.5)/n,y+h*.35,h*(.32+.08*(i%2)),0,6.283);c.fill()}}
/* 빗줄기: 시드 고정 난수(mulberry32)로 자리를 한 번만 정해 고른 분포 (i*.618, i*.377 격자점 대각선 띠 제거) */
function rainLines(c,x0,x1,y0,y1,t,n,col){c.strokeStyle=col||'rgba(180,215,255,.7)';c.lineWidth=3;c.lineCap='round';var r=seedRnd(9151),a=[];for(var i=0;i<n;i++)a.push([r(),r()]);for(i=0;i<n;i++){var x=x0+a[i][0]*(x1-x0),y=y0+a[i][1]*(y1-y0);c.beginPath();c.moveTo(x,y);c.lineTo(x-4,y+26);c.stroke()}}
/* ---- 2026-12-29: 구름 모양 통일(cloud.png) · 빗줄기 고른 랜덤 분포 ----
   (i*.618, i*.377) 격자점을 쓰면 점들이 대각선 띠로 줄을 서므로, 시드 고정 난수로 자리를 한 번만 정해 둔다. */
function seedRnd(seed){var s=seed>>>0;return function(){s=(s+0x6D2B79F5)>>>0;var t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
/* cloud.png 를 상자에 비율을 지켜 맞춰 그리고, 비구름은 어두운 톤을 캐시해 입힌다 (dark: 0~1) */
var _ctone={};
function cloudTone(k){if(!(CLOUD9S_IMG.complete&&CLOUD9S_IMG.naturalWidth))return null;var b=Math.round(k*100);if(!_ctone[b]){var cv=document.createElement('canvas');cv.width=CLOUD9S_IMG.naturalWidth;cv.height=CLOUD9S_IMG.naturalHeight;var x=cv.getContext('2d');x.drawImage(CLOUD9S_IMG,0,0);if(b>0){x.globalCompositeOperation='source-atop';x.fillStyle='rgba(22,32,52,'+(b/100)+')';x.fillRect(0,0,cv.width,cv.height)}_ctone[b]=cv}return _ctone[b]}
function cloudPic(c,x,y,w,h,dark,alpha){var im=cloudTone(dark||0);if(!im)return false;var s=Math.min(w/im.width,h/im.height),dw=im.width*s,dh=im.height*s;c.save();if(alpha!=null)c.globalAlpha=alpha;c.drawImage(im,x+(w-dw)/2,y+h-dh,dw,dh);c.restore();return true}
/* 빗줄기 1종: 고른 랜덤 분포(시드 고정) · 수직에서 아주 살짝 기운 바람 */
var RAIN_T=-.14;
function makeRain(seed,n,x0,x1,spd){var r=seedRnd(seed),a=[];for(var i=0;i<n;i++)a.push({x:x0+r()*(x1-x0),p:r(),v:(.62+r()*.6)*(spd||280),len:20+r()*16,lw:2+r()*1.1,al:.26+r()*.32});return a}
function drawRain(c,t,rain,x0,x1,y0,y1){var H=y1-y0,mid=(y0+y1)/2;rain.forEach(function(d){var y=y0+((d.p+t*d.v/H)%1)*(H+60)-30,x=d.x+RAIN_T*(y-mid);c.strokeStyle='rgba(178,214,255,'+d.al+')';c.lineWidth=d.lw;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(x+RAIN_T*d.len,y+d.len);c.stroke()})}
var RAIN_COVER=makeRain(9109,150,0,1920,330);
var RAIN_INTRO=makeRain(4102,52,20,900,250);

/* 도입 · 구름 속을 크게 보면 (자라는 단서 없음) */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  var r0=seedRnd(7731);var P=[];for(var i=0;i<60;i++)P.push([r0(),r0(),3+((i*7)%4)*.5]);
  function draw(t){
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1b2230');g.addColorStop(1,'#46505e');c.fillStyle=g;c.fillRect(0,0,W,H);
    drawRain(c,t,RAIN_INTRO,16,900,250,700);
    cloudPic(c,0,0,600,258,.58,.98);cloudPic(c,300,26,520,238,.70,.96);
    c.fillStyle='#3c5a32';c.fillRect(0,700,W,60);
    label(c,'비 오는 날의 구름',40,322,'#e5e5ea',26,'left',800);
    if(st>=1){
      /* 돋보기: 구름 속 확대 */
      var mx=870,my=390,mr=190;c.save();c.beginPath();c.arc(mx,my,mr,0,6.283);c.fillStyle='#202a38';c.fill();c.clip();
      P.forEach(function(p,i){var x=mx-mr+p[0]*2*mr+Math.sin(t*.8+i)*4,y=my-mr+p[1]*2*mr+Math.cos(t*.7+i)*3;if(i%7===0&&st>=1)FLK(c,x,y,p[2]*2,'rgba(240,248,255,.9)',t*.2+i);else DRP(c,x,y,p[2])});
      c.restore();c.strokeStyle='#c8d2dc';c.lineWidth=10;c.beginPath();c.arc(mx,my,mr,0,6.283);c.stroke();c.lineWidth=18;c.lineCap='round';c.beginPath();c.moveTo(mx-mr*.72,my+mr*.72);c.lineTo(mx-mr*1.05,my+mr*1.05);c.stroke();
      c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=3;c.setLineDash([8,6]);c.beginPath();c.moveTo(560,170);c.lineTo(mx-mr*.6,my-mr*.8);c.stroke();c.setLineDash([]);
      tag(c,'구름 속 (크게 확대)',mx,my+mr+44,'#dbeeff',24);
    }
    if(st>=3){c.globalAlpha=.6+.4*Math.sin(t*3);label(c,'?',700,560,'#ffd60a',110,'center',900);c.globalAlpha=1}
    label(c,'확대 그림 · 크기 비율 아님',W-20,H-14,'rgba(255,255,255,.75)',20,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 개념 · 작은 물방울은 왜 머물까 · 커져야 떨어진다 */
(function(){
  var cv=$('#sizeCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function draw(t){
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#141c2a');g.addColorStop(1,'#33404f');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.fillStyle='#3c5a32';c.fillRect(0,690,W,70);
    /* 왼쪽: 구름 물방울 */
    cloudPic(c,16,64,548,296,.52,.98);label(c,'구름 물방울',280,46,'#dbeeff',26,'center',800);
    var y1=st>=2?210+Math.sin(t*1.2)*8:Math.min(600,180+((t*14)%420));
    if(st>=2){for(var i=0;i<4;i++){var x=110+i*110,p=(t*.4+i*.25)%1,y=330-p*220;c.globalAlpha=.6;arrow(c,x,y+40,x,y,'#ffd60a',5);c.globalAlpha=1}tag(c,'상승 기류가 받쳐요',280,400,'#ffe680',22)}
    if(st>=1){DRP(c,280,y1,10);arrow(c,320,y1-10,320,y1+34,'#7cc8ff',3);tag(c,'아주 천천히 떨어짐',420,y1+8,'#bfe3ff',20)}
    /* 오른쪽: 빗방울 */
    if(st>=3){label(c,'빗방울',820,92,'#bfe3ff',26,'center',800);var y2=120+((t*240)%500);DRP(c,820,y2,34);arrow(c,880,y2-20,880,y2+80,'#7cc8ff',7);tag(c,'빨리 떨어짐',960,y2+20,'#bfe3ff',22);
      tag(c,'구름 물방울보다 훨씬 커요',590,650,'#ffd60a',24)}
    if(st>=4){c.globalAlpha=.85;tag(c,'커져서 무거워지면 → 땅으로 떨어짐 = 강수',560,730,'#30d158',26);c.globalAlpha=1}
    label(c,'크기 차이는 실제가 훨씬 커요 · 그림 비율 아님',W-20,30,'rgba(255,255,255,.75)',16,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-size',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 개념 · 두 가지 강수 과정 */
(function(){
  var cv=$('#conceptCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function panel(x0,cold,t){
    var w=530;rr(c,x0,20,w,720,20,'#0f1826');
    if(CLOUD9S_IMG.complete&&CLOUD9S_IMG.naturalWidth){c.save();c.globalAlpha=.34;c.drawImage(CLOUD9S_IMG,x0+20,60,w-40,420);c.restore()}
    else cloudG(c,x0+20,60,w-40,420,'rgba(200,210,224,.16)');
    label(c,cold?'차가운 구름 · 빙정설':'따뜻한 구름 · 병합설',x0+w/2,58,cold?'#dbeeff':'#ffd2a8',26,'center',800);
    var cx=x0+w/2;
    if(!cold){
      if(st>=1){[[cx-140,200,4],[cx-60,260,6],[cx+80,180,5],[cx+150,280,4],[cx-150,330,5],[cx+40,330,4]].forEach(function(d){DRP(c,d[0],d[1],d[2]*1.8)});tag(c,'크고 작은 물방울',cx,420,'#bfe3ff',20)}
      if(st>=2){var p=(t*.5)%1,y=200+p*130,R=12+p*8;DRP(c,cx,y,R,'#7cc8ff','#ffd60a');DRP(c,cx+6,y+R+14-p*10,7*(1-p)+1);tag(c,'부딪쳐 합쳐짐',cx+150,y,'#ffd60a',20)}
      if(st>=3){var y2=500+((t*.8)%1)*170;DRP(c,cx,y2,20);arrow(c,cx+40,y2-10,cx+40,y2+40,'#7cc8ff',5);tag(c,'커진 물방울 → 비',cx-10,720,'#7cc8ff',22)}
    }else{
      var top=90,z=310;c.setLineDash([8,6]);c.strokeStyle='#ff9f0a';c.lineWidth=3;c.beginPath();c.moveTo(x0+20,z);c.lineTo(x0+w-20,z);c.stroke();c.setLineDash([]);label(c,'0 ℃',x0+w-30,z-10,'#ff9f0a',20,'right',800);
      if(st>=1){[[cx-150,140],[cx+130,130],[cx-40,110]].forEach(function(d,i){FLK(c,d[0],d[1],9,'#fff',t*.2+i)});[[cx-140,230],[cx+150,250],[cx+70,200],[cx-70,270]].forEach(function(d){DRP(c,d[0],d[1],8)});tag(c,'얼음 알갱이 + 물방울',cx,170,'#dbeeff',20)}
      if(st>=2){var k=(t*.5)%1;FLK(c,cx,230,10+k*12,'#fff',t*.3);[[cx-110,200],[cx+110,220],[cx-90,280]].forEach(function(d){for(var j=0;j<3;j++){var q=(k+j/3)%1;dot(c,d[0]+(cx-d[0])*q,d[1]+(230-d[1])*q,2.4,'rgba(170,220,255,.9)')}});tag(c,'수증기가 얼음 알갱이에 붙음',cx,345,'#bfe3ff',20)}
      if(st>=3){var y3=400+((t*.6)%1)*130;FLK(c,cx-110,y3,16,'#fff',t);label(c,'안 녹으면 눈',cx-110,600,'#fff',22,'center',800);
        var m=Math.min(1,((t*.6)%1)*1.6);if(m<1)FLK(c,cx+110,y3,16*(1-m)+3,'#fff',t);else DRP(c,cx+110,y3,10);label(c,'녹으면 비',cx+110,600,'#7cc8ff',22,'center',800);
        tag(c,'커져 무거워지면 떨어짐',cx,690,'#30d158',20)}
    }
  }
  function draw(t){c.fillStyle='#070b12';c.fillRect(0,0,W,H);panel(15,false,t);panel(575,true,t);label(c,'모형 · 크기는 크게 그림',W-24,H-8,'rgba(255,255,255,.7)',16,'right',600)}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-concept',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 모형 만들기 · 솜 모형 예시 그림 (모둠마다 자유롭게) */
(function(){
  var cv=$('#modelCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H);
  c.fillStyle='#f3efe6';c.fillRect(0,0,W,H);rr(c,30,30,W-60,H-60,18,'#fffdf7');
  function cotton(x,y,w,h){var r=seedRnd(x+y),cols=6,rows=6,dx=w/cols,dy=h/rows;for(var i=0;i<cols*rows;i++){var cx=x+(i%cols+.5+(r()-.5)*.85)*dx,cy=y+(Math.floor(i/cols)+.5+(r()-.5)*.85)*dy,rad=26+r()*12;c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(cx,cy,rad,0,6.283);c.fill();c.strokeStyle='rgba(180,180,190,.35)';c.lineWidth=1.5;c.stroke()}}
  cotton(90,80,400,360);cotton(620,80,400,360);
  label(c,'따뜻한 구름',290,500,'#c25a1a',28,'center',800);label(c,'차가운 구름',820,500,'#1a5fa8',28,'center',800);
  [[160,180],[300,260],[400,160],[220,340],[360,380]].forEach(function(d,i){dot(c,d[0],d[1],8+(i%3)*4,'#4aa3f0')});arrow(c,240,170,290,240,'#c25a1a',5);
  [[700,130],[860,150],[960,120]].forEach(function(d,i){FLK(c,d[0],d[1],14,'#8bb8e8',i)});c.setLineDash([10,8]);c.strokeStyle='#e07b00';c.lineWidth=4;c.beginPath();c.moveTo(620,330);c.lineTo(1020,330);c.stroke();c.setLineDash([]);label(c,'0 ℃',1010,320,'#e07b00',22,'right',800);
  [[700,240],[900,260],[820,200]].forEach(function(d){dot(c,d[0],d[1],9,'#4aa3f0')});arrow(c,880,250,840,215,'#1a5fa8',4);
  rainLines(c,160,420,560,700,0,12,'#4aa3f0');[[700,600],[780,650],[860,590]].forEach(function(d,i){FLK(c,d[0],d[1],14,'#8bb8e8',i)});[[920,610],[980,660]].forEach(function(d){dot(c,d[0],d[1],7,'#4aa3f0')});
  label(c,'예시일 뿐이에요 · 모둠마다 자유롭게 만들어요',W/2,H-50,'#6e6e73',24,'center',700);
})();

/* 표지 모션: 비구름(cloud.png) 아래로 화면 전체에 고른 빗줄기가 내린다 (빗줄기 1종) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#141a24');g.addColorStop(1,'#3a4452');c.fillStyle=g;c.fillRect(0,0,W,H);
  drawRain(c,t,RAIN_COVER,0,W,-40,H+40);
  cloudPic(c,800,18,790,336,.64,.98);cloudPic(c,1216,84,700,304,.74,.96);
};

/* 정리 카드 */
END=[
  /* ① 강수: cloud.png 구름 아래에서 물방울이 커져 깔끔하게 떨어진다 */
  function(c,w,h,t){
    rr(c,0,0,w,h,16,'#0c1824');
    cloudPic(c,w/2-170,2,340,168,.54,.97);
    var T=3.2,u=(t%T)/T,cx=w*.5,cy=136;
    if(u<.42){
      var k=sm(u/.42),R=4.5+10.5*k,y=cy+4+18*k;
      [1,-1].forEach(function(sg,i){if(k<.98)DRP(c,cx+sg*((30+14*i)*(1-k)+4),cy+10+(i?4:0)*(1-k),4.2-1.2*k,'#a9dcff')});
      DRP(c,cx,y,R);
    }else if(u<.80){
      var k2=(u-.42)/.38,R=15,y=cy+22+k2*k2*(230-(cy+22));
      c.strokeStyle='rgba(160,210,255,'+(.5*(1-k2))+')';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(cx,y-R-8);c.lineTo(cx,y-R-8-18*(.4+k2));c.stroke();
      DRP(c,cx,y,R);
    }else{
      var p=(u-.80)/.20;
      c.strokeStyle='rgba(160,210,255,'+(1-p)+')';c.lineWidth=3;c.beginPath();c.ellipse(cx,246,10+32*p,4+6*p,0,0,6.2832);c.stroke();
      c.globalAlpha=1-p;DRP(c,cx,230,15);c.globalAlpha=1;
    }
    label(c,'커져야 떨어진다',w/2,h-14,'#30d158',22,'center',800);
  },
  /* ② 병합설: 크고 작은 물방울이 부드럽게 다가와 부딪힌 뒤 잔물결·반짝임과 함께 하나로 합쳐진다 (루프) */
  function(c,w,h,t){
    rr(c,0,0,w,h,16,'#0c1824');
    var T=3.6,u=(t%T)/T,cx=w*.5,cy=h*.42,r1=13,r2=24,Rm=Math.cbrt(r1*r1*r1+r2*r2*r2),tA=.42,tB=.60;
    var fade=sm(u/.07)*(1-sm((u-.93)/.07)),bob=2.5*Math.sin(t*2.2);
    c.save();c.globalAlpha=fade;
    if(u<tA){
      var k=sm(u/tA),x1=cx-(r1+r2)/2-92*(1-k),x2=cx+(r1+r2)/2+92*(1-k);
      c.globalAlpha=fade*.4;DRP(c,x1+34,cy+bob,1.6,'#bfe3ff');DRP(c,x2-32,cy+bob,1.6,'#bfe3ff');c.globalAlpha=fade;
      DRP(c,x1,cy+bob,r1,'#a9dcff');DRP(c,x2,cy+bob,r2);
    }else if(u<tB){
      var p=(u-tA)/(tB-tA);
      for(var j=0;j<3;j++){var q=Math.max(0,p-j*.14);if(q<=0)continue;var r0=8+44*q;c.strokeStyle='rgba(160,215,255,'+(.8*(1-q))+')';c.lineWidth=3-1.2*q;c.beginPath();c.ellipse(cx,cy,r0*1.25,r0,0,0,6.2832);c.stroke()}
      for(var s=0;s<8;s++){var a=s*Math.PI/4+.35,d=16+40*p;dot(c,cx+Math.cos(a)*d,cy+Math.sin(a)*d,3.2*(1-p)+.7,'rgba(255,255,255,'+(1-p)+')')}
      DRP(c,cx,cy,Rm*(1+.10*Math.sin(p*Math.PI)));
    }else{
      var p2=(u-tB)/(1-tB);DRP(c,cx,cy+bob,Rm);
      if(p2<.45){var q2=p2/.45;dot(c,cx-Rm*.55,cy+bob-Rm*.55,3.4*(1-q2),'rgba(255,255,255,'+(1-q2)+')')}
    }
    c.restore();
    label(c,'부딪쳐 합쳐짐',w/2,h-20,'#ffd2a8',22,'center',800);
  },
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');FLK(c,w*.5,h*.38,18+6*Math.sin(t),'#fff',t*.3);[[w*.22,h*.3],[w*.78,h*.35]].forEach(function(d){for(var j=0;j<3;j++){var q=(t*.5+j/3)%1;dot(c,d[0]+(w*.5-d[0])*q,d[1]+(h*.38-d[1])*q,3,'rgba(170,220,255,.9)')}DRP(c,d[0],d[1],8)});
    label(c,'안 녹으면 눈',w*.28,h-22,'#fff',20,'center',800);label(c,'녹으면 비',w*.74,h-22,'#7cc8ff',20,'center',800)}
];
}catch(e){console.error(e)}
runScenes();
