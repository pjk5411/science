/* ============================================================
   태양계 단원 공통: 천체 자료와 그림
   - 자료: NASA 행성 자료표 값(평균 지름 km, 태양과의 평균 거리 AU, 공전 주기 년)
   - 그림은 모두 코드로 새로 그림(SVG). 빛은 왼쪽(태양 쪽)에서 온다고 보고 오른쪽을 어둡게 칠함
   ============================================================ */
var AU_KM=149597871, SUN_D=1392700;
var PL=[
  {k:'me',n:'수성',d:4879,a:0.387,T:0.241,c:'#a39e98',t:'지구형'},
  {k:'ve',n:'금성',d:12104,a:0.723,T:0.615,c:'#e9d3a0',t:'지구형'},
  {k:'ea',n:'지구',d:12742,a:1.000,T:1.000,c:'#3d7fd6',t:'지구형'},
  {k:'ma',n:'화성',d:6779,a:1.524,T:1.881,c:'#c4532f',t:'지구형'},
  {k:'ju',n:'목성',d:139820,a:5.203,T:11.86,c:'#d9b58b',t:'목성형'},
  {k:'sa',n:'토성',d:116460,a:9.537,T:29.46,c:'#e5d09c',t:'목성형'},
  {k:'ur',n:'천왕성',d:50724,a:19.19,T:84.01,c:'#93d9df',t:'목성형'},
  {k:'ne',n:'해왕성',d:49244,a:30.07,T:164.8,c:'#4a72dc',t:'목성형'}];
var PLK={};PL.forEach(function(p){PLK[p.k]=p});window.PL=PL;window.PLK=PLK;
var _gid=0;

/* 행성 SVG: k 종류, (x,y) 중심, r 반지름, o.lit=false 이면 그늘 없이 */
function planetSVG(k,x,y,r,o){o=o||{};var id='pg'+(++_gid),P=PLK[k]||{c:'#999'},c=P.c,s='',f='';
  var defs='<defs><radialGradient id="'+id+'b" cx="38%" cy="35%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></radialGradient>'+
    '<linearGradient id="'+id+'n" x1="0" x2="1"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></linearGradient>'+
    '<clipPath id="'+id+'c"><circle cx="'+x+'" cy="'+y+'" r="'+r+'"/></clipPath></defs>';
  function band(y0,h,col,op){return '<rect x="'+(x-r)+'" y="'+(y+y0*r)+'" width="'+(2*r)+'" height="'+(h*r)+'" fill="'+col+'" opacity="'+(op||1)+'"/>'}
  function el(dx,dy,rx,ry,col,op){return '<ellipse cx="'+(x+dx*r)+'" cy="'+(y+dy*r)+'" rx="'+(rx*r)+'" ry="'+(ry*r)+'" fill="'+col+'" opacity="'+(op||1)+'"/>'}
  if(k==='me'){f=el(-.3,-.2,.18,.18,'#7d7872')+el(.25,.3,.12,.12,'#7d7872')+el(.35,-.35,.09,.09,'#86817b')+el(-.15,.45,.1,.1,'#8a857f')+el(.05,-.05,.07,.07,'#7d7872')}
  else if(k==='ve'){f=band(-.6,.25,'#f3e2b8',.7)+band(-.1,.3,'#dcc289',.5)+band(.35,.25,'#f3e2b8',.6)}
  else if(k==='ea'){f=el(-.35,-.1,.32,.42,'#3e9a4f')+el(.3,.25,.25,.3,'#7a9a3e')+el(.25,-.45,.2,.12,'#3e9a4f')+el(0,-.92,.5,.15,'#fff',.9)+el(0,.95,.5,.12,'#fff',.9)+
     '<path d="M'+(x-.8*r)+' '+(y+.1*r)+' q'+(.4*r)+' '+(-.25*r)+' '+(.8*r)+' 0 t'+(.7*r)+' '+(.1*r)+'" stroke="#fff" stroke-width="'+(.09*r)+'" fill="none" opacity=".8"/>'}
  else if(k==='ma'){f=el(-.2,.15,.35,.2,'#8e3a22',.7)+el(.35,-.2,.2,.12,'#8e3a22',.6)+el(0,-.9,.42,.18,'#fff',.95)}
  else if(k==='ju'){f=band(-.75,.18,'#b98b63')+band(-.4,.16,'#f1dcc0')+band(-.18,.2,'#a9774f')+band(.12,.14,'#f1dcc0')+band(.3,.18,'#b98b63')+band(.6,.15,'#e8d1b0')+el(.3,.38,.2,.11,'#c1502e')}
  else if(k==='sa'){f=band(-.6,.2,'#d1b77d',.7)+band(-.15,.15,'#f1e3bd',.8)+band(.2,.2,'#cdb075',.6)}
  else if(k==='ur'){f=band(-.95,.3,'#b7eef1',.5)}
  else if(k==='ne'){f=band(-.3,.08,'#7ea2ff',.6)+band(.3,.06,'#7ea2ff',.5)+el(-.2,.15,.18,.1,'#1f3a8f')}
  var disc='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/><g clip-path="url(#'+id+'c)">'+f+'</g><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+id+'b)"/>'+
    (o.lit===false?'':'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+id+'n)"/>');
  if(k==='sa'){var rx=2.25*r,ry=.5*r,g='<g transform="rotate(-12 '+x+' '+y+')">',ring=function(top){var a='';[[2.25,'#d8c49a',.11],[1.95,'#b8a170',.1],[1.6,'#e8d8b0',.14]].forEach(function(q){var X=q[0]*r,Y=q[0]*.22*r;
      a+='<path d="M'+(x+(top?-X:X))+' '+y+' A'+X+' '+Y+' 0 0 1 '+(x+(top?X:-X))+' '+y+'" stroke="'+q[1]+'" stroke-width="'+(q[2]*r)+'" fill="none"/>'});return a};
    return defs+g+ring(true)+'</g>'+disc+g+ring(false)+'</g>'}
  if(k==='ur')return defs+disc+'<ellipse cx="'+x+'" cy="'+y+'" rx="'+(.25*r)+'" ry="'+(1.35*r)+'" stroke="#d6f4f6" stroke-opacity=".4" stroke-width="'+Math.max(1,.04*r)+'" fill="none"/>';
  return defs+disc}

