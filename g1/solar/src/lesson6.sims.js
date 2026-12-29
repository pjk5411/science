/* ============================================================
   태양계 6차시 · 지구의 공전과 별자리 변화
   - 황도 12궁(태양이 있는 방향 기준, 지도서와 같은 대응): 1월 궁수 … 12월 전갈
   - 북극 위에서 보면 지구는 시계 반대 방향으로 공전 → 태양 쪽 별자리도 같은 방향으로 바뀜
   - 같은 시각 관측: 우리나라 37.5°N, 밤 9시, 1월 1일 지방 항성시 3.7h, 하루 +3.94분
   ============================================================ */
var ZN=['궁수','염소','물병','물고기','양','황소','쌍둥이','게','사자','처녀','천칭','전갈'];
/* 별자리 막대 그림(새로 그린 단순화 모양): 점들과 이은 순서 */
var ZS=[
 [[[-.6,.2],[-.2,.3],[.2,.2],[.5,.4],[.2,-.2],[-.2,-.3],[-.6,.2],[-.8,-.3],[.6,-.4],[.5,.4]],[0,1,2,3,0,0,4,5,0,0,0]],
 [[[-.8,.2],[-.3,.5],[.4,.4],[.8,.0],[.3,-.4],[-.4,-.3],[-.8,.2]],[]],
 [[[-.8,.5],[-.4,.2],[0,.4],[.3,0],[.6,-.3],[.2,-.5],[.8,.3]],[]],
 [[[-.9,.5],[-.5,.3],[-.1,0],[.3,-.4],[.6,-.1],[.9,-.3],[.6,-.5],[.3,-.4]],[]],
 [[[-.7,.3],[-.2,.1],[.3,-.1],[.6,-.4]],[]],
 [[[-.8,.6],[-.3,.1],[0,-.1],[.3,.1],[.8,.5],[0,-.1],[.1,-.5]],[]],
 [[[-.5,.7],[-.4,.2],[-.3,-.3],[-.4,-.7],[.0,.7],[.2,.2],[.3,-.3],[.4,-.7]],[]],
 [[[0,.0],[-.5,.5],[0,0],[.5,.5],[0,0],[0,-.6]],[]],
 [[[.4,.6],[.2,.7],[.0,.5],[.1,.2],[.3,.0],[-.4,-.1],[-.8,-.4],[-.3,-.3],[.3,0]],[]],
 [[[-.8,.4],[-.3,.2],[.1,.3],[.5,.1],[.8,-.4],[.1,.3],[0,-.3],[-.3,-.6]],[]],
 [[[-.6,.4],[.3,.5],[.6,-.2],[-.3,-.3],[-.6,.4]],[]],
 [[[-.9,.5],[-.6,.3],[-.3,.0],[-.1,-.3],[.2,-.5],[.5,-.5],[.7,-.3],[.6,-.1]],[]]];
function zDraw(c,i,x,y,s,col,lw){var p=ZS[i][0];c.strokeStyle=col;c.lineWidth=lw||2;c.beginPath();p.forEach(function(q,j){var X=x+q[0]*s,Y=y-q[1]*s;j?c.lineTo(X,Y):c.moveTo(X,Y)});c.stroke();
  var seen={};p.forEach(function(q){var k=q[0]+','+q[1];if(seen[k])return;seen[k]=1;c.fillStyle='#fff';c.beginPath();c.arc(x+q[0]*s,y-q[1]*s,Math.max(2.5,s*.06),0,6.2832);c.fill()})}
function zAng(i){return Math.PI+(i+.5)*Math.PI/6}
function mName(m){return (Math.floor(m)%12+1)+'월'}

try{(function(){coverAnim(function(c,t,u){var S=window.SA;S.stars(c,1920,1080,t,240,81,0);var cx=1400,cy=480,R=380;
  for(var i=0;i<12;i++){var a=zAng(i)+t*.03;zDraw(c,i,cx+Math.cos(a)*R,cy-Math.sin(a)*R*.42,46,'rgba(140,190,255,.7)',2)}
  c.strokeStyle='rgba(100,210,255,.35)';c.lineWidth=2;c.beginPath();c.ellipse(cx,cy,220,92,0,0,6.2832);c.stroke();
  var ea=t*.35;S.sun(c,cx,cy,70,t);var ex=cx+Math.cos(ea)*220,ey=cy-Math.sin(ea)*92;S.body(c,'ea',ex,ey,26*u+4,t,Math.atan2(cy-ey,cx-ex)+Math.PI)})})()}catch(e){console.warn(e)}

