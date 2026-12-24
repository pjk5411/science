/* 자극과 반응 10차시 「일정하게 유지되는 몸」 · 장면 그림과 실험 연결
   실험: se10-core.js 의 SE10.createSugar · createTemp · createLoop (글씨는 SE1, 몸 윤곽은 SE7, 기관은 SE9)
   과학 약속: 빈칸 정답은 열리기 전에 개념 그림에 쓰지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.12):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:26px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight;var im=e.querySelector('img');if(im)im.onload=function(){log.scrollTop=log.scrollHeight}});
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
bindLab('sc-sugar','#sgCv','#sgLog','#sgRe',function(){return SE10.createSugar()});
bindLab('sc-temp','#tpCv','#tpLog','#tpRe',function(){return SE10.createTemp()});
bindLab('sc-loop','#lpCv','#lpLog','#lpRe',function(){return SE10.createLoop()});
}catch(e){console.error(e)}

try{

var TAU=6.28318,E=SE1,G=SE9,S7=SE7,K=SE10,T=E.T,bx=E.box,lg=E.lg,rg=E.rg;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,ss=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  var m={};
  function frame(t,dt){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok,function(k,v){if(m[k]==null)m[k]=v;m[k]+=(v-m[k])*Math.min(1,dt*3);return m[k]});c.restore()}
  var last=0;
  function lp(ts){if(!t0)t0=ts;var t=(ts-t0)/1000,dt=Math.min(.1,t-last);last=t;tt=t;frame(t,dt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;last=0;m={};cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};st=b.st;ok=b.ok;frame(tt,0)}});
}



function sun(c,x,y,r,t){for(var i=0;i<10;i++){var a=i*TAU/10+t*.25;c.strokeStyle='#ffb02e';c.lineWidth=r*.16;c.lineCap='round';c.beginPath();c.moveTo(x+Math.cos(a)*r*1.3,y+Math.sin(a)*r*1.3);c.lineTo(x+Math.cos(a)*r*1.75,y+Math.sin(a)*r*1.75);c.stroke()}E.dot(c,x,y,r,'#ffd23f')}
function snowfall(c,x,y,w,h,t,n){for(var i=0;i<n;i++){var a=Math.sin(i*127.1)*43758.5453,b=Math.sin(i*311.7)*24634.6345;a-=Math.floor(a);b-=Math.floor(b);E.dot(c,x+a*w+Math.sin(t+i)*14,y+((b*h+t*(40+(i%5)*9))%h),3+(i%3),'#eaf4ff')}}
function drop(c,x,y,r){c.fillStyle='#8fd0ff';c.beginPath();c.moveTo(x,y-r*2);c.bezierCurveTo(x+r*1.3,y-r*.3,x+r,y+r,x,y+r);c.bezierCurveTo(x-r,y+r,x-r*1.3,y-r*.3,x,y-r*2);c.fill();c.strokeStyle='#2f78ae';c.lineWidth=2;c.stroke()}
function panel(c,x,y,w,h,on,col){bx(c,x,y,w,h,18,on?'rgba(255,255,255,.09)':'rgba(255,255,255,.04)',on?col||'#ffd60a':'rgba(255,255,255,.18)',on?5:2)}
function wave(c,x0,x1,y,amp,t,col){c.strokeStyle=col;c.lineWidth=7;c.lineJoin='round';c.beginPath();for(var x=x0;x<=x1;x+=8){var v=y+amp*Math.sin(x*.03-t*2)*Math.sin(x*.011-t*.7);if(x===x0)c.moveTo(x,v);else c.lineTo(x,v)}c.stroke()}

/* 도입 */
concept('sc-look','#lkCv',function(c,W,H,s,t){
  if(s<=1){bx(c,0,0,W,H,0,'#132238');snowfall(c,0,0,W,H,t,70);var j=Math.sin(t*40)*4;S7.body(c,560+j,40,.92,{plain:true});
    c.strokeStyle='#9fd3ff';c.lineWidth=6;[-1,1].forEach(function(k){[250,330,410].forEach(function(y){c.beginPath();c.moveTo(560+k*190,y-20);c.quadraticCurveTo(560+k*215,y,560+k*190,y+20);c.stroke()})});E.pill(c,'몸이 떨려요',870,120,'#9fd3ff',46)}
  else if(s===2){bx(c,0,0,W,H,0,'#3a2418');sun(c,930,130,54,t);S7.body(c,480,40,.92,{plain:true});
    for(var i=0;i<9;i++){var u=(t*.35+i*.23)%1,sx=480+[-22,24,-30,34,0,-70,72,-40,46][i],sy=[70,76,100,108,58,190,196,240,230][i];drop(c,sx,sy+u*60,8*(1-u*.4))}E.pill(c,'땀이 나요',880,330,'#ff9d8f',46)}
  else if(s===3){bx(c,0,0,W,H,0,'#2b2233');
    E.dot(c,460,390,250,rg(c,400,320,20,270,[[0,'#f8d0b2'],[1,'#d99a76']]));
    c.strokeStyle='#4a2c1e';c.lineWidth=12;c.lineCap='round';[-90,90].forEach(function(d){c.beginPath();c.arc(460+d,350,30,Math.PI*1.15,Math.PI*1.85);c.stroke()});c.beginPath();c.ellipse(460,495,44,30+8*Math.sin(t*5),0,0,TAU);c.fillStyle='#7d3830';c.fill();
    var a=.45+.25*Math.sin(t*2);[-135,135].forEach(function(d){c.fillStyle=rg(c,460+d,440,5,90,[[0,'rgba(235,70,60,'+a+')'],[1,'rgba(235,70,60,0)']]);c.fillRect(360+d,340,200,200)});
    for(var k=0;k<3;k++){var v=(t*.4+k/3)%1;drop(c,[300,620,540][k],230+v*130,13)}E.pill(c,'얼굴이 빨개져요',830,150,'#ffd60a',46)}
  else{sun(c,190,170,56,t);snowfall(c,700,40,380,300,t,30);S7.body(c,560,60,.82,{plain:true});T(c,'?',860,470+Math.sin(t*3)*16,'#ffd60a',190);T(c,'왜 그럴까?',560,718,'#fff',56,'center',900,600)}
});
/* 개념 1: 일정하게 유지 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  var hot=(t*.18)%1<.5;
  panel(c,24,24,1072,330,s===1,'#ff9d8f');panel(c,24,378,1072,262,s===2);
  c.save();if(s===2)c.globalAlpha=.45;
  bx(c,50,50,250,278,14,hot?'#4a2c18':'#17304e');if(hot)sun(c,175,170,44,t);else snowfall(c,60,60,230,250,t,34);
  T(c,hot?'바깥: 더워요':'바깥: 추워요',175,310,'#fff',32,'center',900);
  T(c,'바깥 온도',480,86,'#fff',34,'center',900);var o=hot?.85:.2;bx(c,455,108,50,210,25,'rgba(255,255,255,.14)');bx(c,462,311-196*o,36,196*o,18,hot?'#ff7a4a':'#6fb6ff');
  T(c,'체온',820,86,'#fff',34,'center',900);bx(c,795,108,50,210,25,'rgba(255,255,255,.14)');bx(c,802,311-118-Math.sin(t*2)*3,36,118+Math.sin(t*2)*3,18,'#7cf29a');
  T(c,'36.5 ℃ 안팎',962,210,'#7cf29a',32,'center',900,180);c.restore();
  c.save();if(s===1)c.globalAlpha=.45;
  T(c,'혈당량',54,424,'#fff',34,'left',900);c.fillStyle='rgba(124,242,154,.18)';c.fillRect(54,488,1012,72);T(c,'일정한 범위',1052,480,'#7cf29a',28,'right',800);
  c.strokeStyle='#ffd60a';c.lineWidth=7;c.beginPath();for(var x=54;x<=1060;x+=8){var p=((x-54)/500+1-(t*.08)%1)%1,v=524-(p<.14?p/.14*84:p<.45?84*(1-(p-.14)/.31):p<.56?-(p-.45)/.11*66:p<.85?-66*(1-(p-.56)/.29):0);if(x===54)c.moveTo(x,v);else c.lineTo(x,v)}c.stroke();
  T(c,'시간 →',1060,626,'#8fa0b8',24,'right',700);c.restore();
  if(s>=3&&ok(1))E.pill(c,'항상성: 몸의 상태를 일정하게 유지하려는 성질',560,700,'#7cf29a',36);
  if(s>=4){E.pill(c,'신경계 + 호르몬',560,366,'#9fd3ff',36)}
});
/* 개념 2: 혈당량 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  var up=s<=2,col=up?'#9fd3ff':'#c9b6ff';
  bx(c,30,250,1060,96,46,'#6d1f25','#c4544c',7);var u0=(t*.22)%1,n=up?(s===2?Math.round(22-10*u0):Math.round(12+10*u0)):(s===4?Math.round(8+9*u0):Math.round(16-8*u0));
  for(var i=0;i<n;i++)G.hexa(c,60+((i*197+t*50)%1000),274+(i%3)*24,14);
  T(c,'혈관',1066,234,'#ff9d8f',30,'right',900);
  T(c,s<=0?'혈액 속 포도당':up?(s===1?'혈당량이 높아짐':'혈당량이 낮아져 정상으로'):(s===3?'혈당량이 낮아짐':'혈당량이 높아져 정상으로'),560,58,'#ffd60a',42,'center',900,900);
  G.pancreas(c,190,150,2.1);T(c,'이자',190,226,'#fff',32,'center',900);
  G.liver(c,520,520,1.8);T(c,'간',520,622,'#fff',34,'center',900);
  c.save();if(!up)c.globalAlpha=.3;G.cell(c,900,520,1.1,'x',0,false);c.restore();T(c,'세포',900,622,up?'#fff':'#6b7890',34,'center',900);
  if(s===1||s===3){var named=ok(s===1?2:3);for(i=0;i<9;i++){var v=(t*.35+i/9)%1;E.dot(c,300+v*250,150+v*95+Math.sin(i)*14,10,col)}E.pill(c,(named?(s===1?'인슐린':'글루카곤'):'호르몬')+' 분비',600,136,col,38)}
  if(s===2){for(i=0;i<5;i++){var w=(t*.55+i/5)%1;G.hexa(c,500+i*10,350+w*110,13);G.hexa(c,890+i*7,350+w*110,13)}T(c,'글라이코젠으로 저장',520,686,'#e9d8a6',34,'center',900,400);T(c,'포도당 흡수',900,686,'#fff',34,'center',900,320)}
  if(s===4){for(i=0;i<6;i++){var y=(t*.55+i/6)%1;G.hexa(c,480+i*16,470-y*130,13)}T(c,'글라이코젠 → 포도당',520,686,'#e9d8a6',34,'center',900,440)}
  T(c,'단순하게 나타낸 모형',1080,742,'rgba(255,255,255,.55)',24,'right',700);
});
/* 개념 3: 체온 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  if(s<=1){panel(c,24,24,1072,712,s===1);E.brain(c,330,300,1.5,s===1);S7.body(c,780,60,.8,{plain:true});T(c,'뇌',330,540,'#fff',40,'center',900);
    T(c,'체온의 변화를 알아차리고 신호를 보내요',560,708,'#ffd60a',36,'center',900,1000);
    c.strokeStyle='#ffd60a';c.lineWidth=7;c.setLineDash([16,12]);c.lineDashOffset=-t*40;c.beginPath();c.moveTo(500,240);c.lineTo(690,200);c.stroke();c.setLineDash([]);return}
  [[24,'더울 때','#ff9d8f',s===2||s===3],[568,'추울 때','#9fd3ff',s>=4]].forEach(function(q,i){
    c.save();if(!q[3])c.globalAlpha=.28;panel(c,q[0],24,528,712,q[3],q[2]);T(c,q[1],q[0]+264,84,q[2],44,'center',900);
    var shown=i?s>=4:s>=2;
    K.skin(c,q[0]+14,108,500,420,t,{dil:shown?(i?.04:1):.5,sweat:!i&&s>=3?1:0,heat:shown?(i?.12:1):.6});c.restore()});
  if(s>=2&&ok(4))E.pill(c,'혈관 확장 → 열 방출 늘어남',288,590,'#ff9d8f',32);
  if(s>=3)E.pill(c,'땀 분비 늘어남',288,668,'#8fd0ff',32);
  if(s>=4&&ok(5))E.pill(c,'혈관 수축 → 열 방출 줄어듦',832,590,'#9fd3ff',32);
  if(s>=5){E.pill(c,'근육 떨림·세포호흡 촉진',832,660,'#ffd60a',32);T(c,'→ 열 발생 늘어남',832,718,'#ffd60a',30,'center',900,480)}
});
/* 개념 4: 신경계와 호르몬 */
concept('sc-c4','#c4Cv',function(c,W,H,s,t){
  panel(c,24,24,1072,300,s===1||s===4,'#8fe3a0');panel(c,24,344,524,300,s===2||s===4,'#ff9d8f');panel(c,572,344,524,300,s===3||s===4,'#9fd3ff');
  c.save();if(s===2||s===3)c.globalAlpha=.35;T(c,'신경계',54,82,'#8fe3a0',42,'left',900);E.brain(c,190,196,.7,false);
  [['피부 혈관',420],['땀샘',640],['근육',860]].forEach(function(q,i){c.strokeStyle='#4f9a68';c.lineWidth=9;c.beginPath();c.moveTo(280,190);c.bezierCurveTo(340,80+i*10,q[1]-90,100,q[1]+60,150);c.stroke();
    var u=(t*.9+i*.3)%1,v=1-u,px=v*v*v*280+3*v*v*u*340+3*v*u*u*(q[1]-90)+u*u*u*(q[1]+60),py=v*v*v*190+3*v*v*u*(80+i*10)+3*v*u*u*100+u*u*u*150;bx(c,px-10,py-10,20,20,4,'#ffd60a','#5a4400',3);
    bx(c,q[1]-10,160,180,100,16,'#1d4a30','#8fe3a0',3);T(c,q[0],q[1]+80,222,'#fff',34,'center',900,164)});c.restore();
  c.save();if(s===1||s===3)c.globalAlpha=.35;T(c,'갑상샘',286,398,'#fff',36,'center',900);G.thyroid(c,180,500,3);T(c,'타이록신 → 세포호흡',286,612,'#ff9d8f',34,'center',900,480);
  for(var i=0;i<8;i++){var u=(t*.3+i/8)%1;G.horm(c,250+u*240,480+Math.sin(u*8+i)*26,'a',10)}c.restore();
  c.save();if(s===1||s===2)c.globalAlpha=.35;T(c,'이자',834,398,'#fff',36,'center',900);G.pancreas(c,720,490,1.9);T(c,'인슐린·글루카곤',834,612,'#9fd3ff',34,'center',900,480);
  for(i=0;i<8;i++){var w=(t*.3+i/8)%1;G.horm(c,830+w*220,490+Math.sin(w*8+i)*26,'b',10)}c.restore();
  if(s>=4)E.pill(c,'세포의 생명활동이 잘 일어나요',560,710,'#ffd60a',40);
});
/* 단원 한눈에 */
concept('sc-wrap','#wpCv',function(c,W,H,s,t){
  var B=[[30,40,'감각기관','#9fd3ff','자극 받아들이기'],[400,40,'신경계','#7cf29a','전달·판단'],[770,40,'반응','#ffd60a','근육이 움직임'],[215,450,'호르몬','#ff9d8f','혈액을 따라'],[585,450,'일정한 몸','#c9b6ff','항상성']];
  function on(i){return s===0||s===i+1}
  function flow(a,b,col){c.strokeStyle=col;c.lineWidth=9;c.setLineDash([18,12]);c.lineDashOffset=-t*40;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.setLineDash([])}
  flow([356,170],[394,170],'#8fa0b8');flow([726,170],[764,170],'#8fa0b8');flow([560,306],[760,446],'#7cf29a');flow([546,570],[579,570],'#ff9d8f');
  B.forEach(function(b,i){var x=b[0],y=b[1];c.save();if(!on(i))c.globalAlpha=.32;panel(c,x,y,320,262,s===i+1,b[3]);T(c,b[2],x+160,y+54,b[3],42,'center',900,300);T(c,b[4],x+160,y+236,'#fff',30,'center',800,300);
    var cx=x+160,cy=y+138;
    if(i===0){E.eyeSide&&0;c.beginPath();c.moveTo(cx-90,cy);c.quadraticCurveTo(cx,cy-70,cx+90,cy);c.quadraticCurveTo(cx,cy+70,cx-90,cy);c.fillStyle='#f4f8ff';c.fill();E.dot(c,cx,cy,34,'#6b4a2e');E.dot(c,cx,cy,16,'#111');E.dot(c,cx-9,cy-10,6,'#fff')}
    else if(i===1)E.brain(c,cx,cy,.62,false);
    else if(i===2)G.muscle(c,cx,cy,128,8*Math.abs(Math.sin(t*2)));
    else if(i===3){bx(c,cx-120,cy-34,240,68,32,'#6d1f25','#c4544c',5);for(var k=0;k<6;k++)G.horm(c,cx-100+((k*41+t*50)%200),cy+(k%2?10:-10),'a',10)}
    else{c.fillStyle='rgba(124,242,154,.2)';c.fillRect(cx-120,cy-28,240,56);wave(c,cx-120,cx+120,cy,20,t,'#ffd60a')}
    c.restore()});
});

COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,W,0,[[0,'#3a2214'],[.55,'#14203a'],[1,'#0c1c34']]);c.fillRect(0,0,W,H);
  sun(c,1130,170,70,t);snowfall(c,1520,0,400,730,t,60);
  c.fillStyle='rgba(215,232,255,.14)';c.beginPath();c.ellipse(1440,735,330,26,0,0,TAU);c.fill();
  S7.body(c,1440,100,.86,{plain:true});
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#1d2f45'],[1,'#0b121c']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);c.fillStyle='rgba(124,242,154,.2)';c.fillRect(20,110,w-40,80);wave(c,20,w-20,150,34,t,'#ffd60a');T(c,'일정한 범위',w/2,250,'#7cf29a',34,'center',900);T(c,'몸의 상태',w/2,60,'#fff',34,'center',900)},
  function(c,w,h,t){endBg(c,w,h);G.liver(c,w/2,190,1.5);var up=(t%5)<2.5;T(c,up?'높을 때: 저장':'낮을 때: 내보냄',w/2,50,up?'#9fd3ff':'#c9b6ff',36,'center',900,460);for(var i=0;i<4;i++){var u=(t*.6+i/4)%1;G.hexa(c,w/2-40+i*24,up?70+u*90:160-u*90,14)}T(c,up?'인슐린':'글루카곤',w/2,284,up?'#9fd3ff':'#c9b6ff',34,'center',900)},
  function(c,w,h,t){endBg(c,w,h);var hot=(t%6)<3;K.skin(c,20,50,w-40,240,t,{dil:hot?1:.04,sweat:hot?1:0,heat:hot?1:.12});T(c,hot?'더울 때':'추울 때',w/2,38,hot?'#ff9d8f':'#9fd3ff',32,'center',900)}
];

}catch(e){console.error(e)}
runScenes();
