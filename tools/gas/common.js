/* ===== 기체의 성질 단원 공통 도구 (tools/gas/common.js) ===== */

/* ---------- 공통 도구 ---------- */
function cl(v,a,b){return Math.max(a,Math.min(b,v))}
function rnd(a,b){return a+Math.random()*(b-a)}
/* 눌러서 확인하기 카드 : 장면에 들어올 때마다 닫힘 */
document.addEventListener('click',function(e){var c=e.target.closest('.rvc');if(!c)return;c.classList.toggle('open');if(c.classList.contains('open'))pop()});
/* 입자 상자 : 속도 벡터로 움직이고, 움직이는 벽(피스톤)에 부딪히면 v' = -v + 2u (탄성 충돌).
   벽마다 충돌 횟수를 센다. 속력은 천천히 처음 값(온도)으로 되돌아간다(rel) → 압축하면 잠시 빨라지고 팽창하면 느려진다. */
function Gas(o){var g={b:o.b,p:[],v:o.v||3,r:o.r||9,rel:o.rel==null?.006:o.rel,grav:o.grav||0,fs:o.fs||1,umax:o.umax||5,e:o.e==null?1:o.e,cap:o.cap||2.6,hits:{l:0,r:0,t:0,b:0},imp:{l:0,r:0,t:0,b:0},flash:[],pb:o.b.slice()};
  g.set=function(n){while(g.p.length<n){var a=Math.random()*6.283,k=rnd(.8,1.2);g.p.push({x:rnd(g.b[0]+g.r,g.b[2]-g.r),y:rnd(g.b[1]+g.r,g.b[3]-g.r),vx:Math.cos(a)*g.v*k,vy:Math.sin(a)*g.v*k,k:k})}g.p.length=n};
  /* 벽 속도 u 로 움직이는 벽에서의 반사 : v' = (1+e)u - e v  (e=1 이면 탄성 충돌 v' = 2u - v) */
  function rf(v,u){return (1+g.e)*u-g.e*v}
  g.step=function(){var B=g.b,r=g.r,P=g.pb,m=g.umax,u=[0,1,2,3].map(function(i){return cl(B[i]-P[i],-m,m)});g.pb=B.slice();
    g.p.forEach(function(q){q.vy+=g.grav;q.x+=q.vx;q.y+=q.vy;var o;
      if(q.x<B[0]+r){q.x=B[0]+r;if(q.vx<u[0]){o=q.vx;q.vx=rf(q.vx,u[0]);g.hits.l++;g.imp.l+=q.vx-o;g.flash.push([B[0],q.y,0,'l'])}}
      if(q.x>B[2]-r){q.x=B[2]-r;if(q.vx>u[2]){o=q.vx;q.vx=rf(q.vx,u[2]);g.hits.r++;g.imp.r+=o-q.vx;g.flash.push([B[2],q.y,0,'r'])}}
      if(q.y<B[1]+r){q.y=B[1]+r;if(q.vy<u[1]){o=q.vy;q.vy=rf(q.vy,u[1]);g.hits.t++;g.imp.t+=q.vy-o;g.flash.push([q.x,B[1],0,'t'])}}
      if(q.y>B[3]-r){q.y=B[3]-r;if(q.vy>u[3]){o=q.vy;q.vy=rf(q.vy,u[3]);g.hits.b++;g.imp.b+=o-q.vy;g.flash.push([q.x,B[3],0,'b'])}}
      if(g.rel){var tg=g.v*q.k,sp=Math.hypot(q.vx,q.vy)||1e-6;if(sp>tg*g.cap){q.vx*=tg*g.cap/sp;q.vy*=tg*g.cap/sp;sp=tg*g.cap}var f=1+(tg/sp-1)*g.rel;q.vx*=f;q.vy*=f}});
    g.flash.forEach(function(f){f[2]++});g.flash=g.flash.filter(function(f){return f[2]<10})};
  /* arr : 화살표 배율(없으면 안 그림). 화살표는 입자 중심에서 나가는 가는 선, 길이 = 속력 × arr (입자 지름보다 짧게) */
  g.svg=function(col,fl,arr){var s='';if(fl!==false)g.flash.forEach(function(f){var a=1-f[2]/10;s+='<circle cx="'+f[0]+'" cy="'+f[1]+'" r="'+((10+f[2]*2.4)*g.fs).toFixed(1)+'" fill="none" stroke="#FFD60A" stroke-width="'+(4*Math.max(.6,g.fs)).toFixed(1)+'" opacity="'+a+'"/>'});
    g.p.forEach(function(q){s+='<circle cx="'+q.x.toFixed(1)+'" cy="'+q.y.toFixed(1)+'" r="'+g.r+'" fill="'+(q.c||col||'#64D2FF')+'"/>';if(arr)s+=vArrow(q.x,q.y,q.vx,q.vy,arr)});return s};
  g.set(o.n||20);return g}
