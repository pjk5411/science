/* 날씨와 기후 변화 10차시 「기압과 바람」 · 장면 그림과 실험 연결
   실험: wx10-core.js 의 WX10.createHemi(반구 떼기) · createBaro(산에 오른 토리첼리) · createTank(모래와 물 데우기) · createCoast(바닷가의 하루)
   과학 약속: 기압 = 공기가 일정한 넓이를 누르는 힘, 모든 방향으로 작용. 1기압 = 수은 기둥 76 cm ≈ 1013 hPa.
   높이 오를수록 위에 쌓인 공기가 줄어 기압이 낮아짐(약 5.5 km에서 절반). 바람은 기압이 높은 곳 → 낮은 곳.
   바람 이름은 불어오는 쪽: 해풍(낮, 바다 → 육지) · 육풍(밤, 육지 → 바다).
   대순환 연결 카드는 「공기가 올라가는 곳 = 땅 가까이 기압 낮음 / 내려오는 곳 = 높음」까지만(고기압·저기압 이름, 전향력은 13차시·도전).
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
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center';e.textContent='— 처음으로 —';log.appendChild(e)}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  core.draw(c);
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s,instant){if(onStep)onStep(core,s,instant);core.draw(c)}});
  return core;
}
/* 정답 단계에서만 정답 그림을 켜고, 그 앞 단계로 돌아가면 그 단계가 켠 것만 다시 끔 */
function byStep(at){var mine=false;return function(core,s){var i=core.info();if(s>=at){if(!i.reveal){core.reveal(1);mine=true}}else if(mine){core.reveal(0);mine=false}}}
bindLab('sc-hemi','#hemiCv','#hemiLog','#hemiRe',function(){return WX10.createHemi()},byStep(2));
bindLab('sc-baro','#baroCv','#baroLog','#baroRe',function(){return WX10.createBaro()},byStep(2));
bindLab('sc-tank','#tankCv','#tankLog','#tankRe',function(){return WX10.createTank()},byStep(2));
bindLab('sc-coast','#coastCv','#coastLog','#coastRe',function(){return WX10.createCoast()},byStep(2));
}catch(e){console.error(e)}

try{
/* AI 일러스트 PNG (assets/img): 눈 덮인 산 · 과자 봉지 · 가게 */
var MTN10_IMG=new Image();MTN10_IMG.src='../../assets/img/mountain.png';
var SNACK10_IMG=new Image();SNACK10_IMG.src='../../assets/img/snack-bag.png';
var STORE10_IMG=new Image();STORE10_IMG.src='../../assets/img/store.png';
var LOWC='#ffb340',HIC='#64d2ff',WARM='#ff9f0a';
/* 공기 기둥 입자 자리: 시드 고정 난수(mulberry32) — 격자점 대각선 줄 대신 고른 랜덤 분포 */
var rng10=(function(){var s=1017;return function(){s=(s+0x6D2B79F5)>>>0;var t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}})();
var AIR10=(function(){var a=[];for(var i=0;i<240;i++)a.push([rng10(),rng10(),rng10()*6.283]);return a})();
/* 그림 장면 공통: 장면에 들어오면 움직이고, 단계(st)에 따라 더 그림 */
function scene(id,cvId,draw){var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function lp(ts){if(!t0)t0=ts;draw(c,W,H,(ts-t0)/1000,st);rf=requestAnimationFrame(lp)}
  draw(c,W,H,0,0);reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(c,W,H,0,s)}})}
function sky(c,W,H,a,b){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H)}
function mountain(c,x0,x1,top,gy,col){c.fillStyle=col||'#4d6b3a';c.beginPath();c.moveTo(x0,gy);c.lineTo((x0+x1)/2,top);c.lineTo(x1,gy);c.closePath();c.fill();
  c.fillStyle='#e8eef5';var mx=(x0+x1)/2,k=.22;c.beginPath();c.moveTo(mx,top);c.lineTo(mx-(mx-x0)*k,top+(gy-top)*k);c.lineTo(mx+(x1-mx)*k,top+(gy-top)*k);c.closePath();c.fill()}
