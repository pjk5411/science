/* 물질의 상태 변화 1차시 「증발」 · 장면 그림과 실험 연결
   실험: st1-core.js 의 ST1.createPerfume (거름종이 향수 · 저울 · 햇빛과 그늘 · 돋보기) · ST1.createFlask (마개로 막은 플라스크 · 헤어드라이어)
   과학 약속: 증발은 액체 표면에서 운동이 활발한 입자가 떨어져 나와 기체가 되는 현상. 입자가 스스로 운동하기 때문.
   수증기·에탄올 기체는 보이지 않으므로 김을 그리지 않음. 입자의 종류·크기·수는 그대로. 공기 입자는 그리지 않음.
   크기·입자 수·시간은 과장(화면에 밝힘).
   이 차시에서 다루지 않음: 분자, 끓음·끓는점, 기화·응결이라는 이름(4차시), 확산(2차시), 증발이 잘 되는 조건 목록.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make,onStep){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 .80으로 줄인 만큼 그림 속 글자(30px 이하)는 ×1.32 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.32):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:28px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight});
    rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);if(core.down(p[0],p[1])){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  core.draw(c);
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s,instant){if(onStep)onStep(core,s,instant);core.draw(c)}});
  return core;
}
bindLab('sc-perfume','#perfCv','#perfLog','#perfRe',function(){return ST1.createPerfume()});
bindLab('sc-flask','#flaskCv','#flaskLog','#flaskRe',function(){return ST1.createFlask()});
}catch(e){console.error(e)}

try{
function cl1(v){return Math.max(0,Math.min(1,v))}
function sm(u){u=cl1(u);return u*u*(3-2*u)}
/* 웅덩이 윤곽 (매번 같은 모양) */
var PUD=[];for(var i=0;i<36;i++){var a=i/36*6.2832;PUD.push(1+.10*Math.sin(a*3+.7)+.07*Math.sin(a*5+2.1)+.05*Math.sin(a*7+4))}
function blob(c,x,y,rx,ry,k){c.beginPath();for(var i=0;i<=36;i++){var j=i%36,a=j/36*6.2832,r=PUD[j]*(k||1);var px=x+Math.cos(a)*rx*r,py=y+Math.sin(a)*ry*r;if(!i)c.moveTo(px,py);else{var jp=(j+35)%36,ap=jp/36*6.2832,rp=PUD[jp]*(k||1),mx=(x+Math.cos(ap)*rx*rp+px)/2,my=(y+Math.sin(ap)*ry*rp+py)/2;c.quadraticCurveTo(x+Math.cos(ap)*rx*rp,y+Math.sin(ap)*ry*rp,mx,my)}}c.closePath()}
function tree(c,x,y,s,col){c.fillStyle='#4a3626';c.fillRect(x-4*s,y-40*s,8*s,40*s);
  [[0,-70,34],[-22,-56,26],[22,-54,27],[-10,-88,24],[14,-86,22]].forEach(function(b,i){var g=c.createRadialGradient(x+(b[0]-8)*s,y+(b[1]-10)*s,2,x+b[0]*s,y+b[1]*s,b[2]*s);g.addColorStop(0,col[0]);g.addColorStop(1,col[1]);c.fillStyle=g;c.beginPath();c.arc(x+b[0]*s,y+b[1]*s,b[2]*s,0,6.2832);c.fill()})}
