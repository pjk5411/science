/* 별과 우주 2차시 「별의 밝기와 거리」 · 실험 (전역 SR2, 그림 도구는 SR1)
   SR2.createMeter  : 빛 센서를 광원에서 20~100 cm 로 끌어 놓고 재기
   SR2.createSpread : 막을 1·2·3칸 거리로 끌어 놓고 비추기 (같은 빛이 비추는 칸 수)
   SR2.createStars  : 별 나의 거리와 내는 빛의 양을 바꿔 눈에 보이는 밝기 견주기
   과학 약속
   - 작은 광원, 어두운 방, 중간에 빛을 막거나 흡수하는 것이 없는 모형. 같은 넓이가 받는 빛 = 내는 빛 ÷ (거리×거리).
   - 거리가 멀어져도 광원이 내는 빛의 양은 그대로다 (점 36개는 어느 거리에서나 36개).
   - 「재기」「비추기」「관측하기」를 누르기 전에는 결과를 그리지 않는다.
   - 센서 값은 예시. 별 그림의 번짐 크기는 밝기를 나타내는 과장이고 별의 실제 크기가 아니다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var P = window.SR1 || SR1, TAU = 6.283185, T = P.T, box = P.box, lg = P.lg, rg = P.rg, ln = P.line, disc = P.disc;
  function btn(c, b, label, on) { box(c, b.x, b.y, b.w, b.h, 18, on ? '#0a66c2' : '#27405c', '#cfe0ff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 12, '#fff', 34, 'center', 900, b.w - 20); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  var FR = { 1: '1', 2: '1/4', 3: '1/9', 4: '1/16', 5: '1/25' };

  /* 손전등 모양 광원 (오른쪽을 향함, 렌즈 = x) */
  function lamp(c, x, y) {
    box(c, x - 104, y - 22, 66, 44, 9, lg(c, 0, y - 22, 0, y + 22, [[0, '#8b97a8'], [.45, '#4b566a'], [1, '#1c2330']]), '#c7d0dc', 2);
    c.beginPath(); c.moveTo(x - 40, y - 24); c.lineTo(x - 6, y - 40); c.lineTo(x - 6, y + 40); c.lineTo(x - 40, y + 24); c.closePath();
    c.fillStyle = lg(c, 0, y - 40, 0, y + 40, [[0, '#aab5c6'], [.45, '#5a667c'], [1, '#222a39']]); c.fill(); c.strokeStyle = '#c7d0dc'; c.lineWidth = 2; c.stroke();
    for (var i = 0; i < 4; i++) ln(c, x - 92 + i * 12, y - 17, x - 92 + i * 12, y + 17, 'rgba(0,0,0,.35)', 3);
    c.fillStyle = rg(c, x, y, 2, 52, [[0, 'rgba(255,246,200,.95)'], [.3, 'rgba(255,225,130,.4)'], [1, 'rgba(255,225,130,0)']]); c.fillRect(x - 56, y - 56, 112, 112);
    c.beginPath(); c.ellipse(x - 4, y, 8, 39, 0, 0, TAU); c.fillStyle = '#fff3c4'; c.fill();
  }

  /* ================= 실험 1: 거리에 따른 빛의 세기 재기 ================= */
  function createMeter() {
    var S, out = [], done = {}, rec = {};
    var X0 = 150, PX = 8.5, LY = 200, BTN = { x: 880, y: 16, w: 222, h: 84 }, I0 = 900;
    function reset() { S = { d: 20, drag: false, read: null, t: 0 }; rec = {}; }
    reset();
    function sx() { return X0 + S.d * PX; }
    function lux(d) { return Math.round(I0 * 400 / (d * d)); }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(BTN, x, y)) {
          var v = lux(S.d), k = S.d / 20; S.read = v; done[S.d] = 1; rec[S.d] = v;
          out.push('<b style="color:#ffd60a">거리 ' + S.d + ' cm</b> → <b>' + v + ' lx</b>' + (S.d === 20 ? ' (기준)' : rec[20] ? ' (20 cm 때의 <b>' + FR[k] + '</b>)' : ' <span style="opacity:.75">(20 cm도 재면 비교할 수 있어요)</span>'));
          return false;
        }
        if (Math.abs(x - sx()) < 70 && y > 100 && y < 330) { S.drag = true; return true; }
        return false;
      },
      move: function (x) { if (!S.drag) return; var d = Math.max(20, Math.min(100, Math.round((x - X0) / PX / 20) * 20)); if (d !== S.d) { S.d = d; S.read = null; } },
      up: function () { S.drag = false; },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#080d16'; c.fillRect(0, 0, 1120, 760);
        T(c, '어두운 방 · 옆에서 본 모습', 24, 56, '#cfe0ff', 30, 'left', 900);
        /* 책상 */
        box(c, 20, 262, 1080, 110, 10, lg(c, 0, 262, 0, 372, [[0, '#6d4a2c'], [.12, '#8a6038'], [1, '#3d2716']]));
        ln(c, 22, 265, 1098, 265, '#c89a66', 3);
        var x = sx(), q = P.rnd(12), i; for (i = 0; i < 24; i++) { var wx = 30 + q() * 1000, wy = 280 + q() * 80; ln(c, wx, wy, wx + 40 + q() * 90, wy + (q() - .5) * 4, 'rgba(30,16,6,.35)', 2); }
        /* 빛: 일정하게 옅은 원뿔 (세기 정보는 담지 않음) */
        c.beginPath(); c.moveTo(X0, LY - 36); c.lineTo(x - 14, LY - 64); c.lineTo(x - 14, LY + 64); c.lineTo(X0, LY + 36); c.closePath(); c.fillStyle = 'rgba(255,235,160,.09)'; c.fill();
        lamp(c, X0, LY);
        box(c, X0 - 84, LY + 22, 22, 52, 3, '#2b3342'); box(c, X0 - 108, LY + 68, 70, 12, 4, '#3b4558');
        /* 줄자 */
        box(c, X0 - 12, 318, 100 * PX + 40, 46, 6, '#f2d24a');
        for (i = 0; i <= 100; i += 5) { var mx = X0 + i * PX; ln(c, mx, 320, mx, i % 20 ? (i % 10 ? 327 : 332) : 338, '#3a2d05', i % 20 ? 2 : 4); if (i % 20 === 0) T(c, String(i), mx, 362, '#2a2003', 26, 'center', 900); }
        T(c, 'cm', X0 + 100 * PX + 60, 350, '#ffe9a8', 28, 'center', 900);
        /* 빛 센서 */
        box(c, x - 30, LY + 58, 60, 14, 4, '#39455c'); box(c, x - 6, LY + 34, 12, 30, 3, '#4b566a'); box(c, x - 34, LY + 70, 68, 10, 4, '#202837');
        box(c, x - 14, LY - 44, 40, 88, 10, lg(c, x - 14, 0, x + 26, 0, [[0, '#2f3a4e'], [1, '#141a26']]), '#c7d0dc', 2.5);
        c.beginPath(); c.ellipse(x - 14, LY, 10, 24, 0, 0, TAU); c.fillStyle = '#f4f7fb'; c.fill(); c.strokeStyle = '#8a96a8'; c.lineWidth = 2; c.stroke();
        ln(c, x, LY + 92, x, 316, 'rgba(255,255,255,.55)', 2, [5, 6]);
        T(c, '센서 ' + S.d + ' cm', Math.min(1000, x + 6), LY - 58, '#fff', 32, 'center', 900);
        btn(c, BTN, '재기', S.read === null);
        /* 센서 화면 */
        box(c, 24, 392, 316, 352, 18, '#0f1a2b', '#4d6488', 3);
        T(c, '센서가 받는 빛', 182, 446, '#cfe0ff', 32, 'center', 800);
        T(c, S.read === null ? '– – –' : String(S.read), 182, 560, S.read === null ? '#56657e' : '#ffd60a', 92, 'center', 900, 290);
        T(c, 'lx (럭스)', 182, 620, '#cfe0ff', 34, 'center', 800);
        T(c, '값은 예시예요', 182, 716, 'rgba(255,255,255,.55)', 26, 'center', 700);
        /* 그래프: 잰 점만 */
        box(c, 356, 392, 744, 352, 18, '#0f1a2b', '#4d6488', 3);
        var GX = 456, GY = 690, W = 600, H = 232;
        T(c, '빛의 세기(lx)', 376, 434, '#cfe0ff', 28, 'left', 900); T(c, '가로: 거리(cm)', 1084, 434, '#cfe0ff', 26, 'right', 800);
        ln(c, GX, GY, GX + W + 20, GY, '#8aa4c8', 4); ln(c, GX, GY, GX, 450, '#8aa4c8', 4);
        [20, 40, 60, 80, 100].forEach(function (d) { var gx = GX + d / 100 * W; ln(c, gx, GY, gx, GY + 8, '#8aa4c8', 3); T(c, String(d), gx, GY + 40, '#fff', 28); });
        [0, 300, 600, 900].forEach(function (v) { var gy = GY - v / 900 * H; ln(c, GX - 8, gy, GX + W, gy, v ? 'rgba(138,164,200,.22)' : '#8aa4c8', 2); T(c, String(v), GX - 14, gy + 9, '#fff', 26, 'right'); });
        var keys = Object.keys(rec).map(Number).sort(function (a, b) { return a - b; });
        keys.forEach(function (d) { var gx = GX + d / 100 * W, gy = GY - rec[d] / 900 * H; disc(c, gx, gy, 12, '#ffd60a'); T(c, String(rec[d]), gx + 18, gy - 12, '#ffd60a', 30, 'left', 900); });
        if (!keys.length) T(c, '잰 값이 점으로 찍혀요', 756, 578, 'rgba(255,255,255,.5)', 34, 'center', 800);
      }
    };
  }

  /* 비스듬히 본 막(광원을 향한 정사각형): 가운데 (x,y), 한 변 = n칸 */
  var CH = 74, DX = 40, DY = 24;
  function quad(x, y, n, u, v) { /* u: 깊이 방향 0~n, v: 위→아래 0~n */ var a = u / n - .5, b = v / n - .5; return [x + a * n * DX, y + b * n * CH - a * n * DY]; }
  function path(c, pts) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); }
  function litScreen(c, x, y, n, lit) {
    var i, j, k = Math.round(6 / n);
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) {
      path(c, [quad(x, y, n, i, j), quad(x, y, n, i + 1, j), quad(x, y, n, i + 1, j + 1), quad(x, y, n, i, j + 1)]);
      c.fillStyle = 'rgba(255,214,90,' + (lit ? .85 / (n * n) + .1 : 0) + ')'; c.fill(); c.strokeStyle = 'rgba(255,240,190,.9)'; c.lineWidth = 2.5; c.stroke();
      for (var a = 0; a < k; a++) for (var b = 0; b < k; b++) { var p = quad(x, y, n, i + (a + .5) / k, j + (b + .5) / k); disc(c, p[0], p[1], 4, '#fff6cf'); }
    }
  }

  /* ================= 실험 2: 빛이 비추는 넓이 ================= */
  function createSpread() {
    var S, out = [], done = {};
    var SX = 92, SY = 250, U = 222, BTN = { x: 880, y: 16, w: 222, h: 84 };
    function reset() { S = { d: 1, drag: false, on: false, t: 0 }; done = {}; }
    var all = {};
    reset();
    function px(d) { return SX + d * U; }
    return {
      reset: function () { reset(); },
      info: function () { return { n: Object.keys(all).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(BTN, x, y)) {
          S.on = true; done[S.d] = 1; all[S.d] = 1; var n = S.d * S.d;
          out.push('<b style="color:#ffd60a">거리 ' + S.d + '칸</b> → 비추는 칸 <b>' + n + '개</b> · 한 칸의 점 <b>' + 36 / n + '개</b>');
          return false;
        }
        if (Math.abs(x - px(S.d)) < 90 && y > 90 && y < 420) { S.drag = true; return true; }
        return false;
      },
      move: function (x) { if (!S.drag) return; var d = Math.max(1, Math.min(3, Math.round((x - SX) / U))); if (d !== S.d) { S.d = d; S.on = false; } },
      up: function () { S.drag = false; },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#080d16'; c.fillRect(0, 0, 1120, 760);
        T(c, '어두운 방에서 작은 광원 비추기', 24, 56, '#cfe0ff', 30, 'left', 900);
        var x = px(S.d), n = S.d, i;
        ln(c, 30, 438, 800, 438, '#6d5a40', 6);
        for (i = 1; i <= 3; i++) { ln(c, px(i), 432, px(i), 452, '#cfe0ff', 4); T(c, i + '칸', px(i), 488, i === S.d ? '#ffd60a' : '#cfe0ff', 32, 'center', 900); }
        ln(c, SX, 432, SX, 452, '#cfe0ff', 4); T(c, '광원', SX, 488, '#ffe9a8', 30, 'center', 900);
        if (S.on) {
          var cs = [quad(x, SY, n, 0, 0), quad(x, SY, n, n, 0), quad(x, SY, n, n, n), quad(x, SY, n, 0, n)];
          path(c, [[SX, SY], cs[0], cs[1]]); c.fillStyle = 'rgba(255,225,130,.08)'; c.fill();
          path(c, [[SX, SY], cs[3], cs[2]]); c.fill();
          cs.forEach(function (p) { ln(c, SX, SY, p[0], p[1], 'rgba(255,228,140,.75)', 2.5); });
          litScreen(c, x, SY, n, true);
        } else {
          /* 막은 늘 같은 크기의 판 (결과를 미리 알 수 없게) */
          var W2 = 62, H2 = 118;
          path(c, [[x - W2, SY - H2 + 38], [x + W2, SY - H2 - 38], [x + W2, SY + H2 - 38], [x - W2, SY + H2 + 38]]); c.fillStyle = '#d7dee9'; c.fill(); c.strokeStyle = '#8a96a8'; c.lineWidth = 3; c.stroke();
          T(c, '흰 판', x, SY + 12, '#33405a', 32, 'center', 900);
        }
        box(c, x - 6, 390, 12, 46, 3, '#4b566a');
        disc(c, SX, SY, 46, rg(c, SX, SY, 1, 46, [[0, 'rgba(255,250,215,1)'], [.25, 'rgba(255,220,110,.6)'], [1, 'rgba(255,220,110,0)']])); disc(c, SX, SY, 9, '#fff');
        box(c, SX - 6, SY + 16, 12, 170, 4, '#39455c'); box(c, SX - 40, 424, 80, 14, 4, '#39455c');
        btn(c, BTN, '비추기', !S.on);
        /* 정면에서 본 칸 */
        box(c, 830, 116, 272, 372, 18, '#0f1a2b', '#4d6488', 3);
        T(c, '정면에서 보면', 966, 164, '#cfe0ff', 32, 'center', 900);
        if (S.on) {
          var s = 76, ox = 966 - n * s / 2, oy = 300 - n * s / 2, a, b, k = Math.round(6 / n);
          for (a = 0; a < n; a++) for (b = 0; b < n; b++) { c.fillStyle = 'rgba(255,214,90,' + (.85 / (n * n) + .1) + ')'; c.fillRect(ox + a * s, oy + b * s, s, s); c.strokeStyle = '#ffefbe'; c.lineWidth = 3; c.strokeRect(ox + a * s, oy + b * s, s, s);
            for (var u = 0; u < k; u++) for (var v = 0; v < k; v++) disc(c, ox + a * s + (u + .5) * s / k, oy + b * s + (v + .5) * s / k, 4.5, '#fff6cf'); }
          T(c, n * n + '칸', 966, 464, '#ffd60a', 40, 'center', 900);
        } else T(c, '?', 966, 340, 'rgba(255,255,255,.3)', 110, 'center', 900);
        /* 비교 */
        box(c, 24, 510, 1078, 234, 18, '#0f1a2b', '#4d6488', 3);
        [1, 2, 3].forEach(function (d, j) {
          var cx = 204 + j * 358; T(c, '거리 ' + d + '칸', cx, 552, '#fff', 32, 'center', 900);
          if (done[d]) {
            var s = 40, ox = cx - d * s / 2, oy = 566 + (120 - d * s) / 2, a, b;
            for (a = 0; a < d; a++) for (b = 0; b < d; b++) { c.fillStyle = 'rgba(255,214,90,' + (.85 / (d * d) + .1) + ')'; c.fillRect(ox + a * s, oy + b * s, s, s); c.strokeStyle = '#ffefbe'; c.lineWidth = 2; c.strokeRect(ox + a * s, oy + b * s, s, s); }
            T(c, d * d + '칸 · 한 칸 점 ' + 36 / (d * d) + '개', cx, 726, '#ffd60a', 30, 'center', 800, 330);
          } else T(c, '아직 안 비췄어요', cx, 640, 'rgba(255,255,255,.45)', 30, 'center', 800);
        });
      }
    };
  }

  /* 별 모양 번짐: b = 눈에 보이는 밝기(기준 1) */
  function glow(c, x, y, b, t, max) {
    var r = 7 + 8 * Math.sqrt(b), R = Math.min(max || 84, r * 4.2);
    c.fillStyle = rg(c, x, y, 0, R, [[0, 'rgba(255,255,255,' + Math.min(.95, .35 + .4 * Math.sqrt(b)) + ')'], [.22, 'rgba(190,210,255,' + Math.min(.55, .12 + .2 * Math.sqrt(b)) + ')'], [1, 'rgba(190,210,255,0)']]); c.fillRect(x - R, y - R, R * 2, R * 2);
    var q = max ? Math.min(r, max / 6) : Math.min(r, 14);
    P.star(c, x, y, q * (1 + .03 * Math.sin((t || 0) * 3)), '#ffffff', Math.min(1, .45 + .55 * Math.sqrt(b)));
    if (r > q) disc(c, x, y, max ? Math.min(r * .7, max * .4) : r, 'rgba(255,255,255,.95)');
  }
  function ratio(L, d) { var n = L, m = d * d, a = n, b = m; while (b) { var t = a % b; a = b; b = t; } n /= a; m /= a; return n === m ? 'A와 똑같아요' : m === 1 ? 'A의 ' + n + '배' : 'A의 ' + n + '/' + m; }

  /* ================= 실험 3: 두 별의 밝기 ================= */
  function createStars() {
    var S, out = [], got = { far: 0, same: 0, dim: 0 };
    var OX = 118, U = 236, YA = 156, YB = 268, BTN = { x: 872, y: 352, w: 230, h: 84 }, LS = [1, 4, 9];
    function lb(i) { return { x: 300 + i * 172, y: 358, w: 156, h: 72 }; }
    function reset() { S = { d: 1, L: 1, drag: false, seen: false, t: 0 }; }
    reset();
    function px(d) { return OX + d * U; }
    return {
      reset: reset,
      info: function () { return { n: got.far + got.same + got.dim }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 0; i < 3; i++) if (inb(lb(i), x, y)) { if (S.L !== LS[i]) { S.L = LS[i]; S.seen = false; } return false; }
        if (inb(BTN, x, y)) {
          if (S.seen) return false; S.seen = true; var b = S.L / (S.d * S.d);
          if (S.L === 1 && S.d > 1) got.far = 1; if (S.L > 1 && S.L === S.d * S.d) got.same = 1; if (S.L > 1 && b < 1) got.dim = 1;
          out.push('<b style="color:#ffd60a">별 B</b> 빛 ' + S.L + '배 · 거리 ' + S.d + '칸 → 눈에는 <b>' + ratio(S.L, S.d) + '</b>');
          return false;
        }
        if (Math.abs(x - px(S.d)) < 70 && Math.abs(y - YB) < 60) { S.drag = true; return true; }
        return false;
      },
      move: function (x) { if (!S.drag) return; var d = Math.max(1, Math.min(4, Math.round((x - OX) / U))); if (d !== S.d) { S.d = d; S.seen = false; } },
      up: function () { S.drag = false; },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.drawImage(P.sky(1120, 760, 23, false), 0, 0);
        box(c, 12, 12, 1096, 436, 18, 'rgba(8,16,32,.82)', '#4d6488', 2);
        T(c, '위에서 본 배치', 30, 58, '#cfe0ff', 30, 'left', 900);
        var i;
        for (i = 1; i <= 4; i++) { ln(c, px(i), 96, px(i), 316, 'rgba(190,210,255,.2)', 2, [5, 8]); T(c, i + '칸', px(i), 86, '#cfe0ff', 30, 'center', 800); }
        ln(c, OX, YA, px(1), YA, 'rgba(255,214,10,.5)', 2.5, [8, 8]); ln(c, OX, YB, px(S.d), YB, 'rgba(159,211,255,.6)', 2.5, [8, 8]);
        P.camera(c, OX, (YA + YB) / 2 + 6, 1.05, null, '#7cf29a'); T(c, '보는 곳', OX, 292, '#cfe0ff', 28, 'center', 900);
        [[px(1), YA, 'A', '빛 1배 (기준)', '#ffd60a'], [px(S.d), YB, 'B', '빛 ' + S.L + '배', '#9fd3ff']].forEach(function (s) {
          disc(c, s[0], s[1], 26, rg(c, s[0] - 7, s[1] - 7, 2, 28, [[0, '#ffffff'], [.6, '#ffe9a8'], [1, '#f0b64a']]));
          T(c, s[2], s[0], s[1] + 12, '#14203a', 34, 'center', 900);
          T(c, s[3], s[0] + (s[0] > 900 ? -44 : 44), s[1] + 11, s[4], 30, s[0] > 900 ? 'right' : 'left', 900);
        });
        c.setLineDash([7, 8]); c.beginPath(); c.arc(px(S.d), YB, 38 + 2 * Math.sin(S.t * 4), 0, TAU); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2.5; c.stroke(); c.setLineDash([]);
        T(c, 'B가 내는 빛', 284, 406, '#fff', 30, 'right', 900);
        LS.forEach(function (L, i) { var b = lb(i), on = S.L === L; box(c, b.x, b.y, b.w, b.h, 16, on ? '#ffd60a' : '#26344c', on ? '#fff' : '#8aa4c8', 3); T(c, L + '배', b.x + b.w / 2, b.y + 48, on ? '#000' : '#fff', 34, 'center', 900); });
        btn(c, BTN, '관측하기', !S.seen);
        /* 눈에 보이는 모습 */
        box(c, 12, 460, 724, 288, 18, 'rgba(2,5,12,.9)', '#4d6488', 2);
        T(c, '눈에 보이는 모습', 30, 504, '#cfe0ff', 30, 'left', 900);
        if (S.seen) { glow(c, 214, 612, 1, S.t); glow(c, 534, 612, S.L / (S.d * S.d), S.t); }
        else { T(c, '?', 214, 640, 'rgba(255,255,255,.3)', 96, 'center', 900); T(c, '?', 534, 640, 'rgba(255,255,255,.3)', 96, 'center', 900); }
        T(c, '별 A', 214, 730, '#ffd60a', 32, 'center', 900); T(c, S.seen ? '별 B · ' + ratio(S.L, S.d) : '별 B', 534, 730, '#9fd3ff', 32, 'center', 900, 380);
        /* 도전 과제 */
        box(c, 748, 460, 360, 288, 18, 'rgba(8,16,32,.9)', '#4d6488', 2);
        T(c, '찾아보기', 768, 504, '#cfe0ff', 30, 'left', 900);
        [[got.far, '빛은 A와 같은데', '다르게 보이게'], [got.same, '빛은 더 많이 내는데', 'A와 똑같게'], [got.dim, '빛은 더 많이 내는데', '더 어둡게']].forEach(function (m, i) {
          var y = 548 + i * 70; box(c, 764, y - 22, 40, 40, 10, m[0] ? '#1f7a44' : '#1b2740', m[0] ? '#7cf29a' : '#8aa4c8', 3); if (m[0]) T(c, '✓', 784, y + 10, '#fff', 30, 'center', 900);
          T(c, m[1], 818, y - 2, '#fff', 26, 'left', 800, 280); T(c, m[2], 818, y + 30, '#ffe9a8', 26, 'left', 800, 280);
        });
        T(c, '번짐 크기는 밝기를 나타낸 것', 724, 504, 'rgba(255,255,255,.55)', 22, 'right', 700);
      }
    };
  }

  window.SR2 = { createMeter: createMeter, createSpread: createSpread, createStars: createStars, litScreen: litScreen, quad: quad, lamp: lamp, glow: glow };
})();
