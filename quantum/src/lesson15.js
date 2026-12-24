/* 양자역학 15차시 · 실제 실험과 허점 · jaeverse 과학 박재국
   광자 쌍의 결과는 양자역학 예측대로 뽑은 모의실험이다. 「답안지 최고값」은 모형을 계산한 값이다(실험 측정값이 아니다).
   연도·연구자·결과는 실험 사실이고, 허점 장면의 수치는 개념을 보여 주는 단순한 모형이다. */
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
function fitTx(c,s,x,y,maxW,px,col,al){while(px>18){c.font='600 '+px+FONT;if(c.measureText(s).width<=maxW)break;px--}tx(c,s,x,y,px,col,al)}
function bar(c,x,y,w,h,v,col){box(c,x,y,w,h,'#1c2635',h/2);if(v>0)box(c,x,y,Math.max(h,w*v),h,col,h/2)}

var SA=[0,45],SB=[22.5,67.5];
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

/* ---- 15차시 모형: 허점이 열려 있을 때 답안지 모형이 낼 수 있는 최고 성공률 ---- */
/* 검출 비율(η)별 최고값은 답안지(맞음 +1, 맞음 −1, 놓침) 81가지를 섞는 선형계획으로 미리 계산한 값이다(놓친 쌍은 세지 않음). */
var W6=[[.5,1],[.75,1],[.775,.9545],[.8,.9167],[.825,.8846],[.85,.8571],[.875,.8333],[.9,.8125],[.925,.7941],[.95,.7778],[.975,.7632],[1,.75]],QM=.854;
function clsMax(eta){for(var i=1;i<W6.length;i++)if(eta<=W6[i][0]){var a=W6[i-1],b=W6[i];return a[1]+(b[1]-a[1])*(eta-a[0])/(b[0]-a[0])}return .75}
function pc(v){return Math.round(v*100)+'%'}

/* n · 컴퓨터가 만든 85%와 자연이 내놓는 값 */
var NL=[['① 양자역학 식을 넣어요','② 확률대로 결과를 뽑아요','③ 14차시의 약 85%가 나와요'],['① 광자 쌍을 만드는 장치','② 판과 검출기로 재요','③ 나온 값을 그대로 적어요']];
lab('sc-qn',{init:function(){return {on:[0,0],T:[9,9]}},
  act:function(a,S){var i=a==='c1'?0:1;S.on[i]=1;S.T[i]=0},
  grab:function(){return false},drag:function(){},
  draw:function(c,S,t,dt){S.T[0]+=dt;S.T[1]+=dt;var n=S.on[0]+S.on[1];
    if(n===2)guide(c,'③ 계산한 값은 「예측」, 잰 값은 「관측」이에요','14차시의 85%는 우리가 넣은 식이 정한 값이었어요','예측이 맞는지는 자연에게 직접 물어야 알 수 있어요');
    else if(n===1)guide(c,'② 나머지도 열어 봐요','계산과 실험은 값을 정하는 주체가 달라요','다른 버튼도 눌러 봐요');
    else guide(c,'① 14차시의 85%는 컴퓨터가 계산해 뽑은 값이었어요','실제 광자 쌍을 쟀을 때도 같을까요?','두 버튼을 눌러 비교해 봐요');
    for(var p=0;p<2;p++){var x=20+p*550,k=p?'실제 실험':'컴퓨터 모의실험',col=p?'#64D2FF':'#FFD60A';
      box(c,x,184,530,372,'#0e141d',16);ring0(c,x,184,530,372,S.on[p]?col:'#2c3648');tx(c,k,x+265,230,34,col);
      for(var i=0;i<3;i++){var y=256+i*76,vis=S.on[p]&&S.T[p]>i*.5;
        if(vis){box(c,x+16,y,498,66,'#18233a',12);fitTx(c,(p&&i===2?'③ 나온 값 → ? (재 봐야 알아요)':NL[p][i]),x+36,y+43,460,29,'#f5f5f7','left')}
        else{c.setLineDash([10,8]);ring0(c,x+16,y,498,66,'#2c3648');c.setLineDash([])}}
      if(S.on[p])fitTx(c,p?'값을 정하는 것: 자연':'값을 정하는 것: 우리가 넣은 식',x+265,532,480,26,col);
      else tx(c,'「'+(p?'실험이 하는 일':'컴퓨터가 한 일')+'」 버튼을 눌러요',x+265,532,24,'#636366')}
    if(n===2){box(c,20,574,1080,128,'#18233a',16);tx(c,'계산한 값(예측)  ≠  잰 값(관측)',560,626,34,'#FFD60A');tx(c,'정말 그런지는 실험으로만 알 수 있어요',560,676,30,'#f5f5f7')}
    note(c,'모의실험과 실제 실험의 차이 · 설명 장면')},
  done:function(S){return S.on[0]&&S.on[1]}});

