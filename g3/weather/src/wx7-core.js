/* 날씨와 기후 변화 7차시 실험 core (교사 화면과 학생 태블릿이 함께 씀) · 전역 WX7
   - createFlask : 마개를 닫은 플라스틱 플라스크를 끌어 드라이어 앞(따뜻함)·실온·찬물 속으로 옮김. 김이 서렸다 사라짐.
                   [분자 보기]로 1초 동안 물에서 나가는(증발) 분자 수와 들어오는(응결) 분자 수를 봄. 포화에서도 둘 다 0이 아니고 같음.
   - createDew   : 그래프 위 공기 점을 끌어 식히거나(←) 수증기를 더함(↑). 곡선에 닿으면 물방울이 생기고, 더 식히면 곡선을 따라 내려가며
                   넘치는 수증기는 물방울이 됨. 다시 데우면 물방울이 먼저 증발함(지나온 길에 따라 달라짐). 물방울이 생긴 온도를 기록해 비교.
   - createDay   : 해를 끌어 하루의 시각을 옮기면 기온·이슬점·상대 습도 선이 그려짐. 맑은 날과 비 오는 날을 겹쳐 봄(예시 자료).
   모형(화면에 식은 보이지 않음):
     포화 수증기압 es(T) = 6.1121 × e^((18.678 − T/234.5)·T/(257.14+T)) hPa (Buck 식)  → 0 ℃ 6.1, 20 ℃ 23.4, 40 ℃ 73.8 (교과서 값과 같음)
     증발 빠르기 ∝ es(물의 온도), 응결 빠르기 ∝ 공기의 수증기압 e → 포화(e = es)에서 둘이 같아 수증기량이 그대로
     물 분자 수 전체(아래 물 + 수증기 + 벽의 물방울)는 그대로 둠.
   공기를 그릇·스펀지로 그리지 않음(공기가 수증기를 「담는」 것이 아님). 시간은 빠르게 돌림(화면에 밝힘).
   이 차시에서 다루지 않음: 공기 덩어리 상승·단열 팽창·구름(8차시), 강수, 절대 습도, 습한 공기의 무게.
   공통 틀: step(dt) · draw(c) · down(x,y) · move(x,y) · up() · take() · info() · reset() · 캔버스 1120×760
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
var F = 'Pretendard Variable, Pretendard, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 24) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function rr(c, x, y, w, h, r, fill) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } }
function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
function tagBox(c, s, x, y, col, px, bg) { px = px || 20; c.font = '700 ' + px + 'px ' + F; var w = c.measureText(s).width + 22; rr(c, x - w / 2, y - px * 1.05, w, px * 1.55, 9, bg || 'rgba(10,14,22,.85)'); txt(c, s, x, y, col, px); }
function arw(c, x1, y1, x2, y2, col, w) { var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.max(10, w * 2.4), bx = x2 - ux * h, by = y2 - uy * h;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * h * .55, by + ux * h * .55); c.lineTo(bx + uy * h * .55, by - ux * h * .55); c.closePath(); c.fill(); }
function f1(v) { return (Math.round(v * 10) / 10).toFixed(1); }
function btn(c, b, s, on, dis) {
  rr(c, b.x, b.y, b.w, b.h, 16, dis ? 'rgba(255,255,255,.08)' : on ? '#ffd60a' : '#0a84ff');
  txt(c, s, b.x + b.w / 2, b.y + b.h / 2 + 9, dis ? 'rgba(255,255,255,.4)' : on ? '#1d1d1f' : '#fff', 24, 'center', 800);
}
function inB(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
/* 시드 고정 난수(mulberry32): 격자점(i*.618, i*.377) 대신 고른 랜덤 분포로 흩어지게 */
function rng32(seed) { var s = seed >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ---------- 모형 ---------- */
function es(T) { return 6.1121 * Math.exp((18.678 - T / 234.5) * (T / (257.14 + T))); }
function td(e) { var a = -40, b = 60; for (var i = 0; i < 40; i++) { var m = (a + b) / 2; if (es(m) < e) a = m; else b = m; } return (a + b) / 2; }
function rh(T, e) { return e / es(T) * 100; }
/* 기온-수증기압 그래프 (곡선 · 눈금) */
function curvePlot(c, G, o) {
  o = o || {};
  var gx = function (T) { return G.x0 + (G.x1 - G.x0) * (T - G.t0) / (G.t1 - G.t0); }, gy = function (e) { return G.y0 - (G.y0 - G.y1) * e / G.e1; };
  c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1;
  for (var T = G.t0; T <= G.t1; T += G.tg) { c.beginPath(); c.moveTo(gx(T), G.y1); c.lineTo(gx(T), G.y0); c.stroke(); }
  for (var e = G.eg; e <= G.e1; e += G.eg) { c.beginPath(); c.moveTo(G.x0, gy(e)); c.lineTo(G.x1, gy(e)); c.stroke(); }
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2; c.beginPath(); c.moveTo(G.x0, G.y1 - 12); c.lineTo(G.x0, G.y0); c.lineTo(G.x1 + 8, G.y0); c.stroke();
  var px = o.px || 20;
  for (T = G.t0; T <= G.t1; T += G.tl || G.tg * 2) txt(c, String(T), gx(T), G.y0 + px + 8, '#c8d2dc', px, 'center', 600);
  for (e = 0; e <= G.e1; e += G.el || G.eg * 2) txt(c, String(e), G.x0 - 10, gy(e) + 7, '#c8d2dc', px, 'right', 600);
  txt(c, '수증기압(hPa)', G.x0 - 6, G.y1 - 22, '#c8d2dc', px, 'left', 700); txt(c, '기온(℃)', G.x1 + 6, G.y0 + px * 2 + 18, '#c8d2dc', px, 'right', 700);
  /* 곡선 위쪽(갈 수 없는 쪽) 옅게 */
  if (o.shade) { c.fillStyle = 'rgba(100,210,255,.07)'; c.beginPath(); c.moveTo(G.x0, G.y1); for (T = G.t0; T <= G.t1 + .01; T += .5) c.lineTo(gx(T), Math.max(G.y1, gy(es(T)))); c.lineTo(G.x1, G.y1); c.closePath(); c.fill(); }
  c.strokeStyle = o.col || '#64d2ff'; c.lineWidth = o.w || 5; c.lineJoin = 'round'; c.beginPath(); var first = true;
  for (T = G.t0; T <= G.t1 + .01; T += .25) { var y = gy(es(T)); if (y < G.y1) break; if (first) { c.moveTo(gx(T), y); first = false; } else c.lineTo(gx(T), y); }
  c.stroke();
  return { gx: gx, gy: gy };
}

/* ============================================================
   1. 마개를 닫은 플라스크 (드라이어 · 실온 · 찬물)
   ============================================================ */
function createFlask() {
  var W = 1120, H = 760, BASE = 560, NTOT = 420, K = 1.6;   /* 수증기압 1 hPa = 분자 1.6개(모형) */
  var B = { cap: { x: 24, y: 676, w: 220, h: 62 }, mol: { x: 258, y: 676, w: 220, h: 62 } };
  var S, out = [], t = 0, P = [], DR = [];
  for (var i = 0; i < 160; i++) P.push({ u: Math.random(), v: Math.random(), a: Math.random() * 6.28, s: .2 + Math.random() * .4 });
  for (i = 0; i < 90; i++) { var side = i % 2 ? 1 : -1, hh = Math.random(); DR.push({ side: side, h: hh, o: Math.random(), r: 2 + Math.random() * 3.2 }); }
  function reset() { S = { fx: 560, T: 22, e: 8, D: 0, closed: false, mol: false, drag: null, f: {}, satNoted: false, evR: 0, cdR: 0, acc: 0, moved: false, hint: 0 }; }
  reset();
  function say(s) { out.push(s); }
  function zone() { return S.fx < 360 ? 'hot' : S.fx > 800 ? 'cold' : 'room'; }
  function Tenv() { var z = zone(); return z === 'hot' ? 38 : z === 'cold' ? 6 : 22; }
  function nv() { return Math.round(S.e * K); }
  function nd() { return Math.round(S.D * K); }
  function step(dt) {
    t += dt;
    if (!S.closed) return;
    S.T += (Tenv() - S.T) * Math.min(1, 0.9 * dt);
    var E = es(S.T), n = 6, k = 0.6;
    for (var j = 0; j < n; j++) {
      var d = k * (E - S.e) * dt / n;
      if (d > 0) { var fromD = Math.min(S.D, d); S.D -= fromD; }   /* 데우면 벽의 물방울이 먼저 증발 */
      else S.D -= d;                                              /* 넘치는 수증기는 벽에 응결 */
      S.e += d;
    }
    if (S.D < 1e-4) S.D = 0;
    /* 1초 동안 나가는·들어오는 분자 수(모형): 증발 ∝ es(물의 온도), 응결 ∝ e */
    S.evR = Math.round(E * .9); S.cdR = Math.round(S.e * .9);
    var sat = Math.abs(E - S.e) < .35;
    if (sat && !S.satNoted && zone() === 'room' && S.D === 0) { S.satNoted = true; say('물이 더 줄지 않아요. 수증기량이 더 늘지 않는 이 상태를 <b>포화</b>라고 해요. [분자 보기]로 증발이 멈췄는지 확인해요.'); }
    if (sat && S.mol && !S.f.sat) { S.f.sat = 1; say('포화일 때도 1초 동안 <b>나가는 분자 ' + S.evR + '개 = 들어오는 분자 ' + S.cdR + '개</b>예요. 증발은 멈추지 않고, 응결과 같은 빠르기로 계속돼요.'); }
    if (S.D * K > 4 && !S.f.fog) { S.f.fog = 1; say('찬물에 넣자 플라스크 안쪽이 <b>뿌옇게</b> 흐려졌어요. 수증기가 응결해 작은 물방울이 됐어요. (' + f1(S.T) + ' ℃)'); }
    if (S.f.fog && !S.f.clear && S.D === 0 && zone() !== 'cold') { S.f.clear = 1; say('따뜻하게 하자 벽의 물방울이 다시 <b>증발</b>해 맑아졌어요. (' + f1(S.T) + ' ℃)'); }
  }
  function flaskPath(c, x) { c.beginPath(); c.moveTo(x - 30, BASE - 270); c.lineTo(x + 30, BASE - 270); c.lineTo(x + 30, BASE - 190); c.lineTo(x + 105, BASE - 14); c.quadraticCurveTo(x + 110, BASE, x + 94, BASE); c.lineTo(x - 94, BASE); c.quadraticCurveTo(x - 110, BASE, x - 105, BASE - 14); c.lineTo(x - 30, BASE - 190); c.closePath(); }
  function halfW(y) { var top = BASE - 190; if (y < top) return 30; return 30 + (y - top) / (190 - 14) * 75; }
  function draw(c) {
    c.clearRect(0, 0, W, H); c.fillStyle = '#0c1824'; c.fillRect(0, 0, W, H);
    /* 탁자 */
    var tg = c.createLinearGradient(0, BASE, 0, BASE + 18); tg.addColorStop(0, '#a37a4f'); tg.addColorStop(1, '#6b4a2c'); c.fillStyle = tg; c.fillRect(0, BASE, W, 18);
    c.strokeStyle = 'rgba(40,24,10,.35)'; c.lineWidth = 1.5; for (var gx = 30; gx < W; gx += 90) { c.beginPath(); c.moveTo(gx, BASE + 6); c.lineTo(gx + 50, BASE + 6); c.stroke(); }
    var bgw = c.createLinearGradient(0, 0, 0, BASE); bgw.addColorStop(0, '#0d1b2b'); bgw.addColorStop(1, '#16283a'); c.fillStyle = bgw; c.fillRect(0, 0, W, BASE);
    /* 드라이어 (왼쪽) */
    var hot = zone() === 'hot' && S.closed;
    c.save(); c.translate(60, 330);
    var dg = c.createLinearGradient(0, -42, 0, 42); dg.addColorStop(0, '#e7eaef'); dg.addColorStop(1, '#a9b0ba');
    rr(c, -10, 30, 46, 120, 14, '#8f97a2'); rr(c, -6, 36, 38, 108, 12, '#b9bfc8');
    rr(c, -40, -42, 150, 84, 40, dg); rr(c, 104, -32, 46, 64, 12, '#7d8692'); c.strokeStyle = 'rgba(30,40,55,.55)'; c.lineWidth = 3; for (var gr = -20; gr <= 20; gr += 13) { c.beginPath(); c.moveTo(114, gr); c.lineTo(146, gr); c.stroke(); }
    rr(c, -30, -34, 100, 12, 6, 'rgba(255,255,255,.35)'); c.fillStyle = '#e0533a'; c.beginPath(); c.arc(14, 0, 8, 0, 6.2832); c.fill();
    c.restore();
    for (var k = 0; k < 4; k++) { var yy = 300 + k * 20, ph = (t * 1.6 + k * .3) % 1; c.strokeStyle = 'rgba(255,159,67,' + (.25 + .35 * (1 - ph)) + ')'; c.lineWidth = 4; c.beginPath(); for (var xx = 0; xx <= 120; xx += 6) { var X = 215 + xx + ph * 30, Y = yy + Math.sin(xx * .1 - t * 8 + k) * 5; if (xx) c.lineTo(X, Y); else c.moveTo(X, Y); } c.stroke(); }
    tagBox(c, '드라이어 · 따뜻한 바람', 190, 500, '#ffb067', 21);
    /* 찬물 수조 (오른쪽) 뒤판 */
    rr(c, 790, 330, 310, BASE - 330 + 6, 10, 'rgba(140,200,255,.10)'); c.strokeStyle = 'rgba(190,225,255,.55)'; c.lineWidth = 3; c.beginPath(); c.roundRect(790, 330, 310, BASE - 330 + 6, 10); c.stroke();
    txt(c, '찬물(얼음물)', 945, 316, '#8fd0ff', 22, 'center', 800);
    
    /* 플라스크 */
    var x = S.fx;
    c.save(); flaskPath(c, x); var gl = c.createLinearGradient(x - 100, 0, x + 100, 0); gl.addColorStop(0, 'rgba(200,225,255,.20)'); gl.addColorStop(.35, 'rgba(235,245,255,.07)'); gl.addColorStop(1, 'rgba(200,225,255,.16)'); c.fillStyle = gl; c.fill(); c.clip();
    /* 아래 물 */
    var wy = BASE - 44, wgr = c.createLinearGradient(0, wy, 0, BASE); wgr.addColorStop(0, 'rgba(110,185,255,.62)'); wgr.addColorStop(1, 'rgba(40,110,210,.7)'); c.fillStyle = wgr; c.fillRect(x - 120, wy, 240, 60); c.strokeStyle = 'rgba(220,245,255,.85)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 100, wy); c.lineTo(x + 100, wy); c.stroke();
    /* 분자 보기 */
    if (S.mol && S.closed) {
      var N = Math.min(P.length, nv());
      for (var j = 0; j < N; j++) { var p = P[j]; p.a += (Math.random() - .5) * .6; p.u += Math.cos(p.a) * p.s * .012; p.v += Math.sin(p.a) * p.s * .012; if (p.u < 0 || p.u > 1) { p.u = Math.max(0, Math.min(1, p.u)); p.a = Math.PI - p.a; } if (p.v < 0 || p.v > 1) { p.v = Math.max(0, Math.min(1, p.v)); p.a = -p.a; }
        var py = BASE - 262 + p.v * (262 - 56), hw = halfW(py) - 12, px = x - hw + p.u * 2 * hw; dot(c, px, py, 5, '#9fe7ff'); }
      /* 물 표면: 나가는 분자(위로) · 들어오는 분자(아래로) */
      for (j = 0; j < 3; j++) { var ax = x - 60 + j * 60, ph2 = (t * 1.2 + j * .33) % 1;
        c.globalAlpha = 1 - ph2; arw(c, ax - 10, wy - 4 - ph2 * 40, ax - 10, wy - 26 - ph2 * 40, '#ffd60a', 4); arw(c, ax + 12, wy - 44 + ph2 * 30, ax + 12, wy - 22 + ph2 * 30, '#64d2ff', 4); c.globalAlpha = 1; }
    }
    /* 벽의 물방울 · 김 */
    var nD = Math.min(DR.length, Math.round(S.D * K * 1.4));
    if (S.D > 0) { c.fillStyle = 'rgba(235,245,255,' + Math.min(.45, S.D * .05) + ')'; c.fillRect(x - 120, BASE - 280, 240, 240); }
    for (j = 0; j < nD; j++) { var d = DR[j], yy2 = BASE - 250 + d.h * 190, hw2 = halfW(yy2) - 4 - d.o * 6; dot(c, x + d.side * hw2, yy2, d.r, 'rgba(255,255,255,.85)'); }
    c.restore();
    c.strokeStyle = S.drag ? '#ffd60a' : 'rgba(220,235,255,.85)'; c.lineWidth = 4; flaskPath(c, x); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 20, BASE - 258); c.lineTo(x - 20, BASE - 196); c.lineTo(x - 80, BASE - 40); c.stroke(); c.lineCap = 'butt';
    /* 마개 */
    if (S.closed) { rr(c, x - 36, BASE - 300, 72, 36, 8, '#e05a3a'); rr(c, x - 28, BASE - 296, 56, 8, 4, 'rgba(255,255,255,.28)'); } else { rr(c, x + 70, BASE - 330, 72, 36, 8, '#e05a3a'); txt(c, '마개', x + 150, BASE - 304, '#ffb3a0', 18, 'left', 700); }
    /* 찬물 앞면 */
    var wg = c.createLinearGradient(0, 420, 0, BASE); wg.addColorStop(0, 'rgba(120,200,255,.42)'); wg.addColorStop(1, 'rgba(40,110,200,.42)'); c.fillStyle = wg; c.fillRect(791, 420, 308, BASE - 420);
    c.strokeStyle = 'rgba(210,240,255,.8)'; c.lineWidth = 3; c.beginPath(); c.moveTo(791, 420); c.quadraticCurveTo(870, 414, 945, 420); c.quadraticCurveTo(1020, 426, 1099, 420); c.stroke();
    for (k = 0; k < 3; k++) { var ix = 820 + k * 90, iy = 428 + (k % 2) * 16 + Math.sin(t * 1.3 + k) * 2, ig = c.createLinearGradient(ix, iy, ix + 44, iy + 36); ig.addColorStop(0, 'rgba(245,252,255,.85)'); ig.addColorStop(1, 'rgba(170,215,245,.6)'); rr(c, ix, iy, 44, 36, 8, ig); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; c.beginPath(); c.roundRect(ix, iy, 44, 36, 8); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.moveTo(ix + 8, iy + 8); c.lineTo(ix + 20, iy + 8); c.stroke(); }
    /* 온도 · 손잡이 */
    tagBox(c, '플라스크 안 ' + f1(S.closed ? S.T : 22) + ' ℃', x, BASE - 340, '#ffd60a', 22);
    if (!S.moved && S.closed) { c.globalAlpha = .55 + .45 * Math.sin(t * 4); txt(c, '↔ 플라스크를 끌어요', x, BASE + 70, '#ffd60a', 22, 'center', 800); c.globalAlpha = 1; }
    /* 분자 수 */
    if (S.mol && S.closed) {
      rr(c, 500, 600, 600, 140, 14, 'rgba(255,255,255,.07)');
      txt(c, '1초 동안 (모형)', 520, 632, '#c8d2dc', 19, 'left', 700);
      txt(c, '↑ 나가는 분자 ' + S.evR + '개', 520, 668, '#ffd60a', 24, 'left', 800); txt(c, '↓ 들어오는 분자 ' + S.cdR + '개', 820, 668, '#8fd0ff', 24, 'left', 800);
      var npool = NTOT - nv() - nd();
      txt(c, '수증기 ' + nv() + ' · 벽 물방울 ' + nd() + ' · 아래 물 ' + npool + ' = 모두 ' + NTOT + '개 (그대로)', 520, 712, '#e8edf2', 19, 'left', 700);
      txt(c, '분자 크기·수 과장', 1090, 734, 'rgba(255,255,255,.5)', 16, 'right', 600);
    }
    btn(c, B.cap, S.closed ? '마개 닫음' : '마개 닫기', false, S.closed);
    btn(c, B.mol, S.mol ? '분자 숨기기' : '분자 보기', S.mol, !S.closed);
    txt(c, '시간은 빠르게 · 온도는 예시', 1100, 36, 'rgba(255,255,255,.6)', 18, 'right', 600);
  }
  function down(x, y) {
    if (inB(B.cap, x, y)) { if (!S.closed) { S.closed = true; S.T = 22; S.e = 8; say('마개를 닫았어요. 물이 증발해 플라스크 안 수증기가 늘어나요.'); } return false; }
    if (inB(B.mol, x, y)) { if (S.closed) { S.mol = !S.mol; } return false; }
    if (Math.abs(x - S.fx) < 120 && y > BASE - 310 && y < BASE + 10) {
      if (!S.closed) { if (S.hint++ % 3 === 0) say('먼저 [마개 닫기]를 눌러요.'); return false; }
      S.drag = { dx: S.fx - x }; return true;
    }
    return false;
  }
  function move(x) { if (!S.drag) return; S.fx = Math.max(150, Math.min(960, x + S.drag.dx)); S.moved = true; }
  return { step: step, draw: draw, down: down, move: move, up: function () { S.drag = null; },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: (S.f.sat ? 1 : 0) + (S.f.fog ? 1 : 0) + (S.f.clear ? 1 : 0) }; }, reset: reset };
}

