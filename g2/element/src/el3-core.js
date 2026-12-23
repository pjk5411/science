/* 물질의 구성 3차시 「물질을 기호로 나타내기」 · 실험과 그림 (전역 EL3, 원자 그림은 el1-core.js 의 EL1)
   과학 약속
   - 같은 알갱이를 이루는 원자는 서로 맞닿게 붙여 그린다. 색·크기·글자는 구별 표시일 뿐 실제 모습이 아니다.
   - 「원자 주머니」에 담긴 원자는 아직 붙이기 전의 재료다. 실제로 원자를 손으로 모아 붙여 만드는 것은 아니다.
   - 원소 기호를 쓰는 순서는 약속이며, 원자가 1개면 숫자를 쓰지 않는다.
   - 활동에서 답을 확인하기 전에는 화학식을 화면에 보이지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var E = window.EL1, T = E.T, box = E.box;
  /* 모양: [원소, x, y] (단위 = 산소 원자 반지름). 뒤에 그리는 원자가 위에 온다 */
  var SHAPE = {
    H2: [['H', -.55, 0], ['H', .55, 0]], N2: [['N', -.75, 0], ['N', .75, 0]], O2: [['O', -.78, 0], ['O', .78, 0]],
    O3: [['O', -1.32, .8], ['O', 1.32, .8], ['O', 0, 0]],
    H2O: [['H', -1.0, .78], ['H', 1.0, .78], ['O', 0, 0]],
    H2O2: [['O', -.76, 0], ['O', .76, 0], ['H', -1.55, .9], ['H', 1.55, -.9]],
    CO: [['C', -.75, 0], ['O', .75, 0]], CO2: [['O', -1.55, 0], ['O', 1.55, 0], ['C', 0, 0]],
    CH4: [['H', -1.1, -.6], ['H', 1.1, -.6], ['C', 0, 0], ['H', -.55, 1.0], ['H', .72, .92]],
    NH3: [['H', -1.2, .4], ['H', 1.2, .4], ['N', 0, 0], ['H', 0, 1.2]],
    HCl: [['H', -1.0, 0], ['Cl', .45, 0]],
    SO2: [['O', -1.38, .82], ['O', 1.38, .82], ['S', 0, 0]],
    NO2: [['O', -1.35, .76], ['O', 1.35, .76], ['N', 0, 0]]
  };
  function mol(c, f, x, y, u, noT) {
    var s = SHAPE[f]; if (!s) return;
    var a = 9, b = -9; s.forEach(function (p) { a = Math.min(a, p[2]); b = Math.max(b, p[2]); });
    var dy = (a + b) / 2;
    s.forEach(function (p) { E.atom(c, p[0], x + p[1] * u, y + (p[2] - dy) * u, u, noT); });
  }
  /* 화학식 쓰기: 숫자는 작게 아래로. (x, y) = 가운데, 바탕선 */
  function parts(f) { return f.match(/[A-Z][a-z]?|\d+/g) || []; }
  function form(c, f, x, y, px, col) {
    var p = parts(f), F = 'Pretendard Variable, system-ui', w = 0, big = '800 ' + px + 'px ' + F, sm = '800 ' + Math.max(31, Math.round(px * .62)) + 'px ' + F;
    p.forEach(function (s) { c.font = /\d/.test(s) ? sm : big; w += c.measureText(s).width; });
    var at = x - w / 2; c.textAlign = 'left'; c.fillStyle = col || '#fff';
    p.forEach(function (s) { var d = /\d/.test(s); c.font = d ? sm : big; c.fillText(s, at, d ? y + px * .18 : y); at += c.measureText(s).width; });
    c.textAlign = 'center'; return w;
  }
  var NAME = { H: '수소', O: '산소', C: '탄소', N: '질소', S: '황' };
  function count(f) { var p = parts(f), o = {}, i; for (i = 0; i < p.length; i++) if (!/\d/.test(p[i])) o[p[i]] = /\d/.test(p[i + 1] || '') ? +p[i + 1] : 1; return o; }
  function says(f) { var o = count(f); return Object.keys(o).map(function (k) { return NAME[k] + ' 원자 ' + o[k] + '개'; }).join(' + '); }
  function hit(p, x, y) { return x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h; }
  function tab(i) { return { x: 16 + i * 183, y: 16, w: 172, h: 92 }; }
  function tabs(c, list, S) {
    list.forEach(function (q, j) {
      var p = tab(j), on = j === S.i, two = q.n.indexOf(' ') > 0 && q.n.length > 4;
      box(c, p.x, p.y, p.w, p.h, 16, on ? '#ffd60a' : '#17283c', on ? '#fff' : 'rgba(255,255,255,.4)', 3);
      var col = on ? '#111' : '#fff', mark = S.done[j] ? ' ✓' : '';
      if (two) { var k = q.n.indexOf(' '); T(c, q.n.slice(0, k), p.x + p.w / 2, p.y + 41, col, 29, 'center', 800, p.w - 12); T(c, q.n.slice(k + 1) + mark, p.x + p.w / 2, p.y + 77, col, 29, 'center', 800, p.w - 12); }
      else T(c, q.n + mark, p.x + p.w / 2, p.y + 58, col, 31, 'center', 800, p.w - 12);
    });
  }

  /* ---------- 실험 1: 원자를 모아 붙이기 ---------- */
  var BUILD = [{ n: '산소 기체', f: 'O2' }, { n: '오존', f: 'O3' }, { n: '물', f: 'H2O' }, { n: '과산화 수소', f: 'H2O2' }, { n: '일산화 탄소', f: 'CO' }, { n: '이산화 탄소', f: 'CO2' }];
  function createBuild() {
    var SRC = [{ k: 'H', x: 250 }, { k: 'O', x: 560 }, { k: 'C', x: 870 }], SY = 268, BAG = { x: 30, y: 362, w: 1060, h: 286 };
    var GO = { x: 790, y: 668, w: 300, h: 80 }, CLR = { x: 30, y: 668, w: 250, h: 80 };
    var S, out = [];
    function reset() { S = { i: 0, bag: [], drag: null, ok: false, msg: '', done: {}, t: 0, shake: 0 }; }
    function load(i) { S.i = i; S.bag = []; S.ok = false; S.msg = ''; S.t = 0; }
    function place(i) { return { x: 130 + (i % 8) * 122, y: 462 + Math.floor(i / 8) * 122 }; }
    function glue() {
      var q = BUILD[S.i], want = count(q.f), have = {}, bad = [];
      S.bag.forEach(function (k) { have[k] = (have[k] || 0) + 1; });
      Object.keys(NAME).forEach(function (k) { if ((want[k] || 0) !== (have[k] || 0)) bad.push(NAME[k]); });
      if (!S.bag.length) { S.msg = '원자를 주머니로 끌어 담아요.'; return; }
      if (bad.length) { S.msg = bad.join(', ') + ' 원자의 수를 다시 세어 봐요.'; S.shake = .5; out.push('✗ ' + q.n + ' · ' + S.msg); return; }
      S.ok = true; S.done[S.i] = 1; S.msg = ''; S.t = 0;
      out.push('✓ <b>' + q.n + '</b> · ' + says(q.f) + ' → <b style="font-size:1.2em">' + q.f.replace(/\d+/g, '<sub>$&</sub>') + '</b>');
    }
    reset();
    return {
      reset: reset,
      info: function () { return { n: Object.keys(S.done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var i;
        for (i = 0; i < BUILD.length; i++) if (hit(tab(i), x, y)) { load(i); return false; }
        if (hit(GO, x, y)) { if (S.ok) load((S.i + 1) % BUILD.length); else glue(); return false; }
        if (hit(CLR, x, y)) { load(S.i); return false; }
        if (S.ok) return false;
        for (i = 0; i < SRC.length; i++) if (Math.hypot(x - SRC[i].x, y - SY) < 80) { S.drag = { k: SRC[i].k, x: x, y: y, x0: x, y0: y, from: -1 }; return true; }
        for (i = 0; i < S.bag.length; i++) { var p = place(i); if (Math.hypot(x - p.x, y - p.y) < 60) { S.drag = { k: S.bag[i], x: x, y: y, x0: x, y0: y, from: i }; return true; } }
        return false;
      },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null;
        var tap = Math.hypot(d.x - d.x0, d.y - d.y0) < 16, into = d.y > BAG.y - 20 && d.y < BAG.y + BAG.h + 20;
        if (d.from >= 0) { if (tap || !into) S.bag.splice(d.from, 1); }
        else if ((tap || into) && S.bag.length < 16) S.bag.push(d.k);
        S.msg = '';
      },
      step: function (dt) { S.t += dt; if (S.shake > 0) S.shake -= dt; },
      draw: function (c) {
        c.clearRect(0, 0, 1120, 760); c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var q = BUILD[S.i];
        tabs(c, BUILD, S);
        T(c, q.n + ' 알갱이 하나', 560, 154, '#9fd3ff', 36);
        T(c, says(q.f), 560, 200, '#fff', 36, 'center', 800, 1060);
        SRC.forEach(function (s) { E.atom(c, s.k, s.x, SY, 46); T(c, NAME[s.k] + ' 원자', s.x, SY + 82, '#fff', 28); });
        var sx = S.shake > 0 ? Math.sin(S.shake * 50) * 9 : 0;
        box(c, BAG.x + sx, BAG.y, BAG.w, BAG.h, 24, S.ok ? '#10331f' : 'rgba(255,255,255,.05)', S.ok ? '#7cf29a' : '#ffd60a', 4);
        if (S.ok) {
          var k = Math.min(1, S.t / .6);
          mol(c, q.f, 320, 490, 38 + 24 * k);
          T(c, '→', 590, 532, '#ffd60a', 60);
          form(c, q.f, 850, 545, 130, '#fff');
          T(c, '원자를 붙여 나타냈어요', 320, 636, '#bfffd0', 28);
        } else {
          T(c, '원자 주머니', BAG.x + 130, BAG.y + 40, '#ffd60a', 30);
          if (!S.bag.length) T(c, '위의 원자를 이곳으로 끌어요', 560, 520, 'rgba(255,255,255,.45)', 34);
          S.bag.forEach(function (a, i) { if (S.drag && S.drag.from === i) return; var p = place(i); E.atom(c, a, p.x + sx, p.y, 44); });
          if (S.msg) T(c, S.msg, 650, BAG.y + 40, '#ff9d8f', 28, 'center', 800, 780);
        }
        box(c, GO.x, GO.y, GO.w, GO.h, 20, S.ok ? '#1f7a44' : '#0a84ff', '#fff', 3); T(c, S.ok ? '다음 물질 ▶' : '붙이기!', GO.x + GO.w / 2, GO.y + 52, '#fff', 36);
        box(c, CLR.x, CLR.y, CLR.w, CLR.h, 20, '#2c2c2e', '#8e8e93', 3); T(c, '비우기', CLR.x + CLR.w / 2, CLR.y + 52, '#fff', 34);
        if (!S.ok) T(c, '주머니 속 원자를 누르면 빠져요', 535, 718, 'rgba(255,255,255,.65)', 26, 'center', 800, 470);
        if (S.drag && Math.hypot(S.drag.x - S.drag.x0, S.drag.y - S.drag.y0) >= 16) E.atom(c, S.drag.k, S.drag.x, S.drag.y, 50);
      }
    };
  }

  /* ---------- 실험 2: 입자 모형을 보고 식 쓰기 → 원소·화합물 ---------- */
  var WRITE = [{ n: '이산화 탄소', f: 'CO2', w: '온실 기체' }, { n: '메테인', f: 'CH4', w: '온실 기체' }, { n: '이산화 황', f: 'SO2', w: '산성비의 원인' },
    { n: '이산화 질소', f: 'NO2', w: '산성비의 원인' }, { n: '오존', f: 'O3', w: '땅 가까이에서는 숨 쉬기에 해로움' }, { n: '암모니아', f: 'NH3', w: '비료의 원료' }];
  function createWrite() {
    var SYM = ['H', 'C', 'N', 'O', 'S'], NUM = ['1', '2', '3', '4'], S, out = [];
    var SL = [{ x: 150, y: 566, w: 130, h: 150, t: 's' }, { x: 290, y: 626, w: 96, h: 110, t: 'n' }, { x: 420, y: 566, w: 130, h: 150, t: 's' }, { x: 560, y: 626, w: 96, h: 110, t: 'n' }];
    var GO = { x: 730, y: 572, w: 360, h: 84 }, CLR = { x: 730, y: 668, w: 360, h: 74 }, EL = { x: 90, y: 580, w: 440, h: 130 }, CP = { x: 590, y: 580, w: 440, h: 130 };
    function tile(i) { return i < 5 ? { x: 30 + i * 122, y: 420, w: 110, h: 108, v: SYM[i], t: 's' } : { x: 684 + (i - 5) * 104, y: 420, w: 94, h: 108, v: NUM[i - 5], t: 'n' }; }
    function reset() { S = { i: 0, slot: ['', '', '', ''], drag: null, stage: 0, msg: '', done: {}, shake: 0 }; }
    function load(i) { S.i = i; S.slot = ['', '', '', '']; S.stage = 0; S.msg = ''; }
    function fail(m) { S.msg = m; S.shake = .5; out.push('✗ ' + WRITE[S.i].n + ' · ' + m); }
    function check() {
      var q = WRITE[S.i], a = S.slot, got = a.join(''), want = count(q.f);
      if (!a[0] && !a[2]) { S.msg = '원소 기호부터 칸에 끌어 놓아요.'; return; }
      if (a[1] === '1' || a[3] === '1') return fail('원자가 하나일 때는 숫자를 쓰지 않아요.');
      if (got === q.f) { S.stage = 1; S.msg = ''; return; }
      var have = count((a[0] + a[1]) + (a[2] + a[3]));
      var same = Object.keys(want).length === Object.keys(have).length && Object.keys(want).every(function (k) { return have[k] === want[k]; });
      if (same) return fail('종류와 수는 맞아요. 기호를 쓰는 순서를 바꿔 봐요.');
      var ks = Object.keys(want).length === Object.keys(have).length && Object.keys(want).every(function (k) { return have[k]; });
      fail(ks ? '원소는 맞아요. 모형의 원자 수를 다시 세어 봐요.' : '모형에 어떤 원자가 있는지 다시 봐요.');
    }
    function pick(k) {
      var q = WRITE[S.i], isEl = Object.keys(count(q.f)).length === 1;
      if (k !== isEl) return fail('원자의 종류가 몇 가지인지 세어 봐요.');
      S.stage = 2; S.done[S.i] = 1; S.msg = '';
      out.push('✓ <b>' + q.n + '</b> → <b style="font-size:1.2em">' + q.f.replace(/\d+/g, '<sub>$&</sub>') + '</b> · ' + (isEl ? '원소' : '화합물') + ' (' + q.w + ')');
    }
    reset();
    return {
      reset: reset,
      info: function () { return { n: Object.keys(S.done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var i;
        for (i = 0; i < WRITE.length; i++) if (hit(tab(i), x, y)) { load(i); return false; }
        if (S.stage === 1) { if (hit(EL, x, y)) pick(true); else if (hit(CP, x, y)) pick(false); return false; }
        if (S.stage === 2) { if (hit(GO, x, y)) load((S.i + 1) % WRITE.length); return false; }
        if (hit(GO, x, y)) { check(); return false; }
        if (hit(CLR, x, y)) { load(S.i); return false; }
        for (i = 0; i < 4; i++) if (S.slot[i] && hit(SL[i], x, y)) { S.drag = { v: S.slot[i], t: SL[i].t, from: i, x: x, y: y, x0: x, y0: y }; return true; }
        for (i = 0; i < 9; i++) { var t = tile(i); if (hit(t, x, y)) { S.drag = { v: t.v, t: t.t, from: -1, x: x, y: y, x0: x, y0: y }; return true; } }
        return false;
      },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null; var i, to = -1, best = 1e9;
        S.msg = '';
        if (Math.hypot(d.x - d.x0, d.y - d.y0) < 16) { /* 누르기: 칸의 것은 빼고, 위의 것은 빈 칸에 넣음 */
          if (d.from >= 0) { S.slot[d.from] = ''; return; }
          if (d.t === 's') to = !S.slot[0] ? 0 : 2;
          else to = S.slot[2] ? 3 : 1;
        } else {
          SL.forEach(function (p, j) { if (p.t !== d.t) return; var r = Math.hypot(d.x - p.x - p.w / 2, d.y - p.y - p.h / 2); if (r < 120 && r < best) { best = r; to = j; } });
          if (d.from >= 0) S.slot[d.from] = '';
        }
        if (to >= 0) S.slot[to] = d.v;
      },
      step: function (dt) { if (S.shake > 0) S.shake -= dt; },
      draw: function (c) {
        c.clearRect(0, 0, 1120, 760); c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var q = WRITE[S.i], i;
        tabs(c, WRITE, S);
        box(c, 30, 124, 1060, 244, 24, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.3)', 2);
        mol(c, q.f, 330, 252, 58);
        T(c, q.n + ' 알갱이 하나', 800, 190, '#9fd3ff', 38, 'center', 800, 540);
        T(c, q.w, 800, 246, '#ffd08f', 28, 'center', 800, 540);
        T(c, '탄 탄소 · 수 수소 · 산 산소', 800, 300, 'rgba(255,255,255,.75)', 26, 'center', 800, 540);
        T(c, '질 질소 · 황 황', 800, 342, 'rgba(255,255,255,.75)', 26, 'center', 800, 540);
        if (S.stage === 0) {
          T(c, '원소 기호', 326, 406, '#cfe0ff', 26); T(c, '숫자', 886, 406, '#cfe0ff', 26);
          for (i = 0; i < 9; i++) { var t = tile(i); box(c, t.x, t.y, t.w, t.h, 16, '#24405f', '#cfe0ff', 3); T(c, t.v, t.x + t.w / 2, t.y + 76, '#fff', 60); }
          var sx = S.shake > 0 ? Math.sin(S.shake * 50) * 9 : 0;
          SL.forEach(function (p, j) {
            box(c, p.x + sx, p.y, p.w, p.h, 18, 'rgba(255,255,255,.06)', p.t === 's' ? '#ffd60a' : '#9fd3ff', 4);
            if (S.slot[j] && !(S.drag && S.drag.from === j)) T(c, S.slot[j], p.x + p.w / 2 + sx, p.y + p.h / 2 + (p.t === 's' ? 30 : 22), '#fff', p.t === 's' ? 86 : 62);
          });
          box(c, GO.x, GO.y, GO.w, GO.h, 20, '#0a84ff', '#fff', 3); T(c, '확인하기', GO.x + GO.w / 2, GO.y + 54, '#fff', 36);
          box(c, CLR.x, CLR.y, CLR.w, CLR.h, 20, '#2c2c2e', '#8e8e93', 3); T(c, '칸 비우기', CLR.x + CLR.w / 2, CLR.y + 49, '#fff', 32);
          if (S.msg) T(c, S.msg, 560, 553, '#ff9d8f', 28, 'center', 800, 1060);
        } else {
          box(c, 330, 386, 460, 150, 24, '#10331f', '#7cf29a', 4);
          form(c, q.f, 560, 486, 104, '#fff');
          if (S.stage === 1) {
            T(c, S.msg || '이 물질은 원소일까요, 화합물일까요?', 560, 566, S.msg ? '#ff9d8f' : '#ffd60a', 30, 'center', 800, 1060);
            box(c, EL.x, EL.y, EL.w, EL.h, 22, '#1d3b5c', '#7cc4ff', 4); T(c, '원소', EL.x + EL.w / 2, EL.y + 84, '#fff', 52);
            box(c, CP.x, CP.y, CP.w, CP.h, 22, '#4a3418', '#ffbf6b', 4); T(c, '화합물', CP.x + CP.w / 2, CP.y + 84, '#fff', 52);
          } else {
            T(c, Object.keys(count(q.f)).length === 1 ? '원자 한 종류 → 원소' : '원자 ' + Object.keys(count(q.f)).length + '종류 → 화합물', 360, 628, '#bfffd0', 36, 'center', 800, 620);
            box(c, GO.x, GO.y, GO.w, GO.h, 20, '#1f7a44', '#fff', 3); T(c, '다음 물질 ▶', GO.x + GO.w / 2, GO.y + 54, '#fff', 36);
          }
        }
        if (S.drag && Math.hypot(S.drag.x - S.drag.x0, S.drag.y - S.drag.y0) >= 16) { box(c, S.drag.x - 52, S.drag.y - 58, 104, 116, 18, '#ffd60a', '#fff', 3); T(c, S.drag.v, S.drag.x, S.drag.y + 22, '#111', 64); }
      }
    };
  }
  window.EL3 = { mol: mol, form: form, count: count, NAME: NAME, createBuild: createBuild, createWrite: createWrite };
})();
