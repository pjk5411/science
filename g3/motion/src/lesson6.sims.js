/* 운동과 에너지 6차시 「중력이 한 일과 운동 에너지」 · 장면 그림과 실험 연결
   실험: mv6-core.js 의 MV6.createHit · createGate (그림 도구는 mv1-core.js 의 MV1 과 MV6).
   과학 약속: 자유 낙하에서 중력의 방향 = 이동 방향. 9.8 × 질량 × 낙하 거리 = ½ × 질량 × 속력².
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
bindLab('sc-hit','#htCv','#htLog','#htRe',function(){return MV6.createHit()});
bindLab('sc-gate','#gtCv','#gtLog','#gtRe',function(){return MV6.createGate()});
}catch(e){console.error(e)}

try{
var M=MV1,F=MV6,T=M.T,bx=M.box,lg=M.lg,disc=M.disc,ln=M.ln,TAU=6.283185,arr=F.arr;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function tagb(c,s,x,y,w,col,px){bx(c,x-w/2,y,w,62,12,'rgba(5,10,18,.95)',col,3);T(c,s,x,y+43,col,px||32,'center',900,w-24)}
function room(c,W,H,fy){c.fillStyle=lg(c,0,0,0,fy,[[0,'#1c2c46'],[1,'#34506f']]);c.fillRect(0,0,W,fy);c.fillStyle=lg(c,0,fy,0,H,[[0,'#6b7482'],[1,'#2c333f']]);c.fillRect(0,fy,W,H-fy);ln(c,0,fy,W,fy,'#aab4c4',4)}
function sky(c,W,H,G){c.fillStyle=lg(c,0,0,0,G,[[0,'#1b4a7a'],[1,'#9ccbe6']]);c.fillRect(0,0,W,G);c.fillStyle=lg(c,0,G,0,H,[[0,'#8a6a43'],[1,'#4a3520']]);c.fillRect(0,G,W,H-G);ln(c,0,G,W,G,'#c9a472',5)}
/* 상자: (x,y) = 아래 가운데 */
function vdim(c,x,y1,y2){ln(c,x,y1,x,y2,'#fff',4);M.head(c,x,y1,-1.5708,18,'#fff');M.head(c,x,y2,1.5708,18,'#fff')}
/* 얼음판과 컬링 스톤: (x,y) = 스톤 아래 가운데, k = 크기 */
function ice(c,x,y,w,h){c.fillStyle=lg(c,0,y,0,y+h,[[0,'#cfe6f4'],[1,'#eef8ff']]);c.fillRect(x,y,w,h);for(var i=0;i<14;i++)ln(c,x+((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*w),y+((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*h),x+(i*137)%w+70,y+(i*61)%h,'rgba(120,170,205,.35)',3)}
function house(c,x,y,r){[[1,'#2f78c4'],[.7,'#f4fbff'],[.44,'#d6453c'],[.18,'#f4fbff']].forEach(function(a){c.fillStyle=a[1];c.beginPath();c.ellipse(x,y,r*a[0],r*a[0]*.34,0,0,TAU);c.fill()})}
function stone(c,x,y,k,col){c.save();c.translate(x,y);c.scale(k,k);c.fillStyle='rgba(20,50,80,.25)';c.beginPath();c.ellipse(0,0,74,17,0,0,TAU);c.fill();
  c.fillStyle=lg(c,-70,0,70,0,[[0,'#565d6b'],[.3,'#b9c0cc'],[.7,'#6c7482'],[1,'#3a404b']]);c.beginPath();c.moveTo(-70,-30);c.bezierCurveTo(-74,-4,-50,0,0,0);c.bezierCurveTo(50,0,74,-4,70,-30);c.bezierCurveTo(74,-52,50,-60,0,-60);c.bezierCurveTo(-50,-60,-74,-52,-70,-30);c.fill();
  ln(c,-68,-30,68,-30,col,9);c.fillStyle=lg(c,0,-72,0,-48,[[0,'#d8dee8'],[1,'#8b93a2']]);c.beginPath();c.ellipse(0,-58,52,13,0,0,TAU);c.fill();
  c.strokeStyle=col;c.lineWidth=15;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(-6,-60);c.quadraticCurveTo(-10,-90,10,-90);c.lineTo(38,-88);c.stroke();c.restore()}
function ball(c,x,y,r){disc(c,x,y,r,lg(c,x-r,y-r,x+r,y+r,[[0,'#f2f5fa'],[.45,'#9aa6b8'],[1,'#3f4756']]))}
/* 두 스톤의 충돌 (같은 질량: 오던 스톤은 거의 멈추고, 맞은 스톤이 그 속력으로 미끄러짐) */
function curl(c,x0,y,k,t,len){var u=(t%3.6)/3.6,a=x0+len*.42*Math.min(1,u/.34),b=x0+len*.42+140*k+(u>.34?len*.34*Math.min(1,(u-.34)/.4):0);stone(c,a,y,k,'#d6453c');stone(c,b,y,k,'#f0b400')}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  c.fillStyle='#14263f';c.fillRect(0,0,W,H);
  if(s>=1){ice(c,0,400,700,220);curl(c,90,540,1,t,500);tagb(c,'컬링 스톤',350,660,300,'#64d2ff')}
  if(s>=2){bx(c,760,130,300,26,8,'#59616f');var u=(t%2.4)/2.4,f=Math.min(1,u/.62);for(var i=0;i<5;i++){var p=i/4;if(p<=f){c.globalAlpha=.25;ball(c,910,190+p*p*380,26);c.globalAlpha=1}}ball(c,910,190+f*f*380,34);ln(c,760,606,1060,606,'#c9a472',8);tagb(c,'낙하하는 쇠공',910,660,320,'#ffd60a')}
  if(s>=3)tagb(c,'움직이는 물체는 무엇을 할까?',420,40,620,'#fff',34);
  if(s<1)T(c,'장면을 하나씩 볼까요?',560,330,'#fff',40,'center',900);
});
/* 개념 1: 운동 에너지 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  room(c,W,H,660);
  function row(y,m,v,e,name,show){
    var u=(t*v*.45)%1;ln(c,40,y,640,y,'#8ea6c4',5);F.cart(c,210+420*u,y,m,420*u);
    T(c,name,44,y-132,'#fff',32,'left',900,330);
    if(show){bx(c,690,y-100,400,44,10,'#22334d');bx(c,690,y-100,90*e,44,10,'#30d158');T(c,'운동 에너지 '+e+'배',690,y-12,'#7cf29a',32,'left',900,400)}
  }
  var on=s>=1&&ok(1);
  row(250,1,1,1,'1 kg · 속력 v',false);
  if(on){bx(c,690,150,400,44,10,'#22334d');bx(c,690,150,90,44,10,'#30d158');T(c,'운동 에너지 1배',690,238,'#7cf29a',32,'left',900,400)}
  if(s>=2)row(440,2,1,2,'2 kg · 속력 v',on&&ok(2));
  if(s>=3)row(630,1,2,4,'1 kg · 속력 2v',on&&ok(3));
  if(s>=1){bx(c,330,20,460,80,14,'rgba(5,10,18,.92)','#64d2ff',3);T(c,ok(1)?'운동 에너지':'( ① )',560,74,'#64d2ff',42,'center',900,430)}
  if(s>=4)bx(c,260,678,600,66,14,'rgba(5,10,18,.92)','#ffd60a',3);if(s>=4)T(c,'½ × 질량 × 속력²',560,724,'#ffd60a',44,'center',900,800);
});
/* 개념 2: 중력이 한 일 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t){
  room(c,W,H,690);
  var u=Math.min(1,(t%3)/2.2),y=110+500*u*u,i;
  if(s>=4){for(i=0;i<=4;i++){var p=i/4;c.globalAlpha=i===3?1:.45;ball(c,300,110+500*p*p,i===3?48:40);c.globalAlpha=1}}else ball(c,300,y,48);
  if(s>=1){var by=s>=4?391:y;arr(c,300,by,300,by+150,'#ff7a6b',12);disc(c,300,by,8,'#fff');T(c,'중력',282,by+150,'#ff9a8c',34,'right',900);
    arr(c,410,by-60,410,by+80,'#64d2ff',7,[16,10]);T(c,'이동 방향',430,by+24,'#64d2ff',32,'left',900)}
  if(s>=2){vdim(c,100,110,610);T(c,'낙하',84,350,'#fff',30,'right',900,70);T(c,'거리',84,390,'#fff',30,'right',900,70);bx(c,630,100,460,150,16,'rgba(5,10,18,.9)','#ffd60a',3);T(c,'중력이 한 일',860,158,'#fff',34,'center',900);T(c,'중력의 크기 × 낙하 거리',860,218,'#ffd60a',34,'center',900,430)}
  if(s>=3){bx(c,630,280,460,150,16,'rgba(5,10,18,.9)','#7cf29a',3);T(c,'중력의 크기 = 9.8 × 질량',860,338,'#cfe0ff',32,'center',800,430);T(c,'9.8 × 질량 × 낙하 거리',860,398,'#7cf29a',34,'center',900,430)}
  if(s>=4){bx(c,630,460,460,130,16,'rgba(5,10,18,.9)','#ffb4a8',3);T(c,'속력이 점점 빨라져요',860,520,'#fff',34,'center',900,430);T(c,'한 일은 어디로?',860,566,'#ffb4a8',34,'center',900)}
});
/* 개념 3: 중력이 한 일 = 운동 에너지 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  room(c,W,H,690);
  var u=Math.min(1,(t%3.2)/2.2),f=u*u,y=110+500*f;
  ln(c,60,110,300,110,'rgba(255,255,255,.6)',3,[10,8]);ln(c,60,610,300,610,'#c9a472',6);vdim(c,90,110,610);T(c,'4.9 m',106,370,'#fff',32,'left',900);
  ball(c,240,y,38);
  if(s>=1){[[470,'중력이 한 일',f,'#ffd60a'],[760,'운동 에너지',f,'#30d158']].forEach(function(a){bx(c,a[0],150,150,420,12,'#1b2a42');if(a[2]>.01)bx(c,a[0],570-420*a[2],150,420*a[2],12,a[3]);T(c,a[1],a[0]+75,622,'#fff',30,'center',900,270);T(c,u>=1?'48.02 J':'',a[0]+75,664,a[3],34,'center',900)})}
  if(s>=2)T(c,'=',690,372,'#fff',76,'center',900);
  if(s>=3){bx(c,340,30,700,84,16,'rgba(5,10,18,.94)','#7cf29a',3);T(c,ok(4)?'중력이 한 일 → 운동 에너지로 전환':'중력이 한 일 → 운동 에너지로 ( ④ )',690,86,'#7cf29a',36,'center',900,660)}
  if(s>=4)bx(c,300,690,780,58,14,'rgba(5,10,18,.92)','#ffd60a',3);if(s>=4)T(c,'9.8 × 질량 × 낙하 거리 = ½ × 질량 × 속력²',690,731,'#ffd60a',36,'center',900,760);
});

/* 표지: 컬링 경기장의 얼음판, 스톤이 미끄러져 다른 스톤을 밀어냄 (화살표·수치 없음) */
COVER=function(c,W,H,t){
  if(!COVER.bg){var cv=document.createElement('canvas');cv.width=W;cv.height=H;var g=cv.getContext('2d'),i;
    g.fillStyle=lg(g,0,0,0,430,[[0,'#081226'],[1,'#213a5e']]);g.fillRect(0,0,W,430);
    for(i=0;i<9;i++){var x=80+i*230;disc(g,x,70,70,'rgba(255,240,200,.08)');disc(g,x,70,30,'rgba(255,240,200,.18)');disc(g,x,70,10,'#fff4cf')}
    bx(g,0,400,W,30,0,'#16294a');for(i=8;i<16;i++)bx(g,i*124+12,350,100,48,8,i%2?'#1f5fa8':'#a8362f');
    ice(g,0,430,W,H-430);ln(g,0,430,W,430,'#8fbad6',6);house(g,1490,640,340);ln(g,0,690,W,640,'rgba(47,120,196,.35)',5);
    COVER.bg=cv}
  c.drawImage(COVER.bg,0,0);
  var u=(t%5)/5,hit=.46,a=u<hit?720+620*(1-Math.pow(1-u/hit,1.4)):1340+50*Math.min(1,(u-hit)/.4),b=1500+(u>hit?330*(1-Math.pow(1-Math.min(1,(u-hit)/.44),2)):0);
  stone(c,a,660,1.35,'#d6453c');stone(c,b,648,1.35,'#f0b400');stone(c,1180,540,.8,'#f0b400');stone(c,1700,560,.85,'#d6453c');
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(3,8,16,.5)'],[.5,'rgba(3,8,16,0)']]);c.fillRect(0,0,W,430);
};

