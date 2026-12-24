/* 양자역학 14차시 · 벨 부등식 · jaeverse 과학 박재국
   광자 쌍의 결과는 양자역학 예측대로 뽑은 모의실험이다. 「답안지」는 쌍마다 미리 정한 답(고전 모형)을 뜻하는 모형이다.
   상태: 같은 편광으로 얽힌 쌍 (|HH⟩+|VV⟩)/√2, 이상적인 판. A 설정 0°·45°, B 설정 22.5°·67.5° 에서의 값이다. */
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

/* ---- 14차시 공통: 설정 · 답안지 · 조건 ---- */
var SA=[0,45],SB=[22.5,67.5],NM=['A 0°','A 45°','B 22.5°','B 67.5°'];
var TG=[[1,0],[1,1]]; /* 조건: A0B0 같다, A0B1 다르다, A1B0 같다, A1B1 같다 */
function hitsOf(c){var h=0;for(var i=0;i<2;i++)for(var j=0;j<2;j++){var same=c[i]===c[2+j];if(same===!!TG[i][j])h++}return h}
function sheetStr(c){return c.map(function(v){return v?'●':'○'}).join('').replace(/^(..)(..)$/,'$1 $2')}
function cells(c,S,y,hint){for(var i=0;i<4;i++){var x=20+i*270,v=S.c[i];box(c,x,y,255,112,'#111a26',16);ring0(c,x,y,255,112,i<2?'#64D2FF':'#FFD60A');
    tx(c,NM[i]+' 일 때',x+127,y+40,28,'#d2d9e4');tx(c,v?'통과':'막힘',x+127,y+92,42,v?'#30D158':'#ff6b60')}
  if(hint)tx(c,'네 칸을 눌러 답안지를 바꿔요 (재기 전에 광자가 들고 있는 답)',560,y+150,26,'#8e8e93')}
function cellTap(S,x,y,y0){if(y<y0||y>y0+112)return false;var i=Math.floor((x-20)/270);if(i<0||i>3||(x-20)-i*270>255)return false;S.c[i]^=1;return true}
function fitTx(c,s,x,y,maxW,px,col,al){while(px>18){c.font='600 '+px+FONT;if(c.measureText(s).width<=maxW)break;px--}tx(c,s,x,y,px,col,al)}
function bar(c,x,y,w,h,v,col){box(c,x,y,w,h,'#1c2635',h/2);if(v>0)box(c,x,y,Math.max(h,w*v),h,col,h/2)}
function pairRows(c,S,y0){var sh=S.shown;for(var i=0;i<2;i++)for(var j=0;j<2;j++){var y=y0+(i*2+j)*66,a=sh[i],b=sh[2+j],same=a===b;
    box(c,20,y,1080,58,'#111a26',12);tx(c,'A '+SA[i]+'° · B '+SB[j]+'°',36,y+39,29,'#f5f5f7','left');
    tx(c,'A '+(a?'통과':'막힘')+' · B '+(b?'통과':'막힘'),470,y+39,29,'#d2d9e4','left');tx(c,same?'같음':'다름',1080,y+39,32,same?'#30D158':'#ff9f0a','right')}}
var CELLGRAB=function(S,x,y){if(cellTap(S,x,y,190))S.shown=null;return false};

/* a · 두 측정자가 각자 설정을 골라 재고, 표에 기록 */
lab('sc-qa',{init:function(){return {ia:0,ib:0,run:null,log:[]}},
  act:function(a,S){if(busy(S))return;newRun(S,SA[S.ia],SB[S.ib],a==='ten'?10:1,'qm',a==='ten'?14:3)},
  grab:function(S,x,y){if(busy(S))return false;if(near(x,y,AX,RY,RR+30))S.ia^=1;else if(near(x,y,BX,RY,RR+30))S.ib^=1;return false},
  drag:function(){},
  draw:function(c,S,t,dt){stepRun(S,dt);var R=S.run,L=S.log.length,ok=L>=6&&distinct(S.log,function(l){return l.a+'|'+l.b})>=4;
    if(busy(S))guide(c,'광자 쌍이 날아가는 중…','A 판 '+R.a+'° · B 판 '+R.b+'°','두 측정자는 서로 멀리 떨어져 있어요');
    else if(ok)guide(c,'③ 설정에 따라 같을 때도, 다를 때도 있어요','표에 쌓인 기록을 설정별로 비교해 봐요','이 표가 이 장의 재료예요');
    else if(L)guide(c,'② 다른 설정 조합으로도 보내요 ('+distinct(S.log,function(l){return l.a+'|'+l.b})+'/4 조합)','A는 0°·45°, B는 22.5°·67.5° 중에서 골라요','한 쌍씩, 또는 10쌍씩 보내요');
    else guide(c,'① 각자 판 각도를 골라요','A 판은 0° 또는 45°, B 판은 22.5° 또는 67.5° (판을 누르면 바뀌어요)','고른 뒤 「한 쌍 보내기」를 눌러요');
    rig(c,S,{a:SA[S.ia],b:SB[S.ib]});
    tx(c,'↑ 판을 누르면 다른 각도로 바뀌어요',560,462,27,'#2997ff');
    tx(c,'결과 기록표 (최근 4개)',40,518,28,'#d2d9e4','left');
    if(!L)tx(c,'아직 보내지 않았어요',560,610,30,'#636366');
    rows(c,S.log.map(function(l){var u=l.n===1?'A '+(l.ta?'통과':'막힘')+' · B '+(l.tb?'통과':'막힘')+' → '+(l.same?'같음':'다름'):l.n+'쌍 중 같은 결과 '+l.same+'쌍';return 'A '+l.a+'° · B '+l.b+'° → '+u}),534);
    note(c,'양자역학 예측대로 만든 모의실험')},
  done:function(S){return S.log.length>=6&&distinct(S.log,function(l){return l.a+'|'+l.b})>=4}});

