/* 양자역학 5차시 「전자도 물결일까?」 · 새 장면 그림과 모의실험 · jaeverse 과학 박재국
   「전자가 뭐예요」「전자 두 틈」은 lesson1.js 를 그대로 씁니다(수정 없음). 크기·빠르기는 과장한 모형이다. */
function q5box(c,x,y,w,h,col){box(c,x,y,w,h,col||'#0f1824',14)}
function q5line(c,x1,y1,x2,y2,col,w){c.strokeStyle=col;c.lineWidth=w||4;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
function q5arrow(c,x1,y1,x2,y2,col,w){var a=Math.atan2(y2-y1,x2-x1),h=Math.max(10,(w||5)*2.3);q5line(c,x1,y1,x2-h*.7*Math.cos(a),y2-h*.7*Math.sin(a),col,w||5);c.fillStyle=col;c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-h*Math.cos(a)+h/2*Math.sin(a),y2-h*Math.sin(a)-h/2*Math.cos(a));c.lineTo(x2-h*Math.cos(a)-h/2*Math.sin(a),y2-h*Math.sin(a)+h/2*Math.cos(a));c.fill()}
function q5wave(c,x0,x1,y,A,L,ph,col){c.strokeStyle=col;c.lineWidth=5;c.beginPath();for(var x=x0;x<=x1;x+=3){var v=y-A*Math.sin((x-x0)/L*TAU-ph);x===x0?c.moveTo(x,v):c.lineTo(x,v)}c.stroke()}

/* 예상: 4차시 구슬 결과만 다시 보여 줌. 전자 결과는 그리지 않음 */
lab('sc-qp5',{init:function(){return {marble:0,T:0}},
  act:function(a,S){S.marble=1;S.T=0},
  draw:function(c,S,t,dt){
    q5box(c,30,40,520,690);q5box(c,570,40,520,690);
    tx(c,'4차시 · 구슬',290,100,34,'#FF9F0A');tx(c,'오늘 · 전자',830,100,34,'#64D2FF');
    [290,830].forEach(function(x){box(c,x-200,330,400,16,'#8e8e93',3);box(c,x-90,330,56,16,'#0f1824',0);box(c,x+34,330,56,16,'#0f1824',0);box(c,x-200,620,400,18,'#2c2c2e',4);box(c,x-26,150,52,52,'#48484a',10)});
    if(S.marble){S.T+=dt;
      for(var i=0;i<6;i++){var p=(t*.55+i/6)%1,s=i%2?1:-1;dot(c,290+s*62*Math.min(1,p*2.4),210+p*390,11,'#FF9F0A')}
      var n=Math.min(60,Math.floor(S.T*30));for(var k=0;k<n;k++)dot(c,290+(k%2?1:-1)*(96+(k*37%30)-15),608-(k*53%34),6,'#FF9F0A');
      tx(c,'구슬은 틈 뒤 두 곳에 쌓였어요',290,690,28,'#f5f5f7')}
    else tx(c,'「4차시 구슬 다시 보기」를 눌러요',290,690,26,'#8e8e93');
    var q=(t*.5)%1;dot(c,830,215+q*90,9,'#64D2FF');
    tx(c,'?',830,520,120,'#FFD60A');tx(c,'결과는 아직 몰라요',830,690,28,'#f5f5f7');
    note(c,'위에서 내려다본 모형')},
  done:function(S){return S.marble&&S.T>1.5}});

