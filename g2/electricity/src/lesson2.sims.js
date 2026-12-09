/* ============================================================
   전기 2차시 「정전기 유도」 · 장면 그림과 시뮬레이션
   - 풍선과 알루미늄박(도입, 직접 드래그) · 깡통(도체) 시뮬레이션 · 원리 모션 · 검전기(도전)
   - 깡통·검전기의 물리는 induction-core.js (교사용·학생용 공통)에서 가져온다
   - 표지(COVER)는 모션그래픽, 정리(sc-end)는 카드를 누를 때마다 하나씩 열리는 모션그래픽
   약속: 원자핵(+)은 제자리 · 움직이는 것은 자유 전자(−)뿐 · 전자 개수는 늘거나 줄지 않는다
   ============================================================ */

/* ---------- 공통 도구 ---------- */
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
/* 장면의 단계(data-s) 읽기 */
function stepOf(sc){var m=0;$$('[data-s].on',sc).forEach(function(e){m=Math.max(m,+e.dataset.s||0)});return m}
/* 장면에서 돌아가는 그림 하나 (장면이 보일 때만 그린다) */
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

/* 플라스틱 막대(세로) — 부호 표시 없는 그림. 대전 여부는 글로만 알려 준다 */
function rodPlain(c,x,y,rw,rh,col){
  c.save();c.translate(x,y);
  var g=c.createLinearGradient(-rw/2,0,rw/2,0);g.addColorStop(0,'rgba(255,255,255,.7)');g.addColorStop(.3,col||'#DCCFC2');g.addColorStop(1,'#9c8f83');
  c.beginPath();c.roundRect(-rw/2,-rh/2,rw,rh,rw/2);c.fillStyle=g;c.fill();
  c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=2;c.stroke();c.restore();
}
/* 깡통(도체) 모형 그림
   o: cx,cy,w,h  · k: 전자 이동 정도(+ 오른쪽으로 밀림, − 왼쪽으로 끌림) · atoms: 원자핵·전자 보이는 정도(0~1)
      band: 쏠린 전하 띠·이름 보이는 정도 · t: 시간(전자 떨림) · scale: 알갱이 크기 비율 */
