/* 별과 우주 4차시 「별의 색과 표면 온도」 · 장면 그림과 실험 연결
   실험: sr4-core.js 의 SR4.createSky · createIron · createTemp (그림 도구는 SR1).
   과학 약속: 표지에는 색과 온도의 관계를 그리지 않는다. 색에는 이름을 함께 쓴다. 정답 이름표는 번호 빈칸이 열린 뒤에 나온다.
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
bindLab('sc-sky','#skCv','#skLog','#skRe',function(){return SR4.createSky()});
bindLab('sc-iron','#irCv','#irLog','#irRe',function(){return SR4.createIron()});
bindLab('sc-temp','#tpCv','#tpLog','#tpRe',function(){return SR4.createTemp()});
}catch(e){console.error(e)}

try{
var TAU=6.283185,P=SR1,Q=SR4,T=P.T,bx=P.box,lg=P.lg,rg=P.rg,ln=P.line,disc=P.disc;
/* AI 천체 PNG: 태양 (assets/img/sun.png) 재사용 */
var SUN4_IMG=new Image();SUN4_IMG.src='../../assets/img/sun.png';
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function ridge(c,W,H,base,amp,col,seed){var q=P.rnd(seed),px=-60,py=base;c.beginPath();c.moveTo(-60,H);c.lineTo(px,py);while(px<W+60){var nx=px+150+q()*170,ny=base-q()*amp;c.quadraticCurveTo((px+nx)/2,Math.min(py,ny)-amp*.35,nx,ny);px=nx;py=ny}c.lineTo(px,H);c.closePath();c.fillStyle=col;c.fill()}

var COL=Q.COL,CS=Q.cstar,RA=Q.rgba;

/* 도입: 도가니에서 쏟아지는 쇳물 → 식어 가는 쇳덩이 (직접 그림) */
concept('sc-look','#lkCv',function(c,W,H,s,t){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#10131c'],[.7,'#1b1714'],[1,'#0b0908']]);c.fillRect(0,0,W,H);
  c.fillStyle=rg(c,300,330,30,420,[[0,'rgba(255,200,90,.35)'],[1,'rgba(255,200,90,0)']]);c.fillRect(0,0,W,H);
  /* 도가니를 매단 사슬과 도가니 */
  ln(c,150,0,170,120,'#59606c',9);ln(c,330,0,300,96,'#59606c',9);
  c.save();c.translate(230,190);c.rotate(.42);
  c.beginPath();c.moveTo(-120,-80);c.lineTo(120,-80);c.lineTo(86,100);c.quadraticCurveTo(0,130,-86,100);c.closePath();c.fillStyle=lg(c,-120,0,120,0,[[0,'#2a2f39'],[.45,'#6d7582'],[1,'#20242c']]);c.fill();c.strokeStyle='#8c95a3';c.lineWidth=4;c.stroke();
  c.beginPath();c.ellipse(0,-80,118,22,0,0,TAU);c.fillStyle='#fff1a8';c.fill();
  c.restore();
  /* 쏟아지는 쇳물 */
  var wob=Math.sin(t*5)*3;
  c.lineCap='round';c.beginPath();c.moveTo(352,166);c.bezierCurveTo(430+wob,200,452,330,452+wob,500);c.strokeStyle='rgba(255,190,70,.45)';c.lineWidth=34;c.stroke();c.strokeStyle='#fff3b0';c.lineWidth=17;c.stroke();
  /* 거푸집 */
  bx(c,360,500,200,86,12,'#3a2f29','#77655a',3);bx(c,378,508,164,30,8,'#fff1a8');
  var i,r=P.rnd(5);for(i=0;i<22;i++){var k=(t*.9+r())%1,a=-2.6+r()*2.1;disc(c,452+Math.cos(a)*k*130,500+Math.sin(a)*k*130+k*k*150,3.2*(1-k)+1,'#ffd86b')}
  T(c,'막 나온 쇳물',460,640,'#fff3b0',34,'center',900);
  if(s>=2){
    [[690,'#ff9a2a','조금 뒤'],[930,'#c93114','한참 뒤']].forEach(function(v){
      c.fillStyle=rg(c,v[0],520,20,150,[[0,RA(v[1],.55)],[1,RA(v[1],0)]]);c.fillRect(v[0]-150,380,300,290);
      bx(c,v[0]-86,492,172,66,12,v[1]);bx(c,v[0]-100,558,200,30,8,'#3a2f29','#77655a',2);
      T(c,v[2],v[0],640,'#fff',34,'center',900)});
    T(c,'주황색',690,690,'#ffb066',32,'center',900);T(c,'붉은색',930,690,'#ff7a5c',32,'center',900);
  }
  if(s>=1)T(c,'흰색에 가까운 노란색',460,690,'#ffe9a8',32,'center',900,340);
  if(s>=3){bx(c,590,120,480,190,18,'rgba(5,10,18,.95)','#7cf29a',3);T(c,'무엇이 달라져서',830,192,'#7cf29a',42,'center',900,440);T(c,'색이 달라졌을까?',830,258,'#7cf29a',42,'center',900,440)}
});

