/* 별과 우주 6차시 「성운과 성단」 · 장면 그림과 실험 연결
   실험: sr6-core.js 의 SR6.createCloud · createCluster (글씨·별은 SR1, 은하 모형은 SR5).
   과학 약속: 표지에는 성운의 종류를 가를 단서를 그리지 않는다. 정답 이름은 번호 빈칸이 열린 뒤에 나온다.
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

bindLab('sc-neb','#nbCv','#nbLog','#nbRe',function(){return SR6.createCloud()});
bindLab('sc-clu','#clCv','#clLog','#clRe',function(){return SR6.createCluster()});
}catch(e){console.error(e)}

try{
var TAU=6.283185,P=SR1,Q=SR6,T=P.T,bx=P.box,lg=P.lg,rg=P.rg,ln=P.line,disc=P.disc;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function sky(c,W,H,seed){c.drawImage(P.sky(W,H,seed,false),0,0)}
function ridge(c,W,H,base,amp,col,seed){var q=P.rnd(seed),px=-60,py=base;c.beginPath();c.moveTo(-60,H);c.lineTo(px,py);while(px<W+60){var nx=px+150+q()*170,ny=base-q()*amp;c.quadraticCurveTo((px+nx)/2,Math.min(py,ny)-amp*.35,nx,ny);px=nx;py=ny}c.lineTo(px,H);c.closePath();c.fillStyle=col;c.fill()}

concept('sc-look','#lkCv',function(c,W,H,s,t){
  sky(c,W,H,51);
  Q.cloud(c,270,250,125,'emit',31);P.star(c,285,235,6,'#dbe6ff');
  Q.cloud(c,840,190,95,'refl',33);P.star(c,826,180,8,'#cfe0ff');
  Q.cloud(c,610,470,190,'refl',41,'warm');Q.cloud(c,610,470,105,'dark',43);
  Q.swarm(c,930,500,120,'o',601);Q.swarm(c,210,560,105,'g',602);
  if(s>=1){[[270,250,150],[840,190,120],[610,470,140]].forEach(function(v){c.beginPath();c.arc(v[0],v[1],v[2]+4*Math.sin(t*3),0,TAU);c.setLineDash([10,10]);c.strokeStyle='#ffd60a';c.lineWidth=4;c.stroke();c.setLineDash([])})}
  if(s>=2){bx(c,330,640,460,80,16,'rgba(5,10,18,.94)','#9fd3ff',3);T(c,'별 사이에도 물질이 있어요',560,692,'#cfe0ff',34,'center',900,430)}
  if(s>=3){bx(c,250,40,620,80,16,'rgba(5,10,18,.95)','#7cf29a',3);T(c,'왜 어떤 곳은 밝고, 어떤 곳은 어두울까?',560,92,'#7cf29a',34,'center',900,590)}
});

/* 개념 1: 성운 세 가지 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  sky(c,W,H,57);
  if(s<2){
    Q.cloud(c,330,330,210,'gray',11);Q.cloud(c,760,470,230,'gray',13);Q.cloud(c,720,190,140,'gray',15);
    [[140,140],[980,160],[520,380],[210,600],[900,640]].forEach(function(v){P.star(c,v[0],v[1],6,'#fff2d8')});
    if(s>=1){var q=P.rnd(3),i;for(i=0;i<240;i++){var x=q()*W,y=q()*H;disc(c,x+4*Math.sin(t+i),y+4*Math.cos(t*.8+i),2.2,i%2?'#c9a98e':'#9fc4e8')}
      bx(c,210,626,700,100,16,'rgba(5,10,18,.95)','#ffd60a',3);T(c,'성간 물질: 별 사이의 기체와 티끌',560,668,'#ffd60a',32,'center',900,670);T(c,'(점은 알아보기 쉽게 크게 그림)',560,708,'#cfe0ff',24,'center',700)}
    return}
  var names=['방출','반사','암흑'],col=['#ff8a98','#9fc4ff','#d9c4a8'],ex=['예) 오리온대성운','예) 플레이아데스 둘레','예) 말머리성운'],how=['스스로 빛을 내요',(ok(2)?'별빛을 반사해요':'별빛이 되돌아 나와요'),'뒤의 빛을 가려요'];
  for(var i=0;i<3;i++){
    if(s<i+2)continue;
    var x0=14+i*370,w=352,cx=x0+w/2,cur=s===i+2;
    c.save();c.globalAlpha=cur||s>=5?1:.5;
    bx(c,x0,20,w,720,18,'#050c1a',cur?'#ffd60a':'#41587a',cur?5:2);
    c.save();c.beginPath();c.roundRect(x0+4,24,w-8,712,14);c.clip();
    Q.field(c,x0,100,w,420,i===2?420:110,21+i);
    if(i===0){Q.cloud(c,cx,330,130,'emit',7);P.star(c,cx+70,200,12,'#cfe0ff');Q.arrow(c,cx+60,218,cx+14,292,'#c9a8ff',6);Q.arrow(c,cx-20,395,cx-20,500,'#ff8a98',6);for(var k=0;k<3;k++){var u=(t*.35+k/3)%1;disc(c,cx-20,395+95*u,6,'#ffc0c8')}}
    if(i===1){Q.cloud(c,cx,330,130,'refl',7);P.star(c,cx+70,200,12,'#cfe0ff');Q.arrow(c,cx+60,218,cx+14,292,'#dbe8ff',6);Q.arrow(c,cx+4,308,cx-30,500,'#dbe8ff',6);for(var k2=0;k2<3;k2++){var u2=(t*.35+k2/3)%1;disc(c,cx+4-34*u2,308+180*u2,6,'#fff')}}
    if(i===2){Q.cloud(c,cx,320,150,'refl',41,'warm');Q.cloud(c,cx,330,115,'dark',7);Q.cloud(c,cx-14,336,80,'dark',9)}
    c.restore();
    T(c,ok(i+1)?names[i]+' 성운':'( '+['①','②','③'][i]+' ) 성운',cx,78,col[i],36,'center',900,w-20);
    T(c,how[i],cx,596,'#fff',32,'center',900,w-24);
    T(c,ex[i],cx,656,'#cfe0ff',28,'center',800,w-24);
    c.restore();
  }
});

/* 개념 2: 성단 두 가지 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  sky(c,W,H,63);
  if(s<2){Q.swarm(c,300,380,230,'o',611);Q.swarm(c,810,380,230,'g',612);
    if(s>=1){bx(c,280,646,560,84,16,'rgba(5,10,18,.95)','#ffd60a',3);T(c,'성단: 별이 모여 무리를 이룬 것',560,700,'#ffd60a',34,'center',900,530)}return}
  [0,1].forEach(function(i){
    if(s<i+2)return;
    var x0=14+i*554,w=538,cx=x0+w/2,cur=s===i+2;
    c.save();c.globalAlpha=cur||s>=4?1:.55;
    bx(c,x0,20,w,720,18,'#050c1a',cur?'#ffd60a':'#41587a',cur?5:2);
    c.save();c.beginPath();c.roundRect(x0+4,24,w-8,712,14);c.clip();Q.swarm(c,cx,340,220,i?'g':'o',i?612:611);c.restore();
    T(c,ok(4+i)?(i?'구상':'산개')+' 성단':'( '+(i?'⑤':'④')+' ) 성단',cx,86,i?'#ffd27a':'#9fc4ff',44,'center',900,w-30);
    T(c,i?'수만~수십만 개':'수십 개~수만 개',cx,628,'#fff',40,'center',900,w-30);
    T(c,i?'공 모양으로 빽빽하게':'일정한 모양 없이 엉성하게',cx,694,'#cfe0ff',32,'center',800,w-30);
    c.restore();
  });
});

/* 개념 3: 우리은하 속 어디에 (옆에서 본 모형) */
var GC=(function(){var q=P.rnd(44),a=[],i;for(i=0;i<60;i++){var th=q()*TAU,r=Math.pow(q(),.9)*(i%2?17:7)+1.5;a.push([Math.cos(th)*r,Math.sin(th)*r*.78])}return a})();
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  sky(c,W,H,69);
  var CX=560,CY=330,U=26,G=window.SR5;
  T(c,'옆에서 본 우리은하 모형',24,44,'#cfe0ff',30,'left',900);
  G.galaxy(c,CX,CY,U,Math.PI/2,0);
  if(s>=1){[-11.5,-8,-5,5.5,8.5,12].forEach(function(x,i){var px=CX+x*U,py=CY+((i%3)-1)*5;Q.cloud(c,px-20,py,22,i%2?'emit':'dark',50+i);var k;for(k=0;k<5;k++)disc(c,px+10+((k*13)%19)-6,py-8+((k*7)%15),3.4,'#bcd4ff')});
    bx(c,24,452,520,108,14,'rgba(5,10,18,.95)','#9fc4ff',s===1?5:2);T(c,'원반의 나선팔',284,496,'#9fc4ff',32,'center',900);T(c,'성운 · 산개 성단',284,540,'#fff',32,'center',900,500)}
  if(s>=2){GC.forEach(function(p,i){var px=CX+p[0]*U*.95,py=CY+p[1]*U*.75;if(px<20||px>1100||py<66||py>438)return;disc(c,px,py,7,'#ffd27a');disc(c,px,py,3,'#fff3d8');if(s===2){c.beginPath();c.arc(px,py,11+2*Math.sin(t*3+i),0,TAU);c.strokeStyle='rgba(255,214,10,.7)';c.lineWidth=2;c.stroke()}});
    bx(c,576,452,520,108,14,'rgba(5,10,18,.95)','#ffd27a',s===2?5:2);T(c,'중심부와 은하를 둘러싼 공간',836,496,'#ffd27a',30,'center',900,500);T(c,'구상 성단',836,540,'#fff',32,'center',900)}
  if(s>=3){bx(c,24,572,520,176,14,'rgba(5,10,18,.95)','#9fc4ff',s===3?5:2);T(c,'산개 성단',284,614,'#9fc4ff',30,'center',900);T(c,'대체로 젊고',284,670,'#fff',28,'center',800);T(c,'푸른 별이 눈에 띄어요',284,722,'#fff',28,'center',800,500);
    bx(c,576,572,520,176,14,'rgba(5,10,18,.95)','#ffd27a',s===3?5:2);T(c,'구상 성단',836,614,'#ffd27a',30,'center',900);T(c,'대체로 아주 오래됐고',836,670,'#fff',28,'center',800);T(c,'노랗고 붉은 별이 많아요',836,722,'#fff',28,'center',800,500)}
  if(s>=4){bx(c,500,30,596,58,12,'rgba(5,10,18,.95)','#7cf29a',3);T(c,'모두 우리은하의 구성원',798,70,'#7cf29a',30,'center',900,570)}
});

