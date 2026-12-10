
/* ===================== 기체 4차시 : 생활 속 압력과 부피 ===================== */
var GC='#64D2FF';
/* 과자 봉지 : 부풀기 k (1 = 보통) */
function bag(cx,cy,k,lab){var w=120*Math.min(1.25,Math.pow(k,.35)),h=150*Math.min(1.35,Math.pow(k,.5)),b=24*(Math.min(1.6,k)-1),s='';
  s+='<path d="M'+(cx-w)+' '+(cy-h)+' Q'+cx+' '+(cy-h-6-b)+' '+(cx+w)+' '+(cy-h)+' Q'+(cx+w+10+b*1.6)+' '+cy+' '+(cx+w)+' '+(cy+h)+' Q'+cx+' '+(cy+h+6+b)+' '+(cx-w)+' '+(cy+h)+' Q'+(cx-w-10-b*1.6)+' '+cy+' '+(cx-w)+' '+(cy-h)+'z" fill="#FFB340" stroke="#C77700" stroke-width="5"/>';
  s+='<rect x="'+(cx-w)+'" y="'+(cy-h-14)+'" width="'+(2*w)+'" height="16" fill="#C77700"/><rect x="'+(cx-w)+'" y="'+(cy+h-2)+'" width="'+(2*w)+'" height="16" fill="#C77700"/>';
  return s+(lab?TX(cx,cy+12,lab,'#7a4a00',34,'middle',700):'')}

/* 표지 : 올라가는 공기 방울 */
animScene('sc-cover',function(ms){var t=ms/1000,s='<rect width="640" height="480" rx="18" fill="#0a3d7a"/><rect width="640" height="60" fill="#5fb8e8"/>';
  for(var i=0;i<5;i++){var u=((t*.18)+i/5)%1,y=440-380*u,d=(1-u)*30,r=10*Math.cbrt((1+3)/(1+d/10));s+='<circle cx="'+(330+Math.sin(t*2+i)*10)+'" cy="'+y+'" r="'+r+'" fill="rgba(255,255,255,.3)" stroke="#fff" stroke-width="3"/>'}
  s+='<ellipse cx="420" cy="440" rx="44" ry="18" fill="#1d1d1f"/><circle cx="374" cy="436" r="15" fill="#F2C49B"/><rect x="360" y="426" width="26" height="10" rx="3" fill="#64D2FF"/>';
  $('#cvSvg').innerHTML=s});

/* 1. 뽁뽁이 : 눌리면 칸의 부피가 줄고 압력이 커짐 */
(function(){var d=0,td=0,sv=$('#wrSvg'),g=null;
  function ans(){return $('#sc-wrap').classList.contains('show-ans')}
  dragSvg(sv,{down:function(p){var cb=440-116*(1-.45*d)-(1-d)*60;if(p.x>280&&p.x<580&&p.y<cb+10&&p.y>cb-190){g=p.y-cb;return true}return false},move:function(p){td=cl((p.y-g-264)/112,0,1)},up:function(){}});
  $('#wrReset').addEventListener('click',function(){td=0});
  animScene('sc-wrap',function(ms){var t=ms/1000;d+=(td-d)*.3;var gy=440,s='<rect x="40" y="'+gy+'" width="780" height="14" fill="#5f6368"/>',A=ans();
    for(var i=0;i<5;i++){var cx=150+i*140,under=i>=1&&i<=3,k=under?1-.45*d:1,rx=58*(under?1+.18*d:1),ry=58*k,cy=gy-ry;
      s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="rgba(100,210,255,.15)" stroke="#9fd3ef" stroke-width="4"/>'+blob(cx,cy,rx-12,ry-12,6,GC,t*(under?1+d:1),7);
      if(A&&under&&d>.5){s+=AR(cx,cy-ry+6,cx,cy-ry-40*d,'#FF453A',6)}}
    var cy0=gy-58*(1-.45*d)*2-(1-d)*60;
    s+='<path d="M290 '+(cy0-180)+' L570 '+(cy0-180)+' L550 '+cy0+' L310 '+cy0+'z" fill="rgba(255,255,255,.18)" stroke="#d1d1d6" stroke-width="5"/>'+TX(430,cy0-80,'유리컵','#d1d1d6',30);
    s+=TX(430,60,A&&d>.5?'눌린 칸 : 부피 ↓ → 압력 ↑ (빨간 화살표가 컵을 되밀어요)':'유리컵을 아래로 끌어 뽁뽁이를 눌러 보세요','#a1a1a6',26);
    sv.innerHTML=s},function(){d=0;td=0});
})();