function canFig(c,o){
  var cx=o.cx,cy=o.cy,w=o.w,h=o.h,k=o.k||0,at=o.atoms==null?1:o.atoms,t=o.t||0,sc=o.scale||1;
  var x0=cx-w/2,y0=cy-h/2,COLS=6,ROWS=3,cw=w/COLS,ch=h/ROWS,r;
  var g=c.createLinearGradient(0,y0,0,y0+h);g.addColorStop(0,'#3b4d62');g.addColorStop(.5,'#2a3a4d');g.addColorStop(1,'#212e3d');
  c.beginPath();c.roundRect(x0,y0,w,h,Math.min(34,h*.16));c.fillStyle=g;c.fill();
  c.strokeStyle='rgba(190,215,240,.72)';c.lineWidth=Math.max(3,5*sc);c.stroke();
  c.strokeStyle='rgba(255,255,255,.10)';c.lineWidth=2;c.beginPath();c.roundRect(x0+10,y0+10,w-20,h-20,Math.min(24,h*.12));c.stroke();
  /* 쏠린 전하 띠 */
  if(o.band>0&&Math.abs(k)>.5){
    var nearLeft=k>0,a=o.band*Math.min(1,Math.abs(k));
    function bandAt(left,pos){
      var col=pos?'255,106,61':'63,169,255',gx0=left?x0:x0+w,gx1=left?x0+cw*1.5:x0+w-cw*1.5;
      var lg=c.createLinearGradient(gx0,0,gx1,0);lg.addColorStop(0,'rgba('+col+','+(.5*a)+')');lg.addColorStop(1,'rgba('+col+',0)');
      c.save();c.beginPath();c.roundRect(x0,y0,w,h,Math.min(34,h*.16));c.clip();c.fillStyle=lg;c.fillRect(x0,y0,w,h);c.restore();
    }
    bandAt(true,nearLeft);bandAt(false,!nearLeft);
  }
  if(at<=0.01)return;
  c.save();c.globalAlpha=at;
  var rn=Math.min(cw,ch)*.19*sc,re=Math.min(cw,ch)*.15*sc;
  var f=sm(Math.abs(k));
  for(var j=0;j<ROWS;j++)for(var i=0;i<COLS;i++){
    var nx=x0+(i+.22)*cw,ny=y0+(j+.28)*ch;chgFig(c,nx,ny,rn,1);
    var ex=x0+(i+.8)*cw,ey=y0+(j+.78)*ch;
    if(k>0&&i===0){ex=ex+(x0+(COLS-.48)*cw-ex)*f;ey=ey+(y0+(j+.52)*ch-ey)*f}
    else if(k<0&&i===COLS-1){ex=ex+(x0+.48*cw-ex)*f;ey=ey+(y0+(j+.52)*ch-ey)*f}
    var jx=2*Math.sin(t*4.1+i*7+j*3),jy=2*Math.cos(t*3.7+(i*7+j*3)*1.3);
    chgFig(c,ex+jx,ey+jy,re,-1);
  }
  c.restore();
}
function chgFig(c,x,y,r,sign){
  var pos=sign>0,col=pos?'#FF6A3D':'#3FA9FF';
  c.beginPath();c.arc(x,y,r,0,6.2832);c.fillStyle=pos?'rgba(255,106,61,.22)':'rgba(63,169,255,.24)';c.fill();
  c.strokeStyle=col;c.lineWidth=Math.max(1.6,r*.17);c.stroke();c.lineWidth=Math.max(2,r*.24);c.lineCap='round';
  c.beginPath();c.moveTo(x-r*.5,y);c.lineTo(x+r*.5,y);c.stroke();
  if(pos){c.beginPath();c.moveTo(x,y-r*.5);c.lineTo(x,y+r*.5);c.stroke()}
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
   1. 도입 · 풍선을 끌어 알루미늄박에 가까이 (직접 드래그, 거리에 따라 연속)
   ============================================================ */
try{
(function(){
  var cv=$('#balloonCv');if(!cv)return;
  var W=1120,H=760,HX=330,HY=640,FL=400,BR=96;
  var B={x:230,y:250,gx:0,gy:0,drag:false},th=0,om=0,msg=$('#balMsg'),moved=false,t=0;
  cv.style.touchAction='none';
  function say(s){if(msg.textContent!==s)msg.textContent=s}
  function pts(a){var o=[],n=9;for(var i=0;i<=n;i++){var u=i/n,an=a*Math.pow(u,1.35);o.push([HX+Math.cos(an)*FL*u*(1-.02*i),HY-Math.sin(an)*FL*u])}
    /* 각 마디 각도를 누적해서 부드럽게 휘는 띠로 */
    var P=[[HX,HY]],ang;for(i=1;i<=n;i++){ang=a*Math.pow(i/n,1.35);P.push([P[i-1][0]+Math.cos(ang)*FL/n,P[i-1][1]-Math.sin(ang)*FL/n])}return P}
  function nearest(P,x,y){var best=1e9,bx=0,by=0;for(var i=0;i<P.length-1;i++){var ax=P[i][0],ay=P[i][1],dx=P[i+1][0]-ax,dy=P[i+1][1]-ay,u=cl(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy),0,1),px=ax+dx*u,py=ay+dy*u,d=Math.hypot(x-px,y-py);if(d<best){best=d;bx=px;by=py}}return {d:best,x:bx,y:by}}
  function tipDist(){return Math.hypot(B.x-(HX+FL),B.y-HY)}
  function lift(){var d=Math.hypot(B.x-(HX+FL*.78),B.y-(HY-30));var u=cl((520-d)/(520-150),0,1);return Math.pow(u,1.15)}
  function push(){
    var P=pts(th),g=0;
    while(g++<30){var n=nearest(P,B.x,B.y);if(n.d>=BR+18)break;var dx=B.x-n.x,dy=B.y-n.y,L=Math.hypot(dx,dy)||1;B.x+=dx/L*4;B.y+=dy/L*4}
    B.x=cl(B.x,BR+10,W-BR-10);B.y=cl(B.y,BR+70,HY-BR-26);
  }
  function drawBalloon(c){
    c.save();c.translate(B.x,B.y);
    var sw=Math.sin(t*1.6)*3;
    /* 끈 */
    c.strokeStyle='rgba(235,235,240,.8)';c.lineWidth=3;c.beginPath();c.moveTo(0,BR*1.02);c.bezierCurveTo(sw*4,BR+40,-sw*5,BR+80,sw*3,BR+130);c.stroke();
    var g=c.createRadialGradient(-BR*.35,-BR*.4,BR*.1,0,0,BR*1.15);g.addColorStop(0,'#FFC2D6');g.addColorStop(.55,'#F76C9A');g.addColorStop(1,'#C93C70');
    c.beginPath();c.ellipse(0,0,BR*.92,BR*1.05,0,0,6.2832);c.fillStyle=g;c.fill();
    c.strokeStyle='rgba(120,20,55,.5)';c.lineWidth=3;c.stroke();
    c.beginPath();c.moveTo(-9,BR*1.03);c.lineTo(9,BR*1.03);c.lineTo(0,BR*1.03+14);c.closePath();c.fillStyle='#C93C70';c.fill();
    c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(-BR*.4,-BR*.5,BR*.13,BR*.28,.6,0,6.2832);c.fill();
    /* 풍선이 띠고 있는 전기: 문지른 결과로 이미 주어진 것 */
    [[-.42,.18],[.38,.1],[-.1,.52],[.15,-.4],[-.5,-.2],[.5,.48]].forEach(function(p){chgFig(c,p[0]*BR,p[1]*BR,13,-1)});
    c.restore();
  }
  function drawFoil(c,P){
    /* 책상 */
    var dg=c.createLinearGradient(0,HY+10,0,H);dg.addColorStop(0,'#5a4636');dg.addColorStop(1,'#3a2c20');
    c.fillStyle=dg;c.fillRect(0,HY+10,W,H-HY-10);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(0,HY+10,W,4);
    /* 그림자 */
    var sh=c.createLinearGradient(HX,0,HX+FL,0);sh.addColorStop(0,'rgba(0,0,0,.35)');sh.addColorStop(1,'rgba(0,0,0,.05)');
    c.fillStyle=sh;c.beginPath();c.ellipse(HX+FL*.5,HY+16,FL*.5,6,0,0,6.2832);c.fill();
    /* 알루미늄박 띠 */
    c.lineCap='round';c.lineJoin='round';
    c.strokeStyle='#7d8791';c.lineWidth=17;c.beginPath();c.moveTo(P[0][0],P[0][1]);for(var i=1;i<P.length;i++)c.lineTo(P[i][0],P[i][1]);c.stroke();
    c.strokeStyle='#d6dde5';c.lineWidth=12;c.beginPath();c.moveTo(P[0][0],P[0][1]);for(i=1;i<P.length;i++)c.lineTo(P[i][0],P[i][1]);c.stroke();
    c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=3.5;c.beginPath();c.moveTo(P[0][0],P[0][1]-3);for(i=1;i<P.length;i++)c.lineTo(P[i][0],P[i][1]-3);c.stroke();
    for(i=1;i<P.length-1;i++){c.strokeStyle='rgba(70,80,92,.45)';c.lineWidth=2;c.beginPath();c.moveTo(P[i][0]-3,P[i][1]-8);c.lineTo(P[i][0]+3,P[i][1]+8);c.stroke()}
    /* 테이프 */
    c.save();c.translate(HX-4,HY-2);c.fillStyle='rgba(255,236,160,.85)';c.fillRect(-24,-14,40,24);c.restore();
  }
  function draw(c,dt){
    t+=dt;
    push();
    var tg=lift()*1.28;
    om+=(70*(tg-th)-13*om)*dt;th+=om*dt;th=cl(th,0,1.45);
    var P=pts(th);
    push();
    bgFig(c,W,H);
    drawFoil(c,P);
    drawBalloon(c);
    txt2(c,'대전된 풍선',B.x,Math.max(48,B.y-BR-24),'#FFB3CB',27);
    txt2(c,'문지르지 않은 알루미늄박',HX+FL*.55,HY+78,'#C9D3DE',26);
    if(!moved&&!B.drag){var pu=.5+.5*Math.sin(t*2.4);c.strokeStyle='rgba(255,214,10,'+(.3+.4*pu)+')';c.lineWidth=3;c.setLineDash([8,8]);c.beginPath();c.ellipse(B.x,B.y,BR+16,BR*1.1+16,0,0,6.2832);c.stroke();c.setLineDash([]);
      txt2(c,'풍선을 끌어 보세요',B.x+BR+34,B.y+8,'#FFD60A',26,'left')}
    var u=lift();
    if(moved){if(u>.6)say('가까이 갈수록 알루미늄박이 풍선 쪽으로 더 많이 일어나요. 문지르지 않았는데도 끌려와요!');else if(u>.12)say('알루미늄박이 풍선 쪽으로 조금씩 끌려 올라가요.');else say('풍선이 멀면 알루미늄박은 가만히 있어요.')}
  }
  cv.addEventListener('pointerdown',function(e){var p=toCv(cv,e,W,H);if(Math.hypot(p.x-B.x,(p.y-B.y)/1.1)<BR+30){B.drag=true;B.gx=p.x-B.x;B.gy=p.y-B.y;moved=true;cv.setPointerCapture(e.pointerId);e.preventDefault()}});
  cv.addEventListener('pointermove',function(e){if(!B.drag)return;var p=toCv(cv,e,W,H);B.x=p.x-B.gx;B.y=p.y-B.gy;push()});
  function up(){B.drag=false}cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  $('#balRe').addEventListener('click',function(){B.x=230;B.y=250;th=0;om=0;moved=false;B.drag=false;say('풍선을 알루미늄박 쪽으로 천천히 끌어 보세요.')});
  figLoop('sc-balloon',cv,W,H,draw);
})();
}catch(e){console.warn(e)}

