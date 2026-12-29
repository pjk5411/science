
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
(function(){var e='sharp',d=0,py=0,sv=$('#strawSvg'),g=null,SURF=312;/* SURF = yogurt-bottle.png 은박 뚜껑 윗면의 중심 높이(실제 뚜껑 표면) */
  function ans(){return $('#sc-straw').classList.contains('show-ans')}
  $$('#strawSeg [data-e]').forEach(function(b){b.addEventListener('click',function(){e=b.dataset.e;d=0;py=0;$$('#strawSeg [data-e]').forEach(function(x){x.classList.toggle('sel',x===b)});pop()})});
  $('#strawReset').addEventListener('click',function(){d=0;py=0});
  dragSvg(sv,{down:function(p){if(Math.abs(p.x-410)<70&&p.y<300){g=p.y-py;return true}return false},move:function(p){py=cl(p.y-g,0,190)},up:function(){}});
  /* 손(hand-straw.png 460×273) : 엄지가 앞·검지·중지가 뒤에서 세로 빨대를 옆에서 집은 모습.
     빨대 중심 = 그림 x 46, k=.48 → 빨대(x=sx)에 딱 맞춰 정렬.
     레이어: ① handBack = 검지·중지·손바닥·소매(엄지 자리는 마스크로 뚫음 → 빨대가 검지·중지 앞으로 지나간다)
            → ② 빨대 → ③ handFront = 엄지만 다시 그려 빨대를 앞에서 누른다. 소매는 화면 오른쪽 밖으로 이어지게 같은 띠 색으로 잇는다 */
  var HS_K=.48,HS_CX=46,HS_DY=12,HS_W=460*HS_K,HS_H=273*HS_K;
  function handBack(sx,top){var k=HS_K,hx=sx-HS_CX*k,hy=top+HS_DY,W=HS_W,H=HS_H,xl=456,xr=(820-hx)/k,
    /* 소매 오른쪽 끝(clean x=459) 경계선 [y, 기울기] 와 띠 색 : 그림의 소매를 화면 오른쪽 밖까지 그대로 잇는다 */
    L=[[108.3,.107],[111.3,.107],[122.4,.143],[226.5,.179],[269.6,.214],[272.1,.214]],C=['#2F5073','#89B9DD','#71A2CB','#5F8BB2','#345476'],s='';
    function Y(i,cx){return hy+(L[i][0]+L[i][1]*(cx-459))*k}
    /* 엄지 자리(clean x 8~84 · y 116~206)만 검게 뚫은 마스크 : 뒤쪽 레이어에서 엄지를 빼야 빨대가 검지·중지 앞으로 보인다 */
    s+='<mask id="hsThumbOut" maskUnits="userSpaceOnUse" x="'+hx.toFixed(2)+'" y="'+hy.toFixed(2)+'" width="'+W.toFixed(2)+'" height="'+H.toFixed(2)+'"><rect x="'+hx.toFixed(2)+'" y="'+hy.toFixed(2)+'" width="'+W.toFixed(2)+'" height="'+H.toFixed(2)+'" fill="#fff"/><rect x="'+(hx+8*k).toFixed(2)+'" y="'+(hy+116*k).toFixed(2)+'" width="'+(76*k).toFixed(2)+'" height="'+(90*k).toFixed(2)+'" fill="#000"/></mask>';
    s+='<image href="../../assets/img/hand-straw.png" x="'+hx.toFixed(2)+'" y="'+hy.toFixed(2)+'" width="'+W.toFixed(2)+'" height="'+H.toFixed(2)+'" mask="url(#hsThumbOut)"/>';
    for(var i=0;i<5;i++)s+='<polygon points="'+(hx+xl*k).toFixed(1)+','+Y(i,xl).toFixed(1)+' '+(hx+xr*k).toFixed(1)+','+Y(i,xr).toFixed(1)+' '+(hx+xr*k).toFixed(1)+','+Y(i+1,xr).toFixed(1)+' '+(hx+xl*k).toFixed(1)+','+Y(i+1,xl).toFixed(1)+'" fill="'+C[i]+'"/>';
    return s}
  function handFront(sx,top){var k=HS_K,hx=sx-HS_CX*k,hy=top+HS_DY,W=HS_W,H=HS_H,s='';
    /* 빨대 위에 엄지만 다시 그림 : 클립(clean x 4~88 · y 112~210)이 마스크 구멍보다 사방 4px 넓어 경계 이음매가 없다 */
    s+='<clipPath id="hsThumbIn"><rect x="'+(hx+4*k).toFixed(2)+'" y="'+(hy+112*k).toFixed(2)+'" width="'+(84*k).toFixed(2)+'" height="'+(98*k).toFixed(2)+'"/></clipPath>';
    s+='<image href="../../assets/img/hand-straw.png" x="'+hx.toFixed(2)+'" y="'+hy.toFixed(2)+'" width="'+W.toFixed(2)+'" height="'+H.toFixed(2)+'" clip-path="url(#hsThumbIn)"/>';
    return s}
  animScene('sc-straw',function(ms){var t=ms/1000,sx=410,want=200+py,tip=0,press=0,pen=0,s='<defs><clipPath id="strawClip"><rect x="0" y="0" width="820" height="'+(SURF+1)+'"/></clipPath><linearGradient id="strawHole" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9E2F0C"/><stop offset=".55" stop-color="#D2451A"/><stop offset="1" stop-color="#FF8A5C"/></linearGradient></defs>';
    s+='<image href="../../assets/img/yogurt-bottle.png" x="343" y="296" width="134" height="270"/>';
    if(e==='sharp'){
      tip=Math.min(want,352);d=tip-200;pen=Math.max(0,tip-SURF);
      if(pen>.5){/* 은박 뚜껑에 뚫린 구멍 : 어두운 타원 + 은박 주름 + 밝은 테두리 */
        var hp=Math.pow(cl(pen/9,0,1),.6),hrx=15.5*hp,hry=5.3*hp;
        s+='<ellipse cx="'+sx+'" cy="'+(SURF+.4)+'" rx="'+hrx.toFixed(2)+'" ry="'+hry.toFixed(2)+'" fill="#4b5057"/>';
        s+='<path d="M'+(sx-hrx*.95).toFixed(1)+' '+(SURF-.6)+' l'+(-8*hp).toFixed(1)+' '+(-3.5*hp).toFixed(1)+' M'+(sx+hrx*.95).toFixed(1)+' '+(SURF-.6)+' l'+(8*hp).toFixed(1)+' '+(-3.5*hp).toFixed(1)+' M'+(sx-hrx*.7).toFixed(1)+' '+(SURF+hry*.75).toFixed(1)+' l'+(-7*hp).toFixed(1)+' '+(2.6*hp).toFixed(1)+' M'+(sx+hrx*.7).toFixed(1)+' '+(SURF+hry*.75).toFixed(1)+' l'+(7*hp).toFixed(1)+' '+(2.6*hp).toFixed(1)+'" stroke="rgba(72,78,88,.55)" stroke-width="1.8" stroke-linecap="round" fill="none"/>';
        s+='<ellipse cx="'+sx+'" cy="'+(SURF+.4)+'" rx="'+(hrx+1.2).toFixed(2)+'" ry="'+(hry+1).toFixed(2)+'" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1.2"/>';}
      s+=handBack(sx,tip-170);/* ① 손 뒤쪽(검지·중지) — 빨대보다 먼저 */
      /* 빨대 : 뚜껑 윗면(구멍) 아래로는 클리핑 → 병 앞을 가리지 않고 병 안으로 쏙 사라진다 */
      /* 빨대 끝 = 진짜 사선(대각선) 컷팅 : 왼쪽 벽(BX)이 길게 내려와 뾰족한 끝점이 되고 · 오른쪽 벽(BW)은 BV만큼 위에서 끝난다.
         단면 = 비스듬히 잘린 타원(회전 ANG) — 밝은 주황 립 링 + 어두운 주황→붉은 속 빈 구멍(strawHole 그라데이션) + 얇은 밝은 테두리 */
      var BX=sx-12,BW=sx+12,TP=tip-170,BV=28,MY=tip-BV/2,ANG=-49.4,AX=18.4,AY=5.2,ROT='rotate('+ANG+' '+sx+' '+MY+')';
      s+='<g clip-path="url(#strawClip)">';
      s+='<path d="M'+BX+' '+TP+' L'+BX+' '+tip+' A'+AX+' '+AY+' '+ANG+' 0 0 '+BW+' '+(tip-BV)+' L'+BW+' '+TP+' Z" fill="#FF6A3D"/>';
      s+='<ellipse cx="'+sx+'" cy="'+MY+'" rx="'+AX+'" ry="'+AY+'" transform="'+ROT+'" fill="#FFA07A"/>';
      s+='<ellipse cx="'+sx+'" cy="'+MY+'" rx="'+(AX-1.9)+'" ry="'+(AY-1.15)+'" transform="'+ROT+'" fill="url(#strawHole)"/>';
      s+='<ellipse cx="'+sx+'" cy="'+MY+'" rx="'+(AX-1.9)+'" ry="'+(AY-1.15)+'" transform="'+ROT+'" fill="none" stroke="#FFE9DC" stroke-width="1.05" opacity=".92"/>';
      s+='<rect x="'+(sx-8)+'" y="'+(TP+4)+'" width="4.5" height="144" rx="2.2" fill="#FF9A73" opacity=".75"/>';
      s+='</g>';
      if(pen>.5){var hp2=Math.pow(cl(pen/9,0,1),.6),fx=15.5*hp2,fy=5.3*hp2;
        s+='<path d="M'+(sx-fx).toFixed(2)+' '+(SURF+.4)+' A '+fx.toFixed(2)+' '+fy.toFixed(2)+' 0 0 0 '+(sx+fx).toFixed(2)+' '+(SURF+.4)+'" fill="none" stroke="#b9bdc3" stroke-width="1.4"/>';}
      s+=handFront(sx,tip-170);/* ③ 엄지 — 빨대 앞 */
      if(tip>=SURF+36)s+=TX(560,380,'쏙 들어갔어요!','#1E8E3E',28,'start');
    } else {
      tip=Math.min(want,SURF);d=tip-200;press=Math.max(0,want-SURF);
      var dip=press>0?Math.min(press,46)*.06*(1+.45*Math.sin(t*16)):0,by=tip+dip;
      if(press>0){/* 은박 뚜껑이 눌려 들어갔다 튕기는 자국 : 누른 자리 그림자 + 양옆 주름 */
        var op=cl(press/24,0,1);
        s+='<ellipse cx="'+sx+'" cy="'+(SURF+10)+'" rx="'+(24+4*op).toFixed(1)+'" ry="'+(4.6+1.4*op).toFixed(1)+'" fill="rgba(70,76,86,'+(.30*op).toFixed(2)+')"/>';
        s+='<path d="M'+(sx-15)+' '+(SURF+4)+' q'+(-12*op).toFixed(1)+' '+(2.6*op).toFixed(1)+' '+(-24*op).toFixed(1)+' '+(-1.4*op).toFixed(1)+' M'+(sx+15)+' '+(SURF+4)+' q'+(12*op).toFixed(1)+' '+(2.6*op).toFixed(1)+' '+(24*op).toFixed(1)+' '+(-1.4*op).toFixed(1)+'" fill="none" stroke="rgba(70,76,86,'+(.45*op).toFixed(2)+')" stroke-width="2.2" stroke-linecap="round"/>';
        s+='<path d="M'+(sx-30)+' '+(SURF+1.6)+' q30 '+(7+dip*.5).toFixed(1)+' 60 0" fill="none" stroke="rgba(255,255,255,'+(.55*op).toFixed(2)+')" stroke-width="1.6" stroke-linecap="round"/>';}
      s+=handBack(sx,by-170);/* ① 손 뒤쪽(검지·중지) — 빨대보다 먼저 */
      /* 빨대(편평한 끝) : 끝 단면이 은박 뚜껑 표면에 닿아 눌리기만 한다 */
      s+='<path d="M'+(sx-12)+' '+(by-3).toFixed(1)+' V'+(by-170).toFixed(1)+' H'+(sx+12)+' V'+(by-3).toFixed(1)+' Q'+sx+' '+(by+5).toFixed(1)+' '+(sx-12)+' '+(by-3).toFixed(1)+' Z" fill="#FF6A3D"/>';
      s+='<path d="M'+(sx-12)+' '+(by-3).toFixed(1)+' Q'+sx+' '+(by+5).toFixed(1)+' '+(sx+12)+' '+(by-3).toFixed(1)+'" fill="none" stroke="#D9532A" stroke-width="1.8" stroke-linecap="round" opacity=".85"/>';
      s+='<rect x="'+(sx-8)+'" y="'+(by-166).toFixed(1)+'" width="4.5" height="158" rx="2.2" fill="#FF9A73" opacity=".75"/>';
      s+=handFront(sx,by-170);/* ③ 엄지 — 빨대 앞 */
      if(press>0)s+=TX(560,380,'포장이 눌리기만 해요','#6e6e73',26,'start');
    }
    s+=TX(40,40,'손으로 빨대를 아래로 눌러 보세요','#6e6e73',22,'start');
    if(ans()){s+=AR(sx-64,tip-232,sx-64,tip-178,'#1A66D9',8)+TX(sx-78,tip-204,'누르는 힘 (같다)','#1A66D9',24,'end')+'<rect x="'+(sx-(e==='sharp'?3:12))+'" y="'+(SURF-4)+'" width="'+(e==='sharp'?6:24)+'" height="8" fill="#FFD60A"/>'+TX(500,470,e==='sharp'?'닿는 면적 좁음':'닿는 면적 넓음','#9A7400',26,'start')}
    sv.innerHTML=s},function(){d=0;py=0});
})();

