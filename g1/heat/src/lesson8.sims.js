/* ============================================================
   열 8차시 · 단원 정리와 열 사용 설명서
   ============================================================ */


try{(function(){var sv=$('#mapSvg');if(!sv)return;
  /* 가운데 「열」 상자 가장자리에서 각 개념 카드 가장자리까지 선을 잇고(카드 안으로 들어가지 않게), 카드가 나타날 때 선도 함께 나타남 */
  var OX=120,OY=210,cen=$('#mapC');
  function box(el){return {x:el.offsetLeft+el.offsetWidth/2,y:el.offsetTop+el.offsetHeight/2,hw:el.offsetWidth/2,hh:el.offsetHeight/2}}
  function edge(b,dx,dy,gap){var t=Math.min(b.hw/Math.max(1e-6,Math.abs(dx)),b.hh/Math.max(1e-6,Math.abs(dy)));var L=Math.hypot(dx,dy);return [b.x+dx*t+dx/L*gap,b.y+dy*t+dy/L*gap]}
  function build(){if(!cen.offsetWidth)return;var C=box(cen),s='';
    $$('#sc-map .st').forEach(function(g,gi){s+='<g data-g="'+gi+'" style="transition:opacity .6s;opacity:'+(g.classList.contains('on')?1:0)+'">';
      g.querySelectorAll('.mapk').forEach(function(k){var K=box(k),dx=K.x-C.x,dy=K.y-C.y,a=edge(C,dx,dy,6),b=edge(K,-dx,-dy,6);
        s+='<line x1="'+(a[0]-OX)+'" y1="'+(a[1]-OY)+'" x2="'+(b[0]-OX)+'" y2="'+(b[1]-OY)+'" stroke="'+k.dataset.c+'" stroke-width="6" stroke-linecap="round" opacity=".75"/>'});s+='</g>'});
    sv.innerHTML=s}
  function sync(){$$('#sc-map .st').forEach(function(g,gi){var l=sv.querySelector('[data-g="'+gi+'"]');if(l)l.style.opacity=g.classList.contains('on')?1:0})}
  var mo=new MutationObserver(sync);$$('#sc-map .st').forEach(function(g){mo.observe(g,{attributes:true,attributeFilter:['class']})});
  reg('sc-map',{enter:function(){setTimeout(function(){build();sync()},30)}});setTimeout(build,300);
})()}catch(e){console.warn(e)}

try{(function(){var sv=$('#odSvg');if(!sv)return;
  var s='<style>.mv{animation:mv 1.2s linear infinite}@keyframes mv{to{stroke-dashoffset:-48}}</style>';
  s+='<rect x="0" y="0" width="1100" height="780" fill="#1c1c1e"/>';
  /* 방 */s+='<rect x="160" y="60" width="800" height="440" fill="#2a3442"/><path d="M140 60 L560 0 L980 60" fill="none" stroke="#8a6440" stroke-width="16"/>';
  /* 방바닥과 구들장 */s+='<rect x="160" y="500" width="800" height="40" fill="#b08b5a"/>';
  for(var i=0;i<8;i++)s+='<rect x="'+(170+i*98)+'" y="545" width="88" height="46" rx="6" fill="#7d7d82"/>';
  for(var i=0;i<4;i++)s+='<rect x="'+(200+i*190)+'" y="596" width="40" height="60" fill="#5a5a5e"/>';
  s+='<rect x="160" y="660" width="800" height="120" fill="#3a2e22"/>';
  /* 고래(연기 길) */s+='<path d="M120 625 L1000 625" stroke="rgba(255,120,60,.6)" stroke-width="40"/><path d="M120 625 L1000 625" stroke="#FFB36B" stroke-width="5" stroke-dasharray="24 24" class="mv"/>';
  /* 아궁이와 굴뚝 */s+='<rect x="20" y="560" width="140" height="130" rx="10" fill="#48484a"/><path d="M90 670 q-30 -40 0 -90 q30 50 0 90" fill="#FF6A3D"/><path d="M90 670 q-14 -22 0 -50 q14 28 0 50" fill="#FFD60A"/>';
  s+='<rect x="1000" y="220" width="60" height="420" fill="#48484a"/>'+TX(1030,200,'굴뚝','#a1a1a6',22)+TX(90,720,'아궁이','#a1a1a6',22);
  /* 온돌방 바닥에 앉은 학생 PNG (student-sit.png 416×560, 왼쪽을 봄, 엉덩이 밑면 (332,522)) — 엉덩이 밑면을 방바닥 y=500, x=860에 맞춤(배율 .3448) */s+='<image href="../../assets/img/student-sit.png" x="745.7" y="320.0" width="143.4" height="193.1"/>';
  s+=TX(560,700,'뜨거운 연기가 지나는 길(고래)','#FFB36B',22);
  sv.innerHTML=s})()}catch(e){console.warn(e)}