try{
/* 6. 공전과 황도 12궁 */
(function(){var cv=$('#obCv');if(!cv)return;var M=0,play=false,S=window.SA,W=1680,H=640;
  var A=anim('sc-orb',cv,W,H,function(c,t,dt){if(play){M=(M+dt*.5)%12;$('#obM').value=M.toFixed(2);$('#obMo').textContent=mName(M)}
    c.clearRect(0,0,W,H);c.fillStyle='#000';c.fillRect(0,0,W,H);S.stars(c,1100,H,t,120,82,0);
    var cx=520,cy=330,R=250,r=150,sa=Math.PI+M*Math.PI/6,ea=sa+Math.PI,ex=cx+Math.cos(ea)*r,ey=cy-Math.sin(ea)*r,si=Math.floor(M)%12,ni=(si+6)%12;
    c.strokeStyle='rgba(100,210,255,.4)';c.lineWidth=2;c.setLineDash([6,8]);c.beginPath();c.arc(cx,cy,r,0,6.2832);c.stroke();c.setLineDash([]);
    /* 공전 방향 화살표 */ c.strokeStyle='#30D158';c.lineWidth=4;c.beginPath();c.arc(cx,cy,r+26,-ea-.35,-ea-.05,false);c.stroke();var aa=-ea-.35;ctx_ar(c,cx+Math.cos(aa+.06)*(r+26),cy+Math.sin(aa+.06)*(r+26),cx+Math.cos(aa)*(r+26),cy+Math.sin(aa)*(r+26),'#30D158',4);
    for(var i=0;i<12;i++){var a=zAng(i),x=cx+Math.cos(a)*R,y=cy-Math.sin(a)*R,hi=i===si?'#FF9F0A':i===ni?'#64D2FF':'rgba(160,190,230,.55)';zDraw(c,i,x,y,30,hi,i===si||i===ni?3:1.6);ctx_t(c,ZN[i],x,y+(Math.sin(a)>0?-38:52),hi,i===si||i===ni?22:18,'center',700)}
    /* 시선 */ c.strokeStyle='rgba(255,159,10,.7)';c.lineWidth=3;c.beginPath();c.moveTo(ex,ey);c.lineTo(cx+Math.cos(sa)*(R-50),cy-Math.sin(sa)*(R-50));c.stroke();
    c.strokeStyle='rgba(100,210,255,.8)';c.beginPath();c.moveTo(ex,ey);c.lineTo(cx+Math.cos(ea)*(R-50),cy-Math.sin(ea)*(R-50));c.stroke();
    S.sun(c,cx,cy,46,t,{noProm:1});S.body(c,'ea',ex,ey,20,t,sa);
    ctx_t(c,'공전 방향',cx+Math.cos(ea+.6)*(r+60),cy-Math.sin(ea+.6)*(r+60),'#30D158',20,'center',700);
    /* 오른쪽 정보 */ var px=1100;c.fillStyle='rgba(28,28,30,.9)';c.beginPath();c.roundRect(px,20,560,600,20);c.fill();
    ctx_t(c,mName(M),px+30,74,'#fff',40,'left',800);
    ctx_t(c,'태양 쪽 별자리',px+30,136,'#FF9F0A',24,'left',700);ctx_t(c,ZN[si]+'자리 · 낮이라 안 보여요',px+30,176,'#fff',26,'left',600);
    ctx_t(c,'한밤중 남쪽 하늘',px+30,250,'#64D2FF',24,'left',700);var g=c.createLinearGradient(0,270,0,600);g.addColorStop(0,'#020617');g.addColorStop(1,'#0c1d3a');c.fillStyle=g;c.beginPath();c.roundRect(px+30,270,500,320,14);c.fill();
    zDraw(c,ni,px+280,420,110,'#9ad0ff',3);ctx_t(c,ZN[ni]+'자리',px+280,570,'#fff',30,'center',800);c.fillStyle='#0a0f0c';c.fillRect(px+30,580,500,10)});
  $('#obM').addEventListener('input',function(){M=+this.value%12;play=false;$('#obPlay').textContent='공전시키기';$('#obMo').textContent=mName(M);A.draw()});
  $('#obPlay').addEventListener('click',function(){play=!play;this.textContent=play?'멈추기':'공전시키기'});
})();
}catch(e){console.warn(e)}

