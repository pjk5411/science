/* 운동과 에너지 8차시 「운동 예측 + 단원 정리」 · 장면 그림과 실험 연결
   실험: mv8-core.js 의 MV8.createPend · createFire (그림 도구는 mv1-core.js 의 MV1 과 MV8).
   과학 약속: 마찰·공기 저항이 없을 때만 역학적 에너지 보존. 표지·도입에는 답(높이 선·수치·화살표)을 그리지 않는다.
   그림의 낱말은 빈칸이 열린 뒤에 나온다.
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
bindLab('sc-pend','#pdCv','#pdLog','#pdRe',function(){return MV8.createPend()});
bindLab('sc-fire','#fwCv','#fwLog','#fwRe',function(){return MV8.createFire()});
}catch(e){console.error(e)}

try{
var M=MV1,F=MV8,T=M.T,bx=M.box,lg=M.lg,disc=M.disc,ln=M.ln,TAU=6.283185;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function tagb(c,s,x,y,w,col,px){bx(c,x-w/2,y,w,62,12,'rgba(5,10,18,.95)',col,3);T(c,s,x,y+43,col,px||32,'center',900,w-24)}
function ebar(c,x,y,w,hh,p,k){bx(c,x,y-hh,w,hh,8,'#1b2a42');F.seg(c,x,y-hh*p,w,hh*p,'p');F.seg(c,x,y-hh*(p+k),w,hh*k,'k')}
/* 불꽃: 터진 모습 */
function burst(c,x,y,R,col,a){c.save();c.globalAlpha=a==null?1:a;for(var i=0;i<18;i++){var g=i*TAU/18,r=R*(i%2?1:.72);ln(c,x+Math.cos(g)*r*.35,y+Math.sin(g)*r*.35,x+Math.cos(g)*r,y+Math.sin(g)*r,col,4);disc(c,x+Math.cos(g)*r,y+Math.sin(g)*r,4,'#fff')}c.restore()}
/* 곤봉: 손잡이 + 볼록한 몸통 */
function club(c,x,y,a,s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.fillStyle=lg(c,-20,0,20,0,[[0,'#ff9ac2'],[.5,'#fff0f6'],[1,'#c0447a']]);c.beginPath();c.moveTo(-6,-80);c.quadraticCurveTo(-9,-10,-24,30);c.quadraticCurveTo(-30,70,0,78);c.quadraticCurveTo(30,70,24,30);c.quadraticCurveTo(9,-10,6,-80);c.closePath();c.fill();disc(c,0,-84,11,'#64d2ff');ln(c,-18,30,18,30,'#64d2ff',7);c.restore()}
function fires(c,t,list){list.forEach(function(f){var x=f[0],gy=f[1],top=f[2],col=f[3],u=((t+f[4])%3.6)/3.6;if(u<.55){var p=u/.55,y=gy-(gy-top)*(1-(1-p)*(1-p));ln(c,x,y,x,y+40*(1-p)+8,'rgba(255,220,150,.6)',5);disc(c,x,y,7,'#fff3c4')}else{var q=(u-.55)/.45;burst(c,x,top,30+80*Math.min(1,q*1.8),col,1-Math.max(0,q-.45)/.55)}})}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#070f22'],[1,'#2b4a74']]);c.fillRect(0,0,W,H);c.fillStyle='#24341f';c.fillRect(0,640,W,H-640);
  if(s<1){T(c,'장면을 하나씩 볼까요?',560,320,'#fff',40,'center',900);return}
  fires(c,t,[[130,640,250,'#ffd60a',0],[300,640,150,'#ff9ac2',1.2],[460,640,330,'#64d2ff',2.4]]);tagb(c,'폭죽',300,665,220,'#64d2ff');
  if(s>=2){var u=(t%2.8)/2.8,h=4*u*(1-u);club(c,830,540-360*h,t*4.5,1);tagb(c,'곤봉',830,665,220,'#ffd60a')}
  if(s>=3)tagb(c,'어디까지? 얼마나 빠를까?',720,24,600,'#fff',34);
});
/* 개념 1: 줄에 매단 추 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  c.fillStyle='#14263f';c.fillRect(0,0,W,H);
  var PX=340,PY=90,L=440,a0=.72,a=a0*Math.cos(t*1.8);
  if(s===2)a=-a0+.06*Math.abs(Math.sin(t*2));else if(s===3)a=0;else if(s===4)a=a0-.06*Math.abs(Math.sin(t*2));else if(s===5)a=a0*(1-.35*Math.min(1,t/8))*Math.cos(t*2.6);
  var hA=PY+L*Math.cos(a0),O=PY+L;
  bx(c,PX-70,PY-28,140,20,8,'#8a93a5');ln(c,20,O,650,O,'#7cf29a',3,[10,8]);T(c,'기준면',26,O+38,'#7cf29a',28,'left',800);
  c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=3;c.setLineDash([8,9]);c.beginPath();c.arc(PX,PY,L,Math.PI/2-a0,Math.PI/2+a0);c.stroke();c.setLineDash([]);
  if(s>=4)ln(c,40,hA,630,hA,'#ffd60a',4,[14,9]);
  var x=PX+L*Math.sin(a),y=PY+L*Math.cos(a);ln(c,PX,PY,x,y,'#f2f5fa',4);F.ball(c,x,y,30);
  T(c,'A',PX-L*Math.sin(a0)-10,hA-46,'#fff',38,'center',900);T(c,'O',PX,O+66,'#fff',38,'center',900);if(s>=4)T(c,'B',PX+L*Math.sin(a0)+10,hA-46,'#fff',38,'center',900);
  if(s>=1&&ok(1))tagb(c,'단진자',150,70,230,'#64d2ff');
  var p=(1-Math.cos(a))/(1-Math.cos(a0));
  bx(c,680,40,420,640,16,'rgba(5,10,18,.92)','#8ea6c4',3);
  var pp=Math.max(0,Math.min(1,p)),kk=1-pp,other=0;if(s===5){var amp=1-.35*Math.min(1,t/8),tot=(1-Math.cos(a0*amp))/(1-Math.cos(a0));pp=Math.min(tot,pp);kk=Math.max(0,tot-pp);other=1-tot}
  ebar(c,730,560,130,460,pp,kk);T(c,'두 에너지의 합',795,600,'#fff',28,'center',900,180);
  if(other>0.01){F.seg(c,730,100,130,460*other,'h')}
  F.seg(c,890,240,40,40,'p');T(c,ok(2)?'위치 에너지':'( ② )',942,272,'#ffd60a',29,'left',900,150);
  F.seg(c,890,320,40,40,'k');T(c,ok(3)?'운동 에너지':'( ③ )',942,352,'#30d158',29,'left',900,150);
  if(s>=5){F.seg(c,890,400,40,40,'h');T(c,'다른 에너지',942,432,'#ff8a5c',29,'left',900,150)}
});
/* 개념 2: 식으로 예측 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  c.fillStyle='#14263f';c.fillRect(0,0,W,H);
  var GY=640;c.fillStyle='#3b4a33';c.fillRect(0,GY,560,H-GY);ln(c,0,GY,560,GY,'#c9d79a',4);
  if(s<1){T(c,'기록을 식으로 정리해 볼까요?',560,360,'#fff',40,'center',900);return}
  var u=(t%2.4)/2.4,h=4*u*(1-u);
  function toss(x,H0,lab,col){ln(c,x-60,GY-H0,x+60,GY-H0,'rgba(255,255,255,.5)',3,[9,7]);F.ball(c,x,GY-22-(H0-22)*(u<.5?h:h),22);T(c,lab,x,GY+48,col,30,'center',900,200)}
  if(s>=4){toss(150,120,'속력 v','#9fdcff');toss(400,480,'속력 2v','#ffd60a');T(c,'h',150,GY-136,'#fff',34,'center',900);T(c,ok(4)?'4h':'( ④ )h',400,GY-496,'#ffd60a',36,'center',900)}
  else if(s===3){toss(150,360,'질량 m','#9fdcff');toss(400,360,'질량 2m','#ffd60a')}
  else toss(280,360,'처음 속력 v','#9fdcff');
  bx(c,590,40,500,640,16,'rgba(5,10,18,.94)','#8ea6c4',3);
  function eq(y,a,b,col){T(c,a,840,y,'#cfe0ff',30,'center',800,460);T(c,b,840,y+52,col,40,'center',900,460)}
  eq(100,'처음 (쏘는 곳)','운동 에너지 = ½mv²','#30d158');
  if(s>=2){eq(230,'가장 높은 곳','위치 에너지 = 9.8mh','#ffd60a');T(c,'9.8mh = ½mv²',840,372,'#fff',46,'center',900,460)}
  if(s>=3){T(c,'9.8h = ½v²',840,446,'#fff',42,'center',900);T(c,'질량이 없어졌어요',840,492,'#c7b8ff',30,'center',800)}
  if(s>=4&&ok(4)){T(c,'h는 v²에 비례',840,558,'#ffd60a',36,'center',900)}
  if(s>=5){bx(c,612,586,456,76,12,'#1b2a42');T(c,'높이 h → 속력 v 도 예측',840,636,'#ffb4a8',30,'center',900,430)}
});
/* 단원 정리: 카드마다 한 칸 */
concept('sc-wrap','#wrCv',function(c,W,H,s,t){
  c.fillStyle='#14263f';c.fillRect(0,0,W,H);
  var B=[[20,20,350,350,'① 직선 운동','#64d2ff'],[385,20,350,350,'② 자유 낙하','#ffd60a'],[750,20,350,350,'③ 일과 에너지','#7cf29a'],[20,390,535,350,'④ 두 에너지','#ffb4a8'],[565,390,535,350,'⑤ 전환과 보존','#c7b8ff']];
  B.forEach(function(b,i){var on=s===i+1,seen=s>i+1;c.save();if(!on)c.globalAlpha=seen?.6:.28;
    var x=b[0],y=b[1];bx(c,x,y,b[2],b[3],16,'rgba(5,10,18,.92)',on?b[5]:'#56688a',on?5:2);T(c,b[4],x+b[2]/2,y+46,b[5],32,'center',900,b[2]-20);
    var u=(t%3)/3,k;
    if(i===0){ln(c,x+50,y+300,x+310,y+300,'#fff',3);ln(c,x+50,y+300,x+50,y+80,'#fff',3);ln(c,x+50,y+300,x+50+250*u,y+300-200*u,'#64d2ff',6);disc(c,x+50+250*u,y+300-200*u,10,'#fff');T(c,'거리',x+62,y+96,'#cfe0ff',24,'left',800);T(c,'시간',x+310,y+332,'#cfe0ff',24,'right',800)}
    else if(i===1){for(k=0;k<4;k++)disc(c,x+110,y+84+k*k*24,16,'rgba(255,255,255,'+(.35+.15*k)+')');F.ball(c,x+240,y+84+216*u*u,26);T(c,'9.8 m/s',x+175,y+336,'#fff',30,'center',900)}
    else if(i===2){var px=x+40+150*u;bx(c,px+40,y+190,90,90,8,'#c58c50','#7a4f27',3);F.arr(c,px-20,y+235,px+40,y+235,'#ff7a6b',9);ln(c,x+20,y+282,x+330,y+282,'#cfe0ff',4);T(c,'힘',px+6,y+212,'#ffb4a8',28,'center',900);T(c,'일 = 힘 × 거리',x+175,y+330,'#fff',28,'center',900,320)}
    else if(i===3){ln(c,x+40,y+270,x+250,y+270,'#fff',3);F.ball(c,x+110,y+120,22);ln(c,x+170,y+120,x+170,y+270,'#ffd60a',4,[8,6]);T(c,'h',x+190,y+205,'#ffd60a',32,'left',900);F.ball(c,x+270+180*u,y+248,22);F.arr(c,x+300+180*u,y+248,x+360+180*u>x+515?x+515:x+360+180*u,y+248,'#9fdcff',6);T(c,'9.8mh',x+130,y+320,'#ffd60a',34,'center',900);T(c,'½mv²',x+390,y+320,'#30d158',34,'center',900)}
    else{var h=.5+.5*Math.cos(t*2);ebar(c,x+90,y+290,80,200,h,0);ebar(c,x+230,y+290,80,200,0,1-h);ebar(c,x+370,y+290,80,200,h,1-h);T(c,'위치',x+130,y+328,'#ffd60a',26,'center',900);T(c,'운동',x+270,y+328,'#30d158',26,'center',900);T(c,'합',x+410,y+328,'#fff',26,'center',900)}
    c.restore()});
});

