/* 물질의 특성 3차시 「기체의 용해도」 · 장면 그림과 실험 연결
   실험: pr3-core.js 의 PR3.createFizz (온도에 따른 기체의 용해도) · PR3.createSyringe (압력에 따른 기체의 용해도)
   과학 약속: 기체도 물에 녹는다(물고기는 물에 녹아 있는 산소로 숨 쉼). 탄산수의 기포 = 녹아 있던 이산화 탄소가 빠져나옴.
   기체의 용해도는 온도가 높을수록, 압력이 낮을수록 작다. 같은 조건에서 기체의 종류마다 다르다(물질의 특성).
   용해도 값(1기압, 물 100 g, 대략값): 이산화 탄소 0 °C 0.34 · 20 °C 0.17 · 60 °C 0.06 g / 20 °C 산소 0.0045 · 질소 0.0020 g (지도서 표).
   많은 고체(질산 칼륨)는 온도가 높을수록 많이 녹아 기체와 반대. 분자 모형의 원자는 맞닿게 그린다.
   도입·표지에는 정답 문구를 그리지 않는다. 크기·시간은 과장(화면에 밝힘). 사람은 그리지 않는다.
   이 차시에서 다루지 않음: 헨리 법칙(이름·식), 부분 압력, 용존 산소량 계산, 녹는점·끓는점(4차시), 분리(6·7차시).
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
bindLab('sc-fizz','#fizzCv','#fizzLog','#fizzRe',function(){return PR3.createFizz()});
bindLab('sc-syr','#syrCv','#syrLog','#syrRe',function(){return PR3.createSyringe()});
}catch(e){console.error(e)}

try{
var TAU3=6.2832;
/* AI 일러스트 PNG (assets/img): 금붕어 */
var FISH3_IMG=new Image();FISH3_IMG.src='../../assets/img/fish.png';
function hsh(i){var s=Math.sin(i*12.9898+4.1414)*43758.5453;return s-Math.floor(s)}
function cl3(v,a,b){return Math.max(a,Math.min(b,v))}
/* ---------- 물고기 (유기적인 곡선 윤곽) · 가운데 x,y · 크기 s · 방향 dir(1 오른쪽) · 시간 t · 입 벌림 m(0~1) ---------- */
function fish(c,x,y,s,dir,t,m,col){
  if(FISH3_IMG.complete&&FISH3_IMG.naturalWidth){var fw=116*s,fh=fw*FISH3_IMG.naturalHeight/FISH3_IMG.naturalWidth;c.save();c.translate(x,y+Math.sin(t*3)*2*s);c.scale(dir<0?-1:1,1);c.drawImage(FISH3_IMG,-fw/2,-fh/2,fw,fh);c.restore();return}
  col=col||['#ff9f43','#e8632b'];m=m||0;var sw=Math.sin(t*6)*.12;
  c.save();c.translate(x,y);c.scale(s*dir,s);
  /* 꼬리 지느러미 */
  c.save();c.translate(-46,0);c.rotate(sw);c.fillStyle=col[1];c.beginPath();c.moveTo(4,0);c.bezierCurveTo(-10,-8,-22,-26,-34,-30);c.quadraticCurveTo(-24,-6,-28,0);c.quadraticCurveTo(-24,6,-34,30);c.bezierCurveTo(-22,26,-10,8,4,0);c.fill();
  c.strokeStyle='rgba(120,40,10,.35)';c.lineWidth=1.2;for(var k=-2;k<=2;k++){c.beginPath();c.moveTo(0,0);c.lineTo(-26,k*10);c.stroke()}c.restore();
  /* 등지느러미 · 배지느러미 */
  c.fillStyle=col[1];c.beginPath();c.moveTo(-12,-20);c.bezierCurveTo(-4,-38,16,-36,22,-22);c.closePath();c.fill();
  c.beginPath();c.moveTo(0,20);c.quadraticCurveTo(6,34,16,22);c.closePath();c.fill();
  /* 몸통 */
  var g=c.createLinearGradient(0,-24,0,24);g.addColorStop(0,col[0]);g.addColorStop(1,col[1]);c.fillStyle=g;
  c.beginPath();c.moveTo(46,-2-m*4);c.bezierCurveTo(40,-24,6,-28,-20,-18);c.bezierCurveTo(-36,-12,-46,-4,-48,0);c.bezierCurveTo(-46,4,-36,12,-20,18);c.bezierCurveTo(6,28,40,24,46,2+m*4);c.closePath();c.fill();
  c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.ellipse(4,-10,22,5,-.1,0,TAU3);c.fill();
  /* 아가미 · 가슴지느러미 */
  c.strokeStyle='rgba(120,40,10,.55)';c.lineWidth=2;c.beginPath();c.moveTo(24,-14);c.quadraticCurveTo(16+Math.sin(t*4)*2,0,24,14);c.stroke();
  c.fillStyle='rgba(255,200,150,.85)';c.beginPath();c.moveTo(14,4);c.quadraticCurveTo(4,16+Math.sin(t*5)*3,-4,10);c.closePath();c.fill();
  /* 눈 · 입 */
  c.fillStyle='#fff';c.beginPath();c.arc(32,-6,6.5,0,TAU3);c.fill();c.fillStyle='#14161c';c.beginPath();c.arc(33.5,-6,3.6,0,TAU3);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(34.5,-7.5,1.2,0,TAU3);c.fill();
  if(m>.05){c.fillStyle='#5a1e0a';c.beginPath();c.ellipse(46,0,3+3*m,2+5*m,0,0,TAU3);c.fill()}
  c.restore();
}
/* 어항 (가운데 x, 밑 y, 폭 w, 높이 h, 물 높이 비율 lv, 물 색) */
function tank(c,x,y,w,h,lv,wc){
  var top=y-h*lv;c.fillStyle=wc||'rgba(80,160,230,.32)';c.fillRect(x-w/2+3,top,w-6,y-top-3);c.fillStyle='rgba(220,240,255,.85)';c.fillRect(x-w/2+3,top,w-6,2);
  for(var i=0;i<14;i++){c.fillStyle=['#c9b28c','#a8916c','#e2d3b4'][i%3];c.beginPath();c.ellipse(x-w/2+16+(i*37)%(w-32),y-10-(i%3)*5,10,6,0,0,TAU3);c.fill()}
  c.strokeStyle='rgba(225,240,255,.9)';c.lineWidth=4;c.strokeRect(x-w/2,y-h,w,h);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(x-w/2+8,y-h+8,8,h-16);
  return top;
}
function weed(c,x,y,h,t){c.strokeStyle='#3f9a4a';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x-14+Math.sin(t)*6,y-h*.35,x+14+Math.sin(t+1)*6,y-h*.7,x+Math.sin(t*1.3)*8,y-h);c.stroke()}
/* 탄산음료 유리병 (밑 가운데 x,y, 높이 h, 뚜껑 열림 o 0~1) */
function bottlePath(c,x,y,h){var w=h*.36,nk=h*.11,sh=h*.62;c.beginPath();c.moveTo(x-nk/2,y-h);c.lineTo(x-nk/2,y-h*.84);c.bezierCurveTo(x-nk/2,y-h*.74,x-w/2,y-h*.72,x-w/2,y-sh);c.lineTo(x-w/2,y-12);c.quadraticCurveTo(x-w/2,y,x-w/2+12,y);c.lineTo(x+w/2-12,y);c.quadraticCurveTo(x+w/2,y,x+w/2,y-12);c.lineTo(x+w/2,y-sh);c.bezierCurveTo(x+w/2,y-h*.72,x+nk/2,y-h*.74,x+nk/2,y-h*.84);c.lineTo(x+nk/2,y-h);}
function bottle(c,x,y,h,lv,o,t,bub,cap){
  var w=h*.36,top=y-h*lv;
  c.save();bottlePath(c,x,y,h);c.closePath();c.fillStyle='rgba(160,210,190,.08)';c.fill();c.clip();
  c.fillStyle='rgba(150,205,175,.42)';c.fillRect(x-w,top,2*w,y-top);c.fillStyle='rgba(230,250,240,.85)';c.fillRect(x-w,top,2*w,2);
  for(var i=0;i<(bub||0);i++){var u=(t*.6+hsh(i*3))%1,bx=x-w/2+12+hsh(i*7)*(w-24),by=y-10-u*(y-10-top);PR3.bubble(c,bx+Math.sin(t*3+i)*2,by,1.8+3*hsh(i*5)+u*2)}
  c.restore();
  bottlePath(c,x,y,h);c.strokeStyle='rgba(215,240,230,.9)';c.lineWidth=4;c.stroke();
  c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=6;c.beginPath();c.moveTo(x-w/2+12,y-h*.58);c.lineTo(x-w/2+12,y-20);c.stroke();
  if(cap!==false){var nk=h*.11,cy=y-h-14-o*40,cx=x+o*44;c.save();c.translate(cx,cy+10);c.rotate(o*.9);c.fillStyle='#d64040';rr(c,-nk/2-5,-10,nk+10,20,4);c.fill();c.fillStyle='rgba(0,0,0,.25)';for(var k=-2;k<=2;k++)c.fillRect(k*7-1,-10,2,20);c.restore()}
}
/* 돋보기 원 (가운데, 반지름) 안에 그리기 */
function magnify(c,x,y,r,col,fn){c.fillStyle='rgba(6,12,22,.92)';c.beginPath();c.arc(x,y,r,0,TAU3);c.fill();c.save();c.beginPath();c.arc(x,y,r-3,0,TAU3);c.clip();fn();c.restore();c.strokeStyle=col||'#ffd60a';c.lineWidth=4;c.beginPath();c.arc(x,y,r,0,TAU3);c.stroke()}
function n2M(c,x,y,s,ang){s=s||7;c.save();c.translate(x,y);c.rotate(ang||0);c.fillStyle='#5b8def';c.strokeStyle='#d6e2ff';c.lineWidth=1.4;c.beginPath();c.arc(-s*.8,0,s,0,TAU3);c.fill();c.stroke();c.beginPath();c.arc(s*.8,0,s,0,TAU3);c.fill();c.stroke();c.restore()}
function legend(c,x,y,kind,name){var w0=0;c.font='700 24px Pretendard Variable, system-ui';var s1='물 입자',s2=name;var w1=c.measureText(s1).width,w2=c.measureText(s2).width,tot=22+8+w1+46+(kind==='o2'?30:44)+8+w2;var x0=x-tot/2;PR3.wP(c,x0+10,y-8,9);label(c,s1,x0+28,y,'#c7d2e0',24,'left',700);var x2=x0+28+w1+46;if(kind==='o2'){PR3.o2M(c,x2+12,y-8,8,0);x2+=30}else{PR3.co2M(c,x2+20,y-8,7,0);x2+=44}label(c,s2,x2+6,y,'#c7d2e0',24,'left',700)}
function sun(c,x,y,r){var g=c.createRadialGradient(x,y,4,x,y,r*3);g.addColorStop(0,'rgba(255,250,220,1)');g.addColorStop(.25,'rgba(255,224,120,.9)');g.addColorStop(1,'rgba(255,224,120,0)');c.fillStyle=g;c.fillRect(x-r*3,y-r*3,r*6,r*6)}