try{
/* 6. 태양의 연주 운동: 위 = 지구에서 본 황도 띠(동쪽이 왼쪽), 아래 = 공전 */
(function(){var D2=Math.PI/180;var cv=$('#anCv');if(!cv)return;var d=0,play=false,acc=0,S=window.SA,W=1680,H=640;
  var A=anim('sc-ann',cv,W,H,function(c,t,dt){if(play){acc+=dt;if(acc>.12){acc=0;d++;if(d>=365){d=365;play=false;$('#anPlay').textContent='하루씩 넘기기'}}}
    c.clearRect(0,0,W,H);c.fillStyle='#000';c.fillRect(0,0,W,H);
    var lon=d/365.25*360,k=W/360*1.5,X=function(L){var x=W/2-(L-lon)*k;return x},sy=150;
    var g=c.createLinearGradient(0,20,0,280);g.addColorStop(0,'#020617');g.addColorStop(1,'#0c1d3a');c.fillStyle=g;c.fillRect(0,20,W,260);
    c.save();c.beginPath();c.rect(0,20,W,260);c.clip();
    for(var w=-1;w<=1;w++)for(var i=0;i<12;i++){var L=i*30+15+w*360,x=X(L);if(x<-120||x>W+120)continue;var dist=Math.abs(L-lon),vis=Math.min(1,Math.max(.12,(dist-15)/25));c.globalAlpha=vis;zDraw(c,i,x,sy,52,'#9ad0ff',2);ctx_t(c,ZN[i]+'자리',x,sy+95,'#d1d1d6',20,'center',700);c.globalAlpha=1}
    c.strokeStyle='rgba(255,214,10,.45)';c.setLineDash([10,8]);c.lineWidth=2;c.beginPath();c.moveTo(0,sy);c.lineTo(W,sy);c.stroke();c.setLineDash([]);
    /* 지나온 길 */ c.strokeStyle='#FF9F0A';c.lineWidth=5;c.beginPath();c.moveTo(X(0),sy);c.lineTo(X(lon),sy);c.stroke();
    S.glow(c,X(lon),sy,170,'rgba(255,220,150,.45)');S.sun(c,X(lon),sy,26,t,{noProm:1,noCorona:1});c.restore();
    ctx_t(c,'동',30,60,'#fff',26,'left',700);ctx_t(c,'서',W-30,60,'#fff',26,'right',700);ctx_t(c,'황도 : 태양이 지나가는 길',W-24,272,'#FFD60A',18,'right',700);
    ctx_t(c,'1월 1일부터 '+d+'일 → 태양이 '+Math.round(lon)+'° 이동',W/2,315,'#FF9F0A',28,'center',700);
    /* 아래: 공전 */ var cx=840,cy=480,r=110,R=150,ea=Math.PI+lon*D2+Math.PI;c.strokeStyle='rgba(100,210,255,.4)';c.lineWidth=2;c.beginPath();c.ellipse(cx,cy,r*2.2,r*.8,0,0,6.2832);c.stroke();
    var ex=cx+Math.cos(ea)*r*2.2,ey=cy-Math.sin(ea)*r*.8;S.sun(c,cx,cy,34,t,{noProm:1});c.strokeStyle='rgba(255,159,10,.7)';c.lineWidth=3;c.beginPath();c.moveTo(ex,ey);c.lineTo(cx+(cx-ex)*.9,cy+(cy-ey)*.9);c.stroke();S.body(c,'ea',ex,ey,14,t,Math.atan2(-(cy-ey),cx-ex));
    ctx_t(c,'지구 공전 (북극 위에서 본 모습)',cx,630,'#a1a1a6',20,'center',600);ctx_t(c,'지구가 하루에 약 1° 공전',cx+330,470,'#30D158',22,'left',700);ctx_t(c,'→ 태양이 별자리 사이를 하루에 약 1°',cx+330,505,'#FF9F0A',22,'left',700)});
  $('#anPlay').addEventListener('click',function(){if(play){play=false;this.textContent='하루씩 넘기기';return}if(d>=365)d=0;play=true;this.textContent='멈추기'});
  $('#anRe').addEventListener('click',function(){d=0;play=false;$('#anPlay').textContent='하루씩 넘기기';A.draw()});
})();
}catch(e){console.warn(e)}

