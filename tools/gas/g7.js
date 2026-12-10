
/* ===================== 기체 7차시 : 샤를 법칙 ===================== */
var GC='#64D2FF';
/* 피스톤 달린 세로 용기 속 입자(온도 T) */
function hotBox(g,x,yb,w,h,T){g.b=[x,yb-h,x+w,yb];g.v=2.6*Math.sqrt((T+273)/293);g.step();
  var s='<rect x="'+x+'" y="'+(yb-320)+'" width="'+w+'" height="320" fill="rgba(255,255,255,.05)" stroke="#d1d1d6" stroke-width="4"/>';
  s+=arrowP(g,tcol(T),g.v*5)+'<rect x="'+x+'" y="'+(yb-h-14)+'" width="'+w+'" height="14" fill="#FF9F0A"/>';return s}

/* 표지 : 버너 위 피스톤이 오르내림 */
(function(){var g=Gas({b:[220,200,420,420],n:12,v:3,r:9});
  animScene('sc-cover',function(ms){var t=ms/1000,T=50+50*Math.sin(t*.7),h=180*(T+273)/323,s=hotBox(g,220,420,200,h,T);
    s+='<rect x="200" y="420" width="240" height="14" fill="#636366"/>';if(T>50)for(var i=0;i<3;i++)s+='<path d="M'+(270+i*50)+' 470 q12 -36 0 -40 q-12 4 0 40" fill="#FF453A" opacity="'+((T-50)/50)+'"/>';
    s+=TX(540,260,T.toFixed(0)+' °C',tcol(T),40,'middle',700);$('#cvSvg').innerHTML=s})})();

/* 1. 스포이트 : 손으로 감싸면 안의 공기가 데워져 부피가 늘고 잉크가 밀려 올라감 */
(function(){var hx=860,hy=250,T=20,dr=null,sv=$('#drSvg');
  dragSvg(sv,{down:function(p){if(Math.hypot(p.x-hx,p.y-(hy+10))<110){dr={x:p.x-hx,y:p.y-hy};return true}return false},move:function(p){hx=cl(p.x-dr.x,90,910);hy=cl(p.y-dr.y,110,470)},up:function(){dr=null}});
  $('#drReset').addEventListener('click',function(){hx=860;hy=250;T=20});
  animScene('sc-dropper',function(ms){var t=ms/1000;var h=Math.hypot(hx-500,hy-470)<150?1:0;T+=((h?34:20)-T)*.01;var k=(T+273)/293,s='';
    var G='<g transform="translate('+hx+' '+hy+')">';
    var HB=G+'<path d="M-96 -50 C-120 30 -86 126 -30 142 L56 142 C108 120 120 30 96 -50 C60 -80 -60 -80 -96 -50Z" fill="#D9A57A" stroke="#B5835C" stroke-width="3"/></g>';
    var HF=G;[[-48,0],[-8,4],[32,2]].forEach(function(f,i){var y=f[0];HF+='<path d="M-104 '+y+' C-50 '+(y+34)+' 40 '+(y+34)+' 98 '+(y-6)+'" fill="none" stroke="#B5835C" stroke-width="40" stroke-linecap="round"/><path d="M-104 '+y+' C-50 '+(y+34)+' 40 '+(y+34)+' 98 '+(y-6)+'" fill="none" stroke="#F2C49B" stroke-width="34" stroke-linecap="round"/><path d="M-26 '+(y+14)+' v8 M24 '+(y+14)+' v8" stroke="#C48F66" stroke-width="3" stroke-linecap="round"/><ellipse cx="100" cy="'+(y-8)+'" rx="9" ry="12" fill="#F8E3D0" stroke="#B5835C" stroke-width="2"/>'});
    HF+='<path d="M-90 120 C-120 80 -122 20 -104 -16" fill="none" stroke="#B5835C" stroke-width="38" stroke-linecap="round"/><path d="M-90 120 C-120 80 -122 20 -104 -16" fill="none" stroke="#F2C49B" stroke-width="32" stroke-linecap="round"/></g>';
    /* 거꾸로 세운 스포이트 : 위가 유리관 입구, 아래가 고무 부분 */
    var x=500,top=60,bulbY=470,gl=24,air0=150,air=air0*((k-1)*7+1),ink=60;
    s+='<rect x="'+(x-gl/2)+'" y="'+top+'" width="'+gl+'" height="'+(bulbY-top-60)+'" rx="8" fill="rgba(255,255,255,.08)" stroke="#d1d1d6" stroke-width="4"/>';
    s+=HB+'<ellipse cx="'+x+'" cy="'+bulbY+'" rx="70" ry="90" fill="#FF6A3D"/>';
    var inkTop=bulbY-60-air-ink;s+='<rect x="'+(x-gl/2+3)+'" y="'+inkTop+'" width="'+(gl-6)+'" height="'+ink+'" fill="#5E5CE6"/>';
    s+=blob(x,bulbY-60-air/2,4,air/2-8,5,tcol(T),t*(1+(T-20)/10),6);
    s+=HF+(h?'':TX(850,150,'손을 끌어서 스포이트에 감싸 보세요','#a1a1a6',22,'end'));
    if(T>22)s+=AR(x+60,inkTop+ink/2,x+60,inkTop-40,'#FFD60A',6);
    s+=TX(x+90,inkTop+ink/2,'잉크','#a29bfe',28,'start');
    s+=TX(x-90,bulbY-60-air/2,'공기','#a1a1a6',26,'end')+TX(800,560,'스포이트 속 공기 '+T.toFixed(0)+' °C',T>22?'#FF6A3D':'#a1a1a6',30);
    $('#drSvg').innerHTML=s},function(){hx=860;hy=250;T=20});
})();

