/* 양자역학 2차시 「플랑크와 아인슈타인」 · 장면 그림과 모의실험 · jaeverse 과학 박재국
   그래프·색 도구는 ch1.js 앞부분을 같이 쓴다(빌드가 붙임). 모두 교육용 모형이다. */
var G2={x:90,y:640,w:960,h:500},Y2=.6/PMAX*1; /* 5000 K 곡선이 그래프 높이의 60% */
function avgE(x){return x<1e-4?1:x/(Math.exp(x)-1)}      /* 모드 하나의 평균 에너지 ÷ k_BT, x = hν/k_BT */
function wien(n,T){return n*n*n*Math.exp(-HK*n/T)}
function ring2(c,x,y,w,h,col){ringR(c,x,y,w,h,col)}
function chip(c,x,y,w,h,label,on,col){box(c,x,y,w,h,on?(col||'#2f7bff'):'#1c2a3a',12);if(on)ringR(c,x,y,w,h,WH);tx(c,label,x+w/2,y+h/2+9,26,on&&col===YE?'#000':WH)}
function hit(x,y,bx,by,w,h){return x>=bx&&x<=bx+w&&y>=by&&y<=by+h}
var TIPFX1={},TIPFX=TIPFX1;

/* 2-2 · 두 식 */
lab('sc-qk2',{init:function(){return {wien:0,rj:0,ok:0}},
  act:function(a,S,t){if(a==='ok'){S.wien=S.wien||t||.01;S.rj=S.rj||t||.01}if(!S[a])S[a]=t||.01},
  draw:function(c,S,t){
    var k=G2,f=function(g){return function(n){return g(n)*Y2}},i;
    axes(c,k.x,k.y,k.w,k.h,'빛의 세기 (같은 폭의 진동수 칸마다)');
    if(S.ok){c.fillStyle='rgba(48,209,88,.16)';c.fillRect(k.x+k.w*.55,k.y-k.h,k.w*.45,k.h);tx(c,'빈의 식이 맞는 구간',k.x+k.w*.8,500,28,OR)}
    if(S.wien)curve(c,k.x,k.y,k.w,k.h,f(function(n){return wien(n,5000)}),OR,5,Math.min(1,(t-S.wien)/1.2));
    if(S.rj)curve(c,k.x,k.y,k.w,k.h,f(function(n){return rj(n,5000)}),RD,5,Math.min(1,(t-S.rj)/1.2));
    for(i=1;i<=34;i++){var nu=i*.29;dot(c,k.x+nu/10*k.w,k.y-planck(nu,5000)*Y2*k.h,6,WH)}
    tx(c,'● 새로 잰 값',330,170,28,WH,'left');if(S.wien)tx(c,'— 빈의 식',330,210,28,OR,'left');if(S.rj)tx(c,'— 레일리–진스의 식',330,250,28,RD,'left');
    /* 낮은 진동수 확대 */
    var ix=660,iy=130,iw=400,ih=230;pnl(c,ix,iy,iw,ih,'#111d2c');ring2(c,ix,iy,iw,ih,'#48566a');tx(c,'낮은 진동수만 크게',ix+iw/2,iy+34,24,LG);
    var bx=ix+24,by=iy+ih-24,bw=iw-48,bh=150,M=planck(1.5,5000)*1.15;
    ln(c,bx,by,bx+bw,by,GR,3);ln(c,bx,by,bx,by-bh,GR,3);
    function z(g,col){curve(c,bx,by,bw,bh,function(u){return g(u*.15)/M},col,5)}
    if(S.wien)z(function(n){return wien(n,5000)},OR);if(S.rj)z(function(n){return rj(n,5000)},RD);
    for(i=1;i<=7;i++){var n2=i*.2;dot(c,bx+n2/1.5*bw,by-planck(n2,5000)/M*bh,6,WH)}
    if(S.ok){c.fillStyle='rgba(48,209,88,.16)';c.fillRect(bx,by-bh,bw*.3,bh);tx(c,'레일리–진스 ↓',bx+10,by-bh+4,22,RD,'left')}
    note(c,'측정점과 곡선은 이상화한 그림')},
  done:function(S){return S.ok}});

