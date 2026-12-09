/* ===== 기체의 성질 단원 공통 도구 (tools/gas/common.js) ===== */

/* ---------- 공통 도구 ---------- */
function cl(v,a,b){return Math.max(a,Math.min(b,v))}
function rnd(a,b){return a+Math.random()*(b-a)}
/* 눌러서 확인하기 카드 : 장면에 들어올 때마다 닫힘 */
document.addEventListener('click',function(e){var c=e.target.closest('.rvc');if(!c)return;c.classList.toggle('open');if(c.classList.contains('open'))pop()});
/* 입자 상자 : 벽에 부딪히면 튕기고, 벽마다 충돌 횟수를 센다 */
function Gas(o){var g={b:o.b,n:0,p:[],v:o.v||3,r:o.r||9,hits:{l:0,r:0,t:0,b:0},flash:[]};
  g.set=function(n){while(g.p.length<n){var a=Math.random()*6.283;g.p.push({x:rnd(g.b[0]+g.r,g.b[2]-g.r),y:rnd(g.b[1]+g.r,g.b[3]-g.r),a:a,k:rnd(.75,1.25)})}g.p.length=n};
  g.step=function(){var B=g.b,r=g.r;g.p.forEach(function(q){var s=g.v*q.k;q.x+=Math.cos(q.a)*s;q.y+=Math.sin(q.a)*s;
      if(q.x<B[0]+r){q.x=B[0]+r;q.a=Math.PI-q.a;g.hits.l++;g.flash.push([B[0],q.y,0,'l'])}
      if(q.x>B[2]-r){q.x=B[2]-r;q.a=Math.PI-q.a;g.hits.r++;g.flash.push([B[2],q.y,0,'r'])}
      if(q.y<B[1]+r){q.y=B[1]+r;q.a=-q.a;g.hits.t++;g.flash.push([q.x,B[1],0,'t'])}
      if(q.y>B[3]-r){q.y=B[3]-r;q.a=-q.a;g.hits.b++;g.flash.push([q.x,B[3],0,'b'])}});
    g.flash.forEach(function(f){f[2]++});g.flash=g.flash.filter(function(f){return f[2]<10})};
  g.svg=function(col,fl){var s='';if(fl!==false)g.flash.forEach(function(f){var a=1-f[2]/10;s+='<circle cx="'+f[0]+'" cy="'+f[1]+'" r="'+(10+f[2]*2.4)+'" fill="none" stroke="#FFD60A" stroke-width="4" opacity="'+a+'"/>'});
    g.p.forEach(function(q){s+='<circle cx="'+q.x.toFixed(1)+'" cy="'+q.y.toFixed(1)+'" r="'+g.r+'" fill="'+(q.c||col||'#64D2FF')+'"/>'});return s};
  g.set(o.n||20);return g}

/* 장면에 들어와 있는 동안만 도는 애니메이션 묶음 */
function animScene(id,fn,onEnter){var rf=0;function loop(t){fn(t);rf=requestAnimationFrame(loop)}
  reg(id,{enter:function(){if(onEnter)onEnter();cancelAnimationFrame(rf);rf=requestAnimationFrame(loop)},leave:function(){cancelAnimationFrame(rf);rf=0}})}
/* 퍼져 나가는 입자 무리(그림용) : 출발점에서 dir 방향으로 흐르며 흩어진다 */
function puff(t,sx,sy,dx,dy,n,spread,col,r,speed){var s='';speed=speed||.22;
  for(var i=0;i<n;i++){var a=(t*speed+i/n)%1,ph=i*12.9898,wx=Math.sin(ph+t*1.7)*spread*a+Math.sin(ph*3.1)*spread*.6*a,wy=Math.cos(ph*1.3+t*1.3)*spread*a+Math.cos(ph*2.3)*spread*.6*a;
    s+='<circle cx="'+(sx+dx*a+wx).toFixed(1)+'" cy="'+(sy+dy*a+wy).toFixed(1)+'" r="'+(r||7)+'" fill="'+col+'" opacity="'+(Math.min(1,a*6)*(1-a*.75)).toFixed(2)+'"/>'}return s}

/* 둥근 용기 속 입자 : 벽에 부딪힌 방향(8칸)을 센다 */
function CGas(cx,cy,R,n,v,r){var g={cx:cx,cy:cy,R:R,v:v,r:r,p:[],sec:[0,0,0,0,0,0,0,0],flash:[]};
  g.set=function(n){while(g.p.length<n){var a=rnd(0,6.283),d=rnd(0,g.R-g.r-4),b=rnd(0,6.283);g.p.push({x:g.cx+Math.cos(a)*d,y:g.cy+Math.sin(a)*d,vx:Math.cos(b),vy:Math.sin(b),k:rnd(.8,1.2)})}g.p.length=n};
  g.step=function(){g.p.forEach(function(q){var s=g.v*q.k;q.x+=q.vx*s;q.y+=q.vy*s;var dx=q.x-g.cx,dy=q.y-g.cy,d=Math.hypot(dx,dy),lim=g.R-g.r;
    if(d>lim){var nx=dx/d,ny=dy/d,dot=q.vx*nx+q.vy*ny;if(dot>0){q.vx-=2*dot*nx;q.vy-=2*dot*ny}q.x=g.cx+nx*lim;q.y=g.cy+ny*lim;
      var a=Math.atan2(ny,nx),k=((Math.round(a/(Math.PI/4))%8)+8)%8;g.sec[k]++;g.flash.push([g.cx+nx*g.R,g.cy+ny*g.R,0])}});
    g.flash.forEach(function(f){f[2]++});g.flash=g.flash.filter(function(f){return f[2]<10})};
  g.svg=function(col){var s='';g.flash.forEach(function(f){s+='<circle cx="'+f[0].toFixed(1)+'" cy="'+f[1].toFixed(1)+'" r="'+(8+f[2]*2.2)+'" fill="none" stroke="#FFD60A" stroke-width="4" opacity="'+(1-f[2]/10)+'"/>'});
    g.p.forEach(function(q){s+='<circle cx="'+q.x.toFixed(1)+'" cy="'+q.y.toFixed(1)+'" r="'+g.r+'" fill="'+col+'"/>'});return s};
  g.set(n);return g}

