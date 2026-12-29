/* ============================================================
   태양계 7차시 · 달의 위상
   - 삭망월 29.53일, 이각 e = 2π·(음력날짜-1)/29.53
   - 북극 위에서 보면 달은 시계 반대 방향으로 공전, 태양은 왼쪽
   - 지구에서 볼 때: 차오르는 달은 오른쪽이 밝음(SA.moon ph<π), 기우는 달은 왼쪽이 밝음
   - 해 질 무렵: 태양은 서쪽 지평선, 달은 태양에서 동쪽으로 e 만큼 → e<180°일 때 하늘에 있음
     해 뜰 무렵: 태양은 동쪽 지평선, 달은 태양에서 서쪽으로 360°−e 만큼
   ============================================================ */
var SYN=29.53;
function mph(day){return (day-1)/SYN*6.2832}
function mname(day){var d=day-1;return d<1.2?'삭':d<5.5?'초승달':d<9.5?'상현달':d<13.5?'차오르는 달':d<16?'망 (보름달)':d<20.5?'기우는 달':d<24?'하현달':d<28.3?'그믐달':'삭'}

try{(function(){coverAnim(function(c,t,u){var S=window.SA;S.stars(c,1920,1080,t,220,101,0);
  /* 음력 1일 → 15일까지 차오르고, 보름달이 되면 확대 */
  var cyc=14,T=t%cyc,day=1+Math.min(14,T/9*14),z=T<9?0:Math.min(1,(T-9)/2.2),zz=z*z*(3-2*z),fade=T>cyc-.8?(cyc-T)/.8:1;
  var x=1400,y=380,r=(170+150*zz)*(.6+.4*u);c.globalAlpha=Math.max(0,fade);S.glow(c,x,y,r*1.6,'rgba(255,250,230,'+(.12+.25*zz)+')');S.moon(c,x,y,r,mph(day));c.globalAlpha=1;
  var nm=day<2.2?'삭':day<5.5?'초승달':day<9.5?'상현달':day<14.6?'차오르는 달':'보름달';ctx_t(c,'음력 '+Math.floor(day)+'일 · '+nm,x,y+r+60,'#FFD60A',36,'center',800)})})()}catch(e){console.warn(e)}

