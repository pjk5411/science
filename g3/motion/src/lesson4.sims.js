/* 운동과 에너지 4차시 「물체에 한 일」 · 장면 그림과 실험 연결
   실험: mv4-core.js 의 MV4.createPush · createClaw · createPile (그림 도구는 mv1-core.js 의 MV1 과 MV4).
   과학 약속: 힘 화살표(실선)는 작용점에서 시작하고 이동 방향(점선)과 다르게 그린다. 「어느 힘이 한 일」인지 밝힌다.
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
bindLab('sc-push','#puCv','#puLog','#puRe',function(){return MV4.createPush()});
bindLab('sc-claw','#clCv','#clLog','#clRe',function(){return MV4.createClaw()});
bindLab('sc-pile','#piCv','#piLog','#piRe',function(){return MV4.createPile()});
}catch(e){console.error(e)}

try{
var M=MV1,F=MV4,T=M.T,bx=M.box,lg=M.lg,disc=M.disc,ln=M.ln,TAU=6.283185,arr=F.arr;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function tagb(c,s,x,y,w,col,px){bx(c,x-w/2,y,w,62,12,'rgba(5,10,18,.95)',col,3);T(c,s,x,y+43,col,px||32,'center',900,w-24)}

function dash(c,x1,y1,x2,y2){arr(c,x1,y1,x2,y2,'#64d2ff',8,[14,10])}
function force(c,x1,y1,x2,y2,col){arr(c,x1,y1,x2,y2,col||'#ffd60a',11);disc(c,x1,y1,8,'#fff')}
function room(c,W,H,fy){c.fillStyle=lg(c,0,0,0,fy,[[0,'#1c2c46'],[1,'#34506f']]);c.fillRect(0,0,W,fy);c.fillStyle=lg(c,0,fy,0,H,[[0,'#6b7482'],[1,'#2c333f']]);c.fillRect(0,fy,W,H-fy);ln(c,0,fy,W,fy,'#aab4c4',4)}
/* 천장 크레인: 줄 끝에 상자를 매단 채 멈춤 */
function crane(c,x,top,y,k){ln(c,x-110,top,x+110,top,'#f0a91c',22);bx(c,x-34,top-6,68,34,8,'#59616f');ln(c,x,top+24,x,y-96*k-44,'#d6dbe4',5);
  c.strokeStyle='#d6dbe4';c.lineWidth=4;c.beginPath();c.moveTo(x-55*k,y-96*k);c.lineTo(x,y-96*k-48);c.lineTo(x+55*k,y-96*k);c.stroke();disc(c,x,y-96*k-48,9,'#f0a91c');F.crate(c,x-60*k,y,120*k,96*k)}
/* 책상: 펼친 공책·연필·전등 */
function desk(c,x,y){
  bx(c,x-160,y,320,22,8,lg(c,0,y,0,y+22,[[0,'#d79a5b'],[1,'#9a6330']]));ln(c,x-135,y+20,x-135,y+170,'#7a4f27',16);ln(c,x+135,y+20,x+135,y+170,'#7a4f27',16);
  c.fillStyle='#f4f7fb';c.beginPath();c.moveTo(x-110,y-2);c.quadraticCurveTo(x-60,y-30,x-10,y-8);c.quadraticCurveTo(x+40,y-30,x+84,y-2);c.closePath();c.fill();ln(c,x-10,y-9,x-10,y-2,'#9aa5b5',3);
  [0,1,2].forEach(function(i){ln(c,x-86+i*8,y-8-i*5,x-34,y-12-i*4,'#8ea6c4',2)});
  ln(c,x+20,y-22,x+92,y-10,'#ffd60a',9);
  ln(c,x+130,y,x+116,y-80,'#aab4c4',8);ln(c,x+116,y-80,x+78,y-112,'#aab4c4',8);c.fillStyle='#e8533a';c.beginPath();c.moveTo(x+90,y-128);c.lineTo(x+38,y-90);c.quadraticCurveTo(x+80,y-72,x+106,y-104);c.closePath();c.fill();
  var g=c.createRadialGradient(x+60,y-70,4,x+60,y-50,100);g.addColorStop(0,'rgba(255,230,150,.45)');g.addColorStop(1,'rgba(255,230,150,0)');c.fillStyle=g;c.beginPath();c.arc(x+60,y-50,100,0,TAU);c.fill();
}

