/* 지권의 변화 8차시 「움직이는 대륙」 · 장면 그림과 실험 연결
   실험: cr8-core.js 의 CR8.createPuzzle · createGlacier · createDrift. 대륙 모양은 Natural Earth 실제 해안선.
   과학 약속: 해안선은 딱 맞지 않음, 화석·빙하 흔적·산맥은 대륙과 함께 움직임, 중간 길은 단순한 모형. 판 이야기는 다음 차시.
   표지·도입·예상 화면에는 답(모아 놓은 모습·빈칸 낱말)을 그리지 않음.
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
bindLab('sc-puzzle','#pzCv','#pzLog','#pzRe',function(){return CR8.createPuzzle()});
bindLab('sc-glacier','#glCv','#glLog','#glRe',function(){return CR8.createGlacier()});
bindLab('sc-driftsim','#drCv','#drLog','#drRe',function(){return CR8.createDrift()});
}catch(e){console.error(e)}

try{
var TAU=6.28318;
function concept8(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function pulse(t){return .65+.35*Math.sin(t*3)}
function spot(c,t,x,y,r){c.save();c.strokeStyle='#ffd60a';c.lineWidth=5;c.globalAlpha=pulse(t);c.setLineDash([12,9]);c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();c.setLineDash([]);c.restore()}
/* 지금 위치에서 경도·위도 조건에 맞는 해안선만 밝게 */
function coastSeg(c,k,pr,lo0,lo1,la0,la1,col,w){
  var R=CR8.P[k].land,q=CR8.fitQ(k);c.save();c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.shadowColor=col;c.shadowBlur=10;
  R.forEach(function(r){c.beginPath();var pen=false;for(var i=0;i<r.length;i++){var v=r[i],lo=Math.atan2(v[1],v[0])*180/Math.PI,la=Math.asin(v[2])*180/Math.PI;
    if(lo>=lo0&&lo<=lo1&&la>=la0&&la<=la1){var p=pr.p(CR8.qrot(q,v));if(pen)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1]);pen=true}else pen=false}c.stroke()});c.restore();
}
function at(pr,k,lon,lat){return pr.p(CR8.qrot(CR8.fitQ(k),CR8.vec(lon,lat)))}
function gond(c,pr,keys,o){o=o||{};keys.forEach(function(k){CR8.piece(c,k,CR8.fitQ(k),pr,{shelf:o.shelf,a:o.dim&&o.dim.indexOf(k)>=0?.4:1})})}
function names(c,pr,keys,dx){keys.forEach(function(k){var p=pr.p(CR8.qrot(CR8.fitQ(k),CR8.P[k].c)),d={afr:-10,sam:0,ant:26,ind:-4,aus:8,nam:0,eur:0}[k];CR8.name(c,CR8.NAME[k],p[0]+((dx&&dx[k])||0),p[1]+d,26)})}
var ALL=['afr','sam','ant','ind','aus'];

/* ---------- 도입 · 지금의 세계 지도 ---------- */
var LM=null;
concept8('sc-look','#lkCv',function(c,W,H,st,t,ok){
  c.fillStyle='#0a1422';c.fillRect(0,0,W,H);
  var m=LM||(LM=CR8.moll(194,560,372));CR8.world(c,m,1);
  ['nam','sam','eur','afr','ind','aus','ant'].forEach(function(k){CR8.wname(c,m,k,1,20)});
  function ll(lo,la){return m.ll(lo,la)}
  function line(pts,col){c.save();c.strokeStyle=col;c.lineWidth=10;c.lineCap='round';c.shadowColor=col;c.shadowBlur=14;c.globalAlpha=pulse(t);c.beginPath();pts.forEach(function(p,i){var q=ll(p[0],p[1]);if(i)c.lineTo(q[0],q[1]);else c.moveTo(q[0],q[1])});c.stroke();c.restore()}
  if(st===1){line([[-51,0],[-44,-2.5],[-35,-5.5],[-35,-9],[-39,-14],[-39,-20],[-42,-23],[-48,-26],[-53,-34]],'#ffd60a');line([[8.5,4.5],[9.5,0],[13,-6],[12,-16],[15,-27],[18.5,-34]],'#ffd60a')}
  if(st===2){[[-55,-36],[19,-32]].forEach(function(p){var q=ll(p[0],p[1]);spot(c,t,q[0],q[1],36);CR8.mes(c,q[0],q[1],38)});CR8.pill(c,'같은 파충류의 화석',(ll(-55,-36)[0]+ll(19,-32)[0])/2,ll(0,-58)[1],'#fff',28)}
  if(st===3){var q=ll(79,20);spot(c,t,q[0],q[1],44);CR8.scratch(c,q[0]-12,q[1]+14,q[0]+8,q[1]-10,22);CR8.pill(c,'지금은 더운 곳',q[0]+40,q[1]+88,'#ffb36b',28)}
  if(st>=4){CR8.pill(c,'대륙은 늘 지금 자리였을까?',560,70,'#ffd60a',36)}
});