/* 2-3 · 플랑크의 식 */
lab('sc-qk3',{init:function(){return {pl:0,why:0}},
  act:function(a,S,t){if(!S[a])S[a]=t||.01},
  draw:function(c,S,t){
    var x0=90,y0=520,w=960,h=390,i;axes(c,x0,y0,w,h,'빛의 세기');
    for(i=1;i<=34;i++){var nu=i*.29;dot(c,x0+nu/10*w,y0-planck(nu,5000)*Y2*h,6,WH)}
    if(S.pl){curve(c,x0,y0,w,h,function(n){return planck(n,5000)*Y2},GN,6,Math.min(1,(t-S.pl)/1.5));tx(c,'플랑크의 식 (1900년 10월 19일)',x0+w-10,y0-h+50,28,GN,'right');tx(c,'낮은 쪽도 높은 쪽도 겹쳐요',x0+w-10,y0-h+90,26,LG,'right')}
    else tx(c,'● 새로 잰 값',x0+w-10,y0-h+50,28,WH,'right');
    pnl(c,90,605,940,130,S.why?'#12253a':'#0f1824');
    if(S.why){ring2(c,90,605,940,130,YE);tx(c,'1900년 12월 14일',120,652,28,YE,'left');tx(c,'벽 속 진동자의 에너지 = 0, hν, 2hν, 3hν … (hν 단위)',120,704,32,WH,'left')}
    else{tx(c,'왜 이런 식이 될까?',560,660,34,YE);tx(c,'[12월 14일 카드]를 눌러 열어요',560,706,26,GR)}
    note(c,'측정점은 이상화한 그림')},
  done:function(S){return S.pl&&S.why}});

/* 2-4 · 계단 실험 */
var F4={lo:[.2,'낮은 진동수',BL],mid:[1.5,'중간 진동수',OR],hi:[6,'높은 진동수','#bf5af2']},U4=80;
lab('sc-qk4',{init:function(){return {cur:null,n:0,show:0,sum:0,cnt:0,T:0,acc:0,got:{}}},
  act:function(a,S){S.cur=a;S.n=0;S.show=0;S.sum=0;S.cnt=0;S.T=0;S.acc=0},
  draw:function(c,S,t,dt){
    var base=660,x=S.cur?F4[S.cur][0]:0,i;
    if(S.cur&&dt){S.T+=dt;var p=Math.exp(-x);for(i=0;i<900;i++){if(Math.random()<.5){if(Math.random()<p)S.n++}else if(S.n>0)S.n--;if(S.T>.4){S.sum+=S.n*x;S.cnt++}}
      S.acc+=dt;if(S.acc>.16){S.acc=0;S.show=S.n}
      if(S.T>5&&S.got[S.cur]==null)S.got[S.cur]=S.sum/S.cnt}
    pnl(c,30,30,640,700);tx(c,S.cur?F4[S.cur][1]+' · 같은 온도':'진동수를 골라요',350,80,32,S.cur?F4[S.cur][2]:GR);
    if(S.cur){var step=x*U4;for(i=0;i*step<=540;i++)ln(c,170,base-i*step,470,base-i*step,'#48566a',step<20?2:5);
      var yy=base-Math.min(540,S.show*step);dot(c,320,yy-15,15,F4[S.cur][2]);
      tx(c,'한 칸 = hν',150,base-step/2+9,26,F4[S.cur][2],'right')}
    else ln(c,170,base,470,base,GR,5);
    c.setLineDash([12,10]);ln(c,170,base-U4,520,base-U4,YE,3);c.setLineDash([]);tx(c,'k_BT',530,base-U4+9,28,YE,'left');
    tx(c,'맨 아래 = 에너지 0',320,base+38,24,GR);
    pnl(c,690,30,400,700);tx(c,'시간 평균 에너지',890,82,30,WH);tx(c,'(k_BT를 1로)',890,116,22,GR);
    ['lo','mid','hi'].forEach(function(k,j){var bx=750+j*125,v=S.got[k]!=null?S.got[k]:(S.cur===k&&S.cnt?S.sum/S.cnt:null);
      tx(c,['낮음','중간','높음'][j],bx+20,680,26,F4[k][2]);
      if(v==null){tx(c,'?',bx+20,440,40,GR);return}
      var h=Math.max(3,Math.min(1.2,v)*400);box(c,bx-20,650-h,80,h,F4[k][2],4);tx(c,v<.05?'거의 0':v.toFixed(1),bx+20,636-h,30,WH)});
    ln(c,710,250,1070,250,GR,2);tx(c,'1',1076,240,20,GR,'right');
    note(c,'사고 실험 · 교육용 모형 (큰 에너지를 받는 일은 드물어요)')},
  done:function(S){return S.got.lo!=null&&S.got.mid!=null&&S.got.hi!=null}});

/* 2-5 · 평균 에너지 그래프 */
lab('sc-qk5',{init:function(){return {pts:0,line:0,old:0}},
  act:function(a,S,t){if(!S[a])S[a]=t||.01},
  draw:function(c,S,t){
    var x0=110,y0=620,w=920,h=440,X=function(v){return x0+v/8*w};
    arr(c,x0,y0,x0+w+24,y0,GR,4);arr(c,x0,y0,x0,y0-h-90,GR,4);tx(c,'진동수 →',x0+w,y0+74,28,GR,'right');tx(c,'모드 하나의 평균 에너지 (k_BT를 1로)',x0-6,y0-h-106,26,LG,'left');
    tx(c,'1',x0-22,y0-h+9,26,LG);tx(c,'0',x0-22,y0+9,26,LG);
    if(S.old){ln(c,x0,y0-h,x0+w,y0-h,RD,5);tx(c,'옛 이론: 모두 같다',x0+w,y0-h-22,30,RD,'right')}
    if(S.line){var p=Math.min(1,(t-S.line)/1.5);path(c,200,function(q){var v=q*p*8;return[X(v),y0-avgE(v)*h]},GN,6);tx(c,'계단 모형',X(2.6),y0-avgE(2.6)*h-20,30,GN,'left')}
    if(S.pts)[[.2,'낮음',BL],[1.5,'중간',OR],[6,'높음','#bf5af2']].forEach(function(r){var y=y0-avgE(r[0])*h;dot(c,X(r[0]),y,13,r[2]);tx(c,r[1],X(r[0]),y0+40,26,r[2]);c.setLineDash([6,8]);ln(c,X(r[0]),y,X(r[0]),y0,r[2],2);c.setLineDash([])});
    else tx(c,'[실험 점 찍기]부터 눌러요',560,380,32,GR);
    note(c,'같은 온도일 때 · 계단 모형의 계산값')},
  done:function(S){return S.pts&&S.line&&S.old}});

