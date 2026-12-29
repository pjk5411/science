/* 생식과 유전 9차시 「멘델의 유전 원리 (1)」 · 그림 도구와 실험 (전역 RP9)
   글씨·도형은 rp3-core.js(RP3), 완두씨는 rp8-core.js(RP8)를 빌려 씀
   RP9.createSplit  : 상동염색체를 끌어 생식세포 2개에 나누어 담기 (YY · yy · Yy)
   RP9.createSquare : 두 생식세포를 합친 자손의 유전자형을 표에 채우기 (YY × yy, Yy × Yy)
   RP9.createChip   : 놀이용 칩 2개 던지기 5번 → 학급 결과 모으기
   과학 약속
   - 대립유전자는 상동염색체의 같은 위치에 있다. Y(노란색, 우성)·y(초록색, 열성).
   - 생식세포에는 한 쌍의 대립유전자 가운데 하나만 들어간다. DNA 복제와 두 번의 분열은 줄인 모형.
   - 수정과 칩 던지기 결과는 실제 난수. 3 : 1 이 되도록 맞추지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var R = window.RP3, T = R.T, box = R.box, dot = R.dot, el = R.el, line = R.line;
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function button(c, b, label, col) { box(c, b.x, b.y, b.w, b.h, 18, col || '#0a66c2', '#fff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', 34, 'center', 800, b.w - 16); }
  function bg(c) { c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760); }
  var BLUE = ['#155a96', '#5fb6f2'], PINK = ['#97285e', '#f27fb4'];
  /* 유전자 자리가 표시된 염색체 1개. a = 'Y' | 'y', col = 0 파랑 · 1 분홍 */
  function chr(c, x, y, a, col, s) {
    s = s || 1; var P = col ? PINK : BLUE, w = 56 * s, h = 210 * s;
    box(c, x - w / 2, y - h / 2, w, h, w / 2, P[1], P[0], 4);
    var by = y - h * .12;
    box(c, x - w / 2 - 5 * s, by - 30 * s, w + 10 * s, 60 * s, 12 * s, a === 'Y' ? '#ffd60a' : '#8fd14f', '#1c2a10', 3);
    T(c, a, x, by + 16 * s, '#14200a', Math.round(48 * s), 'center', 900);
  }
  function cell(c, x, y, rx, ry, label) {
    el(c, x, y, rx, ry, 'rgba(150,200,255,.12)', 'rgba(200,225,255,.8)', 4);
    if (label) T(c, label, x, y + ry + 38, '#cfd8ea', 30, 'center', 800);
  }
  function geno(a, b) { return a === 'Y' && b === 'Y' ? 'YY' : (a === 'y' && b === 'y' ? 'yy' : 'Yy'); }
  function color(g) { return g === 'yy' ? 'G' : 'Y'; }
  function colorName(g) { return g === 'yy' ? '초록색' : '노란색'; }

  /* ---------- 실험 1: 생식세포에 나누어 담기 ---------- */
  function createSplit() {
    var KIND = [['YY', '순종 노란색'], ['yy', '순종 초록색'], ['Yy', '자손 1대']];
    var BT = KIND.map(function (k, i) { return { x: 40 + i * 355, y: 16, w: 330, h: 72 }; });
    var G = [{ x: 215, y: 565 }, { x: 905, y: 565 }], HOME = [{ x: 505, y: 270 }, { x: 615, y: 270 }];
    var S, out = [], got = {};
    function make(k) { var a = KIND[k][0]; return { k: k, al: [a[0], a[1]], at: [-1, -1], drag: -1, p: { x: 0, y: 0 }, warn: '' }; }
    function reset() { S = make(S ? S.k : 2); }
    reset();
    function where(i) { if (S.drag === i) return S.p; if (S.at[i] < 0) return HOME[i]; return G[S.at[i]]; }
    return {
      reset: function () { S = null; reset(); },
      info: function () { return { n: Object.keys(got).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var k = 0; k < 3; k++) if (inb(BT[k], x, y)) { S = make(k); return false; }
        for (var i = 0; i < 2; i++) if (S.at[i] < 0 && Math.abs(x - HOME[i].x) < 55 && Math.abs(y - HOME[i].y) < 125) { S.drag = i; S.p = { x: x, y: y }; S.warn = ''; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag >= 0) S.p = { x: x, y: y }; },
      up: function () {
        var i = S.drag; if (i < 0) return; var p = S.p; S.drag = -1;
        for (var j = 0; j < 2; j++) if (Math.hypot(p.x - G[j].x, p.y - G[j].y) < 170) {
          if (S.at[1 - i] === j) { S.warn = '상동염색체 두 개는 서로 다른 생식세포로 들어가요.'; return; }
          S.at[i] = j;
          if (S.at[0] >= 0 && S.at[1] >= 0) {
            var nm = KIND[S.k][0]; got[nm] = 1;
            var l = S.al[S.at.indexOf(0)], r = S.al[S.at.indexOf(1)];
            out.push('<b>' + nm + ' 완두</b> (' + KIND[S.k][1] + ')<br>생식세포 ㉠: ' + l + ' · 생식세포 ㉡: ' + r + '<br>' + (l === r ? '두 생식세포의 유전자가 같아요.' : '두 생식세포의 유전자가 서로 달라요.'));
          }
          return;
        }
      },
      step: function () {},
      draw: function (c) {
        bg(c);
        KIND.forEach(function (k, i) { button(c, BT[i], k[0] + ' 완두', S.k === i ? '#0a66c2' : '#34425a'); });
        cell(c, 560, 270, 190, 165, '');
        T(c, '모세포의 ' + KIND[S.k][0], 910, 215, '#fff', 36, 'center', 900, 300);
        T(c, '(상동염색체 한 쌍)', 910, 265, '#cfd8ea', 30, 'center', 800, 300);
        T(c, '염색체를 하나씩 끌어', 210, 215, '#ffd60a', 34, 'center', 900, 340);
        T(c, '생식세포에 담아요', 210, 265, '#ffd60a', 34, 'center', 900, 340);
        cell(c, G[0].x, G[0].y, 135, 130, ''); cell(c, G[1].x, G[1].y, 135, 130, '');
        T(c, '생식세포 ㉠', G[0].x, 742, '#cfd8ea', 34, 'center', 800); T(c, '생식세포 ㉡', G[1].x, 742, '#cfd8ea', 34, 'center', 800);
        for (var i = 0; i < 2; i++) if (S.drag !== i) { var p = where(i); chr(c, p.x, p.y, S.al[i], i, 1); }
        if (S.drag >= 0) chr(c, S.p.x, S.p.y, S.al[S.drag], S.drag, 1);
        if (S.warn) { T(c, '상동염색체 두 개는 서로 다른', 560, 530, '#ff9d8f', 30, 'center', 800, 390); T(c, '생식세포로 들어가요', 560, 576, '#ff9d8f', 30, 'center', 800, 390); }
        else if (S.at[0] >= 0 && S.at[1] >= 0) { T(c, '다른 완두도', 560, 530, '#7cf29a', 34, 'center', 900, 390); T(c, '눌러서 해 봐요', 560, 578, '#7cf29a', 34, 'center', 900, 390); }
      }
    };
  }

  /* ---------- 실험 2: 생식세포를 합치면 ---------- */
  function createSquare() {
    var CROSS = [{ t: '순종 YY × 순종 yy', a: ['Y', 'Y'], b: ['y', 'y'], name: '부모 YY × yy' }, { t: '자손 1대 Yy × Yy', a: ['Y', 'y'], b: ['Y', 'y'], name: '자손 1대 Yy × Yy' }];
    var BT = CROSS.map(function (k, i) { return { x: 40 + i * 530, y: 14, w: 510, h: 70 }; });
    var X0 = 400, Y0 = 232, CW = 260, CH = 170;
    var CHIP = ['YY', 'Yy', 'yy'].map(function (g, i) { return { g: g, x: 260 + i * 220, y: 660, w: 180, h: 80 }; });
    var S, out = [], got = {};
    function make(k) { return { k: k, f: [null, null, null, null], drag: null, p: { x: 0, y: 0 }, warn: '' }; }
    function reset() { S = make(S ? S.k : 0); }
    reset();
    function pos(i) { return { x: X0 + (i % 2) * CW, y: Y0 + Math.floor(i / 2) * CH, w: CW - 10, h: CH - 10 }; }
    function right(i) { var C = CROSS[S.k]; return geno(C.b[Math.floor(i / 2)], C.a[i % 2]); }
    return {
      reset: function () { S = null; reset(); },
      info: function () { return { n: Object.keys(got).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var k = 0; k < 2; k++) if (inb(BT[k], x, y)) { S = make(k); return false; }
        for (var i = 0; i < 3; i++) if (inb(CHIP[i], x, y)) { S.drag = CHIP[i].g; S.p = { x: x, y: y }; S.warn = ''; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) S.p = { x: x, y: y }; },
      up: function () {
        var g = S.drag; if (!g) return; S.drag = null;
        for (var i = 0; i < 4; i++) if (!S.f[i] && inb(pos(i), S.p.x, S.p.y)) {
          if (g !== right(i)) { S.warn = '위의 생식세포와 왼쪽의 생식세포를 하나씩 합쳐 봐요.'; return; }
          S.f[i] = g;
          if (S.f.every(Boolean)) {
            got[S.k] = 1;
            var n = { YY: 0, Yy: 0, yy: 0 }; S.f.forEach(function (v) { n[v]++; });
            out.push('<b>' + CROSS[S.k].name + '</b><br>유전자형 YY ' + n.YY + ' · Yy ' + n.Yy + ' · yy ' + n.yy + '<br>표현형 노란색 ' + (n.YY + n.Yy) + ' · 초록색 ' + n.yy);
          }
          return;
        }
      },
      step: function () {},
      draw: function (c) {
        bg(c);
        var C = CROSS[S.k], i;
        CROSS.forEach(function (k, j) { button(c, BT[j], k.t, S.k === j ? '#0a66c2' : '#34425a'); });
        T(c, '한쪽 부모의 생식세포', X0 + CW - 5, 126, '#ffd9a8', 32, 'center', 900);
        T(c, '다른 쪽 부모의', 140, Y0 + CH - 40, '#9fe8c4', 32, 'center', 900, 250);
        T(c, '생식세포', 140, Y0 + CH + 4, '#9fe8c4', 32, 'center', 900, 250);
        for (i = 0; i < 2; i++) {
          var hx = X0 + i * CW + CW / 2 - 5, hy = Y0 + i * CH + CH / 2 - 5;
          el(c, hx, 180, 44, 40, 'rgba(255,217,168,.18)', '#ffd9a8', 4); T(c, C.a[i], hx, 196, '#fff', 46, 'center', 900);
          el(c, 330, hy, 44, 40, 'rgba(159,232,196,.18)', '#9fe8c4', 4); T(c, C.b[i], 330, hy + 16, '#fff', 46, 'center', 900);
        }
        for (i = 0; i < 4; i++) {
          var p = pos(i), v = S.f[i];
          box(c, p.x, p.y, p.w, p.h, 18, v ? 'rgba(255,255,255,.12)' : 'rgba(255,255,255,.04)', v ? '#7cf29a' : 'rgba(255,255,255,.4)', 3);
          if (v) { window.RP8.seed(c, p.x + 70, p.y + 70, 42, color(v), { name: true }); T(c, v, p.x + 180, p.y + 88, '#fff', 56, 'center', 900); T(c, colorName(v), p.x + p.w / 2, p.y + 146, '#ffe9a0', 30, 'center', 800); }
          else T(c, '?', p.x + p.w / 2, p.y + 100, '#5c7594', 64, 'center', 900);
        }
        if (S.warn) T(c, S.warn, 560, 624, '#ff9d8f', 30, 'center', 800, 1060);
        else T(c, '자손의 유전자형 카드를 끌어 빈칸을 채워요', 560, 624, '#cfd8ea', 30, 'center', 800, 1060);
        CHIP.forEach(function (k) { button(c, k, k.g, '#6a4bb0'); });
        if (S.drag) button(c, { x: S.p.x - 90, y: S.p.y - 40, w: 180, h: 80 }, S.drag, '#8b66d9');
      }
    };
  }

  /* ---------- 실험 3: 놀이용 칩 ---------- */
  function createChip() {
    var BT = { x: 70, y: 340, w: 440, h: 80 }, BC = { x: 610, y: 340, w: 440, h: 80 };
    var S, out = [], got = {};
    function zero() { return { YY: 0, Yy: 0, yy: 0 }; }
    function reset() { S = { r: [], face: [null, null], spin: 0, pend: null, cls: zero(), n: 0 }; }
    reset();
    function toss() { return Math.random() < .5 ? 'Y' : 'y'; }
    function done() {
      var g = S.pend; S.pend = null; S.face = g; var t = geno(g[0], g[1]); S.r.push(t);
      out.push(S.r.length + '회: ' + g[0] + ' 와 ' + g[1] + ' → ' + t + ' (' + colorName(t) + ')');
      if (S.r.length === 5) { got.own = 1; out.push('<b>우리 둘의 5회</b><br>노란색 ' + S.r.filter(function (v) { return v !== 'yy'; }).length + ' · 초록색 ' + S.r.filter(function (v) { return v === 'yy'; }).length); }
    }
    function chip(c, x, y, f, name) {
      T(c, name, x, 56, '#cfd8ea', 34, 'center', 800);
      var w = 1;
      if (S.spin > 0) w = Math.max(.08, Math.abs(Math.cos(S.spin * 22 + x)));
      el(c, x, y + 8, 112 * w, 112, '#27364d', null);
      el(c, x, y, 112 * w, 112, S.spin > 0 || !f ? '#8b9ab4' : (f === 'Y' ? '#ffd60a' : '#8fd14f'), '#fff', 5);
      if (S.spin <= 0 && f) T(c, f, x, y + 36, '#14200a', 110, 'center', 900);
      else if (S.spin <= 0) T(c, 'Y | y', x, y + 20, '#14200a', 56, 'center', 900);
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(got).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.spin > 0) return false;
        if (inb(BT, x, y) && S.r.length < 5) { S.pend = [toss(), toss()]; S.spin = .6; return false; }
        if (inb(BC, x, y) && S.r.length >= 5) {
          for (var i = 0; i < 100; i++) S.cls[geno(toss(), toss())]++;
          S.n += 100; got.cls = 1;
          var yl = S.cls.YY + S.cls.Yy;
          out.push('<b>모은 결과 ' + S.n + '번</b><br>YY ' + S.cls.YY + ' · Yy ' + S.cls.Yy + ' · yy ' + S.cls.yy + '<br>노란색 : 초록색 = ' + yl + ' : ' + S.cls.yy + (S.cls.yy ? ' (약 ' + (yl / S.cls.yy).toFixed(1) + ' : 1)' : ''));
        }
        return false;
      },
      move: function () {}, up: function () {},
      step: function (dt) { if (S.spin > 0) { S.spin -= dt; if (S.spin <= 0) { S.spin = 0; done(); } } },
      draw: function (c) {
        bg(c);
        chip(c, 290, 200, S.face[0], '나의 칩'); chip(c, 830, 200, S.face[1], '짝의 칩');
        T(c, '+', 560, 222, '#ffd60a', 80, 'center', 900);
        button(c, BT, S.r.length < 5 ? '칩 던지기 (' + S.r.length + '/5)' : '5회 끝', S.r.length < 5 ? '#0a66c2' : '#4a5568');
        button(c, BC, '학급 결과 100번 더 모으기', S.r.length < 5 ? '#4a5568' : '#6a4bb0');
        for (var i = 0; i < 5; i++) {
          var x = 70 + i * 198, v = S.r[i];
          box(c, x, 440, 188, 140, 14, 'rgba(255,255,255,.07)', 'rgba(255,255,255,.3)', 2);
          T(c, (i + 1) + '회', x + 94, 474, '#cfd8ea', 26, 'center', 700);
          if (v) { T(c, v, x + 94, 526, '#fff', 48, 'center', 900); T(c, colorName(v), x + 94, 566, '#ffe9a0', 28, 'center', 800); }
        }
        box(c, 70, 596, 980, 150, 16, 'rgba(5,14,24,.95)', '#ffd60a', 3);
        if (!S.n) T(c, '학급 전체의 결과는 5회를 던진 뒤에 모아요', 560, 684, '#cfd8ea', 34, 'center', 800, 950);
        else ['YY', 'Yy', 'yy'].forEach(function (k, i) {
          var y = 612 + i * 42, w = 700 * S.cls[k] / S.n;
          T(c, k, 130, y + 29, '#fff', 34, 'center', 900);
          window.RP8.seed(c, 205, y + 18, 17, color(k));
          box(c, 240, y + 3, Math.max(6, w), 32, 8, color(k) === 'Y' ? '#e0b820' : '#6fae3a');
          T(c, S.cls[k] + '번', 1035, y + 30, '#fff', 30, 'right', 900);
        });
      }
    };
  }

  window.RP9 = { chr: chr, cell: cell, createSplit: createSplit, createSquare: createSquare, createChip: createChip };
})();
