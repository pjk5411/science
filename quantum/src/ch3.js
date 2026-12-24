/* 양자역학 3차시 「원자의 에너지 칸」 · 장면 그림과 모의실험 · jaeverse 과학 박재국
   도구는 ch1.js 앞부분을 같이 쓴다(빌드가 붙임). 모두 교육용 모형이다. */
var TIPFX1={},TIPFX=TIPFX1;
function hit(x,y,bx,by,w,h){return x>=bx&&x<=bx+w&&y>=by&&y<=by+h}
function chip(c,x,y,w,h,label,on){box(c,x,y,w,h,on?'#2f7bff':'#1c2a3a',12);if(on)ringR(c,x,y,w,h,WH);tx(c,label,x+w/2,y+h/2+9,26,WH)}
/* 파장(nm) → 진동수(10^14 Hz), 색 */
function NU(l){return 2997.9/l}
function wcol(l){var r=0,g=0,b=0;if(l<440){r=(440-l)/60*.6;b=1}else if(l<490){g=(l-440)/50;b=1}else if(l<510){g=1;b=(510-l)/20}else if(l<580){r=(l-510)/70;g=1}else if(l<645){r=1;g=(645-l)/65}else r=1;
  return 'rgb('+Math.round(r*255)+','+Math.round(g*255)+','+Math.round(b*255)+')'}
/* 스펙트럼 띠: 왼쪽 = 낮은 진동수(빨강), 오른쪽 = 높은 진동수(보라). 보이는 빛 400~700 nm */
var NLO=NU(720),NHI=NU(395);
function SPX(l,x,w){return x+(NU(l)-NLO)/(NHI-NLO)*w}
function rainbow(c,x,y,w,h,upto){var n=Math.round(w/4),i;for(i=0;i<n;i++){var p=i/n;if(upto!=null&&p>upto)break;var nu=NLO+(NHI-NLO)*p;c.fillStyle=wcol(2997.9/nu);c.fillRect(x+p*w,y,w/n+1,h)}}
function band(c,x,y,w,h){box(c,x-4,y-4,w+8,h+8,'#3a3a3c',6);box(c,x,y,w,h,'#05070a',0)}
function lines(c,list,x,y,w,h,lw){list.forEach(function(l){c.fillStyle=wcol(l);c.fillRect(SPX(l,x,w)-(lw||7)/2,y,lw||7,h)})}
function dark(c,list,x,y,w,h){list.forEach(function(l){c.fillStyle='#000';c.fillRect(SPX(l,x,w)-4,y,8,h)})}
function axisNu(c,x,y,w){arr(c,x,y,x+w,y,GR,3);tx(c,'낮은 진동수',x,y+30,22,GR,'left');tx(c,'높은 진동수 →',x+w,y+30,22,GR,'right')}
var EL={H:['수소',[656,486,434,410]],He:['헬륨',[668,588,501,447]],Na:['나트륨',[616,589,569]],Ne:['네온',[703,640,614,585]]};
function tube(c,x,y,w,col,t){box(c,x,y-14,30,28,GR,5);box(c,x+w-30,y-14,30,28,GR,5);var a=.8+.2*Math.sin(t*9);c.globalAlpha=a*.35;box(c,x+28,y-22,w-56,44,col,20);c.globalAlpha=a;box(c,x+28,y-11,w-56,22,col,11);c.globalAlpha=1}
function prism(c,x,y,s){c.fillStyle='rgba(180,210,255,.18)';c.strokeStyle='#8fb0d8';c.lineWidth=3;c.beginPath();c.moveTo(x,y-s);c.lineTo(x+s,y+s*.7);c.lineTo(x-s,y+s*.7);c.closePath();c.fill();c.stroke()}

/* 3-2 */
lab('sc-qk2',{init:function(){return {solid:0,gas:0}},
  act:function(a,S,t){if(!S[a])S[a]=t||.01},
  draw:function(c,S,t){
    [['solid','뜨거운 쇠',0],['gas','묽은 기체가 든 방전관',370]].forEach(function(r){var y=r[2];pnl(c,30,30+y,1060,340);tx(c,r[1],60,82+y,32,WH,'left');
      if(r[0]==='solid'){var g=c.createLinearGradient(60,0,240,0);g.addColorStop(0,'#c4361a');g.addColorStop(1,'#ffc45a');box(c,60,160+y,190,46,g,8)}else tube(c,50,183+y,220,'#ff7aa8',t);
      prism(c,360,183+y,52);ln(c,270,183+y,330,183+y,WH,6);band(c,480,140+y,580,110);
      if(S[r[0]]){var p=Math.min(1,(t-S[r[0]])/1.2);ln(c,392,183+y,470,190+y,WH,4);if(r[0]==='solid')rainbow(c,480,140+y,580,110,p);else{c.save();c.beginPath();c.rect(480,140+y,580*p,110);c.clip();lines(c,[656,588,501,447],480,140+y,580,110);c.restore()}}
      else tx(c,'쪼개면?',770,205+y,34,GR);
      axisNu(c,480,276+y,580)});
    note(c,'실제 색을 단순화한 그림')},
  done:function(S){return S.solid&&S.gas}});