try{
/* 8. 온돌 전도·대류·복사 효과: 점선 장식 대신, 눌렀을 때만 실제로 움직이는 효과를 켬(앞서 고친 주전자 장면과 같은 방식) */
(function(){var cv=$('#odFx');if(!cv)return;
  var W=1100,H=780,c=hiDPI(cv,W,H),on={cond:false,conv:false,rad:false},NC=26,NR=4,G=[],ph=[],seed=[];
  /* 전도: 방바닥(2줄)과 구들장(2줄) 속 규칙적인 입자. 아래 고래를 지나는 뜨거운 연기(아궁이 쪽일수록 뜨거움)에서 위로 차례로 데워짐 */
  function resetG(){G=[];for(var r=0;r<NR;r++){G.push([]);for(var k=0;k<NC;k++)G[r].push(0)}}resetG();
  for(var r=0;r<NR;r++){ph.push([]);for(var k=0;k<NC;k++)ph[r].push([Math.random()*6.3,Math.random()*6.3,7+Math.random()*3])}
  var RY=[580,558,529,510];/* 아래(구들장)부터 위(방바닥) */
  function stepG(dt){var sub=Math.ceil(dt*40),h=dt/sub;for(var s2=0;s2<sub;s2++){var N=[];for(var r=0;r<NR;r++){N.push([]);for(var k=0;k<NC;k++){var T=G[r][k],src=1-.55*k/(NC-1),dn=r===0?src:G[r-1][k],up=r<NR-1?G[r+1][k]:T,l=k?G[r][k-1]:T,rt=k<NC-1?G[r][k+1]:T;
      N[r].push(T+h*(1.1*(dn-T)+(r<NR-1?1.1*(up-T):0)+.6*(l+rt-2*T))-h*.05*T)}}G=N}}
  /* 대류: 바닥 가운데에서 데워진 공기가 올라가 천장을 따라 벽 쪽으로 가고, 벽에서 식어 내려와 바닥을 따라 돌아오는 두 개의 순환 */
  for(var q=0;q<56;q++)seed.push([Math.sqrt(.08+.92*hr(q,5)),hr(q,9)*6.2832]);
  function convDot(cx,cy,rx,ry,sp,q,t){var s3=seed[q],th=s3[1]+sp*t/(.35+s3[0]),x=cx+rx*s3[0]*Math.cos(th),y=cy+ry*s3[0]*Math.sin(th),T=Math.max(0,Math.min(1,(y-80)/420));
    dot(c,x+1.5*Math.sin(t*6+q),y+1.5*Math.cos(t*5+q),6,tCol2(T*.9+.05,0,1))}
  function draw(t,dt){c.clearRect(0,0,W,H);
    if(on.cond){stepG(dt);for(var r=0;r<NR;r++)for(var k=0;k<NC;k++){var T=G[r][k],p=ph[r][k],A=1+4*T;dot(c,180+k*30.4+A*Math.sin(t*p[2]+p[0]),RY[r]+A*Math.cos(t*(p[2]+1)+p[1]),7,tCol2(T,0,1))}
      tag(c,'전도: 구들장 속 입자가 아래부터 차례로 데워져요',560,748,'#FF9F0A',20)}
    else resetG();
    if(on.conv){for(var q=0;q<28;q++)convDot(360,285,185,200,-.55,q,t);for(var q2=28;q2<56;q2++)convDot(760,285,185,200,.55,q2,t);
      [[360,-1],[760,1]].forEach(function(cc){var cx=cc[0],d=cc[1];c.strokeStyle='rgba(48,209,88,.45)';c.lineWidth=5;c.lineCap='round';c.beginPath();c.ellipse(cx,285,170,185,0,0,6.2832);c.stroke();
        [0,1.5708,3.1416,4.7124].forEach(function(a){var x=cx+170*Math.cos(a),y=285+185*Math.sin(a),dx=-170*Math.sin(a)*d,dy=185*Math.cos(a)*d,an=Math.atan2(dy,dx);c.save();c.translate(x,y);c.rotate(an);c.fillStyle='rgba(48,209,88,.8)';c.beginPath();c.moveTo(12,0);c.lineTo(-8,-10);c.lineTo(-8,10);c.closePath();c.fill();c.restore()})});
      tag(c,'대류: 데워진 공기는 올라가고, 식은 공기는 내려와요',560,96,'#30D158',20)}
    if(on.rad){/* 복사: 따뜻한 바닥 여러 곳에서 앉은 사람의 머리·몸통·허리·다리로 */
      [[560,498,843,342],[620,498,840,388],[680,498,844,422],[740,498,848,455],[950,498,830,472],[900,498,812,486]].forEach(function(r2,i){emWave(c,r2[0],r2[1],r2[2],r2[3],t+i*.25,'#FFD60A',6,24,.85)});
      tag(c,'복사: 바닥의 열이 몸 전체로 바로 가요',380,440,'#FFD60A',20)}}
  function loop(ts){var last=loop.l||ts,dt=Math.min(.05,(ts-last)/1000);loop.l=ts;draw(ts/1000,dt);rf=requestAnimationFrame(loop)}var rf=0;
  $$('#sc-ondol [data-od]').forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.od;on[k]=!on[k];b.classList.toggle('sel',on[k]);
    b.querySelector('.mute').textContent=on[k]?'눌러서 끄기':'눌러서 효과 보기 ↓'})});
  reg('sc-ondol',{enter:function(){loop.l=0;rf=requestAnimationFrame(loop)},leave:function(){cancelAnimationFrame(rf);on={cond:false,conv:false,rad:false};resetG();$$('#sc-ondol [data-od]').forEach(function(b){b.classList.remove('sel');b.querySelector('.mute').textContent='눌러서 효과 보기 ↓'})}});
})();
}catch(e){console.warn(e)}

