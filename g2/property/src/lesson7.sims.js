/* 물질의 특성 7차시 「끓는점·녹는점 차를 이용한 혼합물의 분리」 · 장면 그림과 실험 연결
   실험: pr7-core.js 의 PR7.createStill (가지 달린 삼각 플라스크·고무관·찬물 속 시험관) · PR7.createLiquate (기울어진 금속판·가열 장치·컵)
   과학 약속: 끓는점이 낮은 물질이 먼저 더 많이 기화 → 찬물에서 액화해 모임. 물과 에탄올처럼 끓는점이 가까우면 물도 함께 끓어 나와
   한 번으로는 완전히 나뉘지 않음, 가열 곡선은 순물질처럼 또렷하게 평평하지 않음(지도서 유의점 1·2). 원유를 나누어 얻은 물질도 혼합물(유의점 3).
   녹는점 차: 두 녹는점 사이 온도로 데우면 녹는점이 낮은 물질만 녹아 흐름. 「증류」라는 용어는 쓰지 않음(탑도 「원유를 나누는 탑」).
   지도서와 다르게 쓴 것: 보충의 「파라핀 왁스보다 나프탈렌의 녹는점이 낮다」는 실제 값(나프탈렌 약 80 °C, 파라핀 왁스 대략 50~60 °C)과 맞지 않아 쓰지 않음.
   스스로 확인 하기의 「휘발유가 가장 먼저 액화」는 탑에서는 위로 올라가며 끓는점이 높은 물질부터 액화하므로 문제로 쓰지 않고, 「위쪽에서 얻는 물질은 끓는점이 낮다」로 씀.
   도입·표지에는 정답 문구를 그리지 않는다. 사람은 그리지 않는다.
   이 차시에서 다루지 않음: 「증류」·「분별 증류」 용어, 증기 압력·공비, 어는점 차 분리, 분리 실험 설계(8차시).
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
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
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-still','#stillCv','#stillLog','#stillRe',function(){return PR7.createStill()});
bindLab('sc-liquate','#liquateCv','#liquateLog','#liquateRe',function(){return PR7.createLiquate()});
}catch(e){console.error(e)}

try{
var TAU7=6.2832;
function hs7(i){var s=Math.sin(i*12.9898+4.1414)*43758.5453;return s-Math.floor(s)}
function cl7(v,a,b){return Math.max(a,Math.min(b,v))}
function concept7(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);draw(c,W,H,st,t);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;frame(0)}});
}
/* 입자 상자 (▲ 에탄올 ne · ○ 물 nw) */
function box7(c,x,y,w,h,ne,nw,t,seed,r){c.fillStyle='rgba(160,205,240,.16)';rr(c,x,y,w,h,14);c.fill();c.strokeStyle='rgba(225,240,255,.6)';c.lineWidth=2;rr(c,x,y,w,h,14);c.stroke();PR7.cloud(c,x+6,y+6,w-12,h-12,[[1,ne],[0,nw]],1,t,seed||3,r||11)}
/* 끓는점 차 분리 장치 그림 (밑 x, 밑 y, 크기 s) · vap: 기체가 흐르는지 · fe: 기체 속 에탄올 비율 */
function still7(c,x,by,s,t,vap,fe,lv){
  var fb=by-50*s;PR7.hotplate(c,x,by-42*s,210*s,vap?1:.2);
  var arm=PR7.sideArm(c,x,fb,s,112);PR7.flask(c,x,fb,(lv==null?90:lv)*s,'rgba(160,205,240,.5)',s);
  c.save();PR7.flaskPath(c,x,fb,s);c.closePath();c.clip();PR7.cloud(c,x-70*s,fb-(lv==null?90:lv)*s+4,140*s,((lv==null?90:lv)-8)*s,[[1,3],[0,10]],1,t*(vap?2:.6),11,7*s);c.restore();
  if(vap)for(var b=0;b<10;b++){var u=(t*(1.2+hs7(b))+hs7(b*5))%1;PR7.bubble(c,x-50*s+hs7(b*3)*100*s,fb-8-u*80*s,2+2*hs7(b*7))}
  c.fillStyle='#5a4a3a';rr(c,x-26*s,fb-318*s,52*s,26*s,5);c.fill();c.fillStyle='#c8ccd2';c.fillRect(x-3,fb-350*s,6,92*s);c.beginPath();c.arc(x,fb-258*s,6,0,TAU7);c.fill();
  var tx=x+300*s,ttop=by-205*s;
  PR7.hose(c,arm,tx,ttop,s,22*s);
  c.fillStyle='rgba(150,200,245,.28)';c.fillRect(tx-73*s,by-150*s,146*s,148*s);for(var k=0;k<4;k++)PR7.ice(c,tx-66*s+k*34*s,by-148*s+(k%2)*8*s,22*s);
  PR7.testTube(c,tx,ttop,185*s,(vap?70:0)*s,'rgba(170,215,245,.78)',34*s);PR7.beakerGlass(c,tx,by,150*s,190*s);
  /* 기체 입자는 고무관 가운데 선을 따라서만 (관 밖으로 나가지 않게) */
  if(vap){for(var i=0;i<7;i++){var w=(t*.45+i/7)%1,hp=PR7.hosePt(arm,tx,ttop,s,w),px=hp[0],py=hp[1];if(fe==null){c.fillStyle='rgba(235,245,255,.7)';c.beginPath();c.arc(px,py,5*s,0,TAU7);c.fill()}else PR7.pk(c,hs7(i*3)<fe?1:0,px,py,5.5*s)}
    var dr=(t*1.6)%1;c.fillStyle='rgba(200,230,255,.9)';c.beginPath();c.arc(tx,ttop+14*s+dr*60*s,4*s,0,TAU7);c.fill()}
  return {arm:arm,tx:tx,ttop:ttop,fb:fb};
}
/* 소줏고리 (옆에서 자른 모양) */
function soju7(c,x,by,s,t,on){
  c.fillStyle='#4a3326';c.beginPath();c.ellipse(x,by-70*s,130*s,70*s,0,0,TAU7);c.fill();
  c.fillStyle='#6b4a36';c.beginPath();c.moveTo(x-110*s,by-110*s);c.lineTo(x-90*s,by-290*s);c.lineTo(x+90*s,by-290*s);c.lineTo(x+110*s,by-110*s);c.closePath();c.fill();
  c.strokeStyle='#8a6448';c.lineWidth=5*s;c.stroke();
  c.fillStyle='#3e2a1f';c.beginPath();c.moveTo(x-100*s,by-300*s);c.quadraticCurveTo(x,by-230*s,x+100*s,by-300*s);c.closePath();c.fill();
  c.fillStyle='rgba(120,180,240,.55)';c.beginPath();c.moveTo(x-92*s,by-300*s);c.quadraticCurveTo(x,by-245*s,x+92*s,by-300*s);c.closePath();c.fill();
  c.strokeStyle='#8a6448';c.lineWidth=12*s;c.lineCap='round';c.beginPath();c.moveTo(x+88*s,by-196*s);c.lineTo(x+170*s,by-160*s);c.stroke();
  c.fillStyle='rgba(240,200,140,.35)';c.beginPath();c.ellipse(x,by-70*s,100*s,40*s,0,0,TAU7);c.fill();
  if(on){for(var f=0;f<6;f++){var fl=Math.sin(t*9+f)*6*s;c.fillStyle=f%2?'#ff9a3d':'#ffcf5a';c.beginPath();c.moveTo(x-70*s+f*28*s,by+6*s);c.quadraticCurveTo(x-80*s+f*28*s+fl,by-30*s,x-70*s+f*28*s,by-50*s);c.quadraticCurveTo(x-56*s+f*28*s+fl,by-26*s,x-58*s+f*28*s,by+6*s);c.fill()}
    for(var i=0;i<5;i++){var u=(t*.4+i/5)%1;PR7.pk(c,i%4?1:0,x-50*s+hs7(i*5)*100*s,by-120*s-u*150*s,8*s)}
    var dr=(t*1.4)%1;c.fillStyle='rgba(200,230,255,.85)';c.beginPath();c.arc(x+176*s,by-150*s+dr*70*s,5*s,0,TAU7);c.fill()}
}
/* 그래프 축 (개념 장면용, 글자 큼) */
function ax7(c,G,x0,x1,y0,y1,xs,ys,xl,yl){c.fillStyle='rgba(255,255,255,.05)';rr(c,G.x-70,G.y-46,G.w+96,G.h+100,14);c.fill();c.strokeStyle='rgba(255,255,255,.13)';c.lineWidth=1;
  for(var v=y0;v<=y1+1e-6;v+=ys){var yy=G.y+G.h-(v-y0)/(y1-y0)*G.h;c.beginPath();c.moveTo(G.x,yy);c.lineTo(G.x+G.w,yy);c.stroke();label(c,String(v),G.x-10,yy+8,'#c7d2e0',20,'right',600)}
  for(var u=x0;u<=x1+1e-6;u+=xs){var xx=G.x+(u-x0)/(x1-x0)*G.w;c.beginPath();c.moveTo(xx,G.y);c.lineTo(xx,G.y+G.h);c.stroke();label(c,String(u),xx,G.y+G.h+28,'#c7d2e0',20,'center',600)}
  c.strokeStyle='rgba(230,238,246,.85)';c.lineWidth=2.5;c.beginPath();c.moveTo(G.x,G.y);c.lineTo(G.x,G.y+G.h);c.lineTo(G.x+G.w,G.y+G.h);c.stroke();
  label(c,yl,G.x-62,G.y-18,'#e8eef6',22,'left',800);label(c,xl,G.x+G.w,G.y+G.h+60,'#e8eef6',22,'right',800)}