/* t · 답안지: 쌍마다 미리 들고 있는 네 칸 */
lab('sc-qt',{init:function(){return {c:[1,0,1,1],shown:null,tried:{},n:0}},
  act:function(a,S){S.shown=S.c.slice();var k=S.shown.join('');if(!S.tried[k]){S.tried[k]=1;S.n++}},
  grab:CELLGRAB,drag:function(){},
  draw:function(c,S){
    if(!S.n)guide(c,'① 답안지를 정해요','쌍마다 두 광자가 같은 답안지(네 칸)를 들고 날아간다고 해 봐요','칸을 눌러 바꾸고 「네 조합 결과 보기」를 눌러요');
    else if(S.n>=3)guide(c,'③ 답안지가 정해지면 네 조합의 결과도 정해져요','A 광자는 자기 설정 칸을, B 광자는 자기 설정 칸을 읽을 뿐이에요','이것이 「몰래 정한 답」 모형이에요');
    else guide(c,'② 다른 답안지로도 해 봐요 ('+S.n+'/3)','답안지를 바꾸면 네 조합의 같음·다름이 어떻게 바뀌는지 봐요','칸을 바꾸고 다시 눌러요');
    cells(c,S,190,true);
    if(S.shown)pairRows(c,S,350);else tx(c,'「네 조합 결과 보기」를 누르면 표가 나타나요',560,520,30,'#636366');
    note(c,'답안지 모형 · 쌍마다 미리 정한 답을 든다고 가정한 계산')},
  done:function(S){return S.n>=3}});

/* m · 조건 4개 맞추기: 같다·다르다·같다·같다 */
lab('sc-qm',{init:function(){return {c:[1,0,1,1],shown:null,t:0,best:-1,all:null,last:-1}},
  act:function(a,S){if(a==='chk'){S.shown=S.c.slice();S.last=hitsOf(S.shown);S.best=Math.max(S.best,S.last);S.t++}
    else if(a==='all'){var mx=0,cnt={};for(var k=0;k<16;k++){var cc=[k&1,(k>>1)&1,(k>>2)&1,(k>>3)&1],h=hitsOf(cc);cnt[h]=(cnt[h]||0)+1;mx=Math.max(mx,h)}S.all={mx:mx,n:cnt[mx],four:cnt[4]||0}}},
  grab:CELLGRAB,drag:function(){},
  draw:function(c,S){
    if(S.all)guide(c,'③ 16가지 모두 해 보니 최고 '+S.all.mx+'개!','4개를 모두 맞추는 답안지는 '+S.all.four+'가지예요','답안지로는 평균 3/4 = 75%가 한계예요');
    else if(S.t)guide(c,'맞은 조건 '+S.last+'/4 · 지금까지 최고 '+S.best+'/4','칸을 바꿔 4/4에 도전해 봐요 ('+S.t+'번 해 봄)','막히면 「16가지 전부 해 보기」를 눌러요');
    else guide(c,'① 네 조건을 모두 맞추는 답안지를 찾아요','같다 · 다르다 · 같다 · 같다 (오른쪽 표의 조건)','칸을 바꾸고 「조건 몇 개 맞나?」를 눌러요');
    cells(c,S,190,false);
    for(var i=0;i<2;i++)for(var j=0;j<2;j++){var y=330+(i*2+j)*58,want=TG[i][j];box(c,20,y,1080,52,'#111a26',12);
      tx(c,'A '+SA[i]+'° · B '+SB[j]+'°',36,y+36,28,'#f5f5f7','left');tx(c,want?'같아야 해요':'달라야 해요',400,y+36,28,want?'#30D158':'#ff9f0a','left');
      if(S.shown){var same=S.shown[i]===S.shown[2+j],ok=same===!!want;tx(c,'지금: '+(same?'같음':'다름')+(ok?'  ✓ 맞음':'  ✗ 아님'),1080,y+36,28,ok?'#30D158':'#ff6b60','right')}}
    box(c,20,572,1080,128,'#18233a',16);
    if(S.all)fitTx(c,'3개까지는 되지만 4개는 안 돼요 (3개 맞는 답안지 '+S.all.n+'가지)',560,626,1030,32,'#FFD60A');
    else tx(c,S.t?'다른 칸 조합도 해 봐요':'아직 시도하지 않았어요',560,626,30,'#636366');
    if(S.all)fitTx(c,'앞의 세 조건이 모두 「같다」이면 A₀=B₀=A₁=B₁이라서, A₀와 B₁은 같을 수밖에 없어요',560,672,1030,26,'#d2d9e4');
    note(c,'답안지 모형 계산')},
  done:function(S){return !!S.all||S.t>=5}});

