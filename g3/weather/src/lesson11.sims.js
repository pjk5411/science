/* 날씨와 기후 변화 11차시 「기단」 · 장면 그림과 실험 연결
   실험: wx11-core.js 의 WX11.createStay(공기 덩어리 머무르기) · createSeason(계절 바퀴)
   과학 약속: 기단 = 넓은 대륙·바다 위에 오래 머물러 지표면 성질을 닮은 큰 공기 덩어리.
   위도 → 기온(고위도 차가움, 저위도 따뜻함), 지표면 → 습도(대륙 건조, 바다 습함).
   시베리아(겨울, 한랭 건조) · 오호츠크해(늦봄~초여름 동해안, 한랭 다습 · 겨울 기단 아님) · 양쯔강(봄·가을, 온난 건조, 이동성 고기압으로 설명하기도 함) · 북태평양(여름, 고온 다습).
   도전(정리 뒤): 기단의 변질(시베리아 기단이 황해를 지나 서해안 폭설) · 해무(따뜻하고 습한 공기가 찬 바다 위에서 아래부터 식음).
   전선·장마 전선은 12차시, 고기압·저기압은 13차시라 그리지 않음.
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
bindLab('sc-stay','#stayCv','#stayLog','#stayRe',function(){return WX11.createStay()},byStep(2));
bindLab('sc-season','#seasonCv','#seasonLog','#seasonRe',function(){return WX11.createSeason()},byStep(2));
}catch(e){console.error(e)}

try{
var AMC={S:'#5ab8ff',O:'#7fe0d6',Y:'#ffd27a',P:'#ff8a5c'};
function scene(id,cvId,draw){var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function lp(ts){if(!t0)t0=ts;draw(c,W,H,(ts-t0)/1000,st);rf=requestAnimationFrame(lp)}
  draw(c,W,H,0,0);reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(c,W,H,0,s)}})}
function sky(c,W,H,a,b){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H)}
function drop(c,x,y,s,col){c.fillStyle=col||'#9fd8ff';c.beginPath();c.moveTo(x,y-9*s);c.quadraticCurveTo(x+6*s,y,x,y+5*s);c.quadraticCurveTo(x-6*s,y,x,y-9*s);c.fill()}
function flake(c,x,y,r,col){c.strokeStyle=col||'#fff';c.lineWidth=2;for(var k=0;k<3;k++){var a=k*1.047;c.beginPath();c.moveTo(x-Math.cos(a)*r,y-Math.sin(a)*r);c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);c.stroke()}}
function cloud(c,x,y,s,col){c.fillStyle=col||'rgba(255,255,255,.9)';[[0,0,1],[-.9,.25,.7],[.9,.25,.75],[-.4,-.4,.7],[.45,-.35,.65]].forEach(function(p){c.beginPath();c.arc(x+p[0]*40*s,y+p[1]*40*s,p[2]*40*s,0,6.2832);c.fill()})}
function win(c,x,y,w,h){rr(c,x,y,w,h,10,'rgba(160,190,220,.18)');c.strokeStyle='#8e8e93';c.lineWidth=8;c.strokeRect(x,y,w,h);c.beginPath();c.moveTo(x+w/2,y);c.lineTo(x+w/2,y+h);c.moveTo(x,y+h/2);c.lineTo(x+w,y+h/2);c.stroke()}
function panel(c,x,y,w,h,bg1,bg2){var g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,bg1);g.addColorStop(1,bg2);rr(c,x,y,w,h,18,g);c.save();c.beginPath();c.roundRect(x,y,w,h,18);c.clip()}

/* 도입 · 세 장면 (화살표·정답 단서 없음) */
scene('sc-intro','#introCv',function(c,W,H,t,st){
  c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
  var P=[[20,'1월 아침'],[392,'8월 밤'],[764,'6월 아침 · 동해안']];
  P.forEach(function(p,i){var x=p[0],y=60,w=336,h=600;
    if(st<i+1){rr(c,x,y,w,h,18,'rgba(255,255,255,.05)');c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=2;c.setLineDash([8,8]);c.stroke();c.setLineDash([]);label(c,(i+1)+'',x+w/2,y+h/2+20,'rgba(255,255,255,.25)',70,'center',900);return}
    if(i===0){panel(c,x,y,w,h,'#2a3a52','#8fa6bf');
      for(var k=0;k<26;k++){var fx=x+((k*53.7)%w),fy=y+((k*91.3+t*40*(1+k%3*.3))%h);flake(c,fx,fy,4+k%3,'rgba(255,255,255,.85)')}
      win(c,x+58,y+130,220,250);c.fillStyle='rgba(235,245,255,.55)';for(k=0;k<14;k++){var a=k*.9;c.beginPath();c.arc(x+70+((k*37)%200),y+142+((k*53)%230),10+k%4*4,0,6.2832);c.fill()}
      c.fillStyle='#d7ecff';for(k=0;k<7;k++){var ix=x+40+k*40;c.beginPath();c.moveTo(ix,y+112);c.lineTo(ix+12,y+112);c.lineTo(ix+6,y+150+(k%3)*14);c.fill()}
      c.fillStyle='#e9eef3';c.fillRect(x,y+h-90,w,90);
      c.strokeStyle='#5a4632';c.lineWidth=7;c.beginPath();c.moveTo(x+250,y+h-90);c.lineTo(x+250,y+430);c.moveTo(x+250,y+470);c.lineTo(x+215,y+440);c.moveTo(x+250,y+455);c.lineTo(x+290,y+420);c.stroke()}
    if(i===1){panel(c,x,y,w,h,'#0a0f2a','#3b2450');dot(c,x+260,y+80,30,'#f6efc6');dot(c,x+272,y+72,27,'#1a1438');
      win(c,x+58,y+150,220,250);for(k=0;k<16;k++){var dy=((k*47+t*30*(1+k%4*.4))%230);drop(c,x+72+((k*61)%196),y+162+dy,1.3,'rgba(170,220,255,.85)')}
      c.strokeStyle='rgba(255,140,60,.6)';c.lineWidth=4;for(k=0;k<3;k++){c.beginPath();for(var j=0;j<=20;j++){var xx=x+40+k*100+Math.sin(j*.7+t*3)*8,yy=y+h-40-j*8;if(j)c.lineTo(xx,yy);else c.moveTo(xx,yy)}c.stroke()}
      c.fillStyle='#2b2238';c.fillRect(x,y+h-60,w,60)}
    if(i===2){panel(c,x,y,w,h,'#7b8a99','#b9c6cf');
      c.fillStyle='#3e5f7a';c.fillRect(x,y+h-200,w,200);c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=3;for(k=0;k<5;k++){c.beginPath();for(j=0;j<=24;j++){xx=x+j*w/24;yy=y+h-180+k*36+Math.sin(j*.9+t*1.5+k)*5;if(j)c.lineTo(xx,yy);else c.moveTo(xx,yy)}c.stroke()}
      c.fillStyle='#6d7a5a';c.beginPath();c.moveTo(x,y+h-200);c.lineTo(x+110,y+h-200);c.lineTo(x+80,y+h);c.lineTo(x,y+h);c.fill();
      for(k=0;k<4;k++){var fx2=x-60+((t*18+k*120)%(w+160));c.fillStyle='rgba(235,240,245,.55)';c.beginPath();c.ellipse(fx2,y+h-230+k*22,130,22,0,0,6.2832);c.fill()}
      c.strokeStyle='#e5e5ea';c.lineWidth=4;c.beginPath();c.moveTo(x+220,y+130);c.lineTo(x+250,y+110);c.lineTo(x+280,y+130);c.stroke();
      c.fillStyle='#6f87a8';c.beginPath();c.moveTo(x+200,y+140);c.lineTo(x+300,y+140);c.lineTo(x+310,y+260);c.lineTo(x+190,y+260);c.fill();label(c,'겉옷',x+250,y+290,'#1c1c1e',20,'center',900)}
    c.restore();tag(c,p[1],x+w/2,y+44,'#fff',22)});
  if(!st)label(c,'세 장면을 차례로 봐요',W/2,H-30,'rgba(255,255,255,.8)',24,'center',800);
  label(c,'간단히 그린 그림',W-14,H-10,'rgba(255,255,255,.7)',16,'right',700);
});

