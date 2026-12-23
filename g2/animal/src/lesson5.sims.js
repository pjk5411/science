/* 동물과 에너지 5차시 「혈관과 혈액」 · 장면 그림과 실험 연결
   실험: an5-core.js 의 AN5.createSwap · createVein · createSpin (혈구·혈관 단면 그림도 AN5).
   과학 약속: 벽은 동맥 > 정맥 > 모세혈관(한 겹), 혈액은 어디서나 붉은색, 혈구 크기는 백혈구 > 적혈구 > 혈소판.
   표지·도입에는 혈관 이름을 그리지 않는다. 정답 이름표는 번호 빈칸이 열린 뒤에 나온다.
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
  cv.addEventListener('contextmenu',function(e){e.preventDefault()});
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-swap','#swCv','#swLog','#swRe',function(){return AN5.createSwap()});
bindLab('sc-vein','#vnCv','#vnLog','#vnRe',function(){return AN5.createVein()});
bindLab('sc-spin','#spCv','#spLog','#spRe',function(){return AN5.createSpin()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,P=AN1,M=AN5,T=P.T,bx=P.box,lg=P.lg,el=P.el;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
var tg=M.tag;
function card(c,x,y,w,h,head,sub,on,col){bx(c,x,y,w,h,20,on?'#1b2f47':'#121d2b',on?col:'rgba(255,255,255,.14)',on?5:2);T(c,head,x+w/2,y+h*.42,on?col:'#8b95a3',38,'center',900,w-20);T(c,sub,x+w/2,y+h*.78,on?'#fff':'#8b95a3',30,'center',800,w-20)}
function ring(c,x,y,r,t){c.save();c.globalAlpha=.6+.4*Math.sin(t*4);el(c,x,y,r,r,0,null,'#ffd60a',7);c.restore()}

/* 도입: 살갗 아래 */
concept('sc-look','#lkCv',function(c,W,H,s,t){
  M.skin(c,t);
  function lead(x1,y1,x2,y2){c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();el(c,x2,y2,7,7,0,'#fff')}
  if(s>=1){lead(800,656,760,540);tg(c,'콩콩 뛰는 깊은 곳의 관',800,680,38,s===1?'#ffd60a':'#fff',s===1?'#ffd60a':null)}
  if(s>=2){lead(330,100,330,305);tg(c,'푸르게 비치는 얕은 곳의 줄',360,80,38,s===2?'#9fd3ff':'#fff',s===2?'#9fd3ff':null)}
  if(s>=3){c.strokeStyle='#8e2028';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(800,190);c.lineTo(825,252);c.lineTo(852,188);c.stroke();el(c,826,172,20,16,0,'#c4262c','#7a0e14',3);tg(c,'긁힌 곳',950,110,38,s===3?'#ff9d8f':'#fff',s===3?'#ff9d8f':null)}
  if(s>=4){bx(c,0,0,W,H,0,'rgba(6,10,16,.93)');T(c,'두 길은 어떻게 다를까?',560,340,'#fff',60,'center',900);T(c,'피 속에는 무엇이 있을까?',560,460,'#ffd60a',60,'center',900)}
});

