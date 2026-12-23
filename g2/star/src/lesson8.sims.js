/* 별과 우주 8차시 「우주 탐사의 의의와 영향」 · 장면 그림과 실험 연결
   실험: sr8-core.js 의 SR8.createMission · createLife (글씨·하늘은 SR1).
   과학 약속: 표지·도입·예상에는 답을 그리지 않는다. 빈칸의 낱말은 열린 뒤에만 그림에 쓴다. 로고·사진 없이 새로 그린다.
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

bindLab('sc-mission','#msCv','#msLog','#msRe',function(){return SR8.createMission()});
bindLab('sc-life','#lfCv','#lfLog','#lfRe',function(){return SR8.createLife()});
}catch(e){console.error(e)}

try{
var TAU=6.283185,P=SR1,Q=SR8,T=P.T,bx=P.box,lg=P.lg,rg=P.rg,disc=P.disc,ln=P.line;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function sky(c,W,H,seed){c.drawImage(P.sky(W,H,seed,false),0,0)}
function tagb(c,s,x,y,w,col){bx(c,x-w/2,y,w,58,12,'rgba(5,10,18,.94)',col,3);T(c,s,x,y+40,col,30,'center',900,w-20)}
function earth(c,x,y,r){P.earth(c,x,y,r,x+r*4,y-r*3)}
function mars(c,x,y,r){disc(c,x,y,r,rg(c,x-r*.35,y-r*.4,r*.05,r*1.3,[[0,'#f0a070'],[.55,'#c1592c'],[1,'#6e2a14']]));var q=P.rnd(31),i;c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.clip();for(i=0;i<34;i++){var a=q()*TAU,d=Math.sqrt(q())*r;disc(c,x+Math.cos(a)*d,y+Math.sin(a)*d,r*(.02+q()*.07),'rgba(90,30,12,.35)')}c.restore()}
function orbit(c,x,y,rx,ry,col){c.save();c.setLineDash([10,10]);c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.strokeStyle=col||'rgba(160,190,240,.55)';c.lineWidth=3;c.stroke();c.restore()}
function ring(c,x,y,r,t){c.beginPath();c.arc(x,y,r+4*Math.sin(t*3),0,TAU);c.strokeStyle='#ffd60a';c.lineWidth=6;c.stroke()}
function galaxy(c,x,y,r,t){c.save();c.translate(x,y);c.scale(1,.55);c.rotate(t*.06);c.fillStyle=rg(c,0,0,0,r,[[0,'rgba(255,240,210,.95)'],[.3,'rgba(190,210,255,.45)'],[1,'rgba(190,210,255,0)']]);c.fillRect(-r,-r,r*2,r*2);var q=P.rnd(7),k,i;for(k=0;k<2;k++)for(i=0;i<180;i++){var u=i/180,a=k*Math.PI+u*4.6,d=r*(.12+.8*u);disc(c,Math.cos(a)*d+(q()-.5)*r*.14,Math.sin(a)*d+(q()-.5)*r*.14,1+q()*2,'rgba(215,228,255,'+(.9-u*.5)+')')}c.restore()}
function dish(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);ln(c,0,0,-18,44,'#aebbd2',7);ln(c,0,0,18,44,'#aebbd2',7);c.rotate(-.7);c.beginPath();c.ellipse(0,-10,44,18,0,0,TAU);c.fillStyle=lg(c,-44,-28,44,8,[[0,'#ffffff'],[1,'#8d9bb5']]);c.fill();ln(c,0,-10,0,-44,'#cfd8ea',3);disc(c,0,-46,5,'#ffd60a');c.restore()}
function rocket(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);var f=1+.18*Math.sin(t*17);c.fillStyle=rg(c,0,80,2,70*f,[[0,'rgba(255,245,190,1)'],[.35,'rgba(255,150,40,.8)'],[1,'rgba(255,90,20,0)']]);c.beginPath();c.ellipse(0,96,30,70*f,0,0,TAU);c.fill();
  c.fillStyle='#8d9bb5';[-1,1].forEach(function(d){c.beginPath();c.moveTo(d*22,20);c.lineTo(d*46,66);c.lineTo(d*22,60);c.closePath();c.fill()});
  c.beginPath();c.moveTo(0,-90);c.bezierCurveTo(26,-60,24,-30,24,0);c.lineTo(22,62);c.lineTo(-22,62);c.lineTo(-24,0);c.bezierCurveTo(-24,-30,-26,-60,0,-90);c.fillStyle=lg(c,-24,0,24,0,[[0,'#8d9bb5'],[.45,'#ffffff'],[1,'#6c7a97']]);c.fill();c.restore()}

concept('sc-look','#lkCv',function(c,W,H,s,t){
  sky(c,W,H,191);
  [['weather','아침 · 일기 예보',190],['map','낮 · 길 찾기',560],['live','밤 · 생중계',930]].forEach(function(v,i){
    var on=s>=i+1,x=v[2];bx(c,x-170,190,340,380,22,'rgba(20,34,58,.85)',s===i+1?'#ffd60a':'#41587a',s===i+1?6:2);
    Q.place(c,v[0],x,350,2.1,t,on);T(c,v[1],x,530,on?'#fff':'#7d8ca6',32,'center',900,320)});
  if(s>=4){tagb(c,'우주의 도움을 받는 것은?',560,80,520,'#7cf29a');[190,560,930].forEach(function(x){T(c,'?',x,660+8*Math.sin(t*2+x),'#7cf29a',60,'center',900)})}
});

/* 개념 1: 알아보는 여러 방법 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  sky(c,W,H,193);
  var A=function(n){c.globalAlpha=s===0||s===1||s===n?1:.35};
  A(1);earth(c,230,560,150);dish(c,230,390,.8);
  A(2);orbit(c,230,560,250,210);var a=-1.0+Math.sin(t*.35)*.35,sx=230+250*Math.cos(a),sy=560+210*Math.sin(a);Q.machine(c,'sat',sx,sy,.8,t);
  A(3);Q.machine(c,'tele',560,190,1.05,t);galaxy(c,930,130,110,t);
  A(4);mars(c,900,640,160);orbit(c,900,640,215,120);var b=-2.4+Math.sin(t*.4)*.5;Q.machine(c,'probe',900+215*Math.cos(b),640+120*Math.sin(b),.75,t);Q.machine(c,'rover',900+22*Math.sin(t*.5),466,.7,t);
  c.globalAlpha=1;
  if(s===1)tagb(c,ok(1)?'우주 탐사':'우주를 ( ① )',560,30,330,'#ffd60a');
  if(s===2){ring(c,sx,sy,84,t);tagb(c,ok(2)?'인공위성':'( ② )',sx+20,sy-160,260,'#9fd3ff')}
  if(s===3){ring(c,560,190,110,t);tagb(c,ok(3)?'우주 망원경':'( ③ )',560,316,280,'#ff9ac2')}
  if(s===4){ring(c,900,466,88,t);tagb(c,ok(4)?'탐사 차':'( ④ )',690,420,190,'#7cf29a');tagb(c,'탐사선',640,690,180,'#fff')}
});

/* 개념 2: 걸어온 길 */
var TL=[['1957','스푸트니크 1호','sat','#ffd60a'],['1969','아폴로 11호 · 달','moon','#9fd3ff'],['1977','보이저 1호','probe','#ff9ac2'],['1990','허블 우주 망원경','tele','#c9b3ff'],['2021','화성 탐사 차','rover','#ffb86b'],['2022','다누리 · 달 궤도','probe','#7cf29a']];
concept('sc-c2','#c2Cv',function(c,W,H,s,t){
  sky(c,W,H,195);
  ln(c,250,70,250,690,'rgba(160,190,240,.6)',6);
  TL.forEach(function(v,i){
    var y=70+i*124,on=s>=i+1,cur=s===i+1;
    disc(c,250,y,cur?18+2*Math.sin(t*4):12,on?v[3]:'#41587a');
    if(!on){T(c,'?',320,y+13,'#5d6d8a',38,'left',900);return}
    bx(c,290,y-56,800,112,18,cur?'rgba(50,78,124,.95)':'rgba(20,34,58,.8)',cur?v[3]:'#41587a',cur?5:2);
    T(c,v[0]+'년',222,y+13,v[3],40,'right',900);T(c,v[1],320,y+14,'#fff',38,'left',900,590);
    if(v[2]==='moon'){disc(c,1010,y,40,rg(c,996,y-14,4,56,[[0,'#f2f2ee'],[1,'#77777a']]));[[-12,-8,8],[10,10,11],[14,-16,5]].forEach(function(p){disc(c,1010+p[0],y+p[1],p[2],'rgba(80,80,85,.4)')})}
    else Q.machine(c,v[2],1000,y+(v[2]==='rover'?6:0),.66,t);
  });
});

