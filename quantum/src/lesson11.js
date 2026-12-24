/* 양자역학 11차시 · 중첩 · jaeverse 과학 박재국
   광자 속 화살표는 마주 본 흔들림 방향 모형. 개수는 이상적인 편광판의 확률로 뽑는다. */
var RAD=Math.PI/180;
note=function(c,s){tx(c,s,W/2,H-16,27,'#8e8e93')};
function ln(c,x1,y1,x2,y2,col,w){c.strokeStyle=col;c.lineWidth=w||3;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
/* 양쪽 화살표: deg 0 = 위아래, 45 = /, 90 = 좌우 */
function osc(c,x,y,deg,len,col,w){var dx=Math.sin(deg*RAD)*len/2,dy=-Math.cos(deg*RAD)*len/2,h=Math.min(16,len*.22);ln(c,x-dx,y-dy,x+dx,y+dy,col,w||4);
  [1,-1].forEach(function(s){var ex=x+dx*s,ey=y+dy*s,a=Math.atan2(dy*s,dx*s);ln(c,ex,ey,ex-Math.cos(a-.5)*h,ey-Math.sin(a-.5)*h,col,w||4);ln(c,ex,ey,ex-Math.cos(a+.5)*h,ey-Math.sin(a+.5)*h,col,w||4)})}
function ring(c,x,y,r,col,w){c.strokeStyle=col;c.lineWidth=w||3;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()}
function photon(c,x,y,deg,r){dot(c,x,y,r,'#2b2400');ring(c,x,y,r,'#FFD60A',4);osc(c,x,y,deg,r*1.55,'#FFD60A',5)}
function plate(c,x,y,r,deg){c.save();c.translate(x,y);dot(c,0,0,r,'rgba(150,170,200,.18)');c.save();c.beginPath();c.arc(0,0,r,0,TAU);c.clip();c.rotate(deg*RAD);
  for(var i=-r;i<=r;i+=r/3)ln(c,i,-r,i,r,'rgba(210,225,245,.4)',3);ln(c,0,-r,0,r,'#64D2FF',9);c.restore();ring(c,0,0,r,'#c7d0dd',5);c.restore()}
function cnt(n,p){if(p>.9999)return n;if(p<.0001)return 0;var k=0;for(var i=0;i<n;i++)if(Math.random()<p)k++;return k}
function pass(a,b){var v=Math.cos((a-b)*RAD);return v*v}
function bar(c,x,y,w,v,max,col){box(c,x,y,w,40,'#05070a',8);if(v>0)box(c,x,y,Math.max(8,w*v/max),40,col||'#FFD60A',8)}
function wrap(c,lines,x,y,px,col,al){lines.forEach(function(s,i){tx(c,s,x,y+i*px*1.35,px,col,al)})}

/* c · 컵 속 동전 : 동전은 탁자에 눕혀 두고, 컵 안 카메라가 위에서 찍는다 */
function coin(c,x,y,f,r){r=r||74;dot(c,x,y,r,'#E8B93A');ring(c,x,y,r*.84,'#8a6a10',5);tx(c,f?'앞':'뒤',x,y+r*.33,r*.9,'#3a2a00')}
function oval(c,x,y,rx,ry,col,a0,a1){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,a0||0,a1===undefined?TAU:a1);c.fill()}
/* 누워 있는 동전: 납작한 타원 + 두께 */
function flat(c,x,y,rx,f){var ry=rx*.4,th=rx*.17;
  oval(c,x,y+th+4,rx*1.04,ry,'rgba(0,0,0,.35)');oval(c,x,y+th,rx,ry,'#8a6a10');c.fillStyle='#8a6a10';c.fillRect(x-rx,y,rx*2,th);
  oval(c,x,y,rx,ry,'#E8B93A');c.strokeStyle='#9c7712';c.lineWidth=Math.max(2,rx*.05);c.beginPath();c.ellipse(x,y,rx*.82,ry*.82,0,0,TAU);c.stroke();
  c.save();c.translate(x,y);c.scale(1,.6);tx(c,f?'앞':'뒤',0,rx*.28,rx*.78,'#3a2a00');c.restore()}
/* 비스듬히 위에서 본 탁자 (x,y = 윗면 한가운데, s = 크기) */
function table(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);
  [[-262,62],[238,62],[-214,-10],[190,-10]].forEach(function(l){box(c,l[0],l[1],24,l[1]>0?82:100,'#5e3f24',5)});
  c.fillStyle='#b98552';c.beginPath();c.moveTo(-235,-62);c.lineTo(235,-62);c.lineTo(292,62);c.lineTo(-292,62);c.closePath();c.fill();
  box(c,-292,60,584,24,'#8a5c33',6);c.restore()}
/* 뒤집어 놓은 종이컵 (x,y = 입구 한가운데) */
function cup(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);
  var g=c.createLinearGradient(-135,0,135,0);g.addColorStop(0,'#8d3522');g.addColorStop(.38,'#d2603f');g.addColorStop(1,'#83301f');
  c.fillStyle=g;c.beginPath();c.moveTo(-135,0);c.lineTo(-90,-222);c.lineTo(90,-222);c.lineTo(135,0);c.ellipse(0,0,135,42,0,0,Math.PI);c.closePath();c.fill();
  oval(c,0,-222,90,27,'#e07a58');
  c.strokeStyle='#f0a184';c.lineWidth=9;c.beginPath();c.ellipse(0,0,135,42,0,0,Math.PI);c.stroke();c.restore()}
function lens(c,x,y){box(c,x-34,y-22,68,42,'#1c1c1e',10);dot(c,x,y-1,14,'#64D2FF');dot(c,x-4,y-6,4,'#fff')}
lab('sc-qc',{init:function(){return {f:null,sh:9,peek:false,open:0,isOpen:false,log:[]}},
  act:function(a,S){
    if(a==='shake'){S.f=Math.random()<.5;S.sh=0;S.peek=false;S.isOpen=false}
    else if(S.f!==null&&S.sh>.9){if(a==='peek')S.peek=true;else if(!S.isOpen){S.isOpen=true;if(S.peek){S.log.push(S.f);if(S.log.length>4)S.log.shift()}}}},
  draw:function(c,S,t,dt){
    S.sh+=dt;S.open+=((S.isOpen?1:0)-S.open)*Math.min(1,dt*7);
    var X=320,Y=455,wob=S.sh<.9?Math.sin(S.sh*38)*30*(1-S.sh/.9):0,up=S.open*180;
    table(c,X,Y,1);if(S.isOpen&&S.f!==null)flat(c,X,Y-4,88,S.f);
    cup(c,X+wob,Y-up,1);lens(c,X+wob,Y-222-up);tx(c,'작은 카메라',X+wob-192,Y-222-up+10,30,'#64D2FF');
    if(S.f===null)tx(c,'「흔들기」부터 눌러요',830,640-40,36,'#d2d9e4');
    else if(S.isOpen)tx(c,'동전이 탁자에 누워 있어요',830,600,34,'#d2d9e4');
    if(S.peek){c.setLineDash([10,10]);ln(c,X+44,Y-222-up,660,200,'#64D2FF',4);c.setLineDash([])}
    box(c,660,40,420,500,'#3a3a3c',44);box(c,678,68,384,444,'#0b1119',24);
    tx(c,'카메라 화면',870,128,38,'#d2d9e4');tx(c,'(컵 안에서 내려다봄)',870,172,28,'#8e8e93');
    if(S.peek)coin(c,870,345,S.f,120);else tx(c,'아직 안 봄',870,360,38,'#636366');
    tx(c,'카메라로 본 것 → 컵 열고 본 것',40,652,32,'#d2d9e4','left');
    if(!S.log.length)tx(c,'카메라로 먼저 보고, 컵을 열어 비교해요',40,712,32,'#636366','left');
    S.log.forEach(function(f,i){var x=40+i*262;box(c,x,668,250,66,'#1d4a2a',14);tx(c,(f?'앞':'뒤')+' → '+(f?'앞':'뒤')+' 같아요',x+125,713,31)});
    note(c,'동전의 두 면은 「앞」「뒤」 글자로 나타냈어요')},
  done:function(S){return S.log.length>0}});

