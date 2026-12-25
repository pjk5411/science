/* 동물과 에너지 4차시 「쉬지 않는 펌프」 · 장면 그림과 실험 연결
   실험: an4-core.js 의 AN4.createBeat · createThread (심장 그림은 AN4.heart / outside, 몸 그림은 AN2.body).
   과학 약속: 마주 본 모습(그 사람의 오른쪽 = 화면 왼쪽), 좌심실 벽이 가장 두껍다, 판막은 한쪽으로만 열린다.
   표지·도입에는 방 이름·판막을 그리지 않는다. 정답 이름표는 번호 빈칸이 열린 뒤에 나온다.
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
  cv.addEventListener('contextmenu',function(e){e.preventDefault()});
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-beat','#btCv','#btLog','#btRe',function(){return AN4.createBeat()});
bindLab('sc-thread','#thCv','#thLog','#thRe',function(){return AN4.createThread()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,P=AN1,Q=AN2,M=AN4,T=P.T,bx=P.box,lg=P.lg,el=P.el;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function nm(c,s,x,y,col,px,line){M.name(c,s,x,y,px||32,col,line)}
/* 심장 좌표(640×760) 안의 점 → 그림판 좌표 */
function at(ox,oy,k,x,y){return [ox+x*k,oy+y*k]}
function heartAt(c,ox,oy,k,o){c.save();c.translate(ox,oy);c.scale(k,k);M.heart(c,o);c.restore()}
function lead(c,x1,y1,x2,y2,col){c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();el(c,x2,y2,6,6,0,col)}
/* 심장 박동 흉내: 심방이 먼저, 이어서 심실 (0~1 주기) */
function beat(t,per){var f=(t%per)/per;return {a:f<.25?Math.sin(f/.25*Math.PI):0,v:f>.28&&f<.68?Math.sin((f-.28)/.4*Math.PI):0}}

/* 도입: 손펌프로 물 옮기기 (밸브는 그리지 않음) */
function pumpScene(c,t){
  var sq=Math.pow(Math.max(0,Math.sin(t*2.6)),2);
  function tank(x,level){bx(c,x-130,330,260,260,18,'rgba(160,210,255,.08)','#9fc8ea',5);var h=level*230;c.fillStyle='rgba(80,170,240,.75)';c.fillRect(x-124,586-h,248,h)}
  var f=(t*.04)%1;tank(190,.78-f*.4);tank(930,.25+f*.4);
  function pipe(){c.lineCap='round';c.lineJoin='round';c.strokeStyle='#9fc8ea';c.lineWidth=40;c.beginPath();c.moveTo(230,540);c.lineTo(230,230);c.lineTo(440,230);c.moveTo(680,230);c.lineTo(890,230);c.lineTo(890,330);c.stroke();c.strokeStyle='#2f6f9e';c.lineWidth=28;c.stroke()}
  pipe();
  var i,L=[[230,540],[230,230],[440,230]],R=[[680,230],[890,230],[890,330]];
  function along(P,p){var d=[],s=0,i;for(i=0;i<P.length-1;i++){d[i]=Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]);s+=d[i]}var q=p*s;for(i=0;i<d.length;i++){if(q<=d[i]){var u=q/d[i];return [P[i][0]+(P[i+1][0]-P[i][0])*u,P[i][1]+(P[i+1][1]-P[i][1])*u]}q-=d[i]}return P[P.length-1]}
  var flow=t*2.6/TAU/2.2;
  [L,R].forEach(function(P){for(i=0;i<6;i++){var q=along(P,(i/6+flow)%1);el(c,q[0],q[1],8,8,0,'#e6f6ff')}});
  var ry=110*(1-.28*sq);
  c.fillStyle=P.rg(c,530,200,10,170,[[0,'#d98a7a'],[.6,'#b4564c'],[1,'#7c332e']]);c.beginPath();c.ellipse(560,232,128,ry,0,0,TAU);c.fill();c.strokeStyle='#5a221f';c.lineWidth=4;c.stroke();
  el(c,520,232-ry*.45,46,18,-.3,'rgba(255,255,255,.28)');
  [[438],[682]].forEach(function(v){bx(c,v[0]-22,206,44,52,8,'#8fa3b3','#4d6070',3)});
  c.fillStyle='#ffd60a';[[-1],[1]].forEach(function(s){var y=232+s[0]*(ry+44);c.fillRect(550,y-(s[0]>0?0:26),20,26);c.beginPath();c.moveTo(560,232+s[0]*(ry+8));c.lineTo(538,232+s[0]*(ry+34));c.lineTo(582,232+s[0]*(ry+34));c.fill()});
}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#1c2f48'],[1,'#111a28']]);c.fillRect(0,0,W,H);
  if(s===2){var b=beat(t,.95);c.save();c.translate(560,372);c.scale(.86-.012*b.v,.86-.012*b.v);c.translate(-348,-380);M.outside(c,t);c.restore();T(c,'가슴 속 심장',560,724,'#ff9d8f',44,'center',900)}
  else{c.fillStyle=lg(c,0,590,0,640,[[0,'#b98a5c'],[1,'#6d4a2c']]);c.fillRect(0,590,W,30);pumpScene(c,t);nm(c,'손펌프',560,56,'#ffd60a',40);
    if(s===3){bx(c,180,642,760,92,20,'rgba(5,10,18,.94)','#9fd3ff',3);T(c,'영양소 → 혈액 → 온몸의 세포',560,702,'#9fd3ff',38,'center',900)}
    else T(c,'쥐었다 폈다 → 물이 옮겨 가요',560,690,'#cfe0ff',38,'center',800)}
  if(s>=4){bx(c,0,0,W,H,0,'rgba(6,10,16,.94)');T(c,'혈액은 왜',560,340,'#fff',62,'center',900);T(c,'거꾸로 가지 않을까?',560,450,'#ffd60a',62,'center',900)}
});

