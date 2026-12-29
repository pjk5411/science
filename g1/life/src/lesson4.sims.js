/* 생물의 구성과 다양성 4차시 「변이와 생물다양성」 · 장면 그림과 실험 연결
   실험: lf4-core.js 의 LF4.createClam · LF4.createRabbit · LF4.createBanana
   표지·도입에는 「변이」「생물다양성」 낱말을 쓰지 않는다.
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
bindLab('sc-clam','#clamCv','#clamLog','#clamRe',function(){return LF4.createClam()});
bindLab('sc-rabbit','#rabbitCv','#rabbitLog','#rabbitRe',function(){return LF4.createRabbit()});
bindLab('sc-banana','#bananaCv','#bananaLog','#bananaRe',function(){return LF4.createBanana()});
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
function sand(c,W,H){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#7e6f5c');g.addColorStop(1,'#a8947a');c.fillStyle=g;c.fillRect(0,0,W,H);for(var i=0;i<380;i++)dot(c,((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*W),((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*H),1+i%3,i%2?'rgba(60,48,35,.35)':'rgba(240,228,200,.35)')}
/* ---------- 도입: 바지락 모으기 ---------- */
concept1('sc-intro','#introCv',function(c,W,H,st,t){
  var s=Math.max(1,st);sand(c,W,H);
  if(s===1){for(var i=0;i<12;i++){var u=Math.min(1,Math.max(0,(t-i*.12)*1.4));LF4.clam(c,190+(i%4)*245+(i>7?20:0),170+Math.floor(i/4)*200-(1-u*u)*300,1.15,i,(i%5-2)*.2)}}
  else{for(i=0;i<6;i++){var on=s>=3&&Math.floor(t)%3===i%3;LF4.clam(c,230+(i%3)*330,230+Math.floor(i/3)*300,1.7,i,(i%3-1)*.15);if(on){c.strokeStyle='#ffd60a';c.lineWidth=6;c.beginPath();c.arc(230+(i%3)*330,230+Math.floor(i/3)*300,135,0,TAU);c.stroke()}}
    if(s>=3)label(c,'?',560,410+8*Math.sin(t*2),'#ffd60a',120,'center',900)}});
/* ---------- 개념: 변이 ---------- */
concept1('sc-var','#varCv',function(c,W,H,st,t,ok){var s=Math.max(1,st),i;
  if(s===1){sand(c,W,H);for(i=0;i<4;i++)LF4.clam(c,170+i*262,350,1.55,[0,1,2,3][i],0);tag(c,'모두 바지락',W/2,130,'#ffe27a',34);tag(c,ok(1)?'색과 무늬의 차이 = 변이':'색과 무늬가 서로 달라요',W/2,640,'#fff',32);return}
  if(s===2){for(i=0;i<4;i++){var x=175+i*257;LF4.tiger(c,x,330,1.55,i);var yy=238;c.strokeStyle='#ffd60a';c.lineWidth=4;c.setLineDash([10,7]);c.beginPath();c.ellipse(x,268,80,50,0,0,TAU);c.stroke();c.setLineDash([])}tag(c,'모두 호랑이',W/2,110,'#ffe27a',34);tag(c,'눈 위 줄무늬가 저마다 달라요',W/2,600,'#fff',32);return}
  LF4.tiger(c,300,340,2.1,1);
  /* 고양이 얼굴 */
  c.save();c.translate(820,360);c.lineJoin='round';c.beginPath();c.moveTo(-92,-50);c.lineTo(-100,-150);c.quadraticCurveTo(-70,-140,-40,-100);c.quadraticCurveTo(0,-112,40,-100);c.quadraticCurveTo(70,-140,100,-150);c.lineTo(92,-50);c.bezierCurveTo(132,40,70,112,0,112);c.bezierCurveTo(-70,112,-132,40,-92,-50);c.closePath();c.fillStyle='#9aa0ab';c.fill();c.strokeStyle='#3c414b';c.lineWidth=5;c.stroke();[-1,1].forEach(function(q){c.beginPath();c.ellipse(q*42,-12,19,24,0,0,TAU);c.fillStyle='#c6e86a';c.fill();c.beginPath();c.ellipse(q*42,-12,5,20,0,0,TAU);c.fillStyle='#14181f';c.fill();c.strokeStyle='#eef1f6';c.lineWidth=3;[[0,0],[10,16],[18,32]].forEach(function(w){c.beginPath();c.moveTo(q*30,42+w[0]);c.quadraticCurveTo(q*80,34+w[0],q*130,30+w[1]);c.stroke()})});c.beginPath();c.moveTo(-12,34);c.lineTo(12,34);c.lineTo(0,48);c.closePath();c.fillStyle='#e58d93';c.fill();c.restore();
  tag(c,'호랑이',300,110,'#ffe27a',34);tag(c,'고양이',820,110,'#ffe27a',34);tag(c,'종류가 다른 생물끼리의 차이',W/2,650,'#ff8f8a',32)});
