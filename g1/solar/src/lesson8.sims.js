/* ============================================================
   태양계 8차시 · 일식과 월식
   - 일식: 태양-달-지구, 삭. 겉보기 크기 달≈태양 → 본그림자 안: 개기, 반그림자 안: 부분
   - 월식: 태양-지구-달, 망. 달 거리에서 지구 본그림자 지름 ≈ 달 지름의 약 2.7배, 반그림자 ≈ 4.6배
   - 개기 월식의 붉은 달: 지구 대기에서 굴절된 붉은빛
   - 옆에서 본 그림은 크기·거리가 실제와 달라요
   ============================================================ */
function ovl(d,r1,r2){if(d>=r1+r2)return 0;if(d<=Math.abs(r1-r2))return Math.PI*Math.min(r1,r2)*Math.min(r1,r2);var a=r1*r1*Math.acos((d*d+r1*r1-r2*r2)/(2*d*r1))+r2*r2*Math.acos((d*d+r2*r2-r1*r1)/(2*d*r2))-.5*Math.sqrt((-d+r1+r2)*(d+r1-r2)*(d-r1+r2)*(d+r1+r2));return a}

try{(function(){coverAnim(function(c,t,u){var S=window.SA;S.stars(c,1920,1080,t,200,111,0);
  var cx=1250,cy=400,r=150,mx=cx+300-Math.min(1,t*.08)*300;var f=ovl(Math.abs(mx-cx),r,r*1.03)/(Math.PI*r*r);
  if(f>.98){var g=c.createRadialGradient(cx,cy,r,cx,cy,r*2.6);g.addColorStop(0,'rgba(235,240,255,.75)');g.addColorStop(1,'rgba(235,240,255,0)');c.fillStyle=g;c.beginPath();c.arc(cx,cy,r*2.6,0,6.2832);c.fill()}
  else S.sun(c,cx,cy,r,t,{noProm:1});c.fillStyle='#030305';c.beginPath();c.arc(mx,cy,r*1.03,0,6.2832);c.fill();
  S.moon(c,1720,170,85,Math.PI,{full:1});c.fillStyle='rgba(150,40,12,'+(.55+.2*Math.sin(t*.7))+')';c.beginPath();c.arc(1720,170,85,0,6.2832);c.fill()})})()}catch(e){console.warn(e)}