/* 1. 산 위의 과자 봉지 : 바깥 압력 ≈ exp(−h/8400) 기압, 봉지 속 기체 부피 ∝ 1/바깥 압력 */
(function(){var h=0,k=1,sv=$('#snSvg');
  function setH(p){h=cl(Math.round((560-p.y)/500*3000/100)*100,0,3000)}
  dragSvg(sv,{down:function(p){if(p.x<250&&Math.abs(p.y-(560-500*h/3000))<60){setH(p);return true}return false},move:setH});
  $('#snReset').addEventListener('click',function(){h=0});
  animScene('sc-snack',function(){$('#snHO').textContent=h+' m';var P=Math.exp(-h/8400);k+=(1/P-k)*.08;var s='';
    s+='<path d="M0 600 L300 120 L420 220 L560 60 L1000 600z" fill="#9BC59D"/><path d="M520 120 L560 60 L600 120 L580 110 L560 125 L540 110z" fill="#fff"/>';
    var y=560-500*h/3000;s+='<line x1="80" y1="560" x2="80" y2="60" stroke="#5f6368" stroke-width="3"/>';[0,1000,2000,3000].forEach(function(m){var yy=560-500*m/3000;s+='<line x1="70" y1="'+yy+'" x2="90" y2="'+yy+'" stroke="#5f6368" stroke-width="3"/>'+TX(100,yy+8,m+' m','#5f6368',20,'start')});
    s+='<circle cx="80" cy="'+y+'" r="22" fill="#d93025" stroke="#fff" stroke-width="5"/>'+TX(130,y-30,'끌어 보세요','#d93025',20,'start');
    s+=bag(760,330,k,'과자');
    s+='<rect x="190" y="440" width="300" height="120" rx="16" fill="#fff" opacity=".92"/>'+TX(340,485,'바깥 공기의 압력','#5f6368',24)+TX(340,535,P.toFixed(2)+' 기압','#1a73e8',36,'middle',700);
    for(var a=0;a<8;a++){var an=a*Math.PI/4,L=50*P;s+=AR(760+Math.cos(an)*(225),330+Math.sin(an)*(225),760+Math.cos(an)*(225-L),330+Math.sin(an)*(225-L),'#1a73e8',6)}
    sv.innerHTML=s},function(){h=0;k=1});
})();

/* 1. 바닷속 공기 방울 (학생 앱과 같은 시뮬레이션) */
tvSim('sc-bubble','sim-bubble','tsBubble','수면에 도착한 공기 방울의 부피가 처음의 2배 이상이 되게 해요');

/* 2. 생활 속 예 그림 */
(function(){function cur(){var p=$('#sc-cases .pick.sel');return p?p.dataset.pick:''}
  animScene('sc-cases',function(ms){var t=ms/1000,k=cur(),u=(Math.sin(t*1.6)+1)/2,s='';
    if(k==='bed'){var d=u*40;s='<rect x="120" y="'+(330+d*.5)+'" width="680" height="'+(120-d*.5)+'" rx="40" fill="#64D2FF" opacity=".5" stroke="#1a73e8" stroke-width="5"/>'+blob(460,390+d*.25,300,40-d*.2,16,'#1a73e8',t,8);
      s+='<rect x="250" y="'+(270+d*.5)+'" width="380" height="60" rx="30" fill="#30D158"/><circle cx="210" cy="'+(295+d*.5)+'" r="38" fill="#F2C49B"/>'+AR(440,150,440,240+d*.5,'#FF453A',9)+TX(470,190,'누르는 힘','#FF453A',26,'start')}
    else if(k==='shoe'){var d=u*28;s='<path d="M180 '+(300-d)+' Q240 160 420 200 L700 '+(260-d)+' Q760 '+(280-d)+' 740 '+(330-d)+' L180 '+(330-d)+'z" fill="#ff6a3d"/><rect x="170" y="'+(330-d)+'" width="590" height="'+(30+d*0)+'" fill="#d1d1d6"/>';
      s+='<ellipse cx="560" cy="'+(400-d*.5)+'" rx="120" ry="'+(40-d)+'" fill="#64D2FF" opacity=".6" stroke="#1a73e8" stroke-width="4"/><rect x="170" y="'+(360-d)+'" width="590" height="'+(80+d*0)+'" fill="none"/><rect x="100" y="440" width="720" height="16" fill="#5f6368"/>'+TX(560,500,'공기 주머니','#1a73e8',26)}
    else if(k==='sky'){var a=(t*.12)%1,y=480-420*a,P=Math.exp(-a*30000/8400),r=34/Math.cbrt(P);s='<rect width="920" height="540" fill="#cfe9fb"/><line x1="460" y1="'+(y+r)+'" x2="460" y2="'+(y+r+80)+'" stroke="#5f6368" stroke-width="2"/><circle cx="460" cy="'+y+'" r="'+r+'" fill="#FF375F" opacity=".85"/>'+TX(760,80,'높이 약 '+Math.round(a*30)+' km','#1d1d1f',28)+TX(760,120,'바깥 압력 '+P.toFixed(2)+' 기압','#1a73e8',26)}
    else if(k==='fish'){var a=(t*.15)%1,P=1+(1-a)*9,r=22*Math.cbrt(10/P);s='<rect width="920" height="540" fill="#0a3d7a"/><rect width="920" height="50" fill="#5fb8e8"/><g transform="translate(460 '+(480-400*a)+')"><ellipse cx="0" cy="0" rx="120" ry="50" fill="#ff9f0a"/><path d="M110 0 l60 -40 v80z" fill="#ff9f0a"/><circle cx="-80" cy="-12" r="8" fill="#1d1d1f"/><ellipse cx="0" cy="0" rx="'+(r*1.6)+'" ry="'+r+'" fill="#fff" opacity=".6"/></g>'+TX(760,100,'물의 압력 '+P.toFixed(1)+' 기압','#fff',28)+TX(460,530,'흰 부분 = 부레 속 기체','#cfeaf7',24)}
    var id={bed:'csBed',shoe:'csShoe',sky:'csSky',fish:'csFish'}[k];if(id)$('#'+id).innerHTML=s});
})();

