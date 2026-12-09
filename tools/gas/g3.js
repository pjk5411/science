
/* ===================== 기체 3차시 : 보일 법칙 ===================== */
var GC='#64D2FF';
/* 세로 용기 + 피스톤 + 추 (그림) */
function cyl(x,yb,w,h,top,nw,dark){var c=dark?'#d1d1d6':'#8e8e93',s='<rect x="'+x+'" y="'+(yb-h)+'" width="'+w+'" height="'+h+'" fill="'+(dark?'rgba(255,255,255,.06)':'#fff')+'" stroke="'+c+'" stroke-width="4"/>';
  s+='<rect x="'+x+'" y="'+(top-14)+'" width="'+w+'" height="14" fill="#FF9F0A"/>';
  for(var i=0;i<nw;i++)s+='<rect x="'+(x+w*.2)+'" y="'+(top-14-34*(i+1))+'" width="'+(w*.6)+'" height="32" rx="6" fill="#8e8e93" stroke="#636366" stroke-width="2"/>';
  return s}

/* 표지 : 추가 하나씩 쌓이며 피스톤이 내려감 */
(function(){var g=Gas({b:[240,200,400,440],n:14,v:3,r:9}),top=200;
  animScene('sc-cover',function(ms){var t=ms/1000,nw=Math.floor(t/1.5)%4,tg=440-240/(1+nw);top+=(tg-top)*.06;g.b=[240,top,400,440];g.step();
    $('#cvSvg').innerHTML=cyl(240,440,160,280,top,nw,true)+g.svg(GC,false)+TX(520,300,'추 '+nw+'개','#a1a1a6',30)+TX(520,350,'부피 1/'+(1+nw),'#64D2FF',30)})})();

/* 1. 추 올리기 (학생 앱과 같은 시뮬레이션) */
tvSim('sc-weights','sim-weights','tsWeights','기체의 부피가 처음(20 mL)의 1/4이 되게 해요');

/* 1. 보일 법칙 그래프 : 점이 곡선을 따라 움직임 */
animScene('sc-boyle',function(ms){var t=ms/1000,ox=100,oy=540,sx=150,sy=22,s=axes(ox,oy,660,460,'압력(기압)','부피(mL)','#6e6e73',24);
  for(var p=1;p<=4;p++)s+=TX(ox+p*sx,oy+34,p,'#6e6e73',22);[5,10,15,20].forEach(function(v){s+=TX(ox-14,oy-v*sy+8,v,'#6e6e73',22,'end')});
  var d='';for(var P=.9;P<=4.4;P+=.05)d+=(P<.95?'M':'L')+(ox+P*sx).toFixed(1)+' '+(oy-20/P*sy).toFixed(1);s+='<path d="'+d+'" fill="none" stroke="#1a73e8" stroke-width="5"/>';
  var P0=1+1.5*(1-Math.cos(t*.9)),V0=20/P0,X=ox+P0*sx,Y=oy-V0*sy;
  s+='<line x1="'+X+'" y1="'+oy+'" x2="'+X+'" y2="'+Y+'" stroke="#d93025" stroke-dasharray="6 6" stroke-width="3"/><line x1="'+ox+'" y1="'+Y+'" x2="'+X+'" y2="'+Y+'" stroke="#d93025" stroke-dasharray="6 6" stroke-width="3"/>';
  s+='<rect x="'+ox+'" y="'+Y+'" width="'+(X-ox)+'" height="'+(oy-Y)+'" fill="#d93025" opacity=".08"/><circle cx="'+X+'" cy="'+Y+'" r="12" fill="#d93025"/>';
  s+=TX(560,90,'압력 '+P0.toFixed(1)+' × 부피 '+V0.toFixed(1)+' = 20','#d93025',28);
  $('#byGr').innerHTML=s});