/* 태양 SVG (빛나는 공) */
function sunSVG(x,y,r,noGlow){var id='sg'+(++_gid);
  return '<defs><radialGradient id="'+id+'"><stop offset="0" stop-color="#fff6c8"/><stop offset=".55" stop-color="#FFD60A"/><stop offset=".85" stop-color="#FF9F0A"/><stop offset="1" stop-color="#FF6A00"/></radialGradient>'+
    '<radialGradient id="'+id+'g"><stop offset=".6" stop-color="#FFB800" stop-opacity=".45"/><stop offset="1" stop-color="#FFB800" stop-opacity="0"/></radialGradient></defs>'+
    (noGlow?'':'<circle cx="'+x+'" cy="'+y+'" r="'+(r*1.45)+'" fill="url(#'+id+'g)"/>')+'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+id+')"/>'}

/* 혜성 SVG: 핵(x,y), 꼬리 방향(태양 반대쪽) 각도 ang(라디안), 길이 L */
function cometSVG(x,y,ang,L,w){var id='cg'+(++_gid),ex=x+Math.cos(ang)*L,ey=y+Math.sin(ang)*L,nx=-Math.sin(ang),ny=Math.cos(ang);w=w||L*.18;
  return '<defs><linearGradient id="'+id+'" gradientUnits="userSpaceOnUse" x1="'+x+'" y1="'+y+'" x2="'+ex+'" y2="'+ey+'"><stop offset="0" stop-color="#e8f6ff" stop-opacity=".95"/><stop offset="1" stop-color="#7cc4ff" stop-opacity="0"/></linearGradient>'+
    '<radialGradient id="'+id+'h"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#cfefff" stop-opacity=".7"/><stop offset="1" stop-color="#7cc4ff" stop-opacity="0"/></radialGradient></defs>'+
    '<path d="M'+(x+nx*w*.25)+' '+(y+ny*w*.25)+' L'+(ex+nx*w)+' '+(ey+ny*w)+' L'+(ex-nx*w)+' '+(ey-ny*w)+' L'+(x-nx*w*.25)+' '+(y-ny*w*.25)+'Z" fill="url(#'+id+')"/>'+
    '<circle cx="'+x+'" cy="'+y+'" r="'+(w*.9)+'" fill="url(#'+id+'h)"/><circle cx="'+x+'" cy="'+y+'" r="'+Math.max(2,w*.18)+'" fill="#fff"/>'}

/* 소행성 SVG: 울퉁불퉁한 덩어리 (seed 고정) */
function rockSVG(x,y,r,seed,col){var s='',n=11,pts=[],R=function(i){var v=Math.sin(i*12.9898+seed*78.233)*43758.5453;return v-Math.floor(v)};
  for(var i=0;i<n;i++){var a=i/n*6.2832,rr=r*(.7+.45*R(i));pts.push([x+Math.cos(a)*rr*1.25,y+Math.sin(a)*rr*.85])}
  s='<path d="M'+pts.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1)}).join(' L')+'Z" fill="'+(col||'#8a7f74')+'" stroke="#5e554c" stroke-width="2" stroke-linejoin="round"/>';
  for(i=0;i<3;i++)s+='<circle cx="'+(x+(R(i+20)-.5)*r)+'" cy="'+(y+(R(i+30)-.5)*r*.6)+'" r="'+(r*.13*(1+R(i+40)))+'" fill="#000" opacity=".2"/>';
  return s}

/* 위성(달처럼 회색, 구덩이) */
function moonSVG(x,y,r,col){var id='mg'+(++_gid);col=col||'#b8b5ae';
  return '<defs><linearGradient id="'+id+'" x1="0" x2="1"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient></defs>'+
    '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/><circle cx="'+(x-r*.3)+'" cy="'+(y-r*.2)+'" r="'+(r*.2)+'" fill="#000" opacity=".15"/><circle cx="'+(x+r*.25)+'" cy="'+(y+r*.3)+'" r="'+(r*.15)+'" fill="#000" opacity=".15"/>'+
    '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+id+')"/>'}

/* 별 배경 (SVG 문자열) */
function starsSVG(w,h,n,seed){var s='',R=function(i){var v=Math.sin(i*91.17+(seed||1)*13.7)*43758.5453;return v-Math.floor(v)};
  for(var i=0;i<n;i++)s+='<circle cx="'+(R(i)*w).toFixed(1)+'" cy="'+(R(i+500)*h).toFixed(1)+'" r="'+(R(i+900)*1.4+.4).toFixed(2)+'" fill="#fff" opacity="'+(R(i+1300)*.6+.25).toFixed(2)+'"/>';return s}

/* 케플러 방정식: 평균 근점 이각 M → 이심 근점 이각 E */
function keplerE(M,e){var E=M;for(var i=0;i<12;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));return E}
function hiDPI(cv,w,h){var d=Math.min(2,(window.devicePixelRatio||1))*1.25;cv.width=Math.round(w*d);cv.height=Math.round(h*d);cv.style.width=w+'px';cv.style.height=h+'px';var c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return c}

