/* ============================================================
   열 1차시 · 온도와 입자 운동 · 장면 그림과 시뮬레이션
   ============================================================ */
/* 물 부피(4 ℃ 기준 상대값) · 실제 물의 밀도 표(g/cm³)로 보간 */
var RHO=[[0,.99984],[4,.99997],[10,.99970],[20,.99820],[30,.99565],[40,.99222],[50,.98803],[60,.98320],[70,.97778],[80,.97179],[90,.96531],[100,.95835]];
function relVol(T){for(var i=1;i<RHO.length;i++)if(T<=RHO[i][0]){var a=RHO[i-1],b=RHO[i],f=(T-a[0])/(b[0]-a[0]);return .99997/(a[1]+(b[1]-a[1])*f)}return .99997/.95835}

/* 유리컵 (같은 모양 두 개) · cx: 가운데, by: 바닥, h: 높이, wt: 위 너비 */
function glass(cx,by,h,wt,id){
  var wb=wt*.8,yt=by-h,wl=by-h*.78,f=(by-wl)/h,ww=wb+(wt-wb)*(1-f);
  var s='<defs><linearGradient id="gw'+id+'" x1="0" x2="1"><stop offset="0" stop-color="#7cc4ff" stop-opacity=".55"/><stop offset=".5" stop-color="#bfe3ff" stop-opacity=".35"/><stop offset="1" stop-color="#7cc4ff" stop-opacity=".55"/></linearGradient></defs>';
  s+='<path d="M'+(cx-ww/2+5)+' '+wl+' L'+(cx+ww/2-5)+' '+wl+' L'+(cx+wb/2-6)+' '+(by-8)+' L'+(cx-wb/2+6)+' '+(by-8)+'Z" fill="url(#gw'+id+')"/>';
  s+='<ellipse cx="'+cx+'" cy="'+wl+'" rx="'+(ww/2-5)+'" ry="10" fill="#d6eeff" opacity=".55"/>';
  s+='<path d="M'+(cx-wt/2)+' '+yt+' L'+(cx-wb/2)+' '+by+' L'+(cx+wb/2)+' '+by+' L'+(cx+wt/2)+' '+yt+'" fill="none" stroke="#d2d2d7" stroke-width="5" stroke-linejoin="round"/>';
  s+='<ellipse cx="'+cx+'" cy="'+yt+'" rx="'+(wt/2)+'" ry="13" fill="none" stroke="#d2d2d7" stroke-width="4"/>';
  s+='<path d="M'+(cx-wt/2+22)+' '+(yt+30)+' L'+(cx-wb/2+18)+' '+(by-30)+'" stroke="#fff" stroke-opacity=".35" stroke-width="8" stroke-linecap="round"/>';
  return s}