function hiker(c,x,y,s){WX10.pin(c,x,y,(s||1)*1.1)}
function bag(c,x,y,v,s){s=s||1;
  if(SNACK10_IMG.complete&&SNACK10_IMG.naturalWidth){var w2=84*s,h2=(50+45*(v-1)/.5)*s;c.save();c.drawImage(SNACK10_IMG,x-w2/2,y-h2/2,w2,h2);label(c,'과자',x,y+7*s,'#5a2d00',20*s,'center',900);c.restore();return}
  var w=92*s,h=(34+46*(v-1)/.5+14)*s;c.save();c.translate(x,y);
  c.fillStyle='#ffcc00';c.beginPath();c.moveTo(-w/2,-h/2);c.quadraticCurveTo(0,-h/2-12*v*s,w/2,-h/2);c.lineTo(w/2,h/2);c.quadraticCurveTo(0,h/2+12*v*s,-w/2,h/2);c.closePath();c.fill();
  c.fillStyle='#c0392b';c.fillRect(-w/2,-h/2-3*s,w,8*s);c.fillRect(-w/2,h/2-5*s,w,8*s);label(c,'과자',0,8*s,'#5a2d00',20*s,'center',900);c.restore()}

/* 도입 · 산 아래와 꼭대기의 과자 봉지 (화살표·정답 단서 없음) */
scene('sc-intro','#introCv',function(c,W,H,t,st){
  sky(c,W,H,'#0d2340','#4a86b8');
  if(MTN10_IMG.complete&&MTN10_IMG.naturalWidth){var mw10=900,mh10=mw10*MTN10_IMG.naturalHeight/MTN10_IMG.naturalWidth;c.drawImage(MTN10_IMG,620-mw10/2,700-mh10,mw10,mh10)}else mountain(c,240,1000,110,700,'#4d6b3a');
  c.fillStyle='#3a5a2c';c.fillRect(0,700,W,60);
  if(STORE10_IMG.complete&&STORE10_IMG.naturalWidth){var sh10=128,sw10=sh10*STORE10_IMG.naturalWidth/STORE10_IMG.naturalHeight;c.drawImage(STORE10_IMG,95-sw10/2,700-sh10+6,sw10,sh10);label(c,'가게',95,732,'#fff',26,'center',900)}
  else{rr(c,20,610,150,90,6,'#b5651d');label(c,'가게',95,668,'#fff',24,'center',900)}
  hiker(c,220,700,1.1);
  if(st>=1){rr(c,250,470,150,150,14,'rgba(10,14,22,.6)');bag(c,325,545,1,1);label(c,'산 아래',325,600,'#c7c7cc',20,'center',800)}
  if(st>=2){var v=1+.5*Math.min(1,Math.max(0,(t-.2)/1.4))||1.5;hiker(c,620,112,1.1);rr(c,700,40,190,190,14,'rgba(10,14,22,.65)');bag(c,795,130,t?v:1.5,1.1);label(c,'꼭대기',795,215,'#c7c7cc',20,'center',800)}
  if(st>=3){label(c,'?',960,120,'#ffd60a',80,'center',900);label(c,'?',470,560,'#ffd60a',60,'center',900)}
  if(!st)label(c,'산과 봉지 이야기를 들어 봐요',560,400,'rgba(255,255,255,.8)',28,'center',800);
});

