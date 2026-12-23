/* 양자역학 8장 · 재면 어떻게 될까? 그리고 왜 큰 물체는 안 그럴까? · jaeverse 과학 박재국
   모든 결과는 컴퓨터가 확률대로 뽑은 모의실험이다. 시간 비율·알갱이 수는 모양을 보이려는 값이다. */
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
function rows(c,list,y0){list.slice(-4).forEach(function(s,i){var y=y0+i*48;box(c,20,y,1080,42,'#111a26',10);tx(c,s,36,y+30,29,'#f5f5f7','left')})}
function fitTx(c,s,x,y,maxW,px,col,al){while(px>18){c.font='600 '+px+FONT;if(c.measureText(s).width<=maxW)break;px--}tx(c,s,x,y,px,col,al)}
function bar(c,x,y,w,h,v,col){box(c,x,y,w,h,'#1c2635',h/2);if(v>0)box(c,x,y,Math.max(h,w*v),h,col,h/2)}
function pc(v){return Math.round(v*100)+'%'}

function knob(c,cx,cy,d,r){var kx=cx+Math.sin(d*RAD)*r,ky=cy-Math.cos(d*RAD)*r;dot(c,kx,ky,28,'#64D2FF');ring(c,kx,ky,28,'#fff',4);tx(c,'↻',kx,ky+11,32,'#000')}
function rows2(c,list,x0,y0,w){list.slice(-3).forEach(function(s,i){var y=y0+i*48;box(c,x0,y,w,42,'#111a26',10);fitTx(c,s,x0+16,y+30,w-30,28,'#f5f5f7','left')})}
function cells(c,x0,y,ok,k,n,w){for(var i=0;i<n;i++){var x=x0+i*w;if(i>=k)box(c,x,y,w-2,24,'#18233a',4);else box(c,x,y,w-2,24,ok[i]?'#1d4a2a':'#2c2c2e',4)}}

