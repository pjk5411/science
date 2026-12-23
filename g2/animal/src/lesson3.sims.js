/* 동물과 에너지 3차시 「작게, 그리고 몸속으로」 · 장면 그림과 실험 연결
   실험: an3-core.js 의 AN3.createPath · createFold (그림 도구는 AN1, 몸 그림은 AN2.body).
   과학 약속: 표지·도입에는 분해 결과를 그리지 않는다. 정답 이름표는 번호 빈칸이 열린 뒤에 나온다.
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
bindLab('sc-path','#ptCv','#ptLog','#ptRe',function(){return AN3.createPath()});
bindLab('sc-fold','#fdCv','#fdLog','#fdRe',function(){return AN3.createFold()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,P=AN1,Q=AN2,M=AN3,T=P.T,bx=P.box,lg=P.lg,el=P.el;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function pill(c,s,x,y,col,px){c.font='800 '+px+'px Pretendard Variable, system-ui';var w=c.measureText(s).width+30,z=parseFloat((/([\d.]+)px/.exec(c.font)||[0,px])[1]);c.fillStyle='rgba(5,10,18,.92)';rr(c,x-w/2,y-z*1.05,w,z*1.5,12);c.fill();c.fillStyle=col;c.textAlign='center';c.fillText(s,x,y)}
/* 지금 설명하는 칸만 밝게 */
function panelBox(c,x,y,w,h,on,col,t){bx(c,x,y,w,h,22,on?'#1b2f47':'#121d2b',on?col:'rgba(255,255,255,.14)',on?5:2);if(on){c.save();c.globalAlpha=.3+.3*Math.sin(t*3);bx(c,x-6,y-6,w+12,h+12,26,null,col,4);c.restore()}}
function dim(c,x,y,w,h){bx(c,x,y,w,h,22,'rgba(8,13,22,.55)')}

/* 녹말 = 포도당이 길게 이어진 모형(육각형) */
function hexa(c,x,y,r,col){c.beginPath();for(var i=0;i<6;i++){var a=i*TAU/6;if(i)c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);else c.moveTo(x+r,y)}c.closePath();c.fillStyle=col||'#ffe9a8';c.fill();c.strokeStyle='#8a6a20';c.lineWidth=2.5;c.stroke()}
function chain(c,x,y,n,r,t,col){var pts=[],i;for(i=0;i<n;i++)pts.push([x+i*r*2.05,y+Math.sin(i*.8+(t||0))*r*.5]);c.strokeStyle='#8a6a20';c.lineWidth=5;c.beginPath();pts.forEach(function(p,i){if(i)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1])});c.stroke();pts.forEach(function(p){hexa(c,p[0],p[1],r,col)});return pts}


/* 그림 도구: 포도당 사탕 · 돋보기 */
function candy(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);el(c,0,4,110,16,0,'rgba(0,0,0,.35)');
  [[-52,-34,-.25],[34,-30,.18],[-6,-82,.05]].forEach(function(v){c.save();c.translate(v[0],v[1]);c.rotate(v[2]);bx(c,-40,-30,80,60,18,lg(c,-40,-30,40,30,[[0,'#ffffff'],[.55,'#eef4f8'],[1,'#b9cad6']]),'#8fa3b3',2);bx(c,-26,-20,40,14,7,'rgba(255,255,255,.9)');c.restore()});c.restore()}
function glass(c,x,y,r){c.strokeStyle='#6b4a2b';c.lineWidth=r*.22;c.lineCap='round';c.beginPath();c.moveTo(x+r*.72,y+r*.72);c.lineTo(x+r*1.6,y+r*1.6);c.stroke();el(c,x,y,r,r,0,null,'#dfe8f0',r*.12)}