/* 2. 예상하기 : 피스톤 누르기 (입자 개수·크기·빠르기 그대로) */
(function(){var V=20,tv=20,g=Gas({b:[140,120,640,420],n:12,v:3.4,r:13}),sv=$('#mdSvg');
  dragSvg(sv,{down:function(p){var xr=140+25*V;return p.x>xr-14&&p.x<xr+160&&p.y>100&&p.y<440},move:function(p){tv=cl((p.x-140-9)/25,10,20)},up:function(){}});
  $('#mdReset').addEventListener('click',function(){tv=20});
  animScene('sc-model',function(){V+=(tv-V)*.25;var xr=140+25*V;g.b=[140,120,xr,420];g.step();var s='';
    s+='<rect x="130" y="110" width="530" height="320" rx="10" fill="rgba(255,255,255,.06)" stroke="#d1d1d6" stroke-width="5"/><rect x="100" y="250" width="30" height="40" fill="#d1d1d6"/>';
    s+=g.svg(GC,true)+'<rect x="'+xr+'" y="114" width="18" height="312" rx="4" fill="#FF9F0A"/><rect x="'+(xr+18)+'" y="260" width="'+(780-xr)+'" height="20" fill="#FF9F0A"/><rect x="760" y="226" width="30" height="88" rx="8" fill="#FFB340" stroke="#fff" stroke-width="3"/>';
    s+=TX(400,500,'입자 12개 · 벽에 부딪힐 때 노랗게 빛나요','#a1a1a6',26)+TX(400,80,'피스톤을 끌어 보세요','#FFB340',24);
    sv.innerHTML=s},function(){tv=20;V=20});
})();

/* 2. 입자 모형 고르기 */
(function(){var P=[[.2,.15],[.7,.1],[.45,.3],[.1,.45],[.8,.4],[.35,.55],[.6,.6],[.2,.75],[.85,.7],[.5,.85],[.15,.95],[.75,.92]];
  function box(id,h,n,r){var top=380-h,s='<rect x="40" y="'+top+'" width="264" height="'+h+'" fill="rgba(255,255,255,.06)" stroke="#d1d1d6" stroke-width="4"/><rect x="40" y="'+(top-14)+'" width="264" height="14" fill="#FF9F0A"/>';
    for(var i=0;i<n;i++)s+='<circle cx="'+(60+224*P[i][0])+'" cy="'+(top+20+(h-40)*P[i][1])+'" r="'+r+'" fill="'+GC+'"/>';$('#'+id).innerHTML=s}
  box('pk0',340,12,14);box('pk1',170,12,7);box('pk2',170,12,14);box('pk3',170,6,14);
  var mark=modelPick('sc-pick','b');reg('sc-pick',{enter:function(){mark(false)}});
})();

/* 2. 충돌 횟수 비교 : 같은 입자 수·빠르기, 부피만 1/2 */
(function(){var A=Gas({b:[120,60,720,460],n:12,v:4,r:11}),B=Gas({b:[960,60,1260,460],n:12,v:4,r:11}),t0=0,ca=0,cb=0,la=0,lb=0;
  function tot(g){return g.hits.l+g.hits.r+g.hits.t+g.hits.b}
  animScene('sc-hits',function(ms){A.step();B.step();if(!t0)t0=ms;var el=(ms-t0)/1000;if(el>6){la=tot(A)-ca;lb=tot(B)-cb;ca=tot(A);cb=tot(B);t0=ms;el=0}
    var s='<rect x="120" y="60" width="600" height="400" fill="rgba(255,255,255,.05)" stroke="#d1d1d6" stroke-width="5"/><rect x="960" y="60" width="300" height="400" fill="rgba(255,255,255,.05)" stroke="#d1d1d6" stroke-width="5"/>';
    s+=A.svg(GC)+B.svg(GC);
    s+=TX(420,40,'부피 V','#a1a1a6',28)+TX(1110,40,'부피 V/2','#a1a1a6',28);
    s+=TX(420,505,'지금 센 충돌 '+(tot(A)-ca)+'회'+(la?' · 지난 6초 '+la+'회':''),'#FFD60A',28)+TX(1110,505,'지금 센 충돌 '+(tot(B)-cb)+'회'+(lb?' · 지난 6초 '+lb+'회':''),'#FFD60A',28);
    s+='<rect x="1340" y="120" width="300" height="300" rx="18" fill="#1d1d1f"/>'+TX(1490,180,'6초마다 다시 세요','#a1a1a6',24)+TX(1490,270,la?'약 '+(lb/la).toFixed(1)+'배':'세는 중…','#FFD60A',54,'middle',700)+TX(1490,340,'오른쪽 ÷ 왼쪽','#a1a1a6',24);
    $('#hitSvg').innerHTML=s},function(){t0=0;ca=0;cb=0;la=0;lb=0;A.hits={l:0,r:0,t:0,b:0};B.hits={l:0,r:0,t:0,b:0}});
})();

