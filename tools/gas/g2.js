
/* ===================== 기체 2차시 : 기체의 압력과 부피 (탐구) ===================== */
var GC='#64D2FF';
/* 주사기 그림(가로) : x0 = 입구 쪽 몸통 끝, V(mL) = 피스톤 고무 앞면 위치, k = mL당 px
   몸통·눈금·손잡이 날개는 고정, 피스톤(고무 헤드 + 막대 + 누름판)은 한 덩어리로 같은 만큼 움직임 */
function syr(x0,y,V,k,h,dark){var xp=x0+V*k,c=dark?'#d1d1d6':'#8e8e93',BW=21*k,RL=BW+10,hw=Math.max(10,k*.8),s='';
  s+='<rect x="'+x0+'" y="'+(y-h/2)+'" width="'+BW+'" height="'+h+'" rx="8" fill="'+(dark?'rgba(255,255,255,.07)':'#fff')+'" stroke="'+c+'" stroke-width="4"/>';
  for(var v=0;v<=20;v++)s+='<line x1="'+(x0+v*k)+'" y1="'+(y-h/2)+'" x2="'+(x0+v*k)+'" y2="'+(y-h/2+(v%5?10:18))+'" stroke="'+c+'" stroke-width="2"/>'+(v%5||!v?'':TX(x0+v*k,y-h/2-10,v,c,Math.min(20,k+6)));
  /* 피스톤 한 덩어리 */
  s+='<g><rect x="'+xp+'" y="'+(y-h/2+3)+'" width="'+hw+'" height="'+(h-6)+'" rx="3" fill="#FF9F0A"/><rect x="'+(xp+hw)+'" y="'+(y-7)+'" width="'+RL+'" height="14" fill="#FFB340"/><rect x="'+(xp+hw+RL)+'" y="'+(y-h/2-6)+'" width="14" height="'+(h+12)+'" rx="5" fill="#FF9F0A"/></g>';
  /* 몸통 끝 날개(고정) */
  s+='<rect x="'+(x0+BW)+'" y="'+(y-h/2-16)+'" width="10" height="'+(h+32)+'" rx="3" fill="'+c+'"/>';
  return s}


/* 주사기 속 기체 입자 : 몸통 왼쪽 끝(고정)과 피스톤 면(움직임) 사이 상자 안에서 사방으로 튕김. 부피가 줄면 입자가 빨라지고 피스톤 면과 자주 부딪침 */
function syrGas(key,x0,y,V,k,h,r,v){var g=cg(key,{b:[x0+2,y-h/2+2,x0+V*k,y+h/2-2],n:14,v:v||2.2,r:r||5,rel:.02,fs:.4,umax:6});g.b=[x0+2+0,y-h/2+3,x0+V*k-1,y+h/2-3];g.step();return g.svg(GC,true)}
/* 표지 : 눌렀다 놓는 주사기와 센서 숫자 */
animScene('sc-cover',function(ms){var t=ms/1000,V=16+4*Math.cos(t*1.2),x0=110,k=11,s='';
  s+=syr(x0,190,V,k,90,true);
  s+='<rect x="'+(x0-36)+'" y="180" width="36" height="20" fill="#8e8e93"/><line x1="'+(x0-26)+'" y1="200" x2="'+(x0-26)+'" y2="300" stroke="#8e8e93" stroke-width="6"/><rect x="'+(x0-100)+'" y="300" width="230" height="110" rx="16" fill="#1d1d1f" stroke="#3a3a3c" stroke-width="3"/>';
  s+=TX(x0+15,338,'압력 센서','#a1a1a6',22)+TX(x0+15,388,(20/V).toFixed(2)+' 기압','#30d158',38,'middle',700);
  s+=syrGas('cvS',x0,190,V,k,90,7,2.6);
  $('#cvSvg').innerHTML=s});

/* 1. 고무공 예상하기 : 위에서 누르는 무게가 클수록 공이 더 찌그러진다
   세로 반지름 (1−q)배, 가로 반지름 (1+0.35q)배 → 단면 넓이(부피)가 처음보다 줄어듦 */