try{
/* 7. 위에서 본 공전 ↔ 지구에서 본 모양 */
(function(){var cv=$('#hfCv');if(!cv)return;var D=7.4,play=false,S=window.SA,W=1680,H=640;
  var A=anim('sc-half',cv,W,H,function(c,t,dt){if(play){D=(D+dt*1.6)%SYN;$('#hfD').value=D.toFixed(2)}
    c.clearRect(0,0,W,H);c.fillStyle='#000';c.fillRect(0,0,W,H);S.stars(c,W,H,t,120,102,0);
    var ex=480,ey=320,R=230,e=D/SYN*6.2832,a=e,LIT='#f4cf98';
    /* 햇빛 */ S.glow(c,1000,ey,160,'rgba(255,200,110,.35)');for(var k=-4;k<=4;k++)ctx_ar(c,880,ey+k*62,800,ey+k*62,'rgba(255,214,10,.6)',3);ctx_t(c,'햇빛',840,ey-275,'#FFD60A',24,'center',700);
    c.strokeStyle='rgba(200,200,210,.35)';c.setLineDash([6,8]);c.lineWidth=2;c.beginPath();c.arc(ex,ey,R,0,6.2832);c.stroke();c.setLineDash([]);
    /* 8개 자리 흐리게 */ for(var j=0;j<8;j++){var aj=j*Math.PI/4,xj=ex+Math.cos(aj)*R,yj=ey-Math.sin(aj)*R;if(S.img('moon')){c.globalAlpha=.55;S.halfMoon(c,xj,yj,16,0);c.globalAlpha=1;continue}c.fillStyle='rgba(90,90,96,.6)';c.beginPath();c.arc(xj,yj,16,0,6.2832);c.fill();c.fillStyle='rgba(244,207,152,.45)';c.beginPath();c.arc(xj,yj,16,-Math.PI/2,Math.PI/2);c.fill()}
    /* 지구 */ if(!S.earth(c,ex,ey,48,{shade:0})){c.fillStyle='#1d4d8a';c.beginPath();c.arc(ex,ey,48,0,6.2832);c.fill();c.fillStyle='#3b78c4';c.beginPath();c.arc(ex,ey,48,-Math.PI/2,Math.PI/2);c.fill()}ctx_t(c,'지구',ex,ey+80,'#64D2FF',22,'center',700);
    /* 달: 태양 쪽(오른쪽) 반이 늘 밝음 */ var mx=ex+Math.cos(a)*R,my=ey-Math.sin(a)*R,mr=30;if(!S.halfMoon(c,mx,my,mr,0)){c.fillStyle='#2c2c30';c.beginPath();c.arc(mx,my,mr,0,6.2832);c.fill();c.fillStyle=LIT;c.beginPath();c.arc(mx,my,mr,-Math.PI/2,Math.PI/2);c.fill();}
    /* 지구를 향한 반쪽 테두리 */ var ta=Math.atan2(ey-my,ex-mx);c.strokeStyle='#64D2FF';c.lineWidth=5;c.beginPath();c.arc(mx,my,mr+7,ta-Math.PI/2,ta+Math.PI/2);c.stroke();
    c.strokeStyle='rgba(100,210,255,.5)';c.lineWidth=2;c.setLineDash([4,6]);c.beginPath();c.moveTo(ex,ey);c.lineTo(mx,my);c.stroke();c.setLineDash([]);
    ctx_t(c,'달',mx+(Math.cos(a)>0?46:-46),my+8,'#fff',22,Math.cos(a)>0?'left':'right',700);
    /* 공전 방향 */ c.strokeStyle='#30D158';c.lineWidth=4;c.beginPath();c.arc(ex,ey,R+44,-a-.06,-a-.3,true);c.stroke();ctx_ar(c,ex+Math.cos(-a-.28)*(R+44),ey+Math.sin(-a-.28)*(R+44),ex+Math.cos(-a-.32)*(R+44),ey+Math.sin(-a-.32)*(R+44),'#30D158',4);
    ctx_t(c,'북극 위에서 본 모습',ex,630,'#a1a1a6',22,'center',600);ctx_t(c,'파란 테두리 = 지구를 향한 쪽',30,40,'#64D2FF',20,'left',700);
    /* 오른쪽: 지구에서 본 모양 */ var px=1050;c.fillStyle='rgba(28,28,30,.92)';c.beginPath();c.roundRect(px,20,610,600,20);c.fill();ctx_t(c,'지구에서 본 모양',px+30,70,'#64D2FF',26,'left',700);
    S.moon(c,px+305,320,170,e);var day=D+1;ctx_t(c,mname(day),px+305,560,'#FFD60A',38,'center',800);ctx_t(c,'음력 약 '+Math.floor(day)+'일',px+580,70,'#fff',24,'right',700)});
  $('#hfD').addEventListener('input',function(){D=+this.value;play=false;$('#hfPlay').textContent='공전시키기';A.draw()});
  $('#hfPlay').addEventListener('click',function(){play=!play;this.textContent=play?'멈추기':'공전시키기'});
})();
}catch(e){console.warn(e)}