/* 1. 샤를 법칙 그래프 : 실선은 측정, 점선은 0 °C까지 이어 본 선 */
animScene('sc-charles',function(ms){var t=ms/1000,ox=110,oy=540,s=axes(ox,oy,720,460,'온도(°C)','부피(mL)','#6e6e73',24);
  function X(T){return ox+T*8}function Y(v){return oy-v*15}
  for(var T=0;T<=80;T+=20)s+=TX(X(T),oy+34,T,'#6e6e73',22);for(var v=0;v<=30;v+=10)s+=TX(ox-14,Y(v)+8,v,'#6e6e73',20,'end');
  var V=function(T){return 25*(T+273)/273};
  s+='<line x1="'+X(0)+'" y1="'+Y(V(0))+'" x2="'+X(20)+'" y2="'+Y(V(20))+'" stroke="#d93025" stroke-width="4" stroke-dasharray="10 8"/><line x1="'+X(20)+'" y1="'+Y(V(20))+'" x2="'+X(80)+'" y2="'+Y(V(80))+'" stroke="#d93025" stroke-width="5"/>';
  s+='<circle cx="'+X(0)+'" cy="'+Y(V(0))+'" r="12" fill="#FF9F0A"/>'+TX(X(0)+24,Y(V(0))+50,'0 °C에서도 부피가 있어요','#C77700',26,'start');
  var T0=20+60*(1-Math.cos(t*.8))/2;s+='<circle cx="'+X(T0)+'" cy="'+Y(V(T0))+'" r="11" fill="#1a73e8"/>'+TX(X(T0),Y(V(T0))-24,V(T0).toFixed(1)+' mL','#1a73e8',24);
  $('#chGr').innerHTML=s});

/* 2. 온도와 입자 운동 (학생 앱과 같은 시뮬레이션) */
tvSim('sc-temp','sim-temp','tsTemp','피스톤이 처음보다 높이 올라가게 만들어요');

/* 2. 예상하기 : 차가운 기체와 따뜻한 기체 */
(function(){var a=Gas({b:[0,0,1,1],n:12,v:2,r:10}),b=Gas({b:[0,0,1,1],n:12,v:2,r:10});
  animScene('sc-model2',function(){var s=hotBox(a,120,520,240,200,0)+hotBox(b,500,520,240,200*373/273,100);
    s+=TX(240,570,'차가운 기체 (0 °C)','#64D2FF',28)+TX(620,570,'따뜻한 기체 (100 °C)','#FF6A3D',28);
    $('#m2Svg').innerHTML=s})})();