/* 정리 카드처럼 상태를 유지해야 하는 입자 상자 */
var CGS={};function cg(k,o){return CGS[k]||(CGS[k]=Gas(o))}
/* ===== 부드러운 곡선 : 점 배열 → 닫힌/열린 3차 곡선 경로 (Catmull-Rom) ===== */
function sp(P,closed){var n=P.length,f=function(v){return Math.round(v*10)/10},s='M'+f(P[0][0])+' '+f(P[0][1]);
  for(var i=0;i<(closed?n:n-1);i++){var p1=P[i],p2=P[(i+1)%n],p0=closed?P[(i-1+n)%n]:P[Math.max(i-1,0)],p3=closed?P[(i+2)%n]:P[Math.min(i+2,n-1)];
    s+='C'+f(p1[0]+(p2[0]-p0[0])/6)+' '+f(p1[1]+(p2[1]-p0[1])/6)+' '+f(p2[0]-(p3[0]-p1[0])/6)+' '+f(p2[1]-(p3[1]-p1[1])/6)+' '+f(p2[0])+' '+f(p2[1])}
  return s+(closed?'z':'')}
/* ===== 모양이 변하는 껍질 속 입자 : f(x,y) = 껍질까지의 부호 있는 거리(안쪽 < 0). 입자는 껍질 안쪽에서 튕긴다.
   벽(껍질)이 바깥으로 밀려나는 동안 입자는 계속 움직이며 벽을 민다. g.v = 입자 빠르기(온도) ===== */
function SG(o){var g={f:o.f,box:o.box,p:[],v:o.v||2,r:o.r||5,rel:o.rel==null?.05:o.rel,fs:o.fs||.5,flash:[]};
  g.set=function(n){var tries=0;while(g.p.length<n&&tries++<4000){var x=rnd(g.box[0],g.box[2]),y=rnd(g.box[1],g.box[3]);if(g.f(x,y)<-g.r-2){var a=Math.random()*6.283,k=rnd(.8,1.2);g.p.push({x:x,y:y,vx:Math.cos(a)*g.v*k,vy:Math.sin(a)*g.v*k,k:k})}}g.p.length=Math.min(g.p.length,n)};
  g.step=function(){var r=g.r;g.p.forEach(function(q){q.x+=q.vx;q.y+=q.vy;var d=g.f(q.x,q.y)+r,it=0;
      while(d>0&&it++<4){var e=1.5,gx=g.f(q.x+e,q.y)-g.f(q.x-e,q.y),gy=g.f(q.x,q.y+e)-g.f(q.x,q.y-e),L=Math.hypot(gx,gy)||1;gx/=L;gy/=L;
        q.x-=gx*(d+.5);q.y-=gy*(d+.5);var vn=q.vx*gx+q.vy*gy;if(vn>0){q.vx-=2*vn*gx;q.vy-=2*vn*gy;g.flash.push([q.x+gx*r,q.y+gy*r,0])}d=g.f(q.x,q.y)+r}
      if(it>=4&&g.f(q.x,q.y)+r>0){q.x=(g.box[0]+g.box[2])/2;q.y=(g.box[1]+g.box[3])/2}
      var tg=g.v*q.k,sp=Math.hypot(q.vx,q.vy)||1e-6,k=1+(tg/sp-1)*g.rel;q.vx*=k;q.vy*=k});
    g.flash.forEach(function(f){f[2]++});g.flash=g.flash.filter(function(f){return f[2]<9})};
  g.svg=function(col,fl){var s='';if(fl!==false)g.flash.forEach(function(f){s+='<circle cx="'+f[0].toFixed(1)+'" cy="'+f[1].toFixed(1)+'" r="'+((6+f[2]*1.6)*g.fs*2).toFixed(1)+'" fill="none" stroke="#FFD60A" stroke-width="'+(3*g.fs*1.6).toFixed(1)+'" opacity="'+(1-f[2]/9).toFixed(2)+'"/>'});
    g.p.forEach(function(q){s+='<circle cx="'+q.x.toFixed(1)+'" cy="'+q.y.toFixed(1)+'" r="'+g.r+'" fill="'+col+'"/>'});return s};
  g.set(o.n||12);return g}
