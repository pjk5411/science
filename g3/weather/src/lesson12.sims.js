/* 날씨와 기후 변화 12차시 「전선」 · 장면 그림과 실험 연결
   실험: wx12-core.js 의 WX12.createTank(칸막이 수조) · createFront(밀고 들어오는 공기) · createOcc(따라잡기·힘겨루기)
   과학 약속: 성질이 다른 두 공기가 만나면 바로 섞이지 않고, 찬 공기는 아래로·따뜻한 공기는 위로 가며 경계면(전선면)이 생김.
   전선면이 땅과 만나는 선 = 전선. 한랭 전선: 찬 공기가 밀고 들어옴, 전선면 가파름, 높이 솟은 구름(적운형), 전선 뒤 좁은 곳에 강한 비, 지나면 기온 내려감.
   온난 전선: 따뜻한 공기가 밀고 들어옴, 전선면 완만, 넓게 퍼진 구름(층운형), 전선 앞 넓은 곳에 약한 비, 지나면 기온 올라감.
   폐색 전선: 빠른 한랭 전선이 온난 전선을 따라잡아 겹침(따뜻한 공기가 땅에서 들려 올라감). 정체 전선: 두 공기의 세력이 비슷해 한곳에 오래 머묾(장마 전선).
   기단 이름은 11차시, 중위도 저기압(두 전선을 함께 달고 이동)은 13차시라 그리지 않음.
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
function byStep(at){var mine=false;return function(core,s){var i=core.info();if(s>=at){if(!i.reveal){core.reveal(1);mine=true}}else if(mine){core.reveal(0);mine=false}}}
bindLab('sc-tank','#tankCv','#tankLog','#tankRe',function(){return WX12.createTank()},byStep(2));
bindLab('sc-front','#frontCv','#frontLog','#frontRe',function(){return WX12.createFront()},byStep(2));
bindLab('sc-occ','#occCv','#occLog','#occRe',function(){return WX12.createOcc()},byStep(2));
}catch(e){console.error(e)}

try{
/* AI 일러스트 PNG (assets/img): 마을 스트립 */
var VIL12_IMG=new Image();VIL12_IMG.src='../../assets/img/village-strip.png';
/* cloud.png : 맑은 구름은 그대로, 소나기 먹구름은 어두운 톤을 캐시해 입힌다 (dark 0~1) */
var CL12_IMG=new Image();CL12_IMG.src='../../assets/img/cloud.png';
var _ct12={};
function cld12(k){if(!(CL12_IMG.complete&&CL12_IMG.naturalWidth))return null;var b=Math.round(k*100);if(!_ct12[b]){var cv=document.createElement('canvas');cv.width=CL12_IMG.naturalWidth;cv.height=CL12_IMG.naturalHeight;var x=cv.getContext('2d');x.drawImage(CL12_IMG,0,0);if(b>0){x.globalCompositeOperation='source-atop';x.fillStyle='rgba(22,32,52,'+(b/100)+')';x.fillRect(0,0,cv.width,cv.height)}_ct12[b]=cv}return _ct12[b]}
function cloud12(c,x,y,w,h,dark,alpha){var im=cld12(dark||0);if(!im)return false;var s=Math.min(w/im.width,h/im.height),dw=im.width*s,dh=im.height*s;c.save();if(alpha!=null)c.globalAlpha=alpha;c.drawImage(im,x+(w-dw)/2,y+h-dh,dw,dh);c.restore();return true}
/* 천둥 순간 번쩍임: 2.8초마다 한 번, 아주 짧게 두 번(뒤쪽은 약하게) */
function bolt12(t){var u=(t+.045)%2.8;if(u<.09)return Math.sin(u/.09*Math.PI);if(u>.16&&u<.25)return .65*Math.sin((u-.16)/.09*Math.PI);return 0}
/* 번개 줄기 섬광 : 먹구름에서 땅으로 떨어지는 지그재그 줄기 하나와 짧은 가지 (마을은 건드리지 않음) */
function bolt12draw(c,f){
  var P=[[950,238],[924,302],[958,312],[930,384],[966,396],[938,470],[974,484],[946,552],[966,600]],B=[[966,396],[1006,444],[990,480],[1014,522]];
  c.save();c.globalCompositeOperation='lighter';c.lineJoin='round';c.lineCap='round';
  function ln(a,w,col){c.strokeStyle=col;c.lineWidth=w;c.beginPath();a.forEach(function(p,i){i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.stroke()}
  ln(P,22,'rgba(140,190,255,'+(.26*f)+')');ln(P,10,'rgba(190,220,255,'+(.55*f)+')');ln(P,4.5,'rgba(244,249,255,'+(.98*f)+')');
  ln(B,14,'rgba(140,190,255,'+(.14*f)+')');ln(B,4,'rgba(224,240,255,'+(.8*f)+')');
  c.restore();
}
function scene(id,cvId,draw){var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function lp(ts){if(!t0)t0=ts;draw(c,W,H,(ts-t0)/1000,st);rf=requestAnimationFrame(lp)}
  draw(c,W,H,0,0);reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(c,W,H,0,s)}})}