/* a · 판 두 장 사이에 한 장 끼우기 */
var PX=[330,560,790],PY=300,PR=66;
lab('sc-qa',{init:function(){return {mid:null,th:45,run:null,log:[],r0:0,r1:0,g:null,rot:false}},
  act:function(a,S){if(S.run&&S.run.k<S.run.n)return;var th=S.mid==null?null:S.th,res=[],st=[];
    for(var i=0;i<40;i++){var ok,s=0;if(th==null){ok=Math.random()<pass(0,90);s=ok?0:2}
      else{var a1=Math.random()<pass(0,th);if(!a1){ok=false;s=1}else{ok=Math.random()<pass(th,90);s=ok?0:2}}
      res.push(ok);st.push(s)}
    S.run={n:40,k:0,res:res,st:st,th:th,logged:false}},
  grab:function(S,x,y){if(S.run&&S.run.k<S.run.n)return false;
    if(S.mid!=null){var kx=PX[1]+Math.sin(S.th*RAD)*PR,ky=PY-Math.cos(S.th*RAD)*PR;
      if(near(x,y,kx,ky,44)){S.rot=true;return true}
      if(near(x,y,PX[1],PY,PR-8)){S.g={x:x,y:y,from:'mid'};return true}return false}
    if(near(x,y,190,640,70)){S.g={x:x,y:y,from:'tray'};return true}return false},
  drag:function(S,x,y){if(S.rot){S.th=snap(angAt(x,y,PX[1],PY));S.run=null}else if(S.g){S.g.x=x;S.g.y=y}},
  drop:function(S){if(S.rot){S.rot=false;return}var g=S.g;S.g=null;if(!g)return;var inS=near(g.x,g.y,PX[1],PY,100);S.mid=inS?1:null;S.run=null},
  draw:function(c,S,t,dt){var R=S.run;if(R&&R.k<R.n)R.k=Math.min(R.n,R.k+dt*14);
    if(R&&R.k>=R.n&&!R.logged){R.logged=true;var m=R.res.filter(Boolean).length;R.m=m;S.log.push({th:R.th,m:m});if(R.th==null)S.r0++;else S.r1++}
    var fin=R&&R.k>=R.n;
    if(S.r0&&S.r1)guide(c,'완성! 가운데 판을 끼우니 지나가는 광자가 생겼어요','판 없이는 0개였어요','지나간 광자는 가운데 판의 방향으로 바뀌어요');
    else if(!S.r0&&!R)guide(c,'① 먼저 가운데 판 없이 보내 봐요','「광자 40개 보내기」를 눌러요','세로로 선 광자가 가로 판까지 가요');
    else if(!S.r1&&S.mid==null)guide(c,'② 아래 판을 끌어 가운데에 끼워요','가운데 점선 동그라미 안에 놓아요','끼운 판은 끌어서 뺄 수도 있어요');
    else if(!S.r1)guide(c,'③ 노란 손잡이로 방향을 돌려 보내요','「광자 40개 보내기」를 눌러요','방향을 바꿔 여러 번 해 봐도 좋아요');
    else guide(c,'한 번 더 해 봐요','판 방향을 바꾸거나 빼고 다시 보내요','결과는 아래에 쌓여요');
    tx(c,'세로로 선 광자',110,PY+58,24,'#d2d9e4');photon(c,110,PY,0,22);
    plate(c,PX[0],PY,PR,0);tx(c,'세로 판 0°',PX[0],PY-PR-26,28,'#64D2FF');
    plate(c,PX[2],PY,PR,90);tx(c,'가로 판 90°',PX[2],PY-PR-26,28,'#64D2FF');
    box(c,975,PY-40,80,80,fin&&R.m?'#30D158':'#2c2c2e',14);tx(c,'검출기',1015,PY+64,24,'#8e8e93');
    if(S.mid==null&&!(S.g&&S.g.from==='tray')){c.setLineDash([10,10]);ring(c,PX[1],PY,PR+8,'#48484a',4);c.setLineDash([])}
    if(S.mid!=null&&!(S.g&&S.g.from==='mid')){plate(c,PX[1],PY,PR,S.th);knob(c,PX[1],PY,S.th,PR);tx(c,'가운데 판 '+S.th+'°',PX[1],PY-PR-26,28,'#FFD60A')}
    if(S.mid==null&&!(S.g&&S.g.from==='tray')){plate(c,190,640,56,45);tx(c,'끼울 판',190,722,26,'#d2d9e4')}
    if(S.g){plate(c,S.g.x,S.g.y,PR,S.th);tx(c,'가운데로 끌어요',S.g.x,S.g.y-PR-14,24,'#FFD60A')}
    if(R&&R.k<R.n){var f=R.k%1,i=Math.floor(R.k),s=R.st[i],x0=135,x1=s===1?PX[1]-PR:s===2?PX[2]-PR:1000,x=x0+(x1-x0)*f;c.globalAlpha=1-(s&&f>.85?(f-.85)/.15:0);dot(c,x,PY,9,'#FFD60A');c.globalAlpha=1}
    if(R){var k=Math.floor(R.k);tx(c,'광자 하나가 칸 하나예요 (초록: 끝까지 지났어요)',60,436,24,'#8e8e93','left');cells(c,60,448,R.res,k,40,26);
      var cnt=0;for(var q=0;q<k;q++)if(R.res[q])cnt++;tx(c,'끝까지 지난 광자 '+cnt+' / '+k,560,520,36,fin?(cnt?'#FFD60A':'#30D158'):'#d2d9e4')}
    else tx(c,'아직 보내지 않았어요',560,480,30,'#636366');
    rows2(c,S.log.slice(-3).map(function(l){return (l.th==null?'가운데 판 없음':'가운데 판 '+l.th+'°')+' → 40개 중 '+l.m+'개'}),400,568,700);
    note(c,'컴퓨터 모의실험 · 판은 방향을 재는 장치예요')},
  done:function(S){return S.r0>=1&&S.r1>=1}});

