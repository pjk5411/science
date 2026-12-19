/* 물질의 상태 변화 2차시 「확산」 · 장면 그림과 실험 연결
   실험: st2-core.js 의 ST2.createPopcorn (위에서 본 교실 · 팝콘 통 · 창문·문) · ST2.createMedia (물·공기·진공 통)
   과학 약속: 확산은 물질을 이루는 입자가 스스로 운동하여 모든 방향으로 퍼져 나가는 현상.
   입자는 부딪힐 때마다 방향이 바뀌며 아무 방향으로나 움직인다(바깥으로 곧게 뻗는 화살표를 그리지 않음).
   바람이 없으면 공기 전체가 한쪽으로 흐르지 않는다. 퍼진 뒤에도 멈추지 않는다. 입자의 종류·크기·수는 그대로.
   냄새는 눈에 보이지 않으므로 「냄새 줄기」를 그리지 않는다. 크기·수·시간은 과장(화면에 밝힘).
   이 차시에서 다루지 않음: 분자, 확산 빠르기 계산, 입자 질량에 따른 빠르기, 용해, 끓음, 두 기체가 만나는 흰 띠 실험.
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
bindLab('sc-popcorn','#popCv','#popLog','#popRe',function(){return ST2.createPopcorn()});
bindLab('sc-media','#medCv','#medLog','#medRe',function(){return ST2.createMedia()});
}catch(e){console.error(e)}

try{
var TAU2=6.2832;
function cl2(v,a,b){return Math.max(a,Math.min(b,v))}
function sm2(u){u=cl2(u,0,1);return u*u*(3-2*u)}

/* ---------- 위에서 본 집 (부엌 · 거실) · 도입과 표지가 같이 씀 ---------- */
function stove(c,x,y,t,lidOn){
  c.fillStyle='#2b2e34';rr(c,x-120,y-80,240,160,14);c.fill();c.strokeStyle='#4a4f58';c.lineWidth=3;rr(c,x-120,y-80,240,160,14);c.stroke();
  [[-60,-36],[60,-36],[-60,36],[60,36]].forEach(function(b,i){c.strokeStyle='#555b66';c.lineWidth=4;c.beginPath();c.arc(x+b[0],y+b[1],26,0,TAU2);c.stroke();c.beginPath();c.arc(x+b[0],y+b[1],12,0,TAU2);c.stroke();
    if(i===0){c.strokeStyle='rgba(80,150,255,.8)';c.lineWidth=3;for(var k=0;k<10;k++){var a=k/10*TAU2+t*.6;c.beginPath();c.moveTo(x+b[0]+Math.cos(a)*14,y+b[1]+Math.sin(a)*14);c.lineTo(x+b[0]+Math.cos(a)*(21+2*Math.sin(t*12+k)),y+b[1]+Math.sin(a)*(21+2*Math.sin(t*12+k)));c.stroke()}}});
  /* 냄비 (위에서 본 모습) · 유리 뚜껑 너머로 튀는 팝콘 */
  var px=x-60,py=y-36;c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.arc(px+4,py+5,46,0,TAU2);c.fill();
  c.fillStyle='#9aa1ab';c.beginPath();c.arc(px,py,44,0,TAU2);c.fill();c.fillStyle='#2f2f33';rr(c,px+40,py-6,62,12,5);c.fill();
  c.fillStyle='#f6e6c2';c.beginPath();c.arc(px,py,37,0,TAU2);c.fill();
  for(var j=0;j<16;j++){var a=j*2.4,r=6+(j*7.3)%26,bx=px+Math.cos(a)*r,by=py+Math.sin(a)*r,hop=Math.max(0,Math.sin(t*5+j*1.7))*3;
    c.fillStyle=j%3?'#fff6dc':'#f1d48f';c.beginPath();c.arc(bx,by-hop,4.4+hop*.4,0,TAU2);c.arc(bx+3,by-2-hop,3.4,0,TAU2);c.fill()}
  if(lidOn!==false){c.fillStyle='rgba(210,230,245,.28)';c.beginPath();c.arc(px,py,37,0,TAU2);c.fill();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;c.beginPath();c.arc(px,py,37,0,TAU2);c.stroke();c.beginPath();c.arc(px-8,py-10,20,3.6,4.5);c.stroke();c.fillStyle='#3a3d44';c.beginPath();c.arc(px,py,6,0,TAU2);c.fill()}
}
function sofa(c,x,y){c.fillStyle='#4f6d8f';rr(c,x-120,y-10,240,70,16);c.fill();c.fillStyle='#5f80a6';rr(c,x-110,y-6,104,50,12);c.fill();rr(c,x+6,y-6,104,50,12);c.fill();c.fillStyle='#466180';rr(c,x-132,y-24,24,84,10);c.fill();rr(c,x+108,y-24,24,84,10);c.fill();rr(c,x-120,y+40,240,26,10);c.fill()}
/* 집 평면도 (W×H 안 · t 시간 · st 단계) */
function house(c,W,H,t,st,cover){
  c.fillStyle='#0d1219';c.fillRect(0,0,W,H);
  var X0=50,Y0=60,X1=W-50,Y1=H-60,MID=X0+(X1-X0)*.45;
  /* 바닥: 부엌 타일 · 거실 마루 */
  c.fillStyle='#d9d4c9';c.fillRect(X0,Y0,MID-X0,Y1-Y0);c.strokeStyle='rgba(0,0,0,.08)';c.lineWidth=2;for(var gx=X0;gx<MID;gx+=44){c.beginPath();c.moveTo(gx,Y0);c.lineTo(gx,Y1);c.stroke()}for(var gy=Y0;gy<Y1;gy+=44){c.beginPath();c.moveTo(X0,gy);c.lineTo(MID,gy);c.stroke()}
  var fg=c.createLinearGradient(MID,0,X1,0);fg.addColorStop(0,'#8a6a4a');fg.addColorStop(1,'#76593d');c.fillStyle=fg;c.fillRect(MID,Y0,X1-MID,Y1-Y0);c.strokeStyle='rgba(0,0,0,.12)';for(var gy2=Y0+22;gy2<Y1;gy2+=22){c.beginPath();c.moveTo(MID,gy2);c.lineTo(X1,gy2);c.stroke()}
  /* 벽 · 사이 벽(문 열린 틈) */
  c.strokeStyle='#e8e4dc';c.lineWidth=14;c.strokeRect(X0,Y0,X1-X0,Y1-Y0);
  c.beginPath();c.moveTo(MID,Y0);c.lineTo(MID,Y0+(Y1-Y0)*.42);c.moveTo(MID,Y0+(Y1-Y0)*.72);c.lineTo(MID,Y1);c.stroke();
  /* 창문 (닫힘) */
  [[X0+80,Y0],[MID+140,Y0],[X1-180,Y0]].forEach(function(w){c.fillStyle='#6d8fae';c.fillRect(w[0],w[1]-7,120,14);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(w[0]+58,w[1]-7,4,14)});
  /* 부엌: 싱크대·가스레인지 */
  c.fillStyle='#b9b2a5';c.fillRect(X0+10,Y0+60,MID-X0-20,190);c.fillStyle='#9fb6c8';rr(c,X0+40,Y0+100,120,90,12);c.fill();
  stove(c,X0+(MID-X0)*.62,Y0+156,t,true);
  if(!cover)label(c,'부엌',X0+60,Y1-24,'rgba(0,0,0,.55)',24,'left',900);
  /* 거실: 소파 · 탁자 · 사람(위에서 본 모습) */
  var sx=MID+(X1-MID)*.55,sy=Y1-150;
  sofa(c,sx,sy+40);
  ST2.student(c,sx,sy+40,3,false,0,t,true);
  if(!cover){label(c,'거실',X1-30,Y1-24,'rgba(255,255,255,.6)',24,'right',900)}
  if(!cover&&st>=3){[[X0+80,Y0],[MID+140,Y0],[X1-180,Y0]].forEach(function(w){tag(c,'창문 닫힘',w[0]+60,w[1]+38,'#cfe8ff',17)})}
}

