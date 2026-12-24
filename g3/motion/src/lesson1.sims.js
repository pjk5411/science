/* 운동과 에너지 1차시 「속력이 일정한 물체의 운동」 · 장면 그림과 실험 연결
   실험: mv1-core.js 의 MV1.createBelt · createPlot · createDrive (그림 도구도 MV1).
   과학 약속: 표지·도입에는 화살표나 수치를 그리지 않는다. 힘 화살표(실선)와 운동 방향(점선)은 다르게 그린다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.12):n)+'px'}))}});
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
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-belt','#beCv','#beLog','#beRe',function(){return MV1.createBelt()});
bindLab('sc-plot','#plCv','#plLog','#plRe',function(){return MV1.createPlot()});
bindLab('sc-drive','#drCv','#drLog','#drRe',function(){return MV1.createDrive()});
}catch(e){console.error(e)}

try{
var M=MV1,T=M.T,bx=M.box,lg=M.lg,disc=M.disc,ln=M.ln,TAU=6.283185;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function tagb(c,s,x,y,w,col,px){bx(c,x-w/2,y,w,62,12,'rgba(5,10,18,.95)',col,3);T(c,s,x,y+43,col,px||32,'center',900,w-24)}
function dash(c,x1,y1,x2,y2,col){var a=Math.atan2(y2-y1,x2-x1);ln(c,x1,y1,x2-Math.cos(a)*16,y2-Math.sin(a)*16,col,7,[18,12]);M.head(c,x2,y2,a,24,col)}
function arr(c,x1,y1,x2,y2,col,w){var a=Math.atan2(y2-y1,x2-x1),h=w*2.4;ln(c,x1,y1,x2-Math.cos(a)*h*.7,y2-Math.sin(a)*h*.7,col,w);M.head(c,x2,y2,a,h,col)}

/* 도입: 1초마다 도미노를 세우는 자동차 (x0 에서 v px/s) */
function dominoRun(c,t,x0,x1,y,v,k,showCount){
  var T0=(x1-x0)/v,u=t%(T0+2),tt=Math.min(u,T0),x=x0+v*tt,i;
  for(i=0;i<=Math.floor(tt);i++)M.domino(c,x0+v*i,y,k);
  M.car(c,x+170*k,y+2,k*1.15,v*tt);
  return {t:tt,n:Math.floor(tt)+1,x0:x0,v:v};
}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  M.hall(c,W,H,520);
  var r=dominoRun(c,t,70,850,640,150,1.5),i;
  tagb(c,'시간 '+Math.floor(r.t)+' 초',180,40,280,'#fff');
  if(s>=2)for(i=1;i<r.n;i++){var a=70+150*(i-1),b=70+150*i;ln(c,a,668,b,668,'#ffd60a',5);ln(c,a,656,a,680,'#ffd60a',5);ln(c,b,656,b,680,'#ffd60a',5);T(c,'같음',(a+b)/2,716,'#ffd60a',28,'center',900,130)}
  if(s>=3)tagb(c,'어떤 운동일까?',720,40,380,'#7cf29a');
});

