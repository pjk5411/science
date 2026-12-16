/* 날씨와 기후 변화 2차시 실험 core (교사 화면과 학생 태블릿이 함께 씀) · 전역 WX2
   - createCup : 적외선등을 끌어 거리(10~50 cm)를 정하고 켜서, 검은 컵의 온도·흡수/방출 막대·온도 그래프를 봄 (실험마다 선이 쌓임)
   - createMark: 예시 그래프에서 온도가 일정해지기 시작하는 때를 끌어 표시
   모형(화면에 식은 보이지 않음):
     방출하는 복사 에너지양 E(T) = (T(K)/298.15)^4  → 실온 25 ℃에서 1, 0 이 아님
     흡수하는 복사 에너지양 = 주변에서 1(실온과 같음) + 등에서 L(d) = 0.083 × (20/d)^1.5
       (반사갓이 있는 등이라 거리 제곱보다 덜 줄어드는 예시값. 20 cm에서 약 31 ℃, 교과서 예시 그래프와 맞춤)
     온도 변화 dT/dt ∝ (흡수 − 방출)  → 흡수 > 방출이면 오르고, 흡수 = 방출이면 일정(복사 평형), 흡수 < 방출이면 내려감
   실제 컵은 공기로도 열을 잃지만, 교과서처럼 복사로만 설명함. 시간은 빠르게(20분 → 약 40초) 돌림(화면에 밝힘).
   공통 틀: step(dt) · draw(c) · down(x,y) · move(x,y) · up() · take() · info() · reset() · 캔버스 1120×760
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
var F = 'Pretendard Variable, Pretendard, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 24) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function rr(c, x, y, w, h, r, fill) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } }
function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
function tagBox(c, s, x, y, col, px, bg) { px = px || 20; c.font = '700 ' + px + 'px ' + F; var w = c.measureText(s).width + 22; rr(c, x - w / 2, y - px * 1.05, w, px * 1.55, 9, bg || 'rgba(10,14,22,.82)'); txt(c, s, x, y, col, px); }
/* 물결 화살표 (보이지 않는 적외선 복사를 나타냄) */
function wave(c, x1, y1, x2, y2, col, w, ph, amp) {
  var L = Math.hypot(x2 - x1, y2 - y1); if (L < 8) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.max(10, w * 2.6), n = Math.max(2, Math.floor((L - h) / 3));
  amp = amp == null ? 5 : amp;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
  for (var i = 0; i <= n; i++) { var s = i * (L - h) / n, o = Math.sin(s * .32 - ph) * amp * Math.min(1, s / 12); var x = x1 + ux * s - uy * o, y = y1 + uy * s + ux * o; if (i) c.lineTo(x, y); else c.moveTo(x, y); }
  c.stroke(); var bx = x2 - ux * h, by = y2 - uy * h, hw = h * .55;
  c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.closePath(); c.fill();
}
function fmt1(v) { return (Math.round(v * 10) / 10).toFixed(1); }

/* ---------- 모형 ---------- */
var TR = 25, K0 = 298.15, RATE = 12.42;     /* RATE: 흡수−방출 1 당 1분에 오르는 온도(℃) → 시간 상수 약 6분 */
function E(T) { return Math.pow((T + 273.15) / K0, 4); }
function L(d) { return 0.083 * Math.pow(20 / d, 1.5); }
function Teq(d) { return K0 * Math.pow(1 + L(d), .25) - 273.15; }
/* 적외선 카메라 색: 차가움(남색) → 보라 → 빨강 → 주황 → 노랑 → 흰색(아주 뜨거움) */
var IRC = [[0, [24, 20, 70]], [.25, [88, 30, 140]], [.45, [200, 40, 90]], [.65, [250, 120, 30]], [.85, [255, 220, 60]], [1, [255, 255, 240]]];
function irCol(u) { u = Math.max(0, Math.min(1, u)); for (var i = 1; i < IRC.length; i++) if (u <= IRC[i][0]) { var a = IRC[i - 1], b = IRC[i], k = (u - a[0]) / (b[0] - a[0]); return 'rgb(' + [0, 1, 2].map(function (j) { return Math.round(a[1][j] + (b[1][j] - a[1][j]) * k); }).join(',') + ')'; } return 'rgb(255,255,240)'; }
function irU(T) { return (T - 15) / 40; }      /* 15 ℃ → 0, 55 ℃ → 1 (등은 따로 1) */
function irLegend(c, x, y, w) {
  var g = c.createLinearGradient(x, 0, x + w, 0); IRC.forEach(function (s) { g.addColorStop(s[0], 'rgb(' + s[1].join(',') + ')'); });
  rr(c, x, y, w, 16, 8, g); txt(c, '차가움', x, y + 40, '#c8d2dc', 18, 'left', 700); txt(c, '뜨거움', x + w, y + 40, '#c8d2dc', 18, 'right', 700);
}

