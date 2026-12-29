/* 생물의 구성과 다양성 1차시 「세포 관찰」 · 장면 그림과 실험 연결
   실험: lf1-core.js 의 LF1.createSlide (표본 만들기) · LF1.createScope (현미경 관찰) · LF1.createPeel (왜 낱개로 보였을까)
   과학 약속: 표지·도입에는 세포·핵·이름을 그리지 않는다. 핵의 색은 염색 때문(원래 거의 투명). 볼 안쪽 표면의 세포도 촘촘히 붙어 있음.
   양파의 뚜렷한 경계는 주로 세포벽이고 세포막은 세포벽에 붙어 있어 구분되지 않음 → 관찰에서는 「세포의 경계」라고 씀.
   이 차시에서 다루지 않음: 엽록체·마이토콘드리아, 세포 구조의 기능(2차시), 전자 현미경, 원핵·진핵, 세포설, 세포의 크기가 작은 까닭.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make,onStep){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 줄인 만큼 그림 속 글자(30px 이하)는 ×1.28 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.28):n)+'px'}))}});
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
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s,instant){if(onStep)onStep(core,s,instant);core.draw(c)}});
  return core;
}
bindLab('sc-slide','#slideCv','#slideLog','#slideRe',function(){return LF1.createSlide()});
bindLab('sc-scope','#scopeCv','#scopeLog','#scopeRe',function(){return LF1.createScope()});
bindLab('sc-peel','#peelCv','#peelLog','#peelRe',function(){return LF1.createPeel()});
}catch(e){console.error(e)}

try{
var TAU=6.28318;
function cl1(v,a,b){return Math.max(a,Math.min(b,v))}
function concept1(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return true};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=BK(scId,s),same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
/* 움직이지 않는 세포 그림은 한 번만 그려 두고 다시 씀 */
var CA1={};
function pic(key,w,h,fn){if(!CA1[key]){var e=document.createElement('canvas');e.width=w*1.6;e.height=h*1.6;var q=e.getContext('2d');q.scale(1.6,1.6);fn(q);CA1[key]=e}return CA1[key]}
function put(c,key,x,y,w,h,fn){c.drawImage(pic(key,w,h,fn),x,y,w,h)}
function ring(c,x,y,r,col){c.strokeStyle=col||'#3c4655';c.lineWidth=8;c.beginPath();c.arc(x,y,r+3,0,TAU);c.stroke()}
/* 이름표: 점에서 글자까지 선 */
function lead(c,x,y,tx,ty,s,col,lc){c.strokeStyle=lc||col;c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(tx,ty);c.stroke();dot(c,x,y,lc?8:6,lc||col);tag(c,s,tx,ty+8,col,26,'rgba(8,12,18,.95)')}
function glassLens(c,x,y,r){c.save();c.translate(x,y);c.rotate(.75);var g=c.createLinearGradient(-20,0,20,0);g.addColorStop(0,'#5a4030');g.addColorStop(.5,'#a07850');g.addColorStop(1,'#4a3426');c.fillStyle=g;c.beginPath();c.roundRect(-19,r+26,38,210,16);c.fill();c.fillStyle='#b9c2cc';c.fillRect(-13,r+4,26,28);c.restore();c.lineWidth=18;c.strokeStyle='#aab4bf';c.beginPath();c.arc(x,y,r+8,0,TAU);c.stroke();c.lineWidth=4;c.strokeStyle='#eef3f7';c.beginPath();c.arc(x,y,r+13,0,TAU);c.stroke();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=9;c.lineCap='round';c.beginPath();c.arc(x,y,r-20,3.5,4.4);c.stroke()}