/* 개념 1 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  M.hall(c,W,H,440);
  var v=190,u=Math.min(4,t%5.5),x0=200,i;
  ln(c,60,620,1080,620,'#e8f0ff',4);
  for(i=0;i<=4;i++){ln(c,x0+v*i,606,x0+v*i,634,'#fff',4);T(c,(i*2)+' m',x0+v*i,672,'#fff',30,'center',900)}
  for(i=0;i<=Math.floor(u);i++){c.save();c.globalAlpha=.3;M.car(c,x0+v*i,618,1.2,v*i);c.restore();T(c,i+'초',x0+v*i-60,484,'#9fd3ff',32,'center',900)}
  M.car(c,x0+v*u,618,1.2,v*u);
  if(s>=1)tagb(c,'속력 = 이동 거리 ÷ 걸린 시간',560,40,640,'#ffd60a',36);
  if(s>=2)for(i=0;i<Math.floor(u);i++){var a=x0+v*i,b=a+v;ln(c,a+8,706,b-8,706,'#9fd3ff',6);T(c,'1초에 2 m',(a+b)/2,744,'#9fd3ff',28,'center',900,170)}
  if(s>=3)tagb(c,(ok(1)?'등속':'( ① )')+' 운동 · 2 m/s',560,130,460,'#7cf29a',36);
});

/* 개념 2: 시간–이동 거리 그래프 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  var R={x:150,y:120,w:800,h:420},g=M.graph(c,R,{xm:4,ym:10,xs:1,ys:2,xl:'시간 (s)',yl:'이동 거리 (m)',px:30}),i;
  var u=s<=1?Math.min(4,t*1.3):4;
  ln(c,g.X(0),g.Y(0),g.X(u),g.Y(2*u),'#64d2ff',8);
  for(i=0;i<=Math.floor(u);i++)disc(c,g.X(i),g.Y(2*i),11,'#fff');
  T(c,'가',g.X(4)+28,g.Y(8)+12,'#64d2ff',36,'center',900);
  if(s===2)[[1,2,'#ffd60a'],[2,4,'#ffb4a8'],[3,6,'#7cf29a']].forEach(function(p,n){if(t<n*.9)return;ln(c,g.X(p[0]),g.Y(0),g.X(p[0]),g.Y(p[1]),p[2],5,[10,8]);ln(c,g.X(0),g.Y(p[1]),g.X(p[0]),g.Y(p[1]),p[2],5,[10,8]);T(c,p[0]+'초 → '+p[1]+' m',g.X(p[0])+16,g.Y(p[1])+46,p[2],30,'left',900)});
  if(s>=3){ln(c,g.X(0),g.Y(0),g.X(4),g.Y(4),'#ff9ac2',8,[18,10]);T(c,'나',g.X(4)+28,g.Y(4)+12,'#ff9ac2',36,'center',900);
    if(s===3)[[1,2,4,'#64d2ff','1초에 2 m'],[2,2,3,'#ff9ac2','1초에 1 m']].forEach(function(p){ln(c,g.X(p[0]),g.Y(p[1]),g.X(p[0]+1),g.Y(p[1]),'#fff',5);ln(c,g.X(p[0]+1),g.Y(p[1]),g.X(p[0]+1),g.Y(p[2]),'#fff',5);T(c,p[4],g.X(p[0]+1)+16,g.Y((p[1]+p[2])/2)+22,p[3],30,'left',900)})}
  if(s>=4){var k=(t%5)/4;k=Math.min(1,k);disc(c,g.X(4*k),g.Y(8*k),18,'#ffd60a');
    ln(c,150,700,950,700,'#aeb9cc',6);M.car(c,300+600*k,700,1,600*k);T(c,'실제 길: 평평한 직선',560,744,'#7cf29a',30,'center',900)}
  else if(s>=1)T(c,s>=3&&ok(3)?'기울기 = 속력':s>=2?(ok(2)?'이동 거리 ∝ 시간 (비례)':'시간과 거리의 관계는 ( ② )'):'원점에서 시작하는 곧은 선',560,700,'#ffd60a',36,'center',900,900);
});

/* 개념 3: 시간–속력 그래프 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  var R={x:150,y:110,w:800,h:390},g=M.graph(c,R,{xm:4,ym:4,xs:1,ys:1,xl:'시간 (s)',yl:'속력 (m/s)',px:30});
  var k=Math.min(3,t%4.6);
  if(s>=2){c.fillStyle='rgba(100,210,255,.32)';c.fillRect(g.X(0),g.Y(2),g.X(k)-g.X(0),g.Y(0)-g.Y(2));
    T(c,(ok(4)?'넓이':'( ④ )')+' = 2 m/s × 3 s = 6 m',g.X(1.5),g.Y(1)+12,'#fff',34,'center',900,g.X(3)-g.X(0)-20)}
  if(s>=1)ln(c,g.X(0),g.Y(2),g.X(4),g.Y(2),'#64d2ff',9);
  if(s>=3){ln(c,g.X(0),g.Y(0),g.X(4),g.Y(0),'#ffb4a8',9);T(c,'속력 0: 정지',g.X(4)-10,g.Y(0)-20,'#ffb4a8',32,'right',900);T(c,'속력 2 m/s: 움직이는 중',g.X(4)-10,g.Y(2)-20,'#64d2ff',32,'right',900)}
  var u=t%5;ln(c,60,690,1070,690,'#aeb9cc',6);M.car(c,200+170*u,690,1.1,170*u);
  if(s>=3){M.car(c,1060,750,.55,0);T(c,'멈춘 차',970,740,'#ffb4a8',28,'right',900)}
});

/* 개념 4: 생활 속 예 · 벨트 위 가방의 힘 */
function escal(c,x,y,t){var i,o=(t*34)%52;for(i=-1;i<7;i++){var sx=x+i*52+o,sy=y-i*30-o*30/52;if(sx<x-10||sx>x+300)continue;bx(c,sx,sy,54,18,3,'#8b96a8','#2b3342',2);ln(c,sx+52,sy+2,sx+52,sy+30,'#4b5566',5)}ln(c,x,y-80,x+300,y-253,'#2b3342',16);ln(c,x,y-80,x+300,y-253,'#9fb0c8',5,[24,14])}
function mono(c,x,y,t){var u=(t*70)%520-200;bx(c,x-10,y,450,22,6,'#7d8899');[60,330].forEach(function(d){bx(c,x+d,y+22,34,90,4,'#59616f')});c.save();c.beginPath();c.rect(x-10,y-140,450,170);c.clip();var cx=x+u+90;bx(c,cx,y-92,220,92,30,lg(c,0,y-92,0,y,[[0,'#f4f7fb'],[1,'#8fa6c6']]),'#2b3342',3);for(var i=0;i<4;i++)bx(c,cx+22+i*47,y-72,36,32,7,'#24466b');ln(c,cx+8,y-24,cx+212,y-24,'#e8533a',8);c.restore()}
function lift(c,x,y,t){ln(c,x,y-40,x+440,y-180,'#2b3342',6);[x+20,x+420].forEach(function(px){ln(c,px,y-40-(px-x)*140/440,px,y+60,'#7d8899',10)});for(var i=0;i<3;i++){var u=((t*.09)+i/3)%1,px=x+20+400*u,py=y-40-(px-x)*140/440;ln(c,px,py,px,py+62,'#c9d2de',5);bx(c,px-34,py+62,68,12,5,'#e8533a');ln(c,px-30,py+62,px-30,py+36,'#c9d2de',5);ln(c,px-34,py+92,px+34,py+92,'#c9d2de',4)}}
concept('sc-c4','#c4Cv',function(c,W,H,s,t){
  if(s<3){
    [[20,20,'무빙워크'],[570,20,'에스컬레이터'],[20,390,'모노레일'],[570,390,'스키 리프트']].forEach(function(p){bx(c,p[0],p[1],530,350,16,'#15283f','#3b557a',2);T(c,p[2],p[0]+26,p[1]+48,'#ffd60a',34,'left',900)});
    M.conveyor(c,50,520,200,(t*60));M.suitcase(c,180+((t*60)%290),200,.8);
    escal(c,690,330,t);mono(c,70,590,t);lift(c,620,640,t);
    if(s>=2)tagb(c,'출발·정지 때는 속력이 변해요',560,346,520,'#9fd3ff',30);
  }else{
    M.hall(c,W,H,560);var off=t*90,x=640;
    M.conveyor(c,60,1060,500,off);M.suitcase(c,x,500,1.6);
    var mx=x-112,my=500-136;
    /* 작용점: 중력은 가방의 가운데, 떠받치는 힘은 벨트와 닿는 면. 길이는 같게 */
    arr(c,mx-14,my,mx-14,my+220,'#ffd60a',10);arr(c,mx+14,500,mx+14,500-220,'#7cf29a',10);disc(c,mx-14,my,10,'#fff');disc(c,mx+14,500,10,'#fff');
    tagb(c,'떠받치는 힘',mx-190,150,260,'#7cf29a');tagb(c,'중력',mx-120,566,150,'#ffd60a');
    bx(c,766,262,208,140,12,'rgba(5,10,18,.94)','#64d2ff',3);dash(c,780,330,960,330,'#64d2ff');T(c,'운동 방향',870,296,'#64d2ff',32,'center',900);T(c,'(힘 아님)',870,384,'#64d2ff',28,'center',800);
    tagb(c,'두 힘의 크기가 같아 알짜힘 0',560,660,560,'#fff',32);
  }
});

