
/* ===================== 기체 7차시 : 샤를 법칙 ===================== */
var GC='#64D2FF';
/* 피스톤 달린 세로 용기 속 입자(온도 T) : 피스톤은 판·막대·손잡이 한 몸. 빠르기 차이는 보기 쉽게 과장 */
function hotBox(g,x,yb,w,h,T){g.b=[x,yb-h,x+w,yb];if(!g.ini){g.ini=1;g.pb=g.b.slice();g.p.forEach(function(q){q.x=rnd(g.b[0]+g.r,g.b[2]-g.r);q.y=rnd(g.b[1]+g.r,g.b[3]-g.r)})}g.v=1.5+1.7*cl(T,0,100)/100;g.step();var B=[x,yb-320,x+w,yb];
  return cylSvg(B,'v',{ext:0,w:4})+g.svg(tcol(T),false)+pistonSvg(B,'v',yb-h,{rod:40,hw:w*.6})}

/* 표지 : 버너 위 피스톤이 오르내림 */
(function(){var g=Gas({b:[220,200,420,420],n:12,v:3,r:9});
  animScene('sc-cover',function(ms){var t=ms/1000,T=50+50*Math.sin(t*.7),h=180*(T+273)/323,s=hotBox(g,220,420,200,h,T);
    s+='<rect x="200" y="420" width="240" height="14" fill="#636366"/>';if(T>50)for(var i=0;i<3;i++)s+='<path d="M'+(270+i*50)+' 470 q12 -36 0 -40 q-12 4 0 40" fill="#FF453A" opacity="'+((T-50)/50)+'"/>';
    s+=TX(540,260,T.toFixed(0)+' °C',tcol(T),40,'middle',700);$('#cvSvg').innerHTML=s})})();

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

/* 1. 스포이트 : 손으로 감싸면 안의 공기가 데워져 부피가 늘고 잉크가 밀려 올라감 */
(function(){var hx=700,hy=230,T=20,dr=null,sv=$('#drSvg');
  dragSvg(sv,{down:function(p){if(Math.hypot(p.x-hx,p.y-(hy+10))<110){dr={x:p.x-hx,y:p.y-hy};return true}return false},move:function(p){hx=cl(p.x-dr.x,90,790);hy=cl(p.y-dr.y,110,470)},up:function(){dr=null}});
  $('#drReset').addEventListener('click',function(){hx=700;hy=230;T=20});
  animScene('sc-dropper',function(ms){var t=ms/1000;var h=Math.hypot(hx-500,hy-470)<150?1:0;T+=((h?34:20)-T)*.01;var k=(T+273)/293,s='';
    var HB='<g transform="translate('+hx+' '+hy+')">'+handPart(false)+'</g>',HF='<g transform="translate('+hx+' '+hy+')">'+handPart(true)+'</g>';
    /* 거꾸로 세운 스포이트 : 위가 유리관 입구, 아래가 고무 부분 */
    var x=500,top=60,bulbY=470,gl=24,air0=150,air=air0*((k-1)*7+1),ink=60;
    s+='<rect x="'+(x-gl/2)+'" y="'+top+'" width="'+gl+'" height="'+(bulbY-top-60)+'" rx="8" fill="rgba(255,255,255,.08)" stroke="#d1d1d6" stroke-width="4"/>';
    s+=HB+'<ellipse cx="'+x+'" cy="'+bulbY+'" rx="70" ry="90" fill="#FF6A3D"/>';
    var inkTop=bulbY-60-air-ink;s+='<rect x="'+(x-gl/2+3)+'" y="'+inkTop+'" width="'+(gl-6)+'" height="'+ink+'" fill="#5E5CE6"/>';
    s+=(function(){var cyA=bulbY-60-air/2,hw=gl/2-2,hh=air/2,S=sg('drP',{n:5,r:4.5,v:1.6,rel:.06,fs:.5,box:[-hw,-hh,hw,hh],f:function(x,y){return -50}});S.f=function(x,y){return Math.max(Math.abs(x)-hw,Math.abs(y)-hh)};S.v=1.4+2.0*(T-20)/14+.8;S.p.forEach(function(q){q.y=cl(q.y,-hh,hh)});S.step();return '<g transform="translate('+x+' '+cyA+')">'+S.svg(tcol(T))+'</g>'})();
    s+=HF+(h?'':TX(940,60,'손을 끌어서 스포이트에 감싸 보세요','#a1a1a6',22,'end'));
    if(T>22)s+=AR(x+60,inkTop+ink/2,x+60,inkTop-40,'#FFD60A',6);
    s+=TX(x+90,inkTop+ink/2,'잉크','#a29bfe',28,'start');
    s+=TX(x-90,bulbY-60-air/2,'공기','#a1a1a6',26,'end')+TX(40,560,'스포이트 속 공기 '+T.toFixed(0)+' °C',T>22?'#FF6A3D':'#a1a1a6',30,'start');
    $('#drSvg').innerHTML=s},function(){hx=700;hy=230;T=20});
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
    s+=TX(430,40,'※ 입자 빠르기 차이는 보기 쉽게 과장했어요','#8e8e93',20)+TX(240,570,'차가운 기체 (0 °C)','#64D2FF',28)+TX(620,570,'따뜻한 기체 (100 °C)','#FF6A3D',28);
    $('#m2Svg').innerHTML=s})})();

/* 2. 세 용기 (가)(나)(다) */
(function(){var gs=[0,1,2].map(function(){return Gas({b:[0,0,1,1],n:10,v:2,r:9})});
  animScene('sc-abc',function(){var s='',T=[0,50,100];gs.forEach(function(g,i){s+=hotBox(g,20+i*230,440,190,150*(T[i]+273)/273,T[i])+TX(115+i*230,475,['(가)','(나)','(다)'][i],'#f5f5f7',30)});
    s+=TX(350,40,'※ 빠르기 차이는 과장했어요','#8e8e93',18);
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
    var u=ewave(t,8),T=100*u,yb=230,top=yb-120*(T+273)/273,B=[140,60,320,yb],g=cg('g7b',{b:[140,100,320,yb],n:10,v:1.6,r:6,rel:.03});g.b=[140,top,320,yb];g.v=1.5+1.7*u;g.step();
    return cylSvg(B,'v',{ext:0})+g.svg(tcol(T),false)+pistonSvg(B,'v',top,{rod:30,hw:110})+ET(400,110,T.toFixed(0)+' °C',tcol(T),24)+ET(400,140,'빠르기 ↑ 부피 ↑','#FFD60A',16)},
  function(){/* 변하지 않는 것 : 개수 · 크기 */
    var s='';[[60,0,95,'a'],[270,100,130,'b']].forEach(function(b){var yb=215,top=yb-b[2],B=[b[0],50,b[0]+130,yb],g=cg('g7c'+b[3],{b:[b[0],top,b[0]+130,yb],n:8,v:1.5,r:6,rel:.03});g.v=1.5+1.7*b[1]/100;g.step();
      s+=cylSvg(B,'v',{ext:0})+g.svg(tcol(b[1]),false)+pistonSvg(B,'v',top,{rod:26,hw:90})+ET(b[0]+65,240,b[1]+' °C',tcol(b[1]),17)});
    return s+ET(230,26,'입자 8개 · 크기 같음','#f5f5f7',17)}
]);
