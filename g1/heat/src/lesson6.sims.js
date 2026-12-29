/* ============================================================
   열 6차시 · 비열 (실제 비열 J/(kg·K): 물 4186, 바닷물 3990, 식용유 1970, 모래 830, 철 450)
   - 모래와 바닷물: C dT/dt = 햇볕 − G(T − 공기 온도), 같은 질량 1 kg
   - 물과 식용유: C = m·c + 비커(45 J/K), 가열 장치가 각 비커에 158 W, 공기로 0.8 W/K
   ============================================================ */


try{
/* 6. 모래와 바닷물의 하루 */
(function(){var cv=$('#bcCv');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),Cs=830,Cw=3990,G=.1,SM=2.0,run=false,rf=0,t=6,hist=[],Ts=24,Tw=24;
  function air(h){return 22+5*Math.sin((h-9)/24*2*Math.PI)}
  function sun(h){return (h%24)>6&&(h%24)<18?SM*Math.sin(Math.PI*((h%24)-6)/12):0}
  function step(dh){var dt=dh*3600,n=20;for(var k=0;k<n;k++){var h=t+dh*k/n,S=sun(h),A=air(h);Ts+=dt/n*(S-G*(Ts-A))/Cs;Tw+=dt/n*(S-G*(Tw-A))/Cw}t+=dh;hist.push([t,Ts,Tw])}
  function X(h){return 80+(h-6)/24*(W-120)}function Y(T){return H-60-(T-15)/35*300}
  function draw(){c.clearRect(0,0,W,H);var h=t%24,day=h>6&&h<18;
    c.fillStyle=day?'#5aa9e6':'#0b1630';c.fillRect(0,0,W,300);
    if(day){var a=Math.PI*(h-6)/12;c.fillStyle='#FFD60A';c.beginPath();c.arc(550-420*Math.cos(a),260-200*Math.sin(a),34,0,6.2832);c.fill()}
    c.fillStyle='#E3B04B';c.fillRect(0,230,560,70);c.fillStyle='#2f6fae';c.fillRect(560,230,540,70);
    c.font='700 30px Pretendard Variable, system-ui';c.textAlign='center';c.fillStyle='#3a2000';c.fillText('모래 '+Ts.toFixed(1)+' ℃',280,275);c.fillStyle='#fff';c.fillText('바닷물 '+Tw.toFixed(1)+' ℃',830,275);
    c.strokeStyle='#48484a';c.lineWidth=1;c.fillStyle='#a1a1a6';c.font='600 20px Pretendard Variable, system-ui';
    for(var T=15;T<=50;T+=5){c.beginPath();c.moveTo(80,Y(T));c.lineTo(W-40,Y(T));c.stroke();c.textAlign='right';c.fillText(T,70,Y(T)+7)}
    for(var hh=6;hh<=30;hh+=6){c.textAlign='center';c.fillText((hh%24)+'시',X(hh),H-28)}
    [[1,'#E3B04B'],[2,'#64D2FF']].forEach(function(q){c.strokeStyle=q[1];c.lineWidth=5;c.beginPath();hist.forEach(function(p,i){i?c.lineTo(X(p[0]),Y(p[q[0]])):c.moveTo(X(p[0]),Y(p[q[0]]))});c.stroke()});
    /* 모래-바닷물 차이가 가장 큰 때: 낮(모래가 더 뜨거움)과 밤(모래가 더 차가움) */
    var dmx=null,nmx=null;hist.forEach(function(p){var d=p[1]-p[2];if(d>0&&(!dmx||d>dmx[1]-dmx[2]))dmx=p;if(d<0&&(!nmx||d<nmx[1]-nmx[2]))nmx=p});
    [[dmx,'낮 최대 차이','#FF9F0A'],[nmx,'밤 최대 차이','#BF5AF2']].forEach(function(q){var p=q[0];if(!p||Math.abs(p[1]-p[2])<1)return;var x=X(p[0]);c.strokeStyle=q[2];c.lineWidth=3;c.setLineDash([6,6]);c.beginPath();c.moveTo(x,Y(p[1]));c.lineTo(x,Y(p[2]));c.stroke();c.setLineDash([]);
      dot(c,x,Y(p[1]),8,'#E3B04B');dot(c,x,Y(p[2]),8,'#64D2FF');var ym=(Y(p[1])+Y(p[2]))/2;label(c,q[1]+' '+Math.abs(p[1]-p[2]).toFixed(1)+' ℃ ('+Math.floor(p[0]%24)+'시)',x+(x>W-300?-12:12),ym+8,q[2],22,x>W-300?'right':'left')});
    /* 낮에는 모래 위 아지랑이, 바다는 물결 */
    if(day){c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=3;for(var k2=0;k2<6;k2++){c.beginPath();for(var yy=0;yy<60;yy+=4){var xx=60+k2*85+6*Math.sin(yy/8+performance.now()/300+k2);yy?c.lineTo(xx,225-yy):c.moveTo(xx,225-yy)}c.stroke()}}
    c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=3;for(var w2=0;w2<3;w2++){c.beginPath();for(var xx2=560;xx2<W;xx2+=6){var yy2=240+w2*18+4*Math.sin(xx2/30+performance.now()/400+w2);xx2>560?c.lineTo(xx2,yy2):c.moveTo(xx2,yy2)}c.stroke()}
    $('#bcClock').textContent=Math.floor(h)+'시';$('#bcS').textContent=Ts.toFixed(1)+' ℃';$('#bcW').textContent=Tw.toFixed(1)+' ℃'}
  function reset(){run=false;cancelAnimationFrame(rf);t=6;Ts=Tw=24;hist=[[6,24,24]];draw()}
  function idle(){if(!run&&$('#sc-beach').classList.contains('active'))draw();irf=requestAnimationFrame(idle)}var irf=0;
  function loop(ts){var last=loop.l||ts,dt=Math.min(.05,(ts-last)/1000);loop.l=ts;if(!run)return;/* 하루 24시간을 약 24초에 */var n=Math.max(1,Math.round(dt/.0125));for(var k=0;k<n;k++)if(t<30)step(dt/n);draw();if(t<30)rf=requestAnimationFrame(loop);else{run=false;draw()}}
  $('#bcGo').addEventListener('click',function(){reset();run=true;loop.l=0;rf=requestAnimationFrame(loop)});$('#bcRe').addEventListener('click',reset);
  reset();reg('sc-beach',{enter:function(){cancelAnimationFrame(irf);irf=requestAnimationFrame(idle)},leave:function(){run=false;cancelAnimationFrame(rf);cancelAnimationFrame(irf)}});
})();
}catch(e){console.warn(e)}

