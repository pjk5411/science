/* 날씨와 기후 변화 10차시 「기압과 바람」 실험 core (교사 화면 · 학생 태블릿 공용, 전역 WX10)
   - createHemi  : 반구 두 개를 붙이고 주사기로 안 공기를 빼서 떼어 보기 (장치를 돌려도 떼는 힘이 비슷한지)
   - createBaro  : 토리첼리 실험 장치를 들고 산에 오르기 (수은 기둥 높이 · 과자 봉지 · 관 기울이기 · 관 굵기)
   - createTank  : 같은 등 아래 모래와 물 데우기 → 바람막이를 빼고 향 연기 보기 → 등 끄고 식히기
   - createCoast : 해안의 하루 (시각 끌기 → 육지·바다 온도와 바람, 바람 이름 고르기)
   과학 약속
   · 기압: 공기가 일정한 넓이를 누르는 힘. 모든 방향으로 작용. 1기압 = 수은 기둥 76 cm ≈ 1013 hPa
   · 높이에 따른 기압은 표준 대기 식 P = 1013.25 × (1 − 2.25577×10⁻⁵ h)^5.25588 (h: m) 으로 계산
     (한라산 1947 m ≈ 800 hPa · 60 cm, 5.5 km ≈ 505 hPa(약 절반), 에베레스트 8849 m ≈ 314 hPa · 24 cm)
   · 수은 기둥의 「수직 높이」는 관을 기울이거나 굵기를 바꿔도 같다 (관 속 수은 길이는 기울이면 길어짐)
   · 모래는 물보다 빨리 데워지고 빨리 식는다. 데워진 쪽 공기가 올라가 지표 기압이 낮아지고, 바람은 기압이 높은 쪽에서 낮은 쪽으로
     (모래·물 온도 모형: dT/dt = a·(등) − b·(T − 23), 모래 a 1.8 b 0.13, 물 a 0.62 b 0.05 (분 단위) → 10분 뒤 약 33 ℃ / 28 ℃, 지도서 실험값과 비슷)
   · 바람 이름은 불어오는 쪽. 해풍: 낮, 바다 → 육지 / 육풍: 밤, 육지 → 바다
   입자 크기·개수, 시간 빠르기, 산 모양은 과장하거나 간단히 그림 (화면에 밝힘). 힘의 숫자는 반지름 4 cm 반구 예시.
   공통 틀: step(dt) · draw(c) · down(x,y) · move(x,y) · up() · take() · info() · reset() · reveal(n) · 캔버스 1120×760
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
var F = 'Pretendard Variable, Pretendard, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 24) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function rr(c, x, y, w, h, r, fill) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } }
/* 위치 표시 핀 (사람 그림 대신): 끝이 (x, y) */
function pin(c, x, y, k) { k = k || 1; var r = 15 * k, cy = y - 36 * k; c.fillStyle = '#ff9f0a'; c.beginPath(); c.arc(x, cy, r, Math.PI * .82, Math.PI * .18); c.lineTo(x, y); c.closePath(); c.fill();
  c.strokeStyle = '#7a3e00'; c.lineWidth = 2 * k; c.stroke(); dot(c, x, cy, 6.5 * k, '#fff'); }
