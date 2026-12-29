/* 동물과 에너지 1차시 「음식물 속 영양소」 · 장면 그림과 실험 연결
   실험: an1-core.js 의 AN1.createPlate · createSugar. 그림 도구도 AN1.
   과학 약속: 표지·도입에는 검출 결과의 색을 그리지 않는다. 정답 이름표는 번호 빈칸이 열린 뒤에 나온다.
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
bindLab('sc-plate','#plCv','#plLog','#plRe',function(){return AN1.createPlate()});
bindLab('sc-sugar','#suCv','#suLog','#suRe',function(){return AN1.createSugar()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,P=AN1,T=P.T,bx=P.box,lg=P.lg,el=P.el;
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

/* 도입: 똑같아 보이는 두 우유 → 성분표(예시) → 성분표 없는 음식 */
concept('sc-look','#lkCv',function(c,W,H,s,t){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#21384f'],[1,'#101c2b']]);c.fillRect(0,0,W,H);
  c.fillStyle=lg(c,0,420,0,500,[[0,'#c99b6a'],[1,'#7a5433']]);c.fillRect(0,420,W,44);
  P.milk(c,190,420,1.15,'#2f6fd6','우유');P.glass(c,370,420,1,'rgba(250,250,246,.97)',.74);
  P.milk(c,760,420,1.15,'#2f9e74','저지방');P.glass(c,940,420,1,'rgba(250,250,246,.97)',.74);
  if(s>=2){[[90,'#2f6fd6',['8 g','6 g','9 g']],[660,'#2f9e74',['2 g','6 g','10 g']]].forEach(function(v){var x=v[0];bx(c,x,490,370,240,18,'#f6f8fa',v[1],5);T(c,'영양 성분 (예시)',x+185,532,'#111',29);
      ['지방','단백질','탄수화물'].forEach(function(n,i){var y=590+i*56;if(i===0){bx(c,x+14,y-38,342,52,10,'rgba(255,214,10,.45)')}T(c,n,x+34,y,'#111',31,'left');T(c,v[2][i],x+336,y,'#111',31,'right')})})}
  else{pill(c,'눈으로는 똑같아요',560,620,'#ffd60a',40)}
  if(s>=3){bx(c,0,0,W,H,0,'rgba(6,10,16,.97)');P.glass(c,560,520,2,'rgba(232,218,186,.96)',.7);bx(c,488,330,144,96,14,'#fff');T(c,'?',560,405,'#c25a00',84,'center',900);pill(c,'성분표가 없다면?',560,630,'#ffd60a',48)}
});

/* 개념 1: 영양소가 하는 일 → 탄수화물 · 단백질 · 지방 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  /* 위: 하는 일 */
  panelBox(c,24,24,1072,170,s===1,'#ffd60a',t);
  ['몸을 이뤄요','에너지를 내요','기능을 조절해요'].forEach(function(n,i){var x=205+i*355;
    if(i===0){[[0,0],[46,0],[23,-36]].forEach(function(p){bx(c,x-44+p[0],88+p[1],40,32,7,'#e08a6a','#ffd9c4',2)})}
    else if(i===1){var k=1+.06*Math.sin(t*5);c.save();c.translate(x,82);c.scale(k,k);c.beginPath();c.moveTo(8,-40);c.lineTo(-24,8);c.lineTo(-4,8);c.lineTo(-10,42);c.lineTo(26,-8);c.lineTo(5,-8);c.closePath();c.fillStyle='#ffd60a';c.fill();c.restore()}
    else{c.save();c.translate(x,82);c.rotate(t*.6);c.fillStyle='#9fd3ff';for(var j=0;j<8;j++){c.rotate(TAU/8);bx(c,-8,-42,16,20,4,'#9fd3ff')}el(c,0,0,28,28,0,'#9fd3ff');el(c,0,0,11,11,0,'#1b2f47');c.restore()}
    T(c,n,x,168,'#fff',34)});
  var cols=['#ffe9a8','#ff9d8f','#7cf29a'],names=['탄수화물','단백질','지방'];
  for(var i=0;i<3;i++){var x=24+i*362,on=s===i+2;panelBox(c,x,260,348,476,on,cols[i],t);
    if(i===0){P.riceBall(c,x+108,458,.95);P.bread(c,x+246,484,.9);P.potato(c,x+160,626,1.12)}
    else if(i===1){P.meat(c,x+165,400,1.05);P.boiledEgg(c,x+190,528,.92);P.beans(c,x+160,636,1)}
    else{P.oilBottle(c,x+106,576,1.1);P.nuts(c,x+248,596,1)}
    pill(c,ok(i+2)?names[i]:'?',x+174,696,cols[i],44);
    if(s>=2&&!on&&s<=4)dim(c,x,260,348,476)}
  if(s>=2)pill(c,ok(1)?'에너지원':'?',560,240,'#ffd60a',32);
});