/* 표지: 밤하늘의 불꽃놀이 (수치·높이 선 없음) */
COVER=function(c,W,H,t){
  if(!COVER.bg){var cv=document.createElement('canvas');cv.width=W;cv.height=H;var g=cv.getContext('2d'),i;
    g.fillStyle=lg(g,0,0,0,H,[[0,'#050a18'],[.7,'#152c52'],[1,'#27446b']]);g.fillRect(0,0,W,H);
    for(i=0;i<110;i++)disc(g,((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*W),((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*600),1.2+(i%3)*.8,'rgba(255,255,255,.45)');
    g.fillStyle='#0b1424';g.beginPath();g.moveTo(0,H);g.lineTo(0,900);for(i=0;i<=W;i+=96){var hh=830+((i*7)%130);g.lineTo(i,hh);g.lineTo(i+80,hh);g.lineTo(i+80,900)}g.lineTo(W,H);g.fill();
    for(i=0;i<=W;i+=96){var top=830+((i*7)%130);for(var r=0;r<4;r++)for(var q=0;q<3;q++){var wy=top+18+r*30;if(wy<1010&&(i/96+r*3+q*5)%4<1.5){g.fillStyle='rgba(255,214,120,.45)';g.fillRect(i+14+q*22,wy,10,13)}}}
    COVER.bg=cv}
  c.drawImage(COVER.bg,0,0);
  fires(c,t,[[1150,860,330,'#ffd60a',0],[1420,860,170,'#ff9ac2',1.3],[1700,860,430,'#64d2ff',2.5],[1560,860,560,'#7cf29a',.7],[1280,860,520,'#c7b8ff',2]]);
};

function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#152238'],[1,'#070c14']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var a0=.95,a=a0*Math.cos(t*1.9),PX=248,PY=20,L=240,hy=PY+L*Math.cos(a0);ln(c,30,hy,466,hy,'#ffd60a',3,[10,7]);ln(c,PX,PY,PX+L*Math.sin(a),PY+L*Math.cos(a),'#fff',3);F.ball(c,PX+L*Math.sin(a),PY+L*Math.cos(a),20);T(c,'같은 높이',248,hy-14,'#ffd60a',24,'center',900)},
  function(c,w,h,t){endBg(c,w,h);var u=(t%2.4)/2.4,q=4*u*(1-u);[[130,55,'속력 v'],[340,220,'속력 2v']].forEach(function(a){ln(c,a[0]-60,270-a[1],a[0]+60,270-a[1],'#fff',2,[8,6]);F.ball(c,a[0],254-(a[1]-16)*q,16);T(c,a[2],a[0],296,'#fff',24,'center',900)});T(c,'h',210,224,'#fff',26,'center',900);T(c,'4h',420,58,'#ffd60a',28,'center',900)},
  function(c,w,h,t){endBg(c,w,h);var p=.5+.45*Math.cos(t*1.8);ebar(c,70,250,80,200,p,0);ebar(c,210,250,80,200,0,1-p);ebar(c,360,250,80,200,p,1-p);T(c,'위치',110,284,'#ffd60a',26,'center',900);T(c,'운동',250,284,'#30d158',26,'center',900);T(c,'합',400,284,'#fff',26,'center',900);T(c,'+',180,160,'#fff',36,'center',900);T(c,'=',325,160,'#fff',36,'center',900)}
];
}catch(e){console.error(e)}
runScenes();