/* o · 실험의 역사 (눌러서 시간 순서대로 열기) */
var TL=[['1964년','벨','한계를 부등식으로 정리했어요','아직 실제 실험은 없었어요'],
 ['1970년대','클라우저 · 프리드먼','처음으로 실제 광자 쌍으로 쟀어요','한계를 넘는 결과가 나왔지만, 설정을 오래 같게 둬서 허점이 남았어요'],
 ['1980년대','아스페','판 각도를 아주 빠르게 바꿔 쟀어요','허점 하나를 크게 줄였어요 (바꾸는 방식은 무작위가 아니었어요)'],
 ['2015년','델프트 · NIST · 빈','큰 허점을 한꺼번에 막은 실험이 나왔어요','허점을 막고도 한계를 넘는 결과가 나왔어요'],
 ['2022년','아스페 · 클라우저 · 차일링거','노벨 물리학상','얽힌 광자 실험으로 벨 부등식이 깨짐을 보인 공로예요']];
lab('sc-qo',{init:function(){return {n:0}},
  grab:function(S){if(S.n<5)S.n++;return false},drag:function(){},
  draw:function(c,S,t){
    if(S.n>=5)guide(c,'③ 허점이 하나씩 줄어들었어요','2015년에는 큰 허점을 한꺼번에 막은 실험이 나왔어요','실제 실험에서도 한계는 깨졌어요 (실험 사실)');
    else if(S.n)guide(c,'② 다음 장면을 눌러요 ('+S.n+'/5)','벨이 정리한 한계를 사람들은 어떻게 쟀을까요?','실험 사실만 모았어요');
    else guide(c,'① 한계는 1964년에 나왔어요. 실험은 언제 했을까?','화면을 눌러 시간 순서대로 열어요','14차시에서 본 75% 한계를 실제로 쟀을까요?');
    TL.forEach(function(r,i){var y=176+i*106,on=i<S.n;box(c,20,y,1080,96,on?'#111a26':'#0e141d',16);
      if(on){box(c,30,y+10,190,76,'#18233a',12);tx(c,r[0],125,y+58,30,'#FFD60A');tx(c,r[1],240,y+32,28,'#f5f5f7','left');fitTx(c,r[2],240,y+60,830,26,'#d2d9e4','left');fitTx(c,r[3],240,y+86,830,22,'#8e8e93','left')}
      else{ring0(c,20,y,1080,96,i===S.n?(Math.floor(t*2)%2?'#FFD60A':'#48484a'):'#2c2c2e');tx(c,i===S.n?'화면을 눌러 다음을 열어요':'?',560,y+58,30,i===S.n?'#FFD60A':'#48484a')}});
    note(c,'연도와 연구자는 실험 사실이에요 · 세부 내용은 단순하게 줄였어요')},
  done:function(S){return S.n>=5}});

