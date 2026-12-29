/* 생식과 유전 11차시 「사람의 유전 연구 방법」 · 장면 그림과 실험 연결
   실험: rp11-core.js 의 RP11.createYears · createSurvey · createFamily · createTwin (글씨는 RP3)
   과학 약속: 자료는 모두 가상. 일치율은 유전이 차지하는 비율이 아니다. 연속 형질도 유전자가 관여한다.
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
bindLab('sc-years','#yrCv','#yrLog','#yrRe',function(){return RP11.createYears()});
bindLab('sc-survey','#svCv','#svLog','#svRe',function(){return RP11.createSurvey()});
bindLab('sc-family','#fmCv','#fmLog','#fmRe',function(){return RP11.createFamily()});
bindLab('sc-twin','#twCv','#twLog','#twRe',function(){return RP11.createTwin()});
}catch(e){console.error(e)}

try{
var E3=RP3,P=RP11,T3=E3.T,bx3=E3.box,el3=E3.el,dt3=E3.dot,ln3=E3.line;
function concept3(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,since=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,st,t,Math.max(0,t-since),ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;tt=(ts-t0)/1000;frame(tt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;tt=0;since=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};if(b.st!==st)since=tt;st=b.st;ok=b.ok;frame(tt)}});
}
function ez9(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
function note(c,str,y,col,px){bx3(c,110,y-10,900,80,20,'rgba(5,14,24,.95)','#ffd60a',3);T3(c,str,560,y+44,col||'#ffd60a',px||40,'center',900,860)}
function all9(k){return [k,k,k,k,k,k]}
function sd(c,x,y,r,g,nm){K.seed(c,x,y,r,g[2]==='Y'?'Y':'G',{name:nm!==false,wrinkle:g[0]==='r'})}
function seedY(c,x,y,r){el3(c,x,y,r,r*.95,'#f1c933','#8a6a08',3);el3(c,x-r*.34,y-r*.36,r*.24,r*.17,'rgba(255,255,255,.6)')}
function seedG(c,x,y,r){el3(c,x,y,r,r*.95,'#8fd14f','#3f6b1c',3);el3(c,x-r*.34,y-r*.36,r*.24,r*.17,'rgba(255,255,255,.55)')}
function panel(c,x,y,w,h,col,on){bx3(c,x,y,w,h,22,on?'rgba(255,255,255,.1)':'rgba(255,255,255,.04)',on?col:'rgba(255,255,255,.18)',on?6:2)}
function chromo(c,x,y,h,col){[-1,1].forEach(function(m){c.strokeStyle=col;c.lineWidth=h*.17;c.lineCap='round';c.beginPath();c.moveTo(x+m*h*.24,y-h/2);c.quadraticCurveTo(x-m*h*.04,y,x+m*h*.24,y+h/2);c.stroke()});dt3(c,x,y,h*.09,'#fff')}
function helix(c,x,y,len,amp,t){for(var i=0;i<=28;i++){var yy=y+i*len/28,a=i*.45+t,x1=x+Math.sin(a)*amp,x2=x-Math.sin(a)*amp;ln3(c,x1,yy,x2,yy,'rgba(255,255,255,.3)',4);dt3(c,x1,yy,9,'#7fd0ff');dt3(c,x2,yy,9,'#ff9fc4')}}
/* 도입: 완두밭 ↔ 사람(가족 기호) */
concept3('sc-look','#lkCv',function(c,s,t){
  panel(c,40,70,500,560,'#9be37a',s===1);panel(c,580,70,500,560,'#ffb3d6',s>=2);
  T3(c,'완두',290,140,'#c6f5ae',46,'center',900);T3(c,'사람',830,140,'#ffd0e4',46,'center',900);
  for(var i=0;i<20;i++){var x=130+(i%5)*80,y=250+Math.floor(i/4.999)*86+Math.sin(t*1.4+i)*4;(i%4===3?seedG:seedY)(c,x,y,28)}
  if(s>=2){P.tree(c,650,190,.55,{})}else T3(c,'?',830,400,'#ffd60a',120,'center',900);
  if(s>=3)note(c,'같은 방법을 쓸 수 있을까?',660);
});
/* 어려운 까닭 */
concept3('sc-c1','#c1Cv',function(c,s,t){
  var B=[[40,40],[580,40],[40,400],[580,400]],N=['긴 세대','적은 자손','교배 실험','환경과 형질'],CC=['#ffd60a','#9fd3ff','#7cf29a','#cfc2f4'];
  B.forEach(function(b,i){panel(c,b[0],b[1],500,320,CC[i],s===i+1);if(s<i+1){T3(c,'?',b[0]+250,b[1]+200,'rgba(255,255,255,.35)',90,'center',900);return}
    var x=b[0],y=b[1];T3(c,N[i],x+250,y+58,CC[i],38,'center',900);
    if(i===0){ln3(c,x+50,y+200,x+450,y+200,'#cfd8ea',6);[0,1,2,3].forEach(function(k){dt3(c,x+60+k*126,y+200,13,'#ffd60a')});T3(c,'한 세대 약 30년',x+250,y+270,'#fff',32,'center',800,480);dt3(c,x+60+((t*.25)%1)*378,y+200,9,'#fff')}
    else if(i===1){for(var k=0;k<14;k++)seedY(c,x+55+(k%7)*30,y+150+Math.floor(k/7)*46,13);P.sym(c,x+350,y+170,32,false,false);P.sym(c,x+430,y+170,32,true,false);T3(c,'완두 씨',x+145,y+280,'#c6f5ae',30,'center',800);T3(c,'자녀',x+390,y+280,'#ffd0e4',30,'center',800)}
    else if(i===2){P.sym(c,x+140,y+185,48,true,false);P.sym(c,x+360,y+185,48,false,false);var d=Math.sin(t*2)*3;ln3(c,x+222,y+155+d,x+278,y+215-d,'#ff6b5e',14);ln3(c,x+278,y+155+d,x+222,y+215-d,'#ff6b5e',14);T3(c,'원하는 대로 정할 수 없어요',x+250,y+292,'#fff',29,'center',800,480)}
    else{var cx0=x+130,cy=y+170;dt3(c,cx0,cy,40,'#ffd60a');for(var a=0;a<8;a++){var r=a*.785+t*.3;ln3(c,cx0+Math.cos(r)*52,cy+Math.sin(r)*52,cx0+Math.cos(r)*70,cy+Math.sin(r)*70,'#ffd60a',7)}chromo(c,x+300,y+170,130,'#7fb8ff');chromo(c,x+400,y+170,100,'#ff9fc4');T3(c,'환경 · 여러 유전자',x+250,y+292,'#fff',30,'center',800,480)}
  });
});
/* 사람의 형질 */
function bell(x){return Math.exp(-Math.pow((x-6.5)/2.8,2))}
concept3('sc-c2','#c2Cv',function(c,s,t){
  panel(c,40,50,500,640,'#ffd60a',s===1);panel(c,580,50,500,640,'#9fd3ff',s===2);
  T3(c,'귀지 상태',290,115,'#ffd60a',42,'center',900);T3(c,'키',830,115,'#9fd3ff',42,'center',900);
  bx3(c,130,260,130,300,8,'#ffb45c');bx3(c,320,360,130,200,8,'#8fd3ff');T3(c,'젖은',195,610,'#fff',32,'center',900);T3(c,'마른',385,610,'#fff',32,'center',900);ln3(c,90,560,490,560,'#8fa0bb',4);
  for(var i=0;i<14;i++){var h=330*bell(i);bx3(c,618+i*31,560-h,28,h,3,'#b7a6ff')}ln3(c,600,560,1060,560,'#8fa0bb',4);T3(c,'작다',650,610,'#fff',32,'center',900);T3(c,'크다',1010,610,'#fff',32,'center',900);
  if(s===3){chromo(c,660,185,80,'#7fb8ff');chromo(c,730,190,64,'#ff9fc4');chromo(c,920,180,72,'#7cf29a');T3(c,'+ 환경',1000,195,'#ffd60a',34,'center',900,160);T3(c,'한 쌍',290,200,'#fff',40,'center',900)}
});
/* 많은 사람 조사 */
concept3('sc-c3','#c3Cv',function(c,s,t,u,ok){
  var k=s>=2?ez9(u*.6):0;
  for(var i=0;i<60;i++){var x0=110+((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*900),y0=110+((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*480),bin=[1,2,2,3,3,3,3,4,4,4,4,4,4,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,9,9,9,9,9,9,10,10,10,10,11,11,11,12,12][i],n=0;
    var order=0,B=[1,2,3,4,5,6,7,8,9,10,11,12],C=[1,2,4,6,8,9,8,7,6,4,3,2],q=i;for(var b=0;b<12;b++){if(q<C[b]){n=b;order=q;break}q-=C[b]}
    var x1=190+n*68,y1=600-order*48;P.sym(c,x0+(x1-x0)*k,y0+(y1-y0)*k+(k<.01?Math.sin(t*1.5+i)*4:0),18,i%2===0,false)}
  if(s>=2)ln3(c,140,630,990,630,'#8fa0bb',5);
  note(c,s>=3?'전체의 경향이 보여요':s>=2?'모아서 분석해요':'많은 사람의 자료',656);
});
/* 가계도 */
concept3('sc-c4','#c4Cv',function(c,s,t,u,ok){
  P.tree(c,70,40,1.02,{names:true,hi:s===3?(Math.floor(t/1.8)%2?'child':'pair'):''});
  panel(c,690,90,390,430,'#9fd3ff',s===2);
  [[true,false,'남자'],[false,false,'여자'],[true,true,'형질 남자'],[false,true,'형질 여자']].forEach(function(v,i){P.sym(c,750,150+i*102,36,v[0],v[1]);T3(c,v[2],815,162+i*102,'#fff',34,'left',800,250)});
  T3(c,'색칠 = 마른 귀지',885,570,'#ffb45c',32,'center',900,380);
  if(ok(2)){bx3(c,150,712,400,44,14,'rgba(5,14,24,.95)','#ffd60a',3);T3(c,'가계도',350,745,'#ffd60a',34,'center',900)}
  if(s===3)T3(c,'가로선: 부부 · 세로선: 자손',885,630,'#ffd60a',29,'center',900,400);
  if(s>=4){bx3(c,690,590,390,150,18,'rgba(5,14,24,.95)','#cfc2f4',3);T3(c,'우열 관계 · 유전자형',885,645,'#fff',32,'center',900,370);T3(c,'자손의 가능성',885,705,'#fff',32,'center',900,370)}
});
/* 쌍둥이 */
function egg(c,x,y,r,col){el3(c,x,y,r,r,col||'rgba(255,205,150,.75)','#fff0d8',4);dt3(c,x+r*.14,y-r*.08,r*.3,'#8a5a9a')}
concept3('sc-c5','#c5Cv',function(c,s,t,u,ok){
  var k=ez9((u*.35)%1.4);
  if(s<=2){
    panel(c,40,40,500,660,'#ffd60a',s===1);panel(c,580,40,500,660,'#9fd3ff',s===2);
    T3(c,'수정란 1개',290,105,'#ffd60a',40,'center',900);T3(c,'수정란 2개',830,105,'#9fd3ff',40,'center',900);
    egg(c,290,230,72);arrow(c,290,320,290,390,'#ffd60a',9);egg(c,290-100*(s===1?k:1),480,60);egg(c,290+100*(s===1?k:1),480,60);
    egg(c,720,230,66);egg(c,940,230,66,'rgba(170,215,255,.75)');arrow(c,720,320,720,390,'#9fd3ff',9);arrow(c,940,320,940,390,'#9fd3ff',9);egg(c,720,480,60);egg(c,940,480,60,'rgba(170,215,255,.75)');
    chromo(c,190,580,66,'#7fb8ff');chromo(c,390,580,66,'#7fb8ff');chromo(c,720,580,66,'#7fb8ff');chromo(c,940,580,66,'#ff9fc4');
    T3(c,'거의 같음',290,668,'#fff',30,'center',900);T3(c,'서로 다름',830,668,'#fff',30,'center',900);return}
  T3(c,(ok(4)?'일치율':'같은 비율')+' (가상의 자료)',560,62,'#fff',40,'center',900);
  ln3(c,150,600,1060,600,'#8fa0bb',5);ln3(c,150,600,150,130,'#8fa0bb',5);
  [0,.5,1].forEach(function(v){var y=600-v*440;T3(c,v.toFixed(1),112,y+10,'#cfd8ea',30,'center',800);ln3(c,150,y,1060,y,'rgba(255,255,255,.12)',2)});
  [['(가)',.88,.44,250],['(나)',.33,.30,700]].forEach(function(g){[[g[1],'#ffd60a',0],[g[2],'#8fd3ff',140]].forEach(function(b){var h=440*b[0]*ez9(u);bx3(c,g[3]+b[2],600-h,130,h,6,b[1]);T3(c,b[0].toFixed(2),g[3]+b[2]+65,588-h,'#fff',34,'center',900)});T3(c,g[0],g[3]+135,652,'#fff',40,'center',900)});
  bx3(c,250,684,40,40,6,'#ffd60a');T3(c,'일란성',306,716,'#fff',32,'left',800);bx3(c,620,684,40,40,6,'#8fd3ff');T3(c,'이란성',676,716,'#fff',32,'left',800);
});
/* 방법 모아 보기 */
concept3('sc-c6','#c6Cv',function(c,s,t){
  var B=[[40,40],[580,40],[40,400],[580,400]],N=['가계도 조사','쌍둥이 연구','통계 조사','직접 분석'],CC=['#ffd60a','#9fd3ff','#7cf29a','#cfc2f4'];
  B.forEach(function(b,i){var x=b[0],y=b[1];panel(c,x,y,500,320,CC[i],s===i+1);if(s<i+1){T3(c,'?',x+250,y+200,'rgba(255,255,255,.35)',90,'center',900);return}
    T3(c,N[i],x+250,y+58,CC[i],38,'center',900);
    if(i===0)P.tree(c,x+98,y+56,.4,{});
    else if(i===1){egg(c,x+190,y+190+Math.sin(t*1.6)*5,62);egg(c,x+320,y+190-Math.sin(t*1.6)*5,62)}
    else if(i===2){[40,80,130,170,130,80,40].forEach(function(h,k){var v=h*(1+.05*Math.sin(t*2+k));bx3(c,x+96+k*46,y+285-v,40,v,4,'#7cf29a')})}
    else{helix(c,x+170,y+90,200,40,t*1.5);chromo(c,x+340,y+190,170,'#b7a6ff')}
  });
});
/* 표지: 완두 씨 · 염색체 · DNA (답이 되는 그림은 그리지 않음) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1b2350');g.addColorStop(.65,'#132c42');g.addColorStop(1,'#08121c');c.fillStyle=g;c.fillRect(0,0,W,H);
  var i;for(i=0;i<46;i++)dt3(c,(i*233+t*8*(1+i%3))%W,(i*151+Math.sin(t*.4+i)*28)%H,2+i%3,'rgba(200,225,255,.22)');
  helix(c,1620,110,600,84,t*.9);
  [[1170,240,190,'#7fb8ff'],[1330,330,150,'#ff9fc4'],[1130,520,130,'#7cf29a'],[1380,590,170,'#b7a6ff']].forEach(function(v,k){chromo(c,v[0],v[1]+Math.sin(t*.8+k)*16,v[2],v[3])});
  for(i=0;i<7;i++){var x=1060+i*78,y=700+Math.sin(t*1.2+i)*6;(i%3===2?seedG:seedY)(c,x,y,30)}
};
function endBg(c,w,h){c.fillStyle='#10202f';c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);ln3(c,60,150,440,150,'#cfd8ea',6);[0,1,2,3].forEach(function(k){dt3(c,60+k*126,150,18,'#ffd60a')});for(var k=0;k<3;k++)T3(c,'한 세대',123+k*126,120,'#cfd8ea',24,'center',800,110);dt3(c,60+((t*.2)%1)*378,150,9,'#fff');egg(c,200,230+Math.sin(t*1.5)*4,26);egg(c,300,230-Math.sin(t*1.5)*4,26)},
  function(c,w,h,t){endBg(c,w,h);P.tree(c,90,8,.45,{hi:Math.floor(t/1.6)%2?'child':'pair'})},
  function(c,w,h,t){endBg(c,w,h);var d=Math.sin(t*1.6)*6;[[120,.88,'#ffd60a'],[280,.44,'#8fd3ff']].forEach(function(v){var bh=230*v[1]*ez9(t*.8);bx3(c,v[0],270-bh,100,bh,8,v[2])});ln3(c,70,270,430,270,'#8fa0bb',5);egg(c,430,70+d,30);egg(c,365,70-d,30)}
];
}catch(e){console.error(e)}
runScenes();
