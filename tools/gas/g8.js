
/* ===================== 기체 8차시 : 생활 속 온도와 부피 · 단원 정리 ===================== */

/* 표지 : 떠오르는 열기구 */
animScene('sc-cover',function(ms){var t=ms/1000,y=300-60*Math.sin(t*.5),s='<rect width="640" height="480" rx="18" fill="#1b2a44"/><path d="M0 480 L160 380 L300 430 L460 350 L640 440 V480z" fill="#2c3e50"/>';
  s+='<path d="M320 '+(y-200)+' C190 '+(y-200)+' 190 '+(y-40)+' 290 '+y+' L350 '+y+' C450 '+(y-40)+' 450 '+(y-200)+' 320 '+(y-200)+'z" fill="#FF9F0A"/><path d="M320 '+(y-200)+' C270 '+(y-200)+' 270 '+(y-40)+' 305 '+y+' L335 '+y+' C370 '+(y-40)+' 370 '+(y-200)+' 320 '+(y-200)+'z" fill="#FF453A"/>';
  s+='<line x1="295" y1="'+y+'" x2="300" y2="'+(y+40)+'" stroke="#d1d1d6" stroke-width="2"/><line x1="345" y1="'+y+'" x2="340" y2="'+(y+40)+'" stroke="#d1d1d6" stroke-width="2"/><rect x="298" y="'+(y+40)+'" width="44" height="30" fill="#8b5e34"/>';
  s+='<path d="M314 '+(y+2)+' q6 -'+(20+8*Math.sin(t*9))+' 12 0z" fill="#FFD60A"/>';
  $('#cvSvg').innerHTML=s});


/* 1. 겨울 축구공 : 공을 끌어 교실 ↔ 운동장으로 옮긴다 (공 속 기체는 확대 렌즈로 본다) */
(function(){var gy=470,R0=105,X=230,T=20,P=UP(10),dr=null,sv=$('#cbSvg');
  function geom(){var k=(T+273)/293,sq=Math.max(0,(1-k)*5);return{k:k,rx:R0*(1+.12*sq),ry:R0*(1-.35*sq)}}
  function reset(){X=230;T=20;P=UP(10);dr=null}
  function pent(cx,cy,rx,ry,ux,uy,r,rot){var a=[];for(var i=0;i<5;i++){var t=rot+i*1.2566;a.push((cx+(ux+Math.cos(t)*r)*rx).toFixed(1)+','+(cy+(uy+Math.sin(t)*r)*ry).toFixed(1))}return a.join(' ')}
  dragSvg(sv,{down:function(p){var g=geom();if(Math.hypot((p.x-X)/g.rx,(p.y-(gy-g.ry))/g.ry)<1.15){dr=p.x-X;return true}return false},
    move:function(p){var g=geom();X=cl(p.x-dr,g.rx,860-g.rx)},up:function(){dr=null}});
  $('#cbReset').addEventListener('click',reset);
  animScene('sc-cold',function(ms){var t=ms/1000,Te=20-25*sstep(385,475,X);T+=(Te-T)*.008;var g=geom(),cy=gy-g.ry;upStep(P,.016*Math.pow((T+273)/293,3));
    var s='<defs><linearGradient id="cbR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3626"/><stop offset="1" stop-color="#2b1f17"/></linearGradient><linearGradient id="cbO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2a44"/><stop offset="1" stop-color="#245779"/></linearGradient>'+
      '<radialGradient id="cbB" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d7dbe0"/></radialGradient><clipPath id="cbC"><ellipse cx="'+X.toFixed(1)+'" cy="'+cy.toFixed(1)+'" rx="'+g.rx.toFixed(1)+'" ry="'+g.ry.toFixed(1)+'"/></clipPath></defs>';
    s+='<rect width="860" height="560" rx="20" fill="#111"/><rect x="0" y="0" width="418" height="470" fill="url(#cbR)"/><rect x="442" y="0" width="418" height="470" fill="url(#cbO)"/>';
    s+='<rect x="70" y="70" width="120" height="130" rx="6" fill="#8ecbff" stroke="#e8d9c4" stroke-width="8"/><line x1="130" y1="70" x2="130" y2="200" stroke="#e8d9c4" stroke-width="6"/><line x1="70" y1="135" x2="190" y2="135" stroke="#e8d9c4" stroke-width="6"/>';
    s+='<rect x="0" y="470" width="418" height="30" fill="#8a6a52"/><rect x="442" y="470" width="418" height="30" fill="#e6eef3"/>';
    for(var i=0;i<16;i++){var fx=450+((i*83+t*(14+i%4*6))%404),fy=((i*61+t*(30+i%3*10))%460);s+='<circle cx="'+fx.toFixed(1)+'" cy="'+fy.toFixed(1)+'" r="'+(2+i%3)+'" fill="#fff" opacity=".85"/>'}
    s+='<rect x="418" y="0" width="24" height="112" fill="#1d1d1f"/><rect x="418" y="112" width="24" height="358" fill="#2e3b48" opacity=".55"/>';
    /* 축구공 */
    s+='<ellipse cx="'+X.toFixed(1)+'" cy="'+cy.toFixed(1)+'" rx="'+g.rx.toFixed(1)+'" ry="'+g.ry.toFixed(1)+'" fill="url(#cbB)"/><g clip-path="url(#cbC)">';
    var pr=[[0,-.04,.27,-1.5708]];for(var j=0;j<5;j++){var a=-1.5708+j*1.2566;pr.push([Math.cos(a)*.86,Math.sin(a)*.86-.04,.27,a+3.1416])}
    for(var m=0;m<5;m++){var am=-1.5708+m*1.2566;s+='<line x1="'+(X+Math.cos(am)*.27*g.rx).toFixed(1)+'" y1="'+(cy+(Math.sin(am)*.27-.04)*g.ry).toFixed(1)+'" x2="'+(X+Math.cos(am)*.62*g.rx).toFixed(1)+'" y2="'+(cy+(Math.sin(am)*.62-.04)*g.ry).toFixed(1)+'" stroke="#9aa0a6" stroke-width="3"/>'}
    pr.forEach(function(q){s+='<polygon points="'+pent(X,cy,g.rx,g.ry,q[0],q[1],q[2],q[3])+'" fill="#23272b"/>'});
    s+='</g><ellipse cx="'+X.toFixed(1)+'" cy="'+cy.toFixed(1)+'" rx="'+g.rx.toFixed(1)+'" ry="'+g.ry.toFixed(1)+'" fill="none" stroke="#1d1d1f" stroke-width="5"/><ellipse cx="'+(X-g.rx*.35).toFixed(1)+'" cy="'+(cy-g.ry*.5).toFixed(1)+'" rx="'+(g.rx*.2).toFixed(1)+'" ry="'+(g.ry*.1).toFixed(1)+'" fill="#fff" opacity=".55"/>';
    s+=TX(X,cy+12,'‹ ›','#1d1d1f',44,'middle',700).replace('fill="#1d1d1f"','fill="#1d1d1f" opacity=".4"');
    /* 확대 렌즈 */
    var lx=cl(X,110,750),ly=135,Vv=1-(1-g.k)*2.6;
    s+='<polygon points="'+(lx-52)+','+(ly+68)+' '+(lx+52)+','+(ly+68)+' '+(X+24)+','+(gy-2*g.ry+10).toFixed(1)+' '+(X-24)+','+(gy-2*g.ry+10).toFixed(1)+'" fill="#fff" opacity=".08"/>';
    s+=lens(lx,ly,82,Vv,P,heatCol((T+5)/90),'공 속 기체 (확대)');
    s+='<rect x="0" y="500" width="860" height="60" fill="#17171a"/>'+TX(140,540,'교실 20 °C','#FFB340',26)+TX(430,540,'공 속 기체 '+Math.round(T)+' °C','#f5f5f7',28,'middle',700)+TX(720,540,'운동장 −5 °C','#9fd3ef',26);
    sv.innerHTML=s},reset);
})();

