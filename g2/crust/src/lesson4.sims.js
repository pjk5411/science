/* 지권의 변화 4차시 「퇴적암」 · 장면 그림과 실험 연결
   실험: cr4-core.js 의 CR4.createFlow (강물이 바다로) · CR4.createMake (퇴적암 만들기) · CR4.createKind (퇴적암 나누기)
   과학 약속: 퇴적암은 녹지 않고 만들어짐(쌓임 → 다져짐 → 광물 성분이 붙임). 다져질 때 알갱이 수·크기는 그대로, 틈만 줄어듦.
   큰 알갱이는 가까이, 작은 알갱이는 멀리 쌓임. 석회암은 크기로 나누지 않음. 표지·도입·예상 화면에는 답(쌓이는 곳·과정·이름)을 그리지 않음.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 줄인 만큼 그림 속 글자(30px 이하)는 ×1.2 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.2):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:26px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight});
    rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);if(core.down(p[0],p[1])){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  core.draw(c);
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-flow','#flowCv','#flowLog','#flowRe',function(){return CR4.createFlow()});
bindLab('sc-make','#makeCv','#makeLog','#makeRe',function(){return CR4.createMake()});
bindLab('sc-kind','#kindCv','#kindLog','#kindRe',function(){return CR4.createKind()});
}catch(e){console.error(e)}

try{
var TAU=6.28318;
function cl1(v,a,b){return Math.max(a,Math.min(b,v))}
function hs(n){var x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function concept4(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();backdrop(c,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function backdrop(c,W,H){var g=c.createRadialGradient(W*.45,H*.3,40,W*.5,H*.55,W*.8);g.addColorStop(0,'#26374f');g.addColorStop(1,'#0a111b');c.fillStyle=g;c.fillRect(0,0,W,H)}
function wood(c,y,W,H){CRA.table(c,0,y,W,H-y);var g=c.createLinearGradient(0,y,0,H);g.addColorStop(0,'rgba(0,0,0,.05)');g.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=g;c.fillRect(0,y,W,H-y);c.fillStyle='rgba(255,230,190,.35)';c.fillRect(0,y,W,3)}
/* 지금 설명하는 부분만 밝게: 나머지를 어둡게 덮고 노란 테두리 */
function spot(c,t,holes,col){c.save();c.beginPath();c.rect(0,0,1120,760);holes.forEach(function(h){c.roundRect(h[0],h[1],h[2],h[3],28)});c.fillStyle='rgba(3,7,13,.62)';c.fill('evenodd');
  c.strokeStyle=col||'#ffd60a';c.lineWidth=5;c.globalAlpha=.65+.35*Math.sin(t*3);holes.forEach(function(h){c.beginPath();c.roundRect(h[0],h[1],h[2],h[3],28);c.stroke()});c.restore()}
function waterImg(w,h){return CRA.pix(w,h,function(px,py,O){var v=py/h,d=1/(v+.09),col=CRA.mix([126,184,220],[14,58,96],Math.pow(v,.55)),n=CRA.f2(px*.006*(1+d*.5),d*9,4),m=CRA.f2(px*.03+7,d*26,3);
    var f=.76+.34*n+.16*m;var hi=CRA.ss(.66,.8,m)*CRA.ss(.45,.65,n);O[0]=col[0]*f+110*hi;O[1]=col[1]*f+120*hi;O[2]=col[2]*f+125*hi})}
var WATER=null;function water(c,x,y,w,h){if(!WATER)WATER=waterImg(1120,460);c.drawImage(WATER,x,y,w,h)}

