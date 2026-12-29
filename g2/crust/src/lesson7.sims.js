/* 지권의 변화 7차시 「풍화와 토양」 · 장면 그림과 실험 연결
   실험: cr7-core.js 의 CR7.createCandy · createIce · createAgent · createSoil. 화강암 무늬 등은 CR5 와 같은 화풍(CRA 픽셀 계산).
   과학 약속: 풍화 = 지표의 암석이 오랜 시간 잘게 부서지고 성분이 변함(침식·운반과 구별). 토양은 바위 → 조각·모래 → 겉흙 → 속흙.
   표지·도입·예상 화면에는 답(까닭·빈칸 낱말)을 그리지 않음.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 줄인 만큼 그림 속 글자(30px 이하)는 ×1.2 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.2):n)+'px'}))}});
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
bindLab('sc-candy','#cdCv','#cdLog','#cdRe',function(){return CR7.createCandy()});
bindLab('sc-ice','#icCv','#icLog','#icRe',function(){return CR7.createIce()});
bindLab('sc-agent','#agCv','#agLog','#agRe',function(){return CR7.createAgent()});
bindLab('sc-soilsim','#slCv','#slLog','#slRe',function(){return CR7.createSoil()});
}catch(e){console.error(e)}

try{
var TAU=6.28318;
function concept7(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
/* 네 칸(540×360) 그림: view 함수를 칸에 맞춰 그림 */
var CELL=[[10,10],[570,10],[10,390],[570,390]];
function quad(c,i,fn,t,u,bare){var p=CELL[i];c.save();rr(c,p[0],p[1],540,360,18);c.clip();c.translate(p[0],p[1]);fn(c,540,360,t,u,bare);c.restore()}
function veil(c,i){var p=CELL[i];rr(c,p[0],p[1],540,360,18,'rgba(3,7,13,.62)')}
function ring(c,i,t){var p=CELL[i];c.save();c.strokeStyle='#ffd60a';c.lineWidth=6;c.globalAlpha=.65+.35*Math.sin(t*3);c.beginPath();c.roundRect(p[0]+3,p[1]+3,534,354,16);c.stroke();c.restore()}

/* ---------- 도입 · 달라진 바위들 (까닭은 그리지 않음) ---------- */
concept7('sc-look','#lkCv',function(c,W,H,st,t,ok){
  c.fillStyle='#05080e';c.fillRect(0,0,W,H);
  var F=[CR7.vIce,CR7.vRoot,CR7.vRed,CR7.vCave],NM=['갈라진 바위','바위 사이의 나무','붉어진 겉','땅속 동굴'],s=Math.max(1,st);
  for(var i=0;i<4;i++){quad(c,i,F[i],t,1,true);if(i>=s)veil(c,i);else{tag(c,NM[i],CELL[i][0]+140,CELL[i][1]+338,'#fff',30,'rgba(10,14,22,.92)')}}
  if(st>=1&&st<=4)ring(c,st-1,t);
});

