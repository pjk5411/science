/* 지권의 변화 3차시 「화성암」 · 장면 그림과 실험 연결
   실험: cr3-core.js 의 CR3.createCool (식는 빠르기와 결정) · CR3.createDeep (마그마가 식는 곳) · CR3.createClass (화성암 나누기)
   과학 약속: 표지·도입·예상 화면에는 결정 크기와 식는 곳의 관계를 그리지 않는다. 맨틀·지각은 고체, 마그마는 일부만 녹은 덩어리로 그림.
   색은 광물에 따라, 결정 크기는 식는 빠르기에 따라 다름. 깊이·시간·결정 크기는 과장이라 밝힌다. 분류는 현무암·유문암·반려암·화강암만.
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
bindLab('sc-cool','#coolCv','#coolLog','#coolRe',function(){return CR3.createCool()});
bindLab('sc-deep','#deepCv','#deepLog','#deepRe',function(){return CR3.createDeep()});
bindLab('sc-class','#clsCv','#clsLog','#clsRe',function(){return CR3.createClass()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,hs=CR3.hs,rock=CR3.rock,GROW=CR3.growth;
function cl1(v,a,b){return Math.max(a,Math.min(b,v))}
var ROCK={basalt:{pores:true,n:'현무암'},gabbro:{n:'반려암'},rhyolite:{n:'유문암'},granite:{n:'화강암'}};
function R3(c,k,x,y,r,o){o=o||{};rock(c,x,y,r,k,{pores:o.pores!=null?o.pores:ROCK[k].pores,seed:o.seed||(k.length*3+2),shadow:o.shadow})}
function concept3(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();backdrop(c,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function backdrop(c,W,H){var g=c.createRadialGradient(W*.45,H*.3,40,W*.5,H*.55,W*.8);g.addColorStop(0,'#26374f');g.addColorStop(1,'#0a111b');c.fillStyle=g;c.fillRect(0,0,W,H)}
function wood(c,y,W,H){CRA.table(c,0,y,W,H-y);var g=c.createLinearGradient(0,y,0,H);g.addColorStop(0,'rgba(0,0,0,.05)');g.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=g;c.fillRect(0,y,W,H-y);c.fillStyle='rgba(255,230,190,.35)';c.fillRect(0,y,W,3)}
function pointer(c,x0,y0,x1,y1){c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();dot(c,x1,y1,8,'#fff');dot(c,x1,y1,4,'#e0245e')}
/* 지금 설명하는 부분만 밝게: 나머지를 어둡게 덮고 노란 테두리 */
function spot(c,t,holes,col){c.save();c.beginPath();c.rect(0,0,1120,760);holes.forEach(function(h){c.roundRect(h[0],h[1],h[2],h[3],28)});c.fillStyle='rgba(3,7,13,.62)';c.fill('evenodd');
  c.strokeStyle=col||'#ffd60a';c.lineWidth=5;c.globalAlpha=.65+.35*Math.sin(t*3);holes.forEach(function(h){c.beginPath();c.roundRect(h[0],h[1],h[2],h[3],28);c.stroke()});c.restore()}
/* 땅속 단면: 지표 gy */
function ground(c,W,H,gy,t){CRA.sky(c,0,0,W,gy,t);CRA.cloud(c,150+(t*4)%40,gy*.36,.5,3);CRA.cloud(c,880+(t*3)%40,gy*.28,.42,5);CR3.crust(c,0,gy,W,H-gy);
  var hg=c.createLinearGradient(0,gy,0,H);hg.addColorStop(0,'rgba(0,0,0,0)');hg.addColorStop(1,'rgba(255,90,20,.3)');c.fillStyle=hg;c.fillRect(0,gy,W,H-gy);CR3.grass(c,0,gy,W,4)}
