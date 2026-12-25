/* 별과 우주 3차시 「겉보기 등급과 절대 등급」 · 장면 그림과 실험 연결
   실험: sr3-core.js 의 SR3.createLadder · createShift · createZone (그림 도구는 SR1).
   과학 약속: 표지·도입에는 등급 숫자와 밝기의 관계를 그리지 않는다. 정답 이름표는 번호 빈칸이 열린 뒤에 나온다.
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
bindLab('sc-ladder','#ldCv','#ldLog','#ldRe',function(){return SR3.createLadder()});
bindLab('sc-shift','#shCv','#shLog','#shRe',function(){return SR3.createShift()});
bindLab('sc-zone','#znCv','#znLog','#znRe',function(){return SR3.createZone()});
}catch(e){console.error(e)}

try{
var TAU=6.283185,P=SR1,Q=SR3,T=P.T,bx=P.box,lg=P.lg,rg=P.rg,ln=P.line,disc=P.disc;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function ridge(c,W,H,base,amp,col,seed){var q=P.rnd(seed),px=-60,py=base;c.beginPath();c.moveTo(-60,H);c.lineTo(px,py);while(px<W+60){var nx=px+150+q()*170,ny=base-q()*amp;c.quadraticCurveTo((px+nx)/2,Math.min(py,ny)-amp*.35,nx,ny);px=nx;py=ny}c.lineTo(px,H);c.closePath();c.fillStyle=col;c.fill()}

/* 도입: 언덕 위에서 올려다보는 별 가·나·다 (숫자 없음) */
concept('sc-look','#lkCv',function(c,W,H,s,t){
  c.drawImage(P.sky(W,H,19,true),0,0);
  [[250,230,-1,'가'],[590,170,3,'나'],[900,320,5,'다']].forEach(function(v,i){Q.glowM(c,v[0],v[1],v[2],t+i,120);bx(c,v[0]-34,v[1]+62,68,58,14,'rgba(5,10,18,.85)','#ffd60a',3);T(c,v[3],v[0],v[1]+103,'#ffd60a',38,'center',900)});
  ridge(c,W,H,610,90,'#101b30',4);ridge(c,W,H,690,60,'#060c18',8);
  if(s>=1){bx(c,70,470,340,90,26,'#f5f7fb');T(c,'"가는 꽤 밝아!"',240,527,'#14203a',34,'center',900,310);
    bx(c,720,470,340,90,26,'#f5f7fb');T(c,'"조금 밝은데?"',890,527,'#14203a',34,'center',900,310)}
  if(s>=3){bx(c,330,630,460,96,18,'rgba(5,10,18,.95)','#7cf29a',3);T(c,'어떤 숫자를 붙일까?',560,692,'#7cf29a',40,'center',900,420)}
});

