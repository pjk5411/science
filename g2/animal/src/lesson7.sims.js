/* 동물과 에너지 7차시 「호흡계와 기체 교환」 · 장면 그림과 실험 연결
   실험·그림: an7-core.js 의 AN7.
   과학 약속: 마주 본 사람(그 사람의 오른쪽 폐 세 덩이 = 화면 왼쪽), 알갱이는 양쪽으로 건너고 많은 쪽→적은 쪽이 더 많다, 내쉰 숨에도 산소가 있다.
   표지·도입에는 길과 주머니, 기체 이동 방향을 그리지 않는다. 정답 이름은 번호 빈칸이 열린 뒤에 나온다.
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
bindLab('sc-air','#aiCv','#aiLog','#aiRe',function(){return AN7.createAir()});
bindLab('sc-split','#spCv','#spLog','#spRe',function(){return AN7.createSplit()});
bindLab('sc-gas','#gaCv','#gaLog','#gaRe',function(){return AN7.createGas()});
}catch(e){console.error(e)}

try{
var P=AN1,H4=AN4,M=AN5,D=AN7,T=P.T,bx=P.box,lg=P.lg,el=P.el,tg=H4.name,TAU=6.28318;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function lines(c,x,y,a,col,px,mw){a.forEach(function(s,i){T(c,s,x,y+i*px*1.45,col||'#fff',px,'center',900,mw||360)})}

/* 도입: 숨 쉬는 옆모습 (길·폐는 그리지 않음) */
function breath(c,x,y,t,n){for(var i=0;i<n;i++){var ph=(t*.22+i/n)%1,inw=((t*.22)%1)<.5,u=Math.sin(((t*.22+i*.13)%1)*Math.PI*2)*.5+.5,dx=-30-u*210-(i%4)*18,dy=(i%5-2)*(14+u*26)+u*30;el(c,x+dx,y+dy,7+(i%3)*2,7+(i%3)*2,0,'rgba(200,232,255,'+(.85-u*.55)+')')}}
/* 몸을 겉에서 본 모습: 2차시 몸 그림의 잘라 본 입안을 살갗으로 덮고 다문 입술만 그림 */
var FACE=null;
function face(){
  if(FACE)return FACE;FACE=document.createElement('canvas');FACE.width=1200;FACE.height=1800;var c=FACE.getContext('2d');c.scale(2,2);window.AN2.bare(c);
  var g=c.createRadialGradient(270,110,20,310,150,190);g.addColorStop(0,'#f6cdb0');g.addColorStop(1,'#d59c7e');
  c.fillStyle=g;c.strokeStyle=g;c.lineWidth=7;c.lineJoin='round';c.beginPath();c.moveTo(229,183);c.bezierCurveTo(250,163,296,164,322,190);c.bezierCurveTo(336,214,330,240,318,240);c.bezierCurveTo(300,230,270,222,244,214);c.lineTo(228,196);c.closePath();c.fill();c.stroke();
  c.lineCap='round';c.fillStyle='#c97a72';c.beginPath();c.moveTo(224,186);c.quadraticCurveTo(232,181,242,188);c.quadraticCurveTo(252,190,256,189);c.quadraticCurveTo(244,200,228,196);c.closePath();c.fill();
  c.strokeStyle='#8a4a44';c.lineWidth=2;c.beginPath();c.moveTo(225,190);c.quadraticCurveTo(242,192,257,189);c.stroke();
  return FACE;
}
function person(c,x,y,k,t){c.drawImage(face(),x,y,600*k,900*k);breath(c,x+214*k,y+162*k,t,26)}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  person(c,40,20,1.25,t);
  if(s===1){tg(c,'1분에 12~20번',870,200,44,'#ffd60a','#ffd60a')}
  else if(s===2){[0,1,2,3].forEach(function(i){M.rbc(c,780+i*76,220+Math.sin(t*2+i)*10,30,i,.82)});tg(c,'혈액이 산소를 받아요',890,330,34,'#ff9d8f','#ff9d8f')}
  else if(s===3){tg(c,'만나는 곳은?',890,260,46,'#9fd3ff','#9fd3ff')}
  else if(s>=4){bx(c,760,190,340,220,24,'rgba(6,10,16,.95)','#7cf29a',3);T(c,'어디에서,',930,285,'#fff',48,'center',900);T(c,'어떻게?',930,365,'#ffd60a',48,'center',900)}
});

