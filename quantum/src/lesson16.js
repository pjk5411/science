/* 양자역학 16차시 · 양자 암호: 몰래 재면 들킬까? · jaeverse 과학 박재국
   모든 결과는 컴퓨터가 확률대로 뽑은 모의실험이다. 도청자는 「재고 다시 보내기」 모형이다. 실제 암호 장치는 훨씬 복잡하다. */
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

function pc(v){return Math.round(v*100)+'%'}

/* ---- 16차시 모형 ---- */
function phAng(b,bit){return (b?45:0)+(bit?90:0)}
function meas(ang,b){return Math.random()<pass(ang,b?45:0)?0:1}
function bn(b){return b?'×':'＋'}
function sqx(c,x,y,s,col){box(c,x,y,s,s,col,4);ln(c,x+5,y+5,x+s-5,y+s-5,'#fff',3);ln(c,x+s-5,y+5,x+5,y+s-5,'#fff',3)}

/* a · 광자로 비트 보내기 */
lab('sc-qa',{init:function(){return {ab:0,bb:0,run:null,log:[],same:0,diff:0}},
  act:function(a,S){if(S.run&&S.run.k<S.run.n)return;var it=[];
    for(var i=0;i<8;i++){var bit=Math.random()<.5?0:1,ang=phAng(S.ab,bit);it.push({bit:bit,ang:ang,res:meas(ang,S.bb)})}
    S.run={n:8,k:0,it:it,ab:S.ab,bb:S.bb,logged:false}},
  grab:function(S,x,y){if(y>=186&&y<=290&&!(S.run&&S.run.k<S.run.n)){if(x<550)S.ab^=1;else if(x>=570)S.bb^=1;S.run=null}return false},drag:function(){},
  draw:function(c,S,t,dt){var R=S.run;
    if(R&&R.k<R.n)R.k=Math.min(R.n,R.k+dt*3);
    if(R&&R.k>=R.n&&!R.logged){R.logged=true;var m=0;R.it.forEach(function(p){if(p.bit===p.res)m++});R.m=m;S.log.push({ab:R.ab,bb:R.bb,m:m,n:R.n});if(R.ab===R.bb)S.same++;else S.diff++}
    if(S.same&&S.diff)guide(c,'완성! 같은 기준이면 결과가 같고, 다른 기준이면 반반이에요','다른 기준에서는 B가 A의 비트를 알 수 없어요','도청자는 B의 기준을 모른다는 점이 다음 장면의 열쇠예요');
    else if(R)guide(c,R.k>=R.n?'같은 결과 '+R.m+' / '+R.n+' · '+(R.ab===R.bb?'기준이 같았어요':'기준이 달랐어요'):'광자가 날아가요…','같은 기준과 다른 기준을 모두 해 봐요 ('+((S.same?1:0)+(S.diff?1:0))+'/2)','기준을 바꾸려면 위의 상자를 눌러요');
    else guide(c,'① A와 B의 기준을 눌러 정해요','그다음 「광자 8개 보내기」를 눌러요','기준 ＋: 세로·가로 · 기준 ×: 비스듬한 두 방향');
    [['A',S.ab,20],['B',S.bb,570]].forEach(function(q){var x=q[2];box(c,x,186,530,104,'#18233a',18);ring0(c,x,186,530,104,'#2997ff');
      fitTx(c,q[0]+'가 쓰는 기준: '+bn(q[1]),x+265,236,490,34,'#FFD60A');tx(c,q[1]?'45°·135° (눌러서 바꿔요)':'0°·90° (눌러서 바꿔요)',x+265,274,26,'#d2d9e4')});
    if(R){tx(c,'A가 보낸 광자 (흔들림 방향)',30,338,26,'#8e8e93','left');tx(c,'B가 받은 결과 (0 또는 1)',30,524,26,'#8e8e93','left');
      R.it.forEach(function(p,i){if(i>=R.k)return;var cx=105+i*130;photon(c,cx,392,p.ang,30);box(c,cx-48,436,96,52,'#111a26',10);tx(c,'비트 '+p.bit,cx,472,28);
        var ok=p.bit===p.res;box(c,cx-48,536,96,60,ok?'#1d4a2a':'#4a1d1d',10);tx(c,p.res+(ok?' ✓':' ✗'),cx,578,34,'#f5f5f7')})}
    else tx(c,'아직 보내지 않았어요',560,430,32,'#636366');
    rows(c,S.log.slice(-2).map(function(l){return 'A '+bn(l.ab)+' · B '+bn(l.bb)+' → '+l.n+'개 중 '+l.m+'개가 같아요 ('+(l.ab===l.bb?'같은 기준':'다른 기준')+')'}),626);
    note(c,'컴퓨터 모의실험 · 비트 0·1을 광자의 방향으로 보내요')},
  done:function(S){return S.same>=1&&S.diff>=1}});

