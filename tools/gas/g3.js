
/* ===================== 기체 3차시 : 보일 법칙 ===================== */
var GC='#64D2FF';
/* 세로 용기 + 피스톤(판·막대·손잡이 한 몸) + 추 : 추는 손잡이 위에 올린다 */
function cyl(x,yb,w,y0,p,nw,dark){var b=[x,y0,x+w,yb],s=cylSvg(b,'v',{c:dark?'#d1d1d6':'#8e8e93',fill:dark?'rgba(255,255,255,.06)':'#fff',ext:0})+pistonSvg(b,'v',p,{rod:70,hw:w*.9}),hy=p-82;
  for(var i=0;i<nw;i++)s+='<rect x="'+(x+w*.2)+'" y="'+(hy-34*(i+1))+'" width="'+(w*.6)+'" height="32" rx="6" fill="#8e8e93" stroke="#636366" stroke-width="2"/>';
  return s}

/* 표지 : 추가 하나씩 쌓이며 피스톤이 내려감 */
(function(){var g=Gas({b:[240,200,400,440],n:14,v:3,r:9}),top=200;
  animScene('sc-cover',function(ms){var t=ms/1000,nw=Math.floor(t/1.5)%4,tg=440-240/(1+nw);top+=cl((tg-top)*.06,-3,3);g.b=[240,top,400,440];g.step();
    $('#cvSvg').innerHTML=cyl(240,440,160,170,top,nw,true)+g.svg(GC,false)+TX(520,300,'추 '+nw+'개','#a1a1a6',30)+TX(520,350,'부피 1/'+(1+nw),'#64D2FF',30)})})();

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

/* 2. 예상하기 : 피스톤 누르기 (입자 개수·크기는 그대로, 부피가 줄면 입자가 잠깐 빨라짐) */
(function(){var V=20,tv=20,g=Gas({b:[140,120,640,420],n:12,v:3.4,r:11,rel:.008}),sv=$('#mdSvg'),dx=0,CB=[140,120,660,420];
  function xr(){return 140+25*V}
  dragSvg(sv,{down:function(p){var x=xr();if(p.x>x-10&&p.x<x+120&&p.y>100&&p.y<440){dx=p.x-x;return true}return false},move:function(p){tv=cl((p.x-dx-140)/25,10,20)},up:function(){}});
  $('#mdReset').addEventListener('click',function(){tv=20});
  animScene('sc-model',function(){V+=cl((tv-V)*.2,-.24,.24);var x=xr();g.b=[140,120,x,420];g.step();var s='';
    s+=cylSvg(CB,'h',{ext:70,w:5})+'<rect x="100" y="250" width="40" height="40" fill="#d1d1d6"/>';
    s+=g.svg(GC,true)+pistonSvg([140,120,x,420],'h',x,{rod:105,hw:100});
    s+=TX(400,500,'입자 12개 · 벽에 부딪힐 때 노랗게 빛나요','#a1a1a6',26)+TX(400,80,'피스톤 손잡이를 끌어 보세요','#FFB340',24);
    sv.innerHTML=s},function(){tv=20;V=20;g.b=[140,120,640,420]});
})();

/* 2. 입자 모형 고르기 */
(function(){var P=[[.2,.15],[.7,.1],[.45,.3],[.1,.45],[.8,.4],[.35,.55],[.6,.6],[.2,.75],[.85,.7],[.5,.85],[.15,.95],[.75,.92]];
  function box(id,h,n,r){var top=380-h,B=[40,60,304,380],s=cylSvg(B,'v',{c:'#d1d1d6',ext:0})+pistonSvg(B,'v',top,{rod:34,hw:150});
    for(var i=0;i<n;i++)s+='<circle cx="'+(60+224*P[i][0])+'" cy="'+(top+20+(h-40)*P[i][1])+'" r="'+r+'" fill="'+GC+'"/>';$('#'+id).innerHTML=s}
  box('pk0',320,12,14);box('pk1',160,12,7);box('pk2',160,12,14);box('pk3',160,6,14);
  var mark=modelPick('sc-pick','b');reg('sc-pick',{enter:function(){mark(false)}});
})();

