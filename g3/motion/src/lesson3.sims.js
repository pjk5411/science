/* 운동과 에너지 3차시 「자유 낙하 하는 물체의 운동」 · 장면 그림과 실험 연결
   실험: mv3-core.js 의 MV3.createTube · createDrop · createPlot (그림 도구는 mv1-core.js 의 MV1 과 MV3).
   과학 약속: 힘 화살표(실선)와 속력·운동 방향(점선)은 다르게 그린다. 떨어지는 물체에 「떨어지는 힘」을 그리지 않는다.
   표지·도입에는 화살표나 수치를 그리지 않는다. 그림의 낱말은 빈칸이 열린 뒤에 나온다.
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
bindLab('sc-tube','#tbCv','#tbLog','#tbRe',function(){return MV3.createTube()});
bindLab('sc-drop','#drCv','#drLog','#drRe',function(){return MV3.createDrop()});
bindLab('sc-plot3','#plCv','#plLog','#plRe',function(){return MV3.createPlot()});
}catch(e){console.error(e)}

try{
var M=MV1,F=MV3,T=M.T,bx=M.box,lg=M.lg,disc=M.disc,ln=M.ln,TAU=6.283185,arr=F.arr,ball=F.ball,feather=F.feather;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function tagb(c,s,x,y,w,col,px){bx(c,x-w/2,y,w,62,12,'rgba(5,10,18,.95)',col,3);T(c,s,x,y+43,col,px||32,'center',900,w-24)}

/* 잎 한 장 · 사과 */
function leaf(c,x,y,a,k,col){c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(14,-20,44,-20,62,0);c.bezierCurveTo(44,20,14,20,0,0);c.fill();c.strokeStyle='rgba(10,50,20,.45)';c.lineWidth=2;c.beginPath();c.moveTo(4,0);c.quadraticCurveTo(30,-3,56,0);c.stroke();c.restore()}
function apple(c,x,y,k,a){
  c.save();c.translate(x,y);c.rotate(a||0);c.scale(k,k);
  ln(c,0,-4,5,-26,'#5b3a1c',6);
  var g=c.createRadialGradient(-13,12,4,0,26,42);g.addColorStop(0,'#ff9a80');g.addColorStop(.4,'#e5322c');g.addColorStop(1,'#8e1210');
  c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(14,-12,42,-2,40,22);c.bezierCurveTo(38,48,20,64,8,58);c.quadraticCurveTo(0,54,-8,58);c.bezierCurveTo(-20,64,-38,48,-40,22);c.bezierCurveTo(-42,-2,-14,-12,0,0);c.fill();
  c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(-18,14,6,11,.5,0,TAU);c.fill();
  c.restore();
}
function cluster(c,x,y,r,seed,t){
  var i,cols=['#1f6b33','#2b8441','#3b9d4c','#54b257'];
  for(i=0;i<70;i++){var a=(i*2.39996+seed),d=r*Math.sqrt((i+.5)/70),sw=Math.sin(t*1.1+i+seed)*.07;leaf(c,x+Math.cos(a)*d,y+Math.sin(a)*d*.72,a*1.7+sw,r/150,cols[(i*7+Math.floor(seed))%4])}
}
function branch(c,pts,w){c.strokeStyle='#5a3d24';c.lineCap='round';c.lineWidth=w;c.beginPath();c.moveTo(pts[0],pts[1]);c.quadraticCurveTo(pts[2],pts[3],pts[4],pts[5]);c.stroke();c.strokeStyle='rgba(255,220,170,.22)';c.lineWidth=w*.25;c.beginPath();c.moveTo(pts[0],pts[1]-w*.22);c.quadraticCurveTo(pts[2],pts[3]-w*.22,pts[4],pts[5]-w*.2);c.stroke()}

/* 도입: 가지 끝의 열매 */
concept('sc-look','#lkCv',function(c,W,H,s,t){
  c.fillStyle=lg(c,0,0,0,640,[[0,'#1d5a96'],[1,'#a8d8ee']]);c.fillRect(0,0,W,640);
  c.fillStyle=lg(c,0,640,0,H,[[0,'#5f9b45'],[1,'#2f5a27']]);c.fillRect(0,640,W,H-640);
  branch(c,[1140,150,820,120,470,215],30);branch(c,[760,152,660,90,560,95],16);
  cluster(c,900,100,170,1,t);cluster(c,610,100,110,3,t);cluster(c,1080,160,140,5,t);
  apple(c,472,232,1.5,Math.sin(t*1.5)*.06);leaf(c,480,214,2.7,1.2,'#3b9d4c');
  if(s>=2)tagb(c,'가만히 놓기: 처음 속력 0',250,400,420,'#9fd3ff');
  if(s>=3){tagb(c,'떨어지는 동안 속력은?',760,420,440,'#7cf29a',34);tagb(c,'무거우면 다를까?',760,500,360,'#ffd60a',34)}
});