/* b · 도청자가 끼면 */
lab('sc-qb',{init:function(){return {eve:0,run:null,log:[],s0:0,s1:0}},
  act:function(a,S){if(S.run&&S.run.k<S.run.n)return;var it=[];
    for(var i=0;i<16;i++){var bit=Math.random()<.5?0:1,ang=phAng(0,bit),eb=-1,bob;
      if(S.eve){eb=Math.random()<.5?1:0;var er=meas(ang,eb);bob=meas(phAng(eb,er),0)}else bob=bit;
      it.push({bit:bit,eb:eb,bob:bob})}
    S.run={n:16,k:0,it:it,eve:S.eve,logged:false}},
  grab:function(S,x,y){if(y>=186&&y<=290&&x<550&&!(S.run&&S.run.k<S.run.n)){S.eve^=1;S.run=null}return false},drag:function(){},
  draw:function(c,S,t,dt){var R=S.run;
    if(R&&R.k<R.n)R.k=Math.min(R.n,R.k+dt*5);
    if(R&&R.k>=R.n&&!R.logged){R.logged=true;var d=0;R.it.forEach(function(p){if(p.bob!==p.bit)d++});R.d=d;S.log.push({eve:R.eve,d:d,n:R.n});if(R.eve)S.s1++;else S.s0++}
    if(S.s0&&S.s1)guide(c,'완성! 도청자가 끼면 달라진 결과가 섞여요','도청자가 없으면 모두 같았어요','재는 일이 광자의 상태를 바꿔서 흔적이 남아요');
    else if(R)guide(c,R.k>=R.n?'달라진 광자 '+R.d+' / '+R.n+(R.eve?' · 도청자 있음':' · 도청자 없음'):'광자가 날아가요…','도청자 없음·있음을 모두 해 봐요 ('+((S.s0?1:0)+(S.s1?1:0))+'/2)','도청자 상자를 눌러 켜고 꺼요');
    else guide(c,'① 도청자 상자를 눌러 켜거나 꺼요','그다음 「광자 16개 보내기」를 눌러요','A와 B는 같은 기준 ＋ 로 보내고 받아요');
    box(c,20,186,530,104,'#18233a',18);ring0(c,20,186,530,104,'#2997ff');fitTx(c,'도청자: '+(S.eve?'있음':'없음'),285,236,490,36,S.eve?'#ff9f0a':'#30D158');tx(c,'눌러서 바꿔요',285,274,26,'#d2d9e4');
    box(c,570,186,530,104,'#111a26',18);fitTx(c,'A·B는 같은 기준 ＋ 를 써요',835,252,490,30,'#d2d9e4');tx(c,'도청자는 기준을 몰라요',835,282,22,'#8e8e93');
    if(R){tx(c,'A가 보낸 비트',48,326,24,'#8e8e93','left');tx(c,'도청자가 쓴 기준',48,404,24,'#8e8e93','left');tx(c,'B가 받은 비트',48,482,24,'#8e8e93','left');
      R.it.forEach(function(p,i){if(i>=R.k)return;var cx=75+i*64,bad=p.bob!==p.bit;
        box(c,cx-27,336,54,50,'#111a26',8);tx(c,String(p.bit),cx,374,30);
        box(c,cx-27,414,54,50,'#111a26',8);tx(c,p.eb<0?'—':bn(p.eb),cx,452,30,p.eb<0?'#636366':'#ff9f0a');
        box(c,cx-27,492,54,50,bad?'#4a1d1d':'#1d4a2a',8);tx(c,String(p.bob),cx,530,30);if(bad)tx(c,'✗',cx,580,32,'#ff6b60')});
      if(R.k>=R.n)tx(c,'B가 받은 값이 달라진 광자: '+R.d+' / '+R.n,560,614,34,R.d?'#FFD60A':'#30D158')}
    else tx(c,'아직 보내지 않았어요',560,430,32,'#636366');
    rows(c,S.log.slice(-2).map(function(l){return (l.eve?'도청자 있음':'도청자 없음')+' → '+l.n+'개 중 '+l.d+'개가 달라졌어요'}),634);
    note(c,'컴퓨터 모의실험 · 도청자는 기준을 아무거나 골라 재고 다시 보내요')},
  done:function(S){return S.s0>=1&&S.s1>=1}});

