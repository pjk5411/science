/* 식물과 에너지 5차시 「양분의 저장과 이용」 · 장면 그림과 실험 연결
   실험: pl5-core.js 의 PL5.createDay · createRoute · createStore. 그림 도구는 PL1·PL5.
   과학 약속: 정답 낱말(녹말·설탕·체관·에너지)은 번호 빈칸이 열린 뒤에 그림에 나온다. 양분 알갱이는 체관에서, 물은 물관에서 움직인다.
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
bindLab('sc-day','#dyCv','#dyLog','#dyRe',function(){return PL5.createDay()});
bindLab('sc-route','#rtCv','#rtLog','#rtRe',function(){return PL5.createRoute()});
bindLab('sc-store','#stCv','#stLog','#stRe',function(){return PL5.createStore()});
}catch(e){console.error(e)}

try{
var TAU=6.28318;
function concept(scId,cvId,draw){
  var cv=$(cvId);if(!cv)return;var W=1120,H=760,c=hiDPI(cv,W,H),rf=0,t0=0,st=0,ok=function(){return false};
  function frame(t){c.clearRect(0,0,W,H);c.save();rr(c,0,0,W,H,18);c.clip();c.fillStyle='#0c1824';c.fillRect(0,0,W,H);draw(c,W,H,st,t,ok);c.restore()}
  function lp(ts){if(!t0)t0=ts;frame((ts-t0)/1000);rf=requestAnimationFrame(lp)}
  reg(scId,{enter:function(){t0=0;cancelAnimationFrame(rf);rf=requestAnimationFrame(lp)},leave:function(){cancelAnimationFrame(rf)},step:function(s){var b=window.BK?BK(scId,s):{st:s,ok:function(){return true}},same=b.st===st;st=b.st;ok=b.ok;if(!same)t0=0;frame(0)}});
}
var P = PL1, V = PL5, T = P.T, bx = P.box;
function el(c, x, y, rx, ry, rot, fill, line, lw) { c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = lw || 2; c.stroke(); } }
function cv3(c, p, col, w) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(p[0], p[1]); c.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]); c.stroke(); }
function hexa(c, x, y, r, col) { c.beginPath(); for (var i = 0; i < 6; i++) { var a = i / 6 * TAU; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = 'rgba(60,35,0,.8)'; c.lineWidth = 2; c.stroke(); }
/* 싹 튼 양파 : g 자란 정도 0~1, w 쭈글해진 정도 0~1 */
function sprout(c, x, y, k, g, w, t) {
  c.save(); c.translate(x, y); c.scale(k, k);
  /* 물컵 */
  bx(c, -108, 34, 216, 230, 18, 'rgba(140,200,255,.16)', 'rgba(225,240,255,.8)', 4); c.fillStyle = 'rgba(90,160,230,.35)'; c.fillRect(-104, 80, 208, 180);
  for (var i = -5; i <= 5; i++) cv3(c, [i * 8, 52, i * 14, 90, i * 6, 90 + 80 * g, i * 17 + Math.sin(t + i) * 3, 80 + 160 * g], '#efe3c4', 3);
  var n = 5;
  for (i = 0; i < n; i++) { var u = i / (n - 1) - .5, h = (90 + 260 * g) * (1 - Math.abs(u) * .6), sw = Math.sin(t * 1.3 + i) * 5; cv3(c, [u * 30, -70, u * 50, -70 - h * .5, u * 120 + sw, -70 - h * .7, u * 190 + sw, -70 - h], i % 2 ? '#7cc454' : '#579a3c', 15); }
  var sq = 1 - .16 * w;
  c.save(); c.translate(0, -2); c.scale(sq, 1 - .06 * w);
  c.beginPath(); c.moveTo(0, -84); c.bezierCurveTo(22, -62, 112, -40, 110, 14); c.bezierCurveTo(108, 56, 56, 68, 0, 68); c.bezierCurveTo(-56, 68, -108, 56, -110, 14); c.bezierCurveTo(-112, -40, -22, -62, 0, -84); c.closePath();
  var gr = c.createRadialGradient(-34, -20, 8, 0, 0, 122); gr.addColorStop(0, '#f8d690'); gr.addColorStop(1, '#a5621d'); c.fillStyle = gr; c.fill(); c.strokeStyle = '#734310'; c.lineWidth = 3; c.stroke();
  [-70, -36, 0, 36, 70].forEach(function (d) { cv3(c, [0, -80, d * .7, -48, d * 1.55, -20, d * 1.2, 56], 'rgba(120,66,12,.55)', 2); });
  for (i = 0; i < 16 * w; i++) { var px = -82 + ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*164), py = -16 + ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*64); cv3(c, [px, py, px + 6, py + 7, px - 3, py + 14, px + 4, py + 21], 'rgba(90,45,8,.75)', 2.4); }
  c.restore();
  c.restore();
}
concept('sc-look', '#lkCv', function (c, W, H, s, t) {
  c.fillStyle = P.lg(c, 0, 0, 0, H, [[0, '#2b4666'], [1, '#14222f']]); c.fillRect(0, 0, W, H);
  bx(c, 0, 640, W, 120, 0, '#6d4a2e'); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(0, 640, W, 8);
  if (s < 2) { sprout(c, 560, 380, 1, s >= 1 ? .5 : .05, 0, t); }
  else {
    sprout(c, 280, 420, .92, .18, 0, t); sprout(c, 790, 420, .92, 1, 1, t);
    arrow(c, 470, 400, 590, 400, '#fff', 10); bx(c, 190, 672, 180, 56, 14, 'rgba(8,14,22,.85)'); T(c, '처음', 280, 712, '#fff', 30); bx(c, 690, 672, 200, 56, 14, 'rgba(8,14,22,.85)'); T(c, '2주 뒤', 790, 712, '#fff', 30);
  }
  if (s >= 3) { el(c, 540, 170, 62, 62, 0, 'rgba(8,12,20,.92)', '#ffd60a', 5); T(c, '?', 540, 200, '#ffd60a', 84); }
});
/* 개념 1: 잎 세포 → 체관 → 여러 곳 */
concept('sc-c1', '#c1Cv', function (c, W, H, s, t, ok) {
  var night = s >= 2;
  c.fillStyle = P.lg(c, 0, 0, 0, H, night ? [[0, '#101a3a'], [1, '#1b2440']] : [[0, '#2f6288'], [1, '#1c3346']]); c.fillRect(0, 0, W, H);
  if (night) { el(c, 70, 70, 30, 30, 0, '#f2efd5'); el(c, 58, 62, 27, 27, 0, '#111b3b'); } else P.sun(c, 70, 70, 30, t);
  bx(c, 28, 140, 500, 420, 40, '#2f6b45', '#a9d98a', 8); T(c, '잎의 세포', 278, 194, '#fff', 34);
  el(c, 270, 370, 210, 130, -.06, '#4c9a3c', '#d6f0b8', 5);
  for (var i = -3; i <= 3; i++) bx(c, 270 + i * 50 - 17, 292 + Math.abs(i) * 14, 34, 46 - Math.abs(i) * 3, 8, '#2f7a33', '#9ad77a', 2);
  T(c, '엽록체', 270, 536, '#d6f0b8', 28);
  if (s === 1) { for (i = 0; i < 4; i++) hexa(c, 150 + i * 80, 372, 15, '#ffd60a'); arrow(c, 270, 392, 270, 420, '#fff', 7); }
  if (s >= 1) {
    var gn = s >= 2 ? 2 : 4;
    for (i = 0; i < gn; i++) { var gx = 150 + i * 80, gy = 448; el(c, gx, gy, 36, 27, .2, '#f4ecd0', '#9a8a55', 3); for (var j = 0; j < 4; j++) hexa(c, gx - 18 + j * 12, gy + (j % 2 ? 7 : -7), 7, '#ffd60a'); }
    bx(c, 140, 222, 260, 52, 14, 'rgba(8,14,22,.9)', '#ffd60a', 2); T(c, ok(1) ? (s >= 2 ? '녹말 (줄어요)' : '녹말 알갱이') : '잠시 저장', 270, 258, '#ffe98a', 28, 'center', 800, 240);
  }
  /* 줄기의 두 길 */
  bx(c, 640, 14, 190, 694, 30, '#4f8a34', '#a9d98a', 4);
  bx(c, 662, 34, 56, 654, 20, '#23486b', '#8fc4ff', 3); bx(c, 750, 34, 56, 654, 20, '#5a2e55', '#ffb4e0', 3);
  for (i = 0; i < 7; i++) { var y = 670 - ((t * 70 + i * 90) % 620); P.drop(c, 690, y, 8, '#9fd3ff'); }
  T(c, '물관', 690, 744, '#9fd3ff', 24); T(c, ok(3) ? '체관' : '?', 778, 744, '#ffb4e0', 24);
  if (s >= 2) {
    arrow(c, 500, 370, 590, 370, '#ffb4e0', 12);
    for (i = 0; i < 4; i++) { var f = (t * .35 + i / 4) % 1, px = 400 + f * 240, py = 380 - Math.sin(f * 3.14) * 16; hexa(c, px - 9, py, 11, '#ffd60a'); hexa(c, px + 9, py, 11, '#ffb347'); }
    bx(c, 130, 586, 320, 56, 14, 'rgba(8,14,22,.9)', '#ffb4e0', 2); T(c, ok(2) ? '녹말 → 설탕' : '바뀌어요 → ?', 290, 624, '#ffd6ef', 30, 'center', 800, 300);
  }
  if (s >= 3) { arrow(c, 590, 370, 748, 370, '#ffb4e0', 10); for (i = 0; i < 6; i++) { var yy = 380 + (s >= 4 && i % 2 ? -1 : 1) * ((t * 80 + i * 55) % 330); hexa(c, 770, yy, 10, '#ffd60a'); hexa(c, 786, yy, 10, '#ffb347'); } }
  if (s >= 4) {
    [[70, '자라는 끝'], [240, '열매·씨'], [600, '뿌리·감자']].forEach(function (d) { arrow(c, 812, d[0] + 34, 866, d[0] + 34, '#ffb4e0', 9); bx(c, 872, d[0], 228, 68, 16, 'rgba(8,14,22,.9)', '#ffd60a', 3); T(c, d[1], 986, d[0] + 45, '#fff', 30, 'center', 800, 210); });
  }
});
concept('sc-c2', '#c2Cv', function (c, W, H, s, t, ok) {
  var y = [20, 270, 520], cols = ['#ff9d8f', '#7cf29a', '#ffd60a'];
  for (var i = 0; i < 3; i++) { c.globalAlpha = s >= i + 1 ? 1 : .25; bx(c, 20, y[i], 1080, 220, 24, '#132438', s === i + 1 ? cols[i] : '#3b516e', s === i + 1 ? 6 : 2); c.globalAlpha = 1; }
  if (s >= 1) {
    el(c, 200, 108, 126, 68, -.1, '#c9643a', '#ffc9a6', 6); c.strokeStyle = '#8f3d1f'; c.lineWidth = 8; for (i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(200 + i * 30, 108 + (i % 2 ? 1 : -1) * 44); c.quadraticCurveTo(220 + i * 30, 108, 200 + i * 30, 108 - (i % 2 ? 1 : -1) * 12); c.stroke(); }
    T(c, '마이토콘드리아', 200, 232, '#ffd9c2', 26, 'center', 800, 320);
    hexa(c, 420, 130, 32, '#ffd60a'); arrow(c, 466, 130, 620, 130, '#fff', 12);
    var p = 1 + .08 * Math.sin(t * 4); c.save(); c.translate(720, 130); c.scale(p, p); c.beginPath(); for (i = 0; i < 16; i++) { var a = i / 16 * TAU, r = i % 2 ? 38 : 72; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fillStyle = '#ff9f43'; c.fill(); c.restore();
    T(c, ok(4) ? '에너지' : '?', 930, 144, '#ffb86b', 46, 'center', 900, 270);
  }
  if (s >= 2) {
    var g = .35 + .65 * Math.min(1, (t % 6) / 4);
    bx(c, 80, 450, 300, 24, 10, '#6d4a2e'); cv3(c, [230, 452, 225, 420, 240, 380, 232, 452 - 140 * g], '#69a84a', 10);
    P.leaf(c, 230, 452 - 80 * g, 110 * g, 66 * g, -2.7, { shadow: true }); P.leaf(c, 232, 452 - 120 * g, 110 * g, 66 * g, -.5, { shadow: true });
    hexa(c, 480, 380, 32, '#ffd60a'); arrow(c, 530, 380, 660, 380, '#fff', 12);
    T(c, '몸의 성분', 870, 364, '#b7f2a8', 42, 'center', 900, 400); T(c, '세포벽 · 단백질 …', 870, 424, '#fff', 32, 'center', 800, 400);
  }
  if (s >= 3) {
    V.crop(c, 'potato', 230, 630, 1.35); hexa(c, 480, 630, 32, '#ffd60a'); arrow(c, 440, 630, 380, 630, '#fff', 10);
    T(c, '남으면 저장', 870, 616, '#ffe98a', 42, 'center', 900, 400); T(c, '필요할 때 꺼내 써요', 870, 676, '#fff', 32, 'center', 800, 400);
  }
});
concept('sc-c3', '#c3Cv', function (c, W, H, s, t) {
  var R = [['뿌리', ['sweet'], '#e8a0b8'], ['줄기', ['potato', 'cane'], '#e8cf8a'], ['잎', ['onion'], '#f2c070'], ['열매', ['grape'], '#c9a7ff'], ['씨', ['soy', 'peanut'], '#ffe98a']];
  R.forEach(function (r, i) {
    var x = i < 3 ? 20 + i * 366 : 200 + (i - 3) * 366, y = i < 3 ? 20 : 384, on = s >= i + 1, hi = s === i + 1 || s >= 6;
    c.globalAlpha = on ? 1 : .22; bx(c, x, y, 348, 350, 24, hi ? '#1d3350' : '#132438', hi ? r[2] : '#3b516e', hi ? 6 : 2); T(c, r[0], x + 174, y + 58, r[2], 44);
    if (on) { if (r[1].length > 1) { V.crop(c, r[1][0], x + 96, y + 200, .95); V.crop(c, r[1][1], x + 256, y + 200, .95); } else V.crop(c, r[1][0], x + 174, y + (r[1][0] === 'onion' ? 190 : 180), r[1][0] === 'sweet' ? 1.45 : 1.05);
      if (s >= 6) { var lb = [['녹말'], ['녹말 · 설탕'], ['포도당'], ['포도당'], ['단백질 · 지방']][i][0]; bx(c, x + 24, y + 284, 300, 50, 12, '#0b1420', '#ffd60a', 2); T(c, lb, x + 174, y + 320, '#ffe98a', 30, 'center', 800, 280); } }
    c.globalAlpha = 1;
  });
});
concept('sc-unit', '#unCv', function (c, W, H, s, t) {
  var box4 = [[20, 20, '만들기', '1차시', '#7cf29a'], [575, 20, '조건', '2차시', '#ffd60a'], [575, 390, '호흡', '3·4차시', '#ff9d8f'], [20, 390, '옮기고 저장', '5차시', '#9fd3ff']];
  box4.forEach(function (b, i) {
    var x = b[0], y = b[1], on = s >= i + 1;
    c.globalAlpha = on ? 1 : .22; bx(c, x, y, 525, 350, 26, '#132438', s === i + 1 ? b[4] : '#3b516e', s === i + 1 ? 6 : 2);
    T(c, b[2], x + 30, y + 62, b[4], 42, 'left', 900, 330); T(c, b[3], x + 495, y + 58, '#cfe0ff', 28, 'right');
    if (on) {
      if (i === 0) { P.sun(c, x + 100, y + 170, 40, t); P.leaf(c, x + 180, y + 270, 240, 150, -.55, { shadow: true }); arrow(c, x + 150, y + 190, x + 236, y + 210, '#ffd60a', 10); hexa(c, x + 440, y + 220, 36, '#ffd60a'); }
      if (i === 1) { P.sun(c, x + 90, y + 190, 40, t); T(c, '빛의 세기', x + 90, y + 296, '#ffe98a', 27); for (var k = 0; k < 5; k++) { var px = x + 236 + ((Math.abs(Math.sin(k*12.9898+4.1)*43758.5453)%1)*80), py = y + 140 + ((Math.abs(Math.sin(k*78.233+1.3)*24634.6345)%1)*100) + Math.sin(t * 2 + k) * 6; el(c, px - 11, py, 9, 9, 0, '#e5675a'); el(c, px + 11, py, 9, 9, 0, '#e5675a'); el(c, px, py, 9, 9, 0, '#8b95a3'); } T(c, '이산화 탄소', x + 270, y + 296, '#cfe0ff', 27); bx(c, x + 430, y + 120, 26, 130, 13, '#e9eef4'); el(c, x + 443, y + 258, 27, 27, 0, '#ff6b5a'); bx(c, x + 436, y + 165, 14, 92, 7, '#ff6b5a'); T(c, '온도', x + 443, y + 324, '#ffb4a8', 27); }
      if (i === 2) { el(c, x + 200, y + 200, 140, 84, -.1, '#c9643a', '#ffc9a6', 6); c.strokeStyle = '#8f3d1f'; c.lineWidth = 8; for (var m = -3; m <= 3; m++) { c.beginPath(); c.moveTo(x + 200 + m * 34, y + 200 + (m % 2 ? 1 : -1) * 56); c.quadraticCurveTo(x + 220 + m * 34, y + 200, x + 200 + m * 34, y + 200 - (m % 2 ? 1 : -1) * 12); c.stroke(); } arrow(c, x + 350, y + 200, x + 400, y + 200, '#fff', 10); T(c, '에너지', x + 456, y + 212, '#ffb86b', 30, 'center', 900, 110); T(c, '낮에도 밤에도', x + 262, y + 326, '#fff', 30); }
      if (i === 3) { V.crop(c, 'sweet', x + 100, y + 200, .95); V.crop(c, 'grape', x + 262, y + 200, .95); V.crop(c, 'soy', x + 420, y + 200, .95); T(c, '뿌리 · 열매 · 씨 …', x + 262, y + 326, '#fff', 30); }
    }
    c.globalAlpha = 1;
  });
  if (s >= 2) arrow(c, 546, 195, 576, 195, '#fff', 10);
});

/* 표지: 해 질 무렵의 밭과 땅속 감자 (값·화살표·길은 그리지 않음) */
COVER = function (c, W, H, t) {
  c.fillStyle = P.lg(c, 0, 0, 0, 600, [[0, '#1b2a52'], [.65, '#7a5a86'], [1, '#e8a06a']]); c.fillRect(0, 0, W, 600);
  P.sun(c, 1800, 430, 44, t);
  c.fillStyle = P.lg(c, 0, 560, 0, H, [[0, '#6a4a30'], [1, '#2a1c13']]); c.fillRect(0, 560, W, H - 560);
  for (var i = 0; i < 420; i++) el(c, ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*W), 578 + ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*470), 2 + i % 5, 2 + i % 3, i, i % 2 ? 'rgba(150,115,80,.45)' : 'rgba(20,12,6,.45)');
  c.fillStyle = '#4d7a38'; c.beginPath(); c.moveTo(0, 566); for (var x = 0; x <= W; x += 40) c.lineTo(x, 556 + (x / 40 % 2) * 7); c.lineTo(W, 572); c.lineTo(0, 576); c.fill();
  function plant(px, k, ph) {
    c.save(); c.translate(px, 566); c.scale(k, k);
    var sw = Math.sin(t * .9 + ph) * 6;
    [[-90, 90, -170, 110], [20, 120, 70, 130], [100, 70, 190, 96], [-30, 80, -60, 150]].forEach(function (p) { cv3(c, [0, 6, p[0] * .3, 50, p[0] * .7, p[1] * .6, p[2] * .9, p[3]], '#cdb98a', 5); });
    V.crop(c, 'potato', -176, 122, .9); V.crop(c, 'potato', 78, 146, 1.05); V.crop(c, 'potato', 208, 108, .72); V.crop(c, 'potato', -64, 166, .66);
    [[-120, -190], [-40, -280], [70, -240], [130, -150], [0, -200]].forEach(function (p, j) {
      cv3(c, [0, 0, p[0] * .2, p[1] * .5, p[0] * .6 + sw, p[1] * .8, p[0] + sw, p[1]], '#4f8a34', 9);
      for (var q = 0; q < 3; q++) P.leaf(c, p[0] * (.55 + q * .22) + sw * .7, p[1] * (.55 + q * .22), 76, 52, (p[0] < 0 ? -2.6 : -.55) + (q - 1) * .7 + Math.sin(t + j + q) * .04, { shadow: true });
    });
    c.restore();
  }
  plant(1240, 1, 0); plant(1700, .72, 2); plant(560, .46, 4);
};
function endBg(c, w, h) { c.fillStyle = P.lg(c, 0, 0, 0, h, [[0, '#1d2f45'], [1, '#0b121c']]); c.fillRect(0, 0, w, h); }
END = [
  function (c, w, h, t) { endBg(c, w, h); P.leaf(c, 20, 140, 150, 100, -.3, { shadow: true }); bx(c, 190, 112, 200, 46, 16, '#5a2e55', '#ffb4e0', 3); for (var i = 0; i < 3; i++) { var x = 172 + (t * 70 + i * 78) % 236; hexa(c, x, 135, 11, '#ffd60a'); hexa(c, x + 17, 135, 11, '#ffb347'); } V.crop(c, 'potato', 438, 135, .6); T(c, '체관', 290, 210, '#ffb4e0', 34); T(c, '설탕', 290, 74, '#ffe98a', 34); },
  function (c, w, h, t) { endBg(c, w, h); hexa(c, 80, h / 2, 34, '#ffd60a'); arrow(c, 130, h / 2 - 20, 230, 80, '#fff', 8); arrow(c, 130, h / 2 + 20, 230, 222, '#fff', 8); var p = 1 + .1 * Math.sin(t * 4); c.save(); c.translate(310, 80); c.scale(p, p); c.beginPath(); for (var i = 0; i < 16; i++) { var a = i / 16 * TAU, r = i % 2 ? 22 : 44; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fillStyle = '#ff9f43'; c.fill(); c.restore(); T(c, '에너지', 420, 92, '#ffb86b', 32); P.leaf(c, 300, 250, 100, 64, -2.6, { shadow: true }); P.leaf(c, 300, 250, 110, 70, -.6, { shadow: true }); T(c, '자람', 440, 236, '#b7f2a8', 32); },
  function (c, w, h, t) { endBg(c, w, h); var k = ['sweet', 'potato', 'onion', 'grape', 'soy'], n = ['뿌리', '줄기', '잎', '열매', '씨']; for (var i = 0; i < 5; i++) { var x = i < 3 ? 86 + i * 162 : 167 + (i - 3) * 162, y = i < 3 ? 70 : 208; V.crop(c, k[i], x, y + Math.sin(t * 2 + i) * 3, .62); T(c, n[i], x, y + 80, '#fff', 28); } }
];
}catch(e){console.error(e)}
runScenes();
