/* 수권과 해수의 순환 5차시 「해수의 염류와 염분」 · 장면 그림과 실험 연결
   실험: oc5-core.js 의 OC5.createDish(증발 접시) · createBox(바닷물 한 덩이) · createLat(위도에 따른 강수량·증발량과 염분)
   과학 약속: 염류 = 해수에 녹아 있는 여러 물질, 염분 = 해수 1000 g 속 염류 총량(g, psu). 증발은 물만 빼서 염분↑,
   비·강물·녹은 빙하는 물을 더해 염분↓, 염류의 양·종류는 그대로. 위도 20~30° 는 증발량 > 강수량이라 염분이 높고, 적도는 비가 많아 그보다 낮음.
   바닷물 색은 염분과 관계없이 같은 색으로 그린다. 알갱이는 과장, 수치는 예시값. 염류마다의 양은 외우지 않음.
   표지·도입에는 염분 숫자·결과를 그리지 않는다.
   염류 비율이 어느 바다나 거의 같다는 것은 개념 장면 아래 참고 한 줄로만(선생님 결정 2026-12-20, 2022 개정 성취기준 밖).
   이 차시에서 다루지 않음: 염분비 일정 법칙을 법칙·계산으로 다루기, 해류(7차시), 우리나라 주변 바다(6차시), 이온·밀도.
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
bindLab('sc-dish','#dishCv','#dishLog','#dishRe',function(){return OC5.createDish()});
bindLab('sc-box','#boxCv','#boxLog','#boxRe',function(){return OC5.createBox()});
bindLab('sc-lat','#latCv','#latLog','#latRe',function(){return OC5.createLat()});
}catch(e){console.error(e)}

try{
var TAU5=6.2832;
/* 유리컵 (물 높이 h 비율) */
function glass5(c,x,y,w,h,f,t){c.fillStyle='rgba(210,230,250,.12)';c.fillRect(x,y,w,h);var top=y+h*(1-f);c.fillStyle='rgba(70,150,225,.75)';c.fillRect(x,top,w,y+h-top);
  c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=2.5;c.beginPath();for(var k=0;k<=w;k+=6){var yy=top+Math.sin(k*.08+t*2)*2;if(k)c.lineTo(x+k,yy);else c.moveTo(x+k,yy)}c.stroke();
  c.strokeStyle='rgba(230,240,255,.9)';c.lineWidth=4;c.beginPath();c.moveTo(x-4,y-8);c.lineTo(x,y+h);c.lineTo(x+w,y+h);c.lineTo(x+w+4,y-8);c.stroke();return top}
/* 돋보기 속: 물 입자(작은 점) 사이에 녹아 있는 알갱이 (kinds 가 여러 개면 바닷물, 하나면 소금물) */
function lens5(c,x,y,r,kinds,t){c.save();c.beginPath();c.arc(x,y,r,0,TAU5);c.clip();c.fillStyle='#1d5f9e';c.fillRect(x-r,y-r,2*r,2*r);
  for(var i=0;i<70;i++){var a=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1),b=(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1);c.fillStyle='rgba(190,225,255,.55)';c.beginPath();c.arc(x-r+a*2*r+Math.sin(t*1.5+i)*3,y-r+b*2*r+Math.cos(t*1.3+i)*3,4,0,TAU5);c.fill()}
  for(var j=0;j<14;j++){var u=(Math.abs(Math.sin((j+7)*12.9898+4.1)*43758.5453)%1),v=(Math.abs(Math.sin((j+7)*78.233+1.3)*24634.6345)%1),k=kinds[j%kinds.length];OC5.grain(c,x-r*.8+u*1.6*r+Math.sin(t+j)*4,y-r*.8+v*1.6*r+Math.cos(t*.8+j)*4,k,10)}
  c.restore();c.strokeStyle='#d6dde6';c.lineWidth=8;c.beginPath();c.arc(x,y,r,0,TAU5);c.stroke()}