function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#152238'],[1,'#070c14']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);ice(c,0,190,w,h-190);curl(c,70,250,.6,t,370);T(c,'운동하는 물체는 일을 해요',w/2,80,'#fff',32,'center',900,440)},
  function(c,w,h,t){endBg(c,w,h);var k=Math.floor(t/1.8)%2;T(c,k?'속력 2배':'질량 2배',w/2,62,'#ffd60a',38,'center',900);bx(c,110,200,100,50,8,'#22334d');bx(c,110,200,100,50,8,'#64d2ff');T(c,'처음 1',160,292,'#fff',28,'center',900);var n=k?4:2,hh=Math.min(1,(t%1.8)/.8)*50*(n-1)+50;bx(c,290,250-hh,100,hh,8,'#30d158');T(c,'에너지 '+n+'배',340,292,'#7cf29a',28,'center',900)},
  function(c,w,h,t){endBg(c,w,h);var u=Math.min(1,(t%2.8)/2),f=u*u;ln(c,30,270,200,270,'#c9a472',5);ball(c,100,50+194*f,26);bx(c,250,60,70,210,8,'#22334d');bx(c,360,60,70,210,8,'#22334d');if(f>.01){bx(c,250,270-210*f,70,210*f,8,'#ffd60a');bx(c,360,270-210*f,70,210*f,8,'#30d158')}T(c,'한 일',285,46,'#ffd60a',26,'center',900);T(c,'운동 에너지',398,46,'#7cf29a',22,'center',900,128)}
];
}catch(e){console.error(e)}
runScenes();
