/* 별과 우주 5차시 「태양계가 있는 우리은하」 · 장면 그림과 실험 연결
   실험: sr5-core.js 의 SR5.createTele · createGalaxy · createHome (그림 도구는 SR1).
   과학 약속: 표지·도입에는 별이 겹친 모습이나 은하의 모양을 미리 그리지 않는다. 은하 그림은 모형이다. 정답 이름표는 번호 빈칸이 열린 뒤에 나온다.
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

bindLab('sc-tele','#tlCv','#tlLog','#tlRe',function(){return SR5.createTele()});
bindLab('sc-model','#gxCv','#gxLog','#gxRe',function(){return SR5.createGalaxy()});
bindLab('sc-home','#hmCv','#hmLog','#hmRe',function(){return SR5.createHome()});
}catch(e){console.error(e)}

try{
var TAU=6.283185,P=SR1,Q=SR5,T=P.T,bx=P.box,lg=P.lg,rg=P.rg,ln=P.line,disc=P.disc;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function ridge(c,W,H,base,amp,col,seed){var q=P.rnd(seed),px=-60,py=base;c.beginPath();c.moveTo(-60,H);c.lineTo(px,py);while(px<W+60){var nx=px+150+q()*170,ny=base-q()*amp;c.quadraticCurveTo((px+nx)/2,Math.min(py,ny)-amp*.35,nx,ny);px=nx;py=ny}c.lineTo(px,H);c.closePath();c.fillStyle=col;c.fill()}


function sky(c,W,H,seed){c.drawImage(P.sky(W,H,seed,false),0,0)}
/* 맨눈으로 본 뿌연 띠: 별 점은 흐리게만 (망원경으로 본 모습은 실험에서) */
function haze(c,x1,y1,x2,y2,wid,seed,a){var q=P.rnd(seed),i,dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L;
  c.save();c.globalCompositeOperation='lighter';
  for(i=0;i<520;i++){var u=q(),o=(q()-.5)*(q()+q())*wid,x=x1+dx*u+nx*o,y=y1+dy*u+ny*o,r=wid*(.12+q()*.3),k=(.5+.5*u)*(a||1);c.fillStyle=rg(c,x,y,1,r,[[0,'rgba(170,185,235,'+(.05*k)+')'],[1,'rgba(170,185,235,0)']]);c.fillRect(x-r,y-r,r*2,r*2)}
  c.restore();
  /* 검게 보이는 티끌 구름: 길게 이어진 불규칙한 얼룩 */
  var ang=Math.atan2(dy,dx);
  for(i=0;i<620;i++){var u2=.08+q()*.86,o2=wid*(.07*Math.sin(u2*11)+.035*Math.sin(u2*31+2)+(q()-.5)*(q()+.15)*.2),x3=x1+dx*u2+nx*o2,y3=y1+dy*u2+ny*o2,r2=wid*(.012+q()*q()*.07);
    c.save();c.translate(x3,y3);c.rotate(ang+(q()-.5)*.9);c.scale(2.4,1);c.fillStyle=rg(c,0,0,0,r2,[[0,'rgba(5,9,22,.2)'],[1,'rgba(5,9,22,0)']]);c.fillRect(-r2,-r2,r2*2,r2*2);c.restore()}
}

concept('sc-look','#lkCv',function(c,W,H,s,t){
  sky(c,W,H,51);haze(c,-80,640,1200,60,330,8,1.15);
  ridge(c,W,H,650,110,'#101a30',19);ridge(c,W,H,715,50,'#070d1c',23);
  if(s>=2){bx(c,60,60,300,100,18,'rgba(5,10,18,.9)','#9fd3ff',3);T(c,'은하수',210,128,'#cfe0ff',52,'center',900)}
  if(s>=3){bx(c,520,520,560,190,18,'rgba(5,10,18,.95)','#7cf29a',3);T(c,'무엇으로 되어 있을까?',800,592,'#7cf29a',40,'center',900,520);T(c,'왜 띠 모양일까?',800,660,'#7cf29a',40,'center',900,520)}
});

