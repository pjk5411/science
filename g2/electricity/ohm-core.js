/* ============================================================
   전기 4·5차시 · 전압·전류·저항 (교사용·학생용 공통 물리)
   window.EEOhm.createBench()  : 전원 장치 + 니크롬선 + 전류계·전압계 + 전압-전류 그래프 (측정·기록)
   window.EEOhm.createMicro(o) : 도선 속 전자와 원자의 충돌 모형 (전자 가속 → 원자와 충돌 → 방향이 흐트러짐)
   약속
   - 니크롬선의 저항은 길이에 비례한다 : 긴 선 10 Ω, 짧은 선 5 Ω (온도 변화는 무시)
   - 전류 I = V / R (옴의 법칙). 측정값은 [기록하기]를 눌러야 그래프에 찍힌다
   - 도선 속에서 움직이는 것은 전자(−)뿐, 원자(+)는 제자리에서 떨기만 한다
   - 전자의 이동은 눈에 보이도록 실제보다 훨씬 크게 그린다
   ============================================================ */
(function(){
var W=1120,H=760,FONT='Pretendard Variable, Pretendard, system-ui, sans-serif';
function cl(v,a,b){return v<a?a:v>b?b:v}
function randn(){var u=1-Math.random(),v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(6.283185*v)}
function txt(c,s,x,y,col,px,al,wt){c.fillStyle=col;c.font=(wt||700)+' '+px+'px '+FONT;c.textAlign=al||'center';c.textBaseline='alphabetic';c.fillText(s,x,y)}
function pill(c,s,x,y,col,px){
  c.font='700 '+px+'px '+FONT;var w=c.measureText(s).width+28,hh=px*1.6;
  c.beginPath();c.roundRect(x-w/2,y-hh*.72,w,hh,hh/2);c.fillStyle='rgba(12,16,24,.88)';c.fill();
  c.strokeStyle=col;c.globalAlpha*=.75;c.lineWidth=2;c.stroke();c.globalAlpha/=.75;txt(c,s,x,y,col,px);
}
var COL={long:'#64D2FF',short:'#FF6FA8'};
var RW={long:10,short:5},VMAX=6,IMAX=1.2;

/* ---------- 그래프 (전압-전류) · 다른 장면에서도 쓴다 ---------- */
function drawGraph(c,gx,gy,gw,gh,o){
  /* gx,gy,gw,gh : 축 영역 · o.ymax o.xmax o.series=[{col,pts:[[V,I]..],line:0~1}] o.fs 글자 크기 */
  var xm=o.xmax||VMAX,ym=o.ymax||IMAX,fs=o.fs||22;
  c.save();
  c.strokeStyle='rgba(255,255,255,.10)';c.lineWidth=1.5;
  var xs=o.xstep||1,ys=o.ystep||.2,i;
  for(i=0;i<=xm+1e-6;i+=xs){var x=gx+gw*i/xm;c.beginPath();c.moveTo(x,gy);c.lineTo(x,gy+gh);c.stroke();txt(c,String(i),x,gy+gh+fs+8,'#9aa7b6',fs-2,'center',600)}
  for(i=0;i<=ym+1e-6;i+=ys){var y=gy+gh-gh*i/ym;c.beginPath();c.moveTo(gx,y);c.lineTo(gx+gw,y);c.stroke();txt(c,(Math.round(i*100)/100).toFixed(ys<.1?2:1),gx-12,y+fs*.35,'#9aa7b6',fs-2,'right',600)}
  c.strokeStyle='#cfd8e2';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(gx,gy-8);c.lineTo(gx,gy+gh);c.lineTo(gx+gw+8,gy+gh);c.stroke();
  txt(c,o.xlabel||'전압(V)',gx+gw,gy+gh+fs*2+14,'#cfd8e2',fs,'right');
  txt(c,o.ylabel||'전류(A)',gx-6,gy-20,'#cfd8e2',fs,'left');
  (o.series||[]).forEach(function(s){
    var P=s.pts.slice().sort(function(a,b){return a[0]-b[0]});
    function px(p){return [gx+gw*p[0]/xm,gy+gh-gh*p[1]/ym]}
    if(P.length>=2&&(s.line==null||s.line>0)){
      var f=s.line==null?1:s.line;
      c.strokeStyle=s.col;c.lineWidth=5;c.lineCap='round';c.lineJoin='round';c.globalAlpha=.9;
      c.beginPath();var a=px(P[0]);c.moveTo(a[0],a[1]);
      var tot=P.length-1,k=f*tot;
      for(var j=1;j<=tot;j++){var b=px(P[j]);if(j<=Math.floor(k)){c.lineTo(b[0],b[1])}else if(j-1<k){var pa=px(P[j-1]),u=k-(j-1);c.lineTo(pa[0]+(b[0]-pa[0])*u,pa[1]+(b[1]-pa[1])*u);break}}
      c.stroke();c.globalAlpha=1;
    }
    if(!s.nodots)P.forEach(function(p){var q=px(p);c.beginPath();c.arc(q[0],q[1],8,0,6.2832);c.fillStyle='#0c1824';c.fill();c.strokeStyle=s.col;c.lineWidth=4;c.stroke();c.beginPath();c.arc(q[0],q[1],3.4,0,6.2832);c.fillStyle=s.col;c.fill()});
  });
  c.restore();
}

/* ---------- 측정 장치 ---------- */
function createBench(){
  var S;
  function reset(){S={t:0,V:0,wire:'long',pts:{long:[],short:[]},drag:false,warn:0,flash:0,ph:0,saw:{long:false,short:false},rec:0}}
  var TX0=70,TX1=240,TY=402;          // 전압 조절 막대
  function R(){return RW[S.wire]}
  function I(){return S.V/R()}
  function setV(v){S.V=cl(Math.round(v*10)/10,0,VMAX)}
  function setWire(w){
    if(w===S.wire)return true;
    if(S.V>0.05){S.warn=2.2;return false}
    S.wire=w;return true;
  }
  function zero(){S.V=0}
  function record(){
    if(S.V<0.05)return 'zero';
    var arr=S.pts[S.wire],V=S.V,I0=I();
    if(!arr.length)arr.push([0,0]);                 // 전압 0 V 에서는 전류도 0 A : 원점은 자동으로 찍는다
    for(var i=0;i<arr.length;i++)if(Math.abs(arr[i][0]-V)<0.05){arr[i]=[V,I0];S.rec=1;return 'again'}
    arr.push([V,I0]);S.rec=1;check();return 'ok';
  }
  function check(){
    ['long','short'].forEach(function(w){var a=S.pts[w];if(a.length>=5){var vs=a.map(function(p){return p[0]});if(Math.max.apply(null,vs)-Math.min.apply(null,vs)>=3)S.saw[w]=true}});
  }
  function hx(){return TX0+(TX1-TX0)*S.V/VMAX}
  function down(x,y){
    if(y>TY-60&&y<TY+60&&x>TX0-30&&x<TX1+30){S.drag=true;setV((x-TX0)/(TX1-TX0)*VMAX);return true}
    return false;
  }
  function move(x,y){if(S.drag)setV((x-TX0)/(TX1-TX0)*VMAX)}
  function up(){S.drag=false}
  function step(dt){
    S.t+=dt;S.ph+=dt*I()*220;
    if(S.warn>0)S.warn-=dt;
    S.rec=Math.max(0,S.rec-dt*2);
  }
  /* 도선 경로 */
  var PATH=[[270,450],[620,450],[620,300],[340,300],[340,300]];
  function wpos(u,L){}
  function draw(c){
    var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c1824');g.addColorStop(1,'#09111a');c.fillStyle=g;c.fillRect(0,0,W,H);
    var cur=I(),LW=S.wire==='long'?300:150,X0=330,X1=X0+LW;
    /* 도선 (속이 빈 금속관) */
    c.lineJoin='round';c.lineCap='round';
    function wirePath(){c.beginPath();c.moveTo(270,300);c.lineTo(X0,300);c.moveTo(X1,300);c.lineTo(620,300);c.lineTo(620,450);c.lineTo(270,450)}
    wirePath();c.strokeStyle='rgba(176,200,226,.55)';c.lineWidth=22;c.stroke();
    wirePath();c.strokeStyle='#17222f';c.lineWidth=16;c.stroke();
    /* 전압계 연결선 */
    c.strokeStyle='rgba(176,200,226,.55)';c.lineWidth=8;
    c.beginPath();c.moveTo(X0,300);c.lineTo(X0,215);c.lineTo(455,215);c.moveTo(X1,300);c.lineTo(X1,215);c.lineTo(525,215);c.stroke();
    /* 전자 (전류가 흐를 때만 한 방향으로 이동 · 속도는 전류에 비례) */
    var segs=[[270,450,620,450],[620,450,620,300],[620,300,X1,300],[X0,300,270,300]],lens=segs.map(function(s){return Math.hypot(s[2]-s[0],s[3]-s[1])}),Lt=lens.reduce(function(a,b){return a+b},0);
    if(cur>0.005){
      var sp=34,n=Math.floor(Lt/sp);
      for(var i=0;i<n;i++){
        var u=(i*sp+S.ph)%Lt,k=0;while(u>lens[k]){u-=lens[k];k++}
        var sg=segs[k],f=u/lens[k],x=sg[0]+(sg[2]-sg[0])*f,y=sg[1]+(sg[3]-sg[1])*f;
        c.beginPath();c.arc(x,y,5.5,0,6.2832);c.fillStyle='rgba(63,169,255,.35)';c.fill();c.strokeStyle='#3FA9FF';c.lineWidth=2;c.stroke();
      }
    }
    /* 니크롬선 (코일) */
    var heat=cl(cur/1.0,0,1);
    c.save();
    c.shadowColor='rgba(255,120,40,'+(.8*heat)+')';c.shadowBlur=22*heat;
    c.strokeStyle=heat>.02?'rgb('+Math.round(150+105*heat)+','+Math.round(160-70*heat)+','+Math.round(175-130*heat)+')':'#9fb2c6';c.lineWidth=7;c.lineJoin='round';
    c.beginPath();c.moveTo(X0,300);var zz=Math.max(4,Math.round(LW/14));for(var z=0;z<=zz;z++){var xx=X0+LW*z/zz;c.lineTo(xx,300+(z%2?-13:13)*(z===0||z===zz?0:1))}c.stroke();
    c.restore();
    [X0,X1].forEach(function(x){c.beginPath();c.arc(x,300,10,0,6.2832);c.fillStyle='#8da2b8';c.fill();c.strokeStyle='rgba(20,30,45,.6)';c.lineWidth=3;c.stroke()});
    txt(c,S.wire==='long'?'긴 니크롬선':'짧은 니크롬선',(X0+X1)/2,350,COL[S.wire],26);
    if(heat>.6)txt(c,'뜨거워질 수 있어요!',(X0+X1)/2,382,'#FF9F0A',22);
    /* 전류계 */
    meter(c,445,450,'A',cur.toFixed(2),'A','#7CFFB2');
    /* 전압계 */
    meter(c,490,185,'V',S.V.toFixed(1),'V','#FFE27A');
    /* 전원 장치 */
    var bg=c.createLinearGradient(0,230,0,500);bg.addColorStop(0,'#2b3a4c');bg.addColorStop(1,'#1f2b3a');
    c.beginPath();c.roundRect(40,230,230,290,22);c.fillStyle=bg;c.fill();c.strokeStyle='rgba(190,215,240,.7)';c.lineWidth=4;c.stroke();
    txt(c,'전원 장치',155,266,'#E6EDF5',26);
    c.beginPath();c.roundRect(62,284,186,64,10);c.fillStyle='#0b1b14';c.fill();c.strokeStyle='rgba(124,255,178,.35)';c.lineWidth=2;c.stroke();
    txt(c,S.V.toFixed(1)+' V',155,334,'#7CFFB2',44,'center',700);
    /* 전압 막대 */
    c.strokeStyle='#0d1620';c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(TX0,TY);c.lineTo(TX1,TY);c.stroke();
    c.strokeStyle='#6c8097';c.lineWidth=6;c.beginPath();c.moveTo(TX0,TY);c.lineTo(TX1,TY);c.stroke();
    c.strokeStyle='rgba(255,214,10,.9)';c.beginPath();c.moveTo(TX0,TY);c.lineTo(hx(),TY);c.stroke();
    for(var t=0;t<=6;t++){var tx=TX0+(TX1-TX0)*t/6;c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2;c.beginPath();c.moveTo(tx,TY+16);c.lineTo(tx,TY+24);c.stroke()}
    txt(c,'0',TX0,TY+46,'#9aa7b6',20,'center',600);txt(c,'6',TX1,TY+46,'#9aa7b6',20,'center',600);
    c.beginPath();c.arc(hx(),TY,19,0,6.2832);var hg=c.createRadialGradient(hx()-5,TY-6,2,hx(),TY,20);hg.addColorStop(0,'#fff6c9');hg.addColorStop(1,'#E9B200');c.fillStyle=S.drag?'#FFD60A':hg;c.fill();c.strokeStyle='rgba(60,40,0,.55)';c.lineWidth=3;c.stroke();
    txt(c,'전압 조절',155,TY-34,'#9aa7b6',21,'center',600);
    c.beginPath();c.arc(270,300,11,0,6.2832);c.fillStyle='#0f1a26';c.fill();c.strokeStyle='#FF6A3D';c.lineWidth=3;c.stroke();txt(c,'+',270,306,'#FF6A3D',18);
    c.beginPath();c.arc(270,450,11,0,6.2832);c.fillStyle='#0f1a26';c.fill();c.strokeStyle='#3FA9FF';c.lineWidth=3;c.stroke();txt(c,'−',270,456,'#3FA9FF',20);
    if(S.warn>0){c.save();c.globalAlpha=Math.min(1,S.warn);pill(c,'먼저 전압을 0으로 낮춰요!',155,562,'#FFD60A',24);c.restore()}
    /* 그래프 */
    c.beginPath();c.roundRect(668,96,424,540,22);c.fillStyle='rgba(255,255,255,.04)';c.fill();
    txt(c,'전압-전류 그래프',880,134,'#E6EDF5',26);
    drawGraph(c,730,184,320,310,{xmax:VMAX,ymax:IMAX,xstep:1,ystep:.2,fs:21,series:[
      {col:COL.long,pts:S.pts.long},{col:COL.short,pts:S.pts.short}]});
    var lg=0;
    ['long','short'].forEach(function(w){if(S.pts[w].length){pill(c,w==='long'?'긴 니크롬선':'짧은 니크롬선',w==='long'?790:970,606,COL[w],20);lg++}});
    if(!S.pts.long.length&&!S.pts.short.length)txt(c,'[기록하기]를 누르면 점이 찍혀요',890,350,'rgba(220,228,238,.55)',22);
    /* 아래 안내줄 */
    c.beginPath();c.roundRect(40,H-86,W-80,56,16);c.fillStyle='rgba(8,14,22,.78)';c.fill();
    txt(c,'전류 I = '+cur.toFixed(2)+' A   ·   전압 V = '+S.V.toFixed(1)+' V   ·   기록한 점  긴 '+Math.max(0,S.pts.long.length-1)+' · 짧은 '+Math.max(0,S.pts.short.length-1),64,H-49,'#E6EDF5',23,'left');
  }
  function meter(c,x,y,sym,val,unit,col){
    c.beginPath();c.arc(x,y,44,0,6.2832);var mg=c.createRadialGradient(x-10,y-12,4,x,y,46);mg.addColorStop(0,'#27384b');mg.addColorStop(1,'#141f2c');c.fillStyle=mg;c.fill();c.strokeStyle='rgba(190,215,240,.8)';c.lineWidth=4;c.stroke();
    txt(c,sym,x,y-16,'#9aa7b6',19,'center',700);
    txt(c,val,x,y+14,col,28,'center',700);
    txt(c,unit,x,y+34,col,16,'center',600);
  }
  function info(){
    return {V:S.V,I:I(),wire:S.wire,R:R(),n:{long:Math.max(0,S.pts.long.length-1),short:Math.max(0,S.pts.short.length-1)},pts:{long:S.pts.long.slice(),short:S.pts.short.slice()},
      saw:{long:S.saw.long,short:S.saw.short},drag:S.drag};
  }
  reset();
  return {W:W,H:H,reset:reset,down:down,move:move,up:up,step:step,draw:draw,info:info,setV:setV,setWire:setWire,zero:zero,record:record,
    _dbg:function(){return S}};
}

/* ---------- 도선 속 전자와 원자 (드루데 모형) ---------- */
function createMicro(o){
  o=o||{};
  var P={w:o.w||440,h:o.h||90,volt:o.volt==null?3:o.volt,sp:o.sp||38,len:o.len||o.w||440};
  var at=[],el=[],drift=0,coll=0,cr=0;
  var A0=170000,TH=80,RA=9,RE=6.5,DM=RA+RE+1;   // 원자 반지름 · 전자 반지름 · 겹치지 않는 최소 거리
  function seed(){
    at=[];el=[];
    var nx=Math.max(2,Math.round(P.w/P.sp)),ny=Math.max(1,Math.round(P.h/P.sp)),sx=P.w/nx,sy=P.h/ny;
    for(var j=0;j<ny;j++)for(var i=0;i<nx;i++)at.push({x:(i+.5)*sx,y:(j+.5)*sy,ph:Math.random()*6.28});
    var ne=Math.round(at.length*.9);
    for(var k=0;k<ne;k++){var ex,ey,ok,tr=0;do{ex=Math.random()*P.w;ey=6+Math.random()*(P.h-12);ok=true;for(var q=0;q<at.length;q++){if(Math.hypot(ex-at[q].x,ey-at[q].y)<DM+2){ok=false;break}}}while(!ok&&++tr<60);
      el.push({x:ex,y:ey,vx:randn()*TH,vy:randn()*TH,cd:0,fl:0});}
  }
  function setVolt(v){P.volt=v}
  function setSize(w,h,len){P.w=w;P.h=h;P.len=len||w;seed()}
  function step(dt){
    var E=P.volt/P.len,a=A0*E,sv=0,nc=0;
    el.forEach(function(e){
      e.vx+=a*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;e.cd-=dt;e.fl=Math.max(0,e.fl-dt*3);
      if(e.x>P.w)e.x-=P.w;if(e.x<0)e.x+=P.w;
      if(e.y<6){e.y=6;e.vy=Math.abs(e.vy)}if(e.y>P.h-6){e.y=P.h-6;e.vy=-Math.abs(e.vy)}
      for(var i=0;i<at.length;i++){var A=at[i],dx=e.x-A.x,dy=e.y-A.y,d2=dx*dx+dy*dy;
        if(d2<21*21){
          var d=Math.sqrt(d2)||.01,nx=dx/d,ny=dy/d;
          if(d<DM+1.5){e.x=A.x+nx*(DM+1.5);e.y=A.y+ny*(DM+1.5)}      // 원자 위로 올라타지 않는다
          if(e.cd<=0){e.vx=randn()*TH;e.vy=randn()*TH;if(e.vx*nx+e.vy*ny<0){e.vx=-e.vx;e.vy=-e.vy}e.cd=.06;e.fl=1;nc++;break}   // 충돌 : 방향이 흐트러지며 튕겨 나온다
        }}
      sv+=e.vx;
    });
    for(var a=0;a<el.length;a++)for(var b=a+1;b<el.length;b++){var p=el[a],q=el[b],ddx=q.x-p.x,ddy=q.y-p.y,dd=ddx*ddx+ddy*ddy;
      if(dd<14*14&&dd>.01){var dl=Math.sqrt(dd),pu=(14-dl)/2;ddx/=dl;ddy/=dl;p.x-=ddx*pu;p.y-=ddy*pu;q.x+=ddx*pu;q.y+=ddy*pu}}
    drift+=((sv/el.length)-drift)*Math.min(1,dt*2);cr+=(nc/dt-cr)*Math.min(1,dt*1.5);
  }
  function draw(c,ox,oy,opt){
    opt=opt||{};
    c.save();c.translate(ox,oy);
    c.beginPath();c.roundRect(0,0,P.w,P.h,14);c.fillStyle='#0f1a26';c.fill();c.strokeStyle='rgba(176,200,226,.7)';c.lineWidth=4;c.stroke();
    c.save();c.beginPath();c.roundRect(0,0,P.w,P.h,14);c.clip();
    var t=performance.now()/1000;
    at.forEach(function(A){var x=A.x+Math.sin(t*5+A.ph)*1.6,y=A.y+Math.cos(t*4.3+A.ph)*1.6;
      c.beginPath();c.arc(x,y,RA,0,6.2832);c.fillStyle='rgba(255,106,61,.26)';c.fill();c.strokeStyle='#FF6A3D';c.lineWidth=2.2;c.stroke();
      c.lineCap='round';c.lineWidth=2.6;c.beginPath();c.moveTo(x-4,y);c.lineTo(x+4,y);c.moveTo(x,y-4);c.lineTo(x,y+4);c.stroke()});
    el.forEach(function(e){
      if(e.fl>0.02){c.beginPath();c.arc(e.x,e.y,8+16*(1-e.fl),0,6.2832);c.strokeStyle='rgba(255,214,10,'+(.8*e.fl)+')';c.lineWidth=3;c.stroke()}
      c.beginPath();c.arc(e.x,e.y,RE,0,6.2832);c.fillStyle='rgba(63,169,255,.38)';c.fill();c.strokeStyle='#3FA9FF';c.lineWidth=2.2;c.stroke();
      c.lineCap='round';c.lineWidth=2.4;c.beginPath();c.moveTo(e.x-3,e.y);c.lineTo(e.x+3,e.y);c.stroke()});
    c.restore();
    c.restore();
  }
  function stats(){return {drift:drift,rate:cr,n:el.length,atoms:at.length}}
  seed();
  return {step:step,draw:draw,setVolt:setVolt,setSize:setSize,stats:stats,w:function(){return P.w},h:function(){return P.h},reseed:seed};
}

window.EEOhm={createBench:createBench,createMicro:createMicro,drawGraph:drawGraph,RW:RW,COL:COL};
})();