/* ---------- 도입 ---------- */
concept7('sc-intro','#introCv',function(c,W,H,s,t){
  PR7.bench(c,W,H,690);
  /* 섞인 물과 에탄올 (층 없음) */
  var gx=170,gy=640;c.fillStyle='rgba(170,215,240,.42)';c.fillRect(gx-88,gy-230,176,228);PR7.cloud(c,gx-84,gy-226,168,220,[[1,9],[0,22]],1,t,5,11);PR7.beakerGlass(c,gx,gy,180,300);
  label(c,'물 + 에탄올',gx,gy+36,'#e8eef6',26,'center',800);label(c,'▲ 에탄올 · ○ 물 (입자 모형)',gx,gy+66,'#c7d2e0',20,'center',700);
  if(s>=2){var fx=440,ny=230;c.save();c.beginPath();c.moveTo(fx-18,ny);c.bezierCurveTo(fx-110,ny+60,fx-100,ny+210,fx-12,ny+290);c.lineTo(fx+12,ny+290);c.bezierCurveTo(fx+100,ny+210,fx+110,ny+60,fx+18,ny);c.closePath();c.fillStyle='rgba(170,215,240,.38)';c.fill();c.strokeStyle='rgba(225,240,255,.9)';c.lineWidth=4;c.stroke();c.clip();PR7.cloud(c,fx-80,ny+40,160,230,[[1,6],[0,14]],1,t,9,10);c.restore();
    c.strokeStyle='rgba(225,240,255,.9)';c.lineWidth=4;c.beginPath();c.moveTo(fx-6,ny+290);c.lineTo(fx-6,ny+380);c.moveTo(fx+6,ny+290);c.lineTo(fx+6,ny+380);c.stroke();c.fillStyle='#d64040';rr(c,fx-22,ny+318,44,14,5);c.fill();
    label(c,'분별 깔때기',fx,ny-20,'#e8eef6',24,'center',800);c.strokeStyle='#ff6b6b';c.lineWidth=7;c.beginPath();c.moveTo(fx-70,ny+340);c.lineTo(fx+70,ny+420);c.moveTo(fx+70,ny+340);c.lineTo(fx-70,ny+420);c.stroke()}
  if(s>=3){[['에탄올','약 78 °C',1,'#8ff0b8'],['물','100 °C',0,'#7cc4ff']].forEach(function(q,i){var x=640+i*230,y=70;c.fillStyle='rgba(255,255,255,.08)';rr(c,x,y,210,150,16);c.fill();c.strokeStyle=q[3];c.lineWidth=3;rr(c,x,y,210,150,16);c.stroke();PR7.pk(c,q[2],x+34,y+44,14);label(c,q[0],x+120,y+54,q[3],28,'center',900);label(c,'끓는점',x+105,y+96,'#c7d2e0',22,'center',700);label(c,q[1],x+105,y+134,'#fff',30,'center',900)});
    label(c,'1기압',870,250,'#c7d2e0',20,'center',700)}
  if(s>=4){soju7(c,850,640,1,t,true);label(c,'소줏고리 (옛날 그릇)',850,700+36,'#e8eef6',24,'center',800)}
});