/* b · 같은 90°를 판 여러 장으로 */
var NS=[1,2,3,6];
lab('sc-qb',{init:function(){return {res:{},last:0,T:9}},
  act:function(a,S){var n=+a.slice(1),m=0;for(var i=0;i<100;i++){var ok=true;for(var j=1;j<=n&&ok;j++)ok=Math.random()<pass(90*(j-1)/n,90*j/n);if(ok)m++}
    S.res[n]=m;S.last=n;S.T=0},
  grab:function(){return false},drag:function(){},
  draw:function(c,S,t,dt){S.T+=dt;var f=Math.min(1,S.T/1.1),have=NS.filter(function(n){return S.res[n]!=null}).length;
    if(have===4)guide(c,'완성! 판을 더 잘게 나눌수록 더 많이 지나가요','1장은 0개, 6장은 약 3분의 2가 지나갔어요','한 번에 바뀌는 각도가 작을수록 덜 잃어요');
    else if(have)guide(c,'다른 장수도 해 봐요 ('+have+'/4)','판 장수가 달라지면 결과가 어떻게 달라질까요?','결과는 아래에 쌓여요');
    else guide(c,'① 판 몇 장으로 나눌지 눌러요','광자는 세로(0°)에서 가로(90°)로 바꿔야 해요','같은 90°를 한 번에, 또는 여러 번에 나눠요');
    var n=S.last;
    if(n){var r=n===6?42:54,x0=250,x1=880,sp=n>1?(x1-x0)/(n-1):0;photon(c,110,262,0,20);tx(c,'0°',110,314,24,'#d2d9e4');
      for(var i=1;i<=n;i++){var x=n>1?x0+(i-1)*sp:565,d=Math.round(90*i/n);plate(c,x,262,Math.min(r,n>1?sp/2-8:r),d);tx(c,d+'°',x,262+Math.min(r,n>1?sp/2-8:r)+30,26,'#64D2FF')}
      box(c,975,222,80,80,'#2c2c2e',14);tx(c,'검출기',1015,326,22,'#8e8e93')}
    else tx(c,'아직 고르지 않았어요',560,262,30,'#636366');
    NS.forEach(function(k,i){var y=410+i*74,v=S.res[k],anim=S.last===k?f:1;tx(c,'판 '+k+'장',40,y+28,30,'#d2d9e4','left');
      bar(c,200,y,640,40,v==null?0:v/100*anim,k===1?'#8e8e93':'#30D158');
      tx(c,v==null?'—':'100개 중 '+Math.round(v*anim)+'개',1090,y+30,30,v==null?'#636366':'#f5f5f7','right')});
    note(c,'컴퓨터 모의실험 · 광자 100개씩 보내요 · 결과는 조금씩 달라요')},
  done:function(S){return NS.every(function(n){return S.res[n]!=null})}});

