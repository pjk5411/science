/* 양자역학 3장 · 중첩 · jaeverse 과학 박재국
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

/* w · 북동쪽 걷기 (비유) */
var CX=230,CY=520,CR=300;
lab('sc-qw',{init:function(){return {deg:45,got:{},T:{}}},
  act:function(a,S){S.got[a]=1;S.T[a]=0;if(a==='ne')S.deg=45},
  grab:function(S,x,y){return x<CX+CR+60&&y>CY-CR-60&&x>40&&y<CY+60},
  drag:function(S,x,y){S.deg=Math.max(0,Math.min(90,Math.round(Math.atan2(x-CX+1e-6,CY-y)/RAD)))},
  draw:function(c,S,t,dt){
    var a=S.deg*RAD,hx=CX+Math.sin(a)*CR,hy=CY-Math.cos(a)*CR;
    ln(c,CX,CY,CX,CY-CR-40,'#8e8e93',3);ln(c,CX,CY,CX+CR+40,CY,'#8e8e93',3);tx(c,'북',CX,CY-CR-60,40);tx(c,'동',CX+CR+80,CY+14,40);
    c.setLineDash([9,9]);ln(c,hx,hy,CX,hy,'#64D2FF',3);ln(c,hx,hy,hx,CY,'#FF9F0A',3);c.setLineDash([]);
    ln(c,CX,CY,CX,hy,'#64D2FF',14);ln(c,CX,CY,hx,CY,'#FF9F0A',14);ln(c,CX,CY,hx,hy,'#FFD60A',10);dot(c,hx,hy,30,'#FFD60A');tx(c,'↻',hx,hy+12,34,'#000');
    tx(c,'파랑 = 북의 몫',50,610,34,'#64D2FF','left');tx(c,'주황 = 동의 몫',50,660,34,'#FF9F0A','left');tx(c,'노란 점을 끌어요',50,70,34,'#FFD60A','left');
    [['ne','북동쪽으로 걷기',470],['zig','번갈아 걷기',780]].forEach(function(k){var x=k[2];box(c,x,100,300,560,'#111a26',16);tx(c,k[1],x+150,155,34);
      if(!S.got[k[0]]){tx(c,'눌러 보기 전',x+150,400,32,'#636366');return}
      S.T[k[0]]+=dt;var p=Math.min(1,S.T[k[0]]/2.4),sx=x+40,sy=600,L=220,px=sx,py=sy;c.strokeStyle='#FFD60A';c.lineWidth=8;c.lineJoin='round';c.beginPath();c.moveTo(sx,sy);
      if(k[0]==='ne'){px=sx+L*p;py=sy-L*p*1.0;c.lineTo(px,py)}
      else{var n=8*p;for(var i=1;i<=Math.ceil(n);i++){var f=Math.min(1,n-(i-1)),dx=i%2?0:L/4*f,dy=i%2?-L/4*f:0;px+=dx;py+=dy;c.lineTo(px,py)}}
      c.stroke();dot(c,px,py,22,'#30D158');ln(c,sx+L,sy-L-22,sx+L,sy-L+22,'#fff',4);ln(c,sx+L-22,sy-L,sx+L+22,sy-L,'#fff',4);
      if(p>=1)wrap(c,k[0]==='ne'?['늘 비스듬히','한 방향']:['북, 동, 북, 동…','방향이 바뀜'],x+150,230,34,'#d2d9e4')});
    note(c,'비유: 45° 흔들림도 이렇게 「몫」으로 생각해요')},
  done:function(S){return S.got.ne&&S.got.zig&&S.T.zig>2.4}});

