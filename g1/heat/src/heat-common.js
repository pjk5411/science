/* ============================================================
   열 단원 공통: 입자 상자 (실제 물리로 계산)
   - 입자 평균 속력은 실제 값(맥스웰 분포, v = √(8kT/πm))에 비례해서 움직인다.
   - 화면 속력 = 실제 속력 × 일정한 배율 (아주 느리게 보여 줌). 과장(ex>1)은 화면에 「과장」 표시를 꼭 함께 띄운다.
   - 액체: 입자를 촘촘히 넣고 서로 부딪히게 함(탄성 충돌). 온도를 바꾸면 주변과 열을 주고받듯 천천히 맞춰짐(τ).
   - 화면에 쓰는 평균 속력은 상자의 지금 온도(Tcur)로 계산한 실제 값이고, 입자 전체의 운동 에너지도 늘 그 온도에 맞춘다.
   ============================================================ */
var KB=1.380649e-23, AMU=1.66054e-27, M_H2O=18.015*AMU, M_N2=28.014*AMU;
function vMean(Tc,m){var T=Math.max(1,Tc+273.15);return Math.sqrt(8*KB*T/(Math.PI*(m||M_H2O)))}
function randn(){var u=1-Math.random(),v=Math.random();return Math.sqrt(-2*Math.log(u))*Math.cos(6.283185*v)}
/* 물의 점성(mPa·s), Vogel 식 · 0~100 ℃에서 실제 값과 1~2 % 안에서 맞음 */
function etaW(Tc){var T=Tc+273.15;return 0.02939*Math.exp(507.88/(T-149.3))}
/* 스토크스-아인슈타인: 확산 계수 ∝ T/η */
function diffRatio(Th,Tc){return ((Th+273.15)/etaW(Th))/((Tc+273.15)/etaW(Tc))}

/* 그림 속 글자도 칠판 뒤에서 보이게: 30px 이하 글자는 1.2배 */
var FONT_SET=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'font');
function bigFont(c){Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.2):n)+'px'}))}});return c}
function hiDPI(cv,w,h){var d=Math.min(2,(window.devicePixelRatio||1))*1.25;cv.width=Math.round(w*d);cv.height=Math.round(h*d);cv.style.width=w+'px';cv.style.height=h+'px';var c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return bigFont(c)}

/* 입자 상자
   o: {w,h,n,r,T,m,base(25 ℃에서 화면 평균 속력 px/s),ex(과장 배율, 1=실제),tau(초),col,bg,trace,circle(돋보기 원 모양)} */
function PBox(cv,o){
  var B=this; B.o=o; B.w=o.w; B.h=o.h; B.cx=hiDPI(cv,o.w,o.h); B.cv=cv;
  B.n=o.n; B.r=o.r; B.T=o.T; B.Tset=o.T; B.Tcur=o.T; B.ex=o.ex||1; B.m=o.m||M_H2O; B.base=o.base||120; B.tau=o.tau||0.6;
  B.x=[];B.y=[];B.vx=[];B.vy=[];B.trail=[];B.run=false;B.rf=0;B.t=0;B.top=0;
  B.place(); B.scaleTo(1);
}
PBox.prototype.vis=function(Tc){ /* 화면 평균 속력(px/s) */
  var k=vMean(Tc,this.m)/vMean(25,this.m); return this.base*(1+this.ex*(k-1)) };