/* c · 흔적이 남으면 무늬가 사라져요 */
var SL=[[420,264],[520,264],[420,496],[520,496],[420,380],[520,380]],VR=.6,SCX=900,SCY=380;
function fringe(V,y){var w=Math.exp(-Math.pow(y/105,2));return w*(1+V*Math.cos(TAU*y/38))/(1+V)}
function nTrace(S){return S.p.filter(function(p){return p.s>=0}).length}
lab('sc-qc',{init:function(){var p=[];for(var i=0;i<6;i++)p.push({x:130+i*96,y:670,hx:130+i*96,s:-1});return {p:p,g:-1,run:null,log:[],f0:0,f3:0}},
  act:function(a,S){if(S.run&&S.run.k<S.run.n)return;var n=nTrace(S),V=Math.pow(VR,n),d=[];
    while(d.length<700){var y=(Math.random()*2-1)*195;if(Math.random()<fringe(V,y))d.push([Math.random()*110,y])}
    S.run={n:700,k:0,V:V,nt:n,d:d,logged:false}},
  grab:function(S,x,y){if(S.run&&S.run.k<S.run.n)return false;for(var i=0;i<6;i++)if(near(x,y,S.p[i].x,S.p[i].y,34)){S.g=i;S.p[i].s=-1;S.run=null;return true}return false},
  drag:function(S,x,y){if(S.g>=0){S.p[S.g].x=x;S.p[S.g].y=y}},
  drop:function(S){var i=S.g;S.g=-1;if(i<0)return;var p=S.p[i];
    if(p.x>370&&p.x<570&&p.y>240&&p.y<520){var best=-1,bd=1e9;SL.forEach(function(q,k){if(S.p.some(function(o){return o.s===k}))return;var d=Math.hypot(p.x-q[0],p.y-q[1]);if(d<bd){bd=d;best=k}});
      if(best>=0){p.s=best;p.x=SL[best][0];p.y=SL[best][1];return}}
    p.s=-1;p.x=p.hx;p.y=670},
  draw:function(c,S,t,dt){var R=S.run;if(R&&R.k<R.n)R.k=Math.min(R.n,R.k+dt*520);
    if(R&&R.k>=R.n&&!R.logged){R.logged=true;S.log.push({nt:R.nt,V:R.V});if(R.nt===0)S.f0=1;if(R.nt>=3)S.f3=1}
    var n=nTrace(S),fin=R&&R.k>=R.n;
    if(S.f0&&S.f3)guide(c,'완성! 흔적이 많이 남을수록 무늬가 흐려져요','길을 알아낼 수 있는 흔적이 남으면 간섭무늬가 사라져요','사람이 봐서가 아니라 흔적이 남아서예요');
    else if(!S.log.length)guide(c,'① 먼저 흔적 알갱이 없이 보내 봐요','「광자 700개 보내기」를 눌러요','한 번에 광자 하나씩 700번 보내요');
    else guide(c,'② 알갱이를 틈 곁에 끌어다 놓고 보내요','알갱이는 지나가는 광자의 길 흔적을 남겨요','3개 넘게 놓고도 비교해 봐요 (놓은 알갱이 '+n+'개)');
    tx(c,'광자',110,442,24,'#d2d9e4');dot(c,110,380,16,'#FFD60A');
    // 가로막: 틈 두 개(y 260, 400) 둘레만 열어 둔다
    c.fillStyle='#3a4252';[[210,295],[325,435],[465,550]].forEach(function(q){c.fillRect(462,q[0],16,q[1]-q[0])});
    tx(c,'두 틈',470,580,26,'#d2d9e4');
    c.setLineDash([10,10]);ring0(c,372,240,200,280,'#48484a');c.setLineDash([]);tx(c,'흔적 알갱이를 놓는 곳',472,204,24,'#8e8e93');
    SL.forEach(function(q,k){if(!S.p.some(function(o){return o.s===k})){c.globalAlpha=.35;ring(c,q[0],q[1],22,'#636366',3);c.globalAlpha=1}});
    box(c,SCX-10,SCY-205,130,410,'#0b1119',10);tx(c,'스크린',SCX+55,SCY+234,24,'#8e8e93');
    if(R){var k=Math.floor(R.k),hist=[];for(var b=0;b<40;b++)hist.push(0);
      c.fillStyle='rgba(100,210,255,.85)';for(var i=0;i<k;i++){var d=R.d[i];c.fillRect(SCX+d[0],SCY+d[1],5,5);var bi=Math.floor((d[1]+200)/10);if(bi>=0&&bi<40)hist[bi]++}
      var mx=Math.max(1,Math.max.apply(null,hist));hist.forEach(function(h,b){box(c,1040,SCY-200+b*10,Math.max(0,60*h/mx),8,'#64D2FF',2)});
      if(R.k>=R.n)tx(c,'놓은 알갱이 '+R.nt+'개 · 무늬 선명도(모의) '+pc(R.V),420,634,28,R.V>.5?'#30D158':R.V>.1?'#FFD60A':'#ff9f0a')}
    else tx(c,'아직 보내지 않았어요',SCX+55,SCY,26,'#636366');
    S.p.forEach(function(p,i){if(i===S.g)return;dot(c,p.x,p.y,22,p.s>=0?'#ff9f0a':'#c7d0dd');ring(c,p.x,p.y,22,'#fff',3)});
    if(S.g>=0){var p=S.p[S.g];dot(c,p.x,p.y,24,'#ff9f0a');ring(c,p.x,p.y,24,'#fff',4)}
    tx(c,'흔적 알갱이 (끌어서 놓아요)',330,716,24,'#d2d9e4');
    rows2(c,S.log.slice(-2).map(function(l){return '알갱이 '+l.nt+'개 → 선명도(모의) '+pc(l.V)}),700,652,400);
    note(c,'컴퓨터 모의실험 · 알갱이 하나가 길을 일부 알아내는 모형이에요')},
  done:function(S){return S.f0&&S.f3}});

