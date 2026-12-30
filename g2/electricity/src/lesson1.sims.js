/* ============================================================
   전기 1차시 「마찰 전기」 · 장면 그림과 시뮬레이션
   - 빗과 머리카락(도입, 빗을 직접 끌어 빗질) · 빨대 실험(해 보기, 직접 드래그) · 원자 모형 · 전기력 그림
   - 표지(COVER)는 모션그래픽, 정리(sc-end)는 카드마다 canvas.endc 모션그래픽
   ============================================================ */

/* ---------- 머리카락·빗 그림 도구 (표지와 생각 열기가 함께 씀) ---------- */
var HZ=(function(){
  var TAU=6.2832;
  var BASE='#2b170c',COLS=['#43240f','#5d341b','#784927','#956036','#b77f4c'];
  function rnd(seed){var s=seed;return function(){s=(s*16807)%2147483647;return s/2147483647}}
  /* 머리카락 한 묶음: 길잡이 곡선 g=[x0,y0,x1,y1,x2,y2,x3,y3] 둘레에 가닥 n 올 */
  function clump(R,g,n,spr){
    var st=[];
    for(var i=0;i<n;i++){
      var u=R()-.5,v=R()-.5,w=R()-.5,z=R()-.5,q=R();
      var ci=q<.18?0:q<.45?1:q<.72?2:q<.92?3:4;
      st.push({d:[u*spr*.35,v*spr*.35,u*spr*.8+w*5,v*spr*.8+z*5,u*spr*1.3+w*8,v*spr+z*8,u*spr*1.7+w*14,v*spr*1.1+z*18],
        c:ci,m:.82+R()*.36,w:1.1+R()*1.1,h:R()<.34,fx:R()-.5,fy:R()-.5});
    }
    return {g:g,s:st,ox:0,oy:0,vx:0,vy:0,r:R()-.5,r2:R()};
  }
  /* 변형을 준 가닥의 제어점 */
  function ctrl(cl,s,q){
    var g=cl.g,d=s.d,k=1+(q||0)*(s.m-1)*1.6,ox=cl.ox*k,oy=cl.oy*k,fx=(q||0)*s.fx*16,fy=(q||0)*s.fy*16;
    return [g[0]+d[0],g[1]+d[1],
      g[2]+d[2]+ox*.14,g[3]+d[3]+oy*.14,
      g[4]+d[4]+ox*.6+fx*.5,g[5]+d[5]+oy*.6+fy*.5,
      g[6]+d[6]+ox+fx,g[7]+d[7]+oy+fy];
  }
  function pt(p,t){var m=1-t,a=m*m*m,b=3*m*m*t,c=3*m*t*t,d=t*t*t;return [a*p[0]+b*p[2]+c*p[4]+d*p[6],a*p[1]+b*p[3]+c*p[5]+d*p[7]]}
  function gpt(cl,t){var g=cl.g;return pt([g[0],g[1],g[2]+cl.ox*.14,g[3]+cl.oy*.14,g[4]+cl.ox*.6,g[5]+cl.oy*.6,g[6]+cl.ox,g[7]+cl.oy],t)}
  function lerp(a,b,t){return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
  /* 곡선의 t0~t1 구간만 (윤기) */
  function seg(path,p,t0,t1){
    function split(P,t){var a=lerp(P[0],P[1],t),b=lerp(P[1],P[2],t),c=lerp(P[2],P[3],t),d=lerp(a,b,t),e=lerp(b,c,t),f=lerp(d,e,t);return {l:[P[0],a,d,f],r:[f,e,c,P[3]]}}
    var P=[[p[0],p[1]],[p[2],p[3]],[p[4],p[5]],[p[6],p[7]]];
    var R=t0>0?split(P,t0).r:P,S=split(R,(t1-t0)/(1-t0)).l;
    path.moveTo(S[0][0],S[0][1]);path.bezierCurveTo(S[1][0],S[1][1],S[2][0],S[2][1],S[3][0],S[3][1]);
  }
  function draw(c,list,q,o){
    o=o||{};
    c.save();c.lineCap='round';
    var i,j,cl,p;
    /* 속을 채우는 굵은 밑머리 */
    if(o.base!==false){
      var bp=new Path2D();
      for(i=0;i<list.length;i++){cl=list[i];var g=cl.g;
        seg(bp,[g[0],g[1],g[2]+cl.ox*.14,g[3]+cl.oy*.14,g[4]+cl.ox*.6,g[5]+cl.oy*.6,g[6]+cl.ox,g[7]+cl.oy],0,o.bt||.66)}
      c.strokeStyle=BASE;c.lineWidth=o.bw||13;c.stroke(bp);
    }
    var path=[new Path2D(),new Path2D(),new Path2D(),new Path2D(),new Path2D()],hi=new Path2D(),hi2=new Path2D(),all=[];
    for(i=0;i<list.length;i++){cl=list[i];
      for(j=0;j<cl.s.length;j++){var s=cl.s[j];p=ctrl(cl,s,q);
        var P=path[s.c];P.moveTo(p[0],p[1]);P.bezierCurveTo(p[2],p[3],p[4],p[5],p[6],p[7]);
        if(s.h){var sh=cl.r2*.09;seg(hi,p,.2+sh,.4+sh);seg(hi2,p,.27+sh,.34+sh)}
      }
    }
    var k=o.lw||1.55;
    for(i=0;i<5;i++){c.strokeStyle=COLS[i];c.lineWidth=k*(i>2?.85:1.1);c.stroke(path[i])}
    c.strokeStyle='rgba(255,212,160,.26)';c.lineWidth=k*1.15;c.stroke(hi);
    c.strokeStyle='rgba(255,236,208,.34)';c.lineWidth=k*.9;c.stroke(hi2);
    c.restore();
  }
  /* 입체 플라스틱 빗 (한 번만 그려 두고 돌려 쓴다) · 가운데 = 빗등 가운데, 빗살은 아래쪽 */
  var CL=270,CT=92,SPR=null;
  function sprite(){
    if(SPR)return SPR;
    var S=3,w=CL+80,h=CT+130,cv=document.createElement('canvas');cv.width=w*S;cv.height=h*S;
    var c=cv.getContext('2d');c.scale(S,S);c.translate(w/2,50);
    c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=16*S;c.shadowOffsetY=8*S;
    /* 빗살 */
    var n=29,x0=-CL/2+13,step=(CL-26)/(n-1);
    var tg=c.createLinearGradient(0,10,0,CT+16);tg.addColorStop(0,'#7a55d4');tg.addColorStop(.55,'#9c78ee');tg.addColorStop(1,'#c3a8ff');
    c.beginPath();
    for(var i=0;i<n;i++){var x=x0+i*step,edge=(i===0||i===n-1),hw=edge?4.6:3,tw=edge?3:1.7,len=edge?CT-4:CT;
      c.moveTo(x-hw,8);c.lineTo(x-tw,8+len-3);c.quadraticCurveTo(x,8+len+3,x+tw,8+len-3);c.lineTo(x+hw,8);c.closePath()}
    c.fillStyle=tg;c.fill();
    c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0;
    c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=.9;c.lineCap='round';
    for(i=0;i<n;i++){x=x0+i*step;c.beginPath();c.moveTo(x-1.2,18);c.lineTo(x-.7,CT-8);c.stroke()}
    /* 빗등 */
    var g=c.createLinearGradient(0,-28,0,18);g.addColorStop(0,'#efe6ff');g.addColorStop(.18,'#c5acff');g.addColorStop(.55,'#8c66e4');g.addColorStop(.86,'#6a47c2');g.addColorStop(1,'#8d6ce0');
    c.beginPath();c.moveTo(-CL/2,12);c.lineTo(-CL/2,-6);c.quadraticCurveTo(-CL/2+2,-27,-CL/2+34,-28);c.lineTo(CL/2-34,-28);c.quadraticCurveTo(CL/2-2,-27,CL/2,-6);c.lineTo(CL/2,12);c.quadraticCurveTo(CL/2-3,17,CL/2-12,16);c.lineTo(-CL/2+12,16);c.quadraticCurveTo(-CL/2+3,17,-CL/2,12);c.closePath();
    c.fillStyle=g;c.fill();c.strokeStyle='rgba(35,14,80,.55)';c.lineWidth=1.4;c.stroke();
    c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=3;c.beginPath();c.moveTo(-CL/2+28,-20);c.quadraticCurveTo(0,-23,CL/2-28,-20);c.stroke();
    c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=7;c.beginPath();c.moveTo(-CL/2+22,-10);c.quadraticCurveTo(-30,-13,40,-11);c.stroke();
    c.strokeStyle='rgba(40,16,90,.35)';c.lineWidth=1.6;c.beginPath();c.moveTo(-CL/2+16,6);c.lineTo(CL/2-16,6);c.stroke();
    SPR={cv:cv,w:w,h:h};return SPR;
  }
  function comb(c,x,y,ang,sc){var S=sprite();c.save();c.translate(x,y);c.rotate(ang);c.scale(sc||1,sc||1);c.drawImage(S.cv,-S.w/2,-50,S.w,S.h);c.restore()}
  function w(x,y,ang,lx,ly){var ca=Math.cos(ang),sa=Math.sin(ang);return [x+lx*ca-ly*sa,y+lx*sa+ly*ca]}
  /* 찌릿 불꽃: 두 점 사이의 들쭉날쭉한 선 */
  function zap(c,a,b,col,al,wd){
    var n=5,dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
    c.save();c.lineJoin='round';c.lineCap='round';c.beginPath();c.moveTo(a[0],a[1]);
    for(var i=1;i<n;i++){var t=i/n,j=(Math.random()-.5)*Math.min(26,L*.45);c.lineTo(a[0]+dx*t+nx*j,a[1]+dy*t+ny*j)}
    c.lineTo(b[0],b[1]);
    c.shadowColor=col;c.shadowBlur=18;c.strokeStyle=col;c.globalAlpha=al;c.lineWidth=(wd||3)*1.6;c.stroke();
    c.shadowBlur=0;c.strokeStyle='#fffef2';c.lineWidth=(wd||3)*.55;c.stroke();
    c.restore();
  }
  function glow(c,x,y,r,rgb,al){
    var g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+rgb+','+al+')');g.addColorStop(1,'rgba('+rgb+',0)');
    c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore();
  }
  return {rnd:rnd,clump:clump,draw:draw,comb:comb,w:w,zap:zap,glow:glow,pt:pt,gpt:gpt,CL:CL,CT:CT};
})();