/* 3-3 */
var N3b=['H','He','Na','Ne'];
lab('sc-qk3',{init:function(){return {cur:null,got:{},x:null,pick:null}},
  act:function(a,S){if(a==='X'){S.x=N3b[Math.floor(Math.random()*4)];S.pick=null;S.cur='X'}else{S.cur=a;S.got[a]=1}},
  grab:function(S,x,y){if(!S.x)return false;return N3b.some(function(k,i){if(hit(x,y,330+i*190,672,175,60)){S.pick=k;return true}return false})},drag:function(){},
  draw:function(c,S,t){
    var cur=S.cur==='X'?S.x:S.cur;
    pnl(c,30,24,1060,212);tx(c,!S.cur?'기체를 골라요':S.cur==='X'?'미지의 기체 X':EL[S.cur][0],60,70,32,S.cur?YE:GR,'left');
    if(cur)tube(c,60,135,230,S.cur==='X'?'#8fd0ff':'#ff9ac0',t);band(c,330,70,730,110);if(cur)lines(c,EL[cur][1],330,70,730,110);axisNu(c,330,194,730);
    tx(c,'기록',60,268,28,WH,'left');
    N3b.forEach(function(k,i){var y=282+i*86;tx(c,EL[k][0],60,y+46,28,S.got[k]?WH:GR,'left');band(c,330,y,730,66);if(S.got[k])lines(c,EL[k][1],330,y,730,66);else tx(c,'?',695,y+46,30,GR)});
    if(S.x){tx(c,'X는 무엇?',60,712,28,YE,'left');N3b.forEach(function(k,i){chip(c,330+i*190,672,175,60,EL[k][0],S.pick===k)});
      if(S.pick)tx(c,S.pick===S.x?'무늬가 같아요 ✓':'무늬를 다시 비교해요',220,658,26,S.pick===S.x?GN:RD)}
    note(c,'대표 선만 나타낸 모형')},
  done:function(S){return S.got.H&&S.got.He&&S.got.Na&&S.got.Ne&&S.pick&&S.pick===S.x}});

/* 3-4 */
var SUN=[656,589,527,517,486,434,410];
lab('sc-qk4',{init:function(){return {sun:0,na:0,h:0}},
  act:function(a,S,t){if(!S[a])S[a]=t||.01},
  draw:function(c,S,t){
    tx(c,'태양빛',60,130,32,WH,'left');band(c,220,70,840,170);
    if(S.sun){var p=Math.min(1,(t-S.sun)/1.2);rainbow(c,220,70,840,170,p);if(p>=1)dark(c,SUN,220,70,840,170)}else tx(c,'?',640,170,50,GR);
    [['na','나트륨',[589],300],['h','수소',[656,486,434,410],480]].forEach(function(r){var y=r[3];tx(c,r[1],60,y+40,32,S[r[0]]?WH:GR,'left');tx(c,'내는 선',60,y+80,24,GR,'left');band(c,220,y,840,110);
      if(S[r[0]]){lines(c,r[2],220,y,840,110);if(S.sun)r[2].forEach(function(l){c.setLineDash([10,10]);ln(c,SPX(l,220,840),240,SPX(l,220,840),y,wcol(l),3);c.setLineDash([])})}});
    axisNu(c,220,660,840);
    note(c,'대표적인 검은 선만 그렸어요')},
  done:function(S){return S.sun&&(S.na||S.h)}});