/* ============================================================
   2. 예상하기 · 깡통 속 전하 (정답 보기를 누를 때만 원자핵·전자·전기가 나타남)
   ============================================================ */
try{
(function(){
  var cv=$('#drawCv');if(!cv)return;
  var W=1120,H=760,sc=$('#sc-draw'),rv=0,at=0;
  figLoop('sc-draw',cv,W,H,function(c,dt,t){
    var on=sc.classList.contains('show-ans');
    at+=((on?1:0)-at)*Math.min(1,dt*5);
    rv+=((on?1:0)-rv)*Math.min(1,dt*1.3);
    var f=cl((rv-.3)/.7,0,1);
    bgFig(c,W,H);
    var cx=700,cy=380,w=470,h=270;
    canFig(c,{cx:cx,cy:cy,w:w,h:h,k:f,atoms:at,band:at,t:t});
    rodPlain(c,235,380,44,330);
    txt2(c,'대전된 막대',235,598,'#E3D6C9',30);
    txt2(c,'알루미늄 깡통',cx,cy+h/2+66,'#C9D3DE',30);
    if(on&&f>.95){
      var a=sm((rv-.85)/.15);c.save();c.globalAlpha=a;
      pill(c,'가까운 쪽 (+)',cx-w/2+88,cy-h/2-34,'#FF8A65',28);
      pill(c,'먼 쪽 (−)',cx+w/2-80,cy-h/2-34,'#64D2FF',28);
      txt2(c,'전자만 이동',cx-40,cy-h/2-80,'#64D2FF',26);arr2(c,cx+50,cy-h/2-92,cx+w/2-30,cy-h/2-92,'#64D2FF',6);
      c.restore();
    }
  },{enter:function(){rv=0;at=0}});
})();
}catch(e){console.warn(e)}