/* 개념 · 기압 (입자가 사방에서 부딪힘) */
(function(){var P=[];for(var i=0;i<90;i++)P.push([Math.random()*1080+20,Math.random()*600+60,Math.random()*6.28]);
scene('sc-press','#pressCv',function(c,W,H,t,st){
  c.fillStyle='#0d1520';c.fillRect(0,0,W,H);c.fillStyle='#4d6b3a';c.fillRect(0,680,W,80);
  var BX=430,BY=300,BS=200;
  P.forEach(function(p,i){var a=p[2]+t*(.4+i%5*.1),x=(p[0]+Math.cos(a)*40*t+2000)%1080+20,y=60+((p[1]-60+Math.sin(a*1.3)*30*t)%600+600)%600;
    if(st>=2&&x>BX-10&&x<BX+BS+10&&y>BY-10&&y<BY+BS+10)return;dot(c,x,y,6,'rgba(140,200,255,.6)')});
  if(st>=1){c.fillStyle='rgba(255,214,10,.85)';c.fillRect(100,672,220,12);c.fillStyle='rgba(255,214,10,.08)';c.fillRect(100,60,220,612);
    c.strokeStyle='rgba(255,214,10,.5)';c.setLineDash([8,8]);c.lineWidth=2;c.strokeRect(100,60,220,612);c.setLineDash([]);
    tag(c,'일정한 넓이',210,730,'#ffd60a',22);for(var k=0;k<3;k++)arrow(c,150+k*60,560,150+k*60,660,'#ffd60a',5);tag(c,'위의 공기가 누름',210,520,'#ffd60a',20)}
  if(st>=2){rr(c,BX,BY,BS,BS,10,'rgba(200,220,240,.25)');c.strokeStyle='#dfefff';c.lineWidth=3;c.stroke();
    for(var j=0;j<3;j++){var o=BS*(j+1)/4,ph=(Math.sin(t*4+j)*.5+.5)*10;
      arrow(c,BX+o,BY-70+ph,BX+o,BY-8,'#ffd60a',5);arrow(c,BX+o,BY+BS+70-ph,BX+o,BY+BS+8,'#ffd60a',5);
      arrow(c,BX-70+ph,BY+o,BX-8,BY+o,'#ffd60a',5);arrow(c,BX+BS+70-ph,BY+o,BX+BS+8,BY+o,'#ffd60a',5)}
    tag(c,'모든 방향에서 누름',BX+BS/2,BY-100,'#ffd60a',24)}
  if(st>=3){var X=900,Y=400,RX=74,RY=88;
    c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2;c.beginPath();c.moveTo(X,Y+RY+12);c.bezierCurveTo(X-20,Y+RY+60,X+20,Y+RY+90,X,Y+RY+140);c.stroke();
    c.fillStyle='rgba(255,90,90,.35)';c.beginPath();c.ellipse(X,Y,RX,RY,0,0,6.2832);c.fill();c.strokeStyle='#ff6b6b';c.lineWidth=4;c.stroke();
    c.fillStyle='#ff6b6b';c.beginPath();c.moveTo(X,Y+RY-2);c.lineTo(X-10,Y+RY+14);c.lineTo(X+10,Y+RY+14);c.closePath();c.fill();
    c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(X-30,Y-40,12,22,-.5,0,6.2832);c.fill();
    for(var q=0;q<14;q++){var aa=q*2.4+t*.8,rr2=20+(q*37%45);dot(c,X+Math.cos(aa)*rr2,Y+Math.sin(aa*1.1)*rr2*1.1,5,'rgba(140,200,255,.8)')}
    [[0,-1],[1,0],[-1,0],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]].forEach(function(d){var ex=X+d[0]*RX,ey=Y+d[1]*RY;
      arrow(c,ex+d[0]*80,ey+d[1]*80,ex+d[0]*12,ey+d[1]*12,'#ffd60a',5);arrow(c,ex-d[0]*44,ey-d[1]*44,ex-d[0]*12,ey-d[1]*12,'#64d2ff',4)});
    label(c,'풍선',X+RX+90,Y+RY+40,'#e5e5ea',22,'center',800);
    tag(c,'바깥 공기가 누름 = 안 공기가 밀어냄',X,Y+RY+176,'#e5e5ea',20)}
  label(c,'공기 입자 크기·개수·빠르기는 과장',W-14,H-12,'rgba(255,255,255,.75)',17,'right',700);
})})();

