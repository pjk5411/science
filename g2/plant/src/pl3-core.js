/* 식물과 에너지 3차시 「식물의 호흡」 · 실험과 그림 (전역 PL3, 그림 도구는 PL1)
   과학 약속
   - 호흡은 살아 있는 모든 세포에서 낮에도 밤에도 일어난다. 「밤에만 호흡」처럼 보이게 하지 않는다.
   - 빛이 없는 곳의 식물은 산소를 쓰고 이산화 탄소를 내보낸다. 빈 용기·삶은 콩은 달라지지 않는다.
   - 석회수는 이산화 탄소를 만나면 뿌옇게 흐려진다.
   - 호흡으로 얻은 에너지의 일부는 열로 나간다. 싹 트는 콩을 담은 보온병은 낮과 밤 모두 따뜻해진다.
   - 수치·시간은 예시이며 빠르게 보여 준다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, P = window.PL1, T = P.T, box = P.box, lg = P.lg, leaf = P.leaf, rnd = P.rnd;
  function btn(c, b, label, on, col, px) { box(c, b.x, b.y, b.w, b.h, 18, on ? (col || '#0a84ff') : '#2a3340', on ? '#cfe0ff' : '#55606e', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 11, on ? '#fff' : '#8b95a3', px || 30, 'center', 800, b.w - 16); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function ell(c, x, y, rx, ry, a, fill) { c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function path(c, pts, col, w) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i + 3 < pts.length + 0.5; i += 4) c.quadraticCurveTo(pts[i], pts[i + 1], pts[i + 2], pts[i + 3]); c.stroke(); }

  /* ---------- 콩 : (x,y) 가운데, r 크기. sprout 0~1 싹 길이, boiled 삶은 콩 ---------- */
  function bean(c, x, y, r, a, sprout, boiled) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    if (sprout > 0) {
      var L = r * 2.3 * sprout;
      path(c, [-r * .7, r * .2, -r * 1.3, r * .5 + L * .3, -r * .9, r * .5 + L * .7], '#f3efd8', r * .28);
      path(c, [-r * .9, r * .5 + L * .7, -r * .6, r * .6 + L * .9, -r * .7, r * .7 + L], '#e6e0bd', r * .18);
    }
    var g = c.createRadialGradient(-r * .3, -r * .35, r * .1, 0, 0, r * 1.15);
    if (boiled) { g.addColorStop(0, '#e9d7a4'); g.addColorStop(1, '#b09256'); } else { g.addColorStop(0, '#fff0b0'); g.addColorStop(1, '#d6a93c'); }
    ell(c, 0, 0, r, r * .74, 0, g);
    c.strokeStyle = 'rgba(90,60,10,.55)'; c.lineWidth = Math.max(1, r * .07); c.beginPath(); c.ellipse(0, 0, r, r * .74, 0, 0, TAU); c.stroke();
    ell(c, -r * .25, r * .52, r * .26, r * .08, .25, 'rgba(110,75,25,.8)');
    if (boiled) { c.strokeStyle = 'rgba(100,70,30,.5)'; c.beginPath(); c.moveTo(-r * .3, -r * .5); c.quadraticCurveTo(0, -r * .1, r * .5, -r * .2); c.stroke(); }
    c.restore();
  }
  /* ---------- 뿌리 : (x,y) = 줄기와 만나는 곳, h 깊이 ---------- */
  function root(c, x, y, h, col) {
    var r = rnd(23), i; col = col || '#e8d9b4';
    path(c, [x, y, x - h * .04, y + h * .35, x + h * .02, y + h * .6, x + h * .07, y + h * .82, x, y + h], col, h * .055);
    for (i = 0; i < 9; i++) {
      var u = .08 + i * .095, s = i % 2 ? 1 : -1, sx = x + Math.sin(u * 5) * h * .02, sy = y + h * u, len = h * (.42 - u * .25), ex = sx + s * len * (.8 + r() * .3), ey = sy + len * (.45 + r() * .4);
      path(c, [sx, sy, sx + s * len * .6, sy + len * .05, ex, ey], col, h * .022 * (1 - u * .5));
      path(c, [sx + s * len * .45, sy + len * .14, sx + s * len * .5, sy + len * .4, sx + s * len * .42, sy + len * .62], col, h * .009);
    }
  }
  /* ---------- 꽃 (다섯 장 꽃잎) ---------- */
  function flower(c, x, y, r) {
    for (var i = 0; i < 5; i++) {
      c.save(); c.translate(x, y); c.rotate(i / 5 * TAU - .3);
      var g = c.createLinearGradient(0, 0, r, 0); g.addColorStop(0, '#ff6f9d'); g.addColorStop(1, '#ffd0de');
      c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(r * .3, -r * .62, r * 1.05, -r * .55, r, -r * .08); c.quadraticCurveTo(r * .86, 0, r, r * .08); c.bezierCurveTo(r * 1.05, r * .55, r * .3, r * .62, 0, 0); c.fill();
      c.strokeStyle = 'rgba(150,40,80,.35)'; c.lineWidth = 1.4; c.stroke(); c.restore();
    }
    ell(c, x, y, r * .26, r * .26, 0, '#ffcf3a'); for (i = 0; i < 8; i++) ell(c, x + Math.cos(i * .8) * r * .17, y + Math.sin(i * .8) * r * .17, r * .05, r * .05, 0, '#b97a10');
  }
  /* ---------- 방울토마토 ---------- */
  function tomato(c, x, y, r) {
    var g = c.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r * 1.1); g.addColorStop(0, '#ff9a7a'); g.addColorStop(.5, '#e8382a'); g.addColorStop(1, '#8f140f'); ell(c, x, y, r, r * .95, 0, g);
    ell(c, x - r * .38, y - r * .38, r * .18, r * .12, -.6, 'rgba(255,255,255,.6)');
    c.fillStyle = '#3f8f34'; for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + (i - 2) * .75; c.beginPath(); c.moveTo(x, y - r * .86); c.quadraticCurveTo(x + Math.cos(a) * r * .4, y - r * .9 + Math.sin(a) * r * .1, x + Math.cos(a) * r * .72, y - r * .7 + Math.abs(i - 2) * r * .1); c.quadraticCurveTo(x + Math.cos(a) * r * .25, y - r * .68, x, y - r * .86); c.fill(); }
    path(c, [x, y - r * .9, x + r * .02, y - r * 1.15, x + r * .22, y - r * 1.3], '#4d8a36', r * .14);
  }
  /* ---------- 줄기 토막 ---------- */
  function stalk(c, x, y, h) {
    path(c, [x - h * .08, y + h * .5, x + h * .08, y, x - h * .02, y - h * .5], '#5f9a3c', h * .14);
    path(c, [x - h * .1, y + h * .45, x + h * .04, y, x - h * .05, y - h * .45], 'rgba(220,245,160,.55)', h * .03);
    path(c, [x + h * .01, y - h * .05, x + h * .18, y - h * .14, x + h * .24, y - h * .28], '#5f9a3c', h * .06);
    ell(c, x - h * .02, y - h * .5, h * .07, h * .03, -.1, '#cfe8a0');
  }
  /* ---------- 온전한 식물 : (x,y) = 흙 표면의 줄기, k 크기(1 = 키 320) ---------- */
  function plant(c, x, y, k, t) {
    c.save(); c.translate(x, y); c.scale(k, k);
    root(c, 0, -4, 150);
    var sw = Math.sin((t || 0) * .9) * 4;
    path(c, [0, 0, -12, -110, 4 + sw * .5, -200, 14 + sw, -270, 2 + sw, -320], '#5f9a3c', 13);
    [[-3, -74, -2.75, 112], [0, -104, -.42, 120], [-1, -165, -2.55, 104], [5, -205, -.62, 100]].forEach(function (a) { leaf(c, a[0], a[1], a[3], a[3] * .62, a[2], { shadow: true }); });
    path(c, [6 + sw * .6, -238, 60, -262, 92 + sw, -250], '#5f9a3c', 6); tomato(c, 98 + sw, -218, 25);
    path(c, [10 + sw, -262, -30, -292, -62 + sw, -296], '#5f9a3c', 6); flower(c, -74 + sw, -300, 34);
    flower(c, 2 + sw, -332, 42);
    c.restore();
  }
  function soilBg(c, x, y, w, h) { c.fillStyle = lg(c, 0, y, 0, y + h, [[0, '#6a4a30'], [1, '#33231a']]); c.fillRect(x, y, w, h); var r = rnd(41), i; for (i = 0; i < w * h / 1400; i++) ell(c, x + r() * w, y + r() * h, 2 + r() * 5, 2 + r() * 3, r() * 3, r() > .5 ? 'rgba(150,115,80,.5)' : 'rgba(25,15,8,.45)'); }
  /* 보온병 */
  function thermos(c, x, y, w, h) {
    box(c, x - w / 2, y, w, h, 34, lg(c, x - w / 2, 0, x + w / 2, 0, [[0, '#4d5866'], [.28, '#e3e9ef'], [.55, '#99a3b0'], [1, '#3d4650']]), '#2b323c', 3);
    box(c, x - w * .33, y + 34, w * .66, h - 58, 24, '#111a25', '#cfd8e2', 4);
    box(c, x - w * .36, y - 16, w * .72, 30, 9, '#2d3540', '#8d98a6', 2);
  }

  /* ================= 실험 1: 어둠상자 속 산소와 이산화 탄소 ================= */
  function createDark() {
    var S, out = [], seen = {}, DUR = 7;
    var B1 = { x: 646, y: 628, w: 146, h: 74 }, B2 = { x: 804, y: 628, w: 146, h: 74 }, B3 = { x: 962, y: 628, w: 146, h: 74 };
    var G1 = { x: 748, y: 92, w: 300, h: 180 }, G2 = { x: 748, y: 388, w: 300, h: 180 };
    function home(i) { return { x: 40 + i * 140, y: 672 }; }
    function reset() { S = { lv: [0, 1, 2, 3].map(function (i) { var h = home(i); return { x: h.x, y: h.y, in: false }; }), drag: null, run: false, done: false, shown: false, m: 0, n: 0, pred: null, pd: false, msg: '', t: 0 }; }
    reset();
    function count() { return S.lv.filter(function (l) { return l.in; }).length; }
    function amt(m) { return 20 * S.n * (1 - Math.exp(-m / 16)) / (1 - Math.exp(-10 / 16)); }
    function sg(v) { v = Math.round(v); return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v); }
    function who() { return S.n ? '시금칫잎 ' + S.n + '장' : '빈 용기'; }
    function graph(c, g, title, col, show, upto, sign) {
      var X = function (m) { return g.x + m / 10 * g.w; }, Y = function (v) { return g.y + g.h / 2 - v / 100 * (g.h / 2); };
      box(c, 646, g.y - 68, 462, 290, 20, 'rgba(255,255,255,.04)', 'rgba(255,255,255,.25)', 2);
      T(c, title, 877, g.y - 30, col, 28, 'center', 800, 430);
      [100, 0, -100].forEach(function (v) { c.strokeStyle = v ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.45)'; c.lineWidth = 2; c.beginPath(); c.moveTo(g.x, Y(v)); c.lineTo(g.x + g.w, Y(v)); c.stroke(); T(c, v > 0 ? '+100' : v < 0 ? '−100' : '처음', g.x - 10, Y(v) + 9, 'rgba(255,255,255,.75)', 24, 'right', 700, 84); });
      T(c, '0분', g.x + 4, g.y + g.h + 32, 'rgba(255,255,255,.7)', 23, 'left', 600); T(c, '10분', g.x + g.w, g.y + g.h + 30, 'rgba(255,255,255,.7)', 23, 'center', 600);
      if (show) { c.strokeStyle = col; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); for (var i = 0; i <= 40; i++) { var m = upto * i / 40; c[i ? 'lineTo' : 'moveTo'](X(m), Y(sign * amt(m))); } c.stroke(); ell(c, X(upto), Y(sign * amt(upto)), 9, 9, 0, col); }
      return { X: X, Y: Y };
    }
    return {
      reset: function () { seen = {}; reset(); },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(B1, x, y)) { if (!S.run) { if (S.done) S.msg = '다시 재려면 [환기]를 눌러요'; else { S.n = count(); S.run = true; S.m = 0; S.msg = ''; } } return false; }
        if (inb(B2, x, y)) { if (!S.done) S.msg = '먼저 [10분 재기]를 눌러요'; else if (S.pred === null) S.msg = '아래 그래프의 손잡이로 예상해요'; else if (!S.shown) { S.shown = true; seen[S.n ? 'leaf' : 'empty'] = 1; S.msg = ''; out.push('<b>' + who() + '</b> · 이산화 탄소 ' + sg(amt(10)) + ' ppm (내 예상 ' + sg(S.pred) + ')'); } return false; }
        if (inb(B3, x, y)) { if (!S.run) { S.done = false; S.shown = false; S.pred = null; S.m = 0; S.msg = ''; } return false; }
        if (S.run) return false;
        if (S.done && !S.shown && x > G2.x + G2.w - 90 && x < G2.x + G2.w + 56 && y > G2.y - 30 && y < G2.y + G2.h + 30) { S.pd = true; this.move(x, y); return true; }
        for (var i = 3; i >= 0; i--) { var l = S.lv[i]; if (Math.hypot(x - l.x - 46, y - l.y + 6) < 66) { if (S.done) { S.msg = '잎을 바꾸려면 [환기]를 눌러요'; return false; } S.drag = { l: l, dx: l.x - x, dy: l.y - y }; l.in = false; return true; } }
        return false;
      },
      move: function (x, y) {
        if (S.pd) { S.pred = Math.max(-100, Math.min(100, Math.round((G2.y + G2.h / 2 - y) / (G2.h / 2) * 10) * 10)); S.msg = ''; return; }
        var d = S.drag; if (d) { d.l.x = Math.max(20, Math.min(520, x + d.dx)); d.l.y = Math.max(60, Math.min(720, y + d.dy)); }
      },
      up: function () {
        S.pd = false; var d = S.drag; if (!d) return; S.drag = null; var l = d.l, i = S.lv.indexOf(l);
        if (l.x + 46 > 60 && l.x + 46 < 570 && l.y > 200 && l.y < 570) { l.in = true; l.x = 118 + i * 96; l.y = 488 - (i % 2) * 40; }
        else { var h = home(i); l.x = h.x; l.y = h.y; }
      },
      step: function (dt) { S.t += dt; if (S.run) { S.m = Math.min(10, S.m + dt * 10 / DUR); if (S.m >= 10) { S.run = false; S.done = true; out.push('<b>' + who() + '</b> · 어둠 속 10분 · 산소 ' + sg(-amt(10)) + ' ppm'); } } },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        box(c, 18, 24, 610, 574, 22, '#050608', '#6b7280', 5);
        box(c, 38, 44, 570, 534, 12, lg(c, 0, 44, 0, 578, [[0, '#171b23'], [1, '#0a0c10']]));
        T(c, '어둠상자 (속이 보이게 그렸어요)', 323, 90, 'rgba(255,255,255,.75)', 27, 'center', 700);
        var on = S.run || S.done, o2 = on ? sg(-amt(S.m)) : '—', co = S.shown ? sg(amt(10)) : '—';
        [[190, '산소 센서', o2, '#ff9d8f'], [456, '이산화 탄소 센서', co, '#cfe0ff']].forEach(function (s) { box(c, s[0] - 122, 114, 244, 112, 14, '#10202e', '#7e93ad', 3); T(c, s[1], s[0], 150, '#cfe0ff', 25, 'center', 700, 226); T(c, s[2] + (s[2] === '—' ? '' : ' ppm'), s[0], 206, s[3], 42, 'center', 900, 226); box(c, s[0] - 8, 226, 16, 56, 6, '#8a929e'); });
        box(c, 76, 272, 494, 292, 26, 'rgba(160,205,240,.10)', 'rgba(220,240,255,.85)', 4);
        box(c, 66, 256, 514, 26, 10, 'rgba(120,175,230,.6)', '#dbe9f8', 3);
        S.lv.forEach(function (l) { leaf(c, l.x, l.y + 34, 112, 76, -.6, { shadow: true }); });
        if (!count() && !S.drag) T(c, '잎을 여기에 (비워 두면 빈 용기)', 323, 430, 'rgba(255,255,255,.5)', 28, 'center', 700, 460);
        if (S.run) T(c, Math.floor(S.m) + '분…', 140, 330, '#ffd60a', 36);
        T(c, '아래의 잎을 끌어 넣어요', 323, 742, 'rgba(255,255,255,.65)', 24, 'center', 700);
        graph(c, G1, '산소 (처음보다, ppm)', '#ff9d8f', on, S.m, -1);
        var g = graph(c, G2, '이산화 탄소 (처음보다, ppm)', '#cfe0ff', S.shown, 10, 1);
        if (S.done) {
          if (S.pred !== null) { c.save(); c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.setLineDash([10, 8]); c.beginPath(); c.moveTo(g.X(0), g.Y(0)); c.lineTo(g.X(10), g.Y(S.pred)); c.stroke(); c.restore(); }
          if (!S.shown) { var hy = g.Y(S.pred || 0); ell(c, g.X(10), hy, 26, 26, 0, '#ffd60a'); c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.arc(g.X(10), hy, 26, 0, TAU); c.stroke(); T(c, '↕', g.X(10), hy + 11, '#000', 30); T(c, S.pred === null ? '끌어서 예상해요' : '내 예상 ' + sg(S.pred), 866, G2.y + 26, '#ffd60a', 28, 'center', 800, 240); }
        }
        btn(c, B1, S.run ? '재는 중' : '10분 재기', !S.done && !S.run, '#0a84ff', 28);
        btn(c, B2, '확인', S.done && !S.shown && S.pred !== null, '#a86a00', 28);
        btn(c, B3, '환기', S.done && !S.run, '#1f7a44', 28);
        T(c, S.msg || '수치는 예시 · 빠르게 보여요', 877, 742, S.msg ? '#ffb4a8' : 'rgba(255,255,255,.55)', S.msg ? 26 : 23, 'center', 800, 460);
      }
    };
  }

  /* ================= 실험 2: 식물의 여러 부분과 석회수 ================= */
  var ITEM = [
    { id: 'leaf', n: '잎', live: true }, { id: 'root', n: '뿌리', live: true }, { id: 'stem', n: '줄기', live: true }, { id: 'flower', n: '꽃', live: true },
    { id: 'fruit', n: '열매', live: true }, { id: 'sprout', n: '싹 트는 콩', live: true }, { id: 'boiled', n: '삶은 콩', live: false }];
  function icon(c, id, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k);
    if (id === 'leaf') { leaf(c, -48, 26, 80, 56, -.6, { shadow: true }); leaf(c, -12, 34, 62, 44, -.9, { shadow: true }); }
    else if (id === 'root') { path(c, [0, -46, 3, -40, 0, -36], '#6f9a44', 12); root(c, 0, -38, 74); }
    else if (id === 'stem') stalk(c, -4, 0, 86);
    else if (id === 'flower') flower(c, 0, 0, 42);
    else if (id === 'fruit') { tomato(c, -18, 10, 27); tomato(c, 24, 14, 22); }
    else if (id === 'sprout') { bean(c, -22, -6, 22, -.2, .7); bean(c, 18, -16, 21, .3, .5); bean(c, 16, 18, 22, -.5, .6); }
    else { bean(c, -24, 8, 22, -.3, 0, true); bean(c, 20, 6, 22, .4, 0, true); bean(c, -2, -20, 21, .1, 0, true); }
    c.restore();
  }
  function createParts() {
    var S, out = [], seen = {};
    var B1 = { x: 884, y: 160, w: 224, h: 84 }, B2 = { x: 884, y: 262, w: 224, h: 84 }, B3 = { x: 884, y: 364, w: 224, h: 84 };
    function home(i) { return { x: 88 + i * 157, y: 652 }; }
    function reset() { S = { in: null, drag: null, stage: 0, p: 0, msg: '', t: 0 }; }
    reset();
    return {
      reset: function () { seen = {}; reset(); },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(B1, x, y)) { if (S.stage === 0) { S.stage = 1; S.p = 0; S.msg = ''; } return false; }
        if (inb(B2, x, y)) { if (S.stage === 2) { S.stage = 3; S.p = 0; S.msg = ''; } else if (S.stage === 0) S.msg = '먼저 [3시간 두기]를 눌러요'; return false; }
        if (inb(B3, x, y)) { if (S.stage === 2 || S.stage === 4 || S.stage === 0) { S.in = null; S.stage = 0; S.msg = ''; } return false; }
        if (y > 590) for (var i = 0; i < ITEM.length; i++) if (Math.abs(x - home(i).x) < 74) { if (S.stage !== 0) { S.msg = '다른 것은 [새 봉지]를 누른 뒤에'; return false; } S.drag = { it: ITEM[i], x: x, y: y }; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () { var d = S.drag; if (!d) return; S.drag = null; if (d.x < 560 && d.y > 80 && d.y < 580) { S.in = d.it; S.msg = ''; } },
      step: function (dt) {
        S.t += dt;
        if (S.stage === 1) { S.p += dt / 2.2; if (S.p >= 1) S.stage = 2; }
        else if (S.stage === 3) { S.p += dt / 3; if (S.p >= 1) { S.stage = 4; var it = S.in, nm = it ? it.n : '빈 봉지'; if (it) seen[it.id] = 1; out.push('<b>' + nm + '</b> · 석회수 ' + (it && it.live ? '<b style="color:#ffd60a">뿌옇게 흐려짐</b>' : '맑음(그대로)')); } }
      },
      draw: function (c) {
        var cloudy = S.in && S.in.live, f = S.stage === 3 ? S.p : S.stage === 4 ? 1 : 0;
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        box(c, 18, 24, 540, 550, 22, lg(c, 0, 24, 0, 574, [[0, '#171b23'], [1, '#0a0c10']]), '#6b7280', 5);
        T(c, '빛이 없는 곳', 288, 78, 'rgba(255,255,255,.75)', 30, 'center', 700);
        /* 비닐봉지 */
        var sq = S.stage === 3 ? 26 * S.p : S.stage === 4 ? 26 : 0;
        c.fillStyle = 'rgba(190,220,255,.11)'; c.strokeStyle = 'rgba(220,240,255,.8)'; c.lineWidth = 4;
        c.beginPath(); c.moveTo(264, 150); c.bezierCurveTo(230, 180, 90 + sq, 200, 92 + sq, 330); c.bezierCurveTo(74 + sq, 440, 100 + sq, 516, 200, 520); c.quadraticCurveTo(290, 540, 380, 518); c.bezierCurveTo(480 - sq, 510, 502 - sq, 430, 484 - sq, 330); c.bezierCurveTo(486 - sq, 200, 346, 180, 312, 150); c.closePath(); c.fill(); c.stroke();
        /* 봉지 입구와 관 */
        box(c, 258, 126, 60, 34, 8, '#59636f', '#cfd6de', 2);
        c.strokeStyle = 'rgba(200,225,250,.75)'; c.lineWidth = 12; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(288, 126); c.lineTo(288, 108); c.lineTo(712, 108); c.lineTo(712, 486); c.stroke();
        var open = S.stage >= 3; box(c, 596, 90, 30, 36, 7, open ? '#1f7a44' : '#a63a32', '#fff', 2); T(c, open ? '열림' : '닫힘', 611, 76, '#cfe0ff', 24);
        if (S.stage === 3) for (var i = 0; i < 9; i++) { var u = (S.t * .9 + i / 9) % 1, ax = u < .65 ? 288 + u / .65 * 424 : 712, ay = u < .65 ? 108 : 108 + (u - .65) / .35 * 378; ell(c, ax, ay, 4, 4, 0, '#fff'); }
        if (S.in) icon(c, S.in.id, 288, 380, 2.1);
        else T(c, '여기에 끌어 넣어요', 288, 360, 'rgba(255,255,255,.5)', 30, 'center', 700);
        T(c, S.in ? S.in.n : '(빈 봉지)', 288, 560, '#ffd60a', 30);
        /* 석회수 비커 */
        var bx = 610, by = 300, bw = 204, bh = 220;
        c.fillStyle = 'rgba(180,215,250,.14)'; c.fillRect(bx, by + 40, bw, bh - 40);
        if (cloudy && f > .15) { c.fillStyle = 'rgba(240,240,232,' + Math.min(.92, (f - .15) * 1.2) + ')'; c.fillRect(bx, by + 40, bw, bh - 40); }
        c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(bx - 8, by); c.lineTo(bx, by + 10); c.lineTo(bx, by + bh); c.lineTo(bx + bw, by + bh); c.lineTo(bx + bw, by); c.stroke();
        c.strokeStyle = 'rgba(70,90,120,.9)'; c.lineWidth = 6; c.beginPath(); c.moveTo(712, by + 30); c.lineTo(712, by + 186); c.stroke();
        if (S.stage === 3) for (var j = 0; j < 8; j++) { var v = (S.t * 1.4 + j / 8) % 1; c.strokeStyle = '#6f86a6'; c.lineWidth = 3; c.beginPath(); c.arc(712 + Math.sin(j * 7 + v * 6) * 18, by + 188 - v * 140, 6 + v * 5, 0, TAU); c.stroke(); }
        T(c, '석회수', 712, by + bh + 36, '#fff', 30);
        if (S.stage === 4) { box(c, 588, 180, 250, 74, 14, '#10202e', cloudy ? '#ffd60a' : '#9fb6d6', 3); T(c, cloudy ? '뿌옇게 흐려짐' : '맑음 (그대로)', 713, 228, cloudy ? '#ffd60a' : '#cfe0ff', 30, 'center', 900, 232); }
        if (S.stage === 1) { box(c, 160, 196, 256, 66, 14, 'rgba(8,12,20,.92)', '#ffd60a', 2); T(c, (3 * S.p).toFixed(0) + '시간 지남…', 288, 240, '#ffd60a', 32); }
        if (S.stage === 2) T(c, '3시간 지났어요', 288, 236, '#ffd60a', 30);
        btn(c, B1, '3시간 두기', S.stage === 0, '#0a84ff', 30);
        btn(c, B2, '석회수에 통과', S.stage === 2, '#a86a00', 28);
        btn(c, B3, '새 봉지', S.stage === 2 || S.stage === 4, '#1f7a44', 30);
        ITEM.forEach(function (it, i) { var h = home(i); box(c, h.x - 73, 596, 146, 156, 16, 'rgba(255,255,255,.07)', seen[it.id] ? '#7cf29a' : 'rgba(255,255,255,.25)', 2); icon(c, it.id, h.x, h.y, .95); T(c, it.n + (seen[it.id] ? ' ✓' : ''), h.x, 738, '#fff', 25, 'center', 800, 138); });
        if (S.drag) icon(c, S.drag.it.id, S.drag.x, S.drag.y, 1.5);
        if (S.msg) { box(c, 590, 530, 500, 52, 14, 'rgba(10,14,20,.94)', '#ff9d8f', 2); T(c, S.msg, 840, 566, '#ffb4a8', 26, 'center', 800, 470); }
      }
    };
  }

  /* ================= 실험 3: 콩을 담은 두 보온병 ================= */
  var WHEN = ['낮 12시', '낮 3시', '저녁 6시', '밤 9시', '밤 12시', '새벽 3시', '아침 6시', '아침 9시', '다음 날 낮 12시'];
  function liveT(k) { return 20 + 2.8 * (1 - Math.exp(-k * 3 / 8)); }
  function createHeat() {
    var S, out = [], pts = {}, TR = { x: 70, y: 684, w: 520 }, B1 = { x: 668, y: 628, w: 420, h: 78 };
    var POT = [{ x: 190, n: '가' }, { x: 440, n: '나' }];
    function home(i) { return { x: 190 + i * 250, y: 564 }; }
    function reset() { S = { k: 0, drag: null, td: false, put: [null, null], shown: null, msg: '', t: 0 }; }
    reset();
    var NAME = { live: '싹 트는 콩', boiled: '삶은 콩' };
    function inPot(id) { return S.put.indexOf(id); }
    function beans(c, x, y, id, k) { var i; for (i = 0; i < 9; i++) bean(c, x + ((i % 3) - 1) * 30 * k + (i % 2) * 6, y - Math.floor(i / 3) * 24 * k, 17 * k, (i % 5 - 2) * .35, id === 'live' ? .4 + (i % 3) * .12 : 0, id === 'boiled'); }
    return {
      reset: function () { pts = {}; reset(); },
      info: function () { return { n: Object.keys(pts).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(B1, x, y)) {
          if (inPot('live') < 0 || inPot('boiled') < 0) { S.msg = '두 가지 콩을 보온병에 하나씩 넣어요'; return false; }
          S.shown = S.k; S.msg = ''; if (!pts[S.k]) { pts[S.k] = 1; var a = inPot('live'); out.push('<b>' + WHEN[S.k] + '</b> · ' + [0, 1].map(function (i) { return POT[i].n + '(' + NAME[S.put[i]] + ') ' + (i === a ? liveT(S.k) : 20).toFixed(1) + ' ℃'; }).join(' · ')); }
          return false;
        }
        if (y > TR.y - 40 && y < TR.y + 46 && x > TR.x - 40 && x < TR.x + TR.w + 40) { S.td = true; this.move(x, y); return true; }
        var ids = ['live', 'boiled'];
        for (var i = 0; i < 2; i++) {
          var at = inPot(ids[i]), h = at < 0 ? home(i) : { x: POT[at].x, y: 430 };
          if (Math.abs(x - h.x) < 80 && Math.abs(y - h.y + 20) < 74) { if (Object.keys(pts).length) { S.msg = '콩을 바꾸려면 [처음으로]를 눌러요'; return false; } if (at >= 0) S.put[at] = null; S.drag = { id: ids[i], x: x, y: y }; return true; }
        }
        return false;
      },
      move: function (x, y) {
        if (S.td) { var k = Math.max(0, Math.min(8, Math.round((x - TR.x) / TR.w * 8))); if (k !== S.k) { S.k = k; S.shown = null; } return; }
        if (S.drag) { S.drag.x = x; S.drag.y = y; }
      },
      up: function () {
        S.td = false; var d = S.drag; if (!d) return; S.drag = null;
        for (var i = 0; i < 2; i++) if (Math.abs(d.x - POT[i].x) < 115 && d.y > 150 && d.y < 520) { S.put[i] = d.id; var o = 1 - i; if (S.put[o] === d.id) S.put[o] = null; S.msg = ''; }
      },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        var h = 12 + S.k * 3, hh = h % 24, night = hh >= 19 || hh < 6, dusk = hh === 18 || hh === 6;
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        box(c, 18, 24, 610, 596, 22, lg(c, 0, 24, 0, 620, night ? [[0, '#0d1430'], [1, '#1b2440']] : dusk ? [[0, '#4a3f6e'], [1, '#c07a56']] : [[0, '#3f7fb8'], [1, '#9cc4dd']]), '#6b7280', 3);
        if (night) { ell(c, 560, 90, 30, 30, 0, '#f2efd5'); ell(c, 548, 82, 27, 27, 0, '#0f1634'); for (var s = 0; s < 14; s++) ell(c, 50 + ((Math.abs(Math.sin(s*12.9898+4.1)*43758.5453)%1)*450), 50 + ((Math.abs(Math.sin(s*78.233+1.3)*24634.6345)%1)*90), 2.5, 2.5, 0, '#fff'); }
        else P.sun(c, 560, 90, 26, S.t);
        box(c, 40, 50, 300, 62, 14, 'rgba(8,12,20,.85)'); T(c, WHEN[S.k], 190, 92, '#ffd60a', 34, 'center', 900, 280);
        box(c, 18, 512, 610, 108, 0, '#4a3b2c');
        POT.forEach(function (p, i) {
          thermos(c, p.x, 250, 200, 256);
          if (S.put[i]) beans(c, p.x, 462, S.put[i], 1.05);
          box(c, p.x - 36, 132, 72, 48, 10, 'rgba(8,12,20,.85)'); T(c, p.n, p.x, 168, '#fff', 34);
          /* 온도계 */
          var val = S.shown !== null && S.put[i] ? (S.put[i] === 'live' ? liveT(S.shown) : 20) : null;
          box(c, p.x - 7, 192, 14, 200, 7, '#eef3f8', '#59636f', 2);
          if (val !== null) { var th = (val - 17) / 8 * 180; box(c, p.x - 4, 386 - th, 8, th + 6, 4, '#ff5b4d'); }
          ell(c, p.x, 398, 14, 14, 0, val !== null ? '#ff5b4d' : '#c3ccd6');
          box(c, p.x + 14, 196, 96, 50, 10, '#10202e', '#7e93ad', 2); T(c, val !== null ? val.toFixed(1) : '? ', p.x + 62, 231, '#8effb4', 32, 'center', 900, 86);
        });
        ['live', 'boiled'].forEach(function (id, i) { if (inPot(id) < 0 && !(S.drag && S.drag.id === id)) { var p = home(i); beans(c, p.x, p.y + 4, id, .9); } var at = inPot(id), x = at < 0 ? home(i).x : POT[at].x; if (at >= 0 || !(S.drag && S.drag.id === id)) { box(c, x - 92, 578, 184, 38, 10, 'rgba(8,12,20,.9)'); T(c, NAME[id], x, 606, '#fff', 25, 'center', 800, 172); } });
        if (S.drag) beans(c, S.drag.x, S.drag.y + 20, S.drag.id, 1);
        /* 때 손잡이 */
        box(c, TR.x, TR.y - 7, TR.w, 14, 7, '#33475f');
        for (var k = 0; k <= 8; k++) box(c, TR.x + TR.w * k / 8 - 2, TR.y - 12, 4, 24, 2, '#8a9ab2');
        var hx = TR.x + TR.w * S.k / 8; ell(c, hx, TR.y, 28, 28, 0, '#ffd60a'); c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.arc(hx, TR.y, 28, 0, TAU); c.stroke(); T(c, '↔', hx, TR.y + 10, '#000', 30);
        T(c, '낮 12시', TR.x, 742, '#fff', 24, 'center', 700); T(c, '밤 12시', TR.x + TR.w / 2, 742, '#fff', 24, 'center', 700); T(c, '다음 날 낮', TR.x + TR.w - 14, 742, '#fff', 24, 'center', 700);
        /* 그래프 */
        var gx = 736, gy = 110, gw = 330, gh = 420, X = function (k) { return gx + k / 8 * gw; }, Y = function (v) { return gy + gh - (v - 19) / 5 * gh; };
        box(c, 646, 24, 462, 590, 22, 'rgba(255,255,255,.04)', 'rgba(255,255,255,.25)', 2);
        T(c, '잰 온도 (℃)', 877, 70, '#cfe0ff', 30);
        if (S.k >= 0) { box(c, X(3), gy, X(6) - X(3), gh, 0, 'rgba(90,110,190,.22)'); T(c, '밤', (X(3) + X(6)) / 2, gy + 30, '#b9c6ff', 26); }
        [19, 20, 21, 22, 23, 24].forEach(function (v) { c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 2; c.beginPath(); c.moveTo(gx, Y(v)); c.lineTo(gx + gw, Y(v)); c.stroke(); T(c, '' + v, gx - 12, Y(v) + 9, 'rgba(255,255,255,.7)', 25, 'right', 600); });
        T(c, '낮', X(0) + 12, gy + gh + 36, 'rgba(255,255,255,.75)', 25); T(c, '밤', X(4), gy + gh + 36, 'rgba(255,255,255,.75)', 25); T(c, '낮', X(8), gy + gh + 36, 'rgba(255,255,255,.75)', 25);
        var ks = Object.keys(pts).map(Number).sort(function (a, b) { return a - b; });
        ks.forEach(function (k) { box(c, X(k) - 9, Y(20) - 9, 18, 18, 3, '#cfd6e2'); ell(c, X(k), Y(liveT(k)), 11, 11, 0, '#ffb03a'); });
        if (!ks.length) T(c, '재면 점이 찍혀요', 901, 250, 'rgba(255,255,255,.55)', 29);
        else { T(c, '● 싹 트는 콩', 790, 600, '#ffb03a', 25); T(c, '■ 삶은 콩', 980, 600, '#cfd6e2', 25); }
        btn(c, B1, '온도 재기', inPot('live') >= 0 && inPot('boiled') >= 0, '#0a84ff', 34);
        T(c, S.msg || '온도는 예시 · 시간은 빠르게', 877, 742, S.msg ? '#ffb4a8' : 'rgba(255,255,255,.55)', S.msg ? 26 : 23, 'center', 800, 460);
      }
    };
  }

  window.PL3 = { bean: bean, root: root, flower: flower, tomato: tomato, stalk: stalk, plant: plant, soilBg: soilBg, thermos: thermos, createDark: createDark, createParts: createParts, createHeat: createHeat };
})();