/* ---------- 개념 · 지표의 바위 (바위 → 돌멩이 → 모래) ---------- */
function hillScene(c,t,red){
  CR7.sky(c,1120,760,0);CRA.cloud(c,560+(t*6)%120,110,.55,3);CRA.cloud(c,880-(t*4)%80,190,.35,7);
  var k=CR7.kk(c);
  CR7.ground(c,'wt',0,600,1120,160);
  var big=CR7.block('wt-big',CR7.jag([[20,620],[30,330],[110,150],[240,96],[340,170],[400,330],[436,620]],10,31),'granite',31,k),
      mid=CR7.block('wt-mid',CR7.jag([[450,622],[470,520],[540,486],[610,522],[626,622]],6,33),'granite',33,k);
  CR7.put(c,big);
  c.strokeStyle='rgba(40,24,16,.85)';c.lineWidth=5;c.lineJoin='round';c.beginPath();c.moveTo(232,104);c.lineTo(250,190);c.lineTo(224,262);c.lineTo(256,340);c.lineTo(238,420);c.stroke();
  c.lineWidth=3;c.beginPath();c.moveTo(250,190);c.lineTo(302,232);c.moveTo(224,262);c.lineTo(170,300);c.stroke();
  CR7.put(c,mid);if(red)CR7.rust(c,mid,'wtm',6,1);
  /* 돌멩이 → 자갈 → 모래 */
  var i;for(i=0;i<26;i++)CR7.pebble(c,360+hsf(i*3)*420,590+hsf(i*7)*56,10+22*Math.pow(1-hsf(i*3),1.2),i);
  for(i=0;i<150;i++)CR7.pebble(c,660+hsf(i*5)*470,604+hsf(i*9)*70,3+9*Math.pow(hsf(i*11),3),i+40);
  var sg=c.createRadialGradient(990,640,20,990,660,190);sg.addColorStop(0,'rgba(226,202,160,.95)');sg.addColorStop(1,'rgba(226,202,160,0)');c.fillStyle=sg;c.beginPath();c.ellipse(990,664,190,62,0,0,TAU);c.fill();
  for(i=0;i<320;i++)dot(c,840+hsf(i*13)*290,626+hsf(i*17)*66,1.4+1.8*hsf(i),['#e8d4ac','#bfa274','#fff0d0'][i%3]);
  CR7.tuft(c,460,690,34,2,t);CR7.tuft(c,1070,712,30,5,t);
  return mid;
}
function hsf(n){var x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function spot(c,t,x,y,w,h){c.save();c.beginPath();c.rect(0,0,1120,760);c.roundRect(x,y,w,h,28);c.fillStyle='rgba(3,7,13,.6)';c.fill('evenodd');c.strokeStyle='#ffd60a';c.lineWidth=5;c.globalAlpha=.65+.35*Math.sin(t*3);c.beginPath();c.roundRect(x,y,w,h,28);c.stroke();c.restore()}
concept7('sc-weather','#wtCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);hillScene(c,t,s>=2);
  if(s===1){tag(c,'큰 바위',210,720,'#fff',32,'rgba(20,14,10,.96)');tag(c,'돌멩이',640,720,'#fff',32,'rgba(20,14,10,.96)');tag(c,'모래',980,720,'#fff',32,'rgba(20,14,10,.96)');
    arrow(c,310,710,540,710,'#ffd60a',9);arrow(c,730,710,910,710,'#ffd60a',9)}
  else if(s===2){spot(c,t,432,462,216,178);tag(c,'붉게 변하고 약해져요',540,420,'#ffd2a8',34,'rgba(30,12,6,.96)')}
  else if(s===3){spot(c,t,140,86,230,350);
    var u=(t*.25)%1,day=u<.5;c.save();var cx=640,cy=250;c.fillStyle='rgba(8,14,24,.92)';rr(c,cx-190,cy-112,380,224,26);c.fill();
    if(day){var g=c.createRadialGradient(cx,cy-20,4,cx,cy-20,54);g.addColorStop(0,'#fff6c8');g.addColorStop(1,'#ffb42a');dot(c,cx,cy-24,46,g)}else{dot(c,cx,cy-24,44,'#e8ecf4');dot(c,cx+20,cy-38,38,'#0c131f')}
    label(c,day?'낮: 조금 늘어나요':'밤: 조금 줄어들어요',cx,cy+74,'#fff',32,'center',800);c.restore();
    tag(c,'아주 오래 되풀이되면 금이 가요',640,440,'#ffd60a',34,'rgba(20,14,10,.97)')}
  else{tag(c,'오랜 시간 잘게 부서지고 성분이 변해요',600,70,'#fff',34,'rgba(20,14,10,.97)');tag(c,ok(1)?'풍화':'?',600,160,'#ffd60a',52,'rgba(20,14,10,.97)')}
});

/* ---------- 개념 · 네 가지 까닭 ---------- */
concept7('sc-cause','#csCv',function(c,W,H,st,t,ok){
  c.fillStyle='#05080e';c.fillRect(0,0,W,H);
  var F=[CR7.vIce,CR7.vRoot,CR7.vRed,CR7.vCave],s=Math.max(1,st),NM=['얼면서 틈을 벌려요','자라며 틈을 넓혀요','공기와 반응해요','물에 녹아요'],ANS=['부피','뿌리','산소',''];
  for(var i=0;i<4;i++){var on=i===s-1,u=on?Math.min(1,.15+t/3.5):i<s-1?1:.15;quad(c,i,F[i],t,u,i>=s);
    if(!on)veil(c,i);
    if(i<s){var lab=i===3?'지하수가 석회암을 녹여요':(ok(i+2)?ANS[i]:'?')+' · '+NM[i];tag(c,lab,CELL[i][0]+270,CELL[i][1]+338,on?'#ffd60a':'#fff',31,'rgba(10,14,22,.94)')}}
  ring(c,s-1,t);
});

/* ---------- 개념 · 바위에서 흙으로 ---------- */
concept7('sc-layer','#lyCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st),U=[.06,.42,.68,1,1][s-1];
  c.fillStyle='#101a28';c.fillRect(0,0,W,H);
  c.save();c.translate(0,0);
  var P=CR7.soilColumn(c,U,t,{h:760,lit:s===1?0:s===2?1:s===3?2:s===4?3:null});c.restore();
  var NM=['바위','바위 조각·모래','겉흙','속흙'],Y=[P.rock,P.frag,P.top,P.sub],X=[860,560,560,760];
  if(s<5){var i=s-1;tag(c,NM[i],X[i],Math.min(720,Y[i]+12),'#ffd60a',36,'rgba(10,14,22,.95)')}
  else{for(var j=0;j<4;j++)tag(c,NM[j],[960,820,200,520][j],Math.min(720,Y[j]+10),'#fff',30,'rgba(10,14,22,.93)');
    tag(c,'풍화로 만들어진 흙',560,60,'#fff',32,'rgba(20,14,10,.97)');tag(c,ok(5)?'토양':'?',560,128,'#ffd60a',48,'rgba(20,14,10,.97)')}
});

