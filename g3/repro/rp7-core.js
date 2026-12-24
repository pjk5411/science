/* 생식과 유전 7차시 「수정란이 개체가 되는 과정」 · 그림 도구와 실험 (전역 RP7)
   글씨·도형은 rp3-core.js(RP3), 정자 그림은 rp5-core.js(RP5)를 빌려 씀
   RP7.createCleave : 수정란의 초기 세포분열과 몸을 구성하는 세포의 체세포분열을 손잡이 하나로 함께 진행해 비교
   RP7.createPath   : 난자를 끌어 수란관에서 정자를 만나고, 분열하며 자궁으로 이동해 자궁 안쪽 벽에 파묻히기까지
   과학 약속
   - 수정란의 초기 분열은 체세포분열. 분열해도 덩어리 전체의 크기는 수정란과 거의 같고 세포 하나는 작아진다.
   - 비교를 위해 두 세포의 처음 크기를 같게 그린다(실제 난자·수정란은 몸의 보통 세포보다 훨씬 크다).
   - 정자 1개만 난자 속으로 들어간다. 수정은 수란관에서, 파묻히는 곳은 자궁 안쪽 벽.
   - 자궁 그림은 간단히 나타낸 모형. 크기·빠르기는 실제 비율이 아니다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var R = window.RP3, M = window.RP5, T = R.T, box = R.box, dot = R.dot, el = R.el, line = R.line;
  var TAU = 6.283185;
  function cl(v) { return Math.max(0, Math.min(1, v)); }
  function ez(v) { v = cl(v); return v * v * (3 - 2 * v); }
  function mix(a, b, k) { return a + (b - a) * k; }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function button(c, b, label, col) { box(c, b.x, b.y, b.w, b.h, 18, col || '#0a66c2', '#fff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', 32, 'center', 800, b.w - 16); }

  /* ---------- 세포 한 개 ---------- */
  function ball(c, x, y, r, o) {
    o = o || {};
    var g = c.createRadialGradient(x - r * .3, y - r * .35, r * .1, x, y, r);
    if (o.egg !== false) { g.addColorStop(0, o.back ? '#eac391' : '#ffe9c4'); g.addColorStop(1, o.back ? '#c08a56' : '#e3a567'); }
    else { g.addColorStop(0, o.back ? '#8ccdb0' : '#c6f0da'); g.addColorStop(1, o.back ? '#4b8c70' : '#6fbd98'); }
    el(c, x, y, r, r, g, o.egg !== false ? '#fff0d8' : '#e2fff0', Math.max(1.5, r * .045));
    if (o.nuc !== false) el(c, x + r * .08, y - r * .04, r * .3, r * .28, o.back ? '#6e4fa3' : '#8a62c4', '#4f3391', Math.max(1, r * .03));
  }
  /* 수정란의 분열: 막(반지름 R) 안에서 세포가 나뉨 */
  var LAY = {
    1: [[0, 0, .96, 0]],
    2: [[-.42, 0, .6, 0], [.42, 0, .6, 0]],
    4: [[-.4, -.4, .48, 0], [.4, -.4, .48, 0], [-.4, .4, .48, 0], [.4, .4, .48, 0]],
    8: [[-.56, 0, .4, 1], [0, -.56, .4, 1], [.56, 0, .4, 1], [0, .56, .4, 1], [-.32, -.32, .4, 0], [.32, -.32, .4, 0], [-.32, .32, .4, 0], [.32, .32, .4, 0]]
  };
  var KIDS = { 1: [[0, 1]], 2: [[0, 2], [1, 3]], 4: [[0, 4], [1, 5], [3, 6], [2, 7]] };
  function zona(c, x, y, r) { el(c, x, y, r * 1.1, r * 1.1, 'rgba(255,240,215,.12)', 'rgba(255,240,215,.75)', Math.max(2, r * .035)); }
  /* d = 분열 횟수(0~3, 소수면 분열하는 중) */
  function cleave(c, x, y, R0, d) {
    d = Math.max(0, Math.min(3, d));
    zona(c, x, y, R0);
    var k = Math.min(2, Math.floor(d)), f = d >= 3 ? 1 : ez((d - k) / .8), N = 1 << k, A = LAY[N], B = LAY[N * 2], list = [];
    if (d === 0) list = LAY[1];
    else for (var i = 0; i < N; i++) KIDS[N][i].forEach(function (j) {
      var a = A[i], b = B[j];
      list.push([mix(a[0], b[0], f), mix(a[1], b[1], f), mix(a[2], b[2], ez(f * 1.2)), f > .5 ? b[3] : a[3]]);
    });
    list.slice().sort(function (p, q) { return q[3] - p[3]; }).forEach(function (s) { ball(c, x + s[0] * R0, y + s[1] * R0, s[2] * R0, { back: !!s[3] }); });
  }
  /* 작은 세포가 모인 덩어리(64개쯤). hollow 면 속이 빈 공 모양 */
  function many(c, x, y, R0, hollow) {
    zona(c, x, y, R0);
    var i;
    if (!hollow) {
      for (i = 0; i < 26; i++) { var a = i * 2.39996, d = .72 * Math.sqrt((i + .5) / 26); ball(c, x + Math.cos(a) * d * R0, y + Math.sin(a) * d * R0, R0 * .25, { back: i > 14 && i % 2 === 0 }); }
      return;
    }
    el(c, x, y, R0 * .92, R0 * .92, 'rgba(255,233,196,.25)', null);
    for (i = 0; i < 18; i++) { var t = i / 18 * TAU; ball(c, x + Math.cos(t) * R0 * .8, y + Math.sin(t) * R0 * .8, R0 * .17); }
    [[-.2, .34], [.14, .4], [.02, .14], [-.34, .12], [.34, .2]].forEach(function (p) { ball(c, x + p[0] * R0, y + p[1] * R0, R0 * .19); });
  }
  /* 몸을 구성하는 세포의 체세포분열: 나뉜 뒤 커짐 */
  var GRID = { 1: [[0, 0]], 2: [[-1, 0], [1, 0]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 8: [[-2, -1.75], [0, -1.75], [2, -1.75], [-1, 0], [1, 0], [-2, 1.75], [0, 1.75], [2, 1.75]] };
  var SK = { 1: [[0, 1]], 2: [[0, 2], [1, 3]], 4: [[0, 1], [2, 4], [5, 3], [6, 7]] };
  function soma(c, x, y, R0, d) {
    d = Math.max(0, Math.min(3, d));
    var k = Math.min(2, Math.floor(d)), u = d - k, N = 1 << k, A = GRID[N], B = GRID[N * 2], f = ez(u / .5), g = ez((u - .5) / .45);
    if (d === 0) { ball(c, x, y, R0, { egg: false }); return; }
    if (d >= 3) { GRID[8].forEach(function (p) { ball(c, x + p[0] * R0, y + p[1] * R0, R0, { egg: false }); }); return; }
    for (var i = 0; i < N; i++) SK[N][i].forEach(function (j, s) {
      var a = A[i], b = B[j], half = R0 * .6;
      /* 먼저 둘로 나뉘고(작아짐), 그다음 다시 커지며 자리를 넓힘 */
      var px = a[0] + (s ? .5 : -.5) * f, py = a[1];
      ball(c, x + mix(px, b[0], g) * R0, y + mix(py, b[1], g) * R0, u < .5 ? mix(R0, half, f) : mix(half, R0, g), { egg: false });
    });
  }

  /* ---------- 올챙이 ---------- */
  function tadpole(c, x, y, s, a, t) {
    c.save(); c.translate(x, y); c.rotate(a || 0); c.scale(s || 1, s || 1);
    var w = Math.sin((t || 0) * 6) * 16;
    c.fillStyle = 'rgba(120,135,110,.55)'; c.beginPath(); c.moveTo(-14, -20);
    c.bezierCurveTo(-60, -34 + w * .3, -100, -18 + w, -142, w * 1.3);
    c.bezierCurveTo(-100, 14 + w, -60, 34 + w * .3, -14, 20); c.closePath(); c.fill();
    c.strokeStyle = '#2b2f22'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(-22, 0); c.bezierCurveTo(-60, w * .4, -92, w, -130, w * 1.2); c.stroke();
    var g = c.createRadialGradient(8, -10, 4, 0, 0, 44); g.addColorStop(0, '#6d7452'); g.addColorStop(1, '#2b2f22');
    c.fillStyle = g; c.beginPath(); c.moveTo(44, 0); c.bezierCurveTo(44, -22, 14, -32, -8, -28); c.bezierCurveTo(-34, -22, -34, 22, -8, 28); c.bezierCurveTo(14, 32, 44, 22, 44, 0); c.fill();
    dot(c, 24, -14, 6, '#d9d2a8'); dot(c, 25.5, -14, 3, '#111'); dot(c, 24, 14, 6, '#d9d2a8'); dot(c, 25.5, 14, 3, '#111');
    c.restore();
  }
  /* 개구리알: 투명한 우무질 속의 둥근 알 */
  function frogEgg(c, x, y, r) {
    el(c, x, y, r * 1.75, r * 1.75, 'rgba(190,230,255,.16)', 'rgba(210,240,255,.5)', 2);
    var g = c.createRadialGradient(x - r * .3, y - r * .35, r * .1, x, y, r); g.addColorStop(0, '#6a6050'); g.addColorStop(1, '#1f1b16');
    el(c, x, y, r, r, g, null); el(c, x, y + r * .42, r * .72, r * .46, 'rgba(235,225,195,.55)', null);
  }

  /* ---------- 태아·아기 (옆모습, 웅크린 모습. 머리 위·오른쪽) 크기 s=1 이면 높이 약 240 ---------- */
  function fetus(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0); c.scale(s || 1, s || 1);
    var skin = c.createRadialGradient(-10, -30, 20, 0, 0, 150); skin.addColorStop(0, '#ffd9c4'); skin.addColorStop(1, '#e59f87');
    c.fillStyle = skin; c.strokeStyle = '#a8604d'; c.lineWidth = 3; c.lineJoin = 'round'; c.lineCap = 'round';
    /* 몸통: 둥글게 굽은 등 */
    c.beginPath(); c.moveTo(-6, -42);
    c.bezierCurveTo(-62, -34, -92, 16, -74, 66); c.bezierCurveTo(-60, 106, -14, 118, 20, 98);
    c.bezierCurveTo(40, 84, 34, 58, 20, 44); c.bezierCurveTo(10, 24, 24, -4, 40, -22); c.closePath(); c.fill(); c.stroke();
    /* 다리: 무릎을 배 쪽으로 */
    c.beginPath(); c.moveTo(-30, 72);
    c.bezierCurveTo(-4, 40, 32, 24, 58, 34); c.bezierCurveTo(74, 42, 72, 60, 62, 76);
    c.bezierCurveTo(56, 86, 52, 92, 56, 100); c.bezierCurveTo(70, 100, 80, 106, 76, 114); c.bezierCurveTo(66, 122, 42, 120, 34, 108);
    c.bezierCurveTo(30, 96, 38, 76, 40, 66); c.bezierCurveTo(22, 72, 8, 94, -12, 98); c.bezierCurveTo(-34, 100, -42, 86, -30, 72); c.closePath(); c.fill(); c.stroke();
    /* 머리 */
    c.beginPath(); c.moveTo(-14, -52);
    c.bezierCurveTo(-30, -104, 4, -138, 46, -132); c.bezierCurveTo(84, -126, 100, -94, 94, -66);
    c.bezierCurveTo(92, -58, 100, -52, 96, -47); c.bezierCurveTo(93, -44, 90, -45, 89, -43); c.bezierCurveTo(90, -37, 87, -34, 84, -34);
    c.bezierCurveTo(88, -28, 82, -20, 70, -18); c.bezierCurveTo(44, -8, 0, -16, -14, -52); c.closePath(); c.fill(); c.stroke();
    /* 눈(감음)·귀 */
    c.beginPath(); c.moveTo(68, -70); c.quadraticCurveTo(76, -64, 84, -69); c.stroke();
    c.beginPath(); c.moveTo(34, -66); c.bezierCurveTo(16, -78, 12, -52, 24, -46); c.bezierCurveTo(32, -42, 38, -50, 34, -54); c.stroke();
    /* 팔: 팔꿈치를 굽혀 얼굴 앞으로, 손가락 */
    c.beginPath(); c.moveTo(-6, -10);
    c.bezierCurveTo(6, 8, 14, 28, 30, 30); c.bezierCurveTo(46, 30, 58, 12, 68, 0);
    c.bezierCurveTo(72, -4, 80, -2, 84, -8); c.bezierCurveTo(88, -14, 82, -16, 79, -13); c.bezierCurveTo(84, -20, 79, -24, 74, -19); c.bezierCurveTo(76, -26, 68, -26, 66, -20);
    c.bezierCurveTo(60, -14, 58, -12, 54, -8); c.bezierCurveTo(46, 2, 38, 10, 32, 10); c.bezierCurveTo(24, 6, 20, -8, 12, -18); c.bezierCurveTo(2, -28, -14, -24, -6, -10); c.closePath(); c.fill(); c.stroke();
    c.restore();
  }

  /* ---------- 자궁 모형 (1120×760 좌표) ---------- */
  var PATH = [[190, 500], [128, 420], [150, 318], [212, 232], [292, 208], [372, 232], [448, 262], [520, 296], [590, 328], [648, 362]];
  var LEN = [0]; (function () { for (var i = 1; i < PATH.length; i++) LEN[i] = LEN[i - 1] + Math.hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1]); })();
  var TOT = LEN[LEN.length - 1];
  function at(s) {
    var d = cl(s) * TOT, i = 1; while (i < PATH.length - 1 && LEN[i] < d) i++;
    var k = (d - LEN[i - 1]) / (LEN[i] - LEN[i - 1]);
    return [mix(PATH[i - 1][0], PATH[i][0], k), mix(PATH[i - 1][1], PATH[i][1], k)];
  }
  function nearS(x, y) { var best = 0, bd = 1e9; for (var i = 0; i <= 200; i++) { var p = at(i / 200), d = Math.hypot(p[0] - x, p[1] - y); if (d < bd) { bd = d; best = i / 200; } } return [best, bd]; }
  function tube(c, m) {
    c.save(); if (m) { c.translate(1120, 0); c.scale(-1, 1); }
    function path() { c.beginPath(); c.moveTo(452, 264); c.bezierCurveTo(380, 236, 336, 208, 280, 208); c.bezierCurveTo(212, 210, 168, 260, 148, 326); }
    c.lineCap = 'round'; path(); c.strokeStyle = '#b4566a'; c.lineWidth = 66; c.stroke(); path(); c.strokeStyle = '#4a1f2c'; c.lineWidth = 48; c.stroke();
    /* 난소 쪽 끝의 술 */
    c.strokeStyle = '#b4566a'; c.lineWidth = 13;
    [[108, 372], [134, 388], [164, 386], [188, 366]].forEach(function (p) { c.beginPath(); c.moveTo(150, 318); c.quadraticCurveTo((150 + p[0]) / 2 - 6, (318 + p[1]) / 2, p[0], p[1]); c.stroke(); });
    /* 난소 */
    var g = c.createRadialGradient(172, 478, 8, 190, 500, 82); g.addColorStop(0, '#f8d9b4'); g.addColorStop(1, '#c98a78');
    el(c, 190, 500, 80, 58, g, '#f3c9bd', 4);
    [[152, 486, 9], [214, 476, 12], [226, 516, 8], [166, 526, 11]].forEach(function (p) { el(c, p[0], p[1], p[2], p[2], 'rgba(255,240,220,.55)', '#a86a58', 2); });
    c.restore();
  }
  function womb(c) {
    tube(c, false); tube(c, true);
    /* 자궁 벽 */
    c.beginPath(); c.moveTo(420, 250);
    c.bezierCurveTo(470, 190, 650, 190, 700, 250); c.bezierCurveTo(760, 330, 690, 500, 622, 582); c.lineTo(614, 700); c.lineTo(506, 700); c.lineTo(498, 582);
    c.bezierCurveTo(430, 500, 360, 330, 420, 250); c.closePath();
    c.fillStyle = '#b4566a'; c.fill(); c.strokeStyle = '#f0b3bd'; c.lineWidth = 4; c.stroke();
    /* 자궁 안 (안쪽 벽) */
    c.beginPath(); c.moveTo(452, 258);
    c.bezierCurveTo(500, 266, 620, 266, 668, 258); c.bezierCurveTo(688, 330, 624, 460, 578, 540); c.lineTo(578, 700); c.lineTo(542, 700); c.lineTo(542, 540);
    c.bezierCurveTo(496, 460, 432, 330, 452, 258); c.closePath();
    c.fillStyle = '#4a1f2c'; c.fill(); c.strokeStyle = '#e88a9c'; c.lineWidth = 12; c.stroke();
  }
  function wombNames(c) {
    T(c, '수란관', 268, 150, '#ffd7de', 34, 'center', 900);
    T(c, '난소', 190, 606, '#ffe0cc', 34, 'center', 900);
    T(c, '수란관', 852, 150, '#ffd7de', 34, 'center', 900);
    T(c, '난소', 930, 606, '#ffe0cc', 34, 'center', 900);
    T(c, '자궁', 560, 188, '#fff', 36, 'center', 900);
  }

  /* ---------- 실험 1: 두 세포의 분열 비교 ---------- */
  function createCleave() {
    var S, out = [], got = {};
    var BSAVE = { x: 380, y: 690, w: 360, h: 62 }, TX0 = 130, TX1 = 990, TY = 636;
    function reset() { S = { d: 0, goal: 0, drag: false, moved: false }; }
    reset();
    function atStop() { var i = Math.round(S.d); return !S.drag && Math.abs(S.d - i) < .02 ? i : -1; }
    function setX(x) { S.d = S.goal = Math.max(0, Math.min(3, (x - TX0) / (TX1 - TX0) * 3)); if (S.d > .05) S.moved = true; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(got).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var i = atStop();
        if (inb(BSAVE, x, y)) {
          if (i > 0) { got[i] = 1; out.push('<b>분열 ' + i + '번 · 세포 ' + (1 << i) + '개</b><br>수정란: 덩어리 크기는 처음과 거의 같음, 세포 하나는 작아짐<br>몸의 세포: 덩어리가 커짐, 세포 하나는 처음 크기만큼 커짐'); }
          return false;
        }
        if (y > TY - 40 && y < TY + 40) { S.drag = true; setX(x); return true; }
        return false;
      },
      move: function (x) { if (S.drag) setX(x); },
      up: function () { if (!S.drag) return; S.drag = false; S.goal = Math.round(S.d); },
      step: function (dt) { if (!S.drag && S.d !== S.goal) { var q = S.goal - S.d, m = dt * 1.4; S.d = Math.abs(q) <= m ? S.goal : S.d + (q > 0 ? m : -m); } },
      draw: function (c) {
        var i;
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        T(c, '수정란', 280, 62, '#ffd9a8', 44, 'center', 900);
        T(c, '몸을 구성하는 세포', 840, 62, '#9fe8c4', 44, 'center', 900, 520);
        line(c, 560, 90, 560, 530, 'rgba(255,255,255,.28)', 3);
        cleave(c, 280, 310, 84, S.d);
        soma(c, 840, 310, 80, S.d);
        if (S.moved) {
          c.save(); c.setLineDash([10, 9]);
          el(c, 280, 310, 97, 97, null, '#ffd60a', 4); el(c, 840, 310, 84, 84, null, '#ffd60a', 4);
          c.restore();
          T(c, '노란 점선: 처음 크기', 560, 556, '#ffd60a', 28, 'center', 800, 500);
        }
        line(c, TX0, TY, TX1, TY, 'rgba(255,255,255,.3)', 10);
        line(c, TX0, TY, TX0 + (TX1 - TX0) * S.d / 3, TY, '#ffd60a', 10);
        for (i = 0; i <= 3; i++) {
          var sx = TX0 + (TX1 - TX0) * i / 3;
          dot(c, sx, TY, 10, i <= S.d + .02 ? '#ffd60a' : '#6b7f99');
          T(c, i ? '분열 ' + i + '번' : '처음', sx, TY - 36, Math.round(S.d) === i ? '#fff' : '#a9bbd4', 30, 'center', Math.round(S.d) === i ? 900 : 700);
        }
        dot(c, TX0 + (TX1 - TX0) * S.d / 3, TY, 27, '#ffd60a');
        T(c, '↔', TX0 + (TX1 - TX0) * S.d / 3, TY + 11, '#111', 30, 'center', 900);
        i = atStop();
        if (i > 0) button(c, BSAVE, '지금 모습 적기', got[i] ? '#3b5572' : '#0a66c2');
        else T(c, '노란 손잡이를 오른쪽으로 끌어요', 560, 732, '#ffd60a', 34, 'center', 800, 1000);
      }
    };
  }

  /* ---------- 실험 2: 난자를 따라가기 ---------- */
  var MEET = .30, K = .76, OY = 90;
  function createPath() {
    var S, out = [], got = {};
    function reset() { S = { s: 0, drag: false, fert: 0, emb: 0, t: 0, ph: 0 }; }
    reset();
    function rec(k, str) { if (!got['r' + k]) got['r' + k] = 1; if (!S.done) S.done = {}; if (!S.done[k]) { S.done[k] = 1; out.push(str); } }
    /* 지금 자리에서의 분열 횟수 */
    function stage(s) { return s < .42 ? 0 : s < .54 ? 1 : s < .66 ? 2 : s < .76 ? 3 : 4; }
    function drawCell(c, x, y) {
      var k = stage(S.s);
      if (S.fert < 1) { el(c, x, y, 40, 40, 'rgba(255,240,215,.16)', 'rgba(255,240,215,.75)', 2); ball(c, x, y, 34); }
      else if (k <= 3) cleave(c, x, y, 36, k);
      else many(c, x, y, 36, S.s > .9);
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(got).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        x /= K; y = (y - OY) / K;
        var p = at(S.s);
        if (!S.emb && !(S.fert > 0 && S.fert < 1) && Math.hypot(x - p[0], y - p[1]) < 90) { S.drag = true; return true; }
        return false;
      },
      move: function (x, y) {
        if (!S.drag) return;
        var q = nearS(x / K, (y - OY) / K);
        if (q[1] > 140 || q[0] <= S.s || q[0] - S.s > .16) return;   /* 앞으로만, 길을 건너뛰지 않음 */
        S.s = q[0];
        if (S.fert < 1 && S.s >= MEET) { S.s = MEET; S.drag = false; if (!S.fert) S.fert = .001; return; }
        var k = stage(S.s);
        if (k >= 1) rec(2, '<b>수란관</b> 세포 2개');
        if (k >= 2) rec(3, '<b>수란관</b> 세포 4개');
        if (k >= 3) rec(4, '<b>수란관</b> 세포 8개, 덩어리 크기는 처음과 거의 같음');
        if (S.s > .8) rec(5, '<b>자궁</b> 더 작은 세포가 많이 모인 덩어리');
        if (S.s >= .985) { S.s = 1; S.drag = false; S.emb = .001; }
      },
      up: function () { S.drag = false; },
      step: function (dt) {
        S.t += dt;
        if (S.fert > 0 && S.fert < 1) { S.fert = Math.min(1, S.fert + dt / 3.2); if (S.fert >= 1) rec(1, '<b>수란관</b> 정자 1개가 난자와 합쳐져 수정란이 됨<br>염색체 23개 + 23개 = 46개'); }
        if (S.emb > 0 && S.emb < 1) { S.emb = Math.min(1, S.emb + dt / 2); if (S.emb >= 1) rec(6, '<b>자궁 안쪽 벽</b> 세포 덩어리가 벽에 파묻힘 (수정 후 약 1주일 무렵)'); }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        c.save(); c.translate(0, OY); c.scale(K, K);
        womb(c);
        T(c, '수란관', 268, 150, '#ffd7de', 44, 'center', 900); T(c, '난소', 190, 616, '#ffe0cc', 44, 'center', 900);
        T(c, '수란관', 852, 150, '#ffd7de', 44, 'center', 900); T(c, '난소', 930, 616, '#ffe0cc', 44, 'center', 900);
        T(c, '자궁', 560, 186, '#fff', 48, 'center', 900);
        /* 지나온 길 */
        c.save(); c.setLineDash([4, 14]); c.strokeStyle = 'rgba(255,214,10,.75)'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath();
        for (var i = 0; i <= 60; i++) { var q = at(S.s * i / 60); if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }
        c.stroke(); c.restore();
        var p = at(S.s), m = at(MEET), j;
        /* 수란관에서 기다리는 정자 */
        if (S.fert < 1) {
          for (j = 0; j < 4; j++) {
            var sx = m[0] + 84 + j * 17 + Math.sin(S.t * 2 + j) * 5, sy = m[1] + (j - 1.5) * 9 + Math.cos(S.t * 2.4 + j) * 3, ang = Math.atan2(m[1] - sy, m[0] - sx);
            if (j === 1 && S.fert > 0) { var f = ez(S.fert / .55); if (S.fert > .55) continue; sx = mix(sx, m[0] + 34, f); sy = mix(sy, m[1] + 6, f); }
            M.sperm(c, sx, sy, .34, ang, S.t * 1.6 + j);
          }
        }
        var bury = ez(S.emb);
        drawCell(c, p[0] + bury * 24, p[1] + bury * 4);
        if (bury > 0) {   /* 벽이 덮어 감쌈 */
          c.save(); c.strokeStyle = '#e88a9c'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.arc(p[0] + 24, p[1] + 4, 46, -2.5 + (1 - bury) * 1.2, 2.3 - (1 - bury) * 1.2); c.stroke();
          c.beginPath(); c.arc(p[0] + 24, p[1] + 4, 46, 2.3 - (1 - bury) * 1.2, 2.3 + bury * 1.45); c.stroke(); c.restore();
        }
        c.restore();
        /* 크게 보기 */
        box(c, 800, 196, 310, 344, 24, '#14263a', '#ffd60a', 3);
        T(c, '크게 보기', 955, 242, '#ffd60a', 30, 'center', 900);
        if (S.fert < 1) {
          var g = S.fert;
          zona(c, 942, 384, 92); ball(c, 942, 384, 92, { nuc: false });
          el(c, 918, 372, 22, 20, '#8a62c4', '#4f3391', 3);
          if (g > .55) { var a = ez((g - .55) / .45); el(c, mix(1026, 948, a), mix(396, 378, a), 18, 16, '#5a7fd0', '#e8f4ff', 2); }
          else if (g > 0) M.sperm(c, mix(1080, 1020, ez(g / .55)), mix(440, 402, ez(g / .55)), .55, -2.6, S.t * 1.6);
          if (!g) T(c, '난자', 955, 522, '#fff', 32, 'center', 800);
        } else {
          var k = stage(S.s);
          if (k <= 3) cleave(c, 955, 382, 92, k); else many(c, 955, 382, 92, S.s > .9);
          T(c, k === 0 ? '수정란' : k <= 3 ? '세포 ' + (1 << k) + '개' : '세포가 많은 덩어리', 955, 522, '#fff', 30, 'center', 800, 296);
        }
        var msg = S.emb >= 1 ? '끝까지 따라왔어요. 기록을 위에서부터 읽어 봐요.' : S.fert > 0 && S.fert < 1 ? '정자 1개가 난자 속으로 들어가요' : S.s === 0 ? '난소에서 나온 난자를 끌어 수란관을 따라가요' : S.fert < 1 ? '수란관을 따라 계속 끌어요' : '자궁 쪽으로 계속 끌어 안쪽 벽까지 가요';
        box(c, 60, 708, 1000, 46, 14, 'rgba(255,255,255,.08)');
        T(c, msg, 560, 742, '#ffd60a', 32, 'center', 800, 970);
      }
    };
  }

  window.RP7 = { ball: ball, zona: zona, cleave: cleave, many: many, soma: soma, tadpole: tadpole, frogEgg: frogEgg, fetus: fetus, womb: womb, wombNames: wombNames, at: at, createCleave: createCleave, createPath: createPath };
})();