try{
/* 6. 밤 9시 남쪽 하늘의 오리온자리 */
(function(){var cv=$('#dyCv');if(!cv)return;var W=1680,H=640,LAT=37.5*Math.PI/180,R=Math.PI/180,d=-45,play=false;
  var OR=[[5.92,7.41],[5.42,6.35],[5.53,-.3],[5.6,-1.2],[5.68,-1.94],[5.24,-8.2],[5.8,-9.67],[5.59,9.93]],OL=[[7,0],[7,1],[0,4],[1,2],[2,3],[3,4],[2,5],[4,6]];
  var BG=(function(){var q=window.SA.R(91),a=[];for(var i=0;i<450;i++)a.push([q()*24,Math.asin(2*q()-1)/R,.5+q()*q()*1.3]);[[6.75,-16.7,3],[4.6,16.5,2.5],[7.66,5.2,2.3],[7.76,28,2.2],[3.79,24.1,1.6]].forEach(function(s){a.push(s)});return a})();
  function aa(ra,de,lst){var H=(lst-ra)*15*R,D=de*R,sa=Math.sin(LAT)*Math.sin(D)+Math.cos(LAT)*Math.cos(D)*Math.cos(H);return[Math.asin(sa),Math.atan2(-Math.cos(D)*Math.sin(H),Math.sin(D)*Math.cos(LAT)-Math.cos(D)*Math.cos(H)*Math.sin(LAT))]}
  /* 남쪽을 보는 평사 투영 */ var h0=25*R,A0=Math.PI,dv=[Math.cos(h0)*Math.sin(A0),Math.cos(h0)*Math.cos(A0),Math.sin(h0)],rv=[Math.cos(A0),-Math.sin(A0),0],uv=[rv[1]*dv[2]-rv[2]*dv[1],rv[2]*dv[0]-rv[0]*dv[2],rv[0]*dv[1]-rv[1]*dv[0]];
  function P(al,az){var v=[Math.cos(al)*Math.sin(az),Math.cos(al)*Math.cos(az),Math.sin(al)],k=1+v[0]*dv[0]+v[1]*dv[1]+v[2]*dv[2];if(k<.15)return null;return[W/2+(v[0]*rv[0]+v[1]*rv[1]+v[2]*rv[2])/k*620,H*.66-(v[0]*uv[0]+v[1]*uv[1]+v[2]*uv[2])/k*620]}
  function lst(dd){return 3.7+dd*24/365.25}
  function dl(dd){var dt=new Date(2026,0,1+dd);return (dt.getMonth()+1)+'월 '+dt.getDate()+'일'}
  function orion(c,dd,col,lw,dot){var L=lst(dd),p=OR.map(function(s){var a=aa(s[0],s[1],L);return a[0]>0?P(a[0],a[1]):null});c.strokeStyle=col;c.lineWidth=lw;OL.forEach(function(e){var a=p[e[0]],b=p[e[1]];if(a&&b){c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}});if(dot)p.forEach(function(q,i){if(!q)return;c.fillStyle=i===0?'#ffb380':i===5?'#bcd4ff':'#fff';c.beginPath();c.arc(q[0],q[1],i===0||i===5?6:4,0,6.2832);c.fill()});return p}
  var A=anim('sc-day',cv,W,H,function(c,t,dt){if(play){d+=dt*12;if(d>=110){d=110;play=false;$('#dyPlay').textContent='날짜 넘기기'}$('#dyD').value=Math.round(d);$('#dyDo').textContent=dl(Math.round(d))}
    var dd=Math.round(d);c.clearRect(0,0,W,H);var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#020617');g.addColorStop(1,'#0c1d3a');c.fillStyle=g;c.fillRect(0,0,W,H);
    var L=lst(dd);BG.forEach(function(s){var a=aa(s[0],s[1],L);if(a[0]<0)return;var q=P(a[0],a[1]);if(!q)return;c.fillStyle='rgba(230,235,255,.8)';c.beginPath();c.arc(q[0],q[1],s[2]*1.2,0,6.2832);c.fill()});
    /* 지난 자리(30일 간격) */ for(var k=-60;k<dd-5;k+=30){var p=orion(c,k,'rgba(255,214,10,.28)',2,false);if(p[2]&&p[2][1]<300)ctx_t(c,dl(k),p[2][0],p[2][1]+80,'rgba(255,214,10,.7)',20,'center',700)}
    var q=orion(c,dd,'#9ad0ff',3,true);if(q[2])ctx_t(c,'오리온자리',q[2][0]+60,q[2][1]-90,'#fff',24,'left',800);
    c.fillStyle='#0a0f0c';c.beginPath();c.moveTo(0,H);for(var i=-80;i<=80;i+=2){var gp=P(0,(180+i)*R);if(gp)c.lineTo(gp[0],gp[1]+Math.sin(i*.4)*6)}c.lineTo(W,H);c.fill();
    [[90,'동'],[135,'남동'],[180,'남'],[225,'남서'],[270,'서']].forEach(function(dd2){var p=P(0,dd2[0]*R);if(p&&p[0]>20&&p[0]<W-20)ctx_t(c,dd2[1],p[0],Math.min(H-12,p[1]+40),'#d1d1d6',dd2[1].length>1?22:28,'center',700)});
    c.fillStyle='rgba(0,0,0,.55)';c.beginPath();c.roundRect(20,20,440,96,16);c.fill();ctx_t(c,dl(dd)+' · 밤 9시',40,62,'#fff',30,'left',800);ctx_t(c,'노란 선 = 30일 간격의 지난 자리',40,100,'#FFD60A',20,'left',700);
    if(!q[2])ctx_t(c,'밤 9시에는 이미 져서 보이지 않아요',W/2,200,'#FF9F0A',30,'center',800)});
  $('#dyD').addEventListener('input',function(){d=+this.value;play=false;$('#dyPlay').textContent='날짜 넘기기';$('#dyDo').textContent=dl(d);A.draw()});
  $('#dyPlay').addEventListener('click',function(){if(play){play=false;this.textContent='날짜 넘기기';return}if(d>=110)d=-60;play=true;this.textContent='멈추기'});
})();
}catch(e){console.warn(e)}

