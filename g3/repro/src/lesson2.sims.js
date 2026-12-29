/* 생식과 유전 2차시 「염색체와 유전자」 · 장면 그림과 실험 연결
   실험: rp2-core.js 의 RP2.createFly · createCoil · createPair
   과학 약속: 유전자는 DNA의 일부분, 분열할 때의 X 모양은 염색체 1개(두 가닥은 유전정보가 같음),
   크기와 모양이 같은 두 염색체는 아버지와 어머니에게서 하나씩 물려받는다.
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
bindLab('sc-fly','#flCv','#flLog','#flRe',function(){return RP2.createFly()});
bindLab('sc-coil','#coCv','#coLog','#coRe',function(){return RP2.createCoil()});
bindLab('sc-pair','#prCv','#prLog','#prRe',function(){return RP2.createPair()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,E=RP2,T=E.T,bx=E.box,el=E.el,lg=E.lg,rg=E.rg,dt=E.dot,ln=E.line,GC=E.GC;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;tt=(ts-t0)/1000;frame(tt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};st=b.st;ok=b.ok;frame(tt)}});
}

function bgc(c,W,H){c.fillStyle='#0c1824';c.fillRect(0,0,W,H)}
/* 뭉실한 세포와 핵. coiled: 핵 속에 막대 모양 염색체 */
function cell(c,x,y,r,t,coiled){
  el(c,x,y,r*1.04,r*.95,0,rg(c,x-r*.3,y-r*.3,r*.1,r*1.3,[[0,'#e4f6ec'],[1,'#a9d8c0']]),'#2f7d55',6);
  for(var i=0;i<9;i++){var a=i*2.4,d=r*(.72+.1*(i%2));el(c,x+Math.cos(a)*d,y+Math.sin(a)*d*.9,r*.05,r*.026,a,'rgba(47,125,85,.45)')}
  if(!coiled){el(c,x,y,r*.55,r*.52,0,rg(c,x,y,r*.1,r*.6,[[0,'#cfc2f4'],[1,'#a48fdd']]),'#4b2f9a',5);
    for(var k=0;k<7;k++){c.strokeStyle='rgba(66,35,140,.8)';c.lineWidth=Math.max(2,r*.013);c.beginPath();for(var j=0;j<=40;j++){var u=j/40,px=x+Math.sin(u*9+k*2.1)*r*.3*Math.sin(u*3+k)+Math.cos(k*.9)*r*.18,py=y+Math.cos(u*7+k*1.3)*r*.24*Math.cos(u*2+k*.7)+Math.sin(k*1.7)*r*.17+Math.sin(t+k)*2;if(j)c.lineTo(px,py);else c.moveTo(px,py)}c.stroke()}}
  else{[[-.3,-.22,.5,.42],[.18,-.3,.4,.3],[.34,.08,.3,.5],[-.06,.14,.42,.4],[-.36,.2,.3,.5],[.08,.36,.24,.5]].forEach(function(v,i){c.save();c.translate(x+v[0]*r,y+v[1]*r);c.rotate(i*1.15-2+Math.sin(t*.8+i)*.05);E.chrom(c,0,-v[2]*r*.5,{len:v[2]*r,w:r*.085,cen:v[3]});c.restore()})}
}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  bgc(c,W,H);
  cell(c,290,390,235,t,false);cell(c,830,390,235,t,true);
  T(c,'분열 전의 세포',290,100,'#fff',46);T(c,'분열 중인 세포',830,100,'#fff',46);
  if(s>=1){el(c,290,390,140,132,0,null,'#ffd60a',5);el(c,830,390,160,150,0,null,'#ffd60a',5)}
  if(s>=2){bx(c,130,660,860,76,18,'rgba(5,14,24,.9)','#7cf29a',3);T(c,'이 속에 담긴 것은 무엇일까?',560,712,'#fff',42)}
});
/* 핵 → DNA → 유전자 */
var WAVE=[[330,390],[430,230],[540,480],[640,250],[730,520],[840,290],[940,450],[1060,330]];
function strand(c,t,hiG,hiN){
  var P=[],i;for(i=0;i<=300;i++){var p=E.catmull(WAVE,i/300);P.push([p[0],p[1]+Math.sin(i*.05+t)*4])}
  function seg(a,b,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();for(var k=a;k<=b;k++){if(k===a)c.moveTo(P[k][0],P[k][1]);else c.lineTo(P[k][0],P[k][1])}c.stroke()}
  if(hiN)seg(0,300,'rgba(255,255,255,.25)',30);
  seg(0,300,hiG&&!hiN?'rgba(230,221,255,.35)':'#e6ddff',10);
  var G=[[40,68],[130,165],[232,252]];
  if(hiG||hiN)G.forEach(function(g,k){seg(g[0],g[1],hiN?'rgba(120,110,160,.95)':GC[k],hiN?12:24)});
  return {P:P,G:G};
}
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  bgc(c,W,H);
  cell(c,150,390,128,t,false);T(c,'세포',150,570,'#fff',38);T(c,'핵',150,210,'#cfc2f4',38);ln(c,[150,224],[150,330],'#cfc2f4',4);
  if(s<1)return;
  ln(c,[190,335],[330,390],'#ffd60a',3);dt(c,190,335,8,'#ffd60a');
  var S=strand(c,t,s>=3,s>=4);
  T(c,'DNA',1020,290,'#e6ddff',44);
  if(s>=2){bx(c,330,44,640,90,20,'rgba(5,14,24,.9)','#ffd60a',3);T(c,'DNA에 배열된 '+(ok(1)?'유전정보':'것은?'),650,103,'#ffd60a',44)}
  if(s===3)S.G.forEach(function(g,k){var p=S.P[(g[0]+g[1])>>1],ly=k===1?680:620,lx=[470,700,900][k];ln(c,[p[0],p[1]+14],[lx,ly-44],GC[k],3);T(c,'유전자',lx,ly,GC[k],40)});
  if(s>=4){T(c,'밝게 빛나는 부분은 유전자가 아닌 DNA',560,640,'#fff',38);T(c,'DNA의 일부분이 유전자',560,710,'#7cf29a',44)}
});
/* 염색체의 구조 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  bgc(c,W,H);
  var bands=[{u:.2,h:.06,col:GC[0]},{u:.62,h:.06,col:GC[1]},{u:.82,h:.06,col:GC[2]}],X=300,TOP=110,LEN=540,Wd=104;
  E.chrom(c,X,TOP,{len:LEN,w:Wd,cen:.4,bands:bands,dim:s===3,only:-1});
  T(c,'염색체',X,72,'#fff',46);
  if(s>=2){
    /* 오른쪽 가닥 아래쪽을 풀어 확대 */
    var cx=860,cy=290,R=215;el(c,cx,cy,R,R,0,'#1c1a3c','#ffd60a',5);ln(c,[390,520],[cx-R*.82,cy+R*.57],'#ffd60a',3);dt(c,390,520,9,'#ffd60a');
    c.save();c.beginPath();c.arc(cx,cy,R-4,0,TAU);c.clip();
    var P=[];for(var i=0;i<=420;i++){var u=i/420,bead=u*4,x=cx-250+u*500,y=cy+Math.sin(u*TAU*1.3)*40;var f=(bead%1),w=f>.2&&f<.8?Math.sin((f-.2)/.6*Math.PI):0;x+=Math.sin(f*TAU*3)*30*w;y+=Math.cos(f*TAU*3)*54*w;P.push([x,y])}
    for(var b=0;b<4;b++){var bu=(b+.5)/4,bxx=cx-250+bu*500,byy=cy+Math.sin(bu*TAU*1.3)*40;dt(c,bxx,byy,44,rg(c,bxx-12,byy-14,4,50,[[0,'#f0d9a0'],[1,'#9a7634']]))}
    c.strokeStyle='#e6ddff';c.lineWidth=8;c.lineJoin='round';c.beginPath();P.forEach(function(p,i){if(i)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1])});c.stroke();
    c.strokeStyle=GC[1];c.lineWidth=14;c.beginPath();for(var j=150;j<=215;j++){if(j===150)c.moveTo(P[j][0],P[j][1]);else c.lineTo(P[j][0],P[j][1])}c.stroke();
    c.restore();
    T(c,'DNA',700,560,'#e6ddff',42);T(c,'단백질',860,560,'#f0d9a0',42);T(c,'유전자',1020,560,GC[1],42);
  }
  if(s>=3){var nm=ok(2)?'염색분체':'이 가닥의 이름은?';bx(c,390,690,330,58,14,'rgba(5,14,24,.92)','#7cf29a',3);T(c,nm,555,731,'#7cf29a',34,'center',800,300);
    var lx=X-E.spread(.72,LEN,Wd,.4)-30,ly=TOP+.72*LEN;ln(c,[390,718],[lx+20,ly+20],'#7cf29a',3);dt(c,lx+24,ly+14,8,'#7cf29a')}
  if(s>=4){[0,1,2].forEach(function(i){var y=TOP+bands[i].u*LEN;c.strokeStyle=GC[i];c.lineWidth=5;c.setLineDash([9,7]);c.beginPath();c.roundRect(X-132,y-30,264,60,16);c.stroke();c.setLineDash([])});
    bx(c,590,610,500,64,14,'rgba(5,14,24,.92)','#ffd60a',3);T(c,'두 가닥의 유전정보는 같아요',840,654,'#ffd60a',34,'center',800,470)}
});
/* 사람의 염색체 (46개 모형) */
var HK=[[1,.5],[.97,.38],[.8,.47],[.77,.29],[.73,.3],[.69,.36],[.64,.37],[.58,.34],[.56,.33],[.54,.37],[.54,.44],[.54,.27],[.46,.2],[.43,.2],[.41,.2],[.36,.42],[.33,.32],[.32,.3],[.24,.45],[.26,.45],[.19,.28],[.21,.3],[.63,.39]];
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  bgc(c,W,H);
  if(s<=3){
    T(c,'사람의 몸을 구성하는 세포 1개의 염색체 46개',560,58,'#fff',38);
    HK.forEach(function(k,i){var col=i%8,row=(i/8)|0,cx=80+col*137,base=[240,450,640][row],len=44+k[0]*112;
      var hi=s>=2&&i===3;if(hi)bx(c,cx-66,base-len-14,132,len+28,14,'rgba(255,214,10,.16)','#ffd60a',4);
      [-1,1].forEach(function(d){c.globalAlpha=s>=2&&!hi?.35:1;E.chrom(c,cx+d*30,base-len,{len:len,w:17,cen:k[1],col:s>=2?(d<0?E.BLUE:E.PINK):E.VIOLET});c.globalAlpha=1})});
    if(s>=2){bx(c,70,678,980,66,16,'rgba(5,14,24,.94)','#ffd60a',3);T(c,(ok(3)?'상동염색체':'크기와 모양이 같은 한 쌍')+' · 아버지에게서 1개, 어머니에게서 1개',560,723,'#ffd60a',36,'center',800,940)}
    if(s===3){bx(c,800,490,300,160,18,'rgba(5,14,24,.95)','#7cf29a',3);T(c,'46개',950,548,'#fff',48);T(c,ok(4)?'= 23쌍':'= 몇 쌍?',950,618,'#7cf29a',52)}
  }else{
    var L=480,TOP=150,A=380,B=740;
    T(c,'확대한 한 쌍 (모형)',560,62,'#fff',40);
    [[A,E.BLUE,['#ffb020','#4cc9f0'],'아버지에게서'],[B,E.PINK,['#ffb020','#4cc9f0'],'어머니에게서']].forEach(function(v){E.chrom(c,v[0],TOP,{len:L,w:80,cen:.38,col:v[1],bands:[{u:.2,h:.07,col:v[2][0]},{u:.72,h:.07,col:v[2][1]}]});T(c,v[3],v[0],TOP+L+52,v[0]===A?'#5fb6f2':'#f27fb4',38)});
    [[.2,GC[0],'몸 색','갈색 몸','검은 몸'],[.72,GC[1],'날개 모양','긴 날개','긴 날개']].forEach(function(g,i){var y=TOP+g[0]*L;c.setLineDash([10,8]);ln(c,[A+70,y],[B-70,y],g[1],4);c.setLineDash([]);
      bx(c,460,y-70,200,54,12,'#14263a',g[1],3);T(c,g[2]+' 자리',560,y-33,g[1],30,'center',800,184);
      if(s>=5){T(c,g[3],A-180,y+12,'#fff',38);T(c,g[4],B+180,y+12,'#fff',38)}});
    if(s>=5){T(c,'같은 자리, 유전정보는 같을 수도 다를 수도',560,736,'#7cf29a',36)}
  }
});
/* 표지: 여러 초파리 (답·단서 없음) */
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#17324a'],[1,'#081422']]);c.fillRect(0,0,W,H);
  [[1420,370,1.75,'brown','long',-.25],[1080,610,.9,'black','long',.5],[1735,610,.95,'brown','short',-.7],[1700,150,.6,'black','short',.9],[230,645,.55,'brown','long',1.2],[560,660,.45,'black','long',-1.1]].forEach(function(v,i){
    c.save();c.translate(v[0]+Math.sin(t*.5+i*2)*22,v[1]+Math.cos(t*.7+i)*14);c.rotate(v[5]+Math.sin(t*.4+i)*.08);
    var g=rg(c,0,30,20,200*v[2],[[0,'rgba(190,225,255,.22)'],[1,'rgba(190,225,255,0)']]);el(c,0,30,200*v[2],200*v[2],0,g);
    E.fly(c,0,0,v[2],{body:v[3],wing:v[4],t:t*3+i});c.restore()});
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#1d2f45'],[1,'#0b121c']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var P=[],i;for(i=0;i<=200;i++){var u=i/200;P.push([30+u*436,140+Math.sin(u*14+t)*44])}
    c.lineCap='round';c.lineJoin='round';function seg(a,b,col,wd){c.strokeStyle=col;c.lineWidth=wd;c.beginPath();for(var k=a;k<=b;k++){if(k===a)c.moveTo(P[k][0],P[k][1]);else c.lineTo(P[k][0],P[k][1])}c.stroke()}
    seg(0,200,'#e6ddff',9);seg(40,70,GC[0],20);seg(130,160,GC[1],20);T(c,'DNA',70,265,'#e6ddff',36);T(c,'유전자',320,265,GC[1],36)},
  function(c,w,h,t){endBg(c,w,h);E.chrom(c,248,24,{len:232,w:56,cen:.4,bands:[{u:.22,h:.07,col:GC[0]},{u:.7,h:.07,col:GC[1]}]});T(c,'염색체 1개',248,288,'#fff',34)},
  function(c,w,h,t){endBg(c,w,h);E.pairArt(c,190,130,0,E.BLUE,.82);E.pairArt(c,306,130,0,E.PINK,.82);T(c,'아버지',130,278,'#5fb6f2',34);T(c,'어머니',366,278,'#f27fb4',34)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(1,function(c,w,h,t){var k=EndFx.k(t,2,1.6);if(k===0){EndFx.box(c,0.397*w,0.209*h,0.213*w,0.084*h,t,'#ffffff')}if(k===1){EndFx.box(c,0.384*w,0.582*h,0.238*w,0.084*h,t,'#ffffff')}});
EndFx.add(2,function(c,w,h,t){var k=EndFx.k(t,2,1.6);if(k===0){EndFx.box(c,0.308*w,0.077*h,0.148*w,0.711*h,t,'#9fd0ff')}if(k===1){EndFx.box(c,0.540*w,0.077*h,0.148*w,0.711*h,t,'#ffb0d8')}});