/* d · 큰 물체는 왜 중첩이 안 보일까 */
var OB=[['광자',1,'#FFD60A',10],['먼지 알갱이',10,'#c7d0dd',22],['모래알',100,'#d9a65a',36],['공',10000,'#ff6b60',58]];
function ux(th){return 150+910*(Math.log10(th)+5)/6}
lab('sc-qd',{init:function(){var e=[];for(var i=0;i<24;i++)e.push([Math.random()*TAU,60+Math.random()*80,Math.random()*TAU]);return {res:[0,0,0,0],last:-1,T:9,e:e}},
  act:function(a,S){var i=+a.slice(1);S.res[i]=1;S.last=i;S.T=0},
  grab:function(){return false},drag:function(){},
  draw:function(c,S,t,dt){S.T+=dt;var f=Math.min(1,S.T/1.6),have=S.res.reduce(function(a,b){return a+b},0),L=S.last;
    if(have===4&&f>=1)guide(c,'완성! 클수록 흔적이 훨씬 빨리 쌓여요','공은 순식간에 무늬(중첩)가 사라져요','그래서 일상의 큰 물체에서는 중첩이 보이지 않아요');
    else if(have)guide(c,'다른 물체도 눌러 봐요 ('+have+'/4)','주위 알갱이와 부딪히는 수가 달라요','곡선이 왼쪽에 있을수록 빨리 흐려져요');
    else guide(c,'① 물체를 골라 눌러요','물체 주위 알갱이가 길 흔적을 남겨요','무늬(중첩)가 얼마나 빨리 흐려지는지 그래프로 봐요');
    var cx=150,cy=286;
    if(L>=0){var o=OB[L];dot(c,cx,cy,o[3],o[2]);ring(c,cx,cy,o[3],'#fff',3);var nn=[3,8,16,24][L];
      for(var i=0;i<nn;i++){var e=S.e[i],a=e[0]+t*(.6+e[2]*.1),r=o[3]+12+e[1]*.3+Math.sin(t*3+e[2])*5;dot(c,cx+Math.cos(a)*r,cy+Math.sin(a)*r,5,'#64D2FF')}
      tx(c,o[0]+' · 흔적: '+['아주 적어요','조금 남겨요','많이 남겨요','아주 많이 남겨요'][L],330,300,34,'#FFD60A','left')}
    else tx(c,'아직 고르지 않았어요',560,286,30,'#636366');
    var gx0=150,gx1=1060,gy0=450,gy1=650;box(c,gx0-20,gy0-24,gx1-gx0+40,gy1-gy0+54,'#0b1119',12);
    ln(c,gx0,gy1,gx1,gy1,'#8e8e93',3);ln(c,gx0,gy0,gx0,gy1,'#8e8e93',3);tx(c,'무늬 선명도',gx0-20,gy0-34,22,'#8e8e93','left');tx(c,'100%',gx0-10,gy0+8,22,'#d2d9e4','right');tx(c,'0',gx0-10,gy1+8,22,'#d2d9e4','right');
    [-4,-3,-2,-1,0,1].forEach(function(e,i){var x=ux(Math.pow(10,e));ln(c,x,gy1,x,gy1+8,'#8e8e93',3);tx(c,e===0?'1':e===1?'10':'1/'+Math.pow(10,-e),x,gy1+34,22,'#d2d9e4')});
    tx(c,'걸리는 시간 (광자가 절반으로 흐려지는 시간 = 1)',(gx0+gx1)/2,gy1+68,24,'#8e8e93');
    OB.forEach(function(o,i){if(!S.res[i])return;var anim=L===i?f:1,xmax=gx0+(gx1-gx0)*anim,th=1/o[1];c.strokeStyle=o[2];c.lineWidth=5;c.beginPath();var st=true;
      for(var x=gx0;x<=xmax;x+=3){var tt=Math.pow(10,(x-150)/910*6-5),v=Math.pow(2,-tt/th),y=gy1-(gy1-gy0)*v;if(st){c.moveTo(x,y);st=false}else c.lineTo(x,y)}c.stroke();
      if(anim>=1){var lx=ux(th*2.2),ly=gy1-(gy1-gy0)*Math.pow(2,-2.2)-16;tx(c,o[0],Math.min(lx+60,gx1-40),Math.max(ly,gy0+22),24,o[2])}});
    note(c,'컴퓨터 모의실험 · 시간 비율은 모양을 보이려는 값이에요(실제는 더 극단적)')},
  done:function(S){return S.res.every(Boolean)&&S.T>=1.6}});