var SGS={};function sg(k,o){return SGS[k]||(SGS[k]=SG(o))}
/* ===== 찌그러졌다 펴지는 탁구공 : 속 입자 빠르기(온도)가 올라가면 안쪽 압력이 커져 찌그러진 부분이 천천히 펴진다 =====
   d(깊이 0~1)는 온도 T 에서 정해지는 목표값(1 - (T-20)/32)으로 부드럽게 따라가며, 한 번 펴진 뒤 식어도 다시 찌그러지지 않는다(ratchet=true) */
function ppR(R,D,ang){return function(a){var q=a-ang;q=Math.atan2(Math.sin(q),Math.cos(q));return R*(1-D*.32*Math.exp(-Math.pow(Math.abs(q)/.6,3)))}}
function PBall(key,R,n,ang){var S=sg(key,{n:n,r:4.2,v:1.4,rel:.06,fs:.55,box:[-R,-R,R,R],f:function(x,y){return Math.hypot(x,y)-R*.9}});
  if(S.inited)return S;S.inited=1;S.R=R;S.D=1;S.Dm=1;S.ang=ang==null?-.7:ang;S.f=function(x,y){var a=Math.atan2(y,x);return Math.hypot(x,y)-ppR(S.R,S.D,S.ang)(a)+2.5};
  S.upd=function(T,ratchet){var tg=cl(1-(T-20)/32,0,1.45),now=performance.now(),dt=S.tn?Math.min(.2,(now-S.tn)/1000):.016;S.tn=now;S.D+=(tg-S.D)*(1-Math.exp(-dt*2.4));if(ratchet&&S.D>S.Dm)S.D=S.Dm;S.Dm=Math.min(S.Dm==null?1:S.Dm,S.D);S.v=1.1+2.6*cl(T/80,0,1.1);S.step()};
  S.draw=function(x,y,T,gid){var s='<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+')"><path d="',f=ppR(R,S.D,S.ang);
    for(var i=0;i<=90;i++){var a=i/90*6.2832,r=f(a);s+=(i?'L':'M')+(Math.cos(a)*r).toFixed(1)+' '+(Math.sin(a)*r).toFixed(1)}
    s+='z" fill="rgba(255,255,255,.12)" stroke="#f2f2f7" stroke-width="5" stroke-linejoin="round"/>'+S.svg(heatCol(cl(T/90+.12,0,1)))+'<ellipse cx="'+(-R*.42)+'" cy="'+(-R*.5)+'" rx="'+(R*.16)+'" ry="'+(R*.1)+'" transform="rotate(-35 '+(-R*.42)+' '+(-R*.5)+')" fill="#fff" opacity=".28"/></g>';return s};
  return S}


/* 타원 칸 속 입자(상태 유지) : 칸(껍질)이 줄어드는 동안 입자는 계속 움직이며 껍질 안쪽 면까지 부딪친다. 줄어든 만큼 잠깐 더 빨라졌다가 원래 빠르기로 돌아온다
   rx, ry 는 입자 중심이 아니라 껍질 안쪽 면의 반지름(선 굵기의 절반을 뺀 값) */
function cellGas(key,rx,ry,n,r,v,fs){var S=sg(key,{n:n,r:r,v:v,rel:.05,fs:fs||.5,box:[-rx,-ry,rx,ry],f:function(x,y){return (Math.hypot(x/rx,y/ry)-1)*Math.min(rx,ry)}});
  var shr=S.ry?(S.ry-ry)/ry:0;S.rx=rx;S.ry=ry;S.f=function(x,y){var m=Math.min(S.rx,S.ry);return (Math.hypot(x/S.rx,y/S.ry)-1)*m};S.v=v;
  if(shr!==0){var fk=cl(1+2.2*shr,.6,1.6);S.p.forEach(function(q){q.vx*=fk;q.vy*=fk})}S.step();return S}
/* 곡선(베지어) 여러 조각으로 된 껍질의 옆면 폭 표 : segs = [[P0,P1,P2,P3],...] (x=중심에서 거리, y), hwAt(y) 로 폭을 얻는다 */
function bezTab(segs){var T=[];segs.forEach(function(s){for(var i=0;i<=24;i++){var t=i/24,u=1-t;T.push([u*u*u*s[0][1]+3*u*u*t*s[1][1]+3*u*t*t*s[2][1]+t*t*t*s[3][1],u*u*u*s[0][0]+3*u*u*t*s[1][0]+3*u*t*t*s[2][0]+t*t*t*s[3][0]])}});
  return function(y){var a=T[0],b;if(y<=T[0][0])return T[0][1];for(var i=1;i<T.length;i++){b=T[i];if(y<=b[0]){var d=b[0]-a[0];return d<1e-6?b[1]:a[1]+(b[1]-a[1])*(y-a[0])/d}a=b}return T[T.length-1][1]}}