/* 개념 1: 0.1초 간격의 낙하 (0, 4.9, 19.6, 44.1, 78.4 cm) */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  var P=[0,4.9,19.6,44.1,78.4],X=520,Y0=110,K=7,i,u=(s<=1)?(t%3)/3*6:9;
  ln(c,230,Y0-50,230,Y0+K*78.4+20,'#8ea6c4',4);
  for(i=0;i<=8;i++){var y=Y0+K*i*10;if(y<Y0+K*79){ln(c,214,y,230,y,'#8ea6c4',3);T(c,(i*10)+'',200,y+10,'#cfe0ff',26,'right',800)}}
  T(c,'cm',206,Y0-48,'#cfe0ff',24,'right',800);
  for(i=0;i<5;i++){if(u<i)break;var yy=Y0+K*P[i];ball(c,X,yy,22,'steel');T(c,(i/10).toFixed(1)+' 초',300,yy+10,'#ffd60a',28,'left',900);
    if(s===2||s>=4){var gx=X+(i?38:-38);arr(c,gx,yy,gx,yy+44,'#ffd60a',7);disc(c,gx,yy,5,'#fff')}
    if(s===3&&i){ln(c,X+50,yy-14,X+50,yy-14+i*22,'#64d2ff',7,[9,7]);M.head(c,X+50,yy-8+i*22,1.5708,18,'#64d2ff')}
  }
  if(s===2){bx(c,660,250,420,190,16,'rgba(255,255,255,.07)','#ffd60a',3);arr(c,710,285,710,385,'#ffd60a',10);T(c,'아래 방향 중력',750,330,'#ffd60a',34,'left',900);T(c,'길이가 모두 같아요',750,385,'#fff',30,'left',800)}
  if(s===3){bx(c,660,250,420,190,16,'rgba(255,255,255,.07)','#64d2ff',3);T(c,'점선 = 속력',870,320,'#64d2ff',36,'center',900);T(c,'점점 증가해요',870,385,'#fff',32,'center',800)}
  if(s>=4){bx(c,640,230,450,260,16,'rgba(255,255,255,.07)','#ffb4a8',3);T(c,'작용하는 힘은',865,300,'#fff',32,'center',800);T(c,ok(1)?'중력 하나':'( ① ) 하나',865,370,'#ffd60a',48,'center',900);T(c,'「떨어지는 힘」은 없어요',865,440,'#ffb4a8',32,'center',800,420)}
  if(s===1)T(c,ok(1)?'중력만 받는 운동':'( ① )만 받는 운동',870,330,'#ffd60a',38,'center',900,420);
  T(c,'0.1초마다의 모습',520,H-24,'#8ea6c4',28,'center',800);
});