try{
/* 6. 탐구 · 물과 식용유 */
(function(){var G=$('#e6G');if(!G)return;
  var W=960,H=480,c=hiDPI(G,W,H),P=158,GL=.8,CB=45,t=0,Tw=20,To=20,hist=[],run=false,heat=true,rf=0,TEND=100;
  function C(){return [(+$('#e6Mw').value)/1000*4186+CB,(+$('#e6Mo').value)/1000*1970+CB]}
  function X(s){return 70+s/300*(W-170)}function Y(T){return H-50-(T-20)/60*(H-80)}
  function draw(){c.clearRect(0,0,W,H);c.strokeStyle='#48484a';c.lineWidth=1;c.fillStyle='#a1a1a6';c.font='600 20px Pretendard Variable, system-ui';
    for(var T=20;T<=80;T+=10){c.beginPath();c.moveTo(70,Y(T));c.lineTo(W-30,Y(T));c.stroke();c.textAlign='right';c.fillText(T,60,Y(T)+7)}
    for(var s=0;s<=300;s+=50){c.textAlign='center';c.fillText(s,X(s),H-22)}c.fillText('시간(초)',W-70,H-2);c.textAlign='left';c.fillText('온도(℃)',8,22);
    c.fillStyle='rgba(255,69,58,.12)';c.fillRect(X(0),20,X(100)-X(0),H-70);c.fillStyle='#FF453A';c.textAlign='center';c.fillText('가열',X(50),40);
    [[1,'#64D2FF','물'],[2,'#E3B04B','식용유']].forEach(function(q){c.strokeStyle=q[1];c.lineWidth=5;c.beginPath();hist.forEach(function(p,i){i?c.lineTo(X(p[0]),Y(p[q[0]])):c.moveTo(X(p[0]),Y(p[q[0]]))});c.stroke();
      if(hist.length>1){var l=hist[hist.length-1];c.fillStyle=q[1];c.textAlign='left';c.font='700 24px Pretendard Variable, system-ui';c.fillText(q[2]+' '+l[q[0]].toFixed(1)+'℃',X(l[0])+10,Y(l[q[0]])+(q[0]===1?28:-12));c.font='600 20px Pretendard Variable, system-ui'}});
    $('#e6Tw').textContent=Tw.toFixed(1)+' ℃';$('#e6To').textContent=To.toFixed(1)+' ℃'}
  function loop(tt){var last=loop.l||tt,dt=Math.min(.05,(tt-last)/1000);loop.l=tt;if(!run)return;var sim=dt*12,cc=C(),n=10;
    for(var k=0;k<n;k++){var h=sim/n,p=(heat&&t<100)?P:0;Tw+=h*(p-GL*(Tw-20))/cc[0];To+=h*(p-GL*(To-20))/cc[1];t+=h}
    hist.push([t,Tw,To]);draw();if(t<TEND)rf=requestAnimationFrame(loop);else run=false}
  function reset(){run=false;cancelAnimationFrame(rf);t=0;Tw=To=20;hist=[[0,20,20]];TEND=100;draw()}
  $('#e6Go').addEventListener('click',function(){reset();heat=true;run=true;loop.l=0;rf=requestAnimationFrame(loop)});
  $('#e6Cool').addEventListener('click',function(){if(t<1)return;TEND=300;if(!run){run=true;loop.l=0;rf=requestAnimationFrame(loop)}});
  $('#e6Re').addEventListener('click',reset);
  ['e6Mw','e6Mo'].forEach(function(id){$('#'+id).addEventListener('input',function(){$('#'+id+'o').textContent=this.value+' g';reset()})});
  reset();
  /* 실험 장치 모션: 액체 높이 = 질량 ÷ 밀도(물 1.00, 식용유 0.92 g/mL), 입자 빠르기 ∝ √절대온도, 가열 중에만 가열판이 빨갛게 */
  var cv=$('#e6Cv'),BW=1000,BH=250,b=hiDPI(cv,BW,BH),at=0;
  function rig(){b.clearRect(0,0,BW,BH);var on=run&&heat&&t<100;
    rr(b,160,206,680,30,8,'#48484a');var hg=on?'rgba(255,'+Math.round(80+40*Math.sin(at*6))+',40,.95)':'#5a5a5e';rr(b,200,194,600,12,6,hg);
    if(on){var g=b.createLinearGradient(0,194,0,150);g.addColorStop(0,'rgba(255,90,40,.35)');g.addColorStop(1,'rgba(255,90,40,0)');b.fillStyle=g;b.fillRect(200,150,600,44)}
    label(b,on?'가열 중':(t>=100?'불 끔 · 식는 중':'가열 장치'),500,228,'#fff',20);
    [[300,'#7cc4ff','물',+$('#e6Mw').value/1.00,Tw],[700,'#E3B04B','식용유',+$('#e6Mo').value/.92,To]].forEach(function(q,qi){var x=q[0],h=q[3]*.42,top=188-h;
      var mg=b.createLinearGradient(x-80,0,x+80,0);mg.addColorStop(0,'#6b7077');mg.addColorStop(.4,'#c9ced3');mg.addColorStop(1,'#5d6268');b.fillStyle=mg;b.beginPath();b.roundRect(x-80,40,160,154,10);b.fill();
      b.fillStyle=q[1];b.globalAlpha=.85;b.fillRect(x-70,top,140,188-top);b.globalAlpha=1;
      var sp=40*Math.sqrt((q[4]+273)/293)*(1+(q[4]-20)/25);for(var i=0;i<14;i++){var a1=Math.sin(i*12.9+qi)*4375.5;a1-=Math.floor(a1);var px=x-64+tri(a1*128+Math.cos(i)*sp*at,128),py=top+6+tri(a1*300+Math.sin(i*1.3)*sp*at,Math.max(1,188-top-12));dot(b,px,py,4,tCol2(q[4],20,80))}
      b.fillStyle='#d1d1d6';b.fillRect(x-45,8,8,top-8+30);dot(b,x-41,top+34,6,'#d1d1d6');
      label(b,q[2],x+30,28,'#f5f5f7',26,'left');label(b,q[3].toFixed(0)+' mL',x+75,top+24,'#1c1c1e',18,'right')})}
  (function rl(){at+=1/60;if($('#sc-exp6').classList.contains('active'))rig();requestAnimationFrame(rl)})();
  reg('sc-exp6',{leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}

try{
/* 6. 여러 가지 물질의 비열 (물을 1로 한 상대값) */
(function(){var sv=$('#tbSvg');if(!sv)return;
  var M=[['철',.11,'#8a8f96'],['모래',.19,'#E3B04B'],['알루미늄',.21,'#c4c9cf'],['콩기름',.47,'#d9b23a'],['얼음',.50,'#bfe3ff'],['에탄올',.57,'#d1d1f0'],['물',1,'#64D2FF']],f=0,rf=0;
  function draw(){var s='<rect x="0" y="0" width="1240" height="780" rx="20" fill="#fff"/>';
    M.forEach(function(m,i){var x=90+i*165,dT=5/m[1]*f,h=dT/46*440;
      s+='<rect x="'+(x-18)+'" y="160" width="36" height="460" rx="18" fill="#e5e5ea"/><circle cx="'+x+'" cy="640" r="34" fill="#FF453A"/><rect x="'+(x-10)+'" y="'+(620-h)+'" width="20" height="'+(h+20)+'" fill="#FF453A"/>';
      s+=TX(x,120,'+'+dT.toFixed(1)+' ℃','#C4391B',28)+TX(x,710,m[0],'#1d1d1f',30)+TX(x,750,'비열 '+m[1],'#6e6e73',22)});
    s+=TX(620,50,'1 kg씩, 같은 열을 줄 때 오르는 온도','#1d1d1f',30);sv.innerHTML=s}
  function anim(){cancelAnimationFrame(rf);var t0=performance.now();(function g(t){f=Math.min(1,(t-t0)/2200);draw();if(f<1)rf=requestAnimationFrame(g)})(t0)}
  $('#tbGo').addEventListener('click',anim);$('#tbRe').addEventListener('click',function(){cancelAnimationFrame(rf);f=0;draw()});draw();
})();
}catch(e){console.warn(e)}



try{(function(){var sv=$('#qg6Svg');if(!sv)return;var x0=80,y0=225,s='';
  s+='<line x1="'+x0+'" y1="'+y0+'" x2="860" y2="'+y0+'" stroke="#8e8e93" stroke-width="2"/><line x1="'+x0+'" y1="10" x2="'+x0+'" y2="'+y0+'" stroke="#8e8e93" stroke-width="2"/>';
  s+=TX(860,y0+30,'시간','#a1a1a6',22,'end')+TX(x0-10,24,'온도','#a1a1a6',22,'end');
  [['(가)',190,'#FF6A3D'],['(나)',110,'#FFD60A'],['(다)',50,'#64D2FF']].forEach(function(q){s+='<line x1="'+x0+'" y1="'+(y0-10)+'" x2="760" y2="'+(y0-10-q[1])+'" stroke="'+q[2]+'" stroke-width="5"/>'+TX(800,y0-q[1],q[0],q[2],26)});
  sv.innerHTML=s})()}catch(e){console.warn(e)}

try{(function(){var p=$('#u6Pick');if(!p)return;
  var HOTW_IMG=new Image();HOTW_IMG.src='../../assets/img/water-hotpack.png';
  var HOTS_IMG=new Image();HOTS_IMG.src='../../assets/img/sand-hotpack.png';
  var FRY_IMG=new Image();FRY_IMG.src='../../assets/img/frypan.png';
  var STD_IMG=new Image();STD_IMG.src='../../assets/img/student-stand.png';
  var ENG_IMG=new Image();ENG_IMG.src='../../assets/img/car-engine.png';
  var RAD_IMG=new Image();RAD_IMG.src='../../assets/img/radiator.png';
  function curve(c,x,y,w,h,f,col,n){c.strokeStyle=col;c.lineWidth=4;c.beginPath();for(var k=0;k<=n;k++){var v=f(k/n);k?c.lineTo(x+w*k/n,y+h-h*v):c.moveTo(x+w*k/n,y+h-h*v)}c.stroke()}
  function axes(c,x,y,w,h,xl){c.strokeStyle='#636366';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+h);c.lineTo(x+w,y+h);c.stroke();label(c,xl||'시간 →',x+w,y+h+26,'#8e8e93',18,'right');label(c,'온도',x+6,y-14,'#8e8e93',18,'left')}
  /* 앞의 비열 그래프들처럼: 전체 곡선을 한번에 보여 주지 않고, 시간이 지나며 점점 그려지게. s에 기록을 쌓아 두고 한 주기가 끝나면 새로 시작 */
  function grow(s,key,tt,fns){if(!s[key]||tt<(s[key+'_lt']||0)-1e-6)s[key]=[];s[key+'_lt']=tt;s[key].push([tt].concat(fns.map(function(f){return f(tt)})))}
  /* 곡선은 실제 온도(℃)로 그리고, 세로축 눈금과 곡선 끝 이름표를 붙여 왼쪽 그림의 숫자와 같은 값이 되게 */
  function plotGrown(c,x,y,w,h,L,hist,cols,lo,hi,names){var tip=[];
    label(c,hi+' ℃',x-8,y+6,'#8e8e93',16,'right');label(c,lo+' ℃',x-8,y+h,'#8e8e93',16,'right');
    cols.forEach(function(col,ci){c.strokeStyle=col;c.lineWidth=4;c.beginPath();hist.forEach(function(p,i){var px=x+w*p[0]/L,py=y+h-h*(p[ci+1]-lo)/(hi-lo);i?c.lineTo(px,py):c.moveTo(px,py)});c.stroke();
      var last=hist[hist.length-1];if(last){var px=x+w*last[0]/L,py=y+h-h*(last[ci+1]-lo)/(hi-lo);dot(c,px,py,6,col);tip.push([px,py,col,names?names[ci]:''])}});
    if(tip.length===2&&Math.abs(tip[0][1]-tip[1][1])<30){var m=(tip[0][1]+tip[1][1])/2,up=tip[0][1]<=tip[1][1]?0:1;tip[up][1]=m-15;tip[1-up][1]=m+15}
    tip.forEach(function(q){if(!q[3])return;var lx=Math.min(q[0]+12,x+w-4),al=q[0]+12>x+w-140?'right':'left';if(al==='right')lx=q[0]-12;
      c.font='700 18px Pretendard Variable, system-ui';var tw=c.measureText(q[3]).width;c.fillStyle='rgba(20,20,24,.8)';c.beginPath();c.roundRect(al==='left'?lx-4:lx-tw-4,q[1]-26,tw+8,24,6);c.fill();label(c,q[3],lx,q[1]-8,q[2],18,al)})}
  /* 1차 응답: 가열 0~a초, 이후 식음. τ가 클수록(열용량이 클수록) 천천히 */
  function resp(tt,a,th,tc){var T1=1-Math.exp(-Math.min(tt,a)/th);return tt<a?T1:T1*Math.exp(-(tt-a)/tc)}
  canvasPicks(p,$('#u6Panels'),[
    {btn:'뚝배기와 금속 냄비',how:['비열'],lines:['뚝배기는 천천히 데워지고 천천히 식어요.','금속 냄비는 빨리 끓고 빨리 식어요.'],draw:function(c,W,H,t,s){var L=16,tt=t%L,on=tt<6;
      grow(s,'g',tt,[function(u){return 20+80*resp(u,6,1.2,2.2)},function(u){return 20+80*resp(u,6,4,9)}]);var f1=resp(tt,6,1.2,2.2),f2=resp(tt,6,4,9);
      [[200,'금속 냄비',f1,'#a7adb4'],[540,'뚝배기',f2,'#7a4a2c']].forEach(function(q,i){var f=q[2],x=q[0];if(on)gasFlames(c,x,430,6,2,t);
        if(i===0){pot(c,x-110,x+110,300,420,tColor(20+80*f,15,100),{handle:false})}else{c.fillStyle=q[3];c.beginPath();c.moveTo(x-120,300);c.quadraticCurveTo(x-130,420,x-60,425);c.lineTo(x+60,425);c.quadraticCurveTo(x+130,420,x+120,300);c.closePath();c.fill();c.fillStyle=tColor(20+80*f,15,100);c.beginPath();c.ellipse(x,302,110,16,0,0,6.2832);c.fill()}
        if(f>.75)steam(c,x,280,t,3,'rgba(255,255,255,.4)');label(c,q[1],x,480,'#d1d1d6',26);label(c,(20+80*f).toFixed(0)+' ℃',x,520,'#FF9F0A',28)});
      axes(c,760,170,260,280);c.fillStyle='rgba(255,69,58,.15)';c.fillRect(760,170,260*6/L,280);label(c,'불 켬',760+130*6/L,195,'#FF453A',18);
      plotGrown(c,760,170,260,280,L,s.g,['#a7adb4','#c9844b'],20,100,['금속 냄비','뚝배기'])}},
    {btn:'찜질팩',how:['비열'],lines:['물은 비열이 커서 온도가 천천히 내려가요.','같은 질량의 모래 팩보다 훨씬 오래 따뜻해요.'],draw:function(c,W,H,t,s){var L=14,tt=t%L,fw=Math.exp(-tt/30),fs=Math.exp(-tt/6.5);
      grow(s,'g',tt,[function(u){return 30+30*Math.exp(-u/30)},function(u){return 30+30*Math.exp(-u/6.5)}]);
      [[220,'물 찜질팩',HOTW_IMG,200,fw],[560,'모래 찜질팩',HOTS_IMG,84,fs]].forEach(function(q){var x=q[0],im=q[2],ih=q[3],hq=q[4],bot=436;
        if(im.complete&&im.naturalWidth){var iw=ih*im.naturalWidth/im.naturalHeight;
          var gl=c.createRadialGradient(x,bot-ih*.55,8,x,bot-ih*.55,ih*.85);gl.addColorStop(0,'rgba(255,150,80,'+(.34*hq)+')');gl.addColorStop(1,'rgba(255,150,80,0)');c.fillStyle=gl;c.beginPath();c.arc(x,bot-ih*.55,ih*.85,0,6.2832);c.fill();
          c.drawImage(im,x-iw/2,bot-ih,iw,ih)}
        else{c.fillStyle='#e0a66b';c.beginPath();c.roundRect(x-130,330,260,120,40);c.fill();c.fillStyle='#3a78c2';c.beginPath();c.roundRect(x-100,260,200,90,30);c.fill()}
        var n=Math.round(8*hq);for(var k=0;k<n;k++){var ph=(t*.8+k/n)%1;c.globalAlpha=.8*(1-ph);dot(c,x-52+k*15,bot-30-ph*50,5,'#FFD60A')}c.globalAlpha=1;
        label(c,q[1],x,486,'#d1d1d6',26);label(c,(30+30*q[4]).toFixed(0)+' ℃',x,526,'#FF9F0A',28)});
      axes(c,760,170,260,280);plotGrown(c,760,170,260,280,L,s.g,['#64D2FF','#E3B04B'],25,60,['물 찜질팩','모래 찜질팩'])}},
    {btn:'프라이팬',how:['비열'],lines:['같은 불, 같은 질량이라도 금속은 비열이 작아 빨리 뜨거워지고,','물은 비열이 커서 천천히 데워져요. 그래서 금속 팬으로 빨리 조리해요.'],draw:function(c,W,H,t,s){var L=12,tt=t%L,
      fm=function(u){return 20+180*(1-Math.exp(-u/1.5))},fw=function(u){return 20+80*(1-Math.exp(-u/6.2))},Tm=fm(tt),Tw=fw(tt);
      grow(s,'g',tt,[fm,fw]);
      /* 왼쪽: 같은 가스불 두 개 위에 금속 프라이팬(frypan.png)과 물이 담긴 냄비를 나란히 */
      [[200,0],[560,1]].forEach(function(q){var x=q[0];rr(c,x-110,478,220,16,6,'#2c2c2e');gasFlames(c,x,472,6,2,t)});
      if(FRY_IMG.complete&&FRY_IMG.naturalWidth){var fw2=300,fh2=fw2*FRY_IMG.naturalHeight/FRY_IMG.naturalWidth;c.drawImage(FRY_IMG,196-fw2/2,458-fh2,fw2,fh2);
        var ht=Math.max(0,(Tm-40)/180);c.globalAlpha=Math.min(.55,ht);c.fillStyle='#FF6A3D';c.beginPath();c.ellipse(196-fw2*.17,458-fh2*.52,fw2*.17,fh2*.16,0,0,6.2832);c.fill();c.globalAlpha=1}
      else{c.fillStyle='#2c2c2e';c.beginPath();c.ellipse(200,420,140,24,0,0,6.2832);c.fill();rr(c,335,402,92,18,9,'#3a3a3c')}
      /* 아지랑이: 달궈진 팬 표면 위에서 열기가 흔들리며 피어오름 */
      var hz=Math.max(0,(Tm-60)/140);c.lineWidth=3;c.lineCap='round';for(var k=0;k<8;k++){var bx=110+k*22,ph=(t*.7+k*.37)%1;c.strokeStyle='rgba(255,220,180,'+(.5*hz*(1-ph))+')';c.beginPath();for(var j=0;j<=12;j++){var yy=398-ph*80-j*7,xx=bx+5*Math.sin(j*.9+t*5+k);j?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.stroke()}
      var g=c.createLinearGradient(470,0,650,0);g.addColorStop(0,'#5d636a');g.addColorStop(.35,'#cfd4d9');g.addColorStop(1,'#4d5258');c.fillStyle=g;c.beginPath();c.roundRect(470,300,180,150,[6,6,20,20]);c.fill();
      c.fillStyle=tColor(Tw,15,100);c.beginPath();c.roundRect(480,322,160,118,[0,0,16,16]);c.fill();c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.ellipse(560,324,80,10,0,0,6.2832);c.fill();if(Tw>75)steam(c,560,290,t,3,'rgba(255,255,255,.4)');
      label(c,'금속 프라이팬',200,530,'#d1d1d6',24);label(c,Tm.toFixed(0)+' ℃',200,568,'#FF9F0A',30);label(c,'같은 질량의 물',560,530,'#d1d1d6',24);label(c,Tw.toFixed(0)+' ℃',560,568,'#64D2FF',30);
      axes(c,760,170,260,280);plotGrown(c,760,170,260,280,L,s.g,['#FF9F0A','#64D2FF'],20,220,['금속 팬 (비열 작음)','물 (비열 큼)'])}},
    {btn:'해풍과 육풍',how:['비열','대류'],lines:['낮에는 육지가 빨리 데워져 육지 위 공기가 올라가고 바다에서 육지로 해풍이,','밤에는 육지가 빨리 식어 바다 위 공기가 올라가고 육지에서 바다로 육풍이 불어요.'],draw:function(c,W,H,t,s){var L=24,tt=t%L,day=tt<L/2,f=day?tt/(L/2):(tt-L/2)/(L/2);
      c.fillStyle=day?'#4a8cc8':'#0b1630';c.fillRect(40,110,1000,400);if(day)dot(c,120,165,30,'#FFD60A');else{dot(c,120,165,26,'#e5e5ea');dot(c,134,155,22,'#0b1630')}
      /* 땅·바다 표면 온도: 육지는 빨리 변하고 바다는 거의 그대로 */
      var Tl=day?22+12*Math.min(1,f*2.2):34-24*Math.min(1,f*2.2),Ts=22;c.fillStyle=tColor(Tl,5,40);c.fillRect(40,510,500,60);c.fillStyle='#2f6fae';c.fillRect(540,510,500,60);c.fillStyle=tColor(Ts,5,40);c.globalAlpha=.45;c.fillRect(540,510,500,60);c.globalAlpha=1;
      /* 순환 고리: 낮은 육지 위 상승 → 위쪽에서 바다로 → 바다 위 하강 → 지표에서 바다→육지(해풍). 밤은 반대 방향 */
      var X1=270,X2=810,Y1=225,Y2=420,P=[[X1,Y2],[X1,Y1],[X2,Y1],[X2,Y2]];if(!day)P=[[X2,Y2],[X2,Y1],[X1,Y1],[X1,Y2]];
      var seg=[],tot=0;for(var i=0;i<4;i++){var A=P[i],B=P[(i+1)%4],l=Math.hypot(B[0]-A[0],B[1]-A[1]);seg.push([A,B,l,tot]);tot+=l}
      var colUp='rgba(255,110,70,',colDn='rgba(90,170,255,';
      function at(d){d=((d%tot)+tot)%tot;for(var i=0;i<4;i++){var g=seg[i];if(d<=g[3]+g[2]){var u=(d-g[3])/g[2];return [g[0][0]+(g[1][0]-g[0][0])*u,g[0][1]+(g[1][1]-g[0][1])*u,i,u]}}return [P[0][0],P[0][1],0,0]}
      function cOf(i,u){return i===0?colUp:i===2?colDn:i===1?(u<.5?colUp:colDn):(u<.5?colDn:colUp)}
      c.lineWidth=46;c.lineJoin='round';c.strokeStyle='rgba(255,255,255,.06)';c.beginPath();P.forEach(function(q,i){i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.closePath();c.stroke();
      for(var i2=0;i2<4;i2++){var g=seg[i2],mx=(g[0][0]+g[1][0])/2,my=(g[0][1]+g[1][1])/2,an=Math.atan2(g[1][1]-g[0][1],g[1][0]-g[0][0]);c.save();c.translate(mx,my);c.rotate(an);c.fillStyle=cOf(i2,.5)+'.9)';c.beginPath();c.moveTo(22,0);c.lineTo(-10,-18);c.lineTo(-10,18);c.closePath();c.fill();c.restore()}
      for(var k=0;k<46;k++){var q=at(tot*k/46+t*90),off=(((k*37)%11)/10-.5)*34,g2=seg[q[2]],nx=-(g2[1][1]-g2[0][1])/g2[2],ny=(g2[1][0]-g2[0][0])/g2[2];dot(c,q[0]+nx*off,q[1]+ny*off,6,cOf(q[2],q[3])+'1)')}
      var up=day?X1:X2,dn=day?X2:X1;tag(c,'따뜻한 공기 상승',up,Y1-40,'#FF8A65',20);tag(c,'식은 공기 하강',dn,Y1-40,'#7cc4ff',20);
      tag(c,day?'해풍 (바다 → 육지)':'육풍 (육지 → 바다)',540,Y2+62,'#FFD60A',24);
      label(c,(day?'낮':'밤'),540,160,'#FFD60A',30);
      label(c,day?'육지 (빨리 뜨거워짐) '+Tl.toFixed(0)+' ℃':'육지 (빨리 식음) '+Tl.toFixed(0)+' ℃',290,550,day?'#3a2000':'#e5e5ea',22);label(c,'바다 (천천히 변함) '+Ts+' ℃',790,550,'#fff',22);
      tag(c,'점: 공기 · 색: 온도 · 화살표: 공기가 도는 방향',540,330,'#e5e5ea',18)}},
    {btn:'우리 몸의 체온',how:['비열'],lines:['몸의 약 70 %는 비열이 큰 물이에요.','바깥 온도가 크게 바뀌어도 체온은 거의 그대로예요.'],draw:function(c,W,H,t,s){var To=20+15*Math.sin(t*.6);
      var g=c.createLinearGradient(0,110,0,520);g.addColorStop(0,tColor(To,0,40));g.addColorStop(1,'#1c1c1e');c.globalAlpha=.5;c.fillStyle=g;c.fillRect(40,110,1000,410);c.globalAlpha=1;
      /* 학생 PNG (student-stand.png): 발부터 키의 70 % 높이까지 물(연파랑)로 표시 */
      if(STD_IMG.complete&&STD_IMG.naturalWidth){var bh=330,bw=Math.round(bh*STD_IMG.naturalWidth/STD_IMG.naturalHeight),ox=420-bw/2,oy=480-bh;
        if(!s.__oc){s.__oc=document.createElement('canvas');s.__oc.width=bw;s.__oc.height=bh}var oc=s.__oc;
        if(s.__c!==To.toFixed(2)){var o=oc.getContext('2d');o.clearRect(0,0,bw,bh);o.drawImage(STD_IMG,0,0,bw,bh);o.globalCompositeOperation='source-atop';o.fillStyle='rgba(100,210,255,.42)';o.fillRect(0,Math.round(bh*.3),bw,Math.round(bh*.7));o.globalCompositeOperation='source-over';s.__c=To.toFixed(2)}
        c.drawImage(oc,ox,oy)}
      else{var x=420,y=480,h=330,hd=h/7.5;rr(c,x-hd*.7,y-h*.55,hd*.6,h*.55,hd*.3,'#3a3a6a');rr(c,x-hd*.75,y-h+hd*1.05,hd*1.5,h*.35,hd*.4,'#5e5ce6');dot(c,x,y-h+hd/2,hd/2,'#e0a66b')}
      label(c,'물 약 70 %',486,306,'#64D2FF',24,'left');
      thermoC(c,180,180,260,(To-0)/40,'#FF9F0A');label(c,'바깥 '+To.toFixed(0)+' ℃',180,160,'#FF9F0A',26);
      thermoC(c,820,180,260,(36.5+.15*Math.sin(t*.6)-30)/10,'#FF453A');label(c,'체온 '+(36.5+.15*Math.sin(t*.6)).toFixed(1)+' ℃',820,160,'#FF453A',26)}},
    {btn:'자동차 냉각수',how:['비열'],lines:['물은 많은 열을 받아도 온도가 덜 올라요.','엔진의 열을 많이 실어 라디에이터에서 버려요.'],draw:function(c,W,H,t){
      if(ENG_IMG.complete&&ENG_IMG.naturalWidth){var eh=244,ew=eh*ENG_IMG.naturalWidth/ENG_IMG.naturalHeight;c.drawImage(ENG_IMG,250-ew/2,196,ew,eh)}else{rr(c,100,200,300,240,20,'#4a4a4f')}
      label(c,'엔진',250,474,'#d1d1d6',26);
      if(RAD_IMG.complete&&RAD_IMG.naturalWidth){var rh=168,rw=rh*RAD_IMG.naturalWidth/RAD_IMG.naturalHeight;c.drawImage(RAD_IMG,820-rw/2,246,rw,rh)}else{rr(c,700,180,240,280,14,'#555a60')}
      label(c,'라디에이터',820,458,'#d1d1d6',26);
      c.strokeStyle='#2f6fae';c.lineWidth=26;c.lineJoin='round';c.beginPath();c.moveTo(400,254);c.lineTo(716,254);c.moveTo(716,392);c.lineTo(400,418);c.stroke();
      for(var i=0;i<24;i++){var ph=(t*.12+i/24)%1,x,y,T;if(ph<.5){x=400+ph*2*316;y=254;T=90}else{x=716-(ph-.5)*2*316;y=392+16*((ph-.5)*2);T=50}dot(c,x,y,8,tCol2(T,40,95))}
      for(var a=0;a<6;a++){var ph2=(t*1.2+a/6)%1;c.globalAlpha=1-ph2;arrow(c,968,250+a*40,968+ph2*70,250+a*40,'#9fb4c8',3)}c.globalAlpha=1;
      label(c,'뜨거운 냉각수',560,226,'#FF6A3D',22);label(c,'식은 냉각수',560,462,'#64D2FF',22)}}],'sc-use6');
})()}catch(e){console.warn(e)}

/* ---------- 표지: 한여름 해변 (해·물결·반짝임) · 온도는 보여 주지 않음 ---------- */
COVER=function(c,W,H,t){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2b7fd0');g.addColorStop(.55,'#8fc6f0');g.addColorStop(1,'#8fc6f0');c.fillStyle=g;c.fillRect(0,0,W,H);
  var sg=c.createRadialGradient(1500,200,20,1500,200,260);sg.addColorStop(0,'rgba(255,250,210,1)');sg.addColorStop(.25,'rgba(255,220,90,.9)');sg.addColorStop(1,'rgba(255,220,90,0)');c.fillStyle=sg;c.fillRect(1200,0,620,500);
  c.fillStyle='#1f5f9e';c.fillRect(0,520,W,260);for(var w=0;w<8;w++){c.strokeStyle='rgba(255,255,255,'+(.25+.05*w)+')';c.lineWidth=3;c.beginPath();for(var x=0;x<=W;x+=10){var y=540+w*30+6*Math.sin(x/70+t*1.5+w);x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}
  c.save();c.translate(0,520);sparkles(c,W,240,t,40,'#fff',3);c.restore();
  var dg=c.createLinearGradient(0,0,900,0);dg.addColorStop(0,'rgba(0,20,50,.55)');dg.addColorStop(1,'rgba(0,20,50,0)');c.fillStyle=dg;c.fillRect(0,0,900,520);
  c.fillStyle='#E9C27A';c.beginPath();c.moveTo(0,H);c.lineTo(0,780);c.quadraticCurveTo(900,700+20*Math.sin(t),W,790);c.lineTo(W,H);c.fill();
  c.fillStyle='rgba(255,255,255,.6)';c.beginPath();for(var x2=0;x2<=W;x2+=10){var y2=760+8*Math.sin(x2/90+t*2)-60*(x2/W)*(1-x2/W);x2?c.lineTo(x2,y2):c.moveTo(x2,y2)}c.lineTo(W,800);c.lineTo(0,800);c.fill();
  /* 파라솔은 아래 "생각 열기" 카드와 겹치지 않도록 화면 위쪽에만 그림 */
  c.save();c.translate(1250,705);c.rotate(-.15);c.fillStyle='#FF453A';c.beginPath();c.moveTo(0,0);c.lineTo(-160,-20);c.quadraticCurveTo(0,-120,160,-20);c.fill();c.fillStyle='#fff';c.fillRect(-3,-60,6,100);c.restore()};
END=[
 function(c,w,h,t){var f=(t%6)/6;[['물',1,'#64D2FF'],['식용유',.47,'#E3B04B']].forEach(function(q,i){var x=120+i*220,v=Math.min(1,f/q[1]*.47*1.6);rr(c,x-50,60,100,180,10,'#8a8f96');c.fillStyle=q[2];c.fillRect(x-42,120,84,112);thermoC(c,x+70,60,170,v,'#FF453A');label(c,q[0],x,40,'#d1d1d6',22)})},
 function(c,w,h,t){/* 비열이 크면: 뚝배기는 천천히 데워지고 천천히 식음 · 온도 곡선이 완만 */
   var f=(t%10)/10,T=f<.5?1-Math.exp(-f/.5*1.2):(1-Math.exp(-1.2))*Math.exp(-(f-.5)/.5*.9);
   c.fillStyle='#5b3a24';c.beginPath();c.moveTo(40,120);c.quadraticCurveTo(34,226,96,232);c.lineTo(184,232);c.quadraticCurveTo(246,226,240,120);c.closePath();c.fill();
   c.fillStyle='#7a4a2c';c.beginPath();c.ellipse(140,120,102,16,0,0,6.2832);c.fill();c.fillStyle=tColor(20+70*T,15,100);c.beginPath();c.ellipse(140,121,88,11,0,0,6.2832);c.fill();
   rr(c,22,138,20,10,5,'#5b3a24');rr(c,238,138,20,10,5,'#5b3a24');if(T>.35)steam(c,140,104,t,3,'rgba(255,255,255,'+(.25+.3*T)+')');
   c.strokeStyle='#636366';c.lineWidth=2;c.beginPath();c.moveTo(290,70);c.lineTo(290,232);c.lineTo(452,232);c.stroke();
   c.strokeStyle='#c9844b';c.lineWidth=4;c.beginPath();for(var k=0;k<=60;k++){var u=k/60*f,v=u<.5?1-Math.exp(-u/.5*1.2):(1-Math.exp(-1.2))*Math.exp(-(u-.5)/.5*.9);var px=290+162*k/60*f,py=232-150*v;k?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();
   dot(c,290+162*f,232-150*T,6,'#c9844b');label(c,'완만하게 오르내림',371,62,'#c9844b',17)},
 function(c,w,h,t){/* 비열이 작으면: 금속 팬과 모래는 온도가 빨리 오르내림 */
   var f=(t%6)/6,T=f<.5?1-Math.exp(-f/.5*5):Math.exp(-(f-.5)/.5*5);
   function fl(x,y,s2){var fl2=1+.12*Math.sin(t*12+x);c.fillStyle='#3a7bff';c.beginPath();c.moveTo(x,y-26*s2*fl2);c.quadraticCurveTo(x+11*s2,y-8*s2,x,y);c.quadraticCurveTo(x-11*s2,y-8*s2,x,y-26*s2*fl2);c.fill();c.fillStyle='#9fd0ff';c.beginPath();c.moveTo(x,y-14*s2*fl2);c.quadraticCurveTo(x+5*s2,y-5*s2,x,y);c.quadraticCurveTo(x-5*s2,y-5*s2,x,y-14*s2*fl2);c.fill()}
   rr(c,40,214,200,10,5,'#3a3a3c');for(var i=0;i<6;i++)if(f<.5)fl(70+i*28,212,1);
   c.fillStyle='#2c2c2e';c.beginPath();c.ellipse(140,172,104,18,0,0,6.2832);c.fill();c.fillStyle=tColor(20+180*T,15,220);c.beginPath();c.ellipse(140,166,94,13,0,0,6.2832);c.fill();rr(c,236,160,70,12,6,'#3a3a3c');
   /* 모래가 담긴 그릇 */c.fillStyle='#8a6a4a';c.beginPath();c.moveTo(330,190);c.quadraticCurveTo(336,236,390,236);c.quadraticCurveTo(444,236,450,190);c.closePath();c.fill();
   c.fillStyle=tColor(20+40*T,15,60);c.globalAlpha=.5;c.beginPath();c.moveTo(332,192);c.quadraticCurveTo(390,150,448,192);c.closePath();c.fill();c.globalAlpha=1;
   c.fillStyle='#E3B04B';c.beginPath();c.moveTo(336,192);c.quadraticCurveTo(390,156,444,192);c.closePath();c.globalAlpha=.75;c.fill();c.globalAlpha=1;
   for(var g=0;g<14;g++)dot(c,350+(((Math.abs(Math.sin(g*12.9898+4.1)*43758.5453)%1)*90)),178+(((Math.abs(Math.sin(g*78.233+1.3)*24634.6345)%1)*12)),1.6,'#b8862e');
   c.strokeStyle='#636366';c.lineWidth=2;c.beginPath();c.moveTo(150,30);c.lineTo(150,110);c.lineTo(330,110);c.stroke();
   c.strokeStyle='#FF9F0A';c.lineWidth=4;c.beginPath();for(var k=0;k<=60;k++){var u=k/60*f,v=u<.5?1-Math.exp(-u/.5*5):Math.exp(-(u-.5)/.5*5);var px=150+180*k/60*f,py=110-74*v;k?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();
   label(c,'금속 팬',140,262,'#d1d1d6',18);label(c,'모래',390,262,'#E3B04B',18);label(c,'빨리 오르내림',340,40,'#FF9F0A',17,'left')}];
