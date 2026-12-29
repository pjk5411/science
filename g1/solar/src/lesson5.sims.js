/* ============================================================
   태양계 5차시 · 지구의 자전과 일주 운동
   - 관측 위도 37.5°N (우리나라), 겨울(1월 초) 밤: 지방 항성시 LST = 시각 + 6.7h
   - 지평 좌표: sin(고도) = sinφ sinδ + cosφ cosδ cosH, 방위(북=0, 동=90)
   - 화면: 바라보는 방향을 중심으로 한 평사 투영 → 별의 자취 모양이 실제와 같음
   ============================================================ */
var LAT=37.5*Math.PI/180,D2R=Math.PI/180;
var NAMED=[ /* [이름, 적경(시), 적위(°), 밝기] */
 ['북극성',2.53,89.26,2.4],['',11.06,61.75,2.2],['',11.03,56.38,2.2],['',11.9,53.69,2],['',12.26,57.03,1.6],['',12.9,55.96,2.3],['',13.4,54.93,2.2],['',13.79,49.31,2.2],
 ['',.15,59.15,2],['',.68,56.54,2.2],['',.95,60.72,2.1],['',1.43,60.24,2],['',1.91,63.67,1.6],
 ['베텔게우스',5.92,7.41,2.8],['리겔',5.24,-8.2,2.9],['',5.42,6.35,2],['',5.53,-.3,2],['',5.6,-1.2,2.1],['',5.68,-1.94,2],['',5.8,-9.67,1.8],
 ['시리우스',6.75,-16.7,3.2],['',7.66,5.22,2.4],['',7.58,31.89,2],['',7.76,28.03,2.3],['',4.6,16.51,2.6],['',5.28,46,2.6],['',3.79,24.1,1.6],['',3.77,24.36,1.4],['',3.75,24.05,1.4],
 ['',10.14,11.97,2.4],['',14.26,19.18,2.8],['',13.42,-11.16,2.3],['',18.62,38.78,2.9],['',20.69,45.28,2.4],['',19.85,8.87,2.3],['',22.96,-29.62,2.2],['',2.07,42.33,2]];
var CAT=(function(){var a=NAMED.map(function(s){return{ra:s[1]*15*D2R,de:s[2]*D2R,m:s[3],n:s[0]}}),q=window.SA.R(55);for(var i=0;i<520;i++)a.push({ra:q()*6.2832,de:Math.asin(2*q()-1),m:.5+q()*q()*1.3,n:''});return a})();
function altaz(s,lst){var H=lst*15*D2R-s.ra,sa=Math.sin(LAT)*Math.sin(s.de)+Math.cos(LAT)*Math.cos(s.de)*Math.cos(H),al=Math.asin(sa),az=Math.atan2(-Math.cos(s.de)*Math.sin(H),Math.sin(s.de)*Math.cos(LAT)-Math.cos(s.de)*Math.cos(H)*Math.sin(LAT));return[al,az]}
function view(A0,h0){var d=[Math.cos(h0)*Math.sin(A0),Math.cos(h0)*Math.cos(A0),Math.sin(h0)],r=[Math.cos(A0),-Math.sin(A0),0],u=[r[1]*d[2]-r[2]*d[1],r[2]*d[0]-r[0]*d[2],r[0]*d[1]-r[1]*d[0]];
  return function(al,az){var v=[Math.cos(al)*Math.sin(az),Math.cos(al)*Math.cos(az),Math.sin(al)],k=1+v[0]*d[0]+v[1]*d[1]+v[2]*d[2];if(k<.15)return null;return[(v[0]*r[0]+v[1]*r[1]+v[2]*r[2])/k,(v[0]*u[0]+v[1]*u[1]+v[2]*u[2])/k]}}
