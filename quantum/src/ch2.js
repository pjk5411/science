/* 양자역학 2차시 「에너지를 덩어리로 주고받는다면?」 · 장면 그림과 모의실험 · jaeverse 과학 박재국
   그래프·색 도구는 ch1.js 앞부분을 같이 쓴다(빌드가 붙임). 모두 교육용 모형이다. */
var TIPFX={},PU='#bf5af2',YS=.92/PMAX;
function avgX(x){return x<1e-4?1:x/(Math.exp(x)-1)}          /* 방식 하나의 평균 에너지 ÷ kT, x = hν/kT */
function ratio(nu){return avgX(HK*nu/5000)}
function hit(x,y,bx,by,w,h){return x>=bx&&x<=bx+w&&y>=by&&y<=by+h}
function chip(c,x,y,w,h,label,on,col){box(c,x,y,w,h,on?(col||'#2f7bff'):'#1c2a3a',12);ringR(c,x,y,w,h,on?WH:'#48566a');tx(c,label,x+w/2,y+h/2+10,28,on&&col===YE?'#000':WH)}
function step2(x){return x<0?0:x>1?1:x}

/* 「더 알아보기」 덮개 열고 닫기 */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[data-more]');if(!b)return;
  var m=b.closest('section').querySelector('.morebox');if(m)m.classList.toggle('on',b.dataset.more==='1')});
function moreClose(id){var m=document.querySelector('#'+id+' .morebox');if(m)m.classList.remove('on')}
/* lab 을 감싸: 처음으로·장면에 다시 들어올 때 덮개를 닫는다 */
function lab2(id,o){var init=o.init;o.init=function(){moreClose(id);return init.apply(o,arguments)};lab(id,o)}

/* ② 무엇이 달라져야 할까: 높은 칸의 평균 에너지를 끌어내려 보기 */
var B2={y0:620,h:300};
lab2('sc-qk2',{init:function(){return {s:1,low:1}},
  act:function(){},
  grab:function(S,x,y){return x>740&&y>200&&y<690&&(S.g=1)},
  drag:function(S,x,y){S.s=step2((B2.y0-y)/B2.h);S.low=Math.min(S.low,S.s)},
  draw:function(c,S,t){
    plan(c,10,P1,P2);
    var x0=70,y0=640,w=600,h=430,i;axes(c,x0,y0,w,h,'한 칸의 빛 에너지');
    curve(c,x0,y0,w,h,function(n){return planck(n,5000)*YS},GN,13);
    curve(c,x0,y0,w,h,function(n){return (planck(n,5000)+S.s*(rj(n,5000)-planck(n,5000)))*YS},RD,6);
    tx(c,'잰 것',x0+w,y0-60,30,GN,'right');tx(c,'① × ②',x0+w,y0-h+50,30,RD,'right');
    pnl(c,740,135,360,580);tx(c,'② 평균 에너지',920,180,30,BL);tx(c,'손잡이를 아래로 끌어요',920,222,24,YE);
    [['낮은',.2,0],['중간',3,1],['높은',7,1]].forEach(function(r,k){var v=r[2]?ratio(r[1])+S.s*(1-ratio(r[1])):1,bx=780+k*106,hh=Math.max(4,v*B2.h);
      box(c,bx,B2.y0-hh,70,hh,r[2]?PU:BL,6);tx(c,r[0],bx+35,B2.y0+38,26,LG);
      if(r[2]){box(c,bx-6,B2.y0-hh-16,82,26,WH,13);tx(c,'↕',bx+35,B2.y0-hh+4,22,'#000')}});
    tx(c,'진동수',920,B2.y0+76,24,GR);
    if(S.s<.15)tx(c,'높은 쪽을 낮추니 곡선이 내려와요',370,752,30,YE);
    note(c,'')},
  done:function(S){return S.low<.15}});

/* ③ 비탈길과 계단: 노란 덩어리 = 건네는 에너지 (크기가 양) */
var U3=170,AM={half:.5,one:1,two:2},NM={half:'반 칸만큼',one:'한 칸만큼',two:'두 칸만큼'};
function chunk(c,x,y,e){if(e<1){c.fillStyle=YE;c.beginPath();c.arc(x,y,26,Math.PI/2,Math.PI*1.5);c.closePath();c.fill();c.setLineDash([5,5]);ringC(c,x,y,26,'#8e8e93',2);c.setLineDash([])}
  else for(var i=0;i<e;i++)dot(c,x+(e>1?(i-.5)*56:0),y,26,YE)}