/* ---------- 개념: 다양해지는 과정 ---------- */
concept1('sc-how','#howCv',function(c,W,H,st,t,ok){var s=Math.max(1,st),i;
  var P=[[60,150],[210,130],[360,165],[110,300],[280,320],[420,290],[80,460],[250,470],[390,440]];
  c.fillStyle=s>=3?'#4a3628':'#a98a62';c.fillRect(0,0,s>=3?550:W,H);if(s>=3){c.fillStyle='#e3d1a8';c.fillRect(550,0,570,H)}
  var L=[[0,1,2,1,0,2,1,0,2],[0,1,2,1,0,2,1,0,2],[2,2,1,2,2,2,2,1,2],[2,2,2,2,2,2,2,2,2]][s-1],R=[[2,1,0,0,2,1,1,0,2],[2,1,0,0,2,1,1,0,2],[0,0,1,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0]][s-1];
  if(s===2){L=[0,1,2,1,0,2,1,0,2]}
  for(i=0;i<9;i++){LF4.rabbit(c,P[i][0]+20,P[i][1]+30,1.15,L[i],i%3===0);LF4.rabbit(c,P[i][0]+600,P[i][1]+30,1.15,R[i],i%2===0)}
  if(s>=3&&s<4){c.strokeStyle='#4fa3dc';c.lineWidth=70;c.beginPath();c.moveTo(558,-10);c.bezierCurveTo(520,200,610,500,550,780);c.stroke()}
  if(s===2){[[0,2,4],[1,5,7]].forEach(function(a,k){a.forEach(function(i){var x=P[i][0]+(k?600:20),y=P[i][1]+30;c.strokeStyle='#ffd60a';c.lineWidth=4;c.beginPath();c.ellipse(x,y,56,56,0,0,TAU);c.stroke()});var j=k?1:2,x0=P[a[j]][0]+(k?600:20),y0=P[a[j]][1]+30;LF4.rabbit(c,x0+52,y0+52+4*Math.sin(t*2),.62,[0,2,0,1,2,1,1,0,2][a[j]],false)})}
  tag(c,['털색이 조금씩 달라요',ok(2)?'살아남은 토끼의 특징이 자손에게':'살아남아 새끼를 남겨요','서식지가 나뉜 채 변화가 쌓여요','다시 만나도 서로 다른 종류가 될 수 있어요'][s-1],W/2,700,'#ffe27a',30)});
