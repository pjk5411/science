/* 날씨와 기후 변화 5차시 「대기 대순환과 위도별 바람」 · 장면 그림과 실험 연결
   실험: wx5-core.js 의 WX5.createSail(바람 타고 항해) · createCell(공기 따라가기) · createVane(오늘 바람 30일 모으기)
         도전(교육과정 밖): createCellSpin(자전 끄기) · createSpin(도는 판 위의 공)
   과학 약속: 바람 이름은 불어오는 쪽. 북반구 지표: 0~30° 무역풍(북동풍) · 30~60° 편서풍(서풍 계열) · 60~90° 극동풍.
   반구마다 순환 3개: 0°·60° 올라감, 30°·극 내려옴. 대기 두께·속력은 과장(화면에 밝힘). 지도는 간단히 그린 그림.
   전향력·자전 없는 순환은 본 수업에서 다루지 않고 정리 뒤 「도전 · 교육과정 밖」 장면에만 둔다.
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
/* 정답 단계에서만 정답 그림을 켜고, 그 앞 단계로 돌아가면 그 단계가 켠 것만 다시 끔 */
function byStep(at,lv){var mine=false;return function(core,s){var i=core.info();if(s>=at){var want=lv?Math.max(lv(s),i.reveal||0):true;if(!i.reveal||(lv&&i.reveal<want)){core.reveal(want);mine=true}}else if(mine){core.reveal(0);mine=false}}}
bindLab('sc-sail','#sailCv','#sailLog','#sailRe',function(){return WX5.createSail()},byStep(2));
bindLab('sc-cell','#cellCv','#cellLog','#cellRe',function(){return WX5.createCell()},byStep(2,function(s){return s>=3?2:1}));
bindLab('sc-vane','#vaneCv','#vaneLog','#vaneRe',function(){return WX5.createVane()});
bindLab('sc-ch-nospin','#nospinCv','#nospinLog','#nospinRe',function(){return WX5.createCellSpin()});
bindLab('sc-ch-spin','#spinCv','#spinLog','#spinRe',function(){return WX5.createSpin()});
}catch(e){console.error(e)}

try{
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
var TRADE='#ffb340',WEST='#5be37d',POLAR='#7fd6ff';
/* 선 위를 따라 그리기 (0~1 만큼) */
function poly(c,pts,u,col,w,dash){var n=Math.max(1,Math.floor((pts.length-1)*Math.max(0,Math.min(1,u))));c.strokeStyle=col;c.lineWidth=w||5;c.setLineDash(dash||[]);c.beginPath();for(var i=0;i<=n;i++){var p=pts[i];if(i)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1])}c.stroke();c.setLineDash([]);return pts[n]}
function ptsOf(L){var o=[];for(var i=0;i<L.length-1;i++){for(var k=0;k<20;k++){var u=k/20;o.push([L[i][0]+(L[i+1][0]-L[i][0])*u,L[i][1]+(L[i+1][1]-L[i][1])*u])}}o.push(L[L.length-1]);return o}

/* 도입 · 콜럼버스의 항해 (바람은 그리지 않음, 항로는 대략) */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ts=0;var Y=WX5.Ylat;
  /* 스페인(약 37°) → 카나리아 제도(약 28°) → 서쪽 → 바하마(약 24°) · 돌아올 때 → 북동쪽(약 37~38°) → 스페인 */
  var GO1=ptsOf([[WX5.xR(37)-14,Y(37)],[WX5.xR(28)-40,Y(28.5)]]);
  var GO2=ptsOf([[WX5.xR(28)-40,Y(28.5)],[700,Y(27)],[480,Y(25.5)],[WX5.xL(24)+30,Y(24)]]);
  var BACK=ptsOf([[WX5.xL(20)+40,Y(20)],[330,Y(27)],[430,Y(34)],[640,Y(37.5)],[860,Y(38)],[WX5.xR(37)-14,Y(37)]]);
  function draw(t){
    WX5.drawMap(c,W,H);
    var u=(t-ts)/3.2;
    dot(c,WX5.xR(37)-14,Y(37),10,'#ffd60a');tag(c,'스페인',WX5.xR(37)-40,Y(37)-22,'#ffd60a',20);
    if(st>=1){var p=poly(c,GO1,st>1?1:u,'#ffd60a',5,[10,8]);if(st===1)WX5.drawShip(c,p[0],p[1]+16,.8)}
    if(st>=2){dot(c,WX5.xR(28)-40,Y(28.5),8,'#fff');tag(c,'카나리아 제도',WX5.xR(28)-60,Y(28.5)+44,'#fff',18);
      var q=poly(c,GO2,st>2?1:u,'#ffd60a',5,[10,8]);if(st===2)WX5.drawShip(c,q[0],q[1]+16,.8);
      if(st>2||u>=1){dot(c,WX5.xL(24)+30,Y(24),9,'#30d158');tag(c,'아메리카 근처 섬',WX5.xL(24)+120,Y(24)-24,'#30d158',18)}}
    if(st>=3){var r=poly(c,BACK,u,'#ff9f0a',5,[3,9]);WX5.drawShip(c,r[0],r[1]+16,.8);
      label(c,'?',560,Y(31)+16,'#ffd60a',64,'center',900);
      tag(c,'갈 때',600,Y(22),'#ffd60a',18);tag(c,'올 때',560,Y(42),'#ff9f0a',18)}
  }
  function lp(ts2){if(!t0)t0=ts2;draw((ts2-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;ts=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;ts=t0?(performance.now()-t0)/1000:0;draw(ts)}});
})();

