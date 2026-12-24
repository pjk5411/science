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

/* 1-2 · 가마 세 개 */
function kiln(c,x,y,kind,T,peek,t){
  var cols={'철':['#4a5058','#6a727c'],'도자기':['#8a5a44','#a87258'],'구리':['#8a5230','#c07a46']}[kind];
  c.fillStyle=cols[0];c.beginPath();c.moveTo(x-140,y+210);c.lineTo(x-140,y+20);c.quadraticCurveTo(x-140,y-150,x,y-150);c.quadraticCurveTo(x+140,y-150,x+140,y+20);c.lineTo(x+140,y+210);c.closePath();c.fill();
  c.strokeStyle=cols[1];c.lineWidth=8;c.stroke();
  if(kind==='도자기'){for(var i=0;i<5;i++)ln(c,x-134,y-20+i*46,x+134,y-20+i*46,cols[1],2)}
  else{for(var j=0;j<6;j++){dot(c,x-118,y+10+j*34,5,cols[1]);dot(c,x+118,y+10+j*34,5,cols[1])}}
  var glow=T?(T===1?'#c4361a':'#ffc45a'):null;
  if(T){c.fillStyle=T===1?'rgba(255,69,30,.55)':'rgba(255,170,60,.75)';for(var k=0;k<5;k++){var fx=x-90+k*45,f=1+.18*Math.sin(t*7+k*2);c.beginPath();c.moveTo(fx-20,y+268);c.quadraticCurveTo(fx-4,y+262-(T===1?34:58)*f,fx,y+262-(T===1?44:74)*f);c.quadraticCurveTo(fx+4,y+262-(T===1?34:58)*f,fx+20,y+268);c.fill()}}
  box(c,x-150,y+268,300,14,'#2c2c2e',4);
  if(peek&&T){var g=c.createRadialGradient(x,y+30,4,x,y+30,80);g.addColorStop(0,glow);g.addColorStop(.5,glow);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(x,y+30,80,0,TAU);c.fill();dot(c,x,y+30,30,glow)}
  else dot(c,x,y+30,30,'#06080b');
  ringC(c,x,y+30,32,'#1c1c1e',6);tx(c,kind+' 가마',x,y+330,32,WH)}
lab('sc-qk2',{init:function(){return {T:0,peek:0,seen:{}}},
  act:function(a,S){if(a==='low')S.T=1;if(a==='high')S.T=2;if(a==='peek')S.peek=1;if(S.peek&&S.T)S.seen[S.T]=1},
  draw:function(c,S,t){
    tx(c,S.T?(S.T===1?'세 가마를 똑같이 낮은 온도로':'세 가마를 똑같이 높은 온도로'):'「낮은 온도」를 눌러 불을 때요',560,80,34,S.T?YE:GR);
    ['철','도자기','구리'].forEach(function(k,i){kiln(c,200+i*360,300,k,S.T,S.peek,t)});
    if(S.peek&&S.T)tx(c,'구멍 속 불빛의 색이 셋 다 같아요',560,700,32,WH);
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
    var any=0,k=0;['m1','m2','m3'].forEach(function(m){if(!S.got[m])return;any=1;var p=Math.min(1,(t-S.at[m])/1.6),T=T3[m];
      curve(c,K3.x,K3.y,K3.w,K3.h,function(nu){return planck(nu,T)/PMAX*.92},C3[m],6,p);
      box(c,790,170+k*46,36,8,C3[m],4);tx(c,N3[m],842,183+k*46,28,C3[m],'left');k++});
    if(S.pts.length){box(c,790,170+k*46,36,4,WH,2);tx(c,'내가 그린 선',842,181+k*46,26,WH,'left')}
    if(!any&&!S.pts.length)tx(c,'여기에 손가락으로 예상 곡선을 그려요',570,330,34,YE);
    note(c,'실제 측정을 이상화한 그림 · 컴퓨터 모의실험')},
  done:function(S){return S.got.m1&&S.got.m2&&S.got.m3}});

