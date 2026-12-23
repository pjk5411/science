/* 동물과 에너지 10차시 「세포호흡과 기관계의 통합」 · 장면 그림과 실험 연결
   실험·그림: an10-core.js 의 AN10.
   과학 약속: 세포호흡(세포)과 호흡(폐의 기체 교환)을 구별한다. 에너지의 일부는 열. 찌꺼기(대변)는 배설이 아니다.
   표지·도입에는 화살표·알갱이·값을 그리지 않는다. 정답 이름은 번호 빈칸이 열린 뒤에 나온다.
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
bindLab('sc-run','#runCv','#rnLog','#rnRe',function(){return AN10.createRun()});
bindLab('sc-cell','#clCv','#clLog','#clRe',function(){return AN10.createCell()});
bindLab('sc-map','#mpCv','#mpLog','#mpRe',function(){return AN10.createMap()});
}catch(e){console.error(e)}

try{
var DEPS=[AN2.body,AN4.outside,AN5.rbc,AN7.chest,AN9.person];   /* 빌드가 몸·심장·적혈구·가슴·사람 core 를 함께 넣도록 */
var P=AN1,D=AN9,M=AN10,T=P.T,bx=P.box,lg=P.lg,el=P.el,tg=D.tag,TAU=6.28318;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}


function glow(c,x,y,rx,ry,a){c.save();c.translate(x,y);c.scale(rx/100,ry/100);c.fillStyle=P.rg(c,0,0,0,100,[[0,'rgba(255,224,60,'+a+')'],[.6,'rgba(255,200,40,'+a*.5+')'],[1,'rgba(255,200,40,0)']]);c.beginPath();c.arc(0,0,100,0,TAU);c.fill();c.restore()}
/* 사람 (600×900 좌표를 (x,y)에 k배). 아래는 바탕색으로 흐리게 */
function man(c,x,y,k,t,br,hr){c.save();c.translate(x,y);c.scale(k,k);var s=br?1+.014*Math.sin(t*TAU*br):1;c.translate(310,0);c.scale(s,1);c.translate(-310,0);D.person(c);
  if(hr){var p=Math.pow(Math.max(0,Math.sin(t*Math.PI*hr)),4);c.save();c.translate(336,476);c.scale(.2*(1+.12*p),.2*(1+.12*p));c.translate(-350,-460);AN4.outside(c,0);c.restore()}c.restore()}
function puffs(c,x,y,t,rate,k){var u=(t*rate)%1;if(u>.45){var q=(u-.45)/.55;for(var i=0;i<4;i++)el(c,x-q*90*k-i*13*k,y+(i-1.5)*15*q*k,(8+q*10)*k,(7+q*9)*k,0,'rgba(200,232,255,'+(.65*(1-q))+')')}}
concept('sc-look','#lkCv',function(c,W,H,s,t,ok){
  man(c,230,30,.95,t,s>=1?.6:0,s>=2?1.9:0);
  if(s>=1){puffs(c,450,207,t,.6,1);tg(c,'숨이 가빠요',170,140,38,'#9fd3ff','#9fd3ff')}
  if(s>=2)tg(c,'가슴이 두근두근',860,480,38,'#ff9d8f','#ff9d8f');
  if(s>=3){glow(c,520,180,95,100,.45);tg(c,'몸이 따뜻해요',850,170,38,'#ffd60a','#ffd60a')}
  if(s>=4)tg(c,'?',980,350,130,'#7cf29a','#7cf29a');
});

