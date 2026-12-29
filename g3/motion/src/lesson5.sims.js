/* 운동과 에너지 5차시 「중력에 대해서 한 일과 위치 에너지」 · 장면 그림과 실험 연결
   실험: mv5-core.js 의 MV5.createSense · createStake · createRef (그림 도구는 mv1-core.js 의 MV1 과 MV5).
   과학 약속: 일정한 속력으로 들어 올리는 힘(위)과 중력(아래)은 크기가 같고 방향이 반대. 높이는 기준면에서 잰다.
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
bindLab('sc-lift','#liCv','#liLog','#liRe',function(){return MV5.createSense()});
bindLab('sc-stake','#stCv','#stLog','#stRe',function(){return MV5.createStake()});
bindLab('sc-ref','#rfCv','#rfLog','#rfRe',function(){return MV5.createRef()});
}catch(e){console.error(e)}

try{
var M=MV1,F=MV5,T=M.T,bx=M.box,lg=M.lg,disc=M.disc,ln=M.ln,TAU=6.283185,arr=F.arr;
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
function crate(c,x,y,w,h){bx(c,x-w/2,y-h,w,h,7,lg(c,0,y-h,0,y,[[0,'#e3ad6a'],[1,'#a86c33']]),'#5d3a19',4);ln(c,x-w/2+10,y-10,x+w/2-10,y-h+10,'rgba(120,72,30,.75)',9)}
function weight(c,x,y,w,h,s){bx(c,x-w/2,y-h,w,h,10,lg(c,x-w/2,0,x+w/2,0,[[0,'#8b95a8'],[.3,'#e2e8f2'],[.65,'#737d90'],[1,'#3f4756']]),'#272d38',3);c.strokeStyle='#c9d2de';c.lineWidth=7;c.beginPath();c.arc(x,y-h,14,Math.PI,TAU);c.stroke();if(s)T(c,s,x,y-h/2+10,'#10151f',28,'center',900,w-10)}
function stake(c,x,y,len){c.fillStyle=lg(c,x-18,0,x+18,0,[[0,'#7a4f27'],[.4,'#c58c50'],[1,'#6a421f']]);c.beginPath();c.moveTo(x-18,y);c.lineTo(x+18,y);c.lineTo(x+18,y+len-30);c.lineTo(x,y+len);c.lineTo(x-18,y+len-30);c.closePath();c.fill();bx(c,x-23,y-4,46,12,3,'#59616f')}
function vdim(c,x,y1,y2){ln(c,x,y1,x,y2,'#fff',4);M.head(c,x,y1,-1.5708,18,'#fff');M.head(c,x,y2,1.5708,18,'#fff')}
/* 말뚝 박는 기계: 추를 올렸다 떨어뜨림 */
function driver(c,x,G,t){
  var u=(t%3.2)/3.2,h=u<.55?u/.55:u<.7?1:u<.82?1-Math.pow((u-.7)/.12,2):0,dep=u<.82?0:28*Math.min(1,(u-.82)/.06);
  stake(c,x,G-60+dep,100);c.fillStyle='#6f5434';c.fillRect(x-60,G+3,120,60);
  ln(c,x-64,120,x-64,G,'#f0a91c',14);ln(c,x+64,120,x+64,G,'#f0a91c',14);bx(c,x-82,100,164,26,8,'#39404d');
  var y=G-64-300*h+dep;if(u<.7)ln(c,x,126,x,y-66,'#e8f0ff',4);weight(c,x,y,108,56,'추');
}
/* 댐과 물 */
function dam(c,x,G,t){
  c.fillStyle=lg(c,0,240,0,G,[[0,'#4aa8e8'],[1,'#1f5f9a']]);c.fillRect(x-240,240,240,G-240);
  c.fillStyle='#9aa5b5';c.beginPath();c.moveTo(x,210);c.lineTo(x+50,210);c.lineTo(x+130,G);c.lineTo(x,G);c.closePath();c.fill();
  c.strokeStyle='#4aa8e8';c.lineWidth=26;c.lineCap='round';c.beginPath();c.moveTo(x-6,430);c.lineTo(x+150,G-42);c.stroke();
  for(var i=0;i<5;i++){var u=(t*.7+i/5)%1;disc(c,x-6+156*u,430+(G-472)*u,7,'#dff3ff')}
  var cx=x+180,cy=G-42;c.save();c.translate(cx,cy);c.rotate(t*3);for(i=0;i<6;i++){c.rotate(TAU/6);bx(c,8,-7,32,14,5,'#ffd60a')}disc(c,0,0,13,'#39404d');c.restore();
}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  sky(c,W,H,600);
  if(s>=1){driver(c,200,600,t);tagb(c,'말뚝 박는 기계',210,660,330,'#64d2ff')}
  if(s>=2){dam(c,760,600,t);tagb(c,'댐의 물',760,660,300,'#ffd60a')}
  if(s>=3)tagb(c,'높은 곳에서 무엇을 할까?',570,30,520,'#fff',34);
  if(s<1)T(c,'장면을 하나씩 볼까요?',560,330,'#fff',40,'center',900);
});
/* 개념 1: 중력에 대해서 한 일 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  room(c,W,H,650);
  var u=Math.min(1,(t%3.4)/2.4),y=650-280*u;
  ln(c,330,0,330,y-150,'#d6dbe4',5);crate(c,330,y,170,130);
  if(s>=1){arr(c,330,y-130,330,y-290,'#ffd60a',11);disc(c,330,y-130,8,'#fff');T(c,'들어 올리는 힘',356,y-240,'#ffd60a',32,'left',900);
    arr(c,330,y-60,330,y+100,'#ff7a6b',11);disc(c,330,y-60,8,'#fff');T(c,'중력',356,y+70,'#ff9a8c',32,'left',900)}
  if(s>=3){vdim(c,150,370,650);T(c,'높이',132,520,'#fff',32,'right',900)}
  if(s>=1){bx(c,650,60,440,120,16,'rgba(5,10,18,.9)','#64d2ff',3);T(c,'두 힘의 크기가 같아요',870,134,'#fff',34,'center',900,410)}
  if(s>=2){bx(c,650,200,440,150,16,'rgba(5,10,18,.9)','#ffd60a',3);T(c,'질량 2 kg인 상자',870,256,'#cfe0ff',30,'center',800);T(c,ok(1)?'9.8 × 2 = 19.6 N':'( ① ) × 2 N',870,322,'#ffd60a',42,'center',900,410)}
  if(s>=3){bx(c,650,370,440,130,16,'rgba(5,10,18,.9)','#7cf29a',3);T(c,'한 일 = 힘 × 높이',870,425,'#fff',32,'center',900);T(c,s>=4?'19.6 N × 1.5 m':'중력의 크기 × 높이',870,478,'#7cf29a',32,'center',900,410)}
  if(s>=4){bx(c,650,520,440,110,16,'#143524','#7cf29a',3);T(c,'= 29.4 J',870,595,'#fff',56,'center',900)}
  T(c,'일정한 속력으로 1.5 m 들어 올려요',560,720,'#fff',34,'center',900,980);
});
/* 개념 2: 위치 에너지 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  var G=600;sky(c,W,H,G);
  var u=(t%4.4)/4.4,h=1,dep=0;
  if(s===3){h=Math.min(1,u*1.6)}else if(s<=1){h=u<.45?1:u<.62?1-Math.pow((u-.45)/.17,2):0;dep=u<.62?0:34*Math.min(1,(u-.62)/.08)}
  stake(c,330,G-60+dep,110);c.fillStyle='rgba(111,84,52,.95)';c.fillRect(270,G+3,120,60);
  ln(c,246,80,246,G,'#59616f',14);ln(c,414,80,414,G,'#59616f',14);bx(c,228,60,204,26,8,'#39404d');
  var y=G-64-330*h+dep;if(h>0&&!(s<=1&&u>=.45))ln(c,330,86,330,y-90,'#e8f0ff',4);weight(c,330,y,140,70,'추');
  if(s===3){arr(c,480,y+10,480,y-130,'#ffd60a',11);disc(c,480,y+10,8,'#fff');T(c,'일을 해요',500,y-90,'#ffd60a',32,'left',900)}
  if(s>=2){bx(c,740,60,330,470,16,'rgba(5,10,18,.9)','#7cf29a',3);T(c,ok(2)?'위치 에너지':'( ② )',905,116,'#7cf29a',38,'center',900,300);
    bx(c,860,160,90,330,10,'#22334d');var e=s===3?h:1;if(e>.01)bx(c,860,490-330*e,90,330*e,10,'#30d158');ln(c,840,490,970,490,'#fff',4)}
  T(c,s>=4?'9.8 × 질량 × 높이':s===3?'한 일만큼 에너지가 늘어요':'높은 곳의 추는 일을 할 수 있어요',560,716,'#fff',38,'center',900,980);
});
/* 개념 3: 질량·높이와의 관계 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  room(c,W,H,600);
  var u=Math.min(1,(t%3.2)/2);
  [[200,1,1,'질량 m · 높이 h','E'],[560,2,1,'질량 2m · 높이 h','2E'],[920,1,2,'질량 m · 높이 2h','2E']].forEach(function(a,i){
    var x=a[0],n=a[1],hh=a[2],y=600-170*hh,show=i===0||s>=i;if(!show)return;
    ln(c,x-110,y+2,x+110,y+2,'#c9a472',10);
    for(var k=0;k<n;k++)crate(c,x+(n===2?(k?48:-48):0),y-4,90,72);
    vdim(c,x-130,y,600);T(c,hh===2?'2h':'h',x-142,(y+600)/2+10,'#fff',32,'right',900);
    T(c,a[3],x,650,'#fff',30,'center',900,330);
    if(i===0||s>=i)T(c,'위치 에너지 '+a[4],x,700,'#7cf29a',34,'center',900,330);
  });
  T(c,s>=3?(ok(3)?'질량에 비례 · 높이에 비례':'질량에 ( ③ ) · 높이에 ( ③ )'):'h만큼 들어 올린 상자와 비교해요',560,90,'#ffd60a',38,'center',900,1000);
});
/* 개념 4: 기준면 */
concept('sc-c4','#c4Cv',function(c,W,H,s,t,ok){
  var FY=640,TY=380;room(c,W,H,FY);
  bx(c,330,TY,300,22,6,lg(c,0,TY,0,TY+22,[[0,'#d79a5b'],[1,'#9a6330']]));ln(c,356,TY+20,356,FY,'#7a4f27',18);ln(c,604,TY+20,604,FY,'#7a4f27',18);
  var lift=s>=4?Math.min(1,(t%3.2)/2):0,by=TY-260*.9*lift;
  bx(c,420,by-56,130,56,6,lg(c,0,by-56,0,by,[[0,'#6f8ff0'],[1,'#2f49a8']]),'#1a2a66',3);T(c,'책',485,by-18,'#fff',30,'center',900);
  if(s>=1){ln(c,60,FY,720,FY,'#64d2ff',6,[18,10]);T(c,'바닥에서 재면',60,590,'#64d2ff',32,'left',900);T(c,'0.8 m → 7.84 J',60,544,'#64d2ff',36,'left',900,270);
    ln(c,300,TY,720,TY,'#7cf29a',6,[18,10]);T(c,'책상 면에서 재면',60,330,'#7cf29a',32,'left',900,300);T(c,'0 m → 0 J',60,384,'#7cf29a',36,'left',900)}
  if(s>=2){bx(c,750,90,340,150,16,'rgba(5,10,18,.9)','#ffd60a',3);T(c,'높이의 기준이 되는 면',920,146,'#fff',28,'center',800,320);T(c,ok(4)?'기준면':'( ④ )',920,212,'#ffd60a',46,'center',900)}
  if(s>=3){bx(c,750,270,340,110,16,'rgba(5,10,18,.9)','#7cf29a',3);T(c,'먼저 정해요',920,338,'#7cf29a',38,'center',900)}
  if(s>=4){vdim(c,660,by,TY);bx(c,750,410,340,190,16,'rgba(5,10,18,.9)','#ffb4a8',3);T(c,'0.8 m 더 올리면',920,466,'#fff',30,'center',800);T(c,'어느 쪽이든',920,520,'#fff',30,'center',800);T(c,'7.84 J 늘어요',920,574,'#ffb4a8',38,'center',900,320)}
  T(c,'책의 질량 1 kg',560,720,'#fff',34,'center',900);
});