/* ---------- 표지 · 바다와 염전 (숫자·결과 없음) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#16365c');g.addColorStop(.42,'#7fb3dd');g.addColorStop(.43,'#2a7cc4');g.addColorStop(1,'#071a33');c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 해 */
  var sg=c.createRadialGradient(1500,200,6,1500,200,200);sg.addColorStop(0,'rgba(255,248,220,1)');sg.addColorStop(.25,'rgba(255,220,120,.9)');sg.addColorStop(1,'rgba(255,220,120,0)');c.fillStyle=sg;c.fillRect(1300,0,400,400);
  /* 반짝이는 물결 */
  for(var j=0;j<6;j++){c.strokeStyle='rgba(255,255,255,'+(.18+.05*j)+')';c.lineWidth=3;c.beginPath();for(var x=0;x<=W;x+=14){var yy=470+j*26+Math.sin(x*.01+t*(.7+.1*j)+j)*6;if(x)c.lineTo(x,yy);else c.moveTo(x,yy)}c.stroke()}
  c.save();c.translate(0,470);sparkles(c,W,250,t,40,'#fff',3);c.restore();
  /* 바닷가 땅 (염전이 놓인 곳) */
  c.fillStyle='#8c7a5e';c.beginPath();c.moveTo(930,1080);c.lineTo(1040,575);c.quadraticCurveTo(1400,560,1920,566);c.lineTo(1920,1080);c.closePath();c.fill();
  c.fillStyle='#e8dcc0';c.beginPath();c.moveTo(930,1080);c.lineTo(1040,575);c.lineTo(1062,575);c.lineTo(956,1080);c.closePath();c.fill();
  /* 염전 (오른쪽 아래) : 바닷물을 가둔 칸에서 물이 마르며 흰 고체가 남음 */
  for(var r=0;r<2;r++)for(var k=0;k<4;k++){var x0=1080+k*200-r*30,y0=600+r*76,w=180,h=64;c.fillStyle='#6e6152';c.fillRect(x0-5,y0-5,w+10,h+10);c.fillStyle='#a89a88';c.fillRect(x0,y0,w,h);
    var u=(Math.sin(t*.35+k+r*2)+1)/2;c.fillStyle='rgba(90,160,225,'+(.75*u)+')';c.fillRect(x0,y0,w,h);
    c.fillStyle='rgba(255,255,255,'+(.85*(1-u))+')';for(var q=0;q<7;q++){c.beginPath();c.ellipse(x0+16+q*24,y0+20+(q%3)*14,8,4,0,0,TAU5);c.fill()}}
  /* 소금 더미 */
  c.fillStyle='#f4f4f6';[[1700,574,60],[1820,574,46]].forEach(function(p){c.beginPath();c.moveTo(p[0]-p[2],p[1]);c.quadraticCurveTo(p[0],p[1]-p[2]*1.3,p[0]+p[2],p[1]);c.closePath();c.fill()});
  label(c,'염전 그림 · 크기는 모형',W-30,1040,'rgba(255,255,255,.45)',20,'right',600);
};
/* ---------- 도입 · 바닷물과 소금물 ---------- */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    var A={x:150,y:380,w:200,h:260},B={x:770,y:380,w:200,h:260};
    glass5(c,A.x,A.y,A.w,A.h,.8,t);glass5(c,B.x,B.y,B.w,B.h,.8,t);
    label(c,'바닷물',A.x+A.w/2,700,'#fff',30,'center',800);label(c,'소금물',B.x+B.w/2,700,'#fff',30,'center',800);
    label(c,'겉보기에는 둘 다 맑은 물',560,60,'rgba(255,255,255,.7)',24,'center',700);
    if(st>=1){tag(c,'짠맛 + 쓴맛',A.x+A.w/2,600,'#ffd60a',26);tag(c,'짠맛',B.x+B.w/2,600,'#ffd60a',26)}
    if(st>=2){lens5(c,A.x+A.w/2+30,190,120,[0,1,2,3,4],t);lens5(c,B.x+B.w/2-30,190,120,[0],t);
      c.strokeStyle='#d6dde6';c.lineWidth=10;c.beginPath();c.moveTo(A.x+A.w/2+30+85,190+85);c.lineTo(A.x+A.w/2+60,A.y+40);c.stroke();c.beginPath();c.moveTo(B.x+B.w/2-30-85,190+85);c.lineTo(B.x+B.w/2-60,B.y+40);c.stroke();
      tag(c,'여러 가지 물질 = 염류',A.x+A.w/2+30,340,'#9fd3ff',22);tag(c,'한 가지(염화 나트륨)',B.x+B.w/2-30,340,'#9fd3ff',22);
      label(c,'과장',560,200,'rgba(255,255,255,.5)',20,'center',700)}
    if(st>=3){tag(c,'1000 g 속에는 얼마나?',560,520,'#7cf29a',28)}
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();
/* ---------- 개념 · 염류와 염분 ---------- */
(function(){
  var cv=$('#salcCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function draw(t){now=t;c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    /* 남은 흰 고체 */
    c.fillStyle='#d8d3c9';c.beginPath();c.ellipse(170,140,130,30,0,0,TAU5);c.fill();c.fillStyle='#f6f6f8';for(var i=0;i<60;i++){var a=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*TAU5,r=Math.sqrt((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1))*95;c.fillRect(170+Math.cos(a)*r-3,140+Math.sin(a)*r*.22-3,6,6)}
    label(c,'남은 흰 고체',170,212,'#fff',22,'center',800);
    if(st<1)label(c,'이 흰 고체는 무엇일까?',620,150,'#ffd60a',30,'center',800);
    /* ① 염류: 여러 가지 물질 (막대 길이 = 양, 외우지 않음) */
    if(st>=1){var X=380,Y=60,BW=560,mx=27.2;label(c,'염류 (1000 g 속 35 g 일 때)',X,Y,'#9fd3ff',22,'left',800);
      OC5.SALT.slice(0,5).forEach(function(s,k){var y=Y+28+k*44;OC5.grain(c,X+12,y+14,k,10);label(c,s.n,X+34,y+22,'#fff',20,'left',800);
        var bw=Math.max(4,(BW-200)*s.g/mx);c.fillStyle=s.col;c.fillRect(X+200,y+4,bw,22);label(c,s.g.toFixed(1)+' g',X+208+bw,y+22,'rgba(255,255,255,.7)',16,'left',700);
        if(st>=3&&s.note)tag(c,s.note,X+BW+90,y+22,'#ffd60a',20)})}
    /* ② 염분: 1000 g = 물 965 g + 염류 35 g */
    if(st>=2){var bx=60,by=380,bw2=1000,bh=80;label(c,'해수 1000 g',bx,by-16,'#fff',24,'left',800);
      c.fillStyle='rgba(70,150,225,.8)';c.fillRect(bx,by,bw2*.965,bh);c.fillStyle='#ffd60a';c.fillRect(bx+bw2*.965,by,bw2*.035,bh);
      label(c,'물 965 g',bx+bw2*.45,by+52,'#fff',28,'center',800);
      arrow(c,bx+bw2*.98,by+bh+8,bx+bw2*.9,by+bh+64,'#ffd60a',4);label(c,'염류 35 g',bx+bw2*.88,by+bh+92,'#ffd60a',26,'right',800);
      rr(c,240,580,640,120,18,'rgba(255,214,10,.14)');label(c,'염분 = 35 psu',560,640,'#fff',44,'center',900);label(c,'해수 1000 g 속 염류의 g 수',560,684,'rgba(255,255,255,.75)',22,'center',700)}
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-salc',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();
/* ---------- 정리 카드 모션 ---------- */
END=[
  function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);OC5.cup(c,40,30,180,240,965,t,{r:5});
    label(c,'염류 = 녹아 있는 물질',250,90,'#9fd3ff',20,'left',800);[0,1,2,3,4].forEach(function(k,i){OC5.grain(c,262+i*34,118,k,9)});
    label(c,'염분 = 1000 g 속',250,190,'#ffd60a',20,'left',800);label(c,'염류의 g 수 (psu)',250,220,'#ffd60a',20,'left',800)},
  function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);var u=(Math.sin(t*.8)+1)/2;
    OC5.cup(c,40,40,170,220,965-170*u,t,{r:5});OC5.cup(c,286,40,170,220,965+250*u,t,{r:5});
    label(c,'증발 → 물↓ 염분↑',125,290,'#ffb07c',18,'center',800);label(c,'비·강물 → 물↑ 염분↓',371,290,'#9fd3ff',18,'center',800)},
  function(c,w,h,t){c.fillStyle='#0d1520';c.fillRect(0,0,w,h);var X=70,Y=20,GW=380,GH=250,u=Math.min(1,t/1.6);
    function y(l){return Y+(60-l)/120*GH}c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2;c.strokeRect(X,Y,GW,GH);
    [[OC5.ev,'#ff9f6b',[]],[OC5.pr,'#64d2ff',[8,5]]].forEach(function(q){c.strokeStyle=q[1];c.lineWidth=3;c.setLineDash(q[2]);c.beginPath();for(var l=60;l>=60-120*u;l--){var x=X+q[0](l)/2500*GW;if(l<60)c.lineTo(x,y(l));else c.moveTo(x,y(l))}c.stroke();c.setLineDash([])});
    [[30,'30°N'],[0,'0°'],[-30,'30°S']].forEach(function(p){label(c,p[1],X-8,y(p[0])+6,'#c8d2dc',15,'right',800)});
    if(u>=1){tag(c,'증발 > 강수 → 염분 높음',X+GW/2+40,y(25)+4,'#ffc9a3',15);tag(c,'강수 > 증발',X+GW/2+60,y(3)+4,'#9fe0ff',15)}
    c.lineWidth=3;c.strokeStyle='#ff9f6b';c.beginPath();c.moveTo(X+120,Y+GH+16);c.lineTo(X+150,Y+GH+16);c.stroke();label(c,'증발량',X+156,Y+GH+22,'#ffc9a3',14,'left',800);c.strokeStyle='#64d2ff';c.setLineDash([7,5]);c.beginPath();c.moveTo(X+250,Y+GH+16);c.lineTo(X+280,Y+GH+16);c.stroke();c.setLineDash([]);label(c,'강수량',X+286,Y+GH+22,'#9fe0ff',14,'left',800)}
];
}catch(e){console.error(e)}

/* 표지 배경 그림(COVER)·정리 카드 그림(END) 돌리기 (oc-common.js runScenes) */
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(2,function(c,w,h,t){var y=0.077*h+((t/4)%1)*0.815*h;c.strokeStyle="rgba(255,255,255,.75)";c.lineWidth=3;c.setLineDash([8,8]);c.beginPath();c.moveTo(0.143*w,y);c.lineTo(0.903*w,y);c.stroke()});