function sky(c,x,y,w,h,a,b){var g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(x,y,w,h)}
function lerpC(a,b,u){return 'rgb('+[0,1,2].map(function(i){return Math.round(a[i]+(b[i]-a[i])*u)}).join(',')+')'}
/* 단면 한 칸: 땅 위 찬 공기 쐐기(전선 xf, 기울기 k), 구름·비 */
function wedge(c,x0,x1,gy,xf,cap,k,dir,col){c.beginPath();c.moveTo(xf,gy);
  if(dir>0){for(var x=xf;x>=x0;x-=4)c.lineTo(x,gy-cap*(1-Math.exp(-(xf-x)*k/cap)));c.lineTo(x0,gy)}
  else{for(x=xf;x<=x1;x+=4)c.lineTo(x,gy-cap*(1-Math.exp(-(x-xf)*k/cap)));c.lineTo(x1,gy)}
  c.closePath();c.fillStyle=col||'rgba(60,120,220,.85)';c.fill();
  c.strokeStyle='#fff';c.lineWidth=3;c.setLineDash([10,7]);c.beginPath();
  if(dir>0){for(x=xf;x>=x0;x-=4){var y=gy-cap*(1-Math.exp(-(xf-x)*k/cap));if(x===xf)c.moveTo(x,y);else c.lineTo(x,y)}}
  else{for(x=xf;x<=x1;x+=4){y=gy-cap*(1-Math.exp(-(x-xf)*k/cap));if(x===xf)c.moveTo(x,y);else c.lineTo(x,y)}}
  c.stroke();c.setLineDash([])}
function hFn(xf,cap,k,dir){return function(x){var d=dir>0?xf-x:x-xf;return d<=0?0:cap*(1-Math.exp(-d*k/cap))}}
function townRow(c,xs,gy,s){xs.forEach(function(x,i){WX12.house(c,x,gy,s||1);if(i%2===0)WX12.tree(c,x+28*(s||1),gy,s||1)})}
function symBox(c,x,y,kind,t){rr(c,x,y,180,124,12,'rgba(10,14,22,.82)');c.fillStyle=kind==='C'?'rgba(70,140,230,.25)':'rgba(70,140,230,.25)';c.fillRect(x+8,y+8,82,88);c.fillStyle='rgba(255,140,80,.22)';c.fillRect(x+90,y+8,82,88);
  if(kind==='O'){c.fillStyle='rgba(110,170,235,.3)';c.fillRect(x+90,y+8,82,88)}
  if(kind==='W'){c.fillStyle='rgba(255,140,80,.22)';c.fillRect(x+8,y+8,82,88);c.fillStyle='rgba(70,140,230,.25)';c.fillRect(x+90,y+8,82,88)}
  WX12.frontLine(c,x+90,y+12,y+92,kind,1,t);label(c,'일기도 기호',x+90,y+116,'#c7c7cc',15,'center',800)}
function hFront(c,x0,x1,y,kind,side,t){c.save();c.translate(x0,y);c.rotate(-Math.PI/2);WX12.frontLine(c,0,0,x1-x0,kind,-side,t);c.restore()}

