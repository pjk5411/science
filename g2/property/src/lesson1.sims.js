/* 물질의 특성 1차시 「물질의 특성과 밀도」 · 장면 그림과 실험 연결
   실험: pr1-core.js 의 PR1.createWater (물의 양에 따른 성질) · PR1.createIron (단위 부피당 질량) · PR1.createFloat (뜨고 가라앉기)
   과학 약속: 1기압에서 물의 끓는 온도는 양과 관계없이 약 100 °C(걸리는 시간만 다름). 밀도 = 질량 ÷ 부피, 같은 온도·압력에서 양과 무관, 물질마다 다름(철 7.9, 알루미늄 2.7 g/cm³).
   뜨고 가라앉음은 무게가 아니라 밀도 비교. 식용유는 물과 섞이지 않고 위에 뜸(붓는 순서 무관). 헬륨·산소 밀도 수치는 쓰지 않음.
   도입·표지에는 온도 숫자·밀도 값·정답 문구를 그리지 않는다. 크기·시간은 과장(화면에 밝힘). 사람은 그리지 않는다.
   이 차시에서 다루지 않음: 용해도(2·3차시), 녹는점·끓는점 용어와 가열 곡선 해석(4차시), 순물질·혼합물(5차시), 밀도 차 분리(6차시), 부력의 크기 계산.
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
bindLab('sc-water','#waterCv','#waterLog','#waterRe',function(){return PR1.createWater()});
bindLab('sc-iron','#ironCv','#ironLog','#ironRe',function(){return PR1.createIron()});
bindLab('sc-float','#floatCv','#floatLog','#floatRe',function(){return PR1.createFloat()});
}catch(e){console.error(e)}

try{
var TAU2=6.2832;
/* 가열판 (숫자 없음) */
function plate1(c,x,y,on){c.fillStyle='#4a515d';rr(c,x-100,y+6,200,84,12);c.fill();c.fillStyle=on?'#ff6b3d':'#6b7380';rr(c,x-88,y-2,176,12,6);c.fill();
  if(on){c.fillStyle='rgba(255,120,60,.22)';rr(c,x-94,y-8,188,20,8);c.fill()}}
/* 1 cm³ 칸으로 그린 금속 덩어리 (x,y 왼쪽 위, nx×ny 칸, s 칸 크기) */
function cubes(c,x,y,nx,ny,s,mat,lab){
  for(var j=0;j<ny;j++)for(var i=0;i<nx;i++){var X=x+i*s,Y=y+j*s,g=c.createLinearGradient(X,Y,X+s,Y+s);
    if(mat==='철'){g.addColorStop(0,'#8d96a1');g.addColorStop(1,'#4b525c')}else{g.addColorStop(0,'#f4f7fa');g.addColorStop(1,'#a9b4c1')}
    c.fillStyle=g;c.fillRect(X+1,Y+1,s-2,s-2);c.strokeStyle=mat==='철'?'#2a2f36':'#7f8a97';c.lineWidth=2;c.strokeRect(X+1,Y+1,s-2,s-2);
    if(lab)label(c,lab,X+s/2,Y+s/2+9,mat==='철'?'#fff':'#1c2530',20,'center',800)}}
/* 강·수조의 물 */
function water1(c,x0,x1,ys,y1){var g=c.createLinearGradient(0,ys,0,y1);g.addColorStop(0,'rgba(80,160,240,.5)');g.addColorStop(1,'rgba(25,80,170,.8)');c.fillStyle=g;c.fillRect(x0,ys,x1-x0,y1-ys);c.fillStyle='rgba(210,240,255,.85)';c.fillRect(x0,ys,x1-x0,3)}
function stone1(c,x,y,r){c.fillStyle='#7d7a74';c.beginPath();c.ellipse(x,y,r,r*.72,.3,0,TAU2);c.fill();c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.ellipse(x-r*.3,y-r*.25,r*.35,r*.2,.3,0,TAU2);c.fill()}