try{
/* 1. 겉보기엔 같은 두 컵 · 온도계 · 돋보기 */
(function(){var sv=$('#cupsSvg');if(!sv)return;
  var GX=[280,800],BY=720,H=400,WT=300,TT=[15,45],thermoOn=false,lensOn=false,rf=0,shown=[20,20];
  function base(){var s='<rect x="0" y="720" width="1100" height="60" rx="10" fill="#6b4a2b"/><rect x="0" y="720" width="1100" height="10" fill="#8a6440"/>';
    s+=glass(GX[0],BY,H,WT,'a')+glass(GX[1],BY,H,WT,'b');
    GX.forEach(function(x,i){ s+='<g id="th'+i+'" style="opacity:'+(thermoOn?1:0)+';transition:opacity .5s">'+
      '<rect x="'+(x+70)+'" y="330" width="26" height="340" rx="13" fill="#f5f5f7" stroke="#8e8e93" stroke-width="2"/>'+
      '<circle cx="'+(x+83)+'" cy="676" r="22" fill="#FF453A"/><rect id="thb'+i+'" x="'+(x+77)+'" y="600" width="12" height="80" fill="#FF453A"/>'+
      '<text id="tht'+i+'" x="'+(x+165)+'" y="560" font-size="46" font-weight="700" fill="'+(i?'#FF6A3D':'#64D2FF')+'">-</text></g>'});
    if(lensOn)GX.forEach(function(x){s+='<path d="M'+(x-60)+' 300 L'+(x-20)+' 470" stroke="#d2d2d7" stroke-opacity=".5" stroke-width="3" stroke-dasharray="8 8" fill="none"/><path d="M'+(x+60)+' 300 L'+(x+20)+' 470" stroke="#d2d2d7" stroke-opacity=".5" stroke-width="3" stroke-dasharray="8 8" fill="none"/>'});
    sv.innerHTML=s; paintT()}
  function paintT(){for(var i=0;i<2;i++){var b=$('#thb'+i),t=$('#tht'+i);if(!b)continue;var f=(shown[i]+10)/70,hh=30+250*f;b.setAttribute('y',676-hh);b.setAttribute('height',hh);t.textContent=Math.round(shown[i])+' ℃'}}
  function anim(){cancelAnimationFrame(rf);var t0=performance.now(),s0=shown.slice();
    (function f(t){var p=Math.min(1,(t-t0)/1600),e=1-Math.pow(1-p,3);for(var i=0;i<2;i++)shown[i]=s0[i]+(TT[i]-s0[i])*e;paintT();if(p<1)rf=requestAnimationFrame(f)})(t0)}
  var LA=$('#lensA'),LB=$('#lensB'),bx=[];
  [LA,LB].forEach(function(cv,i){cv.style.left=(120+GX[i]-150)+'px';cv.style.top=(230+10)+'px';
    bx[i]=new PBox(cv,{w:300,h:300,n:62,r:14,T:TT[i],ex:4,base:105,tau:.5,circle:true,bg:'#123554',col:'#8fd0ff'})});
  base();
  $('#cupThermo').addEventListener('click',function(){thermoOn=!thermoOn;this.classList.toggle('sel',thermoOn);if(!thermoOn)shown=[20,20];base();if(thermoOn){shown=[20,20];paintT();setTimeout(anim,50)}});
  $('#cupLens').addEventListener('click',function(){lensOn=!lensOn;this.classList.toggle('sel',lensOn);base();
    [LA,LB].forEach(function(c){c.style.opacity=lensOn?1:0});$('#exCups').classList.toggle('on',lensOn);
    bx.forEach(function(b){lensOn?b.start():b.stop()})});
  reg('sc-cups',{enter:function(){bx.forEach(function(b){b.draw();if(lensOn)b.start()})},leave:function(){cancelAnimationFrame(rf);bx.forEach(function(b){b.stop()})}});
})();
}catch(e){console.warn(e)}

try{
/* 1. 해 보기 · 두 물의 입자 운동 (실제 속력 비율) */
(function(){var A=$('#simA');if(!A)return;
  var W=760,H=400,H0=H*.84,ex=false,tr=false,bx=[],sl=[$('#tA'),$('#tB')],ov=[$('#vAo'),$('#vBo')],ob=[$('#vAb'),$('#vBb')],to=[$('#tAo'),$('#tBo')],avg=[0,0];
  function topOf(T){return H-H0*relVol(T)/relVol(0)}
  [A,$('#simB')].forEach(function(cv,i){var T=+sl[i].value;
    bx[i]=new PBox(cv,{w:W,h:H,n:140,r:16,T:T,ex:1,base:120,tau:.8,trace:false,bg:'#0d2236',col:'#7cc4ff',air:'rgba(255,255,255,.06)'});
    bx[i].top=topOf(T); bx[i].place();
    bx[i].onFrame=function(){var B=bx[i],want=topOf(B.Tset);B.top+=(want-B.top)*.04; /* 물 높이는 천천히 */
      avg[i]=B.realMean();
      if(!B._lt||B.t-B._lt>.25){B._lt=B.t;ov[i].textContent=Math.round(avg[i])+' m/s';ob[i].style.width=Math.min(100,avg[i]/800*100)+'%'}
      var c=B.cx;c.fillStyle='rgba(255,255,255,.55)';c.font='600 20px Pretendard Variable, system-ui';c.textAlign='right';c.fillText('물 높이',W-14,Math.max(24,B.top-8));
      c.strokeStyle='rgba(255,255,255,.4)';c.setLineDash([8,8]);c.lineWidth=2;c.beginPath();c.moveTo(0,B.top);c.lineTo(W,B.top);c.stroke();c.setLineDash([])};
    sl[i].addEventListener('input',function(){var T=+this.value;bx[i].Tset=T;to[i].textContent=T+' ℃'});
  });
  function setEx(on){ex=on;$('#tgEx').classList.toggle('on',on);$$('.exS').forEach(function(e){e.classList.toggle('on',on)});
    bx.forEach(function(B){var Tn=B.Tnow(),v0=B.vis(Tn);B.ex=on?5:1;var v1=B.vis(Tn);B.scaleTo(v1/Math.max(1,v0))})}
  $('#tgEx').addEventListener('click',function(){setEx(!ex)});
  $('#tgTrace').addEventListener('click',function(){tr=!tr;this.classList.toggle('on',tr);bx.forEach(function(B){B.o.trace=tr;B.trail=[]})});
  reg('sc-sim',{enter:function(){bx.forEach(function(B){B.start()})},leave:function(){bx.forEach(function(B){B.stop()})}});
})();
}catch(e){console.warn(e)}