function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
function arrow(c, x1, y1, x2, y2, col, w) { w = w || 4; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .45, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.fill(); }
function tagBox(c, s, x, y, col, px, bg, al) { px = px || 20; c.font = '700 ' + px + 'px ' + F; var w = c.measureText(s).width + 22, x0 = al === 'left' ? x : al === 'right' ? x - w : x - w / 2; rr(c, x0, y - px * 1.05, w, px * 1.55, 9, bg || 'rgba(10,14,22,.82)'); txt(c, s, x0 + w / 2, y, col, px); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function sm(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
function btn(c, b, s, on) { rr(c, b.x, b.y, b.w, b.h, 14, on ? '#0a84ff' : 'rgba(10,132,255,.22)'); c.strokeStyle = '#0a84ff'; c.lineWidth = 2; c.stroke(); txt(c, s, b.x + b.w / 2, b.y + b.h / 2 + 8, '#fff', 22, 'center', 800); }
function hit(b, x, y) { return b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }

/* ---------- 높이(m) → 기압(hPa) · 수은 기둥(cm) ---------- */
function pAt(h) { return 1013.25 * Math.pow(1 - 2.25577e-5 * Math.max(0, h), 5.25588); }
function cmOf(p) { return 76 * p / 1013.25; }
function r1(v) { return (Math.round(v * 10) / 10).toFixed(1); }

/* ============================================================
   1. 반구 실험 : 주사기로 공기를 빼고, 손잡이를 끌어 떼어 보기. 장치는 돌릴 수 있음
   ============================================================ */
function createHemi() {
  var W = 1120, H = 760, out = [], S, t = 0;
  var C = [610, 380], R = 86, VR = 0.6, SPR = 74, GAP = 100;            /* 주사기 한 번 끝까지 당기면 안 공기 부피가 1.6배로 늘어남 */
  var SY = { x0: 110, x1: 360, y: 668 }, PL0 = 200, PL1 = 350;   /* 주사기 몸통 · 밀대 손잡이 범위 */
  var AREA = Math.PI * 0.04 * 0.04, P0 = 101325, KS = 6;          /* 반지름 4 cm 예시 · 용수철 저울 6 N/px */
  var OUT = [], IN = [];
  for (var i = 0; i < 110; i++) OUT.push([Math.random() * W, 120 + Math.random() * 520, Math.random() * 6.28]);
  for (i = 0; i < 40; i++) { var a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * (R - 14); IN.push([Math.cos(a) * r, Math.sin(a) * r, Math.random() * 6.28]); }
  function reset() { S = { pin: 1, pl: 0, pin0: 1, drag: null, sep: 0, gap: 0, pull: 0, ang: 0, n: 0, recs: [], reveal: 0, puff: 0, used: false, flash: 0, ever: false }; }
  reset();
  function ax() { return [Math.cos(S.ang), Math.sin(S.ang)]; }
  function toLocal(x, y) { var a = ax(), dx = x - C[0], dy = y - C[1]; return [dx * a[0] + dy * a[1], -dx * a[1] + dy * a[0]]; }
  function toWorld(lx, ly) { var a = ax(); return [C[0] + lx * a[0] - ly * a[1], C[1] + lx * a[1] + ly * a[0]]; }
  function need() { return (1 - S.pin) * P0 * AREA; }
  function force() { return S.pull * KS; }
  function angDeg() { var d = Math.round(((S.ang * 180 / Math.PI) % 360 + 360) % 360 / 5) * 5; return d % 360; }
  function angName() { var d = angDeg() % 180; return d === 0 ? '가로로 눕힘' : d === 90 ? '세로로 세움' : '비스듬히(' + angDeg() + '°)'; }
  function valve() { return toWorld(-R * .72, -R * .72); }
  function handleR() { return toWorld(R + SPR + S.pull + S.gap, 0); }
  function knob() { return toWorld(0, -R - 62); }
  function separate() {
    var F0 = Math.min(force(), need() + 15), left = Math.round(S.pin * 20) * 5;
    S.sep = 1; S.gap = 0; S.flash = 1; S.n++;
    var s = '장치 ' + angName() + ' · 안 공기 약 ' + left + '% 남음 · 떼는 데 약 <b>' + Math.max(10, Math.round(F0 / 10) * 10) + ' N</b>';
    if (left >= 100) s = '장치 ' + angName() + ' · 공기를 빼지 않았을 때 · 약 <b>' + Math.max(10, Math.round(F0 / 10) * 10) + ' N</b>, 쉽게 떨어져요';
    out.push(s);
    S.recs.push({ pin: S.pin, ang: angDeg() % 180, F: F0 });
    var k = S.recs.length; if (k >= 2) { var a = S.recs[k - 1], b = S.recs[k - 2];
      if (Math.abs(a.pin - b.pin) < .08 && a.pin < .9 && Math.abs(a.ang - b.ang) >= 30) out.push('남은 공기가 비슷할 때, 장치 방향이 달라도 떼는 힘은 <b>비슷했어요</b>.'); }
    S.pin = 1; S.pin0 = 1; S.pull = 0;
  }
  function step(dt) {
    t += dt; if (S.flash > 0) S.flash -= dt; if (S.puff > 0) S.puff -= dt;
    if (S.sep && S.gap < GAP && !(S.drag && S.drag.k === 'R')) S.gap = Math.min(GAP, S.gap + dt * 400);
    if (!(S.drag && S.drag.k === 'P') && S.pl > 0) { S.pl = Math.max(0, S.pl - dt * 1.6); if (S.pl > .02) S.puff = .4; }
    if (!(S.drag && S.drag.k === 'R') && !S.sep && S.pull > 0) S.pull = Math.max(0, S.pull - dt * 500);
    OUT.forEach(function (p) { p[2] += (Math.random() - .5) * 1.2; p[0] += Math.cos(p[2]) * 50 * dt; p[1] += Math.sin(p[2]) * 50 * dt;
      if (p[0] < 0) p[0] += W; if (p[0] > W) p[0] -= W; if (p[1] < 110) p[1] = 640; if (p[1] > 640) p[1] = 110; });
    IN.forEach(function (p) { p[2] += (Math.random() - .5) * 1.2; p[0] += Math.cos(p[2]) * 45 * dt; p[1] += Math.sin(p[2]) * 45 * dt; var r = Math.hypot(p[0], p[1]); if (r > R - 12) { p[0] *= (R - 14) / r; p[1] *= (R - 14) / r; p[2] += 3.14; } });
  }
  function draw(c) {
    c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
    /* 바깥 공기 입자 (반구 안쪽 자리는 빼고) */
    var gA = S.sep ? 0 : 1;
    OUT.forEach(function (p) { var l = toLocal(p[0], p[1]), inside = Math.hypot(l[0], l[1]) < R + 8 && !S.sep; if (inside) return; if (p[1] > 620 && p[0] < 420) return; dot(c, p[0], p[1], 5, 'rgba(140,200,255,.55)'); });
    c.save(); c.translate(C[0], C[1]); c.rotate(S.ang);
    /* 왼쪽 손잡이와 고정 고리 */
    c.strokeStyle = '#8e8e93'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(-R, 0); c.lineTo(-R - 56, 0); c.stroke();
    rr(c, -R - 92, -36, 40, 72, 10, '#636366');
    /* 반구 두 개 */
    var gl = 0, gr = S.gap;
    c.fillStyle = 'rgba(180,220,255,.13)'; c.strokeStyle = '#cfe6ff'; c.lineWidth = 5;
    c.beginPath(); c.arc(gl, 0, R, Math.PI / 2, Math.PI * 1.5); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.arc(gr, 0, R, -Math.PI / 2, Math.PI / 2); c.closePath(); c.fill(); c.stroke();
    /* 안 공기 입자 */
    var nIn = S.sep ? 40 : Math.round(40 * S.pin);
    for (var i = 0; i < nIn; i++) { var p = IN[i], x = p[0] + (p[0] < 0 ? gl : gr); dot(c, x, p[1], 5, 'rgba(140,200,255,.8)'); }
    /* 오른쪽 손잡이 · 용수철 저울 */
    var hx = R + gr;
    c.strokeStyle = '#8e8e93'; c.lineWidth = 12; c.beginPath(); c.moveTo(hx, 0); c.lineTo(hx + 28, 0); c.stroke();
    var sx0 = hx + 24, sx1 = hx + SPR + S.pull, n = 8;
    rr(c, sx0, -20, 30, 40, 6, '#48484a');
    c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.beginPath(); for (var k = 0; k <= n * 2; k++) { var xx = sx0 + 30 + (sx1 - sx0 - 30) * k / (n * 2); if (k) c.lineTo(xx, k % 2 ? -12 : 12); else c.moveTo(xx, 0); } c.stroke();
    dot(c, sx1, 0, 32, S.drag && S.drag.k === 'R' ? '#ffd60a' : '#ff9f0a');
    c.restore();
    var fp = toWorld(-R - 72, 0); txt(c, '고정', fp[0], fp[1] + 7, '#e5e5ea', 18, 'center', 800);
    /* 저울 숫자 (항상 바로 세워 보이게) */
    var hp = handleR(), F0 = force(); txt(c, '손', hp[0], hp[1] + 9, '#1c1c1e', 24, 'center', 900);
    var vert = Math.abs(Math.sin(S.ang)) > .5; tagBox(c, '당기는 힘 ' + Math.round(F0 / 10) * 10 + ' N', vert ? hp[0] + 150 : hp[0], vert ? hp[1] + 8 : hp[1] - 50, '#ffd60a', 22);
    /* 돌리기 손잡이 */
    var kb = knob(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.setLineDash([5, 6]); c.beginPath(); c.arc(C[0], C[1], R + 62, 0, 6.2832); c.stroke(); c.setLineDash([]);
    dot(c, kb[0], kb[1], 26, S.drag && S.drag.k === 'K' ? '#ffd60a' : '#5e5ce6'); txt(c, '↻', kb[0], kb[1] + 10, '#fff', 30, 'center', 900);
    /* 주사기와 관 */
    var vp = valve();
    c.strokeStyle = '#aeaeb2'; c.lineWidth = 6; c.beginPath(); c.moveTo(SY.x0 - 6, SY.y); c.bezierCurveTo(40, SY.y, 40, vp[1] + 60, vp[0] - 40, vp[1] + 40); c.lineTo(vp[0], vp[1]); c.stroke();
    dot(c, vp[0], vp[1], 9, '#ff9f0a');
    rr(c, SY.x0, SY.y - 24, SY.x1 - SY.x0, 48, 10, 'rgba(200,230,255,.18)'); c.strokeStyle = '#cfe6ff'; c.lineWidth = 3; c.stroke();
    var px = PL0 + (PL1 - PL0) * S.pl;
    c.fillStyle = '#8e8e93'; c.fillRect(px - 120, SY.y - 18, 10, 36); c.fillRect(px - 110, SY.y - 4, 110, 8);
    rr(c, px, SY.y - 34, 22, 68, 6, S.drag && S.drag.k === 'P' ? '#ffd60a' : '#30d158');
    txt(c, '주사기', (SY.x0 + SY.x1) / 2, SY.y + 58, '#e5e5ea', 20);
    if (S.puff > 0) for (k = 0; k < 4; k++) dot(c, SY.x1 + 30 + k * 14, SY.y - 30 - k * 6, 5, 'rgba(140,200,255,' + (S.puff * 1.5) + ')');
    if (!S.used) tagBox(c, '→ 초록 손잡이를 끌어 공기를 빼요', 520, SY.y + 8, '#30d158', 20);
    /* 정답 그림: 공기가 누르는 방향 */
    if (S.reveal && !S.sep) {
      var pa = 1 - S.pin * 0;
      for (k = 0; k < 16; k++) { var th = k / 16 * 6.2832, ux = Math.cos(th), uy = Math.sin(th); var w0 = toWorld(ux * (R + 48), uy * (R + 48)), w1 = toWorld(ux * (R + 8), uy * (R + 8)); arrow(c, w0[0], w0[1], w1[0], w1[1], '#ffd60a', 4);
        if (S.pin > .05) { var L = 20 + 32 * S.pin, v0 = toWorld(ux * (R - 14 - L), uy * (R - 14 - L)), v1 = toWorld(ux * (R - 14), uy * (R - 14)); arrow(c, v0[0], v0[1], v1[0], v1[1], '#64d2ff', 3); } }
      tagBox(c, '노랑: 바깥 공기가 누름 (모든 방향)', 330, 60, '#ffd60a', 20); if (S.pin > .05) tagBox(c, '하늘색: 안 공기가 누름', 330, 100, '#64d2ff', 18);
    }
    if (S.flash > 0) tagBox(c, '떨어졌어요!', 900, 120, '#30d158', 28);
    txt(c, '공기 입자 크기·개수는 과장 · 힘은 반지름 4 cm 반구 예시', W - 16, H - 14, 'rgba(255,255,255,.7)', 17, 'right', 700);
    if (S.sep && S.gap >= GAP && !S.drag) tagBox(c, '손을 반구 쪽으로 끌어 다시 붙여요', 900, 170, '#ff9f0a', 20);
  }
  function down(x, y) {
    var hp = handleR(), kb = knob(), px = PL0 + (PL1 - PL0) * S.pl;
    if (Math.hypot(x - hp[0], y - hp[1]) < 50) { S.drag = { k: 'R' }; S.ever = true; return true; }
    if (Math.hypot(x - kb[0], y - kb[1]) < 46) { S.drag = { k: 'K' }; S.ever = true; return true; }
    if (!S.sep && x > px - 30 && x < px + 50 && Math.abs(y - SY.y) < 50) { S.drag = { k: 'P', dx: px - x }; S.pin0 = S.pin; S.used = true; S.ever = true; return true; }
    return false;
  }
  function move(x, y) {
    if (!S.drag) return;
    if (S.drag.k === 'K') { S.ang = Math.atan2(y - C[1], x - C[0]) + Math.PI / 2; var d = S.ang * 180 / Math.PI, s5 = Math.round(d / 90) * 90; if (Math.abs(d - s5) < 6) S.ang = s5 * Math.PI / 180; return; }
    if (S.drag.k === 'P') { S.pl = clamp((x + S.drag.dx - PL0) / (PL1 - PL0), 0, 1); S.pin = S.pin0 / (1 + VR * S.pl); return; }
    if (S.drag.k === 'R') { var l = toLocal(x, y);
      if (S.sep) { S.gap = clamp(l[0] - (R + SPR), 0, GAP); if (S.gap < 8) { S.sep = 0; S.gap = 0; S.pull = 0; } return; }
      S.pull = clamp(l[0] - (R + SPR), 0, 120); if (force() > need() + 15) separate(); }
  }
  function up() { if (S.drag && S.drag.k === 'R' && S.sep && S.gap < 30) { S.sep = 0; S.gap = 0; } S.drag = null; }
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { var r = S.reveal; reset(); S.reveal = r; },
    take: function () { var o = out; out = []; return o; }, info: function () { return { n: S.n, reveal: S.reveal }; }, reveal: function (v) { S.reveal = v; } };
}

/* ============================================================
   2. 토리첼리 실험 장치를 들고 산에 오르기
   ============================================================ */
var PEAKS = [[0, '해수면'], [1947, '한라산'], [2744, '백두산'], [5500, '5500 m'], [8849, '에베레스트']];
function createBaro() {
  var W = 1120, H = 760, out = [], S, t = 0;
  var GY = 702, KM = 60, SUMX = 330;                        /* 산: 1 km = 60 px */
  var DX = 820, DY = 700, PXC = 5.3, RUX = 668;               /* 수은 그릇 · 1 cm = 5.3 px · 자 */
  var BW = { x: 900, y: 24, w: 200, h: 54 };
  function hy(h) { return GY - h / 1000 * KM; }
  function hx(h) { return 40 + (SUMX - 40) * h / 8849; }
  function reset() { S = { h: 0, drag: null, inv: false, col: 100, th: 0, thick: false, recs: [], seen: {}, reveal: 0, last: null, ever: false, tiltLog: -1 }; }
  reset();
  function P() { return pAt(S.h); }
  function hcm() { return cmOf(P()); }
  function logH() {
    var hb = Math.round(S.h / 50) * 50, cm = hcm();
    if (S.last != null && Math.abs(S.last - hb) < 100) return; S.last = hb;
    var nm = ''; PEAKS.forEach(function (p) { if (Math.abs(p[0] - S.h) < 120 && p[0] !== 5500) nm = p[1] + ' '; });
    out.push(nm + '높이 약 <b>' + hb + ' m</b> · 수은 기둥 <b>' + r1(cm) + ' cm</b> (약 ' + Math.round(P()) + ' hPa)');
    S.recs.push([cm, S.h]); S.seen[Math.round(S.h / 250)] = 1;
  }
  function step(dt) {
    t += dt; var tg = S.inv ? Math.min(100, hcm() / Math.cos(S.th)) : 100;
    S.col += (tg - S.col) * Math.min(1, dt * (S.inv ? 6 : 20));
  }
  function bag(c, x, y, k) {
    var v = clamp(1013.25 / P(), 1, 1.5), tight = 1013.25 / P() > 1.5;
    var w = 92, h = 30 + 34 * (v - 1) / .5 + 10;
    c.save(); c.translate(x, y);
    c.fillStyle = tight ? '#ff9f0a' : '#ffcc00'; c.beginPath(); c.moveTo(-w / 2, -h / 2); c.quadraticCurveTo(0, -h / 2 - 9 * v, w / 2, -h / 2); c.lineTo(w / 2, h / 2); c.quadraticCurveTo(0, h / 2 + 9 * v, -w / 2, h / 2); c.closePath(); c.fill();
    c.fillStyle = '#c0392b'; c.fillRect(-w / 2, -h / 2 - 3, w, 8); c.fillRect(-w / 2, h / 2 - 5, w, 8);
    txt(c, '과자', 0, 8, '#5a2d00', 20, 'center', 900); c.restore();
    return tight;
  }
  function draw(c) {
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d2340'); g.addColorStop(1, '#1d4a70'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    /* ---- 왼쪽: 산 ---- */
    c.fillStyle = '#4d6b3a'; c.beginPath(); c.moveTo(20, GY); c.lineTo(40, GY); c.lineTo(SUMX, hy(8849)); c.lineTo(530, GY); c.lineTo(560, GY); c.lineTo(560, H); c.lineTo(20, H); c.closePath(); c.fill();
    c.fillStyle = '#e8eef5'; c.beginPath(); c.moveTo(SUMX, hy(8849)); c.lineTo(hx(6200), hy(6200)); c.lineTo(SUMX + (530 - SUMX) * (8849 - 6200) / 8849, hy(6200)); c.closePath(); c.fill();
    c.fillStyle = '#2a5f8f'; c.fillRect(0, GY, 40, H - GY); txt(c, '바다', 20, GY + 34, '#bfe3ff', 16, 'center', 800);
    /* 높이 눈금 */
    for (var km = 0; km <= 8; km += 2) { var y = hy(km * 1000); c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 1; c.setLineDash([4, 6]); c.beginPath(); c.moveTo(560, y); c.lineTo(SUMX + (530 - SUMX) * km * 1000 / 8849 + 4, y); c.stroke(); c.setLineDash([]); txt(c, km + ' km', 552, y - 5, 'rgba(255,255,255,.75)', 16, 'right', 700); }
    PEAKS.forEach(function (p) { if (!p[0] || p[0] === 5500) return; var x = hx(p[0]), y = hy(p[0]), s = p[1] + ' ' + p[0] + ' m'; dot(c, x, y, 5, '#ffd60a');
      if (p[0] === 8849) { rr(c, x + 16, y - 26, 168, 28, 8, 'rgba(10,14,22,.7)'); txt(c, s, x + 24, y - 6, '#ffe17a', 17, 'left', 800); } else txt(c, s, x + 14, y + 6, '#ffe17a', 17, 'left', 800); });
    /* 위치 표시 (장치를 들고 있는 곳) */
    var mx = hx(S.h), my = hy(S.h);
    pin(c, mx, my, 1);
    if (S.drag && S.drag.k === 'M') dot(c, mx, my - 30, 40, 'rgba(255,214,10,.22)');
    if (!S.ever) tagBox(c, '↕ 위치 표시를 끌어 산에 올라요', mx + 150, my - 50, '#ffd60a', 19);
    /* 과자 봉지 (산 위 하늘 칸) */
    rr(c, 24, 282, 140, 168, 14, 'rgba(10,14,22,.65)'); txt(c, '과자 봉지', 94, 308, '#e5e5ea', 18, 'center', 800);
    var tight = bag(c, 94, 374, 1); if (tight) txt(c, '팽팽해요', 94, 440, '#ff9f0a', 18, 'center', 800);
    /* 기록 그래프 (기록한 점만) */
    var GX0 = 70, GX1 = 250, GY0 = 40, GY1 = 236;
    rr(c, 24, 14, 246, 250, 12, 'rgba(10,14,22,.62)');
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(GX0, GY0); c.lineTo(GX0, GY1); c.lineTo(GX1, GY1); c.stroke();
    txt(c, '높이', GX0 - 6, GY0 + 2, '#e5e5ea', 15, 'right', 800); txt(c, '9 km', GX0 - 6, GY0 + 20, 'rgba(255,255,255,.7)', 13, 'right', 700); txt(c, '0', GX0 - 6, GY1 + 2, 'rgba(255,255,255,.7)', 13, 'right', 700);
    txt(c, '수은 기둥(cm)', (GX0 + GX1) / 2 - 10, GY1 + 22, '#e5e5ea', 15, 'center', 800); txt(c, '0', GX0, GY1 + 22, 'rgba(255,255,255,.7)', 13, 'center', 700); txt(c, '76', GX0 + (GX1 - GX0) * 76 / 80, GY1 + 22, 'rgba(255,255,255,.7)', 13, 'center', 700);
    function gp(cm, h) { return [GX0 + (GX1 - GX0) * cm / 80, GY1 - (GY1 - GY0) * h / 9000]; }
    if (S.reveal) { c.strokeStyle = 'rgba(255,214,10,.85)'; c.lineWidth = 3; c.beginPath(); for (var hh = 0; hh <= 9000; hh += 250) { var q = gp(cmOf(pAt(hh)), hh); if (hh) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); } c.stroke(); }
    S.recs.forEach(function (r) { var q = gp(r[0], r[1]); dot(c, q[0], q[1], 6, '#30d158'); });
    if (!S.recs.length) txt(c, '기록하면 점이 찍혀요', (GX0 + GX1) / 2, (GY0 + GY1) / 2, 'rgba(255,255,255,.55)', 16, 'center', 700);
    /* ---- 오른쪽: 토리첼리 장치 ---- */
    c.fillStyle = 'rgba(10,14,22,.35)'; c.fillRect(580, 0, W - 580, H);
    btn(c, BW, S.thick ? '가는 관으로' : '굵은 관으로', false);
    /* 자 (그릇 수면에서 잰 수직 높이) */
    var SURF = DY - 14;
    c.fillStyle = '#d9c9a3'; c.fillRect(RUX - 18, SURF - 100 * PXC, 22, 100 * PXC);
    for (var cm = 0; cm <= 100; cm += 2) { var yy = SURF - cm * PXC; c.fillStyle = '#5a4a2a'; c.fillRect(RUX - 18, yy - 1, cm % 10 ? 8 : 16, 2); if (cm % 10 === 0) txt(c, cm, RUX - 24, yy + 6, '#e5e5ea', 15, 'right', 700); }
    txt(c, 'cm', RUX - 24, SURF - 100 * PXC - 12, '#e5e5ea', 15, 'right', 700);
    /* 그릇 */
    c.fillStyle = '#8e9aa6'; rr(c, DX - 120, DY - 30, 240, 50, 10, '#7d8791'); c.fillStyle = '#b8c0c8'; c.fillRect(DX - 112, SURF, 224, 26);
    /* 관 */
    var tw = S.thick ? 30 : 13, dx = Math.sin(S.th), dy = -Math.cos(S.th), L = 100 * PXC, bx = DX, by = DY + 6;
    c.save(); c.translate(bx, by); c.rotate(S.th);
    c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(-tw / 2, -L, tw, L);
    var colPx = S.col * PXC + 20; c.fillStyle = '#e3e9ef'; c.fillRect(-tw / 2 + 2, -colPx, tw - 4, colPx);
    c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(-tw / 2 + 3, -colPx, 3, colPx);
    c.strokeStyle = '#e5f2ff'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-tw / 2, 0); c.lineTo(-tw / 2, -L); c.arc(0, -L, tw / 2, Math.PI, 0); c.lineTo(tw / 2, 0); c.stroke();
    if (S.inv && S.col < 99.5) txt(c, '진공', 0, -L + 30, 'rgba(255,255,255,.75)', 15, 'center', 800);
    c.restore();
    /* 손가락 (처음) */
    if (!S.inv) { var fx = DX + 6, fy = DY + 10; c.fillStyle = S.drag && S.drag.k === 'F' ? '#ffd60a' : '#ffd6a5'; rr(c, fx - 20, fy - 2, 70, 26, 13, null); c.fill();
      tagBox(c, '← 손가락을 끌어 떼요', DX + 150, DY - 70, '#ffd60a', 19); }
    /* 수직 높이 표시 */
    if (S.inv) {
      var vtop = SURF - hcm() * PXC, full = S.col >= 99.5;
      if (!full) { c.strokeStyle = '#ffd60a'; c.lineWidth = 2; c.setLineDash([8, 6]); c.beginPath(); c.moveTo(RUX + 4, vtop); c.lineTo(bx + dx * (S.col * PXC + 20) + 10, vtop); c.stroke(); c.setLineDash([]); }
      rr(c, 860, 96, 244, 128, 14, 'rgba(10,14,22,.82)');
      txt(c, '수직 높이', 880, 128, '#c7c7cc', 18, 'left', 800); txt(c, full ? '관이 꽉 참' : r1(Math.min(S.col * Math.cos(S.th), hcm())) + ' cm', 1090, 162, '#ffd60a', full ? 26 : 34, 'right', 900);
      if (S.th > .03) { txt(c, '관 속 길이', 880, 200, '#c7c7cc', 17, 'left', 700); txt(c, r1(S.col) + ' cm', 1090, 202, '#e5e5ea', 20, 'right', 800); }
      if (!S.ever2) tagBox(c, '관 끝을 옆으로 끌면 기울어져요', 900, 260, 'rgba(255,255,255,.85)', 16, 'rgba(10,14,22,.6)');
    }
    txt(c, '산 모양은 간단히 그림 · 관 길이 1 m', 596, 40, 'rgba(255,255,255,.7)', 16, 'left', 700);
  }
  function tubeTop() { var L = 100 * PXC; return [DX + Math.sin(S.th) * L, DY + 6 - Math.cos(S.th) * L]; }
  function down(x, y) {
    var mx = hx(S.h), my = hy(S.h);
    if (Math.hypot(x - mx, y - (my - 30)) < 60) { S.drag = { k: 'M' }; S.ever = true; return true; }
    if (hit(BW, x, y)) { S.thick = !S.thick; if (S.inv) out.push((S.thick ? '굵은' : '가는') + ' 관으로 바꿈 · 수직 높이 <b>' + r1(hcm()) + ' cm</b>'); return false; }
    if (!S.inv && Math.hypot(x - (DX + 20), y - (DY + 12)) < 60) { S.drag = { k: 'F' }; return true; }
    var tt = tubeTop(); if (S.inv && Math.hypot(x - tt[0], y - tt[1]) < 80) { S.drag = { k: 'T' }; S.ever2 = true; return true; }
    return false;
  }
  function move(x, y) {
    if (!S.drag) return;
    if (S.drag.k === 'M') { S.h = clamp((GY - y + 30) / KM * 1000, 0, 8849); if (Math.abs(S.h - 8849) < 80) S.h = 8849; PEAKS.forEach(function (p) { if (Math.abs(S.h - p[0]) < 60) S.h = p[0]; }); return; }
    if (S.drag.k === 'F') { if (x < DX - 60 || x > DX + 120 || y > DY + 60) { S.inv = true; S.drag = null; out.push('관 속 수은이 내려오다 멈췄어요 · 수직 높이 <b>' + r1(hcm()) + ' cm</b> (높이 ' + Math.round(S.h) + ' m)'); S.last = Math.round(S.h / 50) * 50; S.recs.push([hcm(), S.h]); S.seen[Math.round(S.h / 250)] = 1; } return; }
    if (S.drag.k === 'T') { S.th = clamp(Math.atan2(x - DX, DY + 6 - y), 0, 1.05); if (S.th < .04) S.th = 0; }
  }
  function up() {
    if (!S.drag) return; var k = S.drag.k; S.drag = null;
    if (k === 'M' && S.inv) logH();
    if (k === 'T' && S.th > .05) { var d = Math.round(S.th * 180 / Math.PI / 5) * 5; if (d !== S.tiltLog) { S.tiltLog = d; out.push('관을 <b>' + d + '°</b> 기울임 · 관 속 수은 길이 ' + r1(Math.min(100, hcm() / Math.cos(S.th))) + ' cm · 수직 높이 <b>' + (hcm() / Math.cos(S.th) >= 100 ? '관이 꽉 참' : r1(hcm()) + ' cm') + '</b>'); } }
  }
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { var r = S.reveal; reset(); S.reveal = r; },
    take: function () { var o = out; out = []; return o; }, info: function () { return { n: Object.keys(S.seen).length, reveal: S.reveal }; }, reveal: function (v) { S.reveal = v; } };
}