/* 1. 스펀지와 벽돌 : 벽돌을 끌어서 스펀지 위에 올린다 */
(function(){var n=0,o='lay',dent=0,held=null,sv=$('#prSvg'),cx=570,top=450;
  function dm(){return o==='lay'?{w:140,h:46}:{w:46,h:140}}
  function tgt(){return Math.min(70,8*n*(o==='up'?3:1))}
  function tray(){return 3-n-(held?1:0)}
  dragSvg(sv,{down:function(p){var d=dm(),ty=top+dent;
      if(n>0&&Math.abs(p.x-cx)<d.w/2&&p.y<ty&&p.y>ty-d.h*n){n--;held={x:p.x,y:p.y};return true}
      if(tray()>0&&p.x<250&&p.y>80&&p.y<340){held={x:p.x,y:p.y};return true}return false},
    move:function(p){held.x=p.x;held.y=p.y},
    up:function(p){var d=dm();if(Math.abs(p.x-cx)<d.w/2+120&&p.y>40&&p.y<top+60&&n<3)n++;held=null}});
  $$('#prO [data-o]').forEach(function(b){b.addEventListener('click',function(){o=b.dataset.o;$$('#prO [data-o]').forEach(function(x){x.classList.toggle('sel',x===b)});pop()})});
  $('#prReset').addEventListener('click',function(){n=0;o='lay';held=null;$$('#prO [data-o]').forEach(function(x){x.classList.toggle('sel',x.dataset.o==='lay')})});
  animScene('sc-press',function(){dent+=(tgt()-dent)*.1;var d=dm(),w=d.w,h=d.h,x0=cx-w/2,x1=cx+w/2,s='';
    s+='<path d="M290 '+top+' H'+(x0-30)+' C'+(x0-10)+' '+top+' '+x0+' '+(top+dent)+' '+x0+' '+(top+dent)+' H'+x1+' C'+x1+' '+(top+dent)+' '+(x1+10)+' '+top+' '+(x1+30)+' '+top+' H850 V545 H290z" fill="#FFE27A" stroke="#D4A91C" stroke-width="4"/>';
    for(var i=0;i<20;i++)s+='<circle cx="'+(310+(i*97)%520)+'" cy="'+(480+(i*37)%50)+'" r="'+(4+i%3*2)+'" fill="#E8C24A"/>';
    var y=top+dent;for(var k=0;k<n;k++){y-=h;s+='<rect x="'+x0+'" y="'+y+'" width="'+w+'" height="'+(h-4)+'" rx="6" fill="#C8553D" stroke="#8E3A28" stroke-width="4"/>'}
    if(n)s+='<line x1="'+x0+'" y1="'+(top+dent+12)+'" x2="'+x1+'" y2="'+(top+dent+12)+'" stroke="#FF9F0A" stroke-width="6"/>';
    s+='<rect x="40" y="70" width="230" height="270" rx="14" fill="#eceef2" stroke="#c7c7cc" stroke-width="3"/>'+TX(155,104,'벽돌 상자','#6e6e73',24);
    for(var q=0;q<tray();q++)s+='<rect x="95" y="'+(290-q*54)+'" width="140" height="46" rx="6" fill="#C8553D" stroke="#8E3A28" stroke-width="4"/>';
    if(held)s+='<rect x="'+(held.x-w/2)+'" y="'+(held.y-h/2)+'" width="'+w+'" height="'+(h-4)+'" rx="6" fill="#C8553D" stroke="#8E3A28" stroke-width="4" opacity=".92"/>';
    s+=TX(40,36,n?('벽돌 '+n+'개 · '+(o==='lay'?'눕히기 (닿는 면적 넓음)':'세우기 (닿는 면적 좁음)')):'벽돌을 끌어서 스펀지 위에 올려 보세요','#1d1d1f',26,'start')+(n?TX(700,150,'눌린 깊이 '+(dent>40?'아주 깊다':dent>20?'깊다':'얕다'),'#9A7400',26):'');
    sv.innerHTML=s},function(){n=0;o='lay';dent=0;held=null;$$('#prO [data-o]').forEach(function(x){x.classList.toggle('sel',x.dataset.o==='lay')})});
})();