/* a · 45° 광자 → 세로 판 */
lab('sc-qa',{init:function(){return {p:-1,ok:false,log:[],k:null,n:0}},
  act:function(a,S){if(a==='one'){if(S.p<0){S.p=0;S.ok=Math.random()<.5}}else{S.k=cnt(1000,.5);S.n=0}},
  draw:function(c,S,t,dt){
    var Y=220,PX=560;
    tx(c,'45° 광자',150,Y+130,34);photon(c,150,Y,45,60);plate(c,PX,Y,120,0);tx(c,'세로 판',PX,Y+180,34,'#64D2FF');box(c,900,Y-80,170,160,'#2c2c2e',18);tx(c,'검출기',985,Y+135,34);
    if(S.p>=0){S.p+=dt;var u=S.p/.8;
      if(u<1)photon(c,230+(PX-230)*u,Y,45,34);
      else if(S.ok){var v=(S.p-.8)/.6;if(v<1)photon(c,PX+(985-PX)*v,Y,0,34);else{dot(c,985,Y,46,'#30D158');tx(c,'통과',985,Y+14,38,'#000')}}
      else{tx(c,'막힘!',760,Y+14,54,'#ff6b60');ring(c,PX,Y,30+(S.p-.8)*90,'#ff6b60',5)}
      if(S.p>1.6){S.log.push(S.ok);if(S.log.length>10)S.log.shift();S.p=-1}}
    tx(c,'하나씩 보낸 기록',40,460,34,'#d2d9e4','left');
    for(var i=0;i<10;i++){var x=40+i*105,v=S.log[i];box(c,x,480,96,76,v===undefined?'#111a26':v?'#1d4a2a':'#4a2222',12);if(v!==undefined)tx(c,v?'통과':'막힘',x+48,530,32)}
    box(c,30,590,1060,120,'#111a26',16);tx(c,'1000개',120,664,36);
    if(S.k!==null){S.n=Math.min(1,S.n+dt/1.4);var m=Math.round(S.k*S.n);bar(c,230,630,620,m,1000);tx(c,'통과 '+m+'개',1070,664,36,'#FFD60A','right')}else tx(c,'눌러 보기 전',600,664,32,'#636366');
    note(c,'광자 속 화살표 = 마주 본 흔들림 방향 (모형)')},
  done:function(S){return S.k!==null&&S.n>=1}});

/* m · 45° 상자와 섞은 상자 (세로 판) */
function crate(c,x,y,mix){box(c,x,y,230,150,'#2c2410',18);for(var i=0;i<6;i++){var px=x+45+(i%3)*70,py=y+45+Math.floor(i/3)*62;photon(c,px,py,mix?[0,90,90,0,0,90][i]:45,26)}}
lab('sc-qm',{init:function(){return {r:{}}},
  act:function(a,S){S.r[a]={k:cnt(1000,.5),n:0}},
  draw:function(c,S,t,dt){
    [['p','45° 상자','45° 광자 1000개',false],['x','섞은 상자','세로·가로 무작위 반반',true]].forEach(function(k,i){
      var y=40+i*350,o=S.r[k[0]];box(c,20,y,1080,320,'#111a26',18);tx(c,k[1],165,y+60,40);crate(c,50,y+85,k[3]);tx(c,k[2],165,y+285,30,'#d2d9e4');
      plate(c,420,y+150,86,0);tx(c,'세로 판',420,y+285,32,'#64D2FF');
      if(!o){tx(c,'눌러 보기 전',800,y+170,36,'#636366');return}
      o.n=Math.min(1,o.n+dt/1.6);var m=Math.round(o.k*o.n);tx(c,'통과',560,y+90,34,'#d2d9e4','left');tx(c,m+'개',1060,y+105,66,'#FFD60A','right');bar(c,560,y+150,500,m,1000)});
    note(c,'양자역학 예측대로 만든 모의실험')},
  done:function(S){return !!(S.r.p&&S.r.x&&S.r.p.n>=1&&S.r.x.n>=1)}});

/* t · 판 돌리기 */
var DX=200,DY=300,DR=120;
lab('sc-qt',{init:function(){return {deg:0,rows:[]}},
  act:function(a,S){if(a==='to45'){S.deg=45;return}var d=S.deg;S.rows=S.rows.filter(function(r){return r.d!==d});S.rows.push({d:d,p:cnt(1000,pass(45,d)),x:cnt(1000,.5),n:0});if(S.rows.length>4)S.rows.shift()},
  grab:function(S,x,y){var r=Math.hypot(x-DX,y-DY);return r<DR+80},
  drag:function(S,x,y){var d=Math.round((Math.atan2(x-DX,-(y-DY))/RAD+360)%180);[0,45,90,135,180].forEach(function(v){if(Math.abs(d-v)<=4)d=v});S.deg=d%180},
  draw:function(c,S,t,dt){
    plate(c,DX,DY,DR,S.deg);var kx=DX+Math.sin(S.deg*RAD)*DR,ky=DY-Math.cos(S.deg*RAD)*DR;dot(c,kx,ky,34,'#64D2FF');ring(c,kx,ky,34,'#fff',4);tx(c,'↻',kx,ky+13,38,'#000');
    tx(c,'파란 점을 돌려요',DX,100,34,'#64D2FF');tx(c,'판 각도',DX,500,34,'#d2d9e4');tx(c,S.deg+'°',DX,590,84);
    tx(c,'판 각도',470,70,32,'#d2d9e4');tx(c,'45° 상자',660,70,34,'#FFD60A');tx(c,'섞은 상자',920,70,34,'#d2d9e4');tx(c,'1000개 중 통과한 수',790,112,28,'#8e8e93');
    for(var i=0;i<4;i++){var y=135+i*145,o=S.rows[i];box(c,410,y,680,130,'#111a26',14);if(!o){if(!i)tx(c,'「이 각도로 보내기」를 눌러요',750,y+80,32,'#636366');continue}
      o.n=Math.min(1,o.n+dt/1.2);var p=Math.round(o.p*o.n),x=Math.round(o.x*o.n);
      tx(c,o.d+'°',470,y+82,44);tx(c,p+'개',660,y+62,48,'#FFD60A');bar(c,545,y+78,230,p,1000);tx(c,x+'개',920,y+62,48);bar(c,805,y+78,230,x,1000,'#d2d9e4')}
    note(c,'이상적인 편광판 기준 모의실험')},
  done:function(S){return S.rows.some(function(r){return r.d===45&&r.n>=1})}});