/* ── 3~10쪽 공통: 직접 끌기 + 화면 위 설명 ── */
function guide(c,step,a,b){box(c,14,10,1092,150,'#18233a',18);tx(c,step,560,58,36,'#FFD60A');if(a)tx(c,a,560,104,30);if(b)tx(c,b,560,142,30,'#d2d9e4')}
function near(x,y,a,b,r){return Math.hypot(x-a,y-b)<r}
function slider(c,x0,x1,y,f,label){box(c,x0,y-9,x1-x0,18,'#2c3648',9);if(f>0)box(c,x0,y-9,Math.max(18,(x1-x0)*f),18,'#2997ff',9);
  var x=x0+(x1-x0)*f;dot(c,x,y,30,'#64D2FF');ring(c,x,y,30,'#fff',4);tx(c,'↔',x,y+11,34,'#000');if(label)tx(c,label,(x0+x1)/2,y-40,28,'#64D2FF')}
function frac(x,x0,x1){var f=Math.max(0,Math.min(1,(x-x0)/(x1-x0)));return f>.975?1:f<.012?0:f}
function arrow(c,x,y,deg,len,col){var a=deg*RAD,ex=x+Math.sin(a)*len/2,ey=y-Math.cos(a)*len/2;ln(c,x-Math.sin(a)*len/2,y+Math.cos(a)*len/2,ex,ey,col,12);
  [-.5,.5].forEach(function(d){var g=Math.atan2(-Math.cos(a),Math.sin(a));ln(c,ex,ey,ex-Math.cos(g+d)*30,ey-Math.sin(g+d)*30,col,12)})}

/* w · 북동쪽 걷기 (비유): 손잡이를 끌어 걷고, 노란 점을 끌어 방향 바꾸기 */
var CX=110,CY=610,CR=290;
lab('sc-qw',{init:function(){return {p:0,deg:45,h:'',reached:false,turned:false,last:''}},
  grab:function(S,x,y){if(y>645&&x>520){S.h='p';return true}if(x<500&&y>250&&y<660){S.h='d';return true}return false},
  drag:function(S,x,y){if(S.h==='p'){S.p=frac(x,570,1060);S.last='p';if(S.p===1)S.reached=true}
    else{S.deg=Math.max(0,Math.min(90,Math.round(Math.atan2(x-CX,CY-y+1e-6)/RAD)));if(Math.abs(S.deg-45)<4)S.deg=45;S.turned=true;S.last='d'}},
  draw:function(c,S){
    var n=8*S.p,seg=Math.min(7,Math.floor(n)),head=seg%2?90:0;
    if(S.last==='d')guide(c,'③ 방향은 하나, 그 안에 북의 몫과 동의 몫',
        S.deg<8?'북쪽을 향하면 북의 몫만 있어요':S.deg>82?'동쪽을 향하면 동의 몫만 있어요':S.deg===45?'북동쪽: 두 몫이 똑같이 들어 있어요':S.deg<45?'북의 몫이 더 크고, 동의 몫도 함께 있어요':'동의 몫이 더 크고, 북의 몫도 함께 있어요',
        '45° 빛의 흔들림도 번갈아 바뀌는 게 아니라 늘 비스듬한 하나예요');
    else if(S.p>=1)guide(c,'② 도착한 곳은 같지만, 가는 동안은 달랐어요','위 사람은 내내 ↗ , 아래 사람은 ↑ 와 → 를 바꿨어요','이제 왼쪽 노란 점을 끌어 방향을 바꿔 봐요');
    else if(S.p>0)guide(c,'지금 이 순간, 두 사람은 어디를 향할까요?','위: 북동쪽 ↗      아래: '+(head?'동쪽 →':'북쪽 ↑'),'아무 데서나 멈춰 보세요');
    else guide(c,'① 아래 파란 손잡이를 끌어 두 사람을 걷게 해요','둘 다 같은 곳에 도착해요. 가는 모습도 같을까요?');
    var a=S.deg*RAD,hx=CX+Math.sin(a)*CR,hy=CY-Math.cos(a)*CR;
    ln(c,CX,CY,CX,CY-CR-25,'#8e8e93',3);ln(c,CX,CY,CX+CR+25,CY,'#8e8e93',3);tx(c,'북',CX,CY-CR-42,38);tx(c,'동',CX+CR+58,CY+13,38);
    c.setLineDash([9,9]);ln(c,hx,hy,CX,hy,'#64D2FF',3);ln(c,hx,hy,hx,CY,'#FF9F0A',3);c.setLineDash([]);
    ln(c,CX,CY,CX,hy,'#64D2FF',14);ln(c,CX,CY,hx,CY,'#FF9F0A',14);ln(c,CX,CY,hx,hy,'#FFD60A',10);dot(c,hx,hy,32,'#FFD60A');tx(c,'↻',hx,hy+13,36,'#000');
    tx(c,'파랑 = 북의 몫',30,682,30,'#64D2FF','left');tx(c,'주황 = 동의 몫',30,724,30,'#FF9F0A','left');
    [0,1].forEach(function(z){var y=178+z*225;box(c,520,y,584,212,'#111a26',16);tx(c,z?'북·동 번갈아 걷는 사람':'북동쪽으로 걷는 사람',540,y+40,30,'#fff','left');
      var sx=570,sy=y+198,L=122,px=sx,py=sy;ring(c,sx+L,sy-L,17,'#30D158',4);tx(c,'도착',sx+L+55,sy-L+10,26,'#30D158');
      c.strokeStyle='#FFD60A';c.lineWidth=8;c.lineJoin='round';c.beginPath();c.moveTo(sx,sy);
      if(!z){px=sx+L*S.p;py=sy-L*S.p;c.lineTo(px,py)}else for(var i=1;i<=Math.ceil(n);i++){var f=Math.min(1,n-(i-1));px+=i%2?0:L/4*f;py-=i%2?L/4*f:0;c.lineTo(px,py)}
      if(S.p>0)c.stroke();dot(c,px,py,18,'#fff');
      tx(c,'지금 향한 곳',990,y+62,28,'#8e8e93');if(S.p>0)arrow(c,990,y+138,z?head:45,100,'#FFD60A');else tx(c,'?',990,y+160,70,'#636366')});
    slider(c,570,1060,712,S.p,'끌어서 한 걸음씩')},
  done:function(S){return S.reached&&S.turned}});

