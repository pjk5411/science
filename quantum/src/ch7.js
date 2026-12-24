/* 양자역학 7차시 「다음 점은 어디에 찍힐까」 · 장면 그림과 모의실험 · jaeverse 과학 박재국
   도구는 ch1.js 앞부분을 같이 쓴다(빌드가 붙임). 모두 교육용 모형이다.
   화면 자리 u(-1~1)에서 두 길의 길이 차이 d = 2u (파장 칸), 더한 진폭 = 2|cos(πd)| */
var TIPFX1={},TIPFX=TIPFX1;
function hit(x,y,bx,by,w,h){return x>=bx&&x<=bx+w&&y>=by&&y<=by+h}
function P2(u){var k=Math.cos(2*Math.PI*u);return k*k}
function E7(u){return Math.exp(-1.6*u*u)}
function fr(u){return E7(u)*P2(u)}
function amp(d){return 2*Math.abs(Math.cos(Math.PI*d))}
function f1(v){v=Math.round(v*10)/10;return String(v)}
function bins(c,list,x,y,w,h,n,col,max){var a=[],i;for(i=0;i<n;i++)a.push(0);list.forEach(function(u){a[Math.min(n-1,Math.floor((u+1)/2*n))]++});
  var m=max||Math.max.apply(null,a)||1;for(i=0;i<n;i++){var v=a[i]/m*h;box(c,x+i*w/n+2,y-v,w/n-4,v,col||YE,3)}}
/* 물결 한 줄: ph 는 파장 칸 단위 어긋남, A 는 높이(px) */
function wave(c,x,y,w,A,ph,col,lw,t){path(c,160,function(p){return[x+p*w,y-A*Math.sin(TAU*(p*3-ph)-t*3)]},col,lw||5)}
function mid(c,x,y,w){c.setLineDash([6,10]);ln(c,x,y,x+w,y,'#48566a',2);c.setLineDash([])}

/* 7-2 · 다음 점 맞히기 (화면을 다섯 칸으로) */
var CN=['①','②','③','④','⑤'];
function cellOf(u){return Math.min(4,Math.floor((u+1)/2*5))}
lab('sc-qk2',{init:function(){return {pick:null,dots:[],rec:[],runs:[],q:0,msg:''}},
  act:function(a,S){if(a==='one'){if(S.pick==null){S.msg='먼저 칸 하나를 눌러 골라요';return}
        var u=sample(fr);S.dots.push([u,Math.random()]);S.rec.push({p:S.pick,h:cellOf(u)});if(S.rec.length>5)S.rec.shift();S.one=(S.one||0)+1;S.msg=''}
    else if(S.runs.length<3){var r=[];for(var i=0;i<300;i++)r.push(sample(fr));S.runs.push({l:r,n:0})}},
  grab:function(S,x,y){if(y>70&&y<320&&x>=60&&x<=1060){S.pick=Math.floor((x-60)/200);S.msg=''}return false},drag:function(){},
  draw:function(c,S,t,dt){
    var i;tx(c,'화면의 다섯 칸 · 하나를 눌러 골라요',560,48,28,WH);
    box(c,60,70,1000,250,'#05070a');for(i=0;i<5;i++){ringR(c,62+i*200,72,196,246,S.pick===i?YE:'#2c3a4d');tx(c,CN[i],160+i*200,110,28,S.pick===i?YE:GR)}
    S.dots.forEach(function(d,k){dot(c,560+d[0]*500,130+d[1]*170,k===S.dots.length-1?11:6,k===S.dots.length-1?YE:WH)});
    pnl(c,30,340,360,410);tx(c,'하나씩 보낸 기록',210,384,26,WH);
    if(!S.rec.length)tx(c,S.msg||'아직 없어요',210,560,24,S.msg?YE:GR);
    S.rec.forEach(function(r,k){var y=440+k*58,ok=r.p===r.h;tx(c,'고름 '+CN[r.p]+'  →  찍힘 '+CN[r.h],60,y,26,WH,'left');tx(c,ok?'✓':'✗',360,y,30,ok?GN:RD)});
    pnl(c,410,340,680,410);tx(c,'300개를 모은 모양',750,384,26,WH);
    for(i=0;i<3;i++){var y=500+i*115,R=S.runs[i];ln(c,440,y,1060,y,'#48566a',2);tx(c,(i+1)+'번째',440,y-70,22,GR,'left');
      if(R){R.n=Math.min(300,R.n+dt*200);bins(c,R.l.slice(0,Math.floor(R.n)),440,y,620,82,40,YE,Math.max(1,R.n/11))}else tx(c,'?',750,y-30,34,GR)}
    note(c,'모의실험')},
  done:function(S){return S.one>=5&&S.runs.length===3&&S.runs[2].n>=300}});