/* 확인 문제 그림 */
function qmark(c,x,y,r){dot(c,x,y,r,'#1c2635');ring(c,x,y,r,'#8e8e93',4);tx(c,'?',x,y+r*.36,r,'#FFD60A')}
function qpic(id,f){var sc=document.getElementById(id);if(!sc)return;var cv=sc.querySelector('canvas.qpic'),c=hi(cv,640,560);
  function d(){c.clearRect(0,0,640,560);box(c,0,0,640,560,'#0b1119',16);f(c);tx(c,'모의 장치 그림',320,540,22,'#8e8e93')}d();reg(id,{enter:d})}
function dash(c,x1,y1,x2,y2){c.save();c.setLineDash([10,10]);ln(c,x1,y1,x2,y2,'#636366',3);c.restore()}
qpic('sc-qq1',function(c){photon(c,50,240,0,20);plate(c,170,240,56,0);tx(c,'세로 0°',170,330,26,'#64D2FF');qmark(c,320,240,46);tx(c,'가운데 45° 판',320,330,24,'#FFD60A');plate(c,470,240,56,90);tx(c,'가로 90°',470,330,26,'#64D2FF');
  box(c,560,205,60,70,'#2c2c2e',12);dash(c,230,240,270,240);dash(c,370,240,410,240);dash(c,530,240,552,240);tx(c,'검출기',590,300,20,'#8e8e93');tx(c,'빛이 지나갈까?',320,430,32,'#FFD60A')});
qpic('sc-qq2',function(c){photon(c,36,230,0,18);for(var i=1;i<=6;i++){plate(c,60+i*84,230,34,15*i);tx(c,15*i+'°',60+i*84,296,20,'#64D2FF')}
  tx(c,'판 6장으로 나누면',320,380,30,'#d2d9e4');qmark(c,320,436,34);tx(c,'1장일 때와 비교하면?',320,498,26,'#FFD60A')});