/* 2. 주사기 속 풍선 : 정답을 보이면 피스톤을 당기고 풍선이 커짐 */
animScene('sc-qballoon',function(ms){var t=ms/1000,u=(Math.sin(t*1.1)+1)/2;
  var V=10+8*u,xp=110+V*30,P=10/V,r=46*Math.cbrt(1/P),s='';
  s+='<rect x="100" y="120" width="610" height="180" rx="12" fill="rgba(255,255,255,.06)" stroke="#d1d1d6" stroke-width="5"/><rect x="60" y="195" width="40" height="30" fill="#d1d1d6"/><circle cx="55" cy="210" r="18" fill="#F2C49B"/>';
  s+='<ellipse cx="220" cy="210" rx="'+r+'" ry="'+(r*1.08)+'" fill="rgba(255,55,95,.45)" stroke="#FF375F" stroke-width="4"/><path d="M'+(220+r)+' 210 l14 -6 v12z" fill="#FF375F"/>';
  s+='<rect x="'+(xp-8)+'" y="124" width="16" height="172" rx="4" fill="#FF9F0A"/><rect x="'+(xp+8)+'" y="200" width="'+(790-xp)+'" height="20" fill="#FF9F0A"/>';
  s+=TX(400,360,'피스톤을 당기면 → 주사기 속 압력 ↓ → 풍선 부피 ↑','#a1a1a6',26)+TX(400,80,'입구를 손가락으로 막았어요','#a1a1a6',24);
  $('#sbSvg').innerHTML=s});

/* 정리 카드 모션 */
endScene([
  function(t){/* 보일 법칙 : 압력 × 부피 = 일정 (넓이가 같은 직사각형) */
    var ox=50,oy=215,s='<path d="M'+ox+' 20 V'+oy+' H440" stroke="#8e8e93" stroke-width="2" fill="none"/>'+ET(436,238,'압력','#a1a1a6',16,'end')+ET(56,18,'부피','#a1a1a6',16,'start');
    var d='';for(var P=.8;P<=4.2;P+=.05)d+=(P<.85?'M':'L')+(ox+P*90).toFixed(1)+' '+(oy-(4/P)*42).toFixed(1);s+='<path d="'+d+'" stroke="#64D2FF" stroke-width="4" fill="none"/>';
    var P0=1+2.6*ewave(t,7),X=ox+P0*90,Y=oy-(4/P0)*42;return s+'<rect x="'+ox+'" y="'+Y+'" width="'+(X-ox)+'" height="'+(oy-Y)+'" fill="#FF453A" opacity=".18"/><circle cx="'+X+'" cy="'+Y+'" r="8" fill="#FF453A"/>'+ET(300,50,'넓이(압력×부피)는 늘 같아요','#FF8A80',17)},
  function(t){/* 입자 모형 : 부피가 줄면 충돌 ↑ */
    var u=ewave(t,6),top=40+90*u;return ECyl(150,230,160,200,top)+EP(150,top,160,230-top,12,140,t,'#64D2FF',7)+ET(400,120,u>.5?'충돌 ↑':'',  '#FFD60A',24)},
  function(){/* 변하지 않는 것 : 개수·크기 */
    var P=[[.2,.2],[.7,.15],[.45,.4],[.15,.6],[.8,.55],[.35,.8],[.65,.85],[.5,.6]],s='';
    [[40,170,150],[270,85,150]].forEach(function(b){s+='<rect x="'+b[0]+'" y="'+(210-b[1])+'" width="'+b[2]+'" height="'+b[1]+'" fill="rgba(255,255,255,.05)" stroke="#8e8e93" stroke-width="3"/>';P.forEach(function(p){s+='<circle cx="'+(b[0]+12+p[0]*(b[2]-24))+'" cy="'+(210-b[1]+12+p[1]*(b[1]-24))+'" r="9" fill="#64D2FF"/>'})});
    return s+EA(205,150,255,150,'#FF453A',4)+ET(230,240,'입자 8개 · 크기 같음','#f5f5f7',18)}
]);