/* ============================================================
   1. 적외선등과 검은 컵 (거리 끌기 · 켜기 · 그래프)
   ============================================================ */
function createCup() {
  var W = 1120, H = 760;
  var CUPL = 445, CUPR = 515, CUPX = 480, TABLE = 440, PX = 7;        /* 1 cm = 7 px (거리 비율은 맞춤) */
  var GX0 = 668, GX1 = 1092, GY0 = 470, GY1 = 120, TMAX = 30, T0 = 20, T1 = 45;
  var gx = function (m) { return GX0 + (GX1 - GX0) * m / TMAX; }, gy = function (T) { return GY0 - (GY0 - GY1) * (T - T0) / (T1 - T0); };
  var LCOL = ['#64d2ff', '#bf5af2', '#30d158', '#ff8a80'], LDASH = [[14, 8], [4, 7], [18, 6, 4, 6], [8, 8]];
  var NUM = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'];
  var S, out = [], t = 0;
  var B = { on: { x: 20, y: 676, w: 196, h: 62 }, nw: { x: 228, y: 676, w: 170, h: 62 }, ir: { x: 410, y: 676, w: 200, h: 62 } };
  function reset() {
    S = { d: 20, on: false, T: TR, m: 0, started: false, ended: false, runs: [], cur: null, cnt: 0, drag: null, moved: false,
      ir: false, seg: 0, segLog: false, eqD: {}, lastPt: -1, prevD: 20, hist: [] };
  }
  reset();
  function say(s) { out.push(s); }
  function lampX() { return CUPL - S.d * PX; }
  function absorb() { return 1 + (S.on ? L(S.d) : 0); }
  function net() { return absorb() - E(S.T); }
  function newRun() {
    S.cnt++; S.cur = { k: S.cnt, d0: S.d, pts: [[0, S.T]], eq: null, moves: [] }; S.runs.push(S.cur);
    while (S.runs.length > 5) S.runs.shift();
  }
  function startRun() {
    if (S.started) return; S.started = true; S.m = 0; S.seg = 0; S.segLog = false; S.lastPt = 0; S.hist = [[0, S.T]]; newRun();
    say(NUM[(S.cur.k - 1) % 9] + ' 실험 시작 · 등과 컵 사이 <b>' + S.d + ' cm</b> · 처음 온도 ' + fmt1(S.T) + ' ℃');
  }
  function segChange(why) { S.seg = S.m; S.segLog = false; if (why) say(why); }
  function toggleLamp() {
    if (S.ended) { say('30분 기록이 끝났어요. <b>새 실험</b>을 눌러 다시 해요.'); return; }
    S.on = !S.on;
    if (S.on && !S.started) startRun();
    else segChange(fmt1(S.m) + '분 · 등을 <b>' + (S.on ? '켰어요' : '껐어요') + '</b> (온도 ' + fmt1(S.T) + ' ℃)');
  }
  function newExp() {
    if (!S.started) { say('먼저 등을 켜서 실험을 시작해요.'); return; }
    S.on = false; S.started = false; S.ended = false; S.T = TR; S.m = 0; S.cur = null;
    say('새 실험 준비 · 컵을 식혀 처음 온도 25.0 ℃로 돌렸어요. 앞 실험 선은 그래프에 남아요. 거리를 정하고 등을 켜요.');
  }
  function step(dt) {
    t += dt;
    if (!S.started || S.ended) return;
    var dm = dt * .5;                                  /* 1초에 0.5분 → 20분이 약 40초 */
    var n = 8; for (var i = 0; i < n; i++) S.T += net() * RATE * dm / n;
    S.m += dm;
    if (S.m >= TMAX) { S.m = TMAX; S.ended = true; S.on = false; say('30분이 되어 기록을 멈췄어요. <b>새 실험</b>을 누르면 앞 선은 남기고 다시 해요.'); }
    if (S.m - S.lastPt >= .25 || S.ended) { S.lastPt = S.m; S.cur.pts.push([S.m, S.T]); S.hist.push([S.m, S.T]); }
    /* 온도가 일정해졌는지: 지난 2분 동안 0.15 ℃ 미만으로 변하고, 바꾼 뒤 4분이 지남 */
    if (!S.segLog && S.m - S.seg >= 4) {
      var old = null; for (var j = S.hist.length - 1; j >= 0; j--) if (S.hist[j][0] <= S.m - 2) { old = S.hist[j]; break; }
      if (old && Math.abs(S.T - old[1]) < .1) {
        S.segLog = true;
        if (S.on) {
          if (!S.cur.eq) S.cur.eq = { d: S.d, T: S.T };
          var first = !S.eqD[S.d]; S.eqD[S.d] = S.T;
          say(fmt1(S.m) + '분 · ' + S.d + ' cm · 온도가 약 <b>' + fmt1(S.T) + ' ℃</b>에서 더 오르지 않아요. 흡수하는 양 = 방출하는 양' + (first ? '' : ' (같은 거리 다시)'));
        } else say(fmt1(S.m) + '분 · 등을 끈 뒤 온도가 약 <b>' + fmt1(S.T) + ' ℃</b>로 주변과 같아졌어요.');
      }
    }
  }
  /* ---------- 그림 ---------- */
  function btn(c, b, s, on, dis) {
    rr(c, b.x, b.y, b.w, b.h, 16, dis ? 'rgba(255,255,255,.08)' : on ? '#ffd60a' : '#0a84ff');
    txt(c, s, b.x + b.w / 2, b.y + b.h / 2 + 9, dis ? 'rgba(255,255,255,.4)' : on ? '#1d1d1f' : '#fff', 24, 'center', 800);
  }
  function lamp(c, x, ir) {
    var cy = 385;
    /* 받침대 */
    rr(c, x - 52, cy + 10, 10, TABLE - cy - 10, 3, ir ? irCol(.12) : '#5b6670'); rr(c, x - 82, TABLE - 10, 70, 10, 4, ir ? irCol(.12) : '#4a545d');
    /* 반사갓 (오른쪽, 컵 쪽으로 열림) */
    var col = ir ? (S.on ? irCol(1) : irCol(.16)) : '#8f9aa6';
    c.fillStyle = col; c.beginPath(); c.moveTo(x - 66, cy - 22); c.lineTo(x, cy - 56); c.lineTo(x, cy + 56); c.lineTo(x - 66, cy + 22); c.closePath(); c.fill();
    rr(c, x - 84, cy - 18, 22, 36, 6, ir ? col : '#6b7682');
    /* 등 유리 */
    var glow = S.on ? (ir ? '#ffffff' : '#ff5a2a') : (ir ? irCol(.18) : '#3a2a26');
    c.fillStyle = glow; c.beginPath(); c.ellipse(x - 4, cy, 9, 52, 0, 0, 6.2832); c.fill();
    if (S.on && !ir) { var g = c.createRadialGradient(x, cy, 10, x, cy, 90); g.addColorStop(0, 'rgba(255,90,40,.45)'); g.addColorStop(1, 'rgba(255,90,40,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, cy, 90, 0, 6.2832); c.fill(); }
    txt(c, '적외선등', x - 34, 240, '#e8edf2', 20, 'center', 800);
  }
  function cup(c, ir) {
    var col = ir ? irCol(irU(S.T)) : '#1b1c1f';
    rr(c, CUPL, 332, CUPR - CUPL, TABLE - 332, 8, col);
    if (!ir) { c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(CUPL + 8, 340, 8, 90); }
    rr(c, CUPL - 6, 322, CUPR - CUPL + 12, 12, 5, ir ? col : '#2b2c30');
    /* 온도 센서 */
    c.strokeStyle = ir ? irCol(irU(S.T) * .8) : '#c8ccd2'; c.lineWidth = 4; c.beginPath(); c.moveTo(CUPX + 14, 400); c.lineTo(CUPX + 14, 270); c.stroke();
    rr(c, CUPX - 56, 222, 140, 50, 12, '#0d1117'); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.beginPath(); c.roundRect(CUPX - 56, 222, 140, 50, 12); c.stroke();
    txt(c, fmt1(S.T) + ' ℃', CUPX + 14, 258, '#7cf29a', 30, 'center', 800);
    txt(c, '검은 컵', 552, 480, '#c8d2dc', 18, 'center', 700);
  }
  function bars(c) {
    var X0 = 120, U = 200, K = 900, y1 = 506, y2 = 566, h = 40;
    var a0 = U, a1 = S.on ? L(S.d) * K : 0, e = U + (E(S.T) - 1) * K;
    txt(c, '흡수', 20, y1 + 30, '#ffd9b0', 24, 'left', 800); txt(c, '방출', 20, y2 + 30, '#bfe6ff', 24, 'left', 800);
    rr(c, X0, y1, a0, h, 8, '#6b7682'); txt(c, '주변에서', X0 + a0 / 2, y1 + 28, '#fff', 19, 'center', 700);
    if (a1 > 1) { rr(c, X0 + a0 + 2, y1, a1, h, 8, '#ff7a2a'); if (a1 > 64) txt(c, '등에서', X0 + a0 + 2 + a1 / 2, y1 + 28, '#1d1d1f', 19, 'center', 800); }
    rr(c, X0, y2, e, h, 8, '#3aa0e8'); txt(c, '컵에서 나감', X0 + Math.min(e, 260) / 2 + (e > 260 ? (e - 260) / 2 : 0), y2 + 28, '#fff', 19, 'center', 700);
    /* 흡수 − 방출 판단 */
    var nt = net() * RATE, s, col;
    if (Math.abs(nt) < .06) { s = (S.started && (S.on || S.m > 0) && S.segLog && S.on) ? '흡수 = 방출 → 온도 일정 (복사 평형)' : '흡수 = 방출 → 온도 그대로'; col = '#7cf29a'; }
    else if (nt > 0) { s = '흡수 > 방출 → 온도가 올라가요'; col = '#ffb067'; }
    else { s = '흡수 < 방출 → 온도가 내려가요'; col = '#8fd0ff'; }
    txt(c, s, 20, 648, col, 26, 'left', 800);
  }
  function graph(c) {
    c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1;
    for (var T = T0 + 5; T <= T1; T += 5) { c.beginPath(); c.moveTo(GX0, gy(T)); c.lineTo(GX1, gy(T)); c.stroke(); }
    for (var m = 5; m <= TMAX; m += 5) { c.beginPath(); c.moveTo(gx(m), GY1); c.lineTo(gx(m), GY0); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2; c.beginPath(); c.moveTo(GX0, GY1 - 10); c.lineTo(GX0, GY0); c.lineTo(GX1, GY0); c.stroke();
    for (T = T0; T <= T1; T += 5) txt(c, String(T), GX0 - 10, gy(T) + 7, '#c8d2dc', 19, 'right', 600);
    for (m = 0; m <= TMAX; m += 10) txt(c, String(m), gx(m), GY0 + 28, '#c8d2dc', 19, 'center', 600);
    txt(c, '온도(℃)', GX0 - 50, GY1 - 24, '#c8d2dc', 19, 'left', 700); txt(c, '시간(분)', GX1, GY0 + 56, '#c8d2dc', 19, 'right', 700);
    /* 실험 선 */
    S.runs.forEach(function (r, i) {
      var isCur = r === S.cur, col = isCur ? '#ffd60a' : LCOL[(r.k - 1) % 4];
      c.save(); c.strokeStyle = col; c.lineWidth = isCur ? 5 : 4; c.lineJoin = 'round'; if (!isCur) c.setLineDash(LDASH[(r.k - 1) % 4]);
      c.beginPath(); r.pts.forEach(function (p, j) { if (j) c.lineTo(gx(p[0]), gy(p[1])); else c.moveTo(gx(p[0]), gy(p[1])); }); c.stroke(); c.restore();
      var lp = r.pts[r.pts.length - 1]; if (r.pts.length > 3 && !isCur) tagBox(c, NUM[(r.k - 1) % 9], Math.min(GX1 - 16, gx(lp[0]) + 18), gy(lp[1]) + 8, col, 19);
    });
    if (S.started) { var x = gx(S.m), y = gy(S.T); dot(c, x, y, 8, '#ffd60a'); }
    txt(c, '시간 빠르게: 실제 20분 → 약 40초', GX1, 40, 'rgba(255,255,255,.75)', 18, 'right', 700);
    txt(c, '시간 ' + fmt1(S.m) + '분', GX1, 84, '#fff', 24, 'right', 800);
    /* 실험 목록 */
    var y0 = 568; txt(c, '실험 기록', 650, y0 - 8, '#c8d2dc', 19, 'left', 800);
    var list = S.runs.slice(-4);
    list.forEach(function (r, i) {
      var col = r === S.cur ? '#ffd60a' : LCOL[(r.k - 1) % 4], yy = y0 + 22 + i * 26, mv = r.moves.length ? ' → ' + r.moves.join(' → ') : '';
      c.save(); c.strokeStyle = col; c.lineWidth = 4; if (r !== S.cur) c.setLineDash(LDASH[(r.k - 1) % 4]); c.beginPath(); c.moveTo(650, yy - 6); c.lineTo(690, yy - 6); c.stroke(); c.restore();
      txt(c, NUM[(r.k - 1) % 9] + ' ' + r.d0 + ' cm' + mv + ' · ' + (r.eq ? '약 ' + fmt1(r.eq.T) + ' ℃에서 일정' : '아직'), 700, yy, '#e8edf2', 18, 'left', 700);
    });
  }
  function draw(c) {
    c.clearRect(0, 0, W, H); c.fillStyle = '#0c1824'; c.fillRect(0, 0, W, H);
    var ir = S.ir;
    rr(c, 8, 92, 600, 380, 16, ir ? irCol(.04) : '#16222e');
    /* 탁자 */
    rr(c, 18, TABLE, 580, 14, 4, ir ? irCol(.2) : '#7a5a3c');
    /* 자: 등 앞면 ~ 컵 사이 거리 */
    var ry = 470; c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(CUPL - 50 * PX, ry); c.lineTo(CUPL, ry); c.stroke();
    for (var k = 0; k <= 50; k += 5) { var x = CUPL - k * PX; c.beginPath(); c.moveTo(x, ry); c.lineTo(x, ry - (k % 10 ? 7 : 13)); c.stroke(); }
    for (k = 10; k <= 50; k += 10) txt(c, String(k), CUPL - k * PX, ry + 24, '#c8d2dc', 18, 'center', 600);
    txt(c, 'cm', CUPL + 6, ry + 24, '#c8d2dc', 18, 'left', 600);
    var lx = lampX();
    /* 적외선 (물결 화살표) */
    if (S.on) { var a = Math.min(1, .35 + L(S.d) * 3), wl = 2 + L(S.d) * 14; c.globalAlpha = a;
      [-30, 0, 30].forEach(function (o, i) { wave(c, lx + 6, 385 + o * 1.2, CUPL - 6, 385 + o * .9, '#ff7a2a', wl, t * 6 + i, 5); }); c.globalAlpha = 1; }
    var e = E(S.T), ew = 2 + (e - 1) * 30, el = 36 + (e - 1) * 300;
    c.globalAlpha = .85;
    [[-1, -.7], [0, -1], [1, -.6], [1, .1]].forEach(function (v, i) {
      var sx = v[0] < 0 ? CUPL + 4 : v[0] > 0 ? CUPR + 4 : CUPX - 22, sy = v[1] < -.9 ? 318 : 360 + i * 12, L0 = Math.hypot(v[0], v[1]);
      if (v[0] === 0) sx = CUPX - 24;
      wave(c, sx, sy, sx + v[0] / L0 * el, sy + v[1] / L0 * el, '#4fb4ff', ew, t * 6 + i * 2, 4);
    });
    c.globalAlpha = 1;
    cup(c, ir); lamp(c, lx, ir);
    /* 거리 표시 */
    tagBox(c, S.d + ' cm', (lx + CUPL) / 2, 300, '#ffd60a', 24);
    if (!S.moved && !S.started) { c.globalAlpha = .55 + .45 * Math.sin(t * 4); txt(c, '↔ 등을 끌어요', lx - 34, 150, '#ffd60a', 22, 'center', 800); c.globalAlpha = 1; }
    if (ir) { irLegend(c, 30, 112, 250); if (S.on) tagBox(c, '등: 아주 뜨거움', lx - 30, 184, '#fff', 18); }
    txt(c, ir ? '적외선 카메라로 본 모습(색은 예시)' : '보이지 않는 적외선을 물결 화살표로 그렸어요 · 컵·등 크기는 예시', 16, 40, 'rgba(255,255,255,.75)', 18, 'left', 600);
    txt(c, '주황: 등에서 오는 복사 · 파랑: 컵이 내보내는 복사 · 막대 차이 과장', 16, 70, 'rgba(255,255,255,.6)', 17, 'left', 600);
    bars(c); graph(c);
    btn(c, B.on, S.on ? '등 끄기' : '등 켜기', S.on, S.ended);
    btn(c, B.nw, '새 실험', false, !S.started);
    btn(c, B.ir, '적외선 카메라', S.ir, false);
  }
  function hit(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  return {
    step: step, draw: draw,
    down: function (x, y) {
      if (hit(B.on, x, y)) { toggleLamp(); return false; }
      if (hit(B.nw, x, y)) { newExp(); return false; }
      if (hit(B.ir, x, y)) { S.ir = !S.ir; if (S.ir) say('적외선 카메라 · 온도가 높을수록 밝은색으로 보여요. 차가운 물체도 복사 에너지를 내보내요.'); return false; }
      var lx = lampX(); if (x > lx - 100 && x < lx + 20 && y > 280 && y < TABLE + 30) { S.drag = { dx: lx - x }; S.prevD = S.d; return true; }
      return false;
    },
    move: function (x) {
      if (!S.drag) return; var nx = x + S.drag.dx, d = Math.round((CUPL - nx) / PX); d = Math.max(10, Math.min(50, d));
      if (d !== S.d) { S.d = d; S.moved = true; }
    },
    up: function () {
      if (!S.drag) return; S.drag = null;
      if (S.d !== S.prevD) {
        if (S.started && !S.ended) { S.cur.moves.push(S.d + ' cm'); segChange(fmt1(S.m) + '분 · 등을 <b>' + S.prevD + ' cm → ' + S.d + ' cm</b>로 옮겼어요 (온도 ' + fmt1(S.T) + ' ℃)'); }
        else say('등과 컵 사이를 <b>' + S.d + ' cm</b>로 정했어요. 등을 켜면 실험이 시작돼요.');
      }
    },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: Object.keys(S.eqD).length }; },
    reset: reset
  };
}

/* ============================================================
   2. 예시 그래프에서 온도가 일정해지기 시작하는 때 표시하기
   ============================================================ */
function createMark() {
  var W = 1120, H = 760, GX0 = 150, GX1 = 1070, GY0 = 560, GY1 = 156, TMAX = 30, T0 = 23, T1 = 33;
  var gx = function (m) { return GX0 + (GX1 - GX0) * m / TMAX; }, gy = function (T) { return GY0 - (GY0 - GY1) * (T - T0) / (T1 - T0); };
  /* 20 cm 예시 결과 (모형 값 + 작은 흔들림, 매번 같음) */
  var PTS = []; for (var m = 0; m <= 30; m += 1) { var T = 25 + (Teq(20) - 25) * (1 - Math.exp(-m / 6)) + (m ? Math.sin(m * 2.7) * .03 : 0); PTS.push([m, T]); }
  function Tat(mm) { var i = Math.min(29, Math.floor(mm)), u = mm - i; return PTS[i][1] + (PTS[i + 1][1] - PTS[i][1]) * u; }
  var BTN = { x: 880, y: 676, w: 210, h: 62 };
  var S, out = [], t = 0;
  function reset() { S = { k: 9, drag: false, moved: false, ok: false, tries: 0, judged: -1 }; }
  reset();
  function draw(c) {
    c.clearRect(0, 0, W, H); c.fillStyle = '#0c1824'; c.fillRect(0, 0, W, H);
    txt(c, '예시 실험 결과 · 적외선등과 컵 사이 20 cm', 24, 46, '#e8edf2', 26, 'left', 800);
    txt(c, '그래프 아래 노란 손잡이를 끌어, 온도가 일정해지기 시작하는 때에 맞춰요.', 24, 84, '#c8d2dc', 20, 'left', 600);
    /* 정답 뒤: 구간 표시 */
    if (S.ok) {
      rr(c, GX0, GY1, gx(S.k) - GX0, GY0 - GY1, 0, 'rgba(255,159,67,.16)'); rr(c, gx(S.k), GY1, GX1 - gx(S.k), GY0 - GY1, 0, 'rgba(48,209,88,.16)');
      tagBox(c, '흡수 > 방출 · 온도 오름', (GX0 + gx(S.k)) / 2, GY0 - 40, '#ffb067', 21);
      tagBox(c, '흡수 = 방출 · 온도 일정', (gx(S.k) + GX1) / 2, GY0 - 40, '#7cf29a', 21);
    }
    c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1;
    for (var T = T0 + 1; T <= T1; T += 1) { c.beginPath(); c.moveTo(GX0, gy(T)); c.lineTo(GX1, gy(T)); c.stroke(); }
    for (var m = 2; m <= TMAX; m += 2) { c.beginPath(); c.moveTo(gx(m), GY1); c.lineTo(gx(m), GY0); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; c.beginPath(); c.moveTo(GX0, GY1 - 10); c.lineTo(GX0, GY0); c.lineTo(GX1, GY0); c.stroke();
    for (T = T0 + 1; T <= T1; T += 2) txt(c, String(T), GX0 - 12, gy(T) + 7, '#c8d2dc', 20, 'right', 600);
    for (m = 0; m <= TMAX; m += 6) txt(c, String(m), gx(m), GY0 + 30, '#c8d2dc', 20, 'center', 600);
    txt(c, '온도(℃)', 24, GY1 - 20, '#c8d2dc', 20, 'left', 700); txt(c, '시간(분)', GX1, GY0 + 62, '#c8d2dc', 20, 'right', 700);
    c.strokeStyle = '#ffd60a'; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath(); PTS.forEach(function (p, j) { if (j) c.lineTo(gx(p[0]), gy(p[1])); else c.moveTo(gx(p[0]), gy(p[1])); }); c.stroke();
    PTS.forEach(function (p) { dot(c, gx(p[0]), gy(p[1]), 4, '#ffd60a'); });
    /* 표시 선 */
    var x = gx(S.k);
    c.setLineDash([10, 8]); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, GY1); c.lineTo(x, GY0); c.stroke(); c.setLineDash([]);
    dot(c, x, gy(Tat(S.k)), 9, '#fff');
    rr(c, x - 30, GY0 + 44, 60, 44, 14, '#ffd60a'); txt(c, '↔', x, GY0 + 76, '#1d1d1f', 26, 'center', 900);
    if (!S.moved) { c.globalAlpha = .55 + .45 * Math.sin(t * 4); txt(c, '끌어요', x + 44, GY0 + 74, '#ffd60a', 20, 'left', 800); c.globalAlpha = 1; }
    tagBox(c, S.k + '분 · ' + fmt1(Tat(S.k)) + ' ℃', Math.max(GX0 + 150, Math.min(GX1 - 90, x)), GY1 - 18, '#fff', 22);
    rr(c, BTN.x, BTN.y, BTN.w, BTN.h, 16, S.ok ? 'rgba(255,255,255,.08)' : '#0a84ff'); txt(c, S.ok ? '맞혔어요' : '확인하기', BTN.x + BTN.w / 2, BTN.y + 41, S.ok ? 'rgba(255,255,255,.5)' : '#fff', 26, 'center', 800);
    if (S.ok) {
      /* 그때의 막대 */
      var X0 = 150, U = 200, K = 900, e = U + (E(Tat(S.k)) - 1) * K, a1 = L(20) * K;
      txt(c, '흡수', 24, 692, '#ffd9b0', 22, 'left', 800); rr(c, X0, 670, U, 30, 8, '#6b7682'); rr(c, X0 + U + 2, 670, a1, 30, 8, '#ff7a2a');
      txt(c, '방출', 24, 736, '#bfe6ff', 22, 'left', 800); rr(c, X0, 714, e, 30, 8, '#3aa0e8');
      txt(c, S.k + '분일 때 (막대 차이 과장)', X0 + U + a1 + 14, 692, 'rgba(255,255,255,.7)', 18, 'left', 600);
    }
  }
  function judge() {
    S.tries++; var k = S.k;
    if (k < 15) out.push(k + '분 · 아직 온도가 오르고 있어요. 이때는 흡수하는 양이 방출하는 양보다 많아요. 조금 더 뒤를 찾아봐요.');
    else if (k > 22) out.push(k + '분 · 이때도 온도는 일정하지만, 일정해지기 <b>시작한</b> 때는 더 앞이에요.');
    else { S.ok = true; out.push(k + '분 · 맞아요! 약 18분부터 온도가 더 오르지 않아요. 흡수하는 양 = 방출하는 양, <b>복사 평형</b>이에요. (시도 ' + S.tries + '번)'); }
  }
  function mv(x) { if (!S.drag) return; var k = Math.round((x - GX0) / (GX1 - GX0) * TMAX); S.k = Math.max(1, Math.min(29, k)); S.moved = true; }
  return {
    step: function (dt) { t += dt; }, draw: draw,
    down: function (x, y) {
      if (x >= BTN.x && x <= BTN.x + BTN.w && y >= BTN.y && y <= BTN.y + BTN.h) { if (!S.ok) judge(); return false; }
      if (S.ok) return false;
      if (y > GY1 - 20 && y < GY0 + 100 && x > GX0 - 20 && x < GX1 + 20) { S.drag = true; mv(x); return true; }
      return false;
    },
    move: mv,
    up: function () { S.drag = false; },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: S.ok ? 1 : 0 }; },
    reset: reset
  };
}

window.WX2 = { createCup: createCup, createMark: createMark, E: E, L: L, Teq: Teq, wave: wave, irCol: irCol, irU: irU, irLegend: irLegend, RATE: RATE };
})();
