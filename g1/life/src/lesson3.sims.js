/* 생물의 구성과 다양성 3차시 「생물의 구성 단계」 · 장면 그림과 실험 연결
   실험: lf3-core.js 의 LF3.createZoom · LF3.createBuild · LF3.createStem / 세포 그림은 lf2-core.js 의 LF2
   과학 약속: 동물 = 세포→조직→기관→기관계→개체, 식물 = 세포→조직→조직계→기관→개체. 기관은 여러 조직이 모인 것.
   표지·도입에는 단계 이름과 순서를 쓰지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make,onStep){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 줄인 만큼 그림 속 글자(30px 이하)는 ×1.28 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.28):n)+'px'}))}});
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
  core.draw(c);
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s,instant){if(onStep)onStep(core,s,instant);core.draw(c)}});
  return core;
}
bindLab('sc-zoom','#zoomCv','#zoomLog','#zoomRe',function(){return LF3.createZoom()});
bindLab('sc-build','#buildCv','#buildLog','#buildRe',function(){return LF3.createBuild()});
bindLab('sc-stem','#stemCv','#stemLog','#stemRe',function(){return LF3.createStem()});
}catch(e){console.error(e)}

try{
var TAU=6.28318;
function cl1(v,a,b){return Math.max(a,Math.min(b,v))}
function concept1(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return true};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  frame(0);reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=BK(scId,s),same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
/* 움직이지 않는 세포 그림은 한 번만 그려 두고 다시 씀 */
var CA1={};
function pic(key,w,h,fn){if(!CA1[key]){var e=document.createElement('canvas');e.width=w*1.6;e.height=h*1.6;var q=e.getContext('2d');q.scale(1.6,1.6);fn(q);CA1[key]=e}return CA1[key]}
function put(c,key,x,y,w,h,fn){c.drawImage(pic(key,w,h,fn),x,y,w,h)}
function ring(c,x,y,r,col){c.strokeStyle=col||'#3c4655';c.lineWidth=8;c.beginPath();c.arc(x,y,r+3,0,TAU);c.stroke()}
/* 이름표: 점에서 글자까지 선 */
function lead(c,x,y,tx,ty,s,col,lc){c.strokeStyle=lc||col;c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(tx,ty);c.stroke();dot(c,x,y,lc?8:6,lc||col);tag(c,s,tx,ty+8,col,26,'rgba(8,12,18,.95)')}

function hs3(i){var s=Math.sin(i*12.9898+4.1414)*43758.5453;return s-Math.floor(s)}
/* 여러 가지 세포 하나 (모양이 제각각) */
function cellOf(c,k,x,y,r,a){c.save();c.translate(x,y);c.rotate(a);if(k===0)LF2.animal(c,0,0,r,{});else if(k===1)LF2.epi(c,-r*.8,-r*.8,r*1.6,r*1.6);else if(k===2)LF2.rbc(c,0,0,r*.85);else LF3.colCell(c,-r*.45,-r,r*.9,r*2);c.restore()}
/* 몸 윤곽 안의 기관계 */
function body3(c,x,y,k,sys){c.save();c.translate(x,y);c.scale(k,k);c.beginPath();c.rect(-13.5,14.4,27,38);c.clip();c.translate(0,0);LF3.person(c,true);sys.forEach(function(s){LF3.SYS[s](c)});c.restore()}
function ar(c,x1,y1,x2,y2,col){arrow(c,x1,y1,x2,y2,col||'#ffd60a',6)}

