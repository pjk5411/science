/* 물질의 상태 변화 8차시 「열의 이용과 단원 정리」 · 장면 그림과 실험 연결
   실험: st8-core.js 의 ST8.createUse (온도 재기) · ST8.createCase (열이 오가는 생활 속 사례 분류). 개념·정리 그림은 ST8.art(사례 그림) · ST3.stateCloud(상태별 입자 모형)
   과학 약속: 열을 흡수하는 변화(융해·기화·고체→기체 승화)는 주위의 온도를 낮추고, 열을 방출하는 변화(응고·액화·기체→고체 승화)는 주위의 온도를 높인다.
   같은 물이라도 마르면(기화) 열 흡수, 얼면(응고) 열 방출. 입자는 36개 그대로, 질량 그대로. 열 출입은 입자 배열이 불규칙해지는가 규칙적으로 바뀌는가로 설명한다.
   결과(온도 숫자·그래프·열 화살표)는 센서를 놓은 뒤에만. 도입·표지에는 열 화살표·온도 숫자·정답 단서를 그리지 않는다. 과장은 화면에 밝힌다. 분자·비열·열량 계산은 쓰지 않는다.
   단원 정리: 상태 변화 한눈에 보기(세 상태 · 다섯 가지 이름 · 열의 출입).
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
bindLab('sc-use','#useCv','#useLog','#useRe',function(){return ST8.createUse()});
bindLab('sc-case','#caseCv','#caseLog','#caseRe',function(){return ST8.createCase()});
}catch(e){console.error(e)}
try{
var TAU8=6.2832;
function cl8(v,a,b){return Math.max(a,Math.min(b,v))}

/* ---------- 도입 · 한여름 철길과 한겨울 과수원 (열 화살표·온도 숫자 없음) ---------- */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,now=0;
  function panel(x,w,k,col1,col2,nm,go){c.save();rr(c,x,70,w,640,18);c.clip();var g=c.createLinearGradient(0,70,0,710);g.addColorStop(0,col1);g.addColorStop(1,col2);c.fillStyle=g;c.fillRect(x,70,w,640);
    if(k==='orchard'){for(var i=0;i<18;i++){var sx=x+(((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*100))/100*w,sy=80+(((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*40))/100*300;c.globalAlpha=.3+.5*Math.abs(Math.sin(now*1.2+i));c.fillStyle='#fff';c.beginPath();c.arc(sx,sy,1.8,0,TAU8);c.fill()}c.globalAlpha=1}
    var s=Math.min(w/262,560/236);ST8.art(c,k,x,120,w,560,{f:0,t:now,go:go});
    c.restore();label(c,nm,x+w/2,56,'#e8eef6',34,'center',900)}
  function draw(t){now=t;c.clearRect(0,0,W,H);c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    if(st<3){panel(40,1040,'rail','#6fb8ea','#cfe6f4','한여름 낮의 철길',st>=2)}
    else{panel(20,536,'rail','#6fb8ea','#cfe6f4','한여름 선로',true);panel(564,536,'orchard','#08111f','#13233a','한겨울 과수원',true);
      if(st>=4){tag(c,'같은 물인데 하는 일은 같을까?',W/2,742,'#ffd60a',30)}}
    label(c,'시간은 빠르게 보여 줘요',W-30,H-8,'rgba(255,255,255,.55)',18,'right',600)}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw(now)}});
})();

