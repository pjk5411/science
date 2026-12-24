/* 운동과 에너지 2차시 「속력이 변하는 물체의 운동」 · 실험 (전역 MV2, 그림 도구는 mv1-core.js 의 MV1)
   MV2.createRamp  : 받침 높이를 끌어 정하고, 빗면의 수레를 매초 읽어 위치 기록
   MV2.createPlot  : 점을 끌어 내려가는·올라가는 수레의 시간–속력 그래프 만들기
   MV2.createForce : 달리는 수레에 알짜힘을 앞·뒤로 주며 시간–속력 그래프 보기
   과학 약속
   - 마찰·공기 저항이 작다고 본 모형이다. 빗면에서 속력은 1초마다 같은 크기씩 변한다(위치 = k·t²).
   - 구간 속력은 그 1초 동안의 평균 속력이므로 구간의 가운데 시각에 점을 찍는다.
   - 같은 빗면이면 올라갈 때 줄어드는 빠르기와 내려갈 때 늘어나는 빠르기가 같다(48t − 6t²).
   - 힘(실선 화살표)과 운동 방향(점선 화살표)은 다르게 그린다. 속력이 0이 되면 기록을 끝낸다(방향이 바뀌는 운동은 다루지 않음).
   - 만든 수치는 예시다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var M = window.MV1, T = M.T, box = M.box, lg = M.lg, disc = M.disc, ln = M.ln, head = M.head, TAU = 6.283185;
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function btn(c, b, s, fill, on, px) { box(c, b.x, b.y, b.w, b.h, 16, fill, on ? '#ffd60a' : '#8ea6c4', on ? 4 : 2); T(c, s, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', px || 32, 'center', 900, b.w - 16); }
  function arr(c, x1, y1, x2, y2, col, w, dash) { var L = Math.hypot(x2 - x1, y2 - y1); if (L < 4) return; var a = Math.atan2(y2 - y1, x2 - x1), h = Math.min(L * .42, Math.max(10, w * 2.3)); ln(c, x1, y1, x2 - Math.cos(a) * h * .8, y2 - Math.sin(a) * h * .8, col, w, dash); head(c, x2, y2, a, h * 1.1, col); }

  /* ---------- 빗면: (px,py) = 아래쪽 끝, th = 기울기(rad). s = 출발선에서 잰 거리(cm) ---------- */
  var SC = 6.2, LEAD = 100, LEN = 968;
  function ramp(px, py, th) {
    var cs = Math.cos(th), sn = Math.sin(th), tx = px - cs * LEN, ty = py - sn * LEN;
    return {
      th: th, tx: tx, ty: ty, px: px, py: py,
      at: function (s, n) { var d = LEAD + SC * s; n = n || 0; return [tx + cs * d + sn * n, ty + sn * d - cs * n]; },
      s: function (x, y) { return (((x - tx) * cs + (y - ty) * sn) - LEAD) / SC; },
      yAt: function (x) { return ty + (x - tx) / cs * sn; }
    };
  }
  function board(c, R, floorY, tape) {
    /* 받침 다리와 판 */
    box(c, R.px - 14, R.py, 50, floorY - R.py + 4, 4, '#333b48');
    c.save(); c.translate(R.tx, R.ty); c.rotate(R.th);
    box(c, 0, 0, LEN + 20, 46, 8, lg(c, 0, 0, 0, 46, [[0, '#e3bb82'], [1, '#9a6b3b']]), '#5c3b1b', 3);
    ln(c, 2, 1, LEN + 18, 1, '#fbe3bb', 3);
    box(c, LEN + 4, -40, 16, 40, 4, '#59616f');
    if (tape) for (var s = 0; s <= 140; s += 5) {
      var x = LEAD + SC * s; if (x > LEN - 4) break;
      ln(c, x, 3, x, s % 20 ? (s % 10 ? 9 : 14) : 18, '#3a2408', s % 20 ? 2 : 3.5);
      if (s % 20 === 0) T(c, String(s), x, 40, '#241505', 21, 'center', 900);
    }
    c.restore();
  }
  function cartAt(c, R, s, k, alpha) {
    var p = R.at(s);
    c.save(); c.translate(p[0], p[1]); c.rotate(R.th); if (alpha != null) c.globalAlpha = alpha;
    M.car(c, 0, 0, k || .66, SC * s, ['#ffc078', '#f08c1a', '#a85708']); c.restore();
  }

  /* ================= 실험 1: 빗면의 수레 ================= */
  var LV = [{ n: '낮게', th: 12, k: 4 }, { n: '보통', th: 17, k: 6 }, { n: '높게', th: 22, k: 8 }];
  function createRamp() {
    var FY = 548, SL = { x0: 70, x1: 560, y: 668 }, PL = { x: 626, y: 612, w: 250, h: 112 }, GO = { x: 892, y: 612, w: 212, h: 112 };
    var S, out = [];
    function reset() { S = { lv: 1, t: 0, m: 60, rec: {}, said: {}, drag: null, note: '', nt: 0, play: false, seen: 0 }; }
    reset();
    function R() { return ramp(1060, 516, LV[S.lv].th * Math.PI / 180); }
    function pos(t) { return LV[S.lv].k * t * t; }
    function hx(t) { return SL.x0 + t / 4 * (SL.x1 - SL.x0); }
    function say(s) { S.note = s; S.nt = 3; }
    function key(t) { return S.lv + '-' + t; }
    function record() {
      var t = Math.round(S.t);
      if (S.play) return say('수레가 멈춘 뒤에 읽어요');
      if (Math.abs(S.t - t) > .001) return say('시간 손잡이를 정확히 0, 1, 2 … 초에 맞춰요');
      var p = pos(t);
      if (Math.abs(S.m - p) > 1.5) return say('노란 선을 수레의 앞쪽 끝(흰 점선)에 맞춰요');
      if (S.rec[key(t)] != null) return say(t + '초는 이미 기록했어요. 시간을 바꿔요');
      S.rec[key(t)] = p; say('기록했어요');
      var tag = '받침 ' + LV[S.lv].n + ' · ';
      out.push('<b style="color:#d97706">' + tag + t + '초</b> 위치 <b>' + p + ' cm</b>');
      for (var a = 0; a < 4; a++) if (S.rec[key(a)] != null && S.rec[key(a + 1)] != null && !S.said[key(a)]) {
        S.said[key(a)] = 1; var d = S.rec[key(a + 1)] - S.rec[key(a)];
        out.push(tag + a + '~' + (a + 1) + '초: 이동 거리 ' + d + ' cm → <b>' + d + ' cm/s</b>');
      }
    }
    function block() { var r = R(), x = r.tx + 190; return { x: x - 55, y: r.yAt(x) + 50, w: 110, h: FY - r.yAt(x) - 50 }; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(S.rec).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(GO, x, y)) { record(); return false; }
        if (inb(PL, x, y)) { S.play = true; S.t = 0; S.seen = 0; S.nt = 0; return false; }
        if (y > SL.y - 56 && x > SL.x0 - 50 && x < SL.x1 + 50) { S.play = false; S.drag = 't'; this.move(x, y); return true; }
        var b = block(), r = R();
        if (x > b.x - 40 && x < b.x + b.w + 40 && y > b.y - 20 && y < FY + 30) { S.drag = 'h'; S.hy = y; S.hlv = S.lv; return true; }
        if (y < 580 && x > 150) { var s = r.s(x, y); if (Math.abs(x - r.at(S.m, 75)[0]) < 75 && Math.abs(y - r.at(S.m, 75)[1]) < 130) { S.drag = 'm'; S.off = s - S.m; return true; } }
        return false;
      },
      move: function (x, y) {
        if (S.drag === 't') { S.t = Math.round(Math.max(0, Math.min(4, (x - SL.x0) / (SL.x1 - SL.x0) * 4)) * 10) / 10; }
        if (S.drag === 'm') S.m = Math.round(Math.max(0, Math.min(135, R().s(x, y) - S.off)));
        if (S.drag === 'h') { var lv = Math.max(0, Math.min(2, S.hlv + Math.round((S.hy - y) / 45))); if (lv !== S.lv) { S.lv = lv; S.t = 0; S.seen = 0; S.play = false; } }
      },
      up: function () { if (S.drag === 't' && Math.abs(S.t - Math.round(S.t)) <= .25) S.t = Math.round(S.t); S.drag = null; },
      step: function (dt) {
        if (S.nt > 0) S.nt -= dt;
        if (S.play) { S.t = Math.min(4, S.t + dt); S.seen = Math.max(S.seen, Math.floor(S.t + 1e-6)); if (S.t >= 4) { S.play = false; say('흐린 수레는 1초마다의 모습이에요. 손잡이로 다시 보며 읽어요'); } }
      },
      draw: function (c) {
        M.hall(c, 1120, 760, FY);
        var r = R(), t, p = pos(S.t), b = block();
        /* 받침 */
        box(c, b.x, b.y, b.w, b.h, 8, lg(c, b.x, 0, b.x + b.w, 0, [[0, '#8b96a8'], [1, '#515b6b']]), '#ffd60a', 4);
        T(c, '↕', b.x + b.w / 2, b.y + b.h / 2 + 4, '#fff', 36, 'center', 900);
        board(c, r, FY, true);
        for (t = 0; t <= S.seen; t++) if (t < S.t - .05) cartAt(c, r, pos(t), .66, .28);
        cartAt(c, r, p, .66);
        var a = r.at(p, -2), z = r.at(p, 120); ln(c, a[0], a[1], z[0], z[1], '#fff', 3, [9, 8]);
        var m0 = r.at(S.m, -2), m1 = r.at(S.m, 140); ln(c, m0[0], m0[1], m1[0], m1[1], '#ffd60a', 6);
        disc(c, m1[0], m1[1], 30, '#ffd60a'); T(c, '↔', m1[0], m1[1] + 11, '#14203a', 34, 'center', 900);
        box(c, 846, 14, 258, 62, 12, 'rgba(5,10,18,.92)', '#8ea6c4'); T(c, '시간 ' + S.t.toFixed(Math.abs(S.t - Math.round(S.t)) < .001 ? 0 : 1) + ' 초', 975, 57, '#fff', 36, 'center', 900);
        box(c, 846, 88, 258, 52, 12, 'rgba(5,10,18,.85)', '#8ea6c4'); T(c, '받침 높이: ' + LV[S.lv].n, 975, 123, '#ffd60a', 28, 'center', 900, 240);
        T(c, '눈금 (cm)', 1006, 572, '#e8f0ff', 24, 'center', 800);
        box(c, 0, 586, 1120, 174, 0, 'rgba(8,14,28,.96)');
        T(c, S.nt > 0 ? S.note : '손잡이로 영상을 앞뒤로 돌려 봐요', 310, 626, S.nt > 0 ? '#ffd60a' : '#cfe0ff', 28, 'center', 800, 590);
        ln(c, SL.x0, SL.y, SL.x1, SL.y, '#5c6f8f', 12);
        for (t = 0; t <= 4; t++) { ln(c, hx(t), SL.y - 16, hx(t), SL.y + 16, '#8ea6c4', 4); T(c, t + '초', hx(t), 740, '#fff', 30, 'center', 900); }
        disc(c, hx(S.t), SL.y, 30, '#64d2ff'); T(c, '↔', hx(S.t), SL.y + 11, '#06243a', 32, 'center', 900);
        btn(c, PL, '▶ 가만히 놓기', '#0a66c2', false, 30);
        btn(c, GO, '기록하기', '#c2410c', true, 34);
      }
    };
  }

  /* ================= 실험 2: 점을 끌어 시간–속력 그래프 ================= */
  var CARTS = [{ n: '내려가는 수레', d: [0, 6, 24, 54, 96], v: [6, 18, 30, 42], col: '#64d2ff', v0: 0, v1: 48 },
    { n: '올라가는 수레', d: [0, 42, 72, 90, 96], v: [42, 30, 18, 6], col: '#ff9ac2', v0: 48, v1: 0 }];
  function createPlot() {
    var R = { x: 110, y: 300, w: 640, h: 354 }, TS = [.5, 1.5, 2.5, 3.5], YM = 48;
    var CB = [{ x: 830, y: 62, w: 270, h: 84 }, { x: 830, y: 158, w: 270, h: 84 }];
    var GO = { x: 830, y: 612, w: 270, h: 112 };
    var S, out = [];
    function reset() { S = { cart: 0, pts: [[0, 0, 0, 0], [0, 0, 0, 0]], ok: [false, false], bad: [], drag: -1, note: '', good: false }; }
    reset();
    function X(t) { return R.x + t / 4 * R.w; }
    function Y(v) { return R.y + R.h - v / YM * R.h; }
    function check() {
      var C = CARTS[S.cart], p = S.pts[S.cart], bad = [];
      C.v.forEach(function (w, i) { if (Math.abs(p[i] - w) > .01) bad.push(i); });
      S.bad = bad;
      if (bad.length) { S.good = false; S.note = '✕ 표시한 점은 1초 동안 간 거리를 다시 구해 봐요'; return; }
      S.good = true; S.note = '맞았어요!';
      if (!S.ok[S.cart]) { S.ok[S.cart] = true; out.push('<b style="color:#d97706">' + C.n + '</b> ' + C.v.join(', ') + ' cm/s → 1초마다 <b>12 cm/s</b>씩 ' + (S.cart ? '<b>작아져요</b>' : '<b>커져요</b>')); }
    }
    return {
      reset: reset,
      info: function () { return { n: S.ok.filter(Boolean).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var i;
        for (i = 0; i < 2; i++) if (inb(CB[i], x, y)) { S.cart = i; S.bad = []; S.note = ''; S.good = false; return false; }
        if (inb(GO, x, y)) { check(); return false; }
        for (i = 0; i < 4; i++) if (Math.abs(x - X(TS[i])) < 66 && y > R.y - 30 && y < R.y + R.h + 40) { if (S.ok[S.cart]) return false; S.drag = i; this.move(x, y); return true; }
        return false;
      },
      move: function (x, y) { if (S.drag < 0) return; var v = (R.y + R.h - y) / R.h * YM; S.pts[S.cart][S.drag] = Math.max(0, Math.min(YM, Math.round(v / 6) * 6)); S.bad = []; S.note = ''; },
      up: function () { S.drag = -1; },
      step: function () { },
      draw: function (c) {
        c.fillStyle = '#0c1a2c'; c.fillRect(0, 0, 1120, 760);
        var C = CARTS[S.cart];
        box(c, 20, 20, 780, 176, 14, '#13263f', '#41587a');
        ln(c, 20, 108, 800, 108, '#41587a', 2); ln(c, 290, 20, 290, 196, '#41587a', 2);
        T(c, '시간 (s)', 155, 76, '#cfe0ff', 32, 'center', 900, 250); T(c, '위치 (cm)', 155, 164, C.col, 32, 'center', 900, 250);
        for (var t = 0; t <= 4; t++) { T(c, String(t), 340 + t * 102, 76, '#fff', 36, 'center', 900); T(c, String(C.d[t]), 340 + t * 102, 164, '#fff', 36, 'center', 900); }
        T(c, '표의 수레', 965, 40, '#cfe0ff', 26, 'center', 800);
        CB.forEach(function (b, i) { btn(c, b, CARTS[i].n, S.cart === i ? '#0a66c2' : '#1f3149', S.cart === i, 30); });
        var G = M.graph(c, R, { xm: 4, ym: YM, xs: .5, xn: 1, ys: 6, yn: 12, xl: '시간 (s)', yl: '속력 (cm/s)', px: 28, gap: 14 });
        function line(i, alpha) { var K = CARTS[i]; c.save(); c.globalAlpha = alpha; ln(c, X(0), Y(K.v0), X(4), Y(K.v1), K.col, 7); c.restore(); }
        if (S.ok[1 - S.cart]) line(1 - S.cart, .45);
        var done = S.ok[S.cart]; if (done) line(S.cart, 1);
        var p = done ? C.v : S.pts[S.cart];
        TS.forEach(function (t2, i) {
          var x = X(t2), y = Y(p[i]), bad = S.bad.indexOf(i) >= 0;
          if (!done) ln(c, x, R.y, x, R.y + R.h, 'rgba(255,214,10,.28)', 5, [6, 10]);
          disc(c, x, y, done ? 13 : 24, done ? C.col : '#ffd60a');
          if (!done) T(c, bad ? '✕' : '↕', x, y + 11, bad ? '#c4001a' : '#14203a', 32, 'center', 900);
          if (bad) { c.beginPath(); c.arc(x, y, 33, 0, TAU); c.strokeStyle = '#ff6b6b'; c.lineWidth = 5; c.stroke(); }
        });
        T(c, '점은 각 1초 구간의 가운데에 찍어요', 390, 746, '#8ea6c4', 24, 'center', 800);
        box(c, 830, 268, 270, 326, 14, 'rgba(255,255,255,.07)');
        var msg = S.note || '점을 위아래로 끌어 구간 속력을 나타낸 뒤 확인해요', words = msg.split(' '), lines = [''], w;
        c.font = '800 28px "Pretendard Variable",Pretendard,sans-serif';
        for (w = 0; w < words.length; w++) { var tr = (lines[lines.length - 1] + ' ' + words[w]).trim(); if (c.measureText(tr).width > 225 && lines[lines.length - 1]) lines.push(words[w]); else lines[lines.length - 1] = tr; }
        lines.slice(0, 6).forEach(function (s, i) { T(c, s, 965, 320 + i * 42, S.good && S.note ? '#7cf29a' : S.bad.length ? '#ffb4a8' : '#fff', 28, 'center', 800, 250); });
        btn(c, GO, '확인하기', '#c2410c', true, 36);
      }
    };
  }

  /* ================= 실험 3: 알짜힘과 속력 ================= */
  var FN = ['뒤로 2칸', '뒤로 1칸', '힘 0', '앞으로 1칸', '앞으로 2칸'];
  function createForce() {
    var V0 = 4, G = { x: 110, y: 356, w: 620, h: 290 }, SL = { x0: 150, x1: 700, y: 724 }, GO = { x: 830, y: 612, w: 270, h: 112 };
    var S, out = [], kinds = {}, prev = null;
    function reset() { S = { on: false, done: false, f: 0, t: 0, v: V0, x: 0, s: [[0, V0]], fs: [], drag: false, stop: false }; }
    function hard() { reset(); kinds = {}; prev = null; }
    reset();
    function finish() {
      S.on = false; S.done = true; S.drag = false;
      var same = S.fs.every(function (f) { return f === S.fs[0]; }), f = S.fs[0], txt, v = S.v;
      if (same) {
        kinds[f > 0 ? 'up' : f < 0 ? 'down' : 'same'] = 1;
        txt = f === 0 ? '속력 <b>' + V0 + ' m/s 그대로</b>' : '1초마다 <b>' + Math.abs(f) + ' m/s</b>씩 ' + (f > 0 ? '<b>빨라짐</b>' : '<b>느려짐</b>');
        txt = '<b style="color:#d97706">' + (f === 0 ? '알짜힘 0' : (f > 0 ? '운동 방향으로 ' : '운동 반대 방향으로 ') + Math.abs(f) + '칸') + '</b> → ' + txt;
      } else txt = '<b style="color:#d97706">힘을 바꾸며</b> → 속력 ' + V0 + ' → ' + v.toFixed(1) + ' m/s, 그래프 기울기가 바뀌었어요';
      if (S.stop) txt += ' · ' + S.t.toFixed(1) + '초에 잠깐 멈춤';
      out.push(txt); prev = S.s.slice();
    }
    function setF(x) { S.f = Math.max(-2, Math.min(2, Math.round((x - (SL.x0 + SL.x1) / 2) / ((SL.x1 - SL.x0) / 4)))); }
    return {
      reset: hard,
      info: function () { return { n: Object.keys(kinds).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(GO, x, y)) { if (S.on) return false; if (S.done) { var f = S.f; reset(); S.f = f; } else S.on = true; return false; }
        if (y > SL.y - 46 && x > SL.x0 - 60 && x < SL.x1 + 60) { S.drag = true; setF(x); return true; }
        return false;
      },
      move: function (x) { if (S.drag) setF(x); },
      up: function () { S.drag = false; },
      step: function (dt) {
        if (!S.on) return;
        var nt = Math.min(5, S.t + dt), h = nt - S.t, nv = S.v + S.f * h;
        if (nv <= 0 && S.f < 0) { h = S.v / -S.f; nt = S.t + h; nv = 0; S.stop = true; }
        S.x += (S.v + nv) / 2 * h; S.v = nv; S.t = nt; S.s.push([S.t, S.v]); S.fs.push(S.f);
        if (S.t >= 5 - 1e-6 || S.stop) finish();
      },
      draw: function (c) {
        c.fillStyle = '#0c1a2c'; c.fillRect(0, 0, 1120, 760);
        box(c, 16, 16, 1088, 270, 14, lg(c, 0, 16, 0, 286, [[0, '#1d3350'], [1, '#122238']]));
        c.fillStyle = '#4a5466'; c.fillRect(16, 214, 1088, 30); ln(c, 16, 214, 1104, 214, '#aeb9cc', 3);
        /* 화면이 수레를 따라가므로 바닥 눈금이 뒤로 흐름 */
        var off = (S.x * 46) % 138; for (var i = 0; i < 9; i++) { var gx = 40 + i * 138 - off; if (gx > 20 && gx < 1090) ln(c, gx, 218, gx, 240, '#fff', 4); }
        var cx = 560; M.car(c, cx + 92, 214, 1.3, S.x * 46);
        var mid = cx + 2, col = '#ff9f0a';
        if (S.f) { arr(c, mid, 162, mid + S.f * 150, 162, col, 12); disc(c, mid, 162, 9, '#fff'); }
        T(c, '알짜힘: ' + FN[S.f + 2], 300, 66, '#ff9f0a', 32, 'center', 900, 420);
        if (S.v > 0) { arr(c, 720, 58, 900, 58, '#64d2ff', 6, [16, 10]); T(c, '운동 방향', 810, 100, '#64d2ff', 28, 'center', 900); } else T(c, '잠깐 멈춤', 810, 70, '#64d2ff', 32, 'center', 900);
        T(c, '속력 ' + S.v.toFixed(1) + ' m/s', 200, 274, '#fff', 32, 'center', 900); T(c, '시간 ' + S.t.toFixed(1) + ' 초', 920, 274, '#fff', 32, 'center', 900);
        var g = M.graph(c, G, { xm: 5, ym: 14, xs: 1, ys: 2, xl: '시간 (s)', yl: '속력 (m/s)', px: 24 });
        function path(s, col2, w, dash) { if (s.length < 2) return; c.save(); if (dash) c.setLineDash(dash); c.beginPath(); s.forEach(function (p, i) { var x = g.X(p[0]), y = g.Y(p[1]); if (i) c.lineTo(x, y); else c.moveTo(x, y); }); c.strokeStyle = col2; c.lineWidth = w; c.lineJoin = 'round'; c.stroke(); c.restore(); }
        if (prev && !S.done) path(prev, 'rgba(255,255,255,.35)', 4, [10, 8]);
        path(S.s, '#ffd60a', 7); disc(c, g.X(S.t), g.Y(S.v), 11, '#ffd60a');
        if (prev && !S.done) T(c, '흐린 점선 = 바로 앞 기록', 958, 400, '#8ea6c4', 24, 'center', 800, 270);
        /* 힘 손잡이 */
        T(c, '힘', 70, SL.y + 11, '#ff9f0a', 34, 'center', 900);
        ln(c, SL.x0, SL.y, SL.x1, SL.y, '#5c6f8f', 12);
        ['뒤 2', '뒤 1', '0', '앞 1', '앞 2'].forEach(function (s, i) { var x = SL.x0 + (SL.x1 - SL.x0) * i / 4; ln(c, x, SL.y - 16, x, SL.y + 16, '#8ea6c4', 4); });
        var hx = (SL.x0 + SL.x1) / 2 + S.f * (SL.x1 - SL.x0) / 4;
        disc(c, hx, SL.y, 30, '#ff9f0a'); T(c, '↔', hx, SL.y + 11, '#2b1a02', 32, 'center', 900);
        box(c, 830, 440, 270, 154, 14, 'rgba(255,255,255,.07)');
        var m1 = S.on ? '달리는 중에도' : S.done ? '힘을 바꿔서' : '아래 손잡이로', m2 = S.on ? '힘을 바꿀 수 있어요' : S.done ? '다시 해 봐요' : '힘을 정해요';
        T(c, m1, 965, 500, '#fff', 28, 'center', 800, 250); T(c, m2, 965, 546, '#fff', 28, 'center', 800, 250);
        btn(c, GO, S.on ? '기록 중' : S.done ? '다시 준비' : '▶ 출발', S.on ? '#3a3f4b' : '#c2410c', !S.on, 36);
      }
    };
  }

  window.MV2 = { ramp: ramp, board: board, cartAt: cartAt, arr: arr, createRamp: createRamp, createPlot: createPlot, createForce: createForce };
})();
