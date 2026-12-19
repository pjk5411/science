/* 물질의 상태 변화 4차시 「상태 변화의 종류」 · 장면 그림과 실험 연결
   실험: st4-core.js 의 ST4.createMap (상태 변화 지도) · ST4.createSort (사례 분류). 개념 장면은 ST3.stateCloud (3차시와 같은 입자 모형)
   과학 약속: 상태가 변해도 입자의 종류·수(36개)·크기·색은 그대로, 달라지는 것은 거리·배열·움직임. 세 상태 모형은 평균 빠르기가 같다(같은 온도).
   변화 이름은 놓은 뒤·정답 보기 뒤에만. 도입 그림에는 수증기·액화라는 답을 그리지 않는다. 크기·듬성함은 과장(화면에 밝힘). 분자라는 말은 쓰지 않는다.
   이 차시에서 다루지 않음: 질량·부피 변화와 물의 예외(5차시), 열 출입·온도 곡선(6·7차시), 분자.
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
bindLab('sc-map','#mapCv','#mapLog','#mapRe',function(){return ST4.createMap()});
bindLab('sc-sort','#sortCv','#sortLog','#sortRe',function(){return ST4.createSort()});
}catch(e){console.error(e)}

try{
var TAU2=6.2832;
function cl2(v,a,b){return Math.max(a,Math.min(b,v))}
function rnd(i,k){var x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)}

/* ---------- 도입 · 뜨거운 국물 앞의 안경 (김이 서림) · 답(수증기·액화)은 그리지 않음 ---------- */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0,fog=0,lastT=0;
  function bowl(x,y,t){
    c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(x,y+120,190,20,0,0,TAU2);c.fill();
    var g=c.createLinearGradient(0,y,0,y+120);g.addColorStop(0,'#f1e6d2');g.addColorStop(1,'#c7b394');
    c.fillStyle=g;c.beginPath();c.moveTo(x-180,y);c.quadraticCurveTo(x-170,y+130,x,y+130);c.quadraticCurveTo(x+170,y+130,x+180,y);c.closePath();c.fill();
    c.fillStyle='#c0562f';c.beginPath();c.ellipse(x,y,180,26,0,0,TAU2);c.fill();
    c.fillStyle='rgba(255,210,150,.5)';c.beginPath();c.ellipse(x-30,y-4,90,10,0,0,TAU2);c.fill();
    /* 김이 올라감 */
    for(var i=0;i<7;i++){var u=((t*.22+i*.143)%1),xx=x-90+i*30+Math.sin(t*1.4+i)*16+u*70,yy=y-14-u*260,r=14+u*34;
      c.fillStyle='rgba(255,255,255,'+(.34*(1-u))+')';c.beginPath();c.arc(xx,yy,r,0,TAU2);c.fill()}
  }
  function glasses(x,y,f,drops){
    c.save();c.translate(x,y);
    var LX=[-190,190],RX=140,RY=108;
    c.strokeStyle='#d8dde6';c.lineWidth=11;c.lineJoin='round';c.lineCap='round';
    c.beginPath();c.moveTo(-LX[1]+RX-6,-6);c.quadraticCurveTo(0,-40,LX[1]-RX+6,-6);c.stroke();
    [-1,1].forEach(function(sd){c.beginPath();c.moveTo(sd*(LX[1]+RX-4),-20);c.lineTo(sd*(LX[1]+RX+70),-52);c.stroke()});
    LX.forEach(function(lx,li){
      c.fillStyle='rgba(190,225,250,.20)';c.beginPath();c.ellipse(lx,60,RX,RY,0,0,TAU2);c.fill();
      if(f>0){c.save();c.beginPath();c.ellipse(lx,60,RX-2,RY-2,0,0,TAU2);c.clip();
        c.fillStyle='rgba(240,246,252,'+(.84*f)+')';c.fillRect(lx-RX-10,-60,2*RX+20,240);
        if(drops){for(var i=0;i<42;i++){var dx=lx+(rnd(i,li+1)-.5)*2*(RX-14),dy=60+(rnd(i,li+5)-.5)*2*(RY-14),rr0=3+rnd(i,li+9)*5;c.fillStyle='rgba(120,180,235,'+(.7*f)+')';c.beginPath();c.arc(dx,dy,rr0,0,TAU2);c.fill();c.fillStyle='rgba(255,255,255,'+(.8*f)+')';c.beginPath();c.arc(dx-rr0*.3,dy-rr0*.3,rr0*.35,0,TAU2);c.fill()}}
        c.restore()}
      c.strokeStyle='#d8dde6';c.lineWidth=11;c.beginPath();c.ellipse(lx,60,RX,RY,0,0,TAU2);c.stroke()});
    c.restore()}
  function draw(t){var dt=Math.min(.1,Math.max(0,t-lastT));lastT=t;now=t;
    if(st>=1)fog=Math.min(1,fog+dt*.35);else fog=0;
    c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#16202e');g.addColorStop(1,'#0d1520');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.fillStyle='#232b39';c.fillRect(0,650,W,110);
    bowl(230,500,t);
    glasses(710,300,fog,st>=2);
    if(st>=2)tag(c,'아주 작은 물방울(액체)',710,500,'#cfeaff',26);
    if(st>=3)tag(c,'이 물방울은 어디에서 왔을까?',640,700,'#ffd60a',28);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;lastT=0;fog=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* ---------- 개념 · 세 상태와 다섯 가지 이름 (단계마다 화살표가 나옴) ---------- */
(function(){
  var cv=$('#concCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,lt=0,st=0,M=null;
  var BX=[{x:30,k:'solid',n:'고체',col:'#9fd3ff'},{x:425,k:'liquid',n:'액체',col:'#ffd60a'},{x:820,k:'gas',n:'기체',col:'#7cf29a'}],BW=270,BY=150,BH=310;
  function make(){M=BX.map(function(b){var m=ST3.stateCloud({x0:b.x+8,y0:BY+8,x1:b.x+BW-8,y1:BY+BH-8},b.k);m.track();return m})}
  make();
  function ar(x1,y,x2,col,nm,up,pulse){
    arrow(c,x1,y,x2,y,col,6);
    label(c,nm,(x1+x2)/2,y+(up?-18:42),col,32,'center',900)}
  function draw(){c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    BX.forEach(function(b,i){
      c.fillStyle='rgba(150,170,190,.07)';rr(c,b.x,BY,BW,BH,14);c.fill();
      if(b.k==='liquid'){c.fillStyle='rgba(70,150,230,.16)';c.fillRect(b.x+4,M[i].top,BW-8,BY+BH-4-M[i].top)}
      M[i].draw(c);
      c.strokeStyle='rgba(220,235,255,.85)';c.lineWidth=6;c.beginPath();c.moveTo(b.x,BY-6);c.lineTo(b.x,BY+BH);c.lineTo(b.x+BW,BY+BH);c.lineTo(b.x+BW,BY-6);c.stroke();
      label(c,b.n,b.x+BW/2,BY-28,b.col,38,'center',900)});
    if(st>=1){ar(BX[0].x+BW+14,250,BX[1].x-14,'#ffd60a','융해',true);ar(BX[1].x-14,370,BX[0].x+BW+14,'#8fd3ff','응고',false)}
    if(st>=2){ar(BX[1].x+BW+14,250,BX[2].x-14,'#ffd60a','기화',true);ar(BX[2].x-14,370,BX[1].x+BW+14,'#8fd3ff','액화',false)}
    if(st>=3){
      var x1=BX[0].x+BW/2,x2=BX[2].x+BW/2,y0=BY+BH+16;
      c.strokeStyle='#e5b8ff';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x1,y0);c.bezierCurveTo(x1,y0+190,x2,y0+190,x2,y0);c.stroke();
      c.fillStyle='#e5b8ff';c.beginPath();c.moveTo(x2,y0-2);c.lineTo(x2-13,y0+18);c.lineTo(x2+13,y0+18);c.fill();
      c.beginPath();c.moveTo(x1,y0-2);c.lineTo(x1-13,y0+18);c.lineTo(x1+13,y0+18);c.fill();
      label(c,'승화',(x1+x2)/2,y0+200,'#e5b8ff',36,'center',900);
      label(c,'(액체를 거치지 않고 두 방향 모두)',(x1+x2)/2,y0+244,'#e5b8ff',24,'center',700)}
    if(st>=4)tag(c,'입자 36개 · 크기와 색은 모두 같아요',560,62,'#7cf29a',28);
    label(c,'입자 크기와 기체의 듬성한 정도는 과장했어요',W-20,H-12,'rgba(255,255,255,.5)',18,'right',600)}
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;for(var i=0;i<3;i++)M[i].step(dt);draw();rf=requestAnimationFrame(lp)}
  draw();reg('sc-conc',{enter:function(){lt=0;make();cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw()}});
})();