/* 표지: 저녁 공사장, 타워 크레인이 짐을 천천히 들어 올림 (화살표·수치 없음) */
COVER=function(c,W,H,t){
  if(!COVER.bg){var cv=document.createElement('canvas');cv.width=W;cv.height=H;var g=cv.getContext('2d'),i,j;
    g.fillStyle=lg(g,0,0,0,760,[[0,'#0e1a38'],[.6,'#4a3f6a'],[1,'#f09a5a']]);g.fillRect(0,0,W,760);
    for(i=0;i<80;i++)disc(g,((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*W),((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*300),1+(i%3)*.6,'rgba(255,255,255,.55)');
    var x=0;i=0;while(x<W){var bw=90+(i*47)%80,bh=70+(i*83)%150;g.fillStyle='#1b2240';g.fillRect(x,760-bh,bw,bh);for(j=0;j<bh/40-1;j++)for(var k=0;k<bw/34-1;k++)if((i+j*3+k*5)%4===0){g.fillStyle='rgba(255,214,120,.65)';g.fillRect(x+16+k*34,760-bh+18+j*40,14,18)}x+=bw+8;i++}
    /* 짓는 중인 건물 */
    for(j=0;j<6;j++){ln(g,1000,740-j*78,1300,740-j*78,'#8b95a8',14)}for(i=0;i<5;i++)ln(g,1000+i*75,350,1000+i*75,740,'#6a7488',12);
    /* 크레인 기둥과 팔 */
    ln(g,1720,110,1720,760,'#f0a91c',12);ln(g,1780,110,1780,760,'#f0a91c',12);for(j=0;j<11;j++){ln(g,1720,760-j*60,1780,700-j*60,'#c8860f',6);ln(g,1780,760-j*60,1720,700-j*60,'#c8860f',6)}
    ln(g,1180,120,1880,120,'#f0a91c',14);ln(g,1180,164,1880,164,'#f0a91c',10);for(i=0;i<14;i++){ln(g,1180+i*50,164,1205+i*50,120,'#c8860f',5);ln(g,1205+i*50,120,1230+i*50,164,'#c8860f',5)}
    ln(g,1750,40,1280,120,'#d6dbe4',4);ln(g,1750,40,1870,120,'#d6dbe4',4);ln(g,1750,40,1750,120,'#f0a91c',12);bx(g,1826,164,70,70,6,'#59616f');bx(g,1700,170,100,80,10,'#f0a91c');bx(g,1712,182,50,40,5,'#bfe3ff');
    g.fillStyle=lg(g,0,740,0,H,[[0,'#4a3a2c'],[1,'#17120e']]);g.fillRect(0,740,W,H-740);
    COVER.bg=cv}
  c.drawImage(COVER.bg,0,0);
  var y=640-300*(.5-.5*Math.cos(t*.6)),x=1500;
  bx(c,x-34,112,68,44,8,'#39404d');ln(c,x,156,x,y-190,'#e8f0ff',5);disc(c,x,y-180,13,'#f0a91c');
  ln(c,x,y-170,x-90,y-84,'#e8f0ff',4);ln(c,x,y-170,x+90,y-84,'#e8f0ff',4);
  crate(c,x-48,y,96,84);crate(c,x+50,y,96,84);bx(c,x-110,y,220,18,4,'#8a5a2c');
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(3,8,16,.55)'],[.45,'rgba(3,8,16,.25)'],[.6,'rgba(3,8,16,0)']]);c.fillRect(0,0,W,700);
};

function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#152238'],[1,'#070c14']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var u=Math.min(1,(t%2.8)/2),y=262-90*u;ln(c,30,264,466,264,'#8ea6c4',4);crate(c,150,y,100,70);arr(c,150,y-70,150,y-140,'#ffd60a',9);disc(c,150,y-70,6,'#fff');arr(c,150,y-34,150,y+36,'#ff7a6b',9);disc(c,150,y-34,6,'#fff');T(c,'9.8 × 질량',350,130,'#fff',34,'center',900,230);T(c,'× 높이',350,182,'#ffd60a',34,'center',900)},
  function(c,w,h,t){endBg(c,w,h);var u=(t%3)/3,hh=u<.45?u/.45:u<.62?1:u<.78?1-Math.pow((u-.62)/.16,2):0,dep=u<.78?0:18,y=210-130*hh+dep;ln(c,30,240,300,240,'#c9a472',5);stake(c,150,212+dep,60);weight(c,150,y,100,44,'추');bx(c,370,60,60,180,8,'#22334d');var e=u<.78?hh:0;if(e>.01)bx(c,370,240-180*e,60,180*e,8,'#30d158');T(c,'에너지',400,278,'#7cf29a',28,'center',900)},
  function(c,w,h,t){endBg(c,w,h);ln(c,30,250,466,250,'#64d2ff',5,[14,8]);bx(c,90,150,170,14,4,'#c58c50');ln(c,104,162,104,248,'#7a4f27',10);ln(c,246,162,246,248,'#7a4f27',10);bx(c,135,118,80,32,5,'#4f6fd8');var k=Math.floor(t/1.4)%2,y=k?150:250;ln(c,40,y,460,y,'#7cf29a',7,[16,9]);T(c,k?'기준면: 책상 면':'기준면: 바닥',370,80,'#7cf29a',30,'center',900,240);T(c,k?'0 J':'7.84 J',370,128,'#fff',36,'center',900)}
];
}catch(e){console.error(e)}
runScenes();