/* 개념 2: 물 · 무기염류 · 바이타민 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t,ok){
  var cols=['#9fd3ff','#ffe9a8','#ffb45c'];
  for(var i=0;i<3;i++){var x=24+i*362,on=s===i+1;panelBox(c,x,40,348,560,on,cols[i],t);
    if(i===0){P.glass(c,x+174,430,1.75,null,.72+.01*Math.sin(t*2));for(var j=0;j<3;j++){var f=(t*.5+j/3)%1;P.drop(c,x+126+j*48,80+f*55,9,'#7cc4ff')}}
    else if(i===1){P.milk(c,x+90,300,.82,'#2f6fd6','우유');P.anchovy(c,x+190,440,1.25)}
    else{P.orange(c,x+180,296,1.45);P.broccoli(c,x+174,484,1.12)}
    pill(c,i===0?'물':i===1?(ok(5)?'무기염류':'?'):'바이타민',x+174,560,cols[i],46);
    if(s>=1&&s<=3&&!on)dim(c,x,40,348,560)}
  if(s>=4){bx(c,24,628,1072,108,22,'#14452a','#7cf29a',4);T(c,'에너지는 내지 않지만 꼭 필요해요',560,697,'#fff',44)}
  else T(c,'그 밖의 영양소',560,694,'rgba(255,255,255,.6)',38);
});

/* 표지: 식탁 위의 음식과 실험 도구 (결과 색은 그리지 않음) */
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#3d2b23'],[.6,'#5a3f30'],[1,'#3a291f']]);c.fillRect(0,0,W,H);
  var i;c.fillStyle='rgba(255,255,255,.035)';for(i=0;i<16;i++)c.fillRect(i*130,0,62,560);
  c.fillStyle=P.rg(c,1420,180,30,900,[[0,'rgba(255,226,170,.4)'],[1,'rgba(255,226,170,0)']]);c.fillRect(0,0,W,H);
  /* 식탁 */
  c.fillStyle=lg(c,0,540,0,H,[[0,'#c99460'],[.5,'#a8713f'],[1,'#6b4525']]);c.fillRect(0,540,W,H-540);
  var r=P.rnd(12);c.strokeStyle='rgba(80,45,18,.3)';c.lineWidth=2;for(i=0;i<46;i++){var y=548+r()*520,x=r()*W;c.beginPath();c.moveTo(x-200,y);c.bezierCurveTo(x-60,y-8,x+80,y+8,x+220,y);c.stroke()}
  P.milk(c,1090,640,1.45,'#2f6fd6','우유');
  P.glass(c,1240,660,1.15,'rgba(250,250,246,.97)',.72);
  P.oilBottle(c,1822,636,1.4);
  P.bread(c,1600,640,1.15);
  P.riceBall(c,1400,664,1.15);
  P.boiledEgg(c,1560,728,.85);
  /* 홈판과 점적병 */
  bx(c,880,672,250,70,14,'#e8eef4','#8895a3',2);for(i=0;i<4;i++){P.well(c,918+i*58,706,17,P.SAMPLES[i].k,null,0)}
  var bxx=918+58*((Math.floor(t/1.6))%4),f=(t/1.6)%1;
  P.pipette(c,bxx,610,'#b8862c',.95);
  if(f>.2&&f<.75)P.drop(c,bxx,624+(f-.2)/.55*76,7,'#b8862c');
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(8,8,12,.72)'],[.5,'rgba(8,8,12,.28)'],[.72,'rgba(8,8,12,0)']]);c.fillRect(0,0,W,H);
  for(i=0;i<14;i++){var px=(((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*W+t*12)%W),py=120+((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*380)+Math.sin(t+i)*10;c.globalAlpha=.25+.2*Math.sin(t*1.7+i);el(c,px,py,3,3,0,'#ffe3ae')}c.globalAlpha=1;
};
function endBg(c,w,h){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1d2f45');g.addColorStop(1,'#0b121c');c.fillStyle=g;c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);var on=Math.floor(t/1.2)%3;['이루기','에너지','조절'].forEach(function(n,i){var x=88+i*160;el(c,x,120,64+(on===i?6:0),64+(on===i?6:0),0,['#7a4434','#6b5a10','#27506f'][i]);
      if(i===0){[[0,0],[34,0],[17,-28]].forEach(function(p){bx(c,x-33+p[0],122+p[1],30,24,5,'#e08a6a')})}else if(i===1){c.beginPath();c.moveTo(x+6,86);c.lineTo(x-18,124);c.lineTo(x-3,124);c.lineTo(x-8,156);c.lineTo(x+20,112);c.lineTo(x+4,112);c.closePath();c.fillStyle='#ffd60a';c.fill()}else{c.save();c.translate(x,120);c.rotate(t*.8);for(var j=0;j<8;j++){c.rotate(TAU/8);bx(c,-6,-34,12,16,3,'#9fd3ff')}el(c,0,0,22,22,0,'#9fd3ff');el(c,0,0,8,8,0,'#27506f');c.restore()}
      T(c,n,x,240,'#fff',30)});},
  function(c,w,h,t){endBg(c,w,h);var k=Math.sin(t*2)*4;P.riceBall(c,86,156+k,.62);P.meat(c,250,150-k,.68);P.oilBottle(c,414,170+k,.62);P.glass(c,96,268,.44);P.anchovy(c,250,262,.62);P.orange(c,412,268,.62)},
  function(c,w,h,t){endBg(c,w,h);var p=Math.min(1,(t%4)/1.6);bx(c,40,50,w-80,170,18,'#e8eef4');P.well(c,150,128,52,'water','starch',p);P.well(c,346,128,52,'rice','starch',p);P.bottle(c,248,106,'#b8862c',.55);T(c,'증류수',150,264,'#fff',30);T(c,'음료',346,264,'#fff',30)}
];
}catch(e){console.error(e)}
runScenes();