/* 7-3 · 주사위처럼 */
var PB=[-1,-.667,-.333,0,.333,.667,1];
lab('sc-qk3',{init:function(){return {d:{},p:{}}},
  act:function(a,S){var k=a[0],n=+a.slice(1),l=[],i;for(i=0;i<n;i++)l.push(k==='d'?Math.random()*2-1:sample(function(u){return E7(u*1.3)}));S[k][n]=l},
  draw:function(c,S,t){
    tx(c,'주사위 (눈 1~6)',285,46,30,WH);tx(c,'광자 (화면 자리 6칸)',835,46,30,WH);
    [6,60,600].forEach(function(n,r){var y0=66+r*228;[['d',30,BL],['p',580,YE]].forEach(function(s){var x=s[1],l=S[s[0]][n];pnl(c,x,y0,510,214);tx(c,n+(s[0]==='d'?'번':'개'),x+22,y0+38,26,l?WH:GR,'left');
      if(l){var a=[0,0,0,0,0,0];l.forEach(function(u){a[Math.min(5,Math.floor((u+1)*3))]++});var m=Math.max.apply(null,a)||1;a.forEach(function(v,i){var h=v/m*100;box(c,x+48+i*72,y0+180-h,52,h,s[2],4);tx(c,String(v),x+74+i*72,y0+170-h,22,LG);tx(c,s[0]==='d'?String(i+1):'·',x+74+i*72,y0+206,20,GR)})}
      else tx(c,'?',x+255,y0+130,50,GR)})});
    note(c,'모의실험 · 막대 위 숫자는 나온 수')},
  done:function(S){return S.d[600]&&S.p[600]}});

/* 7-4 · 물결 두 개 */
function kind(ph){var f=((ph%1)+1)%1;return Math.abs(f-.5)<.04?'half':(f<.04||f>.96)?'same':(Math.abs(f-.25)<.04||Math.abs(f-.75)<.04)?'quar':null}
var KN={same:['나란히','크게 흔들려요'],half:['반 칸 어긋남','잔잔해요'],quar:['4분의 1 칸','중간이에요']};
lab('sc-qk4',{init:function(){return {ph:.12,got:{},x0:0,p0:0,msg:'',seen:0}},
  act:function(a,S){var k=kind(S.ph);if(k){S.got[k]=1;S.msg=''}else S.msg='나란히·반 칸·4분의 1 칸에 맞춰 기록해요'},
  grab:function(S,x,y){if(y>220&&y<400){S.x0=x;S.p0=S.ph;return true}return false},
  drag:function(S,x){S.seen=1;var p=S.p0+(x-S.x0)/313;p=Math.max(-1,Math.min(1,p));var q=Math.round(p*4)/4;S.ph=Math.abs(p-q)<.05?q:p},
  draw:function(c,S,t){
    var x=90,w=940,A=44;
    pnl(c,30,20,1060,180);tx(c,'물결 가',60,56,26,BL,'left');mid(c,x,125,w);wave(c,x,125,w,A,0,BL,5,t);
    pnl(c,30,214,1060,180);tx(c,'물결 나 · 옆으로 끌어요 ⇆',60,250,26,OR,'left');mid(c,x,320,w);wave(c,x,320,w,A,S.ph,OR,5,t);
    pnl(c,30,408,1060,230,'#12253a');tx(c,'더한 물결',60,446,26,YE,'left');if(!S.seen)tx(c,'물결 나를 끌어 보면 보여요',560,546,30,GR);else mid(c,x,536,w),path(c,160,function(p){return[x+p*w,536-A*(Math.sin(TAU*p*3-t*3)+Math.sin(TAU*(p*3-S.ph)-t*3))]},YE,6);
    ['same','half','quar'].forEach(function(k,i){var bx=30+i*357,on=S.got[k];pnl(c,bx,652,346,96,on?'#12253a':'#0f1824');tx(c,KN[k][0],bx+173,690,26,on?WH:GR);tx(c,on?KN[k][1]:'?',bx+173,730,26,on?YE:GR)});
    if(S.msg)tx(c,S.msg,700,446,24,LG);
    note(c,'')},
  done:function(S){return S.got.same&&S.got.half&&S.got.quar}});