/* 1. 생활 속 예 : 아래 손잡이를 끌어 온도를 바꾼다 (처음에는 변하기 전 모습) */
(function(){var U=0,drg=false;
  function cur(){var p=$('#sc-life2 .pick.sel');return p?p.dataset.pick:''}
  var IDS={tire:'lfTire',snack:'lfSnack',bottle:'lfBottle',egg:'lfEgg'};
  function bindKnob(id){var sv=document.getElementById(id);if(!sv)return;dragSvg(sv,{down:function(p){if(p.y>440){drg=true;U=cl((p.x-160)/600,0,1);return true}return false},move:function(p){U=cl((p.x-160)/600,0,1)},up:function(){drg=false}})}
  Object.keys(IDS).forEach(function(k){bindKnob(IDS[k])});
  function knob(lab0,lab1){return '<rect x="160" y="488" width="600" height="14" rx="7" fill="#d1d1d6"/><rect x="160" y="488" width="'+(600*U).toFixed(1)+'" height="14" rx="7" fill="#1a73e8"/><circle cx="'+(160+600*U).toFixed(1)+'" cy="495" r="26" fill="#fff" stroke="#1a73e8" stroke-width="6"/>'+TX(160,470,lab0,'#6e6e73',24,'start',700)+TX(760,470,lab1,'#6e6e73',24,'end',700)}
  function inner(key,cx,cy,f,box,n,v,u){var S=sg(key,{n:n,r:6,v:v,rel:.06,fs:.6,box:box,f:f});S.f=f;S.v=v;S.step();return '<g transform="translate('+cx+' '+cy+')">'+S.svg(typeof u==='string'?u:heatCol(u))+'</g>'}
  function bag8(cx,cy,k){var w=150*Math.pow(k,.3),h=150*Math.pow(k,.4),b=34*(k-1)*3;return '<path d="M'+(cx-w)+' '+(cy-h)+' Q'+cx+' '+(cy-h-b)+' '+(cx+w)+' '+(cy-h)+' Q'+(cx+w+b*2)+' '+cy+' '+(cx+w)+' '+(cy+h)+' Q'+cx+' '+(cy+h+b)+' '+(cx-w)+' '+(cy+h)+' Q'+(cx-w-b*2)+' '+cy+' '+(cx-w)+' '+(cy-h)+'z" fill="#FFB340" stroke="#C77700" stroke-width="5"/>'}
  animScene('sc-life2',function(ms){var t=ms/1000,k=cur(),s='';
    if(k==='tire'){var T=10+25*U;s='<rect width="920" height="540" fill="'+(U>.5?'#fff1dd':'#e8f3fd')+'"/><circle cx="460" cy="270" r="'+(160+10*U)+'" fill="none" stroke="#2b2b2e" stroke-width="'+(44+10*U)+'"/><circle cx="460" cy="270" r="'+(137+3*U)+'" fill="none" stroke="#9aa0a6" stroke-width="6"/>';
      for(var i=0;i<12;i++){var a=i*.5236;s+='<line x1="460" y1="270" x2="'+(460+Math.cos(a)*134)+'" y2="'+(270+Math.sin(a)*134)+'" stroke="#9aa0a6" stroke-width="3"/>'}
      s+='<circle cx="460" cy="270" r="22" fill="#5f6368"/>'+inner('lfTireP',460,270,(function(){var R=160+10*U,hw=22+5*U-2;return function(x,y){return Math.abs(Math.hypot(x,y)-R)-hw}})(),[-200,-200,200,200],16,1.0+2.4*U,'#9fd3ff')+TX(790,90,T.toFixed(0)+' °C',heatCol(U),44,'middle',700)+knob('선선한 아침','뜨거운 한낮')}
    else if(k==='snack'){var T2=20+22*U,kk=(T2+273)/293;s='<rect width="920" height="540" fill="'+(U>.5?'#fff3d6':'#f4f1ea')+'"/><circle cx="790" cy="100" r="'+(36+16*U)+'" fill="#FFD60A" opacity="'+(.25+.75*U)+'"/>'+bag8(460,260,1+(kk-1)*3)+inner('lfSnackP',460,260,(function(){var kb=1+(kk-1)*3,w=150*Math.pow(kb,.3),hh=150*Math.pow(kb,.4),b=34*(kb-1)*3;return function(x,y){var yy=cl(y,-hh,hh),xx=cl(x,-w,w),fs=Math.max(Math.abs(x)-(w+b*(1-yy*yy/(hh*hh))-2.5),Math.abs(y)-(hh-2.5)),ft=Math.max(Math.abs(x)-(w-2.5),Math.abs(y)-(hh+(b/2)*(1-xx*xx/(w*w))-2.5));return Math.min(fs,ft)}})(),[-200,-200,200,200],12,1.2+2.4*U,U*.8+.1)+'<rect x="300" y="220" width="320" height="60" rx="10" fill="#fff" opacity=".35"/>'+TX(160,100,T2.toFixed(0)+' °C',heatCol(U),44,'start',700)+knob('그늘','뜨거운 햇볕')}
    else if(k==='bottle'){var T3=20-16*U,sq=U*.3;s='<rect width="920" height="540" fill="#e5f1fb"/><rect x="0" y="0" width="920" height="40" fill="#cfe4f5"/>';
      var cx=460,wd=84,dn=wd*sq;s+='<path d="M'+(cx-24)+' 90 h48 v40 C'+(cx+60)+' 150 '+(cx+wd)+' 170 '+(cx+wd-dn*.3)+' 210 C'+(cx+wd-dn)+' 270 '+(cx+wd-dn)+' 330 '+(cx+wd-dn*.3)+' 390 q0 36 -26 36 h-'+(2*(wd-dn*.3)-52)+' q-26 0 -26 -36 C'+(cx-wd+dn)+' 330 '+(cx-wd+dn)+' 270 '+(cx-wd+dn*.3)+' 210 C'+(cx-wd)+' 170 '+(cx-60)+' 150 '+(cx-24)+' 130z" fill="rgba(120,185,255,.28)" stroke="#5f9ed1" stroke-width="5"/><rect x="'+(cx-30)+'" y="68" width="60" height="26" rx="5" fill="#1a73e8"/>'+inner('lfBottleP',460,290,(function(){var h0=wd-dn*.3,tab=bezTab([[[24,90],[24,100],[24,120],[24,130]],[[24,130],[60,150],[wd,170],[h0,210]],[[h0,210],[wd-dn,270],[wd-dn,330],[h0,390]],[[h0,390],[h0,414],[h0-26/3,426],[h0-26,426]]]);return function(x,y){var ya=y+290;return Math.max(Math.abs(x)-(tab(ya)-2.5),ya-423.5,94-ya)}})(),[-95,-195,95,136],11,1.0+2.4*(T3/20),(T3/20)*.4)+TX(790,90,T3.toFixed(0)+' °C',heatCol(.1+.4*(1-U)),44,'middle',700)+knob('실온','냉장고')}
    else if(k==='egg'){var T4=20+80*U,r=24*(1+.35*U);s='<rect width="920" height="540" fill="#fff"/><path d="M200 300 h520 v150 q0 40 -40 40 h-440 q-40 0 -40 -40z" fill="'+(U>.5?'#ffd2c2':'#dcecfa')+'"/><ellipse cx="460" cy="330" rx="104" ry="136" fill="#fbf1e2" stroke="#d7a86e" stroke-width="5"/><ellipse cx="460" cy="'+(226+r*.5)+'" rx="'+(r*1.5)+'" ry="'+r+'" fill="#dfe6ea" stroke="#90a4ae" stroke-width="3"/>';
      if(U>.85)s+='<path d="M430 240 l14 24 -12 18 16 22" fill="none" stroke="#8d6e63" stroke-width="4"/>';
      s+=inner('lfEggP',460,226+r*.5,(function(){var ax=1.5*r-1.5,ay=r-1.5;return function(x,y){return (Math.hypot(x/ax,y/ay)-1)*Math.min(ax,ay)}})(),[-60,-40,60,40],4,1.0+2.4*U,'#1a73e8')+TX(460,196,'공기주머니','#5f6368',24)+TX(790,90,T4.toFixed(0)+' °C',heatCol(U),44,'middle',700)+knob('찬물','끓는 물')}
    var id=IDS[k];if(id)document.getElementById(id).innerHTML=s},function(){U=0});
  $$('#sc-life2 [data-pick]').forEach(function(p){p.addEventListener('click',function(){U=0})});
})();