/* a · 45° 광자를 끌어 세로 판에 */
var AY=330,APX=540,ADX=930;
lab('sc-qa',{init:function(){var r=[];for(var i=0;i<1000;i++)r.push(Math.random()<.5);return {r:r,m:'wait',x:150,y:AY,T:0,ok:false,log:[],f:0,h:''}},
  grab:function(S,x,y){if(S.log.length>=5&&y>650){S.h='s';return true}if((S.m==='wait'&&near(x,y,150,AY,100))||(S.m==='hold'&&near(x,y,S.x,S.y,100))){S.h='p';return true}return false},
  drag:function(S,x,y){if(S.h==='s'){S.f=frac(x,120,1000);return}if(S.m!=='wait'&&S.m!=='hold')return;S.m='hold';S.x=Math.max(150,Math.min(x,APX-130));S.y=y<200?200:y>440?440:y},
  drop:function(S){if(S.m!=='hold')return;if(S.x>250){S.m='fly';S.T=0;S.ok=Math.random()<.5;S.x0=S.x;S.y0=S.y}else{S.m='wait';S.x=150;S.y=AY}},
  draw:function(c,S,t,dt){
    var n=Math.round(S.f*1000),k=0;for(var i=0;i<n;i++)if(S.r[i])k++;
    var L=S.log.length,last=S.log[L-1];
    if(n>=1000)guide(c,'③ 많이 보낼수록 거의 절반이 통과해요','원래 세로 절반, 가로 절반이었던 걸까요?','다음 화면에서 확인해요!');
    else if(n>0)guide(c,'손잡이를 끝까지 끌어 보세요','지금 '+n+'개 보냄 → '+k+'개 통과');
    else if(S.m==='fly')guide(c,S.T<.6?'세로 판으로 가는 중…':S.T<1.4?'판 앞: 광자는 45° ↗':S.ok?'통과! 지나가며 화살표가 ↕ 로 바뀌어요':'막힘! 판에 흡수됐어요','통과일지 막힘일지는 미리 알 수 없어요');
    else if(L>=5)guide(c,'② 이제 아래 손잡이를 끌어 1000개까지 보내요','하나하나는 제멋대로였는데, 많이 모으면 어떨까요?');
    else if(!L)guide(c,'① 광자를 손가락으로 잡고 세로 판 쪽으로 밀어요','45° 로 흔들리는 광자 1개예요. 통과할까요, 막힐까요?');
    else guide(c,last?'통과! 광자 1개가 통째로 지나갔어요':'막힘! 앞의 것과 똑같은 45° 광자였어요',last?'반 조각이 지나간 게 아니에요':'똑같은 광자인데 결과는 다를 수 있어요','더 보내 봐요 ('+L+'/5)');
    box(c,70,AY-80,160,160,'#111a26',20);tx(c,'광자 통',150,AY+128,30);plate(c,APX,AY,115,0);tx(c,'세로 판',APX,AY+160,32,'#64D2FF');box(c,ADX-75,AY-75,150,150,'#2c2c2e',18);tx(c,'검출기',ADX,AY+128,30);
    if(S.m==='wait'||S.m==='hold'){photon(c,S.x,S.y,45,52);if(S.m==='wait')tx(c,'→ 끌어요',290,AY+10,32,'#64D2FF')}
    else{S.T+=dt;var T=S.T;
      if(T<.6){var u=T/.6;photon(c,S.x0+(APX-150-S.x0)*u,S.y0+(AY-S.y0)*u,45,44)}
      else if(T<1.4)photon(c,APX-150,AY,45,56);
      else if(S.ok){var v=Math.min(1,(T-1.4)/.9);if(v<1)photon(c,APX-150+(ADX-APX+150)*v,AY,v>.3?0:45,44);else{dot(c,ADX,AY,60,'#30D158');tx(c,'딸깍!',ADX,AY+13,36,'#000')}}
      else{var w=Math.min(1,(T-1.4)/.5);if(w<1)photon(c,APX-150+150*w,AY,45,44*(1-w)+2);ring(c,APX,AY,30+w*90,'#ff6b60',6);tx(c,'✗',APX,AY+25,70,'#ff6b60')}
      if(T>3){S.log.push(S.ok);S.m='wait';S.x=150;S.y=AY}}
    tx(c,'하나씩 보낸 기록',40,538,30,'#d2d9e4','left');
    for(var j=0;j<10;j++){var x=30+j*107,v2=S.log.slice(-10)[j];box(c,x,552,100,64,v2===undefined?'#111a26':v2?'#1d4a2a':'#4a2222',12);if(v2!==undefined)tx(c,v2?'통과':'막힘',x+50,596,32)}
    if(L>=5){slider(c,120,1000,702,S.f);tx(c,n?n+'개 중 '+k+'개 통과':'끌어서 더 보내기',560,656,34,'#FFD60A')}
    note(c,'화살표 = 마주 본 흔들림 방향 (모형)')},
  done:function(S){return S.f>=1}});

/* m · 45° 상자와 섞은 상자를 나란히 */
lab('sc-qm',{init:function(){var a=[],h=[],p=[];for(var i=0;i<1000;i++){a.push(Math.random()<.5);h.push(Math.random()<.5)}return {a:a,h:h,f:0}},
  grab:function(S,x,y){return y>640},
  drag:function(S,x){S.f=frac(x,150,970)},
  draw:function(c,S){
    var f=S.f,n=f<=.5?Math.round(f*20):Math.round(10+Math.pow((f-.5)*2,2)*990),k=[0,0];for(var i=0;i<n;i++){if(S.a[i])k[0]++;if(S.h[i])k[1]++}
    if(n>=1000)guide(c,'③ 둘 다 거의 절반! 세로 판으로는 구별이 안 돼요','그럼 두 상자는 똑같은 것일까요?','다음 화면에서 판을 돌려 봐요');
    else if(n>=10)guide(c,'② 손잡이를 끝까지 끌어 1000개를 보내요','두 상자의 통과 수를 비교해요');
    else if(n>0)guide(c,'한 칸씩 살펴봐요 ('+n+'개째)','섞은 상자: ↕ 는 통과, ↔ 는 막힘 (보기 전부터 정해짐)','45° 상자: 모두 같은 ↗ 인데 통과도, 막힘도 있어요');
    else guide(c,'① 손잡이를 천천히 끌어 세로 판에 하나씩 보내요','섞은 상자는 광자마다 동전을 던져 ↕ 나 ↔ 로 정해 넣었어요');
    [0,1].forEach(function(z){var y=176+z*236;box(c,16,y,1088,224,'#111a26',18);tx(c,z?'섞은 상자':'45° 상자',36,y+44,36,'#fff','left');tx(c,'보낸 것',36,y+108,28,'#8e8e93','left');tx(c,'세로 판 뒤',36,y+172,28,'#8e8e93','left');
      tx(c,n?n+'개 중 '+k[z]+'개 통과':'아직 안 보냄',1080,y+46,n?40:30,n?'#FFD60A':'#636366','right');
      for(var j=0;j<10;j++){var x=235+j*88,v=z?S.h[j]:S.a[j];if(j>=n){ring(c,x,y+98,30,'#2c3648',3);continue}
        photon(c,x,y+98,z?(v?0:90):45,30);box(c,x-40,y+142,80,56,v?'#1d4a2a':'#4a2222',10);tx(c,v?'통과':'막힘',x,y+181,27)}
      if(n>10){box(c,230,y+20,340,30,'#05070a',8);box(c,230,y+20,Math.max(8,340*k[z]/n),30,z?'#d2d9e4':'#FFD60A',8);ln(c,400,y+24,400,y+58,'#ff6b60',3);tx(c,'절반',400,y+20,22,'#ff6b60')}});
    slider(c,150,970,706,S.f,'');tx(c,'끌어서 보내기',560,668,28,'#64D2FF');
    note(c,'처음 10개만 하나씩 보여 줘요 · 양자역학 예측대로 만든 모의실험')},
  done:function(S){return S.f>=1}});