/* 속도 화살표 : 입자 중심에서 속도 방향으로, 가늘고 작은 머리. 길이 = 속력 × k */
function vArrow(x,y,vx,vy,k){var sp=Math.hypot(vx,vy);if(sp<.01)return '';var L=sp*k,ux=vx/sp,uy=vy/sp,hx=x+ux*L,hy=y+uy*L,h=Math.min(5,L*.5);
  return '<line x1="'+x.toFixed(1)+'" y1="'+y.toFixed(1)+'" x2="'+(hx-ux*h*.6).toFixed(1)+'" y2="'+(hy-uy*h*.6).toFixed(1)+'" stroke="#fff" stroke-width="2" stroke-linecap="round"/><polygon points="'+hx.toFixed(1)+','+hy.toFixed(1)+' '+(hx-ux*h-uy*h*.55).toFixed(1)+','+(hy-uy*h+ux*h*.55).toFixed(1)+' '+(hx-ux*h+uy*h*.55).toFixed(1)+','+(hy-uy*h-ux*h*.55).toFixed(1)+'" fill="#fff"/>'}
/* ===== 피스톤 한 몸(판 + 막대 + 손잡이) ===== 
   dir 'v' : 위쪽이 열린 세로 용기, 피스톤이 위에서 내려옴.  dir 'h' : 오른쪽이 열린 가로 용기, 피스톤이 오른쪽에서 들어옴.
   b = [x0,y0,x1,y1] 용기 안쪽, p = 피스톤 판의 위치(세로: y, 가로: x), rod = 막대 길이(손잡이까지) */
