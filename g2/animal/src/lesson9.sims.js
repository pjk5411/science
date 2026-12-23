/* 동물과 에너지 9차시 「배설계와 오줌이 만들어지는 과정」 · 장면 그림과 실험 연결
   실험·그림: an9-core.js 의 AN9.
   과학 약속: 여과(토리→보먼주머니) · 재흡수(세뇨관→모세혈관) · 분비(모세혈관→세뇨관). 요소는 간에서 만들어진다.
   표지·도입에는 콩팥·네프론·화살표를 그리지 않는다. 정답 이름은 번호 빈칸이 열린 뒤에 나온다.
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
bindLab('sc-sieve','#svCv','#svLog','#svRe',function(){return AN9.createSieve()});
bindLab('sc-sample','#spCv','#spLog','#spRe',function(){return AN9.createSample()});
bindLab('sc-route','#rtCv','#rtLog','#rtRe',function(){return AN9.createRoute()});
}catch(e){console.error(e)}

try{
var DEPS=[AN2.bare,AN5.rbc];   /* 빌드가 몸 그림·적혈구 core 를 함께 넣도록 */
var P=AN1,D=AN9,T=P.T,bx=P.box,lg=P.lg,el=P.el,tg=D.tag,TAU=6.28318;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}

/* 오줌 컵 · 검사지 · 혈액 시험관 */
function cup(c,x,y){
  c.fillStyle='rgba(215,238,255,.13)';c.strokeStyle='#dcefff';c.lineWidth=5;c.beginPath();c.moveTo(x-110,y);c.lineTo(x-86,y+270);c.quadraticCurveTo(x,y+300,x+86,y+270);c.lineTo(x+110,y);c.fill();c.stroke();
  c.fillStyle=lg(c,0,y+100,0,y+290,[[0,'#f6dc6a'],[1,'#d9ab2c']]);c.beginPath();c.moveTo(x-99,y+120);c.lineTo(x-84,y+266);c.quadraticCurveTo(x,y+292,x+84,y+266);c.lineTo(x+99,y+120);c.quadraticCurveTo(x,y+142,x-99,y+120);c.fill();
  el(c,x,y+120,99,13,0,'#fbeb96','#b98f1e',2);el(c,x,y,110,16,0,null,'#dcefff',5);
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(x-78,y+40);c.lineTo(x-64,y+236);c.stroke();
}
function strip(c,x,y){c.save();c.translate(x,y);c.rotate(.22);bx(c,-18,-190,36,380,10,'#f4f1e8','#9a968a',3);['#cfe6c8','#e9dcae','#d8cfe8','#c9dde8','#ecd3c4'].forEach(function(col,i){bx(c,-13,-170+i*46,26,28,4,col,'#8a8578',1.5)});c.restore()}
function blood(c,x,y){c.strokeStyle='#dcefff';c.lineWidth=5;c.fillStyle='#8f1c28';c.beginPath();c.moveTo(x-38,y+90);c.lineTo(x-38,y+260);c.arc(x,y+260,38,Math.PI,0,true);c.lineTo(x+38,y+90);c.fill();c.beginPath();c.moveTo(x-38,y+20);c.lineTo(x-38,y+260);c.arc(x,y+260,38,Math.PI,0,true);c.lineTo(x+38,y+20);c.stroke();bx(c,x-46,y-12,92,40,8,'#7a4ab0','#3f2266',3)}
concept('sc-look','#lkCv',function(c,W,H,s,t){
  blood(c,290,240);cup(c,720,240);strip(c,920,390);
  tg(c,'혈액',290,600,40,'#ffb7b7');tg(c,'오줌',720,600,40,'#ffe9a0');tg(c,'검사지',940,640,34,'#fff');
  for(var i=0;i<4;i++){var u=(t*.25+i/4)%1;if(s>=2&&s<4)D.bit(c,'glu',290+Math.sin(i*3+t)*18,520-u*170,1.1)}
  if(s>=2)tg(c,'포도당 있음',290,200,40,'#ffd60a','#ffd60a');
  if(s>=3)tg(c,'포도당 거의 없음',720,180,40,'#ffd60a','#ffd60a');
  if(s>=4){tg(c,'?',505,380,120,'#7cf29a','#7cf29a')}
});