/* 개념 1: 6등급 ← → 1등급, 0·음수, 7·8 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  c.drawImage(P.sky(W,H,27,false),0,0);
  var y=330,i,m;
  function x(m){return 74+(m+1)*108}
  var list=s>=3?[-1,0,1,2,3,4,5,6,7,8]:[1,2,3,4,5,6];
  T(c,'별의 등급',560,80,'#cfe0ff',40,'center',900);
  list.forEach(function(m){var out=m<1||m>6;Q.glowM(c,x(m),y-90,m,t+m,66);bx(c,x(m)-44,y,88,82,14,out?'rgba(20,60,44,.95)':'rgba(30,48,76,.95)',out?'#7cf29a':'#9fb6d6',3);T(c,Q.mt(m),x(m),y+56,'#fff',42,'center',900)});
  if(s>=1&&ok(1)){arrow(c,x(5.6),170,x(1.4),170,'#ffd60a',8);T(c,'더 밝은 별',x(3.5),150,'#ffd60a',36,'center',900)}
  if(s>=1){ln(c,x(1),456,x(1),486,'#ffe9a8',4);ln(c,x(6),456,x(6),486,'#ffe9a8',4);ln(c,x(1),486,x(6),486,'#ffe9a8',4);T(c,'5등급 차 = 밝기 약 100배',x(3.5),540,'#ffe9a8',40,'center',900)}
  if(s>=2&&ok(2))for(m=1;m<6;m++){bx(c,x(m)+3,590,102,58,12,'rgba(5,10,18,.95)','#9fd3ff',3);T(c,'×2.5',x(m)+54,629,'#9fd3ff',25,'center',900,88);ln(c,x(m)+54,590,x(m)+54,420,'rgba(159,211,255,.4)',2,[5,7])}
  if(s>=3){T(c,'0, −1…',x(-.5),700,'#7cf29a',36,'center',900);T(c,'7, 8… (망원경)',x(7.3),700,'#7cf29a',32,'center',900,230)}
});

/* 개념 2: 지금 자리 → 10 pc 자리 (별 가: 가깝고 어두운 별, 별 나: 멀고 밝은 별. 가상의 값) */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  c.drawImage(P.sky(W,H,35,false),0,0);
  var X10=560,A={n:'가',y:230,x:260,m:2,M:5},B={n:'나',y:470,x:900,m:2,M:-3};
  P.earth(c,80,350,34,-300,350);T(c,'지구',80,424,'#cfe0ff',30,'center',900);
  ln(c,X10,110,X10,590,'#7cf29a',4,[11,10]);T(c,'10 pc',X10,90,'#7cf29a',40,'center',900);
  var k=s>=2?Math.min(1,t/2.4):0;if(s>=3)k=1;k=k*k*(3-2*k);
  [A,B].forEach(function(o){
    var x=o.x+(X10-o.x)*k,m=o.m+(o.M-o.m)*k,col=o.n==='가'?'#ffd60a':'#9fd3ff';
    if(k>0){c.setLineDash([6,7]);c.beginPath();c.arc(o.x,o.y,24,0,TAU);c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=3;c.stroke();c.setLineDash([])}
    ln(c,110,350,x-34,o.y,'rgba(190,210,255,.35)',2.5,[8,9]);
    Q.glowM(c,x,o.y,m,t,90);T(c,'별 '+o.n,x,o.y-62,col,36,'center',900);
    if(s>=1&&k===0)T(c,(ok(3)?'겉보기 ':'눈에 보이는 ')+o.m+'등급',x,o.y+86,col,32,'center',900,320);
    if(s>=2&&k===1)T(c,(ok(4)?'절대 ':'10 pc에서 ')+Q.mt(o.M)+'등급',x+170,o.y+12,col,34,'center',900,270);
  });
  if(s>=1&&k===0){bx(c,240,640,640,80,18,'rgba(5,10,18,.95)','#ffd60a',3);T(c,'눈에는 둘 다 똑같이 2등급',560,692,'#ffd60a',36,'center',900,610)}
  if(s>=3){bx(c,180,640,760,80,18,'rgba(5,10,18,.95)','#7cf29a',3);T(c,'같은 거리에서는 별 나가 훨씬 밝아요',560,692,'#7cf29a',36,'center',900,730)}
});