/* n · 중첩이 아닌 것 세 가지 */
var NQ=[['q1','번갈아 바뀌는 중일까?','아니에요','바뀌는 중이면 45° 판을','전부 지날 수 없어요'],
        ['q2','둘로 쪼개진 걸까?','아니에요','검출기에는 언제나','광자 1개가 통째로 와요'],
        ['q3','몰래 세로·가로였을까?','아니에요','그랬다면 섞은 상자처럼','45° 판에서 절반이어야 해요']];
lab('sc-qn',{init:function(){return {got:{}}},
  act:function(a,S){S.got[a]=1},
  draw:function(c,S,t,dt){
    var X=200,Y=250,r=150;ring(c,X,Y,r+20,'#48484a',3);osc(c,X,Y,45,r*2,'#FFD60A',10);
    var all=NQ.every(function(q){return S.got[q[0]]});
    if(all){c.setLineDash([10,9]);ln(c,X-106,Y+106,X-106,Y-106,'#64D2FF',6);ln(c,X-106,Y+106,X+106,Y+106,'#FF9F0A',6);c.setLineDash([]);
      tx(c,'파랑 = 세로 몫',X,520,36,'#64D2FF');tx(c,'주황 = 가로 몫',X,575,36,'#FF9F0A');tx(c,'중첩',X,660,64,'#FFD60A')}
    else tx(c,'45° 광자의 정체는?',X,500,36,'#d2d9e4');
    NQ.forEach(function(q,i){var y=30+i*235;box(c,410,y,690,215,'#111a26',18);tx(c,q[1],440,y+55,38,'#fff','left');
      if(!S.got[q[0]]){tx(c,'눌러 확인해요',755,y+140,32,'#636366');return}
      tx(c,q[2],440,y+105,38,'#ff6b60','left');tx(c,q[3],440,y+152,32,'#d2d9e4','left');tx(c,q[4],440,y+193,32,'#d2d9e4','left')});
    note(c,'광자 속 화살표 = 마주 본 흔들림 방향 (모형)')},
  done:function(S){return NQ.every(function(q){return S.got[q[0]]})}});

/* r · 재면 상태가 바뀐다 */
lab('sc-qr',{init:function(){return {r:{}}},
  act:function(a,S){var v=a==='yes'?cnt(1000,.5):1000;S.r[a]={v:v,k:a==='yes'?cnt(v,.5):1000,T:0}},
  draw:function(c,S,t,dt){
    [['no','45° 판만'],['yes','세로 판 → 45° 판']].forEach(function(k,i){var y=30+i*355,o=S.r[k[0]],yes=k[0]==='yes';box(c,20,y,1080,335,'#111a26',18);tx(c,k[1],50,y+55,40,'#fff','left');
      var Y=y+170;photon(c,100,Y,45,46);tx(c,'1000개',100,Y+100,32);
      if(yes){plate(c,360,Y,74,0);tx(c,'세로 판',360,Y+125,30,'#64D2FF')}
      plate(c,700,Y,74,45);tx(c,'45° 판',700,Y+125,30,'#64D2FF');
      if(!o){tx(c,'눌러 보기 전',940,Y+12,34,'#636366');return}
      o.T+=dt;var u=(o.T*.9)%1.0,x=170+820*u,d=45,show=true;if(yes&&x>360){d=0}if(x>700)d=45;
      if(o.T<2.4)photon(c,x,Y,d,26);
      if(yes&&o.T>.6){tx(c,o.v+'개',530,Y-62,44,'#d2d9e4');tx(c,'통과',530,Y-20,28,'#8e8e93')}
      if(o.T>1.3){tx(c,o.k+'개',940,Y+10,62,'#FFD60A');tx(c,'마지막 통과',940,Y+62,30,'#d2d9e4')}});
    note(c,'이상적인 편광판 기준 모의실험')},
  done:function(S){return !!(S.r.no&&S.r.yes&&S.r.no.T>1.4&&S.r.yes.T>1.4)}});