/* 개념 1: 암모니아 → 요소 → 오줌 */
function liver(c,x,y,k){c.save();c.translate(x,y);c.scale(k,k);c.beginPath();c.moveTo(-110,-20);c.bezierCurveTo(-104,-72,-30,-80,30,-58);c.bezierCurveTo(70,-48,108,-44,112,-26);c.bezierCurveTo(90,-6,40,-2,10,18);c.bezierCurveTo(-30,46,-70,70,-94,58);c.bezierCurveTo(-112,46,-116,14,-110,-20);c.closePath();c.fillStyle=P.rg(c,-50,-30,6,160,[[0,'#c46a50'],[1,'#7a2c22']]);c.fill();c.strokeStyle='#4e1a12';c.lineWidth=3;c.stroke();c.strokeStyle='rgba(255,210,190,.4)';c.lineWidth=3;c.beginPath();c.moveTo(14,-62);c.quadraticCurveTo(0,-30,12,16);c.stroke();c.restore()}
function cell(c,x,y){c.beginPath();for(var i=0;i<=40;i++){var a=i/40*TAU,r=78+Math.sin(a*3)*7+Math.cos(a*5)*4;c[i?'lineTo':'moveTo'](x+Math.cos(a)*r*1.1,y+Math.sin(a)*r)}c.fillStyle='#f0b8a8';c.fill();c.strokeStyle='#8a4a44';c.lineWidth=4;c.stroke();el(c,x-12,y-8,26,23,0,'#8a5aa8','#4f2f6c',2);el(c,x+38,y+26,20,10,.6,'#d9764a','#7a3a1a',2);el(c,x-34,y+38,18,9,-.4,'#d9764a','#7a3a1a',2)}
function flowArr(c,x1,y1,x2,y2,on){D.arr(c,x1,y1,x2,y2,on?'#ffd60a':'rgba(255,255,255,.3)',9)}
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  var hi=function(k){return s===k};
  c.globalAlpha=s>=1?1:.5;cell(c,150,190);c.globalAlpha=1;tg(c,'세포',150,320,34,'#fff',hi(1)?'#ffd60a':null);
  if(s>=1){flowArr(c,160,88,240,42,hi(1));tg(c,'이산화 탄소 → 폐 → 날숨',450,42,30,'#cfe0ff')}
  if(s>=2){flowArr(c,256,190,410,190,hi(2));tg(c,'단백질 분해',335,146,28,'#fff');tg(c,'암모니아',500,190,40,'#ff9d8f',hi(2)?'#ffd60a':null);tg(c,'독성 강함',500,252,28,'#ff9d8f')}
  if(s>=3){flowArr(c,592,190,708,190,hi(3));liver(c,850,190,1.15);tg(c,'간',850,304,38,'#fff',hi(3)?'#ffd60a':null);flowArr(c,850,344,850,420,hi(3));tg(c,'요소 (독성 약함)',850,462,36,'#ffb36b',hi(3)?'#ffd60a':null)}
  if(s>=4){flowArr(c,690,480,600,520,hi(4));D.kidney(c,500,528,1.2,1,hi(4));tg(c,'콩팥',500,636,34,'#fff',hi(4)?'#ffd60a':null);flowArr(c,416,550,276,550,hi(4));tg(c,'오줌으로 몸 밖',150,550,34,'#ffe9a0',hi(4)?'#ffd60a':null);if(ok(1))tg(c,'배설',346,498,40,'#7cf29a','#7cf29a')}
  if(s>=5){bx(c,50,688,1020,62,16,'rgba(255,255,255,.07)','#e0b0ff',3);T(c,'대변: 흡수되지 않은 찌꺼기 → 노폐물의 배설이 아니라 배출',560,730,'#fff',32,'center',900,990)}
  for(var i=0;i<3;i++){var u=(t*.4+i/3)%1;if(s===2)D.bit(c,'waste',270+u*130,190,.8);if(s===3)D.bit(c,'urea',850,350+u*66,.8)}
});