/* 도입: 책상 · 멈춘 크레인 · 들어 올리는 지게차 (화살표 없음) */
concept('sc-look','#lkCv',function(c,W,H,s,t){
  room(c,W,H,590);
  if(s>=2){crane(c,560,60,360,1.1);F.forklift(c,750,590,.82,40+110*(.5-.5*Math.cos(t*.9)),true)}
  desk(c,190,420);
  if(s>=1)tagb(c,'숙제하는 일',190,660,270,'#64d2ff');
  if(s>=2){tagb(c,'든 채 멈춘 크레인',560,660,330,'#ffd60a',30);tagb(c,'들어 올리는 지게차',925,660,330,'#7cf29a',30)}
  if(s>=3)tagb(c,'과학에서 「일」은?',200,60,360,'#fff',34);
});

/* 개념 1: 과학에서의 일 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  room(c,W,H,600);
  var u=(t%3.2)/2.4;u=Math.min(1,u);
  if(s<3){
    var x=200+420*u,L=150;
    F.crate(c,x,556,200,150);
    [x+34,x+166].forEach(function(wx){disc(c,wx,578,22,'#191c22');disc(c,wx,578,8,'#c9d2de')});
    ln(c,x-10,556,x+210,556,'#c9d2de',12);ln(c,x,550,x-62,440,'#c9d2de',12);ln(c,x-84,440,x-44,440,'#c9d2de',14);
    if(s>=1){force(c,x-64,440,x-64+L,440);T(c,'미는 힘',x+20,412,'#ffd60a',34,'left',900);dash(c,x+20,330,x+260,330);T(c,'이동 방향',x+140,296,'#64d2ff',34,'center',900)}
    if(s>=1){bx(c,200,60,720,150,16,'rgba(5,10,18,.9)','#64d2ff',3);T(c,'힘의 방향과 이동 방향',560,118,'#cfe0ff',34,'center',800);T(c,ok(1)?'힘의 방향으로 이동 → 일을 해요':'힘의 ( ① )으로 이동 → 일을 해요',560,180,'#fff',38,'center',900,680)}
  }else if(s===3){
    var lift=40+150*u;F.forklift(c,230,600,1.15,lift,true);
    var lx=230+1.15*323,ly=600-1.15*(32+lift);
    force(c,lx,ly,lx,ly-170);T(c,'받치는 힘',lx+22,ly-140,'#ffd60a',34,'left',900);
    dash(c,lx+150,ly+10,lx+150,ly-170);T(c,'이동 방향',lx+172,ly-60,'#64d2ff',34,'left',900);
    T(c,'받치는 힘이 상자에 일을 해요',560,700,'#fff',36,'center',900,980);
  }else{
    desk(c,300,420);
    var x2=690+200*u;F.crate(c,x2,600,160,120);force(c,x2,540,x2+130,540);dash(c,x2,440,x2+160,440);
    tagb(c,'일상의 「일」',300,100,330,'#ffb4a8',36);tagb(c,'과학에서의 일',820,100,360,'#7cf29a',36);
    T(c,'힘으로 물체를 이동시켰는지 확인해요',560,704,'#fff',34,'center',900,980);
  }
});

/* 개념 2: 일의 양 = 힘 × 이동 거리 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  if(s<4){
    var rows=[[1,1],[2,1],[1,2]],u=Math.min(1,(t%3)/2);
    rows.forEach(function(r,i){
      var y=200+i*230,n=r[0],d=r[1],U=250,x0=250,x=x0+U*d*u,j,h=64;
      ln(c,60,y,1060,y,'#8ea6c4',4);
      for(j=0;j<=2;j++){ln(c,x0+U*j,y,x0+U*j,y+14,'#e8f0ff',3);T(c,j+' m',x0+U*j,y+46,'#cfe0ff',26,'center',800)}
      for(j=0;j<n;j++)F.crate(c,x,y-j*h,90,h-2);
      force(c,x-10-n*56,y-n*h/2,x-10,y-n*h/2);
      T(c,n*10+' N',x-14-n*56,y-n*h/2-20,'#ffd60a',30,'left',900);
      if(s>=1)T(c,n*10+' N × '+d+' m'+(s>=3?' = '+n*d*10+(ok(3)?' J':' ( ③ )'):''),1076,y-h-8,'#fff',34,'right',900);
    });
    var msg=s===2?'힘 2배 → 일 2배 · 거리 2배 → 일 2배':s>=3?(ok(3)?'1 N × 1 m = 1 J':'1 N × 1 m = 1 ( ③ )'):s>=1?(ok(2)?'힘의 크기 × 힘의 방향으로 이동한 거리':'힘의 크기 × ( ② )'):'';
    T(c,msg,560,742,'#ffd60a',34,'center',900,1000);
  }else{
    room(c,W,H,640);
    var u2=Math.min(1,(t%3)/2.2),y2=640-300*u2;
    ln(c,420,30,420,y2-190,'#d6dbe4',5);F.crate(c,340,y2,160,130);
    force(c,420,y2-130,420,y2-290);T(c,'들어 올리는 힘',444,y2-250,'#ffd60a',32,'left',900);
    force(c,420,y2-60,420,y2+100,'#ff7a6b');T(c,'중력(무게)',444,y2+70,'#ff9a8c',32,'left',900);
    ln(c,250,340,250,640,'#fff',4);M.head(c,250,340,-1.5708,18,'#fff');M.head(c,250,640,1.5708,18,'#fff');T(c,'올라간 높이',232,500,'#fff',32,'right',900);
    bx(c,720,240,370,230,16,'rgba(5,10,18,.9)','#ffd60a',3);T(c,'두 힘의 크기가',905,310,'#fff',32,'center',800);T(c,'같아요',905,358,'#fff',32,'center',800);T(c,'일 = 무게 × 높이',905,435,'#ffd60a',36,'center',900,340);
  }
});

/* 개념 3: 일의 양이 0인 세 경우 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  var X=[30,393,756],W3=334,u=(t%4)/4,i;
  var names=['① 힘이 0','② 이동 거리가 0','③ 방향이 수직'];
  for(i=0;i<3;i++){bx(c,X[i],30,W3,610,18,'#122238','#3b557a',3);if(s>=i+1)T(c,names[i],X[i]+W3/2,92,['#64d2ff','#ffd60a','#7cf29a'][i],34,'center',900,310)}
  /* 얼음판 위의 퍽 */
  bx(c,X[0]+14,470,W3-28,40,8,lg(c,0,470,0,510,[[0,'#dff6ff'],[1,'#7fbfe0']]));
  var px=X[0]+70+150*u;c.fillStyle=lg(c,px-50,0,px+50,0,[[0,'#39404d'],[.5,'#8b95a8'],[1,'#22272f']]);c.beginPath();c.roundRect(px-52,428,104,42,14);c.fill();c.fillStyle='#c9d2de';c.beginPath();c.ellipse(px,430,50,10,0,0,TAU);c.fill();
  if(s>=1){dash(c,X[0]+80,340,X[0]+260,340);T(c,'이동 방향',X[0]+170,310,'#64d2ff',28,'center',900);T(c,'미는 힘 없음',X[0]+167,580,'#fff',30,'center',900)}
  /* 든 채 멈춤 */
  crane(c,X[1]+167,150,460,1);
  if(s>=2){force(c,X[1]+167,364,X[1]+167,230);T(c,'드는 힘',X[1]+185,270,'#ffd60a',28,'left',900);T(c,'움직이지 않음',X[1]+167,580,'#fff',30,'center',900)}
  /* 옆으로 옮기기 */
  var cx=X[2]+110+110*u;crane(c,cx,150,460,1);
  if(s>=3){force(c,cx,364,cx,230);T(c,'드는 힘',cx+16,262,'#ffd60a',28,'left',900);dash(c,X[2]+70,520,X[2]+270,520);T(c,'힘과 이동이 수직',X[2]+167,590,'#fff',30,'center',900,310)}
  if(s>=4)T(c,ok(4)?'힘이 한 일의 양 = 0 J':'힘이 한 일의 양 = ( ④ )',560,712,'#ffd60a',44,'center',900,1000);
});