/* g · 상자 맞히기 */
var GB=[['45° 상자',function(d){return pass(45,d)}],['섞은 상자',function(){return .5}],['135° 상자',function(d){return pass(135,d)}]];
lab('sc-qg',{init:function(){return {who:Math.random()*3|0,tests:[],pick:-1,ok:0,used:0,round:1,last:[]}},
  act:function(a,S){
    if(a==='next'){var w=S.who;S.last=[(w+1)%3,(w+2)%3];S.who=S.last[Math.random()*2|0];S.tests=[];S.pick=-1;S.round++;return}
    if(S.pick>=0&&S.pick===S.who)return;var d=a==='g45'?45:0;S.tests.push({d:d,k:cnt(100,GB[S.who][1](d))});S.used++;if(S.tests.length>3)S.tests.shift()},
  drag:function(){},
  grab:function(S,x,y){if(y>520&&y<660&&S.tests.length&&S.pick!==S.who){var i=Math.floor((x-30)/360);if(i>=0&&i<3){S.pick=i;if(i===S.who)S.ok++}}return false},
  draw:function(c,S,t,dt){
    box(c,40,50,230,230,'#2c2410',22);tx(c,'?',155,215,150,'#FFD60A');tx(c,S.round+'번째 상자',155,330,34);
    tx(c,'검사 결과 (100개 중 통과)',690,60,34,'#d2d9e4');
    for(var i=0;i<3;i++){var y=90+i*92,o=S.tests[i];box(c,300,y,790,80,'#111a26',14);if(!o){if(!i)tx(c,'검사 버튼을 눌러요',695,y+52,32,'#636366');continue}
      tx(c,o.d?'45° 판':'세로 판',390,y+53,34,'#64D2FF');bar(c,490,y+20,430,o.k,100);tx(c,o.k+'개',1070,y+55,44,'#FFD60A','right')}
    tx(c,'이 상자는 무엇일까요? 눌러서 고르세요',560,480,38);
    GB.forEach(function(g,i){var x=30+i*360,me=S.pick===i,right=me&&i===S.who;box(c,x,520,340,140,right?'#1d4a2a':me?'#4a2222':'#1c2635',20);ring0(c,x,520,340,140,S.tests.length?'#2997ff':'#48484a');tx(c,g[0],x+170,605,44,S.tests.length?'#fff':'#636366')});
    if(S.pick>=0)tx(c,S.pick===S.who?'맞았어요! 「새 상자」를 눌러요':'다시! 판마다 결과가 어떻게 다를까요?',560,715,36,S.pick===S.who?'#30D158':'#FF9F0A');
    tx(c,'맞힘 '+S.ok+'개',155,385,34,'#30D158');tx(c,'검사 '+S.used+'번',155,430,30,'#d2d9e4');
    note(c,'양자역학 예측대로 만든 모의실험')},
  done:function(S){return S.ok>=3}});
function ring0(c,x,y,w,h,col){c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.roundRect(x,y,w,h,20);c.stroke()}

/* e · 내 말로 */
var EQ=[{q:'① 45° 광자는 …',y:30,o:['세로·가로 중 하나인데 모름','세로·가로 몫을 가진 한 상태','둘로 쪼개진 광자'],a:1,h:'섞은 상자와 결과가 같았나요?'},
        {q:'② 왜냐하면 …',y:390,o:['세로 판에서 절반만 지나서','눈에 안 보여서','45° 판에서 섞은 것과 달라서'],a:2,h:'어떤 판에서 차이가 났나요?'}];
lab('sc-qe',{init:function(){return {p:[-1,-1]}},
  act:function(){},drag:function(){},
  grab:function(S,x,y){EQ.forEach(function(q,k){if(k&&S.p[0]!==EQ[0].a)return;q.o.forEach(function(s,i){var yy=q.y+70+i*88;if(y>yy&&y<yy+78&&S.p[k]!==q.a)S.p[k]=i})});return false},
  draw:function(c,S,t,dt){
    EQ.forEach(function(q,k){tx(c,q.q,40,q.y+45,42,'#FFD60A','left');if(k&&S.p[0]!==EQ[0].a){tx(c,'①을 먼저 골라요',560,q.y+200,34,'#636366');return}
      q.o.forEach(function(s,i){var y=q.y+70+i*88,me=S.p[k]===i,ok=me&&i===q.a;box(c,30,y,1060,78,ok?'#1d4a2a':me?'#4a2222':'#1c2635',16);ring0(c,30,y,1060,78,'#2997ff');tx(c,(ok?'✓ ':me?'✗ ':'')+s,560,y+53,40)});
      if(S.p[k]>=0&&S.p[k]!==q.a)tx(c,'힌트: '+q.h,1085,q.y+45,32,'#FF9F0A','right')})},
  done:function(S){return S.p[0]===EQ[0].a&&S.p[1]===EQ[1].a}});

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
