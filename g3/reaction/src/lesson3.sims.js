/* 화학 반응 3차시 「화학 반응을 표현하는 화학 반응식」 · 장면 그림과 실험 연결 (실험 계산·그림은 react3-core.js 의 RX3) */
try{
/* 실험 3가지: 캔버스 1120×760 에 같은 core 를 올리고, 기록을 아래로 쌓는다 */
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return;
  var c=hiDPI(cv,1120,760),core=RX3[make](),rf=0,lt=0,drag=false,log=$(logId);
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
bindLab('sc-box','#boxCv','#boxLog','#boxRe','createBox');
bindLab('sc-build','#eqCv','#eqLog','#eqRe','createEq');
bindLab('sc-more','#moreCv','#moreLog','#moreRe','createMore');
}catch(e){console.error(e)}

try{
/* AI 일러스트 PNG (assets/img): 수소 버스 */
var HBUS_IMG=new Image();HBUS_IMG.src='../../assets/img/hydrogen-bus.png';
/* ---------- 작은 그림들 ---------- */
function hsh(i,k){var h=Math.sin(i*127.1+k*311.7)*43758.5453;return h-Math.floor(h)}
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
/* 수소 버스 (옆모습, 오른쪽이 앞). x,y = 뒤쪽 바퀴 아래 땅. 배기구는 왼쪽 뒤 아래, 물방울이 떨어진다 */
function bus(c,x,y,s,t,lab){
  if(HBUS_IMG.complete&&HBUS_IMG.naturalWidth){
    var bw=600*s,bh=bw*HBUS_IMG.naturalHeight/HBUS_IMG.naturalWidth,bx=x-20*s,by=y-bh+Math.sin(t*3)*1.2*s;
    c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(x+280*s,y+4,bw*.48,10*s,0,0,6.2832);c.fill();
    c.drawImage(HBUS_IMG,bx,by,bw,bh);
    var ex=x-14*s,ey=y-26*s;
    for(var i=0;i<5;i++){var p=(t*.55+i/5)%1,dy=p*p*(36*s+4);c.globalAlpha=p<.9?1:(1-p)*10;
      c.fillStyle='#8fd3ff';c.beginPath();var r=5*s*.8;c.moveTo(ex,ey+dy-r*1.6);c.quadraticCurveTo(ex+r,ey+dy,ex,ey+dy+r);c.quadraticCurveTo(ex-r,ey+dy,ex,ey+dy-r*1.6);c.fill()}
    c.globalAlpha=1;
    c.fillStyle='rgba(143,211,255,.35)';c.beginPath();c.ellipse(ex,y+2,30*s*(.8+.2*Math.sin(t)),5*s,0,0,6.2832);c.fill();
    if(lab){tag(c,'수소 탱크',x+272*s,by-14*s,'#f5f5f7',24);tag(c,'배기구 · 물방울',ex+10,y+52,'#8fd3ff',24)}
    return;
  }
  c.save();c.translate(x,y);c.scale(s,s);var bob=Math.sin(t*3)*1.2;
  /* 그림자 */
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(280,4,300,10,0,0,6.2832);c.fill();
  c.translate(0,bob);
  /* 지붕 수소 탱크 */
  rr(c,150,-250,280,40,20,'#dfe6ee');rr(c,150,-250,280,12,8,'rgba(255,255,255,.6)');
  for(var k=0;k<3;k++)rr(c,190+k*85,-252,10,44,3,'#9aa6b4');
  /* 몸체 */
  rr(c,0,-214,560,184,26,'#f2f6fa');rr(c,0,-104,560,26,0,'#2fb67a');rr(c,0,-78,560,48,0,'#e3e9f0');
  c.beginPath();c.roundRect(0,-214,560,184,26);c.strokeStyle='#9aa6b4';c.lineWidth=3;c.stroke();
  /* 창문 */
  for(var w=0;w<5;w++)rr(c,26+w*92,-190,80,70,10,'#2b4a66');
  rr(c,488,-196,62,96,12,'#35597a');rr(c,494,-190,20,84,8,'rgba(255,255,255,.18)');
  /* 문 */
  rr(c,410,-180,58,146,8,'#c9d3de');rr(c,414,-176,22,60,4,'#2b4a66');rr(c,442,-176,22,60,4,'#2b4a66');
  /* 전조등 */
  dot(c,548,-58,9,'#ffe9a8');
  /* 바퀴 */
  [[110,-30],[440,-30]].forEach(function(p){dot(c,p[0],p[1],36,'#1d2228');dot(c,p[0],p[1],16,'#8e9aa8');var a=t*4;for(var i=0;i<4;i++){c.strokeStyle='#5d6876';c.lineWidth=4;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[0]+Math.cos(a+i*1.57)*14,p[1]+Math.sin(a+i*1.57)*14);c.stroke()}});
  /* 배기구 */
  rr(c,-24,-46,34,12,5,'#7a8592');
  c.restore();
  /* 물방울: 배기구 끝에서 떨어짐 */
  var ex=x-22*s,ey=y-36*s;
  for(var i=0;i<5;i++){var p=(t*.55+i/5)%1,dy=p*p*(36*s+4);c.globalAlpha=p<.9?1:(1-p)*10;
    c.fillStyle='#8fd3ff';c.beginPath();var r=5*s*.8;c.moveTo(ex,ey+dy-r*1.6);c.quadraticCurveTo(ex+r,ey+dy,ex,ey+dy+r);c.quadraticCurveTo(ex-r,ey+dy,ex,ey+dy-r*1.6);c.fill()}
  c.globalAlpha=1;
  c.fillStyle='rgba(143,211,255,.35)';c.beginPath();c.ellipse(ex,y+2,30*s*(.8+.2*Math.sin(t)),5*s,0,0,6.2832);c.fill();
  if(lab){tag(c,'수소 탱크',x+290*s,y-262*s,'#f5f5f7',24);tag(c,'배기구 · 물방울',ex+10,y+52,'#8fd3ff',24)}
}