/* t · 판을 돌리며 그래프 그리기 */
var DX=170,DY=390,DR=115;
lab('sc-qt',{init:function(){var a=[],b=[];for(var i=0;i<100;i++){a.push(Math.random());b.push(Math.random())}return {a:a,b:b,deg:0,on:false,seen:{}}},
  grab:function(S,x,y){return near(x,y,DX,DY,DR+75)},
  drag:function(S,x,y){var d=Math.round((Math.atan2(x-DX,-(y-DY))/RAD+360)%180);[0,45,90,135,180].forEach(function(v){if(Math.abs(d-v)<=4)d=v});S.deg=d%180;S.on=true;
    var A=0,B=0,p=pass(45,S.deg);for(var i=0;i<100;i++){if(S.a[i]<p)A++;if(S.b[i]<.5)B++}S.seen[S.deg]=[A,B];if(S.deg===0)S.seen[180]=[A,B]},
  draw:function(c,S){
    var d=S.deg,o=S.seen[d];function nr(v){return Math.abs(d-v)<=8}
    if(!S.on)guide(c,'① 파란 점을 잡고 판을 천천히 돌려요','상자마다 광자 100개를 보내요. 켜진 점 = 통과한 광자');
    else if(nr(45))guide(c,'45°: 45° 상자는 거의 전부! 섞은 상자는 절반','섞은 상자 속 ↕ 와 ↔ 는 45° 판을 각각 절반만 지나요','두 상자는 같은 것이 아니었어요');
    else if(nr(135))guide(c,'135°: 45° 광자는 거의 하나도 못 지나가요','섞은 상자는 여기서도 절반','두 상자가 가장 다르게 보여요');
    else if(nr(0)||nr(90)||nr(180))guide(c,'세로·가로 근처: 두 상자 모두 약 절반','여기서는 구별할 수 없어요','45° 와 135° 로도 돌려 보세요');
    else guide(c,'각도를 바꾸며 아래 그래프를 그려 보세요','노란 점과 흰 점이 어떻게 움직이나요?');
    tx(c,'파란 점을 돌려요',DX,205,30,'#64D2FF');plate(c,DX,DY,DR,d);var kx=DX+Math.sin(d*RAD)*DR,ky=DY-Math.cos(d*RAD)*DR;dot(c,kx,ky,34,'#64D2FF');ring(c,kx,ky,34,'#fff',4);tx(c,'↻',kx,ky+13,38,'#000');tx(c,d+'°',DX,612,80);tx(c,'판 각도',DX,655,28,'#8e8e93');
    [0,1].forEach(function(z){var x0=400+z*380;tx(c,z?'섞은 상자':'45° 상자',x0+108,200,32,z?'#d2d9e4':'#FFD60A');
      for(var i=0;i<100;i++){var lit=S.on&&(z?S.b[i]<.5:S.a[i]<pass(45,d));dot(c,x0+(i%10)*24,226+Math.floor(i/10)*21,9,lit?(z?'#d2d9e4':'#FFD60A'):'#263041')}
      tx(c,o?'100개 중 '+o[z]+'개':'아직 안 보냄',x0+108,478,o?36:28,o?(z?'#d2d9e4':'#FFD60A'):'#636366')});
    var gx=420,gw=640,gy=694,gh=150;ln(c,gx,gy,gx+gw,gy,'#8e8e93',2);ln(c,gx,gy,gx,gy-gh,'#8e8e93',2);
    [0,45,90,135,180].forEach(function(v){tx(c,v+'°',gx+gw*v/180,gy+30,24,'#8e8e93')});[0,50,100].forEach(function(v){tx(c,v,gx-14,gy-gh*v/100+8,24,'#8e8e93','right')});
    Object.keys(S.seen).forEach(function(v){var x=gx+gw*v/180,s=S.seen[v];box(c,x-5,gy-gh*s[1]/100-5,10,10,'#d2d9e4',2);dot(c,x,gy-gh*s[0]/100,6,'#FFD60A')});
    tx(c,'통과한 수',gx+10,gy-gh-12,24,'#8e8e93','left');dot(c,gx+410,gy-gh-20,8,'#FFD60A');tx(c,'45° 상자',gx+426,gy-gh-12,24,'#FFD60A','left');box(c,gx+530,gy-gh-28,16,16,'#d2d9e4',3);tx(c,'섞은 상자',gx+554,gy-gh-12,24,'#d2d9e4','left');
    if(S.on)ln(c,gx+gw*d/180,gy,gx+gw*d/180,gy-gh,'rgba(100,210,255,.5)',3);
    note(c,'이상적인 편광판 기준 모의실험')},
  done:function(S){return !!(S.seen[45]&&S.seen[135])}});

/* n · 두 가지 생각을 도구로 시험하기 (번갈아든 몰래든 「세로 아니면 가로」는 같은 예측이라 하나로 합침) */
var HY=[['가설 ① 세로 아니면 가로 (번갈아든, 몰래든)',0],['가설 ② 반씩 둘로 쪼개져 있다',1]],TOOL=[[100,320],[100,560]];
lab('sc-qn',{init:function(){return {T:[-1,-1],g:null,msg:''}},
  grab:function(S,x,y){for(var i=0;i<2;i++)if(near(x,y,TOOL[i][0],TOOL[i][1],90)){S.g={k:i,x:x,y:y};return true}return false},
  drag:function(S,x,y){if(S.g){S.g.x=x;S.g.y=y}},
  drop:function(S){var g=S.g;S.g=null;if(!g||g.x<200||g.y<170)return;var i=Math.min(1,Math.floor((g.y-172)/190));
    if(HY[i][1]===g.k){if(S.T[i]<0)S.T[i]=0;S.msg=''}else S.msg='가설 '+'①②'[i]+' 은 다른 도구로 확인해 보세요'},
  draw:function(c,S,t,dt){
    var k=S.T.filter(function(v){return v>=2}).length;
    if(k===2)guide(c,'두 가설 모두 탈락! 이런 상태를 「중첩」이라 해요','「세로 아니면 가로」로 미리 정해졌다는 단순한 설명만으로는 안 돼요','세로·가로 기준으로 나눠 볼 수 있는 45° 라는 하나의 상태');
    else guide(c,'① 왼쪽 도구를 끌어 가설을 하나씩 시험해요',S.msg||'45° 광자는 정말 무엇일까요? ('+k+'/2 확인)','어느 도구로 확인할 수 있을지 골라요');
    plate(c,TOOL[0][0],TOOL[0][1],60,45);tx(c,'45° 판',100,420,30,'#64D2FF');
    [-38,38].forEach(function(d){box(c,100+d-32,528,64,64,'#48484a',12);dot(c,100+d,560,15,'#1c1c1e')});tx(c,'검출기 2개',100,640,30,'#64D2FF');
    HY.forEach(function(h,i){var y=172+i*190;box(c,210,y,894,180,'#111a26',16);tx(c,h[0],232,y+40,31,'#fff','left');
      if(S.T[i]<0){
        if(i===0)[0,90,90,0].forEach(function(d,j){photon(c,290+j*90,y+112,d,32);tx(c,'?',318+j*90,y+88,30,'#8e8e93')});
        if(i===1){[0,1].forEach(function(j){var x=300+j*120;c.fillStyle='#2b2400';c.beginPath();c.arc(x,y+112,34,Math.PI/2,Math.PI*1.5,j===1);c.fill();c.strokeStyle='#FFD60A';c.lineWidth=4;c.stroke()});osc(c,285,y+112,0,44,'#FFD60A',4);osc(c,436,y+112,90,26,'#FFD60A',4)}
        c.setLineDash([10,10]);ring0(c,790,y+66,290,94,'#2997ff');c.setLineDash([]);tx(c,'도구를 여기로',935,y+123,30,'#2997ff');return}
      S.T[i]+=dt;var m=Math.min(10,Math.floor(S.T[i]*6));
      if(i!==1){tx(c,'가설이 맞다면',232,y+96,28,'#d2d9e4','left');tx(c,'실제 실험',232,y+150,28,'#FFD60A','left');
        for(var j=0;j<10;j++){dot(c,440+j*40,y+86,14,j<m&&j%2===0?'#d2d9e4':'#263041');dot(c,440+j*40,y+140,14,j<m?'#FFD60A':'#263041')}
        if(S.T[i]>=2){tx(c,'10개 중 5개',852,y+97,28,'#d2d9e4','left');tx(c,'10개 중 10개',852,y+151,28,'#FFD60A','left')}}
      else{tx(c,'가설이 맞다면',232,y+96,28,'#d2d9e4','left');tx(c,'두 검출기에 반쪽씩 동시에',440,y+96,28,'#d2d9e4','left');tx(c,'실제 실험',232,y+150,28,'#FFD60A','left');
        var side=Math.floor(S.T[i]*2)%2;[0,1].forEach(function(j){box(c,440+j*130,y+122,110,46,S.T[i]>.5&&side===j?'#30D158':'#2c2c2e',10);tx(c,S.T[i]>.5&&side===j?'1개!':'조용',495+j*130,y+155,28,S.T[i]>.5&&side===j?'#000':'#8e8e93')});
        tx(c,'한쪽만 통째로',720,y+155,28,'#FFD60A','left')}
      if(S.T[i]>=2)tx(c,'✗ 틀림',1084,y+42,36,'#ff6b60','right')});
    if(S.g){if(S.g.k===0)plate(c,S.g.x,S.g.y,60,45);else[-38,38].forEach(function(d){box(c,S.g.x+d-32,S.g.y-32,64,64,'#64D2FF',12)})}
    note(c,'「세로 아니면 가로」 모형만 확인한 거예요 · 다른 숨은 설명은 다음 장')},
  done:function(S){return S.T.every(function(v){return v>=2})}});

