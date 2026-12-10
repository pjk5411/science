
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
      s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="rgba(100,210,255,.15)" stroke="#9fd3ef" stroke-width="4"/>'+'<g transform="translate('+cx+' '+cy+')">'+cellGas('wrp'+i,rx-2,ry-2,7,6,1.8,.55).svg(GC)+'</g>';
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
    s+=bag(760,330,k,'')+'<g transform="translate(760 330)">'+(function(){var w=120*Math.min(1.25,Math.pow(k,.35)),h=150*Math.min(1.35,Math.pow(k,.5)),b=24*(Math.min(1.6,k)-1),bx=(10+1.6*b)/2,S=sg('snP',{n:14,r:7,v:2.0,rel:.05,fs:.6,box:[-w,-h,w,h],f:function(x,y){return -50}});S.f=function(x,y){var yy=cl(y,-h,h);return Math.max(Math.abs(x)-(w+bx*(1-yy*yy/(h*h))-2.5),Math.abs(y)-(h-4))};S.v=2.0;S.step();return S.svg('#1a73e8')})()+'</g>';
    s+='<rect x="190" y="440" width="300" height="120" rx="16" fill="#fff" opacity=".92"/>'+TX(340,485,'바깥 공기의 압력','#5f6368',24)+TX(340,535,P.toFixed(2)+' 기압','#1a73e8',36,'middle',700);
    for(var a=0;a<8;a++){var an=a*Math.PI/4,L=50*P;s+=AR(760+Math.cos(an)*(225),330+Math.sin(an)*(225),760+Math.cos(an)*(225-L),330+Math.sin(an)*(225-L),'#1a73e8',6)}
    sv.innerHTML=s},function(){h=0;k=1});
})();

/* 1. 바닷속 공기 방울 (학생 앱과 같은 시뮬레이션) */
tvSim('sc-bubble','sim-bubble','tsBubble','수면에 도착한 공기 방울의 부피가 처음의 2배 이상이 되게 해요');


/* 2. 생활 속 예 : 공기 침대(누운 사람 옆모습) · 에어 운동화(발이 땅에 닿을 때) — 속 입자는 실제로 움직이고, 눌리면 입자가 더 자주·세게 벽에 부딪힌다 */
var bedG=Gas({b:[93,344,807,467],n:36,v:2.2,r:5,rel:.02,fs:.4,umax:6}),shoeG=Gas({b:[216,356,390,428],n:14,v:2.4,r:4.2,rel:.03,fs:.4,umax:6});
function person(){var sk='#f2c49b',sh='#30D158',shd='#22a845',pt='#34507a',s='';
  /* 다리(바지) */
  s+='<path d="'+sp([[-95,-3],[-92,-30],[-72,-46],[-10,-52],[60,-50],[120,-47],[172,-40],[226,-24],[242,-8],[238,-1],[150,-1],[0,0]],true)+'" fill="'+pt+'"/>';
  /* 신발(발끝이 위) */
  s+='<path d="'+sp([[226,-6],[229,-30],[247,-56],[267,-78],[288,-72],[294,-50],[292,-4],[270,2],[240,0]],true)+'" fill="#fff" stroke="#c7c7cc" stroke-width="2.5"/><path d="'+sp([[262,-76],[288,-72],[294,-50],[286,-52],[270,-60]],true)+'" fill="#ff6a3d"/><path d="M291 -4 V-52" stroke="#2b2b2e" stroke-width="9" stroke-linecap="round"/><path d="M246 -48 l12 6 M252 -58 l12 6 M259 -68 l10 5" stroke="#8e8e93" stroke-width="3" stroke-linecap="round"/>';
  /* 목 · 머리 */
  s+='<path d="'+sp([[-268,-12],[-270,-40],[-252,-54],[-244,-30],[-246,-8]],true)+'" fill="#e8b88a"/>';
  s+='<path d="'+sp([[-338,-30],[-332,-58],[-312,-76],[-290,-80],[-282,-92],[-275,-80],[-268,-74],[-260,-70],[-257,-54],[-262,-32],[-272,-14],[-290,-3],[-316,-4],[-334,-14]],true)+'" fill="'+sk+'"/>';
  s+='<path d="'+sp([[-340,-28],[-334,-58],[-314,-80],[-290,-84],[-300,-68],[-307,-48],[-300,-28],[-309,-8],[-336,-12]],true)+'" fill="#4a3426"/>';
  s+='<ellipse cx="-299" cy="-36" rx="7" ry="11" fill="#e0ac7e"/><path d="M-294 -66 q4 -3 8 0" stroke="#3a2a22" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-270 -66 q4 2 8 0" stroke="#b76e5a" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  /* 몸통(셔츠) */
  s+='<path d="'+sp([[-262,-4],[-262,-30],[-246,-50],[-210,-60],[-165,-62],[-120,-56],[-86,-46],[-80,-4],[-170,-1]],true)+'" fill="'+sh+'"/>';
  /* 팔 : 윗팔(소매) + 아랫팔 + 손이 배 위에 */
  s+='<path d="'+sp([[-230,-44],[-216,-64],[-170,-68],[-122,-54],[-108,-38],[-124,-22],[-176,-24],[-226,-32]],true)+'" fill="'+shd+'"/>';
  s+='<path d="'+sp([[-122,-50],[-82,-53],[-54,-46],[-46,-34],[-60,-24],[-90,-24],[-120,-28]],true)+'" fill="'+sk+'"/><ellipse cx="-46" cy="-36" rx="14" ry="10" fill="'+sk+'"/><path d="M-56 -42 q10 -6 18 0 M-54 -34 q9 -3 16 1" stroke="#d9a678" stroke-width="2" fill="none" stroke-linecap="round"/>';
  return s}