/* ---------- 도입 ---------- */
concept1('sc-intro','#introCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  if(s<=2){put(c,'skinS',0,0,W,H,function(q){LF1.skin(q,0,0,W,H,15)});
    var x=560+Math.sin(t*.5)*(s===1?110:0),y=330+Math.cos(t*.4)*(s===1?26:0),r=236;c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();
    if(s===1)c.drawImage(pic('skinL',W,H,function(q){LF1.skin(q,0,0,W,H,46)}),(x-560)*-1.6,(y-330)*-1.6,W,H);
    else{var z=1+cl1(t/4,0,1)*1.5;c.translate(x,y);c.scale(z,z);c.drawImage(pic('skinL',W,H,function(q){LF1.skin(q,0,0,W,H,46)}),-W/2,-H/2,W,H)}
    c.restore();if(s===2){var a=cl1((t-1.5)/2,0,1);c.save();c.globalAlpha=a;c.beginPath();c.arc(x,y,r,0,TAU);c.clip();c.fillStyle='rgba(10,14,22,.86)';c.fillRect(x-r,y-r,2*r,2*r);label(c,'?',x,y+62,'#ffd60a',180,'center',900);c.restore()}
    glassLens(c,x,y,r)}
  else if(s===3){c.fillStyle='#8fb4d6';c.fillRect(0,0,560,H);c.fillStyle='#5f7f4a';c.fillRect(0,640,560,120);
    c.fillStyle='#7a3b2c';c.beginPath();c.moveTo(56,300);c.lineTo(280,130);c.lineTo(504,300);c.closePath();c.fill();
    c.save();c.beginPath();c.rect(90,300,380,350);c.clip();c.fillStyle='#d9c9b8';c.fillRect(90,300,380,350);for(var r0=0;r0<14;r0++)for(var k=-1;k<8;k++){c.fillStyle=['#b5573f','#a94c37','#c0634a'][(r0*3+k*5+30)%3];c.fillRect(92+k*56+(r0%2)*28,302+r0*25,52,21)}c.restore();
    c.fillStyle='#4a3022';c.beginPath();c.roundRect(244,508,78,142,[36,36,0,0]);c.fill();[[126,370],[352,370]].forEach(function(p){c.fillStyle='#e8f2fa';c.fillRect(p[0],p[1],84,84);c.fillStyle='#6f94b4';c.fillRect(p[0]+6,p[1]+6,33,72);c.fillRect(p[0]+45,p[1]+6,33,72)});
    c.save();c.beginPath();c.rect(560,0,560,H);c.clip();put(c,'skinL',560,0,W,H,function(q){LF1.skin(q,0,0,W,H,46)});c.restore();
    c.save();c.beginPath();c.arc(840,400,176,0,TAU);c.fillStyle='rgba(10,14,22,.9)';c.fill();c.restore();ring(c,840,400,176,'#dfe6ee');label(c,'?',840,462,'#ffd60a',170,'center',900);
    tag(c,'벽돌이 모인 집',280,62,'#fff',30);tag(c,'무엇이 모인 몸?',840,62,'#ffd60a',30)}
  else{[[290,'입안 볼 안쪽'],[830,'양파 표피']].forEach(function(p){c.fillStyle='#f3f2e8';c.beginPath();c.arc(p[0],370,232,0,TAU);c.fill();ring(c,p[0],370,232);label(c,p[1],p[0],90,'#fff',34,'center',900)});
    label(c,'내가 예상한 모습을 그려요',W/2,690,'#ffd60a',32,'center',900)}
});