/* 개념 · 1기압과 높이에 따른 기압 */
scene('sc-height','#heightCv',function(c,W,H,t,st){
  sky(c,W,H,'#060c1a','#2a5f93');
  /* 왼쪽: 공기 기둥(위로 갈수록 듬성) */
  var GY=680;c.fillStyle='#4d6b3a';c.fillRect(0,GY,W,80);
  for(var i=0;i<240;i++){var ap=AIR10[i],u=ap[0],y=GY-8-(-Math.log(1-u*.94))*170,x=40+ap[1]*360+Math.sin(t+ap[2])*3;if(y>40)dot(c,x,y,4.5,'rgba(160,210,255,.7)')}
  label(c,'공기',220,30+30,'rgba(255,255,255,.8)',22,'center',800);
  /* 오른쪽: 높이-기압 그래프 */
  var GX0=560,GX1=1060,GT=70,GB=620;function gx(p){return GX0+(GX1-GX0)*p/1100}function gy(h){return GB-(GB-GT)*h/9000}
  rr(c,500,30,600,660,16,'rgba(10,14,22,.6)');
  c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.beginPath();c.moveTo(GX0,GT);c.lineTo(GX0,GB);c.lineTo(GX1,GB);c.stroke();
  [0,3000,6000,9000].forEach(function(h){label(c,h/1000+' km',GX0-8,gy(h)+6,'#c7c7cc',17,'right',700)});
  [0,500,1000].forEach(function(p){label(c,p,gx(p),GB+26,'#c7c7cc',17,'center',700)});label(c,'기압(hPa)',GX1,GB+52,'#e5e5ea',18,'right',800);
  if(st>=1){dot(c,gx(1013),gy(0),9,'#ffd60a');tag(c,'바닷가 1기압',gx(450),gy(0)-80,'#ffd60a',20);tag(c,'≈ 1013 hPa (수은 76 cm)',gx(450),gy(0)-44,'#ffd60a',19);arrow(c,gx(450)+130,gy(0)-36,gx(1013)-14,gy(0)-6,'rgba(255,214,10,.8)',3)}
  if(st>=2){var n=Math.min(1,(t||9)/2);c.strokeStyle='#ffd60a';c.lineWidth=4;c.beginPath();for(var h=0;h<=9000*n;h+=150){var p=WX10.pAt(h);if(h)c.lineTo(gx(p),gy(h));else c.moveTo(gx(p),gy(h))}c.stroke();
    if(n>=1){dot(c,gx(WX10.pAt(5500)),gy(5500),8,'#30d158');tag(c,'약 5.5 km · 절반쯤',gx(WX10.pAt(5500))+150,gy(5500)+8,'#30d158',19);
      dot(c,gx(WX10.pAt(8849)),gy(8849),8,'#ff9f0a');tag(c,'에베레스트 약 314 hPa',gx(WX10.pAt(8849))+160,gy(8849)+10,'#ff9f0a',19)}}
  if(st>=3){rr(c,40,456,420,190,14,'rgba(10,14,22,.85)');label(c,'같은 높이, 다른 날·다른 곳',250,494,'#e5e5ea',22,'center',800);
    label(c,'A 마을  1018 hPa',250,540,'#64d2ff',24,'center',800);label(c,'B 마을  1008 hPa',250,582,'#ffb340',24,'center',800);label(c,'(예시 값)',250,624,'#a1a1a8',17,'center',700)}
  label(c,'공기층 두께는 비율에 맞지 않음',W-14,H-12,'rgba(255,255,255,.75)',17,'right',700);
});