/* ---------- 바닷가 줄무늬 절벽 (픽셀마다 층·턱 그림자·세로 틈 계산) ---------- */
var CLIFF={};
function cliffImg(w,h){var key=w+'x'+h;if(CLIFF[key])return CLIFF[key];
  var B=[],y=0,i=0;while(y<h+80){var th=(i%5===3?34:11+20*hs(i*3.7))*(h/520);B.push({y0:y,y1:y+th,out:hs(i*5.1),col:[[150,132,112],[104,96,90],[172,150,124],[86,80,78],[128,108,92],[186,168,140],[112,104,100]][(i*3+(i>>2))%7]});y+=th;i++}
  return CLIFF[key]=CRA.pix(w,h,function(px,py,O){
    var tilt=(px/w-.5)*h*.09,v=py+tilt+(CRA.f2(px*.012,py*.004,3)-.5)*h*.05+(CRA.n2(px*.09,py*.02)-.5)*3,k=0,lo=0,hi2=B.length-1;
    while(lo<hi2){var md=(lo+hi2)>>1;if(B[md].y1<v)lo=md+1;else hi2=md}k=lo;var L=B[k],u=cl1((v-L.y0)/(L.y1-L.y0),0,1);
    /* 왼쪽 절벽 끝: 층마다 튀어나온 정도가 달라 들쭉날쭉 */
    var edge=w*.155-L.out*w*.085+(py/h)*(-w*.045)+(CRA.f2(py*.06,k*3.1,3)-.5)*w*.05+Math.pow(Math.max(0,1-py/(h*.16)),2)*w*.3;
    if(px<edge)return false;
    var top=CRA.f2(px*.01+9,1,4)*h*.09+h*.005;if(py<top)return false;
    var lit=1.16-.42*u;if(u<.14)lit=1.34-u*1.3;if(u>.82)lit*=.62+(.99-u)*1.2;
    var face=CRA.f2(px*.018+k*9,py*.03,4),grain=CRA.hash(px,py),crack=CRA.f2(px*.05+CRA.n2(py*.03,k)*2.4,k*7.7,3);
    lit*=.74+.56*face;lit*=.9+.2*grain;if(crack<.265)lit*=.7;
    var joint=CRA.n2(px*.022+CRA.n2(py*.014,3)*3,2.2);if(Math.abs(joint-.5)<.006)lit*=.66;
    if(px-edge<10)lit*=1.25-.02*(px-edge);
    var sh=1-.3*CRA.ss(w*.55,w,px);
    var c=L.col;O[0]=cl1(c[0]*lit*sh*1.04,0,255);O[1]=cl1(c[1]*lit*sh,0,255);O[2]=cl1(c[2]*lit*sh*.96,0,255);
    if(py<top+14+8*CRA.n2(px*.08,5)){var gn=CRA.f2(px*.09,py*.09,3);O[0]=40+60*gn;O[1]=78+84*gn;O[2]=34+30*gn}
  })}
function cliff(c,x,y,w,h){var k=CRA.scl(c),im=cliffImg(Math.round(w*k),Math.round(h*k));c.drawImage(im,x,y,w,h)}
function seaFront(c,x,y,w,h,t,foot){water(c,x,y,w,h);if(foot)for(var i=0;i<foot.length;i++){var f=foot[i];for(var k=0;k<34;k++){c.fillStyle='rgba(235,248,255,'+(.2+.5*hs(k+i*50))*(.6+.4*Math.sin(t*2+k))+')';c.beginPath();c.ellipse(f[0]+(hs(k*3+i)-.5)*f[2],f[1]+(hs(k*7)-.5)*14+Math.sin(t*2+k)*2,4+10*hs(k*3),2+3*hs(k*5),0,0,TAU);c.fill()}}}
function boulders(c,list){list.forEach(function(p,i){CR4.pebble(c,p[0],p[1],p[2],p[3]||i+3,[[112,100,88],[138,122,104],[92,84,78]][i%3])})}
function chaechon(c,x,y,w,h,t){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
  var sg=c.createLinearGradient(0,y,0,y+h*.6);sg.addColorStop(0,'#3a74b0');sg.addColorStop(1,'#bfe0f2');c.fillStyle=sg;c.fillRect(x,y,w,h);
  CRA.cloud(c,x+w*.2+(t*5)%40,y+h*.14,w/1500,3);seaFront(c,x,y+h*.66,w*1,h*.34,t,null);
  cliff(c,x+w*.3,y+h*.14,w*.74,h*.72);
  boulders(c,[[x+w*.38,y+h*.86,w*.045],[x+w*.47,y+h*.88,w*.03],[x+w*.62,y+h*.87,w*.055],[x+w*.82,y+h*.89,w*.04],[x+w*.94,y+h*.86,w*.03]]);
  seaFront(c,x,y+h*.9,w,h*.12,t,[[x+w*.4,y+h*.9,w*.2],[x+w*.7,y+h*.91,w*.3]]);
  CRA.gull(c,x+w*.16+Math.sin(t*.5)*16,y+h*.34,w/900,t,0);c.restore()}