function bedSvg(t,u){var d=u,top=330+46*d,s='',sc=1.05,ox=470,oy=top+2+4*d;bedG.b=[93,top+3,807,467];bedG.step();
  s+='<rect x="0" y="470" width="920" height="70" fill="#eceff3"/><rect x="0" y="466" width="920" height="6" fill="#c7cbd1"/>';
  s+='<rect x="90" y="'+top.toFixed(1)+'" width="720" height="'+(470-top).toFixed(1)+'" rx="22" fill="rgba(100,210,255,.20)" stroke="#1a73e8" stroke-width="5"/>';
  s+=bedG.svg('#1a73e8',false);
  bedG.flash.forEach(function(f){if(f[3]!=='t'&&f[1]>top+30)return;s+='<circle cx="'+f[0].toFixed(1)+'" cy="'+f[1].toFixed(1)+'" r="'+((10+f[2]*2.4)*.4).toFixed(1)+'" fill="none" stroke="#FFD60A" stroke-width="3" opacity="'+(1-f[2]/10).toFixed(2)+'"/>'});
  s+='<g transform="translate('+ox+' '+oy.toFixed(1)+') scale('+sc+')">'+person()+'</g>';
  s+=AR(470,150,470,top-110+30*d,'#FF453A',9)+TX(500,196,'누르는 힘','#FF453A',26,'start')+TX(450,512,'공기 침대 속 입자','#1a73e8',24);
  return s}
