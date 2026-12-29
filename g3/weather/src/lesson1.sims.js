/* 날씨와 기후 변화 1차시 「네 개의 권역으로 이루어진 대기권」 · 장면 그림과 실험 연결
   실험: wx1-core.js 의 WX1.createProbe (풍선·관측 로켓으로 기온 재기) · WX1.createLayers (현상 카드 놓기)
   과학 약속: 대기권은 높이에 따른 기온 변화로 네 권역으로 나눈다. 경계는 약 11·50·80 km(위도·계절에 따라 다름).
   열 화살표(주황)는 따뜻한 지표 → 공기. 자외선은 오존층에서 흡수된다. 열권은 기온이 높아도 공기가 매우 희박하다.
   그림의 높이는 비율이 아님(화면에 밝힘). 기온 선은 wx1-core.js 의 예시값(가장 추운 곳 = 약 80 km 경계).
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
/* 실험 장면 2단계(정답)에서 권역 이름을 보여 주고, 1단계 이하로 돌아가면 그 단계가 연 이름만 다시 숨김 */
var probeByStep=false;
bindLab('sc-probe','#probeCv','#probeLog','#probeRe',function(){return WX1.createProbe()},function(core,s){
  if(s>=2){if(!core.info().reveal){core.reveal(true);probeByStep=true}}
  else if(probeByStep){core.reveal(false);probeByStep=false}
});
bindLab('sc-layer','#layerCv','#layerLog','#layerRe',function(){return WX1.createLayers()});
}catch(e){console.error(e)}

try{
var HEAT='#ff9f43',UV='#bf5af2',COLD='#64d2ff';
/* AI 일러스트 PNG (assets/img): 해 · 구름 · 눈 덮인 산 · 열기구 */
var SUN1_IMG=new Image();SUN1_IMG.src='../../assets/img/sun.png';
var CLOUD1_IMG=new Image();CLOUD1_IMG.src='../../assets/img/cloud.png';
var MTN1_IMG=new Image();MTN1_IMG.src='../../assets/img/mountain.png';
var BALLOON1_IMG=new Image();BALLOON1_IMG.src='../../assets/img/hot-air-balloon.png';
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
/* 구름 */
function cloud(c,x,y,k,col){c.save();c.translate(x,y);c.scale(k,k);c.fillStyle=col||'#f2f5f8';c.beginPath();c.arc(-40,8,30,0,6.283);c.arc(0,-8,40,0,6.283);c.arc(42,6,30,0,6.283);c.arc(0,16,32,0,6.283);c.fill();c.restore()}
/* 눈 덮인 산 */
function mountain(c,x,y,w,h){c.fillStyle='#4f6a7d';c.beginPath();c.moveTo(x-w/2,y);c.lineTo(x,y-h);c.lineTo(x+w/2,y);c.closePath();c.fill();
  c.fillStyle='#f4f8fb';c.beginPath();c.moveTo(x-w*.16,y-h*.68);c.lineTo(x,y-h);c.lineTo(x+w*.16,y-h*.68);c.lineTo(x+w*.08,y-h*.6);c.lineTo(x,y-h*.7);c.lineTo(x-w*.07,y-h*.6);c.closePath();c.fill()}
/* 열기구 (사람 없음) */
function hotBalloon(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);
  var g=c.createLinearGradient(-70,0,70,0);g.addColorStop(0,'#e8573f');g.addColorStop(.5,'#ffb347');g.addColorStop(1,'#e8573f');c.fillStyle=g;
  c.beginPath();c.moveTo(-28,70);c.bezierCurveTo(-90,30,-80,-90,0,-90);c.bezierCurveTo(80,-90,90,30,28,70);c.closePath();c.fill();
  c.strokeStyle='rgba(120,40,20,.5)';c.lineWidth=3;c.beginPath();c.moveTo(0,-90);c.lineTo(0,70);c.stroke();
  c.strokeStyle='#5a4632';c.lineWidth=2;c.beginPath();c.moveTo(-26,72);c.lineTo(-18,104);c.moveTo(26,72);c.lineTo(18,104);c.stroke();
  rr(c,-22,104,44,30,5,'#8a6a45');c.restore()}