/* 2-6 · 다시 곱하기 */
var T6={t1:[3000,'낮은 온도',RD],t2:[4000,'중간 온도',OR],t3:[5000,'높은 온도',YE]};
lab('sc-qk6',{init:function(){return {mul:0,cur:'t3',got:{},real:0}},
  act:function(a,S,t){if(a==='mul'){S.mul=S.mul||t||.01;S.got[S.cur]=1}else if(a==='real')S.real=1;else{S.cur=a;if(S.mul){S.got[a]=1}}},
  draw:function(c,S,t){
    var T=T6[S.cur][0];
    pnl(c,30,30,350,200);tx(c,'칸 하나의 모드 수',205,72,28,OR);
    curve(c,60,205,290,105,function(n){return n*n/100},OR,5);ln(c,60,205,350,205,GR,3);
    tx(c,'×',405,140,44,WH);
    pnl(c,430,30,350,200);tx(c,'모드의 평균 에너지',605,72,28,BL);
    curve(c,460,205,290,105,function(n){return avgE(HK*n/T)},BL,5);ln(c,460,205,750,205,GR,3);
    tx(c,'=',805,140,44,WH);
    pnl(c,830,30,260,200,S.mul?'#12253a':'#0f1824');tx(c,S.mul?T6[S.cur][1]:'[곱하기]',960,120,28,S.mul?T6[S.cur][2]:GR);if(!S.mul)tx(c,'?',960,180,50,GR);else tx(c,'↓ 아래 그래프',960,170,24,LG);
    var x0=90,y0=670,w=960,h=330;axes(c,x0,y0,w,h,'빛의 양');
    var f=function(TT){return function(n){return planck(n,TT)/PMAX*.9}};
    ['t1','t2','t3'].forEach(function(k){if(!S.got[k])return;var cur=k===S.cur;c.globalAlpha=cur?1:.5;curve(c,x0,y0,w,h,f(T6[k][0]),T6[k][2],cur?7:4,cur&&S.got[k]?Math.min(1,(t-S.mul)/1.2):1);c.globalAlpha=1});
    if(S.real&&S.mul){curve(c,x0,y0,w,h,f(T),GN,4,1,[14,12]);tx(c,'초록 점선 = 1차시의 실제 곡선',x0+w-10,y0-h+40,26,GN,'right')}
    if(!S.mul)tx(c,'두 그래프를 곱하면?',560,500,34,YE);
    note(c,'컴퓨터 모의 곡선 · 모양 비교')},
  done:function(S){return S.mul&&S.real&&(S.got.t1||S.got.t2)}});

/* 2-7 · 모두 더하기 */
lab('sc-qk7',{init:function(){return {add:0,hot:0}},
  act:function(a,S,t){if(!S[a])S[a]=t||.01},
  draw:function(c,S,t){
    function sum(nu,T,g){var s=0,i;for(i=.05;i<=nu&&i<=60;i+=.05)s+=g(i,T)*.05;return s}
    S.ready=S.hot&&(t-S.hot)>4.6;var full=sum(30,5000,planck),T1=S.add?t-S.add:0,nu=T1*3.2,x0=60;
    pnl(c,30,40,1060,220);tx(c,'1차시의 옛 이론',60,92,34,RD,'left');
    pnl(c,30,290,1060,440);tx(c,'계단 모형 (플랑크)',60,342,34,GN,'left');
    if(!S.add)tx(c,'「더하기」를 눌러요',560,180,30,GR);
    else{var wo=420*sum(nu,4000,rj)/full;box(c,x0,130,Math.min(1040,wo),60,RD,6);if(wo>980){for(var i=0;i<3;i++)arr(c,1000+i*30,160,1028+i*30,160,WH,6);tx(c,'끝없이 커져요',560,238,28,YE)}
      tx(c,'중간 온도',x0,390,28,OR,'left');var w1=640*sum(nu,4000,planck)/full;box(c,x0,405,w1,60,OR,6);if(nu>14)tx(c,'여기서 멈춰요',x0+w1+20,446,28,WH,'left')}
    if(S.hot){var nu2=(t-S.hot)*3.2,w2=640*sum(nu2,5000,planck)/full;tx(c,'높은 온도',x0,540,28,YE,'left');box(c,x0,555,w2,60,YE,6);if(nu2>14){tx(c,'여기서 멈춰요',x0+w2+20,596,28,WH,'left');tx(c,'온도가 높으면 총합이 더 커요. 그래도 끝이 있어요.',560,690,30,YE)}}
    note(c,'막대 길이 = 지금까지 더한 빛의 양 (모양 비교)')},
  done:function(S){return S.ready}});

