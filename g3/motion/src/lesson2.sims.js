/* 운동과 에너지 2차시 「속력이 변하는 물체의 운동」 · 장면 그림과 실험 연결
   실험: mv2-core.js 의 MV2.createRamp · createPlot · createForce (그림 도구는 mv1-core.js 의 MV1 과 MV2).
   과학 약속: 힘 화살표(실선)와 운동 방향(점선)은 다르게 그린다. 그래프의 선은 열린 설명 단계에 맞춰 나온다.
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
bindLab('sc-ramp','#raCv','#raLog','#raRe',function(){return MV2.createRamp()});
bindLab('sc-plot2','#plCv','#plLog','#plRe',function(){return MV2.createPlot()});
bindLab('sc-force','#foCv','#foLog','#foRe',function(){return MV2.createForce()});
}catch(e){console.error(e)}

try{
var M=MV1,V2=MV2,T=M.T,bx=M.box,lg=M.lg,disc=M.disc,ln=M.ln,TAU=6.283185;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function tagb(c,s,x,y,w,col,px){bx(c,x-w/2,y,w,62,12,'rgba(5,10,18,.95)',col,3);T(c,s,x,y+43,col,px||32,'center',900,w-24)}
function dash(c,x1,y1,x2,y2,col){var a=Math.atan2(y2-y1,x2-x1);ln(c,x1,y1,x2-Math.cos(a)*16,y2-Math.sin(a)*16,col,7,[18,12]);M.head(c,x2,y2,a,24,col)}

var ORANGE=['#ffc078','#f08c1a','#a85708'],arr=V2.arr;

/* 물 미끄럼틀: (x0,y0) 위 → (x1,y1) 아래로 곧게 이어지는 물길, 끝은 수영장 */
function slide(c,x0,y0,x1,y1,floor,t){
  var a=Math.atan2(y1-y0,x1-x0),L=Math.hypot(x1-x0,y1-y0),i;
  for(i=0;i<4;i++){var u=.08+i*.25,px=x0+(x1-x0)*u,py=y0+(y1-y0)*u;ln(c,px,py+20,px,floor,'#8b96a8',14);ln(c,px-4,py+20,px-4,floor,'#c9d2de',4)}
  bx(c,x0-150,y0-6,160,26,8,'#59616f');ln(c,x0-140,y0+10,x0-140,floor,'#8b96a8',14);ln(c,x0-60,y0+10,x0-60,floor,'#8b96a8',14);
  for(i=y0+50;i<floor;i+=46)ln(c,x0-140,i,x0-60,i,'#c9d2de',7);
  c.save();c.translate(x0,y0);c.rotate(a);
  bx(c,-10,-4,L+20,46,22,lg(c,0,-4,0,42,[[0,'#7fe0ff'],[.35,'#1fa0d8'],[1,'#0b5f8a']]),'#084461',4);
  ln(c,0,-10,L,-10,'#ffd60a',14);
  c.setLineDash([26,40]);c.lineDashOffset=-t*90;ln(c,6,8,L-6,8,'rgba(235,252,255,.85)',6);c.lineDashOffset=-t*70-30;ln(c,6,22,L-6,22,'rgba(235,252,255,.5)',4);c.setLineDash([]);
  c.restore();
}
function pool(c,x,y,w,h,t){bx(c,x,y,w,h,22,lg(c,0,y,0,y+h,[[0,'#35b6e6'],[1,'#0c4f7c']]),'#cfe9f5',8);var i,j;for(j=0;j<3;j++){c.beginPath();for(i=0;i<=w-40;i+=12){var yy=y+22+j*26+Math.sin(i*.05+t*2+j)*4;if(i)c.lineTo(x+20+i,yy);else c.moveTo(x+20,yy)}c.strokeStyle='rgba(235,252,255,.45)';c.lineWidth=4;c.stroke()}}
/* 튜브: (x,y) 는 바닥에 닿는 점 */
function tube(c,x,y,a,k){
  c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);
  c.beginPath();c.ellipse(0,-30,86,32,0,0,TAU);c.fillStyle=lg(c,0,-62,0,2,[[0,'#ffe27a'],[.55,'#ffb314'],[1,'#c97800']]);c.fill();
  c.beginPath();c.ellipse(0,-38,38,11,0,0,TAU);c.fillStyle='#8a4f00';c.fill();c.beginPath();c.ellipse(0,-35,34,8,0,0,TAU);c.fillStyle='#1f7fae';c.fill();
  [-58,58].forEach(function(dx){c.beginPath();c.ellipse(dx,-30,11,27,dx>0?-.35:.35,0,TAU);c.fillStyle='#e8533a';c.fill()});
  c.beginPath();c.ellipse(-20,-54,34,5,-.08,0,TAU);c.fillStyle='rgba(255,255,255,.6)';c.fill();
  c.restore();
}
/* 시간–속력 선 위의 삼각형(1초 동안의 변화) */
function step1(c,g,t0,v0,v1,col,s){ln(c,g.X(t0),g.Y(v0),g.X(t0+1),g.Y(v0),'#fff',5);ln(c,g.X(t0+1),g.Y(v0),g.X(t0+1),g.Y(v1),col,7);T(c,s,g.X(t0+1)+14,g.Y((v0+v1)/2)+10,col,30,'left',900)}