/* 도입 · 한 마을의 오후 (화살표·정답 단서 없음) */
scene('sc-intro','#introCv',function(c,W,H,t,st){
  var ph=Math.max(0,st-1),GY=600;
  var top=[[96,160,220],[34,40,54],[120,170,215]][ph],bot=[[210,230,245],[88,94,106],[200,220,235]][ph];
  sky(c,0,0,W,GY,lerpC(top,top,0),lerpC(bot,bot,0));
  if(ph!==1){var sx=ph?640:820,sy=ph?130:120;var g=c.createRadialGradient(sx,sy,40,sx,sy,150);g.addColorStop(0,'rgba(255,236,170,.35)');g.addColorStop(1,'rgba(255,236,170,0)');c.fillStyle=g;c.fillRect(sx-160,sy-160,320,320);dot(c,sx,sy,46,'rgba(255,236,170,.95)')}
  /* 구름은 cloud.png 로 : 맑은 날 밝은 구름, 소나기 때는 어두운 톤 두 겹 */
  if(ph===0){cloud12(c,350,50,260,128,0,.94);cloud12(c,600,26,215,106,.05,.9)}
  if(ph===1){cloud12(c,150,-34,600,330,.58,1);cloud12(c,420,-2,600,344,.80,1);WX12.rain(c,470,870,300,GY,2,t,1)}
  if(ph===2){cloud12(c,824,-24,430,236,.72,1);cloud12(c,1010,18,300,172,.62,.95);WX12.rain(c,900,1120,210,GY,2,t,.75);
    cloud12(c,330,56,235,120,0,.9);cloud12(c,120,112,190,100,.05,.86)}
  /* 번개 : 하늘·먹구름이 은은하게 번쩍이고 줄기가 짧게 번쩍 (마을은 흔들지 않음) */
  var fl=ph===1?bolt12(t):0;
  if(ph===1){
    c.save();c.globalCompositeOperation='lighter';
    var fg=c.createRadialGradient(690,170,20,690,170,380);fg.addColorStop(0,'rgba(206,228,255,'+(.10+.46*fl)+')');fg.addColorStop(.45,'rgba(150,190,240,'+(.04+.20*fl)+')');fg.addColorStop(1,'rgba(120,170,230,0)');
    c.fillStyle=fg;c.fillRect(300,0,760,600);c.restore();
    if(fl>.01){c.fillStyle='rgba(170,205,245,'+(.11*fl)+')';c.fillRect(0,0,W,GY);bolt12draw(c,fl)}
  }
  /* 땅 · 마을 (땅 위에 수평·고정) */
  var gg=c.createLinearGradient(0,GY,0,H);gg.addColorStop(0,ph===1?'#3f5a34':'#5f8a46');gg.addColorStop(1,'#2e4527');c.fillStyle=gg;c.fillRect(0,GY,W,H-GY);
  if(VIL12_IMG.complete&&VIL12_IMG.naturalWidth){var vw12=680,vh12=vw12*VIL12_IMG.naturalHeight/VIL12_IMG.naturalWidth;c.drawImage(VIL12_IMG,560-vw12/2,GY+6-vh12,vw12,vh12)}
  else{[[330,1.5],[400,1.3],[860,1.4],[940,1.6]].forEach(function(p){WX12.tree(c,p[0],GY,p[1]*1.6)});
  [[500,2],[590,2.2],[690,1.9],[780,2.1]].forEach(function(p){WX12.house(c,p[0],GY,p[1])});}
  /* 기온 알림판 */
  var T=[26,24,17][ph];rr(c,40,300,220,250,18,'rgba(10,14,22,.82)');c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2;c.stroke();
  label(c,'마을 기온',150,342,'#c7c7cc',22,'center',800);label(c,T+' ℃',150,410,T>20?'#ffb37a':'#9fd0ff',54,'center',900);
  rr(c,80,440,140,16,8,'rgba(255,255,255,.15)');rr(c,80,440,140*(T-10)/20,16,8,T>20?'#ff8a3d':'#5ab8ff');
  label(c,['오후 2시','오후 3시','오후 4시'][ph],150,515,'#fff',26,'center',900);
  if(ph===1)label(c,'우르르 쾅!',300,90,'rgba(255,255,255,.85)',30,'left',900);
  if(!st)label(c,'한 마을의 오후를 차례로 봐요',W/2,H-24,'rgba(255,255,255,.85)',24,'center',800);
  label(c,'간단히 그린 그림',W-14,H-10,'rgba(255,255,255,.7)',16,'right',700);
});