/* 표지: 1초마다 도미노를 세우는 장난감 자동차 (화살표·수치 없음) */
COVER=function(c,W,H,t){
  if(!COVER.bg){var cv=document.createElement('canvas');cv.width=W;cv.height=H;var g=cv.getContext('2d');
    g.fillStyle=lg(g,0,0,0,640,[[0,'#0d1b31'],[1,'#27466c']]);g.fillRect(0,0,W,640);
    [1040,1330,1620].forEach(function(x){bx(g,x,110,250,360,14,lg(g,0,110,0,470,[[0,'#355f92'],[.65,'#8db7dc'],[1,'#dcebf4']]),'#15243c',10);ln(g,x+125,110,x+125,470,'#15243c',8);ln(g,x,280,x+250,280,'#15243c',8)});
    g.fillStyle=lg(g,0,640,0,H,[[0,'#8a6844'],[1,'#3a2a1c']]);g.fillRect(0,640,W,H-640);
    for(var i=0;i<12;i++){var y=640+i*i*3.3+i*8;ln(g,0,y,W,y,'rgba(40,24,12,.35)',2)}
    COVER.bg=cv}
  c.drawImage(COVER.bg,0,0);
  var x0=150,v=190,u=t%10.5,tt=Math.min(u,8),i,x=x0+v*tt;
  for(i=0;i<=Math.floor(tt);i++){var a=Math.min(1,(tt-i)*5);M.domino(c,x0+v*i,700,1.55-.35*(1-a))}
  M.car(c,x+260,702,1.6,v*tt);
  /* 초시계: 1초에 한 바퀴 */
  c.save();c.translate(1760,590);bx(c,-9,-100,18,24,4,'#c9d2de');disc(c,0,0,80,'#c9d2de');disc(c,0,0,68,'#f8fafc');
  for(i=0;i<10;i++){var q=i*TAU/10;ln(c,Math.sin(q)*55,-Math.cos(q)*55,Math.sin(q)*64,-Math.cos(q)*64,'#33415c',4)}
  var p=(tt%1)*TAU;ln(c,0,0,Math.sin(p)*54,-Math.cos(p)*54,'#d63b2f',6);disc(c,0,0,9,'#33415c');c.restore();
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(3,8,16,.6)'],[.45,'rgba(3,8,16,.15)'],[.6,'rgba(3,8,16,0)']]);c.fillRect(0,0,W,600);
};

