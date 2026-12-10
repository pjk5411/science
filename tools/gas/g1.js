
/* ===================== 기체 1차시 : 기체의 압력 ===================== */
var GC='#64D2FF',AIRC='#8e8e93';
/* 북극곰 그리기 (옆모습) : pose walk|crawl, x는 몸 가운데, gy는 얼음 표면 */
function bear(x,gy,pose,t){var s='',W='#F4F1EA',E='#d8d2c4',k=Math.sin(t*4)*6;
  if(pose==='walk'){s+='<ellipse cx="'+x+'" cy="'+(gy-110)+'" rx="120" ry="58" fill="'+W+'"/>';
    [[-80,k],[-50,-k],[55,-k],[85,k]].forEach(function(l){s+='<rect x="'+(x+l[0]-14+l[1]*.4)+'" y="'+(gy-90)+'" width="28" height="90" rx="12" fill="'+E+'"/>'});
    s+='<ellipse cx="'+(x+130)+'" cy="'+(gy-130)+'" rx="44" ry="32" fill="'+W+'"/><circle cx="'+(x+168)+'" cy="'+(gy-126)+'" r="8" fill="#1d1d1f"/><circle cx="'+(x+142)+'" cy="'+(gy-142)+'" r="5" fill="#1d1d1f"/><circle cx="'+(x+112)+'" cy="'+(gy-160)+'" r="10" fill="'+E+'"/>'}
  else{s+='<ellipse cx="'+x+'" cy="'+(gy-36)+'" rx="150" ry="36" fill="'+W+'"/>';
    [[-120],[-60],[70],[120]].forEach(function(l){s+='<ellipse cx="'+(x+l[0]+k*.3)+'" cy="'+(gy-6)+'" rx="30" ry="8" fill="'+E+'"/>'});
    s+='<ellipse cx="'+(x+160)+'" cy="'+(gy-34)+'" rx="42" ry="28" fill="'+W+'"/><circle cx="'+(x+196)+'" cy="'+(gy-30)+'" r="8" fill="#1d1d1f"/><circle cx="'+(x+170)+'" cy="'+(gy-44)+'" r="5" fill="#1d1d1f"/><circle cx="'+(x+142)+'" cy="'+(gy-58)+'" r="10" fill="'+E+'"/>'}
  return s}

/* 표지 그림 */
animScene('sc-cover',function(ms){var t=ms/1000,x=60+((t*40)%560);
  $('#cvSvg').innerHTML='<rect x="0" y="300" width="640" height="180" fill="#9fd3ef" opacity=".35"/><rect x="0" y="300" width="640" height="14" fill="#cfeaf7"/>'+
    '<g transform="translate('+(x-320)*.0+' 0)">'+bear(x,300,'crawl',t)+'</g>'+'<path d="M80 314 l40 30 l-10 30 M420 314 l-30 40" stroke="#5aa9d6" stroke-width="3" fill="none" opacity=".6"/>'});

/* 1. 북극곰 예상하기 : 곰의 등을 끌어 올리면 네 발로 걷고, 내리면 엎드려 긴다 (정답 단서는 [정답 보기] 뒤에만) */
(function(){var pose='walk',sv=$('#bearSvg'),gy=380,x=380,hy=gy-215;
  function ans(){return $('#sc-bear').classList.contains('show-ans')}
  dragSvg(sv,{down:function(p){return Math.abs(p.x-x)<170&&p.y<gy-30&&p.y>gy-270},move:function(p){hy=cl(p.y,gy-260,gy-120);pose=hy<gy-190?'walk':'crawl'},up:function(){hy=pose==='walk'?gy-215:gy-150}});
  $('#bearReset').addEventListener('click',function(){pose='walk';hy=gy-215});
  animScene('sc-bear',function(ms){var t=ms/1000,s='';
    s+='<rect x="0" y="'+gy+'" width="860" height="140" fill="#9fd3ef" opacity=".3"/><rect x="0" y="'+gy+'" width="860" height="10" fill="#cfeaf7"/>'+TX(780,gy+60,'얇은 얼음','#9fd3ef',24,'end');
    var P=pose==='walk',A=ans();
    if(A){if(P)[-80,-50,55,85].forEach(function(o){s+='<rect x="'+(x+o-16)+'" y="'+gy+'" width="32" height="10" fill="#FFD60A"/>'});else s+='<rect x="'+(x-160)+'" y="'+gy+'" width="320" height="10" fill="#FFD60A"/>'}
    s+=bear(x,gy,pose,t);
    s+='<g opacity=".9"><circle cx="'+x+'" cy="'+(P?gy-215:gy-150)+'" r="24" fill="#fff" stroke="#4DA3FF" stroke-width="6"/><path d="M'+(x-9)+' '+((P?gy-215:gy-150)+4)+' l9 -10 l9 10" stroke="#4DA3FF" stroke-width="5" fill="none"/></g>';
    s+=TX(430,gy+90,pose==='walk'?'네 발로 걷는 곰':'엎드려 기는 곰','#f5f5f7',30)+TX(430,gy+130,'곰의 등을 위아래로 끌어 보세요','#a1a1a6',22);
    if(A){s+=AR(x+190,gy-(P?240:160),x+190,gy-(P?140:50),'#4DA3FF',9)+TX(x+210,gy-(P?200:120),'무게 (같다)','#4DA3FF',26,'start')+TX(430,gy+170,P?'닿는 면적 좁음 → 압력 큼':'닿는 면적 넓음 → 압력 작음','#FFD60A',30)}
    sv.innerHTML=s},function(){pose='walk';hy=gy-215});
})();