/* 1. 생활 속 압력 그림 */
animScene('sc-plife',function(ms){var t=ms/1000,el,s;
  if((el=$('#lfSki'))){/* 스키 : ski.png의 판 밑단 기울기(16.96°)를 눈 경사면(4.97°)에 맞춰 -21.93° 돌리고, 판 밑단 중앙(src 240,497)을 경사면 위에 1px 눌러 앉힘. 눈 표면을 30px 띠로 두어 뒤쪽 스키도 같은 눈 위에 닿음 */
    var x=(t*120)%1140-110,y=380-x*80/920,y0=y+1;
    s='<defs><filter id="skiSh" x="-40%" y="-200%" width="180%" height="500%"><feGaussianBlur stdDeviation="5"/></filter><filter id="skiSh2" x="-40%" y="-200%" width="180%" height="500%"><feGaussianBlur stdDeviation="2.6"/></filter><linearGradient id="snowPlane" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf6ff"/><stop offset="0.45" stop-color="#f7fbff"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs><rect width="920" height="540" fill="#EAF6FF"/>';
    s+='<path d="M0 350 L920 270 L920 300 L0 380 Z" fill="url(#snowPlane)"/><path d="M0 380 L920 300 V540 H0z" fill="#fff"/>';
    s+='<line x1="'+(x-140).toFixed(1)+'" y1="'+(380-(x-140)*80/920-21+2).toFixed(1)+'" x2="'+(x+130).toFixed(1)+'" y2="'+(380-(x+130)*80/920-21+2).toFixed(1)+'" stroke="rgba(110,150,190,.45)" stroke-width="6" stroke-linecap="round" filter="url(#skiSh2)"/>';
    s+='<line x1="'+(x-150).toFixed(1)+'" y1="'+(380-(x-150)*80/920+11).toFixed(1)+'" x2="'+(x+140).toFixed(1)+'" y2="'+(380-(x+140)*80/920+11).toFixed(1)+'" stroke="rgba(70,110,160,.42)" stroke-width="10" stroke-linecap="round" filter="url(#skiSh)"/>';
    s+='<g transform="translate('+x.toFixed(1)+' '+y0.toFixed(1)+') rotate(-21.93) scale(0.5893) translate(-240 -497)"><image href="../../assets/img/ski.png" x="0" y="0" width="560" height="560"/></g>';
    s+=TX(460,500,'넓은 판에 몸무게가 나뉘어 눈에 덜 빠져요','#1d1d1f',26);el.innerHTML=s}
  if((el=$('#lfSnow'))){/* 설피 : 판 밑단이 눈에 눌러 앉게 + 앞쪽 눈 테두리가 밑단 3px를 덮음 / 맨발 : 파란 박스 대신 눈을 단면으로 갈라낸 자리에 발목 아래가 푹 빠진 모습 */
    s='<defs><filter id="snSh" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="2.2"/></filter><filter id="snDent" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="4"/></filter><clipPath id="snClip"><rect y="330" width="920" height="210"/></clipPath><linearGradient id="pitG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef6fd"/><stop offset="1" stop-color="#d6e6f4"/></linearGradient></defs>';
    s+='<rect width="920" height="540" fill="#EAF6FF"/><rect y="330" width="920" height="210" fill="#fff"/>';
    s+='<g clip-path="url(#snClip)"><path d="M283.8 334.7 L291 339 L298.2 341.9 L305.4 344.8 L312.6 346.9 L319.8 349.1 L326.9 351.2 L334.1 352.7 L341.3 353.4 L348.5 353.4 L355.7 352.7 L362.9 351.9 L370.1 350.5 L377.2 349.1 L384.4 346.2 L391.6 342.6 L398.8 337.6 L403 330" fill="none" stroke="#dceaf7" stroke-width="14" stroke-linecap="round" filter="url(#snDent)"/></g>';
    s+='<image href="../../assets/img/snowshoe.png" x="176" y="224" width="230" height="130"/>';
    s+='<path d="M279.4 330 L283.8 331.7 L291 336 L298.2 338.9 L305.4 341.8 L312.6 343.9 L319.8 346.1 L326.9 348.2 L334.1 349.7 L341.3 350.4 L348.5 350.4 L355.7 349.7 L362.9 348.9 L370.1 347.5 L377.2 346.1 L384.4 343.2 L391.6 339.6 L398.8 334.6 L402.5 330 L402.5 540 L279.4 540 Z" fill="#fff"/>';
    s+='<path d="M281 335 L291 339.2 L298.2 342.1 L305.4 345 L312.6 347.1 L319.8 349.3 L326.9 351.4 L334.1 352.9 L341.3 353.6 L348.5 353.6 L355.7 352.9 L362.9 352.1 L370.1 350.7 L377.2 349.3 L384.4 346.4 L391.6 342.8 L398.8 337.8 L402.5 333.2" fill="none" stroke="rgba(70,105,140,.34)" stroke-width="4.5" stroke-linecap="round" filter="url(#snSh)"/>';
    s+=TX(290,400,'설피 : 얕게','#1d1d1f',24);
    s+='<defs><filter id="bfSoft" x="-40%" y="-30%" width="180%" height="160%"><feGaussianBlur stdDeviation="5"/></filter></defs>';
    var pit='M556 330 L716 330 C722 372 724 428 700 466 C678 494 650 502 628 502 C600 502 572 494 556 468 C534 436 544 380 556 330 Z';
    s+='<clipPath id="bfClip"><path d="'+pit+'"/></clipPath><path d="'+pit+'" fill="url(#pitG)" filter="url(#bfSoft)"/>';
    s+='<path d="M592 331 Q664 353 738 331" fill="none" stroke="#c9dceb" stroke-width="2.5" stroke-linecap="round"/>';
    s+='<path d="M564 332 H708" stroke="#ffffff" stroke-width="3" opacity=".85"/>';
    s+='<g clip-path="url(#bfClip)"><ellipse cx="666" cy="334" rx="46" ry="9" fill="rgba(70,110,150,.22)" filter="url(#snDent)"/><ellipse cx="628" cy="470" rx="74" ry="15" fill="rgba(60,100,140,.30)" filter="url(#snDent)"/><image href="../../assets/img/barefoot.png" x="552" y="216" width="148" height="262"/><path d="M530 470 Q560 486 600 491 Q650 494 692 488 Q714 482 740 456 L740 520 L530 520 Z" fill="#fff"/><path d="M530 470 Q560 486 600 491 Q650 494 692 488 Q714 482 740 456" fill="none" stroke="#cfe0ee" stroke-width="2.5"/></g>';
    s+=TX(626,522,'맨발 : 깊게','#1d1d1f',24);el.innerHTML=s}
  if((el=$('#lfCramp'))){s='<rect width="920" height="540" fill="#EAF6FF"/><rect y="360" width="920" height="180" fill="#bfe3f5"/>';
    s+='<image href="../../assets/img/crampons.png" x="300" y="130" width="320" height="254"/>';
    s+=TX(460,470,'뾰족한 끝 → 면적 좁음 → 압력 큼 → 얼음에 박힘','#1d1d1f',26);el.innerHTML=s}
  if((el=$('#lfPin'))){/* 압정·송곳 : ① 표면 위 24px에서 뾰족한 끝이 보이게 대기 → ② 부드럽게 내려가 코르크 판을 뚫고 쏙 박힘(표면 위로만 그리도록 클리핑 + 꽂힌 자리 홈·그림자) → ③ 잠깐 유지 → ④ 다시 올라감 */
    var SURF=380,LIFT=50,P=5.2,tt=t%P,u=0;
    if(tt<1.35)u=0;else if(tt<2.2)u=sstep(1.35,2.2,tt);else if(tt<3.55)u=1;else if(tt<4.4)u=1-sstep(3.55,4.4,tt);else u=0;
    var bob=Math.sin(t*2.4)*1.6*(1-u),tyT=(u*LIFT+bob).toFixed(2),tyA=(-37.5+u*LIFT+bob).toFixed(2);
    /* 침 끝 : 대기 때 압정 356.1·송곳 356.2(표면 위 24px), 내려가면 406.1(표면 아래 26px) */
    var tipT=356.1+u*LIFT+bob,pen=Math.max(0,tipT-SURF),hp=cl(pen/8,0,1),hrx=6+10*hp,hry=hrx*.36;
    s='<rect width="920" height="540" fill="#FFF8F0"/><rect y="380" width="920" height="160" fill="#C9A27A"/><rect y="380" width="920" height="8" fill="#b08a5f"/>';
    s+='<defs><clipPath id="pinTop"><rect x="0" y="0" width="920" height="380"/></clipPath><clipPath id="pinL"><rect x="360" y="110" width="98" height="290"/></clipPath><clipPath id="pinR"><rect x="465" y="110" width="96" height="290"/></clipPath></defs>';
    if(pen<=0){var sa=(.18*(1-u)).toFixed(2);/* 대기 중인 침 아래 코르크 윗면에 옅은 그림자 */
      s+='<ellipse cx="405.65" cy="383.5" rx="14" ry="3.2" fill="rgba(74,48,24,'+sa+')"/><ellipse cx="524.4" cy="383.5" rx="14" ry="3.2" fill="rgba(74,48,24,'+sa+')"/>';}
    else{[405.65,524.4].forEach(function(cx){
      s+='<ellipse cx="'+cx+'" cy="381.5" rx="'+hrx.toFixed(1)+'" ry="'+hry.toFixed(1)+'" fill="rgba(74,48,24,.62)"/>';
      s+='<path d="M'+(cx-hrx*.95).toFixed(1)+' 381.5 l'+(-8*hp).toFixed(1)+' '+(2.4*hp).toFixed(1)+' M'+(cx+hrx*.95).toFixed(1)+' 381.5 l'+(8*hp).toFixed(1)+' '+(2.4*hp).toFixed(1)+' M'+(cx+hrx*.45).toFixed(1)+' 383.2 l'+(4*hp).toFixed(1)+' '+(3*hp).toFixed(1)+' M'+(cx-hrx*.45).toFixed(1)+' 383.2 l'+(-4*hp).toFixed(1)+' '+(3*hp).toFixed(1)+'" stroke="rgba(74,48,24,.5)" stroke-width="1.6" stroke-linecap="round" fill="none"/>';
      s+='<ellipse cx="'+cx+'" cy="380" rx="'+(hrx+3).toFixed(1)+'" ry="'+(hry+1.2).toFixed(1)+'" fill="none" stroke="rgba(255,238,214,.45)" stroke-width="1.5"/>';});}
    s+='<g clip-path="url(#pinTop)"><g transform="translate(0 '+tyT+')"><image href="../../assets/img/tack-awl.png" x="365" y="120" width="190" height="274" clip-path="url(#pinL)"/></g><g transform="translate(0 '+tyA+')"><image href="../../assets/img/tack-awl.png" x="365" y="120" width="190" height="274" clip-path="url(#pinR)"/></g></g>';
    s+=TX(640,220,'넓은 머리 : 손이 덜 아픔','#1d1d1f',24,'start')+TX(640,350,'뾰족한 끝 : 잘 꽂힘','#1d1d1f',24,'start');el.innerHTML=s}
});