/* ============================================================
   고퀄 천체 표면 그림(투명 PNG · images AI 생성, assets/img)
   - earth-globe.png / earth-top.png(북극 위) / moon-surface.png
   - 로드되면 아래 SA.moon · SA.body('ea') 가 코드 그림 대신 이 그림을 쓴다
   ============================================================ */
var SAIMG={},SAVER={earth:0,earthTop:0,moon:0};
(function(){function ld(k,n){var im=new Image();im.onload=function(){SAVER[k]++;try{window.dispatchEvent(new Event('sa-img'))}catch(e){}};im.src='../../assets/img/'+n+'.png';SAIMG[k]=im}
  ld('earth','earth-globe');ld('earthTop','earth-top');ld('moon','moon-surface')})();
function sImg(k){var im=SAIMG[k];return (im&&im.complete&&im.naturalWidth>0)?im:null}

/* ============================================================
   움직이는 천체 그림 (canvas) · window.SA
   - 공 모양: 빛이 오는 쪽(la: 천체 중심에서 빛 쪽을 향한 각도)은 밝고 반대쪽은 밤
   - 자전: 표면 무늬를 구 위의 경도·위도로 두고 돌려서 앞면만 그림
   - 태양: 쌀알 무늬가 끓듯 밝기가 바뀌고, 가장자리 홍염이 솟았다 가라앉음
   - 혜성: 꼬리는 늘 태양 반대쪽, 태양에 가까울수록 길고 밝게
   ============================================================ */