/* 운동장 (1120×760 좌표) · k: 해가 난 정도 0~1, dry: 마른 정도 0~1, tray: 쟁반 물 남은 정도(없으면 -1) */
function yard(c,k,dry,tray,t,X){
  X=X||0;var W=1120,H=760,HZ=372;
  var sky=c.createLinearGradient(0,0,0,HZ);
  function mix(a,b,u){return 'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*u)}).join(',')+')'}
  sky.addColorStop(0,mix([96,106,120],[58,140,230],k));sky.addColorStop(1,mix([150,158,168],[188,224,255],k));c.fillStyle=sky;c.fillRect(-X,0,W+X,HZ+2);
  if(k>0){var sx=940,sy=96,g=c.createRadialGradient(sx,sy,8,sx,sy,190);g.addColorStop(0,'rgba(255,252,225,'+k+')');g.addColorStop(.18,'rgba(255,232,140,'+(.85*k)+')');g.addColorStop(1,'rgba(255,232,140,0)');c.fillStyle=g;c.fillRect(sx-200,0,400,300)}
  /* 구름 */
  [[150,96,1],[420,60,.8],[700,120,1.1]].forEach(function(q,i){var x=q[0]+(t*6*(i+1))%60,s=q[2],a=k>0?.8:.95;c.fillStyle=k>0?'rgba(255,255,255,'+a+')':'rgba(205,210,218,'+a+')';
    [[0,0,38],[34,-14,32],[66,2,30],[30,10,34],[-30,8,26]].forEach(function(b){c.beginPath();c.arc(x+b[0]*s,q[1]+b[1]*s,b[2]*s,0,6.2832);c.fill()})});
  /* 학교 건물 */
  var bx=80,by=196;c.fillStyle='#d8d2c6';c.fillRect(bx,by,760,176);c.fillStyle='#b9b2a5';c.fillRect(bx,by,760,12);c.fillStyle='#8f877a';c.fillRect(bx-10,by-14,780,16);
  for(var r=0;r<3;r++)for(var j=0;j<14;j++){var wx=bx+22+j*52,wy=by+26+r*48;c.fillStyle=k>0?'#7fb4df':'#7d8a98';c.fillRect(wx,wy,36,30);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(wx,wy,36,6);c.fillStyle='#a79f92';c.fillRect(wx-2,wy+30,40,4)}
  c.fillStyle='#6b5d4c';c.fillRect(bx+352,by+122,56,54);c.fillStyle='#4b4136';c.fillRect(bx+378,by+122,4,54);
  /* 나무 · 울타리 */
  for(var q=0;q<6;q++)tree(c,880+q*44,372,1.05+(q%2)*.15,k>0?['#6fcf63','#2e7a33']:['#5c9a55','#2f5a32']);
  if(X>0)for(var q2=0;q2<Math.ceil(X/46)+1;q2++)tree(c,40-q2*46,372,1.1+(q2%2)*.12,k>0?['#6fcf63','#2e7a33']:['#5c9a55','#2f5a32']);
  tree(c,40,372,1.2,k>0?['#6fcf63','#2e7a33']:['#5c9a55','#2f5a32']);
  c.strokeStyle='rgba(60,70,60,.8)';c.lineWidth=3;c.beginPath();c.moveTo(-X,352);c.lineTo(W,352);c.moveTo(-X,330);c.lineTo(W,330);c.stroke();for(var f=-Math.floor(X/28)*28;f<W;f+=28){c.beginPath();c.moveTo(f,322);c.lineTo(f,372);c.stroke()}
  /* 운동장 흙 */
  var gr=c.createLinearGradient(0,HZ,0,H);gr.addColorStop(0,mix([170,146,112],[214,184,140],k));gr.addColorStop(1,mix([150,124,92],[196,164,118],k));c.fillStyle=gr;c.fillRect(-X,HZ,W+X,H-HZ);
  c.fillStyle='rgba(120,96,70,.18)';for(var s=0;s<260;s++){var px=((Math.abs(Math.sin(s*12.9898+4.1)*43758.5453)%1)*(W+X))-X,py=HZ+8+(((Math.abs(Math.sin(s*78.233+1.3)*24634.6345)%1)*(H-HZ-8)));c.beginPath();c.arc(px,py,1.4+(s%3)*.6,0,6.2832);c.fill()}
  /* 젖은 흙 (마를수록 옅어짐) */
  var wet=1-dry;if(wet>.01){c.save();c.globalAlpha=.55*wet;c.fillStyle='#5f4630';blob(c,500,566,430,150,1);c.fill();blob(c,170,700,170,60,1);c.fill();blob(c,950,520,150,40,1);c.fill();c.restore()}
  /* 운동장 선 */
  c.strokeStyle='rgba(255,255,255,'+(.55-.25*wet)+')';c.lineWidth=5;c.beginPath();c.moveTo(-20-X,700);c.quadraticCurveTo(560,600,1140,700);c.stroke();
  /* 웅덩이 */
  var ps=Math.max(.08,1-.9*dry);
  c.save();c.fillStyle='rgba(60,44,30,.55)';blob(c,500,566,300*ps+14,74*ps+8,1);c.fill();
  var pw=c.createLinearGradient(0,566-80,0,566+80);pw.addColorStop(0,mix([120,130,145],[120,180,240],k));pw.addColorStop(1,mix([80,90,105],[70,120,180],k));c.fillStyle=pw;blob(c,500,566,300*ps,74*ps,1);c.fill();
  blob(c,500,566,300*ps,74*ps,1);c.clip();
  c.fillStyle='rgba(216,210,198,.35)';c.fillRect(500-220,566-60*ps,300,26*ps);
  c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=3;for(var w=0;w<3;w++){var rr0=((t*.35+w/3)%1);c.globalAlpha=(1-rr0)*.6;c.beginPath();c.ellipse(430,560,30+120*rr0*ps,8+30*rr0*ps,0,0,6.2832);c.stroke()}
  c.globalAlpha=1;if(k>0){c.fillStyle='rgba(255,250,220,'+(.7*k)+')';c.beginPath();c.ellipse(620,548,26*ps+6,6*ps+2,0,0,6.2832);c.fill()}
  c.restore();
  /* 쟁반 */
  if(tray>=0){var tx=900,ty=640;c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(tx+10,ty+26,150,22,0,0,6.2832);c.fill();
    var mg=c.createLinearGradient(tx-150,0,tx+150,0);mg.addColorStop(0,'#8e959e');mg.addColorStop(.3,'#eef1f4');mg.addColorStop(.6,'#b8bec6');mg.addColorStop(1,'#d9dde2');
    c.fillStyle=mg;rr(c,tx-150,ty-20,300,44,20);c.fill();c.fillStyle='#c9ced5';c.beginPath();c.ellipse(tx,ty-16,138,22,0,0,6.2832);c.fill();
    c.fillStyle='#a3aab3';c.beginPath();c.ellipse(tx,ty-12,122,16,0,0,6.2832);c.fill();
    if(tray>.02){c.fillStyle=mix([120,130,145],[130,190,245],k);c.globalAlpha=.75;c.beginPath();c.ellipse(tx,ty-12,118*Math.sqrt(tray),15*Math.sqrt(tray),0,0,6.2832);c.fill();c.globalAlpha=1;
      c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(tx-30,ty-16,30*Math.sqrt(tray),3,0,0,6.2832);c.fill()}
    label(c,'스테인리스 쟁반',tx,ty+64,'#2b2418',20,'center',800)}
}