/* ---------- 발자국 바위 ---------- */
function footShape(c){c.beginPath();c.moveTo(0,54);c.bezierCurveTo(-22,52,-30,34,-28,18);c.bezierCurveTo(-42,6,-60,-14,-70,-46);c.bezierCurveTo(-52,-40,-30,-22,-15,-6);c.bezierCurveTo(-15,-32,-11,-58,0,-82);c.bezierCurveTo(11,-58,15,-32,15,-6);c.bezierCurveTo(30,-22,52,-40,70,-46);c.bezierCurveTo(60,-14,42,6,28,18);c.bezierCurveTo(30,34,22,52,0,54);c.closePath()}
function print(c,x,y,s,a,depth){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.globalAlpha=depth==null?1:depth;
  c.save();c.translate(5,6);footShape(c);c.fillStyle='rgba(255,238,214,.6)';c.fill();c.restore();
  c.save();c.translate(-4,-5);footShape(c);c.fillStyle='rgba(14,8,4,.75)';c.fill();c.restore();
  footShape(c);var g=c.createLinearGradient(-40,-60,40,40);g.addColorStop(0,'rgba(34,24,18,.95)');g.addColorStop(1,'rgba(92,72,56,.95)');c.fillStyle=g;c.fill();c.restore()}
function slab(c,x,y,w,h,seed){c.save();c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(x+w/2,y+h+6,w*.52,18,0,0,TAU);c.fill();
  c.beginPath();var i;c.moveTo(x+14,y+6);for(i=1;i<=8;i++)c.lineTo(x+w*i/9,y+(hs(seed+i)-.5)*22);c.lineTo(x+w-4,y+18);c.lineTo(x+w+6,y+h*.6);c.lineTo(x+w-18,y+h);for(i=8;i>=1;i--)c.lineTo(x+w*i/9,y+h+(hs(seed+i*3)-.5)*20);c.lineTo(x+4,y+h-20);c.lineTo(x-6,y+h*.4);c.closePath();c.clip();
  var k=CRA.scl(c),im=CR4.texture('mud',w*k,h*k,3,1.6*k);c.drawImage(im,x-10,y-14,w+20,h+28);c.fillStyle='rgba(170,140,110,.18)';c.fillRect(x-10,y-14,w+20,h+28);
  var g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'rgba(255,240,220,.22)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.45)');c.fillStyle=g;c.fillRect(x-10,y-14,w+20,h+28);c.restore()}
function track(c,x,y,w,h,s){[[.22,.72,-.2],[.5,.36,.1],[.76,.7,-.06]].forEach(function(f){print(c,x+w*f[0],y+h*f[1],s,f[2])})}

/* ---------- 산에서 바다까지: 부서짐 · 옮겨짐 · 쌓임 ---------- */
function journey(c,t){
  CR4.profile(c,t,105);
  var i,u,x,y;
  /* 산에서 부서져 굴러 내리는 조각 */
  for(i=0;i<9;i++){u=(t*.16+i/9)%1;x=40+u*140;y=118+u*u*190+Math.abs(Math.sin(u*22))*-10;if(u<.95)CR4.grainDraw(c,i%3?'s':'g',x,y,i+2)}
  /* 물에 실려 가는 알갱이 */
  for(i=0;i<60;i++){u=(t*.09+hs(i*3))%1;var k=i%10===0?'g':i%2?'s':'m',far=k==='g'?260:k==='s'?500:1000;x=188+u*(far-150);y=CR4.SEA+10+Math.pow(u,k==='g'?1:1.6)*(CR4.floorY(far+40)-CR4.SEA-24);CR4.grainDraw(c,k,x,Math.min(y,CR4.floorY(x)-6),i+5)}
  settled(c,3);
}
/* 쌓인 모습 (교사 개념 장면): n=1 자갈만 … 3 모두 */
function settled(c,n){var i,x,set=[['g',46,206,300],['s',150,320,570],['m',420,610,1096]];
  for(var j=0;j<n;j++){var S=set[j],k=S[0];for(i=0;i<S[1];i++){var u=hs(i*7+j),v=hs(i*11+j*3);x=S[2]+(S[3]-S[2])*(u+v)/2;var hgt=(1-Math.pow(2*(x-S[2])/(S[3]-S[2])-1,2))*(k==='g'?26:k==='s'?20:14)*hs(i*5);CR4.grainDraw(c,k,x,CR4.floorY(x)-hgt-(k==='g'?6:3),i+j*100+1)}}}