function pipe(c,x0,y0,x1,y1){c.save();c.beginPath();c.moveTo(x0-7,y0);c.bezierCurveTo(x0-20,y0+90,x1-24,y1-110,x1-18,y1);c.lineTo(x1+18,y1);c.bezierCurveTo(x1+8,y1-110,x0+4,y0+90,x0+7,y0);c.closePath();c.clip();c.drawImage(CR3.magmaTex(),Math.min(x0,x1)-60,y0,Math.abs(x1-x0)+120,y1-y0);c.fillStyle='rgba(60,10,4,.3)';c.fillRect(0,y0,1120,y1-y0);c.restore()}
/* 암석으로 굳은 덩어리 */
function solid(c,x,y,rx,ry,type,a){c.save();c.globalAlpha=a==null?1:a;CR3.blob(c,x,y,rx,ry,0,2);c.clip();c.drawImage(CR3.flat(type,false,10,380,220,2.2),x-rx*1.15,y-ry*1.2,rx*2.3,ry*2.4);var g=c.createRadialGradient(x-rx*.3,y-ry*.4,6,x,y,rx*1.15);g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(1,'rgba(0,0,0,.5)');c.fillStyle=g;c.fillRect(x-rx*1.3,y-ry*1.3,rx*2.6,ry*2.6);c.restore()}
/* 지표를 흐르는 용암 (화산 비탈 → 들판) */
function lavaFlow(c,x,gy,h,t){c.save();c.beginPath();c.moveTo(x+8,gy-h+4);c.bezierCurveTo(x+44,gy-h*.55,x+70,gy-24,x+130,gy-12);c.quadraticCurveTo(x+180,gy-30,x+240,gy-18);c.quadraticCurveTo(x+300,gy-22,x+314,gy+5);c.quadraticCurveTo(x+200,gy+18,x+108,gy+6);c.bezierCurveTo(x+60,gy-30,x+30,gy-h*.55,x-6,gy-h+8);c.closePath();c.clip();c.drawImage(CR3.magmaTex(),x-60+(t*10)%40,gy-h-20,440,h+50);c.fillStyle='rgba(30,12,8,.25)';c.fillRect(x-20,gy-h-10,360,h+30);c.restore()}

/* ---------- 도입: 두 암석 ---------- */
function twoRocks(c,t){wood(c,520,1120,760);R3(c,'basalt',300,430,185,{seed:21});R3(c,'granite',820,430,185,{seed:9})}
concept3('sc-magma','#mgCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  if(s===1){twoRocks(c,t);tag(c,'제주도 바닷가의 검은 돌',300,150,'#fff',34,'rgba(27,38,52,.95)');tag(c,'산의 밝은 바위',820,150,'#fff',34,'rgba(27,38,52,.95)');tag(c,'색과 알갱이가 어떻게 다른가요?',560,706,'#ffd60a',34)}
  else if(s===4){twoRocks(c,t);tag(c,'둘 다 화성암',560,110,'#7cf29a',40,'rgba(27,38,52,.95)');label(c,'?',560,330,'#ffd60a',190,'center',900);tag(c,'그런데 왜 이렇게 다를까요?',560,706,'#ffd60a',36)}
  else{var gy=200;ground(c,W,H,gy,t);CR3.mound(c,330,gy-150,520,156,t,false);
    var p=s===3?cl1((t%8)/5.5,0,1):0;pipe(c,330,gy-110,450,540);
    CR3.magma(c,470,570,215,105,t,{hot:1-p*.9,seed:3});
    if(s===2){var nm=ok(1)?'마그마':'?';tag(c,'암석이 녹은 뜨거운 물질 = '+nm,780,400,'#ffd35e',32,'rgba(20,14,10,.95)');pointer(c,700,425,575,525);tag(c,'지하 깊은 곳',950,716,'#ffd2c4',28)}
    else{solid(c,470,570,218,107,'granite',p);tag(c,p<.99?'식어 가요… (아주 긴 시간)':'식어 굳은 암석 = 화성암',560,64,'#ffd60a',36,'rgba(20,14,10,.95)');if(p>.99)tag(c,'화성암',470,580,'#fff',40,'rgba(27,38,52,.95)');tag(c,'지하 깊은 곳',950,716,'#ffd2c4',28)}}
});