/* 개념 1: 세 혈관의 가로 단면 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  var P3=[[200,'art',165,[1,2],1,'동맥','#ff9d8f'],[560,'cap',96,[3],2,'모세혈관','#ffd60a'],[930,'vein',150,[4],3,'정맥','#9fd3ff']];
  P3.forEach(function(p){var on=p[3].indexOf(s)>=0,seen=s>=p[3][0];c.save();c.globalAlpha=on||s>=5?1:seen?.7:.4;M.cross(c,p[0],340,p[2],p[1],t);c.restore();
    var named=seen&&ok(p[4]);tg(c,named?p[5]:'?',p[0],560,40,named?p[6]:'#fff',on?'#ffd60a':null)});
  tg(c,'아주 크게 확대',560,200,28,'#cfe0ff');
  if(s===2){T(c,'두껍고 탄력 있는 벽',300,120,'#ffd60a',36,'center',900);c.strokeStyle='#ffd60a';c.lineWidth=4;c.beginPath();c.moveTo(270,140);c.lineTo(235,192);c.stroke()}
  if(s===3){T(c,'벽 = 세포 한 겹',560,130,'#ffd60a',36,'center',900)}
  if(s===4){T(c,'동맥보다 얇은 벽, 넓은 속',800,120,'#ffd60a',36,'center',900,600)}
  if(s>=5){arrow(c,370,340,452,340,'#ff5a50',9);arrow(c,666,340,748,340,'#ff5a50',9);T(c,'심장에서 →',200,130,'#ff9d8f',34,'center',900);T(c,'→ 심장으로',930,130,'#9fd3ff',34,'center',900)
    bx(c,110,620,900,100,22,'#14263a','#7cf29a',3);T(c,'벽 두께  동맥 > 정맥 > 모세혈관',560,683,'#7cf29a',42,'center',900,860)}
  else if(!s)T(c,'세 가지 관을 잘라 봐요',560,680,'#cfe0ff',40,'center',900);
});

/* 개념 2: 돌아오는 길의 문 (실험 1의 혈관을 저절로 눌렀다 놓음) */
(function(){
  var core=M.createVein({demo:true}),last=null,held=false;
  concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
    var dt=last==null||t<last?0:Math.min(.05,t-last);last=t;
    var f=t%4,press=s>=2&&s<4&&f<2;
    if(s>=2&&s<4){if(press&&!held){core.down(560,230);held=true}if(press)core.move(560,230+Math.min(1,f/1.2)*75)}
    if(held&&!press){core.up();held=false}
    core.step(dt);core.take();if(s<2&&!held)core.flow(dt);
    if(s>=4){bx(c,0,0,W,H,0,'#0c1824');var p=Math.pow(Math.max(0,Math.sin(t*4.2)),4);M.cross(c,330,390,200,'art',t);ring(c,330,390,228+14*p,t);tg(c,'동맥: 콩콩',330,680,40,'#ff9d8f');
      T(c,'심장이 밀 때마다',840,330,'#fff',42,'center',900);T(c,'벽이 늘었다 돌아와요',840,400,'#ffd60a',42,'center',900,520);T(c,'= 맥박',840,490,'#7cf29a',52,'center',900);return}
    core.draw(c);
    T(c,s>=3?'근육이 누르고 놓기를 되풀이':s>=2?(press?'누를 때: 심장 쪽 판막이 열림':'놓을 때: 손 쪽 판막이 열림'):'압력이 낮아 천천히 흘러요',560,600,'#ffd60a',42,'center',900,1060);
    if(s>=3){arrow(c,420,640,720,640,'#7cf29a',12);T(c,'혈액은 심장 쪽으로',560,710,'#7cf29a',38,'center',900)}
  });
})();