/* 1. 빨대 꽂기 : 빨대를 아래로 눌러 본다 (누르는 힘은 같게) */
(function(){var e='sharp',d=0,py=0,sv=$('#strawSvg'),g=null;
  function ans(){return $('#sc-straw').classList.contains('show-ans')}
  $$('#strawSeg [data-e]').forEach(function(b){b.addEventListener('click',function(){e=b.dataset.e;d=0;py=0;$$('#strawSeg [data-e]').forEach(function(x){x.classList.toggle('sel',x===b)});pop()})});
  $('#strawReset').addEventListener('click',function(){d=0;py=0});
  dragSvg(sv,{down:function(p){if(Math.abs(p.x-410)<70&&p.y<300){g=p.y-py;return true}return false},move:function(p){py=cl(p.y-g,0,190)},up:function(){}});
  animScene('sc-straw',function(){var sx=410,lid=296,tip=e==='sharp'?Math.min(200+py,lid+70):Math.min(200+py,lid+6);d=tip-200;var s='';
    s+='<path d="M300 300 h220 v240 q0 30 -30 30 h-160 q-30 0 -30 -30z" fill="#FFF4E0" stroke="#c7c7cc" stroke-width="4"/>'+TX(410,460,'요구르트','#c98b5e',30);
    if(e==='flat'&&tip>=lid)s+='<path d="M'+(sx-60)+' 296 Q'+sx+' '+(300+(tip-lid)*6)+' '+(sx+60)+' 296" fill="#e5e5ea" stroke="#c7c7cc" stroke-width="3"/>';
    else if(e==='sharp'&&tip>lid+6)s+='<path d="M'+(sx-14)+' 300 L'+(sx+14)+' 300" stroke="#c7c7cc" stroke-width="4"/><rect x="300" y="290" width="'+(sx-14-300)+'" height="16" fill="#e5e5ea"/><rect x="'+(sx+14)+'" y="290" width="'+(520-sx-14)+'" height="16" fill="#e5e5ea"/>';
    else s+='<rect x="300" y="290" width="220" height="16" fill="#e5e5ea"/>';
    s+='<rect x="'+(sx-12)+'" y="'+(tip-170)+'" width="24" height="'+(e==='sharp'?144:170)+'" fill="#FF6A3D"/>'+(e==='sharp'?'<polygon points="'+(sx-12)+','+(tip-26)+' '+(sx+12)+','+(tip-26)+' '+(sx+2)+','+tip+' '+(sx-2)+','+tip+'" fill="#FF6A3D"/>':'');
    s+='<ellipse cx="'+sx+'" cy="'+(tip-186)+'" rx="40" ry="22" fill="#F2C49B"/>'+TX(40,40,'손으로 빨대를 아래로 눌러 보세요','#6e6e73',22,'start');
    if(e==='flat'&&tip>=lid)s+=TX(560,380,'포장이 눌리기만 해요','#6e6e73',26,'start');
    if(e==='sharp'&&tip>=lid+60)s+=TX(560,380,'쏙 들어갔어요!','#1E8E3E',28,'start');
    if(ans()){s+=AR(sx+70,tip-230,sx+70,tip-170,'#1A66D9',8)+TX(sx+84,tip-196,'누르는 힘 (같다)','#1A66D9',24,'start')+'<rect x="'+(sx-(e==='sharp'?3:12))+'" y="'+(lid+6)+'" width="'+(e==='sharp'?6:24)+'" height="8" fill="#FFD60A"/>'+TX(560,330,e==='sharp'?'닿는 면적 좁음':'닿는 면적 넓음','#9A7400',26,'start')}
    sv.innerHTML=s},function(){d=0;py=0});
})();