/* 개념 3: 의의와 영향 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  sky(c,W,H,197);
  var i;
  if(s<=1){galaxy(c,720,300,300,t);Q.machine(c,'tele',240,500,1.5,t);tagb(c,s?'우주와 지구를 더 잘 이해해요':'우리에게 무엇을 주었을까?',560,660,560,'#ffd60a')}
  else if(s===2){earth(c,520,460,260);c.save();c.translate(450,400);c.rotate(-t*.6);for(var k=0;k<3;k++)for(i=0;i<26;i++){var u=i/26,a=k*2.094+u*3.2,d=14+92*u;disc(c,Math.cos(a)*d,Math.sin(a)*d,16-u*11,'rgba(255,255,255,'+(.8-u*.5)+')')}disc(c,0,0,13,'rgba(20,60,110,.9)');c.restore();
    Q.machine(c,'sat',920,150,1.2,t);c.save();c.setLineDash([12,12]);c.lineDashOffset=t*30;ln(c,860,200,560,340,'#9fd3ff',4,[12,12]);c.restore();tagb(c,'태풍과 날씨를 지켜봐요',560,20,460,'#9fd3ff')}
  else if(s===3){[['camera','사진 센서',200],['water','물 살균',560]].forEach(function(v){bx(c,v[2]-165,90,330,330,22,'rgba(20,34,58,.85)','#41587a',2);Q.place(c,v[0],v[2],240,2,t,true);T(c,v[1],v[2],390,'#fff',34,'center',900)});
    bx(c,755,90,330,330,22,'rgba(20,34,58,.85)','#41587a',2);Q.machine(c,'sat',920,230,1.6,t);T(c,'태양 전지',920,390,'#fff',34,'center',900);
    tagb(c,'우주의 기술이 생활과 산업으로',560,500,560,'#ffb86b');tagb(c,'관련된 직업도 여러 가지가 생겼어요',560,590,600,'#fff')}
  else if(s===4){earth(c,560,900,420);orbit(c,560,900,640,620);Q.machine(c,'iss',560+40*Math.sin(t*.4),270,2.6,t);
    for(i=0;i<15;i++){var x=148+i*59;disc(c,x,620,17+2*Math.sin(t*3+i),['#ffd60a','#9fd3ff','#ff9ac2','#7cf29a','#ffb86b'][i%5])}
    tagb(c,'15개 나라 · 5개 우주 기관',560,30,500,'#7cf29a');tagb(c,'점 하나 = 나라 하나',560,670,360,'#fff')}
  else{earth(c,560,400,210);var q=P.rnd(61);for(i=0;i<90;i++){var rr0=250+q()*170,a2=q()*TAU+t*(.05+q()*.12),x2=560+rr0*Math.cos(a2)*1.15,y2=400+rr0*Math.sin(a2)*.72,sz=4+q()*9;c.save();c.translate(x2,y2);c.rotate(a2*3);c.fillStyle=i%3?'#aebbd2':'#d9a33a';c.fillRect(-sz/2,-sz/3,sz,sz*.66);c.restore()}
    Q.machine(c,'sat',900,250,.9,t);ring(c,900,250,88,t);tagb(c,ok(5)?'우주 쓰레기':'( ⑤ )',560,30,300,'#ff9ac2');tagb(c,'일하는 위성과 부딪힐 수 있어요',560,670,540,'#fff')}
});

/* 단원 한눈에 */
concept('sc-sum','#smCv',function(c,W,H,s,t){
  sky(c,W,H,199);
  var B=[[20,20,'#ffd60a','별까지 거리'],[570,20,'#9fd3ff','밝기와 색'],[20,390,'#ff9ac2','은하와 우주'],[570,390,'#7cf29a','알아보는 일']];
  B.forEach(function(v,i){
    var on=s>=i+1,cur=s===i+1,x=v[0],y=v[1];bx(c,x,y,530,350,22,'rgba(20,34,58,.85)',cur?v[2]:'#41587a',cur?6:2);
    T(c,(i+1)+'. '+(on?v[3]:'?'),x+265,y+52,on?v[2]:'#5d6d8a',36,'center',900,500);
    if(!on)return;var cx=x+265,cy=y+210;
    if(i===0){var k=Math.sin(t*1.2);P.sun(c,x+90,cy+40,30,t);orbit(c,x+90,cy+40,62,62);earth(c,x+90+62*k*.4,cy+40-58,13);P.star(c,x+440,cy-20,6,'#ffffff');ln(c,x+90,cy-20,x+440,cy-20,'rgba(255,255,255,.6)',3,[10,8]);ln(c,x+90,cy+100,x+440,cy-20,'rgba(255,255,255,.6)',3,[10,8]);T(c,'연주 시차 · 거리',cx,y+325,'#fff',30,'center',900,500)}
    else if(i===1){['#ff6a48','#ffd93b','#ffffff','#5b93ff'].forEach(function(col,n){P.star(c,x+85+n*120,cy-10,13+3*Math.sin(t*2+n),col)});T(c,'적색 → 황색 → 백색 → 청색',cx,cy+66,'#cfe0ff',28,'center',800,500);T(c,'온도 낮음 → 높음 · 등급',cx,y+325,'#fff',30,'center',900,500)}
    else if(i===2){galaxy(c,x+175,cy,140,t);[[360,-40],[450,30],[390,70]].forEach(function(p,n){var d=1+.12*((t*.4)%1);galaxy(c,x+175+(p[0]-175)*d,cy+p[1]*d,34,t+n)});T(c,'우리은하 · 성운 · 성단 · 팽창',cx,y+325,'#fff',30,'center',900,500)}
    else{Q.machine(c,'sat',x+100,cy,.9,t);Q.machine(c,'tele',x+270,cy-10,.9,t);Q.machine(c,'rover',x+440,cy+10,.85,t);T(c,'탐사와 생활',cx,y+325,'#fff',30,'center',900,500)}
  });
});