/* 개념 · 전선면과 전선 (입체 상자) */
scene('sc-face','#faceCv',function(c,W,H,t,st){
  c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
  var X0=110,X1=800,GY=640,TOP=250,DX=200,DY=-170,xf=560,cap=270,k=2.2,h=hFn(xf,cap,k,1);
  /* 뒤판 · 바닥 */
  c.fillStyle='rgba(255,150,90,.10)';c.beginPath();c.moveTo(X0+DX,TOP+DY);c.lineTo(X1+DX,TOP+DY);c.lineTo(X1+DX,GY+DY);c.lineTo(X0+DX,GY+DY);c.closePath();c.fill();
  c.fillStyle='#3e5a33';c.beginPath();c.moveTo(X0,GY);c.lineTo(X1,GY);c.lineTo(X1+DX,GY+DY);c.lineTo(X0+DX,GY+DY);c.closePath();c.fill();
  /* 뒤쪽 찬 공기 단면 */
  c.beginPath();c.moveTo(xf+DX,GY+DY);for(var x=xf;x>=X0;x-=4)c.lineTo(x+DX,GY+DY-h(x));c.lineTo(X0+DX,GY+DY);c.closePath();c.fillStyle='rgba(40,90,190,.7)';c.fill();
  /* 전선면 (곡면 띠) */
  c.beginPath();for(x=X0;x<=xf;x+=4)c.lineTo(x,GY-h(x));for(x=xf;x>=X0;x-=4)c.lineTo(x+DX,GY+DY-h(x));c.closePath();
  var on1=st>=1,pul=on1?.55+.2*Math.sin(t*3):.0;c.fillStyle=on1?'rgba(255,214,10,'+pul+')':'rgba(150,190,240,.55)';c.fill();
  c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1.5;for(var j=1;j<6;j++){var xx=X0+(xf-X0)*j/6;c.beginPath();c.moveTo(xx,GY-h(xx));c.lineTo(xx+DX,GY+DY-h(xx));c.stroke()}
  /* 앞쪽 단면 */
  c.beginPath();c.moveTo(xf,GY);for(x=xf;x>=X0;x-=4)c.lineTo(x,GY-h(x));c.lineTo(X0,GY);c.closePath();c.fillStyle='rgba(60,125,225,.92)';c.fill();
  c.strokeStyle='#fff';c.lineWidth=3;c.setLineDash([10,7]);c.beginPath();for(x=xf;x>=X0;x-=4){var y=GY-h(x);if(x===xf)c.moveTo(x,y);else c.lineTo(x,y)}c.stroke();c.setLineDash([]);
  c.fillStyle='rgba(255,150,90,.12)';c.beginPath();c.moveTo(X0,TOP);c.lineTo(X1,TOP);c.lineTo(X1,GY);c.lineTo(xf,GY);for(x=xf;x>=X0;x-=4)c.lineTo(x,GY-h(x));c.closePath();c.fill();
  /* 상자 테두리 */
  c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=2;c.strokeRect(X0,TOP,X1-X0,GY-TOP);
  c.beginPath();[[X0,TOP],[X1,TOP],[X1,GY]].forEach(function(p){c.moveTo(p[0],p[1]);c.lineTo(p[0]+DX,p[1]+DY)});c.moveTo(X0+DX,TOP+DY);c.lineTo(X1+DX,TOP+DY);c.lineTo(X1+DX,GY+DY);c.stroke();
  /* 전선 (땅 위의 선) */
  var on2=st>=2;c.strokeStyle=on2?'#ffd60a':'rgba(255,255,255,.75)';c.lineWidth=on2?9:4;c.lineCap='round';c.beginPath();c.moveTo(xf,GY);c.lineTo(xf+DX,GY+DY);c.stroke();
  label(c,'찬 공기',260,GY-40,'#dcecff',30,'center',900);label(c,'따뜻한 공기',760,TOP+70,'#ffd9b0',30,'center',900);
  if(st>=3){label(c,'무거워 아래',260,GY-6,'#bfe6ff',22,'center',800);label(c,'가벼워 위',760,TOP+104,'#ffd9b0',22,'center',800);
    for(var i=0;i<4;i++){var u=((t*.3+i/4)%1),ax=xf-20-u*380,ay=GY-h(ax)-20,bx=ax-40,by=GY-h(bx)-20;c.globalAlpha=Math.sin(u*Math.PI);arrow(c,ax,ay,bx,by,'#ffb37a',6);c.globalAlpha=1}
    tag(c,'따뜻한 공기가 전선면을 타고 올라가요',560,200,'#ffb37a',21)}
  if(on1)tag(c,'전선면 · 두 공기의 경계면',300,GY-h(300)-36,'#ffd60a',22);
  if(on2)tag(c,'전선 · 전선면이 땅과 만나는 선',xf+DX/2+40,GY+DY/2+52,'#ffd60a',22);
  /* 안내문 두 개는 왼쪽(상자 아래)·오른쪽 아래로 나눠 폰 글자 확대에서도 겹치지 않게 한다 */
  if(!st)label(c,'찬 공기와 따뜻한 공기가 만난 곳을 크게 그렸어요',440,H-24,'rgba(255,255,255,.85)',22,'center',800);
  label(c,'높이 과장 · 입체로 간단히 그린 그림',W-14,H-10,'rgba(255,255,255,.7)',16,'right',700);
});

