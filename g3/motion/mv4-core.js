/* 운동과 에너지 4차시 「물체에 한 일」 · 실험 (전역 MV4, 그림 도구는 mv1-core.js 의 MV1)
   MV4.createPush : 손수레 모양 밀개를 끌어 상자를 일정한 속력으로 밀기 (힘의 크기 · 이동 거리 · 일의 양)
   MV4.createClaw : 인형 뽑기 기계의 집게를 위·옆으로 끌거나 멈춘 채 들고 있기
   MV4.createPile : 추를 들어 올렸다 놓아 말뚝 박기 (일과 에너지)
   과학 약속
   - 일의 양 = 힘의 크기 × 힘의 방향으로 이동한 거리. 「어느 힘이 한 일」인지 늘 밝힌다.
   - 힘 화살표(실선)는 작용점에서 시작하고, 이동 방향(점선)과 다르게 그린다.
   - 밀기와 들어 올리기는 일정한 속력으로 본다(출발·멈춤 순간의 속력 변화는 무시).
   - 내려놓는 운동과 비스듬한 힘은 다루지 않으므로 집게는 위·옆으로만 움직인다.
   - 말뚝 박힌 깊이는 추를 들어 올린 일에 비례하는 예시 모형이다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var M = window.MV1, T = M.T, box = M.box, lg = M.lg, disc = M.disc, ln = M.ln, head = M.head, TAU = 6.283185;
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function btn(c, b, s, fill, on, px) { box(c, b.x, b.y, b.w, b.h, 16, fill, on ? '#ffd60a' : '#8ea6c4', on ? 4 : 2); T(c, s, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', px || 32, 'center', 900, b.w - 16); }
  function arr(c, x1, y1, x2, y2, col, w, dash) {
    var L = Math.hypot(x2 - x1, y2 - y1); if (L < 4) return;
    var a = Math.atan2(y2 - y1, x2 - x1), h = Math.min(L * .42, Math.max(14, w * 2.3));
    ln(c, x1, y1, x2 - Math.cos(a) * h * .8, y2 - Math.sin(a) * h * .8, col, w, dash); head(c, x2, y2, a, h * 1.1, col);
  }
  function num(v) { return String(Math.round(v * 10) / 10); }

  /* ---------- 나무 상자: (x,y) = 왼쪽 아래 ---------- */
  function crate(c, x, y, w, h) {
    box(c, x, y - h, w, h, 8, lg(c, x, y - h, x, y, [[0, '#e3ad6a'], [1, '#a86c33']]), '#5d3a19', 4);
    c.save(); c.beginPath(); c.rect(x + 4, y - h + 4, w - 8, h - 8); c.clip();
    var i; for (i = 1; i < 4; i++) ln(c, x, y - h + h * i / 4, x + w, y - h + h * i / 4, 'rgba(90,52,20,.35)', 2.5);
    ln(c, x + 14, y - 14, x + w - 14, y - h + 14, 'rgba(120,72,30,.8)', 14);
    ln(c, x + 14, y - 16, x + w - 14, y - h + 12, 'rgba(255,215,160,.35)', 4);
    c.restore();
    [[x, y - h], [x + w - 22, y - h], [x, y - 22], [x + w - 22, y - 22]].forEach(function (p) { box(c, p[0], p[1], 22, 22, 4, '#6f7887', '#3a404c', 2); disc(c, p[0] + 11, p[1] + 11, 3.5, '#d6dbe4'); });
  }
  /* ---------- 사람이 타지 않는 지게차: (x,y) = 차체 뒤쪽 아래(바닥), lift = 포크가 올라간 높이(px) ---------- */
  function forklift(c, x, y, k, lift, load) {
    c.save(); c.translate(x, y); c.scale(k, k);
    c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(140, 2, 200, 10, 0, 0, TAU); c.fill();
    /* 마스트 */
    box(c, 212, -300, 14, 284, 4, '#6b7484'); box(c, 236, -300, 14, 284, 4, '#4b5464');
    ln(c, 231, -296, 231, -30 - lift, '#d6dbe4', 4);
    /* 차체 */
    c.fillStyle = lg(c, 0, -170, 0, -30, [[0, '#ffd65a'], [.55, '#f0a91c'], [1, '#b9780a']]);
    c.beginPath(); c.moveTo(0, -36); c.lineTo(0, -104); c.quadraticCurveTo(4, -140, 40, -142); c.lineTo(96, -142); c.lineTo(112, -104); c.lineTo(204, -104); c.quadraticCurveTo(214, -100, 214, -86); c.lineTo(214, -36); c.closePath(); c.fill();
    ln(c, 10, -98, 200, -88, 'rgba(255,255,255,.35)', 5);
    ln(c, 38, -142, 52, -232, '#39404d', 10); ln(c, 180, -104, 158, -232, '#39404d', 10); box(c, 40, -244, 132, 16, 7, '#39404d');
    box(c, 70, -176, 46, 34, 8, '#2b303a'); disc(c, 24, -152, 9, '#ff9f0a');
    [[48, 36], [176, 30]].forEach(function (p) { disc(c, p[0], -p[1], p[1], '#181b21'); disc(c, p[0], -p[1], p[1] * .5, lg(c, p[0] - 14, -p[1] - 14, p[0] + 14, -p[1] + 14, [[0, '#f0f3f8'], [1, '#747d8d']])); });
    /* 포크 */
    var fy = -28 - lift;
    box(c, 246, fy - 70, 14, 76, 3, '#39404d'); box(c, 252, fy - 4, 130, 12, 4, lg(c, 0, fy - 4, 0, fy + 8, [[0, '#aab4c4'], [1, '#59616f']]));
    if (load) crate(c, 268, fy - 4, 110, 96);
    c.restore();
  }
  /* ---------- 별 인형: (x,y) = 가운데, r = 바깥 반지름 ---------- */
  function plush(c, x, y, r, col) {
    col = col || ['#fff0a8', '#ffc928', '#d8920a'];
    var i, P = [];
    for (i = 0; i < 10; i++) { var a = -1.5708 + i * TAU / 10, rr0 = i % 2 ? r * .6 : r; P.push([x + Math.cos(a) * rr0, y + Math.sin(a) * rr0]); }
    var g = c.createRadialGradient(x - r * .3, y - r * .35, r * .05, x, y, r * 1.1);
    g.addColorStop(0, col[0]); g.addColorStop(.55, col[1]); g.addColorStop(1, col[2]);
    c.fillStyle = g; c.beginPath();
    c.moveTo((P[9][0] + P[0][0]) / 2, (P[9][1] + P[0][1]) / 2);
    for (i = 0; i < 10; i++) { var q = P[(i + 1) % 10]; c.quadraticCurveTo(P[i][0], P[i][1], (P[i][0] + q[0]) / 2, (P[i][1] + q[1]) / 2); }
    c.closePath(); c.fill(); c.strokeStyle = 'rgba(130,80,0,.6)'; c.lineWidth = 2; c.stroke();
    c.save(); c.setLineDash([4, 5]); c.beginPath(); c.arc(x, y + r * .04, r * .34, .2, 2.9); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.stroke(); c.restore();
    disc(c, x - r * .17, y - r * .06, r * .065, '#3a2500'); disc(c, x + r * .17, y - r * .06, r * .065, '#3a2500');
    disc(c, x - r * .155, y - r * .08, r * .022, '#fff'); disc(c, x + r * .185, y - r * .08, r * .022, '#fff');
    c.strokeStyle = '#3a2500'; c.lineWidth = r * .045; c.lineCap = 'round'; c.beginPath(); c.arc(x, y + r * .04, r * .13, .45, 2.7); c.stroke();
    disc(c, x - r * .31, y + r * .1, r * .07, 'rgba(255,110,90,.45)'); disc(c, x + r * .31, y + r * .1, r * .07, 'rgba(255,110,90,.45)');
  }
  /* ---------- 집게: (x,y) = 물체를 잡는 점(물체의 위 끝), top = 레일 높이 ---------- */
  function claw(c, x, y, top, s) {
    s = s || 1;
    ln(c, x, top, x, y - 46 * s, '#c9d2de', 4);
    box(c, x - 34 * s, top - 16, 68 * s, 26, 8, lg(c, 0, top - 16, 0, top + 10, [[0, '#e6ebf3'], [1, '#77808f']]));
    box(c, x - 22 * s, y - 50 * s, 44 * s, 34 * s, 9, lg(c, x - 22, 0, x + 22, 0, [[0, '#f4f7fb'], [.5, '#aab4c4'], [1, '#5c6575']]));
    c.strokeStyle = '#c9d2de'; c.lineWidth = 8 * s; c.lineCap = 'round'; c.lineJoin = 'round';
    [-1, 1].forEach(function (d) { c.beginPath(); c.moveTo(x + d * 14 * s, y - 20 * s); c.quadraticCurveTo(x + d * 52 * s, y - 8 * s, x + d * 42 * s, y + 24 * s); c.quadraticCurveTo(x + d * 38 * s, y + 34 * s, x + d * 26 * s, y + 34 * s); c.stroke(); });
    disc(c, x, y - 22 * s, 6 * s, '#39404d');
  }
  /* ---------- 추: (x,y) = 아래 끝 ---------- */
  function weight(c, x, y, w, h, label) {
    box(c, x - w / 2, y - h, w, h, 10, lg(c, x - w / 2, 0, x + w / 2, 0, [[0, '#8b95a8'], [.3, '#e2e8f2'], [.65, '#737d90'], [1, '#3f4756']]), '#272d38', 3);
    c.strokeStyle = '#c9d2de'; c.lineWidth = 7; c.beginPath(); c.arc(x, y - h, 16, Math.PI, TAU); c.stroke();
    if (label) T(c, label, x, y - h / 2 + 11, '#10151f', 30, 'center', 900, w - 10);
  }
  /* ---------- 말뚝: (x,y) = 윗면 가운데, ground = 땅 높이 ---------- */
  function stake(c, x, y, ground) {
    var w = 46, bot = y + 250;
    c.fillStyle = lg(c, x - w / 2, 0, x + w / 2, 0, [[0, '#7a4f27'], [.4, '#c58c50'], [1, '#6a421f']]);
    c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y); c.lineTo(x + w / 2, bot - 40); c.lineTo(x, bot); c.lineTo(x - w / 2, bot - 40); c.closePath(); c.fill();
    box(c, x - w / 2 - 4, y - 4, w + 8, 14, 4, '#59616f');
    [-10, 6].forEach(function (dx) { ln(c, x + dx, y + 24, x + dx + 2, bot - 60, 'rgba(70,40,15,.45)', 2.5); });
  }

  /* ================= 실험 1: 상자 밀기 ================= */
  function createPush() {
    var U = 140, X0 = 150, FY = 500, BW = 170, BH = 72;
    var SEL = [1, 2, 3].map(function (n, i) { return { x: 30 + i * 232, y: 626, w: 218, h: 108, n: n }; }), GO = { x: 760, y: 626, w: 330, h: 108 };
    var S, out = [], seen = {};
    function reset() { S = { n: (S && S.n) || 1, s: 0, drag: null, moved: false, shown: false, off: 0 }; }
    reset();
    function F() { return S.n * 10; }
    function bx() { return X0 + S.s * U; }
    function record() {
      if (S.s < .5) return;
      var W = F() * S.s; S.shown = true; seen[S.n + '-' + S.s] = 1;
      out.push('<b style="color:#d97706">상자 ' + S.n + '개</b> ' + F() + ' N × ' + S.s.toFixed(1) + ' m = <b>' + num(W) + '&nbsp;J</b>');
    }
    return {
      reset: function () { S = null; reset(); seen = {}; },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var i;
        for (i = 0; i < 3; i++) if (inb(SEL[i], x, y)) { S.n = SEL[i].n; S.s = 0; S.moved = false; S.shown = false; return false; }
        if (inb(GO, x, y)) { record(); return false; }
        if (y > 200 && y < 570 && x > bx() - 140 && x < bx() + BW + 40) { S.drag = { x: x, s: S.s }; return true; }
        return false;
      },
      move: function (x) {
        if (!S.drag) return;
        var v = S.drag.s + (x - S.drag.x) / U; v = Math.max(S.s, Math.min(5, v));
        if (v > S.s + 1e-4) { S.off += (v - S.s) * U; S.s = v; S.moved = true; S.shown = false; }
      },
      up: function () {
        if (!S.drag) return; S.drag = null;
        if (S.moved) { var v = Math.ceil(S.s * 2 - .3) / 2; v = Math.max(.5, Math.min(5, v)); S.off += (v - S.s) * U; S.s = v; }
      },
      step: function () { },
      draw: function (c) {
        M.hall(c, 1120, 760, FY);
        var i, x = bx();
        for (i = 0; i <= 5; i++) { var gx = X0 + i * U; ln(c, gx, FY, gx, FY + 20, '#e8f0ff', 3); T(c, i + '', gx, FY + 54, '#fff', 30, 'center', 900); }
        ln(c, X0, FY + 2, X0 + 5 * U, FY + 2, '#e8f0ff', 4);
        T(c, 'm', X0 + 5 * U + 42, FY + 54, '#cfe0ff', 28, 'center', 800);
        T(c, '상자 왼쪽 끝의 위치', X0 + 2.5 * U, FY + 96, '#c3d2e8', 24, 'center', 800);
        ln(c, X0, FY - S.n * BH - 30, X0, FY, 'rgba(255,255,255,.45)', 3, [10, 8]);
        for (i = 0; i < S.n; i++) crate(c, x, FY - i * BH, BW, BH - 2);
        /* 밀개: 사람 없이 움직이는 작은 밀차 */
        var px = x - 16;
        box(c, px, FY - 96, 16, 76, 5, '#c9d2de');
        box(c, px - 96, FY - 74, 98, 54, 14, lg(c, 0, FY - 74, 0, FY - 20, [[0, '#7fd0ff'], [1, '#1565a8']]));
        [px - 72, px - 22].forEach(function (wx) { disc(c, wx, FY - 18, 18, '#191c22'); disc(c, wx, FY - 18, 7, '#c9d2de'); c.save(); c.translate(wx, FY - 18); c.rotate(S.off / 18); ln(c, -7, 0, 7, 0, '#3b414d', 3); c.restore(); });
        if (S.moved) {
          var L = 40 + F() * 3, ay = FY - 48;
          arr(c, x, ay, x + L, ay, '#ffd60a', 12); disc(c, x, ay, 8, '#fff');
          var fx = x + BW / 2 + 30, fy = FY - 4;
          arr(c, fx, fy, fx - L, fy, '#ff7a6b', 12); disc(c, fx, fy, 8, '#fff');
          var ty = FY - S.n * BH - 34;
          arr(c, x + 10, ty, x + BW - 10, ty, '#64d2ff', 7, [14, 9]);
          T(c, '이동 방향', x + BW / 2, ty - 16, '#64d2ff', 26, 'center', 900);
        }
        box(c, 30, 20, 1060, 136, 16, 'rgba(5,10,18,.9)', '#8ea6c4');
        [['미는 힘', S.moved ? F() + ' N' : '—', '#ffd60a'], ['힘의 방향으로 이동한 거리', S.moved ? S.s.toFixed(1) + ' m' : '—', '#64d2ff'], ['미는 힘이 한 일', S.shown ? num(F() * S.s) + ' J' : '? J', '#7cf29a']].forEach(function (a, k) {
          var cx = [190, 560, 930][k]; T(c, a[0], cx, 64, '#cfe0ff', 26, 'center', 800, 350); T(c, a[1], cx, 134, a[2], 56, 'center', 900);
        });
        box(c, 40, 162, 1040, 42, 12, 'rgba(5,10,18,.86)');
        if (S.moved) T(c, '노란 화살표: 미는 힘 · 분홍 화살표: 마찰력 (크기가 같음)', 560, 192, '#fff', 26, 'center', 800, 1040);
        else T(c, '밀차나 상자를 잡고 오른쪽으로 끌어요', 560, 193, '#ffd60a', 30, 'center', 900, 1040);
        box(c, 0, 608, 1120, 152, 0, 'rgba(8,14,28,.96)');
        SEL.forEach(function (b) { btn(c, b, '상자 ' + b.n + '개', S.n === b.n ? '#0a66c2' : '#1f3149', S.n === b.n, 32); });
        btn(c, GO, '기록하기', S.s >= .5 ? '#c2410c' : '#2c3a4e', S.s >= .5, 36);
      }
    };
  }

  /* ================= 실험 2: 인형 뽑기 (위로 · 옆으로 · 들고 있기) ================= */
  function createClaw() {
    var PXM = 340, BASE = 520, X0 = 130, R = 48;
    var SEL = [2, 4].map(function (w, i) { return { x: 760 + i * 170, y: 92, w: 160, h: 88, v: w }; }), HOLD = { x: 30, y: 644, w: 690, h: 100 };
    var S, out = [], seen = {};
    function reset() { S = { w: (S && S.w) || 2, x: 1.1, h: 0, drag: null, last: null, hold: 0, holding: false }; }
    reset();
    function cx0() { return X0 + S.x * PXM; }
    function cy0() { return BASE - R - S.h * PXM; }
    function finishSeg() {
      var d = S.drag; S.drag = null; if (!d || !d.axis) return;
      if (d.axis === 'y') {
        S.h = Math.round(S.h * 10) / 10; var dh = Math.round((S.h - d.h) * 10) / 10; if (dh <= 0) return;
        seen.up = 1; S.last = { k: 'up', d: dh, j: S.w * dh };
        out.push('<b style="color:#d97706">위로 ' + dh.toFixed(1) + ' m</b> 힘의 방향으로 ' + dh.toFixed(1) + ' m → ' + S.w + ' N × ' + dh.toFixed(1) + ' m = <b>' + num(S.w * dh) + '&nbsp;J</b>');
      } else {
        S.x = Math.round(S.x * 10) / 10; var dx = Math.round((S.x - d.x) * 10) / 10; if (!dx) return;
        var nm = dx < 0 ? '왼쪽' : '오른쪽';
        seen.side = 1; S.last = { k: 'side', d: Math.abs(dx), j: 0 };
        out.push('<b style="color:#d97706">' + nm + '으로 ' + Math.abs(dx).toFixed(1) + ' m</b> 힘의 방향(위)으로 0 m → <b>0&nbsp;J</b>');
      }
    }
    return {
      reset: function () { S = null; reset(); seen = {}; },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.holding) return false;
        var i;
        for (i = 0; i < 2; i++) if (inb(SEL[i], x, y)) { S.w = SEL[i].v; S.x = 1.1; S.h = 0; S.last = null; return false; }
        if (inb(HOLD, x, y)) { S.holding = true; S.hold = 0; S.last = null; return false; }
        if (Math.hypot(x - cx0(), y - (cy0() - 20)) < 110) { S.drag = { px: x, py: y, x: S.x, h: S.h, axis: null }; return true; }
        return false;
      },
      move: function (x, y) {
        var d = S.drag; if (!d) return;
        if (!d.axis) { var ax = Math.abs(x - d.px), ay = Math.abs(y - d.py); if (Math.max(ax, ay) < 14) return; d.axis = ax > ay ? 'x' : 'y'; S.last = null; }
        if (d.axis === 'y') S.h = Math.max(S.h, Math.min(.8, d.h + (d.py - y) / PXM));
        else S.x = Math.max(0, Math.min(1.5, d.x + (x - d.px) / PXM));
      },
      up: finishSeg,
      step: function (dt) {
        if (!S.holding) return;
        S.hold += dt * 3.4;
        if (S.hold >= 10) {
          S.hold = 10; S.holding = false; seen.hold = 1; S.last = { k: 'hold', d: 0, j: 0 };
          out.push('<b style="color:#d97706">10초 동안 들고 있기</b> 이동한 거리 0 m → <b>0&nbsp;J</b>');
        }
      },
      draw: function (c) {
        c.fillStyle = lg(c, 0, 0, 0, 760, [[0, '#2a1746'], [1, '#141030']]); c.fillRect(0, 0, 1120, 760);
        box(c, 30, 22, 690, 602, 26, lg(c, 0, 22, 0, 624, [[0, '#17375c'], [1, '#2a5a86']]), '#ff6b9d', 12);
        ln(c, 60, 90, 60, 560, 'rgba(255,255,255,.22)', 10);
        var i, rail = 66;
        ln(c, 46, rail, 704, rail, '#c9d2de', 12);
        box(c, 46, BASE, 658, 90, 12, lg(c, 0, BASE, 0, BASE + 90, [[0, '#ffd3e2'], [1, '#d9648f']]));
        [[160, 566, '#8fe3ff', '#1f9fd0'], [300, 576, '#c7ffb0', '#3fa84a'], [430, 570, '#ffc2f0', '#c04aa8'], [640, 578, '#8fe3ff', '#1f9fd0']].forEach(function (p) { plush(c, p[0], p[1], 36, ['#fff', p[2], p[3]]); });
        /* 높이 눈금: 처음 인형 바닥이 0 */
        ln(c, 92, BASE - .8 * PXM, 92, BASE, '#e8f0ff', 3);
        for (i = 0; i <= 8; i++) { var gy = BASE - i / 10 * PXM; ln(c, 92, gy, i % 2 ? 100 : 108, gy, '#e8f0ff', 3); if (i % 2 === 0) T(c, (i / 10).toFixed(1), 84, gy + 9, '#fff', 24, 'right', 800); }
        T(c, 'm', 92, BASE - .8 * PXM - 16, '#cfe0ff', 24, 'center', 800);
        var x = cx0(), y = cy0();
        ln(c, x, BASE, x, BASE + 2, '#fff', 2);
        plush(c, x, y, R);
        claw(c, x, y - R * .86, rail);
        var L = 30 + S.w * 22, top = y - R * .86;
        /* 힘: 집게가 인형에 작용한 힘(위) — 잡는 점에서 시작 */
        arr(c, x, top, x, top - L, '#ffd60a', 12); disc(c, x, top, 8, '#fff');
        arr(c, x, y + 6, x, y + 6 + L, '#ff7a6b', 12); disc(c, x, y + 6, 7, '#fff');
        T(c, '집게가 작용한 힘 ' + S.w + ' N', Math.max(230, Math.min(540, x)), Math.max(120, top - L - 14), '#ffd60a', 26, 'center', 900);
        box(c, x + 12, y - 20 + L, 130, 40, 10, 'rgba(5,10,18,.88)'); T(c, '중력 ' + S.w + ' N', x + 77, y + 9 + L, '#ff9a8c', 26, 'center', 900);
        if (S.drag && S.drag.axis) {
          if (S.drag.axis === 'y' && S.h > S.drag.h + .02) arr(c, x + 92, y + 40, x + 92, y - 60, '#64d2ff', 7, [14, 9]);
          if (S.drag.axis === 'x' && Math.abs(S.x - S.drag.x) > .02) { var d = S.x > S.drag.x ? 1 : -1; arr(c, x + d * 70, y - 20, x + d * 170, y - 20, '#64d2ff', 7, [14, 9]); }
        }
        /* 오른쪽 판 */
        T(c, '인형의 무게', 925, 68, '#cfe0ff', 30, 'center', 800);
        SEL.forEach(function (b) { btn(c, b, b.v + ' N', S.w === b.v ? '#0a66c2' : '#1f3149', S.w === b.v, 34); });
        box(c, 750, 210, 350, 250, 16, 'rgba(5,10,18,.9)', '#8ea6c4');
        T(c, '방금 한 조작에서', 925, 254, '#cfe0ff', 28, 'center', 800);
        T(c, '집게의 힘이 한 일', 925, 292, '#ffd60a', 30, 'center', 900, 330);
        T(c, S.last ? num(S.last.j) + ' J' : '? J', 925, 385, '#7cf29a', 72, 'center', 900);
        T(c, S.last ? (S.last.k === 'up' ? S.w + ' N × ' + S.last.d.toFixed(1) + ' m' : S.w + ' N × 0 m') : '조작을 마치면 나와요', 925, 436, '#fff', 30, 'center', 800, 330);
        box(c, 750, 480, 350, 144, 16, 'rgba(5,10,18,.9)', '#8ea6c4');
        T(c, '들고 있는 시간', 925, 524, '#cfe0ff', 28, 'center', 800);
        T(c, Math.floor(S.hold) + ' 초', 925, 594, '#fff', 56, 'center', 900);
        T(c, '집게를 위로 또는 옆으로 끌어요', 925, 672, '#ffd60a', 26, 'center', 900, 350);
        T(c, '점선 = 이동 방향', 925, 718, '#64d2ff', 26, 'center', 800, 350);
        btn(c, HOLD, S.holding ? '가만히 들고 있는 중…' : '10초 동안 가만히 들고 있기', S.holding ? '#2c3a4e' : '#c2410c', !S.holding, 34);
      }
    };
  }

  /* ================= 실험 3: 추로 말뚝 박기 ================= */
  function createPile() {
    var PM = 108, TOPY = 440, GROUND = 540, X = 360, WW = 150, WH = 70, CM = 8;
    var SEL = [100, 200].map(function (w, i) { return { x: 700 + i * 200, y: 96, w: 188, h: 92, v: w }; }), GO = { x: 700, y: 626, w: 388, h: 108 };
    var S, out = [], seen = {};
    function reset() { S = { w: (S && S.w) || 100, h: 0, phase: 0, t: 0, h0: 0, depth: 0, drag: null, v: 0 }; }
    reset();
    function fresh() { S.h = 0; S.phase = 0; S.depth = 0; }
    return {
      reset: function () { S = null; reset(); seen = {}; },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.phase === 1 || S.phase === 2) return false;
        var i;
        for (i = 0; i < 2; i++) if (inb(SEL[i], x, y)) { S.w = SEL[i].v; fresh(); return false; }
        if (inb(GO, x, y)) {
          if (S.phase === 3) fresh(); else if (S.h >= .5) { S.phase = 1; S.h0 = S.h; S.t = 0; }
          return false;
        }
        var wy = TOPY - S.h * PM;
        if (S.phase === 0 && Math.abs(x - X) < 130 && y > wy - WH - 60 && y < wy + 40) { S.drag = { y: y, h: S.h }; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) S.h = Math.max(0, Math.min(3, S.drag.h + (S.drag.y - y) / PM)); },
      up: function () { if (!S.drag) return; S.drag = null; S.h = Math.round(S.h * 2) / 2; },
      step: function (dt) {
        if (S.phase === 1) {
          S.t += dt * .7; S.h = S.h0 - 4.9 * S.t * S.t;
          if (S.h <= 0) { S.h = 0; S.phase = 2; S.t = 0; }
        } else if (S.phase === 2) {
          var J = S.w * S.h0, D = J / 40; S.t += dt; S.depth = D * Math.min(1, S.t / .45);
          if (S.t >= .45) {
            S.phase = 3; seen[S.w + '-' + S.h0] = 1;
            out.push('<b style="color:#d97706">' + S.w + ' N 추를 ' + S.h0.toFixed(1) + ' m</b> 들어 올린 일 ' + num(J) + ' J → 말뚝이 <b>' + num(D) + '&nbsp;cm</b> 박힘');
          }
        }
      },
      draw: function (c) {
        c.fillStyle = lg(c, 0, 0, 0, GROUND, [[0, '#1b4a7a'], [1, '#9ccbe6']]); c.fillRect(0, 0, 1120, GROUND);
        var sy = TOPY + S.depth * CM;
        stake(c, X, sy, GROUND);
        c.fillStyle = lg(c, 0, GROUND, 0, 760, [[0, '#8a6a43'], [1, '#4a3520']]); c.globalAlpha = .93; c.fillRect(0, GROUND, 1120, 220); c.globalAlpha = 1;
        ln(c, 0, GROUND, 1120, GROUND, '#c9a472', 5);
        var i; for (i = 0; i < 60; i++) disc(c, ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*1120), GROUND + 14 + ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*80), 3 + i % 4, 'rgba(50,32,16,.45)');
        ln(c, X - 110, 30, X - 110, GROUND, '#59616f', 16); ln(c, X + 110, 30, X + 110, GROUND, '#59616f', 16); box(c, X - 130, 14, 260, 28, 8, '#39404d'); disc(c, X, 40, 14, '#c9d2de');
        /* 높이 눈금: 말뚝 위가 0 */
        ln(c, 160, TOPY - 3 * PM, 160, TOPY, '#fff', 3);
        for (i = 0; i <= 6; i++) { var gy = TOPY - i / 2 * PM; ln(c, 160, gy, i % 2 ? 172 : 184, gy, '#fff', 3); if (i % 2 === 0) T(c, (i / 2) + ' m', 148, gy + 10, '#fff', 28, 'right', 900); }
        var y = TOPY - S.h * PM + (S.phase >= 2 ? S.depth * CM : 0);
        if (S.phase === 0) ln(c, X, 44, X, y - WH - 14, '#e8f0ff', 5);
        weight(c, X, y, WW, WH, S.w + ' N');
        if (S.drag && S.h > S.drag.h + .02) { arr(c, X + 130, y + 10, X + 130, y - 90, '#64d2ff', 7, [14, 9]); arr(c, X, y - WH - 16, X, y - WH - 30 - S.w * .4, '#ffd60a', 12); disc(c, X, y - WH - 16, 8, '#fff'); }
        if (S.phase === 0 && S.h === 0 && !S.drag) T(c, '추를 위로 끌어요', X, 680, '#ffd60a', 32, 'center', 900);
        /* 오른쪽 */
        box(c, 680, 22, 430, 184, 16, 'rgba(5,10,18,.9)', '#8ea6c4');
        T(c, '추의 무게', 895, 72, '#cfe0ff', 30, 'center', 800);
        SEL.forEach(function (b) { btn(c, b, b.v + ' N', S.w === b.v ? '#0a66c2' : '#1f3149', S.w === b.v, 34); });
        box(c, 680, 226, 430, 270, 16, 'rgba(5,10,18,.9)', '#8ea6c4');
        var hh = S.phase ? S.h0 : S.h;
        T(c, '들어 올린 높이', 895, 272, '#cfe0ff', 30, 'center', 800);
        T(c, (Math.round(hh * 2) / 2).toFixed(1) + ' m', 895, 334, '#fff', 56, 'center', 900);
        T(c, '말뚝이 박힌 깊이', 895, 400, '#cfe0ff', 30, 'center', 800);
        T(c, S.phase === 3 ? num(S.depth) + ' cm' : '? cm', 895, 466, '#7cf29a', 56, 'center', 900);
        btn(c, GO, S.phase === 3 ? '새 말뚝으로 다시' : S.phase ? '떨어지는 중…' : '추 놓기', S.phase === 3 || (!S.phase && S.h >= .5) ? '#c2410c' : '#2c3a4e', S.phase === 3 || (!S.phase && S.h >= .5), 36);
      }
    };
  }

  window.MV4 = { createPush: createPush, createClaw: createClaw, createPile: createPile, crate: crate, forklift: forklift, plush: plush, claw: claw, weight: weight, stake: stake, arr: arr };
})();