try{(function(){var p=$('#mnPick');if(!p)return;
  function card(a,b,c){var s='';[['불편한 점','#FF453A',a],['까닭 (열 개념)','#FFD60A',b],['개선 방법','#30D158',c]].forEach(function(r,i){var y=200+i*170;
    s+='<rect x="60" y="'+y+'" width="960" height="140" rx="20" fill="rgba(255,255,255,.06)"/>'+TX(90,y+46,r[0],r[1],28,'start',700);
    r[2].split('|').forEach(function(l,j){s+=TX(90,y+92+j*40,l,'#f5f5f7',30,'start',500)})});return s}
  makePicks(p,$('#mnPanels'),[
    {k:'mat',btn:'전기장판',extra:card('이불 없이 켜 두면 덜 따뜻하고 전기가 많이 들어요.','데워진 공기가 대류로 빠져나가요.','이불을 덮어 단열해요. 따뜻해지면 끄고 이불만 덮어 둬요.')},
    {k:'sweet',btn:'모닥불 고구마',extra:card('불 속에 넣으면 겉은 타고 속은 안 익어요.','고구마는 열을 잘 전도하지 않아 겉만 뜨거워져요.','알루미늄박으로 싸요. 열이 박을 따라|고구마 전체로 고르게 전도돼요.')},
    {k:'pot',btn:'뚝배기 물 끓이기',extra:card('뚝배기로 물을 끓이면 오래 걸려요.','뚝배기는 비열이 커서 천천히 데워져요.','빨리 끓일 땐 금속 냄비, 오래 따뜻하게|먹을 땐 뚝배기에 옮겨 담아요.')},
    {k:'heater',btn:'천장 난방기',extra:card('난방기를 켜도 발이 시려요.','따뜻한 공기는 위에 머물러요(대류).','바람 방향을 아래로 돌리고,|바닥 쪽 난방을 함께 써요.')},
    {k:'spoon',btn:'코코아 숟가락',extra:card('금속 숟가락으로 저으면 손잡이가 금방 뜨거워져요.','금속은 열을 잘 전도해요.','나무나 플라스틱 숟가락을 써요.')},
    {k:'window',btn:'겨울 창가',extra:card('겨울에 창가에 앉으면 추워요.','방의 열이 차가운 유리로 빠져나가고|창가의 찬 공기가 대류로 돌아요.','두꺼운 커튼, 공기층이 있는 단열 필름(뽁뽁이)을 붙여요.')}]);
})()}catch(e){console.warn(e)}