/* b · 허점 ① 설정을 늦게 바꾸면 */
lab('sc-qb',{init:function(){return {f:.5,log:[],n:0}},
  act:function(a,S){var T=Math.round((.1+2.9*S.f)*10)/10,cl=T<1;S.log.push({T:T,cl:cl});if(S.log.length>4)S.log.shift();S.n++;if(cl)S.sc=1;else S.so=1},
  grab:function(S,x,y){return y>455&&y<545},drag:function(S,x){S.f=frac(x,120,1000)},
  draw:function(c,S){var T=Math.round((.1+2.9*S.f)*10)/10,n=S.n;
    if(n>=3&&S.sc&&S.so)guide(c,'③ 설정을 빛보다 빨리 정해야 믿을 수 있어요','늦게 정하면 답안지가 상대 설정을 알 수 있다고 가정할 수 있어요','그러면 결과가 한계를 넘어도 증거가 못 돼요');
    else if(n)guide(c,'시간 '+S.log[S.log.length-1].T+'단위 → 답안지 최고 '+(S.log[S.log.length-1].cl?'75%':'100%'),'빠른 설정과 느린 설정을 모두 해 봐요 ('+n+'/3)','손잡이를 끌고 「이 속도로 재 보기」를 눌러요');
    else guide(c,'① 설정을 정하고 재는 데 걸리는 시간을 정해요','두 측정소 사이를 빛이 가는 데 1단위 시간이 걸린다고 해요','아래 손잡이를 끌고 「이 속도로 재 보기」를 눌러요');
    plate(c,140,250,44,0);plate(c,980,250,44,45);tx(c,'A 측정소',140,194,26,'#64D2FF');tx(c,'B 측정소',980,194,26,'#64D2FF');
    c.setLineDash([10,12]);ln(c,210,250,910,250,'#48484a',3);c.setLineDash([]);dot(c,560,250,14,'#FFD60A');tx(c,'광자 쌍 발생기',560,300,24,'#d2d9e4');
    tx(c,'빛이 A에서 B까지',30,362,26,'#d2d9e4','left');box(c,330,342,220,28,'#FFD60A',8);tx(c,'1단위',570,364,26,'#FFD60A','left');
    tx(c,'B가 설정 정하고 재기',30,412,26,'#d2d9e4','left');box(c,330,392,Math.max(22,T*220),28,T<1?'#30D158':'#ff9f0a',8);tx(c,T+'단위',Math.max(330+T*220+16,574),414,26,T<1?'#30D158':'#ff9f0a','left');
    c.setLineDash([6,8]);ln(c,550,332,550,432,'#FFD60A',3);c.setLineDash([]);
    slider(c,120,1000,500,S.f,'재는 시간을 끌어 바꿔요 (0.1~3단위)');
    rows(c,S.log.map(function(l){return l.T+'단위 · '+(l.cl?'빛이 닿기 전에 끝남 → 답안지 최고 75%':'빛이 닿은 뒤 → 답안지 최고 100%')}),552);
    note(c,'답안지 모형 · 얽힌 광자가 신호를 보낸다는 뜻이 아니에요')},
  done:function(S){return S.n>=3&&S.sc&&S.so}});

/* c · 허점 ② 광자를 놓치면 */
lab('sc-qc',{init:function(){return {f:.5,log:[],n:0}},
  act:function(a,S){var e=Math.round((.5+.5*S.f)*100)/100,cls=clsMax(e),ahead=cls<QM-.004;S.log.push({e:e,cls:cls,ahead:ahead});if(S.log.length>4)S.log.shift();S.n++;if(ahead)S.sa=1;else S.sb=1},
  grab:function(S,x,y){return y>385&&y<475},drag:function(S,x){S.f=frac(x,120,1000)},
  draw:function(c,S){var e=Math.round((.5+.5*S.f)*100)/100,L=S.log[S.log.length-1];
    if(S.n>=3&&S.sa&&S.sb)guide(c,'③ 많이 놓치면 답안지도 얽힘만큼 맞힐 수 있어요','잡힌 쌍만 세면, 놓치는 쪽을 고르는 답안지가 유리해져요','그래서 검출 비율이 충분히 높아야 해요');
    else if(L)guide(c,'검출 '+pc(L.e)+' → 답안지 최고 '+pc(L.cls)+' · 얽힘 약 85%',L.ahead?'얽힘이 앞서요: 한계를 넘는 증거가 돼요':'답안지가 따라올 수 있어요: 증거가 못 돼요','높은 비율과 낮은 비율을 모두 해 봐요 ('+S.n+'/3)');
    else guide(c,'① 검출기가 광자를 얼마나 잡는지 정해요','잡지 못한 광자는 결과에 세지 않아요','손잡이를 끌고 「이 비율로 재 보기」를 눌러요');
    var k=Math.round(e*20);tx(c,'날아온 광자 20개 중 잡힌 것 '+k+'개 (검출 '+pc(e)+')',560,208,28,'#d2d9e4');
    for(var i=0;i<20;i++){var x=60+i*52,on=i<k;dot(c,x,264,17,on?'#FFD60A':'#2c2c2e');if(!on)ring(c,x,264,17,'#636366',2)}
    tx(c,'노란 점 = 잡힌 광자, 회색 = 놓친 광자',560,318,24,'#8e8e93');
    slider(c,120,1000,430,S.f,'검출 비율을 끌어 바꿔요 (50~100%)');
    rows(c,S.log.map(function(l){return '검출 '+pc(l.e)+' · 답안지 최고 '+pc(l.cls)+' · 얽힘 85% → '+(l.ahead?'얽힘이 앞서요':'답안지가 따라와요')}),480);
    note(c,'단순한 모형을 미리 계산한 값 · 실제 장치마다 계산 방식이 조금 달라요')},
  done:function(S){return S.n>=3&&S.sa&&S.sb}});