/* ============================================================
   3. 해 보기 · 깡통(도체) 시뮬레이션 (induction-core 의 createCan)
   ============================================================ */
try{
(function(){
  var cv=$('#canCv');if(!cv)return;
  var core=EEInd.createCan(),W=core.W,H=core.H,msg=$('#canMsg'),log=$('#canLog'),logged={neg:false,pos:false,neu:false};
  cv.style.touchAction='none';
  function say(s){if(msg.textContent!==s)msg.textContent=s}
  function addLog(key,html){if(logged[key])return;logged[key]=true;var d=document.createElement('div');d.className='mid';d.style.cssText='font-size:22px;line-height:1.4;padding:8px 12px;border-radius:12px;background:rgba(255,255,255,.07)';d.innerHTML=html;log.appendChild(d)}
  function reset(){core.reset();logged={neg:false,pos:false,neu:false};log.innerHTML='';say('막대를 깡통에 가까이 가져가기 전에는 전하가 어느 쪽으로도 쏠리지 않아요.')}
  var fl=figLoop('sc-can',cv,W,H,function(c,dt){
    core.step(dt);core.draw(c);
    var i=core.info();
    if(i.saw.neg)addLog('neg','<b style="color:#64D2FF">(−)대전체</b> 가까운 쪽 <b style="color:#FF8A65">(+)</b> · 먼 쪽 <b style="color:#64D2FF">(−)</b> → <b style="color:#FFD60A">인력</b>');
    if(i.saw.pos)addLog('pos','<b style="color:#FF8A65">(+)대전체</b> 가까운 쪽 <b style="color:#64D2FF">(−)</b> · 먼 쪽 <b style="color:#FF8A65">(+)</b> → <b style="color:#FFD60A">인력</b>');
    if(i.saw.neu)addLog('neu','<b>대전 안 된 막대</b> 전자가 움직이지 않아요 → 힘이 없어요');
    if(i.pol<.04){if(!i.saw.neg&&!i.saw.pos&&!i.saw.neu)say('막대를 깡통에 가까이 가져가기 전에는 전하가 어느 쪽으로도 쏠리지 않아요.');else say('막대를 멀리 하면 전자가 모두 제자리로 돌아와요.')}
    else if(i.sig<0)say('(−)대전체 → 전자(−)가 대전체에서 밀려 먼 쪽으로 이동해요. 가까울수록 더 많이 이동해요.');
    else if(i.sig>0)say('(+)대전체 → 전자(−)가 대전체 쪽으로 끌려와요. 가까울수록 더 많이 이동해요.');
  });
  cv.addEventListener('pointerdown',function(e){var p=toCv(cv,e,W,H);if(core.down(p.x,p.y)){cv.setPointerCapture(e.pointerId);e.preventDefault()}});
  cv.addEventListener('pointermove',function(e){var p=toCv(cv,e,W,H);core.move(p.x,p.y)});
  function up(){core.up()}cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  $$('#canSig .btn').forEach(function(b){b.addEventListener('click',function(){core.setSig(+b.dataset.sig);$$('#canSig .btn').forEach(function(x){x.classList.toggle('sel',x===b)});say(+b.dataset.sig===0?'대전되지 않은 막대로 바꿨어요. 깡통에 가까이 가져가 보세요.':'막대를 바꿨어요. 깡통에 가까이 가져가 보세요.')})});
  $('#canRe').addEventListener('click',reset);
  window.__ee2={can:core};
})();
}catch(e){console.warn(e)}