try{
/* 7. 음력 날짜 → 해 질 무렵 / 해 뜰 무렵 하늘 */
(function(){var cv=$('#clCv');if(!cv)return;var day=3,play=false,acc=0,S=window.SA,W=1680,H=640;
  function panel(c,y0,h,eve,t){var hy=y0+h-46,cx=W/2,Rx=700,Ry=h-90,g=c.createLinearGradient(0,y0,0,hy);
    if(eve){g.addColorStop(0,'#0b1838');g.addColorStop(.7,'#2b3a6a');g.addColorStop(1,'#a0563a')}else{g.addColorStop(0,'#0b1838');g.addColorStop(.7,'#33508a');g.addColorStop(1,'#d08a4a')}
    c.fillStyle=g;c.fillRect(0,y0,W,hy-y0);c.save();c.beginPath();c.rect(0,y0,W,hy-y0);c.clip();S.stars(c,W,h,t,40,eve?103:104,0);
    var sx=eve?cx+Rx:cx-Rx;S.glow(c,sx,hy,160,'rgba(255,190,110,.6)');c.fillStyle='#ffd27a';c.beginPath();c.arc(sx,hy,26,0,6.2832);c.fill();
    c.strokeStyle='rgba(255,255,255,.18)';c.setLineDash([6,8]);c.lineWidth=2;c.beginPath();c.ellipse(cx,hy,Rx,Ry,0,Math.PI,0);c.stroke();c.setLineDash([]);
    function pos(dd){var e=(dd-1)/SYN*360;if(eve)return e>0&&e<180?[cx+Rx*Math.cos(e*Math.PI/180),hy-Ry*Math.sin(e*Math.PI/180)]:null;var w=360-e;return w>0&&w<180?[cx-Rx*Math.cos(w*Math.PI/180),hy-Ry*Math.sin(w*Math.PI/180)]:null}
    for(var k=1;k<=3;k++){var q=pos(day-k);if(q){c.globalAlpha=.25;S.moon(c,q[0],q[1],22,mph(day-k));c.globalAlpha=1}}
    var p=pos(day);if(p){S.glow(c,p[0],p[1],70,'rgba(255,255,240,.25)');S.moon(c,p[0],p[1],34,mph(day))}c.restore();
    c.fillStyle='#0a0f0c';c.fillRect(0,hy,W,y0+h-hy);[[cx-Rx,'동'],[cx,'남'],[cx+Rx,'서']].forEach(function(d){ctx_t(c,d[1],d[0],hy+34,'#fff',26,'center',700)});
    ctx_t(c,eve?'해 질 무렵 하늘':'해 뜰 무렵 하늘',24,y0+40,eve?'#FF9F0A':'#FFD60A',26,'left',800);ctx_t(c,p?'':'이 시각에는 달이 지평선 아래에 있어요',W-24,y0+40,'#a1a1a6',22,'right',700);return p}
  var A=anim('sc-cal',cv,W,H,function(c,t,dt){if(play){acc+=dt;if(acc>.7){acc=0;day++;if(day>29){day=29;play=false;$('#clPlay').textContent='하루씩 넘기기'}$('#clD').value=day;$('#clDo').textContent='음력 '+day+'일'}}
    c.clearRect(0,0,W,H);c.fillStyle='#000';c.fillRect(0,0,W,H);panel(c,0,312,true,t);panel(c,328,312,false,t);
    c.fillStyle='rgba(0,0,0,.6)';c.beginPath();c.roundRect(W/2-170,250,340,58,14);c.fill();ctx_t(c,'음력 '+day+'일 · '+mname(day),W/2,290,'#fff',28,'center',800)});
  $('#clD').addEventListener('input',function(){day=+this.value;play=false;$('#clPlay').textContent='하루씩 넘기기';$('#clDo').textContent='음력 '+day+'일';A.draw()});
  $('#clPlay').addEventListener('click',function(){if(play){play=false;this.textContent='하루씩 넘기기';return}if(day>=29)day=1;play=true;acc=0;this.textContent='멈추기'});
})();
}catch(e){console.warn(e)}