/* 1. 스펀지와 벽돌 : 벽돌을 끌어서 스펀지 위에 올린다 */
(function(){var n=0,o='lay',dent=0,held=null,sv=$('#prSvg'),cx=520,top=380;
  function dm(){return o==='lay'?{w:300,h:64}:{w:104,h:112}}
  function tgt(){return Math.min(70,8*n*(o==='up'?3:1))}
  function tray(){return 3-n-(held?1:0)}
  dragSvg(sv,{down:function(p){var d=dm(),ty=top+dent;
      if(n>0&&Math.abs(p.x-cx)<d.w/2&&p.y<ty&&p.y>ty-d.h*n){n--;held={x:p.x,y:p.y};return true}
      if(tray()>0&&p.x<250&&p.y>80&&p.y<330){held={x:p.x,y:p.y};return true}return false},
    move:function(p){held.x=p.x;held.y=p.y},
    up:function(p){var d=dm();if(Math.abs(p.x-cx)<d.w/2+90&&p.y>40&&p.y<top+40&&n<3)n++;held=null}});
  $$('#prO [data-o]').forEach(function(b){b.addEventListener('click',function(){o=b.dataset.o;$$('#prO [data-o]').forEach(function(x){x.classList.toggle('sel',x===b)});pop()})});
  $('#prReset').addEventListener('click',function(){n=0;o='lay';held=null;$$('#prO [data-o]').forEach(function(x){x.classList.toggle('sel',x.dataset.o==='lay')})});
  animScene('sc-press',function(){dent+=(tgt()-dent)*.1;var d=dm(),w=d.w,h=d.h,x0=cx-w/2,x1=cx+w/2,s='';
    s+='<path d="M290 '+top+' H'+(x0-30)+' C'+(x0-10)+' '+top+' '+x0+' '+(top+dent)+' '+x0+' '+(top+dent)+' H'+x1+' C'+x1+' '+(top+dent)+' '+(x1+10)+' '+top+' '+(x1+30)+' '+top+' H850 V530 H290z" fill="#FFE27A" stroke="#D4A91C" stroke-width="4"/>';
    for(var i=0;i<20;i++)s+='<circle cx="'+(310+(i*97)%520)+'" cy="'+(450+(i*37)%60)+'" r="'+(4+i%3*2)+'" fill="#E8C24A"/>';
    var y=top+dent;for(var k=0;k<n;k++){y-=h;s+='<rect x="'+x0+'" y="'+y+'" width="'+w+'" height="'+(h-4)+'" rx="6" fill="#C8553D" stroke="#8E3A28" stroke-width="4"/>'}
    if(n)s+='<line x1="'+x0+'" y1="'+(top+dent+12)+'" x2="'+x1+'" y2="'+(top+dent+12)+'" stroke="#FF9F0A" stroke-width="6"/>';
    s+='<rect x="40" y="70" width="230" height="270" rx="14" fill="#eceef2" stroke="#c7c7cc" stroke-width="3"/>'+TX(155,104,'벽돌 상자','#6e6e73',24);
    for(var q=0;q<tray();q++)s+='<rect x="75" y="'+(280-q*66)+'" width="160" height="56" rx="6" fill="#C8553D" stroke="#8E3A28" stroke-width="4"/>';
    if(held)s+='<rect x="'+(held.x-w/2)+'" y="'+(held.y-h/2)+'" width="'+w+'" height="'+(h-4)+'" rx="6" fill="#C8553D" stroke="#8E3A28" stroke-width="4" opacity=".92"/>';
    s+=TX(570,36,n?('벽돌 '+n+'개 · '+(o==='lay'?'눕히기 (닿는 면적 넓음)':'세우기 (닿는 면적 좁음)')):'벽돌을 끌어서 스펀지 위에 올려 보세요','#1d1d1f',28)+(n?TX(700,150,'눌린 깊이 '+(dent>40?'아주 깊다':dent>20?'깊다':'얕다'),'#9A7400',26):'');
    sv.innerHTML=s},function(){n=0;o='lay';dent=0;held=null;$$('#prO [data-o]').forEach(function(x){x.classList.toggle('sel',x.dataset.o==='lay')})});
})();