/* 2. 쇠구슬 페트병 흔들기 : 병이 움직이는 벽이다. 쇠구슬은 중력을 받으며 움직이는 벽과 충돌(v' = 2u - v 꼴)하고,
   오른쪽 벽(병 바닥)에 부딪힐 때 주는 충격량이 손바닥에 느껴지는 힘이다 */
/* 손 : 오른손을 옆에서 본 모습(손바닥이 왼쪽 = 병 바닥을 민다). 원점 = 손바닥이 병 바닥에 닿는 점 */
function shHand(){var SK='#F2C49B',SD='#E4AC80',ED='#B5835C',CR='#C48F66';
  var s='<path d="M8 120 L8 240 L96 240 L92 120Z" fill="'+SK+'" stroke="'+ED+'" stroke-width="3"/><path d="M-2 232 H106 V340 H-2Z" fill="#48484a"/><path d="M-2 232 H106" stroke="#636366" stroke-width="5"/>';/* 손목·팔 + 소매 */
  /* 뒤쪽 세 손가락(끝만 보임) */
  [[34,-120,-34],[26,-104,-18],[18,-82,0]].forEach(function(f,i){var x=14+f[0]*.6+i*12;s+='<path d="M'+(x)+' -20 L'+(x)+' '+f[1]+' C'+x+' '+(f[1]-16)+' '+(x+26)+' '+(f[1]-16)+' '+(x+26)+' '+f[1]+' L'+(x+26)+' -20Z" fill="'+SD+'" stroke="'+ED+'" stroke-width="3" stroke-linejoin="round"/>'});
  /* 손바닥 */
  s+='<path d="M2 -30 L2 110 C2 150 24 170 56 170 C84 170 98 150 96 118 L92 20 C90 -10 60 -30 36 -30Z" fill="'+SK+'" stroke="'+ED+'" stroke-width="3" stroke-linejoin="round"/>';
  /* 검지(가장 앞) : 위로 뻗음 */
  s+='<path d="M2 -20 L2 -146 C2 -166 34 -166 34 -146 L36 -20Z" fill="'+SK+'" stroke="'+ED+'" stroke-width="3" stroke-linejoin="round"/>';
  s+='<path d="M3 -62 Q18 -56 35 -62 M3 -104 Q18 -98 35 -104" fill="none" stroke="'+CR+'" stroke-width="2.6" stroke-linecap="round"/>';
  /* 엄지(앞으로 향해 짧게 보임) + 손톱 */
  s+='<path d="M-8 52 C-12 30 6 18 26 24 C50 32 58 62 48 96 C40 112 14 114 2 100 C-6 88 -8 70 -8 52Z" fill="'+SK+'" stroke="'+ED+'" stroke-width="3"/>';
  s+='<path d="M4 34 C10 26 22 28 26 36 C28 46 22 54 12 54 C4 52 2 42 4 34Z" fill="#FBE3D2" stroke="#C9966E" stroke-width="2"/>';
  s+='<path d="M52 70 C46 84 36 92 24 96" fill="none" stroke="'+CR+'" stroke-width="2.4" stroke-linecap="round"/>';
  return s}