/* d · 두 허점을 모두 막고 재 보기 */
lab('sc-qd',{init:function(){return {fast:0,eff:0,log:[],n:0}},
  act:function(a,S){var e=S.eff?.95:.7,r;
    if(S.fast&&S.eff){var w=0,d=0,combos=[[0,22.5,1],[0,67.5,0],[45,22.5,1],[45,67.5,1]];combos.forEach(function(q){for(var k=0;k<3000;k++){if(Math.random()>e||Math.random()>e)continue;var o=qmPair(q[0],q[1]);d++;if((o[0]===o[1])===!!q[2])w++}});
      r={cl:true,qm:w/d,cls:.75,fast:1,eff:1}}
    else r={cl:false,cls:S.fast?clsMax(e):1,fast:S.fast,eff:S.eff};
    S.log.push(r);if(S.log.length>4)S.log.shift();S.n++;if(r.cl)S.sc=1},
  grab:function(S,x,y){if(y>=186&&y<=290){if(x<560)S.fast^=1;else S.eff^=1}return false},drag:function(){},
  draw:function(c,S){var L=S.log[S.log.length-1];
    if(S.sc&&S.n>=3)guide(c,'③ 두 허점을 모두 막으면 결론을 낼 수 있어요','얽힌 쌍이 답안지의 한계 75%를 넘었어요','허점이 열린 채로는 같은 결과가 증거가 못 돼요');
    else if(L)guide(c,L.cl?'허점 없음 · 얽힘 '+pc(L.qm)+' > 답안지 한계 75%':'허점이 열려 있어요: 답안지가 최고 '+pc(L.cls)+'까지 가능','다른 조합으로도 해 봐요 ('+S.n+'/3)','두 스위치를 모두 켠 실험도 꼭 해 봐요');
    else guide(c,'① 두 스위치를 켜고 끄며 실험해요','각 스위치가 허점 하나를 막아요','스위치를 누르고 「이 조건으로 재 보기」를 눌러요');
    [['설정을 빛이 닿기 전에 바꿔요',S.fast,'꺼짐: 설정이 늦어요',20],['광자를 거의 다 잡아요 (95%)',S.eff,'꺼짐: 70%만 잡아요',570]].forEach(function(s){var x=s[3];box(c,x,186,530,104,s[1]?'#1d4a2a':'#1c2635',18);ring0(c,x,186,530,104,s[1]?'#30D158':'#2997ff');
      fitTx(c,s[0],x+265,228,490,31);tx(c,s[1]?'켜짐 ✓':s[2],x+265,268,28,s[1]?'#30D158':'#ff9f0a')});
    tx(c,'↑ 스위치를 눌러 켜고 꺼요',560,326,25,'#8e8e93');
    rows(c,S.log.map(function(l){return (l.fast?'빠른 설정':'느린 설정')+' + '+(l.eff?'검출 95%':'검출 70%')+' → '+(l.cl?'얽힘 '+pc(l.qm)+' > 한계 75%':'답안지 최고 '+pc(l.cls)+', 결론 못 내요')}),346);
    if(L){tx(c,'답안지 최고',30,590,26,'#d2d9e4','left');bar(c,230,572,780,30,L.cls,L.cl?'#8e8e93':'#ff9f0a');tx(c,pc(L.cls),1090,596,28,'#f5f5f7','right');
      tx(c,'얽힌 쌍',30,650,26,'#d2d9e4','left');bar(c,230,632,780,30,L.cl?L.qm:QM,L.cl?'#30D158':'#636366');tx(c,L.cl?pc(L.qm):'—',1090,656,28,'#f5f5f7','right');
      var lx=230+780*.75;c.setLineDash([8,8]);ln(c,lx,560,lx,672,'#FFD60A',3);c.setLineDash([]);tx(c,'75%',lx,552,22,'#FFD60A')}
    note(c,'양자역학 예측대로 만든 모의실험 · 답안지는 모형 계산')},
  done:function(S){return S.sc&&S.n>=3}});