/* 개념 2: 배설계 */
var VK=1.62,VX=-200,VY=-716;
function pinTo(c,n,tx,ty,mx,my,on){var X=mx*VK+VX,Y=my*VK+VY;c.strokeStyle=on?'#ffd60a':'rgba(255,255,255,.65)';c.lineWidth=3;c.beginPath();c.moveTo(tx,ty);c.lineTo(X,Y);c.stroke();el(c,X,Y,6,6,0,on?'#ffd60a':'#fff');tg(c,n,tx,ty,36,'#fff',on?'#ffd60a':null)}
concept('sc-c2','#c2Cv',function(c,W,H,s,t){
  c.save();c.translate(VX,VY);c.scale(VK,VK);D.system(c,{hi:s===1?'kidney':s===2?'ureter':s===3?'bladder':s===4?'urethra':s>=5?'all':null,flow:s>=2,t:t});c.restore();
  if(s>=1)pinTo(c,'왼쪽 콩팥',820,230,398,620,s===1);
  if(s>=2)pinTo(c,'오줌관',800,420,347,710,s===2);
  if(s>=3)pinTo(c,'방광',780,580,346,822,s===3);
  if(s>=4)pinTo(c,'요도',690,710,322,886,s===4);
  if(s>=5)tg(c,'배설계',960,90,48,'#ffd60a','#ffd60a');
  tg(c,'마주 본 사람',140,44,28,'#cfe0ff');
  if(s>=1)pinTo(c,'오른쪽 콩팥',130,230,240,632,s===1);
});

/* 개념 3: 콩팥 속 → 네프론 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  D.cut(c,180,370,1.02,{hi:null});
  if(s===1){tg(c,'콩팥겉질',150,70,32,'#fff','#ffd60a');c.strokeStyle='#ffd60a';c.lineWidth=3;c.beginPath();c.moveTo(150,92);c.lineTo(150,188);c.stroke();
    tg(c,'콩팥속질',100,670,32,'#fff','#ffd60a');c.beginPath();c.moveTo(100,646);c.lineTo(108,458);c.stroke();
    tg(c,'콩팥깔때기',420,610,32,'#fff','#ffd60a');c.beginPath();c.moveTo(400,586);c.lineTo(270,400);c.stroke();
    tg(c,'오줌관',180,720,30,'#ffe9a0');c.beginPath();c.moveTo(232,710);c.lineTo(286,590);c.stroke()}
  if(s>=2){
    bx(c,92,226,56,56,8,null,'#ffd60a',5);c.strokeStyle='rgba(255,214,10,.7)';c.lineWidth=3;c.beginPath();c.moveTo(148,226);c.lineTo(420,150);c.moveTo(148,282);c.lineTo(420,610);c.stroke();
    bx(c,420,150,692,460,18,'#10202f','rgba(255,214,10,.7)',3);
    c.save();c.translate(424,160);c.scale(.61,.61);c.beginPath();c.rect(0,0,1120,740);c.clip();
    var hi=s===3?'glom':s===4?'caps':s===5?'tube':null;
    D.neph(c,{hi:hi,names:{glom:s>=3?'토리':null,caps:s>=4?'보먼주머니':null,tube:s>=5?'세뇨관':null,cap:s>=5?'모세혈관':null},px:46});c.restore();
    tg(c,ok(2)?'네프론 (확대)':'만드는 단위 (확대)',766,110,38,'#ffd60a','#ffd60a');
    if(s>=5)tg(c,'= 토리 + 보먼주머니 + 세뇨관',766,660,32,'#cfe0ff')}
});

/* 개념 4: 여과 */
concept('sc-c4','#c4Cv',function(c,W,H,s,t,ok){
  D.neph(c,{hi:s===1?'glom':s===2?'caps':s===3?'cap':null,names:{glom:'토리',caps:'보먼주머니',tube:'세뇨관'}});
  if(s>=1)D.filterFlow(c,t);
  if(s>=2)tg(c,'작은 것: 빠져나감',560,470,32,'#7cf29a','#7cf29a');
  if(s>=3)tg(c,'큰 것(혈구·단백질): 혈액에 남음',770,230,32,'#ff9d8f','#ff9d8f');
  if(s>=4){D.arr(c,330,330,388,362,'#ffd60a',9);tg(c,ok(3)?'여과':'?',486,320,46,'#ffd60a','#ffd60a')}
});