/* 작은 은하들 (개념 1) */
function mini(c,x,y,r,a,sq,kind){c.save();c.translate(x,y);c.rotate(a);c.scale(1,sq);c.fillStyle=rg(c,0,0,0,r,[[0,'rgba(255,235,190,.95)'],[.25,'rgba(210,215,255,.45)'],[1,'rgba(160,180,255,0)']]);c.beginPath();c.arc(0,0,r,0,TAU);c.fill();
  if(kind){c.strokeStyle='rgba(200,215,255,.5)';c.lineWidth=r*.09;c.lineCap='round';for(var k=0;k<2;k++){c.beginPath();for(var i=0;i<=30;i++){var th=i/30*3.6+k*Math.PI,rr2=r*.18+r*.65*i/30;i?c.lineTo(rr2*Math.cos(th),rr2*Math.sin(th)):c.moveTo(rr2*Math.cos(th),rr2*Math.sin(th))}c.stroke()}}c.restore()}
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  sky(c,W,H,57);
  if(s<3){
    [[150,150,76,.4,.5,1],[960,130,60,-.7,.35,0],[890,560,88,1,.6,1],[180,600,54,-.2,.45,0],[560,100,40,.9,.7,0],[1010,350,34,.2,.4,0],[110,370,36,1.3,.8,0]].forEach(function(v){mini(c,v[0],v[1],v[2],v[3],v[4],v[5])});
    Q.galaxy(c,560,390,14,.85,t*.05);
    if(s>=1)T(c,'은하: 별이 모인 거대한 집단',560,700,'#cfe0ff',34,'center',900,900);
    if(s>=2){bx(c,330,610,460,58,12,'rgba(5,10,18,.95)','#ffd60a',3);T(c,'태양계가 속한 우리은하',560,650,'#ffd60a',34,'center',900,440)}
  }else{
    var q=P.rnd(77),i;haze(c,40,330,1080,200,230,12,1.2);
    T(c,'맨눈: 뿌옇게',280,90,'#cfe0ff',36,'center',900);T(c,'멀리 겹친 별들',830,90,'#ffd60a',36,'center',900);
    ln(c,640,250,720,420,'#ffd60a',3,[8,8]);
    disc(c,830,520,175,'#3a465c');disc(c,830,520,164,'#040813');
    for(i=0;i<330;i++){var a=q()*TAU,d=Math.sqrt(q())*156;disc(c,830+Math.cos(a)*d,520+Math.sin(a)*d,q()>.93?3.4:1.4,['#fff','#cfdcff','#fff0d0'][i%3])}
    T(c,'크게 보면',830,736,'#cfe0ff',30,'center',800);
  }
});