/* 개념 4: 일과 에너지 */
concept('sc-c4','#c4Cv',function(c,W,H,s,t,ok){
  var G=600,u=(t%4)/4,i;
  c.fillStyle=lg(c,0,0,0,G,[[0,'#1b4a7a'],[1,'#9ccbe6']]);c.fillRect(0,0,W,G);
  var h=1,dep=0;
  if(s<2)h=1;else if(s===2){h=Math.min(1,u*1.5)}else if(s>=3){h=u<.45?1:u<.65?1-Math.pow((u-.45)/.2,2):0;dep=u<.65?0:Math.min(1,(u-.65)/.1)*50}
  var y=480-300*h+dep;
  F.stake(c,560,480+dep,G);
  c.fillStyle=lg(c,0,G,0,H,[[0,'#8a6a43'],[1,'#4a3520']]);c.globalAlpha=.93;c.fillRect(0,G,W,H-G);c.globalAlpha=1;ln(c,0,G,W,G,'#c9a472',5);
  ln(c,450,40,450,G,'#59616f',16);ln(c,670,40,670,G,'#59616f',16);bx(c,430,24,260,30,8,'#39404d');
  if(s<3)ln(c,560,52,560,y-84,'#e8f0ff',5);
  F.weight(c,560,y,150,70,'추');
  if(s===2){force(c,560,y-86,560,y-180);T(c,'올리는 힘',580,y-150,'#ffd60a',30,'left',900);dash(c,700,y+20,700,y-120)}
  if(s>=2){bx(c,760,110,330,190,16,'rgba(5,10,18,.9)','#7cf29a',3);T(c,'추의 에너지',925,170,'#cfe0ff',34,'center',900);T(c,ok(5)?'증가':'( ⑤ )',925,245,'#7cf29a',48,'center',900);if(s>=3){T(c,'→ 말뚝 박는 일',925,285,'#ffd60a',26,'center',900,310)}}
  if(s>=1){ /* 돛단배와 물레방아: 에너지를 가진 것 */
    bx(c,30,330,330,240,16,'rgba(5,10,18,.55)');var bx0=80+80*u;
    c.fillStyle='#8a4a24';c.beginPath();c.moveTo(bx0,500);c.lineTo(bx0+150,500);c.quadraticCurveTo(bx0+120,540,bx0+40,534);c.closePath();c.fill();ln(c,bx0+70,500,bx0+70,370,'#e8f0ff',5);
    c.fillStyle='#f4f7fb';c.beginPath();c.moveTo(bx0+74,374);c.quadraticCurveTo(bx0+170,430,bx0+74,490);c.closePath();c.fill();
    for(i=0;i<3;i++)ln(c,40,390+i*30,70+20*Math.sin(t*3+i),390+i*30,'#cfe9ff',4);
    T(c,'바람이 배를 밀어요',195,362,'#fff',26,'center',900,310);
  }
  if(s>=4){bx(c,760,330,330,160,16,'rgba(5,10,18,.9)','#ffb4a8',3);T(c,'단위: J',925,390,'#fff',40,'center',900);T(c,'일과 같아요',925,450,'#ffb4a8',32,'center',900)}
  T(c,s>=3?'추의 에너지 → 말뚝을 박는 일':s===2?'올리는 일을 해요':'일을 할 수 있는 능력 = 에너지',560,718,'#fff',36,'center',900,980);
});

