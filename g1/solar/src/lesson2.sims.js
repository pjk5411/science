/* ============================================================
   태양계 2차시 · 행성 관측과 행성 분류
   - 망원경: 시야 반지름 = 겉보기 시야 50°/배율 의 절반. 달 지름 0.5°, 목성 지름 약 45″, 토성 공 약 18″(고리 약 42″)
     → 달은 배율이 높으면 일부만 보이고, 목성은 작지만 위성 4개가 일렬로 보임(위성 거리: 목성 반지름의 5.9·9.4·15·26.4배, 주기 1.77·3.55·7.15·16.69일)
     · 행성은 화면에서 보기 쉽게 실제보다 약 3배 크게 그림(화면에 표시)
   - 그래프 값: NASA 행성 자료(지구 = 1), 위성 수는 2025년까지 확인된 수
   ============================================================ */
try{coverAnim(function(c,t,u){var S=window.SA,cx=1450,cy=400,R=330;S.stars(c,1920,1080,t,320,22,t*3);
  /* 접안렌즈 속: 목성 ↔ 토성이 번갈아 */
  c.save();c.beginPath();c.arc(cx,cy,R*(.6+.4*u),0,6.2832);c.fillStyle='#05070d';c.fill();c.clip();S.stars(c,1920,1080,t,160,23,0);
  var ph=(t%16)/16,show=ph<.5?'ju':'sa',fade=Math.min(1,Math.min(ph%.5,.5-ph%.5)*12);c.globalAlpha=fade;
  if(show==='ju'){S.body(c,'ju',cx,cy,95,t,Math.PI*.95,{per:6});[[5.9,1.77,'io'],[9.4,3.55,'eu'],[15,7.15,'ga'],[26.4,16.69,'ca']].forEach(function(m,i){var th=t*.35/m[1]*6.2832+i*2,x=cx+m[0]*95*.32*Math.cos(th);if(Math.sin(th)<0&&Math.abs(x-cx)<95)return;S.body(c,m[2],x,cy+Math.sin(th)*3,6,t,Math.PI)})}
  else S.body(c,'sa',cx,cy,90,t,Math.PI*.95,{tilt:-.15,per:6});c.globalAlpha=1;
  var g=c.createRadialGradient(cx,cy,R*.75,cx,cy,R);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.85)');c.fillStyle=g;c.fillRect(cx-R,cy-R,2*R,2*R);c.restore();
  c.strokeStyle='#3a3a3c';c.lineWidth=26;c.beginPath();c.arc(cx,cy,R*(.6+.4*u)+13,0,6.2832);c.stroke();c.strokeStyle='#636366';c.lineWidth=3;c.beginPath();c.arc(cx,cy,R*(.6+.4*u)+26,0,6.2832);c.stroke()})}catch(e){console.warn(e)}