/* 드브로이: 빛 ↔ 전자 대칭 카드 */
lab('sc-qd',{init:function(){return {light:0,ele:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    q5box(c,30,40,1060,330,S.light?'#12253a':'#0f1824');q5box(c,30,400,1060,330,S.ele?'#2a2410':'#0f1824');
    tx(c,'빛',110,110,40,'#64D2FF');tx(c,'전자',120,470,40,'#FFD60A');
    if(S.light){tx(c,'처음 생각: 물결',290,110,30,'#f5f5f7');q5wave(c,160,430,230,44,90,t*4,'#64D2FF');
      q5arrow(c,480,220,620,220,'#f5f5f7',7);
      tx(c,'알고 보니: 알갱이 성질도 있다',840,110,30,'#f5f5f7');for(var i=0;i<12;i++){var p=(t*.3+i/12)%1;dot(c,690+p*300,190+(i*53%90),8,'#64D2FF')}
      tx(c,'2차시 광전효과 · 4차시 한 점씩',840,340,24,'#8e8e93')}
    else tx(c,'「빛 이야기」를 눌러요',560,230,30,'#8e8e93');
    if(S.ele){tx(c,'처음 생각: 알갱이',290,470,30,'#f5f5f7');dot(c,200+(t*90%200),590,18,'#FFD60A');tx(c,'−',200+(t*90%200),599,28,'#000');
      q5arrow(c,480,580,620,580,'#f5f5f7',7);
      tx(c,'혹시: 물결 성질도 있을까?',840,470,30,'#f5f5f7');c.globalAlpha=.55+.35*Math.sin(t*2);q5wave(c,700,980,580,44,90,t*4,'#FFD60A');c.globalAlpha=1;tx(c,'?',1040,600,60,'#FFD60A');
      tx(c,'1924년 드브로이의 제안 (아직 확인 전)',840,700,24,'#8e8e93')}
    else tx(c,'「전자에게 묻기」를 눌러요',560,590,30,'#8e8e93');
    note(c,'물결 선은 「물결 성질」을 나타낸 기호예요')},
  done:function(S){return S.light&&S.ele}});

/* 연표 */
lab('sc-qy',{init:function(){return {a:0,b:0,c:0,d:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    var R=[['a','1927년','결정에 전자를 쏘기','미국·영국'],['b','1961년','전자 두 틈 실험','독일 연구팀'],['c','1970년대','전자를 하나씩 보내기','이탈리아 연구팀'],['d','1989년','쌓이는 모습 보기','일본 연구팀']];
    q5line(c,60,80,60,690,'#48484a',6);
    R.forEach(function(r,i){var y=40+i*180,on=S[r[0]];dot(c,60,y+80,16,on?'#FFD60A':'#48484a');q5box(c,100,y,990,160,on?'#12253a':'#0f1824');
      if(!on){tx(c,'「'+r[1]+'」을 눌러요',595,y+90,28,'#8e8e93');return}
      tx(c,r[1],130,y+66,36,'#FFD60A','left');tx(c,r[2],130,y+122,32,'#f5f5f7','left');tx(c,r[3],520,y+66,24,'#8e8e93','left');
      var X=760,Y=y+20,H=120;box(c,X,Y,300,H,'#05070a',8);
      if(i===0){for(var k=0;k<7;k++)dot(c,X+60+k*30,Y+96,11,'#FF9F0A');var p=(t*.8)%1;if(p<.5)dot(c,X+150,Y+10+p*150,6,'#64D2FF');else{var q=(p-.5)*2;dot(c,X+150+q*92,Y+85-q*76,6,'#64D2FF')}}
      else if(i===1){box(c,X+80,Y,10,30,'#8e8e93',2);box(c,X+80,Y+45,10,30,'#8e8e93',2);box(c,X+80,Y+90,10,30,'#8e8e93',2);var p1=(t*.7)%1;dot(c,X+10+p1*60,Y+60,6,'#64D2FF');for(var j=0;j<9;j++){c.globalAlpha=I2((j-4)/6);box(c,X+240,Y+4+j*12.5,40,11,'#64D2FF',2)}c.globalAlpha=1}
      else{var n=i===2?Math.floor(t*2)%10:Math.floor((t%5)*80);for(var m=0;m<n;m++){var u=END.P[m%END.P.length];dot(c,X+150+u[0]*140,Y+8+u[1]*104,i===2?5:2,'#64D2FF')}}});
    note(c,'그림은 실험을 간단하게 나타낸 것이에요')},
  done:function(S){return S.a&&S.b&&S.c&&S.d}});

/* 결정 회절: 검출기를 끌어 일곱 곳을 재기 (값은 모의) */
var Q5A=[20,30,40,50,60,70,80],Q5V={20:62,30:38,40:28,50:100,60:45,70:22,80:16},Q5C=[360,540],Q5R=320;
function q5pos(a,r){a*=Math.PI/180;return [Q5C[0]+(r||Q5R)*Math.sin(a),Q5C[1]-(r||Q5R)*Math.cos(a)]}
lab('sc-qx',{init:function(){return {on:0,a:20,got:{},moved:0,T:0}},
  act:function(a,S){S.on=1},
  grab:function(S,x,y){var d=Math.hypot(x-Q5C[0],y-Q5C[1]);return d>Q5R-90&&d<Q5R+90&&x>Q5C[0]&&y<Q5C[1]},
  drag:function(S,x,y){var a=Math.atan2(x-Q5C[0],Q5C[1]-y)*180/Math.PI;S.a=Math.max(20,Math.min(80,a));S.moved=1},
  drop:function(S){S.a=Math.round(S.a/10)*10;if(S.on){S.got[S.a]=1;S.last=S.a}},
  draw:function(c,S,t){
    var cx=Q5C[0],cy=Q5C[1];
    q5box(c,20,20,730,740);q5box(c,766,20,334,740);
    for(var j=0;j<3;j++)for(var i=0;i<11;i++)dot(c,cx-200+i*40+(j%2)*20,cy+18+j*38,15,'#FF9F0A');
    tx(c,'결정 (원자가 규칙적으로 늘어선 고체)',cx,cy+160,27,'#FF9F0A');
    box(c,cx-30,60,60,100,'#48484a',10);tx(c,'전자총',cx-96,110,28,'#d2d9e4');
    if(S.on)for(var k=0;k<5;k++){var p=(t*.7+k/5)%1;dot(c,cx,170+p*(cy-180),8,'#64D2FF')}
    else tx(c,'「전자총 켜기」를 눌러요',520,100,28,'#FFD60A');
    c.strokeStyle='#48484a';c.lineWidth=3;c.setLineDash([8,8]);c.beginPath();c.arc(cx,cy,Q5R,-Math.PI/2,0);c.stroke();c.setLineDash([]);
    Q5A.forEach(function(a){var p=q5pos(a);dot(c,p[0],p[1],7,S.got[a]?'#FFD60A':'#8e8e93');var q=q5pos(a,Q5R+62);tx(c,a+'°',q[0],q[1]+9,26,'#d2d9e4')});
    var d=q5pos(S.a);
    if(S.on&&S.got[S.a]){var v=Q5V[S.a],n=Math.max(1,Math.round(v/12));for(var m=0;m<n;m++){var u=(t*.9+m/n)%1;dot(c,cx+(d[0]-cx)*u,cy+(d[1]-cy)*u,6,'#64D2FF')}}
    c.save();c.translate(d[0],d[1]);c.rotate(S.a*Math.PI/180);box(c,-30,-26,60,52,'#f5f5f7',10);box(c,-16,14,32,14,'#2997ff',3);c.restore();
    if(S.on&&!S.moved)tx(c,'흰 검출기를 끌어 옮겨요',560,200,27,'#FFD60A');
    tx(c,'검출된 전자 (기록)',933,70,28,'#f5f5f7');
    Q5A.forEach(function(a,i){var y=100+i*82;tx(c,a+'°',820,y+40,30,'#d2d9e4');box(c,862,y+10,216,42,'#05070a',6);
      if(S.got[a]){box(c,862,y+10,216*Q5V[a]/100,42,'#64D2FF',6)}});
    var cnt=Q5A.filter(function(a){return S.got[a]}).length;
    tx(c,cnt<7?'잰 곳 '+cnt+' / 7':'센 곳과 약한 곳이 있어요',933,720,26,'#FFD60A');
    tx(c,'모의실험 · 값의 모양은 단순하게 만들었어요',385,740,22,'#8e8e93')},
  done:function(S){return Q5A.every(function(a){return S.got[a]})},
  aid:function(c,S,t){
    box(c,0,0,496,294,'#0b1119',8);var y=232,xs=[150,200,250,300,350],d=50,k=(t*26)%d,th=50*Math.PI/180;
    xs.forEach(function(x){c.lineWidth=2;c.strokeStyle='rgba(100,210,255,.55)';for(var r=k;r<200;r+=d*.766){c.globalAlpha=Math.max(.1,1-r/200);c.beginPath();c.arc(x,y,r,Math.PI,TAU);c.stroke()}c.globalAlpha=1;dot(c,x,y,9,'#FF9F0A')});
    q5arrow(c,330,180,330+120*Math.sin(th),180-120*Math.cos(th),'#FFD60A',5);
    tx(c,'결이 맞는 방향 = 많이 검출',350,40,17,'#FFD60A');tx(c,'원자마다 물결이 퍼져요',120,270,16,'#d2d9e4');
    tx(c,'그림은 모형 · 전자가 물이 되는 것은 아니에요',330,285,13,'#8e8e93')}});

/* 정직한 구분 */
lab('sc-qh',{init:function(){return {sure:0,open:0,wrong:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    function row(y,h,on,col,head,lines,hint){q5box(c,30,y,1060,h,on?col:'#0f1824');
      if(!on){tx(c,hint,560,y+h/2+10,30,'#8e8e93');return}
      tx(c,head,60,y+56,36,'#FFD60A','left');lines.forEach(function(s,i){tx(c,s,60,y+112+i*48,31,'#f5f5f7','left')})}
    row(30,220,S.sure,'#12301f','✔ 확실한 것',['찍힐 때는 한 점이에요.','많이 쌓이면 줄무늬가 돼요.'],'「확실한 것」을 눌러요');
    row(268,220,S.open,'#3a3012','? 아직 남은 것',['점 하나가 어느 틈으로 갔을까?','6차시에서 따져 봐요.'],'「아직 남은 것」을 눌러요');
    row(506,220,S.wrong,'#3a1618','✖ 틀린 말',['「전자의 몸이 물처럼 흩어진다」','「전자가 쪼개진다」'],'「틀린 말」을 눌러요');
    if(S.sure)for(var i=0;i<Math.floor((t%5)*40);i++){var u=END.P[i];dot(c,930+u[0]*130,60+u[1]*160,2.5,'#64D2FF')}
    note(c,'「물결」은 무늬를 설명하려고 빌려 온 말이에요')},
  done:function(S){return S.sure&&S.open&&S.wrong}});

/* 파장과 줄무늬: 손잡이를 끌어 파장을 줄여요 (야구공은 상상 실험) */
lab('sc-qbb',{init:function(){return {L:1,got:{},tgt:null}},
  act:function(a,S){S.got[a]=1;S.tgt=a==='ele'?1:0},
  grab:function(S,x,y){return y>560&&y<690&&x>120&&x<1000},
  drag:function(S,x){S.tgt=null;S.L=Math.max(0,Math.min(1,(x-180)/760))},
  draw:function(c,S,t,dt){
    if(S.tgt!==null){S.L+=(S.tgt-S.L)*Math.min(1,dt*3);if(Math.abs(S.tgt-S.L)<.005){S.L=S.tgt;S.tgt=null}}
    var L=S.L,per=L*180;
    tx(c,'파장 (마루에서 다음 마루까지)',40,66,30,'#f5f5f7','left');box(c,30,90,1060,130,'#05070a',10);
    if(L>.04)q5wave(c,50,1070,155,40,Math.max(10,per),t*5,'#64D2FF');else{box(c,50,128,1020,56,'rgba(100,210,255,.5)',4);tx(c,'너무 촘촘해서 물결로 안 보여요',560,166,28,'#f5f5f7')}
    tx(c,'끝 화면의 무늬',40,276,30,'#f5f5f7','left');box(c,30,300,1060,200,'#05070a',10);
    var gap=L*210;
    for(var x=40;x<1080;x+=2){var u=(x-560)/520,v=gap<8?.5:Math.pow(Math.cos(Math.PI*(x-560)/gap),2);c.globalAlpha=Math.max(0,v*(1-u*u*.6));c.fillStyle='#64D2FF';c.fillRect(x,308,2,184)}c.globalAlpha=1;
    tx(c,gap<8?'고르게 칠한 것처럼 보여요':'줄무늬를 알아볼 수 있어요',560,546,32,'#FFD60A');
    q5line(c,180,625,940,625,'#48484a',10);var hx=180+760*L;dot(c,hx,625,30,'#f5f5f7');tx(c,'↔',hx,636,32,'#000');
    tx(c,'짧음',110,636,28,'#8e8e93');tx(c,'긺',990,636,28,'#8e8e93');
    tx(c,L>.8?'전자처럼 (원자 크기 정도)':L<.05?'야구공처럼 (원자보다 훨씬 훨씬 짧음)':'파장이 짧아지는 중',560,704,30,'#d2d9e4');
    note(c,'길이를 크게 바꿔 그린 모형 · 야구공 두 틈은 상상 실험이에요')},
  done:function(S){return S.got.ele&&S.got.ball}});

/* 내 말로 설명하기 */
lab('sc-qm',{init:function(){return {a:0,b:0,c:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S){
    tx(c,'친구에게 설명하듯 말해 본 뒤 눌러요',560,62,32,'#FFD60A');
    [['a','빛','물결로 알았는데,','한 점씩 찍혔어요.'],['b','전자','알갱이로 알았는데,','쌓이면 줄무늬였어요.'],['c','닮은 점','한 점씩 찍히고 쌓이면 줄무늬예요.','알갱이나 물결 하나로는 설명이 안 돼요.']].forEach(function(r,k){var y=100+k*215,on=S[r[0]];q5box(c,30,y,1060,195,on?'#12253a':'#0f1824');
      tx(c,r[1],60,y+56,36,on?'#64D2FF':'#8e8e93','left');
      if(on){tx(c,r[2],60,y+116,32,'#f5f5f7','left');tx(c,r[3],60,y+164,32,'#f5f5f7','left')}
      else tx(c,'내 말로 먼저 설명해 봐요',60,y+132,28,'#8e8e93','left')});
    note(c,'예시와 내 말을 비교해 보세요')},
  done:function(S){return S.a&&S.b&&S.c}});

/* 쉽게 보기 카드의 작은 그림 */
(function(){
  function bg(c){box(c,2,2,TW-4,TH-4,'#0b1119',10)}
  function dots5(c,t){bg(c);var n=Math.floor((t%5)*40);for(var i=0;i<n;i++){var u=TIPS[i];dot(c,85+u*75,10+TR[(i*7)%400]*72,2,'#64D2FF')}}
  TIPFX['sc-qp5']=function(c,t){bg(c);box(c,20,40,45,6,'#8e8e93',2);box(c,79,40,12,6,'#8e8e93',2);box(c,105,40,45,6,'#8e8e93',2);var p=(t*.6)%1;dot(c,72,8+p*70,6,'#FF9F0A');dot(c,98,8+((p+.5)%1)*70,6,'#FF9F0A')};
  TIPFX['sc-qd']=function(c,t){bg(c);var s=Math.sin(t*1.5)>0;q5arrow(c,s?40:130,46,s?130:40,46,'#FFD60A',4);tl(c,'빛',18,24,'#64D2FF');tl(c,'전자',122,78,'#FFD60A')};
  TIPFX['sc-qy']=function(c,t){bg(c);q5line(c,18,46,152,46,'#48484a',4);for(var i=0;i<4;i++)dot(c,24+i*40,46,9,i<=Math.floor(t)%4?'#FFD60A':'#48484a')};
  TIPFX['sc-qx']=function(c,t){bg(c);for(var i=0;i<6;i++){var x=35+i*20;dot(c,x,72,6,'#FF9F0A');var r=(t*24+0)%48;c.strokeStyle='rgba(100,210,255,.7)';c.lineWidth=1.5;c.beginPath();c.arc(x,72,8+r,Math.PI,TAU);c.stroke()}};
  TIPFX['sc-qh']=dots5;TIPFX['sc-q7']=TIPFX['sc-q7']||dots5;
  TIPFX['sc-qbb']=function(c,t){bg(c);var w=4+Math.abs(Math.sin(t*.8))*14;for(var x=10;x<160;x+=w*2)box(c,x,12,Math.min(w,160-x),68,'#64D2FF',0)};
})();

/* 표지: 알갱이가 두 틈으로 날아가는 모습까지만 (뒤쪽 무늬는 답이라 그리지 않음) */
cover=function(c,t){
  var g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#08111e');g.addColorStop(1,'#04070c');c.fillStyle=g;c.fillRect(0,0,1920,1080);
  var wx=1500;
  box(c,1050,372,70,56,'#48484a',10);
  for(var i=0;i<14;i++){var p=(t*.3+i/14)%1,s=i%2?1:-1,y=400+s*80*p+Math.sin(i*7)*26*p;var x=1130+(wx-1150)*p;dot(c,x,y,13,'#64D2FF');box(c,x-7,y-2,14,4,'#000',0)}
  wall(c,wx,90,710,[320,480],50);box(c,1760,90,30,620,'#1c2430',6);tx(c,'?',1775,420,64,'#FFD60A');
};

/* 정리 카드 3장 · 확인 문제 그림 */
(function(){var P=END.P;END=[
  function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var n=10+Math.floor((t%5)*200);for(var i=0;i<n;i++){var u=P[i%P.length];dot(c,236+u[0]*215,30+u[1]*240,n<100?4:2,'#64D2FF')}},
  function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);tx(c,'전자도 물결 성질?',w/2,56,28,'#FFD60A');q5wave(c,90,382,130,36,80,t*4,'#FFD60A');for(var k=0;k<8;k++)dot(c,110+k*36,250,13,'#FF9F0A');var p=(t*.8)%1;dot(c,236+(p>.5?(p-.5)*240:0),p<.5?170+p*160:250-(p-.5)*180,7,'#64D2FF')},
  function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);dot(c,110,110,26,'#8e8e93');tx(c,'구슬만?',110,184,26);q5wave(c,270,420,110,30,70,t*4,'#64D2FF');tx(c,'물결만?',345,184,26);
    q5line(c,60,60,170,160,'#ff453a',6);q5line(c,265,60,425,160,'#ff453a',6);tx(c,'둘 다 하나로는 부족해요',w/2,258,28,'#FFD60A')}];
  END.P=P})();