/* 도입: 빗면 위에 가만히 올려 둔 수레 */
concept('sc-look','#lkCv',function(c,W,H,s,t){
  M.hall(c,W,H,620);
  var R=V2.ramp(1060,576,17*Math.PI/180);V2.board(c,R,620,false);
  var r0=R.at(0);ln(c,R.tx+190,R.yAt(R.tx+190)+48,R.tx+190,620,'#59616f',40);
  V2.cartAt(c,R,0,.66);
  if(s>=2){var a=R.at(-6,62);tagb(c,'가만히 놓기',a[0]+150,a[1]-90,300,'#9fd3ff')}
  if(s>=3)tagb(c,'속력은 어떻게 변할까?',760,120,460,'#7cf29a',36);
});

/* 개념 1: 1초마다 간 거리 (보통 높이: 0, 6, 24, 54, 96 cm) */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  var i,P=[0,6,24,54,96];
  if(s<3){
    M.hall(c,W,H,640);
    var R=V2.ramp(1060,600,17*Math.PI/180);V2.board(c,R,640,false);
    for(i=0;i<=4;i++){V2.cartAt(c,R,P[i],.6,.85);var lp=R.at(P[i],78);T(c,i+'초',lp[0]-20,lp[1]-6,'#ffd60a',30,'center',900)}
    if(s>=1)for(i=0;i<4;i++){var a=R.at(P[i],-84),b=R.at(P[i+1],-84),m=R.at((P[i]+P[i+1])/2,-124);var dx=(b[0]-a[0]),L=Math.hypot(dx,b[1]-a[1]),ux=dx/L,uy=(b[1]-a[1])/L;
      ln(c,a[0]+ux*3,a[1]+uy*3,b[0]-ux*3,b[1]-uy*3,i%2?'#9fd3ff':'#ffd60a',9);if(i)T(c,(P[i+1]-P[i])+' cm',m[0]-6,m[1]+10,'#fff',28,'center',900);else T(c,'6 cm',m[0]-24,m[1]+4,'#fff',28,'center',900)}
    if(s>=2)tagb(c,'구간 속력 = 1초 동안의 평균',700,60,560,'#9fd3ff',32);
    else if(s>=1)tagb(c,'1초마다 간 거리가 길어져요',720,60,520,'#ffd60a',32);
  }else{
    var g=M.graph(c,{x:170,y:120,w:780,h:500},{xm:4,ym:100,xs:1,ys:20,xl:'시간 (s)',yl:'이동 거리 (cm)',px:30});
    var u=Math.min(4,t*1.2);c.beginPath();for(var q=0;q<=u+1e-6;q+=.05){var X=g.X(q),Y=g.Y(6*q*q);if(q)c.lineTo(X,Y);else c.moveTo(X,Y)}c.strokeStyle='#64d2ff';c.lineWidth=8;c.lineJoin='round';c.stroke();
    for(i=0;i<=Math.floor(u);i++)disc(c,g.X(i),g.Y(P[i]),11,'#fff');
    tagb(c,'점점 가팔라지는 곡선',470,150,420,'#7cf29a',32);
  }
});