function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#152238'],[1,'#070c14']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var u=Math.min(4,t%5),i;for(i=0;i<=Math.floor(u);i++)M.domino(c,60+95*i,200,1);M.car(c,60+95*u+130,202,.8,95*u);T(c,'1초마다 같은 거리',248,278,'#fff',32,'center',900,470)},
  function(c,w,h,t){endBg(c,w,h);var g=M.graph(c,{x:80,y:86,w:320,h:114},{xm:4,ym:8,xs:1,ys:2,yn:4,xl:'시간 (s)',yl:'이동 거리 (m)',px:22}),u=Math.min(4,t%5);ln(c,g.X(0),g.Y(0),g.X(u),g.Y(2*u),'#64d2ff',7);ln(c,g.X(0),g.Y(0),g.X(u),g.Y(u),'#ff9ac2',7,[12,8]);T(c,'가파를수록 빨라요',248,292,'#fff',28,'center',900,470)},
  function(c,w,h,t){endBg(c,w,h);var g=M.graph(c,{x:80,y:86,w:320,h:114},{xm:4,ym:4,xs:1,ys:1,yn:2,xl:'시간 (s)',yl:'속력 (m/s)',px:22}),u=Math.min(4,t%5);c.fillStyle='rgba(100,210,255,.35)';c.fillRect(g.X(0),g.Y(2),g.X(u)-g.X(0),g.Y(0)-g.Y(2));ln(c,g.X(0),g.Y(2),g.X(4),g.Y(2),'#64d2ff',7);T(c,'색칠한 곳 = 이동 거리',248,292,'#fff',28,'center',900,470)}
];

/* 확인 문제의 그래프 (SVG) */
function gsvg(id,ym,ys,yl,lines){
  var el=$('#sv-'+id);if(!el)return;var X=function(t){return 120+t*135},Y=function(v){return 265-v/ym*215},s='',i,v;
  var tx=function(x,y,t,a,col){return '<text x="'+x+'" y="'+y+'" fill="'+(col||'#fff')+'" font-size="28" font-weight="800" text-anchor="'+(a||'middle')+'">'+t+'</text>'};
  var L=function(a,b,c,d,col,w,da){return '<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" stroke="'+col+'" stroke-width="'+w+'"'+(da?' stroke-dasharray="'+da+'"':'')+'/>'};
  for(i=1;i<=4;i++){s+=L(X(i),Y(ym),X(i),265,'rgba(160,190,225,.3)',2)+tx(X(i),298,i)}
  for(v=ys;v<=ym;v+=ys){s+=L(120,Y(v),X(4),Y(v),'rgba(160,190,225,.3)',2)+tx(106,Y(v)+10,v,'end')}
  s+=L(120,265,700,265,'#e8f0ff',4)+L(120,265,120,30,'#e8f0ff',4)+tx(106,298,'0','end')+tx(720,328,'시간(s)','end','#cfe0ff')+tx(70,26,yl,'start','#cfe0ff');
  lines.forEach(function(l){s+=L(X(0),Y(l[0]),X(4),Y(l[1]),l[2],7,l[4])+(l[3]?tx(X(4)+34,Y(l[1])+10,l[3],'middle',l[2]):'')});
  el.innerHTML=s;
}
gsvg('q-dist',10,2,'이동 거리(m)',[[0,8,'#64d2ff','가'],[0,4,'#ff9ac2','나','16 10']]);
gsvg('q-speed',4,1,'속력(m/s)',[[3,3,'#64d2ff','']]);
gsvg('q-flat',8,2,'이동 거리(m)',[[4,4,'#64d2ff','']]);
}catch(e){console.error(e)}
runScenes();