/* ---------- 표지: 금 간 바위 · 돌멩이 · 흙과 풀 (글자·화살표 없음, 까닭은 그리지 않음) ---------- */
COVER=function(c,W,H,t){
  CR7.sky(c,W,860,0);CRA.cloud(c,1180+(t*7)%200,150,1,3);CRA.cloud(c,1640-(t*5)%160,300,.7,9);
  c.fillStyle='#6f93b4';c.beginPath();c.moveTo(0,700);[[180,560],[360,640],[620,500],[860,620],[1080,470],[1300,600],[1600,430],[1920,560]].forEach(function(p){c.lineTo(p[0],p[1])});c.lineTo(1920,760);c.lineTo(0,760);c.fill();
  var k=1;
  var L=CR7.block('cv-L',CR7.jag([[1050,760],[1090,560],[1190,370],[1330,250],[1432,262],[1404,400],[1446,500],[1420,640],[1450,760]],14,37),'granite',37,k),
      R=CR7.block('cv-R',CR7.jag([[1450,760],[1420,640],[1446,500],[1404,400],[1432,262],[1560,290],[1710,420],[1800,580],[1850,760]],14,39),'granite',39,k);
  CR7.tree(c,1830,740,1.5,t,5);CR7.tree(c,1090,742,.55,t,8);
  CR7.put(c,L,-5,0);CR7.put(c,R,5,0);
  c.fillStyle='#2a1c12';c.beginPath();c.moveTo(1426,258);c.lineTo(1412,400);c.lineTo(1450,500);c.lineTo(1442,268);c.closePath();c.fill();
  CR7.ground(c,'cover',0,728,1920,352);
  for(var i=0;i<60;i++){var x=860+hsf(i*3)*420,y=722+hsf(i*7)*24;CR7.pebble(c,x,y,6+26*Math.pow(hsf(i*11),2)*((x-860)/420),i)}
  for(var j=0;j<34;j++)CR7.tuft(c,930+j*30+hsf(j)*16,736+hsf(j*3)*8,22+30*hsf(j*5),j,t);
  var sh=c.createLinearGradient(0,0,1200,0);sh.addColorStop(0,'rgba(5,10,20,.95)');sh.addColorStop(.6,'rgba(5,10,20,.72)');sh.addColorStop(1,'rgba(5,10,20,0)');c.fillStyle=sh;c.fillRect(0,0,1200,H);
  var bt=c.createLinearGradient(0,880,0,H);bt.addColorStop(0,'rgba(5,10,20,0)');bt.addColorStop(1,'rgba(5,10,20,.92)');c.fillStyle=bt;c.fillRect(0,880,W,H-880);
};

/* ---------- 정리 카드 ---------- */
function endBg(c,w,h){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#223349');g.addColorStop(1,'#0b121c');c.fillStyle=g;c.fillRect(0,0,w,h)}
END=[
 function(c,w,h,t){endBg(c,w,h);var a=CR7.block('end-r',CR7.jag([[24,214],[40,100],[110,58],[170,92],[196,214]],5,45),'granite',45,CR7.kk(c));CR7.put(c,a);
   arrow(c,212,150,268,150,'#ffd60a',9);for(var i=0;i<36;i++)CR7.pebble(c,300+hsf(i*3)*170,178+hsf(i*7)*36,4+13*Math.pow(hsf(i*11),2),i);
   label(c,'잘게 부서지고 변해요',w/2,h-20,'#ffd60a',28,'center',900)},
 function(c,w,h,t){endBg(c,w,h);var F=[CR7.vIce,CR7.vRoot,CR7.vRed,CR7.vCave],NM=['언 물','뿌리','산소','녹음'];
   F.forEach(function(f,i){var x=6+(i%2)*244,y=6+(i>>1)*146;c.save();rr(c,x,y,240,142,10);c.clip();c.translate(x,y);c.scale(240/540,240/540);c.translate(0,-24);f(c,540,360,t,1);c.restore();tag(c,NM[i],x+54,y+130,'#fff',22,'rgba(10,14,22,.92)')})},
 function(c,w,h,t){endBg(c,w,h);var s=w/1120;c.save();c.scale(s,s);CR7.soilColumn(c,1,t,{h:560});c.restore();
   label(c,'바위에서 토양으로',w/2,h-14,'#ffd60a',28,'center',900)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(0,function(c,w,h,t){EndFx.flow(c,[[0.422*w,0.498*h],[0.532*w,0.498*h]],t,1.2,'#ffffff');var k=EndFx.k(t,2,2);if(k===0){EndFx.ring(c,0.222*w,0.460*h,0.181*w,t)}if(k===1){EndFx.box(c,0.595*w,0.537*h,0.380*w,0.209*h,t)}});