qpic('sc-qq3',function(c){dot(c,50,240,14,'#FFD60A');c.fillStyle='#3a4252';[[100,195],[225,275],[305,380]].forEach(function(q){c.fillRect(250,q[0],14,q[1]-q[0])});
  dot(c,340,210,16,'#ff9f0a');tx(c,'알갱이',340,176,22,'#ff9f0a');box(c,470,120,90,240,'#18233a',10);qmark(c,515,240,34);
  tx(c,'무늬는 어떻게 될까?',320,430,32,'#FFD60A')});

/* 표지: 세로 판과 가로 판, 광자가 날아온다 (가운데 판·결과는 그리지 않는다) */
function dash2(c,x1,y1,x2,y2){c.save();c.setLineDash([12,12]);ln(c,x1,y1,x2,y2,'#48484a',3);c.restore()}
function cover(c,t){var g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#08111e');g.addColorStop(1,'#04070c');c.fillStyle=g;c.fillRect(0,0,1920,1080);
  var y=470,x1=1300,x2=1780;plate(c,x1,y,110,0);plate(c,x2,y,110,90);tx(c,'세로 판',x1,y-150,34,'#64D2FF');tx(c,'가로 판',x2,y-150,34,'#64D2FF');
  dash2(c,x1+120,y,x2-120,y);dash2(c,1180,y,x1-120,y);
  for(var i=0;i<4;i++){var u=(t*.3+i/4)%1,x=1060+(x2-1060-150)*u,a=u<.1?u/.1:u>.9?(1-u)/.1:1;c.globalAlpha=a;photon(c,x,y,0,24);c.globalAlpha=1}
  tx(c,'판 사이에는 무엇이 있을까?',(x1+x2)/2,y+230,34,'#d2d9e4')}
var END=[
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);tx(c,'가운데 판을 끼우면',236,38,26,'#f5f5f7');[[90,0],[236,45],[382,90]].forEach(function(q){plate(c,q[0],120,44,q[1]);tx(c,q[1]+'°',q[0],196,22,'#64D2FF')});
   for(var i=0;i<3;i++){var u=(t*.4+i/3)%1,x=24+(w-48)*u,a=u<.08?u/.08:u>.92?(1-u)/.08:1;c.globalAlpha=a;dot(c,x,120,7,'#FFD60A');c.globalAlpha=1}tx(c,'지나가는 광자가 생겨요',236,262,26,'#FFD60A')},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var V=Math.max(0,1-(t%6)/4);tx(c,'알갱이 흔적이 쌓이면',236,38,26,'#f5f5f7');
   for(var x=30;x<442;x+=3){var u=(x-236)/105,wv=Math.exp(-u*u),v=wv*(1+V*Math.cos(TAU*(x-236)/38))/(1+V);c.fillStyle='rgba(100,210,255,'+(v*.95).toFixed(2)+')';c.fillRect(x,70,3,130)}
   tx(c,V<.12?'무늬가 사라졌어요':'무늬가 흐려져요',236,258,28,'#FFD60A')},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);tx(c,'열린 문제',236,44,28,'#f5f5f7');tx(c,'?',236,176,120,'#FFD60A');
   for(var i=0;i<4;i++){var a=t*.7+i*1.57;dot(c,236+Math.cos(a)*100,140+Math.sin(a)*46,8,'#64D2FF')}tx(c,'해석이 여러 가지예요',236,262,26,'#d2d9e4')}];
(function(){
  function anim(id,fn){var rf=0,t0=0;function lp(ts){if(!t0)t0=ts;fn((ts-t0)/1000);rf=requestAnimationFrame(lp)}
    reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
  var cc=hi(document.getElementById('coverCv'),1920,1080);anim('sc-cover',function(t){cover(cc,t)});
  var cs=$$('#sc-end canvas.endc').map(function(e){return hi(e,472,300)});
  anim('sc-end',function(t){cs.forEach(function(c,i){END[i](c,472,300,t)})});
})();