/* ============================================================
   4. 원리 · 단계별 모션 (data-s 1~4)
   ============================================================ */
try{
(function(){
  var cv=$('#whyCv');if(!cv)return;
  var W=1120,H=760,sc=$('#sc-why'),S={rod:160,k:0,at:0,arrow:0,tag:0,force:0,shift:0},tm=0;
  var cx=700,cy=372,w=460,h=270;
  figLoop('sc-why',cv,W,H,function(c,dt,t){
    var s=stepOf(sc);tm=t;
    function ease(v,tg,r){return v+(tg-v)*Math.min(1,dt*r)}
    S.at=ease(S.at,s>=1?1:0,3);
    S.rod=ease(S.rod,s>=2?380:160,2.2);
    var rodNear=cl((S.rod-160)/(380-160),0,1);
    S.k=ease(S.k,s>=2&&rodNear>.85?1:0,1.5);
    S.arrow=ease(S.arrow,s===2&&rodNear>.5&&S.k<.95?1:0,5);
    S.tag=ease(S.tag,s>=3?1:0,3);
    S.force=ease(S.force,s>=4?1:0,3);
    S.shift=ease(S.shift,s>=4?-20:0,2);
    bgFig(c,W,H);
    var ccx=cx+S.shift;
    canFig(c,{cx:ccx,cy:cy,w:w,h:h,k:S.k,atoms:S.at,band:S.tag,t:t});
    rodPlain(c,S.rod,cy,44,330,'#9fd0f2');
    /* 막대 위의 전기: (−)대전체라는 가정 */
    for(var i=0;i<4;i++)chgFig(c,S.rod,cy-120+i*80,15,-1);
    txt2(c,'(−)대전체',S.rod,cy+205,'#9FD3FF',30);
    txt2(c,'알루미늄 깡통',ccx,cy+h/2+62,'#C9D3DE',28);
    var topY=cy-h/2;
    /* 1단계: 전자와 원자핵 이름표 (그림과 겹치지 않게 깡통 위쪽 여백에) */
    if(s===1&&S.at>.05){
      var cw0=w/6,ch0=h/3,lx0=ccx-w/2;
      c.save();c.globalAlpha=S.at;
      pill(c,'원자핵(+) 제자리',ccx-w/2+50,topY-48,'#FF8A65',27);
      pill(c,'자유 전자(−) 이동 가능',ccx+w/2-50,topY-48,'#64D2FF',27);
      c.strokeStyle='rgba(255,138,101,.85)';c.lineWidth=2.5;c.beginPath();c.moveTo(ccx-w/2+50,topY-22);c.lineTo(lx0+1.22*cw0,topY+.28*ch0-16);c.stroke();
      c.strokeStyle='rgba(100,210,255,.85)';c.beginPath();c.moveTo(ccx+w/2-50,topY-22);c.lineTo(lx0+4.8*cw0,topY+.78*ch0-14);c.stroke();
      c.restore();
    }
    /* 2단계: 전자가 받는 척력 (막대 → 오른쪽) */
    if(S.arrow>.02){
      c.save();c.globalAlpha=S.arrow;
      for(var r=0;r<3;r++){var ey=cy-h/2+(r+.78)*(h/3),ex=cx-w/2+.8*(w/6);arr2(c,ex+20,ey,ex+86,ey,'#FFD60A',6)}
      pill(c,'전자는 척력을 받아 먼 쪽으로',ccx,topY-48,'#FFD60A',27);
      c.restore();
    }
    /* 3단계: 가까운 쪽 / 먼 쪽 전하 */
    if(S.tag>.05){
      c.save();c.globalAlpha=S.tag;
      pill(c,'가까운 쪽 (+)',ccx-w/2+96,topY-48,'#FF8A65',27);
      pill(c,'먼 쪽 (−)',ccx+w/2-84,topY-48,'#64D2FF',27);
      c.restore();
    }
    /* 4단계: 인력 > 척력 → 알짜 힘 */
    if(S.force>.02){
      c.save();c.globalAlpha=S.force;
      var by=cy+h/2+138,xl=ccx-w/2+10;
      arr2(c,xl+120,by,xl-14,by,'#FFD60A',10);
      pill(c,'인력 (가까워서 큼)',xl+52,by+52,'#FFD60A',25);
      arr2(c,ccx+w/2-110,by,ccx+w/2-52,by,'#FF9F0A',6);
      pill(c,'척력 (멀어서 작음)',ccx+w/2-40,by+52,'#FF9F0A',25);
      pill(c,'알짜 힘: 대전체 쪽으로 끌려와요',ccx,topY-112,'#FFD60A',27);
      c.restore();
    }
  },{enter:function(){S.rod=160;S.k=0;S.at=0;S.arrow=0;S.tag=0;S.force=0;S.shift=0},step:function(){}});
})();
}catch(e){console.warn(e)}