/* 도입 */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function draw(t){now=t;c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();
    if(st<2){/* 지난 시간: 거름종이 향수 흔적이 옅어짐 (기체는 보이지 않음) */
      c.fillStyle='#141a24';c.fillRect(0,0,W,H);var u=(t*.12)%1,k=Math.max(.05,1-sm2(u*1.3));
      c.fillStyle='rgba(210,230,240,.55)';c.beginPath();c.ellipse(560,430,300,70,0,0,TAU2);c.fill();c.fillStyle='#f7f5ee';c.beginPath();c.ellipse(560,424,260,56,0,0,TAU2);c.fill();
      c.fillStyle='rgba(176,128,214,'+(.2+.4*k)+')';c.beginPath();c.ellipse(566,426,200*k+10,40*k+4,0,0,TAU2);c.fill();
      label(c,'거름종이의 향수 (지난 시간)',560,260,'#e5d4ff',30,'center',800);
      label(c,'흔적은 사라지지만, 날아간 향수 입자는 어디로 갈까?',560,600,'#c8d2dc',26,'center',700);
    } else house(c,W,H,t,st,false);
    c.restore()}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* 개념 · 냄새 입자가 공기 입자 사이를 이리저리 움직이며 퍼짐 */
(function(){
  var cv=$('#diffCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,lt=0,st=0,C=null,N=80;
  function make(){C=ST2.makeCloud({x0:110,y0:110,x1:1010,y1:690,air:170,v:150,tau:.22,ra:6,ro:9});C.clear()}
  make();
  function draw(){
    c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    c.fillStyle='rgba(150,170,190,.06)';c.fillRect(110,110,900,580);
    C.draw(c,{airCol:'rgba(200,210,224,.5)'});
    c.strokeStyle='rgba(220,235,255,.85)';c.lineWidth=6;c.strokeRect(107,107,906,586);
    label(c,'닫힌 상자 · 바람 없음',560,86,'#c8d2dc',24,'center',800);
    if(!C.od.length)label(c,'[다음]을 누르면 상자 가운데에 냄새 입자를 넣어요',560,412,'rgba(255,255,255,.7)',26,'center',700);
    else{dot(c,140,734,8,'#ffc062');label(c,'냄새 입자 '+C.od.length+'개',158,742,'#ffd8a0',22,'left',800);dot(c,360,734,6,'rgba(200,210,224,.8)');label(c,'공기 입자',374,742,'#d5dde8',22,'left',800)}
    if(st>=4)tag(c,'냄새 입자 '+C.od.length+'개 · 처음과 같은 수',800,150,'#7cf29a',24);
    label(c,'입자 크기 과장 · 색은 구분용',W-20,H-18,'rgba(255,255,255,.55)',18,'right',600);
  }
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;C.step(dt);draw();rf=requestAnimationFrame(lp)}
  function setStep(s){var was=st;st=s;
    if(s>=1&&!C.od.length){C.release(560,400,N,10);C.track()}
    if(s===0){make()}
    if(s>=1&&!C.trail)C.track();
    draw()}
  draw();reg('sc-diff',{enter:function(){lt=0;make();if(st>=1){C.release(560,400,N,10);C.track()}cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){setStep(s)}});
})();