/* 개념 3: 액체와 붉은 원반 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  M.testTube(c,150,110,650,150,true);
  function lead(y,on){c.strokeStyle=on?'#ffd60a':'rgba(255,255,255,.45)';c.lineWidth=4;c.beginPath();c.moveTo(232,y);c.lineTo(330,y);c.stroke()}
  if(s>=1){lead(270,s===2||s===3);lead(560,s>=4);
    tg(c,s>=2&&ok(4)?'혈장':'액체 부분',440,270,38,'#ffe9a8',s===2||s===3?'#ffd60a':null);tg(c,s>=4&&ok(5)?'적혈구':'세포 부분',440,560,38,'#ff9d8f',s>=4?'#ffd60a':null)}
  if(s===2){M.view(c,'up',820,380,230,t)}
  else if(s===3){M.view(c,'up',820,380,230,t);['영양소','이산화 탄소','노폐물','열'].forEach(function(n,i){var y=((t*.22+i/4)%1),x=700+(i%2)*240;tg(c,n,x,190+y*390,34,'#ffd60a')})}
  else if(s===4){M.view(c,'low',820,380,230,t)}
  else if(s>=5){bx(c,570,80,520,260,26,'#123047','#9fd3ff',3);bx(c,570,460,520,260,26,'#3a2230','#ff9d8f',3);T(c,'폐: 산소가 많은 곳',830,135,'#9fd3ff',36,'center',900);T(c,'온몸: 산소가 적은 곳',830,690,'#ff9d8f',36,'center',900);
    var u=(t*.18)%1,y=u<.5?235+(575-235)*Math.min(1,Math.max(0,(u-.15)/.25)):575-(575-235)*Math.min(1,Math.max(0,(u-.65)/.25)),x=830+Math.sin(u*TAU)*40;
    var have=u<.42||u>.92;M.rbc(c,x,y,76,.2,.92);
    [[-52,-34],[52,-28],[-30,50],[44,44]].forEach(function(o,i){var far=have?0:Math.min(1,((u-.42)/.1)),dx=o[0]*(1+far*2.6),dy=o[1]*(1+far*.6);if(u>.8&&!have){var k=Math.min(1,(u-.8)/.12);dx=o[0]*(1+(1-k)*3);dy=o[1]}if(have||far<1||u>.8)M.mol(c,'o2',x+dx,y+dy,14,'#ff6b5a')});
    tg(c,have?'산소와 붙음':'산소가 떨어짐',830,400,32,'#ffd60a')}
  if(!s)T(c,'돌려 나눈 혈액을 다시 봐요',720,390,'#cfe0ff',40,'center',900,700);
});

/* 개념 4: 백혈구 · 혈소판 · 수 */
function bug(c,x,y,a,k){c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);bx(c,-28,-13,56,26,13,'#7ed07a','#2f6a2c',3);c.strokeStyle='#7ed07a';c.lineWidth=3;c.beginPath();c.moveTo(28,0);c.bezierCurveTo(42,-14,48,14,64,0);c.stroke();c.restore()}
function eat(c,x,y,r,t){var f=(t%4)/4,u=Math.min(1,f/.55),bxp=x+r*2.3*(1-u)+r*.5*u,byp=y-r*.5*(1-u);M.wbc(c,x+r*.25*Math.sin(u*Math.PI),y,r,t);if(f<.8){c.globalAlpha=f>.55?1-(f-.55)/.25:1;bug(c,f>.55?x+r*.5:bxp,f>.55?y:byp,-.3,r/110*(f>.55?1-(f-.55):1));c.globalAlpha=1}}
function wound(c,x,y,w,t){var f=(t%6)/6,g=w*.16;
  bx(c,x,y,w/2-g/2,w*.12,10,'#f2b3a6','#8a3a34',4);bx(c,x+w/2+g/2,y,w/2-g/2,w*.12,10,'#f2b3a6','#8a3a34',4);
  bx(c,x,y+w*.12,w,w*.3,0,'#7a2430');for(var i=0;i<6;i++){var q=((i/6+t*.07)%1);M.rbc(c,x+30+q*(w-60),y+w*.27+Math.sin(i*2)*w*.07,w*.045,i,.8)}
  var n=Math.min(9,Math.floor(f*14));for(i=0;i<9;i++){var tx=x+w/2-g/2+10+(i%3)*(g-20)/2,ty=y+w*.02+Math.floor(i/3)*w*.045;if(i<n)M.plt(c,tx,ty,w*.032,i+2);else M.plt(c,x+60+((i*97+t*50)%(w-120)),y+w*.18+(i%3)*w*.07,w*.022,i+2)}
  if(f<.45){var d=(f*5)%1;el(c,x+w/2,y-10-d*60,9,12,0,'#c4262c')}}