/* 개념 2: 시간–속력 그래프 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  var g=M.graph(c,{x:150,y:120,w:760,h:440},{xm:4,ym:48,xs:1,ys:6,yn:12,xl:'시간 (s)',yl:'속력 (cm/s)',px:30}),i;
  var u=Math.min(4,t*1.6);
  function dn(k){ln(c,g.X(0),g.Y(0),g.X(k),g.Y(12*k),'#64d2ff',8)}
  function up(k){ln(c,g.X(0),g.Y(48),g.X(k),g.Y(48-12*k),'#ff9ac2',8,[20,12])}
  if(s>=1){dn(s===1?u:4);for(i=0;i<4;i++)disc(c,g.X(i+.5),g.Y(12*i+6),10,'#fff');T(c,'내려감',g.X(4)+16,g.Y(48)+4,'#64d2ff',30,'left',900)}
  if(s>=2){up(s===2?u:4);for(i=0;i<4;i++)disc(c,g.X(i+.5),g.Y(42-12*i),10,'#fff');T(c,'올라감',g.X(4)+16,g.Y(0)-14,'#ff9ac2',30,'left',900)}
  if(s===3)step1(c,g,2.5,30,42,'#ffd60a','+12 cm/s');
  if(s===4){ln(c,g.X(0),g.Y(0),g.X(2),g.Y(48),'#7cf29a',8,[8,10]);T(c,'더 가파른 선',g.X(2)+16,g.Y(48)+8,'#7cf29a',30,'left',900);step1(c,g,1,24,48,'#7cf29a','1초에 24');step1(c,g,2.5,30,42,'#64d2ff','1초에 12')}
  var msg=s>=5?'선이 내려가도 앞으로 가요':s>=4?'가파를수록 빨리 변해요':s>=3?(ok(3)?'기울기 = 1초 동안의 속력 변화':'기울기 = 1초 동안의 ( ③ )'):s>=2?(ok(2)?'올라갈 때: 일정하게 감소':'올라갈 때: 일정하게 ( ② )'):s>=1?(ok(1)?'내려갈 때: 일정하게 증가':'내려갈 때: 일정하게 ( ① )'):'';
  if(s>=5){var R=V2.ramp(0,0,0),k=(t%4)/4;ln(c,190,742,910,662,'#e3bb82',12);c.save();c.translate(330+440*k-40*k*k,742-(140+440*k-40*k*k)*.1111);c.rotate(-.11);M.car(c,0,-6,.55,400*k,ORANGE);c.restore();T(c,msg,560,64,'#ffb4a8',36,'center',900,900)}
  else if(msg)T(c,msg,560,700,'#ffd60a',36,'center',900,980);
});

/* 빗면 위 수레와 힘: dir = +1 내려감, -1 올라감. 중력 = 떠받치는 힘 + 알짜힘의 평행사변형 */
function slopeForce(c,ox,oy,dir,title){
  var th=26*Math.PI/180,cs=Math.cos(th),sn=Math.sin(th),L=440;
  c.save();c.translate(ox,oy);c.rotate(th);bx(c,0,0,L,30,6,'#c8975d','#5c3b1b',3);
  c.save();if(dir<0){c.translate(230,0);c.scale(-1,1);M.car(c,57,-2,.8,0,ORANGE)}else M.car(c,287,-2,.8,0,ORANGE);c.restore();c.restore();
  var cx=ox+cs*230+sn*36,cy=oy+sn*230-cs*36,G=190,Nn=G*cs,F=G*sn;
  var nx=cx+sn*Nn,ny=cy-cs*Nn,fx=cx+cs*F,fy=cy+sn*F,gy=cy+G;
  arr(c,cx,cy,cx,gy,'#ffd60a',8);arr(c,cx,cy,nx,ny,'#7cf29a',8);
  arr(c,cx,cy,fx,fy,'#ff9f0a',14);disc(c,cx,cy,9,'#fff');
  T(c,'중력',cx-16,gy-4,'#ffd60a',30,'right',900);T(c,'떠받치는 힘',nx+14,ny+4,'#7cf29a',30,'left',900);T(c,'알짜힘',fx+18,fy+34,'#ff9f0a',32,'left',900);
  var mx=ox+cs*60+sn*150,my=oy+sn*60-cs*150,ux=dir*cs*120,uy=dir*sn*120;
  arr(c,mx-ux/2,my-uy/2,mx+ux/2,my+uy/2,'#64d2ff',6,[16,10]);T(c,'운동 방향',mx,my-70,'#64d2ff',28,'center',900);
  T(c,title,ox+200,oy+350,'#fff',34,'center',900);
}
/* 개념 3: 힘의 방향 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  if(s===3){slopeForce(c,40,230,1,'내려갈 때');slopeForce(c,590,230,-1,'올라갈 때');T(c,'알짜힘 = 중력과 떠받치는 힘을 합한 힘',560,690,'#ff9f0a',32,'center',900,1000);return}
  var f=s>=4?0:s>=2?-1:1,k=(t%4),x;
  M.hall(c,W,H,520);
  if(s<1){M.car(c,600,520,1.8,0,ORANGE);return}
  x=f>0?260+60*k+22*k*k:f<0?260+240*k-28*k*k:260+150*k;
  M.car(c,x+125,520,1.8,x,ORANGE);
  if(f)arr(c,x,430-52,x+f*190,430-52,'#ff9f0a',14);
  disc(c,x,378,9,'#fff');
  arr(c,420,150,700,150,'#64d2ff',7,[18,12]);T(c,'운동 방향',560,116,'#64d2ff',34,'center',900);
  T(c,f?'알짜힘':'알짜힘 0',f?x+f*100:x,330,'#ff9f0a',34,'center',900);
  tagb(c,f>0?'운동 방향과 같음: 빨라져요':f<0?(ok(4)?'반대 방향: 느려져요':'( ④ ) 방향: 느려져요'):'속력이 그대로예요',560,620,520,'#ffd60a',34);
});

/* 개념 4: 생활 속 예 */
function rocketBall(c,x,y){disc(c,x,y,26,'#f2f2f2');ln(c,x-20,y-8,x+20,y+8,'#c0392b',4);disc(c,x-8,y-9,6,'#fff')}
concept('sc-c4','#c4Cv',function(c,W,H,s,t){
  [[20,20,'물 미끄럼틀','#64d2ff','빨라짐',1],[570,20,'출발하는 열차','#64d2ff','빨라짐',1],[20,390,'브레이크를 밟은 차','#ff9ac2','느려짐',2],[570,390,'위로 던진 공','#ff9ac2','느려짐',2]].forEach(function(p){
    bx(c,p[0],p[1],530,350,16,s===p[5]?'#1d3a5e':'#15283f',s===p[5]?'#ffd60a':'#3b557a',s===p[5]?5:2);T(c,p[2],p[0]+26,p[1]+48,'#ffd60a',34,'left',900);if(s>=p[5])T(c,p[4],p[0]+504,p[1]+48,p[3],32,'right',900)});
  var k=(t%3)/3,up=k*k,dn=k*(2-k);
  slide(c,190,130,440,300,350,t);var q=.05+.85*up;tube(c,190+250*q,130+170*q,.596,.5);
  ln(c,590,300,1080,300,'#aeb9cc',6);c.save();c.beginPath();c.rect(580,90,510,240);c.clip();var tx=600+330*up;bx(c,tx,200,190,82,22,lg(c,0,200,0,282,[[0,'#f4f7fb'],[1,'#8fa6c6']]),'#2b3342',3);for(var i=0;i<4;i++)bx(c,tx+18+i*42,218,30,28,6,'#24466b');disc(c,tx+40,286,13,'#1b1f27');disc(c,tx+150,286,13,'#1b1f27');c.restore();
  ln(c,40,670,530,670,'#aeb9cc',6);M.car(c,180+320*dn,670,1.2,320*dn);
  ln(c,610,710,1060,710,'#aeb9cc',6);rocketBall(c,835,682-200*dn);
});