/* ============================================================
   5. 도전 · 검전기 (induction-core 의 createScope)
   ============================================================ */
try{
(function(){
  var cv=$('#scopeCv');if(!cv)return;
  var core=EEInd.createScope(),W=core.W,H=core.H,msg=$('#scopeMsg'),log=$('#scopeLog'),logged={open:false,ground:false,charged:false};
  cv.style.touchAction='none';
  function say(s){if(msg.textContent!==s)msg.textContent=s}
  function addLog(key,html){if(logged[key])return;logged[key]=true;var d=document.createElement('div');d.className='mid';d.style.cssText='font-size:22px;line-height:1.4;padding:8px 12px;border-radius:12px;background:rgba(255,255,255,.07)';d.innerHTML=html;log.appendChild(d)}
  function reset(){core.reset();logged={open:false,ground:false,charged:false};log.innerHTML='';say('막대를 가까이 가져가기 전에는 금속박이 거의 벌어지지 않아요.')}
  figLoop('sc-scope',cv,W,H,function(c,dt){
    core.step(dt);core.draw(c);
    var i=core.info(),neg=i.sig<0;
    if(i.saw.open)addLog('open','<b>① 대전체를 가까이</b> 금속박이 벌어져요 (멀리 하면 오므라들어요)');
    if(i.saw.ground)addLog('ground','<b>② 손가락을 대면</b> 금속박이 오므라들어요 (전자가 땅으로 나가거나 땅에서 들어와요)');
    if(i.saw.charged)addLog('charged','<b>③ 손가락 → 막대 순서로 치우면</b> 금속박이 다시 벌어져요 (검전기가 '+(i.Q>0?'(+)':'(−)')+'로 대전)');
    if(i.grounded&&i.pol>.3)say(neg?'손가락이 땅과 이어져서 전자가 금속박에서 땅으로 빠져나가요.':'손가락이 땅과 이어져서 땅에서 전자가 들어와요.');
    else if(!i.grounded&&i.pol<.03&&Math.abs(i.Q)>=1.6&&i.phi>.25)say('대전체를 치웠는데도 금속박이 벌어져 있어요. 검전기 전체가 '+(i.Q>0?'(+)':'(−)')+'전기를 띠게 됐어요.');
    else if(i.pol>.3)say('대전체가 가까워서 금속박이 벌어져요. 전자(−)가 이동했어요.');
  });
  cv.addEventListener('pointerdown',function(e){var p=toCv(cv,e,W,H);if(core.down(p.x,p.y)){cv.setPointerCapture(e.pointerId);e.preventDefault()}});
  cv.addEventListener('pointermove',function(e){var p=toCv(cv,e,W,H);core.move(p.x,p.y)});
  function up(){core.up()}cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  $$('#scopeSig .btn[data-sig]').forEach(function(b){b.addEventListener('click',function(){core.setSig(+b.dataset.sig);$$('#scopeSig .btn[data-sig]').forEach(function(x){x.classList.toggle('sel',x===b)})})});
  $('#scopeRe').addEventListener('click',reset);
  window.__ee2=window.__ee2||{};window.__ee2.scope=core;
})();
}catch(e){console.warn(e)}