/* ---------- 도입 (정답 문구 없음) ---------- */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function draw(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();PR3.bench(c,W,H,660);
    if(st<=1){var top=tank(c,W/2,640,700,440,.86);weed(c,320,630,220,t);weed(c,350,630,160,t+1);weed(c,800,630,240,t+2);
      fish(c,W/2+Math.sin(t*.5)*160,400+Math.sin(t*.9)*30,1.6,Math.cos(t*.5)>0?1:-1,t,.3+.3*Math.sin(t*4));fish(c,W/2-120+Math.sin(t*.4+2)*120,520,1.1,Math.cos(t*.4+2)>0?1:-1,t+1,.2,['#ffd166','#f4a261']);
      tag(c,'물속에서 무엇으로 숨을 쉴까?',W/2,110,'#9fd3ff',30)}
    else if(st===2){var o=cl3((t-1)/1.2,0,1);bottle(c,W/2,640,470,.62,o,t,o>0?Math.round(40*o):0);
      if(o>0){for(var i=0;i<8;i++){var u=(t*.8+i/8)%1;PR3.bubble(c,W/2-14+hsh(i)*28,640-470-u*60,3+2*hsh(i*3),.7*(1-u))}}
      tag(c,o<1?'뚜껑을 열면…':'기포 속에는 무엇이 있을까?',W/2,90,'#ffd60a',30)}
    else if(st===3){var g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'#4f9fe6');g.addColorStop(1,'#cfe8ff');c.fillStyle=g;c.fillRect(0,0,W,300);sun(c,940,90,40);
      c.fillStyle='rgba(60,120,90,.85)';c.fillRect(0,300,W,360);c.fillStyle='rgba(120,190,170,.35)';c.fillRect(0,300,W,6);
      for(var k=0;k<4;k++){var fx=230+k*210+Math.sin(t*.7+k)*20,m=.5+.5*Math.sin(t*5+k*1.7);fish(c,fx,330,1.05,k%2?-1:1,t+k,m)}
      c.fillStyle='#e8f0d8';rr(c,70,110,40,170,20);c.fill();c.fillStyle='#e53935';c.fillRect(84,150,12,120);c.beginPath();c.arc(90,272,16,0,TAU3);c.fill();
      tag(c,'왜 수면으로 올라올까?',W/2,180,'#7cf29a',30)}
    else{tank(c,330,600,380,320,.85);fish(c,330+Math.sin(t*.6)*80,470,1.1,Math.cos(t*.6)>0?1:-1,t,.3);bottle(c,820,600,360,.62,1,t,26);
      tag(c,'기체가 녹는 양은 무엇에 따라 달라질까?',W/2,110,'#ffd60a',28)}
    label(c,'크기·시간은 실제와 달라요',W-20,H-14,'rgba(255,255,255,.55)',20,'right',600);c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;draw(0)}});
})();

