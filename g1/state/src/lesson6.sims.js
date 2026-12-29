/* 물질의 상태 변화 6차시 「열 흡수」 · 장면 그림과 실험 연결
   실험: st6-core.js 의 ST6.createHeat (얼음 중탕) · ST6.createCurve (가열 곡선 읽기). 개념·정리는 ST3.stateCloud · ST4.phaseCloud · ST6.curveCloud
   과학 약속: 입자는 36개 그대로. 열을 흡수하는 변화(융해·기화·고체→기체 승화) 동안 받은 열은 배열을 바꾸는 데 쓰여 온도가 일정하다. 다 변하면 온도가 다시 오른다.
   같은 온도에서 입자의 평균 빠르기는 같다 → 녹는 동안 「움직일 수 있는 범위」만 늘어난다(지도서의 「0 °C 물이 더 활발」 문장은 쓰지 않음).
   결과(온도 숫자·그래프)는 컵을 물에 넣은 뒤에만. 도입·표지에는 온도 숫자·그래프·열 쓰임 표시를 그리지 않는다. 과장은 화면에 밝힌다. 분자·비열·열량 계산·녹는점·끓는점 용어는 쓰지 않는다.
   이 차시에서 다루지 않음: 열 방출·응고·냉각 곡선·주위 온도 변화(7차시), 열 이용 사례(8차시).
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
bindLab('sc-heat','#heatCv','#heatLog','#heatRe',function(){return ST6.createHeat()});
bindLab('sc-curve','#curveCv','#curveLog','#curveRe',function(){return ST6.createCurve()});
}catch(e){console.error(e)}

try{
var TAU2=6.2832;
function cl6(v,a,b){return Math.max(a,Math.min(b,v))}
/* 불꽃 (아래가 불 쪽) */
function flame6(c,x,y,s,t){
  for(var i=0;i<3;i++){var big=i===1,w=(big?1:.62)*s,h=(big?2.0:1.4)*s*(1+.12*Math.sin(t*9+i*2.1)),fx=x+(i-1)*s*.62+Math.sin(t*5+i)*s*.05;
    c.fillStyle=big?'#ff9f0a':'#ff6a1a';c.beginPath();c.moveTo(fx-w*.5,y);c.quadraticCurveTo(fx-w*.6,y-h*.55,fx+Math.sin(t*7+i)*s*.1,y-h);c.quadraticCurveTo(fx+w*.6,y-h*.55,fx+w*.5,y);c.closePath();c.fill();
    c.fillStyle='#ffe27a';c.beginPath();c.moveTo(fx-w*.26,y);c.quadraticCurveTo(fx-w*.3,y-h*.35,fx,y-h*.62);c.quadraticCurveTo(fx+w*.3,y-h*.35,fx+w*.26,y);c.closePath();c.fill()}
}
function burner6(c,x,y,s){c.fillStyle='#2d3440';rr(c,x-s*1.6,y,s*3.2,s*.5,8);c.fill();c.fillStyle='#4a5260';rr(c,x-s*1.2,y-s*.18,s*2.4,s*.26,6);c.fill();
  c.fillStyle='#3a4250';c.fillRect(x-s*.12,y+s*.5,s*.24,s*.5)}