/* 개념 · 한랭 전선과 온난 전선 비교 */
scene('sc-two','#twoCv',function(c,W,H,t,st){
  c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
  [0,1].forEach(function(r){var y0=r?392:24,ph=338,GY=y0+ph-34,X0=20,X1=W-20,on=st>=r+1;
    sky(c,X0,y0,X1-X0,ph,'#3a3346','#5b6577');c.save();c.beginPath();c.roundRect(X0,y0,X1-X0,ph,16);c.clip();
    if(!on){c.fillStyle='rgba(13,21,32,.7)';c.fillRect(X0,y0,X1-X0,ph);c.restore();rr(c,X0,y0,X1-X0,ph,16);c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=2;c.setLineDash([8,8]);c.stroke();c.setLineDash([]);
      label(c,r?'②':'①',W/2,y0+ph/2+24,'rgba(255,255,255,.25)',64,'center',900);return}
    if(!r){var xf=720,h=hFn(xf,230,2.4,1);c.fillStyle='rgba(255,140,80,.14)';c.fillRect(X0,y0,X1-X0,ph);
      wedge(c,X0,X1,GY,xf,230,2.4,1);WX12.rain(c,xf-150,xf+12,GY-200,GY,2,t,1);WX12.tower(c,xf-30,GY-190,y0+20,190,1);
      for(var i=0;i<3;i++){var u=((t*.5+i/3)%1);c.globalAlpha=Math.sin(u*Math.PI);arrow(c,xf+30+i*30,GY-40-u*160,xf+30+i*30,GY-80-u*160,'#ffb37a',4);c.globalAlpha=1}
      label(c,'찬 공기',200,GY-30,'#dcecff',24,'center',900);label(c,'따뜻한 공기',990,GY-60,'#ffd9b0',24,'center',900);
      var ax=200+((t*60)%140);arrow(c,ax,GY-80,ax+70,GY-80,'#bfe6ff',6);
      tag(c,'한랭 전선',360,y0+36,'#9fd0ff',24);tag(c,'전선면 가파름',xf-210,GY-h(xf-210)-24,'#fff',19);tag(c,'높이 솟은 구름',xf+150,y0+196,'#fff',19);tag(c,'전선 뒤 좁은 곳 · 강한 비',xf-60,GY+22,'#8fd0ff',19);
      symBox(c,X1-196,y0+14,'C',t);
      if(st>=3)tag(c,'지나간 뒤: 기온 내려감',220,y0+150,'#9fd0ff',20)}
    else{var xw=320,h2=hFn(xw,300,.32,1);c.fillStyle='rgba(255,140,80,.14)';c.fillRect(X0,y0,X1-X0,ph);
      /* 따뜻한 공기가 오른쪽에서 왼쪽으로 · 찬 공기는 왼쪽 앞(전선 앞) */
      wedge(c,X0,X1,GY,xw,300,.32,-1);
      var hw=function(x){return x<=xw?0:300*(1-Math.exp(-(x-xw)*.32/300))};
      WX12.rain(c,xw+6,xw+470,GY-140,GY,1,t,1);
      WX12.sheet(c,xw-10,X1+20,function(x){return GY-hw(x)-20},function(x){return 58*(1-(x-xw)/(X1-xw))+12},1);
      label(c,'찬 공기',900,GY-30,'#dcecff',24,'center',900);label(c,'따뜻한 공기',150,GY-110,'#ffd9b0',24,'center',900);
      var bx=80+((t*50)%120);arrow(c,bx,GY-60,bx+60,GY-60,'#ffb37a',6);
      tag(c,'온난 전선',560,y0+36,'#ffb3a8',24);tag(c,'전선면 완만함',xw+470,GY-hw(xw+470)-56,'#fff',19);tag(c,'넓게 퍼진 구름',xw+640,y0+96,'#fff',19);tag(c,'전선 앞 넓은 곳 · 약한 비',xw+240,GY+22,'#cfe6ff',19);
      symBox(c,X0+16,y0+14,'W',t);
      if(st>=3)tag(c,'지나간 뒤: 기온 올라감',560,y0+86,'#ffb3a8',20)}
    c.restore();var gx=c.createLinearGradient(0,GY,0,GY+34);gx.addColorStop(0,'#5f8a46');gx.addColorStop(1,'#2e4527');c.fillStyle=gx;c.fillRect(X0,GY,X1-X0,34)});
  label(c,'옆에서 본 단면 · 높이 크게 과장 · 기호는 위에서 본 일기도의 표시',W-14,H-6,'rgba(255,255,255,.72)',15,'right',700);
});