/* s · 확인된 것 · 열린 것 · 틀린 말 (카드를 알맞은 칸으로 끌기) */
var CD=[{t:'허점을 막은 실험에서도|벨 부등식이 깨졌어요',c:0,h:'실험으로 이미 확인된 것이에요.'},
 {t:'빛보다 빠른 신호가|전달됨이 확인됐어요',c:2,h:'13차시에서 B 쪽 통계는 그대로였어요. 신호는 확인된 적이 없어요.'},
 {t:'세 가정 중 어느 것이|틀렸는지',c:1,h:'아직 해석이 갈리는 열린 문제예요.'},
 {t:'모든 숨은 변수 이론이|틀렸다고 증명됐어요',c:2,h:'실험이 시험한 것은 세 가정을 함께 쓴 모형이에요.'},
 {t:'깨진 것은 세 가정을|함께 쓴 모형의 한계예요',c:0,h:'수학과 실험으로 확인된 것이에요.'},
 {t:'이제 양자역학의 모든|문제가 해결됐어요',c:2,h:'어느 가정이 틀렸는지도 아직 열려 있어요.'},
 {t:'얽힌 두 광자의 관계를|어떻게 풀이할지',c:1,h:'해석마다 다르게 풀이하는 열린 문제예요.'},
 {t:'얽힘으로 사람이나 물건을|순간이동시킬 수 있어요',c:2,h:'얽힘만으로 신호나 물건을 보낼 수는 없어요.'}];
var CCOL=[['확인된 것','#30D158'],['열린 것','#FFD60A'],['틀린 말','#ff6b60']];
lab('sc-qs',{init:function(){return {k:0,g:null,msg:'',put:[[],[],[]]}},
  grab:function(S,x,y){if(S.k>=CD.length)return false;if(y>=626&&y<=716&&x>=240&&x<=880){S.g={x:x,y:y};return true}return false},
  drag:function(S,x,y){if(S.g){S.g.x=x;S.g.y=y}},
  drop:function(S){var g=S.g;S.g=null;if(!g)return;var i=Math.floor((g.x-20)/365);if(g.y>=610||i<0||i>2)return;var cd=CD[S.k];
    if(i===cd.c){S.put[i].push(S.k);S.k++;S.msg=''}else S.msg='힌트: '+cd.h},
  draw:function(c,S){var done=S.k>=CD.length;
    if(done)guide(c,'완성! 확인된 것 · 열린 것 · 틀린 말이 나뉘었어요','확인된 것: 허점을 막은 실험에서도 한계가 깨졌다','열린 것: 어느 가정이 틀렸는지 (해석이 갈려요)');
    else guide(c,'카드를 알맞은 칸으로 끌어요 ('+S.k+'/'+CD.length+')',S.msg||'실험으로 확인된 것, 아직 열린 것, 틀린 말로 나눠요','신호나 순간이동은 확인된 적이 없어요');
    for(var i=0;i<3;i++){var x=20+i*365,hot=S.g&&S.g.y<610&&Math.floor((S.g.x-20)/365)===i;box(c,x,184,350,430,hot?'#18233a':'#0e141d',16);ring0(c,x,184,350,430,hot?CCOL[i][1]:'#2c3648');
      tx(c,CCOL[i][0],x+175,226,32,CCOL[i][1]);
      S.put[i].forEach(function(ci,r){var y=246+r*90;box(c,x+10,y,330,84,'#111a26',12);lines(c,CD[ci].t,x+175,y,84,300)})}
    if(!done){var d=S.g,cx=d?d.x:560,cy=d?d.y:670;box(c,cx-320,cy-42,640,84,'#1c2635',16);ring0(c,cx-320,cy-42,640,84,'#2997ff');tx(c,'☰',cx-286,cy+10,30,'#64D2FF');lines(c,CD[S.k].t,cx+20,cy-42,84,540);
      if(!d)tx(c,'↑ 알맞은 칸으로 끌어 올려요',560,610,24,'#2997ff')}
    else tx(c,'신호·순간이동·모든 문제 해결 — 확인된 적 없는 말이에요',560,670,28,'#d2d9e4');
    note(c,'실험으로 확인된 것과 열린 문제를 나눠요')},
  done:function(S){return S.k>=CD.length}});