/* 개념 1: 세포 */
concept('sc-c1','#c1Cv',function(c,W,H,s,t,ok){
  M.cell(c,610,390,270,{t:t,warm:s>=2?.7:0,big:190,hi:s===4});
  var i,u;
  if(s>=1){for(i=0;i<4;i++){u=(t*.22+i/4)%1;M.mol(c,'glu',90+u*430,270+u*110,.8);M.mol(c,'o2',90+u*430,520-u*110,1.1)}
    tg(c,'영양소',140,200,38,'#ffd60a','#ffd60a');tg(c,'산소',140,600,38,'#ff8f95','#ff8f95')}
  if(s>=2){for(i=0;i<4;i++){u=(t*.22+i/4+.1)%1;M.mol(c,'co2',700+u*350,330-u*140,1);M.mol(c,'h2o',700+u*350,450+u*130,1.2)}
    tg(c,'이산화 탄소',960,130,36,'#e8ebf2','#c9cdd6');tg(c,'물',990,640,38,'#9fd3ff','#9fd3ff');tg(c,'✦ 에너지 ✦',600,292,42,'#ffe566','#ffd60a')}
  if(s>=3)tg(c,ok(1)?'세포호흡':'?',600,60,56,'#7cf29a','#7cf29a');
  if(s>=4){c.strokeStyle='#ffd60a';c.lineWidth=4;c.beginPath();c.moveTo(600,450);c.lineTo(600,676);c.stroke();tg(c,ok(2)?'마이토콘드리아':'?',600,710,40,'#ffd60a','#ffd60a')}
  if(s>=5)tg(c,'밤에도, 늘!',150,710,36,'#e0b0ff','#e0b0ff');
});

/* 개념 2: 에너지의 쓰임 */
concept('sc-c2','#c2Cv',function(c,W,H,s,t){
  var K=.92,X=275,Y=20,px=function(x){return X+x*K},py=function(y){return Y+y*K},a=.62+.18*Math.sin(t*4);
  man(c,X,Y,K,t,.3,s===2?1.2:0);
  c.globalCompositeOperation='lighter';
  if(s===1)glow(c,px(310),py(540),230,300,a*.6);
  if(s===2){glow(c,px(170),py(450),90,130,a);glow(c,px(450),py(450),90,130,a);glow(c,px(336),py(476),80,80,a)}
  if(s===3)glow(c,px(305),py(90),110,100,a);
  if(s===4){glow(c,px(300),py(285),70,60,a);for(var i=0;i<3;i++){var u=(t*.7+i/3)%1;c.strokeStyle='rgba(255,230,90,'+(1-u)+')';c.lineWidth=6;c.beginPath();c.arc(px(225),py(188),20+u*90,2.5,3.8);c.stroke()}}
  if(s>=5)glow(c,px(310),py(430),310,420,a*.45);
  c.globalCompositeOperation='source-over';
  function lead(n,tx,ty,x,y){c.strokeStyle='#ffd60a';c.lineWidth=3;c.beginPath();c.moveTo(tx,ty);c.lineTo(px(x),py(y));c.stroke();tg(c,n,tx,ty,38,'#fff','#ffd60a')}
  if(s>=1)lead('체온 유지',950,600,390,600);
  if(s>=2)lead('근육 운동',150,520,170,450);
  if(s>=3)lead('두뇌 활동',920,110,330,80);
  if(s>=4)lead('소리 내기',930,300,310,285);
  if(s>=5)lead('성장',960,450,400,430);
});

/* 개념 3: 숨쉬기 ↔ 세포 */
concept('sc-c3','#c3Cv',function(c,W,H,s,t,ok){
  var i,u;
  bx(c,24,90,420,530,20,'#14283c',s===1?'#9fd3ff':'rgba(255,255,255,.25)',s===1?6:2);
  c.save();c.beginPath();c.roundRect(28,94,412,522,16);c.clip();c.translate(234-310*.95,390-400*.95);c.scale(.95,.95);AN7.chest(c,{hi:s===1?'lungs':null});c.restore();
  bx(c,676,90,420,530,20,'#14283c',s===2?'#7cf29a':'rgba(255,255,255,.25)',s===2?6:2);
  M.cell(c,886,370,155,{t:t,big:170,warm:s>=2?.6:0});
  if(s>=1){tg(c,ok(4)?'폐: 기체 교환':'폐',234,56,36,'#9fd3ff','#9fd3ff');for(i=0;i<3;i++){u=(t*.3+i/3)%1;M.mol(c,'o2',60+u*100,140+u*120,1.1);M.mol(c,'co2',350+u*50,260-u*120,1)}}
  if(s>=2){tg(c,'세포: 에너지 얻기',886,56,36,'#7cf29a','#7cf29a');tg(c,'✦ 에너지',886,570,34,'#ffe566','#ffd60a')}
  if(s>=3){D.arr(c,452,240,668,240,'#ff8f95',14);u=(t*.45)%1;M.mol(c,'o2',460+u*190,204,1.4);tg(c,'혈액 → 산소',560,160,32,'#ff8f95','#ff8f95')}
  if(s>=4){D.arr(c,668,460,452,460,'#c9cdd6',14);u=(t*.45)%1;M.mol(c,'co2',650-u*190,424,1.3);tg(c,'이산화 탄소',560,532,30,'#e8ebf2','#c9cdd6');tg(c,'← 혈액',560,590,30,'#e8ebf2','#c9cdd6')}
  if(s>=2)tg(c,'≠',560,350,90,'#ffd60a','#ffd60a');
});