/* 11차시 새 장면: 화살표를 두 갈래로 (10차시의 화살표 그림자 도구를 이어 씀) */
function varr(c,x1,y1,x2,y2,col,w){ln(c,x1,y1,x2,y2,col,w);var a=Math.atan2(y2-y1,x2-x1),h=Math.max(10,w*2.3);
  ln(c,x2,y2,x2-Math.cos(a-.45)*h,y2-Math.sin(a-.45)*h,col,w);ln(c,x2,y2,x2-Math.cos(a+.45)*h,y2-Math.sin(a+.45)*h,col,w)}
/* 세로축(파랑)·가로축(보라) 위에 화살표를 두 성분으로 나눠 그린다. th = 세로에서 기울어진 각 */
function splitFig(c,th,cx,cy,R,showTag){
  var sx=Math.sin(th*RAD),cs=Math.cos(th*RAD),ax=cx+R*sx,ay=cy-R*cs;
  ln(c,cx,cy+R*.2,cx,cy-R*1.1,'rgba(100,210,255,.45)',3);ln(c,cx-R*1.1,cy,cx+R*1.1,cy,'rgba(191,90,242,.45)',3);
  c.setLineDash([8,8]);ln(c,ax,ay,cx,ay,'rgba(255,255,255,.5)',3);ln(c,ax,ay,ax,cy,'rgba(255,255,255,.5)',3);c.setLineDash([]);
  if(R*cs>3)ln(c,cx-9,cy,cx-9,ay,'#64D2FF',10);if(R*sx>3)ln(c,cx,cy+9,ax,cy+9,'#BF5AF2',10);
  varr(c,cx,cy,ax,ay,'#FFD60A',7);dot(c,cx,cy,7,'#fff');
  if(showTag){tx(c,'세로',cx-22,cy-R*1.1+6,24,'#64D2FF','right');tx(c,'가로',cx+R*1.1-6,cy+40,24,'#BF5AF2','right')}
  return [ax,ay]}
var TS=[0,30,45,60,90],TCX=290,TCY=450,TR=230;
lab('sc-qt1',{init:function(){return {th:20,rec:[],msg:0}},
  act:function(a,S){if(a[0]==='a'){S.th=+a.slice(1);return}
    if(a==='rec'){var k=-1;TS.forEach(function(d){if(Math.abs(d-S.th)<=2)k=d});
      if(k<0){S.msg=2.8;return}if(S.rec.some(function(r){return r.d===k}))return;S.rec.push({d:k,v:Math.cos(k*RAD),h:Math.sin(k*RAD)})}},
  grab:function(S,x,y){return x<590&&y>110},
  drag:function(S,x,y){var dx=x-TCX,dy=TCY-y;if(Math.hypot(dx,dy)<24)return;S.th=Math.max(0,Math.min(90,Math.round(Math.atan2(dx,dy)/RAD)))},
  draw:function(c,S,t,dt){
    var v=Math.cos(S.th*RAD),h=Math.sin(S.th*RAD);if(S.msg>0)S.msg-=dt;
    tx(c,'화살표 끝을 잡고 돌려요',TCX,64,28,'#d2d9e4');
    var p=splitFig(c,S.th,TCX,TCY,TR,true);dot(c,p[0],p[1],24,'rgba(255,214,10,.28)');c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.arc(p[0],p[1],24,0,TAU);c.stroke();
    tx(c,'지금 각도 '+S.th+'°',TCX,TCY+TR*.2+62,32,'#fff');tx(c,'노란 화살표 = 길이 1',TCX,TCY+TR*.2+102,24,'#FFD60A');
    tx(c,'세로 성분',620,84,26,'#64D2FF','left');box(c,620,98,440,28,'#05070a',6);box(c,620,98,Math.max(2,440*v),28,'#64D2FF',6);tx(c,v.toFixed(2),1090,84,28,'#64D2FF','right');
    tx(c,'가로 성분',620,166,26,'#BF5AF2','left');box(c,620,180,440,28,'#05070a',6);box(c,620,180,Math.max(2,440*h),28,'#BF5AF2',6);tx(c,h.toFixed(2),1090,166,28,'#BF5AF2','right');
    if(S.msg>0)tx(c,'0°·30°·45°·60°·90° 중 하나에 맞춰요',855,240,24,'#FF9F0A');
    var X=[640,800,900,1040];['각도','세로','가로','제곱의 합'].forEach(function(q,i){tx(c,q,X[i],270,22,'#8e8e93',i?'center':'left')});
    for(var i=0;i<5;i++){var y=284+i*60,r=S.rec[i];box(c,624,y,470,54,'#111a26',10);
      if(!r){if(!i)tx(c,'기록하기를 누르면 쌓여요',860,y+36,22,'#636366');continue}
      tx(c,r.d+'°',X[0],y+38,30,'#fff','left');tx(c,r.v.toFixed(2),X[1],y+38,30,'#64D2FF');tx(c,r.h.toFixed(2),X[2],y+38,30,'#BF5AF2');
      tx(c,(r.v*r.v+r.h*r.h).toFixed(2),X[3],y+38,30,'#FFD60A')}
    if(S.rec.length>=5){tx(c,'세로² + 가로² = 늘 1',860,640,30,'#FFD60A');tx(c,'(통과하거나 막히거나, 둘 중 하나는 꼭 일어나요)',860,680,22,'#d2d9e4')}
    note(c,'화살표는 흔들림 방향을 나타낸 모형 · 이상적인 판')},
  done:function(S){return S.rec.length>=5}});

