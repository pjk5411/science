/* 생식과 유전 10차시 「멘델의 유전 원리 (2)」 · 그림 도구와 실험 (전역 RP10)
   글씨·도형은 rp3-core.js(RP3), 완두씨는 rp8-core.js(RP8)를 빌려 씀
   RP10.createFour  : 크기가 다른 두 염색체 쌍에서 하나씩 끌어 생식세포 만들기 (RrYy)
   RP10.createTable : RrYy × RrYy 의 16칸을 채우고 모양 · 색 · 두 가지를 세기
   RP10.createPet   : 가상의 동물 — 나무 막대(대립유전자) 뽑아 자손 만들기 (LlWB 등)
   RP10.pet         : 가상의 동물 그림
   과학 약속
   - 모양(R·r)과 색(Y·y) 유전자는 서로 다른 상동염색체 쌍에 있다. 생식세포에는 쌍마다 하나씩.
   - 털 길이 L > l. 털 색 W·B 는 우열 관계가 없어 WB 는 검은 반점. 가상의 동물이다.
   - 막대 뽑기는 실제 난수. 결과를 비율에 맞추지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var R = window.RP3, T = R.T, box = R.box, dot = R.dot, el = R.el, line = R.line;
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function button(c, b, label, col, px) { box(c, b.x, b.y, b.w, b.h, 16, col || '#0a66c2', '#fff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', px || 32, 'center', 800, b.w - 14); }
  function bg(c) { c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760); }
  var BLUE = ['#155a96', '#5fb6f2'], PINK = ['#97285e', '#f27fb4'];
  /* 염색체 1개: a = 유전자 글자, col 0 파랑 · 1 분홍, h = 길이 */
  function chr(c, x, y, a, col, h, w) {
    var P = col ? PINK : BLUE; w = w || 52;
    box(c, x - w / 2, y - h / 2, w, h, w / 2, P[1], P[0], 4);
    var by = y - h * .1, f = { R: '#ffb45c', r: '#ffd9ad', Y: '#ffd60a', y: '#8fd14f' }[a] || '#fff';
    box(c, x - w / 2 - 5, by - 27, w + 10, 54, 11, f, '#1c2a10', 3);
    T(c, a, x, by + 15, '#14200a', 42, 'center', 900);
  }

  /* ---------- 가상의 동물 ---------- len = 'L' 긴 털 · 's' 짧은 털, col = 'W' 흰색 · 'M' 검은 반점 · 'B' 검은색
     (x, y) = 몸 한가운데, s = 크기 (1 이면 높이 약 230) */
  var OUT = [ /* 시작점 뒤로 3차 곡선 */ [-52, -74],
    [-70, -104, -80, -138, -62, -132], [-46, -126, -30, -108, -22, -100], [-8, -105, 8, -105, 22, -100],
    [30, -108, 46, -126, 62, -132], [80, -138, 70, -104, 52, -74], [66, -56, 66, -26, 48, -10],
    [80, 8, 86, 48, 72, 76], [64, 94, 40, 98, 24, 92], [12, 98, -12, 98, -24, 92],
    [-40, 98, -64, 94, -72, 76], [-86, 48, -80, 8, -48, -10], [-66, -26, -66, -56, -52, -74]];
  var TAIL = [[62, 66], [104, 80, 128, 40, 112, 8], [106, -6, 90, -2, 94, 12], [104, 34, 92, 54, 68, 44], [66, 50, 64, 58, 62, 66]];
  function trace(c, P) { c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length; i++) c.bezierCurveTo.apply(c, P[i]); c.closePath(); }
  function sample(P, n) {
    var out = [], p = P[0];
    for (var i = 1; i < P.length; i++) {
      var q = P[i], a = [p, [q[0], q[1]], [q[2], q[3]], [q[4], q[5]]];
      for (var k = 0; k < n; k++) {
        var t = k / n, u = 1 - t, x = u * u * u * a[0][0] + 3 * u * u * t * a[1][0] + 3 * u * t * t * a[2][0] + t * t * t * a[3][0], y = u * u * u * a[0][1] + 3 * u * u * t * a[1][1] + 3 * u * t * t * a[2][1] + t * t * t * a[3][1];
        out.push([x, y]);
      }
      p = [q[4], q[5]];
    }
    return out;
  }
  function fur(c, P, long, fill, edge) {
    var S = sample(P, 9), n = S.length, i, len = long ? 27 : 5, w = long ? 10 : 6;
    c.save(); c.strokeStyle = edge;
    for (i = 0; i < n; i++) {
      var a = S[i], b = S[(i + 1) % n], z = S[(i + n - 1) % n], tx = b[0] - z[0], ty = b[1] - z[1], d = Math.hypot(tx, ty) || 1;
      var ux = tx / d, uy = ty / d, nx = uy, ny = -ux, L = len * (.75 + .25 * ((i * 7) % 4) / 3), sag = long ? 12 : 0;
      var ex = a[0] + nx * L + (long ? ux * 7 : 0), ey = a[1] + ny * L + sag;
      c.beginPath(); c.moveTo(a[0] - ux * w - nx * 5, a[1] - uy * w - ny * 5);
      c.bezierCurveTo(a[0] - ux * w * .5 + nx * L * .55, a[1] - uy * w * .5 + ny * L * .55, ex - ux * 6, ey - sag * .5 - uy * 4, ex, ey);
      c.bezierCurveTo(ex - ux * 2 - nx * 6, ey - ny * 6, a[0] + ux * w + nx * L * .25, a[1] + uy * w + ny * L * .25, a[0] + ux * w - nx * 5, a[1] + uy * w - ny * 5);
      c.fillStyle = fill; c.fill(); c.globalAlpha = long ? .4 : .55; c.lineWidth = long ? 1.4 : 1.2; c.stroke(); c.globalAlpha = 1;
    }
    c.restore();
  }
  function blotch(c, x, y, rx, ry, seed) {
    c.beginPath(); for (var i = 0; i <= 28; i++) { var a = i / 28 * 6.2832, k = 1 + .2 * Math.sin(a * 3 + seed) + .12 * Math.sin(a * 5 + seed * 2); var px = x + Math.cos(a) * rx * k, py = y + Math.sin(a) * ry * k; if (i) c.lineTo(px, py); else c.moveTo(px, py); }
    c.closePath(); c.fillStyle = '#26262d'; c.fill();
  }
  function pet(c, x, y, s, len, col) {
    var long = len === 'L', black = col === 'B', base = black ? '#2b2b33' : '#f4f1ea', edge = black ? '#a7a7ba' : '#9a907c';
    c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round'; c.lineCap = 'round';
    fur(c, TAIL, long, col === 'M' ? '#26262d' : base, edge);
    trace(c, TAIL); c.fillStyle = col === 'M' ? '#26262d' : base; c.fill();
    fur(c, OUT, long, base, edge);
    trace(c, OUT); c.fillStyle = base; c.fill(); if (!long) { c.strokeStyle = edge; c.lineWidth = 2.5; c.stroke(); }
    if (col === 'M') { c.save(); trace(c, OUT); c.clip(); blotch(c, -44, -94, 30, 36, 1); blotch(c, 34, -52, 22, 24, 4); blotch(c, -52, 46, 30, 28, 2); blotch(c, 46, 26, 22, 30, 5); blotch(c, 8, 74, 16, 12, 3); c.restore(); }
    /* 귀 안쪽 */
    c.fillStyle = black ? '#7a5566' : '#efb3bd';
    [-1, 1].forEach(function (m) { c.beginPath(); c.moveTo(m * 34, -100); c.bezierCurveTo(m * 46, -116, m * 62, -130, m * 60, -120); c.bezierCurveTo(m * 62, -106, m * 56, -92, m * 48, -84); c.bezierCurveTo(m * 44, -92, m * 38, -98, m * 34, -100); c.fill(); });
    /* 눈 · 코 · 입 · 수염 */
    [-1, 1].forEach(function (m) { el(c, m * 25, -55, 12, 14, '#e9a32c', black || col === 'M' ? '#f7e7c0' : '#5b4a2a', 2); el(c, m * 25, -54, 6, 10, '#141418'); dot(c, m * 25 - 3, -60, 3.2, '#fff'); });
    c.beginPath(); c.moveTo(-8, -34); c.bezierCurveTo(-4, -39, 4, -39, 8, -34); c.bezierCurveTo(6, -28, 2, -25, 0, -25); c.bezierCurveTo(-2, -25, -6, -28, -8, -34); c.fillStyle = '#d9768a'; c.fill();
    c.strokeStyle = black ? '#d7d7e2' : '#6d6250'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, -25); c.quadraticCurveTo(-2, -16, -14, -18); c.moveTo(0, -25); c.quadraticCurveTo(2, -16, 14, -18); c.stroke();
    [-1, 1].forEach(function (m) { [-6, 3].forEach(function (d) { c.beginPath(); c.moveTo(m * 16, -30 + d * .4); c.quadraticCurveTo(m * 46, -34 + d, m * 76, -28 + d * 2); c.stroke(); }); });
    /* 앞발 */
    [-1, 1].forEach(function (m) {
      c.beginPath(); c.moveTo(m * 8, 40); c.bezierCurveTo(m * 6, 66, m * 4, 80, m * 8, 92); c.bezierCurveTo(m * 14, 104, m * 40, 104, m * 42, 92); c.bezierCurveTo(m * 42, 76, m * 36, 58, m * 36, 40);
      c.fillStyle = base; c.fill(); c.strokeStyle = edge; c.lineWidth = 2.5; c.stroke();
      c.beginPath(); c.moveTo(m * 19, 91); c.quadraticCurveTo(m * 18, 96, m * 19, 100); c.moveTo(m * 30, 91); c.quadraticCurveTo(m * 31, 96, m * 30, 100); c.stroke();
    });
    c.restore();
  }
  var LEN = { LL: 'L', Ll: 'L', ll: 's' }, COL = { WW: 'W', WB: 'M', BB: 'B' };
  var LN = { L: '긴 털', s: '짧은 털' }, CN = { W: '흰색', M: '검은 반점', B: '검은색' };

  /* ---------- 실험 1: 생식세포 만들기 ---------- */
  function createFour() {
    var SRC = [{ a: 'R', g: 0, col: 0, h: 196, x: 395, y: 250 }, { a: 'r', g: 0, col: 1, h: 196, x: 475, y: 250 }, { a: 'Y', g: 1, col: 0, h: 140, x: 645, y: 250 }, { a: 'y', g: 1, col: 1, h: 140, x: 725, y: 250 }];
    var GM = { x: 330, y: 588 }, AGAIN = { x: 620, y: 660, w: 470, h: 76 };
    var S, out = [], got = {}, order = [];
    function reset() { S = { put: [null, null], drag: -1, p: { x: 0, y: 0 }, warn: '' }; got = {}; order = []; }
    reset();
    function full() { return S.put[0] !== null && S.put[1] !== null; }
    return {
      reset: reset,
      info: function () { return { n: order.length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (full()) { if (inb(AGAIN, x, y)) { S.put = [null, null]; S.warn = ''; } return false; }
        for (var i = 0; i < 4; i++) { var q = SRC[i]; if (S.put[q.g] !== i && Math.abs(x - q.x) < 40 && Math.abs(y - q.y) < q.h / 2 + 14) { S.drag = i; S.p = { x: x, y: y }; S.warn = ''; return true; } }
        return false;
      },
      move: function (x, y) { if (S.drag >= 0) S.p = { x: x, y: y }; },
      up: function () {
        var i = S.drag; if (i < 0) return; S.drag = -1;
        if (Math.hypot(S.p.x - GM.x, S.p.y - GM.y) > 190) return;
        var q = SRC[i];
        if (S.put[q.g] !== null) { S.warn = '크기가 같은 한 쌍에서는 하나만 담아요'; return; }
        S.put[q.g] = i;
        if (full()) {
          var t = SRC[S.put[0]].a + SRC[S.put[1]].a;
          if (!got[t]) { got[t] = 1; order.push(t); out.push('<b>생식세포 ' + t + '</b><br>긴 염색체에서 ' + t[0] + ', 짧은 염색체에서 ' + t[1] + '를 담았어요.'); if (order.length === 4) out.push('<b>네 가지 조합</b>을 모두 만들었어요. R를 담았을 때 Y와 y 가운데 무엇이 함께 갔나요?'); }
          else out.push(t + ' 는 이미 만든 조합이에요. 다른 조합도 만들어 봐요.');
        }
      },
      step: function () {},
      draw: function (c) {
        bg(c);
        T(c, '둥글고 노란색 완두 (RrYy)의 모세포', 560, 56, '#fff', 36, 'center', 900, 1040);
        el(c, 560, 250, 300, 160, 'rgba(150,200,255,.12)', 'rgba(200,225,255,.8)', 4);
        T(c, '모양 유전자', 135, 240, '#ffd9ad', 32, 'center', 900, 230); T(c, '(긴 염색체 쌍)', 135, 284, '#cfd8ea', 27, 'center', 800, 230);
        T(c, '색 유전자', 985, 240, '#ffe680', 32, 'center', 900, 230); T(c, '(짧은 염색체 쌍)', 985, 284, '#cfd8ea', 27, 'center', 800, 230);
        el(c, GM.x, GM.y, 150, 140, 'rgba(150,200,255,.12)', 'rgba(255,214,10,.9)', 4);
        T(c, '생식세포', GM.x, 752, '#cfd8ea', 30, 'center', 800);
        for (var i = 0; i < 4; i++) { var q = SRC[i]; if (S.drag === i) continue; if (S.put[q.g] === i) chr(c, GM.x + (q.g ? 46 : -46), GM.y, q.a, q.col, q.h); else chr(c, q.x, q.y, q.a, q.col, q.h); }
        if (S.drag >= 0) { var d = SRC[S.drag]; chr(c, S.p.x, S.p.y, d.a, d.col, d.h); }
        if (S.warn) T(c, S.warn, 560, 448, '#ff9d8f', 32, 'center', 800, 1040);
        else T(c, full() ? '다른 조합의 생식세포도 만들어 봐요' : '두 쌍에서 하나씩 끌어 생식세포에 담아요', 560, 448, '#ffd60a', 32, 'center', 900, 1040);
        T(c, '지금까지 만든 것', 855, 508, '#cfd8ea', 30, 'center', 800);
        order.forEach(function (t, k) { var x = 620 + (k % 2) * 240, y = 528 + Math.floor(k / 2) * 62; box(c, x, y, 230, 54, 12, 'rgba(124,242,154,.16)', '#7cf29a', 3); T(c, t, x + 115, y + 39, '#fff', 36, 'center', 900); });
        if (full()) button(c, AGAIN, '다른 생식세포 만들기');
      }
    };
  }

  /* ---------- 실험 2: 16칸 ---------- */
  var GA = ['RY', 'Ry', 'rY', 'ry'];
  function join(a, b) {
    var s = (a[0] === 'R' || b[0] === 'R') ? (a[0] === 'R' && b[0] === 'R' ? 'RR' : 'Rr') : 'rr';
    var y = (a[1] === 'Y' || b[1] === 'Y') ? (a[1] === 'Y' && b[1] === 'Y' ? 'YY' : 'Yy') : 'yy';
    return s + y;
  }
  function createTable() {
    var X0 = 178, Y0 = 134, CW = 232, CH = 118;
    var BT = [{ x: 30, y: 652, w: 340, h: 84 }, { x: 390, y: 652, w: 340, h: 84 }, { x: 750, y: 652, w: 340, h: 84 }];
    var REST = { x: 330, y: 652, w: 460, h: 84 };
    var S, out = [], got = {};
    function reset() { S = { f: [], n: 0, mode: -1 }; got = {}; }
    reset();
    function all() { return S.n >= 16; }
    function count(mode) {
      var m = {}; for (var i = 0; i < 16; i++) { var g = join(GA[i % 4], GA[Math.floor(i / 4)]), sh = g[0] === 'R' ? '둥근' : '주름진', co = g[2] === 'Y' ? '노란색' : '초록색'; var k = mode === 0 ? sh : mode === 1 ? co : sh + '·' + co; m[k] = (m[k] || 0) + 1; }
      return m;
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(got).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (all()) {
          for (var k = 0; k < 3; k++) if (inb(BT[k], x, y)) {
            S.mode = k;
            if (!got[k]) {
              got[k] = 1; var m = count(k);
              if (k === 0) out.push('<b>씨의 모양만</b><br>둥근 ' + m['둥근'] + ' : 주름진 ' + m['주름진'] + ' = 3 : 1');
              else if (k === 1) out.push('<b>씨의 색만</b><br>노란색 ' + m['노란색'] + ' : 초록색 ' + m['초록색'] + ' = 3 : 1');
              else out.push('<b>두 가지를 함께</b><br>둥근·노란색 ' + m['둥근·노란색'] + ' : 둥근·초록색 ' + m['둥근·초록색'] + ' : 주름진·노란색 ' + m['주름진·노란색'] + ' : 주름진·초록색 ' + m['주름진·초록색']);
            }
          }
          return false;
        }
        if (S.n >= 4 && inb(REST, x, y)) { for (var i = 0; i < 16; i++) S.f[i] = 1; S.n = 16; return false; }
        var cx = Math.floor((x - X0) / CW), cy = Math.floor((y - Y0) / CH);
        if (cx >= 0 && cx < 4 && cy >= 0 && cy < 4 && !S.f[cy * 4 + cx]) { S.f[cy * 4 + cx] = 1; S.n++; }
        return false;
      },
      move: function () {}, up: function () {},
      step: function () {},
      draw: function (c) {
        bg(c);
        T(c, '한쪽 부모의 생식세포 →', X0 + CW * 2, 42, '#ffd9a8', 30, 'center', 900);
        T(c, '다른 쪽', 90, 62, '#9fe8c4', 27, 'center', 900); T(c, '부모 ↓', 90, 102, '#9fe8c4', 27, 'center', 900);
        for (var i = 0; i < 4; i++) {
          box(c, X0 + i * CW + 56, 60, 108, 60, 30, 'rgba(255,217,168,.16)', '#ffd9a8', 3); T(c, GA[i], X0 + i * CW + 110, 104, '#fff', 40, 'center', 900);
          box(c, 36, Y0 + i * CH + 29, 108, 60, 30, 'rgba(159,232,196,.16)', '#9fe8c4', 3); T(c, GA[i], 90, Y0 + i * CH + 73, '#fff', 40, 'center', 900);
        }
        for (i = 0; i < 16; i++) {
          var x = X0 + (i % 4) * CW, y = Y0 + Math.floor(i / 4) * CH, g = join(GA[i % 4], GA[Math.floor(i / 4)]), on = S.f[i];
          var bd = on ? 'rgba(255,255,255,.45)' : 'rgba(255,255,255,.25)', fl = on ? 'rgba(255,255,255,.1)' : 'rgba(255,255,255,.04)', lw = 2;
          if (on && S.mode >= 0) {
            var rd = g[0] === 'R', ye = g[2] === 'Y', gi = S.mode === 0 ? (rd ? 0 : 1) : S.mode === 1 ? (ye ? 0 : 1) : (rd ? 0 : 2) + (ye ? 0 : 1);
            var C = [['#ffd60a', 'rgba(255,214,10,.2)'], ['#6fd3ff', 'rgba(111,211,255,.24)'], ['#ff8fc0', 'rgba(255,143,192,.24)'], ['#ffffff', 'rgba(255,255,255,.26)']][gi];
            bd = C[0]; fl = C[1]; lw = 5;
          }
          box(c, x + 4, y + 4, CW - 8, CH - 8, 14, fl, bd, lw);
          if (on) { window.RP8.seed(c, x + 56, y + CH / 2, 34, g[2] === 'Y' ? 'Y' : 'G', { name: true, wrinkle: g[0] === 'r' }); T(c, g, x + 158, y + CH / 2 + 14, '#fff', 40, 'center', 900, 122); }
          else T(c, '?', x + CW / 2, y + CH / 2 + 17, '#5c7594', 48, 'center', 900);
        }
        if (all()) ['씨의 모양만 세기', '씨의 색만 세기', '두 가지 함께 세기'].forEach(function (t, k) { button(c, BT[k], t, S.mode === k ? '#0a66c2' : '#34425a', 32); });
        else if (S.n >= 4) button(c, REST, '남은 칸 모두 채우기', '#6a4bb0');
        else T(c, '빈칸을 눌러 자손을 만들어요 (' + S.n + '/16)', 560, 706, '#ffd60a', 34, 'center', 900);
      }
    };
  }

  /* ---------- 실험 3: 가상의 동물 ---------- */
  function createPet() {
    var LS = ['LL', 'Ll', 'll'], CS = ['WW', 'WB', 'BB'];
    var PB = [[{ x: 232, y: 74, w: 250, h: 70 }, { x: 232, y: 158, w: 250, h: 70 }], [{ x: 850, y: 74, w: 250, h: 70 }, { x: 850, y: 158, w: 250, h: 70 }]];
    var DRAW = { x: 330, y: 258, w: 460, h: 74 };
    var BL = [{ k: 'L', t: '긴 털', x: 30, y: 410, w: 210, h: 72 }, { k: 's', t: '짧은 털', x: 252, y: 410, w: 210, h: 72 }];
    var BC = [{ k: 'W', t: '흰색', x: 30, y: 494, w: 180, h: 72 }, { k: 'M', t: '검은 반점', x: 222, y: 494, w: 240, h: 72 }, { k: 'B', t: '검은색', x: 474, y: 494, w: 190, h: 72 }];
    var P = [[1, 1], [1, 1]], S, kids = [], n = 0, out = [];
    function fresh() { return { spin: 0, pick: null, kl: null, kc: null, done: false, warn: '' }; }
    function reset() { P = [[1, 1], [1, 1]]; S = fresh(); kids = []; n = 0; }
    reset();
    function order(a, b, big) { return a === big ? a + b : b === big ? b + a : a + b; }
    function draw1(g) { return g[Math.random() < .5 ? 0 : 1]; }
    function geno() { var p = S.pick; return { l: order(p[0], p[2], 'L'), c: order(p[1], p[3], 'W') }; }
    function judge() {
      if (!S.kl || !S.kc || S.done) return;
      var g = geno(), okL = S.kl === LEN[g.l], okC = S.kc === COL[g.c];
      if (okL && okC) { S.done = true; S.warn = ''; n++; kids.push({ l: g.l, c: g.c }); if (kids.length > 4) kids.shift(); out.push('<b>자손 ' + n + ': ' + g.l + g.c + '</b><br>' + LN[LEN[g.l]] + ', ' + CN[COL[g.c]]); }
      else { S.warn = !okL ? '털 길이를 다시! L이 하나라도 있으면?' : '털 색을 다시! W와 B의 짝을 살펴봐요'; if (!okL) S.kl = null; if (!okC) S.kc = null; }
    }
    return {
      reset: reset,
      info: function () { return { n: n }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.spin > 0) return false;
        for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) if (inb(PB[i][j], x, y)) { P[i][j] = (P[i][j] + 1) % 3; S = fresh(); return false; }
        if (inb(DRAW, x, y)) { if (S.pick && !S.done) { S.warn = '지금 뽑은 자손의 모습부터 골라요'; return false; } S = fresh(); S.pick = [draw1(LS[P[0][0]]), draw1(CS[P[0][1]]), draw1(LS[P[1][0]]), draw1(CS[P[1][1]])]; S.spin = .7; return false; }
        if (S.pick && !S.done) {
          BL.forEach(function (b) { if (inb(b, x, y)) { S.kl = b.k; S.warn = ''; judge(); } });
          BC.forEach(function (b) { if (inb(b, x, y)) { S.kc = b.k; S.warn = ''; judge(); } });
        }
        return false;
      },
      move: function () {}, up: function () {},
      step: function (dt) { if (S.spin > 0) { S.spin -= dt; if (S.spin < 0) S.spin = 0; } },
      draw: function (c) {
        bg(c);
        [0, 1].forEach(function (i) {
          var ox = i ? 626 : 8;
          box(c, ox, 12, 486, 232, 18, 'rgba(255,255,255,.05)', i ? '#9fe8c4' : '#ffd9a8', 3);
          T(c, '부모 ' + (i + 1), ox + 112, 52, i ? '#9fe8c4' : '#ffd9a8', 34, 'center', 900);
          pet(c, ox + 105, 154, .62, LEN[LS[P[i][0]]], COL[CS[P[i][1]]]);
          T(c, '눌러서 바꿔요', PB[i][0].x + 125, 52, '#cfd8ea', 27, 'center', 800);
          button(c, PB[i][0], '털 길이 ' + LS[P[i][0]], '#34425a');
          button(c, PB[i][1], '털 색 ' + CS[P[i][1]], '#34425a');
        });
        button(c, DRAW, '나무 막대 뽑기', '#0a66c2', 36);
        var g = null;
        if (S.pick) {
          var sp = S.spin > 0;
          [[0, 60], [1, 160], [2, 960], [3, 1060]].forEach(function (v) {
            var a = sp ? '?' : S.pick[v[0]], x = v[1], wob = sp ? Math.sin(S.spin * 30 + x) * 10 : 0;
            box(c, x - 30, 252 + wob, 60, 90, 12, '#e3bd83', '#8a6030', 3); T(c, a, x, 313 + wob, '#2a1b05', 46, 'center', 900);
          });
          if (!sp) g = geno();
        }
        if (g) {
          T(c, '자손의 유전자형  ' + g.l + g.c, 350, 386, '#fff', 40, 'center', 900, 660);
          BL.forEach(function (b) { button(c, b, b.t, S.kl === b.k ? (S.done ? '#1f8a3f' : '#0a66c2') : '#34425a'); });
          BC.forEach(function (b) { button(c, b, b.t, S.kc === b.k ? (S.done ? '#1f8a3f' : '#0a66c2') : '#34425a'); });
          box(c, 690, 364, 420, 230, 18, 'rgba(255,255,255,.05)', S.done ? '#7cf29a' : 'rgba(255,255,255,.35)', 3);
          if (S.done) pet(c, 896, 492, .86, LEN[g.l], COL[g.c]); else T(c, '?', 900, 510, '#5c7594', 96, 'center', 900);
        } else T(c, S.pick ? '뽑는 중…' : '부모의 막대를 하나씩 뽑아요', 560, 470, '#cfd8ea', 36, 'center', 800);
        if (S.warn) T(c, S.warn, 350, 596, '#ff9d8f', 28, 'center', 800, 660);
        else if (g && !S.done) T(c, '털 길이와 털 색을 골라요', 350, 596, '#ffd60a', 30, 'center', 900, 660);
        for (var k = 0; k < 4; k++) {
          var x = 8 + k * 279, v = kids[k];
          box(c, x, 608, 267, 146, 14, 'rgba(255,255,255,.06)', 'rgba(255,255,255,.28)', 2);
          if (v) { pet(c, x + 70, 692, .46, LEN[v.l], COL[v.c]); T(c, v.l + v.c, x + 194, 692, '#fff', 36, 'center', 900, 130); }
          else T(c, '자손', x + 134, 692, '#5c7594', 30, 'center', 800);
        }
      }
    };
  }

  window.RP10 = { chr: chr, pet: pet, join: join, createFour: createFour, createTable: createTable, createPet: createPet };
})();
