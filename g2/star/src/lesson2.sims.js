/* 별과 우주 2차시 「별의 밝기와 거리」 · 장면 그림과 실험 연결
   실험: sr2-core.js 의 SR2.createMeter · createSpread · createStars (그림 도구는 SR1·SR2).
   과학 약속: 표지·도입·예상하기에는 답(몇 분의 1)을 그리지 않는다. 정답 이름표는 번호 빈칸이 열린 뒤에 나온다.
   광원이 멀어져도 내는 빛의 양은 그대로다. 만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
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
bindLab('sc-meter','#mtCv','#mtLog','#mtRe',function(){return SR2.createMeter()});
bindLab('sc-spread','#spCv','#spLog','#spRe',function(){return SR2.createSpread()});
bindLab('sc-stars','#stCv','#stLog','#stRe',function(){return SR2.createStars()});
}catch(e){console.error(e)}

try{
var TAU=6.283185,P=SR1,Q=SR2,T=P.T,bx=P.box,lg=P.lg,rg=P.rg,ln=P.line,disc=P.disc;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
/* 공원 가로등: 모두 같은 전구. 멀수록 작게 보이고 눈에 들어오는 빛이 약함 */
function post(c,x,y,h,a){
  c.save();
  var w=h*.028,hy=y-h;
  c.fillStyle=rg(c,x,y,1,h*.62,[[0,'rgba(255,214,130,'+.3*a+')'],[1,'rgba(255,214,130,0)']]);c.save();c.translate(x,y);c.scale(1,.28);c.translate(-x,-y);c.fillRect(x-h*.62,y-h*.62,h*1.24,h*1.24);c.restore();
  c.fillStyle=lg(c,x-w,0,x+w,0,[[0,'#1a2030'],[.4,'#6b7a94'],[1,'#141926']]);
  c.beginPath();c.moveTo(x-w,y);c.lineTo(x-w*.55,hy+h*.08);c.lineTo(x+w*.55,hy+h*.08);c.lineTo(x+w,y);c.closePath();c.fill();
  bx(c,x-w*1.8,y-h*.035,w*3.6,h*.05,w*.6,'#232b3c');
  var r=h*.075;
  c.fillStyle=rg(c,x,hy,r*.3,r*5.5,[[0,'rgba(255,236,180,'+.85*a+')'],[.25,'rgba(255,214,130,'+.28*a+')'],[1,'rgba(255,214,130,0)']]);c.fillRect(x-r*6,hy-r*6,r*12,r*12);
  c.beginPath();c.moveTo(x-r*.7,hy+r);c.lineTo(x-r,hy-r*.5);c.lineTo(x+r,hy-r*.5);c.lineTo(x+r*.7,hy+r);c.closePath();c.fillStyle='rgba(255,244,205,'+(.45+.55*a)+')';c.fill();c.strokeStyle='#2a3346';c.lineWidth=Math.max(1,w*.5);c.stroke();
  ln(c,x,hy-r*.5,x,hy+r,'rgba(60,45,20,.55)',Math.max(1,w*.3));
  c.beginPath();c.moveTo(x-r*1.35,hy-r*.5);c.quadraticCurveTo(x,hy-r*1.7,x+r*1.35,hy-r*.5);c.closePath();c.fillStyle='#2a3346';c.fill();
  c.restore();
}
function park(c,W,H,t,mark){
  c.drawImage(P.sky(W,H,41,false),0,0);
  var vx=W*.56,hz=H*.5,i,r=P.rnd(14);
  c.fillStyle='#0b1420';c.beginPath();c.moveTo(0,hz+8);for(i=0;i<=14;i++)c.quadraticCurveTo(i*W/14-W/28,hz-40-r()*46,i*W/14,hz-4-r()*20);c.lineTo(W,H);c.lineTo(0,H);c.closePath();c.fill();
  c.fillStyle=lg(c,0,hz,0,H,[[0,'#0d1a18'],[1,'#132820']]);c.fillRect(0,hz,W,H-hz);
  c.beginPath();c.moveTo(vx-14,hz);c.lineTo(vx+14,hz);c.lineTo(W*.86,H);c.lineTo(W*.08,H);c.closePath();c.fillStyle=lg(c,0,hz,0,H,[[0,'#2a3040'],[1,'#3d4352']]);c.fill();
  for(i=0;i<5;i++){var z=1+i*.85,x=vx-W*.36/z,y=hz+(H*.93-hz)/z;post(c,x,y,H*.6/z,1/(1+(z-1)*.5))}
  if(mark){[[0,'가'],[2,'나']].forEach(function(m){var z=1+m[0]*.85,x=vx-W*.36/z,y=hz+(H*.93-hz)/z-H*.6/z;c.setLineDash([8,8]);c.beginPath();c.arc(x,y,70/z+14+3*Math.sin(t*4),0,TAU);c.strokeStyle='#ffd60a';c.lineWidth=4;c.stroke();c.setLineDash([]);
    bx(c,x+70/z+26,y-30,62,56,12,'rgba(5,10,18,.9)','#ffd60a',3);T(c,m[1],x+70/z+57,y+10,'#ffd60a',38,'center',900)})}
}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  park(c,W,H,t,s>=2);
  if(s>=3){bx(c,620,60,450,120,18,'rgba(5,10,18,.92)','#7cf29a',3);T(c,'2배 멀면',845,112,'#fff',38,'center',900);T(c,'받는 빛은 얼마?',845,160,'#7cf29a',38,'center',900)}
  bx(c,24,H-70,360,48,12,'rgba(5,10,18,.85)');T(c,'가로등은 모두 같은 전구',204,H-36,'#fff',28,'center',900,340);
});

