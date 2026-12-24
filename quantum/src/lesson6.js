/* 양자역학 6차시 「어느 틈으로 갔을까?」 · 새 장면 그림 · jaeverse 과학 박재국
   「틈 하나씩 열기」「검출기」「바늘 장치」는 lesson1.js 를 그대로 씁니다. 크기·빠르기는 과장한 모형이다. */
function q6box(c,x,y,w,h,col){box(c,x,y,w,h,col||'#0f1824',14)}
function q6pts(c,n,x,y,w,h,f,r){for(var i=0;i<n;i++){var p=f[i%f.length];dot(c,x+(p[0]+1)/2*w,y+p[1]*h,r||2,'#64D2FF')}}
var Q6L=[];for(var q6i=0;q6i<900;q6i++)Q6L.push([sample(I1),Math.random()]);

/* 되돌아보기: 빛·전자 결과 */
lab('sc-qp6',{init:function(){return {light:0,ele:0,T:{light:0,ele:0}}},
  act:function(a,S){S[a]=1;S.T[a]=0},
  draw:function(c,S,t,dt){
    [['light','4차시 · 빛',40],['ele','5차시 · 전자',400]].forEach(function(r){var k=r[0],y=r[2];q6box(c,30,y,1060,340);
      tx(c,r[1],60,y+56,36,k==='light'?'#64D2FF':'#FFD60A','left');
      box(c,60,y+80,1000,230,'#05070a',8);
      if(S[k]){S.T[k]+=dt;var n=Math.min(900,Math.floor(S.T[k]*S.T[k]*110)+1);q6pts(c,n,60,y+88,1000,214,END.P,2.4);tx(c,n<900?'한 점씩 …':'쌓이니 줄무늬',1060,y+56,30,'#f5f5f7','right')}
      else tx(c,'「'+(k==='light'?'빛':'전자')+' 결과 다시 보기」를 눌러요',560,y+206,30,'#8e8e93')});
    note(c,'모의실험 · 점은 화면에 찍힌 자리예요')},
  done:function(S){return S.light&&S.ele&&S.T.light>3&&S.T.ele>3}});

/* 흔적 없음 / 있음 나란히 */
lab('sc-qn6',{init:function(){return {no:0,yes:0,T:{no:0,yes:0}}},
  act:function(a,S){S[a]=1;S.T[a]=0},
  draw:function(c,S,t,dt){
    [['no','흔적 안 남김 · 바늘 그대로',30],['yes','흔적 남김 · 바늘 움직임',570]].forEach(function(r){var k=r[0],x=r[2];q6box(c,x,30,520,700);
      tx(c,r[1],x+260,80,30,k==='no'?'#f5f5f7':'#FFD60A');
      var y=230;box(c,x+30,y-30,70,60,'#3a3a3c',12);wall(c,x+200,130,330,[y-40,y+40],26);
      var side=Math.floor(t/.9)%2,p=(t/.9)%1;
      if(S[k])dot(c,x+100+p*220,y+(side?40:-40)*Math.min(1,p*2.2),8,'#64D2FF');
      box(c,x+330,160,150,140,'#1c1c1e',14);var a=(k==='yes'&&S.yes)?(side?.8:-.8):0;
      c.strokeStyle='#FF9F0A';c.lineWidth=8;c.beginPath();c.moveTo(x+360,y);c.lineTo(x+360+85*Math.cos(a),y+85*Math.sin(a));c.stroke();dot(c,x+360,y,9,'#f5f5f7');
      tx(c,'바늘 장치',x+405,340,24,'#8e8e93');
      tx(c,'화면에 쌓인 점',x+260,420,28,'#d2d9e4');box(c,x+30,440,460,230,'#05070a',8);
      if(S[k]){S.T[k]+=dt;var n=Math.min(900,Math.floor(S.T[k]*S.T[k]*110)+1);q6pts(c,n,x+30,448,460,214,k==='no'?END.P:Q6L,2)}
      else tx(c,'단추를 눌러요',x+260,566,28,'#8e8e93')});
    note(c,'이상적인 경우의 모의실험')},
  done:function(S){return S.no&&S.yes&&S.T.no>3&&S.T.yes>3}});