/* ---------- 개념 · 두 세포 비교 (둘 다 400배) ---------- */
var CK=[[-116,-78,34,5.2],[96,-104,33,11.4],[8,52,37,2.6],[150,70,31,8.8],[-150,96,32,17.3]];
function cheekView(q,st){q.save();q.beginPath();q.arc(256,256,256,0,TAU);q.clip();q.fillStyle='#f0efe4';q.fillRect(0,0,512,512);CK.forEach(function(k){LF1.cheekCell(q,256+k[0],256+k[1],k[2]*1.62,k[3],st)});q.restore()}
var CN=null;function cheekNuc(){if(!CN){var e=document.createElement('canvas').getContext('2d');CN=LF1.cheekCell(e,256+CK[2][0],256+CK[2][1],CK[2][2]*1.62,CK[2][3],1)}return CN}
function onionView(q,st){LF1.field(q,256,256,256,'onion',st,OW[0],OW[1],316,0)}
/* 핵이 가운데 오도록 고른 자리(µm) */
var OW=[0,0],ON=[0,0],OB1=[0,0];
/* 이름표가 가리킬 곳: 왼쪽 아래 입안 세포의 가장 아래 변의 가운데(둥근 모서리가 아니라 변 위) */
var CB=(function(){var k=CK[4],P=LF1.cheekPts(k[3],k[2]*1.62),b=null;P.forEach(function(p,i){var q=P[(i+1)%P.length],m=[(p[0]+q[0])/2,(p[1]+q[1])/2];if(!b||m[1]>b[1])b=m});return [256+k[0]+b[0],256+k[1]+b[1]]})();
(function(){var i=2,j=0,RW=66,h=LF1.hs,h2=function(a,b){return h(a*157.31+b*311.7+.37)},yb=function(i,x){return i*RW+(h(i*1.31)-.5)*14+5*Math.sin(x/260+i*1.7)+3*Math.sin(x/97+i*2.9)},xe=function(i,j){return j*290+h(i*2.17)*290+(h2(i,j)-.5)*110},sl=(h2(i+40,j)-.5)*60;
  var a=xe(i,j),b=xe(i,j+1),fx=.2+.6*h2(i+11,j),fy=h2(i+23,j)<.5?.3:.68,nx=a+sl*fy+(b-a)*fx,ny=yb(i,nx)+RW*fy;OW=[nx+18,ny-14];ON=[256+18*512/316,256-14*512/316];var bx=OW[0]-84,by=yb(i-1,bx);OB1=[256-(bx-OW[0])*512/316,256-(by-OW[1])*512/316]})();
concept1('sc-comp','#compCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st),L=30,R=578,Y=96,k=s===4;
  [[L,'cheek','입안 상피세포','#9fc4ff'],[R,'onion','양파 표피세포','#ffb0ba']].forEach(function(p,i){
    if(k){c.save();c.beginPath();c.arc(p[0]+256,Y+256,256,0,TAU);c.clip();put(c,p[1]+0,p[0],Y,512,512,function(q){(i?onionView:cheekView)(q,0)});var u=.5-.5*Math.cos(cl1((t%7)/2.4,0,1)*3.14159);c.beginPath();c.rect(p[0],Y,512*u,512);c.clip();c.clearRect(p[0],Y,512,512);put(c,p[1]+1,p[0],Y,512,512,function(q){(i?onionView:cheekView)(q,1)});c.restore();if(u>.02&&u<.98){c.strokeStyle='#ffd60a';c.lineWidth=4;var hh=Math.sqrt(Math.max(0,1-Math.pow(2*u-1,2)))*256;c.beginPath();c.moveTo(p[0]+512*u,Y+256-hh);c.lineTo(p[0]+512*u,Y+256+hh);c.stroke()}}
    else put(c,p[1]+1,p[0],Y,512,512,function(q){(i?onionView:cheekView)(q,1)});
    ring(c,p[0]+256,Y+256,256);label(c,p[2],p[0]+256,58,p[3],34,'center',900)});
  if(s===1){var n=cheekNuc();lead(c,L+n[0],Y+n[1],L+256,Y+560,ok(1)?'핵':'①','#ffd60a');lead(c,R+ON[0],Y+ON[1],R+256,Y+560,ok(1)?'핵':'①','#ffd60a');
    lead(c,L+CB[0],Y+CB[1],L+96,Y+592,'세포의 경계','#7cf29a','#1f9d4d');lead(c,R+OB1[0],Y+OB1[1],R+424,Y+592,'세포의 경계','#7cf29a','#1f9d4d')}
  if(s===2){tag(c,'모양이 제각각',L+256,664,'#ffd60a',30);tag(c,'길쭉하고 비슷한 모양',R+256,664,'#ffd60a',30)}
  if(s===3){tag(c,'흩어져 보여요',L+256,664,'#ffd60a',30);tag(c,'빈틈없이 나란히',R+256,664,'#ffd60a',30)}
  if(k)tag(c,(t%7)<2.6?'염색하는 중':'염색한 뒤 · 핵이 또렷해요',W/2,672,'#ffd60a',30);
});