/* ---------- 끓는점 차를 이용한 분리 ---------- */
concept7('sc-boilsep','#boilsepCv',function(c,W,H,s,t){
  PR7.bench(c,W,H,690);
  var g=s>=3,sc=g?.82:1,bx=g?150:260;var A=still7(c,bx,690,sc,t,s>=1,.75,90);
  if(s>=1){label(c,'기체 속 ▲ 에탄올이 ○ 물보다 많아요',g?300:520,62,'#ffd60a',26,'center',800)}
  if(s>=2){c.strokeStyle='#7cf29a';c.lineWidth=4;c.beginPath();c.arc(A.tx,A.ttop+70*sc,52,0,TAU7);c.stroke();label(c,'찬물에서 액화',A.tx+(g?0:110),g?734:A.ttop+60,'#7cf29a',24,g?'center':'left',800)}
  if(g){var G={x:690,y:110,w:370,h:300},Y=function(v){return G.y+G.h-(v-70)/35*G.h},X=function(u){return G.x+u/50*G.w};
    ax7(c,G,0,50,70,105,10,5,'끓어 나온 양(mL)','가지 쪽 온도(°C)');
    c.setLineDash([14,8]);c.strokeStyle='#7cf29a';c.lineWidth=4;c.beginPath();c.moveTo(X(0),Y(78.3));c.lineTo(X(46),Y(78.3));c.stroke();c.setLineDash([4,6]);c.strokeStyle='#7cb6ff';c.beginPath();c.moveTo(X(0),Y(100));c.lineTo(X(46),Y(100));c.stroke();c.setLineDash([]);
    for(var u=0;u<=46;u+=9){PR7.mark(c,1,X(u),Y(78.3),7,'#7cf29a');PR7.mark(c,2,X(u),Y(100),7,'#7cb6ff')}
    var pts=PR7.mixCurve(),k=cl7(t/3,0,1),n=Math.round(pts.length*k);c.strokeStyle='#ffd60a';c.lineWidth=5;c.beginPath();for(var i=0;i<n;i++){i?c.lineTo(X(pts[i][0]),Y(pts[i][1])):c.moveTo(X(pts[i][0]),Y(pts[i][1]))}c.stroke();
    for(var j=0;j<n;j+=Math.round(pts.length/6))PR7.mark(c,0,X(pts[j][0]),Y(pts[j][1]),7,'#ffd60a');
    label(c,'▲ 에탄올만 (순물질)',G.x+G.w,Y(78.3)+30,'#7cf29a',22,'right',800);label(c,'■ 물만 (순물질)',G.x+10,Y(100)-12,'#7cb6ff',22,'left',800);label(c,'● 물 + 에탄올 (혼합물)',G.x+G.w/2,G.y+G.h+100,'#ffd60a',24,'center',900)}
  if(s>=4){var sy=A.fb-258*sc;c.strokeStyle='#ffb4a8';c.lineWidth=4;c.beginPath();c.arc(bx,sy,30,0,TAU7);c.stroke();arrow(c,bx+150,sy-110,bx+26,sy-20,'#ffb4a8',5);label(c,'센서 끝: 가지 부근',bx+100,sy-124,'#ffb4a8',24,'left',800)}
});