/* 국자 (림 중심 x,y) · u: 녹은 정도 0~1 · mode: 'sugar' | 'ice' */
function ladle6(c,x,y,s,u,mode,t){
  var rx=150*s,ry=64*s,i;
  /* 손잡이 */
  c.strokeStyle='#8a929e';c.lineWidth=16*s;c.lineCap='round';c.beginPath();c.moveTo(x+rx*.82,y+2*s);c.lineTo(x+rx*2.5,y-rx*.9);c.stroke();
  c.strokeStyle='#5a3d28';c.lineWidth=22*s;c.beginPath();c.moveTo(x+rx*2.0,y-rx*.62);c.lineTo(x+rx*2.85,y-rx*1.06);c.stroke();
  c.save();c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI,false);c.closePath();c.clip();
  var g=c.createLinearGradient(0,y,0,y+ry);g.addColorStop(0,'#c9d1db');g.addColorStop(1,'#7d8795');c.fillStyle=g;c.fillRect(x-rx,y,rx*2,ry);
  var hl=ry*.5*u;
  if(mode==='sugar'){
    if(hl>1){c.fillStyle='rgba(222,150,50,.92)';c.fillRect(x-rx,y+ry-hl,rx*2,hl+2);c.fillStyle='rgba(255,215,130,.5)';c.fillRect(x-rx,y+ry-hl,rx*2,3*s)}
    for(i=0;i<30;i++){var gx=x+((((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*100))/100-.5)*rx*1.5,mound=1-Math.abs(gx-x)/(rx*.85),gy=y+ry*.86-((((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*100))/100)*ry*.55*Math.max(.1,mound)-hl*.2,th=(((i*29)%100)/100)*.78,sc=1-cl6((u-th)/.18,0,1);
      if(sc<=.02)continue;var z=13*s*sc;c.fillStyle='#fffdf5';rr(c,gx-z/2,gy-z/2,z,z,z*.25);c.fill();c.strokeStyle='rgba(190,175,140,.9)';c.lineWidth=1.5;rr(c,gx-z/2,gy-z/2,z,z,z*.25);c.stroke()}
  }else{
    if(hl>1){c.fillStyle='rgba(110,180,240,.7)';c.fillRect(x-rx,y+ry-hl*1.4,rx*2,hl*1.4+2)}
    var iz=118*s*Math.cbrt(Math.max(.02,1-u));if(u<.98){var ig=c.createLinearGradient(x-iz/2,y,x+iz/2,y+ry);ig.addColorStop(0,'#ffffff');ig.addColorStop(1,'#b3d9f2');c.fillStyle=ig;rr(c,x-iz/2,y+ry*.9-iz*.8-hl*.3,iz,iz*.8,iz*.14);c.fill();c.strokeStyle='rgba(110,160,200,.8)';c.lineWidth=2;rr(c,x-iz/2,y+ry*.9-iz*.8-hl*.3,iz,iz*.8,iz*.14);c.stroke()}
  }
  c.restore();
  c.strokeStyle='#e2e8f0';c.lineWidth=7*s;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI,false);c.stroke();
  c.strokeStyle='#f4f7fb';c.lineWidth=5*s;c.beginPath();c.moveTo(x-rx,y);c.lineTo(x+rx,y);c.stroke();
}
function melt6(t,per,hold){var u=(t%(per+hold))/per;return cl6(u,0,1)}