/* 2. 충돌 횟수 비교 : 같은 입자 수·빠르기, 부피만 1/2 → 피스톤(오른쪽 벽)에 부딪히는 횟수 */
(function(){var CA=[40,70,640,420],CB=[800,70,1100,420];
  function mk(b){var g=Gas({b:b,n:30,v:7,r:7,rel:0});g.p.forEach(function(q,i){var s=i%2?1:-1,t=i%4<2?1:-1;q.vx=s*7*rnd(.92,1.08);q.vy=t*7*rnd(.4,1.1)});return g}
  var A=mk(CA),B=mk(CB),t0=0,ca=0,cb=0,la=0,lb=0;
  function fl(g){var s='';g.flash.forEach(function(f){if(f[3]==='r')s+='<circle cx="'+f[0]+'" cy="'+f[1]+'" r="'+(10+f[2]*2.4)+'" fill="none" stroke="#FFD60A" stroke-width="4" opacity="'+(1-f[2]/10)+'"/>'});return s}
  animScene('sc-hits',function(ms){A.step();B.step();if(!t0)t0=ms;var el=(ms-t0)/1000;if(el>6){la=A.hits.r-ca;lb=B.hits.r-cb;ca=A.hits.r;cb=B.hits.r;t0=ms}
    var s=cylSvg(CA,'h',{ext:100,w:5})+cylSvg(CB,'h',{ext:300,w:5});
    s+=A.svg(GC,false)+B.svg(GC,false)+fl(A)+fl(B)+pistonSvg(CA,'h',640,{rod:90,hw:110})+pistonSvg(CB,'h',1100,{rod:90,hw:110});
    s+=TX(340,45,'부피 V','#a1a1a6',28)+TX(950,45,'부피 V/2','#a1a1a6',28);
    s+=TX(340,480,'피스톤에 부딪힌 횟수 '+(A.hits.r-ca)+'회'+(la?' · 지난 6초 '+la+'회':''),'#FFD60A',26)+TX(950,480,'피스톤에 부딪힌 횟수 '+(B.hits.r-cb)+'회'+(lb?' · 지난 6초 '+lb+'회':''),'#FFD60A',26);
    s+='<rect x="1440" y="120" width="230" height="300" rx="18" fill="#1d1d1f"/>'+TX(1555,180,'6초마다 다시 세요','#a1a1a6',22)+TX(1555,275,la?'약 '+(lb/la).toFixed(1)+'배':'세는 중…','#FFD60A',48,'middle',700)+TX(1555,340,'오른쪽 ÷ 왼쪽','#a1a1a6',22);
    $('#hitSvg').innerHTML=s},function(){t0=0;ca=0;cb=0;la=0;lb=0;A.hits={l:0,r:0,t:0,b:0};B.hits={l:0,r:0,t:0,b:0}});
})();

/* 2. 주사기 속 풍선 : 정답을 보이면 피스톤을 당기고 풍선이 커짐 */
animScene('sc-qballoon',function(ms){var t=ms/1000,u=(Math.sin(t*1.1)+1)/2;
  var V=10+8*u,xp=110+V*26,P=10/V,r=46*Math.cbrt(1/P),s='',CB=[100,120,640,300];
  s+=cylSvg(CB,'h',{ext:140,w:5})+'<rect x="60" y="195" width="40" height="30" fill="#d1d1d6"/>';
  s+='<rect x="-20" y="192" width="84" height="36" rx="18" fill="#F2C49B" stroke="#B5835C" stroke-width="3"/><path d="M28 199 q14 -2 24 4" stroke="#B5835C" stroke-width="2" fill="none"/><path d="M8 196 v-0" stroke="#B5835C"/>';
  s+='<ellipse cx="220" cy="210" rx="'+r+'" ry="'+(r*1.08)+'" fill="rgba(255,55,95,.45)" stroke="#FF375F" stroke-width="4"/><path d="M'+(220+r)+' 210 l14 -6 v12z" fill="#FF375F"/>';
  s+=pistonSvg([100,120,xp,300],'h',xp,{rod:70,hw:90});
  s+=TX(400,360,'피스톤을 당기면 → 주사기 속 압력 ↓ → 풍선 부피 ↑','#a1a1a6',26)+TX(400,80,'입구를 손가락으로 막았어요','#a1a1a6',24);
  $('#sbSvg').innerHTML=s});

/* 정리 카드 모션 */
endScene([
  function(t){/* 보일 법칙 : 압력 × 부피 = 일정 (넓이가 같은 직사각형) */
    var ox=50,oy=215,s='<path d="M'+ox+' 20 V'+oy+' H440" stroke="#8e8e93" stroke-width="2" fill="none"/>'+ET(436,238,'압력','#a1a1a6',16,'end')+ET(56,18,'부피','#a1a1a6',16,'start');
    var d='';for(var P=.8;P<=4.2;P+=.05)d+=(P<.85?'M':'L')+(ox+P*90).toFixed(1)+' '+(oy-(4/P)*42).toFixed(1);s+='<path d="'+d+'" stroke="#64D2FF" stroke-width="4" fill="none"/>';
    var P0=1+2.6*ewave(t,7),X=ox+P0*90,Y=oy-(4/P0)*42;return s+'<rect x="'+ox+'" y="'+Y+'" width="'+(X-ox)+'" height="'+(oy-Y)+'" fill="#FF453A" opacity=".18"/><circle cx="'+X+'" cy="'+Y+'" r="8" fill="#FF453A"/>'+ET(300,50,'넓이(압력×부피)는 늘 같아요','#FF8A80',17)},
  function(t){/* 입자 모형 : 부피가 줄면 충돌 ↑ */
    var u=ewave(t,6),top=100+80*u,B=[150,70,310,230],g=cg('g3b',{b:[150,100,310,230],n:12,v:2.3,r:6,rel:.01,fs:.45});g.b=[150,top,310,230];g.step();
    return cylSvg(B,'v',{ext:0})+g.svg('#64D2FF',true)+pistonSvg(B,'v',top,{rod:34,hw:110})+ET(400,120,u>.5?'충돌 ↑':'','#FFD60A',24)},
  function(){/* 변하지 않는 것 : 개수·크기 */
    var s='';[[40,90,'a'],[270,152,'b']].forEach(function(c){var B=[c[0],50,c[0]+150,215],g=cg('g3c'+c[2],{b:[c[0],c[1],c[0]+150,215],n:8,v:2.2,r:6});g.step();
      s+=cylSvg(B,'v',{ext:0})+g.svg('#64D2FF',false)+pistonSvg(B,'v',c[1],{rod:28,hw:100})});
    return s+ET(230,246,'입자 8개 · 크기 같음','#f5f5f7',18)}
]);