/* 생활 속 확산 · 네 칸 그림 (단계마다 한 칸씩) */
(function(){
  var cv=$('#lifeCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,lt=0,st=0,tt=0,P=[];
  var BX=[[20,20],[570,20],[20,390],[570,390]],PW=530,PH=350;
  function cloud(i,o){var b=BX[i];return ST2.makeCloud({x0:b[0]+8,y0:b[1]+8,x1:b[0]+PW-8,y1:b[1]+PH-8,air:o.air||0,v:o.v,tau:o.tau,ra:3,ro:6})}
  function make(){P=[cloud(0,{v:120,tau:.2}),cloud(1,{v:120,tau:.2}),cloud(2,{v:40,tau:.05}),null];tt=0;
    P[0].release(BX[0][0]+265,BX[0][1]+230,40,8);P[1].release(BX[1][0]+260,BX[1][1]+150,40,40);P[2].release(BX[2][0]+200,BX[2][1]+170,50,6)}
  make();
  function flower(x,y,s,col){c.strokeStyle='#3f8f3c';c.lineWidth=5;c.beginPath();c.moveTo(x,y+70*s);c.quadraticCurveTo(x-10,y+30*s,x,y);c.stroke();
    for(var k=0;k<6;k++){var a=k/6*TAU2;c.fillStyle=col;c.beginPath();c.ellipse(x+Math.cos(a)*14*s,y+Math.sin(a)*14*s,11*s,7*s,a,0,TAU2);c.fill()}dot(c,x,y,8*s,'#ffd34d')}
  function pine(x,y,s){c.fillStyle='#5a3d28';c.fillRect(x-5*s,y-10*s,10*s,40*s);c.fillStyle='#2e6b3a';for(var k=0;k<3;k++){c.beginPath();c.moveTo(x,y-110*s+k*30*s);c.lineTo(x-44*s+k*4*s,y-30*s+k*22*s-40*s+40*s);c.lineTo(x+44*s-k*4*s,y-30*s+k*22*s-40*s+40*s);c.closePath();c.fill()}}
  function panel(i,title){var b=BX[i];c.save();rr(c,b[0],b[1],PW,PH,16);c.clip();
    if(i===0){var g=c.createLinearGradient(0,b[1],0,b[1]+PH);g.addColorStop(0,'#7cc0ff');g.addColorStop(.6,'#cfeaff');g.addColorStop(.6,'#7fbf6a');g.addColorStop(1,'#5a9a4c');c.fillStyle=g;c.fillRect(b[0],b[1],PW,PH);
      for(var k=0;k<5;k++)flower(b[0]+160+k*52,b[1]+220+(k%2)*16,1,['#ff7aa8','#ffb3c9','#ff9a5c','#c58bff','#ff7aa8'][k]);
      }
    if(i===1){var g1=c.createLinearGradient(0,b[1],0,b[1]+PH);g1.addColorStop(0,'#6fae7d');g1.addColorStop(1,'#2f5a32');c.fillStyle=g1;c.fillRect(b[0],b[1],PW,PH);
      c.fillStyle='#c9a77a';c.beginPath();c.moveTo(b[0]+220,b[1]+PH);c.quadraticCurveTo(b[0]+270,b[1]+200,b[0]+260,b[1]+120);c.lineTo(b[0]+290,b[1]+120);c.quadraticCurveTo(b[0]+320,b[1]+220,b[0]+330,b[1]+PH);c.closePath();c.fill();
      [[60,240,1],[140,200,.8],[420,250,1.1],[480,190,.8],[20,180,.7],[200,150,.6],[360,150,.6]].forEach(function(q){pine(b[0]+q[0],b[1]+q[1],q[2])})}
    if(i===2){c.fillStyle='#3a2e26';c.fillRect(b[0],b[1],PW,PH);var cx=b[0]+200,cy=b[1]+170;
      c.fillStyle='#e9eef5';c.beginPath();c.arc(cx,cy,150,0,TAU2);c.fill();c.fillStyle='#c9d3de';c.beginPath();c.arc(cx,cy,134,0,TAU2);c.fill();
      c.fillStyle='#8a6a43';c.beginPath();c.arc(cx,cy,124,0,TAU2);c.fill();
      c.strokeStyle='#e9dcc0';c.lineWidth=3;for(var k=0;k<14;k++){c.beginPath();c.arc(cx-20+k*3,cy+10,30+k*5,3.6+k*.1,5.6+k*.1);c.stroke()}
      /* 식초 병 */
      var vx=b[0]+430,vy=b[1]+120;c.fillStyle='rgba(230,240,220,.85)';rr(c,vx-22,vy,44,120,10);c.fill();c.fillStyle='#c0392b';rr(c,vx-14,vy-26,28,26,6);c.fill();label(c,'식초',vx,vy+70,'#333',20,'center',900)}
    if(i===3){c.fillStyle='rgba(255,255,255,.05)';c.fillRect(b[0],b[1],PW,PH);label(c,'?',b[0]+PW/2,b[1]+PH/2+30,'#e5b8ff',110,'center',900)}
    if(P[i])P[i].draw(c,{air:false,col:i===2?['#fff3a0','#c9a400']:(i===1?['#c9ffb8','#3f9a4a']:['#ffd0e6','#d4587e'])});
    c.restore();
    c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=3;rr(c,b[0],b[1],PW,PH,16);c.stroke();
    tag(c,title,b[0]+PW/2,b[1]+PH-18,'#fff',22)}
  var TT=['① 꽃향기','② 숲길의 나무 냄새','③ 냉면에 넣은 식초','④ 또 어떤 예가 있을까?'];
  function draw(){c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    for(var i=0;i<4;i++){if(st>i)panel(i,TT[i]);else{c.fillStyle='rgba(255,255,255,.04)';rr(c,BX[i][0],BX[i][1],PW,PH,16);c.fill()}}
    label(c,'입자 크기 과장 · 색은 구분용',W-24,H-6,'rgba(255,255,255,.5)',16,'right',600)}
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;tt+=dt;for(var i=0;i<3;i++)if(st>i&&P[i])P[i].step(dt);draw();rf=requestAnimationFrame(lp)}
  draw();reg('sc-life',{enter:function(){lt=0;make();cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw()}});
})();