/* l · 평균 맞은 조건: 고전 답안지는 75%까지 */
lab('sc-ql',{init:function(){return {c:[1,0,1,1],hist:[]}},
  act:function(a,S){var r,lab2;
    if(a==='run'){r=hitsOf(S.c)/4;lab2='고정 답안지 '+sheetStr(S.c)}
    else{var w=0,n=400;for(var k=0;k<n;k++){var cc=[Math.random()<.5?1:0,Math.random()<.5?1:0,Math.random()<.5?1:0,Math.random()<.5?1:0],i=Math.random()<.5?0:1,j=Math.random()<.5?0:1;if((cc[i]===cc[2+j])===!!TG[i][j])w++}r=w/n;lab2='쌍마다 답안지 섞기'}
    S.hist.push({r:r,t:lab2});if(S.hist.length>5)S.hist.shift();S.runs=(S.runs||0)+1},
  grab:function(S,x,y){cellTap(S,x,y,190);return false},drag:function(){},
  draw:function(c,S){var n=S.runs||0,mx=0;S.hist.forEach(function(h){mx=Math.max(mx,h.r)});
    if(n>=3)guide(c,'③ 어떤 답안지도, 섞어도 75%를 넘지 못해요','맞은 조건의 평균이 75% 이하 = 고전 답안지의 한계','이 한계가 벨 부등식이에요');
    else if(n)guide(c,'맞은 조건 평균 '+Math.round(S.hist[S.hist.length-1].r*100)+'%','네 조합을 똑같이 자주(무작위로) 재서 평균을 냈어요','다른 답안지·섞기로도 해 봐요 ('+n+'/3)');
    else guide(c,'① 답안지를 고르고 400번 해 봐요','설정은 무작위로 정해지고, 조건을 맞히면 성공이에요','쌍마다 답안지를 섞어도 되는지도 해 봐요');
    cells(c,S,190,false);
    var X0=420,WD=620,lx=X0+WD*.75;tx(c,'고전 한계 75%',lx,350,25,'#FFD60A');c.setLineDash([8,8]);ln(c,lx,358,lx,672,'#FFD60A',3);c.setLineDash([]);
    if(!n)tx(c,'결과 막대가 여기에 쌓여요',560,500,30,'#636366');
    S.hist.forEach(function(h,i){var y=364+i*62;fitTx(c,h.t,30,y+34,380,25,'#d2d9e4','left');bar(c,X0,y+8,WD,30,h.r,h.r>.795?'#ff6b60':'#2997ff');tx(c,Math.round(h.r*100)+'%',1090,y+36,30,'#f5f5f7','right')});
    note(c,'답안지 모형 모의계산')},
  done:function(S){return (S.runs||0)>=3}});

/* q · 얽힌 광자 쌍은 같은 네 조건을 몇 % 맞히나 */
lab('sc-qq',{init:function(){return {runs:0,res:null,T:9}},
  act:function(a,S){var res=[],tot=0;for(var i=0;i<2;i++)for(var j=0;j<2;j++){var w=0,n=400;for(var k=0;k<n;k++){var o=qmPair(SA[i],SB[j]);if((o[0]===o[1])===!!TG[i][j])w++}res.push(w/n);tot+=w/n}
    S.res={p:res,avg:tot/4};S.runs++;S.T=0},
  grab:function(){return false},drag:function(){},
  draw:function(c,S,t,dt){S.T+=dt;var f=Math.min(1,S.T/1.4),R=S.res;
    if(S.runs>=2)guide(c,'③ 얽힌 광자 쌍은 평균 약 '+Math.round(R.avg*100)+'%!','고전 답안지의 한계 75%를 넘었어요','이론값은 cos²(22.5°) ≈ 85.4% (이 상태·각도에서)');
    else if(R)guide(c,'평균 '+Math.round(R.avg*100)+'% · 한계 75%를 넘었어요','한 번 더 보내서 다시 넘는지 확인해요','네 조건 모두 약 85% 맞혀요');
    else guide(c,'① 얽힌 광자 쌍으로 같은 네 조건을 재요','각 조합마다 400쌍을 보내 몇 %를 맞히는지 봐요','「1600쌍 보내기」를 눌러요');
    var X0=520,WD=480,lx=X0+WD*.75;tx(c,'고전 한계 75%',lx,206,25,'#FFD60A');
    for(var i=0;i<2;i++)for(var j=0;j<2;j++){var k=i*2+j,y=224+k*66,want=TG[i][j];box(c,20,y,1080,58,'#111a26',12);
      tx(c,'A '+SA[i]+'° · B '+SB[j]+'°',36,y+39,27,'#f5f5f7','left');tx(c,want?'같아야':'달라야',330,y+39,27,want?'#30D158':'#ff9f0a','left');
      bar(c,X0,y+14,WD,30,R?R.p[k]*f:0,'#2997ff');if(R&&f>=1)tx(c,Math.round(R.p[k]*100)+'%',1090,y+40,30,'#f5f5f7','right')}
    c.setLineDash([8,8]);ln(c,lx,214,lx,500,'#FFD60A',3);c.setLineDash([]);
    box(c,20,520,1080,150,'#18233a',16);tx(c,'네 조건 평균 맞힌 비율',36,562,28,'#d2d9e4','left');
    bar(c,40,584,1040,44,R?R.avg*f:0,R&&R.avg>.755?'#30D158':'#2997ff');lx=40+1040*.75;c.setLineDash([8,8]);ln(c,lx,576,lx,636,'#FFD60A',4);c.setLineDash([]);
    if(R&&f>=1)tx(c,'평균 '+Math.round(R.avg*100)+'%',1076,562,34,R.avg>.755?'#30D158':'#f5f5f7','right');
    if(R&&f>=1)tx(c,'고전 한계 75%',lx,660,24,'#FFD60A');
    if(!R)tx(c,'아직 보내지 않았어요',560,360,30,'#636366');
    note(c,'양자역학 예측대로 만든 모의실험 · 이 상태와 설정에서의 값')},
  done:function(S){return S.runs>=2}});