/* ---------- 개념 · 결정이 자라요 ---------- */
var gF=GROW(260,300,41),gS=GROW(13,300,77);
function disc(c,g,x,y,r,p){c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.arc(x+8,y+12,r+8,0,TAU);c.fill();c.drawImage(g.paint(p),x-r,y-r,2*r,2*r);CR3.ring(c,x,y,r)}
concept3('sc-cgrain','#cgCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st),u=(t%9)/9;
  if(s===1){disc(c,gS,560,400,255,.04+.08*(.5-.5*Math.cos(t)));tag(c,'아주 작은 결정 씨앗이 생겨요',560,76,'#ffd60a',36);tag(c,'녹은 물질 (위에서 본 모습, 크게)',560,718,'#fff',30)}
  else if(s===2){disc(c,gF,290,400,240,cl1(u*3.2,0,1));disc(c,gS,830,400,240,0);tag(c,'빨리 식으면',290,90,'#9fd3ff',36);label(c,'?',830,440,'#8fa4bd',120,'center',900);tag(c,'많은 씨앗 → 작은 결정',290,718,'#ffd60a',32);spot(c,t,[[22,36,536,712]],'#9fd3ff')}
  else if(s===3){var u3=(t%10)/10;disc(c,gF,290,400,240,cl1(u3*3.2,0,1));disc(c,gS,830,400,240,cl1(u3*1.25,0,1));tag(c,'빨리 식으면',290,90,'#9fd3ff',36);tag(c,'천천히 식으면',830,90,'#ffb4a8',36);tag(c,'씨앗이 많아요 · 작아요',290,718,'#fff',30);tag(c,'씨앗이 적어요 · 커요',830,718,'#fff',30);spot(c,t,[[562,36,536,712]],'#ffb4a8')}
  else{wood(c,560,W,H);tag(c,ok(2)?'결정의 크기는 식는 빠르기에 따라 달라요':'마그마의 광물 결정도 마찬가지예요',560,66,'#ffd60a',36);
    R3(c,'basalt',290,450,175,{pores:false,seed:4});R3(c,'gabbro',830,450,175,{seed:4});CR3.lens(c,290,235,118,'basalt',{seed:9});CR3.ring(c,290,235,120);CR3.lens(c,830,235,118,'gabbro',{seed:9});CR3.ring(c,830,235,120);
    tag(c,'빨리 식음 · 작은 결정',290,640,'#9fd3ff',32);tag(c,'천천히 식음 · 큰 결정',830,640,'#ffb4a8',32);tag(c,'둘 다 어두운색 광물이 많은 암석',560,718,'#fff',28)}
});

/* ---------- 개념 · 화산암과 심성암 ---------- */
concept3('sc-cplace','#cpCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st),gy=250;
  if(s<=3){ground(c,W,H,gy,t);CR3.mound(c,240,gy-145,460,150,t,false);pipe(c,240,gy-112,350,640);CR3.magma(c,370,668,230,72,t,{seed:6});lavaFlow(c,240,gy,118,t);
    R3(c,'basalt',690,140,82,{seed:21});R3(c,'rhyolite',920,140,82,{seed:8});pointer(c,610,180,470,gy-10);
    tag(c,(ok(3)?'화산암 · ':'')+'빨리 식어 결정이 작아요',800,44,'#9fd3ff',30,'rgba(16,26,40,.95)');
    tag(c,'현무암',690,232,'#fff',27,'rgba(27,38,52,.95)');tag(c,'유문암',920,232,'#fff',27,'rgba(27,38,52,.95)');
    tag(c,'지표 부근',1006,gy+52,'#ffe9cf',28);
    if(s>=2){R3(c,'gabbro',740,620,88,{seed:4});R3(c,'granite',965,620,88,{seed:9});tag(c,'반려암',740,724,'#fff',27,'rgba(27,38,52,.95)');tag(c,'화강암',965,724,'#fff',27,'rgba(27,38,52,.95)');tag(c,(ok(4)?'심성암 · ':'')+'천천히 식어 결정이 커요',830,500,'#ffb4a8',28,'rgba(40,14,10,.95)');pointer(c,650,640,590,662);tag(c,'지하 깊은 곳',130,514,'#ffd2c4',28)}
    if(s===3){var p=cl1((t%6)/3.6,0,1);CR3.magma(c,470,440,125,62,t*.5,{hot:1-p*.9,seed:2});solid(c,470,440,127,63,'granite',p);tag(c,p<.99?'분출 없이 땅속에서…':'땅속에서 식어도 화성암',470,352,'#7cf29a',30,'rgba(16,30,22,.95)')}
    if(s===1)spot(c,t,[[8,8,1104,344]],'#9fd3ff');else if(s===2)spot(c,t,[[8,466,1104,286]],'#ffb4a8');else spot(c,t,[[244,306,452,222]],'#7cf29a')}
  else{wood(c,560,W,H);tag(c,'현무암의 구멍',560,70,'#ffd60a',36);R3(c,'basalt',290,430,205,{seed:21});R3(c,'basalt',835,430,205,{pores:false,seed:6});
    for(var i=0;i<9;i++){var u=(t*.35+hs(i))%1,bx=170+i*30,by=300-u*170;c.strokeStyle='rgba(230,240,255,'+(1-u)+')';c.fillStyle='rgba(220,235,255,'+(.25*(1-u))+')';c.lineWidth=3;c.beginPath();c.arc(bx,by,7+u*14,0,TAU);c.fill();c.stroke()}
    tag(c,'가스가 빠진 자리가 구멍',290,660,'#fff',32);tag(c,'구멍이 없는 현무암',835,660,'#fff',32);tag(c,'둘 다 현무암',560,722,'#7cf29a',32)}
});

