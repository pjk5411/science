/* ============================================================
   전기 2차시 「정전기 유도」 공통 물리 코어
   - 교사용 수업 화면(lesson2.html)과 학생 태블릿(student-sims.js)이 같은 파일을 써서 같은 물리로 움직인다.
   - window.EEInd.createCan()   : 알루미늄 깡통(도체) 안의 원자핵·자유 전자 모형
   - window.EEInd.createScope() : 검전기 (금속판·금속박, 손가락 접지 포함)
   약속
   1) 원자핵(+)은 제자리에 고정, 움직이는 것은 자유 전자(−)뿐이다.
   2) 전자는 하나하나 개체이고, 어떤 순간에도 개수가 늘거나 줄지 않는다(땅과 주고받는 것만 따로 센다).
   3) 대전체를 가까이 가져가기 전에는 전하가 한쪽으로 쏠려 있지 않다. 쏠림은 거리(gap)에서 계산된다.
   ============================================================ */
(function(G){
'use strict';
var FF='Pretendard Variable, Pretendard, system-ui, sans-serif';
var TAU=6.283185307;
function clamp(v,a,b){return v<a?a:v>b?b:v}
function sst(u){u=clamp(u,0,1);return u*u*(3-2*u)}
function kk(dt,r){return 1-Math.exp(-dt*r)}
function rr(c,x,y,w,h,r,fill){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}}
function dot(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function txt(c,s,x,y,col,px,al,wt){c.fillStyle=col;c.font=(wt||700)+' '+px+'px '+FF;c.textAlign=al||'center';c.textBaseline='alphabetic';c.fillText(s,x,y)}
function tagT(c,s,x,y,col,px){px=px||24;c.font='700 '+px+'px '+FF;var w=c.measureText(s).width+24;c.fillStyle='rgba(12,16,24,.82)';c.beginPath();c.roundRect(x-w/2,y-px*1.02,w,px*1.55,10);c.fill();txt(c,s,x,y,col,px)}
/* 전하 표시: 원 안에 + 또는 − */
function chg(c,x,y,r,sign,al){
  var pos=sign>0,col=pos?'#FF6A3D':'#3FA9FF';
  c.save();if(al!=null)c.globalAlpha*=al;
  c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=pos?'rgba(255,106,61,.20)':'rgba(63,169,255,.22)';c.fill();
  c.strokeStyle=col;c.lineWidth=Math.max(1.8,r*.16);c.stroke();
  c.lineWidth=Math.max(2,r*.22);c.lineCap='round';
  c.beginPath();c.moveTo(x-r*.5,y);c.lineTo(x+r*.5,y);c.stroke();
  if(pos){c.beginPath();c.moveTo(x,y-r*.5);c.lineTo(x,y+r*.5);c.stroke()}
  c.restore();
}
/* 화살표: 머리 길이 = max(10, 선 굵기×2.3), 선 길이의 42 % 이하 */
function arrow(c,x1,y1,x2,y2,col,w){
  w=w||6;var L=Math.hypot(x2-x1,y2-y1);if(L<3)return;
  var ux=(x2-x1)/L,uy=(y2-y1)/L,h=Math.min(L*.42,Math.max(10,w*2.3)),hw=h*.5,bx=x2-ux*h,by=y2-uy*h;
  c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(bx,by);c.stroke();
  c.fillStyle=col;c.beginPath();c.moveTo(x2,y2);c.lineTo(bx-uy*hw,by+ux*hw);c.lineTo(bx+uy*hw,by-ux*hw);c.fill();
}
/* 막대 거리 함수: 사각형(중심 cx,cy 반폭 hw,hh)끼리의 간격 */
function rectGap(ax,ay,ahw,ahh,bx,by,bhw,bhh){
  var gx=Math.max(0,Math.abs(ax-bx)-ahw-bhw),gy=Math.max(0,Math.abs(ay-by)-ahh-bhh);
  return Math.hypot(gx,gy);
}
/* 거리 → 유도 세기 0~1 (멀수록 0, 가까울수록 1, 연속) */
function gOf(gap,gmax,gmin){var u=clamp((gmax-gap)/(gmax-gmin),0,1);return Math.pow(u,1.25)}
function bg(c,W,H){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c1824');g.addColorStop(1,'#09111a');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  c.strokeStyle='rgba(255,255,255,.028)';c.lineWidth=1;
  for(var i=0;i<9;i++){c.beginPath();c.moveTo(0,70+i*96);c.lineTo(W,70+i*96);c.stroke()}
  for(var j=0;j<13;j++){c.beginPath();c.moveTo(40+j*96,0);c.lineTo(40+j*96,H);c.stroke()}
}
/* 플라스틱 막대 · 가운데 (x,y) · 가로(horiz)/세로 · sig<0 (−), sig>0 (+), 0 중성 */
function drawRod(c,x,y,rw,rh,sig,glow){
  c.save();c.translate(x,y);
  var col=sig<0?'#8FD0FF':sig>0?'#FFB08F':'#C8CED6';
  if(glow&&sig!==0){c.shadowColor=sig<0?'rgba(63,169,255,.8)':'rgba(255,106,61,.8)';c.shadowBlur=26}
  var horiz=rw>rh,g=horiz?c.createLinearGradient(0,-rh/2,0,rh/2):c.createLinearGradient(-rw/2,0,rw/2,0);
  g.addColorStop(0,'rgba(255,255,255,.75)');g.addColorStop(.3,col);g.addColorStop(1,sig<0?'#3a7fc0':sig>0?'#c2603a':'#808890');
  rr(c,-rw/2,-rh/2,rw,rh,Math.min(rw,rh)/2,g);c.shadowBlur=0;
  c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=2;c.beginPath();c.roundRect(-rw/2,-rh/2,rw,rh,Math.min(rw,rh)/2);c.stroke();
  if(sig!==0){
    var n=horiz?5:5,r=Math.min(rw,rh)*.30;
    for(var i=0;i<n;i++){var u=(i+.5)/n;
      if(horiz)chg(c,-rw/2+u*rw,0,r,sig);else chg(c,0,-rh/2+u*rh,r,sig)}
  }
  c.restore();
}
/* 손가락 · 끝(tip)이 (0,0), 왼쪽을 향함. 마디 주름·손톱 포함 */
function drawFinger(c,x,y,touch){
  c.save();c.translate(x,y);c.scale(.82,1);
  var g=c.createLinearGradient(0,-36,0,44);g.addColorStop(0,'#f4cdaa');g.addColorStop(.55,'#e9b58e');g.addColorStop(1,'#d79a74');
  c.beginPath();c.moveTo(0,2);
  c.bezierCurveTo(-3,-16,10,-32,40,-34);
  c.bezierCurveTo(100,-35,170,-37,300,-42);
  c.lineTo(300,46);
  c.bezierCurveTo(170,42,100,41,42,39);
  c.bezierCurveTo(12,37,-3,22,0,2);c.closePath();
  c.fillStyle=g;c.fill();c.strokeStyle='rgba(120,70,45,.55)';c.lineWidth=2.2;c.stroke();
  /* 손톱 */
  c.beginPath();c.moveTo(18,-29);c.bezierCurveTo(30,-36,62,-37,84,-36);c.bezierCurveTo(88,-30,88,-24,84,-19);c.bezierCurveTo(60,-17,32,-18,20,-22);c.bezierCurveTo(16,-24,15,-27,18,-29);c.closePath();
  var ng=c.createLinearGradient(0,-36,0,-18);ng.addColorStop(0,'#fbe7e0');ng.addColorStop(1,'#efc3b8');c.fillStyle=ng;c.fill();
  c.strokeStyle='rgba(150,90,80,.55)';c.lineWidth=1.6;c.stroke();
  c.strokeStyle='rgba(255,255,255,.65)';c.lineWidth=2.4;c.beginPath();c.moveTo(34,-31);c.lineTo(66,-32);c.stroke();
  /* 마디 주름 */
  c.strokeStyle='rgba(140,84,58,.5)';c.lineWidth=2;c.lineCap='round';
  [[120,-34,6],[130,-33,3],[205,-38,6],[215,-38,3]].forEach(function(p){c.beginPath();c.moveTo(p[0],p[1]);c.quadraticCurveTo(p[0]+p[2],p[1]+22,p[0],p[1]+46);c.stroke()});
  /* 지문 쪽 윤곽 */
  c.strokeStyle='rgba(255,230,210,.35)';c.lineWidth=3;c.beginPath();c.moveTo(6,10);c.bezierCurveTo(8,26,24,34,46,34);c.stroke();
  /* 오른쪽 끝은 투명하게 사라지게 */
  var bt=clamp(y/760,0,1),bcol=Math.round(12-3*bt)+','+Math.round(24-7*bt)+','+Math.round(36-10*bt);var fd=c.createLinearGradient(165,0,250,0);fd.addColorStop(0,'rgba('+bcol+',0)');fd.addColorStop(1,'rgba('+bcol+',1)');
  c.fillStyle=fd;c.fillRect(165,-46,140,96);
  c.restore();
}

/* ============================================================
   1. 알루미늄 깡통(도체) · 원자핵은 고정, 자유 전자만 이동
   ============================================================ */
function createCan(){
  var W=1120,H=760,CX=700,CY=392,CW=400,CH=200,COLS=8,ROWS=4,M=8;
  var PADX=56,PADY=64,BW=CW/2+PADX,BH=CH/2+PADY;
  var GMAX=290,MING=22,cw=CW/COLS,ch=CH/ROWS;
  var nuc=[],el=[],i,j;
  for(j=0;j<ROWS;j++)for(i=0;i<COLS;i++){
    nuc.push({x:-CW/2+(i+.25)*cw,y:-CH/2+(j+.3)*ch});
    var ex=-CW/2+(i+.75)*cw,ey=-CH/2+(j+.75)*ch;
    el.push({rx:ex,ry:ey,x:ex,y:ey,ph:(i*7+j*3)*1.37,rank:0});
  }
  var S={sig:-1,rod:{x:125,y:392,gx:0,gy:0,drag:false},axis:'x',s:0,ox:0,oy:0,t:0,
         saw:{neg:false,pos:false,neu:false},maxPol:0,near:0,far:0,gap:999,ex:1,ey:0,sg:1};
  function reset(){
    S.sig=-1;S.rod.x=125;S.rod.y=392;S.rod.drag=false;S.axis='x';S.s=0;S.ox=0;S.oy=0;S.saw={neg:false,pos:false,neu:false};S.maxPol=0;
    el.forEach(function(e){e.x=e.rx;e.y=e.ry});
  }
  function rodDims(){return S.axis==='x'?[30,250]:[260,30]}
  function canC(){return [CX+S.ox,CY+S.oy]}
  function gapNow(){var d=rodDims(),cc=canC();return rectGap(S.rod.x,S.rod.y,d[0]/2,d[1]/2,cc[0],cc[1],BW,BH)}
  function fixAxis(){
    var cc=canC(),dx=S.rod.x-cc[0],dy=S.rod.y-cc[1],ax=Math.abs(dx)/BW,ay=Math.abs(dy)/BH;
    if(S.axis==='x'&&ay>ax*1.15)S.axis='y';else if(S.axis==='y'&&ax>ay*1.15)S.axis='x';
    if(S.axis==='x'){S.sg=dx<0?-1:1;S.ex=-S.sg;S.ey=0}else{S.sg=dy<0?-1:1;S.ex=0;S.ey=-S.sg}
  }
  function pushOut(){
    var cc=canC(),guard=0;
    while(gapNow()<MING&&guard++<160){
      var dx=S.rod.x-cc[0],dy=S.rod.y-cc[1],L=Math.hypot(dx,dy)||1;
      S.rod.x+=dx/L*3;S.rod.y+=dy/L*3;
    }
    var d=rodDims();
    S.rod.x=clamp(S.rod.x,d[0]/2+8,W-d[0]/2-8);S.rod.y=clamp(S.rod.y,d[1]/2+100,H-d[1]/2-90);
  }
  function setSig(v){S.sig=v}
  function down(x,y){
    var d=rodDims();
    if(Math.abs(x-S.rod.x)<d[0]/2+26&&Math.abs(y-S.rod.y)<d[1]/2+26){S.rod.drag=true;S.rod.gx=x-S.rod.x;S.rod.gy=y-S.rod.y;return true}
    return false;
  }
  function move(x,y){if(!S.rod.drag)return;S.rod.x=x-S.rod.gx;S.rod.y=y-S.rod.gy;fixAxis();pushOut();fixAxis()}
  function up(){S.rod.drag=false}
  function step(dt){
    S.t+=dt;fixAxis();pushOut();fixAxis();
    var gap=gapNow();S.gap=gap;
    var gg=gOf(gap,GMAX,MING),sT=S.sig<0?gg:S.sig>0?-gg:0;
    S.s+=(sT-S.s)*kk(dt,12);if(Math.abs(S.s)<1e-4)S.s=0;
    S.maxPol=Math.max(S.maxPol,Math.abs(S.s));
    var m=Math.abs(S.s)*M;
    /* 순서 정하기: 전자가 밀려 가면(s>0) 막대에서 가까운 전자부터, 끌려 오면(s<0) 먼 전자부터 */
    var e0={x:S.ex,y:S.ey},sgn=S.s>=0?1:-1;
    var idx=el.map(function(e,k){return {k:k,p:(e.rx*e0.x+e.ry*e0.y)*sgn}});
    idx.sort(function(a,b){return a.p-b.p});
    idx.forEach(function(o,r){el[o.k].rank=r});
    var k=kk(dt,16);
    el.forEach(function(e){
      var a=sst(clamp(m-e.rank,0,1)),tx=e.rx,ty=e.ry;
      if(e.rank<M&&a>0){
        var ee=S.s>=0?1:-1,dx=e0.x*ee,dy=e0.y*ee,layer=e.rank<4?0:1,q=e.rank%4,sx,sy;
        if(S.axis==='x'){sx=dx*(240-layer*24);sy=-75+q*50+layer*25}
        else{sx=-150+q*100+layer*50;sy=dy*(146-layer*22)}
        tx=e.rx+(sx-e.rx)*a;ty=e.ry+(sy-e.ry)*a;
      }
      e.x+=(tx-e.x)*k;e.y+=(ty-e.y)*k;
    });
    /* 깡통이 막대 쪽으로 끌려 옴 (실제보다 크게 보여 줌) */
    var pull=24*Math.abs(S.s);
    var tgx=-S.ex*pull,tgy=-S.ey*pull;
    if(Math.abs(S.s)<.02){tgx=0;tgy=0}
    S.ox+=(tgx-S.ox)*kk(dt,9);S.oy+=(tgy-S.oy)*kk(dt,9);
    /* 반으로 나눈 영역의 알짜 전하 (원자핵 개수 − 전자 개수) */
    var nn=0,nf=0,en=0,ef=0;
    nuc.forEach(function(n){var p=n.x*e0.x+n.y*e0.y;if(p<0)nn++;else nf++});
    el.forEach(function(e){var p=e.x*e0.x+e.y*e0.y;if(p<0)en++;else ef++});
    S.near=nn-en;S.far=nf-ef;
    if(Math.abs(S.s)>.45){if(S.sig<0)S.saw.neg=true;if(S.sig>0)S.saw.pos=true}
    if(S.sig===0&&gap<70)S.saw.neu=true;
  }
  function draw(c){
    bg(c,W,H);
    var cc=canC(),x0=cc[0],y0=cc[1];
    /* 책상 그림자 */
    var sh=c.createRadialGradient(x0,y0+BH+10,10,x0,y0+BH+10,330);sh.addColorStop(0,'rgba(0,0,0,.35)');sh.addColorStop(1,'rgba(0,0,0,0)');
    c.save();c.translate(0,0);c.fillStyle=sh;c.beginPath();c.ellipse(x0,y0+BH+14,330,26,0,0,TAU);c.fill();c.restore();
    /* 깡통(도체) 몸체 */
    var g=c.createLinearGradient(0,y0-BH,0,y0+BH);g.addColorStop(0,'#3b4d62');g.addColorStop(.5,'#2a3a4d');g.addColorStop(1,'#212e3d');
    rr(c,x0-BW,y0-BH,BW*2,BH*2,38,g);
    c.strokeStyle='rgba(190,215,240,.7)';c.lineWidth=5;c.beginPath();c.roundRect(x0-BW,y0-BH,BW*2,BH*2,38);c.stroke();
    c.strokeStyle='rgba(255,255,255,.10)';c.lineWidth=2;c.beginPath();c.roundRect(x0-BW+14,y0-BH+14,BW*2-28,BH*2-28,28);c.stroke();
    /* 표면 전하 띠 : 실제 입자 수에서 계산된 쏠림만 보여 줌 */
    var e0={x:S.ex,y:S.ey};
    function band(sideSgn,net){
      var a=clamp(Math.abs(net)/M,0,1);if(a<.04)return;
      var pos=net>0,col=pos?'255,106,61':'63,169,255';
      c.save();c.beginPath();c.roundRect(x0-BW,y0-BH,BW*2,BH*2,38);c.clip();
      var gx0,gy0,gx1,gy1,T=92;
      if(S.axis==='x'){gx0=x0+sideSgn*e0.x*BW;gy0=y0;gx1=gx0-sideSgn*e0.x*T;gy1=y0}
      else{gx0=x0;gy0=y0+sideSgn*e0.y*BH;gx1=x0;gy1=gy0-sideSgn*e0.y*T}
      var lg=c.createLinearGradient(gx0,gy0,gx1,gy1);lg.addColorStop(0,'rgba('+col+','+(.5*a)+')');lg.addColorStop(1,'rgba('+col+',0)');
      c.fillStyle=lg;c.fillRect(x0-BW,y0-BH,BW*2,BH*2);c.restore();
    }
    band(-1,S.near);band(1,S.far);
    /* 원자핵(+) : 제자리 */
    nuc.forEach(function(n){chg(c,x0+n.x,y0+n.y,13,1)});
    /* 자유 전자(−) */
    el.forEach(function(e){
      var jx=2.2*Math.sin(S.t*4.1+e.ph),jy=2.2*Math.cos(S.t*3.7+e.ph*1.3);
      chg(c,x0+e.x+jx,y0+e.y+jy,9.5,-1);
    });
    /* 막대 */
    var d=rodDims();
    drawRod(c,S.rod.x,S.rod.y,d[0],d[1],S.sig,true);
    var rl=S.sig<0?'(−)대전체':S.sig>0?'(+)대전체':'대전되지 않은 막대';
    var ly=Math.max(86,S.rod.y-d[1]/2-16),lx=clamp(S.rod.x,110,W-110);
    if(S.axis==='x'&&S.rod.x<x0){c.font='700 26px Pretendard Variable, system-ui';var hw=c.measureText(rl).width/2;lx=Math.max(hw+40,Math.min(lx,x0-BW-hw-12))}
    txt(c,rl,lx,ly,S.sig<0?'#9FD3FF':S.sig>0?'#FFB79A':'#D0D6DE',26);
    /* 잡을 수 있다는 안내 (처음에만) */
    if(!S.saw.neg&&!S.saw.pos&&!S.saw.neu&&Math.abs(S.s)<.01&&!S.rod.drag){
      var pu=.5+.5*Math.sin(S.t*2.4);c.strokeStyle='rgba(255,214,10,'+(.25+.35*pu)+')';c.lineWidth=3;c.setLineDash([8,8]);
      c.beginPath();c.roundRect(S.rod.x-d[0]/2-18,S.rod.y-d[1]/2-18,d[0]+36,d[1]+36,24);c.stroke();c.setLineDash([]);
      txt(c,'끌어서 깡통에 가까이',S.rod.x+(S.rod.x<300?66:0),S.rod.y+d[1]/2+46,'#FFD60A',26);
    }
    /* 전기력 화살표 : 깡통이 막대 쪽으로 끌리는 힘 (결과로만 나타남) */
    var ap=Math.abs(S.s);
    if(ap>.12&&S.sig!==0){
      var L=26+88*ap,off=BH+46,ax,ay,bx,by;
      if(S.axis==='x'){ax=x0-S.ex*10;ay=y0-off;bx=ax-S.ex*L;by=ay}
      else{ax=x0+BW+70;ay=y0-S.ey*10;bx=ax;by=ay-S.ey*L}
      arrow(c,ax,ay,bx,by,'#FFD60A',9);
      if(S.axis==='x')tagT(c,'인력 (깡통이 끌려와요)',(ax+bx)/2,ay-26,'#FFD60A',24);
      else tagT(c,'인력',ax,Math.min(ay,by)-24,'#FFD60A',24);
    }
    /* 아래 안내줄 : 전자 개수 보존 + 표면 전하 */
    rr(c,40,H-84,W-80,64,16,'rgba(255,255,255,.06)');
    var ne=el.length,nn2=nuc.length;
    txt(c,'원자핵(+) '+nn2+'개 · 자유 전자(−) '+ne+'개 · 전체 전하 '+(nn2-ne),66,H-44,'#E8EEF6',26,'left');
    var ln,col,nr=Math.round(S.near),fr=Math.round(S.far);
    if(Math.abs(nr)>=1){
      ln='막대 쪽 면 '+(nr>0?'(+)':'(−)')+'  ·  반대쪽 면 '+(fr>0?'(+)':'(−)');
      txt(c,ln,W-66,H-44,'#FFD60A',26,'right');
    }else txt(c,'어느 쪽도 전하가 쏠리지 않았어요',W-66,H-44,'#8EA3B8',24,'right');
  }
  function info(){
    return {sig:S.sig,s:S.s,pol:Math.abs(S.s),gap:S.gap,near:S.near,far:S.far,axis:S.axis,maxPol:S.maxPol,
      saw:{neg:S.saw.neg,pos:S.saw.pos,neu:S.saw.neu},nuclei:nuc.length,electrons:el.length};
  }
  return {W:W,H:H,reset:reset,setSig:setSig,down:down,move:move,up:up,step:step,draw:draw,info:info,
    _dbg:function(){return {S:S,nuc:nuc,el:el}}};
}

/* ============================================================
   2. 검전기 · 금속판 / 금속박(잎) · 손가락(접지)
   ============================================================ */
function createScope(){
  var W=1120,H=760;
  var PL={x:640,y:186,w:264,h:60},STM={x:640,y0:216,y1:446,w:30},PV={x:640,y:446};
  var LEN=176,PHI_MAX=1.08,M=4,GMAX=290,MING=22,FIN0={x:876,y:186};
  var N={P:8,S:4,L:12},NT=24,WP=N.P/NT,WS=N.S/NT,WL=N.L/NT;
  var ents=[],i;
  for(i=0;i<36;i++)ents.push({id:i,st:i<NT?'in':'out',zone:i<8?'P':i<12?'S':'L',leaf:(i%2?1:-1),a:0,b:0,tr:null,al:1});
  var S={sig:-1,rod:{x:130,y:236,gx:0,gy:0,drag:false},axis:'x',fin:{x:FIN0.x,y:FIN0.y,gx:0,gy:0,drag:false},
         s:0,phi:0.03,om:0,t:0,tick:0,grounded:false,qL:0,Q:0,gap:999,
         saw:{open:false,ground:false,charged:false},opened:false,maxPhi:0};
  function resetEnts(){
    ents.forEach(function(e,k){e.st=k<NT?'in':'out';e.zone=k<8?'P':k<12?'S':'L';e.leaf=(k%2?1:-1);e.tr=null;e.al=1});
    layoutAll(true);
  }
  function reset(){
    S.sig=-1;S.rod.x=130;S.rod.y=236;S.rod.drag=false;S.fin.x=FIN0.x;S.fin.y=FIN0.y;S.fin.drag=false;S.axis='x';
    S.s=0;S.phi=0.03;S.om=0;S.tick=0;S.grounded=false;S.qL=0;S.Q=0;S.saw={open:false,ground:false,charged:false};S.opened=false;S.maxPhi=0;
    resetEnts();
  }
  function rodDims(){return S.axis==='x'?[30,250]:[260,30]}
  function gapNow(){
    var d=rodDims(),g1=rectGap(S.rod.x,S.rod.y,d[0]/2,d[1]/2,PL.x,PL.y,PL.w/2,PL.h/2);
    var g2=rectGap(S.rod.x,S.rod.y,d[0]/2,d[1]/2,STM.x,(STM.y0+STM.y1)/2,STM.w/2,(STM.y1-STM.y0)/2);
    return Math.min(g1,g2);
  }
  function fixAxis(){
    var dx=S.rod.x-PL.x,dy=S.rod.y-PL.y;
    if(S.axis==='x'&&Math.abs(dy)>Math.abs(dx)*1.05+90)S.axis='y';
    else if(S.axis==='y'&&Math.abs(dx)>Math.abs(dy)*1.05+170)S.axis='x';
  }
  function pushOut(){
    var guard=0;
    while(gapNow()<MING&&guard++<200){
      var dx=S.rod.x-PL.x,dy=S.rod.y-(PL.y+30),L=Math.hypot(dx,dy)||1;S.rod.x+=dx/L*3;S.rod.y+=dy/L*3;
    }
    var d=rodDims();S.rod.x=clamp(S.rod.x,d[0]/2+8,W-d[0]/2-8);S.rod.y=clamp(S.rod.y,d[1]/2+100,H-d[1]/2-90);
  }
  function finOK(){
    /* 손가락 끝은 금속판 오른쪽 가장자리 바깥으로만 */
    var minx=PL.x+PL.w/2+3;
    if(S.fin.x<minx&&Math.abs(S.fin.y-PL.y)<PL.h/2+26){S.fin.x=minx}
    S.fin.x=clamp(S.fin.x,40,W-220);S.fin.y=clamp(S.fin.y,60,H-120);
    S.grounded=(S.fin.x<=PL.x+PL.w/2+18)&&Math.abs(S.fin.y-PL.y)<PL.h/2+16;
  }
  function setSig(v){if(v!==S.sig){S.saw={open:false,ground:false,charged:false};S.opened=false}S.sig=v}
  function down(x,y){
    var d=rodDims();
    if(Math.abs(x-S.fin.x-100)<130&&Math.abs(y-S.fin.y)<52){S.fin.drag=true;S.fin.gx=x-S.fin.x;S.fin.gy=y-S.fin.y;return true}
    if(Math.abs(x-S.rod.x)<d[0]/2+26&&Math.abs(y-S.rod.y)<d[1]/2+26){S.rod.drag=true;S.rod.gx=x-S.rod.x;S.rod.gy=y-S.rod.y;return true}
    return false;
  }
  function move(x,y){
    if(S.rod.drag){S.rod.x=x-S.rod.gx;S.rod.y=y-S.rod.gy;fixAxis();pushOut();fixAxis()}
    if(S.fin.drag){S.fin.x=x-S.fin.gx;S.fin.y=y-S.fin.gy;finOK()}
  }
  function up(){S.rod.drag=false;S.fin.drag=false}

  /* ----- 좌표 ----- */
  function dirOf(leaf,phi){return [leaf*Math.sin(phi),Math.cos(phi)]}
  function nrmOf(leaf,phi){return [leaf*Math.cos(phi),-Math.sin(phi)]}
  function world(zone,leaf,a,b,phi){
    if(zone==='P')return [PL.x+a,PL.y+b];
    if(zone==='S')return [STM.x+a,STM.y0+b];
    var d=dirOf(leaf,phi),n=nrmOf(leaf,phi);
    return [PV.x+d[0]*b+n[0]*a,PV.y+d[1]*b+n[1]*a];
  }
  /* 각 구역에서 쉬고 있는 전자들의 자리를 고르게 배치 */
  function slotsFor(zone,n,i){
    if(zone==='P'){return [n>1?-110+i*(220/(n-1)):0,0]}
    if(zone==='S'){return [8,n>1?26+i*(190/(n-1)):120]}
    return [11,n>1?14+i*((LEN-28)/(n-1)):LEN/2];
  }
  function layoutAll(snap,dt){
    var k=snap?1:kk(dt,14);
    ['P','S'].forEach(function(z){
      var list=ents.filter(function(e){return e.st==='in'&&!e.tr&&e.zone===z});
      list.forEach(function(e,i){var s=slotsFor(z,list.length,i);e.a+=(s[0]-e.a)*k;e.b+=(s[1]-e.b)*k});
    });
    [-1,1].forEach(function(lf){
      var list=ents.filter(function(e){return e.st==='in'&&!e.tr&&e.zone==='L'&&e.leaf===lf});
      list.forEach(function(e,i){var s=slotsFor('L',list.length,i);e.a+=(s[0]-e.a)*k;e.b+=(s[1]-e.b)*k});
    });
  }
  /* ----- 전자 이동 경로 ----- */
  function chain(leaf){
    var d=dirOf(leaf||1,S.phi),lp=[PV.x+d[0]*LEN*.55,PV.y+d[1]*LEN*.55];
    var tip=[S.fin.x+6,S.fin.y];
    return [lp,[PV.x,PV.y],[STM.x,STM.y0+130],[STM.x,STM.y0],[PL.x,PL.y],[PL.x+PL.w/2-14,PL.y],tip,[tip[0]+150,tip[1]]];
  }
  var IDX={L:0,S:2,P:4,G:7};
  function startTransit(e,from,to,leaf){
    var F=chain(leaf||e.leaf),ia=IDX[from],ib=IDX[to],pts;
    if(ia<=ib)pts=F.slice(ia,ib+1);else pts=F.slice(ib,ia+1).reverse();
    if(from!=='G'){var w=world(e.zone,e.leaf,e.a,e.b,S.phi);pts[0]=w}
    var len=0,seg=[];for(var q=1;q<pts.length;q++){var l=Math.hypot(pts[q][0]-pts[q-1][0],pts[q][1]-pts[q-1][1]);seg.push(l);len+=l}
    e.tr={from:from,to:to,pts:pts,seg:seg,len:len,t:0,dur:Math.max(.32,len/430),leaf:leaf||e.leaf};
    if(to==='L')e.leaf=leaf||e.leaf;
  }
  function trPos(e){
    var tr=e.tr,u=sst(clamp(tr.t/tr.dur,0,1)),d=u*tr.len,q=0;
    while(q<tr.seg.length-1&&d>tr.seg[q]){d-=tr.seg[q];q++}
    var f=tr.seg[q]>0?clamp(d/tr.seg[q],0,1):0;
    return [tr.pts[q][0]+(tr.pts[q+1][0]-tr.pts[q][0])*f,tr.pts[q][1]+(tr.pts[q+1][1]-tr.pts[q][1])*f];
  }
  function finishTransit(e){
    var tr=e.tr;e.tr=null;
    if(tr.to==='G'){e.st='out';return}
    e.zone=tr.to;
    if(tr.to==='P'){e.a=tr.from==='G'?118:0;e.b=0}
    else if(tr.to==='S'){e.a=8;e.b=tr.from==='P'?0:220}
    else{e.a=11;e.b=0;e.leaf=tr.leaf}
  }
  /* ----- 쏠림 계산 ----- */
  function contW(){
    var w={P:0,S:0,L:0},n=0;
    ents.forEach(function(e){
      if(e.st!=='in')return;n++;
      if(!e.tr){w[e.zone]+=1;return}
      var u=clamp(e.tr.t/e.tr.dur,0,1);
      if(e.tr.to==='G'){w[e.tr.from]+=(1-u)}
      else if(e.tr.from==='G'){w[e.tr.to]+=u}
      else{w[e.tr.from]+=(1-u);w[e.tr.to]+=u}
    });
    return w;
  }
  function committed(){
    var c={P:0,S:0,L:0},n=0;
    ents.forEach(function(e){
      if(e.st!=='in')return;
      if(e.tr){if(e.tr.to==='G')return;c[e.tr.to]++;n++}else{c[e.zone]++;n++}
    });
    return {c:c,n:n};
  }
  function lrm(v,total){
    var ks=['P','S','L'],o={},fr=[],sum=0;
    ks.forEach(function(k){var x=Math.max(0,v[k]);o[k]=Math.floor(x);fr.push([x-o[k],k]);sum+=o[k]});
    var d=total-sum;fr.sort(function(a,b){return b[0]-a[0]});var q=0;
    while(d>0){o[fr[q%3][1]]++;d--;q++}
    q=0;fr.reverse();
    while(d<0&&q<12){var kz=fr[q%3][1];if(o[kz]>0){o[kz]--;d++}q++}
    return o;
  }
  function targets(){
    var ew=contW(),Q=NT-(ew.P+ew.S+ew.L),s=S.s,T;
    if(S.grounded)T={P:s*M,S:0,L:0};
    else T={P:Q*WP+s*M,S:Q*WS,L:Q*WL-s*M};
    return {ew:ew,Q:Q,T:T};
  }
  function plan(){
    var cm=committed(),c=cm.c,tg=targets(),T=tg.T;
    var total=S.grounded?Math.round(NT-(T.P+T.S+T.L)):cm.n;
    var te=lrm({P:N.P-T.P,S:N.S-T.S,L:N.L-T.L},total);
    var d={P:te.P-c.P,S:te.S-c.S,L:te.L-c.L};
    function free(z){return ents.filter(function(e){return e.st==='in'&&!e.tr&&e.zone===z})}
    var ks=['P','S','L'];
    if(total<cm.n){
      var z=ks.slice().sort(function(a,b){return d[a]-d[b]}).filter(function(k){return free(k).length>0})[0];
      if(z){var e=free(z)[0];startTransit(e,z,'G');return}
    }else if(total>cm.n){
      var zz=ks.slice().sort(function(a,b){return d[b]-d[a]})[0],ou=ents.filter(function(e){return e.st==='out'})[0];
      if(ou){ou.st='in';ou.zone=zz;ou.leaf=(c.L%2?1:-1);startTransit(ou,'G',zz,ou.leaf);return}
    }
    var src=ks.slice().sort(function(a,b){return d[a]-d[b]})[0],dst=ks.slice().sort(function(a,b){return d[b]-d[a]})[0];
    if(d[src]<0&&d[dst]>0){
      var fl=free(src);if(fl.length){
        var e2=fl[0],lf=e2.leaf;
        if(dst==='L'){var nl=ents.filter(function(x){return x.st==='in'&&x.zone==='L'&&!x.tr&&x.leaf===-1}).length,nr=ents.filter(function(x){return x.st==='in'&&x.zone==='L'&&!x.tr&&x.leaf===1}).length;lf=nl<=nr?-1:1}
        startTransit(e2,src,dst,lf);
      }
    }
  }
  function step(dt){
    S.t+=dt;fixAxis();pushOut();fixAxis();finOK();
    var gap=gapNow();S.gap=gap;
    var gg=gOf(gap,GMAX,MING),sT=S.sig<0?gg:S.sig>0?-gg:0;
    S.s+=(sT-S.s)*kk(dt,12);if(Math.abs(S.s)<1e-4)S.s=0;
    /* 전자 이동 진행 */
    ents.forEach(function(e){if(e.tr){e.tr.t+=dt;if(e.tr.t>=e.tr.dur)finishTransit(e)}});
    S.tick+=dt;if(S.tick>=.07){S.tick=0;plan()}
    layoutAll(false,dt);
    /* 금속박 벌어짐: 금속박의 알짜 전하(전자 알갱이 + 연속 보정)에 비례, 부호와 무관 */
    var tg=targets(),cm=committed();
    var total=S.grounded?Math.round(NT-(tg.T.P+tg.T.S+tg.T.L)):cm.n;
    var te=lrm({P:N.P-tg.T.P,S:N.S-tg.T.S,L:N.L-tg.T.L},total);
    var corr=tg.T.L-(N.L-te.L);
    var qL=(N.L-tg.ew.L)+clamp(corr,-.5,.5);
    S.qL=qL;S.Q=tg.Q;
    var phT=0.03+(PHI_MAX-0.03)*Math.pow(clamp(Math.abs(qL)/M,0,1),.8);
    var acc=60*(phT-S.phi)-10*S.om;S.om+=acc*dt;S.phi+=S.om*dt;S.phi=clamp(S.phi,0.02,PHI_MAX+.08);
    S.maxPhi=Math.max(S.maxPhi,S.phi);
    /* 관찰 기록 */
    if(!S.grounded&&Math.abs(S.s)>.6&&S.phi>.55*PHI_MAX){S.saw.open=true;S.opened=true}
    if(S.grounded&&Math.abs(S.s)>.5&&S.opened&&S.phi<.2)S.saw.ground=true;
    if(S.saw.ground&&!S.grounded&&Math.abs(S.s)<.03&&Math.abs(tg.Q)>=1.6&&S.phi>.25)S.saw.charged=true;
  }
  function leafPoly(c,leaf,phi,col){
    var d=dirOf(leaf,phi),n=nrmOf(leaf,phi),w0=6,w1=19;
    var A=[PV.x+n[0]*w0,PV.y+n[1]*w0],B=[PV.x-n[0]*w0,PV.y-n[1]*w0];
    var C=[PV.x+d[0]*LEN-n[0]*w1,PV.y+d[1]*LEN-n[1]*w1],D=[PV.x+d[0]*LEN+n[0]*w1,PV.y+d[1]*LEN+n[1]*w1];
    var g=c.createLinearGradient(PV.x,PV.y,PV.x+d[0]*LEN,PV.y+d[1]*LEN);g.addColorStop(0,'#f6d77a');g.addColorStop(.5,'#e3b84a');g.addColorStop(1,'#c89a2c');
    c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(D[0],D[1]);c.lineTo(C[0],C[1]);c.lineTo(B[0],B[1]);c.closePath();
    c.fillStyle=g;c.fill();c.strokeStyle='rgba(60,40,0,.55)';c.lineWidth=2;c.stroke();
  }
  function draw(c){
    bg(c,W,H);
    /* 유리 병 */
    var jg=c.createLinearGradient(470,0,810,0);jg.addColorStop(0,'rgba(160,210,255,.16)');jg.addColorStop(.5,'rgba(160,210,255,.05)');jg.addColorStop(1,'rgba(160,210,255,.16)');
    c.beginPath();c.roundRect(470,316,340,334,[10,10,40,40]);c.fillStyle=jg;c.fill();
    c.strokeStyle='rgba(190,225,255,.5)';c.lineWidth=4;c.stroke();
    c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(494,350);c.lineTo(494,600);c.stroke();
    /* 마개 */
    rr(c,560,296,160,30,8,'#31404f');
    /* 줄기 */
    var sg=c.createLinearGradient(STM.x-STM.w/2,0,STM.x+STM.w/2,0);sg.addColorStop(0,'#8996a6');sg.addColorStop(.5,'#c7d1dd');sg.addColorStop(1,'#7b8898');
    rr(c,STM.x-STM.w/2,STM.y0,STM.w,STM.y1-STM.y0,8,sg);
    /* 금속판 */
    var pg=c.createLinearGradient(0,PL.y-PL.h/2,0,PL.y+PL.h/2);pg.addColorStop(0,'#dbe3ec');pg.addColorStop(.5,'#aab6c4');pg.addColorStop(1,'#7f8c9b');
    rr(c,PL.x-PL.w/2,PL.y-PL.h/2,PL.w,PL.h,22,pg);
    c.strokeStyle='rgba(20,30,45,.55)';c.lineWidth=3;c.beginPath();c.roundRect(PL.x-PL.w/2,PL.y-PL.h/2,PL.w,PL.h,22);c.stroke();
    /* 금속박 */
    leafPoly(c,-1,S.phi);leafPoly(c,1,S.phi);
    dot(c,PV.x,PV.y,9,'#4a5663');
    /* 원자핵(+) 고정 */
    for(var i=0;i<8;i++){var col=i%4,row=(i/4)|0;chg(c,PL.x-90+col*60,PL.y+(row?18:-18),9,1)}
    for(i=0;i<4;i++)chg(c,STM.x-8,STM.y0+30+i*52,9,1);
    [-1,1].forEach(function(lf){for(var q=0;q<6;q++){var w=world('L',lf,-11,14+q*30,S.phi);chg(c,w[0],w[1],7.5,1)}});
    /* 전자(−) */
    ents.forEach(function(e){
      if(e.st!=='in')return;
      var p;
      if(e.tr){p=trPos(e);var u=clamp(e.tr.t/e.tr.dur,0,1);
        var al=e.tr.to==='G'?1-clamp((u-.78)/.22,0,1):e.tr.from==='G'?clamp(u/.2,0,1):1;
        c.save();c.shadowColor='rgba(63,169,255,.9)';c.shadowBlur=12;chg(c,p[0],p[1],8.5,-1,al);c.restore();return}
      p=world(e.zone,e.leaf,e.a,e.b,S.phi);chg(c,p[0],p[1],e.zone==='L'?7:8,-1);
    });
    /* 막대 */
    var d=rodDims();
    drawRod(c,S.rod.x,S.rod.y,d[0],d[1],S.sig,true);
    var rl=S.sig<0?'(−)대전체':S.sig>0?'(+)대전체':'대전되지 않은 막대';
    txt(c,rl,clamp(S.rod.x,110,W-110),Math.max(86,S.rod.y-d[1]/2-16),S.sig<0?'#9FD3FF':S.sig>0?'#FFB79A':'#D0D6DE',26);
    /* 손가락 */
    drawFinger(c,S.fin.x,S.fin.y,S.grounded);
    if(S.grounded){
      var pu=.5+.5*Math.sin(S.t*6);c.strokeStyle='rgba(255,214,10,'+(.45+.35*pu)+')';c.lineWidth=4;c.beginPath();c.arc(PL.x+PL.w/2+4,PL.y,22+4*pu,0,TAU);c.stroke();
      txt(c,'손가락 = 땅과 연결',S.fin.x+120,S.fin.y+84,'#FFD60A',24);
    }else txt(c,'손가락',S.fin.x+110,S.fin.y+84,'#E9C9AE',24);
    /* 안내 (처음에만) */
    if(!S.saw.open&&!S.saw.ground&&Math.abs(S.s)<.01&&!S.rod.drag&&!S.fin.drag){
      var p2=.5+.5*Math.sin(S.t*2.4);c.strokeStyle='rgba(255,214,10,'+(.25+.35*p2)+')';c.lineWidth=3;c.setLineDash([8,8]);
      c.beginPath();c.roundRect(S.rod.x-d[0]/2-18,S.rod.y-d[1]/2-18,d[0]+36,d[1]+36,24);c.stroke();c.setLineDash([]);
    }
    /* 부분별 알짜 전하 (전자 개수로 말해 준다: 모자라면 (+), 남으면 (−)) */
    var tg=targets(),qP=Math.round(N.P-tg.ew.P),qL2=Math.round(N.L-tg.ew.L);
    rr(c,716,22,380,104,16,'rgba(255,255,255,.06)');
    txt(c,'금속판',740,60,'#C9D3DE',24,'left');txt(c,'금속박',740,106,'#C9D3DE',24,'left');
    function chip(v,y){
      if(v===0){txt(c,'전하 없음',1076,y,'#8EA3B8',24,'right');return}
      var pos=v>0,col=pos?'#FF8A65':'#64D2FF';
      txt(c,pos?'(+)  전자 '+v+'개 부족':'(−)  전자 '+(-v)+'개 남음',1076,y,col,24,'right');
    }
    chip(qP,60);chip(qL2,106);
    /* 아래 줄 : 전자 개수 보존 */
    rr(c,40,H-84,W-80,64,16,'rgba(255,255,255,.06)');
    var nIn=ents.filter(function(e){return e.st==='in'}).length,gnd=NT-nIn;
    txt(c,'검전기 속 전자 '+nIn+'개 · 땅과 주고받은 전자 '+(gnd>0?gnd+'개 나감':gnd<0?(-gnd)+'개 들어옴':'0개'),66,H-44,'#E8EEF6',26,'left');
    txt(c,'합계 '+(nIn+gnd)+'개 (처음 전자 수 그대로)',W-66,H-44,'#FFD60A',26,'right');
    /* 전기력 표시는 금속박이 벌어진 결과로만 나타남 */
    if(S.phi>.3){
      [-1,1].forEach(function(lf){
        var dd=dirOf(lf,S.phi),pp=[PV.x+dd[0]*LEN*.8,PV.y+dd[1]*LEN*.8],x1=pp[0]+lf*30;
        arrow(c,x1,pp[1],x1+lf*46,pp[1],'#FFD60A',7);
      });
      tagT(c,'같은 전기끼리 → 척력',960,540,'#FFD60A',24);
    }
  }
  function info(){
    var nIn=ents.filter(function(e){return e.st==='in'}).length;
    return {sig:S.sig,s:S.s,pol:Math.abs(S.s),grounded:S.grounded,phi:S.phi,phiMax:PHI_MAX,qL:S.qL,Q:S.Q,gap:S.gap,
      nIn:nIn,gnd:NT-nIn,total:NT,saw:{open:S.saw.open,ground:S.saw.ground,charged:S.saw.charged},maxPhi:S.maxPhi};
  }
  layoutAll(true);
  return {W:W,H:H,reset:reset,setSig:setSig,down:down,move:move,up:up,step:step,draw:draw,info:info,
    _dbg:function(){return {S:S,ents:ents}}};
}

G.EEInd={createCan:createCan,createScope:createScope,chg:chg,arrow:arrow,drawRod:drawRod,drawFinger:drawFinger,bg:bg};
})(typeof window!=='undefined'?window:globalThis);