/* ---------- 한 번에 완전히 나뉠까? ---------- */
concept7('sc-pure','#pureCv',function(c,W,H,s,t){
  var B=[['처음 혼합물',5,15],['처음 모은 액체',11,9],['다시 가열해 모은 액체',13,7]];
  function bx(i,x){box7(c,x,170,250,250,B[i][1],B[i][2],t,i*5+3,12);label(c,B[i][0],x+125,140,'#fff',26,'center',900);label(c,'▲ '+B[i][1]+' · ○ '+B[i][2],x+125,460,'#e8eef6',26,'center',800);
    var f=B[i][1]/(B[i][1]+B[i][2]);c.fillStyle='rgba(255,255,255,.1)';rr(c,x,480,250,22,8);c.fill();c.fillStyle='#8ff0b8';rr(c,x,480,250*f,22,8);c.fill();label(c,'에탄올 입자 비율',x+125,535,'#c7d2e0',20,'center',700)}
  if(s>=3){label(c,'처음 끓어 나오는 기체 (모형)',W/2,70,'#ffd60a',32,'center',900);
    [['끓는점 차가 작은 혼합물',12,8,'함께 많이 나와요'],['끓는점 차가 큰 혼합물',18,2,'다른 물질이 덜 섞여요']].forEach(function(q,i){var x=120+i*470;box7(c,x,150,400,300,q[1],q[2],t,i*7+2,13);label(c,q[0],x+200,500,'#fff',28,'center',900);label(c,q[3],x+200,545,'#c7d2e0',24,'center',800)});
    label(c,'▲ 끓는점이 낮은 물질 · ○ 끓는점이 높은 물질',W/2,640,'#e8eef6',24,'center',800);return}
  bx(0,40);
  if(s>=1){arrow(c,300,300,350,300,'#ffd60a',6);label(c,'가열',325,280,'#ffd60a',22,'center',800);bx(1,360)}
  if(s>=2){arrow(c,620,300,670,300,'#ffd60a',6);label(c,'다시',645,280,'#ffd60a',22,'center',800);bx(2,680);label(c,'되풀이할수록 에탄올의 비율이 커져요',W/2,620,'#7cf29a',28,'center',900)}
  if(s>=1&&s<2)label(c,'에탄올이 많아졌지만 물도 섞여 있어요',W/2,620,'#ffd60a',28,'center',900);
});