/* 개념 1: 공기가 지나는 길 */
var CK=1.22,CX=-70,CY=14;
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  c.save();c.translate(CX,CY);c.scale(CK,CK);D.chest(c,{hi:s===1?'all':s===2?'nose':s===3?'trachea':s>=4?'bronchi':null});c.restore();
  function pin(n,bxx,bxy,px,py,on){var X=px*CK+CX,Y=py*CK+CY;c.strokeStyle=on?'#ffd60a':'rgba(255,255,255,.6)';c.lineWidth=3;c.beginPath();c.moveTo(bxx,bxy-10);c.lineTo(X,Y);c.stroke();el(c,X,Y,6,6,0,on?'#ffd60a':'#fff');tg(c,n,bxx,bxy,32,'#fff',on?'#ffd60a':null)}
  if(s>=2)pin('코',84,128,222,153,s===2);
  if(s>=3)pin(ok(2)?'숨관':'?',560,280,326,300,s===3);
  if(s>=4){pin('숨관가지',566,424,384,418,true);pin('폐',560,640,452,520,true);
    bx(c,664,60,420,250,20,'rgba(255,255,255,.07)','#ffd60a',3);lines(c,874,120,['그 사람의 오른쪽 폐','(화면 왼쪽)  3덩이'],'#ffc4d8',36,390);lines(c,874,230,['왼쪽 폐  2덩이'],'#ffc4d8',36,390)}
  var names=['코',ok(2)?'숨관':'?','숨관가지','폐'];
  names.forEach(function(n,i){var y=(s>=4?352:150)+i*86,on=(s-2===i)||(s>=4&&i>=2);if(s<1)return;bx(c,724,y,300,62,14,on?'#27364d':'rgba(255,255,255,.05)',on?'#ffd60a':'rgba(255,255,255,.22)',on?4:2);var show=i===0?s>=2:i===1?s>=3:s>=4;T(c,show?n:'?',874,y+43,show?'#fff':'#8b95a3',34,'center',900,280);if(i<3){c.fillStyle='#8b95a3';c.beginPath();c.moveTo(862,y+66);c.lineTo(886,y+66);c.lineTo(874,y+80);c.fill()}});
  if(s===1){bx(c,664,540,420,130,20,'rgba(6,10,16,.9)','#ffd60a',3);T(c,ok(1)?'호흡계':'이 기관들의 이름은?',874,620,'#ffd60a',ok(1)?52:34,'center',900,390)}
  tg(c,'마주 본 사람',110,718,31,'#cfe0ff');
});