/* 1. 열기구 원리 : 버너 손잡이를 끌어 불꽃 세기를 바꾼다 */
(function(){var N0=40,T=20,fl=0,P=[],O=[],y=0,sv=$('#habSvg'),cx=330,R=140,gnd=548,lv={x:840,y0:370,y1:540},dr=false;
  var hwT=bezTab([[[0,-R],[1.45*R,-R],[1.15*R,.85*R],[42,1.05*R]]]),HG=SG({n:N0,r:8,v:1.6,rel:.05,fs:.6,box:[-R*1.1,-R,R*1.1,R],f:function(x,y){return Math.max(Math.abs(x)-(hwT(y)-6),y-(1.05*R-6))}});P=HG.p;
  function reset(){HG.p.length=0;HG.set(N0);P=HG.p;O=[];T=20;fl=0;y=0}
  function setF(p){fl=cl(1-(p.y-lv.y0)/(lv.y1-lv.y0),0,1)}
  dragSvg(sv,{down:function(p){if(Math.abs(p.x-lv.x)<50&&p.y>lv.y0-40&&p.y<lv.y1+40){dr=true;setF(p);return true}return false},move:setF,up:function(){dr=false}});
  $('#habReset').addEventListener('click',reset);
  animScene('sc-hab',function(ms){var t=ms/1000;T+=((20+80*fl)-T)*.004;var want=Math.round(N0*293/(T+273));
    HG.v=1.6*Math.sqrt((T+273)/293);HG.step();
    if(P.length>want&&Math.random()<.05){var mi=0;P.forEach(function(q,i){if(q.y>P[mi].y)mi=i});var q=P.splice(mi,1)[0];O.push({x:q.x/R,y:0,o:0})}
    if(P.length<want&&Math.random()<.05){P.push({x:rnd(-.15,.15)*R,y:R*.8,vx:0,vy:-1.6,k:rnd(.8,1.2)})}
    O.forEach(function(q){q.y+=.015;q.o+=.01});O=O.filter(function(q){return q.o<.9});
    var lift=(N0-P.length)/N0,ty=-Math.min(105,lift*1000);y+=(ty-y)*.03;
    var cy=300+y,s='<defs><clipPath id="hbC"><path id="hbP" d=""/></clipPath><linearGradient id="hbS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16243c"/><stop offset="1" stop-color="#1b3555"/></linearGradient></defs>';
    var env='M'+cx+' '+(cy-R)+' C'+(cx-R*1.45)+' '+(cy-R)+' '+(cx-R*1.15)+' '+(cy+R*.85)+' '+(cx-42)+' '+(cy+R*1.05)+' L'+(cx+42)+' '+(cy+R*1.05)+' C'+(cx+R*1.15)+' '+(cy+R*.85)+' '+(cx+R*1.45)+' '+(cy-R)+' '+cx+' '+(cy-R)+'z';
    s+='<rect width="980" height="600" rx="20" fill="url(#hbS)"/><rect y="'+gnd+'" width="980" height="52" fill="#2c3e50"/>';
    s+='<path d="'+env+'" fill="#0f1b2d" stroke="#FF9F0A" stroke-width="12" stroke-linejoin="round"/>';
    for(var gi=-3;gi<=3;gi++)s+='<path d="M'+cx+' '+(cy-R)+' C'+(cx+gi*R*.5)+' '+(cy-R*.3)+' '+(cx+gi*R*.34)+' '+(cy+R*.6)+' '+(cx+gi*13)+' '+(cy+R*1.05)+'" fill="none" stroke="rgba(255,159,10,.22)" stroke-width="3"/>';
    s+='<ellipse cx="'+cx+'" cy="'+(cy+R*1.05)+'" rx="42" ry="7" fill="#050b14" stroke="#FF9F0A" stroke-width="4"/>';
    var col=heatCol((T-20)/80+.25);
    P.forEach(function(q){s+='<circle cx="'+(cx+q.x).toFixed(1)+'" cy="'+(cy+q.y).toFixed(1)+'" r="8" fill="'+col+'"/>'});
    O.forEach(function(q){s+='<circle cx="'+(cx+q.x*R*.5).toFixed(1)+'" cy="'+(cy+R*1.05+q.o*160).toFixed(1)+'" r="8" fill="'+col+'" opacity="'+(1-q.o*1.1).toFixed(2)+'"/>'});
    s+='<line x1="'+(cx-42)+'" y1="'+(cy+R*1.05)+'" x2="'+(cx-36)+'" y2="'+(cy+R*1.05+52)+'" stroke="#d1d1d6" stroke-width="3"/><line x1="'+(cx+42)+'" y1="'+(cy+R*1.05)+'" x2="'+(cx+36)+'" y2="'+(cy+R*1.05+52)+'" stroke="#d1d1d6" stroke-width="3"/>';
    s+='<rect x="'+(cx-44)+'" y="'+(cy+R*1.05+52)+'" width="88" height="54" rx="6" fill="#8b5e34"/><path d="M'+(cx-44)+' '+(cy+R*1.05+70)+' h88" stroke="#6b4423" stroke-width="3"/>';
    if(fl>.03)s+='<path d="M'+(cx-14)+' '+(cy+R*1.05+46)+' q14 -'+((18+50*fl)+8*Math.sin(t*14))+' 28 0z" fill="#FFB340"/><path d="M'+(cx-8)+' '+(cy+R*1.05+46)+' q8 -'+((10+30*fl)+5*Math.sin(t*17))+' 16 0z" fill="#FFF3B0"/>';
    s+='<rect x="700" y="40" width="250" height="200" rx="16" fill="#1d1d1f"/>'+TX(825,85,'풍선 속 공기','#a1a1a6',24)+TX(825,150,T.toFixed(0)+' °C',heatCol((T-20)/80+.25),46,'middle',700)+TX(825,212,'입자 '+P.length+'개','#f5f5f7',34);
    /* 버너 손잡이 */
    s+=TX(lv.x,lv.y0-52,'버너 세기','#a1a1a6',24)+'<rect x="'+(lv.x-9)+'" y="'+lv.y0+'" width="18" height="'+(lv.y1-lv.y0)+'" rx="9" fill="#3a3a3c"/><rect x="'+(lv.x-9)+'" y="'+(lv.y1-(lv.y1-lv.y0)*fl).toFixed(1)+'" width="18" height="'+((lv.y1-lv.y0)*fl).toFixed(1)+'" rx="9" fill="#FF9F0A"/>';
    var ky=lv.y1-(lv.y1-lv.y0)*fl;s+='<rect x="'+(lv.x-34)+'" y="'+(ky-20)+'" width="68" height="40" rx="12" fill="#e5e5ea" stroke="#FF9F0A" stroke-width="5"/><line x1="'+(lv.x-18)+'" y1="'+(ky-6)+'" x2="'+(lv.x+18)+'" y2="'+(ky-6)+'" stroke="#8e8e93" stroke-width="3"/><line x1="'+(lv.x-18)+'" y1="'+(ky+6)+'" x2="'+(lv.x+18)+'" y2="'+(ky+6)+'" stroke="#8e8e93" stroke-width="3"/>';
    sv.innerHTML=s;var pe=document.getElementById('hbP');if(pe)pe.setAttribute('d',env)},function(){reset()});
  reset();
})();