/* 2-8 · 카드 세 장 */
lab('sc-qk8',{init:function(){return {open:0,lock:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    var R=[['벽 속 진동자','플랑크 · 1900',S.open],['빛 자체','아인슈타인 · 1905',0],['이름 「광자」','1926',0]];
    R.forEach(function(r,i){var x=40+i*355,on=r[2];pnl(c,x,70,330,620,on?'#12253a':'#0f1824');ring2(c,x,70,330,620,on?YE:'#48566a');
      tx(c,r[0],x+165,140,36,on?YE:LG);
      if(on){tx(c,r[1],x+165,192,26,LG);box(c,x+40,300,250,190,'#3a3330',10);for(var j=0;j<3;j++){var px=x+85+j*80,py=395+Math.sin(t*3+j*2)*40;ln(c,px,300,px,py,GR,4);dot(c,px,py,20,OR)}
        tx(c,'에너지를 hν 단위로',x+165,560,30,WH);tx(c,'주고받는다고 놓았어요',x+165,604,30,WH)}
      else{var lx=x+165,ly=370;c.strokeStyle=GR;c.lineWidth=8;c.beginPath();c.arc(lx,ly,30,Math.PI,0);c.stroke();box(c,lx-48,ly,96,74,GR,10);
        if(S.lock)tx(c,i===1?'빛 이야기는 잠시 뒤에':'역사 시간에 열어요',x+165,560,28,LG);else if(i===0)tx(c,'[첫 카드 열기]',x+165,560,28,GR)}});
    note(c,'진동자 그림은 모형')},
  done:function(S){return S.open&&S.lock}});

/* 2-9 · 광전효과 */
var COL=[['빨강',1.9,'#ff453a'],['초록',2.3,'#30d158'],['파랑',2.7,'#2f7bff'],['자외선',4.9,'#bf5af2']],MET=[['세슘',2.1],['아연',4.3]],INT=[['약하게',2],['세게',8]];
function chips(c,S,rows){rows.forEach(function(r){tx(c,r[0],50,r[1]+42,28,LG,'left');r[2].forEach(function(o,i){chip(c,170+i*r[3],r[1],r[3]-14,62,o[0],S[r[4]]===i,o[2])})})}
function chipTap(S,x,y,rows){return rows.some(function(r){return r[2].some(function(o,i){if(hit(x,y,170+i*r[3],r[1],r[3]-14,62)){S[r[4]]=i;S.shot=0;return true}return false})})}
var R9=[['색',20,COL,170,'col'],['세기',96,INT,170,'int'],['금속',172,MET,170,'met']];
function metal(c,x,y,h){box(c,x,y,70,h,'#8e8e93',8);box(c,x+52,y,18,h,'#b8b8bd',8)}
function beam(c,t,col,n,x1,y1,x2,y2){for(var i=0;i<n;i++){var p=((t*.6+i/n)%1),x=x1+(x2-x1)*p,y=y1+(y2-y1)*p+((i*47)%9-4)*14;ln(c,x,y,x+34,y+(y2-y1)/(x2-x1)*34,col,6)}}
lab('sc-qk9',{init:function(){return {col:0,int:1,met:0,shot:0,log:[],seen:{}}},
  act:function(a,S,t){S.shot=t||.01;var E=COL[S.col][1],W0=MET[S.met][1],out=E>W0;
    var row=[MET[S.met][0],COL[S.col][0],INT[S.int][0],out?INT[S.int][1]:0,out?E-W0:0];
    if(!S.log.some(function(r){return r[0]===row[0]&&r[1]===row[1]&&r[2]===row[2]})){S.log.push(row);if(S.log.length>5)S.log.shift()}S.seen[out?'y':'n']=1},
  grab:function(S,x,y){return chipTap(S,x,y,R9)},drag:function(){},
  draw:function(c,S,t){
    chips(c,S,R9);
    pnl(c,30,250,620,260,'#05070a');metal(c,80,266,210);tx(c,MET[S.met][0],115,502,22,LG);
    var col=COL[S.col],out=col[1]>MET[S.met][1];
    if(S.shot){beam(c,t,col[2],INT[S.int][1]*2,620,270,160,380);
      if(out){var n=INT[S.int][1],v=110+(col[1]-MET[S.met][1])*90;for(var i=0;i<n;i++){var p=((t-S.shot)*v/440+i/n)%1;if((t-S.shot)*v/440>i/n){var ex=160+p*440,ey=470-i*(150/n)-20;dot(c,ex,ey,11,BL);tx(c,'−',ex,ey+7,20,'#000')}}}
      else tx(c,'전자가 안 나와요',400,480,30,WH)}
    else tx(c,'[비추기]를 눌러요',380,390,30,GR);
    pnl(c,670,250,420,260);tx(c,'나온 전자의 수',880,290,26,WH);
    if(S.shot){box(c,700,310,out?INT[S.int][1]*44:4,40,BL,6);tx(c,out?'':'0',720,340,28,WH,'left')}
    tx(c,'가장 빠른 전자의 에너지',880,406,26,WH);
    if(S.shot){box(c,700,428,out?(col[1]-MET[S.met][1])*125:4,40,YE,6);tx(c,out?'':'0',720,458,28,WH,'left')}
    pnl(c,30,526,1060,226);tx(c,'기록',50,560,26,WH,'left');['금속','색','세기','전자 수','에너지'].forEach(function(h,i){tx(c,h,[190,350,510,680,920][i],560,22,GR)});
    S.log.forEach(function(r,i){var y=594+i*30;tx(c,r[0],190,y,24,WH);tx(c,r[1],350,y,24,WH);tx(c,r[2],510,y,24,WH);
      if(r[3]){box(c,640,y-18,r[3]*11,18,BL,3);box(c,860,y-18,r[4]*55,18,YE,3)}else{tx(c,'안 나옴',680,y,24,RD);tx(c,'—',920,y,24,GR)}});
    note(c,'')},
  done:function(S){return S.seen.y&&S.seen.n&&S.log.length>=2}});

/* 2-10 · 예상과 관측 */
var R10=[['① 빛이 셀수록 전자 하나의 에너지가 커진다','개수만 늘고, 에너지는 그대로'],['② 색과 상관없이 세게만 비추면 전자가 나온다','문턱보다 낮은 색은 안 나와요'],['③ 약한 빛이면 에너지를 모을 시간이 걸린다','문턱을 넘으면 바로 나와요']];
lab('sc-qk10',{init:function(){return {g:[null,null,null],see:0}},
  act:function(a,S){S.see=1},
  grab:function(S,x,y){return R10.some(function(r,i){var by=24+i*238+80;if(hit(x,y,70,by,220,62)){S.g[i]=1;return true}if(hit(x,y,310,by,220,62)){S.g[i]=0;return true}return false})},drag:function(){},
  draw:function(c,S,t){
    R10.forEach(function(r,i){var y=24+i*238;pnl(c,40,y,1040,214);tx(c,r[0],70,y+56,32,WH,'left');
      chip(c,70,y+80,220,62,'맞을 것 같다',S.g[i]===1);chip(c,310,y+80,220,62,'아닐 것 같다',S.g[i]===0);
      if(S.see){box(c,70,y+154,980,48,'#4a3d08',10);tx(c,'관측: 아니에요. '+r[1],90,y+188,30,YE,'left')}});
    note(c,'「파동으로만 생각한다면」의 예상이에요')},
  done:function(S){return S.see}});

/* 2-11 · 덩어리 던지기 */
var R11=[['색',24,COL,170,'col'],['세기',102,INT,170,'int']],W11=2.1;
lab('sc-qk11',{init:function(){return {col:0,int:0,shot:0,seen:{}}},
  act:function(a,S,t){S.shot=t||.01;S.seen[S.col+'-'+S.int]=1},
  grab:function(S,x,y){return chipTap(S,x,y,R11)},drag:function(){},
  draw:function(c,S,t){
    chips(c,S,R11);
    var col=COL[S.col],E=col[1],out=E>W11,n=S.int?8:2,T=S.shot?t-S.shot:0,i;
    pnl(c,30,190,1060,300,'#05070a');metal(c,90,210,250);tx(c,'세슘',125,486,22,LG);
    if(S.shot){for(i=0;i<n;i++){var y=232+i*(216/(n-1)),p=T*.7-i*.06;if(p<1){if(p>0)dot(c,1050-p*880,y,8+E*4,col[2])}else if(out){var q=((p-1)*(.5+(E-W11)*.25))%1.1;if(q<1){dot(c,170+q*880,y,10,BL);tx(c,'−',170+q*880,y+6,18,'#000')}}}
      if(!out&&T>1.6)tx(c,'덩어리를 받아도 못 빠져나와요',600,350,32,WH)}
    else tx(c,'색과 세기를 고르고 [던지기]',600,350,30,GR);
    pnl(c,30,506,700,222);tx(c,'덩어리 하나 · 전자 하나',380,548,28,WH);
    var sc=110;tx(c,'덩어리의 에너지 hν',50,598,26,LG,'left');tx(c,'빠져나오는 데 필요',50,650,26,LG,'left');tx(c,'남은 것 = 전자의 운동',50,702,26,LG,'left');
    if(S.shot){box(c,330,576,E*sc*.7,30,col[2],5);box(c,330,628,W11*sc*.7,30,GR,5);if(out)box(c,330,680,Math.max(6,(E-W11)*sc*.7),30,YE,5);else tx(c,'모자라요',330,704,28,RD,'left')}
    pnl(c,750,506,340,222);tx(c,'나온 전자의 수',920,548,28,WH);
    if(S.shot){tx(c,'덩어리 '+n+'개 →',920,620,28,LG);tx(c,out?'전자 '+n+'개':'전자 0개',920,690,40,out?BL:RD)}
    note(c,'구슬 모양은 비유 · 대표값')},
  done:function(S){return Object.keys(S.seen).length>=3}});

/* 2-12 · 비교표 */
var R12=['① 세기는 전자의 수만 바꾼다','② 문턱 아래 색은 아무리 세도 안 나온다','③ 약한 빛도 바로 나온다'];
function cell(i,j){return [430+j*330,150+i*170,310,150]}
lab('sc-qk12',{init:function(){return {on:{}}},
  act:function(a,S){for(var i=0;i<3;i++)for(var j=0;j<2;j++)S.on[i+'-'+j]=1},
  grab:function(S,x,y){for(var i=0;i<3;i++)for(var j=0;j<2;j++){var b=cell(i,j);if(hit(x,y,b[0],b[1],b[2],b[3])){S.on[i+'-'+j]=1;return true}}return false},drag:function(){},
  draw:function(c,S,t){
    tx(c,'관측',220,100,32,WH);tx(c,'파동으로만 본 모형',585,100,30,BL);tx(c,'덩어리 모형',915,100,30,OR);
    R12.forEach(function(r,i){var y=150+i*170;pnl(c,30,y,380,150);var w=r.split(' '),a='',b='';w.forEach(function(s){if((a+' '+s).length<=13&&!b)a+=(a?' ':'')+s;else b+=(b?' ':'')+s});tx(c,a,220,y+66,28,WH);tx(c,b,220,y+108,28,WH);
      for(var j=0;j<2;j++){var k=cell(i,j),on=S.on[i+'-'+j];pnl(c,k[0],k[1],k[2],k[3],on?'#12253a':'#1c2a3a');
        if(on)tx(c,j?'○':'✕',k[0]+155,k[1]+105,88,j?GN:RD);else tx(c,'눌러요',k[0]+155,k[1]+86,28,GR)}});
    if(Object.keys(S.on).length===6){tx(c,'그런데 간섭·회절 실험은? 파동 모형이 설명해요!',560,710,32,YE)}
    note(c,'')},
  done:function(S){return Object.keys(S.on).length===6}});

/* 2-13 · 연표 */
var Y13=[['1900','플랑크','벽 속 진동자의 에너지를 hν 단위로 놓음'],['1905','아인슈타인','빛 자체의 에너지가 덩어리라는 「빛의 양자」 제안'],['1906','아인슈타인','플랑크의 식에는 그 단위 제한이 꼭 필요함을 보임'],['1916','밀리컨','광전효과의 식을 정밀하게 확인 (덩어리 해석은 반대)'],['1926','루이스','「광자」라는 이름을 씀 (뜻은 지금과 달랐음)']];
lab('sc-qk13',{init:function(){return {on:{}}},
  act:function(a,S){S.on[a]=1},
  draw:function(c,S,t){
    ln(c,170,60,170,720,GR,6);
    Y13.forEach(function(r,i){var y=90+i*145,on=S.on['y'+(i+1)];dot(c,170,y,18,on?YE:'#48566a');tx(c,r[0],80,y+12,36,on?YE:GR);
      pnl(c,220,y-55,870,115,on?'#12253a':'#0f1824');
      if(on){tx(c,r[1],250,y-10,32,BL,'left');tx(c,r[2],250,y+34,28,WH,'left')}else tx(c,'?',650,y+14,34,GR)});
    note(c,'')},
  done:function(S){return S.on.y1&&S.on.y2&&S.on.y3&&S.on.y4&&S.on.y5}});

/* 2-14 · 두 실험 */
function fringe(c,t,x,y,w,h){pnl(c,x,y,w,h,'#05070a');var i,sx=x+70,mid=y+h/2,s1=mid-60,s2=mid+60,bx=x+200;
  for(i=0;i<6;i++){var r=((t*40+i*34)%200);c.strokeStyle='rgba(100,210,255,'+(.7*(1-r/220))+')';c.lineWidth=4;[s1,s2].forEach(function(sy){c.beginPath();c.arc(bx,sy,r,-1.15,1.15);c.stroke()});if((t*40+i*34)%200<130)ln(c,sx+((t*40+i*34)%130),y+60,sx+((t*40+i*34)%130),y+h-60,'rgba(100,210,255,.5)',4)}
  box(c,bx-6,y+40,12,s1-y-55,GR,3);box(c,bx-6,s1+15,12,90,GR,3);box(c,bx-6,s2+15,12,y+h-s2-55,GR,3);
  for(i=0;i<h-80;i+=4){var v=Math.pow(Math.cos((i-(h-80)/2)*.075),2);c.fillStyle='rgba(100,210,255,'+v+')';c.fillRect(x+w-70,y+40+i,40,4)}}
function popping(c,t,x,y,w,h){pnl(c,x,y,w,h,'#05070a');metal(c,x+50,y+60,h-120);for(var i=0;i<4;i++){var p=(t*.55+i*.25)%1,yy=y+100+i*(h-200)/3;if(p<.5)dot(c,x+w-40-(p/.5)*(w-170),yy,18,'#bf5af2');else{var q=(p-.5)*2,ex=x+125+q*(w-170);dot(c,ex,yy,11,BL);tx(c,'−',ex,yy+7,20,'#000')}}}
lab('sc-qk14',{init:function(){return {wave:0,pe:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    [['wave','두 틈을 지난 빛: 줄무늬',fringe,30],['pe','금속에 비춘 빛: 전자가 톡',popping,570]].forEach(function(r){
      if(S[r[0]]){tx(c,r[1],r[3]+260,90,30,WH);r[2](c,t,r[3],120,520,520)}else{pnl(c,r[3],120,520,520);tx(c,'?',r[3]+260,400,80,GR)}});
    if(S.wave&&S.pe)tx(c,'파동처럼도, 덩어리처럼도 — 빛은 무엇일까?',560,710,36,YE);
    note(c,'두 실험을 간단히 나타낸 그림')},
  done:function(S){return S.wave&&S.pe}});

/* 내 말로 설명 */
lab('sc-qm2',{init:function(){return {a:0,b:0,c:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    tx(c,'높은 진동수에서 옛 이론은 왜 틀렸고, 무엇이 바뀌었나?',560,62,30,YE);
    var rows=[['a','① 옛 이론','옛 이론은 모든 모드의','평균 에너지가 같다고 했어요.'],
      ['b','② 계단','에너지를 hν 단위로만 주고받으면 진동수가 높을수록','한 칸이 커서 올라가기 어려워요.'],
      ['c','③ 그래서','높은 진동수의 평균 에너지가 줄고,','곡선이 내려와요.']];
    rows.forEach(function(r,k){var y=100+k*210,on=S[r[0]];pnl(c,40,y,1040,190,on?'#12253a':'#0f1824');
      tx(c,r[1],64,y+52,32,on?BL:GR,'left');
      if(on){tx(c,r[2],64,y+112,30,WH,'left');tx(c,r[3],64,y+156,30,WH,'left')}
      else tx(c,'내 말로 먼저 설명해 봐요',64,y+122,26,GR,'left')});
    note(c,'예시와 내 말을 비교해 보세요')},
  done:function(S){return S.a&&S.b&&S.c}});

/* 확인 문제 그림 */
function qpic(id,f){var sc=document.getElementById(id);if(!sc)return;var c=hi(sc.querySelector('canvas.qpic'),640,560);
  function d(){c.clearRect(0,0,640,560);box(c,0,0,640,560,'#0b1119',16);f(c);tx(c,'모형 그림',320,540,22,GR)}d();reg(id,{enter:d})}
qpic('sc-qq1',function(c){var x0=60,y0=450,w=520,h=340;ln(c,x0,y0,x0+w,y0,GR,4);ln(c,x0,y0,x0,y0-h,GR,4);for(var i=1;i<=24;i++){var n=i*.4;dot(c,x0+n/10*w,y0-planck(n,5000)*Y2*h,6,WH)}tx(c,'새로 잰 값',320,60,30,LG);tx(c,'진동수 →',x0+w,y0+36,24,GR,'right')});
qpic('sc-qq2',function(c){for(var i=0;i<3;i++)ln(c,200,460-i*170,440,460-i*170,'#48566a',6);dot(c,320,444,16,'#bf5af2');c.setLineDash([12,10]);ln(c,200,410,480,410,YE,3);c.setLineDash([]);tx(c,'k_BT',490,419,28,YE,'left');tx(c,'한 칸 = hν',190,375,28,'#bf5af2','right');tx(c,'칸이 아주 높은 계단',320,60,30,LG)});
qpic('sc-qq3',function(c){metal(c,90,120,320);for(var i=0;i<8;i++)dot(c,260+(i%4)*90+(i>3?40:0),170+i*34,16,RD);tx(c,'빨간빛을 세게',320,60,30,LG)});

/* 표지: 1차시의 두 곡선을 흐리게 (계단·hν는 그리지 않음) */
function cover(c,t){
  var g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#0a0f1a');g.addColorStop(1,'#050608');c.fillStyle=g;c.fillRect(0,0,1920,1080);
  var x0=900,y0=690,w=920,h=560,p=Math.min(1,(t%10)/6);
  ln(c,x0,y0,x0+w,y0,'#3a3a3c',4);ln(c,x0,y0,x0,y0-h,'#3a3a3c',4);
  c.globalAlpha=.55;curve(c,x0,y0,w,h,function(n){return rj(n,5000)*Y2*1.4},RD,8,p);curve(c,x0,y0,w,h,function(n){return planck(n,5000)*Y2*1.4},GN,8,p);c.globalAlpha=1;
  for(var i=0;i<40;i++){var a=(i*97%920),b=(i*53%560),s=.5+.5*Math.sin(t*1.5+i);dot(c,x0+a,y0-b,2+s*2,'rgba(150,170,210,'+(.12+.2*s)+')')}
}
/* 정리 카드 */
var END=[
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);[[24,60,BL],[75,210,OR],[200,360,'#bf5af2']].forEach(function(r){for(var i=0;i*r[0]<=230;i++)ln(c,r[1],270-i*r[0],r[1]+80,270-i*r[0],'#5c6b80',3);var n=r[0]<30?Math.round(3+2.5*Math.sin(t*4)):r[0]<100?(Math.sin(t*2)>.3?1:0):0;dot(c,r[1]+40,270-n*r[0]-11,11,r[2])});tx(c,'낮음',100,295,22,LG);tx(c,'높음',400,295,22,LG)},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var p=Math.min(1,(t%5)/3);ln(c,40,260,440,260,GR,3);ln(c,40,260,40,20,GR,3);curve(c,40,260,400,230,function(n){return planck(n,5000)/PMAX*.8},GN,5,p);tx(c,'유한!',350,80,30,YE)},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);popping(c,t,20,10,432,280)}];
(function(){
  function anim(id,fn){var rf=0,t0=0;function lp(ts){if(!t0)t0=ts;fn((ts-t0)/1000);rf=requestAnimationFrame(lp)}
    reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
  var cc=hi(document.getElementById('coverCv'),1920,1080);anim('sc-cover',function(t){cover(cc,t)});
  var ec=$$('#sc-end canvas.endc'),cs=ec.map(function(e){return hi(e,472,300)});
  anim('sc-end',function(t){cs.forEach(function(c,i){END[i](c,472,300,t)})});
})();

/* 쉽게 보기 카드의 작은 움직임 */
(function(){
  function stairs(c,n,t){for(var i=0;i<=n;i++)ln(c,40,82-i*(70/n),130,82-i*(70/n),'#8e8e93',3);var k=n>2?Math.floor(t*3)%(n+1):0;dot(c,85,75-k*(70/n),7,OR)}
  var F={k2:function(c,t){var x=(Math.sin(t)+1)*30;box(c,10,26,80,42,'#3a2f10',6);box(c,80,26,80,42,'#2a1620',6);dot(c,30+x*1.8,47,7,WH)},
    k3:function(c,t){var n=1+Math.floor(t*2)%3;for(var i=0;i<n;i++)box(c,20+i*48,30,40,34,BL,6)},
    k4:function(c,t){stairs(c,1,t)},k5:function(c,t){stairs(c,(t%4)>2?1:8,t)},
    k6:function(c,t){for(var i=0;i<6;i++){var n=[1,3,4,3,2,1][i];for(var j=0;j<n;j++)dot(c,28+i*22,80-j*16,6,OR)}},
    k7:function(c,t){var x=10,n=1+Math.floor(t*2)%5;for(var i=0;i<n;i++){var w=76/Math.pow(2,i);box(c,x,34,w-2,24,GN,3);x+=w}},
    k8:function(c,t){box(c,20,24,50,48,'#3a3330',6);dot(c,45,48+12*Math.sin(t*3),9,OR);tx(c,'≠',90,58,30,WH);dot(c,135,48,12,YE)},
    k9:function(c,t){box(c,100,10,56,74,'#3a3a3c',8);var p=(t*.6)%1;dot(c,20+p*90,45,9,YE);if(p<.6)box(c,112,66,32,8,GR,2)},
    k10:function(c,t){tx(c,'?',50,66,50,BL);tx(c,'≠',85,62,32,WH);tx(c,'!',125,66,50,YE)},
    k11:function(c,t){var p=(t*.8)%1;if(p<.5)dot(c,150-p*220,46,12,'#bf5af2');else dot(c,40+(p-.5)*220,46,8,BL);box(c,20,14,14,66,GR,3)},
    k12:function(c,t){var i=Math.floor(t)%3;for(var k=0;k<3;k++){box(c,14+k*50,20,42,56,k<=i?'#1f4b66':'#2c3a4d',6);if(k<=i)tx(c,'○',35+k*50,58,26,GN)}},
    k13:function(c,t){var i=Math.floor(t)%3;ln(c,20,46,150,46,GR,3);[30,85,140].forEach(function(x,k){dot(c,x,46,k===i?12:7,k===i?YE:'#8e8e93')})},
    k14:function(c,t){for(var i=0;i<5;i++)box(c,14+i*14,20,8,56,BL,2);dot(c,130+14*Math.sin(t*3),48,13,'#bf5af2')}};
  Object.keys(F).forEach(function(k){TIPFX1['sc-q'+k]=F[k]});
})();