PBox.prototype.place=function(){
  var B=this,r=B.r,cols=Math.max(1,Math.floor((B.w-2*r)/(2.15*r))),i=0,rows=Math.ceil(B.n/cols),gy=(B.h-B.top-2*r)/Math.max(1,rows);
  for(var a=0;a<rows&&i<B.n;a++)for(var b=0;b<cols&&i<B.n;b++,i++){
    B.x[i]=r+(b+.5)*(B.w-2*r)/cols+(Math.random()-.5)*r*.3; B.y[i]=B.top+r+(a+.5)*gy+(Math.random()-.5)*r*.3;
    var s=B.vis(B.T)/Math.sqrt(Math.PI/2); B.vx[i]=randn()*s; B.vy[i]=randn()*s }
  B.trail=[];
};
PBox.prototype.meanV=function(){var s=0;for(var i=0;i<this.n;i++)s+=Math.hypot(this.vx[i],this.vy[i]);return s/this.n};
PBox.prototype.v2=function(){var s=0;for(var i=0;i<this.n;i++)s+=this.vx[i]*this.vx[i]+this.vy[i]*this.vy[i];return s/this.n};
PBox.prototype.scaleTo=function(f){for(var i=0;i<this.n;i++){this.vx[i]*=f;this.vy[i]*=f}};
/* 지금 입자들의 운동으로 거꾸로 계산한 온도(℃) · 화면 속력 → 실제 속력 */
PBox.prototype.Tnow=function(){return this.Tcur};
PBox.prototype.realMean=function(){return vMean(this.Tnow(),this.m)};
PBox.prototype.step=function(dt){
  var B=this,n=B.n,r=B.r,d2=4*r*r,i,j;
  /* 주변과 열을 주고받아 목표 온도로 천천히 (속력 크기만 맞추고 방향은 그대로) */
  B.Tcur+=(B.Tset-B.Tcur)*Math.min(1,dt/B.tau);
  var tv=B.vis(B.Tcur), want=tv*tv*4/Math.PI, cur=B.v2()||1e-6; B.scaleTo(Math.sqrt(want/cur)); /* 2차원 맥스웰: 평균 속력 = √(π<v²>/4) */
  for(i=0;i<n;i++){B.x[i]+=B.vx[i]*dt;B.y[i]+=B.vy[i]*dt;
    if(B.x[i]<r){B.x[i]=r;B.vx[i]=Math.abs(B.vx[i])} if(B.x[i]>B.w-r){B.x[i]=B.w-r;B.vx[i]=-Math.abs(B.vx[i])}
    if(B.y[i]<B.top+r){B.y[i]=B.top+r;B.vy[i]=Math.abs(B.vy[i])} if(B.y[i]>B.h-r){B.y[i]=B.h-r;B.vy[i]=-Math.abs(B.vy[i])}}
  for(i=0;i<n;i++)for(j=i+1;j<n;j++){var dx=B.x[j]-B.x[i],dy=B.y[j]-B.y[i],q=dx*dx+dy*dy;
    if(q<d2&&q>1e-9){var L=Math.sqrt(q),nx=dx/L,ny=dy/L,ov=(2*r-L)/2;B.x[i]-=nx*ov;B.y[i]-=ny*ov;B.x[j]+=nx*ov;B.y[j]+=ny*ov;
      var p=(B.vx[i]-B.vx[j])*nx+(B.vy[i]-B.vy[j])*ny; if(p>0){B.vx[i]-=p*nx;B.vy[i]-=p*ny;B.vx[j]+=p*nx;B.vy[j]+=p*ny}}}
  B.t+=dt; if(B.o.trace){B.trail.push([B.x[0],B.y[0],B.t]); while(B.trail.length&&B.t-B.trail[0][2]>1.6)B.trail.shift()}
};
PBox.prototype.draw=function(){
  var B=this,c=B.cx,o=B.o; c.clearRect(0,0,B.w,B.h); c.save();
  if(o.circle){c.beginPath();c.arc(B.w/2,B.h/2,B.w/2-2,0,6.2832);c.clip()}
  c.fillStyle=o.bg||'#0d2236'; c.fillRect(0,0,B.w,B.h);
  if(B.top>0){c.fillStyle=o.air||'rgba(255,255,255,.05)';c.fillRect(0,0,B.w,B.top)}
  for(var i=0;i<B.n;i++){c.fillStyle=(o.trace&&i===0)?'#FFD60A':(o.col||'#7cc4ff');c.beginPath();c.arc(B.x[i],B.y[i],B.r*.92,0,6.2832);c.fill();
    c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(B.x[i]-B.r*.3,B.y[i]-B.r*.3,B.r*.28,0,6.2832);c.fill()}
  if(o.trace&&B.trail.length>1){c.strokeStyle='#FFD60A';c.lineWidth=3;c.lineJoin='round';c.beginPath();c.moveTo(B.trail[0][0],B.trail[0][1]);
    for(var k=1;k<B.trail.length;k++)c.lineTo(B.trail[k][0],B.trail[k][1]);c.stroke()}
  c.restore();
  if(o.circle){c.strokeStyle=o.ring||'#d2d2d7';c.lineWidth=6;c.beginPath();c.arc(B.w/2,B.h/2,B.w/2-3,0,6.2832);c.stroke()}
};
PBox.prototype.start=function(){var B=this;if(B.run)return;B.run=true;var t0=performance.now();
  (function f(t){if(!B.run)return;var dt=Math.min(.04,(t-t0)/1000);t0=t;for(var s=0;s<3;s++)B.step(dt/3);B.draw();if(B.onFrame)B.onFrame();B.rf=requestAnimationFrame(f)})(t0)};
PBox.prototype.stop=function(){this.run=false;cancelAnimationFrame(this.rf)};

/* 온도계 (canvas) */
function thermo(c,x,y,h,Tc,lo,hi,dark){
  var f=Math.max(0,Math.min(1,(Tc-lo)/(hi-lo))),w=22;
  c.fillStyle=dark?'#2c2c2e':'#e5e5ea';c.beginPath();c.roundRect(x-w/2,y,w,h,w/2);c.fill();
  c.beginPath();c.arc(x,y+h+16,24,0,6.2832);c.fill();
  c.fillStyle='#FF453A';c.beginPath();c.arc(x,y+h+16,17,0,6.2832);c.fill();
  c.fillRect(x-6,y+h-(h-14)*f,12,(h-14)*f+16);
  c.strokeStyle=dark?'#8e8e93':'#8e8e93';c.lineWidth=2;
  for(var t=lo;t<=hi;t+=10){var yy=y+h-(h-14)*(t-lo)/(hi-lo);c.beginPath();c.moveTo(x+w/2+2,yy);c.lineTo(x+w/2+(t%50===0?16:9),yy);c.stroke()}
}