/* 표지: 밤의 발사장, 지구 둘레를 도는 것, 받는 안테나 */
COVER=function(c,W,H,t){
  if(!COVER.bg){var cv=document.createElement('canvas');cv.width=W;cv.height=H;var g=cv.getContext('2d');sky(g,W,H,201);COVER.bg=cv}
  c.drawImage(COVER.bg,0,0);
  galaxy(c,1720,120,120,t*.5);
  c.save();c.setLineDash([12,14]);c.beginPath();c.ellipse(1420,330,430,170,-.18,0,TAU);c.strokeStyle='rgba(170,200,255,.35)';c.lineWidth=3;c.stroke();c.restore();
  var a=t*.18+4.1,ex=430*Math.cos(a),ey=170*Math.sin(a),co=Math.cos(-.18),si=Math.sin(-.18);
  Q.machine(c,'sat',1420+ex*co-ey*si,330+ex*si+ey*co,1.15,t);
  Q.machine(c,'tele',1060+10*Math.sin(t*.5),130+8*Math.cos(t*.4),.8,t);
  var u=(t%9)/9;rocket(c,1500+u*u*120,660-u*640,1.1,t);
  c.fillStyle='#0d1830';c.beginPath();c.moveTo(0,860);c.quadraticCurveTo(500,780,1000,830);c.quadraticCurveTo(1500,720,1920,800);c.lineTo(1920,1080);c.lineTo(0,1080);c.fill();
  ln(c,1462,660,1462,772,'#41587a',8);ln(c,1420,772,1580,772,'#41587a',10);
  dish(c,1780,712,1.9);
  c.fillStyle='#060c1a';c.fillRect(0,900,W,H-900);
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(2,4,10,.7)'],[.4,'rgba(2,4,10,.3)'],[.6,'rgba(2,4,10,0)']]);c.fillRect(0,0,W,H);
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#152238'],[1,'#070c14']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);[['sat',62],['tele',155],['probe',248],['rover',341],['iss',434]].forEach(function(v,i){Q.machine(c,v[0],v[1],115+10*Math.sin(t*2+i),.55,t)});T(c,'지구 둘레부터 먼 곳까지',248,268,'#fff',30,'center',900,470)},
  function(c,w,h,t){endBg(c,w,h);[['weather',90],['map',248],['live',406]].forEach(function(v){Q.place(c,v[0],v[1],120,1,t,true)});T(c,'날씨 · 길 찾기 · 통신',248,268,'#ffd60a',30,'center',900,470)},
  function(c,w,h,t){endBg(c,w,h);earth(c,248,118,74);var i;for(i=0;i<16;i++){var a=i*.393+t*.3;c.fillStyle=i%3?'#aebbd2':'#d9a33a';c.fillRect(248+150*Math.cos(a)-4,118+72*Math.sin(a)-3,8,6)}T(c,'함께 쓰는 우주',248,268,'#7cf29a',30,'center',900,470)}
];
}catch(e){console.error(e)}
runScenes();