/* 개념 1: 뜨거운 물체의 색 → 별의 색 → 별의 겉 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  c.drawImage(P.sky(W,H,27,false),0,0);
  if(s<3){
    T(c,'뜨거운 쇠막대',300,90,'#cfe0ff',36,'center',900);
    bx(c,80,130,440,56,14,lg(c,80,0,520,0,[[0,'#fff3b0'],[.4,'#ff9a1e'],[.75,'#d8321a'],[1,'#53201a']]));
    T(c,'온도가 다르면 색이 달라요',300,240,'#ffe9a8',30,'center',900,460);
    T(c,'별',820,90,'#cfe0ff',36,'center',900);
    [[690,0],[820,2],[950,5]].forEach(function(v,i){CS(c,v[0],160,22,COL[v[1]].c,t+i);T(c,COL[v[1]].n,v[0],250,'#fff',28,'center',900,126)});
    if(s>=2){bx(c,160,380,800,190,18,'rgba(5,10,18,.95)','#9fd3ff',3);T(c,'별마다 색이 다른 까닭',560,450,'#cfe0ff',36,'center',900);T(c,ok(1)?'별마다 표면 온도가 달라요':'별마다 ( ① )가 달라요',560,528,'#ffd60a',48,'center',900,760)}
  }else{
    var x=360,y=390,k=COL[2].c;
    if(SUN4_IMG.complete&&SUN4_IMG.naturalWidth){
      /* 태양 (AI PNG) — 잘라 본 모형: 중심에서 부챗살로 속을 드러 낸다 */
      c.save();c.shadowColor='rgba(255,205,80,.65)';c.shadowBlur=80;c.drawImage(SUN4_IMG,x-280,y-258,560,516);c.restore();
      c.save();c.beginPath();c.moveTo(x,y);c.arc(x,y,145,-.75,.35);c.closePath();c.clip();
      var ig=c.createRadialGradient(x,y,10,x,y,145);ig.addColorStop(0,'rgba(255,255,255,.72)');ig.addColorStop(.55,'rgba(255,150,40,.42)');ig.addColorStop(1,'rgba(255,110,20,.22)');c.fillStyle=ig;c.beginPath();c.arc(x,y,145,0,6.283);c.fill();
      c.restore();
      c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(-.75)*145,y+Math.sin(-.75)*145);c.moveTo(x,y);c.lineTo(x+Math.cos(.35)*145,y+Math.sin(.35)*145);c.stroke();
    }else{
      c.fillStyle=rg(c,x,y,220,330,[[0,RA(k,.6)],[1,RA(k,0)]]);c.fillRect(x-330,y-330,660,660);
      disc(c,x,y,240,rg(c,x,y,0,240,[[0,'#ffffff'],[.45,'#fff2a0'],[1,k]]));
      c.save();c.beginPath();c.moveTo(x,y);c.arc(x,y,240,-.75,.35);c.closePath();c.clip();disc(c,x,y,240,rg(c,x,y,0,240,[[0,'#ffffff'],[.5,'#ffe066'],[1,'#ff9f1c']]));c.restore();
    }
    ln(c,x+108,y-96,760,230,'#fff',3,[8,7]);T(c,'겉(표면)',860,225,'#ffd60a',40,'center',900);T(c,'눈에 오는 빛이 나오는 곳',860,278,'#fff',28,'center',800,400);
    ln(c,x+50,y-10,760,500,'#fff',3,[8,7]);T(c,'속(중심)',860,495,'#fff',40,'center',900);T(c,'겉보다 훨씬 뜨거워요',860,548,'#fff',28,'center',800,400);
    T(c,'별을 잘라 본 모형 (색은 알아보기 위한 것)',560,720,'rgba(255,255,255,.65)',26,'center',700,900);
  }
});

