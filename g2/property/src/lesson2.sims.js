/* 물질의 특성 2차시 「용해와 용해도」 · 장면 그림과 실험 연결
   실험: pr2-core.js 의 PR2.createStir (녹이고 저어 보기) · PR2.createCool (고체가 생기기 시작하는 온도) · PR2.createCurve (용해도 곡선 그리기)
   과학 약속: 용해 = 용질이 용매에 녹아 고르게 섞임(용질 입자 수 그대로). 젓기는 빠르기만 바꿈. 흙탕물은 용해가 아님(가라앉음).
   포화·불포화는 온도와 함께. 용해도 = 어떤 온도에서 용매 100 g에 최대로 녹는 용질의 g 수(물질의 특성, 온도·용매를 함께 씀).
   용해도 곡선: 곡선 위 = 포화, 아래 = 불포화, 식히면 곡선과 만나는 온도부터 석출. 석출되는 양은 계산해 보여 주지 않는다(지도서 유의점).
   도입·표지에는 정답 문구·숫자를 그리지 않는다. 크기·시간은 과장(화면에 밝힘). 사람은 그리지 않는다.
   이 차시에서 다루지 않음: 기체의 용해도(3차시), 녹는점·끓는점(4차시), 순물질·혼합물(5차시), 용해도 차를 이용한 분리·재결정(6차시), 석출량 계산, 과포화 용액.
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
bindLab('sc-stir','#stirCv','#stirLog','#stirRe',function(){return PR2.createStir()});
bindLab('sc-cool','#coolCv','#coolLog','#coolRe',function(){return PR2.createCool()});
bindLab('sc-curve','#curveCv','#curveLog','#curveRe',function(){return PR2.createCurve()});
}catch(e){console.error(e)}

try{
var TAU2=6.2832;
function hsh(i){var s=Math.sin(i*12.9898+4.1414)*43758.5453;return s-Math.floor(s)}
/* 비커 속 액체 (밑 가운데 x, 밑 y, 폭 w, 액체 높이 h, 색) */
function liquid(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x-w/2+3,y-h,w-6,h-2);c.fillStyle='rgba(210,240,255,.8)';c.fillRect(x-w/2+3,y-h,w-6,3)}
function wP(c,x,y,r){c.strokeStyle='rgba(190,225,255,.9)';c.lineWidth=2.2;c.beginPath();c.arc(x,y,r||7,0,TAU2);c.stroke()}
function sP(c,x,y,s,col){s=s||9;c.fillStyle=col||'#2f86f0';c.strokeStyle='#cfe6ff';c.lineWidth=1.6;c.beginPath();c.moveTo(x,y-s);c.lineTo(x+s*.9,y);c.lineTo(x,y+s);c.lineTo(x-s*.9,y);c.closePath();c.fill();c.stroke()}
/* 고르게 퍼진 위치 (u: 0 결정 → 1 고르게) */
function spread(i,u,box,t){var hx=box.x+box.w*(.08+.84*hsh(i*3+1)),hy=box.y+box.h*(.08+.84*hsh(i*7+2)),lx=box.x+box.w/2+((i%6)-2.5)*20,ly=box.y+box.h-16-Math.floor(i/6)*18;
  var k=Math.min(1,Math.max(0,u*1.6-hsh(i*5)*.6));return {x:lx+(hx-lx)*k+Math.sin(t*2+i)*3*k,y:ly+(hy-ly)*k+Math.cos(t*1.7+i*2)*3*k,d:k>.05}}
function swirl(c,x,y,w,t,a){c.strokeStyle='rgba(255,255,255,'+(a||.45)+')';c.lineWidth=2.5;for(var k=0;k<3;k++){var g=t*5+k*2.1;c.beginPath();c.ellipse(x,y+k*30,w-k*10,9,0,g,g+2.6);c.stroke()}}
function sugarPile(c,x,y,w,amt,seed){PR2.pile(c,x,y,w,amt,'wh',seed||3)}