try{(function(){var sv=$('#qzSvg');if(!sv)return;var s='<rect width="1000" height="300" rx="16" fill="#0b1530"/>',cx=500,cy=150,R=128;
  for(var i=0;i<12;i++){var a=zAng(i),x=cx+Math.cos(a)*R*2.9,y=cy-Math.sin(a)*R;s+=TX(x,y+7,ZN[i],'#cfe0ff',20,'middle',700)}
  s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="200" ry="70" fill="none" stroke="#64D2FF" stroke-dasharray="6 6" opacity=".6"/><circle cx="'+cx+'" cy="'+cy+'" r="24" fill="#FFB340"/>'+TX(cx,cy+52,'태양','#FFD60A',18,'middle',700);
  var ea=zAng(0)+Math.PI,ex=cx+Math.cos(ea)*200,ey=cy-Math.sin(ea)*70;s+='<image href="../../assets/img/earth-globe.png" x="'+(ex-13)+'" y="'+(ey-13)+'" width="26" height="26"/><circle cx="'+ex+'" cy="'+ey+'" r="13" fill="none" stroke="#fff" stroke-width="2"/>'+TX(ex,ey-22,'지구','#64D2FF',20,'middle',700);
  sv.innerHTML=s})()}catch(e){console.warn(e)}

try{(function(){var sv=$('#qmSvg');if(!sv)return;var s='<rect width="1000" height="300" rx="16" fill="#0b1530"/>',k=78,cx=500;
  s+='<line x1="20" y1="150" x2="980" y2="150" stroke="#FFD60A" stroke-dasharray="8 8" opacity=".5"/>'+TX(30,40,'동','#fff',22,'start',700)+TX(970,40,'서','#fff',22,'end',700);
  for(var i=1;i<=10;i++){var x=cx+(3-i)*k*1.3+0*k;if(x<40||x>960)continue;s+=TX(x,205,ZN[i]+'자리','#cfe0ff',20,'middle',700)}
  s+='<circle cx="'+(cx)+'" cy="150" r="26" fill="#FFB340"/>'+TX(cx,105,'오늘의 태양','#FFD60A',20,'middle',700);
  sv.innerHTML=s})()}catch(e){console.warn(e)}

