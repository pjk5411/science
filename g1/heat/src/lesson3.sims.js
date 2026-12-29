/* ============================================================
   열 3차시 · 전도
   - 열화상 막대: 1차원 열전도 식 ∂T/∂t = α ∂²T/∂x² − β(T−20) (β: 공기로 빠져나가는 열)
     실제 값 α(m²/s) 구리 1.16e-4, 철 2.26e-5, 유리 4.8e-7 · 막대 지름 6 mm, 길이 30 cm
   - 같은 온도인데 다른 느낌: 맞닿은 면 온도 Tc = (e피부·33 + e물체·T)/(e피부 + e물체)
     e = √(kρc) (열침투율, W·s½/m²·K) 피부 약 1000
   ============================================================ */
/* e = √(열전도율 × 밀도 × 비열) · 값(k W/mK, ρ kg/m³, c J/kgK): 스티로폼(0.033,30,1300) 나무(소나무 0.12,500,1600)
   플라스틱(PVC 0.19,1380,900) 유리(1.0,2500,840) 대리석(2.8,2700,880) 철(80,7870,450) 알루미늄(237,2700,900) 구리(400,8960,385) · 피부 약 1000 */
var EFF={'스티로폼':36,'나무':310,'플라스틱':490,'유리':1450,'대리석':2580,'철':16800,'알루미늄':24000,'구리':37200};
var MATC={'스티로폼':'#e8e8ea','나무':'#b07a45','플라스틱':'#4f8fd6','유리':'#9fd6e0','대리석':'#cfcac2','철':'#8a8f96','알루미늄':'#c4c9cf','구리':'#c87533'};

function fireSVG(x,y,s){s=s||1;var o='';o+='<path d="M'+(x-90*s)+' '+y+' l'+(180*s)+' 0" stroke="#6b4a2b" stroke-width="'+(26*s)+'" stroke-linecap="round"/>';
  o+='<path d="M'+(x-80*s)+' '+(y-14*s)+' l'+(160*s)+' '+(28*s)+'" stroke="#5a3d22" stroke-width="'+(22*s)+'" stroke-linecap="round"/>';
  o+='<path d="M'+x+' '+(y-200*s)+' C'+(x+70*s)+' '+(y-120*s)+' '+(x+80*s)+' '+(y-40*s)+' '+x+' '+(y-14*s)+' C'+(x-80*s)+' '+(y-40*s)+' '+(x-60*s)+' '+(y-120*s)+' '+x+' '+(y-200*s)+'Z" fill="#FF6A3D"/>';
  o+='<path d="M'+x+' '+(y-130*s)+' C'+(x+40*s)+' '+(y-80*s)+' '+(x+40*s)+' '+(y-30*s)+' '+x+' '+(y-16*s)+' C'+(x-40*s)+' '+(y-30*s)+' '+(x-34*s)+' '+(y-80*s)+' '+x+' '+(y-130*s)+'Z" fill="#FFD60A"/>';return o}





