/* 생식과 유전 1차시 「세포분열이 필요한 까닭」 · 그림 도구와 실험 (전역 RP1)
   RP1.createCut  : 한 변 2 cm 우무 조각을 칼로 잘라 표에 적기 (부피는 그대로, 표면적은 늘어남)
   RP1.createDye  : 큰 조각·작은 조각을 식용 색소 용액에 담갔다가 가운데를 잘라 보기
   RP1.createGrow : 정육면체 세포 모형을 키우고 나누며 표면적·부피·비 기록하기
   과학 약속
   - 같은 시간 동안 색소가 겉에서 스며든 깊이는 조각의 크기와 관계없이 같다(크기가 다른 것은 가운데까지의 거리).
   - 깊이는 시간의 제곱근에 비례하게 늘어난다(확산). 10분에 0.55 cm 는 알아보기 위한 예시 값이다.
   - 자르거나 분열해도 전체 부피는 변하지 않는다. 우무 조각·세포 모형은 실제 세포를 단순화한 모형이다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, F = 'px Pretendard Variable, Pretendard, system-ui', C30 = .866;
  function T(c, s, x, y, col, px, al, wt, max) {
    var p = px || 32, f = function () { c.font = (wt || 800) + ' ' + p + F; };
    f(); if (max) while (p > 16 && c.measureText(s).width > max) { p--; f(); }
    c.fillStyle = col || '#fff'; c.textAlign = al || 'center'; c.fillText(s, x, y);
  }
  function box(c, x, y, w, h, r, f, l, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (l) { c.strokeStyle = l; c.lineWidth = lw || 2; c.stroke(); } }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function lg(c, x0, y0, x1, y1, st) { var g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }
  function rg(c, x, y, r0, r1, st) { var g = c.createRadialGradient(x, y, r0, x, y, r1); st.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }
  function poly(c, P, f, l, lw) { c.beginPath(); P.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (l) { c.strokeStyle = l; c.lineWidth = lw || 2; c.stroke(); } }

  /* ---------- 비스듬히 본 상자(우무 조각) ----------
     iso(o,u): 3차원 점(x,y,z) → 화면. x 는 오른쪽 아래, y 는 왼쪽 아래, z 는 위 */
  function iso(ox, oy, u) { return function (x, y, z) { return [ox + (x - y) * C30 * u, oy + (x + y) * .5 * u - z * u]; }; }
  var AGAR = { top: ['#fff7e2', '#f2e3bd'], left: ['#ead9ae', '#cdb783'], right: ['#dcc794', '#b99f68'], edge: '#8a7246' };
  var DYED = { top: ['#ff7b86', '#e2475c'], left: ['#d63a50', '#ae2238'], right: ['#bd2b42', '#8c1a2c'], edge: '#5d0f1c' };
  function block(c, P, x, y, z, a, b, h, col) {
    col = col || AGAR;
    function face(pts, cc) { var g = lg(c, pts[0][0], pts[0][1], pts[2][0], pts[2][1], [[0, cc[0]], [1, cc[1]]]); poly(c, pts, g, col.edge, 2.5); }
    face([P(x, y + b, z + h), P(x + a, y + b, z + h), P(x + a, y + b, z), P(x, y + b, z)], col.left);
    face([P(x + a, y, z + h), P(x + a, y + b, z + h), P(x + a, y + b, z), P(x + a, y, z)], col.right);
    face([P(x, y, z + h), P(x + a, y, z + h), P(x + a, y + b, z + h), P(x, y + b, z + h)], col.top);
    var p = P(x + a * .22, y + b * .3, z + h), q = P(x + a * .6, y + b * .18, z + h);
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(p[0], p[1]); c.quadraticCurveTo((p[0] + q[0]) / 2, (p[1] + q[1]) / 2 - 6, q[0], q[1]); c.stroke();
  }
  /* 칼 (손잡이 끝이 (x,y) 오른쪽 위, 날 끝이 (x,y)) */
  function knife(c, x, y, s) {
    c.save(); c.translate(x, y); c.rotate(-.62); c.scale(s || 1, s || 1);
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(30, -16, 90, -19, 128, -17); c.lineTo(128, 8); c.bezierCurveTo(80, 10, 30, 9, 0, 0); c.closePath();
    c.fillStyle = lg(c, 0, -18, 0, 10, [[0, '#f4f7fa'], [.6, '#b9c3cd'], [1, '#e8eef3']]); c.fill(); c.strokeStyle = '#66727e'; c.lineWidth = 2; c.stroke();
    box(c, 126, -20, 92, 30, 13, lg(c, 0, -20, 0, 10, [[0, '#9a6233'], [1, '#5d3718']]), '#3e2410', 2);
    dot(c, 150, -5, 4, '#e9d9b8'); dot(c, 192, -5, 4, '#e9d9b8');
    c.restore();
  }
  function button(c, b, label, on) { box(c, b.x, b.y, b.w, b.h, 18, on === false ? '#33404f' : '#0a66c2', '#fff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 13, '#fff', 36, 'center', 800, b.w - 20); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function bg(c) { c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760); }

  /* 조각 수에 따른 값: k = [x를 자름, y를 자름, z를 자름] (0 또는 1) */
  function cutVals(k) {
    var sx = 2 / (1 + k[0]), sy = 2 / (1 + k[1]), sz = 2 / (1 + k[2]), n = (1 + k[0]) * (1 + k[1]) * (1 + k[2]);
    var sa = n * 2 * (sx * sy + sy * sz + sx * sz);
    return { n: n, v: n * sx * sy * sz, sa: sa, r: sa / (n * sx * sy * sz), s: [sx, sy, sz] };
  }
  /* 자른 조각 모두 그리기. g = 벌어진 정도(자른 방향마다 0~1) */
  function pieces(c, P, k, g, col) {
    var v = cutVals(k), L = [];
    for (var i = 0; i <= k[0]; i++) for (var j = 0; j <= k[1]; j++) for (var m = 0; m <= k[2]; m++)
      L.push([i * v.s[0] + (i - k[0] / 2) * .55 * g[0], j * v.s[1] + (j - k[1] / 2) * .55 * g[1], m * v.s[2] + m * .5 * g[2], i + j + m]);
    L.sort(function (a, b) { return a[3] - b[3]; });
    L.forEach(function (p) { block(c, P, p[0], p[1], p[2], v.s[0], v.s[1], v.s[2], col); });
  }

  /* ================= 실험 1: 자르기 ================= */
  function createCut() {
    var S, out = [], seen = {};
    var OX = 480, OY = 420, U = 128, HOME = { x: 870, y: 560 };
    var P = iso(OX, OY, U);
    var SPOT = [[1, 2, 1], [2, 1, 1], [2, 2, 1]];   /* ① 세로 ② 세로 ③ 가로 */
    var LINE = [[[[1, 0, 2], [1, 2, 2]], [[1, 2, 2], [1, 2, 0]]], [[[0, 1, 2], [2, 1, 2]], [[2, 1, 2], [2, 1, 0]]], [[[0, 2, 1], [2, 2, 1]], [[2, 2, 1], [2, 0, 1]]]];
    var TAG = SPOT.map(function (s) { return P(s[0], s[1], s[2]); });
    var REC = { x: 40, y: 640, w: 330, h: 92 };
    function reset() { S = { k: [0, 0, 0], g: [0, 0, 0], drag: false, kx: HOME.x, ky: HOME.y, t: 0, last: null }; }
    reset();
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(REC, x, y)) {
          var v = cutVals(S.k); seen[v.n] = 1; S.last = v;
          out.push('조각 <b>' + v.n + '</b>개 · 부피 <b>' + v.v + '</b> cm³ · 표면적 <b style="color:#ffd60a">' + v.sa + '</b> cm² · 표면적÷부피 <b style="color:#7cf29a">' + v.r + '</b>');
          return false;
        }
        for (var i = 0; i < 3; i++) if (!S.k[i] && Math.hypot(x - TAG[i][0], y - TAG[i][1]) < 42) { S.k[i] = 1; S.last = null; return false; }
        if (Math.hypot(x - S.kx - 90, y - S.ky + 55) < 130 || Math.hypot(x - S.kx, y - S.ky) < 80) { S.drag = true; S.dx = x - S.kx; S.dy = y - S.ky; return true; }
        return false;
      },
      move: function (x, y) {
        if (!S.drag) return; S.kx = Math.max(20, Math.min(1040, x - S.dx)); S.ky = Math.max(80, Math.min(740, y - S.dy));
      },
      up: function () {
        if (S.drag) for (var i = 0; i < 3; i++) if (!S.k[i] && Math.hypot(S.kx - TAG[i][0], S.ky - TAG[i][1]) < 55) { S.k[i] = 1; S.last = null; break; }
        S.drag = false; S.kx = HOME.x; S.ky = HOME.y;
      },
      step: function (dt) { S.t += dt; for (var i = 0; i < 3; i++) if (S.k[i]) S.g[i] = Math.min(1, S.g[i] + dt * 2.5); },
      draw: function (c) {
        bg(c);
        T(c, '한 변이 2 cm인 우무 조각', 480, 58, '#fff', 40);
        c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(OX, OY + 262, 300, 34, 0, 0, TAU); c.fill();
        pieces(c, P, S.k, S.g);
        if (!S.k[0] && !S.k[1] && !S.k[2]) { var a = P(0, 2, 1); T(c, '2 cm', a[0] - 56, a[1] + 12, '#cfe0ff', 34); }
        for (var i = 0; i < 3; i++) if (!S.k[i]) {
          c.setLineDash([12, 9]); c.strokeStyle = '#1f6feb'; c.lineWidth = 4;
          if (!S.k[0] && !S.k[1] && !S.k[2]) LINE[i].forEach(function (sg) { var a = P.apply(null, sg[0]), b = P.apply(null, sg[1]); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); });
          c.setLineDash([]);
          dot(c, TAG[i][0], TAG[i][1], 27 + 2 * Math.sin(S.t * 4), '#ffd60a'); T(c, '①②③'[i], TAG[i][0], TAG[i][1] + 13, '#111', 38, 'center', 900);
        }
        box(c, 780, 110, 320, 190, 18, '#14263a', '#3b5572', 2);
        var v = S.last;
        T(c, '지금 조각', 940, 152, '#9fd3ff', 32);
        if (v) { T(c, '표면적 ' + v.sa + ' cm²', 940, 204, '#ffd60a', 36); T(c, '부피 ' + v.v + ' cm³', 940, 248, '#fff', 36); T(c, '표면적÷부피 ' + v.r, 940, 290, '#7cf29a', 32); }
        else { T(c, '[표에 적기]를', 940, 215, '#8b98a8', 34); T(c, '눌러 확인해요', 940, 260, '#8b98a8', 34); }
        button(c, REC, '표에 적기');
        knife(c, S.kx, S.ky, 1);
        T(c, '칼끝을 동그라미에 놓아요', 840, 720, '#cfe0ff', 30);
      }
    };
  }

  /* ================= 실험 2: 색소 용액 ================= */
  var D10 = .55;                                   /* 10분 동안 스며든 깊이(cm, 예시) */
  function depth(min) { return D10 * Math.sqrt(Math.max(0, min) / 10); }
  /* 가운데를 자른 단면. 한 변 a(cm), u px/cm, 스며든 깊이 d(cm) */
  function section(c, x, y, a, u, d) {
    var s = a * u, dp = Math.min(d * u, s / 2);
    box(c, x - s / 2, y - s / 2, s, s, 6, dp >= s / 2 - .5 ? '#d8364d' : '#f6e8c4');
    if (dp > 0 && dp < s / 2 - .5) {
      c.save(); c.beginPath(); c.rect(x - s / 2, y - s / 2, s, s); c.rect(x - s / 2 + dp, y - s / 2 + dp, s - 2 * dp, s - 2 * dp); c.fillStyle = '#d8364d'; c.fill('evenodd'); c.restore();
      c.strokeStyle = 'rgba(216,54,77,.35)'; c.lineWidth = 7; c.strokeRect(x - s / 2 + dp + 3, y - s / 2 + dp + 3, s - 2 * dp - 6, s - 2 * dp - 6);
    }
    box(c, x - s / 2, y - s / 2, s, s, 6, null, '#8a1c2e', 3);
  }
  function beaker(c, x, y, w, h, t) {
    var top = y + h * .24;
    c.fillStyle = 'rgba(205,35,65,.62)'; c.beginPath(); c.moveTo(x + 8, top); for (var i = 0; i <= 20; i++) c.lineTo(x + 8 + (w - 16) * i / 20, top + Math.sin(i * .9 + t * 2) * 3); c.lineTo(x + w - 8, y + h - 26); c.quadraticCurveTo(x + w - 8, y + h - 8, x + w - 28, y + h - 8); c.lineTo(x + 28, y + h - 8); c.quadraticCurveTo(x + 8, y + h - 8, x + 8, y + h - 26); c.closePath(); c.fill();
    c.strokeStyle = '#d6eeff'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 14, y - 6); c.quadraticCurveTo(x + 4, y, x + 4, y + 18); c.lineTo(x + 4, y + h - 24); c.quadraticCurveTo(x + 4, y + h - 2, x + 28, y + h - 2); c.lineTo(x + w - 28, y + h - 2); c.quadraticCurveTo(x + w - 4, y + h - 2, x + w - 4, y + h - 24); c.lineTo(x + w - 4, y); c.stroke();
    c.lineWidth = 2.5; for (var k = 1; k < 6; k++) { c.beginPath(); c.moveTo(x + 14, y + h - 2 - k * h * .12); c.lineTo(x + 14 + (k % 2 ? 22 : 36), y + h - 2 - k * h * .12); c.stroke(); }
  }
  function createDye() {
    var S, out = [], seen = {};
    var BK = { x: 60, y: 170, w: 400, h: 370 };     /* 비커 */
    var PL = { x: 540, y: 190, w: 540, h: 400 };    /* 유리판 */
    var KH = { x: 890, y: 720 };
    function mk(a, name, hx, hy, bx, by, px, py) { return { a: a, name: name, hx: hx, hy: hy, bx: bx, by: by, px: px, py: py, where: 'home', x: hx, y: hy, min: 0, cut: false }; }
    function reset() { S = { p: [mk(2, '큰 조각', 520, 648, 180, 440, 690, 390), mk(1, '작은 조각', 120, 660, 360, 450, 940, 390)], drag: null, kd: false, kx: KH.x, ky: KH.y, t: 0 }; }
    reset();
    function record(p) {
      var d = depth(p.min), full = d >= p.a / 2 - .005;
      var s = p.min < .05 ? '물들지 않았어요' : full ? '<b style="color:#ff8a96">가운데(겉에서 ' + (p.a / 2) + ' cm)까지 모두 물듦</b>' : '겉에서 약 ' + d.toFixed(2) + ' cm까지 물듦 · <b style="color:#ffd60a">가운데(겉에서 ' + (p.a / 2) + ' cm)는 물들지 않음</b>';
      out.push('<b>' + p.name + '</b>(한 변 ' + p.a + ' cm) · ' + Math.round(p.min) + '분 · ' + s);
      if (p.min >= .5) seen[p.a] = 1;
    }
    function cut(p) { if (p.cut || p.where !== 'plate') return; p.cut = true; record(p); }
    function cubeAt(c, p) {
      var P = iso(p.x, p.y, 48);
      block(c, P, -p.a / 2, -p.a / 2, -p.a / 2, p.a, p.a, p.a, p.min > .1 ? DYED : AGAR);
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 1; i >= 0; i--) {
          var p = S.p[i];
          if (p.cut) continue;
          if (Math.hypot(x - p.x, y - p.y) < (p.a === 2 ? 110 : 75)) { S.drag = p; p.dx = x - p.x; p.dy = y - p.y; p.from = p.where; p.where = 'drag'; return true; }
        }
        if (Math.hypot(x - S.kx - 90, y - S.ky + 55) < 130 || Math.hypot(x - S.kx, y - S.ky) < 80) { S.kd = true; S.dx = x - S.kx; S.dy = y - S.ky; return true; }
        return false;
      },
      move: function (x, y) {
        if (S.drag) { S.drag.x = x - S.drag.dx; S.drag.y = y - S.drag.dy; }
        if (S.kd) { S.kx = x - S.dx; S.ky = y - S.dy; S.p.forEach(function (p) { if (p.where === 'plate' && !p.cut && Math.abs(S.kx - p.x) < p.a * 40 + 16 && Math.abs(S.ky - p.y) < p.a * 40 + 24) cut(p); }); }
      },
      up: function () {
        var p = S.drag;
        if (p) {
          if (inb(BK, p.x, p.y)) { p.where = 'beaker'; p.x = p.bx; p.y = p.by; }
          else if (inb(PL, p.x, p.y)) { p.where = 'plate'; p.x = p.px; p.y = p.py; }
          else if (p.min > 0) { p.where = 'plate'; p.x = p.px; p.y = p.py; }
          else { p.where = 'home'; p.x = p.hx; p.y = p.hy; }
          S.drag = null;
        }
        S.kd = false; S.kx = KH.x; S.ky = KH.y;
      },
      step: function (dt) { S.t += dt; S.p.forEach(function (p) { if (p.where === 'beaker') p.min = Math.min(10, p.min + dt * 1.25); }); },
      draw: function (c) {
        bg(c);
        T(c, '식용 색소 용액', 260, 62, '#ff9daa', 40);
        T(c, '유리판', 810, 62, '#cfe0ff', 40);
        box(c, PL.x, PL.y + 60, PL.w, PL.h - 110, 24, 'rgba(180,220,255,.14)', 'rgba(210,235,255,.6)', 3);
        var inside = S.p.filter(function (p) { return p.where === 'beaker'; });
        if (inside.length) inside.forEach(function (p, i) { box(c, 60 + i * 210, 90, 196, 58, 14, '#2a1520', '#ff8a96', 2); T(c, (p.a === 2 ? '큰 ' : '작은 ') + Math.floor(p.min + .001) + '분', 158 + i * 210, 131, '#fff', 34); });
        else T(c, '조각을 끌어 넣어요', 260, 130, '#8b98a8', 32);
        S.p.forEach(function (p) { if (p.where === 'beaker') cubeAt(c, p); });
        beaker(c, BK.x, BK.y, BK.w, BK.h, S.t);
        S.p.forEach(function (p) {
          if (p.where === 'beaker') return;
          if (p.cut) {
            var u = 110, d = depth(p.min);
            section(c, p.x, p.y, p.a, u, d);
            T(c, p.name + ' 단면', p.x, p.y - 162, '#fff', 34);
            T(c, p.a + ' cm', p.x, p.y + p.a * u / 2 + 32, '#cfe0ff', 30);
          } else {
            cubeAt(c, p);
            if (p.where === 'home') T(c, p.name + ' ' + p.a + ' cm', p.x + (p.a === 2 ? 200 : 160), p.y + 14, '#fff', 32);
            else if (p.where === 'plate') T(c, p.name + ' ' + p.a + ' cm', p.x, p.y + p.a * 48 + 34, '#fff', 30);
          }
        });
        T(c, '꺼낸 조각은 증류수로 씻어요', 810, 140, '#8b98a8', 28);
        knife(c, S.kx, S.ky, .9);
        T(c, '칼', 1070, 720, '#cfe0ff', 30);
      }
    };
  }

  /* ================= 실험 3: 세포 모형 키우기 ================= */
  var REACH = .5;                                   /* 물질이 닿는 깊이(칸, 예시) */
  function createGrow() {
    var S, out = [], seen = {};
    var OX = 330, OY = 420, U = 72;
    var REC = { x: 640, y: 640, w: 210, h: 92 }, DIV = { x: 870, y: 640, w: 220, h: 92 };
    function reset() { S = { L: 1, div: 0, drag: false, t: 0 }; }
    reset();
    function P() { return iso(OX, OY, U); }
    function handle() { var p = P()(S.L / 2, S.L / 2, S.L / 2); return [p[0], p[1] + S.L / 2 * U + 0]; }
    function vals() { var sa = 6 * S.L * S.L * (S.div ? 2 : 1), v = S.L * S.L * S.L; return { sa: sa, v: v, r: sa / v }; }
    function f(n) { return Math.round(n * 100) / 100; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(REC, x, y)) {
          var v = vals(); seen[S.L + '-' + S.div] = 1;
          out.push('한 변 <b>' + S.L + '</b>칸' + (S.div ? ' · 분열 뒤 8개' : '') + ' · 표면적 <b style="color:#ffd60a">' + f(v.sa) + '</b> · 부피 <b>' + f(v.v) + '</b> · 비 <b style="color:#7cf29a">' + f(v.r) + '</b>');
          return false;
        }
        if (inb(DIV, x, y)) { if (!S.div) { S.div = 1; S.dt = 0; } else S.div = 0; return false; }
        var h = handle();
        if (Math.hypot(x - h[0], y - h[1]) < 60) { S.drag = true; S.y0 = y; S.L0 = S.L; return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; var L = Math.max(1, Math.min(4, Math.round((S.L0 + (y - S.y0) / 70) * 2) / 2)); if (L !== S.L) { S.L = L; S.div = 0; } },
      up: function () { S.drag = false; },
      step: function (dt) { S.t += dt; if (S.div) S.dt = Math.min(1, (S.dt || 0) + dt * 1.5); },
      draw: function (c) {
        bg(c);
        T(c, '세포 모형', 290, 58, '#fff', 40);
        var p = P(), L = S.L;
        var col = { top: ['#c6f0d0', '#8fd3a6'], left: ['#8fd0a4', '#5fae7c'], right: ['#70bd8c', '#468f66'], edge: '#1f5138' };
        if (!S.div) block(c, p, -L / 2, -L / 2, -L / 2, L, L, L, col);
        else { var h = L / 2, g = .35 * S.dt; [0, 1].forEach(function (k) { [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (q) { block(c, p, -h + q[0] * h + (q[0] - .5) * g, -h + q[1] * h + (q[1] - .5) * g, -h + k * h + (k - .5) * g, h, h, h, col); }); }); }
        /* 손잡이 */
        if (!S.div) { var hd = handle(); dot(c, hd[0], hd[1], 30, '#ffd60a'); T(c, '↕', hd[0], hd[1] + 14, '#111', 40, 'center', 900); }
        T(c, '한 변 ' + L + '칸', 120, 120, '#ffd60a', 38);
        /* 단면: 물질이 닿는 곳 */
        box(c, 640, 70, 450, 540, 20, '#14263a', '#3b5572', 2);
        T(c, '가운데를 자른 단면', 865, 118, '#9fd3ff', 32);
        var u = 90, cx = 865, cy = 326, s = L * u, cells = S.div ? [[-1, -1], [1, -1], [-1, 1], [1, 1]] : [[0, 0]];
        cells.forEach(function (q) {
          var side = S.div ? L / 2 : L, ss = side * u, x = cx + q[0] * (ss / 2 + 10), y = cy + q[1] * (ss / 2 + 10), d = Math.min(REACH * u, ss / 2);
          box(c, x - ss / 2, y - ss / 2, ss, ss, 8, '#3a4652');
          c.save(); c.beginPath(); c.rect(x - ss / 2, y - ss / 2, ss, ss); if (d < ss / 2 - .5) c.rect(x - ss / 2 + d, y - ss / 2 + d, ss - 2 * d, ss - 2 * d); c.fillStyle = '#f2b84b'; c.fill('evenodd'); c.restore();
          box(c, x - ss / 2, y - ss / 2, ss, ss, 8, null, '#7cf29a', 4);
          var n = Math.max(3, Math.round(side * 3));
          for (var i = 0; i < n; i++) for (var w = 0; w < 4; w++) {
            var fr = (S.t * .5 + i * .37 + w * .21) % 1, along = -ss / 2 + ss * (i + .5) / n, inn = -14 + (d + 14) * fr, px, py;
            if (w === 0) { px = x + along; py = y - ss / 2 + inn; } else if (w === 1) { px = x + along; py = y + ss / 2 - inn; } else if (w === 2) { px = x - ss / 2 + inn; py = y + along; } else { px = x + ss / 2 - inn; py = y + along; }
            dot(c, px, py, 5, '#fff');
          }
        });
        T(c, '노란 곳: 물질이 닿은 곳', 865, 560, '#f2b84b', 28);
        T(c, '○ 필요한 물질', 865, 596, '#fff', 28);
        button(c, REC, '기록하기');
        button(c, DIV, S.div ? '다시 하나로' : '세포분열', true);
        if (!S.div) T(c, '손잡이를 위아래로 끌어요', 300, 744, '#cfe0ff', 30);
      }
    };
  }

  window.RP1 = { T: T, box: box, dot: dot, lg: lg, rg: rg, poly: poly, iso: iso, block: block, knife: knife, pieces: pieces, cutVals: cutVals, section: section, depth: depth, beaker: beaker, AGAR: AGAR, DYED: DYED,
    createCut: createCut, createDye: createDye, createGrow: createGrow };
})();