/* ---------- 개념: 생물다양성 ---------- */
function tree(c,x,y,k,col){c.save();c.translate(x,y);c.scale(k,k);c.beginPath();c.moveTo(-6,40);c.lineTo(-4,4);c.lineTo(4,4);c.lineTo(6,40);c.fillStyle='#6b4a2c';c.fill();[[0,-24,26],[-20,-6,20],[20,-6,20],[0,0,22]].forEach(function(a){dot(c,a[0],a[1],a[2],col)});c.restore()}
function flower(c,x,y,k,col){c.save();c.translate(x,y);c.scale(k,k);c.strokeStyle='#4f9a47';c.lineWidth=5;c.beginPath();c.moveTo(0,36);c.quadraticCurveTo(5,16,0,0);c.stroke();for(var i=0;i<6;i++){var a=i*TAU/6;c.beginPath();c.ellipse(Math.cos(a)*12,Math.sin(a)*12,11,7,a,0,TAU);c.fillStyle=col;c.fill()}dot(c,0,0,7,'#ffd60a');c.restore()}
concept1('sc-div','#divCv',function(c,W,H,st,t,ok){var s=Math.max(1,st),i;
  var B=[['숲',40],['습지',405],['바다',770]];
  if(s===1){B.forEach(function(b,k){c.save();rr(c,b[1],130,310,500,18);c.clip();c.fillStyle=['#1f4330','#2f5560','#17466e'][k];c.fillRect(b[1],130,310,500);
    if(k===0)for(i=0;i<6;i++)tree(c,b[1]+55+(i%3)*100,300+Math.floor(i/3)*170,1.5,i%2?'#3f8f4a':'#57a853');
    if(k===1){c.fillStyle='#4f8fa0';c.fillRect(b[1],450,310,180);for(i=0;i<9;i++){var x=b[1]+25+i*33;c.strokeStyle='#8fbf62';c.lineWidth=6;c.beginPath();c.moveTo(x,540);c.quadraticCurveTo(x+6*Math.sin(t+i),420,x+4,340+(i%3)*30);c.stroke();rr(c,x-4,330+(i%3)*30,14,40,7,'#8a5a32')}}
    if(k===2){for(i=0;i<5;i++){var fx=b[1]+60+((i*61+t*20*(i%2?1:-1))%200+200)%200,fy=210+i*70,d=i%2?1:-1;c.fillStyle=['#ffb45a','#ffe27a','#ff8f8a'][i%3];var sw=6*Math.sin(t*6+i);c.beginPath();c.moveTo(fx+34*d,fy);c.bezierCurveTo(fx+22*d,fy-22,fx-6*d,fy-22,fx-24*d,fy-3);c.quadraticCurveTo(fx-36*d,fy-12,fx-48*d,fy-18+sw);c.quadraticCurveTo(fx-38*d,fy,fx-48*d,fy+18+sw);c.quadraticCurveTo(fx-36*d,fy+12,fx-24*d,fy+3);c.bezierCurveTo(fx-6*d,fy+22,fx+22*d,fy+20,fx+34*d,fy);c.fill();c.beginPath();c.moveTo(fx+4*d,fy-17);c.quadraticCurveTo(fx-6*d,fy-32,fx-18*d,fy-12);c.fill();c.strokeStyle='rgba(20,24,31,.45)';c.lineWidth=2;c.beginPath();c.moveTo(fx+10*d,fy-12);c.quadraticCurveTo(fx+2*d,fy,fx+10*d,fy+12);c.stroke();dot(c,fx+20*d,fy-4,4.5,'#14181f');dot(c,fx+21*d,fy-5.5,1.5,'#fff')}}
    c.restore();tag(c,b[0],b[1]+155,100,'#fff',32)});tag(c,'사는 곳이 여러 가지',W/2,690,'#ffe27a',32);return}
  if(s===2){[['가: 17·1·1·1',40],['나: 5·5·5·5',580]].forEach(function(g,k){rr(c,g[1],130,500,500,18,'#24402c');for(i=0;i<20;i++){var v=k?i%4:(i<17?0:i-16);var x=g[1]+65+(i%5)*92,y=200+Math.floor(i/4*.8)*110;y=205+Math.floor(i/5)*110;flower(c,x,y,1.25,['#ff8f8a','#ffffff','#b98cff','#7cc8ff'][v])}tag(c,g[0],g[1]+250,100,'#fff',30)});tag(c,'둘 다 네 종류 · 「나」가 더 고르게 살아요',W/2,690,'#ffe27a',32);return}
  if(s===3){sand(c,W,H);for(i=0;i<8;i++)LF4.clam(c,190+(i%4)*250,250+Math.floor(i/4)*250,1.35,i,(i%3-1)*.15);tag(c,'같은 종류 안의 변이',W/2,690,'#ffe27a',32);return}
  [['생태계',560,190,'#ffb4a8'],['종류',330,510,'#ffd60a'],['변이',790,510,'#9fd3ff']].forEach(function(a,k){c.beginPath();c.arc(a[1],a[2]+(k?0:40),170,0,TAU);c.fillStyle=['rgba(255,180,168,.18)','rgba(255,214,10,.16)','rgba(159,211,255,.18)'][k];c.fill();c.strokeStyle=a[3];c.lineWidth=4;c.stroke()});
  tree(c,520,220,1.7,'#57a853');tree(c,620,240,1.3,'#3f8f4a');flower(c,270,500,1.5,'#ff8f8a');flower(c,340,540,1.5,'#b98cff');flower(c,400,490,1.5,'#7cc8ff');LF4.clam(c,740,500,.95,1,-.2);LF4.clam(c,850,540,.95,2,.2);
  tag(c,'생태계',560,110,'#ffb4a8',32);tag(c,'종류',330,620,'#ffd60a',32);tag(c,'변이',790,620,'#9fd3ff',32);tag(c,ok(4)?'생물다양성':'모두 합친 말은?',W/2,410,'#fff',40)});
