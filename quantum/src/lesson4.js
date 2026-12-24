/* 양자역학 4차시 · 새 장면(갈등 · 정직한 구분 · 내 말로 설명 · 확인 문제 그림 · 정리) · jaeverse 과학 박재국
   기존 1장 2~7번 장면의 그림과 모의실험은 lesson1.js 를 그대로 씁니다(수정 없음). */
function q4box(c,x,y,w,h,col){box(c,x,y,w,h,col||'#0f1824',12)}
function q4line(c,x1,y1,x2,y2,col,w){c.strokeStyle=col;c.lineWidth=w||4;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}

/* 물결도 알갱이도: 두 실험을 모두 눌러야 결과가 나와요 */
lab('sc-qk',{init:function(){return {wave:0,part:0}},
  act:function(a,S){if(a==='wave')S.wave=1;if(a==='part')S.part=1},
  draw:function(c,S,t){
    q4box(c,40,60,520,640);q4box(c,580,60,500,640);
    tx(c,'틈 두 개 실험',300,112,32,'#f5f5f7');tx(c,'광전효과 (2차시)',830,112,32,'#f5f5f7');
    if(!S.wave){tx(c,'「틈 두 개 실험 보기」를',300,380,26,'#8e8e93');tx(c,'누르면 결과가 나와요',300,420,26,'#8e8e93')}
    else{
      tx(c,'레이저 빛을 틈 두 개에 비추면',300,170,26,'#d2d9e4');
      strip(c,110,210,380,170,I2,'#64D2FF');
      tx(c,'밝고 어두운 줄무늬가 번갈아 나타나요',300,430,26,'#64D2FF');
      tx(c,'→ 물결이어야 설명돼요',300,520,34,'#FFD60A');
      tx(c,'(물결끼리 만나 더해지는 간섭)',300,570,24,'#8e8e93')}
    if(!S.part){tx(c,'「광전효과 보기」를',830,380,26,'#8e8e93');tx(c,'누르면 결과가 나와요',830,420,26,'#8e8e93')}
    else{
      tx(c,'금속판에 빛을 비추면',830,170,26,'#d2d9e4');
      box(c,820,200,34,330,'#8e8e93',4);
      /* 빨간빛: 세게 해도 전자가 안 나와요 */
      q4line(c,610,260,815,260,'#ff453a',9);tx(c,'빨간빛 · 세게',700,236,24,'#ff453a');tx(c,'전자 0개',960,262,26,'#f5f5f7');
      /* 자외선: 약해도 전자가 나와요 */
      q4line(c,610,440,815,440,'#bf5af2',4);tx(c,'자외선 · 약하게',712,416,24,'#bf5af2');
      for(var i=0;i<4;i++){var p=((t*.45)+i/4)%1;dot(c,870+p*180,440-p*50+(i%2?12:-12)*p,8,'#64D2FF')}
      tx(c,'전자가 튀어나와요',985,490,24,'#64D2FF');
      tx(c,'→ 알갱이(덩어리)여야 설명돼요',830,570,28,'#FFD60A');
      tx(c,'빛의 세기가 아니라 색(에너지)이 갈랐어요',830,614,22,'#8e8e93')}
    note(c,'컴퓨터 모의실험 · 둘 다 실험으로 확인된 사실이에요')},
  done:function(S){return S.wave&&S.part}});

