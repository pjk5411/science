/* 별과 우주 5차시 「태양계가 있는 우리은하」 · 은하 모형과 실험 (전역 SR5, 글씨·별 도구는 SR1)
   SR5.createTele   : 펼친 밤하늘에서 망원경을 끌어 놓고 [망원경으로 보기] — 뿌연 띠 속의 별 세기
   SR5.createGalaxy : 은하 모형을 끌어 기울이고 돌린 뒤 [모습 기록하기] — 위·옆에서 본 모습
   SR5.createHome   : 태양계 자리를 끌어 정하고 [밤하늘 보기] — 그 자리에서 보이는 띠를 실제 관측과 견주기
   과학 약속
   - 우리은하를 밖에서 찍은 사진은 없다. 모양은 관측을 바탕으로 그린 모형이고, 팔의 자세한 모양은 단순화했다.
   - 지름 약 30,000 pc(반지름 15 kpc), 태양계는 중심에서 약 8,500 pc 떨어진 나선팔에 있다(대략값). 중심에 있지 않다.
   - 별 약 2천억 개를 점 몇 천 개로 나타낸다. 망원경 속 별의 수는 예시다.
   - 티끌이 별빛을 가리는 것은 자리 실험에 넣지 않았다.
   - 버튼을 누르기 전에는 결과를 그리지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var P = window.SR1 || SR1, TAU = 6.283185, T = P.T, box = P.box, lg = P.lg, rg = P.rg, ln = P.line, disc = P.disc;
  function btn(c, b, label, on) { box(c, b.x, b.y, b.w, b.h, 18, on ? '#0a66c2' : '#27405c', '#cfe0ff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 12, '#fff', 34, 'center', 900, b.w - 20); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  var SUN = { x: 0, y: -8.5 }; /* kpc. 위에서 본 모습에서 중심의 아래쪽 */

  /* ---------- 은하 모형: [x, y, z(kpc), 색 번호, 크기] ---------- */
  var STARS = (function () {
    var q = P.rnd(2027), a = [], i, k;
    function gs() { return Math.sqrt(-2 * Math.log(q() + 1e-9)) * Math.cos(TAU * q()); }
    function add(x, y, z, col, s) { if (x * x + y * y <= 232) a.push([x, y, z, col, s]); }
    var BA = -63 * Math.PI / 180, cb = Math.cos(BA), sb = Math.sin(BA);
    /* 가운데 길쭉한 부분 */
    for (i = 0; i < 1500; i++) { var u = gs() * 1.9, v = gs() * .65, w = gs() * .75 * Math.exp(-u * u / 22); add(u * cb - v * sb, u * sb + v * cb, w, 0, q() < .06 ? 2.4 : 1.5); }
    /* 소용돌이 팔 넷 (막대 양끝에서 시작하는 두 팔은 진하게) */
    [[0, 1], [Math.PI, 1], [Math.PI / 2, .55], [-Math.PI / 2, .55]].forEach(function (arm) {
      var n = Math.round(1150 * arm[1]);
      for (i = 0; i < n; i++) { var t = Math.pow(q(), 1.15) * 5.6, r = 3.6 * Math.exp(.24 * t), th = BA + arm[0] + t, rr = r + gs() * .55, tt = th + gs() * .07; if (rr > 15) continue; add(rr * Math.cos(tt), rr * Math.sin(tt), gs() * .17, q() < .65 ? 1 : 2, q() < .05 ? 2.4 : 1.4); }
    });
    /* 태양계가 있는 작은 팔 조각 */
    for (i = 0; i < 260; i++) { var th2 = (-90 + (q() - .5) * 62) * Math.PI / 180, r2 = 8.5 + (th2 * 180 / Math.PI + 90) * .022 + gs() * .3; add(r2 * Math.cos(th2), r2 * Math.sin(th2), gs() * .15, 1, 1.4); }
    /* 팔 사이의 원반 */
    for (i = 0; i < 2600; i++) { k = q() * TAU; var r3 = -4.6 * Math.log(1 - q() * .96); add(r3 * Math.cos(k), r3 * Math.sin(k), gs() * .24, 2, 1.1); }
    return a;
  })();
  var CC = ['255,226,160', '190,214,255', '228,232,245'];

  /* (cx,cy)에 중심, s = px/kpc, tilt 0=위에서 · π/2=옆에서, rot = 원반을 돌린 각 */
  function galaxy(c, cx, cy, s, tilt, rot, a) {
    var cr = Math.cos(rot || 0), sr = Math.sin(rot || 0), ct = Math.cos(tilt || 0), st = Math.sin(tilt || 0), i, p, X, Y, sz = Math.max(.7, Math.min(1.5, s / 18));
    c.save(); c.globalAlpha = a == null ? 1 : a; c.globalCompositeOperation = 'lighter';
    var R = 15 * s; c.save(); c.translate(cx, cy); c.scale(1, Math.max(.07, ct)); c.fillStyle = rg(c, 0, 0, 0, R * 1.05, [[0, 'rgba(120,140,200,.28)'], [.6, 'rgba(100,130,200,.14)'], [1, 'rgba(100,130,200,0)']]); c.beginPath(); c.arc(0, 0, R * 1.05, 0, TAU); c.fill(); c.restore();
    var R2 = 4.6 * s; c.save(); c.translate(cx, cy); c.scale(1, Math.max(.45, ct)); c.fillStyle = rg(c, 0, 0, 0, R2, [[0, 'rgba(255,225,160,.5)'], [.45, 'rgba(255,210,140,.2)'], [1, 'rgba(255,210,140,0)']]); c.beginPath(); c.arc(0, 0, R2, 0, TAU); c.fill(); c.restore();
    for (i = 0; i < STARS.length; i++) {
      p = STARS[i]; X = p[0] * cr - p[1] * sr; Y = p[0] * sr + p[1] * cr;
      c.fillStyle = 'rgba(' + CC[p[3]] + ',' + (p[3] === 2 ? .38 : .72) + ')';
      var d = p[4] * sz; c.fillRect(cx + X * s - d / 2, cy - (Y * ct + p[2] * st) * s - d / 2, d, d);
    }
    c.restore();
  }
  var CACHE = {};
  /* 위에서 본 모습을 한 번만 그려 두고 다시 씀 */
  function top(c, cx, cy, s, a) {
    var k = 'top' + s, W = Math.ceil(32 * s), cv = CACHE[k];
    if (!cv) { cv = CACHE[k] = document.createElement('canvas'); cv.width = cv.height = W * 2; var g = cv.getContext('2d'); g.scale(2, 2); galaxy(g, W / 2, W / 2, s, 0, 0); }
    c.save(); c.globalAlpha = a == null ? 1 : a; c.drawImage(cv, cx - W / 2, cy - W / 2, W, W); c.restore();
  }
  /* 관측자(o)에서 본 하늘 한 바퀴. 가운데 = 은하 중심 쪽, 양 끝 = 반대쪽 */
  function band(o, x, y, w, h) {
    var k = 'band' + [o.x.toFixed(2), o.y.toFixed(2), w, h].join(':'), cv = CACHE[k];
    if (cv) return cv;
    cv = document.createElement('canvas'); cv.width = w * 2; cv.height = h * 2; var g = cv.getContext('2d'); g.scale(2, 2);
    g.fillStyle = '#050a16'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'lighter';
    var a0 = Math.hypot(o.x, o.y) < .3 ? Math.PI / 2 : Math.atan2(-o.y, -o.x), i, p, dx, dy, d, lon, lat, px, py, BIN = 48, sum = [], lat2 = [];
    for (i = 0; i < BIN; i++) { sum[i] = 0; lat2[i] = 0; }
    for (i = 0; i < STARS.length; i++) {
      p = STARS[i]; dx = p[0] - o.x; dy = p[1] - o.y; d = Math.hypot(dx, dy, p[2]); if (d < .35) continue;
      lon = Math.atan2(dy, dx) - a0; while (lon > Math.PI) lon -= TAU; while (lon < -Math.PI) lon += TAU;
      lat = Math.asin(Math.max(-1, Math.min(1, p[2] / d)));
      px = w / 2 - lon / TAU * w; py = h / 2 - lat * h * 1.25;
      var b = Math.floor((px / w) * BIN); b = Math.max(0, Math.min(BIN - 1, b));
      var wt = Math.min(2.4, 5 / (d + 1.2)); sum[b] += wt; lat2[b] += wt * Math.min(.3, lat * lat);
      g.fillStyle = 'rgba(' + CC[p[3]] + ',' + Math.min(.9, .25 + 1.6 / d) + ')'; g.fillRect(px - .8, py - .8, 1.6, 1.6);
    }
    for (i = 0; i < BIN; i++) {
      var s = (sum[(i + BIN - 2) % BIN] + sum[(i + BIN - 1) % BIN] * 2 + sum[i] * 2 + sum[(i + 1) % BIN] * 2 + sum[(i + 2) % BIN]) / 8, s2 = (lat2[(i + BIN - 1) % BIN] + lat2[i] * 2 + lat2[(i + 1) % BIN]) / 4;
      if (!s) continue;
      var th = Math.max(8, Math.min(h * .48, Math.sqrt(s2 / Math.max(1e-6, s)) * h * 2.1)), al = Math.min(.62, Math.pow(s / 520, .9)), mx = (i + .5) / BIN * w, rx = w / BIN * 1.7;
      g.save(); g.translate(mx, h / 2); g.scale(rx, th); g.fillStyle = rg(g, 0, 0, 0, 1, [[0, 'rgba(205,212,255,' + al + ')'], [1, 'rgba(205,212,255,0)']]); g.fillRect(-1, -1, 2, 2); g.restore();
    }
    return (CACHE[k] = cv);
  }

  /* ================= 실험 1: 망원경으로 뿌연 띠 보기 ================= */
  /* [이름, 펼친 하늘의 x, y, 예시 별의 수] */
  var SPOT = [
    { n: '겨울 밤 · 마차부자리 쪽', s: '겨울 밤', x: 170, y: 252, cnt: 90 },
    { n: '여름 밤 · 백조자리 쪽', s: '백조자리', x: 560, y: 252, cnt: 210 },
    { n: '여름 밤 · 궁수자리 쪽', s: '궁수자리', x: 940, y: 252, cnt: 420 },
    { n: '띠에서 먼 하늘', s: '띠에서 먼 곳', x: 370, y: 122, cnt: 14 }
  ];
  function pano() {
    if (CACHE.pano) return CACHE.pano;
    var W = 1120, H = 380, cv = document.createElement('canvas'); cv.width = W; cv.height = H; var c = cv.getContext('2d'), q = P.rnd(311), i;
    c.fillStyle = '#050a18'; c.fillRect(0, 0, W, H);
    function gs() { return Math.sqrt(-2 * Math.log(q() + 1e-9)) * Math.cos(TAU * q()); }
    function str(x) { return .22 + .78 * Math.pow(Math.max(0, Math.min(1, (x - 80) / 900)), 1.5); }
    for (i = 0; i < 900; i++) { var x = q() * W, k = str(x), y = 252 + gs() * (14 + 30 * k), r = 14 + q() * 36 * (.5 + k); c.fillStyle = rg(c, x, y, 1, r, [[0, 'rgba(188,196,240,' + (.02 + .07 * k) + ')'], [1, 'rgba(188,196,240,0)']]); c.fillRect(x - r, y - r, r * 2, r * 2); }
    for (i = 0; i < 4200; i++) { var x2 = q() * W, k2 = str(x2); if (q() > k2) continue; c.fillStyle = 'rgba(225,230,255,' + (.15 + q() * .4) + ')'; c.fillRect(x2, 252 + gs() * (16 + 28 * k2), 1.1, 1.1); }
    for (i = 0; i < 560; i++) { var x3 = 380 + q() * 740, y3 = 252 + 9 * Math.sin(x3 / 71) + 5 * Math.sin(x3 / 23) + gs() * 6, r3 = 3 + q() * q() * 16; c.save(); c.translate(x3, y3); c.rotate((q() - .5) * .9); c.scale(2.4, 1); c.fillStyle = rg(c, 0, 0, 0, r3, [[0, 'rgba(4,8,18,.3)'], [1, 'rgba(4,8,18,0)']]); c.fillRect(-r3, -r3, r3 * 2, r3 * 2); c.restore(); }
    for (i = 0; i < 260; i++) disc(c, q() * W, q() * H, q() > .97 ? 2.2 : 1, 'rgba(255,255,255,' + (.3 + q() * .5) + ')');
    return (CACHE.pano = cv);
  }
  function createTele() {
    var S, out = [], done = {}, BTN = { x: 832, y: 640, w: 270, h: 92 };
    function reset() { S = { x: 760, y: 100, drag: false, on: -1, shown: -1, t: 0 }; done = {}; }
    reset();
    function near() { for (var i = 0; i < SPOT.length; i++) if (Math.hypot(S.x - SPOT[i].x, S.y - SPOT[i].y) < 80) return i; return -1; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(BTN, x, y)) {
          if (S.on < 0) return false; S.shown = S.on; var v = SPOT[S.on];
          if (!done[S.on]) { done[S.on] = 1; out.push('<b style="color:#ffd60a">' + v.n + '</b> → 별 약 <b>' + v.cnt + '개</b> (예시)'); }
          return false;
        }
        if (y < 390) { S.drag = true; this.move(x, y); return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; S.x = Math.max(50, Math.min(1070, x)); S.y = Math.max(60, Math.min(340, y)); var o = near(); if (o !== S.on) S.shown = -1; S.on = o; },
      up: function () { if (!S.drag) return; S.drag = false; if (S.on >= 0) { S.x = SPOT[S.on].x; S.y = SPOT[S.on].y; } },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#05080f'; c.fillRect(0, 0, 1120, 760);
        c.drawImage(pano(), 0, 0);
        T(c, '맨눈으로 본 밤하늘을 펼쳐 놓은 그림', 20, 40, '#cfe0ff', 28, 'left', 900);
        SPOT.forEach(function (v, i) {
          var ly = v.y + (i === 3 ? 86 : 108);
          c.setLineDash([6, 8]); c.beginPath(); c.arc(v.x, v.y, 56, 0, TAU); c.strokeStyle = done[i] ? '#7cf29a' : 'rgba(190,210,255,.45)'; c.lineWidth = 3; c.stroke(); c.setLineDash([]);
          box(c, v.x - 90, ly - 30, 180, 40, 8, 'rgba(3,6,15,.82)'); T(c, (done[i] ? '✓ ' : '') + v.s, v.x, ly, done[i] ? '#7cf29a' : '#e8eefc', 26, 'center', 800, 170);
        });
        c.beginPath(); c.arc(S.x, S.y, 46, 0, TAU); c.strokeStyle = '#ffd60a'; c.lineWidth = 6; c.stroke();
        ln(c, S.x + 33, S.y + 33, S.x + 64, S.y + 64, '#ffd60a', 11);
        /* 망원경 속 */
        var ex = 250, ey = 568, R = 168;
        disc(c, ex, ey, R + 10, '#3a465c'); disc(c, ex, ey, R, '#03060f');
        T(c, '망원경 속', 480, 440, '#cfe0ff', 34, 'left', 900);
        if (S.shown >= 0) {
          var v = SPOT[S.shown], q = P.rnd(41 + S.shown * 7), i;
          c.save(); c.beginPath(); c.arc(ex, ey, R, 0, TAU); c.clip();
          for (i = 0; i < v.cnt; i++) { var a = q() * TAU, d = Math.sqrt(q()) * (R - 6), big = q() > .93; disc(c, ex + Math.cos(a) * d, ey + Math.sin(a) * d, big ? 3.6 : 1.3 + q() * 1.2, ['#fff', '#cfdcff', '#fff0d0'][i % 3]); }
          c.restore();
          T(c, v.n, 480, 500, '#ffd60a', 34, 'left', 900, 620);
          T(c, '별 약 ' + v.cnt + '개 (예시)', 480, 562, '#fff', 46, 'left', 900, 620);
        } else {
          T(c, '?', ex, ey + 34, 'rgba(255,255,255,.3)', 96, 'center', 900);
          T(c, S.on >= 0 ? '[망원경으로 보기]를 눌러요.' : '노란 망원경 원을 점선 자리에 끌어요.', 480, 500, '#cfe0ff', 32, 'left', 800, 620);
        }
        T(c, '별의 수는 예시예요.', 480, 700, 'rgba(255,255,255,.6)', 24, 'left', 700, 340);
        btn(c, BTN, '망원경으로 보기', S.on >= 0 && S.shown !== S.on);
      }
    };
  }

  /* ================= 실험 2: 은하 모형 돌려 보기 ================= */
  function createGalaxy() {
    var S, out = [], done = {}, BTN = { x: 832, y: 650, w: 270, h: 92 };
    function reset() { S = { tilt: .95, rot: 0, drag: null, t: 0 }; done = {}; }
    reset();
    function kind() { var d = S.tilt * 180 / Math.PI; return d <= 18 ? 0 : d >= 76 ? 2 : 1; }
    var NAME = ['위에서 본 모습', '비스듬히 본 모습', '옆에서 본 모습'];
    var SAY = ['가운데에 별이 길쭉하게 모여 있고, 둘레에 소용돌이 모양의 팔이 여러 개', '위에서 본 모습과 옆에서 본 모습의 중간', '납작하고, 가운데가 약간 볼록'];
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(BTN, x, y)) { var k = kind(); if (!done[k]) { done[k] = 1; out.push('<b style="color:#ffd60a">' + NAME[k] + '</b><br>' + SAY[k]); } return false; }
        if (y < 640) { S.drag = { x: x, y: y, tilt: S.tilt, rot: S.rot }; return true; }
        return false;
      },
      move: function (x, y) { var d = S.drag; if (!d) return; S.tilt = Math.max(0, Math.min(Math.PI / 2, d.tilt + (y - d.y) / 260)); if (Math.PI / 2 - S.tilt < .06) S.tilt = Math.PI / 2; if (S.tilt < .06) S.tilt = 0; S.rot = d.rot + (x - d.x) / 320; },
      up: function () { S.drag = null; },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.drawImage(P.sky(1120, 760, 73, false), 0, 0);
        galaxy(c, 560, 340, 31, S.tilt, S.rot);
        box(c, 16, 14, 520, 54, 12, 'rgba(3,6,15,.82)'); T(c, '우리은하 모형 (밖에서 찍은 사진이 아니에요)', 30, 50, '#cfe0ff', 26, 'left', 900, 490);
        var k = kind(); box(c, 800, 14, 304, 54, 12, 'rgba(3,6,15,.9)', '#ffd60a', 2); T(c, NAME[k], 952, 52, '#ffd60a', 30, 'center', 900, 284);
        box(c, 18, 650, 796, 92, 16, 'rgba(5,10,18,.94)', '#4d6488', 2);
        T(c, '모형을 위아래로 끌면 기울고, 옆으로 끌면 돌아요.', 416, 708, '#cfe0ff', 30, 'center', 800, 770);
        btn(c, BTN, '모습 기록하기', !done[k]);
      }
    };
  }

  /* ================= 실험 3: 태양계를 어디에 놓아야 할까 ================= */
  function createHome() {
    var S, out = [], done = {}, BTN = { x: 640, y: 306, w: 420, h: 84 };
    var CX = 280, CY = 234, U = 14;
    function reset() { S = { x: 9, y: 8, drag: false, shown: null, t: 0 }; done = {}; }
    reset();
    function judge(r) { return r < 2.5 ? 0 : r < 6.5 ? 1 : r <= 10.5 ? 2 : 3; }
    var WHERE = ['한가운데 근처', '가운데와 가장자리 사이(안쪽)', '한가운데에서 벗어난 곳', '가장자리 근처'];
    var SAY = ['띠가 어느 쪽이나 비슷해요 → 실제와 달라요', '가운데 쪽 볼록한 부분이 아주 크게 보여요 → 실제와 달라요', '한쪽은 넓고 밝고 반대쪽은 흐려요 → 실제와 비슷해요 ✓', '반대쪽에는 별이 거의 없어요 → 실제와 달라요'];
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(BTN, x, y)) {
          var r = Math.hypot(S.x, S.y), k = judge(r); S.shown = { x: S.x, y: S.y, k: k };
          if (!done[k]) { done[k] = 1; out.push('<b style="color:#ffd60a">' + WHERE[k] + '</b><br>' + SAY[k]); }
          return false;
        }
        if (x < 560 && y < 460) { S.drag = true; this.move(x, y); return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; var X = (x - CX) / U, Y = -(y - CY) / U, r = Math.hypot(X, Y); if (r > 14) { X *= 14 / r; Y *= 14 / r; } S.x = X; S.y = Y; S.shown = null; },
      up: function () { S.drag = false; },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#05080f'; c.fillRect(0, 0, 1120, 760);
        top(c, CX, CY, U);
        T(c, '위에서 본 모형', 18, 40, '#cfe0ff', 28, 'left', 900);
        disc(c, CX, CY, 6, '#ff9f1c'); if (Math.hypot(S.x, S.y) > 4) T(c, '중심', CX, CY - 16, '#fff', 24, 'center', 900);
        var px = CX + S.x * U, py = CY - S.y * U;
        c.beginPath(); c.arc(px, py, 22, 0, TAU); c.strokeStyle = '#ffd60a'; c.lineWidth = 5; c.stroke(); disc(c, px, py, 7, '#ffd60a');
        var lx = Math.max(72, Math.min(480, px)), ly = py > 400 ? py - 36 : py + 56; box(c, lx - 62, ly - 28, 124, 38, 8, 'rgba(3,6,15,.85)'); T(c, '태양계', lx, ly, '#ffd60a', 27, 'center', 900);
        T(c, '① 태양계를 끌어 놓아요.', 850, 90, '#fff', 34, 'center', 900, 500);
        T(c, '② 그 자리에서 본 밤하늘을', 850, 160, '#fff', 34, 'center', 900, 500);
        T(c, '확인해요.', 850, 208, '#fff', 34, 'center', 900, 500);
        btn(c, BTN, '밤하늘 보기', !S.shown);
        function strip(y, title, col, cv) {
          T(c, title, 18, y - 12, col, 28, 'left', 900, 1080);
          if (cv) c.drawImage(cv, 18, y, 1084, 104);
          else { box(c, 18, y, 1084, 104, 0, '#0b1322'); T(c, '?', 560, y + 76, 'rgba(255,255,255,.3)', 68, 'center', 900); }
          box(c, 18, y, 1084, 104, 6, null, col, 2);
        }
        strip(500, '실제로 관측한 띠 (간단히 나타냄)', '#9fd3ff', band(SUN, 0, 0, 542, 104));
        strip(646, '내가 놓은 자리에서 본 띠', '#ffd60a', S.shown ? band(S.shown, 0, 0, 542, 104) : null);
        T(c, '겨울 밤 쪽', 70, 596, '#cfe0ff', 22, 'center', 800); T(c, '여름 밤 쪽', 560, 596, '#cfe0ff', 22, 'center', 800); T(c, '겨울 밤 쪽', 1050, 596, '#cfe0ff', 22, 'center', 800);
      }
    };
  }

  window.SR5 = { createTele: createTele, createGalaxy: createGalaxy, createHome: createHome, galaxy: galaxy, top: top, band: band, pano: pano, SUN: SUN };
})();