/* ============================================================
   2. 그래프 위 공기 점 (식히기 · 수증기 더하기 · 물방울 생기는 온도)
   ============================================================ */
function createDew() {
  var W = 1120, H = 760;
  var G = { x0: 110, x1: 740, y0: 650, y1: 80, t0: 0, t1: 40, e1: 80, tg: 5, eg: 10, tl: 10, el: 20 };
  var S, out = [], t = 0, P;
  /* 입자 자리를 한 번만 정해 둔다: 수증기 분자(시드 7007) · 물방울(시드 7017) — 대각선 줄 없이 고른 랜덤 분포 */
  var rv = rng32(7007), MV = []; for (var ii = 0; ii < 110; ii++) MV.push({ a: rv(), b: rv(), ph: rv() * 6.283, sp: .5 + rv() * .9 });
  var rd = rng32(7017), DRP = []; for (ii = 0; ii < 90; ii++) DRP.push({ a: rd(), b: rd(), r: rd() });
  var MK = ['①', '②', '③', '④', '⑤', '⑥'];
  function reset() { S = { T: 30, Wt: 17, drag: null, moved: false, recs: [], wasL: false, clearNote: false }; }
  reset();
  function say(s) { out.push(s); }
  function e() { return Math.min(S.Wt, es(S.T)); }
  function L() { return Math.max(0, S.Wt - es(S.T)); }
  function step(dt) { t += dt; }
  function check(prevT, prevW) {
    var l = L();
    if (l > 1e-6 && !S.wasL) {
      var cooled = S.T < prevT - 1e-6, T0 = cooled ? td(S.Wt) : S.T, E0 = cooled ? S.Wt : es(S.T);
      var same = S.recs.some(function (r) { return Math.abs(r.e - E0) < .6; });
      if (!same && S.recs.length < 6) S.recs.push({ T: T0, e: E0 });
      var k = S.recs.length;
      if (cooled) say((same ? '' : MK[(k - 1) % 6] + ' ') + '수증기압 <b>' + f1(E0) + ' hPa</b>인 공기를 식히자 <b>약 ' + Math.round(T0) + ' ℃</b>에서 물방울이 생기기 시작해요.');
      else say((same ? '' : MK[(k - 1) % 6] + ' ') + '기온 ' + Math.round(T0) + ' ℃에서 수증기를 더하자 수증기압이 <b>' + f1(E0) + ' hPa</b>가 되며 포화, 물방울이 생겨요.');
      S.clearNote = false;
    }
    if (S.wasL && l <= 1e-6 && !S.clearNote) { S.clearNote = true; say('다시 데우자 물방울이 먼저 <b>증발</b>했어요. 물방울이 다 사라진 온도는 약 ' + Math.round(td(S.Wt)) + ' ℃, 물방울이 생기기 시작한 온도와 같아요.'); }
    if (l > 1e-6 && S.T < prevT - .5 && !S.downNote) { S.downNote = true; say('곡선을 넘어갈 수는 없어요. 더 식히면 곡선을 따라 내려가고, 넘치는 수증기는 계속 <b>물방울</b>이 돼요.'); }
    S.wasL = l > 1e-6;
  }
  function draw(c) {
    c.clearRect(0, 0, W, H); c.fillStyle = '#0c1824'; c.fillRect(0, 0, W, H);
    P = curvePlot(c, G, { shade: S.moved });
    var gx = P.gx, gy = P.gy;
    txt(c, '포화 수증기압 곡선', gx(33), gy(es(33)) - 18, '#64d2ff', 22, 'right', 800);
    /* 기록한 점 */
    S.recs.forEach(function (r, i) { c.strokeStyle = 'rgba(255,214,10,.55)'; c.setLineDash([6, 6]); c.lineWidth = 2; c.beginPath(); c.moveTo(gx(r.T), gy(r.e)); c.lineTo(gx(r.T), G.y0); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#ffd60a'; c.beginPath(); c.moveTo(gx(r.T), gy(r.e) - 10); c.lineTo(gx(r.T) + 9, gy(r.e)); c.lineTo(gx(r.T), gy(r.e) + 10); c.lineTo(gx(r.T) - 9, gy(r.e)); c.closePath(); c.fill();
      txt(c, MK[i % 6] + ' ' + Math.round(r.T) + ' ℃', gx(r.T) - 12, gy(r.e) - 14, '#ffd60a', 20, 'right', 800); });
    var ex = gx(S.T), ey = gy(e()), wy = gy(S.Wt);
    if (L() > 0) { c.strokeStyle = '#fff'; c.setLineDash([5, 6]); c.lineWidth = 3; c.beginPath(); c.moveTo(ex, ey); c.lineTo(ex, wy); c.stroke(); c.setLineDash([]); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; c.beginPath(); c.arc(ex, wy, 12, 0, 6.2832); c.stroke();
      tagBox(c, '물방울로 ' + f1(L()) + ' hPa만큼', Math.min(G.x1 - 110, ex + 120), (ey + wy) / 2 + 8, '#fff', 19); }
    dot(c, ex, ey, 15, S.drag ? '#ffd60a' : '#ff9f0a'); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(ex, ey, 15, 0, 6.2832); c.stroke();
    if (!S.moved) { c.globalAlpha = .6 + .4 * Math.sin(t * 4); arw(c, ex - 30, ey, ex - 110, ey, '#ffd60a', 5); arw(c, ex, ey - 30, ex, ey - 100, '#ffd60a', 5);
      txt(c, '← 식히기', ex - 70, ey + 40, '#ffd60a', 22, 'center', 800); txt(c, '↑ 수증기 더하기', ex + 16, ey - 90, '#ffd60a', 22, 'left', 800); c.globalAlpha = 1;
      txt(c, '공기 점을 끌어요', ex, ey + 80, '#ffd60a', 22, 'center', 800); }
    /* 오른쪽: 공기 모습 */
    var X = 790, Y = 90; rr(c, X, Y, 310, 330, 16, 'rgba(255,255,255,.06)');
    var n = Math.min(110, Math.round(e() * 1.3));
    for (var i = 0; i < n; i++) { var p = MV[i]; dot(c, X + 22 + p.a * 266 + Math.cos(t * p.sp + p.ph) * 7, Y + 14 + p.b * 196 + Math.sin(t * p.sp * .85 + p.ph * 1.7) * 5, 4.5, '#9fe7ff'); }
    var nl = Math.min(90, Math.round(L() * 2.2));
    for (i = 0; i < nl; i++) { var d = DRP[i]; dot(c, X + 24 + d.a * 260, Y + 254 + d.b * 36, 3 + Math.floor(d.r * 3), 'rgba(255,255,255,.9)'); }
    txt(c, '● 수증기 분자(과장)', X + 14, Y + (nl ? 240 : 316), '#9fe7ff', 18, 'left', 700);
    if (nl) txt(c, '○ 물방울', X + 296, Y + 322, '#fff', 18, 'right', 700);
    if (S.moved) {
      var lines = [['기온', f1(S.T) + ' ℃', '#ffb067'], ['수증기압', f1(e()) + ' hPa', '#9fe7ff'], ['곡선의 값', f1(es(S.T)) + ' hPa', '#64d2ff'], ['물방울', L() > 0 ? '생김' : '없음', L() > 0 ? '#fff' : '#a1a1a8']];
      lines.forEach(function (q, j) { var y = 500 + j * 62; txt(c, q[0], X + 2, y, '#c8d2dc', 20, 'left', 700); txt(c, q[1], X + 308, y, q[2], 28, 'right', 900); if (j === 2) txt(c, '포화 수증기압', X + 2, y + 24, '#8fb3cc', 14, 'left', 600); });
    } else txt(c, '끌어 보면 값이 보여요', X + 155, 520, 'rgba(255,255,255,.55)', 22, 'center', 700);
    txt(c, '눈금 값은 계산값 · 분자 수 과장', 1100, 740, 'rgba(255,255,255,.5)', 16, 'right', 600);
  }
  function inv(x, y) { return [G.t0 + (x - G.x0) / (G.x1 - G.x0) * (G.t1 - G.t0), (G.y0 - y) / (G.y0 - G.y1) * G.e1]; }
  function down(x, y) {
    var ex = P ? P.gx(S.T) : 0, ey = P ? P.gy(e()) : 0, wy = P ? P.gy(S.Wt) : 0;
    if (Math.hypot(x - ex, y - ey) < 60 || Math.hypot(x - ex, y - wy) < 50) { var v = inv(x, y); S.drag = { dT: S.T - v[0], dW: S.Wt - v[1] }; return true; }
    return false;
  }
  function move(x, y) {
    if (!S.drag) return; var v = inv(x, y), pT = S.T, pW = S.Wt;
    var nT = Math.max(0, Math.min(40, v[0] + S.drag.dT)), nW = Math.max(2, Math.min(78, v[1] + S.drag.dW)); S.moved = true;
    /* 잘게 나눠 따라가며 물방울이 생기는·사라지는 순간을 놓치지 않음 */
    var n = 10; for (var i = 1; i <= n; i++) { var oT = S.T; S.T = pT + (nT - pT) * i / n; S.Wt = pW + (nW - pW) * i / n; check(oT); }
  }
  return { step: step, draw: draw, down: down, move: move, up: function () { S.drag = null; },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: S.recs.length }; }, reset: reset };
}