/* 개념 2: 속력 그래프 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  var g=M.graph(c,{x:150,y:120,w:760,h:470},{xm:4,ym:40,xs:1,ys:10,xl:'시간 (s)',yl:'속력 (m/s)',px:30}),i;
  if(s<1)return;
  var u=s===1?Math.min(4,t*1.5):4;
  ln(c,g.X(0),g.Y(0),g.X(u),g.Y(9.8*u),'#64d2ff',8);
  if(s===2){for(i=0;i<3;i++){ln(c,g.X(i+1),g.Y(9.8*(i+1)),g.X(i+2),g.Y(9.8*(i+1)),'#fff',5);ln(c,g.X(i+2),g.Y(9.8*(i+1)),g.X(i+2),g.Y(9.8*(i+2)),'#ffd60a',7);T(c,ok(2)?'+9.8':'+( ② )',g.X(i+2)+14,g.Y(9.8*(i+1.5))+10,'#ffd60a',30,'left',900)}}
  if(s>=3)for(i=0;i<4;i++){var v=[0,'9.8','19.6','29.4'][i];if(i){disc(c,g.X(i),g.Y(9.8*i),11,'#fff');T(c,v+'',g.X(i)-10,g.Y(9.8*i)-20,'#fff',30,'right',900)}}
  if(s===4){var ry=330-Math.min(1,(t%3)/2.4)*-170,x=1010;c.save();c.translate(x,ry);c.rotate(Math.PI);
    bx(c,-22,-70,44,130,18,lg(c,-22,0,22,0,[[0,'#f4f7fb'],[1,'#8fa6c6']]),'#2b3342',3);c.fillStyle='#e8533a';c.beginPath();c.moveTo(-20,-60);c.quadraticCurveTo(0,-112,20,-60);c.fill();
    [-1,1].forEach(function(d){c.beginPath();c.moveTo(d*20,26);c.lineTo(d*46,70);c.lineTo(d*20,58);c.fill()});c.restore();
    T(c,'떨어지는',x,90,'#ff9ac2',28,'center',900);T(c,'에어 로켓',x,124,'#ff9ac2',28,'center',900)}
  var msg=s===1?'원점에서 올라가는 직선':s===2?(ok(2)?'1초마다 9.8 m/s씩':'1초마다 ( ② ) m/s씩'):s===3?'2배의 시간 → 2배의 속력':'중력만 받으면 같은 직선';
  T(c,msg,560,720,'#ffd60a',36,'center',900,980);
});

/* 개념 3: 질량이 달라도 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  var Y0=110,H1=470,u=Math.min(1,(t%3.2)/1.8),y=Y0+H1*u*u,i,X=[240,560,880];
  if(s>=3&&t>1.8){u=1;y=Y0+H1}
  bx(c,60,40,1000,620,30,'rgba(150,200,240,.07)','#cfe9ff',4);
  bx(c,100,610,920,18,6,'#8b96a8');
  T(c,'진공 중',560,92,'#8ea6c4',28,'center',800);
  [.25,.5,.75].forEach(function(q){if(u>=q){var gy=Y0+H1*q*q;ball(c,X[0],gy,46,'bowl',.2);ball(c,X[1],gy+18,28,'steel',.2);feather(c,X[2],gy+46,.9,0,.25)}});
  ball(c,X[0],y,46,'bowl');ball(c,X[1],y+18,28,'steel');feather(c,X[2],y+46,.9,0);
  ['볼링공 5 kg','쇠구슬 260 g','깃털'].forEach(function(n,k){T(c,n,X[k],700,'#fff',32,'center',900)});
  if(s>=1&&s<3)ln(c,130,y+46,990,y+46,'#7cf29a',4,[12,9]);
  if(s===2)tagb(c,ok(3)?'종류·질량과 관계없어요':'종류·( ③ )과 관계없어요',400,130,440,'#ffd60a');
  if(s>=3){X.forEach(function(x){ln(c,x+80,y-70,x+80,y+22,'#64d2ff',8,[11,8]);M.head(c,x+80,y+34,1.5708,22,'#64d2ff')});tagb(c,'도달할 때 속력(점선)도 같아요',560,130,560,'#7cf29a')}
});

/* 개념 4: 공기 중의 낙하 */
concept('sc-c4','#c4Cv',function(c,W,H,s,t,ok){
  var u=(t%4)/4*1.6,y1=230+320*Math.min(1,(u*u)/1.1),y2=230+320*Math.min(1,u<.4?u*u/1.1:.145+(u-.4)*.55),drag=Math.min(.92,u/.5),i;
  bx(c,30,30,515,700,18,'#122238','#3b557a',3);bx(c,575,30,515,700,18,'#173047','#3b557a',3);
  T(c,'진공',287,84,'#9fd3ff',40,'center',900);T(c,'공기 중',832,84,'#7cf29a',40,'center',900);
  for(i=0;i<60;i++)disc(c,600+(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*465+Math.sin(t*2+i)*5,110+(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*590,4,'rgba(190,220,255,.4)');
  if(s>=3){ /* 낙하산을 단 상자 */
    var py=300+120*((t%4)/4);c.fillStyle=lg(c,0,py-130,0,py-40,[[0,'#ffd08a'],[1,'#e8533a']]);c.beginPath();c.moveTo(912,py-40);c.quadraticCurveTo(920,py-140,992,py-140);c.quadraticCurveTo(1064,py-140,1072,py-40);c.quadraticCurveTo(1045,py-62,1019,py-40);c.quadraticCurveTo(992,py-62,965,py-40);c.quadraticCurveTo(938,py-62,912,py-40);c.fill();
    [912,965,1019,1072].forEach(function(x){ln(c,x,py-40,992,py+40,'#e8f0ff',2)});bx(c,962,py+40,60,52,6,'#c8975d','#5c3b1b',3)}
  feather(c,287,y1+60,1.4,.3);feather(c,760,y2+60,1.4,.3+Math.sin(t*6)*.3);
  var c1=y1-10,c2=y2-10;
  arr(c,287,c1,287,c1+130,'#ffd60a',10);disc(c,287,c1,7,'#fff');
  arr(c,760,c2,760,c2+130,'#ffd60a',10);
  if(s>=1&&drag>.08)arr(c,760,c2,760,c2-130*drag,'#ff9f0a',10);
  disc(c,760,c2,7,'#fff');
  T(c,s>=1&&ok(4)?'중력':'',310,c1+120,'#ffd60a',32,'left',900);
  if(ok(1)||s>=2){T(c,'중력',738,c2+120,'#ffd60a',32,'right',900)}
  if(s>=1)T(c,ok(4)?'공기 저항':'( ④ )',738,Math.max(130,c2-80),'#ff9f0a',32,'right',900);
  T(c,s>=3?'공기 저항 때문에 천천히':s>=2?'공기 저항은 위(운동 반대)':'',832,710,'#fff',30,'center',800,490);
  T(c,'힘 하나',287,710,'#fff',30,'center',800);
});

/* 개념 5: 진공 ≠ 무중력 · 다른 천체 */
concept('sc-c5','#c5Cv',function(c,W,H,s,t,ok){
  if(s<3){
    bx(c,330,50,330,660,80,'rgba(150,200,240,.09)','#cfe9ff',5);
    var u=(t%3)/1.8,y=190+440*Math.min(1,u*u);feather(c,495,y+40,1.3,.35);
    if(s>=2){arr(c,495,y-20,495,y+90,'#ffd60a',10);disc(c,495,y-20,7,'#fff');T(c,'중력',525,y+80,'#ffd60a',32,'left',900)}
    T(c,'공기 0 %',495,110,'#9fd3ff',36,'center',900);
    if(s>=1){tagb(c,'진공 = 공기가 없음',890,250,380,'#9fd3ff');tagb(c,'진공 ≠ 중력 없음',890,340,380,'#ffb4a8')}
    return;
  }
  var tt=t%3.4,P=[['지구',9.8,'#64d2ff','#5b8a4c','9.8'],['화성',3.7,'#ff9a6a','#b0603c','약 3.7'],['달',1.6,'#d6d9e0','#8b8f9a','약 1.6']];
  P.forEach(function(p,i){var x=40+i*355;bx(c,x,30,330,700,18,'#122238','#3b557a',3);T(c,p[0],x+165,86,p[2],42,'center',900);
    var y=150+440*Math.min(1,p[1]*tt*tt/14);ball(c,x+165,y,32,'steel');for(var q=.4;q<Math.min(tt,3.4);q+=.4){var gy=150+440*p[1]*q*q/14;if(gy<590)ball(c,x+165,gy,32,'steel',.18)}
    bx(c,x+20,622,290,16,6,p[3]);T(c,'1초에 '+p[4]+' m/s씩',x+165,690,'#fff',32,'center',900,305)});
});

/* 표지: 해 질 녘 사과나무 (화살표·수치 없음, 떨어지기 전) */
COVER=function(c,W,H,t){
  if(!COVER.bg){var cv=document.createElement('canvas');cv.width=W;cv.height=H;var g=cv.getContext('2d'),i;
    g.fillStyle=lg(g,0,0,0,720,[[0,'#10264f'],[.6,'#8a5a78'],[1,'#f2a65e']]);g.fillRect(0,0,W,720);
    var sun=g.createRadialGradient(1050,640,10,1050,640,300);sun.addColorStop(0,'rgba(255,240,200,.95)');sun.addColorStop(.25,'rgba(255,205,120,.6)');sun.addColorStop(1,'rgba(255,180,100,0)');g.fillStyle=sun;g.fillRect(700,330,700,390);
    g.fillStyle='#4d5a3a';g.beginPath();g.moveTo(0,700);g.quadraticCurveTo(500,620,1000,690);g.quadraticCurveTo(1500,740,1920,660);g.lineTo(1920,H);g.lineTo(0,H);g.fill();
    g.fillStyle=lg(g,0,720,0,H,[[0,'#3f5c2c'],[1,'#182712']]);g.fillRect(0,735,W,H-735);
    for(i=0;i<500;i++){var x=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*W,y=725+(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*350;ln(g,x,y,x+((i%5)-2)*3,y-10-(i%12),'rgba(140,180,80,.35)',2)}
    g.fillStyle='#4a3020';g.beginPath();g.moveTo(1590,780);g.quadraticCurveTo(1640,720,1635,560);g.quadraticCurveTo(1630,420,1600,330);g.lineTo(1700,320);g.quadraticCurveTo(1690,480,1710,600);g.quadraticCurveTo(1725,730,1790,780);g.fill();
    for(i=0;i<9;i++)ln(g,1620+i*9,360+(i%3)*30,1622+i*10,720-(i%4)*40,'rgba(30,18,10,.4)',3);
    COVER.bg=cv}
  c.drawImage(COVER.bg,0,0);
  branch(c,[1650,420,1420,330,1130,400],38);branch(c,[1660,380,1760,260,1900,250],30);branch(c,[1640,360,1540,200,1380,200],30);
  [[1400,190,190,1],[1640,170,240,2],[1840,270,190,4],[1230,300,130,6],[1520,320,150,8],[1760,420,140,9]].forEach(function(p){cluster(c,p[0],p[1],p[2],p[3],t)});
  apple(c,1140,424,1.9,Math.sin(t*1.4)*.08);leaf(c,1150,404,2.5,1.5,'#3b9d4c');
  [[1350,330],[1500,240],[1700,290],[1820,420],[1600,150],[1420,420]].forEach(function(p,i){apple(c,p[0],p[1],1.05,Math.sin(t*1.1+i)*.05)});
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(3,8,16,.62)'],[.45,'rgba(3,8,16,.34)'],[.6,'rgba(3,8,16,0)']]);c.fillRect(0,0,W,700);
};

function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#152238'],[1,'#070c14']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var u=Math.min(1,(t%2.4)/1.6);[.0,.33,.66].forEach(function(q){if(q<u)ball(c,150,40+170*q*q,18,'steel',.3)});var y=40+170*u*u;ball(c,150,y,18,'steel');arr(c,150,y,150,y+56,'#ffd60a',7);T(c,'중력',176,Math.min(262,y+50),'#ffd60a',28,'left',900);T(c,'힘은 중력 하나',350,130,'#fff',28,'center',900,250);T(c,'진공에서',350,176,'#9fd3ff',28,'center',900)},
  function(c,w,h,t){endBg(c,w,h);var g=M.graph(c,{x:80,y:72,w:320,h:118},{xm:3,ym:30,xs:1,ys:10,xl:'시간 (s)',yl:'속력 (m/s)',px:22}),u=Math.min(3,t%4);ln(c,g.X(0),g.Y(0),g.X(u),g.Y(9.8*u),'#64d2ff',7);T(c,'1초마다 +9.8 m/s',248,294,'#fff',28,'center',900,470)},
  function(c,w,h,t){endBg(c,w,h);var u=(t%3)/3,y=60+110*u;feather(c,240,y+50,.75,.3+Math.sin(t*5)*.25);var cy=y+14;arr(c,240,cy,240,cy+70,'#ffd60a',7);arr(c,240,cy,240,cy-55,'#ff9f0a',7);disc(c,240,cy,6,'#fff');T(c,'공기 저항',262,cy-30,'#ff9f0a',28,'left',900);T(c,'중력',262,cy+58,'#ffd60a',28,'left',900)}
];

/* 확인 문제의 그래프 (SVG) */
(function(){var el=$('#sv-q-read');if(!el)return;var X=function(t){return 130+t*135},Y=function(v){return 265-v/39.2*215},s='',i;
  var tx=function(x,y,t,a,col){return '<text x="'+x+'" y="'+y+'" fill="'+(col||'#fff')+'" font-size="28" font-weight="800" text-anchor="'+(a||'middle')+'">'+t+'</text>'};
  var L=function(a,b,c,d,col,w){return '<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" stroke="'+col+'" stroke-width="'+w+'"/>'};
  for(i=1;i<=4;i++){s+=L(X(i),Y(39.2),X(i),265,'rgba(160,190,225,.3)',2)+tx(X(i),298,i)}
  ['9.8','19.6','29.4','39.2'].forEach(function(v){s+=L(130,Y(+v),X(4),Y(+v),'rgba(160,190,225,.3)',2)+tx(116,Y(+v)+10,v,'end')});
  s+=L(130,265,710,265,'#e8f0ff',4)+L(130,265,130,30,'#e8f0ff',4)+tx(116,298,'0','end')+tx(730,328,'시간(s)','end','#cfe0ff')+tx(46,26,'속력(m/s)','start','#cfe0ff');
  s+=L(X(0),Y(0),X(3),Y(29.4),'#64d2ff',7);el.innerHTML=s;})();
}catch(e){console.error(e)}
runScenes();
