/* 지권의 변화 6차시 「암석의 순환」 · 장면 그림과 실험 연결
   실험: cr6-core.js 의 CR6.createJourney (돌의 여행) · createRing (순환 고리 만들기). 암석 그림은 CR5.rock · lens.
   과학 약속: 어느 암석이든 지표에 드러나면 퇴적물이 될 수 있고, 녹으면 마그마. 길은 여러 갈래(한 방향 원이 아님).
   표지·도입·예상 화면에는 답(과정 화살표·암석 이름의 변화)을 그리지 않음.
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
bindLab('sc-journey','#jnCv','#jnLog','#jnRe',function(){return CR6.createJourney()});
bindLab('sc-ring','#rgCv','#rgLog','#rgRe',function(){return CR6.createRing()});
}catch(e){console.error(e)}

try{
var TAU=6.28318;
function cl1(v,a,b){return Math.max(a,Math.min(b,v))}
function hs(n){var x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function concept6(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
/* 지금 설명하는 부분만 밝게: 나머지를 어둡게 덮고 노란 테두리 */
function spot(c,t,holes,col){c.save();c.beginPath();c.rect(0,0,1120,760);holes.forEach(function(h){c.roundRect(h[0],h[1],h[2],h[3],28)});c.fillStyle='rgba(3,7,13,.6)';c.fill('evenodd');
  c.strokeStyle=col||'#ffd60a';c.lineWidth=5;c.globalAlpha=.65+.35*Math.sin(t*3);holes.forEach(function(h){c.beginPath();c.roundRect(h[0],h[1],h[2],h[3],28);c.stroke()});c.restore()}
function bubble(c,x,y,r,fromX,fromY,col){c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=3;var a=Math.atan2(y-fromY,x-fromX);
  c.beginPath();c.moveTo(fromX,fromY);c.lineTo(x+Math.cos(a+Math.PI+.9)*r,y+Math.sin(a+Math.PI+.9)*r);c.moveTo(fromX,fromY);c.lineTo(x+Math.cos(a+Math.PI-.9)*r,y+Math.sin(a+Math.PI-.9)*r);c.stroke();
  c.beginPath();c.arc(fromX,fromY,10,0,TAU);c.strokeStyle=col||'#ffd60a';c.lineWidth=5;c.stroke()}
function inset(c,x,y,r,fx,fy,type){bubble(c,x,y,r,fx,fy);CR5.lens(c,x,y,r,type);CR5.ring(c,x,y,r)}
var A=function(){return CR6.arrow};

/* ---------- 도입 · 산·강·바다·땅속의 돌 ---------- */
concept6('sc-look','#lkCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);CR6.land(c,t);
  if(s===1){spot(c,t,[[10,46,400,280]]);inset(c,560,190,110,200,150,'granite');tag(c,'산의 단단한 화강암',560,346,'#fff',32,'rgba(20,14,10,.96)')}
  else if(s===2){spot(c,t,[[340,236,420,160]]);inset(c,260,520,104,420,292,'cong');inset(c,880,520,104,672,372,'sandstone');tag(c,'강가의 둥근 자갈',260,668,'#fff',31,'rgba(20,14,10,.96)');tag(c,'바닷가의 고운 모래',880,668,'#fff',31,'rgba(20,14,10,.96)')}
  else if(s===3){spot(c,t,[[860,200,250,556]],'#ffb36b');CR6.magma(c,690,560,86,66,t,3);bubble(c,690,560,92,968,712,'#ffb36b');CR6.magma(c,690,560,86,66,t,3);tag(c,'땅속의 뜨거운 마그마',690,682,'#ffd2a8',32,'rgba(30,12,6,.96)')}
  else{CR5.rock(c,190,470,70,'granite',{shadow:false});CR5.rock(c,430,540,70,'cong',{shadow:false});CR6.pile(c,670,520,66);CR6.magma(c,900,480,70,54,t,5);
    ['?','?','?'].forEach(function(q,i){label(c,q,[310,552,790][i],[520,550,520][i],'#ffd60a',90,'center',900)});
    tag(c,'서로 아무 상관이 없는 것들일까?',560,690,'#ffd60a',38,'rgba(20,14,10,.97)')}
});