/* 개념 · 폐색 전선과 정체 전선 */
scene('sc-occs','#occsCv',function(c,W,H,t,st){
  c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
  [0,1].forEach(function(p){var x0=p?566:20,w=534,y0=24,ph=520,GY=y0+ph-40,on=st>=p+1;
    sky(c,x0,y0,w,ph,'#3a3346','#5b6577');c.save();c.beginPath();c.roundRect(x0,y0,w,ph,16);c.clip();
    if(!on){c.fillStyle='rgba(13,21,32,.7)';c.fillRect(x0,y0,w,ph);c.restore();rr(c,x0,y0,w,ph,16);c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=2;c.setLineDash([8,8]);c.stroke();c.setLineDash([]);label(c,p?'②':'①',x0+w/2,y0+ph/2+20,'rgba(255,255,255,.25)',64,'center',900);return}
    c.fillStyle='rgba(255,140,80,.14)';c.fillRect(x0,y0,w,ph);
    if(!p){var xc=x0+300,hc=hFn(xc,250,2.3,1),hk=function(x){return x<=xc-20?0:170*(1-Math.exp(-(x-xc+20)*.9/170))};
      c.beginPath();c.moveTo(xc-20,GY);for(var x=xc-20;x<=x0+w;x+=4)c.lineTo(x,GY-hk(x));c.lineTo(x0+w,GY);c.closePath();c.fillStyle='rgba(110,170,235,.6)';c.fill();
      wedge(c,x0,x0+w,GY,xc,250,2.3,1);
      WX12.rain(c,xc-120,xc+120,GY-170,GY,1,t,1);WX12.tower(c,xc,GY-250,y0+40,170,.9);
      for(var i=0;i<3;i++){var u=((t*.5+i/3)%1);c.globalAlpha=Math.sin(u*Math.PI);arrow(c,xc-30+i*30,GY-250-u*50,xc-30+i*30,GY-290-u*50,'#ffb37a',4);c.globalAlpha=1}
      label(c,'찬 공기',x0+110,GY-24,'#dcecff',22,'center',900);label(c,'덜 찬 공기',x0+w-90,GY-24,'#e4f0ff',22,'center',900);tag(c,'따뜻한 공기 (들려 올라감)',x0+170,y0+40,'#ffd9b0',20);
      tag(c,'폐색 전선',x0+90,y0+92,'#e0b8ff',23);symBox(c,x0+w-196,y0+14,'O',t)}
    else{var xs=x0+280,hs=hFn(xs,260,.7,1);wedge(c,x0,x0+w,GY,xs,260,.7,1);
      WX12.sheet(c,x0-10,xs+10,function(x){return GY-hs(x)-18},function(x){return 50*((x-x0)/(xs-x0))*.6+18},1);WX12.rain(c,x0+60,xs,GY-150,GY,1,t,1);
      var pw=Math.sin(t*1.6)*6;arrow(c,x0+40,GY-24,x0+130+pw,GY-24,'#5ab8ff',8);arrow(c,x0+w-40,GY-150,x0+w-130-pw,GY-150,'#ff8a5c',8);
      label(c,'찬 공기',x0+90,GY-56,'#dcecff',22,'center',900);label(c,'따뜻한 공기',x0+w-110,GY-190,'#ffd9b0',22,'center',900);
      tag(c,'정체 전선',x0+90,y0+40,'#fff',23);symBox(c,x0+w-196,y0+14,'S',t);
      tag(c,'미는 힘이 비슷 → 거의 안 움직여요',x0+w/2-20,y0+180,'#fff',19)}
    c.restore();var gx=c.createLinearGradient(0,GY,0,GY+40);gx.addColorStop(0,'#5f8a46');gx.addColorStop(1,'#2e4527');c.fillStyle=gx;c.fillRect(x0,GY,w,40)});
  /* 장마 띠 */
  rr(c,20,566,1080,170,16,st>=3?'rgba(255,255,255,.08)':'rgba(255,255,255,.03)');
  if(st>=3){label(c,'초여름 장마 전선',50,610,'#fff',24,'left',900);label(c,'정체 전선이 우리나라 둘레에 오래 머물며 남북으로 오르내려요',50,646,'#c7c7cc',20,'left',700);
    for(var d=0;d<20;d++){var rx=60+d*51,rain=[1,1,0,1,1,1,0,1,1,1,1,0,1,1,0,1,1,1,1,0][d];rr(c,rx,672,42,46,8,rain?'rgba(90,170,255,.35)':'rgba(255,214,10,.25)');
      if(rain){WX12.rain(c,rx+6,rx+36,676,716,1,t+d,1)}else dot(c,rx+21,695,9,'#ffd60a')}
    label(c,'비 온 날과 갠 날을 꾸며 나타냄',1086,610,'rgba(255,255,255,.6)',16,'right',700)}
  else label(c,'③',560,672,'rgba(255,255,255,.22)',54,'center',900);
});