/* ---------- 원유를 나누는 탑 ---------- */
concept7('sc-oil','#oilCv',function(c,W,H,s,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#101a28');g.addColorStop(1,'#0b111a');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#22272f';c.fillRect(0,700,W,60);
  /* 원유 통과 가열로 */
  c.fillStyle='#1b1b1b';rr(c,40,520,150,170,14);c.fill();c.strokeStyle='#555';c.lineWidth=3;rr(c,40,520,150,170,14);c.stroke();PR7.cloud(c,50,560,130,120,[[0,3],[1,3]],1,t,4,9);
  [[2,'#ffcc66'],[3,'#c89cff']].forEach(function(q,i){for(var k=0;k<3;k++){var x=70+hs7(k*5+i)*90,y=580+hs7(k*3+i*2)*80;c.fillStyle=q[1];c.beginPath();c.arc(x,y,7,0,TAU7);c.fill()}});
  label(c,'원유',115,505,'#fff',28,'center',900);
  if(s>=1){label(c,'끓는점이 다른 여러 물질',30,728,'#c7d2e0',20,'left',700);
    c.fillStyle='#3b414c';rr(c,220,600,90,90,10);c.fill();for(var f=0;f<4;f++){c.fillStyle=f%2?'#ff9a3d':'#ffcf5a';c.beginPath();c.ellipse(240+f*17,640+Math.sin(t*8+f)*3,7,14,0,0,TAU7);c.fill()}label(c,'가열',265,590,'#ffb06b',22,'center',800);
    c.strokeStyle='#8a8f98';c.lineWidth=12;c.beginPath();c.moveTo(190,620);c.lineTo(220,620);c.moveTo(310,640);c.lineTo(400,640);c.stroke()}
  /* 탑 */
  var TX=400,TW=200,T0=70,T1=690,lv=[{y:110,n:'석유 가스',r:'약 −42~1 °C'},{y:220,n:'휘발유',r:'약 30~120 °C'},{y:330,n:'등유',r:'약 150~280 °C'},{y:440,n:'경유',r:'약 230~350 °C'},{y:620,n:'중유·아스팔트',r:'약 300 °C 이상'}];
  if(s>=2){var tg=c.createLinearGradient(0,T0,0,T1);tg.addColorStop(0,'#2b4c7a');tg.addColorStop(1,'#8a3a22');c.fillStyle=tg;rr(c,TX,T0,TW,T1-T0,20);c.fill()}else{c.fillStyle='#3a414d';rr(c,TX,T0,TW,T1-T0,20);c.fill()}
  c.strokeStyle='#9aa3b0';c.lineWidth=4;rr(c,TX,T0,TW,T1-T0,20);c.stroke();
  for(var k2=1;k2<5;k2++){var yy=lv[k2].y+30;c.strokeStyle='rgba(200,210,225,.6)';c.lineWidth=4;c.beginPath();c.moveTo(TX+12,yy);c.lineTo(TX+TW-12,yy);c.stroke()}
  for(var i=0;i<16;i++){var u=(t*.18+hs7(i))%1,y=T1-30-u*(T1-T0-60),x=TX+30+hs7(i*7)*(TW-60);c.fillStyle='rgba(235,240,250,'+(.25+.3*(1-u))+')';c.beginPath();c.arc(x,y,4+3*hs7(i*3),0,TAU7);c.fill()}
  if(s>=2){label(c,'온도 낮음',TX+TW/2,T0-16,'#9fd3ff',24,'center',900);label(c,'온도 높음',TX+TW/2,T1+40,'#ffb06b',24,'center',900)}
  if(s>=3)lv.forEach(function(L,i){c.strokeStyle='#9aa3b0';c.lineWidth=10;c.beginPath();c.moveTo(TX+TW,L.y+18);c.lineTo(TX+TW+70,L.y+18);c.stroke();c.fillStyle=['#e8f0ff','#ffe28a','#ffc06b','#e8955a','#6a5a50'][i];c.beginPath();c.arc(TX+TW+82,L.y+18,12,0,TAU7);c.fill();
    label(c,L.n,TX+TW+108,L.y+14,'#fff',30,'left',900);label(c,L.r,TX+TW+108,L.y+48,'#c7d2e0',24,'left',800)});
  if(s>=3){arrow(c,TX-30,T1-60,TX-30,T0+60,'#e8eef6',5);if(s<4)label(c,'끓는점 낮을수록 위',TX-44,T0+40,'#e8eef6',22,'right',800)}
  if(s>=4){var bx=165,by=220;c.fillStyle='rgba(13,21,32,.94)';rr(c,bx-150,by-110,330,300,18);c.fill();c.strokeStyle='#ffd60a';c.lineWidth=3;rr(c,bx-150,by-110,330,300,18);c.stroke();label(c,'휘발유를 크게 보면',bx+15,by-70,'#ffd60a',26,'center',900);
    for(var m=0;m<14;m++){var px=bx-110+hs7(m*3)*250,py=by-30+hs7(m*7)*150+Math.sin(t*1.5+m)*4;c.fillStyle=['#ffe28a','#ffcc66','#ffb84a','#f5d090'][m%4];c.beginPath();if(m%3===0)c.arc(px,py,10,0,TAU7);else if(m%3===1){c.moveTo(px,py-11);c.lineTo(px+11,py+8);c.lineTo(px-11,py+8)}else c.rect(px-9,py-9,18,18);c.fill()}
    label(c,'여러 물질이 섞인 혼합물',bx+15,by+170,'#fff',24,'center',900)}
});