/* ---------- 개념 · 색과 결정 크기 ---------- */
function min3(c,key,x,y,r){CR2.lump(c,x,y,r,key,CR2.seed(key));tag(c,CR2.M[key].n,x,y+r+52,'#fff',30,'rgba(27,38,52,.95)')}
concept3('sc-cclass','#ccCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  if(s===1||s===2){var dk=s===1;wood(c,650,W,H);
    tag(c,dk?'어두운색 광물이 많으면 → 어두운 암석':'밝은색 광물이 많으면 → 밝은 암석',560,62,dk?'#c9dcf0':'#fff3b0',36);
    min3(c,dk?'augite':'quartz',150,230,100);min3(c,dk?'olivine':'feld',395,230,100);
    arrow(c,540,240,650,240,'#ffd60a',10);
    R3(c,dk?'gabbro':'granite',880,245,170,{seed:dk?4:9});tag(c,dk?'반려암':'화강암',880,444,'#fff',32,'rgba(27,38,52,.95)');
    R3(c,dk?'basalt':'rhyolite',560,550,140,{seed:dk?21:8});tag(c,dk?'현무암':'유문암',850,576,'#fff',32,'rgba(27,38,52,.95)');pointer(c,788,566,680,552)}
  else{var cx=[450,886],cy=[252,548];
    rr(c,240,104,420,614,18,'rgba(0,0,0,.34)');rr(c,676,104,420,614,18,'rgba(255,248,216,.09)');
    tag(c,'어두운색',450,72,'#c9dcf0',36);tag(c,'밝은색',886,72,'#fff3b0',36);
    label(c,'결정이',122,cy[0]-10,'#9fd3ff',32,'center',900);label(c,'작다',122,cy[0]+32,'#9fd3ff',32,'center',900);
    label(c,'결정이',122,cy[1]-10,'#ffb4a8',32,'center',900);label(c,'크다',122,cy[1]+32,'#ffb4a8',32,'center',900);
    c.strokeStyle='rgba(255,255,255,.22)';c.lineWidth=3;c.beginPath();c.moveTo(30,420);c.lineTo(1096,420);c.stroke();
    [['basalt',0,0],['rhyolite',1,0],['gabbro',0,1],['granite',1,1]].forEach(function(p){R3(c,p[0],cx[p[1]],cy[p[2]]-18,122,{seed:p[0]==='basalt'?21:p[0]==='granite'?9:p[0]==='gabbro'?4:8});tag(c,ROCK[p[0]].n,cx[p[1]],cy[p[2]]+132,'#fff',32,'rgba(27,38,52,.95)')});
    if(s===3){[[104,'#9fd3ff'],[424,'#ffb4a8']].forEach(function(r,i){c.save();c.strokeStyle=r[1];c.lineWidth=6;c.globalAlpha=.6+.4*Math.sin(t*3+i*3.14);c.beginPath();c.roundRect(20,r[0],1084,i?284:308,24);c.stroke();c.restore()});tag(c,'가로줄마다 결정 크기가 달라요',668,746,'#ffd60a',30,'rgba(20,14,10,.97)')}
    else{spot(c,t,[[240,420,420,298]],'#ffb4a8');tag(c,'어두워도 결정이 크면 천천히 식은 것',730,746,'#ffb4a8',30,'rgba(40,14,10,.97)')}}
});