window.SA=(function(){
  function R(seed){var s=seed*9301+49297;return function(){s=(s*9301+49297)%233280;return s/233280}}
  /* 구 위 무늬: [경도, 위도, 크기(반지름 비), 색, 투명도] */
  var TEX={
    me:{b:'#9c978f',sp:[[0,.3,.18,'#7b766f',.9],[1.2,-.4,.14,'#7b766f',.8],[2.3,.1,.2,'#86817a',.8],[3.4,-.2,.12,'#77726b',.9],[4.4,.5,.15,'#827d76',.8],[5.4,-.5,.17,'#7b766f',.8],[.6,-.7,.1,'#bdb8b0',.7],[2.9,.6,.09,'#c4bfb7',.7]]},
    ve:{b:'#e6cf98',band:[['#f2e3bb',-.6,.22],['#d7bc84',-.15,.2],['#f0dfb2',.3,.25],['#d9be86',.7,.15]],bs:.02},
    ea:{b:'#2a64bd',sp:[[0,.35,.34,'#3d8a45',1],[.5,.1,.25,'#7c9446',1],[2.2,.25,.36,'#4a8c3f',1],[2.6,-.3,.22,'#8a8a4a',1],[4.2,-.25,.3,'#3f8a46',1],[4.9,.5,.2,'#4c8f45',1],[3.6,.05,.15,'#9a8a52',1]],
        cap:'#f4f7fb',cl:[[.4,.2,.22,'#fff',.75],[1.6,-.1,.3,'#fff',.6],[3.0,.45,.25,'#fff',.7],[4.5,-.35,.28,'#fff',.65],[5.6,.15,.2,'#fff',.7]]},
    ma:{b:'#c0532f',sp:[[0,.1,.3,'#8a3b22',.8],[1.8,-.2,.25,'#93422a',.7],[3.5,.25,.35,'#8c3d24',.7],[5,-.1,.2,'#8a3b22',.8]],cap:'#fbfbf8',capS:.2},
    ju:{b:'#d6b38b',band:[['#b8875e',-.78,.13],['#f0dcc0',-.55,.16],['#a8744d',-.3,.14],['#f3e2c8',-.08,.16],['#a97650',.14,.13],['#efdbbf',.33,.12],['#b98a60',.52,.14],['#e3cba8',.74,.15]],sp:[[0,-.32,.2,'#c1502e',.95]],bs:.035},
    sa:{b:'#e2cd98',band:[['#c9ad72',-.6,.18],['#f0e2bb',-.3,.16],['#d3b77d',-.05,.14],['#efe0b8',.2,.16],['#c8ab70',.5,.2]],bs:.02},
    ur:{b:'#97d8de',band:[['#b9ecef',-.75,.3],['#86ccd4',.4,.25]],bs:.01},
    ne:{b:'#3f67d6',band:[['#5a84ee',-.45,.1],['#2f53bb',-.1,.12],['#6b93f5',.35,.08]],sp:[[0,-.25,.18,'#1d3a91',.9],[2.5,.3,.07,'#e6eeff',.9]],bs:.03},
    mo:{b:'#b4b1aa',sp:[[0,.3,.28,'#8a8780',.8],[.9,.1,.22,'#8f8c85',.8],[1.6,-.3,.18,'#918e87',.7],[3,.2,.25,'#8c8982',.6],[4.4,-.2,.2,'#97948d',.6],[5.3,.5,.12,'#d6d3cc',.8],[2.3,-.6,.1,'#d9d6cf',.8]]},
    pl:{b:'#c9ad8f',sp:[[0,-.05,.42,'#efe4d3',.95],[2.2,.2,.3,'#8c6a4f',.8],[3.6,-.3,.25,'#94704f',.7],[5,.4,.2,'#a07d5c',.7]]},
    ce:{b:'#8d8983',sp:[[0,.3,.06,'#f2f2f0',1],[1.3,-.2,.25,'#77736e',.7],[3,.2,.2,'#7a7671',.7],[4.5,-.4,.22,'#7f7b75',.7]]},
    er:{b:'#dcdcd8',sp:[[1,.2,.3,'#c4c4c0',.6],[3.5,-.3,.25,'#c9c9c5',.6]]},
    io:{b:'#e6d36a',sp:[[0,.1,.15,'#c4542e',.9],[1.5,-.3,.12,'#3a2a20',.8],[2.8,.4,.18,'#f4efc0',.8],[4.2,-.1,.14,'#b9692e',.9],[5.2,.3,.1,'#3a2a20',.7]]},
    eu:{b:'#e9e0cf',sp:[[0,.2,.4,'#c8a984',.4],[2.5,-.3,.35,'#c3a07a',.4]]},
    ga:{b:'#9c9184',sp:[[0,.2,.35,'#6f655a',.7],[2.5,-.2,.3,'#c9bfb2',.6],[4.5,.3,.25,'#6b6156',.6]]},
    ca:{b:'#6e6458',sp:[[0,.3,.06,'#e6e0d6',.9],[1.5,-.2,.05,'#e6e0d6',.9],[3,.1,.07,'#e6e0d6',.9],[4.6,-.4,.05,'#e6e0d6',.9]]},
    ti:{b:'#d9a64a',band:[['#e6b95c',-.4,.3],['#c99438',.3,.3]],bs:0}
  };
  function spots(c,x,y,r,ph,L){L.forEach(function(f){var lo=f[0]+ph,la=f[1],cz=Math.cos(lo)*Math.cos(la);if(cz<=-.05)return;
    var px=x+r*Math.sin(lo)*Math.cos(la),py=y-r*Math.sin(la),k=Math.max(.12,cz);c.globalAlpha=(f[4]||1)*Math.min(1,(cz+.05)*4);c.fillStyle=f[3];
    c.beginPath();c.ellipse(px,py,f[2]*r*Math.max(.15,Math.sqrt(Math.max(0,1-Math.pow(Math.sin(lo)*Math.cos(la),2)))),f[2]*r*Math.max(.25,Math.cos(la)*.6+.4),0,0,6.2832);c.fill()});c.globalAlpha=1}
  function shade(c,x,y,r,la){var lx=Math.cos(la),ly=Math.sin(la),g=c.createLinearGradient(x+lx*r,y+ly*r,x-lx*r,y-ly*r);
    g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.5,'rgba(0,0,0,.06)');g.addColorStop(.66,'rgba(0,0,0,.32)');g.addColorStop(.8,'rgba(0,0,0,.72)');g.addColorStop(1,'rgba(0,0,0,.9)');
    c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,6.2832);c.fill();
    var h=c.createRadialGradient(x+lx*r*.45,y+ly*r*.45-r*.1,0,x+lx*r*.45,y+ly*r*.45,r*.9);h.addColorStop(0,'rgba(255,255,255,.22)');h.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=h;c.beginPath();c.arc(x,y,r,0,6.2832);c.fill();
    var l=c.createRadialGradient(x,y,r*.7,x,y,r);l.addColorStop(0,'rgba(0,0,0,0)');l.addColorStop(1,'rgba(0,0,0,.35)');c.fillStyle=l;c.beginPath();c.arc(x,y,r,0,6.2832);c.fill()}
  /* 토성 고리: 뒤쪽 반(half=0) / 앞쪽 반(half=1) */
  function rings(c,x,y,r,tilt,half,la,k){var A=[[2.27,1.95,'rgba(200,180,140,.75)'],[1.92,1.55,'rgba(232,214,170,.95)'],[1.5,1.24,'rgba(170,150,115,.55)']];if(k==='ur')A=[[1.95,1.9,'rgba(210,240,245,.35)']];
    c.save();c.translate(x,y);c.rotate(tilt==null?-.25:tilt);A.forEach(function(q){c.fillStyle=q[2];c.beginPath();
      if(half){c.ellipse(0,0,q[0]*r,q[0]*r*.24,0,0,Math.PI);c.ellipse(0,0,q[1]*r,q[1]*r*.24,0,Math.PI,0,true)}else{c.ellipse(0,0,q[0]*r,q[0]*r*.24,0,Math.PI,2*Math.PI);c.ellipse(0,0,q[1]*r,q[1]*r*.24,0,2*Math.PI,Math.PI,true)}
      c.fill()});c.restore()}
  /* 지구 표면 그림(earth-globe.png): (x,y) 중심, r 반지름, o.shade=빛 방향(라디안, 없으면 그늘 없음), o.rim=대기 테두리 */
  function earthImg(c,x,y,r,o){o=o||{};var im=sImg('earth');if(!im)return false;
    c.save();c.beginPath();c.arc(x,y,r,0,6.2832);c.clip();c.drawImage(im,x-r*1.01,y-r*1.01,r*2.02,r*2.02);c.restore();
    if(o.shade!=null)shade(c,x,y,r,o.shade);
    if(o.rim!==false){c.strokeStyle='rgba(120,180,255,.4)';c.lineWidth=Math.max(1,r*.045);c.beginPath();c.arc(x,y,r*1.01,0,6.2832);c.stroke()}
    return true}
  /* 북극 위에서 내려다본 지구(earth-top.png): rot 만큼 화면에서 돌린다 */
  function earthTopImg(c,x,y,r,rot){var im=sImg('earthTop');if(!im)return false;
    c.save();c.beginPath();c.arc(x,y,r,0,6.2832);c.clip();c.translate(x,y);c.rotate(rot||0);var q=r*1.02;c.drawImage(im,-q,-q,2*q,2*q);c.restore();return true}
  /* 늘 반쪽만 밝은 달: 어두운 달 표면 위에 빛 쪽(각도 a 방향) 반쪽만 밝게 · a=0 이면 오른쪽 반쪽 */
  function halfMoon(c,x,y,r,a){var im=sImg('moon');if(!im)return false;a=a||0;
    c.save();c.beginPath();c.arc(x,y,r,0,6.2832);c.clip();c.drawImage(im,x-r*1.02,y-r*1.02,r*2.04,r*2.04);c.fillStyle='rgba(8,9,14,.72)';c.fillRect(x-r,y-r,2*r,2*r);c.restore();
    c.save();c.beginPath();c.arc(x,y,r,0,6.2832);c.clip();c.beginPath();c.moveTo(x,y);c.arc(x,y,r*1.1,a-Math.PI/2,a+Math.PI/2);c.closePath();c.clip();c.drawImage(im,x-r*1.02,y-r*1.02,r*2.04,r*2.04);c.restore();return true}
  /* 행성·위성·왜소 행성 (k: me ve ea ma ju sa ur ne mo pl ce er io eu ga ca ti), t 초, la 빛 방향 */
  function body(c,k,x,y,r,t,la,o){o=o||{};
    /* 자전축 기울기 o.ax(라디안, 화면에서 북극이 오른쪽으로 기울어지는 각): 틀을 돌려 그리고, 고리는 적도면에 */
    if(o.ax){var L0=la==null?Math.PI:la,q={};for(var kk in o)q[kk]=o[kk];q.ax=0;q.eq=1;q.tilt=0;c.save();c.translate(x,y);c.rotate(o.ax);
      if(o.axis){c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=2;c.setLineDash([6,6]);c.beginPath();c.moveTo(0,-r*1.45);c.lineTo(0,-r*1.02);c.moveTo(0,r*1.02);c.lineTo(0,r*1.45);c.stroke();c.setLineDash([])}
      body(c,k,0,0,r,t,L0-o.ax,q);c.restore();return}
    /* 지구는 고퀄 표면 그림(earth-globe.png)으로: 빛 방향 그늘은 그대로 얹는다 */
    if(k==='ea'&&earthImg(c,x,y,r,r>=18?{shade:la==null?Math.PI:la,rim:true}:{rim:false}))return;
    var T=TEX[k]||TEX.mo,per=o.per||({ju:8,sa:9,ne:12,ur:14,ea:20,ma:20}[k]||30),ph=t*6.2832/per;
    if(k==='sa'&&!o.noRing)rings(c,x,y,r,o.eq?0:o.tilt,0,la,k);
    c.save();c.beginPath();c.arc(x,y,r,0,6.2832);c.clip();c.fillStyle=T.b;c.fillRect(x-r,y-r,2*r,2*r);
    if(T.band)T.band.forEach(function(b,i){c.fillStyle=b[0];c.beginPath();var y0=y+b[1]*r,h=b[2]*r;c.moveTo(x-r,y0);
      for(var s=0;s<=24;s++){var xx=x-r+2*r*s/24;c.lineTo(xx,y0+Math.sin(s*.9+t*(T.bs||0)*20+i)*h*.12)}for(s=24;s>=0;s--){xx=x-r+2*r*s/24;c.lineTo(xx,y0+h+Math.sin(s*.8-t*(T.bs||0)*20+i*2)*h*.12)}c.fill()});
    if(T.sp)spots(c,x,y,r,ph,T.sp);
    if(T.cap){c.fillStyle=T.cap;c.beginPath();c.ellipse(x,y-r*.97,r*(T.capS||.5),r*(T.capS||.5)*.45,0,0,6.2832);c.fill();if(k==='ea'){c.beginPath();c.ellipse(x,y+r*.98,r*.55,r*.18,0,0,6.2832);c.fill()}}
    if(T.cl)spots(c,x,y,r,ph*1.3+.5,T.cl);
    if(k==='ti'){c.fillStyle='rgba(240,190,90,.25)';c.fillRect(x-r,y-r,2*r,2*r)}
    c.restore();shade(c,x,y,r,la==null?Math.PI:la);
    if(k==='ea'||k==='ve'||k==='ti'){c.strokeStyle=k==='ea'?'rgba(120,180,255,.5)':'rgba(255,220,150,.35)';c.lineWidth=Math.max(1,r*.05);c.beginPath();c.arc(x,y,r*1.02,0,6.2832);c.stroke()}
    if((k==='sa'||k==='ur')&&!o.noRing){if(k==='ur'){c.save();c.translate(x,y);c.rotate(o.eq?0:1.45);c.strokeStyle='rgba(210,240,245,.35)';c.lineWidth=Math.max(1,r*.03);c.beginPath();c.ellipse(0,0,r*1.9,r*.32,0,0,Math.PI);c.stroke();c.restore()}else rings(c,x,y,r,o.eq?0:o.tilt,1,la,k)}}
  /* 태양 */
  var GR=null;function gran(){if(GR)return GR;var q=R(7),a=[];for(var i=0;i<1400;i++){var rr=Math.sqrt(q()),an=q()*6.2832;a.push([rr*Math.cos(an),rr*Math.sin(an),.012+q()*.02,q()*6.28,.8+q()*1.6])}return GR=a}
  function sun(c,x,y,r,t,o){o=o||{};var i,g;
    if(!o.noCorona){var cr=r*(1.9+.05*Math.sin(t*.7));g=c.createRadialGradient(x,y,r*.9,x,y,cr);g.addColorStop(0,'rgba(255,200,80,.55)');g.addColorStop(.35,'rgba(255,150,40,.18)');g.addColorStop(1,'rgba(255,120,0,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,cr,0,6.2832);c.fill()}
    /* 홍염: 가장자리에서 솟는 고리 */
    if(!o.noProm)[[-.7,.15,0],[2.3,.11,2],[3.8,.13,4]].forEach(function(p){var h=r*p[1]*(.6+.4*Math.sin(t*.6+p[2])),a=p[0]+.03*Math.sin(t*.3+p[2]),w=.07;
      c.strokeStyle='rgba(255,95,45,.9)';c.lineWidth=r*.06;c.lineCap='round';c.shadowColor='#ff4a10';c.shadowBlur=r*.15;c.beginPath();
      for(var s=0;s<=20;s++){var u=s/20,an=a-w+2*w*u,rr=r+h*Math.sin(Math.PI*u)*(1+.15*Math.sin(t*2+u*6+p[2]));var px=x+Math.cos(an)*rr,py=y+Math.sin(an)*rr;s?c.lineTo(px,py):c.moveTo(px,py)}c.stroke();c.shadowBlur=0});
    g=c.createRadialGradient(x-r*.1,y-r*.1,0,x,y,r);g.addColorStop(0,'#fff3c4');g.addColorStop(.5,'#ffd24a');g.addColorStop(.85,'#ff9a1a');g.addColorStop(1,'#e8600a');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,6.2832);c.fill();
    c.save();c.beginPath();c.arc(x,y,r,0,6.2832);c.clip();
    if(r>40){gran().forEach(function(q){var b=.5+.5*Math.sin(t*q[4]+q[3]);c.fillStyle=b>.5?'rgba(255,240,190,'+(.1+.2*(b-.5))+')':'rgba(170,70,0,'+(.12*(.5-b))+')';c.beginPath();c.arc(x+q[0]*r,y+q[1]*r,q[2]*r*(.85+.3*b),0,6.2832);c.fill()});
      /* 흑점: 태양 자전으로 천천히 이동 */
      if(!o.noSpots)[[0,-.28,.05],[.16,-.36,.025],[.1,-.22,.02],[2.6,.3,.045]].forEach(function(s){var lo=s[0]+t*.05-1,cz=Math.cos(lo);if(cz<.1)return;var px=x+r*Math.sin(lo)*Math.cos(s[1]),py=y-r*Math.sin(s[1]);
        c.fillStyle='rgba(120,50,10,.55)';c.beginPath();c.ellipse(px,py,s[2]*r*1.6*cz,s[2]*r*1.6,0,0,6.2832);c.fill();c.fillStyle='rgba(40,15,5,.85)';c.beginPath();c.ellipse(px,py,s[2]*r*cz,s[2]*r,0,0,6.2832);c.fill()})}
    g=c.createRadialGradient(x,y,r*.55,x,y,r);g.addColorStop(0,'rgba(120,40,0,0)');g.addColorStop(1,'rgba(150,50,0,.55)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
  /* 소행성: 굴러가는 덩어리 */
  function rock(c,x,y,r,t,seed,la,col){var q=R(seed||3),n=15,pts=[],sp=.4+q()*.6;for(var i=0;i<n;i++)pts.push(.68+q()*.42);
    var a0=t*sp*.6,sq=.62+.38*Math.abs(Math.cos(t*sp*.5));c.save();c.translate(x,y);c.rotate(a0);c.scale(1,sq);c.beginPath();
    for(i=0;i<=n;i++){var k=i%n,an=k/n*6.2832,rr=r*pts[k];i?c.lineTo(Math.cos(an)*rr*1.25,Math.sin(an)*rr):c.moveTo(Math.cos(an)*rr*1.25,Math.sin(an)*rr)}c.closePath();
    c.fillStyle=col||'#857a6e';c.fill();c.clip();for(i=0;i<5;i++){c.fillStyle='rgba(40,30,20,.3)';c.beginPath();c.arc((q()-.5)*r*1.6,(q()-.5)*r,r*(.08+q()*.15),0,6.2832);c.fill()}c.restore();
    var L=la==null?Math.PI:la;c.save();c.translate(x,y);c.rotate(a0);c.scale(1,sq);c.rotate(-a0);var g=c.createLinearGradient(Math.cos(L)*r*1.2,Math.sin(L)*r*1.2,-Math.cos(L)*r*1.2,-Math.sin(L)*r*1.2);
    g.addColorStop(0,'rgba(255,255,255,.18)');g.addColorStop(.5,'rgba(0,0,0,.25)');g.addColorStop(1,'rgba(0,0,0,.8)');c.rotate(a0);c.beginPath();
    for(i=0;i<=n;i++){k=i%n;an=k/n*6.2832;rr=r*pts[k];i?c.lineTo(Math.cos(an)*rr*1.25,Math.sin(an)*rr):c.moveTo(Math.cos(an)*rr*1.25,Math.sin(an)*rr)}c.rotate(-a0);c.fillStyle=g;c.fill();c.restore()}
  /* 혜성: (x,y) 핵, (sx,sy) 태양 위치, L 꼬리 길이 */
  function comet(c,x,y,sx,sy,L,t,o){o=o||{};var dx=x-sx,dy=y-sy,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,nx=-uy,ny=ux,w=o.w||Math.max(4,L*.09),i;
    if(L>4){/* 먼지 꼬리: 조금 휘고 넓게 (궤도 뒤쪽으로) */var bx=o.vx!=null?-o.vx:nx,by=o.vy!=null?-o.vy:ny;
      var g=c.createLinearGradient(x,y,x+ux*L,y+uy*L);g.addColorStop(0,'rgba(255,245,220,.75)');g.addColorStop(1,'rgba(255,230,180,0)');c.fillStyle=g;c.beginPath();c.moveTo(x+nx*w*.3,y+ny*w*.3);
      c.quadraticCurveTo(x+ux*L*.5+bx*L*.12+nx*w*1.4,y+uy*L*.5+by*L*.12+ny*w*1.4,x+ux*L*.95+bx*L*.3+nx*w*2.2,y+uy*L*.95+by*L*.3+ny*w*2.2);
      c.lineTo(x+ux*L*.95+bx*L*.3-nx*w*.6,y+uy*L*.95+by*L*.3-ny*w*.6);c.quadraticCurveTo(x+ux*L*.5-nx*w*.4,y+uy*L*.5-ny*w*.4,x-nx*w*.3,y-ny*w*.3);c.fill();
      /* 이온 꼬리: 태양 반대쪽으로 곧게, 가늘게 흔들림 */
      for(i=0;i<3;i++){var LL=L*(1.15+.1*i),wob=Math.sin(t*3+i)*w*.4;g=c.createLinearGradient(x,y,x+ux*LL,y+uy*LL);g.addColorStop(0,'rgba(150,210,255,.8)');g.addColorStop(1,'rgba(90,160,255,0)');
        c.strokeStyle=g;c.lineWidth=Math.max(1.5,w*.22);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+ux*LL*.5+nx*(wob+(i-1)*w*.4),y+uy*LL*.5+ny*(wob+(i-1)*w*.4),x+ux*LL+nx*(i-1)*w*.7,y+uy*LL+ny*(i-1)*w*.7);c.stroke()}}
    var cg=c.createRadialGradient(x,y,0,x,y,w*1.6);cg.addColorStop(0,'rgba(255,255,255,1)');cg.addColorStop(.25,'rgba(210,240,255,.8)');cg.addColorStop(1,'rgba(120,200,255,0)');c.fillStyle=cg;c.beginPath();c.arc(x,y,w*1.6,0,6.2832);c.fill()}
  /* 별 배경 (반짝임) */
  var ST={};function stars(c,W,H,t,n,seed,drift){var key=W+'x'+H+'x'+n+'x'+(seed||1);if(!ST[key]){var q=R(seed||1),a=[];for(var i=0;i<n;i++)a.push([q()*W,q()*H,q()*1.5+.3,q()*6.28,q()]);ST[key]=a}
    ST[key].forEach(function(s){var x=((s[0]-(drift||0)*(.3+s[4]))%W+W)%W;c.fillStyle='rgba(255,255,255,'+(.35+.35*Math.sin(t*1.5+s[3]))+')';c.fillRect(x,s[1],s[2],s[2])})}
  function glow(c,x,y,r,col){var g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,6.2832);c.fill()}
  /* 달 (위상): ph 0 = 삭, π/2 = 상현, π = 망, 3π/2 = 하현 · 북반구에서 본 모습(차는 동안 오른쪽이 밝음)
     구덩이는 빛이 오는 쪽 벽에 그림자, 반대쪽 테두리가 밝음 · 명암 경계 가까이일수록 그림자가 짙음 */
  var MC=null;function mcr(){if(MC)return MC;var q=R(17),a=[];for(var i=0;i<110;i++){var rr=Math.sqrt(q())*.95,an=q()*6.2832;a.push([rr*Math.cos(an),rr*Math.sin(an),.015+Math.pow(q(),3)*.09])}return MC=a}
  var MAR=[[-.25,-.35,.28,.2],[.1,-.2,.22,.16],[.35,-.05,.18,.25],[-.05,.15,.3,.18],[-.45,.05,.2,.3],[.3,.35,.15,.12],[-.3,.45,.12,.1]];
  function moon(c,x,y,r,ph,o){o=o||{};ph=((ph%6.2832)+6.2832)%6.2832;var wax=ph<Math.PI,k=Math.cos(ph);
    var mim=sImg('moon');
    c.save();c.beginPath();c.arc(x,y,r,0,6.2832);c.clip();
    if(mim){c.drawImage(mim,x-r*1.01,y-r*1.01,r*2.02,r*2.02)}
    else{var g=c.createRadialGradient(x-r*.2,y-r*.2,r*.1,x,y,r);g.addColorStop(0,'#d9d6cf');g.addColorStop(1,'#a9a69f');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
      MAR.forEach(function(m){c.fillStyle='rgba(110,108,104,.55)';c.beginPath();c.ellipse(x+m[0]*r,y+m[1]*r,m[2]*r,m[3]*r,.3,0,6.2832);c.fill()});
      var lx=wax?1:-1,termX=x+(wax?-1:1)*k*r;   /* 명암 경계의 가운데 줄 x */
      mcr().forEach(function(q){var cx=x+q[0]*r,cy=y+q[1]*r,cr=q[2]*r,d=Math.abs(cx-termX)/r,sh=Math.max(.18,1-d*1.6);
        c.fillStyle='rgba(60,58,55,'+(.55*sh)+')';c.beginPath();c.ellipse(cx+lx*cr*.25,cy,cr*.85,cr*.8,0,0,6.2832);c.fill();
        c.strokeStyle='rgba(240,238,232,'+(.5*sh)+')';c.lineWidth=Math.max(.6,cr*.18);c.beginPath();c.arc(cx,cy,cr*.9,lx>0?Math.PI*.6:-Math.PI*.4,lx>0?Math.PI*1.4:Math.PI*.4);c.stroke()})}
    /* 그늘(위상): 기존 어두운 반쪽/위상 그림자 마스크를 달 표면 그림 위에 그대로 얹는다 */
    if(!o.full){c.fillStyle='rgba(4,5,8,.94)';c.shadowColor='rgba(4,5,8,.94)';c.shadowBlur=r*.04;c.beginPath();c.moveTo(x,y-r);
      if(wax){c.arc(x,y,r,-Math.PI/2,Math.PI/2,true);c.ellipse(x,y,Math.abs(k)*r,r,0,Math.PI/2,-Math.PI/2,k>0)}
      else{c.arc(x,y,r,-Math.PI/2,Math.PI/2,false);c.ellipse(x,y,Math.abs(k)*r,r,0,Math.PI/2,Math.PI*1.5,k<0)}
      c.closePath();c.fill();c.shadowBlur=0}
    c.restore()}
  return {body:body,sun:sun,rock:rock,comet:comet,stars:stars,glow:glow,R:R,moon:moon,earth:earthImg,earthTop:earthTopImg,halfMoon:halfMoon,ver:SAVER,img:sImg};
})();

