/* 화학 반응 9차시 「기체 반응 법칙」 · 장면 그림과 실험 연결
   실험: react9-core.js 의 RX9.createGas / createBox / createSw (분자 모형은 react3-core.js 의 RX3.drawMol) */
try{
/* 실험 3가지: 캔버스 1120×760 에 core 를 올리고, 기록을 오른쪽에 쌓는다 */
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 .80으로 줄인 만큼 그림 속 글자(30px 이하)는 ×1.32 (pt 로 쓴 첨자는 그대로) */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.32):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:28px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight});
    rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);if(core.down(p[0],p[1])){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  /* 처음으로: 실험만 처음 상태로. 기록은 남겨서 앞 시도와 비교한다 (지우기는 [기록 지우기]만) */
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  core.draw(c);
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
}
bindLab('sc-gas','#gasCv','#gasLog','#gasRe',function(){return RX9.createGas()});
bindLab('sc-box','#boxCv','#boxLog','#boxRe',function(){return RX9.createBox()});
bindLab('sc-sw','#swCv','#swLog','#swRe',function(){return RX9.createSw()});
}catch(e){console.error(e)}

try{
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
function hsh(i,k){var h=Math.sin(i*127.1+k*311.7)*43758.5453;return h-Math.floor(h)}
function M(c,f,x,y,s,a){RX3.drawMol(c,f,x,y,s,a)}
/* 투명한 통 (x,y = 왼쪽 위) 과 그 속을 떠다니는 분자 */
function tank(c,x,y,w,h,f,n,t,seed,lab){
  rr(c,x,y,w,h,18,'rgba(160,200,230,.08)');c.strokeStyle='rgba(200,225,245,.8)';c.lineWidth=3;c.beginPath();c.roundRect(x,y,w,h,18);c.stroke();
  rr(c,x+w*.3,y-18,w*.4,20,6,'#8e98a3');
  for(var i=0;i<n;i++){var px=x+30+(w-60)*(.5+.42*Math.sin(t*.7*(1+hsh(i,seed))+i*2.1)),py=y+34+(h-68)*(.5+.42*Math.sin(t*.55*(1+hsh(i,seed+3))+i*1.3));M(c,f,px,py,.8,t*.6+i)}
  if(lab)label(c,lab,x+w/2,y+h+42,'#f5f5f7',28,'center',800);
}
/* 도입 · 수소 2통 + 산소 1통 → 빈 통 ? */
(function(){
  var cv=$('#tankCv');if(!cv)return;var W=1180,H=760,c=hiDPI(cv,W,H),rf=0,t0=0;
  function draw(t){
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0e1a2a');g.addColorStop(1,'#16263a');c.fillStyle=g;c.fillRect(0,0,W,H);
    var y=200,w=190,h=300;
    tank(c,40,y,w,h,'H2',4,t,1,'수소');tank(c,270,y,w,h,'H2',4,t,2,'수소');
    label(c,'+',490,y+h/2+16,'#f5f5f7',54,'center',700);
    tank(c,520,y,w,h,'O2',4,t,3,'산소');
    arrow(c,740,y+h/2,820,y+h/2,'#f5f5f7',6);
    c.save();c.setLineDash([12,10]);c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=3;c.beginPath();c.roundRect(850,y,w,h,18);c.stroke();c.restore();
    label(c,'?',945,y+h/2+36,'#ffd60a',110,'center',900);label(c,'수증기 몇 통?',945,y+h+42,'#ffd60a',28,'center',800);
    label(c,'통의 크기는 모두 같아요',W/2,90,'#9fb3c8',28,'center',700);
    label(c,'분자는 크게, 적게 그렸어요 (과장)',W-24,740,'#c8c0b0',20,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-tank',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 개념 · 실험마다 반응한 부피를 막대로: 산소 1칸이면 수소·수증기 2칸 */
(function(){
  var cv=$('#lawCv');if(!cv)return;var W=1640,H=250,c=cv.getContext('2d'),d=rxD(cv);cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);
  var R=[['수소 20 + 산소 20',20,10,20],['수소 40 + 산소 20',40,20,40],['수소 40 + 산소 10',20,10,20]],K=8,rf=0,t0=0;
  function draw(t){
    c.clearRect(0,0,W,H);rr(c,0,0,W,H,16,'#0c1824');
    label(c,'넣은 양',160,30,'#9fb3c8',22,'center',700);label(c,'반응한 수소',490,30,'#9fb3c8',22,'center',700);label(c,'반응한 산소',870,30,'#9fb3c8',22,'center',700);label(c,'생긴 수증기',1340,30,'#9fb3c8',22,'center',700);
    R.forEach(function(r,i){var y=40+i*58,u=sm((t-.5-i*.5)/1.2),v=sm((t-3.2-i*.3)/1);
      label(c,r[0],160,y+33,'#f5f5f7',26,'center',800);
      [[330,r[1],'#e8eef5'],[790,r[2],'#ff8a80'],[1180,r[3],'#9fd8ff']].forEach(function(b){var w=b[1]*K*u;rr(c,b[0],y+6,w,38,8,b[2]);
        if(v>0){c.strokeStyle='rgba(12,24,36,'+(.9*v)+')';c.lineWidth=3;for(var k=1;k<b[1]/10;k++){var xx=b[0]+k*10*K;c.beginPath();c.moveTo(xx,y+6);c.lineTo(xx,y+44);c.stroke()}}
        if(u>.98)label(c,b[1]+' mL',b[0]+w+12,y+33,'#f5f5f7',24,'left',800)})});
    if(t>4.4)label(c,'산소 1칸이면 수소 2칸, 수증기 2칸 (한 칸 = 10 mL)',1620,240,'#ffd60a',22,'right',800);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-law',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 개념 · 부피는 줄어도 원자 수와 질량은 그대로 (윗접시 저울은 수평) */
(function(){
  var cv=$('#keepCv');if(!cv)return;var W=1640,H=300,c=cv.getContext('2d'),d=rxD(cv);cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);var rf=0,lt=0,st=0,p=0;
  function draw(t){
    c.clearRect(0,0,W,H);rr(c,0,0,W,H,16,'#0c1824');
    var u=sm(p);
    /* 반응 전 */
    label(c,'반응 전',300,40,'#9fb3c8',24,'center',800);
    rr(c,90,60,420,150,14,'rgba(127,209,255,.08)');
    [[180,'H2'],[300,'H2'],[420,'O2']].forEach(function(p){M(c,p[1],p[0],135,1.05,0)});
    label(c,'분자 3개 · 30 mL',300,250,'#f5f5f7',24,'center',800);
    arrow(c,560,135,680,135,'#f5f5f7',6);
    /* 반응 후 */
    label(c,'반응 후',940,40,'#9fb3c8',24,'center',800);
    rr(c,780,60+50*u,320,150-50*u,14,'rgba(127,209,255,.08)');
    if(u>.5){[[870,'H2O'],[1010,'H2O']].forEach(function(p){M(c,p[1],p[0],150+12*u,1.05,0)})}
    label(c,u>.5?'분자 2개 · 20 mL':'?',940,250,u>.5?'#ffd60a':'#f5f5f7',24,'center',800);
    /* 원자 수와 저울 */
    rr(c,1180,60,420,190,14,'rgba(255,255,255,.04)');
    label(c,'원자 수',1390,98,'#9fb3c8',22,'center',800);
    var sh=st>=2;
    label(c,'수소 4개 → '+(sh?'4개':'?'),1390,140,'#f5f5f7',26,'center',800);label(c,'산소 2개 → '+(sh?'2개':'?'),1390,180,'#f5f5f7',26,'center',800);
    if(sh)label(c,'질량은 그대로',1390,228,'#30d158',26,'center',800);
  }
  function lp(ts){var dt=lt?Math.min(.05,(ts-lt)/1000):0;lt=ts;var g=st>=1?1:0;p=g>p?Math.min(g,p+dt/1.5):Math.max(g,p-dt*3);draw();rf=requestAnimationFrame(lp)}
  draw();reg('sc-keep',{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s,instant){st=s;if(instant)p=s>=1?1:0;draw()}});
})();

/* 표지 모션: 투명한 기체 통 세 개 (수소·산소·빈 통), 숫자 없음 */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#081324');g.addColorStop(.7,'#13253c');g.addColorStop(1,'#1a2230');c.fillStyle=g;c.fillRect(0,0,W,H);
  sparkles(c,W,H,t,50,'#dfe8ff',.4);
  var gl=c.createRadialGradient(1400,440,40,1400,440,560);gl.addColorStop(0,'rgba(127,209,255,.16)');gl.addColorStop(1,'rgba(127,209,255,0)');c.fillStyle=gl;c.fillRect(800,0,1120,1080);
  tank(c,1000,240,220,360,'H2',5,t,1,'수소');tank(c,1260,240,220,360,'O2',4,t,4,'산소');
  c.save();c.setLineDash([12,10]);c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=3;c.beginPath();c.roundRect(1520,240,220,360,18);c.stroke();c.restore();
  label(c,'?',1630,460,'#ffd60a',100,'center',900);
};

/* 정리 카드 */
END=[
  /* ① 기체 반응 법칙: 부피 막대 2 : 1 : 2 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var u=sm(((t%7)-.5)/1.5),U=70*u;
    [['수소',2,'#e8eef5',70],['산소',1,'#ff8a80',130],['수증기',2,'#9fd8ff',190]].forEach(function(r){rr(c,120,r[3]-26,U*r[1],40,6,r[2]);label(c,r[0],104,r[3],'#f5f5f7',22,'right',800);
      c.strokeStyle='#0c1824';c.lineWidth=3;for(var k=1;k<r[1];k++){c.beginPath();c.moveTo(120+U*k,r[3]-26);c.lineTo(120+U*k,r[3]+14);c.stroke()}});
    label(c,'2 : 1 : 2',w/2,262,'#ffd60a',26,'center',800);label(c,'반응한 부피',w/2,32,'#f5f5f7',22,'center',800)},
  /* ② 같은 부피 = 같은 분자 수 · 수소 2상자 + 산소 1상자 → 수증기 2상자 (원자 수 보존) */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');
    [['H2',14,'수소'],['H2',92,'수소'],['O2',200,'산소'],['H2O',320,'수증기'],['H2O',398,'수증기']].forEach(function(r,i){var x=r[1];rr(c,x,62,72,150,10,'rgba(127,209,255,.08)');c.strokeStyle='rgba(200,225,245,.7)';c.lineWidth=2;c.beginPath();c.roundRect(x,62,72,150,10);c.stroke();
      for(var k=0;k<3;k++)M(c,r[0],x+36+Math.sin(t*1.2+k*2+i)*4,92+k*45,.5,Math.sin(t*.6+k)*.4);
      label(c,r[2],x+36,234,'#c8d3de',18,'center',700)});
    label(c,'+',182,146,'#f5f5f7',30,'center',800);arrow(c,278,137,314,137,'#f5f5f7',4);
    label(c,'같은 부피 → 같은 분자 수',w/2,34,'#f5f5f7',22,'center',800);label(c,'부피비 2 : 1 : 2',w/2,272,'#ffd60a',24,'center',800)},
  /* ③ 기체일 때만, 질량은 보존 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');
    rr(c,40,60,190,70,10,'rgba(127,209,255,.16)');label(c,'모두 기체',135,104,'#f5f5f7',22,'center',800);label(c,'✓ 부피 규칙',135,166,'#30d158',22,'center',800);
    rr(c,266,60,190,70,10,'rgba(255,179,138,.18)');label(c,'고체·액체 있음',361,104,'#f5f5f7',22,'center',800);label(c,'✗ 부피 규칙',361,166,'#ff8a80',22,'center',800);
    label(c,'부피가 줄어도 질량은 그대로',w/2,232,'#ffd60a',22,'center',800);label(c,'언제 쓸 수 있을까?',w/2,36,'#f5f5f7',22,'center',800)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(2,function(c,w,h,t){var k=EndFx.k(t,2,2);if(k===0){EndFx.box(c,0.076*w,0.192*h,0.392*w,0.244*h,t,'#34c759')}if(k===1){EndFx.box(c,0.530*w,0.192*h,0.392*w,0.244*h,t,'#ff8a7a')}});