/* ---------- 개념 · 모양과 생물의 흔적 ---------- */
concept8('sc-coast','#ctCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st),pr;CR8.sea(c,W,H);
  if(s<=3){
    if(s===2){pr=CR8.laea(9,-2,980,560,380)}else{pr=CR8.laea(2,-17,560,560,380)}
    CR8.graticule(c,pr);gond(c,pr,['afr','sam'],{shelf:s===3});
    if(s===1){coastSeg(c,'sam',pr,-58,-34.5,-35,1,'#ffd60a',8);coastSeg(c,'afr',pr,-2,20,-35,6,'#ffd60a',8);
      var a=at(pr,'sam',-48,-10),b=at(pr,'afr',22,-14);CR8.name(c,'남아메리카',a[0]-120,a[1],32);CR8.name(c,'아프리카',b[0]+90,b[1],32);CR8.pill(c,'마주 보는 해안선의 모양이 닮았어요',560,720,'#ffd60a',28)}
    else if(s===2){coastSeg(c,'sam',pr,-52,-34.5,-16,1,'#ffd60a',5);coastSeg(c,'afr',pr,-2,16,-16,6,'#9fd3ff',5);
      var g=at(pr,'afr',7,4.5);spot(c,t,g[0]-6,g[1]+10,96);CR8.pill(c,'빈틈이나 겹치는 곳이 있어요',560,66,'#ffb36b',30);CR8.pill(c,'강이 흙을 쌓고, 파도가 깎으며 해안선이 변해요',560,718,'#fff',28)}
    else{CR8.pill(c,'점선 = 바닷속 대륙의 가장자리',560,66,'#dfe8f2',30);var p1=at(pr,'sam',-55,-20),p2=at(pr,'afr',20,-12);CR8.name(c,'남아메리카',p1[0]-60,p1[1],30);CR8.name(c,'아프리카',p2[0]+60,p2[1],30)}
  }else{
    pr=CR8.gview(360,540,392);CR8.graticule(c,pr);gond(c,pr,ALL);
    var keys=s===4?['sam','afr']:ALL;
    keys.forEach(function(k){CR8.fossils(c,k,CR8.fitQ(k),pr,{mes:s===4,leaf:s>=5,size:s===4?48:38})});
    names(c,pr,ALL,{sam:-78,afr:-20,ant:14,ind:40,aus:34});
    if(s===4){var m1=at(pr,'sam',-52,-29),m2=at(pr,'afr',19,-29);spot(c,t,(m1[0]+m2[0])/2,(m1[1]+m2[1])/2,Math.hypot(m2[0]-m1[0],m2[1]-m1[1])/2+52)}
    CR8.pill(c,s===4?'파충류 화석이 나오는 곳이 이어져요':'식물 화석이 나오는 곳이 이어져요',560,728,'#fff',30);
  }
});