/* ---------- 개념 · 지표에서 ---------- */
concept6('sc-surface','#sfCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);CR6.land(c,t,{smoke:s!==4});
  if(s===1){
    for(var i=0;i<26;i++){var u=(t*.9+hs(i))%1,x=40+hs(i*3)*330,y=40+hs(i*7)*40+u*150;c.strokeStyle='rgba(200,230,255,'+(1-u)*.9+')';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x-6,y+18);c.stroke()}
    for(var k=0;k<7;k++){var v=(t*.35+k/7)%1,px=196+k*9+v*(60+10*k),py=CR6.S(196+k*9)+v*(CR6.S(256+k*19)-CR6.S(196+k*9))-10-Math.abs(Math.sin(v*9))*14;CR5.rock(c,px,py,12-k*.6,'granite',{seed:k+3,shadow:false})}
    spot(c,t,[[10,46,420,290]]);inset(c,610,190,118,232,150,'granite');tag(c,'비바람에 부서지고 깎여요',610,352,'#fff',33,'rgba(20,14,10,.96)')}
  else if(s===2){
    for(var j=0;j<22;j++){var w=(t*.14+j/22)%1,X=230+w*420,Y=CR6.S(X)-2;dot(c,X,Y,4+3*hs(j),['#e8d2a0','#b08a60','#d9c49a'][j%3])}
    spot(c,t,[[230,90,520,330]]);CR6.pile(c,676,560,110);A()(c,620,352,664,470,'#ffd60a',9);
    tag(c,'강물 등에 운반돼 쌓여요',300,480,'#fff',33,'rgba(20,14,10,.96)');tag(c,ok(1)?'퇴적물':'?',676,668,'#ffd60a',36,'rgba(20,14,10,.96)')}
  else if(s===3){
    spot(c,t,[[604,340,296,120]]);
    /* 크게 본 바다 밑: 층이 쌓이며 눌려 굳음 */
    rr(c,150,480,820,260,22,'rgba(10,18,30,.96)');c.strokeStyle='#64aaff';c.lineWidth=3;c.stroke();
    var q=Math.min(1,(t%9)/6);CR6.pile(c,300,610,88);A()(c,420,620,520,620,'#ffd60a',12);
    var rockU=cl1((t%9-6.2)/1,0,1);
    c.save();c.globalAlpha=1-rockU;['cong','sandstone','mudstone'].forEach(function(ty,n){var g=cl1(q*3-n,0,1);if(n>0&&g<=0)return;c.save();c.globalAlpha=(n?g:1)*(1-rockU);var h=44*(1-.16*q);CR5.slab(c,560,656-n*h-(n?(1-g)*30:0),360,h-2,ty,1.1);c.restore()});c.restore();
    if(rockU>0){c.save();c.globalAlpha=rockU;CR5.rock(c,740,628,98,'sandstone',{shadow:false});c.restore()}
    A()(c,740,504,740,548,'#4db4ff',14);
    tag(c,'위에 더 쌓이면 눌리고 굳어요',420,524,'#fff',30,'rgba(20,14,10,.96)');tag(c,ok(2)?'퇴적암':'?',740,724,'#ffd60a',36,'rgba(20,14,10,.96)')}
  else{
    spot(c,t,[[10,46,420,290]]);
    [['granite','화성암',520],['cong','퇴적암',750],['gneiss','변성암',980]].forEach(function(r){CR5.rock(c,r[2],200,82,r[0],{shadow:false});tag(c,r[1],r[2],300,'#fff',32,'rgba(20,14,10,.96)');var d=Math.sin(t*3)*5;A()(c,r[2]-30,340+d,r[2]-84,430+d,'#ffd60a',9)});
    CR6.pile(c,676,560,110);
    tag(c,'지표에 드러나면 어느 암석이든',750,70,'#ffd60a',36,'rgba(20,14,10,.97)');tag(c,ok(1)?'퇴적물이 될 수 있어요':'?',676,668,'#ffd60a',36,'rgba(20,14,10,.96)')}
});