/* 개념 · 기압 차와 바람 */
scene('sc-wind','#windCv',function(c,W,H,t,st){
  c.fillStyle='#10151d';c.fillRect(0,0,W,H);var GY=420;
  function pair(y0,dT,big){var L=200,R=920;
    c.fillStyle='#d8b26a';c.fillRect(80,y0,360,40);c.fillStyle='#3b8fd9';c.fillRect(680,y0,360,40);
    var lw=big?'훨씬 더 데워짐':'조금 더 데워짐';
    arrow(c,L+60,y0-30,L+60,y0-200,'rgba(255,159,10,.85)',big?8:5);arrow(c,R-60,y0-200,R-60,y0-30,'rgba(100,210,255,.85)',big?8:5);
    tag(c,'기압 낮음',L+60,y0-220,LOWC,22);tag(c,'기압 높음',R-60,y0-220,HIC,22);
    var n=big?5:2,ph=(t*(big?140:60))%120;for(var i=0;i<3;i++){var x=780-i*160-ph;arrow(c,x,y0-24,x-(big?90:50),y0-24,'#fff',big?8:4)}
    label(c,lw,260,y0+76,'#ffd9b0',20,'center',800);label(c,'덜 데워짐',860,y0+76,'#bfe6ff',20,'center',800)}
  if(st<2){pair(GY,1,false);if(st>=1)tag(c,'기압이 높은 곳 → 낮은 곳',560,GY-90,'#fff',26)}
  if(st>=2&&st<3){pair(300,1,false);pair(640,1,true);tag(c,'기압 차가 작으면 약하게',560,200,'#e5e5ea',20);tag(c,'기압 차가 크면 세게',560,540,'#e5e5ea',20)}
  if(st>=3){c.fillStyle='#3b8fd9';c.fillRect(0,420,520,120);c.fillStyle='#6f8f4a';c.fillRect(600,400,520,140);c.fillStyle='#d9bf7f';c.fillRect(500,410,120,130);
    label(c,'바다',260,500,'#dff1ff',34,'center',900);label(c,'육지',860,490,'#1e2a12',34,'center',900);
    var ph=(t*80)%140;for(var i=0;i<3;i++){var x=140+i*200+ph;arrow(c,x,360,x+80,360,'#fff',7)}
    tag(c,'바다에서 불어오는 바람 → 해풍',560,280,'#ffd60a',26);
    label(c,'(육지에서 불어오면 육풍)',560,620,'#c7c7cc',22,'center',800)}
});

/* 연결 · 대순환과 기압 (5차시) */
scene('sc-link','#linkCv',function(c,W,H,t,st){
  sky(c,W,H,'#060c1a','#14304f');var GY=600,XE=150,X30=930;
  c.fillStyle='#2a6fb0';c.fillRect(0,GY,W,160);c.fillStyle='rgba(120,190,255,.10)';c.fillRect(0,140,W,GY-140);
  label(c,'적도',XE,GY+50,'#ffd60a',26,'center',900);label(c,'북위 30°',X30,GY+50,'#fff',26,'center',900);
  c.strokeStyle='rgba(255,255,255,.25)';c.setLineDash([6,8]);c.lineWidth=2;[XE,X30].forEach(function(x){c.beginPath();c.moveTo(x,140);c.lineTo(x,GY);c.stroke()});c.setLineDash([]);
  var ph=(t*.6)%1;
  if(st>=1){for(var k=0;k<3;k++){var y=GY-40-((ph+k/3)%1)*360;arrow(c,XE,y,XE,y-60,'rgba(255,159,10,.9)',7)}tag(c,'공기가 올라가는 곳',XE+40,110,LOWC,22);tag(c,'땅 가까이 기압 낮음',XE+30,GY-20,LOWC,22)}
  if(st>=2){for(k=0;k<3;k++){y=200+((ph+k/3)%1)*330;arrow(c,X30,y,X30,y+60,'rgba(100,210,255,.9)',7)}tag(c,'공기가 내려오는 곳',X30-20,110,HIC,22);tag(c,'땅 가까이 기압 높음',X30-30,GY-20,HIC,22)}
  if(st>=3){for(k=0;k<4;k++){var x=X30-80-((ph+k/4)%1)*560;arrow(c,x,GY-70,x-80,GY-70,'#30d158',8)}tag(c,'무역풍 (30° 부근 → 적도 쪽)',540,GY-120,'#30d158',24);
    c.globalAlpha=.35;for(k=0;k<3;k++){x=XE+120+((ph+k/3)%1)*560;arrow(c,x,190,x+70,190,'#fff',5)}c.globalAlpha=1;label(c,'높은 하늘',540,170,'rgba(255,255,255,.5)',18,'center',700)}
  label(c,'1년 평균 모습 · 대기 두께 과장 · 바람이 비스듬한 까닭은 5차시 도전',W-14,H-12,'rgba(255,255,255,.75)',16,'right',700);
});