try{
/* 8. 일식 */
(function(){var cv=$('#soCv');if(!cv)return;var S=window.SA,W=1680,H=640,u=.5,play=false,where='u';
  var A=anim('sc-sol',cv,W,H,function(c,t,dt){if(play){u+=dt*.07;if(u>1){u=1;play=false;$('#soPlay').textContent='일식 보기'}}
    c.clearRect(0,0,W,H);c.fillStyle='#000';c.fillRect(0,0,W,H);S.stars(c,820,H,t,90,112,0);
    /* 옆에서 본 모습 */ var sy=300,my=sy+(u-.5)*260,mx=440,ex=700,er=70;S.sun(c,-40,sy,170,t,{noProm:1});
    var tip=ex-er+12;c.fillStyle='rgba(120,120,140,.22)';c.beginPath();c.moveTo(mx,my-22);c.lineTo(ex-er+5,my-110);c.lineTo(ex-er+5,my+110);c.lineTo(mx,my+22);c.fill();
    c.fillStyle='rgba(0,0,0,.85)';c.beginPath();c.moveTo(mx,my-20);c.lineTo(tip,my-4);c.lineTo(tip,my+4);c.lineTo(mx,my+20);c.fill();
    S.body(c,'ea',ex,sy,er,t,Math.PI);
    /* 지구 위 그림자 */ var dy=my-sy;if(Math.abs(dy)<er+60){c.save();c.beginPath();c.arc(ex,sy,er,0,6.2832);c.clip();c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(ex-er+20,my,30,60,0,0,6.2832);c.fill();c.fillStyle='rgba(0,0,0,.9)';c.beginPath();c.ellipse(ex-er+6,my,5,8,0,0,6.2832);c.fill();c.restore()}
    S.moon(c,mx,my,20,0);ctx_t(c,'달',mx,my-34,'#fff',20,'center',700);ctx_t(c,'지구',ex,sy+er+40,'#64D2FF',22,'center',700);ctx_t(c,'태양',70,sy+210,'#FFD60A',22,'center',700);
    ctx_t(c,'본그림자 (진한 그림자)',ex-er-40,sy-200,'#fff',20,'right',700);ctx_ar(c,ex-er-60,sy-190,ex-er,my-6,'rgba(255,255,255,.6)',2);ctx_t(c,'반그림자 (옅은 그림자)',ex-er-40,sy+215,'#a1a1a6',20,'right',700);ctx_t(c,'옆에서 본 모습 · 크기와 거리는 실제와 달라요',410,625,'#8e8e93',18,'center');
    /* 지구에서 본 하늘 */ var px=860,pw=820,cx=px+pw/2,cy=300,r=150,dx=-(u-.5)*820,oy=where==='u'?0:150,mr=where==='u'?r*1.04:r*1.04,d=Math.hypot(dx,oy),f=ovl(d,r,mr)/(Math.PI*r*r),tot=f>.995;
    var b=1-f*.97,g=c.createLinearGradient(0,20,0,620);g.addColorStop(0,'rgb('+Math.round(20+60*b)+','+Math.round(30+120*b)+','+Math.round(60+180*b)+')');g.addColorStop(1,'rgb('+Math.round(30+120*b)+','+Math.round(40+150*b)+','+Math.round(70+170*b)+')');
    c.save();c.beginPath();c.roundRect(px,20,pw,600,20);c.clip();c.fillStyle=g;c.fillRect(px,20,pw,600);if(f>.9){c.globalAlpha=(f-.9)*10;S.stars(c,pw,600,t,40,113,0);c.globalAlpha=1}
    if(tot){var cg=c.createRadialGradient(cx,cy,r,cx,cy,r*2.7);cg.addColorStop(0,'rgba(240,244,255,.85)');cg.addColorStop(1,'rgba(240,244,255,0)');c.fillStyle=cg;c.beginPath();c.arc(cx,cy,r*2.7,0,6.2832);c.fill()}
    else{S.glow(c,cx,cy,r*1.8,'rgba(255,240,200,'+(.5*b)+')');S.sun(c,cx,cy,r,t,{noProm:1,noCorona:1})}
    c.fillStyle='#08080c';c.beginPath();c.arc(cx+dx,cy+oy,mr,0,6.2832);c.fill();c.restore();
    ctx_t(c,'지구에서 본 하늘 ('+(where==='u'?'본그림자 안':'반그림자 안')+')',px+24,62,'#fff',24,'left',700);
    var lab=f<.01?'':tot?'개기 일식 · 코로나가 보여요':where==='u'?'부분적으로 가려짐':'부분 일식';ctx_t(c,lab,cx,590,tot?'#FFD60A':'#fff',30,'center',800);ctx_t(c,f>.01?'가려진 넓이 '+Math.round(f*100)+'%':'',px+pw-24,62,'#FFD60A',24,'right',700)});
  $('#soPlay').addEventListener('click',function(){if(play){play=false;this.textContent='일식 보기';return}if(u>=1)u=0;if(u>.45&&u<.55)u=0;play=true;this.textContent='멈추기'});
  $$('#soWhere .btn').forEach(function(b){b.addEventListener('click',function(){$$('#soWhere .btn').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');where=b.dataset.w;A.draw()})});
})();
}catch(e){console.warn(e)}

try{
/* 8. 월식 */
(function(){var cv=$('#luCv');if(!cv)return;var S=window.SA,W=1680,H=640,u=.5,play=false;
  var A=anim('sc-lun',cv,W,H,function(c,t,dt){if(play){u+=dt*.06;if(u>1){u=1;play=false;$('#luPlay').textContent='월식 보기'}$('#luU').value=u}
    c.clearRect(0,0,W,H);c.fillStyle='#000';c.fillRect(0,0,W,H);S.stars(c,820,H,t,90,114,0);
    /* 공통 상태: 지구 그림자 단면에서 달 중심의 위치(달 반지름 단위) · 오른쪽 그림과 왼쪽 그림이 같은 값을 씀 */
    var PX=-(u-.5)*16.4,PY=-.26,uK=2.7,pK=4.6;
    /* 옆에서 본 모습: 세로축 = 그림자 단면의 가로 방향(PX) */ var sy=300,ex=330,er=70,mx=700,ms=18,my=sy-PX*ms;S.sun(c,-60,sy,150,t,{noProm:1});
    var uW=uK*ms,pW=pK*ms,su=(er-uW)/(mx-ex),sp=(pW-er)/(mx-ex),X2=820;
    c.fillStyle='rgba(120,120,140,.2)';c.beginPath();c.moveTo(ex,sy-er);c.lineTo(X2,sy-er-sp*(X2-ex));c.lineTo(X2,sy+er+sp*(X2-ex));c.lineTo(ex,sy+er);c.fill();
    c.fillStyle='rgba(0,0,0,.9)';c.beginPath();c.moveTo(ex,sy-er);c.lineTo(X2,sy-er+su*(X2-ex));c.lineTo(X2,sy+er-su*(X2-ex));c.lineTo(ex,sy+er);c.fill();
    S.body(c,'ea',ex,sy,er,t,Math.PI);
    var mrS=70,uRS=mrS*uK,dS=Math.hypot(PX,PY)*mrS,fS=ovl(dS,mrS,uRS)/(Math.PI*mrS*mrS);
    S.moon(c,mx,my,ms,Math.PI,{full:1});c.save();c.beginPath();c.arc(mx,my,ms,0,6.2832);c.clip();c.fillStyle='rgba(0,0,0,.25)';c.fillRect(mx-ms,sy-pW,2*ms,2*pW);c.fillStyle=fS>.99?'rgba(150,40,12,.78)':'rgba(40,12,6,.9)';c.fillRect(mx-ms,sy-uW,2*ms,2*uW);c.restore();
    c.strokeStyle='rgba(255,255,255,.35)';c.setLineDash([4,5]);c.beginPath();c.moveTo(mx,40);c.lineTo(mx,560);c.stroke();c.setLineDash([]);
    ctx_t(c,'지구',ex,sy+er+40,'#64D2FF',22,'center',700);ctx_t(c,'달',mx+30,my+8,'#fff',20,'left',700);ctx_t(c,'태양',60,sy+200,'#FFD60A',22,'center',700);ctx_t(c,'본그림자',mx-120,sy+6,'#d1d1d6',18,'center',700);ctx_t(c,'반그림자',mx-120,sy-er-30,'#a1a1a6',18,'center',700);
    ctx_t(c,'달이 지나가는 길',mx,32,'#a1a1a6',18,'center',600);ctx_t(c,'옆에서 본 모습 · 크기와 거리는 실제와 달라요',410,625,'#8e8e93',18,'center');
    /* 지구에서 본 달 */ var px=860,pw=820,cx=px+pw/2,cy=310,mr=70,uR=mr*uK,pR=mr*pK,mxx=cx+PX*mr,myy=cy+PY*mr,dd=Math.hypot(mxx-cx,myy-cy),f=ovl(dd,mr,uR)/(Math.PI*mr*mr),fp=ovl(dd,mr,pR)/(Math.PI*mr*mr);
    c.save();c.beginPath();c.roundRect(px,20,pw,600,20);c.clip();c.fillStyle='#03050c';c.fillRect(px,20,pw,600);S.stars(c,pw,600,t,50,115,0);
    c.strokeStyle='rgba(255,255,255,.18)';c.setLineDash([6,8]);c.lineWidth=2;c.beginPath();c.arc(cx,cy,uR,0,6.2832);c.stroke();c.beginPath();c.arc(cx,cy,pR,0,6.2832);c.stroke();c.setLineDash([]);
    S.moon(c,mxx,myy,mr,Math.PI,{full:1});
    c.save();c.beginPath();c.arc(mxx,myy,mr,0,6.2832);c.clip();c.fillStyle='rgba(0,0,0,'+(.25*Math.min(1,fp))+')';c.beginPath();c.arc(cx,cy,pR,0,6.2832);c.fill();
    var red=f>.99;c.fillStyle=red?'rgba(150,40,12,.78)':'rgba(40,12,6,.9)';c.beginPath();c.arc(cx,cy,uR,0,6.2832);c.fill();c.restore();c.restore();
    ctx_t(c,'지구에서 본 보름달',px+24,62,'#fff',24,'left',700);ctx_t(c,'점선 = 지구의 본그림자 · 반그림자',px+pw-24,62,'#a1a1a6',20,'right',600);
    ctx_t(c,f<.01?(fp>.01?'반그림자 속 · 아주 조금 어두워져요':''):red?'개기 월식 · 달이 붉게 보여요':'부분 월식',cx,575,red?'#FF6A3D':'#fff',30,'center',800);if(red)ctx_t(c,'지구 대기를 지나며 꺾인 붉은빛이 달에 닿아요',cx,612,'#FF9F7A',20,'center',600)});
  $('#luU').addEventListener('input',function(){u=+this.value;play=false;$('#luPlay').textContent='월식 보기';A.draw()});
  $('#luPlay').addEventListener('click',function(){if(play){play=false;this.textContent='월식 보기';return}if(u>=1||(u>.4&&u<.6))u=0;play=true;this.textContent='멈추기'});
})();
}catch(e){console.warn(e)}

try{
/* 8. 볼 수 있는 지역 */
(function(){var cv=$('#whCv');if(!cv)return;var S=window.SA,W=1680,H=640,k='s',t0=0;
  var A=anim('sc-where',cv,W,H,function(c,t){c.clearRect(0,0,W,H);c.fillStyle='#000';c.fillRect(0,0,W,H);S.stars(c,W,H,t,140,116,0);
    var ex=760,ey=320,er=260;S.sun(c,-120,ey,200,t,{noProm:1});S.body(c,'ea',ex,ey,er,t*.2,Math.PI);
    /* 밤 쪽 */ c.save();c.beginPath();c.arc(ex,ey,er,0,6.2832);c.clip();c.fillStyle='rgba(0,0,25,.55)';c.fillRect(ex,ey-er,er,2*er);
    if(k==='s'){var p=((t-t0)*.12)%1,y=ey-er*.6+p*er*1.2,x=ex-Math.sqrt(Math.max(0,er*er-(y-ey)*(y-ey)))*.75;
      c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=8;c.beginPath();for(var i=0;i<=40;i++){var yy=ey-er*.6+i/40*er*1.2*p,xx=ex-Math.sqrt(Math.max(0,er*er-(yy-ey)*(yy-ey)))*.75;i?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.stroke();
      c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(x,y,90,150,0,0,6.2832);c.fill();c.fillStyle='rgba(0,0,0,.92)';c.beginPath();c.ellipse(x,y,9,14,0,0,6.2832);c.fill()}
    else{var g=c.createLinearGradient(ex,0,ex+er,0);g.addColorStop(0,'rgba(255,106,61,.15)');g.addColorStop(1,'rgba(255,106,61,.35)');c.fillStyle=g;c.fillRect(ex,ey-er,er,2*er)}
    c.restore();
    if(k==='l'){S.moon(c,1380,ey,60,Math.PI,{full:1});c.fillStyle='rgba(150,40,12,.75)';c.beginPath();c.arc(1380,ey,60,0,6.2832);c.fill();c.fillStyle='rgba(0,0,0,.55)';c.beginPath();c.moveTo(ex,ey-er);c.lineTo(1500,ey-60);c.lineTo(1500,ey+60);c.lineTo(ex,ey+er);c.fill();S.moon(c,1380,ey,60,Math.PI,{full:1});c.fillStyle='rgba(150,40,12,.75)';c.beginPath();c.arc(1380,ey,60,0,6.2832);c.fill();ctx_t(c,'지구 그림자 속의 달',1380,ey+100,'#FF6A3D',22,'center',700)}
    var L=k==='s'?[['개기 일식','본그림자가 지나가는 좁은 띠 지역에서만','#FFD60A'],['부분 일식','그 둘레 반그림자 지역','#d1d1d6']]:[['월식','달이 떠 있는 밤인 지역 어디에서나','#FF6A3D'],['','낮인 지역에서는 달이 지평선 아래라 볼 수 없어요','#a1a1a6']];
    L.forEach(function(q,i){ctx_t(c,q[0],40,60+i*80,q[2],30,'left',800);ctx_t(c,q[1],40,96+i*80,'#fff',22,'left',600)});ctx_t(c,'낮',ex-er*.5,ey+er+40,'#FFD60A',24,'center',700);ctx_t(c,'밤',ex+er*.5,ey+er+40,'#64D2FF',24,'center',700)});
  $$('#whK .btn').forEach(function(b){b.addEventListener('click',function(){$$('#whK .btn').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');k=b.dataset.k;t0=A.t;A.draw()})});
})();
}catch(e){console.warn(e)}

try{(function(){var sv=$('#qeSvg');if(!sv)return;var s='<rect width="1000" height="300" rx="16" fill="#0b1530"/><circle cx="60" cy="150" r="110" fill="#FFB340"/>'+TX(80,285,'태양','#FFD60A',20,'middle',700);
  s+='<line x1="170" y1="150" x2="960" y2="150" stroke="#8e8e93" stroke-dasharray="6 8"/><image href="../../assets/img/earth-globe.png" x="604" y="114" width="72" height="72"/>'+TX(640,215,'지구','#64D2FF',20,'middle',700);
  [[440,'A'],[860,'B']].forEach(function(p){s+='<image href="../../assets/img/moon-surface.png" x="'+(p[0]-16)+'" y="134" width="32" height="32"/>'+TX(p[0],116,p[1],'#fff',26,'middle',800)});sv.innerHTML=s})()}catch(e){console.warn(e)}

/* ---------- 정리 카드 모션 ---------- */
function ecl8(c,cx,cy,r,dx,oy,t){var S=window.SA,f=ovl(Math.hypot(dx,oy),r,r*1.04)/(Math.PI*r*r);if(f>.995){var g=c.createRadialGradient(cx,cy,r,cx,cy,r*2.4);g.addColorStop(0,'rgba(240,244,255,.85)');g.addColorStop(1,'rgba(240,244,255,0)');c.fillStyle=g;c.beginPath();c.arc(cx,cy,r*2.4,0,6.2832);c.fill()}else S.sun(c,cx,cy,r,t,{noProm:1,noCorona:1});c.fillStyle='#08080c';c.beginPath();c.arc(cx+dx,cy+oy,r*1.04,0,6.2832);c.fill();return f}
function lun8(c,cx,cy,mr,mx,t){var S=window.SA,uR=mr*2.7,f=ovl(Math.abs(mx-cx),mr,uR)/(Math.PI*mr*mr);S.moon(c,mx,cy,mr,Math.PI,{full:1});c.save();c.beginPath();c.arc(mx,cy,mr,0,6.2832);c.clip();c.fillStyle=f>.99?'rgba(150,40,12,.78)':'rgba(40,12,6,.9)';c.beginPath();c.arc(cx,cy,uR,0,6.2832);c.fill();c.restore();return f}
END=[
 function(c,w,h,t){endBg(c,w,h,'#05070f');var u=(t%6)/6,dx=-(u-.5)*300;ecl8(c,w/2,h/2-14,62,dx,0,t);ctx_t(c,'태양-달-지구 · 삭',w/2,h-14,'#FFD60A',20,'center',700)},
 function(c,w,h,t){endBg(c,w,h,'#05070f');window.SA.stars(c,w,h,t,40,251,0);var u=(t%7)/7,cx=w/2,cy=h/2-14;c.strokeStyle='rgba(255,255,255,.18)';c.setLineDash([4,6]);c.beginPath();c.arc(cx,cy,30*2.7,0,6.2832);c.stroke();c.setLineDash([]);lun8(c,cx,cy,30,cx-(u-.5)*420,t);ctx_t(c,'태양-지구-달 · 망',w/2,h-14,'#FF6A3D',20,'center',700)},
 function(c,w,h,t){endBg(c,w,h,'#05070f');var u=(t%6)/6,dx=-(u-.5)*200;ecl8(c,118,105,46,dx,0,t);ecl8(c,354,105,46,dx,38,t);ctx_t(c,'개기',118,200,'#FFD60A',20,'center',800);ctx_t(c,'부분',354,200,'#fff',20,'center',800);
   ctx_t(c,'월식도 완전히 가리면 개기, 일부만 가리면 부분',w/2,h-24,'#a1a1a6',17,'center',600)}];
