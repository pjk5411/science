/* 운동과 에너지 7차시 「역학적 에너지의 전환과 보존」 · 장면 그림과 실험 연결
   실험: mv7-core.js 의 MV7.createToss · createFall · createCoaster (그림 도구는 mv1-core.js 의 MV1 과 MV7).
   과학 약속: 마찰·공기 저항이 없을 때만 역학적 에너지 보존. 가장 높은 곳에서 속력 0 이지만 중력은 작용.
   표지·도입에는 화살표나 수치를 그리지 않는다. 그림의 낱말은 빈칸이 열린 뒤에 나온다.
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
bindLab('sc-toss','#tsCv','#tsLog','#tsRe',function(){return MV7.createToss()});
bindLab('sc-fall','#flCv','#flLog','#flRe',function(){return MV7.createFall()});
bindLab('sc-coast','#coCv','#coLog','#coRe',function(){return MV7.createCoaster()});
}catch(e){console.error(e)}

try{
var M=MV1,F=MV7,T=M.T,bx=M.box,lg=M.lg,disc=M.disc,ln=M.ln,TAU=6.283185,arr=F.arr;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function tagb(c,s,x,y,w,col,px){bx(c,x-w/2,y,w,62,12,'rgba(5,10,18,.95)',col,3);T(c,s,x,y+43,col,px||32,'center',900,w-24)}
function sky(c,W,H,G){c.fillStyle=lg(c,0,0,0,G,[[0,'#1b4a7a'],[1,'#9ccbe6']]);c.fillRect(0,0,W,G);c.fillStyle=lg(c,0,G,0,H,[[0,'#6c8a43'],[1,'#35481f']]);c.fillRect(0,G,W,H-G);ln(c,0,G,W,G,'#c9d79a',5)}
/* 빈 그네: (x,y) = 매단 곳, a = 줄이 기운 각 */
function swing(c,x,y,L,a){c.save();c.translate(x,y);ln(c,-150,-4,150,-4,'#6b451f',16);ln(c,-135,0,-175,L+70,'#6b451f',14);ln(c,135,0,175,L+70,'#6b451f',14);c.rotate(a);ln(c,-34,0,-34,L,'#d8dee8',5);ln(c,34,0,34,L,'#d8dee8',5);bx(c,-56,L-4,112,22,8,'#c2410c','#7d2114',3);c.restore()}
/* 제기: 동전 주머니와 술 */
function jegi(c,x,y){for(var i=-4;i<=4;i++){c.strokeStyle=i%2?'#ff9ac2':'#64d2ff';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+i*8,y-44,x+i*17,y-70+Math.abs(i)*5);c.stroke()}disc(c,x,y+4,22,'#c9a227')}
/* 에너지 막대 (세로): 위치 p, 운동 k, 나머지 h (비율) */
function ebar(c,x,y,w,hh,p,k,h){bx(c,x,y-hh,w,hh,8,'#1b2a42');F.seg(c,x,y-hh*p,w,hh*p,'p');F.seg(c,x,y-hh*(p+k),w,hh*k,'k');if(h)F.seg(c,x,y-hh*(p+k+h),w,hh*h,'h')}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  sky(c,W,H,600);
  if(s<1){T(c,'장면을 하나씩 볼까요?',560,320,'#fff',40,'center',900);return}
  swing(c,300,110,370,.55*Math.sin(t*1.63));tagb(c,'그네',300,640,220,'#64d2ff');
  if(s>=2){var u=(t%2.6)/2.6,h=4*u*(1-u);jegi(c,830,540-380*h);tagb(c,'제기',830,640,220,'#ffd60a')}
  if(s>=3)tagb(c,'높이가 변하면 속력은?',720,24,560,'#fff',34);
});
/* 개념 1: 올라갈 때와 내려올 때 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  sky(c,W,H,640);
  var u=(t%4)/4,dir=u<.5?1:-1;
  if(s===2){u=(t%2.4)/4.8;dir=1}else if(s===3){u=.5+(t%2.4)/4.8;dir=-1}else if(s===4){u=.5;dir=0}
  var h=4*u*(1-u),y=580-420*h,v=Math.abs(1-2*u);
  ln(c,80,580,460,580,'#fff',3,[10,8]);T(c,'기준면',90,622,'#fff',28,'left',800);
  F.ball(c,250,y,34);
  if(s>=4){F.arr(c,250,y,250,y+120,'#c2410c',11);T(c,'중력',228,y+118,'#7d2114',32,'right',900)}
  if(s>=2){if(v>.08)F.arr(c,320,y+60*v*dir,320,y-60*v*dir,'#0b2a55',8,[14,9]);T(c,s===4?'속력 0':'운동 방향',344,y+10,'#0b2a55',32,'left',900)}
  if(s<1){T(c,'두 에너지를 함께 볼까요?',760,330,'#0b2a55',38,'center',900);return}
  bx(c,540,60,560,640,16,'rgba(5,10,18,.92)','#8ea6c4',3);
  [[580,h,0,'위치',"#ffd60a"],[730,0,1-h,'운동','#30d158'],[900,h,1-h,null,'#fff']].forEach(function(a,i){ebar(c,a[0],590,i<2?100:150,420,a[1],a[2]);if(a[3])T(c,a[3],a[0]+50,640,a[4],32,'center',900)});
  T(c,ok(1)?'역학적 에너지':'( ① )',975,640,'#fff',30,'center',900,230);
  T(c,s===2?'올라갈 때':s===3?'내려올 때':s===4?'가장 높은 곳':'공의 에너지',820,126,'#ffd60a',36,'center',900);
  if(s>=5){bx(c,556,661,528,38,10,'#1b2a42');T(c,ok(2)?'위치 에너지 ⇄ 운동 에너지 : 전환':'위치 에너지 ⇄ 운동 에너지 : ( ② )',820,690,'#c7b8ff',30,'center',900,510)}
});
/* 개념 2: 자유 낙하에서 두 에너지의 합 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  c.fillStyle='#14263f';c.fillRect(0,0,W,H);
  if(s<1){T(c,'실험 결과를 모아 볼까요?',560,360,'#fff',40,'center',900);return}
  var base=560,hh=380;ln(c,70,base,720,base,'#fff',4);
  [['O',1,'0.98','0'],['A',.5,'0.49','0.49'],['B',0,'0','0.98']].forEach(function(a,i){var x=130+i*210;ebar(c,x,base,110,hh,a[1],1-a[1]);T(c,a[0],x+55,612,'#fff',38,'center',900);T(c,'위치 '+a[2],x+55,656,'#ffd60a',28,'center',900,190);T(c,'운동 '+a[3],x+55,694,'#30d158',28,'center',900,190);T(c,'0.98 J',x+55,base-hh-16,'#fff',30,'center',900)});
  if(s>=2){bx(c,750,190,350,230,16,'rgba(5,10,18,.9)','#ffd60a',3);T(c,'O → B',925,244,'#fff',32,'center',900);T(c,'위치 0.98 J 감소',925,310,'#ffd60a',32,'center',900,320);T(c,'운동 0.98 J 증가',925,370,'#30d158',32,'center',900,320)}
  if(s>=3){ln(c,90,base-hh,720,base-hh,'#fff',5,[14,9]);bx(c,160,22,800,76,14,'rgba(5,10,18,.95)','#7cf29a',3);T(c,ok(3)?'역학적 에너지 보존 법칙':'역학적 에너지 ( ③ ) 법칙',560,74,'#7cf29a',38,'center',900,760)}
  if(s>=4){bx(c,750,440,350,120,16,'rgba(5,10,18,.9)','#ffb4a8',3);T(c,'던져 올릴 때도',925,490,'#fff',30,'center',900);T(c,'합은 일정',925,536,'#ffb4a8',32,'center',900)}
  if(s>=5){bx(c,750,580,350,130,16,'rgba(5,10,18,.9)','#c7b8ff',3);T(c,'실제 실험 (예시)',925,628,'#c7b8ff',30,'center',900);T(c,'O 0.98 · A 0.97 · B 0.96',925,682,'#fff',26,'center',900,330)}
});
/* 개념 3: 마찰이 있을 때 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  sky(c,W,H,400);
  c.strokeStyle='#f4f7fc';c.lineWidth=10;c.lineCap='round';c.beginPath();
  for(var i=0;i<=100;i++){var x=120+i*8.8,y=380-270*Math.pow((i-50)/50,2);if(i)c.lineTo(x,y);else c.moveTo(x,y)}c.stroke();
  function at(q){return [120+(q*50+50)*8.8,380-270*q*q]}
  var st=at(-.9),en=at(.68);
  disc(c,st[0],st[1]-24,24,'#c2410c');T(c,'출발',st[0]+40,st[1]-34,'#fff',32,'left',900);
  if(s>=1){ln(c,st[0],st[1],1010,st[1],'#fff',3,[10,8]);disc(c,en[0],en[1]-24,24,'rgba(194,65,12,.75)');T(c,'여기까지',en[0]-34,en[1]-44,'#0b2a55',32,'right',900)}
  bx(c,20,420,1080,320,16,'rgba(5,10,18,.94)','#8ea6c4',3);
  function hbar(y,name,e,other){T(c,name,250,y+42,'#fff',32,'right',900,215);F.seg(c,270,y,720*e,58,'k');if(other)F.seg(c,270+720*e,y,720*(1-e),58,'h')}
  hbar(450,'처음',1,false);T(c,'역학적 에너지',630,490,'#032b10',30,'center',900);
  if(s>=1){hbar(540,'나중',.62,s>=2);T(c,'역학적 에너지',493,580,'#032b10',30,'center',900)}
  if(s>=2)T(c,ok(4)?'열에너지 등':'( ④ ) 등',853,580,'#2b0b00',30,'center',900,250);
  if(s>=3){ln(c,990,440,990,610,'#fff',3,[8,7]);T(c,'모두 더한 에너지의 양은 그대로',630,656,'#7cf29a',34,'center',900,700)}
  if(s>=4)T(c,'마찰·공기 저항이 없을 때만 역학적 에너지 보존',560,712,'#ffd60a',32,'center',900,1040);
});

/* 표지: 놀이공원의 롤러코스터 (화살표·수치 없음) */
COVER=function(c,W,H,t){
  function hy(x){var P=[[0,705],[330,655],[760,735],[1480,420],[1720,520],[1920,390]],i=0;while(i<P.length-2&&x>P[i+1][0])i++;var a=P[i],b=P[i+1],u=Math.max(0,Math.min(1,(x-a[0])/(b[0]-a[0])));return a[1]+(b[1]-a[1])*(1-Math.cos(Math.PI*u))/2}
  if(!COVER.bg){var cv=document.createElement('canvas');cv.width=W;cv.height=H;var g=cv.getContext('2d'),i;
    g.fillStyle=lg(g,0,0,0,H,[[0,'#081226'],[.75,'#2b4a74'],[1,'#3d5f3f']]);g.fillRect(0,0,W,H);
    for(i=0;i<60;i++)disc(g,((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*W),((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*520),1.5+(i%3),'rgba(255,255,255,.4)');
    for(i=0;i<=W;i+=80)ln(g,i,hy(i),i,H,'rgba(190,210,235,.22)',7);
    g.strokeStyle='#e4ecf8';g.lineWidth=12;g.lineCap='round';g.beginPath();for(i=0;i<=W;i+=12){if(i)g.lineTo(i,hy(i));else g.moveTo(i,hy(i))}g.stroke();
    COVER.bg=cv}
  c.drawImage(COVER.bg,0,0);
  var u=(t%9)/9,x=1880-1800*(.5-.5*Math.cos(u*6.283185));
  for(var k=0;k<3;k++){var px=x+k*96-96;if(px<30||px>1890)continue;var y=hy(px),a=Math.atan2(hy(px+6)-hy(px-6),12);c.save();c.translate(px,y);c.rotate(a);bx(c,-42,-54,84,42,13,lg(c,0,-54,0,-12,[[0,'#ff8f70'],[1,'#b8331f']]),'#7d2114',3);disc(c,-24,-8,12,'#161a22');disc(c,24,-8,12,'#161a22');disc(c,-24,-8,5,'#c9d2de');disc(c,24,-8,5,'#c9d2de');c.restore()}
};

function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#152238'],[1,'#070c14']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var p=.5+.45*Math.sin(t*1.4);ebar(c,60,250,80,200,p,0);ebar(c,200,250,80,200,0,1-p);ebar(c,360,250,90,200,p,1-p);T(c,'위치',100,284,'#ffd60a',26,'center',900);T(c,'운동',240,284,'#30d158',26,'center',900);T(c,'+',170,160,'#fff',36,'center',900);T(c,'=',320,160,'#fff',36,'center',900);T(c,'합',405,284,'#fff',26,'center',900)},
  function(c,w,h,t){endBg(c,w,h);var u=(t%3.2)/3.2,hh=4*u*(1-u),y=250-180*hh;F.ball(c,120,y,24);ebar(c,260,260,70,200,hh,0);ebar(c,370,260,70,200,0,1-hh);T(c,u<.5?'올라갈 때':'내려올 때',150,40,'#fff',30,'center',900);T(c,'위치',295,292,'#ffd60a',24,'center',900);T(c,'운동',405,292,'#30d158',24,'center',900)},
  function(c,w,h,t){endBg(c,w,h);var u=Math.min(1,(t%4)/3);T(c,'마찰 없음',130,40,'#fff',28,'center',900);T(c,'마찰 있음',366,40,'#fff',28,'center',900);var p=.5+.45*Math.cos(t*3);ebar(c,80,270,100,200,p,1-p);ebar(c,316,270,100,200,p*(1-.35*u),(1-p)*(1-.35*u),.35*u);ln(c,50,70,450,70,'#fff',2,[8,6])}
];
}catch(e){console.error(e)}
runScenes();