/* p · 답안지 모형이 지키는 세 가지 약속 (카드를 눌러 어기면 어떻게 되는지 따져 보기) */
var PRM=[['① 미리 정해져 있다','재기 전에 이미 답이|정해져 있어요','① 미리 정해짐을 어기면','재는 순간에야 답이 정해져요 → 답안지 모형이 아니에요'],
 ['② 멀리서 서로 몰라요','한쪽의 선택이 다른 쪽|결과에 영향을 주지 않아요','② 서로 모름을 어기면','B가 A의 설정을 알면 칸을 바꿔 네 조건을 모두 맞출 수 있어요'],
 ['③ 설정은 자유 선택','판 각도는 답안지와|상관없이 골라요','③ 자유 선택을 어기면','답안지에 맞는 설정만 골라지면 늘 잘 맞는 조합만 나와요']];
function pOpen(S,i){if(!S.open[i]){S.open[i]=1;S.order.push(i)}S.last=i}
lab('sc-qp',{init:function(){return {open:{},order:[],last:-1}},
  act:function(a,S){pOpen(S,(+a.slice(1))-1)},
  grab:function(S,x,y){var i=Math.floor((x-20)/365);if(y>=190&&y<=400&&i>=0&&i<3&&(x-20)-i*365<350)pOpen(S,i);return false},drag:function(){},
  draw:function(c,S){var n=S.order.length;
    if(!n)guide(c,'① 답안지 모형이 맞으려면 세 약속이 필요해요','「몰래 정한 답」 모형은 이 세 가지를 당연하게 깔고 있어요','카드를 누르거나 「어기면?」 버튼을 눌러 봐요');
    else if(n<3)guide(c,'② 약속을 어기면 어떻게 될까? ('+n+'/3)','어긴 결과가 아래 기록에 쌓여요','남은 약속도 눌러 봐요');
    else guide(c,'③ 세 약속을 지키는 설명이면 75% 한계가 적용돼요','하나라도 어기면 한계는 없어져요','그래서 이 약속들이 중요해요');
    for(var i=0;i<3;i++){var x=20+i*365,y=190,op=S.open[i],col=i===S.last?'#FFD60A':op?'#8a7a2a':'#3a4a60';
      box(c,x,y,350,200,'#111a26',16);ring0(c,x,y,350,200,col);fitTx(c,PRM[i][0],x+175,y+54,325,32,'#f5f5f7');
      PRM[i][1].split('|').forEach(function(t,k){fitTx(c,t,x+175,y+108+k*38,325,27,'#d2d9e4')});
      tx(c,op?'따져 봤어요':'눌러서 어기면?',x+175,y+182,24,op?'#30D158':'#2997ff')}
    tx(c,'따져 본 기록',40,446,28,'#d2d9e4','left');
    if(!n)tx(c,'아직 따져 보지 않았어요',560,580,30,'#636366');
    S.order.forEach(function(i,k){var y=462+k*80;box(c,20,y,1080,72,'#111a26',12);ring0(c,20,y,1080,72,'#6b5d1a');
      fitTx(c,PRM[i][2],36,y+30,1040,28,'#FFD60A','left');fitTx(c,PRM[i][3],36,y+60,1040,26,'#f5f5f7','left')});
    note(c,'답안지 모형이 깔고 있는 약속 · 설명 장면')},
  done:function(S){return S.order.length>=3}});

/* k · 더 똑똑한 답안지: 세 약속을 지키는 방법은 75% 이하, 약속을 어기면 100% */
var KL={a1:'주사위로 칸 정하기',a2:'가장 좋은 답안지 하나',a3:'좋은 답안지 12가지 섞기',x1:'반칙: B가 A 설정을 안다',x2:'반칙: 설정을 답안지에 맞춤'};
function kRun(a){var n=1600,w=0,good=[];
  for(var k=0;k<16;k++){var cc=[k&1,(k>>1)&1,(k>>2)&1,(k>>3)&1];if(hitsOf(cc)===3)good.push(cc)}
  var best=good[0];
  var ok=[[0,0],[0,1],[1,0],[1,1]].filter(function(p){return (best[p[0]]===best[2+p[1]])===!!TG[p[0]][p[1]]});
  for(var t=0;t<n;t++){var i=Math.random()<.5?0:1,j=Math.random()<.5?0:1,hit;
    if(a==='a1'){var cc2=[0,1,2,3].map(function(){return Math.random()<.5?1:0});hit=(cc2[i]===cc2[2+j])===!!TG[i][j]}
    else if(a==='a2'){hit=(best[i]===best[2+j])===!!TG[i][j]}
    else if(a==='a3'){var g=good[Math.floor(Math.random()*good.length)];hit=(g[i]===g[2+j])===!!TG[i][j]}
    else if(a==='x1'){var A=Math.random()<.5,B=TG[i][j]?A:!A;hit=(A===B)===!!TG[i][j]}
    else{var p=ok[Math.floor(Math.random()*ok.length)];hit=(best[p[0]]===best[2+p[1]])===!!TG[p[0]][p[1]]}
    if(hit)w++}
  return w/n}