try{
/* 2. 가상 망원경 */
(function(){var cv=$('#scopeCv');if(!cv)return;var S=window.SA,tg='moon',zi=2,F=25,day=1,MAG=[0,50,100,200,300];
  var JM=[[5.9,1.77,'io',.5],[9.4,3.55,'eu',2.1],[15,7.15,'ga',3.9],[26.4,16.69,'ca',.9]];
  var NOTE={moon:'반달일 때 밝은 곳과 어두운 곳의 <b>경계</b>에서 운석 구덩이가 그림자 때문에 입체적으로 보여요. 배율을 높이면 달의 일부만 보여요.',
    ju:'<b>가로 줄무늬</b>가 보이고, 옆에 작은 점들이 일렬로 보여요(배율 50배면 4개 모두). 「다음 날 밤 관측」을 눌러 점들이 어떻게 움직이는지 보세요.',sa:'공 모양 몸체를 둘러싼 <b>고리</b>가 뚜렷하게 보여요. 줄무늬도 희미하게 보여요.'};
  /* 부드러운 배율·초점: 물체 그림은 대상(·날짜)이 바뀔 때만 한 번 그려 두고, 매 순간은 그 그림을 확대·축소만 함
     초점 흐림은 작은 캔버스에 줄여 그렸다가 다시 키워서 만듦(가볍고 부드러움) */
  var mt=100,mc=100,Ft=25,Fc=25,BASE={},STAR=document.createElement('canvas'),TMP=document.createElement('canvas'),MASK=document.createElement('canvas'),lastKey='',moving=true;
  function m2v(m){return Math.log(m/50)/Math.log(6)*1000}function v2m(v){return 50*Math.pow(6,v/1000)}
  function base(t){var d=cv.width/900,key=tg+'|'+d+(tg==='moon'?'|'+S.ver.moon:'');if(BASE.key===key)return BASE;var B=document.createElement('canvas'),bm,r,c;
    if(tg==='moon'){bm=150;r=3*bm;B.width=B.height=Math.ceil((2*r+20)*d);c=B.getContext('2d');c.setTransform(d,0,0,d,0,0);S.moon(c,r+10,r+10,r,Math.PI/2)}
    else{bm=300;var k=3,s=bm/100,R0=tg==='ju'?7.5*s*k:3*s*k*.9,half=tg==='ju'?R0*1.15:R0*2.6;B.width=B.height=Math.ceil(2*half*d);c=B.getContext('2d');c.setTransform(d,0,0,d,0,0);
      if(tg==='ju')S.body(c,'ju',half,half,R0,t,Math.PI*.92,{per:6});else S.body(c,'sa',half,half,R0,t,Math.PI*.92,{tilt:-.12,per:6});r=half}
    BASE={key:key,cv:B,bm:bm,half:B.width/d/2};return BASE}
  function stars(t){var d=cv.width/900;if(STAR.dataset.k===tg+d)return;STAR.width=cv.width;STAR.height=cv.height;STAR.dataset.k=tg+d;var c=STAR.getContext('2d');c.setTransform(d,0,0,d,0,0);c.fillStyle='#04060b';c.fillRect(0,0,900,660);S.stars(c,900,660,t,tg==='moon'?40:60,tg==='moon'?31:32,0)}
  window.addEventListener('sa-img',function(){BASE={};lastKey='';A.draw()});
  var A=anim('sc-scope',cv,900,660,function(c,t,dt){var cx=450,cy=330,R=300;dt=dt||.016;
    var e=Math.min(1,dt*9);mc+=(mt-mc)*e;Fc+=(Ft-Fc)*e;var settled=Math.abs(mt-mc)<.3&&Math.abs(Ft-Fc)<.05;if(settled){mc=mt;Fc=Ft}
    var key=tg+'|'+mc.toFixed(2)+'|'+Fc.toFixed(2)+'|'+day+'|'+cv.width;if(key===lastKey)return;lastKey=key;
    var d=cv.width/900,B=base(t);stars(t);var blur=Math.abs(Fc-70)/7,q=1/(1+blur*.55);
    if(TMP.width!==cv.width){TMP.width=cv.width;TMP.height=cv.height}var x2=TMP.getContext('2d'),tw=cv.width*q,th=cv.height*q;x2.setTransform(d*q,0,0,d*q,0,0);x2.imageSmoothingEnabled=true;
    x2.drawImage(STAR,0,0,900,660);var sc=mc/B.bm,hw=B.half*sc;x2.drawImage(B.cv,cx-hw,cy-hw,2*hw,2*hw);
    if(tg==='ju'){var r=7.5*(mc/100)*3;JM.forEach(function(q2){var th2=6.2832*day/q2[1]+q2[3],x=cx+q2[0]*r*Math.sin(th2),z=Math.cos(th2);if(z<0&&Math.abs(x-cx)<r)return;if(x<cx-R-10||x>cx+R+10)return;S.body(x2,q2[2],x,cy,Math.max(2.2,r*.035*3),t,Math.PI*.9)})}
    c.setTransform(1,0,0,1,0,0);c.imageSmoothingEnabled=true;c.drawImage(TMP,0,0,tw,th,0,0,cv.width,cv.height);c.setTransform(d,0,0,d,0,0);
    if(MASK.width!==cv.width){MASK.width=cv.width;MASK.height=cv.height;var mk=MASK.getContext('2d');mk.setTransform(d,0,0,d,0,0);mk.fillStyle='#000';mk.fillRect(0,0,900,660);mk.globalCompositeOperation='destination-out';mk.beginPath();mk.arc(cx,cy,R,0,6.2832);mk.fill();mk.globalCompositeOperation='source-over';
      var g=mk.createRadialGradient(cx,cy,R*.82,cx,cy,R);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.9)');mk.fillStyle=g;mk.beginPath();mk.arc(cx,cy,R,0,6.2832);mk.fill();mk.strokeStyle='#2c2c2e';mk.lineWidth=22;mk.beginPath();mk.arc(cx,cy,R+11,0,6.2832);mk.stroke()}
    c.setTransform(1,0,0,1,0,0);c.drawImage(MASK,0,0);c.setTransform(d,0,0,d,0,0);
    ctx_t(c,'배율 '+Math.round(mc/10)*10+'배',20,36,'#a1a1a6',22);if(tg!=='moon')ctx_t(c,'행성은 보기 쉽게 약 3배 크게 그렸어요',880,644,'#8e8e93',18,'right')});
  function set(){$('#scopeZo').textContent=Math.round(mt/10)*10+'배';var b=Math.abs(Ft-70);$('#scopeFo').textContent=b<6?'또렷':b<20?'조금 흐림':'흐림';$('#scopeDay').style.display=tg==='ju'?'block':'none';$('#scopeNote').innerHTML=NOTE[tg];$('#scopeD').textContent=day+'일째';lastKey=''}
  $$('#scopeT .btn').forEach(function(b){b.addEventListener('click',function(){tg=b.dataset.tg;$$('#scopeT .btn').forEach(function(x){x.classList.toggle('sel',x===b)});pop();set()})});
  $('#scopeZ').addEventListener('input',function(){mt=v2m(+this.value);set()});$('#scopeF').addEventListener('input',function(){Ft=+this.value;set()});
  $('#scopeNext').addEventListener('click',function(){day++;pop();set()});$('#scopeZ').value=Math.round(m2v(100));set();
})();
}catch(e){console.warn(e)}

