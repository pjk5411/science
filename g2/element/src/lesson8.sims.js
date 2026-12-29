/* 물질의 구성 8차시 「이온의 이동」 · 장면 그림과 실험 연결
   실험: el8-core.js 의 EL8.createProbe · createKonjac · createGo. 글씨 도구는 EL1, 전자 모형은 EL4, 식 글씨는 EL7.
   과학 약속: 전선에는 전자, 수용액에는 이온이 움직인다. 용액 속에는 전자를 그리지 않는다.
   표지에는 전하·이온·화살표를 그리지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
try{
function bindLab(scId,cvId,logId,reId,make){
  var cv=$(cvId);if(!cv)return null;
  var c=hiDPI(cv,1120,760),core=make(),rf=0,lt=0,drag=false,log=$(logId);
  c=cv.getContext('2d');var d=rxD(cv);c.setTransform(d,0,0,d,0,0);
  Object.defineProperty(c,'font',{configurable:true,get:function(){return FONT_SET.get.call(this)},set:function(v){FONT_SET.set.call(this,String(v).replace(/(\d+(?:\.\d+)?)px/,function(m,n){n=+n;return (n<=30?Math.round(n*1.15):n)+'px'}))}});
  function lp(ts){var dt=Math.min(.05,(ts-(lt||ts))/1000);lt=ts;core.step(dt);core.draw(c);
    core.take().forEach(function(s){var e=document.createElement('div');e.style.cssText='font-size:26px;line-height:1.3;margin-top:3px;padding:4px 12px;border-radius:10px;background:rgba(255,255,255,.1)';e.innerHTML=s;log.appendChild(e);log.scrollTop=log.scrollHeight});
    rf=requestAnimationFrame(lp)}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*1120/r.width,(e.clientY-r.top)*760/r.height]}
  cv.addEventListener('pointerdown',function(e){var p=pos(e);if(core.down(p[0],p[1])){drag=true;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
  cv.addEventListener('pointermove',function(e){if(!drag)return;var p=pos(e);core.move(p[0],p[1])});
  function end(){if(!drag)return;drag=false;core.up()}
  cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  $(reId).addEventListener('click',function(){core.reset();if(log.children.length&&!log.lastChild.classList.contains('lgsep')){var e=document.createElement('div');e.className='lgsep';e.style.cssText='margin-top:6px;font-size:24px;color:rgba(255,255,255,.55);text-align:center;border-top:2px dashed rgba(255,255,255,.25);padding-top:6px';e.textContent='다시 시작';log.appendChild(e);log.scrollTop=log.scrollHeight}});
  var clr=$(reId.replace('Re','Clr'));if(clr)clr.addEventListener('click',function(){log.innerHTML=''});
  reg(scId,{enter:function(){lt=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(){core.draw(c)}});
  return core;
}
bindLab('sc-probe','#prCv','#prLog','#prRe',function(){return EL8.createProbe()});
bindLab('sc-konjac','#koCv','#koLog','#koRe',function(){return EL8.createKonjac()});
bindLab('sc-go','#goCv','#goLog','#goRe',function(){return EL8.createGo()});
}catch(e){console.error(e)}

try{
var TAU=6.28318,D2R=Math.PI/180;
/* AI 일러스트 PNG: 물 묻은 손 + 벽 콘센트 (assets/img/wet-hand.png) */
var WETHAND_IMG=new Image();WETHAND_IMG.src='../../assets/img/wet-hand.png';
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
function pulse(t){return .65+.35*Math.sin(t*3)}
function ring(c,t,x,y,r){c.save();c.strokeStyle='#ffd60a';c.lineWidth=5;c.globalAlpha=pulse(t);c.setLineDash([12,9]);c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();c.restore()}
function seg(c,x1,y1,x2,y2,col,w,dash){c.save();if(dash)c.setLineDash(dash);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore()}
function pill(c,s,x,y,col,px){c.font='800 '+px+'px Pretendard Variable, system-ui';var w=c.measureText(s).width+30,z=parseFloat((/([\d.]+)px/.exec(c.font)||[0,px])[1]);c.fillStyle='rgba(5,10,18,.9)';rr(c,x-w/2,y-z*1.05,w,z*1.5,12);c.fill();c.fillStyle=col;c.textAlign='center';c.fillText(s,x,y)}
function glow(c,x,y,r,col){var g=c.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(255,220,120,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}



var E = EL1, K = EL7, M = EL8, T = E.T, bx = E.box;
function panel(c, x, y, w, h, col) { bx(c, x, y, w, h, 22, 'rgba(255,255,255,.05)', col || 'rgba(255,255,255,.3)', 3); }
function eDot(c, x, y) { EL4.bead(c, 'e', x, y, 13); }
/* 꺾은선을 따라 f(0~1) 위치 */
function along(P, f) { var L = [], s = 0, i; for (i = 1; i < P.length; i++) { L.push(Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); s += L[i - 1]; } var d = f * s; for (i = 0; i < L.length; i++) { if (d <= L[i]) return [P[i][0] + (P[i + 1][0] - P[i][0]) * d / L[i], P[i][1] + (P[i + 1][1] - P[i][1]) * d / L[i]]; d -= L[i]; } return P[P.length - 1]; }
/* 회로와 수조. o.sol: 'salt' | 'sugar'. 왼쪽 전극이 (−). 전자는 전선에만 그린다 */
function cell(c, t, o) {
  var on = o.sol !== 'sugar', W1 = [[520, 118], [250, 118], [250, 330]], W2 = [[870, 330], [870, 118], [600, 118]], i;
  panel(c, 150, 300, 820, 330, 'rgba(200,225,255,.6)');
  bx(c, 154, 340, 812, 286, 18, 'rgba(90,160,240,.16)');
  M.wire(c, W1, '#8d97a5', 9); M.wire(c, W2, '#8d97a5', 9);
  bx(c, 230, 320, 40, 270, 8, '#aeb6c2', '#59636f', 2); bx(c, 850, 320, 40, 270, 8, '#aeb6c2', '#59636f', 2);
  bx(c, 520, 84, 80, 68, 10, '#27466b', '#fff', 3); T(c, '−', 538, 130, '#fff', 40); T(c, '+', 582, 130, '#ff9d8f', 40);
  T(c, '전지', 560, 60, '#fff', 30); M.bulb(c, 760, 100, 28, on);
  T(c, '(−)극', 250, 676, '#cfe0ff', 34); T(c, '(+)극', 870, 676, '#ff9d8f', 34);
  if (on) for (i = 0; i < 5; i++) { var f = (t * .12 + i / 5) % 1, p = along([[520, 118], [250, 118], [250, 300]], f), q = along([[870, 300], [870, 118], [600, 118]], f); eDot(c, p[0], p[1]); eDot(c, q[0], q[1]); }
  var cyc = (t % 6) / 6, al = Math.min(1, cyc * 8, (1 - cyc) * 8);
  for (i = 0; i < 10; i++) M.water(c, 320 + (i * 137) % 500, 380 + (i * 73) % 220, 14);
  if (o.sol === 'sugar') for (i = 0; i < 4; i++) { var y = 378 + i * 68; M.ion(c, 'Sugar', 360 + i * 56 + Math.sin(t * 1.6 + i) * 16, y, 30); M.ion(c, 'Sugar', 780 - i * 48 + Math.cos(t * 1.4 + i) * 16, y + 10, 30); }
  /* 양이온과 음이온은 서로 다른 줄에서 움직여 겹치지 않게 */
  else [['Na', 520, 720], ['Cl', 390, 590], ['Na', 600, 770], ['Cl', 350, 520]].forEach(function (row, r) { c.save(); c.globalAlpha = al; [row[1], row[2]].forEach(function (x0) { M.ion(c, row[0], x0 + (row[0] === 'Na' ? -1 : 1) * cyc * 200, 372 + r * 68, 29); }); c.restore(); });
}
concept('sc-look', '#lkCv', function (c, W, H, st, t) {
  var s = Math.max(1, st);
  panel(c, 40, 80, 500, 520); panel(c, 580, 80, 500, 520);
  c.save(); c.globalAlpha = s === 2 ? .35 : 1;
  if (WETHAND_IMG.complete && WETHAND_IMG.naturalWidth) { var wh = 450, ww = wh * WETHAND_IMG.naturalWidth / WETHAND_IMG.naturalHeight; c.drawImage(WETHAND_IMG, 290 - ww / 2, 92, ww, wh); }
  else { socket(c, 290, 300, 1.25); drop(c, 190, 470, 1); drop(c, 250, 505, .7); drop(c, 390, 480, .85); }
  c.restore();
  c.save(); c.globalAlpha = s === 1 ? .35 : 1; bottle(c, 830, 330, 1.15); c.restore();
  pill(c, '물 묻은 손은 위험', 290, 660, '#fff', 34); pill(c, '이온 음료', 830, 660, '#fff', 34);
  pill(c, s < 3 ? '전기와 무슨 관계일까?' : '무엇이 녹아 있을까?', 560, 732, '#ffd60a', 38);
});
concept('sc-c1', '#c1Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st);
  cell(c, t, { sol: s >= 4 ? 'sugar' : 'salt' });
  if (s === 1) pill(c, ok(1) ? '전류가 흘러 불이 켜져요' : '불이 켜졌어요', 560, 738, '#ffd60a', 38);
  if (s === 2) { ring(c, t, 250, 210, 70); ring(c, t, 870, 210, 70); pill(c, ok(2) ? '전선: 전자가 이동' : '전선에서는 무엇이 이동할까?', 560, 738, '#ffd60a', 38); }
  if (s === 3) { c.save(); c.strokeStyle = '#ffd60a'; c.lineWidth = 6; c.globalAlpha = pulse(t); c.setLineDash([14, 10]); c.strokeRect(286, 344, 546, 274); c.restore(); pill(c, '수용액: 이온이 이동', 560, 738, '#ffd60a', 38); }
  if (s >= 4) pill(c, '설탕물: 전류가 거의 흐르지 않아요', 560, 738, '#ff9d8f', 38);
});
concept('sc-c2', '#c2Cv', function (c, W, H, st, t, ok) {
  var s = Math.max(1, st), cyc = (t % 4) / 4, i;
  bx(c, 40, 220, 40, 320, 8, '#aeb6c2', '#59636f', 2); bx(c, 1040, 220, 40, 320, 8, '#aeb6c2', '#59636f', 2);
  T(c, '(−)극', 110, 190, '#cfe0ff', 40); T(c, '(+)극', 1010, 190, '#ff9d8f', 40);
  var showCu = s !== 2 || ok(3), showMn = s >= 2;
  function row(k, y, d, lab) { c.save(); c.globalAlpha = Math.min(1, cyc * 8, (1 - cyc) * 8); for (var i = 0; i < 3; i++) M.ion(c, k, 430 + i * 130 + d * cyc * 230, y, 50); c.restore(); if (lab) pill(c, lab, 560, y + 112, '#fff', 30); }
  if (s === 1) { var known = ok(3); if (known) row('Cu', 350, -1, '파란색 구리 이온'); else { for (i = 0; i < 3; i++) M.ion(c, 'Cu', 430 + i * 130, 350 + Math.sin(t * 2 + i) * 8, 50); pill(c, '파란색 구리 이온', 560, 462, '#fff', 30); } pill(c, known ? '(−)극 쪽으로' : '어느 쪽으로 갈까?', 560, 706, '#ffd60a', 40); }
  if (s === 2) { var k2 = ok(4); if (k2) row('MnO4', 350, 1, '보라색 과망가니즈산 이온'); else { for (i = 0; i < 3; i++) M.ion(c, 'MnO4', 430 + i * 130, 350 + Math.sin(t * 2 + i) * 8, 50); pill(c, '보라색 과망가니즈산 이온', 560, 462, '#fff', 30); } pill(c, k2 ? '(+)극 쪽으로' : '어느 쪽으로 갈까?', 560, 706, '#ffd60a', 40); }
  if (s >= 3) { row('Cu', 230, -1); row('MnO4', 500, 1); pill(c, s === 3 ? (ok(5) ? '반대 전하끼리 끌어당기는 전기력' : '반대 전하끼리 끌어당겨요') : '간 방향 → 띠고 있는 전하', 560, 706, '#ffd60a', 40); }
});
concept('sc-c3', '#c3Cv', function (c, W, H, st, t) {
  var s = Math.max(1, st), cyc = (t % 4) / 4, i, j;
  if (s === 1) { T(c, '(−)극 쪽', 130, 90, '#cfe0ff', 36); T(c, '(+)극 쪽', 990, 90, '#ff9d8f', 36);
    [['K', 180, -1], ['NO3', 370, 1], ['SO4', 560, 1]].forEach(function (v) { c.save(); c.globalAlpha = Math.min(1, cyc * 8, (1 - cyc) * 8); for (i = 0; i < 3; i++) M.ion(c, v[0], 430 + i * 130 + v[2] * cyc * 220, v[1], 48); c.restore(); T(c, M.ION[v[0]].n, 560, v[1] + 86, '#fff', 30); });
    pill(c, '색이 없을 뿐, 이동해요', 560, 730, '#ffd60a', 38); return; }
  if (s === 2) { for (j = 0; j < 4; j++) for (i = 0; i < 7; i++) M.ion(c, (i + j) % 2 ? 'Na' : 'Cl', 270 + i * 97 + Math.sin(t * 20 + i + j * 3) * 1.5, 190 + j * 97, 47); pill(c, '제자리에서 떨기만 해요', 560, 640, '#ffd60a', 40); pill(c, '고체 소금: 전류가 흐르지 않음', 560, 722, '#ff9d8f', 34); return; }
  if (s === 3) { for (i = 0; i < 24; i++) M.water(c, 80 + (i * 191) % 960 + Math.sin(t + i) * 12, 110 + (i * 137) % 500 + Math.cos(t * 1.2 + i) * 12, 22); for (i = 0; i < 10; i++) M.ion(c, i % 2 ? 'Na' : 'Cl', 150 + (i % 5) * 205 + Math.sin(t * 1.3 + i * 2) * 50, 220 + Math.floor(i / 5) * 270 + Math.cos(t * 1.1 + i) * 60, 50); pill(c, '흩어져 자유롭게 움직여요', 560, 722, '#ffd60a', 40); return; }
  if (WETHAND_IMG.complete && WETHAND_IMG.naturalWidth) { var wh = 510, ww = wh * WETHAND_IMG.naturalWidth / WETHAND_IMG.naturalHeight; c.drawImage(WETHAND_IMG, 340 - ww / 2, 106, ww, wh); }
  else { socket(c, 340, 300, 1.5); for (i = 0; i < 4; i++) drop(c, 180 + i * 110, 500 + (i % 2) * 40, .9); }
  panel(c, 640, 130, 440, 440); T(c, '땀방울 속', 860, 190, '#ffd60a', 34);
  for (i = 0; i < 8; i++) M.ion(c, i % 2 ? 'Na' : 'Cl', 730 + (i % 3) * 130 + Math.sin(t * 1.4 + i) * 20, 270 + Math.floor(i / 3) * 110 + Math.cos(t * 1.2 + i) * 16, 40);
  pill(c, '젖은 손으로 만지지 않아요', 560, 722, '#ff9d8f', 40);
});
concept('sc-sum', '#smCv', function (c, W, H, st, t) {
  var s = Math.max(1, st);
  var P = [[190, 200, '원소와 화합물', '#ffd60a'], [560, 200, '원자의 구조', '#9fd3ff'], [930, 200, '주기율표', '#7cf29a'], [330, 530, '원자·분자·이온', '#c9a7ff'], [790, 530, '이온의 이동', '#ff9d8f']];
  for (var i = 0; i < 4; i++) if (s > i + 1) { var a = P[i], b = P[i + 1]; seg(c, a[0], a[1], b[0], b[1], 'rgba(255,255,255,.35)', 5, [12, 10]); }
  P.forEach(function (p, i) {
    c.save(); c.globalAlpha = i < s ? 1 : .22; var x = p[0], y = p[1];
    panel(c, x - 165, y - 150, 330, 300, i === s - 1 ? '#ffd60a' : p[3]); bx(c, x - 163, y - 148, 326, 296, 20, '#0f1d2e');
    if (i === 0) { E.atom(c, 'O', x - 70, y - 30, 40); E.atom(c, 'H', x + 50, y - 46, 40); E.atom(c, 'H', x + 90, y + 6, 40); }
    if (i === 1) K.particle(c, x, y - 28, 3, 3, 100, t);
    if (i === 2) for (var r = 0; r < 4; r++) for (var q = 0; q < 6; q++) { if (r === 0 && q > 0 && q < 5) continue; bx(c, x - 123 + q * 42, y - 112 + r * 42, 36, 36, 6, q === 0 ? '#3f8f66' : q === 5 ? '#7a62b8' : '#38506e'); }
    if (i === 3) { K.ball(c, x - 100, y - 30, 30, K.COL.He, 'He'); K.mole(c, 'O2', x - 4, y - 30, 30, .3); M.ion(c, 'Na', x + 100, y - 30, 36); }
    if (i === 4) { var f = (t % 2.6) / 2.6; bx(c, x - 140, y - 100, 16, 140, 5, '#aeb6c2'); bx(c, x + 124, y - 100, 16, 140, 5, '#aeb6c2'); T(c, '−', x - 132, y - 108, '#cfe0ff', 34); T(c, '+', x + 132, y - 108, '#ff9d8f', 34); M.ion(c, 'Na', x - f * 80, y - 66, 30); M.ion(c, 'Cl', x + f * 80, y + 4, 30); }
    T(c, p[2], x, y + 118, '#fff', 32, 'center', 800, 310); c.restore();
  });
});

