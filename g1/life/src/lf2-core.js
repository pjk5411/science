/* 생물의 구성과 다양성 2차시 「세포의 구조와 기능」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   LF2.createExplore : 세포 모형 탐험 — 돋보기를 끌어 입안 상피세포와 잎의 세포에서 구조를 찾음. 찾은 것이 표에 쌓이고, 두 세포를 다 찾으면 「없음」이 채워짐.
   LF2.createPress   : 눌러 보기 — 손잡이를 끌어 두 세포를 「같은 힘」으로 누름. 세포벽이 없는 쪽은 크게, 있는 쪽은 조금만 눌림.
   LF2.createJob     : 모양과 일 — 적혈구·신경세포·상피세포를 좁은 혈관·먼 신호 전달·표면 덮기에 끌어 넣어 봄.
   과학 약속
   - 모두 모형 그림(크기·두께·개수 비율은 실제와 다름). 마이토콘드리아·세포막은 학교 광학 현미경으로 또렷이 보기 어려움.
   - 핵·세포막·세포질·마이토콘드리아는 동물 세포와 식물 세포에 공통, 세포벽·엽록체는 식물 세포. 단, 엽록체가 없는 식물 세포도 있고, 사람의 다 자란 적혈구에는 핵과 마이토콘드리아가 없음.
   - 세포벽은 세포막 바깥. 「누르기」의 눌리는 정도는 비교용 모형 값.
   - 「모양과 일」은 모양을 비교하려는 모형. 실제로 세포를 다른 자리에 옮겨 쓰는 것이 아님.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2, F = 'px Pretendard Variable, Pretendard, system-ui';
  function rr(c, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + F; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function fit(c, s, x, y, mw, col, px, al, wt) { var p = px || 20; c.font = (wt || 700) + ' ' + p + F; while (p > 11 && c.measureText(s).width > mw) { p--; c.font = (wt || 700) + ' ' + p + F; } txt(c, s, x, y, col, p, al, wt); }
  function pill(c, s, x, y, col, px, bg) { px = px || 19; c.font = '800 ' + px + F; var w = c.measureText(s).width + 24; c.fillStyle = bg || 'rgba(10,14,22,.9)'; rr(c, x - w / 2, y - px * 1.2, w, px * 1.8, 12); c.fill(); txt(c, s, x, y, col, px, 'center', 800); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function hs(i) { var s = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); }
  function el(c, x, y, a, b, rot) { c.beginPath(); c.ellipse(x, y, a, b, rot || 0, 0, TAU); }

  /* ---------- 세포 속 구조 ---------- */
  function nucleus(c, x, y, r) { el(c, x, y, r, r * .9, .3); var g = c.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r); g.addColorStop(0, '#b9a2e8'); g.addColorStop(1, '#6d4fae'); c.fillStyle = g; c.fill(); c.strokeStyle = '#4a3282'; c.lineWidth = Math.max(1.5, r * .09); c.stroke(); c.fillStyle = '#4a3282'; el(c, x + r * .22, y + r * .12, r * .26, r * .23); c.fill(); }
  function mito(c, x, y, a, rot) { var b = a * .52; c.save(); c.translate(x, y); c.rotate(rot || 0); el(c, 0, 0, a, b); c.fillStyle = '#f08a4b'; c.fill(); c.strokeStyle = '#a84a1c'; c.lineWidth = Math.max(1.2, a * .09); c.stroke(); c.strokeStyle = '#ffd9bd'; c.lineWidth = Math.max(1, a * .09); c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); for (var i = 0; i <= 8; i++) { var px = -a * .7 + i * a * 1.4 / 8, py = (i % 2 ? -1 : 1) * b * .5; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); c.restore(); }
  function chloro(c, x, y, a, rot) { var b = a * .58; c.save(); c.translate(x, y); c.rotate(rot || 0); el(c, 0, 0, a, b); c.fillStyle = '#4fae49'; c.fill(); c.strokeStyle = '#21632a'; c.lineWidth = Math.max(1.2, a * .09); c.stroke(); c.strokeStyle = '#1f6b2b'; c.lineWidth = Math.max(1.5, a * .14); for (var i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(i * a * .42, -b * .42); c.lineTo(i * a * .42, b * .42); c.stroke(); } c.restore(); }

  /* 동물 세포(입안 상피세포 모형): 가운데 (x,y), 반지름 r. o.sh = 가로·세로 배율, o.only = 보일 것, o.plain = 안을 가림 */
  var AP = [[0, -1], [.62, -.86], [1.02, -.3], [.94, .42], [.56, .92], [-.12, 1.02], [-.74, .78], [-1.04, .14], [-.86, -.56], [-.44, -.94]];
  var AN = [-.2, -.18], AM = [[.47, -.4, .5], [-.47, .5, -.6], [.37, .56, .2], [.62, .14, 1.3]];
  function blobPath(c, x, y, rx, ry) { var P = AP.map(function (p) { return [x + p[0] * rx, y + p[1] * ry]; }), n = P.length; c.beginPath(); c.moveTo((P[n - 1][0] + P[0][0]) / 2, (P[n - 1][1] + P[0][1]) / 2); for (var i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n]; c.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } c.closePath(); }
  function animal(c, x, y, r, o) {
    o = o || {}; var sx = o.sx || 1, sy = o.sy || 1, rx = r * sx, ry = r * sy;
    blobPath(c, x, y, rx, ry); c.fillStyle = o.plain ? '#8b93a3' : '#f6d3d9'; c.fill(); c.strokeStyle = o.plain ? '#c3c9d4' : '#c0506a'; c.lineWidth = Math.max(2, r * .035); c.stroke();
    if (o.plain) return;
    nucleus(c, x + AN[0] * rx, y + AN[1] * ry, r * .24);
    AM.forEach(function (m) { mito(c, x + m[0] * rx, y + m[1] * ry, r * .15, m[2]); });
  }
  /* 식물 세포(잎 세포 모형): 왼쪽 위 (x,y), 크기 w×h. o.noChl = 엽록체 없음(양파 표피) */
  var PC = [[.14, .14, 0], [.39, .11, 0], [.63, .13, 0], [.86, .17, .5], [.9, .4, 1.57], [.89, .64, 1.57], [.82, .86, -.4], [.58, .88, 0], [.3, .87, 0], [.11, .62, 1.57], [.12, .4, 1.57]];
  var PN = [.29, .3], PM = [[.7, .37, .4], [.27, .7, -.5], [.62, .7, .9]];
  function plant(c, x, y, w, h, o) {
    o = o || {}; var k = Math.min(w, h), t = o.t || k * .065;
    rr(c, x, y, w, h, k * .12); c.fillStyle = o.plain ? '#8b93a3' : '#b7cd6b'; c.fill(); c.strokeStyle = o.plain ? '#c3c9d4' : '#6f8a30'; c.lineWidth = Math.max(2, k * .014); c.stroke();
    rr(c, x + t, y + t, w - 2 * t, h - 2 * t, k * .09); c.fillStyle = o.plain ? '#8b93a3' : (o.noChl ? '#f6f0d8' : '#e6f3cf'); c.fill(); if (!o.plain) { c.strokeStyle = '#c0506a'; c.lineWidth = Math.max(2, k * .012); c.stroke(); }
    if (o.plain) return;
    nucleus(c, x + PN[0] * w, y + PN[1] * h, k * .12);
    PM.forEach(function (m) { mito(c, x + m[0] * w, y + m[1] * h, k * .075, m[2]); });
    if (!o.noChl) PC.forEach(function (p) { chloro(c, x + p[0] * w, y + p[1] * h, k * .072, p[2]); });
  }
  /* ---------- 여러 가지 세포 ---------- */
  function rbc(c, x, y, r, sx, sy) { c.save(); c.translate(x, y); c.scale(sx || 1, sy || 1); el(c, 0, 0, r, r * .82); var g = c.createRadialGradient(0, 0, r * .1, 0, 0, r); g.addColorStop(0, '#e8766e'); g.addColorStop(.42, '#c93c3a'); g.addColorStop(.75, '#e0554c'); g.addColorStop(1, '#a82a2c'); c.fillStyle = g; c.fill(); c.strokeStyle = '#7e1a20'; c.lineWidth = Math.max(1, r * .06); c.stroke(); c.restore(); }
  /* 신경세포: 세포체 (x,y), 긴 돌기 끝 x+len */
  function neuron(c, x, y, r, len) {
    c.save(); c.strokeStyle = '#d7a93d'; c.lineCap = 'round';
    for (var i = 0; i < 6; i++) { var a = Math.PI * .45 + i * Math.PI * 1.1 / 5, ex = x + Math.cos(a) * r * 2.3, ey = y + Math.sin(a) * r * 2.3, mx = x + Math.cos(a + .25) * r * 1.4, my = y + Math.sin(a + .25) * r * 1.4; c.lineWidth = r * .24; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(mx, my, ex, ey); c.stroke(); c.lineWidth = r * .13; c.beginPath(); c.moveTo(mx, my); c.lineTo(mx + Math.cos(a - .7) * r, my + Math.sin(a - .7) * r); c.stroke(); }
    c.lineWidth = r * .3; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + len * .3, y + r * .5, x + len * .65, y - r * .5, x + len, y); c.stroke();
    c.lineWidth = r * .15; [-.9, 0, .9].forEach(function (q) { c.beginPath(); c.moveTo(x + len - 2, y); c.quadraticCurveTo(x + len + r * .5, y + q * r * .3, x + len + r * .9, y + q * r); c.stroke(); });
    el(c, x, y, r, r * .9); c.fillStyle = '#f4ce62'; c.fill(); c.strokeStyle = '#a87c1d'; c.lineWidth = Math.max(1, r * .08); c.stroke(); nucleus(c, x, y, r * .42); c.restore();
  }
  function epi(c, x, y, w, h) { rr(c, x, y, w, h, Math.min(w, h) * .12); c.fillStyle = '#f3b7a6'; c.fill(); c.strokeStyle = '#a9574a'; c.lineWidth = Math.max(1.5, w * .035); c.stroke(); nucleus(c, x + w / 2, y + h * .58, Math.min(w, h) * .2); }

  /* =====================================================================
     1. 세포 모형 탐험
     ===================================================================== */
  function createExplore() {
    var W = 1120, H = 760, R = 92, A = { x: 265, y: 282, r: 184 }, P = { x: 655, y: 88, w: 436, h: 388 }, T = 29;
    var NM = { nu: '핵', mem: '세포막', cy: '세포질', mi: '마이토콘드리아', wall: '세포벽', chl: '엽록체' }, ORD = ['nu', 'mem', 'cy', 'mi', 'wall', 'chl'];
    var LB = [
      { nu: [A.x - 55, A.y - 32], mem: [A.x, A.y - 192], cy: [A.x - 18, A.y + 96], mi: [A.x + 108, A.y - 74] },
      { nu: [P.x + 131, P.y + 120], mem: [P.x + 226, P.y + 359], cy: [P.x + 228, P.y + 202], mi: [P.x + 130, P.y + 264], wall: [P.x + 226, P.y], chl: [P.x + 360, P.y + 68] }];
    var S, logs = [];
    function reset() { S = { lx: 554, ly: 130, drag: null, found: [{}, {}], hold: 0, key: '', msg: '돋보기를 끌어 세포 위에 잠시 대 봐요', mt: 5, done: false }; }
    reset();
    function say(m) { S.msg = m; S.mt = 2.6; }
    function blobR(x, y) { var dx = (x - A.x) / A.r, dy = (y - A.y) / A.r; return Math.hypot(dx, dy); }
    function josa(k) { return k === 'mi' || k === 'chl' ? '를' : '을'; }
    function hit(x, y) {
      var rad = blobR(x, y), i;
      if (rad < 1.1) {
        if (Math.hypot(x - (A.x + AN[0] * A.r), y - (A.y + AN[1] * A.r)) < 44) return [0, 'nu'];
        for (i = 0; i < AM.length; i++) if (Math.hypot(x - (A.x + AM[i][0] * A.r), y - (A.y + AM[i][1] * A.r)) < 30) return [0, 'mi'];
        if (rad > .88) return [0, 'mem']; if (rad < .8) return [0, 'cy']; return null;
      }
      if (x > P.x - 12 && x < P.x + P.w + 12 && y > P.y - 12 && y < P.y + P.h + 12) {
        if (Math.hypot(x - (P.x + PN[0] * P.w), y - (P.y + PN[1] * P.h)) < 46) return [1, 'nu'];
        for (i = 0; i < PC.length; i++) if (Math.hypot(x - (P.x + PC[i][0] * P.w), y - (P.y + PC[i][1] * P.h)) < 27) return [1, 'chl'];
        for (i = 0; i < PM.length; i++) if (Math.hypot(x - (P.x + PM[i][0] * P.w), y - (P.y + PM[i][1] * P.h)) < 30) return [1, 'mi'];
        var d = Math.min(x - P.x, P.x + P.w - x, y - P.y, P.y + P.h - y);
        if (d < 14) return [1, 'wall']; if (d < T + 16) return [1, 'mem']; if (d > 80) return [1, 'cy'];
      }
      return null;
    }
    function count() { return Object.keys(S.found[0]).length + Object.keys(S.found[1]).length; }
    function down(x, y) { if (Math.hypot(x - S.lx, y - S.ly) < R + 26) { S.drag = [S.lx - x, S.ly - y]; return true; } if (y < 510) { S.lx = x; S.ly = y; S.drag = [0, 0]; return true; } return false; }
    function move(x, y) { if (!S.drag) return; S.lx = cl(x + S.drag[0], 40, W - 40); S.ly = cl(y + S.drag[1], 60, 500); }
    function up() { S.drag = null; }
    function step(dt) {
      if (S.mt > 0) S.mt -= dt; var h = hit(S.lx, S.ly);
      if (!h || S.found[h[0]][h[1]]) { S.hold = 0; S.key = ''; return; }
      var k = h.join(); if (k !== S.key) { S.key = k; S.hold = 0; } S.hold += dt;
      if (S.hold >= .7) { S.found[h[0]][h[1]] = 1; S.hold = 0; var who = h[0] ? '잎의 세포' : '입안 상피세포'; logs.push(who + ' · <b>' + NM[h[1]] + '</b>' + josa(h[1]) + ' 찾았어요'); say(who + '에서 ' + NM[h[1]] + ' 발견'); if (count() === 10 && !S.done) { S.done = true; logs.push('비교 · <b>세포벽·엽록체</b>는 잎의 세포에만 있었어요'); say('다 찾았어요. 표를 비교해 봐요'); } }
    }
    function cells(c, plain) { animal(c, A.x, A.y, A.r, { plain: plain }); plant(c, P.x, P.y, P.w, P.h, { plain: plain, t: T }); }
    function draw(c) {
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, W, H);
      txt(c, '입안 상피세포', A.x, 42, '#ffd0c8', 26, 'center', 900); txt(c, '잎의 세포', P.x + P.w / 2, 42, '#d5ecb0', 26, 'center', 900);
      cells(c, true);
      c.save(); c.beginPath(); c.arc(S.lx, S.ly, R, 0, TAU); c.clip(); c.fillStyle = '#0d1622'; c.fillRect(S.lx - R, S.ly - R, 2 * R, 2 * R); cells(c, false); c.restore();
      /* 손잡이·테 */
      c.strokeStyle = '#8a95a5'; c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(S.lx + R * .72, S.ly + R * .72); c.lineTo(S.lx + R * 1.12, S.ly + R * 1.12); c.stroke();
      c.lineWidth = 11; c.strokeStyle = '#dbe3ec'; c.beginPath(); c.arc(S.lx, S.ly, R + 4, 0, TAU); c.stroke();
      if (S.hold > .05) { c.strokeStyle = '#ffd60a'; c.lineWidth = 11; c.beginPath(); c.arc(S.lx, S.ly, R + 4, -TAU / 4, -TAU / 4 + TAU * cl(S.hold / .7, 0, 1)); c.stroke(); }
      [0, 1].forEach(function (i) { Object.keys(S.found[i]).forEach(function (k) { var q = LB[i][k]; pill(c, NM[k], q[0], q[1] + 6, '#ffe27a', 19); }); });
      /* 표 */
      var x0 = 14, y0 = 524, lw = 168, cw = (W - 28 - lw) / 6;
      c.fillStyle = 'rgba(255,255,255,.07)'; rr(c, x0, y0, W - 28, 226, 16); c.fill();
      ORD.forEach(function (k, j) { fit(c, NM[k], x0 + lw + cw * (j + .5), y0 + 44, cw - 10, '#fff', 22, 'center', 800); });
      ['입안 상피세포', '잎의 세포'].forEach(function (n, i) {
        var y = y0 + 66 + i * 76; fit(c, n, x0 + lw / 2, y + 44, lw - 16, i ? '#d5ecb0' : '#ffd0c8', 21, 'center', 800);
        ORD.forEach(function (k, j) { var bx = x0 + lw + cw * j + 6, on = S.found[i][k], none = S.done && !on; c.fillStyle = on ? 'rgba(124,242,154,.24)' : 'rgba(255,255,255,.06)'; rr(c, bx, y, cw - 12, 66, 12); c.fill(); if (on) txt(c, '있음', bx + cw / 2 - 6, y + 43, '#7cf29a', 22, 'center', 900); else if (none) txt(c, '없음', bx + cw / 2 - 6, y + 43, '#ff9f8a', 22, 'center', 900); });
      });
      if (S.mt > 0) pill(c, S.msg, W / 2, 508, '#ffe27a', 19);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: count() }; }, _: function () { return S; } };
  }

  /* =====================================================================
     2. 눌러 보기
     ===================================================================== */
  function createPress() {
    var W = 1120, H = 760, BASE = 620, TOP = 130, BOT = 500, KX = 560;
    var S, logs = [], total = 0;
    function reset() { S = { f: 0, drag: false, peak: 0 }; }
    reset();
    function ky() { return TOP + 80 + S.f * (BOT - TOP - 80); }
    function down(x, y) { if (Math.abs(x - KX) < 90 && Math.abs(y - ky()) < 80) { S.drag = true; return true; } return false; }
    function move(x, y) { if (!S.drag) return; S.f = cl((y - TOP - 80) / (BOT - TOP - 80), 0, 1); S.peak = Math.max(S.peak, S.f); }
    function up() { if (!S.drag) return; S.drag = false; if (S.peak >= .6) { total = 1; logs.push('같은 힘' + (S.peak > .9 ? '(가장 세게)' : '') + ' · 입안 상피세포는 <b>많이</b> 눌렸고, 잎의 세포는 <b>거의 그대로</b>였어요. 손을 떼자 되돌아왔어요'); } S.peak = 0; }
    function step(dt) { if (!S.drag && S.f > 0) S.f = Math.max(0, S.f - dt * 1.4); }
    function plate(c, x, y) { var g = c.createLinearGradient(0, y - 26, 0, y); g.addColorStop(0, '#c8d1dd'); g.addColorStop(1, '#8590a0'); c.fillStyle = g; rr(c, x - 190, y - 26, 380, 26, 8); c.fill(); c.fillStyle = '#6d7888'; c.fillRect(x - 10, y - 66, 20, 40); }
    function force(c, x, y) { if (S.f < .04) return; var L = 30 + 90 * S.f; c.strokeStyle = c.fillStyle = '#ffd60a'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y - 70 - L); c.lineTo(x, y - 90); c.stroke(); c.beginPath(); c.moveTo(x, y - 68); c.lineTo(x - 13, y - 92); c.lineTo(x + 13, y - 92); c.closePath(); c.fill(); }
    function draw(c) {
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#39414e'; c.fillRect(0, BASE, W, H - BASE); c.fillStyle = '#4a5464'; c.fillRect(0, BASE, W, 6);
      var ha = 300 * (1 - .46 * S.f), hp = 300 * (1 - .06 * S.f), rA = 150, wa = 1 + .34 * S.f;
      /* 처음 모양 점선 */
      c.setLineDash([10, 10]); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2.5; blobPath(c, 262, BASE - 153, rA, 150); c.stroke(); rr(c, 858 - 150, BASE - 300, 300, 300, 36); c.stroke(); c.setLineDash([]);
      animal(c, 262, BASE - ha / 2 * 1.02, rA, { sx: wa, sy: ha / 300 });
      var wp = 300 * (1 + .02 * S.f); plant(c, 858 - wp / 2, BASE - hp, wp, hp, {});
      plate(c, 262, BASE - ha); plate(c, 858, BASE - hp); force(c, 262, BASE - ha); force(c, 858, BASE - hp);
      txt(c, '입안 상피세포', 262, 674, '#ffd0c8', 28, 'center', 900); txt(c, '세포벽이 없어요', 262, 722, '#c7d2e0', 21, 'center', 700);
      txt(c, '잎의 세포', 858, 674, '#d5ecb0', 28, 'center', 900); txt(c, '세포벽이 있어요', 858, 722, '#c7d2e0', 21, 'center', 700);
      /* 손잡이 */
      c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(KX, TOP + 80); c.lineTo(KX, BOT); c.stroke();
      var y = ky(); c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(KX, y, 46, 0, TAU); c.fill(); txt(c, '▼', KX, y + 12, '#1d1d1f', 30, 'center', 900);
      txt(c, '아래로 끌기', KX, TOP - 50, '#ffe27a', 22, 'center', 800); txt(c, '(같은 힘)', KX, TOP - 10, '#ffe27a', 19, 'center', 700);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: total }; }, _: function () { return S; } };
  }

  /* =====================================================================
     3. 모양과 일
     ===================================================================== */
  function createJob() {
    var W = 1120, H = 760, ZY = [12, 196, 380], ZH = 172, CN = ['적혈구', '신경세포', '상피세포'], TR = [{ x: 200 }, { x: 560 }, { x: 920 }];
    var JOB = [['좁은 혈관을', '지나가기'], ['먼 곳까지', '신호 보내기'], ['표면을', '빈틈없이 덮기']], JN = ['좁은 혈관 지나가기', '먼 곳까지 신호 보내기', '표면 덮기'], GOOD = [0, 1, 2];
    var RES = [
      ['가운데가 오목한 원반 모양이라 잘 휘어서 지나갔어요', '길게 뻗은 가지가 좁은 입구에 걸렸어요', '네모난 모양이 좁은 입구에 걸렸어요'],
      ['신호가 건너편까지 닿지 않아요', '길게 뻗은 돌기를 따라 신호가 끝까지 갔어요', '신호가 건너편까지 닿지 않아요'],
      ['동그란 세포 사이에 틈이 생겨 새요', '가는 가지 사이에 큰 틈이 생겨 새요', '네모난 세포가 촘촘히 붙어 빈틈없이 덮었어요']];
    var S, logs = [], total = {}, clock = 0;
    function reset() { S = { z: [null, null, null], g: null }; }
    reset();
    function down(x, y) { for (var k = 0; k < 3; k++) if (Math.abs(x - TR[k].x) < 165 && y > 566) { S.g = { k: k, x: x, y: y }; return true; } return false; }
    function move(x, y) { if (S.g) { S.g.x = x; S.g.y = y; } }
    function up() { var g = S.g; if (!g) return; S.g = null; for (var i = 0; i < 3; i++) if (g.y > ZY[i] - 6 && g.y < ZY[i] + ZH + 6) { S.z[i] = { k: g.k, t: 0, said: false }; return; } }
    function step(dt) { clock += dt; S.z.forEach(function (z, i) { if (!z) return; z.t += dt; if (!z.said && z.t > 2.4) { z.said = true; var good = z.k === GOOD[i]; if (good) total[i] = 1; logs.push((good ? '○ ' : '✕ ') + JN[i] + ' · <b>' + CN[z.k] + '</b> · ' + RES[i][z.k]); } }); }
    function cell(c, k, x, y, s) { if (k === 0) rbc(c, x, y, 46 * s); else if (k === 1) neuron(c, x - 40 * s, y, 24 * s, 96 * s); else epi(c, x - 40 * s, y - 40 * s, 80 * s, 80 * s); }
    function tube(c, y) { c.beginPath(); c.moveTo(300, y - 56); c.bezierCurveTo(470, y - 56, 500, y - 25, 580, y - 25); c.lineTo(800, y - 25); c.bezierCurveTo(880, y - 25, 910, y - 56, 1080, y - 56); c.lineTo(1080, y + 56); c.bezierCurveTo(910, y + 56, 880, y + 25, 800, y + 25); c.lineTo(580, y + 25); c.bezierCurveTo(500, y + 25, 470, y + 56, 300, y + 56); c.closePath(); c.fillStyle = 'rgba(226,120,110,.2)'; c.fill(); c.strokeStyle = '#d9776c'; c.lineWidth = 6; c.stroke(); }
    function zone(c, i) {
      var y = ZY[i], my = y + ZH / 2, z = S.z[i];
      c.fillStyle = 'rgba(255,255,255,.06)'; rr(c, 12, y, W - 24, ZH, 16); c.fill();
      if (S.g) { c.setLineDash([12, 8]); c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.stroke(); c.setLineDash([]); }
      fit(c, JOB[i][0], 32, y + 66, 236, '#fff', 25, 'left', 900); fit(c, JOB[i][1], 32, y + 108, 236, '#fff', 25, 'left', 900);
      var u = z ? cl(z.t / 2.2, 0, 1) : 0;
      if (i === 0) { tube(c, my - 8); if (z) { if (z.k === 0) { var x = 350 + 680 * u, q = cl(1 - Math.max(0, Math.abs(x - 690) - 110) / 110, 0, 1); rbc(c, x, my - 8, 46, 1 + .34 * q, 1 - .5 * q); } else { var sx = 350 + Math.min(u * 2, 1) * (z.k === 1 ? 70 : 140) + (u > .5 ? Math.sin(z.t * 16) * 3 * Math.max(0, 2 - z.t) : 0); cell(c, z.k, sx, my - 8, 1); } } }
      else if (i === 1) { dotc(c, 330, my - 8, 14, '#7cc4ff'); dotc(c, 1040, my - 8, 14, '#7cc4ff'); txt(c, '발끝 쪽', 312, y + 36, '#bcd9ff', 18, 'left', 700); txt(c, '척수 쪽', 1062, y + 36, '#bcd9ff', 18, 'right', 700);
        if (z) { var reach; if (z.k === 1) { neuron(c, 372, my - 8, 24, 640 * cl(z.t / .8, .12, 1)); reach = 1040; } else { cell(c, z.k, 378, my - 8, .9); reach = 420; }
          if (z.t > .9) { var px = Math.min(reach, 330 + (z.t - .9) * 520); dotc(c, px, my - 8, 12 + 2 * Math.sin(z.t * 14), '#fff27a'); if (z.k !== 1 && px >= reach) txt(c, '✕', 450, my + 2, '#ff8a80', 28, 'left', 900); } } }
      else { c.strokeStyle = '#c9a28a'; c.lineWidth = 8; c.beginPath(); c.moveTo(300, y + 138); c.lineTo(1080, y + 138); c.stroke();
        if (z) { var n = Math.round(u * 10);
          for (var j = 0; j < n; j++) { var cx = 340 + j * 78; if (z.k === 2) epi(c, cx - 39, y + 76, 78, 58); else if (z.k === 0) rbc(c, cx, y + 104, 29); else if (j % 2 === 0) neuron(c, cx, y + 106, 13, 70); }
          if (z.t > 2.2) for (j = 0; j < 22; j++) { var fx = 340 + j * 33.4, gap = z.k === 2 ? false : z.k === 0 ? Math.abs(((fx - 340 + 39) % 78) - 39) > 24 : Math.abs(((fx - 340 + 78) % 156) - 78) > 34, p = (clock * .7 + hs(j)) % 1, floor = gap ? y + 164 : y + 72, fy = y + 8 + p * (floor - y - 8); if (!gap && p > .72) fy = floor - (p - .72) / .28 * 34; dotc(c, fx, fy, 6, '#9fd3ff'); } } }
      if (z && z.said) { var good = z.k === GOOD[i]; txt(c, good ? '○' : '✕', 252, y + 40, good ? '#7cf29a' : '#ff8a80', 30, 'center', 900); }
    }
    function dotc(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
    function draw(c) {
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, W, H); for (var i = 0; i < 3; i++) zone(c, i);
      for (var k = 0; k < 3; k++) { c.fillStyle = 'rgba(255,255,255,.1)'; rr(c, TR[k].x - 165, 566, 330, 184, 18); c.fill(); if (!(S.g && S.g.k === k)) cell(c, k, TR[k].x, 640, 1.05); txt(c, CN[k], TR[k].x, 732, '#fff', 26, 'center', 900); }
      if (S.g) cell(c, S.g.k, S.g.x, S.g.y, 1.05);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: Object.keys(total).length }; }, _: function () { return S; } };
  }

  window.LF2 = { createExplore: createExplore, createPress: createPress, createJob: createJob, animal: animal, plant: plant, nucleus: nucleus, mito: mito, chloro: chloro, rbc: rbc, neuron: neuron, epi: epi, AN: AN, AM: AM, PN: PN, PM: PM, PC: PC };
})();