/* ---------- 표지: 갯벌의 바지락 ---------- */
COVER=function(c,W,H,t){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#132236');g.addColorStop(.36,'#2b4a5e');g.addColorStop(.4,'#6d604d');g.addColorStop(1,'#4a3f31');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.strokeStyle='rgba(190,225,240,.35)';c.lineWidth=3;for(var j=0;j<5;j++){c.beginPath();for(var x=0;x<=W;x+=30){var y=220+j*46+7*Math.sin(x*.012+t*(.8+j*.15)+j);x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}
  for(var i=0;i<420;i++)dot(c,((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*W),450+((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*620),1+i%3,i%2?'rgba(30,22,14,.4)':'rgba(220,205,170,.25)');
  var P=[[1180,520,1.2],[1420,470,1.0],[1660,540,1.25],[1300,660,1.45],[1560,680,1.35],[1090,690,1.0],[1780,400,.85],[1760,690,1.1],[960,560,.75]];
  P.forEach(function(p,i){var u=Math.min(1,Math.max(0,(t-i*.35)*.7));c.save();c.globalAlpha=u;LF4.clam(c,p[0],p[1]+(1-u)*24,p[2]*1.05,i,(i%5-2)*.22);c.restore()});sparkles(c,W,440,t,24,'#bfe6ff',7)};
/* ---------- 정리 카드 ---------- */
END=[
 function(c,w,h,t){for(var i=0;i<4;i++){var on=Math.floor(t)%4===i;LF4.clam(c,w*(.28+.44*(i%2)),h*(.28+.44*Math.floor(i/2)),on?.95:.82,i,0)}},
 function(c,w,h,t){var k=Math.floor(t/1.4)%4;c.fillStyle='#4a3628';c.fillRect(0,0,w/2-8,h);c.fillStyle='#e3d1a8';c.fillRect(w/2+8,0,w/2,h);var A=[[0,1,2,1],[2,1,2,1],[2,2,2,1],[2,2,2,2]][k],B=[[2,1,0,1],[0,1,0,1],[0,0,0,1],[0,0,0,0]][k];for(var i=0;i<4;i++){var x=62+(i%2)*110,y=88+Math.floor(i/2)*130;LF4.rabbit(c,x,y,1,A[i],false);LF4.rabbit(c,x+w/2+4,y,1,B[i],true)}},
 function(c,w,h,t){LF4.clam(c,95,h*.66,.8,1,-.2);LF4.tiger(c,w*.5,h*.4,.9,Math.floor(t)%4);LF4.plant(c,w-90,h*.55,1.7,2,0);LF4.rabbit(c,w*.5,h*.82,1,0,false)}
];
}catch(e){console.error(e)}
runScenes();