/* 개념 · 기단과 성질을 정하는 두 가지 */
scene('sc-amass','#amassCv',function(c,W,H,t,st){
  c.fillStyle='#0d1520';c.fillRect(0,0,W,H);var M=WX11.drawMap(c,20,60,1,{words:st>=2});
  label(c,'동아시아 지도',24,44,'rgba(255,255,255,.7)',17,'left',700);
  if(st>=1&&st<3){var o=M(200,140),r=120+Math.sin(t*1.5)*4;var g=c.createRadialGradient(o[0],o[1],10,o[0],o[1],r);g.addColorStop(0,'rgba(140,200,255,.75)');g.addColorStop(1,'rgba(90,184,255,0)');c.fillStyle=g;c.beginPath();c.arc(o[0],o[1],r,0,6.2832);c.fill();
    for(var k=0;k<6;k++){var yy=o[1]+60-((t*30+k*20)%90);arrow(c,o[0]-80+k*32,o[1]+96,o[0]-80+k*32,yy+20,'rgba(255,255,255,.35)',3)}
    tag(c,'오래 머문 공기 덩어리',o[0],o[1]-6,'#bfe6ff',22);tag(c,'아래 땅의 성질을 닮아 가요',o[0],o[1]+150,'#fff',19)}
  if(st>=2){rr(c,776,60,330,640,16,'rgba(255,255,255,.06)');arrow(c,800,110,800,650,'#ffd60a',5);
    label(c,'위도 → 기온',950,110,'#ffd60a',24,'center',900);label(c,'북쪽(고위도)',950,170,'#5ab8ff',22,'center',900);label(c,'차갑게',950,200,'#e5e5ea',20,'center',700);
    label(c,'남쪽(저위도)',950,610,'#ff8a3d',22,'center',900);label(c,'따뜻하게',950,640,'#e5e5ea',20,'center',700);
    rr(c,820,300,270,170,14,'rgba(10,14,22,.85)');label(c,'지표면 → 습도',955,338,'#9fd8ff',24,'center',900);
    label(c,'대륙',890,388,'#d9c08a',22,'center',900);label(c,'건조하게',890,418,'#e5e5ea',18,'center',700);label(c,'바다',1020,388,'#9fd8ff',22,'center',900);WX11.drops(c,1020,448,3,.9);label(c,'습하게',1020,418,'#e5e5ea',18,'center',700)}
  if(st>=3){WX11.AM.forEach(function(a){var p=M(a.at[0],a.at[1]);dot(c,p[0],p[1]+30,8,a.col);tag(c,a.name,p[0],p[1]-6,a.col,21);tag(c,a.where+' · '+a.prop,p[0],p[1]+26+30,'#fff',17)})}
});