/* g · 허점 찾기 (사건 추리: 적게 열수록 높은 점수) */
var GB6=0;
function newR6(S){var cb=[[1,1],[1,0],[0,1],[0,0]];S.exp=cb[Math.floor(Math.random()*4)];S.cards=[0,0,0];S.ans=null;S.msg=''}
lab('sc-qg',{init:function(){var S={round:1,score:0,over:false};newR6(S);return S},
  grab:function(S,x,y){if(S.over)return false;
    if(S.ans){if(S.round>=3){S.over=true;GB6=Math.max(GB6,S.score)}else{S.round++;newR6(S)}return false}
    var i=Math.floor((x-20)/365);if(y>=186&&y<=376&&i>=0&&i<3&&(x-20)-i*365<350){S.cards[i]=1;S.msg='';return false}
    if(y>=410&&y<=500){var a=x<560?1:0,op=S.cards[0]+S.cards[1]+S.cards[2];
      if(!op){S.msg='먼저 카드를 열어 단서를 봐요';return false}
      if(a===1&&!(S.cards[0]&&S.cards[1])){S.msg='결론을 낸다고 하려면 두 허점을 모두 확인해야 해요';return false}
      if(a===0&&!((S.cards[0]&&!S.exp[0])||(S.cards[1]&&!S.exp[1]))){S.msg='허점이 있다고 하려면 허점이 보이는 단서를 찾아야 해요';return false}
      var truth=S.exp[0]&&S.exp[1]?1:0,ok=a===truth,pts=ok?Math.max(1,4-op):0;S.score+=pts;S.ans={ok:ok,pts:pts}}
    return false},drag:function(){},
  draw:function(c,S){var E=S.exp,op=S.cards[0]+S.cards[1]+S.cards[2];
    if(S.over)guide(c,'끝! 세 판 합계 '+S.score+'점','우리 화면 최고 기록: '+GB6+'점','「처음으로」를 누르면 다시 도전');
    else if(S.ans)guide(c,S.ans.ok?'정답! +'+S.ans.pts+'점':'아니에요 (0점)',E[0]&&E[1]?'두 허점이 모두 막힌 실험이었어요':'허점이 열려 있는 실험이었어요','화면을 눌러 '+(S.round>=3?'결과 보기':'다음 판'));
    else guide(c,S.round+'/3판 · 이 실험으로 결론을 낼 수 있을까?',S.msg||'카드를 열어 단서를 모아요 (적게 열수록 높은 점수)','카드 '+op+'장 열었어요');
    var T=[['설정 바꾸는 속도',E[0]?'빛이 닿기 전에 바꿨어요':'빛이 닿은 뒤에 바꿨어요',E[0]],['검출 비율',E[1]?'95%':'70%',E[1]],['결과 평균','한계 75%를 넘는 결과',1]];
    T.forEach(function(t,i){var x=20+i*365,o=S.cards[i];box(c,x,186,350,190,o?'#111a26':'#18233a',18);ring0(c,x,186,350,190,o?(t[2]?'#30D158':'#ff9f0a'):'#2997ff');
      tx(c,t[0],x+175,232,28,'#d2d9e4');if(o)fitTx(c,t[1],x+175,308,320,i===1?52:30,t[2]?'#30D158':'#ff9f0a');else tx(c,'눌러서 열기',x+175,314,30,'#2997ff')});
    [['결론을 낼 수 있어요',20,'#1d4a2a'],['아직 허점이 있어요',570,'#4a3210']].forEach(function(b){box(c,b[1],410,530,90,S.ans?'#111a26':b[2],18);ring0(c,b[1],410,530,90,'#8e8e93');tx(c,b[0],b[1]+265,468,36,S.ans?'#636366':'#f5f5f7')});
    if(S.ans){box(c,20,520,1080,150,'#18233a',16);var m=!E[0]?'설정이 늦으면 답안지가 상대 설정을 알 수 있다고 가정할 수 있어요':!E[1]?'검출 비율이 낮으면 답안지가 놓칠 쪽을 골라 흉내 낼 수 있어요':'두 허점이 모두 막혀서 한계를 넘은 결과가 증거가 돼요';
      fitTx(c,m,560,584,1040,30);fitTx(c,'결과 평균만으로는 알 수 없어요. 허점이 열려도 답안지가 높은 평균을 낼 수 있어요',560,634,1040,26,'#d2d9e4')}
    else tx(c,'단서를 연 뒤 아래 두 칸 중 하나를 눌러요',560,560,28,'#636366')},
  done:function(S){return S.over}});