function sitter(cx,top,big,t){/* 공 위에 앉은 사람(옆모습, 왼쪽을 봄). 발이 바닥에 닿지 않아 몸무게가 모두 공을 누름 */
  var sh=big?'#5E5CE6':'#30D158',pa='#3a3f58',sk='#F2C49B',tw=big?96:70,c=cx+8,s='';
  var hip=[cx+4,top-24],knee=[cx-92,top-30],foot=[cx-100+3*Math.sin(t*2),top+70];
  s+='<path d="M'+hip[0]+' '+hip[1]+' L'+knee[0]+' '+knee[1]+' L'+foot[0]+' '+foot[1]+'" stroke="'+pa+'" stroke-width="'+(big?38:30)+'" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  s+='<ellipse cx="'+(foot[0]-12)+'" cy="'+(foot[1]+12)+'" rx="24" ry="11" fill="#1d1d1f"/>';
  s+='<path d="M'+(c-tw/2)+' '+(top-26)+' C'+(c-tw/2-4)+' '+(top-110)+' '+(c-tw/2+4)+' '+(top-162)+' '+c+' '+(top-178)+' C'+(c+tw/2-4)+' '+(top-162)+' '+(c+tw/2+4)+' '+(top-110)+' '+(c+tw/2)+' '+(top-26)+' Z" fill="'+sh+'"/>';
  s+='<ellipse cx="'+c+'" cy="'+(top-24)+'" rx="'+(tw*.62)+'" ry="26" fill="'+pa+'"/>';
  s+='<rect x="'+(cx+1)+'" y="'+(top-194)+'" width="14" height="24" rx="5" fill="'+sk+'"/><circle cx="'+(cx+6)+'" cy="'+(top-220)+'" r="30" fill="'+sk+'"/>';
  s+='<path d="M'+(cx-23)+' '+(top-226)+' A30 30 0 0 1 '+(cx+36)+' '+(top-228)+' Q'+(cx+8)+' '+(top-238)+' '+(cx-23)+' '+(top-226)+'z" fill="#3a2a1a"/><circle cx="'+(cx-12)+'" cy="'+(top-222)+'" r="3.5" fill="#1d1d1f"/>';
  s+='<path d="M'+(cx+2)+' '+(top-150)+' Q'+(cx-34)+' '+(top-96)+' '+(knee[0]+18)+' '+(knee[1]-8)+'" stroke="'+sh+'" stroke-width="18" stroke-linecap="round" fill="none"/><circle cx="'+(knee[0]+16)+'" cy="'+(knee[1]-8)+'" r="10" fill="'+sk+'"/>';
  return s}