/* ============================================================
   6. 확인 문제 그림 (예: 깡통과 대전체) — 풀 때는 아무 전하 표시 없이, 정답 보기에서만 나타남
   ============================================================ */
try{
(function(){
  function qfig(svgId,sceneId,sig){
    var sv=$('#'+svgId);if(!sv)return;
    var W=1120,H=250,cv=document.createElement('canvas');
    cv.className=sv.getAttribute('class')||'abs';cv.style.cssText=sv.getAttribute('style')||'';
    sv.parentNode.replaceChild(cv,sv);cv.id=svgId;
    var sc=$('#'+sceneId),rv=0,at=0,dir=sig<0?1:-1;
    figLoop(sceneId,cv,W,H,function(c,dt,t){
      var on=sc.classList.contains('show-ans');
      at+=((on?1:0)-at)*Math.min(1,dt*5);rv+=((on?1:0)-rv)*Math.min(1,dt*1.3);
      var f=cl((rv-.3)/.7,0,1);
      c.clearRect(0,0,W,H);
      var cx=700,cy=130,w=380,h=146;
      canFig(c,{cx:cx,cy:cy,w:w,h:h,k:dir*f,atoms:at,band:at,t:t,scale:.74});
      rodPlain(c,250,cy+4,36,196);
      txt2(c,'대전체',250,246,'#E3D6C9',26);
      txt2(c,'알루미늄 깡통',cx,cy+h/2+34,'#C9D3DE',26);
      if(on&&f>.95){
        c.save();c.globalAlpha=sm((rv-.85)/.15);
        if(sig<0){pill(c,'가까운 쪽 (+)',cx-w/2+84,cy-h/2-16,'#FF8A65',22);pill(c,'먼 쪽 (−)',cx+w/2-72,cy-h/2-16,'#64D2FF',22)}
        else{pill(c,'가까운 쪽 (−)',cx-w/2+84,cy-h/2-16,'#64D2FF',22);pill(c,'먼 쪽 (+)',cx+w/2-72,cy-h/2-16,'#FF8A65',22)}
        c.restore();
      }
    },{enter:function(){rv=0;at=0}});
  }
  qfig('qsideSvg','sc-q-side',-1);
  qfig('qmoveSvg','sc-q-move',1);
})();
}catch(e){console.warn(e)}

/* ---------- 표지 모션: 풍선에 끌려 일어나는 알루미늄박 ---------- */
COVER=function(c,W,H,t){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#05090f');g.addColorStop(1,'#0b1624');c.fillStyle=g;c.fillRect(0,0,W,H);
  sparkles(c,W,H,t,46,'#8fd0ff',5);
  /* 풍선이 천천히 다가왔다 멀어진다 */
  var u=.5-.5*Math.cos(t*.7),bx=1560-u*300,by=300+Math.sin(t*1.1)*10+u*20,BR=110;
  var hx=1180,hy=640,FL=440,lift=Math.pow(u,1.1)*1.12+.03*Math.sin(t*2);
  var P=[[hx,hy]],n=9,i,ang;for(i=1;i<=n;i++){ang=lift*Math.pow(i/n,1.35);P.push([P[i-1][0]+Math.cos(ang)*FL/n,P[i-1][1]-Math.sin(ang)*FL/n])}
  c.fillStyle='rgba(255,255,255,.07)';c.fillRect(1040,hy+12,780,6);
  c.lineCap='round';c.lineJoin='round';
  c.strokeStyle='#7d8791';c.lineWidth=20;c.beginPath();c.moveTo(P[0][0],P[0][1]);for(i=1;i<P.length;i++)c.lineTo(P[i][0],P[i][1]);c.stroke();
  c.strokeStyle='#d6dde5';c.lineWidth=14;c.beginPath();c.moveTo(P[0][0],P[0][1]);for(i=1;i<P.length;i++)c.lineTo(P[i][0],P[i][1]);c.stroke();
  c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=4;c.beginPath();c.moveTo(P[0][0],P[0][1]-3);for(i=1;i<P.length;i++)c.lineTo(P[i][0],P[i][1]-3);c.stroke();
  /* 풍선 */
  c.save();c.translate(bx,by);
  c.strokeStyle='rgba(235,235,240,.7)';c.lineWidth=3;c.beginPath();c.moveTo(0,BR*1.03);c.bezierCurveTo(8,BR+50,-10,BR+90,4,BR+150);c.stroke();
  var bg2=c.createRadialGradient(-BR*.35,-BR*.4,BR*.1,0,0,BR*1.15);bg2.addColorStop(0,'#FFC2D6');bg2.addColorStop(.55,'#F76C9A');bg2.addColorStop(1,'#C93C70');
  c.beginPath();c.ellipse(0,0,BR*.92,BR*1.05,0,0,6.2832);c.fillStyle=bg2;c.fill();c.strokeStyle='rgba(120,20,55,.5)';c.lineWidth=3;c.stroke();
  c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(-BR*.4,-BR*.5,BR*.13,BR*.28,.6,0,6.2832);c.fill();
  [[-.42,.18],[.38,.1],[-.1,.52],[.15,-.4]].forEach(function(p){chg(c,p[0]*BR,p[1]*BR,15,-1)});
  c.restore();
  label(c,'문지르지 않은 알루미늄박',1400,hy+66,'rgba(220,228,238,.85)',28);
};