/* 2. 문제 해결 : 물체를 끌어 뜨거운 물 / 얼음물에 넣어 본다 (탁구공 · 포개진 그릇 · 병과 달걀) */
(function(){var sv=$('#svSvg'),K='pp',S={},TB=380,WL=402,HOT=[50,330],ICE=[570,850],G=null;
  function zone(x){return x>HOT[0]&&x<HOT[1]?'hot':x>ICE[0]&&x<ICE[1]?'ice':'air'}
  function envT(z){return z==='hot'?80:z==='ice'?0:20}
  function init(k){K=k;G=null;
    if(k==='pp'){S={x:450,z:'air',Tg:20,D:1,P:UP(10)};var P0=PBall('g8pp',48,12,-.7);P0.D=1;P0.Dm=1}
    else if(k==='bowl')S={x:450,z:'air',Tg:20,L:6,pull:0,out:0,P:UP(8),wig:0};
    else S={bx:430,bz:'air',Tg:20,P:UP(14),ex:520,ey:TB-40,seal:false,nSeal:0,dep:0,sunk:false,pop:0,pv:0,cnt:0}}
  function reset(){init(K)}
  $$('#svSeg [data-k]').forEach(function(b){b.addEventListener('click',function(){$$('#svSeg [data-k]').forEach(function(x){x.classList.toggle('sel',x===b)});init(b.dataset.k);pop()})});
  $('#svReset').addEventListener('click',reset);
  /* 그림 조각 */
  function tub(x0,x1,col,name,ice,t){var w=x1-x0,s='<rect x="'+x0+'" y="'+(TB-10)+'" width="'+w+'" height="150" rx="14" fill="#2b2b2e" stroke="#555" stroke-width="4"/>';return s}
  function water(x0,x1,col,name,hot,t){var w=x1-x0,s='<rect x="'+(x0+6)+'" y="'+WL+'" width="'+(w-12)+'" height="'+(TB+140-WL)+'" rx="10" fill="'+col+'" opacity=".55"/>';
    if(hot){for(var i=0;i<5;i++){var ph=(t*.7+i*.2)%1;s+='<path d="M'+(x0+40+i*55)+' '+(WL-8-ph*40)+' q10 -16 0 -32" stroke="#ffd2c2" stroke-width="4" fill="none" opacity="'+(1-ph).toFixed(2)+'"/>'}}
    else{for(var j=0;j<4;j++)s+='<rect x="'+(x0+30+j*60+Math.sin(t+j)*3)+'" y="'+(WL+8+(j%2)*22)+'" width="38" height="34" rx="6" fill="#e3f4ff" opacity=".8" transform="rotate('+(j*9-14)+' '+(x0+49+j*60)+' '+(WL+25)+')"/>'}
    return s+'<text x="'+(x0+w/2)+'" y="'+(TB+130)+'" fill="#fff" font-size="30" font-weight="700" text-anchor="middle">'+name+'</text>'}
  function pingpong(x,cy,D,Tg){var R=46,s='<defs><radialGradient id="ppG" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e3e6ea"/></radialGradient></defs><path d="';
    for(var i=0;i<=72;i++){var a=i/72*6.2832,d=Math.exp(-Math.pow(((a-.55+3.1416)%6.2832-3.1416)/.5,2)),r=R*(1-D*.42*d);s+=(i?'L':'M')+(x+Math.cos(a)*r).toFixed(1)+' '+(cy+Math.sin(a)*r).toFixed(1)}
    return s+'z" fill="url(#ppG)" stroke="#8e8e93" stroke-width="3"/><circle cx="'+(x-14)+'" cy="'+(cy-12)+'" r="9" fill="#fff" opacity=".6"/>'}
  function bowl(cx,by,w,h,fill,stroke){return '<path d="M'+(cx-w)+' '+(by-h)+' Q'+(cx-w*.85)+' '+by+' '+cx+' '+by+' Q'+(cx+w*.85)+' '+by+' '+(cx+w)+' '+(by-h)+'z" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4"/><ellipse cx="'+cx+'" cy="'+(by-h)+'" rx="'+w+'" ry="9" fill="'+stroke+'" opacity=".35"/>'}
  function bottleP(bx,by){return 'M'+(bx-22)+' '+(by-190)+' h44 v40 C'+(bx+30)+' '+(by-130)+' '+(bx+48)+' '+(by-120)+' '+(bx+48)+' '+(by-96)+' V'+(by-14)+' q0 14 -14 14 h-68 q-14 0 -14 -14 V'+(by-96)+' C'+(bx-48)+' '+(by-120)+' '+(bx-30)+' '+(by-130)+' '+(bx-22)+' '+(by-150)+'z'}
  function eggP(x,y,rot){return '<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+(rot||0)+')"><ellipse rx="34" ry="44" fill="#fbf3df" stroke="#d9c9a3" stroke-width="3"/><ellipse cx="-11" cy="-16" rx="9" ry="14" fill="#fff" opacity=".6"/></g>'}
  /* 끌기 */
  dragSvg(sv,{down:function(p){
      if(K==='pp'){if(Math.hypot(p.x-S.x,p.y-(S.y0||TB-46))<64){G={dx:p.x-S.x,dy:p.y-(S.gy==null?TB-46:S.gy)};S.z='drag';S.gx=S.x;S.gy=p.y-G.dy;return true}}
      else if(K==='bowl'){var top=(S.z==='air'?TB:WL+50)-80-S.L;if(S.out===0&&p.y<top+14&&p.y>top-30&&Math.abs(p.x-S.x)<86){if(S.L>=24){G={m:'in',y0:p.y,p0:S.pull};return true}S.wig=14;return false}
        if(Math.abs(p.x-S.x)<115&&p.y>(S.z==='air'?TB:WL+50)-90&&p.y<(S.z==='air'?TB:WL+50)+10){G={m:'st',dx:p.x-S.x};S.z='drag';S.gx=S.x;S.gy=p.y;return true}}
      else{if(!S.sunk&&!S.pop&&Math.abs(p.x-S.ex)<44&&Math.abs(p.y-S.ey)<54&&S.dep<6){G={m:'egg',dx:p.x-S.ex,dy:p.y-S.ey};if(S.seal){S.seal=false;S.dep=0}return true}
        if(Math.abs(p.x-S.bx)<60&&p.y>(S.bz==='air'?TB:WL+80)-200&&p.y<(S.bz==='air'?TB:WL+80)+10){G={m:'bt',dx:p.x-S.bx};S.bz='drag';S.gx=S.bx;return true}}
      return false},
    move:function(p){if(!G)return;
      if(K==='pp'){S.x=cl(p.x-G.dx,60,840);S.gy=cl(p.y-G.dy,80,TB-46)}
      else if(K==='bowl'){if(G.m==='st'){S.x=cl(p.x-G.dx,120,780);S.gy=p.y}else S.pull=cl(G.p0+(G.y0-p.y),0,150)}
      else if(G.m==='bt'){S.bx=cl(p.x-G.dx,240,830)}else{S.ex=cl(p.x-G.dx,230,850);S.ey=cl(p.y-G.dy,60,TB-40)}},
    up:function(){if(!G)return;var m=G.m;G=null;
      if(K==='pp'){S.z=zone(S.x)}
      else if(K==='bowl'){if(m==='st'){S.z=zone(S.x)}else{if(S.pull>70&&S.L>=24){S.out=1}else S.pull=0}}
      else if(m==='bt'){S.bz=zone(S.bx)}
      else{var mx=S.bx,my=(S.bz==='air'?TB:WL+80)-190;if(Math.abs(S.ex-mx)<46&&Math.abs(S.ey-(my-26))<50&&!S.pop){S.seal=true;S.nSeal=S.P.length;S.ex=mx;S.dep=0}else{S.seal=false;S.pv=0}}}});
  animScene('sc-solve',function(ms){var t=ms/1000,s='<rect width="900" height="600" rx="20" fill="#232326"/><rect x="0" y="'+TB+'" width="900" height="170" fill="#3a332c"/><rect x="0" y="'+(TB-6)+'" width="900" height="8" fill="#5a4b3c"/>';
    s+=tub(HOT[0],HOT[1])+tub(ICE[0],ICE[1]);var front='';
    var lensS='';
    if(K==='pp'){var inb=S.z==='hot'||S.z==='ice';var rest=inb?WL-14:TB-46;
      if(S.z==='drag'){S.x=S.x;var y=S.gy}else{S.gy=rest;y=rest}
      var Te=(S.z==='drag')?20:envT(S.z);S.Tg+=(Te-S.Tg)*.007;var PB=PBall('g8pp',48,12,-.7);PB.upd(S.Tg,false);
      s+='<g>'+PB.draw(S.x,y,S.Tg)+'</g>';
      lensS=TX(450,262,'탁구공 속 기체 '+Math.round(S.Tg)+' °C (입자가 빨라지며 안에서 밀어요)','#f5f5f7',24,'middle',700)}
    else if(K==='bowl'){var base=(S.z==='drag')?S.gy:(S.z==='air'?TB:WL+50);
      var Te2=S.z==='hot'?80:S.z==='ice'?0:20;S.Tg+=(Te2-S.Tg)*.007;S.L=Math.max(S.L,6+(S.Tg>20?40*cl((S.Tg-20)/55,0,1):0));if(S.Tg<20)S.L=Math.max(6,S.L-.3);
      if(S.wig>0){S.wig--}var wx=S.wig>0?Math.sin(S.wig*2.2)*4:0;
      upStep(S.P,.016*Math.pow((S.Tg+273)/293,3));
      var cx=S.x,pl=S.out?S.pull+60:S.pull;
      s+=bowl(cx,base,100,82,'#9fb0ba','#6b7c87');
      s+=bowl(cx+wx,base-S.L-pl*0.0-(S.out?0:0)-(S.out?0:S.pull),88,76,'#eef2f5','#9aa7b0');
      lensS=lens(450,130,82,1+((S.Tg+273)/293-1)*2.6,S.P,heatCol(S.Tg/90+.1),'두 그릇 사이 공기 (확대)')+TX(450,262,'그릇 사이 공기 '+Math.round(S.Tg)+' °C','#f5f5f7',26,'middle',700)}
    else{var bb=(S.bz==='drag')?TB:(S.bz==='air'?TB:WL+80);if(S.bz==='drag')bb=TB;
      var Te3=(S.bz==='hot')?80:(S.bz==='ice')?0:20;S.Tg+=(Te3-S.Tg)*.014;
      var want=Math.round(14*293/(S.Tg+273));
      if(!S.seal&&!S.sunk&&!S.pop||S.dep===0&&!S.seal){ if(S.P.length>want&&Math.random()<.05)S.P.splice(Math.floor(Math.random()*S.P.length),1); if(S.P.length<want&&Math.random()<.05)S.P.push(UPn()) }
      upStep(S.P,.016*Math.pow((S.Tg+273)/293,3));
      var pr=(S.P.length/14)*(S.Tg+273)/293,f=1-pr;
      if(S.seal&&!S.sunk&&!S.pop){ if(f>.02){S.dep+=(f-.02)*40;if(S.dep>=104){S.sunk=true;S.seal=false}} else if(f<-.06){S.pop=1;S.pv=-14;S.seal=false;S.ey=bb-190-26} }
      var by=bb,bx=S.bx;
      s+='<path d="'+bottleP(bx,by)+'" fill="rgba(140,200,255,.22)" stroke="#8ecbff" stroke-width="5"/><rect x="'+(bx-27)+'" y="'+(by-196)+'" width="54" height="10" rx="4" fill="#8ecbff" opacity=".9"/>';
      var ey;
      if(S.sunk){ey=by-34;s+=eggP(bx,ey,0)}
      else if(S.pop){S.pv+=.6;S.ey+=S.pv;if(S.ey>TB-40){S.ey=TB-40;S.pv=0;S.pop=2}if(S.pop===2){S.ex+=(Math.min(850,Math.max(60,bx+130))-S.ex)*.1}else S.ex+=(S.ex>bx?3:-3)*0.5;s+=eggP(S.ex,S.ey,S.pop===1?18:0)}
      else if(S.seal){s+=eggP(bx,by-190-26+S.dep,0)}
      else{if(!G){S.pv+=.8;if(S.ey<TB-40){S.ey=Math.min(TB-40,S.ey+S.pv)}else{S.pv=0;if(zone(S.ex)!=='air')S.ex+=(450-S.ex)*.08}}s+=eggP(S.ex,S.ey,0)}
      lensS=lens(120,120,72,1,S.P,heatCol(S.Tg/90+.1),'병 속 공기 (확대)')+TX(120,228,'병 속 공기 '+Math.round(S.Tg)+' °C','#f5f5f7',24,'middle',700)+(S.seal&&!S.sunk&&!S.pop?TX(230,60,S.dep>2?'병 속 공기가 식어 부피가 줄어요 → 계란이 빨려 들어가요':'계란이 병 입구를 막았어요. 병을 얼음물에 담가 보세요','#FFD60A',24,'start',700):'');
      if(K==='egg'){} }
    /* 물(앞쪽 반투명) */
    front+=water(HOT[0],HOT[1],'#ff8a65','뜨거운 물',true,t)+water(ICE[0],ICE[1],'#64b5f6','얼음물',false,t);
    s+=front+lensS+TX(450,556,'물체를 끌어서 놓아 보세요','#8e8e93',24)+'<text x="450" y="586" fill="#6e6e73" font-size="20" text-anchor="middle" font-weight="600">※ 변화가 잘 보이게 조금 과장해서 그렸어요</text>';
    sv.innerHTML=s},function(){init(K)});
  init('pp');
})();