lab2('sc-qk3',{init:function(){return {cur:null,at:0,got:{}}},
  act:function(a,S,t){S.cur=a;S.at=t;S.got[a]=1},
  draw:function(c,S,t){
    var base=470,i,T=S.cur?t-S.at:0,e=S.cur?AM[S.cur]:0,f=step2((T-.3)/.9),p=step2((T-1.2)/.8);
    pnl(c,20,20,530,500);pnl(c,570,20,530,500);
    tx(c,'지난 시간의 규칙 · 비탈길',285,66,30,BL);tx(c,'새 규칙 · 계단',835,66,30,OR);
    c.fillStyle='#24344a';c.beginPath();c.moveTo(70,base);c.lineTo(500,base-2.3*U3*.98);c.lineTo(500,base);c.closePath();c.fill();
    for(i=1;i<=2;i++){c.fillStyle='#4a3520';c.fillRect(620+i*145,base-i*U3,145,i*U3);tx(c,i+'칸',620+i*145+72,base-i*U3+34,26,OR)}
    ln(c,70,base,500,base,GR,4);ln(c,620,base,1055,base,GR,4);tx(c,'0',692,base+34,26,GR);
    var eh=e*p*U3,rx=80+eh/(2.3*U3*.98)*430,lv=Math.floor(e),sx=692+lv*145*p,sy=base-lv*U3*p-20;
    dot(c,rx,base-eh-20,20,BL);dot(c,sx,sy,20,OR);
    if(S.cur){
      [[190,155,80,base-52],[690,155,692,base-52]].forEach(function(r,k){
        if(f<1){var x=r[0]+(r[2]-r[0])*f*f,y=r[1]+(r[3]-r[1])*f*f;chunk(c,x,y,e);tx(c,'건네는 에너지',r[0]+40,108,26,YE)}
        else if(k===1&&e<1){var b=step2((T-1.2)/1);c.globalAlpha=1-.55*b;chunk(c,692+70*b,base-52-150*b,e);c.globalAlpha=1;tx(c,'못 받고 튕겨 나와요',800,190,30,RD)}});
      tx(c,'건넨 에너지: '+NM[S.cur],560,560,30,YE)}
    else tx(c,'노란 에너지를 건네 봐요. 공의 높이 = 가진 에너지',560,560,28,GR);
    pnl(c,20,585,1080,180);tx(c,'기록',60,625,26,LG,'left');tx(c,'건넨 양',250,625,26,LG);tx(c,'비탈길',600,625,26,BL);tx(c,'계단',900,625,26,OR);
    [['half','반 칸만큼','반 칸 높이','못 올라감'],['one','한 칸만큼','한 칸 높이','한 칸'],['two','두 칸만큼','두 칸 높이','두 칸']].forEach(function(r,k){var y=665+k*40;
      if(!S.got[r[0]]||(S.cur===r[0]&&T<2))return;tx(c,r[1],250,y,28,WH);tx(c,r[2],600,y,28,BL);tx(c,r[3],900,y,28,r[0]==='half'?RD:OR)})},
  done:function(S){return S.got.half&&S.got.one&&S.got.two}});

/* ④-1 입자 하나를 따라가며 에너지 모으기 */
var G2b={x:40,y:100,w:1040,h:255},V0=260;
function gas2(){var P=[],i;for(i=0;i<48;i++){var a=Math.random()*TAU;P.push({m:1,r:11,x:G2b.x+50+(i%12)*(G2b.w-100)/11,y:G2b.y+40+Math.floor(i/12)*(G2b.h-80)/3,vx:V0*Math.cos(a),vy:V0*Math.sin(a)})}
  for(i=0;i<500;i++)gas2Step(P,1/60);return P}
function gas2Step(P,dt){var i,j,p,q;for(i=0;i<P.length;i++){p=P[i];p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(p.x<G2b.x+p.r){p.x=G2b.x+p.r;p.vx=Math.abs(p.vx)}if(p.x>G2b.x+G2b.w-p.r){p.x=G2b.x+G2b.w-p.r;p.vx=-Math.abs(p.vx)}
    if(p.y<G2b.y+p.r){p.y=G2b.y+p.r;p.vy=Math.abs(p.vy)}if(p.y>G2b.y+G2b.h-p.r){p.y=G2b.y+G2b.h-p.r;p.vy=-Math.abs(p.vy)}}
  for(i=0;i<P.length;i++)for(j=i+1;j<P.length;j++){p=P[i];q=P[j];var dx=q.x-p.x,dy=q.y-p.y,R=p.r+q.r,d2=dx*dx+dy*dy;if(d2>=R*R||!d2)continue;
    var d=Math.sqrt(d2),nx=dx/d,ny=dy/d,rv=(q.vx-p.vx)*nx+(q.vy-p.vy)*ny;if(rv>=0)continue;p.vx+=rv*nx;p.vy+=rv*ny;q.vx-=rv*nx;q.vy-=rv*ny}}
function eOf(p){return (p.vx*p.vx+p.vy*p.vy)/(V0*V0)}   /* 평균 = 1 */
var BINW=.5,NB=8;
lab2('sc-qk4',{init:function(){return {P:gas2(),run:0,T:0,acc:0,s:[],bins:[0,0,0,0,0,0,0,0],fly:null,full:0}},
  act:function(a,S){if(a==='follow')S.run=Math.max(S.run,1);else{S.run=2}},
  draw:function(c,S,t,dt){
    var i,k;if(dt){
      if(S.run===2&&S.s.length<112){for(k=0;k<3&&S.s.length<112;k++){for(i=0;i<14;i++)gas2Step(S.P,1/60);add(S,eOf(S.P[18]))}}
      else{gas2Step(S.P,dt*.55);if(S.run===1&&S.s.length<12){S.acc+=dt;if(S.acc>.7){S.acc=0;add(S,eOf(S.P[18]));S.fly={t:t,k:Math.min(NB-1,Math.floor(S.s[S.s.length-1]/BINW))}}}}}
    function add(S,e){S.s.push(e);S.bins[Math.min(NB-1,Math.floor(e/BINW))]++}
    pnl(c,G2b.x,G2b.y,G2b.w,G2b.h,'#05070a');S.P.forEach(function(p,i){dot(c,p.x,p.y,p.r,i===18?YE:'#5c6b80')});
    var me=S.P[18];ringC(c,me.x,me.y,20,YE,3);
    tx(c,'뜨거운 상자 속 입자들이 부딪치며 에너지를 주고받아요 (빛을 내는 장면이 아니에요)',560,36,27,WH);
    tx(c,'같은 온도의 빛 진동 방식도 같은 규칙으로 에너지를 나눠 가져요 → 눈에 보이는 입자로 먼저!',560,78,26,YE);
    pnl(c,40,365,1040,385);
    for(k=0;k<NB;k++){var bx=75+k*124,n=S.bins[k];ln(c,bx,690,bx+104,690,GR,3);
      for(i=0;i<n;i++)dot(c,bx+12+(i%5)*20,678-Math.floor(i/5)*19,8,YE)}
    tx(c,'작음',125,728,30,WH);tx(c,'에너지의 크기 →',560,728,28,LG);tx(c,'큼',995,728,30,WH);
    tx(c,'모은 점 '+S.s.length+'개',60,402,28,LG,'left');
    if(S.fly&&t-S.fly.t<.45){var u=(t-S.fly.t)/.45,tx2=127+S.fly.k*124;dot(c,me.x+(tx2-me.x)*u,me.y+(660-me.y)*u,9,YE)}
    if(!S.run)tx(c,'「따라가기」를 눌러요',560,560,32,GR);
    if(S.s.length>=100){var mx=75+124*2;c.setLineDash([9,8]);ln(c,mx,425,mx,690,GN,4);c.setLineDash([]);box(c,mx+12,420,520,50,'#0b1119',8);tx(c,'점 전부의 평균 = 지난 시간의 평균 → 10이라고 해요',mx+22,455,23,GN,'left')}},
  done:function(S){return S.s.length>=100}});