concept('sc-look','#lkCv',function(c,W,H,s,t){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#2c2338'],[1,'#121a28']]);c.fillRect(0,0,W,H);
  c.fillStyle=lg(c,0,350,0,400,[[0,'#c99b6a'],[1,'#7a5433']]);c.fillRect(0,350,W,44);
  P.riceBall(c,300,352,1.5);candy(c,820,348,1.5);
  pill(c,'주먹밥',300,450,'#ffe9a8',38);pill(c,'포도당 사탕',820,450,'#fff',38);
  if(s>=1){pill(c,'녹말',300,520,'#ffd60a',36);pill(c,'포도당',820,520,'#ffd60a',36)}
  if(s>=2){bx(c,60,560,1000,170,24,'rgba(255,255,255,.06)','rgba(255,255,255,.22)',2);M.chain(c,'starch',330,628,.95,0,0,0,t);M.chain(c,'starch',810,622,.38,2,2,1,t);T(c,'녹말은 큰 물질',330,712,'#cfe0ff',28);T(c,'포도당은 작은 물질',810,712,'#cfe0ff',28)}
  if(s>=3){bx(c,0,0,W,H,0,'rgba(6,10,16,.94)');P.riceBall(c,330,420,1.5);candy(c,790,416,1.5);T(c,'몸속에 들어가기까지',560,560,'#fff',58,'center',900);T(c,'거치는 일이 같을까?',560,660,'#ffd60a',58,'center',900)}
});

/* 개념 0: 소화액이 나오는 곳 */
concept('sc-c0','#c0Cv',function(c,W,H,s,t){
  var K=.84,a=.7+.3*Math.sin(t*4);
  c.save();c.translate(10,0);c.scale(K,K);Q.body(c,0,0,1);
  if(s===1){Q.glow(c,'sto',a)}
  if(s===2){['liver','gall'].forEach(function(k){Q.glow(c,k,a);Q.juice(c,k,(t*.45)%1)})}
  if(s===3){Q.glow(c,'panc',a);Q.juice(c,'panc',(t*.45)%1)}
  if(s>=4){Q.glow(c,'small',a)}
  c.restore();
  function card(y,name,what,col,on){bx(c,610,y,480,126,20,on?'#1b2f47':'#121d2b',on?col:'rgba(255,255,255,.14)',on?5:2);T(c,name,850,y+52,on?col:'#8b95a3',38,'center',900);T(c,what,850,y+102,on?'#fff':'#8b95a3',32,'center',800,450)}
  if(s>=1)card(60,'위','위액 (염산 포함)','#ffd60a',s===1);
  if(s>=2)card(210,'간 → 쓸개','쓸개즙','#7cf29a',s===2);
  if(s>=3)card(360,'이자','이자액','#9fd3ff',s===3);
  if(s>=4)card(510,'작은창자','벽에도 효소가 있어요','#ffe9a8',true);
  if(!s){T(c,'액이 나오는 곳을 찾아요',850,390,'#cfe0ff',40)}
});