/* 정리 카드 모션 */
endScene([
  function(t){/* 압력 ↓ → 부피 ↑ : 올라가며 커지는 공기 방울 (수심 30 m 출발) */
    var s='<rect width="460" height="250" fill="#0a3d7a"/><rect width="460" height="22" fill="#5fb8e8"/>';
    for(var i=0;i<3;i++){var u=((t*.12)+i/3)%1,d=30*(1-u),r=9*Math.cbrt(4/(1+d/10));s+='<circle cx="'+(230+Math.sin(t*2+i*2)*14)+'" cy="'+(235-210*u)+'" r="'+r+'" fill="rgba(255,255,255,.3)" stroke="#fff" stroke-width="2"/>'}
    return s+ET(400,60,'위로 갈수록','#cfeaf7',17)+ET(400,84,'압력 ↓ 부피 ↑','#FFD60A',19)},
  function(t){/* 압력 ↑ → 부피 ↓ : 눌리는 뽁뽁이 */
    var d=ewave(t,4),gy=210,s='<rect x="30" y="'+gy+'" width="400" height="10" fill="#5f6368"/>';
    for(var i=0;i<4;i++){var cx=95+i*90,und=i===1||i===2,ry=38*(und?1-.45*d:1),rx=38*(und?1+.18*d:1);s+='<ellipse cx="'+cx+'" cy="'+(gy-ry)+'" rx="'+rx+'" ry="'+ry+'" fill="rgba(100,210,255,.15)" stroke="#9fd3ef" stroke-width="3"/>'}
    var cb=gy-2*38*(1-.45*d)-(1-d)*30;s+='<path d="M140 '+(cb-90)+' H320 L305 '+cb+' H155z" fill="rgba(255,255,255,.18)" stroke="#d1d1d6" stroke-width="3"/>';
    return s+ET(230,30,'눌린 칸 : 부피 ↓ → 압력 ↑','#FF8A80',18)},
  function(t){/* 찾을 때 주의 : 온도가 변하는 현상은 보일 법칙이 아님 */
    var u=ewave(t,5),s='<rect x="90" y="150" width="280" height="80" rx="12" fill="#ff8a65" opacity=".6"/>'+ET(230,215,'뜨거운 물','#fff',18);
    s+='<circle cx="230" cy="110" r="40" fill="#fff"/><ellipse cx="256" cy="96" rx="'+(14*(1-u))+'" ry="'+(9*(1-u))+'" fill="#d1d1d6"/>';
    return s+ET(230,40,'탁구공이 펴짐 = 온도 때문','#FFD60A',19)+'<text x="400" y="120" font-size="44" fill="#FF453A" font-weight="800" text-anchor="middle">✕</text>'+ET(400,150,'보일 법칙','#FF453A',15)}
]);