/* 3-5 · 옛 이론의 계산 */
lab('sc-qk5',{init:function(){return {run:0,real:0}},
  act:function(a,S,t){if(!S[a])S[a]=t||.01},
  draw:function(c,S,t){
    var cx=260,cy=250;pnl(c,30,24,1060,450);
    tx(c,S.run?'옛 이론의 계산 결과 (실제 현상 아님)':'옛 이론으로 계산해 보면?',60,72,30,S.run?RD:WH,'left');
    dot(c,cx,cy,24,'#ff6b5a');tx(c,'+',cx,cy+10,32,WH);
    var p=S.run?Math.min(1,(t-S.run)/6):0;
    if(!S.run){c.setLineDash([8,10]);ringC(c,cx,cy,150,'#48566a',3);c.setLineDash([]);dot(c,cx+150,cy,14,BL);tx(c,'−',cx+150,cy+8,24,'#000')}
    else{var r=function(q){return 150*Math.sqrt(1-q*.97)},a=function(q){return 6*q+10*q*q};path(c,300,function(u){var q=u*p;return[cx+r(q)*Math.cos(a(q)*3),cy+r(q)*Math.sin(a(q)*3)]},'rgba(100,210,255,.7)',3);
      var ex=cx+r(p)*Math.cos(a(p)*3),ey=cy+r(p)*Math.sin(a(p)*3);dot(c,ex,ey,14,BL);tx(c,'−',ex,ey+8,24,'#000');if(p>=1)tx(c,'핵에 닿아 버려요',cx,440,28,RD)}
    tx(c,'나오는 빛',760,160,28,LG);band(c,480,190,580,120);if(S.run)rainbow(c,480,190,580,120,p);else tx(c,'?',770,265,40,GR);axisNu(c,480,340,580);
    pnl(c,30,498,1060,240);tx(c,'실제 원자',60,546,30,GN,'left');band(c,480,570,580,100);
    if(S.real){dot(c,cx,630,24,'#ff6b5a');tx(c,'+',cx,640,32,WH);tx(c,'안정해요 (찌그러지지 않아요)',cx,704,26,WH);lines(c,[656,486,434,410],480,570,580,100);tx(c,'몇 개의 선만',770,712,26,LG)}
    else tx(c,'?',770,635,40,GR);
    note(c,'궤도 그림은 옛 이론의 계산용 · 실제 전자가 궤도를 돈다는 뜻이 아니에요')},
  done:function(S){return S.run&&S.real}});