/* ---------- 개념 · 땅속에서 ---------- */
concept6('sc-under','#udCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);CR6.land(c,t);
  if(s===1){spot(c,t,[[10,500,860,138]],'#9fd3ff');var d=Math.sin(t*2.5)*5;CR5.rock(c,430,568,58,'gneiss',{shadow:false});A()(c,430,452+d,430,514,'#4db4ff',14);A()(c,430,690-d,430,628,'#4db4ff',14);A()(c,292+d,568,356,568,'#4db4ff',10);A()(c,568-d,568,504,568,'#4db4ff',10);
    inset(c,800,250,130,470,560,'gneiss');tag(c,'녹지 않고 열·압력을 받아',370,440,'#fff',32,'rgba(20,14,10,.96)');tag(c,ok(3)?'변성암':'?',800,434,'#ffd60a',38,'rgba(20,14,10,.96)')}
  else if(s===2){spot(c,t,[[10,640,860,116]],'#ffb36b');CR6.magma(c,430,698,110,48,t,2);
    CR6.magma(c,430,360,150,112,t,6);A()(c,430,650,430,500,'#ffb36b',14);tag(c,'더 뜨거우면 녹아요',430,214,'#fff',34,'rgba(20,14,10,.96)');tag(c,ok(4)?'마그마':'?',430,360,'#fff',42,'rgba(30,10,4,.92)')}
  else if(s===3){spot(c,t,[[880,230,240,526]],'#ffd60a');
    inset(c,640,200,122,968,300,'basalt');inset(c,640,540,122,990,480,'granite');
    tag(c,'지표에서 빠르게 식어요',350,200,'#fff',30,'rgba(20,14,10,.96)');tag(c,'땅속에서 천천히 식어요',350,540,'#fff',30,'rgba(20,14,10,.96)');tag(c,ok(5)?'둘 다 화성암':'둘 다 ?',640,720,'#ffd60a',36,'rgba(20,14,10,.97)')}
  else{spot(c,t,[[40,40,520,710]],'#dfe8f2');CR5.rock(c,300,570,54,'gneiss',{shadow:false});
    for(var i=0;i<3;i++){var u=(t*.4+i/3)%1;A()(c,300,510-u*200,300,460-u*200,'rgba(255,214,10,'+(1-u*.8)+')',14)}
    CR5.rock(c,300,CR6.S(300)-22,42,'gneiss',{shadow:false});
    tag(c,'땅이 솟고 위가 깎이면',790,300,'#fff',36,'rgba(20,14,10,.97)');tag(c,'땅속 암석도 지표에 드러나요',790,366,'#ffd60a',36,'rgba(20,14,10,.97)')}
});

/* ---------- 개념 · 암석의 순환 그물 ---------- */
concept6('sc-cycle','#cyCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  var g=c.createRadialGradient(560,380,60,560,380,760);g.addColorStop(0,'#24364f');g.addColorStop(1,'#0a111b');c.fillStyle=g;c.fillRect(0,0,W,H);
  var all=Object.keys(CR6.EDGE),shortcut={'ig>meta':1,'sed>sd':1,'meta>mg':1,'meta>sd':1,'ig>mg':1};
  if(s===1){all.forEach(function(k){if(k==='ig>sd'||k==='sd>sed'||k==='sed>meta'||k==='meta>mg'||k==='mg>ig')CR6.edge(c,k,'#ffd60a',7,t)})}
  else if(s===2){all.forEach(function(k){CR6.edge(c,k,'#8ab8ea',6,t)})}
  else if(s===3){all.forEach(function(k){if(!shortcut[k])CR6.edge(c,k,'rgba(93,134,180,.35)',5,null,false)});all.forEach(function(k){if(shortcut[k])CR6.edge(c,k,'#ffd60a',8,t)})}
  else{all.forEach(function(k){CR6.edge(c,k,'#5d86b4',5,t*.25,false)})}
  for(var n in CR6.NODE)CR6.node(c,n,t);
  function two(a,b,x,y){tag(c,a,x,y,'#ffd60a',32,'rgba(20,14,10,.97)');tag(c,b,x,y+54,'#ffd60a',32,'rgba(20,14,10,.97)')}
  if(s===1){two('환경이 바뀌면','다른 것이 돼요',190,656)}
  else if(s===2){two('끊임없이 이어지는','암석의 순환',190,656)}
  else if(s===3){two('길은','여러 갈래!',190,656)}
  else{var cx=940,cy=618,r=70;c.fillStyle='rgba(8,14,24,.92)';c.beginPath();c.arc(cx,cy,r,0,TAU);c.fill();c.strokeStyle='#ffd60a';c.lineWidth=6;c.stroke();
    for(var i=0;i<12;i++){var a=i*TAU/12;c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=4;c.beginPath();c.moveTo(cx+Math.cos(a)*(r-16),cy+Math.sin(a)*(r-16));c.lineTo(cx+Math.cos(a)*(r-7),cy+Math.sin(a)*(r-7));c.stroke()}
    var h=t*.5-1.57;c.strokeStyle='#fff';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(h*6)*48,cy+Math.sin(h*6)*48);c.moveTo(cx,cy);c.lineTo(cx+Math.cos(h)*32,cy+Math.sin(h)*32);c.stroke();
    two('한 바퀴 도는 데','아주 오래 걸려요',190,656)}
});