/* 고르기 장면: 왼쪽 단추 → 오른쪽 그림판
   D: [{k, btn, path:[[이름,색],...], how:'전도'|..., lines:['설명',...], extra:svg문자열}] */
var HOWC={'전도':'#FF9F0A','대류':'#30D158','복사':'#FFD60A','단열':'#BF5AF2','비열':'#64D2FF','열팽창':'#FF6A3D'};
function makePicks(pick,panels,D,w,h){w=w||1080;h=h||760;var out='';
  D.forEach(function(d){var b=document.createElement('button');b.className='pick';b.dataset.pick=d.k;b.textContent=d.btn;pick.appendChild(b);
    var s='<svg viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'">';
    s+=TX(60,80,d.btn,'#f5f5f7',44,'start',700);
    if(d.how)[].concat(d.how).forEach(function(hw,i){s+='<rect x="'+(60+i*170)+'" y="108" width="150" height="50" rx="25" fill="'+(HOWC[hw]||'#8e8e93')+'"/>'+TX(135+i*170,143,hw,'#000',28,'middle',700)});
    if(d.path){var n=d.path.length,bw=Math.min(240,(w-120-(n-1)*70)/n),y=230;
      d.path.forEach(function(p,i){var x=60+i*(bw+70);s+='<rect x="'+x+'" y="'+y+'" width="'+bw+'" height="130" rx="22" fill="'+p[1]+'"/>';
        var t=p[0].split('|');t.forEach(function(tt,j){s+=TX(x+bw/2,y+65-(t.length-1)*18+j*36+10,tt,'#fff',30,'middle',700)});
        if(i<n-1){s+=AR(x+bw+8,y+65,x+bw+62,y+65,'#FFD60A',8);if(d.arrows&&d.arrows[i])s+=TX(x+bw+35,y+40,d.arrows[i],'#FFD60A',22)}});}
    if(d.extra)s+=d.extra;
    (d.lines||[]).forEach(function(l,i){s+=TX(60,(d.ly||460)+i*58,l,'#f5f5f7',34,'start',500)});
    out+='<div class="panel" data-panel="'+d.k+'">'+s+'</svg></div>'});
  panels.insertAdjacentHTML('beforeend',out)}

/* 열화상 색 (낮음 → 높음: 검정·남색·보라·빨강·주황·노랑·흰색) */
function irColor(f){f=Math.max(0,Math.min(1,f));var S=[[0,[10,10,30]],[.18,[40,20,110]],[.38,[140,30,150]],[.58,[230,50,60]],[.76,[255,140,20]],[.9,[255,220,60]],[1,[255,255,230]]];
  for(var i=1;i<S.length;i++)if(f<=S[i][0]){var a=S[i-1],b=S[i],u=(f-a[0])/(b[0]-a[0]);return 'rgb('+[0,1,2].map(function(k){return Math.round(a[1][k]+(b[1][k]-a[1][k])*u)}).join(',')+')'}return 'rgb(255,255,230)'}

/* ============================================================
   유체(물·공기) 대류 계산기 · 부시네스크 근사
   뜨거운 부분은 밀도가 작아 뜨는 힘(부력)을 받는다: 위쪽 힘 ∝ (T − 평균 T)
   격자 위에서 속도 이동(반라그랑주) → 압력으로 비압축 맞춤(야코비 반복) → 온도 이동·확산
   ============================================================ */
function Fluid(nx,ny,o){var F=this;F.nx=nx;F.ny=ny;F.o=o||{};var N=nx*ny;
  F.u=new Float32Array(N);F.v=new Float32Array(N);F.T=new Float32Array(N);F.p=new Float32Array(N);F.d=new Float32Array(N);
  F.T.fill(F.o.T0||20);F.b=F.o.buoy||0.06;F.kap=F.o.kappa||0.04;F.heat=[];F.tr=[]}
Fluid.prototype.I=function(i,j){return j*this.nx+i};
Fluid.prototype.samp=function(A,x,y){var nx=this.nx,ny=this.ny;x=Math.max(0,Math.min(nx-1.001,x));y=Math.max(0,Math.min(ny-1.001,y));
  var i=x|0,j=y|0,a=x-i,b=y-j,k=j*nx+i;return A[k]*(1-a)*(1-b)+A[k+1]*a*(1-b)+A[k+nx]*(1-a)*b+A[k+nx+1]*a*b};