/* 3. 단원 정리 그림 : 보일 · 샤를 */
function LC(b){return cylSvg(b,'v',{c:'#8e8e93',fill:'#fff',ext:0})}
(function(){var a=Gas({b:[60,140,360,340],n:12,v:3,r:9}),b=Gas({b:[460,240,610,340],n:12,v:3,r:9}),c=Gas({b:[60,240,210,340],n:12,v:1.6,r:9}),d=Gas({b:[460,140,760,340],n:12,v:3.4,r:9});
  animScene('sc-unit',function(){[a,b,c,d].forEach(function(g){g.step()});
    var s=LC([60,100,360,340])+a.svg('#1a73e8',false)+pistonSvg([60,100,360,340],'v',140,{rod:30,hw:180})+LC([460,100,610,340])+b.svg('#1a73e8',false)+pistonSvg([460,100,610,340],'v',240,{rod:30,hw:100})+AR(390,240,440,240,'#d93025',8)+TX(415,210,'압력 ↑','#d93025',24)+TX(410,60,'보일 법칙 · 온도 일정','#1d1d1f',30)+TX(210,385,'처음','#6e6e73',22)+TX(535,385,'압력 ↑','#6e6e73',22);
    $('#unSvg').innerHTML=s;
    var s2=LC([60,100,210,340])+c.svg('#64D2FF',false)+pistonSvg([60,100,210,340],'v',240,{rod:30,hw:100})+LC([460,100,760,340])+d.svg('#FF6A3D',false)+pistonSvg([460,100,760,340],'v',140,{rod:30,hw:180})+AR(250,240,420,240,'#d93025',8)+TX(335,210,'온도 ↑','#d93025',24)+TX(410,60,'샤를 법칙 · 압력 일정','#1d1d1f',30)+TX(135,385,'처음','#6e6e73',22)+TX(610,385,'온도 ↑','#6e6e73',22);
    $('#unSvg2').innerHTML=s2})})();