/* ④-2 계단 자리만 남기기: 계단 규칙에서는 0, 1덩어리, 2덩어리 … 의 에너지만 있을 수 있다.
   남은 값들을 앞 화면과 같은 비율(볼츠만)로 평균 내면 d/(e^d−1) */
var CH4={s:[.1,'덩어리가 작을 때',BL],m:[1,'덩어리가 중간일 때',OR],b:[5,'덩어리가 클 때',PU]};
function mean4(d){return avgX(d)*10}
lab2('sc-qk4b',{init:function(){return {cur:null,at:0,got:{}}},
  act:function(a,S,t){S.cur=a;S.at=t;S.got[a]=1},
  draw:function(c,S,t){
    var X=function(e){return 100+e*160},Y0=450,H=300,i,d=S.cur?CH4[S.cur][0]:0,p=S.cur?step2((t-S.at-.2)/1.3):0;
    pnl(c,20,20,1080,495);
    tx(c,S.cur?CH4[S.cur][1]+' · 계단 자리의 에너지만 남겨요':'앞에서 모은 모양: 에너지가 클수록 드물어요',50,62,30,S.cur?CH4[S.cur][2]:LG,'left');
    if(S.cur){var sx=800,sy=250,sw=260,sh=150,n=Math.ceil(6/d),q;tx(c,'계단 한 칸 = 덩어리 하나',sx+sw/2,104,24,CH4[S.cur][2]);
      c.strokeStyle=CH4[S.cur][2];c.lineWidth=4;c.beginPath();c.moveTo(sx,sy);for(q=0;q<n;q++){var a=Math.min(q*d,6),b=Math.min((q+1)*d,6),yy=sy-a/6*sh;c.lineTo(sx+a/6*sw,yy);c.lineTo(sx+b/6*sw,yy)}c.stroke()}
    c.globalAlpha=S.cur?1-.86*p:1;for(i=0;i<60;i++){var h=Math.exp(-(i+.5)*.1)*H;box(c,X(i*.1),Y0-h,15,h,YE,2)}c.globalAlpha=1;
    ln(c,X(0)-4,Y0,X(6)+10,Y0,GR,3);tx(c,'에너지의 크기 →',1070,Y0+58,22,GR,'right');
    if(!S.cur){c.setLineDash([9,8]);ln(c,X(1),100,X(1),Y0,GN,4);c.setLineDash([]);tx(c,'평균 10',X(1)+10,120,28,GN,'left')}
    else{for(i=0;i*d<6;i++){var hh=Math.max(4,Math.exp(-i*d)*H);c.globalAlpha=p;box(c,X(i*d),Y0-hh,d<.5?9:30,hh,CH4[S.cur][2],3);c.globalAlpha=1;
        if(d>=.5)tx(c,i?i+'덩어리':'0',X(i*d)+15,Y0+36,24,CH4[S.cur][2])}
      if(p>=1){var m=avgX(d);c.setLineDash([9,8]);ln(c,X(m),100,X(m),Y0,WH,4);c.setLineDash([]);tx(c,'남은 값의 평균',X(m)+12,120,28,WH,'left');
        if(S.cur==='b'){tx(c,'거의 모두 0 !',X(1.3),260,34,RD,'left');tx(c,'1덩어리는 아주 드물어요',X(5)+15,Y0-24,22,PU)}}}
    pnl(c,20,530,1080,235);tx(c,'평균 에너지 (지난 시간 = 10)',50,568,28,LG,'left');
    [['s',0],['m',1],['b',2]].forEach(function(r){var k=r[0],y=590+r[1]*56;tx(c,CH4[k][1],50,y+32,24,CH4[k][2],'left');
      if(!S.got[k]||(S.cur===k&&t-S.at<1.5))return;var v=mean4(CH4[k][0]);box(c,270,y+6,Math.max(5,v*68),34,CH4[k][2],5);tx(c,'약 '+(v<1||v>9?v.toFixed(1):Math.round(v)),290+v*68,y+34,30,WH,'left')})},
  done:function(S){return S.got.s&&S.got.m&&S.got.b}});