/* ---------- 개념 · 열의 이용 (열 흡수 이용 · 열 방출 이용 · 같은 물 다른 일 · 입자 배열) ---------- */
(function(){
  var cv=$('#concCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t=0,st=0;
  var CARD=[
    [0,0,'pack','아이스팩','융해','abs'],[1,0,'rail','선로에 뿌린 물','기화','abs'],[2,0,'dry','드라이아이스','승화(고체→기체)','abs'],
    [0,1,'igloo','이글루에 뿌린 물','응고','rel'],[1,1,'orchard','과수원에 뿌린 물','응고','rel'],[2,1,'plate','찬 접시의 수증기','액화','rel']];
  var CWd=356,CHd=304;
  function cx_(col){return 24+col*372}
  function cy_(row){return 58+row*342}
  function draw(){c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    var tl=[ '열을 흡수해요 → 주위가 시원해져요','열을 방출해요 → 주위가 따뜻해져요'];
    if(st===4)tl=['입자 배열이 불규칙해져요 → 열 흡수','입자 배열이 규칙적으로 바뀌어요 → 열 방출'];
    [0,1].forEach(function(row){var on=(row===0&&st>=1)||(row===1&&st>=2),col=row?'#ff9f6a':'#7ab8ff';
      label(c,on?tl[row]:(row?'열을 방출하는 변화':'열을 흡수하는 변화'),W/2,cy_(row)-12,on?col:'rgba(207,224,245,.55)',28,'center',900)});
    CARD.forEach(function(q){var x=cx_(q[0]),y=cy_(q[1]),on=(q[5]==='abs'&&st>=1)||(q[5]==='rel'&&st>=2),col=q[5]==='abs'?'#7ab8ff':'#ff9f6a';
      var key=(q[2]==='rail'||q[2]==='orchard')&&st===3;
      c.fillStyle=key?'rgba(255,214,10,.12)':'rgba(150,170,190,.08)';rr(c,x,y,CWd,CHd,16);c.fill();c.strokeStyle=key?'#ffd60a':(on?col:'rgba(200,215,235,.35)');c.lineWidth=key?7:(on?4:2.5);rr(c,x,y,CWd,CHd,16);c.stroke();
      var f=on?((t*.18+q[0]*.3)%1):0,dim=(st===3&&!key)?.35:1;c.globalAlpha=dim;
      ST8.art(c,q[2],x+34,y+52,288,208,{f:f,t:t,go:on});
      label(c,q[3],x+CWd/2,y+38,'#fff',27,'center',900);
      if(on)label(c,q[4],x+CWd/2,y+CHd-18,col,28,'center',900);
      c.globalAlpha=1});
    if(st===3){label(c,'기화 · 열 흡수',cx_(1)+CWd/2,cy_(0)+CHd+30,'#7ab8ff',24,'center',900);
      label(c,'응고 · 열 방출',cx_(1)+CWd/2,cy_(1)+CHd+30,'#ff9f6a',24,'center',900);
      tag(c,'같은 물이어도 기화냐 응고냐에 따라 달라요',W/2,cy_(1)-26,'#ffd60a',24)}
    label(c,'수증기는 눈에 보이지 않아 점선으로 나타냈어요',W-14,H-8,'rgba(255,255,255,.5)',16,'right',600)}
  function lp(ts){var dt=Math.min(.05,(ts-(lp.l||ts))/1000);lp.l=ts;t+=dt;draw();rf=requestAnimationFrame(lp)}
  draw();reg('sc-conc',{enter:function(){lp.l=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw()}});
})();

/* ---------- 정리 · 상태 변화 한눈에 (세 상태 → 다섯 가지 이름 → 열의 출입) ---------- */
(function(){
  var cv=$('#reviewCv');if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,lt=0,st=0,t=0,M=null;
  var BX=[{x:40,k:'solid',n:'고체',col:'#9fd3ff'},{x:425,k:'liquid',n:'액체',col:'#ffd60a'},{x:810,k:'gas',n:'기체',col:'#7cf29a'}],BW=270,BY=250,BH=250;
  function make(){M=BX.map(function(b){return ST3.stateCloud({x0:b.x+8,y0:BY+8,x1:b.x+BW-8,y1:BY+BH-8},b.k)})}
  make();
  function frame(x,nm,col){c.strokeStyle='rgba(220,235,255,.85)';c.lineWidth=6;c.beginPath();c.moveTo(x,BY-6);c.lineTo(x,BY+BH);c.lineTo(x+BW,BY+BH);c.lineTo(x+BW,BY-6);c.stroke();label(c,nm,x+BW/2,BY-24,col,40,'center',900)}
  function pill(c,txt,x,y,col,px){c.font='900 '+px+'px Pretendard Variable, system-ui';var w=c.measureText(txt).width+30;c.fillStyle='#0b111b';rr(c,x-w/2,y-px*1.05,w,px*1.5,12);c.fill();label(c,txt,x,y,col,px,'center',900)}
  function arc(x0,y0,x1,y1,cy,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.bezierCurveTo(x0,cy,x1,cy,x1,y1);c.stroke()}
  function draw(){c.fillStyle='#0d1520';c.fillRect(0,0,W,H);
    var AB='#7ab8ff',RL='#ff9f6a',NE='rgba(232,238,246,.85)';
    BX.forEach(function(b,i){c.fillStyle='rgba(150,170,190,.07)';rr(c,b.x,BY,BW,BH,14);c.fill();
      if(b.k==='liquid'){c.fillStyle='rgba(70,150,230,.16)';c.fillRect(b.x+4,M[i].top,BW-8,BY+BH-4-M[i].top)}
      M[i].draw(c);frame(b.x,b.n,b.col)});
    if(st>=2){var ca=st>=3?AB:NE,cr=st>=3?RL:NE;
      /* 위쪽 화살표(오른쪽으로) : 융해 · 기화 */
      arrow(c,BX[0].x+BW+10,330,BX[1].x-10,330,ca,8);arrow(c,BX[1].x+BW+10,330,BX[2].x-10,330,ca,8);
      label(c,'융해',(BX[0].x+BW+BX[1].x)/2,300,ca,28,'center',900);label(c,'기화',(BX[1].x+BW+BX[2].x)/2,300,ca,28,'center',900);
      /* 아래쪽 화살표(왼쪽으로) : 응고 · 액화 */
      arrow(c,BX[1].x-10,430,BX[0].x+BW+10,430,cr,8);arrow(c,BX[2].x-10,430,BX[1].x+BW+10,430,cr,8);
      label(c,'응고',(BX[0].x+BW+BX[1].x)/2,474,cr,28,'center',900);label(c,'액화',(BX[1].x+BW+BX[2].x)/2,474,cr,28,'center',900);
      /* 승화 : 고체 ↔ 기체 */
      arc(BX[0].x+BW/2,BY-52,BX[2].x+BW/2,BY-52,70,ca,7);arrow(c,BX[2].x+BW/2,BY-92,BX[2].x+BW/2,BY-56,ca,7);
      arc(BX[2].x+BW/2,BY+BH+6,BX[0].x+BW/2,BY+BH+6,H-40,cr,7);arrow(c,BX[0].x+BW/2,BY+BH+56,BX[0].x+BW/2,BY+BH+10,cr,7);}
    if(st>=2){pill(c,'승화 (고체→기체)'+(st>=3?' · 열 흡수':''),W/2,BY-92,ca,26);pill(c,'승화 (기체→고체)'+(st>=3?' · 열 방출':''),W/2,H-122,cr,26)}
    if(st>=3){label(c,'열 흡수',(BX[0].x+BW+BX[1].x)/2,368,AB,22,'center',900);label(c,'열 흡수',(BX[1].x+BW+BX[2].x)/2,368,AB,22,'center',900);
      label(c,'열 방출',(BX[0].x+BW+BX[1].x)/2,512,RL,22,'center',900);label(c,'열 방출',(BX[1].x+BW+BX[2].x)/2,512,RL,22,'center',900);
      
      label(c,'입자의 수 36개와 질량은 그대로예요',W/2,H-14,'#e8eef6',24,'center',800)}
    if(st===1){label(c,'입자의 수와 크기는 같고, 배열과 움직일 수 있는 범위만 달라요',W/2,62,'#e8eef6',27,'center',800)}
    if(st===2){label(c,'상태가 바뀌는 다섯 가지 이름',W/2,H-58,'#ffd60a',28,'center',900)}
    label(c,'입자 크기와 기체의 듬성한 정도는 과장했어요',W-14,26,'rgba(255,255,255,.55)',16,'right',600)}
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;t+=dt;M.forEach(function(m){m.step(dt)});draw();rf=requestAnimationFrame(lp)}
  draw();reg('sc-review',{enter:function(){lt=0;make();cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){st=s;draw()}});
})();

