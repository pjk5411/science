/* 생물의 구성과 다양성 5차시 「생물 분류와 종」 · 장면 그림과 실험 연결
   실험: lf5-core.js 의 LF5.createSort · LF5.createMate · LF5.createLadder
   표지·도입에는 「종」「분류 단계」 정답을 쓰지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 줄인 만큼 그림 속 글자(30px 이하)는 ×1.2 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.14):n)+'px'}))}});
  function take(){core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:26px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight})}
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);take();rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);e.preventDefault();if(core.down(p[0],p[1])){drag=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}}core.draw(c)});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $(reId).addEventListener('click',function(){core.reset();core.draw(c);if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  core.draw(c);
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-sort','#sortCv','#sortLog','#sortRe',function(){return LF5.createSort()});
bindLab('sc-mate','#mateCv','#mateLog','#mateRe',function(){return LF5.createMate()});
bindLab('sc-ladder','#ladderCv','#ladderLog','#ladderRe',function(){return LF5.createLadder()});
}catch(e){console.error(e)}

try{
var TAU=6.28318;
function concept1(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return true};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=BK(scId,s),same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function card(c,x,y,w,h,on){rr(c,x-w/2,y-h/2,w,h,18,'#f4efe4');if(on){c.strokeStyle='#ffd60a';c.lineWidth=7;c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,18);c.stroke()}}
var A=LF5.animal;
/* ---------- 옷 ---------- */
function cloth(c,kind,x,y,k,col,rot){c.save();c.translate(x,y);c.rotate(rot||0);c.scale(k,k);c.lineJoin='round';c.fillStyle=col;c.strokeStyle='rgba(20,24,31,.6)';c.lineWidth=3;var p;
  if(kind===0)p=new Path2D('M-22 -52 C-12 -40 12 -40 22 -52 L58 -36 L72 -6 L46 6 L38 -8 L40 52 C14 58 -14 58 -40 52 L-38 -8 L-46 6 L-72 -6 L-58 -36 Z');
  else if(kind===1)p=new Path2D('M-36 -54 L36 -54 L46 56 L12 58 L2 -14 L-2 -14 L-12 58 L-46 56 Z');
  else p=new Path2D('M-20 -48 L10 -48 L10 12 C24 20 56 20 58 38 C60 56 30 56 10 52 C-12 48 -22 36 -20 18 Z');
  c.fill(p);c.stroke(p);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=4;c.beginPath();
  if(kind===0){c.moveTo(-38,40);c.lineTo(38,40)}else if(kind===1){c.moveTo(-36,-42);c.lineTo(36,-42)}else{c.moveTo(-20,-34);c.lineTo(10,-34)}c.stroke();c.restore()}
var CL=[[0,'#6fb1ff'],[1,'#8d7bd6'],[2,'#ff8f8a'],[1,'#5fc08a'],[0,'#ffd166'],[2,'#7cd6e0'],[0,'#ff8f8a'],[2,'#ffd166'],[1,'#6fb1ff']];
var MESS=[[250,280],[560,200],[860,300],[380,420],[700,460],[200,560],[520,600],[900,560],[780,160]];
concept1('sc-intro','#introCv',function(c,W,H,st,t){var s=Math.max(1,st);
  rr(c,40,90,1040,600,26,'#3a2d24');
  if(s>=2){['윗옷','바지','양말'].forEach(function(n,k){rr(c,70+k*335,120,310,540,18,'#e9dcc4');tag(c,n,225+k*335,160,'#ffe27a',30)})}
  var cnt=[0,0,0];CL.forEach(function(d,i){var u=s>=2?Math.min(1,Math.max(0,t*1.3-i*.08)):0;if(s>=3)u=1;var n=cnt[d[0]]++,tx=225+d[0]*335+(n%2?70:-70)*(n<2?1:0),ty=n<2?290:500,x=MESS[i][0]+(tx-MESS[i][0])*u,y=MESS[i][1]+(ty-MESS[i][1])*u;cloth(c,d[0],x,y,1.3,d[1],(1-u)*((i%5)-2)*.45)});
  if(s>=3){rr(c,110,200,900,390,22,'rgba(10,16,26,.95)');label(c,'?',560,320+6*Math.sin(t*2),'#ffd60a',110,'center',900);A(c,'frog',240,460,1.15);A(c,'shark',470,465,1.05);A(c,'butterfly',690,465,1.15);A(c,'jindo',890,460,1.15)}});