/* ---------- 도입 · 양이 다른 물을 같은 불로 가열 (온도 숫자 없음) ---------- */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function pile(x,y,w,col,grain){c.fillStyle='#d9dee5';c.beginPath();c.ellipse(x,y,w*.75,w*.16,0,0,TAU2);c.fill();
    c.fillStyle=col;c.beginPath();c.moveTo(x-w*.55,y-4);c.quadraticCurveTo(x,y-w*.8,x+w*.55,y-4);c.closePath();c.fill();
    c.fillStyle='rgba(255,255,255,.8)';for(var i=0;i<grain;i++){c.fillRect(x-w*.4+(((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*(w*.8))),y-8-(((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*(w*.4))),4,4)}}
  function draw(t){now=t;c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();
    PR1.bench(c,W,H,640);
    if(st===3){
      pile(260,560,180,'#f7f3ea',30);pile(820,560,380,'#f7f3ea',80);
      label(c,'설탕 한 숟가락',260,640+60,'#e8eef6',26,'center',800);label(c,'설탕 한 그릇',820,640+60,'#e8eef6',26,'center',800);
      tag(c,'양이 많아지면 맛이 달라질까?',560,150,'#ffd60a',30);
    }else{
      var on=st>=1,u=on?Math.min(1,t/10):0;
      plate1(c,300,560,on);plate1(c,820,560,on);
      PR1.flask(c,300,560,.22,{bub:on&&t>4,t:t});PR1.flask(c,820,560,.78,{bub:on&&t>9,t:t});
      label(c,'물이 적은 플라스크',300,700,'#e8eef6',24,'center',800);label(c,'물이 많은 플라스크',820,700,'#e8eef6',24,'center',800);
      if(st>=2)tag(c,'더 높은 온도에서 끓는 쪽이 있을까?',560,150,'#ffd60a',30);
      if(st>=4)tag(c,'달라지는 성질 · 그대로인 성질',560,230,'#7cf29a',28);
    }
    label(c,'불 세기는 같아요 · 시간은 빠르게',W-20,H-14,'rgba(255,255,255,.55)',20,'right',600);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;draw(0)}});
})();

