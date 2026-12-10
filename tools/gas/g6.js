
/* ===================== 기체 6차시 : 기체의 온도와 부피 (탐구) ===================== */
var GC='#64D2FF';
/* 은박 풍선(별 모양 대신 둥근 하트 없이 단순한 원형) : k = 부피 비 */
function foil(cx,cy,k,t){var r=120*Math.cbrt(k),wr=(1-Math.min(1,k))*60,s='';
  var d='';for(var a=0;a<=64;a++){var an=a/64*Math.PI*2,rr=r*(1+Math.sin(an*9+t)*wr/600)-Math.abs(Math.sin(an*5))*wr*.5;d+=(a?'L':'M')+(cx+Math.cos(an)*rr).toFixed(1)+' '+(cy+Math.sin(an)*rr).toFixed(1)}
  s+='<path d="'+d+'z" fill="#c9ced6" stroke="#8e99a6" stroke-width="5"/><path d="M'+(cx-r*.5)+' '+(cy-r*.4)+' q'+(r*.2)+' '+(-r*.25)+' '+(r*.5)+' '+(-r*.2)+'" stroke="#fff" stroke-width="10" fill="none" opacity=".7"/>';
  s+='<line x1="'+cx+'" y1="'+(cy+r)+'" x2="'+cx+'" y2="'+(cy+r+120)+'" stroke="#d1d1d6" stroke-width="3"/>';
  return s}
/* 세로 주사기(끝 막음) : V mL */
function vsyr(x,yb,V,k,lab,col){var top=yb-V*k,s='<rect x="'+x+'" y="'+(yb-14*k)+'" width="120" height="'+(14*k)+'" fill="rgba(255,255,255,.7)" stroke="#8e8e93" stroke-width="4"/><rect x="'+(x+52)+'" y="'+yb+'" width="16" height="22" fill="#5f6368"/>';
  for(var m=6;m<=14;m+=2)s+='<line x1="'+(x+120)+'" y1="'+(yb-m*k)+'" x2="'+(x+134)+'" y2="'+(yb-m*k)+'" stroke="#5f6368" stroke-width="2"/>'+TX(x+140,yb-m*k+7,m,'#5f6368',18,'start');
  s+='<rect x="'+x+'" y="'+top+'" width="120" height="'+(V*k)+'" fill="'+col+'" opacity=".25"/><rect x="'+x+'" y="'+(top-10)+'" width="120" height="10" fill="#FF9F0A"/><rect x="'+(x+54)+'" y="'+(top-80)+'" width="12" height="70" fill="#FF9F0A"/><rect x="'+(x+30)+'" y="'+(top-92)+'" width="60" height="12" rx="6" fill="#FFB340"/>';
  return s+(lab?TX(x+60,yb+60,lab,'#1d1d1f',26):'')}

/* 표지 : 데워졌다 식었다 하는 풍선 */
animScene('sc-cover',function(ms){var t=ms/1000,T=5+15*(1+Math.sin(t*.8)),k=(T+273)/293,s=foil(320,200,k,t);
  s+=TX(560,420,T.toFixed(0)+' °C',T>18?'#FF6A3D':'#64D2FF',40,'end',700);
  $('#cvSvg').innerHTML=s});