/* 정직한 구분 */
lab('sc-qh6',{init:function(){return {sure:0,open:0,wrong:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S){
    function row(y,h,on,col,head,lines,hint){q6box(c,30,y,1060,h,on?col:'#0f1824');
      if(!on){tx(c,hint,560,y+h/2+10,30,'#8e8e93');return}
      tx(c,head,60,y+54,36,'#FFD60A','left');lines.forEach(function(s,i){tx(c,s,60,y+108+i*46,31,'#f5f5f7','left')})}
    row(30,210,S.sure,'#12301f','✔ 실험으로 확인된 것',['흔적이 남으면 줄무늬가 흐려져요.','사람이 봤는지는 상관없어요.'],'「확인된 것」을 눌러요');
    row(258,210,S.open,'#3a3012','? 아직 열려 있는 것',['자연은 왜 이런 규칙일까?','그 하나는 정말 어디를 지났을까? (설명이 서로 달라요)'],'「아직 열린 것」을 눌러요');
    row(486,250,S.wrong,'#3a1618','✖ 틀린 말',['「사람이 의식하면 바뀐다」','「전자가 지켜보는 걸 안다」','「쪼개져 두 길로 갔다」'],'「틀린 말」을 눌러요');
    note(c,'「흔적」은 장치나 주변에 남은 변화를 뜻해요')},
  done:function(S){return S.sure&&S.open&&S.wrong}});

/* 내 말로 */
lab('sc-qm6',{init:function(){return {a:0,b:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S){
    tx(c,'「흔적」이라는 말을 넣어 말해 본 뒤 눌러요',560,70,32,'#FFD60A');
    [['a','줄무늬가 생길 때','어느 틈인지 알아낼','흔적이 없을 때예요.',END.P],['b','줄무늬가 사라질 때','어느 틈인지 알아낼','흔적이 남을 때예요.',Q6L]].forEach(function(r,i){var y=120+i*310,on=S[r[0]];q6box(c,30,y,1060,280,on?'#12253a':'#0f1824');
      tx(c,r[1],60,y+60,36,on?'#64D2FF':'#8e8e93','left');
      if(on){tx(c,r[2],60,y+150,34,'#f5f5f7','left');tx(c,r[3],60,y+200,34,'#f5f5f7','left');box(c,620,y+40,440,200,'#05070a',8);q6pts(c,700,620,y+46,440,188,r[4],2)}
      else tx(c,'내 말로 먼저 설명해 봐요',60,y+170,30,'#8e8e93','left')});
    note(c,'예시와 내 말을 비교해 보세요')},
  done:function(S){return S.a&&S.b}});

/* 4~6차시 한눈에 */
lab('sc-qt6',{init:function(){return {a:0,b:0,c:0,d:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S){
    var two=function(x,y){for(var i=0;i<60;i++)dot(c,x+(i%2?130:310)+(i*37%40)-20,y+20+(i*53%120),4,'#FF9F0A')};
    [['a','구슬','하나씩 도착','틈 뒤 두 곳'],['b','물결','퍼져서 도착','여러 줄'],['c','빛·전자','하나씩 점','쌓이면 여러 줄'],['d','흔적이 남으면','하나씩 점','줄무늬가 사라짐']].forEach(function(r,i){var x=30+(i%2)*540,y=30+Math.floor(i/2)*360,on=S[r[0]];q6box(c,x,y,520,340,on?'#12253a':'#0f1824');
      tx(c,r[1],x+260,y+56,36,on?'#FFD60A':'#8e8e93');
      if(!on){tx(c,'눌러서 열어요',x+260,y+200,30,'#8e8e93');return}
      box(c,x+40,y+80,440,160,'#05070a',8);
      if(i===0)two(x+40,y+80);else if(i===1)strip(c,x+50,y+90,420,140,I2,'#64D2FF');else q6pts(c,600,x+40,y+86,440,148,i===2?END.P:Q6L,2);
      tx(c,r[2],x+260,y+276,30,'#f5f5f7');tx(c,r[3],x+260,y+320,30,'#f5f5f7')});
    note(c,'그림은 모두 모형이에요')},
  done:function(S){return S.a&&S.b&&S.c&&S.d}});

/* 쉽게 보기 작은 그림 */
(function(){
  function bg(c){box(c,2,2,TW-4,TH-4,'#0b1119',10)}
  var q8=TIPFX['sc-q8']; /* 6차시는 「흔적」으로 말을 통일 */
  TIPFX['sc-q8']=function(c,t){var f=c.fillText;c.fillText=function(s,x,y){return f.call(c,s==='단서'?'흔적':s,x,y)};q8(c,t);c.fillText=f};
  TIPFX['sc-qp6']=function(c,t){bg(c);var n=Math.floor((t%4)*50);for(var i=0;i<n;i++){var p=END.P[i];dot(c,10+(p[0]+1)*75,10+p[1]*72,2,'#64D2FF')}};
  TIPFX['sc-qn6']=function(c,t){bg(c);var n=Math.floor((t*1.5)%7);for(var i=0;i<n;i++)box(c,16+i*22,i%2?34:52,11,16,'#d2d9e4',5)};
})();

cover=function(c,t){
  var g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#08111e');g.addColorStop(1,'#04070c');c.fillStyle=g;c.fillRect(0,0,1920,1080);
  var wx=1500,p=(t*.3)%1;
  box(c,1050,372,70,56,'#48484a',10);
  c.globalAlpha=p<.6?1:Math.max(0,1-(p-.6)/.4);dot(c,1130+(wx-1190)*Math.min(1,p/.85),400,16,'#64D2FF');c.globalAlpha=1;
  var f=c.createLinearGradient(wx-170,0,wx-30,0);f.addColorStop(0,'rgba(4,8,14,0)');f.addColorStop(1,'rgba(4,8,14,.95)');c.fillStyle=f;c.fillRect(wx-170,200,170,400);
  wall(c,wx,90,710,[320,480],50);box(c,1760,90,30,620,'#1c2430',6);tx(c,'?',1640,424,80,'#FFD60A');
};

/* 정리 카드 · 확인 문제 그림 */
(function(){var P=END.P;END=[
  function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var n=10+Math.floor((t%5)*200);for(var i=0;i<n;i++){var u=P[i%P.length];dot(c,236+u[0]*215,30+u[1]*240,n<100?4:2,'#64D2FF')}},
  function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);tx(c,'흔적 있음',w/2,44,28,'#FFD60A');for(var i=0;i<600;i++){var u=Q6L[i];dot(c,236+u[0]*215,70+u[1]*210,2,'#64D2FF')}},
  function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);dot(c,120,110,44,'#8e8e93');tx(c,'사람',120,200,28);tx(c,'흔적',350,200,28,'#FFD60A');
    for(var i=0;i<4;i++)box(c,300+i*30,i%2?90:118,14,22,'#FFD60A',7);
    c.strokeStyle='#ff453a';c.lineWidth=7;c.beginPath();c.moveTo(60,60);c.lineTo(180,160);c.stroke();tx(c,'중요한 것은 흔적',w/2,260,30,'#FFD60A')}];
  END.P=P})();
