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
   전기 6차시 「저항의 직렬연결과 병렬연결」 · 장면 그림과 시뮬레이션
   약속: 전류 = 전자의 흐름과 반대 방향 · 원자핵(+)은 그리지 않거나 제자리 · 전지·전구 유리 안에는 전자를 그리지 않는다
         전자의 이동은 실제보다 훨씬 크게 그렸다고 화면에 밝힌다 · 전구는 모두 같은 전구(저항 5 Ω, 정격 3 V)
   ============================================================ */
var GRN='#30D158',YEL='#FFD60A',PNK='#FF6FA8',GRY='#C9D3DE',CYN='#64D2FF',AMP='#7CFFB2',ORG='#FF6A3D',BLU='#3FA9FF';

/* ---------- 도형 도구 ---------- */
function PP(pts){var L=[0],i;for(i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));return {p:pts,L:L,len:L[L.length-1]}}
function atP(P,s){s=((s%P.len)+P.len)%P.len;var i=1;while(i<P.L.length-1&&P.L[i]<s)i++;var u=(s-P.L[i-1])/((P.L[i]-P.L[i-1])||1);return [P.p[i-1][0]+(P.p[i][0]-P.p[i-1][0])*u,P.p[i-1][1]+(P.p[i][1]-P.p[i-1][1])*u]}
function wireP(c,P,col,w){c.beginPath();c.moveTo(P.p[0][0],P.p[0][1]);for(var i=1;i<P.p.length;i++)c.lineTo(P.p[i][0],P.p[i][1]);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()}
/* 전자 : 전류와 반대 방향(dir=-1)으로 천천히 · 멈추면 제자리에서 흔들림 */
function eDots(c,P,t,v,sp,r,seed){
  var n=Math.floor(P.len/sp),i;
  for(i=0;i<n;i++){
    var s=(i+.5)*sp-t*v,pt=atP(P,s),jx=v?0:Math.sin(t*3+i*1.7+(seed||0))*2.5,jy=v?0:Math.cos(t*2.6+i*2.1)*2.5;
    c.beginPath();c.arc(pt[0]+jx,pt[1]+jy,r,0,6.2832);c.fillStyle='rgba(63,169,255,.38)';c.fill();c.strokeStyle=BLU;c.lineWidth=2;c.stroke();
  }
}
/* 전구 : 유리는 불투명하게 (배경 #17222f 위에 색을 얹는다) · g = 밝기 0~1 */
function bulb2(c,x,y,r,g){
  if(g>.03){var hl=c.createRadialGradient(x,y,r*.3,x,y,r*2.7);hl.addColorStop(0,'rgba(255,214,10,'+(.36*g)+')');hl.addColorStop(1,'rgba(255,214,10,0)');c.fillStyle=hl;c.beginPath();c.arc(x,y,r*2.7,0,6.2832);c.fill()}
  c.beginPath();c.arc(x,y,r,0,6.2832);c.fillStyle='#17222f';c.fill();
  var gg=c.createRadialGradient(x-r*.2,y-r*.25,r*.1,x,y,r*1.05);gg.addColorStop(0,'rgba(255,236,150,'+(.95*Math.min(1,g))+')');gg.addColorStop(1,'rgba(255,170,30,'+(.8*Math.min(1,g))+')');c.fillStyle=gg;c.fill();
  c.strokeStyle='rgba(220,232,245,.75)';c.lineWidth=3;c.stroke();
  c.strokeStyle=g>.1?'#fff7c2':'#7b8794';c.lineWidth=3;c.beginPath();c.moveTo(x-r*.34,y+r*.5);c.lineTo(x-r*.18,y-r*.1);c.lineTo(x,y+r*.2);c.lineTo(x+r*.18,y-r*.1);c.lineTo(x+r*.34,y+r*.5);c.stroke();
}
function gap2(c,x,y,r){c.setLineDash([6,6]);c.beginPath();c.arc(x,y,r,0,6.2832);c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=2;c.stroke();c.setLineDash([])}
function psu(c,x,y,w,h,v){ /* 전원 장치(작은 그림) : 위가 (+), 아래가 (−) */
  c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,12);c.fillStyle='#2b3a4c';c.fill();c.strokeStyle='rgba(190,215,240,.7)';c.lineWidth=3;c.stroke();
  txt2(c,'+',x,y-h/2+30,ORG,28);txt2(c,'−',x,y+h/2-12,BLU,28);
  if(v){txt2(c,'전원',x,y-4,'#E6EDF5',17,'center',600);txt2(c,v,x,y+22,YEL,20,'center',700)}else txt2(c,'전원',x,y+8,'#E6EDF5',20,'center',600);
}
function bindDrag(cv,W,H,core,hooks){
  var drag=false;cv.style.touchAction='none';
  cv.addEventListener('pointerdown',function(e){var p=toCv(cv,e,W,H);if(core.down(p.x,p.y)){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}if(hooks&&hooks.down)hooks.down()}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=toCv(cv,e,W,H);core.move(p.x,p.y)});
  function end(){if(!drag)return;drag=false;core.up();if(hooks&&hooks.up)hooks.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
}
function say(el,s){if(el&&el.innerHTML!==s)el.innerHTML=s}

