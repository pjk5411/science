/* 생식과 유전 7차시 「수정란이 개체가 되는 과정」 · 장면 그림과 실험 연결
   실험: rp7-core.js 의 RP7.createCleave · createPath (글씨·도형은 RP3, 정자 그림은 RP5 를 빌려 씀)
   과학 약속: 수정으로 염색체 수 회복(23+23=46). 수정란의 초기 분열은 체세포분열이며 전체 크기는 거의 같고 세포 하나는 작아진다.
   수정은 수란관, 착상은 자궁 안쪽 벽. 모체와 태아의 혈액은 직접 섞이지 않는다.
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
bindLab('sc-cleave','#cvCv','#cvLog','#cvRe',function(){return RP7.createCleave()});
bindLab('sc-path','#phCv','#phLog','#phRe',function(){return RP7.createPath()});
}catch(e){console.error(e)}

try{
var E3=RP3,G=RP5,K=RP7,T3=E3.T,bx3=E3.box,el3=E3.el,dt3=E3.dot,ln3=E3.line;
function concept3(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,since=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,st,t,Math.max(0,t-since),ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;tt=(ts-t0)/1000;frame(tt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;tt=0;since=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};if(b.st!==st)since=tt;st=b.st;ok=b.ok;frame(tt)}});
}
function ez7(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
function note(c,str,y,px,col){bx3(c,110,(y||650)-10,900,80,20,'rgba(5,14,24,.95)','#ffd60a',3);T3(c,str,560,(y||650)+44,col||'#ffd60a',px||40,'center',900,860)}
/* 도입: 개구리알 → 올챙이 → 사람의 정자와 난자 */
concept3('sc-look','#lkCv',function(c,s,t,u){
  var i;
  T3(c,'개구리알',280,70,'#9fd3ff',44,'center',900);
  bx3(c,40,100,480,400,28,'#143a4d');
  [[150,200],[270,185],[390,215],[190,310],[320,300],[430,340],[120,400],[260,420],[370,420]].forEach(function(p,j){K.frogEgg(c,p[0],p[1]+Math.sin(t*1.1+j)*3,30)});
  if(s>=2){T3(c,'올챙이',840,70,'#7cf29a',44,'center',900);bx3(c,600,100,480,400,28,'#143a4d');
    [[760,200,.25],[950,300,2.9],[780,400,-.35]].forEach(function(p,j){K.tadpole(c,p[0]+Math.sin(t*.8+j*2)*30,p[1]+Math.cos(t*.7+j)*12,.95,p[2]+Math.sin(t*.9+j)*.15,t+j)});
    arrow(c,530,300,592,300,'#ffd60a',10)}
  if(s>=3){bx3(c,110,530,900,200,22,'rgba(5,14,24,.95)','#ffd60a',3);
    K.zona(c,250,630,62);K.ball(c,250,630,62);[[380,600,3.25],[410,660,2.95]].forEach(function(v,j){G.sperm(c,v[0]+Math.sin(t*1.6+j)*10,v[1],.55,v[2],t+j)});
    T3(c,'사람의 정자와 난자',750,612,'#fff',40,'center',900,520);T3(c,'만난 뒤에는 어떻게 될까?',750,680,'#ffd60a',40,'center',900,560)}
});
/* 수정 */
concept3('sc-c1','#c1Cv',function(c,s,t,u){
  var i;
  if(s<=1){
    K.zona(c,330,350,190);K.ball(c,330,350,190);
    [[640,200,3.4],[760,330,3.14],[650,480,2.85],[880,240,3.3],[900,450,2.95]].forEach(function(v,j){G.sperm(c,v[0]+Math.sin(t*1.4+j)*14,v[1]+Math.cos(t*1.2+j)*8,.95,v[2],t*1.5+j)});
    T3(c,'난자',330,650,'#fff',46,'center',900);T3(c,'정자',800,650,'#fff',46,'center',900);
    if(s===1){T3(c,'23개',330,100,'#ffb3d6',52,'center',900);T3(c,'23개',800,100,'#9fd3ff',52,'center',900)}
  }else{
    var k=s===2?ez7((u*.3)%1.5):1;
    K.zona(c,560,330,210);K.ball(c,560,330,210,{nuc:false});
    el3(c,480+k*40,320,52,48,'#8a62c4','#4f3391',4);
    el3(c,s===2?820-k*200:620,s===2?380-k*40:340,44,40,'#5a7fd0','#e8f4ff',3);
    if(s===2){note(c,'수정: 정자와 난자의 결합',620,44)}
    else if(s===3){T3(c,'정자 23개 + 난자 23개',560,70,'#fff',44,'center',900);note(c,'수정란 46개 = 체세포와 같음',620,42)}
    else {note(c,'일어나는 곳: 수란관',620,44);T3(c,'수정란',560,70,'#fff',48,'center',900)}
  }
});
/* 발생과 난할 */
concept3('sc-c2','#c2Cv',function(c,s,t,u,ok){
  var d;
  if(s<=1){
    K.cleave(c,190,330,110,0);
    T3(c,'수정란',190,520,'#fff',42,'center',900);
    if(s===1){arrow(c,340,330,500,330,'#ffd60a',12);arrow(c,680,330,760,330,'#ffd60a',12);
      K.many(c,590,330,70,false);K.fetus(c,930,340,1.15);T3(c,'개체',930,520,'#fff',42,'center',900);
      note(c,ok(1)?'발생':'수정란에서 개체가 되기까지',610,48)}
  }else{
    d=Math.min(3,(u*.55)%4.2);
    K.cleave(c,560,330,190,d);
    var n=1<<Math.max(0,Math.ceil(d-.3));
    T3(c,'세포 '+n+'개',560,80,'#fff',48,'center',900);
    note(c,s===2?'체세포분열을 빠르게 반복':ok(2)?'난할':'수정란의 초기 세포분열',620,46);
  }
});
/* 난할의 특징 */
concept3('sc-c3','#c3Cv',function(c,s,t,u,ok){
  var d=Math.min(3,(u*.45)%4.4);
  if(s<=0)d=0;
  T3(c,'난할',280,70,'#ffd9a8',46,'center',900);
  T3(c,'몸을 구성하는 세포',840,70,'#9fe8c4',42,'center',900,500);
  ln3(c,560,100,560,590,'rgba(255,255,255,.25)',3);
  K.cleave(c,280,340,84,d);K.soma(c,840,340,80,d);
  if(s===4){c.save();c.setLineDash([12,10]);el3(c,280,340,97,97,null,'#ffd60a',5);el3(c,840,340,84,84,null,'#ffd60a',5);c.restore()}
  if(s>=1)note(c,['','염색체 46개, 유전정보도 같아요','커지는 시기 없이 빠르게',ok(3)?'세포 수는 늘고, 하나는 작아져요':'세포 하나의 크기를 비교해 봐요','노란 점선은 처음 크기'][s],630,40);
});
/* 착상과 태반 */
function bud(c,x,y,t){K.fetus(c,x,y+Math.sin(t)*4,1.05)}
function placenta(c,s,t){
  var i,k;
  /* 자궁 벽 */
  c.fillStyle='#b4566a';c.beginPath();c.moveTo(40,40);c.lineTo(330,40);c.bezierCurveTo(230,200,230,480,330,610);c.lineTo(40,610);c.closePath();c.fill();
  /* 태반 */
  c.fillStyle='#8c3550';c.beginPath();c.moveTo(262,180);c.bezierCurveTo(400,190,420,450,268,480);c.bezierCurveTo(230,390,228,260,262,180);c.fill();
  c.strokeStyle='#f0b3bd';c.lineWidth=4;c.stroke();
  /* 양수 주머니와 태아 */
  el3(c,740,320,300,270,'rgba(150,200,255,.14)','rgba(200,225,255,.6)',5);
  bud(c,780,330,t);
  /* 탯줄 */
  c.lineCap='round';c.strokeStyle='#e8a6a0';c.lineWidth=30;c.beginPath();c.moveTo(380,330);c.bezierCurveTo(480,250,560,470,660,400);c.bezierCurveTo(720,370,720,350,752,350);c.stroke();
  c.strokeStyle='#8c3550';c.lineWidth=5;c.setLineDash([16,14]);c.stroke();c.setLineDash([]);
  T3(c,'자궁 벽',130,660,'#ffd7de',38,'center',900);T3(c,'태반',320,120,'#fff',40,'center',900);
  T3(c,'탯줄',520,230,'#fff',38,'center',900);T3(c,'태아',800,100,'#fff',40,'center',900);
  if(s>=4){
    k=(t*.3)%1;
    arrow(c,400,520,660,520,'#7cf29a',11);T3(c,'산소·영양소',530,572,'#7cf29a',34,'center',900,300);
    arrow(c,660,625,400,625,'#9fd3ff',11);T3(c,'이산화 탄소·노폐물',530,680,'#9fd3ff',34,'center',900,360);
    dt3(c,400+260*k,520,11,'#d8ffe8');dt3(c,660-260*k,625,11,'#dcefff');
  }
}
concept3('sc-c4','#c4Cv',function(c,s,t,u,ok){
  if(s>=3){placenta(c,s,t);return}
  c.save();c.translate(134,36);c.scale(.76,.76);K.womb(c);
  T3(c,'수란관',268,150,'#ffd7de',44,'center',900);T3(c,'난소',190,616,'#ffe0cc',44,'center',900);T3(c,'자궁',560,186,'#fff',48,'center',900);
  var v=s<=0?.3:s===1?.3+.7*ez7((u*.2)%1.4):1,p=K.at(v),n=v<.42?0:v<.54?1:v<.66?2:v<.76?3:4;
  if(n<=3)K.cleave(c,p[0],p[1],36,n);else K.many(c,p[0],p[1],36,v>.9);
  if(s===2){c.strokeStyle='#e88a9c';c.lineWidth=14;c.lineCap='round';c.beginPath();c.arc(p[0]+22,p[1]+4,48,-2.5,3.75);c.stroke();
    var r=56+((t*30)%30);el3(c,p[0]+10,p[1]+2,r,r,null,'rgba(255,214,10,'+(1-((t*30)%30)/30)+')',7)}
  c.restore();
  if(s===1)note(c,'수란관 → 자궁',650,44);
  if(s===2)note(c,ok(4)?'착상':'자궁 안쪽 벽에 파묻혀요',650,44);
});
/* 태어나기까지 */
concept3('sc-c5','#c5Cv',function(c,s,t,u){
  var i,j;
  if(s<=1){
    K.many(c,560,330,190,false);
    if(s===1)note(c,'체세포분열 → 세포 수 증가',620,44);
  }else if(s===2){
    T3(c,'세포',190,90,'#fff',44,'center',900);T3(c,'조직',560,90,'#fff',44,'center',900);T3(c,'기관',930,90,'#fff',44,'center',900);
    K.ball(c,190,320,100,{egg:false});
    for(i=0;i<3;i++)for(j=0;j<3;j++)K.ball(c,480+i*80+(j%2)*12,240+j*80,44,{egg:false});
    c.fillStyle='#e59f87';c.strokeStyle='#ffd9c4';c.lineWidth=7;c.beginPath();c.moveTo(905,200);c.bezierCurveTo(880,270,860,290,850,340);c.bezierCurveTo(835,450,970,480,1030,400);c.bezierCurveTo(1080,320,1020,220,945,260);c.bezierCurveTo(935,250,940,215,945,195);c.closePath();c.fill();c.stroke();
    arrow(c,305,320,420,320,'#ffd60a',10);arrow(c,700,320,815,320,'#ffd60a',10);
    T3(c,'예: 위',930,540,'#cfd8ea',36,'center',800);
    note(c,'세포 → 조직 → 기관',620,44);
  }else{
    el3(c,300,340,190,180,'rgba(150,200,255,.12)','rgba(200,225,255,.5)',4);
    K.fetus(c,300,350,.8);T3(c,'수정 후 약 8주',300,100,'#ffd60a',42,'center',900,460);
    if(s>=4){arrow(c,520,340,610,340,'#ffd60a',11);el3(c,850,340,250,240,'rgba(150,200,255,.12)','rgba(200,225,255,.5)',4);K.fetus(c,848,358,1.55);
      T3(c,'약 266일(38주)',850,70,'#ffd60a',42,'center',900,470)}
    note(c,s===3?'사람의 모습을 갖춘 태아':'태어날 때가 되었어요',640,44);
  }
});
/* 표지: 연못 속 개구리알과 올챙이 */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#12485c');g.addColorStop(1,'#041620');c.fillStyle=g;c.fillRect(0,0,W,H);
  var i;
  for(i=0;i<46;i++){var x=(i*233+t*6*(1+i%3))%W,y=H-((i*151+t*14*(1+i%2))%H);dt3(c,x,y,2+i%4,'rgba(190,230,255,.18)')}
  for(i=0;i<5;i++){c.strokeStyle='rgba(120,180,120,.35)';c.lineWidth=14;c.lineCap='round';var bx=1740+i*40,s=Math.sin(t*.7+i)*30;c.beginPath();c.moveTo(bx,H);c.bezierCurveTo(bx-30,H-200,bx+s,H-330,bx+s*1.4-20,H-440-i*40);c.stroke()}
  [[1230,330],[1330,285],[1420,355],[1300,405],[1215,455],[1395,460],[1500,295],[1520,420],[1330,520],[1460,525],[1150,370],[1590,355]].forEach(function(p,j){K.frogEgg(c,p[0]+Math.sin(t*.6+j)*5,p[1]+Math.cos(t*.7+j)*5,33)});
  [[1620,170,-.3,0],[1120,610,.15,2],[1660,620,3.4,4]].forEach(function(v){K.tadpole(c,v[0]+Math.sin(t*.5+v[3])*45,v[1]+Math.cos(t*.45+v[3])*18,1.35,v[2]+Math.sin(t*.8+v[3])*.12,t+v[3])});
};
function endBg7(c,w,h){c.fillStyle='#10202f';c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg7(c,w,h);var k=ez7((t*.3)%1.4);K.zona(c,248,150,92);K.ball(c,248,150,92,{nuc:false});el3(c,226+k*12,146,22,20,'#8a62c4','#4f3391',2);el3(c,390-k*122,170-k*18,19,17,'#5a7fd0','#e8f4ff',2)},
  function(c,w,h,t){endBg7(c,w,h);K.cleave(c,248,150,105,Math.min(3,(t*.6)%4.2))},
  function(c,w,h,t){endBg7(c,w,h);el3(c,248,150,140,136,'rgba(150,200,255,.12)','rgba(200,225,255,.5)',3);K.fetus(c,246,158+Math.sin(t)*3,.95)}
];
}catch(e){console.error(e)}
runScenes();