/* ---------- 표지: 한여름 철길에 스프링클러가 물을 뿌림 (숫자·온도계·열 화살표 없음) ---------- */
function VPX(y){return 1160+(1230-1160)*((y-640)/440)}
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H*.62);g.addColorStop(0,'#3f98e0');g.addColorStop(1,'#c4e6f6');c.fillStyle=g;c.fillRect(0,0,W,H);
  var rg=c.createRadialGradient(W*.84,150,10,W*.84,150,260);rg.addColorStop(0,'rgba(255,240,170,.95)');rg.addColorStop(.3,'rgba(255,225,110,.5)');rg.addColorStop(1,'rgba(255,225,110,0)');c.fillStyle=rg;c.fillRect(W*.84-280,0,560,420);
  c.fillStyle='#ffd60a';c.beginPath();c.arc(W*.84,150,64,0,TAU8);c.fill();
  c.fillStyle='#7d9fb4';c.beginPath();c.moveTo(0,640);c.lineTo(260,520);c.lineTo(520,610);c.lineTo(800,490);c.lineTo(1120,620);c.lineTo(1420,540);c.lineTo(1700,630);c.lineTo(1920,560);c.lineTo(1920,700);c.lineTo(0,700);c.fill();
  c.fillStyle='#4f7a4a';c.fillRect(0,660,W,420);
  c.fillStyle='#8b8578';c.beginPath();c.moveTo(1136,640);c.lineTo(1184,640);c.lineTo(2010,1080);c.lineTo(1230,1080);c.closePath();c.fill();c.fillStyle='rgba(60,56,50,.35)';for(var gq=0;gq<70;gq++){var gy=650+(((Math.abs(Math.sin(gq*12.9898+4.1)*43758.5453)%1)*420)),gx=VPX(gy)+(((Math.abs(Math.sin(gq*78.233+1.3)*24634.6345)%1)*520))*(gy-640)/440;c.fillRect(gx,gy,3+(gy-640)/60,2+(gy-640)/120)}
  var VP=[1160,640];
  function xAt(x1,y){return VP[0]+(x1-VP[0])*((y-VP[1])/(1080-VP[1]))}
  for(var k=0;k<26;k++){var s=Math.pow(k/26,1.7),y=VP[1]+(1080-VP[1])*s,hw=(250+20)*(y-VP[1])/(1080-VP[1]);if(hw<4)continue;
    var xl=xAt(1400,y),xr=xAt(1820,y),th=2+26*s;c.fillStyle='#6a4a30';c.fillRect(xl-hw*.18,y,xr-xl+hw*.36,th)}
  [1400,1820].forEach(function(x1){c.strokeStyle='#aab2bc';c.lineWidth=16;c.beginPath();c.moveTo(VP[0],VP[1]);c.lineTo(x1,1080);c.stroke();c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=4;c.beginPath();c.moveTo(VP[0]-3,VP[1]);c.lineTo(x1-5,1080);c.stroke()});
  c.strokeStyle='rgba(255,230,190,.28)';c.lineWidth=5;
  for(var i=0;i<5;i++){c.beginPath();for(var x=0;x<=80;x++){var px=1200+i*120+x*5,py=700+i*16+Math.sin(x*.35+t*3+i)*7;if(x)c.lineTo(px,py);else c.moveTo(px,py)}c.stroke()}
  /* 스프링클러 */
  [[1750,980,2.4],[1330,760,1.3]].forEach(function(q){var x=q[0],y=q[1],s=q[2];c.fillStyle='#6b7380';c.fillRect(x-4*s,y-70*s,8*s,70*s);c.fillStyle='#8a929e';rr(c,x-12*s,y-80*s,24*s,14*s,4*s);c.fill();
    for(var j=0;j<18;j++){var a=-Math.PI*.92+((j%9)-4)*.07,ph=((t*1.2+j*.151)%1),R=(210+((j*29)%70))*s,px=x+Math.cos(a)*R*ph,py=y-80*s+Math.sin(a)*R*ph*.6+ph*ph*R*.9;
      c.fillStyle='rgba(120,190,255,'+(.95-ph*.5)+')';c.beginPath();c.arc(px,py,(3.6+((j*7)%3))*s*.8,0,TAU8);c.fill()}});
  var sh=c.createLinearGradient(0,0,W*.62,0);sh.addColorStop(0,'rgba(8,18,30,.78)');sh.addColorStop(1,'rgba(8,18,30,0)');c.fillStyle=sh;c.fillRect(0,0,W*.62,H);
};