/* 하늘 그리기: A(방위°), lst0~lst1 자취, 화면 W×H, 지평선 높이 hy */
function skyDraw(c,W,H,A,lst0,lst1,o){o=o||{};var h0=(A===0?30:22)*D2R,P=view(A*D2R,h0),K=o.K||W*.62,cx=W/2,cy=o.cy||H*.48,i,j;
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#020617');g.addColorStop(1,'#0c1d3a');c.fillStyle=g;c.fillRect(0,0,W,H);
  function S(al,az){var p=P(al,az);return p?[cx+p[0]*K,cy-p[1]*K]:null}
  var stepH=1/12,n=Math.max(1,Math.round((lst1-lst0)/stepH));
  CAT.forEach(function(s){var pr=null;if(lst1>lst0&&o.trail!==false){c.strokeStyle=s.n||s.m>1.7?'rgba(200,225,255,.85)':'rgba(170,200,255,'+(.15+s.m*.25)+')';c.lineWidth=s.m>1.7?2.2:1.1;c.beginPath();
      for(j=0;j<=n;j++){var a=altaz(s,lst0+(lst1-lst0)*j/n),p=a[0]>-.02?S(a[0],a[1]):null;if(p&&pr)c.lineTo(p[0],p[1]);else if(p)c.moveTo(p[0],p[1]);pr=p}c.stroke()}
    var e=altaz(s,lst1);if(e[0]<0)return;var q=S(e[0],e[1]);if(!q||q[0]<-20||q[0]>W+20||q[1]<-20)return;var rr=s.m*1.3;
    if(s.m>2.3){var gg=c.createRadialGradient(q[0],q[1],0,q[0],q[1],rr*4);gg.addColorStop(0,'rgba(255,255,255,.5)');gg.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gg;c.beginPath();c.arc(q[0],q[1],rr*4,0,6.2832);c.fill()}
    c.fillStyle=s.n==='베텔게우스'?'#ffb380':s.n==='리겔'?'#bcd4ff':'#fff';c.beginPath();c.arc(q[0],q[1],rr,0,6.2832);c.fill();if(s.n&&o.names!==false&&q[1]>40)ctx_t(c,s.n,q[0]+10,q[1]-10,'#ffd479',20,'left',700)});
  /* 땅 */ c.fillStyle='#0a0f0c';c.beginPath();var st=0;for(i=-80;i<=80;i+=2){var p=S(0,(A+i)*D2R);if(!p)continue;if(!st){c.moveTo(p[0],H);st=1}c.lineTo(p[0],p[1]+Math.sin(i*.4)*6+Math.sin(i*.13)*10)}c.lineTo(W,H);c.lineTo(0,H);c.fill();
  /* 방위 글자 */ [[0,'북'],[45,'북동'],[90,'동'],[135,'남동'],[180,'남'],[225,'남서'],[270,'서'],[315,'북서']].forEach(function(d){var p=S(0,d[0]*D2R);if(p&&p[0]>20&&p[0]<W-20)ctx_t(c,d[1],p[0],Math.min(H-14,p[1]+44),'#d1d1d6',d[1].length>1?22:28,'center',700)});
  return S}

try{(function(){coverAnim(function(c,t,u){var cx=1380,cy=330;c.fillStyle='#030812';c.fillRect(0,0,1920,1080);var q=window.SA.R(57),ang=Math.min(t*.12,1.6);
  for(var i=0;i<900;i++){var r=Math.pow(q(),.8)*1500,a0=q()*6.2832,m=q(),col=q()<.2?'rgba(255,200,150,':q()<.4?'rgba(170,200,255,':'rgba(230,235,255,';c.strokeStyle=col+(.25+m*.6)+')';c.lineWidth=.6+m*1.8;c.beginPath();c.arc(cx,cy,r,-a0-ang,-a0);c.stroke();if(m>.6){c.fillStyle='#fff';c.beginPath();c.arc(cx+r*Math.cos(-a0-ang),cy+r*Math.sin(-a0-ang),2.2,0,6.2832);c.fill()}}
  c.fillStyle='#fff';c.beginPath();c.arc(cx,cy,4,0,6.2832);c.fill();window.SA.glow(c,cx,cy,30,'rgba(255,255,255,.6)');
  c.fillStyle='#05080a';c.beginPath();c.moveTo(0,1080);for(var x=0;x<=1920;x+=40)c.lineTo(x,900-Math.abs(Math.sin(x*.004))*120-Math.sin(x*.017)*20);c.lineTo(1920,1080);c.fill()})})()}catch(e){console.warn(e)}