/* 개념 3: 세 경우 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  c.drawImage(P.sky(W,H,39,false),0,0);
  var X10=610,rows=[{y:170,x:460,m:1,M:4,col:'#ffd60a',word:'가까이'},{y:380,x:610,m:3,M:3,col:'#7cf29a',word:'10 pc'},{y:590,x:930,m:5,M:2,col:'#9fd3ff',word:'멀리'}];
  ln(c,X10,80,X10,690,'#7cf29a',4,[11,10]);T(c,'10 pc',X10,62,'#7cf29a',36,'center',900);
  T(c,'겉보기 · 절대',150,62,'#cfe0ff',32,'center',900);
  rows.forEach(function(r,i){
    var on=s>=i+1,cur=s===i+1||(s>=4);
    c.globalAlpha=!s||cur?1:on?.55:.3;
    bx(c,30,r.y-52,240,104,16,'rgba(5,10,18,.92)',on?r.col:'#4d6488',3);
    T(c,on?r.m+' '+(r.m<r.M?'<':r.m>r.M?'>':'=')+' '+r.M:'?',150,r.y+20,on?r.col:'#8b95a3',56,'center',900);
    P.earth(c,340,r.y,20,-400,r.y);
    if(on){ln(c,364,r.y,r.x-26,r.y,'rgba(190,210,255,.45)',3,[8,9]);Q.glowM(c,r.x,r.y,r.m,t+i,70);
      var label=i===0?(ok(5)?'10 pc보다 가까이':'10 pc보다 ?'):i===1?'10 pc 거리':'10 pc보다 멀리';
      T(c,label,i===2?860:i===1?850:850,i===2?r.y-52:r.y+12,r.col,34,'center',900,330)}
    c.globalAlpha=1;
  });
  if(s>=4){bx(c,230,698,760,52,12,'rgba(5,10,18,.96)','#ffe9a8',3);T(c,'두 등급을 함께 봐야 거리를 비교할 수 있어요',610,734,'#ffe9a8',28,'center',900,700)}
});

/* 표지: 천문대와 밤하늘 (등급 숫자 없음) */
COVER=function(c,W,H,t){
  c.drawImage(P.sky(W,H,12,true),0,0);
  var i,r=P.rnd(73);
  for(i=0;i<34;i++){var x=860+r()*1020,y=40+r()*520;Q.glowM(c,x,y,1+Math.pow(r(),.4)*6,t*(.4+r()*.6)+i,46)}
  [[1180,170,-1],[1640,300,1],[1010,430,2]].forEach(function(s,k){Q.glowM(c,s[0],s[1],s[2],t+k*2,110)});
  ridge(c,W,H,720,130,'#111d36',6);ridge(c,W,H,800,70,'#0a1226',9);
  /* 천문대: 둥근 지붕과 열린 틈, 그 안의 망원경 */
  var ox=1500,oy=700,R=150;
  bx(c,ox-R*.92,oy,R*1.84,150,8,lg(c,ox-R,0,ox+R,0,[[0,'#1b2436'],[.35,'#7d8ba3'],[1,'#1a2233']]));
  bx(c,ox-R-10,oy-10,R*2+20,24,8,'#5b687f');
  c.beginPath();c.arc(ox,oy-8,R,Math.PI,0);c.closePath();c.fillStyle=rg(c,ox-60,oy-100,10,R*1.5,[[0,'#dfe7f5'],[.45,'#8d9ab2'],[1,'#242d42']]);c.fill();
  c.save();c.beginPath();c.arc(ox,oy-8,R,Math.PI,0);c.clip();
  c.translate(ox,oy-8);c.rotate(-.5);bx(c,-34,-R-10,68,R+10,6,'#060a14');
  for(i=-1;i<=1;i+=2)ln(c,i*38,-R,i*38,0,'#c4cfe2',5);
  c.restore();
  c.save();c.translate(ox-14,oy-62);c.rotate(-.5);bx(c,-20,-132,40,120,8,lg(c,-20,0,20,0,[[0,'#2a3346'],[.4,'#aab6cc'],[1,'#222b3d']]));bx(c,-25,-142,50,18,5,'#39455c');c.restore();
  for(i=0;i<5;i++)bx(c,ox-100+i*46,oy+44,20,30,4,i===2?'rgba(255,214,130,.8)':'rgba(10,16,28,.8)');
  bx(c,ox-18,oy+96,36,54,6,'#0d1422');
  c.fillStyle=lg(c,0,840,0,H,[[0,'#060c18'],[1,'#02050b']]);c.fillRect(0,846,W,H-846);
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(2,4,10,.66)'],[.42,'rgba(2,4,10,.3)'],[.62,'rgba(2,4,10,0)']]);c.fillRect(0,0,W,H);
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#1d2f45'],[1,'#0b121c']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var k=Math.floor(t/1)%6;for(var i=0;i<6;i++){var x=48+i*80,m=i+1;Q.glowM(c,x,92,m,t,42);T(c,String(m),x,190,i===k?'#ffd60a':'#fff',40,'center',900)}
    arrow(c,430,222,70,222,'#ffd60a',6);T(c,'밝아져요',250,264,'#ffd60a',32);T(c,'한 칸에 약 2.5배',250,298,'#cfe0ff',24)},
  function(c,w,h,t){endBg(c,w,h);var k=(Math.sin(t*1.2)+1)/2,x=110+(330-110)*k;P.earth(c,40,130,20,-300,130);ln(c,330,50,330,210,'#7cf29a',4,[9,8]);T(c,'10 pc',330,40,'#7cf29a',28);Q.glowM(c,x,130,-1+(5.5)*k,t,60);
    T(c,'겉보기: 지금 자리',248,242,'#ffd60a',30,'center',900,460);T(c,'절대: 10 pc 자리',248,286,'#7cf29a',30,'center',900,460)},
  function(c,w,h,t){endBg(c,w,h);ln(c,248,30,248,200,'#7cf29a',4,[9,8]);T(c,'10 pc',248,232,'#7cf29a',30);P.earth(c,36,110,20,-300,110);Q.glowM(c,140,110,1,t,50);Q.glowM(c,400,110,5,t+2,50);
    T(c,'겉보기 < 절대',125,270,'#ffd60a',28,'center',900,220);T(c,'겉보기 > 절대',378,270,'#9fd3ff',28,'center',900,220)}
];
}catch(e){console.error(e)}
runScenes();