/* ============================================================
   6. 도입 · 간판과 장식 전구 줄 (전선은 숨김 · 전구를 눌러 빼기)
   ============================================================ */
try{
(function(){
  var cv=$('#lightCv');if(!cv)return;
  var W=1120,H=760,sign=[],str=[],COL=['#FFD60A','#FF9F0A','#FF6FA8','#64D2FF','#30D158'],i,k;
  for(i=0;i<2;i++)for(k=0;k<5;k++)sign.push({x:300+k*130,y:180+i*120,off:false,c:COL[(i*5+k)%5]});
  for(k=0;k<9;k++)str.push({x:100+k*115,y:560+Math.sin(Math.PI*k/8)*34,off:false,c:COL[k%5]});
  function reset(){sign.forEach(function(b){b.off=false});str.forEach(function(b){b.off=false})}
  cv.style.touchAction='none';
  cv.addEventListener('pointerdown',function(e){
    var p=toCv(cv,e,W,H),best=null,bd=48;
    sign.concat(str).forEach(function(b){var d=Math.hypot(p.x-b.x,p.y-(b.y+(str.indexOf(b)>=0?34:0)));if(d<bd){bd=d;best=b}});
    if(best){best.off=!best.off;e.preventDefault()}
  });
  figLoop('sc-light',cv,W,H,function(c,dt,t){
    bgFig(c,W,H);
    txt2(c,'간판',560,58,'#E6EDF5',32);
    c.beginPath();c.roundRect(200,86,720,310,28);c.fillStyle='#101b27';c.fill();c.strokeStyle='rgba(190,215,240,.5)';c.lineWidth=4;c.stroke();
    sign.forEach(function(b){if(b.off){gap2(c,b.x,b.y,34)}else bulb2(c,b.x,b.y,34,1)});
    txt2(c,'장식 전구 줄',560,470,'#E6EDF5',32);
    var anyOff=str.some(function(b){return b.off}),g=anyOff?0:1;
    c.beginPath();for(k=0;k<=40;k++){var xx=60+k*25,yy=530+Math.sin(Math.PI*(xx-100)/920)*34;if(k===0)c.moveTo(xx,yy);else c.lineTo(xx,yy)}
    c.strokeStyle='#3b4b5e';c.lineWidth=6;c.stroke();
    str.forEach(function(b){var by=b.y+34;c.strokeStyle='#3b4b5e';c.lineWidth=5;c.beginPath();c.moveTo(b.x,b.y);c.lineTo(b.x,by-24);c.stroke();
      if(b.off)gap2(c,b.x,by,30);else bulb2(c,b.x,by,30,g)});
    txt2(c,'전구를 눌러 빼거나 다시 끼워 보세요',560,H-24,'rgba(220,228,238,.75)',22,'center',600);
  },{enter:reset});
})();
}catch(e){console.warn(e)}