/* ---------- 개념 · 세포 ---------- */
function brickW(c,x,y,w,h){c.save();c.beginPath();c.roundRect(x,y,w,h,16);c.clip();c.fillStyle='#d9c9b8';c.fillRect(x,y,w,h);for(var r=0;r<h/44+1;r++)for(var k=-1;k<w/96+1;k++){c.fillStyle=['#b5573f','#a94c37','#c0634a'][(r*3+k*5+30)%3];c.fillRect(x+4+k*96+(r%2)*48,y+4+r*44,90,38)}c.restore()}
function tissueW(c,x,y,w,h,key,sz){put(c,key,x,y,w,h,function(q){q.save();q.beginPath();q.roundRect(0,0,w,h,16);q.clip();q.fillStyle='#c9756d';q.fillRect(0,0,w,h);LF1.meshCells(0,0,w,h,sz||34,0).forEach(function(m){LF1.tissue(q,m)});q.restore()})}
function onionW(c,x,y,w,h,key,k){put(c,key,x,y,w,h,function(q){q.save();q.beginPath();q.roundRect(0,0,w,h,16);q.clip();q.fillStyle='#f3f0df';q.fillRect(0,0,w,h);q.scale(k,k);LF1.onion(q,0,0,w/k,h/k,Math.max(k,.7),1);q.restore()})}
concept1('sc-cell','#cellCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);
  if(s===1){tissueW(c,30,90,515,540,'ts1');onionW(c,575,90,515,540,'on1',.86);label(c,'사람 · 볼 안쪽 표면',288,58,'#ffd0c8',32,'center',900);label(c,'양파 · 표피',832,58,'#e4ecc8',32,'center',900);tag(c,'모두 세포로 이루어져 있어요',W/2,700,'#ffd60a',34)}
  else if(s===2){brickW(c,30,90,515,540);tissueW(c,575,90,515,540,'ts1');label(c,'벽돌',288,58,'#ffb4a8',32,'center',900);label(c,'세포',832,58,'#7cf29a',32,'center',900);
    /* 세포마다 생명활동: 밝기가 제각각 천천히 바뀜 */
    c.save();c.beginPath();c.roundRect(575,90,515,540,16);c.clip();c.translate(575,90);LF1.meshCells(0,0,515,540,34,0).forEach(function(m){var a=Math.max(0,Math.sin(t*1.3+m.id*.7));if(a<.2)return;c.globalAlpha=a*.4;c.fillStyle='#fff3b0';LF1.rpoly(c,m.p,.05);c.fill()});c.restore();c.globalAlpha=1;
    tag(c,'모양만 이뤄요',288,700,'#ffb4a8',32);tag(c,'살아서 생명활동을 해요',832,700,'#7cf29a',32)}
  else if(s===3){put(c,'bigck',30,70,520,560,function(q){q.fillStyle='#eeede2';q.beginPath();q.roundRect(0,0,520,560,18);q.fill();LF1.cheekCell(q,260,285,196,5.2,1)});
    put(c,'bigon',570,70,520,560,function(q){q.save();q.beginPath();q.roundRect(0,0,520,560,18);q.clip();q.fillStyle='#f3f0df';q.fillRect(0,0,520,560);bigOnion(q,false);q.restore()});
    label(c,'입안 상피세포',290,50,'#9fc4ff',30,'center',900);label(c,'양파 표피세포',830,50,'#ffb0ba',30,'center',900);
    tag(c,ok(2)?'둘 다 세포막으로 둘러싸여 있어요':'둘 다 무엇으로 둘러싸여 있을까요?',W/2,700,'#ffd60a',34)}
  else{put(c,'zoom',60,70,1000,570,function(q){q.save();q.beginPath();q.roundRect(0,0,1000,570,18);q.clip();q.fillStyle='#fbf3ea';q.fillRect(0,0,1000,570);
      /* 두 세포가 맞닿은 곳: 세포질 | 세포막 | 세포벽 | 세포벽 | 세포막 | 세포질 */
      q.fillStyle='#f6cdd0';q.fillRect(0,0,1000,212);q.fillRect(0,358,1000,212);q.fillStyle='#c9d49a';q.fillRect(0,226,1000,118);q.strokeStyle='#8fa05c';q.lineWidth=2;for(var i=0;i<34;i++){q.beginPath();q.moveTo(i*32-40,226);q.lineTo(i*32+20,344);q.stroke()}
      q.strokeStyle='#6c7c40';q.lineWidth=3;q.setLineDash([14,9]);q.beginPath();q.moveTo(0,285);q.lineTo(1000,285);q.stroke();q.setLineDash([]);
      q.fillStyle='#c2354c';q.fillRect(0,212,1000,14);q.fillRect(0,344,1000,14);q.restore()});
    tag(c,'세포벽',300,364,'#e8f2c0',34);lead(c,760,289,760,200,'세포막','#ffd0d6','#7a1226');lead(c,760,421,760,510,'세포막','#ffd0d6','#7a1226');label(c,'위쪽 세포의 안',250,180,'#7a2a38',28,'center',800);label(c,'아래쪽 세포의 안',250,560,'#7a2a38',28,'center',800);
    tag(c,'이웃한 두 세포의 경계를 크게 그린 모형 · 두께는 과장',W/2,700,'#ffd60a',28)}
});
function bigOnion(q){var P=[[70,70],[470,40],[452,500],[50,520]];q.lineJoin='round';LF1.rpoly(q,P,.1);q.fillStyle='rgba(240,170,178,.45)';q.fill();q.strokeStyle='#97a85c';q.lineWidth=24;q.stroke();q.strokeStyle='#cbd79a';q.lineWidth=15;q.stroke();LF1.rpoly(q,[[84,84],[456,56],[438,486],[64,505]],.1);q.strokeStyle='#c2354c';q.lineWidth=5;q.stroke();LF1.nucleus(q,330,380,46,38,.3,'#ad2338',true)}