/* 개념 2: 가지 끝의 작은 공기주머니 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  D.cluster(c,430,420,215,{t:t,caps:s>=4});
  if(s>=1)tg(c,ok(3)?'허파꽈리':'?',430,104,44,'#ffd60a','#ffd60a');
  if(s===2){bx(c,740,190,340,330,22,'rgba(255,255,255,.07)','#ff9d8f',3);lines(c,910,260,['지름'],'#ff9d8f',34,310);lines(c,910,316,['약 0.2 mm'],'#fff',46,310);lines(c,910,406,['두 폐에'],'#ff9d8f',34,310);lines(c,910,464,['약 3억 개 넘게'],'#fff',40,310)}
  else if(s===3){el(c,900,330,160,160,0,'#10202f','#9fd3ff',5);c.save();c.beginPath();c.arc(900,330,155,0,TAU);c.clip();c.fillStyle='#3a1a22';c.fillRect(740,330,320,170);c.fillStyle='#2f567a';c.fillRect(740,170,320,148);for(var i=0;i<4;i++){bx(c,744+i*82,314,80,22,10,'#f4a9ab','#8e3d4e',2);el(c,784+i*82,325,17,6,0,'#8e3d6e')}M.rbc(c,850,390,30,0,.8);M.rbc(c,956,410,30,.4,.8);c.restore();tg(c,'공기',900,236,34,'#cfe0ff');tg(c,'혈액',900,458,34,'#ff9d95');T(c,'벽 = 세포 한 층',900,546,'#fff',36,'center',900,330);c.strokeStyle='rgba(159,211,255,.7)';c.lineWidth=3;c.setLineDash([9,7]);c.beginPath();c.moveTo(610,350);c.lineTo(742,330);c.stroke();c.setLineDash([])}
  else if(s>=4){tg(c,'모세혈관',890,330,44,'#ff9d95','#ff9d95');c.strokeStyle='#ff9d95';c.lineWidth=3;c.beginPath();c.moveTo(790,320);c.lineTo(644,352);c.stroke();T(c,'어두운 빨강: 산소 적음',890,450,'#f0a0c0',31,'center',800,370);T(c,'밝은 빨강: 산소 많음',890,500,'#ff8a80',31,'center',800,370)}
});

/* 개념 3: 넓은 벽 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  [[1,150],[7,430],[19,710]].forEach(function(a,i){var x=190+i*370;D.shape(c,x,240,140,a[0],s>=1?(t*.25)%1.2:0);T(c,a[0]===1?'큰 원 1개':'작은 원 '+a[0]+'개',x,432,'#fff',34,'center',900,340);
    if(s>=1){var L=D.lenOf(a[0]);bx(c,x-160,460,L/40*320,26,8,'#ffd60a');T(c,'약 '+Math.round(L)+' cm',x,532,'#ffd60a',36,'center',900,340)}});
  if(s>=2){bx(c,40,570,1040,150,22,'#14263a','#7cf29a',3);
    lines(c,560,632,[s>=4?'벽이 넓을수록 기체가 많이 오가요':s>=3?'허파꽈리를 모두 펼치면 약 70~100 m²':(ok(4)?'닿는 벽의 넓이 = 표면적':'닿는 벽의 넓이 = ?')],'#7cf29a',42,990);
    lines(c,560,692,[s>=4?'폐의 허파꽈리 · 작은창자의 융털':s>=3?'교실 바닥만 하거나 더 넓어요':'잘게 나눌수록 넓어져요'],'#fff',34,990)}
});

/* 개념 4: 폐와 온몸에서의 이동 */
concept('sc-c4','#c4Cv',function(c,W,H,s,t,ok){
  function half(x,title,nb,top,o2down,show){
    bx(c,x,30,520,700,22,'rgba(255,255,255,.05)',show?'#ffd60a':'rgba(255,255,255,.22)',show?4:2);
    T(c,title,x+260,86,'#fff',40,'center',900);
    bx(c,x+20,110,480,220,18,top);T(c,nb,x+260,158,'#fff',32,'center',900,450);
    bx(c,x+20,350,480,20,6,'#f4a9ab');
    bx(c,x+20,390,480,220,18,'#5a1c24');T(c,'모세혈관 속 혈액',x+260,590,'#ffb4a8',32,'center',900,450);
    var gn=x===20?[[12,3],[4,11]]:[[3,11],[12,3]];
    [0,1].forEach(function(side){var y0=side?410:184;for(var i=0;i<gn[side][0];i++)D.gas(c,x+56+(i%6)*44+Math.sin(t*2+i)*5,y0+Math.floor(i/6)*40+Math.cos(t*1.7+i)*5,'o',11);
      for(var j=0;j<gn[side][1];j++)D.gas(c,x+320+(j%4)*48+Math.sin(t*1.8+j+2)*5,y0+Math.floor(j/4)*40+Math.cos(t*2.2+j)*5,'c',11)});
    if(show){[[150,o2down,'o','산소'],[370,!o2down,'c','이산화 탄소']].forEach(function(a){var X=x+a[0],down=a[1],y1=down?285:440,y2=down?440:285;arrow(c,X,y1,X,y2,'#ffd60a',9);var u=(t*.4)%1;D.gas(c,X+30,y1+(y2-y1)*u,a[2],13)});
      T(c,'산소',x+150,660,'#ff9d95',34,'center',900);T(c,o2down?'↓':'↑',x+150,708,'#ff9d95',40,'center',900);T(c,'이산화 탄소',x+370,660,'#d6dde6',34,'center',900);T(c,o2down?'↑':'↓',x+370,708,'#d6dde6',40,'center',900)}
    else T(c,s>=1?'어느 쪽에 더 많을까?':'',x+260,682,'#8b95a3',32,'center',800,470);
  }
  half(20,'폐','허파꽈리 속 공기','#2f567a',true,s>=3);
  half(580,'온몸','조직세포','#6a4a35',false,s>=4);/* 온몸: 산소는 아래(혈액)→위(조직세포), 이산화 탄소는 반대 */
  if(s===2){bx(c,300,330,520,100,22,'#0b121c','#7cf29a',5);T(c,'많은 쪽 → 적은 쪽 = '+(ok(5)?'확산':'?'),560,396,'#7cf29a',42,'center',900,490)}
});