/* ---------- 개념: 분류와 고유 특징 ---------- */
concept1('sc-class','#clasCv',function(c,W,H,st,t,ok){var s=Math.max(1,st);
  if(s===1){var g=[['알을 낳아요',['frog','lizard','hen'],30,'#9fd3ff'],['새끼를 낳아요',['hamster','jindo','whale'],570,'#8fe3ae']];g.forEach(function(q){rr(c,q[2],90,520,590,22,'rgba(255,255,255,.07)');tag(c,q[0],q[2]+260,140,q[3],32);q[1].forEach(function(k,i){card(c,q[2]+260,260+i*170,300,156);A(c,k,q[2]+260,255+i*170,.78)})});return}
  if(s===2){var L=[['집에서 키우기','사람마다 달라요','#ff8f8a',30],['몸의 구조','누가 해도 같아요','#7cf29a',570]];L.forEach(function(q,k){rr(c,q[3],110,520,540,22,'rgba(255,255,255,.07)');tag(c,q[0],q[3]+260,170,'#ffe27a',32);card(c,q[3]+260,340,320,220);A(c,k?'hamster':'lizard',q[3]+260,340,1.25);tag(c,k?'새끼를 낳아요':(Math.floor(t)%2?'「키울 수 있어」':'「키우기 어려워」'),q[3]+260,520,'#fff',30);tag(c,q[1],q[3]+260,600,q[2],30)});return}
  if(s===3){[['몸의 구조','octopus',200],['광합성 여부',null,560],['알·새끼','hen',920]].forEach(function(q,k){var on=Math.floor(t/1.2)%3===k;card(c,q[2],350,320,380,on);if(k===1){LF4.plant(c,q[2],340,3.2,2,0);c.fillStyle='#f2a900';c.beginPath();c.arc(q[2]+100,215,30,0,TAU);c.fill()}else A(c,q[1],q[2],k===2?330:350,1.25);if(k===2){c.fillStyle='#fff8e8';c.strokeStyle='#b99c66';c.lineWidth=3;c.beginPath();c.ellipse(q[2]+70,470,26,33,0,0,TAU);c.fill();c.stroke()}tag(c,q[0],q[2],610,'#ffe27a',32)});return}
  card(c,250,380,330,300);A(c,'jindo',250,380,1.35);tag(c,'아는 생물: 개',250,590,'#fff',30);card(c,860,380,330,300,true);A(c,'coyote',860,380,1.35);tag(c,'처음 본 생물',860,590,'#fff',30);arrow(c,440,380,670,380,'#ffd60a',12);tag(c,'같은 개과',555,330,'#ffe27a',30);tag(c,'특징이 비슷하겠구나!',555,690,'#7cf29a',32)});