/* 1. 생활 속 압력 그림 */
animScene('sc-plife',function(ms){var t=ms/1000,el,s;
  if((el=$('#lfSki'))){var x=(t*120)%1100-100;s='<rect width="920" height="540" fill="#EAF6FF"/><path d="M0 380 L920 300 V540 H0z" fill="#fff"/>';
    s+='<g transform="translate('+x+' '+(380-x*80/920)+') rotate(-5)"><rect x="-90" y="-8" width="200" height="10" rx="5" fill="#0A84FF"/><rect x="-14" y="-120" width="28" height="112" rx="10" fill="#FF6A3D"/><circle cx="0" cy="-140" r="20" fill="#F2C49B"/></g>';
    s+=TX(460,500,'넓은 판에 몸무게가 나뉘어 눈에 덜 빠져요','#1d1d1f',26);el.innerHTML=s}
  if((el=$('#lfSnow'))){s='<rect width="920" height="540" fill="#EAF6FF"/><rect y="330" width="920" height="210" fill="#fff"/>';
    s+='<ellipse cx="300" cy="350" rx="70" ry="16" fill="#8B5E34"/><rect x="286" y="250" width="28" height="96" rx="10" fill="#636366"/>'+TX(300,400,'설피 : 얕게','#1d1d1f',24);
    s+='<rect x="600" y="330" width="40" height="70" fill="#d1d1d6"/><rect x="606" y="230" width="28" height="160" rx="10" fill="#636366"/>'+TX(620,440,'맨발 : 깊게','#1d1d1f',24);el.innerHTML=s}
  if((el=$('#lfCramp'))){s='<rect width="920" height="540" fill="#EAF6FF"/><rect y="360" width="920" height="180" fill="#bfe3f5"/>';
    s+='<path d="M300 300 h260 q40 0 40 30 v20 h-300z" fill="#48484a"/>';for(var i=0;i<6;i++)s+='<path d="M'+(320+i*44)+' 350 l10 30 l10 -30z" fill="#c7c7cc"/>';
    s+=TX(460,470,'뾰족한 끝 → 면적 좁음 → 압력 큼 → 얼음에 박힘','#1d1d1f',26);el.innerHTML=s}
  if((el=$('#lfPin'))){var k=Math.max(0,Math.sin(t*2));s='<rect width="920" height="540" fill="#FFF8F0"/><rect y="380" width="920" height="160" fill="#C9A27A"/>';
    s+='<g transform="translate(0 '+(k*30)+')"><ellipse cx="460" cy="250" rx="80" ry="18" fill="#FF375F"/><rect x="456" y="250" width="8" height="110" fill="#8e8e93"/><path d="M456 360 l4 20 l4 -20z" fill="#8e8e93"/></g>';
    s+='<ellipse cx="460" cy="'+(214+k*30)+'" rx="40" ry="20" fill="#F2C49B"/>'+TX(650,250,'넓은 머리 : 손이 덜 아픔','#1d1d1f',24,'start')+TX(650,380,'뾰족한 끝 : 잘 꽂힘','#1d1d1f',24,'start');el.innerHTML=s}
});