/* 7-5 · 화면의 점 P 까지 두 길 */
var PY0=185,PH=140;
function setP(S,y){var u=Math.max(-1,Math.min(1,(y-PY0)/PH)),q=Math.round(u*8)/8;S.u=Math.abs(u-q)<.035?q:u}
lab('sc-qk5',{init:function(){return {u:.125,rec:[],msg:''}},
  act:function(a,S){if(S.rec.some(function(r){return Math.abs(r-S.u)<.03}))return;S.rec.push(S.u);if(S.rec.length>4)S.rec.shift()},
  grab:function(S,x,y){return x>640&&y<360},
  drag:function(S,x,y){setP(S,y)},
  draw:function(c,S,t){
    var u=S.u,d=2*u,py=PY0+u*PH,a=amp(d);
    pnl(c,30,20,1060,336);box(c,70,160,70,50,'#3a3a3c',10);tx(c,'광원',105,246,22,GR);
    wall(c,360,36,340,[145,225],30);tx(c,'틈 A',320,128,22,BL);tx(c,'틈 B',320,262,22,OR);
    ln(c,140,185,360,145,'#48566a',3);ln(c,140,185,360,225,'#48566a',3);
    box(c,780,36,16,304,'#e5e5ea',4);tx(c,'화면',830,52,22,GR,'left');
    ln(c,360,145,780,py,BL,4);ln(c,360,225,780,py,OR,4);dot(c,780,py,15,YE);tx(c,'P ↕ 끌어요',815,py+9,26,YE,'left');
    var ad=Math.abs(d);tx(c,'길이 차이: 파장 '+(Math.abs(ad*4-Math.round(ad*4))<.02?'':'약 ')+(Math.round(ad*100)/100)+'칸',560,336,24,LG);
    [['A에서 온 흔들림',BL,0],['B에서 온 흔들림',OR,d]].forEach(function(r,i){var y=420+i*76;tx(c,r[0],40,y+8,24,r[1],'left');mid(c,290,y,480);wave(c,290,y,480,26,r[2],r[1],4,t)});
    tx(c,'더한 흔들림',40,602,24,YE,'left');if(!S.rec.length)tx(c,'기록하면 보여요',530,603,26,GR);else mid(c,290,594,480),path(c,160,function(p){return[290+p*480,594-26*(Math.sin(TAU*p*3-t*3)+Math.sin(TAU*(p*3-d)-t*3))]},YE,5);
    pnl(c,800,378,290,370);tx(c,'기록',945,418,26,WH);
    if(!S.rec.length)tx(c,'아직 없어요',945,560,24,GR);
    S.rec.forEach(function(r,i){var y=462+i*70,aa=amp(2*r),s=aa>1.8?'크게':aa<.3?'잔잔':'중간';tx(c,'차이 '+(Math.round(Math.abs(2*r)*100)/100)+'칸',820,y,23,LG,'left');tx(c,s,1070,y,28,aa>1.8?YE:aa<.3?GN:WH,'right');box(c,820,y+14,Math.max(4,aa/2*250),14,YE,4)});
    tx(c,'지금 더한 크기 '+(S.rec.length?f1(a):'?'),290,680,30,YE,'left');
    note(c,'확률을 계산하는 값을 물결로 그린 모형 · 길이와 파장은 과장')},
  done:function(S){return S.rec.length>=3&&S.rec.some(function(r){return amp(2*r)>1.8})&&S.rec.some(function(r){return amp(2*r)<.3})}});