/* 도입 · 비 그친 뒤 운동장 */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ts2=-1,ts3=-1,now=0;
  function draw(t){now=t;
    if(st>=2&&ts2<0)ts2=t;if(st<2)ts2=-1;if(st>=3&&ts3<0)ts3=t;if(st<3)ts3=-1;
    var k=ts2<0?0:sm((t-ts2)/1.4),dry=ts2<0?0:sm((t-ts2-.6)/9),tray=st<3?-1:1-.8*sm((t-ts3)/8);
    c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();yard(c,k,dry,tray,t);c.restore();
    if(st>=2){var hrs=Math.round(dry*3*10)/10;tag(c,'비 그친 뒤 '+(hrs<.1?'조금 지남':'약 '+Math.max(1,Math.round(dry*3))+'시간'),170,700,'#fff',20)}
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;ts2=-1;ts3=-1;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* 개념 · 액체 속 입자와 표면에서 떨어져 나가는 입자 */
(function(){
  var cv=$('#evapCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,lt=0,st=0,acc=0,L=null;
  function make(){L=ST1.makeLiquid({x0:180,x1:940,yb:676,n:84,r:16,v0:86,top:40,col:'#bfe3ff',edge:'#3f88c9'});acc=0}
  make();
  function draw(){
    c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    var sY=L.surf();
    /* 그릇 단면 */
    c.fillStyle='rgba(60,140,220,.20)';c.fillRect(180,sY,760,690-sY);
    L.draw(c,st>=2);
    c.strokeStyle='rgba(220,235,255,.85)';c.lineWidth=6;c.beginPath();c.moveTo(170,120);c.lineTo(170,690);c.lineTo(950,690);c.lineTo(950,120);c.stroke();
    var my=(sY+690)/2;c.strokeStyle='#cfe8ff';c.lineWidth=3;c.beginPath();c.moveTo(150,sY+4);c.lineTo(140,sY+4);c.lineTo(140,686);c.lineTo(150,686);c.stroke();label(c,'액체',84,my+10,'#cfe8ff',26,'center',800);
    label(c,'공기 중',560,96,'#c8d2dc',24,'center',800);
    if(st>=2){c.save();c.setLineDash([10,8]);c.strokeStyle='#ffd60a';c.lineWidth=3;c.beginPath();c.moveTo(176,sY+4);c.lineTo(944,sY+4);c.stroke();c.restore();
      label(c,'표면',1000,sY+12,'#ffd60a',26,'center',900)}
    if(st>=3)tag(c,'증발 · 액체 → 기체',560,170,'#ffd60a',30);
    if(st>=4){var bx=1030,by=300;rr(c,972,240,130,250,14,'rgba(255,255,255,.07)');
      ball(c,bx,by,16);label(c,'기체',bx,by+44,'#ffd60a',20,'center',800);ball(c,bx,by+110,16);label(c,'액체',bx,by+154,'#cfe8ff',20,'center',800);
      label(c,'크기 같음',bx,by+184,'#fff',18,'center',800)}
    label(c,'입자 크기 과장 · 공기 입자는 그리지 않음',W-20,H-18,'rgba(255,255,255,.55)',18,'right',600);
  }
  function ball(c,x,y,r){var g=c.createRadialGradient(x-r*.35,y-r*.4,r*.15,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(.35,'#bfe3ff');g.addColorStop(1,'#3f88c9');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,6.2832);c.fill()}
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;
    if(st>=2&&L.liq.length>20){acc+=dt;if(acc>1.1){acc=0;L.launch()}}
    L.step(dt,1);draw();rf=requestAnimationFrame(lp)}
  draw();reg('sc-evap',{enter:function(){lt=0;make();cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw()}});
})();

/* 표지 모션: 해가 난 운동장에서 웅덩이가 천천히 줄어듦 (김·화살표 그림 없음) */
COVER=function(c,W,H,t){
  var s=H/760,X=W/s-1120;
  c.save();c.translate(X*s,0);c.scale(s,s);yard(c,1,Math.min(.75,t*.05),-1,t,X);c.restore();
  /* 왼쪽 제목 자리만 살짝 어둡게 */
  var sh=c.createLinearGradient(0,0,W*.62,0);sh.addColorStop(0,'rgba(8,12,20,.66)');sh.addColorStop(1,'rgba(8,12,20,0)');c.fillStyle=sh;c.fillRect(0,0,W*.62,H);
};

/* 정리 카드 */
var EL=[null,null],EC=[0,0];
function endLiq(i,w,h){if(!EL[i])EL[i]=ST1.makeLiquid({x0:30,x1:w-30,yb:h-24,n:i?40:30,r:11,v0:60,top:20,col:'#bfe3ff',edge:'#3f88c9'});return EL[i]}
function endTick(i,L,t){var dt=Math.min(.05,Math.max(0,t-EC[i]));EC[i]=t;if(L.liq.length<14)L.fill(i?40:30);return dt}
END=[
  /* ① 증발: 웅덩이 물이 기체가 되어 줄어듦 (김은 그리지 않음) */
  function(c,w,h,t){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3a8ce6');g.addColorStop(.42,'#bfe0ff');g.addColorStop(.42,'#d6b88c');g.addColorStop(1,'#bf9d70');c.save();rr(c,0,0,w,h,16);c.clip();c.fillStyle=g;c.fillRect(0,0,w,h);
    var sg=c.createRadialGradient(w-70,46,4,w-70,46,90);sg.addColorStop(0,'rgba(255,250,220,1)');sg.addColorStop(.3,'rgba(255,226,130,.8)');sg.addColorStop(1,'rgba(255,226,130,0)');c.fillStyle=sg;c.fillRect(w-170,0,170,150);
    var u=(t*.12)%1,k=Math.max(.12,1-sm(u*1.3));c.fillStyle='rgba(80,58,38,.45)';blob(c,w/2,h*.72,150*k+10,40*k+6,1);c.fill();c.fillStyle='#5f9be0';blob(c,w/2,h*.72,150*k,40*k,1);c.fill();
    c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(w/2+40*k,h*.72-12*k,24*k,4,0,0,6.2832);c.fill();c.restore();
    tag(c,'물(액체) → 기체 · 증발',w/2,40,'#ffd60a',22)},
  /* ② 표면의 활발한 입자가 떨어져 나감 · 입자는 스스로 운동 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var L=endLiq(1,w,h),dt=endTick(1,L,t);if(Math.random()<dt*.9)L.launch();L.step(dt,1);
    var sY=L.surf();c.fillStyle='rgba(60,140,220,.22)';c.fillRect(30,sY,w-60,h-24-sY);L.draw(c,true);
    c.save();c.setLineDash([8,6]);c.strokeStyle='#ffd60a';c.lineWidth=2;c.beginPath();c.moveTo(30,sY+3);c.lineTo(w-30,sY+3);c.stroke();c.restore();
    label(c,'입자가 스스로 운동해요',w/2,34,'#ffd60a',22,'center',900)},
  /* ③ 마개로 막으면 저울 숫자 그대로 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var cx=w/2,u=(t*.12)%1,k=1-sm(u*1.4);
    c.fillStyle='#b9bec6';rr(c,cx-120,h-58,240,40,10);c.fill();c.fillStyle='#1b2a22';rr(c,cx-60,h-52,120,28,6);c.fill();label(c,'132.48 g',cx,h-30,'#7dff9b',20,'center',800);
    c.strokeStyle='rgba(225,240,255,.85)';c.lineWidth=3;c.beginPath();c.moveTo(cx-22,58);c.lineTo(cx-22,96);c.quadraticCurveTo(cx-80,150,cx-84,h-66);c.lineTo(cx+84,h-66);c.quadraticCurveTo(cx+80,150,cx+22,96);c.lineTo(cx+22,58);c.stroke();
    c.fillStyle='#7b3b33';rr(c,cx-28,40,56,26,5);c.fill();
    if(k>.02){c.fillStyle='rgba(190,225,255,.6)';c.beginPath();c.ellipse(cx,h-72,70*Math.sqrt(k),6*k+2,0,0,6.2832);c.fill()}
    label(c,'마개로 막으면',20,34,'#c8d2dc',19,'left',800);label(c,'질량 그대로',w-20,34,'#ffd60a',22,'right',900)}
];
}catch(e){console.error(e)}
runScenes();