concept('sc-c4','#c4Cv',function(c,W,H,s,t){
  if(s===1){eat(c,480,400,170,t);tg(c,'백혈구',480,680,40,'#9fd3ff');if((t%4)/4<.45){var u=Math.min(1,(t%4)/4/.55);tg(c,'세균',480+391*(1-u)+85*u,400-85*(1-u)-70,36,'#7cf29a')}}
  else if(s===2){wound(c,120,260,880,t);tg(c,'혈소판이 상처로 모여요',560,680,40,'#ffd60a')}
  else if(s===3){[['적혈구',40,'#ff9d8f',190],['혈소판',10,'#ffd60a',560],['백혈구',2,'#9fd3ff',930]].forEach(function(g,i){bx(c,g[3]-165,110,330,470,24,'#121d2b',g[2],3);var r=P.rnd(i+4),k;for(k=0;k<g[1];k++){var x=g[3]-130+(i===2?60+k*140:(k%5)*65),y=i===2?340:160+Math.floor(k/(i?2:5))*(i?80:54);if(i===1)x=g[3]-60+(k%2)*120;if(i===0)M.rbc(c,x,y,27,0,.95);else if(i===1)M.plt(c,x,y,15,k+2);else M.wbc(c,x,y,44,t+k)}tg(c,g[0],g[3],640,40,g[2])});T(c,'많다  >  >  적다 (그림의 개수는 예시)',560,725,'#cfe0ff',30,'center',800)}
  else if(s>=4){[['운반','적혈구 · 혈장','#ff9d8f'],['보호','백혈구','#9fd3ff'],['지혈','혈소판','#ffd60a']].forEach(function(g,i){card(c,160,80+i*220,800,180,g[0],g[1],true,g[2])})}
  else{eat(c,290,300,100,t);wound(c,560,300,480,t);T(c,'붉은 원반 말고도 있어요',560,640,'#cfe0ff',42,'center',900)}
});

/* 표지: 가지를 친 혈관 속을 흐르는 혈구 (이름·두께 설명 없음) */
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#2a141c'],[.6,'#3a1a22'],[1,'#170b10']]);c.fillRect(0,0,W,H);
  c.fillStyle=P.rg(c,1500,460,60,800,[[0,'rgba(255,120,100,.22)'],[1,'rgba(255,120,100,0)']]);c.fillRect(0,0,W,H);
  M.network(c,t);
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(8,8,12,.82)'],[.46,'rgba(8,8,12,.55)'],[.66,'rgba(8,8,12,0)']]);c.fillRect(0,0,W,H);
};
function endBg(c,w,h){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1d2f45');g.addColorStop(1,'#0b121c');c.fillStyle=g;c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);M.cross(c,90,135,72,'art',t);M.cross(c,248,135,48,'cap',t);M.cross(c,405,135,66,'vein',t);tg(c,'동맥',90,260,30,'#ff9d8f');tg(c,'모세',248,260,30,'#ffd60a');tg(c,'정맥',405,260,30,'#9fd3ff')},
  function(c,w,h,t){endBg(c,w,h);bx(c,-5,70,w+10,90,0,'#8a2a34');bx(c,-5,62,w+10,14,7,'#f2b3a6');bx(c,-5,154,w+10,14,7,'#f2b3a6');for(var i=0;i<4;i++)M.rbc(c,((i*140+t*30)%560)-30,115,28,i,.9);
    for(i=0;i<5;i++){var u=(t*.35+i/5)%1;M.mol(c,'o2',80+i*42,145+u*95,9,'#ff6b5a');M.mol(c,'co2',300+i*40,240-u*95,8,'#9fb3c8')}tg(c,'산소·영양소 ↓',125,272,28,'#ffd60a');tg(c,'노폐물 ↑',380,272,28,'#cfe0ff')},
  function(c,w,h,t){endBg(c,w,h);M.testTube(c,80,30,270,80,true);M.rbc(c,230,90,48,t*.3,.9);M.wbc(c,390,90,52,t);M.plt(c,240,215,24,4);tg(c,'적혈구',230,165,28,'#ff9d8f');tg(c,'백혈구',390,165,28,'#9fd3ff');tg(c,'혈소판',320,268,28,'#ffd60a')}
];
}catch(e){console.error(e)}
runScenes();