/* 표지 모션: 산을 오르는 위치 표시와 점점 부푸는 과자 봉지 (화살표·정답 단서 없음) */
COVER=function(c,W,H,t){
  sky(c,W,H,'#02040b','#123a63');
  for(var i=0;i<50;i++){var a=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1),b=(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1);c.globalAlpha=.2+.5*Math.abs(Math.sin(t*1.1+i));dot(c,1000+a*920,b*300,1.3,'#fff')}c.globalAlpha=1;
  mountain(c,1060,1900,160,740,'#3f5e30');
  var u=(t*.08)%1,x=1110+u*370,y=740-u*580;hiker(c,x,y,1.3);
  var v=1+.5*Math.min(1,u*1.15);bag(c,1720,420,v,1.6);
  c.fillStyle='rgba(255,255,255,.12)';[[1200,120],[1650,220],[1420,60]].forEach(function(p,k){var cx=p[0]+Math.sin(t*.3+k)*20;dot(c,cx,p[1],40,'rgba(255,255,255,.12)');dot(c,cx+40,p[1]+8,32,'rgba(255,255,255,.12)')});
};

/* 정리 카드 */
END=[
  /* ① 모든 방향으로 누른다 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var X=248,Y=150,S=90;
    for(var i=0;i<40;i++){var a=i*2.4+t*.6,r=80+((i*37)%50);dot(c,X+Math.cos(a)*r*1.6,Y-10+Math.sin(a)*r*.75,4,'rgba(140,200,255,.55)')}
    rr(c,X-S/2,Y-S/2,S,S,8,'rgba(200,220,240,.25)');var p=(Math.sin(t*4)*.5+.5)*6;
    arrow(c,X,Y-S/2-60+p,X,Y-S/2-6,'#ffd60a',5);arrow(c,X,Y+S/2+60-p,X,Y+S/2+6,'#ffd60a',5);arrow(c,X-S/2-60+p,Y,X-S/2-6,Y,'#ffd60a',5);arrow(c,X+S/2+60-p,Y,X+S/2+6,Y,'#ffd60a',5);
    label(c,'1기압 = 76 cm ≈ 1013 hPa',X,h-24,'#ffd60a',22,'center',900)},
  /* ② 높이와 기압 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#173f63');var x0=70,x1=w-30,y0=30,y1=h-50;
    c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.beginPath();c.moveTo(x0,y0);c.lineTo(x0,y1);c.lineTo(x1,y1);c.stroke();
    label(c,'높이',x0-8,y0+14,'#e5e5ea',18,'right',800);label(c,'기압',x1,y1+30,'#e5e5ea',18,'right',800);
    var n=Math.min(1,(t%5)/2.5);c.strokeStyle='#ffd60a';c.lineWidth=4;c.beginPath();for(var hh=0;hh<=9000*n;hh+=200){var X=x0+(x1-x0)*WX10.pAt(hh)/1100,Y=y1-(y1-y0)*hh/9000;if(hh)c.lineTo(X,Y);else c.moveTo(X,Y)}c.stroke();
    mountain(c,90,300,y1-(y1-y0)*.6,y1,'rgba(90,130,70,.55)')},
  /* ③ 낮 해풍 · 밤 육풍 */
  function(c,w,h,t){var day=Math.floor(t/3)%2===0;rr(c,0,0,w,h,16,day?'#2f6fa8':'#0b1530');
    c.fillStyle='#2a6fb0';c.fillRect(0,190,240,110);c.fillStyle='#6f8f4a';c.fillRect(256,180,w-256,120);c.fillStyle='#d9bf7f';c.fillRect(230,186,40,114);
    dot(c,w-70,60,day?28:22,day?'#ffd60a':'#f2f2f7');label(c,'바다',120,262,'#dff1ff',22,'center',900);label(c,'육지',380,262,'#1e2a12',22,'center',900);
    var ph=(t*60)%80,d=day?1:-1;for(var i=0;i<3;i++){var x=(day?60:420)+d*(i*120+ph);arrow(c,x,150,x+d*60,150,'#fff',6)}
    label(c,day?'낮 · 해풍 (바다 → 육지)':'밤 · 육풍 (육지 → 바다)',w/2-30,60,day?'#ffd60a':'#c7c7ff',24,'center',900)}
];
}catch(e){console.error(e)}
runScenes();
