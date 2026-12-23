/* 물질의 구성 7차시 「알갱이와 전하」 · 입자 모형과 실험 (전역 EL7, 글씨·원자 공은 el1-core.js 의 EL1, 전자 모형은 el4-core.js 의 EL4)
   과학 약속
   - 원자핵(양성자 수)은 어떤 조작을 해도 변하지 않는다. 움직이는 것은 전자뿐이다.
   - 전자는 고리를 돌지 않고 원자핵 둘레에 퍼져 움직이는 것으로 그린다(전자 껍질 없음). 중성자는 생략한다.
   - 원자와 이온의 크기는 모두 같게 그린다(실제 크기는 서로 다름). 알갱이 색·크기·글자는 구별 표시이다.
   - 같은 분자의 원자는 맞닿게 붙여 그린다. 소금(염화 나트륨)은 한 쌍씩 떨어진 분자가 아니라 번갈아 규칙 있게 배열한다.
   - 원자마다 잃거나 얻는 전자 수가 정해진 경우만 해 본다(그 까닭은 다루지 않음).
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var E = window.EL1, A = window.EL4, T = E.T, box = E.box, TAU = 6.283185;
  var F = 'Pretendard Variable, Pretendard, system-ui';

  /* 이온 자료: p 양성자 수 · e 이온의 전자 수. 전하와 식은 여기서 계산한다 */
  var IONS = {
    Li: { atom: '리튬', ion: '리튬 이온', p: 3, e: 2 },
    O: { atom: '산소', ion: '산화 이온', p: 8, e: 10 },
    F: { atom: '플루오린', ion: '플루오린화 이온', p: 9, e: 10 },
    Na: { atom: '나트륨', ion: '나트륨 이온', p: 11, e: 10 },
    Mg: { atom: '마그네슘', ion: '마그네슘 이온', p: 12, e: 10 },
    Cl: { atom: '염소', ion: '염화 이온', p: 17, e: 18 }
  };
  function charge(k) { return IONS[k].p - IONS[k].e; }
  function chTxt(q) { return q ? (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−') : ''; }
  function html(sym, q) { return sym + '<sup>' + chTxt(q) + '</sup>'; }
  function signed(q) { return q ? (q > 0 ? '+' : '−') + Math.abs(q) : '0'; }
  /* 화학식 글씨: 가운데 (x,y), 아래 첨자 sub · 위 첨자 sup */
  function formula(c, x, y, parts, px, col) {
    var w = 0, list = parts.map(function (p) { var small = p[1] !== 0; c.font = '900 ' + (small ? px * .62 : px) + 'px ' + F; var v = c.measureText(p[0]).width; w += v; return { s: p[0], m: p[1], w: v, f: c.font }; });
    var cx = x - w / 2; c.textAlign = 'left'; c.fillStyle = col || '#fff';
    list.forEach(function (p) { c.font = p.f; c.fillText(p.s, cx, y + (p.m < 0 ? px * .18 : p.m > 0 ? -px * .42 : 0)); cx += p.w; });
    c.textAlign = 'center';
  }
  function ionText(c, x, y, sym, q, px, col) { formula(c, x, y, q ? [[sym, 0], [chTxt(q), 1]] : [[sym, 0]], px, col); }

  /* 원자·이온 모형: 가운데 원자핵(+p) 고정, 둘레에 전자 e개 */
  function epos(i, t, R, inner) { return A.epos(i, t, R, inner); }
  function nuc(c, x, y, r, p) {
    var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
    g.addColorStop(0, '#ffb9a8'); g.addColorStop(.6, '#d8432c'); g.addColorStop(1, '#80180b');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    c.fillStyle = '#fff'; c.font = '900 ' + Math.round(r * .9) + 'px ' + F; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('+' + p, x, y + 2); c.textBaseline = 'alphabetic';
  }
  function particle(c, x, y, p, e, R, t) {
    var r = R * .27, er = Math.max(7, R * .065), i;
    A.cloud(c, x, y, R * 1.08, .24);
    nuc(c, x, y, r, p);
    for (i = 0; i < e; i++) { var q = epos(i, t * .35, R, r + er + 4); A.bead(c, 'e', x + q[0], y + q[1], er); }
  }

  /* ---------- 물질 모형 ---------- */
  var COL = { Ne: ['#ffe0ef', '#e066a6', '#7c2154'], He: ['#e2fbff', '#54c7dd', '#14667a'], Ar: ['#eadfff', '#8d72d6', '#3d2a80'], Ca: ['#e6ffd9', '#7fb84a', '#38601a'] };
  function ball(c, x, y, r, col, s, tc) {
    var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
    g.addColorStop(0, col[0]); g.addColorStop(.55, col[1]); g.addColorStop(1, col[2]);
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = Math.max(1, r * .07); c.stroke();
    if (s) { c.fillStyle = tc || '#fff'; c.font = '900 ' + Math.round(r * (s.length > 2 ? .82 : .95)) + 'px ' + F; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y + 1); c.textBaseline = 'alphabetic'; }
  }
  /* 원자가 붙은 알갱이 하나 (u = 산소 원자 반지름) */
  function mole(c, k, x, y, u, rot) {
    var L;
    if (k === 'O3') L = [['O', -1.5, .5], ['O', 1.5, .5], ['O', 0, -.4]];
    else if (k === 'H2O2') L = [['H', -1.75, .85], ['H', 1.75, -.85], ['O', -.82, 0], ['O', .82, 0]];
    else { E.mol(c, k, x, y, u, rot); return; }
    var co = Math.cos(rot || 0), si = Math.sin(rot || 0);
    L.forEach(function (p) { E.atom(c, p[0], x + (p[1] * co - p[2] * si) * u, y + (p[1] * si + p[2] * co) * u, u); });
  }
  /* 전하를 띤 알갱이가 번갈아 놓인 모형 */
  function lattice(c, kind, x, y, r, cols, rows) {
    var i, j, d = r * 2.06;
    for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) {
      var px = x + (i - (cols - 1) / 2) * d, py = y + (j - (rows - 1) / 2) * d;
      if (kind === 'NaCl') { if ((i + j) % 2) ball(c, px, py, r, ['#e8d2ff', '#9b62dd', '#4b2384'], 'Na⁺'); else ball(c, px, py, r, ['#d3ffcf', '#4cb953', '#1b6524'], 'Cl⁻', '#06280b'); }
      else { if ((i + j * 2) % 3 === 1) ball(c, px, py, r, COL.Ca, 'Ca²⁺', '#10240a'); else ball(c, px, py, r, ['#d3ffcf', '#4cb953', '#1b6524'], 'Cl⁻', '#06280b'); }
    }
  }
  /* 카드 속 물질 모형 (가운데 cx,cy) */
  function sample(c, k, x, y, s, t) {
    var i, P;
    if (k === 'He' || k === 'Ar') { P = [[-68, -20], [8, -34], [66, 2], [-28, 24], [34, 36]]; for (i = 0; i < P.length; i++) ball(c, x + P[i][0] * s + Math.sin(t * 1.6 + i * 2) * 4, y + P[i][1] * s + Math.cos(t * 1.3 + i) * 3, 17 * s, COL[k], k); }
    else if (k === 'NaCl') lattice(c, k, x, y, 21 * s, 4, 3);
    else if (k === 'CaCl2') lattice(c, k, x, y, 21 * s, 5, 3);
    else { P = [[-58, -26, .4], [56, -18, -.6], [-8, 30, .2]]; for (i = 0; i < P.length; i++) mole(c, k, x + P[i][0] * s, y + P[i][1] * s + Math.sin(t * 1.5 + i * 2) * 3, (k === 'O3' || k === 'CO2' ? 13 : 15) * s, P[i][2]); }
  }

  /* ---------- 실험 1: 알갱이 모형 나누기 ---------- */
  var SUB = [
    { k: 'He', n: '헬륨', g: 0, why: '원자가 하나씩 따로 있어요' },
    { k: 'O2', n: '산소', g: 1, why: '산소 원자 2개가 붙어 있어요' },
    { k: 'NaCl', n: '염화 나트륨', g: 2, why: '(+)와 (−)를 띤 알갱이가 번갈아 있어요' },
    { k: 'H2O', n: '물', g: 1, why: '수소 원자 2개와 산소 원자 1개가 붙어 있어요' },
    { k: 'Ar', n: '아르곤', g: 0, why: '원자가 하나씩 따로 있어요' },
    { k: 'O3', n: '오존', g: 1, why: '산소 원자 3개가 붙어 있어요' },
    { k: 'CaCl2', n: '염화 칼슘', g: 2, why: '(+)와 (−)를 띤 알갱이가 1 : 2로 있어요' },
    { k: 'CO2', n: '이산화 탄소', g: 1, why: '탄소 원자 1개와 산소 원자 2개가 붙어 있어요' }
  ];
  var GN = ['원자 하나씩', '원자가 붙은 덩어리', '전하를 띤 알갱이'], GC = ['#9fd3ff', '#ffd08f', '#c9a7ff'];
  function createSort() {
    var W = 266, H = 190, S, out = [];
    function home(i) { return { x: 14 + (i % 4) * 276, y: 10 + Math.floor(i / 4) * 200 }; }
    function bx(i) { return { x: 14 + i * 368, y: 424, w: 356, h: 326 }; }
    function reset() { S = { c: SUB.map(function (q, i) { var h = home(i); return { q: q, x: h.x, y: h.y, i: i, in: null }; }), drag: null, shake: null, t: 0 }; }
    reset();
    return {
      reset: reset,
      info: function () { return { n: S.c.filter(function (k) { return k.in !== null; }).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = S.c.length - 1; i >= 0; i--) { var k = S.c[i]; if (k.in === null && x > k.x && x < k.x + W && y > k.y && y < k.y + H) { S.drag = { k: k, dx: k.x - x, dy: k.y - y }; return true; } }
        return false;
      },
      move: function (x, y) { var d = S.drag; if (!d) return; d.k.x = Math.max(0, Math.min(1120 - W, x + d.dx)); d.k.y = Math.max(0, Math.min(760 - H, y + d.dy)); },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null; var k = d.k, mx = k.x + W / 2, my = k.y + H / 2, h = home(k.i);
        for (var b = 0; b < 3; b++) {
          var B = bx(b);
          if (mx > B.x && mx < B.x + B.w && my > B.y - 20) {
            if (b === k.q.g) { k.in = b; out.push('✓ <b>' + k.q.n + '</b> → ' + GN[b] + ' · ' + k.q.why); }
            else { S.shake = { k: k, t: 0 }; out.push('✗ <b>' + k.q.n + '</b> 다시! 원자가 붙었는지, (+)·(−) 표시가 있는지 봐요.'); }
            break;
          }
        }
        k.x = h.x; k.y = h.y;
      },
      step: function (dt) { S.t += dt; if (S.shake) { S.shake.t += dt; if (S.shake.t > .8) S.shake = null; } },
      draw: function (c) {
        c.clearRect(0, 0, 1120, 760); c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        for (var b = 0; b < 3; b++) {
          var B = bx(b), list = S.c.filter(function (k) { return k.in === b; });
          box(c, B.x, B.y, B.w, B.h, 20, 'rgba(255,255,255,.05)', GC[b], 3);
          T(c, GN[b], B.x + B.w / 2, B.y + 42, GC[b], 30, 'center', 800, B.w - 20);
          list.forEach(function (k, i) {
            var y = B.y + 62 + i * 64;
            box(c, B.x + 14, y, B.w - 28, 56, 12, '#17283c', 'rgba(255,255,255,.35)', 2);
            T(c, k.q.n, B.x + B.w / 2, y + 39, '#fff', 30);
          });
          if (!list.length) T(c, '카드를 끌어 넣어요', B.x + B.w / 2, B.y + 190, 'rgba(255,255,255,.4)', 28);
        }
        var rest = S.c.filter(function (k) { return k.in === null; });
        rest.sort(function (a, b) { return (S.drag && a === S.drag.k) ? 1 : (S.drag && b === S.drag.k) ? -1 : 0; });
        rest.forEach(function (k) {
          var x = k.x, sh = S.shake && S.shake.k === k; if (sh) x += Math.sin(S.shake.t * 40) * 10;
          box(c, x, k.y, W, H, 16, '#17283c', sh ? '#ff6b6b' : (S.drag && S.drag.k === k ? '#ffd60a' : 'rgba(255,255,255,.4)'), 3);
          sample(c, k.q.k, x + W / 2, k.y + 76, 1, S.t);
          T(c, k.q.n, x + W / 2, k.y + H - 14, '#fff', 30);
        });
        if (!rest.length) T(c, '모두 나누었어요!', 560, 200, '#7cf29a', 54);
        if (!rest.length) T(c, '어떤 차이가 보였나요?', 560, 280, '#fff', 36);
      }
    };
  }

  /* ---------- 실험 2: 전자를 떼거나 붙이기 ---------- */
  var ORDER = ['Li', 'O', 'F', 'Na', 'Mg', 'Cl'];
  function createShift() {
    var CX = 420, CY = 468, R = 225, BIN = { x: 800, y: 210, w: 300, h: 440 }, S, out = [];
    function tab(i) { return { x: 14 + i * 184, y: 10, w: 174, h: 84 }; }
    function reset() { var done = {}; S = { k: 'Na', e: IONS.Na.p, drag: null, msg: '', done: done, t: 0 }; }
    function pick(k) { S.k = k; S.e = IONS[k].p; S.msg = ''; S.drag = null; }
    /* 전자 수를 d 만큼 바꿀 수 있는지: 중성(p)과 이온(e) 사이에서만 */
    function can(d) { var v = IONS[S.k], n = S.e + d; return n >= Math.min(v.p, v.e) && n <= Math.max(v.p, v.e); }
    function change(d) {
      var v = IONS[S.k];
      if (!can(d)) {
        S.msg = d < 0 ? (v.e > v.p ? v.atom + ' 원자는 전자를 잘 내놓지 않아요' : '남은 전자는 잘 떨어지지 않아요') : (v.e < v.p ? v.atom + ' 원자는 전자를 더 받기 어려워요' : '이 이상은 더 받지 않아요');
        return;
      }
      S.e += d; S.msg = '';
      if (S.e === v.e) {
        var q = charge(S.k), n = Math.abs(q);
        S.done[S.k] = 1;
        out.push('✓ ' + v.atom + ' 원자: 전자 <b>' + n + '개</b>를 ' + (q > 0 ? '잃음' : '얻음') + ' → 전하의 합 <b>' + signed(q) + '</b> · 기호 <b style="font-size:1.15em">' + html(S.k, q) + '</b>');
      }
    }
    reset();
    return {
      reset: reset,
      info: function () { return { n: Object.keys(S.done).length }; },
      take: function () { var o = out; out = []; return o; },
      state: function () { return { k: S.k, p: IONS[S.k].p, e: S.e }; },
      down: function (x, y) {
        for (var i = 0; i < 6; i++) { var b = tab(i); if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h + 8) { pick(ORDER[i]); return false; } }
        if (x >= BIN.x && x <= BIN.x + BIN.w && y >= BIN.y && y <= BIN.y + BIN.h) { S.drag = { from: 'bin', x: x, y: y }; S.msg = ''; return true; }
        var d = Math.hypot(x - CX, y - CY);
        if (d > R * .27 && d < R + 25) { S.drag = { from: 'atom', x: x, y: y }; S.msg = ''; return true; }
        if (d <= R * .27) S.msg = '원자핵은 옮길 수 없어요. 전자를 끌어 봐요.';
        return false;
      },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var g = S.drag; if (!g) return; S.drag = null;
        var inBin = g.x > BIN.x - 30, inAtom = Math.hypot(g.x - CX, g.y - CY) < R + 30;
        if (g.from === 'atom' && inBin) change(-1);
        else if (g.from === 'bin' && inAtom) change(1);
      },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.clearRect(0, 0, 1120, 760); c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var v = IONS[S.k], e = S.e - (S.drag && S.drag.from === 'atom' && S.e > 0 ? 1 : 0), i;
        ORDER.forEach(function (k, j) { var b = tab(j), on = k === S.k; box(c, b.x, b.y, b.w, b.h, 18, on ? '#2b4263' : '#17283c', on ? '#ffd60a' : 'rgba(255,255,255,.3)', on ? 4 : 2); T(c, IONS[k].atom, b.x + b.w / 2, b.y + 40, '#fff', 30, 'center', 800, b.w - 10); T(c, k + (S.done[k] ? ' ✓' : ''), b.x + b.w / 2, b.y + 73, S.done[k] ? '#7cf29a' : '#cfe0ff', 27); });
        var q = v.p - S.e;
        box(c, 14, 112, 1092, 76, 16, 'rgba(255,255,255,.06)');
        T(c, '양성자 ' + v.p + '개 (+' + v.p + ')', 200, 162, '#ff9d8f', 32);
        T(c, '전자 ' + S.e + '개 (−' + S.e + ')', 560, 162, '#9fd3ff', 32);
        T(c, '전하의 합  ' + signed(q), 920, 162, q ? '#ffd60a' : '#fff', 34);
        particle(c, CX, CY, v.p, e, R, S.t);
        box(c, BIN.x, BIN.y, BIN.w, BIN.h, 24, 'rgba(80,160,230,.1)', '#9fd3ff', 3);
        T(c, '전자 곳간', BIN.x + BIN.w / 2, BIN.y + 52, '#9fd3ff', 34);
        for (i = 0; i < 12; i++) A.bead(c, 'e', BIN.x + 66 + (i % 3) * 84, BIN.y + 112 + Math.floor(i / 3) * 62, 17);
        T(c, '여기서 가져오거나', BIN.x + BIN.w / 2, BIN.y + 378, '#fff', 27);
        T(c, '여기로 떼어 놓아요', BIN.x + BIN.w / 2, BIN.y + 418, '#fff', 27);
        if (S.drag) A.bead(c, 'e', S.drag.x, S.drag.y, 24);
        var done = S.e === v.e;
        if (S.msg) T(c, S.msg, 560, 738, '#ff9d8f', 32, 'center', 800, 1080);
        else if (done) { T(c, v.ion, 500, 740, '#7cf29a', 40, 'center'); ionText(c, 700, 740, S.k, q, 50, '#7cf29a'); }
        else T(c, S.e === v.p ? '전자를 하나씩 끌어 옮겨 봐요' : '전자를 더 옮길 수 있는지 해 봐요', 560, 738, 'rgba(255,255,255,.7)', 30);
      }
    };
  }

  /* ---------- 실험 3: 모형을 보고 기호 쓰기 ---------- */
  var QS = ['Mg', 'Na', 'Cl', 'F', 'O', 'Li'];
  function createForm() {
    var SYM = { x: 610, y: 190, w: 200, h: 190 }, NUM = { x: 826, y: 140, w: 112, h: 112 }, SGN = { x: 950, y: 140, w: 112, h: 112 };
    var GO = { x: 800, y: 290, w: 280, h: 90 }, TILES = [], S, out = [];
    ['Li', 'O', 'F', 'Na', 'Mg', 'Cl'].forEach(function (s, i) { TILES.push({ t: 'sym', v: s, x: 24 + i * 180, y: 530, w: 170, h: 96 }); });
    ['1', '2', '3'].forEach(function (s, i) { TILES.push({ t: 'num', v: s, x: 24 + i * 180, y: 646, w: 170, h: 96 }); });
    ['+', '−'].forEach(function (s, i) { TILES.push({ t: 'sgn', v: s, x: 744 + i * 180, y: 646, w: 170, h: 96 }); });
    function reset() { S = { i: 0, sym: '', num: '', sgn: '', drag: null, msg: '', ok: false, n: 0, t: 0 }; }
    function next() { S.i = (S.i + 1) % QS.length; S.sym = S.num = S.sgn = S.msg = ''; S.ok = false; }
    function judge() {
      var k = QS[S.i], v = IONS[k], q = charge(k);
      if (!S.sym || !S.sgn) { S.msg = '원소 기호와 (+)·(−)를 먼저 놓아요.'; return; }
      var want = Math.abs(q) > 1 ? String(Math.abs(q)) : '';
      if (S.sym !== k) S.msg = '가운데 (+) 수가 양성자 수예요. 어느 원소일까요?';
      else if ((S.sgn === '+') !== (q > 0)) S.msg = '전자가 양성자보다 많은가요, 적은가요?';
      else if (S.num === '1' && !want) S.msg = '하나일 때 1은 쓰지 않아요. 숫자 칸을 눌러 비워요.';
      else if (S.num !== want) S.msg = '양성자 수와 전자 수의 차이를 세어 봐요.';
      else {
        S.ok = true; S.msg = ''; S.n++;
        out.push('✓ 양성자 ' + v.p + ' · 전자 ' + v.e + ' → <b style="font-size:1.2em">' + html(k, q) + '</b> ' + v.ion + ' · 전자 ' + Math.abs(q) + '개 ' + (q > 0 ? '잃음' : '얻음'));
      }
    }
    function hit(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
    function set(t) { if (S.ok) return; S[t.t] = t.v; S.msg = ''; }
    reset();
    return {
      reset: reset,
      info: function () { return { n: S.n }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 0; i < TILES.length; i++) if (hit(TILES[i], x, y)) { S.drag = { t: TILES[i], x: x, y: y, x0: x, y0: y }; return true; }
        if (hit(GO, x, y)) { if (S.ok) next(); else judge(); return false; }
        if (!S.ok) { if (hit(SYM, x, y)) S.sym = ''; if (hit(NUM, x, y)) S.num = ''; if (hit(SGN, x, y)) S.sgn = ''; }
        return false;
      },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var g = S.drag; if (!g) return; S.drag = null;
        if (Math.hypot(g.x - g.x0, g.y - g.y0) < 16 || (g.x > 570 && g.y < 420)) set(g.t);
      },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.clearRect(0, 0, 1120, 760); c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var k = QS[S.i], v = IONS[k];
        T(c, '모형 ' + (S.i + 1) + ' / ' + QS.length, 130, 48, '#ffd60a', 34);
        particle(c, 290, 262, v.p, v.e, 190, S.t);
        T(c, '양성자 ' + v.p + '개 · 전자 ' + v.e + '개', 290, 500, '#fff', 34);
        T(c, '기호 쓰기', 836, 90, '#fff', 36);
        [[SYM, S.sym, '원소 기호', 96], [NUM, S.num, '수', 70], [SGN, S.sgn, '+ / −', 76]].forEach(function (a) {
          var b = a[0]; c.save(); c.setLineDash(a[1] ? [] : [10, 8]); box(c, b.x, b.y, b.w, b.h, 16, '#17283c', S.ok ? '#7cf29a' : '#9fd3ff', 3); c.restore();
          if (a[1]) T(c, a[1], b.x + b.w / 2, b.y + b.h / 2 + a[3] * .35, '#fff', a[3]); else T(c, a[2], b.x + b.w / 2, b.y + b.h / 2 + 10, 'rgba(255,255,255,.45)', 26, 'center', 800, b.w - 8);
        });
        box(c, GO.x, GO.y, GO.w, GO.h, 20, S.ok ? '#1f7a44' : '#0a84ff', '#fff', 3); T(c, S.ok ? '다음 모형 ▶' : '확인하기', GO.x + GO.w / 2, GO.y + 58, '#fff', 36);
        if (S.ok) T(c, v.ion + ' 완성!', 836, 448, '#7cf29a', 40, 'center', 800, 500);
        else if (S.msg) T(c, S.msg, 836, 448, '#ff9d8f', 28, 'center', 800, 540);
        else T(c, '아래 조각을 누르거나 끌어요', 836, 448, 'rgba(255,255,255,.65)', 28);
        TILES.forEach(function (t) { var on = S[t.t] === t.v; box(c, t.x, t.y, t.w, t.h, 18, on ? '#2b4263' : '#1d2a40', t.t === 'sym' ? '#9fd3ff' : t.t === 'num' ? '#ffd08f' : '#c9a7ff', on ? 5 : 2.5); T(c, t.v, t.x + t.w / 2, t.y + 67, '#fff', 54); });
        if (S.drag && Math.hypot(S.drag.x - S.drag.x0, S.drag.y - S.drag.y0) >= 16) { box(c, S.drag.x - 70, S.drag.y - 45, 140, 90, 16, '#2b4263', '#ffd60a', 4); T(c, S.drag.t.v, S.drag.x, S.drag.y + 18, '#fff', 52); }
      }
    };
  }
  window.EL7 = { IONS: IONS, charge: charge, chTxt: chTxt, ionText: ionText, formula: formula, particle: particle, ball: ball, mole: mole, lattice: lattice, sample: sample, COL: COL, createSort: createSort, createShift: createShift, createForm: createForm };
})();