/* ---------- 표지: 산·강·바다·화산과 땅속 (글자·화살표 없음) ---------- */
COVER=function(c,W,H,t){
  c.save();c.translate(W,0);c.scale(-W/1120,W/1120);c.translate(0,-18);CR6.land(c,t);c.restore();
  var sh=c.createLinearGradient(0,0,1180,0);sh.addColorStop(0,'rgba(5,10,20,.96)');sh.addColorStop(.55,'rgba(5,10,20,.82)');sh.addColorStop(1,'rgba(5,10,20,0)');c.fillStyle=sh;c.fillRect(0,0,1180,H);
  var bt=c.createLinearGradient(0,900,0,H);bt.addColorStop(0,'rgba(5,10,20,0)');bt.addColorStop(1,'rgba(5,10,20,.9)');c.fillStyle=bt;c.fillRect(0,900,W,H-900);
};

/* ---------- 정리 카드 ---------- */
function endBg(c,w,h){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#223349');g.addColorStop(1,'#0b121c');c.fillStyle=g;c.fillRect(0,0,w,h)}
END=[
 function(c,w,h,t){endBg(c,w,h);CR5.rock(c,70,112,48,'granite',{shadow:false});CR6.pile(c,238,110,50);CR5.rock(c,412,112,54,'sandstone',{shadow:false});A()(c,128,112,176,112,'#ffd60a',8);A()(c,300,112,348,112,'#ffd60a',8);
   label(c,'화성암',70,196,'#fff',25,'center',800);label(c,'퇴적물',238,196,'#fff',25,'center',800);label(c,'퇴적암',412,196,'#fff',25,'center',800);label(c,'부서지고 쌓여 굳어요',w/2,h-18,'#ffd60a',27,'center',900)},
 function(c,w,h,t){endBg(c,w,h);CR5.rock(c,70,112,48,'gneiss',{shadow:false});CR6.magma(c,238,112,46,36,t,3);CR5.rock(c,412,112,50,'granite',{shadow:false});A()(c,128,112,176,112,'#ffd60a',8);A()(c,300,112,348,112,'#ffd60a',8);
   label(c,'변성암',70,196,'#fff',25,'center',800);label(c,'마그마',238,196,'#fff',25,'center',800);label(c,'화성암',412,196,'#fff',25,'center',800);label(c,'녹고 식어요',w/2,h-18,'#ffd60a',27,'center',900)},
 function(c,w,h,t){endBg(c,w,h);
   /* 위 퇴적물 · 오른쪽 화성암 · 아래 마그마 · 왼쪽 퇴적암 · 가운데 변성암 (개념 장면과 같은 배치) */
   var P={sd:[248,36],ig:[410,118],mg:[248,200],sed:[86,118],meta:[248,118]};
   Object.keys(CR6.EDGE).forEach(function(k,i){if(k==='sed>sd'||k==='ig>mg')return;var q=k.split('>'),a=P[q[0]],b=P[q[1]],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;A()(c,a[0]+ux*34,a[1]+uy*34,b[0]-ux*34,b[1]-uy*34,'rgba(138,184,234,.85)',4);var u=(t*.4+i*.17)%1;dot(c,a[0]+ux*34+(dx-ux*68)*u,a[1]+uy*34+(dy-uy*68)*u,4,'#ffd60a')});
   CR5.rock(c,P.ig[0],P.ig[1],28,'granite',{shadow:false});CR5.rock(c,P.meta[0],P.meta[1],28,'gneiss',{shadow:false});CR6.magma(c,P.mg[0],P.mg[1],24,18,t,3);CR6.pile(c,P.sd[0],P.sd[1],26);CR5.rock(c,P.sed[0],P.sed[1],28,'cong',{shadow:false});
   label(c,'여러 갈래로 계속 변해요',w/2,h-18,'#ffd60a',27,'center',900)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(0,function(c,w,h,t){var k=EndFx.k(t,3,1.4);if(k===0){EndFx.ring(c,0.139*w,0.355*h,0.101*w,t)}if(k===1){EndFx.flow(c,[[0.253*w,0.369*h],[0.350*w,0.369*h]],t,1.4,'#ffffff');EndFx.ring(c,0.481*w,0.383*h,0.114*w,t)}if(k===2){EndFx.flow(c,[[0.601*w,0.369*h],[0.696*w,0.369*h]],t,1.4,'#ffffff');EndFx.ring(c,0.835*w,0.359*h,0.118*w,t)}});