try{
/* 3. 전도 입자 모형 */
(function(){var cv=$('#chCv');if(!cv)return;
  var W=1680,H=560,c=hiDPI(cv,W,H),NC=24,NR=4,sp=62,x0=110,y0=150,T=[],on=false,run=false,rf=0,t=0,EX=12,tr=false,trail=[];
  var P=[];for(var r=0;r<NR;r++)for(var j=0;j<NC;j++)P.push([j,r,Math.random()*6.3,Math.random()*6.3,8+Math.random()*5,9+Math.random()*5]);
  function reset(){T=[];for(var j=0;j<NC;j++)T.push(20);on=false;$('#chHeat').textContent='불 켜기';trail=[]}
  function amp(Tc){return 3*(1+EX*(Math.sqrt((Tc+273.15)/293.15)-1))}
  function draw(){c.clearRect(0,0,W,H);
    c.fillStyle='#2c2c2e';c.beginPath();c.roundRect(x0-50,y0-50,NC*sp+40,NR*sp+40,24);c.fill();
    P.forEach(function(p,i){var Tj=T[p[0]],A=amp(Tj),x=x0+p[0]*sp+A*Math.sin(p[4]*t+p[2]),y=y0+p[1]*sp+A*Math.cos(p[5]*t+p[3]);
      var isT=tr&&p[0]===12&&p[1]===1;if(isT){trail.push([x,y]);if(trail.length>90)trail.shift()}
      c.fillStyle=isT?'#FFD60A':tCol2(Tj,20,300);c.beginPath();c.arc(x,y,22,0,6.2832);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(x-7,y-7,7,0,6.2832);c.fill()});
    if(tr&&trail.length>1){c.strokeStyle='#FFD60A';c.lineWidth=2;c.beginPath();trail.forEach(function(q,i){i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.stroke()}
    /* 온도 띠 */
    for(var j=0;j<NC;j++){c.fillStyle=irColor((T[j]-20)/280);c.fillRect(x0-sp/2+j*sp,y0+NR*sp+10,sp,40)}
    c.fillStyle='#a1a1a6';c.font='600 22px Pretendard Variable, system-ui';c.textAlign='left';c.fillText('온도 (열화상 색)',x0-30,y0+NR*sp+80);
    c.textAlign='right';c.fillText('왼쪽 끝 '+Math.round(T[0])+' ℃   ·   오른쪽 끝 '+Math.round(T[NC-1])+' ℃',x0+NC*sp-40,y0+NR*sp+80);
    if(on){c.save();c.translate(x0-90,y0+NR*sp/2+60);c.scale(.55,.55);c.fillStyle='#FF6A3D';c.beginPath();c.moveTo(0,-200);c.bezierCurveTo(70,-120,80,-40,0,-14);c.bezierCurveTo(-80,-40,-60,-120,0,-200);c.fill();c.fillStyle='#FFD60A';c.beginPath();c.moveTo(0,-130);c.bezierCurveTo(40,-80,40,-30,0,-16);c.bezierCurveTo(-40,-30,-34,-80,0,-130);c.fill();c.restore()}}
  function loop(tt){var last=loop.l||tt,dt=Math.min(.05,(tt-last)/1000);loop.l=tt;if(!run)return;t+=dt;
    for(var s=0;s<8;s++){var h=dt/8,N=T.slice();for(var j=0;j<NC;j++){var L=j?T[j-1]:T[j],R=j<NC-1?T[j+1]:T[j];N[j]=T[j]+h*(9*(L-2*T[j]+R)-0.02*(T[j]-20))}
      if(on)N[0]+=h*(300-N[0])*3;T=N}
    draw();rf=requestAnimationFrame(loop)}
  $('#chHeat').addEventListener('click',function(){on=!on;this.textContent=on?'불 끄기':'불 켜기'});
  $('#chRe').addEventListener('click',reset);
  $('#chTrace').addEventListener('click',function(){tr=!tr;this.classList.toggle('on',tr);trail=[]});
  reset();draw();
  reg('sc-chain',{enter:function(){if(!run){run=true;loop.l=0;rf=requestAnimationFrame(loop)}},leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}

try{
/* 3. 열화상 카메라 · 세 막대 */
(function(){var cv=$('#irCv');if(!cv)return;
  var W=1140,H=760,c=hiDPI(cv,W,H),N=60,dx=0.3/N,SPEED=30,TH=250,t=0,run=false,on=false,rf=0;
  var R=[{n:'구리',a:1.16e-4,b:.0029},{n:'철',a:2.26e-5,b:.0028},{n:'유리',a:4.8e-7,b:.0048}];
  function reset(){R.forEach(function(r){r.T=new Float64Array(N);r.T.fill(20)});t=0;on=false;draw()}
  function step(h){R.forEach(function(r){var T=r.T,M=new Float64Array(N),k=r.a*h/(dx*dx);
    for(var i=0;i<N;i++){var L=i?T[i-1]:T[i],Rr=i<N-1?T[i+1]:T[i];M[i]=T[i]+k*(L-2*T[i]+Rr)-h*r.b*(T[i]-20)}
    if(on)M[0]=TH;r.T=M})}
  function at(r,cm){var f=cm/30*(N-1),i=Math.floor(f),u=f-i;return r.T[i]*(1-u)+r.T[Math.min(N-1,i+1)]*u}
  function draw(){c.fillStyle='#000';c.fillRect(0,0,W,H);
    var X0=170,L=900;
    R.forEach(function(r,k){var y=140+k*200;
      for(var i=0;i<N;i++){c.fillStyle=irColor((r.T[i]-15)/(160-15));c.fillRect(X0+i*L/N,y,L/N+1,44)}
      c.fillStyle='#f5f5f7';c.font='700 34px Pretendard Variable, system-ui';c.textAlign='right';c.fillText(r.n,X0-30,y+34)});
    c.fillStyle=on?'#FF453A':'#3a3a3c';c.fillRect(X0-24,110,24,520);
    c.fillStyle='#a1a1a6';c.font='600 22px Pretendard Variable, system-ui';c.textAlign='center';c.fillText(on?'가열 장치 (켜짐)':'가열 장치',X0-12,670);
    for(var cm=0;cm<=30;cm+=10){var x=X0+cm/30*L;c.fillText(cm+' cm',x,720);c.fillRect(x-1,690,2,10)}
    /* 색 막대 */
    for(var j=0;j<200;j++){c.fillStyle=irColor(j/199);c.fillRect(X0+250+j*2,40,2,26)}
    c.textAlign='right';c.fillText('낮음',X0+240,62);c.textAlign='left';c.fillText('높음',X0+660,62);
    var m=Math.floor(t/60),s=Math.floor(t%60);$('#irClock').textContent=m+'분 '+s+'초';
    $('#irRead').innerHTML='끝에서 10 cm 온도<br>'+R.map(function(r){return r.n+' <b>'+at(r,10).toFixed(0)+' ℃</b>'}).join('<br>')}
  function loop(tt){var last=loop.l||tt,dt=Math.min(.05,(tt-last)/1000);loop.l=tt;if(!run)return;
    var sim=dt*SPEED,n=Math.ceil(sim/.08);for(var k=0;k<n;k++)step(sim/n);t+=sim;draw();if(t<600)rf=requestAnimationFrame(loop);else run=false}
  $('#irGo').addEventListener('click',function(){reset();on=true;run=true;loop.l=0;rf=requestAnimationFrame(loop)});
  $('#irRe').addEventListener('click',function(){run=false;cancelAnimationFrame(rf);reset()});
  reset();
  reg('sc-ir',{leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}





try{(function(){var sv=$('#qrSvg');if(!sv)return;var s='<defs>';
  [['A',.45],['B',.85],['C',.12]].forEach(function(r){s+='<linearGradient id="gr'+r[0]+'" x1="0" x2="1">';for(var k=0;k<=10;k++){var x=k/10,f=Math.max(0,1-x/r[1]);s+='<stop offset="'+x+'" stop-color="'+irColor(f*f*.95+.03)+'"/>'}s+='</linearGradient>'});s+='</defs>';
  s+='<rect x="0" y="0" width="1000" height="240" rx="16" fill="#000"/>';
  [['A',.45],['B',.85],['C',.12]].forEach(function(r,i){var y=25+i*72;s+='<rect x="150" y="'+y+'" width="800" height="40" fill="url(#gr'+r[0]+')"/>'+TX(110,y+32,r[0],'#f5f5f7',36)});
  s+='<rect x="130" y="15" width="14" height="210" fill="#FF453A"/>';sv.innerHTML=s})()}catch(e){console.warn(e)}

try{
/* 3. 모닥불에서 열이 가는 길 셋 · 확대 모션 */
(function(){var cv=$('#fireCv');if(!cv)return;
  var W=1100,H=790,c=hiDPI(cv,W,H),mode='',t=0,run=false,rf=0,FX=470,GY=720;
  var rodT=[],NR=14;function rodReset(){rodT=[];for(var i=0;i<NR;i++)rodT.push(20)}rodReset();
  var Fl=new Fluid(36,30,{T0:20,buoy:.05,kappa:.05});Fl.heat=[[13,22,28,29,95,1.2],[1,34,0,0,40,.04]];Fl.seed(150);
  /* 모닥불 옆에 앉은 학생 PNG (student-sit.png, 불 쪽=오른쪽을 보도록 좌우 반전). 엉덩이 밑면을 바닥 GY에 맞춤 */
  var FIRE_SIT=new Image();FIRE_SIT.src='../../assets/img/student-sit.png';
  function scene(){c.clearRect(0,0,W,H);var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b0f1a');g.addColorStop(1,'#1c1c22');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.fillStyle='#2c2c2e';c.fillRect(0,GY,W,H-GY);
    /* 삼발이와 주전자 */
    c.strokeStyle='#6e6e73';c.lineWidth=8;c.beginPath();c.moveTo(380,GY);c.lineTo(420,470);c.moveTo(560,GY);c.lineTo(520,470);c.stroke();
    c.fillStyle='#8a8f96';c.beginPath();c.moveTo(395,470);c.lineTo(545,470);c.quadraticCurveTo(565,370,470,350);c.quadraticCurveTo(375,370,395,470);c.fill();
    c.strokeStyle='#8a8f96';c.lineWidth=14;c.beginPath();c.moveTo(540,405);c.lineTo(600,365);c.stroke();c.lineWidth=8;c.beginPath();c.arc(470,345,45,Math.PI*1.1,Math.PI*1.9);c.stroke();
    steam(c,600,350,t,2,'rgba(255,255,255,.3)');
    /* 장작 · 불 */
    rr(c,FX-110,GY-30,220,30,15,'#5a3d22');flame(c,FX-30,GY-20,.55,t,1);flame(c,FX+30,GY-20,.5,t,2);flame(c,FX,GY-25,.7,t,0);
    /* 쇠막대 · 손 */
    c.strokeStyle='#9aa0a6';c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(FX+40,GY-40);c.lineTo(900,560);c.stroke();
    rr(c,880,535,70,46,20,'#e0a66b');rr(c,940,520,120,70,20,'#5e5ce6');
    if(FIRE_SIT.complete&&FIRE_SIT.naturalWidth){var ss=.46,ww=416*ss,hh=560*ss;c.save();c.translate(150,GY);c.scale(-1,1);c.drawImage(FIRE_SIT,-332*ss,-522*ss,ww,hh);c.restore()}
    /* 아직 안 눌러 본 곳에 깜빡이는 표시 + 안내 (그림을 직접 눌러도 됨) */
    var seen={};$$('#sc-fire [data-f3]').forEach(function(b){if(b.classList.contains('seen'))seen[b.dataset.f3]=1});
    [['rod',800,585,'#FF9F0A','①'],['pot',470,400,'#30D158','②'],['ray',164,594,'#FFD60A','③']].forEach(function(m){if(seen[m[0]]||mode===m[0])return;var ph=(t*.6)%1;
      c.strokeStyle=m[3];c.globalAlpha=.85*(1-ph);c.lineWidth=4;c.beginPath();c.arc(m[1],m[2],34+ph*30,0,6.2832);c.stroke();c.globalAlpha=1;
      dot(c,m[1],m[2],22,'rgba(20,20,24,.85)');label(c,m[4],m[1],m[2]+10,m[3],28)});
    if(!seen.rod||!seen.pot||!seen.ray)tag(c,'그림 속 ①②③이나 오른쪽 단추를 눌러 보세요',W/2,768,'#f5f5f7',26);
    if(mode==='ray'){for(var k=-2;k<=2;k++)emWave(c,FX-60,GY-90+k*22,230,GY-190+k*30,t,'#FFD60A',8,36,.9);label(c,'복사',330,GY-250,'#FFD60A',34)}
    if(mode==='rod'||mode==='pot'){var ox=mode==='rod'?760:470,oy=mode==='rod'?620:420,zx=820,zy=230,R=200;
      c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=3;c.beginPath();c.moveTo(ox,oy);c.lineTo(zx-R*.7,zy+R*.7);c.moveTo(ox,oy);c.lineTo(zx+R*.3,zy+R*.95);c.stroke();
      c.save();c.beginPath();c.arc(zx,zy,R,0,6.2832);c.clip();c.fillStyle='#101014';c.fillRect(zx-R,zy-R,2*R,2*R);
      if(mode==='rod'){for(var r=0;r<4;r++)for(var i=0;i<NR;i++){var T=rodT[i],A=2+10*(T-20)/280,x=zx-R+20+i*27+A*Math.sin(t*14+i*1.7+r),y=zy-60+r*40+A*Math.cos(t*12+i+r*2);dot(c,x,y,11,tCol2(T,20,300))}
        label(c,'불 쪽',zx-R+60,zy+110,'#FF9F0A',22);label(c,'손잡이 쪽',zx+R-80,zy+110,'#a1a1a6',22)}
      else{var CW=2*R/36,CH=2*R/30;for(var j=0;j<30;j++)for(var i2=0;i2<36;i2++){c.fillStyle=tColor(Fl.T[j*36+i2],20,95);c.globalAlpha=.35;c.fillRect(zx-R+i2*CW,zy-R+j*CH,CW+.5,CH+.5)}c.globalAlpha=1;
        Fl.tr.forEach(function(q){dot(c,zx-R+q[0]*CW,zy-R+q[1]*CH,5,tCol2(Fl.samp(Fl.T,q[0],q[1]),20,70))})}
      c.restore();c.strokeStyle='#d2d2d7';c.lineWidth=6;c.beginPath();c.arc(zx,zy,R,0,6.2832);c.stroke();label(c,mode==='rod'?'쇠막대 속 (확대)':'주전자 속 물 (확대)',zx,zy+R+36,'#f5f5f7',26)}}
  function loop(ts){var last=loop.l||ts,dt=Math.min(.05,(ts-last)/1000);loop.l=ts;if(!run)return;t+=dt;
    if(mode==='rod')for(var k=0;k<6;k++){var h=dt/6,N=rodT.slice();for(var i=0;i<NR;i++){var L=i?rodT[i-1]:300,R2=i<NR-1?rodT[i+1]:rodT[i];N[i]=rodT[i]+h*(3*(L-2*rodT[i]+R2)-.03*(rodT[i]-20))}rodT=N}
    if(mode==='pot')Fl.step(.35);
    scene();rf=requestAnimationFrame(loop)}
  /* 그림 속 쇠막대·주전자·사람을 눌러도 같은 단추가 눌림 */
  cv.addEventListener('click',function(e){var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H,k='';
    if(x>560&&x<1080&&y>500&&y<700)k='rod';else if(x>380&&x<640&&y>280&&y<560)k='pot';else if(x>40&&x<300&&y>460&&y<730)k='ray';
    if(k){var b=$('#sc-fire [data-f3="'+k+'"]');if(b)b.click()}});
  $$('#sc-fire [data-f3]').forEach(function(b){b.addEventListener('click',function(){mode=b.dataset.f3;b.classList.add('seen');$$('#sc-fire [data-f3]').forEach(function(x){x.classList.toggle('sel',x===b)});var h=$('#sc-fire .pickhint');if(h)h.style.display='none';if(mode==='rod')rodReset()})});
  reg('sc-fire',{enter:function(){run=true;loop.l=0;rf=requestAnimationFrame(loop)},leave:function(){run=false;cancelAnimationFrame(rf)}});
  scene();
})();
}catch(e){console.warn(e)}

try{
/* 검지로 누르는 손 PNG (hand-touch-down.png) */
var HTD_IMG=new Image();HTD_IMG.src='../../assets/img/hand-touch-down.png';
function finger(c,x,tip,Tt){
  if(HTD_IMG.complete&&HTD_IMG.naturalWidth){var Hh=360,Ww=Hh*HTD_IMG.naturalWidth/HTD_IMG.naturalHeight,ox=x-HTD_IMG.naturalWidth*.294*(Hh/HTD_IMG.naturalHeight);c.drawImage(HTD_IMG,ox,tip+5-Hh,Ww,Hh);
    if(Tt!=null){var gt=c.createLinearGradient(0,tip-70,0,tip);gt.addColorStop(0,'rgba(0,0,0,0)');gt.addColorStop(1,tCol2(Tt,15,33).replace('rgb','rgba').replace(')',',.5)'));c.fillStyle=gt;c.beginPath();c.roundRect(x-16,tip-66,32,68,[0,0,16,16]);c.fill()}
    return}
  /* 손: 소매 → 손등 → 굽힌 세 손가락 → 엄지 → 아래로 뻗은 검지가 한 덩어리로 이어지게, 같은 피부색 하나로 칠함 */
  var sk='#e7b48a',sh='rgba(150,85,45,.28)';
  c.fillStyle='#5e5ce6';c.beginPath();c.moveTo(x+120,tip-330);c.lineTo(x+215,tip-372);c.lineTo(x+252,tip-282);c.lineTo(x+170,tip-240);c.closePath();c.fill();
  c.fillStyle=sk;c.beginPath();
  c.moveTo(x-27,tip-14);                         /* 검지 끝 왼쪽 */
  c.lineTo(x-27,tip-180);                        /* 검지 왼쪽 옆선 */
  c.quadraticCurveTo(x-48,tip-232,x-38,tip-270); /* 엄지 쪽 손바닥 */
  c.quadraticCurveTo(x-20,tip-330,x+60,tip-338); /* 손등 위 */
  c.quadraticCurveTo(x+150,tip-345,x+190,tip-280); /* 손목 쪽 */
  c.quadraticCurveTo(x+205,tip-235,x+175,tip-200); /* 굽힌 손가락 바깥 */
  c.quadraticCurveTo(x+150,tip-168,x+110,tip-170);
  c.quadraticCurveTo(x+60,tip-170,x+38,tip-185); /* 굽힌 손가락 아래 → 검지 오른쪽 */
  c.quadraticCurveTo(x+27,tip-190,x+27,tip-170);
  c.lineTo(x+27,tip-14);
  c.quadraticCurveTo(x+27,tip+2,x,tip+2);c.quadraticCurveTo(x-27,tip+2,x-27,tip-14);
  c.closePath();c.fill();
  /* 굽힌 손가락 사이 경계 (가는 선 두 개) */
  c.strokeStyle=sh;c.lineWidth=2.5;c.lineCap='round';
  [[x+75,tip-178,x+82,tip-215],[x+120,tip-172,x+130,tip-212],[x+160,tip-185,x+172,tip-222]].forEach(function(l){c.beginPath();c.moveTo(l[0],l[1]);c.lineTo(l[2],l[3]);c.stroke()});
  /* 엄지: 검지 옆에 붙어 있는 모습 */
  c.save();c.translate(x-26,tip-238);c.rotate(.28);c.fillStyle='#dca57b';c.beginPath();c.roundRect(-16,-46,32,92,16);c.fill();c.strokeStyle=sh;c.lineWidth=2;c.stroke();c.restore();
  /* 검지 마디 주름 한 개, 손톱 (단정하게) */
  c.strokeStyle=sh;c.lineWidth=2;c.beginPath();c.moveTo(x-14,tip-96);c.quadraticCurveTo(x,tip-92,x+14,tip-96);c.stroke();
  c.fillStyle='rgba(255,236,224,.75)';c.beginPath();c.roundRect(x+6,tip-46,16,34,[6,6,8,8]);c.fill();
  /* 손가락 끝 온도: 열이 빠져나갈수록 끝부분 색이 차가워짐 */
  if(Tt!=null){var g=c.createLinearGradient(0,tip-90,0,tip);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,tCol2(Tt,15,33).replace('rgb','rgba').replace(')',',.55)'));
    c.fillStyle=g;c.beginPath();c.roundRect(x-27,tip-90,54,92,[0,0,27,27]);c.fill()}}
/* 3. 같은 온도인데 다른 느낌 · 한 개씩 골라 표에 쌓기
   물체 속은 규칙적으로 늘어선 입자(격자). 손가락이 닿은 면에서 2차원 전도 계산으로 열이 퍼지고,
   물질마다 열이 퍼지는 빠르기(DIF)와 손의 열이 빠져나가는 빠르기(q)가 달라 손가락 끝 온도가 다르게 내려감 */
(function(){var cv=$('#feelCv');if(!cv)return;
  var W=860,H=700,c=hiDPI(cv,W,H),sel='',TS=33,TO=15,ES=1000,t=0,run=false,rf=0,done={},shown=33,tTouch=0;
  /* 열이 물체 속으로 퍼지는 빠르기(격자 단위/초) · 실제 열확산도 크기 순서를 따름 */
  var DIF={'스티로폼':.25,'나무':.3,'플라스틱':.3,'유리':.7,'대리석':1.4,'철':5,'알루미늄':9,'구리':11};
  var OX=80,OY=420,OW=560,OH=170,NC=15,NR=5,GX=OW/NC,GY=OH/NR,FX=360,G=[],ph=[],waves=[],wAcc=0;
  for(var r=0;r<NR;r++){G[r]=[];ph[r]=[];for(var k=0;k<NC;k++){G[r][k]=TO;ph[r][k]=[Math.random()*6.3,Math.random()*6.3,7+Math.random()*3]}}
  function resetG(){for(var r=0;r<NR;r++)for(var k=0;k<NC;k++)G[r][k]=TO;waves=[];wAcc=0}
  function cx(k){return OX+GX*(k+.5)} function cy(r){return OY+GY*(r+.5)}
  var c0=Math.floor((FX-OX)/GX);
  function step(dt,Tcont){var a=DIF[sel]||1,sub=Math.max(1,Math.ceil(a*dt/.2)),h=dt/sub;
    for(var s=0;s<sub;s++){var N=[];for(var r=0;r<NR;r++){N[r]=[];for(var k=0;k<NC;k++){var T=G[r][k],
        u=r?G[r-1][k]:T,d=r<NR-1?G[r+1][k]:T,l=k?G[r][k-1]:T,rr2=k<NC-1?G[r][k+1]:T;
        N[r][k]=T+a*h*(u+d+l+rr2-4*T)-h*.04*(T-TO)}}
      N[0][c0]=Tcont;G=N}}
  var pk=$('#feelPick');Object.keys(EFF).forEach(function(m){var b=document.createElement('button');b.className='btn ghost';b.textContent=m;b.dataset.m=m;pk.appendChild(b);
    b.addEventListener('click',function(){sel=m;t=0;tTouch=0;shown=33;resetG();$$('#feelPick .btn').forEach(function(x){x.classList.toggle('sel',x===b)});
      if(!done[m]){done[m]=1;var e=EFF[m],Tc=(ES*TS+e*TO)/(ES+e),q=ES*e/(ES+e),row=document.createElement('tr');row.innerHTML='<td>'+m+'</td><td><b style="color:'+(Tc<22?'#64D2FF':'#FFB36B')+'">'+Tc.toFixed(1)+' ℃</b></td><td><div class="vbar" style="margin:0"><b style="background:#FFD60A;width:'+Math.max(3,Math.min(100,q/1000*100))+'%"></b></div></td>';row.dataset.tc=Tc;row.dataset.m=m;
        var tb=$('#feelTb tbody');tb.appendChild(row);[].slice.call(tb.children).sort(function(a,b){return b.dataset.tc-a.dataset.tc}).forEach(function(r){tb.appendChild(r)})}
      [].slice.call($('#feelTb tbody').children).forEach(function(r){r.classList.toggle('on',r.dataset.m===m)})})});
  function amp(T){return 1.2+7*Math.max(0,(T-TO)/(TS-TO))}
  function draw(){c.clearRect(0,0,W,H);if(!sel){label(c,'위에서 물체를 하나 눌러 보세요',W/2,H/2,'#a1a1a6',30);return}
    var e=EFF[sel],Tc=(ES*TS+e*TO)/(ES+e),q=ES*e/(ES+e);
    /* 물체 판 + 속의 규칙적인 입자 */
    c.globalAlpha=.45;rr(c,OX,OY,OW,OH,20,MATC[sel]);c.globalAlpha=1;
    c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2;c.beginPath();c.roundRect(OX,OY,OW,OH,20);c.stroke();
    for(var r=0;r<NR;r++)for(var k=0;k<NC;k++){var T=G[r][k],p=ph[r][k],bo=0;
      /* 물결이 지나가는 입자는 잠깐 더 크게 흔들림 (운동이 옆 입자로 전달) */
      waves.forEach(function(w){var R=w.a*w.v,dx=(cx(k)-FX),dy=(cy(r)-OY)/.6,dd=Math.sqrt(dx*dx+dy*dy);if(Math.abs(dd-R)<22)bo+=5*Math.max(0,1-w.a/w.life)});
      var A=amp(T)+bo;
      dot(c,cx(k)+A*Math.sin(t*p[2]+p[0]),cy(r)+A*Math.cos(t*(p[2]+1)+p[1]),11,tCol2(T,TO,TS))}
    /* 접촉면에서 물체 속으로 퍼지는 열의 물결: 열이 빨리 빠져나갈수록(q가 클수록) 자주, 넓게 */
    c.save();c.beginPath();c.rect(OX,OY,OW,OH);c.clip();
    waves.forEach(function(w){var R=w.a*w.v,al=Math.max(0,1-w.a/w.life);c.strokeStyle='rgba(255,170,90,'+(.75*al)+')';c.lineWidth=4;c.beginPath();c.ellipse(FX,OY,R,R*.6,0,0,Math.PI);c.stroke()});
    c.restore();
    finger(c,FX,OY,shown);
    /* 손가락 끝 온도 수치 */
    var col=shown<22?'#64D2FF':shown<28?'#FFD60A':'#FFB36B';
    c.fillStyle='rgba(20,20,24,.8)';c.beginPath();c.roundRect(FX-250,OY-150,190,84,14);c.fill();
    label(c,'손가락 끝',FX-155,OY-118,'#a1a1a6',20);label(c,shown.toFixed(1)+' ℃',FX-155,OY-80,col,34);
    label(c,'닿은 지 '+tTouch.toFixed(1)+' 초',FX-155,OY-170,'#8e8e93',18);
    /* 온도계: 손가락 끝이 느끼는 온도와 같은 값 */
    thermoC(c,740,140,380,(shown-10)/25,shown<22?'#64D2FF':'#FF453A');for(var TT=10;TT<=35;TT+=5){var y=140+380-(380-8)*(TT-10)/25;label(c,TT+'',790,y+8,'#a1a1a6',20,'left')}
    label(c,'손이 느끼는 온도',740,100,'#a1a1a6',24);label(c,shown.toFixed(1)+' ℃',740,70,col,40);
    var spread=DIF[sel]>=4;
    label(c,spread?'열이 물체 전체로 빨리 퍼져서 닿은 곳이 계속 차가워요':'열이 잘 퍼지지 않아 닿은 곳만 따뜻해져요',OX+OW/2,OY+OH+48,spread?'#64D2FF':'#FFB36B',23);
    label(c,sel+' 15 ℃',OX+OW/2,OY+OH+84,'#a1a1a6',22)}
  function loop(ts){var last=loop.l||ts,dt=Math.min(.05,(ts-last)/1000);loop.l=ts;if(!run)return;t+=dt;
    if(sel){var e=EFF[sel],Tc=(ES*TS+e*TO)/(ES+e),q=ES*e/(ES+e),kq=.35+3*q/1000;tTouch+=dt;
      shown+=(Tc-shown)*(1-Math.exp(-kq*dt));step(dt,shown);
      wAcc+=dt*(.6+3.4*q/1000);while(wAcc>=1){wAcc-=1;waves.push({a:0,v:60+260*q/1000,life:1.6})}
      waves.forEach(function(w){w.a+=dt});waves=waves.filter(function(w){return w.a<w.life})}
    draw();rf=requestAnimationFrame(loop)}
  reg('sc-feel',{enter:function(){run=true;loop.l=0;rf=requestAnimationFrame(loop)},leave:function(){run=false;cancelAnimationFrame(rf)}});draw();
})();
}catch(e){console.warn(e)}

try{
/* 3. 생활 속 전도 · 실제 상황 그림 위에서, 물체 속 입자(점)가 뜨거운 쪽부터 차례로 흔들리며 색이 변함
   점의 색 = 온도(파랑 → 빨강), 흔들림 = 입자 운동. 전달 빠르기: 금속 1, 플라스틱·나무·감자 0.03~0.05 (실제 열확산 비 근사) */
(function(){var p=$('#useCPick');if(!p)return;var W=1080,H=760;
  function fist(c,x,y,s,fl){c.save();c.translate(x,y);c.scale(fl?-s:s,s);var g=c.createLinearGradient(-40,-40,40,40);g.addColorStop(0,'#f0bf92');g.addColorStop(1,'#c98a58');c.fillStyle=g;c.beginPath();c.roundRect(-38,-40,76,80,26);c.fill();
    c.strokeStyle='rgba(120,60,30,.4)';c.lineWidth=2.5;for(var i=1;i<4;i++){c.beginPath();c.moveTo(-34,-40+i*20);c.lineTo(10,-40+i*20);c.stroke()}c.fillStyle='#5e5ce6';c.beginPath();c.roundRect(28,-34,60,68,14);c.fill();c.restore()}
  /* 경로 하나 = 선 모양 물체. segs: [마디 수, 전달 빠르기, 색, 굵기] */
  function Path(pts,segs,src){this.pts=pts;this.segs=segs;this.src=src;this.k=[];this.col=[];this.w=[];var me=this;segs.forEach(function(sg){for(var i=0;i<sg[0];i++){me.k.push(sg[1]);me.col.push(sg[2]);me.w.push(sg[3]||22)}});this.T=this.k.map(function(){return 0});
    var L=[0];for(var i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));this.L=L}
  Path.prototype.at=function(f){var d=f*this.L[this.L.length-1],i=1;while(i<this.L.length-1&&this.L[i]<d)i++;var a=this.pts[i-1],b=this.pts[i],u=(d-this.L[i-1])/Math.max(1e-6,this.L[i]-this.L[i-1]);return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u]};
  Path.prototype.step=function(dt){var T=this.T,k=this.k,n=T.length,sub=Math.ceil(dt*140);for(var s=0;s<sub;s++){var h=dt/sub,N=T.slice();for(var i=0;i<n;i++){var L=i?T[i-1]:this.src(),gl=i?Math.min(k[i],k[i-1]):k[i],R=i<n-1?T[i+1]:T[i],gr=i<n-1?Math.min(k[i],k[i+1]):0;N[i]=T[i]+h*55*(gl*(L-T[i])+gr*(R-T[i]))-h*.02*T[i]}this.T=T=N}};
  Path.prototype.draw=function(c,t,r){var n=this.T.length;for(var i=0;i<n;i++){var a=this.at(i/n),b=this.at((i+1)/n);c.strokeStyle=this.col[i];c.lineWidth=this.w[i];c.lineCap='butt';c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
    for(var j=0;j<n;j++){var p=this.at((j+.5)/n),A=1+5*this.T[j];dot(c,p[0]+A*Math.sin(t*15+j*1.7),p[1]+A*Math.cos(t*13+j),r||6,tCol2(this.T[j],0,1))}};
  function hotLbl(c,x,y,s,col){label(c,s,x,y,col||'#FF9F0A',24)}
  var D=[
   {btn:'프라이팬',dy:0,lines:['금속 바닥은 열이 빨리 퍼지지만,','플라스틱 손잡이는 끝까지 거의 데워지지 않아요.'],
    init:function(){return [new Path([[400,500],[180,500]],[[10,1,'rgba(120,126,134,.55)',10]],function(){return 1}),new Path([[430,494],[505,452],[586,418],[656,390]],[[8,1,'rgba(120,126,134,.55)',10],[10,.03,'rgba(74,74,80,.6)',10]],function(){return 1})]},
    bg:function(c,t,P){gasFlames(c,350,560,9,2,t);rr(c,210,572,280,14,6,'#2c2c2e');
      if(FRY_IMG.complete&&FRY_IMG.naturalWidth)c.drawImage(FRY_IMG,170,345,520,209);
      else{c.fillStyle='#3a3d42';c.beginPath();c.moveTo(170,450);c.lineTo(690,450);c.lineTo(670,520);c.lineTo(190,520);c.closePath();c.fill();rr(c,660,380,200,30,14,'#2c2c2e')}},
    fg:function(c){if(GRIP_IMG.complete&&GRIP_IMG.naturalWidth){c.save();c.translate(604,394);c.rotate(-.33);c.scale(.66,.66);c.drawImage(GRIP_IMG,-45,-100);c.restore()}},
    tl:[[350,624,'불'],[720,318,'손']]},
   {btn:'국에 담근 금속 국자',dy:90,lines:['국자가 모두 금속이라','뜨거운 국의 열이 손잡이 끝까지 전도돼요.'],
    init:function(){return [new Path([[470,560],[520,430],[600,320],[660,250]],[[22,1,'#8a8f96',12]],function(){return 1})]},
    bg:function(c,t){var g=c.createLinearGradient(300,0,700,0);g.addColorStop(0,'#5d636a');g.addColorStop(.3,'#cfd4d9');g.addColorStop(1,'#4d5258');c.fillStyle=g;c.fillRect(300,430,400,220);c.fillStyle='#c0592b';c.beginPath();c.ellipse(500,440,190,26,0,0,6.2832);c.fill();steam(c,500,420,t,3,'rgba(255,255,255,.35)');gasFlames(c,500,690,7,2,t)},
    fg:function(c){c.fillStyle='rgba(192,89,43,.85)';c.fillRect(310,445,380,200);fist(c,685,235,.9)},tl:[[500,735,'뜨거운 국 (아래 불)'],[600,225,'손']]},
   {btn:'감자와 쇠젓가락',potato:1,lines:['쇠젓가락이 끓는 물의 열을 감자 속까지 빨리 전도해서','젓가락을 꽂은 감자가 속까지 더 빨리 익어요.']},
   {btn:'냄비 받침',dy:50,lines:['나무 받침은 열을 잘 전도하지 않아서','뜨거운 냄비의 열이 식탁까지 거의 가지 않아요.'],
    init:function(){return [380,540,700].map(function(x){return new Path([[x,470],[x,560],[x,660]],[[5,.04,'#8a6440',30],[6,.04,'#5a5a5e',30]],function(){return 1})})},
    bg:function(c,t){c.fillStyle='#5a5a5e';c.fillRect(120,560,840,140);var g=c.createLinearGradient(300,0,780,0);g.addColorStop(0,'#5d636a');g.addColorStop(.3,'#d6dade');g.addColorStop(1,'#4d5258');c.fillStyle=g;c.beginPath();c.roundRect(300,260,480,210,[0,0,30,30]);c.fill();steam(c,540,240,t,3,'rgba(255,255,255,.35)');rr(c,320,470,440,90,10,'#8a6440')},
    tl:[[540,370,'뜨거운 냄비'],[880,620,'식탁']]},
   {btn:'전기장판',dy:0,sc:0,lines:['전기장판에 닿은 피부부터 차례로 따뜻해져요.','몸 속으로 갈수록 천천히 데워져요.'],
    /* 몸 속 확대 창: 아래(피부, 장판과 닿은 면) → 위(몸 속) 4층 입자. 세로 방향 전도 계산으로 아래층부터 시간차를 두고 데워짐 */
    init:function(){var NR=4,NC=14,o={T:[],ph:[]};for(var r=0;r<NR;r++){o.T.push([]);o.ph.push([]);for(var k=0;k<NC;k++){o.T[r].push(0);o.ph[r].push([Math.random()*6.3,Math.random()*6.3,7+Math.random()*3])}}
      o.step=function(dt){var sub=Math.ceil(dt*60),K=.55;for(var s2=0;s2<sub;s2++){var h=dt/sub,N=[];for(var r=0;r<NR;r++){N.push([]);for(var k=0;k<NC;k++){var T=o.T[r][k],dn=r===0?1:o.T[r-1][k],up=r<NR-1?o.T[r+1][k]:T,l=k?o.T[r][k-1]:T,rt=k<NC-1?o.T[r][k+1]:T;
          N[r].push(T+h*K*((dn-T)+(r<NR-1?up-T:0)+.3*(l+rt-2*T))-h*.03*T)}}o.T=N}};
      o.draw=function(c,t){
        /* 전기장판에 누운 학생 PNG (person-sleep-mat.png) */
        if(SLEEP_IMG.complete&&SLEEP_IMG.naturalWidth)c.drawImage(SLEEP_IMG,40,380,1000,287);
        /* 몸 속 확대 창 (몸통 위) */
        var wx=516,wy=499,ww=280,wh=70;
        c.save();c.beginPath();c.roundRect(wx,wy,ww,wh,14);c.clip();c.fillStyle='rgba(30,16,12,.8)';c.fillRect(wx,wy,ww,wh);
        for(var r=0;r<NR;r++)for(var k=0;k<NC;k++){var T=o.T[r][k],p=o.ph[r][k],A=1.2+4.5*T,x=wx+13+k*19.5,y=wy+wh-12-r*15.5;
          dot(c,x+A*Math.sin(t*p[2]+p[0]),y+A*Math.cos(t*(p[2]+1)+p[1]),7,tCol2(T,0,1))}
        c.restore();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;c.setLineDash([8,6]);c.beginPath();c.roundRect(wx,wy,ww,wh,14);c.stroke();c.setLineDash([]);
        tag(c,'위: 몸 속',wx+56,wy-14,'#d1d1d6',17);tag(c,'아래: 피부 (닿은 면)',wx+92,wy+wh+16,'#FFB36B',17)};
      return [o]},
    bg:function(c,t){/* 장판 위로 피어오르는 따뜻한 열기 */for(var k=0;k<10;k++){var ph=(t*.5+k/10)%1;c.globalAlpha=.35*(1-ph);c.strokeStyle='#FF8A5C';c.lineWidth=4;c.lineCap='round';c.beginPath();for(var j=0;j<=8;j++){var yy=575-ph*70-j*5,xx=120+k*90+5*Math.sin(j*.8+t*2+k);j?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.stroke()}c.globalAlpha=1},
    tl:[[150,430,'전기장판'],[540,366,'누워 있는 사람 (몸 속 확대)']]},
   {btn:'아이스크림 숟가락',lines:['손의 열이 알루미늄 숟가락 끝까지 빨리 전도돼서','숟가락 닿은 곳의 아이스크림이 살짝 녹아요.'],
    init:function(){return [new Path([[350,287],[560,329],[716,361]],[[20,1,'rgba(150,158,166,.45)',8]],function(){return 1})]},
    bg:function(c,t,P){
      if(ICE_IMG.complete&&ICE_IMG.naturalWidth)c.drawImage(ICE_IMG,610,292,273,360);
      if(SPN_IMG.complete&&SPN_IMG.naturalWidth){c.save();c.translate(568,331);c.rotate(.2);c.drawImage(SPN_IMG,-260,-50,520,101);c.restore()}
      var e=P[0].T[19];if(e>.25){for(var k=0;k<4;k++){var ph=(t*.5+k/4)%1;c.globalAlpha=e;c.fillStyle='#f7cfe0';c.beginPath();c.ellipse(700+k*14,410+ph*44,8,12,0,0,6.2832);c.fill()}c.globalAlpha=1}},
    fg:function(c){if(HOLD_IMG.complete&&HOLD_IMG.naturalWidth){c.save();c.translate(330,283);c.rotate(.2);c.scale(.54,.54);c.drawImage(HOLD_IMG,-532,-98);c.restore()}},
    tl:[[150,206,'손 (따뜻함)'],[760,270,'아이스크림 (차가움)']]}];
  var FRY_IMG=new Image();FRY_IMG.src='../../assets/img/frypan.png';
  var GRIP_IMG=new Image();GRIP_IMG.src='../../assets/img/hand-grip.png';
  var SLEEP_IMG=new Image();SLEEP_IMG.src='../../assets/img/person-sleep-mat.png';
  var ICE_IMG=new Image();ICE_IMG.src='../../assets/img/icecream-cup.png';
  var SPN_IMG=new Image();SPN_IMG.src='../../assets/img/spoon.png';
  var HOLD_IMG=new Image();HOLD_IMG.src='../../assets/img/hand-hold-spoon.png';
  var P=$('#useCPanels'),cv=document.createElement('canvas');cv.className='pbx';cv.style.position='absolute';cv.style.left='0';cv.style.top='0';P.appendChild(cv);
  var c=hiDPI(cv,W,H),cur=null,paths=[],t=0,run=false,rf=0,pa=null;
  /* 감자: 바깥에서 가운데로 들어가는 반지름 방향 마디. 젓가락이 있으면 가운데 마디가 끓는 물과 금속으로 이어짐 */
  function Pot(){this.a=[];this.b=[];for(var i=0;i<8;i++){this.a.push(0);this.b.push(0)}this.sk=[];for(var j=0;j<14;j++)this.sk.push(0)}
  Pot.prototype.step=function(dt){var sub=Math.ceil(dt*140),A=this.a,B=this.b,S=this.sk;for(var s=0;s<sub;s++){var h=dt/sub;
      var Sn=S.slice();for(var j=0;j<14;j++){var L=j?S[j-1]:1,R=j<13?S[j+1]:1;Sn[j]+=h*55*(L-2*S[j]+R)+h*4*((A[7])-S[j])*(j>=5&&j<=8?1:0)}this.sk=S=Sn;
      [A,B].forEach(function(X,q){var N=X.slice();for(var i=0;i<8;i++){var L=i?X[i-1]:1,R=i<7?X[i+1]:X[i];N[i]+=h*55*.04*(L-X[i]+(i<7?R-X[i]:0));if(q===0&&i>=5)N[i]+=h*1.1*(S[6]-X[i])}for(var k=0;k<8;k++)X[k]=N[k]})}};
  function drawPotato(c){var pp=pa;c.fillStyle='#2f6fae';c.fillRect(100,300,880,340);gasFlames(c,540,660,10,2,t);for(var k=0;k<10;k++){var ph=(t*.8+k/10)%1;c.globalAlpha=1-ph;dot(c,140+k*85,600-ph*290,5,'rgba(255,255,255,.8)')}c.globalAlpha=1;
    [[320,pp.a,'쇠젓가락을 꽂은 감자'],[760,pp.b,'그냥 감자']].forEach(function(q,qi){var x=q[0],y=460,X=q[1];for(var i=0;i<8;i++){var r=1-i/8;c.fillStyle=tColor(20+80*X[i],15,100);c.beginPath();c.ellipse(x,y,150*r,110*r,0,0,6.2832);c.fill()}
      c.strokeStyle='#8a6a3c';c.lineWidth=5;c.beginPath();c.ellipse(x,y,150,110,0,0,6.2832);c.stroke();label(c,q[2],x,330,'#f5f5f7',26);label(c,'가운데 '+(20+80*X[7]).toFixed(0)+' ℃',x,y+150,'#fff',30)});
    for(var j=0;j<14;j++){var x2=120+j*28.5;c.fillStyle='#9aa0a6';c.fillRect(x2,452,29,14);var A=1+4*pp.sk[j];dot(c,x2+14+A*Math.sin(t*15+j),459+A*Math.cos(t*13+j),5,tCol2(pp.sk[j],0,1))}
    label(c,'끓는 물 속 감자 (자른 면)',540,160,'#a1a1a6',24)}
  function draw(){c.clearRect(0,0,W,H);if(!cur)return;label(c,cur.btn,40,60,'#f5f5f7',38,'left');label(c,'점: 물체 속 입자 · 색: 온도 · 흔들림: 입자 운동',40,104,'#a1a1a6',22,'left');
    if(cur.potato)drawPotato(c);else{c.save();if(cur.dy)c.translate(0,-cur.dy);if(cur.sc){c.translate(W/2,H*.5);c.scale(cur.sc,cur.sc);c.translate(-W/2,-H*.5)}if(cur.bg)cur.bg(c,t,paths);paths.forEach(function(q){q.draw(c,t)});if(cur.fg)cur.fg(c,t);(cur.tl||[]).forEach(function(l){hotLbl(c,l[0],l[1],l[2])});c.restore()}
    cur.lines.forEach(function(l,i){label(c,l,W/2,H-62+i*40,'#f5f5f7',27)})}
  D.forEach(function(d){var b=document.createElement('button');b.className='pick';b.textContent=d.btn;p.appendChild(b);
    b.addEventListener('click',function(){$$('#useCPick .pick').forEach(function(x){x.classList.toggle('sel',x===b)});var h=P.querySelector('.pickhint');if(h)h.style.display='none';cur=d;t=0;paths=d.init?d.init():[];pa=d.potato?new Pot():null})});
  function loop(ts){var last=loop.l||ts,dt=Math.min(.05,(ts-last)/1000);loop.l=ts;if(!run)return;t+=dt;paths.forEach(function(q){q.step(dt)});if(pa)pa.step(dt);draw();rf=requestAnimationFrame(loop)}
  reg('sc-use',{enter:function(){run=true;loop.l=0;rf=requestAnimationFrame(loop)},leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}

/* ---------- 표지: 밤의 모닥불 (불꽃·불티·연기) · 열의 이동 방식은 보여 주지 않음 ---------- */
COVER=function(c,W,H,t){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#04050a');g.addColorStop(1,'#1a0f0a');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.save();c.translate(0,-130);
  var gl=c.createRadialGradient(1440,620,20,1440,620,520);gl.addColorStop(0,'rgba(255,140,40,'+(.35+.08*Math.sin(t*7))+')');gl.addColorStop(1,'rgba(255,140,40,0)');c.fillStyle=gl;c.fillRect(800,100,1120,900);
  c.fillStyle='#1a120c';c.fillRect(800,740,1120,40);
  for(var k=0;k<7;k++){var a=k/7*6.2832;c.save();c.translate(1440+Math.cos(a)*170,735);rr(c,-40,-26,80,30,12,'#5f6064');c.restore()}
  rr(c,1290,700,300,34,16,'#5a3d22');c.save();c.translate(1440,712);c.rotate(.25);rr(c,-150,-14,300,30,15,'#6b4a2b');c.restore();
  flame(c,1380,705,1.1,t,1);flame(c,1500,705,1,t,2);flame(c,1440,700,1.45,t,0);
  for(var i=0;i<40;i++){var ph=(t*.35+i/40)%1,x=1440+(Math.sin(i*7.1)*120)*ph+20*Math.sin(t*2+i),y=640-ph*560;c.globalAlpha=1-ph;dot(c,x,y,2+3*(1-ph),i%3?'#FFB347':'#FFD60A')}c.globalAlpha=1;c.restore();
  sparkles(c,W,H*.6,t,40,'#c8d8ff',9)};
END=[
 function(c,w,h,t){var n=12,f=(t%5)/5;for(var r=0;r<3;r++)for(var i=0;i<n;i++){var T=Math.max(0,1-(i/n)/Math.max(.05,f*1.4)),a=1+7*T;dot(c,40+i*36+a*Math.sin(t*14+i+r),90+r*55+a*Math.cos(t*12+i*2+r),12,tCol2(T,0,1))}flame(c,20,280,.3,t)},
 function(c,w,h,t){var f=(t%7)/7;[['구리',1],['철',.45],['유리',.05]].forEach(function(r,i){var y=60+i*80;for(var x=0;x<320;x+=8){var T=Math.max(0,1-x/320/Math.max(.02,f*r[1]*1.6));c.fillStyle=irColor(.05+.9*T);c.fillRect(110+x,y,8,34)}label(c,r[0],95,y+27,'#f5f5f7',24,'right')});c.fillStyle='#FF453A';c.fillRect(104,50,6,210)},
 function(c,w,h,t){var f=(t%6)/6,NM=10,NP=8,rM=Math.min(1,f*3),rP=Math.max(0,Math.min(1,(f-.3)*.5));
   flame(c,36,250,.32,t);rr(c,52,150,220,42,10,'#8a8f96');rr(c,268,160,150,22,10,'#3a3a3c');
   for(var i=0;i<NM;i++){var T=Math.max(0,1-(i/NM)/Math.max(.05,rM)),A=1+6*T,x=66+i*20+A*Math.sin(t*14+i),y=171+A*Math.cos(t*12+i*2);dot(c,x,y,10,tCol2(T,0,1))}
   for(var j=0;j<NP;j++){var T2=rP>0?Math.max(0,.18*(1-j/NP/Math.max(.05,rP))):0,A2=1+2*T2,x2=276+j*18+A2*Math.sin(t*10+j),y2=171+A2*Math.cos(t*9+j);dot(c,x2,y2,8,tCol2(T2,0,1))}
   label(c,'금속: 잘 전달',108,108,'#FF9F0A',19,'left');label(c,'손잡이: 거의 안 옴',w-6,108,'#a1a1a6',19,'right')}];