/* e · 내 말로 */
eqLab('sc-qe',[{y:190,head:'허점을 막으려면',o:['설정을 빨리 바꾸고 검출기가 거의 다 잡아야 해요','결과를 많이 모으기만 하면 돼요','신호가 없는지만 확인하면 돼요'],a:0,h:'두 허점 시뮬레이션에서 무엇을 바꿨나요?'},
  {y:330,head:'그런 실험에서도',o:['벨 부등식이 깨졌어요','부등식이 지켜졌어요','빛보다 빠른 신호가 확인됐어요'],a:0,h:'2015년 실험 결과를 떠올려 봐요'}],
  {oy:478,st:90,oh:78,sx:300,sw:790,ox:110,
   guide:function(c,S,done){if(done)guide(c,'완성! 이제 짝에게 소리 내어 설명해 봐요','「허점을 막은 실험이 왜 중요한지」를 넣어 말해요');else guide(c,'알맞은 카드를 빈칸으로 끌어 올려요',S.msg||'두 빈칸을 차례로 채워 설명을 만들어요')}});

/* 확인 문제 그림 */
function qmark(c,x,y,r){dot(c,x,y,r,'#1c2635');ring(c,x,y,r,'#8e8e93',4);tx(c,'?',x,y+r*.36,r,'#FFD60A')}
function qpic(id,f){var sc=document.getElementById(id);if(!sc)return;var cv=sc.querySelector('canvas.qpic'),c=hi(cv,640,560);
  function d(){c.clearRect(0,0,640,560);box(c,0,0,640,560,'#0b1119',16);f(c);tx(c,'모의 장치 그림',320,540,22,'#8e8e93')}d();reg(id,{enter:d})}
function dash(c,x1,y1,x2,y2){c.save();c.setLineDash([10,10]);ln(c,x1,y1,x2,y2,'#636366',3);c.restore()}
qpic('sc-qq1',function(c){box(c,40,170,250,140,'#18233a',16);tx(c,'컴퓨터',165,232,30,'#64D2FF');tx(c,'모의 값',165,274,30,'#64D2FF');box(c,350,170,250,140,'#10261a',16);tx(c,'실제',475,232,30,'#30D158');tx(c,'실험',475,274,30,'#30D158');qmark(c,320,410,40);tx(c,'자연이 내는 값은?',320,495,28,'#FFD60A')});
qpic('sc-qq2',function(c){tx(c,'놓친 광자가 많아요',320,120,28,'#d2d9e4');for(var j=0;j<4;j++)for(var i=0;i<5;i++){var x=120+i*100,y=190+j*70;if((i+j*2)%3==0){ring(c,x,y,16,'#3a4252',3)}else{dot(c,x,y,16,'#FFD60A')}}qmark(c,240,480,32);tx(c,'잡힌 쌍만 세면?',296,490,28,'#FFD60A','left')});
qpic('sc-qq3',function(c){box(c,50,170,240,120,'#10261a',16);tx(c,'빠른 설정',170,226,30,'#30D158');tx(c,'막음',170,266,26,'#30D158');box(c,350,170,240,120,'#10261a',16);tx(c,'높은 검출',470,226,30,'#30D158');tx(c,'막음',470,266,26,'#30D158');tx(c,'그래도 한계가 깨졌어요',320,390,30,'#FFD60A');qmark(c,320,470,34)});