/* ============================================================
   6. 계기 · 영점 맞추기
   ============================================================ */
try{
(function(){
  var cv=$('#zeroCv');if(!cv)return;
  var core=EEConn6.createZero(),W=core.W,H=core.H,msg=$('#zeroMsg');
  bindDrag(cv,W,H,core);
  function start(){core.reset();say(msg,'전원을 연결하기 전인데 바늘이 0에서 벗어나 있어요. 나사를 끌어 보세요.')}
  figLoop('sc-parts',cv,W,H,function(c,dt){
    core.setTerms(stepOf($('#sc-parts'))>=1);
    core.step(dt);core.draw(c);
    core.take().forEach(function(e){
      var i=core.info();
      if(i.A&&i.V)say(msg,'<b style="color:#30D158">두 계기의 영점을 모두 맞췄어요.</b> 이제 측정할 수 있어요.');
      else if(e==='zero-A')say(msg,'전류계의 영점을 맞췄어요. 전압계도 맞춰 보세요.');
      else if(e==='zero-V')say(msg,'전압계의 영점을 맞췄어요. 전류계도 맞춰 보세요.');
    });
  },{enter:start});
  window.__ee6=window.__ee6||{};window.__ee6.zero=core;
})();
}catch(e){console.warn(e)}

/* ============================================================
   6. 계기 · 눈금 읽기
   ============================================================ */
try{
(function(){
  var cv=$('#readCv');if(!cv)return;
  var core=EEConn6.createRead(),W=core.W,H=core.H,msg=$('#readMsg'),chips=$('#readChips'),qEl=$('#readQ'),nx=$('#readNext'),done={},ok=false;
  bindDrag(cv,W,H,core);
  function nOK(){return Object.keys(done).length}
  function build(){
    var ch=core.choices(),i=core.info();
    chips.innerHTML='';ok=!!done[i.q];nx.style.visibility='hidden';
    qEl.innerHTML='<b>'+(i.q+1)+'번</b> · 연결한 단자는 <b style="color:#3FA9FF">(−) '+(ch.over?'?':ch.tag)+'</b>예요.<br>바늘이 가리키는 '+(i.kind==='A'?'전류':'전압')+'은?';
    if(ch.over){qEl.innerHTML='<b>'+(i.q+1)+'번</b> · 연결한 단자로는 <b style="color:#FF6A3D">측정할 수 없어요</b>.';say(msg,'바늘이 눈금 끝을 넘었어요. 더 큰 범위의 (−)단자를 눌러 바꿔 보세요.');return}
    ch.labels.forEach(function(l,j){
      var b=document.createElement('button');b.className='btn ghost';b.style.cssText='font-size:24px;padding:8px 18px;white-space:nowrap;text-align:center';b.textContent=l;
      b.addEventListener('click',function(){
        if(j===ch.correct){done[i.q]=true;ok=true;b.className='btn';b.style.background='#30D158';
          say(msg,'<b style="color:#30D158">정답!</b> 연결한 단자 <b>(−) '+ch.tag+'</b>의 눈금을 읽어야 해요.'+(nOK()>=3?'<br>세 문제를 모두 읽었어요.':''));
          nx.style.visibility=(i.q<i.nq-1)?'visible':'hidden';
        }else{b.className='btn ghost';b.style.opacity='.45';say(msg,'아니에요. 연결한 단자와 <b>같은 눈금</b>을 읽어요. (−) '+ch.tag+' 단자 눈금을 다시 봐요.')}
      });
      chips.appendChild(b);
    });
    if(!ok)say(msg,'연결한 단자의 눈금을 읽고 값을 골라요. 다른 (−)단자를 눌러 바꿔 볼 수도 있어요.');
  }
  nx.addEventListener('click',function(){var i=core.info();core.setQ(i.q+1)});
  function start(){core.reset();done={};build();say(msg,'연결한 단자의 눈금을 읽고 값을 골라요. 다른 (−)단자를 눌러 바꿔 볼 수도 있어요.')}
  figLoop('sc-read',cv,W,H,function(c,dt){
    core.step(dt);core.draw(c);
    var ev=core.take();if(ev.length)build();
  },{enter:start});
  window.__ee6=window.__ee6||{};window.__ee6.read=core;
})();
}catch(e){console.warn(e)}

