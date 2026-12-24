/* 생식과 유전 3차시 「체세포분열」 · 장면 그림과 실험 연결
   실험: rp3-core.js 의 RP3.createMitosis · createCyto
   과학 약속: 분열 전 DNA 복제 → 염색체 배열 → 염색분체 분리 → 세포질분열. 딸세포의 염색체 수는 모세포와 같다.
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
bindLab('sc-div','#mtCv','#mtLog','#mtRe',function(){return RP3.createMitosis()});
bindLab('sc-cyto','#cyCv','#cyLog','#cyRe',function(){return RP3.createCyto()});
}catch(e){console.error(e)}

try{
var E3=RP3,T3=E3.T,bx3=E3.box,el3=E3.el,dt3=E3.dot,ln3=E3.line;
function concept3(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,since=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,st,t,Math.max(0,t-since),ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;tt=(ts-t0)/1000;frame(tt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;tt=0;since=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};if(b.st!==st)since=tt;st=b.st;ok=b.ok;frame(tt)}});
}
function put(c,x,y,s,p,o){c.save();c.translate(x,y);c.scale(s,s);E3.draw(c,p,o);c.restore()}
function ease3(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
/* 도입: 피부를 잘라 본 모습. 맨 아래층의 세포가 나누어져 빈 곳을 채움 */
function skin(c,fill,t){
  c.fillStyle='#e9a58c';c.fillRect(40,520,1040,200);
  var R=[[300,'#f7d9c4'],[372,'#f2c6ac'],[444,'#ecb092']];
  for(var r=0;r<3;r++)for(var i=0;i<13;i++){
    var x=80+i*80,gap=i>=5&&i<=7;
    var a=gap?ease3(fill*1.5-(2-r)*.25-(i===6?.15:0)):1;
    if(a<=0)continue;
    c.save();c.globalAlpha=a;var s=.4+.6*a;
    bx3(c,x-37*s,R[r][0]+36-34*s,74*s,68*s,22*s,R[r][1],'#9c5a44',3);
    el3(c,x,R[r][0]+36,13*s,11*s,'#7a55b8');c.restore()}
  c.strokeStyle='#9c5a44';c.lineWidth=5;c.beginPath();c.moveTo(40,518);c.lineTo(1080,518);c.stroke();
}
concept3('sc-look','#lkCv',function(c,s,t,u){
  T3(c,'피부를 잘라 본 모습',60,60,'#fff',40,'left',900);
  skin(c,s>=2?Math.min(1,(s>2?9:u)*.3):0,t);
  if(s>=1&&s<2){c.setLineDash([12,9]);bx3(c,441,292,238,226,20,null,'#ffd60a',5);c.setLineDash([]);T3(c,'상처',560,262,'#ffd60a',44)}
  if(s>=2){T3(c,s>=2&&u>3.4||s>2?'세포의 수가 늘어나 빈 곳이 메워졌어요':'둘레의 세포가 나누어져요',560,262,'#7cf29a',40,'center',800,1000)}
  if(s>=3){bx3(c,250,90,620,100,20,'rgba(5,14,24,.95)','#ffd60a',3);T3(c,'염색체 수는 같을까?',560,155,'#ffd60a',48)}
  T3(c,'피부 겉',60,290,'#cfe0ff',28,'left',700);T3(c,'피부 속',60,690,'#4a2015',30,'left',800);
});
/* 분열 전: 모세포, DNA 복제, 두 과정 */
concept3('sc-c1','#c1Cv',function(c,s,t,u,ok){
  var rep=s>3?1:s===3?Math.min(1,u*.35):0;
  if(s<4){
    put(c,560,400,.86,rep,{t:t});
    T3(c,s>=2?'모세포':'체세포',560,90,'#fff',46);
    if(s>=3){bx3(c,290,664,540,70,16,'rgba(5,14,24,.95)','#7cf29a',3);T3(c,ok(1)?'핵 속의 DNA가 복제돼요':'핵 속의 DNA에 일어나는 일은?',560,712,'#7cf29a',36,'center',800,510)}
  }else{
    var k=(u*.4)%3;
    put(c,215,390,.4,1,{t:t});put(c,900,390,.4,k<1.5?1+k:2.5+(k-1.5)*1.67,{t:t});
    T3(c,'DNA가 복제된 모세포',215,200,'#fff',34,'center',800,360);T3(c,'분열',900,200,'#fff',34);
    arrow(c,420,390,690,390,'#ffd60a',9);
    T3(c,'① 핵이 나누어짐',555,540,'#ffd60a',40);T3(c,'↓',555,600,'#fff',44);
    T3(c,ok(2)?'② 세포질분열':'② 세포질이 나누어짐',555,665,'#7cf29a',40,'center',800,480);
  }
});
/* 네 시기 */
concept3('sc-c2','#c2Cv',function(c,s,t,u,ok){
  var P=[[285,205,1.999,'전기'],[835,205,3,'중기'],[285,555,3.62,'후기'],[835,555,4.72,'말기']];
  P.forEach(function(v,i){
    var on=s===i+1||s===0||s>=5;
    bx3(c,v[0]-262,v[1]-182,524,348,18,'#102235',on&&s>0&&s<5?'#ffd60a':'#2d4560',on&&s>0&&s<5?5:2);
    c.save();c.globalAlpha=on?1:.3;
    var p=v[2];if(s===i+1){var k=Math.min(1,u*.45);p=[1+k*.999,2+k,3+k*.8,4+k*.95][i]}
    put(c,v[0],v[1]+20,.44,p,{t:t});
    T3(c,v[3],v[0]-240,v[1]-138,'#fff',36,'left',900);c.restore()});
  if(s>=5){T3(c,'전기 → 중기 → 후기 → 말기 (이어지는 과정)',560,744,'#7cf29a',32,'center',800,1060)}
});
/* 모세포와 딸세포의 염색체 견주기 */
function setRow(c,x,y,s){[0,2,1,3].forEach(function(i,k){E3.single(c,x+(k-1.5)*54*s,y,i,s,26*s)})}
concept3('sc-c3','#c3Cv',function(c,s,t,u,ok){
  el3(c,560,170,215,140,'rgba(92,190,140,.2)','#7fd9a8',6);setRow(c,560,170,.95);
  T3(c,'모세포 · 염색체 4개',920,120,'#fff',34,'center',800,330);
  arrow(c,460,305,330,420,'#ffd60a',9);arrow(c,660,305,790,420,'#ffd60a',9);
  [280,840].forEach(function(x){el3(c,x,540,200,135,'rgba(92,190,140,.2)','#7fd9a8',6);setRow(c,x,540,.95);
    if(s>=1)T3(c,ok(4)?'딸세포':'새로 만들어진 세포',x,718,'#ffd60a',36,'center',800,440);
    if(s>=2)T3(c,'4개',x,450,'#7cf29a',34)});
  if(s>=3){bx3(c,40,60,290,120,18,'rgba(5,14,24,.95)','#7cf29a',3);T3(c,'두 세포의',185,110,'#7cf29a',32);T3(c,'염색체 구성이 같아요',185,156,'#7cf29a',32,'center',800,264)}
  if(s>=4)T3(c,'1개 → 2개',560,460,'#fff',42);
});
/* 동물 세포와 식물 세포 */
concept3('sc-c4','#c4Cv',function(c,s,t,u){
  [[285,false,'동물 세포',1],[835,true,'식물 세포',2]].forEach(function(v){
    var on=s===0||s>=3||s===v[3],q=s===v[3]?Math.min(1,u*.35):s>v[3]?1:0;
    c.save();c.globalAlpha=on?1:.35;
    T3(c,v[2],v[0],150,'#fff',44,'center',900);
    c.translate(v[0],390);c.scale(.55,.55);
    if(v[1])E3.plantShape(c,q);else E3.animalShape(c,.7,q,10);
    [-1,1].forEach(function(d){E3.membrane(c,d*228,0,120,1);for(var i=0;i<4;i++)E3.thread(c,d*228,0,114,i,0,t)});
    c.restore()});
  if(s>=1){T3(c,'밖에서 안으로',285,620,'#ffd60a',38)}
  if(s>=2){T3(c,'안에서 바깥으로',835,620,'#7cf29a',38)}
  if(s>=3){T3(c,'두꺼운 겉 테두리: 세포벽',835,670,'#9fd3ff',34,'center',800,500)}
});
/* 표지: 여러 시기의 세포 (이름·수 없음) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#123047');g.addColorStop(1,'#07121f');c.fillStyle=g;c.fillRect(0,0,W,H);
  [[1400,390,.62,0],[1700,150,.25,2.2],[1070,630,.27,3.4],[1680,620,.3,1.3],[190,650,.24,4.2],[560,665,.2,2.8]].forEach(function(v,i){
    var k=(t*.28+v[3])%6.4,p=Math.min(5,k);
    c.save();c.globalAlpha=(i?.75:1)*Math.min(1,k*2,(6.4-k)*1.5);
    put(c,v[0]+Math.sin(t*.4+i*2)*14,v[1]+Math.cos(t*.5+i)*10,v[2],p,{t:t+i});c.restore()});
};
function endBg3(c,w,h){c.fillStyle='#10202f';c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg3(c,w,h);put(c,248,150,.4,Math.min(1,(t*.4)%2.2),{t:t})},
  function(c,w,h,t){endBg3(c,w,h);var k=(t*.45)%3;put(c,248,150,.47,k<1?2+k:k<2?3+(k-1):4,{t:t})},
  function(c,w,h,t){endBg3(c,w,h);put(c,248,150,.47,4+Math.min(1,t*.35),{t:t})}
];
}catch(e){console.error(e)}
runScenes();