/* ============================================================
   3. 모래와 물 데우기 · 바람막이 빼고 향 연기 보기
   ============================================================ */
var MAT = { sand: { name: '모래', a: 1.8, b: 0.13, col: '#d8b26a' }, water: { name: '물', a: 0.62, b: 0.05, col: '#3b8fd9' } };
function createTank() {
  var W = 1120, H = 760, out = [], S, t = 0;
  var X0 = 120, X1 = 1000, Y0 = 200, Y1 = 640, MID = 560;
  var BL = { x: 24, y: 104, w: 200, h: 56 }, BS = { x: 24, y: 172, w: 200, h: 56 };
  function reset() { S = { L: 'water', R: 'sand', T: { water: 23, sand: 23 }, on: false, min: 0, heatMin: 0, part: 1, partY: 0, drag: null, sm: [], dir: 0, seenDay: false, seenNight: false, logged10: false, reveal: 0, ever: false, emit: 0 }; }
  reset();
  function dT() { return S.T[S.R] - S.T[S.L]; }          /* 오른쪽 접시 − 왼쪽 접시 */
  function flowDir() { var d = dT(); return Math.abs(d) < .4 ? 0 : d > 0 ? 1 : -1; }
  function side(d) { return d > 0 ? S.R : S.L; }
  function vel(x, y) {
    var d = dT(), s = clamp(Math.abs(d) / 6, 0, 1.3), A = -Math.sign(d) * s * 12400, Lx = X1 - X0, Ly = Y1 - Y0, X = (x - X0) / Lx, Y = (y - Y0) / Ly;
    var u = A * Math.PI / Ly * Math.sin(Math.PI * X) * Math.cos(Math.PI * Y), v = -A * Math.PI / Lx * Math.cos(Math.PI * X) * Math.sin(Math.PI * Y);
    v -= 26 * Math.exp(-Math.pow((x - MID) / 50, 2)) * (1 - s * .6);
    return [u, v];
  }
  function step(dt) {
    t += dt; var run = S.on || S.min > 0;
    if (run) { var dm = dt * 1.0; S.min += dm; if (S.on) S.heatMin += dm;
      ['sand', 'water'].forEach(function (k) { var m = MAT[k]; S.T[k] += ((S.on ? m.a : 0) - m.b * (S.T[k] - 23)) * dm; }); }
    if (S.on && S.heatMin >= 10 && !S.logged10) { S.logged10 = true; out.push('등 켜고 10분 · 물 <b>' + r1(S.T.water) + ' ℃</b> · 모래 <b>' + r1(S.T.sand) + ' ℃</b> · 모래가 ' + r1(S.T.sand - S.T.water) + ' ℃ 더 높아요'); }
    if (S.drag && S.drag.k === 'P') { } else if (!S.part && S.partY < 260) S.partY = Math.min(260, S.partY + dt * 900); else if (S.part && S.partY > 0) S.partY = Math.max(0, S.partY - dt * 900);
    /* 향 연기 */
    if (!S.part) {
      S.emit += dt * 14; while (S.emit >= 1) { S.emit--; S.sm.push([MID + (Math.random() - .5) * 6, Y1 - 46, 0]); }
      var fd = flowDir();
      if (fd !== S.dir && fd !== 0 && S.partY >= 200) { var from = MAT[side(-fd)].name, to = MAT[side(fd)].name;
        if (S.dir === 0) out.push('바람막이를 뺌 · 땅 가까이 연기가 <b>' + from + ' → ' + to + '</b> 쪽으로 가요 (온도 차 ' + r1(Math.abs(dT())) + ' ℃)');
        else out.push('연기 방향이 바뀜 · 이제 <b>' + from + ' → ' + to + '</b> 쪽 (물 ' + r1(S.T.water) + ' ℃, 모래 ' + r1(S.T.sand) + ' ℃)');
        if (to === '모래') S.seenDay = true; else S.seenNight = true; S.dir = fd; }
      if (fd === 0 && S.dir === 0 && S.partY >= 200 && !S.flatLog) { S.flatLog = true; out.push('바람막이를 뺌 · 온도 차가 거의 없어 연기가 <b>곧게 올라가요</b>'); }
    }
    S.sm.forEach(function (p) { var v = vel(p[0], p[1]); p[0] += (v[0] + (Math.random() - .5) * 20) * dt; p[1] += (v[1] + (Math.random() - .5) * 20) * dt; p[2] += dt;
      p[0] = clamp(p[0], X0 + 6, X1 - 6); p[1] = clamp(p[1], Y0 + 6, Y1 - 50); });
    S.sm = S.sm.filter(function (p) { return p[2] < 9; });
  }
  function tray(c, k, x0, x1) {
    var m = MAT[k], y0 = Y1 - 82;
    rr(c, x0, y0 - 6, x1 - x0, 88, 8, '#3a3a3c');
    if (k === 'water') { var g = c.createLinearGradient(0, y0, 0, Y1); g.addColorStop(0, '#5aa8ec'); g.addColorStop(1, '#1f5f9e'); c.fillStyle = g; c.fillRect(x0 + 6, y0, x1 - x0 - 12, 76);
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; for (var i = 0; i < 4; i++) { c.beginPath(); for (var x = x0 + 10; x < x1 - 10; x += 6) { var yy = y0 + 6 + Math.sin(x * .05 + t * 2 + i) * 2 + i * 16; if (x === x0 + 10) c.moveTo(x, yy); else c.lineTo(x, yy); } c.stroke(); } }
    else { c.fillStyle = m.col; c.fillRect(x0 + 6, y0, x1 - x0 - 12, 76); c.fillStyle = 'rgba(120,80,30,.45)'; for (i = 0; i < 90; i++) dot(c, x0 + 12 + ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*(x1 - x0 - 24)), y0 + 6 + ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*66), 2.2, 'rgba(120,80,30,.45)'); }
    /* 온도계 */
    var tx = x0 + 60; c.fillStyle = '#e5e5ea'; c.fillRect(tx - 5, Y1 - 170, 10, 110); dot(c, tx, Y1 - 52, 11, '#ff453a'); var hh = clamp((S.T[k] - 18) * 4.5, 4, 104); c.fillStyle = '#ff453a'; c.fillRect(tx - 3, Y1 - 56 - hh, 6, hh);
    rr(c, (x0 + x1) / 2 - 110, Y1 + 18, 220, 62, 12, 'rgba(10,14,22,.85)');
    txt(c, m.name, (x0 + x1) / 2 - 92, Y1 + 58, '#c7c7cc', 24, 'left', 800); txt(c, r1(S.T[k]) + ' ℃', (x0 + x1) / 2 + 96, Y1 + 60, '#ffd60a', 32, 'right', 900);
  }
  function draw(c) {
    c.fillStyle = '#10151d'; c.fillRect(0, 0, W, H);
    /* 등 두 개 (같은 등, 같은 거리) */
    [[X0 + 205], [X1 - 205]].forEach(function (p) { var x = p[0];
      c.fillStyle = '#636366'; c.fillRect(x - 4, 40, 8, 60); c.fillStyle = '#8e8e93'; c.beginPath(); c.moveTo(x - 70, 150); c.lineTo(x - 34, 96); c.lineTo(x + 34, 96); c.lineTo(x + 70, 150); c.closePath(); c.fill();
      c.fillStyle = S.on ? '#ff5a2a' : '#48484a'; c.beginPath(); c.ellipse(x, 150, 52, 10, 0, 0, 6.2832); c.fill();
      if (S.on) { c.globalAlpha = .55; for (var k = -2; k <= 2; k++) { c.strokeStyle = '#ff7a2a'; c.lineWidth = 3; c.beginPath(); for (var yy = 170; yy < Y1 - 96; yy += 4) { var xx = x + k * 34 + Math.sin(yy * .12 - t * 8) * 4; if (yy === 170) c.moveTo(xx, yy); else c.lineTo(xx, yy); } c.stroke(); } c.globalAlpha = 1; } });
    txt(c, '같은 등 두 개 · 같은 거리', 20, H - 14, 'rgba(255,255,255,.75)', 17, 'left', 800);
    /* 수조 */
    c.fillStyle = 'rgba(160,200,255,.05)'; c.fillRect(X0, Y0, X1 - X0, Y1 - Y0); c.strokeStyle = 'rgba(200,230,255,.6)'; c.lineWidth = 4; c.strokeRect(X0, Y0, X1 - X0, Y1 - Y0);
    tray(c, S.L, X0 + 20, MID - 24); tray(c, S.R, MID + 24, X1 - 20);
    /* 정답 그림: 기압 */
    if (S.reveal && Math.abs(dT()) > .4) { var warmX = dT() > 0 ? (MID + X1) / 2 : (X0 + MID) / 2, coolX = dT() > 0 ? (X0 + MID) / 2 : (MID + X1) / 2;
      arrow(c, warmX, Y1 - 120, warmX, Y0 + 90, 'rgba(255,159,10,.8)', 6); arrow(c, coolX, Y0 + 90, coolX, Y1 - 120, 'rgba(100,210,255,.8)', 6);
      tagBox(c, '공기 올라감 · 기압 낮음', warmX, Y0 + 50, '#ffb340', 20); tagBox(c, '공기 내려옴 · 기압 높음', coolX, Y0 + 50, '#64d2ff', 20);
      txt(c, '위쪽 흐름', (X0 + X1) / 2 + 110, Y0 + 116, 'rgba(255,255,255,.45)', 17, 'center', 700); }
    /* 향 연기 */
    S.sm.forEach(function (p) { var a = Math.min(1, p[2] * 2) * (1 - p[2] / 9) * (p[1] < 400 ? .35 : .8); c.globalAlpha = a; dot(c, p[0], p[1], 7 + p[2] * 1.4, 'rgba(230,230,235,.7)'); }); c.globalAlpha = 1;
    if (!S.part) { c.fillStyle = '#8a5a2b'; c.fillRect(MID - 3, Y1 - 46, 6, 46); dot(c, MID, Y1 - 47, 4, '#ff6a00'); txt(c, '향', MID + 22, Y1 - 10, '#e5e5ea', 18, 'left', 800); }
    /* 바람막이 */
    var py = -S.partY; c.fillStyle = 'rgba(220,240,255,.28)'; c.fillRect(MID - 8, Y0 + 40 + py, 16, Y1 - Y0 - 40); c.strokeStyle = '#dff1ff'; c.lineWidth = 2; c.strokeRect(MID - 8, Y0 + 40 + py, 16, Y1 - Y0 - 40);
    rr(c, MID - 44, Y0 + 6 + py, 88, 34, 10, S.drag && S.drag.k === 'P' ? '#ffd60a' : '#ff9f0a'); txt(c, '바람막이', MID, Y0 + 30 + py, '#1c1c1e', 18, 'center', 900);
    if (S.part && S.heatMin >= 6 && !S.ever) tagBox(c, '↑ 바람막이를 위로 끌어 빼요', MID, Y0 + 80, '#ffd60a', 19);
    /* 시계 · 단추 */
    rr(c, 24, 24, 200, 66, 14, 'rgba(10,14,22,.85)'); txt(c, '지난 시간', 40, 50, '#c7c7cc', 17, 'left', 800); txt(c, Math.floor(S.min) + '분', 208, 80, '#fff', 30, 'right', 900);
    btn(c, BL, S.on ? '등 끄기' : '등 켜기', S.on); btn(c, BS, '자리 바꾸기', false);
    txt(c, '시간은 아주 빠르게 (1초 ≈ 1분)', W - 16, H - 14, 'rgba(255,255,255,.7)', 16, 'right', 700);
  }
  function down(x, y) {
    if (hit(BL, x, y)) { S.on = !S.on; if (!S.on) out.push('등 끔 (' + Math.floor(S.min) + '분) · 물 ' + r1(S.T.water) + ' ℃ · 모래 ' + r1(S.T.sand) + ' ℃'); else if (S.min > 0) out.push('등 다시 켬 (' + Math.floor(S.min) + '분)'); return false; }
    if (hit(BS, x, y)) { var a = S.L; S.L = S.R; S.R = a; S.dir = 0; S.flatLog = false; out.push('물과 모래의 자리를 바꿈'); return false; }
    if (Math.abs(x - MID) < 60 && y > Y0 - S.partY - 10 && y < Y0 + 60 - S.partY + (S.part ? 300 : 0)) { S.drag = { k: 'P', y0: y + S.partY }; S.ever = true; return true; }
    return false;
  }
  function move(x, y) { if (!S.drag) return; S.partY = clamp(S.drag.y0 - y, 0, 260); }
  function up() { if (!S.drag) return; S.drag = null; var was = S.part; S.part = S.partY > 120 ? 0 : 1; if (!was && S.part) { S.sm = []; S.dir = 0; S.flatLog = false; } }
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { var r = S.reveal; reset(); S.reveal = r; },
    take: function () { var o = out; out = []; return o; }, info: function () { return { n: (S.seenDay ? 1 : 0) + (S.seenNight ? 1 : 0), reveal: S.reveal }; }, reveal: function (v) { S.reveal = v; } };
}