function q6pic(id,f){var sc=document.getElementById(id);if(!sc)return;var cv=sc.querySelector('canvas.qpic'),c=hi(cv,640,560);
  function d(){c.clearRect(0,0,640,560);box(c,0,0,640,560,'#0b1119',16);f(c);tx(c,'모의 장치 그림',320,540,22,'#8e8e93')}d();reg(id,{enter:d})}
function q6set(c,det){box(c,30,215,60,50,'#48484a',8);dot(c,140,240,11,'#64D2FF');wall(c,250,100,400,[200,280],40);box(c,280,120,110,50,det,8);tx(c,'검출기',335,154,24,'#000');box(c,500,100,40,300,'#05070a',6)}
q6pic('sc-qq1',function(c){q6set(c,'#30D158');tx(c,'검출기 켬',320,450,30,'#FFD60A')});
q6pic('sc-qq2',function(c){q6set(c,'#30D158');tx(c,'기록만 저장 · 아무도 안 봄',320,450,30,'#FFD60A')});
q6pic('sc-qq3',function(c){dot(c,320,230,80,'#2c2c2e');c.strokeStyle='#f5f5f7';c.lineWidth=5;c.beginPath();c.ellipse(320,230,110,60,0,0,TAU);c.stroke();dot(c,320,230,30,'#64D2FF');tx(c,'사람이 보면?',320,450,30,'#FFD60A')});