/* 확인 문제 · 암모니아 페트리 접시 (위에서 본 모습). 답하기 전에는 모든 솜이 흰색 */
(function(){
  var sv=document.getElementById('sv-q-ammo');if(!sv)return;
  var cx=470,cy=150,R=138,C=[['A',-56,10],['B',122,-22],['C',18,-92],['D',52,30],['E',-110,72]];
  function cot(x,y,l,red,ord){return '<g transform="translate('+x+','+y+')">'+
    '<circle r="17" fill="#ffffff" stroke="#c9ced6" stroke-width="2"/><circle cx="-6" cy="-5" r="7" fill="#f2f2f2"/><circle cx="6" cy="4" r="8" fill="#f6f6f6"/>'+
    (red?'<g class="qa"><circle r="17" fill="rgba(255,60,140,.72)"/><path d="M-12,-8 L8,12 M-6,-14 L14,6 M-14,0 L0,14" stroke="#fff" stroke-width="2.5"/><circle cx="20" cy="-20" r="13" fill="#ffd60a" stroke="#000" stroke-width="2"/><text x="20" y="-14" font-size="17" font-weight="900" text-anchor="middle" fill="#000">'+ord+'</text></g>':'')+
    '<text x="0" y="44" font-size="26" font-weight="800" text-anchor="middle" fill="#f5f5f7">'+l+'</text></g>'}
  var ord={A:1,D:1,C:2,B:3,E:3},h='';
  h+='<ellipse cx="'+(cx+6)+'" cy="'+(cy+8)+'" rx="'+(R+6)+'" ry="'+(R+6)+'" fill="rgba(0,0,0,.35)"/>';
  h+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="rgba(200,225,240,.16)" stroke="rgba(230,240,250,.85)" stroke-width="5"/>';
  h+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(R-10)+'" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="2"/>';
  h+='<circle cx="'+cx+'" cy="'+cy+'" r="9" fill="rgba(190,225,255,.9)" stroke="#5aa0d8" stroke-width="2"/>';
  C.forEach(function(q){h+=cot(cx+q[1],cy+q[2],q[0],true,ord[q[0]])});
  h+='<text x="120" y="70" font-size="26" font-weight="800" fill="#cfe8ff">● 가운데</text><text x="120" y="104" font-size="24" fill="#c8d2dc">묽은 암모니아수</text><text x="120" y="134" font-size="24" fill="#c8d2dc">1~2방울</text>';
  h+='<text x="700" y="70" font-size="26" font-weight="800" fill="#f5f5f7">○ A~E 솜</text><text x="700" y="104" font-size="24" fill="#c8d2dc">페놀프탈레인 용액을 묻힘</text><text x="700" y="134" font-size="24" fill="#c8d2dc">뚜껑을 덮고 지켜봄</text>';
  h+='<g class="qa"><text x="700" y="210" font-size="24" font-weight="800" fill="#ffd60a">노란 숫자 = 붉어진 차례</text></g>';
  sv.innerHTML=h;
})();