/* 쇠구슬끼리도 겹치지 않게 : 같은 질량의 탄성 충돌 + 겹침 풀기 */
function balls(g){var P=g.p,d=g.r*2;for(var i=0;i<P.length;i++)for(var j=i+1;j<P.length;j++){var a=P[i],b=P[j],dx=b.x-a.x,dy=b.y-a.y,D=Math.hypot(dx,dy);if(D<d&&D>1e-4){var nx=dx/D,ny=dy/D,ov=(d-D)/2;a.x-=nx*ov;a.y-=ny*ov;b.x+=nx*ov;b.y+=ny*ov;
  var rv=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rv<0){var k=-(1+g.e)/2*rv;a.vx-=k*nx;a.vy-=k*ny;b.vx+=k*nx;b.vy+=k*ny}}}
  var B=g.b,r=g.r;P.forEach(function(q){q.x=cl(q.x,B[0]+r,B[2]-r);q.y=cl(q.y,B[1]+r,B[3]-r)})}
(function(){
  var sv=$('#shSvg'),N=$('#shN'),BW=360,BH=180,bx=300,by=240,tx=300,ty=240,drag=null,auto=false,at=0,pf=0,lastImp=0,
    g=Gas({b:[bx,by,bx+BW,by+BH],n:20,v:0,r:11,rel:0,grav:.4,umax:45,e:.72});
  function setN(n){g.v=0;g.set(n)}
  function init(){bx=tx=300;by=ty=240;g.b=[bx,by,bx+BW,by+BH];g.pb=g.b.slice();g.p.length=0;g.v=0;g.set(+N.value);g.imp={l:0,r:0,t:0,b:0};pf=0;lastImp=0;auto=false;at=0;var a=$('#shAuto');if(a)a.textContent='자동으로 흔들기'}
  N.addEventListener('input',function(){setN(+N.value);$('#shNO').textContent=N.value+'개'});
  var ab=$('#shAuto');if(ab)ab.addEventListener('click',function(){auto=!auto;ab.textContent=auto?'멈추기':'자동으로 흔들기';at=0;pop()});
  dragSvg(sv,{down:function(p){if(p.x>bx-70&&p.x<bx+BW+130&&p.y>by-120&&p.y<by+BH+240){drag={dx:p.x-bx,dy:p.y-by};auto=false;if(ab)ab.textContent='자동으로 흔들기';return true}return false},
    move:function(p){tx=cl(p.x-drag.dx,50,420);ty=cl(p.y-drag.dy,120,320)},up:function(){drag=null}});
  animScene('sc-shake',function(ms){
    if(auto){at+=1/60;tx=250+90*Math.sin(at*2*Math.PI*2.2);ty=240}
    bx+=(tx-bx)*.55;by+=(ty-by)*.55;g.b=[bx,by,bx+BW,by+BH];g.step();g.p.forEach(function(q){q.vx*=.996;q.vy*=.996});balls(g);
    var d=g.imp.r-lastImp;lastImp=g.imp.r;pf+=(d*2.2-pf)*.07;
    var s='<rect x="'+bx+'" y="'+by+'" width="'+BW+'" height="'+BH+'" rx="40" fill="rgba(100,210,255,.12)" stroke="#d1d1d6" stroke-width="5"/><rect x="'+(bx-40)+'" y="'+(by+60)+'" width="44" height="60" rx="8" fill="#34C759"/>';
    g.p.forEach(function(q){s+='<circle cx="'+q.x.toFixed(1)+'" cy="'+q.y.toFixed(1)+'" r="11" fill="#c7c7cc" stroke="#8e8e93" stroke-width="2"/><circle cx="'+(q.x-3.5).toFixed(1)+'" cy="'+(q.y-3.5).toFixed(1)+'" r="3.4" fill="#fff" opacity=".7"/>'});
    g.flash.forEach(function(f){if(f[3]==='r')s+='<circle cx="'+(bx+BW)+'" cy="'+f[1]+'" r="'+(12+f[2]*2.4)+'" fill="none" stroke="#FFD60A" stroke-width="4" opacity="'+(1-f[2]/10)+'"/>'});
    s+='<image href="../../assets/img/hand-grip.png" x="'+(bx+BW-184).toFixed(1)+'" y="'+(by+BH/2-128.8).toFixed(1)+'" width="366.4" height="320"/>';
    s+='<rect x="40" y="20" width="500" height="26" rx="13" fill="#3a3a3c"/><rect x="40" y="20" width="'+(500*(1-Math.exp(-Math.max(0,pf)/30))).toFixed(0)+'" height="26" rx="13" fill="#FFD60A"/>'+TX(556,41,'손바닥에 느껴지는 힘','#FFD60A',24,'start');
    s+=TX(450,622,drag?'흔드는 중…':auto?'자동으로 흔드는 중':'페트병이나 손을 끌어서 흔들어 보세요','#a1a1a6',24);
    sv.innerHTML=s},function(){init();N.value=20;$('#shNO').textContent='20개'});
})();