/* ---------- 개념: 종 ---------- */
concept1('sc-spec','#specCv',function(c,W,H,st,t,ok){var s=Math.max(1,st);
  if(s<=2){[['jindo',200,230],['pungsan',560,230]].forEach(function(q){card(c,q[1],q[2],300,230);A(c,q[0],q[1],q[2],1.15)});label(c,'×',380,250,'#ffd60a',70,'center',900);arrow(c,560,355,560,430,'#ffd60a',12);card(c,560,545,300,200);A(c,'puppy',560,545,1.15);arrow(c,725,545,815,545,'#ffd60a',12);card(c,950,545,240,200);A(c,'puppy',950,545,.85);tag(c,'자손',350,560,'#fff',30);tag(c,'자손의 자손',950,690,'#fff',28);tag(c,s>=2&&ok(2)?'모두 같은 「종」':'자손도 새끼를 낳아요',900,200,'#7cf29a',32);return}
  if(s===3){card(c,300,360,360,320);A(c,'shark',300,360,1.35);card(c,820,360,360,320);A(c,'orca',820,360,1.35);c.strokeStyle='rgba(79,163,220,.8)';c.lineWidth=8;for(var j=0;j<3;j++){c.beginPath();for(var x=60;x<=1060;x+=20){var y=570+j*30+7*Math.sin(x*.03+t*2+j);x>60?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}tag(c,'상어',300,150,'#fff',32);tag(c,'범고래',820,150,'#fff',32);tag(c,'둘 다 바다에 살지만 다른 종',560,700,'#ff8f8a',32);return}
  card(c,260,360,360,320);c.save();c.translate(260,360);c.fillStyle='#3f4a2c';c.beginPath();c.ellipse(30,0,62,48,0,0,TAU);c.fill();c.beginPath();c.moveTo(-20,-12);c.bezierCurveTo(-70,-44-12*Math.sin(t*5),-110,-20,-140,20*Math.sin(t*5));c.bezierCurveTo(-108,20,-70,40,-20,14);c.closePath();c.fill();[[50,-16],[78,4]].forEach(function(p){c.fillStyle='#fff';c.beginPath();c.arc(p[0],p[1],9,0,TAU);c.fill();c.fillStyle='#14181f';c.beginPath();c.arc(p[0]+2,p[1],5,0,TAU);c.fill()});c.restore();
  card(c,860,360,360,320);A(c,'frog',860,360,1.6);arrow(c,465,360,655,360,'#ffd60a',14);tag(c,'자라면',560,310,'#ffe27a',30);tag(c,'올챙이',260,590,'#fff',32);tag(c,'개구리',860,590,'#fff',32);tag(c,'모습이 달라도 같은 종',560,690,'#7cf29a',32)});
/* ---------- 개념: 분류 단계 ---------- */
concept1('sc-rank','#rankCv',function(c,W,H,st,t,ok){var s=Math.max(1,st),i,N=['종','속','과','목','강','문','계'];
  if(s<=2){for(i=6;i>=0;i--){var w=300+i*122,y=600-i*82;rr(c,560-w/2,y-36,w,74,14,['#2f6fb0','#2f7fa8','#2f8f96','#3f9a78','#6b9a50','#a08a3a','#b86a3a'][i]);var lab=(i===6&&!(s>=2&&ok(2)))?'?':N[i];label(c,lab,560,y+12,'#fff',36,'center',900);if(s===1&&Math.floor(t*1.6)%8===i){c.strokeStyle='#ffd60a';c.lineWidth=6;c.beginPath();c.roundRect(560-w/2,y-36,w,74,14);c.stroke()}}tag(c,'아래에서 위로 갈수록 큰 무리',560,720,'#ffe27a',30);return}
  var M=[['jindo','개'],['fox','여우'],['orca','범고래'],['shark','상어']];M.forEach(function(q,k){var x=145+k*277;card(c,x,230,250,210,s===4&&(k===0||k===2));A(c,q[0],x,224,.9);label(c,q[1],x,322,'#2a241b',24,'center',900)});
  [['개과',0,1,430,'#2f8f96'],['포유동물강',0,2,520,'#6b9a50'],['척삭동물문',0,3,610,'#a08a3a']].forEach(function(b,k){var x0=30+b[1]*277,x1=260+b[2]*277;rr(c,x0,b[3]-34,x1-x0,68,16,b[4]);label(c,b[0],(x0+x1)/2,b[3]+11,'#fff',32,'center',900)});
  tag(c,s===3?'작은 무리에 함께 들수록 가까워요':'개는 상어보다 범고래와 가까워요',560,710,'#ffe27a',32)});
/* ---------- 표지: 여러 생물 ---------- */
COVER=function(c,W,H,t){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0f2138');g.addColorStop(.55,'#1d4a57');g.addColorStop(1,'#1c3526');c.fillStyle=g;c.fillRect(0,0,W,H);
  var P=[['butterfly',1180,190,1.05],['shark',1620,190,1.25],['lizard',1100,400,1.05],['orca',1420,370,1.3],['frog',1750,420,1.15],['jindo',1180,590,1.3],['octopus',1680,630,1.15],['hen',1420,610,1.15],['fox',930,590,1.1]];
  P.forEach(function(p,i){var u=Math.min(1,Math.max(0,(t-i*.3)*.9));c.save();c.globalAlpha=u;c.fillStyle='rgba(244,239,228,.92)';c.beginPath();c.ellipse(p[1],p[2]+6*Math.sin(t+i),118*p[3],90*p[3],0,0,TAU);c.fill();A(c,p[0],p[1],p[2]+6*Math.sin(t+i),p[3]*(.8+.2*u));c.restore()});sparkles(c,W,600,t,30,'#bfe6ff',5)};
/* ---------- 정리 카드 ---------- */
END=[
 function(c,w,h,t){var u=(Math.sin(t*1.4)+1)/2;rr(c,20,40,w/2-30,h-80,16,'rgba(159,211,255,.18)');rr(c,w/2+10,40,w/2-30,h-80,16,'rgba(143,227,174,.18)');A(c,'hen',w*.26,h*.5,.95);A(c,'hamster',w*.74,h*.5,.95);tag(c,'알',w*.26,h-52,'#9fd3ff',24);tag(c,'새끼',w*.74,h-52,'#8fe3ae',24)},
 function(c,w,h,t){rr(c,8,8,w-16,h-16,18,'#f4efe4');A(c,'jindo',100,90,.75);A(c,'pungsan',w-100,90,.75,true);label(c,'×',w/2,100,'#b98600',44,'center',900);arrow(c,w/2,125,w/2,160,'#b98600',8);var k=Math.floor(t/1.2)%2;A(c,'puppy',w/2-(k?80:0),220,.7);if(k)A(c,'puppy',w/2+90,230,.5)},
 function(c,w,h,t){var k=Math.floor(t*1.4)%7,N=['종','속','과','목','강','문','계'];for(var i=0;i<7;i++){var bw=90+i*62,y=h-30-i*40;rr(c,w/2-bw/2,y-17,bw,34,8,i===k?'#ffd60a':'#2f6fb0');label(c,N[i],w/2,y+8,i===k?'#1a1400':'#fff',22,'center',900)}}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(0,function(c,w,h,t){var k=EndFx.k(t,2,2);if(k===0){EndFx.box(c,0.038*w,0.125*h,0.447*w,0.746*h,t,'#9fd0ff')}if(k===1){EndFx.box(c,0.517*w,0.125*h,0.447*w,0.746*h,t,'#9ff0b8')}});
