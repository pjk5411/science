/* 자극과 반응 6차시 「자극을 전달하는 신경계 (1)」 · 장면 그림과 실험 연결
   실험: se6-core.js 의 SE6.createCell · createChain · createDomino (글씨·뇌는 SE1, 손은 SE5)
   과학 약속: 빈칸 정답은 열리기 전에 개념 그림에 쓰지 않는다. 뇌와 근육으로 가는 것은 신경의 신호(노란 네모)다.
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
bindLab('sc-cell','#ceCv','#ceLog','#ceRe',function(){return SE6.createCell()});
bindLab('sc-chain','#chCv','#chLog','#chRe',function(){return SE6.createChain()});
bindLab('sc-domino','#doCv','#doLog','#doRe',function(){return SE6.createDomino()});
}catch(e){console.error(e)}

try{

var TAU=6.28318,E=SE1,NR=SE6,T=E.T,bx=E.box,lg=E.lg,rg=E.rg;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,tt=0,st=0,ss=0,ok=function(){return false};
  var d=rxD(cv);c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);
  var m={};
  function frame(t,dt){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok,function(k,v){if(m[k]==null)m[k]=v;m[k]+=(v-m[k])*Math.min(1,dt*3);return m[k]});c.restore()}
  var last=0;
  function lp(ts){if(!t0)t0=ts;var t=(ts-t0)/1000,dt=Math.min(.1,t-last);last=t;tt=t;frame(t,dt);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;last=0;m={};cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}};st=b.st;ok=b.ok;frame(tt,0)}});
}

function ring(c,x,y,rx,ry,t,col){c.save();c.strokeStyle=col||'#ffd60a';c.lineWidth=6+2*Math.sin(t*4);c.setLineDash([16,11]);c.lineDashOffset=-t*20;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.stroke();c.restore()}
function speaker(c,x,y,t){c.save();c.translate(x,y);bx(c,-90,-40,50,80,8,'#c9d2de');c.fillStyle='#e8eef7';c.beginPath();c.moveTo(-45,-38);c.lineTo(30,-95);c.lineTo(30,95);c.lineTo(-45,38);c.closePath();c.fill();
  for(var i=0;i<3;i++){var p=(t*1.2+i/3)%1;c.strokeStyle='rgba(159,211,255,'+(1-p)+')';c.lineWidth=9;c.beginPath();c.arc(20,0,50+p*170,-.75,.75);c.stroke()}c.restore()}
function phone(c,x,y,t){c.save();c.translate(x+Math.sin(t*38)*4*(Math.sin(t*3)>0?1:0),y);bx(c,-85,-150,170,300,28,'#222a36','#c9d2de',5);bx(c,-70,-125,140,240,8,lg(c,0,-125,0,115,[[0,'#2f6bb0'],[1,'#1a3c66']]));T(c,'♪',0,20,'#fff',90);E.dot(c,0,133,9,'#c9d2de');c.restore()}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  if(s<=1){var p=(t*.45)%1,u=Math.min(1,p*1.35);NR.ball(c,150+u*560,190+u*u*190,52,t*5);SE5.hand(c,830,500-Math.min(1,p*2)*60,1,-.5,{arm:420});E.pill(c,'공',330,620,'#ffd60a',48)}
  else if(s===2){speaker(c,360,380,t);var j=(Math.sin(t*2.4)>.85)?Math.sin(t*50)*10:0;T(c,'움찔!',800+j,400,'#ffd60a',110);E.pill(c,'큰 소리',400,620,'#9fd3ff',48)}
  else if(s===3){phone(c,420,350,t);SE5.hand(c,780+Math.sin(t*1.6)*40,470,1,-1.0,{arm:420});E.pill(c,'전화벨',420,620,'#7cf29a',48)}
  else{NR.eye(c,200,360,1.7);NR.muscle(c,920,370,1.5,(Math.sin(t*2)+1)/2);for(var i=0;i<7;i++)T(c,'?',350+i*68,385+Math.sin(t*3+i)*26,'#ffd60a',64);T(c,'그 사이에는 무엇이 있을까?',560,650,'#fff',52,'center',900,900)}
});
/* 개념: 신경계와 뉴런 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  if(s<=1){
    NR.eye(c,150,380,1.4);E.brain(c,560,340,1.6,true);NR.muscle(c,970,380,1.5,(Math.sin(t*2)+1)/2);
    [[[260,380],[380,370]],[[740,370],[885,380]]].forEach(function(P,i){NR.line(c,P,22,'#7a5a00');NR.line(c,P,13,'#ffd95a');NR.sig(c,NR.at(P,(t*.6+i*.5)%1),13)});
    E.pill(c,'자극',150,590,'#9fd3ff',44);E.pill(c,'전달하고 판단',560,590,'#ffd60a',44);E.pill(c,'반응',970,590,'#7cf29a',44);return}
  if(s===2){
    [['g',90,190,560,.95],['g',420,390,600,1],['g',80,590,520,.9]].forEach(function(q,i){var G=NR.neuron(c,q[0],q[1],q[2],q[3],q[4],{});NR.sig(c,NR.at(G.path,(t*.35+i*.33)%1),11)});
    E.pill(c,ok(1)?'뉴런':'?',880,170,'#ffd60a',64);E.pill(c,'신경계를 이루는 신경세포',800,690,'#fff',36);return}
  var G=NR.neuron(c,'g',110,380,900,1.75,{}),sx=G.soma[0];
  if(s===3){ring(c,sx,380,120,112,t);E.pill(c,'신경세포체',sx,610,'#ffd60a',46);E.pill(c,'핵',sx+170,190,'#e0c8ff',40);NR.line(c,[[sx+150,215],[sx+18,378]],4,'#e0c8ff')}
  if(s===4){ring(c,sx-20,380,215,215,t);E.pill(c,ok(2)?'가지돌기':'?',sx+110,672,'#ffd60a',50);var f=(t*.5)%1;NR.sig(c,[30+f*150,380],13);E.pill(c,'신호를 받아들임',640,190,'#fff',38)}
  if(s>=5){ring(c,690,388,340,92,t);E.pill(c,ok(3)?'축삭돌기':'?',690,560,'#ffd60a',50);NR.sig(c,NR.at(G.path,(t*.3)%1),14);E.pill(c,'신호를 보냄',800,220,'#fff',38)}
});
/* 개념: 뉴런의 종류 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  var R=[{k:'s',y:178,name:'감각뉴런',show:s>=2},{k:'i',y:400,name:'연합뉴런',show:ok(4)},{k:'m',y:612,name:'운동뉴런',show:ok(5)}];
  R.forEach(function(r,i){
    var on=s<=1||s>=5||s===i+2;c.save();c.globalAlpha=on?1:.22;
    var G=NR.neuron(c,r.k,70,r.y,620,1.02,{});if(on&&s>1&&s<5)NR.sig(c,NR.at(G.path,(t*.4)%1),12);
    E.pill(c,r.show?r.name:'?',900,r.y-16,NR.COL[r.k][0],46);
    if(s>=5)T(c,['신경세포체가 옆에','가지돌기가 발달','축삭돌기가 길다'][i],900,r.y+54,'#fff',32,'center',800,360);
    c.restore();
  });
  if(s>=5){ring(c,380,104,70,56,t);ring(c,281,400,130,105,t);ring(c,430,612,230,44,t)}
});
/* 개념: 자극에서 반응까지 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  var hit=s>=5,p=(t*.5)%1;
  NR.ball(c,hit?130+p*230:70+p*60,hit?170-p*100:130+p*40,44,t*5);
  NR.eye(c,110,360,1.15);E.brain(c,560,200,1.15,s===3);NR.muscle(c,1020,400,1.3,hit?Math.min(1,p*3):0);
  var a=NR.neuron(c,'s',185,430,250,.8,{}),b=NR.neuron(c,'i',440,430,240,.8,{}),m=NR.neuron(c,'m',690,430,270,.8,{});
  NR.line(c,[[b.soma[0],385],[540,285]],3,'rgba(255,255,255,.45)');
  if(s===1)ring(c,110,360,100,72,t);
  if(s===2){ring(c,310,400,138,100,t);NR.sig(c,NR.at(a.path,p),12)}
  if(s===3){ring(c,560,430,130,90,t);NR.sig(c,NR.at(b.path,p),12)}
  if(s===4){ring(c,825,430,145,92,t);NR.sig(c,NR.at(m.path,p),12)}
  if(s>=5){NR.sig(c,NR.at(a.path.concat(b.path,m.path),p),12);ring(c,1020,400,72,165,t,'#7cf29a')}
  E.pill(c,'눈',110,480,'#fff',34);E.pill(c,'뇌',710,190,'#fff',38);E.pill(c,'팔 근육',1010,620,'#fff',34);
  if(s>=2)E.pill(c,'감각뉴런',310,590,NR.COL.s[0],34);
  if(s>=3)E.pill(c,'연합뉴런',560,590,NR.COL.i[0],34);
  if(s>=4)E.pill(c,'운동뉴런',825,590,NR.COL.m[0],34);
  if(s>=5)E.pill(c,'자극 → 반응',560,710,'#ffd60a',42);
});
/* 개념: 도미노 모형과 뉴런 */
function dom(c,x,y,ang,col){c.save();c.translate(x+9,y);c.rotate(ang);bx(c,-18,-96,18,96,3,col[0],col[1],2);c.restore()}
concept('sc-c4','#c4Cv',function(c,W,H,s,t,ok){
  var cyc=s===4?t%3.2:t%4,i,back=s===4;
  bx(c,30,250,1060,26,8,'#6a4c30');
  for(i=0;i<15;i++){var x=100+i*62,order=back?14-i:i,a=Math.max(0,Math.min(1.1,(cyc-.5-order*.13)*5));if(s===3&&cyc>3.1)a=0;dom(c,x,250,(back?-1:1)*a,NR.COL[['s','i','m'][Math.floor(i/5)]])}
  [['s',60,0],['i',405,1],['m',720,2]].forEach(function(q){var G=NR.neuron(c,q[0],q[1],520,310,.92,{}),k=q[0];
    if(s===1){}
    E.pill(c,['감각뉴런','연합뉴런','운동뉴런'][q[2]],q[1]+150,660,NR.COL[k][0],34);
    NR.line(c,[[q[1]+150,292],[q[1]+150,388]],4,'rgba(255,255,255,.4)');});
  var P=[[60,520],[370,520],[405,520],[715,520],[720,520],[1030,520]];
  if(s<=1){[0,1,2].forEach(function(j){var xx=[60,405,720][j];NR.sig(c,NR.at([[xx,520],[xx+310,520]],(t*.45+j*.33)%1),12)})}
  else if(s===2){NR.sig(c,NR.at(P,Math.max(0,Math.min(1,(cyc-.5)/2.1))),13);ring(c,108,200,56,86,t);ring(c,968,200,56,86,t,'#7cf29a');E.pill(c,'자극',130,80,'#ffd60a',44);E.pill(c,'반응(종소리)',900,80,'#7cf29a',44)}
  else if(s===3){for(i=0;i<3;i++)NR.sig(c,NR.at(P,(t*.5+i/3)%1),13);E.pill(c,'뉴런: 반복해서 전달',560,730,'#ffd60a',40);E.pill(c,'도미노: 다시 세워야 해요',560,80,'#fff',40)}
  else{for(i=0;i<2;i++)NR.sig(c,NR.at(P,(t*.45+i*.5)%1),13);E.pill(c,'몸: 정해진 방향 ▶',560,730,'#ffd60a',40);E.pill(c,'◀ 도미노: 거꾸로도 넘어가요',560,80,'#fff',40)}
});
/* 표지: 날아오는 공과 손 (답·단서 없음) */
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,W,H,[[0,'#0a1020'],[1,'#17283a']]);c.fillRect(0,0,W,H);
  c.fillStyle=rg(c,1560,420,40,520,[[0,'rgba(255,214,10,.2)'],[1,'rgba(255,214,10,0)']]);c.fillRect(0,0,W,H);
  for(var i=0;i<40;i++){c.globalAlpha=.15+.2*Math.sin(t*1.3+i);E.dot(c,(i*211+t*8)%1920,70+(i*97)%620,3,'#cfe0ff')}c.globalAlpha=1;
  var p=(t*.36)%1,u=Math.min(1,p*1.25),x=1010+u*450,y=150+u*u*290;
  for(i=1;i<=8;i++){var v=Math.max(0,u-i*.035);c.globalAlpha=.25*(1-i/9);E.dot(c,1010+v*450,150+v*v*290,62-i*4,'#dfe8ff')}c.globalAlpha=1;
  NR.ball(c,x,y,66,t*6);
  SE5.hand(c,1600,560-Math.min(1,p*1.6)*40,1.15,-.55,{arm:620});
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#1d2f45'],[1,'#0b121c']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var G=NR.neuron(c,'g',20,150,456,.9,{});NR.sig(c,NR.at(G.path,(t*.4)%1),9)},
  function(c,w,h,t){endBg(c,w,h);[['s',78],['i',168],['m',252]].forEach(function(q,i){var G=NR.neuron(c,q[0],60,q[1],380,.58,{});NR.sig(c,NR.at(G.path,(t*.4+i*.3)%1),7)})},
  function(c,w,h,t){endBg(c,w,h);var a=NR.neuron(c,'s',60,150,120,.42,{}),b=NR.neuron(c,'i',186,150,120,.42,{}),m=NR.neuron(c,'m',312,150,130,.42,{}),p=(t*.3)%1;NR.eye(c,30,150,.42);NR.muscle(c,468,150,.7,p>.85?1:0);NR.sig(c,NR.at(a.path.concat(b.path,m.path),p),8);T(c,'자극',40,262,'#fff',30);T(c,'반응',448,262,'#fff',30)}
];
}catch(e){console.error(e)}
runScenes();