/* ---------- 도입 ---------- */
concept4('sc-sed','#sdCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  if(s===1){chaechon(c,24,90,520,590,t);slab(c,586,170,500,440,5);track(c,586,170,500,440,1.1);
    tag(c,'줄무늬 절벽',284,62,'#fff',34,'rgba(27,38,52,.95)');tag(c,'발자국이 남은 바위',836,62,'#fff',34,'rgba(27,38,52,.95)');tag(c,'두 바위는 어떻게 생겼을까요?',560,722,'#ffd60a',34)}
  else if(s===2){journey(c,t);tag(c,'암석이 부서져요',150,48,'#fff',30,'rgba(27,38,52,.95)');tag(c,'물에 실려 옮겨져요',520,190,'#fff',30,'rgba(27,38,52,.95)');tag(c,'낮은 곳에 쌓여요',800,700,'#ffd60a',32,'rgba(20,14,10,.95)');if(ok(1))tag(c,'퇴적물',520,700,'#7cf29a',32,'rgba(16,30,22,.95)')}
  else{wood(c,540,W,H);CR4.rock(c,300,420,170,'cong',{seed:6});CR4.rock(c,820,420,170,'mudstone',{seed:4});
    label(c,'?',560,330,'#ffd60a',190,'center',900);tag(c,'흩어진 알갱이가 어떻게 바위가 될까?',560,96,'#ffd60a',36,'rgba(27,38,52,.95)');tag(c,'모습은 왜 서로 다를까?',560,710,'#fff',34,'rgba(27,38,52,.95)')}
});

/* ---------- 개념 · 쌓이는 곳 ---------- */
concept4('sc-settle','#stCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  if(s<=3){CR4.profile(c,t,105);settled(c,s);
    /* 지금 알갱이가 가라앉는 길 */
    var k=s===1?'g':s===2?'s':'m',tx=[255,445,860][s-1],spd=[.55,.34,.2][s-1];
    for(var i=0;i<7;i++){var u=(t*spd+i/7)%1,x=194+(tx-194)*u+(hs(i)-.5)*40,y=CR4.SEA+8+Math.pow(u,s===1?.8:s===2?1.3:1.9)*(CR4.floorY(x)-CR4.SEA-24);CR4.grainDraw(c,k,x,y,i+9)}
    var R=[[150,268,200,190],[290,300,320,230],[590,380,516,300]][s-1];spot(c,t,[R],['#9fd3ff','#7cf29a','#ffd60a'][s-1]);
    tag(c,['자갈 · 빨리 가라앉아요','모래 · 더 멀리 가요','진흙 · 가장 멀리 가요'][s-1],[330,480,790][s-1],170,'#fff',34,'rgba(20,14,10,.96)');
    tag(c,'강어귀',190,222,'#fff',26,'rgba(27,38,52,.9)');tag(c,'먼 바다',1030,222,'#fff',26,'rgba(27,38,52,.9)')}
  else{wood(c,690,W,H);
    var seq=[['gravel',null],['sand',null],['mud',null],['gravel',null],['sand',null],['mud',null],['sand','rgba(150,60,30,.28)']];
    var n=Math.min(seq.length,1+Math.floor((t%11)/1.1)),bot=672,th=78;
    for(var j=0;j<n;j++){var a=j===n-1?cl1((t%11)/1.1-j,0,1):1;CR4.band(c,300,520,bot-j*th-th*a,bot-j*th,seq[j][0],j+2,{ti:j+2,bi:j+1,amp:5,tint:seq[j][1]})}
    tag(c,'한 자리를 위아래로 잘라 본 모습',560,46,'#fff',34,'rgba(27,38,52,.95)');
    tag(c,'먼저 쌓임',170,650,'#ffe9cf',30,'rgba(27,38,52,.95)');tag(c,'나중에 쌓임',950,bot-n*th+44,'#ffe9cf',30,'rgba(27,38,52,.95)');
    arrow(c,170,600,170,200,'#ffd60a',9);
    tag(c,ok(2)?'층리 · 겹겹이 생긴 줄무늬':'크기가 다른 알갱이가 번갈아 쌓여요',560,732,'#7cf29a',32,'rgba(16,30,22,.95)')}
});

