/* 자극과 반응 4차시 「미각과 후각(혀와 코)」 · 혀와 코 그림과 실험 (전역 SE4, 글씨·뇌 그림은 SE1 을 빌림)
   SE4.head        : 얼굴을 옆에서 잘라 본 모형 (콧속·후각상피·입·혀·목·뇌·후각신경·미각신경)
   SE4.papilla     : 혀의 돌기를 잘라 크게 본 모습 (맛봉오리)
   SE4.bud         : 맛봉오리 하나를 크게 (맛세포·신경)
   SE4.epi         : 콧속 윗부분을 크게 (점액·후각세포·신경)
   SE4.createJuice : 눈을 가리고 주스 마시기 (코를 막을 때와 안 막을 때)
   SE4.createTongue: 혀의 돌기에 설탕·주스를 올려 보기 (침을 닦았을 때 비교)
   SE4.createSmell : 귤 껍질 통의 냄새 맡기 (뚜껑·거리·오래 맡기)
   과학 약속
   - 뇌로 가는 것은 물질이 아니라 신경을 따라 전달되는 자극(네모·마름모 점)이다.
   - 맛은 침에 녹은 물질이, 냄새는 점액에 녹은 기체 물질이 감각세포를 자극한다.
   - 입과 코는 뒤쪽에서 이어져 있다. 코를 막으면 공기가 흐르지 않아 입속의 기체가 후각상피까지 거의 가지 못한다.
   - 혀의 부위별 맛 구분(지도)은 그리지도 말하지도 않는다.
   - 알갱이·세포의 크기와 수, 시간은 알아보기 쉽게 바꾼 모형이다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, E = window.SE1, T = E.T, bx = E.box, dot = E.dot, lg = E.lg, rg = E.rg, pill = E.pill, rnd = E.rnd;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function path(c, p) { c.beginPath(); c.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 6) c.bezierCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3], p[i + 4], p[i + 5]); }
  function along(P, f) { var n = P.length - 1, i = Math.min(n - 1, Math.floor(f * n)), u = f * n - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * u, P[i][1] + (P[i + 1][1] - P[i][1]) * u]; }
  function line(c, P, w, col) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); P.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function btn(c, b, label, fill, lc, px) { bx(c, b.x, b.y, b.w, b.h, 20, fill, lc, 4); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 13, '#fff', px || 36, 'center', 900, b.w - 20); }
  /* 맛 물질 = 분홍 동그라미, 냄새 나는 기체 = 노란 마름모 (색 + 모양) */
  function taste(c, x, y, r) { dot(c, x, y, r, '#ff7aa8'); c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.stroke(); }
  function smellDot(c, x, y, r, a) { c.globalAlpha = a == null ? 1 : a; c.fillStyle = '#ffd60a'; c.strokeStyle = '#7a5a00'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, y - r * 1.3); c.lineTo(x + r, y); c.lineTo(x, y + r * 1.3); c.lineTo(x - r, y); c.closePath(); c.fill(); c.stroke(); c.globalAlpha = 1; }
  /* 신경을 따라가는 자극: 미각 = 분홍 네모, 후각 = 노란 마름모 */
  function pulses(c, P, t, n, kind, r) {
    r = r || 9;
    for (var i = 0; i < n; i++) {
      var p = along(P, (t * .5 + i / n) % 1);
      if (kind === 'taste') { bx(c, p[0] - r, p[1] - r, r * 2, r * 2, 3, '#ff3d7f', '#fff', 2.5); }
      else smellDot(c, p[0], p[1], r);
    }
  }
  function call(c, s, lx, ly, p, col, px) { c.strokeStyle = col || '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(lx, ly + (p[1] > ly ? 14 : -34)); c.lineTo(p[0], p[1]); c.stroke(); dot(c, p[0], p[1], 6, col || '#fff'); pill(c, s, lx, ly, col || '#fff', px || 34); }

  /* ================= 얼굴 단면 모형 (로컬 900×760, 왼쪽이 앞) ================= */
  var OLF = [[404, 300], [420, 268], [444, 240], [470, 222]];
  var TAS = [[470, 530], [560, 548], [640, 520], [668, 440], [640, 330], [588, 262]];
  var ORTHO = [[60, 470], [140, 448], [214, 412], [266, 366], [330, 326], [398, 318]];
  var RETRO = [[350, 505], [470, 492], [566, 486], [590, 420], [560, 352], [486, 318], [404, 316]];
  var FACE = [470, 14, 370, 20, 296, 76, 274, 170, 266, 214, 250, 232, 256, 262, 232, 300, 180, 350, 148, 386, 134, 412, 154, 430, 196, 434, 214, 436, 226, 446, 222, 458, 216, 472, 232, 484, 246, 492, 232, 500, 214, 508, 222, 526, 232, 540, 220, 560, 224, 594, 250, 620, 300, 640, 372, 640, 396, 668, 400, 712, 396, 752, 500, 752, 620, 752, 728, 752, 720, 660, 720, 608, 760, 560, 830, 480, 852, 372, 842, 250, 800, 90, 660, 14, 470, 14];
  /* o: clip(코 막음) · hi{epi,nerve,tnerve,tongue,cavity,brain} · brain(뇌 밝게) · t */
  function head(c, x, y, k, o) {
    o = o || {}; var H = o.hi || {}, i;
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round'; c.lineJoin = 'round';
    path(c, FACE); c.fillStyle = lg(c, 150, 0, 850, 700, [[0, '#e9bd9c'], [.55, '#d9a887'], [1, '#c4906f']]); c.fill(); c.strokeStyle = '#8a5540'; c.lineWidth = 4; c.stroke();
    /* 머리뼈 속 */
    path(c, [300, 170, 310, 60, 430, 40, 510, 40, 690, 40, 800, 150, 804, 280, 804, 330, 760, 340, 690, 318, 600, 290, 520, 290, 470, 262, 390, 252, 320, 262, 300, 170]); c.fillStyle = '#f2ddc4'; c.fill(); c.strokeStyle = '#a88462'; c.lineWidth = 3; c.stroke();
    E.brain(c, 548, 162, 1.42, !!o.brain);
    /* 콧속과 목구멍 (공기가 있는 곳) */
    path(c, [196, 426, 214, 396, 270, 300, 350, 286, 440, 272, 530, 296, 576, 350, 610, 396, 620, 460, 616, 520, 610, 600, 600, 680, 594, 752, 548, 752, 548, 680, 552, 610, 556, 556, 548, 500, 540, 460, 520, 442, 470, 440, 380, 434, 280, 436, 246, 438, 226, 434, 196, 426]);
    c.fillStyle = '#4a2c30'; c.fill(); c.strokeStyle = H.cavity ? '#9fd3ff' : '#8a4f48'; c.lineWidth = H.cavity ? 8 : 3; c.stroke();
    /* 콧속의 살 돌기 */
    [[262, 390, 440, 372], [312, 344, 450, 330]].forEach(function (q) { path(c, [q[0], q[1], q[0] + 30, q[1] - 22, q[2] - 40, q[3] - 16, q[2], q[3], q[2] - 40, q[3] + 6, q[0] + 40, q[1] + 8, q[0], q[1]]); c.fillStyle = '#c9837a'; c.fill(); });
    /* 입속 */
    path(c, [228, 486, 250, 466, 330, 458, 420, 462, 500, 464, 540, 470, 556, 500, 566, 540, 556, 590, 530, 600, 440, 610, 340, 608, 290, 596, 256, 560, 232, 530, 222, 500, 228, 486]); c.fillStyle = '#5a2a30'; c.fill();
    /* 이 */
    c.fillStyle = '#fbf6ea'; c.strokeStyle = '#a89a80'; c.lineWidth = 2;
    [[236, 462, 1], [240, 532, -1]].forEach(function (q) { c.beginPath(); c.moveTo(q[0], q[1]); c.quadraticCurveTo(q[0] + 22, q[1] - q[2] * 4, q[0] + 26, q[1]); c.quadraticCurveTo(q[0] + 24, q[1] + q[2] * 24, q[0] + 14, q[1] + q[2] * 28); c.quadraticCurveTo(q[0] + 2, q[1] + q[2] * 22, q[0], q[1]); c.fill(); c.stroke(); });
    /* 혀 */
    path(c, [268, 524, 284, 490, 340, 482, 400, 484, 476, 486, 520, 506, 538, 540, 556, 580, 548, 620, 540, 660, 500, 640, 420, 612, 360, 610, 316, 606, 286, 582, 272, 560, 262, 548, 262, 536, 268, 524]);
    c.fillStyle = rg(c, 390, 500, 10, 200, [[0, '#f08a8f'], [1, '#b9505c']]); c.fill(); c.strokeStyle = H.tongue ? '#ffd60a' : '#7c2f3a'; c.lineWidth = H.tongue ? 8 : 3; c.stroke();
    c.fillStyle = 'rgba(255,200,200,.55)'; for (i = 0; i < 24; i++) dot(c, 292 + i * 9.6, 493 - 5 * Math.sin(i / 23 * Math.PI) + (i % 2) * 3, 3, 'rgba(255,205,205,.75)');
    /* 입천장 (콧속과 입속 사이) */
    path(c, [236, 448, 300, 444, 420, 444, 500, 450, 530, 456, 548, 476, 546, 498, 530, 478, 510, 468, 470, 464, 380, 462, 300, 460, 244, 466, 236, 448]); c.fillStyle = '#e3b49c'; c.fill(); c.strokeStyle = '#8a5540'; c.lineWidth = 2.5; c.stroke();
    /* 신경 */
    line(c, TAS, H.tnerve ? 24 : 16, H.tnerve ? '#fff' : '#8a3050'); line(c, TAS, 11, '#f58ab0');
    line(c, OLF, H.nerve ? 30 : 22, H.nerve ? '#fff' : '#7a5a00'); line(c, OLF, 15, '#ffd95a');
    /* 후각상피: 콧속 윗부분 */
    path(c, [338, 291, 370, 282, 430, 278, 478, 289]); c.strokeStyle = H.epi ? '#fff' : '#8a6a10'; c.lineWidth = H.epi ? 30 : 24; c.stroke(); c.strokeStyle = '#f6b83c'; c.lineWidth = 16; c.stroke();
    /* 눈썹 · 눈(감음) · 입술 */
    c.strokeStyle = '#6b3f2c'; c.lineWidth = 7; c.beginPath(); c.moveTo(280, 224); c.quadraticCurveTo(302, 214, 326, 224); c.stroke(); c.lineWidth = 4; c.beginPath(); c.moveTo(282, 250); c.quadraticCurveTo(298, 260, 316, 250); c.stroke();
    c.fillStyle = '#c4666c'; path(c, [222, 458, 232, 452, 250, 462, 244, 474, 236, 480, 224, 474, 222, 458]); c.fill(); path(c, [214, 508, 228, 500, 246, 508, 240, 522, 230, 528, 216, 522, 214, 508]); c.fill();
    /* 코 막개 */
    if (o.clip) clip(c, 196, 414, 1);
    c.restore();
    function W(p) { return [x + p[0] * k, y + p[1] * k]; }
    function M(P) { return P.map(W); }
    return { W: W, nose: W([190, 410]), mouth: W([222, 495]), tongue: W([390, 500]), epi: W([405, 280]), nerve: W([446, 238]), tnerve: W([668, 440]), brain: W([548, 162]), throat: W([582, 470]), cavity: W([300, 390]), olf: M(OLF), tas: M(TAS), ortho: M(ORTHO), retro: M(RETRO) };
  }
  /* 코를 막는 집게 */
  function clip(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round';
    c.strokeStyle = '#1d6fb8'; c.lineWidth = 17; c.beginPath(); c.moveTo(-30, -28); c.quadraticCurveTo(14, -62, 44, -6); c.stroke(); c.beginPath(); c.moveTo(-30, -28); c.quadraticCurveTo(-44, 14, 0, 34); c.stroke();
    c.strokeStyle = '#7cc4ff'; c.lineWidth = 8; c.beginPath(); c.moveTo(-30, -28); c.quadraticCurveTo(14, -62, 44, -6); c.stroke(); c.beginPath(); c.moveTo(-30, -28); c.quadraticCurveTo(-44, 14, 0, 34); c.stroke();
    bx(c, 28, -20, 32, 28, 9, '#e7f3ff', '#1d6fb8', 4); bx(c, -8, 20, 32, 28, 9, '#e7f3ff', '#1d6fb8', 4); c.restore();
  }

  /* ================= 혀의 돌기 (로컬 620×470) =================
     o: saliva 0~1 · lit 맛봉오리 밝기 · hi{bud,papilla} */
  var BUDS = [[196, 196, -1], [202, 262, -1], [424, 196, 1], [418, 262, 1]];
  function onion(c, x, y, ang, k, lit, hi) {
    c.save(); c.translate(x, y); c.rotate(ang); c.scale(k, k);
    /* 로컬: 구멍이 −x 쪽 */
    path(c, [-22, 0, -16, -22, 6, -34, 24, -26, 44, -14, 44, 14, 24, 26, 6, 34, -16, 22, -22, 0]);
    c.fillStyle = lit > .1 ? 'rgb(255,' + Math.round(214 - 30 * lit) + ',' + Math.round(150 - 110 * lit) + ')' : '#f3d2a2'; c.fill(); c.strokeStyle = hi ? '#ffd60a' : '#7a4a20'; c.lineWidth = hi ? 6 : 2.5; c.stroke();
    c.strokeStyle = 'rgba(122,74,32,.8)'; c.lineWidth = 2; [-20, -10, 0, 10, 20].forEach(function (d) { c.beginPath(); c.moveTo(-21, d * .15); c.quadraticCurveTo(8, d * 1.4, 40, d * .55); c.stroke(); });
    [-12, 0, 12].forEach(function (d, i) { dot(c, 14 + (i % 2) * 8, d, 4.4, '#9a5a9a'); });
    dot(c, -22, 0, 4, '#4a2430'); c.restore();
  }
  function papilla(c, x, y, k, o) {
    o = o || {}; var H = o.hi || {}, sal = o.saliva == null ? 1 : o.saliva, i;
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round'; c.lineJoin = 'round';
    /* 침: 혀 위와 골 */
    if (sal > 0) { c.fillStyle = 'rgba(150,215,255,' + (.42 * sal) + ')'; path(c, [0, 108, 140, 92, 220, 88, 310, 92, 420, 96, 520, 92, 620, 108]); c.lineTo(620, 132); c.lineTo(500, 140); c.lineTo(468, 310); c.lineTo(150, 310); c.lineTo(120, 140); c.lineTo(0, 132); c.closePath(); c.fill(); c.strokeStyle = 'rgba(210,240,255,' + sal + ')'; c.lineWidth = 3; path(c, [0, 108, 140, 92, 220, 88, 310, 92, 420, 96, 520, 92, 620, 108]); c.stroke(); }
    /* 살 */
    path(c, [0, 138, 40, 126, 100, 126, 130, 148, 146, 170, 150, 270, 156, 292, 164, 312, 190, 312, 196, 292, 200, 250, 188, 200, 204, 156, 228, 122, 270, 126, 310, 126, 350, 126, 392, 122, 416, 156, 432, 200, 420, 250, 424, 292, 430, 312, 456, 312, 464, 292, 470, 270, 474, 170, 490, 148, 520, 126, 580, 126, 620, 138]);
    c.lineTo(620, 470); c.lineTo(0, 470); c.closePath(); c.fillStyle = lg(c, 0, 120, 0, 470, [[0, '#ee8d94'], [.45, '#d86b76'], [1, '#a94653']]); c.fill(); c.strokeStyle = H.papilla ? '#ffd60a' : '#7c2f3a'; c.lineWidth = H.papilla ? 7 : 3; c.stroke();
    var r = rnd(5); for (i = 0; i < 90; i++) dot(c, r() * 620, 330 + r() * 135, 2 + r() * 4, 'rgba(120,30,45,.25)');
    /* 신경 */
    var NV = [[240, 250], [262, 330], [308, 390], [360, 430], [460, 444], [620, 450]];
    BUDS.forEach(function (b) { var sx = b[0] - b[2] * 40; line(c, [[sx, b[1]], [310 + b[2] * 28, b[1] + 50], [310, 390], [360, 430]], 8, '#f9c9d8'); });
    line(c, [[310, 390], [360, 430], [460, 446], [622, 450]], 20, '#8a3050'); line(c, [[310, 390], [360, 430], [460, 446], [622, 450]], 13, '#f58ab0');
    /* 맛봉오리: 돌기 옆면 */
    BUDS.forEach(function (b, n) { onion(c, b[0] - b[2] * 17, b[1], b[2] < 0 ? 0 : Math.PI, 1, (o.lit && o.lit[n]) || 0, H.bud); });
    c.restore();
    function W(p) { return [x + p[0] * k, y + p[1] * k]; }
    return { W: W, papilla: W([310, 150]), bud: W([207, 196]), nerve: W([500, 446]), path: [W([256, 250]), W([310, 390]), W([360, 430]), W([460, 446]), W([620, 450])] };
  }
  /* 맛봉오리 하나를 크게: 가운데 (x,y) */
  function bud(c, x, y, k, o) {
    o = o || {}; var H = o.hi || {}, i;
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round';
    path(c, [-20, -170, -130, -140, -150, -20, -124, 70, -100, 140, -40, 160, 0, 160, 40, 160, 100, 140, 124, 70, 150, -20, 130, -140, 20, -170, 8, -174, -8, -174, -20, -170]);
    c.fillStyle = '#f7dcae'; c.fill(); c.strokeStyle = H.bud ? '#ffd60a' : '#7a4a20'; c.lineWidth = H.bud ? 10 : 4; c.stroke();
    [-2, -1, 0, 1, 2].forEach(function (n) {
      path(c, [n * 6, -164, n * 30, -110, n * 56, -40, n * 52, 20, n * 50, 80, n * 38, 130, n * 24, 146, n * 8, 130, n * 14, 70, n * 16, 20, n * 14, -40, n * 6, -110, n * 6, -164]);
      var on = o.lit && (n % 2 === 0);
      c.fillStyle = H.cell ? '#ffb45a' : on ? '#ffc25a' : (n % 2 ? '#eec690' : '#f0b27a'); c.fill(); c.strokeStyle = H.cell ? '#fff' : '#8a5a28'; c.lineWidth = H.cell ? 4 : 2.5; c.stroke();
      c.beginPath(); c.ellipse(n * 33, 46, 8, 15, -n * .12, 0, TAU); c.fillStyle = '#9a5a9a'; c.fill();
      c.strokeStyle = '#8a5a28'; c.lineWidth = 3; c.beginPath(); c.moveTo(n * 4, -166); c.lineTo(n * 7, -188); c.stroke();
    });
    for (i = -2; i <= 2; i++) line(c, [[i * 26, 142], [i * 14, 190], [0, 226]], 9, '#f9c9d8');
    line(c, [[0, 220], [30, 252], [110, 262]], 24, '#8a3050'); line(c, [[0, 220], [30, 252], [110, 262]], 16, '#f58ab0');
    c.restore();
    function W(p) { return [x + p[0] * k, y + p[1] * k]; }
    return { W: W, pore: W([0, -180]), cell: W([-40, 20]), nerve: W([70, 260]), path: [W([0, 140]), W([0, 224]), W([30, 252]), W([110, 262])] };
  }
  /* ================= 콧속 윗부분을 크게 (로컬 460×500, 위가 뇌 쪽) =================
     o: lit 0~1 · hi{mucus,cell,nerve} */
  var CELLX = [62, 146, 230, 314, 398];
  function epi(c, x, y, k, o) {
    o = o || {}; var H = o.hi || {}, lit = o.lit || 0, i;
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round'; c.lineJoin = 'round';
    bx(c, 0, 0, 460, 500, 16, '#3a2226', 0);
    /* 위쪽 뼈·살 */
    bx(c, 0, 0, 460, 92, 14, '#e6c9a8', 0); var r = rnd(11); for (i = 0; i < 40; i++) dot(c, 12 + r() * 436, 10 + r() * 72, 3 + r() * 5, 'rgba(150,110,70,.3)');
    /* 지지하는 세포 */
    for (i = 0; i <= 5; i++) { var sx = 20 + i * 84; path(c, [sx - 18, 92, sx - 6, 140, sx - 24, 210, sx - 20, 262, sx - 8, 270, sx + 8, 270, sx + 20, 262, sx + 24, 210, sx + 6, 140, sx + 18, 92, sx + 8, 92, sx - 8, 92, sx - 18, 92]); c.fillStyle = '#d9a68e'; c.fill(); c.strokeStyle = '#8a5540'; c.lineWidth = 2; c.stroke(); }
    /* 후각세포와 신경 */
    CELLX.forEach(function (cx0) {
      line(c, [[cx0, 140], [cx0 + (230 - cx0) * .18, 70], [cx0 + (230 - cx0) * .45, 0]], H.nerve ? 16 : 10, H.nerve ? '#fff' : '#7a5a00'); line(c, [[cx0, 140], [cx0 + (230 - cx0) * .18, 70], [cx0 + (230 - cx0) * .45, 0]], 6, '#ffd95a');
      path(c, [cx0 - 10, 140, cx0 - 30, 160, cx0 - 26, 200, cx0 - 9, 214, cx0 - 6, 236, cx0 - 9, 256, cx0 - 6, 270, cx0 - 2, 278, cx0 + 2, 278, cx0 + 6, 270, cx0 + 9, 256, cx0 + 6, 236, cx0 + 9, 214, cx0 + 26, 200, cx0 + 30, 160, cx0 + 10, 140, cx0 + 4, 134, cx0 - 4, 134, cx0 - 10, 140]);
      c.fillStyle = lit > .15 ? 'rgb(255,' + Math.round(196 - 30 * lit) + ',' + Math.round(120 - 90 * lit) + ')' : '#f0a04b'; c.fill(); c.strokeStyle = H.cell ? '#fff' : '#7a3f10'; c.lineWidth = H.cell ? 5 : 2.5; c.stroke(); dot(c, cx0, 176, 11, '#7a3f10');
    });
    /* 점액 */
    c.fillStyle = 'rgba(190,225,120,.34)'; path(c, [0, 268, 80, 262, 160, 276, 230, 268, 310, 262, 380, 278, 460, 268]); c.lineTo(460, 362); path(c, [460, 362, 380, 376, 300, 352, 230, 362, 160, 374, 80, 352, 0, 366]); c.closePath();
    c.beginPath(); c.moveTo(0, 268); c.bezierCurveTo(80, 262, 160, 276, 230, 268); c.bezierCurveTo(310, 262, 380, 278, 460, 268); c.lineTo(460, 362); c.bezierCurveTo(380, 376, 300, 352, 230, 362); c.bezierCurveTo(160, 374, 80, 352, 0, 366); c.closePath(); c.fill();
    c.strokeStyle = H.mucus ? '#eaff9a' : 'rgba(215,245,150,.85)'; c.lineWidth = H.mucus ? 9 : 3; c.stroke();
    /* 점액 속으로 뻗은 털 */
    CELLX.forEach(function (cx0) { [-18, -6, 6, 18].forEach(function (d) { c.strokeStyle = '#f7bd7a'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx0 + d * .25, 276); c.quadraticCurveTo(cx0 + d, 300, cx0 + d * 1.3, 328 + Math.abs(d) * .2); c.stroke(); }); });
    c.restore();
    function W(p) { return [x + p[0] * k, y + p[1] * k]; }
    return { W: W, mucus: W([400, 345]), cell: W([314, 180]), nerve: W([180, 40]), air: W([230, 440]) };
  }

  /* ---------- 컵 · 통 ---------- */
  function cup(c, x, y, k, col, label, dim) {
    c.save(); c.translate(x, y); c.scale(k, k); c.globalAlpha = dim ? .35 : 1; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(-42, -52); c.lineTo(42, -52); c.lineTo(31, 50); c.quadraticCurveTo(0, 60, -31, 50); c.closePath(); c.fillStyle = 'rgba(200,225,250,.18)'; c.fill();
    c.beginPath(); c.moveTo(-37, -26); c.lineTo(37, -26); c.lineTo(29, 47); c.quadraticCurveTo(0, 55, -29, 47); c.closePath(); c.fillStyle = col; c.fill();
    c.beginPath(); c.moveTo(-42, -52); c.lineTo(-31, 50); c.quadraticCurveTo(0, 60, 31, 50); c.lineTo(42, -52); c.strokeStyle = '#dcecff'; c.lineWidth = 5; c.stroke();
    c.beginPath(); c.ellipse(0, -52, 42, 9, 0, 0, TAU); c.stroke(); c.restore();
    if (label) T(c, label, x, y + 24 * k, '#3a2400', 36 * k, 'center', 900);
  }

  /* ================= 실험 1: 눈을 가리고 주스 마시기 ================= */
  var JUICE = ['사과주스', '복숭아주스'];
  function createJuice() {
    var S, out = [], seen = {}, K = .84, HX = -40, HY = 0, CUPS = [{ x: 862, y: 170 }, { x: 1022, y: 170 }], TRAY = { x: 790, y: 330, w: 310, h: 150 }, G1 = { x: 90, y: 666, w: 350, h: 82 }, G2 = { x: 470, y: 666, w: 350, h: 82 };
    var NOSE = [HX + 196 * K, HY + 414 * K], MOUTH = [HX + 222 * K, HY + 495 * K];
    function reset() { S = { clip: false, cpos: null, drag: null, pos: null, cup: -1, t: 0, start: -9, phase: 'idle', order: Math.random() < .5 ? [0, 1] : [1, 0], g: -1 }; }
    reset();
    function answer(g) {
      var real = S.order[S.cup], ok = g === real;
      S.g = g; S.phase = 'done';
      seen[(S.clip ? 'p' : 'o') + S.cup] = S.clip ? 'p' : 'o';
      out.push('컵 ' + '가나'[S.cup] + ' · 코를 <b>' + (S.clip ? '막음' : '안 막음') + '</b> → 고른 답 ' + JUICE[g] + ' · 실제 <b>' + JUICE[real] + '</b> <b style="color:#b58500">' + (ok ? '○' : '✗') + '</b> · ' + (S.clip ? '단맛·신맛만 느껴졌어요' : '맛과 냄새를 함께 느꼈어요'));
    }
    return {
      reset: reset,
      info: function () { var o = {}; Object.keys(seen).forEach(function (k) { o[seen[k]] = 1; }); return { n: Object.keys(o).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.phase === 'ask') { if (inb(G1, x, y)) answer(0); else if (inb(G2, x, y)) answer(1); if (S.phase === 'done') return false; }
        if (S.phase === 'drink') return false;
        var cp = S.clip ? NOSE : [TRAY.x + 100, TRAY.y + 82];
        if (Math.hypot(x - cp[0], y - cp[1]) < 80) { S.drag = 'clip'; S.pos = [x, y]; if (S.clip) { S.clip = false; S.phase = 'idle'; } return true; }
        for (var i = 0; i < 2; i++) if (Math.hypot(x - CUPS[i].x, y - CUPS[i].y) < 85) { S.drag = i; S.pos = [x, y]; S.phase = 'idle'; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag !== null) S.pos = [x, y]; },
      up: function () {
        if (S.drag === null) return; var p = S.pos;
        if (S.drag === 'clip') { if (Math.hypot(p[0] - NOSE[0], p[1] - NOSE[1]) < 140) S.clip = true; }
        else if (Math.hypot(p[0] - MOUTH[0], p[1] - MOUTH[1]) < 170) { S.cup = S.drag; S.start = S.t; S.phase = 'drink'; }
        S.drag = null; S.pos = null;
      },
      step: function (dt) { S.t += dt; if (S.phase === 'drink' && S.t - S.start > 3.6) S.phase = 'ask'; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var age = S.t - S.start, on = S.phase !== 'idle', i;
        var G = head(c, HX, HY, K, { clip: S.clip, brain: on && age > 2.4 });
        /* 눈가리개 */
        c.save(); c.translate(HX, HY); c.scale(K, K); c.fillStyle = '#2b3550'; path(c, [262, 226, 300, 214, 340, 222, 352, 240, 350, 270, 330, 280, 290, 276, 262, 270, 254, 260, 256, 236, 262, 226]); c.fill(); c.strokeStyle = '#8fa0c8'; c.lineWidth = 3; c.stroke(); c.restore();
        if (on) {
          /* 입속의 액체 */
          c.save(); c.globalAlpha = .9; c.fillStyle = '#f7b23c'; c.beginPath(); c.ellipse(HX + 390 * K, HY + 482 * K, 100 * K * Math.min(1, age), 13 * K, 0, 0, TAU); c.fill(); c.restore();
          if (age < 1) for (i = 0; i < 5; i++) { var q = along([MOUTH, G.tongue], (age * 1.6 + i * .15) % 1); taste(c, q[0], q[1], 7); }
          if (age > .7) for (i = 0; i < 8; i++) taste(c, HX + (310 + i * 24) * K, HY + (477 + 4 * Math.sin(S.t * 5 + i)) * K, 6.5);
          /* 냄새 나는 기체: 입 → 뒤쪽 → 콧속 윗부분 (코를 막으면 목구멍에서 거의 못 올라감) */
          if (age > .9) for (i = 0; i < 9; i++) { var f = (S.t * .34 + i / 9) % 1; if (age - .9 < f / .34 * .9) continue; if (S.clip) { var f2 = f * .3, p2 = along(G.retro, f2); smellDot(c, p2[0], p2[1] - Math.abs(Math.sin(S.t * 3 + i)) * 8, 8, .9); } else { var p3 = along(G.retro, f); smellDot(c, p3[0], p3[1] + Math.sin(S.t * 6 + i * 2) * 6, 8); } }
          if (age > 1.7) pulses(c, G.tas, S.t, 4, 'taste', 8);
          if (age > 2.2 && !S.clip) pulses(c, G.olf, S.t * 1.4, 3, 'smell', 9);
        }
        /* 컵과 집게 */
        T(c, '① 눈은 가렸어요', 942, 52, '#cfe0ff', 34, 'center', 900, 340);
        for (i = 0; i < 2; i++) { if (S.drag !== i) cup(c, CUPS[i].x, CUPS[i].y, 1, '#f2c14a', '', S.cup === i && on); pill(c, '컵 ' + '가나'[i], CUPS[i].x, CUPS[i].y + 108, '#fff', 34); }
        bx(c, TRAY.x, TRAY.y, TRAY.w, TRAY.h, 20, '#1c2d45', '#c9d2de', 3);
        if (!S.clip && S.drag !== 'clip') clip(c, TRAY.x + 92, TRAY.y + 82, 1.25);
        T(c, S.clip ? '코를 막음' : '코막개', TRAY.x + 240, TRAY.y + 90, '#9fd3ff', 34, 'center', 900, 124);
        if (typeof S.drag === 'number') cup(c, S.pos[0], S.pos[1], 1, '#f2c14a', '');
        if (S.drag === 'clip') clip(c, S.pos[0], S.pos[1], 1.25);
        /* 보기 · 안내 */
        bx(c, 778, 500, 330, 150, 18, 'rgba(255,255,255,.08)', 0);
        taste(c, 806, 534, 10); T(c, '맛을 내는 물질', 830, 546, '#ff9dc0', 31, 'left');
        smellDot(c, 806, 580, 11); T(c, '냄새 나는 기체', 830, 592, '#ffd60a', 31, 'left');
        bx(c, 798, 614, 17, 17, 3, '#ff3d7f', '#fff', 2); T(c, '네모 = 신경의 자극', 830, 634, '#fff', 30, 'left', 800, 270);
        if (S.phase === 'ask') { btn(c, G1, '사과주스 같아', '#0a66c2', '#fff'); btn(c, G2, '복숭아주스 같아', '#0a66c2', '#fff'); pill(c, '어느 주스일까?', 958, 704, '#ffd60a', 34); }
        else T(c, S.phase === 'drink' ? '마시는 중… 지켜봐요' : S.phase === 'done' ? (S.clip ? '코막개를 빼고도 마셔 봐요' : '코를 막고도 마셔 봐요') : '② 컵을 입으로 끌어 마셔요', 460, 716, '#ffd60a', 38, 'center', 900, 820);
        T(c, '옆에서 잘라 본 모형', 660, 40, 'rgba(255,255,255,.6)', 30, 'center', 700, 240);
      }
    };
  }

  /* ================= 실험 2: 혀의 돌기 ================= */
  function createTongue() {
    var S, out = [], seen = {}, PX = 20, PY = 190, K = 1.2;
    var SUGAR = { x: 865, y: 150 }, DROP = { x: 1030, y: 150 }, GAUZE = { x: 865, y: 330 };
    function reset() { S = { drag: null, pos: null, food: null, t: 0, start: 0, sal: 1, wipeT: -99, amt: [0, 0, 0, 0], told: false }; }
    reset();
    function sugar(c, x, y, s) { var h = 30 * s; bx(c, x - h, y - h, h * 2, h * 2, 6, lg(c, x - h, y - h, x + h, y + h, [[0, '#fff'], [1, '#cfd8e6']]), '#8a96aa', 2.5); var r = rnd(4); for (var i = 0; i < 14; i++) dot(c, x - h + 5 + r() * (h * 2 - 10), y - h + 5 + r() * (h * 2 - 10), 2, '#aab6cb'); }
    function dropper(c, x, y) { c.save(); c.translate(x, y); bx(c, -13, -62, 26, 40, 12, '#c0392b', '#7a1f14', 3); bx(c, -9, -24, 18, 56, 5, 'rgba(220,240,255,.4)', '#dcecff', 3); bx(c, -7, -4, 14, 34, 3, '#f2a23c', 0); c.beginPath(); c.moveTo(-9, 32); c.lineTo(0, 54); c.lineTo(9, 32); c.closePath(); c.fillStyle = '#f2a23c'; c.fill(); c.strokeStyle = '#dcecff'; c.lineWidth = 2.5; c.stroke(); c.restore(); }
    function gauze(c, x, y) { bx(c, x - 52, y - 34, 104, 68, 10, '#f4f1e8', '#a89a80', 3); c.strokeStyle = 'rgba(150,140,115,.6)'; c.lineWidth = 2; for (var i = -40; i <= 40; i += 16) { c.beginPath(); c.moveTo(x + i, y - 30); c.lineTo(x + i, y + 30); c.stroke(); } for (i = -20; i <= 20; i += 13) { c.beginPath(); c.moveTo(x - 48, y + i); c.lineTo(x + 48, y + i); c.stroke(); } }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var items = [['sugar', SUGAR], ['drop', DROP], ['gauze', GAUZE]];
        for (var i = 0; i < 3; i++) if (Math.hypot(x - items[i][1].x, y - items[i][1].y) < 75) { S.drag = items[i][0]; S.pos = [x, y]; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) S.pos = [x, y]; },
      up: function () {
        if (!S.drag) return; var p = S.pos, onT = p[0] > PX && p[0] < PX + 620 * K && p[1] > PY - 90 && p[1] < PY + 220 * K;
        if (onT) {
          if (S.drag === 'gauze') { S.sal = 0; S.wipeT = S.t; S.food = null; }
          else { S.food = { kind: S.drag, x: clamp(p[0], PX + 230 * K, PX + 390 * K), start: S.t, dry: S.sal < .5, done: false, tasteAt: null }; S.amt = [0, 0, 0, 0]; }
        }
        S.drag = null; S.pos = null;
      },
      step: function (dt) {
        S.t += dt;
        /* 닦은 침은 얼마 뒤 다시 나온다 */
        if (S.sal < 1 && S.t - S.wipeT > 4.5) S.sal = Math.min(1, S.sal + dt / 2.5);
        var f = S.food; if (!f) return;
        var liquid = f.kind === 'drop', ready = liquid ? S.t - f.start > .6 : S.sal > .6 && S.t - f.start > 1;
        if (ready && f.tasteAt === null) f.tasteAt = S.t;
        if (f.tasteAt !== null && !f.done && S.t - f.tasteAt > 2.2) {
          f.done = true; var key = f.kind + (f.dry ? 'd' : 'w'); seen[key] = 1;
          out.push('<b>' + (liquid ? '주스 한 방울' : '각설탕') + '</b> · ' + (f.dry ? '침을 닦은 혀' : '침이 있는 혀') + ' → ' + (liquid ? '이미 액체라서 <b style="color:#b58500">곧바로</b> 단맛' : f.dry ? '처음에는 맛이 거의 없고, <b style="color:#b58500">침이 다시 나와 녹은 뒤</b> 단맛' : '<b style="color:#b58500">침에 녹으면서</b> 곧 단맛'));
        }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var f = S.food, on = f && f.tasteAt !== null, lit = [0, 0, 0, 0], age = on ? S.t - f.tasteAt : 0, i;
        if (on) lit = [0, 1, 2, 3].map(function (n) { return clamp(age - .8 - n * .1, 0, 1); });
        var G = papilla(c, PX, PY, K, { saliva: S.sal, lit: lit });
        if (f) {
          var sy = PY + (122 - 24 * S.sal) * K;
          if (f.kind === 'sugar') { var left = on ? Math.max(.35, 1 - age / 7) : 1; sugar(c, f.x, sy - 24 * left, left); }
          else { c.fillStyle = 'rgba(242,162,60,.75)'; c.beginPath(); c.ellipse(f.x, sy - 4, 70, 17, 0, 0, TAU); c.fill(); }
          if (on) for (i = 0; i < 16; i++) {
            var b = BUDS[i % 4], tx = PX + (b[0] - b[2] * 17 + b[2] * 24) * K, ty = PY + b[1] * K, u = (age * .55 + i / 16) % 1;
            if (age < u / .55) continue;
            var mx = PX + (b[2] < 0 ? 135 : 485) * K, my = PY + 140 * K;
            var q = u < .5 ? along([[f.x, sy - 6], [mx, my]], u * 2) : along([[mx, my], [tx, ty]], (u - .5) * 2);
            taste(c, q[0] + Math.sin(i * 3 + S.t * 3) * 5, q[1], 7);
          }
        }
        if (on && age > 1.2) pulses(c, G.path.concat([[840, 650]]), S.t, 5, 'taste', 10);
        line(c, [G.path[4], [840, 650]], 16, 'rgba(245,138,176,.55)');
        if (on && age > 1.2) pulses(c, [G.path[4], [840, 650]], S.t, 2, 'taste', 10);
        E.brain(c, 930, 640, .78, on && age > 2);
        T(c, '뇌', 1060, 660, '#fff', 38);
        call(c, '혀의 돌기', PX + 140, 190, G.W([262, 130]), '#ffd2d6'); pill(c, S.sal > .6 ? '침' : S.sal > .05 ? '침이 다시 나와요' : '침을 닦은 혀', PX + 520, 190, '#aee0ff', 34);
        /* 도구 */
        if (S.drag !== 'sugar') sugar(c, SUGAR.x, SUGAR.y, 1.3); if (S.drag !== 'drop') dropper(c, DROP.x, DROP.y); if (S.drag !== 'gauze') gauze(c, GAUZE.x, GAUZE.y);
        pill(c, '각설탕', SUGAR.x, 244, '#fff', 34); pill(c, '주스 한 방울', DROP.x - 4, 244, '#ffc15a', 30); pill(c, '침 닦는 거즈', GAUZE.x + 20, 414, '#f4f1e8', 32);
        if (S.drag === 'sugar') sugar(c, S.pos[0], S.pos[1], 1.3); if (S.drag === 'drop') dropper(c, S.pos[0], S.pos[1]); if (S.drag === 'gauze') gauze(c, S.pos[0], S.pos[1]);
        T(c, '도구를 혀 위로 끌어다 놓아요', 390, 70, '#ffd60a', 40, 'center', 900, 700);
        T(c, '혀의 겉을 잘라 크게 본 모형 · 분홍 = 맛을 내는 물질', 390, 122, 'rgba(255,255,255,.7)', 30, 'center', 700, 740);
      }
    };
  }

  /* ================= 실험 3: 냄새 맡기 ================= */
  function createSmell() {
    var S, out = [], seen = {}, K = .7, HX = 170, HY = 70, ZX = 646, ZY = 24, ZK = 1;
    var LID = { x: 24, y: 640, w: 290, h: 96 }, SNIFF = { x: 342, y: 640, w: 320, h: 96 }, LONG = { x: 690, y: 640, w: 406, h: 96 };
    function reset() { S = { open: false, box: [90, 500], drag: false, t: 0, start: -99, mode: null, snap: null, done: true }; }
    reset();
    function nose() { return [HX + 196 * K, HY + 414 * K]; }
    function near() { var n = nose(); return Math.hypot(S.box[0] - n[0], S.box[1] - n[1]) < 190; }
    function go(mode) { if (!S.done) return; S.mode = mode; S.start = S.t; S.done = false; S.snap = { open: S.open, near: near() }; }
    function tin(c, x, y, open) {
      var i;
      bx(c, x - 62, y - 24, 124, 70, 14, lg(c, x - 62, 0, x + 62, 0, [[0, '#6b7b95'], [.4, '#c2d0e8'], [1, '#56657f']]), '#2b3650', 3);
      if (open) {
        c.fillStyle = '#2b3650'; c.beginPath(); c.ellipse(x, y - 24, 62, 15, 0, 0, TAU); c.fill();
        [[-24, -28, -.3], [20, -30, .4], [-2, -22, .1]].forEach(function (p) { c.save(); c.translate(x + p[0], y + p[1]); c.rotate(p[2]); c.fillStyle = '#f59a23'; c.strokeStyle = '#a85a08'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-28, 6); c.quadraticCurveTo(-6, -26, 30, -4); c.quadraticCurveTo(6, -6, -28, 6); c.fill(); c.stroke(); for (i = 0; i < 6; i++) dot(c, -16 + i * 7, -5 - (i % 2) * 3, 1.6, '#ffd08a'); c.restore(); });
      } else { bx(c, x - 70, y - 44, 140, 28, 12, lg(c, 0, y - 44, 0, y - 16, [[0, '#dbe6f8'], [1, '#8494b0']]), '#2b3650', 3); bx(c, x - 18, y - 58, 36, 16, 7, '#c2d0e8', '#2b3650', 3); }
      T(c, '귤 껍질 통', x, y + 92, '#ffc15a', 32);
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(LID, x, y)) { if (S.done) { S.open = !S.open; S.mode = null; } return false; }
        if (inb(SNIFF, x, y)) { go('sniff'); return false; }
        if (inb(LONG, x, y)) { go('long'); return false; }
        if (S.done && Math.hypot(x - S.box[0], y - S.box[1]) < 100) { S.drag = true; S.mode = null; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) S.box = [clamp(x, 75, 270), clamp(y, 150, 520)]; },
      up: function () { S.drag = false; },
      step: function (dt) {
        S.t += dt; if (S.done) return;
        if (S.t - S.start > (S.mode === 'long' ? 9 : 4.2)) {
          S.done = true; var s = S.snap, where = s.near ? '가까이' : '멀리', key, txt;
          if (!s.open) { key = 'closed'; txt = '<b>뚜껑 닫음</b> → 기체 물질이 코에 닿지 않아 <b style="color:#b58500">냄새가 안 나요</b>'; }
          else if (S.mode === 'long') { key = 'long' + where; txt = '<b>' + where + '에서 오래 맡음</b> → 기체는 계속 들어오는데 <b style="color:#b58500">냄새는 점점 약하게</b> 느껴져요'; }
          else { key = where; txt = '<b>뚜껑 열고 ' + where + '</b> → 콧속의 끈끈한 액체에 녹는 기체가 <b style="color:#b58500">' + (s.near ? '많고, 냄새가 진해요' : '적고, 냄새가 약해요') + '</b>'; }
          seen[key] = 1; out.push(txt);
        }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var run = S.mode !== null, age = S.t - S.start, s = S.snap, i;
        var amount = run && s.open ? (s.near ? 1 : .35) : 0;
        var fade = run && S.mode === 'long' ? clamp(1 - (age - 3) / 5, .15, 1) : 1;
        var arrive = run ? clamp((age - 1.4) / .8, 0, 1) : 0;
        var G = head(c, HX, HY, K, { brain: amount && arrive > .9 && fade > .4 });
        /* 통 둘레에 퍼지는 기체 */
        var bxp = S.box[0], byp = S.box[1];
        if (S.open) for (i = 0; i < 12; i++) { var u = (S.t * .28 + i / 12) % 1, a = -1.57 + Math.sin(i * 2.3) * 1.2; smellDot(c, bxp + Math.cos(a) * u * 110 + Math.sin(S.t * 2 + i) * 6, byp - 30 + Math.sin(a) * u * 110, 7, 1 - u); }
        /* 들이쉰 공기를 따라 콧속 윗부분으로 */
        if (amount) {
          var P = [[bxp + 20, byp - 50], G.ortho[1]].concat(G.ortho.slice(2)), n = Math.round(14 * amount);
          for (i = 0; i < n; i++) { var v = (S.t * .55 + i / n) % 1; if (age < v / .55) continue; var q = along(P, v); smellDot(c, q[0], q[1] + Math.sin(S.t * 5 + i * 2) * 5, 8); }
          if (arrive > .5) pulses(c, G.olf, S.t * 1.3, Math.max(1, Math.round((s.near ? 4 : 2) * fade)), 'smell', 6 + 4 * fade);
        }
        var Z = epi(c, ZX, ZY, ZK, { lit: amount * arrive * fade });
        /* 확대한 곳의 기체: 공기 → 점액에 녹음 */
        if (amount) {
          var m = Math.round(16 * amount);
          for (i = 0; i < m; i++) {
            var w = (S.t * .42 + i / m) % 1; if (age - 1 < w / .42) continue;
            var qx = 30 + (i * 97) % 400, qy = 490 - w * 175 + Math.sin(S.t * 4 + i) * 4;
            var p = Z.W([qx + Math.sin(S.t * 2 + i) * 12, qy]);
            smellDot(c, p[0], p[1], 9, qy < 345 ? .65 : 1);
          }
        }
        c.strokeStyle = '#9fd3ff'; c.lineWidth = 3; c.setLineDash([10, 8]); c.beginPath(); c.moveTo(G.epi[0], G.epi[1]); c.lineTo(ZX, ZY + 40); c.moveTo(G.epi[0], G.epi[1]); c.lineTo(ZX, ZY + 420); c.stroke(); c.setLineDash([]);
        c.beginPath(); c.arc(G.epi[0], G.epi[1], 44, 0, TAU); c.strokeStyle = '#9fd3ff'; c.lineWidth = 4; c.stroke();
        pill(c, '콧속 윗부분을 크게', 876, 564, '#9fd3ff', 32);
        pill(c, '감각세포', 1030, 196, '#ffb45a', 30); pill(c, '끈끈한 액체', 1018, 372, '#eaff9a', 30); pill(c, '공기', 1060, 494, '#cfe0ff', 30);
        tin(c, bxp, byp, S.open);
        smellDot(c, 672, 600, 11); T(c, '마름모 = 냄새 나는 기체', 692, 612, '#ffd60a', 30, 'left', 800, 420);
        if (run && !S.done && S.mode === 'long') pill(c, '계속 맡는 중 ' + Math.min(9, Math.floor(age) + 1), 330, 120, '#ffd60a', 34);
        T(c, '통을 끌어 코 가까이·멀리', 300, 60, '#ffd60a', 36, 'center', 900, 560);
        btn(c, LID, S.open ? '뚜껑 닫기' : '뚜껑 열기', '#5a4210', '#ffd60a');
        c.globalAlpha = S.done ? 1 : .45; btn(c, SNIFF, '숨 들이쉬기', '#0a66c2', '#fff'); btn(c, LONG, '오래 계속 맡기', '#14452a', '#7cf29a'); c.globalAlpha = 1;
      }
    };
  }

  window.SE4 = { head: head, clip: clip, papilla: papilla, bud: bud, epi: epi, cup: cup, pulses: pulses, taste: taste, smellDot: smellDot, along: along, line: line, call: call, createJuice: createJuice, createTongue: createTongue, createSmell: createSmell };
})();