/* 개념 5: 재흡수 · 분비 */
concept('sc-c5','#c5Cv',function(c,W,H,s,t,ok){
  D.neph(c,{hi:s===5?'tube':null,names:{glom:'토리',caps:'보먼주머니',tube:'세뇨관',cap:'모세혈관'}});
  if(s>=1){D.reabsorb(c,t);[560,640,720].forEach(function(x){D.arr(c,x+32,508,x+32,412,'#7cf29a',8)});tg(c,ok(4)?'재흡수 ↑':'? ↑',640,458,36,'#7cf29a','#7cf29a')}
  if(s>=3){D.secrete(c,t);D.arr(c,894,412,894,508,'#ffd60a',8);tg(c,ok(5)?'분비 ↓':'? ↓',990,458,36,'#ffd60a','#ffd60a')}
  if(s>=5){D.run(c,D.smooth([[880,540],[955,556],[990,610],[992,725]]),['urea','water','urea','salt','waste'],6,.2,t,.7);tg(c,'오줌: 요소가 진해짐',720,690,34,'#ffb36b','#ffb36b')}
});

/* 표지: 물을 마신 사람 (몸속·기관·화살표 없음) */
function glass(c,x,y){c.fillStyle='rgba(215,238,255,.14)';c.strokeStyle='#e8f6ff';c.lineWidth=5;c.beginPath();c.moveTo(x-70,y);c.lineTo(x-54,y+190);c.quadraticCurveTo(x,y+206,x+54,y+190);c.lineTo(x+70,y);c.fill();c.stroke();c.fillStyle='rgba(120,200,255,.55)';c.beginPath();c.moveTo(x-62,y+74);c.lineTo(x-52,y+186);c.quadraticCurveTo(x,y+200,x+52,y+186);c.lineTo(x+62,y+74);c.fill();el(c,x,y+74,62,9,0,'rgba(190,232,255,.8)');el(c,x,y,70,11,0,null,'#e8f6ff',5)}
var CV2=null;
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#10263e'],[.6,'#16374e'],[1,'#0a141f']]);c.fillRect(0,0,W,H);
  c.fillStyle=P.rg(c,1420,380,60,800,[[0,'rgba(120,200,255,.22)'],[1,'rgba(120,200,255,0)']]);c.fillRect(0,0,W,H);
  if(!CV2){CV2=document.createElement('canvas');CV2.width=1920;CV2.height=760;var o=CV2.getContext('2d');o.save();o.translate(960,0);o.scale(1.3,1.3);D.person(o);o.restore();o.globalCompositeOperation='destination-out';o.fillStyle=lg(o,0,600,0,740,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);o.fillRect(0,600,1920,160)}
  c.drawImage(CV2,0,0);
  glass(c,1130,230);
  var S=D.smooth([[1248,250],[1290,240],[1350,262],[1372,330],[1376,430],[1386,540],[1372,640]]);
  for(var i=0;i<9;i++){var u=(i/9+t*.09)%1,q=D.at(S,u);c.globalAlpha=Math.min(1,u*6)*(1-Math.max(0,(u-.7)/.3));D.bit(c,'water',q[0],q[1],1.1);c.globalAlpha=1}
  T(c,'?',1372,706,'rgba(255,214,10,'+(.6+.4*Math.sin(t*2))+')',90,'center',900);
  var r=P.rnd(9);for(var j=0;j<60;j++){var x=(r()*W+t*(6+r()*16))%W,y=r()*H+Math.sin(t*.8+j)*14;el(c,x,y,2+r()*3,2+r()*3,0,'rgba(200,232,255,.3)')}
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(6,10,16,.8)'],[.4,'rgba(6,10,16,.45)'],[.55,'rgba(6,10,16,0)']]);c.fillRect(0,0,W,H);
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#1d2f45'],[1,'#0b121c']]);c.fillRect(0,0,w,h)}
function endNeph(c,w,h){c.save();c.translate(4,(h-760*.437)/2);c.scale(.437,.437);D.neph(c,{});}
END=[
  function(c,w,h,t){endBg(c,w,h);c.save();c.translate(248-320*.88,150-744*.88);c.scale(.88,.88);D.system(c,{hi:'all',flow:true,t:t});c.restore()},
  function(c,w,h,t){endBg(c,w,h);endNeph(c,w,h);D.filterFlow(c,t);c.restore()},
  function(c,w,h,t){endBg(c,w,h);endNeph(c,w,h);D.reabsorb(c,t);D.secrete(c,t);D.arr(c,500,510,500,412,'#7cf29a',16);D.arr(c,920,412,920,510,'#ffd60a',16);c.restore()}
];
}catch(e){console.error(e)}
runScenes();