lab('sc-qk',{init:function(){return {hist:[],nn:{},nf:{},T:9,last:''}},
  act:function(a,S){var r=kRun(a);S.hist.push({a:a,r:r,e:2*Math.sqrt(r*(1-r)/1600)});if(S.hist.length>5)S.hist.shift();
    if(a[0]==='a')S.nn[a]=1;else S.nf[a]=1;S.last=a;S.T=0},
  grab:function(){return false},drag:function(){},
  draw:function(c,S,t,dt){S.T+=dt;var f=Math.min(1,S.T/1),n1=Object.keys(S.nn).length,n2=Object.keys(S.nf).length,L=S.hist.length&&S.hist[S.hist.length-1];
    if(n1>=3&&n2>=1)guide(c,'③ 약속을 어기면 100%도 가능해요','세 약속을 지키는 방법은 모두 75% 근처(±우연 오차)에서 멈춰요','그래서 75% 한계는 세 약속을 지키는 설명에만 적용돼요');
    else if(n1>=3)guide(c,'② 어떤 방법도 75%를 넘지 못했어요','이제 약속을 일부러 어겨 볼게요','반칙 스위치를 눌러 봐요');
    else if(L)guide(c,'맞은 조건 평균 '+Math.round(L.r*100)+'%','75% 선과 비교해 봐요','다른 방법도 눌러 봐요 (방법 '+n1+'/3)');
    else guide(c,'① 약속은 지키면서 더 똑똑한 답안지를 만들어 봐요','주사위, 가장 좋은 답안지, 섞기 — 75%를 넘을까?','세 가지를 눌러 막대를 쌓아 봐요');
    var st=S.last[0]==='x'?(S.last==='x1'?1:2):-1;
    for(var i=0;i<3;i++){var x=20+i*365,y=186,bad=i===st,ok=!!S.last;
      box(c,x,y,350,86,'#111a26',14);ring0(c,x,y,350,86,bad?'#ff6b60':'#3a4a60');fitTx(c,PRM[i][0],x+175,y+36,325,28,'#f5f5f7');
      if(ok)tx(c,bad?'어김':'지킴',x+175,y+72,26,bad?'#ff6b60':'#30D158')}
    var X0=420,WD=540,lx=X0+WD*.75;tx(c,'고전 한계 75%',lx,322,25,'#FFD60A');c.setLineDash([8,8]);ln(c,lx,330,lx,640,'#FFD60A',3);c.setLineDash([]);
    if(!S.hist.length)tx(c,'결과 막대가 여기에 쌓여요',560,470,30,'#636366');
    S.hist.forEach(function(h,i){var y=346+i*58,last=i===S.hist.length-1,v=h.r*(last?f:1),foul=h.a[0]==='x';
      fitTx(c,KL[h.a],30,y+32,380,25,foul?'#ffb060':'#d2d9e4','left');bar(c,X0,y+6,WD,30,v,foul?'#ff9f0a':'#2997ff');
      tx(c,Math.round(h.r*100)+'%'+(h.e>.005?' ±'+Math.round(h.e*100):''),1090,y+34,28,'#f5f5f7','right')});
    note(c,'모의실험 · 쌍 1600개씩')},
  done:function(S){return Object.keys(S.nn).length>=3&&Object.keys(S.nf).length>=1}});

/* r · 쌍 수를 늘리면: 오차 가로선은 줄고 막대는 75% 선 위 */
lab('sc-qr',{init:function(){return {hist:[],sz:{},T:9}},
  act:function(a,S){var n=+a.slice(1),m=n/4,ps=[],tot=0,v=0;
    for(var i=0;i<2;i++)for(var j=0;j<2;j++){var w=0;for(var k=0;k<m;k++){var o=qmPair(SA[i],SB[j]);if((o[0]===o[1])===!!TG[i][j])w++}var p=w/m;ps.push(p);tot+=p;v+=p*(1-p)/m}
    var r=tot/4;S.hist.push({n:n,r:r,e:2*Math.sqrt(v)/4});if(S.hist.length>5)S.hist.shift();S.sz[n]=1;S.T=0},
  grab:function(){return false},drag:function(){},
  draw:function(c,S,t,dt){S.T+=dt;var f=Math.min(1,S.T/1),ns=Object.keys(S.sz).length,L=S.hist.length&&S.hist[S.hist.length-1];
    if(ns>=3)guide(c,'③ 쌍이 많을수록 흔들림이 줄어요','흔들리는 폭을 넘어서도 막대는 75% 선 위에 있어요','그래서 약 85%는 우연 때문만은 아니에요');
    else if(L)guide(c,'맞은 비율 '+Math.round(L.r*100)+'% ±'+(Math.round(L.e*1000)/10)+'%p','막대 끝 가로선은 우연으로 흔들리는 폭이에요','다른 쌍 수도 눌러 봐요 ('+ns+'/3)');
    else guide(c,'① 같은 실험을 쌍 수를 바꿔 해 봐요','쌍이 적으면 우연 때문에 결과가 조금 흔들릴 수 있어요','400쌍 · 1600쌍 · 6400쌍을 눌러 봐요');
    var X0=420,WD=620,lo=.6,mp=function(v){return X0+WD*(v-lo)/(1-lo)},lx=mp(.75);
    tx(c,'60%',X0,214,24,'#8e8e93');tx(c,'100%',X0+WD,214,24,'#8e8e93');tx(c,'고전 한계 75%',lx,214,25,'#FFD60A');
    c.setLineDash([8,8]);ln(c,lx,224,lx,630,'#FFD60A',3);c.setLineDash([]);
    if(!S.hist.length)tx(c,'결과 막대가 여기에 쌓여요',560,420,30,'#636366');
    S.hist.forEach(function(h,i){var y=236+i*78,last=i===S.hist.length-1,v=lo+(h.r-lo)*(last?f:1),ex=mp(Math.min(1,h.r+h.e)),ex0=mp(h.r-h.e);
      box(c,20,y,1080,66,'#111a26',12);tx(c,h.n+'쌍',36,y+44,30,'#f5f5f7','left');
      box(c,X0,y+16,Math.max(30,mp(v)-X0),32,'#2997ff',16);
      if(!last||f>=1){ln(c,ex0,y+32,ex,y+32,'#fff',4);ln(c,ex0,y+20,ex0,y+44,'#fff',4);ln(c,ex,y+20,ex,y+44,'#fff',4)}
      tx(c,Math.round(h.r*100)+'% ±'+(Math.round(h.e*1000)/10),1090,y+44,28,'#f5f5f7','right')});
    note(c,'양자역학 예측대로 만든 모의실험 · 가로선은 우연으로 흔들리는 폭(약 95%)')},
  done:function(S){return Object.keys(S.sz).length>=3}});