/* 그래프 축 */
function axes(x0,y0,w,h,xl,yl,col,fs,xb){col=col||'#a1a1a6';fs=fs||24;return '<path d="M'+x0+' '+(y0-h)+' V'+y0+' H'+(x0+w)+'" fill="none" stroke="'+col+'" stroke-width="4"/>'+
  '<polygon points="'+x0+','+(y0-h-14)+' '+(x0-8)+','+(y0-h)+' '+(x0+8)+','+(y0-h)+'" fill="'+col+'"/><polygon points="'+(x0+w+14)+','+y0+' '+(x0+w)+','+(y0-8)+' '+(x0+w)+','+(y0+8)+'" fill="'+col+'"/>'+
  TX(x0+w+(xb?10:6),y0+(xb||-16),xl,col,fs,'end',600)+TX(x0+10,y0-h-24,yl,col,fs,'start',600)}

/* 압력계 */
function gauge(v,max,lab){var a=Math.PI*(1-cl(v/max,0,1)),cx=270,cy=180,s='<path d="M60 180 A210 210 0 0 1 480 180" fill="none" stroke="#3a3a3c" stroke-width="26"/>';
  s+='<path d="M60 180 A210 210 0 0 1 '+(cx+210*Math.cos(a)).toFixed(1)+' '+(cy-210*Math.sin(a)).toFixed(1)+'" fill="none" stroke="#FFD60A" stroke-width="26"/>';
  s+='<line x1="'+cx+'" y1="'+cy+'" x2="'+(cx+170*Math.cos(a)).toFixed(1)+'" y2="'+(cy-170*Math.sin(a)).toFixed(1)+'" stroke="#FF453A" stroke-width="7" stroke-linecap="round"/><circle cx="'+cx+'" cy="'+cy+'" r="14" fill="#f5f5f7"/>';
  return s+TX(cx,cy-60,lab||'압력','#a1a1a6',26)}
/* 온도 → 입자 색 */
function tcol(T){var u=cl(T/100,0,1);return 'rgb('+Math.round(100+155*u)+','+Math.round(200-120*u)+','+Math.round(255-200*u)+')'}
/* 화살표가 붙은 입자(화살표 길이 = 빠르기) */
function arrowP(g,col,L){var s='';g.p.forEach(function(q){var l=L*q.k;s+='<circle cx="'+q.x.toFixed(1)+'" cy="'+q.y.toFixed(1)+'" r="'+g.r+'" fill="'+col+'"/>'+AR(q.x+Math.cos(q.a)*g.r,q.y+Math.sin(q.a)*g.r,q.x+Math.cos(q.a)*(g.r+l),q.y+Math.sin(q.a)*(g.r+l),col,4)});return s}
/* 정답 카드 클릭 고르기: 장면 안 .mdl[data-m] 중 정답 ok */
function modelPick(id,ok){function mark(on){$$('#'+id+' .mdl').forEach(function(m){if(m.dataset.m==='o')return;m.classList.toggle('right',on&&m.dataset.m===ok);m.classList.toggle('wrong',on&&m.dataset.m!==ok)})}
  $$('#'+id+' .mdl').forEach(function(m){if(m.dataset.m==='o')return;m.addEventListener('click',function(){mark(true);m.dataset.m===ok?ding():pop()})});return mark}
/* 학생 앱과 같은 시뮬레이션을 TV 장면에 띄우기 : 장면에 들어오면 그리고, 나가면 지운다(애니메이션도 멈춤) */
function tvSim(sid,key,hid,mission){reg(sid,{enter:function(){var h=document.getElementById(hid);h.innerHTML='';
  import('./gas-sims.js?v=20261203a').then(function(m){m.GAS_SIMS[key]({target:{text:mission}},h,null);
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
  P.forEach(function(q){s+='<circle cx="'+(lx+q.x*rin).toFixed(1)+'" cy="'+(ly+q.y*rin).toFixed(1)+'" r="7" fill="'+col+'"/>'});
  if(label)s+='<text x="'+lx+'" y="'+(ly-R-12)+'" fill="#a1a1a6" font-size="22" font-weight="700" text-anchor="middle">'+label+'</text>';
  return s}