/* 개념 1: 같은 빛이 1·4·9칸에 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  var SX=80,SY=330,U=300,i,k;
  c.fillStyle=lg(c,0,0,0,H,[[0,'#101c30'],[1,'#080e18']]);c.fillRect(0,0,W,H);
  var cs=[Q.quad(SX+3*U,SY,3,0,0),Q.quad(SX+3*U,SY,3,3,0),Q.quad(SX+3*U,SY,3,3,3),Q.quad(SX+3*U,SY,3,0,3)];
  cs.forEach(function(p){ln(c,SX,SY,p[0],p[1],'rgba(255,228,140,.55)',2.5)});
  /* 퍼져 나가는 빛 점: 네 가장자리와 그 사이 방향 */
  for(i=0;i<9;i++)for(k=0;k<4;k++){var u=(t*.28+k/4)%1,p=Q.quad(SX+3*U,SY,3,(i%3)+.5,Math.floor(i/3)+.5);disc(c,SX+(p[0]-SX)*u,SY+(p[1]-SY)*u,3.5,'rgba(255,240,180,'+(.85-.45*u)+')')}
  if(s>=1)[1,2,3].forEach(function(d){Q.litScreen(c,SX+d*U,SY,d,true);T(c,d===1?'거리 1':'거리 '+d+'배',SX+d*U,552,'#fff',34,'center',900)});
  if(s>=2)[1,2,3].forEach(function(d){T(c,d*d+'칸',SX+d*U,606,'#ffd60a',46,'center',900)});
  if(s>=3)[1,2,3].forEach(function(d){bx(c,SX+d*U-130,628,260,70,14,'rgba(5,10,18,.95)','#7cf29a',3);T(c,'한 칸 '+(d===1?'1':'1/'+d*d),SX+d*U,676,'#7cf29a',40,'center',900,240)});
  disc(c,SX,SY,52,rg(c,SX,SY,1,52,[[0,'rgba(255,250,215,1)'],[.25,'rgba(255,220,110,.6)'],[1,'rgba(255,220,110,0)']]));disc(c,SX,SY,10,'#fff');T(c,'전등',SX,SY+92,'#ffe9a8',32,'center',900);
  if(!s)T(c,'빛이 가는 길을 잘 보세요',560,676,'#cfe0ff',42,'center',900);
});