/* 2. 쇠구슬 페트병 흔들기 */
(function(){
  var sv=$('#shSvg'),N=$('#shN'),bx=300,by=240,vx=0,vy=0,drag=null,last=null,B=[],hits=[],pf=0,BW=360,BH=180;
  function set(n){while(B.length<n)B.push({x:rnd(14,BW-14),y:rnd(14,BH-14),vx:0,vy:0});B.length=n}
  N.addEventListener('input',function(){set(+N.value);$('#shNO').textContent=N.value+'개'});
  sv.addEventListener('pointerdown',function(e){var p=SP(sv,e);drag={dx:p.x-bx,dy:p.y-by};last=p;sv.setPointerCapture(e.pointerId)});
  sv.addEventListener('pointermove',function(e){if(!drag)return;var p=SP(sv,e);var nx=cl(p.x-drag.dx,40,500),ny=cl(p.y-drag.dy,130,380);vx=nx-bx;vy=ny-by;bx=nx;by=ny;
    B.forEach(function(q){q.x-=vx;q.y-=vy})});
  sv.addEventListener('pointerup',function(){drag=null});
  animScene('sc-shake',function(ms){
    B.forEach(function(q){q.vy+=.15;q.x+=q.vx;q.y+=q.vy;
      if(q.x<12){q.x=12;q.vx=Math.abs(q.vx)*.8+Math.max(0,-vx)*.3}
      if(q.x>BW-12){hits.push(ms);q.x=BW-12;q.vx=-Math.abs(q.vx)*.8-Math.max(0,vx)*.3;q.f=8}
      if(q.y<12){q.y=12;q.vy=Math.abs(q.vy)*.8}if(q.y>BH-12){q.y=BH-12;q.vy=-Math.abs(q.vy)*.7}
      q.vx*=.995;if(q.f)q.f--});
    if(!drag){vx*=.8;vy*=.8}
    hits=hits.filter(function(t){return ms-t<1000});pf+=(hits.length-pf)*.1;
    var s='<rect x="'+bx+'" y="'+by+'" width="'+BW+'" height="'+BH+'" rx="40" fill="rgba(100,210,255,.12)" stroke="#d1d1d6" stroke-width="5"/><rect x="'+(bx-40)+'" y="'+(by+60)+'" width="44" height="60" rx="8" fill="#34C759"/>';
    B.forEach(function(q){s+='<circle cx="'+(bx+q.x).toFixed(1)+'" cy="'+(by+q.y).toFixed(1)+'" r="11" fill="#c7c7cc" stroke="#8e8e93" stroke-width="2"/>';if(q.f)s+='<circle cx="'+(bx+BW)+'" cy="'+(by+q.y)+'" r="'+(14+(8-q.f)*2)+'" fill="none" stroke="#FFD60A" stroke-width="4" opacity="'+(q.f/8)+'"/>'});
    var hx=bx+BW,hy=by+BH/2;
    s+='<g transform="translate('+hx.toFixed(1)+' '+hy.toFixed(1)+')"><defs><linearGradient id="shSk" x1="0" x2="1"><stop offset="0" stop-color="#F6CDA8"/><stop offset="1" stop-color="#DDA77C"/></linearGradient><linearGradient id="shFd" x1="0" y1="0" x2="0" y2="1"><stop offset=".7" stop-color="#1d1d1f" stop-opacity="0"/><stop offset="1" stop-color="#1d1d1f"/></linearGradient></defs>'
     +'<path d="M-2 112 C-6 86 -6 62 -18 46 C-32 32 -34 10 -20 0 C-10 -6 -4 -12 -2 -26 L0 -84 C2 -104 16 -112 30 -108 C44 -104 48 -92 48 -78 L52 -26 C72 14 76 68 62 100 L58 132 L2 132 Z" fill="url(#shSk)" stroke="#B5835C" stroke-width="3"/>'
     +'<path d="M2 -60 C20 -58 34 -58 48 -62 M0 -30 C18 -28 36 -28 50 -32 M-14 22 C4 34 30 36 56 26" fill="none" stroke="#C48F66" stroke-width="3" stroke-linecap="round"/>'
     +'<path d="M30 -106 C40 -108 46 -100 46 -90 C40 -92 34 -94 30 -106Z" fill="#F8E3D0" stroke="#B5835C" stroke-width="2"/>'
     +'<rect x="-12" y="-150" width="80" height="290" fill="url(#shFd)" opacity=".0"/></g>'
     +TX(hx+34,hy+168,'손바닥','#F2C49B',22);
    s+='<rect x="40" y="20" width="500" height="26" rx="13" fill="#3a3a3c"/><rect x="40" y="20" width="'+Math.min(500,pf*10)+'" height="26" rx="13" fill="#FFD60A"/>'+TX(556,41,'손바닥에 느껴지는 힘','#FFD60A',24,'start');
    s+=TX(450,622,drag?'흔드는 중…':'페트병을 손가락으로 끌어 흔들어 보세요','#a1a1a6',24);
    sv.innerHTML=s},function(){N.value=20;set(20);$('#shNO').textContent='20개';bx=300;by=240});
})();