/* 도전 · 여름에도 한랭 전선이 생길까? */
scene('sc-ch-summer','#sumCv',function(c,W,H,t,st){
  c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
  [['한겨울',-5,8,'#dfe9f3','#9fb4c8'],['한여름',22,32,'#7fb6e8','#f3d8a8']].forEach(function(q,r){
    var y0=40+r*350,ph=320,GY=y0+ph-34,X0=20,X1=W-20,xf=640;sky(c,X0,y0,X1-X0,ph,'#2c3a52',r?'#6a7f98':'#5a6a7e');
    c.save();c.beginPath();c.roundRect(X0,y0,X1-X0,ph,16);c.clip();
    wedge(c,X0,X1,GY,xf,200,2.4,1,'rgba(60,125,225,.85)');
    var ax=180+((t*50)%120);arrow(c,ax,GY-26,ax+70,GY-26,'#bfe6ff',6);
    if(r===0){for(var k=0;k<18;k++){var sx=60+(((Math.abs(Math.sin(k*12.9898+4.1)*43758.5453)%1)*1000)),sy=y0+((((Math.abs(Math.sin(k*78.233+1.3)*24634.6345)%1)*(ph-40)+t*40)%(ph-40)));c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.beginPath();c.moveTo(sx-4,sy);c.lineTo(sx+4,sy);c.moveTo(sx,sy-4);c.lineTo(sx,sy+4);c.stroke()}}
    else{dot(c,750,y0+120,34,'rgba(255,220,140,.95)')}
    c.restore();c.fillStyle=r?'#5f8a46':'#e9eef3';c.fillRect(X0,GY,X1-X0,34);
    tag(c,q[0],90,y0+36,'#fff',24);
    rr(c,200,GY-150,200,96,14,'rgba(10,14,22,.82)');label(c,'밀고 들어온 공기',300,GY-118,'#bfe6ff',18,'center',800);label(c,q[1]+' ℃',300,GY-72,'#9fd0ff',38,'center',900);
    rr(c,820,GY-150,200,96,14,'rgba(10,14,22,.82)');label(c,'원래 있던 공기',920,GY-118,'#ffd9b0',18,'center',800);label(c,q[2]+' ℃',920,GY-72,'#ffb37a',38,'center',900);
    if(st>=2){tag(c,'더 차가운 공기가 밀고 들어옴 → 한랭 전선',560,y0+36,'#9fd0ff',21);hFront(c,X1-250,X1-40,y0+84,'C',1,t)}});
  if(st===1)tag(c,'두 그림에서 「더 차가운 쪽」은 어느 공기인가요?',W/2,H-24,'#ffd60a',21);
  label(c,'옆에서 본 단면 · 기온은 예로 든 값',W-14,H-6,'rgba(255,255,255,.72)',15,'right',700);
});

/* 표지 모션: 맑은 마을로 다가오는 먹구름 (이름·화살표·기호 없음) */
COVER=function(c,W,H,t){
  var GY=H*.78,g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,'#1c2230');g.addColorStop(.45,'#3c4658');g.addColorStop(.62,'#7fa9d4');g.addColorStop(1,'#bcd8f0');c.fillStyle=g;c.fillRect(0,0,W,GY);
  var sx=W*.86,sy=H*.2,sg=c.createRadialGradient(sx,sy,10,sx,sy,H*.3);sg.addColorStop(0,'rgba(255,240,190,.95)');sg.addColorStop(.2,'rgba(255,236,170,.55)');sg.addColorStop(1,'rgba(255,236,170,0)');c.fillStyle=sg;c.fillRect(W*.5,0,W*.5,H*.6);
  var cx0=W*.3+Math.sin(t*.15)*W*.02;WX12.rain(c,cx0-W*.14,cx0+W*.1,GY*.5,GY,2,t,.8);WX12.tower(c,cx0,GY*.52,H*.04,W*.2,1);
  c.fillStyle='rgba(10,12,18,.22)';c.fillRect(0,0,W*.42,GY);
  var gg=c.createLinearGradient(0,GY,0,H);gg.addColorStop(0,'#5f8a46');gg.addColorStop(1,'#24381f');c.fillStyle=gg;c.fillRect(0,GY,W,H-GY);
  if(VIL12_IMG.complete&&VIL12_IMG.naturalWidth){var vw12c=780,vh12c=vw12c*VIL12_IMG.naturalHeight/VIL12_IMG.naturalWidth;c.drawImage(VIL12_IMG,780,GY-vh12c+8,vw12c,vh12c)}
  else{var s=H/360;[.5,.56,.62,.69,.75].forEach(function(f,i){WX12.house(c,W*f,GY,s*(1+.15*(i%2)))});[.53,.66,.8,.88].forEach(function(f){WX12.tree(c,W*f,GY,s*1.3)});}
};

