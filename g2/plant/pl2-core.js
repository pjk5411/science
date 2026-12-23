/* 식물과 에너지 2차시 「광합성에 영향을 미치는 환경요인」 · 실험 (전역 PL2, 그림 도구는 PL1)
   과학 약속
   - 광합성량은 「같은 시간(5분) 동안 늘어난 산소 농도」로 견준다.
   - 한 실험에서 바꾸는 조건은 하나뿐이고 나머지는 같게 한다(화면에 함께 표시).
   - 빛의 세기·이산화 탄소 농도: 늘다가 어느 정도 이상이면 일정. 온도: 늘다가 너무 높으면 급격히 감소.
   - 수치·곡선은 예시 모형이다. 가장 잘 되는 온도는 식물마다 다르다.
   - 높은 온도에서 상한 잎은 다시 쓰지 않는다(환기할 때 새 잎으로 바꿈).
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, P = window.PL1, T = P.T, box = P.box, lg = P.lg, leaf = P.leaf;
  function btn(c, b, label, on, col, off) { box(c, b.x, b.y, b.w, b.h, 18, off ? '#2a3340' : (on ? (col || '#0a84ff') : '#27364d'), off ? '#55606e' : '#9fb6d6', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 11, off ? '#8b95a3' : '#fff', 31, 'center', 800, b.w - 20); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function sat(v, k) { return v >= k ? 1 : 1 - Math.pow((k - v) / k, 2); }
  var CURVE = {
    light: function (v) { return 1.2 * sat(v, 7); },
    co2: function (v) { return 1.2 * sat(v, 6); },
    temp: function (v) { return 1.2 * (v <= 32 ? .15 + .85 * Math.pow(Math.max(0, v - 5) / 27, 1.2) : Math.max(.03, 1 - Math.pow((v - 32) / 11, 1.5))); }
  };
  var KIND = {
    light: { lo: 1, hi: 10, start: 1, name: '빛의 세기', axis: '빛의 세기', ticks: [1, 4, 7, 10], same: '같게: 온도 · 이산화 탄소 · 잎', show: function (v) { return '빛의 세기 ' + v; } },
    co2: { lo: 1, hi: 10, start: 1, name: '이산화 탄소 농도', axis: '이산화 탄소 농도', ticks: [1, 4, 7, 10], same: '같게: 빛의 세기 · 온도 · 잎', show: function (v) { return '이산화 탄소 ' + v; } },
    temp: { lo: 5, hi: 45, start: 5, name: '온도', axis: '온도(℃)', ticks: [10, 20, 30, 40], same: '같게: 빛의 세기 · 이산화 탄소 · 잎의 수', show: function (v) { return '온도 ' + v + ' ℃'; } }
  };
  function co2mol(c, x, y, r) { [[-1.5, '#d9483b'], [1.5, '#d9483b'], [0, '#8a93a3']].forEach(function (a) { c.fillStyle = a[1]; c.beginPath(); c.arc(x + a[0] * r, y, r, 0, TAU); c.fill(); }); }

  function create(kind) {
    var K = KIND[kind], S, out = [], pts = {}, DUR = 5;
    var B1 = { x: 660, y: 640, w: 214, h: 76 }, B2 = { x: 890, y: 640, w: 214, h: 76 };
    var TR = { x: 90, y: 652, w: 480 }, LX = { a: 92, b: 270 };
    function reset() { S = { v: K.start, run: false, used: false, m: 0, t: 0, drag: false, hurt: false, msg: '' }; }
    reset();
    function lampX() { return LX.a + (LX.b - LX.a) * (S.v - 1) / 9; }
    function setV(x) { var a = kind === 'light' ? LX.a : TR.x, w = kind === 'light' ? LX.b - LX.a : TR.w, f = Math.max(0, Math.min(1, (x - a) / w)), v = Math.round(K.lo + f * (K.hi - K.lo)); if (v !== S.v) { S.v = v; if (S.used) S.msg = '다시 재려면 먼저 환기해요'; } }
    function done() {
      S.run = false; S.used = true; var d = CURVE[kind](S.v), a = (21 + d).toFixed(1);
      pts[S.v] = d; if (kind === 'temp' && S.v >= 40) S.hurt = true;
      out.push('<b>' + K.show(S.v) + '</b> · 5분: 산소 21.0 → ' + a + ' % (<b style="color:#8effb4">+' + (a - 21).toFixed(1) + '</b>)');
    }
    return {
      reset: function () { pts = {}; reset(); },
      info: function () { return { n: Object.keys(pts).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(B1, x, y)) { if (!S.run) { if (S.used) S.msg = '먼저 [' + (kind === 'temp' ? '환기·새 잎' : '환기하기') + ']를 눌러요'; else { S.run = true; S.m = 0; S.msg = ''; } } return false; }
        if (inb(B2, x, y)) { if (!S.run) { S.used = false; S.hurt = false; S.msg = ''; } return false; }
        if (S.run) return false;
        var hit = kind === 'light' ? (Math.abs(x - lampX()) < 75 && y > 140 && y < 480) : (y > TR.y - 55 && y < TR.y + 55 && x > TR.x - 45 && x < TR.x + TR.w + 45);
        if (hit) { S.drag = true; if (kind !== 'light') setV(x); else S.dx = lampX() - x; return true; }
        return false;
      },
      move: function (x) { if (S.drag && !S.run) setV(kind === 'light' ? x + S.dx : x); },
      up: function () { S.drag = false; },
      step: function (dt) { S.t += dt; if (S.run) { S.m = Math.min(5, S.m + dt * 5 / DUR); if (S.m >= 5) done(); } },
      draw: function (c) {
        var i, x, y, lv = kind === 'light' ? S.v : 7;
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        box(c, 18, 24, 614, 528, 22, '#050608', '#6b7280', 5);
        box(c, 38, 44, 574, 488, 12, lg(c, 0, 44, 0, 532, [[0, '#2a2a22'], [1, '#15161a']]));
        T(c, '어둠상자 (속이 보이게 그렸어요)', 325, 82, 'rgba(255,255,255,.7)', 26, 'center', 700);
        var cx0 = 356, cw = 232, cy0 = 270, ch = 216;
        if (kind === 'temp') { /* 물중탕 수조 */
          var h = (S.v - 5) / 40;
          box(c, cx0 - 14, cy0 + 64, cw + 24, ch - 36, 16, 'rgba(' + Math.round(60 + 180 * h) + ',' + Math.round(150 - 40 * h) + ',' + Math.round(230 - 170 * h) + ',.42)', 'rgba(225,240,255,.8)', 4);
        }
        /* 빛줄기 */
        var lx = kind === 'light' ? lampX() : 200, ly = 300;
        c.save(); var g = c.createLinearGradient(lx, 0, cx0 + 40, 0); g.addColorStop(0, 'rgba(255,240,160,' + (.12 + .065 * lv) + ')'); g.addColorStop(1, 'rgba(255,240,160,' + (.02 + .03 * lv) + ')');
        c.fillStyle = g; c.beginPath(); c.moveTo(lx + 16, ly - 66); c.lineTo(cx0 + 30, ly - 30); c.lineTo(cx0 + 30, cy0 + ch - 10); c.lineTo(lx + 16, ly + 120); c.fill(); c.restore();
        /* LED 등 (옆에서 비춤) */
        box(c, lx - 30, ly - 90, 46, 240, 14, lg(c, lx - 30, 0, lx + 16, 0, [[0, '#59636f'], [.6, '#d5dbe2'], [1, '#8a929e']]), '#333b45', 2);
        for (i = 0; i < 7; i++) { c.fillStyle = '#fff6b0'; c.beginPath(); c.arc(lx + 16, ly - 66 + i * 32, 10, -1.57, 1.57); c.fill(); }
        box(c, lx - 14, ly + 150, 14, 50, 3, '#59636f'); box(c, lx - 42, ly + 196, 70, 14, 6, '#59636f');
        T(c, 'LED 등', lx - 6, ly - 108, '#fff', 26);
        if (kind === 'light' && !S.run) { c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(lx - 7, ly + 30, 28, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke(); T(c, '↔', lx - 7, ly + 40, '#000', 28); }
        /* 밀폐 용기와 잎 */
        box(c, cx0, cy0, cw, ch, 22, 'rgba(160,205,240,.10)', 'rgba(220,240,255,.85)', 4);
        var brown = S.hurt ? { a: '#b79a62', b: '#8a6a35', c: '#64481f', v: 'rgba(235,210,160,.5)' } : undefined;
        for (i = 0; i < 4; i++) leaf(c, cx0 + 16 + i * 40, cy0 + ch - 36 - (i % 2) * 36, 94, 68, -.75 + (i % 2) * .3, { shadow: true, col: brown });
        if (kind === 'co2') for (i = 0; i < S.v * 2; i++) co2mol(c, cx0 + 36 + (i % 5) * 42 + Math.sin(S.t + i * 2) * 5, cy0 + 34 + Math.floor(i / 5) * 30 + Math.cos(S.t * 1.3 + i) * 4, 6);
        box(c, cx0 - 8, cy0 - 20, cw + 16, 28, 10, 'rgba(120,175,230,.6)', '#dbe9f8', 3);
        box(c, cx0 + cw / 2 - 13, cy0 - 56, 26, 84, 7, lg(c, cx0 + cw / 2 - 13, 0, cx0 + cw / 2 + 13, 0, [[0, '#59636f'], [.5, '#cfd6de'], [1, '#4a535e']]));
        box(c, 366, 104, 230, 100, 14, '#10202e', '#7e93ad', 3);
        T(c, '산소 센서', 481, 138, '#cfe0ff', 26, 'center', 700);
        var now = 21 + (S.run || S.used ? CURVE[kind](S.lastv = S.run ? S.v : S.lastv) * S.m / 5 : 0);
        T(c, S.run || S.used ? now.toFixed(1) + ' %' : '— %', 481, 186, '#8effb4', 46, 'center', 900);
        if (kind === 'temp') { box(c, 601, 260, 10, 206, 5, '#e8eef5'); var th = 186 * (S.v - 5) / 40; box(c, 603, 458 - th, 6, th + 4, 3, '#ff5b4d'); c.fillStyle = '#ff5b4d'; c.beginPath(); c.arc(606, 472, 10, 0, TAU); c.fill(); }
        if (S.run) T(c, Math.floor(S.m) + '분…', 130, 130, '#ffd60a', 34);
        /* 조절 칸 */
        T(c, K.same, 325, 588, '#cfe8da', 27, 'center', 700, 600);
        if (kind === 'light') {
          T(c, '바꿈: 빛의 세기 ' + S.v, 325, 650, '#ffd60a', 38, 'center', 900);
          T(c, 'LED 등을 끌어 잎에 가까이·멀리', 325, 702, 'rgba(255,255,255,.7)', 27, 'center', 700);
        } else {
          box(c, TR.x, TR.y - 7, TR.w, 14, 7, '#33475f'); var f = (S.v - K.lo) / (K.hi - K.lo), hx = TR.x + TR.w * f;
          box(c, TR.x, TR.y - 7, Math.max(14, TR.w * f), 14, 7, kind === 'temp' ? '#ff7a5c' : '#9fb6d6');
          c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(hx, TR.y, 29, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 4; c.stroke(); T(c, '↔', hx, TR.y + 10, '#000', 30);
          T(c, '바꿈: ' + K.show(S.v), 325, 728, '#ffd60a', 36, 'center', 900);
        }
        /* 그래프 */
        var gx = 716, gy = 106, gw = 362, gh = 410;
        var X = function (v) { return gx + (v - (kind === 'temp' ? 0 : 0)) / (kind === 'temp' ? 48 : 10.6) * gw; }, Y = function (d) { return gy + gh - d / 1.4 * gh; };
        box(c, 646, 24, 462, 590, 22, 'rgba(255,255,255,.04)', 'rgba(255,255,255,.25)', 2);
        T(c, '5분 동안 늘어난 산소 (%)', 877, 68, '#cfe0ff', 27, 'center', 700, 430);
        [0, .4, .8, 1.2].forEach(function (d) { c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 2; c.beginPath(); c.moveTo(gx, Y(d)); c.lineTo(gx + gw, Y(d)); c.stroke(); T(c, '' + d, gx - 10, Y(d) + 9, 'rgba(255,255,255,.7)', 26, 'right', 600); });
        K.ticks.forEach(function (v) { c.strokeStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.moveTo(X(v), Y(0)); c.lineTo(X(v), Y(0) + 8); c.stroke(); T(c, '' + v, X(v), gy + gh + 36, 'rgba(255,255,255,.75)', 26, 'center', 600); });
        T(c, K.axis, gx + gw / 2, gy + gh + 76, '#cfe0ff', 27, 'center', 700);
        var ks = Object.keys(pts).map(Number).sort(function (a, b) { return a - b; });
        if (ks.length >= 4) { c.save(); c.strokeStyle = 'rgba(142,255,180,.7)'; c.lineWidth = 4; c.setLineDash([10, 8]); c.beginPath(); ks.forEach(function (v, j) { c[j ? 'lineTo' : 'moveTo'](X(v), Y(pts[v])); }); c.stroke(); c.restore(); }
        ks.forEach(function (v) { c.fillStyle = '#8effb4'; c.beginPath(); c.arc(X(v), Y(pts[v]), 10, 0, TAU); c.fill(); c.strokeStyle = '#08301a'; c.lineWidth = 3; c.stroke(); });
        if (!ks.length) T(c, '재면 점이 찍혀요', 897, 320, 'rgba(255,255,255,.55)', 30);
        btn(c, B1, S.run ? '재는 중…' : '5분 재기', !S.used, '#0a84ff', S.run || S.used);
        btn(c, B2, kind === 'temp' ? '환기·새 잎' : '환기하기', S.used && !S.run, '#1f7a44', S.run);
        if (S.msg) T(c, S.msg, 884, 746, '#ff9d8f', 28, 'center', 800, 460);
        else T(c, '수치는 예시 · 빠르게 보여요', 884, 746, 'rgba(255,255,255,.55)', 24, 'center', 600);
      }
    };
  }

  window.PL2 = { CURVE: CURVE, createLight: function () { return create('light'); }, createCdo: function () { return create('co2'); }, createTemp: function () { return create('temp'); } };
})();