/* 2. 기체의 압력 시뮬레이션 */
(function(){
  var g=Gas({b:[40,30,940,690],n:20,v:5,r:12}),N=$('#gsN'),T=$('#gsT'),hist=[],disp=0;
  function upd(){g.set(+N.value);g.v=5*Math.sqrt((+T.value+273)/293)*1.6-3;$('#gsNO').textContent=N.value+'개';$('#gsTO').textContent=T.value+' °C'}
  N.addEventListener('input',upd);T.addEventListener('input',upd);
  animScene('sc-gas',function(ms){var b0=g.hits.l+g.hits.r+g.hits.t+g.hits.b;g.step();var b1=g.hits.l+g.hits.r+g.hits.t+g.hits.b;
    for(var i=b0;i<b1;i++)hist.push(ms);hist=hist.filter(function(t){return ms-t<1000});
    /* 압력 ∝ 충돌 횟수 × 한 번 충돌의 세기(빠르기) */
    disp+=(hist.length*(g.v/5)-disp)*.08;
    $('#gsSvg').innerHTML='<rect x="30" y="20" width="920" height="680" rx="14" fill="rgba(255,255,255,.03)" stroke="#8e8e93" stroke-width="10"/>'+g.svg(tcol(+T.value));
    $('#gsHO').textContent=hist.length;$('#gsGauge').innerHTML=gauge(disp,90)},function(){N.value=20;T.value=20;upd();hist=[];disp=0});
})();

/* 2. 모든 방향 */
(function(){var g=CGas(450,400,300,34,6,12);
  animScene('sc-dir',function(){g.step();var tot=g.sec.reduce(function(a,b){return a+b},0),avg=tot/8||1,s='<circle cx="450" cy="400" r="300" fill="rgba(255,55,95,.08)" stroke="#FF375F" stroke-width="6"/>';
    for(var k=0;k<8;k++){var a=k*Math.PI/4,L=tot<40?20:cl(70*g.sec[k]/avg,10,140);s+=AR(450+Math.cos(a)*310,400+Math.sin(a)*310,450+Math.cos(a)*(310+L),400+Math.sin(a)*(310+L),'#FFD60A',8)}
    $('#drSvg').innerHTML=s+g.svg(GC)+TX(450,40,'충돌 '+tot+'번','#a1a1a6',26)},function(){g.sec=[0,0,0,0,0,0,0,0]});
})();

/* 정리 카드 모션 */
endScene([
  function(t){/* 압력 : 같은 벽돌(같은 힘)을 눕히기 ↔ 세우기, 면적이 좁으면 더 깊이 들어감 */
    var up=Math.floor(t/3)%2===1,d=up?34:12,w=up?60:180,h=up?110:40,cx=230,gy=170,s='<rect x="40" y="'+gy+'" width="380" height="60" rx="8" fill="#FFE27A"/>';
    s+='<rect x="'+(cx-w/2)+'" y="'+(gy+d-h)+'" width="'+w+'" height="'+h+'" rx="4" fill="#C8553D"/><rect x="'+(cx-w/2)+'" y="'+(gy+d-6)+'" width="'+w+'" height="6" fill="#4DA3FF"/>';
    s+='<rect x="'+(cx-w/2)+'" y="'+gy+'" width="'+w+'" height="'+d+'" fill="#d9c25e"/>';
    return s+ET(230,34,up?'세우기 : 면적 좁음 → 압력 큼':'눕히기 : 면적 넓음 → 압력 작음',up?'#FF6A3D':'#9fd3ef',22)+ET(230,242,'파란 선 = 닿는 면',  '#4DA3FF',16)},
  function(t){/* 기체의 압력 : 입자가 벽에 부딪힘(노란 점) */
    return '<rect x="80" y="30" width="300" height="190" fill="rgba(255,255,255,.05)" stroke="#8e8e93" stroke-width="3"/>'+EP(80,30,300,190,14,160,t,'#64D2FF',8)+ET(230,244,'노란 점 = 벽에 부딪힌 곳','#FFD60A',17)},
  function(t){/* 모든 방향 같은 크기 */
    var k=1+.06*Math.sin(t*2),R=78*k,s='<circle cx="230" cy="125" r="'+R+'" fill="rgba(255,55,95,.2)" stroke="#FF375F" stroke-width="4"/>';
    for(var i=0;i<12;i++){var a=i/12*6.283+.2,x=230+Math.cos(a)*(R+4),y=125+Math.sin(a)*(R+4);s+=EA(x,y,x+Math.cos(a)*26,y+Math.sin(a)*26,'#FFD60A',3)}
    for(var j=0;j<12;j++){var b=j*2.399,d=Math.sqrt((j+.5)/12)*R*.75;s+='<circle cx="'+(230+Math.cos(b+t*.8)*d)+'" cy="'+(125+Math.sin(b+t*.8)*d)+'" r="6" fill="#64D2FF"/>'}
    return s+ET(400,40,'같은 크기','#FFD60A',18)}
]);