/* 개념 5: 들숨과 날숨 100칸 */
concept('sc-c5','#c5Cv',function(c,W,H,s,t){
  function grid(x,title,o2,co2,show){
    T(c,title,x+220,70,show?'#fff':'#8b95a3',42,'center',900);
    for(var i=0;i<100;i++){var cx=x+(i%10)*44,cy=100+Math.floor(i/10)*44,k=!show?'#27364d':i<o2?'#ff5a4d':i<o2+co2?'#f2f2f7':'#41526a';bx(c,cx,cy,40,40,8,k);
      if(show&&i<o2)T(c,'O',cx+20,cy+31,'#fff',26,'center',900);else if(show&&i<o2+co2)T(c,'C',cx+20,cy+31,'#111',26,'center',900)}
    if(show){T(c,'산소 약 '+o2+'칸',x+220,590,'#ff9d95',38,'center',900);T(c,co2?'이산화 탄소 약 '+co2+'칸':'이산화 탄소 1칸 미만',x+220,644,'#fff',36,'center',900,430)}
  }
  grid(60,'들이쉰 숨',21,0,s>=1);grid(624,'내쉰 숨',16,4,s>=2);
  bx(c,60,676,1000,66,16,'#14263a','#ffd60a',2);
  T(c,s>=4?'회색 칸: 질소 같은 다른 기체':s>=3?'내쉰 숨에도 산소가 남아 있어요!':'O = 산소 · C = 이산화 탄소',560,720,'#ffd60a',34,'center',900,960);
});

/* 표지: 숨 쉬는 사람의 옆모습 (몸속 길·폐·화살표 없음) */
var CV2=null;
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#102438'],[.6,'#173452'],[1,'#0a141f']]);c.fillRect(0,0,W,H);
  c.fillStyle=P.rg(c,1430,330,60,800,[[0,'rgba(150,210,255,.22)'],[1,'rgba(150,210,255,0)']]);c.fillRect(0,0,W,H);
  /* 생각 열기 상자(y 740~)와 겹치지 않게 어깨 아래는 옅게 사라짐 */
  if(!CV2){CV2=document.createElement('canvas');CV2.width=1920;CV2.height=760}
  var o=CV2.getContext('2d');o.clearRect(0,0,1920,760);person(o,930,4,1.55,t);
  o.globalCompositeOperation='destination-out';o.fillStyle=lg(o,0,600,0,728,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);o.fillRect(0,600,1920,160);o.globalCompositeOperation='source-over';
  c.drawImage(CV2,0,0);
  var r=P.rnd(5);for(var i=0;i<70;i++){var x=(r()*W+t*(8+r()*20))%W,y=r()*H+Math.sin(t*.8+i)*14;el(c,x,y,2+r()*3,2+r()*3,0,'rgba(200,232,255,.35)')}
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(6,10,16,.8)'],[.4,'rgba(6,10,16,.45)'],[.55,'rgba(6,10,16,0)']]);c.fillRect(0,0,W,H);
};
function endBg(c,w,h){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1d2f45');g.addColorStop(1,'#0b121c');c.fillStyle=g;c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);c.save();c.translate(248-320*.62,-60);c.scale(.62,.62);D.chest(c,{hi:['nose','trachea','bronchi','lungs'][Math.floor(t/1.1)%4]});c.restore()},
  function(c,w,h,t){endBg(c,w,h);D.cluster(c,262,162,112,{t:t})},
  function(c,w,h,t){endBg(c,w,h);bx(c,20,16,456,116,16,'#2f567a');bx(c,20,140,456,14,5,'#f4a9ab');bx(c,20,162,456,122,16,'#5a1c24');
    var u=(t*.35)%1;for(var i=0;i<3;i++){D.gas(c,70+i*50,60+30*(i%2),'o',12);D.gas(c,340+i*50,240-26*(i%2),'c',12)}
    arrow(c,200,96,200,200,'#ffd60a',8);D.gas(c,232,80+140*u,'o',14);arrow(c,296,200,296,96,'#ffd60a',8);D.gas(c,328,220-140*u,'c',14)}
];
}catch(e){console.error(e)}
runScenes();