function q5pic(id,f){var sc=document.getElementById(id);if(!sc)return;var cv=sc.querySelector('canvas.qpic'),c=hi(cv,640,560);
  function d(){c.clearRect(0,0,640,560);box(c,0,0,640,560,'#0b1119',16);f(c);tx(c,'모의 장치 그림',320,540,22,'#8e8e93')}d();reg(id,{enter:d})}
q5pic('sc-qq1',function(c){box(c,30,215,60,50,'#48484a',8);tx(c,'전자총',60,310,24,'#d2d9e4');dot(c,140,240,11,'#64D2FF');wall(c,250,100,400,[200,280],40);
  box(c,500,100,40,300,'#05070a',6);for(var i=0;i<110;i++){var u=END.P[i];dot(c,520+(u[1]-.5)*30,250+u[0]*140,3,'#64D2FF')}tx(c,'점이 쌓여요',520,440,26,'#FFD60A')});
q5pic('sc-qq2',function(c){tx(c,'빛',160,120,36,'#64D2FF');tx(c,'전자',480,120,36,'#FFD60A');dot(c,480,260,40,'#FFD60A');tx(c,'−',480,276,48,'#000');q5wave(c,70,250,260,40,70,0,'#64D2FF');tx(c,'?',320,450,90,'#FFD60A')});
q5pic('sc-qq3',function(c){wall(c,300,80,420,[200,300],40);dot(c,130,250,20,'#64D2FF');tx(c,'−',130,260,30,'#000');tx(c,'?',450,265,90,'#FFD60A');tx(c,'둘로 나뉠까?',320,60,30,'#FFD60A')});