/* 개념 4: 네 기관계 */
var LK={nut:['dig','cir','#ffd23f'],fd:['cir','cel','#ffd23f'],o2:['res','cir','#ff8f95']};
concept('sc-c4','#c4Cv',function(c,W,H,s,t){
  var hi=[[],['dig'],['res'],['cir'],['exc'],['dig','out']][s]||[],L=[];
  if(s===1)L=[['dig','cir','#ffd23f']];
  if(s===2)L=[['res','cir','#ff8f95',-22],['cir','res','#c9cdd6',-22]];
  if(s===3)L=[['dig','cir','#ffd23f'],['res','cir','#ff8f95',-22],['cir','res','#c9cdd6',-22],['cir','cel','#ff8f95',-22],['cel','cir','#c9cdd6',-22],['cir','exc','#ff9a4d']];
  if(s===4)L=[['cir','exc','#ff9a4d']];
  if(s===5)L=[['dig','out','#c8a27a']];
  M.map(c,{hi:hi,links:L,t:t});
  if(s>=3)tg(c,'순환계가 모두를 이어요',560,710,36,'#ff9d8f','#ff9d8f');
});

/* 개념 5: 달릴 때 */
concept('sc-c5','#c5Cv',function(c,W,H,s,t){
  man(c,20,60,.78,t,s>=3?.55:.25,s>=3?2.1:1.1);
  if(s>=3)puffs(c,196,207,t,.55,.9);
  if(s>=4){glow(c,262,380,210,300,.22);for(var i=0;i<3;i++){var u=(t*.4+i/3)%1;D.bit(c,'water',372+i*14,110+u*70,.7)}}
  var R=[['근육이 에너지를 더 씀','#ffd60a'],['세포호흡이 활발해짐','#7cf29a'],['호흡수·맥박수 증가','#9fd3ff'],['이산화 탄소·열도 증가','#ff9d8f'],['저장한 영양소도 사용','#e0b0ff']];
  R.forEach(function(r,i){var y=80+i*138,on=s>=i+1;bx(c,560,y-44,530,88,18,on?'#14283c':'rgba(20,40,60,.35)',on?r[1]:'rgba(255,255,255,.14)',on?(s===i+1?7:3):2);T(c,on?r[0]:'…',825,y+13,on?'#fff':'rgba(255,255,255,.35)',36,'center',900,500);if(i&&i<4&&on)D.arr(c,825,y-92,825,y-48,r[1],8)});
});