Fluid.prototype.step=function(dt){var F=this,nx=F.nx,ny=F.ny,u=F.u,v=F.v,T=F.T,i,j,k;
  /* 열원: [i0,i1,j0,j1,목표온도,빠르기] */
  F.heat.forEach(function(h){for(j=h[2];j<=h[3];j++)for(i=h[0];i<=h[1];i++){k=j*nx+i;T[k]+=(h[4]-T[k])*Math.min(1,h[5]*dt)}});
  var m=0;for(k=0;k<T.length;k++)m+=T[k];m/=T.length;
  for(k=0;k<T.length;k++)v[k]-=F.b*(T[k]-m)*dt;
  var U=new Float32Array(u),V=new Float32Array(v),TT=new Float32Array(T);
  for(j=0;j<ny;j++)for(i=0;i<nx;i++){k=j*nx+i;var x=i-dt*u[k],y=j-dt*v[k];U[k]=F.samp(u,x,y);V[k]=F.samp(v,x,y);TT[k]=F.samp(T,x,y)}
  for(j=0;j<ny;j++)for(i=0;i<nx;i++){k=j*nx+i;if(i===0||i===nx-1)U[k]=0;if(j===0||j===ny-1)V[k]=0}
  /* 비압축 맞춤 */
  var d=F.d,p=F.p;for(j=1;j<ny-1;j++)for(i=1;i<nx-1;i++){k=j*nx+i;d[k]=-.5*(U[k+1]-U[k-1]+V[k+nx]-V[k-nx]);p[k]=0}
  for(var it=0;it<24;it++){for(j=1;j<ny-1;j++)for(i=1;i<nx-1;i++){k=j*nx+i;p[k]=(d[k]+p[k-1]+p[k+1]+p[k-nx]+p[k+nx])/4}
    for(i=0;i<nx;i++){p[i]=p[i+nx];p[(ny-1)*nx+i]=p[(ny-2)*nx+i]}for(j=0;j<ny;j++){p[j*nx]=p[j*nx+1];p[j*nx+nx-1]=p[j*nx+nx-2]}}
  for(j=1;j<ny-1;j++)for(i=1;i<nx-1;i++){k=j*nx+i;U[k]-=.5*(p[k+1]-p[k-1]);V[k]-=.5*(p[k+nx]-p[k-nx])}
  for(j=0;j<ny;j++)for(i=0;i<nx;i++){k=j*nx+i;if(i===0||i===nx-1)U[k]=0;if(j===0||j===ny-1)V[k]=0}
  /* 온도 확산 */
  for(j=0;j<ny;j++)for(i=0;i<nx;i++){k=j*nx+i;var L=i?TT[k-1]:TT[k],R=i<nx-1?TT[k+1]:TT[k],Up=j?TT[k-nx]:TT[k],Dn=j<ny-1?TT[k+nx]:TT[k];T[k]=TT[k]+F.kap*dt*(L+R+Up+Dn-4*TT[k])}
  if(F.o.damp){var dm=Math.exp(-F.o.damp*dt);for(k=0;k<U.length;k++){U[k]*=dm;V[k]*=dm}}
  F.u=U;F.v=V;
  F.tr.forEach(function(q){q[0]+=dt*F.samp(F.u,q[0],q[1]);q[1]+=dt*F.samp(F.v,q[0],q[1]);q[0]=Math.max(.5,Math.min(nx-1.5,q[0]));q[1]=Math.max(.5,Math.min(ny-1.5,q[1]))});
};
Fluid.prototype.seed=function(n){this.tr=[];for(var k=0;k<n;k++)this.tr.push([1+Math.random()*(this.nx-3),1+Math.random()*(this.ny-3)])};
Fluid.prototype.mean=function(j0,j1){var s=0,c=0;for(var j=j0;j<=j1;j++)for(var i=0;i<this.nx;i++){s+=this.T[j*this.nx+i];c++}return s/c};
function tColor(T,lo,hi){var f=Math.max(0,Math.min(1,(T-lo)/(hi-lo)));return 'rgb('+Math.round(40+215*f)+','+Math.round(110+40*Math.sin(f*3.14)-30*f)+','+Math.round(230-200*f)+')'}

/* ============================================================
   첫 장면(표지) 모션그래픽 · 정리 장면 모션 카드
   - 차시 sims 에서 COVER = function(c,W,H,t){...} 를 정하면 표지 뒤 캔버스(1920×1080)에 그린다
   - END = [function(c,w,h,t){...}, ...] 를 정하면 정리 장면 카드마다 작은 캔버스에 그린다 (카드는 클릭 순서대로 나타남)
   ============================================================ */