/* c · 왜 약 25%? */
lab('sc-qc',{init:function(){return {g:null,b:null}},
  act:function(a,S){var key=a==='good'?'g':'b';if(S[key]&&S[key].k<40)return;var f=[];
    for(var i=0;i<40;i++){var bit=Math.random()<.5?0:1,ang=phAng(0,bit),eb=a==='good'?0:1,er=meas(ang,eb),bob=meas(phAng(eb,er),0);f.push(bob!==bit)}
    S[key]={f:f,k:0,d:f.filter(Boolean).length}},
  grab:function(){return false},drag:function(){},
  draw:function(c,S,t,dt){[S.g,S.b].forEach(function(r){if(r&&r.k<40)r.k=Math.min(40,r.k+dt*20)});
    var gd=S.g&&S.g.k>=40,bd=S.b&&S.b.k>=40;
    if(gd&&bd)guide(c,'완성! 약 ½ × 0 + ½ × ½ = ¼ (약 25%)','도청자가 기준을 맞히면 티가 나지 않아요','틀리면 절반이 달라지고, 그 확률이 ½예요');
    else guide(c,'두 경우를 모두 해 봐요 ('+((gd?1:0)+(bd?1:0))+'/2)','도청자의 기준이 맞는 경우와 틀린 경우를 비교해요','칸 하나가 광자 하나예요 (빨간 칸: 달라진 결과)');
    [[S.g,'도청자가 A와 같은 기준(＋)을 쓸 때',218],[S.b,'도청자가 다른 기준(×)을 쓸 때',364]].forEach(function(q){var r=q[0],y=q[2];
      tx(c,q[1],60,y,28,'#d2d9e4','left');
      for(var i=0;i<40;i++){var x=60+i*25,on=r&&i<r.k;if(!on)box(c,x,y+16,23,23,'#18233a',4);else if(r.f[i])sqx(c,x,y+16,23,'#c0392b');else box(c,x,y+16,23,23,'#1d4a2a',4)}
      if(r&&r.k>=40)tx(c,'달라진 광자 '+r.d+' / 40',1060,y+82,30,r.d?'#FFD60A':'#30D158','right');else if(!r)tx(c,'아직 보내지 않았어요',60,y+78,26,'#636366','left')});
    if(gd&&bd){box(c,20,500,1080,240,'#18233a',18);tx(c,'기준을 맞힐 확률 ½ → 달라질 확률 0',60,556,32,'#d2d9e4','left');tx(c,'기준을 틀릴 확률 ½ → 달라질 확률 ½',60,614,32,'#d2d9e4','left');
      tx(c,'½ × 0 + ½ × ½ = ¼  (약 25%)',560,692,40,'#FFD60A')}
    note(c,'컴퓨터 모의실험 · 40개만 보내면 약 25%에서 조금 벗어날 수 있어요')},
  done:function(S){return S.g&&S.g.k>=40&&S.b&&S.b.k>=40}});

/* d · 얽힌 쌍으로 확인 */
var CMB=[[0,22.5,1],[0,67.5,0],[45,22.5,1],[45,67.5,1]];
function chsh(eve){var w=0,d=0;CMB.forEach(function(q){for(var k=0;k<1500;k++){var A,B;
  if(!eve){var o=qmPair(q[0],q[1]);A=o[0];B=o[1]}
  else{var te=Math.random()<.5?0:45,lam=Math.random()<.5?te:te+90;A=Math.random()<pass(q[0],lam);B=Math.random()<pass(q[1],lam)}
  d++;if((A===B)===!!q[2])w++}});return w/d}