/* 7-6 · 진폭 → 확률 (정사각형 넓이) */
var R6=[['one','한 틈만',1,null,'1','1'],['same','두 틈, 나란히',2,0,'2','4'],['half','두 틈, 반 칸',0,.5,'0','0'],['quar','두 틈, 4분의 1 칸',Math.SQRT2,.25,'약 1.4','2']];
lab('sc-qk6',{init:function(){return {one:1}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    tx(c,'P에 온 흔들림',300,44,26,LG);tx(c,'더한 크기',625,44,26,LG);tx(c,'확률 (정사각형 넓이)',930,44,26,LG);
    R6.forEach(function(r,i){var y=62+i*172,on=S[r[0]];pnl(c,30,y,1060,160,on?'#12253a':'#0f1824');tx(c,r[1],56,y+40,28,on?WH:GR,'left');
      if(!on){tx(c,'?',625,y+100,46,GR);return}
      mid(c,70,y+102,440);if(r[3]==null)wave(c,70,y+102,440,20,0,BL,4,t);else path(c,160,function(p){return[70+p*440,y+102-20*(Math.sin(TAU*p*3-t*3)+Math.sin(TAU*(p*3-r[3])-t*3))]},YE,4);
      tx(c,r[4],625,y+102,46,YE);
      var L=r[2]*62,bx=790,by=y+18;if(L>0){box(c,bx,by+124-L,L,L,'#ff9f0a',3);ringR(c,bx,by+124-L,L,L,WH);if(r[2]===2){ln(c,bx+62,by,bx+62,by+124,'#0b1119',3);ln(c,bx,by+62,bx+124,by+62,'#0b1119',3)}}else ln(c,bx,by+124,bx+62,by+124,GR,5);
      tx(c,r[5]+'칸',1000,y+100,40,WH)});
    note(c,'한 틈만 열었을 때의 확률을 1칸으로 정해 비교해요')},
  done:function(S){return S.same&&S.half&&S.quar}});

/* 7-7 · 순서 비교 */
var GX=90,GW=940;
var EXP7=(function(){var l=[],i;for(i=0;i<900;i++)l.push([sample(P2),Math.random()]);return l})();
lab('sc-qk7',{init:function(){return {u:.06,rec:[],cmp:0,msg:''}},
  act:function(a,S,t){if(a==='rec'){if(S.rec.every(function(r){return Math.abs(r-S.u)>.03}))S.rec.push(S.u)}else if(S.rec.length>=6)S.cmp=S.cmp||t||.01;else S.msg='6곳을 기록하면 겹쳐 볼 수 있어요'},
  grab:function(S,x,y){return y<600},
  drag:function(S,x){var u=Math.max(-1,Math.min(1,(x-GX)/GW*2-1)),q=Math.round(u*8)/8;S.u=Math.abs(u-q)<.02?q:u},
  draw:function(c,S,t){
    var u=S.u,px=GX+(u+1)/2*GW,v=4*P2(u);
    tx(c,'P를 좌우로 끌어요 ⇆',560,38,28,YE);
    [['(가) 따로 제곱한 뒤 더하기',60,BL,function(){return 2},'1² + 1² = 2'],['(나) 먼저 더한 뒤 제곱하기',300,OR,function(q){return 4*P2(q)},'(더한 크기 '+f1(amp(2*u))+')² = '+f1(v)]].forEach(function(g){
      var y=g[1],base=y+210;pnl(c,30,y,1060,226);tx(c,g[0],56,y+38,28,g[2],'left');tx(c,S.rec.length?g[4]:'?',1064,y+38,30,WH,'right');ln(c,GX,base,GX+GW,base,'#48566a',2);
      tx(c,'4',GX-22,base-132,20,GR);tx(c,'0',GX-22,base+6,20,GR);
      S.rec.forEach(function(r){dot(c,GX+(r+1)/2*GW,base-g[3](r)*34,9,g[2])});
      if(S.cmp)path(c,200,function(p){return[GX+p*GW,base-g[3](p*2-1)*34]},g[2],3);
      c.setLineDash([6,8]);ln(c,px,y+52,px,base,WH,2);c.setLineDash([]);dot(c,px,base,9,WH)});
    pnl(c,30,540,1060,208,'#05070a');tx(c,'두 틈 실험처럼 쌓인 점 (모의)',56,576,24,LG,'left');
    if(S.cmp){var n=Math.min(EXP7.length,Math.floor((t-S.cmp)*500));for(var i=0;i<n;i++)dot(c,GX+(EXP7[i][0]+1)/2*GW,592+EXP7[i][1]*140,2.5,WH)}
    else tx(c,S.rec.length>=6?'[실험 결과와 겹치기]를 눌러요':(S.msg||'기록한 곳 '+S.rec.length+' / 6'),560,660,28,GR);
    note(c,'틈 하나의 퍼짐을 뺀 단순 모형')},
  done:function(S){return S.cmp}});