/* 2. 세 용기 (가)(나)(다) */
(function(){var gs=[0,1,2].map(function(){return Gas({b:[0,0,1,1],n:10,v:2,r:9})});
  animScene('sc-abc',function(){var s='',T=[0,50,100];gs.forEach(function(g,i){s+=hotBox(g,20+i*230,440,190,150*(T[i]+273)/273,T[i])+TX(115+i*230,475,['(가)','(나)','(다)'][i],'#f5f5f7',30)});
    $('#abcSvg').innerHTML=s})})();

/* 2. 그래프 네 개 */
(function(){var s='';[['①',function(x){return x}],['②',function(x){return .35+.55*x}],['③',function(x){return .9-.75*Math.sqrt(x)}],['④',function(){return .5}]].forEach(function(g,i){var ox=40+i*420,oy=260,w=320,h=210;
  s+='<rect x="'+(ox-30)+'" y="10" width="390" height="290" rx="16" fill="rgba(255,255,255,.05)"/>'+axes(ox,oy,w,h,'온도(°C)','부피','#a1a1a6',20,32);
  var d='';for(var x=0;x<=1.0001;x+=.05)d+=(x?'L':'M')+(ox+x*w).toFixed(1)+' '+(oy-g[1](x)*h).toFixed(1);s+='<path d="'+d+'" fill="none" stroke="#64D2FF" stroke-width="5"/>'+TX(ox+w-10,40,g[0],'#FFD60A',36,'end')+TX(ox-10,oy+30,'0','#a1a1a6',20)});
  $('#g4Svg').innerHTML=s})();

/* 정리 카드 모션 */
endScene([
  function(t){/* 샤를 법칙 : 0 °C에서도 부피가 있는 직선 */
    var ox=50,oy=215,s='<path d="M'+ox+' 20 V'+oy+' H440" stroke="#8e8e93" stroke-width="2" fill="none"/>'+ET(436,238,'온도(°C)','#a1a1a6',15,'end')+ET(56,18,'부피','#a1a1a6',15,'start')+ET(ox,236,'0','#a1a1a6',15);
    var Y=function(T){return oy-(T+273)/273*95};s+='<line x1="'+ox+'" y1="'+Y(0)+'" x2="430" y2="'+Y(100)+'" stroke="#64D2FF" stroke-width="4"/><circle cx="'+ox+'" cy="'+Y(0)+'" r="7" fill="#FF9F0A"/>';
    var T=100*ewave(t,7);return s+'<circle cx="'+(ox+T*3.8)+'" cy="'+Y(T)+'" r="9" fill="#FF453A"/>'+ET(160,Y(0)+30,'0 °C에서도 부피 있음','#FF9F0A',16)},
  function(t){/* 입자 모형 : 빨라지면 피스톤이 올라감 */
    var u=ewave(t,8),T=100*u,yb=230,top=yb-120*(T+273)/273,s=ECyl(140,yb,180,200,top);
    return s+EP(140,top,180,yb-top,10,90+120*u,t,tcol(T),7)+ET(400,110,T.toFixed(0)+' °C',tcol(T),24)+ET(400,140,'빠르기 ↑ 부피 ↑','#FFD60A',16)},
  function(t){/* 변하지 않는 것 : 개수 · 크기 */
    var s='';[[60,0,95],[270,100,130]].forEach(function(b,i){var yb=215,top=yb-b[2];s+=ECyl(b[0],yb,130,150,top)+EP(b[0],top,130,b[2],8,i?180:70,t,tcol(b[1]),8)+ET(b[0]+65,240,b[1]+' °C',tcol(b[1]),17)});
    return s+ET(230,26,'입자 8개 · 크기 같음','#f5f5f7',17)}
]);