(function(){var p=0,q=0,hold=null,sv=$('#ballSvg'),gy=540,R=150,cx=400,SC=.42,tray=[[690,520,1],[790,520,2]];
  function inBall(pt){return Math.abs(pt.x-cx)<R+90&&pt.y<gy+10&&pt.y>120}
  dragSvg(sv,{down:function(pt){
      if(p&&Math.abs(pt.x-cx)<150&&pt.y<gy-2*R*(1-q)+10&&pt.y>gy-2*R*(1-q)-250){hold={k:p,x:pt.x,y:pt.y};p=0;return true}
      for(var i=0;i<2;i++){var T=tray[i];if(Math.abs(pt.x-T[0])<45&&pt.y>T[1]-170&&pt.y<T[1]+30&&p!==T[2]&&!(hold)){hold={k:T[2],x:pt.x,y:pt.y};if(p===T[2])p=0;return true}}return false},
    move:function(pt){hold.x=pt.x;hold.y=pt.y},
    up:function(pt){if(inBall(pt))p=hold.k;hold=null}});
  $('#ballReset').addEventListener('click',function(){p=0;hold=null});
  animScene('sc-ball',function(ms){var t=ms/1000,tg=[0,.25,.42][p];q+=(tg-q)*.07;
    var ry=R*(1-q),rx=Math.min(R*1.16,R*(1+.35*q)),cy=gy-ry,top=cy-ry,s='';
    s+='<rect x="0" y="'+gy+'" width="860" height="40" fill="#3a3a3c"/>';
    /* 처음(비어 있을 때) 크기 : 연한 점선 */
    s+='<ellipse cx="'+cx+'" cy="'+(gy-R)+'" rx="'+R+'" ry="'+R+'" fill="none" stroke="#a1a1a6" stroke-width="3" stroke-dasharray="10 9" opacity=".75"/>';
    s+='<line x1="'+(cx+20)+'" y1="'+(gy-2*R)+'" x2="'+(cx+R+170)+'" y2="'+(gy-2*R)+'" stroke="#a1a1a6" stroke-width="2" stroke-dasharray="8 7"/>'+TX(cx+R+176,gy-2*R+8,'처음 높이','#a1a1a6',22,'start');
    if(q>.02)s+='<line x1="'+(cx+rx*.7)+'" y1="'+top+'" x2="'+(cx+R+170)+'" y2="'+top+'" stroke="#FF6A3D" stroke-width="2"/>'+AR(cx+R+110,gy-2*R+4,cx+R+110,top-4,'#FF6A3D',4)+TX(cx+R+176,top+8,'지금 높이','#FF6A3D',22,'start');
    s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="rgba(255,106,61,.25)" stroke="#FF6A3D" stroke-width="8"/>';
    s+='<g transform="translate('+cx+' '+cy+')">'+cellGas('g2ball',rx-4,ry-4,14,9,1.8+q*3,.6).svg(GC)+'</g>';
    if(p){var big=p===2;s+=sitter(cx,top,big,t);
      /* 누르는 힘 : 공과 닿은 곳에서 아래로, 무거울수록 길고 굵게 */
      var L=big?120:70,w=big?14:8;s+=AR(cx+64,top+4,cx+64,top+4+L,'#4DA3FF',w)+(document.querySelector('#sc-ball').classList.contains('show-ans')?TX(cx+64-20,top-14,big?'누르는 힘 (더 큼)':'누르는 힘','#4DA3FF',26,'start'):'')}
    s+=TX(430,40,document.querySelector('#sc-ball').classList.contains('show-ans')?['공기 입자 14개 · 처음 부피','공기 입자 14개 · 부피가 줄어들었어요','공기 입자 14개 · 부피가 더 크게 줄어들었어요 · 압력 상승'][p]:'고무공 속 공기',p===2&&document.querySelector('#sc-ball').classList.contains('show-ans')?'#FF6A3D':'#a1a1a6',26);
    tray.forEach(function(T){if(p===T[2]||(hold&&hold.k===T[2]))return;s+='<g transform="translate('+T[0]+' '+(T[1]-10)+') scale('+SC+')">'+sitter(0,0,T[2]===2,t)+'</g>'});
    s+=TX(430,570,'앉힐 사람을 끌어다 공 위에 올려 보세요','#a1a1a6',22);
    if(hold)s+='<g transform="translate('+hold.x+' '+(hold.y+60)+') scale('+SC+')">'+sitter(0,0,hold.k===2,t)+'</g>';
    sv.innerHTML=s},function(){p=0;q=0;hold=null});
})();

/* 2. 실험 장치 : 피스톤을 밀고 당기면 눈금 · 센서 값 · 컴퓨터 그래프가 함께 바뀜 (보일 법칙 P = 20/V, 온도 일정)
   피스톤은 12~20 mL 사이에서만 움직임 */