/* 표지: 두 측정소가 판 각도를 아주 빠르게 바꾸는 동안 광자 쌍이 날아간다 */
function angMix(t,per,v){var u=t/per,k=Math.floor(u),f=Math.max(0,Math.min(1,(u-k-.78)/.22));f=f*f*(3-2*f);var a=v[k%2],b=v[(k+1)%2];return a+(b-a)*f}
function cover(c,t){var g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#08111e');g.addColorStop(1,'#04070c');c.fillStyle=g;c.fillRect(0,0,1920,1080);
  var sx=1470,sy=470;plate(c,1180,sy,76,angMix(t,.9,[0,45]));plate(c,1760,sy,76,angMix(t,1.1,[22.5,67.5]));
  dot(c,sx,sy,24,'#FFD60A');ring(c,sx,sy,24+Math.sin(t*3)*3,'rgba(255,214,10,.5)',3);
  for(var k=0;k<4;k++){var u=((t*.5+k/4)%1),eu=u*u*(3-2*u),xa=sx+(1180+76-sx)*eu,xb=sx+(1760-76-sx)*eu,a=u>.92?1-(u-.92)/.08:1;
    c.globalAlpha=a;for(var i=1;i<5;i++){dot(c,xa+i*16,sy,9-i*1.5,'rgba(255,214,10,.28)');dot(c,xb-i*16,sy,9-i*1.5,'rgba(255,214,10,.28)')}
    dot(c,xa,sy,13,'#FFD60A');dot(c,xb,sy,13,'#FFD60A');c.globalAlpha=1}
  tx(c,'A',1180,sy-118,40,'#64D2FF');tx(c,'B',1760,sy-118,40,'#64D2FF');tx(c,'판 각도를 아주 빠르게 바꿔요',1470,sy+190,32,'#d2d9e4')}
var END=[
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var f=Math.min(1,(t%6)/2),g=Math.min(1,Math.max(0,(t%6-1)/2));
   tx(c,'설정 속도',30,60,24,'#d2d9e4','left');bar(c,30,72,420,28,f,'#2997ff');tx(c,'검출 비율',30,140,24,'#d2d9e4','left');bar(c,30,152,420,28,g,'#2997ff');
   tx(c,f>=1&&g>=1?'두 허점 막고도 한계가 깨졌어요 ✓':'',236,250,26,'#30D158')},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var k=Math.floor(t/1.5)%3;tx(c,'어느 가정이 틀렸을까?',236,56,28,'#f5f5f7');
   ['국소성','미리 정해짐','자유 선택'].forEach(function(s,i){var x=76+i*160;box(c,x-66,90,132,64,k===i?'#4a3a10':'#111a26',12);tx(c,s,x,132,24,k===i?'#FFD60A':'#d2d9e4')});
   tx(c,'해석마다 달라요 (열린 문제)',236,230,26,'#8e8e93')},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var f=Math.min(1,(t%6)/3);tx(c,'더 엄격하게 확인하기',236,52,28,'#f5f5f7');
   bar(c,30,70,412,26,f,'#64D2FF');tx(c,'자유 선택 확인',30,126,22,'#8e8e93','left');
   tx(c,'서로 다른 설명들',236,184,28,'#f5f5f7');for(var i=0;i<3;i++){var x=100+i*136;ln(c,236,208,x,246,'#636366',3);dot(c,x,258,14,f>.6?'#FFD60A':'#48484a')}}];
(function(){
  function anim(id,fn){var rf=0,t0=0;function lp(ts){if(!t0)t0=ts;fn((ts-t0)/1000);rf=requestAnimationFrame(lp)}
    reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
  var cc=hi(document.getElementById('coverCv'),1920,1080);anim('sc-cover',function(t){cover(cc,t)});
  var cs=$$('#sc-end canvas.endc').map(function(e){return hi(e,472,300)});
  anim('sc-end',function(t){cs.forEach(function(c,i){END[i](c,472,300,t)})});
})();