try{
/* 7. 달 모양 달력 */
(function(){var cv=$('#mcCv');if(!cv)return;var S=window.SA,W=1680,H=640,sel=15,names=false,hide=false,open={};
  var A=anim('sc-mcal',cv,W,H,function(c,t){c.clearRect(0,0,W,H);c.fillStyle='#1c1c1e';c.fillRect(0,0,W,H);
    for(var i=0;i<30;i++){var day=i+1,col=i%6,row=Math.floor(i/6),x=col*180,y=row*128,cxm=x+90,cym=y+56;c.fillStyle=day===sel?'#2c3e5c':'#0b0f1a';c.beginPath();c.roundRect(x+4,y+4,172,120,12);c.fill();
      ctx_t(c,day+'일',x+16,y+30,'#a1a1a6',18,'left',700);if(hide&&!open[day]){ctx_t(c,'?',cxm,cym+14,'#636366',40,'center',800)}else S.moon(c,cxm+10,cym+4,36,mph(day));
      if(names&&(!hide||open[day])){var nm=mname(day);if(nm!=='차오르는 달'&&nm!=='기우는 달')ctx_t(c,nm.replace(' (보름달)',''),cxm+10,y+116,'#FFD60A',17,'center',700)}}
    var bx=1110;c.fillStyle='#000';c.beginPath();c.roundRect(bx,0,570,640,20);c.fill();S.stars(c,570,640,t,50,105,0);ctx_t(c,'음력 '+sel+'일',bx+30,52,'#fff',32,'left',800);
    if(hide&&!open[sel])ctx_t(c,'눌러서 확인!',bx+285,330,'#636366',40,'center',800);else{S.moon(c,bx+285,320,190,mph(sel));ctx_t(c,mname(sel),bx+285,590,'#FFD60A',34,'center',800)}});
  cv.addEventListener('pointerdown',function(e){var q0=cvXY(cv,e,W,H),p={x:q0[0],y:q0[1]};if(p.x>1080||p.y>640)return;var col=Math.floor(p.x/180),row=Math.floor(p.y/128),day=row*6+col+1;if(day<1||day>30||col>5)return;if(sel===day&&hide)open[day]=1;sel=day;if(!hide)open[day]=1;A.draw()});
  $('#mcName').addEventListener('click',function(){names=!names;this.textContent=names?'이름 가리기':'이름 보이기';A.draw()});
  $('#mcShuf').addEventListener('click',function(){hide=!hide;open={};this.textContent=hide?'모두 보이기':'모양 가리기';A.draw()});
})();
}catch(e){console.warn(e)}

try{(function(){var sv=$('#qpSvg');if(!sv)return;var cx=440,cy=150,R=110,s='<rect width="1000" height="300" rx="16" fill="#0b1530"/>';
  for(var k=-2;k<=2;k++)s+='<line x1="970" y1="'+(cy+k*45)+'" x2="890" y2="'+(cy+k*45)+'" stroke="#FFD60A" stroke-width="3" marker-end="url(#qpA)"/>';s='<defs><marker id="qpA" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#FFD60A"/></marker></defs>'+s+TX(930,40,'햇빛','#FFD60A',20,'middle',700);
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="#8e8e93" stroke-dasharray="5 6"/><image href="../../assets/img/earth-globe.png" x="'+(cx-26)+'" y="'+(cy-26)+'" width="52" height="52"/>'+TX(cx,cy+6,'지구','#fff',16,'middle',700);
  'ABCDEFGH'.split('').forEach(function(L,j){var a=j*Math.PI/4,x=cx+Math.cos(a)*R,y=cy-Math.sin(a)*R;s+='<image href="../../assets/img/moon-surface.png" x="'+(x-13)+'" y="'+(y-13)+'" width="26" height="26"/><path d="M'+x+' '+(y-13)+' A13 13 0 0 1 '+x+' '+(y+13)+'Z" fill="rgba(8,9,14,.72)"/>';var lx=cx+Math.cos(a)*(R+34),ly=cy-Math.sin(a)*(R+34);s+=TX(lx,ly+8,L,'#fff',22,'middle',800)});
  s+='<path d="M'+(cx-150)+' '+(cy+20)+' A150 150 0 0 0 '+(cx-130)+' '+(cy+76)+'" fill="none" stroke="#30D158" stroke-width="3" marker-end="url(#qpG)"/><defs><marker id="qpG" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#30D158"/></marker></defs>'+TX(cx-170,cy+110,'공전 방향','#30D158',18,'end',700);
  sv.innerHTML=s})()}catch(e){console.warn(e)}

