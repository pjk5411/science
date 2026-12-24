/* 생식과 유전 6차시 「체세포분열과 생식세포 형성 과정 비교」 · 장면 그림과 실험 연결
   실험: rp6-core.js 의 RP6.createSide · createSort (세포·염색체 그림은 RP3 · RP5 를 빌려 씀)
   과학 약속: 두 분열 모두 분열 전에 DNA 복제 1번. 체세포분열은 1번(딸세포 2개, 염색체 수 그대로),
   감수분열은 연속 2번(딸세포 4개, 염색체 수 절반). 상동염색체의 짝짓기는 감수분열에서만 그린다.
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
bindLab('sc-side','#sdCv','#sdLog','#sdRe',function(){return RP6.createSide()});
bindLab('sc-cmp','#cpCv','#cpLog','#cpRe',function(){return RP6.createSort()});
}catch(e){console.error(e)}

try{
var E3=RP3,G=RP5,K=RP6,T3=E3.T,bx3=E3.box,el3=E3.el,dt3=E3.dot,ln3=E3.line;
function concept3(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,since=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,st,t,Math.max(0,t-since),ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;tt=(ts-t0)/1000;frame(tt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;tt=0;since=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};if(b.st!==st)since=tt;st=b.st;ok=b.ok;frame(tt)}});
}
function ez6(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
/* 두 분열을 나란히: a = 체세포분열 진행값, b = 감수분열 진행값 */
function names6(c){T3(c,'체세포분열',280,58,'#9fd3ff',44,'center',900);T3(c,'감수분열',840,58,'#ffb3d6',44,'center',900);ln3(c,560,100,560,600,'rgba(255,255,255,.25)',3)}
function two(c,y,a,b,t,s){s=s||.6;K.pair(c,280,y,s,0,a,t);K.pair(c,840,y,s,1,b,t)}
function cap(c,x,y,str,col){bx3(c,x-262,y-46,524,70,16,'rgba(255,255,255,.09)');T3(c,str,x,y+2,col||'#fff',32,'center',800,500)}
function skin(c,x,y,t,fill){
  var i,j;bx3(c,x,y,470,300,26,'#3a2730');
  for(i=0;i<5;i++)for(j=0;j<3;j++){
    var cx=x+52+i*92,cy=y+56+j*94,hole=(i===2&&j<2)||(i===1&&j===0)||(i===3&&j===0),k=hole?fill(i,j):1;
    if(k<=0)continue;
    c.save();c.globalAlpha=k;el3(c,cx,cy,43,41,hole?'#f2c1a8':'#e0a58e',hole?'#fff0d8':'#8c5a50',4);dt3(c,cx,cy,13,'#8a62c4');c.restore();
  }
}
/* 도입 */
concept3('sc-look','#lkCv',function(c,s,t,u){
  var k=(t*.18)%1.3;
  T3(c,'까진 피부가 아물 때',290,80,'#9fd3ff',38,'center',900,480);
  skin(c,55,185,t,function(i,j){return s>=1?ez6((k-.15-(j?0:.25)-Math.abs(i-2)*-.1)*3):0});
  if(s>=2){T3(c,'정자와 난자를 만들 때',830,80,'#ffb3d6',38,'center',900,480);
    G.egg(c,830,280,130);
    [[640,180,.45],[1020,210,2.6],[960,410,-2.4]].forEach(function(v,i){G.sperm(c,v[0],v[1]+Math.sin(t*1.5+i)*8,.9,v[2],t+i)});}
  if(s>=3){bx3(c,110,540,900,160,22,'rgba(5,14,24,.95)','#ffd60a',3);T3(c,'두 가지 분열은',560,604,'#fff',40,'center',900,850);T3(c,'같은 방법으로 일어날까?',560,668,'#ffd60a',46,'center',900,850)}
});
/* 같은 점 */
concept3('sc-c1','#c1Cv',function(c,s,t,u,ok){
  names6(c);
  var k=ez6(u*.4),p;
  if(s<=1){p=s===1?k*.95:0;two(c,350,p,p,t)}
  else if(s===2){two(c,350,1+k*.999,1+k*.999,t)}
  else if(s===3){var w=(u*.3)%1.4;two(c,350,w<.6?2+ez6(w/.6):3+ez6((w-.6)/.6)*.8,w<.6?2+ez6(w/.6):3+ez6((w-.6)/.6)*.8,t)}
  else {two(c,350,4+k,4+k,t)}
  var msg=['분열 전의 두 세포','DNA 복제 1번',ok(1)?'두 가닥의 염색분체':'두 가닥의 염색체','가운데에 배열 → 양쪽 끝으로 이동','세포질 분열 (감수분열은 한 번 더)'][Math.min(s,4)];
  bx3(c,180,640,760,80,20,'rgba(5,14,24,.95)','#ffd60a',3);T3(c,msg,560,694,'#ffd60a',40,'center',900,720);
});
/* 염색체의 행동 */
concept3('sc-c2','#c2Cv',function(c,s,t,u,ok){
  names6(c);
  var k=ez6(u*.45),a,b,L='',R='';
  if(s<=0){two(c,340,1,1,t)}
  else if(s===1){two(c,340,1+k*.999,1+k*.999,t);L='짝을 짓지 않아요';R=ok(2)?'2가 염색체':'짝을 지어 붙어요'}
  else if(s===2){a=2+k;two(c,340,a,a,t);L='하나씩 가운데에';R='짝을 지은 채 가운데에'}
  else if(s===3){a=3+ez6((u*.3)%1.3)*.85;two(c,340,a,a,t);L='염색분체가 분리';R='상동염색체가 분리'}
  else {b=5+ez6(((u*.18)%1.3))*2;two(c,340,5,b,t);L='분열이 끝났어요';R='두 번째: 염색분체가 분리'}
  var head=['분열 전','전기','중기','후기','한 번 더'][Math.min(s,4)];
  T3(c,head,560,650,'#ffd60a',40,'center',900);
  if(s>=1){cap(c,280,714,L,'#9fd3ff');cap(c,840,714,R,'#ffb3d6')}
});
/* 결과 */
concept3('sc-c3','#c3Cv',function(c,s,t,u,ok){
  names6(c);two(c,265,5,8,t,.55);
  var rows=[['분열 횟수','1번','연속 2번'],['딸세포 수','2개','4개'],['염색체 수','모세포와 같음',ok(3)?'모세포의 절반':'?'],['유전정보','모세포와 같음','모세포와 다름']];
  rows.forEach(function(r,i){
    if(s<i+1)return;var y=470+i*70,on=s===i+1;
    bx3(c,20,y,1080,62,14,on?'#2b4a6b':'#172b40',on?'#ffd60a':'#2d4560',on?4:2);
    T3(c,r[1],200,y+42,'#fff',34,'center',900,350);T3(c,r[0],560,y+42,'#ffd60a',34,'center',900,260);T3(c,r[2],920,y+42,'#fff',34,'center',900,350);
  });
});
/* 의미 */
concept3('sc-c4','#c4Cv',function(c,s,t,u,ok){
  if(s<=1){
    var n=s<1?1:Math.min(3,Math.floor(u*.9)%5),N=Math.pow(2,n),cols=N>4?4:N>1?2:1,rows=N/cols,r=s<1?100:[110,100,90,82][n];
    T3(c,s<1?'몸을 구성하는 세포':'체세포분열로 세포 수가 늘어나요',560,90,'#9fd3ff',44,'center',900,1000);
    for(var i=0;i<N;i++){var x=560+(i%cols-(cols-1)/2)*r*2.15,y=380+(Math.floor(i/cols)-(rows-1)/2)*r*2.05;el3(c,x,y,r,r*.92,'rgba(92,190,140,.22)','#7fd9a8',6);el3(c,x,y,r*.42,r*.38,'rgba(138,98,196,.5)','#b79be0',4)}
    if(s===1){T3(c,(ok(4)?'성장 · ':'')+'손상된 세포 대체',560,700,'#ffd60a',44,'center',900,1000)}
  }else if(s===2){
    T3(c,'감수분열로 생식세포를 만들어요',560,90,'#ffb3d6',44,'center',900,1000);
    G.egg(c,330,390,160);[[760,270,-.2],[930,400,.2],[760,540,.1]].forEach(function(v,i){G.sperm(c,v[0],v[1]+Math.sin(t*1.4+i)*8,1.2,v[2],t+i)});
    T3(c,'난자',330,650,'#fff',46,'center',900);T3(c,'정자',830,650,'#fff',46,'center',900);
  }else if(s===3){
    var k=ez6((u*.3)%1.4);
    T3(c,'사람의 염색체 수',560,80,'#fff',44,'center',900);
    G.sperm(c,230+k*70,250,1.2,0,t);G.egg(c,520,250,115);
    T3(c,'정자 23개',210,440,'#9fd3ff',40,'center',900);T3(c,'난자 23개',800,265,'#ffb3d6',40,'left',900);
    arrow(c,520,390,520,480,'#ffd60a',10);
    el3(c,520,585,105,92,'rgba(92,190,140,.22)','#7fd9a8',6);T3(c,'46개',520,602,'#fff',48,'center',900);
    T3(c,'세대를 거듭해도',860,570,'#7cf29a',38,'center',900,420);T3(c,(ok(5)?'일정':'부모와 같은 수'),860,628,'#7cf29a',42,'center',900,420);
  }else{
    T3(c,'생식기관에서 생식세포가 만들어질 때',560,80,'#fff',42,'center',900,1040);
    var x=[[140,340]],m=[[420,220],[420,460]],i2;
    G.cell(c,140,350,95,85,[0,1,2,3]);
    arrow(c,245,315,315,250,'#9fd3ff',9);arrow(c,245,385,315,450,'#9fd3ff',9);
    m.forEach(function(v){G.cell(c,v[0],v[1],90,80,[0,1,2,3])});
    arrow(c,525,220,640,220,'#ffb3d6',9);arrow(c,525,460,640,460,'#ffb3d6',9);
    /* 두 세포가 각각 감수분열을 하므로 정자는 4개씩, 모두 8개 */
    [180,260,420,500].forEach(function(y,a){[760,940].forEach(function(x,b){var j=a*2+b;G.sperm(c,x+Math.sin(t*1.4+j)*6,y,.65,0,t+j)})});
    bx3(c,40,600,500,120,18,'#14263a','#5fb6f2',3);T3(c,'① 체세포분열',290,650,'#9fd3ff',38,'center',900,470);T3(c,'세포 수를 늘려요',290,698,'#fff',32,'center',800,470);
    bx3(c,580,600,500,120,18,'#1d2334','#f27fb4',3);T3(c,'② 감수분열',830,650,'#ffb3d6',38,'center',900,470);T3(c,'생식세포를 만들어요',830,698,'#fff',32,'center',800,470);
    T3(c,'정소의 예 (간단한 모형)',850,350,'#cfd8ea',28,'center',700,320);
  }
});
/* 표지: 똑같은 세포 두 개 (수·결과 없음) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1b2a55');g.addColorStop(1,'#07121f');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<40;i++){var x=(i*233+t*8*(1+i%3))%W,y=(i*151)%H;dt3(c,x,y,2+i%3,'rgba(190,215,255,.22)')}
  [[1350,250,'#5fb6f2',0],[1620,520,'#f27fb4',2.2]].forEach(function(v){
    var x=v[0]+Math.sin(t*.5+v[3])*10,y=v[1]+Math.cos(t*.4+v[3])*8,i;
    el3(c,x,y,215,190,'rgba(92,190,140,.14)',v[2],8);
    E3.membrane(c,x,y,130,1);
    for(i=0;i<4;i++)E3.thread(c,x,y,122,i,0,t);
  });
};
function endBg6(c,w,h){c.fillStyle='#10202f';c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg6(c,w,h);K.pair(c,248,150,.47,0,Math.min(1,(t*.35)%1.4),t)},
  function(c,w,h,t){endBg6(c,w,h);K.pair(c,126,150,.25,0,5,t);K.pair(c,372,150,.25,1,8,t);ln3(c,248,30,248,270,'rgba(255,255,255,.3)',2)},
  function(c,w,h,t){endBg6(c,w,h);var k=(t*.35)%1;G.egg(c,330,150,80);G.sperm(c,60+k*140,150,.8,0,t)}
];
}catch(e){console.error(e)}
runScenes();