/* ---------- 개념 · 단세포·다세포 ---------- */
function pine(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);var g=c.createLinearGradient(-24,0,24,0);g.addColorStop(0,'#8a5a38');g.addColorStop(1,'#54331f');c.fillStyle=g;c.beginPath();c.moveTo(-24,0);c.bezierCurveTo(-14,-90,-22,-190,-4,-330);c.lineTo(8,-330);c.bezierCurveTo(2,-190,16,-90,28,0);c.closePath();c.fill();
  [[-92,-150,.62],[98,-190,.66],[-74,-236,.56],[74,-282,.52],[0,-342,.62]].forEach(function(b,i){c.strokeStyle='#6b4429';c.lineWidth=9;c.beginPath();c.moveTo(0,b[1]+44);c.quadraticCurveTo(b[0]*.5,b[1]+20,b[0],b[1]);c.stroke();for(var j=0;j<120;j++){var a=LF1.hs(j+i*50)*6.283,d=Math.sqrt(LF1.hs(j*3+i))*110*b[2],px=b[0]+Math.cos(a)*d*1.35,py=b[1]-14+Math.sin(a)*d*.55,q=-1.57+(px-b[0])/90+(LF1.hs(j*7)-.5)*1.1;c.strokeStyle=['#2f6b3a','#3f8447','#25572f','#58a05a'][j%4];c.lineWidth=3;c.beginPath();c.moveTo(px,py);c.lineTo(px+Math.cos(q)*24,py+Math.sin(q)*24);c.stroke()}});c.restore()}
