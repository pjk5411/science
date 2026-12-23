/* 별과 우주 1차시 「닿지 않는 별까지의 거리」 · 장면 그림과 실험 연결
   실험: sr1-core.js 의 SR1.createEyes · createOrbit · createPlace (그림 도구도 SR1).
   과학 약속: 표지·도입·예상하기에는 답(가까울수록 크다)을 그리지 않는다. 정답 이름표는 번호 빈칸이 열린 뒤에 나온다.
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
bindLab('sc-eyes','#eyCv','#eyLog','#eyRe',function(){return SR1.createEyes()});
bindLab('sc-orbit','#obCv','#obLog','#obRe',function(){return SR1.createOrbit()});
bindLab('sc-place','#plCv','#plLog','#plRe',function(){return SR1.createPlace()});
}catch(e){console.error(e)}

try{
var TAU=6.283185,P=SR1,T=P.T,bx=P.box,lg=P.lg,ln=P.line,disc=P.disc;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function pill(c,s,x,y,col,px){c.font='800 '+px+'px Pretendard Variable, system-ui';var w=c.measureText(s).width+30,z=parseFloat((/([\d.]+)px/.exec(c.font)||[0,px])[1]);c.fillStyle='rgba(5,10,18,.92)';rr(c,x-w/2,y-z*1.05,w,z*1.5,12);c.fill();c.fillStyle=col;c.textAlign='center';c.fillText(s,x,y)}
/* 지금 설명하는 칸만 밝게 */
function panelBox(c,x,y,w,h,on,col,t){bx(c,x,y,w,h,22,on?'#1b2f47':'#121d2b',on?col:'rgba(255,255,255,.14)',on?5:2);if(on){c.save();c.globalAlpha=.3+.3*Math.sin(t*3);bx(c,x-6,y-6,w+12,h+12,26,null,col,4);c.restore()}}
function dim(c,x,y,w,h){bx(c,x,y,w,h,22,'rgba(8,13,22,.55)')}


function bg(c,W,H){c.fillStyle=lg(c,0,0,0,H,[[0,'#13233b'],[1,'#0a1220']]);c.fillRect(0,0,W,H)}
/* 연필: 나무 몸통 · 깎인 끝 · 지우개 */
function pencil(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);
  bx(c,-22,-150,44,230,3,lg(c,-22,0,22,0,[[0,'#c98a12'],[.3,'#ffd84d'],[.62,'#f4b81f'],[1,'#a86d08']]));
  ln(c,-8,-146,-8,76,'rgba(120,75,0,.45)',2);ln(c,9,-146,9,76,'rgba(120,75,0,.45)',2);
  c.beginPath();c.moveTo(-22,-150);c.quadraticCurveTo(-11,-140,0,-150);c.quadraticCurveTo(11,-140,22,-150);c.lineTo(4,-206);c.lineTo(-4,-206);c.closePath();c.fillStyle=lg(c,-22,0,22,0,[[0,'#c99a66'],[.4,'#f3d3a6'],[1,'#a97c4d']]);c.fill();
  c.beginPath();c.moveTo(-8,-195);c.lineTo(0,-220);c.lineTo(8,-195);c.closePath();c.fillStyle='#3a3f47';c.fill();
  bx(c,-23,80,46,30,3,lg(c,-23,0,23,0,[[0,'#7d8794'],[.4,'#e8eef5'],[1,'#6b7480']]));ln(c,-23,90,23,90,'#59626e',2);ln(c,-23,100,23,100,'#59626e',2);
  bx(c,-21,110,42,34,10,lg(c,-21,0,21,0,[[0,'#c65a63'],[.4,'#ff9aa0'],[1,'#a8434d']]));
  c.restore()}
/* 선 위 사이의 각 */
function angle(c,x,y,a1,a2,r,col){c.beginPath();c.arc(x,y,r,a1,a2);c.strokeStyle=col;c.lineWidth=5;c.stroke()}

concept('sc-look','#lkCv',function(c,W,H,s,t){
  bg(c,W,H);
  [0,1].forEach(function(k){var x=20+k*550,y=30,w=530,h=600,see=s>=k+1;
    if(see){P.farView(c,x,y,w,h,70,1.1);pencil(c,x+w/2+(k?-1:1)*105,y+360,1.05)}
    else{bx(c,x,y,w,h,14,'#152234','#55688a',3);T(c,'?',x+w/2,y+330,'rgba(255,255,255,.3)',110,'center',900)}
    pill(c,k?'오른눈으로 본 모습':'왼눈으로 본 모습',x+w/2,y+58,k?'#9fd3ff':'#ffd60a',36)});
  T(c,s>=3?'연필도 산도 그대로, 바뀐 것은 무엇일까?':'뒤 풍경의 번호를 읽어 보세요',560,716,s>=3?'#ffd60a':'#cfe0ff',42,'center',900,1080);
});