/* ============================================================
   6. 탐구 · 회로 만들기 (전선을 끌어서 잇기)
   ============================================================ */
try{
(function(){
  var cv=$('#buildCv');if(!cv)return;
  var core=EEConn6.createBuild({analog:false}),W=core.W,H=core.H,msg=$('#bMsg'),log=$('#bLog'),goal=$('#bGoal'),sc=$('#sc-build');
  var GOALS={1:'<b>미션 ①</b> 전구 1개 · 전류계로 전류, 전압계로 전압을 측정해요.',2:'<b>미션 ②</b> 전구 2개를 <b>한 줄</b>로 연결해 전류와 전압을 측정해요.',3:'<b>미션 ③</b> 전구 2개를 <b>나란히</b> 연결해 전류와 전압을 측정해요.'},mis=1,analog=false,hint=false;
  log.style.maxHeight='250px';log.style.overflowY='auto';
  bindDrag(cv,W,H,core);
  function setM(m){mis=m;core.setMission(m);hint=false;$('#bHint').textContent='힌트';[1,2,3].forEach(function(k){$('#bM'+k).className=k===m?'btn':'btn ghost'});say(goal,GOALS[m])}
  function addRow(r){
    var d=document.createElement('div');d.style.cssText='padding:5px 10px;border-radius:10px;background:rgba(255,255,255,.07);font-size:17px;line-height:1.35';
    var cl=r.topo==='series'?YEL:r.topo==='parallel'?CYN:GRY;
    var bs=r.bulbs.map(function(b,i){return '전구 '+'AB'[i]+' '+(b===null?'(뺌)':b)}).join(' · ');
    d.innerHTML='<b style="color:'+cl+'">'+r.name+'</b> · '+r.V.toFixed(1)+' V · 전체 전류 <b style="color:#7CFFB2">'+r.I.toFixed(2)+' A</b><br><span style="color:#cfd8e2">'+bs+'</span>';
    log.appendChild(d);log.scrollTop=log.scrollHeight;
  }
  function reset(){core.reset();core.setAnalog(false);analog=false;$('#bMode').textContent='계기: 디지털';setM(1);say(msg,'전선의 끝(동그란 단자)을 끌어서 다른 단자에 연결해요. 전선을 누르면 빠져요.')}
  var EM={'bad-same':'같은 부품의 두 단자는 바로 연결하지 않아요.','bad-dup':'이미 연결된 전선이에요.','bad-cap':'한 단자에 연결할 수 있는 전선은 3개까지예요.','bad-cycle':'전선이 고리를 만들어 연결할 수 없어요.','bad-self':'같은 단자예요.',
    'short-wire':'<b style="color:#FF6A3D">단락!</b> 전원의 (+)와 (−)를 전선만으로 연결했어요. 전선을 눌러 빼요.','trip':'<b style="color:#FF6A3D">전류가 너무 세서 스위치가 열렸어요.</b> 회로를 확인해요.',
    'sw+':'스위치를 닫았어요. 전압 손잡이를 <b>0부터 조금씩</b> 올려요.','sw-':'스위치를 열었어요. 전류가 흐르지 않아요.','bulb-':'전구를 뺐어요.','bulb+':'전구를 다시 끼웠어요.'};
  figLoop('sc-build',cv,W,H,function(c,dt){
    core.step(dt);core.draw(c);
    core.take().forEach(function(e){
      if(EM[e])say(msg,EM[e]);
      else if(e==='knob'){var i=core.info();if(i.closed&&i.V>0)say(msg,'값을 읽고 <b>기록하기</b>를 눌러요. 전구를 눌러 빼 보는 것도 좋아요.')}
      else if(e==='wire+'){var i2=core.info();if(i2.vseries)say(msg,'전압계가 전구와 <b>한 줄</b>로 연결됐어요. 전압계는 측정하려는 부분과 <b>나란히</b> 이어야 해요.')}
    });
    var i3=core.info();
    if(i3.closed&&!i3.analog&&(i3.A<-.005||i3.Vm<-.01))say(msg,'값이 <b style="color:#FF6A3D">(−)</b>로 나왔어요. 계기의 (+)와 (−)가 반대로 연결됐어요. 전선을 바꿔 연결해요.');
  },{enter:reset});
  $('#bM1').addEventListener('click',function(){setM(1)});$('#bM2').addEventListener('click',function(){setM(2)});$('#bM3').addEventListener('click',function(){setM(3)});
  $('#bMode').addEventListener('click',function(){analog=!analog;core.setAnalog(analog);$('#bMode').textContent='계기: '+(analog?'아날로그':'디지털');say(msg,analog?'아날로그 계기예요. 측정하려는 값의 범위에 맞는 (−)단자에 연결해요.':'디지털 계기예요. 연결해 놓은 계기 전선은 지웠어요.')});
  $('#bHint').addEventListener('click',function(){hint=core.toggleHint();$('#bHint').textContent=hint?'힌트 끄기':'힌트'});
  $('#bRe').addEventListener('click',reset);
  $('#bCut').addEventListener('click',function(){core.clearWires();say(msg,'전선을 모두 뺐어요. 다시 연결해 보세요. 전선 하나만 빼려면 그 전선을 눌러요.')});
  $('#bLogClr').addEventListener('click',function(){log.innerHTML='';core.clearLog();say(msg,'관찰 기록을 지웠어요.')});
  $('#bRec').addEventListener('click',function(){
    var r=core.record();
    if(r.ok){addRow(r.row);say(msg,'기록했어요. 전구를 빼거나 전압을 바꿔 또 기록해 보세요.')}
    else if(r.reason==='short')say(msg,'단락된 회로는 기록할 수 없어요.');
    else if(r.reason==='off')say(msg,'스위치를 닫고 전압을 올려야 기록할 수 있어요.');
    else if(r.reason==='again')say(msg,'이미 기록한 상태예요. 전압을 바꾸거나 전구를 빼 보세요.');
    else say(msg,'전구가 한 줄이나 나란히 연결된 회로를 먼저 만들어요.');
  });
  window.__ee6=window.__ee6||{};window.__ee6.build=core;
})();
}catch(e){console.warn(e)}