/* 개념 · 우리나라에 영향을 주는 기단 */
scene('sc-korea','#koreaCv',function(c,W,H,t,st){
  c.fillStyle='#0d1520';c.fillRect(0,0,W,H);var M=WX11.drawMap(c,190,60,1,{lat:false}),k0=M(WX11.KOR[0],WX11.KOR[1]),e=M(WX11.EAST[0],WX11.EAST[1]);
  label(c,'동아시아 지도',194,44,'rgba(255,255,255,.7)',17,'left',700);
  var show={S:st>=1,P:st>=1,O:st>=2,Y:st>=3},tagS={S:'겨울',O:'늦봄~초여름 · 동해안',Y:'봄 · 가을',P:'여름'};
  WX11.AM.forEach(function(a){if(!show[a.k])return;var o=M(a.at[0],a.at[1]),to=a.k==='O'?[e[0]+8,e[1]]:k0,ph=(Math.sin(t*2)+1)/2;
    var g=c.createRadialGradient(o[0],o[1],8,o[0],o[1],110);g.addColorStop(0,a.col);g.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=.55;c.fillStyle=g;c.beginPath();c.arc(o[0],o[1],110,0,6.2832);c.fill();c.globalAlpha=1;
    arrow(c,o[0],o[1],o[0]+(to[0]-o[0])*(.88+.06*ph),o[1]+(to[1]-o[1])*(.88+.06*ph),a.col,6);
    tag(c,a.name,o[0],o[1]-12,a.col,21);tag(c,a.prop+' · '+tagS[a.k],o[0],o[1]+22,'#fff',17)});
  dot(c,e[0],e[1],7,'#fff');label(c,'동해안',e[0]+12,e[1]-8,'#fff',17,'left',800);
  if(!st)label(c,'우리나라 둘레에는 어떤 기단이 있을까?',W/2,H-24,'rgba(255,255,255,.8)',24,'center',800);
});

