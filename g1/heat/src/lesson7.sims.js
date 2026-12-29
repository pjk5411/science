/* ============================================================
   열 7차시 · 열팽창 (실제 선팽창 계수, 1/℃: 철 12e-6, 구리 17e-6, 놋쇠 19e-6, 알루미늄 23e-6, 종이 약 5e-6)
   - 두 층 띠가 휘는 정도: 곡률 κ ≈ 1.5·Δα·ΔT/두께 (두 층 두께·단단함이 비슷할 때)
   - 액체 팽창: 물 밀도 표로 계산, 유리(붕규산) 부피 팽창 9.9e-6/℃ · 바깥 물 → 유리 → 속 물 순서로 데워짐
   ============================================================ */


try{
/* 7. 여름과 겨울 (과장) */
(function(){var sv=$('#ssSvg');if(!sv)return;var f=1,tg=1,rf=0;
  function draw(){var s='<rect x="0" y="0" width="1100" height="780" fill="'+(f>.5?'#1f3b57':'#2a2f3a')+'"/>';
    s+=TX(550,50,f>.5?'여름 (약 35 ℃)':'겨울 (약 영하 10 ℃)',f>.5?'#FF9F0A':'#64D2FF',34);
    /* 전봇대와 전깃줄 */
    s+='<line x1="80" y1="100" x2="80" y2="360" stroke="#8a6440" stroke-width="14"/><line x1="620" y1="100" x2="620" y2="360" stroke="#8a6440" stroke-width="14"/>';
    s+='<path d="M80 120 Q350 '+(150+110*f)+' 620 120" fill="none" stroke="#d1d1d6" stroke-width="4"/>'+TX(350,(150+110*f)/2+90,'전깃줄','#a1a1a6',24);
    /* 철탑 */
    var th=300+40*f;s+='<path d="M800 '+(400)+' L860 '+(400-th)+' L920 400 Z" fill="none" stroke="#c7c7cc" stroke-width="6"/><line x1="815" y1="'+(400-th*.3)+'" x2="905" y2="'+(400-th*.3)+'" stroke="#c7c7cc" stroke-width="4"/><line x1="835" y1="'+(400-th*.65)+'" x2="885" y2="'+(400-th*.65)+'" stroke="#c7c7cc" stroke-width="4"/>'+TX(860,430,'철탑','#a1a1a6',24);
    /* 철로 */
    var gap=60-44*f;s+='<rect x="0" y="560" width="1100" height="160" fill="#3a3a3c"/>';for(var i=0;i<9;i++)s+='<rect x="'+(i*120+(i>=4?100:20))+'" y="575" width="70" height="130" rx="6" fill="#6b4a2b"/>';
    s+='<rect x="0" y="600" width="'+(550-gap/2)+'" height="26" fill="#a1a1a6"/><rect x="'+(550+gap/2)+'" y="600" width="'+(550-gap/2)+'" height="26" fill="#a1a1a6"/>';
    s+='<rect x="0" y="660" width="'+(550-gap/2)+'" height="26" fill="#a1a1a6"/><rect x="'+(550+gap/2)+'" y="660" width="'+(550-gap/2)+'" height="26" fill="#a1a1a6"/>';
    s+=AR(550,520,550,592,'#FFD60A',6)+TX(550,505,'철로의 틈','#FFD60A',26);
    sv.innerHTML=s}
  function go(to){tg=to;cancelAnimationFrame(rf);(function g(){f+=(tg-f)*.08;draw();if(Math.abs(tg-f)>.01)rf=requestAnimationFrame(g);else{f=tg;draw()}})()}
  $$('#sc-season [data-ss]').forEach(function(b){b.addEventListener('click',function(){$$('#sc-season [data-ss]').forEach(function(x){x.className='btn'+(x===b?'':' ghost')});go(b.dataset.ss==='s'?1:0)})});
  draw();
})();
}catch(e){console.warn(e)}