/* 2. 기체의 압력 시뮬레이션 */
(function(){
  var g=Gas({b:[40,30,940,690],n:20,v:4,r:12,rel:.06}),N=$('#gsN'),T=$('#gsT'),hist=[],disp=0;
  function upd(){g.set(+N.value);g.v=2+4.5*(+T.value)/100;$('#gsNO').textContent=N.value+'개';$('#gsTO').textContent=T.value+' °C'}
  N.addEventListener('input',upd);T.addEventListener('input',upd);
  animScene('sc-gas',function(ms){var b0=g.hits.l+g.hits.r+g.hits.t+g.hits.b;g.step();var b1=g.hits.l+g.hits.r+g.hits.t+g.hits.b;
    for(var i=b0;i<b1;i++)hist.push(ms);hist=hist.filter(function(t){return ms-t<2000});
    /* 압력 ∝ 충돌 횟수 × 한 번 충돌의 세기(빠르기) */
    disp+=(hist.length/2*(g.v/4)-disp)*.08;
    $('#gsSvg').innerHTML='<rect x="30" y="20" width="920" height="680" rx="14" fill="rgba(255,255,255,.03)" stroke="#8e8e93" stroke-width="10"/>'+g.svg(tcol(+T.value));
    $('#gsHO').textContent=Math.round(hist.length/2);$('#gsGauge').innerHTML=gauge(disp,70)},function(){N.value=20;T.value=20;upd();hist=[];disp=0});
})();