/* 6-1 · 섞음과 중첩 한눈에 */
lab('sc-qn1',{init:function(){return {on:{}}},
  act:function(a,S){S.on[a]=1},
  draw:function(c,S,t,dt){
    var C1=270,C2=690,CW=400;
    tx(c,'섞은 상자',C1+CW/2,62,32,'#d2d9e4');tx(c,'45° 상자',C2+CW/2,62,32,'#64D2FF');
    [C1,C2].forEach(function(x,k){box(c,x,80,CW,130,'#111a26',14);for(var j=0;j<5;j++)photon(c,x+44+j*78,145,k?45:(j%2?90:0),26)});
    var rows=[['r1','광자 하나하나'],['r2','세로 판으로 재면'],['r3','45° 판으로 재면']];
    rows.forEach(function(r,i){var y=240+i*150,on=S.on[r[0]];tx(c,r[1],150,y+80,28,'#fff');
      box(c,C1,y,CW,134,'#111a26',12);box(c,C2,y,CW,134,'#111a26',12);
      if(!on){tx(c,'눌러 보기 전',C1+CW/2,y+78,24,'#48484a');tx(c,'눌러 보기 전',C2+CW/2,y+78,24,'#48484a');return}
      if(i===0){tx(c,'광자마다 세로 아니면',C1+CW/2,y+52,26);tx(c,'가로로 이미 달라요',C1+CW/2,y+92,26);
        tx(c,'광자 모두가',C2+CW/2,y+52,26,'#64D2FF');tx(c,'같은 45° 상태예요',C2+CW/2,y+92,26,'#64D2FF')}
      else{var a=i===1?.5:.5,b=i===1?.5:1;
        [[C1,a],[C2,b]].forEach(function(e){box(c,e[0]+24,y+22,CW-48,30,'#05070a',6);box(c,e[0]+24,y+22,Math.max(2,(CW-48)*e[1]),30,e[1]>.9?'#30D158':'#FFD60A',6);
          tx(c,e[1]>.9?'전부 통과':'약 절반 통과',e[0]+CW/2,y+100,28,e[1]>.9?'#30D158':'#f5f5f7')})}});
    if(S.on.r1&&S.on.r2&&S.on.r3){tx(c,'재는 방향을 바꾸면 달라져요',690,712,28,'#FFD60A')}
    note(c,'이상적인 판 · 양자역학 예측으로 만든 설명 그림')},
  done:function(S){return !!(S.on.r1&&S.on.r2&&S.on.r3)}});

/* 7-1 · 재면 왜 바뀔까 (4단계) */
lab('sc-qr1',{init:function(){return {p1:0,p2:false,log:[]}},
  act:function(a,S){if(a==='p1'&&!S.p1)S.p1=.001;if(a==='p2'&&S.p1&&S.log.length<4){S.p2=true;var k=0;for(var i=0;i<100;i++)if(Math.random()<.5)k++;S.log.push(k)}},
  draw:function(c,S,t,dt){
    if(S.p1>0)S.p1+=dt;
    var P=[[20,50,'①','판 앞',['45° 화살표를','세로·가로로','나눠 봐요']],[570,50,'②','세로 판을 만나면',['세로 성분만','통과시켜요','(통과 확률 0.5)']],
           [20,380,'③','통과한 광자',['화살표는 세로','하나만 남아요','가로 성분은 없어요']],[570,380,'④','45° 판에 보내면',['세로 화살표를','새로 나눠요','다시 절반!']]];
    P.forEach(function(q,i){var x=q[0],y=q[1],on=i===0||(i===1&&S.p1>0)||(i===2&&S.p1>.9)||(i===3&&S.p2);
      box(c,x,y,530,310,'#111a26',14);tx(c,q[2]+' '+q[3],x+265,y+40,28,on?'#FFD60A':'#48484a');
      if(!on){tx(c,'눌러 보기 전',x+265,y+170,24,'#48484a');return}
      var cx=x+140,cy=y+185,R=85;
      q[4].forEach(function(l,j){tx(c,l,x+400,y+110+j*44,24,'#f5f5f7')});
      if(i===0)splitFig(c,45,cx,cy,R,false);
      if(i===1){plate(c,x+52,cy-62,30,0);ln(c,cx,cy+R*.2,cx,cy-R*1.1,'rgba(100,210,255,.45)',3);ln(c,cx-R*1.1,cy,cx+R*1.1,cy,'rgba(191,90,242,.45)',3);
        ln(c,cx-9,cy,cx-9,cy-R*.71,'#64D2FF',10);ln(c,cx,cy+9,cx+R*.71,cy+9,'rgba(191,90,242,.35)',10);
        varr(c,cx,cy,cx+R*.71,cy-R*.71,'rgba(255,214,10,.4)',6);tx(c,'✕',cx+R*.71+26,cy+40,34,'#ff6b60')}
      if(i===2){ln(c,cx,cy+R*.2,cx,cy-R*1.1,'rgba(100,210,255,.45)',3);ln(c,cx-R*1.1,cy,cx+R*1.1,cy,'rgba(191,90,242,.45)',3);varr(c,cx,cy,cx,cy-R,'#64D2FF',8);dot(c,cx,cy,7,'#fff')}
      if(i===3){c.save();c.translate(cx,cy);c.rotate(45*RAD);ln(c,0,R*.2,0,-R*1.1,'rgba(100,210,255,.45)',3);ln(c,-R*1.1,0,R*1.1,0,'rgba(191,90,242,.45)',3);c.restore();
        var u=Math.cos(45*RAD)*R;c.setLineDash([8,8]);ln(c,cx,cy-R,cx+u*Math.sin(45*RAD),cy-u*Math.cos(45*RAD)*(1)+0,'rgba(255,255,255,.5)',3);c.setLineDash([]);
        varr(c,cx,cy,cx,cy-R,'#FFD60A',7);dot(c,cx,cy,7,'#fff');tx(c,'45° 축',cx+R*.78,cy-R*.95,20,'#8e8e93','left')}});
    tx(c,'④에서 45° 판에 보낸 결과',40,732,24,'#d2d9e4','left');
    S.log.forEach(function(k,i){var x=470+i*160;box(c,x,704,150,40,'#05070a',8);tx(c,'100개 중 '+k,x+75,733,22,'#FFD60A')});
    note(c,'이상적인 판 · 양자역학 예측으로 만든 설명 그림')},
  done:function(S){return S.p1>.9&&S.log.length>=1}});