/* 1. 은박 풍선 예상하기 */
(function(){var X=215,T=20,k=1,dr=null,sv=$('#flSvg');
  dragSvg(sv,{down:function(p){if(Math.hypot(p.x-X,p.y-230)<130){dr=p.x-X;return true}return false},move:function(p){X=cl(p.x-dr,110,750)},up:function(){dr=null}});
  $('#flReset').addEventListener('click',function(){X=215;T=20;k=1});
  animScene('sc-foil',function(ms){var t=ms/1000,Te=20-30*sstep(400,460,X);T+=(Te-T)*.02;k=(T+273)/293;
    var s='<rect width="860" height="560" rx="20" fill="#3a2a1a"/><rect x="430" y="0" width="430" height="560" rx="0" fill="#16324a"/><rect x="418" y="0" width="24" height="560" fill="#222"/>';
    for(var i=0;i<24;i++)s+='<circle cx="'+(440+(i*97+t*20)%410)+'" cy="'+((i*53+t*40)%560)+'" r="4" fill="#fff" opacity=".7"/>';
    var R=90*Math.cbrt(k);s+=foil(X,230,k,t)+(function(){var r=120*Math.cbrt(k)-4-(1-Math.min(1,k))*30;return '<g transform="translate('+X+' 230)">'+cellGas('g6foil',r,r,12,9,1.4+1.6*(T+10)/40,.6).svg(heatCol((T+10)/40))+'</g>'})();
    s+=TX(215,60,'따뜻한 실내 20 °C','#FFB340',28)+TX(645,60,'추운 밖 −10 °C','#9fd3ef',28)+TX(430,530,'풍선 속 기체 '+Math.round(T)+' °C · 입자 12개','#f5f5f7',28)+TX(430,100,'풍선을 끌어서 옮겨 보세요 · ※ 변화가 잘 보이게 과장했어요','#a1a1a6',20);
    sv.innerHTML=s},function(){X=215;T=20;k=1});
})();

/* 1. 탐구 1 (학생 앱과 같은 시뮬레이션) */
tvSim('sc-hot','sim-hotcold','tsHot','뜨거운 물과 얼음물에 모두 넣어 보고 피스톤 위치를 기록해요');

/* 1. 탐구 1 결과 : 얼음물 · 실온 · 뜨거운 물 */
(function(){var s='',k=28,yb=470;
  [[60,0,'얼음물 0 °C','#64D2FF','#b3e5fc'],[350,20,'실온 20 °C','#8e8e93','#eceff1'],[640,70,'뜨거운 물 70 °C','#FF6A3D','#ffab91']].forEach(function(c){var V=10*(c[1]+273)/293;
    s+='<rect x="'+(c[0]-30)+'" y="300" width="230" height="230" rx="14" fill="'+c[4]+'" opacity=".7"/>'+vsyr(c[0]+25,yb,V,k,'',c[3])+TX(c[0]+85,590,c[2],'#1d1d1f',26)+TX(c[0]+85,yb-V*k-100,V.toFixed(1)+' mL',c[3],28,'middle',700)});
  s+='<line x1="380" y1="'+(yb-10*k)+'" x2="900" y2="'+(yb-10*k)+'" stroke="#5f6368" stroke-dasharray="8 6" stroke-width="2"/>'+TX(30,yb-10*k+8,'처음 10 mL','#5f6368',20,'start');
  $('#hrSvg').innerHTML=s})();

/* 2. 탐구 2 (학생 앱과 같은 시뮬레이션) */
tvSim('sc-data','sim-charles','tsCharles','7개의 점을 모두 찍어요');

/* 3. 결과 그래프 */
(function(){var T=[20,30,40,50,60,70,80],V=[27.2,28.1,29.1,30.0,30.9,31.8,32.8],ox=110,oy=540,s=axes(ox,oy,720,460,'온도(°C)','부피(mL)','#6e6e73',24);
  function X(t){return ox+t*8}function Y(v){return oy-(v-26)*60}
  for(var t=0;t<=80;t+=20)s+=TX(X(t),oy+34,t,'#6e6e73',22);for(var v=27;v<=33;v++)s+=TX(ox-14,Y(v)+8,v,'#6e6e73',20,'end');
  s+='<path d="M'+(ox-14)+' '+(oy-10)+' l7 -6 l7 6 l7 -6" stroke="#6e6e73" fill="none" stroke-width="2"/>';
  s+='<line x1="'+X(20)+'" y1="'+Y(27.2)+'" x2="'+X(80)+'" y2="'+Y(32.8)+'" stroke="#d93025" stroke-width="4"/>';
  T.forEach(function(t,i){s+='<circle cx="'+X(t)+'" cy="'+Y(V[i])+'" r="10" fill="#1a73e8"/>'});
  s+='<path d="M'+X(40)+' '+Y(29.1)+' H'+X(50)+' V'+Y(30.0)+'" stroke="#FF9F0A" stroke-width="4" fill="none"/>'+TX(X(50)+14,Y(29.6)+10,'+0.9 mL','#C77700',24,'start')+TX(X(45),Y(29.1)+34,'10 °C','#C77700',22);
  $('#trSvg').innerHTML=s})();