/* ---------- 표지: 위에서 본 교실, 눈 감고 앉은 학생들과 닫힌 팝콘 통 (냄새 입자·화살표 없음) ---------- */
COVER=function(c,W,H,t){
  c.fillStyle='#0d1219';c.fillRect(0,0,W,H);
  var s=1.35,ox=W-1120*s+60,oy=-40;
  c.save();c.translate(ox,oy);c.scale(s,s);
  var fg=c.createLinearGradient(0,70,0,790);fg.addColorStop(0,'#5a4734');fg.addColorStop(1,'#43352a');c.fillStyle=fg;c.fillRect(-200,70,1400,760);
  c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=1;for(var y=94;y<830;y+=24){c.beginPath();c.moveTo(-200,y);c.lineTo(1200,y);c.stroke()}
  c.fillStyle='#1f4a36';rr(c,330,62,460,20,4);c.fill();
  for(var j=0;j<6;j++)for(var i=-1;i<6;i++){var x=70+980*(i+.5)/6,y=190+j*100,k=j*7+i+7;ST2.student(c,x,y,k,false,0,t)}
  /* 닫힌 팝콘 통: 뚜껑이 살짝 들썩임(아직 열지 않음) */
  var bx=233,by=548;ST2.bucket(c,bx,by+Math.sin(t*3)*1.2,false,t);
  c.restore();
  var sh=c.createLinearGradient(0,0,W*.62,0);sh.addColorStop(0,'rgba(8,12,20,.78)');sh.addColorStop(1,'rgba(8,12,20,0)');c.fillStyle=sh;c.fillRect(0,0,W*.62,H);
  var sb=c.createLinearGradient(0,H*.62,0,H);sb.addColorStop(0,'rgba(8,12,20,0)');sb.addColorStop(1,'rgba(8,12,20,.55)');c.fillStyle=sb;c.fillRect(0,H*.62,W,H*.38);
};