/* ---------- 개념 · 모아 보면 보이는 것 (빙하 흔적·산맥) ---------- */
function iceSheet(c,pr,a){var q=CR8.CICE,p=pr.p(q),r=pr.s*.52;var g=c.createRadialGradient(p[0],p[1],10,p[0],p[1],r);g.addColorStop(0,'rgba(240,252,255,'+(.85*a)+')');g.addColorStop(.6,'rgba(200,235,255,'+(.55*a)+')');g.addColorStop(1,'rgba(200,235,255,0)');c.fillStyle=g;c.beginPath();c.arc(p[0],p[1],r,0,TAU);c.fill()}
concept8('sc-more','#mrCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st),pr;
  if(s===1){
    c.fillStyle='#0a1422';c.fillRect(0,0,W,H);var m=LM||(LM=CR8.moll(194,560,372));CR8.world(c,m,1);
    var I=CR8.I;ALL.forEach(function(k){CR8.iceMarks(c,k,I,{p:m.p},20)});
    var q=m.ll(79,20);CR8.pill(c,'더운 인도',q[0]+86,q[1]-30,'#ffb36b',28);var a=m.ll(22,-8);CR8.pill(c,'아프리카',a[0]-90,a[1],'#fff',28);
    CR8.pill(c,'흰 화살표 = 얼음이 긁고 간 방향',560,70,'#c9f1ff',28);
  }else if(s===2){
    CR8.sea(c,W,H);pr=CR8.gview(360,540,392);CR8.graticule(c,pr);gond(c,pr,ALL);iceSheet(c,pr,Math.min(1,t/1.2));
    ALL.forEach(function(k){CR8.iceMarks(c,k,CR8.fitQ(k),pr,26)});names(c,pr,ALL);
    var z=pr.p(CR8.CICE);spot(c,t,z[0],z[1],46);CR8.pill(c,'남극 가까운 추운 곳에서 사방으로',560,728,'#c9f1ff',30);
  }else if(s===3){
    CR8.sea(c,W,H);pr=CR8.laea(-18,26,420,560,380);CR8.graticule(c,pr);gond(c,pr,['eur','nam','afr','sam'],{dim:['afr','sam']});
    ['nam','eur'].forEach(function(k){CR8.mountains(c,k,CR8.fitQ(k),pr,22)});
    var a1=at(pr,'nam',-79,39),a2=at(pr,'eur',9,62);CR8.name(c,'북아메리카',a1[0]-200,a1[1]-20,32);CR8.name(c,'유럽',a2[0]+100,a2[1]+20,32);
    CR8.pill(c,'애팔래치아산맥',a1[0]-170,a1[1]+80,'#ffd60a',27);CR8.pill(c,'칼레도니아산맥',a2[0]-20,a2[1]-60,'#ffd60a',27);
    CR8.pill(c,'한 줄로 이어지는 산맥',560,728,'#fff',30);
  }else{
    CR8.sea(c,W,H);pr=CR8.laea(8,-8,292,540,385);CR8.graticule(c,pr);var K=['eur','nam','afr','sam','ant','ind','aus'];gond(c,pr,K);
    ['nam','eur'].forEach(function(k){CR8.mountains(c,k,CR8.fitQ(k),pr,13)});
    ALL.forEach(function(k){CR8.fossils(c,k,CR8.fitQ(k),pr,{size:24});CR8.iceMarks(c,k,CR8.fitQ(k),pr,13)});
    coastSeg(c,'sam',pr,-58,-34.5,-35,1,'#ffd60a',4);coastSeg(c,'afr',pr,-2,20,-35,6,'#ffd60a',4);
    c.fillStyle='rgba(8,14,24,.9)';rr(c,14,560,286,186,16);c.fill();
    c.strokeStyle='#ffd60a';c.lineWidth=6;c.beginPath();c.moveTo(34,590);c.lineTo(66,590);c.stroke();label(c,'해안선 모양',82,599,'#fff',25,'left',800);
    CR8.leaf(c,36,632,20);CR8.mes(c,64,632,18);label(c,'생물 화석',96,641,'#fff',25,'left',800);
    CR8.mountains(c,'nam',CR8.I,{p:function(v){var lo=Math.atan2(v[1],v[0])*180/Math.PI;return [34+(lo+87)*1,676]}},13);label(c,'산맥',82,683,'#fff',25,'left',800);
    CR8.scratch(c,34,718,66,718,17);label(c,'빙하 흔적',82,727,'#fff',25,'left',800);
    CR8.pill(c,'모두 한 가지 모습을 가리켜요',640,728,'#ffd60a',30);
  }
});

