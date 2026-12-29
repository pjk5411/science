/* ============================================================
   열 2차시 · 열평형
   두 물체 모형: C1 dT1/dt = -G(T1-T2), C2 dT2/dt = +G(T1-T2) (밖으로 새는 열 없음)
   → 열평형 온도 = (C1T1+C2T2)/(C1+C2), 같은 물이면 질량으로 가중 평균
   ============================================================ */
var C_W=4186;
function twoBody(T1,T2,C1,C2,G,t){var Te=(C1*T1+C2*T2)/(C1+C2),k=G*(1/C1+1/C2),e=Math.exp(-k*t);return [Te+(T1-Te)*e,Te+(T2-Te)*e,Te]}



try{
/* 2. 탐구 · 열량계 속 두 물 (섞이지 않고 알루미늄 컵 벽으로 열이 이동) */
(function(){var G=$('#eqG');if(!G)return;
  var GW=1080,GH=440,c=hiDPI(G,GW,GH),TMAX=600,SPEED=40,run=false,t=0,rf=0,ex=false,hist=[];
  var s={T1:$('#eqT1'),M1:$('#eqM1'),T2:$('#eqT2'),M2:$('#eqM2')},o={T1:$('#eqT1o'),M1:$('#eqM1o'),T2:$('#eqT2o'),M2:$('#eqM2o')};
  var HA=5.2,Tn=[70,10];
  function P(){return {T1:+s.T1.value,T2:+s.T2.value,C1:+s.M1.value/1000*C_W,C2:+s.M2.value/1000*C_W}}
  function X(tt){return 80+tt/TMAX*(GW-120)} function Y(T){return GH-50-T/100*(GH-80)}
  function draw(){c.clearRect(0,0,GW,GH);c.strokeStyle='#48484a';c.lineWidth=1;c.fillStyle='#a1a1a6';c.font='600 20px Pretendard Variable, system-ui';
    for(var T=0;T<=100;T+=20){c.beginPath();c.moveTo(80,Y(T));c.lineTo(GW-40,Y(T));c.stroke();c.textAlign='right';c.fillText(T,68,Y(T)+7)}
    for(var m=0;m<=10;m+=2){c.textAlign='center';c.fillText(m,X(m*60),GH-25)}
    c.textAlign='right';c.fillText('시간(분)',GW-30,GH-5);c.textAlign='left';c.fillText('온도(℃)',4,22);
    c.strokeStyle='#d2d2d7';c.lineWidth=2;c.beginPath();c.moveTo(80,30);c.lineTo(80,GH-50);c.lineTo(GW-40,GH-50);c.stroke();var p=P();
    if(hist.length>1){[['#FF6A3D',1],['#64D2FF',2]].forEach(function(q){c.strokeStyle=q[0];c.lineWidth=5;c.beginPath();hist.forEach(function(h,i){var x=X(h[0]),y=Y(h[q[1]]);i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke()});
      var h=hist[hist.length-1];if(Math.abs(h[1]-h[2])<.5){var Te=twoBody(p.T1,p.T2,p.C1,p.C2,HA,0)[2];c.setLineDash([10,8]);c.strokeStyle='#FFD60A';c.lineWidth=2;c.beginPath();c.moveTo(80,Y(Te));c.lineTo(GW-40,Y(Te));c.stroke();c.setLineDash([]);
        c.fillStyle='#FFD60A';c.textAlign='right';c.font='700 28px Pretendard Variable, system-ui';c.fillText('열평형 '+Te.toFixed(1)+' ℃',GW-50,Y(Te)-14)}}
    else{c.fillStyle='#a1a1a6';c.textAlign='center';c.font='600 26px Pretendard Variable, system-ui';c.fillText('「넣기」를 누르면 두 물의 온도가 그려져요',GW/2,GH/2)}}
  /* 열량계 단면 */
  var K=$('#eqCal'),KW=520,KH=800,k=hiDPI(K,KW,KH),OUT=[48,452,472,770],CUP=[160,472,360,722],INW=[170,482,350,712],parts=[],kt=0,krf=0,arrows=0;
  /* 컵은 넣기 전 열량계 위(위쪽 글자 아래)에 들려 있다가 내려가고, 뚜껑(두 쪽)은 넣기 전엔 열려 있고 컵이 자리 잡으면 닫힘 */
  var ABOVE=-(CUP[1]-162),cupY=ABOVE,dropping=false,dropT=0,splash=0,lidA=1,lidTo=1;
  function inR(x,y,R){return x>R[0]&&x<R[2]&&y>R[1]&&y<R[3]}
  function seed(){parts=[];for(var i=0;i<76;i++){var x,y;do{x=OUT[0]+8+Math.random()*(OUT[2]-OUT[0]-16);y=OUT[1]+8+Math.random()*(OUT[3]-OUT[1]-16)}while(inR(x,y,[CUP[0]-8,CUP[1]-8,CUP[2]+8,CUP[3]+8]));var a=Math.random()*6.283;parts.push({x:x,y:y,dx:Math.cos(a),dy:Math.sin(a),w:0})}
    for(var j=0;j<36;j++){var a2=Math.random()*6.283;parts.push({x:INW[0]+8+Math.random()*(INW[2]-INW[0]-16),y:INW[1]+8+Math.random()*(INW[3]-INW[1]-16),dx:Math.cos(a2),dy:Math.sin(a2),w:1})}}
  function vis(T){var r=vMean(T)/vMean(25);return 70*(1+(ex?5:1)*(r-1))}
  /* 물의 양(질량) 표시 막대: 각 물 종류 g값에 비례해 채워짐 */
  function gauge(x,y,h,m,col){var lv=h*Math.max(0,Math.min(1,(m-100)/300));k.strokeStyle='#5a5a5e';k.lineWidth=2;k.strokeRect(x,y,22,h);k.fillStyle=col;k.fillRect(x+2,y+h-lv+2,18,lv-4);label(k,m+' g',x+11,y+h+22,col,16,'center')}
  function chip(txt,x,y,col,sz,bg,al){k.font='700 '+sz+'px Pretendard Variable, system-ui';var w=k.measureText(txt).width+18,x0=al==='left'?x-9:x-w/2;k.fillStyle=bg||'rgba(15,15,20,.82)';k.beginPath();k.roundRect(x0,y-sz*1.02,w,sz*1.5,8);k.fill();label(k,txt,x,y,col,sz,al||'center')}
  function lid(a){var ang=a*1.45;k.fillStyle='#d8d2c2';k.strokeStyle='#9c9584';k.lineWidth=2;
    k.save();k.translate(28,432);k.rotate(-ang);k.beginPath();k.roundRect(0,-18,232,18,5);k.fill();k.stroke();k.restore();
    k.save();k.translate(492,432);k.rotate(ang);k.beginPath();k.roundRect(-232,-18,232,18,5);k.fill();k.stroke();k.restore();
    dot(k,28,432,6,'#9c9584');dot(k,492,432,6,'#9c9584')}
  function kdraw(dt){k.clearRect(0,0,KW,KH);
    var cy=cupY;
    if(dropping){dropT=Math.min(1,dropT+dt/0.85);var e=1-Math.pow(1-dropT,3);cupY=ABOVE*(1-e);
      if(dropT>=1){dropping=false;cupY=0;splash=1;lidTo=0;run=true;loop.l=0;rf=requestAnimationFrame(loop)}
      cy=cupY}
    if(splash>0)splash=Math.max(0,splash-dt*1.6);
    lidA+=(lidTo-lidA)*Math.min(1,dt*5);
    /* 열량계 몸통 */
    rr(k,28,432,464,360,24,'#e8e3d6');rr(k,40,444,440,340,18,'#cfc8b6');
    k.fillStyle='#2a2a2e';k.fillRect(OUT[0],OUT[1],OUT[2]-OUT[0],OUT[3]-OUT[1]);
    var vh=vis(Tn[0]),vc=vis(Tn[1]);
    parts.forEach(function(q){if(q.w)return;var v=vh,blocked=cy>-4,nx=q.x+q.dx*v*dt,ny=q.y+q.dy*v*dt;
      if(nx<OUT[0]+7||nx>OUT[2]-7){q.dx*=-1}else if(blocked&&inR(nx,q.y,[CUP[0]-7,CUP[1]-7,CUP[2]+7,CUP[3]+7])){q.dx*=-1}else q.x=nx;
      if(ny<OUT[1]+7||ny>OUT[3]-7){q.dy*=-1}else if(blocked&&inR(q.x,ny,[CUP[0]-7,CUP[1]-7,CUP[2]+7,CUP[3]+7])){q.dy*=-1}else q.y=ny;
      dot(k,q.x,q.y,7,tCol2(Tn[0],5,90))});
    if(!dropping)parts.forEach(function(q){if(!q.w)return;var v=vc,nx=q.x+q.dx*v*dt,ny=q.y+q.dy*v*dt;
      if(nx<INW[0]+7||nx>INW[2]-7)q.dx*=-1;else q.x=nx;if(ny<INW[1]+7||ny>INW[3]-7)q.dy*=-1;else q.y=ny});
    /* 컵 속 찬물 배경 + 입자 + 알루미늄 컵 벽 */
    k.fillStyle='rgba(40,60,90,.55)';k.fillRect(INW[0],INW[1]+cy,INW[2]-INW[0],INW[3]-INW[1]);
    parts.forEach(function(q){if(!q.w)return;dot(k,q.x,q.y+cy,7,tCol2(Tn[1],5,90))});
    var g=k.createLinearGradient(CUP[0],0,CUP[2],0);g.addColorStop(0,'#8e959d');g.addColorStop(.3,'#e1e5ea');g.addColorStop(1,'#8e959d');k.fillStyle=g;
    k.fillRect(CUP[0],CUP[1]+cy,10,CUP[3]-CUP[1]);k.fillRect(CUP[2]-10,CUP[1]+cy,10,CUP[3]-CUP[1]);k.fillRect(CUP[0],CUP[3]-10+cy,CUP[2]-CUP[0],10);k.fillRect(CUP[0]-6,CUP[1]+cy,22,6);k.fillRect(CUP[2]-16,CUP[1]+cy,22,6);
    /* 온도 센서: 바깥 물용은 고정, 컵 속 물용은 컵과 함께 움직임 */
    k.fillStyle='#d1d1d6';k.fillRect(96,330,7,330);k.fillRect(296,CUP[1]-(cy<-4?-8:150)+cy,7,cy<-4?142:300);dot(k,99.5,662,6,'#FF8A65');dot(k,299.5,CUP[1]+152+cy,6,'#7cc4ff');
    /* 뚜껑: 넣기 전 열림 · 컵이 들어가면 닫힘 */
    lid(lidA);
    if(cy<-4&&!dropping)chip('찬물이 든 알루미늄 컵',260,CUP[1]+cy-16,'#7cc4ff',18);
    if(dropping)chip('↓ 넣는 중',260,CUP[1]+cy-16,'#FFD60A',18);
    if(lidA>.5&&cy<-4)chip('뚜껑 열림',428,300,'#d1d1d6',16,'rgba(15,15,20,.8)');
    if(splash>0){k.strokeStyle='rgba(255,255,255,'+(splash*.8)+')';k.lineWidth=3;for(var si=0;si<3;si++){var rad=(1-splash)*70+si*18;k.beginPath();k.ellipse((CUP[0]+CUP[2])/2,OUT[1]+4,rad,rad*.22,0,0,6.2832);k.stroke()}}
    if(cy>=-4&&!dropping){var d=Tn[0]-Tn[1],w=Math.min(9,Math.abs(d)/9);if(Math.abs(d)>.4){var sg=d>0?1:-1;[[CUP[0]-34,590,CUP[0]+30,590],[CUP[2]+34,660,CUP[2]-30,660],[230,CUP[3]+34,230,CUP[3]-24]].forEach(function(a){if(sg>0)arrow(k,a[0],a[1],a[2],a[3],'#FFD60A',2+w);else arrow(k,a[2],a[3],a[0],a[1],'#FFD60A',2+w)})}
      chip('알루미늄 컵',200,CUP[1]+30,'#f5f5f7',17,'rgba(60,66,74,.92)')}
    if(lidA<.5&&cy>=-4)chip('뚜껑 닫힘 (열이 밖으로 덜 빠져나감)',260,394,'#d1d1d6',16,'rgba(15,15,20,.8)');
    /* 위쪽: 온도·질량 (바탕 칩으로 겹치지 않게) */
    k.fillStyle='rgba(15,15,20,.85)';k.beginPath();k.roundRect(10,12,346,98,12);k.fill();
    label(k,'뜨거운 물 '+Tn[0].toFixed(1)+' ℃',24,52,'#FF8A65',26,'left');label(k,'찬물(컵 속) '+Tn[1].toFixed(1)+' ℃',24,94,'#7cc4ff',26,'left');
    gauge(392,20,110,+s.M1.value,'#FF8A65');gauge(460,20,110,+s.M2.value,'#7cc4ff');
    chip('열량계',KW/2,786,'#3a3a3c',18,'#e8e3d6')}
  function kloop(ts){var last=kloop.l||ts,dt=Math.min(.05,(ts-last)/1000);kloop.l=ts;kdraw(dt);krf=requestAnimationFrame(kloop)}
  function cur(){var p=P();return twoBody(p.T1,p.T2,p.C1,p.C2,HA,t)}
  function loop(tt){var last=loop.l||tt,dt=Math.min(.05,(tt-last)/1000);loop.l=tt;if(!run)return;t=Math.min(TMAX,t+dt*SPEED);var r=cur();Tn=[r[0],r[1]];hist.push([t,r[0],r[1]]);draw();if(t<TMAX)rf=requestAnimationFrame(loop);else run=false}
  function reset(){run=false;dropping=false;cupY=ABOVE;lidTo=1;splash=0;cancelAnimationFrame(rf);t=0;hist=[];var p=P();Tn=[p.T1,p.T2];seed();draw()}
  Object.keys(s).forEach(function(kk){s[kk].addEventListener('input',function(){o[kk].textContent=this.value+(kk[0]==='T'?' ℃':' g');reset()})});
  $('#eqGo').addEventListener('click',function(){reset();lidA=1;dropping=true;dropT=0});
  $('#eqRe').addEventListener('click',reset);
  $('#eqEx').addEventListener('click',function(){ex=!ex;this.classList.toggle('on',ex);$$('#sc-exp .exS').forEach(function(e){e.classList.toggle('on',ex)})});
  seed();reset();kdraw(0);
  reg('sc-exp',{enter:function(){kloop.l=0;cancelAnimationFrame(krf);krf=requestAnimationFrame(kloop);draw()},leave:function(){run=false;cancelAnimationFrame(rf);cancelAnimationFrame(krf)}});
})();
}catch(e){console.warn(e)}

try{
/* 2. 열평형에서도 열은 오간다 (모형) · 자바실험실(javalab.org/ko/conduction) 방식 참고:
   "에너지 꾸러미"라는 가상의 알갱이가 날아다니는 대신, 두 물체가 맞닿은 경계에서
   입자끼리 실제로 부딪치며 운동을 주고받아 색(=온도)이 점점 퍼져 나가는 것으로 표현.
   열평형 뒤에도 경계에서는 계속 양방향으로 부딪침이 일어난다는 것을 불꽃으로 보여 줌. */
(function(){var cv=$('#balCv');if(!cv)return;
  var W=1100,H=760,c=hiDPI(cv,W,H),ROWS=8,COLS=14,TA0=80,TB0=20,t=0,run=false,rf=0,touch=false,slide=0,EX=16,ALPHA=1.5;
  var T=[],sites=[];
  for(var a=0;a<ROWS;a++){T[a]=[];for(var b=0;b<COLS;b++){T[a][b]=b<COLS/2?TA0:TB0;
    var x=110+b*64+(b>=7?20:0),y=170+a*64;sites.push({a:a,b:b,x:x,y:y,p1:Math.random()*6.3,p2:Math.random()*6.3,f1:8+Math.random()*5,f2:9+Math.random()*5})}}
  var sparks=[],acc=[0,0],cnt=[[],[]];
  function amp(Tc){return 3*(1+EX*(Math.sqrt((Tc+273.15)/293.15)-1))}
  function diffuse(dt){var k=ALPHA*dt,N=[];for(var a=0;a<ROWS;a++){N[a]=[];for(var b=0;b<COLS;b++){
      var up=T[a>0?a-1:a][b],dn=T[a<ROWS-1?a+1:a][b],lf=T[a][b>0?b-1:b],rg=T[a][b<COLS-1?b+1:b];
      N[a][b]=T[a][b]+k*(up+dn+lf+rg-4*T[a][b])}}
    T=N}
  function avgCol(b){var s=0;for(var a=0;a<ROWS;a++)s+=T[a][b];return s/ROWS}
  function lo(){return Math.min(TA0,TB0)} function hi(){return Math.max(TA0,TB0)}
  function draw(){c.clearRect(0,0,W,H);var gap=touch?60*(1-slide):60;
    c.strokeStyle='#3a3a3c';c.lineWidth=2;c.beginPath();c.roundRect(80-gap/2,130,460,540,18);c.stroke();
    c.beginPath();c.roundRect(560+gap/2,130,460,540,18);c.stroke();
    c.fillStyle='#f5f5f7';c.font='700 34px Pretendard Variable, system-ui';c.textAlign='center';
    c.fillText('A  '+avgAll(0).toFixed(1)+' ℃',(80-gap/2)+230,110);c.fillText('B  '+avgAll(1).toFixed(1)+' ℃',(560+gap/2)+230,110);
    sites.forEach(function(p){var Tc=T[p.a][p.b],A=amp(Tc),sx=p.b>=COLS/2?gap/2:-gap/2,col=tCol2(Tc,lo(),hi());
      c.fillStyle=col;c.beginPath();c.arc(p.x+sx+A*Math.sin(p.f1*t+p.p1),p.y+A*Math.cos(p.f2*t+p.p2),19,0,6.2832);c.fill()});
    /* 경계 표시(화살표·불꽃)는 넣지 않음: 입자 색이 퍼지는 것만으로 열의 이동을 보여 줌 */}
  function avgAll(side){var s=0,n=0;for(var a=0;a<ROWS;a++)for(var b=0;b<COLS;b++)if((side===0)===(b<COLS/2)){s+=T[a][b];n++}return s/n}
  function loop(tt){var last=loop.l||tt,dt=Math.min(.05,(tt-last)/1000);loop.l=tt;if(!run)return;t+=dt;
    if(touch&&slide<1){slide=Math.min(1,slide+dt/0.6)}
    if(touch&&slide>=1){diffuse(dt);
      var b6=Math.floor(COLS/2)-1,b7=Math.floor(COLS/2),v6=avgCol(b6),v7=avgCol(b7),flux=(v6-v7)*0.16,base=7;
      var rAB=Math.max(.5,base+flux),rBA=Math.max(.5,base-flux);
      [rAB,rBA].forEach(function(R,i){acc[i]+=R*dt;while(acc[i]>=1){acc[i]-=1;var row=Math.floor(Math.random()*ROWS);
        sparks.push({x:550,y:170+row*64,a:0,d:i?-1:1});
        cnt[i].push(t)}});
      cnt.forEach(function(q){while(q.length&&t-q[0]>1)q.shift()});
      $('#balF').textContent=cnt[0].length;$('#balR').textContent=cnt[1].length;var nn=cnt[0].length-cnt[1].length;$('#balN').textContent=(nn>0?'A → B ':nn<0?'B → A ':'')+Math.abs(nn)}
    sparks.forEach(function(s){s.a+=dt});sparks=sparks.filter(function(s){return s.a<.4});draw();rf=requestAnimationFrame(loop)}
  function reset(){touch=false;slide=0;for(var a=0;a<ROWS;a++)for(var b=0;b<COLS;b++)T[a][b]=b<COLS/2?TA0:TB0;sparks=[];acc=[0,0];cnt=[[],[]];$('#balF').textContent='0';$('#balR').textContent='0';$('#balN').textContent='0';draw()}
  $('#balGo').addEventListener('click',function(){reset();touch=true;loop.t0=t});
  $('#balRe').addEventListener('click',reset);
  reg('sc-bal',{enter:function(){if(!run){run=true;loop.l=0;rf=requestAnimationFrame(loop)}},leave:function(){run=false;cancelAnimationFrame(rf)}});
  draw();
})();
}catch(e){console.warn(e)}

try{
/* 2. 생활 속 열평형 · 고르면 두 물체의 입자 운동과 그래프가 실제 열용량(질량×비열)대로 움직임 */
(function(){var pk=$('#lifePick');if(!pk)return;
  /* [키, 단추, A이름, A온도, A열용량(J/K), B이름, B온도, B열용량, 설명] */
  var D=[['stone','불을 끈 뜨거운 돌판 위 고기','돌판',180,1600,'고기',4,700,'돌판은 무겁고 열용량이 커서 고기보다 온도가 적게 변해요.'],
         ['melon','찬물에 넣은 수박','수박',28,12000,'찬물',8,41900,'물이 훨씬 많아서 수박이 물 온도 가까이까지 차가워져요.'],
         ['fridge','냉장고에 넣은 음식','음식',60,1500,'냉장고 안',3,60000,'냉장고 안은 계속 차갑게 유지되어 음식이 3 ℃ 가까이 식어요.'],
         ['meal','뜨거운 물에 넣은 즉석식품','뜨거운 물',95,4200,'즉석식품',5,1000,'물이 더 많아서 식품이 많이 데워지고 물은 조금 식어요.'],
         ['milk','물에 담가 데우는 우유병','따뜻한 물',60,4200,'우유',5,800,'우유가 물 온도 가까이까지 데워져요.'],
         ['thermo','물에 꽂은 온도계','따뜻한 물',40,8400,'온도계 액체',20,6,'온도계는 아주 작아서 물 온도를 거의 바꾸지 않고, 물 온도를 그대로 가리켜요.']];
  var P=$('#lifePanels'),W=1080,H=760,cv=document.createElement('canvas');cv.className='pbx';cv.style.position='absolute';cv.style.left='0';cv.style.top='0';P.appendChild(cv);
  var c=hiDPI(cv,W,H),cur=null,t=0,rf=0,run=false;
  D.forEach(function(d){var b=document.createElement('button');b.className='pick';b.textContent=d[1];pk.appendChild(b);
    b.addEventListener('click',function(){$$('#lifePick .pick').forEach(function(x){x.classList.toggle('sel',x===b)});var h=P.querySelector('.pickhint');if(h)h.style.display='none';cur=d;t=0})});
  function draw(dt){c.clearRect(0,0,W,H);if(!cur)return;var d=cur,Te=(d[4]*d[3]+d[7]*d[6])/(d[4]+d[7]),k=1/(d[4]*d[7]/(d[4]+d[7])/40),T1=Te+(d[3]-Te)*Math.exp(-t/6*1),T2=Te+(d[6]-Te)*Math.exp(-t/6*1);
    var lo=Math.min(d[3],d[6]),hi=Math.max(d[3],d[6]);function sp(T){return 30+260*(T-lo)/(hi-lo||1)}
    label(c,d[2]+' '+T1.toFixed(1)+' ℃',250,60,'#FF8A65',32);label(c,d[5]+' '+T2.toFixed(1)+' ℃',830,60,'#7cc4ff',32);
    miniBox(c,70,90,360,250,16,sp(T1),t,tCol2(T1,lo,hi),12,3);miniBox(c,650,90,360,250,16,sp(T2),t,tCol2(T2,lo,hi),12,9);
    var dd=T1-T2;if(Math.abs(dd)>.3*(hi-lo)/100+.2)arrow(c,450,215,630,215,'#FFD60A',2+8*Math.abs(dd)/(hi-lo));label(c,Math.abs(dd)>.3?'열':'열평형',540,190,'#FFD60A',30);
    label(c,'입자 운동이 '+(Math.abs(dd)>.3?'둔해지는 중':'일정해짐'),250,380,'#FF8A65',26);label(c,'입자 운동이 '+(Math.abs(dd)>.3?'활발해지는 중':'일정해짐'),830,380,'#7cc4ff',26);
    /* 그래프 */
    var x0=150,y0=430,gw=820,gh=230,TT=30;function GX(s){return x0+s/TT*gw}function GY(T){return y0+gh-(T-lo)/(hi-lo||1)*gh}
    c.strokeStyle='#8e8e93';c.lineWidth=2;c.beginPath();c.moveTo(x0,y0);c.lineTo(x0,y0+gh);c.lineTo(x0+gw,y0+gh);c.stroke();
    label(c,hi+' ℃',x0-12,y0+8,'#a1a1a6',20,'right');label(c,lo+' ℃',x0-12,y0+gh,'#a1a1a6',20,'right');label(c,'시간',x0+gw,y0+gh+30,'#a1a1a6',20,'right');
    c.setLineDash([8,8]);c.strokeStyle='#FFD60A';c.lineWidth=2;c.beginPath();c.moveTo(x0,GY(Te));c.lineTo(x0+gw,GY(Te));c.stroke();c.setLineDash([]);label(c,'열평형 '+Te.toFixed(1)+' ℃',x0+gw,GY(Te)-10,'#FFD60A',22,'right');
    [[d[3],'#FF6A3D'],[d[6],'#64D2FF']].forEach(function(q){c.strokeStyle=q[1];c.lineWidth=5;c.beginPath();for(var s=0;s<=Math.min(t,TT);s+=.2){var T=Te+(q[0]-Te)*Math.exp(-s/6);s?c.lineTo(GX(s),GY(T)):c.moveTo(GX(s),GY(T))}c.stroke()});
    label(c,d[8],540,730,'#f5f5f7',28)}
  function loop(ts){var last=loop.l||ts,dt=Math.min(.05,(ts-last)/1000);loop.l=ts;if(!run)return;t+=dt;draw(dt);rf=requestAnimationFrame(loop)}
  reg('sc-life',{enter:function(){run=true;loop.l=0;rf=requestAnimationFrame(loop)},leave:function(){run=false;cancelAnimationFrame(rf)}});
})();
}catch(e){console.warn(e)}

try{
/* 확인 문제 그래프 · 열 이동 방향 */
(function(){var sv=$('#qgSvg');if(sv){var x0=90,y0=235,W=820,s='';
  function X(t){return x0+t/8*W}function Y(T){return y0-T/80*205}
  s+='<line x1="'+x0+'" y1="'+y0+'" x2="'+(x0+W)+'" y2="'+y0+'" stroke="#8e8e93" stroke-width="2"/><line x1="'+x0+'" y1="20" x2="'+x0+'" y2="'+y0+'" stroke="#8e8e93" stroke-width="2"/>';
  for(var T=0;T<=80;T+=20){s+=TX(x0-14,Y(T)+8,T,'#a1a1a6',22,'end');if(T)s+='<line x1="'+x0+'" y1="'+Y(T)+'" x2="'+(x0+W)+'" y2="'+Y(T)+'" stroke="#3a3a3c"/>'}
  for(var t=0;t<=8;t++)s+=TX(X(t),y0+28,t,'#a1a1a6',22);
  s+=TX(x0+W+20,y0+28,'(분)','#a1a1a6',22,'start')+TX(x0-14,14,'(℃)','#a1a1a6',22,'end');
  var a='',b='';for(var k=0;k<=80;k++){var tt=k/10,f=tt<5?Math.pow(1-tt/5,2):0;a+=(k?'L':'M')+X(tt)+' '+Y(40+30*f);b+=(k?'L':'M')+X(tt)+' '+Y(40-30*f)}
  s+='<path d="'+a+'" stroke="#FF6A3D" stroke-width="5" fill="none"/><path d="'+b+'" stroke="#64D2FF" stroke-width="5" fill="none"/>'+TX(X(.4),Y(74),'(가)','#FF6A3D',26)+TX(X(.4),Y(2)-6,'(나)','#64D2FF',26);
  sv.innerHTML=s}
  var sa=$('#qaSvg');if(sa){var s2='';[['D','A',0],['A','B',1],['B','C',2]].forEach(function(p){var x=40+p[2]*330;
    s2+='<rect x="'+x+'" y="70" width="120" height="120" rx="16" fill="#3a3a3c" stroke="#8e8e93" stroke-width="2"/><rect x="'+(x+120)+'" y="70" width="120" height="120" rx="16" fill="#3a3a3c" stroke="#8e8e93" stroke-width="2"/>';
    s2+=TX(x+60,145,p[0],'#f5f5f7',48)+TX(x+180,145,p[1],'#f5f5f7',48)+AR(x+40,240,x+200,240,'#FFD60A',8)+TX(x+120,50,'열','#FFD60A',28)});sa.innerHTML=s2}
})();
}catch(e){console.warn(e)}

/* ---------- 표지: 갓 삶은 달걀이 찬물 그릇에 떨어져 바닥에 가라앉음 (온도 정보 없음) ---------- */
COVER=function(c,W,H,t){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#06080f');g.addColorStop(1,'#10141d');c.fillStyle=g;c.fillRect(0,0,W,H);
  sparkles(c,W,H,t,50,'#ffe8c8',5);
  var cx=1440,bw=640,top=430,bot=720,u=(t%8)/8;
  c.fillStyle='#4a3420';c.fillRect(980,740,900,36);
  /* 그릇 */
  c.save();c.beginPath();c.moveTo(cx-bw/2,top);c.quadraticCurveTo(cx-bw/2+20,bot+20,cx,bot+20);c.quadraticCurveTo(cx+bw/2-20,bot+20,cx+bw/2,top);c.closePath();c.clip();
  var wg=c.createLinearGradient(0,top,0,bot);wg.addColorStop(0,'rgba(110,180,240,.55)');wg.addColorStop(1,'rgba(40,90,160,.8)');c.fillStyle=wg;c.fillRect(cx-bw,top+18,bw*2,400);
  /* 달걀: 0~0.25 떨어짐, 0.25~0.5 가라앉음, 이후 바닥 */
  var ey,fall=u<.25,sink=u>=.25&&u<.5;if(fall)ey=180+((u/.25)*(u/.25))*(top+30-180);else if(sink)ey=top+30+(1-Math.pow(1-(u-.25)/.25,2))*(bot-70-(top+30));else ey=bot-70;
  if(!fall){c.fillStyle='#f4e6cf';c.beginPath();c.ellipse(cx,ey,52,68,0,0,6.2832);c.fill();c.strokeStyle='#c9b28c';c.lineWidth=3;c.stroke()}
  /* 물결 */
  if(u>=.25&&u<.7){var r=(u-.25)/.45;for(var k=0;k<3;k++){var rr2=(r*bw*.5+k*40);c.strokeStyle='rgba(255,255,255,'+(.5*(1-r))+')';c.lineWidth=3;c.beginPath();c.ellipse(cx,top+22,rr2,rr2*.08,0,0,6.2832);c.stroke()}}
  c.restore();
  c.strokeStyle='#d9dde3';c.lineWidth=7;c.beginPath();c.moveTo(cx-bw/2,top);c.quadraticCurveTo(cx-bw/2+20,bot+20,cx,bot+20);c.quadraticCurveTo(cx+bw/2-20,bot+20,cx+bw/2,top);c.stroke();
  c.beginPath();c.ellipse(cx,top,bw/2,22,0,0,6.2832);c.stroke();
  if(fall){c.fillStyle='#f4e6cf';c.beginPath();c.ellipse(cx,ey,52,68,0,0,6.2832);c.fill();c.strokeStyle='#c9b28c';c.lineWidth=3;c.stroke();steam(c,cx,ey-80,t,3,'rgba(255,255,255,.45)')}
  /* 튀는 물방울 */
  if(u>=.25&&u<.42){var q=(u-.25)/.17;for(var i=0;i<10;i++){var a=-Math.PI*(.15+.7*i/9),v=260;dot(c,cx+Math.cos(a)*v*q*(.6+i%3*.2),top+10+Math.sin(a)*v*q*1.1+300*q*q,6,'rgba(170,215,255,.9)')}}
  label(c,'갓 삶은 달걀',cx,120,'#FFB36B',40);label(c,'찬물',cx+bw/2-90,top+80,'#bfe3ff',36)};
END=[
 function(c,w,h,t){var f=.5+.5*Math.sin(t*1.6);rr(c,30,80,170,150,16,'#c0392b');rr(c,270,80,170,150,16,'#2f6fae');arrow(c,210,155,262,155,'#FFD60A',4+6*f);label(c,'높은 온도',115,60,'#FF8A65',24);label(c,'낮은 온도',355,60,'#7cc4ff',24);label(c,'열',236,130,'#FFD60A',24)},
 function(c,w,h,t){var u=(t%6)/6,x0=50,y0=30,gw=390,gh=220;c.strokeStyle='#8e8e93';c.lineWidth=2;c.beginPath();c.moveTo(x0,y0);c.lineTo(x0,y0+gh);c.lineTo(x0+gw,y0+gh);c.stroke();
   [[20,'#FF6A3D'],[210,'#64D2FF']].forEach(function(q){c.strokeStyle=q[1];c.lineWidth=5;c.beginPath();for(var s=0;s<=u;s+=.01){var y=115+(q[0]-115)*Math.exp(-s*5);s?c.lineTo(x0+s*gw,y0+y):c.moveTo(x0,y0+y)}c.stroke()});
   c.setLineDash([6,6]);c.strokeStyle='#FFD60A';c.beginPath();c.moveTo(x0,y0+115);c.lineTo(x0+gw,y0+115);c.stroke();c.setLineDash([]);label(c,'열평형',x0+gw-4,y0+105,'#FFD60A',22,'right')},
 function(c,w,h,t){var u=Math.min(1,(t%6)/4),hot=260-180*u,cold=40+40*u;miniBox(c,16,30,210,240,14,hot,t,tCol2(100-45*u,0,100),10,2);miniBox(c,246,30,210,240,14,cold,t,tCol2(10+45*u,0,100),10,8)}];