/* 개념 2: 낮음 → 높음 색 띠. 양 끝은 빈칸이 열린 뒤에 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  c.drawImage(P.sky(W,H,35,false),0,0);
  var list=[[0,'베텔게우스','3,300'],[1,'알데바란','3,600'],[2,'태양','5,500'],[3,'프로키온','6,300'],[4,'시리우스','9,700'],[5,'리겔','12,000'],[6,'민타카','30,000']];
  arrow(c,80,130,1040,130,'#ffffff',8);T(c,'낮음',80,100,'#fff',34,'left',900);T(c,'표면 온도',560,100,'#cfe0ff',34,'center',900);T(c,'높음',1040,100,'#fff',34,'right',900);
  list.forEach(function(v,i){
    var x=88+i*157,on=(i===2&&s>=1)||(i<2&&s>=2&&ok(2))||(i>2&&s>=3&&ok(3));
    bx(c,x-72,180,144,440,16,'rgba(8,16,32,.9)',on?COL[v[0]].c:'#4d6488',on?4:2);
    if(on){CS(c,x,270,22,COL[v[0]].c,t+i);T(c,COL[v[0]].n,x,385,'#fff',32,'center',900,132);T(c,v[1],x,450,'#cfe0ff',28,'center',800,132);T(c,'약',x,520,'#ffd60a',24,'center',800);T(c,v[2]+' ℃',x,560,'#ffd60a',29,'center',900,132)}
    else{T(c,'?',x,420,'rgba(255,255,255,.28)',90,'center',900)}
  });
  if(s>=3&&ok(3)){bx(c,150,650,820,76,16,'rgba(5,10,18,.95)','#7cf29a',3);T(c,'적색 → 황색 → 백색 → 청색 쪽일수록 높아요',560,700,'#7cf29a',34,'center',900,790)}
  else T(c,'별의 온도는 대략적인 값이에요',560,690,'rgba(255,255,255,.6)',28,'center',700);
});

/* 개념 3: 망원경으로 받은 별빛 → 알 수 있는 것과 알 수 없는 것 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  c.drawImage(P.sky(W,H,39,false),0,0);
  CS(c,920,170,34,COL[5].c,t);T(c,'아주 먼 별',920,262,'#fff',32,'center',900);
  var i,k;for(i=0;i<5;i++){k=((t*.28)+i/5)%1;disc(c,880+(250-880)*k,188+(468-188)*k,7,COL[5].c)}
  c.save();c.translate(200,492);c.rotate(-.42);bx(c,-90,-36,190,72,12,lg(c,0,-36,0,36,[[0,'#aab6cc'],[1,'#2b3448']]));bx(c,92,-46,34,92,8,'#59677f');c.restore();
  ln(c,200,520,140,650,'#59677f',10);ln(c,200,520,270,650,'#59677f',10);ln(c,200,520,205,660,'#59677f',10);
  T(c,'지구의 망원경',205,708,'#cfe0ff',30,'center',900);
  if(s>=1){bx(c,400,370,670,96,16,'rgba(5,10,18,.96)','#ffd60a',3);T(c,ok(4)?'색(청백색) → 표면 온도가 높다':'( ④ )을 보면 → 표면 온도',735,430,'#ffd60a',36,'center',900,640)}
  if(s>=2){bx(c,400,490,670,96,16,'rgba(5,10,18,.96)','#9fd3ff',3);T(c,'색만으로는 거리·보이는 밝기 ✗',735,550,'#9fd3ff',36,'center',900,640)}
  if(s>=3){bx(c,400,610,670,120,16,'rgba(5,10,18,.96)','#7cf29a',3);disc(c,460,670,30,rg(c,450,660,4,32,[[0,'#e8956a'],[1,'#8c3b22']]));T(c,'붉은 화성은 햇빛을 반사한 색',780,682,'#7cf29a',32,'center',900,530)}
});

/* 표지: 겨울 언덕에서 올려다보는 색색의 별 (온도 표시 없음) */
COVER=function(c,W,H,t){
  c.drawImage(P.sky(W,H,44,true),0,0);
  [[1130,230,0,19],[1330,560,5,20],[1540,180,1,15],[1760,430,4,22],[1010,470,3,13],[1840,620,6,13],[1400,360,6,9],[1455,385,6,9],[1505,412,5,9],[1850,150,2,11],[880,120,4,9]].forEach(function(v,i){CS(c,v[0],v[1],v[3]*(1+.07*Math.sin(t*(1.3+i*.17)+i)),COL[v[2]].c,t+i)});
  ridge(c,W,H,730,120,'#111d36',11);ridge(c,W,H,810,70,'#0a1226',13);
  /* 삼각대와 망원경 */
  var ox=1610,oy=610;
  ln(c,ox,oy,ox-70,748,'#556179',12);ln(c,ox,oy,ox+68,748,'#556179',12);ln(c,ox,oy,ox+6,754,'#3c465c',12);
  c.save();c.translate(ox,oy);c.rotate(-.62);bx(c,-120,-32,230,64,12,lg(c,0,-32,0,32,[[0,'#b5c0d6'],[.5,'#66738d'],[1,'#232c40']]));bx(c,104,-42,40,84,10,'#4a566e');bx(c,-148,-14,32,28,6,'#2c354a');c.restore();
  disc(c,ox,oy,14,'#aab6cc');
  c.fillStyle=lg(c,0,850,0,H,[[0,'#060c18'],[1,'#02050b']]);c.fillRect(0,862,W,H-862);
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(2,4,10,.66)'],[.42,'rgba(2,4,10,.3)'],[.62,'rgba(2,4,10,0)']]);c.fillRect(0,0,W,H);
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#1d2f45'],[1,'#0b121c']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);[[90,0],[248,2],[406,5]].forEach(function(v,i){CS(c,v[0],110,24,COL[v[1]].c,t+i);T(c,COL[v[1]].n,v[0],220,'#fff',32,'center',900,150)});T(c,'별마다 다른 색',248,280,'#ffe9a8',30,'center',900)},
  function(c,w,h,t){endBg(c,w,h);var k=Math.floor(t*.9)%7;for(var i=0;i<7;i++){var x=44+i*68;CS(c,x,100,i===k?17:11,COL[i].c,t)}arrow(c,40,170,456,170,'#ffffff',6);T(c,'낮음',60,220,'#fff',30,'center',900);T(c,'높음',436,220,'#fff',30,'center',900);T(c,COL[k].n,248,278,'#ffd60a',36,'center',900)},
  function(c,w,h,t){endBg(c,w,h);CS(c,400,70,22,COL[5].c,t);var i,k;for(i=0;i<4;i++){k=((t*.35)+i/4)%1;disc(c,370-250*k,85+105*k,5,COL[5].c)}c.save();c.translate(92,205);c.rotate(-.4);bx(c,-52,-20,108,40,8,'#8d9ab2');c.restore();ln(c,92,220,62,278,'#8d9ab2',6);ln(c,92,220,124,278,'#8d9ab2',6);T(c,'색 → 표면 온도',300,256,'#7cf29a',30,'center',900,300)}
];
}catch(e){console.error(e)}
runScenes();