/* g · 한계 넘기: B 두 판의 각도를 맞춰 75%를 넘겨 보기 */
var GBEST5=0,G5Y=440,G5X=[300,800];
function snap2(d){return ((Math.round(d/2.5)*2.5)%180+180)%180}
function rateOf(b0,b1){var s=0;[[0,b0,1],[0,b1,0],[45,b0,1],[45,b1,1]].forEach(function(r){var p=pass(r[0],r[1]);s+=r[2]?p:1-p});return s/4}
function shootRate(b0,b1){var w=0,n=0;[[0,b0,1],[0,b1,0],[45,b0,1],[45,b1,1]].forEach(function(r){for(var k=0;k<1000;k++){var o=qmPair(r[0],r[1]);if((o[0]===o[1])===!!r[2])w++;n++}});return w/n}
function newRound5(S){S.b=[0,0];S.tries=[];S.reveal=false;S.msg=''}
lab('sc-qg',{init:function(){var S={round:1,sc:[],over:false,h:'',lock:qNoTry()};newRound5(S);return S},
  grab:function(S,x,y){if(S.lock||S.over)return false;if(S.reveal){S.h='next';return true}
    for(var k=0;k<2;k++)if(near(x,y,G5X[k],G5Y,140)&&y<580){S.h=k;return true}return false},
  drag:function(S,x,y){if(S.h===0||S.h===1)S.b[S.h]=snap2(angAt(x,y,G5X[S.h],G5Y))},
  drop:function(S){var h=S.h;S.h='';
    if(h==='next'){S.sc.push(Math.max.apply(null,S.tries.map(function(t){return t.r})));if(S.round>=3){S.over=true;var av=S.sc.reduce(function(a,b){return a+b},0)/3;GBEST5=Math.max(GBEST5,av);qRec('q5bell',Math.round(av*100),Math.round(av*100)+'%')}else{S.round++;newRound5(S)}return}
    if(h===0||h===1){var last=S.tries[S.tries.length-1];if(last&&last.b[0]===S.b[0]&&last.b[1]===S.b[1])return;
      var r=shootRate(S.b[0],S.b[1]);S.tries.push({b:S.b.slice(),r:r});
      S.msg=r>.755?'한계 75%를 넘었어요! 더 높일 수 있을까요?':(S.tries.length===1?'힌트: B₀는 A₀(0°)와 A₁(45°) 사이 어디쯤일까요?':'힌트: B₁은 A₁과는 가깝게, A₀와는 멀게 놓아 봐요');
      if(S.tries.length>=3){S.reveal=true}}},
  draw:function(c,S){if(S.lock){qLock(c);return}var best=S.tries.length?Math.max.apply(null,S.tries.map(function(t){return t.r})):0,av=S.sc.length?S.sc.reduce(function(a,b){return a+b},0)/S.sc.length:0;
    if(S.over)guide(c,'끝! 세 판 평균 '+Math.round(av*100)+'%','우리 화면 최고 기록: '+Math.round(GBEST5*100)+'%','「처음으로」를 누르면 다시 도전');
    else if(S.reveal)guide(c,'이번 판 최고 '+Math.round(best*100)+'%'+(best>.755?' · 한계를 넘었어요!':' · 아직 한계 안쪽이에요'),best>.755?'이 설정에서는 최대 약 85%까지 가능해요':'같아야 할 조건이 셋, 달라야 할 조건이 하나예요','화면을 눌러 '+(S.round>=3?'결과 보기':'다음 판'));
    else guide(c,S.round+'/3판 · '+(S.tries.length+1)+'번째 조정','B₀·B₁의 파란 점을 끌어 각도를 맞추고 놓으면 4000쌍으로 확인해요',S.msg||'고전 한계 75%를 넘겨 봐요');
    [[0,'A₀ 0°'],[45,'A₁ 45°']].forEach(function(a,k){plate(c,G5X[k],240,42,a[0]);tx(c,a[1]+' (고정)',G5X[k],190,26,'#64D2FF')});
    for(var k=0;k<2;k++){var d=S.b[k],kx=G5X[k]+Math.sin(d*RAD)*95,ky=G5Y-Math.cos(d*RAD)*95;plate(c,G5X[k],G5Y,95,d);dot(c,kx,ky,28,'#64D2FF');ring(c,kx,ky,28,'#fff',4);tx(c,'↻',kx,ky+11,32,'#000');
      tx(c,'B'+(k?'₁':'₀')+' '+d+'°',G5X[k],G5Y+135,30);}
    fitTx(c,'목표: A₀·A₁ 모두와 같은 결과',G5X[0],616,500,25,'#30D158');fitTx(c,'목표: A₁과 같고, A₀와는 다른 결과',G5X[1],616,500,25,'#ff9f0a');
    for(var i=0;i<3;i++){var x=20+i*365,T=S.tries[i];box(c,x,638,350,72,T?(T.r>.755?'#1d4a2a':'#18233a'):'#111a26',14);
      if(T)fitTx(c,(i+1)+'번째 · '+T.b[0]+'°, '+T.b[1]+'° → '+Math.round(T.r*100)+'%',x+175,684,320,28);else tx(c,(i+1)+'번째',x+175,684,26,'#636366')}
    },
  done:function(S){return S.over}});