/* 정리 카드 모션 */
endScene([
  function(t){/* 온도 ↑ → 부피 ↑ : 데워진 공기로 떠오르는 열기구 */
    var u=ewave(t,8),y=190-60*u,s='<rect width="460" height="250" fill="#1b2a44"/><rect y="225" width="460" height="25" fill="#2c3e50"/>';
    s+='<path d="M230 '+(y-110)+' C150 '+(y-110)+' 150 '+(y-20)+' 212 '+y+' L248 '+y+' C310 '+(y-20)+' 310 '+(y-110)+' 230 '+(y-110)+'z" fill="#FF9F0A"/><rect x="218" y="'+(y+22)+'" width="24" height="18" fill="#8b5e34"/>';
    s+='<line x1="214" y1="'+y+'" x2="220" y2="'+(y+22)+'" stroke="#d1d1d6"/><line x1="246" y1="'+y+'" x2="240" y2="'+(y+22)+'" stroke="#d1d1d6"/><path d="M224 '+(y+2)+' q6 -'+(14+6*Math.sin(t*9))+' 12 0z" fill="#FFD60A"/>';
    return s+ET(380,60,'공기를 데우면','#cfeaf7',17)+ET(380,84,'떠올라요','#FFD60A',19)},
  function(t){/* 온도 ↓ → 부피 ↓ : 냉장고 속 페트병 */
    var u=ewave(t,8),sq=1-.2*u,s='<rect width="460" height="250" fill="#0f2a3d"/>';
    s+='<g transform="translate(230 0) scale('+sq+' 1) translate(-230 0)"><path d="M210 40 h40 v24 q40 14 40 54 v100 q0 12 -12 12 h-96 q-12 0 -12 -12 v-100 q0 -40 40 -54z" fill="rgba(100,180,255,.25)" stroke="#5f9ed1" stroke-width="4"/></g><rect x="210" y="28" width="40" height="16" rx="3" fill="#1a73e8"/>';
    var T=20-16*u,w60=60*sq,hwf=function(y){return (y<64?20:y<118?20+(y-64)/54*(w60-20):w60)-2},pf=function(x,y){return Math.max(Math.abs(x)-hwf(y),y-228,46-y)};s+='<g transform="translate(230 0)">'+(function(){var S=sg('g8pet',{n:10,r:4.2,v:1.5,rel:.06,fs:.5,box:[-40,70,40,224],f:pf});S.f=pf;S.v=.9+1.9*(T/20);S.step();return S.svg(heatCol(.1+.3*(T/20)))})()+'</g>';return s+ET(380,110,T.toFixed(0)+' °C',T<10?'#64D2FF':'#f5f5f7',24)+ET(380,140,'부피 ↓','#FFD60A',19)},
  function(t){/* 단원 정리 : 압력 ↑ → 부피 ↓ (보일) · 온도 ↑ → 부피 ↑ (샤를) */
    var u=ewave(t,6),s='',B1=[40,40,190,200],B2=[270,40,420,200],t1=90+70*u,t2=140-70*u,
        g1=cg('g8a',{b:[40,90,190,200],n:8,v:2.2,r:6,rel:.012,fs:.45}),g2=cg('g8b',{b:[270,140,420,200],n:8,v:1.6,r:6,rel:.03});
    g1.b=[40,t1,190,200];g1.step();g2.b=[270,t2,420,200];g2.v=1.5+1.7*u;g2.step();
    s+=cylSvg(B1,'v',{ext:0})+g1.svg('#64D2FF',true)+pistonSvg(B1,'v',t1,{rod:26,hw:100})+ET(115,226,'보일 : 압력 ↑ 부피 ↓','#64D2FF',15);
    s+=cylSvg(B2,'v',{ext:0})+g2.svg(tcol(100*u),false)+pistonSvg(B2,'v',t2,{rod:26,hw:100})+ET(345,226,'샤를 : 온도 ↑ 부피 ↑','#FF8A80',15);
    return s}
]);