lab('sc-qd',{init:function(){return {r0:null,r1:null,log:[]}},
  act:function(a,S){if(a==='clean'){S.r0=chsh(false);S.log.push({e:0,v:S.r0})}else{S.r1=chsh(true);S.log.push({e:1,v:S.r1})}},
  grab:function(){return false},drag:function(){},
  draw:function(c,S){var both=S.r0!=null&&S.r1!=null;
    if(both)guide(c,'완성! 도청자가 끼면 점수가 75% 아래로 내려가요','도청 없이는 85% 안팎, 도청자가 끼면 68% 안팎','점수가 내려가면 누가 끼었다고 의심할 수 있어요');
    else guide(c,'두 경우를 모두 재 봐요 ('+((S.r0!=null?1:0)+(S.r1!=null?1:0))+'/2)','14차시처럼 얽힌 쌍 6000쌍의 평균 점수를 구해요','점선은 답안지의 한계 75%예요');
    [['도청 없이',S.r0,'#30D158',232],['도청자가 끼면',S.r1,'#ff9f0a',312]].forEach(function(q){tx(c,q[0],30,q[3]+24,26,'#d2d9e4','left');bar(c,230,q[3],780,34,q[1]==null?0:q[1],q[2]);
      tx(c,q[1]==null?'—':pc(q[1]),1090,q[3]+27,30,q[1]==null?'#636366':'#f5f5f7','right')});
    var lx=230+780*.75;c.setLineDash([8,8]);ln(c,lx,214,lx,356,'#FFD60A',3);c.setLineDash([]);tx(c,'75%',lx,204,24,'#FFD60A');
    rows(c,S.log.slice(-3).map(function(l){return (l.e?'도청자가 끼었을 때':'도청 없이')+' → 평균 점수 '+pc(l.v)+(l.v>.75?' (75%를 넘어요)':' (75% 아래)')}),384);
    if(both){box(c,20,560,1080,170,'#18233a',18);tx(c,'도청자가 광자를 재면 얽힘이 끊겨요',560,616,32,'#f5f5f7');tx(c,'끊긴 쌍은 미리 정해진 답안지처럼 행동해서',560,664,30,'#d2d9e4');tx(c,'75%를 넘지 못해요',560,708,30,'#FFD60A')}
    note(c,'컴퓨터 모의실험 · 실제 장치는 잡음과 손실도 따져야 해요')},
  done:function(S){return S.r0!=null&&S.r1!=null}});

/* 확인 문제 그림 */
function qmark(c,x,y,r){dot(c,x,y,r,'#1c2635');ring(c,x,y,r,'#8e8e93',4);tx(c,'?',x,y+r*.36,r,'#FFD60A')}
function qpic(id,f){var sc=document.getElementById(id);if(!sc)return;var cv=sc.querySelector('canvas.qpic'),c=hi(cv,640,560);
  function d(){c.clearRect(0,0,640,560);box(c,0,0,640,560,'#0b1119',16);f(c);tx(c,'모의 장치 그림',320,540,22,'#8e8e93')}d();reg(id,{enter:d})}
function dash(c,x1,y1,x2,y2){c.save();c.setLineDash([10,10]);ln(c,x1,y1,x2,y2,'#636366',3);c.restore()}
qpic('sc-qq1',function(c){box(c,40,190,150,150,'#18233a',16);tx(c,'A',115,280,56,'#64D2FF');box(c,450,190,150,150,'#18233a',16);tx(c,'B',525,280,56,'#64D2FF');
  dash(c,200,265,250,265);dash(c,390,265,440,265);qmark(c,320,265,50);
  tx(c,'보낸 비트 0',115,380,28);tx(c,'받은 비트 1',525,380,28);tx(c,'둘 다 기준 ＋',320,450,30,'#FFD60A')});
qpic('sc-qq2',function(c){box(c,30,200,120,120,'#18233a',16);tx(c,'A',90,282,48,'#64D2FF');box(c,490,200,120,120,'#18233a',16);tx(c,'B',550,282,48,'#64D2FF');
  box(c,240,180,160,160,'#2a1d10',16);tx(c,'도청자',320,246,32,'#ff9f0a');tx(c,'기준 무작위',320,292,24,'#d2d9e4');
  dash(c,160,260,230,260);dash(c,410,260,480,260);tx(c,'다시 보내요',320,380,28,'#d2d9e4');qmark(c,550,400,34);tx(c,'달라진 비율?',550,466,26,'#FFD60A')});