/* 7-8 · 점은 어디로 */
var V8=[4,3.4,2,.6,0,.6,2,3.4];
lab('sc-qk8',{init:function(){return {sep:0,sum:0}},
  act:function(a,S,t){if(!S[a])S[a]=t||.01},
  draw:function(c,S,t){
    [['sep','따로 제곱해 더하기',30,BL,V8.map(function(){return 2})],['sum','더해서 제곱하기',394,OR,V8]].forEach(function(r){var y=r[2],on=S[r[0]],base=y+276;pnl(c,30,y,1060,350,on?'#12253a':'#0f1824');tx(c,r[1],56,y+44,30,on?r[3]:GR,'left');
      ln(c,60,base,690,base,'#48566a',2);
      var p=on?Math.min(1,(t-on)/1.2):0;
      r[4].forEach(function(v,i){var x=70+i*77;if(on){box(c,x,base-v*44*p,56,v*44*p,r[3],4);tx(c,String(v),x+28,base-v*44*p-12,24,WH)}else tx(c,'?',x+28,base-60,34,GR);tx(c,(i+1)+'',x+28,base+34,20,GR)});
      tx(c,'8곳의 합',900,y+120,26,LG);tx(c,on&&p>=1?'16':'?',900,y+220,90,on&&p>=1?YE:GR)});
    note(c,'줄무늬 한 마디를 8곳으로 나눈 값 (소수 첫째 자리까지)')},
  done:function(S){return S.sep&&S.sum}});

/* 7-9 · 단서 */
var F9=(function(){var a=[],b=[],i;for(i=0;i<700;i++){a.push([sample(fr),Math.random()]);b.push([sample(E7),Math.random()])}return{no:a,yes:b}})();
lab('sc-qk9',{init:function(){return {no:0,yes:0}},
  act:function(a,S,t){if(!S[a])S[a]=t||.01},
  draw:function(c,S,t){
    [['no','단서 없음','먼저 더하고 → 제곱',30,GN],['yes','어느 길인지 단서 남음','따로 제곱하고 → 더하기',394,OR]].forEach(function(r){var y=r[3],on=S[r[0]];pnl(c,30,y,1060,350,on?'#12253a':'#0f1824');tx(c,r[1],56,y+44,30,on?r[4]:GR,'left');tx(c,on?r[2]:'?',1064,y+44,30,on?WH:GR,'right');
      box(c,60,y+70,1000,250,'#05070a');
      if(on){var n=Math.min(700,Math.floor((t-on)*300)),l=F9[r[0]];for(var i=0;i<n;i++)dot(c,560+l[i][0]*490,y+82+l[i][1]*120,2.8,WH);bins(c,l.slice(0,n).map(function(d){return d[0]}),70,y+314,980,100,60,YE,Math.max(1,n/16))}
      else tx(c,'?',560,y+215,56,GR)});
    note(c,'모의실험')},
  done:function(S){return S.no&&S.yes}});