/* 정리 카드 모션 */
endScene([
  function(t){/* 탐구 1 : 뜨거운 물 ↔ 얼음물, 피스톤이 천천히 따라감 */
    var hot=Math.floor(t/5)%2===0,ph=(t%5)/5,k=hot?1+.17*Math.min(1,ph*1.5):1.17-.26*Math.min(1,ph*1.5);if(!hot)k=Math.max(.91,k);
    var V=10*k,yb=200,top=yb-V*13,B=[190,30,270,yb],g=cg('g6a',{b:[190,top,270,yb],n:8,v:1.6,r:6,rel:.03}),s='<rect x="140" y="120" width="180" height="110" rx="12" fill="'+(hot?'#ff8a65':'#b3e5fc')+'" opacity=".55"/>';
    g.b=[190,top,270,yb];g.v=hot?3.1:1.6;g.step();
    s+=cylSvg(B,'v',{ext:0})+g.svg(hot?'#FF6A3D':'#64D2FF',false)+pistonSvg(B,'v',top,{rod:24,hw:60});
    return s+ET(390,110,hot?'뜨거운 물':'얼음물',hot?'#FF8A80':'#9fd3ef',20)+ET(390,140,hot?'피스톤 ↑':'피스톤 ↓','#FFD60A',20)},
  function(t){/* 탐구 2 : 점이 하나씩 찍히며 직선 */
    var T=[20,30,40,50,60,70,80],V=[27.2,28.1,29.1,30.0,30.9,31.8,32.8],n=Math.min(7,Math.floor(t/.8)%10),ox=50,oy=215,s='<path d="M'+ox+' 20 V'+oy+' H440" stroke="#8e8e93" stroke-width="2" fill="none"/>'+ET(436,238,'온도(°C)','#a1a1a6',15,'end')+ET(56,18,'부피(mL)','#a1a1a6',15,'start');
    var X=function(x){return ox+x*4.6},Y=function(v){return oy-(v-26)*26};
    if(n>=7)s+='<line x1="'+X(20)+'" y1="'+Y(27.2)+'" x2="'+X(80)+'" y2="'+Y(32.8)+'" stroke="#FF453A" stroke-width="3"/>';
    for(var i=0;i<n;i++)s+='<circle cx="'+X(T[i])+'" cy="'+Y(V[i])+'" r="7" fill="#64D2FF"/>';return s},
  function(t){/* 관계 : 온도 오르내림에 따라 부피도 */
    var u=ewave(t,8),T=20+60*u,yb=215,top=yb-(110*(T+273)/293),B=[120,50,240,yb],g=cg('g6c',{b:[120,top,240,yb],n:9,v:1.6,r:6,rel:.03});g.b=[120,top,240,yb];g.v=1.5+1.7*u;g.step();
    var s=cylSvg(B,'v',{ext:0})+g.svg(tcol(T),false)+pistonSvg(B,'v',top,{rod:24,hw:80});
    s+='<rect x="330" y="40" width="20" height="160" rx="10" fill="#2c2c2e"/><rect x="333" y="'+(197-150*u)+'" width="14" height="'+(150*u+3)+'" rx="7" fill="#FF453A"/><circle cx="340" cy="205" r="16" fill="#FF453A"/>';
    return s+ET(400,120,T.toFixed(0)+' °C','#f5f5f7',20,'start')}
]);