/* ---------- 도입: 세포를 마구 쌓기 ---------- */
var HEAP=[];(function(){for(var i=0;i<46;i++){var row=0,left=i,n=11;while(left>=n){left-=n;row++;n--}HEAP.push({k:i%4,x:300+(left-(n-1)/2)*47+(hs3(i)-.5)*12,y:690-row*42,r:24+4*hs3(i+5),a:(hs3(i+9)-.5)*2.4})}})();
concept1('sc-intro','#introCv',function(c,W,H,st,t){
  var s=Math.max(1,st),i;c.fillStyle='#1a2636';c.fillRect(0,716,W,44);
  if(s===1){for(i=0;i<34;i++){var row=0,l=i,n=9;while(l>=n){l-=n;row++;n--}var x=300+(l-(n-1)/2)*60+(hs3(i)-.5)*16,y=694-row*34;c.save();c.translate(x,y);c.rotate((hs3(i+3)-.5)*.9);rr(c,-31,-15,62,30,4,i%3?'#c0604a':'#a94f3e');c.strokeStyle='#6d2c20';c.lineWidth=2.5;c.stroke();c.restore()}
    var hx=690,hy=400;c.fillStyle='#c0604a';c.fillRect(hx,hy,330,316);c.strokeStyle='#7d3628';c.lineWidth=2;for(i=0;i<12;i++){c.beginPath();c.moveTo(hx,hy+i*26.3);c.lineTo(hx+330,hy+i*26.3);c.stroke();for(var j=0;j<6;j++){var bx=hx+j*60+(i%2?30:0);if(bx>hx&&bx<hx+330){c.beginPath();c.moveTo(bx,hy+i*26.3);c.lineTo(bx,hy+(i+1)*26.3);c.stroke()}}}
    c.beginPath();c.moveTo(hx-36,hy+4);c.lineTo(hx+165,hy-150);c.lineTo(hx+366,hy+4);c.closePath();c.fillStyle='#46566c';c.fill();c.strokeStyle='#28344a';c.lineWidth=5;c.stroke();rr(c,hx+128,hy+168,76,148,6,'#6b4a2c');dot(c,hx+190,hy+246,5,'#ffd97a');[[36,60],[222,60]].forEach(function(q){rr(c,hx+q[0],hy+q[1],74,74,6,'#ffe9a8');c.strokeStyle='#5b3527';c.lineWidth=6;c.stroke();c.beginPath();c.moveTo(hx+q[0]+37,hy+q[1]);c.lineTo(hx+q[0]+37,hy+q[1]+74);c.stroke()});
    label(c,'마구 쌓은 벽돌',300,320,'#ffb4a8',32,'center',900);label(c,'집',855,200,'#9fd3ff',34,'center',900);return}
  var tt=s>=3?t+9:t;HEAP.forEach(function(p,i){var u=Math.min(1,Math.max(0,(tt-i*.05)*1.6)),y=p.y-(1-u*u)*620;cellOf(c,p.k,p.x,y,p.r,p.a)});if(tt>3.2)label(c,'마구 쌓은 세포',300,400,'#ffb4a8',32,'center',900);
  c.save();c.translate(840,96);c.scale(6.1,6.1);LF3.person(c,false);c.restore();label(c,'사람',840,66,'#9fd3ff',34,'center',900);
  if(s>=3)label(c,'?',590,440+6*Math.sin(t*2),'#ffd60a',110,'center',900)});

/* ---------- 개념: 단계 그림 (한 단계씩 이어짐) ---------- */
function ladder(c,K,upto,t,H,nm){var X=[118,340,562,784,1002],i;for(i=0;i<5;i++){if(i>upto)break;var on=i===upto,x=X[i];rr(c,x-104,150,208,430,16,on?'rgba(255,214,10,.13)':'rgba(255,255,255,.05)');if(on){c.strokeStyle='#ffd60a';c.lineWidth=4;c.stroke()}
    c.save();rr(c,x-104,150,208,330,16);c.clip();var w=[.5,.44,K==='A'?.42:.44,K==='A'?.4:.24,.56][i];LF3.lv(c,K,i,x,316,w);c.restore();
    label(c,nm&&nm[i]||LF3.NM[K][i],x,516,on?'#ffd60a':'#fff',30,'center',900);label(c,nm&&nm[i]?'':LF3.EX[K][i],x,556,'#b9c6d8',18,'center',700);if(i<upto)ar(c,x+94,606,x+128,606)}}
concept1('sc-animal','#animalCv',function(c,W,H,st,t,ok){var s=Math.max(1,st);label(c,'동물의 구성 단계',W/2,92,'#ffd0c8',36,'center',900);ladder(c,'A',s,t,H,{2:ok(1)?'':'①',3:ok(2)?'':'②'});
  tag(c,['','비슷한 세포끼리','여러 가지 조직이 함께','관련된 기관끼리','하나의 생물'][s],W/2,690,'#ffe27a',30)});