/* 개념 · 지구 앞면(위도별 바람)과 가장자리(순환 고리)를 함께 */
(function(){
  var cv=$('#conceptCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  var CX=430,CY=385,R=300,HS=62;
  function P(lat,z){var f=lat*Math.PI/180,r=R+z*HS;return [CX+r*Math.cos(f),CY-r*Math.sin(f)]}
  /* 가장자리 순환 고리: i=0 적도~30, 1: 30~60, 2: 60~90 · h=1 북반구 */
  function loop(h,i,col,a){var a0=i*30,pts=[];for(var k=0;k<=48;k++){var th=k/48*6.2832,s=.5+.38*Math.cos(th),z=.5+.36*Math.sin(th);pts.push(P(h*(a0+s*30),z))}
    c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=4;c.beginPath();pts.forEach(function(p,k){if(k)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1])});c.stroke();
    var sg=i%2===0?-1:1;[36,12].forEach(function(k){var p0=pts[k],p1=pts[sg<0?k-3:k+3];arrow(c,p0[0],p0[1],p1[0],p1[1],col,4)});c.globalAlpha=1}
  /* 앞면 바람 화살표: 공기가 가는 쪽 (북반구 기준, 남반구는 거울) */
  function winds(h,i,col,a,t){var w=WX5.wind(h*(i*30+15)),m=Math.hypot(w[0],w[1]),ux=w[0]/m,uy=-w[1]/m;
    c.globalAlpha=a;[i*30+9,i*30+21].forEach(function(l,j){var y=CY-R*Math.sin(h*l*Math.PI/180),hw=R*Math.cos(l*Math.PI/180)*.78;
      for(var x=CX-hw+40+(j%2)*36;x<CX+hw-40;x+=92){var ph=((t*.5+x*.004)%1)*18;arrow(c,x-ux*26+ux*ph,y-uy*26+uy*ph,x+ux*26+ux*ph,y+uy*26+uy*ph,col,4)}});c.globalAlpha=1}
  function draw(t){
    c.fillStyle='#05070d';c.fillRect(0,0,W,H);
    c.fillStyle='rgba(120,190,255,.14)';c.beginPath();c.arc(CX,CY,R+HS,-Math.PI/2,Math.PI/2);c.arc(CX,CY,R,Math.PI/2,-Math.PI/2,true);c.closePath();c.fill();
    var g=c.createRadialGradient(CX-80,CY-90,40,CX,CY,R);g.addColorStop(0,'#3f7fb8');g.addColorStop(1,'#17375a');c.fillStyle=g;c.beginPath();c.arc(CX,CY,R,0,6.2832);c.fill();
    /* 위도선 (앞에서 본 모습) */
    [0,30,60,-30,-60].forEach(function(l){var y=CY-R*Math.sin(l*Math.PI/180),hw=R*Math.cos(l*Math.PI/180);c.strokeStyle=l?'rgba(255,255,255,.35)':'rgba(255,214,10,.75)';c.lineWidth=2;c.setLineDash(l?[8,7]:[]);c.beginPath();c.moveTo(CX-hw,y);c.lineTo(CX+hw,y);c.stroke();c.setLineDash([]);
      label(c,l===0?'적도':(l>0?'북위 ':'남위 ')+Math.abs(l)+'°',CX-hw-10,y+7,l?'#e5e5ea':'#ffd60a',18,'right',800)});
    var cols=[TRADE,WEST,POLAR],NM=['무역풍','편서풍','극동풍'];
    [1,-1].forEach(function(h){for(var i=0;i<3;i++){var on=(h>0&&(st===0||st>i))||(h<0&&st>=4),a=on?(st>0&&h>0&&st===i+1?1:.85):.18;
      loop(h,i,cols[i],a);winds(h,i,cols[i],on?a:.12,t);
      if(on){var y=CY-R*Math.sin(h*(i*30+15)*Math.PI/180);tag(c,NM[i],CX,y+(i===2?14:7),cols[i],i===2?18:22)}}});
    /* 올라감·내려옴 (가장자리) */
    [[0,1],[30,0],[60,1],[90,0]].forEach(function(q){var p=P(q[0],1.25);if(q[0]===90){tag(c,'극: 내려옴',CX+120,40,'#64d2ff',17);return}
      tag(c,q[1]?'올라감':'내려옴',p[0]+44,p[1]+(q[0]?10:-14),q[1]?'#ff9f0a':'#64d2ff',17)});
    label(c,'바람 이름은 불어오는 쪽',W-16,740,'rgba(255,255,255,.8)',17,'right',700);
    label(c,'대기 두께 과장',W-16,712,'rgba(255,255,255,.8)',17,'right',700);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-concept',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 도전 · 휘는 바람 (위에서 본 북반구, 휘는 정도 과장) */
(function(){
  var cv=$('#bendCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function Y(l){return 700-l*10.5}
  /* 머리 방향을 오른쪽으로 돌리며 나아가는 길 (화면 좌표: 각도가 커지면 시계 방향 = 가는 쪽의 오른쪽) */
  function bend(x,y,a0,turn,L){var o=[[x,y]],a=a0;for(var k=0;k<60;k++){a=a0+turn*sm(k/59);x+=Math.cos(a)*L/60;y+=Math.sin(a)*L/60;o.push([x,y])}return o}
  function draw(t){
    c.fillStyle='#173f63';c.fillRect(0,0,W,H);
    c.fillStyle='rgba(255,159,10,.10)';c.fillRect(0,Y(30),W,Y(0)-Y(30));c.fillStyle='rgba(48,209,88,.10)';c.fillRect(0,Y(60),W,Y(30)-Y(60));
    [0,30,60].forEach(function(l){c.strokeStyle=l?'rgba(255,255,255,.5)':'rgba(255,214,10,.8)';c.lineWidth=2;c.setLineDash([10,8]);c.beginPath();c.moveTo(0,Y(l));c.lineTo(W,Y(l));c.stroke();c.setLineDash([]);label(c,l?'북위 '+l+'°':'적도',14,Y(l)-10,l?'#fff':'#ffd60a',20,'left',800)});
    label(c,'북 ↑',W-20,40,'#fff',22,'right',900);label(c,'위에서 본 북반구 바다 · 휘는 정도는 과장',W-20,744,'rgba(255,255,255,.8)',18,'right',700);
    var u=((t*.35)%1);
    if(st>=1){[300,560,820].forEach(function(x){var p=[[x,Y(26)],[x,Y(5)]];c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=4;c.setLineDash([10,9]);c.beginPath();c.moveTo(p[0][0],p[0][1]);c.lineTo(p[1][0],p[1][1]-16);c.stroke();c.setLineDash([]);arrow(c,x,Y(5)-30,x,Y(5),'rgba(255,255,255,.6)',4)});
      if(st===1)label(c,'자전이 없다면: 곧장 남쪽으로',560,Y(16),'#fff',22,'center',800);else{label(c,'점선:',20,Y(17),'rgba(255,255,255,.85)',18,'left',800);label(c,'자전이 없다면',20,Y(17)+26,'rgba(255,255,255,.85)',18,'left',800)}}
    if(st>=2){[360,620,880].forEach(function(x){var pts=bend(x,Y(27),Math.PI/2,Math.PI/4,230);poly(c,pts,1,TRADE,6);var e=pts[pts.length-1],f=pts[pts.length-9];arrow(c,f[0],f[1],e[0],e[1],TRADE,6);
      var k=Math.floor(u*(pts.length-1));dot(c,pts[k][0],pts[k][1],7,'#fff')});
      tag(c,'오른쪽(서쪽)으로 휨 → 남서쪽으로 가요 = 북동 무역풍',560,Y(2)-4,TRADE,21)}
    if(st>=3){[300,560,820].forEach(function(x){var pts=bend(x,Y(33),-Math.PI/2,Math.PI/4,230);poly(c,pts,1,WEST,6);var e=pts[pts.length-1],f=pts[pts.length-9];arrow(c,f[0],f[1],e[0],e[1],WEST,6);
      var k=Math.floor(u*(pts.length-1));dot(c,pts[k][0],pts[k][1],7,'#fff')});
      tag(c,'오른쪽(동쪽)으로 휨 → 북동쪽으로 가요 = 편서풍',560,Y(60)+36,WEST,21)}
    if(!st)label(c,'단계를 넘기면 바람이 나타나요',560,380,'rgba(255,255,255,.8)',24,'center',800);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-ch-bend',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 표지 모션: 도는 지구와 구름 띠, 파도 위 범선 (화살표·바람 이름 없음) */
var GLOBE=new Image();GLOBE.src='../../assets/img/earth-globe.png';
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#02040b');g.addColorStop(1,'#0b1f3a');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<70;i++){var a=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1),b=(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1);c.globalAlpha=.2+.6*Math.abs(Math.sin(t*1.1+i));dot(c,a*W,b*620,1.2+((i*13)%3)*.6,'#fff')}c.globalAlpha=1;
  var X=1460,Y=400,Rr=300;
  c.save();c.beginPath();c.arc(X,Y,Rr,0,6.2832);c.clip();
  var gg=c.createRadialGradient(X-90,Y-100,40,X,Y,Rr);gg.addColorStop(0,'#3a86c8');gg.addColorStop(1,'#0f2f52');c.fillStyle=gg;c.fillRect(X-Rr,Y-Rr,2*Rr,2*Rr);
  /* 땅 조각 (지어낸 모양) 이 오른쪽으로 돌아감 */
  for(var k=0;k<5;k++){var lon=((t*.06+k*.21)%1)*2-1,lat=[.42,-.18,.6,.05,-.5][k],sx=X+Rr*Math.sin(lon*Math.PI/2)*Math.cos(lat),sy=Y-Rr*Math.sin(lat),sc=Math.cos(lon*Math.PI/2);
    c.fillStyle='rgba(98,140,70,.9)';c.beginPath();c.ellipse(sx,sy,60*sc+4,34,0,0,6.2832);c.fill()}
  if(GLOBE.complete&&GLOBE.naturalWidth)c.drawImage(GLOBE,X-Rr,Y-Rr,2*Rr,2*Rr);   /* 6차시 표지와 같은 지구 그림 */
  /* 구름 띠: 적도와 중위도에 줄지어 */
  [[0,.75],[.62,.55],[-.62,.55]].forEach(function(b,j){var ly=Y-Rr*Math.sin(b[0]);for(var m=0;m<14;m++){var lon2=((t*.05+m/14+j*.3)%1)*2-1,sx2=X+Rr*Math.cos(b[0])*Math.sin(lon2*Math.PI/2),s2=Math.cos(lon2*Math.PI/2);
    c.globalAlpha=b[1]*s2*.8;dot(c,sx2,ly+Math.sin(m*1.7+t)*10,10+8*Math.abs(Math.sin(m*2.3)),'#f4f7fb')}});c.globalAlpha=1;
  var sh=c.createRadialGradient(X+120,Y+80,60,X,Y,Rr*1.05);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,0,.45)');c.fillStyle=sh;c.fillRect(X-Rr,Y-Rr,2*Rr,2*Rr);
  c.restore();
  c.strokeStyle='rgba(120,190,255,.5)';c.lineWidth=10;c.beginPath();c.arc(X,Y,Rr+6,0,6.2832);c.stroke();
  /* 파도와 범선 */
  var wy=870;function wv(x){return wy+Math.sin(x*.012+t*1.6)*10+Math.sin(x*.031-t*2.2)*4}
  var sg=c.createLinearGradient(0,wy-20,0,H);sg.addColorStop(0,'#0f3a60');sg.addColorStop(1,'#071a30');c.fillStyle=sg;c.beginPath();c.moveTo(0,H);for(var x=0;x<=W;x+=16)c.lineTo(x,wv(x));c.lineTo(W,H);c.closePath();c.fill();
  c.strokeStyle='rgba(200,230,255,.45)';c.lineWidth=3;c.beginPath();for(x=0;x<=W;x+=16){if(x)c.lineTo(x,wv(x));else c.moveTo(x,wv(x))}c.stroke();
  var px=1650+((t*14)%150);WX5.drawShip(c,px,wv(px)+4,1.7);
  label(c,'?',1800,150,'#ffd60a',90,'center',900);
};

/* 정리 카드 */
END=[
  /* ① 반구마다 순환 세 개 (단면) */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var cx=40,cy=150,R=95,HS=46;
    c.fillStyle='rgba(120,190,255,.16)';c.beginPath();c.arc(cx,cy,R+HS,-Math.PI/2,Math.PI/2);c.arc(cx,cy,R,Math.PI/2,-Math.PI/2,true);c.closePath();c.fill();
    c.fillStyle='#2a5f93';c.beginPath();c.arc(cx,cy,R,-Math.PI/2,Math.PI/2);c.closePath();c.fill();
    var cols=[TRADE,WEST,POLAR];[1,-1].forEach(function(hh){for(var i=0;i<3;i++){var pts=[];for(var k=0;k<=36;k++){var th=k/36*6.2832,s=.5+.36*Math.cos(th),z=.5+.34*Math.sin(th),f=hh*(i*30+s*30)*Math.PI/180,r=R+z*HS;pts.push([cx+r*Math.cos(f),cy-r*Math.sin(f)])}
      c.strokeStyle=cols[i];c.lineWidth=3;c.beginPath();pts.forEach(function(p,k){if(k)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1])});c.stroke();
      var ph=Math.floor(((t*.25+i*.2)%1)*36),p=pts[i%2?ph:36-ph];dot(c,p[0],p[1],5,'#fff')}});
    label(c,'북반구 3개',w-24,70,'#f5f5f7',22,'right',900);label(c,'남반구 3개',w-24,250,'#f5f5f7',22,'right',900);
    c.strokeStyle='rgba(255,214,10,.7)';c.lineWidth=2;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+R+HS+10,cy);c.stroke();label(c,'적도',cx+R+HS+16,cy+7,'#ffd60a',18,'left',800)},
  /* ② 위도별 바람 (지도) */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#173f63');var B=[[0,30,TRADE,'무역풍',-1],[30,60,WEST,'편서풍',1],[60,90,POLAR,'극동풍',-1]];
    function Y(l){return 280-l*2.9}
    B.forEach(function(b){var y0=Y(b[1]),y1=Y(b[0]);c.fillStyle='rgba(255,255,255,.04)';c.fillRect(16,y0,w-32,y1-y0);var ym=(y0+y1)/2,ph=(t*.4%1)*30;
      for(var x=150;x<w-60;x+=110){var dx=b[4]*30,dy=b[4]<0?10:-8;arrow(c,x-dx+b[4]*ph,ym-dy,x+dx+b[4]*ph,ym+dy,b[2],4)}label(c,b[3],30,ym+8,b[2],22,'left',900)});
    [0,30,60].forEach(function(l){c.strokeStyle=l?'rgba(255,255,255,.4)':'rgba(255,214,10,.8)';c.setLineDash([6,6]);c.lineWidth=2;c.beginPath();c.moveTo(16,Y(l));c.lineTo(w-16,Y(l));c.stroke();c.setLineDash([]);label(c,l+'°',w-22,Y(l)-6,'#fff',16,'right',800)})},
  /* ③ 하루하루 바람 vs 오래 모은 바람 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var D=[0,45,90,135,180,225,270,315],CNT=[2,2,1,2,2,7,9,5],cx=330,cy=150;
    var k=Math.floor(t*1.5)%8,a=[200,90,250,30,280,300,160,240][k]*Math.PI/180;
    label(c,'오늘 바람',110,54,'#c7c7cc',20,'center',800);c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=2;c.beginPath();c.arc(110,150,62,0,6.2832);c.stroke();
    arrow(c,110+Math.sin(a)*58,150-Math.cos(a)*58,110+Math.sin(a)*10,150-Math.cos(a)*10,'#ffd60a',6);label(c,'날마다 바뀜',110,250,'#ffd60a',18,'center',800);
    label(c,'30일 모으면',cx,40,'#c7c7cc',20,'center',800);
    D.forEach(function(d,i){var r=a2(d),L=CNT[i]*10,col=i>=5?WEST:'#64d2ff';c.strokeStyle=col;c.lineWidth=16;c.beginPath();c.moveTo(cx+r[0]*10,cy+r[1]*10);c.lineTo(cx+r[0]*(10+L),cy+r[1]*(10+L));c.stroke()});
    function a2(d){var q=d*Math.PI/180;return [Math.sin(q),-Math.cos(q)]}
    label(c,'서쪽 계열이 많음',cx+30,268,WEST,18,'center',800)}
];
}catch(e){console.error(e)}
runScenes();