/* 3-6 · 수소 선 간격 */
lab('sc-qk6',{init:function(){return {gap:0,rule:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    var L=[656,486,434,410],x=80,w=960;tx(c,'수소의 눈에 보이는 선',560,90,32,WH);band(c,x,140,w,180);lines(c,L,x,140,w,180,10);axisNu(c,x,360,w);
    if(S.gap){for(var i=0;i<3;i++){var a=SPX(L[i],x,w),b=SPX(L[i+1],x,w),y=420+i*0;ln(c,a,320,a,430,GR,2);ln(c,b,320,b,430,GR,2);box(c,a+3,400,b-a-6,34,YE,6);tx(c,(NU(L[i+1])-NU(L[i])).toFixed(1),(a+b)/2,470,30,YE)}
      tx(c,'간격 (×10¹⁴ Hz)',560,520,26,LG)}
    else tx(c,'[간격 보기]를 눌러요',560,430,30,GR);
    pnl(c,80,560,960,170,S.rule?'#12253a':'#0f1824');
    if(S.rule){tx(c,'1885 발머 · 1888 리드베리: 선의 위치를 하나의 식으로!',560,625,30,WH);tx(c,'규칙은 있으나, 왜 그런지는 아무도 몰랐어요',560,685,32,YE)}else tx(c,'?',560,665,50,GR);
    note(c,'')},
  done:function(S){return S.gap&&S.rule}});

/* 에너지 사다리: 칸 높이는 수소 값, 그림 비율은 단순화 */
var LV=[null,660,440,300,215,160,122],EV=[null,0,10.2,12.09,12.75,13.06,13.22];
function ladder(c,x,w,nums){for(var n=1;n<=6;n++){ln(c,x,LV[n],x+w,LV[n],'#8fa3bd',5);if(nums)tx(c,n+'번 칸',x-16,LV[n]+9,24,LG,'right')}}
lab('sc-qk7',{init:function(){return {s1:0,s2:0}},
  act:function(a,S,t){if(!S[a])S[a]=t||.01},
  draw:function(c,S,t){
    pnl(c,30,24,520,716);tx(c,'수소 원자의 에너지',290,72,30,WH);
    if(S.s1){ladder(c,180,300,1);arr(c,80,LV[1],80,LV[6]-10,GR,3);tx(c,'높음',80,100,22,GR);dot(c,330,LV[1]-16,16,BL);tx(c,'−',330,LV[1]-8,24,'#000')}else tx(c,'?',290,400,80,GR);
    pnl(c,570,24,520,340,S.s1?'#12253a':'#0f1824');tx(c,'제안 ①',600,76,30,S.s1?YE:GR,'left');
    if(S.s1){tx(c,'원자의 에너지는 정해진 칸만!',600,140,30,WH,'left');tx(c,'그 칸에 있을 때는',600,196,28,LG,'left');tx(c,'빛을 내지 않고 안정해요.',600,240,28,LG,'left');tx(c,'= 「에너지 준위」라고 해요',600,310,28,BL,'left')}
    pnl(c,570,390,520,350,S.s2?'#12253a':'#0f1824');tx(c,'제안 ②',600,442,30,S.s2?YE:GR,'left');
    if(S.s2){tx(c,'칸이 바뀔 때만 빛이',600,506,30,WH,'left');tx(c,'나오거나 흡수돼요.',600,550,30,WH,'left');tx(c,'칸의 에너지 차이 = hν',600,640,40,YE,'left')
      if(S.s1){var p=((t-S.s2)%2.4)/2.4;var y=LV[3]+(LV[2]-LV[3])*Math.min(1,p*3);dot(c,420,y-16,16,BL);if(p>.33){var q=(p-.33)*1.5;path(c,40,function(u){return[430+u*70+q*40,LV[2]-60+Math.sin(u*14)*12]},'#ff453a',5)}}}
    note(c,'칸의 높이는 수소 값 · 그림의 비율은 단순화')},
  done:function(S){return S.s1&&S.s2}});

/* 3-8 · 전자를 끌어 칸 바꾸기 */
function lam(hi,lo){return Math.round(1239.8/(13.6/(lo*lo)-13.6/(hi*hi)))}
function emit(S,hi,lo){var k=hi+'>'+lo;if(!S.log.some(function(r){return r.k===k})){S.log.push({k:k,hi:hi,lo:lo,l:lam(hi,lo)});if(S.log.length>6)S.log.shift()}S.last={hi:hi,lo:lo,at:S.t}}
lab('sc-qk8',{init:function(){return {n:3,py:null,log:[],over:0,last:null,t:0,msg:''}},
  act:function(a,S){if(a==='over')S.over=1;else{[[3,2],[4,2],[5,2],[6,2]].forEach(function(r){emit(S,r[0],r[1])});S.n=2}},
  grab:function(S,x,y){if(x<440&&y>60){S.from=S.n;S.drag=1;return true}return false},
  drag:function(S,x,y){S.py=Math.max(110,Math.min(668,y))},
  drop:function(S){var b=1,d=1e9;for(var n=1;n<=6;n++){var q=Math.abs(LV[n]-(S.py==null?LV[S.n]:S.py));if(q<d){d=q;b=n}}
    if(b<S.from){emit(S,S.from,b);S.msg=''}else if(b>S.from)S.msg='올라가려면 에너지를 받아야 해요';S.n=b;S.py=null;S.drag=0},
  draw:function(c,S,t){
    S.t=t;pnl(c,30,24,420,716);ladder(c,150,240,1);
    var y=S.py!=null?S.py:LV[S.n];dot(c,270,y-17,18,BL);tx(c,'−',270,y-8,28,'#000');
    tx(c,'전자를 끌어 다른 칸에 놓아요',240,62,24,YE);if(S.msg)tx(c,S.msg,240,720,22,LG);
    pnl(c,470,24,620,330);tx(c,'나온 빛',780,68,30,WH);
    var vis=S.log.filter(function(r){return r.l>395&&r.l<720});
    band(c,500,100,560,130);vis.forEach(function(r){lines(c,[r.l],500,100,560,130)});axisNu(c,500,256,560);
    if(S.over){tx(c,'3차시 처음에 본 수소의 선',780,322,22,LG);[656,486,434,410].forEach(function(l){c.setLineDash([6,6]);ln(c,SPX(l,500,560),96,SPX(l,500,560),232,WH,3);c.setLineDash([])})}
    if(S.last&&t-S.last.at<1.6){var p=(t-S.last.at)/1.6,l=lam(S.last.hi,S.last.lo),col=l>395&&l<720?wcol(l):'#9a9aa0';path(c,50,function(u){return[300+u*90+p*120,LV[S.last.lo]-50+Math.sin(u*20)*11]},col,5)}
    pnl(c,470,374,620,366);tx(c,'기록 (칸 차이가 큰 것이 오른쪽 띠)',500,416,24,LG,'left');
    S.log.forEach(function(r,i){var yy=458+i*47,dE=13.6/(r.lo*r.lo)-13.6/(r.hi*r.hi),v=r.l>395&&r.l<720,nm=!v?(r.l<=395?'자외선':'적외선'):r.l>620?'빨강':r.l>470?'청록':r.l>425?'파랑':'보라';
      tx(c,r.hi+'번 → '+r.lo+'번',500,yy,26,WH,'left');box(c,660,yy-20,Math.max(6,dE/13.6*260),22,v?wcol(r.l):'#8e8e93',5);tx(c,nm,1060,yy,26,v?WH:LG,'right')});
    if(!S.log.length)tx(c,'아직 없어요',780,560,28,GR);
    note(c,'막대 길이 = 칸의 에너지 차이')},
  done:function(S){return S.log.length>=3&&S.over}});

/* 3-9 · 흡수 */
lab('sc-qk9',{init:function(){return {shine:0,cmp:0}},
  act:function(a,S,t){if(!S[a])S[a]=t||.01},
  draw:function(c,S,t){
    var i;box(c,40,90,150,120,'#3a3a3c',14);dot(c,115,150,40,'#fff8e0');tx(c,'흰빛',115,250,28,WH);
    box(c,400,80,250,140,'rgba(255,120,160,.16)',20);ringR(c,400,80,250,140,'#8fb0d8');for(i=0;i<14;i++)dot(c,430+(i*67%190),105+(i*41%90),7,'#ff9ac0');tx(c,'뜨거운 수소 기체',525,260,28,WH);
    prism(c,880,150,56);if(S.shine){for(i=0;i<5;i++)ln(c,200,120+i*15,390,120+i*15,'#fff8e0',4);ln(c,660,150,840,150,'#fff8e0',8)}
    tx(c,'통과한 빛',60,370,28,WH,'left');band(c,240,300,820,130);
    if(S.shine){var p=Math.min(1,(t-S.shine)/1.2);rainbow(c,240,300,820,130,p);if(p>=1)dark(c,[656,486,434,410],240,300,820,130)}else tx(c,'?',650,380,44,GR);
    tx(c,'수소가 내는 선',60,560,28,S.cmp?WH:GR,'left');band(c,240,490,820,130);
    if(S.cmp){lines(c,[656,486,434,410],240,490,820,130);[656,486,434,410].forEach(function(l){c.setLineDash([8,8]);ln(c,SPX(l,240,820),432,SPX(l,240,820),488,WH,2);c.setLineDash([])})}
    axisNu(c,240,650,820);
    note(c,'그림을 단순화했어요')},
  done:function(S){return S.shine&&S.cmp}});

/* 3-10 · 프랑크-헤르츠 (대표값 모형) */
function fh(v){var base=v/16;if(v<4.9)return base*.95;var d=(v%4.9)/4.9,k=Math.floor(v/4.9),f=.28+.72*Math.min(1,d/.8),e=(v%4.9)<.35?(v%4.9)/.35:1;var before=1;return base*(before*(1-e)+f*e)}
var VX=110,VW=900,VY=690,VH=330;
function fhPt(v){return [VX+v/16*VW,VY-fh(v)*VH]}
lab('sc-qk10',{init:function(){return {v:2,pts:{},n:0,sweep:0,level:0,shot:0}},
  act:function(a,S,t){if(a==='shot'){S.pts[S.v.toFixed(1)]=1;S.shot=t||.01;S.n++}else if(a==='sweep'){S.sweep=t||.01;S.shot=t||.01}else S.level=1},
  grab:function(S,x,y){return y>225&&y<300&&x>60},
  drag:function(S,x,y){S.v=Math.round(Math.max(0,Math.min(16,(x-VX)/VW*16))*10)/10},
  draw:function(c,S,t){
    var i,v=S.v;if(S.sweep){v=Math.min(16,(t-S.sweep)*2.2);S.v=Math.round(v*10)/10;for(var u=0;u<=v;u+=.3)S.pts[u.toFixed(1)]=1;S.n=Math.max(S.n,v*3);if(v>=16)S.sweep=0}
    pnl(c,30,20,S.level?780:1060,190,'#05070a');var tw=S.level?740:1020;tx(c,'전자총',85,190,22,GR);box(c,45,80,44,80,GR,8);box(c,tw-10,75,16,90,'#b8b8bd',4);tx(c,'전류계',tw-4,190,22,GR);
    for(i=0;i<22;i++)dot(c,150+(i*97%(tw-220)),55+(i*53%120),11,'#48566a');
    if(S.shot){var stops=Math.floor(S.v/4.9);for(i=0;i<5;i++){var p=((t*.45+i/5)%1),x=95+p*(tw-110),yy=80+i*20,k=Math.floor(p*(S.v/4.9));dot(c,x,yy,8,BL);if(stops&&k>=1&&k<=stops&&(p*(S.v/4.9))%1<.18)path(c,20,function(q){return[x-30+q*60,yy-22+Math.sin(q*14)*6]},'#bf5af2',3)}}
    tx(c,'수은 기체',300,190,22,GR);
    if(S.level){pnl(c,830,20,260,190);ln(c,880,170,1040,170,'#8fa3bd',5);ln(c,880,70,1040,70,'#8fa3bd',5);arr(c,960,164,960,76,YE,4);tx(c,'4.9 eV',1010,128,26,YE);tx(c,'수은 원자의 칸',960,48,22,LG);tx(c,'처음 칸',960,200,20,GR)}
    var kx=VX+S.v/16*VW;ln(c,VX,262,VX+VW,262,'#48566a',10);dot(c,kx,262,22,WH);tx(c,'가속 전압 '+S.v.toFixed(1)+' V (끌어요)',560,240,26,YE);
    arr(c,VX,VY,VX+VW+30,VY,GR,4);arr(c,VX,VY,VX,VY-VH-30,GR,4);tx(c,'통과 전류',VX-10,VY-VH-46,24,LG,'left');tx(c,'가속 전압(V) →',VX+VW,VY+62,24,GR,'right');
    Object.keys(S.pts).forEach(function(k){var p=fhPt(+k);dot(c,p[0],p[1],6,GN)});
    var seen=Object.keys(S.pts).map(Number);[4.9,9.8,14.7].forEach(function(m){if(seen.some(function(q){return q>m+.4})){tx(c,String(m),VX+m/16*VW,VY+32,24,YE);c.setLineDash([6,8]);ln(c,VX+m/16*VW,VY,VX+m/16*VW,VY-VH,'#6b5b12',2);c.setLineDash([])}});
    tx(c,'0',VX,VY+32,22,GR);tx(c,'16',VX+VW,VY+32,22,GR);
    note(c,'교육용 모의실험 (대표값)')},
  done:function(S){return !S.sweep&&Object.keys(S.pts).some(function(k){return +k>10.5})}});

/* 3-11 · 고체와 기체 */
lab('sc-qk11',{init:function(){return {cur:null,got:{}}},
  act:function(a,S){S.cur=a;S.got[a]=1},
  draw:function(c,S,t){
    pnl(c,30,30,1060,300,'#05070a');var i,j;
    if(S.cur==='one')dot(c,560,180,44,'#ff9ac0');
    else if(S.cur==='far')for(i=0;i<9;i++)dot(c,130+i*105+Math.sin(t*2+i)*14,100+(i*71%170)+Math.cos(t*1.7+i)*12,26,'#ff9ac0');
    else if(S.cur==='near')for(i=0;i<14;i++)for(j=0;j<5;j++)dot(c,240+i*48+(j%2)*24+Math.sin(t*8+i*j)*2,88+j*46,26,'#ff9ac0');
    else tx(c,'원자가 어떻게 모여 있을까?',560,190,30,GR);
    tx(c,'나오는 빛',60,390,28,WH,'left');band(c,80,420,960,200);var L=[656,486,434,410];
    if(S.cur==='one'||S.cur==='far')lines(c,L,80,420,960,200,8);
    else if(S.cur==='near'){c.globalAlpha=.55;rainbow(c,80,420,960,200);c.globalAlpha=1;L.forEach(function(l){var x=SPX(l,80,960),g=c.createLinearGradient(x-90,0,x+90,0),col=wcol(l);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(Math.max(80,x-90),420,Math.min(180,1040-Math.max(80,x-90)),200)})}
    else tx(c,'?',560,540,50,GR);
    axisNu(c,80,660,960);note(c,'단순화한 그림')},
  done:function(S){return S.got.near&&(S.got.one||S.got.far)}});

/* 3-12 · 카드 3장 */
lab('sc-qk12',{init:function(){return {c1:0,c2:0,c3:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    [['c1','확인된 것',['원자에는 에너지 칸이 있다','칸 차이 = hν 인 빛'],GN],['c2','바뀐 것',['전자가 정해진 궤도를','돈다는 그림'],OR],['c3','남은 질문',['칸은 왜 생길까?','(다음 시간)'],YE]].forEach(function(r,i){
      var x=40+i*355,on=S[r[0]];pnl(c,x,120,330,520,on?'#12253a':'#0f1824');if(on)ringR(c,x,120,330,520,r[3]);tx(c,r[1],x+165,200,36,on?r[3]:GR);
      if(!on){tx(c,'?',x+165,420,70,GR);return}
      var cx=x+165,cy=345;
      if(i===0)for(var n=0;n<4;n++)ln(c,cx-80,cy+70-[0,70,110,135][n],cx+80,cy+70-[0,70,110,135][n],'#8fa3bd',5);
      if(i===1){dot(c,cx,cy,18,'#ff6b5a');ringC(c,cx,cy,70,'#48566a',3);dot(c,cx+70*Math.cos(t),cy+70*Math.sin(t),11,BL);ln(c,cx-90,cy-90,cx+90,cy+90,RD,8);ln(c,cx+90,cy-90,cx-90,cy+90,RD,8)}
      if(i===2)tx(c,'?',cx,cy+40,120,YE);
      tx(c,r[2][0],cx,520,26,WH);tx(c,r[2][1],cx,564,26,WH)});
    note(c,'')},
  done:function(S){return S.c1&&S.c2&&S.c3}});

/* 3-13 · 줄과 원자 */
function mode(c,x0,x1,y,n,t){path(c,60,function(p){return[x0+p*(x1-x0),y-46*Math.sin(n*Math.PI*p)*Math.cos(t*(1+n*.7))]},BL,5);box(c,x0-7,y-30,14,60,GR,3);box(c,x1-7,y-30,14,60,GR,3)}
lab('sc-qk13',{init:function(){return {string:0,atom:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    pnl(c,30,40,520,640);tx(c,'양 끝이 고정된 줄',290,96,32,WH);
    if(S.string){[1,2,3].forEach(function(n){mode(c,110,470,120+n*150,n,t);tx(c,n+'번',65,129+n*150,24,LG)})}else tx(c,'?',290,400,70,GR);
    pnl(c,570,40,520,640);tx(c,'원자의 에너지 칸',830,96,32,WH);
    if(S.atom){[0,200,300,360,398].forEach(function(h,i){ln(c,660,600-h,1000,600-h,'#8fa3bd',5);if(i<3)tx(c,(i+1)+'번',625,609-h,24,LG)})}else tx(c,'?',830,400,70,GR);
    if(S.string&&S.atom)tx(c,'정해진 것만 가능한 까닭이 비슷할까?',560,735,34,YE);
    note(c,'')},
  done:function(S){return S.string&&S.atom}});

/* 내 말로 설명 */
lab('sc-qm3',{init:function(){return {a:0,b:0,c:0}},
  act:function(a,S){S[a]=1},
  draw:function(c,S,t){
    tx(c,'원자는 왜 몇 가지 색의 빛만 낼까?',560,62,30,YE);
    [['a','① 칸','원자의 에너지는','정해진 칸만 가능해요.'],['b','② 빛','칸이 바뀔 때','에너지 차이만큼의 hν 빛이 나와요.'],['c','③ 원소마다','원소마다 칸의 높이가 달라서','선의 무늬가 달라요.']].forEach(function(r,k){var y=100+k*210,on=S[r[0]];pnl(c,40,y,1040,190,on?'#12253a':'#0f1824');
      tx(c,r[1],64,y+52,32,on?BL:GR,'left');
      if(on){tx(c,r[2],64,y+112,30,WH,'left');tx(c,r[3],64,y+156,30,WH,'left')}else tx(c,'내 말로 먼저 설명해 봐요',64,y+122,26,GR,'left')});
    note(c,'예시와 내 말을 비교해 보세요')},
  done:function(S){return S.a&&S.b&&S.c}});

/* 확인 문제 그림 */
function qpic(id,f){var sc=document.getElementById(id);if(!sc)return;var c=hi(sc.querySelector('canvas.qpic'),640,560);
  function d(){c.clearRect(0,0,640,560);box(c,0,0,640,560,'#0b1119',16);f(c);tx(c,'모형 그림',320,540,22,GR)}d();reg(id,{enter:d})}
qpic('sc-qq1',function(c){tube(c,170,150,300,'#ff9ac0',0);prism(c,320,280,50);band(c,70,370,500,100);tx(c,'?',320,440,44,GR);tx(c,'묽은 기체의 빛',320,60,30,LG)});
qpic('sc-qq2',function(c){[0,220,310,360].forEach(function(h){ln(c,170,470-h,470,470-h,'#8fa3bd',5)});arr(c,250,110,250,470,WH,5);arr(c,390,160,390,250,WH,5);tx(c,'칸 차이',320,60,30,LG)});
qpic('sc-qq3',function(c){band(c,60,200,520,160);rainbow(c,60,200,520,160);dark(c,[656,589,486,434],60,200,520,160);tx(c,'태양빛',320,60,30,LG)});

/* 표지: 불꽃과 네온관 (원소 이름·숫자는 그리지 않음) */
function flame(c,x,y,col,inner,t,k){function tongue(s,colr,a){var f=Math.sin(t*6+k)*14,g=Math.sin(t*9+k*2)*10;c.globalAlpha=a;c.fillStyle=colr;c.beginPath();c.moveTo(x-70*s,y);c.bezierCurveTo(x-105*s,y-110*s,x-20*s+g,y-150*s,x+f*s,y-300*s);c.bezierCurveTo(x+30*s+g,y-170*s,x+110*s,y-100*s,x+70*s,y);c.closePath();c.fill()}
  var gl=c.createRadialGradient(x,y-120,10,x,y-120,240);gl.addColorStop(0,col);gl.addColorStop(1,'rgba(0,0,0,0)');c.globalAlpha=.22;c.fillStyle=gl;c.fillRect(x-240,y-360,480,480);
  tongue(1,col,.75);tongue(.68,col,.95);tongue(.34,inner,.95);c.globalAlpha=1;box(c,x-38,y,76,96,'#3a3a3c',8);box(c,x-60,y+96,120,18,'#2c2c2e',6)}
function cover(c,t){
  var g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#0a0f1a');g.addColorStop(1,'#050608');c.fillStyle=g;c.fillRect(0,0,1920,1080);
  flame(c,1070,600,'#ffcc1a','#fff3b0',t,0);flame(c,1370,600,'#19c9a0','#c8fff0',t,2);flame(c,1670,600,'#e8343c','#ffd0c0',t,4);
  tube(c,1000,110,360,'#ff6a3d',t);tube(c,1420,110,360,'#8a6bff',t+1.3)}
/* 정리 카드 */
var END=[
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);[[656,486,434,410],[668,588,501,447],[616,589,569]].forEach(function(L,i){var y=40+i*86;band(c,30,y,412,62);lines(c,L,30,y,412,62,6)})},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);var y=[260,150,85,45];y.forEach(function(v){ln(c,60,v,300,v,'#8fa3bd',4)});var p=(t%2)/2,ey=p<.3?y[2]+(y[1]-y[2])*p/.3:y[1];dot(c,180,ey-13,13,BL);if(p>.3){var q=(p-.3)/.7;path(c,40,function(u){return[200+u*80+q*130,y[1]-40+Math.sin(u*16)*10]},'#ff453a',4)}tx(c,'hν',390,70,34,YE)},
 function(c,w,h,t){box(c,0,0,w,h,'#0b1119',12);ln(c,40,260,440,260,GR,3);ln(c,40,260,40,30,GR,3);var p=Math.min(1,(t%5)/3.5);path(c,200,function(u){var v=u*p*16;return[40+v/16*400,260-fh(v)*220]},GN,4)}];
