/* ============================================================
   전기 5차시 공통 도구 (4차시와 같은 규칙)
   ============================================================ */
function hi2(cv,w,h){var d=Math.min(2,(window.devicePixelRatio||1))*1.25;cv.width=Math.round(w*d);cv.height=Math.round(h*d);cv.style.width=w+'px';cv.style.height=h+'px';var c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return c}
function cl(v,a,b){return v<a?a:v>b?b:v}
function sm(u){u=cl(u,0,1);return u*u*(3-2*u)}
function ph(t,a,b){return sm((t-a)/(b-a))}
function toCv(cv,e,W,H){var r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
function txt2(c,s,x,y,col,px,al,wt){c.fillStyle=col;c.font=(wt||700)+' '+px+'px Pretendard Variable, Pretendard, system-ui, sans-serif';c.textAlign=al||'center';c.textBaseline='alphabetic';c.fillText(s,x,y)}
function bgFig(c,W,H){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c1824');g.addColorStop(1,'#09111a');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.strokeStyle='rgba(255,255,255,.028)';c.lineWidth=1;
  for(var i=0;i<Math.ceil(H/96)+1;i++){c.beginPath();c.moveTo(0,70+i*96);c.lineTo(W,70+i*96);c.stroke()}
  for(var j=0;j<Math.ceil(W/96)+1;j++){c.beginPath();c.moveTo(40+j*96,0);c.lineTo(40+j*96,H);c.stroke()}
}
function stepOf(sc){var m=0;$$('[data-s].on',sc).forEach(function(e){m=Math.max(m,+e.dataset.s||0)});return m}
function figLoop(id,cv,W,H,draw,hooks){
  var c=hi2(cv,W,H),rf=0,run=false,lt=0,t0=0;
  function tick(ts){if(!run)return;if(!lt){lt=ts;t0=ts}var dt=Math.min(.05,(ts-lt)/1000);lt=ts;draw(c,dt,(ts-t0)/1000);rf=requestAnimationFrame(tick)}
  function go(){if(run)return;run=true;lt=0;rf=requestAnimationFrame(tick)}
  function stop(){run=false;cancelAnimationFrame(rf)}
  var o={enter:function(){if(hooks&&hooks.enter)hooks.enter();go()},leave:stop};
  if(hooks&&hooks.step)o.step=hooks.step;
  if(id)reg(id,o);
  return {c:c,go:go,stop:stop};
}
function arr2(c,x1,y1,x2,y2,col,w){
  w=w||6;var L=Math.hypot(x2-x1,y2-y1);if(L<3)return;
  var ux=(x2-x1)/L,uy=(y2-y1)/L,h=Math.min(L*.5,Math.max(11,w*2.4)),hw=h*.52,bx=x2-ux*h,by=y2-uy*h;
  c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(bx,by);c.stroke();
  c.fillStyle=col;c.beginPath();c.moveTo(x2,y2);c.lineTo(bx-uy*hw,by+ux*hw);c.lineTo(bx+uy*hw,by-ux*hw);c.fill();
}
function pill(c,s,x,y,col,px,fillc){
  c.font='700 '+px+'px Pretendard Variable, Pretendard, system-ui, sans-serif';var w=c.measureText(s).width+28,hh=px*1.6;
  c.beginPath();c.roundRect(x-w/2,y-hh*.72,w,hh,hh/2);c.fillStyle=fillc||'rgba(12,16,24,.86)';c.fill();
  c.strokeStyle=col;c.globalAlpha*=.7;c.lineWidth=2;c.stroke();c.globalAlpha/=.7;txt2(c,s,x,y,col,px);
}

/* ============================================================
   전기 5차시 「옴의 법칙」 · 장면 그림과 시뮬레이션
   약속: 원자(+)는 제자리에서 떨기만 한다 · 움직이는 것은 전자(−)뿐 · 전류 I = V ÷ R
         저항은 물질과 모양으로 정해지는 값 (전압을 바꿔도 변하지 않는다)
         전지·전구·저항기 안에는 전자와 원자핵을 그리지 않는다 · 전자의 이동은 눈에 보이게 크게·빠르게 그렸다
   ============================================================ */
var GRN='#30D158',YEL='#FFD60A',PNK='#FF6FA8',GRY='#C9D3DE',CYN='#64D2FF',AMP='#7CFFB2';

/* ---------- 스피커 그림 (로컬 1120×760) · amp 0~1 = 전류의 세기 ---------- */
function speakerFig(c,t,amp,ox,oy,sc){
  c.save();c.translate(ox,oy);c.scale(sc||1,sc||1);
  var d=Math.sin(t*6.2832*5)*amp*16;          // 진동판이 앞뒤로 떨리는 정도
  /* 상자 */
  var g=c.createLinearGradient(0,-170,0,170);g.addColorStop(0,'#2b3a4c');g.addColorStop(1,'#1c2836');
  c.beginPath();c.roundRect(-150,-170,190,340,22);c.fillStyle=g;c.fill();c.strokeStyle='rgba(190,215,240,.55)';c.lineWidth=4;c.stroke();
  /* 소리 파동 */
  for(var k=0;k<5;k++){
    var r=((t*130+k*76)%380)+30,a=(1-r/410)*(.15+.75*amp);
    c.beginPath();c.arc(40,0,r,-.5,.5);c.strokeStyle='rgba(124,255,178,'+Math.max(0,a)+')';c.lineWidth=3+7*amp;c.lineCap='round';c.stroke();
  }
  /* 진동판 (옆에서 본 모양) */
  c.beginPath();c.moveTo(-40,-120);c.lineTo(40+d,-70);c.lineTo(40+d,70);c.lineTo(-40,120);c.closePath();
  var cg=c.createLinearGradient(-40,0,40,0);cg.addColorStop(0,'#46566a');cg.addColorStop(1,'#8aa0b8');c.fillStyle=cg;c.fill();c.strokeStyle='rgba(220,232,245,.7)';c.lineWidth=3;c.stroke();
  c.beginPath();c.ellipse(40+d,0,16,70,0,0,6.2832);c.fillStyle='#202c3a';c.fill();c.strokeStyle='rgba(220,232,245,.6)';c.lineWidth=3;c.stroke();
  c.restore();
}
try{
(function(){
  var cv=$('#soundCv');if(!cv)return;
  var W=1120,H=760;
  figLoop('sc-sound',cv,W,H,function(c,dt,t){
    var a=.5+.5*Math.sin(t*.8-1.2),amp=.12+.88*a;
    bgFig(c,W,H);
    speakerFig(c,t,amp,260,330,1.15);
    /* 전류의 세기 막대 (파동과 겹치지 않게 아래쪽) */
    txt2(c,'스피커에 흐르는 전류의 세기',130,640,'#cfd8e2',28,'left');
    c.fillStyle='rgba(255,255,255,.08)';c.beginPath();c.roundRect(130,662,600,40,14);c.fill();
    c.fillStyle=AMP;c.beginPath();c.roundRect(130,662,Math.max(16,600*amp),40,14);c.fill();
    pill(c,amp<.4?'작은 소리':amp<.72?'보통 소리':'큰 소리',900,692,amp<.4?CYN:amp<.72?YEL:PNK,30);
    txt2(c,'※ 진동판의 떨림은 눈에 보이게 크게 그렸어요',560,H-16,'rgba(220,228,238,.6)',20);
  });
})();
}catch(e){console.warn(e)}

/* ============================================================
   3. 탐구 · 저항기를 끌어 끼우고 전압을 바꿔 전류 측정 (ohm5-core)
   ============================================================ */
try{
(function(){
  var cv=$('#ohmCv');if(!cv)return;
  var core=EEOhm5.createLab(),W=core.W,H=core.H,msg=$('#ohmMsg'),log=$('#ohmLog'),sc=$('#sc-ohm'),rows={},drag=false,lastR=null;
  cv.style.touchAction='none';
  var COLS=EEOhm5.RCOL;
  function say(s){if(msg.innerHTML!==s)msg.innerHTML=s}
  var pv={5:[],10:[],20:[]};
  function row(r){
    if(rows[r])return rows[r];
    var d=document.createElement('div');d.style.cssText='min-width:0';
    d.innerHTML='<div class="mid" style="font-size:20px;color:'+COLS[r]+'">'+r+' Ω</div><div class="ohmL" style="display:flex;flex-direction:column;gap:4px;margin-top:4px"></div><div class="ohmR mid" style="display:none;margin-top:6px;font-size:17px;line-height:1.35;color:#FFD60A"></div>';
    var idx=[5,10,20].indexOf(r);log.appendChild(d);d.style.order=idx;rows[r]=d;return d;
  }
  function chip(r,V,I){
    pv[r].push([V,I]);
    var s=document.createElement('span');s.className='mid';s.style.cssText='font-size:17px;padding:3px 7px;border-radius:9px;background:rgba(255,255,255,.08);white-space:nowrap';
    s.textContent=V.toFixed(1)+' V → '+I.toFixed(2)+' A';
    var d=row(r);d.querySelector('.ohmL').appendChild(s);
    var rs=pv[r].map(function(q){return q[0]/q[1]}),mn=Math.min.apply(null,rs),mx=Math.max.apply(null,rs);
    d.querySelector('.ohmR').innerHTML='V ÷ I = <b>'+(mx-mn<.05?rs[0].toFixed(1)+' Ω</b><br>모두 같아요':rs.map(function(v){return v.toFixed(1)}).join(', ')+'</b>');
  }
  function reset(){core.reset();log.innerHTML='';rows={};pv={5:[],10:[],20:[]};lastR=null;say('저항기 하나를 끌어다 빈 자리에 끼워 보세요.')}
  figLoop('sc-ohm',cv,W,H,function(c,dt){
    core.step(dt);core.draw(c);
    var show=stepOf(sc)>=2?'inline':'none';
    $$('.ohmR',log).forEach(function(e){if(e.style.display!==show)e.style.display=show});
  },{enter:reset});
  function onMsg(){var i=core.info();if(!i.r)return;say('전압 <b>'+i.V.toFixed(1)+' V</b> · 저항 <b>'+i.r+' Ω</b> · 전류 <b>'+i.I.toFixed(2)+' A</b><br>기록하기를 눌러 그래프에 점을 찍어요.')}
  function dropMsg(){
    var i=core.info();
    if(i.r&&i.r!==lastR){say('<b>'+i.r+' Ω</b> 저항기를 끼웠어요. 노란 손잡이를 끌어 전압을 올려 보세요.')}
    else if(!i.r&&lastR)say('저항기를 뺐어요. 회로가 끊겨 전류가 흐르지 않아요.');
    lastR=i.r;
  }
  cv.addEventListener('pointerdown',function(e){var p=toCv(cv,e,W,H);if(core.down(p.x,p.y)){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}onMsg()}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=toCv(cv,e,W,H);core.move(p.x,p.y);onMsg()});
  function end(){if(!drag)return;drag=false;core.up();dropMsg()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $('#ohmRec').addEventListener('click',function(){
    var i=core.info(),r=core.record();
    if(r==='ok'){chip(i.r,i.V,i.I);say('<b>'+i.r+' Ω</b> · '+i.V.toFixed(1)+' V일 때 '+i.I.toFixed(2)+' A를 기록했어요.')}
    else if(r==='again')say('이미 기록한 전압이에요. 전압을 바꿔 다시 측정해 보세요.');
    else if(r==='noR')say('먼저 저항기를 끌어다 끼워요.');
    else say('전압이 0이면 전류도 0이에요. 전압을 올려 보세요.');
  });
  $('#ohmZero').addEventListener('click',function(){core.zero();say('전압을 0으로 낮췄어요. 저항기를 바꿀 수 있어요.')});
  $('#ohmRe').addEventListener('click',reset);
  window.__ee5={ohm:core};
})();
}catch(e){console.warn(e)}

/* ============================================================
   5. 그래프 읽기 · 직선 끌기
   ============================================================ */
try{
(function(){
  var cv=$('#slopeCv');if(!cv)return;
  var core=EEOhm5.createSlope(),W=core.W,H=core.H,msg=$('#slopeMsg'),drag=false;
  cv.style.touchAction='none';
  function say(s){if(msg.innerHTML!==s)msg.innerHTML=s}
  function tell(){
    var i=core.info();
    if(!i.moved){say('');return}
    if(Math.abs(i.I6-.6)<.03)say('지금은 10 Ω 저항기와 같은 기울기예요.');
    else if(i.R<10)say('직선이 <b>가팔라졌어요</b>. 같은 전압에서 전류가 커졌고, 저항은 <b>'+(Math.round(i.R*10)/10)+' Ω</b>으로 작아졌어요.');
    else say('직선이 <b>완만해졌어요</b>. 같은 전압에서 전류가 작아졌고, 저항은 <b>'+(Math.round(i.R*10)/10)+' Ω</b>으로 커졌어요.');
  }
  figLoop('sc-slope',cv,W,H,function(c,dt){core.step(dt);core.draw(c)},{enter:function(){core.reset();say('')}});
  cv.addEventListener('pointerdown',function(e){var p=toCv(cv,e,W,H);if(core.down(p.x,p.y)){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=toCv(cv,e,W,H);core.move(p.x,p.y);tell()});
  function end(){drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  window.__ee5s=core;
})();
}catch(e){console.warn(e)}

/* ============================================================
   6. 탐구 · 물질을 끌어 끼워 전류 비교
   ============================================================ */
try{
(function(){
  var cv=$('#matCv');if(!cv)return;
  var core=EEOhm5.createMat(),W=core.W,H=core.H,msg=$('#matMsg'),log=$('#matLog'),drag=false,logged={};
  cv.style.touchAction='none';
  function say(s){if(msg.innerHTML!==s)msg.innerHTML=s}
  function bulb(I){return I>=.45?'전구가 밝아요':I>=.15?'전구가 어두워요':I>=.02?'전구가 희미해요':'전구가 켜지지 않아요'}
  function reset(){core.reset();log.innerHTML='';logged={};say('물질 하나를 끌어다 빈 자리에 끼워 보세요.')}
  figLoop('sc-mat',cv,W,H,function(c,dt){core.step(dt);core.draw(c)},{enter:reset});
  function dropMsg(){
    var i=core.info();if(!i.m)return;
    var cur=i.I;
    var last=i.name.charCodeAt(i.name.length-1)-44032,josa=last>=0&&last%28?'을':'를';
    say('<b>'+i.name+'</b>'+josa+' 끼웠어요. 전류 <b>'+cur.toFixed(2)+' A</b> · '+bulb(cur)+'.');
    if(!logged[i.m]){logged[i.m]=1;
      var d=document.createElement('div');d.className='mid';d.style.cssText='font-size:20px;padding:5px 12px;border-radius:10px;background:rgba(255,255,255,.08);display:flex;gap:10px;align-items:baseline';
      d.innerHTML='<b style="min-width:92px">'+i.name+'</b><span style="color:#7CFFB2">'+cur.toFixed(2)+' A</span><span class="mute" style="font-size:18px">'+bulb(cur)+'</span>';
      log.appendChild(d)}
  }
  cv.addEventListener('pointerdown',function(e){var p=toCv(cv,e,W,H);if(core.down(p.x,p.y)){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=toCv(cv,e,W,H);core.move(p.x,p.y)});
  function end(){if(!drag)return;drag=false;core.up();dropMsg()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $('#matRe').addEventListener('click',reset);
  window.__ee5m=core;
})();
}catch(e){console.warn(e)}

/* ============================================================
   7. 도체 · 부도체 · 반도체 나누기 (끌어서 상자에 넣기)
   ============================================================ */
try{
(function(){
  var cv=$('#classCv');if(!cv)return;
  var W=1120,H=760,M=EEOhm5.MATS,msg=$('#classMsg'),drag=null,placed={},flash={},warn=0,warnTxt='',t=0,tt=0;
  cv.style.touchAction='none';
  var ZONES=[{g:'도체',x:30,col:CYN},{g:'반도체',x:400,col:YEL},{g:'부도체',x:770,col:PNK}],ZY=110,ZW=320,ZH=290;
  var TRAY=M.map(function(m,i){return [120+i*176,590]});
  function cur(m){return m.Rm==null?0:3/(5+m.Rm)}
  function say(s){if(msg.innerHTML!==s)msg.innerHTML=s}
  function reset(){placed={};drag=null;flash={};warn=0;say('')}
  function slot(g,k){var z=ZONES.filter(function(q){return q.g===g})[0];return [z.x+60+(k%3)*100,ZY+110+Math.floor(k/3)*110]}
  figLoop('sc-class',cv,W,H,function(c,dt){
    t+=dt;warn=Math.max(0,warn-dt);
    bgFig(c,W,H);
    ZONES.forEach(function(z){
      c.beginPath();c.roundRect(z.x,ZY,ZW,ZH,22);c.fillStyle='rgba(255,255,255,.05)';c.fill();c.strokeStyle=z.col;c.lineWidth=4;c.globalAlpha=.8;c.stroke();c.globalAlpha=1;
      txt2(c,z.g,z.x+ZW/2,ZY+44,z.col,36);
    });
    var cnt={};
    M.forEach(function(m){if(placed[m.id]){cnt[m.grp]=(cnt[m.grp]||0);var p=slot(m.grp,cnt[m.grp]++);
      var f=flash[m.id]||0;if(f>0)flash[m.id]=f-dt*1.5;
      if(f>0){c.beginPath();c.arc(p[0],p[1],52,0,6.2832);c.fillStyle='rgba(48,209,88,'+(.25*f)+')';c.fill()}
      EEOhm5.matIcon(c,m,p[0],p[1]-6,1.2);txt2(c,m.name,p[0],p[1]+38,'#E6EDF5',20,'center',600)}});
    txt2(c,'물질 (끌어서 상자에 넣어요)',560,520,'#9aa7b6',22,'center',600);
    M.forEach(function(m,i){
      if(placed[m.id]||(drag&&drag.id===m.id))return;
      var p=TRAY[i];c.beginPath();c.roundRect(p[0]-70,p[1]-54,140,108,14);c.fillStyle='rgba(255,255,255,.07)';c.fill();
      EEOhm5.matIcon(c,m,p[0],p[1]-16,1.1);txt2(c,m.name,p[0],p[1]+40,'#dfe7f0',22,'center',600)});
    if(drag){var m2=M.filter(function(q){return q.id===drag.id})[0];c.save();c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=16;EEOhm5.matIcon(c,m2,drag.x,drag.y,1.7);c.restore()}
    if(warn>0){c.save();c.globalAlpha=Math.min(1,warn);pill(c,warnTxt,560,468,YEL,24);c.restore()}
    var n=Object.keys(placed).length;
    if(n===M.length)pill(c,'모두 알맞게 나누었어요!',560,60,GRN,30);
    if(window.__cableDraw)window.__cableDraw(dt,tt+=dt);
  },{enter:reset});
  cv.addEventListener('pointerdown',function(e){
    var p=toCv(cv,e,W,H);
    for(var i=0;i<M.length;i++){var q=TRAY[i];if(!placed[M[i].id]&&Math.abs(p.x-q[0])<70&&Math.abs(p.y-q[1])<54){drag={id:M[i].id,x:p.x,y:p.y};e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}return}}
  });
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=toCv(cv,e,W,H);drag.x=p.x;drag.y=p.y});
  function end(){
    if(!drag)return;var d=drag;drag=null;var m=M.filter(function(q){return q.id===d.id})[0];
    var z=ZONES.filter(function(q){return d.x>q.x&&d.x<q.x+ZW&&d.y>ZY&&d.y<ZY+ZH})[0];
    if(!z)return;
    if(z.g===m.grp){placed[m.id]=1;flash[m.id]=1;
      var n=Object.keys(placed).length;say(n===M.length?'모두 알맞게 나누었어요! 전류가 잘 흐르면 도체, 거의 안 흐르면 부도체예요.':'<b>'+m.name+'</b> → '+z.g+' ✓ 맞아요.')}
    else{warnTxt=m.name+': 3 V에서 전류 '+cur(m).toFixed(2)+' A였어요. 다시 생각해 봐요';warn=2.6;say('<b>'+m.name+'</b>은(는) 전류가 얼마나 흘렀는지 떠올려 봐요.')}
  }
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $('#classRe').addEventListener('click',reset);
  window.__ee5c={placed:function(){return Object.keys(placed).length}};
})();
}catch(e){console.warn(e)}

/* ---------- 전선 단면 그림 : 속은 금속(도체), 겉은 고무(부도체) ---------- */
try{
(function(){
  var cv=$('#cableCv');if(!cv)return;
  var W=480,H=180,at=[],el=[];
  var CX0=40,CX1=440,CY0=68,CY1=112;
  for(var i=0;i<10;i++)at.push({x:CX0+22+i*40,y:(CY0+CY1)/2,ph:Math.random()*6});
  for(var k=0;k<9;k++)el.push({x:CX0+Math.random()*(CX1-CX0),y:CY0+12+Math.random()*(CY1-CY0-24)});
  var c=hi2(cv,W,H);
  window.__cableDraw=function(dt,t){
    c.clearRect(0,0,W,H);
    c.beginPath();c.roundRect(20,34,440,108,24);c.fillStyle='rgba(255,111,168,.28)';c.fill();c.strokeStyle='#FF6FA8';c.lineWidth=4;c.stroke();
    var g=c.createLinearGradient(0,CY0,0,CY1);g.addColorStop(0,'#f1c27a');g.addColorStop(1,'#b97b2e');
    c.beginPath();c.roundRect(CX0,CY0,CX1-CX0,CY1-CY0,12);c.fillStyle='#17222f';c.fill();c.beginPath();c.roundRect(CX0,CY0,CX1-CX0,CY1-CY0,12);c.fillStyle='rgba(224,162,74,.35)';c.fill();c.strokeStyle='#E0A24A';c.lineWidth=3;c.stroke();
    at.forEach(function(A){var x=A.x+Math.sin(t*5+A.ph)*1.4,y=A.y+Math.cos(t*4.2+A.ph)*1.4;
      c.beginPath();c.arc(x,y,8,0,6.2832);c.fillStyle='rgba(255,106,61,.26)';c.fill();c.strokeStyle='#FF6A3D';c.lineWidth=2;c.stroke();
      c.lineCap='round';c.lineWidth=2.4;c.beginPath();c.moveTo(x-3.5,y);c.lineTo(x+3.5,y);c.moveTo(x,y-3.5);c.lineTo(x,y+3.5);c.stroke()});
    el.forEach(function(e){e.x+=dt*46;if(e.x>CX1-6)e.x=CX0+6;
      for(var j=0;j<at.length;j++){var dx=e.x-at[j].x,dy=e.y-at[j].y,d=Math.hypot(dx,dy);if(d<17){e.y+=dy>=0?3:-3;e.y=Math.min(CY1-8,Math.max(CY0+8,e.y))}}
      c.beginPath();c.arc(e.x,e.y,5.5,0,6.2832);c.fillStyle='rgba(63,169,255,.38)';c.fill();c.strokeStyle='#3FA9FF';c.lineWidth=2;c.stroke()});
    txt2(c,'금속 (도체) · 전자가 이동해요',240,22,'#E0A24A',20);
    txt2(c,'고무 (부도체) · 전류가 흐르지 못해요',240,170,'#FF6FA8',20);
  };
})();
}catch(e){console.warn(e)}

/* ============================================================
   8. 확인 문제 그림 · 전압-전류 그래프 (점의 이름은 쓰지 않는다)
   ============================================================ */
try{
(function(){
  var sv=$('#qgraph5Svg');if(!sv)return;
  var W=1120,H=300,cv=document.createElement('canvas');
  cv.className=sv.getAttribute('class')||'abs';cv.style.cssText=sv.getAttribute('style')||'';
  sv.parentNode.replaceChild(cv,sv);cv.id='qgraph5Svg';
  figLoop('sc-q-graph5',cv,W,H,function(c){
    c.clearRect(0,0,W,H);
    var gx=190,gy=40,gw=780,gh=180,xm=10,ym=3;
    EEOhm.drawGraph(c,gx,gy,gw,gh,{xmax:xm,ymax:ym,xstep:2,ystep:1,fs:21,series:[{col:CYN,pts:[[0,0],[2,.4],[4,.8],[6,1.2],[8,1.6],[10,2]],nodots:true}]});
    var px=gx+gw*10/xm,py=gy+gh-gh*2/ym;
    c.setLineDash([9,9]);c.strokeStyle='rgba(255,214,10,.85)';c.lineWidth=3;c.beginPath();c.moveTo(px,gy+gh);c.lineTo(px,py);c.lineTo(gx,py);c.stroke();c.setLineDash([]);
    c.beginPath();c.arc(px,py,9,0,6.2832);c.fillStyle='#0c1824';c.fill();c.strokeStyle=CYN;c.lineWidth=4;c.stroke();
  });
})();
}catch(e){console.warn(e)}

/* ============================================================
   9. (도전) 도선의 길이와 굵기
   ============================================================ */
try{
(function(){
  var cv=$('#wireCv');if(!cv)return;
  var core=EEOhm5.createWire(),W=core.W,H=core.H,msg=$('#wireMsg'),drag=false,last=null;
  cv.style.touchAction='none';
  function say(s){if(msg.innerHTML!==s)msg.innerHTML=s}
  figLoop('sc-chal',cv,W,H,function(c,dt){core.step(dt);core.draw(c)},{enter:function(){core.reset();last=null;say('')}});
  function tell(){
    var i=core.info();if(last==null){last=i.R;return}
    if(i.R>last+.01)say('저항이 <b>커졌어요</b> ('+(Math.round(i.R*10)/10)+' Ω). 전류는 <b>작아졌어요</b>.');
    else if(i.R<last-.01)say('저항이 <b>작아졌어요</b> ('+(Math.round(i.R*10)/10)+' Ω). 전류는 <b>커졌어요</b>.');
    last=i.R;
  }
  cv.addEventListener('pointerdown',function(e){var p=toCv(cv,e,W,H);if(core.down(p.x,p.y)){drag=true;last=core.info().R;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=toCv(cv,e,W,H);core.move(p.x,p.y);tell()});
  function end(){drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  window.__ee5w=core;
})();
}catch(e){console.warn(e)}

/* ---------- 표지 모션: 입체 스피커(우퍼 콘 · 트위터) + 음파 빛 ---------- */
function coneUnit(c,x,y,R,d){           // d = 콘이 앞뒤로 움직인 정도(−1~1)
  var TAU=6.2832,g;
  c.save();c.translate(x,y);
  /* 금속 테두리와 나사 */
  g=c.createLinearGradient(-R,-R,R,R);g.addColorStop(0,'#aab8c8');g.addColorStop(.45,'#3b4757');g.addColorStop(1,'#8996a6');
  c.beginPath();c.arc(0,0,R,0,TAU);c.fillStyle=g;c.fill();
  c.beginPath();c.arc(0,0,R*.91,0,TAU);c.fillStyle='#0b1017';c.fill();
  for(var i=0;i<8;i++){var a=i*TAU/8+.39,sx=Math.cos(a)*R*.955,sy=Math.sin(a)*R*.955;
    c.beginPath();c.arc(sx,sy,R*.028,0,TAU);c.fillStyle='#0f151d';c.fill();c.beginPath();c.arc(sx-R*.006,sy-R*.006,R*.016,0,TAU);c.fillStyle='#c9d4e0';c.fill()}
  /* 고무 테두리(서라운드): 둥글게 솟은 도넛 */
  g=c.createRadialGradient(0,0,R*.69,0,0,R*.9);g.addColorStop(0,'#05080c');g.addColorStop(.35,'#27313e');g.addColorStop(.55,'#4a5868');g.addColorStop(.8,'#1b232e');g.addColorStop(1,'#06090d');
  c.beginPath();c.arc(0,0,R*.9,0,TAU);c.fillStyle=g;c.fill();
  /* 콘(진동판): 안쪽으로 깊은 원뿔 · 앞뒤로 떨린다 */
  var k=1+.035*d,cr=R*.71*k;
  g=c.createRadialGradient(R*.1,R*.14,R*.05,0,0,cr);g.addColorStop(0,'#05070b');g.addColorStop(.45,'#1b2634');g.addColorStop(.85,'#3d5066');g.addColorStop(1,'#5b7390');
  c.beginPath();c.arc(0,0,cr,0,TAU);c.fillStyle=g;c.fill();
  g=c.createLinearGradient(-cr,-cr,cr,cr);g.addColorStop(0,'rgba(0,0,0,.45)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(200,230,255,.28)');
  c.beginPath();c.arc(0,0,cr,0,TAU);c.fillStyle=g;c.fill();
  [.9,.76,.6].forEach(function(r){c.beginPath();c.arc(0,0,cr*r,0,TAU);c.strokeStyle='rgba(170,200,235,.16)';c.lineWidth=R*.012;c.stroke()});
  /* 가운데 먼지 덮개(볼록한 반구) */
  var dr=R*.25*(1+.08*d);
  c.beginPath();c.arc(R*.025,R*.035,dr*1.12,0,TAU);c.fillStyle='rgba(0,0,0,.45)';c.fill();
  g=c.createRadialGradient(-dr*.38,-dr*.42,dr*.06,0,0,dr);g.addColorStop(0,'#e6f0fa');g.addColorStop(.18,'#8296ad');g.addColorStop(.62,'#2c3a4c');g.addColorStop(1,'#141c27');
  c.beginPath();c.arc(0,0,dr,0,TAU);c.fillStyle=g;c.fill();
  c.restore();
}
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05090f');g.addColorStop(1,'#0b1624');c.fillStyle=g;c.fillRect(0,0,W,H);
  sparkles(c,W,H,t,40,'#8fd0ff',9);
  var a=.5+.5*Math.sin(t*.7-1.2),amp=.12+.88*a,d=Math.sin(t*6.2832*5)*amp;
  var X=1250,Y=505;
  /* 뒤 빛 */
  g=c.createRadialGradient(X,Y,40,X,Y,620);g.addColorStop(0,'rgba(80,220,190,'+(.10+.16*amp)+')');g.addColorStop(1,'rgba(80,220,190,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 음파: 스피커에서 양옆 바깥으로 퍼져 나가며 옅어진다 */
  c.save();c.lineCap='round';
  for(var k=0;k<5;k++){
    var r=255+((t*150+k*86)%430),fade=Math.max(0,1-(r-255)/430)*Math.min(1,(r-255)/60),al=fade*(.2+.75*amp),sw=Math.min(.6,Math.asin(215/r));
    [0,Math.PI].forEach(function(mid){
      [[26,.12],[13,.28],[5,.95]].forEach(function(p){
        c.beginPath();c.arc(X,Y,r,mid-sw,mid+sw);c.strokeStyle='rgba(124,255,200,'+(al*p[1])+')';c.lineWidth=p[0]*(.55+.6*amp);c.stroke()})});
  }
  c.restore();
  /* 바닥 그림자 */
  c.beginPath();c.ellipse(X+34,724,300,26,0,0,6.2832);c.fillStyle='rgba(0,0,0,.45)';c.fill();
  /* 상자: 옆면 · 윗면 · 앞면 */
  var L=X-220,R=X+200,T=112,B=718,dx=78,dy=-42;
  g=c.createLinearGradient(R,0,R+dx,0);g.addColorStop(0,'#18222f');g.addColorStop(1,'#0c121a');
  c.beginPath();c.moveTo(R-6,T+8);c.lineTo(R+dx,T+dy+20);c.lineTo(R+dx,B+dy);c.lineTo(R-6,B-6);c.closePath();c.fillStyle=g;c.fill();
  g=c.createLinearGradient(0,T+dy,0,T);g.addColorStop(0,'#55677d');g.addColorStop(1,'#33425a');
  c.beginPath();c.moveTo(L+16,T+4);c.lineTo(L+dx+14,T+dy);c.lineTo(R+dx-6,T+dy);c.quadraticCurveTo(R+dx+2,T+dy+6,R+dx,T+dy+22);c.lineTo(R-8,T+8);c.closePath();c.fillStyle=g;c.fill();
  g=c.createLinearGradient(L,T,R,B);g.addColorStop(0,'#3a4a60');g.addColorStop(.5,'#222e3f');g.addColorStop(1,'#151d29');
  c.beginPath();c.roundRect(L,T,R-L,B-T,30);c.fillStyle=g;c.fill();c.strokeStyle='rgba(190,215,240,.55)';c.lineWidth=3;c.stroke();
  c.beginPath();c.roundRect(L+16,T+16,R-L-32,B-T-32,20);c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=4;c.stroke();
  /* 앞면 위쪽의 그릴(작은 구멍) */
  for(var gy=0;gy<3;gy++)for(var gx=0;gx<6;gx++){[L+56+gx*19+(gy%2)*9,R-56-gx*19-(gy%2)*9].forEach(function(px){
    c.beginPath();c.arc(px,T+88+gy*18,5,0,6.2832);c.fillStyle='rgba(0,0,0,.55)';c.fill();c.beginPath();c.arc(px,T+90+gy*18,4,0,3.1416);c.strokeStyle='rgba(190,215,240,.22)';c.lineWidth=1.5;c.stroke()})}
  coneUnit(c,X-10,T+108,66,d*.5);
  coneUnit(c,X-10,Y-4,178,d);
  /* 아래 켜짐 표시등 */
  c.beginPath();c.arc(X-10,B-20,6,0,6.2832);c.fillStyle='#7CFFC8';c.fill();
};

/* ---------- 정리 카드 안의 모션 (496×300) ---------- */
(function(){
  var at=[],el=[];
  function seedC(){at=[];el=[];for(var r=0;r<3;r++)for(var i=0;i<9;i++)at.push({r:r,x:40+i*50,ph:Math.random()*6})}
  seedC();
  function A(c,W,H,t){
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    var T=t%10,V,R;
    if(T<3){V=1+ph(T,.5,2.5);R=1}else if(T<4){V=2;R=1}else if(T<7){V=2;R=1+ph(T,4,6)}else{V=2;R=2}
    var I=V/R;
    txt2(c,'I = V ÷ R',W/2,36,'#E6EDF5',30);
    var bars=[['전압 V',V,YEL,2,260],['저항 R',R,PNK,2,260],['전류 I',I,GRN,2,260]];
    bars.forEach(function(b,i){var y=56+i*62;
      txt2(c,b[0],30,y+28,b[2],20,'left');
      c.fillStyle='rgba(255,255,255,.08)';c.beginPath();c.roundRect(132,y+6,330,34,10);c.fill();
      c.fillStyle=b[2];c.beginPath();c.roundRect(132,y+6,Math.max(10,330*b[1]/2.2),34,10);c.fill()});
    pill(c,T<4?'전압 2배 → 전류 2배':'저항 2배 → 전류 절반',W/2,282,GRN,19);
  }
  function B(c,W,H,t){
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    var T=t%9,V=1+5*ph(T,.4,6.4)*(1-ph(T,8.2,8.8)),I=V/5;
    txt2(c,'저항기 5 Ω에 전압을 바꿔 걸면',W/2,34,'#cfd8e2',20);
    var rows=[['전압 V',V.toFixed(1)+' V',YEL],['전류 I',I.toFixed(2)+' A',GRN],['저항 R = V ÷ I','5.0 Ω',PNK]];
    rows.forEach(function(r,i){var y=54+i*60;
      c.fillStyle='rgba(255,255,255,.07)';c.beginPath();c.roundRect(28,y,440,50,14);c.fill();
      txt2(c,r[0],46,y+33,'#dfe7f0',20,'left');txt2(c,r[1],452,y+35,r[2],30,'right');
      if(i===2){c.strokeStyle=PNK;c.lineWidth=3;c.beginPath();c.roundRect(28,y,440,50,14);c.stroke()}});
    txt2(c,'전압이 변해도 저항은 그대로예요',W/2,282,PNK,19);
  }
  function Cx(c,W,H,t){
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    var rowsd=[['도체',CYN,7,70],['반도체',YEL,2,70],['부도체',PNK,0,70]];
    rowsd.forEach(function(rw,ri){
      var y=12+ri*86;
      c.beginPath();c.roundRect(116,y,364,70,12);c.fillStyle='#0f1a26';c.fill();c.strokeStyle=rw[1];c.lineWidth=3;c.stroke();
      txt2(c,rw[0],12,y+42,rw[1],20,'left');
      for(var i=0;i<8;i++){var x=140+i*43,ax=x+Math.sin(t*5+i)*1.3,ay=y+35+Math.cos(t*4+i)*1.3;
        c.beginPath();c.arc(ax,ay,8,0,6.2832);c.fillStyle='rgba(255,106,61,.26)';c.fill();c.strokeStyle='#FF6A3D';c.lineWidth=2;c.stroke();
        if(rw[2]===0){var a=t*2.2+i*1.7;[0,3.14].forEach(function(o){c.beginPath();c.arc(ax+Math.cos(a+o)*17,ay+Math.sin(a+o)*17,4.5,0,6.2832);c.fillStyle='rgba(63,169,255,.4)';c.fill();c.strokeStyle='#3FA9FF';c.lineWidth=1.8;c.stroke()})}}
      for(var k=0;k<rw[2];k++){var ex=122+((t*(k%2?60:80)+k*53)%350),ey=y+12+((k*29)%44);
        c.beginPath();c.arc(ex,ey,5,0,6.2832);c.fillStyle='rgba(63,169,255,.4)';c.fill();c.strokeStyle='#3FA9FF';c.lineWidth=2;c.stroke()}
    });
    txt2(c,'자유 전자 : 많음 · 적음 · 붙잡힘',W/2,290,'#cfd8e2',17);
  }
  END=[A,B,Cx];
})();

runScenes();
