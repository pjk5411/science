/* 운동과 에너지 6차시 「중력이 한 일과 운동 에너지」 · 실험 (전역 MV6, 그림 도구는 mv1-core.js 의 MV1)
   MV6.createHit  : 수레를 당겼다 놓아 책 사이에 끼운 자를 밀기 (운동하는 물체는 일을 할 수 있음)
   MV6.createGate : 공을 자유 낙하 시키고 속력 측정기로 속력 재기 (중력이 한 일 · 운동 에너지)
   과학 약속
   - 수레와 바닥의 마찰은 없고, 자와 책 사이의 마찰력은 일정하다. 자가 밀려 들어간 거리 = 운동 에너지 ÷ 마찰력 (자의 질량은 무시).
   - 자유 낙하: 정지 상태에서 놓고 공기 저항은 없다. 속력 = √(2 × 9.8 × 낙하 거리). 9.8 × 질량 × 거리 = ½ × 질량 × 속력².
   - 속력과 계산값은 공이 측정기를 지난 뒤에만 보인다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var M = window.MV1, T = M.T, box = M.box, lg = M.lg, disc = M.disc, ln = M.ln, head = M.head, TAU = 6.283185, G = 9.8;
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function btn(c, b, s, fill, on, px) { box(c, b.x, b.y, b.w, b.h, 16, fill, on ? '#ffd60a' : '#8ea6c4', on ? 4 : 2); T(c, s, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', px || 32, 'center', 900, b.w - 16); }
  function arr(c, x1, y1, x2, y2, col, w, dash) {
    var L = Math.hypot(x2 - x1, y2 - y1); if (L < 4) return;
    var a = Math.atan2(y2 - y1, x2 - x1), h = Math.min(L * .42, Math.max(14, w * 2.3));
    ln(c, x1, y1, x2 - Math.cos(a) * h * .8, y2 - Math.sin(a) * h * .8, col, w, dash); head(c, x2, y2, a, h * 1.1, col);
  }
  function f2(v) { return String(Math.round(v * 100) / 100); }

  /* ---------- 수레: x = 앞쪽(오른쪽) 끝, y = 바닥. m = 질량(kg) ---------- */
  function cart(c, x, y, m, d) {
    c.save(); c.translate(x, y);
    box(c, -150, -66, 150, 40, 8, lg(c, 0, -66, 0, -26, [[0, '#7fd0ff'], [1, '#1668ad']]), '#0b3f6b', 3);
    for (var i = 0; i < m; i++) { box(c, -128 + i * 58, -106, 50, 40, 6, lg(c, -128 + i * 58, 0, -78 + i * 58, 0, [[0, '#8b95a8'], [.35, '#e2e8f2'], [1, '#4b5464']]), '#272d38', 3); T(c, '1kg', -103 + i * 58, -79, '#10151f', 20, 'center', 900); }
    [-118, -32].forEach(function (wx) { disc(c, wx, -20, 20, '#191c22'); disc(c, wx, -20, 8, '#c9d2de'); c.save(); c.translate(wx, -20); c.rotate((d || 0) / 20); ln(c, -14, 0, 14, 0, '#8b95a8', 3); ln(c, 0, -14, 0, 14, '#8b95a8', 3); c.restore(); });
    c.restore();
  }
  /* ---------- 책 더미와 그 사이에 끼운 자: tip = 자의 왼쪽 끝, y = 자의 가운데 높이, gy = 바닥 ---------- */
  function ruler(c, tip, y, len) {
    box(c, tip, y - 12, len, 24, 4, lg(c, 0, y - 12, 0, y + 12, [[0, '#ffe58a'], [1, '#d9a514']]), '#7a5a00', 2);
    for (var i = 8; i < len - 6; i += 12) ln(c, tip + i, y - 12, tip + i, y - (((i - 8) / 12) % 5 ? 4 : 2), '#4a3600', 2);
  }
  function books(c, x, y, gy) {
    var w = 230, cols = [['#8f2f4a', '#c4496a'], ['#1d5a48', '#2f8f72'], ['#2f3f8a', '#4f66c4']];
    var yy = y + 13, i = 0;
    while (yy < gy - 1) { var hh = Math.min(30, gy - yy); box(c, x + (i % 2) * 8, yy, w, hh, 5, lg(c, 0, yy, 0, yy + hh, [[0, cols[i % 3][1]], [1, cols[i % 3][0]]]), '#14182a', 2); yy += hh; i++; }
    yy = y - 13;
    for (i = 0; i < 3; i++) { box(c, x + (i % 2) * 10, yy - 34, w - 6, 34, 5, lg(c, 0, yy - 34, 0, yy, [[0, cols[(i + 1) % 3][1]], [1, cols[(i + 1) % 3][0]]]), '#14182a', 2); box(c, x + (i % 2) * 10 + 6, yy - 8, w - 20, 5, 2, '#f2ead8'); yy -= 34; }
  }

  /* ================= 실험 1: 수레가 자를 밀기 ================= */
  function createHit() {
    var GY = 500, RY = GY - 46, TIP = 470, BX = 660, REST = 400, F = 2.4, SP = [{ v: .3, n: '느리게', px: 60 }, { v: .45, n: '중간', px: 130 }, { v: .6, n: '빠르게', px: 200 }];
    var SEL = [{ x: 40, y: 626, w: 250, h: 108, v: 1 }, { x: 306, y: 626, w: 250, h: 108, v: 2 }], GO = { x: 760, y: 626, w: 320, h: 108 };
    var S, out = [], seen = {}, marks = [];
    function reset(m) { S = { m: m || (S && S.m) || 1, x: REST, pull: 0, phase: 0, k: -1, tip: TIP, v: 0, d: 0, drag: null, roll: 0, note: '' }; }
    reset(1);
    function kOf(p) { if (p < 30) return -1; var b = 0; for (var i = 1; i < 3; i++) if (Math.abs(p - SP[i].px) < Math.abs(p - SP[b].px)) b = i; return b; }
    return {
      reset: function () { S = null; reset(1); seen = {}; marks = []; },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.phase === 1 || S.phase === 2) return false;
        for (var i = 0; i < 2; i++) if (inb(SEL[i], x, y)) { reset(SEL[i].v); return false; }
        if (inb(GO, x, y)) { if (S.phase === 3) reset(); return false; }
        if (S.phase === 0 && x > S.x - 180 && x < S.x + 30 && y > GY - 140 && y < GY + 30) { S.drag = { x: x }; return true; }
        return false;
      },
      move: function (x) { if (!S.drag) return; S.pull = Math.max(0, Math.min(220, S.drag.x - x)); S.x = REST - S.pull; },
      up: function () {
        if (!S.drag) return; S.drag = null; var k = kOf(S.pull);
        if (k < 0) { S.x = REST; S.pull = 0; S.note = '수레를 왼쪽으로 더 당겨요'; return; }
        S.k = k; S.pull = SP[k].px; S.x = REST - S.pull; S.phase = 1; S.v = SP[k].v * 800; S.note = '';
      },
      step: function (dt) {
        if (S.phase === 1) { var nx = S.x + S.v * dt; S.roll += S.v * dt; if (nx >= TIP) { S.x = TIP; S.phase = 2; S.d = .5 * S.m * SP[S.k].v * SP[S.k].v / F * 1000; S.t = 0; } else S.x = nx; }
        else if (S.phase === 2) { /* 일정한 마찰력: 속력이 고르게 줄어 멈춤 */
          var v0 = SP[S.k].v * 800, D = S.d, T0 = Math.max(.25, 2 * D / v0); S.t = Math.min(T0, S.t + dt); var u = S.t / T0, s = D * u * (2 - u);
          S.roll += TIP + s - S.x; S.x = TIP + s; S.tip = TIP + s;
          if (S.t >= T0) {
            S.phase = 3; var key = S.m + '-' + S.k; seen[key] = 1;
            marks = marks.filter(function (p) { return p.k !== key; }); marks.push({ k: key, m: S.m, s: S.k, d: D });
            out.push('<b style="color:#d97706">' + S.m + ' kg · ' + SP[S.k].n + '</b><br>자가 밀려 들어간 거리 <span style="display:inline-block;vertical-align:middle;height:16px;border-radius:5px;background:#ffd60a;width:' + Math.round(D * 1.4) + 'px"></span>');
          }
        }
      },
      draw: function (c) {
        M.hall(c, 1120, 760, GY + 4);
        books(c, BX, RY, GY + 4);
        ruler(c, S.tip, RY, BX - TIP + 190);
        box(c, BX, RY + 13, 230, 6, 2, '#14182a'); box(c, BX, RY - 19, 224, 6, 2, '#14182a');
        ln(c, TIP, RY - 130, TIP, RY + 20, '#fff', 3, [8, 7]); T(c, '처음 자의 끝', TIP - 8, RY - 138, '#fff', 26, 'right', 800);
        if (S.phase === 3) { ln(c, S.tip, RY - 100, S.tip, RY + 20, '#ffd60a', 4, [8, 7]); if (S.d > 24) { arr(c, TIP, RY - 80, S.tip, RY - 80, '#ffd60a', 6); arr(c, S.tip, RY - 80, TIP, RY - 80, '#ffd60a', 6); } T(c, '밀려 들어간 거리', S.tip + 12, RY - 138, '#ffd60a', 28, 'left', 900); }
        cart(c, S.x, GY + 4, S.m, S.roll);
        if (S.drag) { var k = kOf(S.pull); ln(c, REST, GY + 30, S.x, GY + 30, '#7cf29a', 7); T(c, k < 0 ? '더 당겨요' : '속력: ' + SP[k].n, 300, GY + 80, '#7cf29a', 36, 'center', 900); }
        else if (S.phase === 0) T(c, '수레를 왼쪽으로 당겼다가 놓아요', 320, GY + 80, '#ffd60a', 32, 'center', 900);
        else if (S.k >= 0) T(c, S.m + ' kg · ' + SP[S.k].n, 320, GY + 80, '#fff', 32, 'center', 900);
        box(c, 20, 20, 1080, 66, 14, 'rgba(5,10,18,.9)'); T(c, S.note || (S.phase === 3 ? '수레가 자를 밀어 일을 했어요' : '질량과 속력을 바꾸며 자가 밀려 들어가는 것을 봐요'), 560, 64, S.note ? '#ffb4a8' : '#ffd60a', 32, 'center', 900, 1040);
        box(c, 0, 608, 1120, 152, 0, 'rgba(8,14,28,.96)');
        SEL.forEach(function (b) { btn(c, b, '수레 ' + b.v + ' kg', S.m === b.v ? '#0a66c2' : '#1f3149', S.m === b.v, 34); });
        btn(c, GO, '수레 제자리', S.phase === 3 ? '#c2410c' : '#2c3a4e', S.phase === 3, 34);
      }
    };
  }

  /* ================= 실험 2: 속력 측정기로 재기 + 그래프 ================= */
  function createGate() {
    var TOP = 100, PM = 25.4, X = 190, DS = [2.5, 4.9, 10, 14.4, 19.6], MS = [.5, 1, 2], COL = { .5: '#64d2ff', 1: '#ffd60a', 2: '#ff9ac2' };
    var SEL = MS.map(function (m, i) { return { x: 488 + i * 134, y: 626, w: 126, h: 108, v: m }; }), GO = { x: 896, y: 626, w: 204, h: 108 };
    var GR = { x: 580, y: 100, w: 490, h: 420 };
    var S, out = [], seen = {}, pts = [];
    function reset(m, i) { S = { m: m || (S && S.m) || 1, i: i != null ? i : (S ? S.i : 1), phase: 0, t: 0, fall: 0, drag: null, sy: null, got: false }; }
    reset(1, 1);
    function sy(i) { return TOP + DS[i] * PM; }
    function gx(d) { return GR.x + d / 20 * GR.w; }
    function gy(e) { return GR.y + GR.h - e / 400 * GR.h; }
    function mark(c, m, x, y) {
      c.fillStyle = COL[m]; c.beginPath();
      if (m === .5) c.arc(x, y, 11, 0, TAU); else if (m === 1) { c.moveTo(x, y - 14); c.lineTo(x + 13, y + 9); c.lineTo(x - 13, y + 9); c.closePath(); } else c.rect(x - 11, y - 11, 22, 22);
      c.fill();
    }
    function rad(m) { return m === .5 ? 15 : m === 1 ? 19 : 24; }
    return {
      reset: function () { S = null; reset(1, 1); seen = {}; pts = []; },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.phase === 1) return false;
        for (var i = 0; i < 3; i++) if (inb(SEL[i], x, y)) { reset(SEL[i].v); return false; }
        if (inb(GO, x, y)) { if (S.phase === 2) reset(); else { S.phase = 1; S.t = 0; } return false; }
        if (x < 450 && Math.abs(y - sy(S.i)) < 56) { reset(); S.drag = { dy: sy(S.i) - y }; S.sy = sy(S.i); return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) S.sy = Math.max(sy(0), Math.min(sy(4), y + S.drag.dy)); },
      up: function () { if (!S.drag) return; var b = 0; for (var i = 1; i < 5; i++) if (Math.abs(S.sy - sy(i)) < Math.abs(S.sy - sy(b))) b = i; S.i = b; S.drag = null; S.sy = null; },
      step: function (dt) {
        if (S.phase !== 1) return;
        S.t += dt * .7; S.fall = 4.9 * S.t * S.t;
        var d = DS[S.i];
        if (!S.got && S.fall >= d) {
          S.got = true; var v = Math.round(Math.sqrt(2 * G * d) * 10) / 10, W = G * S.m * d, K = .5 * S.m * v * v, k = S.m + '-' + d;
          if (!seen[k]) { seen[k] = 1; pts.push({ m: S.m, d: d, e: K }); }
          out.push('<b style="color:#d97706">' + S.m + ' kg · 낙하 거리 ' + d + ' m</b><br>중력이 한 일 9.8 × ' + S.m + ' × ' + d + ' = <b>' + f2(W) + '&nbsp;J</b><br>운동 에너지 ½ × ' + S.m + ' × ' + v + '² = <b>' + f2(K) + '&nbsp;J</b>');
        }
        if (S.fall >= DS[4]) { S.fall = DS[4]; S.phase = 2; }
      },
      draw: function (c) {
        var GND = sy(4) + 24;
        c.fillStyle = lg(c, 0, 0, 0, 760, [[0, '#12233b'], [1, '#2d4a6e']]); c.fillRect(0, 0, 1120, 760);
        c.fillStyle = '#4a5466'; c.fillRect(0, GND, 470, 760 - GND);
        /* 낙하 거리 자 */
        ln(c, 84, TOP, 84, sy(4), '#e8f0ff', 3);
        for (var k = 0; k <= 4; k++) { var y0 = TOP + k * 5 * PM; ln(c, 84, y0, 98, y0, '#fff', 3); T(c, k * 5 + '', 74, y0 + 9, '#fff', 26, 'right', 900); }
        T(c, '낙하 거리 (m)', 20, 36, '#cfe0ff', 26, 'left', 800);
        ln(c, 98, TOP, 250, TOP, 'rgba(255,255,255,.55)', 3, [10, 8]);
        box(c, X - 46, TOP - 52, 92, 20, 6, '#59616f'); ln(c, X - 30, TOP - 34, X - 26, TOP - rad(S.m) + 4, '#8b95a8', 6); ln(c, X + 30, TOP - 34, X + 26, TOP - rad(S.m) + 4, '#8b95a8', 6);
        /* 속력 측정기 */
        var yy = S.sy != null ? S.sy : sy(S.i), d = S.sy != null ? null : DS[S.i];
        ln(c, 120, yy, 262, yy, '#7cf29a', 6); box(c, 110, yy - 13, 22, 26, 5, '#1f7a3d'); box(c, 250, yy - 13, 22, 26, 5, '#1f7a3d');
        box(c, 272, yy - 30, 188, 60, 12, '#0d1b14', '#7cf29a', 4);
        T(c, S.got ? f2(Math.round(Math.sqrt(2 * G * DS[S.i]) * 10) / 10) + ' m/s' : '? m/s', 366, yy + 11, '#7cf29a', 30, 'center', 900, 170);
        var by = TOP + S.fall * PM, r = rad(S.m);
        disc(c, X, by, r, lg(c, X - r, by - r, X + r, by + r, [[0, '#f2f5fa'], [.45, '#9aa6b8'], [1, '#3f4756']]));
        T(c, d != null ? '측정 위치 ' + d + ' m' : '원하는 곳에 놓아요', 20, 746, '#fff', 30, 'left', 900, 440);
        if (S.phase === 0 && !S.drag) T(c, '측정기를 위아래로 끌어요', 20, 678, '#ffd60a', 28, 'left', 800, 440);
        /* 그래프 */
        box(c, 478, 20, 624, 582, 16, 'rgba(5,10,18,.92)', '#8ea6c4');
        T(c, '운동 에너지 (J)', 498, 62, '#fff', 28, 'left', 800);
        for (var i = 1; i <= 4; i++) { ln(c, gx(i * 5), GR.y, gx(i * 5), GR.y + GR.h, 'rgba(160,190,225,.22)', 2); T(c, i * 5 + '', gx(i * 5), GR.y + GR.h + 34, '#cfe0ff', 24, 'center', 800); ln(c, GR.x, gy(i * 100), GR.x + GR.w, gy(i * 100), 'rgba(160,190,225,.22)', 2); T(c, i * 100 + '', GR.x - 14, gy(i * 100) + 9, '#cfe0ff', 24, 'right', 800); }
        T(c, '0', GR.x - 14, GR.y + GR.h + 30, '#cfe0ff', 24, 'right', 800);
        ln(c, GR.x, GR.y - 10, GR.x, GR.y + GR.h, '#fff', 4); ln(c, GR.x, GR.y + GR.h, GR.x + GR.w + 14, GR.y + GR.h, '#fff', 4);
        T(c, '낙하 거리 (m)', GR.x + GR.w / 2, 590, '#fff', 26, 'center', 800);
        MS.forEach(function (m, j) {
          var a = pts.filter(function (p) { return p.m === m; });
          if (a.length >= 2) { var md = Math.max.apply(null, a.map(function (p) { return p.d; })); ln(c, gx(0), gy(0), gx(md), gy(G * m * md), COL[m], 4, m === .5 ? null : m === 1 ? [14, 9] : [4, 8]); }
          a.forEach(function (p) { mark(c, m, gx(p.d), gy(p.e)); });
          if (a.length) { mark(c, m, 620, 134 + j * 42); T(c, m + ' kg', 644, 143 + j * 42, COL[m], 26, 'left', 900); }
        });
        box(c, 470, 608, 650, 152, 0, 'rgba(8,14,28,.96)');
        SEL.forEach(function (b) { btn(c, b, b.v + ' kg', S.m === b.v ? '#0a66c2' : '#1f3149', S.m === b.v, 32); });
        btn(c, GO, S.phase === 2 ? '다시 놓기' : S.phase ? '낙하 중…' : '공 놓기', S.phase === 1 ? '#2c3a4e' : '#c2410c', S.phase !== 1, 34);
      }
    };
  }

  window.MV6 = { createHit: createHit, createGate: createGate, arr: arr, cart: cart, books: books, ruler: ruler };
})();