try{
/* 2. 그래프로 비교 · 두 무리로 나누기 */
(function(){var cv=$('#grCv');if(!cv)return;var S=window.SA,tab='r',split=0,tgt=0,hv=PL.map(function(){return 0});
  var V={r:[.38,.95,1,.53,11.21,9.45,4.01,3.88],m:[.055,.815,1,.107,317.8,95.2,14.5,17.1],n:[0,0,1,2,97,274,29,16],ring:[0,0,0,0,1,1,1,1]};
  var LAB={r:'반지름 (지구 = 1)',m:'질량 (지구 = 1)',n:'위성 수 (2025년까지 확인된 수 · 더 늘어날 수 있어요)',ring:'고리가 있나요?'};
  var A=anim('sc-graph',cv,1680,580,function(c,t,dt){var W=1680,H=580,base=470,top=60;c.clearRect(0,0,W,H);c.fillStyle='#0b0b0d';c.fillRect(0,0,W,H);
    split+=(tgt-split)*Math.min(1,dt*4);var vals=V[tab],mx=Math.max.apply(null,vals);
    if(split>.02){c.globalAlpha=split;c.fillStyle='rgba(48,209,88,.12)';c.beginPath();c.roundRect(20,20,700,540,24);c.fill();c.fillStyle='rgba(255,159,10,.12)';c.beginPath();c.roundRect(780,20,880,540,24);c.fill();
      ctx_t(c,'지구형 행성 · 작고 가벼움 · 암석',40,52,'#30D158',26,'left',700);ctx_t(c,'목성형 행성 · 크고 무거움 · 기체',800,52,'#FF9F0A',26,'left',700);c.globalAlpha=1}
    else ctx_t(c,LAB[tab],30,44,'#a1a1a6',24);
    PL.forEach(function(p,i){var x0=120+i*205,x1=i<4?110+i*165:870+(i-4)*205,x=x0+(x1-x0)*split,v=vals[i];hv[i]+=(v/mx-hv[i])*Math.min(1,dt*5);
      if(tab==='ring'){S.body(c,p.k,x,base-130,40,t,Math.PI,{tilt:-.3});ctx_t(c,v?'고리 있음':'고리 없음',x,base-50,v?'#FFD60A':'#8e8e93',26,'center',700)}
      else{var h=Math.max(1.5,hv[i]*(base-top-70)),g=c.createLinearGradient(0,base-h,0,base);g.addColorStop(0,i<4?'#5fd38a':'#ffb340');g.addColorStop(1,i<4?'#1f7a43':'#a35a00');c.fillStyle=g;c.fillRect(x-36,base-h,72,h);
        ctx_t(c,(v<1&&v>0?v.toFixed(v<.1?3:2):v>=100?Math.round(v):v)+'',x,base-h-12,'#f5f5f7',26,'center',700)}
      S.body(c,p.k,x,base+36,16,t,Math.PI,{tilt:-.3,noRing:tab==='ring'?0:0});ctx_t(c,p.n,x,base+82,'#e5e5ea',24,'center',600)});
    c.strokeStyle='#48484a';c.lineWidth=2;c.beginPath();c.moveTo(20,base);c.lineTo(W-20,base);c.stroke()});
  $$('#grTab .btn').forEach(function(b){b.addEventListener('click',function(){tab=b.dataset.g;$$('#grTab .btn').forEach(function(x){x.classList.toggle('sel',x===b)});hv=hv.map(function(){return 0});pop()})});
  $('#grSplit').addEventListener('click',function(){tgt=tgt?0:1;this.textContent=tgt?'원래대로':'두 무리로 나누기';pop()});
})();
}catch(e){console.warn(e)}