/* ---------- 표지: 눈 내리는 밤, 불빛이 따뜻한 집 · 답을 알려 주는 화살표나 글은 없음 ---------- */
COVER=function(c,W,H,t){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#070b18');g.addColorStop(1,'#1b2338');c.fillStyle=g;c.fillRect(0,0,W,H);
  sparkles(c,W,H*.5,t,50,'#cfe0ff',11);
  c.fillStyle='#e8eef5';c.beginPath();c.moveTo(0,H);c.lineTo(0,860);c.quadraticCurveTo(900,800,W,870);c.lineTo(W,H);c.fill();
  var hx=1180,hy=460;rr(c,hx,hy,520,400,10,'#5a4636');c.fillStyle='#3a2a22';c.beginPath();c.moveTo(hx-50,hy+10);c.lineTo(hx+260,hy-220);c.lineTo(hx+570,hy+10);c.closePath();c.fill();
  c.fillStyle='#f2f5f8';c.beginPath();c.moveTo(hx-50,hy+10);c.lineTo(hx+260,hy-220);c.lineTo(hx+570,hy+10);c.lineTo(hx+540,hy+10);c.lineTo(hx+260,hy-190);c.lineTo(hx-20,hy+10);c.fill();
  rr(c,hx+400,hy-200,60,140,4,'#4a3a30');for(var k=0;k<5;k++){var ph=(t*.25+k/5)%1;c.globalAlpha=.5*(1-ph);dot(c,hx+430+40*ph+12*Math.sin(t+k),hy-210-ph*200,16+24*ph,'#9aa4b4')}c.globalAlpha=1;
  var fl=.85+.15*Math.sin(t*5)*Math.sin(t*3.3);[[hx+60,hy+90],[hx+330,hy+90]].forEach(function(w){var gl=c.createRadialGradient(w[0]+65,w[1]+60,10,w[0]+65,w[1]+60,200);gl.addColorStop(0,'rgba(255,190,90,'+(.35*fl)+')');gl.addColorStop(1,'rgba(255,190,90,0)');c.fillStyle=gl;c.fillRect(w[0]-140,w[1]-140,410,400);
    rr(c,w[0],w[1],130,120,6,'rgba(255,200,110,'+fl+')');c.fillStyle='#3a2a22';c.fillRect(w[0]+62,w[1],6,120);c.fillRect(w[0],w[1]+57,130,6)});
  rr(c,hx+215,hy+250,90,150,6,'#3a2a22');
  for(var i=0;i<140;i++){var a=(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1),b=(Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1),x=(a*W+30*Math.sin(t*.7+i))%W,y=(b*H+t*(35+(i%5)*10))%H;dot(c,x,y,1.5+(i%4),'rgba(255,255,255,.8)')}};