/* ---------- 풍경 그림 도구: 바다 · 화강암 봉우리 · 숲 ---------- */
function waterImg(w,h){return CRA.pix(w,h,function(px,py,O){var v=py/h,d=1/(v+.09),col=CRA.mix([126,184,220],[14,58,96],Math.pow(v,.55)),n=CRA.f2(px*.006*(1+d*.5),d*9,4),m=CRA.f2(px*.03+7,d*26,3);
    var f=.76+.34*n+.16*m;var hi=CRA.ss(.66,.8,m)*CRA.ss(.45,.65,n);O[0]=col[0]*f+110*hi;O[1]=col[1]*f+120*hi;O[2]=col[2]*f+125*hi})}
var WATER=null;function water(c,x,y,w,h){if(!WATER)WATER=waterImg(1120,460);c.drawImage(WATER,x,y,w,h)}
function mountain(c,t){c.save();c.scale(760/460,760/460);CRA.scene(c,t,{wind:false,flowers:false});c.restore()}
/* 지하에서 식어 만들어진 화강암 덩어리의 윤곽 */
function bodyPath(c){c.moveTo(40,800);c.bezierCurveTo(90,640,150,600,210,500);c.bezierCurveTo(260,330,330,290,390,300);c.bezierCurveTo(450,310,455,400,500,400);c.bezierCurveTo(545,390,560,230,650,225);c.bezierCurveTo(745,225,765,390,805,420);c.bezierCurveTo(850,440,860,350,920,350);c.bezierCurveTo(990,355,1010,540,1040,600);c.bezierCurveTo(1060,660,1090,700,1100,800);c.closePath()}
function body(c){c.beginPath();bodyPath(c)}
function graniteBody(c,sun){c.save();body(c);c.clip();c.drawImage(CR3.flat('granite',false,10,900,540,9),0,180,1120,672);
  var g=c.createLinearGradient(150,200,900,760);g.addColorStop(0,'rgba(255,250,235,'+(.28*sun)+')');g.addColorStop(.55,'rgba(255,250,235,0)');g.addColorStop(1,'rgba(10,8,10,.45)');c.fillStyle=g;c.fillRect(0,180,1120,620);c.restore();c.strokeStyle='rgba(60,45,35,.8)';c.lineWidth=4;body(c);c.stroke()}