/* 카드 끌어 문장 완성 (w: 세 가정과 해석 · e: 내 말로) */
function eqLab(id,EQ,o){var oy=o.oy,st=o.st,oh=o.oh;
  lab(id,{init:function(){return {k:0,g:null,msg:''}},
    grab:function(S,x,y){if(S.k>=EQ.length)return false;var i=Math.floor((y-oy)/st);if(i<0||i>2||(y-oy)-i*st>oh)return false;S.g={i:i,x:x,y:y};return true},
    drag:function(S,x,y){if(S.g){S.g.x=x;S.g.y=y}},
    drop:function(S){var g=S.g;S.g=null;if(!g)return;var q=EQ[S.k];if(Math.abs(g.y-(q.y+55))>80)return;if(g.i===q.a){S.k++;S.msg=''}else S.msg='힌트: '+q.h},
    draw:function(c,S){var done=S.k>=EQ.length;o.guide(c,S,done);if(o.pre)o.pre(c,S);
      EQ.forEach(function(q,k){tx(c,q.head,40,q.y+66,34,'#FFD60A','left');
        if(k<S.k){box(c,o.sx,q.y+10,o.sw,90,'#1d4a2a',18);lines(c,q.o[q.a],o.sx+o.sw/2,q.y+10,90,o.sw-30)}
        else{c.setLineDash([12,10]);ring0(c,o.sx,q.y+10,o.sw,90,k===S.k?'#2997ff':'#48484a');c.setLineDash([]);if(k===S.k)tx(c,'여기에 놓아요',o.sx+o.sw/2,q.y+66,28,'#2997ff')}});
      if(!done)EQ[S.k].o.forEach(function(s,i){var d=S.g&&S.g.i===i,x=d?S.g.x-470:o.ox,y=d?S.g.y-oh/2:oy+i*st;box(c,x,y,940,oh,'#1c2635',16);ring0(c,x,y,940,oh,'#2997ff');tx(c,'☰',x+36,y+oh/2+10,30,'#64D2FF');lines(c,s,x+490,y,oh,830)})},
    done:function(S){return S.k>=EQ.length}})}
function lines(c,s,cx,y,h,maxW){var L=s.split('|');if(L.length===1)fitTx(c,L[0],cx,y+h/2+11,maxW,31);else L.forEach(function(t,i){fitTx(c,t,cx,y+h/2+(i?22:-8),maxW,26,i?'#d2d9e4':'#f5f5f7')})}
var AS=[['국소성','멀리 있는 쪽의 판 선택이|이쪽 결과를 바꾸지 않는다'],['미리 정해짐','재기 전에 이미|답(답안지)이 정해져 있다'],['자유 선택','판 각도는 답안지와|상관없이 고를 수 있다']];
eqLab('sc-qw',[{y:352,head:'깨졌다는 것은',o:['세 가정을 함께 지키는 답안지 모형은 안 된다|(어느 가정이 틀렸는지는 아직 열린 문제)','광자가 빛보다 빠른 신호를 보냈다는 뜻','세상이 비현실적이라는 뜻'],a:0,h:'13차시에서 A 판을 돌렸을 때 B 쪽 통계가 달라졌나요?'}],
  {oy:530,st:78,oh:70,sx:280,sw:810,ox:90,
   guide:function(c,S,done){if(done)guide(c,'완성! 가정 세 개의 묶음이 안 맞는다는 뜻','신호가 오갔다는 뜻도, 세상이 비현실적이라는 뜻도 아니에요','어느 가정이 틀렸는지는 아직 열린 문제예요');else guide(c,'알맞은 카드를 빈칸으로 끌어 올려요',S.msg||'벨 부등식은 아래 세 가정을 함께 쓴 모형의 한계예요','수학적 가정과 물리적 해석은 따로 생각해요')},
   pre:function(c){AS.forEach(function(a,i){var x=20+i*365;box(c,x,176,350,162,'#111a26',16);ring0(c,x,176,350,162,'#FFD60A');tx(c,(i+1)+' '+a[0],x+175,214,30,'#FFD60A');var L=a[1].split('|');L.forEach(function(t,j){fitTx(c,t,x+175,256+j*38,320,26,'#d2d9e4')})})}});
eqLab('sc-qe',[{y:190,head:'고전 답안지로는',o:['조건 4개 중 3개까지만 맞춰서 평균 75%가 한계','조건 4개를 모두 맞출 수 있다','한 번도 못 맞춘다'],a:0,h:'16가지 답안지를 모두 해 봤나요?'},
  {y:330,head:'얽힌 광자 쌍은',o:['평균 약 85%로 그 한계를 넘었다','75%보다 낮았다','신호를 보내서 이겼다'],a:0,h:'양자 예측 화면의 막대를 다시 떠올려 봐요'}],
  {oy:478,st:90,oh:78,sx:280,sw:810,ox:110,
   guide:function(c,S,done){if(done)guide(c,'완성! 이제 짝에게 소리 내어 설명해 봐요','「답안지가 왜 75%를 못 넘는지」를 넣어 말해요');else guide(c,'알맞은 카드를 빈칸으로 끌어 올려요',S.msg||'두 빈칸을 차례로 채워 설명을 만들어요')}});

/* 확인 문제 그림 */
function qmark(c,x,y,r){dot(c,x,y,r,'#1c2635');ring(c,x,y,r,'#8e8e93',4);tx(c,'?',x,y+r*.36,r,'#FFD60A')}
function qpic(id,f){var sc=document.getElementById(id);if(!sc)return;var cv=sc.querySelector('canvas.qpic'),c=hi(cv,640,560);
  function d(){c.clearRect(0,0,640,560);box(c,0,0,640,560,'#0b1119',16);f(c);tx(c,'모의 장치 그림',320,540,22,'#8e8e93')}d();reg(id,{enter:d})}