/* 도전 그림 · 서해안 폭설 (기단의 변질) : 옆에서 본 단면 */
scene('sc-ch-snow','#snowCv',function(c,W,H,t,st){
  sky(c,W,H,'#1a2433','#4b6077');var GY=560;
  c.fillStyle='#8a8f6a';c.fillRect(0,GY,250,H-GY);c.fillStyle='#2f6c9c';c.fillRect(250,GY+20,600,H-GY-20);c.fillStyle='#7d8f55';c.fillRect(850,GY-10,270,H-GY+10);
  label(c,'대륙',125,GY+70,'#2a2a1a',24,'center',900);label(c,'황해(서해)',550,GY+90,'#dff1ff',24,'center',900);label(c,'충청·전라 서해안',985,GY+60,'#1e2a12',20,'center',900);
  /* 차갑고 건조한 공기 흐름 */
  var ph=(t*80)%160;for(var k=0;k<5;k++){var x=40+k*160+ph;if(x<840)arrow(c,x,GY-150,x+90,GY-150,'rgba(140,200,255,.9)',6)}
  tag(c,'차갑고 건조한 시베리아 기단',190,GY-200,'#9fd8ff',21);
  if(st>=1){tag(c,'바다는 공기보다 따뜻해요',550,GY-12,'#ffd27a',19);
    for(k=0;k<9;k++){var bx=290+k*62,by=GY+10-((t*40+k*23)%120);c.strokeStyle='rgba(255,210,122,.8)';c.lineWidth=3;c.beginPath();c.moveTo(bx,GY+14);c.quadraticCurveTo(bx+8,(GY+14+by)/2,bx,by);c.stroke();WX11.drops(c,bx+14,by+4,1,.7)}
    label(c,'열과 수증기를 받아요',550,GY-48,'#ffd27a',20,'center',900)}
  if(st>=2){for(k=0;k<3;k++){var ux=620+k*80,uy=GY-60-((t*50+k*40)%170);arrow(c,ux,uy+40,ux,uy-10,'#ffd60a',5)}
    cloud(c,760,GY-300,1.4,'rgba(230,236,242,.95)');cloud(c,900,GY-290,1.6,'rgba(220,228,236,.95)');cloud(c,640,GY-320,1.1,'rgba(235,240,245,.9)');
    for(k=0;k<22;k++){var sx=820+(((Math.abs(Math.sin(k*12.9898+4.1)*43758.5453)%1)*260)),sy=GY-240+((((Math.abs(Math.sin(k*78.233+1.3)*24634.6345)%1)*230+t*60)%230));flake(c,sx,sy,5,'#fff')}
    tag(c,'올라가며 식어 눈구름 → 큰 눈',900,GY-380,'#fff',21);tag(c,'아래가 따뜻하고 습하게 바뀜 = 기단의 변질',560,110,'#ffd60a',22)}
  label(c,'옆에서 본 단면 · 높이·거리는 과장',W-14,H-10,'rgba(255,255,255,.75)',16,'right',700);
});

/* 도전 · 해무 : 따뜻하고 습한 공기가 차가운 바다 위로 */
scene('sc-ch-fog','#fogCv',function(c,W,H,t,st){
  sky(c,W,H,'#33475e','#9ab0c2');var GY=560;
  c.fillStyle='#3b7fb0';c.fillRect(0,GY,420,H-GY);c.fillStyle='#244e6e';c.fillRect(420,GY,700,H-GY);
  label(c,'따뜻한 바다',210,GY+110,'#ffe2b8',24,'center',900);label(c,'차가운 바다',770,GY+120,'#bfe6ff',24,'center',900);
  var ph=(t*70)%150;for(var k=0;k<6;k++){var x=30+k*150+ph;if(x<980)arrow(c,x,GY-120,x+80,GY-120,'rgba(255,170,110,.9)',6)}
  tag(c,'따뜻하고 습한 공기',210,GY-190,'#ffb37a',21);WX11.drops(c,210,GY-150,4,1);
  if(st>=2){c.save();c.beginPath();c.rect(420,0,W-420,GY);c.clip();for(k=0;k<6;k++){var fx=420+((t*30+k*130)%720);c.fillStyle='rgba(240,244,248,.75)';c.beginPath();c.ellipse(fx,GY-30-(k%3)*18,150,28,0,0,6.2832);c.fill()}
    c.fillStyle='rgba(240,244,248,.5)';c.fillRect(420,GY-80,700,80);c.restore();
    tag(c,'아래부터 식어 이슬점 → 바다 위 짙은 안개',770,GY-240,'#fff',21);tag(c,'아래가 차가워 잘 올라가지 않고 낮게 깔려요',770,GY-192,'#e5e5ea',18)}
  if(st>=1){tag(c,'바다가 아래 공기를 식혀요',770,GY+44,'#bfe6ff',19);for(k=0;k<8;k++){var dx=470+k*80;arrow(c,dx,GY-40,dx,GY-6,'rgba(80,150,230,.95)',3)}}
  label(c,'옆에서 본 단면 · 높이·거리는 과장',W-14,H-10,'rgba(255,255,255,.75)',16,'right',700);
});