/* ⑤ 진동수마다 덩어리 크기 */
var R5={dn:['높을수록 작게',[3,1,.3]],eq:['모두 같게',[1,1,1]],up:['높을수록 크게',[.1,1,5]]};
lab2('sc-qk5',{init:function(){return {got:{},at:{}}},
  act:function(a,S,t){if(!S.got[a]){S.got[a]=1;S.at[a]=t}},
  draw:function(c,S,t){
    tx(c,'바라는 모습: 높은 진동수의 평균 에너지가 아주 작게!',560,48,30,YE);
    ['dn','eq','up'].forEach(function(k,j){var y=70+j*232,on=S.got[k],r=R5[k];pnl(c,20,y,1080,218,on?'#12253a':'#0f1824');
      tx(c,r[0],40,y+44,30,on?WH:GR,'left');
      if(!on){tx(c,'「'+['작게','같게','크게'][j]+'」를 눌러요',660,y+120,28,GR);return}
      tx(c,'덩어리',40,y+105,24,LG,'left');tx(c,'평균',40,y+180,24,LG,'left');
      var p=step2((t-S.at[k])/.8);
      ['낮은','중간','높은'].forEach(function(n,i){var x=290+i*280,d=r[1][i],s=12+Math.min(62,d*14);
        tx(c,n+' 진동수',x+70,y+40,24,LG);box(c,x+70-s/2,y+105-s/2,s,s,OR,6);
        var v=avgX(d)*10;box(c,x,y+154,Math.max(4,v*16*p),36,PU,5);tx(c,(v<1?v.toFixed(1):Math.round(v)),x+v*16*p+12,y+182,28,WH,'left')})})},
  done:function(S){return S.got.dn&&S.got.eq&&S.got.up}});

/* ⑥ 평균 에너지의 새 그래프 */
lab2('sc-qk6',{init:function(){return {pts:0,line:0}},
  act:function(a,S,t){if(a==='line'&&!S.pts)S.pts=t-2;if(!S[a])S[a]=t||.01},
  draw:function(c,S,t){
    plan(c,10,P1,S.line&&t-S.line>1.6?'높은 칸일수록 작다':P2);
    var x0=110,y0=680,w=940,h=440,X=function(v){return x0+v/8*w};
    arr(c,x0,y0,x0+w+24,y0,GR,4);arr(c,x0,y0,x0,y0-h-60,GR,4);tx(c,'진동수 →',x0+w,y0+70,26,GR,'right');tx(c,'방식 하나의 평균 에너지',x0-6,y0-h-78,26,LG,'left');
    tx(c,'10',x0-30,y0-h+9,28,LG);tx(c,'0',x0-24,y0+9,28,LG);
    c.setLineDash([14,10]);ln(c,x0,y0-h,x0+w,y0-h,WH,4);c.setLineDash([]);tx(c,'지난 시간: 어느 방식이나 같다',x0+w,y0-h-20,28,WH,'right');
    if(S.pts)[[.2,'낮은',BL],[1.5,'중간',OR],[6,'높은',PU]].forEach(function(r,i){if(t-S.pts<i*.5)return;var y=y0-ratio(r[0])*h;c.setLineDash([6,8]);ln(c,X(r[0]),y,X(r[0]),y0,r[2],2);c.setLineDash([]);dot(c,X(r[0]),y,14,r[2]);tx(c,r[1],X(r[0]),y0+36,26,r[2])});
    else tx(c,'「점 세 개 찍기」를 눌러요',600,500,32,GR);
    if(S.line){var p=step2((t-S.line)/1.5);path(c,200,function(q){var v=q*p*8;return[X(v),y0-ratio(v)*h]},GN,6);if(p>=1)tx(c,'새 규칙',X(2.3)+20,y0-ratio(2.3)*h-6,30,GN,'left')}},
  done:function(S){return S.line}});

/* ⑦ 다시 곱하기 */
var T7={lo:[3000,'낮은 온도',RD],mid:[4000,'중간 온도',OR],hi:[5000,'높은 온도',YE]};
lab2('sc-qk7',{init:function(){return {mul:0,real:0,cur:'hi',got:{},at:0}},
  act:function(a,S,t){if(a==='mul'){if(!S.mul)S.mul=t||.01}else if(a==='real'){if(!S.mul)S.mul=t-2;S.real=1}else{if(!S.mul)S.mul=t-2;S.cur=a;S.got[a]=1;S.at=t}},
  draw:function(c,S,t){
    var T=T7[S.cur][0],x0=90,y0=650,w=960,h=420;
    plan(c,10,P1,'높은 칸일수록 작다');
    axes(c,x0,y0,w,h,'한 칸의 빛 에너지');
    var f=function(TT){return function(n){return planck(n,TT)*YS}};
    if(!S.mul){curve(c,x0,y0,w,h,function(n){return n*n/110},OR,5);curve(c,x0,y0,w,h,function(n){return .85*ratio(n)},BL,5);
      tx(c,'① 방식의 수',x0+w-10,y0-h+40,30,OR,'right');tx(c,'② 평균 에너지',x0+120,y0-h+40,30,BL,'left');tx(c,'둘을 곱하면?',560,y0-h*.55,36,YE);return}
    var p=step2((t-S.mul)/1.8);
    Object.keys(S.got).forEach(function(k){if(k!==S.cur){c.globalAlpha=.45;curve(c,x0,y0,w,h,f(T7[k][0]),T7[k][2],4);c.globalAlpha=1}});
    curve(c,x0,y0,w,h,f(T),T7[S.cur][2],7,p);tx(c,'① × ② · '+T7[S.cur][1],x0+w-10,y0-h+40,30,T7[S.cur][2],'right');
    if(S.real){for(var i=1;i<=30;i++){var nu=i*.33;dot(c,x0+nu/10*w,y0-planck(nu,T)*YS*h,7,WH)}tx(c,'● 지난 시간에 잰 것',x0+w-10,y0-h+82,28,WH,'right')}},
  done:function(S){return S.mul&&S.real&&Object.keys(S.got).length>=2}});