try{
/* 5. 북극 위에서 본 지구 + 남쪽 하늘의 태양 */
(function(){var cv=$('#roCv');if(!cv)return;var T=6,play=true,S=window.SA;
  function lbl(h){var hh=((h%24)+24)%24,ap=hh<12?'오전':'오후',x=Math.floor(hh)%12||12,mm=Math.round((hh%1)*60);if(mm===60){mm=0}return ap+' '+x+'시'+(mm>=30?' 30분':'')}
  var A=anim('sc-rot',cv,1680,640,function(c,t,dt){if(play){T=(T+dt*1.2)%24;$('#roT').value=T.toFixed(1);$('#roTo').textContent=lbl(T)}
    c.clearRect(0,0,1680,640);c.fillStyle='#000';c.fillRect(0,0,1680,640);S.stars(c,760,640,t,120,71,0);
    /* 왼쪽: 북극 위에서 본 지구, 태양은 왼쪽 멀리 */
    var ex=440,ey=320,R=210,sunx=40;S.glow(c,sunx,ey,120,'rgba(255,210,120,.5)');S.sun(c,sunx-40,ey,70,t,{noProm:1});ctx_t(c,'태양 빛',140,ey-120,'#FFD60A',22,'center',700);
    for(var k=-3;k<=3;k++){ctx_ar(c,170,ey+k*60,210,ey+k*60,'rgba(255,214,10,.5)',3)}
    /* 북극 위에서 본 지구(고퀄 표면 그림, 지구와 함께 회전) */ var rot=(T-12)/24*6.2832;
    if(!S.earthTop(c,ex,ey,R,-rot)){var g=c.createRadialGradient(ex,ey,0,ex,ey,R);g.addColorStop(0,'#3b78c4');g.addColorStop(1,'#1d4d8a');c.fillStyle=g;c.beginPath();c.arc(ex,ey,R,0,6.2832);c.fill();
      c.save();c.translate(ex,ey);c.rotate(-rot);c.fillStyle='#3f8f4e';[[-.25,.3,.55,.32,.4],[.35,-.25,.45,.3,-.6],[-.1,-.6,.3,.2,1.1],[.55,.45,.25,.18,.3]].forEach(function(b){c.beginPath();c.ellipse(b[0]*R,b[1]*R,b[2]*R,b[3]*R,b[4],0,6.2832);c.fill()});c.fillStyle='#eef3f8';c.beginPath();c.arc(0,0,R*.22,0,6.2832);c.fill();c.restore()}
    /* 밤 쪽(오른쪽) */ c.fillStyle='rgba(0,0,20,.62)';c.beginPath();c.arc(ex,ey,R,-Math.PI/2,Math.PI/2);c.fill();
    /* 관측자(우리나라): 정오에 태양 쪽(왼쪽) */ var oa=Math.PI+rot,ox=ex+Math.cos(oa)*R*.62,oy=ey-Math.sin(oa)*R*.62;
    c.strokeStyle='rgba(255,214,10,.35)';c.setLineDash([6,6]);c.beginPath();c.arc(ex,ey,R*.62,0,6.2832);c.stroke();c.setLineDash([]);
    c.fillStyle='#FFD60A';c.beginPath();c.arc(ox,oy,11,0,6.2832);c.fill();ctx_t(c,'우리나라',ox+(Math.cos(oa)>0?20:-20),oy-16,'#FFD60A',22,Math.cos(oa)>0?'left':'right',700);
    /* 자전 방향 화살표: 북극 위에서 보면 시계 반대 */ c.strokeStyle='#30D158';c.lineWidth=5;c.beginPath();c.arc(ex,ey,R+26,-.35,-1.25,true);c.stroke();var aa=-1.25;ctx_ar(c,ex+Math.cos(aa+.08)*(R+26),ey+Math.sin(aa+.08)*(R+26),ex+Math.cos(aa)*(R+26),ey+Math.sin(aa)*(R+26),'#30D158',5);
    ctx_t(c,'자전 방향 (서 → 동)',ex+150,ey-R-18,'#30D158',22,'left',700);ctx_t(c,'북극 위에서 내려다본 지구',ex,620,'#a1a1a6',22,'center',600);ctx_t(c,'낮',ex-R*.5,ey+R+40,'#FFD60A',22,'center',700);ctx_t(c,'밤',ex+R*.5,ey+R+40,'#64D2FF',22,'center',700);
    /* 오른쪽: 남쪽 하늘에서 본 태양 (고도는 1월 기준, 남중 고도 약 29°) */
    var px=820,pw=820,ph=560,py=20,hy=py+430;var alt=Math.asin(Math.sin(LAT)*Math.sin(-22.7*D2R)+Math.cos(LAT)*Math.cos(-22.7*D2R)*Math.cos((T-12)*15*D2R));
    var day=alt>-.05,sky=c.createLinearGradient(0,py,0,hy);var b=Math.max(0,Math.min(1,(alt+.1)/.4));sky.addColorStop(0,'rgb('+Math.round(10+40*b)+','+Math.round(15+110*b)+','+Math.round(40+170*b)+')');sky.addColorStop(1,'rgb('+Math.round(20+150*b)+','+Math.round(25+150*b)+','+Math.round(50+170*b)+')');
    c.fillStyle=sky;c.beginPath();c.roundRect(px,py,pw,ph,20);c.fill();if(b<.3){S.stars(c,pw,430,t,60,72,0)}
    c.save();c.beginPath();c.rect(px,py,pw,hy-py);c.clip();
    var H=(T-12)*15*D2R,de=-22.7*D2R,az=Math.atan2(-Math.cos(de)*Math.sin(H),Math.sin(de)*Math.cos(LAT)-Math.cos(de)*Math.cos(H)*Math.sin(LAT)),azd=((az/D2R)+360)%360;
    var X=function(a){return px+pw/2+(a-180)/130*pw*.5},Y=function(al){return hy-al/D2R*7};
    c.strokeStyle='rgba(255,214,10,.4)';c.setLineDash([8,8]);c.lineWidth=3;c.beginPath();for(var hh=6;hh<=18;hh+=.25){var H2=(hh-12)*15*D2R,al2=Math.asin(Math.sin(LAT)*Math.sin(de)+Math.cos(LAT)*Math.cos(de)*Math.cos(H2)),az2=(Math.atan2(-Math.cos(de)*Math.sin(H2),Math.sin(de)*Math.cos(LAT)-Math.cos(de)*Math.cos(H2)*Math.sin(LAT))/D2R+360)%360;hh===6?c.moveTo(X(az2),Y(al2)):c.lineTo(X(az2),Y(al2))}c.stroke();c.setLineDash([]);
    if(day){S.glow(c,X(azd),Y(alt),70,'rgba(255,230,150,.6)');c.fillStyle='#FFF4C2';c.beginPath();c.arc(X(azd),Y(alt),26,0,6.2832);c.fill()}
    c.restore();c.fillStyle='#15241a';c.fillRect(px,hy,pw,py+ph-hy);
    [[90,'동'],[135,'남동'],[180,'남'],[225,'남서'],[270,'서']].forEach(function(d){ctx_t(c,d[1],X(d[0]),hy+40,'#fff',d[1].length>1?22:28,'center',700)});
    ctx_ar(c,X(120),hy+90,X(240),hy+90,'#FFD60A',4);ctx_t(c,'태양이 움직여 보이는 방향 (동 → 서)',X(180),hy+130,'#FFD60A',22,'center',700);
    ctx_t(c,'우리나라에서 남쪽을 바라본 하늘',px+20,py+36,'#fff',22,'left',700);ctx_t(c,day?(alt<.12?(T<12?'해 뜰 무렵':'해 질 무렵'):'낮'):'밤',px+pw-20,py+36,day?'#FFD60A':'#64D2FF',24,'right',700)});
  $('#roT').addEventListener('input',function(){T=+this.value;play=false;$('#roPlay').textContent='돌리기';$('#roTo').textContent=lbl(T);A.draw()});
  $('#roPlay').addEventListener('click',function(){play=!play;this.textContent=play?'멈추기':'돌리기'});
})();
}catch(e){console.warn(e)}