function surfaceLine(c,top){c.beginPath();for(var j=0;j<=28;j++){var yy=top+22*Math.sin(j*.7)+11*Math.cos(j*1.9);j?c.lineTo(j*40,yy):c.moveTo(0,yy)}}
function erosion(c,t,peel){
  var top=150+470*peel;CRA.sky(c,0,0,1120,760,t);CRA.cloud(c,170+(t*4)%50,96,.55,3);CRA.cloud(c,940+(t*3)%40,84,.45,5);
  c.save();surfaceLine(c,top);c.lineTo(1120,760);c.lineTo(0,760);c.closePath();c.clip();CR3.crust(c,0,90,1120,670);c.restore();
  graniteBody(c,peel);
  c.strokeStyle='#5d8a3f';c.lineWidth=14;c.lineJoin='round';c.save();c.beginPath();c.rect(0,0,1120,760);bodyPath(c);c.clip('evenodd');surfaceLine(c,top);c.stroke();c.restore();
  if(peel<1){c.setLineDash([12,10]);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=3;surfaceLine(c,150);if(peel>.04)c.stroke();c.setLineDash([]);if(peel>.12)tag(c,'처음의 땅 높이 (점선)',930,136,'#fff',26,'rgba(27,38,52,.92)');
    for(var m=0;m<26;m++){var u=(t*.55+hs(m))%1,x=hs(m*3)*1120;dot(c,x+u*30,top-4+u*70,3+6*hs(m*5),'rgba(160,126,92,'+(1-u)+')')}}
}
function island(c,y){var g=c.createLinearGradient(0,y-190,0,y);g.addColorStop(0,'#6b8aa6');g.addColorStop(1,'#3f5f6f');c.fillStyle=g;c.beginPath();c.moveTo(60,y);c.bezierCurveTo(260,y-30,400,y-150,520,y-176);c.quadraticCurveTo(545,y-168,565,y-182);c.quadraticCurveTo(590,y-170,612,y-178);c.bezierCurveTo(760,y-140,880,y-30,1080,y);c.closePath();c.fill();
  c.save();c.clip();for(var i=0;i<420;i++){c.fillStyle=i%2?'rgba(30,60,60,.22)':'rgba(190,210,225,.14)';c.beginPath();c.ellipse(60+hs(i)*1020,y-hs(i*3)*hs(i*3)*180,5+9*hs(i*5),2+3*hs(i*7),0,0,TAU);c.fill()}c.restore()}
function foamRing(c,x,y,r,t,i){for(var k=0;k<46;k++){var a=k/46*TAU,q=1+.18*Math.sin(t*2.2+k*1.3+i);c.fillStyle='rgba(235,248,255,'+(.25+.55*hs(k+i*50))*(.6+.4*Math.sin(t*2+k))+')';c.beginPath();c.ellipse(x+Math.cos(a)*r*1.1*q,y+Math.sin(a)*r*.26*q,3+7*hs(k*3+i),2+3*hs(k*5),0,0,TAU);c.fill()}}
function jeju(c,t){CRA.sky(c,0,0,1120,400,t);CRA.cloud(c,180+(t*4)%50,170,.72,3);CRA.cloud(c,900+(t*3)%40,130,.56,5);island(c,352);water(c,0,350,1120,410);CRA.gull(c,860+Math.sin(t*.5)*30,230,1.3,t,0);CRA.gull(c,250+Math.sin(t*.4+1)*24,260,1,t,1.3);
  [[150,520,105,11],[980,500,100,7],[330,650,165,21],[800,645,150,3],[580,540,62,13],[1060,710,95,5],[560,735,85,17]].forEach(function(p,i){foamRing(c,p[0],p[1]+p[2]*.62,p[2],t,i);rock(c,p[0],p[1],p[2],'basalt',{pores:true,seed:p[3],shadow:false})})}

/* ---------- 개념 · 우리 주변의 화성암 ---------- */
concept3('sc-cwhere','#cwCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  if(s===1){jeju(c,t);tag(c,'제주도 바닷가의 현무암',560,70,'#fff',36,'rgba(27,38,52,.95)')}
  else if(s===3){var peel=cl1((t%9)/6,0,1);erosion(c,t,peel);
    tag(c,peel<.99?'아주 오랜 시간 동안 위의 암석이 깎여요':'지하의 암석이 땅 위로 드러났어요',560,64,'#ffd60a',36,'rgba(20,14,10,.95)');
    if(peel<.45){tag(c,'지하에서 식어 만들어진 암석',650,560,'#fff',30,'rgba(27,38,52,.95)');tag(c,'위를 덮은 암석',195,330,'#ffe9cf',28,'rgba(40,26,16,.95)')}}
  else{mountain(c,t);
    tag(c,s===2?'북한산의 '+(ok(5)?'화강암':'밝은')+' 바위':'지하에서 만들어진 암석을 산에서 봐요',560,62,s===2?'#fff':'#7cf29a',36,'rgba(27,38,52,.95)')}
});