/* ---------- 정리 카드 ---------- */
var EC2=[null,null,null],ET2=[0,0,0];
function endC(i,w,h){if(!EC2[i]){
  if(i===0){EC2[0]=ST2.makeCloud({x0:10,y0:10,x1:w-10,y1:h-10,air:60,v:110,tau:.22,ra:3.5,ro:6.5});EC2[0].release(w/2,h/2,40,6)}
  if(i===1){EC2[1]=ST2.makeCloud({x0:10,y0:10,x1:w-10,y1:h-10,air:70,v:110,tau:.22,ra:3.5,ro:6.5});EC2[1].release(w/2,h/2,26,6);EC2[1].track()}
  if(i===2){EC2[2]=[0,1,2].map(function(k){var x0=8+k*(w-16)/3,x1=x0+(w-16)/3-8;var C=ST2.makeCloud({x0:x0,y0:44,x1:x1,y1:h-10,air:k===1?22:0,v:[30,90,110][k],tau:[.05,.2,0][k],ra:3,ro:5});C.release((x0+x1)/2,(44+h-10)/2,24,4);C.k=k;return C})}
  } return EC2[i]}
function endDt(i,t){var dt=Math.min(.05,Math.max(0,t-ET2[i]));ET2[i]=t;return dt}
END=[
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var C=endC(0,w,h),dt=endDt(0,t);C.step(dt);if(t%12<dt){EC2[0]=null}C.draw(c,{airCol:'rgba(200,210,224,.45)'});tag(c,'모든 방향으로 퍼짐 · 확산',w/2,36,'#ffd60a',22)},
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var C=endC(1,w,h),dt=endDt(1,t);C.step(dt);if(t%10<dt){EC2[1]=null}C.draw(c,{airCol:'rgba(200,210,224,.45)'});tag(c,'부딪힐 때마다 방향이 바뀜',w/2,36,'#ffd60a',22);label(c,'바람 없음',w-16,h-14,'rgba(255,255,255,.6)',16,'right',700)},
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var A=endC(2,w,h),dt=endDt(2,t),nm=['물','공기','진공'];
    A.forEach(function(C,k){var o=C.o;if(k===0){c.fillStyle='rgba(60,140,220,.35)';c.fillRect(o.x0,o.y0,o.x1-o.x0,o.y1-o.y0);c.fillStyle='rgba(120,180,240,.35)';for(var yy=o.y0+7;yy<o.y1;yy+=13)for(var xx=o.x0+7+(yy%2)*3;xx<o.x1;xx+=13){c.beginPath();c.arc(xx+Math.sin(t*6+yy+xx)*1.5,yy,5,0,6.2832);c.fill()}}else if(k===2){c.fillStyle='#05070b';c.fillRect(o.x0,o.y0,o.x1-o.x0,o.y1-o.y0)}
      C.step(dt);C.draw(c,{airCol:'rgba(200,210,224,.5)',col:['#e7b8ff','#8a3fd1']});c.strokeStyle='rgba(220,235,255,.7)';c.lineWidth=2;c.strokeRect(o.x0,o.y0,o.x1-o.x0,o.y1-o.y0);label(c,nm[k],(o.x0+o.x1)/2,30,'#fff',20,'center',800)});
    if(t%9<dt)EC2[2]=null}
];
window.END_ENTER=function(){EC2=[null,null,null];ET2=[0,0,0]};
}catch(e){console.error(e)}
runScenes();