/* 개념 0: 심장 · 혈관 · 혈액 */
concept('sc-c0','#c0Cv',function(c,W,H,s,t,ok){
  var K=.84,a=.7+.3*Math.sin(t*4),b=beat(t,.95),hx=322,hy=425;
  c.save();c.translate(10,0);c.scale(K,K);Q.body(c,0,0,1);
  /* 혈관(아주 일부) */
  var VL=[[[318,405],[316,350],[300,320],[292,260],[286,190]],[[326,400],[356,348],[420,350],[466,400],[478,520],[490,640],[500,720]],[[306,404],[268,350],[196,356],[156,420],[140,540],[132,660],[122,740]],[[320,440],[330,540],[322,660],[356,720],[370,890]],[[316,540],[300,660],[268,720],[256,890]]];
  VL.forEach(function(L,i){c.lineCap='round';c.lineJoin='round';function tr(){c.beginPath();c.moveTo(L[0][0],L[0][1]);for(var j=1;j<L.length-1;j++)c.quadraticCurveTo(L[j][0],L[j][1],(L[j][0]+L[j+1][0])/2,(L[j][1]+L[j+1][1])/2);c.lineTo(L[L.length-1][0],L[L.length-1][1])}
    tr();if(s===2){c.strokeStyle='rgba(255,214,10,.55)';c.lineWidth=20;c.stroke()}c.strokeStyle='#7c2a2c';c.lineWidth=10;c.stroke();c.strokeStyle='#e0605a';c.lineWidth=6;c.stroke();
    if(s>=3){tr();c.setLineDash([2,34]);c.lineDashOffset=-t*46-i*9;c.strokeStyle='#ffd9d0';c.lineWidth=9;c.stroke();c.setLineDash([])}});
  /* 심장: 가운데에서 그 사람의 왼쪽(화면 오른쪽)으로 조금 */
  if(s===1){c.save();c.globalAlpha=a;el(c,hx,hy,70,70,0,null,'#ffd60a',7);c.restore()}
  var hk=.2*(s===1?1.04-.05*b.v:1);c.save();c.translate(hx,hy);c.rotate(.12);c.scale(hk,hk);c.translate(-350,-420);M.outside(c,t);c.restore();
  c.restore();
  function card(y,name,what,col,on){bx(c,610,y,480,140,20,on?'#1b2f47':'#121d2b',on?col:'rgba(255,255,255,.14)',on?5:2);T(c,name,850,y+58,on?col:'#8b95a3',42,'center',900);T(c,what,850,y+112,on?'#fff':'#8b95a3',32,'center',800,450)}
  if(s>=1)card(70,'심장','혈액을 밀어 보내요','#ffd60a',s===1);
  if(s>=2)card(240,'혈관','혈액이 지나는 길','#ff9d8f',s===2);
  if(s>=3)card(410,'혈액','물질을 실어 날라요','#9fd3ff',s===3);
  if(s>=4)card(580,ok(1)?'순환계':'?','심장 + 혈관 + 혈액','#7cf29a',true);
  if(!s)T(c,'혈액을 나르는 곳을 찾아요',850,390,'#cfe0ff',38);
});