/* ---------- 표지: 차가운 물 컵 겉면에 물방울이 맺힘 (이름·답 없음) ---------- */
var DR=[];for(var di=0;di<46;di++)DR.push({u:rnd(di,1),v:rnd(di,2),r:7+rnd(di,3)*9,per:9+rnd(di,4)*8,off:rnd(di,5)*20,sl:60+rnd(di,6)*90});
function coldGlass(c,x,y,sc,t){
  c.save();c.translate(x,y);c.scale(sc,sc);
  var TW=200,BW=150,CH=470,TOP=20;
  c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(0,CH+12,BW+34,18,0,0,TAU2);c.fill();
  /* 물 */
  var wy=TOP+90,g=c.createLinearGradient(0,wy,0,CH);g.addColorStop(0,'rgba(120,190,240,.85)');g.addColorStop(1,'rgba(60,130,200,.92)');
  c.fillStyle=g;c.beginPath();c.moveTo(-TW+(TW-BW)*(wy-TOP)/(CH-TOP)+8,wy);c.lineTo(TW-(TW-BW)*(wy-TOP)/(CH-TOP)-8,wy);c.lineTo(BW-8,CH-6);c.lineTo(-BW+8,CH-6);c.closePath();c.fill();
  c.fillStyle='rgba(220,240,255,.7)';c.beginPath();c.ellipse(0,wy,TW-(TW-BW)*(wy-TOP)/(CH-TOP)-8,9,0,0,TAU2);c.fill();
  /* 유리 */
  c.fillStyle='rgba(200,225,245,.10)';c.beginPath();c.moveTo(-TW,TOP);c.lineTo(-BW,CH);c.lineTo(BW,CH);c.lineTo(TW,TOP);c.closePath();c.fill();
  c.strokeStyle='rgba(235,245,255,.9)';c.lineWidth=8;c.lineJoin='round';c.beginPath();c.moveTo(-TW,TOP);c.lineTo(-BW,CH);c.lineTo(BW,CH);c.lineTo(TW,TOP);c.stroke();
  /* 겉면 물방울: 하나씩 생겨 커지다가 흘러내림 */
  DR.forEach(function(d){
    var p=((t+d.off)%d.per)/d.per; if(p>.97)return;
    var grow=Math.min(1,p/.55),slide=p>.62?(p-.62)/.35:0,yy=TOP+30+d.v*(CH-TOP-70)+slide*d.sl*(slide)*1.2,half=TW-(TW-BW)*((yy-TOP)/(CH-TOP))-18,xx=(d.u*2-1)*half;
    if(yy>CH-10)return;var r=d.r*grow*(slide>0?1-slide*.35:1);if(r<1)return;
    var a0=Math.min(1,grow*1.4);
    c.fillStyle='rgba(20,40,70,'+(.28*a0)+')';c.beginPath();c.ellipse(xx+r*.12,yy+r*.22,r*.8,r*1.0,0,0,TAU2);c.fill();
    c.fillStyle='rgba(215,238,252,'+(.5*a0)+')';c.beginPath();c.moveTo(xx,yy-r*1.25);c.quadraticCurveTo(xx+r*1.0,yy+r*.2,xx,yy+r*.95);c.quadraticCurveTo(xx-r*1.0,yy+r*.2,xx,yy-r*1.25);c.fill();
    c.strokeStyle='rgba(255,255,255,'+(.55*a0)+')';c.lineWidth=1.4;c.stroke();
    c.fillStyle='rgba(255,255,255,'+(.9*a0)+')';c.beginPath();c.arc(xx-r*.3,yy-r*.1,r*.22,0,TAU2);c.fill()});
  c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=5;c.beginPath();c.moveTo(-TW+30,TOP+40);c.lineTo(-BW+22,CH-50);c.stroke();
  c.restore();
}
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#101a28');g.addColorStop(1,'#1e2c40');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.fillStyle='#252e3d';c.fillRect(0,880,W,200);
  coldGlass(c,1380,270,1.5,t);
  var sh=c.createLinearGradient(0,0,W*.62,0);sh.addColorStop(0,'rgba(8,12,20,.78)');sh.addColorStop(1,'rgba(8,12,20,0)');c.fillStyle=sh;c.fillRect(0,0,W*.62,H);
};