try{
/* 2. 탐사선을 내려 보내면 (단면 모션) */
(function(){var cv=$('#inCv');if(!cv)return;var S=window.SA,t0=0,W=1680,H=640;
  var A=anim('sc-inside',cv,W,H,function(c,t){var u=t-t0;c.clearRect(0,0,W,H);c.fillStyle='#000';c.fillRect(0,0,W,H);S.stars(c,W,H,t,120,41,0);
    /* 왼쪽: 지구형(화성) 단면 · 큰 공의 윗부분 */
    var lx=420,R=900,ly=330+R;c.save();c.beginPath();c.rect(20,0,800,H);c.clip();
    [[R,'#b5532f'],[R-60,'#7a3a22'],[R-260,'#c4672b'],[R-560,'#e8a23c']].forEach(function(q){c.fillStyle=q[1];c.beginPath();c.arc(lx,ly,q[0],0,6.2832);c.fill()});
    var g=c.createLinearGradient(0,330,0,H);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.35)');c.fillStyle=g;c.fillRect(20,330,800,H-330);
    ctx_t(c,'지각 (암석)',600,380,'#fff',22,'left',700);ctx_t(c,'맨틀 (암석)',600,470,'#ffd8c4',22,'left',700);ctx_t(c,'핵 (철)',600,600,'#fff',22,'left',700);
    /* 착륙선: 낙하산 → 역추진 → 착지 */
    var land=330-R+Math.sqrt(R*R-0)-2,py=Math.min(land-18,60+u*90),done=py>=land-18;
    if(!done&&py<land-140){c.strokeStyle='#ddd';c.lineWidth=1.5;c.fillStyle='#f2f2f2';c.beginPath();c.arc(lx,py-70,46,Math.PI,0);c.fill();c.beginPath();c.moveTo(lx-46,py-70);c.lineTo(lx-12,py-6);c.moveTo(lx+46,py-70);c.lineTo(lx+12,py-6);c.stroke()}
    else if(!done){c.fillStyle='rgba(255,180,80,.8)';c.beginPath();c.moveTo(lx-10,py+16);c.lineTo(lx,py+40+Math.random()*12);c.lineTo(lx+10,py+16);c.fill()}
    c.fillStyle='#d8d8dc';c.fillRect(lx-18,py-10,36,22);c.strokeStyle='#d8d8dc';c.lineWidth=3;c.beginPath();c.moveTo(lx-14,py+12);c.lineTo(lx-26,py+20);c.moveTo(lx+14,py+12);c.lineTo(lx+26,py+20);c.stroke();
    if(done){var k=Math.min(1,(u-(land-78)/90)*1.5);c.fillStyle='rgba(200,120,80,'+(.5*(1-k))+')';c.beginPath();c.ellipse(lx,land,40+k*80,8+k*10,0,0,6.2832);c.fill();ctx_t(c,'착륙 성공!',lx,250,'#30D158',32,'center',700)}
    c.restore();ctx_t(c,'지구형 행성 (예: 화성)',40,40,'#30D158',28,'left',700);
    /* 오른쪽: 목성형(목성) 단면 */
    var x0=860,rx=1270;c.save();c.beginPath();c.rect(x0,0,W-x0-20,H);c.clip();
    var gg=c.createLinearGradient(0,180,0,H);gg.addColorStop(0,'#e9cfa8');gg.addColorStop(.15,'#c79a6a');gg.addColorStop(.45,'#7a5838');gg.addColorStop(.8,'#3a2614');gg.addColorStop(1,'#1b0f06');c.fillStyle=gg;c.fillRect(x0,180,W,H);
    for(var i=0;i<6;i++){c.fillStyle=i%2?'rgba(255,240,220,.25)':'rgba(150,90,50,.25)';c.beginPath();c.moveTo(x0,190+i*16);for(var s=0;s<=40;s++)c.lineTo(x0+s*20,190+i*16+Math.sin(s*.7+t*1.2+i)*4);c.lineTo(W,250+i*16);c.lineTo(x0,250+i*16);c.fill()}
    ctx_t(c,'구름층',1600,215,'#3a2614',22,'right',700);ctx_t(c,'수소·헬륨 기체 (아래로 갈수록 짙고 뜨거움)',1600,360,'#fbe6c8',22,'right',700);ctx_t(c,'딛고 설 땅이 없어요',1600,560,'#fbe6c8',22,'right',700);
    var qy=60+u*80,lost=qy>540,heat=Math.max(0,Math.min(1,(qy-300)/240));
    if(!lost){if(qy<330){c.strokeStyle='#ddd';c.lineWidth=1.5;c.fillStyle='#f2f2f2';c.beginPath();c.arc(rx,qy-60,40,Math.PI,0);c.fill();c.beginPath();c.moveTo(rx-40,qy-60);c.lineTo(rx-10,qy-6);c.moveTo(rx+40,qy-60);c.lineTo(rx+10,qy-6);c.stroke()}
      c.fillStyle='rgb('+Math.round(216+39*heat)+','+Math.round(216-120*heat)+','+Math.round(220-180*heat)+')';c.beginPath();c.arc(rx,qy,16,0,6.2832);c.fill();if(heat>.3)S.glow(c,rx,qy,30+heat*20,'rgba(255,90,20,'+(heat*.6)+')')}
    else ctx_t(c,'통신 끊김 · 높은 압력과 열로 부서짐',rx,500,'#FF6A3D',28,'center',700);
    c.fillStyle='rgba(0,0,0,.6)';c.beginPath();c.roundRect(x0+20,600-40,250,56,12);c.fill();ctx_t(c,'압력 ×'+Math.round(1+Math.pow(Math.max(0,qy-180)/40,2.2)),x0+40,600-4,'#FFD60A',24,'left',700);
    c.restore();ctx_t(c,'목성형 행성 (예: 목성)',880,40,'#FF9F0A',28,'left',700);
    c.strokeStyle='#3a3a3c';c.lineWidth=3;c.beginPath();c.moveTo(840,20);c.lineTo(840,H-20);c.stroke()});
  $('#inGo').addEventListener('click',function(){t0=A.t;pop()});
  reg('sc-inside',{enter:function(){t0=A.t;A.go()},leave:A.stop});
})();
}catch(e){console.warn(e)}