/* ---------- 끓는점 차 분리의 예 ---------- */
concept7('sc-boilex','#boilexCv',function(c,W,H,s,t){
  function panel(i,title){var x=20+i*365;c.fillStyle='rgba(255,255,255,.05)';rr(c,x,20,350,720,18);c.fill();label(c,title,x+175,70,'#ffd60a',30,'center',900);return x}
  if(s>=1){var x=panel(0,'전통 소주');soju7(c,x+160,560,.92,t,true);label(c,'▲ 에탄올이 먼저 많이',x+175,640,'#fff',24,'center',800);label(c,'물도 조금 섞여요',x+175,680,'#c7d2e0',22,'center',700)}
  if(s>=2){var x2=panel(1,'바닷물 → 마실 물');var px=x2+110,py=500;PR7.hotplate(c,px,py+40,160,1);c.fillStyle='rgba(90,160,220,.55)';c.fillRect(px-70,py-60,140,96);PR7.beakerGlass(c,px,py+36,150,170);for(var m=0;m<6;m++){c.fillStyle='#f0f4fa';var q=px-50+hs7(m)*100,r=py+20-hs7(m*3)*60;c.beginPath();c.moveTo(q,r-7);c.lineTo(q+7,r);c.lineTo(q,r+7);c.lineTo(q-7,r);c.fill()}
    for(var i=0;i<5;i++){var u=(t*.5+i/5)%1;PR7.pk(c,0,px-30+i*15,py-90-u*150,8)}
    c.strokeStyle='rgba(225,240,255,.85)';c.lineWidth=4;c.beginPath();c.moveTo(px-60,py-260);c.lineTo(x2+330,py-200);c.stroke();var dr=(t*1.3)%1;c.fillStyle='rgba(200,230,255,.9)';c.beginPath();c.arc(x2+300,py-190+dr*120,6,0,TAU7);c.fill();
    PR7.beakerGlass(c,x2+290,py+36,90,110);c.fillStyle='rgba(120,180,240,.5)';c.fillRect(x2+247,py-20,86,54);label(c,'차갑게 식힌 판',x2+170,py-280,'#c7d2e0',20,'center',700);
    label(c,'◆ 소금은 남고',x2+175,640,'#fff',24,'center',800);label(c,'○ 물만 모여요',x2+175,680,'#c7d2e0',22,'center',700)}
  if(s>=3){var x3=panel(2,'공기 나누기');var cx=x3+175,cy=420;c.fillStyle='#2a3a52';rr(c,cx-80,cy-60,160,230,20);c.fill();c.strokeStyle='#9fd3ff';c.lineWidth=3;rr(c,cx-80,cy-60,160,230,20);c.stroke();c.fillStyle='rgba(160,210,255,.4)';c.fillRect(cx-74,cy+40,148,124);label(c,'액체 공기',cx,cy+210,'#9fd3ff',24,'center',800);
    var L=[['질소','약 −196 °C'],['아르곤','약 −186 °C'],['산소','약 −183 °C']];L.forEach(function(q,i){var y=150+i*70;label(c,(i+1)+' '+q[0],x3+40,y,'#fff',28,'left',900);label(c,q[1],x3+330,y,'#c7d2e0',24,'right',800)});
    for(var k=0;k<6;k++){var u2=(t*.5+k/6)%1;c.fillStyle='rgba(235,245,255,.7)';c.beginPath();c.arc(cx-40+hs7(k*3)*80,cy+30-u2*90,4,0,TAU7);c.fill()}
    label(c,'끓는점이 낮은 것부터',x3+175,660,'#fff',24,'center',800);label(c,'차례로 기화해요',x3+175,700,'#c7d2e0',22,'center',700)}
  if(s<1){label(c,'우리 주변에서 끓는점 차를 이용하는 예',W/2,H/2,'#c7d2e0',30,'center',800)}
});