/* 기상 관측 풍선(라디오존데) */
function wxBalloon(c,x,y,r){c.fillStyle='rgba(245,245,250,.92)';c.beginPath();c.ellipse(x,y,r,r*1.12,0,0,6.283);c.fill();
  c.strokeStyle='rgba(220,230,240,.8)';c.lineWidth=2;c.beginPath();c.moveTo(x,y+r*1.12);c.lineTo(x,y+r*1.12+70);c.stroke();rr(c,x-12,y+r*1.12+70,24,20,4,'#ff9f43')}

/* 도입 · 눈 덮인 산과 열기구 (온도 숫자·권역 이름 없음) */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1180,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function draw(t){
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1c4f86');g.addColorStop(.75,'#8fc5ec');g.addColorStop(.75,'#5a8a3c');g.addColorStop(1,'#3f6a28');c.fillStyle=g;c.fillRect(0,0,W,H);
    if(SUN1_IMG.complete&&SUN1_IMG.naturalWidth){var sw=150,sh=sw*SUN1_IMG.naturalHeight/SUN1_IMG.naturalWidth;c.drawImage(SUN1_IMG,1060-sw/2,110-sh/2,sw,sh)}else dot(c,1060,110,52,'#ffd60a');
    var cx1=260+Math.sin(t*.2)*20,cx2=760+Math.sin(t*.25+1)*20;
    if(CLOUD1_IMG.complete&&CLOUD1_IMG.naturalWidth){var ch=96,cw=ch*CLOUD1_IMG.naturalWidth/CLOUD1_IMG.naturalHeight;c.drawImage(CLOUD1_IMG,cx1-cw/2,130-ch/2,cw,ch);var ch2=78,cw2=ch2*CLOUD1_IMG.naturalWidth/CLOUD1_IMG.naturalHeight;c.drawImage(CLOUD1_IMG,cx2-cw2/2,220-ch2/2,cw2,ch2)}else{cloud(c,cx1,130,1.1);cloud(c,cx2,220,.9)}
    if(MTN1_IMG.complete&&MTN1_IMG.naturalWidth){var mw=700,mh=mw*MTN1_IMG.naturalHeight/MTN1_IMG.naturalWidth;c.drawImage(MTN1_IMG,330-mw/2,570-mh,mw,mh)}else mountain(c,330,570,620,440);
    /* 1단계: 산꼭대기 눈 반짝임 */
    if(st>=1){for(var i=0;i<6;i++){var a=(i*53)%60-30;c.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+i));dot(c,330+a*1.6,170+(i*29)%60,5,'#ffffff');c.globalAlpha=1}
      tag(c,'한여름에도 눈',330,104,'#f5f5f7',24)}
    /* 2단계: 열기구가 오르내림 */
    var by=st>=2?430-sm((t%8)/4)*170+sm(((t%8)-4)/4)*170:460;
    if(BALLOON1_IMG.complete&&BALLOON1_IMG.naturalWidth){var bh=235,bw=bh*BALLOON1_IMG.naturalWidth/BALLOON1_IMG.naturalHeight;c.drawImage(BALLOON1_IMG,860-bw/2,by-bh/2,bw,bh)}else hotBalloon(c,860,by,1.1);
    if(st>=2)tag(c,'올라가면 쌀쌀',860,by-142,'#f5f5f7',24);
    /* 3단계: 더 높이는? */
    if(st>=3){c.globalAlpha=.6+.4*Math.sin(t*3);arrow(c,1060,620,1060,250,'#ffd60a',8);c.globalAlpha=1;label(c,'?',1060,220,'#ffd60a',72,'center',900)}
    label(c,'그림 속 크기와 높이는 실제 비율이 아니에요',W-24,746,'rgba(255,255,255,.85)',20,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 개념 · 네 권역과 기온이 변하는 까닭 (높이 비율 아님, 기온 선은 예시값) */
(function(){
  var cv=$('#whyCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  /* 높이(km) → 화면 y : 권역마다 칸 높이를 비슷하게(비율 아님) */
  var ZB=[0,11,50,80,120],YB=[720,560,390,230,40];
  /* 같은 부피 속 공기 입자 자리: 시드 고정 난수(mulberry32) — 격자점 대각선 줄 없이 고른 랜덤 분포 */
  function rng32(seed){var s=seed>>>0;return function(){s=(s+0x6D2B79F5)>>>0;var t=Math.imul(s^(s>>>15),1|s);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}}
  var AIRW=(function(){var r=rng32(1141),a=[];for(var i=0;i<42;i++)a.push([r(),r()]);return a})();
  function Y(z){for(var i=0;i<4;i++)if(z<=ZB[i+1]||i===3){var u=(Math.min(z,120)-ZB[i])/(ZB[i+1]-ZB[i]);return YB[i]+(YB[i+1]-YB[i])*u}}
  function X(T){return 900+1.75*T}
  var NAMES=['대류권','성층권','중간권','열권'],COL=['rgba(90,170,255,.22)','rgba(191,90,242,.20)','rgba(255,159,67,.18)','rgba(255,69,58,.18)'],TC=['#64d2ff','#d9a5ff','#ffb067','#ff8a80'];
  var DIR=['위로 갈수록 낮아짐','위로 갈수록 높아짐','위로 갈수록 낮아짐','위로 갈수록 높아짐'];
  function draw(t){
    c.fillStyle='#0a1320';c.fillRect(0,0,W,H);
    var hi=st>=2?st-2:-1;
    for(var i=0;i<4;i++){var y0=YB[i+1],y1=YB[i];c.fillStyle=COL[i];c.globalAlpha=(hi<0||hi===i)?1:.35;c.fillRect(0,y0,W,y1-y0);c.globalAlpha=1}
    /* 지표 */
    c.fillStyle='#3f6a28';c.fillRect(0,720,W,40);
    /* 경계선 */
    c.setLineDash([10,8]);c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=2;
    [1,2,3].forEach(function(i){c.beginPath();c.moveTo(0,YB[i]);c.lineTo(W,YB[i]);c.stroke()});c.setLineDash([]);
    ['약 11 km','약 50 km','약 80 km'].forEach(function(s,i){label(c,s,W-14,YB[i+1]-8,'rgba(255,255,255,.75)',18,'right',700)});
    /* 권역 이름 */
    for(i=0;i<4;i++){c.globalAlpha=(hi<0||hi===i)?1:.45;label(c,NAMES[i],22,YB[i+1]+34,TC[i],28,'left',900);c.globalAlpha=1}
    /* 그래프 축 */
    c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;c.beginPath();c.moveTo(X(-100),720);c.lineTo(X(100),720);c.stroke();
    [-100,-50,0,50,100].forEach(function(v){var x=X(v);c.beginPath();c.moveTo(x,720);c.lineTo(x,712);c.stroke();label(c,(v<0?'−'+(-v):v)+'',x,748,'rgba(255,255,255,.7)',17,'center',700)});
    label(c,'기온(℃)',X(100)+2,700,'rgba(255,255,255,.7)',17,'right',700);
    /* 기온 선 */
    c.lineWidth=6;c.lineJoin='round';
    for(i=0;i<4;i++){c.strokeStyle=(hi<0||hi===i)?'#ff9f0a':'rgba(255,159,10,.35)';c.beginPath();for(var z=ZB[i];z<=ZB[i+1]+.01;z+=.5){var px=X(WX1.T(z)),py=Y(z);if(z===ZB[i])c.moveTo(px,py);else c.lineTo(px,py)}c.stroke()}
    /* 1단계: 권역마다 기온 변화 방향 (곡선 왼쪽에 나란히, 곡선·경계선과 겹치지 않게) */
    if(st===1){for(i=0;i<4;i++){var za=ZB[i]+(ZB[i+1]-ZB[i])*.2,zb=ZB[i]+(ZB[i+1]-ZB[i])*.8;if(i===3){za=82;zb=100}
      c.globalAlpha=.65+.35*Math.sin(t*3+i);arrow(c,X(WX1.T(za))-46,Y(za),X(WX1.T(zb))-46,Y(zb),'#ffd60a',6);c.globalAlpha=1;
      tag(c,DIR[i],520,(YB[i]+YB[i+1])/2+9,'#ffd60a',22)}}
    /* 2단계: 대류권 · 데워진 지표 위 공기가 올라가 식고, 식은 공기는 옆에서 내려와요 (1학년 열 단원처럼 입자 색 = 온도) */
    if(st===2){
      var gx=410,gr=c.createRadialGradient(gx,722,4,gx,722,150);gr.addColorStop(0,'rgba(255,150,60,.85)');gr.addColorStop(1,'rgba(255,150,60,0)');c.fillStyle=gr;c.fillRect(gx-150,712,300,48);
      label(c,'햇빛에 데워진 지표',gx,750,'#ffe0b0',20,'center',900);
      for(var cell=0;cell<2;cell++){var mx=cell?530:290,dir=cell?1:-1;
        for(k=0;k<22;k++){var kk=.62+.38*((k*.618)%1),th=(cell?Math.PI:0)+dir*(t*.32+k/22*6.283+kk*.9),cs=Math.cos(th),sn=Math.sin(th);
          var px=mx+112*kk*(cs<0?-1:1)*Math.pow(Math.abs(cs),.45),py=640+62*kk*(sn<0?-1:1)*Math.pow(Math.abs(sn),.45);
          /* 고리에서의 위치(0 = 지표 쪽 가운데에서 올라가기 시작) → 온도 */
          var ps=((dir*(th-(cell?Math.PI:0))+.785)/6.283)%1;if(ps<0)ps+=1;
          var tp=ps<.25?1-.25*ps/.25:ps<.5?.75-.55*(ps-.25)/.25:ps<.75?.2-.2*(ps-.5)/.25:(ps-.75)/.25;
          dot(c,px,py,7,'rgb('+Math.round(40+215*tp)+','+Math.round(110+40*Math.sin(tp*3.14)-30*tp)+','+Math.round(230-200*tp)+')')}}
      cloud(c,gx,576,.5);
      dot(c,30,628,8,'rgb(255,80,30)');label(c,'따뜻한 공기',44,635,'#ffb067',18,'left',900);
      dot(c,30,664,8,'rgb(40,110,230)');label(c,'찬 공기',44,671,'#8fd0ff',18,'left',900);
      label(c,'대류',290,648,'#f5f5f7',22,'center',900);label(c,'대류',530,648,'#f5f5f7',22,'center',900);
    }
    /* 3단계: 성층권 · 오존층이 자외선을 흡수해 공기가 데워져요 (자외선은 오존층에서 흡수되며 사라짐) */
    if(st===3){
      var oy=Y(25),bt=oy-22;rr(c,150,bt,500,44,22,'rgba(191,90,242,.38)');label(c,'오존층',215,oy+8,'#f5f5f7',22,'center',900);
      label(c,'자외선',270,92,UV,22,'right',900);
      for(k=0;k<5;k++){var sx=300+k*80,pr=(t*.35+k/5)%1,head=60+pr*(bt+70-60),tl=head-70;
        c.save();c.beginPath();c.rect(sx-20,0,40,bt);c.clip();c.strokeStyle=UV;c.lineWidth=4;c.lineCap='round';c.beginPath();
        for(var q=0;q<=35;q++){var yq=tl+q*2,xq=sx+Math.sin((yq-t*0)*.35)*7;if(q)c.lineTo(xq,yq);else c.moveTo(xq,yq)}c.stroke();c.restore();
        var ab=Math.max(0,Math.min(1,(head-bt)/70));if(ab>0&&ab<1){var gw=c.createRadialGradient(sx,oy,2,sx,oy,34);gw.addColorStop(0,'rgba(255,170,60,'+(.85*Math.sin(ab*Math.PI))+')');gw.addColorStop(1,'rgba(255,170,60,0)');c.fillStyle=gw;c.fillRect(sx-34,oy-34,68,68)}}
      label(c,'흡수한 에너지로 공기가 데워져요',400,oy+50,'#ffd60a',20,'center',900);
    }
    /* 4단계: 중간권 · 유성, 가장 추운 곳(중간권 꼭대기 = 약 80 km) */
    if(st===4){
      var mp=(t*.45)%1,hx=640-mp*330,hy=252+mp*86,ex=hx+150,ey=hy-39,fa=mp<.75?1:1-(mp-.75)/.25;
      c.save();c.globalAlpha=fa;var mg=c.createLinearGradient(ex,ey,hx,hy);mg.addColorStop(0,'rgba(255,200,120,0)');mg.addColorStop(.7,'rgba(255,225,170,.55)');mg.addColorStop(1,'rgba(255,252,235,1)');
      var nx=-(hy-ey)/155,ny=(hx-ex)/155;c.fillStyle=mg;c.beginPath();c.moveTo(ex,ey);c.lineTo(hx+nx*4,hy+ny*4);c.arc(hx,hy,4,Math.atan2(ny,nx),Math.atan2(ny,nx)+Math.PI,true);c.closePath();c.fill();
      var hg=c.createRadialGradient(hx,hy,0,hx,hy,16);hg.addColorStop(0,'rgba(255,250,230,.9)');hg.addColorStop(1,'rgba(255,220,150,0)');c.fillStyle=hg;c.fillRect(hx-16,hy-16,32,32);c.restore();
      label(c,'유성',560,320,'#fff6d0',22,'center',900);
      var cy=Y(80),cx=X(WX1.T(80));dot(c,cx,cy,10+3*Math.sin(t*4),COLD);tag(c,'가장 추운 곳 (중간권 꼭대기)',955,cy+40,COLD,18);
      label(c,'수증기가 거의 없어 구름·비가 없어요',360,374,'#c8d2dc',20,'center',800);
    }
    /* 5단계: 열권 · 오로라, 희박한 공기, 태양 에너지 직접 흡수 */
    if(st===5){
      /* 오로라 커튼 하나: 아래쪽 밝은 초록 띠에서 가는 세로 빛줄기가 위로 흐려지고(꼭대기는 옅은 붉은빛), 천천히 흔들림 */
      c.save();c.globalCompositeOperation='lighter';c.lineCap='round';
      function aBase(u){return 172+9*Math.sin(u*6.5+t*.55)+4*Math.sin(u*17+t*1.1)}
      function aX(u){return 145+u*260+16*Math.sin(u*4.5+t*.42)+5*Math.sin(u*12-t*.8)}
      c.shadowColor='rgba(80,255,140,.9)';c.shadowBlur=18;c.strokeStyle='rgba(120,255,160,.55)';c.lineWidth=5;c.beginPath();
      for(var r=0;r<=60;r++){var u=r/60;if(r)c.lineTo(aX(u),aBase(u));else c.moveTo(aX(u),aBase(u))}c.stroke();c.shadowBlur=0;
      for(r=0;r<=130;r++){u=r/130;var rx=aX(u),by=aBase(u),env=Math.pow(Math.sin(u*Math.PI),.6);
        var br=+(env*(.3+.7*(.5+.5*Math.sin(r*1.9+t*1.7))*(.6+.4*Math.sin(r*.23-t*.6)))).toFixed(3),hh=105+22*Math.sin(u*7+t*.35)+10*Math.sin(r*.8);
        var ag=c.createLinearGradient(0,by,0,by-hh);ag.addColorStop(0,'rgba(170,255,190,'+(.95*br).toFixed(3)+')');ag.addColorStop(.12,'rgba(70,235,125,'+(.75*br).toFixed(3)+')');ag.addColorStop(.65,'rgba(40,190,110,'+(.28*br).toFixed(3)+')');ag.addColorStop(1,'rgba(210,70,120,'+(.18*br).toFixed(3)+')');
        c.strokeStyle=ag;c.lineWidth=2.8;c.beginPath();c.moveTo(rx,by);c.lineTo(rx+2*Math.sin(t*.7+r*.3),by-hh);c.stroke()}
      c.restore();
      label(c,'오로라',275,214,'#5ce68a',22,'center',900);
      /* 같은 부피 속 공기 입자: 대류권(빽빽) · 열권(드문드문) */
      label(c,'같은 부피 속 공기 입자 (수는 과장)',565,66,'#c8d2dc',17,'center',800);
      var bx=[440,575],bw=120,byy=82;
      for(k=0;k<2;k++){rr(c,bx[k],byy,bw,bw,10,'rgba(0,0,0,.35)');c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=2;c.beginPath();c.roundRect(bx[k],byy,bw,bw,10);c.stroke()}
      for(k=0;k<42;k++){var ap=AIRW[k],ax0=bx[0]+12+ap[0]*92,ay0=byy+12+ap[1]*92;dot(c,ax0+4*Math.sin(t*5+k*1.3)+3*Math.sin(t*8.3+k),ay0+4*Math.cos(t*4.7+k*2.1)+3*Math.sin(t*7.1+k*.7),4,'#8fd0ff')}
      var V=[[73,51],[-61,83],[47,-89]];
      for(k=0;k<3;k++){var w=bw-16,qx=((k*31+V[k][0]*t)%(2*w)+2*w)%(2*w),qy=((k*53+V[k][1]*t)%(2*w)+2*w)%(2*w);dot(c,bx[1]+8+(qx<w?qx:2*w-qx),byy+8+(qy<w?qy:2*w-qy),4.5,'#ffb0a8')}
      label(c,'대류권',bx[0]+bw/2,222,'#8fd0ff',18,'center',900);label(c,'열권',bx[1]+bw/2,222,'#ffb0a8',18,'center',900);
      /* 태양 에너지 */
      for(k=0;k<3;k++){c.globalAlpha=.45+.55*Math.abs(Math.sin(t*2+k));arrow(c,1100,152+k*20,965-k*20,152+k*20,'#ffd60a',5);c.globalAlpha=1}
      label(c,'태양 에너지 직접 흡수',1100,132,'#ffd60a',20,'right',900);
    }
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-why',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(0)}});
})();

/* 표지 모션: 땅에서 별이 보이는 하늘까지, 올라가며 부푸는 관측 풍선 (숫자·권역 이름 없음) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#03060f');g.addColorStop(.35,'#0d2347');g.addColorStop(.75,'#3f86c4');g.addColorStop(1,'#a9d6f2');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<60;i++){var a=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1),b=(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1);c.globalAlpha=(.2+.6*Math.abs(Math.sin(t*1.3+i)))*(1-b);dot(c,1100+a*820,b*420,1.5+2*((i*13)%3)/2,'#fff')}c.globalAlpha=1;
  /* 둥근 지구 */
  c.fillStyle='#3f6a28';c.beginPath();c.ellipse(1500,1600,1100,640,0,0,6.283);c.fill();
  c.strokeStyle='rgba(140,200,255,.55)';c.lineWidth=16;c.beginPath();c.ellipse(1500,1600,1110,650,0,3.6,5.8);c.stroke();
  cloud(c,1300,830,1.2);cloud(c,1760,760,1);
  var u=(t*.08)%1,by=900-u*700,r=40+u*50;c.globalAlpha=u>.92?(1-u)/.08:1;wxBalloon(c,1560,by,r);c.globalAlpha=1;
  label(c,'?',1700,260,'#ffd60a',90,'center',900);
};

/* 정리 카드 */
/* 카드 속 작은 오로라 커튼(8쪽과 같은 모양) */
function miniAurora(c,x0,x1,base,hh,t){c.save();c.globalCompositeOperation='lighter';c.lineCap='round';
  function bY(u){return base+5*Math.sin(u*6.5+t*.55)+2*Math.sin(u*17+t*1.1)}function bX(u){return x0+u*(x1-x0)+8*Math.sin(u*4.5+t*.42)}
  c.shadowColor='rgba(80,255,140,.9)';c.shadowBlur=10;c.strokeStyle='rgba(120,255,160,.55)';c.lineWidth=3;c.beginPath();for(var r=0;r<=40;r++){var u=r/40;if(r)c.lineTo(bX(u),bY(u));else c.moveTo(bX(u),bY(u))}c.stroke();c.shadowBlur=0;
  for(r=0;r<=80;r++){u=r/80;var env=Math.pow(Math.sin(u*Math.PI),.6),br=+(env*(.3+.7*(.5+.5*Math.sin(r*1.9+t*1.7))*(.6+.4*Math.sin(r*.23-t*.6)))).toFixed(3),h=hh*(1+.18*Math.sin(u*7+t*.35)),by=bY(u),rx=bX(u);
    var ag=c.createLinearGradient(0,by,0,by-h);ag.addColorStop(0,'rgba(170,255,190,'+(.95*br).toFixed(3)+')');ag.addColorStop(.12,'rgba(70,235,125,'+(.75*br).toFixed(3)+')');ag.addColorStop(.65,'rgba(40,190,110,'+(.28*br).toFixed(3)+')');ag.addColorStop(1,'rgba(210,70,120,'+(.18*br).toFixed(3)+')');
    c.strokeStyle=ag;c.lineWidth=2;c.beginPath();c.moveTo(rx,by);c.lineTo(rx+1.5*Math.sin(t*.7+r*.3),by-h);c.stroke()}
  c.restore()}
/* 카드 속 유성: 머리가 밝고 꼬리가 흐려지는 빛줄기 하나 */
function meteor(c,hx,hy,ex,ey,a){c.save();c.globalAlpha=a;var L=Math.hypot(ex-hx,ey-hy),nx=-(ey-hy)/L,ny=(ex-hx)/L,g=c.createLinearGradient(ex,ey,hx,hy);
  g.addColorStop(0,'rgba(255,200,120,0)');g.addColorStop(.7,'rgba(255,225,170,.55)');g.addColorStop(1,'rgba(255,252,235,1)');c.fillStyle=g;c.beginPath();c.moveTo(ex,ey);c.lineTo(hx+nx*3,hy+ny*3);c.lineTo(hx-nx*3,hy-ny*3);c.closePath();c.fill();
  var hg=c.createRadialGradient(hx,hy,0,hx,hy,10);hg.addColorStop(0,'rgba(255,250,230,.9)');hg.addColorStop(1,'rgba(255,220,150,0)');c.fillStyle=hg;c.fillRect(hx-10,hy-10,20,20);c.restore()}
/* 카드 속 자외선: 위에서 내려와 오존층에 닿으면 흡수되며 사라짐 */
function uvWave(c,sx,top,bt,pr,t){var head=top+pr*(bt+40-top),tl=head-40;c.save();c.beginPath();c.rect(sx-12,top-8,24,bt-top+8);c.clip();c.strokeStyle=UV;c.lineWidth=3;c.lineCap='round';c.beginPath();
  for(var q=0;q<=20;q++){var yq=tl+q*2,xq=sx+Math.sin(yq*.45)*5;if(q)c.lineTo(xq,yq);else c.moveTo(xq,yq)}c.stroke();c.restore();
  var ab=Math.max(0,Math.min(1,(head-bt)/40));if(ab>0&&ab<1){var gw=c.createRadialGradient(sx,bt+14,1,sx,bt+14,20);gw.addColorStop(0,'rgba(255,170,60,'+(.85*Math.sin(ab*Math.PI)).toFixed(3)+')');gw.addColorStop(1,'rgba(255,170,60,0)');c.fillStyle=gw;c.fillRect(sx-20,bt-6,40,40)}}
END=[
  /* ① 높이에 따른 기온 변화로 네 권역 (8쪽 그래프와 같은 기온 선) */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var ZB=[0,11,50,80,120],YB=[262,206,146,90,34],COL=['rgba(90,170,255,.28)','rgba(191,90,242,.26)','rgba(255,159,67,.24)','rgba(255,69,58,.24)'],N=['대류권','성층권','중간권','열권'],TC=['#64d2ff','#d9a5ff','#ffb067','#ff8a80'];
    function Yz(z){for(var i=0;i<4;i++)if(z<=ZB[i+1]||i===3)return YB[i]+(YB[i+1]-YB[i])*(Math.min(z,120)-ZB[i])/(ZB[i+1]-ZB[i])}
    function Xt(T){return 330+.85*T}
    for(var i=0;i<4;i++){c.fillStyle=COL[i];c.fillRect(16,YB[i+1],w-32,YB[i]-YB[i+1]);label(c,N[i],30,YB[i+1]+34,TC[i],20,'left',900)}
    c.setLineDash([6,5]);c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1.5;[1,2,3].forEach(function(i){c.beginPath();c.moveTo(16,YB[i]);c.lineTo(w-16,YB[i]);c.stroke()});c.setLineDash([]);
    c.strokeStyle='#ff9f0a';c.lineWidth=4;c.lineJoin='round';c.beginPath();for(var z=0;z<=120;z+=.5){var px=Xt(WX1.T(z)),py=Yz(z);if(z)c.lineTo(px,py);else c.moveTo(px,py)}c.stroke();
    label(c,'기온 →',w-24,286,'rgba(255,255,255,.7)',16,'right',700)},
  /* ② 성층권: 오존층이 자외선 흡수 · 대류권: 구름·비 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');c.fillStyle='rgba(191,90,242,.22)';c.fillRect(16,16,w-32,128);c.fillStyle='rgba(90,170,255,.24)';c.fillRect(16,150,w-32,134);
    label(c,'성층권',30,46,'#d9a5ff',20,'left',900);label(c,'대류권',30,180,'#64d2ff',20,'left',900);
    rr(c,120,96,300,30,15,'rgba(191,90,242,.5)');label(c,'오존층',168,118,'#f5f5f7',18,'center',800);
    for(var k=0;k<3;k++)uvWave(c,240+k*60,24,96,(t*.5+k/3)%1,t);
    label(c,'자외선 흡수',w-26,58,UV,18,'right',900);
    cloud(c,250,218,.55);for(k=0;k<5;k++){var rv=(t*1.2+k/5)%1;c.strokeStyle='rgba(160,210,255,.9)';c.lineWidth=3;c.beginPath();c.moveTo(225+k*12,236+rv*36);c.lineTo(221+k*12,248+rv*36);c.stroke()}
    label(c,'구름·비·눈',w-26,250,'#c8e6ff',18,'right',900)},
  /* ③ 열권: 오로라, 공기 희박 · 중간권: 유성 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');c.fillStyle='rgba(255,69,58,.2)';c.fillRect(16,16,w-32,128);c.fillStyle='rgba(255,159,67,.2)';c.fillRect(16,150,w-32,134);
    label(c,'열권',30,46,'#ff8a80',20,'left',900);label(c,'중간권',30,180,'#ffb067',20,'left',900);
    miniAurora(c,110,290,124,78,t);
    label(c,'오로라 · 공기 희박',w-26,58,'#30d158',18,'right',900);
    var mp=(t*.45)%1,hx=380-mp*200,hy=186+mp*58;meteor(c,hx,hy,hx+90,hy-26,mp<.75?1:1-(mp-.75)/.25);
    label(c,'유성',w-26,250,'#fff6d0',18,'right',900)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(0,function(c,w,h,t){EndFx.flow(c,[[0.690*w,0.871*h],[0.570*w,0.686*h],[0.570*w,0.641*h],[0.591*w,0.582*h],[0.662*w,0.495*h],[0.519*w,0.303*h],[0.538*w,0.230*h],[0.591*w,0.188*h],[0.675*w,0.157*h],[0.814*w,0.115*h]],t,4,'#ffffff')});