/* 표지: 망원경과 밤하늘의 흐릿한 얼룩 (종류를 가를 색·어두운 구름은 그리지 않음) */
COVER=function(c,W,H,t){
  if(!COVER.bg){var cv=document.createElement('canvas');cv.width=W;cv.height=H;var g=cv.getContext('2d');sky(g,W,H,87);COVER.bg=cv}
  c.drawImage(COVER.bg,0,0);
  [[1280,250,150,3],[1660,470,110,5],[1040,520,80,9],[1560,170,70,12]].forEach(function(v,i){Q.cloud(c,v[0]+6*Math.sin(t*.2+i),v[1],v[2],'gray',v[3]);Q.cloud(c,v[0],v[1],v[2]*.6,'gray',v[3]+1)});
  var q=P.rnd(19),i;for(i=0;i<46;i++){var x=880+q()*1000,y=60+q()*560;disc(c,x,y,1.6+2*Math.abs(Math.sin(t*(.5+q())+i)),'rgba(255,255,255,.85)')}
  ridge(c,W,H,780,90,'#111d36',31);ridge(c,W,H,860,60,'#070f20',37);
  c.fillStyle='#050a16';c.fillRect(0,900,W,H-900);
  /* 망원경 */
  c.save();c.translate(1500,700);
  c.strokeStyle='#8894ab';c.lineCap='round';c.lineWidth=10;[[-70,150],[10,165],[70,145]].forEach(function(p){c.beginPath();c.moveTo(0,10);c.lineTo(p[0],p[1]);c.stroke()});
  c.rotate(-.62+.03*Math.sin(t*.4));
  c.fillStyle=lg(c,0,-34,0,34,[[0,'#dfe7f5'],[.5,'#8fa0bd'],[1,'#3a4760']]);c.beginPath();c.roundRect(-110,-30,230,60,10);c.fill();
  c.fillStyle='#2b3750';c.beginPath();c.roundRect(112,-37,30,74,8);c.fill();c.beginPath();c.roundRect(-140,-14,34,28,6);c.fill();
  c.restore();
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(2,4,10,.7)'],[.4,'rgba(2,4,10,.3)'],[.6,'rgba(2,4,10,0)']]);c.fillRect(0,0,W,H);
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#152238'],[1,'#070c14']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);Q.field(c,0,0,w,210,120,8);var k=1+.04*Math.sin(t*2);Q.cloud(c,85,110,70*k,'emit',7);Q.cloud(c,248,110,70*k,'refl',7);P.star(c,272,80,6,'#cfe0ff');Q.cloud(c,414,110,70,'refl',41,'warm');Q.cloud(c,414,112,52*k,'dark',7);
    T(c,'방출',85,240,'#ff8a98',32,'center',900);T(c,'반사',248,240,'#9fc4ff',32,'center',900);T(c,'암흑',414,240,'#d9c4a8',32,'center',900);T(c,'스스로 · 반사 · 가림',248,284,'#fff',28,'center',800,470)},
  function(c,w,h,t){endBg(c,w,h);Q.swarm(c,125,120,105,'o',611);Q.swarm(c,371,120,105,'g',612);T(c,'산개: 엉성',125,262,'#9fc4ff',30,'center',900,230);T(c,'구상: 빽빽',371,262,'#ffd27a',30,'center',900,230)},
  function(c,w,h,t){endBg(c,w,h);window.SR5.galaxy(c,248,130,12,Math.PI/2,0);[[-9,0],[-5,0],[6,0],[10,0]].forEach(function(p){disc(c,248+p[0]*12,130+p[1],6,'#bcd4ff')});[[-6,-6],[5,-7],[-3,5],[8,5],[0,-3],[2,3]].forEach(function(p,i){disc(c,248+p[0]*12,130+p[1]*12,6+Math.sin(t*3+i),'#ffd27a')});T(c,'나선팔: 성운·산개',248,246,'#9fc4ff',28,'center',900,470);T(c,'중심부·둘레: 구상',248,284,'#ffd27a',28,'center',900,470)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(1,function(c,w,h,t){[[560,543],[575,486],[600,476],[636,465],[622,502],[594,527]].forEach(function(p,i){var a=Math.max(0,Math.sin(t*3+i*1.9));c.globalAlpha=a;c.strokeStyle="#ffffff";c.lineWidth=2.5;var x=(p[0]-480)/474*w,y=(p[1]-386)/287*h,r=5+9*a;c.beginPath();c.moveTo(x-r,y);c.lineTo(x+r,y);c.moveTo(x,y-r);c.lineTo(x,y+r);c.stroke()});var p=.5+.5*Math.sin(t*2);c.globalAlpha=.28*p;var gx=0.747*w,gy=0.397*h,g=c.createRadialGradient(gx,gy,0,gx,gy,0.169*w);g.addColorStop(0,"#ffe0a0");g.addColorStop(1,"rgba(255,224,160,0)");c.fillStyle=g;c.beginPath();c.arc(gx,gy,0.169*w,0,6.2832);c.fill();c.globalAlpha=1});