/* ---------- 개념: 위벽의 네 조직 ---------- */
concept1('sc-organ','#organCv',function(c,W,H,st,t,ok){var s=Math.max(1,st);
  c.save();c.translate(30,170);c.scale(.98,.98);LF3.stomach(c,true);c.restore();label(c,'위 (기관)',262,96,'#ffd0c8',36,'center',900);
  c.strokeStyle='rgba(255,214,10,.7)';c.lineWidth=3;c.setLineDash([10,8]);c.beginPath();c.moveTo(372,300);c.lineTo(520,130);c.moveTo(372,430);c.lineTo(520,700);c.stroke();c.setLineDash([]);
  var B=[[0,130,150,'상피조직','#ffb4a8'],[3,292,90,'결합조직','#f3dca6'],[1,394,130,'근육조직','#ff8f8a'],[2,536,60,'신경조직','#ffd97a'],[1,608,92,'','#ff8f8a']],on=[0,1,2,3][s-1];
  c.save();rr(c,520,130,560,570,18);c.clip();c.fillStyle='#1a2431';c.fillRect(520,130,560,570);
  var wv=(s===2?6:0)*Math.sin(t*2);B.forEach(function(b){var hot=b[0]===on,done=[0,1,2,3].indexOf(b[0])<=s-1;c.save();c.globalAlpha=done?1:.22;if(b[0]===2){c.fillStyle='#8c303a';c.fillRect(520,b[1],560,b[2]);LF2.neuron(c,600,b[1]+30,17,190);LF2.neuron(c,860,b[1]+30,17,170);if(s===3){var u=(t%1.8)/1.8;dot(c,600+190*u,b[1]+30,7,'#fffbe0');dot(c,860+170*u,b[1]+30,7,'#fffbe0')}}else{var y=b[1]+(b[0]===1?wv:0);[0,1,2].forEach(function(j){LF3.TS[b[0]][1](c,520+j*187,y,186,b[2])})}c.restore();
    if(hot){c.strokeStyle='#ffd60a';c.lineWidth=5;rr(c,523,b[1]+2,554,b[2]-4,10);c.stroke()}});
  if(s===1)for(var i=0;i<12;i++){var p=(t*.35+hs3(i))%1;dot(c,545+i*45,150-0+(-p*0)+8-p*24+10,5,'rgba(205,240,140,'+(1-p)+')')}
  c.restore();c.strokeStyle='#5b6b80';c.lineWidth=3;rr(c,520,130,560,570,18);c.stroke();label(c,'위벽을 자른 모습 (위쪽이 안쪽)',800,100,'#c7d2e0',26,'center',800);
  B.forEach(function(b){if(b[3]&&[0,1,2,3].indexOf(b[0])<=s-1)tag(c,b[0]===1&&!ok(3)?'③':b[3],800,b[1]+b[2]/2+10,b[4],26,'rgba(8,12,18,.88)')});});

/* ---------- 개념: 사람의 기관계 ---------- */
concept1('sc-system','#systemCv',function(c,W,H,st,t,ok){var s=Math.max(1,st),Z=[['소화계',['digest'],'#f0b59a'],['순환계',['vessels'],'#ff8f8a'],['호흡계',['lungs'],'#ee9fa6'],['배설계',['kidneys'],'#e6c36e']],k=9.1;
  if(s===5){body3(c,470,-90,15.8,['vessels','kidneys','digest','lungs','heart']);label(c,'기관계는 서로 도우며 함께 일해요',W/2,68,'#9fd3ff',34,'center',900);
    c.strokeStyle='#ffd60a';c.lineWidth=4;c.beginPath();c.moveTo(560,330);c.lineTo(740,300);c.stroke();dot(c,560,330,8,'#ffd60a');label(c,'폐의 두 가지 일',900,262,'#ffd60a',30,'center',900);label(c,'산소를 받아들여요',900,312,'#fff',26,'center',800);label(c,'이산화 탄소를 내보내요',900,360,'#fff',26,'center',800);return}
  Z.forEach(function(z,i){var x=150+i*273,on=i<s;rr(c,x-128,120,256,520,18,i===s-1?'rgba(255,214,10,.12)':'rgba(255,255,255,.05)');if(i===s-1){c.strokeStyle='#ffd60a';c.lineWidth=4;c.stroke()}
    c.save();rr(c,x-128,120,256,520,18);c.clip();c.save();c.translate(x,72);c.scale(k,k);c.beginPath();c.rect(-14,14.4,28,38.2);c.clip();LF3.person(c,true);if(on)LF3.SYS[z[1][0]](c);c.restore();c.restore();
    label(c,!on?'?':i===1&&!ok(4)?'④':z[0],x,606,on?z[2]:'#6f7f95',34,'center',900)})});

/* ---------- 개념: 식물의 구성 단계와 비교 ---------- */
function rowT(c,K,y,cmp,same,t){label(c,K==='A'?'동물':'식물',62,y+126,K==='A'?'#ffd0c8':'#d5ecb0',32,'center',900);for(var i=0;i<5;i++){var x=212+i*202,sp=cmp&&i===(K==='A'?3:2),sm=same&&!(i===(K==='A'?3:2));rr(c,x-94,y,188,236,14,sp?'rgba(255,214,10,.22)':sm?'rgba(159,211,255,.16)':'rgba(255,255,255,.06)');if(sp||sm){c.strokeStyle=sp?'#ffd60a':'#9fd3ff';c.lineWidth=4;c.stroke()}
    c.save();rr(c,x-94,y,188,176,14);c.clip();LF3.lv(c,K,i,x,y+90,[.31,.3,K==='A'?.3:.32,K==='A'?.29:.2,.31][i]);c.restore();label(c,LF3.NM[K][i],x,y+216,sp?'#ffd60a':sm?'#9fd3ff':'#fff',28,'center',900);if(i<4)ar(c,x+90,y+110,x+113,y+110,'#c7d2e0')}}