/* ============================================================
   6. 비교 · 직렬연결과 병렬연결 (같은 전구 2개, 3 V 전원)
   ============================================================ */
try{
(function(){
  var cv=$('#cmpCv');if(!cv)return;
  var W=1680,H=270,sc=$('#sc-compare');
  var S0=PP([[100,230],[100,40],[700,40],[700,230],[100,230]]);
  var X=900,PA=PP([[X+40,230],[X+40,40],[X+250,40],[X+250,230],[X+40,230]]),PB=PP([[X+40,230],[X+40,40],[X+500,40],[X+500,230],[X+40,230]]);
  function tag(c,s,x,y,col){pill(c,s,x,y,col,22)}
  figLoop('sc-compare',cv,W,H,function(c,dt,t){
    var st=stepOf(sc),T=t%9,rm=st>=5&&T>2.2&&T<6.6;
    c.fillStyle='#0d1824';c.beginPath();c.roundRect(0,0,W,H,22);c.fill();
    /* 직렬 */
    var vS=rm?0:20;
    wireP(c,S0,'rgba(176,200,226,.5)',14);wireP(c,S0,'#17222f',8);
    eDots(c,S0,t,vS,30,4.5,1);
    psu(c,100,135,74,110);
    bulb2(c,300,40,32,rm?0:.5);
    if(rm)gap2(c,500,40,32);else bulb2(c,500,40,32,.5);
    if(st>=2){var cs=rm?'0.00 A':'0.30 A';tag(c,cs,700,140,AMP);tag(c,cs,400,40,AMP);tag(c,cs,400,230,AMP)}
    if(st>=3&&!rm){tag(c,'1.5 V',300,112,YEL);tag(c,'1.5 V',500,112,YEL)}
    if(st>=3&&rm){tag(c,'0 V',300,112,'#9aa7b6')}
    txt2(c,'전원 3 V',100,266,'#cfd8e2',20,'center',600);
    /* 병렬 */
    var vB=rm?0:40;
    [PA,PB].forEach(function(P,i){
      wireP(c,P,'rgba(176,200,226,.5)',14);wireP(c,P,'#17222f',8)});
    eDots(c,PA,t,40,30,4.5,2);eDots(c,PB,t,vB,30,4.5,3);
    psu(c,X+40,135,74,110);
    bulb2(c,X+250,135,32,1);
    if(rm)gap2(c,X+500,135,32);else bulb2(c,X+500,135,32,1);
    if(st>=2){tag(c,rm?'0.60 A':'1.20 A',X+130,40,AMP);tag(c,'0.60 A',X+250,206,AMP);if(!rm)tag(c,'0.60 A',X+500,206,AMP)}
    if(st>=3){tag(c,'3 V',X+335,135,YEL);if(!rm)tag(c,'3 V',X+585,135,YEL)}
    txt2(c,'전원 3 V',X+40,266,'#cfd8e2',20,'center',600);
    if(st>=5)txt2(c,rm?'전구 B를 뺐어요':'',1150,H-6,'#E6EDF5',20,'center',600);
    txt2(c,'※ 전자 속도는 실제보다 크게 그렸어요',1620,H-8,'rgba(220,228,238,.6)',16,'right',600);
  },{});
})();
}catch(e){console.warn(e)}