/* 표지: 물이 흐르는 미끄럼틀 꼭대기의 튜브 (아직 내려가지 않음, 화살표·수치 없음) */
COVER=function(c,W,H,t){
  if(!COVER.bg){var cv=document.createElement('canvas');cv.width=W;cv.height=H;var g=cv.getContext('2d');
    g.fillStyle=lg(g,0,0,0,700,[[0,'#123b73'],[.7,'#4f95c9'],[1,'#a9d8ec']]);g.fillRect(0,0,W,700);
    g.fillStyle='rgba(255,255,255,.5)';[[1280,160,1],[1650,300,.7],[860,90,.6]].forEach(function(p){g.beginPath();[[0,0,70],[70,-24,88],[150,4,66],[76,22,80]].forEach(function(q){var cx=p[0]+q[0]*p[2],cy=p[1]+q[1]*p[2];g.moveTo(cx+q[2]*p[2],cy);g.arc(cx,cy,q[2]*p[2],0,TAU)});g.fill()});
    g.fillStyle=lg(g,0,700,0,H,[[0,'#b9a282'],[1,'#5d4c39']]);g.fillRect(0,700,W,H-700);
    for(var i=0;i<=W;i+=160){ln(g,i,700,W/2+(i-W/2)*1.6,H,'rgba(70,52,30,.3)',3)}ln(g,0,790,W,790,'rgba(70,52,30,.3)',3);
    COVER.bg=cv}
  c.drawImage(COVER.bg,0,0);
  pool(c,1520,640,380,110,t);
  slide(c,1010,250,1600,650,730,t);
  var a=Math.atan2(400,590);tube(c,1052+Math.sin(t*1.7)*5,278+Math.sin(t*1.7)*3.4,a,1);
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(3,8,16,.62)'],[.42,'rgba(3,8,16,.3)'],[.55,'rgba(3,8,16,0)']]);c.fillRect(0,0,W,700);
};