/* ---------- 개념 · 베게너의 생각 ---------- */
function tile(c,x,y,w,h,title,draw){c.save();rr(c,x,y,w,h,18);c.fillStyle='#16304d';c.fill();c.strokeStyle='#4f7aa8';c.lineWidth=2;c.stroke();c.clip();draw(x,y,w,h);label(c,title,x+w/2,y+h-22,'#fff',30,'center',900);c.restore()}
function evidTiles(c,t){
  var W=540,H=360,P=[[10,10],[570,10],[10,390],[570,390]],n=Math.min(4,1+Math.floor(t/.5));
  [function(x,y){var pr=CR8.laea(2,-17,300,x+270,y+160);gond(c,pr,['afr','sam']);coastSeg(c,'sam',pr,-58,-34.5,-35,1,'#ffd60a',5);coastSeg(c,'afr',pr,-2,20,-35,6,'#ffd60a',5)},
   function(x,y){CR8.mes(c,x+170,y+160,130);CR8.leaf(c,x+390,y+160,120)},
   function(x,y){var pr=CR8.laea(-22,40,500,x+270,y+165);gond(c,pr,['eur','nam']);CR8.mountains(c,'nam',CR8.fitQ('nam'),pr,18);CR8.mountains(c,'eur',CR8.fitQ('eur'),pr,18)},
   function(x,y){for(var i=0;i<6;i++){var a=i*1.047+.3;CR8.scratch(c,x+270+Math.cos(a)*62,y+160+Math.sin(a)*52,x+270+Math.cos(a)*128,y+160+Math.sin(a)*106,30)}c.fillStyle='rgba(225,245,255,.85)';c.beginPath();c.ellipse(x+270,y+160,48,40,0,0,TAU);c.fill()}
  ].forEach(function(f,i){if(i>=n)return;tile(c,P[i][0],P[i][1],W,H,['해안선 모양','생물 화석','산맥','빙하 흔적'][i],f)});
}
var TM=null;
concept8('sc-theory','#thCv',function(c,W,H,st,t,ok){
  var s=Math.max(1,st);c.fillStyle='#0a1422';c.fillRect(0,0,W,H);
  if(s===1){evidTiles(c,t);CR8.pill(c,'베게너가 모은 증거',560,388,'#ffd60a',34);return}
  var m=TM||(TM=CR8.moll(194,560,380));
  if(s===2){CR8.world(c,m,0);CR8.pill(c,'약 2억 7천만 년 전',170,50,'#fff',28);CR8.pill(c,ok(3)?'판게아':'?',560,724,'#ffd60a',44)}
  else{var u=(t%8)/8,T=s===3?Math.max(0,Math.min(1,(u-.12)/.7)):1;CR8.world(c,m,T);
    CR8.pill(c,T<.03?'약 2억 7천만 년 전':T>.97?'지금':'… 갈라지고 이동 …',170,50,'#fff',28);
    if(s===3){CR8.pill(c,ok(4)?'대륙 이동설':'?',560,724,'#ffd60a',44)}
    else{CR8.pill(c,'무엇이 이 큰 대륙들을 움직였을까?',560,100,'#ffd60a',34);var a=m.ll(-30,0);spot(c,t,a[0],a[1],78);label(c,'?',a[0],a[1]+26,'#ffd60a',84,'center',900);CR8.pill(c,'베게너는 이 힘을 설명하지 못했어요',560,724,'#fff',30)}}
});