/* 도입 · 수소 버스 (멈춰 선 버스, 배기구에서 물방울) */
(function(){
  var cv=$('#busCv');if(!cv)return;var W=1180,H=760,c=hiDPI(cv,W,H),rf=0,t0=0;
  function draw(t){
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1b2d44');g.addColorStop(1,'#0d1622');c.fillStyle=g;c.fillRect(0,0,W,H);
    for(var b=0;b<9;b++){var bh=120+hsh(b,1)*200;rr(c,b*140-20,560-bh,120,bh,4,'rgba(255,255,255,.05)')}
    rr(c,0,600,W,160,0,'#2a2f36');for(var k=0;k<7;k++)rr(c,k*190+((t*0)%190),672,110,10,4,'rgba(255,255,255,.35)');
    /* 공기 속 산소 분자, 탱크 근처 수소 분자 */
    for(var i=0;i<6;i++){var a=t*.3+i,ox=180+i*150+Math.sin(a)*20,oy=92+hsh(i,3)*66+Math.cos(a*1.3)*10;RX3.drawMol(c,i%2?'O2':'H2',ox,oy,1.1,Math.sin(a)*.6)}
    bus(c,230,600,1.45,t,true);
    label(c,'입자는 크게 그린 모형',W-24,740,'#7f93a8',22,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(1);reg('sc-bus',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 표지 모션: 저녁 도시를 지나는 수소 버스, 주변에 떠다니는 수소·산소 분자, 배기구의 물방울 (재배열 장면은 넣지 않는다) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a1424');g.addColorStop(.6,'#1d2c46');g.addColorStop(1,'#2a2030');c.fillStyle=g;c.fillRect(0,0,W,H);
  var gl=c.createRadialGradient(1480,420,40,1480,420,620);gl.addColorStop(0,'rgba(80,200,150,.16)');gl.addColorStop(1,'rgba(80,200,150,0)');c.fillStyle=gl;c.fillRect(800,0,1120,1080);
  for(var b=0;b<16;b++){var bh=160+hsh(b,2)*300,bx=b*126-30;rr(c,bx,720-bh,110,bh,4,'rgba(255,255,255,.045)');for(var w=0;w<6;w++)if(hsh(b,w+5)>.55)rr(c,bx+16+(w%2)*46,720-bh+24+Math.floor(w/2)*46,30,26,3,'rgba(255,214,120,.16)')}
  rr(c,0,720,W,360,0,'#1a1d22');for(var k=0;k<12;k++){var lx=((k*200-t*60)%2400+2400)%2400-200;rr(c,lx,738,120,8,4,'rgba(255,255,255,.22)')}
  for(var i=0;i<10;i++){var a=t*.25+i*1.7,mx=1000+(i%5)*190+Math.sin(a)*30,my=140+Math.floor(i/5)*120+hsh(i,4)*60+Math.cos(a*1.2)*16;RX3.drawMol(c,i%3===0?'O2':'H2',mx,my,1.45,Math.sin(a)*.7)}
  bus(c,1140,715,1.32,t,false);
  sparkles(c,W,H,t,40,'#cfe6ff',.3);
};

/* 정리 카드 */
var EQL=['H2','O2'],EQR=['H2O'];
END=[
  /* ① 수소 분자 2개 + 산소 분자 1개 → 결합이 끊어짐 → 물 분자 2개 (같은 원자가 자리만 바꾼다) */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');
    var p=t%9,A=[ ['H',150,90],['H',176,90],['H',150,210],['H',176,210],['O',122,150],['O',162,150] ];
    var M=[ ['H',140,70],['H',210,80],['H',140,230],['H',210,220],['O',90,150],['O',250,150] ];
    var E=[ ['H',318,104],['H',318,230],['H',362,104],['H',362,230],['O',340,86],['O',340,212] ];
    var u1=sm((p-1.5)/1.5),u2=sm((p-3.6)/1.8),pos=A.map(function(a,i){var x=a[1]+(M[i][1]-a[1])*u1,y=a[2]+(M[i][2]-a[2])*u1;x+=(E[i][1]-M[i][1])*u2;y+=(E[i][2]-M[i][2])*u2;return [a[0],x,y]});
    pos.filter(function(q){return q[0]==='O'}).forEach(function(q){RX3.atom(c,q[1],q[2],'O',1.05)});pos.filter(function(q){return q[0]==='H'}).forEach(function(q){RX3.atom(c,q[1],q[2],'H',1.05)});
    label(c,p<1.5?'반응 전':p<3.6?'결합이 끊어져요':p<5.5?'원자가 다시 결합해요':'반응 후',w/2,40,'#ffd60a',24);
    label(c,'원자의 종류와 수는 그대로',w/2,284,'#f5f5f7',22)},
  /* ② 3단계가 한 줄씩 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var p=t%10;
    c.globalAlpha=sm(p/.6);label(c,'수소 + 산소 → 물',w/2,80,'#cfe6ff',30);
    c.globalAlpha=sm((p-2)/.6);RX3.drawEq(c,EQL,EQR,[1,1,1],w/2-RX3.eqW(c,EQL,EQR,[1,1,1],34)/2,160,34,'#f5f5f7');
    c.globalAlpha=sm((p-4)/.6);RX3.drawEq(c,EQL,EQR,[2,1,2],w/2-RX3.eqW(c,EQL,EQR,[2,1,2],34)/2,240,34,'#ffd60a');
    c.globalAlpha=1},
  /* ③ 첨자에는 자물쇠, 계수만 2 ↔ 3 으로 오르내린다 (계수 1은 쓰지 않으므로 2부터) */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');
    var k=2+Math.floor((t*.8)%2),jump=Math.abs(Math.sin(t*2.5))*10;
    var fw=RX3.fmlW(c,'H2O',64),hw=RX3.fmlW(c,'H',64),x0=w/2-fw/2+26;
    label(c,String(k),x0-34,150-jump,'#ffd60a',64,'center',800);
    RX3.fml(c,'H2O',x0,150,64,'#f5f5f7','left');
    RX3.lockIcon(c,x0+hw+12,72,1.3,'#ff9f0a');
    label(c,'계수',x0-34,204,'#ffd60a',22);label(c,'첨자',x0+hw+12,204,'#ff9f0a',22);
    label(c,'H₂O₂ 로 바꾸면 과산화 수소',w/2,262,'#ff9a8a',22)}
];
}catch(e){console.error(e)}
runScenes();