var COVER=null,END=[];
function runScenes(){
  var cv=$('#coverCv');if(cv&&COVER){var c=hiDPI(cv,1920,1080),rf=0,t0=0;
    function lp(ts){if(!t0)t0=ts;COVER(c,1920,1080,(ts-t0)/1000);rf=requestAnimationFrame(lp)}
    reg('sc-cover',{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
  var ec=$$('#sc-end canvas.endc');if(ec.length&&END.length){var cs=ec.map(function(e){return hiDPI(e,+e.dataset.w,+e.dataset.h)}),rf2=0,t1=0;
    function lp2(ts){if(!t1)t1=ts;var t=(ts-t1)/1000;cs.forEach(function(c,i){if(END[i]){c.save();c.clearRect(0,0,+ec[i].dataset.w,+ec[i].dataset.h);END[i](c,+ec[i].dataset.w,+ec[i].dataset.h,t);c.restore()}});rf2=requestAnimationFrame(lp2)}
    reg('sc-end',{enter:function(){t1=0;cancelAnimationFrame(rf2);rf2=requestAnimationFrame(lp2)},leave:function(){cancelAnimationFrame(rf2)}})}
}
/* 작은 그림 도구 */
function rr(c,x,y,w,h,r,fill){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}}
function dot(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,6.2832);c.fill()}
function arrow(c,x1,y1,x2,y2,col,w){w=w||5;var L=Math.hypot(x2-x1,y2-y1);if(L<2)return;var ux=(x2-x1)/L,uy=(y2-y1)/L,h=Math.min(L*.42,Math.max(9,w*2.3)),hw=h*.5,bx=x2-ux*h,by=y2-uy*h;
  c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(bx,by);c.stroke();c.fillStyle=col;c.beginPath();c.moveTo(x2,y2);c.lineTo(bx-uy*hw,by+ux*hw);c.lineTo(bx+uy*hw,by-ux*hw);c.fill()}
function label(c,s,x,y,col,px,al,wt){c.fillStyle=col||'#f5f5f7';c.font=(wt||700)+' '+(px||26)+'px Pretendard Variable, system-ui';c.textAlign=al||'center';c.fillText(s,x,y)}
/* 전자기파(복사) 한 줄기: x1,y1 → x2,y2 로 나아가는 물결 */
function emWave(c,x1,y1,x2,y2,t,col,amp,lam,alpha){var L=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/L,uy=(y2-y1)/L;amp=amp||10;lam=lam||40;
  c.strokeStyle=col||'#FFD60A';c.globalAlpha=alpha==null?.9:alpha;c.lineWidth=3;c.beginPath();
  for(var s=0;s<=L;s+=3){var ph=(s-t*160)/lam*6.2832,a=amp*Math.sin(ph),x=x1+ux*s-uy*a,y=y1+uy*s+ux*a;s?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.globalAlpha=1}
/* 표지용 반짝이 · 불꽃 · 김 */
function sparkles(c,W,H,t,n,col,seed){for(var i=0;i<n;i++){var a=((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)+(seed||0))%1,b=(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1),x=a*W,y=(H*(1-((t*.04+b)%1))),s=1.5+3*Math.abs(Math.sin(t*2+i));c.globalAlpha=.25+.5*Math.abs(Math.sin(t*1.3+i));dot(c,x,y,s,col||'#fff')}c.globalAlpha=1}
function flame(c,x,y,s,t,k){k=k||0;var f=1+.12*Math.sin(t*9+k)+.06*Math.sin(t*23+k*2);c.save();c.translate(x,y);c.scale(s,s*f);
  var g=c.createRadialGradient(0,-60,5,0,-50,110);g.addColorStop(0,'#fff6c8');g.addColorStop(.35,'#FFD60A');g.addColorStop(.7,'#FF6A3D');g.addColorStop(1,'rgba(255,69,58,0)');
  c.fillStyle=g;c.beginPath();c.moveTo(0,-170-12*Math.sin(t*7+k));c.bezierCurveTo(70,-100,80,-30,0,0);c.bezierCurveTo(-80,-30,-60,-110,0,-170-12*Math.sin(t*7+k));c.fill();c.restore()}
function steam(c,x,y,t,n,col){c.strokeStyle=col||'rgba(255,255,255,.35)';c.lineWidth=6;c.lineCap='round';for(var i=0;i<(n||3);i++){var ph=(t*.5+i/(n||3))%1;c.globalAlpha=.6*(1-ph);c.beginPath();for(var k=0;k<=20;k++){var yy=y-ph*80-k*6,xx=x+(i-1)*28+10*Math.sin(k*.5+t*2+i);k?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.stroke()}c.globalAlpha=1}
/* 상자 속 입자 (상태 없이 시간으로 계산: 벽에서 튕김) · sp = 빠르기(px/s) */
function tri(p,L){p=((p%(2*L))+2*L)%(2*L);return p<L?p:2*L-p}
function miniBox(c,x,y,w,h,n,sp,t,col,r,seed,stroke){r=r||9;seed=seed||1;rr(c,x,y,w,h,12,'rgba(255,255,255,.06)');if(stroke){c.strokeStyle=stroke;c.lineWidth=3;c.beginPath();c.roundRect(x,y,w,h,12);c.stroke()}
  for(var i=0;i<n;i++){var a=Math.sin(i*12.9898+seed)*43758.5453,b=Math.sin(i*78.233+seed)*12345.678;a-=Math.floor(a);b-=Math.floor(b);var ang=a*6.2832,px=x+r+tri(b*(w-2*r)+Math.cos(ang)*sp*t,w-2*r),py=y+r+tri(a*(h-2*r)+Math.sin(ang)*sp*t,h-2*r);dot(c,px,py,r,col)}}
/* 온도계 모양이 뚜렷하게 보이도록: 유리관 테두리 + 눈금 + 알이 뚜렷한 알(하이라이트) */
function thermoC(c,x,y,h,f,col){col=col||'#FF453A';var ff=Math.max(0,Math.min(1,f));
  rr(c,x-9,y,18,h,9,'#3a3a3c');c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;c.beginPath();c.roundRect(x-9,y,18,h,9);c.stroke();
  c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1.5;for(var k=1;k<6;k++){var ty=y+h*k/6;c.beginPath();c.moveTo(x+9,ty);c.lineTo(x+15,ty);c.stroke()}
  c.fillStyle=col;c.fillRect(x-4,y+h-(h-8)*ff,8,(h-8)*ff+12);
  dot(c,x,y+h+10,15,col);c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;c.beginPath();c.arc(x,y+h+10,15,0,6.2832);c.stroke();
  c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.arc(x-5,y+h+5,4,0,6.2832);c.fill()}

/* 온도 색: 낮음 파랑 → 높음 주황빨강 (선명하게) */
function tCol2(T,lo,hi){var f=Math.max(0,Math.min(1,(T-lo)/((hi-lo)||1)));return 'rgb('+Math.round(100+155*f)+','+Math.round(181-70*f)+','+Math.round(246-180*f)+')'}

/* 단열 장면 공용: 입자를 줄 맞추지 않고 고르게 흩어 놓고(지터 격자) 제자리에서 흔들리게 */
function hr(i,s){var a=Math.sin(i*12.9898+s*78.233)*43758.5453;return a-Math.floor(a)}
function gasBox(c,x,y,w,h,n,t,col,seed,amp,r){var cols=Math.max(1,Math.round(Math.sqrt(n*w/h))),rows=Math.ceil(n/cols),k=0;
  for(var j=0;j<rows;j++)for(var i=0;i<cols&&k<n;i++,k++){var px=x+(i+.15+.7*hr(k,seed))*w/cols,py=y+(j+.15+.7*hr(k,seed+7))*h/rows;
    dot(c,px+amp*Math.sin(t*(5+4*hr(k,seed+3))+k),py+amp*Math.cos(t*(4.5+4*hr(k,seed+5))+k*1.3),r||5,col)}}
/* 천천히 도는 공기(대류) · 타원 안에 고르게 퍼진 입자가 같은 방향으로 순환 */
function gasLoop(c,cx,cy,rx,ry,n,t,col,seed,speed,r){for(var k=0;k<n;k++){var q=Math.sqrt(.06+.94*hr(k,seed)),th=hr(k,seed+2)*6.2832+speed*t/(.35+q);
    dot(c,cx+rx*q*Math.cos(th)+1.5*Math.sin(t*6+k),cy+ry*q*Math.sin(th)+1.5*Math.cos(t*5+k),r||5,col)}}
/* 글자 뒤에 반투명 바탕 */
function tag(c,s,x,y,col,sz,bg){sz=sz||20;c.font='700 '+sz+'px Pretendard Variable, system-ui';var w=c.measureText(s).width+22;c.fillStyle=bg||'rgba(15,15,20,.75)';c.beginPath();c.roundRect(x-w/2,y-sz*1.02,w,sz*1.5,9);c.fill();label(c,s,x,y,col,sz)}
/* 막히는 열의 흐름: x1 → x2 방향 화살표 무늬가 단열재(xa~x2)에 들어가며 점점 약해져 사라짐 */
function blockFlow(c,x1,y,xa,x2,t,col,n){n=n||7;var L=x2-x1,fa=(xa-x1)/L,d=L>0?1:-1;for(var k=0;k<n;k++){var f=(t*.45+k/n)%1,x=x1+L*f,al=f<fa?Math.min(1,f/.15):Math.pow(Math.max(0,1-(f-fa)/(1-fa)),2.2),sz=10*(f<fa?1:.4+.6*al);
    if(al<.03)continue;c.globalAlpha=al;c.strokeStyle=col||'#FF9F0A';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x-d*sz,y-sz);c.lineTo(x,y);c.lineTo(x-d*sz,y+sz);c.stroke()}c.globalAlpha=1}
/* 골라 보는 모션 패널(캔버스) · d: {btn, how:[..], lines:[..], draw(c,W,H,t,s)} · s는 고를 때마다 새로 만드는 상태 */
function canvasPicks(pick,panels,D,scId){var W=1080,H=760,cv=document.createElement('canvas');cv.className='pbx';cv.style.position='absolute';cv.style.left='0';cv.style.top='0';panels.appendChild(cv);
  var c=hiDPI(cv,W,H),cur=null,s={},t=0,run=false,rf=0;
  D.forEach(function(d){var b=document.createElement('button');b.className='pick';b.textContent=d.btn;pick.appendChild(b);
    b.addEventListener('click',function(){$$('.pick',pick).forEach(function(x){x.classList.toggle('sel',x===b)});var h=panels.querySelector('.pickhint');if(h)h.style.display='none';cur=d;t=0;s={}})});
  function draw(dt){c.clearRect(0,0,W,H);if(!cur)return;label(c,cur.btn,40,60,'#f5f5f7',38,'left');
    var bx=0;(cur.how||[]).forEach(function(w){var col=HOWC[w]||'#8e8e93';rr(c,W-40-(bx+1)*120,24,108,46,23,col);label(c,w,W-40-(bx+1)*120+54,57,'#000',24);bx++});
    c.save();cur.draw(c,W,H,t,s,dt);c.restore();(cur.lines||[]).forEach(function(l,i){label(c,l,W/2,H-30-((cur.lines.length-1-i)*42),'#f5f5f7',27)})}
  function loop(ts){var last=loop.l||ts,dt=Math.min(.05,(ts-last)/1000);loop.l=ts;if(!run)return;t+=dt;draw(dt);rf=requestAnimationFrame(loop)}
  reg(scId,{enter:function(){run=true;loop.l=0;rf=requestAnimationFrame(loop)},leave:function(){run=false;cancelAnimationFrame(rf)}})}

/* ---------- 마우스·손가락 좌표를 캔버스 좌표로 ---------- */
function cvPt(cv,e,W,H){var r=cv.getBoundingClientRect(),p=e.touches?e.touches[0]:e;return {x:(p.clientX-r.left)*W/r.width,y:(p.clientY-r.top)*H/r.height}}
function skin(c,x,y,w,h){var g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#f2c194');g.addColorStop(1,'#cf8f5c');return g}
/* 실제 비율의 손 (손바닥이 오른쪽을 향함) */
/* 냄비 옆 옆모습 손 일러스트 PNG (손바닥을 냄비 쪽으로 향함) */
var HSIMG=new Image();HSIMG.src='../../assets/img/hand-side.png';
function hand(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);var g=skin(c,-60,-90,120,180);
  rr(c,-260,-34,200,68,24,'#3a5ea8');rr(c,-80,-30,30,60,10,'#2e4c8a');
  c.fillStyle=g;c.beginPath();c.roundRect(-55,-52,78,104,26);c.fill();
  [[-44,8],[-20,9],[4,9],[28,8]].forEach(function(f,i){c.beginPath();c.roundRect(f[0]-f[1],-52-[34,44,42,32][i],f[1]*2,[40,50,48,38][i],f[1]);c.fill()});
  c.save();c.translate(-50,10);c.rotate(-.9);c.beginPath();c.roundRect(-9,-52,18,52,9);c.fill();c.restore();
  c.strokeStyle='rgba(120,60,30,.35)';c.lineWidth=2;c.beginPath();c.moveTo(-30,0);c.quadraticCurveTo(0,10,18,-10);c.stroke();c.restore()}
/* 금속 냄비 (몸통 3D 음영) */
function pot(c,x0,x1,y0,y1,waterCol,o){o=o||{};var cx=(x0+x1)/2,rx=(x1-x0)/2,ry=rx*.16;
  var g=c.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'#5d636a');g.addColorStop(.25,'#d6dade');g.addColorStop(.55,'#9aa1a8');g.addColorStop(1,'#4d5258');
  c.fillStyle=g;c.beginPath();c.moveTo(x0,y0);c.lineTo(x0,y1-ry);c.ellipse(cx,y1-ry,rx,ry,0,Math.PI,0,true);c.lineTo(x1,y0);c.closePath();c.fill();
  /* 손잡이(금속) */if(o.handle!==false){var hg=c.createLinearGradient(0,y0+30,0,y0+56);hg.addColorStop(0,'#c9ced3');hg.addColorStop(1,'#62686e');c.fillStyle=hg;c.beginPath();c.roundRect(x1-6,y0+30,o.hl||260,26,12);c.fill();c.fillStyle='#2c2c2e';c.beginPath();c.roundRect(x1+(o.hl||260)-110,y0+28,110,30,14);c.fill()}
  c.fillStyle='#454a50';c.beginPath();c.ellipse(cx,y0,rx,ry,0,0,6.2832);c.fill();
  c.fillStyle=waterCol||'#2f6fae';c.beginPath();c.ellipse(cx,y0+8,rx-14,ry-5,0,0,6.2832);c.fill();
  c.strokeStyle='#e4e7ea';c.lineWidth=3;c.beginPath();c.ellipse(cx,y0,rx,ry,0,0,6.2832);c.stroke()}
function gasFlames(c,cx,y,n,pw,t){for(var i=0;i<n;i++){var a=(i/n-.5)*1,x=cx+a*260,h=(24+14*pw)*(1+.15*Math.sin(t*25+i*2));var g=c.createLinearGradient(0,y,0,y-h);g.addColorStop(0,'rgba(60,120,255,.95)');g.addColorStop(.6,'rgba(120,190,255,.8)');g.addColorStop(1,'rgba(160,210,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(x-9,y);c.quadraticCurveTo(x,y-h*1.4,x+9,y);c.fill()}}


/* ---------- 실감 나는 대류 상자: Fluid 계산 + 물 입자 무리(점) ----------
   b=new FBox(nx,ny,{T0,buoy,kappa,damp},점 수); b.tick(t,빠르기); b.draw(c,x,y,w,h,낮은온도,높은온도,모서리) */
function FBox(nx,ny,o,n){this.F=new Fluid(nx,ny,o);this.F.seed(n||120);this.lt=null}
FBox.prototype.tick=function(t,sp){var dt=this.lt==null?0:t-this.lt;this.lt=t;if(dt<=0||dt>.2)return;var n=Math.ceil(dt*(sp||10)/.5);for(var k=0;k<n;k++)this.F.step(dt*(sp||10)/n)};
FBox.prototype.draw=function(c,x,y,w,h,lo,hi,r,noBg){var F=this.F,cw=w/F.nx,ch=h/F.ny;c.save();c.beginPath();c.roundRect(x,y,w,h,r||0);c.clip();
  if(!noBg){c.fillStyle='#163a63';c.fillRect(x,y,w,h);c.globalAlpha=.55;for(var j=0;j<F.ny;j++)for(var i=0;i<F.nx;i++){c.fillStyle=tColor(F.T[j*F.nx+i],lo,hi);c.fillRect(x+i*cw,y+j*ch,cw+.6,ch+.6)}c.globalAlpha=1}
  var rad=Math.max(2.5,Math.min(6,w/90));F.tr.forEach(function(q){dot(c,x+q[0]*cw,y+q[1]*ch,rad,tCol2(F.samp(F.T,q[0],q[1]),lo,hi))});c.restore()};
/* 단면을 보여 주는 냄비: 금속 벽 + 속의 물(FBox) + 가스불 + 금속 손잡이(전도 입자) + 옆의 손(복사)
   st: 상태 객체(처음엔 {}) · o.handle, o.hand, o.fire(0~3) */
function potCut(c,x,y,w,h,t,st,o){o=o||{};var fire=o.fire==null?2:o.fire;
  if(!st.b){st.b=new FBox(30,20,{T0:25,buoy:.06,kappa:.05,damp:.02},Math.round(70*w/300));st.rod=[];for(var i=0;i<10;i++)st.rod.push(25)}
  var wall=Math.max(4,w*.03),wy=y+h*.12;
  st.b.F.heat=fire?[[8,21,18,19,30+25*fire,.35*fire],[0,29,0,0,24,.05]]:[[0,29,0,0,24,.05]];st.b.tick(t,10);
  /* 불 */if(fire)gasFlames(c,x+w/2,y+h+h*.2,7,fire,t);c.fillStyle='#2c2c2e';c.fillRect(x-w*.1,y+h+h*.2,w*1.2,h*.06);
  /* 벽(단면) */c.fillStyle='#9aa1a8';c.beginPath();c.roundRect(x-wall,y,w+2*wall,h+wall,[0,0,wall*2,wall*2]);c.fill();
  st.b.draw(c,x,wy,w,h-(wy-y),20,70,0);c.fillStyle='#d7dbe0';c.fillRect(x-wall,y,wall,h);c.fillRect(x+w,y,wall,h);c.fillRect(x-wall,y+h,w+2*wall,wall);
  if(o.handle){var hx=x+w+wall,L=w*.75,hy=y+h*.15,lt=st.lt2==null?t:st.lt2,dt=Math.max(0,Math.min(.05,t-lt));st.lt2=t;
    for(var s=0;s<4;s++){var N=st.rod.slice();for(var k=0;k<10;k++){var Lt=k?st.rod[k-1]:20+30*fire+20,Rt=k<9?st.rod[k+1]:st.rod[k];N[k]+=dt/4*(1.2*(Lt-2*st.rod[k]+Rt)-.02*(st.rod[k]-25))}st.rod=N}
    rr(c,hx,hy,L,h*.11,h*.05,'#8a8f96');for(var k2=0;k2<10;k2++){var a=1+3*(st.rod[k2]-25)/60;dot(c,hx+(k2+.5)*L/10+a*Math.sin(t*14+k2),hy+h*.055+a*Math.cos(t*12+k2),Math.max(2.5,h*.03),tCol2(st.rod[k2],25,90))}}
  if(o.hand){var T=st.b.F.mean(0,19),n=Math.max(1,Math.round((T-25)/12));for(var q=0;q<n;q++)emWave(c,x-wall-4,y+h*(.3+.18*q),x-w*.45,y+h*(.35+.18*q),t,'#FFD60A',Math.max(3,h*.03),Math.max(12,h*.1),.9);
    if(HSIMG.complete&&HSIMG.naturalWidth)c.drawImage(HSIMG,x-w*.47-h*.52*1.138,y+h*.26,h*.52*1.138,h*.52)}}