/* ---------- 녹는점 차를 이용한 분리 ---------- */
concept7('sc-meltsep','#meltsepCv',function(c,W,H,s,t){
  PR7.bench(c,W,H,690);
  /* 기울어진 판 위 두 고체 */
  var p0={x:70,y:330},p1={x:520,y:430},py=function(x){return p0.y+(p1.y-p0.y)*(x-p0.x)/(p1.x-p0.x)};
  c.fillStyle='#3b414c';rr(c,90,450,400,240,10);c.fill();c.strokeStyle='#b8c0cb';c.lineWidth=10;c.lineCap='round';c.beginPath();c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y);c.stroke();
  var melt=s>=1?cl7(t/3,0,1):0,both=s===2&&false;
  for(var i=0;i<12;i++){var x=110+hs7(i*5)*220;PR7.pk(c,4,x,py(x)-14-hs7(i*3)*10,13)}
  for(var j=0;j<12;j++){if(hs7(j*11)<melt)continue;var x2=120+hs7(j*7)*200;PR7.pk(c,3,x2,py(x2)-16-hs7(j*9)*12,12)}
  if(s>=1&&melt>0){c.strokeStyle='rgba(215,222,232,.95)';c.lineWidth=7;c.beginPath();c.moveTo(260,py(260)-5);c.lineTo(p1.x,p1.y-5);c.lineTo(560,p1.y+30);c.stroke();var u=(t*1.2)%1;c.fillStyle='#d7dee8';c.beginPath();c.arc(560,p1.y+40+u*160,6,0,TAU7);c.fill()}
  c.strokeStyle='rgba(225,240,255,.9)';c.lineWidth=4;c.beginPath();c.moveTo(510,610);c.lineTo(516,690);c.lineTo(604,690);c.lineTo(610,610);c.stroke();if(s>=1){c.fillStyle='#cfd6df';c.fillRect(519,690-50*melt,82,50*melt)}
  label(c,'◆ 녹는점이 낮은 물질',300,234,'#e8eef6',24,'center',800);label(c,'▲ 녹는점이 높은 물질',300,270,'#e8eef6',24,'center',800);
  if(s>=1)label(c,'◆만 녹아 흘러요',290,580,'#7cf29a',28,'center',900);
  /* 온도 줄 */
  if(s>=2){var X0=690,X1=1070,Y=200,x=function(T){return X0+(T-0)/400*(X1-X0)};c.fillStyle='rgba(255,255,255,.06)';rr(c,650,80,450,328,16);c.fill();label(c,'판의 온도',870,124,'#fff',28,'center',900);
    c.strokeStyle='#e8eef6';c.lineWidth=4;c.beginPath();c.moveTo(X0,Y+60);c.lineTo(X1,Y+60);c.stroke();
    c.fillStyle='rgba(124,242,154,.35)';c.fillRect(x(120),Y+30,x(300)-x(120),60);label(c,'이 사이로',(x(120)+x(300))/2,Y+130,'#7cf29a',26,'center',900);
    [[120,'◆의 녹는점',3],[300,'▲의 녹는점',4]].forEach(function(q){c.strokeStyle='#ffd60a';c.lineWidth=4;c.beginPath();c.moveTo(x(q[0]),Y+20);c.lineTo(x(q[0]),Y+100);c.stroke();label(c,q[1],x(q[0])+(q[0]<200?-14:14),Y,'#ffd60a',22,'center',800)});
    label(c,'낮음',X0,Y+130,'#9fd3ff',22,'center',800);label(c,'높음',X1,Y+130,'#ffb06b',22,'center',800);label(c,'▲의 녹는점보다 높으면',870,Y+160,'#ff8a80',20,'center',800);label(c,'둘 다 녹아요',870,Y+194,'#ff8a80',20,'center',800)}
  if(s>=3){var bx=880,by=600;c.fillStyle='rgba(255,255,255,.06)';rr(c,660,410,440,270,16);c.fill();label(c,'금속 덩어리 데우기',880,450,'#fff',26,'center',900);
    c.fillStyle='#6d6a68';c.beginPath();c.moveTo(bx-110,by-90);c.lineTo(bx+90,by-110);c.lineTo(bx+110,by-20);c.lineTo(bx-90,by);c.closePath();c.fill();for(var k=0;k<10;k++){c.fillStyle='#d7dee8';c.beginPath();c.arc(bx-80+hs7(k*3)*170,by-80+hs7(k*7)*70,6,0,TAU7);c.fill()}
    var dr=(t*1.3)%1;c.fillStyle='#d7dee8';c.beginPath();c.arc(bx+40,by+6+dr*40,6,0,TAU7);c.fill();var mt='녹는점이 낮은 금속이 먼저 흘러나와요',mp=20;c.font='800 '+mp+'px Pretendard Variable, system-ui';while(mp>12&&c.measureText(mt).width>412){mp--;c.font='800 '+mp+'px Pretendard Variable, system-ui'}label(c,mt,880,668,'#c7d2e0',mp,'center',800)}
});

