/* 양자역학 10차시 · 빛과 편광 · jaeverse 과학 박재국
   화살표는 흔들림(전기장) 방향을 나타낸 모형. 숫자는 이상적인 편광판 기준. */
var RAD=Math.PI/180;
function ln(c,x1,y1,x2,y2,col,w){c.strokeStyle=col;c.lineWidth=w||3;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
/* 양쪽 화살표: deg 0 = 위아래, 90 = 좌우 */
function osc(c,x,y,deg,len,col,w){var dx=Math.sin(deg*RAD)*len/2,dy=-Math.cos(deg*RAD)*len/2;ln(c,x-dx,y-dy,x+dx,y+dy,col,w||4);
  [1,-1].forEach(function(s){var ex=x+dx*s,ey=y+dy*s,a=Math.atan2(dy*s,dx*s),h=Math.min(18,Math.max(7,len*.14));
    ln(c,ex,ey,ex-Math.cos(a-.5)*h,ey-Math.sin(a-.5)*h,col,w||4);ln(c,ex,ey,ex-Math.cos(a+.5)*h,ey-Math.sin(a+.5)*h,col,w||4)})}
/* 옆에서 비스듬히 본 투영: 가로 흔들림은 화면 안쪽 방향이라 비스듬히 그린다(진행 방향과 겹치면 안 됨) */
var KX=.5,KY=.4;
function oscS(c,x,y,deg,len,col,w){var h=Math.sin(deg*RAD)*len/2,v=Math.cos(deg*RAD)*len/2,dx=h*KX,dy=h*KY-v,a=Math.atan2(dy,dx),hd=Math.min(18,Math.max(7,len*.14));
  ln(c,x-dx,y-dy,x+dx,y+dy,col,w||4);[1,-1].forEach(function(s){var ex=x+dx*s,ey=y+dy*s,b=a+(s<0?Math.PI:0);
    ln(c,ex,ey,ex-Math.cos(b-.5)*hd,ey-Math.sin(b-.5)*hd,col,w||4);ln(c,ex,ey,ex-Math.cos(b+.5)*hd,ey-Math.sin(b+.5)*hd,col,w||4)})}
function mixedS(c,x,y,t,len,col){for(var i=0;i<6;i++){var a=i*30+((Math.floor(t*6)*37+i*11)%17);oscS(c,x,y,a,len,col||'#FFD60A',3)}}
/* 편광판: 둥근 판 + 통과축(줄무늬 방향). front=true 는 정면에서 본 모습 */
function plate(c,x,y,r,deg,col,front){c.save();c.translate(x,y);if(!front)c.transform(KX,KY,0,1,0,0);
  c.fillStyle='rgba(150,170,200,.20)';c.beginPath();c.arc(0,0,r,0,TAU);c.fill();c.save();c.clip();c.rotate(deg*RAD);
  for(var i=-r;i<=r;i+=r/4)ln(c,i,-r,i,r,'rgba(210,225,245,.45)',3);ln(c,0,-r,0,r,col||'#FFD60A',8);c.restore();
  c.strokeStyle='#c7d0dd';c.lineWidth=5;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke();c.restore()}
function spot(c,x,y,r,I,col){box(c,x-r-10,y-r-10,2*r+20,2*r+20,'#05070a',12);if(I>.004){c.globalAlpha=Math.min(1,I);dot(c,x,y,r,col||'#FFE9A8');c.globalAlpha=1}
  c.strokeStyle='#48484a';c.lineWidth=2;c.strokeRect(x-r-10,y-r-10,2*r+20,2*r+20)}
/* 여러 방향이 섞인 빛 */
function mixed(c,x,y,t,len,col){for(var i=0;i<6;i++){var a=i*30+((Math.floor(t*6)*37+i*11)%17);osc(c,x,y,a,len,col||'#FFD60A',3)}}

/* 휴대전화 + 편광 렌즈: a = 렌즈를 돌린 각 */
function phone(c,x,y,w,h){box(c,x,y,w,h,'#3a3a3c',w*.13);var g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#64D2FF');g.addColorStop(.5,'#BF5AF2');g.addColorStop(1,'#FF9F0A');
  box(c,x+w*.06,y+h*.05,w*.88,h*.9,g,w*.08);box(c,x+w*.38,y+h*.065,w*.24,h*.022,'#1c1c1e',8)}
function lens(c,x,y,r,a){var I=Math.pow(Math.cos((a-35)*RAD),2);c.save();c.translate(x,y);c.rotate(a*RAD);
  c.beginPath();c.ellipse(0,0,r*1.15,r*.85,0,0,TAU);c.fillStyle='rgba(8,10,16,'+(.18+.8*(1-I))+')';c.fill();c.lineWidth=r*.12;c.strokeStyle='#d8dee9';c.stroke();
  ln(c,r*1.15,0,r*1.55,-r*.12,'#d8dee9',r*.1);c.restore()}

/* 2 · 익숙한 경험 */
lab('sc-q2',{init:function(){return {got:{},T:{}}},
  act:function(a,S){S.got[a]=1;S.T[a]=S.T[a]||0},
  draw:function(c,S,t,dt){
    [['phone','폰 화면 + 선글라스'],['water','낚시용 선글라스'],['movie','3D 영화 안경']].forEach(function(k,i){
      var x=30+i*360,w=340,cx=x+w/2;box(c,x,40,w,660,'#111a26',14);tx(c,k[1],cx,88,28);
      if(!S.got[k[0]]){tx(c,'?',cx,400,90,'#48484a');return}
      if(k[0]==='phone'){phone(c,cx-95,150,190,400);var a=(Math.sin(t*.9-1.57)+1)*65;lens(c,cx,330,78,a);tx(c,'어떤 각도에선 어두워져요',cx,620,26,'#FFD60A');tx(c,'(안 그런 폰도 있어요)',cx,660,21,'#8e8e93')}
      else if(k[0]==='water'){var on=(t%4)>2;box(c,x+20,130,w-40,450,'#123a5c',12);
        for(var r=0;r<6;r++){ln(c,x+40,330+r*42,x+w-40,330+r*42,'rgba(100,170,220,.45)',4)}
        c.fillStyle='#FF9F0A';c.beginPath();c.ellipse(cx+Math.sin(t)*30,460,52,22,0,0,TAU);c.fill();c.beginPath();var fx=cx+Math.sin(t)*30-48;c.moveTo(fx,460);c.lineTo(fx-30,438);c.lineTo(fx-30,482);c.fill();dot(c,cx+Math.sin(t)*30+28,453,5,'#111');
        c.globalAlpha=on?.08:.85;for(var g=0;g<14;g++){c.fillStyle='#fff';c.beginPath();c.ellipse(x+60+(g*67%230),360+(g*53%200),30,4,0,0,TAU);c.fill()}c.globalAlpha=1;
        tx(c,on?'선글라스를 쓰면':'맨눈으로 보면',cx,180,28,on?'#FFD60A':'#fff');tx(c,on?'물 번쩍임이 줄어요':'물이 번쩍거려요',cx,620,26,'#FFD60A')}
      else{box(c,x+20,130,w-40,200,'#05070a',8);tx(c,'영화 화면',cx,160,22,'#8e8e93');
        dot(c,cx-24+Math.sin(t*2)*4,240,42,'rgba(255,90,90,.75)');dot(c,cx+24-Math.sin(t*2)*4,240,42,'rgba(90,180,255,.75)');
        [[-1,'왼눈 그림','#ff6b6b'],[1,'오른눈 그림','#5ac8fa']].forEach(function(e){var ex=cx+e[0]*72;
          box(c,ex-64,420,128,92,'rgba(150,170,200,.25)',30);c.strokeStyle='#d8dee9';c.lineWidth=6;c.beginPath();c.roundRect(ex-64,420,128,92,30);c.stroke();tx(c,e[1],ex,560,22,e[2]);
          ln(c,cx+e[0]*24,290,ex,405,e[2],3)});ln(c,cx-8,450,cx+8,450,'#d8dee9',6);
        tx(c,'두 눈에 다른 빛이 와요',cx,620,26,'#FFD60A');tx(c,'(편광을 쓰는 방식)',cx,660,21,'#8e8e93')}});
    note(c,'그림으로 나타낸 모형이에요')},
  done:function(S){return !!(S.got.phone&&S.got.water&&S.got.movie)}});

/* 3 · 줄 흔들기 */
lab('sc-q3',{init:function(){return {deg:null,T:0,got:{}}},
  act:function(a,S){S.deg=a==='v'?0:a==='h'?90:45;S.T=0;S.got[a]=1},
  drag:function(S,x,y){var dx=x-930,dy=y-390;if(Math.hypot(dx,dy)>190)return;if(S.deg===null)S.T=0;S.deg=Math.round(((Math.atan2(dx,-dy)/RAD)+180)%180)},
  draw:function(c,S,t,dt){
    var X0=90,Y=390,L=560,on=S.deg!==null;if(on)S.T+=dt;
    tx(c,'옆에서 비스듬히 본 줄',380,70,28,'#d2d9e4');tx(c,'줄 끝에서 마주 보면',930,190,26,'#d2d9e4');
    ln(c,X0,Y,X0+L,Y,'#3a3a3c',2);
    var front=S.T*260,A=on?110:0,dv=on?Math.cos(S.deg*RAD):0,dh=on?Math.sin(S.deg*RAD):0,end=0;
    c.strokeStyle='#FF9F0A';c.lineWidth=9;c.lineJoin='round';c.beginPath();
    for(var s=0;s<=L;s+=6){var u=s<front?A*Math.sin((front-s)/260*TAU*.9):0,x=X0+s+dh*u*.22,y=Y-dv*u+dh*u*.45;s?c.lineTo(x,y):c.moveTo(x,y);if(s>=L-6)end=u}
    c.stroke();
    var hu=A*Math.sin(front/260*TAU*.9);box(c,X0-38+dh*hu*.22,Y-dv*hu+dh*hu*.45-24,44,48,'#d8dee9',14);tx(c,'손',X0-16+dh*hu*.22,Y-dv*hu+dh*hu*.45+62,24);
    box(c,X0+L+4,Y-80,16,160,'#48484a',4);
    c.strokeStyle='#8e8e93';c.lineWidth=3;c.beginPath();c.arc(930,Y,160,0,TAU);c.stroke();
    if(on){c.setLineDash([8,10]);ln(c,930-dh*A,Y+dv*A,930+dh*A,Y-dv*A,'#FFD60A',3);c.setLineDash([]);dot(c,930+dh*end,Y-dv*end,18,'#FF9F0A');tx(c,'↻ 끌어서 방향 바꾸기',930,600,23,'#8e8e93')}
    else dot(c,930,Y,18,'#FF9F0A');
    note(c,'줄의 흔들림은 크게, 빠르기는 느리게 그렸어요')},
  done:function(S){return !!(S.got.v&&S.got.h)}});

/* 4 · 빛의 흔들림 방향 */
lab('sc-q4',{init:function(){return {src:null,T:0}},
  act:function(a,S){S.src=a;S.T=0},
  draw:function(c,S,t,dt){
    var on=!!S.src;if(on)S.T+=dt;var sun=S.src==='sun',X=190,Y=390;
    if(sun){dot(c,X,Y,70,'#FFD60A');for(var i=0;i<10;i++){var a=i*TAU/10+t*.2;ln(c,X+Math.cos(a)*88,Y+Math.sin(a)*88,X+Math.cos(a)*118,Y+Math.sin(a)*118,'#FFD60A',7)}}
    else{dot(c,X,Y-20,66,on?'#FFE9A8':'#3a3a3c');box(c,X-32,Y+40,64,62,'#8e8e93',10)}
    tx(c,sun?'햇빛':'전등',X,Y+170,28);
    if(on){var p=Math.min(1,S.T/.9);ln(c,X+130,Y,X+130+(620-X-130)*p,Y,'#FFD60A',8);
      if(p>=1){tx(c,'빛이 오는 쪽을 마주 본 모형',860,140,26,'#d2d9e4');c.strokeStyle='#8e8e93';c.lineWidth=3;c.beginPath();c.arc(860,Y,210,0,TAU);c.stroke();mixed(c,860,Y,S.T,360);tx(c,'↕ 흔들림 방향이 계속 마구 바뀌어요',860,660,24,'#FFD60A')}}
    else tx(c,'버튼을 눌러 빛을 켜 보세요',700,Y,28,'#8e8e93');
    note(c,'화살표는 눈에 보이는 것이 아니라 흔들림 방향을 나타낸 것 · 해는 직접 보지 않아요')},
  done:function(S){return !!S.src&&S.T>1.4}});

/* 5 · 편광판 */
lab('sc-q5',{init:function(){return {deg:null,T:0,got:{}}},
  act:function(a,S){S.deg=a==='ver'?0:90;S.T=0},
  draw:function(c,S,t,dt){
    var Y=330,on=S.deg!==null;if(on)S.T+=dt;
    box(c,40,Y-55,120,110,'#3a3a3c',16);tx(c,'전등',100,Y+10,28);
    var p=on?Math.min(1,S.T/1.6):0,head=160+940*p,col=on?'#FFD60A':'';
    if(on){ln(c,160,Y,Math.min(head,520),Y,'rgba(255,214,10,.8)',10);if(head>240)mixedS(c,240,Y,S.T,130);if(head>390)mixedS(c,390,Y,S.T+3,130)}
    plate(c,520,Y,170,on?S.deg:0);tx(c,on?(S.deg?'판: 가로':'판: 세로'):'편광판',520,Y+220,28);
    if(on&&head>520){ln(c,520,Y,head,Y,'rgba(255,214,10,.4)',10);[640,780,920].forEach(function(x){if(head>x)oscS(c,x,Y,S.deg,130+Math.sin(S.T*8+x)*8,'#FFD60A',5)});}
    tx(c,'판을 지나기 전',300,90,26,'#d2d9e4');tx(c,'지난 뒤',820,90,26,'#d2d9e4');
    if(on&&p>=1)S.got[S.deg?'h':'v']=1;
    [['v',0,'세로 판 지난 빛(정면)'],['h',90,'가로 판 지난 빛(정면)']].forEach(function(k,i){var x=80+i*520;box(c,x,600,440,110,'#05070a',12);tx(c,k[2],x+160,666,26,'#f5f5f7');if(S.got[k[0]])osc(c,x+370,655,k[1],80,'#FFD60A',6)});
    note(c,'굵은 줄 = 통과시키는 방향 · 가로(화면 안쪽)는 비스듬히 그려요')},
  done:function(S){return !!(S.got.v||S.got.h)}});

/* 6 · 두 장 돌리기: 아래의 둥근 손잡이를 잡고 돌린다 (a = 손잡이 각 0~360, 판의 축은 180°마다 같다) */
var DX=560,DY=585,DR=105;
lab('sc-q6',{init:function(){return {a:0,seen:false}},
  act:function(a,S){S.a=+a.slice(1)},
  grab:function(S,x,y){var d=Math.hypot(x-DX,y-DY);return d>30&&d<DR+75},
  drag:function(S,x,y){S.a=(Math.atan2(x-DX,-(y-DY))/RAD+360)%360},
  draw:function(c,S,t,dt){
    var Y=235,m=S.a%180,deg=Math.round(m>90?180-m:m),I=Math.pow(Math.cos(m*RAD),2);if(deg>=85)S.seen=true;
    box(c,30,Y-55,110,110,'#3a3a3c',16);tx(c,'전등',85,Y+10,28);
    ln(c,140,Y,330,Y,'rgba(255,214,10,.8)',10);mixedS(c,200,Y,t,100);
    plate(c,330,Y,140,0);ln(c,330,Y,640,Y,'rgba(255,214,10,.5)',10);oscS(c,480,Y,0,110,'#FFD60A',5);
    plate(c,640,Y,140,m,'#64D2FF');if(I>.004){c.globalAlpha=I;ln(c,640,Y,850,Y,'rgba(255,214,10,.7)',10);oscS(c,750,Y,m,100*Math.sqrt(I),'#64D2FF',5);c.globalAlpha=1}
    spot(c,960,Y,80,I);tx(c,'흰 화면',960,Y+135,26);
    tx(c,'첫째 판 (고정)',330,Y+190,26);tx(c,'둘째 판 (돌리는 판)',660,Y+190,26,'#64D2FF');
    plate(c,DX,DY,DR,m,'#64D2FF',true);
    var kx=DX+Math.sin(S.a*RAD)*DR,ky=DY-Math.cos(S.a*RAD)*DR;
    dot(c,kx,ky,30,'#64D2FF');c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.arc(kx,ky,30,0,TAU);c.stroke();tx(c,'↻',kx,ky+11,32,'#000');
    tx(c,'둘째 판 손잡이',230,570,30,'#64D2FF');tx(c,'파란 점을 잡고 돌려요',230,612,24,'#d2d9e4');
    tx(c,'두 판 사이 각',900,560,28,'#d2d9e4');tx(c,deg+'°',900,625,58);
    note(c,'이상적인 편광판 · 위의 판은 비스듬히, 손잡이의 판은 정면에서 본 모습')},
  done:function(S){return S.seen}});

/* 내 선글라스는? 기기를 돌린 모습 4가지를 줄로 쌓아 비교. th = 화면 빛의 흔들림 방향(0 = 위아래), 편광 선글라스는 위아래만 통과 */
var SG=[{k:'ta',n:'편광 선글라스',d:'태블릿의 예',th:0,pol:true},{k:'ph',n:'편광 선글라스',d:'휴대폰의 예',th:45,pol:true},{k:'tint',n:'색만 입힌 안경',d:'태블릿의 예',th:0,pol:false}];
var ROT=[[0,'바로'],[45,'45° 돌림'],[90,'90° 돌림'],[-45,'반대로 45°']];
lab('sc-qs',{init:function(){return {got:{}}},
  act:function(a,S){S.got[a]=1},
  draw:function(c,S,t,dt){
    tx(c,'기기를 돌린 모습',702,56,26,'#d2d9e4');
    ROT.forEach(function(r,i){tx(c,r[1],450+i*168,100,28)});
    SG.forEach(function(g,j){var y=130+j*196,on=S.got[g.k];box(c,20,y,1080,180,'#111a26',14);
      tx(c,g.n,44,y+52,28,'#fff','left');tx(c,g.d,44,y+90,24,'#8e8e93','left');
      if(!on){tx(c,'눌러 보기 전',702,y+100,28,'#48484a');return}
      tx(c,'화면 빛',62,y+140,22,'#8e8e93','left');osc(c,196,y+132,g.th,56,'#FFD60A',4);
      ROT.forEach(function(r,i){var x=450+i*168,I=g.pol?Math.pow(Math.cos((g.th+r[0])*RAD),2):.5,v=Math.round(I*100);
        c.save();c.translate(x,y+72);c.rotate(r[0]*RAD);box(c,-34,-52,68,104,'#3a3a3c',10);box(c,-28,-44,56,88,'#05070a',4);
        c.globalAlpha=I;box(c,-28,-44,56,88,'#FFE9A8',4);c.globalAlpha=1;box(c,-10,-50,20,4,'#1c1c1e',2);c.restore();
        tx(c,g.pol?String(v):'그대로',x,y+164,28,g.pol?'#FFD60A':'#d2d9e4')})});
    note(c,'밝기 숫자는 이상적인 편광판으로 계산한 예 (가장 밝을 때 100) · 기기마다 방향이 달라요')},
  done:function(S){return !!(S.got.ta&&S.got.ph&&S.got.tint)}});

/* 7 · 각도별 밝기 */
lab('sc-q7',{init:function(){return {got:{},at:{}}},
  act:function(a,S){S.got[a.slice(1)]=1},
  draw:function(c,S,t,dt){
    tx(c,'둘째 판 각도',40,70,26,'#d2d9e4','left');tx(c,'흰 화면',330,70,26,'#d2d9e4');tx(c,'밝기 (첫 판을 지난 빛 = 100)',740,70,26,'#d2d9e4');
    [0,30,45,60,90].forEach(function(d,i){var y=100+i*125,I=Math.pow(Math.cos(d*RAD),2);box(c,30,y,1060,112,'#111a26',12);
      tx(c,d+'°',90,y+70,34);plate(c,200,y+56,48,d,'#64D2FF',true);
      if(S.got[d]){box(c,270,y+10,120,92,'#05070a',8);if(I>.004){c.globalAlpha=I;dot(c,330,y+56,38,'#FFE9A8');c.globalAlpha=1}
        box(c,450,y+38,500,36,'#05070a',6);if(I>.004)box(c,450,y+38,500*I,36,'#FFD60A',6);tx(c,String(Math.round(I*100)),1020,y+68,34)}
      else tx(c,'눌러 보기 전',640,y+66,24,'#636366')});
    note(c,'이상적인 편광판 기준')},
  done:function(S){return Object.keys(S.got).length===5}});

/* 화살표 그림자 도구 (7-1 · 9-1 공통): 판의 통과 방향은 세로선, 화살표(길이 1)는 세로에서 th°만큼 기울어 있다 */
function arr(c,x1,y1,x2,y2,col,w){ln(c,x1,y1,x2,y2,col,w);var a=Math.atan2(y2-y1,x2-x1),h=Math.max(10,w*2.3);
  ln(c,x2,y2,x2-Math.cos(a-.45)*h,y2-Math.sin(a-.45)*h,col,w);ln(c,x2,y2,x2-Math.cos(a+.45)*h,y2-Math.sin(a+.45)*h,col,w)}
function shadowFig(c,th,cx,cy,R,lab){
  var sx=Math.sin(th*RAD),cs=Math.cos(th*RAD),tx0=cx+R*sx,ty0=cy-R*cs,py=cy-R*cs;
  ln(c,cx,cy+R*.25,cx,cy-R*1.12,'#64D2FF',4);tx(c,'판의 통과 방향',cx,cy-R*1.12-14,26,'#64D2FF');
  ln(c,cx-R*1.05,cy,cx+R*1.05,cy,'rgba(142,142,147,.35)',2);
  c.setLineDash([8,8]);ln(c,tx0,ty0,cx,py,'rgba(255,255,255,.55)',3);c.setLineDash([]);
  if(R*cs>3)ln(c,cx-10,cy,cx-10,py,'#30D158',10);
  arr(c,cx,cy,tx0,ty0,'#FFD60A',7);dot(c,cx,cy,8,'#fff');
  dot(c,tx0,ty0,26,'rgba(255,214,10,.28)');c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.arc(tx0,ty0,26,0,TAU);c.stroke();
  tx(c,lab||'그림자',cx-26,(cy+py)/2+8,26,'#30D158','right')}
function shadowDrag(S,x,y,cx,cy){var dx=x-cx,dy=cy-y;if(Math.hypot(dx,dy)<24)return;S.th=Math.max(0,Math.min(90,Math.round(Math.atan2(dx,dy)/RAD)))}

/* 7-1 · 화살표의 그림자 */
var SA=[0,30,45,60,90],SCX=300,SCY=420,SR=240;
lab('sc-q7a',{init:function(){return {th:65,rec:[],msg:0}},
  act:function(a,S){if(a[0]==='a'){S.th=+a.slice(1);return}
    if(a==='rec'){var k=-1;SA.forEach(function(d){if(Math.abs(d-S.th)<=2)k=d});
      if(k<0){S.msg=2.8;return}if(S.rec.some(function(r){return r.d===k}))return;S.rec.push({d:k,L:Math.cos(k*RAD)})}},
  grab:function(S,x,y){return x<620&&y>120},
  drag:function(S,x,y){shadowDrag(S,x,y,SCX,SCY)},
  draw:function(c,S,t,dt){
    var L=Math.cos(S.th*RAD);if(S.msg>0)S.msg-=dt;
    tx(c,'화살표 끝을 잡고 돌려요',SCX,70,28,'#d2d9e4');
    shadowFig(c,S.th,SCX,SCY,SR);
    tx(c,'지금 각도 '+S.th+'°',SCX,SCY+SR*.25+62,32,'#fff');tx(c,'노란 화살표 = 빛의 흔들림(길이 1)',SCX,SCY+SR*.25+104,24,'#FFD60A');tx(c,'초록 = 판 방향의 그림자',SCX,SCY+SR*.25+136,24,'#30D158');
    tx(c,'그림자 길이',650,82,26,'#d2d9e4','left');box(c,650,98,430,34,'#05070a',6);box(c,650,98,Math.max(2,430*L),34,'#30D158',6);tx(c,L.toFixed(2),1080,70,32,'#30D158','right');
    if(S.msg>0)tx(c,'0°·30°·45°·60°·90° 중 하나에 맞춰요',860,170,24,'#FF9F0A');
    var X=[660,830,940,1060];['각도','그림자','제곱','7번 밝기'].forEach(function(h,i){tx(c,h,X[i],212,22,'#8e8e93',i?'center':'left')});
    for(var i=0;i<5;i++){var y=232+i*64,r=S.rec[i];box(c,640,y,450,56,'#111a26',10);
      if(!r){if(!i)tx(c,'기록하기를 누르면 쌓여요',865,y+38,22,'#636366');continue}
      tx(c,r.d+'°',X[0],y+39,30,'#fff','left');tx(c,r.L.toFixed(2),X[1],y+39,30,'#30D158');
      tx(c,(r.L*r.L).toFixed(2),X[2],y+39,30,'#FFD60A');tx(c,String(Math.round(r.L*r.L*100)),X[3],y+39,30,'#f5f5f7')}
    if(S.rec.length>=5)tx(c,'제곱한 값 × 100 = 7번의 밝기',865,590,28,'#FFD60A');
    note(c,'이상적인 편광판 · 화살표는 흔들림 방향을 나타낸 모형')},
  done:function(S){return S.rec.length>=5}});

/* 8 · 광자 하나 */
lab('sc-q8',{init:function(){return {q:0,p:-1,pass:false,log:[]}},
  act:function(a,S){if(S.q+S.log.length<20)S.q++},
  draw:function(c,S,t,dt){
    var Y=280,SX=190,PX=600,EX=960;
    if(S.p<0&&S.q){S.q--;S.p=0;S.pass=Math.random()<.5}
    box(c,30,Y-55,160,110,'#3a3a3c',16);tx(c,'광자 발사기',110,Y+100,24);osc(c,110,Y,0,80,'#FFD60A',5);tx(c,'세로 흔들림',110,Y-80,24,'#d2d9e4');
    plate(c,PX,Y,150,45,'#64D2FF');tx(c,'45° 판',PX,Y+200,28);
    box(c,EX-40,Y-60,110,120,'#2c2c2e',14);tx(c,'검출기',EX+15,Y+100,24);
    var lit=false;
    if(S.p>=0){S.p+=dt;var a=S.p/.7;
      if(a<1){var x=SX+(PX-SX)*a;dot(c,x,Y,16,'#FFD60A');oscS(c,x,Y,0,70,'#FFD60A',4)}
      else if(S.pass){var b=(S.p-.7)/.55;if(b<1){var x2=PX+(EX-PX)*b;dot(c,x2,Y,16,'#FFD60A');oscS(c,x2,Y,45,90,'#FFD60A',4)}else lit=true}
      else{tx(c,'막힘!',PX+110,Y-90,32,'#ff6b60');c.strokeStyle='#ff6b60';c.lineWidth=4;c.beginPath();c.arc(PX,Y,18+(S.p-.7)*60,0,TAU);c.stroke()}
      if(S.p>1.55){S.log.push(S.pass);S.p=-1}}
    if(lit){dot(c,EX+15,Y,34,'#30D158');tx(c,'통과!',EX+15,Y-90,32,'#30D158')}
    var n=S.log.filter(Boolean).length;tx(c,'기록',40,540,28,'#d2d9e4','left');if(S.log.length)tx(c,'통과 '+n+' · 막힘 '+(S.log.length-n),1080,540,28,'#f5f5f7','right');
    S.log.forEach(function(v,i){var x=40+(i%10)*106,y=560+Math.floor(i/10)*72;box(c,x,y,96,62,v?'#1d4a2a':'#4a2222',10);tx(c,v?'통과':'막힘',x+48,y+40,26)});
    note(c,'양자역학 예측대로 만든 모의실험 · 빠르기는 느리게')},
  done:function(S){return S.log.length>=5}});

/* 8-1 · 하나는 몰라도 비율은 정해져요 */
lab('sc-q8a',{init:function(){return {tr:[]}},
  act:function(a,S){if(S.tr.length>=24)return;var n=+a.slice(1),k=0;for(var i=0;i<n;i++)if(Math.random()<.5)k++;S.tr.push({n:n,k:k})},
  draw:function(c,S,t,dt){
    var GX=110,GY=70,GW=560,GH=380,NS=[1,10,100,1000];
    tx(c,'45° 판을 지난 비율',GX,50,26,'#d2d9e4','left');
    box(c,GX,GY,GW,GH,'#05070a',8);
    [0,25,50,75,100].forEach(function(v){var y=GY+GH-GH*v/100;ln(c,GX,y,GX+GW,y,v===50?'rgba(255,214,10,.6)':'rgba(142,142,147,.3)',v===50?3:1.5);tx(c,v+' %',GX-12,y+8,22,v===50?'#FFD60A':'#8e8e93','right')});
    NS.forEach(function(n,i){tx(c,n+'개',GX+GW*(i+.5)/4,GY+GH+34,24,'#d2d9e4')});
    var cnt={};S.tr.forEach(function(r){var i=NS.indexOf(r.n),j=cnt[i]=(cnt[i]||0)+1;
      var x=GX+GW*(i+.5)/4+((j%7)-3)*14,y=GY+GH-GH*r.k/r.n;dot(c,x,y,10,'#FFD60A');c.strokeStyle='#05070a';c.lineWidth=2;c.beginPath();c.arc(x,y,10,0,TAU);c.stroke()});
    if(!S.tr.length)tx(c,'눌러 보기 전',GX+GW/2,GY+GH/2,30,'#48484a');
    box(c,720,GY,370,GH,'#111a26',12);tx(c,'물결 모형',905,GY+50,28,'#d2d9e4');
    if(S.tr.length){box(c,760,GY+90,290,36,'#05070a',6);box(c,760,GY+90,145,36,'#64D2FF',6);tx(c,'밝기는 늘 딱 절반',905,GY+170,28,'#64D2FF');tx(c,'(많은 빛을 연속된 물결로 본 모형)',905,GY+212,21,'#8e8e93');
      tx(c,'광자 모형',905,GY+280,28,'#d2d9e4');tx(c,'개수가 적으면 들쭉날쭉,',905,GY+322,24,'#FFD60A');tx(c,'많아지면 50 % 근처',905,GY+354,24,'#FFD60A')}
    else tx(c,'눌러 보기 전',905,GY+190,26,'#48484a');
    tx(c,'기록',40,520,26,'#d2d9e4','left');if(S.tr.length)tx(c,'기록 '+S.tr.length+'번',1080,520,24,'#8e8e93','right');
    S.tr.slice(-12).forEach(function(r,i){var x=30+(i%3)*358,y=536+Math.floor(i/3)*52;box(c,x,y,346,46,'#111a26',10);tx(c,r.n+'개 중 '+r.k+'개',x+14,y+33,24,'#f5f5f7','left');tx(c,Math.round(r.k/r.n*100)+' %',x+332,y+33,26,'#FFD60A','right')});
    note(c,'양자역학 예측대로 만든 모의실험 · 판은 이상적')},
  done:function(S){return S.tr.length>=4&&S.tr.some(function(r){return r.n===1000})&&S.tr.some(function(r){return r.n<=10})}});

/* 9 · 광자 1000개 */
lab('sc-q9',{init:function(){return {r:{}}},
  act:function(a,S){var d=+a.slice(1),p=Math.pow(Math.cos(d*RAD),2),l=[];for(var i=0;i<1000;i++)l.push(Math.random()<p);S.r[d]={l:l,n:0,k:0}},
  draw:function(c,S,t,dt){
    tx(c,'광자 1000개를 보낸 결과',40,70,30,'#f5f5f7','left');
    [30,45,60].forEach(function(d,i){var y=110+i*200,o=S.r[d];box(c,30,y,1060,180,'#111a26',14);tx(c,d+'° 판',130,y+60,34);plate(c,130,y+122,44,d,'#64D2FF',true);
      if(!o){tx(c,'눌러 보기 전',640,y+100,26,'#636366');return}
      var add=Math.min(1000-o.n,Math.max(1,Math.round(dt*600)));for(var j=0;j<add;j++){o.k+=o.l[o.n]?1:0;o.n++}
      tx(c,'보낸 수 '+o.n,260,y+50,26,'#d2d9e4','left');tx(c,'통과 '+o.k+'개',1060,y+50,34,'#FFD60A','right');
      box(c,260,y+80,800,56,'#05070a',8);box(c,260,y+80,Math.max(1,800*o.k/1000),56,'#FFD60A',8);
      for(var g=1;g<4;g++){ln(c,260+200*g,y+80,260+200*g,y+136,'#8e8e93',2);tx(c,String(g*250),260+200*g,y+165,20,'#8e8e93')}});
    note(c,'양자역학 예측대로 만든 모의실험')},
  done:function(S){return [30,45,60].every(function(d){return S.r[d]&&S.r[d].n>=1000})}});

/* 9-1 · 제곱이 확률이에요 */
lab('sc-q9a',{init:function(){return {th:30,show:false,log:[],ph:-1,pass:false}},
  act:function(a,S){if(a==='show'){S.show=true;return}
    if(a==='send'&&S.show&&S.ph<0&&S.log.length<8){var L=Math.cos(S.th*RAD);S.pass=Math.random()<L*L;S.ph=0;S.sd=S.th}},
  grab:function(S,x,y){return x<560&&y>110},
  drag:function(S,x,y){shadowDrag(S,x,y,270,430)},
  draw:function(c,S,t,dt){
    var L=Math.cos(S.th*RAD),q=L*L;
    tx(c,'화살표 끝을 잡고 돌려요',270,66,26,'#d2d9e4');
    shadowFig(c,S.th,270,430,190,'길이');tx(c,'각도 '+S.th+'°',270,580,30,'#fff');tx(c,'노란 화살표 = 길이 1',270,620,22,'#FFD60A');
    if(S.ph>=0){S.ph+=dt;if(S.ph>1.1){S.log.push({d:S.sd,q:Math.cos(S.sd*RAD)*Math.cos(S.sd*RAD),p:S.pass});S.ph=-1}}
    box(c,560,60,530,190,'#111a26',14);tx(c,'빛을 많이 비추면',825,102,28,'#64D2FF');
    tx(c,'길이² = 밝기 비율',825,142,26,'#d2d9e4');
    box(c,590,164,470,30,'#05070a',6);if(S.show){box(c,590,164,Math.max(2,470*q),30,'#64D2FF',6);tx(c,(q*100).toFixed(0)+' %',825,226,30,'#fff')}else tx(c,'?',825,228,30,'#48484a');
    box(c,560,270,530,190,'#111a26',14);tx(c,'광자 하나를 보내면',825,312,28,'#FFD60A');
    tx(c,'길이² = 통과할 확률',825,352,26,'#d2d9e4');
    box(c,590,374,470,30,'#05070a',6);if(S.show){box(c,590,374,Math.max(2,470*q),30,'#FFD60A',6);tx(c,(q*100).toFixed(0)+' %',825,436,30,'#fff')}else tx(c,'?',825,438,30,'#48484a');
    if(S.ph>=0){var p=Math.min(1,S.ph/.6);dot(c,590+p*470,500,14,'#FFD60A');if(S.ph>.6)tx(c,S.pass?'통과!':'막힘!',900,510,30,S.pass?'#30D158':'#ff6b60')}
    tx(c,'보낸 광자',590,520,24,'#d2d9e4','left');
    S.log.slice(-6).forEach(function(r,i){var y=534+i*34;tx(c,r.d+'° · 확률 '+r.q.toFixed(2),590,y+24,24,'#f5f5f7','left');tx(c,r.p?'통과':'막힘',1080,y+24,24,r.p?'#30D158':'#ff6b60','right')});
    if(!S.log.length&&S.ph<0)tx(c,S.show?'광자를 보내 보세요':'두 카드를 펼쳐요',825,590,24,'#636366');
    note(c,'양자역학 예측대로 만든 모의실험 · 광자는 하나씩')},
  done:function(S){return S.show&&S.log.length>=3}});

/* 10 · 세 장 */
lab('sc-q10',{init:function(){return {mode:'',T:0,got:{}}},
  act:function(a,S){S.mode=a;S.T=0},
  draw:function(c,S,t,dt){
    var Y=270,three=S.mode==='three',on=!!S.mode;if(on)S.T+=dt;var head=on?150+S.T*520:0;
    box(c,20,Y-50,100,100,'#3a3a3c',16);tx(c,'전등',70,Y+10,26);
    function beam(x0,x1,I,deg){if(head<=x0||I<=0)return;var e=Math.min(head,x1);c.globalAlpha=.25+.75*I;ln(c,x0,Y,e,Y,'#FFD60A',10);if(deg!==null&&e>(x0+x1)/2)oscS(c,(x0+x1)/2,Y,deg,50+50*Math.sqrt(I),'#FFD60A',5);c.globalAlpha=1}
    if(on&&head>120){ln(c,120,Y,Math.min(head,260),Y,'#FFD60A',10);mixedS(c,180,Y,S.T,76)}
    plate(c,260,Y,120,0);
    if(three){beam(260,540,1,0);plate(c,540,Y,120,45,'#64D2FF');beam(540,820,.5,45)}else beam(260,820,1,0);
    plate(c,820,Y,120,90,'#BF5AF2');
    if(three)beam(820,970,.25,90);
    var arrived=on&&head>=1000;spot(c,1040,Y,48,arrived&&three?.25:0);tx(c,'흰 화면',1040,Y+100,24);
    tx(c,'0°',260,Y+165,28);if(three)tx(c,'45°',540,Y+165,28,'#64D2FF');tx(c,'90°',820,Y+165,28,'#BF5AF2');
    if(arrived)S.got[S.mode]=1;
    tx(c,'밝기 비교 (첫 판을 지난 빛 = 100)',40,520,26,'#d2d9e4','left');
    [['two','두 장 (0°, 90°)',0],['three','세 장 (0°, 45°, 90°)',.25]].forEach(function(k,i){var y=540+i*96;box(c,30,y,1060,82,'#111a26',12);tx(c,k[1],60,y+52,28,'#f5f5f7','left');
      if(S.got[k[0]]){box(c,420,y+22,520,38,'#05070a',6);if(k[2])box(c,420,y+22,520*k[2],38,'#FFD60A',6);tx(c,String(k[2]*100),1040,y+53,34)}else tx(c,'눌러 보기 전',680,y+52,24,'#636366')});
    note(c,'이상적인 편광판 기준')},
  done:function(S){return !!(S.got.two&&S.got.three)}});

/* 표지: 폰 화면 앞에서 선글라스 렌즈가 돈다 */
function cover(c,t){var g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#08111e');g.addColorStop(1,'#04070c');c.fillStyle=g;c.fillRect(0,0,1920,1080);
  phone(c,1340,80,330,650);lens(c,1505,370,170,(Math.sin(t*.8-1.57)+1)*65)}
/* 정리 카드 */
var END=[
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);mixedS(c,80,150,t,120);plate(c,236,140,90,0);ln(c,270,150,450,150,'rgba(255,214,10,.4)',8);oscS(c,370,150,0,130+Math.sin(t*5)*10,'#FFD60A',6)},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var p=(t%1.6)/1.6,ok=Math.floor(t/1.6)%2;plate(c,236,140,88,45,'#64D2FF');
   var x=40+(ok?400:196)*Math.min(1,p*(ok?1:2));dot(c,x,150,18,'#FFD60A');tx(c,ok?'통과':'막힘',236,285,30,ok?'#30D158':'#ff6b60')},
 function(c,w,h){box(c,0,0,w,h,'#0b1119',12);[[30,.75],[45,.5],[60,.25]].forEach(function(k,i){var y=55+i*80;tx(c,k[0]+'°',50,y+28,28);box(c,100,y,340,40,'#05070a',6);box(c,100,y,340*k[1],40,'#FFD60A',6)})}];

(function(){
  function anim(id,fn){var rf=0,t0=0;function lp(ts){if(!t0)t0=ts;fn((ts-t0)/1000);rf=requestAnimationFrame(lp)}
    reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
  var cc=hi(document.getElementById('coverCv'),1920,1080);anim('sc-cover',function(t){cover(cc,t)});
  var cs=$$('#sc-end canvas.endc').map(function(e){return hi(e,472,300)});
  anim('sc-end',function(t){cs.forEach(function(c,i){END[i](c,472,300,t)})});
})();