/* 개념 1: 세 영양소 × 세 곳 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#173049'],[1,'#101c2b']]);c.fillRect(0,0,W,H);
  ['녹말','단백질','지방'].forEach(function(n,i){var x=20+i*365,on=s===i+1||s>=4,see=s>=i+1;
    bx(c,x,20,350,720,22,on?'#1b2f47':'#121d2b',on?['#ffd60a','#ff9d8f','#9fd3ff'][i]:'rgba(255,255,255,.14)',on?4:2);
    T(c,n,x+175,80,'#fff',44,'center',900);
    var cx=x+175;
    if(i===0){M.chain(c,'starch',cx,200,.82,0,0,0,t);if(see){M.chain(c,'starch',cx,590,.82,2,2,1,t)}}
    else if(i===1){M.chain(c,'protein',cx,200,.82,0,0,0,t);if(see){M.chain(c,'protein',cx,590,.82,2,2,1,t)}}
    else{M.fats(c,cx,215,.8,0,0);if(see){M.fats(c,cx,578,.6,1,1)}}
    if(see){c.fillStyle='#fff';c.fillRect(cx-9,330,18,52);c.beginPath();c.moveTo(cx,422);c.lineTo(cx-28,380);c.lineTo(cx+28,380);c.fill();
      var lab=i===0?'입 · 작은창자':i===1?'위 · 작은창자':'작은창자';pill(c,lab,cx,468,'#cfe0ff',30);
      var res=i===0?'포도당':i===1?(ok(2)?'아미노산':'?'):'지방산 · 모노글리세리드';T(c,res,cx,716,'#ffd60a',i===2?29:40,'center',900,330)}
    else{T(c,'?',cx,520,'rgba(255,255,255,.4)',90,'center',900)}
  });
});

/* 개념 2: 주름 → 돌기 → 돌기 속 */
function villus(c,x,y,h,w,t,inner){
  c.beginPath();c.moveTo(x-w,y);c.bezierCurveTo(x-w,y-h*.55,x-w*.92,y-h,x,y-h);c.bezierCurveTo(x+w*.92,y-h,x+w,y-h*.55,x+w,y);c.closePath();
  c.fillStyle=lg(c,x-w,0,x+w,0,[[0,'#d9776d'],[.4,'#f7b4a6'],[1,'#c4635b']]);c.fill();c.strokeStyle='#7e3b36';c.lineWidth=3;c.stroke();
  if(!inner)return;
  /* 겉의 세포 한 겹 */
  c.strokeStyle='rgba(126,59,54,.5)';c.lineWidth=2;var i;
  for(i=1;i<9;i++){var yy=y-h*.66*i/9;c.beginPath();c.moveTo(x-w,yy);c.lineTo(x-w+22,yy);c.moveTo(x+w,yy);c.lineTo(x+w-22,yy);c.stroke()}
  c.beginPath();c.moveTo(x-w+22,y);c.bezierCurveTo(x-w+22,y-h*.9,x+w-22,y-h*.9,x+w-22,y);c.strokeStyle='rgba(126,59,54,.55)';c.lineWidth=2.5;c.stroke();
  /* 암죽관 */
  c.lineCap='round';c.strokeStyle='#6b7a2a';c.lineWidth=30;c.beginPath();c.moveTo(x,y+40);c.lineTo(x,y-h*.62);c.stroke();c.strokeStyle='#e9f2a8';c.lineWidth=22;c.stroke();
  /* 모세혈관 그물 */
  function vessel(dir,col){c.strokeStyle=col;c.lineWidth=8;c.beginPath();c.moveTo(x+dir*w*.42,y+40);c.bezierCurveTo(x+dir*w*.5,y-h*.4,x+dir*w*.5,y-h*.72,x,y-h*.76);c.stroke();
    c.lineWidth=4;for(var k=1;k<5;k++){var yy=y-h*.15*k;c.beginPath();c.moveTo(x+dir*w*.44,yy);c.quadraticCurveTo(x+dir*w*.2,yy-28,x+dir*16,yy-8);c.stroke()}}
  vessel(-1,'#d6453d');vessel(1,'#7a4a9a');
  /* 흡수되어 올라타는 알갱이 */
  for(i=0;i<6;i++){var f=(t*.22+i/6)%1,side=i%2?1:-1,px=f<.5?x+side*(w+40-f*2*(w*.55+40)):x+side*w*.45,py=f<.5?y-h*(.2+(i%3)*.18):y-h*(.2+(i%3)*.18)+(f-.5)*2*h*.4;el(c,px,py,9,9,0,'#8effb4','#14452a',2)}
}
function folds(c,x,y,w,h,t,hl){
  bx(c,x,y,w,h,20,'#8d4440','#5a2826',4);
  c.save();c.beginPath();c.roundRect(x,y,w,h,20);c.clip();c.fillStyle='#2a1720';c.fillRect(x,y+34,w,h-68);
  [y+34,y+h-34].forEach(function(base,side){var d=side?-1:1,i;for(i=0;i<5;i++){var cx=x+26+i*(w-52)/4;c.beginPath();c.moveTo(cx-30,base);c.bezierCurveTo(cx-20,base+d*h*.36,cx+20,base+d*h*.36,cx+30,base);c.closePath();c.fillStyle='#e8958a';c.fill();c.strokeStyle='#ffc6b8';c.lineWidth=5;c.setLineDash(hl?[2,7]:[]);c.stroke();c.setLineDash([])}});
  c.restore();
}
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#173049'],[1,'#101c2b']]);c.fillRect(0,0,W,H);
  T(c,'작은창자를 잘라 연 모형',270,50,'#cfe0ff',29);
  folds(c,40,80,460,260,t,s>=2);
  if(s>=2){c.strokeStyle='#ffd60a';c.lineWidth=4;c.beginPath();c.arc(270,306,42,0,TAU);c.stroke();c.setLineDash([9,8]);c.beginPath();c.moveTo(232,326);c.lineTo(60,430);c.moveTo(308,326);c.lineTo(480,430);c.stroke();c.setLineDash([]);
    bx(c,40,430,460,300,20,'#22141c','#ffd60a',3);c.save();c.beginPath();c.roundRect(40,430,460,300,20);c.clip();var i;for(i=0;i<7;i++)villus(c,76+i*66,710,150+(i%3)*24,27,t,false);c.fillStyle='#c4635b';c.fillRect(40,704,460,30);c.restore();
    pill(c,ok(4)?'융털':'?',270,480,'#ffd60a',40)}
  if(s>=3){pill(c,ok(5)?'표면적 넓어짐':'닿는 ? 가 넓어짐',270,390,'#9fd3ff',34)}
  if(s>=1&&s<4){var k;for(k=0;k<8;k++){var f=(t*.12+k/8)%1;el(c,50+f*440,190+Math.sin(k*2+t)*26,10,10,0,'#8effb4','#14452a',2)}}
  if(s>=4){bx(c,530,20,570,720,22,'#1b2130','#7cf29a',3);villus(c,815,640,520,150,t,true);
    pill(c,'암죽관',815,92,'#e9f2a8',34);c.strokeStyle='#e9f2a8';c.lineWidth=3;c.beginPath();c.moveTo(815,108);c.lineTo(815,330);c.stroke();
    pill(c,'모세혈관',640,706,'#ff9d8f',34);c.strokeStyle='#ff9d8f';c.beginPath();c.moveTo(690,672);c.lineTo(745,600);c.stroke();pill(c,'세포 한 겹',1010,706,'#ffc6b8',30);c.strokeStyle='#ffc6b8';c.beginPath();c.moveTo(1000,672);c.lineTo(960,540);c.stroke()}
  else if(s===1){pill(c,'영양소가 지나가는 길',815,210,'#8effb4',40);pill(c,'벽을 지나야 몸속',815,300,'#ffd60a',40)}
  else if(s>=2){T(c,'돌기가 빽빽해요',815,400,'#cfe0ff',42);T(c,'벽을 덮고 있어요',815,462,'#cfe0ff',42)}
  if(s>=5){bx(c,936,34,156,150,16,'rgba(5,10,18,.95)','#ffe9a8',3);T(c,'큰창자',1014,82,'#ffe9a8',31);T(c,'주로',1014,124,'#fff',29);T(c,'물 흡수',1014,164,'#fff',29,'center',800,140)}
});

