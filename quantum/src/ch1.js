/* 양자역학 1차시 「흑체복사와 자외선 파탄」 · 장면 그림과 모의실험 · jaeverse 과학 박재국
   모두 교육용 모형이다. 크기·빠르기는 보기 좋게 과장했다. */
var OR='#FF9F0A',BL='#64D2FF',YE='#FFD60A',WH='#f5f5f7',GR='#8e8e93',LG='#d2d9e4',RD='#ff453a',GN='#30d158';
function pnl(c,x,y,w,h,col){box(c,x,y,w,h,col||'#0f1824',14)}
function ln(c,x1,y1,x2,y2,col,w){c.strokeStyle=col;c.lineWidth=w||4;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
function arr(c,x1,y1,x2,y2,col,w){w=w||5;var a=Math.atan2(y2-y1,x2-x1),h=Math.min(Math.max(10,w*2.3),Math.hypot(x2-x1,y2-y1)*.42);ln(c,x1,y1,x2-h*.7*Math.cos(a),y2-h*.7*Math.sin(a),col,w);c.fillStyle=col;c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-h*Math.cos(a)+h/2*Math.sin(a),y2-h*Math.sin(a)-h/2*Math.cos(a));c.lineTo(x2-h*Math.cos(a)-h/2*Math.sin(a),y2-h*Math.sin(a)+h/2*Math.cos(a));c.fill()}
function path(c,n,f,col,w,dash){c.strokeStyle=col;c.lineWidth=w||4;c.setLineDash(dash||[]);c.beginPath();for(var i=0;i<=n;i++){var p=f(i/n);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke();c.setLineDash([])}
/* 진동수 축 곡선: nu 는 10^14 Hz, T 는 K. 플랑크 ∝ ν³/(e^x−1), 옛 이론(레일리-진스) ∝ ν²T (같은 눈금) */
var HK=4799;
function planck(nu,T){if(nu<=0)return 0;return nu*nu*nu/(Math.exp(HK*nu/T)-1)}
function rj(nu,T){return nu*nu*T/HK}
var PMAX=planck(2.94,5000);
var BAND=['#ff453a','#ff9f0a','#ffd60a','#30d158','#64d2ff','#2f7bff','#bf5af2'];
/* 그래프 틀: x0,y0 = 왼쪽 아래 */
function axes(c,x0,y0,w,h,ylab){
  var a=x0+w*4/10,b=x0+w*7.5/10,i;c.globalAlpha=.2;for(i=0;i<7;i++){c.fillStyle=BAND[i];c.fillRect(a+(b-a)*i/7,y0-h,(b-a)/7+1,h)}c.globalAlpha=1;
  for(i=0;i<7;i++){c.fillStyle=BAND[i];c.fillRect(a+(b-a)*i/7,y0+6,(b-a)/7+1,12)}
  arr(c,x0,y0,x0+w+24,y0,GR,4);arr(c,x0,y0,x0,y0-h-18,GR,4);
  tx(c,'적외선',x0+w*.2,y0+44,24,LG);tx(c,'눈에 보이는 빛',(a+b)/2,y0+44,24,LG);tx(c,'자외선',x0+w*.88,y0+44,24,LG);
  tx(c,'진동수 →',x0+w,y0+74,24,GR,'right');tx(c,ylab,x0-6,y0-h-30,24,LG,'left')}
function curve(c,x0,y0,w,h,f,col,lw,upto,dash){var n=200,m=upto==null?1:upto;c.save();c.beginPath();c.rect(x0,y0-h,w,h+6);c.clip();path(c,n,function(p){var q=p*m;return[x0+q*w,y0-Math.min(1.3,f(q*10))*h]},col,lw,dash);c.restore()}

/* ── 공통 그림 ── */
/* 계획표: 한 칸의 빛 에너지 = ① × ②. a·b 는 채워진 글(없으면 ?) */
function plan(c,y,a,b){
  pnl(c,20,y,1080,100,'#101c2c');ringR(c,20,y,1080,100,'#3a4a60');
  tx(c,'한 칸의 빛 에너지 =',168,y+60,26,WH);
  [[322,'① 그 칸의 진동 방식 수',a,OR],[718,'② 방식 하나의 평균 에너지',b,BL]].forEach(function(r){
    box(c,r[0],y+10,362,80,'#0b1119',10);ringR(c,r[0],y+10,362,80,r[2]?r[3]:'#3a4a60');
    tx(c,r[1],r[0]+181,y+39,22,LG);tx(c,r[2]||'?',r[0]+181,y+76,30,r[2]?r[3]:GR)});
  tx(c,'×',701,y+62,38,WH)}
var P1='높은 칸일수록 많다',P2='어느 방식이나 같다';

/* 1-2 · 가마 세 개 */
function kiln(c,x,y,kind,T,t){
  var cols={'철':['#4a5058','#6a727c'],'도자기':['#8a5a44','#a87258'],'구리':['#8a5230','#c07a46']}[kind];
  c.fillStyle=cols[0];c.beginPath();c.moveTo(x-140,y+210);c.lineTo(x-140,y+20);c.quadraticCurveTo(x-140,y-150,x,y-150);c.quadraticCurveTo(x+140,y-150,x+140,y+20);c.lineTo(x+140,y+210);c.closePath();c.fill();
  c.strokeStyle=cols[1];c.lineWidth=8;c.stroke();
  if(kind==='도자기'){for(var i=0;i<5;i++)ln(c,x-134,y-20+i*46,x+134,y-20+i*46,cols[1],2)}
  else{for(var j=0;j<6;j++){dot(c,x-118,y+10+j*34,5,cols[1]);dot(c,x+118,y+10+j*34,5,cols[1])}}
  if(T){c.fillStyle=T===1?'rgba(255,69,30,.55)':'rgba(255,170,60,.75)';for(var k=0;k<5;k++){var fx=x-90+k*45,f=1+.18*Math.sin(t*7+k*2);c.beginPath();c.moveTo(fx-20,y+268);c.quadraticCurveTo(fx-4,y+262-(T===1?34:58)*f,fx,y+262-(T===1?44:74)*f);c.quadraticCurveTo(fx+4,y+262-(T===1?34:58)*f,fx+20,y+268);c.fill()}}
  box(c,x-150,y+268,300,14,'#2c2c2e',4);
  if(T){var glow=T===1?'#c4361a':'#ffc45a',g=c.createRadialGradient(x,y+30,4,x,y+30,80);g.addColorStop(0,glow);g.addColorStop(.5,glow);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(x,y+30,80,0,TAU);c.fill();dot(c,x,y+30,30,glow)}
  else dot(c,x,y+30,30,'#06080b');
  ringC(c,x,y+30,32,'#1c1c1e',6);tx(c,kind+' 가마',x,y+330,32,WH)}
lab('sc-qk2',{init:function(){return {T:0,seen:{}}},
  act:function(a,S){S.T=a==='low'?1:2;S.seen[S.T]=1},
  draw:function(c,S,t){
    tx(c,S.T?(S.T===1?'세 가마를 똑같이 낮은 온도로':'세 가마를 똑같이 높은 온도로'):'온도 단추를 눌러 불을 때요',560,80,34,S.T?YE:GR);
    ['철','도자기','구리'].forEach(function(k,i){kiln(c,200+i*360,300,k,S.T,t)});
    if(S.T)tx(c,'구멍에서 나오는 빛을 봐요',560,700,32,WH);
    note(c,'속이 빈 가마를 앞에서 본 모형')},
  done:function(S){return S.seen[1]&&S.seen[2]}});

/* 1-3 · 진동수별 세기: 먼저 손으로 그리고, 그다음 재기 */
var K3={x:90,y:640,w:960,h:520},T3={m1:3000,m2:4000,m3:5000},C3={m1:RD,m2:OR,m3:YE},N3={m1:'낮은 온도',m2:'중간 온도',m3:'높은 온도'};
lab('sc-qk3',{init:function(){return {got:{},at:{},pts:[]}},
  act:function(a,S,t){if(a==='clr')S.pts=[];else{S.got[a]=1;S.at[a]=t}},
  grab:function(S,x,y){return x>K3.x-10&&x<K3.x+K3.w+10&&y>K3.y-K3.h-20&&y<K3.y+10&&(S.newStroke=1)},
  drag:function(S,x,y){if(S.newStroke){S.pts.push(null);S.newStroke=0}S.pts.push([x,Math.min(K3.y,y)])},
  draw:function(c,S,t){
    axes(c,K3.x,K3.y,K3.w,K3.h,'구멍으로 나온 빛의 세기 (같은 폭의 진동수 칸마다)');
    c.strokeStyle=WH;c.lineWidth=4;c.setLineDash([10,8]);c.beginPath();var up=1;S.pts.forEach(function(p){if(!p){up=1;return}up?c.moveTo(p[0],p[1]):c.lineTo(p[0],p[1]);up=0});c.stroke();c.setLineDash([]);
    var any=0,k=0,n=0;['m1','m2','m3'].forEach(function(m){if(!S.got[m])return;any=1;var p=Math.min(1,(t-S.at[m])/1.6),T=T3[m];if(p>=1)n++;
      curve(c,K3.x,K3.y,K3.w,K3.h,function(nu){return planck(nu,T)/PMAX*.92},C3[m],6,p);
      box(c,790,170+k*46,36,8,C3[m],4);tx(c,N3[m],842,183+k*46,28,C3[m],'left');k++});
    if(S.pts.length){box(c,790,170+k*46,36,4,WH,2);tx(c,'내가 그린 선',842,181+k*46,26,WH,'left')}
    if(!any&&!S.pts.length)tx(c,'여기에 손가락으로 예상 선을 그려요',570,330,34,YE);
    if(n===3){box(c,690,338,406,112,'#12253a',14);ringR(c,690,338,406,112,YE);tx(c,'새 목표 · 이 산 모양을',893,382,28,YE);
      tx(c,'계산으로 맞힐 수 있을까?',893,426,30,WH)}
    note(c,'실제 측정을 이상화한 그림 · 컴퓨터 모의실험')},
  done:function(S){return S.got.m1&&S.got.m2&&S.got.m3}});

/* 1-4 · 줄의 정상파 */
var SX0=90,SX1=1030,SY=190;
function bn(n,a,h){return 2*h/(n*n*Math.PI*Math.PI*a*(1-a))*Math.sin(n*Math.PI*a)}
function str(c,x0,x1,y,f,col,w){path(c,160,function(p){return[x0+p*(x1-x0),y-f(p)]},col,w)}
function peg(c,x,y){box(c,x-9,y-34,18,68,GR,4)}
lab('sc-qk4',{init:function(){return {got:{},at:0}},
  act:function(a,S,t){S.got[a]=1;if(a==='sum')S.at=t},
  draw:function(c,S,t){
    if(S.got.sum){var tau=(t-S.at)*2.2;
      path(c,100,function(p){return[SX0+p*(SX1-SX0),SY-100*(p<.3?p/.3:(1-p)/.7)]},GR,3,[10,10]);
      str(c,SX0,SX1,SY,function(p){var v=0;for(var n=1;n<=4;n++)v+=bn(n,.3,100)*Math.sin(n*Math.PI*p)*Math.cos(n*tau);return v},YE,6);
      tx(c,'1~4번을 합친 모양 (점선 = 손으로 튕긴 모양)',560,48,28,YE)}
    else{str(c,SX0,SX1,SY,function(){return 0},WH,6);tx(c,'양 끝을 고정한 줄',560,48,30,WH)}
    peg(c,SX0,SY);peg(c,SX1,SY);
    [1,2,3,4].forEach(function(n,k){var x=40+(k%2)*530,y=345+Math.floor(k/2)*200,on=S.got['m'+n];pnl(c,x,y,510,188,on?'#12253a':'#0f1824');
      tx(c,n+'번',x+22,y+40,30,on?BL:GR,'left');
      if(on){str(c,x+40,x+470,y+100,function(p){return 50*Math.sin(n*Math.PI*p)*Math.cos(n*t*2.2)},BL,5);peg(c,x+40,y+100);peg(c,x+470,y+100);tx(c,'볼록한 곳 '+n+'개 · 진동수 '+n+'배',x+488,y+175,24,LG,'right')}
      else tx(c,'「'+n+'번」을 눌러요',x+255,y+105,28,GR)});
    note(c,'작게 흔들리는 이상적인 줄 · 빠르기는 느리게 그렸어요')},
  done:function(S){return S.got.m1&&S.got.m2&&S.got.m3&&S.got.m4&&S.got.sum}});

/* 1-5 · 가마 = 빛이 갇힌 상자, 금속 상자의 모양 */
var MD5={m1:[1,1],m2:[2,1],m3:[3,1]};
/* 빛이 벽에서 반사: 벽을 펼친 좌표에서 곧게 나아간 점을 접어 그린다 */
function fold(v,L){v=((v%(2*L))+2*L)%(2*L);return v>L?2*L-v:v}
function bounce(c,x,y,L,t){[[40,60,.55,150],[250,90,2.3,135],[90,250,-.95,165],[270,260,3.85,125],[180,170,1.85,145],[60,180,-.35,155],[220,40,4.6,140]].forEach(function(r,q){
  var dx=Math.cos(r[2]),dy=Math.sin(r[2]),col=BAND[q%BAND.length],N=60,T=150,px,py,qx,qy,i;c.strokeStyle=col;c.lineWidth=4;c.lineCap='round';
  /* 지나온 길: 뒤로 갈수록 옅게 */
  for(i=0;i<=N;i++){var d=t*r[3]-T*(1-i/N);px=x+fold(r[0]+dx*d,L);py=y+fold(r[1]+dy*d,L);
    if(i){c.globalAlpha=.1+.9*i/N;c.beginPath();c.moveTo(qx,qy);c.lineTo(px,py);c.stroke()}qx=px;qy=py}
  c.globalAlpha=1;
  /* 나아가는 쪽 작은 화살촉 */
  var h=fold(r[0]+dx*(t*r[3]-3),L)+x,v=fold(r[1]+dy*(t*r[3]-3),L)+y,a=Math.atan2(py-v,px-h);c.fillStyle=col;c.beginPath();c.moveTo(px+9*Math.cos(a),py+9*Math.sin(a));c.lineTo(px+8*Math.cos(a+2.4),py+8*Math.sin(a+2.4));c.lineTo(px+8*Math.cos(a-2.4),py+8*Math.sin(a-2.4));c.closePath();c.fill()})}
function mirrorBox(c,x,y,s){box(c,x-22,y-22,s+44,s+44,'#aeb6c2',10);box(c,x-8,y-8,s+16,s+16,'#e8edf4',4);box(c,x,y,s,s,'#05070a',0)}
lab('sc-qk5',{init:function(){return {box:0,mode:null,got:{}}},
  act:function(a,S){if(a==='box'){S.box=1;S.mode=null}else{S.mode=a;S.got[a]=1}},
  draw:function(c,S,t){
    if(S.mode){var md=MD5[S.mode],x=110,y=110,s=540,n=42,d=s/n,o=Math.cos(t*1.2*Math.hypot(md[0],md[1])),i,j;
      mirrorBox(c,x,y,s);for(i=0;i<n;i++)for(j=0;j<n;j++){var v=Math.sin(md[0]*Math.PI*(i+.5)/n)*Math.sin(md[1]*Math.PI*(j+.5)/n)*o;c.fillStyle=v>0?'rgba(255,159,10,'+Math.abs(v)+')':'rgba(100,210,255,'+Math.abs(v)+')';c.fillRect(x+i*d,y+j*d,d+1,d+1)}
      tx(c,S.mode.slice(1)+'번 모양 (상자를 위에서 본 것)',380,56,30,YE);
      tx(c,'주황 ↔ 파랑으로 바뀜 = 줄이 위 ↔ 아래로 출렁임',380,712,26,LG);
      pnl(c,720,110,370,540);tx(c,'줄에서 본 모습',905,160,28,LG);
      var k=+S.mode.slice(1);str(c,760,1050,300,function(p){return 60*Math.sin(k*Math.PI*p)*Math.cos(k*t*2.2)},BL,5);peg(c,760,300);peg(c,1050,300);
      tx(c,'줄: 묶은 끝은 늘 0',905,450,28,WH);tx(c,'상자: 벽에서는 늘 0',905,500,28,YE)}
    else if(S.box){
      kiln(c,230,250,'도자기',1,t);tx(c,'가마',230,70,32,WH);
      arr(c,400,280,560,280,WH,7);tx(c,'같은 것',480,250,26,LG);
      mirrorBox(c,620,150,360);bounce(c,628,158,344,t);
      tx(c,'빛이 갇힌 상자',800,70,32,WH);tx(c,'여러 방향으로 나아가며 벽에서 계속 반사해요',800,560,26,LG);
      tx(c,'구멍의 빛 = 상자 속 빛의 일부가 새어 나온 것',560,640,30,YE);
      tx(c,'계산하기 쉬운 거울 같은 금속 상자로!',560,700,30,WH)}
    else{kiln(c,560,280,'도자기',1,t);tx(c,'구멍으로 빛이 새어 나와요',560,80,32,WH);tx(c,'「상자 보기」를 눌러요',560,700,30,GR)}
    note(c,'단순화한 모형')},
  done:function(S){return S.got.m1&&S.got.m2&&S.got.m3}});

/* 1-6 · 계산 계획 */
lab('sc-qk6',{init:function(){return {plan:0}},
  act:function(a,S){S.plan=1},
  draw:function(c,S,t){
    var x0=90,y0=520,w=960,h=390,i,N=16,f=function(n){return planck(n,5000)/PMAX*.92};
    axes(c,x0,y0,w,h,'아까 잰 빛의 세기');
    for(i=0;i<N;i++){var nu=(i+.5)*10/N,hh=Math.min(1,f(nu))*h,hi_=i===5;box(c,x0+w*i/N+2,y0-hh,w/N-4,hh,hi_?'rgba(255,214,10,.85)':'rgba(100,210,255,.28)',2)}
    var bx=x0+w*5.5/N,by=y0-f(5.5*10/N)*h;arr(c,bx+180,by-10,bx+40,by+40,YE,5);tx(c,'이 칸의 높이 = 이 칸의 빛 에너지',bx+195,by-18,30,YE,'left');
    if(S.plan)plan(c,632);else{tx(c,'그래프를 같은 폭의 칸으로 잘랐어요',560,660,30,LG);tx(c,'「계획 보기」를 눌러요',560,712,28,GR)}},
  done:function(S){return S.plan}});

/* 1-7~10 · 모양 카드 (막 2차원 · 상자 3차원). 진동수 = 번호의 (제곱의 합)의 제곱근, 칸의 폭 = 2 */
function mkset(dim){var B=[[],[],[]],a,b,d,D=dim===3?5:1;
  for(a=1;a<=5;a++)for(b=1;b<=5;b++)for(d=1;d<=D;d++){var r=Math.sqrt(a*a+b*b+(dim===3?d*d:0));if(r<6)B[r<2?0:r<4?1:2].push(dim===3?[a,b,d,r]:[a,b,0,r])}
  B.forEach(function(l){l.sort(function(p,q){return p[3]-q[3]||p[0]-q[0]})});return B}
var M2=mkset(2),M3=mkset(3),TILE={};
function tile(m,k){var key=m+','+k;if(TILE[key])return TILE[key];var s=144,cv=document.createElement('canvas');cv.width=cv.height=s;var c=cv.getContext('2d'),n=36,d=s/n,i,j;
  c.fillStyle='#0d1520';c.fillRect(0,0,s,s);
  for(i=0;i<n;i++)for(j=0;j<n;j++){var v=Math.sin(m*Math.PI*(i+.5)/n)*Math.sin(k*Math.PI*(j+.5)/n);c.fillStyle=v>0?'rgba(255,159,10,'+Math.pow(v,.7)+')':'rgba(100,210,255,'+Math.pow(-v,.7)+')';c.fillRect(i*d,j*d,d+1,d+1)}
  c.strokeStyle='#8e9bb0';c.lineWidth=5;c.strokeRect(2,2,s-4,s-4);return TILE[key]=cv}
var CUBE={};
function cube(a,b,d){var key=a+','+b+','+d;if(CUBE[key])return CUBE[key];var cv=document.createElement('canvas');cv.width=cv.height=128;var c=cv.getContext('2d');c.scale(2,2);
  function face(T,m,sh){c.save();c.transform(T[0],T[1],T[2],T[3],T[4],T[5]);c.drawImage(tile(m[0],m[1]),0,0,72,72);if(sh){c.fillStyle='rgba(0,0,0,'+sh+')';c.fillRect(0,0,72,72)}c.restore()}
  face([44/72,0,0,44/72,0,20],[a,b],0);face([44/72,0,-20/72,20/72,20,0],[a,d],.2);face([20/72,-20/72,0,44/72,44,20],[d,b],.42);return CUBE[key]=cv}
var BX=[30,390,750],BN=['낮은 칸','가운데 칸','높은 칸'];
/* 카드 칸 3개: 누른 칸에 카드가 하나씩 떨어져 쌓임 */
function bins(c,S,t,set,cols,size,gap,draw1){
  set.forEach(function(list,i){var x=BX[i],on=S.at[i]!=null;pnl(c,x,180,340,420,on?'#12253a':'#0f1824');
    tx(c,BN[i],x+170,636,28,LG);
    if(!on){tx(c,'?',x+170,410,70,GR);return}
    var rows=Math.ceil(list.length/cols),w=Math.min(cols,list.length)*gap-(gap-size),ox=x+170-w/2,n=0;
    list.forEach(function(m,k){var p=(t-S.at[i]-k*Math.min(.12,3/list.length))/.45;if(p<=0)return;p=Math.min(1,p);if(p>=1)n++;
      var cx=ox+(k%cols)*gap,cy=586-size-Math.floor(k/cols)*gap,y=188+(cy-188)*p*p;draw1(m,cx,y,size)});
    tx(c,n+'개',x+170,222,40,YE)})}
function binLab(id,dim,set){
  lab(id,{init:function(){return {at:[null,null,null]}},
    act:function(a,S,t){var i=+a.slice(1)-1;if(S.at[i]==null)S.at[i]=t},
    draw:function(c,S,t){
      if(dim===2){c.drawImage(tile(3,2),40,30,116,116);tx(c,'네모난 북 가죽(2차원) · 예) 가로 볼록 3개, 세로 2개',180,78,30,WH,'left');tx(c,'볼록한 곳이 촘촘할수록 진동수가 높아요',180,126,26,LG,'left')}
      else{c.drawImage(cube(3,2,1),40,26,128,128);tx(c,'상자 속(3차원): 가로 · 세로 · 높이, 세 방향',190,78,30,WH,'left');tx(c,'2차원과 똑같은 폭의 칸 3개에 담아요',190,126,26,LG,'left')}
      bins(c,S,t,set,dim===2?4:8,dim===2?72:38,dim===2?80:40,function(m,x,y,s){c.drawImage(dim===2?tile(m[0],m[1]):cube(m[0],m[1],m[2]),x,y,s,s)});
      var all=S.at.every(function(v){return v!=null&&t-v>3.6});
      if(dim===3&&all)tx(c,'2차원: 1 → 7 → 14',930,126,30,GN);
      plan(c,660,dim===3&&all?P1:null)},
    done:function(S){return S.at.every(function(v){return v!=null})}})}
binLab('sc-qk7',2,M2);
binLab('sc-qk9',3,M3);

/* 1-8 · 카드 → 점 (2차원) */
var RC=['#ffd60a','#30d158','#ff9f0a'];
lab('sc-qk8',{init:function(){return {d:null,r:null}},
  act:function(a,S,t){if(a==='dots'&&S.d==null)S.d=t;if(a==='ring'){if(S.d==null)S.d=t-3;if(S.r==null)S.r=t}},
  draw:function(c,S,t){
    var x0=110,y0=690,g=93,all=M2[0].concat(M2[1],M2[2]),i;
    if(S.r!=null)for(i=2;i>=0;i--){if(t-S.r<i*.8)continue;var R=(i+1)*2*g;c.fillStyle=['#3a3414','#123522','#3a2a12'][i];c.beginPath();c.arc(x0,y0,R,-Math.PI/2,0);c.arc(x0,y0,i*2*g,0,-Math.PI/2,true);c.closePath();c.fill();c.strokeStyle=RC[i];c.lineWidth=3;c.beginPath();c.arc(x0,y0,R,-Math.PI/2,0);c.stroke()}
    arr(c,x0,y0,x0+6.3*g,y0,GR,4);arr(c,x0,y0,x0,y0-6.3*g,GR,4);
    for(i=1;i<=5;i++){tx(c,i,x0+i*g,y0+34,26,LG);tx(c,i,x0-28,y0-i*g+9,26,LG)}
    tx(c,'가로 볼록한 곳 →',x0+5.4*g,y0+66,26,GR,'right');tx(c,'↑ 세로 볼록한 곳',x0-60,y0-6.3*g-18,26,GR,'left');
    all.forEach(function(m,k){var x=x0+m[0]*g,y=y0-m[1]*g,p=S.d==null?0:Math.max(0,Math.min(1,(t-S.d-k*.08)/.6)),s=72*(1-p);
      if(s>18)c.drawImage(tile(m[0],m[1]),x-s/2,y-s/2,s,s);else dot(c,x,y,11,S.r!=null?RC[m[3]<2?0:m[3]<4?1:2]:WH)});
    pnl(c,740,70,350,620);
    c.drawImage(tile(3,2),865,96,100,100);tx(c,'이 카드는',915,238,28,WH);tx(c,'오른쪽 3칸, 위 2칸',915,276,28,YE);
    if(S.d!=null){var ex=x0+3*g,ey=y0-2*g;if(t-S.d>2){ringC(c,ex,ey,19,YE,4)}}
    if(S.r==null){tx(c,S.d==null?'「점으로 바꾸기」를':'「칸 보기」를',915,450,28,GR);tx(c,'눌러요',915,488,28,GR)}
    else{tx(c,'띠 속의 점',915,350,28,LG);[1,7,14].forEach(function(v,i){if(t-S.r<i*.8)return;var y=396+i*88;dot(c,810,y+22,14,RC[i]);tx(c,BN[i],840,y+32,28,WH,'left');tx(c,v+'개',1066,y+34,36,RC[i],'right')})}
    tx(c,'점 하나 = 카드 한 장',915,730,24,GR)},
  done:function(S){return S.r!=null}});

/* 1-10 · 상자 카드 → 점 (3차원, 끌어서 돌리기) */
lab('sc-qk10',{init:function(){return {d:null,r:null,yaw:-.6,pit:.45,px:null}},
  act:function(a,S,t){if(a==='dots'&&S.d==null)S.d=t;if(a==='ring'){if(S.d==null)S.d=t-4;if(S.r==null)S.r=t}},
  grab:function(S,x,y){S.px=null;return x<740},
  drag:function(S,x,y){if(S.px!=null){S.yaw=Math.max(-1.2,Math.min(-.3,S.yaw+(x-S.px)*.008));S.pit=Math.max(.15,Math.min(.5,S.pit+(y-S.py)*.006))}S.px=x;S.py=y},
  draw:function(c,S,t){
    var ox=270,oy=530,U=68,cy=Math.cos(S.yaw),sy=Math.sin(S.yaw),cp=Math.cos(S.pit),sp=Math.sin(S.pit);
    function P(x,y,z){var X=x*cy-z*sy,Z=x*sy+z*cy;return[ox+X*U,oy-(y*cp-Z*sp)*U,y*sp+Z*cp]}
    var O=P(0,0,0),shown=S.r==null?0:Math.min(3,Math.floor((t-S.r)/.9)+1);
    [[6.4,0,0],[0,6.4,0],[0,0,6.4]].forEach(function(a){var p=P(a[0],a[1],a[2]);arr(c,O[0],O[1],p[0],p[1],GR,4)});
    for(var s=0;s<shown;s++){var R=(s+1)*2;[0,1,2].forEach(function(ax){path(c,40,function(u){var a=u*Math.PI/2,q=[R*Math.cos(a),R*Math.sin(a)],p=ax===0?P(q[0],q[1],0):ax===1?P(q[0],0,q[1]):P(0,q[0],q[1]);return[p[0],p[1]]},RC[s],3)})}
    var all=M3[0].concat(M3[1],M3[2]).map(function(m,k){return {m:m,k:k,p:P(m[0],m[1],m[2])}}).sort(function(a,b){return b.p[2]-a.p[2]});
    all.forEach(function(o){var m=o.m,s=m[3]<2?0:m[3]<4?1:2;if(S.d==null){dot(c,o.p[0],o.p[1],3,'rgba(130,150,175,.45)');return}
      var p=Math.max(0,Math.min(1,(t-S.d-o.k*.04)/.6));if(p<=0){dot(c,o.p[0],o.p[1],3,'rgba(130,150,175,.45)');return}
      var z=46*(1-p);if(z>14)c.drawImage(cube(m[0],m[1],m[2]),o.p[0]-z/2,o.p[1]-z/2,z,z);else dot(c,o.p[0],o.p[1],8,S.r!=null&&s<shown?RC[s]:WH)});
    [[6.9,0,0,'가로'],[0,6.85,0,'높이'],[0,0,6.9,'뒤(세로)']].forEach(function(a){var p=P(a[0],a[1],a[2]),w=a[3].length>2?124:70;box(c,p[0]-w/2,p[1]-22,w,36,'#0b1119',8);tx(c,a[3],p[0],p[1]+6,26,LG)});
    pnl(c,740,70,350,620);
    c.drawImage(cube(3,2,1),855,92,120,120);tx(c,'이 카드는',915,250,28,WH);tx(c,'오른쪽 3 · 위 2 · 뒤 1',915,288,28,YE);
    if(S.d!=null&&t-S.d>4){var e=P(3,2,1);ringC(c,e[0],e[1],17,YE,4)}
    if(S.r==null){tx(c,S.d==null?'「점으로 바꾸기」를':'「칸 보기」를',915,450,28,GR);tx(c,'눌러요',915,488,28,GR)}
    else{tx(c,'껍질 속의 점',915,355,28,LG);[1,16,58].forEach(function(v,i){if(i>=shown)return;var y=398+i*88;dot(c,810,y+22,14,RC[i]);tx(c,BN[i],840,y+32,28,WH,'left');tx(c,v+'개',1066,y+34,36,RC[i],'right')})}
    tx(c,'손가락으로 끌면 돌아가요',370,60,28,GR);
    note(c,'점 하나 = 카드 한 장')},
  done:function(S){return S.r!=null}});

/* 1-11 · 2차원 기체 */
var G={x:40,y:70,w:1040,h:340};
function gasInit(){var P=[],i;for(i=0;i<48;i++){var heavy=i%2,col=i%12,row=Math.floor(i/12),v=heavy?0:330,a=Math.random()*TAU;
    P.push({m:heavy?4:1,r:heavy?16:10,x:G.x+50+col*(G.w-100)/11,y:G.y+50+row*(G.h-100)/3,vx:v*Math.cos(a),vy:v*Math.sin(a)})}return P}
function gasStep(P,dt){var i,j,p,q;for(i=0;i<P.length;i++){p=P[i];p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(p.x<G.x+p.r){p.x=G.x+p.r;p.vx=Math.abs(p.vx)}if(p.x>G.x+G.w-p.r){p.x=G.x+G.w-p.r;p.vx=-Math.abs(p.vx)}
    if(p.y<G.y+p.r){p.y=G.y+p.r;p.vy=Math.abs(p.vy)}if(p.y>G.y+G.h-p.r){p.y=G.y+G.h-p.r;p.vy=-Math.abs(p.vy)}}
  for(i=0;i<P.length;i++)for(j=i+1;j<P.length;j++){p=P[i];q=P[j];var dx=q.x-p.x,dy=q.y-p.y,R=p.r+q.r,d2=dx*dx+dy*dy;if(d2>=R*R||!d2)continue;
    var d=Math.sqrt(d2),nx=dx/d,ny=dy/d,rv=(q.vx-p.vx)*nx+(q.vy-p.vy)*ny;if(rv>=0)continue;var J=2*rv/(1/p.m+1/q.m);p.vx+=J*nx/p.m;p.vy+=J*ny/p.m;q.vx-=J*nx/q.m;q.vy-=J*ny/q.m}}
function gasKE(P){var e=[0,0];P.forEach(function(p){e[p.m>1?1:0]+=.5*p.m*(p.vx*p.vx+p.vy*p.vy)/24});return e}
lab('sc-qk11',{init:function(){return {P:gasInit(),run:0,T:0,hist:[],A:null,acc:0}},
  act:function(a,S){S.P=gasInit();S.run=1;S.T=0;S.hist=[];S.acc=0;S.A=gasKE(S.P)},
  draw:function(c,S,t,dt){
    if(S.run&&dt){S.T+=dt;for(var i=0;i<6;i++)gasStep(S.P,dt*1.5/6);var e=gasKE(S.P),w=Math.min(1,dt/1.6);S.A[0]+=(e[0]-S.A[0])*w;S.A[1]+=(e[1]-S.A[1])*w;S.acc+=dt;if(S.acc>.1){S.acc=0;S.hist.push(S.A.slice());if(S.hist.length>140)S.hist.shift()}}
    tx(c,'파랑 = 가벼운 입자 · 주황 = 무거운 입자 (교육용 모형)',560,46,28,LG);
    pnl(c,G.x,G.y,G.w,G.h,'#05070a');S.P.forEach(function(p){dot(c,p.x,p.y,p.r,p.m>1?OR:BL)});
    pnl(c,40,428,1040,220);tx(c,'평균 운동 에너지',64,466,28,WH,'left');
    if(S.run){var M=54450;
      [[0,BL],[1,OR]].forEach(function(k){c.strokeStyle=k[1];c.lineWidth=6;c.beginPath();S.hist.forEach(function(h,i){var x=64+i*6,y=636-Math.min(1,h[k[0]]/M)*140;i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke()});
      tx(c,'가벼움',1060,466,26,BL,'right');tx(c,'무거움',960,466,26,OR,'right')}
    else tx(c,'처음에는 가벼운 입자만 빠르게 · 「시작」을 눌러요',560,560,28,GR);
    plan(c,660,P1,null)},
  done:function(S){return S.run&&S.T>9}});

/* 1-12 · 용수철 공: 당긴 만큼 에너지 */
var SP={x0:520,y:230,max:230};
lab('sc-qk12',{init:function(){return {A:0,held:0,rel:0,rec:[],more:0,pend:false}},
  act:function(a,S,t){var last=S.rec.length?S.rec[S.rec.length-1]:.5;S.A=Math.min(1,last+(S.rec.length?.04:0));S.rec.push(S.A);if(S.rec.length>7)S.rec.shift();S.rel=t;S.held=0;S.more++},
  grab:function(S,x,y){return y<380&&x>150&&(S.held=1)},
  drag:function(S,x,y){S.A=Math.max(0,Math.min(1,(x-SP.x0)/SP.max));S.pend=true},
  drop:function(S){S.held=0;S.rel=-1;if(S.pend&&S.A>.08){S.rec.push(S.A);if(S.rec.length>7)S.rec.shift()}S.pend=false},
  draw:function(c,S,t){
    if(S.rel<0)S.rel=t;var x=SP.x0+SP.max*(S.held?S.A:S.A*Math.cos((t-S.rel)*2.4)),i;
    box(c,60,170,24,120,GR,4);c.strokeStyle=LG;c.lineWidth=6;c.beginPath();c.moveTo(84,SP.y);for(i=1;i<=12;i++)c.lineTo(84+(x-46-84)*i/13,SP.y+(i%2?-32:32));c.lineTo(x-46,SP.y);c.stroke();
    dot(c,x,SP.y,46,OR);ln(c,60,SP.y+54,1060,SP.y+54,'#48484a',4);ln(c,SP.x0,SP.y+54,SP.x0,SP.y+72,GR,3);tx(c,'가운데',SP.x0,SP.y+98,24,GR);
    if(!S.rec.length&&!S.held){arr(c,x+70,SP.y,x+210,SP.y,YE,7);tx(c,'공을 끌어 당겼다 놓아요',560,70,32,YE)}
    else tx(c,'많이 당길수록 에너지가 커요',560,70,30,WH);
    pnl(c,40,350,1040,330);tx(c,'공이 가진 에너지',64,388,26,LG,'left');
    S.rec.forEach(function(a,k){var h=Math.max(4,a*a*250),bx=100+k*88;box(c,bx,662-h,58,h,k===S.rec.length-1?YE:OR,4)});
    if(S.rec.length>1){var p=S.rec[S.rec.length-2],yy=662-Math.max(4,p*p*250);c.setLineDash([8,7]);ln(c,90,yy,100+(S.rec.length-1)*88+70,yy,WH,3);c.setLineDash([])}
    if(S.more&&S.rec.length>1){box(c,720,400,340,230,'#12253a',14);ringR(c,720,400,340,230,YE);tx(c,'생각 3',890,450,34,YE);tx(c,'에너지는',890,505,32,WH);tx(c,'얼마든지 잘게',890,550,32,WH);tx(c,'주고받는다',890,595,32,WH)}
    note(c,'마찰이 없는 모형')},
  done:function(S){return S.more>0&&S.rec.length>1}});

/* 1-13 · 섞으면 평균은? */
function mixStep(E){var i=Math.floor(Math.random()*6),j=(i+1+Math.floor(Math.random()*5))%6,s=E[i]+E[j],r=Math.random();E[i]=s*r;E[j]=s*(1-r)}
lab('sc-qk13',{init:function(){return {run:0,T:0,E:[2,1.8,1.4,.5,.2,.1],show:[2,1.8,1.4,.5,.2,.1],sum:[0,0,0,0,0,0],n:0,acc:0}},
  act:function(a,S){var z=this.init();for(var k in z)S[k]=z[k];S.run=1},
  draw:function(c,S,t,dt){
    var i,k;if(S.run&&dt){S.T+=dt;for(k=0;k<Math.ceil(dt*600);k++){mixStep(S.E);for(i=0;i<6;i++)S.sum[i]+=S.E[i];S.n++}S.acc+=dt;if(!S.tgt||S.acc>.6){S.acc=0;S.tgt=S.E.slice()}if(!S.mid){S.mid=S.show.slice();S.amp=S.show.slice()}var ease=1-Math.exp(-dt*3.5);for(i=0;i<6;i++){S.mid[i]+=(S.tgt[i]-S.mid[i])*ease;S.show[i]+=(S.mid[i]-S.show[i])*ease;S.amp[i]+=(S.show[i]-S.amp[i])*(1-Math.exp(-dt*2))}}
    tx(c,'진동 방식 6개 (왼쪽은 느리게, 오른쪽은 빠르게) · 교육용 모형',560,46,28,LG);
    for(i=0;i<6;i++){var x=115+i*178,amp=S.run?Math.min(70,42*Math.sqrt((S.amp||S.show)[i])):45,y=225+amp*Math.sin(t*(1.6+i*.6));
      box(c,x-40,62,80,14,GR,4);c.strokeStyle=LG;c.lineWidth=4;c.beginPath();c.moveTo(x,76);for(k=1;k<=8;k++)c.lineTo(x+(k%2?-18:18),76+(y-28-76)*k/9);c.lineTo(x,y-28);c.stroke();dot(c,x,y,30,OR)}
    pnl(c,40,340,1040,305);tx(c,'에너지: 막대 = 지금 · 흰 선 = 평균',64,376,26,LG,'left');
    tx(c,'느림',115,636,24,GR);tx(c,'빠름',1005,636,24,GR);
    if(S.run){for(i=0;i<6;i++){var x2=115+i*178,h=Math.min(225,S.show[i]*75);box(c,x2-34,610-h,68,h,'#bf5af2',4);var av=S.sum[i]/(S.n||1);ln(c,x2-58,610-Math.min(225,av*75),x2+58,610-Math.min(225,av*75),WH,7)}}
    else tx(c,'「섞기」를 눌러요',560,510,30,GR);
    plan(c,660,P1,S.T>8?P2:null)},
  done:function(S){return S.run&&S.T>8}});

/* 1-14 · 낮은 진동수만 확대: 위 그래프 왼쪽 끝 1/10 (모두 적외선) */
function zoomLow(c){
  var x0=90,y0=640,w=960,h=440,top=rj(1,5000)*1.06;
  function cv(f,col,lw){path(c,120,function(p){return[x0+p*w,y0-f(p)/top*h]},col,lw)}
  c.fillStyle='rgba(48,209,88,.14)';c.fillRect(x0,y0-h,w*.22,h);
  arr(c,x0,y0,x0+w+24,y0,GR,4);arr(c,x0,y0,x0,y0-h-18,GR,4);
  tx(c,'낮은 진동수만 크게 (전체 그래프의 왼쪽 끝 1/10)',x0-6,y0-h-30,26,LG,'left');
  cv(function(n){return rj(n,5000)},RD,7);cv(function(n){return planck(n,5000)},GN,7);
  tx(c,'계산한 것',x0+w-90,y0-h+40,30,RD,'right');tx(c,'잰 것',x0+w-10,y0-planck(1,5000)/top*h+56,30,GN,'right');
  tx(c,'여기서는 거의 겹쳐요',x0+16,y0-150,30,WH,'left');tx(c,'오른쪽으로 갈수록 벌어져요',x0+w*.62,y0-h*.78,28,YE);
  tx(c,'진동수 → (여기는 모두 적외선)',x0+w,y0+44,24,GR,'right');
  note(c,'「낮은 쪽 확대」를 다시 누르면 전체 그래프')}
/* 1-14 · 곱하기와 비교 */
var K4={x:90,y:640,w:960,h:470},T4=5000,YS=.92/PMAX;
lab('sc-qk14',{init:function(){return {mul:0,real:0,zoom:0}},
  act:function(a,S,t){if(a==='zoom'){S.zoom=!S.zoom;if(!S.mul)S.mul=t-2;if(!S.real)S.real=t-2;return}if(a==='real'&&!S.mul)S.mul=t-2;if(!S[a])S[a]=t||.01},
  draw:function(c,S,t){
    plan(c,8,P1,P2);
    if(S.zoom){zoomLow(c);return}
    axes(c,K4.x,K4.y,K4.w,K4.h,S.real?'빛의 양 (모양 비교: 낮은 진동수에서 눈금을 맞춤)':'한 칸의 빛 에너지');
    var i;if(!S.mul){for(i=0;i<12;i++){var h=6+Math.pow((i+.5)/12,2)*200;box(c,K4.x+14+i*42,K4.y-h,28,h,'rgba(255,159,10,.75)',3)}for(i=0;i<12;i++)box(c,K4.x+590+i*30,K4.y-90,22,90,'rgba(100,210,255,.75)',3);
      tx(c,'① 늘어나는 방식 수',K4.x+250,K4.y-240,28,OR);tx(c,'② 똑같은 평균 에너지',K4.x+770,K4.y-130,28,BL);tx(c,'×',K4.x+545,K4.y-70,50,WH)}
    else{var p=Math.min(1,(t-S.mul)/1.8);
      if(S.real){var q=Math.min(1,(t-S.real)/1.8);if(q>=1){c.fillStyle='rgba(255,214,10,.16)';c.fillRect(K4.x+K4.w*.18,K4.y-K4.h,K4.w*.82,K4.h)}curve(c,K4.x,K4.y,K4.w,K4.h,function(n){return planck(n,T4)*YS},GN,6,q);tx(c,'잰 것',K4.x+K4.w-10,K4.y-110,30,GN,'right');if(q>=1)tx(c,'노란 곳 = 크게 어긋나는 곳',K4.x+K4.w-10,K4.y-60,26,YE,'right')}
      curve(c,K4.x,K4.y,K4.w,K4.h,function(n){return rj(n,T4)*YS},RD,6,p);tx(c,'계산한 것 (① × ②)',K4.x+K4.w-10,K4.y-K4.h+60,30,RD,'right');if(S.real&&t-S.real>1.8){arr(c,K4.x+190,K4.y-20,K4.x+40,K4.y-14,WH,4);box(c,K4.x+196,K4.y-44,230,36,'#0b1119',8);tx(c,'낮은 쪽은 겹쳐요',K4.x+205,K4.y-17,26,WH,'left')}}
    note(c,'두 곡선은 서로 비례하는 양 · 컴퓨터 모의 곡선')},
  done:function(S){return S.mul&&S.real}});

/* 1-15 · 모두 더하기 */
lab('sc-qk15',{init:function(){return {add:0}},
  act:function(a,S,t){S.add=t||.01},
  draw:function(c,S,t){
    var T=S.add?t-S.add:0,nu=T*3.2;S.shown=T;var x0=60,full=980,unit=0,i;for(i=.05;i<=20;i+=.05)unit+=planck(i,5000)*.05;
    var real=0,old=0;for(i=.05;i<=nu&&i<=60;i+=.05){real+=planck(i,5000)*.05;old+=rj(i,5000)*.05}
    var wr=420*real/unit,wo=420*old/unit;
    tx(c,'낮은 진동수 칸부터 하나씩 더해 가요',560,66,30,LG);
    pnl(c,30,110,1060,250);tx(c,'계산한 것을 모두 더하면',60,162,34,RD,'left');
    pnl(c,30,400,1060,250);tx(c,'실제 가마 (잰 것)',60,452,34,GN,'left');
    if(!S.add){tx(c,'「더하기」를 눌러요',560,260,30,GR);tx(c,'「더하기」를 눌러요',560,550,30,GR)}
    else{box(c,x0,210,Math.min(full+60,wo),70,RD,6);box(c,x0,500,wr,70,GN,6);
      if(wo>full){for(i=0;i<3;i++)arr(c,1000+i*30,245,1030+i*30,245,WH,6);tx(c,'화면을 넘어서도 계속 커져요 · 끝이 없어요',560,330,30,YE)}
      if(nu>14){tx(c,'어느 곳부터 더 늘지 않아요 · 끝이 있어요',560,620,30,YE);tx(c,'계산 ≠ 실제 가마 → 「자외선 파탄」',560,690,36,WH);tx(c,'자외선 쪽(높은 진동수)으로 갈수록 끝없이 커진다는 뜻이에요',560,728,28,YE)}}
    note(c,'막대 길이 = 지금까지 더한 빛의 양 (모양 비교)')},
  done:function(S){return S.add&&S.shown>5.5}});

/* 1-16 · 생각 카드 3장 */
lab('sc-qk16',{init:function(){return {p1:0,p2:0,p3:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    var R=[['p1','생각 1','상자 속 빛은 정해진 방식으로 진동한다',['여러 파동 실험과','잘 맞아요'],GN],
           ['p2','생각 2','방식마다 평균 에너지가 같다',['높은 쪽이 내려오려면','여기가 달라져야 해요'],OR],
           ['p3','생각 3','에너지는 얼마든지 잘게 주고받는다',['2의 바탕이에요','여기부터 의심!'],YE]];
    R.forEach(function(r,i){var y=20+i*245,on=S[r[0]];pnl(c,30,y,1060,225,on?'#12253a':'#0f1824');if(on)ringR(c,30,y,1060,225,r[4]);
      tx(c,r[1],60,y+52,34,r[4],'left');tx(c,r[2],190,y+52,30,WH,'left');
      var by=y+145,k;
      if(i===0){c.drawImage(tile(2,1),70,y+85,110,110);str(c,230,520,by,function(p){return 44*Math.sin(2*Math.PI*p)*Math.cos(t*3)},BL,5);peg(c,230,by);peg(c,520,by)}
      else if(i===1){for(k=0;k<6;k++){var h=55+35*Math.sin(t*(2+k*.7)+k*2);box(c,90+k*70,y+200-h,40,h,'#bf5af2',3)}ln(c,70,y+145,520,y+145,WH,5);tx(c,'평균',530,y+154,24,WH,'left')}
      else{var x=330+120*Math.cos(t*3);box(c,80,by-35,16,70,GR,4);c.strokeStyle=LG;c.lineWidth=4;c.beginPath();c.moveTo(96,by);for(k=1;k<=10;k++)c.lineTo(96+(x-30-96)*k/11,by+(k%2?-20:20));c.lineTo(x-30,by);c.stroke();dot(c,x,by,30,OR)}
      if(on){tx(c,r[3][0],840,y+125,30,WH);tx(c,r[3][1],840,y+172,30,r[4])}else tx(c,'「'+r[1]+'」을 눌러요',840,y+150,28,GR)});
    if(S.p2&&S.p3){arr(c,620,20+2*245+10,620,20+245+215,YE,9);box(c,640,20+2*245-30,86,40,'#0b1119',8);tx(c,'바탕',683,20+2*245-2,26,YE)}
    note(c,'생각의 흐름을 정리한 것 (실제 역사의 순서가 아니에요)')},
  done:function(S){return S.p1&&S.p2&&S.p3}});

/* 내 말로 */
lab('sc-qm1',{init:function(){return {a:0,b:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    tx(c,'「고전 물리학의 계산은 왜',560,130,44,WH);tx(c,'높은 진동수에서 끝없이 커졌을까?」',560,190,44,WH);
    pnl(c,60,260,1000,220,S.a?'#12253a':'#0f1824');tx(c,'도움말',90,308,28,BL,'left');
    if(S.a){tx(c,'방식의 수는 ______ 는데,',560,376,38,WH);tx(c,'방식 하나의 에너지는 ______ 때문이다.',560,436,38,WH)}
    else tx(c,'먼저 도움말 없이 말해 봐요',560,400,32,GR);
    pnl(c,60,500,1000,220,S.b?'#12253a':'#0f1824');tx(c,'예시',90,548,28,YE,'left');
    if(S.b){tx(c,'방식의 수는 높은 칸일수록 많아지는데,',560,616,36,YE);tx(c,'방식 하나의 평균 에너지는 모두 같기 때문이다.',560,676,36,YE)}
    else tx(c,'내 말로 말한 뒤에 열어요',560,640,30,GR)},
  done:function(S){return S.b}});

/* 확인 문제 그림 (답을 미리 보여 주지 않음) */
function qpic(id,f){var sc=document.getElementById(id);if(!sc)return;var c=hi(sc.querySelector('canvas.qpic'),640,560);
  function d(){c.clearRect(0,0,640,560);box(c,0,0,640,560,'#0b1119',16);f(c);tx(c,'모형 그림',320,540,22,GR)}d();reg(id,{enter:d})}
qpic('sc-qq1',function(c){str(c,70,570,280,function(p){return p<.3?110*p/.3:110*(1-p)/.7},WH,6);peg(c,70,280);peg(c,570,280);tx(c,'당긴 줄',320,100,30,LG);tx(c,'정상파는 어떤 모양?',320,430,30,YE)});
qpic('sc-qq2',function(c){c.drawImage(cube(3,2,1),250,40,140,140);[0,1,2].forEach(function(i){box(c,50+i*190,230,160,220,'#12253a',10);tx(c,'?',130+i*190,365,60,GR);tx(c,BN[i],130+i*190,495,26,LG)})});
qpic('sc-qq3',function(c){tx(c,'진동 방식의 에너지',320,70,30,LG);[120,330,210,280,90,240].forEach(function(h,i){box(c,70+i*88,450-h,52,h,'#bf5af2',4)});ln(c,40,450,600,450,GR,3)});

/* 표지: 천천히 달아오르는 가마 (곡선·수치·답은 그리지 않음) */
function cover(c,t){
  var g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#0a0f1a');g.addColorStop(1,'#050608');c.fillStyle=g;c.fillRect(0,0,1920,1080);
  var u=(t%12)/12,k=u<.8?u/.8:1-(u-.8)/.2,st=[[90,14,10],[190,40,16],[255,120,24],[255,210,130]],s=k*3,i=Math.min(2,Math.floor(s)),f=s-i,
      col=st[i].map(function(v,j){return Math.round(v+(st[i+1][j]-v)*f)}).join(','),x=1430,y=400;
  var gl=c.createRadialGradient(x,y+60,30,x,y+60,560);gl.addColorStop(0,'rgba('+col+','+(.12+.3*k)+')');gl.addColorStop(1,'rgba('+col+',0)');c.fillStyle=gl;c.fillRect(850,0,1070,760);
  c.fillStyle='#2b2624';c.beginPath();c.moveTo(x-300,720);c.lineTo(x-300,y);c.quadraticCurveTo(x-300,110,x,110);c.quadraticCurveTo(x+300,110,x+300,y);c.lineTo(x+300,720);c.closePath();c.fill();
  c.strokeStyle='#4a403a';c.lineWidth=4;for(var r=0;r<9;r++){var yy=230+r*55;c.beginPath();c.moveTo(x-290,yy);c.lineTo(x+290,yy);c.stroke();for(var q=0;q<6;q++){var xx=x-250+q*100+(r%2)*50;if(Math.abs(xx-x)<285){c.beginPath();c.moveTo(xx,yy);c.lineTo(xx,yy+55);c.stroke()}}}
  dot(c,x,y+80,122,'#14100e');var h=c.createRadialGradient(x,y+80,6,x,y+80,104);h.addColorStop(0,'rgb('+col+')');h.addColorStop(.75,'rgb('+col+')');h.addColorStop(1,'rgba('+col+',.25)');c.fillStyle=h;c.beginPath();c.arc(x,y+80,104,0,TAU);c.fill();
  box(c,x-340,720,680,16,'#1c1a19',4);
}
/* 정리 카드 */
var END=[
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var k=(Math.sin(t)+1)/2,col='rgb(255,'+Math.round(90+120*k)+',40)';
   c.fillStyle='#2b2624';c.beginPath();c.moveTo(20,280);c.lineTo(20,150);c.quadraticCurveTo(20,60,100,60);c.quadraticCurveTo(180,60,180,150);c.lineTo(180,280);c.fill();dot(c,100,160,36,col);
   ln(c,210,260,455,260,GR,3);ln(c,210,260,210,40,GR,3);curve(c,210,260,240,210,function(n){return planck(n,3500+1500*k)/PMAX*.92},col,5)},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);[[1,1],[2,1],[2,2]].forEach(function(m,i){c.drawImage(tile(m[0],m[1]),40+i*58,40+i*14,50,50)});c.drawImage(tile(3,2),40,110,50,50);c.drawImage(tile(3,3),98,124,50,50);c.drawImage(tile(4,2),156,138,50,50);
   tx(c,'×',250,150,56,WH);for(var i=0;i<5;i++){var v=.5+.3*Math.sin(t*(2+i*.5)+i*2);box(c,292+i*32,240-v*180,22,v*180,'#bf5af2',3)}ln(c,286,150,452,150,WH,4);tx(c,'방식의 수',120,280,24,OR);tx(c,'평균 에너지',370,280,24,BL)},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var p=Math.min(1,(t%5)/3);ln(c,40,260,440,260,GR,3);ln(c,40,260,40,20,GR,3);
   curve(c,40,260,400,230,function(n){return planck(n,5000)/PMAX*.8},GN,5);curve(c,40,260,400,230,function(n){return rj(n,5000)/PMAX*.8},RD,5,p);tx(c,'계산',190,50,26,RD);tx(c,'잰 것',320,240,26,GN)}];
(function(){
  function anim(id,fn){var rf=0,t0=0;function lp(ts){if(!t0)t0=ts;fn((ts-t0)/1000);rf=requestAnimationFrame(lp)}
    reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
  var cc=hi(document.getElementById('coverCv'),1920,1080);anim('sc-cover',function(t){cover(cc,t)});
  var ec=$$('#sc-end canvas.endc'),cs=ec.map(function(e){return hi(e,472,300)});
  anim('sc-end',function(t){cs.forEach(function(c,i){END[i](c,472,300,t)})});
})();