/* 개념 2: 거리와 빛의 양 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  c.drawImage(P.sky(W,H,29,false),0,0);
  var ey=380;
  function eye(x){P.camera(c,x,ey,1.2,null,'#7cf29a');T(c,'보는 곳',x,ey+84,'#cfe0ff',30,'center',900)}
  function body(x,y,name,lum){disc(c,x,y,26+(lum>1?8:0),rg(c,x-8,y-8,2,36,[[0,'#fff'],[.6,'#ffe9a8'],[1,'#f0b64a']]));T(c,name,x,y+12,'#14203a',34,'center',900)}
  eye(110);
  if(s<2){
    ln(c,110,ey-40,380,190,'rgba(255,214,10,.6)',3,[9,8]);ln(c,110,ey+30,900,560,'rgba(159,211,255,.6)',3,[9,8]);
    body(380,190,'가',1);body(900,560,'나',1);T(c,'빛 1배',380,130,'#ffd60a',34);T(c,'가깝다',380,260,'#cfe0ff',30);T(c,'빛 1배',900,500,'#9fd3ff',34);T(c,'멀다',900,630,'#cfe0ff',30);
  }else{
    ln(c,110,ey-40,380,190,'rgba(255,214,10,.6)',3,[9,8]);ln(c,110,ey+30,640,560,'rgba(159,211,255,.6)',3,[9,8]);
    body(380,190,'가',1);body(640,560,'나',4);T(c,'빛 1배',380,130,'#ffd60a',34);T(c,'거리 1',380,260,'#cfe0ff',30);T(c,'빛 '+(s>=3?'4배':'?배'),640,492,'#9fd3ff',34);T(c,'거리 2',640,630,'#cfe0ff',30);
  }
  bx(c,700,60,390,300,18,'rgba(2,5,12,.92)','#8aa4c8',3);T(c,'눈에 보이는 모습',895,106,'#cfe0ff',30,'center',900);
  Q.glow(c,800,210,1,t);Q.glow(c,990,210,s<2?.2:1,t);T(c,'가',800,324,'#ffd60a',34);T(c,'나',990,324,'#9fd3ff',34);
  if(s>=4){bx(c,60,620,480,100,18,'rgba(5,10,18,.95)','#ffe9a8',3);P.sun(c,120,670,28,t);T(c,'아주 가까운 별, 태양',350,682,'#ffe9a8',34,'center',900,370)}
});

/* 표지: 별이 비치는 밤 호수 (거리·밝기의 관계는 그리지 않음) */
COVER=function(c,W,H,t){
  c.drawImage(P.sky(W,H,8,true),0,0);
  var hz=690,i,r=P.rnd(57),S=[];
  for(i=0;i<26;i++)S.push([880+r()*1000,50+r()*520,1.5+Math.pow(r(),3)*7,r()]);
  S.push([1460,200,10,.3],[1120,330,7,.7],[1730,420,5,.1]);
  S.forEach(function(s,k){P.star(c,s[0],s[1],s[2],s[3]>.6?'#fff2d8':'#dbe6ff',.6+.4*Math.sin(t*(.5+s[3])+k))});
  function ridge(base,amp,col,seed){var q=P.rnd(seed),px=-60,py=base;c.beginPath();c.moveTo(-60,hz);c.lineTo(px,py);while(px<W+60){var nx=px+160+q()*180,ny=base-q()*amp;c.quadraticCurveTo((px+nx)/2,Math.min(py,ny)-amp*.35,nx,ny);px=nx;py=ny}c.lineTo(px,hz);c.closePath();c.fillStyle=col;c.fill()}
  ridge(650,150,'#111d36',6);ridge(685,70,'#0a1226',9);
  c.fillStyle=lg(c,0,hz,0,H,[[0,'#0e1b36'],[1,'#030813']]);c.fillRect(0,hz,W,H-hz);
  S.forEach(function(s){var y=hz+(hz-s[1])*.55,j;if(y>H-20)return;for(j=-3;j<=3;j++){var w=s[2]*(3.2-Math.abs(j)*.6);c.globalAlpha=.34-Math.abs(j)*.07;c.fillStyle='#e8eeff';c.fillRect(s[0]-w/2+Math.sin(t*1.6+j+s[0])*5,y+j*9,w,3)}});c.globalAlpha=1;
  for(i=0;i<60;i++){var x=r()*W,y=hz+10+r()*(H-hz-20),w=30+r()*120;ln(c,x+Math.sin(t*.8+i)*12,y,x+w+Math.sin(t*.8+i)*12,y,'rgba(150,180,240,'+(.05+r()*.1)+')',2)}
  function pine(x,by,h){c.fillStyle='#02050b';for(var j=0;j<7;j++){var yy=by-h*j/8,w=h*.24*(1-j/8.5);c.beginPath();c.moveTo(x-w,yy);c.quadraticCurveTo(x-w*.3,yy-h*.08,x,yy-h*.24);c.quadraticCurveTo(x+w*.3,yy-h*.08,x+w,yy);c.quadraticCurveTo(x,yy-h*.04,x-w,yy);c.fill()}}
  for(i=0;i<16;i++)pine(1600+i*24+r()*20,hz+30+i*3,90+r()*130);
  for(i=0;i<9;i++)pine(-10+i*26+r()*14,hz+40-i*3,190-i*14+r()*50);
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(2,4,10,.62)'],[.42,'rgba(2,4,10,.28)'],[.62,'rgba(2,4,10,0)']]);c.fillRect(0,0,W,H);
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#1d2f45'],[1,'#0b121c']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var x0=26,y=150,d,i;[1,2,3].forEach(function(d){var x=x0+d*134,s=30;ln(c,x0,y,x,y-d*s/2,'rgba(255,228,140,.45)',2);ln(c,x0,y,x,y+d*s/2,'rgba(255,228,140,.45)',2);
      var a,b;for(a=0;a<d;a++)for(b=0;b<d;b++){c.fillStyle='rgba(255,214,90,'+(.85/(d*d)+.1)+')';c.fillRect(x+a*s*.5,y-d*s/2+b*s,s*.5,s);c.strokeStyle='#ffefbe';c.lineWidth=2;c.strokeRect(x+a*s*.5,y-d*s/2+b*s,s*.5,s)}T(c,d*d+'칸',x+d*s*.25-8,250,'#ffd60a',34)});
    var u=(t*.5)%1;disc(c,x0+u*420,y,4,'#fff6cf');disc(c,x0,y,14,'#fff3b0');T(c,'거리 1배 · 2배 · 3배',248,286,'#cfe0ff',28)},
  function(c,w,h,t){endBg(c,w,h);var X=70,Y=236,d;ln(c,X,Y,460,Y,'#8aa4c8',4);ln(c,X,Y,X,30,'#8aa4c8',4);
    c.beginPath();for(d=1;d<=3.3;d+=.05){var x=X+d*105,y=Y-180/(d*d);if(d===1)c.moveTo(x,y);else c.lineTo(x,y)}c.strokeStyle='#ffd60a';c.lineWidth=4;c.stroke();
    var k=Math.floor(t/1.2)%3+1;[1,2,3].forEach(function(d){disc(c,X+d*105,Y-180/(d*d),d===k?15:9,'#ffd60a');T(c,d===1?'1':'1/'+d*d,X+d*105+14,Y-180/(d*d)-18,'#fff',32,'left');T(c,d+'배',X+d*105,Y+36,'#cfe0ff',28)});},
  function(c,w,h,t){endBg(c,w,h);Q.glow(c,130,110,1,t);Q.glow(c,366,110,1,t);T(c,'=',248,126,'#fff',48);T(c,'가깝고 빛 1배',128,226,'#ffd60a',26,'center',800,200);T(c,'2배 멀고 빛 4배',370,226,'#9fd3ff',26,'center',800,200);T(c,'눈에는 똑같이 보여요',248,278,'#cfe0ff',30)}
];
}catch(e){console.error(e)}
runScenes();