/* 표지: 식탁 위 먹을거리와 돋보기 (분해 결과는 그리지 않음) */
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#1f2a3d'],[.55,'#3b3346'],[1,'#2a1f1c']]);c.fillRect(0,0,W,H);
  var i;c.fillStyle='rgba(255,255,255,.03)';for(i=0;i<16;i++)c.fillRect(i*130,0,60,520);
  c.fillStyle=P.rg(c,1350,220,30,900,[[0,'rgba(255,224,165,.45)'],[1,'rgba(255,224,165,0)']]);c.fillRect(0,0,W,H);
  c.fillStyle=lg(c,0,520,0,H,[[0,'#c28d5a'],[.5,'#9c683a'],[1,'#5f3f22']]);c.fillRect(0,520,W,H-520);
  var r=P.rnd(12);c.strokeStyle='rgba(80,45,18,.3)';c.lineWidth=2;for(i=0;i<46;i++){var y=528+r()*540,x=r()*W;c.beginPath();c.moveTo(x-200,y);c.bezierCurveTo(x-60,y-8,x+80,y+8,x+220,y);c.stroke()}
  function plate(x,y,w){el(c,x,y+16,w,w*.19,0,'rgba(0,0,0,.3)');el(c,x,y,w,w*.19,0,'#e9eef4','#8b97a6',4);el(c,x,y-3,w*.76,w*.13,0,'#f8fafc','#c3ccd6',2)}
  plate(1180,640,200);plate(1610,650,210);plate(1420,510,190);
  P.riceBall(c,1180,640,1.45);P.boiledEgg(c,1610,652,1.35);P.nuts(c,1352,512,1.15);candy(c,1500,512,.95);
  /* 천천히 옮겨 다니는 돋보기: 속은 크게 본 음식 결 */
  var gx=1390+Math.sin(t*.35)*250,gy=470+Math.sin(t*.7)*60;
  c.save();c.beginPath();c.arc(gx,gy,112,0,TAU);c.clip();c.fillStyle='rgba(20,28,40,.25)';c.fillRect(gx-120,gy-120,240,240);
  c.translate(gx,gy);c.scale(1.7,1.7);c.translate(-gx,-gy);P.riceBall(c,1180,640,1.45);P.boiledEgg(c,1610,652,1.35);P.nuts(c,1352,512,1.15);candy(c,1500,512,.95);c.restore();
  glass(c,gx,gy,112);
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(8,8,12,.7)'],[.42,'rgba(8,8,12,.3)'],[.58,'rgba(8,8,12,0)']]);c.fillRect(0,0,W,H);
};
function endBg(c,w,h){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1d2f45');g.addColorStop(1,'#0b121c');c.fillStyle=g;c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var i=Math.floor(t/1.6)%3,K=.34;c.save();c.translate(0,-4);c.scale(K,K);Q.body(c,0,0,1);(i===0?['mouth','small']:i===1?['sto','small']:['small']).forEach(function(k){Q.glow(c,k,1)});c.restore();
    ['녹말','단백질','지방'].forEach(function(n,k){var y=84+k*78,on=k===i;bx(c,270,y-40,200,56,12,on?'#6b5200':'#1b2a3e',on?'#ffd60a':'rgba(255,255,255,.25)',2);T(c,n,370,y,'#fff',34)})},
  function(c,w,h,t){endBg(c,w,h);var p=Math.min(1,(t%5)/3);M.chain(c,'starch',130,82,.55,0,2,p,t);M.chain(c,'protein',372,82,.55,0,2,p,t);M.fats(c,130,208,.55,p,Math.max(0,(p-.5)*2));
    T(c,'포도당',130,160,'#ffd60a',29);T(c,'아미노산',372,160,'#ffd60a',29);T(c,'지방산 ·',372,220,'#ffd60a',30);T(c,'모노글리세리드',372,262,'#ffd60a',28,'center',800,220)},
  function(c,w,h,t){endBg(c,w,h);var i;c.save();c.beginPath();c.rect(0,0,w,h);c.clip();for(i=0;i<6;i++)villus(c,50+i*80,270,150+(i%2)*40,30,t,false);c.fillStyle='#c4635b';c.fillRect(0,266,w,34);for(i=0;i<10;i++){var f=(t*.18+i/10)%1;el(c,f*w,50+(i%3)*26+Math.sin(t+i)*8,8,8,0,'#8effb4','#14452a',2)}c.restore()}
];
}catch(e){console.error(e)}
runScenes();