(function(){var X0=150,Y=150,K=16,H=84,Vt=20,Vd=20,seen={20:1},drag=null,svg=$('#setSvg');
  function setV(v){Vt=Math.max(12,Math.min(20,v))}
  $$('#setSeg [data-a]').forEach(function(b){b.addEventListener('click',function(){var a=b.dataset.a;if(a==='m')setV(Math.round(Vt)-1);else if(a==='p')setV(Math.round(Vt)+1);else{Vt=20;Vd=20;seen={20:1}}pop()})});
  function sx(e){var r=svg.getBoundingClientRect();return (e.clientX-r.left)*900/r.width}
  svg.addEventListener('pointerdown',function(e){var x=sx(e);if(x>X0+Vd*K-10&&x<X0+Vd*K+22*K+40){drag={dx:x-(X0+Vd*K)};svg.setPointerCapture(e.pointerId);e.preventDefault()}});
  svg.addEventListener('pointermove',function(e){if(drag)setV((sx(e)-drag.dx-X0)/K)});
  svg.addEventListener('pointerup',function(){if(drag){drag=null;setV(Math.round(Vt))}});
  animScene('sc-setup',function(){Vd+=(Vt-Vd)*.15;if(Math.abs(Vt-Vd)<.01)Vd=Vt;var r=Math.round(Vd);if(Math.abs(Vd-r)<.05)seen[r]=1;
    var P=20/Vd,xp=X0+Vd*K,s='';
    s+=syr(X0,Y,Vd,K,H,false)+syrGas('setS',X0,Y,Vd,K,H,6,2.4);
    s+='<line x1="'+xp+'" y1="'+(Y-H/2-40)+'" x2="'+xp+'" y2="'+(Y+H/2)+'" stroke="#d93025" stroke-width="3"/>'+TX(Math.max(250,xp),Y-H/2-48,'여기를 읽어요 · '+Vd.toFixed(1)+' mL','#d93025',22);
    s+='<rect x="'+(X0-40)+'" y="'+(Y-10)+'" width="40" height="20" fill="#8e8e93"/><line x1="'+(X0-30)+'" y1="'+(Y+10)+'" x2="'+(X0-30)+'" y2="300" stroke="#8e8e93" stroke-width="7"/>';
    s+='<rect x="20" y="300" width="250" height="120" rx="16" fill="#1d1d1f"/>'+TX(145,340,'압력 센서','#a1a1a6',22)+TX(145,397,P.toFixed(2)+' 기압','#30d158',38,'middle',700);
    s+='<path d="M270 380 C340 380 360 450 420 450" stroke="#5f6368" stroke-width="6" fill="none"/>';
    var gx=480,gy=538,gw=370,gh=170,X=function(v){return gx+(v-12)*gw/8},Yp=function(p){return gy-(p-1)*gh/.8};
    s+='<rect x="420" y="310" width="460" height="280" rx="14" fill="#2c2c2e"/><rect x="432" y="322" width="436" height="256" rx="6" fill="#0b1b2b"/>';
    s+='<path d="M'+gx+' '+(gy-gh-8)+' V'+gy+' H'+(gx+gw+6)+'" stroke="#8e99a6" stroke-width="2" fill="none"/>'+TX(gx+gw,gy+36,'부피(mL)','#8e99a6',15,'end')+TX(gx+4,gy-gh-14,'압력(기압)','#8e99a6',15,'start');
    [12,16,20].forEach(function(v){s+=TX(X(v),gy+20,v,'#8e99a6',14)});[1,1.4,1.8].forEach(function(p){s+=TX(gx-6,Yp(p)+5,p.toFixed(1),'#8e99a6',14,'end')});
    var d='';for(var v=12;v<=20.001;v+=.25)d+=(v>12?'L':'M')+X(v).toFixed(1)+' '+Yp(20/v).toFixed(1);s+='<path d="'+d+'" stroke="#64D2FF" stroke-width="2" stroke-dasharray="5 5" fill="none" opacity=".4"/>';
    var vs=Object.keys(seen).map(Number).sort(function(a,b){return a-b});
    if(vs.length>1)s+='<polyline points="'+vs.map(function(v){return X(v)+','+Yp(20/v)}).join(' ')+'" stroke="#64D2FF" stroke-width="3" fill="none"/>';
    vs.forEach(function(v){s+='<circle cx="'+X(v)+'" cy="'+Yp(20/v)+'" r="5" fill="#64D2FF"/>'});
    s+='<circle cx="'+X(Vd)+'" cy="'+Yp(P)+'" r="9" fill="none" stroke="#FF453A" stroke-width="3"/>';
    svg.innerHTML=s},function(){Vt=20;Vd=20;seen={20:1};drag=null});
})();

/* 2. 가상 압력 센서 (학생 앱과 같은 시뮬레이션) */
tvSim('sc-sensor','sim-boyle','tsBoyle','손으로 쥐지 않은 채 20 mL부터 12 mL까지 9개를 기록해요');