/* ============================================================
   3. 하루 동안 기온 · 이슬점 · 상대 습도 (예시 자료)
   ============================================================ */
function dayT(h, rain) { var lo = rain ? 15.5 : 12, hi = rain ? 17.5 : 24, A = hi - lo; h = ((h % 24) + 24) % 24;
  if (h >= 6 && h <= 15) return lo + A * (1 - Math.cos(Math.PI * (h - 6) / 9)) / 2;
  var u = ((h - 15 + 24) % 24) / 15; return hi - A * (1 - Math.cos(Math.PI * u)) / 2; }
function dayE(rain) { return rain ? 17.4 : 12.0; }
function createDay() {
  var W = 1120, H = 760, X0 = 100, X1 = 1020, GY0 = 700, GY1 = 300, NP = 96;
  var BR = { x: 856, y: 14, w: 240, h: 56 };
  var S, out = [], t = 0;
  function reset() { S = { h: 0, rain: false, vis: [new Array(NP + 1).fill(false), new Array(NP + 1).fill(false)], drag: false, moved: false, done: [false, false] }; }
  reset();
  function say(s) { out.push(s); }
  var hx = function (h) { return X0 + (X1 - X0) * h / 24; };
  var yT = function (T) { return GY0 - (GY0 - GY1) * T / 30; }, yR = function (r) { return GY0 - (GY0 - GY1) * r / 100; };
  function mark() { var k = Math.round(S.h * 4), v = S.vis[S.rain ? 1 : 0]; v[k] = true; if (k > 0) v[k - 1] = v[k - 1] || false;
    var cnt = v.filter(Boolean).length, d = S.rain ? 1 : 0;
    if (!S.done[d] && cnt >= NP * .9) { S.done[d] = true; summary(d); } }
  function summary(d) {
    var rain = !!d, best = [0, 0], worst = [0, 200];
    for (var k = 0; k <= NP; k++) { var h = k / 4, r = rh(dayT(h, rain), dayE(rain)); if (r > best[1]) best = [h, r]; if (r < worst[1]) worst = [h, r]; }
    say((rain ? '<b>비 오는 날</b>' : '<b>맑은 날</b>') + ' · 상대 습도가 가장 높은 때 약 ' + Math.round(best[0]) + '시(' + Math.round(best[1]) + ' %), 가장 낮은 때 약 ' + Math.round(worst[0]) + '시(' + Math.round(worst[1]) + ' %) · 이슬점은 하루 내내 약 ' + Math.round(td(dayE(rain))) + ' ℃' + (rain ? ' · 맑은 날보다 상대 습도가 높아요' : ' · 기온과 상대 습도가 반대로 움직여요'));
  }
  function line(c, fn, d, col, w, dash) {
    var v = S.vis[d]; c.save(); c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; if (dash) c.setLineDash(dash); c.beginPath(); var pen = false;
    for (var k = 0; k <= NP; k++) { if (!v[k]) { pen = false; continue; } var x = hx(k / 4), y = fn(k / 4); if (pen) c.lineTo(x, y); else { c.moveTo(x, y); pen = true; } }
    c.stroke(); c.restore();
  }
  function draw(c) {
    c.clearRect(0, 0, W, H);
    var day = S.h >= 6 && S.h <= 18, light = day ? Math.sin(Math.PI * (S.h - 6) / 12) : 0;
    var sky = S.rain ? 'rgb(' + Math.round(40 + 50 * light) + ',' + Math.round(48 + 55 * light) + ',' + Math.round(60 + 60 * light) + ')' : 'rgb(' + Math.round(8 + 40 * light) + ',' + Math.round(14 + 110 * light) + ',' + Math.round(34 + 170 * light) + ')';
    var dusk = (S.h > 4.5 && S.h < 7.5) ? 1 - Math.abs(S.h - 6) / 1.5 : (S.h > 16.5 && S.h < 19.5) ? 1 - Math.abs(S.h - 18) / 1.5 : 0;
    var sg = c.createLinearGradient(0, 0, 0, 236); sg.addColorStop(0, sky); sg.addColorStop(1, S.rain ? 'rgb(' + Math.round(70 + 40 * light) + ',' + Math.round(78 + 40 * light) + ',' + Math.round(90 + 45 * light) + ')' : 'rgb(' + Math.round(20 + 90 * light + 150 * dusk) + ',' + Math.round(34 + 100 * light + 70 * dusk) + ',' + Math.round(70 + 120 * light) + ')');
    c.fillStyle = sg; c.fillRect(0, 0, W, 236); c.fillStyle = '#0c1824'; c.fillRect(0, 236, W, H - 236);
    if (!day && !S.rain) { for (var si = 0; si < 40; si++) { var stx = (((Math.abs(Math.sin(si*12.9898+4.1)*43758.5453)%1)*W+31)%W), sty = (((Math.abs(Math.sin(si*78.233+1.3)*24634.6345)%1)*150+17)%150); c.fillStyle = 'rgba(255,255,255,' + (.35 + .45 * Math.abs(Math.sin(t * 1.5 + si))) + ')'; c.fillRect(stx, sty, 2 + (si % 3 === 0 ? 1 : 0), 2 + (si % 3 === 0 ? 1 : 0)); } }
    /* 먼 산과 마을 */
    c.fillStyle = S.rain ? '#2c3a3e' : (day ? '#2a5a3a' : '#0f2a22'); c.beginPath(); c.moveTo(0, 206); c.lineTo(0, 170); c.quadraticCurveTo(140, 120, 300, 176); c.quadraticCurveTo(470, 126, 640, 172); c.quadraticCurveTo(820, 120, 960, 168); c.quadraticCurveTo(1040, 140, W, 176); c.lineTo(W, 206); c.closePath(); c.fill();
    var gg2 = c.createLinearGradient(0, 200, 0, 236); gg2.addColorStop(0, S.rain ? '#46584a' : '#3a7a34'); gg2.addColorStop(1, S.rain ? '#2c3a2e' : '#1f4a1e'); c.fillStyle = gg2; c.fillRect(0, 204, W, 32);
    [[110, 38], [420, 30], [760, 34], [1000, 28]].forEach(function (hs) { var hx0 = hs[0], hy0 = 206; c.fillStyle = day ? '#d9c8a8' : '#3a4350'; c.fillRect(hx0 - 20, hy0 - hs[1] * .6, 40, hs[1] * .6); c.fillStyle = day ? '#9b4a3a' : '#2a2f3a'; c.beginPath(); c.moveTo(hx0 - 28, hy0 - hs[1] * .6); c.lineTo(hx0, hy0 - hs[1]); c.lineTo(hx0 + 28, hy0 - hs[1] * .6); c.closePath(); c.fill(); if (!day) { c.fillStyle = '#ffd98a'; c.fillRect(hx0 - 8, hy0 - hs[1] * .45, 10, 9); } });
    /* 해 · 달 */
    var sx = hx(S.h), sy = day ? 200 - 160 * light : 70;
    if (S.rain) { for (var k = 0; k < 4; k++) { var cxp = 160 + k * 260 + Math.sin(t * .2 + k) * 20; [[-70, 8, 56, 26], [-20, -8, 66, 32], [40, 6, 60, 28], [90, 12, 48, 22]].forEach(function (b) { var cg = c.createRadialGradient(cxp + b[0] - 8, 56 + b[1] - 10, 4, cxp + b[0], 56 + b[1], b[2]); cg.addColorStop(0, 'rgba(190,198,212,.92)'); cg.addColorStop(1, 'rgba(120,130,148,.9)'); c.fillStyle = cg; c.beginPath(); c.ellipse(cxp + b[0], 56 + b[1], b[2], b[3], 0, 0, 6.283); c.fill(); }); }
      c.strokeStyle = 'rgba(160,200,255,.6)'; c.lineWidth = 2; for (k = 0; k < 40; k++) { var rx = (((Math.abs(Math.sin(k*12.9898+4.1)*43758.5453)%1)*W+t * 60)%W), ry = 90 + ((((Math.abs(Math.sin(k*78.233+1.3)*24634.6345)%1)*110+t * 300)%110)); c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 4, ry + 14); c.stroke(); } }
    if (day) { var g = c.createRadialGradient(sx, sy, 6, sx, sy, 60); g.addColorStop(0, 'rgba(255,214,10,.6)'); g.addColorStop(1, 'rgba(255,214,10,0)'); c.fillStyle = g; c.beginPath(); c.arc(sx, sy, 60, 0, 6.283); c.fill();
      if (!S.rain) { c.strokeStyle = 'rgba(255,224,90,.7)'; c.lineWidth = 3; c.lineCap = 'round'; for (var ra = 0; ra < 12; ra++) { var an = ra * Math.PI / 6 + t * .15; c.beginPath(); c.moveTo(sx + Math.cos(an) * 36, sy + Math.sin(an) * 36); c.lineTo(sx + Math.cos(an) * 48, sy + Math.sin(an) * 48); c.stroke(); } c.lineCap = 'butt'; }
      var sgm = c.createRadialGradient(sx - 8, sy - 8, 4, sx, sy, 28); sgm.addColorStop(0, '#fff3a0'); sgm.addColorStop(1, S.rain ? 'rgba(255,200,10,.55)' : '#ffc20a'); c.fillStyle = sgm; c.beginPath(); c.arc(sx, sy, 28, 0, 6.283); c.fill(); }
    else { var mg = c.createRadialGradient(sx, sy, 10, sx, sy, 56); mg.addColorStop(0, 'rgba(232,227,200,.35)'); mg.addColorStop(1, 'rgba(232,227,200,0)'); c.fillStyle = mg; c.beginPath(); c.arc(sx, sy, 56, 0, 6.283); c.fill();
      var mm2 = c.createRadialGradient(sx - 6, sy - 6, 4, sx, sy, 26); mm2.addColorStop(0, '#f6f2dc'); mm2.addColorStop(1, '#cfc9a8'); c.fillStyle = mm2; c.beginPath(); c.arc(sx, sy, 24, 0, 6.283); c.fill(); dot(c, sx + 8, sy - 6, 5, 'rgba(160,150,120,.5)'); dot(c, sx - 8, sy + 8, 4, 'rgba(160,150,120,.45)'); }
    if (S.drag) { c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(sx, sy, 36, 0, 6.283); c.stroke(); }
    if (!S.moved) { c.globalAlpha = .6 + .4 * Math.sin(t * 4); txt(c, '해(달)를 좌우로 끌어 시각을 옮겨요 →', sx + 50, sy + 10, '#ffd60a', 22, 'left', 800); c.globalAlpha = 1; }
    btn(c, BR, S.rain ? '맑은 날로' : '비 오는 날로', S.rain, false);
    /* 그래프 */
    c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1;
    for (var T = 5; T <= 30; T += 5) { c.beginPath(); c.moveTo(X0, yT(T)); c.lineTo(X1, yT(T)); c.stroke(); }
    for (var h = 0; h <= 24; h += 3) { c.beginPath(); c.moveTo(hx(h), GY1); c.lineTo(hx(h), GY0); c.stroke(); txt(c, h + '시', hx(h) + (h === 0 ? 26 : h === 24 ? -26 : 0), GY0 + 28, '#c8d2dc', 19, 'center', 600); }
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2; c.beginPath(); c.moveTo(X0, GY1 - 8); c.lineTo(X0, GY0); c.lineTo(X1, GY0); c.lineTo(X1, GY1 - 8); c.stroke();
    for (T = 0; T <= 30; T += 10) txt(c, String(T), X0 - 10, yT(T) + 7, '#ffb067', 19, 'right', 600);
    for (var r = 0; r <= 100; r += 20) txt(c, String(r), X1 + 10, yR(r) + 7, '#8fd0ff', 19, 'left', 600);
    txt(c, '기온·이슬점(℃)', X0 - 90, GY1 - 18, '#ffb067', 19, 'left', 700); txt(c, '상대 습도(%)', X1 + 100, GY1 - 18, '#8fd0ff', 19, 'right', 700);
    [1, 0].forEach(function (d) { if (d === (S.rain ? 1 : 0)) return; c.globalAlpha = .45; drawDay(c, d); c.globalAlpha = 1; });
    drawDay(c, S.rain ? 1 : 0);
    /* 지금 시각 */
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(sx, GY1); c.lineTo(sx, GY0); c.stroke(); c.setLineDash([]);
    if (S.moved) {
      var Tn = dayT(S.h, S.rain), en = dayE(S.rain), rn = rh(Tn, en);
      dot(c, sx, yT(Tn), 8, '#ffb067'); dot(c, sx, yT(td(en)), 8, '#5ee0c0'); dot(c, sx, yR(rn), 8, '#64aaff');
      var hh = Math.floor(S.h), mm = Math.round((S.h - hh) * 60); if (mm === 60) { hh++; mm = 0; }
      var bx = Math.max(20, Math.min(W - 740, sx - 360));
      rr(c, bx, 244, 720, 46, 12, 'rgba(10,14,22,.9)');
      txt(c, (hh % 24) + '시' + (mm ? ' ' + mm + '분' : '') + ' · 기온 ' + f1(Tn) + ' ℃ · 이슬점 ' + f1(td(en)) + ' ℃ · 습도 ' + Math.round(rn) + ' %', bx + 360, 276, '#fff', 19, 'center', 800);
    }
    txt(c, '예시 자료 (' + (S.rain ? '비 오는 날' : '맑은 날') + ')', 14, 30, 'rgba(255,255,255,.85)', 19, 'left', 700);
  }
  function drawDay(c, d) {
    var rain = !!d, e0 = dayE(rain);
    line(c, function (h) { return yT(dayT(h, rain)); }, d, '#ffb067', rain ? 4 : 5, rain ? [14, 8] : null);
    line(c, function () { return yT(td(e0)); }, d, '#5ee0c0', 4, [4, 7]);
    line(c, function (h) { return yR(rh(dayT(h, rain), e0)); }, d, '#64aaff', rain ? 4 : 5, rain ? [14, 8] : null);
    var v = S.vis[d], last = -1; for (var k = NP; k >= 0; k--) if (v[k]) { last = k; break; }
    if (last >= 0) { var h = last / 4, al = hx(h) > X1 - 170 ? 'right' : 'left', lx = al === 'right' ? hx(h) - 12 : hx(h) + 8, pre = rain ? '비·' : '';
      txt(c, pre + '기온', lx, yT(dayT(h, rain)) - 10, '#ffb067', 18, al, 800); txt(c, pre + '이슬점', lx, yT(td(e0)) + 22, '#5ee0c0', 18, al, 800); txt(c, pre + '상대 습도', lx, yR(rh(dayT(h, rain), e0)) - 10, '#64aaff', 18, al, 800); }
  }
  function setH(x) { var nh = Math.max(0, Math.min(24, (x - X0) / (X1 - X0) * 24)), k0 = Math.round(S.h * 4), k1 = Math.round(nh * 4), v = S.vis[S.rain ? 1 : 0];
    for (var k = Math.min(k0, k1); k <= Math.max(k0, k1); k++) v[k] = true; S.h = nh; mark(); }
  function down(x, y) {
    if (inB(BR, x, y)) { S.rain = !S.rain; say(S.rain ? '비 오는 날 자료로 바꿨어요. 맑은 날 선은 옅게 남아요.' : '맑은 날 자료로 바꿨어요.'); if (S.moved) S.vis[S.rain ? 1 : 0][Math.round(S.h * 4)] = true; return false; }
    if (y < 236 || y > GY1 - 40 && y < GY0 + 40) { S.drag = true; S.moved = true; setH(x); return true; }
    return false;
  }
  return { step: function (dt) { t += dt; }, draw: draw, down: down, move: function (x) { if (S.drag) setH(x); }, up: function () { S.drag = false; },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: (S.done[0] ? 1 : 0) + (S.done[1] ? 1 : 0) }; }, reset: reset };
}

window.WX7 = { createFlask: createFlask, createDew: createDew, createDay: createDay, es: es, td: td, rh: rh, curvePlot: curvePlot, dayT: dayT, dayE: dayE };
})();