/* ---------- 도입 · 설탕을 계속 넣으면 (정답 문구 없음) ---------- */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function draw(t){now=t;c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();
    PR2.bench(c,W,H,640);
    if(st<=2){var bx=560,by=640,bw=300,bh=330;
      liquid(c,bx,by,bw,200,'rgba(120,180,240,.38)');
      /* 숟가락이 설탕을 넣음 */
      var n=st<=1?1:6,cyc=st<=1?6:10,u=(t%cyc)/cyc;
      if(st<=1){var fall=Math.min(1,t/1.2);for(var j=0;j<12;j++){var px=bx-30+j*5,py=200+fall*(by-200)-j*4;if(fall<1)c.fillStyle='#f2f5f8',c.fillRect(px,py,6,4)}
        var left=Math.max(0,1-Math.max(0,t-1.2)/3.5);if(t>1.2)sugarPile(c,bx,by-2,bw-60,.35*left,5);if(t>1.2&&left>0)swirl(c,bx,by-160,110,t)}
      else{sugarPile(c,bx,by-2,bw-60,.55+.05*Math.sin(t),5);swirl(c,bx,by-160,110,t);
        var k=Math.min(6,1+Math.floor(t/1.2));label(c,'설탕 '+k+'숟가락째',bx,150,'#e8eef6',30,'center',800)}
      PR2.beakerGlass(c,bx,by,bw,bh);
      if(st<=1)PR2.spoon(c,bx-40+Math.min(1,t)*10,180,'wh');else PR2.rod(c,bx+20+Math.sin(t*5)*14,by-20,bx+70,by-360);
      if(st===1)tag(c,'저으면 보이지 않게 녹아요',bx,90,'#9fd3ff',28);
      if(st===2)tag(c,'아무리 저어도 바닥에 남아요',bx,90,'#ffd60a',28);
    }else if(st===3){
      var L={x:320,y:640},R={x:800,y:640};
      liquid(c,L.x,L.y,260,200,'rgba(140,100,60,.75)');for(var i=0;i<40;i++){c.fillStyle='rgba(110,80,45,.9)';c.beginPath();c.arc(L.x-110+hsh(i)*220,L.y-190+((hsh(i*3)+t*.03)%1)*180,2+2*hsh(i*5),0,TAU2);c.fill()}
      PR2.beakerGlass(c,L.x,L.y,260,300);
      liquid(c,R.x,R.y,260,200,'rgba(120,180,240,.38)');PR2.beakerGlass(c,R.x,R.y,260,300);
      label(c,'흙 + 물',L.x,700,'#e8eef6',28,'center',800);label(c,'설탕 + 물',R.x,700,'#e8eef6',28,'center',800);
      tag(c,'둘 다 「녹은」 걸까?',W/2,110,'#7cf29a',30);
    }else{
      /* 얼음이 녹는 것 vs 설탕이 물에 녹는 것 */
      var u=Math.min(1,t/5);c.fillStyle='#3a414d';rr(c,170,560,300,18,9);c.fill();
      c.fillStyle='rgba(120,180,240,.45)';c.beginPath();c.ellipse(320,560,60+90*u,12+8*u,0,0,TAU2);c.fill();
      var s=110*(1-.7*u);c.fillStyle='rgba(220,240,255,.85)';rr(c,320-s/2,560-s,s,s,14);c.fill();c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=3;c.stroke();
      label(c,'얼음이 녹아요',320,640,'#e8eef6',28,'center',800);
      liquid(c,800,600,240,170,'rgba(120,180,240,.38)');sugarPile(c,800,598,180,.3*(1-u),7);if(u<1)swirl(c,800,470,90,t);PR2.beakerGlass(c,800,600,240,260);
      label(c,'설탕이 물에 녹아요',800,660,'#e8eef6',28,'center',800);
      tag(c,'같은 「녹는다」일까?',W/2,110,'#ffd60a',30)}
    label(c,'크기·시간은 실제와 달라요',W-20,H-14,'rgba(255,255,255,.55)',20,'right',600);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;draw(0)}});
})();