/* ============================================================
   4. 해안의 하루 : 시각을 끌어 육지·바다 온도와 바람 보기, 바람 이름 고르기
   ============================================================ */
function landT(h) { return 20 + 7 * Math.sin(2 * Math.PI * (h - 10) / 24); }
function seaT(h) { return 20 + 1.2 * Math.sin(2 * Math.PI * (h - 14) / 24); }
function timeName(h) { h = ((h % 24) + 24) % 24; var hh = Math.floor(h), mm = Math.round((h - hh) * 60 / 10) * 10; if (mm === 60) { hh = (hh + 1) % 24; mm = 0; } var ap = hh < 12 ? '오전' : '오후', h12 = hh % 12 === 0 ? 12 : hh % 12; if (hh === 0 && mm === 0) return '자정'; if (hh === 12 && mm === 0) return '정오'; return ap + ' ' + h12 + '시' + (mm ? ' ' + mm + '분' : ''); }
function createCoast() {
  var W = 1120, H = 760, out = [], S, t = 0;
  var TX0 = 150, TX1 = 990, TY = 56, SHORE = 540, SEA = 470;
  var PB = [{ x: 190, y: 682, w: 190, h: 60, k: '해풍' }, { x: 400, y: 682, w: 190, h: 60, k: '육풍' }, { x: 610, y: 682, w: 220, h: 60, k: '거의 안 불어요' }];
  function reset() { S = { h: 9, drag: null, ever: false, ask: false, ans: null, got: {}, reveal: 0, smoke: [], flag: 0, wrong: '' }; }
  reset();
  function dT() { return landT(S.h) - seaT(S.h); }
  function kind() { var d = dT(); return Math.abs(d) < .6 ? '거의 안 불어요' : d > 0 ? '해풍' : '육풍'; }
  function hX(h) { return TX0 + (TX1 - TX0) * h / 24; }
  function step(dt) {
    t += dt; var w = S.ever ? clamp(dT() / 6, -1.2, 1.2) : 0;
    S.flag += (w - S.flag) * Math.min(1, dt * 3);
    if (S.ever && Math.random() < dt * 10) S.smoke.push([880, 430, 0]);
    S.smoke.forEach(function (p) { p[0] += S.flag * 70 * dt + (Math.random() - .5) * 8 * dt; p[1] -= (30 - Math.abs(S.flag) * 12) * dt; p[2] += dt; });
    S.smoke = S.smoke.filter(function (p) { return p[2] < 5; });
  }
  function draw(c) {
    var el = Math.sin(2 * Math.PI * (S.h - 6) / 24), day = clamp((el + .15) / .5, 0, 1);
    var g = c.createLinearGradient(0, 0, 0, SEA); g.addColorStop(0, 'rgb(' + Math.round(8 + 80 * day) + ',' + Math.round(14 + 140 * day) + ',' + Math.round(40 + 190 * day) + ')'); g.addColorStop(1, 'rgb(' + Math.round(20 + 150 * day) + ',' + Math.round(30 + 170 * day) + ',' + Math.round(60 + 170 * day) + ')');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    /* 해 또는 달 */
    if (el > -0.05) { var sx = TX0 + (TX1 - TX0) * clamp((S.h - 6) / 12, 0, 1), sy = SEA - 40 - 300 * Math.max(0, el); var sgl = c.createRadialGradient(sx, sy, 10, sx, sy, 110); sgl.addColorStop(0, 'rgba(255,224,90,.55)'); sgl.addColorStop(1, 'rgba(255,224,90,0)'); c.fillStyle = sgl; c.beginPath(); c.arc(sx, sy, 110, 0, 6.283); c.fill(); var sgr = c.createRadialGradient(sx - 8, sy - 8, 4, sx, sy, 34); sgr.addColorStop(0, '#fff3a0'); sgr.addColorStop(1, '#ffc20a'); c.fillStyle = sgr; c.beginPath(); c.arc(sx, sy, 34, 0, 6.283); c.fill(); }
    else { var mh = (S.h + 12) % 24, mx = TX0 + (TX1 - TX0) * clamp((mh - 6) / 12, 0, 1), my = SEA - 40 - 260 * Math.max(0, Math.sin(2 * Math.PI * (mh - 6) / 24)); dot(c, mx, my, 26, '#f2f2f7'); dot(c, mx + 12, my - 8, 24, 'rgb(' + Math.round(8 + 80 * day) + ',' + Math.round(14 + 140 * day) + ',' + Math.round(50 + 190 * day) + ')');
      for (var i = 0; i < 30; i++) dot(c, ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*W), 90 + ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*280), 1.6, 'rgba(255,255,255,.6)'); }
    /* 바다 · 육지 */
    /* 구름 */
    [[220, 130, 1], [640, 100, .8], [900, 190, .9]].forEach(function (q, i) { var cx0 = ((q[0] + t * 6 * (1 + i * .3)) % (W + 200)) - 100; c.fillStyle = 'rgba(255,255,255,' + (.55 * day + .05) + ')'; [[0, 0, 46, 20], [-34, 8, 34, 16], [36, 8, 38, 16], [4, -12, 30, 16]].forEach(function (e) { c.beginPath(); c.ellipse(cx0 + e[0] * q[2], q[1] + e[1] * q[2], e[2] * q[2], e[3] * q[2], 0, 0, 6.283); c.fill(); }); });
    /* 바다: 깊이 색 + 물결 + 반짝임 */
    var sg = c.createLinearGradient(0, SEA, 0, H); sg.addColorStop(0, '#3a86c8'); sg.addColorStop(.5, '#1f5f9a'); sg.addColorStop(1, '#0f3358'); c.fillStyle = sg; c.fillRect(0, SEA, SHORE, H - SEA);
    c.strokeStyle = 'rgba(200,235,255,.28)'; c.lineWidth = 2; c.lineCap = 'round';
    for (i = 0; i < 26; i++) { var wx = (i * 71 + t * (10 + (i % 3) * 4)) % (SHORE - 40), wy = SEA + 20 + (i * 37) % (H - SEA - 40); c.beginPath(); c.moveTo(wx, wy); c.quadraticCurveTo(wx + 14, wy - 5, wx + 28, wy); c.stroke(); }
    c.lineCap = 'butt'; c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(0, SEA, SHORE, 3);
    /* 모래 (물가 거품) */
    var sdg = c.createLinearGradient(SHORE - 30, 0, SHORE + 170, 0); sdg.addColorStop(0, '#e8d49a'); sdg.addColorStop(1, '#cfb270'); c.fillStyle = sdg; c.beginPath(); c.moveTo(SHORE - 30, SEA); c.lineTo(W, SEA - 40); c.lineTo(W, H); c.lineTo(SHORE - 30, H); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 6; c.beginPath(); c.moveTo(SHORE - 30, SEA); c.lineTo(SHORE - 30, H); c.stroke();
    c.fillStyle = 'rgba(140,110,50,.25)'; for (i = 0; i < 40; i++) c.fillRect(SHORE - 10 + ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*170), SEA + 10 + ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*(H - SEA - 20)), 3, 2);
    /* 풀밭 */
    var gr = c.createLinearGradient(SHORE + 160, 0, W, 0); gr.addColorStop(0, '#7fa356'); gr.addColorStop(1, '#5a7e3a'); c.fillStyle = gr; c.beginPath(); c.moveTo(SHORE + 160, SEA - 12); c.lineTo(W, SEA - 40); c.lineTo(W, H); c.lineTo(SHORE + 160, H); c.closePath(); c.fill();
    c.fillStyle = 'rgba(40,80,30,.3)'; for (i = 0; i < 60; i++) { var gx2 = SHORE + 180 + ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*420), gy2 = SEA + 10 + ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*(H - SEA - 20)); c.beginPath(); c.ellipse(gx2, gy2, 10 + (i % 4) * 3, 4, 0, 0, 6.283); c.fill(); }
    [[1040, 440, 54], [1085, 470, 44], [760, 462, 40]].forEach(function (tr) { c.fillStyle = '#4a3622'; c.fillRect(tr[0] - 4, tr[1], 8, tr[2] * .5); [[1, .0, '#2f6a3a'], [.78, .24, '#3a7d45'], [.55, .5, '#48915a']].forEach(function (L) { c.fillStyle = L[2]; c.beginPath(); c.moveTo(tr[0] - tr[2] * .45 * L[0], tr[1] - tr[2] * L[1] * .5 + 6); c.lineTo(tr[0], tr[1] - tr[2] * (.7 + L[1] * .8)); c.lineTo(tr[0] + tr[2] * .45 * L[0], tr[1] - tr[2] * L[1] * .5 + 6); c.closePath(); c.fill(); }); });
    c.fillStyle = 'rgba(0,0,0,' + (0.45 * (1 - day)) + ')'; c.fillRect(0, 0, W, H);
    txt(c, '바다', 160, SEA + 150, '#bfe3ff', 30, 'center', 900); txt(c, '육지', 960, SEA + 150, '#2c3a1a', 30, 'center', 900);
    /* 집과 굴뚝 */
    c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(900, 474, 86, 10, 0, 0, 6.283); c.fill(); var hwg = c.createLinearGradient(0, 400, 0, 472); hwg.addColorStop(0, '#c9772b'); hwg.addColorStop(1, '#a45a18'); rr(c, 820, 400, 130, 72, 4, hwg); c.strokeStyle = 'rgba(70,35,8,.4)'; c.lineWidth = 2; for (i = 1; i < 4; i++) { c.beginPath(); c.moveTo(820, 400 + i * 18); c.lineTo(950, 400 + i * 18); c.stroke(); }
    c.fillStyle = '#7a3e12'; c.beginPath(); c.moveTo(808, 402); c.lineTo(885, 352); c.lineTo(962, 402); c.closePath(); c.fill(); c.fillStyle = '#5a5a5a'; c.fillRect(870, 362, 20, 44); c.fillStyle = '#6a6a6a'; c.fillRect(866, 358, 28, 8);
    rr(c, 836, 418, 30, 26, 3, day > .4 ? '#bfe3ff' : '#ffd98a'); c.strokeStyle = '#5a3a1c'; c.lineWidth = 3; c.strokeRect(836, 418, 30, 26); c.beginPath(); c.moveTo(851, 418); c.lineTo(851, 444); c.moveTo(836, 431); c.lineTo(866, 431); c.stroke(); rr(c, 898, 424, 28, 48, 3, '#5a3318');
    S.smoke.forEach(function (p) { c.globalAlpha = (1 - p[2] / 5) * .7; dot(c, p[0], p[1] - 10, 8 + p[2] * 4, '#d1d1d6'); }); c.globalAlpha = 1;
    /* 깃대 */
    var fx = SHORE + 40, fy = SEA - 150; c.strokeStyle = '#e5e5ea'; c.lineWidth = 5; c.beginPath(); c.moveTo(fx, SEA - 2); c.lineTo(fx, fy); c.stroke();
    var f = S.flag, L = 20 + 60 * Math.min(1, Math.abs(f)), dir = f >= 0 ? 1 : -1, droop = 46 * (1 - Math.min(1, Math.abs(f)));
    c.fillStyle = '#ff453a'; c.beginPath(); c.moveTo(fx, fy); c.quadraticCurveTo(fx + dir * L * .6, fy + 6 + droop * .4 + Math.sin(t * 6) * 3, fx + dir * L, fy + 10 + droop); c.lineTo(fx + dir * L * .9, fy + 34 + droop); c.quadraticCurveTo(fx + dir * L * .5, fy + 34 + droop * .6, fx, fy + 34); c.closePath(); c.fill();
    /* 배 */
    var bx = 250 + Math.sin(t * .7) * 6, by = SEA + 30; c.fillStyle = 'rgba(0,20,40,.3)'; c.beginPath(); c.ellipse(bx, by + 22, 54, 6, 0, 0, 6.283); c.fill(); var bgl = c.createLinearGradient(0, by, 0, by + 20); bgl.addColorStop(0, '#a56a32'); bgl.addColorStop(1, '#6d4219'); c.fillStyle = bgl; c.beginPath(); c.moveTo(bx - 52, by - 2); c.lineTo(bx + 52, by - 2); c.quadraticCurveTo(bx + 46, by + 20, bx + 30, by + 21); c.lineTo(bx - 30, by + 21); c.quadraticCurveTo(bx - 46, by + 20, bx - 52, by - 2); c.closePath(); c.fill(); c.fillStyle = '#e8d6a8'; c.fillRect(bx - 52, by - 4, 104, 4);
    c.strokeStyle = '#4a3016'; c.lineWidth = 4; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx, by - 100); c.stroke();
    var bul = S.flag * 34; c.fillStyle = '#f4f1e6'; c.beginPath(); c.moveTo(bx, by - 96); c.quadraticCurveTo(bx + bul, by - 56, bx, by - 10); c.closePath(); c.fill(); if (Math.abs(bul) < 4) { c.strokeStyle = '#f4f1e6'; c.lineWidth = 4; c.beginPath(); c.moveTo(bx + 3, by - 96); c.lineTo(bx + 3, by - 10); c.stroke(); }
    /* 땅 가까이 바람 화살표 */
    if (S.ever && Math.abs(S.flag) > .1) { var n = Math.abs(S.flag), d0 = S.flag > 0 ? 1 : -1; for (i = 0; i < 4; i++) { var ax = 300 + i * 120 + ((t * 60 * n) % 120) * d0; arrow(c, ax - d0 * 36 * n - d0 * 10, SEA - 40, ax + d0 * 36 * n, SEA - 40, 'rgba(255,255,255,.85)', 5); } }
    /* 온도 */
    if (S.ever) { rr(c, 30, 300, 230, 66, 12, 'rgba(10,14,22,.8)'); txt(c, '바다', 46, 344, '#bfe3ff', 22, 'left', 800); txt(c, r1(seaT(S.h)) + ' ℃', 244, 346, '#ffd60a', 30, 'right', 900);
      rr(c, 890, 282, 210, 64, 12, 'rgba(10,14,22,.8)'); txt(c, '육지', 904, 325, '#dfe9c8', 22, 'left', 800); txt(c, r1(landT(S.h)) + ' ℃', 1086, 327, '#ffd60a', 30, 'right', 900); }
    /* 정답 그림 */
    if (S.reveal && S.ever && Math.abs(dT()) > .6) { var lw = dT() > 0, lowX = lw ? 995 : 145, hiX = lw ? 145 : 995;
      tagBox(c, '기압 낮음', lowX, 186, '#ffb340', 22); tagBox(c, '기압 높음', hiX, 186, '#64d2ff', 22);
      arrow(c, lowX, 276, lowX, 210, 'rgba(255,159,10,.85)', 5); arrow(c, hiX, 210, hiX, 274, 'rgba(100,210,255,.85)', 5); }
    if (S.ans) tagBox(c, S.ans + (S.ans === '거의 안 불어요' ? '' : (S.ans === '해풍' ? ' (바다 → 육지)' : ' (육지 → 바다)')), SHORE, SEA - 200, '#30d158', 26);
    /* 시각 막대 */
    rr(c, TX0 - 30, TY - 36, TX1 - TX0 + 60, 72, 18, 'rgba(10,14,22,.72)');
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(TX0, TY); c.lineTo(TX1, TY); c.stroke();
    [[0, '자정'], [6, '오전 6시'], [12, '정오'], [18, '오후 6시'], [24, '자정']].forEach(function (a) { txt(c, a[1], hX(a[0]), TY + 30, 'rgba(255,255,255,.75)', 15, 'center', 700); });
    var hx = hX(S.h); dot(c, hx, TY, 22, S.drag ? '#ffd60a' : (el > -0.05 ? '#ffb340' : '#c7c7cc')); txt(c, el > -0.05 ? '☀' : '☾', hx, TY + 9, '#1c1c1e', 24, 'center', 900);
    tagBox(c, timeName(S.h), hx, TY - 34 < 20 ? TY + 70 : TY + 70, '#fff', 20);
    if (!S.ever) tagBox(c, '↔ 해를 끌어 시각을 바꿔 봐요', 560, 260, '#ffd60a', 24);
    /* 바람 이름 고르기 */
    if (S.ask) { txt(c, '지금 부는 바람의 이름은?', 560, 668, '#fff', 22, 'center', 800); PB.forEach(function (b) { btn(c, b, b.k, false); }); }
    if (S.wrong) tagBox(c, S.wrong, 560, 640, '#ff9f0a', 19);
    txt(c, '시간은 끌어서 바꿈 · 온도는 꾸민 예시', W - 14, H - 10, 'rgba(255,255,255,.7)', 15, 'right', 700);
  }
  function down(x, y) {
    if (S.ask) for (var i = 0; i < PB.length; i++) if (hit(PB[i], x, y)) { var k = kind(), b = PB[i].k;
      if (b === k) { S.ans = k; S.ask = false; S.wrong = ''; S.got[k] = 1; out.push(timeName(S.h) + ' · 육지 ' + r1(landT(S.h)) + ' ℃, 바다 ' + r1(seaT(S.h)) + ' ℃ → <b>' + k + '</b>' + (k === '해풍' ? ' (바다에서 육지로)' : k === '육풍' ? ' (육지에서 바다로)' : '')); }
      else S.wrong = k === '거의 안 불어요' ? '깃발과 연기를 다시 봐요. 바람이 세게 부나요?' : '깃발은 바람이 가는 쪽을 가리켜요. 바람이 어느 쪽에서 불어오나요?';
      return false; }
    if (Math.abs(y - TY) < 46 && x > TX0 - 40 && x < TX1 + 40) { S.drag = true; S.ever = true; S.ask = false; S.ans = null; S.wrong = ''; S.h = clamp((x - TX0) / (TX1 - TX0) * 24, 0, 24); return true; }
    return false;
  }
  function move(x, y) { if (!S.drag) return; S.h = clamp((x - TX0) / (TX1 - TX0) * 24, 0, 24); }
  function up() { if (!S.drag) return; S.drag = false; S.ask = true; }
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { var r = S.reveal; reset(); S.reveal = r; },
    take: function () { var o = out; out = []; return o; }, info: function () { return { n: (S.got['해풍'] ? 1 : 0) + (S.got['육풍'] ? 1 : 0), reveal: S.reveal }; }, reveal: function (v) { S.reveal = v; } };
}

window.WX10 = { pin: pin, createHemi: createHemi, createBaro: createBaro, createTank: createTank, createCoast: createCoast,
  pAt: pAt, cmOf: cmOf, landT: landT, seaT: seaT };
})();