try{(function(){var sv=$('#qgSvg');if(!sv)return;var s='<rect width="900" height="300" rx="16" fill="#1c1c1e"/>';
  s+='<line x1="120" y1="260" x2="860" y2="260" stroke="#8e8e93" stroke-width="3"/><line x1="120" y1="260" x2="120" y2="24" stroke="#8e8e93" stroke-width="3"/>'+TX(860,292,'반지름 →','#a1a1a6',22,'end')+TX(60,40,'질량','#a1a1a6',22,'middle')+TX(60,66,'↑','#a1a1a6',22,'middle');
  [[160,236],[190,226],[205,222],[175,240]].forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="9" fill="#64D2FF"/>'});
  [[560,150],[600,140],[760,70],[720,96]].forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="12" fill="#64D2FF"/>'});
  s+='<ellipse cx="185" cy="231" rx="70" ry="34" fill="none" stroke="#FFD60A" stroke-width="3" stroke-dasharray="8 6"/>'+TX(185,180,'(가)','#FFD60A',30,'middle',700);
  s+='<ellipse cx="660" cy="112" rx="150" ry="70" fill="none" stroke="#FFD60A" stroke-width="3" stroke-dasharray="8 6"/>'+TX(660,215,'(나)','#FFD60A',30,'middle',700);
  sv.innerHTML=s})()}catch(e){console.warn(e)}

