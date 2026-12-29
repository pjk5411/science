/* 화학 반응 10차시 「화학 반응과 열에너지」 · 장면 그림과 실험 연결
   실험: react10-core.js 의 RX10.createLab (물질 4가지 · 숟가락으로 넣기 · 흔들기 · 손 대기)
   과학 약속: 열 화살표(주황, 글자 「열」)는 늘 온도가 높은 쪽 → 낮은 쪽. 「냉기」는 이동하지 않는다. 열량은 쓰지 않는다. */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  /* 캔버스를 .80으로 줄인 만큼 그림 속 글자(30px 이하)는 ×1.32 */
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.32):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:28px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight});
    rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);if(core.down(p[0],p[1])){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  core.draw(c);
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
}
bindLab('sc-lab','#labCv','#labLog','#labRe',function(){return RX10.createLab()});
}catch(e){console.error(e)}

try{
var HEAT='#ff9f43';
/* AI 일러스트 PNG (assets/img) — 손난로를 쥔 손 · 냉각 팩 · 발목+운동화 · 누르는 손 */
var HHP_IMG=new Image();HHP_IMG.src='../../assets/img/hand-hold-pouch.png';
var COLD_IMG=new Image();COLD_IMG.src='../../assets/img/cold-pack.png';
var ANK_IMG=new Image();ANK_IMG.src='../../assets/img/ankle-shoe.png';
var HPRESS_IMG=new Image();HPRESS_IMG.src='../../assets/img/hand-press.png';
var ICE_IMG=new Image();ICE_IMG.src='../../assets/img/ice-melting.png';
var LID_IMG=new Image();LID_IMG.src='../../assets/img/cold-lid.png';
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
function hand(c,x,y,k,col){c.save();c.translate(x,y);c.scale(k,k);c.fillStyle=col||'#e8b796';c.beginPath();c.roundRect(-40,-34,80,80,24);c.fill();for(var i=0;i<4;i++){c.beginPath();c.roundRect(-38+i*20,-72,16,46,8);c.fill()}c.beginPath();c.roundRect(32,-20,36,16,8);c.fill();c.restore()}
/* 손난로 봉지 (부직포) */
function warmer(c,x,y,k,a){c.save();c.translate(x,y);c.rotate(a||0);c.scale(k,k);rr(c,-60,-80,120,160,18,'#f1ece2');c.strokeStyle='#c9bfae';c.lineWidth=3;c.setLineDash([6,6]);c.strokeRect(-50,-70,100,140);c.setLineDash([]);label(c,'손난로',0,8,'#6b5e4a',24,'center',900);c.restore()}
/* 냉각 팩 (투명 주머니) */
function coldpack(c,x,y,k,squeezed){c.save();c.translate(x,y);c.scale(k,k);rr(c,-90,-60,180,120,24,'rgba(210,228,245,.85)');if(!squeezed){rr(c,-40,-30,80,60,14,'rgba(150,190,230,.9)')}label(c,'냉각 팩',0,8,'#2a4058',24,'center',900);c.restore()}

/* 도입 · 손난로를 흔들어 쥐는 손, 냉각 팩을 눌러 터뜨림 (온도 숫자·열 화살표 없음) */
(function(){
  var cv=$('#introCv');if(!cv)return;var W=1180,H=760,c=hiDPI(cv,W,H),rf=0,t0=0;
  function draw(t){
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0f1c2c');g.addColorStop(1,'#16263a');c.fillStyle=g;c.fillRect(0,0,W,H);
    sparkles(c,W,H,t,30,'#e8f0ff',.3);
    rr(c,30,40,540,680,22,'rgba(255,255,255,.05)');rr(c,610,40,540,680,22,'rgba(255,255,255,.05)');
    label(c,'① 뜯어서 흔들기',300,94,'#ffd60a',30);label(c,'② 꾹 눌러 터뜨리기',880,94,'#ffd60a',30);
    var p=t%6,sh=p<3?Math.sin(t*12)*22:0;
    /* ① 뜯어서 흔들기: 손난로 봉지를 쥐고 흔드는 손 (AI PNG) */
    if(HHP_IMG.complete&&HHP_IMG.naturalWidth){var hh=330,ww=hh*HHP_IMG.naturalWidth/HHP_IMG.naturalHeight;c.save();c.translate(300+sh,432);c.rotate(sh*.005);c.drawImage(HHP_IMG,-ww/2,-hh/2,ww,hh);c.restore()}
    else{warmer(c,300+sh,360,1.25,sh*.01);hand(c,300+sh,520,1.2);}
    if(p>3)label(c,'손이 따뜻해요',300,660,'#f5f5f7',30,'center',800);
    /* ② 꾹 눌러 터뜨리기: 냉각 팩을 누르는 손 (손이 팩 위, 누르면 팩이 눌림) */
    var q=(t+1.5)%6,sq=q>1.2&&q<1.8;
    if(COLD_IMG.complete&&COLD_IMG.naturalWidth&&HPRESS_IMG.complete&&HPRESS_IMG.naturalWidth){
      var cw=330,ch=cw*COLD_IMG.naturalHeight/COLD_IMG.naturalWidth;c.save();c.translate(880,452+(sq?12:0));c.scale(1,sq?.9:1);c.drawImage(COLD_IMG,-cw/2,-ch/2,cw,ch);c.restore();
      var ph=205,pw=ph*HPRESS_IMG.naturalWidth/HPRESS_IMG.naturalHeight;c.drawImage(HPRESS_IMG,880-pw/2,170+(sq?32:0),pw,ph);
    }
    else{hand(c,880,250+(sq?30:0),1,'#e8b796');coldpack(c,880,400,1.3,q>1.5);}
    if(q>3){label(c,'발목에 대면 차가워요',880,660,'#f5f5f7',30,'center',800)}
    label(c,'봉지 속 물질의 이름은 그리지 않았어요',W-24,740,'#c8c0b0',20,'right',600);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-intro',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 떠올리기 · 얼음이 녹을 때 열 흡수, 수증기가 물이 될 때 열 방출 */
(function(){
  var cv=$('#recallCv');if(!cv)return;var W=1640,H=330,c=cv.getContext('2d'),d=rxD(cv);cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);var rf=0,t0=0;
  function mixCol(a,b,u){return 'rgba('+Math.round(a[0]+(b[0]-a[0])*u)+','+Math.round(a[1]+(b[1]-a[1])*u)+','+Math.round(a[2]+(b[2]-a[2])*u)+','}
  function draw(t){
    c.clearRect(0,0,W,H);rr(c,0,0,W,H,16,'#0c1824');rr(c,830,0,810,H,16,'#101f2e');
    /* ── 왼쪽: 얼음이 녹음 (흡열) ── */
    var x=410,y=176,br=.5+.5*Math.sin(t*2.2);
    /* 얼음 주변 시원한 냉기 아우라 */
    var cg=c.createRadialGradient(x,y+8,20,x,y+8,168);cg.addColorStop(0,'rgba(110,225,255,'+(.26+.10*br)+')');cg.addColorStop(.6,'rgba(80,190,255,.10)');cg.addColorStop(1,'rgba(80,190,255,0)');
    c.fillStyle=cg;c.beginPath();c.ellipse(x,y+8,168,142,0,0,6.283);c.fill();
    /* 따뜻한 공기 기운이 얼음 쪽으로 수축하며 스며드는 파동 (동심 타원) */
    for(var r=0;r<4;r++){var p=(t*.34+r/4)%1,rad=330-p*200,al=Math.sin(p*3.1416);al=al*al;
      c.save();c.globalAlpha=al*.7;c.strokeStyle='rgba(255,175,80,.9)';c.lineWidth=4-p*1.5;c.beginPath();c.ellipse(x,y+8,rad,rad*.68,0,0,6.283);c.stroke();
      c.globalAlpha=al*.16;c.fillStyle='rgba(255,165,70,.9)';c.beginPath();c.ellipse(x,y+8,rad,rad*.68,0,0,6.283);c.fill();c.restore()}
    /* 얼음 조각 + 물웅덩이 (AI PNG) */
    if(ICE_IMG.complete&&ICE_IMG.naturalWidth){var ih=200,iw=ih*ICE_IMG.naturalWidth/ICE_IMG.naturalHeight;c.drawImage(ICE_IMG,x-iw/2,288-ih,iw,ih)}
    else{var u=(t%6)/6,s=1-.45*u;rr(c,x-110,y-60,220,150,18,'rgba(127,190,255,.18)');c.strokeStyle='rgba(220,232,244,.7)';c.lineWidth=3;c.strokeRect(x-110,y-60,220,150);rr(c,x-46*s,y-10-46*s+40,92*s,92*s,12,'#dff3ff')}
    /* 물웅덩이 반짝임 */
    for(var i=0;i<5;i++){var sp=(t*.7+i*.2)%1;c.globalAlpha=(1-sp)*.8;dot(c,x-70+i*36,y+36-8*Math.sin(i*1.7),2.5,'#eaffff');c.globalAlpha=1}
    /* 주변 공기 입자: 얼음에 가까울수록 따뜻한 톤 → 차가운 톤으로 식으며 느려짐 (나선) */
    for(i=0;i<16;i++){var ph=((t*.13+i/16)%1),d2=ph;var rr2=118+d2*190,ang=i*2.399+t*(.18+.55*d2);var j=Math.sin(d2*6.283)*16;
      var px2=x+Math.cos(ang)*(rr2+j),py2=y+10+Math.sin(ang)*(rr2+j)*.66;
      var uu=1-d2;
      var col=mixCol([255,176,84],[120,225,255],uu);
      c.globalAlpha=Math.sin(Math.min(1,ph*5)*1.57)*Math.sin(Math.min(1,(1-ph)*5)*1.57)*.95;dot(c,px2,py2,3.4+2.4*uu,col+'.95)');c.globalAlpha=1}
    label(c,'얼음이 녹을 때',x,40,'#f5f5f7',28,'center',800);label(c,'주변의 열을 흡수',x,314,HEAT,26,'center',800);
    /* ── 오른쪽: 수증기가 물이 될 때 (발열) ── */
    var X=1235;
    if(LID_IMG.complete&&LID_IMG.naturalWidth){var lw=300,lh=lw*LID_IMG.naturalHeight/LID_IMG.naturalWidth;c.drawImage(LID_IMG,X-lw/2,56,lw,lh);
      label(c,'차가운 뚜껑',X-lw/2-12,84,'#9fb3c8',20,'right',700);}
    else{rr(c,X-200,96,400,26,8,'#9fb3c8');label(c,'차가운 판',X+260,116,'#9fb3c8',20,'left',700)}
    /* 수증기 입자: 아래에서 위로 흩어지며 일렁이다 뚜껑 밑면에 닿아 응결 */
    for(i=0;i<18;i++){var p3=((t*.24+(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1))%1);var sx0=X-118+(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*236+Math.sin(t*1.6+i*1.3)*16*(.4+p3);var sy0=302-p3*108;var al2=Math.sin(Math.min(1,p3*6)*1.57)*Math.sin(Math.min(1,(1-p3)*7)*1.57);
      c.globalAlpha=al2*.95;dot(c,sx0,sy0,4.2+2.2*p3,'#eaf4ff');c.globalAlpha=al2*.35;dot(c,sx0-1.5,sy0-1.5,1.8+1.2*p3,'#ffffff');c.globalAlpha=1}
    /* 응결 순간 퍼지는 호박빛 잔열 파동 + 아지랑이 글로우 */
    for(var q=0;q<3;q++){var p2=(t*.42+q/3)%1,rad2=34+p2*150,al3=(1-p2)*(1-p2)*.75;
      c.save();c.globalAlpha=al3;c.strokeStyle='rgba(255,180,90,.95)';c.lineWidth=4*(1-p2)+1;c.beginPath();c.ellipse(X,206,rad2,rad2*.72,0,0,6.283);c.stroke();
      c.globalAlpha=al3*.14;c.fillStyle='rgba(255,170,80,.9)';c.beginPath();c.ellipse(X,206,rad2,rad2*.72,0,0,6.283);c.fill();c.restore()}
    var hg=c.createRadialGradient(X,196,14,X,196,150);hg.addColorStop(0,'rgba(255,190,110,'+(.10+.06*Math.sin(t*2.4))+')');hg.addColorStop(1,'rgba(255,190,110,0)');c.fillStyle=hg;c.beginPath();c.ellipse(X,196,150,120,0,0,6.283);c.fill();
    /* 뚜껑 밑에 맺혀 떨어지는 물방울 */
    for(i=0;i<3;i++){var q2=((t*.5+i/3)%1),dx=X-74+i*66,dy=214+q2*82;c.globalAlpha=q2<.85?1:(1-q2)*6.6;c.fillStyle='#8fd3ff';c.beginPath();var dr=5;c.moveTo(dx,dy-dr*1.7);c.quadraticCurveTo(dx+dr,dy,dx,dy+dr);c.quadraticCurveTo(dx-dr,dy,dx,dy-dr*1.7);c.fill();c.globalAlpha=1}
    label(c,'수증기가 물이 될 때',X,40,'#f5f5f7',28,'center',800);label(c,'열을 방출',X,314,HEAT,26,'center',800);
  }
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-recall',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 개념 · 발열(열이 물질 → 주변, 주변 온도계 올라감)과 흡열(주변 → 물질, 내려감) */
(function(){
  var cv=$('#conceptCv');if(!cv)return;var W=1640,H=340,c=cv.getContext('2d'),d=rxD(cv);cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);var rf=0,t0=0;
  var P=[];for(var i=0;i<44;i++)P.push([Math.random(),Math.random(),Math.random()]);
  function mix(a,b,u){return 'rgba('+Math.round(a[0]+(b[0]-a[0])*u)+','+Math.round(a[1]+(b[1]-a[1])*u)+','+Math.round(a[2]+(b[2]-a[2])*u)+','}
  /* 정밀 눈금 온도계: yBase 아래 끝, h 자루 길이, u 수은 높이(0~1) */
  function thermo2(c,x,yBase,h,u,lab){
    c.save();
    c.fillStyle='rgba(230,240,250,.10)';c.strokeStyle='rgba(220,235,250,.85)';c.lineWidth=3;
    c.beginPath();c.roundRect(x-13,yBase-h-8,26,h+8,13);c.fill();c.stroke();
    c.strokeStyle='rgba(220,232,246,.75)';c.lineWidth=2.2;
    for(var i=0;i<=10;i++){var ty=yBase-h+i*h/10,tl=(i%5===0)?11:6;c.beginPath();c.moveTo(x+14,ty);c.lineTo(x+14+tl,ty);c.stroke()}
    var my=yBase-h*u;
    var mg=c.createLinearGradient(x-7,0,x+7,0);mg.addColorStop(0,'#ff8a6e');mg.addColorStop(.5,'#e5392f');mg.addColorStop(1,'#a8241c');
    c.fillStyle=mg;c.beginPath();c.roundRect(x-7,my,14,yBase-my+4,7);c.fill();
    var bg=c.createRadialGradient(x-6,yBase+8,2,x,yBase+14,20);bg.addColorStop(0,'#ff9a80');bg.addColorStop(.55,'#e5392f');bg.addColorStop(1,'#981a14');
    c.fillStyle=bg;c.beginPath();c.arc(x,yBase+14,19,0,6.283);c.fill();c.strokeStyle='rgba(220,235,250,.85)';c.lineWidth=3;c.stroke();
    c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(x-6,yBase+7,5,7,-.4,0,6.283);c.fill();
    c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.roundRect(x-9,yBase-h+4,4,h-12,2);c.fill();
    c.fillStyle='#5b6b7c';c.beginPath();c.roundRect(x-15,yBase-h-16,30,12,5);c.fill();
    if(lab)label(c,lab,x,yBase+54,'#c8d2dc',22,'center',700);
    c.restore();
  }
  function panel(x0,exo,t){
    var cx=x0+330,cy=176,u=sm((t%7)/5);
    var ac=exo?[255,140,70]:[90,200,255];
    rr(c,x0,0,800,H,16,exo?'#1b1410':'#0b1826');
    /* 열기 / 냉기 글로우 */
    var gl=c.createRadialGradient(cx,cy+6,24,cx,cy+6,185);gl.addColorStop(0,'rgba('+ac[0]+','+ac[1]+','+ac[2]+','+(.12+.16*u)+')');gl.addColorStop(1,'rgba('+ac[0]+','+ac[1]+','+ac[2]+',0)');
    c.fillStyle=gl;c.fillRect(x0,0,800,H);
    /* 동심원 열/냉 파동: 발열은 밖으로 확산, 흡열은 안으로 수축 */
    for(var q=0;q<3;q++){
      var p=(t*.36+q/3)%1,rad=exo?(92+p*104):(196-p*104),al=Math.sin(p*3.1416);al=al*al;
      c.save();c.globalAlpha=al*(.55+.25*u);c.strokeStyle='rgba('+ac[0]+','+ac[1]+','+ac[2]+',.95)';c.lineWidth=4.5-p*2;c.beginPath();c.ellipse(cx,cy+6,rad,rad*.86,0,0,6.283);c.stroke();c.restore();
    }
    /* 주변 입자: 발열은 안→밖으로 따뜻해지며 활발, 흡열은 밖→안으로 차가워지며 둔해짐 */
    for(var i=0;i<P.length;i++){var p2=P[i];
      var ph=((t*(exo?.24:.16)+p2[2])%1);
      var dd=exo?ph:(1-ph);            /* dd: 0 가까이 ~ 1 멀리 */
      var rad2=96+dd*108,ang=p2[0]*6.283+t*(exo?.5:.22)*(.4+.8*dd)+p2[1]*1.2;
      var vAmp=1.5+4.5*dd;var vib=vAmp*Math.sin(t*(exo?9:4)+i*1.7);
      var px=cx+Math.cos(ang)*rad2+vib*Math.cos(ang*1.3),py=cy+6+Math.sin(ang)*rad2*.82+vib*Math.sin(ang*1.7);
      if(Math.hypot(px-cx,py-(cy+6))<82)continue;
      var warm=exo?dd:1-dd;
      var col=mix([159,179,200],exo?[255,160,80]:[90,200,255],warm);
      c.globalAlpha=Math.sin(Math.min(1,ph*5)*1.57)*Math.sin(Math.min(1,(1-ph)*5)*1.57)*.9;dot(c,px,py,4.2+2.2*warm,col+'.95)');c.globalAlpha=1;
    }
    /* 유리 반응 용기 (둥근 플라스크) */
    c.save();
    c.fillStyle='rgba(200,230,255,.14)';c.strokeStyle='rgba(220,238,255,.85)';c.lineWidth=3.5;
    c.beginPath();c.roundRect(cx-15,cy-100,30,48,10);c.fill();c.stroke();
    c.beginPath();c.arc(cx,cy+6,70,0,6.283);c.fill();c.stroke();
    var lg=c.createLinearGradient(0,cy-40,0,cy+76);lg.addColorStop(0,exo?'rgba(255,150,80,.28)':'rgba(110,200,255,.28)');lg.addColorStop(1,exo?'rgba(255,100,50,.42)':'rgba(70,150,240,.42)');
    c.fillStyle=lg;c.beginPath();c.arc(cx,cy+6,64,0,6.283);c.fill();
    c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.ellipse(cx-32,cy-24,18,9,-.6,0,6.283);c.fill();
    c.restore();
    label(c,'반응하는',cx,cy-2,'#f5f5f7',24,'center',800);label(c,'물질',cx,cy+28,'#f5f5f7',24,'center',800);
    label(c,'열',cx+128,cy-86,'rgb('+ac[0]+','+ac[1]+','+ac[2]+')',30,'center',900);
    thermo2(c,x0+716,262,168,exo?.32+.5*u:.82-.52*u,'주변 온도');
    var sn=(typeof step==='number')?step:0;
    if(sn>=(exo?1:3))label(c,exo?'발열 반응':'흡열 반응',x0+40,44,'#ffd60a',32,'left',900);else label(c,exo?'반응 ㉠':'반응 ㉡',x0+40,44,'#c8d2dc',32,'left',900);
    if(sn>=(exo?2:4))label(c,exo?'열을 방출 → 주변이 따뜻해져요':'열을 흡수 → 주변이 차가워져요',x0+40,322,'#f5f5f7',24,'left',800);else label(c,'열 파동과 주변 온도계를 봐요',x0+40,322,'#c8d2dc',24,'left',800);
  }
  function draw(t){c.clearRect(0,0,W,H);panel(0,true,t);panel(840,false,t)}
  function lp(ts){if(!t0)t0=ts;draw((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  draw(0);reg('sc-concept',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}});
})();

/* 표지 모션: 겨울 버스 정류장, 손난로를 쥔 손과 냉각 팩을 댄 발목 (열 화살표·색 단서 없음) */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a1424');g.addColorStop(1,'#1a2433');c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 정류장 지붕과 기둥 */
  c.fillStyle='#2b3644';c.fillRect(980,150,820,40);c.fillRect(1000,190,24,560);c.fillRect(1756,190,24,560);
  rr(c,1060,230,300,170,12,'rgba(160,190,220,.14)');label(c,'버스 정류장',1210,330,'rgba(220,232,244,.6)',30,'center',800);
  c.fillStyle='#3a4655';c.fillRect(900,740,1020,14);
  /* 손난로를 쥔 손 (AI PNG) */
  var sw=Math.sin(t*2)*6;
  if(HHP_IMG.complete&&HHP_IMG.naturalWidth){var hh=320,ww=hh*HHP_IMG.naturalWidth/HHP_IMG.naturalHeight;c.save();c.translate(1295,575+sw);c.rotate(-.04+Math.sin(t*2)*.015);c.drawImage(HHP_IMG,-ww/2,-hh/2,ww,hh);c.restore()}
  else{warmer(c,1290,560+sw,1.1,-.08);hand(c,1290,660+sw,1.25,'#d9a787');}
  /* 냉각 팩을 댄 발목 (운동화) — AI PNG */
  if(ANK_IMG.complete&&ANK_IMG.naturalWidth){var ah=360,aw=ah*ANK_IMG.naturalWidth/ANK_IMG.naturalHeight;c.drawImage(ANK_IMG,1530,740-ah,aw,ah);
    if(COLD_IMG.complete&&COLD_IMG.naturalWidth){var cw=176,ch=cw*COLD_IMG.naturalHeight/COLD_IMG.naturalWidth;c.save();c.translate(1650,540);c.rotate(-.36);c.drawImage(COLD_IMG,-cw/2,-ch/2,cw,ch);c.restore()}
  }else{rr(c,1560,430,70,260,30,'#d9a787');rr(c,1520,640,180,90,30,'#e9edf2');rr(c,1520,700,190,30,12,'#c7564a');coldpack(c,1595,520,.9,true);}
  for(var i=0;i<70;i++){var a=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1),b=(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1),x=(a*W+Math.sin(t*.6+i)*30)%W,y=(b*H+t*40*(0.5+a))%H;c.globalAlpha=.35+.4*a;dot(c,x,y,2+a*3,'#f2f6ff')}c.globalAlpha=1;
  label(c,'?',1498,350,'#ffd60a',90,'center',900);
};

/* ── 정리 카드(496×300) · 8/18 개념 화면과 같은 그림결: 유리 둥근 플라스크 · 열 파동 · 입자 · 10칸 눈금 온도계 ── */
/* 유리 반응 용기(둥근 플라스크). cx,cy 중심 · r 반지름 · warm 이면 속이 따뜻한 주황, 아니면 시원한 파랑 */
function eFlask(c,cx,cy,r,warm){
  var nw=r*.22,nh=r*.64;
  c.save();
  c.fillStyle='rgba(200,230,255,.14)';c.strokeStyle='rgba(220,238,255,.88)';c.lineWidth=3;
  c.beginPath();c.roundRect(cx-nw,cy-r-nh,nw*2,nh+r*.14,7);c.fill();c.stroke();
  c.beginPath();c.arc(cx,cy,r,0,6.283);c.fill();c.stroke();
  var lg=c.createLinearGradient(0,cy-r*.62,0,cy+r);lg.addColorStop(0,warm?'rgba(255,150,80,.30)':'rgba(110,200,255,.30)');lg.addColorStop(1,warm?'rgba(255,100,50,.46)':'rgba(70,150,240,.46)');
  c.fillStyle=lg;c.beginPath();c.arc(cx,cy+1,r-5,0,6.283);c.fill();
  c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.ellipse(cx-r*.46,cy-r*.36,r*.25,r*.12,-.6,0,6.283);c.fill();
  c.fillStyle='rgba(220,238,255,.6)';c.strokeStyle='rgba(220,238,255,.9)';c.lineWidth=2.5;
  c.beginPath();c.roundRect(cx-nw-4,cy-r-nh-5,nw*2+8,9,4);c.fill();c.stroke();
  c.restore();
  label(c,'물질',cx,cy+r*.2,'#f5f5f7',22,'center',800);
}
/* 열기(주황) / 냉기(파랑) 글로우. env 0~1 로 밝기가 오르내림 */
function eGlow(c,w,h,cx,cy,rad,warm,env){
  var ac=warm?[255,140,70]:[90,200,255];
  var g=c.createRadialGradient(cx,cy,8,cx,cy,rad);
  g.addColorStop(0,'rgba('+ac[0]+','+ac[1]+','+ac[2]+','+(.10+.18*env).toFixed(3)+')');
  g.addColorStop(1,'rgba('+ac[0]+','+ac[1]+','+ac[2]+',0)');
  c.fillStyle=g;c.fillRect(0,0,w,h);
}
/* 동심원 열 파동: warm 이면 밖으로 확산(주황), 아니면 안으로 수축(파랑) */
function eWaves(c,cx,cy,r0,span,warm,env,t,sp){
  var ac=warm?[255,150,70]:[90,200,255];
  for(var k=0;k<3;k++){
    var p=((t*sp+k/3)%1),rad=warm?(r0+p*span):(r0+span-p*span),al=Math.sin(p*3.1416);al=al*al*env;
    c.save();c.globalAlpha=Math.min(1,al*.92);c.strokeStyle='rgba('+ac[0]+','+ac[1]+','+ac[2]+',.95)';c.lineWidth=3.8-p*1.6;
    c.beginPath();c.ellipse(cx,cy,rad,rad*.84,0,0,6.283);c.stroke();c.restore();
  }
}
var EP=[];for(var _ei=0;_ei<24;_ei++)EP.push([(Math.abs(Math.sin(_ei*12.9898+4.1)*43758.5453)%1),(Math.abs(Math.sin(_ei*78.233+1.3)*24634.6345)%1),(Math.abs(Math.sin(_ei*39.3468+2.7)*31415.9265)%1)]);
/* 주변 입자: warm 이면 안→밖으로 따뜻해지며 활발히 퍼지고, 아니면 밖→안으로 차가워지며 느려짐 (8/18 개념 화면과 같은 규칙) */
function eParts(c,cx,cy,rIn,rOut,warm,env,t,sp,amp){
  var tc=warm?[255,160,80]:[90,200,255];
  for(var i=0;i<EP.length;i++){
    var q=EP[i],ph=((t*sp+q[2])%1),dd=warm?ph:(1-ph);
    var rad=rIn+dd*(rOut-rIn),ang=q[0]*6.283+t*(warm?.5:.24)*(.35+.8*dd)+q[1]*1.3;
    var vib=amp*(.3+dd)*Math.sin(t*(warm?8.5:3.4)+i*1.7);
    var px=cx+Math.cos(ang)*rad+vib*Math.cos(ang*1.3),py=cy+Math.sin(ang)*rad*.84+vib*Math.sin(ang*1.7);
    var u=warm?dd:1-dd;
    var col='rgba('+Math.round(165+(tc[0]-165)*u)+','+Math.round(182+(tc[1]-182)*u)+','+Math.round(206+(tc[2]-206)*u)+',.95)';
    var al=Math.sin(Math.min(1,ph*5)*1.57)*Math.sin(Math.min(1,(1-ph)*5)*1.57)*.95*env;
    c.globalAlpha=Math.min(1,Math.max(0,al));dot(c,px,py,3+1.8*u,col);
  }
  c.globalAlpha=1;
}
/* 10칸 눈금 정밀 온도계: yBase 아래 끝, h 자루 길이, u 수은 높이(0~1) */
function eThermo(c,x,yBase,h,u){
  c.save();
  c.fillStyle='rgba(230,240,250,.10)';c.strokeStyle='rgba(220,235,250,.85)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(x-10,yBase-h-6,20,h+6,10);c.fill();c.stroke();
  c.strokeStyle='rgba(220,232,246,.8)';c.lineWidth=2;
  for(var i=0;i<=10;i++){var ty=yBase-h+i*h/10,tl=(i%5===0)?9:5;c.beginPath();c.moveTo(x+11,ty);c.lineTo(x+11+tl,ty);c.stroke()}
  var my=yBase-h*u;
  var mg=c.createLinearGradient(x-5,0,x+5,0);mg.addColorStop(0,'#ff8a6e');mg.addColorStop(.5,'#e5392f');mg.addColorStop(1,'#a8241c');
  c.fillStyle=mg;c.beginPath();c.roundRect(x-5,my,10,yBase-my+4,5);c.fill();
  var bg=c.createRadialGradient(x-5,yBase+7,2,x,yBase+11,16);bg.addColorStop(0,'#ff9a80');bg.addColorStop(.55,'#e5392f');bg.addColorStop(1,'#981a14');
  c.fillStyle=bg;c.beginPath();c.arc(x,yBase+11,15,0,6.283);c.fill();c.strokeStyle='rgba(220,235,250,.85)';c.lineWidth=2.6;c.stroke();
  c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(x-5,yBase+5,4,6,-.4,0,6.283);c.fill();
  c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.roundRect(x-7,yBase-h+4,3,h-10,1.5);c.fill();
  c.fillStyle='#5b6b7c';c.beginPath();c.roundRect(x-12,yBase-h-14,24,10,4);c.fill();
  label(c,'주변 온도',x,yBase+44,'#c8d2dc',18,'center',700);
  c.restore();
}

/* 정리 카드 (직선 화살표 없음 · 모두 파동·입자·눈금 온도계로) */
var ECOOL='#5ac8ff';
END=[
  /* ① 반응하면 열이 드나든다: 주황 확산 파동(열 방출)과 파랑 수축 파동(열 흡수)이 4초씩 번갈아 은은하게 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var cx=w/2,cy=158,r=44,tt=t+1.5,u=(tt%8)/8,hot=u<.5,v=hot?u/.5:(u-.5)/.5,env=.18+.82*sm(Math.sin(Math.PI*v));
    c.save();c.beginPath();c.roundRect(0,0,w,h,16);c.clip();
    eGlow(c,w,h,cx,cy,152,hot,env);
    eWaves(c,cx,cy,r+10,60,hot,env,t,.42);
    eParts(c,cx,cy,r+10,r+64,hot,env,t,hot?.24:.17,hot?3.4:1.6);
    c.restore();
    eFlask(c,cx,cy,r,hot);
    label(c,hot?'열 방출':'열 흡수',cx,36,hot?HEAT:ECOOL,24,'center',900);
    label(c,'열이 드나들어요',cx,286,'#f5f5f7',22,'center',800)},
  /* ② 발열 반응: 주황 확산 파동·글로우 · 활발히 퍼지는 입자 · 높은 수은주 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var cx=150,cy=170,r=46;
    c.save();c.beginPath();c.roundRect(0,0,w,h,16);c.clip();
    eGlow(c,w,h,cx,cy,170,true,.82+.18*Math.sin(t*1.9));
    eWaves(c,cx,cy,r+8,68,true,1,t,.4);
    eParts(c,cx,cy,r+8,r+72,true,1,t,.24,4.2);
    c.restore();
    eFlask(c,cx,cy,r,true);
    eThermo(c,406,226,132,.5+.34*(.5-.5*Math.cos(t*1.05)));
    label(c,'열 방출',cx,38,HEAT,24,'center',900)},
  /* ③ 흡열 반응: 파랑 수축 파동·냉기 글로우 · 느려지는 입자 · 낮은 수은주 */
  function(c,w,h,t){rr(c,0,0,w,h,16,'#0c1824');var cx=150,cy=170,r=46;
    c.save();c.beginPath();c.roundRect(0,0,w,h,16);c.clip();
    eGlow(c,w,h,cx,cy,170,false,.82+.18*Math.sin(t*1.9));
    eWaves(c,cx,cy,r+8,68,false,1,t,.4);
    eParts(c,cx,cy,r+8,r+72,false,1,t,.15,1.4);
    c.restore();
    eFlask(c,cx,cy,r,false);
    eThermo(c,406,226,132,.52-.42*(.5-.5*Math.cos(t*1.05)));
    label(c,'열 흡수',cx,38,ECOOL,24,'center',900)}
];
}catch(e){console.error(e)}
runScenes();