/* 콘센트 · 물방울 · 음료병 · 컵 (전하·이온은 그리지 않음) */
function socket(c, x, y, k) { c.save(); c.translate(x, y); c.scale(k, k); bx(c, -100, -100, 200, 200, 30, '#eef1f5', '#aab4c2', 4); c.fillStyle = '#d5dbe3'; c.beginPath(); c.arc(0, 0, 68, 0, TAU); c.fill(); c.fillStyle = '#39414d'; [-27, 27].forEach(function (a) { c.beginPath(); c.arc(a, 0, 13, 0, TAU); c.fill(); }); c.restore(); }
function drop(c, x, y, k) { c.save(); c.translate(x, y); c.scale(k, k); var g = c.createRadialGradient(-8, 4, 3, 0, 8, 34); g.addColorStop(0, '#eaf7ff'); g.addColorStop(1, '#3d8fd6'); c.fillStyle = g; c.beginPath(); c.moveTo(0, -38); c.bezierCurveTo(16, -10, 28, 0, 28, 16); c.bezierCurveTo(28, 34, 15, 44, 0, 44); c.bezierCurveTo(-15, 44, -28, 34, -28, 16); c.bezierCurveTo(-28, 0, -16, -10, 0, -38); c.fill(); c.restore(); }
function bottle(c, x, y, k) { c.save(); c.translate(x, y); c.scale(k, k); var g = c.createLinearGradient(-80, 0, 80, 0); g.addColorStop(0, '#5f9bd8'); g.addColorStop(.35, '#dcefff'); g.addColorStop(1, '#4a83bd'); c.fillStyle = g; c.beginPath(); c.moveTo(-34, -190); c.lineTo(34, -190); c.lineTo(34, -150); c.bezierCurveTo(78, -116, 80, -90, 80, -60); c.lineTo(80, 180); c.quadraticCurveTo(80, 205, 56, 205); c.lineTo(-56, 205); c.quadraticCurveTo(-80, 205, -80, 180); c.lineTo(-80, -60); c.bezierCurveTo(-80, -90, -78, -116, -34, -150); c.closePath(); c.fill(); bx(c, -38, -216, 76, 32, 7, '#2f6fb0'); bx(c, -80, -30, 160, 120, 0, '#fff'); T(c, '이온', 0, 20, '#1d5c9c', 40); T(c, '음료', 0, 68, '#1d5c9c', 40); c.restore(); }
function glass(c, x, y, k) { c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = 'rgba(120,185,250,.3)'; c.beginPath(); c.moveTo(-80, -50); c.lineTo(80, -50); c.lineTo(66, 120); c.lineTo(-66, 120); c.fill(); M.wire(c, [[-92, -110], [-70, 126], [70, 126], [92, -110]], '#dbe6f3', 5); c.restore(); }
/* 표지: 물컵 두 개에 전극과 전구 (어느 컵에 불이 켜지는지는 보여 주지 않음) */
COVER = function (c, W, H, t) {
  var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#152c48'); g.addColorStop(1, '#060a14'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (var i = 0; i < 60; i++) { c.fillStyle = 'rgba(255,255,255,' + (.12 + .3 * Math.abs(Math.sin(t * .8 + i))) + ')'; c.beginPath(); c.arc(((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*1920), ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*720), 1.8, 0, TAU); c.fill(); }
  [1190, 1620].forEach(function (x, j) {
    var y = 540 + Math.sin(t * .8 + j * 2) * 5;
    M.wire(c, [[x - 34, y - 10], [x - 34, y - 250], [x, y - 270]], '#8d97a5', 8); M.wire(c, [[x + 34, y - 10], [x + 34, y - 250], [x, y - 270]], '#8d97a5', 8);
    M.bulb(c, x, y - 312, 42, false); glass(c, x, y, 1.5); M.wire(c, [[x - 34, y - 10], [x - 34, y + 110]], '#aeb6c2', 16); M.wire(c, [[x + 34, y - 10], [x + 34, y + 110]], '#aeb6c2', 16);
    for (var k = 0; k < 5; k++) { c.strokeStyle = 'rgba(220,240,255,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(x - 70 + k * 34, y + 140 - ((t * 24 + k * 47 + j * 30) % 150), 5, 0, TAU); c.stroke(); }
  });
};
function endBg(c, w, h) { var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1d2f45'); g.addColorStop(1, '#0b121c'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
END = [
  function (c, w, h, t) { endBg(c, w, h); var x = w / 2; M.bulb(c, x, 66, 30, true); bx(c, x - 190, 130, 380, 110, 16, 'rgba(90,160,240,.25)', '#dbe6f3', 3); for (var i = 0; i < 3; i++) { M.ion(c, 'Na', x - 110 + i * 110 + Math.sin(t * 2 + i) * 20, 164, 24); M.ion(c, 'Cl', x - 70 + i * 90 - Math.sin(t * 2 + i) * 20, 212, 24); } T(c, '이온이 있으면 전류', x, 285, '#ffd60a', 32, 'center', 800, w - 20); },
  function (c, w, h, t) { endBg(c, w, h); var x = w / 2, f = (t % 2.6) / 2.6; bx(c, 30, 60, 22, 170, 6, '#aeb6c2'); bx(c, w - 52, 60, 22, 170, 6, '#aeb6c2'); T(c, '−', 41, 46, '#cfe0ff', 40); T(c, '+', w - 41, 46, '#ff9d8f', 40); M.ion(c, 'Cu', x - f * 150, 100, 38); M.ion(c, 'MnO4', x + f * 150, 195, 38); T(c, '반대 전하 쪽으로', x, 285, '#ffd60a', 32); },
  function (c, w, h, t) { endBg(c, w, h); var x = w / 2; ['Cu', 'MnO4', 'K', 'NO3'].forEach(function (k, i) { M.ion(c, k, x - 150 + i * 100, 130 + Math.sin(t * 2 + i) * 14, 40); }); T(c, '색이 있든 없든 이동', x, 285, '#ffd60a', 32); }
];
}catch(e){console.error(e)}
runScenes();