/* 개념 0: 두 자리, 한 물체, 먼 배경 */
concept('sc-c0','#c0Cv',function(c,W,H,s,t,ok){
  bg(c,W,H);
  var far=110,yy=640,x1=380,x2=740,ox=560,oy=s===3?410-95*(1-Math.cos(t*1.1)):410,i;
  var r=P.rnd(8);bx(c,60,40,1000,94,16,'#1d3352','#55749c',2);for(i=0;i<34;i++)P.star(c,80+r()*960,54+r()*66,2+r()*2,'#fff',.8);
  T(c,'아주 먼 배경',560,176,'#cfe0ff',32);
  function proj(x){return x+(ox-x)*(yy-far)/(yy-oy)}
  if(s>=1){[x1,x2].forEach(function(x,k){var col=k?'#9fd3ff':'#ffd60a',p=proj(x);ln(c,x,yy,p,far,col,5,[16,10]);disc(c,p,far,19,col);T(c,k?'2':'1',p,far+10,'#10233a',28,'center',900)})}
  if(s>=2){var a1=Math.atan2(yy-oy,x2-ox),a2=Math.atan2(yy-oy,x1-ox);angle(c,ox,oy,a1,a2,86,'#7cf29a');pill(c,ok(1)?'시차':'?',ox,oy+150,'#7cf29a',44)}
  P.balloon(c,ox,oy,34);
  [x1,x2].forEach(function(x,k){disc(c,x,yy+22,26,'#f2f6fc');disc(c,x,yy+16,13,'#2b6cb0');disc(c,x,yy+14,6,'#08121f');T(c,k?'자리 2':'자리 1',x,yy+92,k?'#9fd3ff':'#ffd60a',36,'center',900)});
  if(s===3){T(c,oy>330?'가까워요 → 각이 커요':'멀어요 → 각이 작아요',870,oy,'#fff',34,'left',800,240)}
  if(s>=4){bx(c,60,444,250,120,16,'rgba(5,10,18,.95)','#ffe9a8',3);T(c,'별은?',185,496,'#ffe9a8',40,'center',900);T(c,'너무 멀어요',185,546,'#fff',34)}
});