/* ---------- 표지 (정답·숫자 없음) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0e1622');g.addColorStop(1,'#06090d');c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 멀리 보이는 탑 (실루엣) */
  c.fillStyle='#1a2230';rr(c,1560,170,110,560,14);c.fill();rr(c,1700,300,70,430,10);c.fill();for(var k=0;k<7;k++){c.fillStyle='rgba(255,210,120,'+(.3+.3*Math.sin(t*2+k))+')';c.fillRect(1580,220+k*70,10,6);c.fillRect(1640,250+k*70,10,6)}
  for(var i=0;i<8;i++){var u=(t*.05+i/8)%1;c.fillStyle='rgba(200,210,230,'+(.12*(1-u))+')';c.beginPath();c.arc(1615+Math.sin(t+i)*20,160-u*140,20+30*u,0,TAU7);c.fill()}
  var by=730;c.fillStyle='#1c1f25';c.fillRect(0,by,W,H-by);c.fillStyle='#2c313a';c.fillRect(0,by,W,8);
  c.save();c.translate(1075,0);still7(c,0,by,1.2,t,true,null,95);c.restore();
  for(var j=0;j<24;j++){var x=(hs7(j)*W+t*14*(hs7(j*3)-.5)+W)%W,y=hs7(j*7)*H*.55+Math.sin(t*.4+j)*18;c.globalAlpha=.08+.12*hs7(j*5);PR7.pk(c,j%3?0:1,x,y,6+8*hs7(j*9));c.globalAlpha=1}
  var sh=c.createLinearGradient(0,0,W*.5,0);sh.addColorStop(0,'rgba(6,9,13,.92)');sh.addColorStop(1,'rgba(6,9,13,0)');c.fillStyle=sh;c.fillRect(0,0,W*.5,H);
};

/* ---------- 정리 카드 ---------- */
END=[
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');c.save();c.translate(w*.22,0);still7(c,0,h-10,.62,t,true,.75,90);c.restore();label(c,'먼저 기화 → 식혀서 모아요',w/2,34,'#ffd60a',Math.round(w*.05),'center',900)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');box7(c,w*.08,70,w*.38,h-100,5,15,t,3,10);arrow(c,w*.48,h/2+20,w*.54,h/2+20,'#ffd60a',5);box7(c,w*.56,70,w*.38,h-100,11,9,t,8,10);label(c,'물도 함께 나와요',w/2,34,'#ffd60a',Math.round(w*.05),'center',900)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var u=(t%5)/3;c.strokeStyle='#b8c0cb';c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(40,120);c.lineTo(w-120,200);c.stroke();
   for(var i=0;i<8;i++){var x=70+hs7(i*5)*180;PR7.pk(c,4,x,120+(x-40)*80/(w-160)-14,10)}for(var j=0;j<8;j++){if(hs7(j*11)<u)continue;var x2=80+hs7(j*7)*170;PR7.pk(c,3,x2,120+(x2-40)*80/(w-160)-16,9)}
   if(u>0){var d=(t*1.2)%1;c.fillStyle='#d7dee8';c.beginPath();c.arc(w-110,212+d*60,6,0,TAU7);c.fill()}label(c,'녹는점 낮은 ◆가 먼저 녹아요',w/2,34,'#ffd60a',Math.round(w*.05),'center',900)}
];
}catch(e){console.error(e)}
runScenes();