function cylSvg(b,dir,o){o=o||{};var x0=b[0],y0=b[1],x1=b[2],y1=b[3],c=o.c||'#d1d1d6',w=o.w||4,fl=o.fill||'rgba(255,255,255,.05)',ex=o.ext==null?18:o.ext,s;
  if(dir==='v'){s='<rect x="'+x0+'" y="'+(y0-ex)+'" width="'+(x1-x0)+'" height="'+(y1-y0+ex)+'" fill="'+fl+'"/><path d="M'+x0+' '+(y0-ex)+' V'+y1+' H'+x1+' V'+(y0-ex)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>'}
  else{s='<rect x="'+x0+'" y="'+y0+'" width="'+(x1-x0+ex)+'" height="'+(y1-y0)+'" fill="'+fl+'"/><path d="M'+(x1+ex)+' '+y0+' H'+x0+' V'+y1+' H'+(x1+ex)+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>'}
  return s}
function pistonSvg(b,dir,p,o){o=o||{};var x0=b[0],y0=b[1],x1=b[2],y1=b[3],rod=o.rod==null?70:o.rod,t=o.t||14,hw=o.hw||Math.min(70,((dir==='v'?x1-x0:y1-y0))*.7),col=o.col||'#FF9F0A',s;
  if(dir==='v'){var cx=(x0+x1)/2;
    s='<rect x="'+(cx-4)+'" y="'+(p-rod)+'" width="8" height="'+(rod-t+2)+'" fill="#b9b9c0"/><rect x="'+(cx-hw/2)+'" y="'+(p-rod-12)+'" width="'+hw+'" height="12" rx="6" fill="#e5e5ea" stroke="#8e8e93" stroke-width="2"/><rect x="'+(x0+2)+'" y="'+(p-t)+'" width="'+(x1-x0-4)+'" height="'+t+'" rx="2" fill="'+col+'"/><rect x="'+(x0+2)+'" y="'+(p-t)+'" width="'+(x1-x0-4)+'" height="3" fill="rgba(255,255,255,.35)"/>'}
  else{var cy=(y0+y1)/2;
    s='<rect x="'+(p+t-2)+'" y="'+(cy-4)+'" width="'+(rod-t+2)+'" height="8" fill="#b9b9c0"/><rect x="'+(p+rod)+'" y="'+(cy-hw/2)+'" width="12" height="'+hw+'" rx="6" fill="#e5e5ea" stroke="#8e8e93" stroke-width="2"/><rect x="'+p+'" y="'+(y0+2)+'" width="'+t+'" height="'+(y1-y0-4)+'" rx="2" fill="'+col+'"/><rect x="'+p+'" y="'+(y0+2)+'" width="3" height="'+(y1-y0-4)+'" fill="rgba(255,255,255,.35)"/>'}
  return s}
/* 용기 + 피스톤 한 번에. 입자 상자 g.b 는 피스톤 판 안쪽 면까지 = [x0, p, x1, y1](세로) / [x0,y0,p,y1](가로) */
function pisSvg(b,dir,p,o){return cylSvg(b,dir,o)+pistonSvg(b,dir,p,o)}

/* 장면에 들어와 있는 동안만 도는 애니메이션 묶음 */
function animScene(id,fn,onEnter){var rf=0;function loop(t){fn(t);rf=requestAnimationFrame(loop)}
  reg(id,{enter:function(){if(onEnter)onEnter();cancelAnimationFrame(rf);rf=requestAnimationFrame(loop)},leave:function(){cancelAnimationFrame(rf);rf=0}})}
/* 퍼져 나가는 입자 무리(그림용) : 출발점에서 dir 방향으로 흐르며 흩어진다 */
function puff(t,sx,sy,dx,dy,n,spread,col,r,speed){var s='';speed=speed||.22;
  for(var i=0;i<n;i++){var a=(t*speed+i/n)%1,ph=i*12.9898,wx=Math.sin(ph+t*1.7)*spread*a+Math.sin(ph*3.1)*spread*.6*a,wy=Math.cos(ph*1.3+t*1.3)*spread*a+Math.cos(ph*2.3)*spread*.6*a;
    s+='<circle cx="'+(sx+dx*a+wx).toFixed(1)+'" cy="'+(sy+dy*a+wy).toFixed(1)+'" r="'+(r||7)+'" fill="'+col+'" opacity="'+(Math.min(1,a*6)*(1-a*.75)).toFixed(2)+'"/>'}return s}

/* 둥근 용기 속 입자 : 벽에 부딪힌 방향(8칸)을 센다 */
function CGas(cx,cy,R,n,v,r){var g={cx:cx,cy:cy,R:R,v:v,r:r,fs:1,p:[],sec:[0,0,0,0,0,0,0,0],flash:[]};
  g.set=function(n){while(g.p.length<n){var a=rnd(0,6.283),d=rnd(0,g.R-g.r-4),b=rnd(0,6.283);g.p.push({x:g.cx+Math.cos(a)*d,y:g.cy+Math.sin(a)*d,vx:Math.cos(b),vy:Math.sin(b),k:rnd(.8,1.2)})}g.p.length=n};
  g.step=function(){g.p.forEach(function(q){var s=g.v*q.k;q.x+=q.vx*s;q.y+=q.vy*s;var dx=q.x-g.cx,dy=q.y-g.cy,d=Math.hypot(dx,dy),lim=g.R-g.r;
    if(d>lim){var nx=dx/d,ny=dy/d,dot=q.vx*nx+q.vy*ny;if(dot>0){q.vx-=2*dot*nx;q.vy-=2*dot*ny}q.x=g.cx+nx*lim;q.y=g.cy+ny*lim;
      var a=Math.atan2(ny,nx),k=((Math.round(a/(Math.PI/4))%8)+8)%8;g.sec[k]++;g.flash.push([g.cx+nx*g.R,g.cy+ny*g.R,0])}});
    g.flash.forEach(function(f){f[2]++});g.flash=g.flash.filter(function(f){return f[2]<10})};
  g.svg=function(col){var s='';g.flash.forEach(function(f){s+='<circle cx="'+f[0].toFixed(1)+'" cy="'+f[1].toFixed(1)+'" r="'+((8+f[2]*2.2)*g.fs).toFixed(1)+'" fill="none" stroke="#FFD60A" stroke-width="'+(4*Math.max(.6,g.fs)).toFixed(1)+'" opacity="'+(1-f[2]/10)+'"/>'});
    g.p.forEach(function(q){s+='<circle cx="'+q.x.toFixed(1)+'" cy="'+q.y.toFixed(1)+'" r="'+g.r+'" fill="'+col+'"/>'});return s};
  g.set(n);return g}

/* 그래프 축 */
function axes(x0,y0,w,h,xl,yl,col,fs,xb){col=col||'#a1a1a6';fs=fs||24;return '<path d="M'+x0+' '+(y0-h)+' V'+y0+' H'+(x0+w)+'" fill="none" stroke="'+col+'" stroke-width="4"/>'+
  '<polygon points="'+x0+','+(y0-h-14)+' '+(x0-8)+','+(y0-h)+' '+(x0+8)+','+(y0-h)+'" fill="'+col+'"/><polygon points="'+(x0+w+14)+','+y0+' '+(x0+w)+','+(y0-8)+' '+(x0+w)+','+(y0+8)+'" fill="'+col+'"/>'+
  TX(x0+w+(xb?10:6),y0+(xb||-16),xl,col,fs,'end',600)+TX(x0+10,y0-h-24,yl,col,fs,'start',600)}

/* 압력계 */
function gauge(v,max,lab){var a=Math.PI*(1-cl(v/max,0,1)),cx=270,cy=165,R=140,s='<path d="M'+(cx-R)+' '+cy+' A'+R+' '+R+' 0 0 1 '+(cx+R)+' '+cy+'" fill="none" stroke="#3a3a3c" stroke-width="24" stroke-linecap="round"/>';
  s+='<path d="M'+(cx-R)+' '+cy+' A'+R+' '+R+' 0 0 1 '+(cx+R*Math.cos(a)).toFixed(1)+' '+(cy-R*Math.sin(a)).toFixed(1)+'" fill="none" stroke="#FFD60A" stroke-width="24" stroke-linecap="round"/>';
  s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+(R-34)*Math.cos(a)).toFixed(1)+'" y2="'+(cy-(R-34)*Math.sin(a)).toFixed(1)+'" stroke="#FF453A" stroke-width="7" stroke-linecap="round"/><circle cx="'+cx+'" cy="'+cy+'" r="13" fill="#f5f5f7"/>';
  return s+TX(cx-R+4,cy+30,'작음','#a1a1a6',20,'start')+TX(cx+R-4,cy+30,'큼','#a1a1a6',20,'end')+TX(cx,cy+34,lab||'압력','#f5f5f7',24)}
/* 온도 → 입자 색 */
function tcol(T){var u=cl(T/100,0,1);return 'rgb('+Math.round(100+155*u)+','+Math.round(200-120*u)+','+Math.round(255-200*u)+')'}
/* (구) arrowP — 새 방식: g.svg(col,true,배율) */
function arrowP(g,col,k){return g.svg(col,false,k)}
/* 정답 카드 클릭 고르기: 장면 안 .mdl[data-m] 중 정답 ok */
function modelPick(id,ok){function mark(on){$$('#'+id+' .mdl').forEach(function(m){if(m.dataset.m==='o')return;m.classList.toggle('right',on&&m.dataset.m===ok);m.classList.toggle('wrong',on&&m.dataset.m!==ok)})}
  $$('#'+id+' .mdl').forEach(function(m){if(m.dataset.m==='o')return;m.addEventListener('click',function(){mark(true);m.dataset.m===ok?ding():pop()})});return mark}
/* 학생 앱과 같은 시뮬레이션을 TV 장면에 띄우기 : 장면에 들어오면 그리고, 나가면 지운다(애니메이션도 멈춤) */
function tvSim(sid,key,hid,mission){reg(sid,{enter:function(){var h=document.getElementById(hid);h.innerHTML='';
  import('./gas-sims.js?v=20261211g6').then(function(m){m.GAS_SIMS[key]({target:{text:mission}},h,null);
    /* 두 칸 배치 : 왼쪽 = 미션 + 첫 그림, 오른쪽 = 나머지 (요소는 그대로 h 안에 있으므로 이벤트는 그대로 동작) */
    if(h.classList.contains('two')){var a=document.createElement('div'),b=document.createElement('div'),k=[].slice.call(h.children),f=h.querySelector('.sim');k.forEach(function(n){(n.classList.contains('mission')||n===f?a:b).appendChild(n)});h.appendChild(a);h.appendChild(b)}})},leave:function(){document.getElementById(hid).innerHTML=''}})}
/* 고무공 · 풍선 같은 둥근 용기 속 입자(그림용) : 고정된 무늬로 흔들림 */
function blob(cx,cy,rx,ry,n,col,t,r){var s='';for(var i=0;i<n;i++){var a=i*2.399,d=Math.sqrt((i+.5)/n)*.82,x=cx+Math.cos(a+Math.sin(t*2+i)*.15)*rx*d,y=cy+Math.sin(a+Math.cos(t*2.3+i)*.15)*ry*d;s+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(r||9)+'" fill="'+col+'"/>'}return s}
/* ===== 정리 장면 모션 카드 : endScene([function(t){return svg문자열}, ...]) — 카드(460×250)마다 하나씩 ===== */
function endScene(fns){var t0=0;animScene('sc-end',function(ms){if(!t0)t0=ms;var t=(ms-t0)/1000;
  $$('#sc-end svg.endv').forEach(function(s,i){if(fns[i])s.innerHTML=fns[i](t)})},function(){t0=0})}
/* 작은 화살표(머리 ≈ max(10, 굵기×2.3), 폭은 머리의 절반, 선 길이의 42% 이하) */
function EA(x1,y1,x2,y2,c,w){w=w||4;var L=Math.hypot(x2-x1,y2-y1);if(L<3)return '';var ux=(x2-x1)/L,uy=(y2-y1)/L,h=Math.min(L*.42,Math.max(10,w*2.3)),hw=h*.5,bx=x2-ux*h,by=y2-uy*h;
  return '<line x1="'+x1+'" y1="'+y1+'" x2="'+bx+'" y2="'+by+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/><polygon points="'+x2+','+y2+' '+(bx-uy*hw)+','+(by+ux*hw)+' '+(bx+uy*hw)+','+(by-ux*hw)+'" fill="'+c+'"/>'}
function ET(x,y,s,c,px,a){return '<text x="'+x+'" y="'+y+'" fill="'+(c||'#f5f5f7')+'" font-size="'+(px||20)+'" font-weight="700" text-anchor="'+(a||'middle')+'">'+s+'</text>'}
/* 상자 속에서 튕기는 입자(상태 없이 시간으로 계산) : 벽에 닿으면 노란 점 */
function etri(u){u=((u%2)+2)%2;return u<1?u:2-u}
function EP(x,y,w,h,n,sp,t,col,r){r=r||7;var s='';for(var i=0;i<n;i++){var a=i*2.399+.3,vx=Math.cos(a)*sp*(.7+(i%3)*.15),vy=Math.sin(a)*sp*(.7+(i%4)*.1),
    ux=etri(i*.37+vx*t/Math.max(20,w-2*r)),uy=etri(i*.61+vy*t/Math.max(20,h-2*r)),px=x+r+ux*(w-2*r),py=y+r+uy*(h-2*r);
    s+='<circle cx="'+px.toFixed(1)+'" cy="'+py.toFixed(1)+'" r="'+r+'" fill="'+col+'"/>';
    if(ux<.03||ux>.97||uy<.03||uy>.97)s+='<circle cx="'+(ux<.03?x:ux>.97?x+w:px).toFixed(1)+'" cy="'+(uy<.03?y:uy>.97?y+h:py).toFixed(1)+'" r="5" fill="#FFD60A"/>'}return s}
/* 세로 용기 + 피스톤 (위가 피스톤) */
function ECyl(x,yb,w,H,top,c){return '<rect x="'+x+'" y="'+(yb-H)+'" width="'+w+'" height="'+H+'" fill="rgba(255,255,255,.05)" stroke="#8e8e93" stroke-width="3"/><rect x="'+x+'" y="'+(top-9)+'" width="'+w+'" height="9" fill="#FF9F0A"/><rect x="'+(x+w/2-4)+'" y="'+(yb-H-14)+'" width="8" height="'+(top-9-(yb-H-14))+'" fill="#FF9F0A"/>'}
function ewave(t,p){return (1-Math.cos(t*2*Math.PI/p))/2}

/* ===== 직접 끌어서 조작하는 시뮬레이션 공통 도구 (8차시 개편) ===== */
/* svg 안 물체를 손가락·마우스로 끈다 : down(p)이 true 를 돌려주면 끌기 시작 */
function dragSvg(sv,o){sv.style.touchAction='none';var on=false;
  sv.addEventListener('pointerdown',function(e){var p=SP(sv,e);if(o.down(p,e)){on=true;try{sv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()}});
  sv.addEventListener('pointermove',function(e){if(on&&o.move)o.move(SP(sv,e),e)});
  function up(e){if(!on)return;on=false;if(o.up)o.up(SP(sv,e),e)}
  sv.addEventListener('pointerup',up);sv.addEventListener('pointercancel',up)}
function sstep(a,b,x){var t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)}
function lerp(a,b,t){return a+(b-a)*t}
/* 온도 색 : u 0(차가움) ~ 1(뜨거움) */
function heatCol(u){u=cl(u,0,1);return 'rgb('+Math.round(100+155*u)+','+Math.round(190-50*u)+','+Math.round(255-215*u)+')'}
/* 단위 원 안에서 튕기는 입자 */
function UP(n){var a=[];for(var i=0;i<n;i++)a.push(UPn());return a}
function UPn(y){var r=Math.sqrt(Math.random())*.8,t=rnd(0,6.283),b=rnd(0,6.283);return{x:Math.cos(t)*r,y:y==null?Math.sin(t)*r:y,vx:Math.cos(b),vy:Math.sin(b),k:rnd(.8,1.2)}}
function upStep(P,sp){P.forEach(function(q){var s=sp*q.k;q.x+=q.vx*s;q.y+=q.vy*s;var d=Math.hypot(q.x,q.y);if(d>1){var nx=q.x/d,ny=q.y/d,dot=q.vx*nx+q.vy*ny;if(dot>0){q.vx-=2*dot*nx;q.vy-=2*dot*ny}q.x=nx;q.y=ny}})}
/* 확대 렌즈 : 물체 속 기체 입자를 크게 보여 준다. vol = 부피 배율(그림용으로 과장), 점선 = 처음 크기 */
function lens(lx,ly,R,vol,P,col,label){var rin=R*.78*Math.sqrt(Math.max(.2,vol)),s='';
  s+='<circle cx="'+lx+'" cy="'+ly+'" r="'+R+'" fill="#0e2233" stroke="#e5e5ea" stroke-width="5"/>';
  s+='<circle cx="'+lx+'" cy="'+ly+'" r="'+(R*.78)+'" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-dasharray="6 6"/>';
  s+='<circle cx="'+lx+'" cy="'+ly+'" r="'+rin.toFixed(1)+'" fill="rgba(110,180,255,.16)" stroke="#8ecbff" stroke-width="3"/>';
  P.forEach(function(q){s+='<circle cx="'+(lx+q.x*(rin-7)).toFixed(1)+'" cy="'+(ly+q.y*(rin-7)).toFixed(1)+'" r="7" fill="'+col+'"/>'});
  if(label)s+='<text x="'+lx+'" y="'+(ly-R-12)+'" fill="#a1a1a6" font-size="22" font-weight="700" text-anchor="middle">'+label+'</text>';
  return s}

/* 손(오른손, 스포이트를 쥔 모습) : 원점 = 쥔 물체(고무 부분) 중심.
   뒤쪽(손등·팔)과 앞쪽(엄지·네 손가락: 마디 주름·손톱)을 따로 그려 물체가 손 사이에 끼도록 한다 */
function handPart(front){var SK='#F2C49B',ED='#B5835C',CR='#C48F66',s='';
  function fing(y,x0,x1,w){var h=w/2,tl=x1;return '<path d="M'+x0+' '+(y-h)+' Q'+((x0+tl)/2)+' '+(y-h-7)+' '+(tl+h*.8)+' '+(y-h+3)+' A'+(h*.92)+' '+h+' 0 0 0 '+(tl+h*.8)+' '+(y+h)+' Q'+((x0+tl)/2)+' '+(y+h+7)+' '+x0+' '+(y+h)+'Z" fill="'+SK+'" stroke="'+ED+'" stroke-width="3" stroke-linejoin="round"/>'
    +[.55,.2].map(function(f){var cx=tl+(x0-tl)*f;return '<path d="M'+cx+' '+(y-h+6)+' Q'+(cx+5)+' '+y+' '+cx+' '+(y+h-6)+'" fill="none" stroke="'+CR+'" stroke-width="2.6" stroke-linecap="round"/>'}).join('')
    +'<path d="M'+(tl+h*.9)+' '+(y-h*.52)+' Q'+(tl+h*.35)+' '+(y-h*.62)+' '+(tl+h*.28)+' '+y+' Q'+(tl+h*.35)+' '+(y+h*.62)+' '+(tl+h*.9)+' '+(y+h*.52)+'Z" fill="#FBE3D2" stroke="#C9966E" stroke-width="1.8"/>'}
  if(!front){/* 손등 + 팔(소매) : 오른쪽 아래로 이어짐 */
    s+='<path d="M60 -92 C140 -100 172 -20 170 60 C168 130 132 162 70 160Z" fill="'+SK+'"/>';
    s+='<path d="M104 116 L156 4 L456 144 L404 256Z" fill="'+SK+'"/><path d="M104 116 L404 256 M156 4 L456 144" stroke="'+ED+'" stroke-width="3" fill="none"/>';
    s+='<path d="M72 -90 C140 -98 172 -20 170 60 C168 130 132 162 70 160" fill="none" stroke="'+ED+'" stroke-width="3"/>';
    s+='<path d="M330 120 L382 8 L496 62 L444 174Z" fill="#48484a"/><path d="M330 120 L382 8" stroke="#636366" stroke-width="5"/>';return s}
  /* 앞쪽 : 엄지(위) + 검지·중지·약지·새끼 (오른쪽 손바닥에서 왼쪽으로 물체를 감싼다) */
  s+=fing(-70,128,-34,31)+fing(-26,134,-84,35)+fing(14,136,-92,36)+fing(54,132,-84,34)+fing(92,124,-52,30);
  return s}


/* 가로 주사기 몸통을 감싸 쥔 손 : handPart(스포이트용)를 90° 돌려 손바닥이 아래, 손가락이 몸통 위로 감아 올라가게 한다.
   front=false → 몸통 뒤(손등·팔), front=true → 몸통 앞(엄지·네 손가락). mir=true 이면 좌우 반전(팔이 오른쪽 아래로) */
function gripHand(cx,cy,sc,front,mir){return '<g transform="translate('+cx+' '+cy+') scale('+(mir?-sc:sc)+' '+sc+') rotate(90)">'+handPart(front)+'</g>'}