function shoeSvg(t,u){var d=u,gy=450,dy=34*d,sp0=function(x){return cl((520-x)/332,0,1)},W=function(P){return P.map(function(p){return [p[0],p[1]+dy*sp0(p[0])-22*cl((420-p[0])/200,0,1)]})},s='';
  var ht=82-dy,ut0=430-ht;shoeG.b=[216,ut0+2,390,428];shoeG.step();
  s+='<rect x="0" y="'+gy+'" width="920" height="90" fill="#eceff3"/><rect x="0" y="'+(gy-2)+'" width="920" height="6" fill="#c7cbd1"/>';
  /* 겉창 */
  s+='<path d="'+sp([[192,436],[196,450],[300,452],[600,452],[700,449],[752,438],[766,420],[742,432],[600,438],[300,438]],true)+'" fill="#2b2b2e"/>';
  var mtop=[[188,372],[192,360],[210,357],[300,358],[380,360],[440,372],[500,396],[560,408],[660,410],[730,408],[764,404]],mbot=[[772,416],[768,430],[752,438],[700,440],[400,440],[250,440],[196,438],[186,420]];
  s+='<path d="'+sp(W(mtop).concat(mbot),true)+'" fill="#f5f5f7" stroke="#d1d1d6" stroke-width="3"/>';
  /* 에어 주머니 */
  var ut=430-ht;s+='<rect x="214" y="'+ut.toFixed(1)+'" width="178" height="'+ht.toFixed(1)+'" rx="'+Math.min(10,ht/2).toFixed(1)+'" fill="rgba(150,215,255,.38)" stroke="#5aa9e6" stroke-width="3.5"/>';
  s+=shoeG.svg('#1a73e8',false);shoeG.flash.forEach(function(f){s+='<circle cx="'+f[0].toFixed(1)+'" cy="'+f[1].toFixed(1)+'" r="'+((6+f[2]*1.6)*.7).toFixed(1)+'" fill="none" stroke="#FFD60A" stroke-width="3" opacity="'+(1-f[2]/9).toFixed(2)+'"/>'});
  /* 갑피 */
  var up=[[190,362],[184,330],[188,290],[200,250],[222,226],[262,224],[300,238],[330,246],[360,226],[392,222],[410,240],[440,282],[490,334],[560,372],[640,388],[720,394],[764,404]];
  var back=W([[764,404],[730,408],[660,410],[560,408],[500,396],[440,372],[380,360],[300,358],[210,357]]);
  s+='<path d="'+sp(W(up).concat(back),true)+'" fill="#fafafa" stroke="#c7c7cc" stroke-width="3"/>';
  /* 앞코 · 뒤꿈치 · 옆 장식(상표 없이 곡선 띠만) */
  s+='<path d="'+sp(W([[190,362],[184,330],[188,290],[200,250],[222,226],[250,262],[262,310],[250,362],[210,357]]),true)+'" fill="#ff6a3d"/>';
  s+='<path d="'+sp(W([[600,388],[640,388],[720,394],[764,404],[730,408],[660,410],[600,404]]),true)+'" fill="#ff6a3d"/>';
  s+='<path d="'+sp(W([[262,330],[330,318],[420,330],[500,356],[560,372]]),false)+'" fill="none" stroke="#1a73e8" stroke-width="10" stroke-linecap="round"/>';
  /* 혀 · 끈 · 구멍 */
  s+='<path d="'+sp(W([[330,246],[360,226],[392,222],[402,236],[372,262],[340,262]]),true)+'" fill="#e5e5ea" stroke="#c7c7cc" stroke-width="2"/>';
  for(var i=0;i<5;i++){var lx=372+i*34,ly=250+i*21+(i>2?(i-2)*4:0),wy=dy*sp0(lx);s+='<line x1="'+(lx-16)+'" y1="'+(ly+wy+6)+'" x2="'+(lx+12)+'" y2="'+(ly+wy-6)+'" stroke="#8e8e93" stroke-width="5" stroke-linecap="round"/>'}
  s+=TX(300,500,'에어 주머니 (속 입자)','#1a73e8',24);
  return s}
/* 2. 생활 속 예 그림 */
(function(){function cur(){var p=$('#sc-cases .pick.sel');return p?p.dataset.pick:''}
  animScene('sc-cases',function(ms){var t=ms/1000,k=cur(),u=(Math.sin(t*1.6)+1)/2,s='';
    if(k==='bed')s=bedSvg(t,u);
    else if(k==='shoe')s=shoeSvg(t,u);
    else if(k==='sky'){var a=(t*.12)%1,y=480-420*a,P=Math.exp(-a*30000/8400),r=34/Math.cbrt(P);s='<rect width="920" height="540" fill="#cfe9fb"/><line x1="460" y1="'+(y+r)+'" x2="460" y2="'+(y+r+80)+'" stroke="#5f6368" stroke-width="2"/><circle cx="460" cy="'+y+'" r="'+r+'" fill="#FF375F" opacity=".85"/><g transform="translate(460 '+y+')">'+cellGas('skyP',r-1,r-1,12,6,2.0,.6).svg('#fff')+'</g>'+TX(760,80,'높이 약 '+Math.round(a*30)+' km','#1d1d1f',28)+TX(760,120,'바깥 압력 '+P.toFixed(2)+' 기압','#1a73e8',26)}
    else if(k==='fish'){var a=(t*.15)%1,P=1+(1-a)*9,r=22*Math.cbrt(10/P);s='<rect width="920" height="540" fill="#0a3d7a"/><rect width="920" height="50" fill="#5fb8e8"/><g transform="translate(460 '+(480-400*a)+')"><ellipse cx="0" cy="0" rx="120" ry="50" fill="#ff9f0a"/><path d="M110 0 l60 -40 v80z" fill="#ff9f0a"/><circle cx="-80" cy="-12" r="8" fill="#1d1d1f"/><ellipse cx="0" cy="0" rx="'+(r*1.6)+'" ry="'+r+'" fill="#fff" opacity=".6"/>'+cellGas('fishP',r*1.6,r,9,4.5,1.8,.5).svg('#0a3d7a')+'</g>'+TX(760,100,'물의 압력 '+P.toFixed(1)+' 기압','#fff',28)+TX(460,530,'흰 부분 = 부레 속 기체','#cfeaf7',24)}
    var id={bed:'csBed',shoe:'csShoe',sky:'csSky',fish:'csFish'}[k];if(id)$('#'+id).innerHTML=s});
})();