qpic('sc-qq3',function(c){dot(c,320,200,26,'#FFD60A');tx(c,'광자 쌍',320,260,26,'#d2d9e4');plate(c,90,200,60,0);plate(c,550,200,60,22.5);
  dash(c,160,200,290,200);dash(c,350,200,480,200);box(c,250,320,140,70,'#2a1d10',14);tx(c,'도청자',320,366,30,'#ff9f0a');
  qmark(c,320,452,38);tx(c,'점수는?',440,462,28,'#FFD60A','left')});

/* 표지: A가 보낸 광자들이 B로 날아간다 (도청자·답은 그리지 않는다) */
function cover(c,t){var g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#08111e');g.addColorStop(1,'#04070c');c.fillStyle=g;c.fillRect(0,0,1920,1080);
  var y=480,xa=1290,xb=1770;box(c,xa-70,y-70,140,140,'#18233a',18);box(c,xb-70,y-70,140,140,'#18233a',18);tx(c,'A',xa,y+22,70,'#64D2FF');tx(c,'B',xb,y+22,70,'#64D2FF');
  dash2(c,xa+80,y,xb-80,y);var L=[0,45,90,135];
  for(var i=0;i<4;i++){var u=(t*.35+i/4),k=Math.floor(u),f=u-k,x=xa+90+(xb-xa-180)*f,a=f<.1?f/.1:f>.9?(1-f)/.1:1;c.globalAlpha=a;photon(c,x,y,L[(k*3+i)%4],24);c.globalAlpha=1}
  tx(c,'광자에 비밀을 실어요',(xa+xb)/2,y+190,34,'#d2d9e4')}
function dash2(c,x1,y1,x2,y2){c.save();c.setLineDash([12,12]);ln(c,x1,y1,x2,y2,'#48484a',3);c.restore()}
var END=[
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var k=Math.min(16,Math.floor((t%7)*3)),bad=[2,7,8,13];tx(c,'달라진 광자 (빨간 칸)',236,48,26,'#f5f5f7');
   for(var i=0;i<16;i++){var x=24+i*27,on=i<k;if(!on)box(c,x,90,24,24,'#18233a',4);else if(bad.indexOf(i)>=0)sqx(c,x,90,24,'#c0392b');else box(c,x,90,24,24,'#1d4a2a',4)}
   tx(c,k>=16?'약 4분의 1':'',236,200,40,'#FFD60A')},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var f=Math.min(1,(t%6)/2.5);tx(c,'14차시의 점수',236,44,26,'#f5f5f7');
   tx(c,'도청 없음',24,100,22,'#d2d9e4','left');bar(c,150,82,300,24,.854*f,'#30D158');tx(c,'도청자',24,160,22,'#d2d9e4','left');bar(c,150,142,300,24,.68*f,'#ff9f0a');
   var lx=150+300*.75;c.setLineDash([6,6]);ln(c,lx,70,lx,180,'#FFD60A',3);c.setLineDash([]);tx(c,'75%',lx,62,20,'#FFD60A');
   tx(c,f>=1?'75% 아래면 의심해요':'',236,240,28,'#FFD60A')},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);tx(c,'잡음도 오류를 만들어요',236,52,28,'#f5f5f7');var s=Math.sin(t*5)*6;
   dot(c,120,150+s,22,'#8e8e93');tx(c,'잡음',120,214,24,'#d2d9e4');dot(c,350,150-s,22,'#ff9f0a');tx(c,'도청',350,214,24,'#d2d9e4');tx(c,'?',236,162,50,'#FFD60A');tx(c,'둘을 구별하는 일',236,268,26,'#8e8e93')}];
(function(){
  function anim(id,fn){var rf=0,t0=0;function lp(ts){if(!t0)t0=ts;fn((ts-t0)/1000);rf=requestAnimationFrame(lp)}
    reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
  var cc=hi(document.getElementById('coverCv'),1920,1080);anim('sc-cover',function(t){cover(cc,t)});
  var cs=$$('#sc-end canvas.endc').map(function(e){return hi(e,472,300)});
  anim('sc-end',function(t){cs.forEach(function(c,i){END[i](c,472,300,t)})});
})();