/* ⑧ 모두 더하기 */
var UNIT=(function(){var s=0,i;for(i=.05;i<=20;i+=.05)s+=planck(i,5000)*.05;return s})();
lab2('sc-qk8',{init:function(){return {add:0,shown:0}},
  act:function(a,S,t){if(!S.add)S.add=t||.01},
  draw:function(c,S,t){
    var T=S.add?t-S.add:0,nu=T*3.2,i,old=0,now=0;S.shown=T;for(i=.05;i<=nu&&i<=60;i+=.05){old+=rj(i,5000)*.05;now+=planck(i,5000)*.05}
    tx(c,'낮은 진동수 칸부터 하나씩 더해 가요',560,66,30,LG);
    pnl(c,30,110,1060,270);tx(c,'지난 시간의 계산 (① × 같은 ②)',60,164,34,RD,'left');
    pnl(c,30,420,1060,270);tx(c,'새 계산 (① × 작아지는 ②)',60,474,34,GN,'left');
    if(!S.add){tx(c,'「더하기」를 눌러요',560,270,30,GR);tx(c,'「더하기」를 눌러요',560,580,30,GR)}
    else{box(c,60,225,Math.min(1010,Math.max(2,420*old/UNIT)),80,RD,6);box(c,60,535,Math.max(2,420*now/UNIT),80,GN,6);
      if(420*old/UNIT>980){for(i=0;i<3;i++)arr(c,1000+i*26,265,1024+i*26,265,WH,6);tx(c,'끝없이 커져요',560,354,30,YE)}
      if(nu>14){ln(c,60+420,515,60+420,635,WH,4);tx(c,'여기서 멈춰요 · 끝이 있어요',500,590,32,WH,'left');tx(c,'자외선 파탄이 사라졌어요!',560,740,36,YE)}}},
  done:function(S){return S.add&&S.shown>5.5}});