/* 1-4 · 칸 하나 / 누적 / 계산 틀 */
lab('sc-qk4',{init:function(){return {one:0,cum:0,frame:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    var x0=90,y0=390,w=960,h=270,i;
    if(S.cum){c.fillStyle='rgba(100,210,255,.3)';c.fillRect(x0,y0-h,w*.55,h)}
    if(S.one){c.fillStyle='rgba(255,159,10,.85)';c.fillRect(x0+w*.55-28,y0-h,28,h)}
    for(i=1;i<=20;i++)ln(c,x0+w*i/20,y0,x0+w*i/20,y0-10,GR,2);
    arr(c,x0,y0,x0+w+24,y0,GR,4);arr(c,x0,y0,x0,y0-h-18,GR,4);tx(c,'진동수 →',x0+w,y0+36,24,GR,'right');
    if(S.one)tx(c,'칸 하나',x0+w*.55+16,y0-h+30,28,OR,'left');
    if(S.cum)tx(c,'0부터 거기까지 모두',x0+w*.27,y0-h/2,28,BL);
    if(!S.one&&!S.cum)tx(c,'진동수를 같은 폭의 칸으로 나눠요',570,240,30,GR);
    var B=[[40,'칸 하나에 든','진동 방식의 수',OR],[420,'방식 하나의','평균 에너지',BL],[800,'그 칸의','빛의 양',YE]];
    B.forEach(function(b){pnl(c,b[0],480,280,220,S.frame?'#12253a':'#0f1824');
      if(S.frame){ringR(c,b[0],480,280,220,b[3]);tx(c,b[1],b[0]+140,532,28,WH);tx(c,b[2],b[0]+140,572,28,WH);tx(c,'?',b[0]+140,668,76,b[3])}
      else tx(c,'?',b[0]+140,610,60,GR)});
    if(S.frame){tx(c,'×',370,606,60,WH);tx(c,'=',750,606,60,WH)}
    note(c,'칸의 폭은 보기 좋게 크게 그렸어요')},
  done:function(S){return S.one&&S.cum&&S.frame}});

/* 1-5 · 정상파: 당겼다 놓는 줄 */
var SX0=90,SX1=1030,SY=210,PA=110;
function bn(n,a,h){return 2*h/(n*n*Math.PI*Math.PI*a*(1-a))*Math.sin(n*Math.PI*a)}
function str(c,x0,x1,y,f,col,w){path(c,160,function(p){return[x0+p*(x1-x0),y-f(p)]},col,w)}
function peg(c,x,y){box(c,x-9,y-34,18,68,GR,4)}
lab('sc-qk5',{init:function(){return {a:.3,h:80,held:0,rel:0,got:{}}},
  act:function(a,S){S.got[a]=1},
  grab:function(S,x,y){return x>SX0&&x<SX1&&Math.abs(y-SY)<150&&(S.held=1)},
  drag:function(S,x,y){S.a=Math.max(.08,Math.min(.92,(x-SX0)/(SX1-SX0)));S.h=Math.max(-PA,Math.min(PA,SY-y));S.rel=0},
  drop:function(S){S.held=0;S.rel=-1},
  draw:function(c,S,t){
    if(S.rel<0)S.rel=t;var tau=S.held?0:(t-S.rel)*2.2,i;
    function mode(n,p){return bn(n,S.a,S.h)*Math.sin(n*Math.PI*p)*Math.cos(n*tau)}
    var tri=function(p){return p<S.a?S.h*p/S.a:S.h*(1-p)/(1-S.a)};
    tx(c,'줄의 한 점을 끌었다가 놓아요',560,58,30,YE);
    str(c,SX0,SX1,SY,S.held?tri:function(p){var v=0;for(var n=1;n<=40;n++)v+=mode(n,p);return v},WH,6);
    if(S.got.sum)str(c,SX0,SX1,SY,function(p){return mode(1,p)+mode(2,p)+mode(3,p)+mode(4,p)},YE,4);
    if(S.got.sum)tx(c,'노란 선 = 1~4번을 더한 것',1030,316,24,YE,'right');
    peg(c,SX0,SY);peg(c,SX1,SY);
    [1,2,3,4].forEach(function(n,k){var x=40+(k%2)*530,y=350+Math.floor(k/2)*195,on=n===4?S.got.sum:S.got['m'+n];pnl(c,x,y,510,180,on?'#12253a':'#0f1824');
      tx(c,n+'번',x+22,y+38,28,on?BL:GR,'left');
      if(on){str(c,x+40,x+470,y+100,function(p){return 52*Math.sin(n*Math.PI*p)*Math.cos(n*t*2.2)},BL,5);peg(c,x+40,y+100);peg(c,x+470,y+100);tx(c,'마디 '+(n+1)+'곳 · 진동수 '+n+'배',x+488,y+170,22,GR,'right')}
      else tx(c,n===4?'「합쳐 보기」를 누르면 나와요':'「'+n+'번 모양」을 눌러요',x+255,y+100,26,GR)});
    note(c,'작게 흔들리는 이상적인 줄 · 빠르기는 느리게 그렸어요')},
  done:function(S){return S.got.m1&&S.got.m2&&S.got.m3&&S.got.sum}});

/* 1-6 · 막대를 끌어 모드 섞기 */
var K6T=[1,2,3,4].map(function(n){return bn(n,.35,1)});
var K6={x:[170,430,690,950],y:640,s:210,tol:[.08,.05,.04,.035]};
function k6ok(S){return S.b.every(function(v,i){return Math.abs(v-K6T[i])<=K6.tol[i]})}
lab('sc-qk6',{init:function(){return {b:[0,0,0,0],go:0,sel:-1}},
  act:function(a,S){if(a==='fill')S.b=K6T.slice();if(a==='go')S.go=1},
  grab:function(S,x,y){for(var i=0;i<4;i++)if(Math.abs(x-K6.x[i])<90&&y>400){S.sel=i;return true}return false},
  drag:function(S,x,y){if(S.sel<0)return;S.b[S.sel]=Math.max(-.4,Math.min(1,(K6.y-y)/K6.s));},
  draw:function(c,S,t){
    var ok=k6ok(S),y=250,A=150;
    tx(c,ok?'점선 모양과 거의 겹쳐요!':'아래 막대를 끌어 점선 모양에 맞춰요',560,52,30,ok?GN:YE);
    path(c,100,function(p){return[SX0+p*(SX1-SX0),y-A*(p<.35?p/.35:(1-p)/.65)]},GR,4,[12,10]);
    str(c,SX0,SX1,y,function(p){var v=0;for(var n=1;n<=4;n++)v+=S.b[n-1]*Math.sin(n*Math.PI*p)*(S.go?Math.cos(n*t*2.2):1);return A*v},ok?GN:WH,6);
    peg(c,SX0,y);peg(c,SX1,y);
    ln(c,60,K6.y,1060,K6.y,'#48484a',3);
    K6.x.forEach(function(x,i){ln(c,x,K6.y-K6.s,x,K6.y+.4*K6.s,'#2c3a4d',10);
      var v=S.b[i];box(c,x-22,Math.min(K6.y,K6.y-v*K6.s),44,Math.abs(v)*K6.s,BL,4);
      box(c,x-52,K6.y-v*K6.s-13,104,26,WH,13);tx(c,(i+1)+'번 모드',x,752,24,LG)});
    note(c,'')},
  done:function(S){return S.go&&k6ok(S)}});

/* 1-7 · 상자 단면 */
var B7={x:270,y:108,s:576};
lab('sc-qk7',{init:function(){return {par:0,perp:0,mode:null,at:0,got:{}}},
  act:function(a,S,t){if(a==='par'){S.par=1;S.at=t;S.mode=null}else if(a==='perp'){S.perp=1;S.mode=null}else{S.mode={m1:[1,1],m2:[2,1],m3:[2,2]}[a];S.got.m=1}},
  draw:function(c,S,t){
    var x=B7.x,y=B7.y,s=B7.s,i,j;
    box(c,x-30,y-30,s+60,s+60,'#8e8e93',10);box(c,x,y,s,s,'#05070a',0);
    if(S.mode){var n=40,d=s/n,o=Math.cos(t*3);for(i=0;i<n;i++)for(j=0;j<n;j++){var v=Math.sin(S.mode[0]*Math.PI*(i+.5)/n)*Math.sin(S.mode[1]*Math.PI*(j+.5)/n)*o;c.fillStyle=v>0?'rgba(255,159,10,'+Math.abs(v)+')':'rgba(100,210,255,'+Math.abs(v)+')';c.fillRect(x+i*d,y+j*d,d+1,d+1)}
      tx(c,'모드 ('+S.mode.join(',')+') · 벽에서는 언제나 0',560,54,32,YE);
      tx(c,'주황·파랑 = 전기장의 방향이 서로 반대',560,752,26,LG)}
    else{
      tx(c,'금속 상자를 위에서 본 단면',560,54,32,WH);
      if(S.par){var k=Math.max(0,1-(t-S.at)/1.8),L=130*k;
        [[x+14,y+300,0,1],[x+s-14,y+300,0,1],[x+300,y+14,1,0],[x+300,y+s-14,1,0]].forEach(function(p){
          if(L>6)arr(c,p[0]-p[2]*L/2,p[1]-p[3]*L/2,p[0]+p[2]*L/2,p[1]+p[3]*L/2,YE,7);else dot(c,p[0],p[1],7,YE);
          for(var q=-1;q<=1;q+=2){var m=q*(60+40*(1-k));var cx=p[0]+p[2]*m+(p[2]?0:(p[0]<560?-30:30)),cy=p[1]+p[3]*m+(p[3]?0:(p[1]<y+300?-30:30));dot(c,cx,cy,13,BL);tx(c,'−',cx,cy+8,24,'#000')}});
        tx(c,k>0?'벽 속 전하가 움직여요':'벽에 나란한 전기장 = 0',560,y+s/2+10,30,k>0?BL:YE)}
      if(S.perp){var L2=90+20*Math.sin(t*3);[[x,y+170,1,0],[x+s,y+430,-1,0],[x+170,y,0,1],[x+430,y+s,0,-1]].forEach(function(p){arr(c,p[0],p[1],p[0]+p[2]*L2,p[1]+p[3]*L2,OR,7)});
        tx(c,'벽에 수직인 전기장은 남을 수 있어요',560,y+s/2+64,28,OR)}
      if(!S.par&&!S.perp)tx(c,'화살표 단추를 눌러 봐요',560,y+s/2,30,GR);
      tx(c,'회색 = 금속 벽',560,752,26,LG)}
    note(c,'')},
  done:function(S){return S.par&&S.perp&&S.got.m}});

/* 1-8 · 2차원 격자 세기 */
function cnt2(r){var n=0;for(var m=1;m<=r;m++)for(var k=1;k<=r;k++)if(m*m+k*k<=r*r)n++;return n}
lab('sc-qk8',{init:function(){return {r:0,got:{},ord:[]}},
  act:function(a,S){S.r=+a.slice(1);if(!S.got[S.r]){S.got[S.r]=cnt2(S.r);S.ord.push(S.r)}},
  draw:function(c,S,t){
    var x0=70,y0=690,g=28;
    arr(c,x0,y0,x0+22*g+10,y0,GR,4);arr(c,x0,y0,x0,y0-22*g-10,GR,4);tx(c,'가로 번호 →',x0+22*g,y0+34,24,GR,'right');tx(c,'↑ 세로 번호',x0-10,y0-22*g-24,24,GR,'left');
    for(var m=1;m<=21;m++)for(var k=1;k<=21;k++){var on=S.r&&m*m+k*k<=S.r*S.r;dot(c,x0+m*g,y0-k*g,on?7:4,on?YE:'#48566a')}
    if(S.r){c.strokeStyle=BL;c.lineWidth=4;c.beginPath();c.arc(x0,y0,S.r*g,-Math.PI/2,0);c.stroke()}
    pnl(c,760,90,330,620);tx(c,'기록',925,140,32,WH);
    if(!S.ord.length){tx(c,'반지름 단추를',925,380,26,GR);tx(c,'눌러요',925,416,26,GR)}
    S.ord.slice().sort(function(a,b){return a-b}).forEach(function(r,i){tx(c,'반지름 '+r,925,206+i*110,28,LG);tx(c,S.got[r]+'개',925,252+i*110,40,YE)});
    if(S.got[5]&&S.got[10]&&S.got[20]){tx(c,'5 → 10 : 약 '+(S.got[10]/S.got[5]).toFixed(1)+'배',925,570,28,GN);tx(c,'10 → 20 : 약 '+(S.got[20]/S.got[10]).toFixed(1)+'배',925,614,28,GN)}
    note(c,'점 하나 = 모드 하나 (단순화한 격자 모형)')},
  done:function(S){return S.got[5]&&S.got[10]&&S.got[20]}});

/* 1-9 · 3차원 격자 (돌려 보기) */
function cnt3(r){var n=0;for(var a=1;a<=r;a++)for(var b=1;b<=r;b++){var q=r*r-a*a-b*b;if(q>=1)n+=Math.floor(Math.sqrt(q))}return n}
lab('sc-qk9',{init:function(){return {r:0,got:{},yaw:-.6,pit:.45,px:null}},
  act:function(a,S){S.r=+a.slice(1);if(!S.got[S.r])S.got[S.r]=cnt3(S.r)},
  grab:function(S,x,y){S.px=null;return x<740},
  drag:function(S,x,y){if(S.px!=null){S.yaw=Math.max(-1.1,Math.min(-.2,S.yaw+(x-S.px)*.008));S.pit=Math.max(.25,Math.min(.7,S.pit+(y-S.py)*.006))}S.px=x;S.py=y},
  draw:function(c,S,t){
    var ox=325,oy=560,U=350,cy=Math.cos(S.yaw),sy=Math.sin(S.yaw),cp=Math.cos(S.pit),sp=Math.sin(S.pit);
    function P(x,y,z){var X=x*cy-z*sy,Z=x*sy+z*cy;return[ox+X*U,oy-(y*cp-Z*sp)*U,y*sp+Z*cp]}
    var O=P(0,0,0);[[1.12,0,0,'가로'],[0,1.12,0,'높이'],[0,0,1.12,'세로']].forEach(function(a){var p=P(a[0],a[1],a[2]);arr(c,O[0],O[1],p[0],p[1],GR,4)});
    var n=10,R0=S.r/40*1.05,i,j,k;for(i=1;i<=n;i++)for(j=1;j<=n;j++)for(k=1;k<=n;k++){var x=i/n,y=j/n,z=k/n,on=S.r&&x*x+y*y+z*z<=R0*R0+1e-6,p=P(x*.98,y*.98,z*.98);dot(c,p[0],p[1],on?5.5:2.4,on?YE:'rgba(130,150,175,.35)')}
    if(S.r){var R1=R0*.98;[0,1,2].forEach(function(ax){path(c,40,function(u){var a=u*Math.PI/2,q=[R1*Math.cos(a),R1*Math.sin(a)],v=ax===0?[q[0],q[1],0]:ax===1?[q[0],0,q[1]]:[0,q[0],q[1]];var p=P(v[0],v[1],v[2]);return[p[0],p[1]]},BL,3)})}
    [[1.14,0,0,'가로'],[0,1.18,0,'높이'],[0,0,1.2,'세로']].forEach(function(a){var p=P(a[0],a[1],a[2]);box(c,p[0]-55,p[1]-22,110,34,'#0b1119',8);tx(c,a[3]+' 번호',p[0],p[1]+4,24,LG)});
    pnl(c,760,90,330,620);tx(c,'기록',925,140,32,WH);
    var rs=[10,20,40].filter(function(r){return S.got[r]});
    if(!rs.length){tx(c,'반지름 단추를',925,380,26,GR);tx(c,'눌러요',925,416,26,GR)}
    rs.forEach(function(r,i){tx(c,'반지름 '+r,925,206+i*110,28,LG);tx(c,S.got[r]+'개',925,252+i*110,40,YE)});
    if(rs.length===3){tx(c,'10 → 20 : 약 '+(S.got[20]/S.got[10]).toFixed(1)+'배',925,570,28,GN);tx(c,'20 → 40 : 약 '+(S.got[40]/S.got[20]).toFixed(1)+'배',925,614,28,GN);tx(c,'막(2차원) ∝ 진동수²',380,70,30,LG);tx(c,'상자(3차원) ∝ 진동수³',380,112,30,YE)}
    else tx(c,'손가락으로 끌면 돌아가요',380,70,28,GR);
    note(c,'점은 일부만 그린 격자 모형')},
  done:function(S){return S.got[10]&&S.got[20]&&S.got[40]}});

/* 1-10 · 같은 두께의 껍질 */
var SH={};function shell(r){return SH[r]||(SH[r]=cnt3(r+5)-cnt3(r))}
lab('sc-qk10',{init:function(){return {got:{},last:0}},
  act:function(a,S){S.last=+a.slice(1);S.got[S.last]=1},
  draw:function(c,S,t){
    var x0=50,y0=690,g=12;
    c.fillStyle='rgba(100,210,255,.2)';c.beginPath();c.moveTo(x0,y0);c.arc(x0,y0,46*g,-Math.PI/2,0);c.fill();
    [10,20,40].forEach(function(r){if(!S.got[r])return;c.fillStyle=r===S.last?OR:'rgba(255,159,10,.55)';c.beginPath();c.arc(x0,y0,(r+5)*g,-Math.PI/2,0);c.arc(x0,y0,r*g,0,-Math.PI/2,true);c.fill();tx(c,r+'~'+(r+5),x0+(r+2.5)*g*.71,y0-(r+2.5)*g*.71+8,22,'#000')});
    arr(c,x0,y0,x0+45*g,y0,GR,4);arr(c,x0,y0,x0,y0-45*g,GR,4);tx(c,'공을 자른 단면 (진동수 = 가운데에서의 거리)',x0,62,24,LG,'left');
    tx(c,'파랑 = 안쪽 전부(누적)',600,120,24,BL,'left');tx(c,'주황 = 껍질 한 겹(칸 하나)',600,154,24,OR,'left');
    pnl(c,650,200,440,490);tx(c,'칸 하나에 든 모드 수',870,244,28,WH);
    var mx=shell(40);[10,20,40].forEach(function(r,i){var x=720+i*130;tx(c,r+'~'+(r+5),x,670,24,LG);
      if(S.got[r]){var h=Math.max(6,270*shell(r)/mx);box(c,x-35,630-h,70,h,OR,4);tx(c,shell(r)+'개',x,618-h,26,YE)}else tx(c,'?',x,620,36,GR)});
    if(S.got[10]&&S.got[20]&&S.got[40])tx(c,'2배 먼 칸 → 점이 약 4배 가까이',870,290,24,GN);
    note(c,'두께가 같은 칸끼리 비교 · 격자 모형')},
  done:function(S){return S.got[10]&&S.got[20]&&S.got[40]}});

/* 1-11 · 2차원 기체 */
var G={x:40,y:90,w:620,h:420};
function gasInit(fast){var P=[],i;for(i=0;i<48;i++){var heavy=i%2,col=i%8,row=Math.floor(i/8),v=0,a=Math.random()*TAU;
    if((fast==='L')!==!!heavy)v=heavy?200:330;
    P.push({m:heavy?4:1,r:heavy?15:9,x:G.x+40+col*(G.w-80)/7,y:G.y+40+row*(G.h-80)/5,vx:v*Math.cos(a),vy:v*Math.sin(a)})}return P}
function gasStep(P,dt){var i,j,p,q;for(i=0;i<P.length;i++){p=P[i];p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(p.x<G.x+p.r){p.x=G.x+p.r;p.vx=Math.abs(p.vx)}if(p.x>G.x+G.w-p.r){p.x=G.x+G.w-p.r;p.vx=-Math.abs(p.vx)}
    if(p.y<G.y+p.r){p.y=G.y+p.r;p.vy=Math.abs(p.vy)}if(p.y>G.y+G.h-p.r){p.y=G.y+G.h-p.r;p.vy=-Math.abs(p.vy)}}
  for(i=0;i<P.length;i++)for(j=i+1;j<P.length;j++){p=P[i];q=P[j];var dx=q.x-p.x,dy=q.y-p.y,R=p.r+q.r,d2=dx*dx+dy*dy;if(d2>=R*R||!d2)continue;
    var d=Math.sqrt(d2),nx=dx/d,ny=dy/d,rv=(q.vx-p.vx)*nx+(q.vy-p.vy)*ny;if(rv>=0)continue;var J=2*rv/(1/p.m+1/q.m);p.vx+=J*nx/p.m;p.vy+=J*ny/p.m;q.vx-=J*nx/q.m;q.vy-=J*ny/q.m}}
function gasStat(P){var s={ex:[0,0],ey:[0,0],v:[0,0],n:[0,0]};P.forEach(function(p){var k=p.m>1?1:0;s.ex[k]+=.5*p.m*p.vx*p.vx;s.ey[k]+=.5*p.m*p.vy*p.vy;s.v[k]+=Math.hypot(p.vx,p.vy);s.n[k]++});
  for(var k=0;k<2;k++){s.ex[k]/=s.n[k];s.ey[k]/=s.n[k];s.v[k]/=s.n[k]}return s}
lab('sc-qk11',{init:function(){return {P:gasInit('0'),run:0,T:0,hist:[],avg:null,acc:0}},
  act:function(a,S){S.P=gasInit(a);S.run=1;S.T=0;S.hist=[];S.acc=0;var s=gasStat(S.P);S.avg={kl:s.ex[0]+s.ey[0],kh:s.ex[1]+s.ey[1],xl:s.ex[0],yl:s.ey[0],xh:s.ex[1],yh:s.ey[1]}},
  draw:function(c,S,t,dt){
    var s,A=S.avg;if(S.run&&dt){S.T+=dt;var n=6;for(var i=0;i<n;i++)gasStep(S.P,dt*1.5/n);s=gasStat(S.P);var w=Math.min(1,dt/1.6);
      A.kl+=(s.ex[0]+s.ey[0]-A.kl)*w;A.kh+=(s.ex[1]+s.ey[1]-A.kh)*w;S.acc+=dt;if(S.acc>.12){S.acc=0;S.hist.push([A.kl,A.kh]);if(S.hist.length>110)S.hist.shift()}}
    s=gasStat(S.P);
    tx(c,'작은 파랑 = 가벼운 입자 · 큰 주황 = 무거운 입자',350,62,26,LG);
    pnl(c,G.x,G.y,G.w,G.h,'#05070a');S.P.forEach(function(p){dot(c,p.x,p.y,p.r,p.m>1?OR:BL)});
    pnl(c,40,530,620,220);tx(c,'평균 운동에너지 (시간 평균)',60,566,26,WH,'left');
    if(S.run){var tot=0;S.P.forEach(function(p){tot+=.5*p.m*(p.vx*p.vx+p.vy*p.vy)});var M=tot/48*2.1;
      [[0,BL],[1,OR]].forEach(function(k){c.strokeStyle=k[1];c.lineWidth=5;c.beginPath();S.hist.forEach(function(h,i){var x=60+i*5.3,y=735-Math.min(1,h[k[0]]/M)*150;i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke()});
      var mid=735-.476*150;ln(c,60,mid,645,mid,GN,2);tx(c,'전체 평균',645,mid-8,20,GN,'right')}
    else tx(c,'시작 조건을 눌러요',350,660,28,GR);
    pnl(c,680,90,410,200);tx(c,'평균 속력',885,128,26,WH);
    [['가벼움',0,BL],['무거움',1,OR]].forEach(function(r,i){tx(c,r[0],700,184+i*62,24,r[2],'left');if(S.run)box(c,800,164+i*62,Math.min(270,s.v[r[1]]*.9),26,r[2],6)});
    pnl(c,680,310,410,220);tx(c,'방향별 평균 에너지',885,348,26,WH);
    if(S.run){[['가벼움 가로',A.kl/2,'xl',0,0,BL],['가벼움 세로',0,'yl',1,0,BL],['무거움 가로',0,'xh',2,1,OR],['무거움 세로',0,'yh',3,1,OR]].forEach(function(r){
        var key=r[2],val=key==='xl'?s.ex[0]:key==='yl'?s.ey[0]:key==='xh'?s.ex[1]:s.ey[1];A[key]+=(val-A[key])*Math.min(1,(dt||0)/1.6);
        var tot2=(A.kl+A.kh)/4;tx(c,r[0],700,392+r[3]*38,22,r[5],'left');box(c,850,376+r[3]*38,Math.min(220,A[key]/(tot2||1)*110),20,r[5],5)})}
    pnl(c,680,550,410,200);tx(c,'지금 입자마다의 에너지',885,588,26,WH);
    if(S.run){var e=S.P.map(function(p){return .5*p.m*(p.vx*p.vx+p.vy*p.vy)}),av=e.reduce(function(a,b){return a+b},0)/e.length,bins=[0,0,0,0,0,0,0,0];e.forEach(function(v){bins[Math.min(7,Math.floor(v/(av*.45)))]++});
      bins.forEach(function(v,i){var h=Math.min(120,v*6);box(c,708+i*46,724-h,36,h,'#bf5af2',3)});tx(c,'작음',708,746,20,GR,'left');tx(c,'큼',1066,746,20,GR,'right')}
    note(c,'')},
  done:function(S){return S.run&&S.T>9}});

/* 1-12 · 용수철 진동자 */
lab('sc-qk12',{init:function(){return {run:0,T:0,K:0,U:0,n:0}},
  act:function(a,S){S.run=1;S.T=0;S.K=0;S.U=0;S.n=0},
  draw:function(c,S,t,dt){
    var w=2.6,T=S.run?(S.T+=dt):0,x=Math.cos(w*T),v=-Math.sin(w*T),U=x*x,K=v*v;
    if(S.run&&dt){S.U+=U*dt;S.K+=K*dt;S.n+=dt}
    var bx=330+x*170,i;box(c,60,170,24,200,GR,4);
    c.strokeStyle=LG;c.lineWidth=6;c.beginPath();c.moveTo(84,270);for(i=1;i<=24;i++)c.lineTo(84+(bx-40-84)*i/25,270+(i%2?-34:34));c.lineTo(bx-40,270);c.stroke();
    dot(c,bx,270,42,OR);ln(c,60,372,660,372,'#48484a',4);ln(c,330,200,330,212,GR,3);tx(c,'가운데',330,190,22,GR);
    tx(c,'용수철에 달린 공',350,70,32,WH);
    pnl(c,700,40,390,720);tx(c,'에너지',895,86,30,WH);
    [['움직임',K,S.K,BL,800],['저장(용수철)',U,S.U,OR,990]].forEach(function(r){var y0=660;tx(c,r[0],r[4],700,24,r[3]);
      if(!S.run){tx(c,'?',r[4],450,50,GR);return}
      box(c,r[4]-45,y0-r[1]*440,90,r[1]*440,r[3],4);var av=r[2]/(S.n||1);ln(c,r[4]-70,y0-av*440,r[4]+70,y0-av*440,WH,6)});
    if(S.run){tx(c,'흰 선 = 지금까지의 평균',895,742,24,WH);
      pnl(c,40,460,620,260);tx(c,'순간순간: 두 에너지가 번갈아 커져요',350,520,28,LG);
      if(S.T>5){tx(c,'평균: 두 흰 선이 같은 높이',350,600,34,YE);tx(c,'진동하는 것은 평균 두 몫',350,660,30,GN)}}
    else{pnl(c,40,460,620,260);tx(c,'「시작」을 눌러요',350,600,30,GR)}
    note(c,'마찰이 없는 모형')},
  done:function(S){return S.run&&S.T>7}});

/* 1-13 · 카드 3장 */
var TIPFX1={},TIPFX=TIPFX1;
function wob(i,t,T){var a=Math.min(1,T/4);return .5+(Math.sin(t*(2.1+i*.37)+i*1.7)*.38)*(1)+(1-a)*(i%2?.18:-.18)}
lab('sc-qk13',{init:function(){return {c1:0,c2:0,c3:0}},
  act:function(a,S,t){if(!S[a])S[a]=t||.01},
  draw:function(c,S,t){
    var R=[['c1','① 입자들 (열평형)','평균 운동에너지가 한 값에 가까워졌어요','방향마다 같은 「한 몫」'],['c2','② 진동자','움직임 한 몫 + 저장 한 몫','평균 두 몫'],['c3','③ 상자 속 빛의 모드','모드는 진동자처럼 다뤄요','모드마다 평균 두 몫 (추론)']];
    R.forEach(function(r,i){var y=20+i*238,on=S[r[0]];pnl(c,30,y,1060,224,on?'#12253a':'#0f1824');
      if(!on){tx(c,'「'+['① 입자','② 진동자','③ 빛의 모드'][i]+'」를 눌러요',560,y+128,30,GR);return}
      var T=t-on;tx(c,r[1],60,y+56,34,YE,'left');tx(c,r[2],60,y+120,28,WH,'left');tx(c,r[3],60,y+176,30,GN,'left');
      var x=680,base=y+196;
      if(i<2){var n=i?2:4,k=Math.exp(-T/1.2);for(var j=0;j<n;j++){var off=(j%2?-1:1)*k*.8;path(c,60,function(p){return[x+p*370,y+115-(j-(n-1)/2)*3-off*70*Math.exp(-p*4)-Math.sin(p*22+j*2+t*3)*9*(1-p*.6)]},i?[BL,OR][j]:[BL,BL,OR,OR][j],4)}}
      else{for(var m=0;m<7;m++){var h=wob(m,t,T)*130;box(c,x+10+m*52,base-h,34,h,'#bf5af2',3)}var av=Math.min(1,T/3);for(var q=0;q<7;q++){var yy=base-65-(q-3)*14*(1-av);ln(c,x+4+q*52,yy,x+50+q*52,yy,WH,5)}
        tx(c,'낮은 진동수',x+10,y+38,20,GR,'left');tx(c,'높은 진동수',x+356,y+38,20,GR,'right')}});
    note(c,'생각의 순서를 보여 주는 모형 그림 · 흰 선 = 시간 평균')},
  done:function(S){return S.c1&&S.c2&&S.c3}});

/* 1-14 · 곱하기와 비교 */
var K4={x:90,y:640,w:960,h:500},T4=5000,YS=.92/PMAX;
lab('sc-qk14',{init:function(){return {mul:0,real:0}},
  act:function(a,S,t){if(!S[a])S[a]=t||.01},
  draw:function(c,S,t){
    tx(c,'칸 하나의 모드 수',230,56,28,OR);tx(c,'×',400,58,40,WH);tx(c,'평균 에너지(모두 같음)',580,56,28,BL);tx(c,'=',765,58,40,WH);tx(c,S.mul?'옛 물리의 예측':'?',920,56,30,S.mul?RD:GR);
    axes(c,K4.x,K4.y,K4.w,K4.h,S.real?'빛의 양 (모양 비교: 낮은 진동수에서 눈금을 맞춤)':'상자 안 빛의 양');
    var i;if(!S.mul){for(i=0;i<12;i++){var h=6+Math.pow((i+.5)/12,2)*200;box(c,K4.x+14+i*42,K4.y-h,28,h,'rgba(255,159,10,.75)',3)}for(i=0;i<12;i++)box(c,K4.x+590+i*30,K4.y-90,22,90,'rgba(100,210,255,.75)',3);
      tx(c,'위로 갈수록 늘어나는 모드 수',K4.x+250,K4.y-240,26,OR);tx(c,'어디서나 같은 평균 에너지',K4.x+770,K4.y-130,26,BL)}
    else{var p=Math.min(1,(t-S.mul)/1.8);
      if(S.real){var q=Math.min(1,(t-S.real)/1.8);if(q>=1){c.fillStyle='rgba(255,214,10,.16)';c.fillRect(K4.x+K4.w*.18,K4.y-K4.h,K4.w*.82,K4.h)}curve(c,K4.x,K4.y,K4.w,K4.h,function(n){return planck(n,T4)*YS},GN,6,q);tx(c,'구멍으로 나온 빛 (측정)',K4.x+K4.w-10,K4.y-110,28,GN,'right');if(q>=1)tx(c,'노란 곳 = 눈에 띄게 어긋나는 곳',K4.x+K4.w-10,K4.y-60,24,YE,'right')}
      curve(c,K4.x,K4.y,K4.w,K4.h,function(n){return rj(n,T4)*YS},RD,6,p);tx(c,'상자 안 빛의 양 (옛 이론)',K4.x+K4.w-10,K4.y-K4.h+40,28,RD,'right');if(S.real&&t-S.real>1.8){arr(c,K4.x+190,K4.y-20,K4.x+40,K4.y-14,WH,4);box(c,K4.x+196,K4.y-44,230,36,'#0b1119',8);tx(c,'낮은 쪽은 겹쳐요',K4.x+205,K4.y-17,24,WH,'left')}}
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
    pnl(c,30,110,1060,250);tx(c,'옛 이론의 계산 결과',60,162,34,RD,'left');
    pnl(c,30,400,1060,250);tx(c,'실제 가마 (측정)',60,452,34,GN,'left');
    if(!S.add){tx(c,'「더하기」를 눌러요',560,260,30,GR);tx(c,'「더하기」를 눌러요',560,550,30,GR)}
    else{box(c,x0,210,Math.min(full+60,wo),70,RD,6);box(c,x0,500,wr,70,GN,6);
      tx(c,'더한 진동수 칸이 늘어날수록',1060,162,24,GR,'right');
      if(wo>full){for(i=0;i<3;i++)arr(c,1000+i*30,245,1030+i*30,245,WH,6);tx(c,'화면을 넘어서도 계속 커져요 · 계산이 끝나지 않아요',560,330,28,YE)}
      if(nu>14)tx(c,'어느 곳부터 더 늘지 않아요 · 총합에 끝이 있어요',560,620,28,YE);
      if(nu>14)tx(c,'옛 이론의 예측 ≠ 실제 가마',560,716,36,WH)}
    note(c,'막대 길이 = 지금까지 더한 빛의 양 (모양 비교)')},
  done:function(S){return S.add&&S.shown>5.5}});

/* 1-16 · 전제 카드 */
lab('sc-qk16',{init:function(){return {p1:0,p2:0,p3:0,cur:''}},
  act:function(a,S,t){S[a]=1;S.cur=a;S.at=t||.01},
  draw:function(c,S,t){
    var R=[['p1','①','빛은 모드로 나뉜다'],['p2','②','모드마다 평균 에너지가 같다'],['p3','③','에너지는 연속으로 주고받는다']];
    R.forEach(function(r,i){var x=30+i*360,on=S.cur===r[0];pnl(c,x,30,340,150,on?'#12253a':'#0f1824');if(on)ringR(c,x,30,340,150,YE);tx(c,'전제 '+r[1],x+170,80,30,on?YE:LG);tx(c,r[2],x+170,136,24,WH)});
    var x0=90,y0=640,w=960,h=360,p=S.cur?Math.min(1,(t-S.at)/1.5):0;
    axes(c,x0,y0,w,h,'빛의 양');
    var f=function(g){return function(n){return g(n)*YS*.95}};
    curve(c,x0,y0,w,h,f(function(n){return planck(n,5000)}),GN,6);
    tx(c,'실제',x0+w*.62,y0-70,28,GN,'left');
    if(S.cur==='p1'){curve(c,x0,y0,w,h,f(function(n){return rj(n,5000)*(1-.7*p)}),RD,6);tx(c,'모드 수를 줄이면: 낮은 쪽까지 어긋나요',560,226,28,RD);tx(c,'이미 확인된 파동 실험과도 안 맞아요',560,262,26,LG)}
    else if(S.cur==='p2'){curve(c,x0,y0,w,h,f(function(n){var x=HK*n/5000,k=x?x/(Math.exp(x)-1):1;return rj(n,5000)*(1-p+p*k)*(1+.015*Math.sin(n*9))}),YE,5,1,[14,10]);tx(c,'높은 진동수일수록 덜 갖게 하면: 실제처럼 내려와요',560,226,28,YE);tx(c,'왜 그래야 하는지는 아직 몰라요 (단서!)',560,262,26,LG)}
    else{curve(c,x0,y0,w,h,f(function(n){return rj(n,5000)}),RD,6);
      if(S.cur==='p3'){tx(c,'다음 시간에 열어 봐요',560,226,30,YE);var lx=560,ly=300;c.strokeStyle=YE;c.lineWidth=7;c.beginPath();c.arc(lx,ly,22,Math.PI,0);c.stroke();box(c,lx-34,ly,68,52,YE,8)}
      else{tx(c,'빨강 = 옛 이론 · 초록 = 실제',560,240,28,LG)}}
    note(c,'생각을 정리한 교육용 요약 (실제 역사의 순서가 아니에요)')},
  done:function(S){return S.p1&&S.p2&&S.p3}});

/* 내 말로 설명 */
lab('sc-qm1',{init:function(){return {a:0,b:0,c:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    tx(c,'두 가지 근거를 들어 먼저 말해 봐요',560,62,30,YE);
    var rows=[['a','근거 1 · 모드의 수','높은 진동수로 갈수록 같은 폭의 칸에','모드가 더 많아요.'],
      ['b','근거 2 · 평균 에너지','옛 물리에서는 모드마다','평균 에너지가 같아요.'],
      ['c','결론','곱해서 더하면 끝없이 커져요. 실제 가마가 아니라','옛 이론의 틀린 예측이에요.']];
    rows.forEach(function(r,k){var y=100+k*210,on=S[r[0]];pnl(c,40,y,1040,190,on?'#12253a':'#0f1824');
      tx(c,r[1],64,y+52,32,on?BL:GR,'left');
      if(on){tx(c,r[2],64,y+112,30,WH,'left');tx(c,r[3],64,y+156,30,WH,'left')}
      else tx(c,'내 말로 먼저 설명해 봐요',64,y+122,26,GR,'left')});
    note(c,'예시와 내 말을 비교해 보세요')},
  done:function(S){return S.a&&S.b&&S.c}});

/* 확인 문제 그림 */
function qpic(id,f){var sc=document.getElementById(id);if(!sc)return;var c=hi(sc.querySelector('canvas.qpic'),640,560);
  function d(){c.clearRect(0,0,640,560);box(c,0,0,640,560,'#0b1119',16);f(c);tx(c,'모형 그림',320,540,22,GR)}d();reg(id,{enter:d})}
qpic('sc-qq1',function(c){str(c,70,570,280,function(p){return p<.3?110*p/.3:110*(1-p)/.7},WH,6);peg(c,70,280);peg(c,570,280);tx(c,'당긴 줄',320,100,30,LG);tx(c,'정상파는 어떤 모양?',320,430,30,YE)});
qpic('sc-qq2',function(c){var x0=80,y0=470,g=30;for(var m=1;m<=15;m++)for(var k=1;k<=13;k++)dot(c,x0+m*g,y0-k*g,4,'#5c6b80');arr(c,x0,y0,590,y0,GR,4);arr(c,x0,y0,x0,40,GR,4);
  c.lineWidth=5;c.strokeStyle=BL;c.beginPath();c.arc(x0,y0,6*g,-Math.PI/2,0);c.stroke();c.strokeStyle=OR;c.beginPath();c.arc(x0,y0,12*g,-Math.PI/2,0);c.stroke();tx(c,'r',x0+4.2*g+14,y0-4.2*g-8,30,BL);tx(c,'2r',x0+8.5*g+22,y0-8.5*g-12,30,OR)});
qpic('sc-qq3',function(c){for(var i=0;i<36;i++){var h=i%3===0;dot(c,70+((Math.sin(i*12.99)*43758.5%1+1)%1)*500,100+((Math.sin(i*78.23)*12543.7%1+1)%1)*380,h?18:11,h?OR:BL)}tx(c,'두 종류가 섞인 기체',320,56,30,LG)});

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
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);[1,2,3].forEach(function(n,i){var y=55+i*95;str(c,60,412,y,function(p){return 34*Math.sin(n*Math.PI*p)*Math.cos(n*t*2)},BL,4);peg(c,60,y);peg(c,412,y)})},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);for(var i=0;i<6;i++){var v=(.5+.34*Math.sin(t*(2+i*.4)+i*1.7))*220;box(c,48+i*66,260-v,44,v,'#bf5af2',4)}ln(c,30,150,442,150,WH,5);tx(c,'평균',442,134,24,WH,'right')},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var p=Math.min(1,(t%5)/3);ln(c,40,260,440,260,GR,3);ln(c,40,260,40,20,GR,3);
   curve(c,40,260,400,230,function(n){return planck(n,5000)/PMAX*.8},GN,5);curve(c,40,260,400,230,function(n){return rj(n,5000)/PMAX*.8},RD,5,p);tx(c,'예측',190,50,26,RD);tx(c,'실제',320,240,26,GN)}];