/* 개념 1: 지구의 두 자리와 별 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  c.drawImage(P.sky(W,H,11,false),0,0);
  var SX=560,SY=610,R=230,PY=330,far=80,E=[[SX+R,SY,'㉠','#ffd60a'],[SX-R,SY,'㉡','#9fd3ff']],i;
  c.beginPath();c.ellipse(SX,SY,R,70,0,0,TAU);c.strokeStyle='rgba(190,210,255,.55)';c.lineWidth=3;c.setLineDash([8,10]);c.stroke();c.setLineDash([]);
  var r=P.rnd(31);for(i=0;i<22;i++)P.star(c,40+r()*1040,24+r()*84,2.4,'#fff',.85);
  T(c,'아주 먼 배경별',140,232,'#cfe0ff',30);
  if(s>=1){E.forEach(function(e){var p=e[0]+(SX-e[0])*(SY-far)/(SY-PY);ln(c,e[0],e[1],p,far,e[3],4.5,[14,9]);disc(c,p,far,10,e[3]);T(c,e[2]+'에서 본 자리',p+(k?175:-175),far+66,e[3],30,'center',900)})}
  if(s>=2){ln(c,SX,PY,SX,SY,'rgba(255,255,255,.55)',3,[4,8])}
  if(s>=3){var a=Math.atan2(SY-PY,R);angle(c,SX,PY,a,Math.PI/2,92,'#7cf29a');pill(c,ok(3)?'연주 시차':'?',SX+212,PY+74,'#7cf29a',42);ln(c,SX+124,PY+66,SX+52,PY+80,'#7cf29a',3)}
  P.sun(c,SX,SY,42,t);P.star(c,SX,PY,13,'#ffe9a8');T(c,'별',SX-58,PY+12,'#ffe9a8',38,'center',900);
  E.forEach(function(e,k){P.earth(c,e[0],e[1],34,SX,SY);if(s<1&&k)return;T(c,(s>=1?e[2]+' ':'')+(k?'6개월 뒤 지구':'지금 지구'),e[0],e[1]+88,e[3],32,'center',900)});
  if(s<1){P.earth(c,SX-R,SY,34,SX,SY);T(c,'6개월 뒤에는?',SX-R,SY+88,'#9fd3ff',32,'center',900)}
  T(c,'태양',SX,SY+110,'#ffd84d',32,'center',900);
});

/* 개념 2: 거리와 연주 시차의 그래프 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  bg(c,W,H);
  var X=180,Y=610,UX=165,UY=440,d,i;
  T(c,'연주 시차(″)',70,70,'#cfe0ff',34,'left',900);T(c,'거리'+(s>=4?' (pc)':' (칸)'),1090,Y+112,'#cfe0ff',34,'right',900);
  ln(c,X,Y,X+5*UX+60,Y,'#8aa4c8',5);ln(c,X,Y,X,100,'#8aa4c8',5);
  for(d=1;d<=5;d++){ln(c,X+d*UX,Y,X+d*UX,Y+12,'#8aa4c8',4);T(c,String(d),X+d*UX,Y+56,'#fff',36)}
  [[1,'1'],[.5,'0.5'],[.25,'0.25']].forEach(function(v){ln(c,X-12,Y-v[0]*UY,X,Y-v[0]*UY,'#8aa4c8',4);T(c,v[1],X-24,Y-v[0]*UY+12,'#fff',34,'right')});
  if(s>=1){c.beginPath();for(d=1;d<=5.2;d+=.05){var x=X+d*UX,y=Y-UY/d;if(d===1)c.moveTo(x,y);else c.lineTo(x,y)}c.strokeStyle='#ffd60a';c.lineWidth=5;c.stroke();
    [1,2,3,4,5].forEach(function(d){disc(c,X+d*UX,Y-UY/d,13,'#ffd60a')});
    T(c,'1',X+UX+30,Y-UY-6,'#ffd60a',34,'left');T(c,'½',X+2*UX+10,Y-UY/2-24,'#ffd60a',40,'left');T(c,'⅓',X+3*UX+4,Y-UY/3-24,'#ffd60a',40,'left')}
  if(s>=3){var p=.5+.5*Math.sin(t*3);c.beginPath();c.arc(X+UX,Y-UY,24+8*p,0,TAU);c.strokeStyle='#7cf29a';c.lineWidth=5;c.stroke();bx(c,470,110,560,130,18,'rgba(5,10,18,.95)','#7cf29a',3);T(c,'연주 시차 1″ → 거리 1 '+(ok(5)?'pc':'?'),750,162,'#7cf29a',40,'center',900,530);T(c,'1 '+(ok(5)?'pc':'?')+' ≈ 3.26광년',750,218,'#fff',36,'center',800,530)}
  if(s>=4){bx(c,560,270,470,104,18,'rgba(5,10,18,.95)','#ffe9a8',3);T(c,'거리 = 1 ÷ 연주 시차',795,336,'#ffe9a8',42,'center',900,440)}
  if(!s){T(c,'실험 결과를 점으로 찍으면?',640,330,'#cfe0ff',44)}
});

/* 표지: 별이 뜬 밤, 언덕 위 천문대 (별의 자리 차이나 거리는 그리지 않음) */
COVER=function(c,W,H,t){
  c.drawImage(P.sky(W,H,3,true),0,0);
  var r=P.rnd(21),i;for(i=0;i<38;i++){var x=r()*W,y=r()*640,k=r();P.star(c,x,y,1.6+k*k*3.4,k>.6?'#fff2d8':'#dbe6ff',.55+.45*Math.sin(t*(.6+k)+i))}
  function ridge(base,amp,col1,col2,seed){var q=P.rnd(seed),px=-60,py=base;c.beginPath();c.moveTo(-60,H);c.lineTo(px,py);while(px<W+60){var nx=px+150+q()*170,ny=base-q()*amp;c.quadraticCurveTo((px+nx)/2,Math.min(py,ny)-amp*.3,nx,ny);px=nx;py=ny}c.lineTo(px,H);c.closePath();c.fillStyle=lg(c,0,base-amp,0,H,[[0,col1],[1,col2]]);c.fill()}
  ridge(800,170,'#16233f','#0b1224',5);
  c.beginPath();c.moveTo(900,H);c.bezierCurveTo(1150,780,1330,650,1500,642);c.bezierCurveTo(1660,636,1800,720,W,760);c.lineTo(W,H);c.closePath();c.fillStyle=lg(c,0,640,0,H,[[0,'#111c30'],[1,'#05080f']]);c.fill();
  /* 천문대: 둥근 지붕의 열린 틈과 망원경 */
  var ox=1500,oy=650;
  bx(c,ox-150,oy-120,300,130,8,lg(c,ox-150,0,ox+150,0,[[0,'#46536b'],[.35,'#7d8ca6'],[1,'#222c40']]));
  for(i=-2;i<=2;i++)bx(c,ox+i*52-13,oy-86,26,34,4,i===1||i===-1?'#ffd98a':'#141c2c');
  c.beginPath();c.arc(ox,oy-118,158,Math.PI,0);c.closePath();c.fillStyle=P.rg(c,ox-70,oy-220,10,240,[[0,'#cdd8ea'],[.5,'#6f7f9c'],[1,'#252f45']]);c.fill();
  c.save();c.beginPath();c.arc(ox,oy-118,158,Math.PI,0);c.clip();c.translate(ox,oy-118);c.rotate(-.55);c.fillStyle='#070b14';c.fillRect(-34,-175,68,175);c.restore();
  c.save();c.translate(ox,oy-150);c.rotate(-.55);bx(c,-19,-190,38,170,6,lg(c,-19,0,19,0,[[0,'#333d52'],[.4,'#b9c6da'],[1,'#2a3346']]));bx(c,-24,-202,48,20,5,'#55637c');c.restore();
  bx(c,ox-168,oy-126,336,16,6,'#39455c');
  /* 앞쪽 나무 그림자 */
  for(i=0;i<34;i++){var tx=i*62+r()*30,h=70+r()*110,by=1090-r()*40;c.fillStyle='#03060c';for(var j=0;j<5;j++){c.beginPath();var yy=by-h*j/6,w=h*.3*(1-j/7);c.moveTo(tx-w,yy);c.lineTo(tx,yy-h*.34);c.lineTo(tx+w,yy);c.closePath();c.fill()}}
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(2,4,10,.66)'],[.4,'rgba(2,4,10,.3)'],[.6,'rgba(2,4,10,0)']]);c.fillRect(0,0,W,H);
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#1d2f45'],[1,'#0b121c']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var k=Math.floor(t/1.4)%2;P.farView(c,28,16,440,220,62,1);P.balloon(c,248+(k?-1:1)*92,108,32,true);T(c,k?'자리 2에서':'자리 1에서',248,280,k?'#9fd3ff':'#ffd60a',34)},
  function(c,w,h,t){endBg(c,w,h);var cx=248,py=60,sy=232,R=150,a=Math.atan2(sy-py,R);ln(c,cx,py,cx+R,sy,'#ffd60a',4);ln(c,cx,py,cx-R,sy,'#9fd3ff',4);ln(c,cx,py,cx,sy,'rgba(255,255,255,.6)',3,[6,7]);
    angle(c,cx,py,a,Math.PI/2,64,'#7cf29a');P.sun(c,cx,sy,18,t);P.earth(c,cx+R,sy,18,cx,sy);P.earth(c,cx-R,sy,18,cx,sy);P.star(c,cx,py,8,'#ffe9a8');T(c,'절반',cx+92,py+58,'#7cf29a',34,'left');T(c,'6개월 간격',cx,286,'#cfe0ff',30)},
  function(c,w,h,t){endBg(c,w,h);[[1,98,'1 pc','1″','#ffd60a'],[2,212,'2 pc','0.5″','#9fd3ff']].forEach(function(v){var x0=40,x=x0+v[0]*155,y=v[1],r=62,a=Math.atan2(r,x-x0);ln(c,x0,y,x,y,'rgba(255,255,255,.6)',3,[6,7]);ln(c,x0,y-r,x,y,v[4],4);ln(c,x0,y,x0,y-r,'#cfe0ff',4);angle(c,x,y,Math.PI,Math.PI+a,58,'#7cf29a');P.sun(c,x0,y,12,t);P.earth(c,x0,y-r,11,x0,y);P.star(c,x,y,8,'#ffe9a8');T(c,v[3],x+18,y-8,v[4],36,'left',900);T(c,v[2],x+18,y+32,'#fff',30,'left')});
    T(c,'왼쪽 막대: 지구–태양 거리',248,284,'#cfe0ff',28,'center',800,480)}
];
}catch(e){console.error(e)}
runScenes();