/* 표지: 저녁 창고, 지게차가 상자를 천천히 들어 올림 (화살표·수치 없음) */
COVER=function(c,W,H,t){
  if(!COVER.bg){var cv=document.createElement('canvas');cv.width=W;cv.height=H;var g=cv.getContext('2d'),i,j;
    g.fillStyle=lg(g,0,0,0,720,[[0,'#101b33'],[1,'#3d4a68']]);g.fillRect(0,0,W,720);
    g.fillStyle=lg(g,0,90,0,520,[[0,'#f6b36a'],[1,'#7b4d74']]);g.fillRect(1500,110,330,420);ln(g,1665,110,1665,530,'#1b2338',12);ln(g,1500,320,1830,320,'#1b2338',12);g.strokeStyle='#1b2338';g.lineWidth=18;g.strokeRect(1500,110,330,420);
    [760,1000,1240].forEach(function(x){ln(g,x,90,x,720,'#27344f',16);ln(g,x+180,90,x+180,720,'#27344f',16);[270,430,590].forEach(function(y,k){ln(g,x-6,y,x+186,y,'#4a5b7d',12);for(j=0;j<2;j++){if((x+k+j)%3===0)continue;F.crate(g,x+10+j*86,y-6,74,60+((k+j)%2)*22)}})});
    g.fillStyle='rgba(16,24,44,.45)';g.fillRect(720,80,760,640);
    g.fillStyle=lg(g,0,720,0,H,[[0,'#59606e'],[1,'#1d222c']]);g.fillRect(0,720,W,H-720);
    for(i=0;i<W;i+=150){ln(g,i,722,i+80,722,'#ffcc33',8)}
    [400,1150,1760].forEach(function(x){ln(g,x,0,x,56,'#8b95a8',5);g.fillStyle='#c9d2de';g.beginPath();g.moveTo(x-50,92);g.quadraticCurveTo(x,36,x+50,92);g.closePath();g.fill();var r=g.createLinearGradient(0,92,0,720);r.addColorStop(0,'rgba(255,230,170,.28)');r.addColorStop(1,'rgba(255,230,170,0)');g.fillStyle=r;g.beginPath();g.moveTo(x-40,92);g.lineTo(x+40,92);g.lineTo(x+230,720);g.lineTo(x-230,720);g.fill()});
    COVER.bg=cv}
  c.drawImage(COVER.bg,0,0);
  F.forklift(c,1120,726,1.65,20+150*(.5-.5*Math.cos(t*.8)),true);
  F.crate(c,940,726,130,110);F.crate(c,956,616,110,90);
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(3,8,16,.55)'],[.4,'rgba(3,8,16,.25)'],[.55,'rgba(3,8,16,0)']]);c.fillRect(0,0,W,700);
};