function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#152238'],[1,'#070c14']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var g=M.graph(c,{x:80,y:86,w:320,h:114},{xm:4,ym:4,xs:1,ys:1,yn:2,xl:'시간 (s)',yl:'속력',px:22}),u=Math.min(4,t%5);ln(c,g.X(0),g.Y(0),g.X(u),g.Y(u),'#64d2ff',7);ln(c,g.X(0),g.Y(4),g.X(u),g.Y(4-u),'#ff9ac2',7,[12,8]);T(c,'올라가는 선 · 내려가는 선',248,292,'#fff',28,'center',900,470)},
  function(c,w,h,t){endBg(c,w,h);var g=M.graph(c,{x:80,y:86,w:320,h:114},{xm:4,ym:8,xs:1,ys:2,yn:4,xl:'시간 (s)',yl:'속력',px:22}),u=Math.min(4,t%5);ln(c,g.X(0),g.Y(0),g.X(u),g.Y(2*u),'#7cf29a',7);ln(c,g.X(0),g.Y(0),g.X(u),g.Y(u),'#64d2ff',7,[12,8]);T(c,'가파르면 빨리 변해요',248,292,'#fff',28,'center',900,470)},
  function(c,w,h,t){endBg(c,w,h);var u=(t%3)/3;[[80,1],[200,-1]].forEach(function(p){var y=p[0],x=190+90*(p[1]>0?u*u:u*(2-u));ln(c,30,y,466,y,'#aeb9cc',4);M.car(c,x+40,y,.6,x,ORANGE);arr(c,x,y-58,x+p[1]*90,y-58,'#ff9f0a',8);T(c,'힘',p[1]>0?x+112:x-112,y-50,'#ff9f0a',26,'center',900);ln(c,12,y-24,62,y-24,'#64d2ff',5,[10,7]);ln(c,62,y-24,50,y-32,'#64d2ff',5);ln(c,62,y-24,50,y-16,'#64d2ff',5);T(c,'운동',37,y-38,'#64d2ff',22,'center',900)});T(c,'힘의 방향이 속력을 정해요',248,252,'#fff',28,'center',900,470);T(c,'같으면 빨라지고, 반대면 느려져요',248,290,'#ffd60a',26,'center',900,480)}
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
function gq(id){var el=$('#sv-'+id);return el}
gsvg('q-up',8,2,'속력(m/s)',[[0,8,'#64d2ff','']]);
(function(){var el=gq('q-two');if(!el)return;gsvg('q-two',8,2,'속력(m/s)',[]);var X=function(t){return 120+t*135},Y=function(v){return 265-v/8*215};
  var L=function(a,b,c,d,col,w,da){return '<line x1="'+a+'" y1="'+b+'" x2="'+c+'" y2="'+d+'" stroke="'+col+'" stroke-width="'+w+'"'+(da?' stroke-dasharray="'+da+'"':'')+'/>'};
  var tx=function(x,y,s,col){return '<text x="'+x+'" y="'+y+'" fill="'+col+'" font-size="30" font-weight="800" text-anchor="middle">'+s+'</text>'};
  el.innerHTML+=L(X(0),Y(8),X(2),Y(6),'#64d2ff',7)+L(X(2),Y(6),X(4),Y(0),'#ff9ac2',7,'16 8')+L(X(2),Y(6),X(2),265,'#e8f0ff',2,'6 8')+tx(X(1),Y(7)-22,'(가)','#64d2ff')+tx(X(3)+44,Y(3),'(나)','#ff9ac2');})();
}catch(e){console.error(e)}
runScenes();