/* ---------- 개념 · 바위가 되기까지 ---------- */
concept4('sc-how','#hwCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  if(s<=3){var X=[200,560,920],Y=390,R=158,names=['① 쌓임','② 다져짐','③ 굳음'];
    [[0,0],[1,0],[1,1]].forEach(function(p,i){CR4.grains(c,X[i],Y,R,'sand',p[0],p[1],t);CR4.ring(c,X[i],Y,R);tag(c,names[i],X[i],614,'#fff',34,'rgba(27,38,52,.95)')});
    arrow(c,364,Y,396,Y,'#ffd60a',9);arrow(c,724,Y,756,Y,'#ffd60a',9);
    for(var a=0;a<3;a++){var ax=500+a*60,d=Math.sin(t*3+a)*4;arrow(c,ax,152+d,ax,214+d,'#ffd60a',8)}
    tag(c,'위에 쌓인 무게',560,126,'#ffd60a',28,'rgba(20,14,10,.95)');
    tag(c,['틈에 물이 많아요','틈이 줄고 물이 빠져요','광물 성분이 알갱이를 붙여요'][s-1],560,698,'#7cf29a',34,'rgba(16,30,22,.95)');
    spot(c,t,[[X[s-1]-175,s===2?96:214,350,s===2?550:432]],['#9fd3ff','#7cf29a','#ffd60a'][s-1])}
  else{wood(c,570,W,H);CR4.rock(c,560,410,240,'sandstone',{seed:7});CR4.lens(c,920,220,132,'sandstone',{seed:7});CR4.ring(c,920,220,132);
    tag(c,'퇴적암',190,190,'#ffd60a',60,'rgba(27,38,52,.95)');tag(c,'쌓임 → 다져짐 → 굳음',560,82,'#fff',36,'rgba(20,14,10,.95)');tag(c,'아주 오랜 시간 · 녹지 않아요',560,710,'#7cf29a',34,'rgba(16,30,22,.95)')}
});

/* ---------- 개념 · 종류 ---------- */
concept4('sc-kinds','#kdCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  var L=[['cong',150,'역암',s>=1],['sandstone',420,'사암',s>=2],['mudstone',690,'이암',ok(3)],['limestone',962,'석회암',ok(4)]];
  wood(c,640,W,H);
  c.setLineDash([14,12]);c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=3;c.beginPath();c.moveTo(826,60);c.lineTo(826,620);c.stroke();c.setLineDash([]);
  L.forEach(function(p,i){var sd=p[0].length+3;CR4.rock(c,p[1],190,100,p[0],{seed:sd});CR4.lens(c,p[1],430,112,p[0],{seed:sd});CR4.ring(c,p[1],430,112);tag(c,p[3]?p[2]:'?',p[1],604,'#fff',38,'rgba(27,38,52,.95)')});
  if(s>=4){for(var k=0;k<20;k++){var u=(t*.8+k*.137)%1,bx=962+((k*37)%100-50)*1.1,by=152+((k*53)%30-15)-u*44;c.strokeStyle='rgba(245,252,255,'+(1-u*.8)+')';c.fillStyle='rgba(220,240,255,.35)';c.lineWidth=2.2;c.beginPath();c.arc(bx,by,3+(k%5)*1.7,0,TAU);c.fill();c.stroke()}tag(c,'묽은 염산에 거품',942,56,'#7cf29a',27,'rgba(16,30,22,.95)')}
  if(s<=4){var hx=L[s-1][1];spot(c,t,[[hx-134,36,268,600]],['#9fd3ff','#7cf29a','#ffd60a','#ffb4a8'][s-1])}
  else{arrow(c,60,690,770,690,'#ffd60a',10);tag(c,'알갱이 크기가 작아져요',415,732,'#ffd60a',32,'rgba(20,14,10,.96)');tag(c,'물질로 구별',962,702,'#ffb4a8',28,'rgba(40,14,10,.96)')}
  if(s<=4)tag(c,'위: 암석 · 아래: 돋보기로 본 모습',415,710,'#fff',28,'rgba(27,38,52,.95)');
});