/* ---------- 정리 카드 모션 ---------- */
END=[
 function(c,w,h,t){var S=window.SA;endBg(c,w,h);S.stars(c,w,h,t,40,241,0);var cx=w/2,cy=h/2-6,a=t*.6,ex=cx+Math.cos(a)*170,ey=cy-Math.sin(a)*90;
   c.strokeStyle='rgba(100,210,255,.4)';c.setLineDash([5,6]);c.beginPath();c.ellipse(cx,cy,170,90,0,0,6.2832);c.stroke();c.setLineDash([]);S.sun(c,cx,cy,30,t,{noProm:1});S.body(c,'ea',ex,ey,13,t,Math.atan2(-(cy-ey),cx-ex));
   ctx_ar(c,cx+Math.cos(a+.15)*170,cy-Math.sin(a+.15)*90,cx+Math.cos(a+.3)*170,cy-Math.sin(a+.3)*90,'#30D158',4);ctx_t(c,'1년에 한 바퀴 · 하루 약 1°',cx,h-12,'#30D158',20,'center',700)},
 function(c,w,h,t){endBg(c,w,h,'#020617');var d=(t*20)%365,lon=d/365.25*360,k=w/150,sy=120;
   for(var ww=-1;ww<=1;ww++)for(var i=0;i<12;i++){var L=i*30+15+ww*360,x=w/2-(L-lon)*k;if(x<-60||x>w+60)continue;c.globalAlpha=Math.min(1,Math.max(.15,(Math.abs(L-lon)-10)/20));zDraw(c,i,x,sy,34,'#9ad0ff',2);ctx_t(c,ZN[i],x,sy+62,'#d1d1d6',17,'center',700);c.globalAlpha=1}
   window.SA.glow(c,w/2,sy,70,'rgba(255,220,150,.5)');c.fillStyle='#FFD27A';c.beginPath();c.arc(w/2,sy,14,0,6.2832);c.fill();ctx_t(c,'동',16,30,'#fff',20,'left',700);ctx_t(c,'서',w-16,30,'#fff',20,'right',700);
   ctx_ar(c,w/2+60,250,w/2-60,250,'#FF9F0A',4);ctx_t(c,'태양이 별자리 사이를 서 → 동',w/2,h-12,'#FF9F0A',19,'center',700)},
 function(c,w,h,t){var S=window.SA;endBg(c,w,h);var cx=150,cy=h/2,M=(t*.5)%12,sa=Math.PI+M*Math.PI/6,ea=sa+Math.PI,ex=cx+Math.cos(ea)*55,ey=cy-Math.sin(ea)*55,ni=(Math.floor(M)+6)%12;
   for(var i=0;i<12;i++){var a=Math.PI+(i+.5)*Math.PI/6;ctx_t(c,ZN[i],cx+Math.cos(a)*118,cy-Math.sin(a)*118+6,i===ni?'#64D2FF':'rgba(200,200,210,.45)',i===ni?17:14,'center',700)}
   S.sun(c,cx,cy,16,t,{noProm:1,noCorona:1});c.strokeStyle='rgba(100,210,255,.8)';c.lineWidth=2;c.beginPath();c.moveTo(ex,ey);c.lineTo(cx+Math.cos(ea)*100,cy-Math.sin(ea)*100);c.stroke();S.body(c,'ea',ex,ey,8,t,sa);
   var g=c.createLinearGradient(0,40,0,250);g.addColorStop(0,'#020617');g.addColorStop(1,'#0c1d3a');c.fillStyle=g;c.beginPath();c.roundRect(290,40,165,210,12);c.fill();zDraw(c,ni,372,130,55,'#9ad0ff',2);ctx_t(c,ZN[ni]+'자리',372,232,'#fff',20,'center',800);ctx_t(c,'한밤중 남쪽 하늘',372,28,'#64D2FF',16,'center',700);ctx_t(c,mName(M),16,30,'#fff',22,'left',800)}];