/* ---------- 정리 카드 ---------- */
function endBg(c,w,h){rr(c,0,0,w,h,16,'#0c1824')}
function endArt(c,w,h,t,list,title,col){endBg(c,w,h);
  var ph=Math.floor(t/3.6)%3,q=list[ph],f=(t%3.6)/3.6;
  ST8.art(c,q[0],w*.22,58,w*.56,h-96,{f:f,t:t,go:true});
  label(c,title,w/2,38,col,Math.round(w*.05),'center',900);
  label(c,q[1],w/2,h-14,'#e8eef6',Math.round(w*.046),'center',900);
  [0,1,2].forEach(function(i){dot(c,w/2-24+i*24,h-48,6,i===ph?col:'rgba(255,255,255,.25)')})}
END=[
 function(c,w,h,t){endArt(c,w,h,t,[['pack','융해 · 아이스팩'],['rail','기화 · 선로에 뿌린 물'],['dry','승화 · 드라이아이스']],'열 흡수 → 주위가 시원','#7ab8ff')},
 function(c,w,h,t){endArt(c,w,h,t,[['igloo','응고 · 이글루'],['orchard','응고 · 오렌지 나무'],['plate','액화 · 찬 접시']],'열 방출 → 주위가 따뜻','#ff9f6a')},
 function(c,w,h,t){endBg(c,w,h);var bx=[w*.06,w*.37,w*.68],bw=w*.26,by=96,bh=100,nm=['고체','액체','기체'],col=['#9fd3ff','#ffd60a','#7cf29a'],a=.55+.45*Math.sin(t*4);
   label(c,'상태 변화 한눈에',w/2,40,'#e8eef6',Math.round(w*.05),'center',900);
   bx.forEach(function(x,i){c.fillStyle='rgba(150,170,190,.1)';rr(c,x,by,bw,bh,10);c.fill();c.strokeStyle='rgba(220,235,255,.75)';c.lineWidth=3;rr(c,x,by,bw,bh,10);c.stroke();
     label(c,nm[i],x+bw/2,by-10,col[i],Math.round(w*.045),'center',900);
     for(var k=0;k<9;k++){var px,py;if(i===0){px=x+bw*(.2+(k%3)*.3)+Math.sin(t*9+k)*2;py=by+bh*(.22+Math.floor(k/3)*.28)+Math.cos(t*8+k)*2}
       else if(i===1){px=x+bw*(.14+(k%5)*.18+(Math.floor(k/5)?.09:0))+Math.sin(t*3+k)*5;py=by+bh*(.6+Math.floor(k/5)*.22)+Math.cos(t*3+k)*4}
       else{px=x+bw*(.5+.38*Math.sin(t*.9+k*1.7)*(((k*7)%5)/5+.3));py=by+bh*(.5+.38*Math.cos(t*1.1+k*2.3)*(((k*3)%5)/5+.3))}
       ST3.ball(c,cl8(px,x+7,x+bw-7),cl8(py,by+7,by+bh-7),6.5,ST3.PCOL[0],ST3.PCOL[1])}});
   [0,1].forEach(function(i){var x0=bx[i]+bw+4,x1=bx[i+1]-4;c.globalAlpha=a;arrow(c,x0,by+30,x1,by+30,'#7ab8ff',6);arrow(c,x1,by+72,x0,by+72,'#ff9f6a',6);c.globalAlpha=1});
   label(c,'열 흡수 →',w/2,h-72,'#7ab8ff',Math.round(w*.05),'center',900);label(c,'← 열 방출',w/2,h-30,'#ff9f6a',Math.round(w*.05),'center',900)}
];
window.END_ENTER=function(){};
}catch(e){console.error(e)}
runScenes();