/* r · 광원을 켜고, 세로 판을 끼워 보기 */
var RY=360,RS=430;
lab('sc-qr',{init:function(){return {sw:0,inn:false,px:RS,py:620,ph:[],acc:0,A:[0,0],B:[0,0],h:''}},
  grab:function(S,x,y){if(near(x,y,S.px,S.py,110)){S.h='p';return true}if(y>440&&y<560&&x<320){S.h='s';return true}return false},
  drag:function(S,x,y){if(S.h==='s'){S.sw=frac(x,70,250);return}if(S.inn){S.inn=false;S.ph=[]}S.px=x;S.py=y},
  drop:function(S){if(S.h==='s'){S.sw=S.sw>.5?1:0;if(!S.sw)S.ph=[];return}
    if(Math.abs(S.px-RS)<120&&Math.abs(S.py-RY)<130){S.inn=true;S.px=RS;S.py=RY}else{S.inn=false;S.px=RS;S.py=620}S.ph=[]},
  draw:function(c,S,t,dt){
    var on=S.sw>=1,R=S.inn?S.B:S.A;
    if(!on)guide(c,'① 광원 손잡이를 오른쪽으로 끌어 켜요','45° 광자가 45° 판으로 날아가요');
    else if(S.inn&&S.B[0]>=12)guide(c,'③ 세로 판에서 「재고」 나면 상태가 바뀌어요','↕ 가 된 광자는 45° 판을 절반만 지나요','판을 빼면 다시 어떻게 될까요?');
    else if(S.inn)guide(c,'화살표를 잘 보세요!','세로 판을 지나면 ↗ 가 ↕ 로 바뀌어요');
    else if(S.B[0]>=12)guide(c,'판을 빼면 다시 모두 통과해요','판을 끼웠을 때와 기록을 비교해 보세요','바뀐 것은 광자의 「상태」였어요');
    else if(S.A[0]>=8)guide(c,'② 아래 세로 판을 끌어 가운데 빈자리에 끼워요','45° 광자는 45° 판을 모두 지나갔어요','중간에 판을 하나 더 끼우면 늘어날까요, 줄어들까요?');
    else guide(c,'45° 광자는 45° 판을 어떻게 지날까요?','하나씩 지켜봐요');
    ln(c,200,RY,860,RY,'#263041',6);box(c,30,RY-60,170,120,'#3a3a3c',18);tx(c,'광원',115,RY+13,34);
    slider(c,70,250,500,S.sw,'');tx(c,on?'켜짐':'끌어서 켜기',160,565,30,on?'#30D158':'#64D2FF');
    if(!S.inn){c.setLineDash([10,10]);ring(c,RS,RY,82,'#2997ff',4);c.setLineDash([]);tx(c,'빈자리',RS,RY+9,30,'#2997ff')}
    plate(c,720,RY,82,45);tx(c,'45° 판',720,RY+128,30,'#64D2FF');box(c,860,RY-60,100,120,'#2c2c2e',14);tx(c,'검출기',910,RY+100,28);
    if(on){S.acc+=dt;if(S.acc>.6){S.acc=0;S.ph.push({x:200,d:45,v:false,w:false})}}
    for(var i=S.ph.length-1;i>=0;i--){var p=S.ph[i];p.x+=dt*230;
      if(S.inn&&!p.v&&p.x>=RS){p.v=true;if(Math.random()<pass(p.d,0))p.d=0;else{R[0]++;S.ph.splice(i,1);continue}}
      if(!p.w&&p.x>=720){p.w=true;if(Math.random()<pass(p.d,45))p.d=45;else{R[0]++;S.ph.splice(i,1);continue}}
      if(p.x>=880){R[0]++;R[1]++;S.ph.splice(i,1)}}
    if(S.inn)plate(c,S.px,S.py,82,0);
    S.ph.forEach(function(p){photon(c,p.x,RY,p.d,32)});
    if(!S.inn){plate(c,S.px,S.py,66,0);tx(c,'↑ 세로 판 (끌어요)',S.px,S.py+104,30,'#64D2FF')}
    [['판 없을 때',S.A],['세로 판 끼움',S.B]].forEach(function(r,j){var y=178+0,x=600+0;var yy=580+j*78;box(c,730,yy,374,68,'#111a26',12);tx(c,r[0],746,yy+44,28,'#d2d9e4','left');tx(c,r[1][0]?r[1][0]+'개 중 '+r[1][1]+'개':'—',1090,yy+45,32,'#FFD60A','right')});
    note(c,'끝까지 도착한 수를 기록해요 · 모의실험')},
  done:function(S){return S.A[0]>=8&&S.B[0]>=12}});

/* 확인 문제 그림: 장치만 그리고 결과(통과 개수·상태)는 그리지 않는다 · 화살표는 흔들림 방향 모형 */
function qmark(c,x,y,r){dot(c,x,y,r,'#1c2635');ring(c,x,y,r,'#8e8e93',4);tx(c,'?',x,y+r*.36,r,'#FFD60A')}
function qpic(id,f){var sc=document.getElementById(id);if(!sc)return;var cv=sc.querySelector('canvas.qpic'),c=hi(cv,640,560);
  function d(){c.clearRect(0,0,640,560);box(c,0,0,640,560,'#0b1119',16);f(c);tx(c,'화살표는 흔들림 방향 모형',320,540,22,'#8e8e93')}d();reg(id,{enter:d})}
function dash(c,x1,y1,x2,y2){c.save();c.setLineDash([10,10]);ln(c,x1,y1,x2,y2,'#636366',3);c.restore()}
qpic('sc-qq1',function(c){dash(c,140,250,400,250);dash(c,520,250,560,250);photon(c,110,250,45,52);plate(c,430,250,100,0);qmark(c,585,250,34);
  tx(c,'45° 광자 1개',110,350,28);tx(c,'세로 판',430,400,28,'#64D2FF')});
qpic('sc-qq2',function(c){
  [['45° 상자',[45,45,45,45,45,45]],['섞은 상자',[0,90,90,0,90,0]]].forEach(function(b,k){var y=40+k*250;box(c,30,y,330,200,'#18233a',18);tx(c,b[0],195,y+44,30,k?'#d2d9e4':'#FFD60A');
    b[1].forEach(function(dg,i){photon(c,80+(i%3)*115,y+100+Math.floor(i/3)*60,dg,24)})});
  dash(c,370,140,470,250);dash(c,370,390,470,250);qmark(c,530,250,80);tx(c,'판 몇 °?',530,380,30,'#64D2FF')});
qpic('sc-qq3',function(c){dash(c,90,250,560,250);photon(c,62,250,45,40);plate(c,192,250,64,0);qmark(c,340,250,34);plate(c,520,250,64,45);
  tx(c,'45° 광자',62,345,26);tx(c,'세로 판',192,350,28,'#64D2FF');tx(c,'지나간 광자',340,345,26);tx(c,'45° 판',520,350,28,'#64D2FF');
  tx(c,'45° 판을 몇 개가 지날까?',320,460,32,'#FFD60A')});