/* ---------- 정리 카드 모션 ---------- */
END=[
 function(c,w,h,t){var S=window.SA;endBg(c,w,h);var ex=130,ey=h/2,R=95,D=(t*2.5)%SYN,e=D/SYN*6.2832,a=e,mx=ex+Math.cos(a)*R,my=ey-Math.sin(a)*R;
   for(var k=-2;k<=2;k++)ctx_ar(c,262,ey+k*50,236,ey+k*50,'rgba(255,214,10,.55)',2);c.strokeStyle='rgba(200,200,210,.3)';c.setLineDash([4,6]);c.beginPath();c.arc(ex,ey,R,0,6.2832);c.stroke();c.setLineDash([]);
   if(!S.earth(c,ex,ey,20)){c.fillStyle='#3b78c4';c.beginPath();c.arc(ex,ey,20,0,6.2832);c.fill()}if(!S.halfMoon(c,mx,my,13,0)){c.fillStyle='#2c2c30';c.beginPath();c.arc(mx,my,13,0,6.2832);c.fill();c.fillStyle='#f4cf98';c.beginPath();c.arc(mx,my,13,-Math.PI/2,Math.PI/2);c.fill();}
   S.moon(c,375,h/2-10,70,e);ctx_t(c,'지구에서 본 모양',375,h-14,'#64D2FF',18,'center',700)},
 function(c,w,h,t){var S=window.SA;endBg(c,w,h);var L=[['삭',1],['초승달',3],['상현달',8],['망',15],['하현달',23],['그믐달',27]],k=Math.floor(t/1.1)%6;
   L.forEach(function(p,i){var x=42+i*78,y=130,on=i===k;if(on)S.glow(c,x,y,46,'rgba(255,255,230,.35)');S.moon(c,x,y,on?30:24,mph(p[1]));if(p[1]===1){c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.5;c.beginPath();c.arc(x,y,on?30:24,0,6.2832);c.stroke()}ctx_t(c,p[0],x,y+58,on?'#FFD60A':'#a1a1a6',on?18:15,'center',700)});
   ctx_t(c,'약 한 달마다 되풀이',w/2,h-18,'#fff',20,'center',700)},
 function(c,w,h,t){var S=window.SA;var P=[['초승달',3,1,'저녁 서쪽'],['상현달',8,1,'저녁 남쪽'],['보름달',15,1,'저녁 동쪽'],['하현달',23,0,'새벽 남쪽'],['그믐달',27,0,'새벽 동쪽']],k=Math.floor(t/1.8)%5,p=P[k],eve=p[2],hy=220,cx=w/2;
   var g=c.createLinearGradient(0,0,0,hy);g.addColorStop(0,'#0b1838');g.addColorStop(1,eve?'#a0563a':'#d08a4a');c.fillStyle=g;c.fillRect(0,0,w,hy);var sx=eve?w-30:30;S.glow(c,sx,hy,70,'rgba(255,190,110,.6)');
   var e=(p[1]-1)/SYN*360,x,y;if(eve){x=cx+190*Math.cos(e*Math.PI/180);y=hy-160*Math.sin(e*Math.PI/180)}else{var ww=360-e;x=cx-190*Math.cos(ww*Math.PI/180);y=hy-160*Math.sin(ww*Math.PI/180)}
   S.moon(c,x,y,22,mph(p[1]));c.fillStyle='#0a0f0c';c.fillRect(0,hy,w,h-hy);ctx_t(c,'동',30,hy+28,'#fff',18,'center',700);ctx_t(c,'남',cx,hy+28,'#fff',18,'center',700);ctx_t(c,'서',w-30,hy+28,'#fff',18,'center',700);
   ctx_t(c,p[0]+' · '+p[3]+' 하늘',cx,h-14,'#FFD60A',20,'center',800)}];