/* ---------- 표지 ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#030814');g.addColorStop(1,'#0b1c34');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<150;i++){var x=(Math.sin(i*12.9898)*43758.5453)%1,y=(Math.sin(i*78.233)*24634.6345)%1;x=(x+1)%1;y=(y+1)%1;c.globalAlpha=.25+.5*Math.abs(Math.sin(t*.8+i));dot(c,x*W,y*H,1+1.6*((i*7)%3)/2,'#dfeaff')}c.globalAlpha=1;
  CRA.globe(c,1450,420,318,{lon:-18,lat:-10,atm:.08});
  function slab(x,y,r,rot,fn){var b=Math.sin(t*.7+x)*6;c.save();c.translate(x,y+b);c.rotate(rot);
    var sg=c.createLinearGradient(-r,-r,r,r);sg.addColorStop(0,'#c2ab8a');sg.addColorStop(1,'#6f5d47');c.fillStyle=sg;c.beginPath();
    for(var j=0;j<11;j++){var a=j/11*TAU,rr2=r*(.86+.18*Math.abs(Math.sin(j*5.3+x)));if(j)c.lineTo(Math.cos(a)*rr2*1.25,Math.sin(a)*rr2*.82);else c.moveTo(Math.cos(a)*rr2*1.25,Math.sin(a)*rr2*.82)}c.closePath();c.fill();c.strokeStyle='rgba(40,28,16,.8)';c.lineWidth=3;c.stroke();fn(r);c.restore()}
  slab(1040,640,92,-.12,function(r){CR8.mes(c,-2,0,r*.95)});
  slab(1795,660,72,.18,function(r){CR8.leaf(c,0,0,r)});
};

/* ---------- 정리 카드 ---------- */
function endBg(c,w,h){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#223349');g.addColorStop(1,'#0b121c');c.fillStyle=g;c.fillRect(0,0,w,h)}
var EM=null;
END=[
 function(c,w,h,t){endBg(c,w,h);var pr=CR8.laea(2,-17,170,128,112);gond(c,pr,['afr','sam']);coastSeg(c,'sam',pr,-58,-34.5,-35,1,'#ffd60a',4);coastSeg(c,'afr',pr,-2,20,-35,6,'#ffd60a',4);
   CR8.mes(c,300,70,50);CR8.leaf(c,420,70,46);CR8.scratch(c,276,165,330,150,24);
   CR8.mountains(c,'nam',CR8.I,{p:function(v){var lo=Math.atan2(v[1],v[0])*180/Math.PI,la=Math.asin(v[2])*180/Math.PI;return [390+(lo+87)*2.7,196-(la-34)*3.4]}},17);
   label(c,'모양·화석·산맥·빙하',w/2,h-18,'#ffd60a',29,'center',900)},
 function(c,w,h,t){endBg(c,w,h);var m=EM||(EM=CR8.moll(84,248,128));CR8.world(c,m,0);label(c,'하나의 큰 대륙',w/2,h-16,'#ffd60a',29,'center',900)},
 function(c,w,h,t){endBg(c,w,h);var m=EM||(EM=CR8.moll(84,248,128)),u=(t%7)/7;CR8.world(c,m,Math.max(0,Math.min(1,(u-.12)/.68)));label(c,'갈라지고 이동했어요',w/2,h-16,'#ffd60a',29,'center',900)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(0,function(c,w,h,t){var k=EndFx.k(t,4,1.3);if(k===0){EndFx.ring(c,0.278*w,0.321*h,0.148*w,t)}if(k===1){EndFx.ring(c,0.622*w,0.230*h,0.122*w,t)}if(k===2){EndFx.ring(c,0.838*w,0.223*h,0.101*w,t)}if(k===3){EndFx.ring(c,0.873*w,0.557*h,0.110*w,t)}});
EndFx.add(1,function(c,w,h,t){c.strokeStyle="#ffd60a";c.lineWidth=4;c.globalAlpha=.45+.45*Math.sin(t*3);c.beginPath();c.ellipse(0.481*w,0.481*h,0.177*w,0.321*h,-.3,0,6.2832);c.stroke();c.globalAlpha=1});
