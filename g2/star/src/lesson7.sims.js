/* 별과 우주 7차시 「팽창하는 우주」 · 장면 그림과 실험 연결
   실험: sr7-core.js 의 SR7.createBalloon · createView (글씨·하늘은 SR1).
   과학 약속: 표지와 도입에는 거리 변화의 답(먼 것일수록 많이)을 그리지 않는다. 은하 그림 크기는 늘 같다. 특별한 중심을 그리지 않는다.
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

bindLab('sc-bal','#blCv','#blLog','#blRe',function(){return SR7.createBalloon()});
bindLab('sc-view','#vwCv','#vwLog','#vwRe',function(){return SR7.createView()});
}catch(e){console.error(e)}

try{
var TAU=6.283185,P=SR1,Q=SR7,T=P.T,bx=P.box,lg=P.lg,disc=P.disc,ln=P.line;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function sky(c,W,H,seed){c.drawImage(P.sky(W,H,seed,false),0,0)}
function ridge(c,W,H,base,amp,col,seed){var q=P.rnd(seed),px=-60,py=base;c.beginPath();c.moveTo(-60,H);c.lineTo(px,py);while(px<W+60){var nx=px+150+q()*170,ny=base-q()*amp;c.quadraticCurveTo((px+nx)/2,Math.min(py,ny)-amp*.35,nx,ny);px=nx;py=ny}c.lineTo(px,H);c.closePath();c.fillStyle=col;c.fill()}


function arr(c,x1,y1,x2,y2,col,w){var a=Math.atan2(y2-y1,x2-x1),h=w*2.6;ln(c,x1,y1,x2-Math.cos(a)*h*.8,y2-Math.sin(a)*h*.8,col,w);c.fillStyle=col;c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-Math.cos(a-.45)*h,y2-Math.sin(a-.45)*h);c.lineTo(x2-Math.cos(a+.45)*h,y2-Math.sin(a+.45)*h);c.fill()}
function tagb(c,s,x,y,w,col){bx(c,x-w/2,y,w,58,12,'rgba(5,10,18,.94)',col,3);T(c,s,x,y+40,col,30,'center',900,w-20)}
var FAR=[[150,130,62,0],[560,90,40,1],[930,170,54,3],[300,370,44,2],[760,330,70,1],[1010,520,38,0],[120,600,50,3],[500,570,58,0],[840,660,42,2],[350,200,26,3],[660,200,24,2],[940,370,28,1]];

concept('sc-look','#lkCv',function(c,W,H,s,t){
  sky(c,W,H,91);
  FAR.forEach(function(g,i){Q.galaxy(c,g[0]+4*Math.sin(t*.3+i),g[1]+3*Math.cos(t*.25+i),g[2],g[3])});
  if(s>=1){c.beginPath();c.arc(300,370,66+3*Math.sin(t*3),0,TAU);c.strokeStyle='#ffd60a';c.lineWidth=5;c.stroke();tagb(c,'우리은하',300,446,180,'#ffd60a')}
  if(s>=2)tagb(c,'먼 은하들은 서로 멀어지고 있어요',700,430,560,'#9fd3ff');
  if(s>=3)tagb(c,'왜 그럴까?',560,20,260,'#7cf29a');
});

/* 개념 1: 한 줄에 놓인 은하 — 처음과 나중 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  sky(c,W,H,93);
  if(s<2){FAR.forEach(function(g){Q.galaxy(c,g[0],g[1],g[2],g[3])});
    if(s>=1){c.beginPath();c.arc(500,570,82,0,TAU);c.strokeStyle='#ffd60a';c.lineWidth=5;c.stroke();tagb(c,'우리은하',500,656,190,'#ffd60a');
      [[150,130,62],[930,170,54],[760,330,70]].forEach(function(g){c.beginPath();c.arc(g[0],g[1],g[2]+8+3*Math.sin(t*3),0,TAU);c.setLineDash([9,9]);c.strokeStyle='#9fd3ff';c.lineWidth=4;c.stroke();c.setLineDash([])});
      tagb(c,ok(1)?'외부 은하':'( ① )',760,420,220,'#9fd3ff')}
    return}
  var u=Math.min(1,(t%5)/3),k=1+u*.6,x0=110,d=[0,190,380],y1=170,y2=470;
  T(c,'처음',40,70,'#cfe0ff',34,'left',900);T(c,'시간이 지난 뒤',40,370,'#cfe0ff',34,'left',900);
  ['가','나','다'].forEach(function(n,i){Q.galaxy(c,x0+d[i],y1,52,i);T(c,n,x0+d[i],y1+90,'#fff',34,'center',900);Q.galaxy(c,x0+d[i]*k,y2,52,i);T(c,n,x0+d[i]*k,y2+90,'#fff',34,'center',900);
    if(i){c.beginPath();c.arc(x0+d[i],y2,30,0,TAU);c.setLineDash([5,6]);c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=3;c.stroke();c.setLineDash([])}});
  if(s>=3&&u>.15){[1,2].forEach(function(i){var y=y2+(i===1?130:200),a=x0+d[i],b=x0+d[i]*k;ln(c,a,y-18,a,y+18,'#fff',3);arr(c,a,y,b,y,i===1?'#7cf29a':'#ff9ac2',8);T(c,'가–'+(i===1?'나':'다')+' 늘어난 거리',b+18,y+11,i===1?'#7cf29a':'#ff9ac2',28,'left',900,1100-b-20)})}
  else if(u>.15){bx(c,330,650,460,70,14,'rgba(5,10,18,.94)','#9fd3ff',3);T(c,ok(2)?'우주가 팽창해요':'우주가 ( ② )해요',560,698,'#9fd3ff',34,'center',900,440)}
});

/* 개념 2: 풍선 모형 읽기 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  sky(c,W,H,95);
  var cx=430,cy=360,R=s>=3?230+55*Math.sin(t*.9):285;
  Q.balloon(c,cx,cy,R,26,-1);
  if(s>=1){c.beginPath();c.arc(cx,cy,R+4,0,TAU);c.strokeStyle=s===1?'#ffd60a':'rgba(255,214,10,.45)';c.lineWidth=8;c.stroke();tagb(c,ok(3)?'표면 = 우주':'( ③ ) = 우주',920,120,310,'#ffd60a');tagb(c,'붙임딱지 = 은하',920,200,310,'#fff')}
  if(s===2){c.save();c.setLineDash([12,10]);c.beginPath();c.arc(cx,cy,R*.6,0,TAU);c.strokeStyle='#fff';c.lineWidth=4;c.stroke();c.restore();bx(c,cx-190,cy+50,380,66,12,'rgba(5,10,18,.94)','#ffb4a8',3);T(c,'✕ 속 공간은 우주가 아님',cx,cy+94,'#ffb4a8',30,'center',900,360)}
  if(s>=3)tagb(c,ok(4)?'특별한 중심 없음':'특별한 ( ④ ) 없음',920,360,310,'#9fd3ff');
  if(s>=4){Q.ST.forEach(function(v){var p=Q.onBall(v.v,cx,cy,R);c.beginPath();c.arc(p[0],p[1],36,0,TAU);c.strokeStyle='#7cf29a';c.lineWidth=5;c.stroke()});tagb(c,'딱지 크기는 그대로',920,440,310,'#7cf29a')}
});

/* 개념 3: 과거 · 폭발이 아님 · 예외 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  sky(c,W,H,97);
  var G=[[0,0],[1,0],[2,0],[.5,1],[1.5,1],[0,2],[1,2],[2,2]];
  function patch(cx,cy,g){G.forEach(function(p,i){Q.galaxy(c,cx+(p[0]-1)*g,cy+(p[1]-1)*g,30,i%4)})}
  if(s<4){
    bx(c,24,70,420,420,18,'rgba(20,34,58,.55)','#41587a',2);bx(c,470,30,626,500,18,'rgba(20,34,58,.55)','#41587a',2);
    patch(234,280,s>=1?92:150);patch(783,280,178);
    T(c,'과거',234,540,'#ffd60a',36,'center',900);T(c,'지금',783,580,'#fff',36,'center',900);
    if(s>=1)arr(c,800,640,230,640,'#ffd60a',10),T(c,'시간을 거꾸로',520,702,'#ffd60a',32,'center',900);
    if(s>=2)tagb(c,'약 138억 년 전에 시작',234,590,400,'#9fd3ff');
    if(s>=3)tagb(c,'공간 자체가 모든 곳에서 넓어져요',783,690,600,'#ffb4a8');
  }else{
    var u=(t%5)/5,a=250+u*90,b=870-u*90;
    Q.galaxy(c,a,360,150,0);Q.galaxy(c,b,360,170,1);
    arr(c,a+90,360,a+180,360,'#7cf29a',10);arr(c,b-100,360,b-190,360,'#7cf29a',10);
    T(c,'우리은하',a,560,'#fff',34,'center',900);T(c,'안드로메다은하',b,560,'#fff',34,'center',900,300);
    tagb(c,'중력으로 묶여 서로 다가가요',560,90,520,'#7cf29a');
    T(c,'거리와 빠르기는 크게 과장했어요',560,720,'#cfe0ff',26,'center',800);
  }
});

/* 표지: 천문대와 먼 은하들 (멀어짐은 그리지 않음) */
COVER=function(c,W,H,t){
  if(!COVER.bg){var cv=document.createElement('canvas');cv.width=W;cv.height=H;var g=cv.getContext('2d');sky(g,W,H,99);COVER.bg=cv}
  c.drawImage(COVER.bg,0,0);
  [[1180,190,90,0],[1560,130,60,1],[1760,380,100,3],[1350,440,130,1],[1060,480,48,2],[1640,590,44,0],[1220,640,34,3],[860,90,34,1]].forEach(function(g,i){c.save();c.translate(g[0],g[1]);c.rotate(Math.sin(t*.12+i)*.12);c.globalAlpha=.85+.15*Math.sin(t*.8+i*2);Q.galaxy(c,0,0,g[2],g[3]);c.restore()});
  var q=P.rnd(23),i;for(i=0;i<40;i++){var x=880+q()*1000,y=40+q()*600;disc(c,x,y,1.4+1.8*Math.abs(Math.sin(t*(.4+q())+i)),'rgba(255,255,255,.8)')}
  ridge(c,W,H,810,80,'#111d36',41);ridge(c,W,H,880,50,'#070f20',43);
  c.fillStyle='#050a16';c.fillRect(0,920,W,H-920);
  c.save();c.translate(1500,752);
  c.fillStyle=lg(c,-90,0,90,0,[[0,'#3a4760'],[.5,'#9fb0cc'],[1,'#2b3750']]);c.fillRect(-90,0,180,96);
  c.beginPath();c.arc(0,4,104,Math.PI,0);c.closePath();c.fillStyle=lg(c,-104,-100,104,0,[[0,'#eef3fc'],[.55,'#9aabc8'],[1,'#44526e']]);c.fill();
  c.save();c.beginPath();c.arc(0,4,104,Math.PI,0);c.clip();c.rotate(.42+.03*Math.sin(t*.3));c.fillStyle='#0b1326';c.fillRect(-15,-112,30,112);c.restore();
  c.fillStyle='#0b1326';c.fillRect(-15,52,30,44);
  c.restore();
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(2,4,10,.7)'],[.4,'rgba(2,4,10,.3)'],[.6,'rgba(2,4,10,0)']]);c.fillRect(0,0,W,H);
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#152238'],[1,'#070c14']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var k=1+.45*((t%4)/4),H0={x:248,y:120};[[-1,-.5],[1,-.45],[-.7,.55],[.75,.6],[0,0]].forEach(function(p,i){Q.galaxy(c,H0.x+p[0]*135*k,H0.y+p[1]*115*k,30,i%4)});T(c,'은하 사이가 멀어져요',248,282,'#fff',30,'center',900,470)},
  function(c,w,h,t){endBg(c,w,h);Q.balloon(c,248,118,82+18*Math.sin(t*1.4),17,-1);T(c,'표면 = 우주 · 딱지 = 은하',248,286,'#ffd60a',28,'center',900,470)},
  function(c,w,h,t){endBg(c,w,h);var u=(t%4)/4;[[115,55],[381,125]].forEach(function(v,n){[[-1,-1],[1,-1],[-1,1],[1,1],[0,0]].forEach(function(p,i){Q.galaxy(c,v[0]+(n?0:0)+p[0]*v[1]*.62,118+p[1]*v[1]*.5,22,i%4)})});T(c,'과거',115,240,'#ffd60a',30,'center',900);T(c,'지금',381,240,'#fff',30,'center',900);arr(c,208,118,268,118,'rgba(255,255,255,.85)',6);T(c,'과거에는 더 가까웠어요',248,286,'#9fd3ff',28,'center',900,470)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(2,function(c,w,h,t){EndFx.flow(c,[[0.418*w,0.390*h],[0.536*w,0.390*h]],t,1.6,'#ffffff');var k=EndFx.k(t,2,2);if(k===0){EndFx.box(c,0.105*w,0.216*h,0.253*w,0.321*h,t)}if(k===1){EndFx.box(c,0.565*w,0.118*h,0.397*w,0.544*h,t,'#ffffff')}});