/* 개념 1: 네 개의 방과 혈관 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  var k=.98,ox=216,oy=10,hl=null;
  if(s===1)hl=['RA','LA','RV','LV'];if(s===2)hl=['RA','LA'];if(s===3)hl=['RV','LV'];if(s===4)hl=['vc','pv','RA','LA'];if(s===5)hl=['pa','ao','RV','LV'];
  heartAt(c,ox,oy,k,{t:t,hl:hl});
  function p(x,y){return at(ox,oy,k,x,y)}
  var room=[['우','좌',190,300,436,296,2,'심방'],['우','좌',224,490,426,500,3,'심실']];
  room.forEach(function(r){var see=s>=r[6]&&ok(r[6]),a=p(r[2],r[3]),b=p(r[4],r[5]);
    nm(c,see?r[0]+r[7]:'?',a[0],a[1],'#fff',34,s===r[6]?'#ffd60a':null);nm(c,see?r[1]+r[7]:'?',b[0],b[1],'#fff',34,s===r[6]?'#ffd60a':null)});
  function tagv(s_,x,y,px,py,on){var q=p(px,py);lead(c,x,y,q[0],q[1],on?'#ffd60a':'rgba(255,255,255,.5)');nm(c,s_,x,y,on?'#ffd60a':'#fff',32,on?'#ffd60a':null)}
  if(s>=4){tagv('대정맥',150,70,184,90,s===4);tagv('대정맥',110,640,90,640,s===4);tagv('폐정맥',990,430,590,340,s===4)}
  if(s>=5){tagv('폐동맥',990,120,590,190,s===5);tagv('대동맥',700,40,400,96,s===5);tagv('폐동맥',110,200,90,185,s===5)}
  nm(c,'그 사람의 오른쪽',150,730,'#9fd3ff',27);nm(c,'그 사람의 왼쪽',960,730,'#9fd3ff',27);
});

/* 개념 2: 한쪽으로만 열리는 문 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#173049'],[1,'#101c2b']]);c.fillRect(0,0,W,H);
  var f=(t%4)/4,v=s===3?Math.min(1,t/.7):s>=4?beat(t,3).v:0,aa=s>=4?beat(t,3).a:0,open=v<.12;
  if(s===1){open=true}
  var k=.9,ox=-20,oy=28;
  heartAt(c,ox,oy,k,{t:t,a:aa,v:v,av:open?1:0,sl:!open?1:0,hl:s===1?['avv','slv']:s===2?['avv']:s===3?['slv']:null});
  /* 흐름 화살표 */
  function flow(P,n){for(var i=0;i<n;i++){var u=(i/n+t*.55)%1,x=P[0][0]+(P[1][0]-P[0][0])*u,y=P[0][1]+(P[1][1]-P[0][1])*u,q=at(ox,oy,k,x,y);el(c,q[0],q[1],10,10,0,'#ff5a50','#fff',2)}}
  if(s>=2){if(open){flow([[188,320],[196,480]],4);flow([[428,320],[424,480]],4)}else{flow([[262,420],[268,300]],3);flow([[340,420],[324,270]],3)}}
  function card(y,head,a,b,on,col){bx(c,600,y,490,200,20,on?'#1b2f47':'#121d2b',on?col:'rgba(255,255,255,.14)',on?5:2);T(c,head,845,y+56,on?col:'#8b95a3',38,'center',900);T(c,a,845,y+116,on?'#fff':'#8b95a3',33,'center',800,460);T(c,b,845,y+168,on?'#fff':'#8b95a3',33,'center',800,460)}
  if(s>=1)card(50,ok(4)?'판막':'?','심방 ↔ 심실 사이','심실 ↔ 동맥 사이',s===1,'#ffd60a');
  if(s>=2)card(280,'심실이 펴질 때','방 사이: 열림','동맥 쪽: 닫힘',s===2||(s>=4&&open),'#9fd3ff');
  if(s>=3)card(510,'심실이 조일 때','방 사이: 닫힘','동맥 쪽: 열림',s===3||(s>=4&&!open),'#ff9d8f');
  if(!s)T(c,'문이 어디에 있을까?',845,390,'#cfe0ff',42);
});