/* ---------- 정리 카드 안의 모션 (496×300) ---------- */
(function(){
  var CY=150;
  function cycle(t){return t%7}
  /* ① 전자의 이동: 대전체가 다가오면 전자만 먼 쪽으로 */
  function A(c,W,H,t){
    var T=cycle(t),near=ph(T,.4,1.6)*(1-ph(T,5.2,6.4)),k=ph(T,1.3,2.5)*(1-ph(T,5.0,6.2));
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    var rx=60+near*92;
    rodPlain(c,rx,CY,24,190,'#9fd0f2');for(var i=0;i<3;i++)chgFig(c,rx,CY-60+i*60,9,-1);
    canFig(c,{cx:322,cy:CY,w:300,h:160,k:k,atoms:1,band:0,t:t,scale:.55});
    if(k>.05&&k<.98)arr2(c,260,CY+120,340,CY+120,'#64D2FF',5);
    label(c,k>.5?'전자(−)만 이동':'원자핵은 제자리',322,32,k>.5?'#64D2FF':'#FF8A65',23);
  }
  /* ② 정전기 유도: 가까운 쪽 / 먼 쪽 전하 */
  function B(c,W,H,t){
    var T=cycle(t),near=ph(T,.3,1.3)*(1-ph(T,5.4,6.4)),k=ph(T,1.1,2.1)*(1-ph(T,5.2,6.2)),lab=ph(T,2.1,2.9)*(1-ph(T,5.0,5.6));
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    var rx=60+near*92;rodPlain(c,rx,CY,24,190,'#9fd0f2');for(var i=0;i<3;i++)chgFig(c,rx,CY-60+i*60,9,-1);
    canFig(c,{cx:322,cy:CY,w:300,h:160,k:k,atoms:1,band:1,t:t,scale:.55});
    c.save();c.globalAlpha=lab;
    pill(c,'다른 전기',250,CY-112,'#FF8A65',20);pill(c,'같은 전기',398,CY-112,'#64D2FF',20);
    c.restore();
  }
  /* ③ 인력: 깡통이 대전체 쪽으로 끌려옴 (인력 > 척력) */
  function Cf(c,W,H,t){
    var T=cycle(t),k=ph(T,.3,1.0)*(1-ph(T,5.6,6.4)),sh=-22*k+Math.sin(t*5)*1.2*k;
    c.fillStyle='rgba(255,255,255,.04)';c.fillRect(0,0,W,H);
    rodPlain(c,112,CY,24,190,'#9fd0f2');for(var i=0;i<3;i++)chgFig(c,112,CY-60+i*60,9,-1);
    canFig(c,{cx:332+sh,cy:CY-6,w:300,h:150,k:1,atoms:1,band:1,t:t,scale:.52});
    c.save();c.globalAlpha=ph(T,1.0,1.8)*(1-ph(T,5.4,6.2));
    arr2(c,236+sh,CY+104,160+sh,CY+104,'#FFD60A',9);label(c,'인력 (큼)',188+sh,CY+138,'#FFD60A',21);
    arr2(c,404+sh,CY+104,438+sh,CY+104,'#FF9F0A',5);label(c,'척력 (작음)',430+sh,CY+138,'#FF9F0A',19);
    c.restore();
  }
  END=[A,B,Cf];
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