/* 정직한 구분: 확실한 것 / 아직 모르는 것 / 틀린 말 */
lab('sc-qh',{init:function(){return {see:0,sure:0,open:0,wrong:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    var xs=[40,400,760],nm=['구슬','물결','빛 (쌓으면)'];
    if(!S.see){q4box(c,40,60,1040,208);tx(c,'「세 결과 나란히」를 누르면 세 실험의 결과가 나와요',560,170,26,'#8e8e93')}
    else{
      xs.forEach(function(x,k){q4box(c,x,60,320,208);tx(c,nm[k],x+160,96,26,'#f5f5f7')});
      for(var i=0;i<40;i++){dot(c,(i%2?110:310)+(i*7919%41)-20,118+(i*104729%97)+4,4,'#FF9F0A')}
      strip(c,430,118,260,104,I2,'#64D2FF');
      for(var j=0;j<260;j++){var u=END.P[j];dot(c,780+(u[0]+1)/2*280,118+u[1]*104,2,'#64D2FF')}
      tx(c,'두 곳',160,250,22,'#d2d9e4');tx(c,'줄무늬',560,250,22,'#d2d9e4');tx(c,'줄무늬',920,250,22,'#d2d9e4')}
    function row(y,h,on,col,t1,t2,t3,hint){q4box(c,40,y,1040,h,on?col:'#0f1824');
      if(!on){tx(c,hint,560,y+h/2+8,24,'#8e8e93');return}
      tx(c,t1,64,y+40,28,'#f5f5f7','left');tx(c,t2,64,y+80,24,'#f5f5f7','left');if(t3)tx(c,t3,64,y+114,24,'#f5f5f7','left')}
    row(288,130,S.sure,'#12301f','✔ 확실한 것','찍힐 때는 한 점씩 찍혀요.','쌓이면 줄무늬가 돼요.','「확실한 것」을 눌러요');
    row(432,110,S.open,'#3a3012','? 아직 풀리지 않은 것','점 하나가 어느 틈으로 갔는지는 6차시에서 따져요.',null,'「아직 모르는 것」을 눌러요');
    row(556,130,S.wrong,'#3a1618','✖ 틀린 말','「광자가 쪼개져 두 길로 간다」','「알갱이이면서 물결이라 둘 다 맞다」(뜻 없는 말)','「틀린 말」을 눌러요');
    note(c,'구슬과 물결은 이해를 돕는 비유일 뿐이에요 · 컴퓨터 모의실험')},
  done:function(S){return S.see&&S.sure&&S.open&&S.wrong}});

/* 내 말로 설명하기 */
lab('sc-qm',{init:function(){return {a:0,b:0,c:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    tx(c,'친구에게 설명하듯 한 문장씩 말해 본 뒤 눌러요',560,62,28,'#FFD60A');
    var rows=[['a','구슬','틈 뒤 두 곳에 쌓여요.','한 틈만 지나 곧게 날아가기 때문이에요.'],
      ['b','물결','두 틈에서 퍼진 물결이 만나 더해져요.','센 곳과 잔잔한 곳이 번갈아 나타나요.'],
      ['c','빛','한 점씩 찍히는데, 쌓으면 줄무늬가 돼요.','광자가 쪼개지는 것은 아니에요.']];
    rows.forEach(function(r,k){var y=100+k*210,on=S[r[0]];q4box(c,40,y,1040,190,on?'#12253a':'#0f1824');
      tx(c,r[1],64,y+54,34,on?'#64D2FF':'#8e8e93','left');
      if(on){tx(c,r[2],64,y+110,30,'#f5f5f7','left');tx(c,r[3],64,y+156,26,'#d2d9e4','left')}
      else tx(c,'내 말로 먼저 설명해 봐요',64,y+120,26,'#8e8e93','left')});
    note(c,'예시와 내 말을 비교해 보세요')},
  done:function(S){return S.a&&S.b&&S.c}});

/* 확인 문제 그림 */
function qmark(c,x,y,r){dot(c,x,y,r,'#1c2635');ringC(c,x,y,r,'#8e8e93',4);tx(c,'?',x,y+r*.36,r,'#FFD60A')}
function qpic(id,f){var sc=document.getElementById(id);if(!sc)return;var cv=sc.querySelector('canvas.qpic'),c=hi(cv,640,560);
  function d(){c.clearRect(0,0,640,560);box(c,0,0,640,560,'#0b1119',16);f(c);tx(c,'모의 장치 그림',320,540,22,'#8e8e93')}d();reg(id,{enter:d})}
qpic('sc-qq1',function(c){dot(c,50,240,14,'#FFD60A');wall(c,200,100,400,[200,280],40);
  box(c,500,100,30,300,'#05070a',6);for(var i=0;i<90;i++){var u=END.P[i];dot(c,515,110+(u[0]+1)/2*280,3,'#64D2FF')}
  tx(c,'한 개씩',130,170,22,'#d2d9e4');tx(c,'점이 쌓이면?',515,440,24,'#FFD60A')});
qpic('sc-qq2',function(c){wall(c,200,100,400,[200,280],40);tx(c,'틈 둘 열기',200,430,24,'#64D2FF');
  strip(c,420,120,70,260,I2,'#64D2FF');tx(c,'줄무늬',455,420,22,'#64D2FF');
  box(c,420,10,0,0,'#000');tx(c,'틈 하나 닫으면?',320,70,28,'#FFD60A');qmark(c,560,250,34)});
qpic('sc-qq3',function(c){tx(c,'구슬',150,70,28,'#FF9F0A');for(var i=0;i<40;i++)dot(c,(i%2?100:200)+(i*37%36)-18,120+(i*53%200),4,'#FF9F0A');
  tx(c,'빛',470,70,28,'#64D2FF');strip(c,420,110,100,240,I2,'#64D2FF');qmark(c,320,450,34)});

/* 정리 카드: 3번째 카드를 새로 그려요 (1·2번은 기존 그림 그대로) */
(function(){var old=END;END=[old[0],old[1],function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);
  var n=Math.min(260,Math.floor((t%6)*60));for(var i=0;i<n;i++){var u=old.P[i%old.P.length];dot(c,40+(u[0]+1)/2*392,30+u[1]*100,2,'#64D2FF')}
  tx(c,'한 점씩 찍히고',w/2,170,26,'#f5f5f7');tx(c,'쌓으면 줄무늬',w/2,214,26,'#64D2FF');tx(c,'구슬도 물결도 아닌 새로운 대상',w/2,268,22,'#FFD60A')}];
  END.P=old.P})();