try{
/* 5. 방향별 일주 운동 */
(function(){var cv=$('#skCv');if(!cv)return;var Ad=180,t0=20,t1=20,play=false;var W=1680,H=640;
  var A=anim('sc-sky',cv,W,H,function(c,t,dt){if(play){t1+=dt*.8;if(t1>t0+6){t1=t0+6;play=false;$('#skPlay').textContent='시간 흐르기'}}
    c.clearRect(0,0,W,H);skyDraw(c,W,H,Ad,t0+6.7-24,t1+6.7-24,{cy:Ad===0?H*.62:H*.58});
    var hh=Math.floor(t1)%24,mm=Math.round((t1%1)*60)%60;c.fillStyle='rgba(0,0,0,.55)';c.beginPath();c.roundRect(20,20,500,96,16);c.fill();
    ctx_t(c,'시각 '+(hh<12?'오전 ':'오후 ')+((hh%12)||12)+'시 '+(mm<10?'0':'')+mm+'분',40,62,'#fff',28,'left',700);ctx_t(c,'관측 '+(t1-t0).toFixed(1)+'시간 → 별이 '+Math.round((t1-t0)*15)+'° 이동',40,100,'#FFD60A',22,'left',700);
    var tip={90:'별이 비스듬히 떠올라요',180:'별이 왼쪽(동)에서 오른쪽(서)으로',270:'별이 비스듬히 져요',0:'북극성을 중심으로 시계 반대 방향'}[Ad];c.font='700 28px system-ui';var tw=c.measureText(tip).width;c.fillStyle='rgba(0,0,0,.6)';c.beginPath();c.roundRect(W-tw-56,24,tw+36,56,14);c.fill();ctx_t(c,tip,W-38,62,'#30D158',28,'right',700)});
  $$('#skDir .btn').forEach(function(b){b.addEventListener('click',function(){$$('#skDir .btn').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');Ad=+b.dataset.d;A.draw()})});
  $('#skPlay').addEventListener('click',function(){if(play){play=false;this.textContent='시간 흐르기';return}if(t1>=t0+6)t1=t0;play=true;this.textContent='멈추기';A.go()});
  $('#skTr').addEventListener('click',function(){t0=t1;A.draw()});
})();
}catch(e){console.warn(e)}

try{
/* 5. 회전의자 */
(function(){var cv=$('#chCv');if(!cv)return;var dir=1,ang=0,S=window.SA,W=1680,H=640;
  var OB=[[0,'칠판','#2f6b3a'],[60,'창문','#64D2FF'],[120,'시계','#FFD60A'],[180,'사물함','#a1662f'],[240,'문','#8e8e93'],[300,'게시판','#FF6A3D']];
  var A=anim('sc-chair',cv,W,H,function(c,t,dt){ang+=dir*dt*.5;c.clearRect(0,0,W,H);c.fillStyle='#000';c.fillRect(0,0,W,H);
    /* 위에서 본 교실 */ var cx=300,cy=320,R=240;c.fillStyle='#1c1c1e';c.beginPath();c.roundRect(cx-R-20,cy-R-20,2*R+40,2*R+40,20);c.fill();
    OB.forEach(function(o){var a=o[0]*D2R-Math.PI/2,x=cx+Math.cos(a)*R,y=cy+Math.sin(a)*R;c.fillStyle=o[2];c.beginPath();c.arc(x,y,22,0,6.2832);c.fill();ctx_t(c,o[1],x,y+(Math.sin(a)>.3?-32:48),'#fff',20,'center',700)});
    /* 시야 부채꼴 */ var fa=-Math.PI/2-ang;c.fillStyle='rgba(255,214,10,.15)';c.beginPath();c.moveTo(cx,cy);c.arc(cx,cy,R-30,fa-.5,fa+.5);c.fill();
    c.fillStyle='#5e5ce6';c.beginPath();c.arc(cx,cy,40,0,6.2832);c.fill();c.fillStyle='#f2d2b6';c.beginPath();c.arc(cx+Math.cos(fa)*14,cy+Math.sin(fa)*14,18,0,6.2832);c.fill();
    if(dir){c.strokeStyle='#30D158';c.lineWidth=5;c.beginPath();c.arc(cx,cy,70,dir>0?-.3:-2.8,dir>0?-2.8:-.3,dir>0);c.stroke();var e=-2.8;var ex=dir>0?e:-.3;ctx_ar(c,cx+Math.cos(ex+(dir>0?.1:-.1))*70,cy+Math.sin(ex+(dir>0?.1:-.1))*70,cx+Math.cos(ex)*70,cy+Math.sin(ex)*70,'#30D158',5)}
    ctx_t(c,'위에서 본 교실',cx,620,'#a1a1a6',22,'center',600);
    /* 앞을 본 모습 */ var px=640,pw=1000,py=20,ph=300;c.fillStyle='#2a2a2e';c.beginPath();c.roundRect(px,py,pw,ph,16);c.fill();c.save();c.beginPath();c.rect(px,py,pw,ph);c.clip();c.fillStyle='#3a3530';c.fillRect(px,py+230,pw,70);
    OB.forEach(function(o){var d=((o[0]*D2R+ang+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;if(Math.abs(d)>1)return;var x=px+pw/2+d/1*pw/2;c.fillStyle=o[2];c.fillRect(x-60,py+70,120,130);ctx_t(c,o[1],x,py+60,'#fff',22,'center',700)});c.restore();
    if(dir){ctx_ar(c,px+pw/2-dir*120,py+ph+30,px+pw/2+dir*120,py+ph+30,'#FFD60A',4);ctx_t(c,'벽의 물건이 '+(dir>0?'오른쪽':'왼쪽')+'으로 지나가요 (내가 도는 방향의 반대)',px+pw/2,py+ph+76,'#FFD60A',22,'center',700)}
    ctx_t(c,'앞을 볼 때',px+16,py+ph-14,'#d1d1d6',20,'left',700);
    /* 천장을 올려다본 모습: 올려다보면 위에서 본 것과 좌우가 바뀜 → 사람이 위에서 볼 때 시계 반대로 돌면 천장은 시계 반대로 도는 것처럼 보임 */
    var qx=1140,qy=525,qr=105;c.fillStyle='#24303e';c.beginPath();c.arc(qx,qy,qr,0,6.2832);c.fill();c.save();c.translate(qx,qy);c.rotate(-ang);for(var i=0;i<8;i++){c.fillStyle=i%2?'#c7c7cc':'#64D2FF';c.beginPath();c.arc(Math.cos(i*.785)*80,Math.sin(i*.785)*80,9,0,6.2832);c.fill()}c.fillStyle='#FFD60A';c.beginPath();c.arc(0,0,8,0,6.2832);c.fill();c.restore();
    ctx_t(c,'천장을 올려다볼 때',qx-qr-20,qy-40,'#d1d1d6',20,'right',700);ctx_t(c,dir>0?'가운데 점을 중심으로':'',qx-qr-20,qy,'#30D158',20,'right',700);ctx_t(c,dir>0?'시계 반대 방향으로 돌아요':dir<0?'시계 방향으로 돌아요':'',qx-qr-20,qy+30,'#30D158',20,'right',700);
  });
  $$('#chDir .btn').forEach(function(b){b.addEventListener('click',function(){$$('#chDir .btn').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');dir=+b.dataset.d})});
})();
}catch(e){console.warn(e)}

try{(function(){var sv=$('#qnSvg');if(!sv)return;var cx=500,cy=150,s='<rect width="1000" height="300" rx="16" fill="#0b1530"/>',q=window.SA.R(77);
  for(var i=0;i<40;i++){var r=20+q()*240,a0=q()*6.2832,a1=a0+Math.PI/4;s+='<path d="M'+(cx+r*Math.cos(a0))+' '+(cy-r*Math.sin(a0))+' A'+r+' '+r+' 0 0 0 '+(cx+r*Math.cos(a1))+' '+(cy-r*Math.sin(a1))+'" fill="none" stroke="#cfe0ff" stroke-width="1.6" opacity=".75"/>'}
  s+='<circle cx="'+cx+'" cy="'+cy+'" r="5" fill="#fff"/>'+TX(cx+12,cy+26,'북극성','#FFD60A',20,'start',700);
  s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+200)+'" y2="'+cy+'" stroke="#FFD60A" stroke-width="2" stroke-dasharray="6 6"/><line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+200*Math.cos(Math.PI/4))+'" y2="'+(cy-200*Math.sin(Math.PI/4))+'" stroke="#FFD60A" stroke-width="2" stroke-dasharray="6 6"/>'+TX(cx+70,cy-12,'45°','#FFD60A',26,'start',700);
  s+='<path d="M0 270 Q250 250 500 268 T1000 262 L1000 300 L0 300Z" fill="#05080a"/>'+TX(500,292,'북','#fff',22,'middle',700);sv.innerHTML=s})()}catch(e){console.warn(e)}

try{(function(){var sv=$('#qdSvg');if(!sv)return;/* 서쪽 하늘 자취를 실제 투영으로 계산 */var W=1000,H=300,P=view(270*D2R,20*D2R),K=620,cx=500,cy=170,s='<rect width="1000" height="300" rx="16" fill="#0b1530"/>';
  CAT.slice(0,200).forEach(function(st){var d='',pr=0;for(var j=0;j<=24;j++){var a=altaz(st,3+j/12),p=a[0]>0?P(a[0],a[1]):null;if(p){var x=cx+p[0]*K,y=cy-p[1]*K;if(x<0||x>W||y<0||y>H){pr=0;continue}d+=(pr?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);pr=1}else pr=0}if(d)s+='<path d="'+d+'" fill="none" stroke="#cfe0ff" stroke-width="'+(st.m>1.7?2.2:1.2)+'" opacity=".8"/>'});
  var gd='M0 300';for(var i=-80;i<=80;i+=4){var p=P(0,(270+i)*D2R);if(p)gd+=' L'+(cx+p[0]*K).toFixed(1)+' '+(cy-p[1]*K+Math.sin(i*.4)*5).toFixed(1)}s+='<path d="'+gd+' L1000 300 Z" fill="#05080a"/>';sv.innerHTML=s})()}catch(e){console.warn(e)}

/* ---------- 정리 카드 모션 ---------- */
END=[
 function(c,w,h,t){var S=window.SA;endBg(c,w,h);S.stars(c,w,h,t,40,231,0);var cx=w/2,cy=h/2-8,R=95,rot=t*.5;
   if(!S.earthTop(c,cx,cy,R,-rot)){var g=c.createRadialGradient(cx,cy,0,cx,cy,R);g.addColorStop(0,'#3b78c4');g.addColorStop(1,'#1d4d8a');c.fillStyle=g;c.beginPath();c.arc(cx,cy,R,0,6.2832);c.fill();
   c.save();c.translate(cx,cy);c.rotate(-rot);c.fillStyle='#3f8f4e';[[-.25,.3,.55,.32,.4],[.35,-.25,.45,.3,-.6],[-.1,-.6,.3,.2,1.1]].forEach(function(b){c.beginPath();c.ellipse(b[0]*R,b[1]*R,b[2]*R,b[3]*R,b[4],0,6.2832);c.fill()});c.fillStyle='#eef3f8';c.beginPath();c.arc(0,0,R*.2,0,6.2832);c.fill();c.restore()}
   c.strokeStyle='#30D158';c.lineWidth=5;c.beginPath();c.arc(cx,cy,R+16,-.2,-1.6,true);c.stroke();ctx_ar(c,cx+Math.cos(-1.5)*(R+16),cy+Math.sin(-1.5)*(R+16),cx+Math.cos(-1.62)*(R+16),cy+Math.sin(-1.62)*(R+16),'#30D158',5);
   ctx_t(c,'서 → 동 · 1시간에 15°',cx,h-12,'#30D158',20,'center',700)},
 function(c,w,h,t){endBg(c,w,h,'#0c1d3a');var u=(t%6)/6,hy=230,cx=w/2,a=Math.PI*(1-u),x=cx+Math.cos(a)*200,y=hy-Math.sin(a)*170;
   var g=c.createLinearGradient(0,0,0,hy);g.addColorStop(0,'#3a6fb0');g.addColorStop(1,'#9cc4e8');c.fillStyle=g;c.fillRect(0,0,w,hy);
   c.strokeStyle='rgba(255,214,10,.45)';c.setLineDash([6,6]);c.lineWidth=2;c.beginPath();c.ellipse(cx,hy,200,170,0,Math.PI,0);c.stroke();c.setLineDash([]);window.SA.glow(c,x,y,40,'rgba(255,240,180,.7)');c.fillStyle='#FFF4C2';c.beginPath();c.arc(x,y,16,0,6.2832);c.fill();
   c.fillStyle='#15241a';c.fillRect(0,hy,w,h-hy);ctx_t(c,'동',40,hy+30,'#fff',22,'center',700);ctx_t(c,'남',cx,hy+30,'#fff',22,'center',700);ctx_t(c,'서',w-40,hy+30,'#fff',22,'center',700);ctx_ar(c,cx-70,h-14,cx+70,h-14,'#FFD60A',3)},
 function(c,w,h,t){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#020617');g.addColorStop(1,'#0c1d3a');c.fillStyle=g;c.fillRect(0,0,w,h);var cx=w/2,cy=h/2-10,ang=.05+(t*.35)%2.4;var q=window.SA.R(77);
   for(var i=0;i<90;i++){var r=12+q()*190,a0=q()*6.2832,m=q();c.strokeStyle='rgba(220,232,255,'+(.3+m*.6)+')';c.lineWidth=.8+m*1.4;c.beginPath();c.arc(cx,cy,r,-a0-ang,-a0);c.stroke();if(m>.6){c.fillStyle='#fff';c.beginPath();c.arc(cx+r*Math.cos(-a0-ang),cy+r*Math.sin(-a0-ang),2.2,0,6.2832);c.fill()}}
   c.fillStyle='#fff';c.beginPath();c.arc(cx,cy,4,0,6.2832);c.fill();ctx_t(c,'북극성',cx+10,cy-10,'#FFD60A',18,'left',700);c.fillStyle='rgba(0,0,0,.6)';c.fillRect(0,h-40,w,40);ctx_t(c,'시계 반대 방향으로 돌아요',cx,h-12,'#30D158',20,'center',700)}];