concept1('sc-plant','#plantCv',function(c,W,H,st,t,ok){var s=Math.max(1,st);
  if(s<=2){label(c,'식물의 구성 단계',W/2,92,'#d5ecb0',36,'center',900);ladder(c,'P',s===1?2:4,t,H,{2:ok(5)?'':'⑤'});tag(c,s===1?'여러 조직이 모여 이어져 있어요':'조직계가 모여 기관, 기관이 모여 개체',W/2,690,'#ffe27a',30);return}
  rowT(c,'A',110,s===3,s===4,t);rowT(c,'P',410,s===3,s===4,t);tag(c,s===3?'이름과 자리가 달라요':'네 단계는 똑같이 있어요',W/2,716,s===3?'#ffd60a':'#9fd3ff',30)});

/* ---------- 표지: 떠다니는 세포들이 사람 윤곽 둘레로 (단계 이름·순서는 보이지 않음) ---------- */
COVER=function(c,W,H,t){var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0a0f1c');g.addColorStop(1,'#1b2440');c.fillStyle=g;c.fillRect(0,0,W,H);sparkles(c,W,H,t,50,'#ffd0c8',3);
  var q=c.createRadialGradient(1450,400,20,1450,400,520);q.addColorStop(0,'rgba(130,180,255,.3)');q.addColorStop(1,'rgba(130,180,255,0)');c.fillStyle=q;c.fillRect(900,0,1020,960);
  c.save();c.translate(1460,56);c.scale(6.7,6.7);c.globalAlpha=.9;LF3.person(c,true);c.restore();
  for(var i=0;i<26;i++){var a=i*2.4+t*.12*(i%2?1:-.8),R=150+(i%6)*52+14*Math.sin(t*.7+i),x=1460+Math.cos(a)*R*1.02,y=392+Math.sin(a)*R*.72;if(x<1060||y>706||y<40)continue;c.globalAlpha=.92;cellOf(c,i%4,x,y,22+(i%5)*4,a)}c.globalAlpha=1;
  label(c,'?',1460,470+6*Math.sin(t*1.5),'rgba(255,214,10,.95)',170,'center',900)};
/* ---------- 정리 카드 ---------- */
END=[
 function(c,w,h,t){var i,n=Math.min(4,Math.floor((t%6)/1.1));for(i=0;i<5;i++){var x=w*(.1+.2*i);c.globalAlpha=i<=n?1:.25;LF3.lv(c,'A',i,x,h*.44,[.22,.105,.21,.23,.36][i]*w/496);label(c,LF3.NM.A[i],x,h*.9,i===n?'#ffd60a':'#fff',22,'center',900);if(i<4)ar(c,x+w*.082,h*.72,x+w*.118,h*.72)}c.globalAlpha=1},
 function(c,w,h,t){c.save();c.translate(w*.5-118,h*.5-108);c.scale(.58,.58);LF3.stomach(c,true);c.restore();LF3.TS.forEach(function(z,i){var a=.5+.5*Math.sin(t*1.5-i*1.4),x=i%2?w-120:4,y=i<2?6:h-106;c.save();c.globalAlpha=.7+.3*a;z[1](c,x,y,116,64);c.restore();label(c,z[0],x+58,y+94,z[2],18,'center',800)})},
 function(c,w,h,t){c.save();c.translate(w*.26,h*.5);c.scale(h/560,h/560);LF3.flora(c);c.restore();var u=(t%4)/4;[['leafSec',.17],['stemSec',.5],['rootSec',.83]].forEach(function(z,i){c.save();c.translate(w*.72,h*z[1]);c.scale([.2,.19,.18][i]*h/300,[.2,.19,.18][i]*h/300);LF3[z[0]](c,{e:1,g:1,v:1});c.restore()});var y=h*(.42+.1*Math.sin(t*1.4));c.strokeStyle='#ffd60a';c.lineWidth=4;c.beginPath();c.ellipse(w*.26,y,20,5,0,0,TAU);c.stroke()}
];
}catch(e){console.error(e)}
runScenes();