/* 정리 카드 모션 */
endScene([
  function(t){/* 압력 ↓ → 부피 ↑ : 올라가며 커지는 공기 방울 (수심 30 m 출발) */
    var s='<rect width="460" height="250" fill="#0a3d7a"/><rect width="460" height="22" fill="#5fb8e8"/>';
    for(var i=0;i<3;i++){var u=((t*.12)+i/3)%1,d=30*(1-u),r=9*Math.cbrt(4/(1+d/10));s+='<circle cx="'+(230+Math.sin(t*2+i*2)*14)+'" cy="'+(235-210*u)+'" r="'+r+'" fill="rgba(255,255,255,.3)" stroke="#fff" stroke-width="2"/><g transform="translate('+(230+Math.sin(t*2+i*2)*14)+' '+(235-210*u)+')">'+cellGas('eb'+i,r-1,r-1,3,2.4,1.2,.3).svg('#fff')+'</g>'}
    return s+ET(400,60,'위로 갈수록','#cfeaf7',17)+ET(400,84,'압력 ↓ 부피 ↑','#FFD60A',19)},
  function(t){/* 압력 ↑ → 부피 ↓ : 눌리는 뽁뽁이 (칸 속 입자가 움직이며, 눌린 칸은 더 자주 부딪힌다) */
    var d=ewave(t,4),gy=210,s='<rect x="30" y="'+gy+'" width="400" height="10" fill="#5f6368"/>';
    for(var i=0;i<4;i++){var cx=95+i*90,und=i===1||i===2,ry=38*(und?1-.45*d:1),rx=38*(und?1+.18*d:1),cy=gy-ry;
      var S=cellGas('wr'+i,rx-1.5,ry-1.5,5,3.6,1.6,.4);
      s+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="rgba(100,210,255,.12)" stroke="#9fd3ef" stroke-width="3"/><g transform="translate('+cx+' '+cy+')">'+S.svg('#64D2FF')+'</g>'}
    var cb=gy-2*38*(1-.45*d)-(1-d)*30;s+='<path d="M140 '+(cb-90)+' H320 L305 '+cb+' H155z" fill="rgba(255,255,255,.18)" stroke="#d1d1d6" stroke-width="3"/>';
    return s+ET(230,30,'눌린 칸 : 부피 ↓ → 압력 ↑','#FF8A80',18)},
  function(t){/* 찾을 때 주의 : 온도가 변하는 현상은 보일 법칙이 아님 — 뜨거운 물 위에서 속 입자가 빨라지며 찌그러진 곳이 펴진다 */
    var P=PBall('g4pp',56,10,-.7),cyc=12,k=Math.floor(t/cyc),tt=t-k*cyc,hh=cl(tt/7,0,1),T=20+60*(hh*hh*(3-2*hh)),op=Math.min(1,tt/.5,(cyc-tt)/.5);
    if(P.k!==k){P.k=k;P.D=1;P.Dm=1}P.upd(T,false);
    var s='<rect x="90" y="176" width="280" height="62" rx="12" fill="#ff8a65" opacity=".55"/>'+ET(230,224,'뜨거운 물 80 °C','#fff',16);
    for(var i=0;i<4;i++){var ph=(t*.6+i*.25)%1;s+='<path d="M'+(130+i*60)+' '+(172-ph*18)+' q8 -8 0 -16" stroke="#ffd2c2" stroke-width="3" fill="none" opacity="'+(.8-ph*.8).toFixed(2)+'"/>'}
    s+='<g opacity="'+op.toFixed(2)+'">'+P.draw(230,118,T)+'</g>'+ET(230,26,'탁구공이 펴짐 = 온도 때문','#FFD60A',19)+ET(20,98,'속 입자','#cfeaf7',15,'start')+ET(20,120,Math.round(T)+' °C',T>45?'#FF9F0A':'#cfeaf7',20,'start');
    return s+'<text x="410" y="120" font-size="44" fill="#FF453A" font-weight="800" text-anchor="middle">✕</text>'+ET(410,150,'보일 법칙','#FF453A',15)}
]);