/* ---------- 개념 · 우리나라 ---------- */
function printStory(c,t,hideNames){
  var u=(t%16)/16,stage=Math.min(3,Math.floor(u*4)),f=u*4-stage;
  var sg=c.createLinearGradient(0,0,0,380);sg.addColorStop(0,'#3a74b0');sg.addColorStop(1,'#bfe0f2');c.fillStyle=sg;c.fillRect(0,0,1120,760);
  CRA.cloud(c,230+(t*5)%50,100,.6,3);CRA.cloud(c,860,70,.45,5);
  var gy=390;
  var cover=stage===0?0:stage===1?cl1(f*1.4,0,1):stage===2?1:1-cl1(f*1.4,0,1);
  CR4.band(c,0,1120,gy,760,'mud',5,{amp:4,s:1.4});
  /* 발자국(옆에서 본 움푹 팬 자리) */
  var dent=function(x){c.beginPath();c.moveTo(x-52,gy-6);c.quadraticCurveTo(x-40,gy+34,x,gy+34);c.quadraticCurveTo(x+40,gy+34,x+52,gy-6);c.closePath()};
  [300,560,820].forEach(function(x,i){dent(x);c.fillStyle=stage===0?'#bfe0f2':'#c9a874';c.fill();if(stage===0&&f<.3&&i===2){}c.strokeStyle='rgba(30,18,8,.8)';c.lineWidth=4;dent(x);c.stroke()});
  if(stage===0){c.fillStyle='rgba(70,140,180,.45)';c.fillRect(0,gy-22,1120,22)}
  if(cover>0){var top=gy-cover*220;CR4.band(c,0,1120,top,gy,'sand',3,{amp:6});if(cover>.45)CR4.band(c,0,1120,top,top+(gy-top)*.4,'mud',8,{amp:6,tint:'rgba(120,80,40,.25)'})}
  if(stage===1&&cover<1)for(var m=0;m<46;m++){var v=(t*.6+hs(m))%1;CR4.grainDraw(c,'s',hs(m*3)*1120,40+v*(gy-cover*220-40),m+2)}
  if(stage===2){for(var a=0;a<5;a++){var ax=200+a*180,d=Math.sin(t*3+a)*5;arrow(c,ax,110+d,ax,160+d,'#ffd60a',9)}}
  if(stage===3)for(var p=0;p<26;p++){var w2=(t*.5+hs(p))%1;CR4.grainDraw(c,'s',hs(p*3)*1120+w2*60,gy-cover*220-w2*90,p+4)}
  /* 오른쪽 위: 위에서 본 발자국 */
  if(stage===0||(stage===3&&cover<.15)){slab(c,808,128,270,190,9);print(c,880,240,.62,-.2);print(c,1000,206,.62,.1);tag(c,'위에서 보면',943,112,'#fff',26,'rgba(27,38,52,.95)')}
  var cap=['① 호숫가의 무른 진흙에 발자국','② 퇴적물이 덮어요','③ 오랜 시간 다져지고 굳어요','④ 위가 깎여 드러나요'][stage];
  tag(c,cap,430,66,'#ffd60a',36,'rgba(20,14,10,.96)');
  for(var i=0;i<4;i++){dot(c,320+i*74,724,i===stage?17:11,i===stage?'#ffd60a':'rgba(255,255,255,.55)')}
}
concept4('sc-korea','#krCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  if(s===1){chaechon(c,0,0,1120,760,t);tag(c,'부안 채석강의 겹겹이 쌓인 암석',420,70,'#fff',34,'rgba(27,38,52,.95)')}
  else if(s===2){CR4.band(c,0,1120,0,760,'mud',9,{amp:2,s:1.8,tint:'rgba(150,120,90,.3)'});
    var g=c.createRadialGradient(420,260,60,560,400,760);g.addColorStop(0,'rgba(255,238,214,.22)');g.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=g;c.fillRect(0,0,1120,760);
    [[170,600,-.28],[330,440,.12],[500,590,-.06],[660,330,.18],[820,470,-.1],[960,230,.2]].forEach(function(f){print(c,f[0],f[1],1.05,f[2])});
    tag(c,'고성 상족암의 공룡 발자국',420,80,'#fff',34,'rgba(27,38,52,.95)')}
  else if(s===3){printStory(c,t)}
  else{wood(c,620,W,H);slab(c,40,190,470,380,5);track(c,40,190,470,380,1);
    CR4.rock(c,840,390,210,'limestone',{seed:5});CR4.shell(c,790,350,58,-.3);CR4.shell(c,900,440,42,.4);
    tag(c,'흔적 (발자국)',275,130,'#fff',34,'rgba(27,38,52,.95)');tag(c,'몸체 (조개 껍데기)',840,130,'#fff',34,'rgba(27,38,52,.95)');
    tag(c,ok(5)?'둘 다 화석이에요':'둘 다 옛 생물이 남긴 것',560,710,'#ffd60a',38,'rgba(20,14,10,.96)')}
});