/* ---------- 개념 · 물질의 특성 (질량·부피 막대, 끓는 온도 온도계) ---------- */
(function(){
  var cv=$('#propCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  var A=[{x:280,V:50,f:.15,n:'물 50 mL'},{x:820,V:200,f:.72,n:'물 200 mL'}];
  function therm(x,y,h,T,col){c.fillStyle='rgba(255,255,255,.12)';rr(c,x-12,y-h,24,h,12);c.fill();var f=T/120;c.fillStyle=col;rr(c,x-7,y-h*f,14,h*f,7);c.fill();c.beginPath();c.arc(x,y+10,17,0,TAU2);c.fill()}
  function draw(t){now=t;c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();
    c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    if(st<4){
      A.forEach(function(a,i){PR1.flask(c,a.x-90,360,a.f,{bub:st>=2,t:t});label(c,a.n,a.x-90,410,'#e8eef6',26,'center',800);
        var bx=a.x+20;
        if(st>=1){var m=Math.round(a.V*.998*10)/10;
          label(c,'질량',bx,190,'#9fd3ff',24,'left',800);c.fillStyle='rgba(255,255,255,.1)';rr(c,bx,204,180,22,8);c.fill();c.fillStyle='#9fd3ff';rr(c,bx,204,180*a.V/200,22,8);c.fill();label(c,m.toFixed(1)+' g',bx+180,252,'#9fd3ff',22,'right',800);
          label(c,'부피',bx,296,'#9fd3ff',24,'left',800);c.fillStyle='rgba(255,255,255,.1)';rr(c,bx,310,180,22,8);c.fill();c.fillStyle='#9fd3ff';rr(c,bx,310,180*a.V/200,22,8);c.fill();label(c,a.V+' mL',bx+180,358,'#9fd3ff',22,'right',800)}
        if(st>=2){therm(a.x-90,640,170,100,'#ff9f0a');label(c,'끓는 온도 100 °C',a.x-90,700,'#7cf29a',24,'center',900);
          label(c,'끓기까지 '+(i?'5분 20초':'1분 20초'),a.x+70,600,'#ffb4a8',22,'center',700)}
      });
      if(st>=3)tag(c,'양이 달라도 일정한 값 → 물질의 특성',W/2,60,'#ffd60a',30);
      else if(st===2)tag(c,'1기압 · 같은 세기의 불',W/2,60,'#c7d2e0',24);
    }else{
      /* 높은 산: 압력이 낮아 100 °C보다 낮은 온도에서 끓음 */
      var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1b2a44');g.addColorStop(1,'#0d1520');c.fillStyle=g;c.fillRect(0,0,W,H);
      c.fillStyle='#3d4b5e';c.beginPath();c.moveTo(-60,760);c.lineTo(330,170);c.lineTo(760,760);c.closePath();c.fill();
      c.fillStyle='#e8eef6';c.beginPath();c.moveTo(330,170);c.lineTo(262,272);c.lineTo(300,262);c.lineTo(330,284);c.lineTo(362,262);c.lineTo(398,272);c.closePath();c.fill();
      c.fillStyle='#4c5b70';c.beginPath();c.moveTo(560,760);c.lineTo(930,330);c.lineTo(1200,760);c.closePath();c.fill();
      c.fillStyle='#2a3646';c.fillRect(0,690,W,70);
      c.save();c.translate(800,610);c.scale(.9,.9);plate1(c,0,0,true);PR1.flask(c,0,0,.45,{bub:true,t:t});c.restore();
      tag(c,'높은 산 위 · 압력이 낮아요',800,410,'#9fd3ff',28);
      tag(c,'물이 100 °C보다 낮은 온도에서 끓어요',W/2,60,'#ffb4a8',28);
      tag(c,'특성을 말할 때는 조건(압력·온도)을 함께',560,330,'#ffd60a',26)}
    label(c,'질량·부피 막대와 기구 크기는 화면에 맞게 그렸어요',W-20,H-12,'rgba(255,255,255,.5)',18,'right',600);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-prop',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* ---------- 도입 · 강물 위 통나무와 돌멩이 (밀도 값 없음) ---------- */
(function(){
  var cv=$('#sinkCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  var LOG={kind:'log',w:330,h:84},SW={kind:'wood',w:70,h:30};
  function draw(t){now=t;c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();
    var g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'#24406a');g.addColorStop(1,'#3a5f8a');c.fillStyle=g;c.fillRect(0,0,W,300);
    water1(c,0,W,300,H);c.fillStyle='#5d4c3a';c.fillRect(0,700,W,60);
    if(st<4){
      var bob=Math.sin(t*1.6)*3;
      PR1.thing(c,LOG,120,300-LOG.h*.5+bob);
      if(st>=1)tag(c,'크고 무거운 통나무',285,170,'#9fd3ff',28);
      var sy=Math.min(682,260+((t*60)%520));if(st>=2){stone1(c,820,st>=2?sy:240,22);tag(c,'작고 가벼운 돌멩이',820,170,'#ffd60a',28)}
      if(st>=3){PR1.thing(c,SW,660,300-SW.h*.5+bob*.6);PR1.thing(c,{kind:'wood',w:150,h:50},480,300-25+bob*.8);tag(c,'크기가 달라도 모두 떠요',600,250,'#7cf29a',26)}
    }else{
      label(c,'1 cm³마다 질량을 비교해 봐요',W/2,130,'#ffd60a',32,'center',900);
      c.save();c.globalAlpha=.95;cubes(c,250,330,3,3,90,'철','?');cubes(c,620,330,3,3,90,'알루미늄','?');c.restore();
      label(c,'같은 부피의 칸',W/2,650,'#c7d2e0',24,'center',700)}
    label(c,'크기는 화면에 맞게 줄였어요',W-20,H-14,'rgba(255,255,255,.55)',20,'right',600);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-sink',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;draw(0)}});
})();

/* ---------- 개념 · 밀도 (1 cm³ 칸 모형, 자르기, 철과 알루미늄) ---------- */
(function(){
  var cv=$('#densCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0,S=84;
  function info(x,y,lines,col){lines.forEach(function(s,i){label(c,s,x,y+i*40,i===lines.length-1?(col||'#ffd60a'):'#e8eef6',26,'center',i===lines.length-1?900:700)})}
  function draw(t){now=t;c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    if(st<=1){cubes(c,392,120,4,2,S,'철','7.9 g');info(560,380,['철 덩어리 · 1 cm³ 칸 8개','질량 63.2 g ÷ 부피 8 cm³','= 7.9 g/cm³'])}
    else if(st===2){var u=Math.min(1,t/1.6),dx=110*u;
      cubes(c,392-dx,120,2,2,S,'철','7.9 g');cubes(c,560+dx,120,2,2,S,'철','7.9 g');
      if(u>=1){info(310,380,['왼쪽 조각','31.6 g ÷ 4 cm³','= 7.9 g/cm³']);info(810,380,['오른쪽 조각','31.6 g ÷ 4 cm³','= 7.9 g/cm³']);
        tag(c,'질량도 부피도 반 → 밀도 그대로',W/2,600,'#7cf29a',28)}}
    else if(st===3){cubes(c,120,120,4,2,S,'철','7.9 g');cubes(c,660,120,4,2,S,'알루미늄','2.7 g');
      info(288,380,['철 · 부피 8 cm³','질량 63.2 g','밀도 7.9 g/cm³']);info(828,380,['알루미늄 · 부피 8 cm³','질량 21.6 g','밀도 2.7 g/cm³']);
      tag(c,'부피가 같아도 질량이 달라요 → 물질 구분',W/2,600,'#9fd3ff',28)}
    else{var k=1+.06*(.5-.5*Math.cos(t*1.6));
      c.save();c.translate(560,200);c.scale(k,k);cubes(c,-2*S,-S,4,2,S,'철','');c.restore();
      c.fillStyle='rgba(255,120,60,.35)';rr(c,360,370,400,14,7);c.fill();
      info(560,430,['가열하면 질량은 그대로, 부피는 조금 ▲','밀도는 조금 ▼'],'#ffb4a8');
      tag(c,'밀도를 쓸 때 온도·압력을 함께 적어요',W/2,600,'#ffd60a',26);
      label(c,'부피 변화는 과장했어요',W/2,660,'rgba(255,255,255,.55)',20,'center',600)}
    label(c,'칸 하나 = 1 cm³ (화면에 맞게 키움)',W-20,H-12,'rgba(255,255,255,.5)',18,'right',600);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-dens',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;draw(0)}});
})();

/* ---------- 개념 · 뜨고 가라앉기와 생활 속 이용 (사람은 그리지 않음) ---------- */
(function(){
  var cv=$('#useCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function cup(x,y,w,h,oilFirst,u){ /* u 0~1 붓기 진행 · 결과는 항상 식용유 위 */
    c.fillStyle='rgba(200,225,255,.07)';c.fillRect(x,y,w,h);
    var wa=h*.45,oi=h*.3,b=y+h;
    var wv=oilFirst?Math.max(0,(u-.5)*2):Math.min(1,u*2),ov=oilFirst?Math.min(1,u*2):Math.max(0,(u-.5)*2);
    var wh=wa*wv,oh=oi*ov;
    c.fillStyle='rgba(50,130,230,.7)';c.fillRect(x+3,b-wh,w-6,wh);
    c.fillStyle='rgba(245,200,70,.8)';c.fillRect(x+3,b-wh-oh,w-6,oh);
    c.strokeStyle='rgba(225,240,255,.9)';c.lineWidth=4;c.beginPath();c.moveTo(x,y);c.lineTo(x,b);c.lineTo(x+w,b);c.lineTo(x+w,y);c.stroke();
    if(u>=1){tag(c,'식용유',x+w+62,b-wa-oi/2+8,'#ffd60a',22);tag(c,'물',x+w+40,b-wa/2+8,'#9fd3ff',22)}}
  function blimp(c,x,y){var g=c.createLinearGradient(0,y-60,0,y+60);g.addColorStop(0,'#e6ebf2');g.addColorStop(1,'#9aa6b6');c.fillStyle=g;c.beginPath();c.ellipse(x,y,200,62,0,0,TAU2);c.fill();
    c.fillStyle='#7d8899';c.beginPath();c.moveTo(x-170,y);c.lineTo(x-235,y-48);c.lineTo(x-220,y);c.lineTo(x-235,y+48);c.closePath();c.fill();
    c.fillStyle='#4c5666';rr(c,x-40,y+56,80,26,8);c.fill();c.fillStyle='#bfe3ff';for(var i=0;i<3;i++){rr(c,x-30+i*22,y+62,16,12,3);c.fill()}}
  function belt(c,x,y){c.fillStyle='#2f3a48';rr(c,x-130,y,260,26,10);c.fill();for(var i=0;i<4;i++){var g=c.createLinearGradient(0,y-12,0,y+40);g.addColorStop(0,'#8a8f98');g.addColorStop(1,'#4d525a');c.fillStyle=g;rr(c,x-110+i*58,y-10,44,46,6);c.fill();label(c,'납',x-88+i*58,y+22,'#fff',20,'center',800)}
    c.fillStyle='#b8c0cb';rr(c,x+122,y+2,22,22,4);c.fill()}
  function draw(t){now=t;c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    if(st<=1){water1(c,160,960,260,640);c.strokeStyle='rgba(225,240,255,.85)';c.lineWidth=5;c.beginPath();c.moveTo(160,140);c.lineTo(160,640);c.lineTo(960,640);c.lineTo(960,140);c.stroke();
      PR1.thing(c,{kind:'wood',w:150,h:56},260,260-28);PR1.thing(c,{kind:'foam',w:110,h:50},470,258);
      var ay=Math.min(640-40,300+((t*80)%360));c.save();c.globalAlpha=1;PR1.thing(c,{kind:'al',w:44,h:40},700,ay);c.restore();PR1.thing(c,{kind:'nail',w:80,h:12},800,628);
      tag(c,'밀도가 물보다 작으면 위로',360,80,'#7cf29a',26);tag(c,'밀도가 물보다 크면 아래로',740,200,'#ffb4a8',26)}
    else if(st===2){var u=Math.min(1,t/3);cup(220,200,200,380,false,u);cup(660,200,200,380,true,u);
      label(c,'물 먼저 → 식용유',320,640,'#e8eef6',24,'center',800);label(c,'식용유 먼저 → 물',760,640,'#e8eef6',24,'center',800);
      if(u>=1)tag(c,'순서와 관계없이 식용유가 위',W/2,120,'#ffd60a',28)}
    else if(st===3){water1(c,0,W,200,H);var by=Math.min(560,240+t*70);belt(c,560,by);tag(c,'물보다 밀도가 큰 납 → 쉽게 가라앉아요',W/2,120,'#9fd3ff',28)}
    else{var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1d3a66');g.addColorStop(1,'#4a77a8');c.fillStyle=g;c.fillRect(0,0,W,H);
      var yy=380-Math.min(1,t/4)*140+Math.sin(t)*6;blimp(c,600,yy);c.fillStyle='#2b4a2c';c.fillRect(0,690,W,70);
      tag(c,'공기보다 밀도가 작은 헬륨 → 떠올라요',W/2,110,'#ffb4a8',28)}
    label(c,'크기·움직임은 화면에 맞게 그렸어요',W-20,H-12,'rgba(255,255,255,.55)',18,'right',600);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-use',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;draw(0)}});
})();

/* ---------- 표지: 물 위의 큰 통나무, 천천히 가라앉는 작은 못, 끓는 플라스크 (숫자·정답 없음) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0f1a2a');g.addColorStop(1,'#1c2c42');c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 수조 */
  var x0=900,x1=1800,ys=380,y1=720;
  c.fillStyle='rgba(200,225,255,.06)';c.fillRect(x0,200,x1-x0,y1-200);water1(c,x0,x1,ys,y1);
  c.strokeStyle='rgba(225,240,255,.8)';c.lineWidth=6;c.beginPath();c.moveTo(x0,200);c.lineTo(x0,y1);c.lineTo(x1,y1);c.lineTo(x1,200);c.stroke();
  PR1.thing(c,{kind:'log',w:420,h:100},1000,ys-50+Math.sin(t*1.3)*4);
  var ny=ys-20+((t*40)%(y1-ys));PR1.thing(c,{kind:'nail',w:90,h:14},1560,Math.min(y1-18,ny));
  c.fillStyle='rgba(40,120,220,.2)';c.fillRect(x0,ys,x1-x0,y1-ys);
  /* 실험대와 끓는 플라스크 */
  c.fillStyle='#252e3d';c.fillRect(0,720,W,360);
  c.save();c.translate(760,712);c.scale(1.02,1.02);plate1(c,0,0,true);PR1.flask(c,0,0,.55,{bub:true,t:t});c.restore();
  var sh=c.createLinearGradient(0,0,W*.55,0);sh.addColorStop(0,'rgba(8,12,20,.8)');sh.addColorStop(1,'rgba(8,12,20,0)');c.fillStyle=sh;c.fillRect(0,0,W*.55,H);
};

/* ---------- 정리 카드 ---------- */
END=[
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');
   c.save();c.translate(130,240);c.scale(.62,.62);plate1(c,0,0,true);PR1.flask(c,0,0,.25,{bub:true,t:t});c.restore();
   c.save();c.translate(360,240);c.scale(.62,.62);plate1(c,0,0,true);PR1.flask(c,0,0,.78,{bub:true,t:t});c.restore();
   label(c,'적은 물',130,104,'#e8eef6',Math.round(w*.04),'center',800);label(c,'많은 물',360,104,'#e8eef6',Math.round(w*.04),'center',800);
   label(c,'끓는 온도는 같아요',w/2,40,'#7cf29a',Math.round(w*.05),'center',900)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var ph=Math.floor(t/3)%2,u=ph?Math.min(1,(t%3)/1):0,s=50,dx=30*u;
   if(!ph)cubes(c,w/2-2*s,110,4,2,s,'철','');else{cubes(c,w/2-2*s-dx,110,2,2,s,'철','');cubes(c,w/2+dx,110,2,2,s,'철','')}
   label(c,'밀도 = 질량 ÷ 부피',w/2,40,'#ffd60a',Math.round(w*.05),'center',900);
   label(c,ph?'반으로 잘라도 7.9 g/cm³':'철 7.9 g/cm³',w/2,262,'#e8eef6',Math.round(w*.042),'center',800)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var x0=40,x1=w-40,os=120,ws=160,y1=h-20;
   water1(c,x0,x1,ws,y1);c.fillStyle='rgba(245,200,70,.75)';c.fillRect(x0,os,x1-x0,ws-os);
   PR1.thing(c,{kind:'wood',w:100,h:36},90,os+2);
   var ny=Math.min(y1-14,ws-40+((t*30)%(y1-ws+40)));PR1.thing(c,{kind:'nail',w:60,h:10},320,ny);
   c.strokeStyle='rgba(225,240,255,.8)';c.lineWidth=3;c.beginPath();c.moveTo(x0,70);c.lineTo(x0,y1);c.lineTo(x1,y1);c.lineTo(x1,70);c.stroke();
   label(c,'밀도가 작을수록 위에',w/2,44,'#7cf29a',Math.round(w*.05),'center',900)}
];
}catch(e){console.error(e)}
runScenes();