(function(){
  function anim(id,fn){var rf=0,t0=0;function lp(ts){if(!t0)t0=ts;fn((ts-t0)/1000);rf=requestAnimationFrame(lp)}
    reg(id,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
  var cc=hi(document.getElementById('coverCv'),1920,1080);anim('sc-cover',function(t){cover(cc,t)});
  var ec=$$('#sc-end canvas.endc'),cs=ec.map(function(e){return hi(e,472,300)});
  anim('sc-end',function(t){cs.forEach(function(c,i){END[i](c,472,300,t)})});
})();
/* 쉽게 보기 카드의 작은 움직임 */
(function(){
  var F={k2:function(c,t){prism(c,45,48,28);lines(c,[656,588,486,434],75,22,90,52,5)},
    k3:function(c,t){band(c,14,28,144,36);lines(c,EL[N3b[Math.floor(t)%4]][1],14,28,144,36,4)},
    k4:function(c,t){band(c,14,28,144,36);rainbow(c,14,28,144,36);dark(c,[656,589,486],14,28,144,36)},
    k5:function(c,t){var r=34*(1-((t*.3)%1));dot(c,85,46,8,'#ff6b5a');dot(c,85+(r+9)*Math.cos(t*6),46+(r+9)*Math.sin(t*6),6,BL)},
    k6:function(c,t){[20,75,110,132,145].forEach(function(x,i){box(c,x,26,5,40,i<=Math.floor(t*2)%5?YE:'#2c3a4d',2)})},
    k7:function(c,t){[80,48,30,20].forEach(function(y){ln(c,40,y,130,y,'#8fa3bd',3)});dot(c,85,[80,48,30,20][Math.floor(t)%4]-8,7,BL)},
    k8:function(c,t){var b=(t%3)>1.5;arr(c,50,b?14:44,50,80,b?'#bf5af2':RD,5);ln(c,25,80,80,80,GR,3);ln(c,25,b?14:44,80,b?14:44,GR,3);path(c,30,function(u){return[95+u*65,46+Math.sin(u*(b?26:12)+t*6)*14]},b?'#bf5af2':RD,3)},
    k9:function(c,t){band(c,14,28,144,36);rainbow(c,14,28,144,36);if(Math.floor(t)%2)dark(c,[656,486,434],14,28,144,36)},
    k10:function(c,t){var p=(t*.5)%1;dot(c,20+p*120,46,9,BL);dot(c,90,46,16,p>.6?'#bf5af2':'#48566a')},
    k11:function(c,t){var n=(t%3)>1.5?5:2;for(var i=0;i<n;i++)dot(c,n>2?60+i*16:50+i*70,46,11,'#ff9ac0')},
    k12:function(c,t){tx(c,'○',45,62,44,GN);tx(c,'✕',90,62,40,OR);tx(c,'?',135,62,44,YE)},
    k13:function(c,t){path(c,40,function(u){return[30+u*110,46-28*Math.sin((1+Math.floor(t/2)%3)*Math.PI*u)*Math.cos(t*4)]},BL,3)}};
  Object.keys(F).forEach(function(k){TIPFX1['sc-q'+k]=F[k]});
})();