/* 표지: 달리기 트랙 앞에 선 사람 (값·화살표·알갱이 없음) */
var CV2=null;
COVER=function(c,W,H,t){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#182a4a'],[.42,'#7a4a5c'],[.56,'#c8765a'],[.561,'#7c2f28'],[1,'#2a1110']]);c.fillRect(0,0,W,H);
  c.fillStyle=P.rg(c,1400,590,20,520,[[0,'rgba(255,214,140,.75)'],[1,'rgba(255,214,140,0)']]);c.fillRect(0,0,W,606);
  var i;c.strokeStyle='rgba(255,236,220,.5)';c.lineWidth=5;for(i=-6;i<=6;i++){c.beginPath();c.moveTo(1400+i*34,607);c.lineTo(1400+i*460,H);c.stroke()}
  if(!CV2){CV2=document.createElement('canvas');CV2.width=1920;CV2.height=760;var o=CV2.getContext('2d');o.save();o.translate(1010,20);o.scale(1.08,1.08);D.person(o);o.restore();o.globalCompositeOperation='destination-out';o.fillStyle=lg(o,0,610,0,745,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,1)']]);o.fillRect(0,610,1920,150)}
  c.drawImage(CV2,0,0);
  puffs(c,1248,221,t,.55,1.4);
  /* 맥박처럼 흐르는 선 */
  c.strokeStyle='rgba(255,150,150,.85)';c.lineWidth=5;c.lineJoin='round';c.beginPath();
  for(var x=1500;x<=1900;x+=4){var u=((x-t*190)%200+200)%200,y=430;if(u>70&&u<84)y-=18;else if(u>=84&&u<96)y+=-18+(u-84)*4;if(u>=96&&u<108)y+=30-(u-96)*11;else if(u>=108&&u<120)y-=102-(u-108)*8.5;c[x===1500?'moveTo':'lineTo'](x,y)}c.stroke();
  for(i=0;i<3;i++){var v=(t*.3+i/3)%1;D.bit(c,'water',1445+i*16,120+v*90,.8)}
  T(c,'?',1700,260,'rgba(255,214,10,'+(.6+.4*Math.sin(t*2))+')',150,'center',900);
  c.fillStyle=lg(c,0,0,W,0,[[0,'rgba(6,10,16,.82)'],[.42,'rgba(6,10,16,.5)'],[.58,'rgba(6,10,16,0)']]);c.fillRect(0,0,W,H);
};
function endBg(c,w,h){c.fillStyle=lg(c,0,0,0,h,[[0,'#1d2f45'],[1,'#0b121c']]);c.fillRect(0,0,w,h)}
END=[
  function(c,w,h,t){endBg(c,w,h);M.cell(c,248,150,104,{t:t,warm:.7,big:150});for(var i=0;i<3;i++){var u=(t*.3+i/3)%1;M.mol(c,'glu',20+u*140,90+u*30,.6);M.mol(c,'o2',20+u*140,215-u*30,.9);M.mol(c,'co2',340+u*135,105-u*55,.8);M.mol(c,'h2o',340+u*135,195+u*55,1)}},
  function(c,w,h,t){endBg(c,w,h);var i,u,a;
    c.strokeStyle='rgba(224,80,90,.55)';c.lineWidth=24;c.beginPath();c.ellipse(248,160,108,98,0,0,6.2832);c.stroke();
    for(i=0;i<9;i++){a=t*.6+i*.698;c.fillStyle='#ff8f95';c.beginPath();c.ellipse(248+108*Math.cos(a),160+98*Math.sin(a),10,7,a+1.57,0,6.2832);c.fill()}
    M.cell(c,248,166,62,{t:t,warm:.5,big:70});
    D.arr(c,104,82,152,108,'#ffd23f',9);D.arr(c,104,240,152,214,'#ff8f95',9);D.arr(c,344,108,392,82,'#c9cdd6',9);D.arr(c,344,214,392,240,'#ff9a4d',9);
    tg(c,'소화계',62,62,28,'#ffd23f');tg(c,'호흡계',62,264,28,'#ff8f95');tg(c,'호흡계',434,62,28,'#c9cdd6');tg(c,'배설계',434,264,28,'#ff9a4d');tg(c,'순환계',248,40,28,'#ff9d8f','#ff9d8f')},
  function(c,w,h,t){endBg(c,w,h);man(c,248-310*.34,4,.34,t,.3,1.2);c.globalCompositeOperation='lighter';glow(c,248,185,110,140,.3+.15*Math.sin(t*3));c.globalCompositeOperation='source-over';tg(c,'체온',80,70,30,'#ff9d8f');tg(c,'근육',80,200,30,'#ffd60a');tg(c,'두뇌',416,70,30,'#9fd3ff');tg(c,'성장',416,200,30,'#7cf29a')}
];
}catch(e){console.error(e)}
runScenes();