try{
/* 1. 잉크 한 방울 · 확산 (스토크스-아인슈타인: D ∝ T/η) */
(function(){var CA=$('#inkA');if(!CA)return;
  var W=480,H=640,N=1500,TC=[10,80],D0=110,cups=[],rf=0,t=0,run=false;
  var Dh=D0*diffRatio(TC[1],TC[0]);
  [CA,$('#inkB')].forEach(function(cv,i){cups[i]={c:hiDPI(cv,W,H),D:i?Dh:D0,x:new Float32Array(N),y:new Float32Array(N),drop:-1}});
  var L=40,R=W-40,TOP=110,BOT=H-30;
  function cupBg(c){c.clearRect(0,0,W,H);
    c.fillStyle='rgba(124,196,255,.22)';c.fillRect(L,TOP,R-L,BOT-TOP);
    c.strokeStyle='#d2d2d7';c.lineWidth=5;c.beginPath();c.moveTo(L-6,30);c.lineTo(L-6,BOT+6);c.lineTo(R+6,BOT+6);c.lineTo(R+6,30);c.stroke();
    c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=3;c.beginPath();c.moveTo(L,TOP);c.lineTo(R,TOP);c.stroke()}
  function reset(){cancelAnimationFrame(rf);run=false;t=0;cups.forEach(function(u){u.drop=-1;for(var k=0;k<N;k++){u.x[k]=W/2;u.y[k]=0}});draw();$('#inkT').textContent='같은 시간 동안 비교해요.'}
  function draw(){cups.forEach(function(u){var c=u.c;cupBg(c);
    if(u.drop>=0&&u.drop<1){var yy=-10+(TOP+60+10)*u.drop;c.fillStyle='#3b1f8f';c.beginPath();c.arc(W/2,yy,11,0,6.2832);c.fill();return}
    if(u.drop<0)return;
    c.fillStyle='rgba(60,20,150,.3)';for(var k=0;k<N;k++){c.beginPath();c.arc(u.x[k],u.y[k],4,0,6.2832);c.fill()}})}
  function loop(tt){var last=loop.l||tt,dt=Math.min(.04,(tt-last)/1000);loop.l=tt;if(!run)return;t+=dt;
    cups.forEach(function(u){
      if(u.drop<1){u.drop=Math.min(1,u.drop+dt/.45);if(u.drop>=1){for(var k=0;k<N;k++){u.x[k]=W/2+randn()*7;u.y[k]=TOP+60+randn()*7}}return}
      var s=Math.sqrt(2*u.D*dt);for(var k=0;k<N;k++){var x=u.x[k]+randn()*s,y=u.y[k]+randn()*s;
        if(x<L+4)x=2*(L+4)-x;if(x>R-4)x=2*(R-4)-x;if(y<TOP+4)y=2*(TOP+4)-y;if(y>BOT-4)y=2*(BOT-4)-y;u.x[k]=x;u.y[k]=y}});
    draw();$('#inkT').textContent=t<20?'퍼지는 중…':'같은 시간이 지났어요. 어느 쪽이 더 넓게 퍼졌나요?';
    if(t<20)rf=requestAnimationFrame(loop);else run=false}
  $('#inkGo').addEventListener('click',function(){reset();cups.forEach(function(u){u.drop=0});run=true;loop.l=0;rf=requestAnimationFrame(loop)});
  $('#inkRe').addEventListener('click',reset);
  reset();
  reg('sc-ink',{enter:function(){draw()},leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}

try{
/* 1. 온도의 뜻 · 가열·냉각 그림 (움직이는 입자 상자 두 개) */
(function(){var sv=$('#defSvg');if(!sv)return;
  var P=[],rf=0,t0=0;for(var i=0;i<16;i++)P.push([(i%4)+.5+(Math.random()-.5)*.3,Math.floor(i/4)+.5+(Math.random()-.5)*.3,Math.random()*6.28,Math.random()*6.28]);
  function box(x,hot,t){var g=hot?1.08:1,sz=300,cell=sz/4*(hot?1.0:.94),ox=x+(sz-cell*4)/2,s='<rect x="'+x+'" y="40" width="'+sz+'" height="300" rx="16" fill="'+(hot?'#fde8e3':'#e3f0fd')+'" stroke="'+(hot?'#C4391B':'#1A66D9')+'" stroke-width="3"/>';
    var amp=hot?16:5,spd=hot?5.5:1.8;
    P.forEach(function(p){var px=ox+p[0]*cell+Math.sin(t*spd+p[2])*amp,py=40+(300-cell*4)/2+p[1]*cell+Math.cos(t*spd*1.13+p[3])*amp;
      s+='<circle cx="'+px+'" cy="'+py+'" r="15" fill="'+(hot?'#FF8A65':'#64B5F6')+'"/>'});
    return s}
  function draw(t){var s=box(0,false,t)+box(760,true,t);
    s+=AR(340,150,720,150,'#C4391B',8)+TX(530,128,'가열',  '#C4391B',32)+AR(720,240,340,240,'#1A66D9',8)+TX(530,290,'냉각','#1A66D9',32);
    s+=TX(150,385,'입자 운동이 둔함','#1A66D9',28)+TX(150,425,'온도가 낮음','#1A66D9',28)+TX(910,385,'입자 운동이 활발','#C4391B',28)+TX(910,425,'온도가 높음','#C4391B',28);
    sv.innerHTML=s}
  function loop(t){draw((t-t0)/1000);rf=requestAnimationFrame(loop)}
  reg('sc-def',{enter:function(){t0=performance.now();cancelAnimationFrame(rf);rf=requestAnimationFrame(loop)},leave:function(){cancelAnimationFrame(rf)}});
  draw(0);
})();
}catch(e){console.warn(e)}

try{
/* 1. 두드리기 · 문지르기 · 고체 입자 흔들림 (온도에 따른 흔들림, 화면은 과장) */
(function(){var cv=$('#tapCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),T=20,ROOM=20,TAU=30,rub=false,hitT=-9,rf=0,t=0,run=false,sand=0,sandX=290,EX=40;
  var LX=740,LY=360,LR=280,G=[],sp=56;
  for(var a=-5;a<=5;a++)for(var b=-5;b<=5;b++){var x=LX+b*sp+(a%2?sp/2:0),y=LY+a*sp*.87;if(Math.hypot(x-LX,y-LY)<LR+30)G.push([x,y,Math.random()*6.28,Math.random()*6.28,9+Math.random()*5,11+Math.random()*5])}
  function amp(){var k=Math.sqrt((T+273.15)/(ROOM+273.15));return 3.2*(1+EX*(k-1))}
  /* 도구 그림(AI 투명 PNG): 동전 · 쇠망치 · 사포 블록 */
  var coinImg=new Image(),hamImg=new Image(),sandImg=new Image();
  coinImg.src='../../assets/img/coin.png';hamImg.src='../../assets/img/hammer.png';sandImg.src='../../assets/img/sandpaper.png';
  coinImg.onload=hamImg.onload=sandImg.onload=function(){if(!run)draw()};
  /* 동전: 480×278 → 250×145, 밑면이 받침대 윗면(y=600)에 닿음. 윗면 타원 중심 (290,517) rx 125 ry 62 */
  var CX=165,CY=455,CW=250,CH=145,FX=290,FY=517,FRX=125,FRY=62;
  /* 망치: 460×187 → 205×83.3. 오른쪽 손잡이 끝이 회전축(PX,PY). 내려쳤을 때 머리 아랫면(반높이 HH/2)이 동전 윗면 (IX,IY)에 닿음 */
  var HW=205,HH=187*HW/460,PD=428.5*HW/460,IX=262,IY=548,PX=IX+PD,PY=IY-HH/2,REST=.96,HIT=0;
  /* 사포: 420×202 → 146×70.2, 밑면이 동전 윗면 y=548 에 밀착해 좌우로 문지름 */
  var SW=146,SH=202*SW/420,SY=548,AMP=32;
  /* 동전 열감: 동전 그림의 불투명한 부분에만 주황빛을 얹는다(투명 영역 유지) */
  var oc=document.createElement('canvas');oc.width=480;oc.height=278;var ox=oc.getContext('2d'),tintH=-1;
  function tintCoin(h){if(Math.abs(h-tintH)<.003)return;tintH=h;
    ox.globalCompositeOperation='source-over';ox.clearRect(0,0,480,278);if(coinImg.complete&&coinImg.naturalWidth)ox.drawImage(coinImg,0,0);
    if(h>.002){ox.globalCompositeOperation='source-atop';var g=ox.createRadialGradient(240,150,8,240,150,250);
      g.addColorStop(0,'rgba(255,176,72,'+(.88*h)+')');g.addColorStop(.5,'rgba(255,112,35,'+(.66*h)+')');g.addColorStop(1,'rgba(226,72,22,'+(.52*h)+')');
      ox.fillStyle=g;ox.fillRect(0,0,480,278);ox.globalCompositeOperation='source-over'}
  }
  /* 망치 스윙: 0 대기(위로 듦) · 1 내려치기(가속) · 2 되돌아오기 */
  var hAng=REST,hFrom=REST,hSt=0,hT=0,hDur=.13,impT=-9;
  function swing(){if(hSt===1)return;hSt=1;hFrom=hAng;hT=0;hDur=Math.max(.06,.13*Math.max(0,(hFrom-HIT)/(REST-HIT)))}
  function draw(){c.clearRect(0,0,W,H);
    /* 받침대 (100원 동전: 지름 24 mm) */
    c.fillStyle='#3a3a3c';c.fillRect(80,600,420,70);c.fillStyle='#4a4a4e';c.fillRect(80,600,420,12);
    var heat=Math.max(0,Math.min(1,(T-20)/50));
    /* 동전이 달궈지면 둘레에 은은한 주황빛 */
    if(heat>.01){var hg=c.createRadialGradient(FX,FY+6,30,FX,FY+6,200);hg.addColorStop(0,'rgba(255,126,44,'+(.34*heat).toFixed(3)+')');hg.addColorStop(1,'rgba(255,90,20,0)');c.fillStyle=hg;c.beginPath();c.arc(FX,FY+6,200,0,6.2832);c.fill()}
    /* 두드린 직후 동전 흔들림 */
    var di=t-impT,shk=(di>=0&&di<.5)?Math.exp(-di/.075)*Math.sin(di*62):0;
    /* 받침대 위 부드러운 접지 그림자 */
    c.save();c.translate(FX,599);c.scale(1,.085);var sg=c.createRadialGradient(0,0,46,0,0,118);sg.addColorStop(0,'rgba(0,0,0,.62)');sg.addColorStop(.72,'rgba(0,0,0,.34)');sg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=sg;c.beginPath();c.arc(0,0,118,0,6.2832);c.fill();c.restore();
    /* 동전 */
    if(coinImg.complete&&coinImg.naturalWidth){tintCoin(heat);c.save();c.translate(FX,600);c.rotate(.016*shk);c.translate(-FX,-600);c.drawImage(oc,CX,CY,CW,CH);c.restore()}
    /* 돋보기 연결선 */
    c.strokeStyle='rgba(210,210,215,.35)';c.lineWidth=3;c.beginPath();c.moveTo(408,548);c.lineTo(LX-LR*.75,LY+LR*.66);c.moveTo(410,500);c.lineTo(LX-LR*.15,LY-LR*.99);c.stroke();
    /* 확대한 입자 */
    c.save();c.beginPath();c.arc(LX,LY,LR,0,6.2832);c.clip();c.fillStyle='#1c1c1f';c.fillRect(LX-LR,LY-LR,2*LR,2*LR);
    var A=amp(),boost=1+1.4*Math.exp(-(t-hitT)/.35);
    G.forEach(function(p){var dx=A*boost*(.75*Math.sin(p[4]*t+p[2])+.35*Math.sin(p[5]*1.7*t+p[3])),dy=A*boost*(.75*Math.cos(p[5]*t+p[3])+.35*Math.cos(p[4]*1.6*t+p[2]));
      c.fillStyle='#E0A66B';c.beginPath();c.arc(p[0]+dx,p[1]+dy,21,0,6.2832);c.fill();c.fillStyle='rgba(255,255,255,.3)';c.beginPath();c.arc(p[0]+dx-7,p[1]+dy-7,6,0,6.2832);c.fill()});
    c.restore();c.strokeStyle='#d2d2d7';c.lineWidth=8;c.beginPath();c.arc(LX,LY,LR,0,6.2832);c.stroke();
    thermo(c,1068,120,420,T,0,80,true);
    c.fillStyle='#a1a1a6';c.font='600 24px Pretendard Variable, system-ui';c.textAlign='center';c.fillText('동전 속 입자 (확대)',LX,LY+LR+44);
    /* 사포: 누르는 동안 동전 윗면에 밀착해 좌우로 슥슥 */
    if(sand>.001&&sandImg.complete&&sandImg.naturalWidth){
      var vx=rub?Math.cos(t*14):0,spd=Math.abs(vx);
      c.save();c.globalAlpha=sand;
      c.fillStyle='rgba(0,0,0,.34)';c.beginPath();c.ellipse(sandX,SY-1,SW/2-8,6,0,0,6.2832);c.fill();
      c.drawImage(sandImg,sandX-SW/2,SY-SH,SW,SH);
      if(rub&&spd>.05){var dir=vx>=0?1:-1;
        for(var sd=-1;sd<=1;sd+=2)for(var i=0;i<3;i++){
          var y0=SY-7-i*5,hwy=FRX*Math.sqrt(Math.max(0,1-Math.pow((y0-FY)/FRY,2)))-9;
          var d=SW/2+5+i*11+3*Math.sin(t*20+i*1.7),ln=(sd===dir?16:10)-4*i;
          var x0=sandX+sd*d,x1=Math.max(FX-hwy,Math.min(FX+hwy,sandX+sd*(d+ln)));
          if((x1-x0)*sd<4)continue;
          c.strokeStyle='rgba(255,214,120,'+(.85*Math.min(1,.35+spd)*(1-i*.22)).toFixed(3)+')';c.lineWidth=3.6;c.lineCap='round';
          c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y0);c.stroke()}
        var tr=Math.max(0,FRX-16-Math.abs(sandX-FX)-SW/2);
        for(var j=0;j<4;j++){var ph=(t*2.4+j*.26)%1,sy2=SY-14-((j*13)%20)-ph*6,sx2=sandX+dir*(SW/2+6+ph*Math.min(44,tr));
          c.fillStyle='rgba(255,236,170,'+(.7*(1-ph)*(.4+.6*spd)).toFixed(3)+')';c.beginPath();c.arc(sx2,sy2,2.4,0,6.2832);c.fill()}
      }
      c.restore()}
    /* 망치: 손잡이 끝(회전축)을 중심으로 호를 그리며 내려침 */
    if(hamImg.complete&&hamImg.naturalWidth){c.save();c.translate(PX,PY);c.rotate(hAng);c.drawImage(hamImg,-HW,-HH/2,HW,HH);c.restore()}
    /* 망치 충돌 순간: 번쩍임 + 스파크 */
    if(di>=0&&di<.24){var q=di/.24,fd=1-q;
      var fg=c.createRadialGradient(IX,IY,2,IX,IY,12+30*q);fg.addColorStop(0,'rgba(255,246,205,'+(.95*fd).toFixed(3)+')');fg.addColorStop(1,'rgba(255,200,90,0)');
      c.fillStyle=fg;c.beginPath();c.arc(IX,IY,12+30*q,0,6.2832);c.fill();
      c.lineCap='round';c.lineWidth=4;
      for(var k=0;k<7;k++){var an=Math.PI*(1.04+k*.153),r0=15+30*q+4*Math.sin(k*2.1),r1=r0+19-8*q;
        c.strokeStyle='rgba(255,226,130,'+fd.toFixed(3)+')';c.beginPath();c.moveTo(IX+Math.cos(an)*r0,IY+Math.sin(an)*r0);c.lineTo(IX+Math.cos(an)*r1,IY+Math.sin(an)*r1);c.stroke()}
    }
    $('#tapT').textContent=T.toFixed(1)+' ℃'}
  function loop(tt){var last=loop.l||tt,dt=Math.min(.04,(tt-last)/1000);loop.l=tt;if(!run)return;t+=dt;
    T+=(ROOM-T)*dt/TAU; if(rub)T+=1.5*dt; T=Math.min(80,T);
    if(rub){sandX=FX+Math.sin(t*14)*AMP;sand=Math.min(1,sand+dt*9)}else sand=Math.max(0,sand-dt*7);
    if(hSt===1){hT+=dt;var k1=Math.min(1,hT/hDur);hAng=hFrom+(HIT-hFrom)*Math.pow(k1,1.7);
      if(k1>=1){hAng=HIT;hSt=2;hT=0;T=Math.min(80,T+.6);hitT=t;impT=t;$('#tapMsg').textContent='쾅! 입자들이 더 세게 흔들려요.'}}
    else if(hSt===2){hT+=dt;var k2=Math.min(1,hT/.22);hAng=HIT+(REST-HIT)*(1-Math.pow(1-k2,2.2));if(k2>=1){hAng=REST;hSt=0}}
    draw();rf=requestAnimationFrame(loop)}
  function go(){if(run)return;run=true;loop.l=0;rf=requestAnimationFrame(loop)}
  $('#tapHit').addEventListener('click',function(){swing()});
  var rb=$('#tapRub');function on(e){e.preventDefault();rub=true;$('#tapMsg').textContent='슥슥… 문지르는 동안 온도가 올라가요.'}function off(){if(rub){rub=false;$('#tapMsg').textContent='손을 떼면 주변으로 열을 내보내며 천천히 식어요.'}}
  rb.addEventListener('pointerdown',on);rb.addEventListener('pointerup',off);rb.addEventListener('pointerleave',off);rb.addEventListener('pointercancel',off);
  $('#tapRe').addEventListener('click',function(){T=ROOM;hSt=0;hAng=REST;rub=false;sand=0;$('#tapMsg').textContent='가만히 두면 다시 실온(20 ℃)으로 식어요.'});
  reg('sc-tap',{enter:function(){go()},leave:function(){run=false;rub=false;cancelAnimationFrame(rf)}});
  draw();
})();
}catch(e){console.warn(e)}

try{
/* 확인 문제 · 입자 모형 (가)(나)(다) : 화살표 길이 = 빠르기 */
(function(){var sv=$('#qmSvg');if(!sv)return;
  var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
  var LEN={'가':40,'나':72,'다':18},s='';
  ['가','나','다'].forEach(function(k,i){var x0=i*580;s+='<rect x="'+x0+'" y="20" width="520" height="300" rx="18" fill="rgba(255,255,255,.06)" stroke="#8e8e93" stroke-width="2"/>';
    s+=TX(x0+260,352,'('+k+')','#f5f5f7',32);
    for(var a=0;a<3;a++)for(var b=0;b<5;b++){var x=x0+60+b*100+(rnd()-.5)*24,y=80+a*90+(rnd()-.5)*20,th=rnd()*6.283,L=LEN[k]*(.85+rnd()*.3);
      /* 화살표 끝이 상자 밖으로 나가면 방향을 바꿈 */
      for(var tries=0;tries<12;tries++){var ex=x+Math.cos(th)*(19+L),ey=y+Math.sin(th)*(19+L);if(ex>x0+12&&ex<x0+508&&ey>32&&ey<308)break;th+=0.55}
      s+='<circle cx="'+x+'" cy="'+y+'" r="17" fill="#7cc4ff"/>'+AR(x+Math.cos(th)*19,y+Math.sin(th)*19,x+Math.cos(th)*(19+L),y+Math.sin(th)*(19+L),'#FFD60A',4)}});
  sv.innerHTML=s})();
}catch(e){console.warn(e)}

/* ---------- 표지 모션 (힌트 없음: 두 컵은 똑같이 보이고, 온도계는 높고 낮음을 정하지 않음) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05070d');g.addColorStop(1,'#0b1422');c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 빛줄기 */
  for(var k=0;k<5;k++){var a=-.5+k*.25+.12*Math.sin(t*.4+k);c.save();c.translate(1450,-80);c.rotate(a);var lg=c.createLinearGradient(0,0,0,900);lg.addColorStop(0,'rgba(120,190,255,.16)');lg.addColorStop(1,'rgba(120,190,255,0)');c.fillStyle=lg;c.beginPath();c.moveTo(-30,0);c.lineTo(30,0);c.lineTo(140,900);c.lineTo(-140,900);c.fill();c.restore()}
  sparkles(c,W,H,t,70,'#9fd6ff',3);
  /* 탁자 */
  c.fillStyle='#3b2a1a';c.fillRect(980,700,900,40);c.fillStyle='#5a4028';c.fillRect(980,700,900,8);
  [1230,1630].forEach(function(cx,i){var top=330,bot=700,wt=250,wb=200;
    c.save();c.beginPath();c.moveTo(cx-wt/2+10,top+70);c.lineTo(cx+wt/2-10,top+70);c.lineTo(cx+wb/2-8,bot-8);c.lineTo(cx-wb/2+8,bot-8);c.closePath();c.clip();
    var wg=c.createLinearGradient(cx-wt/2,0,cx+wt/2,0);wg.addColorStop(0,'rgba(90,160,230,.55)');wg.addColorStop(.5,'rgba(170,215,255,.35)');wg.addColorStop(1,'rgba(90,160,230,.55)');c.fillStyle=wg;c.fillRect(cx-wt,top+60,wt*2,400);
    /* 물속 빛 무늬 (두 컵 똑같이) */
    for(var j=0;j<9;j++){c.strokeStyle='rgba(255,255,255,'+(.08+.06*Math.sin(t*1.5+j))+')';c.lineWidth=3;c.beginPath();for(var q=0;q<=20;q++){var xx=cx-wt/2+q*wt/20,yy=top+110+j*30+8*Math.sin(q*.7+t*1.8+j);q?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.stroke()}
    c.restore();
    c.strokeStyle='rgba(220,230,240,.9)';c.lineWidth=5;c.beginPath();c.moveTo(cx-wt/2,top);c.lineTo(cx-wb/2,bot);c.lineTo(cx+wb/2,bot);c.lineTo(cx+wt/2,top);c.stroke();
    c.beginPath();c.ellipse(cx,top,wt/2,14,0,0,6.2832);c.stroke();
    c.strokeStyle='rgba(255,255,255,.25)';c.beginPath();c.ellipse(cx,top+70+3*Math.sin(t*2),wt/2-12,10,0,0,6.2832);c.stroke();
    /* 물음표 */
    var bob=12*Math.sin(t*2+i*1.7);c.save();c.globalAlpha=.9;label(c,'?',cx,top-40+bob,'#FFD60A',110);c.restore()});
  /* 가운데 온도계: 눈금이 오르내리며 "어느 쪽?" */
  var f=.5+.35*Math.sin(t*1.3);thermoC(c,1430,300,330,f,'#FFD60A');
  for(var m=0;m<6;m++){c.fillStyle='rgba(255,255,255,.5)';c.fillRect(1446,310+m*55,14,3)}
};
/* ---------- 정리 카드 모션 ---------- */
END=[
 function(c,w,h,t){var T=.5+.5*Math.sin(t*1.1),sp=40+200*T;miniBox(c,20,20,360,260,18,sp,t,T>.5?'#ff9e80':'#7cc4ff',11,2);thermoC(c,430,30,220,T,'#FF453A');label(c,Math.round(T*100)+' ℃',430,290,'#f5f5f7',22)},
 function(c,w,h,t){miniBox(c,16,40,210,220,14,50,t,'#7cc4ff',10,5,'#1A66D9');miniBox(c,246,30,210,240,14,220,t,'#ff9e80',10,7,'#C4391B');label(c,'낮은 온도',121,28,'#64D2FF',22);label(c,'높은 온도',351,22,'#FF8A65',22)},
 function(c,w,h,t){var ph=Math.floor(t/3)%3,u=(t%3)/3,T=.2+.6*u;
   rr(c,140,170,200,90,14,'rgb('+Math.round(160+90*T)+',120,90)');miniBox(c,150,180,180,70,10,30+200*T,t,'#ffd0b0',7,3);thermoC(c,420,40,200,T,'#FF453A');
   if(ph===0)flame(c,240,300,.35,t);
   if(ph===1){var hy=40+60*Math.abs(Math.sin(t*5));c.fillStyle='#8a6440';c.fillRect(232,hy-80,16,80);rr(c,190,hy,100,40,8,'#8e8e93')}
   if(ph===2){var sx=240+70*Math.sin(t*8);rr(c,sx-60,130,120,36,8,'#d9b77e')}
   label(c,['가열하기','두드리기','문지르기'][ph],80,40,'#FFD60A',26,'left')}];