/* 표지 모션: 하늘에서 본 동아시아와 흘러가는 구름 (이름·화살표 없음) */
(function(){var CL=[];for(var i=0;i<16;i++)CL.push([Math.random(),Math.random(),.6+Math.random()*.9,Math.random()]);
COVER=function(c,W,H,t){
  c.fillStyle='#02040b';c.fillRect(0,0,W,H);
  for(var i=0;i<60;i++){var a=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1),b=(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1);c.globalAlpha=.15+.4*Math.abs(Math.sin(t*1.1+i));dot(c,a*W,b*H*.3,1.3,'#fff')}c.globalAlpha=1;
  var s=1.2,ox=1010,oy=90;WX11.drawMap(c,ox,oy,s,{lat:false,korea:false});
  c.save();c.beginPath();c.roundRect(ox,oy,740*s,640*s,16);c.clip();
  CL.forEach(function(p,k){var x=ox-150+((p[0]*1200+t*(18+p[3]*16))%1200),y=oy+p[1]*640*s;c.globalAlpha=.45+.3*p[3];cloud(c,x,y,p[2],'rgba(255,255,255,.75)')});c.globalAlpha=1;c.restore();
};})();

/* 정리 카드 */
END=[
  /* ① 기단: 오래 머물러 성질을 닮음 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');c.fillStyle='#7d8f55';c.fillRect(0,h-70,w/2,70);c.fillStyle='#2f6c9c';c.fillRect(w/2,h-70,w/2,70);
    var u=(Math.sin(t*.8)+1)/2,x=60+u*(w-120),T=x<w/2?.15:.85,col=WX11.tcol(x<w/2?.3:.6);
    dot(c,x,h-150,62,col);c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.arc(x,h-150,62,0,6.2832);c.stroke();if(x>w/2)WX11.drops(c,x,h-142,3,1);
    label(c,'대륙',w/4,h-26,'#2a2a1a',20,'center',900);label(c,'바다',w*.75,h-26,'#dff1ff',20,'center',900);
    label(c,'오래 머물면 아래를 닮아요',w/2,40,'#ffd60a',22,'center',900)},
  /* ② 위도와 지표면이 성질을 정함 (2×2) */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#173f63');var cw=(w-60)/2,ch=(h-90)/2;
    [['차갑고 건조','북쪽 대륙','#5ab8ff'],['차갑고 습함','북쪽 바다','#7fe0d6'],['따뜻하고 건조','남쪽 대륙','#ffd27a'],['덥고 습함','남쪽 바다','#ff8a5c']].forEach(function(q,i){
      var x=20+(i%2)*(cw+20),y=50+Math.floor(i/2)*(ch+16),on=Math.floor(t/1.2)%4===i;rr(c,x,y,cw,ch,12,on?'rgba(255,255,255,.18)':'rgba(255,255,255,.07)');
      label(c,q[1],x+cw/2,y+40,q[2],20,'center',900);label(c,q[0],x+cw/2,y+76,'#fff',20,'center',800)});
    label(c,'위도 → 기온 · 대륙·바다 → 습도',w/2,32,'#ffd60a',20,'center',900)},
  /* ③ 계절 바퀴 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#1b1b26');var X=w/2,Y=h/2+10,R=105,m=(t*1.2)%12;
    [[11,14,'#5ab8ff','겨울 · 시베리아'],[2,4.7,'#ffd27a','봄 · 양쯔강'],[4.7,6,'#7fe0d6','초여름 · 오호츠크해'],[6,8.7,'#ff8a5c','여름 · 북태평양'],[8.7,11,'#ffd27a','가을 · 양쯔강']].forEach(function(q){
      c.strokeStyle=q[2];c.lineWidth=26;c.beginPath();c.arc(X,Y,R,q[0]/12*6.2832-1.5708,q[1]/12*6.2832-1.5708);c.stroke()});
    var a=m/12*6.2832-1.5708;c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.moveTo(X,Y);c.lineTo(X+Math.cos(a)*(R-20),Y+Math.sin(a)*(R-20));c.stroke();dot(c,X,Y,8,'#fff');
    var nm=m>=11||m<2?'겨울 · 시베리아':m<4.7?'봄 · 양쯔강':m<6?'초여름 · 오호츠크해':m<8.7?'여름 · 북태평양':'가을 · 양쯔강';label(c,nm,X,30,'#fff',22,'center',900)}
];
}catch(e){console.error(e)}
runScenes();