/* ---------- 표지: 바닷가 줄무늬 절벽 (글자·화살표 없음) ---------- */
COVER=function(c,W,H,t){
  var sg=c.createLinearGradient(0,0,0,760);sg.addColorStop(0,'#1d4f8c');sg.addColorStop(1,'#b9dbef');c.fillStyle=sg;c.fillRect(0,0,W,H);
  CRA.cloud(c,1180+(t*9)%90,150,.62,3);CRA.cloud(c,780+(t*5)%60,110,.4,9,.9);CRA.cloud(c,1780-(t*6)%70,110,.48,5);
  water(c,0,690,W,H-690);
  cliff(c,990,150,960,640);
  boulders(c,[[1050,788,44],[1140,806,26],[1330,792,58],[1500,812,34],[1680,795,66],[1850,806,40]]);
  seaFront(c,0,812,W,H-812,t,[[1070,812,130],[1340,818,220],[1690,822,280]]);
  CRA.gull(c,1000+Math.sin(t*.5)*40,300,1.6,t,0);CRA.gull(c,880+Math.sin(t*.4+1)*30,380,1.1,t,1.3);
  var sh=c.createLinearGradient(0,0,960,0);sh.addColorStop(0,'rgba(5,10,20,1)');sh.addColorStop(.56,'rgba(5,10,20,.93)');sh.addColorStop(1,'rgba(5,10,20,0)');c.fillStyle=sh;c.fillRect(0,0,960,H);
};

/* ---------- 정리 카드 ---------- */
function endBg(c,w,h){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#223349');g.addColorStop(1,'#0b121c');c.fillStyle=g;c.fillRect(0,0,w,h)}
END=[
 function(c,w,h,t){endBg(c,w,h);[[0,0,82],[1,0,248],[1,1,414]].forEach(function(p){CR4.grains(c,p[2],108,70,'sand',p[0],p[1],t);CR4.ring(c,p[2],108,70)});arrow(c,155,108,176,108,'#ffd60a',5);arrow(c,321,108,342,108,'#ffd60a',5);
   label(c,'쌓임',82,224,'#fff',25,'center',800);label(c,'다져짐',248,224,'#fff',25,'center',800);label(c,'붙어 굳음',414,224,'#fff',25,'center',800);label(c,'녹지 않고 만들어져요',w/2,h-20,'#ffd60a',23,'center',900)},
 function(c,w,h,t){endBg(c,w,h);[['sand',null],['mud',null],['gravel',null],['sand','rgba(150,60,30,.3)'],['mud',null]].forEach(function(q,i){CR4.band(c,24,216,30+i*36,66+i*36,q[0],i+2,{ti:i+1,bi:i+2,amp:3,tint:q[1]})});slab(c,272,34,200,170,5);print(c,330,148,.55,-.2);print(c,420,98,.55,.12);
   label(c,'층리',132,248,'#9fd3ff',26,'center',900);label(c,'화석',372,248,'#ffb4a8',26,'center',900);label(c,'퇴적암에 남는 것',w/2,h-18,'#ffd60a',23,'center',900)},
 function(c,w,h,t){endBg(c,w,h);[['cong','역암',68],['sandstone','사암',188],['mudstone','이암',308],['limestone','석회암',432]].forEach(function(p){CR4.rock(c,p[2],106,52,p[0],{seed:p[0].length+3});label(c,p[1],p[2],204,'#fff',25,'center',800)});arrow(c,34,232,338,232,'#ffd60a',5);label(c,'알갱이 작아짐',186,264,'#ffd60a',22,'center',900);label(c,'석회질',432,264,'#ffb4a8',22,'center',900)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(1,function(c,w,h,t){var k=EndFx.k(t,2,2);if(k===0){EndFx.box(c,0.049*w,0.087*h,0.439*w,0.627*h,t)}if(k===1){EndFx.box(c,0.536*w,0.084*h,0.430*w,0.634*h,t,'#ffb4a8')}});
EndFx.add(2,function(c,w,h,t){EndFx.flow(c,[[0.063*w,0.770*h],[0.677*w,0.770*h]],t,3,'#ffffff');var k=EndFx.k(t,4,1);if(k===0){EndFx.ring(c,0.133*w,0.355*h,0.110*w,t)}if(k===1){EndFx.ring(c,0.378*w,0.355*h,0.114*w,t)}if(k===2){EndFx.ring(c,0.622*w,0.355*h,0.105*w,t)}if(k===3){EndFx.ring(c,0.863*w,0.355*h,0.110*w,t)}});