/* ---------- 표지: 화강암 산과 바다, 바닷가의 검은 현무암 (글자·화살표 없음) ---------- */
COVER=function(c,W,H,t){
  var sg=c.createLinearGradient(0,0,0,400);sg.addColorStop(0,'#2a5f9e');sg.addColorStop(1,'#3f7fc0');c.fillStyle=sg;c.fillRect(0,0,W,H);
  CRA.cloud(c,1220+(t*9)%90,170,.62,3);CRA.cloud(c,1700-(t*6)%70,280,.48,5);CRA.cloud(c,900+(t*5)%60,110,.4,9,.9);CRA.gull(c,1460+Math.sin(t*.5)*40,250,1.7,t,0);
  c.save();c.translate(540,390);c.scale(1.5,1.5);CRA.scene(c,t,{wind:false,flowers:false});c.restore();
  c.fillStyle='#d9c59a';c.fillRect(1570,1076,350,4);
  [[1690,905,118,21],[1855,842,78,3],[1600,1015,82,11],[1832,1000,104,7]].forEach(function(p){rock(c,p[0],p[1],p[2],'basalt',{pores:true,seed:p[3]})});
  var sh=c.createLinearGradient(0,0,960,0);sh.addColorStop(0,'rgba(5,10,20,1)');sh.addColorStop(.58,'rgba(5,10,20,.94)');sh.addColorStop(1,'rgba(5,10,20,0)');c.fillStyle=sh;c.fillRect(0,0,960,H);
};

/* ---------- 정리 카드 ---------- */
function endBg(c,w,h){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#223349');g.addColorStop(1,'#0b121c');c.fillStyle=g;c.fillRect(0,0,w,h)}
END=[
 function(c,w,h,t){endBg(c,w,h);CR3.magma(c,118,h/2-22,76,58,t,{seed:3});label(c,'마그마',118,h/2+84,'#fff',25,'center',800);arrow(c,222,h/2-20,272,h/2-20,'#ffd60a',6);R3(c,'granite',386,h/2-24,82,{seed:9});label(c,'화성암',386,h/2+84,'#fff',25,'center',800);label(c,'식어 굳어요',w/2,h-20,'#ffd60a',23,'center',900)},
 function(c,w,h,t){endBg(c,w,h);CR3.lens(c,128,108,80,'basalt',{seed:9});CR3.ring(c,128,108,82);CR3.lens(c,370,108,80,'gabbro',{seed:9});CR3.ring(c,370,108,82);label(c,'빨리 · 화산암',128,226,'#9fd3ff',24,'center',900);label(c,'천천히 · 심성암',370,226,'#ffb4a8',24,'center',900);label(c,'식는 빠르기 → 결정 크기',w/2,h-18,'#ffd60a',23,'center',900)},
 function(c,w,h,t){endBg(c,w,h);[['basalt',0,0],['rhyolite',1,0],['gabbro',0,1],['granite',1,1]].forEach(function(p){var x=76+p[1]*240,y=62+p[2]*116;R3(c,p[0],x,y,48,{seed:p[0]==='basalt'?21:p[0]==='granite'?9:4});label(c,ROCK[p[0]].n,x+106,y+8,'#fff',23,'center',800)});label(c,'들어 있는 광물 → 암석의 색',w/2,h-16,'#ffd60a',22,'center',900)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(1,function(c,w,h,t){var k=EndFx.k(t,2,2);if(k===0){EndFx.ring(c,0.259*w,0.355*h,0.177*w,t,'#9fd0ff')}if(k===1){EndFx.ring(c,0.745*w,0.355*h,0.177*w,t,'#ffb4a8')}});
EndFx.add(2,function(c,w,h,t){var k=EndFx.k(t,4,1.4);if(k===0){EndFx.ring(c,0.143*w,0.195*h,0.105*w,t)}if(k===1){EndFx.ring(c,0.633*w,0.195*h,0.110*w,t)}if(k===2){EndFx.ring(c,0.143*w,0.578*h,0.105*w,t)}if(k===3){EndFx.ring(c,0.633*w,0.578*h,0.110*w,t)}});