/* ⑨ 1900년에는 */
function spring(c,x,y0,y1,col){c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.moveTo(x,y0);var n=8,i;for(i=1;i<n;i++)c.lineTo(x+(i%2?-16:16),y0+(y1-y0)*i/n);c.lineTo(x,y1);c.stroke()}
lab2('sc-qk9',{init:function(){return {old:0,now:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    tx(c,'덩어리 규칙을 어디에 썼을까?',560,56,32,LG);
    pnl(c,20,80,530,600,S.old?'#12253a':'#0f1824');pnl(c,570,80,530,600,S.now?'#12253a':'#0f1824');
    tx(c,'1900년 · 플랑크',285,132,32,S.old?YE:GR);tx(c,'오늘 우리',835,132,32,S.now?YE:GR);
    var i;if(S.old){box(c,60,160,90,400,'#6b4a3a',8);box(c,420,160,90,400,'#6b4a3a',8);
      for(i=0;i<4;i++){var y=205+i*95,a=18*Math.sin(t*(2+i*.6)+i);spring(c,105,y-36,y+a,LG);dot(c,105,y+a+10,14,OR);spring(c,465,y-36,y-a,LG);dot(c,465,y-a+10,14,OR)}
      path(c,120,function(p){return[160+p*250,360+40*Math.sin(p*18-t*4)]},YE,5);
      tx(c,'벽 속에서 떨며',285,610,30,WH);tx(c,'빛을 주고받는 것',285,652,30,WH)}
    else tx(c,'「1900년의 생각」',285,380,30,GR);
    if(S.now){box(c,620,170,430,390,'#aeb6c2',10);box(c,636,186,398,358,'#05070a',0);
      for(i=1;i<=3;i++){var yy=240+(i-1)*120;path(c,100,function(p){return[636+p*398,yy+38*Math.sin(i*Math.PI*p)*Math.cos(i*t*2.2)]},[BL,GN,PU][i-1],5)}
      tx(c,'상자 속 빛의',835,610,30,WH);tx(c,'진동 방식',835,652,30,WH)}
    else tx(c,'「오늘 우리가 한 것」',835,380,30,GR);
    if(S.old)tx(c,'1900년: 잰 값에 맞는 식 → 두 달 뒤 「덩어리로 나누면 이 식이 나온다」',560,736,28,YE);
    note(c,'')},
  done:function(S){return S.old&&S.now}});

/* 빛으로 전자 꺼내기 */
var COL=[['빨강',1.9,'#ff453a'],['초록',2.3,'#30d158'],['파랑',2.7,'#2f7bff']],W11=2.1;
function metal(c,x,y,h){box(c,x,y,70,h,'#8e8e93',8);box(c,x+52,y,18,h,'#b8b8bd',8)}
function elc(c,x,y){dot(c,x,y,12,BL);tx(c,'−',x,y+8,22,'#000')}
var PRED={a:null,b:null},Q10=[['a','① 빨간빛을 아주 세게 비추면?',['전자가 나온다','안 나온다']],['b','② 빛을 더 세게 하면 전자 하나의 에너지는?',['커진다','같다']]];
lab2('sc-qk10',{init:function(){PRED.a=PRED.b=null;return {save:0}},
  act:function(a,S){if(PRED.a!=null&&PRED.b!=null)S.save=1},
  grab:function(S,x,y){if(!S.save)Q10.forEach(function(q,i){[0,1].forEach(function(j){if(hit(x,y,60+j*320,484+i*150,300,66))PRED[q[0]]=j})});return false},drag:function(){},
  draw:function(c,S,t){
    pnl(c,20,20,1080,370,'#05070a');metal(c,140,60,290);
    for(var i=0;i<12;i++)elc(c,160+(i%2)*28,86+i*21+3*Math.sin(t*5+i));
    tx(c,'금속 (속에 전자)',175,378,24,LG);
    for(i=0;i<3;i++)path(c,120,function(p){var x=1060-p*760;return[x,130+i*90+22*Math.sin(x*.05+t*6+i)]},YE,5);
    arr(c,520,375,320,375,YE,5);tx(c,'빛',560,385,28,YE,'left');
    tx(c,'나오려면 에너지가 어느 만큼 이상 필요 → 이 최소 에너지를 「일함수」라고 해요',650,52,23,WH);
    tx(c,'빛을 물결로만 생각하면? 셀수록 전자를 세게 흔들 것 같아요',560,424,28,LG);
    Q10.forEach(function(q,i){tx(c,q[1],60,466+i*150,30,WH,'left');[0,1].forEach(function(j){chip(c,60+j*320,484+i*150,300,66,q[2][j],PRED[q[0]]===j)})});
    if(S.save)tx(c,'✓ 예상을 적었어요',900,748,30,GN)},
  done:function(S){return !!S.save}});

/* ⑪ 실험 */
var R11=[['색',20,COL,210,'col'],['세기',94,[['약하게'],['세게']],210,'int']];
function chips(c,S){R11.forEach(function(r){tx(c,r[0],50,r[1]+42,30,LG,'left');r[2].forEach(function(o,i){chip(c,170+i*r[3],r[1],r[3]-14,62,o[0],S[r[4]]===i,o[2])})})}
function chipTap(S,x,y){R11.forEach(function(r){r[2].forEach(function(o,i){if(hit(x,y,170+i*r[3],r[1],r[3]-14,62)){S[r[4]]=i;S.shot=0}})});return false}
function beam(c,t,col,n,x1,y1,x2,y2){for(var i=0;i<n;i++){var p=((t*.6+i/n)%1),x=x1+(x2-x1)*p,y=y1+(y2-y1)*p+((i*47)%9-4)*14;ln(c,x,y,x+34,y+(y2-y1)/(x2-x1)*34,col,6)}}
lab2('sc-qk11',{init:function(){return {col:0,int:1,shot:0,log:[],seen:{}}},
  act:function(a,S,t){S.shot=t||.01;var k=S.col+'-'+S.int;if(!S.seen[k]){S.seen[k]=1;S.log.push([S.col,S.int]);S.log.sort(function(p,q){return p[0]-q[0]||p[1]-q[1]})}},
  grab:chipTap,drag:function(){},
  draw:function(c,S,t){
    chips(c,S);
    var col=COL[S.col],out=col[1]>W11,n=S.int?8:2,i;
    pnl(c,30,175,700,285,'#05070a');metal(c,80,192,230);tx(c,'금속 (세슘)',120,450,22,LG);
    if(S.shot){beam(c,t,col[2],n*2,720,200,160,310);
      if(out){var v=110+(col[1]-W11)*190;for(i=0;i<n;i++){var u=(t-S.shot)*v/480-i/n;if(u>0){var q=u%1;elc(c,165+q*540,420-i*(150/n)-30)}}}
      else tx(c,'전자가 안 나와요',450,420,32,WH)}
    else tx(c,'「비추기」를 눌러요',430,320,30,GR);
    pnl(c,750,175,340,285);tx(c,'나온 전자의 수',920,215,28,WH);tx(c,'전자 하나의 가장 큰 에너지',920,338,24,WH);
    if(S.shot){if(out){box(c,780,240,n*30,44,BL,6);tx(c,S.int?'많음':'적음',792,272,28,'#000','left');box(c,780,365,(col[1]-W11)*440,44,YE,6)}else{tx(c,'0',920,272,36,RD);tx(c,'—',920,398,36,GR)}}
    pnl(c,30,476,1060,290);tx(c,'기록',50,514,28,WH,'left');['색','세기','전자 수','전자 하나의 가장 큰 에너지'].forEach(function(h,i){tx(c,h,[190,330,500,850][i],514,24,GR)});
    S.log.forEach(function(r,i){var y=552+i*40,cl=COL[r[0]],o=cl[1]>W11;tx(c,cl[0],190,y,28,cl[2]);tx(c,r[1]?'세게':'약하게',330,y,28,WH);
      if(o){box(c,430,y-22,r[1]?150:40,24,BL,4);box(c,700,y-22,(cl[1]-W11)*500,24,YE,4)}else{tx(c,'안 나옴',500,y,28,RD);tx(c,'—',850,y,28,GR)}});
    if(!S.log.length&&PRED.a!=null)tx(c,'내 예상: 빨강 세게 → '+Q10[0][2][PRED.a]+' · 세게 하면 에너지 → '+Q10[1][2][PRED.b],560,640,28,LG)},
  done:function(S){return S.seen['0-1']&&((S.seen['1-0']&&S.seen['1-1'])||(S.seen['2-0']&&S.seen['2-1']))}});

/* ⑫ 광자 */
lab2('sc-qk12',{init:function(){return {col:0,int:0,shot:0,seen:{}}},
  act:function(a,S,t){S.shot=t||.01;S.seen[S.col+'-'+S.int]=1},
  grab:chipTap,drag:function(){},
  draw:function(c,S,t){
    chips(c,S);
    var col=COL[S.col],E=col[1],out=E>W11,n=S.int?8:2,T=S.shot?t-S.shot:0,i;
    pnl(c,30,175,1060,305,'#05070a');metal(c,90,195,250);tx(c,'금속',125,470,22,LG);
    if(S.shot){for(i=0;i<n;i++){var y=215+i*(212/7),p=T*.7-i*.06;if(n===2)y=270+i*110;if(p<1){if(p>0)dot(c,1050-p*880,y,9+E*4,col[2])}else if(out){var q=((p-1)*(.5+(E-W11)*.45))%1.1;if(q<1)elc(c,170+q*880,y)}}
      if(!out&&T>1.6)tx(c,'광자를 받아도 못 빠져나와요',620,335,34,WH)}
    else tx(c,'색과 세기를 고르고 「던지기」',600,335,30,GR);
    pnl(c,30,496,1060,270);tx(c,'덩어리 하나를 전자 하나가 받으면',60,536,28,WH,'left');
    var sc=230,x0=420,need=x0+W11*sc;tx(c,'덩어리의 에너지 h × 진동수',60,598,26,LG,'left');tx(c,'남는 것 = 전자의 운동',60,668,26,LG,'left');
    if(S.shot){box(c,x0,574,E*sc,34,col[2],5);c.setLineDash([9,7]);ln(c,need,560,need,700,WH,4);c.setLineDash([]);tx(c,'나오는 데 필요(일함수)',need,730,24,WH,'right');
      if(out)box(c,x0,644,(E-W11)*sc,34,YE,5);else tx(c,'모자라요',x0,670,30,RD,'left');
      tx(c,'덩어리 '+n+'개 → '+(out?'전자 '+n+'개':'전자 0개'),1060,536,30,out?BL:RD,'right')}},
  done:function(S){return Object.keys(S.seen).length>=3&&Object.keys(S.seen).some(function(k){return k[0]!=='0'})&&(S.seen['0-0']||S.seen['0-1'])}});

/* ⑬ 두 실험 */
function fringe(c,t,x,y,w,h){pnl(c,x,y,w,h,'#05070a');var i,sx=x+70,mid=y+h/2,s1=mid-60,s2=mid+60,bx=x+200;
  for(i=0;i<6;i++){var r=((t*40+i*34)%200);c.strokeStyle='rgba(100,210,255,'+(.7*(1-r/220))+')';c.lineWidth=4;[s1,s2].forEach(function(sy){c.beginPath();c.arc(bx,sy,r,-1.15,1.15);c.stroke()});if((t*40+i*34)%200<130)ln(c,sx+((t*40+i*34)%130),y+60,sx+((t*40+i*34)%130),y+h-60,'rgba(100,210,255,.5)',4)}
  box(c,bx-6,y+40,12,s1-y-55,GR,3);box(c,bx-6,s1+15,12,90,GR,3);box(c,bx-6,s2+15,12,y+h-s2-55,GR,3);
  for(i=0;i<h-80;i+=4){var v=Math.pow(Math.cos((i-(h-80)/2)*.075),2);c.fillStyle='rgba(100,210,255,'+v+')';c.fillRect(x+w-70,y+40+i,40,4)}}
function popping(c,t,x,y,w,h){pnl(c,x,y,w,h,'#05070a');metal(c,x+50,y+60,h-120);for(var i=0;i<4;i++){var p=(t*.55+i*.25)%1,yy=y+100+i*(h-200)/3;if(p<.5)dot(c,x+w-40-(p/.5)*(w-170),yy,18,PU);else{var q=(p-.5)*2;elc(c,x+125+q*(w-170),yy)}}}
lab2('sc-qk13',{init:function(){return {wave:0,pe:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    [['wave','두 틈 실험',fringe,30,'밝고 어두운 줄무늬','겹쳐 세지고 약해짐 = 간섭'],['pe','광전효과',popping,570,'전자가 하나씩 톡','에너지를 덩어리로 줌']].forEach(function(r){
      if(S[r[0]]){tx(c,r[1],r[3]+260,80,34,WH);r[2](c,t,r[3],110,520,500);tx(c,r[4],r[3]+260,660,30,LG);tx(c,r[5],r[3]+260,708,30,YE)}
      else{pnl(c,r[3],110,520,500);tx(c,r[1],r[3]+260,370,36,GR)}});
    note(c,'두 실험을 간단히 나타낸 그림')},
  done:function(S){return S.wave&&S.pe}});

/* ⑬-2 색 줄 */
var LINES=[[410,'#8a5cff'],[434,'#5a6cff'],[486,'#32c8ff'],[656,'#ff453a']];
function wlCol(l){return l<450?'#7a4dff':l<490?'#2f7bff':l<520?'#32c8c8':l<565?'#30d158':l<590?'#ffd60a':l<630?'#ff9f0a':'#ff453a'}
function spec(l){return 120+(l-390)/(700-390)*900}
lab2('sc-qk13b',{init:function(){return {oven:0,h:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    [['oven','뜨거운 가마의 빛',60],['h','뜨거운 수소 기체의 빛',410]].forEach(function(r){var y=r[2],on=S[r[0]],l,i;pnl(c,20,y,1080,320,on?'#12253a':'#0f1824');tx(c,r[1],50,y+46,32,on?WH:GR,'left');
      if(!on){tx(c,'?',560,y+210,80,GR);return}
      if(r[0]==='oven'){dot(c,150,y+120,44,'#ffc45a');}else{box(c,90,y+96,130,48,'#26303f',24);box(c,100,y+108,110,24,'rgba(255,110,170,'+(.75+.2*Math.sin(t*9))+')',12)}
      c.fillStyle='rgba(174,182,194,.5)';c.beginPath();c.moveTo(330,y+160);c.lineTo(380,y+70);c.lineTo(430,y+160);c.closePath();c.fill();ln(c,230,y+120,355,y+120,WH,5);ln(c,405,y+120,520,y+140,WH,3);tx(c,'프리즘',380,y+192,22,LG);
      box(c,120,y+210,900,70,'#05070a',0);
      if(r[0]==='oven')for(l=390;l<700;l+=2){c.fillStyle=wlCol(l);c.fillRect(spec(l),y+210,7,70)}
      else LINES.forEach(function(q){box(c,spec(q[0])-4,y+210,8,70,q[1],0)});
      tx(c,'보라',130,y+308,22,LG,'left');tx(c,'빨강',1010,y+308,22,LG,'right')});
    note(c,'눈에 보이는 빛만 나타낸 모형')},
  done:function(S){return S.oven&&S.h}});

/* 내 말로 */
lab('sc-qm2',{init:function(){return {a:0,b:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    tx(c,'「높은 진동수의 방식은',560,130,44,WH);tx(c,'왜 에너지를 덜 가질까?」',560,190,44,WH);
    pnl(c,60,260,1000,220,S.a?'#12253a':'#0f1824');tx(c,'도움말',90,308,28,BL,'left');
    if(S.a){tx(c,'진동수가 높으면 덩어리가 ______ 서,',560,376,38,WH);tx(c,'그만한 에너지를 얻는 일이 ______ 때문이다.',560,436,38,WH)}
    else tx(c,'먼저 도움말 없이 말해 봐요',560,400,32,GR);
    pnl(c,60,500,1000,220,S.b?'#12253a':'#0f1824');tx(c,'예시',90,548,28,YE,'left');
    if(S.b){tx(c,'진동수가 높으면 덩어리가 커서,',560,616,38,YE);tx(c,'그만한 에너지를 얻는 일이 드물기 때문이다.',560,676,38,YE)}
    else tx(c,'내 말로 말한 뒤에 열어요',560,640,30,GR)},
  done:function(S){return S.b}});

/* 확인 문제 그림 (답을 미리 보여 주지 않음) */
function qpic(id,f){var sc=document.getElementById(id);if(!sc)return;var c=hi(sc.querySelector('canvas.qpic'),640,560);
  function d(){c.clearRect(0,0,640,560);box(c,0,0,640,560,'#0b1119',16);f(c);tx(c,'모형 그림',320,540,22,GR)}d();reg(id,{enter:d})}
qpic('sc-qq1',function(c){[[60,40],[250,100],[440,170]].forEach(function(r,k){for(var i=0;i*r[1]<=340;i++)ln(c,r[0],450-i*r[1],r[0]+140,450-i*r[1],OR,5);tx(c,['작은','중간','큰'][k]+' 덩어리',r[0]+70,495,26,LG)})});
qpic('sc-qq2',function(c){path(c,200,function(p){return[50+p*540,180+60*Math.sin(p*Math.PI*4)]},BL,6);path(c,400,function(p){return[50+p*540,390+60*Math.sin(p*Math.PI*14)]},PU,6);tx(c,'낮은 진동수',320,80,30,BL);tx(c,'높은 진동수',320,490,30,PU)});
qpic('sc-qq3',function(c){metal(c,90,120,320);for(var i=0;i<8;i++)dot(c,260+(i%4)*90+(i>3?40:0),170+i*34,16,'#ff453a');tx(c,'빨간빛을 세게',320,60,30,LG)});

/* 표지: 1차시의 잰 곡선과 옛 계산 (덩어리·답은 그리지 않음) */
function cover(c,t){
  var g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#0a0f1a');g.addColorStop(1,'#050608');c.fillStyle=g;c.fillRect(0,0,1920,1080);
  var x0=1000,y0=690,w=820,h=560,p=Math.min(1,(t%10)/6),Y=.6/PMAX;
  ln(c,x0,y0,x0+w,y0,'#3a3a3c',4);ln(c,x0,y0,x0,y0-h,'#3a3a3c',4);
  curve(c,x0,y0,w,h,function(n){return rj(n,5000)*Y},RD,8,p);curve(c,x0,y0,w,h,function(n){return planck(n,5000)*Y},GN,8,p);
  tx(c,'계산한 것',x0+w*.36,y0-h+30,34,RD,'left');tx(c,'잰 것',x0+w-10,y0-70,34,GN,'right');
  for(var i=0;i<40;i++){var a=(i*97%820),b=(i*53%560),s=.5+.5*Math.sin(t*1.5+i);dot(c,x0+a,y0-b,2+s*2,'rgba(150,170,210,'+(.12+.2*s)+')')}
}
/* 정리 카드 */
var END=[
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);for(var i=1;i<=3;i++){c.fillStyle='#4a3520';c.fillRect(60+i*90,270-i*65,90,i*65)}ln(c,60,270,420,270,GR,3);var k=Math.floor(t)%4;dot(c,105+k*90,270-k*65-16,15,OR)},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var p=Math.min(1,(t%5)/3);ln(c,40,260,440,260,GR,3);ln(c,40,260,40,20,GR,3);curve(c,40,260,400,230,function(n){return planck(n,5000)/PMAX*.8},GN,5,p);for(var i=1;i<=14;i++){var nu=i*.7;dot(c,40+nu*40,260-planck(nu,5000)/PMAX*.8*230,5,WH)}},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);popping(c,t,20,10,432,280)}];
(function(){
  function anim(id,fn){var rf=0,t0=0;function lp(ts){if(!t0)t0=ts;fn((ts-t0)/1000);rf=requestAnimationFrame(lp)}
    reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
  var cc=hi(document.getElementById('coverCv'),1920,1080);anim('sc-cover',function(t){cover(cc,t)});
  var ec=$$('#sc-end canvas.endc'),cs=ec.map(function(e){return hi(e,472,300)});
  anim('sc-end',function(t){cs.forEach(function(c,i){END[i](c,472,300,t)})});
})();
