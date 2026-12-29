/* 생식과 유전 1차시 「세포분열이 필요한 까닭」 · 장면 그림과 실험 연결
   실험: rp1-core.js 의 RP1.createCut · createDye · createGrow
   과학 약속: 세포는 자라고 나누어지기를 되풀이한다. 몸이 커지는 것은 주로 세포의 수가 늘어나기 때문이다.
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
bindLab('sc-cut','#ctCv','#ctLog','#ctRe',function(){return RP1.createCut()});
bindLab('sc-dye','#dyCv','#dyLog','#dyRe',function(){return RP1.createDye()});
bindLab('sc-grow','#grCv','#grLog','#grRe',function(){return RP1.createGrow()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,E=RP1,T=E.T,bx=E.box,lg=E.lg,rg=E.rg,dt=E.dot;
function el(c,x,y,rx,ry,a,f,l,w){c.beginPath();c.ellipse(x,y,rx,ry,a||0,0,TAU);if(f){c.fillStyle=f;c.fill()}if(l){c.strokeStyle=l;c.lineWidth=w||2;c.stroke()}}
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;tt=(ts-t0)/1000;frame(tt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};st=b.st;ok=b.ok;frame(tt)}});
}

/* 금붕어 (옆모습, 머리가 오른쪽). (x,y) 몸 가운데, 몸 길이 약 200k */
function fish(c,x,y,k,t,flip){
  c.save();c.translate(x,y);c.scale(flip?-k:k,k);c.lineJoin='round';c.lineCap='round';
  var w=Math.sin(t*3)*10;
  /* 꼬리지느러미 */
  c.beginPath();c.moveTo(-62,0);c.bezierCurveTo(-100,-14,-112,-70+w,-156,-58+w);c.bezierCurveTo(-136,-28+w,-126,-10+w,-118,w*.6);c.bezierCurveTo(-126,12+w,-136,32+w,-154,60+w);c.bezierCurveTo(-110,70+w,-96,16,-62,0);c.closePath();
  c.fillStyle=lg(c,-156,0,-62,0,[[0,'rgba(255,196,120,.85)'],[1,'#f08a2a']]);c.fill();c.strokeStyle='rgba(160,70,10,.55)';c.lineWidth=2;
  [-40,-20,0,22,42].forEach(function(v){c.beginPath();c.moveTo(-68,v*.12);c.quadraticCurveTo(-104,v*.6,-140,v+w);c.stroke()});
  /* 등지느러미 */
  c.beginPath();c.moveTo(-34,-48);c.bezierCurveTo(-30,-92,22,-96,42,-52);c.bezierCurveTo(16,-62,-10,-60,-34,-48);c.fillStyle='#f39a38';c.fill();c.stroke();
  /* 몸 */
  c.beginPath();c.moveTo(-70,-8);c.bezierCurveTo(-40,-66,54,-72,94,-22);c.bezierCurveTo(108,-6,104,10,90,22);c.bezierCurveTo(48,66,-36,58,-70,10);c.closePath();
  c.fillStyle=lg(c,0,-60,0,56,[[0,'#d9480f'],[.45,'#ff8a1f'],[1,'#ffd9a0']]);c.fill();c.strokeStyle='#a5430b';c.lineWidth=2.4;c.stroke();
  /* 비늘 */
  c.strokeStyle='rgba(150,60,5,.4)';c.lineWidth=1.8;
  for(var i=0;i<6;i++)for(var j=-2;j<=2;j++){var sx=-44+i*18+(j%2?9:0),sy=j*16;if(sx>44||Math.abs(sy)>44-Math.abs(sx)*.4)continue;c.beginPath();c.arc(sx,sy,10,-1.1,1.1);c.stroke()}
  /* 아가미 · 눈 · 입 · 가슴지느러미 */
  c.beginPath();c.moveTo(52,-38);c.bezierCurveTo(38,-14,38,14,52,36);c.strokeStyle='rgba(150,60,5,.7)';c.lineWidth=2.6;c.stroke();
  dt(c,74,-17,13,'#fff6e6');dt(c,76,-17,8,'#161008');dt(c,79,-20,2.8,'#fff');
  c.beginPath();c.moveTo(101,6);c.quadraticCurveTo(92,10,88,7);c.stroke();
  c.beginPath();c.moveTo(34,18);c.bezierCurveTo(18,26,-4,48,8+w*.3,58);c.bezierCurveTo(30,54,44,36,44,22);c.closePath();c.fillStyle='rgba(255,176,86,.92)';c.fill();c.stroke();
  c.restore();
}
function weed(c,x,base,h,t,col){c.strokeStyle=col;c.lineCap='round';for(var i=0;i<3;i++){var dx=(i-1)*24,hh=h*(1-i*.17),s=Math.sin(t*1.1+i*1.7+x)*18;c.lineWidth=13-i*2;c.beginPath();c.moveTo(x+dx,base);c.bezierCurveTo(x+dx-20,base-hh*.35,x+dx+26,base-hh*.65,x+dx+s,base-hh);c.stroke()}}
function water(c,W,H,t){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#2a7f9e'],[.55,'#134a69'],[1,'#08243a']]);c.fillRect(0,0,W,H);
  c.save();c.globalAlpha=.09;for(var i=0;i<6;i++){var x=W*(i+.3)/6+Math.sin(t*.4+i)*30;E.poly(c,[[x,0],[x+W*.04,0],[x-W*.06,H],[x-W*.16,H]],'#fff')}c.restore();
  c.fillStyle=lg(c,0,H*.88,0,H,[[0,'#b79a63'],[1,'#6d5833']]);c.beginPath();c.moveTo(0,H);c.lineTo(0,H*.91);c.bezierCurveTo(W*.25,H*.86,W*.45,H*.95,W*.65,H*.9);c.bezierCurveTo(W*.82,H*.86,W*.92,H*.92,W,H*.89);c.lineTo(W,H);c.fill();
  for(var j=0;j<40;j++){var px=((Math.abs(Math.sin(j*12.9898+4.1)*43758.5453)%1)*W),py=H*.925+(((Math.abs(Math.sin(j*78.233+1.3)*24634.6345)%1)*31))/31*H*.065;el(c,px,py,6+(j%5)*2,4+(j%3)*2,0,['#8d7a52','#c9b383','#70603f'][j%3])}
  weed(c,W*.06,H*.93,H*.34,t,'#2f8f52');weed(c,W*.93,H*.92,H*.42,t,'#3ba05c');
  for(var b=0;b<14;b++){var by=H-((t*(30+b*3)+b*97)%H),bx0=W*(Math.abs(Math.sin(b*12.9898+4.1)*43758.5453)%1)+Math.sin(t*2+b)*8;c.strokeStyle='rgba(220,245,255,.5)';c.lineWidth=2;c.beginPath();c.arc(bx0,by,3+b%4*2,0,TAU);c.stroke()}
}
/* 세포 (동물 세포 모형). q = 가운데가 잘록해지는 정도(0~1.0), nuc 핵 */
function cell(c,x,y,r,q){
  q=q||0;
  if(q>=.999){[-1,1].forEach(function(s){el(c,x+s*r*1.04,y,r,r*.95,0,'#cdeedb','#2f7d55',4);el(c,x+s*r*1.04,y,r*.3,r*.3,0,'#7b62c9','#3f2d86',3)});return}
  var d=r*1.04*q,neck=r*(1-.92*q*q);
  c.beginPath();c.moveTo(x,y-neck);
  c.bezierCurveTo(x+d*.45,y-neck,x+d*.3,y-r*.95,x+d,y-r*.95);c.bezierCurveTo(x+d+r*1.32,y-r*.95,x+d+r*1.32,y+r*.95,x+d,y+r*.95);c.bezierCurveTo(x+d*.3,y+r*.95,x+d*.45,y+neck,x,y+neck);
  c.bezierCurveTo(x-d*.45,y+neck,x-d*.3,y+r*.95,x-d,y+r*.95);c.bezierCurveTo(x-d-r*1.32,y+r*.95,x-d-r*1.32,y-r*.95,x-d,y-r*.95);c.bezierCurveTo(x-d*.3,y-r*.95,x-d*.45,y-neck,x,y-neck);c.closePath();
  c.fillStyle='#cdeedb';c.fill();c.strokeStyle='#2f7d55';c.lineWidth=4;c.stroke();
  if(q<.25)el(c,x,y,r*.3*(1+q),r*.3,0,'#7b62c9','#3f2d86',3);else[-1,1].forEach(function(s){el(c,x+s*d*.95,y,r*.28,r*.3,0,'#7b62c9','#3f2d86',3)});
}
/* 돋보기 속 세포 무리: n 열 × m 행, 세포 크기는 같음 */
function lens(c,x,y,R,fromx,fromy,cols){
  c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=3;c.beginPath();c.moveTo(fromx,fromy);c.lineTo(x,y-R);c.stroke();dt(c,fromx,fromy,7,'#ffd60a');
  c.save();c.beginPath();c.arc(x,y,R,0,TAU);c.fillStyle='#e9f7ee';c.fill();c.clip();
  for(var i=-4;i<=4;i++)for(var j=-4;j<=4;j++){var px=x+i*44+(j%2?22:0),py=y+j*40;bx(c,px-21,py-19,42,38,7,'#bfe6cd','#2f7d55',2);el(c,px+3,py,7,7,0,'#7b62c9')}
  c.restore();el(c,x,y,R,R,0,null,'#ffd60a',5);
}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  water(c,W,H,t);
  if(s>=1){fish(c,270,330+Math.sin(t)*10,.85,t);E.box(c,130,470,280,64,16,'rgba(5,14,24,.8)');T(c,'어린 금붕어',270,515,'#ffd60a',40)}
  else{fish(c,560,360+Math.sin(t)*10,1.3,t)}
  if(s>=2){fish(c,780,310+Math.sin(t+2)*10,2,t*.8);E.box(c,640,470,300,64,16,'rgba(5,14,24,.8)');T(c,'다 자란 금붕어',790,515,'#9fd3ff',40)}
  if(s>=3){E.box(c,130,40,860,110,20,'rgba(5,14,24,.85)','#7cf29a',3);T(c,'몸이 커질 때, 세포는?',560,115,'#fff',56)}
});
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  water(c,W,H,t);
  if(s<=2){
    fish(c,250,235,.75,t);fish(c,770,245,1.55,t*.8);
    T(c,'▶',480,230,'#fff',56);
    if(s>=1){E.box(c,330,30,460,70,18,'rgba(5,14,24,.85)','#ffd60a',3);T(c,ok(1)?'성장':'몸이 자라는 것',560,78,'#ffd60a',42)}
    if(s>=2){lens(c,260,525,155,250,250,1);lens(c,830,525,155,760,260,1);E.box(c,460,470,200,130,18,'rgba(5,14,24,.88)');T(c,'세포의 크기',560,520,'#fff',32);T(c,'비슷해요',560,570,'#7cf29a',36);E.box(c,380,690,360,56,14,'rgba(5,14,24,.88)');T(c,ok(2)?'세포의 수가 늘었어요':'무엇이 늘었을까?',560,729,'#ffd60a',32)}
  }else{
    E.box(c,0,0,W,H,0,'rgba(5,14,24,.82)');
    if(s===3){var q=Math.min(1,Math.max(0,((t%5)-.8)/2.6));cell(c,560,380,150,q);T(c,'세포분열',560,110,'#ffd60a',56);T(c,q<.999?'세포 1개':'세포 2개',560,660,'#fff',48)}
    else{var ph=(t%8)/8,y=330;T(c,'자라고 나누어지기를 되풀이해요',560,90,'#ffd60a',46);
      if(ph<.4){var r=70+55*(ph/.4);cell(c,560,y,r,0);T(c,'① 세포가 자라요',560,620,'#fff',44)}
      else if(ph<.75){var q2=Math.min(1,(ph-.4)/.28);cell(c,560,y,125*(1-.38*q2),q2);T(c,'② 나누어져요',560,620,'#fff',44)}
      else{var g=(ph-.75)/.25,r2=78+40*g;[-1,1].forEach(function(k){cell(c,560+k*(r2+24),y,r2,0)});T(c,'③ 나누어진 세포도 다시 자라요',560,620,'#fff',44)}}
  }
});
/* 표면적·부피 비교 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  c.fillStyle='#0c1824';c.fillRect(0,0,W,H);
  var P1=E.iso(280,250,76),P2=E.iso(820,262,54);
  E.pieces(c,P1,[0,0,0],[0,0,0]);E.pieces(c,P2,[1,1,1],[1,1,1]);
  T(c,'큰 조각 1개',280,62,'#ffd60a',40);T(c,'작은 조각 8개',820,62,'#9fd3ff',40);
  if(s>=4){E.section(c,150,650,2,70,E.depth(10));E.section(c,960,650,1,70,E.depth(10))}
  var rows=[['표면적','24 cm²','48 cm²',1],['부피','8 cm³','8 cm³',2],['표면적÷부피','3','6',3]];
  rows.forEach(function(v,i){var y=440+i*88,on=s>=v[3];bx(c,250,y,620,76,14,s===v[3]?'#5a4700':'#1b2a3e',s===v[3]?'#ffd60a':'rgba(255,255,255,.2)',s===v[3]?4:2);T(c,v[0],560,y+50,'#cfe0ff',32);T(c,on?v[1]:'?',335,y+52,'#fff',40);T(c,on?v[2]:'?',785,y+52,'#fff',40)});
  if(s>=4){T(c,'가운데는',150,540,'#ffd60a',28);T(c,'가운데까지',960,540,'#ff9daa',28)}
});
/* 물질 교환 */
function exch(c,x,y,r,t,n){
  el(c,x,y,r,r*.93,0,rg(c,x,y,r*.1,r,[[0,'#9aa7a0'],[Math.max(.12,1-85/r),'#a9bfae'],[1,'#d3f2df']]),'#2f7d55',8);
  el(c,x,y,r*.2,r*.2,0,'#7b62c9','#3f2d86',3);
  for(var i=0;i<n;i++){var a=i/n*TAU,f=(t*.3+i*.13)%1,inn=r+55-f*(55+Math.min(80,r*.6));dt(c,x+Math.cos(a)*inn,y+Math.sin(a)*inn*.93,10,'#fff');el(c,x+Math.cos(a)*inn,y+Math.sin(a)*inn*.93,10,10,0,null,'#1f6feb',3)}
  for(var j=0;j<Math.round(n/2);j++){var a2=(j+.5)/Math.round(n/2)*TAU+.15,f2=(t*.25+j*.19)%1,o=r*.55+f2*(r*.45+60),px=x+Math.cos(a2)*o,py=y+Math.sin(a2)*o*.93;E.poly(c,[[px,py-11],[px+10,py+8],[px-10,py+8]],'#ff9d8f','#6b1f17',2)}
}
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  c.fillStyle='#0c1824';c.fillRect(0,0,W,H);
  if(s<=1){exch(c,560,380,170,t,14);if(s===1){T(c,ok(4)?'세포막':'세포를 둘러싼 막',930,130,'#7cf29a',42);c.strokeStyle='#7cf29a';c.lineWidth=4;c.beginPath();c.moveTo(860,150);c.lineTo(690,268);c.stroke();T(c,'필요한 물질 ○ 들어옴',560,70,'#fff',40);T(c,'필요하지 않은 물질 ▲ 나감',560,720,'#ff9d8f',40)}}
  else if(s<=3){exch(c,250,390,110,t,10);exch(c,760,390,270,t,16);T(c,'작은 세포',250,70,'#fff',40);T(c,'커진 세포',760,62,'#fff',40);
    if(s===3){E.box(c,590,330,340,120,18,'rgba(5,10,18,.92)','#ff9d8f',3);T(c,'가운데까지',760,380,'#ff9d8f',38);T(c,'닿기 어려워요',760,428,'#ff9d8f',38)}}
  else{var g=Math.min(1,(t%6)/1.5);var q=Math.min(1,g);if(q<.999){cell(c,560,390,190,q)}else{cell(c,560,390,135,1)}T(c,'세포분열을 하면',560,90,'#fff',46);T(c,'부피에 대한 표면적의 비가 커져요',560,690,'#7cf29a',46)}
});
/* 표지: 어항 속 크고 작은 금붕어 (답·단서 없음) */
COVER=function(c,W,H,t){
  water(c,W,H,t);
  fish(c,1390+Math.sin(t*.5)*40,470+Math.sin(t*.8)*18,2.3,t);
  fish(c,930+Math.sin(t*.7+2)*50,620+Math.sin(t)*14,.7,t*1.3);
  fish(c,1710+Math.sin(t*.6+4)*36,205+Math.sin(t*1.1)*12,.55,t*1.4,true);
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(5,16,28,.8)'],[.38,'rgba(5,16,28,.45)'],[.55,'rgba(5,16,28,0)']]);c.fillRect(0,0,W,H);
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#1d2f45'],[1,'#0b121c']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var q=Math.min(1,Math.max(0,((t%4)-.8)/2));cell(c,248,150,72,q);T(c,q<.999?'1개':'2개',248,280,'#fff',34)},
  function(c,w,h,t){endBg(c,w,h);var k=(t%5)<2?0:1,g=Math.min(1,Math.max(0,(t%5-2)));E.pieces(c,E.iso(248,135,44),[k,k,k],[g,g,g]);T(c,k?'표면적 48 · 부피 8':'표면적 24 · 부피 8',248,282,'#ffe9a8',32)},
  function(c,w,h,t){endBg(c,w,h);exch(c,248,152,80,t,10)}
];
}catch(e){console.error(e)}
runScenes();
