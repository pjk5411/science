/* 화학 반응 10차시 「화학 반응과 열에너지」 · 장면 그림과 실험 연결
   실험: react10-core.js 의 RX10.createLab (물질 4가지 · 숟가락으로 넣기 · 흔들기 · 손 대기)
   과학 약속: 열 화살표(주황, 글자 「열」)는 늘 온도가 높은 쪽 → 낮은 쪽. 「냉기」는 이동하지 않는다. 열량은 쓰지 않는다. */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return;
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
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
}
bindLab('sc-lab','#labCv','#labLog','#labRe',function(){return RX10.createLab()});
}catch(e){console.error(e)}

try{
var HEAT='#ff9f43';
/* AI 일러스트 PNG (assets/img) — 손난로를 쥔 손 · 냉각 팩 · 발목+운동화 · 누르는 손 */
var HHP_IMG=new Image();HHP_IMG.src='../../assets/img/hand-hold-pouch.png';
var COLD_IMG=new Image();COLD_IMG.src='../../assets/img/cold-pack.png';
var ANK_IMG=new Image();ANK_IMG.src='../../assets/img/ankle-shoe.png';
var HPRESS_IMG=new Image();HPRESS_IMG.src='../../assets/img/hand-press.png';
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
function hand(c,x,y,k,col){c.save();c.translate(x,y);c.scale(k,k);c.fillStyle=col||'#e8b796';c.beginPath();c.roundRect(-40,-34,80,80,24);c.fill();for(var i=0;i<4;i++){c.beginPath();c.roundRect(-38+i*20,-72,16,46,8);c.fill()}c.beginPath();c.roundRect(32,-20,36,16,8);c.fill();c.restore()}
/* 손난로 봉지 (부직포) */
function warmer(c,x,y,k,a){c.save();c.translate(x,y);c.rotate(a||0);c.scale(k,k);rr(c,-60,-80,120,160,18,'#f1ece2');c.strokeStyle='#c9bfae';c.lineWidth=3;c.setLineDash([6,6]);c.strokeRect(-50,-70,100,140);c.setLineDash([]);label(c,'손난로',0,8,'#6b5e4a',24,'center',900);c.restore()}
/* 냉각 팩 (투명 주머니) */
function coldpack(c,x,y,k,squeezed){c.save();c.translate(x,y);c.scale(k,k);rr(c,-90,-60,180,120,24,'rgba(210,228,245,.85)');if(!squeezed){rr(c,-40,-30,80,60,14,'rgba(150,190,230,.9)')}label(c,'냉각 팩',0,8,'#2a4058',24,'center',900);c.restore()}
/* 숫자 없는 막대 온도계: 높이 u(0~1) */
function thermo(c,x,y,h,u,lab){rr(c,x-10,y-h,20,h,10,'#e9edf2');dot(c,x,y+6,16,'#d0533e');rr(c,x-5,y-h*u,10,h*u,5,'#d0533e');if(lab)label(c,lab,x,y+46,'#c8d2dc',20,'center',700)}

/* 도입 · 손난로를 흔들어 쥐는 손, 냉각 팩을 눌러 터뜨림 (온도 숫자·열 화살표 없음) */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1180,H=760,c=hiDPI(cv,W,H),rf=0,t0=0;
  function draw(t){
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0f1c2c');g.addColorStop(1,'#16263a');c.fillStyle=g;c.fillRect(0,0,W,H);
    sparkles(c,W,H,t,30,'#e8f0ff',.3);
    rr(c,30,40,540,680,22,'rgba(255,255,255,.05)');rr(c,610,40,540,680,22,'rgba(255,255,255,.05)');
    label(c,'① 뜯어서 흔들기',300,94,'#ffd60a',30);label(c,'② 꾹 눌러 터뜨리기',880,94,'#ffd60a',30);
    var p=t%6,sh=p<3?Math.sin(t*12)*22:0;
    /* ① 뜯어서 흔들기: 손난로 봉지를 쥐고 흔드는 손 (AI PNG) */
    if(HHP_IMG.complete&&HHP_IMG.naturalWidth){var hh=330,ww=hh*HHP_IMG.naturalWidth/HHP_IMG.naturalHeight;c.save();c.translate(300+sh,432);c.rotate(sh*.005);c.drawImage(HHP_IMG,-ww/2,-hh/2,ww,hh);c.restore()}
    else{warmer(c,300+sh,360,1.25,sh*.01);hand(c,300+sh,520,1.2);}
    if(p>3)label(c,'손이 따뜻해요',300,660,'#f5f5f7',30,'center',800);
    /* ② 꾹 눌러 터뜨리기: 냉각 팩을 누르는 손 (손이 팩 위, 누르면 팩이 눌림) */
    var q=(t+1.5)%6,sq=q>1.2&&q<1.8;
    if(COLD_IMG.complete&&COLD_IMG.naturalWidth&&HPRESS_IMG.complete&&HPRESS_IMG.naturalWidth){
      var cw=330,ch=cw*COLD_IMG.naturalHeight/COLD_IMG.naturalWidth;c.save();c.translate(880,452+(sq?12:0));c.scale(1,sq?.9:1);c.drawImage(COLD_IMG,-cw/2,-ch/2,cw,ch);c.restore();
      var ph=205,pw=ph*HPRESS_IMG.naturalWidth/HPRESS_IMG.naturalHeight;c.drawImage(HPRESS_IMG,880-pw/2,170+(sq?32:0),pw,ph);
    }
    else{hand(c,880,250+(sq?30:0),1,'#e8b796');coldpack(c,880,400,1.3,q>1.5);}
    if(q>3){label(c,'발목에 대면 차가워요',880,660,'#f5f5f7',30,'center',800)}
    label(c,'봉지 속 물질의 이름은 그리지 않았어요',W-24,740,'#c8c0b0',20,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 떠올리기 · 얼음이 녹을 때 열 흡수, 수증기가 물이 될 때 열 방출 */
(function(){
  var cv=$('#recallCv');if(!cv)return;var W=1640,H=330,c=cv.getContext('2d'),d=rxD(cv);cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);var rf=0,t0=0;
  function draw(t){
    c.clearRect(0,0,W,H);rr(c,0,0,W,H,16,'#0c1824');rr(c,830,0,810,H,16,'#101f2e');
    /* 왼쪽: 얼음이 녹음 */
    var u=(t%6)/6,s=1-.45*u,x=410,y=190;
    rr(c,x-110,y-60,220,150,18,'rgba(127,190,255,.18)');c.strokeStyle='rgba(220,232,244,.7)';c.lineWidth=3;c.strokeRect(x-110,y-60,220,150);
    rr(c,x-46*s,y-10-46*s+40,92*s,92*s,12,'#dff3ff');
    for(var i=0;i<6;i++){var a=i/6*6.283+.3,r1=200,r2=130,ax=Math.cos(a),ay=Math.sin(a)*.55;var k=(t*.8+i/6)%1;c.globalAlpha=.4+.6*Math.sin(k*3.14);
      arrow(c,x+ax*r1,y+ay*r1*.8,x+ax*r2,y+ay*r2*.8,HEAT,5);c.globalAlpha=1}
    label(c,'얼음이 녹을 때',x,40,'#f5f5f7',28,'center',800);label(c,'주변의 열을 흡수',x,312,HEAT,26,'center',800);
    /* 오른쪽: 수증기가 물이 됨 (차가운 판에 물방울) */
    var X=1235;rr(c,X-200,96,400,26,8,'#9fb3c8');label(c,'차가운 판',X+260,116,'#9fb3c8',20,'left',700);
    for(i=0;i<9;i++){var v=((t*.5+i/9)%1),px=X-150+i*38,py=290-v*160;c.globalAlpha=1-v;dot(c,px,py,7,'#e8f0ff');c.globalAlpha=1}
    for(i=0;i<6;i++)dot(c,X-150+i*60,130+3*Math.sin(t*2+i),7+(t*.6%4),'#7fbfff');
    for(i=0;i<4;i++){var b=-2.4+i*.55;arrow(c,X-120+i*80,140,X-120+i*80+Math.cos(b)*0,60,HEAT,5)}
    label(c,'수증기가 물이 될 때',X,40,'#f5f5f7',28,'center',800);label(c,'열을 방출',X,312,HEAT,26,'center',800);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-recall',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 개념 · 발열(열이 물질 → 주변, 주변 온도계 올라감)과 흡열(주변 → 물질, 내려감) */
(function(){
  var cv=$('#conceptCv');if(!cv)return;var W=1640,H=340,c=cv.getContext('2d'),d=rxD(cv);cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);var rf=0,t0=0;
  var P=[];for(var i=0;i<40;i++)P.push([Math.random(),Math.random(),Math.random()*6.28]);
  function panel(x0,exo,t){
    var cx=x0+330,cy=180,u=sm((t%7)/5),sp=exo?1+u*1.6:1-u*.7;
    rr(c,x0,0,800,H,16,'#0c1824');
    for(var i=0;i<P.length;i++){var p=P[i],a=p[2]+t*2.4*sp,px=x0+40+p[0]*580,py=40+p[1]*270;if(Math.hypot(px-cx,py-cy)<80)continue;dot(c,px+Math.cos(a*1.3)*8*sp,py+Math.sin(a*1.7)*8*sp,6,'#9fb3c8')}
    dot(c,cx,cy,62,'#2f4a66');label(c,'반응하는',cx,cy-6,'#f5f5f7',22,'center',800);label(c,'물질',cx,cy+22,'#f5f5f7',22,'center',800);
    for(var k=0;k<8;k++){var an=k/8*6.283,r1=74,r2=150,k2=(t*.7+k/8)%1;c.globalAlpha=.5+.5*Math.sin(k2*3.14);var ax=Math.cos(an),ay=Math.sin(an)*.8;
      if(exo)arrow(c,cx+ax*r1,cy+ay*r1,cx+ax*r2,cy+ay*r2,HEAT,6);else arrow(c,cx+ax*r2,cy+ay*r2,cx+ax*r1,cy+ay*r1,HEAT,6);c.globalAlpha=1}
    label(c,'열',cx+120,cy-100,HEAT,28,'center',900);
    thermo(c,x0+720,250,170,exo?.4+.5*u:.6-.45*u,'주변 온도');
    /* 빈칸 정답이 미리 보이지 않게: 이름은 빈칸 ①·③, 주변 온도 문장은 ②·④ 을 연 뒤에만 */
    var sn=(typeof step==='number')?step:0;
    if(sn>=(exo?1:3))label(c,exo?'발열 반응':'흡열 반응',x0+40,44,'#ffd60a',32,'left',900);else label(c,exo?'반응 ㉠':'반응 ㉡',x0+40,44,'#c8d2dc',32,'left',900);
    if(sn>=(exo?2:4))label(c,exo?'열을 방출 → 주변이 따뜻해져요':'열을 흡수 → 주변이 차가워져요',x0+40,322,'#f5f5f7',24,'left',800);else label(c,'열 화살표와 주변 온도계를 봐요',x0+40,322,'#c8d2dc',24,'left',800);
  }
  function draw(t){c.clearRect(0,0,W,H);panel(0,true,t);panel(840,false,t)}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-concept',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 표지 모션: 겨울 버스 정류장, 손난로를 쥔 손과 냉각 팩을 댄 발목 (열 화살표·색 단서 없음) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a1424');g.addColorStop(1,'#1a2433');c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 정류장 지붕과 기둥 */
  c.fillStyle='#2b3644';c.fillRect(980,150,820,40);c.fillRect(1000,190,24,560);c.fillRect(1756,190,24,560);
  rr(c,1060,230,300,170,12,'rgba(160,190,220,.14)');label(c,'버스 정류장',1210,330,'rgba(220,232,244,.6)',30,'center',800);
  c.fillStyle='#3a4655';c.fillRect(900,740,1020,14);
  /* 손난로를 쥔 손 (AI PNG) */
  var sw=Math.sin(t*2)*6;
  if(HHP_IMG.complete&&HHP_IMG.naturalWidth){var hh=320,ww=hh*HHP_IMG.naturalWidth/HHP_IMG.naturalHeight;c.save();c.translate(1295,575+sw);c.rotate(-.04+Math.sin(t*2)*.015);c.drawImage(HHP_IMG,-ww/2,-hh/2,ww,hh);c.restore()}
  else{warmer(c,1290,560+sw,1.1,-.08);hand(c,1290,660+sw,1.25,'#d9a787');}
  /* 냉각 팩을 댄 발목 (운동화) — AI PNG */
  if(ANK_IMG.complete&&ANK_IMG.naturalWidth){var ah=360,aw=ah*ANK_IMG.naturalWidth/ANK_IMG.naturalHeight;c.drawImage(ANK_IMG,1530,740-ah,aw,ah);
    if(COLD_IMG.complete&&COLD_IMG.naturalWidth){var cw=176,ch=cw*COLD_IMG.naturalHeight/COLD_IMG.naturalWidth;c.save();c.translate(1650,540);c.rotate(-.36);c.drawImage(COLD_IMG,-cw/2,-ch/2,cw,ch);c.restore()}
  }else{rr(c,1560,430,70,260,30,'#d9a787');rr(c,1520,640,180,90,30,'#e9edf2');rr(c,1520,700,190,30,12,'#c7564a');coldpack(c,1595,520,.9,true);}
  for(var i=0;i<70;i++){var a=(i*97.13)%1,b=(i*61.7)%1,x=(a*W+Math.sin(t*.6+i)*30)%W,y=(b*H+t*40*(0.5+a))%H;c.globalAlpha=.35+.4*a;dot(c,x,y,2+a*3,'#f2f6ff')}c.globalAlpha=1;
  label(c,'?',1498,350,'#ffd60a',90,'center',900);
};

/* 정리 카드 */
END=[
  /* ① 반응하는 물질과 주변 사이로 열이 드나듦 (양방향 화살표를 번갈아) */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var cx=w/2,cy=150,exo=Math.floor(t/3)%2===0;
    dot(c,cx,cy,48,'#2f4a66');label(c,'물질',cx,cy+8,'#f5f5f7',22,'center',800);
    for(var k=0;k<6;k++){var a=k/6*6.283,ax=Math.cos(a),ay=Math.sin(a)*.75;if(exo)arrow(c,cx+ax*58,cy+ay*58,cx+ax*120,cy+ay*120,HEAT,5);else arrow(c,cx+ax*120,cy+ay*120,cx+ax*58,cy+ay*58,HEAT,5)}
    label(c,'열이 드나들어요',w/2,282,'#f5f5f7',22,'center',800)},
  /* ② 발열: 열 → 주변, 온도계 올라감 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var u=sm((t%6)/4),cx=190,cy=150;dot(c,cx,cy,46,'#2f4a66');label(c,'물질',cx,cy+8,'#f5f5f7',22,'center',800);
    for(var k=0;k<6;k++){var a=k/6*6.283,ax=Math.cos(a),ay=Math.sin(a)*.75;arrow(c,cx+ax*56,cy+ay*56,cx+ax*112,cy+ay*112,HEAT,5)}
    thermo(c,400,220,150,.3+.55*u,'주변');label(c,'열 방출',cx,40,HEAT,24,'center',900)},
  /* ③ 흡열: 주변 → 물질, 온도계 내려감 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var u=sm((t%6)/4),cx=190,cy=150;dot(c,cx,cy,46,'#2f4a66');label(c,'물질',cx,cy+8,'#f5f5f7',22,'center',800);
    for(var k=0;k<6;k++){var a=k/6*6.283,ax=Math.cos(a),ay=Math.sin(a)*.75;arrow(c,cx+ax*112,cy+ay*112,cx+ax*56,cy+ay*56,HEAT,5)}
    thermo(c,400,220,150,.7-.5*u,'주변');label(c,'열 흡수',cx,40,HEAT,24,'center',900)}
];
}catch(e){console.error(e)}
runScenes();