/* 개념 3: 벽의 두께 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t){
  var k=.9,ox=-30,oy=28,hl=s===1?['wallA']:s===2?['RV']:s===3?['LV']:null,b=s>=4?beat(t,1.6):{a:0,v:0};
  heartAt(c,ox,oy,k,{t:t,a:b.a,v:b.v,av:b.v<.12?1:0,sl:b.v<.12?0:1,hl:hl});
  /* 벽 두께 자: 같은 높이에서 바깥벽을 가로질러 */
  function ruler(x1,x2,y,col){var p=at(ox,oy,k,x1,y),q=at(ox,oy,k,x2,y);c.strokeStyle=col;c.lineWidth=8;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.stroke();c.lineWidth=5;[p,q].forEach(function(u){c.beginPath();c.moveTo(u[0],u[1]-16);c.lineTo(u[0],u[1]+16);c.stroke()})}
  if(s===2)ruler(136,164,462,'#ffd60a');
  if(s===3)ruler(474,558,462,'#ffd60a');
  function row(y,head,where,w,on,col){bx(c,590,y,500,170,20,on?'#1b2f47':'#121d2b',on?col:'rgba(255,255,255,.14)',on?5:2);T(c,head,840,y+52,on?col:'#8b95a3',36,'center',900);T(c,where,840,y+102,on?'#fff':'#8b95a3',32,'center',800,470);bx(c,840-w/2,y+122,w,30,8,on?'#d9776d':'#6a4a50','#4d171c',2)}
  if(s>=1&&s<4){row(60,'심방','→ 바로 아래 심실',60,s===1,'#ffd60a')}
  if(s>=2&&s<4){row(250,'우심실','→ 폐 (가까운 곳)',120,s===2,'#9fd3ff')}
  if(s>=3&&s<4){row(440,'좌심실','→ 온몸 (먼 곳까지)',340,s===3,'#ff9d8f');T(c,'막대 = 벽 두께 (대략)',840,660,'#cfe0ff',28)}
  if(s>=4){bx(c,610,200,470,330,24,'#1b2130','#7cf29a',3);T(c,'심장 → 혈관',845,285,'#ff9d8f',44,'center',900);T(c,'↓',845,360,'#fff',46,'center',900);T(c,'온몸 · 폐',845,420,'#fff',44,'center',900);T(c,'↺ 다시 심장으로',845,495,'#7cf29a',42,'center',900,440)}
  if(!s)T(c,'벽을 비교해 봐요',840,390,'#cfe0ff',42);
});

/* 표지: 뛰는 심장과 퍼지는 소리 고리 (방·판막·이름표 없음) */
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#221a2c'],[.6,'#35202b'],[1,'#160f17']]);c.fillRect(0,0,W,H);
  var hx=1470,hy=420,i;
  c.fillStyle=P.rg(c,hx,hy,60,760,[[0,'rgba(255,110,100,.3)'],[1,'rgba(255,110,100,0)']]);c.fillRect(0,0,W,H);
  for(i=0;i<5;i++){var f=(t*.42+i/5)%1;c.strokeStyle='rgba(255,170,150,'+(.34*(1-f))+')';c.lineWidth=5;c.beginPath();c.arc(hx,hy,240+f*560,0,TAU);c.stroke()}
  var r=P.rnd(5);for(i=0;i<60;i++){var x=r()*W,y=(r()*H-t*(10+r()*16))%H;if(y<0)y+=H;el(c,x,y,3+r()*6,3+r()*6,0,'rgba(255,130,115,'+(.1+r()*.2)+')')}
  c.save();c.translate(hx,hy);c.scale(.94,.94);c.translate(-350,-390);M.outside(c,t);c.restore();
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(8,8,12,.6)'],[.45,'rgba(8,8,12,.2)'],[.6,'rgba(8,8,12,0)']]);c.fillRect(0,0,W,H);
};
function endBg(c,w,h){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1d2f45');g.addColorStop(1,'#0b121c');c.fillStyle=g;c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);c.save();c.translate(135,150);c.scale(.33,.33);c.translate(-350,-390);M.outside(c,t);c.restore();
    var i=Math.floor(t/1.4)%3;['심장','혈관','혈액'].forEach(function(n,k){var y=78+k*82,on=k===i;bx(c,296,y-42,180,60,12,on?'#6b5200':'#1b2a3e',on?'#ffd60a':'rgba(255,255,255,.25)',2);T(c,n,386,y,'#fff',36)})},
  function(c,w,h,t){endBg(c,w,h);var k=.4,ox=120,oy=2,i=Math.floor(t/1.8)%2;heartAt(c,ox,oy,k,{t:t,hl:i?['RV','LV']:['RA','LA']});
    nm(c,i?'심실: 보내요':'심방: 받아요',248,270,'#ffd60a',32)},
  function(c,w,h,t){endBg(c,w,h);var v=beat(t,2.4).v,open=v<.12;c.save();c.beginPath();c.rect(0,0,w,h);c.clip();heartAt(c,-10,-150,.78,{t:t,v:v,av:open?1:0,sl:open?0:1,hl:['avv','slv']});c.restore();nm(c,open?'방 사이 문 열림':'동맥 쪽 문 열림',248,268,'#ffd60a',30)}
];
}catch(e){console.error(e)}
runScenes();