/* 개념 2: 위·옆·크기 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  sky(c,W,H,63);
  T(c,'위에서 본 모습 (모형)',300,46,'#cfe0ff',30,'center',900);
  Q.top(c,300,300,16);
  if(s>=1){c.save();c.translate(300,300);c.rotate(63*Math.PI/180);c.setLineDash([9,8]);c.strokeStyle='#ffd60a';c.lineWidth=4;c.beginPath();c.roundRect(-82,-31,164,62,30);c.stroke();c.setLineDash([]);c.restore();
    ln(c,345,255,520,130,'#ffd60a',3);bx(c,500,90,310,64,12,'rgba(5,10,18,.95)','#ffd60a',3);T(c,ok(1)?'가운데: 막대 모양':'가운데: ( ① ) 모양',655,134,'#ffd60a',30,'center',900,290);
    ln(c,470,370,560,300,'#9fd3ff',3);bx(c,540,250,170,58,12,'rgba(5,10,18,.95)','#9fd3ff',3);T(c,'나선팔',625,290,'#9fd3ff',30,'center',900,150)}
  if(s>=2){T(c,'옆에서 본 모습 (모형)',560,560,'#cfe0ff',30,'center',900);Q.galaxy(c,560,650,16,Math.PI/2,0);
    bx(c,790,480,300,64,12,'rgba(5,10,18,.95)','#7cf29a',3);T(c,ok(2)?'납작한 원반 모양':'납작한 ( ② ) 모양',940,524,'#7cf29a',30,'center',900,280);ln(c,790,544,690,640,'#7cf29a',3)}
  if(s>=3){var y=722;ln(c,320,y,800,y,'#fff',4);ln(c,320,y-14,320,y+14,'#fff',4);ln(c,800,y-14,800,y+14,'#fff',4);bx(c,420,y-22,280,44,10,'#0c1824');T(c,'약 30,000 pc',560,y+12,'#fff',32,'center',900,270);
    bx(c,830,200,260,170,14,'rgba(5,10,18,.95)','#4d6488',2);T(c,'별의 수',960,248,'#cfe0ff',28,'center',800);T(c,'약 2천억 개',960,306,'#fff',36,'center',900,240);T(c,'(대략)',960,350,'#cfe0ff',24,'center',700)}
});

/* 개념 3: 옆에서 본 모형 + 태양계에서 보는 방향 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  sky(c,W,H,69);
  var CX=460,CY=300,U=28,sx=CX+8.5*U;
  T(c,'옆에서 본 모형',24,44,'#cfe0ff',30,'left',900);
  Q.galaxy(c,CX,CY,U,Math.PI/2,Math.PI/2*0);
  T(c,'중심',CX,CY-90,'#fff',30,'center',900);ln(c,CX,CY-78,CX,CY-30,'#fff',3);
  if(s>=1){disc(c,sx,CY,13,'#ffd60a');c.beginPath();c.arc(sx,CY,24,0,TAU);c.strokeStyle='#ffd60a';c.lineWidth=3;c.stroke();
    T(c,'태양계',sx,CY-46,'#ffd60a',32,'center',900);
    ln(c,CX,CY+92,sx,CY+92,'#fff',4);ln(c,CX,CY+78,CX,CY+106,'#fff',4);ln(c,sx,CY+78,sx,CY+106,'#fff',4);T(c,'약 8,500 pc',(CX+sx)/2,CY+140,'#fff',32,'center',900);
    bx(c,700,40,390,64,12,'rgba(5,10,18,.95)','#ffd60a',3);T(c,ok(3)?'나선팔에 있어요':'( ③ )에 있어요',895,84,'#ffd60a',32,'center',900,370)}
  if(s>=2){var p=(t*.6)%1;
    arrow(c,sx-30,CY,sx-30-190,CY,'#ffb066',9);arrow(c,sx+30,CY,sx+30+110,CY,'#9fd3ff',7);arrow(c,sx,CY-80,sx,CY-190,'#c9c9d2',6);
    bx(c,40,500,330,112,14,'rgba(5,10,18,.95)','#ffb066',3);T(c,'중심 쪽',205,546,'#ffb066',30,'center',900);T(c,'별이 아주 많이 겹쳐요',205,590,'#fff',26,'center',800,310);
    bx(c,395,500,330,112,14,'rgba(5,10,18,.95)','#9fd3ff',3);T(c,'반대쪽',560,546,'#9fd3ff',30,'center',900);T(c,'별이 덜 겹쳐요',560,590,'#fff',26,'center',800,310);
    bx(c,750,500,330,112,14,'rgba(5,10,18,.95)','#c9c9d2',3);T(c,'위·아래 쪽',915,546,'#c9c9d2',30,'center',900);T(c,'별이 적어요',915,590,'#fff',26,'center',800,310)}
  if(s>=3){bx(c,150,650,820,80,16,'rgba(5,10,18,.95)','#7cf29a',3);T(c,ok(4)?'은하수 = 지구에서 본 우리은하의 일부':'은하수 = 지구에서 본 우리은하의 ( ④ )',560,703,'#7cf29a',36,'center',900,790)}
});

/* 표지: 언덕 위 밤하늘의 뿌연 띠 (은하의 모양은 그리지 않음) */
COVER=function(c,W,H,t){
  if(!COVER.bg){var cv=document.createElement('canvas');cv.width=W;cv.height=H;var g=cv.getContext('2d');sky(g,W,H,83);haze(g,520,860,2040,-80,520,5,1.25);COVER.bg=cv}
  c.drawImage(COVER.bg,0,0);
  var q=P.rnd(9),i;for(i=0;i<34;i++){var x=q()*W,y=q()*650;disc(c,x,y,1.4+1.8*Math.abs(Math.sin(t*(.6+q())+i)),'rgba(255,255,255,.8)')}
  ridge(c,W,H,760,110,'#111d36',31);ridge(c,W,H,840,70,'#0a1226',37);
  c.fillStyle=lg(c,0,870,0,H,[[0,'#060c18'],[1,'#02050b']]);c.fillRect(0,880,W,H-880);
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(2,4,10,.7)'],[.4,'rgba(2,4,10,.3)'],[.62,'rgba(2,4,10,0)']]);c.fillRect(0,0,W,H);
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#152238'],[1,'#070c14']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var k=(Math.sin(t*.7)+1)/2,tl=Math.max(0,Math.min(1,k*1.6-.3))*Math.PI/2;Q.galaxy(c,248,140,9,tl,t*.15);T(c,tl<.5?'위에서':tl>1.1?'옆에서':'기울이면',248,284,'#ffe9a8',32,'center',900)},
  function(c,w,h,t){endBg(c,w,h);Q.top(c,160,150,9);var sx=160,sy=150+8.5*9;disc(c,160,150,6,'#ff9f1c');ln(c,160,150,sx,sy,'#fff',3,[6,6]);disc(c,sx,sy,7+2*Math.sin(t*4),'#ffd60a');T(c,'중심',350,130,'#ff9f1c',30,'center',900);T(c,'태양계',350,240,'#ffd60a',30,'center',900);ln(c,305,120,172,148,'#ff9f1c',2);ln(c,296,232,172,sy,'#ffd60a',2)},
  function(c,w,h,t){endBg(c,w,h);c.drawImage(Q.band(Q.SUN,0,0,542,104),((t*20)%542)-542,70,542,104);c.drawImage(Q.band(Q.SUN,0,0,542,104),(t*20)%542,70,542,104);T(c,'지구에서 본 우리은하',248,240,'#7cf29a',30,'center',900,460)}
];
}catch(e){console.error(e)}
runScenes();