/* 정리 카드 */
END=[
  /* ① 찬 공기 아래 · 따뜻한 공기 위 → 전선면과 전선 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var gy=h-46,xf=w*.62+Math.sin(t*.8)*w*.05,hh=hFn(xf,h*.55,2.2,1);
    c.fillStyle='rgba(255,140,80,.18)';c.fillRect(0,0,w,gy);wedge(c,0,w,gy,xf,h*.55,2.2,1);c.fillStyle='#5f8a46';c.fillRect(0,gy,w,46);
    dot(c,xf,gy,8,'#ffd60a');label(c,'전선',xf,gy+32,'#ffd60a',18,'center',900);label(c,'전선면',xf-80,gy-hh(xf-80)-12,'#fff',18,'center',900);
    label(c,'찬 공기 아래',w*.22,gy-20,'#dcecff',18,'center',900);label(c,'따뜻한 공기 위',w*.72,40,'#ffd9b0',18,'center',900)},
  /* ② 한랭 vs 온난 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#173f63');var hh=h/2-8;
    [0,1].forEach(function(r){var y0=r*(hh+16),gy=y0+hh-14;c.save();c.beginPath();c.rect(0,y0,w,hh);c.clip();c.fillStyle='rgba(255,140,80,.14)';c.fillRect(0,y0,w,hh);
      if(!r){var xf=w*.74;wedge(c,0,w,gy,xf,hh*.8,2.6,1);WX12.tower(c,xf-10,gy-hh*.55,y0+8,w*.2,1);label(c,'한랭 · 가파름 · 뒤에 강한 비',w*.04,gy-14,'#fff',16,'left',900)}
      else{var xw=w*.3;wedge(c,0,w,gy,xw,hh*.75,.32,-1);WX12.sheet(c,xw,w+10,function(x){return gy-hh*.75*(1-Math.exp(-(x-xw)*.32/(hh*.75)))-10},function(){return 14},1);label(c,'온난 · 완만 · 앞에 약한 비',w*.04,y0+26,'#ffb3a8',16,'left',900)}
      c.restore();c.fillStyle='#5f8a46';c.fillRect(0,gy,w,14)})},
  /* ③ 폐색 · 정체 기호 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#1b1b26');
    label(c,'폐색 전선',w/2,46,'#e0b8ff',20,'center',900);hFront(c,30,w-30,86,'O',1,t);label(c,'따라잡아 겹침',w/2,128,'#c7c7cc',16,'center',700);
    label(c,'정체 전선',w/2,h-104,'#fff',20,'center',900);hFront(c,30,w-30,h-64,'S',1,t);label(c,'오래 머묾 · 장마',w/2,h-22,'#c7c7cc',16,'center',700)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(1,function(c,w,h,t){c.strokeStyle="#cfe8ff";c.lineCap="round";c.lineWidth=3;for(var i=0;i<14;i++){var u=(t*1.6+i*.37)%1,x=0.637*w+((i*5)%14)/13*0.203*w,y=0.195*h+u*0.209*h;c.beginPath();c.moveTo(x,y);c.lineTo(x-3,y+11);c.stroke()}c.lineWidth=2;c.globalAlpha=.8;for(var j=0;j<6;j++){var v=(t*.9+j*.41)%1,x2=0.654*w+j/5*0.295*w,y2=0.739*h-j/5*0.049*h+v*0.139*h;c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-2,y2+7);c.stroke()}c.globalAlpha=1});
EndFx.add(2,function(c,w,h,t){var k=EndFx.k(t,2,2);if(k===0){EndFx.box(c,0.032*w,0.049*h,0.932*w,0.404*h,t,'#d8a8ff')}if(k===1){EndFx.box(c,0.032*w,0.564*h,0.932*w,0.390*h,t,'#ffffff')}});