/* 3. 결과 표와 그래프 */
(function(){var Vs=[20,19,18,17,16,15,14,13,12];
  $('#resTb').innerHTML='<tr><th>부피(mL)</th><th>압력(기압)</th><th>부피 × 압력</th></tr>'+Vs.map(function(v){var p=20/v;return '<tr><td>'+v+'</td><td>'+p.toFixed(2)+'</td><td class="st" data-s="2">'+(v*+p.toFixed(2)).toFixed(1)+'</td></tr>'}).join('');
  var ox=90,oy=360,sx=70,sy=420,s=axes(ox,oy,640,320,'부피(mL)','압력(기압)','#6e6e73',22);
  Vs.forEach(function(v){s+=TX(ox+(v-12)*sx+20,oy+30,v,'#6e6e73',18)});
  [1,1.2,1.4,1.6].forEach(function(p){s+=TX(ox-12,oy-(p-1)*400+6,p.toFixed(1),'#6e6e73',18,'end')});
  var pts=Vs.map(function(v){return [ox+(v-12)*sx+20,oy-(20/v-1)*400]});
  s+='<polyline points="'+pts.map(function(p){return p.join(',')}).join(' ')+'" fill="none" stroke="#1a73e8" stroke-width="4"/>';
  pts.forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="9" fill="#1a73e8"/>'});
  $('#resSvg').innerHTML=s})();

/* 3. 손으로 쥐었을 때 비교 그래프 */
(function(){var ox=70,oy=360,s=axes(ox,oy,430,300,'부피','압력','#a1a1a6',22);
  function line(k,c,d){var p=[];for(var v=12;v<=20;v++)p.push((ox+(v-12)*50+10)+','+(oy-(20/v*k-.9)*330));return '<polyline points="'+p.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="5"'+(d?' stroke-dasharray="10 7"':'')+'/>'}
  s+=line(1,'#64D2FF')+line(1.045,'#FF453A',1)+'<line x1="300" y1="40" x2="350" y2="40" stroke="#FF453A" stroke-width="5" stroke-dasharray="10 7"/>'+TX(360,48,'손으로 쥠','#FF453A',24,'start')+'<line x1="300" y1="80" x2="350" y2="80" stroke="#64D2FF" stroke-width="5"/>'+TX(360,88,'쥐지 않음','#64D2FF',24,'start');
  $('#handSvg').innerHTML=s})();

/* 정리 카드 모션 */
endScene([
  function(t){/* 측정 결과 : 20 → 12 mL, 센서 값이 올라감 */
    var V=16+4*Math.cos(t*.9),P=20/V;return syr(40,80,V,8,50,true)+syrGas('en1',40,80,V,8,50,4,1.8)+'<rect x="40" y="150" width="200" height="80" rx="12" fill="#000" stroke="#3a3a3c"/>'+ET(140,178,'압력 센서','#a1a1a6',16)+ET(140,214,P.toFixed(2)+' 기압','#30d158',28)+ET(350,200,V.toFixed(1)+' mL','#64D2FF',26)},
  function(t){/* 관계 : 곡선을 따라 움직이는 점 */
    var ox=60,oy=210,s='<path d="M'+ox+' 20 V'+oy+' H430" stroke="#8e8e93" stroke-width="2" fill="none"/>'+ET(420,236,'부피','#a1a1a6',16,'end')+ET(66,20,'압력','#a1a1a6',16,'start');
    var d='';for(var V=6;V<=20;V+=.5)d+=(V>6?'L':'M')+(ox+(V-5)*24)+' '+(oy-(20/V)*50);s+='<path d="'+d+'" stroke="#64D2FF" stroke-width="4" fill="none"/>';
    var v=12+8*ewave(t,6);return s+'<circle cx="'+(ox+(v-5)*24)+'" cy="'+(oy-(20/v)*50)+'" r="9" fill="#FF453A"/>'},
  function(t){/* 주의 : 손으로 쥐면 온도가 올라 값이 틀어짐 */
    var on=Math.floor(t/3)%2===1,s='',T=on?34:20;
    var G=cg('en3',{b:[42,110-25,40+16*8,110+25],n:14,v:2,r:4,rel:.02,fs:.4,umax:6});G.v=1.7+1.4*(T-20)/14;G.b=[42,85,40+16*8-1,135];G.step();
    if(on)s+=gripHand(124,112,.52,false,false);
    s+=syr(40,110,16,8,56,true)+G.svg(on?'#FF8A80':GC,true);
    if(on)s+=gripHand(124,112,.52,true,false);
    return s+ET(250,30,on?'손으로 쥐면 온도 ↑ → 압력이 더 크게 재져요':'몸통을 쥐지 않고 재요',on?'#FF453A':'#30d158',19)}
]);