function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#152238'],[1,'#070c14']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var u=Math.min(1,(t%2.6)/1.8),x=90+200*u;ln(c,30,240,466,240,'#8ea6c4',4);F.crate(c,x,240,110,90);force(c,x-80,196,x,196);dash(c,x+10,110,x+170,110);T(c,'힘',x-80,174,'#ffd60a',28,'left',900);T(c,'이동 방향',x+90,88,'#64d2ff',28,'center',900);T(c,'힘의 방향으로 이동',248,288,'#fff',28,'center',900,470)},
  function(c,w,h,t){endBg(c,w,h);var u=Math.min(1,(t%2.6)/1.8),y=235-120*u;F.crate(c,110,y,110,80);force(c,165,y-80,165,y-145);ln(c,70,115,70,235,'#fff',3);M.head(c,70,115,-1.5708,14,'#fff');M.head(c,70,235,1.5708,14,'#fff');T(c,'일 = 힘 × 거리',350,150,'#fff',30,'center',900,230);T(c,'단위 J(줄)',350,200,'#ffd60a',30,'center',900);ln(c,40,236,300,236,'#8ea6c4',4)},
  function(c,w,h,t){endBg(c,w,h);var u=(t%3)/3,hh=u<.4?u/.4:u<.6?1:u<.8?1-Math.pow((u-.6)/.2,2):0,dep=u<.8?0:18,y=190-120*hh+dep;ln(c,60,222,300,222,'#c9a472',5);ln(c,180,190+dep,180,262+dep,'#c58c50',26);F.weight(c,180,y,100,44,'추');T(c,u<.6?'일을 해 올려요':'말뚝을 박아요',375,150,'#fff',28,'center',900,210);T(c,'에너지',375,196,'#7cf29a',30,'center',900)}
];
}catch(e){console.error(e)}
runScenes();
