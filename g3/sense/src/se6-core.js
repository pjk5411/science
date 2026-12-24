/* 자극과 반응 6차시 「자극을 전달하는 신경계 (1)」 · 뉴런 그림과 실험 (전역 SE6, 글씨·뇌 그림은 SE1 을 빌림)
   SE6.neuron       : 뉴런 (s 감각 · i 연합 · m 운동 · g 일반 모양)
   SE6.createCell   : 신경세포 한 개를 돋보기로 살펴보고 신호 보내 보기
   SE6.createChain  : 눈과 팔 근육 사이에 뉴런 세 개를 방향까지 맞춰 잇기
   SE6.createDomino : 도미노로 자극에서 반응까지 표현하기
   과학 약속
   - 신호는 뉴런 안에서 가지돌기 → (신경세포체) → 축삭돌기 쪽으로 전달된다. 감각뉴런의 신경세포체는 길의 옆에 있다.
   - 뉴런 사이의 전달 방식(시냅스)은 다루지 않는다. 사이를 살짝 띄우고, 신호가 다음 뉴런으로 넘어가는 것만 보인다.
   - 노란 네모(신호)의 크기와 빠르기는 알아보기 쉽게 바꾼 모형이다. 뉴런의 길이·굵기 비율도 실제와 다르다.
   - 도미노는 모형이다. 한 색의 도미노 묶음이 뉴런 하나를 나타내며, 몸의 뉴런은 다시 세우지 않아도 반복해서 전달한다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, E = window.SE1, T = E.T, bx = E.box, dot = E.dot, lg = E.lg, rg = E.rg, pill = E.pill, rnd = E.rnd, brain = E.brain;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function line(c, P, w, col) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); P.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); }
  function lenOf(P) { var s = 0, i; for (i = 1; i < P.length; i++) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return s; }
  function at(P, f) {
    var s = clamp(f, 0, 1) * lenOf(P), i, d;
    for (i = 1; i < P.length; i++) { d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (s <= d || i === P.length - 1) { var u = d ? s / d : 0; return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * u, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * u]; } s -= d; }
    return P[0];
  }
  /* 신호 = 노란 네모 */
  function sig(c, p, r) { r = r || 12; c.fillStyle = rg(c, p[0], p[1], 2, r * 3, [[0, 'rgba(255,230,90,.9)'], [1, 'rgba(255,230,90,0)']]); c.beginPath(); c.arc(p[0], p[1], r * 3, 0, TAU); c.fill(); bx(c, p[0] - r, p[1] - r, r * 2, r * 2, 4, '#ffd60a', '#5a4400', 3); }

  /* ---------- 뉴런 그림 ----------
     로컬: 신호가 들어오는 끝 x=0, 나가는 끝 x=L, 가운데 줄 y=0. flip 이면 좌우를 뒤집음 */
  var COL = { s: ['#7cc4ff', '#1d5f96'], i: ['#ffd479', '#8a6410'], m: ['#8fe3a0', '#1f7a44'], g: ['#c9b6ff', '#5a4a9a'] };
  /* 가늘어지는 가지 */
  function twig(c, x, y, ang, len, w, depth, r, col) {
    var mx = x + Math.cos(ang + (r() - .5) * .7) * len * .55, my = y + Math.sin(ang + (r() - .5) * .7) * len * .55;
    var ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len;
    c.strokeStyle = col; c.lineCap = 'round'; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(mx, my, ex, ey); c.stroke();
    if (depth > 0) { twig(c, ex, ey, ang - .5 - r() * .25, len * .62, w * .62, depth - 1, r, col); twig(c, ex, ey, ang + .5 + r() * .25, len * .58, w * .62, depth - 1, r, col); }
    else dot(c, ex, ey, w * .75, col);
  }
  function soma(c, x, y, rx, ry, col, seed) {
    var r = rnd(seed), P = [], n = 11, i;
    for (i = 0; i < n; i++) { var a = i / n * TAU, k = .9 + r() * .26; P.push([x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]); }
    c.beginPath(); var last = P[n - 1]; c.moveTo((last[0] + P[0][0]) / 2, (last[1] + P[0][1]) / 2);
    for (i = 0; i < n; i++) { var p = P[i], q = P[(i + 1) % n]; c.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); }
    c.closePath(); c.fillStyle = rg(c, x - rx * .3, y - ry * .35, 3, rx * 1.3, [[0, '#ffffff'], [.25, col[0]], [1, col[1]]]); c.fill(); c.strokeStyle = col[1]; c.lineWidth = 3; c.stroke();
    /* 핵 */
    c.beginPath(); c.ellipse(x + rx * .08, y + ry * .06, Math.min(rx, ry) * .4, Math.min(rx, ry) * .38, 0, 0, TAU); c.fillStyle = '#5b3a73'; c.fill(); c.strokeStyle = '#f0e2ff'; c.lineWidth = 2; c.stroke(); dot(c, x + rx * .15, y, Math.min(rx, ry) * .11, '#d8b8ff');
    for (i = 0; i < 9; i++) { var a2 = r() * TAU, d = .55 + r() * .2; dot(c, x + Math.cos(a2) * rx * d, y + Math.sin(a2) * ry * d, 2.6, 'rgba(60,30,60,.45)'); }
  }
  function ends(c, x, y, s, col, seed) { /* 축삭돌기 끝 */
    var r = rnd(seed);
    [-.72, -.24, .24, .72].forEach(function (a) { var ex = x + 46 * s * Math.cos(a), ey = y + 52 * s * Math.sin(a); c.strokeStyle = col[0]; c.lineWidth = 5 * s; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 24 * s, y + (ey - y) * .25 + (r() - .5) * 8 * s, ex, ey); c.stroke(); dot(c, ex, ey, 7 * s, col[0]); c.strokeStyle = col[1]; c.lineWidth = 2; c.beginPath(); c.arc(ex, ey, 7 * s, 0, TAU); c.stroke(); });
  }
  /* 모양별 길 (로컬) */
  function path(kind, L, s) {
    if (kind === 's') return [[0, 0], [L * .25, 5 * s], [L * .5, 0], [L * .75, -5 * s], [L - 46 * s, 0], [L, 0]];
    return [[0, 0], [48 * s, 0], [(kind === 'i' ? L * .46 : 108 * s), 0], [L * .66, 7 * s], [L - 46 * s, 0], [L, 0]];
  }
  function neuron(c, kind, x, y, L, s, o) {
    o = o || {}; var col = o.col || COL[kind], r = rnd(kind === 's' ? 5 : kind === 'i' ? 9 : kind === 'm' ? 13 : 21), i;
    c.save(); c.translate(x, y); if (o.flip) { c.translate(L, 0); c.scale(-1, 1); }
    c.lineCap = 'round'; c.lineJoin = 'round';
    var P = path(kind, L, s);
    function axon(from, w) { var Q = [at(P, from / L)].concat(P.filter(function (p) { return p[0] > from && p[0] <= L - 46 * s; })); line(c, Q, w + 4 * s, col[1]); line(c, Q, w, col[0]); }
    if (kind === 's') {
      axon(30 * s, 10 * s);
      [2.55, Math.PI, -2.55].forEach(function (a) { twig(c, 46 * s, 0, a, 30 * s, 6 * s, 1, r, col[0]); });
      var sx = L * .5, sy = -74 * s;
      line(c, [[sx, 0], [sx, sy]], 11 * s, col[1]); line(c, [[sx, 0], [sx, sy]], 7 * s, col[0]);
      soma(c, sx, sy, 40 * s, 36 * s, col, 31);
      ends(c, L - 46 * s, 0, s, col, 41);
    } else if (kind === 'i') {
      var cx0 = L * .34;
      [-2.9, -2.25, -1.6, -.95, 1.0, 1.65, 2.3, 2.95].forEach(function (a) { twig(c, cx0 + Math.cos(a) * 34 * s, Math.sin(a) * 34 * s, a, (38 + r() * 8) * s, 9 * s, 2, r, col[0]); });
      line(c, [[cx0, 0], [L - 46 * s, 0]], 14 * s, col[1]); line(c, [[cx0, 0], [L - 46 * s, 0]], 10 * s, col[0]);
      soma(c, cx0, 0, 46 * s, 42 * s, col, 33);
      line(c, [[0, 0], [cx0 - 42 * s, 0]], 7 * s, col[0]);
      ends(c, L - 46 * s, 0, s, col, 43);
    } else {
      var big = kind === 'm' ? 1.12 : 1, mx = 108 * s;
      [-2.55, -1.9, -1.25, 1.3, 1.95, 2.6, Math.PI].forEach(function (a) { twig(c, mx + Math.cos(a) * 42 * s * big, Math.sin(a) * 38 * s * big, a, 36 * s, 11 * s, 1, r, col[0]); });
      line(c, [[0, 0], [mx - 40 * s, 0]], 8 * s, col[0]);
      axon(mx, 13 * s);
      soma(c, mx, 0, 52 * s * big, 46 * s * big, col, 35);
      ends(c, L - 46 * s, 0, s, col, 45);
    }
    c.restore();
    function W(p) { return [x + (o.flip ? L - p[0] : p[0]), y + p[1]]; }
    return { W: W, path: P.map(W), soma: W(kind === 's' ? [L * .5, -74 * s] : kind === 'i' ? [L * .34, 0] : [108 * s, 0]) };
  }

  /* ---------- 눈 · 팔 근육 ---------- */
  function eye(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round';
    c.beginPath(); c.moveTo(-58, 0); c.bezierCurveTo(-30, -40, 30, -40, 58, 0); c.bezierCurveTo(30, 36, -30, 36, -58, 0); c.closePath(); c.fillStyle = '#f7fbff'; c.fill(); c.strokeStyle = '#e2a783'; c.lineWidth = 9; c.stroke();
    dot(c, 0, -1, 22, '#7a4a24'); dot(c, 0, -1, 11, '#120a06'); dot(c, -7, -9, 5, '#fff');
    c.strokeStyle = '#8c5640'; c.lineWidth = 4; c.beginPath(); c.moveTo(-56, -30); c.quadraticCurveTo(0, -62, 58, -30); c.stroke(); c.restore();
  }
  /* 팔의 근육: 힘줄과 가운데가 불룩한 근육살. p = 오므라든 정도 0~1 */
  function muscle(c, x, y, k, p) {
    p = p || 0; c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round';
    var h = 88 - 18 * p, w = 36 + 14 * p;
    line(c, [[0, -112], [0, -h + 6]], 12, '#eadfd0'); line(c, [[0, h - 6], [0, 112]], 12, '#eadfd0');
    c.beginPath(); c.moveTo(0, -h); c.bezierCurveTo(w * 1.25, -h * .55, w * 1.25, h * .55, 0, h); c.bezierCurveTo(-w * 1.25, h * .55, -w * 1.25, -h * .55, 0, -h); c.closePath();
    c.fillStyle = lg(c, -w, 0, w, 0, [[0, '#8e2f2a'], [.45, '#e0645a'], [1, '#8e2f2a']]); c.fill(); c.strokeStyle = '#ffd0c8'; c.lineWidth = 3; c.stroke();
    c.strokeStyle = 'rgba(90,20,20,.45)'; c.lineWidth = 2; [-.55, -.18, .18, .55].forEach(function (d) { c.beginPath(); c.moveTo(0, -h * .9); c.quadraticCurveTo(d * w * 2.1, 0, 0, h * .9); c.stroke(); });
    c.restore();
  }
  function ball(c, x, y, r, t) {
    dot(c, x, y, r, rg(c, x - r * .35, y - r * .35, 2, r * 1.3, [[0, '#ffffff'], [1, '#b9c2d0']]));
    c.save(); c.translate(x, y); c.rotate(t || 0); c.strokeStyle = '#d2453c'; c.lineWidth = Math.max(2, r * .08);
    [1, -1].forEach(function (k) { c.beginPath(); c.arc(k * r * 1.25, 0, r * .95, k > 0 ? 2.3 : -.84, k > 0 ? 3.98 : .84); c.stroke(); }); c.restore();
  }

  /* ================= 실험 A: 신경세포 한 개 ================= */
  var PARTS = [
    { id: 'a', key: '㉠', text: '짧은 돌기가 여러 갈래로 뻗어 있어요', p: [150, 268] },
    { id: 'b', key: '㉡', text: '둥글게 부푼 곳에 핵과 세포질이 있어요', p: [268, 350] },
    { id: 'c', key: '㉢', text: '긴 돌기 하나가 뻗어 나와 있어요', p: [640, 355] }
  ];
  var CELL = { x: 160, y: 350, L: 800, s: 1.55 };
  function createCell() {
    var S, out = [], seen = {}, HOME = { x: 130, y: 650 }, BTN = { x: 700, y: 610, w: 370, h: 104 };
    function reset() { S = { drag: false, pos: null, on: -1, send: -1, t: 0, n: 0, logged: true }; }
    reset();
    function drawCell(c) { return neuron(c, 'g', CELL.x, CELL.y, CELL.L, CELL.s); }
    function lens(c, x, y, r) { c.strokeStyle = '#c9d2de'; c.lineWidth = 9; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); line(c, [[x + r * .72, y + r * .72], [x + r * 1.5, y + r * 1.5]], 16, '#8a5a34'); }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (x > BTN.x && x < BTN.x + BTN.w && y > BTN.y && y < BTN.y + BTN.h) { if (S.send < 0) { S.send = S.t; S.logged = false; } return false; }
        var h = S.on >= 0 ? { x: PARTS[S.on].p[0], y: PARTS[S.on].p[1] } : HOME;
        if (Math.hypot(x - h.x, y - h.y) < 80) { S.drag = true; S.pos = [x, y]; S.on = -1; return true; }
        for (var i = 0; i < 3; i++) if (Math.hypot(x - PARTS[i].p[0], y - PARTS[i].p[1]) < 90) { this.look(i); return false; }
        return false;
      },
      look: function (i) { S.on = i; if (!seen[PARTS[i].id]) { seen[PARTS[i].id] = 1; out.push('<b>' + PARTS[i].key + '</b> ' + PARTS[i].text); } },
      move: function (x, y) { if (S.drag) S.pos = [x, y]; },
      up: function () {
        if (!S.drag) return; var p = S.pos, best = -1, bd = 120;
        PARTS.forEach(function (q, i) { var d = Math.hypot(p[0] - q.p[0], p[1] - q.p[1]); if (d < bd) { bd = d; best = i; } });
        S.drag = false; S.pos = null; if (best >= 0) this.look(best);
      },
      step: function (dt) {
        S.t += dt;
        if (S.send >= 0 && S.t - S.send > 3.4) { S.send = -1; if (!S.logged) { S.logged = true; S.n++; seen.sig = 1; out.push('<b>신호 ' + S.n + '번째</b> ㉠ → ㉡ → ㉢ → <b style="color:#b58500">다음 세포</b>'); } }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var G = drawCell(c), age = S.send >= 0 ? S.t - S.send : -1, i;
        /* 앞 세포의 끝 · 다음 세포의 가지 */
        neuron(c, 'i', -250, 350, 392, 1, { col: ['#55697f', '#2c3b4d'] });
        var rr0 = rnd(7); [-2.8, Math.PI, 2.8].forEach(function (a) { twig(c, 1048, 350, a, 46, 8, 1, rr0, '#55697f'); }); soma(c, 1090, 350, 44, 46, ['#55697f', '#2c3b4d'], 51);
        if (age >= 0) {
          var P = [[142, 350]].concat(G.path).concat([[1000, 350], [1060, 350]]);
          sig(c, at(P, age / 3.4), 14);
        }
        for (i = 0; i < 3; i++) { var q = PARTS[i].p, ly = [142, 500, 270][i], lx = [150, 290, 640][i]; line(c, [[lx, ly < q[1] ? ly + 16 : ly - 40], [q[0], ly < q[1] ? q[1] - 50 : q[1] + 75]], 2.5, 'rgba(255,255,255,.45)'); pill(c, PARTS[i].key, lx, ly, S.on === i ? '#ffd60a' : '#fff', 38); }
        T(c, '앞 세포', 80, 470, 'rgba(255,255,255,.55)', 26); T(c, '다음 세포', 1040, 470, 'rgba(255,255,255,.55)', 26);
        /* 돋보기 */
        if (S.drag) lens(c, S.pos[0], S.pos[1], 62);
        else if (S.on >= 0) lens(c, PARTS[S.on].p[0], PARTS[S.on].p[1], S.on === 2 ? 72 : 84);
        else { lens(c, HOME.x, HOME.y, 46); T(c, '돋보기를 끌어요', 340, 662, '#ffd60a', 30, 'center', 900, 240); }
        bx(c, 280, 20, 560, 74, 18, 'rgba(255,255,255,.07)', 'rgba(255,255,255,.3)', 2);
        T(c, S.on >= 0 ? PARTS[S.on].key + ' 살펴보는 중' : '㉠ ㉡ ㉢을 살펴봐요', 560, 70, '#fff', 34, 'center', 900, 530);
        bx(c, BTN.x, BTN.y, BTN.w, BTN.h, 22, age >= 0 ? '#2c2c2e' : '#0a66c2', '#fff', 3);
        T(c, age >= 0 ? '신호 전달 중…' : '▶ 신호 보내기', BTN.x + BTN.w / 2, BTN.y + 66, '#fff', 40, 'center', 900, BTN.w - 30);
        T(c, '노란 네모 = 신호 (모형)', 450, 736, 'rgba(255,255,255,.65)', 26, 'center', 700, 400);
      }
    };
  }

  /* ================= 실험 B: 뉴런 잇기 ================= */
  var NAMES = { s: '감각뉴런', i: '연합뉴런', m: '운동뉴런' }, ORDER = ['s', 'i', 'm'];
  function createChain() {
    var S, out = [], res = {}, okDone = 0, SL = 252, SX = [172, 434, 696], SY = 270, TRAY = [{ x: 190, y: 624 }, { x: 560, y: 624 }, { x: 930, y: 624 }], START = ['m', 's', 'i'];
    var BTN = { x: 400, y: 408, w: 320, h: 82 };
    function reset() { S = { slot: [null, null, null], flip: { s: false, i: false, m: false }, drag: null, pos: null, from: null, down: null, run: -1, t: 0, stop: 3 }; }
    reset();
    function where(k) { var j = S.slot.indexOf(k); return j >= 0 ? { x: SX[j] + SL / 2, y: SY, slot: j } : { x: TRAY[START.indexOf(k)].x, y: TRAY[START.indexOf(k)].y, slot: -1 }; }
    function check() { for (var j = 0; j < 3; j++) { var k = S.slot[j]; if (!k || k !== ORDER[j] || S.flip[k]) return j; } return 3; }
    function why(j) { var k = S.slot[j]; if (!k) return '빈자리에서 신호가 끊겨요'; if (S.flip[k] && k === ORDER[j]) return NAMES[k] + '의 방향이 거꾸로라 전달되지 않아요'; return ['감각기관의 자극을 받아들일 자리가 아니에요', '감각뉴런의 신호를 받아 판단할 자리가 아니에요', '근육으로 신호를 보낼 자리가 아니에요'][j]; }
    return {
      reset: reset,
      info: function () { return { n: okDone, t: Object.keys(res).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (x > BTN.x && x < BTN.x + BTN.w && y > BTN.y && y < BTN.y + BTN.h) { if (S.run < 0) { S.run = S.t; S.stop = check(); S.logged = false; } return false; }
        for (var i = 0; i < 3; i++) { var k = START[i], p = where(k); if (Math.abs(x - p.x) < 140 && y > p.y - 120 && y < p.y + 100) { S.drag = k; S.down = [x, y]; S.pos = [x, y]; S.from = p; S.run = -1; return true; } }
        return false;
      },
      move: function (x, y) { if (S.drag) S.pos = [x, y]; },
      up: function () {
        if (!S.drag) return; var k = S.drag, p = S.pos, moved = Math.hypot(p[0] - S.down[0], p[1] - S.down[1]) > 26, j = S.from.slot;
        if (!moved) { if (j >= 0) S.flip[k] = !S.flip[k]; else { var e = S.slot.indexOf(null); if (e >= 0) S.slot[e] = k; } }
        else {
          var to = -1; if (p[1] > 140 && p[1] < 410) SX.forEach(function (sx, n) { if (p[0] >= sx - 5 && p[0] < sx + SL + 10) to = n; });
          if (j >= 0) S.slot[j] = null;
          if (to >= 0) { var other = S.slot[to]; S.slot[to] = k; if (other && j >= 0) S.slot[j] = other; }
        }
        S.drag = null; S.pos = null;
      },
      step: function (dt) {
        S.t += dt;
        if (S.run >= 0 && !S.logged && S.t - S.run > .5 + S.stop * .9 + .3) {
          S.logged = true;
          var key = S.slot.map(function (k) { return k ? k + (S.flip[k] ? '<' : '>') : '_'; }).join('');
          if (!res[key]) {
            res[key] = 1;
            var names = S.slot.map(function (k) { return k ? NAMES[k] + (S.flip[k] ? '(거꾸로)' : '') : '빈칸'; }).join(' → ');
            if (S.stop === 3) { okDone = 1; out.push('<b style="color:#1f9a4a">○</b> 눈 → ' + names + ' → 팔 근육: <b style="color:#b58500">팔을 움직여 공을 쳐요</b>'); }
            else out.push('<b style="color:#c0392b">✗</b> ' + names + ': ' + (S.stop + 1) + '번째 자리에서 멈춤. ' + why(S.stop));
          }
        }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var i, age = S.run >= 0 ? S.t - S.run : -1, prog = age < 0 ? 0 : (age - .4) / .9, win = age >= 0 && S.stop === 3 && prog > 3;
        eye(c, 86, SY, .95); pill(c, '눈', 86, SY + 90, '#fff', 34);
        muscle(c, 1036, SY - 8, 1.05, win ? Math.min(1, (prog - 3) * 2) : 0); pill(c, '팔 근육', 1032, SY + 152, '#fff', 30);
        ball(c, win ? Math.max(40, 1036 - (prog - 3) * 500) : 66, win ? 70 : 96, 34, S.t);
        for (i = 0; i < 3; i++) {
          c.setLineDash([10, 8]); bx(c, SX[i] + 3, SY - 122, SL - 6, 224, 20, 'rgba(255,255,255,.04)', 'rgba(255,255,255,.35)', 3); c.setLineDash([]);
          if (!S.slot[i] || S.slot[i] === S.drag) T(c, ['첫째', '둘째', '셋째'][i] + ' 자리', SX[i] + SL / 2, SY + 8, '#8e9bb0', 30);
        }
        START.forEach(function (k) {
          if (k === S.drag) return; var p = where(k);
          if (p.slot < 0) { bx(c, p.x - 165, p.y - 122, 330, 224, 22, 'rgba(255,255,255,.07)', 'rgba(255,255,255,.3)', 2); }
          var y = p.slot < 0 ? p.y - 4 : SY;
          neuron(c, k, p.x - SL / 2, y, SL, .82, { flip: S.flip[k] });
          pill(c, NAMES[k], p.x, p.slot < 0 ? p.y + 80 : SY + 84, COL[k][0], 28);
        });
        if (S.drag) { neuron(c, S.drag, S.pos[0] - SL / 2, S.pos[1], SL, .9, { flip: S.flip[S.drag] }); pill(c, NAMES[S.drag], S.pos[0], S.pos[1] + 86, COL[S.drag][0], 28); }
        if (age >= 0) {
          if (prog < 0) sig(c, [120 + 40 * clamp(age / .4, 0, 1), SY], 12);
          else {
            var j = Math.floor(prog);
            if (j < S.stop && j < 3) sig(c, at(neuronPath(S.slot[j], j), prog - j), 12);
            else if (S.stop < 3) { var sx = SX[S.stop] - 2; line(c, [[sx - 16, SY - 16], [sx + 16, SY + 16]], 10, '#ff6b5e'); line(c, [[sx + 16, SY - 16], [sx - 16, SY + 16]], 10, '#ff6b5e'); }
            else sig(c, [956 + 40 * clamp(prog - 3, 0, 1), SY], 12);
          }
        }
        bx(c, BTN.x, BTN.y, BTN.w, BTN.h, 20, '#0a66c2', '#fff', 3); T(c, '▶ 눈에 자극 주기', BTN.x + BTN.w / 2, BTN.y + 54, '#fff', 34, 'center', 900, BTN.w - 24);
        T(c, '자리에 끌어 놓고, 놓인 뉴런을 누르면 뒤집혀요', 560, 42, '#ffd60a', 28, 'center', 900, 820);
      }
    };
    function neuronPath(k, j) { var P = path(k, SL, .82); return P.map(function (p) { return [SX[j] + p[0], SY + p[1]]; }); }
  }

  /* ================= 실험 C: 도미노 ================= */
  var DN = 15, DX0 = 100, DGAP = 58, DY = 470, DH = 92, DW = 20;
  var DC = [['#4aa8ff', '#1d5f96'], ['#ffc447', '#8a6410'], ['#52d273', '#1f7a44']];
  function createDomino() {
    var S, out = [], seen = {};
    function reset() { S = { a: [], gone: [], dir: 0, front: -1, ring: -1, drag: -1, pos: null, t: 0, msg: '' }; for (var i = 0; i < DN; i++) { S.a[i] = 0; S.gone[i] = false; } }
    reset();
    function fallen() { return S.a.some(function (v) { return v !== 0; }); }
    function bx0(i) { return DX0 + i * DGAP; }
    function note(k, s) { if (!seen[k]) { seen[k] = 1; out.push(s); } }
    function domino(c, x, y, ang, col) {
      c.save(); c.translate(x + (ang >= 0 ? DW / 2 : -DW / 2), y); c.rotate(ang); c.translate(ang >= 0 ? -DW / 2 : DW / 2, 0);
      c.fillStyle = col[1]; c.beginPath(); c.moveTo(DW / 2, -DH); c.lineTo(DW / 2 + 8, -DH - 6); c.lineTo(DW / 2 + 8, -6); c.lineTo(DW / 2, 0); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(-DW / 2, -DH); c.lineTo(-DW / 2 + 8, -DH - 6); c.lineTo(DW / 2 + 8, -DH - 6); c.lineTo(DW / 2, -DH); c.closePath(); c.fillStyle = '#eef4ff'; c.fill();
      bx(c, -DW / 2, -DH, DW, DH, 3, col[0], col[1], 2); dot(c, 0, -DH * .72, 4, '#fff'); dot(c, 0, -DH * .28, 4, '#fff'); c.restore();
    }
    function bell(c, x, y, ring, t) {
      var sw = ring >= 0 && t - ring < 2 ? Math.sin((t - ring) * 22) * .35 * (1 - (t - ring) / 2) : 0;
      line(c, [[x - 10, y - 130], [x + 40, y - 130], [x + 40, y]], 8, '#8a6a4a');
      c.save(); c.translate(x - 10, y - 130); c.rotate(sw); line(c, [[0, 0], [0, 16]], 4, '#c9d2de');
      c.beginPath(); c.moveTo(-34, 76); c.quadraticCurveTo(-26, 66, -24, 44); c.bezierCurveTo(-22, 10, 22, 10, 24, 44); c.quadraticCurveTo(26, 66, 34, 76); c.closePath(); c.fillStyle = lg(c, -34, 0, 34, 0, [[0, '#a97a10'], [.45, '#ffe27a'], [1, '#a97a10']]); c.fill(); c.strokeStyle = '#fff3b0'; c.lineWidth = 2; c.stroke(); dot(c, 0, 82, 8, '#8a6410'); c.restore();
      if (ring >= 0 && t - ring < 2.2) { T(c, '♪ 딸랑', x - 20, y - 232, '#ffe27a', 40, 'center', 900); }
    }
    function start(dir) {
      if (S.dir) return;
      var first = dir > 0 ? 0 : DN - 1;
      if (fallen()) { note('again', '넘어진 도미노를 또 건드림: <b style="color:#c0392b">다시 넘어가지 않아요</b> (다시 세워야 해요)'); S.msg = '이미 넘어져 있어요'; return; }
      if (S.gone[first]) { S.msg = '건드릴 도미노가 없어요'; return; }
      S.dir = dir; S.front = first; S.msg = '';
    }
    var B1 = { x: 40, y: 610, w: 320, h: 96 }, B2 = { x: 400, y: 610, w: 320, h: 96 }, B3 = { x: 760, y: 610, w: 320, h: 96 };
    function inside(b, x, y) { return x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inside(B1, x, y)) { start(1); return false; }
        if (inside(B2, x, y)) { start(-1); return false; }
        if (inside(B3, x, y)) { for (var i = 0; i < DN; i++) { S.a[i] = 0; S.gone[i] = false; } S.dir = 0; S.ring = -1; S.msg = ''; return false; }
        if (S.dir || fallen()) return false;
        var j = Math.round((x - DX0) / DGAP);
        if (j >= 0 && j < DN && Math.abs(x - bx0(j)) < 30 && y > DY - DH - 30 && y < DY + 20 && !S.gone[j]) { S.drag = j; S.pos = [x, y]; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag >= 0) S.pos = [x, y]; },
      up: function () { if (S.drag < 0) return; if (S.pos[1] < DY - DH - 20 || S.pos[1] > DY + 50) { S.gone[S.drag] = true; S.msg = '도미노 하나를 뺐어요'; } S.drag = -1; S.pos = null; },
      step: function (dt) {
        S.t += dt;
        if (!S.dir) return;
        var d = S.dir, first = d > 0 ? 0 : DN - 1, moving = false, i;
        for (i = first; i >= 0 && i < DN; i += d) {
          var prev = i - d, go = i === first || (prev >= 0 && prev < DN && !S.gone[prev] && Math.abs(S.a[prev]) > .7);
          if (S.gone[i]) continue;
          var nx = i + d, rest = (nx >= 0 && nx < DN && !S.gone[nx]) || (d > 0 && i === DN - 1) ? 1.12 : 1.5;
          if (go && Math.abs(S.a[i]) < rest) { S.a[i] = d * Math.min(rest, Math.abs(S.a[i]) + dt * (2.5 + Math.abs(S.a[i]) * 9)); moving = true; }
        }
        var last = d > 0 ? DN - 1 : 0;
        if (d > 0 && S.ring < 0 && Math.abs(S.a[DN - 1]) > .55) { S.ring = S.t; note('ring', '첫 도미노를 건드림: 감각뉴런 → 연합뉴런 → 운동뉴런 색 순서로 넘어가 <b style="color:#b58500">종이 울려요</b>'); }
        if (!moving) {
          if (Math.abs(S.a[last]) < .5 && S.gone.some(function (g) { return g; })) note('gap', '도미노 하나를 뺌: <b style="color:#c0392b">빈 곳에서 멈춰</b> 끝까지 전달되지 않아요');
          else if (d < 0 && Math.abs(S.a[0]) > .5) note('back', '반대쪽 끝을 건드림: <b>거꾸로도 넘어가요</b>');
          S.dir = 0;
        }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        bx(c, 30, DY, 1060, 56, 10, lg(c, 0, DY, 0, DY + 56, [[0, '#7a5a3a'], [1, '#4a3222']]));
        var i, G = [['감각뉴런', 0], ['연합뉴런', 5], ['운동뉴런', 10]];
        G.forEach(function (g, n) { var a = bx0(g[1]) - 16, b = bx0(g[1] + 4) + 16; line(c, [[a, 552], [a, 560], [b, 560], [b, 552]], 4, DC[n][0]); pill(c, g[0], (a + b) / 2, 594, DC[n][0], 30); });
        bell(c, 1020, DY, S.ring, S.t);
        /* 넘어진 도미노가 앞의 것에 덮이지 않게 넘어가는 방향의 뒤쪽부터 */
        var order = []; for (i = 0; i < DN; i++) order.push(i); if (S.a.some(function (v) { return v < 0; })) order.reverse();
        order.reverse().forEach(function (n) { if (!S.gone[n] && S.drag !== n) domino(c, bx0(n), DY, S.a[n], DC[Math.floor(n / 5)]); });
        if (S.drag >= 0) domino(c, S.pos[0], S.pos[1] + DH / 2, 0, DC[Math.floor(S.drag / 5)]);
        T(c, '자극', bx0(0), 318, '#fff', 34, 'center', 900); T(c, '↓', bx0(0), 356, '#fff', 30);
        T(c, '반응(종소리)', 1000, 282, '#fff', 32, 'center', 900, 200);
        T(c, S.msg || '도미노를 위로 끌어 빼 볼 수도 있어요', 560, 76, '#ffd60a', 34, 'center', 900, 900);
        T(c, '한 색의 도미노 묶음이 뉴런 하나를 나타내요 (모형)', 560, 134, 'rgba(255,255,255,.7)', 28, 'center', 700, 800);
        [[B1, '▶ 자극 주기', '#0a66c2'], [B2, '◀ 반대쪽 끝 건드리기', '#35506f'], [B3, '↻ 다시 세우기', '#2f6b45']].forEach(function (q) { bx(c, q[0].x, q[0].y, q[0].w, q[0].h, 20, q[2], '#fff', 3); T(c, q[1], q[0].x + q[0].w / 2, q[0].y + 62, '#fff', 34, 'center', 900, q[0].w - 24); });
      }
    };
  }

  window.SE6 = { neuron: neuron, path: path, at: at, sig: sig, line: line, eye: eye, muscle: muscle, ball: ball, COL: COL, createCell: createCell, createChain: createChain, createDomino: createDomino };
})();
