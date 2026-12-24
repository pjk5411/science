/* 양자역학 13차시 · 얽힘 · jaeverse 과학 박재국
   광자 쌍의 결과는 양자역학 예측대로 뽑은 모의실험이다. 광자 속 화살표는 모형이다.
   이 장의 상태: 같은 편광으로 얽힌 쌍 (|HH⟩+|VV⟩)/√2, 이상적인 판. 두 광자 사이에 줄·신호는 그리지 않는다. */
var RAD=Math.PI/180;
note=function(c,s){tx(c,s,W/2,H-16,27,'#8e8e93')};
function ln(c,x1,y1,x2,y2,col,w){c.strokeStyle=col;c.lineWidth=w||3;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
function osc(c,x,y,deg,len,col,w){var dx=Math.sin(deg*RAD)*len/2,dy=-Math.cos(deg*RAD)*len/2,h=Math.min(16,len*.22);ln(c,x-dx,y-dy,x+dx,y+dy,col,w||4);
  [1,-1].forEach(function(s){var ex=x+dx*s,ey=y+dy*s,a=Math.atan2(dy*s,dx*s);ln(c,ex,ey,ex-Math.cos(a-.5)*h,ey-Math.sin(a-.5)*h,col,w||4);ln(c,ex,ey,ex-Math.cos(a+.5)*h,ey-Math.sin(a+.5)*h,col,w||4)})}
function ring(c,x,y,r,col,w){c.strokeStyle=col;c.lineWidth=w||3;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()}
function photon(c,x,y,deg,r){dot(c,x,y,r,'#2b2400');ring(c,x,y,r,'#FFD60A',3);osc(c,x,y,deg,r*1.55,'#FFD60A',4)}
function plate(c,x,y,r,deg){c.save();c.translate(x,y);dot(c,0,0,r,'rgba(150,170,200,.18)');c.save();c.beginPath();c.arc(0,0,r,0,TAU);c.clip();c.rotate(deg*RAD);
  for(var i=-r;i<=r;i+=r/3)ln(c,i,-r,i,r,'rgba(210,225,245,.4)',3);ln(c,0,-r,0,r,'#64D2FF',9);c.restore();ring(c,0,0,r,'#c7d0dd',5);c.restore()}
function pass(a,b){var v=Math.cos((a-b)*RAD);return v*v}
function guide(c,step,a,b){box(c,14,10,1092,150,'#18233a',18);tx(c,step,560,58,36,'#FFD60A');if(a)tx(c,a,560,104,30);if(b)tx(c,b,560,142,30,'#d2d9e4')}
function near(x,y,a,b,r){return Math.hypot(x-a,y-b)<r}
function slider(c,x0,x1,y,f,label){box(c,x0,y-9,x1-x0,18,'#2c3648',9);if(f>0)box(c,x0,y-9,Math.max(18,(x1-x0)*f),18,'#2997ff',9);
  var x=x0+(x1-x0)*f;dot(c,x,y,30,'#64D2FF');ring(c,x,y,30,'#fff',4);tx(c,'↔',x,y+11,34,'#000');if(label)tx(c,label,(x0+x1)/2,y-40,28,'#64D2FF')}
function frac(x,x0,x1){var f=Math.max(0,Math.min(1,(x-x0)/(x1-x0)));return f>.975?1:f<.012?0:f}
function ring0(c,x,y,w,h,col){c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.roundRect(x,y,w,h,20);c.stroke()}
function angDist(a,b){var d=Math.abs(a-b)%180;return Math.min(d,180-d)}
function snap(d){return (Math.round(d/15)*15)%180}
function angAt(x,y,cx,cy){return (Math.atan2(x-cx,-(y-cy))/RAD+360)%180}
function qmPair(a,b){var A=Math.random()<.5,sm=Math.random()<pass(a,b);return [A,sm?A:!A]}
function hidPair(a,b){var lam=Math.random()*180;return [angDist(lam,a)<45,angDist(lam,b)<45,lam]}
function simDiff(model,a,b,n){var d=0;for(var i=0;i<n;i++){var r=model==='qm'?qmPair(a,b):hidPair(a,b);if(r[0]!==r[1])d++}return d/n}
function distinct(log,key){var o={};log.forEach(function(L){o[key(L)]=1});return Object.keys(o).length}

/* 광자 쌍 장치: 가운데 발생기 → 양쪽 판 A·B (줄은 그리지 않는다) */
var AX=190,BX=930,RY=330,RR=80,SX=560;
function knob(c,cx,cy,d,r){var kx=cx+Math.sin(d*RAD)*r,ky=cy-Math.cos(d*RAD)*r;dot(c,kx,ky,28,'#64D2FF');ring(c,kx,ky,28,'#fff',4);tx(c,'↻',kx,ky+11,32,'#000')}
function newRun(S,a,b,n,model,rate){var R={a:a,b:b,n:n,model:model,sent:0,acc:0,fly:[],ta:0,tb:0,same:0,done:false,rate:rate||40,fa:null,fb:null};S.run=R;return R}
function stepRun(S,dt){var R=S.run;if(!R)return;
  if(!R.done){R.acc+=dt*R.rate;
    while(R.acc>=1&&R.sent<R.n){R.acc-=1;R.sent++;var r=R.model==='hid'?hidPair(R.a,R.b):qmPair(R.a,R.b);R.fly.push({t:0,r:r,lam:r[2]})}
    for(var i=R.fly.length-1;i>=0;i--){var p=R.fly[i];p.t+=dt/.5;if(p.t>=1){R.ta+=p.r[0]?1:0;R.tb+=p.r[1]?1:0;R.same+=p.r[0]===p.r[1]?1:0;R.fa={ok:p.r[0],t:0};R.fb={ok:p.r[1],t:0};R.fly.splice(i,1)}}
    if(R.sent>=R.n&&!R.fly.length){R.done=true;S.log.push({a:R.a,b:R.b,n:R.n,ta:R.ta,tb:R.tb,same:R.same,q:R.q});if(S.onDone)S.onDone(R)}}
  if(R.fa)R.fa.t+=dt;if(R.fb)R.fb.t+=dt}
function flash(c,f,x,y){if(!f||f.t>.35)return;c.globalAlpha=1-f.t/.35;ring(c,x,y,RR+8+f.t*70,f.ok?'#30D158':'#ff6b60',6);c.globalAlpha=1}
function rig(c,S,o){var R=S.run,hid=R&&R.model==='hid'||o.hid;
  dot(c,SX,RY,30,'#FFD60A');ring(c,SX,RY,30,'#fff',3);tx(c,'광자 쌍 발생기',SX,RY+74,28,'#d2d9e4');
  plate(c,AX,RY,RR,o.a);tx(c,'A 쪽 · '+o.a+'°',AX,RY-RR-54,30,'#64D2FF');
  var ba=R&&R.fa&&R.fa.t<.3&&R.fa.ok,bb=R&&R.fb&&R.fb.t<.3&&R.fb.ok;
  box(c,14,RY-36,72,72,ba?'#30D158':'#2c2c2e',14);tx(c,'검출기',50,RY+66,22,'#8e8e93');
  if(o.hideB){box(c,BX-98,RY-98,196,196,'#1a1f29',20);tx(c,'B 쪽',BX,RY-6,36,'#8e8e93');tx(c,'다음 화면에서',BX,RY+40,26,'#636366')}
  else{plate(c,BX,RY,RR,o.b);tx(c,'B 쪽 · '+o.b+'°',BX,RY-RR-54,30,'#64D2FF');box(c,1034,RY-36,72,72,bb?'#30D158':'#2c2c2e',14);tx(c,'검출기',1070,RY+66,22,'#8e8e93')}
  if(o.kA)knob(c,AX,RY,o.a,RR);if(o.kB)knob(c,BX,RY,o.b,RR);
  if(R){flash(c,R.fa,AX,RY);if(!o.hideB)flash(c,R.fb,BX,RY);
    R.fly.forEach(function(p){var ax=SX+(AX+RR-SX)*p.t,bx=SX+(BX-RR-SX)*p.t;
      if(hid){photon(c,ax,RY,p.lam,15);if(!o.hideB)photon(c,bx,RY,p.lam,15)}else{dot(c,ax,RY,9,'#FFD60A');if(!o.hideB)dot(c,bx,RY,9,'#FFD60A')}})}
  else if(!o.hideB){dot(c,SX-70,RY,9,'#FFD60A');dot(c,SX+70,RY,9,'#FFD60A')}else dot(c,SX-70,RY,9,'#FFD60A')}
function tally(c,S,only,lab2){var R=S.run,y=440,v=function(k){return R?R[k]+' / '+R.sent:'—'};
  var items=[['A 통과',v('ta'),'#d2d9e4'],['B 통과',v('tb'),'#d2d9e4'],['같은 결과',v('same'),'#30D158']];
  var w=350,x0=20,gap=15;if(only==='B'){items=[[lab2||'B 쪽 통과',v('tb'),'#d2d9e4']];w=760;x0=180}
  if(only==='A'){items=[['A 쪽 통과',v('ta'),'#d2d9e4']];w=760;x0=180}
  items.forEach(function(it,i){var x=x0+i*(w+gap);box(c,x,y,w,86,'#111a26',14);tx(c,it[0],x+18,y+34,27,'#8e8e93','left');tx(c,it[1],x+w-18,y+68,38,R?it[2]:'#636366','right')})}
function rows(c,list,y0){list.slice(-4).forEach(function(s,i){var y=y0+i*48;box(c,20,y,1080,42,'#111a26',10);tx(c,s,36,y+30,29,'#f5f5f7','left')})}
function busy(S){return S.run&&!S.run.done}

/* p · 상자 속 공 (평범한 짝) : 오른쪽 상자를 멀리 보내고, 눌러서 열기 */
var BOXY=360,BOXL=180;
function ballOf(k){return k?['파랑','#2997ff']:['빨강','#ff453a']}
lab('sc-qp',{init:function(){var f=Math.random()<.5?1:0;return {bx:420,ball:[f,1-f],open:[false,false],log:[],logged:false,h:''}},
  act:function(a,S){if(a==='new'){var f=Math.random()<.5?1:0;S.ball=[f,1-f];S.open=[false,false];S.logged=false}},
  grab:function(S,x,y){var far=S.bx>=900;
    if(!far&&near(x,y,S.bx,BOXY,95)){S.h='mv';return true}
    if(far&&near(x,y,BOXL,BOXY,95)){S.h='o0';return true}
    if(far&&near(x,y,S.bx,BOXY,95)){S.h='o1';return true}return false},
  drag:function(S,x,y){if(S.h==='mv')S.bx=Math.max(420,Math.min(940,x));
    else if(S.h==='o0'||S.h==='o1'){S.open[S.h==='o0'?0:1]=true;if(S.open[0]&&S.open[1]&&!S.logged){S.logged=true;S.log.push([S.ball[0],S.ball[1]]);if(S.log.length>4)S.log.shift()}}},
  draw:function(c,S){
    var far=S.bx>=900,n=S.open[0]+S.open[1],L=S.log.length;
    if(n===2)guide(c,'열기 전부터 정해져 있었어요','왼쪽 '+ballOf(S.ball[0])[0]+' → 오른쪽 '+ballOf(S.ball[1])[0]+', 늘 반대 색 짝이에요','「새 공 넣기」로 더 해 봐요 ('+Math.min(L,3)+'/3)');
    else if(n===1)guide(c,'한쪽을 열었어요: '+(S.open[0]?'왼쪽 '+ballOf(S.ball[0])[0]:'오른쪽 '+ballOf(S.ball[1])[0]),'안 연 상자 안의 공은 무슨 색일까요?','나머지 상자도 눌러 열어요');
    else if(far)guide(c,'② 두 상자를 눌러 열어 봐요','멀리 떨어져 있어도 상자 속 공은 하나씩이에요','어느 상자부터 열어도 돼요');
    else guide(c,'① 오른쪽 상자를 끌어 멀리 보내요','빨강 공 하나와 파랑 공 하나를 상자 하나씩에 넣었어요','어느 상자에 무슨 색이 들었는지는 아직 몰라요');
    c.setLineDash([10,12]);ln(c,420,BOXY+160,940,BOXY+160,'#48484a',4);c.setLineDash([]);
    [[BOXL,0,'왼쪽 상자'],[S.bx,1,'오른쪽 상자']].forEach(function(b){var x=b[0],k=b[1],op=S.open[k],bl=ballOf(S.ball[k]);
      box(c,x-85,BOXY-60,170,130,'#2c3648',16);box(c,x-95,BOXY-84-(op?30:0),190,34,'#3d4a63',10);
      if(op){dot(c,x,BOXY+4,42,bl[1]);tx(c,bl[0],x,BOXY+18,36,'#fff')}else tx(c,'?',x,BOXY+26,84,'#8e8e93');
      tx(c,b[2],x,BOXY+118,30,'#d2d9e4')});
    if(!far){tx(c,'→ 끌어서 멀리',700,BOXY-120,32,'#64D2FF');dot(c,S.bx+70,BOXY-30,16,'#64D2FF')}
    tx(c,'열어 본 기록',40,568,30,'#d2d9e4','left');
    if(!L)tx(c,'아직 열어 보지 않았어요',40,628,30,'#636366','left');
    S.log.forEach(function(r,i){var x=40+i*262;box(c,x,590,250,66,'#1d4a2a',14);tx(c,ballOf(r[0])[0]+' ↔ '+ballOf(r[1])[0],x+125,634,31)});
    note(c,'평범한 짝: 공의 색은 닫을 때부터 정해져 있어요')},
  done:function(S){return S.log.length>=3}});

/* x · 광자 쌍의 한쪽(A)만 재기 */
lab('sc-qx',{init:function(){var r=[];for(var i=0;i<1000;i++)r.push(Math.random()<.5);return {r:r,f:0}},
  grab:function(S,x,y){return y>630},
  drag:function(S,x){S.f=frac(x,120,1000)},
  draw:function(c,S){
    var f=S.f,n=f<=.5?Math.round(f*20):Math.round(10+Math.pow((f-.5)*2,2)*990),k=0;for(var i=0;i<n;i++)if(S.r[i])k++;
    if(n>=1000)guide(c,'③ 많이 모으면 거의 절반이에요','A 쪽만 보면 통과와 막힘은 동전 던지기 같아요','그럼 B 쪽과 맞춰 보면 어떨까요?');
    else if(n>=10)guide(c,'② 손잡이를 끝까지 끌어 1000쌍을 보내요',n+'쌍 중 '+k+'개 통과','계속 반반에 가까워지나요?');
    else if(n>0)guide(c,'하나씩 살펴봐요 ('+n+'번째)','다음 결과가 통과일지 막힘일지 미리 알 수 있나요?','아래 칸에 기록이 쌓여요');
    else guide(c,'① 아래 손잡이를 끌어 광자 쌍을 보내요','이번에는 A 쪽 판만 봐요 (세로 판)','반대쪽 B는 다음 화면에서 열어요');
    dot(c,SX,RY,30,'#FFD60A');ring(c,SX,RY,30,'#fff',3);tx(c,'광자 쌍 발생기',SX,RY+74,28,'#d2d9e4');dot(c,SX+70,RY,9,'#FFD60A');dot(c,SX-70,RY,9,'#FFD60A');
    plate(c,AX,RY,RR,0);tx(c,'A 쪽 · 세로 판',AX,RY-RR-54,30,'#64D2FF');box(c,14,RY-36,72,72,'#2c2c2e',14);tx(c,'검출기',50,RY+66,22,'#8e8e93');
    box(c,BX-98,RY-98,196,196,'#1a1f29',20);tx(c,'B 쪽',BX,RY-6,36,'#8e8e93');tx(c,'다음 화면에서',BX,RY+40,26,'#636366');
    tally(c,{run:n?{ta:k,sent:n}:null},'A');
    tx(c,'처음 10쌍의 A 쪽 결과',40,568,28,'#d2d9e4','left');
    for(var j=0;j<10;j++){var x=24+j*107,v=j<n?S.r[j]:undefined;box(c,x,584,100,56,v===undefined?'#111a26':v?'#1d4a2a':'#4a2222',12);if(v!==undefined)tx(c,v?'통과':'막힘',x+50,623,30)}
    slider(c,120,1000,704,S.f,'');tx(c,n?n+'쌍 중 '+k+'개 통과':'끌어서 보내기',560,672,30,n?'#FFD60A':'#64D2FF');
    note(c,'양자역학 예측대로 만든 모의실험')},
  done:function(S){return S.f>=1}});

/* s · 두 판을 같은 각도로 맞춰 재기 */
lab('sc-qs',{init:function(){return {d:0,run:null,log:[],h:''}},
  grab:function(S,x,y){if(busy(S))return false;if(near(x,y,AX,RY,RR+80)){S.h='A';return true}if(near(x,y,BX,RY,RR+80)){S.h='B';return true}return false},
  drag:function(S,x,y){S.d=snap(angAt(x,y,S.h==='A'?AX:BX,RY))},
  drop:function(S){newRun(S,S.d,S.d,100,'qm')},
  draw:function(c,S,t,dt){stepRun(S,dt);var R=S.run,L=S.log.length,ok=L>=3&&distinct(S.log,function(l){return l.a})>=2;
    if(busy(S))guide(c,'광자 쌍이 날아가는 중…','두 판 모두 '+R.a+'°',R.sent+'쌍 보냈어요');
    else if(ok)guide(c,'③ 어떤 각도로 맞춰도 늘 같았어요','각자는 반반인데, 두 쪽은 늘 같아요 = 짝지은 광자','이 관계를 일단 「짝지은 광자」라고 불러요');
    else if(L)guide(c,'같은 결과 '+S.log[L-1].same+'쌍 / '+S.log[L-1].n+'쌍','A 쪽 통과 '+S.log[L-1].ta+', B 쪽 통과 '+S.log[L-1].tb+' (각자는 반반)','다른 각도로도 해 봐요 ('+L+'/3)');
    else guide(c,'① 파란 점을 끌어 두 판을 같은 각도로 돌려요','놓으면 광자 쌍 100개를 보내요','두 판은 늘 같은 각도로 함께 돌아요');
    rig(c,S,{a:S.d,b:S.d,kA:true,kB:true});tally(c,S);
    if(!L)tx(c,'판을 놓을 때마다 기록이 아래에 쌓여요',560,610,30,'#636366');
    rows(c,S.log.map(function(l){return '두 판 '+l.a+'° · '+l.n+'쌍 중 같은 결과 '+l.same+'쌍'}),540);
    note(c,'양자역학 예측대로 만든 모의실험 · 두 광자 사이에 줄은 없어요')},
  done:function(S){return S.log.length>=3&&distinct(S.log,function(l){return l.a})>=2}});

/* u · A 판만 돌려도 B 쪽은 그대로인가 */
lab('sc-qu',{init:function(){return {d:0,run:null,log:[],h:''}},
  grab:function(S,x,y){if(busy(S))return false;return near(x,y,AX,RY,RR+80)},
  drag:function(S,x,y){S.d=snap(angAt(x,y,AX,RY))},
  drop:function(S){newRun(S,S.d,0,200,'qm',70)},
  draw:function(c,S,t,dt){stepRun(S,dt);var R=S.run,L=S.log.length,ok=L>=4&&distinct(S.log,function(l){return l.a})>=3;
    if(busy(S))guide(c,'광자 쌍이 날아가는 중…','A 판 '+R.a+'° · B 판 0°(세로, 고정)','B 쪽 사람은 자기 결과만 봐요');
    else if(ok)guide(c,'③ A 판을 어떻게 돌려도 B 쪽은 늘 반반','A 쪽에서 B 쪽으로 보낸 것은 없어요','그래서 짝지은 광자로 빠른 신호를 보낼 수 없어요');
    else if(L)guide(c,'B 쪽 통과 '+S.log[L-1].tb+' / '+S.log[L-1].n,'A 판을 바꿨는데 B 쪽 숫자가 달라졌나요?','다른 각도로 더 해 봐요 ('+L+'/4)');
    else guide(c,'① A 판 파란 점을 끌어 돌리고 놓아요','B 쪽 사람이 보는 통과 수만 따로 봐요','B 판은 세로로 고정이에요');
    rig(c,S,{a:S.d,b:0,kA:true});tally(c,S,'B','「B 쪽 사람이 보는 것」 통과 수');
    rows(c,S.log.map(function(l){return 'A 판 '+l.a+'° → B 쪽 통과 '+l.tb+' / '+l.n+' ('+Math.round(l.tb/l.n*100)+'%)'}),540);
    note(c,'양자역학 예측대로 만든 모의실험')},
  done:function(S){return S.log.length>=4&&distinct(S.log,function(l){return l.a})>=3}});

/* d · 두 판의 각도를 벌리기 (cos² 가 나타난다) */
var GX0=650,GX1=1090,GY0=690,GY1=575;
function curveY(dd){return GY0-(GY0-GY1)*Math.pow(Math.sin(dd*RAD),2)}
lab('sc-qd',{init:function(){return {d:0,run:null,log:[],h:'',pts:{}}},
  grab:function(S,x,y){if(busy(S))return false;return near(x,y,BX,RY,RR+80)},
  drag:function(S,x,y){S.d=snap(angAt(x,y,BX,RY))},
  drop:function(S){newRun(S,0,S.d,200,'qm',70)},
  draw:function(c,S,t,dt){
    S.onDone=function(R){S.pts[angDist(R.a,R.b)]=1-R.same/R.n};
    stepRun(S,dt);var R=S.run,L=S.log.length,np=Object.keys(S.pts).length,Dd=angDist(0,S.d);
    if(busy(S))guide(c,'광자 쌍이 날아가는 중…','A 판 0° · B 판 '+R.b+'° (각도 차 '+Dd+'°)',R.sent+'쌍 보냈어요');
    else if(np>=5)guide(c,'③ 점들이 하나의 곡선 위에 놓여요','각도 차가 클수록 다른 결과가 늘어요','같은 비율은 cos²(차이각)이에요');
    else if(L)guide(c,'각도 차 '+angDist(S.log[L-1].a,S.log[L-1].b)+'° → 같은 결과 '+Math.round(S.log[L-1].same/S.log[L-1].n*100)+'%','점이 아래 그림에 찍혀요','서로 다른 각도 다섯 가지를 해 봐요 ('+np+'/5)');
    else guide(c,'① B 판 파란 점을 끌어 각도를 벌려요','A 판은 세로(0°)로 고정이에요','놓으면 광자 쌍 200개를 보내요');
    rig(c,S,{a:0,b:S.d,kB:true});tally(c,S);
    /* 그래프 */
    ln(c,GX0,GY0,GX1,GY0,'#8e8e93',2);ln(c,GX0,GY0,GX0,GY1-8,'#8e8e93',2);
    [0,15,30,45,60,75,90].forEach(function(v){var x=GX0+(GX1-GX0)*v/90;tx(c,v+'°',x,GY0+28,20,'#8e8e93')});[50,100].forEach(function(v){tx(c,v+'%',GX0-8,GY0-(GY0-GY1)*v/100+7,20,'#8e8e93','right')});
    tx(c,'다른 결과의 비율',GX0+8,GY1-18,22,'#d2d9e4','left');tx(c,'가로: 각도 차',GX1,GY1-18,22,'#8e8e93','right');
    if(np>=5){c.strokeStyle='#FFD60A';c.lineWidth=3;c.beginPath();for(var a=0;a<=90;a+=2){var px=GX0+(GX1-GX0)*a/90,py=curveY(a);a?c.lineTo(px,py):c.moveTo(px,py)}c.stroke()}
    Object.keys(S.pts).forEach(function(k){dot(c,GX0+(GX1-GX0)*k/90,GY0-(GY0-GY1)*S.pts[k],8,'#30D158')});
    if(np>=1||Dd>=0)ln(c,GX0+(GX1-GX0)*Dd/90,GY0,GX0+(GX1-GX0)*Dd/90,GY1,'rgba(100,210,255,.45)',3);
    /* 수식 */
    if(np>=3){box(c,14,540,545,196,'#111a26',14);
      tx(c,'P(같음) = cos²(차이각)',286,586,38,'#FFD60A');
      tx(c,'차이각 = 두 판의 각도 차 = '+Dd+'°',34,630,27,'#64D2FF','left');
      tx(c,'cos² 는 10차시 통과 확률과 같은 모양',34,668,26,'#d2d9e4','left');
      var pv=pass(0,Dd);tx(c,'지금 값: cos²('+Dd+'°) = '+Math.round(pv*100)+'% 같음',34,712,29,'#30D158','left')}
    else{tx(c,'점이 3개 이상 쌓이면 식이 나타나요',286,640,28,'#636366')}
    note(c,'이상적인 판 · 양자역학 예측대로 만든 모의실험')},
  done:function(S){return Object.keys(S.pts).length>=5}});

/* h · 쌍마다 몰래 정한 답을 가졌다는 모형 */
lab('sc-qh',{init:function(){return {d:0,run:null,log:[],h:''}},
  grab:function(S,x,y){if(busy(S))return false;return near(x,y,BX,RY,RR+80)},
  drag:function(S,x,y){S.d=snap(angAt(x,y,BX,RY))},
  drop:function(S){var R=newRun(S,0,S.d,300,'hid',110);R.q=simDiff('qm',0,S.d,300)},
  draw:function(c,S,t,dt){stepRun(S,dt);var R=S.run,L=S.log.length,ok=L>=3&&distinct(S.log,function(l){return angDist(l.a,l.b)})>=3&&S.log.filter(function(l){return angDist(l.a,l.b)>0}).length>=2,last=S.log[L-1];
    if(busy(S))guide(c,'광자 쌍이 날아가는 중…','쌍마다 같은 화살표(몰래 정한 각도)를 들고 가요','B 판 '+R.b+'°');
    else if(ok)guide(c,'③ 각도를 벌리면 이 모형은 어긋나요','같은 각도에서만 양자역학 예측과 같아요','몰래 정한 답 하나로는 부족해요');
    else if(L){var dd=angDist(last.a,last.b);guide(c,dd?'각도 차 '+dd+'°: 모형 '+Math.round((1-last.same/last.n)*100)+'% / 예측 '+Math.round(last.q*100)+'%':'같은 각도는 모형도 늘 같아요','다른 결과 비율을 비교해요 (모형 대 양자역학 예측)','다른 각도로도 해 봐요 ('+L+'/3)')}
    else guide(c,'① B 판 파란 점을 끌어 먼저 0°에 두고 놓아요','짝마다 같은 몰래 각도를 들고 가는 모형이에요','판 각도가 몰래 각도의 45° 안이면 통과해요');
    rig(c,S,{a:0,b:S.d,kB:true,hid:true});tally(c,S);
    if(!L)tx(c,'화살표 = 쌍마다 미리 정한 몰래 각도 (이 모형의 생각)',560,610,29,'#636366');
    rows(c,S.log.map(function(l){var dd=angDist(l.a,l.b);return '차이각 '+dd+'° · 몰래 답안 다른 결과 '+Math.round((1-l.same/l.n)*100)+'% · 양자 예측 '+Math.round(l.q*100)+'%'}),540);
    note(c,'몰래 답안 모형과 양자역학 예측 비교 · 모의실험')},
  done:function(S){return S.log.length>=3&&distinct(S.log,function(l){return angDist(l.a,l.b)})>=3&&S.log.filter(function(l){return angDist(l.a,l.b)>0}).length>=2}});


/* o · 양말 두 짝과 광자 쌍 (세 줄을 눌러 비교) */
function cnt(n,p){var k=0;for(var i=0;i<n;i++)if(Math.random()<p)k++;return k}
lab('sc-qo',{init:function(){return {rows:[]}},
  act:function(a,S){if(S.rows.some(function(r){return r.k===a}))return;
    var r={k:a};
    if(a==='r1'){r.t='한쪽만 100번 보면';r.s='양말 왼쪽 '+cnt(100,.5)+'번 · 오른쪽 나머지';r.p='광자 통과 '+cnt(100,.5)+'번 · 막힘 나머지';r.v='둘 다 제멋대로 반반'}
    if(a==='r2'){r.t='같은 각도로 두 쪽을 보면';r.s='양말 100쌍 중 짝이 맞은 쌍 100';r.p='광자 100쌍 중 같은 결과 100';r.v='둘 다 늘 맞아요'}
    if(a==='r3'){r.t='한쪽을 바꿔도 반대쪽은';r.s='양말 왼쪽 '+cnt(100,.5)+'번 (그대로 반반)';r.p='광자 통과 '+cnt(100,.5)+'번 (그대로 반반)';r.v='둘 다 달라지지 않아요'}
    S.rows.push(r)},
  draw:function(c,S,t,dt){var done=S.rows.length;
    tx(c,'양말 두 짝',270,52,32,'#d2d9e4');tx(c,'광자 쌍',830,52,32,'#d2d9e4');
    [[130,0],[270,1]].forEach(function(b){var x=b[0]+0;box(c,x-60+(b[1]?60:-20),90,124,90,'#2c3648',12);tx(c,'?',x+(b[1]?60:-20),150,52,'#8e8e93')});
    tx(c,'상자 두 개에 한 짝씩',270,210,24,'#8e8e93');
    dot(c,770,130,10,'#FFD60A');dot(c,890,130,10,'#FFD60A');tx(c,'멀리 보낸 광자 쌍',830,210,24,'#8e8e93');
    box(c,40,236,1040,52,'#111a26',12);tx(c,'비교',70,271,24,'#8e8e93','left');tx(c,'양말',470,271,24,'#d2d9e4','left');tx(c,'광자 쌍',790,271,24,'#d2d9e4','left');
    S.rows.forEach(function(r,i){var y=296+i*118;box(c,40,y,1040,108,'#18233a',14);
      tx(c,r.t,60,y+36,26,'#f5f5f7','left');tx(c,r.v,60,y+84,24,'#30D158','left');
      tx(c,r.s,420,y+40,22,'#d2d9e4','left');tx(c,r.p,740,y+40,22,'#d2d9e4','left')});
    if(!done)tx(c,'아래 단추를 눌러 한 줄씩 비교해요',560,420,30,'#636366');
    if(done>=3)tx(c,'세 줄 모두 같아요 → 아직 구별이 안 돼요',560,700,30,'#FFD60A');
    note(c,'양자역학 예측대로 만든 모의실험')},
  done:function(S){return S.rows.length>=3}});

/* c · 몰래 정한 각도 하나 모형 대 실제 광자 쌍 */
var CX0=110,CX1=600,CY0=470,CY1=210;
function cX(d){return CX0+(CX1-CX0)*d/90}
function cY(f){return CY0-(CY0-CY1)*f}
lab('sc-qc',{init:function(){return {d:30,run:null,pts:[],curve:0,drag:0}},
  act:function(a,S){if(a==='curve'&&distinct(S.pts,function(p){return p.d})>=3)S.curve=1},
  grab:function(S,x,y){return y>490&&y<580&&x>CX0-40&&x<CX1+40},
  drag:function(S,x,y){S.d=Math.max(0,Math.min(90,Math.round((x-CX0)/(CX1-CX0)*90/15)*15))},
  drop:function(S){var d=S.d;if(S.pts.some(function(p){return p.d===d}))return;S.run={d:d,t:0};},
  draw:function(c,S,t,dt){
    if(S.run){S.run.t+=dt;if(S.run.t>1){var d=S.run.d;S.pts.push({d:d,h:simDiff('hid',0,d,200),q:simDiff('qm',0,d,200)});S.run=null}}
    var np=distinct(S.pts,function(p){return p.d});
    if(S.run)guide(c,'광자 쌍을 보내는 중…','두 판의 각도 차 '+S.run.d+'°','몰래 각도 모형 200쌍 · 실제 광자 쌍 200쌍');
    else if(S.curve)guide(c,'③ 각도를 벌리면 두 선이 갈라져요','같은 각도(0°), 반반(45°), 완전히 달라지는 각도(90°)에서는 만나요','그 사이에서 평범한 짝(몰래 각도)은 실제와 달라요');
    else if(np>=3)guide(c,'② 점이 세 가지 각도에서 쌓였어요','「정답 곡선 보기」를 눌러 두 선을 비교해요','');
    else guide(c,'① 파란 점을 끌어 각도 차를 정하고 놓아요','놓으면 두 가지를 보내 비교해요','서로 다른 각도로 세 번 해 봐요 ('+np+'/3)');
    ln(c,CX0,CY0,CX1,CY0,'#8e8e93',2);ln(c,CX0,CY0,CX0,CY1-10,'#8e8e93',2);
    [0,15,30,45,60,75,90].forEach(function(v){tx(c,v+'°',cX(v),CY0+26,20,'#8e8e93')});
    [0,50,100].forEach(function(v){tx(c,v+'%',CX0-8,cY(v/100)+7,20,'#8e8e93','right')});
    tx(c,'다른 결과의 비율',CX0+4,CY1-30,22,'#d2d9e4','left');
    if(S.curve){c.strokeStyle='#FFD60A';c.lineWidth=4;c.beginPath();for(var a=0;a<=90;a+=2){var py=cY(Math.pow(Math.sin(a*RAD),2));a?c.lineTo(cX(a),py):c.moveTo(cX(a),py)}c.stroke();
      c.strokeStyle='#FF9F0A';c.lineWidth=4;c.setLineDash([10,8]);ln(c,cX(0),cY(0),cX(90),cY(1),'#FF9F0A',4);c.setLineDash([])}
    S.pts.forEach(function(p){dot(c,cX(p.d),cY(p.h),9,'#FF9F0A');dot(c,cX(p.d),cY(p.q),9,'#30D158')});
    /* 각도 손잡이 */
    box(c,CX0,528,CX1-CX0,16,'#2c3648',8);dot(c,cX(S.d),536,26,'#64D2FF');ring(c,cX(S.d),536,26,'#fff',4);tx(c,'↔',cX(S.d),546,28,'#000');tx(c,'각도 차 '+S.d+'°',CX0,590,26,'#64D2FF','left');
    /* 표 */
    box(c,640,200,450,50,'#18233a',12);tx(c,'각도 차',700,234,22,'#8e8e93');tx(c,'몰래 각도',840,234,22,'#FF9F0A');tx(c,'실제 쌍',1010,234,22,'#30D158');
    S.pts.slice(-6).forEach(function(p,i){var y=258+i*54;box(c,640,y,450,48,'#111a26',10);tx(c,p.d+'°',700,y+33,26);tx(c,Math.round(p.h*100)+'%',840,y+33,26,'#FF9F0A');tx(c,Math.round(p.q*100)+'%',1010,y+33,26,'#30D158')});
    if(!S.pts.length)tx(c,'기록이 여기에 쌓여요',865,300,26,'#636366');
    tx(c,S.curve?'● 점: 몰래 각도(주황)·실제(초록) · 선: 정답 곡선':'점을 놓으면 아래 표와 그림에 쌓여요',CX0,650,22,'#8e8e93','left');
    note(c,'몰래 각도 하나 모형만 비교한 모의실험이에요')},
  done:function(S){return S.curve&&distinct(S.pts,function(p){return p.d})>=3}});

/* g · 쌍둥이 알아맞히기 (사건 추리: 적게 시험할수록 높은 점수) */
var GBEST=0,GKX=190,GKY=430;
function newRound(S){S.qmIsX=Math.random()<.5;S.tests=[];S.reveal=null;S.d=0;S.msg=''}
lab('sc-qg',{init:function(){var S={round:1,score:0,over:false,g:null,h:'',lock:qNoTry()};newRound(S);return S},
  grab:function(S,x,y){if(S.lock||S.over)return false;if(S.reveal){S.h='next';return true}
    if(near(x,y,GKX,GKY,150)&&y<640){S.h='k';return true}
    if(y>670){S.h='c';S.g={i:x<560?0:1,x:x,y:y};return true}return false},
  drag:function(S,x,y){if(S.h==='k')S.d=snap(angAt(x,y,GKX,GKY));else if(S.h==='c'&&S.g){S.g.x=x;S.g.y=y}},
  drop:function(S){var h=S.h;S.h='';
    if(h==='next'){if(S.round>=3){S.over=true;GBEST=Math.max(GBEST,S.score);qRec('q4twin',S.score,S.score+'점')}else{S.round++;newRound(S)}return}
    if(h==='k'){if(S.tests.length>=6)return;var dd=angDist(0,S.d);S.tests.push({d:dd,x:simDiff(S.qmIsX?'qm':'hid',0,S.d,400),y:simDiff(S.qmIsX?'hid':'qm',0,S.d,400)});return}
    if(h==='c'){var g=S.g;S.g=null;if(!g||g.y>640)return;if(!S.tests.length){S.msg='먼저 각도를 하나 시험해요';return}
      var ok=(g.i===0)===S.qmIsX,pts=ok?Math.max(1,4-S.tests.length):0;S.score+=pts;S.reveal={ok:ok,pts:pts}}},
  draw:function(c,S){
    if(S.lock){qLock(c);return}
    if(S.over)guide(c,'끝! 3판 합계 '+S.score+'점','우리 화면 최고 기록: '+GBEST+'점','「처음으로」를 누르면 다시 도전');
    else if(S.reveal)guide(c,S.reveal.ok?'정답! +'+S.reveal.pts+'점':'아니에요 (0점)','진짜 얽힌 쌍은 '+(S.qmIsX?'X':'Y')+' 쪽이었어요','화면을 눌러 '+(S.round>=3?'결과 보기':'다음 판'));
    else guide(c,S.round+'/3판 · 얽힌 쌍은 X일까, Y일까?',S.msg||(S.tests.length?'각도를 더 시험하거나 정답 이름표를 위로 끌어요':'① B 판 각도를 돌려 놓으면 시험해요'),'시험 횟수가 적을수록 높은 점수 ('+S.tests.length+'번 시험함)');
    plate(c,100,262,54,0);tx(c,'A 판 0° (고정)',100,176+18,24,'#64D2FF');
    var kx=GKX+Math.sin(S.d*RAD)*100,ky=GKY-Math.cos(S.d*RAD)*100;
    plate(c,GKX,GKY,100,S.d);dot(c,kx,ky,30,'#64D2FF');ring(c,kx,ky,30,'#fff',4);tx(c,'↻',kx,ky+12,34,'#000');
    tx(c,'B 판 '+S.d+'° · 차이각 '+angDist(0,S.d)+'°',GKX,GKY+148,28);tx(c,'파란 점을 돌려요',GKX,GKY+182,24,'#64D2FF');
    /* 시험 기록 */
    box(c,380,176,724,378,'#111a26',16);tx(c,'한쪽은 몰래 답을 가진 쌍, 한쪽은 얽힌 쌍 (모의실험)',404,206,23,'#8e8e93','left');tx(c,'다른 결과의 비율 (400쌍씩)',404,238,28,'#d2d9e4','left');
    tx(c,'차이각',470,276,24,'#8e8e93');tx(c,'X 쪽',700,276,26,'#FFD60A');tx(c,'Y 쪽',930,276,26,'#64D2FF');
    if(!S.tests.length)tx(c,'아직 시험하지 않았어요',742,390,30,'#636366');
    S.tests.forEach(function(r,i){var y=282+i*42;tx(c,r.d+'°',470,y+32,30);tx(c,Math.round(r.x*100)+'%',700,y+32,32,'#FFD60A');tx(c,Math.round(r.y*100)+'%',930,y+32,32,'#64D2FF')});
    box(c,380,566,724,76,'#18233a',14);tx(c,'얽힌 쌍의 예측 (다른 결과의 비율)',742,596,24,'#d2d9e4');tx(c,'15° 7% · 30° 25% · 45° 50% · 60° 75% · 75° 93%',742,626,26,'#FFD60A');
    if(!S.reveal&&!S.over)tx(c,'↑ 정답 이름표를 위로 끌어 올려요',742,668,24,'#2997ff');
    [['X가 얽힌 쌍',0],['Y가 얽힌 쌍',1]].forEach(function(s,i){var d=S.g&&S.g.i===i,x=d?S.g.x-260:30+i*560,y=d?S.g.y-40:686;box(c,x,y,520,74,'#1c2635',18);ring0(c,x,y,520,74,'#2997ff');tx(c,s[0],x+260,y+51,36)});
    },
  done:function(S){return S.over}});

/* e · 카드를 끌어 문장 완성 */
var EQ=[{y:190,head:'얽힌 광자 쌍은',o:['미리 정해진 평범한 짝이라 같아요','각자는 반반이고, 같은 각도면 늘 같아요','한쪽 판을 돌리면 신호가 가요'],a:1,h:'A 판만 돌려도 B 쪽은 어땠나요?'},
        {y:330,head:'그런데',o:['몰래 답 하나로는 각도를 벌린 값이 안 맞았어요','몰래 답으로 모든 값이 맞았어요','눈에 안 보여 알 수 없어요'],a:0,h:'각도를 벌려 두 값을 비교했나요?'}];
lab('sc-qe',{init:function(){return {k:0,g:null,msg:''}},
  grab:function(S,x,y){if(S.k>1)return false;var i=Math.floor((y-478)/90);if(i<0||i>2)return false;S.g={i:i,x:x,y:y};return true},
  drag:function(S,x,y){if(S.g){S.g.x=x;S.g.y=y}},
  drop:function(S){var g=S.g;S.g=null;if(!g)return;var q=EQ[S.k];if(Math.abs(g.y-(q.y+55))>80)return;if(g.i===q.a){S.k++;S.msg=''}else S.msg='힌트: '+q.h},
  draw:function(c,S){
    if(S.k>1)guide(c,'완성! 이제 짝에게 소리 내어 설명해 봐요','「평범한 짝과 무엇이 달랐는지」를 넣어 말해요');
    else guide(c,'알맞은 카드를 빈칸으로 끌어 올려요',S.msg||'두 빈칸을 차례로 채워 설명을 만들어요');
    EQ.forEach(function(q,k){tx(c,q.head,40,q.y+66,36,'#FFD60A','left');
      if(k<S.k){box(c,280,q.y+10,810,90,'#1d4a2a',18);tx(c,q.o[q.a],685,q.y+66,32)}else{c.setLineDash([12,10]);ring0(c,280,q.y+10,810,90,k===S.k?'#2997ff':'#48484a');c.setLineDash([]);tx(c,k===S.k?'여기에 놓아요':'',685,q.y+66,30,'#2997ff')}});
    if(S.k<2)EQ[S.k].o.forEach(function(s,i){var d=S.g&&S.g.i===i,x=d?S.g.x-450:110,y=d?S.g.y-39:478+i*90;box(c,x,y,900,78,'#1c2635',16);ring0(c,x,y,900,78,'#2997ff');tx(c,'☰',x+40,y+52,32,'#64D2FF');tx(c,s,x+450,y+50,31)})},
  done:function(S){return S.k>1}});

/* 확인 문제 그림 */
function qmark(c,x,y,r){dot(c,x,y,r,'#1c2635');ring(c,x,y,r,'#8e8e93',4);tx(c,'?',x,y+r*.36,r,'#FFD60A')}
function qpic(id,f){var sc=document.getElementById(id);if(!sc)return;var cv=sc.querySelector('canvas.qpic'),c=hi(cv,640,560);
  function d(){c.clearRect(0,0,640,560);box(c,0,0,640,560,'#0b1119',16);f(c);tx(c,'모의 장치 그림',320,540,22,'#8e8e93')}d();reg(id,{enter:d})}
function dash(c,x1,y1,x2,y2){c.save();c.setLineDash([10,10]);ln(c,x1,y1,x2,y2,'#636366',3);c.restore()}
qpic('sc-qq1',function(c){dot(c,320,230,26,'#FFD60A');tx(c,'광자 쌍',320,290,26,'#d2d9e4');plate(c,90,230,60,30);plate(c,550,230,60,30);dash(c,160,230,290,230);dash(c,350,230,480,230);tx(c,'A 판 30°',90,330,26,'#64D2FF');tx(c,'B 판 30°',550,330,26,'#64D2FF');qmark(c,320,430,40);tx(c,'두 결과는?',390,440,28,'#FFD60A','left')});
qpic('sc-qq2',function(c){plate(c,100,230,60,50);tx(c,'A 판을 돌려요',100,330,26,'#64D2FF');dot(c,320,230,26,'#FFD60A');tx(c,'광자 쌍',320,290,26,'#d2d9e4');plate(c,540,230,60,0);tx(c,'B 판 0° 고정',540,330,26,'#64D2FF');dash(c,170,230,290,230);dash(c,350,230,470,230);qmark(c,320,430,40);tx(c,'B 쪽 통과 수는?',390,440,26,'#FFD60A','left')});
qpic('sc-qq3',function(c){box(c,40,170,230,150,'#2a1d10',16);tx(c,'몰래 각도',155,232,30,'#ff9f0a');tx(c,'모형',155,274,30,'#ff9f0a');box(c,370,170,230,150,'#10261a',16);tx(c,'실제',485,232,30,'#30D158');tx(c,'광자 쌍',485,274,30,'#30D158');qmark(c,320,420,40);tx(c,'각도를 벌리면 값이 같을까?',320,500,26,'#FFD60A')});

/* 표지: 한 곳에서 만들어진 광자 쌍이 양쪽으로 멀리 날아간다 (결과는 그리지 않는다) */
function cover(c,t){var g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#08111e');g.addColorStop(1,'#04070c');c.fillStyle=g;c.fillRect(0,0,1920,1080);
  var sx=1470,sy=470;
  plate(c,1180,sy,76,30+Math.sin(t*.35)*40);plate(c,1760,sy,76,60+Math.cos(t*.3)*40);
  dot(c,sx,sy,24,'#FFD60A');ring(c,sx,sy,24+Math.sin(t*3)*3,'rgba(255,214,10,.5)',3);
  for(var k=0;k<4;k++){var u=((t*.5+k/4)%1);var eu=u*u*(3-2*u);var xa=sx+(1180+76-sx)*eu,xb=sx+(1760-76-sx)*eu,a=u>.92?1-(u-.92)/.08:1;
    c.globalAlpha=a;for(var i=1;i<5;i++){dot(c,xa+i*16,sy,9-i*1.5,'rgba(255,214,10,.28)');dot(c,xb-i*16,sy,9-i*1.5,'rgba(255,214,10,.28)')}
    dot(c,xa,sy,13,'#FFD60A');dot(c,xb,sy,13,'#FFD60A');c.globalAlpha=1}
  tx(c,'A',1180,sy-118,40,'#64D2FF');tx(c,'B',1760,sy-118,40,'#64D2FF');tx(c,'광자 쌍 발생기',sx,sy+66,32,'#d2d9e4')}
/* 정리 카드 */
var END=[
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var op=(t%3)>1.5,f=Math.floor(t/3)%2;
   [[130,0],[342,1]].forEach(function(b){var x=b[0],k=b[1],bl=ballOf(f?1-k:k);box(c,x-62,150,124,90,'#2c3648',12);box(c,x-70,128-(op?24:0),140,26,'#3d4a63',8);
     if(op){dot(c,x,190,30,bl[1]);tx(c,bl[0],x,202,24,'#fff')}else tx(c,'?',x,210,56,'#8e8e93')});
   tx(c,op?'열기 전부터 정해져 있었어요':'상자 속 공',236,64,26,'#d2d9e4')},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var k=Math.floor((t%6)/.6),i;
   tx(c,'A',60,70,28,'#64D2FF');tx(c,'B',60,170,28,'#64D2FF');
   for(i=0;i<8;i++){var v=TR[(i*7+3)%400]<.5,on=i<k;box(c,100+i*44,44,38,38,on?(v?'#1d4a2a':'#4a2222'):'#111a26',8);box(c,100+i*44,144,38,38,on?(v?'#1d4a2a':'#4a2222'):'#111a26',8)}
   tx(c,'각자는 반반',236,240,26,'#d2d9e4');tx(c,'같은 각도면 늘 같아요',236,280,26,'#30D158')},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var a=(t*20)%90;ln(c,50,250,430,250,'#8e8e93',2);ln(c,50,250,50,60,'#8e8e93',2);
   c.strokeStyle='#FFD60A';c.lineWidth=4;c.beginPath();for(var d=0;d<=90;d+=3){var x=50+380*d/90,y=250-190*pass(0,d);d?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
   dot(c,50+380*a/90,250-190*pass(0,a),9,'#30D158');tx(c,'같을 확률 cos²',230,44,26,'#d2d9e4');tx(c,'차이각 '+Math.round(a)+'°',230,284,26,'#64D2FF')}];

(function(){
  function anim(id,fn){var rf=0,t0=0;function lp(ts){if(!t0)t0=ts;fn((ts-t0)/1000);rf=requestAnimationFrame(lp)}
    reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
  var cc=hi(document.getElementById('coverCv'),1920,1080);anim('sc-cover',function(t){cover(cc,t)});
  var cs=$$('#sc-end canvas.endc').map(function(e){return hi(e,472,300)});
  anim('sc-end',function(t){cs.forEach(function(c,i){END[i](c,472,300,t)})});
})();
