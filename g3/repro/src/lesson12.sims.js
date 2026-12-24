/* 생식과 유전 12차시 「가계도 분석」 · 장면 그림과 실험 연결
   실험: rp12-core.js 의 RP12.createKids · createGeno · createAbo (글씨 RP3, 가계도 기호 RP11)
   과학 약속: 가족은 모두 가상. 귀지 상태는 E(젖은) > e(마른). 표현형만으로 EE는 확정할 수 없다.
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
bindLab('sc-kids','#kdCv','#kdLog','#kdRe',function(){return RP12.createKids()});
bindLab('sc-geno','#gnCv','#gnLog','#gnRe',function(){return RP12.createGeno()});
bindLab('sc-abo','#abCv','#abLog','#abRe',function(){return RP12.createAbo()});
}catch(e){console.error(e)}

try{
var E3=RP3,P=RP11,F=RP12,T3=E3.T,bx3=E3.box,el3=E3.el,dt3=E3.dot,ln3=E3.line;
function concept3(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,since=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,st,t,Math.max(0,t-since),ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;tt=(ts-t0)/1000;frame(tt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;tt=0;since=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};if(b.st!==st)since=tt;st=b.st;ok=b.ok;frame(tt)}});
}
function panel(c,x,y,w,h,col,on){bx3(c,x,y,w,h,22,on?'rgba(255,255,255,.1)':'rgba(255,255,255,.04)',on?col:'rgba(255,255,255,.18)',on?6:2)}
function key(c,x,y){bx3(c,x,y,290,104,14,'rgba(5,14,24,.95)','#5b7397',2);T3(c,'색칠 = 마른 귀지',x+145,y+42,'#ffb45c',29,'center',900,270);T3(c,'흰색 = 젖은 귀지',x+145,y+86,'#fff',29,'center',900,270)}
function note(c,str,y,col,px){bx3(c,110,y-10,900,80,20,'rgba(5,14,24,.95)','#ffd60a',3);T3(c,str,560,y+44,col||'#ffd60a',px||38,'center',900,860)}
function gam(c,x,y,a,col){dt3(c,x,y,40,'#1d3552');el3(c,x,y,40,40,null,col,4);T3(c,a,x,y+15,'#fff',42,'center',900)}
/* 도입: 가계도 (표현형만) */
/* 예상 문항의 답이 드러나지 않게: 부부의 귀지 상태가 서로 다른 가족만 보임 */
concept3('sc-look','#lkCv',function(c,s,t){
  function L(a,b,d,e){ln3(c,a,b,d,e,'#dbe4f5',6)}
  L(420,130,700,130);L(560,130,560,260);L(360,260,620,260);L(360,260,360,350);L(620,260,620,350);L(620,350,870,350);L(745,350,745,560);
  [[420,130,true,true,'가'],[700,130,false,false,'나'],[360,350,true,true,'다'],[620,350,false,false,'라'],[870,350,true,true,'마'],[745,560,false,true,'바']].forEach(function(v){
    P.sym(c,v[0],v[1],48,v[2],v[3]);bx3(c,v[0]-24,v[1]-24,48,48,14,'rgba(255,255,255,.94)');T3(c,v[4],v[0],v[1]+14,'#111',40,'center',900);
    if(s>=3)T3(c,'?',v[0],v[1]+104,'#ffd60a',48,'center',900)});
  key(c,20,20);
  if(s>=3)note(c,'유전자형까지 알 수 있을까?',680);
});
/* 우열 관계 */
function trio(c,x,y,s,a,b,k){ln3(c,x-130*s,y,x+130*s,y,'#dbe4f5',5);ln3(c,x,y,x,y+170*s,'#dbe4f5',5);P.sym(c,x-130*s,y,50*s,true,a);P.sym(c,x+130*s,y,50*s,false,b);P.sym(c,x,y+200*s,50*s,false,k)}
concept3('sc-c1','#c1Cv',function(c,s,t,u,ok){
  panel(c,40,30,640,600,'#ffd60a',s<=3);panel(c,710,30,370,600,'#cfc2f4',s>=4);
  trio(c,360,170,1.25,false,false,true);
  T3(c,'아버지',198,294,'#cfd8ea',30,'center',800);T3(c,'어머니',522,294,'#cfd8ea',30,'center',800);T3(c,'젖은',198,334,'#fff',32,'center',900);T3(c,'젖은',522,334,'#fff',32,'center',900);T3(c,'자녀 · 마른',360,540,'#ffb45c',34,'center',900);
  if(s>=1){var g=1+Math.sin(t*3)*.06;el3(c,360,420,88*g,88*g,null,'#ffd60a',6)}
  if(ok(1))T3(c,'부모의 형질 → 우성',360,582,'#ffd60a',34,'center',900,600);
  if(ok(2))T3(c,'자녀의 형질 → 열성',360,620,'#ffb45c',34,'center',900,600);
  if(s>=4){trio(c,895,170,.82,false,true,false);T3(c,'이것만으로는',895,480,'#fff',32,'center',900,340);T3(c,'판단하기 어려워요',895,524,'#fff',32,'center',900,340)}else T3(c,'?',895,350,'rgba(255,255,255,.3)',100,'center',900);
  note(c,s>=3?'젖은 귀지와 마른 귀지의 관계가 보여요':'부모와 다른 자녀를 찾아요',660);
});
/* 유전자형 알아내는 순서 */
concept3('sc-c2','#c2Cv',function(c,s,t,u,ok){
  var hi=s===1?[2,5,7]:s===2?[2]:s===3?[0,1,4,6]:s>=4?[3]:[];
  F.family(c,60,25,1,{hi:hi,lab:function(i){var g=F.FAM[i].g;if(g==='ee')return s>=1?'ee':'';if(g==='?')return s>=4?'EE 또는 Ee':'';return s>=3?'Ee':(s>=2&&(i===0||i===1)?'?e':'')}});
  key(c,20,20);
  note(c,s>=4?'라는 정할 수 없어요':s>=3?'색칠한 가족과 이어진 사람을 봐요':s>=2?'다의 부모에게도 e가 있어요':s>=1?'색칠한 사람부터 적어요':'어디부터 적을까?',680);
});
/* 다음 자녀 */
concept3('sc-c3','#c3Cv',function(c,s,t){
  ln3(c,330,120,790,120,'#dbe4f5',5);P.sym(c,330,120,56,false,false);P.sym(c,790,120,56,true,true);
  T3(c,'마 · Ee',330,224,'#fff',36,'center',900);T3(c,'바 · ee',790,224,'#fff',36,'center',900);
  if(s>=2){var b=Math.sin(t*2)*4;gam(c,240,300+b,'E','#ffd60a');gam(c,420,300-b,'e','#ffb45c');gam(c,790,300+b,'e','#ffb45c');T3(c,'생식세포',560,312,'#cfd8ea',30,'center',800)}
  if(s>=3){[['Ee',false,330],['ee',true,790]].forEach(function(v){arrow(c,v[2],350,v[2],420,'#9fd3ff',9);P.sym(c,v[2],490,56,false,v[1]);T3(c,v[0]+' · '+(v[1]?'마른':'젖은')+' 귀지',v[2],600,v[1]?'#ffb45c':'#fff',36,'center',900,400)});T3(c,'또는',560,505,'#ffd60a',40,'center',900)}
  if(s>=4)note(c,'다음 자녀마다 두 가지가 모두 가능해요',660);
});
/* ABO식 혈액형 */
concept3('sc-c4','#c4Cv',function(c,s,t,u,ok){
  [['A','#ffd60a',260],['B','#9fd3ff',560],['O','#f4f6fb',860]].forEach(function(v,i){var y=100+Math.sin(t*1.5+i)*4;dt3(c,v[2],y,56,'#1d3552');el3(c,v[2],y,56,56,null,v[1],6);T3(c,v[0],v[2],y+22,v[1],60,'center',900)});
  T3(c,'대립유전자',560,208,'#cfd8ea',30,'center',800);
  if(s>=2){T3(c,'A > O',330,276,'#ffd60a',38,'center',900);T3(c,'B > O',560,276,'#9fd3ff',38,'center',900);T3(c,'A = B',800,276,'#cfc2f4',38,'center',900)}
  if(s>=3){[['A형','AA · AO','#ffd60a'],['B형','BB · BO','#9fd3ff'],['AB형','AB','#cfc2f4'],['O형','OO','#f4f6fb']].forEach(function(v,i){var x=40+i*262;panel(c,x,310,250,160,v[2],true);T3(c,v[0],x+125,372,v[2],42,'center',900);T3(c,v[1],x+125,438,'#fff',36,'center',900,230)})}
  if(s>=4){T3(c,'유전자형 AO인 사람',560,520,'#fff',32,'center',800);var k=Math.min(1,u*.7);gam(c,560-190*k,600,'A','#ffd60a');gam(c,560+190*k,600,'O','#f4f6fb');T3(c,'생식세포 하나에 하나씩',560,700,'#cfd8ea',32,'center',800)}
});
/* 단원 한눈에 */
concept3('sc-wrap','#wrCv',function(c,s,t){
  var B=[[20,20,350,350,'① 세포분열','#ffd60a'],[385,20,350,350,'② 두 가지 분열','#9fd3ff'],[750,20,350,350,'③ 발생','#7cf29a'],[20,390,535,350,'④ 멘델의 원리','#cfc2f4'],[565,390,535,350,'⑤ 사람의 유전','#ffb4a8']];
  B.forEach(function(b,i){var x=b[0],y=b[1],on=s===i+1;c.save();if(!on)c.globalAlpha=s>i+1?.65:.3;panel(c,x,y,b[2],b[3],b[5],on);T3(c,b[4],x+b[2]/2,y+52,b[5],34,'center',900,b[2]-20);
    function cell(cx0,cy,r,n){el3(c,cx0,cy,r,r,'#1d4a7a','#9fd3ff',4);for(var k=0;k<n;k++)bx3(c,cx0-r*.55+k*(r*1.1/Math.max(1,n-1||1))-4,cy-r*.35,9,r*.7,4,k%2?'#ff9fc4':'#ffd60a')}
    var w=Math.sin(t*1.6)*6;
    if(i===0){cell(x+175,y+140,52,2);arrow(c,x+175,y+200,x+175,y+236,'#ffd60a',7);cell(x+110-w,y+286,44,2);cell(x+240+w,y+286,44,2)}
    else if(i===1){cell(x+90,y+150,40,4);cell(x+90,y+290+w*.5,40,4);cell(x+255,y+150,40,2);cell(x+255,y+290-w*.5,40,2);T3(c,'4 → 4',x+90,y+228,'#fff',28,'center',800);T3(c,'4 → 2',x+255,y+228,'#fff',28,'center',800)}
    else if(i===2){var n=[1,2,4,8][Math.floor(t)%4];el3(c,x+175,y+205,110,110,'rgba(255,205,150,.3)','#fff0d8',4);for(var k=0;k<n;k++){var a=k*6.2832/n,rr0=n>1?52:0;cell(x+175+Math.cos(a)*rr0,y+205+Math.sin(a)*rr0,[100,50,42,28][[1,2,4,8].indexOf(n)]*(n===1?.6:.85),0)}}
    else if(i===3){for(k=0;k<4;k++){var px=x+90+k*120;el3(c,px,y+180+Math.sin(t*1.5+k)*5,40,37,k===3?'#8fd14f':'#f1c933','#6a5a08',3)}T3(c,'우열 · 분리 · 독립',x+267,y+300,'#fff',34,'center',900,500)}
    else P.tree(c,x+150,y+58,.44,{});
    c.restore()});
});
/* 표지: 가계도 윤곽 (색칠·글자 없음) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1b2350');g.addColorStop(.65,'#132c42');g.addColorStop(1,'#08121c');c.fillStyle=g;c.fillRect(0,0,W,H);
  var i;for(i=0;i<46;i++)dt3(c,(i*233+t*8*(1+i%3))%W,(i*151+Math.sin(t*.4+i)*28)%H,2+i%3,'rgba(200,225,255,.22)');
  function L(a,b,d,e){ln3(c,a,b,d,e,'rgba(219,228,245,.6)',7)}
  var y1=150,y2=390,y3=620;
  L(1240,y1,1520,y1);L(1380,y1,1380,280);L(1110,280,1480,280);L(1110,280,1110,y2);L(1480,280,1480,y2);L(1480,y2,1760,y2);L(1620,y2,1620,510);L(1430,510,1760,510);L(1430,510,1430,y3);L(1760,510,1760,y3);
  [[1240,y1,1],[1520,y1,0],[1110,y2,1],[1480,y2,0],[1760,y2,1],[1430,y3,0],[1760,y3,1]].forEach(function(v,k){var y=v[1]+Math.sin(t*1.2+k)*6;P.sym(c,v[0],y,56,!!v[2],false)});
  var p=(t*.22)%1,px=1380,py=y1+(280-y1)*Math.min(1,p*2);if(p>.5)px=1380+(1480-1380)*(p-.5)*2;dt3(c,px,py,14,'#ffd60a');
};
function endBg(c,w,h){c.fillStyle='#10202f';c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);trio(c,250,70,.8,false,false,true);var g=1+Math.sin(t*3)*.07;el3(c,250,230,56*g,56*g,null,'#ffd60a',5)},
  function(c,w,h,t){endBg(c,w,h);var k=Math.floor(t/1.4)%3;trio(c,250,62,.7,false,false,true);T3(c,k>=1?'Ee':'?',159,148,'#ffd60a',36,'center',900);T3(c,k>=2?'Ee':'?',341,148,'#ffd60a',36,'center',900);T3(c,'ee',250,285,'#ffd60a',36,'center',900)},
  function(c,w,h,t){endBg(c,w,h);[['A','#ffd60a',120],['B','#9fd3ff',250],['O','#f4f6fb',380]].forEach(function(v,i){var y=130+Math.sin(t*1.6+i*2)*14;dt3(c,v[2],y,48,'#1d3552');el3(c,v[2],y,48,48,null,v[1],5);T3(c,v[0],v[2],y+18,v[1],50,'center',900)});T3(c,'두 개씩',250,255,'#fff',36,'center',900)}
];
}catch(e){console.error(e)}
runScenes();