/* g · 1분 상자 맞히기 */
var GN=['45° 상자','섞은 상자','135° 상자'],best=0;
function ring0(c,x,y,w,h,col){c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.roundRect(x,y,w,h,20);c.stroke()}
function newBox(S){S.who=Math.random()*3|0;S.r=[];for(var i=0;i<100;i++)S.r.push(Math.random());S.on=false;S.miss=false}
lab('sc-qg',{init:function(){var S={deg:0,score:0,left:60,run:false,msg:'',g:null,h:'',round:1,lock:qNoTry()};newBox(S);return S},
  grab:function(S,x,y){if(S.lock||S.left<=0)return false;if(near(x,y,190,450,170)&&y<600){S.h='k';return true}
    if(y>640){var i=Math.floor((x-30)/360);if(i>=0&&i<3){S.h='c';S.g={i:i,x:x,y:y};return true}}return false},
  drag:function(S,x,y){if(S.h==='c'){if(S.g){S.g.x=x;S.g.y=y}return}var d=Math.round((Math.atan2(x-190,-(y-450))/RAD+360)%180);[0,45,90,135,180].forEach(function(v){if(Math.abs(d-v)<=4)d=v});S.deg=d%180;S.on=true;S.run=true},
  drop:function(S){var g=S.g;S.g=null;if(S.h!=='c'||!g||S.left<=0)return;if(!(g.x<380&&g.y<330))return;
    if(!S.on){S.msg='먼저 판을 돌려 검사해요';return}
    if(g.i===S.who){if(!S.miss)S.score++;S.msg='정답! 새 상자예요. 판을 다시 돌려요';S.round++;newBox(S);S.run=true}else{S.miss=true;S.score=Math.max(0,S.score-1);S.msg='아니에요 (−1점). 다른 각도로도 확인해요'}},
  draw:function(c,S,t,dt){
    if(S.lock){qLock(c);return}
    if(S.run&&S.left>0){S.left=Math.max(0,S.left-dt);if(S.left<=0){best=Math.max(best,S.score);qRec('q3box',S.score,S.score+'상자')}}
    if(S.left<=0)guide(c,'끝! 1분 동안 '+S.score+'상자','우리 화면 최고 기록: '+best+'상자','「처음으로」를 누르면 다시 도전');
    else guide(c,'① 판을 돌려 검사하고 ② 이름표를 끌어 상자에 놓아요',S.msg||'어느 각도로 보면 세 상자가 다르게 보일까요?',S.run?'상자가 바뀔 때마다 판을 다시 돌려요':'판을 처음 돌리면 1분이 시작돼요');
    box(c,100,180,180,140,'#2c2410',20);tx(c,'?',190,285,100,'#FFD60A');tx(c,S.round+'번째',335,260,28,'#d2d9e4');
    plate(c,190,450,100,S.deg);var kx=190+Math.sin(S.deg*RAD)*100,ky=450-Math.cos(S.deg*RAD)*100;dot(c,kx,ky,30,'#64D2FF');ring(c,kx,ky,30,'#fff',4);tx(c,'↻',kx,ky+12,34,'#000');tx(c,'판 '+S.deg+'°',190,598,40);
    var p=S.who===1?.5:pass(S.who===0?45:135,S.deg),k=0;
    for(var i=0;i<100;i++){var lit=S.on&&S.r[i]<p;if(lit)k++;dot(c,440+(i%10)*30,200+Math.floor(i/10)*30,11,lit?'#FFD60A':'#263041')}
    tx(c,S.on?'100개 중 '+k+'개 통과':'판을 돌리면 보내요',575,540,34,S.on?'#FFD60A':'#8e8e93');
    box(c,790,178,314,330,'#111a26',18);tx(c,'남은 시간',947,224,30,'#8e8e93');tx(c,Math.ceil(S.left)+'초',947,305,80,S.left<10?'#ff6b60':'#fff');tx(c,'맞힌 상자',947,372,30,'#8e8e93');tx(c,S.score,947,460,88,'#30D158');
    GN.forEach(function(s,i){var x=30+i*360,drag=S.g&&S.g.i===i,cx=drag?S.g.x-170:x,cy=drag?S.g.y-40:645;box(c,cx,cy,340,84,'#1c2635',20);ring0(c,cx,cy,340,84,'#2997ff');tx(c,s,cx+170,cy+56,40)});
    note(c,'이름표를 위의 「?」 상자까지 끌어요 · 모의실험')},
  done:function(S){return S.score>=3||S.left<=0}});

/* e · 카드를 끌어 문장 완성 */
var EQ=[{y:190,head:'45° 광자는',o:['세로·가로 중 하나인데 모르는 것','세로·가로 기준으로 나눠 볼 수 있는 한 상태','둘로 쪼개진 광자'],a:1,h:'섞은 상자와 45° 판 결과가 같았나요?'},
        {y:330,head:'왜냐하면',o:['세로 판에서 절반만 지나서','눈에 보이지 않아서','45° 판에서 섞은 것과 달라서'],a:2,h:'두 상자가 달라 보인 판은?'}];
lab('sc-qe',{init:function(){return {k:0,g:null,msg:''}},
  grab:function(S,x,y){if(S.k>1)return false;var i=Math.floor((y-478)/90);if(i<0||i>2)return false;S.g={i:i,x:x,y:y};return true},
  drag:function(S,x,y){if(S.g){S.g.x=x;S.g.y=y}},
  drop:function(S){var g=S.g;S.g=null;if(!g)return;var q=EQ[S.k];if(Math.abs(g.y-(q.y+55))>80)return;if(g.i===q.a){S.k++;S.msg=''}else S.msg='힌트: '+q.h},
  draw:function(c,S){
    if(S.k>1)guide(c,'완성! 이제 짝에게 소리 내어 설명해 봐요','「동전처럼 모르는 것과 무엇이 달랐는지」를 넣어 말해요');
    else guide(c,'알맞은 카드를 빈칸으로 끌어 올려요',S.msg||'두 빈칸을 차례로 채워 설명을 만들어요');
    EQ.forEach(function(q,k){tx(c,q.head,40,q.y+66,38,'#FFD60A','left');
      if(k<S.k){box(c,280,q.y+10,810,90,'#1d4a2a',18);tx(c,q.o[q.a],685,q.y+68,36)}else{c.setLineDash([12,10]);ring0(c,280,q.y+10,810,90,k===S.k?'#2997ff':'#48484a');c.setLineDash([]);tx(c,k===S.k?'여기에 놓아요':'',685,q.y+66,30,'#2997ff')}});
    if(S.k<2)EQ[S.k].o.forEach(function(s,i){var d=S.g&&S.g.i===i,x=d?S.g.x-450:110,y=d?S.g.y-39:478+i*90;box(c,x,y,900,78,'#1c2635',16);ring0(c,x,y,900,78,'#2997ff');tx(c,'☰',x+40,y+52,32,'#64D2FF');tx(c,s,x+450,y+52,36)})},
  done:function(S){return S.k>1}});

/* 표지: 컵 속 동전과 날아가는 45° 광자 */
function cover(c,t){var g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#08111e');g.addColorStop(1,'#04070c');c.fillStyle=g;c.fillRect(0,0,1920,1080);
  var wob=Math.sin(t*9)*14*(Math.sin(t*1.3)>0?1:0);table(c,1360,500,1.05);cup(c,1360+wob,500,1.05);
  tx(c,'?',1360+wob,420,120,'#ffe3d6');
  var x=1780+Math.sin(t*.9)*24,y=330+Math.sin(t*1.7)*40;for(var i=1;i<6;i++)dot(c,x-i*40,y+i*14,12-i*2,'rgba(255,214,10,.3)');photon(c,x,y,45,92)}
/* 정리 카드 */
var END=[
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var up=(t%3)>1.5;table(c,236,222,.6);if(up)flat(c,236,219,54,true);cup(c,236,222-(up?98:0),.6)},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var p=Math.min(1,(t%2.4)/1.4);tx(c,'45° 광자',90,95,32);bar(c,185,62,260,p*1000,1000);tx(c,'섞은 것',90,215,32);bar(c,185,182,260,p*500,1000,'#d2d9e4')},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);plate(c,236,150,80,0);var u=(t%2)/2,x=40+392*u;photon(c,x,150,x<236?45:0,38)}];

(function(){
  function anim(id,fn){var rf=0,t0=0;function lp(ts){if(!t0)t0=ts;fn((ts-t0)/1000);rf=requestAnimationFrame(lp)}
    reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
  var cc=hi(document.getElementById('coverCv'),1920,1080);anim('sc-cover',function(t){cover(cc,t)});
  var cs=$$('#sc-end canvas.endc').map(function(e){return hi(e,472,300)});
  anim('sc-end',function(t){cs.forEach(function(c,i){END[i](c,472,300,t)})});
})();