try{
/* 1. 도입 · 머리 빗기: 빗을 직접 잡고 문지르면 전자가 머리카락 → 빗으로 옮겨 감 (원자핵은 그대로) */
(function(){
  var cv=$('#brushCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),rf=0,run=false,t=0,lt=0;
  if(cv.width>W*1.6){cv.width=Math.round(W*1.6);cv.height=Math.round(H*1.6);c.setTransform(1.6,0,0,1.6,0,0)}   /* 머리카락이 많아 해상도를 제한 */
  var hl=document.createElement('canvas'),hc=hl.getContext('2d'),moveSum=1,drawn=false;hl.width=cv.width;hl.height=cv.height;
  var HX=400,HY=300,CL=HZ.CL,CT=HZ.CT,TIP=8+CT,NE=6,FULL=1500;
  var msg=$('#brushMsg');
  var rub=0,q=0,ne=0,marks=[],slots=[],fly=[],zaps=[],auto=null,drag=null,touched=false;
  var cm={x:850,y:330,px:850,py:330,a:0};
  cv.style.touchAction='none';cv.style.cursor='grab';
  function say(s){if(msg&&msg.textContent!==s)msg.textContent=s}
  function cl01(u){return Math.max(0,Math.min(1,u))}
  function ease(u){u=cl01(u);return u*u*(3-2*u)}
  /* 빗살이 늘 머리 쪽을 향한다 */
  function angleAt(x,y){var tx=HX+8,ty=Math.max(HY-10,Math.min(HY+200,y));var dx=tx-x,dy=ty-y;return Math.atan2(-dx,dy)}
  cm.a=angleAt(cm.x,cm.y);

  /* ---------- 머리카락 ---------- */
  var R=HZ.rnd(20261229),LK=[];
  function chain(P,u){var n=P.length-1,k=Math.min(n-1,Math.floor(u*n)),f=u*n-k;return [P[k][0]+(P[k+1][0]-P[k][0])*f,P[k][1]+(P[k+1][1]-P[k][1])*f]}
  var i,u,r;
  /* 목 뒤로 흘러내리는 안쪽 머리 */
  for(i=0;i<9;i++){u=i/8;r=chain([[462,288],[500,340],[492,438]],u);
    LK.push(HZ.clump(R,[r[0],r[1],r[0]+46,r[1]+42,506+34*R(),452+56*R(),470+96*R(),590+84*R()],14,13))}
  /* 정수리에서 뒤통수를 타고 내려오는 머리 */
  for(i=0;i<28;i++){u=i/27;r=chain([[326,172],[382,130],[458,128],[522,166],[552,236]],u);
    LK.push(HZ.clump(R,[r[0],r[1],r[0]+78-24*u,r[1]-20+52*u,572-24*u+22*R(),262+136*u+24*R(),528+106*R()-20*u,528+132*R()],15,14))}
  /* 귀 위를 지나 뒤로 넘긴 옆머리 */
  for(i=0;i<13;i++){u=i/12;r=chain([[322,174],[364,200],[428,224]],u);
    LK.push(HZ.clump(R,[r[0],r[1],r[0]+56,r[1]+10,470+18*u+14*R(),266+44*u,486+78*R(),502+128*R()],14,11))}
  /* 앞머리 */
  var bang=[];
  for(i=0;i<6;i++){bang.push(HZ.clump(R,[324+i*8,170-i*4,296+i*7,154+i*3,266+i*9,184+i*3,258+i*13,238-i*4],9,7))}
  LK=LK.concat(bang);
  LK.forEach(function(l){l.pts=[[.45,0],[.65,0],[.82,0],[1,0]]});

  /* ---------- 움직이지 않는 바탕: 배경 · 옷 · 얼굴 · 머리숱 ---------- */
  var bg=document.createElement('canvas');bg.width=cv.width;bg.height=cv.height;
  (function(){
    var b=bg.getContext('2d');b.setTransform(cv.width/W,0,0,cv.height/H,0,0);
    var g=b.createLinearGradient(0,0,W*.5,H);g.addColorStop(0,'#0a1320');g.addColorStop(1,'#101f31');b.fillStyle=g;b.fillRect(0,0,W,H);
    var gl=b.createRadialGradient(470,300,40,470,300,520);gl.addColorStop(0,'rgba(120,175,235,.20)');gl.addColorStop(1,'rgba(120,175,235,0)');b.fillStyle=gl;b.fillRect(0,0,W,H);
    function P(d,f){b.fillStyle=f;b.fill(new Path2D(d))}
    function S(d,col,w){b.strokeStyle=col;b.lineWidth=w;b.lineCap='round';b.lineJoin='round';b.stroke(new Path2D(d))}
    /* 뒤쪽 머리숱 */
    var hg=b.createLinearGradient(300,130,560,620);hg.addColorStop(0,'#4a2813');hg.addColorStop(1,'#241208');
    P('M318 170 C344 112 452 92 520 134 C590 182 590 290 570 380 C556 452 580 540 604 618 C570 628 560 604 540 640 C520 620 502 650 476 626 C460 560 450 500 458 430 C466 340 446 286 400 260 C366 240 338 214 318 170 Z',hg);
    var SR=HZ.rnd(77),under=[];
    for(var k=0;k<14;k++){var uu=k/13;under.push(HZ.clump(SR,[432+40*uu,236+70*uu,500+30*SR(),300+80*uu,470+70*SR(),420+90*SR(),468+112*SR(),560+70*SR()],9,15))}
    HZ.draw(b,under,0,{base:false,lw:1.4});
    b.fillStyle='rgba(20,9,3,.38)';b.fill(new Path2D('M430 240 C470 300 500 400 470 600 C520 640 560 600 600 610 C560 480 560 300 500 220 Z'));
    /* 옷 */
    var sg=b.createLinearGradient(230,540,600,780);sg.addColorStop(0,'#3d7f86');sg.addColorStop(1,'#1f4852');
    P('M338 534 C280 552 232 604 212 700 L196 780 L668 780 L650 696 C628 612 582 566 512 540 C478 578 378 578 338 534 Z',sg);
    S('M262 690 C272 730 268 756 262 780','rgba(8,24,30,.45)',5);S('M598 680 C590 724 596 754 604 780','rgba(8,24,30,.45)',5);
    S('M330 600 C366 624 402 630 448 624','rgba(255,255,255,.08)',10);
    /* 얼굴·목 */
    var face='M320 168 C290 188 264 226 259 260 C257 272 262 280 258 290 C250 308 231 330 225 342 C222 353 233 358 249 359 C253 367 247 371 246 377 C245 383 251 387 258 390 C253 394 247 400 252 407 C255 412 263 413 262 420 C256 432 259 450 276 458 C298 469 330 464 356 454 C362 484 362 516 344 546 C378 576 470 578 506 548 C488 508 492 462 514 424 C558 362 576 236 520 170 C470 112 372 116 320 168 Z';
    var fg=b.createLinearGradient(230,240,520,500);fg.addColorStop(0,'#fbd9bf');fg.addColorStop(.6,'#f1bd9b');fg.addColorStop(1,'#d8957a');
    P(face,fg);
    b.save();b.clip(new Path2D(face));
    var ns=b.createLinearGradient(360,440,372,520);ns.addColorStop(0,'rgba(150,72,48,.42)');ns.addColorStop(1,'rgba(150,72,48,0)');
    P('M262 440 C320 476 390 462 440 420 L520 470 L500 540 L330 540 Z',ns);
    var bl=b.createRadialGradient(314,352,4,314,352,52);bl.addColorStop(0,'rgba(236,104,104,.36)');bl.addColorStop(1,'rgba(236,104,104,0)');b.fillStyle=bl;b.fillRect(250,290,130,130);
    b.restore();
    S('M259 260 C257 272 262 280 258 290 C250 308 231 330 225 342 C222 353 233 358 249 359 C253 367 247 371 246 377 C245 383 251 387 258 390 C253 394 247 400 252 407 C255 412 263 413 262 420 C256 432 259 450 276 458 C298 469 330 464 356 454 C388 440 408 412 416 384','rgba(150,78,52,.55)',2.2);
    S('M356 454 C362 484 362 516 344 546','rgba(150,78,52,.45)',2);
    /* 눈·눈썹·코·입 */
    P('M271 252 C290 236 318 238 339 254 C320 248 294 247 272 259 Z','#4a2614');
    S('M278 291 C289 301 304 300 315 288','#3a1d10',3.6);S('M284 297 L279 304 M295 301 L293 309 M307 297 L309 305','#3a1d10',2.2);
    S('M240 347 C245 343 252 345 253 350','rgba(130,62,40,.65)',2.4);
    P('M246 377 C252 372 260 377 266 384 C272 386 276 388 278 389 C270 392 264 391 258 390 C251 387 245 383 246 377 Z','#d3707a');
    P('M258 390 C266 391 272 390 278 389 C270 402 259 406 252 407 C247 400 253 394 258 390 Z','#e2868c');
    S('M258 390 C266 392 272 390 278 389','rgba(120,40,48,.7)',1.8);
    /* 옷깃 */
    S('M338 536 C378 580 474 580 510 542','#2b626b',20);S('M338 532 C378 574 474 574 510 538','#5aa0a6',4);
    /* 귀 */
    var eg=b.createLinearGradient(392,300,446,370);eg.addColorStop(0,'#f8cfb1');eg.addColorStop(1,'#dd9c80');
    var ear='M398 318 C400 295 436 290 444 314 C450 336 436 348 430 362 C424 378 406 382 400 370 C396 362 402 356 398 346 C392 336 396 328 398 318 Z';
    P(ear,eg);S(ear,'rgba(150,78,52,.55)',2);
    S('M408 320 C412 304 436 305 434 324 C433 336 420 338 420 350 C420 358 414 364 407 360','rgba(150,78,52,.6)',2.6);
    /* 정수리·이마 선을 덮는 머리 */
    var cg=b.createLinearGradient(320,110,520,300);cg.addColorStop(0,'#5a3118');cg.addColorStop(1,'#2e180b');
    P('M316 172 C338 112 446 88 518 130 C576 168 590 250 566 320 C540 292 516 300 482 282 C460 250 428 236 394 232 C362 224 336 206 316 172 Z',cg);
    P('M452 270 C500 290 548 300 566 320 C552 380 520 420 500 446 C486 420 470 420 456 430 C466 380 470 320 452 270 Z','#2e180b');
  })();

  function restPt(l,k){var g=l.g;return HZ.pt(g,k)}
  function inComb(px,py){var dx=px-cm.x,dy=py-cm.y,ca=Math.cos(cm.a),sa=Math.sin(cm.a);var lx=dx*ca+dy*sa,ly=-dx*sa+dy*ca;return Math.abs(lx)<CL/2+4&&ly>2&&ly<TIP+8}
  function teethNear(px,py){
    var A=HZ.w(cm.x,cm.y,cm.a,-CL/2+14,TIP),B=HZ.w(cm.x,cm.y,cm.a,CL/2-14,TIP);
    var vx=B[0]-A[0],vy=B[1]-A[1],k=cl01(((px-A[0])*vx+(py-A[1])*vy)/(vx*vx+vy*vy));
    var n=[A[0]+vx*k,A[1]+vy*k];return {p:n,d:Math.hypot(n[0]-px,n[1]-py),k:k};
  }

  function clampComb(){
    cm.x=Math.max(90,Math.min(W-52,cm.x));cm.y=Math.max(44,Math.min(H-110,cm.y));
    var dx=cm.x-HX,dy=cm.y-HY,d=Math.hypot(dx,dy)||1;
    if(d<198){cm.x=HX+dx/d*198;cm.y=HY+dy/d*198}
    if(cm.x<HX+20&&cm.y>HY-214)cm.y=HY-214;   /* 빗살이 얼굴을 지나지 않게 */
  }

  var contact=[],near=[],moved=-9;
  function step(dt){
    if(auto){
      auto.t+=dt;var K=auto.k,at=auto.t,j=1;
      while(j<K.length&&at>K[j][0])j++;
      if(j>=K.length){cm.x=K[K.length-1][1];cm.y=K[K.length-1][2];auto=null}
      else{var f=ease((at-K[j-1][0])/(K[j][0]-K[j-1][0]));cm.x=K[j-1][1]+(K[j][1]-K[j-1][1])*f;cm.y=K[j-1][2]+(K[j][2]-K[j-1][2])*f}
    }
    var want=angleAt(cm.x,cm.y),da=Math.atan2(Math.sin(want-cm.a),Math.cos(want-cm.a));
    cm.a+=da*Math.min(1,dt*14);
    var mx=cm.x-cm.px,my=cm.y-cm.py,mv=Math.min(60,Math.hypot(mx,my));
    cm.px=cm.x;cm.py=cm.y;
    contact=[];near=[];moveSum=0;
    LK.forEach(function(l){
      var hit=null;
      for(var s=0;s<4;s++){var p=HZ.gpt(l,l.pts[s][0]);if(inComb(p[0],p[1])){hit={l:l,t:l.pts[s][0],p:p};break}}
      var tx=l.r*q*24,ty=(l.r2-.5)*q*20;            /* 같은 (+)전기끼리는 서로 밀어 살짝 퍼진다 */
      if(hit){
        contact.push(hit);
        l.ox+=mx*.5;l.oy+=my*.5;l.vx*=.8;l.vy*=.8;
      }
      if(q>0){
        var best=null;
        [.62,.8,1].forEach(function(k){var P=restPt(l,k),n=teethNear(P[0],P[1]);if(!best||n.d<best.d)best={d:n.d,n:n.p,P:P,k:k}});
        var s2=q*ease((330-best.d)/240);
        if(s2>0){
          var wgt=best.k>.9?1:best.k>.7?.76:.6,ax=(best.n[0]-best.P[0])/wgt,ay=(best.n[1]-best.P[1])/wgt,al=Math.hypot(ax,ay);
          if(al>250){ax*=250/al;ay*=250/al}
          var pull=Math.min(1,s2*1.15)*(.8+.34*l.r2);
          tx+=ax*pull;ty+=ay*pull;
          if(s2>.18)near.push({l:l,k:best.k,s:s2,n:best.n,d:best.d});
        }
      }
      tx+=q>0?2.2*Math.sin(t*1.3+l.r*9):0;
      l.vx+=(tx-l.ox)*70*dt;l.vy+=(ty-l.oy)*70*dt;
      var damp=Math.exp(-9*dt);l.vx*=damp;l.vy*=damp;
      l.ox+=l.vx*dt;l.oy+=l.vy*dt;
      var m=Math.hypot(l.ox,l.oy);if(m>290){l.ox*=290/m;l.oy*=290/m}
      moveSum=Math.max(moveSum,Math.abs(l.vx)*dt+Math.abs(l.vy)*dt+(hit?mv:0));
    });
    /* 문지르기 → 전자 이동 (옮겨 간 수만큼 빗은 (−), 머리카락은 (+)) */
    if(contact.length>1&&mv>1){
      moved=t;rub+=mv;q=Math.min(1,.18+rub/FULL*.82);
      var goal=Math.min(NE,1+Math.floor(rub/(FULL/NE)));
      if(ne<goal){
        var h=null,far=-1,used=marks.concat(fly.map(function(f){return {l:f.l,t:f.lt}}));
        contact.forEach(function(o){var P=HZ.gpt(o.l,o.t),d=999;used.forEach(function(m){var M=HZ.gpt(m.l,m.t);d=Math.min(d,Math.hypot(M[0]-P[0],M[1]-P[1]))});if(d>far){far=d;h=o}});
        var p=HZ.gpt(h.l,h.t);
        fly.push({k:ne,x0:p[0],y0:p[1],t0:t,l:h.l,lt:h.t});ne++;
      }
      if(Math.random()<Math.min(.9,mv*.06)){
        var h2=contact[Math.floor(Math.random()*contact.length)],a=HZ.gpt(h2.l,h2.t),n2=teethNear(a[0],a[1]);
        zaps.push({a:a,b:[a[0]+(n2.p[0]-a[0])*.5+(Math.random()-.5)*34,a[1]+(n2.p[1]-a[1])*.5+(Math.random()-.5)*34],t0:t,col:Math.random()<.55?'#59d8ff':'#ffe66a'});
      }
    }else if(near.length&&Math.random()<dt*Math.min(12,near.length*.5)){
      var h3=near[Math.floor(Math.random()*near.length)];
      if(h3.d<190){var a3=HZ.gpt(h3.l,h3.k);zaps.push({a:a3,b:teethNear(a3[0],a3[1]).p,t0:t,col:Math.random()<.55?'#59d8ff':'#ffe66a'})}
    }
    fly=fly.filter(function(f){
      if(t-f.t0<.6)return true;
      slots.push(f.k);marks.push({l:f.l,t:f.lt});return false;
    });
    zaps=zaps.filter(function(z){return t-z.t0<.14});
    if(rub>0&&mv>1&&contact.length>1)moved=t;
  }

  function slotPos(k){return HZ.w(cm.x,cm.y,cm.a,-CL/2+32+k*(CL-64)/(NE-1),-6)}
  function draw(){
    c.clearRect(0,0,W,H);
    c.drawImage(bg,0,0,W,H);
    if(!drawn||moveSum>.06){hc.setTransform(1,0,0,1,0,0);hc.clearRect(0,0,hl.width,hl.height);hc.setTransform(cv.width/W,0,0,cv.height/H,0,0);HZ.draw(hc,LK,q,{bw:10,bt:.5});drawn=true}
    c.drawImage(hl,0,0,W,H);
    if(q>0&&near.length){
      var sx=0,sy=0,sw=0;
      near.forEach(function(o){var p=HZ.gpt(o.l,o.k);sx+=(p[0]+o.n[0])/2*o.s;sy+=(p[1]+o.n[1])/2*o.s;sw+=o.s});
      var k=Math.min(1,sw/5),pu=.85+.15*Math.sin(t*7);
      HZ.glow(c,sx/sw,sy/sw,150,'60,190,255',.24*k*pu);
      HZ.glow(c,sx/sw,sy/sw,60,'255,232,130',.14*k*pu);
      near.forEach(function(o,i){if(i%9)return;var p=HZ.gpt(o.l,o.k);HZ.glow(c,p[0],p[1],20,i%18?'255,235,140':'90,210,255',.34*o.s)});
    }
    if(t-moved<.2){
      var cp=HZ.w(cm.x,cm.y,cm.a,0,TIP-20);
      HZ.glow(c,cp[0],cp[1],105,'60,190,255',.2);HZ.glow(c,cp[0],cp[1],48,'255,232,130',.14);
    }
    HZ.comb(c,cm.x,cm.y,cm.a);
    zaps.forEach(function(z){HZ.zap(c,z.a,z.b,z.col,1-(t-z.t0)/.14,3)});
    /* 옮겨 가는 전자 */
    fly.forEach(function(f){
      var u=ease((t-f.t0)/.6),to=slotPos(f.k),x=f.x0+(to[0]-f.x0)*u,y=f.y0+(to[1]-f.y0)*u-58*Math.sin(Math.PI*u);
      HZ.glow(c,x,y,30,'90,190,255',.75);chg(c,x,y,11,-1,'#8fd4ff');
    });
    var shown=[];
    marks.forEach(function(m){var p=HZ.gpt(m.l,m.t);
      for(var n=0;n<6;n++){var hit=null;shown.forEach(function(o){if(Math.hypot(o[0]-p[0],o[1]-p[1])<27)hit=o});if(!hit)break;var dx=p[0]-hit[0],dy=p[1]-hit[1],d=Math.hypot(dx,dy);if(d<1){dx=0;dy=-1;d=1}p=[hit[0]+dx/d*28,hit[1]+dy/d*28]}
      shown.push(p);dot(c,p[0],p[1],13,'rgba(20,10,8,.78)');chg(c,p[0],p[1],11,1,'#ff8a5c')});
    slots.forEach(function(k){var p=slotPos(k);dot(c,p[0],p[1],13,'rgba(10,18,40,.82)');chg(c,p[0],p[1],11,-1,'#64c8ff')});
    /* 이름표 */
    var charged=slots.length>0;
    c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=1.8;c.setLineDash([5,6]);
    c.beginPath();c.moveTo(178,162);c.lineTo(336,148);c.stroke();c.setLineDash([]);
    tag(c,charged?'머리카락 (+)전기':'머리카락',136,170,charged?'#ffb091':'#f0d2b4',24);
    var lp=HZ.w(cm.x,cm.y,cm.a,CL/2+34,-8);
    if(lp[1]>H-30||lp[0]>W-74)lp=HZ.w(cm.x,cm.y,cm.a,-CL/2-34,-8);
    if(touched||auto)tag(c,charged?'빗 (−)전기':'빗',Math.max(74,Math.min(W-78,lp[0])),Math.max(62,Math.min(H-26,lp[1]+8)),charged?'#9fdcff':'#e3d6ff',24);
    if(!touched&&!auto){
      var p2=.5+.5*Math.sin(t*2.6);
      c.strokeStyle='rgba(255,214,10,'+(.25+.4*p2)+')';c.lineWidth=3;c.setLineDash([8,9]);
      var m2=HZ.w(cm.x,cm.y,cm.a,0,36);
      c.beginPath();c.ellipse(m2[0],m2[1],108+7*p2,166+7*p2,cm.a-Math.PI/2+Math.PI/2*0,0,6.2832);c.stroke();c.setLineDash([]);
      tag(c,'빗을 잡고 끌어 보세요',Math.min(W-150,m2[0]+10),m2[1]+222,'#FFD60A',24);
    }
  }
  function guide(){
    if(auto){say('빗이 머리카락을 빗어 내려요…');return}
    if(ne===0){
      var close=false,p=HZ.w(cm.x,cm.y,cm.a,0,TIP);
      close=Math.hypot(p[0]-HX,p[1]-HY)<235;
      if(touched&&close&&contact.length<2)say('아직 문지르지 않은 빗은 가까이 대도 머리카락이 그대로예요. 빗살로 문질러 보세요.');
      else if(touched)say('빗살을 머리카락에 대고 위아래로 문질러 보세요.');
      else say('빗기 전에는 빗과 머리카락이 모두 전기적으로 중성이에요. 빗을 잡고 머리카락에 문질러 보세요.');
    }else if(t-moved<.45&&drag){
      say('문지르는 중… 전자(−)가 머리카락에서 빗으로 옮겨 가요.');
    }else if(near.length>3){
      say('머리카락이 빗 쪽으로 끌려 올라와요. 빗을 살짝 떼었다 다시 대 보세요.');
    }else say('빗을 떼어도 빗과 머리카락은 대전된 채예요. 다시 가까이 가져가 보세요.');
  }
  function loop(ts){
    if(!run)return;
    var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;t+=dt;
    step(dt);guide();draw();rf=requestAnimationFrame(loop);
  }
  function go(){if(!run){run=true;lt=0;rf=requestAnimationFrame(loop)}}
  function toCv(e){var b=cv.getBoundingClientRect();return {x:(e.clientX-b.left)*W/b.width,y:(e.clientY-b.top)*H/b.height}}
  function hit(p){var dx=p.x-cm.x,dy=p.y-cm.y,ca=Math.cos(cm.a),sa=Math.sin(cm.a),lx=dx*ca+dy*sa,ly=-dx*sa+dy*ca;return Math.abs(lx)<CL/2+44&&ly>-70&&ly<TIP+56}
  cv.addEventListener('pointerdown',function(e){
    var p=toCv(e);if(!hit(p))return;
    e.preventDefault();auto=null;touched=true;drag={id:e.pointerId,dx:cm.x-p.x,dy:cm.y-p.y};
    try{cv.setPointerCapture(e.pointerId)}catch(_){}
    cv.style.cursor='grabbing';go();
  });
  cv.addEventListener('pointermove',function(e){
    var p=toCv(e);
    if(!drag){cv.style.cursor=hit(p)?'grab':'default';return}
    if(e.pointerId!==drag.id)return;
    cm.x=p.x+drag.dx;cm.y=p.y+drag.dy;clampComb();
  });
  function up(e){if(drag&&e.pointerId===drag.id){drag=null;cv.style.cursor='grab'}}
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('lostpointercapture',up);
  $('#brushGo').addEventListener('click',function(){
    drag=null;touched=true;
    var K=[[0,cm.x,cm.y]],T=.8;
    for(var n=0;n<3;n++){
      K.push([T,520,92],[T+.42,648,214],[T+.82,690,370],[T+1.22,704,520],[T+1.7,820,290]);T+=2.2;
    }
    K.push([T+.3,772,372]);
    auto={t:0,k:K};go();
  });
  $('#brushRe').addEventListener('click',function(){
    rub=q=ne=0;marks=[];slots=[];fly=[];zaps=[];auto=null;drag=null;touched=false;
    cm.x=cm.px=850;cm.y=cm.py=330;cm.a=angleAt(850,330);
    LK.forEach(function(l){l.ox=l.oy=l.vx=l.vy=0});contact=[];near=[];drawn=false;
    guide();draw();go();
  });
  reg('sc-brush',{enter:function(){go()},leave:function(){run=false;drag=null;cancelAnimationFrame(rf)}});
  step(0);draw();
})();
}catch(e){console.warn(e)}

try{
/* 1. 해 보기 · 빨대와 털가죽 — 손가락으로 직접 끄는 실시간 물리 */
(function(){
  var cv=$('#strawCv');if(!cv)return;
  var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,run=false,t=0,lt=0;
  var CX=470,CY=390,HL=280,TH=26;
  var theta=0,om=0;
  var redChg=0,furChg=0,blueChg=0;
  var fur={x:920,y:606,drag:false},blue={x:1024,y:236,drag:false};
  var lastFur={x:920,y:606},lastBlue={x:1024,y:236};
  var sparks=[],info=null,msg=$('#strawMsg');
  cv.style.touchAction='none';
  function say(s){if(msg.textContent!==s)msg.textContent=s}
  function endP(sign){return [CX+Math.cos(theta)*HL*sign,CY+Math.sin(theta)*HL*sign]}
  function redDist(x,y){
    var ux=Math.cos(theta),uy=Math.sin(theta),rx=x-CX,ry=y-CY;
    var proj=rx*ux+ry*uy, perp=Math.abs(-rx*uy+ry*ux);
    if(Math.abs(proj)>HL){
      var sgn=proj>0?1:-1,ex=CX+ux*HL*sgn,ey=CY+uy*HL*sgn;
      return Math.hypot(x-ex,y-ey);
    }
    return perp;
  }
  function blueDist(x,y){
    if(Math.abs(x-blue.x)>170)return 999;
    return Math.abs(y-blue.y)>170?999:Math.abs(x-blue.x);
  }
  function hitFur(x,y){return Math.abs(x-fur.x)<90&&Math.abs(y-fur.y)<76}
  function hitBlue(x,y){return Math.abs(x-blue.x)<38&&Math.abs(y-blue.y)<172}
  function toCv(e){var r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
  function physics(dt){
    var ux0=Math.cos(theta),uy0=Math.sin(theta),torque=0,best=null,Tmax=0;
    [{x:fur.x,y:fur.y,q:furChg,attract:true,name:'털가죽은 (+)전기'},
     {x:blue.x,y:blue.y,q:blueChg,attract:false,name:'파란 빨대는 (−)전기'}].forEach(function(o){
      if(o.q<=0.12||redChg<=0.05)return;
      var rx=o.x-CX,ry=o.y-CY;
      var proj=Math.max(-HL,Math.min(HL,rx*ux0+ry*uy0));
      var P=[CX+ux0*proj,CY+uy0*proj];
      var d=Math.hypot(o.x-P[0],o.y-P[1]);
      if(d>520)return;
      var dd=Math.max(70,d);
      var F=5.0e6*redChg*o.q/(dd*dd);
      var gx=(o.x-P[0])/dd,gy=(o.y-P[1])/dd;
      var fx=o.attract?gx:-gx, fy=o.attract?gy:-gy;
      var tq=(P[0]-CX)*fy-(P[1]-CY)*fx;
      torque+=tq*F;
      if(Math.abs(tq*F)>Tmax){Tmax=Math.abs(tq*F);best={P:P,fx:fx,fy:fy,F:F,attract:o.attract,name:o.name}}
    });
    var I=HL*HL/3;
    om+=(torque/I)*0.95*dt;
    om-=om*2.5*dt;
    theta+=om*dt;
    if(theta>1.02){theta=1.02;if(om>0)om=-om*0.18}
    if(theta<-1.02){theta=-1.02;if(om<0)om=-om*0.18}
    if(Math.abs(om)<0.004&&Math.abs(theta)<0.004){om=0;theta=0}
    return best;
  }
  function draw(){
    c.clearRect(0,0,W,H);
    var g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,'#0c1824');g.addColorStop(1,'#09111a');
    c.fillStyle=g;c.fillRect(0,0,W,H);
    c.strokeStyle='rgba(255,255,255,.028)';c.lineWidth=1;
    for(var i=0;i<7;i++){c.beginPath();c.moveTo(0,90+i*96);c.lineTo(W,90+i*96);c.stroke()}
    for(var j=0;j<12;j++){c.beginPath();c.moveTo(60+j*96,0);c.lineTo(60+j*96,H);c.stroke()}
    /* 통 · 빨대 */
    cupTop(c,CX,CY,128);
    strawBar(c,CX,CY,HL*2,TH,theta,'#E5483C',redChg>0.35?30:0);
    dot(c,CX,CY,6,'rgba(255,255,255,.75)');
    label(c,'플라스틱 통',CX,CY+168,'#8FB4D6',23);
    /* 빨대 위 (−)전하 */
    if(redChg>0.03){
      c.globalAlpha=Math.min(1,redChg*1.2);
      for(var k=1;k<=7;k++){
        var u=k/8,x=CX+Math.cos(theta)*HL*(u*2-1),y=CY+Math.sin(theta)*HL*(u*2-1);
        chg(c,x,y,11,-1,'#3FA9FF');
      }
      c.globalAlpha=1;
    }
    /* 양쪽 끝 강조 */
    [1,-1].forEach(function(sg){
      var E=endP(sg);
      c.strokeStyle='rgba(255,214,10,'+(0.20+(info&&info.attract?0.35:0))+')';c.lineWidth=3;
      c.beginPath();c.arc(E[0],E[1],26,0,6.2832);c.stroke();
    });
    /* 털가죽 */
    c.save();
    furPatch(c,fur.x,fur.y,168,128,t);
    if(furChg>0.05){
      c.globalAlpha=Math.min(1,furChg*1.3);
      for(var f=0;f<4;f++)chg(c,fur.x-42+f*28,fur.y-2,11,1,'#FF6A3D');
      c.globalAlpha=1;
    }
    c.restore();
    label(c,'털가죽',fur.x,fur.y+96,'#EDD3B4',25);
    /* 파란 빨대 */
    c.save();
    strawBar(c,blue.x,blue.y,300,22,Math.PI/2,'#2E6BE6',blueChg>0.35?24:0);
    if(blueChg>0.05){
      c.globalAlpha=Math.min(1,blueChg*1.3);
      for(var b=0;b<3;b++)chg(c,blue.x,blue.y-58+b*58,10,-1,'#3FA9FF');
      c.globalAlpha=1;
    }
    c.restore();
    label(c,'파란 빨대',Math.min(blue.x,W-80),blue.y+182,'#9FC4FF',25);
    /* 손가락으로 끌기 안내 */
    if(redChg<0.05&&!fur.drag){
      var pu=0.5+0.5*Math.sin(t*2.2);
      c.strokeStyle='rgba(255,214,10,'+(0.18+0.3*pu)+')';c.lineWidth=3;c.setLineDash([7,8]);
      c.beginPath();c.arc(fur.x,fur.y,104+8*pu,0,6.2832);c.stroke();c.setLineDash([]);
      label(c,'끌어서 빨대를 문질러요',fur.x,fur.y-118,'#FFD60A',22);
    }
    /* 문지른 자리 불꽃 */
    sparks.forEach(function(s){var a=Math.max(0,1-(t-s.t0)/0.34);if(a<=0)return;
      c.strokeStyle='rgba(255,214,10,'+a+')';c.lineWidth=3.4;c.lineCap='round';
      c.beginPath();c.moveTo(s.x-13,s.y);c.lineTo(s.x+8,s.y+15);c.stroke()});
    sparks=sparks.filter(function(s){return t-s.t0<0.36});
    /* 전기력 화살표 */
    if(info){
      var E2=info.P,L=Math.max(42,Math.min(158,info.F/230*124));
      var x1=E2[0]+info.fx*26,y1=E2[1]+info.fy*26,x2=E2[0]+info.fx*(26+L),y2=E2[1]+info.fy*(26+L);
      arrow(c,x1,y1,x2,y2,'#FFD60A',9);
      tag(c,info.attract?'인력':'척력',(x1+x2)/2+info.fx*44,(y1+y2)/2+info.fy*44,'#FFD60A',25);
      tag(c,info.attract?'다른 전기 → 끌어당김':'같은 전기 → 밀어냄',CX,CY+232,info.attract?'#FFD60A':'#64D2FF',24);
    }
    /* 대전 게이지 */
    function meter(x,title,v,col){
      rr(c,x,14,196,46,14,'rgba(255,255,255,.06)');
      label(c,title,x+12,33,col,16,'left');
      label(c,Math.round(v*100)+'%',x+184,33,col,16,'right');
      rr(c,x+12,39,172,7,3.5,'rgba(255,255,255,.12)');
      if(v>0)rr(c,x+12,39,Math.max(3,172*v),7,3.5,col);
    }
    meter(16,'털가죽 (+)',furChg,'#FF8A65');
    meter(226,'빨간 빨대 (−)',redChg,'#64D2FF');
    meter(436,'파란 빨대 (−)',blueChg,'#64D2FF');
  }
  function loop(ts){
    if(!run)return;
    var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;t+=dt;
    /* 끌어서 문지르기 */
    if(fur.drag){
      var mv=Math.hypot(fur.x-lastFur.x,fur.y-lastFur.y);
      if(mv>0.6){
        if(redDist(fur.x,fur.y)<TH/2+44&&redChg<1){
          redChg=Math.min(1,redChg+mv*0.0019);
          furChg=Math.max(furChg,redChg);
          sparks.push({x:fur.x+8,y:fur.y-6,t0:t});
        }else if(blueDist(fur.x,fur.y)<76&&blueChg<1){
          blueChg=Math.min(1,blueChg+mv*0.0019);
          furChg=Math.max(furChg,blueChg);
          sparks.push({x:fur.x+8,y:fur.y-6,t0:t});
        }
      }
    }
    lastFur.x=fur.x;lastFur.y=fur.y;
    info=physics(dt);
    /* 안내 문구 */
    if(redChg<0.04)say('빨간 빨대를 털가죽으로 여러 번 문질러요. 털가죽을 끌어서 빨대 위를 왔다 갔다 해 보세요.');
    else if(fur.drag&&redChg<1&&redDist(fur.x,fur.y)<TH/2+44)say('문지르는 중… 문지를수록 전자가 털가죽에서 빨대로 옮겨 가요. (빨간 빨대 '+Math.round(redChg*100)+'%)');
    else if(info)say(info.name+' → 빨대가 '+(info.attract?'끌려와요':'밀려나요')+'. 가까이 댈수록 전기력이 세져요.');
    else if(redChg>0.04&&blueChg<0.04)say('빨대가 (−)전기로 대전됐어요. 털가죽을 빨대의 양쪽 끝에 가까이 대 보세요. 파란 빨대도 털가죽으로 문질러 대전시켜 봐요.');
    else if(blueChg>0.04)say('문지른 파란 빨대(같은 전기)를 빨간 빨대 끝에 가까이 대면 밀려나요 = 척력.');
    draw();rf=requestAnimationFrame(loop);
  }
  function go(){if(!run){run=true;lt=0;rf=requestAnimationFrame(loop)}}
  cv.addEventListener('pointerdown',function(e){
    var p=toCv(e);
    if(hitFur(p.x,p.y)){fur.drag=true;cv.setPointerCapture(e.pointerId);e.preventDefault()}
    else if(hitBlue(p.x,p.y)){blue.drag=true;cv.setPointerCapture(e.pointerId);e.preventDefault()}
    else return;
    go();
  });
  cv.addEventListener('pointermove',function(e){
    var p=toCv(e);
    if(fur.drag){fur.x=Math.max(96,Math.min(W-96,p.x));fur.y=Math.max(120,Math.min(H-70,p.y))}
    if(blue.drag){blue.x=Math.max(90,Math.min(W-60,p.x));blue.y=Math.max(120,Math.min(H-96,p.y))}
  });
  function up(){fur.drag=false;blue.drag=false}
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  $('#strawRe').addEventListener('click',function(){
    redChg=furChg=blueChg=0;theta=0;om=0;info=null;sparks=[];fur.drag=blue.drag=false;
    fur.x=lastFur.x=920;fur.y=lastFur.y=606;blue.x=lastBlue.x=1024;blue.y=lastBlue.y=236;
    say('빨대를 먼저 털가죽으로 여러 번 문질러요.');go();
  });
  reg('sc-sim',{enter:function(){go()},leave:function(){run=false;cancelAnimationFrame(rf)}});
  go();
})();
}catch(e){console.warn(e)}

try{
/* 1. 원자 모형 · 손으로 끌어서 마찰하기 (원자핵 고정, 전자만 이동) */
(function(){
  var cv=$('#atomCv');if(!cv)return;
  var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,run=false,t=0,lt=0;
  var AYS=[222,372,522],LX0=280,RX0=840,HALF=165,BTOP=96,BBOT=620,ORB=62;
  var BASE=[-1.15,0.62,2.42];
  var MINSEP=260,NEAR=362,NEED=180;
  var fur={x:LX0,drag:false},straw={x:RX0,drag:false};
  var rub=0,gone=[null,null,null],fly=[],sparks=[],auto=null,msg=$('#atomMsg');
  function say(s){if(msg&&msg.textContent!==s)msg.textContent=s}
  function ease(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u)}
  cv.style.touchAction='none';
  function orbit(x,y,ang){return [x+Math.cos(ang)*ORB,y+Math.sin(ang)*ORB]}
  function ePos(x,y,k,tt){return orbit(x,y,BASE[k]+tt*0.42)}
  function goneN(){var n=0;for(var i=0;i<3;i++)if(gone[i])n++;return n}
  function flyOf(i){for(var j=0;j<fly.length;j++)if(fly[j].i===i)return fly[j];return null}
  function nucleus(x,y){
    c.strokeStyle='rgba(255,106,61,.85)';c.lineWidth=2.4;c.setLineDash([5,5]);
    c.beginPath();c.arc(x,y,28,0,6.2832);c.stroke();c.setLineDash([]);
    c.fillStyle='rgba(255,106,61,.10)';c.beginPath();c.arc(x,y,28,0,6.2832);c.fill();
    chg(c,x,y-13,7,1,'#FF6A3D');chg(c,x-12,y+8,7,1,'#FF6A3D');chg(c,x+12,y+8,7,1,'#FF6A3D');
  }
  function boxShape(x,label2,col,fill,active){
    rr(c,x-HALF,BTOP,HALF*2,BBOT-BTOP,26,fill);
    c.strokeStyle=col;c.lineWidth=active?4:3;
    if(active)c.setLineDash([10,8]);
    c.beginPath();c.roundRect(x-HALF,BTOP,HALF*2,BBOT-BTOP,26);c.stroke();c.setLineDash([]);
    label(c,label2,x,64,'#DCE6F2',30);
  }
  function counter(x,plus,minus,total){
    var tt=total===0?'0':(total>0?'+':'−')+Math.abs(total);
    rr(c,x-130,636,260,50,24,'rgba(255,255,255,.06)');
    label(c,'(+) '+plus+' · (−) '+minus,x-56,668,'#E9F1FA',21);
    label(c,'= '+tt,x+88,668,total>0?'#FF8A65':total<0?'#64D2FF':'#a1a1a6',23);
  }
  function spark(x,y,n){
    for(var i=0;i<n;i++)sparks.push({x:x+(Math.random()-.5)*36,y:y+(Math.random()-.5)*120,
      vx:(Math.random()-.5)*120,vy:(Math.random()-.5)*120,t0:t});
  }
  function bolt(x,y,h){
    var a=0.3+0.4*Math.abs(Math.sin(t*12+y*0.01));
    c.save();
    c.globalAlpha=a*0.16;c.fillStyle='#FFD60A';
    c.beginPath();c.ellipse(x,y,22,h*0.52,0,0,6.2832);c.fill();
    c.globalAlpha=1;
    c.strokeStyle='rgba(255,214,10,'+a+')';c.lineWidth=3.4;c.lineCap='round';c.lineJoin='round';
    c.beginPath();c.moveTo(x,y-h/2);c.lineTo(x+8,y-h*0.18);c.lineTo(x-7,y+h*0.06);c.lineTo(x+6,y+h/2);c.stroke();
    c.restore();
  }
  function draw(){
    c.clearRect(0,0,W,H);
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1520');g.addColorStop(1,'#09101a');
    c.fillStyle=g;c.fillRect(0,0,W,H);
    var sep=straw.x-fur.x,near=sep<=NEAR;
    boxShape(fur.x,'털가죽','rgba(196,150,104,.55)','rgba(139,98,57,.14)',fur.drag);
    boxShape(straw.x,'플라스틱 빨대','rgba(255,120,110,.5)','rgba(229,72,60,.10)',straw.drag);
    var n=goneN();
    /* 왼쪽 원자 */
    AYS.forEach(function(y,i){
      c.strokeStyle='rgba(140,190,240,.14)';c.lineWidth=2;c.setLineDash([5,8]);
      c.beginPath();c.arc(fur.x,y,ORB,0,6.2832);c.stroke();c.setLineDash([]);
      nucleus(fur.x,y);
      for(var k=0;k<3;k++){
        if(k===1&&gone[i])continue;
        var p=ePos(fur.x,y,k,t);chg(c,p[0],p[1],9,-1,'#3FA9FF');
      }
      if(gone[i]){
        c.strokeStyle='rgba(63,169,255,.55)';c.lineWidth=2;c.setLineDash([4,4]);
        c.beginPath();c.arc(gone[i][0],gone[i][1],11,0,6.2832);c.stroke();c.setLineDash([]);
        c.fillStyle='rgba(63,169,255,.06)';c.beginPath();c.arc(gone[i][0],gone[i][1],11,0,6.2832);c.fill();
      }
    });
    /* 오른쪽 원자 */
    AYS.forEach(function(y,i){
      c.strokeStyle='rgba(140,190,240,.14)';c.lineWidth=2;c.setLineDash([5,8]);
      c.beginPath();c.arc(straw.x,y,ORB,0,6.2832);c.stroke();c.setLineDash([]);
      nucleus(straw.x,y);
      for(var k=0;k<3;k++){var p=ePos(straw.x,y,k,t);chg(c,p[0],p[1],9,-1,'#3FA9FF')}
      var f=flyOf(i);
      if(f&&f.p>=1){
        var q=orbit(straw.x,y,-2.2+(t-f.tArr)*0.42);
        chg(c,q[0],q[1],9,-1,'#3FA9FF');
        c.strokeStyle='rgba(63,169,255,.3)';c.lineWidth=2;
        c.beginPath();c.arc(q[0],q[1],15,0,6.2832);c.stroke();
      }
    });
    /* 이동 중인 전자 */
    fly.forEach(function(f){
      if(f.p<=0||f.p>=1)return;
      var p=f.p,x=f.x0+(f.x1-f.x0)*p,y=f.y0+(f.y1-f.y0)*p-96*Math.sin(Math.PI*p);
      c.strokeStyle='rgba(63,169,255,.3)';c.lineWidth=3;c.setLineDash([3,7]);
      c.beginPath();c.moveTo(f.x0,f.y0);
      c.quadraticCurveTo((f.x0+f.x1)/2,(f.y0+f.y1)/2-96,f.x1,f.y1);c.stroke();c.setLineDash([]);
      dot(c,x,y,20,'rgba(63,169,255,.16)');chg(c,x,y,10,-1,'#3FA9FF');
    });
    /* 문지른 자리 불꽃 */
    sparks.forEach(function(s){
      var a=Math.max(0,1-(t-s.t0)/0.55);if(a<=0)return;
      var x=s.x+s.vx*(t-s.t0),y=s.y+s.vy*(t-s.t0);
      c.strokeStyle='rgba(255,214,10,'+a+')';c.lineWidth=3;c.lineCap='round';
      c.beginPath();c.moveTo(x-5,y-7);c.lineTo(x+3,y+5);c.stroke();
    });
    if(near){
      var mx=(fur.x+HALF+straw.x-HALF)/2;
      bolt(mx,300,96);bolt(mx,500,96);
    }
    /* 개수 · 합계 */
    counter(fur.x,9,9-n,n);
    counter(straw.x,9,9+n,-n);
    rr(c,388,700,344,46,23,'rgba(255,214,10,.10)');
    c.strokeStyle='rgba(255,214,10,.45)';c.lineWidth=2;c.beginPath();c.roundRect(388,700,344,46,23);c.stroke();
    label(c,'전체 전하량 합계 = 0',560,730,'#FFD60A',24);
    if(n>0){
      tag(c,'(+)전기',fur.x,126,'#FF8A65',23);
      tag(c,'(−)전기',straw.x,126,'#64D2FF',23);
    }
    /* 끌어서 문지르라는 안내 */
    if(n===0&&!fur.drag&&!straw.drag){
      var pu=0.5+0.5*Math.sin(t*2.2);
      c.strokeStyle='rgba(255,214,10,'+(0.10+0.18*pu)+')';c.lineWidth=2.5;c.setLineDash([8,10]);
      c.beginPath();c.roundRect(fur.x-HALF-10,BTOP-10,HALF*2+20,BBOT-BTOP+20,34);c.stroke();
      c.beginPath();c.roundRect(straw.x-HALF-10,BTOP-10,HALF*2+20,BBOT-BTOP+20,34);c.stroke();c.setLineDash([]);
      var gx0=fur.x+HALF+14,gx1=straw.x-HALF-14,mg=(gx0+gx1)/2;
      if(gx1-gx0>140){
        arrow(c,mg-12,360,gx0+4,360,'#FFD60A',6);
        arrow(c,mg+12,360,gx1-4,360,'#FFD60A',6);
        label(c,'끌어서 서로 비벼요',mg,330,'#FFD60A',22);
      }
    }
  }
  function rubMove(dx){
    var sep=straw.x-fur.x;
    if(sep>NEAR||gone[2])return;
    if(dx<=0.6)return;
    rub+=Math.min(70,dx);
    var n=goneN();
    if(rub>=NEED*(n+1))transfer();
    else if(Math.random()<0.28)spark((fur.x+straw.x)/2,240+Math.random()*300,1);
  }
  function transfer(){
    var i=-1;
    for(var j=0;j<3;j++)if(!gone[j]){i=j;break}
    if(i<0)return;
    var y=AYS[i],p=ePos(fur.x,y,1,t),tg=orbit(straw.x,y,-2.2);
    gone[i]=[p[0],p[1]];
    fly.push({i:i,p:0,x0:p[0],y0:p[1],x1:tg[0],y1:tg[1],tArr:0});
    spark((fur.x+straw.x)/2,y,5);
    say('문지르는 중… 전자가 털가죽에서 빨대로 1개 옮겨 갔어요. ('+goneN()+'/3)');
  }
  function guide(){
    var sep=straw.x-fur.x,n=goneN();
    if(sep>NEAR){
      if(n>0)say('털가죽 (+)9 · (−)'+(9-n)+' = +'+n+', 빨대 (+)9 · (−)'+(9+n)+' = −'+n+' — 떼어 놓아도 대전된 상태가 그대로 유지돼요.');
      else say('털가죽이나 빨대를 손으로 끌어 서로 비벼 보세요. 마찰 전에는 (+)전하 9개, (−)전하 9개로 중성이에요.');
      return;
    }
    if(n>=3)say('전자 3개가 모두 빨대로 옮겨 갔어요. 이제 두 물체를 떼어 놓아 보세요.');
    else say('문지르는 중… 문지를수록 전자가 털가죽에서 빨대로 하나씩 옮겨 가요. ('+n+'/3)');
  }
  function loop(ts){
    if(!run)return;
    var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;t+=dt;
    if(auto){
      var at=t-auto.t0,sxp;
      if(at<0.5)sxp=auto.sx0+(auto.target-auto.sx0)*ease(at/0.5);
      else if(at<2.7)sxp=auto.target+Math.sin((at-0.5)/2.2*Math.PI*6)*56;
      else if(at<3.3)sxp=auto.target+(auto.sx0-auto.target)*ease((at-2.7)/0.6);
      else{sxp=auto.sx0;auto=null}
      var dx=Math.abs(sxp-straw.x);
      straw.x=Math.max(fur.x+MINSEP,Math.min(W-168,sxp));
      if(at<2.9)rubMove(dx);
    }
    fly.forEach(function(f){if(f.p<1){f.p=Math.min(1,f.p+dt/0.75);if(f.p>=1)f.tArr=t}});
    sparks=sparks.filter(function(s){return t-s.t0<0.56});
    guide();
    draw();rf=requestAnimationFrame(loop);
  }
  function go(){if(!run){run=true;lt=0;rf=requestAnimationFrame(loop)}}
  function toCv(e){var r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
  cv.addEventListener('pointerdown',function(e){
    var p=toCv(e);if(p.y<BTOP-16||p.y>BBOT+16)return;
    var dL=Math.abs(p.x-fur.x),dR=Math.abs(p.x-straw.x),w=null;
    if(dL<=HALF&&dR<=HALF)w=dL<dR?'fur':'straw';
    else if(dL<=HALF)w='fur';
    else if(dR<=HALF)w='straw';
    if(!w)return;
    auto=null;
    if(w==='fur')fur.drag=true;else straw.drag=true;
    try{cv.setPointerCapture(e.pointerId)}catch(err){}
    e.preventDefault();go();
  });
  cv.addEventListener('pointermove',function(e){
    var p=toCv(e);
    if(fur.drag){
      var nx=Math.max(168,Math.min(straw.x-MINSEP,p.x));
      rubMove(Math.abs(nx-fur.x));fur.x=nx;
    }else if(straw.drag){
      var nx2=Math.min(W-168,Math.max(fur.x+MINSEP,p.x));
      rubMove(Math.abs(nx2-straw.x));straw.x=nx2;
    }
  });
  function up(){fur.drag=false;straw.drag=false}
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  $('#atomRub').addEventListener('click',function(){
    if(auto)return;
    if(gone[2]){say('전자 3개가 모두 빨대로 옮겨 갔어요. 「처음으로」를 누르면 중성 상태로 돌아가요.');return}
    auto={t0:t,sx0:straw.x,fx0:fur.x,target:fur.x+284};
    go();
  });
  $('#atomRe').addEventListener('click',function(){
    fur.x=LX0;straw.x=RX0;fur.drag=straw.drag=false;
    rub=0;gone=[null,null,null];fly=[];sparks=[];auto=null;
    say('마찰 전에는 (+)전하와 (−)전하의 수가 같아 전기적으로 중성이에요. 털가죽이나 빨대를 손으로 끌어 비벼 보세요.');
    go();
  });
  reg('sc-atom',{enter:function(){go()},leave:function(){run=false;cancelAnimationFrame(rf)}});
  go();
})();



}catch(e){console.warn(e)}

try{
/* 9. 낱말 정리 · 인력 / 척력이 살아 움직이는 모션 (canvas) */
(function(){
  var cv=$('#defCv');if(!cv)return;
  var W=1060,H=360,c=hiDPI(cv,W,H),rf=0,run=false,t=0,lt=0;
  var R=46,CY=162;
  function panel(x,title){
    rr(c,x+2,2,516,H-8,22,'rgba(0,0,0,.035)');
    c.strokeStyle='rgba(0,0,0,.13)';c.lineWidth=2;c.beginPath();c.roundRect(x+2,2,516,H-8,22);c.stroke();
    label(c,title,x+260,52,'#3a3a3c',29);
  }
  function ball(x,y,s){
    var pos=s>0,col=pos?'#FF6A3D':'#2E6BE6';
    c.shadowColor=pos?'rgba(255,106,61,.26)':'rgba(46,107,230,.26)';c.shadowBlur=20;
    c.beginPath();c.arc(x,y,R,0,6.2832);c.fillStyle=pos?'#FFE3D9':'#DAE7FF';c.fill();c.shadowBlur=0;
    c.strokeStyle=col;c.lineWidth=5;c.stroke();
    c.strokeStyle=col;c.lineWidth=9;c.lineCap='round';
    c.beginPath();c.moveTo(x-26,y);c.lineTo(x+26,y);c.stroke();
    if(pos){c.beginPath();c.moveTo(x,y-26);c.lineTo(x,y+26);c.stroke()}
  }
  function opened(n){var b=$$('#sc-def .blank')[n-1];return !!(b&&b.classList.contains('on'))}
  function draw(){
    c.clearRect(0,0,W,H);
    var u=0.5-0.5*Math.cos(t*Math.PI*2/3.6),v=0.5-0.5*Math.cos(t*Math.PI*2/3.6+Math.PI);
    /* 왼쪽 · 인력 */
    panel(0,'다른 종류의 전기');
    var cx1=260,dA=266-70*u,ax=cx1-dA/2,bx=cx1+dA/2;
    ball(ax,CY,-1);ball(bx,CY,1);
    var gapA=dA-2*R,lenA=Math.max(24,gapA/2-16);
    arrow(c,ax+R+8,CY,ax+R+8+lenA,CY,'#C4391B',8);
    arrow(c,bx-R-8,CY,bx-R-8-lenA,CY,'#C4391B',8);
    label(c,(opened(5)?'인력 · ':'')+'서로 끌어당김',cx1,322,'#C4391B',29);
    /* 오른쪽 · 척력 */
    panel(540,'같은 종류의 전기');
    var cx2=800,dB=200+66*v,lx=cx2-dB/2,rx=cx2+dB/2;
    ball(lx,CY,-1);ball(rx,CY,-1);
    var gapB=dB-2*R,lenB=Math.max(24,gapB/2-16);
    arrow(c,cx2-13,CY,cx2-13-lenB,CY,'#1A66D9',8);
    arrow(c,cx2+13,CY,cx2+13+lenB,CY,'#1A66D9',8);
    label(c,(opened(6)?'척력 · ':'')+'서로 밀어냄',cx2,322,'#1A66D9',29);
  }
  function loop(ts){
    if(!run)return;
    var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;t+=dt;
    draw();rf=requestAnimationFrame(loop);
  }
  function go(){if(!run){run=true;lt=0;rf=requestAnimationFrame(loop)}}
  reg('sc-def',{enter:function(){go()},leave:function(){run=false;cancelAnimationFrame(rf)}});
  draw();go();
})();

}catch(e){console.warn(e)}

try{
/* 확인 문제 그림 · 전자 이동 / 빗자루와 먼지 (SVG) */
(function(){
  var a=$('#qchSvg');
  if(a){
    var s='';
    s+='<rect x="40" y="26" width="380" height="200" rx="18" fill="rgba(139,98,57,.18)" stroke="rgba(196,150,104,.6)" stroke-width="3"/>';
    s+=TX(230,66,'털가죽','#EDD3B4',26);
    for(var i=0;i<3;i++){
      var cx=120+i*80;
      s+='<circle cx="'+cx+'" cy="150" r="26" fill="rgba(255,106,61,.18)" stroke="#FF6A3D" stroke-width="4"/>'+
        '<line x1="'+(cx-13)+'" y1="150" x2="'+(cx+13)+'" y2="150" stroke="#FF6A3D" stroke-width="6" stroke-linecap="round"/>'+
        '<line x1="'+cx+'" y1="137" x2="'+cx+'" y2="163" stroke="#FF6A3D" stroke-width="6" stroke-linecap="round"/>';
    }
    s+='<rect x="700" y="26" width="380" height="200" rx="18" fill="rgba(229,72,60,.12)" stroke="rgba(255,120,110,.6)" stroke-width="3"/>';
    s+=TX(890,66,'플라스틱 빨대','#FFB0A6',26);
    for(var j=0;j<3;j++){
      var dx=790+j*80;
      s+='<circle cx="'+dx+'" cy="150" r="26" fill="rgba(63,169,255,.18)" stroke="#3FA9FF" stroke-width="4"/>'+
        '<line x1="'+(dx-13)+'" y1="150" x2="'+(dx+13)+'" y2="150" stroke="#3FA9FF" stroke-width="6" stroke-linecap="round"/>';
    }
    s+='<g class="qq">'+TX(560,148,'?','#8EA3B8',72)+'</g><g class="qa2">';
    for(var k=0;k<3;k++)s+=AR(430,116+k*26,690,116+k*26,'#3FA9FF',6);
    s+=TX(560,60,'전자(−)가 이동','#3FA9FF',28)+'</g>';
    a.innerHTML=s;
    var qst=document.createElement('style');qst.textContent='#sc-q-charge .qa2{opacity:0;transition:opacity .55s ease}#sc-q-charge.show-ans .qa2{opacity:1}#sc-q-charge.show-ans .qq{opacity:0}';document.head.appendChild(qst);
  }
  var b=$('#qdustSvg');
  if(b){
    var st=document.getElementById('dustHintStyle');
    if(!st){
      st=document.createElement('style');st.id='dustHintStyle';
      st.textContent='#sc-q-dust .dh{opacity:0;transition:opacity .55s ease,transform .55s cubic-bezier(.2,.8,.2,1)}'+
        '#sc-q-dust.show-ans .dh{opacity:1;transform:none}';
      document.head.appendChild(st);
    }
    function mark(x,y,sign){
      var col=sign>0?'#C4391B':'#1A73E8';
      var o='<circle cx="'+x+'" cy="'+y+'" r="19" fill="rgba(255,255,255,.82)" stroke="'+col+'" stroke-width="3.5"/>'+
        '<line x1="'+(x-9)+'" y1="'+y+'" x2="'+(x+9)+'" y2="'+y+'" stroke="'+col+'" stroke-width="4.5" stroke-linecap="round"/>';
      if(sign>0)o+='<line x1="'+x+'" y1="'+(y-9)+'" x2="'+x+'" y2="'+(y+9)+'" stroke="'+col+'" stroke-width="4.5" stroke-linecap="round"/>';
      return o;
    }
    var s2='';
    /* 빗자루 — 문제를 풀 때는 아무 표시 없는 깨끗한 그림 */
    s2+='<defs><clipPath id="dustBrushClip"><path d="M120 118 L280 118 L300 210 L100 210 Z"/></clipPath></defs>';
    s2+='<rect x="188" y="26" width="22" height="96" rx="10" fill="#A9784B"/>';
    s2+='<path d="M120 118 L280 118 L300 210 L100 210 Z" fill="#C9A227" stroke="#8a6a12" stroke-width="3"/>';
    s2+='<g clip-path="url(#dustBrushClip)">';
    for(var d=0;d<14;d++)s2+='<line x1="'+(112+d*15)+'" y1="118" x2="'+(100+d*16)+'" y2="212" stroke="#8a6a12" stroke-width="2.5"/>';
    s2+='</g>';
    s2+=TX(200,246,'빗자루','#EDD3B4',26);
    /* 먼지 입자 */
    for(var m=0;m<14;m++){var ang=m*0.9,r=90+(m%3)*34;
      s2+='<circle cx="'+(800+Math.cos(ang)*r)+'" cy="'+(140+Math.sin(ang)*r*0.8)+'" r="'+(7+m%3*3)+'" fill="#B9A38B"/>'}
    s2+=TX(800,246,'먼지','#C9B8A6',26);
    /* ↓ 정답 보기를 눌렀을 때만 나타나는 힌트 */
    s2+='<g class="dh" opacity="0" style="transition-delay:.02s">';
    s2+=mark(150,180,1)+mark(200,180,1)+mark(250,180,1);
    s2+='</g>';
    s2+='<g class="dh" opacity="0" style="transition-delay:.14s">';
    s2+=mark(752,150,-1)+mark(806,120,-1)+mark(856,156,-1);
    s2+='</g>';
    s2+='<g class="dh" opacity="0" style="transition-delay:.26s">'+AR(660,176,368,176,'#C4391B',8)+TX(514,150,'전기력(인력)','#C4391B',26)+'</g>';
    b.innerHTML=s2;
  }


})();
}catch(e){console.warn(e)}

/* ---------- 표지 모션: 정전기로 빗 쪽에 끌려 올라가는 머리카락 ---------- */
(function(){
  var CX=1436,CY=905,TIPN=8+HZ.CT,SC=1.75;
  var R=HZ.rnd(1229),LK=[],bits=[];
  /* 뒤에서 본 머리: 정수리에서 양옆으로 흘러내리는 결 */
  for(var i=0;i<64;i++){
    var u=(i+R()*.8)/64,s=u*2-1,a=Math.abs(s);
    var rx=CX+s*205+(R()-.5)*34,ry=612+a*a*150+R()*26;
    var rest=[rx,ry,rx+s*95+(R()-.5)*30,ry-44+a*30,CX+s*360+(R()-.5)*40,ry+120+80*a,CX+s*352+(R()-.5)*60,1085+R()*40];
    var lift=null;
    if(R()<.86-.55*a){
      var tx=CX+s*255+(R()-.5)*60;                       /* 빗살 끝 */
      lift=[rx,ry,rx+s*30+(R()-.5)*90,ry-128-30*R(),tx-s*10+(R()-.5)*90,0,tx,0];
    }
    var cl=HZ.clump(R,rest.slice(),lift?16:17,lift?11:26);
    cl.rest=rest;cl.lift=lift;cl.ph=R()*6.28;cl.f=.6+R()*.4;cl.reach=R()<.7?1.05:.6+R()*.3;
    LK.push(cl);
  }
  /* 가운데를 덮는 머리 */
  var cap=[];
  for(var k=0;k<34;k++){var s2=(k/33)*2-1,x=CX+s2*40+(R()-.5)*30;
    var cl2=HZ.clump(R,[x,600+R()*30,CX+s2*200,640+R()*30,CX+s2*290,790,CX+s2*270+(R()-.5)*60,1100],13,24);cap.push(cl2)}
  function comby(t){return 272+20*Math.sin(t*.85)}
  function ang(t){return -.13+.035*Math.sin(t*.55)}
  var back=null;
  function backLayer(){
    var cv=document.createElement('canvas');cv.width=1920*1.25;cv.height=1080*1.25;var c=cv.getContext('2d');c.scale(1.25,1.25);
    var sg=c.createLinearGradient(0,880,0,1080);sg.addColorStop(0,'#1d3f4d');sg.addColorStop(1,'#10242e');
    c.fillStyle=sg;c.fill(new Path2D('M1010 1080 C1040 960 1170 896 1300 884 L1580 884 C1710 896 1830 960 1862 1080 Z'));
    var hg=c.createRadialGradient(CX-70,690,30,CX,820,330);hg.addColorStop(0,'#5a3118');hg.addColorStop(1,'#1d0f07');
    c.fillStyle=hg;c.fill(new Path2D('M1150 1080 C1140 760 1240 590 1436 586 C1632 590 1732 760 1722 1080 Z'));
    HZ.draw(c,cap,0,{lw:2.3,bw:26});
    HZ.draw(c,LK.filter(function(l){return !l.lift}),0,{lw:2.3,bw:14});
    return cv;
  }
  var up=LK.filter(function(l){return l.lift});
  COVER=function(c,W,H,t){
    if(c.canvas.width>W*1.3&&!c.__cap){c.__cap=1;c.canvas.width=Math.round(W*1.25);c.canvas.height=Math.round(H*1.25);c.setTransform(1.25,0,0,1.25,0,0)}
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#03070d');g.addColorStop(1,'#0b1828');c.fillStyle=g;c.fillRect(0,0,W,H);
    HZ.glow(c,1440,500,720,'40,130,210',.24);
    sparkles(c,W,H,t,44,'#8fd0ff',3);
    var y=comby(t),an=ang(t),cx=CX+18*Math.sin(t*.4),rise=Math.min(1,.25+t/2.2);
    rise=rise*rise*(3-2*rise);
    if(!back)back=backLayer();
    c.drawImage(back,0,0,1920,1080);
    up.forEach(function(l){
      var w=rise*l.reach*(.95+.05*Math.sin(t*1.7*l.f+l.ph));
      var tip=HZ.w(cx,y,an,(l.lift[6]-CX)/1,TIPN*SC-6);
      var L=[l.lift[0],l.lift[1],l.lift[2]+9*Math.sin(t*1.5+l.ph),l.lift[3],l.lift[4]+16*Math.sin(t*2.1*l.f+l.ph*2),tip[1]+120+40*l.f,tip[0],tip[1]+(l.reach<1?30:0)];
      for(var m=0;m<8;m++)l.g[m]=l.rest[m]+(L[m]-l.rest[m])*w;
    });
    HZ.draw(c,up,0,{lw:2.3,base:false});
    /* 정전기 빛 */
    var pu=.8+.2*Math.sin(t*3.1);
    HZ.glow(c,cx,y+215,300,'50,185,255',.30*rise*pu);
    HZ.glow(c,cx-150,y+190,150,'255,236,150',.22*rise*(.75+.25*Math.sin(t*4.4)));
    HZ.glow(c,cx+170,y+170,160,'255,236,150',.20*rise*(.75+.25*Math.sin(t*3.7+2)));
    var tips=[];
    LK.forEach(function(l,i){if(!l.lift)return;var p=HZ.pt(l.g,.985);tips.push(p);
      if(i%3===0)HZ.glow(c,p[0],p[1],34,i%2?'255,236,150':'100,215,255',(.34+.3*Math.sin(t*5+l.ph))*rise)});
    HZ.comb(c,cx,y,an,SC);
    /* 찌릿 방전 (잔잔하게) */
    if(bits.length<3&&Math.random()<.07&&rise>.8){
      var p=tips[Math.floor(Math.random()*tips.length)];
      var dx=(p[0]-cx)*Math.cos(an)+(p[1]-y)*Math.sin(an);
      var end=HZ.w(cx,y,an,dx+(Math.random()-.5)*50,TIPN*SC-4);
      var from=[p[0]+(Math.random()-.5)*44,p[1]+18+Math.random()*30];
      bits.push({a:from,b:end,t0:t,col:Math.random()<.6?'#6fe0ff':'#ffe879'});
    }
    bits=bits.filter(function(z){return t-z.t0<.2&&t>=z.t0});
    bits.forEach(function(z){HZ.zap(c,z.a,z.b,z.col,1-(t-z.t0)/.2,4.2)});
    var fg=c.createLinearGradient(0,930,0,1040);fg.addColorStop(0,'rgba(5,11,19,0)');fg.addColorStop(1,'rgba(5,11,19,.93)');c.fillStyle=fg;c.fillRect(0,930,W,H-930);
    c.fillStyle='#8e9bb0';c.font='600 24px Pretendard Variable, system-ui';c.textAlign='right';c.fillText('빛과 불꽃은 보기 쉽게 과장했어요',1860,108);
  };
})();

/* ---------- 정리: 카드마다 도는 모션그래픽 (496×300) ---------- */
(function(){
  function bge(c,W,H){
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c141d');g.addColorStop(1,'#0a1018');
    c.fillStyle=g;c.fillRect(0,0,W,H);
    c.strokeStyle='rgba(255,255,255,.04)';c.lineWidth=1;
    for(var x=0;x<W;x+=40){c.beginPath();c.moveTo(x,0);c.lineTo(x,H);c.stroke()}
    for(var y=0;y<H;y+=40){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
  }
  /* ① 마찰 — 문지르면 지직! 스파크 */
  var A=function(c,W,H,t){
    bge(c,W,H);
    var cy=150,rub=Math.sin(t*2.4)*26;
    var fx=140+rub;
    strawBar(c,312,cy,272,24,0,'#E5483C',0);
    furPatch(c,fx,cy,132,104,t);
    label(c,'털가죽',fx,238,'#EDD3B4',22);
    label(c,'빨대',312,238,'#FFB0A6',22);
    /* 지직! 번개 */
    var bx=fx+70,flick=0.55+0.45*Math.abs(Math.sin(t*11));
    c.save();
    c.globalAlpha=.13*flick;c.fillStyle='#FFD60A';
    c.beginPath();c.ellipse(bx,cy,32,56,0,0,6.2832);c.fill();
    c.globalAlpha=1;
    c.shadowColor='rgba(255,214,10,.85)';c.shadowBlur=16;
    c.strokeStyle='rgba(255,214,10,'+(0.55+0.45*flick)+')';c.lineWidth=5.5;c.lineJoin='round';c.lineCap='round';
    c.beginPath();c.moveTo(bx-6,cy-46);c.lineTo(bx+8,cy-22);c.lineTo(bx-8,cy-2);
    c.lineTo(bx+8,cy+20);c.lineTo(bx-5,cy+46);c.stroke();
    c.shadowBlur=0;c.strokeStyle='rgba(255,250,220,'+(0.5+0.5*flick)+')';c.lineWidth=2;
    c.beginPath();c.moveTo(bx-6,cy-46);c.lineTo(bx+8,cy-22);c.lineTo(bx-8,cy-2);
    c.lineTo(bx+8,cy+20);c.lineTo(bx-5,cy+46);c.stroke();
    /* 튀는 불똥 */
    for(var s=0;s<6;s++){
      var a=t*9+s*1.7,r2=32+34*Math.abs(Math.sin(t*3+s));
      c.globalAlpha=.35+.5*Math.abs(Math.sin(t*6+s));c.fillStyle='#FFE066';
      c.beginPath();c.arc(bx+Math.cos(a)*r2,cy+Math.sin(a)*r2,3.2,0,6.2832);c.fill();
    }
    c.globalAlpha=1;c.restore();
    /* 전하 */
    chg(c,fx-34,cy-18,10,1,'#FF6A3D');chg(c,fx+2,cy-18,10,1,'#FF6A3D');
    chg(c,272,cy,10,-1,'#3FA9FF');chg(c,312,cy,10,-1,'#3FA9FF');chg(c,352,cy,10,-1,'#3FA9FF');
  };
  /* ② 전자 이동 — 옮겨 간 만큼 개수가 실제로 바뀐다 */
  var Bf=function(c,W,H,t){
    bge(c,W,H);
    var fx=132,sx=364,ey=156;
    rr(c,fx-84,62,168,136,18,'rgba(139,98,57,.18)');
    c.strokeStyle='rgba(196,150,104,.65)';c.lineWidth=3;c.beginPath();c.roundRect(fx-84,62,168,136,18);c.stroke();
    rr(c,sx-84,62,168,136,18,'rgba(229,72,60,.12)');
    c.strokeStyle='rgba(255,120,110,.6)';c.lineWidth=3;c.beginPath();c.roundRect(sx-84,62,168,136,18);c.stroke();
    label(c,'털가죽',fx,232,'#EDD3B4',22);label(c,'빨대',sx,232,'#FFB0A6',22);
    /* (+)전하 3개씩 */
    [fx,sx].forEach(function(bx){for(var q=0;q<3;q++)chg(c,bx-34+q*34,88,9,1,'#FF6A3D')});
    var T=t%6.2,moved=0,flying=-1;
    if(T>=1.2&&T<1.8)flying=0;else if(T>=1.8)moved=1;
    if(T>=3.2&&T<3.8)flying=1;else if(T>=3.8)moved=2;
    var nF=3-moved-(flying>=0?1:0),nS=3+moved;
    for(var i=0;i<nF;i++)chg(c,fx+(i-(nF-1)/2)*30,ey,10,-1,'#3FA9FF');
    for(var j=0;j<nS;j++)chg(c,sx+(j-(nS-1)/2)*30,ey,10,-1,'#3FA9FF');
    label(c,'(−) '+nF+'개',fx,186,'#64D2FF',17);
    label(c,'(−) '+nS+'개',sx,186,'#64D2FF',17);
    /* 이동 중인 전자 */
    if(flying>=0){
      var u=(T-(flying===0?1.2:3.2))/0.6,
          x0=fx+30,y0=ey,x1=sx+60,y1=ey,
          x=x0+(x1-x0)*u,y=y0+(y1-y0)*u-26*Math.sin(Math.PI*u);
      dot(c,x,y,15,'rgba(63,169,255,.18)');chg(c,x,y,10,-1,'#3FA9FF');
    }
    label(c,'전체 전자 수는 그대로',248,272,'#8e8e93',18);
  };
  /* ③ 전기력 — 원과 글자가 겹치지 않게 */
  var ballC=function(c,x,y,r,sign,flash){
    var pos=sign>0,col=pos?'#FF8A65':'#64D2FF';
    c.beginPath();c.arc(x,y,r,0,6.2832);c.fillStyle=pos?'rgba(255,106,61,.14)':'rgba(63,169,255,.14)';c.fill();
    c.strokeStyle=col;c.lineWidth=4;c.stroke();
    c.strokeStyle=col;c.lineWidth=7;c.lineCap='round';
    c.beginPath();c.moveTo(x-r*.55,y);c.lineTo(x+r*.55,y);c.stroke();
    if(pos){c.beginPath();c.moveTo(x,y-r*.55);c.lineTo(x,y+r*.55);c.stroke()}
    if(flash>0){c.save();c.globalAlpha=flash*.9;c.strokeStyle='#FFE066';c.lineWidth=6;
      c.beginPath();c.arc(x,y,r+10+18*(1-flash),0,6.2832);c.stroke();c.restore()}
  };
  var Cf=function(c,W,H,t){
    bge(c,W,H);
    var cy=142,cx=248,r=40;
    var T=t%6.4,attract=T<3.2,p=(T%3.2)/3.2,osc=0.5-0.5*Math.cos(p*Math.PI*2);
    var flash=Math.max(0,1-(T%3.2)/0.3);
    var d=196+(attract?72:96)*osc,x1=cx-d/2,x2=cx+d/2;
    ballC(c,x1,cy,r,-1,0);
    ballC(c,x2,cy,r,attract?1:-1,flash);
    var gap=d-2*r,len=Math.max(20,gap/2-18);
    if(attract){
      arrow(c,x1+r+7,cy,x1+r+7+len,cy,'#FF8A65',7);
      arrow(c,x2-r-7,cy,x2-r-7-len,cy,'#FF8A65',7);
    }else{
      arrow(c,cx-12,cy,cx-12-len,cy,'#64D2FF',7);
      arrow(c,cx+12,cy,cx+12+len,cy,'#64D2FF',7);
    }
    label(c,attract?'인력':'척력',cx,72,attract?'#FF8A65':'#64D2FF',27);
    label(c,attract?'다른 전기 → 끌어당김':'같은 전기 → 밀어냄',cx,258,attract?'#FFD60A':'#64D2FF',24);
  };
  END=[A,Bf,Cf];


})();


runScenes();