/* ---------- 개념 · 용해와 용액 (입자 모형, 용매·용질·용액, 흙탕물, 젓기) ---------- */
(function(){
  var cv=$('#solCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function particleBox(box,u,t,np,col){c.fillStyle='rgba(40,110,210,'+(.05+.12*u)+')';rr(c,box.x,box.y,box.w,box.h,16);c.fill();c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;c.stroke();
    for(var i=0;i<60;i++)wP(c,box.x+box.w*(.05+.9*hsh(i*11+3))+Math.sin(t*1.5+i)*4,box.y+box.h*(.05+.9*hsh(i*13+1))+Math.cos(t*1.3+i)*4,6);
    for(var j=0;j<np;j++){var p=spread(j,u,box,t);sP(c,p.x,p.y,9,col)}}
  function draw(t){now=t;c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    if(st<=1){var u=Math.min(1,t/7),box={x:220,y:110,w:680,h:500};particleBox(box,u,t,24);
      label(c,'○ 물 입자   ◆ 황산 구리(Ⅱ) 입자',W/2,700,'#c7d2e0',26,'center',700);
      tag(c,'◆ 24개 → 녹아도 24개',W/2,70,'#ffd60a',28);
      if(u>=1)tag(c,'용질 입자가 물 입자 사이에 고르게 섞여요',W/2,650,'#7cf29a',26)}
    else if(st===2){var bx=760,by=600;
      liquid(c,bx,by,280,210,'rgba(40,120,230,.62)');PR2.beakerGlass(c,bx,by,280,300);
      c.fillStyle='rgba(120,180,240,.45)';c.fillRect(130,330,120,200);c.strokeStyle='rgba(225,240,255,.9)';c.lineWidth=4;c.strokeRect(130,300,120,230);
      PR2.spoon(c,190,200,'cu');
      arrow(c,300,250,560,360,'#ffd60a',6);arrow(c,300,440,560,450,'#9fd3ff',6);
      tag(c,'용질 · 황산 구리(Ⅱ)',190,140,'#ffd60a',26);tag(c,'용매 · 물',190,590,'#9fd3ff',26);
      tag(c,'용액 · 황산 구리(Ⅱ) 수용액',bx,250,'#7cf29a',26);label(c,'용매가 물인 용액 = 수용액',bx,670,'#c7d2e0',24,'center',700)}
    else if(st===3){var cyc=9,u2=(t%cyc)/cyc,L={x:300,y:600},R={x:800,y:600},s=Math.max(0,1-u2*1.4);
      liquid(c,L.x,L.y,260,210,'rgba(140,100,60,'+(.12+.62*s)+')');for(var i=0;i<40*s;i++){c.fillStyle='rgba(110,80,45,.9)';c.beginPath();c.arc(L.x-110+hsh(i)*220,L.y-200+hsh(i*3)*190*(1-.2*u2)+u2*100,2+2*hsh(i*5),0,TAU2);c.fill()}
      c.fillStyle='#6b4b2e';c.fillRect(L.x-127,L.y-4-14*(1-s),254,4+14*(1-s));PR2.beakerGlass(c,L.x,L.y,260,300);
      liquid(c,R.x,R.y,260,210,'rgba(40,120,230,.55)');PR2.beakerGlass(c,R.x,R.y,260,300);
      label(c,'흙 + 물',L.x,660,'#e8eef6',26,'center',800);label(c,'황산 구리(Ⅱ) + 물',R.x,660,'#e8eef6',26,'center',800);
      label(c,'시간 '+(u2<.15?'처음':u2<.6?'조금 뒤':'한참 뒤'),W/2,90,'#c7d2e0',26,'center',700);
      if(u2>.6){tag(c,'흙은 가라앉아요 → 용해 아님',L.x,180,'#d9b48a',24);tag(c,'고르게 섞여 있어요 → 용해',R.x,180,'#9fd3ff',24)}}
    else{var A={x:300,y:560},B={x:800,y:560},ua=Math.min(1,t/2.5),ub=Math.min(1,t/9);
      [[A,ua,true],[B,ub,false]].forEach(function(q){var p=q[0],u3=q[1];liquid(c,p.x,p.y,240,190,'rgba(40,120,230,'+(.18+.45*u3)+')');PR2.pile(c,p.x,p.y-2,180,.5-.3*u3,'cu',11);if(q[2]&&u3<1)swirl(c,p.x,p.y-150,90,t);PR2.beakerGlass(c,p.x,p.y,240,270)});
      PR2.rod(c,A.x+10+Math.sin(t*6)*12,A.y-20,A.x+60,A.y-330);
      label(c,'저었을 때',A.x,620,'#e8eef6',26,'center',800);label(c,'젓지 않을 때',B.x,620,'#e8eef6',26,'center',800);
      label(c,ua>=1?'빨리 끝남':'녹는 중…',A.x,670,ua>=1?'#7cf29a':'#c7d2e0',24,'center',700);label(c,ub>=1?'천천히 끝남':'녹는 중…',B.x,670,ub>=1?'#7cf29a':'#c7d2e0',24,'center',700);
      if(ub>=1)tag(c,'남은 양은 같아요 · 젓기는 빠르기만 바꿔요',W/2,90,'#ffd60a',26)}
    label(c,st<=1?'입자 크기·움직임은 과장했어요':'크기·시간은 실제와 달라요',W-20,H-12,'rgba(255,255,255,.5)',18,'right',600);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-sol',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;draw(0)}});
})();

/* ---------- 개념 · 포화 용액과 불포화 용액 ---------- */
(function(){
  var cv=$('#satCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function draw(t){now=t;c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    if(st<=1){/* 넣은 숟가락 수 vs 녹은 숟가락 수 (예시: 5숟가락에서 한계) */
      var k=Math.min(8,t/0.9),bx=250,by=600;
      liquid(c,bx,by,240,190,'rgba(40,120,230,'+(.15+.5*Math.min(5,k)/5)+')');PR2.pile(c,bx,by-2,180,Math.max(0,k-5)/4,'cu',4);PR2.beakerGlass(c,bx,by,240,280);
      label(c,'넣은 양 '+Math.floor(k)+'숟가락',bx,660,'#e8eef6',26,'center',800);
      var G={x0:520,x1:1040,y0:130,y1:560};c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2;c.beginPath();c.moveTo(G.x0,G.y0);c.lineTo(G.x0,G.y1);c.lineTo(G.x1,G.y1);c.stroke();
      for(var i=0;i<=8;i+=2){label(c,''+i,G.x0+(G.x1-G.x0)*i/8,G.y1+30,'#aeb8c6',20,'center',600)}for(var j=0;j<=6;j+=2)label(c,''+j,G.x0-12,G.y1-(G.y1-G.y0)*j/6+7,'#aeb8c6',20,'right',600);
      label(c,'넣은 숟가락 수',G.x1,G.y1+62,'#c7d2e0',22,'right',700);label(c,'녹은 숟가락 수',G.x0-10,G.y0-20,'#c7d2e0',22,'left',700);
      c.strokeStyle='#ffd60a';c.lineWidth=5;c.beginPath();for(var x=0;x<=k;x+=.05){var y=Math.min(x,5),px=G.x0+(G.x1-G.x0)*x/8,py=G.y1-(G.y1-G.y0)*y/6;if(x)c.lineTo(px,py);else c.moveTo(px,py)}c.stroke();
      if(k>6)tag(c,'더 넣어도 녹은 양은 그대로',(G.x0+G.x1)/2+90,G.y0+20,'#ffd60a',24)}
    else if(st===2||st===3){var sat=st===2,bx=380,by=610;
      liquid(c,bx,by,300,220,'rgba(40,120,230,'+(sat?.72:.32)+')');if(sat)PR2.pile(c,bx,by-2,240,.45,'cu',6);PR2.beakerGlass(c,bx,by,300,320);
      tag(c,sat?'포화 용액 · 최대로 녹아 있어요':'불포화 용액 · 더 녹일 수 있어요',bx,180,sat?'#7cf29a':'#9fd3ff',28);
      if(sat){label(c,'더 넣은 용질은',820,330,'#e8eef6',28,'center',800);label(c,'바닥에 남아요',820,374,'#e8eef6',28,'center',800);arrow(c,700,400,520,580,'#ffd60a',5)}
      else{var u=(t%4)/4;PR2.spoon(c,440,250,'cu');for(var q=0;q<8;q++){var py=280+u*200-q*6;if(py<by-30){c.fillStyle='#2f86f0';c.fillRect(420+q*5,py,6,4)}}
        label(c,'넣으면 더 녹아요',820,420,'#e8eef6',28,'center',800)}
      label(c,'물 50 g · 20 °C',bx,670,'#c7d2e0',24,'center',700)}
    else{/* 온도 높이기 · 물 더 넣기 (질산 칼륨) */
      var u4=Math.min(1,t/5),A={x:300,y:580},B={x:800,y:580};
      liquid(c,A.x,A.y,240,180,'rgba(120,180,240,.4)');PR2.pile(c,A.x,A.y-2,180,.45*(1-u4),'wh',8);PR2.beakerGlass(c,A.x,A.y,240,260);PR2.heater(c,A.x,A.y+12,280,true);
      label(c,'온도 '+Math.round(20+20*u4)+' °C',A.x,250,'#ffb06b',28,'center',800);
      liquid(c,B.x,B.y,240,140+80*u4,'rgba(120,180,240,.4)');PR2.pile(c,B.x,B.y-2,180,.45*(1-u4),'wh',9);PR2.beakerGlass(c,B.x,B.y,240,260);
      c.fillStyle='rgba(120,180,240,.6)';if(u4<1)c.fillRect(B.x+40,190,10,B.y-200-(140+80*u4)+40);
      label(c,'물을 더 넣기',B.x,250,'#9fd3ff',28,'center',800);
      label(c,'질산 칼륨 포화 용액에서 시작',W/2,110,'#c7d2e0',24,'center',700);
      if(u4>=1)tag(c,'남은 고체가 녹아 → 불포화 용액',W/2,175,'#ffb4a8',26)}
    label(c,'그릇 크기는 화면에 맞게 그렸어요',W-20,H-12,'rgba(255,255,255,.5)',18,'right',600);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-sat',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;draw(0)}});
})();

/* ---------- 개념 · 용해도 ---------- */
(function(){
  var cv=$('#solubCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function draw(t){now=t;c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    if(st<=1){var bx=420,by=600;liquid(c,bx,by,300,220,'rgba(120,180,240,.4)');PR2.pile(c,bx,by-2,240,.25,'wh',3);PR2.beakerGlass(c,bx,by,300,320);
      tag(c,'용매 100 g',bx,240,'#9fd3ff',30);c.fillStyle='#ff6b6b';c.fillRect(bx+90,250,8,320);c.beginPath();c.arc(bx+94,575,10,0,TAU2);c.fill();
      label(c,'어떤 온도',bx+170,300,'#ffb06b',26,'left',800);
      label(c,'최대로 녹을 수 있는',830,420,'#e8eef6',28,'center',800);label(c,'용질의 g 수',830,464,'#ffd60a',34,'center',900);label(c,'= 용해도',830,516,'#ffd60a',34,'center',900)}
    else if(st===2){var u=Math.min(1,t/2.5);
      PR2.tube(c,200,430,220,48,.52,{});PR2.tube(c,340,430,220,48,.84,{});label(c,'(가)',200,470,'#e8eef6',26,'center',800);label(c,'(다)',340,470,'#e8eef6',26,'center',800);
      label(c,'물 10 g',200,512,'#c7d2e0',22,'center',700);label(c,'질산 칼륨 5 g',200,544,'#c7d2e0',22,'center',700);label(c,'물 20 g',380,512,'#c7d2e0',22,'center',700);label(c,'질산 칼륨 10 g',380,544,'#c7d2e0',22,'center',700);
      tag(c,'둘 다 약 30 °C에서 고체가 생기기 시작',270,140,'#ffd60a',24);
      arrow(c,440,380,560,380,'#9fd3ff',6);label(c,'×10 / ×5',500,350,'#9fd3ff',24,'center',800);
      var bx=800,by=600;liquid(c,bx,by,280,200,'rgba(120,180,240,.4)');PR2.beakerGlass(c,bx,by,280,300);
      label(c,'물 100 g',bx,250,'#9fd3ff',28,'center',800);if(u>=1){tag(c,'약 30 °C에서 최대 약 50 g',bx,680,'#7cf29a',26)}}
    else if(st===3){var G={x0:220,x1:1000,y0:150,y1:560},D=[['질산 나트륨',PR2.sol('질산 나트륨',20)],['염화 나트륨',PR2.sol('염화 나트륨',20)],['질산 칼륨',PR2.sol('질산 칼륨',20)],['붕산',PR2.sol('붕산',20)]],u2=Math.min(1,t/2);
      label(c,'20 °C · 물 100 g에 최대로 녹는 양',W/2,90,'#e8eef6',28,'center',800);
      c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2;c.beginPath();c.moveTo(G.x0,G.y1);c.lineTo(G.x1,G.y1);c.stroke();
      D.forEach(function(d,i){var s=PR2.STYLE[d[0]],x=G.x0+40+i*190,h=(G.y1-G.y0)*d[1]/100*u2;c.fillStyle=s.col;c.globalAlpha=.85;c.fillRect(x,G.y1-h,120,h);c.globalAlpha=1;
        label(c,(d[1]<10?d[1].toFixed(1):Math.round(d[1]*10)/10)+' g',x+60,G.y1-h-14,'#fff',24,'center',800);label(c,s.mk+' '+d[0],x+60,G.y1+36,s.col,22,'center',800)});
      if(u2>=1)tag(c,'물질마다 달라요 → 물질의 특성',W/2,660,'#7cf29a',26)}
    else{var A={x:320,y:580},B={x:800,y:580};
      liquid(c,A.x,A.y,240,180,'rgba(120,180,240,.4)');PR2.beakerGlass(c,A.x,A.y,240,260);
      liquid(c,B.x,B.y,240,180,'rgba(235,235,250,.22)');PR2.pile(c,B.x,B.y-2,180,.35,'wh',4);PR2.beakerGlass(c,B.x,B.y,240,260);
      label(c,'소금 + 물',A.x,640,'#e8eef6',26,'center',800);label(c,'소금 + 에탄올',B.x,640,'#e8eef6',26,'center',800);
      label(c,'잘 녹아요',A.x,280,'#9fd3ff',26,'center',800);label(c,'거의 녹지 않아요',B.x,280,'#ffb4a8',26,'center',800);
      tag(c,'용해도는 온도와 용매를 함께 써요',W/2,110,'#ffd60a',26);label(c,'소금의 용해도 · 20 °C 물에서 약 36 g',W/2,690,'#c7d2e0',22,'center',700)}
    label(c,'값은 대략적인 자료값 · 크기는 화면에 맞게',W-20,H-12,'rgba(255,255,255,.5)',18,'right',600);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-solub',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;draw(0)}});
})();

/* ---------- 개념 · 용해도 곡선 읽기 ---------- */
(function(){
  var cv=$('#curvecCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  var G={x0:130,x1:690,y0:90,y1:610,tmax:80,mmax:180,tstep:10,mstep:20};
  function mini(bx,by,dis,solid,cry,t){liquid(c,bx,by,180,140,'rgba(120,180,240,.4)');if(solid>0)PR2.pile(c,bx,by-2,140,solid,'wh',2);if(cry>0)PR2.needles(c,bx-80,bx+80,by-130,by-10,Math.round(4+24*cry),t,3);PR2.beakerGlass(c,bx,by,180,200)}
  function draw(t){now=t;c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    var A=PR2.axes(c,G,{fs:20});
    if(st<=1){['질산 칼륨','질산 나트륨','염화 나트륨','붕산'].forEach(function(n){PR2.curve(c,A,n,0,80,4)});
      [['질산 칼륨',55,155],['질산 나트륨',20,70],['염화 나트륨',12,47],['붕산',60,23]].forEach(function(q){var s=PR2.STYLE[q[0]];tag(c,s.mk+' '+q[0],A.X(q[1]),A.Y(q[2]),s.col,20)});
      label(c,'용매: 물',900,200,'#9fd3ff',28,'center',800);label(c,'온도가 높을수록',900,300,'#e8eef6',26,'center',700);label(c,'대부분 많이 녹아요',900,340,'#e8eef6',26,'center',700)}
    else if(st===2){PR2.curve(c,A,'질산 칼륨',0,80,5);var ph=Math.floor(t/3)%2,m=ph?PR2.sol('질산 칼륨',40):35,px=A.X(40),py=A.Y(m);
      c.fillStyle=ph?'#7cf29a':'#9fd3ff';c.beginPath();c.arc(px,py,13,0,TAU2);c.fill();c.strokeStyle='#0b1320';c.lineWidth=3;c.stroke();
      tag(c,ph?'곡선 위 · 포화 용액':'곡선 아래 · 불포화 용액',px+150,py-24,ph?'#7cf29a':'#9fd3ff',22);
      mini(900,560,1,0,0,t);label(c,'40 °C · 물 100 g',900,620,'#c7d2e0',22,'center',700);label(c,ph?'최대로 녹아 있음':'더 녹일 수 있음',900,330,ph?'#7cf29a':'#9fd3ff',26,'center',800);
      label(c,'● 질산 칼륨',A.X(64),A.Y(150),'#ffd60a',22,'center',800)}
    else if(st===3){PR2.curve(c,A,'질산 칼륨',0,80,5);var T=Math.max(16,64-t*6),m3=64,ts=PR2.tsat('질산 칼륨',64),cap=PR2.sol('질산 칼륨',T),cry=Math.max(0,(m3-cap)/m3);
      c.strokeStyle='rgba(255,255,255,.55)';c.setLineDash([8,8]);c.lineWidth=3;c.beginPath();c.moveTo(A.X(64),A.Y(m3));c.lineTo(A.X(Math.max(T,ts)),A.Y(m3));c.stroke();c.setLineDash([]);
      if(T<ts){c.strokeStyle='#ffd60a';c.lineWidth=5;c.beginPath();for(var x=ts;x>=T;x-=.5){var yy=A.Y(PR2.sol('질산 칼륨',x));if(x===ts)c.moveTo(A.X(x),yy);else c.lineTo(A.X(x),yy)}c.stroke()}
      var py3=A.Y(Math.min(m3,cap));c.fillStyle='#fff';c.beginPath();c.arc(A.X(T),py3,12,0,TAU2);c.fill();
      label(c,'식히는 중 '+Math.round(T)+' °C',A.X(T),py3-24,'#fff',22,'center',800);
      mini(900,560,1,cry>0?Math.min(.5,cry*.8):0,cry>0?Math.min(1,cry*2):0,t);label(c,'물 100 g + 질산 칼륨 64 g',900,620,'#c7d2e0',22,'center',700);
      if(T<ts)tag(c,'곡선과 만나는 온도부터 석출',900,300,'#ffd60a',24);else label(c,'모두 녹아 있어요',900,330,'#9fd3ff',26,'center',800)}
    else{PR2.curve(c,A,'질산 칼륨',0,80,5);PR2.curve(c,A,'염화 나트륨',0,80,5);var u=Math.min(1,t/2);
      [['질산 칼륨',58],['염화 나트륨',64]].forEach(function(q){var n=q[0],s=PR2.STYLE[n],x=A.X(q[1]),y1=A.Y(PR2.sol(n,20)),y2=A.Y(PR2.sol(n,20)+(PR2.sol(n,60)-PR2.sol(n,20))*u);
        c.strokeStyle='rgba(255,255,255,.4)';c.setLineDash([5,6]);c.lineWidth=2;c.beginPath();c.moveTo(A.X(20),y1);c.lineTo(x,y1);c.stroke();c.setLineDash([]);arrow(c,x,y1,x,y2-1,s.col,6)});
      label(c,'20 °C → 60 °C',A.X(40),A.Y(170),'#e8eef6',24,'center',800);
      if(u>=1){tag(c,'● 질산 칼륨 · 크게 늘어요',900,260,'#ffd60a',24);tag(c,'▲ 염화 나트륨 · 조금 늘어요',900,360,'#9fd3ff',24)}}
    label(c,'용매는 물 · 대략적인 자료값',W-20,H-12,'rgba(255,255,255,.5)',18,'right',600);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-curvec',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;t0=0;draw(0)}});
})();

/* ---------- 표지: 파란 알갱이가 물에 퍼지는 비커, 물중탕 속 시험관 (숫자·정답 없음) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0e1a2b');g.addColorStop(1,'#16283f');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<26;i++){var x=(hsh(i*7)*W*.5+W*.48),y=(hsh(i*3)*H*.6+60+Math.sin(t*.6+i)*10);c.globalAlpha=.18;if(i%3)wP(c,x,y,8);else sP(c,x,y,9);c.globalAlpha=1}
  c.fillStyle='#252e3d';c.fillRect(0,740,W,340);
  /* 큰 비커: 위에서 파란 알갱이가 떨어지고 색이 퍼짐 */
  var bx=1360,by=740,bw=440,bh=440,top=by-300;
  c.save();c.beginPath();c.rect(bx-bw/2+4,top,bw-8,by-top-2);c.clip();c.fillStyle='rgba(120,180,240,.32)';c.fillRect(bx-bw/2,top,bw,by-top);
  for(var k=0;k<7;k++){var ph=((t*.12+k/7)%1),px=bx-150+hsh(k*5)*300,py=by-20-ph*260,r=30+ph*120;var gg=c.createRadialGradient(px,py,0,px,py,r);gg.addColorStop(0,'rgba(40,120,230,'+(.35*(1-ph))+')');gg.addColorStop(1,'rgba(40,120,230,0)');c.fillStyle=gg;c.fillRect(px-r,py-r,2*r,2*r)}
  c.fillStyle='rgba(210,240,255,.8)';c.fillRect(bx-bw/2,top,bw,3);
  for(var j=0;j<16;j++){var u=(t*.35+j/16)%1,qx=bx-60+hsh(j*9)*120,qy=top-200+u*(by-top+180);if(qy<by-14){c.fillStyle='#2f86f0';c.save();c.translate(qx,qy);c.rotate(j);c.fillRect(-6,-4,12,8);c.restore()}}
  c.restore();for(var j2=0;j2<8;j2++){var u2=(t*.35+j2/8)%1,qy2=top-200+u2*200;c.fillStyle='#2f86f0';c.save();c.translate(bx-40+hsh(j2*4)*60,qy2);c.rotate(j2);c.fillRect(-6,-4,12,8);c.restore()}
  PR2.beakerGlass(c,bx,by,bw,bh);PR2.heater(c,820,742,380,true);
  PR2.spoon(c,bx-40,top-230,'cu');
  /* 물중탕 속 시험관 */
  var wx=820,wy=740;c.save();c.beginPath();c.rect(wx-160,wy-170,320,168);c.clip();c.fillStyle='rgba(90,160,240,.3)';c.fillRect(wx-160,wy-170,320,170);
  for(var q=0;q<8;q++){var pp=(t*.5+q*.31)%1;c.strokeStyle='rgba(230,245,255,.45)';c.lineWidth=2;c.beginPath();c.arc(wx-120+q*34,wy-8-pp*150,4,0,TAU2);c.stroke()}c.restore();
  PR2.tube(c,wx-50,wy-26,300,52,.32,{});PR2.tube(c,wx+50,wy-26,300,52,.32,{});PR2.beakerGlass(c,wx,wy,340,250);
  var sh=c.createLinearGradient(0,0,W*.55,0);sh.addColorStop(0,'rgba(8,12,20,.85)');sh.addColorStop(1,'rgba(8,12,20,0)');c.fillStyle=sh;c.fillRect(0,0,W*.55,H);
};

/* ---------- 정리 카드 ---------- */
END=[
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var u=Math.min(1,(t%8)/5),box={x:40,y:70,w:w-80,h:h-90};
   for(var i=0;i<26;i++)wP(c,box.x+box.w*(.05+.9*hsh(i*11+3)),box.y+box.h*(.05+.9*hsh(i*13+1)),6);for(var j=0;j<12;j++){var p=spread(j,u,box,t);sP(c,p.x,p.y,8)}
   label(c,'용질 입자가 고르게 섞여요',w/2,44,'#ffd60a',Math.round(w*.05),'center',900)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var bx=w/2,by=h-26;liquid(c,bx,by,190,110,'rgba(40,120,230,.7)');PR2.pile(c,bx,by-2,140,.3,'cu',6);PR2.beakerGlass(c,bx,by,190,150);
   label(c,'포화 용액 · 더 녹지 않아요',w/2,44,'#7cf29a',Math.round(w*.05),'center',900);label(c,'용매 100 g 기준 → 용해도',w/2,82,'#e8eef6',Math.round(w*.04),'center',800)},
 function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var G={x0:60,x1:w-24,y0:56,y1:h-34},X=function(T){return G.x0+(G.x1-G.x0)*T/80},Y=function(m){return G.y1-(G.y1-G.y0)*m/180};
   c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=2;c.beginPath();c.moveTo(G.x0,G.y0);c.lineTo(G.x0,G.y1);c.lineTo(G.x1,G.y1);c.stroke();
   c.strokeStyle='#ffd60a';c.lineWidth=4;c.beginPath();for(var T=0;T<=80;T+=1){var y=Y(PR2.sol('질산 칼륨',T));if(T)c.lineTo(X(T),y);else c.moveTo(X(T),y)}c.stroke();
   var T2=Math.max(15,64-(t%8)*7),ts=PR2.tsat('질산 칼륨',64),m=Math.min(64,PR2.sol('질산 칼륨',T2));c.fillStyle='#fff';c.beginPath();c.arc(X(T2),Y(m),8,0,TAU2);c.fill();
   if(T2<ts)PR2.needles(c,X(T2)+14,X(T2)+70,Y(m)-20,Y(m)+30,10,t,2);
   label(c,'식히면 곡선을 따라 석출',w/2,40,'#9fd3ff',Math.round(w*.05),'center',900);label(c,'온도',G.x1,G.y1+26,'#aeb8c6',Math.round(w*.034),'right',700)}
];
}catch(e){console.error(e)}
runScenes();

/* 정리 카드의 멈춘 그림에 짧은 반복 동작 (2026-12-29 점검) */
EndFx.add(1,function(c,w,h,t){c.strokeStyle="#ffd60a";c.lineWidth=4;c.globalAlpha=.5+.45*Math.sin(t*3);c.beginPath();c.ellipse(0.500*w,0.864*h,0.135*w,0.070*h,0,0,6.2832);c.stroke();c.globalAlpha=1});