/* ============================================================
   6. 쓰임새 · 멀티탭 + 퓨즈
   ============================================================ */
try{
(function(){
  var cv=$('#stripCv');if(!cv)return;
  var core=EEConn6.createStrip(),W=core.W,H=core.H,msg=$('#useMsg');
  bindDrag(cv,W,H,core);
  function start(){core.reset();say(msg,'아래의 기구를 끌어서 멀티탭 구멍에 꽂아 보세요.')}
  figLoop('sc-use',cv,W,H,function(c,dt,t){
    core.step(dt);core.draw(c);if(window.__fuseDraw)window.__fuseDraw(dt,t);
    core.take().forEach(function(e){
      var i=core.info();
      if(e==='over')say(msg,'<b style="color:#FF6A3D">전체 전류가 코드가 견디는 전류를 넘었어요!</b> 이렇게 쓰면 위험해요.');
      else if(e==='plug')say(msg,'꽂은 기구 '+i.n+'개 · 전체 전류 <b style="color:#7CFFB2">'+i.total.toFixed(1)+' A</b>');
    });
  },{enter:start});
  $('#useRe').addEventListener('click',start);
  window.__ee6=window.__ee6||{};window.__ee6.strip=core;
})();
}catch(e){console.warn(e)}
try{
(function(){
  var cv=$('#fuseCv');if(!cv)return;
  var W=480,H=170;
  var P=PP([[70,122],[70,46],[410,46],[410,122],[70,122]]);
  var c=hi2(cv,W,H);
  window.__fuseDraw=function(dt,t){
    var T=t%9,I=T<3?.4:T<5?.4+1.6*ph(T,3,5):0,broke=T>=5.2&&T<8.4;
    c.fillStyle='#0d1824';c.beginPath();c.roundRect(0,0,W,H,16);c.fill();
    wireP(c,P,'rgba(176,200,226,.5)',10);wireP(c,P,'#17222f',5);
    eDots(c,P,t,broke?0:12+50*I,26,3.4,5);
    psu(c,70,84,52,74);
    /* 전기 기구(직렬) */
    c.beginPath();c.roundRect(340,62,70,44,10);c.fillStyle='#2b3a4c';c.fill();c.strokeStyle='rgba(190,215,240,.6)';c.lineWidth=2;c.stroke();txt2(c,'기구',375,92,'#E6EDF5',20,'center',600);
    /* 퓨즈 */
    var fx=240,hot=broke?0:ph(T,2.5,5);
    c.beginPath();c.roundRect(fx-34,30,68,32,10);c.fillStyle='#17222f';c.fill();c.strokeStyle=broke?'#9aa7b6':'rgba(255,'+Math.round(214-130*hot)+','+Math.round(10+50*(1-hot))+',1)';c.lineWidth=3;c.stroke();
    c.strokeStyle=broke?'#7b8794':'rgb(255,'+Math.round(214-120*hot)+',60)';c.lineWidth=4;c.beginPath();
    if(broke){c.moveTo(fx-26,46);c.lineTo(fx-8,46);c.moveTo(fx+8,46);c.lineTo(fx+26,46)}else{c.moveTo(fx-26,46);c.lineTo(fx+26,46)}c.stroke();
    if(broke&&T<6.2){sparkles(c,W,H,t*8,6,'#FFD60A',3)}
    txt2(c,'퓨즈',fx,22,'#cfd8e2',18,'center',600);
    txt2(c,broke?'전류가 끊겼어요':(T<3?'전류가 알맞아요':'전류가 너무 세져요'),240,H-14,broke?'#cfd8e2':(T<3?AMP:ORG),20,'center',700);
  };
})();
}catch(e){console.warn(e)}