try{
/* 7. 열팽창 입자 모형 (구리, 과장) */
(function(){var cv=$('#ltCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),T=20,run=false,rf=0,t=0,NX=9,NY=7,A0=78,EXA=60,EXV=8,AL=17e-6;
  var P=[];for(var j=0;j<NY;j++)for(var i=0;i<NX;i++)P.push([i+(j%2)*.5,j*.866,Math.random()*6.3,Math.random()*6.3,8+Math.random()*5,9+Math.random()*5]);
  function a(Tc){return A0*(1+EXA*AL*(Tc-20))}
  function draw(){c.clearRect(0,0,W,H);var cx0=W/2,cy0=H/2;
    function box(sp,col,dash,am){var m=2*(24+am)+10,w=(NX-.5)*sp+m,h=(NY-1)*.866*sp+m;c.strokeStyle=col;c.lineWidth=4;c.setLineDash(dash||[]);c.strokeRect(cx0-w/2,cy0-h/2,w,h);c.setLineDash([])}
    var sp=a(T),amp=3*(1+EXV*(Math.sqrt((T+273.15)/293.15)-1));box(a(20),'#8e8e93',[12,10],3);
    var ox=cx0-(NX-.5)*sp/2+sp*.25-sp*.25,oy=cy0-(NY-1)*.866*sp/2;
    P.forEach(function(p){var x=cx0+(p[0]-(NX-.5)/2)*sp+amp*Math.sin(p[4]*t+p[2]),y=oy+p[1]*sp+amp*Math.cos(p[5]*t+p[3]);
      c.fillStyle='#c87533';c.beginPath();c.arc(x,y,24,0,6.2832);c.fill();c.fillStyle='rgba(255,255,255,.3)';c.beginPath();c.arc(x-8,y-8,7,0,6.2832);c.fill()});
    box(sp,'#FF9F0A',null,amp);
    c.fillStyle='#a1a1a6';c.font='600 24px Pretendard Variable, system-ui';c.textAlign='center';
    c.fillText('구리 · 실제 길이 변화 '+((AL*(T-20))*100).toFixed(2)+' %',W/2,H-6)}
  function loop(tt){var last=loop.l||tt,dt=Math.min(.05,(tt-last)/1000);loop.l=tt;if(!run)return;t+=dt;draw();rf=requestAnimationFrame(loop)}
  $('#ltT').addEventListener('input',function(){T=+this.value;$('#ltTo').textContent=T+' ℃'});
  draw();reg('sc-lat',{enter:function(){if(!run){run=true;loop.l=0;rf=requestAnimationFrame(loop)}},leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}

try{
/* 7. 알루미늄 테이프 (실제 크기로 계산: 반쪽 길이 50 mm, 두께 0.12 mm) */
(function(){var cv=$('#flCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),dT=0,PXM=5000,LH=.05,K0=(Math.PI/2)/LH;
  function strip(cx,y0,k,alIn,lab){/* 철사 위에서 양쪽으로 내려가는 띠 */
    c.fillStyle='#f5f5f7';c.font='700 34px Pretendard Variable, system-ui';c.textAlign='center';c.fillText(lab,cx,y0-60);
    [1,-1].forEach(function(sg){var x=cx,y=y0,th=0,N=80,ds=LH/N,pts=[];
      for(var i=0;i<=N;i++){pts.push([x,y,th]);var dx=Math.cos(th)*ds*PXM,dy=Math.sin(th)*ds*PXM;x+=sg*dx;y+=dy;th+=k*ds}
      [[alIn?6:-6,'#d0d4da'],[alIn?-6:6,'#fbf6e9']].forEach(function(L){c.strokeStyle=L[1];c.lineWidth=11;c.lineCap='round';c.beginPath();
        pts.forEach(function(p,i){var nx=-Math.sin(p[2])*sg,ny=Math.cos(p[2]);var X=p[0]+nx*L[0],Y=p[1]+ny*L[0];i?c.lineTo(X,Y):c.moveTo(X,Y)});c.stroke()})});
    c.fillStyle='#8e8e93';c.beginPath();c.arc(cx,y0,7,0,6.2832);c.fill()}
  function draw(){c.clearRect(0,0,W,H);var dk=1.5*(23e-6-5e-6)*dT/1.2e-4;
    c.strokeStyle='#8e8e93';c.lineWidth=4;c.beginPath();c.moveTo(60,200);c.lineTo(W-60,200);c.stroke();
    strip(300,200,K0+dk,false,'(가) 종이 쪽으로 접음');strip(800,200,K0-dk,true,'(나) 알루미늄 쪽으로 접음');
    c.fillStyle='#3a3a3c';c.fillRect(180,640,740,60);c.fillStyle=dT>0?'rgba(255,69,58,'+(.3+dT/250)+')':'#48484a';c.fillRect(200,620,700,20);
    c.fillStyle='#a1a1a6';c.font='600 22px Pretendard Variable, system-ui';c.textAlign='center';c.fillText('가열 장치',550,680);
    c.textAlign='left';c.fillStyle='#d0d4da';c.fillRect(80,730,40,16);c.fillStyle='#a1a1a6';c.fillText('알루미늄박',130,746);c.fillStyle='#fbf6e9';c.fillRect(320,730,40,16);c.fillStyle='#a1a1a6';c.fillText('종이',370,746)}
  $('#foT').addEventListener('input',function(){dT=+this.value;$('#foTo').textContent='+'+dT+' ℃';draw()});draw();
})();
}catch(e){console.warn(e)}

try{
/* 7. 바이메탈 (놋쇠 위, 철 아래 · 길이 6 cm · 두께 1 mm) */
(function(){var cv=$('#bmCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),T=20,mode='iron',EX=6,X0=200,Y0=330,L=600,LM=.06,SET={iron:170,fire:70};
  /* 화재경보기가 실제로 울릴 때 나는 경보음(합성음), 꺼지면 멈춤 */
  var aCtx=null,aTimer=null;
  function beep(){try{var a=aCtx||(aCtx=new (window.AudioContext||window.webkitAudioContext)());var o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.value=1800;
    g.gain.setValueAtTime(.0001,a.currentTime);g.gain.linearRampToValueAtTime(.16,a.currentTime+.02);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+.22);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+.25)}catch(e){}}
  function alarmSet(on){if(on&&!aTimer){beep();aTimer=setInterval(beep,480)}else if(!on&&aTimer){clearInterval(aTimer);aTimer=null}}
  function kap(Tc){return 1.5*(19e-6-12e-6)*(Tc-20)/0.001}
  function defl(Tc){return EX*kap(Tc)*LM*LM/2*1000*10} /* 화면 px (1 mm = 10 px, 과장 EX배) */
  function draw(){c.clearRect(0,0,W,H);var d=defl(T),dS=defl(SET[mode]),show,on;
    if(mode==='iron'){show=Math.max(0,d-dS);on=d<dS}else{show=Math.min(d,dS);on=d>=dS}
    var kv=2*show/(L*L);
    c.fillStyle='#48484a';c.fillRect(X0-60,Y0-80,60,160);
    [[-9,'#d4a72c','놋쇠'],[9,'#8a8f96','철']].forEach(function(q){c.strokeStyle=q[1];c.lineWidth=18;c.beginPath();for(var i=0;i<=60;i++){var x=i/60*L,y=kv*x*x/2,sl=kv*x,n=1/Math.sqrt(1+sl*sl);var X=X0+x-sl*n*q[0]*0,Y=Y0+y+q[0]*n;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke();
      c.fillStyle=q[1];c.font='700 24px Pretendard Variable, system-ui';c.textAlign='left';c.fillText(q[2],X0+20,Y0+q[0]*4.6+(q[0]<0?-14:30))});
    var tipY=Y0+kv*L*L/2;
    var cy=mode==='iron'?Y0-20:Y0+dS+20;c.fillStyle='#FFD60A';c.beginPath();c.arc(X0+L,cy,10,0,6.2832);c.fill();c.fillStyle='#8e8e93';c.fillRect(X0+L-6,mode==='iron'?cy-120:cy+8,12,112);
    c.strokeStyle=on?'#FFD60A':'#6e6e73';c.lineWidth=4;c.beginPath();c.moveTo(X0+L,mode==='iron'?cy-120:cy+120);c.lineTo(X0+L+180,mode==='iron'?cy-120:cy+120);c.lineTo(X0+L+180,620);c.lineTo(X0-30,620);c.lineTo(X0-30,Y0+80);c.stroke();
    c.fillStyle='#3a3a3c';c.fillRect(X0+180,595,90,50);c.fillStyle='#fff';c.font='600 20px Pretendard Variable, system-ui';c.textAlign='center';c.fillText('전원',X0+225,627);
    if(mode==='iron'){c.fillStyle=on?'#FF453A':'#48484a';c.fillRect(X0+380,600,140,40);c.fillStyle='#fff';c.fillText('열선 '+(on?'켜짐':'꺼짐'),X0+450,627)}
    else{c.fillStyle=on?'#FF453A':'#48484a';c.beginPath();c.arc(X0+450,620,34,0,6.2832);c.fill();c.fillStyle='#fff';c.fillText(on?'따르릉!':'벨',X0+450,627)}
    $('#bmMsg').innerHTML=mode==='iron'?(on?'전기가 흘러 다리미가 데워져요.':'<b style="color:#FF9F0A">'+SET.iron+' ℃를 넘어 접점이 떨어졌어요.</b> 전기가 끊겨 더 뜨거워지지 않아요.'):(on?'<b style="color:#FF453A">'+SET.fire+' ℃가 넘어 접점에 닿았어요!</b> 경보가 울려요.':'평소에는 접점에 닿지 않아요.')
    alarmSet(mode==='fire'&&on)}
  $('#bmT').addEventListener('input',function(){T=+this.value;$('#bmTo').textContent=T+' ℃';draw()});
  $$('#sc-bim [data-bm]').forEach(function(b){b.addEventListener('click',function(){mode=b.dataset.bm;$$('#sc-bim [data-bm]').forEach(function(x){x.className='btn'+(x===b?'':' ghost')});draw()})});
  draw();reg('sc-bim',{leave:function(){alarmSet(false)}});
})();
}catch(e){console.warn(e)}

try{
/* 7. 액체의 열팽창 · 플라스크(색소 탄 물 250 g)를 50 ℃ 물중탕(물 2 kg)에 넣음
   물중탕도 열을 주면서 식으므로 열평형 온도 = (2000×50 + 250×20)/2250 ≈ 46.7 ℃ (그릇·공기로 빠지는 열은 무시)
   처음엔 유리가 먼저 데워져 커져서 수면이 살짝 내려갔다가, 물이 데워지면 올라감 */
(function(){var cv=$('#lqCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),RHO=[[20,.99820],[30,.99565],[40,.99222],[50,.98803],[60,.98320]],V0=250e3,A=Math.PI*4,BG=9.9e-6,t=0,run=false,rf=0,Tl=20,Tg=20,Tb=50,hist=[],DROP=2.5;
  function rho(T){for(var i=1;i<RHO.length;i++)if(T<=RHO[i][0]){var a=RHO[i-1],b=RHO[i],f=(T-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*f}return RHO[RHO.length-1][1]}
  function hmm(){return V0*((.99820/rho(Tl)-1)-BG*(Tg-20))/A}
  function draw(){c.clearRect(0,0,W,H);var h=hmm(),e=Math.min(1,t/DROP),dy=-(1-e*e*(3-2*e))*230,base=560,top0=300;
    /* 물중탕 비커: 뒤쪽 */c.fillStyle='rgba(255,255,255,.06)';c.fillRect(160,420,460,320);
    c.save();c.translate(0,dy);
    c.fillStyle='rgba(80,160,255,.85)';c.beginPath();c.moveTo(330,base-130);c.lineTo(450,base-130);c.lineTo(520,700);c.lineTo(260,700);c.closePath();c.fill();c.strokeStyle='#d1d1d6';c.lineWidth=5;c.stroke();
    c.fillStyle='#1c1c1e';c.fillRect(370,40,40,base-170);c.strokeStyle='#d1d1d6';c.lineWidth=3;c.strokeRect(370,40,40,base-170);
    var y=Math.max(44,top0-h);c.fillStyle='rgba(80,160,255,.95)';c.fillRect(382,y,16,base-130-y);
    c.strokeStyle='#FFD60A';c.setLineDash([8,6]);c.beginPath();c.moveTo(340,top0);c.lineTo(440,top0);c.stroke();c.setLineDash([]);label(c,'처음 높이',450,top0+8,'#FFD60A',22,'left');label(c,'색소를 탄 물 '+Tl.toFixed(1)+' ℃',390,650,'#fff',22);
    c.restore();
    /* 물중탕 물: 앞쪽 (반투명) */c.fillStyle=tColor(Tb,15,60);c.globalAlpha=.42;c.fillRect(164,470,452,266);c.globalAlpha=1;c.strokeStyle='#8e8e93';c.lineWidth=4;c.beginPath();c.moveTo(160,420);c.lineTo(160,740);c.lineTo(620,740);c.lineTo(620,420);c.stroke();
    steam(c,240,460,t,2,'rgba(255,255,255,.3)');steam(c,560,460,t+1,2,'rgba(255,255,255,.3)');label(c,'물중탕 (물 2 kg) '+Tb.toFixed(1)+' ℃',390,775,'#FFB36B',22);
    /* 물 입자 (확대 · 「과장」: 입자 사이 거리 변화를 30배) */
    var px=680,py=520,pw=380,ph=240,gs=1+30*(.99820/rho(Tl)-1),am=1.5+5*(Tl-20)/30;rr(c,px,py,pw,ph,16,'rgba(255,255,255,.05)');c.save();c.beginPath();c.roundRect(px,py,pw,ph,16);c.clip();
    for(var r=0;r<5;r++)for(var q=0;q<8;q++){var bx=px+pw/2+(q-3.5)*40*gs+am*Math.sin(t*13+q*1.7+r),by=py+ph/2+(r-2)*40*gs+am*Math.cos(t*11+q+r*2);dot(c,bx,by,13,tCol2(Tl,20,50))}
    c.restore();label(c,'플라스크 속 물 입자 「과장」',px,py-10,'#a1a1a6',20,'left');
    var gx=680,gy=80,gw=380,gh=360;c.strokeStyle='#8e8e93';c.lineWidth=2;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx,gy+gh);c.lineTo(gx+gw,gy+gh);c.stroke();
    function Y(v){return gy+gh*.85-v/320*gh*.8}c.setLineDash([6,6]);c.beginPath();c.moveTo(gx,Y(0));c.lineTo(gx+gw,Y(0));c.stroke();c.setLineDash([]);
    c.strokeStyle='#64D2FF';c.lineWidth=4;c.beginPath();hist.forEach(function(p,i){var x=gx+p[0]/60*gw;i?c.lineTo(x,Y(p[1])):c.moveTo(x,Y(p[1]))});c.stroke();
    label(c,'시간 →',gx+gw-40,gy+gh+28,'#a1a1a6',20);label(c,'수면 높이',gx+6,gy-12,'#a1a1a6',20,'left');
    $('#lqH').textContent=(h>=0?'+':'')+h.toFixed(1)+' mm'}
  function loop(tt){var last=loop.l||tt,dt=Math.min(.05,(tt-last)/1000);loop.l=tt;if(!run)return;t+=dt;
    if(t>DROP){var Q=(Tb-Tl)*dt/10;Tl+=Q;Tb=50-250/2000*(Tl-20);Tg+=(Tb-Tg)*dt/1.5}hist.push([t,hmm()]);draw();if(t<60)rf=requestAnimationFrame(loop);else run=false}
  function reset(){run=false;cancelAnimationFrame(rf);t=0;Tl=Tg=20;Tb=50;hist=[];draw()}
  $('#lqGo').addEventListener('click',function(){reset();t=.0001;run=true;loop.l=0;rf=requestAnimationFrame(loop)});$('#lqRe').addEventListener('click',reset);
  reset();reg('sc-liq',{leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}



try{(function(){var sv=$('#qbSvg');if(!sv)return;
  var s='<rect x="100" y="40" width="40" height="120" fill="#48484a"/><rect x="140" y="80" width="620" height="18" fill="#c87533"/><rect x="140" y="98" width="620" height="18" fill="#8a8f96"/>';
  s+=TX(800,96,'구리','#c87533',28,'start')+TX(800,126,'철','#a1a1a6',28,'start')+'<path d="M450 190 q-16 -26 0 -52 q16 26 0 52" fill="#FF6A3D"/>';sv.innerHTML=s})()}catch(e){console.warn(e)}

try{(function(){var p=$('#u7Pick');if(!p)return;
  var JAR_IMG=new Image();JAR_IMG.src='../../assets/img/jam-jar.png';
  var HAND_IMG=new Image();HAND_IMG.src='../../assets/img/hand-twist-jar.png';
  /* 모든 길이 변화는 눈에 보이게 「과장」해서 그림. 계절: 0(겨울) ~ 1(여름) */
  function season(t){return .5-.5*Math.cos(t*.7)}
  function sname(f){return f<.3?'겨울':f>.7?'여름':'봄·가을'}
  function sky(c,f){c.fillStyle='rgba(255,200,80,'+(.12*f)+')';c.fillRect(40,100,1000,460);c.fillStyle='rgba(120,170,255,'+(.12*(1-f))+')';c.fillRect(40,100,1000,460);
    label(c,sname(f)+' · 기온 '+(-10+45*f).toFixed(0)+' ℃',90,140,f>.5?'#FF9F0A':'#64D2FF',30,'left');label(c,'길이 변화는 「과장」',1000,140,'#8e8e93',22,'right');thermoH(c,430,131,230,f)}
  /* 가로 온도계: 계절 이름 옆 빈 줄에 두어 그림과 겹치지 않게 (-10 ℃ ~ 35 ℃) */
  function thermoH(c,x,y,w,f){f=Math.max(0,Math.min(1,f));var col=f>.5?'#FF453A':'#64D2FF';rr(c,x,y-9,w,18,9,'#3a3a3c');c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;c.beginPath();c.roundRect(x,y-9,w,18,9);c.stroke();
    c.fillStyle=col;c.fillRect(x-4,y-4,(w-8)*f+8,8);dot(c,x-8,y,14,col);c.strokeStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(x-8,y,14,0,6.2832);c.stroke();
    c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1.5;for(var k=0;k<=9;k++){var tx=x+(w-8)*k/9;c.beginPath();c.moveTo(tx,y+10);c.lineTo(tx,y+16);c.stroke()}label(c,'−10',x,y+36,'#8e8e93',15);label(c,'35 ℃',x+w-8,y+36,'#8e8e93',15)}
  canvasPicks(p,$('#u7Panels'),[
    {btn:'철로의 틈',how:['열팽창'],lines:['기온이 오르면 레일이 늘어나 틈이 좁아지고, 겨울에는 줄어들어 틈이 넓어져요.','그래서 여름에도 레일이 휘지 않아요. (레일 25 m가 약 13 mm 늘어남)'],draw:function(c,W,H,t){var f=season(t),ex=f*30,gp=34-ex,mm=15-13.5*f;sky(c,f);
      for(var i=0;i<10;i++)rr(c,80+i*95,380,50,150,6,'#6b4a2b');var g=c.createLinearGradient(0,400,0,430);g.addColorStop(0,'#d1d4d8');g.addColorStop(1,'#6e7378');c.fillStyle=g;
      [400,470].forEach(function(y){c.fillRect(60,y,520-gp/2-60,26);c.fillRect(520+gp/2,y,1000-520-gp/2,26)});
      c.strokeStyle='#FFD60A';c.lineWidth=2;c.beginPath();c.moveTo(520-gp/2,392);c.lineTo(520-gp/2,374);c.moveTo(520+gp/2,392);c.lineTo(520+gp/2,374);c.stroke();label(c,'틈 '+mm.toFixed(1)+' mm',520,360,'#FFD60A',26)}},
    {btn:'다리 이음매',how:['열팽창'],lines:['다리가 늘어나도 갈라지지 않도록 톱니 모양 이음매를 둬요.','여름에는 틈이 좁아지고 겨울에는 넓어져요.'],draw:function(c,W,H,t){var f=season(t),ex=f*40;sky(c,f);
      c.fillStyle='#6e6e73';c.fillRect(60,330,420+ex,90);c.fillRect(620-ex,330,420+ex,90);
      for(var k=0;k<5;k++){c.fillStyle='#8a8f96';c.fillRect(480+ex,340+k*16,60,10);c.fillRect(560-ex,348+k*16,60,10)}
      rr(c,200,420,60,140,6,'#48484a');rr(c,820,420,60,140,6,'#48484a');label(c,'이음매',550,470,'#FFD60A',26)}},
    {btn:'가스관의 굽은 부분',how:['열팽창'],lines:['관이 늘어나면 굽은 부분이 조금 휘어서','관이 터지거나 부서지지 않게 해요.'],draw:function(c,W,H,t){var f=season(t),ex=f*40;sky(c,f);
      c.strokeStyle='#c9a227';c.lineWidth=26;c.lineJoin='round';c.beginPath();c.moveTo(60,450);c.lineTo(420+ex/2,450);c.lineTo(440+ex/2,250-ex*.3);c.lineTo(640-ex/2,250-ex*.3);c.lineTo(660-ex/2,450);c.lineTo(1020,450);c.stroke();
      label(c,'굽은 부분이 휘며 늘어난 길이를 받아 줘요',540,210-ex*.3,'#FFD60A',24)}},
    {btn:'철근 콘크리트',how:['열팽창'],lines:['철근과 콘크리트는 열팽창 정도가 비슷해서 함께 늘어나고 줄어들어요.','그래서 온도가 바뀌어도 사이에 틈이 생기지 않아요.'],draw:function(c,W,H,t){var f=season(t),e=f-.5;sky(c,f);
      /* 블록 하나: cx 가운데, 콘크리트는 반쪽 길이 220+e*24 만큼, 막대는 kb배 만큼 늘어남 */
      function block(cx,kb,bar){var hw=220+e*24,top=225,bot=405,sock=190+e*20,bl=190+e*20*kb,d=bl-sock;
        rr(c,cx-hw,top,2*hw,bot-top,10,'#9a9a9e');c.save();c.beginPath();c.roundRect(cx-hw,top,2*hw,bot-top,10);c.clip();
        for(var g=0;g<40;g++)dot(c,cx-hw+(((Math.abs(Math.sin(g*12.9898+4.1)*43758.5453)%1)*(2*hw))),top+(((Math.abs(Math.sin(g*78.233+1.3)*24634.6345)%1)*(bot-top))),2,'rgba(0,0,0,.12)');
        [300,345].forEach(function(y){c.fillStyle='#1c1c1e';if(d<0)c.fillRect(cx-sock,y-2,2*sock,18);c.fillStyle=bar;c.fillRect(cx-bl,y,2*bl,14);
          if(d>1.5){c.strokeStyle='#2a2a2e';c.lineWidth=2.5;[-1,1].forEach(function(s2){var x0=cx+s2*sock,y0=y+7;for(var br=0;br<3;br++){var px=x0,py=y0;c.beginPath();c.moveTo(px,py);
              for(var i=0;i<5;i++){px+=s2*(3+d*.35);py+=(br-1)*(4+d*.3)+(i%2?5:-5);c.lineTo(px,py)}c.stroke()}})}});
        c.restore();return d}
      var dL=block(300,1,'#7a4a2c'),dR=block(790,4,'#c9a227');
      label(c,'철근 + 콘크리트',300,450,'#d1d1d6',24);label(c,'함께 늘어나고 줄어들어 틈이 없어요',300,486,'#30D158',20);
      label(c,'많이 늘어나는 재료였다면',790,450,'#d1d1d6',24);
      label(c,Math.abs(dR)>2?(dR>0?'더 늘어나 밀어서 금이 생겨요':'더 줄어들어 끝에 틈이 생겨요'):'온도가 바뀌면 틈·금이 생겨요',790,486,Math.abs(dR)>2?'#FF453A':'#a1a1a6',20)}},
    {btn:'안 열리는 병뚜껑',how:['열팽창'],lines:['금속 뚜껑은 유리병보다 많이 팽창해요.','뚜껑에 뜨거운 물을 부으면 뚜껑이 커져 틈이 생기고, 돌리면 쉽게 열려요.'],draw:function(c,W,H,t){
      var L=12,tt=t%L,ph=tt<2?0:tt<5.5?1:tt<9?2:3,heat=Math.max(0,Math.min(1,(tt-2.3)/2.5)),gw=heat*10,rot=ph>=2?(tt-5.5)*1.6:0,lift=ph===3?Math.min(1,(tt-9)/1)*34:0,cx=420;
      /* 유리 잼 병 (jam-jar.png): H=340 → W=198, 뚜껑 높이 73 */
      var sy=340/560,JW=327*sy,JH=340,JX=cx-JW/2,JY=640-JH,LIDH=120*sy,lidBot=JY+LIDH;
      var hot=ph===1||ph===2?heat:0,hasJar=JAR_IMG.complete&&JAR_IMG.naturalWidth>0,hasHand=HAND_IMG.complete&&HAND_IMG.naturalWidth>0;
      /* 병 몸통 (뚜껑 아래부터) */
      if(hasJar){c.save();c.beginPath();c.rect(JX-2,JY+LIDH-1,JW+4,JH-LIDH+1);c.clip();c.drawImage(JAR_IMG,JX,JY,JW,JH);c.restore()}
      else{var g=c.createLinearGradient(cx-100,0,cx+100,0);g.addColorStop(0,'rgba(150,200,215,.55)');g.addColorStop(.3,'rgba(230,250,255,.7)');g.addColorStop(1,'rgba(120,170,190,.5)');c.fillStyle=g;c.beginPath();c.roundRect(cx-100,JY+LIDH,200,JH-LIDH,36);c.fill();c.fillStyle='rgba(240,180,60,.85)';c.beginPath();c.roundRect(cx-88,JY+LIDH+30,176,JH-LIDH-52,30);c.fill();label(c,'잼',cx,JY+JH-100,'#5a3000',30)}
      /* 금속 뚜껑: 뜨거우면 붉어지고 지름이 커지며(팽창) 위로 든다 */
      var lw=(288*sy/2)*(1+gw/100),lh=LIDH*(1+gw/200),lyb=lidBot-lift,lyt=lyb-lh;
      if(hasJar){c.save();c.beginPath();c.rect(JX-30,lyt-1,JW+60,lh+2);c.clip();c.drawImage(JAR_IMG,0,0,327,120,cx-lw,lyt,2*lw,lh);c.restore()}
      else{var lg=c.createLinearGradient(cx-lw,0,cx+lw,0);lg.addColorStop(0,'#5d636a');lg.addColorStop(.35,'#b9bdc2');lg.addColorStop(.6,'#e5e8eb');lg.addColorStop(1,'#4d5258');c.fillStyle=lg;c.fillRect(cx-lw,lyt,2*lw,lh)}
      if(hot>.02){c.save();c.beginPath();c.roundRect(cx-lw+7,lyt+4,2*lw-14,lh-8,10);c.clip();c.fillStyle='rgba(255,100,40,'+(.40*hot)+')';c.fillRect(cx-lw,lyt,2*lw,lh);c.restore()}
      /* 돌리는 모습: 세로 홈이 rot 에 따라 옆으로 흐른다 */
      if(ph>=2){c.save();c.beginPath();c.rect(cx-lw+8,lyt+4,2*lw-16,lh-8);c.clip();c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=3;
        for(var a2=0;a2<16;a2++){var ang=rot+a2/16*6.2832,xx=cx+lw*Math.sin(ang);if(Math.cos(ang)>0){c.beginPath();c.moveTo(xx,lyt+4);c.lineTo(xx,lyb-4);c.stroke()}}c.restore()}
      /* 뚜껑 위로 부드럽게 오르는 김 */
      if(hot>.2&&ph<3)for(var sI=0;sI<4;sI++){var sp=(t*.35+sI/4)%1;c.strokeStyle='rgba(255,255,255,'+(.4*hot*Math.sin(sp*Math.PI))+')';c.lineWidth=4;c.beginPath();for(var j=0;j<=10;j++){var yy=lyt-10-sp*90-j*6,xx2=cx-60+sI*40+6*Math.sin(j*.8+t*2+sI);j?c.lineTo(xx2,yy):c.moveTo(xx2,yy)}c.stroke()}
      /* 주전자: 몸통·뚜껑·손잡이·주둥이, 주둥이 끝에서 뜨거운 물줄기가 뚜껑 위로 */
      if(ph===1){var kx=168,ky=158,ka=.38,ca=Math.cos(ka),sa=Math.sin(ka);c.save();c.translate(kx,ky);c.rotate(ka);
        var kg=c.createLinearGradient(-80,0,80,0);kg.addColorStop(0,'#7d838a');kg.addColorStop(.45,'#e2e6ea');kg.addColorStop(1,'#6d737a');c.fillStyle=kg;
        c.beginPath();c.moveTo(-70,-40);c.quadraticCurveTo(-82,40,-50,60);c.lineTo(50,60);c.quadraticCurveTo(82,40,70,-40);c.closePath();c.fill();
        c.fillStyle='#b8bec4';c.beginPath();c.ellipse(0,-40,70,12,0,0,6.2832);c.fill();c.fillStyle='#3a3a3c';c.beginPath();c.ellipse(0,-50,14,7,0,0,6.2832);c.fill();
        c.strokeStyle='#3a3a3c';c.lineWidth=10;c.beginPath();c.moveTo(-74,-20);c.quadraticCurveTo(-120,0,-72,40);c.stroke();
        c.fillStyle=kg;c.beginPath();c.moveTo(62,10);c.lineTo(122,-34);c.lineTo(130,-24);c.lineTo(66,34);c.closePath();c.fill();c.restore();
        var tx=kx+ca*126-sa*(-29),ty=ky+sa*126+ca*(-29),ex=cx-30,ey=lyt+2;
        c.strokeStyle='rgba(255,120,50,.9)';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+50,ty+10,ex,ey);c.stroke();
        c.strokeStyle='rgba(255,190,120,.8)';c.lineWidth=3;c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+50,ty+10,ex,ey);c.stroke();
        for(var dI=0;dI<10;dI++){var pp=(t*1.6+dI/10)%1,side=dI%2?1:-1;dot(c,cx+side*(lw-4),lyt+6+pp*30,4,'rgba(255,140,70,'+(1-pp)+')')}}
      /* 손 (hand-twist-jar.png): 뚜껑을 위에서 감싸 쥐고 돌린다. 물을 부을 때(ph1)는 비켜 있다 */
      if(ph!==1&&hasHand){var hs=.56,hdya=lyt+lh*.5;
        c.save();c.translate(cx,hdya+4);c.rotate((ph>=2?.06*Math.sin(rot*1.1):0));c.scale(hs,hs);c.drawImage(HAND_IMG,-200,-430);c.restore()}
      /* 둥근 화살표: 돌리는 방향 */
      if(ph>=2&&ph<3){c.strokeStyle='#FFD60A';c.lineWidth=6;c.lineCap='round';c.beginPath();c.ellipse(cx,lyb+4,lw+30,26,0,.15*Math.PI,.85*Math.PI);c.stroke();
        var aa=.85*Math.PI,ax=cx+(lw+30)*Math.cos(aa),ay=lyb+4+26*Math.sin(aa);c.fillStyle='#FFD60A';c.beginPath();c.moveTo(ax-16,ay-4);c.lineTo(ax+6,ay-16);c.lineTo(ax+4,ay+10);c.closePath();c.fill()}
      /* 확대 원: 유리병 입구 vs 금속 뚜껑 나사산 사이의 틈 */
      var ZX=850,ZY=300,ZR=120;
      c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=2.5;c.beginPath();c.moveTo(cx+lw+2,lyt+lh*.5);c.lineTo(ZX-ZR,ZY+16);c.stroke();
      c.fillStyle='rgba(255,214,10,.95)';c.beginPath();c.arc(cx+lw,lyt+lh*.5,7,0,6.2832);c.fill();
      c.save();c.beginPath();c.arc(ZX,ZY,ZR,0,6.2832);c.clip();c.fillStyle='#111116';c.fillRect(ZX-ZR,ZY-ZR,2*ZR,2*ZR);
      c.fillStyle='rgba(200,235,245,.85)';c.fillRect(ZX-ZR,ZY-ZR,ZR*.7,2*ZR);for(var th=0;th<5;th++){c.beginPath();c.moveTo(ZX-ZR*.3,ZY-90+th*44);c.lineTo(ZX-ZR*.3+16,ZY-78+th*44);c.lineTo(ZX-ZR*.3,ZY-66+th*44);c.fill()}
      var mx=ZX-ZR*.3+4+gw*3.2;c.fillStyle='#9aa0a6';c.fillRect(mx+16,ZY-ZR,ZR*2,2*ZR);for(var th2=0;th2<5;th2++){c.beginPath();c.moveTo(mx+16,ZY-100+th2*44);c.lineTo(mx,ZY-88+th2*44);c.lineTo(mx+16,ZY-76+th2*44);c.fill()}
      c.restore();c.strokeStyle='#d2d2d7';c.lineWidth=4;c.beginPath();c.arc(ZX,ZY,ZR,0,6.2832);c.stroke();
      label(c,'유리병 입구',ZX-64,ZY+ZR+34,'#9fd6e0',19);label(c,'금속 뚜껑',ZX+64,ZY+ZR+34,'#c7c7cc',19);
      if(gw>2&&ph<3)tag(c,'틈이 생겨요',ZX,ZY-ZR-18,'#FFD60A',20);else if(ph===0)tag(c,'꽉 맞물림',ZX,ZY-ZR-18,'#a1a1a6',20);
      tag(c,['꽉 끼어서 안 돌아가요','① 뚜껑에 뜨거운 물을 부어요','② 뚜껑을 돌려요','③ 열렸어요!'][ph],500,60,ph===3?'#30D158':'#FFD60A',26)}},
    {btn:'나무통의 금속 테',how:['열팽창'],lines:['금속 테를 가열해 늘린 뒤 나무통에 끼워요.','식으면 테가 줄어들며 통을 꽉 조여 액체가 새지 않아요.'],draw:function(c,W,H,t){var L=13,tt=t%L,cx=600,Y0=250,Y1=560,
      R=function(y){return 120+24*Math.sin(Math.PI*(y-Y0)/(Y1-Y0))},R0=132,heat=tt<4?tt/4:tt<7?1:Math.max(0,1-(tt-7)/4),rr0=R0+10*heat,
      x,y,around=false;if(tt<4){x=230;y=360}else if(tt<5.5){var u=(tt-4)/1.5;x=230+(cx-230)*u;y=360-(u*(1-u))*260+(Y0-30-360)*u}else{x=cx;var yt=Y0+(Y1-Y0)*Math.asin(Math.min(1,(rr0-120)/24))/Math.PI,u2=Math.min(1,(tt-5.5)/1.5);y=Y0-30+(yt-Y0+30)*u2;around=y>Y0-4}
      var ringR=around?Math.max(R(y),rr0):rr0,ry=ringR*.2,col='rgb('+Math.round(110+145*heat)+','+Math.round(116-40*heat)+','+Math.round(122-80*heat)+')';
      function ring(a0,a1){c.strokeStyle=col;c.lineWidth=14;c.beginPath();c.ellipse(x,y,ringR,ry,0,a0,a1);c.stroke();if(heat>.3){c.strokeStyle='rgba(255,120,40,'+(.4*heat)+')';c.lineWidth=22;c.beginPath();c.ellipse(x,y,ringR,ry,0,a0,a1);c.stroke()}}
      if(around)ring(Math.PI,2*Math.PI);
      /* 나무통 */c.fillStyle='#8a6440';c.beginPath();c.moveTo(cx-R(Y0),Y0);for(var yy=Y0;yy<=Y1;yy+=10)c.lineTo(cx-R(yy),yy);c.lineTo(cx+R(Y1),Y1);for(var yy2=Y1;yy2>=Y0;yy2-=10)c.lineTo(cx+R(yy2),yy2);c.closePath();c.fill();
      for(var k=-5;k<=5;k++){c.strokeStyle='#5a3d22';c.lineWidth=3;c.beginPath();for(var y3=Y0;y3<=Y1;y3+=10){var xx=cx+R(y3)*Math.sin(k/6*1.4);y3===Y0?c.moveTo(xx,y3):c.lineTo(xx,y3)}c.stroke()}
      c.fillStyle='#a07a52';c.beginPath();c.ellipse(cx,Y0,R(Y0),R(Y0)*.2,0,0,6.2832);c.fill();c.strokeStyle='#5a3d22';c.lineWidth=3;c.stroke();
      if(around)ring(0,Math.PI);else ring(0,2*Math.PI);
      if(tt<4){for(var f=0;f<7;f++){var an=f/7*Math.PI;flame(c,x+ringR*Math.cos(an)*.9,y+ry*Math.sin(an)+60,.35,t,f)}rr(c,x-150,y+70,300,14,6,'#2c2c2e')}
      label(c,tt<4?'테를 가열하면 늘어나요':tt<7?'늘어난 테를 통에 끼워요':'식으면 줄어들어 통을 꽉 조여요',540,140,'#FFD60A',28);label(c,'「과장」',1000,140,'#8e8e93',22,'right')}}],'sc-use7');
})()}catch(e){console.warn(e)}

/* ---------- 표지: 노을 속 철길 위를 달리는 기차와 전깃줄 · 틈이나 늘어짐을 강조하지 않음 ---------- */
COVER=function(c,W,H,t){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1b1035');g.addColorStop(.5,'#c2523a');g.addColorStop(.75,'#f0a04b');g.addColorStop(1,'#2a1a14');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.save();c.translate(0,-100);
  dot(c,1400,560,110,'rgba(255,220,150,.9)');sparkles(c,W,300,t,30,'#fff',7);
  c.fillStyle='#2a1a14';c.fillRect(0,700,W,480);for(var i=0;i<24;i++)rr(c,i*84,740,50,40,4,'#4a3020');c.fillStyle='#b9bec4';c.fillRect(0,730,W,10);c.fillRect(0,770,W,10);
  [300,1000,1700].forEach(function(x){c.fillStyle='#1a1010';c.fillRect(x-6,320,12,410);c.fillRect(x-60,330,120,8)});
  c.strokeStyle='#120a0a';c.lineWidth=3;[0,1].forEach(function(k){c.beginPath();c.moveTo(-100,334);[300,1000,1700,2400].forEach(function(x,i){var px=i?[300,1000,1700,2400][i-1]:-400;c.quadraticCurveTo((px+x)/2,334+60+3*Math.sin(t+k),x,334)});c.stroke()});
  var tx=((t*260)%(W+1400))-1400;for(var k2=0;k2<4;k2++){var x0=tx+k2*330;rr(c,x0,560,310,160,18,k2?'#2f6fae':'#e04848');for(var w=0;w<4;w++)rr(c,x0+20+w*72,590,50,50,6,'rgba(255,230,160,.85)');dot(c,x0+60,724,22,'#111');dot(c,x0+250,724,22,'#111')}c.restore()};
END=[
 function(c,w,h,t){var f=.5-.5*Math.cos(t),sp=52*(1+.25*f),am=2+6*f;for(var r=0;r<3;r++)for(var i=0;i<5;i++)dot(c,w/2+(i-2)*sp+am*Math.sin(t*14+i+r),h/2-10+(r-1)*sp*.8+am*Math.cos(t*12+i*2+r),18,tCol2(f,0,1));label(c,'「과장」',w-10,h-10,'#8e8e93',18,'right')},
 function(c,w,h,t){var f=.5-.5*Math.cos(t),k=f*.9;c.save();c.translate(60,170);for(var j=0;j<2;j++){c.strokeStyle=j?'#8a8f96':'#c9a227';c.lineWidth=16;c.beginPath();var R=320/Math.max(k,.001);if(k<.01){c.moveTo(0,j*16);c.lineTo(340,j*16)}else{c.arc(170*0+0,-R+j*16,R,Math.PI/2,Math.PI/2-340/R,true)}c.stroke()}c.restore();label(c,'놋쇠',40,140,'#c9a227',20,'left');label(c,'철',40,230,'#8a8f96',20,'left');flame(c,230,280,.3,t)},
 function(c,w,h,t){var f=.5-.5*Math.cos(t*.8),ex=f*24;c.fillStyle='#b9bec4';c.fillRect(20,150,200+ex,16);c.fillRect(260-ex*0,150,200,16);c.fillRect(20,190,200+ex,16);c.fillRect(260,190,200,16);label(c,'틈',240,130,'#FFD60A',22);thermoC(c,440,40,90,f,'#FF453A')}];