var E8={};END=[
 function(c,w,h,t){var f=(t%6)/6,Th=80-30*(1-Math.exp(-f*4)),Tc=20+30*(1-Math.exp(-f*4));rr(c,60,60,170,200,16,tColor(Th,15,85));rr(c,250,60,170,200,16,tColor(Tc,15,85));for(var k=0;k<5;k++){var ph=(t*.8+k/5)%1;dot(c,200+ph*90,100+k*30,6,'#FFD60A')}label(c,Th.toFixed(0)+'℃',145,170,'#fff',26);label(c,Tc.toFixed(0)+'℃',335,170,'#fff',26)},
 function(c,w,h,t){var ph=Math.floor(t/2.5)%3;label(c,['전도','대류','복사'][ph],w/2,44,['#FF9F0A','#30D158','#FFD60A'][ph],30);
   if(ph===0)for(var i=0;i<8;i++){var a=2+8*Math.max(0,1-i/((t%2.5)*4));dot(c,60+i*48+a*Math.sin(t*14+i),160+a*Math.cos(t*12+i),14,tCol2(1-i/8,0,1))}
   if(ph===1)potCut(c,w/2-90,70,180,150,t,E8,{fire:2})
   if(ph===2)for(var k=-1;k<=1;k++)emWave(c,60,160+k*40,w-60,160+k*40,t,'#FFD60A',8,30,.9)},
 function(c,w,h,t){
   /* ③ 물질의 성질 — 왼쪽: 비열 비교(물 vs 모래) 막대 + 눈금 · 오른쪽: 열팽창(입자 사이가 멀어짐) */
   var p=1-Math.exp(-t*1.6), base=252, top=70, maxH=172;
   c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=2;c.beginPath();c.moveTo(52,top);c.lineTo(52,base);c.lineTo(238,base);c.stroke();
   for(var v=0;v<=4000;v+=1000){var ty=base-maxH*v/4200;c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=1.5;c.beginPath();c.moveTo(52,ty);c.lineTo(59,ty);c.stroke();label(c,String(v),46,ty+5,'#8e8e93',13,'right',600)}
   label(c,'비열 (J/kg·℃)',146,46,'#a1a1a6',16);
   var hw=maxH*4186/4200*p, hs=maxH*830/4200*p;
   var gw=c.createLinearGradient(0,base-hw,0,base);gw.addColorStop(0,'#8FE0FF');gw.addColorStop(1,'#2F86E0');rr(c,74,base-hw,52,hw,10,gw);
   var gs=c.createLinearGradient(0,base-hs,0,base);gs.addColorStop(0,'#FFD37A');gs.addColorStop(1,'#D79A2B');rr(c,150,base-hs,52,hs,10,gs);
   label(c,'4186',100,base-hw-8,'#9fd6ff',16);label(c,'830',176,base-hs-8,'#FFD37A',16);
   label(c,'물',100,base+24,'#64D2FF',20);label(c,'모래',176,base+24,'#E3B04B',20);
   /* 오른쪽: 열팽창 — 입자 사이가 멀어진다 (20 ℃ 크기는 점선 상자) */
   var f=.5-.5*Math.cos(t*1.2), cx=360, cy=160, sp0=36, sp=sp0+15*f;
   c.strokeStyle='rgba(255,255,255,.45)';c.setLineDash([7,6]);c.lineWidth=2;c.beginPath();c.roundRect(cx-sp0-15,cy-sp0-15,2*(sp0+15),2*(sp0+15),10);c.stroke();c.setLineDash([]);
   c.strokeStyle='rgba(255,165,85,'+(.35+.55*f)+')';c.lineWidth=2.5;c.beginPath();c.roundRect(cx-sp-15,cy-sp-15,2*(sp+15),2*(sp+15),10);c.stroke();
   for(var i=0;i<3;i++)for(var j=0;j<3;j++){var px=cx+(i-1)*sp+2.2*f*Math.sin(t*9+i+j*1.3),py=cy+(j-1)*sp+2.2*f*Math.cos(t*8+i*1.7+j);dot(c,px,py,10,tCol2(f,0,1))}
   arrow(c,cx,cy-sp-24,cx,cy-sp-44,'rgba(255,170,90,.9)',3);arrow(c,cx,cy+sp+24,cx,cy+sp+44,'rgba(255,170,90,.9)',3);
   arrow(c,cx-sp-24,cy,cx-sp-50,cy,'rgba(255,170,90,.9)',3);arrow(c,cx+sp+24,cy,cx+sp+50,cy,'rgba(255,170,90,.9)',3);
   label(c,'열팽창',cx,38,'#a1a1a6',16)}];