/* 내 말로 설명 */
lab('sc-qm3',{init:function(){return {a:0,b:0,c:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    tx(c,'두 틈을 열었는데 왜 어두운 곳이 생길까?',560,62,30,YE);
    [['a','① 진폭','화면의 한 점에는 두 길에서','진폭이 하나씩 와요.'],['b','② 더한다','두 진폭을 먼저 더해요.','반대이면 더해서 0이 돼요.'],['c','③ 제곱','더한 값을 제곱한 것이 확률이에요.','0은 제곱해도 0이라 점이 안 찍혀요.']].forEach(function(r,k){var y=100+k*210,on=S[r[0]];pnl(c,40,y,1040,190,on?'#12253a':'#0f1824');
      tx(c,r[1],64,y+52,32,on?BL:GR,'left');
      if(on){tx(c,r[2],64,y+112,30,WH,'left');tx(c,r[3],64,y+156,30,WH,'left')}else tx(c,'내 말로 먼저 설명해 봐요',64,y+122,26,GR,'left')});
    note(c,'예시와 내 말을 비교해 보세요')},
  done:function(S){return S.a&&S.b&&S.c}});

/* 확인 문제 그림 */
function qpic(id,f){var sc=document.getElementById(id);if(!sc)return;var c=hi(sc.querySelector('canvas.qpic'),640,560);
  function d(){c.clearRect(0,0,640,560);box(c,0,0,640,560,'#0b1119',16);f(c);tx(c,'모형 그림',320,540,22,GR)}d();reg(id,{enter:d})}
var QD=(function(){var l=[],i;for(i=0;i<500;i++)l.push([sample(fr),Math.random()]);return l})();
qpic('sc-qq1',function(c){box(c,60,110,520,360,'#05070a');QD.forEach(function(d){dot(c,320+d[0]*250,125+d[1]*330,3,WH)});tx(c,'점이 쌓인 화면',320,60,30,LG)});
qpic('sc-qq2',function(c){mid(c,70,180,500);wave(c,70,180,500,50,0,BL,5,0);mid(c,70,380,500);wave(c,70,380,500,50,.5,OR,5,0);tx(c,'진폭 1',320,100,28,BL);tx(c,'진폭 1',320,300,28,OR);tx(c,'두 흔들림',320,50,30,LG)});
qpic('sc-qq3',function(c){box(c,60,150,520,300,'#05070a');QD.slice(0,40).forEach(function(d){dot(c,320+d[0]*250,165+d[1]*270,5,WH)});tx(c,'?',320,330,90,YE);tx(c,'다음 점은?',320,70,30,LG)});

/* 표지: 점이 하나씩 찍힌다 (줄무늬가 뚜렷해지기 전에 지우고 다시) */
var CV7=[];
function cover(c,t){
  var g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#0a0f1a');g.addColorStop(1,'#050608');c.fillStyle=g;c.fillRect(0,0,1920,1080);
  box(c,1060,110,760,600,'#05070a',20);ringR(c,1060,110,760,600,'#2c3a4d');
  var n=Math.floor((t*5)%70);while(CV7.length<70)CV7.push([sample(fr),Math.random()]);
  for(var i=0;i<=n;i++){var x=1440+CV7[i][0]*350,y=140+CV7[i][1]*540;dot(c,x,y,6,WH);if(i===n){c.globalAlpha=1-(t*5)%1;ringC(c,x,y,10+30*((t*5)%1),YE,3);c.globalAlpha=1}}}
/* 정리 카드 */
var END=[
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var n=Math.floor((t*60)%300);QD.slice(0,n).forEach(function(d){dot(c,w/2+d[0]*200,30+d[1]*240,3,WH)})},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var p=(t*.25)%1;wave(c,30,60,412,26,0,BL,4,0);wave(c,30,140,412,26,p,OR,4,0);path(c,160,function(q){return[30+q*412,235-26*(Math.sin(TAU*q*3)+Math.sin(TAU*(q*3-p)))]},YE,5)},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var k=Math.floor(t/1.5)%3;tx(c,'1 + 1',w/2,75,44,k===0?YE:GR);tx(c,'= 2',w/2,145,44,k===1?YE:GR);tx(c,'2 × 2 = 4',w/2,235,54,k===2?YE:GR)}];
(function(){
  function anim(id,fn){var rf=0,t0=0;function lp(ts){if(!t0)t0=ts;fn((ts-t0)/1000);rf=requestAnimationFrame(lp)}
    reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
  var cc=hi(document.getElementById('coverCv'),1920,1080);anim('sc-cover',function(t){cover(cc,t)});
  var ec=$$('#sc-end canvas.endc'),cs=ec.map(function(e){return hi(e,472,300)});
  anim('sc-end',function(t){cs.forEach(function(c,i){END[i](c,472,300,t)})});
})();
/* 쉽게 보기 카드의 작은 움직임 */
(function(){
  var F={k2:function(c,t){for(var i=0;i<Math.floor(t*4)%12;i++)dot(c,20+(i*53%130),18+(i*31%56),5,WH)},
    k3:function(c,t){[30,55,40,62,45,50].forEach(function(h,i){var v=(t%3)>1.5?48:h;box(c,16+i*24,80-v,18,v,BL,2)})},
    k4:function(c,t){path(c,50,function(u){return[20+u*130,46-22*Math.sin(u*12-t*4)*(1+Math.cos(t))]},YE,3)},
    k5:function(c,t){var y=46+26*Math.sin(t);ln(c,30,25,140,y,BL,3);ln(c,30,67,140,y,OR,3);dot(c,140,y,6,YE)},
    k6:function(c,t){var s=(t%3)>1.5?2:1;box(c,55,80-s*32,s*32,s*32,OR,2)},
    k7:function(c,t){tx(c,(t%3)>1.5?'(1+1)²':'1²+1²',85,58,34,YE)},
    k8:function(c,t){var b=(t%3)>1.5;for(var i=0;i<4;i++){var v=b?(i%2?0:60):30;box(c,30+i*32,80-v,24,v,OR,2)}},
    k9:function(c,t){var y=(t%3)>1.5;for(var i=0;i<60;i++){var u=(i*37%60)/60*2-1;if(y||P2(u)>.4)dot(c,85+u*70,18+(i*23%56),3,WH)}}};
  Object.keys(F).forEach(function(k){TIPFX1['sc-q'+k]=F[k]});
})();