function germ(c,x,y,r,t,i){c.save();c.translate(x+Math.sin(t*.9+i)*7,y+Math.cos(t*.7+i*2)*6);c.rotate(i*.9+Math.sin(t*.5+i)*.12);c.beginPath();c.roundRect(-r*1.7,-r*.68,r*3.4,r*1.36,r*.68);var g=c.createLinearGradient(0,-r,0,r);g.addColorStop(0,'#e3d49a');g.addColorStop(1,'#a88f4a');c.fillStyle=g;c.fill();c.strokeStyle='#6f5c28';c.lineWidth=4;c.stroke();c.strokeStyle='rgba(110,86,30,.7)';c.lineWidth=3;c.beginPath();for(var k=0;k<=24;k++){var a=k/24*6.283,px=Math.cos(a)*r*.8+Math.sin(a*5+i)*r*.16,py=Math.sin(a)*r*.22+Math.cos(a*4)*r*.1;k?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();c.restore()}
concept1('sc-uni','#uniCv',function(c,W,H,st,t){
  var s=Math.max(1,st);
  if(s===1){tissueW(c,30,100,515,520,'ts2',26);label(c,'사람 · 볼 안쪽',288,64,'#ffd0c8',32,'center',900);
    c.save();c.beginPath();c.roundRect(575,100,515,520,16);c.clip();var g=c.createLinearGradient(0,100,0,620);g.addColorStop(0,'#9cc4e2');g.addColorStop(1,'#dcebd8');c.fillStyle=g;c.fillRect(575,100,515,520);c.fillStyle='#7da05c';c.beginPath();c.ellipse(832,640,360,70,0,0,TAU);c.fill();pine(c,832,600,1.16);c.restore();label(c,'소나무',832,64,'#cfe8c0',32,'center',900);tag(c,'세포가 아주 많이 모여 있어요',W/2,700,'#ffd60a',32)}
  else if(s===2){c.fillStyle='#e9efe6';c.beginPath();c.roundRect(30,100,515,520,16);c.fill();LF1.amoeba(c,288,360,190,t,1);c.fillStyle='#efeadb';c.beginPath();c.roundRect(575,100,515,520,16);c.fill();[[700,220],[880,300],[1000,190],[720,430],[900,520],[1020,410]].forEach(function(p,i){germ(c,p[0],p[1],34,t,i)});
    label(c,'아메바',288,64,'#cfe8c0',32,'center',900);label(c,'세균',832,64,'#f0dfa8',32,'center',900);tag(c,'하나하나가 세포 하나, 생물 하나예요',W/2,700,'#ffd60a',32)}
  else{c.fillStyle='#e9efe6';c.fillRect(0,0,W,650);var u=(t%9)/9,x=360+u*330,y=350;
    /* 먹이가 닿으면 감싸서 안으로 들임 */
    var fx=800,eat=cl1((t%9-5.4)/1.6,0,1);LF1.amoeba(c,x,y,200,t,0);var px=fx+(x+70-fx)*eat,py=y-6+Math.sin(t)*3*(1-eat);if(eat>.4){c.fillStyle='rgba(248,252,246,.85)';c.beginPath();c.arc(px,py,34,0,TAU);c.fill();c.strokeStyle='rgba(84,104,82,.7)';c.lineWidth=2;c.stroke()}dot(c,px,py,20,'#5e9a3e');dot(c,px-6,py-6,6,'#a9d67e');
    if(eat<.4)label(c,'먹이',px,py-34,'#36511f',26,'center',800);tag(c,'세포 하나로 움직이고, 먹이를 먹어요',W/2,712,'#ffd60a',32);label(c,'빨리 감기',W-20,36,'#5c6b58',22,'right',700)}
});

/* ---------- 표지: 피부로 천천히 다가가다 멈춤 (세포는 보이지 않음) ---------- */
COVER=function(c,W,H,t){
  var im=pic('skinC',W,H,function(q){LF1.skin(q,0,0,W,H,44)}),z=1+1.5*(.5-.5*Math.cos(cl1(t/14,0,1)*3.14159)),x=1360,y=400;c.fillStyle='#6d4636';c.fillRect(0,0,W,H);
  c.save();c.translate(x,y);c.scale(z,z);c.translate(-x,-y);c.drawImage(im,0,0,W,H);c.restore();
  var g=c.createRadialGradient(x,y,240,x,y,900);g.addColorStop(0,'rgba(10,6,8,0)');g.addColorStop(1,'rgba(8,6,10,.9)');c.fillStyle=g;c.fillRect(0,0,W,H);
  var sh=c.createLinearGradient(0,0,W*.62,0);sh.addColorStop(0,'rgba(8,8,14,.94)');sh.addColorStop(.6,'rgba(8,8,14,.7)');sh.addColorStop(1,'rgba(8,8,14,0)');c.fillStyle=sh;c.fillRect(0,0,W*.62,H);
  c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=3;var r=210+6*Math.sin(t*1.4);c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();[0,1,2,3].forEach(function(i){var a=i*TAU/4;c.beginPath();c.moveTo(x+Math.cos(a)*(r-26),y+Math.sin(a)*(r-26));c.lineTo(x+Math.cos(a)*(r+22),y+Math.sin(a)*(r+22));c.stroke()});
};

/* ---------- 정리 카드 ---------- */
END=[
 function(c,w,h,t){tissueW(c,0,0,w/2-4,h,'e1',24);onionW(c,w/2+4,0,w/2-4,h,'e2',.52);c.save();c.beginPath();c.roundRect(0,0,w/2-4,h,16);c.clip();LF1.meshCells(0,0,w/2,h,24,0).forEach(function(m){var a=Math.max(0,Math.sin(t*1.3+m.id*.7));c.globalAlpha=a*.3;c.fillStyle='#fff3b0';LF1.rpoly(c,m.p,.05);c.fill()});c.restore();c.globalAlpha=1;tag(c,'사람',w*.25,h-18,'#ffd0c8',26);tag(c,'양파',w*.75,h-18,'#e4ecc8',26)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#eeede2');var n=LF1.cheekCell(c,w*.26,h*.5,104,5.2,1),p=5*Math.sin(t*3);c.save();c.beginPath();c.rect(w*.5,14,w*.48,h-28);c.clip();c.translate(w*.52,h*.02);c.scale(.44,.5);bigOnion(c);c.restore();c.strokeStyle='#ff9f0a';c.lineWidth=5;c.beginPath();c.arc(n[0],n[1],30+p,0,TAU);c.stroke();c.beginPath();c.arc(w*.52+330*.44,h*.02+380*.5,32+p,0,TAU);c.stroke();tag(c,'핵',n[0]+58,n[1]+44,'#ffd60a',26);tag(c,'핵',w*.52+330*.44-62,h*.02+380*.5-34,'#ffd60a',26)},
 function(c,w,h,t){[[w*.25,'cheek','제각각'],[w*.75,'onion','길쭉·나란히']].forEach(function(p,i){put(c,'v'+p[1],p[0]-112,12,224,224,function(q){q.scale(224/512,224/512);(i?onionView:cheekView)(q,1)});c.strokeStyle='#5a6574';c.lineWidth=5;c.beginPath();c.arc(p[0],124,114,0,TAU);c.stroke();label(c,p[2],p[0],h-16,i?'#ffb0ba':'#9fc4ff',28,'center',900)})}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(2,function(c,w,h,t){var k=EndFx.k(t,2,2);if(k===0){EndFx.ring(c,0.249*w,0.411*h,0.228*w,t)}if(k===1){EndFx.ring(c,0.747*w,0.411*h,0.228*w,t)}});