/* ---------- 정리 카드 모션 ---------- */
END=[
 function(c,w,h,t){var S=window.SA;endBg(c,w,h);S.stars(c,w,h,t,40,211,0);[['me',13,'수성'],['ve',30,'금성'],['ea',32,'지구'],['ma',17,'화성']].forEach(function(p,i){var x=62+i*116,y=140;S.body(c,p[0],x,y,p[1],t,Math.PI);ctx_t(c,p[2],x,215,'#fff',20,'center',700)});ctx_t(c,'작고 단단한 암석 표면',w/2,272,'#FF9F0A',20,'center',700)},
 function(c,w,h,t){var S=window.SA;endBg(c,w,h);S.stars(c,w,h,t,40,212,0);[['ju',62,'목성',70],['sa',52,'토성',190],['ur',30,'천왕성',318],['ne',29,'해왕성',410]].forEach(function(p){S.body(c,p[0],p[3],130,p[1],t,Math.PI);ctx_t(c,p[2],p[3],225,'#fff',20,'center',700)});ctx_t(c,'크고 가벼운 기체 행성',w/2,272,'#64D2FF',20,'center',700)},
 function(c,w,h,t){var S=window.SA;endBg(c,w,h);S.stars(c,w,h,t,40,213,0);
   S.body(c,'ea',95,130,34,t,Math.PI);var b=t*.9;S.body(c,'mo',95+Math.cos(b)*70,130+Math.sin(b)*24,9,t,Math.PI);ctx_t(c,'지구형 · 고리 없음',95,250,'#FF9F0A',18,'center',700);ctx_t(c,'위성 0~2개',95,276,'#d1d1d6',18,'center',600);
   var q=window.SA.R(5);for(var i=0;i<22;i++){var r=72+q()*55,a=t*(1.6-r/100)+q()*6.28,x=340+Math.cos(a)*r,y=130+Math.sin(a)*r*.32;if(Math.sin(a)<0)continue;c.fillStyle='#d8d4c8';c.beginPath();c.arc(x,y,2.2,0,6.2832);c.fill()}
   S.body(c,'sa',340,130,40,t,Math.PI);q=window.SA.R(5);for(i=0;i<22;i++){r=72+q()*55;a=t*(1.6-r/100)+q()*6.28;x=340+Math.cos(a)*r;y=130+Math.sin(a)*r*.32;if(Math.sin(a)>=0)continue;c.fillStyle='#d8d4c8';c.beginPath();c.arc(x,y,2.2,0,6.2832);c.fill()}
   ctx_t(c,'목성형 · 고리 있음',340,250,'#64D2FF',18,'center',700);ctx_t(c,'위성 많음',340,276,'#d1d1d6',18,'center',600)}];