function dash(c,x1,y1,x2,y2){c.save();c.setLineDash([10,10]);ln(c,x1,y1,x2,y2,'#636366',3);c.restore()}
qpic('sc-qq1',function(c){for(var i=0;i<4;i++){box(c,40+i*150,170,130,110,'#18233a',14);tx(c,'조건',105+i*150,222,26,'#64D2FF');tx(c,String(i+1),105+i*150,262,30,'#d2d9e4')}qmark(c,320,380,40);tx(c,'평균은 최대 몇 %?',320,470,30,'#FFD60A')});
qpic('sc-qq2',function(c){plate(c,90,160,50,0);plate(c,90,300,50,45);tx(c,'A 판',90,380,26,'#64D2FF');tx(c,'0°·45°',90,410,22,'#64D2FF');plate(c,550,160,50,22.5);plate(c,550,300,50,67.5);tx(c,'B 판',550,380,26,'#64D2FF');tx(c,'22.5°·67.5°',540,410,22,'#64D2FF');dot(c,320,230,24,'#FFD60A');tx(c,'얽힌 쌍',320,285,26,'#d2d9e4');qmark(c,320,480,32);tx(c,'평균은?',370,490,28,'#FFD60A','left')});
qpic('sc-qq3',function(c){var y0=450;ln(c,60,y0,580,y0,'#636366',3);box(c,380,240,120,210,'#10261a',10);tx(c,'약 85%',440,224,28,'#30D158');tx(c,'얽힌 쌍',440,486,24,'#d2d9e4');dash(c,60,300,580,300);tx(c,'답안지 한계 75%',70,286,26,'#FF9F0A','left')});

/* 표지: 멀리 떨어진 두 측정자가 각자 판 각도를 바꾸고, 광자 쌍이 날아간다 */
function angMix(t,per,v){var u=t/per,k=Math.floor(u),f=Math.max(0,Math.min(1,(u-k-.78)/.22));f=f*f*(3-2*f);var a=v[k%2],b=v[(k+1)%2];return a+(b-a)*f}
function cover(c,t){var g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#08111e');g.addColorStop(1,'#04070c');c.fillStyle=g;c.fillRect(0,0,1920,1080);
  var sx=1470,sy=470;
  plate(c,1180,sy,76,angMix(t,2.4,[0,45]));plate(c,1760,sy,76,angMix(t,3.1,[22.5,67.5]));
  dot(c,sx,sy,24,'#FFD60A');ring(c,sx,sy,24+Math.sin(t*3)*3,'rgba(255,214,10,.5)',3);
  for(var k=0;k<4;k++){var u=((t*.5+k/4)%1),eu=u*u*(3-2*u),xa=sx+(1180+76-sx)*eu,xb=sx+(1760-76-sx)*eu,a=u>.92?1-(u-.92)/.08:1;
    c.globalAlpha=a;for(var i=1;i<5;i++){dot(c,xa+i*16,sy,9-i*1.5,'rgba(255,214,10,.28)');dot(c,xb-i*16,sy,9-i*1.5,'rgba(255,214,10,.28)')}
    dot(c,xa,sy,13,'#FFD60A');dot(c,xb,sy,13,'#FFD60A');c.globalAlpha=1}
  tx(c,'A',1180,sy-118,40,'#64D2FF');tx(c,'B',1760,sy-118,40,'#64D2FF');tx(c,'각자 판 각도를 골라요',1470,sy+190,32,'#d2d9e4')}
/* 정리 카드 */
var END=[
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var k=Math.floor(t/1.6)%4,i;
   for(i=0;i<4;i++){var v=(TR[(i*13+k*7)%400]<.5);box(c,24+i*110,52,100,70,v?'#1d4a2a':'#4a2222',10);tx(c,v?'통과':'막힘',74+i*110,98,26)}
   tx(c,'미리 정한 네 칸 답안지',236,34,24,'#d2d9e4');tx(c,'조건 4개 중 최대 3개',236,190,30,'#FFD60A');tx(c,'평균 75%가 한계',236,236,30,'#FFD60A')},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var f=Math.min(1,(t%6)/2);
   tx(c,'고전 답안지',30,44,24,'#d2d9e4','left');bar(c,30,54,420,30,.75,'#8e8e93');tx(c,'얽힌 광자 쌍',30,134,24,'#d2d9e4','left');bar(c,30,144,420,30,.854*f,'#30D158');
   var lx=30+420*.75;c.setLineDash([6,6]);ln(c,lx,30,lx,196,'#FFD60A',3);c.setLineDash([]);tx(c,'한계 75%',lx,224,24,'#FFD60A');tx(c,f>=1?'약 85%':'',236,272,34,'#30D158')},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var k=Math.floor(t/1.4)%4;
   AS.forEach(function(a,i){var on=k>i||k===3;box(c,30,26+i*70,412,60,on?'#4a3a10':'#111a26',12);tx(c,a[0],236,66+i*70,30,on?'#FFD60A':'#d2d9e4')});
   tx(c,'함께 만족하는 모형은 안 돼요',236,262,26,'#f5f5f7');tx(c,'어느 것이 틀렸는지는 열린 문제',236,292,22,'#8e8e93')}];

(function(){
  function anim(id,fn){var rf=0,t0=0;function lp(ts){if(!t0)t0=ts;fn((ts-t0)/1000);rf=requestAnimationFrame(lp)}
    reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
  var cc=hi(document.getElementById('coverCv'),1920,1080);anim('sc-cover',function(t){cover(cc,t)});
  var cs=$$('#sc-end canvas.endc').map(function(e){return hi(e,472,300)});
  anim('sc-end',function(t){cs.forEach(function(c,i){END[i](c,472,300,t)})});
})();
