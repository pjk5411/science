/* 별과 우주 4차시 「별의 색과 표면 온도」 · 실험 (전역 SR4, 그림 도구는 SR1)
   SR4.createSky  : 겨울 밤하늘에서 관측 원을 별에 끌어 놓고 [색 기록하기]
   SR4.createIron : 쇠막대의 온도를 정하고 [가열하기] — 어떤 색으로 빛나는지
   SR4.createTemp : 가상의 별의 온도를 정하고 [별빛 보기] — 어떤 색인지
   과학 약속
   - 표면 온도가 높은 별은 파란색, 낮은 별은 붉은색 쪽이다. 적색 < 주황색 < 황색 < 황백색 < 백색 < 청백색 < 청색 순으로 온도가 높다.
   - 별의 온도는 대략값(℃). 실제 눈에는 색이 옅게 보이며 화면은 진하게 그린 것이다. 색에는 늘 이름을 함께 쓴다.
   - 별의 위치는 겨울 밤하늘의 실제 적경·적위를 평면에 옮긴 것이다. 별 그림의 크기는 실제 크기가 아니다.
   - 쇠는 약 1500 ℃ 에서 녹으므로 쇠막대 실험은 1400 ℃ 까지만 한다.
   - 「기록하기」「가열하기」「별빛 보기」를 누르기 전에는 결과를 그리지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var P = window.SR1 || SR1, TAU = 6.283185, T = P.T, box = P.box, lg = P.lg, rg = P.rg, ln = P.line, disc = P.disc;
  function btn(c, b, label, on) { box(c, b.x, b.y, b.w, b.h, 18, on ? '#0a66c2' : '#27405c', '#cfe0ff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 12, '#fff', 34, 'center', 900, b.w - 20); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  /* 별 색 7가지: 이름 · 색 · 이 온도(℃) 아래까지 */
  var COL = [
    { n: '적색', c: '#ff5a3c', max: 3450 }, { n: '주황색', c: '#ff9a2e', max: 4800 }, { n: '황색', c: '#ffd93b', max: 5900 },
    { n: '황백색', c: '#fff0a6', max: 8000 }, { n: '백색', c: '#ffffff', max: 10500 }, { n: '청백색', c: '#b4d2ff', max: 20000 }, { n: '청색', c: '#5b93ff', max: 1e9 }
  ];
  function colorOf(t) { for (var i = 0; i < COL.length; i++) if (t < COL[i].max) return i; return COL.length - 1; }
  function rgb(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function rgba(h, a) { var v = rgb(h); return 'rgba(' + v[0] + ',' + v[1] + ',' + v[2] + ',' + a + ')'; }
  /* 색을 띤 별: 가운데까지 색이 보이게 (흰 점으로 뭉개지지 않게) */
  function cstar(c, x, y, r, col, t) {
    var R = r * 3.6, k = 1 + .03 * Math.sin((t || 0) * 3);
    c.fillStyle = rg(c, x, y, 0, R, [[0, rgba(col, .9)], [.3, rgba(col, .45)], [1, rgba(col, 0)]]); c.fillRect(x - R, y - R, R * 2, R * 2);
    c.fillStyle = lg(c, x - r * 4, y, x + r * 4, y, [[0, rgba(col, 0)], [.5, col], [1, rgba(col, 0)]]); c.fillRect(x - r * 4, y - 1.2, r * 8, 2.4);
    c.fillStyle = lg(c, x, y - r * 4, x, y + r * 4, [[0, rgba(col, 0)], [.5, col], [1, rgba(col, 0)]]); c.fillRect(x - 1.2, y - r * 4, 2.4, r * 8);
    disc(c, x, y, r * k, col);
  }
  function mk(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  /* ================= 실험 1: 겨울 밤하늘의 별 색 ================= */
  /* [이름, 적경(시), 적위(도), 색 번호, 반지름] */
  var SKY = [
    { n: '베텔게우스', ra: 5.919, de: 7.41, k: 0, r: 14, side: -1 },
    { n: '알데바란', ra: 4.599, de: 16.51, k: 1, r: 12, side: -1 },
    { n: '프로키온', ra: 7.655, de: 5.22, k: 3, r: 13, side: 1 },
    { n: '시리우스', ra: 6.752, de: -16.72, k: 4, r: 16, side: -1 },
    { n: '리겔', ra: 5.242, de: -8.20, k: 5, r: 14, side: 1 },
    { n: '민타카', ra: 5.533, de: -0.30, k: 6, r: 9, side: 1 }
  ];
  var FAINT = [[5.418, 6.35, 8], [5.604, -1.20, 7], [5.679, -1.94, 7], [5.796, -9.67, 7]]; /* 오리온자리의 나머지 별 */
  function sx(ra) { return 560 - (ra - 6.1) * 15 * 17.2; }
  function sy(de) { return 330 - de * 15; }
  function createSky() {
    var S, out = [], done = {}, BTN = { x: 862, y: 660, w: 240, h: 84 };
    function reset() { S = { x: 560, y: 560, drag: false, on: -1, t: 0 }; done = {}; }
    reset();
    function near() { for (var i = 0; i < SKY.length; i++) if (Math.hypot(S.x - sx(SKY[i].ra), S.y - sy(SKY[i].de)) < 40) return i; return -1; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(BTN, x, y)) {
          if (S.on < 0 || done[S.on]) return false; var s = SKY[S.on]; done[S.on] = 1;
          out.push('<b style="color:#ffd60a">' + s.n + '</b> → <b>' + COL[s.k].n + '</b>'); return false;
        }
        if (y < 640 || Math.hypot(x - S.x, y - S.y) < 80) { S.drag = true; this.move(x, y); return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; S.x = Math.max(50, Math.min(1070, x)); S.y = Math.max(50, Math.min(610, y)); S.on = near(); },
      up: function () { if (!S.drag) return; S.drag = false; if (S.on >= 0) { S.x = sx(SKY[S.on].ra); S.y = sy(SKY[S.on].de); } },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.drawImage(P.sky(1120, 760, 61, false), 0, 0);
        T(c, '겨울 밤하늘 (남쪽을 본 모습)', 22, 48, '#cfe0ff', 28, 'left', 900);
        /* 오리온자리를 잇는 선 */
        var pt = function (ra, de) { return [sx(ra), sy(de)]; };
        var bet = pt(5.919, 7.41), bel = pt(5.418, 6.35), min = pt(5.533, -0.30), aln = pt(5.604, -1.20), alk = pt(5.679, -1.94), rig = pt(5.242, -8.20), sai = pt(5.796, -9.67);
        [[bet, bel], [bet, alk], [bel, min], [min, aln], [aln, alk], [min, rig], [alk, sai]].forEach(function (e) { ln(c, e[0][0], e[0][1], e[1][0], e[1][1], 'rgba(160,190,240,.28)', 2, [6, 7]); });
        FAINT.forEach(function (f) { cstar(c, sx(f[0]), sy(f[1]), f[2] * .7, '#c3d8ff', S.t); });
        SKY.forEach(function (s, i) {
          var x = sx(s.ra), y = sy(s.de); cstar(c, x, y, s.r, COL[s.k].c, S.t + i);
          var label = done[i] ? s.n + ' · ' + COL[s.k].n : s.n;
          c.font = '800 24px Pretendard Variable, system-ui'; var w = c.measureText(label).width;
          var lx = x + s.side * (58 + w / 2), ly = y + 8;
          box(c, lx - w / 2 - 8, ly - 26, w + 16, 34, 8, 'rgba(3,6,15,.72)');
          T(c, label, lx, ly, done[i] ? '#7cf29a' : '#e8eefc', 24, 'center', 800);
        });
        /* 관측 원 */
        c.beginPath(); c.arc(S.x, S.y, 44, 0, TAU); c.strokeStyle = '#ffd60a'; c.lineWidth = 5; c.stroke();
        ln(c, S.x + 31, S.y + 31, S.x + 60, S.y + 60, '#ffd60a', 10);
        box(c, 18, 652, 826, 96, 16, 'rgba(5,10,18,.94)', '#4d6488', 2);
        if (S.on >= 0) {
          var v = SKY[S.on], cv = COL[v.k];
          disc(c, 70, 700, 34, cv.c);
          T(c, v.n + (done[S.on] ? ' · ' + cv.n + ' (기록함)' : ' · 어떤 색으로 보이나요?'), 124, 712, '#fff', 32, 'left', 900, 700);
        } else T(c, '관측 원을 별에 끌어 놓아요.', 431, 712, '#cfe0ff', 32, 'center', 800, 790);
        btn(c, BTN, '색 기록하기', S.on >= 0 && !done[S.on]);
      }
    };
  }

  /* ================= 실험 2: 달군 쇠막대 ================= */
  var IRON = [
    { t: 20, n: '빛을 내지 않아요', c: null },
    { t: 700, n: '어두운 붉은색', c: '#a8220f' },
    { t: 900, n: '밝은 붉은색', c: '#e8401a' },
    { t: 1100, n: '주황색', c: '#ff8a1e' },
    { t: 1200, n: '노란색', c: '#ffd23c' },
    { t: 1400, n: '흰색에 가까운 노란색', c: '#fff6c8' }
  ];
  function createIron() {
    var S, out = [], done = {}, BTN = { x: 862, y: 650, w: 240, h: 92 };
    var X0 = 120, DX = 132;
    function reset() { S = { i: 1, drag: false, run: false, k: 0, shown: -1, t: 0 }; done = {}; }
    reset();
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(BTN, x, y)) { if (S.run) return false; S.run = true; S.k = 0; S.shown = -1; return false; }
        if (y > 500 && y < 640 && x < 880) { S.drag = true; this.move(x, y); return true; }
        return false;
      },
      move: function (x) { if (!S.drag) return; var i = Math.max(1, Math.min(5, Math.round((x - X0) / DX))); if (i !== S.i) { S.i = i; S.run = false; S.shown = -1; S.k = 0; } },
      up: function () { S.drag = false; },
      step: function (dt) {
        S.t += dt;
        if (S.run) { S.k = Math.min(1, S.k + dt / 1.8); if (S.k >= 1) { S.run = false; S.shown = S.i; var v = IRON[S.i]; if (!done[S.i]) { done[S.i] = 1; out.push('약 <b style="color:#ffd60a">' + mk(v.t) + ' ℃</b> → <b>' + v.n + '</b>'); } } }
      },
      draw: function (c) {
        c.fillStyle = '#05070d'; c.fillRect(0, 0, 1120, 760);
        T(c, '어두운 곳에서 달군 쇠막대를 본다면?', 24, 52, '#cfe0ff', 32, 'left', 900);
        var on = S.shown >= 0 ? IRON[S.shown] : null, i;
        /* 받침 벽돌 */
        for (i = 0; i < 2; i++) box(c, 250 + i * 430, 300, 130, 110, 8, lg(c, 0, 300, 0, 410, [[0, '#4a3b34'], [1, '#241b17']]), '#6b574d', 2);
        /* 집게 */
        ln(c, 34, 238, 196, 276, '#6f7785', 16); ln(c, 34, 322, 196, 286, '#565e6b', 16); disc(c, 120, 268, 9, '#c2c9d4');
        if (on) { c.fillStyle = rg(c, 530, 280, 40, 470, [[0, rgba(on.c, .5)], [.5, rgba(on.c, .16)], [1, rgba(on.c, 0)]]); c.fillRect(0, 70, 1120, 420); }
        box(c, 180, 250, 700, 62, 14, on ? on.c : lg(c, 0, 250, 0, 312, [[0, '#8a919c'], [.4, '#5c636e'], [1, '#363b44']]), on ? rgba(on.c, .8) : '#9aa2ae', 2);
        if (S.run) { for (i = 0; i < 30; i++) { var fx = 300 + (i * 97) % 470, h = 26 + 18 * Math.sin(S.t * 9 + i); c.fillStyle = 'rgba(120,170,255,.55)'; c.beginPath(); c.moveTo(fx - 9, 405); c.quadraticCurveTo(fx, 405 - h * 1.6, fx + 9, 405); c.fill(); } T(c, '가열하는 중…', 530, 190, '#cfe0ff', 34, 'center', 900); }
        box(c, 896, 96, 208, 320, 16, 'rgba(14,22,38,.96)', '#4d6488', 2);
        T(c, '온도계', 1000, 142, '#cfe0ff', 28, 'center', 900);
        T(c, on ? '약 ' + mk(on.t) : S.run ? '…' : '—', 1000, 250, '#fff', 46, 'center', 900, 190); T(c, '℃', 1000, 306, '#cfe0ff', 34, 'center', 800);
        box(c, 180, 428, 700, 62, 12, 'rgba(10,18,32,.95)', '#4d6488', 2);
        T(c, on ? '보이는 색: ' + on.n : '[가열하기]를 눌러 확인해요', 530, 470, on ? '#ffd60a' : 'rgba(255,255,255,.6)', 32, 'center', 900, 680);
        /* 온도 손잡이 */
        T(c, '얼마까지 데울까? (손잡이를 옆으로 끌어요)', 24, 534, '#cfe0ff', 28, 'left', 900);
        ln(c, X0 + DX, 586, X0 + 5 * DX, 586, '#4d6488', 10);
        for (i = 1; i <= 5; i++) { disc(c, X0 + i * DX, 586, 9, '#cfe0ff'); T(c, mk(IRON[i].t) + '℃', X0 + i * DX, 636, i === S.i ? '#ffd60a' : '#fff', 28, 'center', 900, 124); if (done[i]) T(c, '✓', X0 + i * DX, 674, '#7cf29a', 28, 'center', 900); }
        disc(c, X0 + S.i * DX, 586, 30, '#ffd60a'); T(c, '↔', X0 + S.i * DX, 597, '#14203a', 30, 'center', 900);
        T(c, '온도는 대략적인 값이에요.', 430, 718, 'rgba(255,255,255,.6)', 25, 'center', 700);
        btn(c, BTN, '가열하기', !S.run && S.shown !== S.i);
      }
    };
  }

  /* ================= 실험 3: 별의 온도를 바꾸면 ================= */
  var TEMPS = [3300, 3600, 5500, 6300, 9700, 12000, 30000];
  function createTemp() {
    var S, out = [], done = {}, BTN = { x: 842, y: 650, w: 260, h: 92 };
    var X0 = 90, DX = 156;
    function reset() { S = { i: 2, drag: false, shown: -1, last: -1, t: 0 }; done = {}; }
    reset();
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(BTN, x, y)) {
          if (S.shown === S.i) return false; S.shown = S.i; var k = colorOf(TEMPS[S.i]);
          var s = '약 <b style="color:#ffd60a">' + mk(TEMPS[S.i]) + ' ℃</b> → <b>' + COL[k].n + '</b>';
          if (S.last >= 0) s += ' · 바로 전(' + COL[colorOf(TEMPS[S.last])].n + ')보다 <b>' + (S.i > S.last ? '높은' : '낮은') + ' 온도</b>';
          S.last = S.i; done[k] = 1; out.push(s); return false;
        }
        if (y > 500 && y < 640) { S.drag = true; this.move(x, y); return true; }
        return false;
      },
      move: function (x) { if (!S.drag) return; var i = Math.max(0, Math.min(6, Math.round((x - X0) / DX))); if (i !== S.i) { S.i = i; S.shown = -1; } },
      up: function () { S.drag = false; },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.drawImage(P.sky(1120, 760, 67, false), 0, 0);
        T(c, '가상의 별: 겉의 온도를 바꿔 봐요', 24, 52, '#cfe0ff', 32, 'left', 900);
        var x = 560, y = 262;
        if (S.shown >= 0) {
          var k = colorOf(TEMPS[S.shown]), col = COL[k].c;
          c.fillStyle = rg(c, x, y, 110, 250, [[0, rgba(col, .65)], [1, rgba(col, 0)]]); c.fillRect(x - 250, y - 250, 500, 500);
          disc(c, x, y, 140, rg(c, x - 34, y - 38, 12, 150, [[0, rgba(col, 1)], [.8, col], [1, rgba(col, .82)]]));
          box(c, 410, 432, 300, 66, 14, 'rgba(5,10,18,.95)', col, 3); T(c, COL[k].n, x, 478, '#fff', 42, 'center', 900);
        } else {
          disc(c, x, y, 140, '#1b2436'); c.setLineDash([10, 10]); c.beginPath(); c.arc(x, y, 140, 0, TAU); c.strokeStyle = '#8aa4c8'; c.lineWidth = 4; c.stroke(); c.setLineDash([]);
          T(c, '?', x, y + 36, 'rgba(255,255,255,.4)', 100, 'center', 900);
        }
        box(c, 862, 110, 240, 190, 16, 'rgba(14,22,38,.96)', '#4d6488', 2);
        T(c, '별의 온도', 982, 154, '#cfe0ff', 28, 'center', 900);
        T(c, '약 ' + mk(TEMPS[S.i]), 982, 226, '#fff', 46, 'center', 900, 220); T(c, '℃', 982, 278, '#cfe0ff', 34, 'center', 800);
        T(c, '온도 손잡이를 옆으로 끌어요', 24, 544, '#cfe0ff', 28, 'left', 900);
        T(c, '낮음', 24, 640, '#fff', 30, 'left', 900); T(c, '높음', 1096, 640, '#fff', 30, 'right', 900);
        ln(c, X0, 590, X0 + 6 * DX, 590, '#4d6488', 10);
        for (var i = 0; i < 7; i++) disc(c, X0 + i * DX, 590, 10, '#cfe0ff');
        disc(c, X0 + S.i * DX, 590, 32, '#ffd60a'); T(c, '↔', X0 + S.i * DX, 601, '#14203a', 30, 'center', 900);
        T(c, '색은 알아보기 쉽게 진하게 그렸어요.', 420, 708, 'rgba(255,255,255,.6)', 25, 'center', 700);
        btn(c, BTN, '별빛 보기', S.shown !== S.i);
      }
    };
  }

  window.SR4 = { createSky: createSky, createIron: createIron, createTemp: createTemp, COL: COL, colorOf: colorOf, cstar: cstar, rgba: rgba };
})();