(function(){
  function anim(id,fn){var rf=0,t0=0;function lp(ts){if(!t0)t0=ts;fn((ts-t0)/1000);rf=requestAnimationFrame(lp)}
    reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
  var cc=hi(document.getElementById('coverCv'),1920,1080);anim('sc-cover',function(t){cover(cc,t)});
  var ec=$$('#sc-end canvas.endc'),cs=ec.map(function(e){return hi(e,472,300)});
  anim('sc-end',function(t){cs.forEach(function(c,i){END[i](c,472,300,t)})});
})();

/* 쉽게 보기 카드의 작은 움직임 */
(function(){
  function W2(c,n,t,col){path(c,40,function(p){return[12+p*146,46-30*Math.sin(n*Math.PI*p)*Math.cos(t*2.5*n)]},col,3)}
  function bars(c,a){a.forEach(function(v,i){var w=146/a.length;box(c,12+i*w,84-v*70,w-6,v*70,i===a.length-1?OR:BL,3)})}
  var F={k2:function(c,t){var k=(Math.sin(t)+1)/2;[30,85,140].forEach(function(x){dot(c,x,50,22,'#3a3330');dot(c,x,52,10,'rgb(255,'+Math.round(60+150*k)+',30)')})},
    k3:function(c,t){path(c,60,function(p){var n=p*10,T=3500+1500*Math.sin(t);return[10+p*150,82-planck(n,T)/PMAX*66]},OR,3)},
    k4:function(c,t){for(var i=0;i<8;i++)box(c,12+i*19,20,17,58,i===Math.floor(t*2)%8?OR:'#2c3a4d',3)},
    k5:function(c,t){W2(c,1+Math.floor(t/3)%3,t,BL)},k6:function(c,t){W2(c,1,t,BL);W2(c,3,t,OR)},
    k7:function(c,t){ringR(c,30,8,110,76,GR);path(c,30,function(p){return[30+p*110,46-28*Math.sin(Math.PI*p)*Math.cos(t*3)]},BL,3)},
    k8:function(c,t){var r=36+((t%3)>1.5?36:0);for(var i=1;i<9;i++)for(var j=1;j<9;j++)dot(c,45+i*10,86-j*10,2.5,(i*i+j*j)*100<=r*r?YE:'#48566a')},
    k9:function(c,t){var n=(t%3)>1.5?2:1,s=26;for(var i=0;i<n;i++)for(var j=0;j<n;j++)for(var k=n-1;k>=0;k--){var x=50+i*s+k*13,y=52-j*s-k*10;box(c,x,y,s-2,s-2,k?'#1f4b66':BL,3)}},
    k10:function(c,t){var i=Math.floor(t)%3;[24,48,72].forEach(function(r,k){c.strokeStyle=k===i?OR:'#48566a';c.lineWidth=8;c.beginPath();c.arc(40,86,r,-Math.PI/2,0);c.stroke()})},
    k11:function(c,t){bars(c,[.5+.4*Math.sin(t*3),.5+.4*Math.sin(t*2.2+2),.5+.4*Math.sin(t*2.7+4),.55])},
    k12:function(c,t){var a=Math.sin(t*1.8)*1.1,x=85+60*Math.sin(a),y=6+68*Math.cos(a);ln(c,85,6,x,y,LG,3);dot(c,x,y,12,OR)},
    k13:function(c,t){bars(c,[.4+.3*Math.sin(t*3),.4+.3*Math.sin(t*2+1),.4+.3*Math.sin(t*4+2),.4+.3*Math.sin(t*2.5+3)]);ln(c,8,56,162,56,WH,3)},
    k14:function(c,t){var n=1+Math.floor(t*1.5)%4;for(var i=0;i<4;i++)for(var j=0;j<=i;j++)dot(c,30+j*22,18+(3-i)*20,7,i<n?YE:'#48566a')},
    k15:function(c,t){var n=1+Math.floor(t*1.5)%5,x=8;for(var i=1;i<=n;i++){var w=i*i*3.2;box(c,x,34,w-2,24,RD,3);x+=w}},
    k16:function(c,t){var i=Math.floor(t)%3;[0,1,2].forEach(function(k){box(c,14+k*50,20,42,56,k===i?YE:'#2c3a4d',6);tx(c,['①','②','③'][k],35+k*50,56,22,k===i?'#000':WH)})}};
  var TF=TIPFX1;
  Object.keys(F).forEach(function(k){TF['sc-q'+k]=F[k]});
})();