/* ---------- 표지 · 간판 불빛 (직렬·병렬 단서는 없다) ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05090f');g.addColorStop(1,'#0b1624');c.fillStyle=g;c.fillRect(0,0,W,H);
  sparkles(c,W,H,t,34,'#8fd0ff',9);
  var COL=['#FFD60A','#FF9F0A','#FF6FA8','#64D2FF','#30D158'],i,k;
  c.beginPath();c.roundRect(1010,170,720,540,40);c.fillStyle='#0c1622';c.fill();c.strokeStyle='rgba(190,215,240,.35)';c.lineWidth=5;c.stroke();
  for(i=0;i<3;i++)for(k=0;k<5;k++){
    var x=1100+k*140,y=270+i*150,ph0=(i*5+k)*.9,on=Math.sin(t*1.6+ph0)>-.55?1:.12;
    var col=COL[(i+k)%5];
    var hl=c.createRadialGradient(x,y,6,x,y,70);hl.addColorStop(0,col+'88');hl.addColorStop(1,col+'00');
    if(on>.5){c.fillStyle=hl;c.globalAlpha=on;c.beginPath();c.arc(x,y,70,0,6.2832);c.fill();c.globalAlpha=1}
    c.beginPath();c.arc(x,y,34,0,6.2832);c.fillStyle='#17222f';c.fill();
    c.globalAlpha=on;c.fillStyle=col;c.beginPath();c.arc(x,y,30,0,6.2832);c.fill();c.globalAlpha=1;
    c.strokeStyle='rgba(220,232,245,.7)';c.lineWidth=3;c.beginPath();c.arc(x,y,34,0,6.2832);c.stroke();
  }
};

/* ---------- 정리 카드 안의 모션 (496×300) ---------- */
(function(){
  var PS=PP([[60,230],[60,70],[436,70],[436,230],[60,230]]);
  function A(c,W,H,t){ /* 직렬 */
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    wireP(c,PS,'rgba(176,200,226,.5)',12);wireP(c,PS,'#17222f',6);eDots(c,PS,t,22,30,4.2,1);
    psu(c,60,150,64,112,'3 V');bulb2(c,190,70,28,.5);bulb2(c,310,70,28,.5);
    var k=(t%6);
    pill(c,'전류는 어디서나 0.30 A',W/2+10,168,AMP,18);
    pill(c,'1.5 V + 1.5 V = 3 V',W/2+10,210,YEL,18);
    txt2(c,'전류가 흐르는 길이 하나',W/2,270,'#cfd8e2',19);
  }
  var PA=PP([[60,230],[60,60],[260,60],[260,230],[60,230]]),PB=PP([[60,230],[60,60],[420,60],[420,230],[60,230]]);
  function B(c,W,H,t){ /* 병렬 */
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    [PA,PB].forEach(function(P){wireP(c,P,'rgba(176,200,226,.5)',12);wireP(c,P,'#17222f',6)});
    eDots(c,PA,t,36,30,4.2,2);eDots(c,PB,t,36,30,4.2,3);
    psu(c,60,145,64,112,'3 V');bulb2(c,260,145,26,1);bulb2(c,420,145,26,1);
    pill(c,'각 전구 3 V (전원과 같아요)',W/2,30,YEL,17);
    pill(c,'0.6 A + 0.6 A = 1.2 A',W/2,276,AMP,19);
  }
  function Cx(c,W,H,t){ /* 쓰임새 : 멀티탭 전체 전류 */
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    var T=t%10,A4=[['선풍기',.3],['밥솥',4.5],['드라이어',6],['히터',8]],tot=0,n=Math.min(4,Math.floor(T/2));
    for(var i=0;i<4;i++){var on=i<n;if(on)tot+=A4[i][1];
      var x=34+i*114;c.beginPath();c.roundRect(x,20,100,58,10);c.fillStyle=on?'#2b3a4c':'rgba(255,255,255,.05)';c.fill();c.strokeStyle=on?'rgba(190,215,240,.6)':'rgba(255,255,255,.14)';c.lineWidth=2;c.stroke();
      txt2(c,A4[i][0],x+50,46,on?'#E6EDF5':'#6f7d8d',19,'center',600);txt2(c,A4[i][1]+' A',x+50,68,on?AMP:'#6f7d8d',17,'center',600)}
    var over=tot>15;
    c.fillStyle='rgba(255,255,255,.08)';c.beginPath();c.roundRect(40,120,416,34,12);c.fill();
    c.fillStyle=over?ORG:AMP;c.beginPath();c.roundRect(40,120,Math.max(8,416*Math.min(1,tot/20)),34,12);c.fill();
    c.strokeStyle='#FFD60A';c.lineWidth=3;c.beginPath();c.moveTo(40+416*15/20,112);c.lineTo(40+416*15/20,162);c.stroke();
    txt2(c,'코드가 견디는 전류 15 A',40+416*15/20,104,YEL,16,'center',700);
    txt2(c,'전체 전류 '+tot.toFixed(1)+' A',W/2,205,over?ORG:AMP,30);
    pill(c,over?'전체 전류가 너무 커서 위험!':'전체 전류 = 각 전류의 합',W/2,262,over?ORG:'#cfd8e2',20);
  }
  END=[A,B,Cx];
})();
/* ---------- 정리 카드: 누를 때마다 하나씩 순서대로 열기 ---------- */
(function(){
  var box=$('#endCards');if(!box)return;
  var cards=$$('.ec',box),shown=0;
  var st=document.createElement('style');
  st.textContent='#sc-end .ec.lock{opacity:.42}#sc-end .ec.nxt{opacity:1;animation:ecPulse 1.6s ease-in-out infinite}'+
    '@keyframes ecPulse{0%,100%{box-shadow:inset 0 0 0 2px rgba(255,214,10,.15)}50%{box-shadow:inset 0 0 0 3px rgba(255,214,10,.75)}}'+
    '#sc-end .ec{transition:opacity .4s,background .3s,box-shadow .4s}';
  document.head.appendChild(st);
  function paint(){
    cards.forEach(function(cd,i){
      var on=i<shown;
      if(on&&!cd.classList.contains('on')){cd.classList.add('on');var cv=cd.querySelector('canvas.endc');if(cv)cv.__t0=0}
      if(!on&&cd.classList.contains('on'))cd.classList.remove('on');
      cd.classList.toggle('nxt',i===shown);cd.classList.toggle('lock',i>shown);
    });
    var h=$('#endHint');if(h)h.textContent=shown>=cards.length?'세 장 모두 열었어요':'카드를 누르면 순서대로 열려요 ('+shown+' / '+cards.length+')';
  }
  box.addEventListener('click',function(e){if(!e.target.closest('.ec'))return;if(shown<cards.length){shown++;paint()}});
  window.END_ENTER=function(){shown=0;paint()};
  paint();
})();

runScenes();