/* 2. 모든 방향 */
(function(){var g=CGas(450,400,300,34,6,12);
  animScene('sc-dir',function(){g.step();var tot=g.sec.reduce(function(a,b){return a+b},0),avg=tot/8||1,s='<circle cx="450" cy="400" r="300" fill="rgba(255,55,95,.08)" stroke="#FF375F" stroke-width="6"/>';
    for(var k=0;k<8;k++){var a=k*Math.PI/4,L=tot<40?20:cl(70*g.sec[k]/avg,10,140);s+=AR(450+Math.cos(a)*310,400+Math.sin(a)*310,450+Math.cos(a)*(310+L),400+Math.sin(a)*(310+L),'#FFD60A',8)}
    $('#drSvg').innerHTML=s+g.svg(GC)+TX(450,40,'충돌 '+tot+'번','#a1a1a6',26)},function(){g.sec=[0,0,0,0,0,0,0,0]});
})();

/* 정리 카드 모션 */
endScene([
  function(t){/* 압력 : 같은 벽돌을 눕혔다가 들어서 세워 놓으면 면적이 좁아져 더 깊이 들어간다 */
    var KF=[[0,0,0,12],[2,0,0,12],[3,0,90,0],[4.2,90,90,0],[5.2,90,0,0],[6.4,90,0,34],[9,90,0,34],[10,90,90,0],[11.2,0,90,0],[12.2,0,0,0],[13.4,0,0,12]],tt=t%13.4,a=0,lift=0,d=12;
    for(var k=0;k<KF.length-1;k++){if(tt>=KF[k][0]&&tt<=KF[k+1][0]){var u=sstep(KF[k][0],KF[k+1][0],tt);a=lerp(KF[k][1],KF[k+1][1],u);lift=lerp(KF[k][2],KF[k+1][2],u);d=lerp(KF[k][3],KF[k+1][3],u);break}}
    var W=180,Hh=40,gy=175,r=a*Math.PI/180,hv=(Hh*Math.cos(r)+W*Math.sin(r)*0+W*Math.cos(r)*0)/2,
        ex=(W*Math.abs(Math.cos(r))+Hh*Math.abs(Math.sin(r)))/2,ey=(Hh*Math.abs(Math.cos(r))+W*Math.abs(Math.sin(r)))/2,cx=230,cy=gy+d-lift-ey,
        stand=a>80,s='<rect x="30" y="'+gy+'" width="400" height="60" rx="8" fill="#FFE27A"/>';
    s+='<g transform="translate('+cx+' '+cy.toFixed(1)+') rotate('+a.toFixed(1)+')"><rect x="'+(-W/2)+'" y="'+(-Hh/2)+'" width="'+W+'" height="'+Hh+'" rx="4" fill="#C8553D"/><rect x="'+(-W/2+8)+'" y="'+(-Hh/2+8)+'" width="'+(W-16)+'" height="5" rx="2" fill="#E07B63"/></g>';
    var cw=ex*2;s+='<rect x="'+(cx-cw/2-6)+'" y="'+gy+'" width="'+(cw+12)+'" height="'+Math.max(0,d).toFixed(1)+'" fill="#d9c25e"/>';
    if(lift<1)s+='<rect x="'+(cx-cw/2)+'" y="'+(gy+d-3)+'" width="'+cw+'" height="5" rx="2" fill="#4DA3FF"/>';
    var lab=tt>5.2&&tt<10?'세우기 : 면적 좁음 → 압력 큼':(tt<2||tt>12.2)?'눕히기 : 면적 넓음 → 압력 작음':'같은 벽돌 · 같은 무게';
    return s+ET(230,34,lab,tt>5.2&&tt<10?'#FF6A3D':(tt<2||tt>12.2)?'#9fd3ef':'#f5f5f7',22)+ET(230,252,'파란 선 = 닿는 면','#4DA3FF',16)},
  function(t){/* 기체의 압력 : 입자가 벽에 부딪힘(노란 고리) */
    var B=[80,30,380,220],g=cg('g1b',{b:B,n:14,v:3.2,r:7,fs:.45});g.step();
    return '<rect x="80" y="30" width="300" height="190" fill="rgba(255,255,255,.05)" stroke="#8e8e93" stroke-width="4"/>'+g.svg('#64D2FF',true)+ET(230,246,'노란 고리 = 벽에 부딪힌 곳','#FFD60A',17)},
  function(t){/* 모든 방향 같은 크기 : 둥근 풍선 속 입자가 사방의 벽을 같은 세기로 민다 */
    var g=CGS.g1c||(CGS.g1c=CGas(230,125,72,12,2.6,6),CGS.g1c.fs=.45,CGS.g1c);g.step();var k=1+.025*Math.sin(t*3),s='<circle cx="230" cy="125" r="'+(76*k).toFixed(1)+'" fill="rgba(255,55,95,.16)" stroke="#FF375F" stroke-width="4"/>',L=20+5*Math.sin(t*3);
    for(var i=0;i<12;i++){var a=i/12*6.283+.26,R=80*k+4;s+=EA(230+Math.cos(a)*R,125+Math.sin(a)*R,230+Math.cos(a)*(R+L),125+Math.sin(a)*(R+L),'#FFD60A',3)}
    return s+g.svg('#64D2FF')+ET(230,246,'모든 방향으로 같은 크기','#FFD60A',18)}
]);