/* ---------- 개념 · 기체도 물에 녹아요 ---------- */
(function(){
  var cv=$('#gasCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function waterMol(x,y,r,t,n,amp){for(var i=0;i<n;i++)PR3.wP(c,x-r*.85+hsh(i*11+3)*r*1.7+Math.sin(t*1.4+i)*amp,y-r*.7+hsh(i*17+5)*r*1.5+Math.cos(t*1.2+i)*amp,7)}
  function draw(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    if(st<=1){tank(c,300,620,460,420,.85);fish(c,300+Math.sin(t*.6)*90,430,1.4,Math.cos(t*.6)>0?1:-1,t,.3+.3*Math.sin(t*3));
      magnify(c,800,350,230,'#9fd3ff',function(){c.fillStyle='rgba(70,130,210,.3)';c.fillRect(560,110,480,480);waterMol(800,350,230,t,34,4);
        for(var i=0;i<6;i++)PR3.o2M(c,620+hsh(i*7)*360+Math.sin(t+i)*6,180+hsh(i*13)*330+Math.cos(t*1.2+i)*6,9,t*.3+i)});
      c.strokeStyle='rgba(159,211,255,.5)';c.lineWidth=3;c.beginPath();c.moveTo(420,330);c.lineTo(578,300);c.stroke();
      legend(c,800,640,'o2','산소 입자');tag(c,'물에 녹아 있는 산소',800,90,'#9fd3ff',28)}
    else if(st===2){c.fillStyle='rgba(255,255,255,.06)';bottle(c,300,640,440,.66,1,t,40);
      magnify(c,800,350,230,'#ffd60a',function(){c.fillStyle='rgba(70,130,210,.3)';c.fillRect(560,250,480,400);c.fillStyle='rgba(220,240,255,.8)';c.fillRect(560,250,480,2);waterMol(800,440,150,t,22,3);
        for(var i=0;i<7;i++)PR3.co2M(c,640+hsh(i*7)*320+Math.sin(t+i)*5,320+hsh(i*13)*230+Math.cos(t*1.1+i)*5,8,t*.3+i);
        var u=(t*.35)%1,by=560-u*360;if(by>250){PR3.bubble(c,820,by,34,.8);PR3.co2M(c,820,by,8,t)}else PR3.co2M(c,820+u*40,by,8,t)});
      legend(c,800,640,'co2','이산화 탄소 입자');tag(c,'기포 = 빠져나오는 이산화 탄소',800,90,'#ffd60a',28)}
    else if(st===3){var u=Math.min(1,t/1.5),rows=[['이산화 탄소','0.17 g','co2'],['산소','0.0045 g','o2'],['질소','0.0020 g','n2']];
      label(c,'물 100 g에 녹는 기체의 양 · 20 °C, 1기압',W/2,110,'#e8eef6',30,'center',800);
      rows.forEach(function(r,i){var y=230+i*150,a=cl3(u*3-i,0,1);c.globalAlpha=a;rr(c,150,y-60,820,110,18,'rgba(255,255,255,.07)');
        if(r[2]==='co2')PR3.co2M(c,240,y-6,13,0);else if(r[2]==='o2')PR3.o2M(c,240,y-6,13,0);else n2M(c,240,y-6,13,0);
        label(c,r[0],320,y+4,'#e8eef6',32,'left',800);label(c,r[1],930,y+6,'#ffd60a',38,'right',900);c.globalAlpha=1});
      if(u>=1)tag(c,'기체의 종류마다 달라요 → 물질의 특성',W/2,690,'#7cf29a',28)}
    else{var cx2=330,cy2=350;c.fillStyle='rgba(255,255,255,.07)';rr(c,120,140,400,420,22);c.fill();rr(c,600,140,400,420,22);c.fill();
      PR3.thermo(c,cx2,500,260,.3+.25*Math.sin(t*1.2));label(c,'온도',cx2,600,'#ffb06b',34,'center',900);
      var px=800,py=330,ang=Math.PI*(.8+1.4*(.5+.3*Math.sin(t*1.1)));c.fillStyle='#1b2230';c.beginPath();c.arc(px,py,120,0,TAU3);c.fill();c.strokeStyle='#c7d2e0';c.lineWidth=4;c.stroke();
      c.strokeStyle='#ffd60a';c.lineWidth=6;c.beginPath();c.moveTo(px,py);c.lineTo(px+Math.cos(ang)*90,py+Math.sin(ang)*90);c.stroke();c.fillStyle='#ffd60a';c.beginPath();c.arc(px,py,9,0,TAU3);c.fill();
      label(c,'압력',px,600,'#9fd3ff',34,'center',900);tag(c,'어떻게 달라질까? 실험으로!',W/2,690,'#ffb4a8',28)}
    label(c,'입자 크기·개수는 과장했어요',W-20,H-12,'rgba(255,255,255,.5)',18,'right',600);c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-gas',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;draw(0)}});
})();

/* ---------- 개념 · 온도와 기체의 용해도 ---------- */
(function(){
  var cv=$('#tempCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  function axes(G,ymax,ystep,yl,fmt){c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2;c.beginPath();c.moveTo(G.x0,G.y0);c.lineTo(G.x0,G.y1);c.lineTo(G.x1,G.y1);c.stroke();
    var X=function(T){return G.x0+(G.x1-G.x0)*T/60},Y=function(m){return G.y1-(G.y1-G.y0)*m/ymax};
    for(var T=0;T<=60;T+=20)label(c,T+'',X(T),G.y1+30,'#aeb8c6',22,'center',700);for(var m=0;m<=ymax+1e-9;m+=ystep)label(c,fmt(m),G.x0-10,Y(m)+7,'#aeb8c6',22,'right',700);
    label(c,'온도(°C)',G.x1,G.y1+62,'#c7d2e0',22,'right',800);label(c,yl,G.x0-60,G.y0-28,'#c7d2e0',22,'left',800);return {X:X,Y:Y}}
  function draw(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    if(st<=1){var G={x0:170,x1:1000,y0:150,y1:600},A=axes(G,.35,.05,'물 100 g에 녹는 이산화 탄소(g)',function(m){return m.toFixed(2)}),Te=Math.min(60,t*20);
      c.strokeStyle='#9fd3ff';c.lineWidth=6;c.beginPath();for(var T=0;T<=Te;T+=.5){var y=A.Y(PR3.co2(T));if(T)c.lineTo(A.X(T),y);else c.moveTo(A.X(T),y)}c.stroke();
      [[0,'약 0.34 g',100,40],[20,'약 0.17 g',80,-26],[60,'약 0.06 g',-60,-34]].forEach(function(q){if(Te<q[0])return;var x=A.X(q[0]),y=A.Y(PR3.co2(q[0]));c.fillStyle='#9fd3ff';c.beginPath();c.arc(x,y,9,0,TAU3);c.fill();tag(c,q[1],x+q[2],y+q[3],'#fff',24)});
      if(Te>=60)tag(c,'온도가 높을수록 적게 녹아요',W/2+140,250,'#ffd60a',28)}
    else if(st===2){[[300,'차가울 때',5,'#9fd3ff'],[820,'따뜻할 때',50,'#ffb06b']].forEach(function(q,k){var x=q[0],y=350,r=200,amp=2+q[2]/6,sp=1+q[2]/20,keep=k?4:9;
      magnify(c,x,y,r,q[3],function(){var sy=y-r*.45;c.fillStyle='rgba(70,130,210,.3)';c.fillRect(x-r,sy,2*r,2*r);c.fillStyle='rgba(220,240,255,.8)';c.fillRect(x-r,sy,2*r,2);
        for(var i=0;i<22;i++)PR3.wP(c,x-r*.8+hsh(i*11+k)*r*1.6+Math.sin(t*sp*1.5+i)*amp,sy+18+hsh(i*17+5)*r*1.3+Math.cos(t*sp*1.3+i)*amp,6.5);
        for(var j=0;j<10;j++){if(j<keep)PR3.co2M(c,x-r*.7+hsh(j*7+k)*r*1.4+Math.sin(t*sp+j)*amp,sy+30+hsh(j*13)*r*1.1+Math.cos(t*sp*1.1+j)*amp,7,t*sp*.3+j);
          else{var u=((t*.4+j*.37)%1),gy=sy+30+hsh(j*13)*r*1.1-u*(r*1.3);PR3.co2M(c,x-r*.5+hsh(j*7)*r,gy,7,t+j,1-u*.6)}}});
      label(c,q[1],x,600,q[3],32,'center',900);label(c,'이산화 탄소 입자 '+keep+'개 남음',x,640,'#e8eef6',24,'center',700)});
      tag(c,'입자 운동이 활발하면 물 밖으로 빠져나가기 쉬워요',W/2,700,'#9fd3ff',24)}
    else if(st===3){var u=Math.min(1,t/2);
      var G1={x0:120,x1:500,y0:170,y1:560},A1=axes(G1,120,40,'질산 칼륨(g)',function(m){return ''+m}),G2={x0:650,x1:1030,y0:170,y1:560},A2=axes(G2,.35,.1,'이산화 탄소(g)',function(m){return m.toFixed(1)});
      c.strokeStyle='#ffd60a';c.lineWidth=6;c.beginPath();for(var T=0;T<=60*u;T+=.5){var y=A1.Y(PR2.sol('질산 칼륨',T));if(T)c.lineTo(A1.X(T),y);else c.moveTo(A1.X(T),y)}c.stroke();
      c.strokeStyle='#9fd3ff';c.setLineDash([16,9]);c.lineWidth=6;c.beginPath();for(var T2=0;T2<=60*u;T2+=.5){var y2=A2.Y(PR3.co2(T2));if(T2)c.lineTo(A2.X(T2),y2);else c.moveTo(A2.X(T2),y2)}c.stroke();c.setLineDash([]);
      label(c,'고체 · 질산 칼륨',310,110,'#ffd60a',28,'center',900);label(c,'기체 · 이산화 탄소',840,110,'#9fd3ff',28,'center',900);
      if(u>=1){tag(c,'높을수록 많이 녹아요',310,680,'#ffd60a',24);tag(c,'높을수록 적게 녹아요',840,680,'#9fd3ff',24)}}
    else{[[300,'겨울 연못 · 약 5 °C',5,'#9fd3ff'],[820,'여름 연못 · 약 30 °C',30,'#ffb06b']].forEach(function(q,k){var x=q[0],w=420,top=tank(c,x,560,w,360,.9,k?'rgba(90,150,120,.4)':'rgba(80,150,220,.32)');
      var n=Math.round(14*PR3.o2(q[2])/PR3.o2(5));for(var i=0;i<n;i++)PR3.o2M(c,x-w/2+30+hsh(i*7+k)*(w-60)+Math.sin(t+i)*5,top+30+hsh(i*13+k)*(560-top-70),8,t*.3+i);
      fish(c,k?x+Math.sin(t)*60:x+Math.sin(t*.6)*80,k?top+28:400,1.1,Math.cos(k?t:t*.6)>0?1:-1,t,k?.5+.5*Math.sin(t*5):.2);
      label(c,q[1],x,620,q[3],28,'center',900);PR3.o2M(c,x-110,652,8,0);label(c,'산소 입자 '+n+'개',x-90,660,'#e8eef6',24,'left',700)});
      tag(c,'수온이 높으면 녹아 있는 산소가 줄어요',W/2,90,'#7cf29a',26)}
    label(c,st===2||st===4?'입자 크기·개수는 과장했어요':'1기압 · 대략적인 자료값',W-20,H-12,'rgba(255,255,255,.5)',18,'right',600);c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-temp',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;draw(0)}});
})();

/* ---------- 개념 · 압력과 기체의 용해도 ---------- */
(function(){
  var cv=$('#pressCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0;
  /* 병 단면 모형: 위쪽 기체 칸(입자 nG개, 빠져나감 out 0~1), 아래 탄산음료(녹은 입자 nW개), 기포 b */
  function model(x,y,w,h,nG,nW,open,t,b){var sy=y-h*.62;
    c.fillStyle='rgba(150,205,175,.3)';c.fillRect(x-w/2,sy,w,y-sy);c.fillStyle='rgba(230,250,240,.85)';c.fillRect(x-w/2,sy,w,2);
    for(var i=0;i<nG;i++)PR3.co2M(c,x-w/2+24+hsh(i*7)*(w-48)+Math.sin(t*1.6+i)*8,y-h+22+hsh(i*13)*(sy-(y-h)-44)+Math.cos(t*1.4+i)*8,7,t+i);
    for(var j=0;j<nW;j++)PR3.co2M(c,x-w/2+24+hsh(j*5+3)*(w-48)+Math.sin(t*.8+j)*3,sy+24+hsh(j*11+1)*(y-sy-44)+Math.cos(t*.7+j)*3,7,t*.2+j);
    for(var k=0;k<(b||0);k++){var u=(t*.5+k/(b||1))%1;PR3.bubble(c,x-w/2+30+hsh(k*9)*(w-60),y-14-u*(y-sy-24),5+6*u)}
    c.strokeStyle='rgba(215,240,230,.9)';c.lineWidth=4;c.beginPath();c.moveTo(x-w/2,y-h);c.lineTo(x-w/2,y);c.lineTo(x+w/2,y);c.lineTo(x+w/2,y-h);c.stroke();
    if(!open){c.fillStyle='#d64040';rr(c,x-w/2-8,y-h-22,w+16,24,6);c.fill()}}
  function draw(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    if(st<=1){bottle(c,240,640,480,.6,0,t,0);model(760,620,420,500,14,14,false,t,0);
      c.strokeStyle='rgba(159,211,255,.5)';c.lineWidth=3;c.setLineDash([8,8]);c.beginPath();c.moveTo(330,300);c.lineTo(548,180);c.stroke();c.setLineDash([]);
      tag(c,'닫힌 병 · 위쪽 기체의 압력이 높아요',760,80,'#9fd3ff',26)}
    else if(st===2){var o=cl3((t-.8)/1.2,0,1),nG=Math.round(14-11*o),nW=Math.round(14-7*cl3((t-1.6)/4,0,1));
      bottle(c,240,640,480,.6,o,t,o>0?Math.round(30*cl3((t-1)/2,0,1)):0);model(760,620,420,500,nG,nW,o>0,t,o>0?Math.round(10*cl3((t-1.4)/1.5,0,1)):0);
      for(var i=0;i<14-nG;i++){var u=((t*.5+i*.2)%1);PR3.co2M(c,780+hsh(i*3)*180+u*40,110-u*90,7,t+i,1-u)}
      tag(c,o<1?'뚜껑을 열면…':'압력이 낮아져 기포가 올라와요',440,60,'#ffd60a',26)}
    else if(st===3){var G={x0:200,x1:960,y0:150,y1:560},X=function(p){return G.x0+(G.x1-G.x0)*(p-.4)/1.2},Y=function(n){return G.y1-(G.y1-G.y0)*n/20};
      c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2;c.beginPath();c.moveTo(G.x0,G.y0);c.lineTo(G.x0,G.y1);c.lineTo(G.x1,G.y1);c.stroke();
      for(var p=.6;p<=1.61;p+=.2)label(c,p.toFixed(1),X(p),G.y1+30,'#aeb8c6',22,'center',700);for(var n=0;n<=20;n+=5)label(c,''+n,G.x0-12,Y(n)+7,'#aeb8c6',22,'right',700);
      label(c,'압력(기압)',G.x1,G.y1+64,'#c7d2e0',22,'right',800);label(c,'물속 이산화 탄소 입자 수 (주사기 실험)',G.x0-10,G.y0-24,'#c7d2e0',22,'left',800);
      var u2=Math.min(1,t/2);c.strokeStyle='#7cf29a';c.lineWidth=6;c.beginPath();c.moveTo(X(.5),Y(6));c.lineTo(X(.5+1.1*u2),Y(6+12*1.1*u2));c.stroke();
      [[.65,7.8],[1,12],[1.4,16.8]].forEach(function(q){if(q[0]>.5+1.1*u2)return;c.fillStyle='#9fd3ff';c.beginPath();c.arc(X(q[0]),Y(q[1]),9,0,TAU3);c.fill()});
      if(u2>=1)tag(c,'압력이 높을수록 많이 녹아요',780,470,'#7cf29a',28)}
    else{[[300,'온도',['낮을수록','많이 녹아요'],'#ffb06b'],[820,'압력',['높을수록','많이 녹아요'],'#9fd3ff']].forEach(function(q,k){rr(c,q[0]-230,140,460,420,22,'rgba(255,255,255,.07)');
      if(k===0)PR3.thermo(c,q[0]-110,500,280,.2);else{c.fillStyle='#1b2230';c.beginPath();c.arc(q[0]-130,360,78,0,TAU3);c.fill();c.strokeStyle='#c7d2e0';c.lineWidth=4;c.stroke();var a=Math.PI*1.9;c.strokeStyle='#ffd60a';c.lineWidth=6;c.beginPath();c.moveTo(q[0]-130,360);c.lineTo(q[0]-130+Math.cos(a)*56,360+Math.sin(a)*56);c.stroke()}
      label(c,q[1],q[0]+70,260,q[3],40,'center',900);label(c,q[2][0],q[0]+70,350,'#e8eef6',32,'center',800);label(c,q[2][1],q[0]+70,400,'#e8eef6',32,'center',800)});
      tag(c,'기체의 용해도 = 온도와 압력을 함께 써요',W/2,660,'#ffb4a8',28)}
    label(c,'입자 크기·개수는 과장했어요',W-20,H-12,'rgba(255,255,255,.5)',18,'right',600);c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-press',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;draw(0)}});
})();

/* ---------- 표지: 기포가 올라오는 탄산음료 병, 어항 속 물고기 (숫자·정답 없음) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0e1a2b');g.addColorStop(1,'#132a2a');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<30;i++){var u=(t*.05+hsh(i*3))%1;c.globalAlpha=.18;PR3.bubble(c,W*.45+hsh(i*7)*W*.55,H*(1-u),4+8*hsh(i*5));c.globalAlpha=1}
  c.fillStyle='#232b36';c.fillRect(0,740,W,340);
  /* 어항 */
  var top=tank(c,1090,742,500,330,.86);weed(c,900,732,170,t);weed(c,1290,732,200,t+1.5);
  fish(c,1090+Math.sin(t*.5)*140,top+110+Math.sin(t*.8)*20,1.3,Math.cos(t*.5)>0?1:-1,t,.3+.3*Math.sin(t*4));
  fish(c,1070+Math.sin(t*.4+2)*110,top+200,.9,Math.cos(t*.4+2)>0?1:-1,t+1,.2,['#ffd166','#f4a261']);
  /* 탄산음료 병 · 뚜껑은 옆에 */
  bottle(c,1520,742,600,.62,1,t,60,false);
  for(var j=0;j<10;j++){var v=(t*.7+j/10)%1;PR3.bubble(c,1520-14+hsh(j)*28,742-600-v*90,3+3*hsh(j*3),.7*(1-v))}
  c.save();c.translate(1690,730);c.rotate(.5);c.fillStyle='#d64040';rr(c,-40,-14,80,28,6);c.fill();c.fillStyle='rgba(0,0,0,.25)';for(var k=-4;k<=4;k++)c.fillRect(k*8-1,-14,2,28);c.restore();
  var sh=c.createLinearGradient(0,0,W*.55,0);sh.addColorStop(0,'rgba(8,12,20,.85)');sh.addColorStop(1,'rgba(8,12,20,0)');c.fillStyle=sh;c.fillRect(0,0,W*.55,H);
};

/* ---------- 정리 카드 ---------- */
END=[
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');c.fillStyle='rgba(70,130,210,.3)';c.fillRect(20,70,w-40,h-90);
   for(var i=0;i<16;i++)PR3.wP(c,40+hsh(i*11)*(w-80)+Math.sin(t+i)*3,90+hsh(i*7)*(h-120)+Math.cos(t*1.2+i)*3,6);
   for(var j=0;j<5;j++)PR3.o2M(c,60+hsh(j*5+2)*(w-120)+Math.sin(t*.8+j)*4,100+hsh(j*9)*(h-140),8,t*.3+j);
   fish(c,w/2+Math.sin(t*.6)*120,h*.6,.9,Math.cos(t*.6)>0?1:-1,t,.3);
   label(c,'물에 녹아 있는 산소로 숨 쉬어요',w/2,44,'#9fd3ff',Math.round(w*.05),'center',900)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');[[w*.28,'얼음물',0,'#9fd3ff'],[w*.72,'따뜻한 물',1,'#ffb06b']].forEach(function(q){var x=q[0],y=h-40;
   c.fillStyle='rgba(150,200,245,.3)';c.fillRect(x-80,y-130,160,130);if(q[2])PR3.steam(c,x,y-150,t,3);
   c.save();PR3.tubePath(c,x,y-8,180,34);c.closePath();c.clip();c.fillStyle='rgba(205,232,255,.36)';c.fillRect(x-30,y-120,60,120);
   for(var k=0;k<(q[2]?18:2);k++){var u=(t*.7+k/18)%1;PR3.bubble(c,x-10+hsh(k*3)*20,y-14-u*100,2+2*hsh(k))}c.restore();PR3.tubeGlass(c,x,y-8,180,34);PR3.beakerGlass(c,x,y,160,150);
   label(c,q[1],x,h-12,q[3],Math.round(w*.04),'center',800)});
   label(c,'온도가 높을수록 덜 녹아요',w/2,40,'#ffd60a',Math.round(w*.05),'center',900)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var o=cl3(((t%6)-1)/1.2,0,1);bottle(c,w*.3,h-14,172,.6,o,t,o>0?Math.round(22*o):0);
   label(c,'뚜껑을 열면',w*.7,h*.45,'#e8eef6',Math.round(w*.045),'center',800);label(c,'압력↓ → 기포',w*.7,h*.45+40,'#ffd60a',Math.round(w*.05),'center',900);
   label(c,'압력이 낮을수록 덜 녹아요',w/2,40,'#7cf29a',Math.round(w*.05),'center',900)}
];
}catch(e){console.error(e)}
runScenes();