/* ---------- 정리 카드 ---------- */
var EP=[null,null],ET4=[0,0],ECY=[0,0];
var ELIQ=['solid','liquid','gas','liquid'],NM_K={solid:'고체',liquid:'액체',gas:'기체'};
function endCloud(i,w,h){if(!EP[i]){EP[i]=ST4.phaseCloud({x0:12,y0:62,x1:w-12,y1:h-10},'solid');ECY[i]=0}return EP[i]}
function endDt(i,t){var dt=Math.min(.05,Math.max(0,t-ET4[i]));ET4[i]=t;return dt}
END=[
 /* 카드 1 : 다섯 가지 이름 */
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');
   var ys=h*.40,nw=w*.22,xs=[w*.04,w*.39,w*.74],nm=['고체','액체','기체'],cols=['#9fd3ff','#ffd60a','#7cf29a'];
   xs.forEach(function(x,i){rr(c,x,ys-nw*.42,nw,nw*.84,16,'rgba(255,255,255,.08)');c.strokeStyle=cols[i];c.lineWidth=4;rr(c,x,ys-nw*.42,nw,nw*.84,16);c.stroke();label(c,nm[i],x+nw/2,ys+12,cols[i],Math.round(w*.05),'center',900)});
   var pu=.5+.5*Math.sin(t*3);
   function ar2(xa,xb,y,col,nmx,up){c.globalAlpha=.6+.4*pu;arrow(c,xa,y,xb,y,col,5);c.globalAlpha=1;label(c,nmx,(xa+xb)/2,y+(up?-12:32),col,Math.round(w*.04),'center',900)}
   ar2(xs[0]+nw+6,xs[1]-6,ys-22,'#ffd60a','융해',true);ar2(xs[1]-6,xs[0]+nw+6,ys+30,'#8fd3ff','응고',false);
   ar2(xs[1]+nw+6,xs[2]-6,ys-22,'#ffd60a','기화',true);ar2(xs[2]-6,xs[1]+nw+6,ys+30,'#8fd3ff','액화',false);
   var x1=xs[0]+nw/2,x2=xs[2]+nw/2,y0=ys+nw*.42+10;
   c.strokeStyle='#e5b8ff';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x1,y0);c.bezierCurveTo(x1,y0+h*.22,x2,y0+h*.22,x2,y0);c.stroke();
   label(c,'승화 (두 방향)',(x1+x2)/2,y0+h*.29,'#e5b8ff',Math.round(w*.045),'center',900)},
 /* 카드 2 : 입자는 그대로, 상태가 이어서 바뀜 */
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var m=endCloud(0,w,h);
   var ph=Math.floor(t/3.6)%4,k=ELIQ[ph];m.setState(k);m.step(endDt(0,t));m.draw(c);
   c.strokeStyle='rgba(220,235,255,.7)';c.lineWidth=4;c.beginPath();c.moveTo(12,58);c.lineTo(12,h-6);c.lineTo(w-12,h-6);c.lineTo(w-12,58);c.stroke();
   label(c,NM_K[k],w*.2,36,k==='solid'?'#9fd3ff':k==='liquid'?'#ffd60a':'#7cf29a',Math.round(w*.05),'center',900);
   label(c,'입자 '+m.count()+'개 그대로',w*.72,36,'#7cf29a',Math.round(w*.045),'center',900)},
 /* 카드 3 : 승화 (액체를 거치지 않음) */
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var m=endCloud(1,w,h);
   var ph=Math.floor(t/4.2)%2,k=ph?'gas':'solid';m.setState(k);m.step(endDt(1,t));m.draw(c);
   c.strokeStyle='rgba(220,235,255,.7)';c.lineWidth=4;c.beginPath();c.moveTo(12,58);c.lineTo(12,h-6);c.lineTo(w-12,h-6);c.lineTo(w-12,58);c.stroke();
   label(c,'승화 · '+(ph?'기체 → 고체':'고체 → 기체'),w*.5,36,'#e5b8ff',Math.round(w*.05),'center',900)}
];
window.END_ENTER=function(){EP=[null,null];ET4=[0,0]};
}catch(e){console.error(e)}
runScenes();