/* ---------- 도입 · 달고나 국자 (온도 숫자·그래프 없음) ---------- */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function draw(t){now=t;c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#16202e');g.addColorStop(1,'#0d1520');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.fillStyle='#232b39';c.fillRect(0,722,W,60);
    var ice=st>=4,u=st<2?0:melt6(t,13,3.5);
    flame6(c,440,698,34,t);burner6(c,440,698,50);
    ladle6(c,440,520,1.06,u,ice?'ice':'sugar',t);
    if(st>=2&&!ice)tag(c,'설탕이 녹아 액체가 돼요',520,170,'#ffd60a',32);
    if(st>=3&&!ice)tag(c,'가열하는 동안 열은 어떻게 쓰일까?',520,236,'#7cf29a',30);
    if(ice)tag(c,'얼음을 가열하면 온도는?',520,200,'#ffd60a',34);
    label(c,'시간은 빠르게 보여 줘요',W-20,H-14,'rgba(255,255,255,.55)',20,'right',600);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* ---------- 개념 · 열 흡수 · 배열 · 가열 곡선 ---------- */
(function(){
  var cv=$('#concCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,lt=0,st=0,t=0,M=null;
  var BX=[{x:40,k:'solid',n:'고체',col:'#9fd3ff'},{x:410,k:'liquid',n:'액체',col:'#ffd60a'},{x:780,k:'gas',n:'기체',col:'#7cf29a'}],BW=300,BY=84,BH=250;
  var CC=ST6.curveCloud({x0:100,y0:470,w:860,h:180});
  function make(){M=BX.map(function(b){return ST3.stateCloud({x0:b.x+8,y0:BY+8,x1:b.x+BW-8,y1:BY+BH-8},b.k)})}
  make();
  function frame(x,w,nm,col){c.strokeStyle='rgba(220,235,255,.85)';c.lineWidth=6;c.beginPath();c.moveTo(x,BY-6);c.lineTo(x,BY+BH);c.lineTo(x+w,BY+BH);c.lineTo(x+w,BY-6);c.stroke();label(c,nm,x+w/2,BY-26,col,38,'center',900)}
  function heatArrow(x0,x1,y,nm,col){arrow(c,x0,y,x1,y,'#ff9f0a',8);label(c,nm,(x0+x1)/2,y-22,col||'#ff9f0a',27,'center',900);label(c,'열 흡수',(x0+x1)/2,y+44,'#ff9f0a',27,'center',900)}
  function draw(){c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    BX.forEach(function(b,i){c.fillStyle='rgba(150,170,190,.07)';rr(c,b.x,BY,BW,BH,14);c.fill();
      if(b.k==='liquid'){c.fillStyle='rgba(70,150,230,.16)';c.fillRect(b.x+4,M[i].top,BW-8,BY+BH-4-M[i].top)}
      M[i].draw(c);frame(b.x,BW,b.n,b.col)});
    if(st<=2){heatArrow(BX[0].x+BW+8,BX[1].x-8,BY+BH/2,'융해');heatArrow(BX[1].x+BW+8,BX[2].x-8,BY+BH/2,'기화')}
    if(st===1){label(c,'고체에서 기체로 바로 변하는 승화도 열을 흡수해요',W/2,400,'#ff9f0a',32,'center',900);label(c,'열을 흡수하는 변화 : 융해 · 기화 · 고체→기체 승화',W/2,460,'#e8eef6',30,'center',800)}
    if(st===2){[['규칙적 배열','#9fd3ff'],['불규칙한 배열','#ffd60a'],['매우 불규칙한 배열','#7cf29a']].forEach(function(q,i){label(c,q[0],BX[i].x+BW/2,BY+BH+44,q[1],26,'center',900)});
      label(c,'열을 흡수하면 배열이 불규칙해지고 움직일 수 있는 범위가 늘어요',W/2,470,'#bf5af2',30,'center',900);label(c,'입자의 수·크기는 그대로예요 (36개)',W/2,520,'#e8eef6',26,'center',700)}
    if(st>=3){var ds=(t%9)/9;label(c,'가열 곡선 : 가열 시간에 따른 온도를 나타낸 그래프',W/2,404,'#e8eef6',26,'center',800);
      label(c,'온도',100,452,'#aeb8c6',20,'left',700);label(c,'가열 시간',970,690,'#aeb8c6',20,'right',700);
      var seg=CC.draw(c,st===3?null:ds,{labels:true,hi:st===3?[1,3]:[0,2,4],fs:24});
      if(st===3){label(c,'열을 받는데도 온도가 일정한 구간',W/2,740,'#ffd60a',27,'center',900)}
      else{label(c,'모두 변한 뒤에는 온도가 다시 올라가요',W/2,740,'#7cf29a',27,'center',900)}}
    if(st<3)label(c,'입자 크기·기체의 듬성한 정도는 과장했어요',W-20,H-12,'rgba(255,255,255,.5)',17,'right',600)}
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;t+=dt;M.forEach(function(m){m.step(dt)});draw();rf=requestAnimationFrame(lp)}
  draw();reg('sc-conc',{enter:function(){lt=0;make();cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw()}});
})();

/* ---------- 표지: 달고나 국자 위에서 설탕이 녹음 (숫자·그래프·온도계 없음) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#101a28');g.addColorStop(1,'#1e2c40');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.fillStyle='#252e3d';c.fillRect(0,720,W,360);
  var u=melt6(t,11,2.5);
  flame6(c,1330,700,58,t);burner6(c,1330,700,84);
  ladle6(c,1330,410,1.75,u,'sugar',t);
  var sh=c.createLinearGradient(0,0,W*.62,0);sh.addColorStop(0,'rgba(8,12,20,.78)');sh.addColorStop(1,'rgba(8,12,20,0)');c.fillStyle=sh;c.fillRect(0,0,W*.62,H);
};

/* ---------- 정리 카드 ---------- */
var EP=[null,null,null],ET4=[0,0,0];
function endCloud(i,w,h,sp){if(!EP[i]){EP[i]=ST4.phaseCloud({x0:12,y0:62,x1:w-12,y1:h-10,sp:sp},'solid')}return EP[i]}
function endDt(i,t){var dt=Math.min(.05,Math.max(0,t-ET4[i]));ET4[i]=t;return dt}
var KN={solid:'고체',liquid:'액체',gas:'기체'};
function endBox(c,w,h){c.strokeStyle='rgba(220,235,255,.7)';c.lineWidth=4;c.beginPath();c.moveTo(12,58);c.lineTo(12,h-6);c.lineTo(w-12,h-6);c.lineTo(w-12,58);c.stroke()}
var ECC=null;
END=[
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var m=endCloud(0,w,h);
   var ph=Math.floor(t/3.6)%3,k=['solid','liquid','gas'][ph];m.setState(k);m.step(endDt(0,t));m.draw(c);endBox(c,w,h);
   label(c,KN[k],w*.2,36,k==='solid'?'#9fd3ff':k==='liquid'?'#ffd60a':'#7cf29a',Math.round(w*.05),'center',900);
   if(ph>0){var a=.55+.45*Math.sin(t*4);c.globalAlpha=a;label(c,'열 흡수 ▶',w*.66,36,'#ff9f0a',Math.round(w*.05),'center',900);c.globalAlpha=1}
   else label(c,'열을 받으면?',w*.66,36,'#ff9f0a',Math.round(w*.045),'center',900)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var m=endCloud(1,w,h);
   var ph=Math.floor(t/4.2)%2,k=ph?'liquid':'solid';m.setState(k);m.step(endDt(1,t));m.draw(c);endBox(c,w,h);
   /* 온도 막대는 변하지 않음 */
   c.fillStyle='rgba(255,255,255,.14)';rr(c,w-70,70,26,h-130,12);c.fill();c.fillStyle='#ff9f0a';rr(c,w-70,70+(h-130)*.45,26,(h-130)*.55,12);c.fill();
   label(c,'온도',w-57,h-40,'#ff9f0a',Math.round(w*.032),'center',900);
   label(c,'온도 일정 · 배열은 불규칙하게',w*.46,36,'#ffd60a',Math.round(w*.04),'center',900)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');if(!ECC)ECC=ST6.curveCloud({x0:40,y0:96,w:w-110,h:h-190});
   var u=(t%8)/8,seg=ECC.draw(c,u,{labels:true,hi:[0,2,4],fs:Math.round(w*.04)});
   label(c,'다 변하면 온도가 다시 ▲',w*.5,36,'#7cf29a',Math.round(w*.045),'center',900);
   label(c,'온도',24,h-16,'#aeb8c6',Math.round(w*.028),'left',700);label(c,'가열 시간',w-24,h-16,'#aeb8c6',Math.round(w*.028),'right',700)}
];
window.END_ENTER=function(){EP=[null,null,null];ET4=[0,0,0];ECC=null};
}catch(e){console.error(e)}
runScenes();