/* 움직이는 캔버스 장면 도우미: 장면에 들어오면 돌고 나가면 멈춤. draw(c,t,dt) · 돌려주는 값의 .t 로 시간 조절 */
function anim(sid,cv,W,H,draw){var c=hiDPI(cv,W,H),o={t:0,run:false,c:c,W:W,H:H},last=0,rf=0;
  function loop(tt){if(!o.run)return;var dt=last?Math.min(.05,(tt-last)/1000):0;last=tt;o.t+=dt;draw(c,o.t,dt);rf=requestAnimationFrame(loop)}
  o.go=function(){if(o.run)return;o.run=true;last=0;rf=requestAnimationFrame(loop)};o.stop=function(){o.run=false;cancelAnimationFrame(rf)};o.draw=function(){draw(c,o.t,0)};
  draw(c,0,0);reg(sid,{enter:o.go,leave:o.stop});return o}
/* 표지 전체 화면 모션: draw(c,t,u) · u 는 들어온 뒤 0→1 (3초) · 왼쪽·아래를 어둡게 해서 글자가 잘 보이게 */
function coverAnim(draw){var sc=$('#sc-cover');if(!sc)return;var sv=$('#coverSvg');if(sv)sv.style.display='none';
  var cv=document.createElement('canvas');cv.className='abs';cv.style.left='0';cv.style.top='0';sc.insertBefore(cv,sc.firstChild);var t0=0;
  var o=anim('sc-cover',cv,1920,1080,function(c,t){var u=Math.min(1,Math.max(0,(t-t0)/3));c.clearRect(0,0,1920,1080);c.fillStyle='#000';c.fillRect(0,0,1920,1080);draw(c,t,1-Math.pow(1-u,3));
    var g=c.createLinearGradient(0,0,1100,0);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(.75,'rgba(0,0,0,.45)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,1100,1080);
    g=c.createLinearGradient(0,640,0,1080);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.8)');c.fillStyle=g;c.fillRect(0,640,1920,440)});
  var go=o.go;reg('sc-cover',{enter:function(){t0=o.t;go()},leave:o.stop});return o}
/* 캔버스 글자 */
function ctx_t(c,s,x,y,col,sz,al,wt){c.font=(wt||600)+' '+(sz||22)+'px Pretendard Variable, system-ui';c.fillStyle=col||'#e5e5ea';c.textAlign=al||'left';c.fillText(s,x,y)}
/* 캔버스 화살표 */
function ctx_ar(c,x1,y1,x2,y2,col,w){var a=Math.atan2(y2-y1,x2-x1),h=(w||4)*3.2;c.strokeStyle=col;c.fillStyle=col;c.lineWidth=w||4;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2-Math.cos(a)*h*.8,y2-Math.sin(a)*h*.8);c.stroke();
  c.beginPath();c.moveTo(x2,y2);c.lineTo(x2-Math.cos(a-.45)*h,y2-Math.sin(a-.45)*h);c.lineTo(x2-Math.cos(a+.45)*h,y2-Math.sin(a+.45)*h);c.closePath();c.fill()}
/* 캔버스 좌표로 바꾸기 (화면 배율과 상관없이) */
function cvXY(cv,e,W,H){var b=cv.getBoundingClientRect(),p=e.touches?e.touches[0]:e;return [(p.clientX-b.left)*W/b.width,(p.clientY-b.top)*H/b.height]}

/* ============================================================
   정리 장면 모션 카드
   - 차시 sims 에서 END = [function(c,w,h,t){...}, ...] 를 정하면 카드마다 작은 캔버스(472×300)에 그린다
   - 카드는 누를 때마다 하나씩 나타남
   ============================================================ */
var END=[];
function endBg(c,w,h,col){c.fillStyle=col||'#03050c';c.beginPath();c.roundRect(0,0,w,h,16);c.fill()}
function runEnd(){var ec=$$('#sc-end canvas.endc');if(!ec.length||!END.length)return;var cs=ec.map(function(e){return hiDPI(e,+e.dataset.w,+e.dataset.h)}),rf=0,t1=0;
  function lp(ts){if(!t1)t1=ts;var t=(ts-t1)/1000;cs.forEach(function(c,i){if(!END[i])return;var w=+ec[i].dataset.w,h=+ec[i].dataset.h;c.save();c.clearRect(0,0,w,h);c.beginPath();c.roundRect(0,0,w,h,16);c.clip();try{END[i](c,w,h,t)}catch(e){}c.restore()});rf=requestAnimationFrame(lp)}
  reg('sc-end',{enter:function(){t1=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)}})}
