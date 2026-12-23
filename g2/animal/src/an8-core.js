/* 동물과 에너지 8차시 「호흡운동의 원리」 · 가슴과 모형 그림, 실험 (전역 AN8)
   몸 윤곽은 2차시 AN2.bare, 심장 겉모습은 4차시 AN4.outside, 글씨·상자 도구는 AN1. 폐·가지 모양은 7차시 그림과 같다.
   AN8.chest(c, o)    : 마주 본 몸(600×900 좌표) 위에 갈비뼈·가로막·폐. o = {d, r : 0(날숨 끝)~1(들숨 끝), hi}
   AN8.bottle(c, m, o): 호흡운동 모형(460×660 좌표). m = 고무막 위치 -1(밀어 올림)~+1(당겨 내림)
   AN8.createModel    : 고무막을 끌어 병 속 공간·풍선·공기 흐름 보기
   AN8.createChest    : 가로막과 갈비뼈를 끌어 흉강·폐·공기 흐름 보기
   과학 약속
   - 폐는 근육이 없어 스스로 힘을 내어 부풀지 못한다. 가로막·갈비뼈가 움직여 흉강 부피가 바뀌고, 폐 부피가 따라 바뀌고, 그다음 공기가 드나든다.
   - 들숨: 갈비뼈 위로(앞·옆으로 벌어짐), 가로막 아래로(덜 볼록해짐). 가로막은 아래로 볼록해지지 않는다.
   - 공기 흐름은 부피가 변하는 동안에만 그린다. 움직임 크기는 과장.
   - 마주 본 사람이다(그 사람의 오른쪽 폐 = 화면 왼쪽, 세 덩이).
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185;
  function A() { return window.AN1; }
  function T(c, s, x, y, col, px, al, wt, max) { A().T(c, s, x, y, col, px, al, wt, max); }
  function box(c, x, y, w, h, r, f, l, lw) { A().box(c, x, y, w, h, r, f, l, lw); }
  function el(c, x, y, rx, ry, rot, f, l, lw) { A().el(c, x, y, rx, ry, rot, f, l, lw); }
  function rg(c, x, y, r0, r1, st) { return A().rg(c, x, y, r0, r1, st); }
  function lg(c, a, b, d, e, st) { return A().lg(c, a, b, d, e, st); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function spl(c, P, closed) {
    var n = P.length, g = function (i) { return closed ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]; };
    c.beginPath(); c.moveTo(P[0][0], P[0][1]);
    for (var i = 0; i < (closed ? n : n - 1); i++) { var a = g(i - 1), b = g(i), d = g(i + 1), e = g(i + 2); c.bezierCurveTo(b[0] + (d[0] - a[0]) / 6, b[1] + (d[1] - a[1]) / 6, d[0] - (e[0] - b[0]) / 6, d[1] - (e[1] - b[1]) / 6, d[0], d[1]); }
    if (closed) c.closePath();
  }
  function line(c, P, w, col) { spl(c, P, false); c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); }

  /* ================= 가슴 (몸 좌표) ================= */
  var LUNG_R = [[292, 316], [262, 328], [230, 350], [204, 390], [185, 446], [173, 508], [172, 564], [192, 574], [228, 553], [264, 546], [298, 558], [307, 522], [302, 474], [299, 420], [300, 362], [299, 330]];
  var LUNG_L = [[348, 316], [378, 328], [410, 352], [436, 394], [454, 450], [465, 510], [468, 566], [448, 576], [420, 558], [392, 556], [381, 542], [394, 522], [387, 488], [362, 470], [346, 436], [341, 372], [341, 332]];
  var FIS = [[[190, 432], [224, 426], [262, 434], [301, 446]], [[175, 476], [206, 498], [238, 524], [274, 549]], [[461, 470], [440, 494], [416, 522], [396, 554]]];
  var BR = [
    [[[320, 380], [296, 408], [270, 428]], 15], [[[320, 380], [350, 406], [390, 420]], 13],
    [[[282, 418], [262, 390], [238, 382]], 9], [[[270, 428], [250, 452], [240, 478], [226, 494]], 10], [[[258, 440], [236, 450], [206, 466]], 7],
    [[[270, 428], [262, 466], [244, 500], [226, 528]], 8], [[[378, 418], [396, 396], [414, 372]], 9], [[[390, 420], [414, 452], [424, 486], [432, 512]], 9]
  ];
  var THROAT = [[308, 172], [316, 198], [313, 222], [315, 240]];
  var NASAL = [[214, 157], [228, 141], [254, 131], [290, 132], [312, 147], [322, 170], [320, 192], [306, 176], [288, 164], [250, 163], [226, 167]];
  var BASE = null;
  function base() {
    if (!BASE) {
      BASE = document.createElement('canvas'); BASE.width = 1200; BASE.height = 1800;
      var g = BASE.getContext('2d'); g.scale(2, 2); window.AN2.bare(g);
      spl(g, NASAL, true); g.fillStyle = '#c96a72'; g.fill(); g.strokeStyle = '#8d3a45'; g.lineWidth = 2.2; g.stroke();
      line(g, [[216, 158], [240, 148], [270, 145], [298, 150], [312, 168]], 7, '#7a2b36');
      line(g, THROAT, 17, '#8d3a45'); line(g, THROAT, 11, '#d98a86');
    }
    return BASE;
  }
  /* d(가로막 내려간 정도) · r(갈비뼈 올라간 정도)에 따라 폐 점을 옮김: 위 끝은 고정 */
  function lungMap(d, r) {
    var sx = 1 + .11 * (r - .5), sy = .90 + .14 * d, up = -9 * (r - .5);
    return function (p) { return [320 + (p[0] - 320) * sx, 316 + (p[1] - 316) * sy + (p[1] > 320 ? up * .5 : 0)]; };
  }
  function diaPts(d, r) {
    var sx = 1 + .11 * (r - .5), X = function (x) { return 320 + (x - 320) * sx; }, ey = 612 - 14 * (r - .5);
    return [[X(164), ey], [X(196), 562 + 30 * d], [X(248), 530 + 36 * d], [320, 552 + 32 * d], [X(398), 542 + 36 * d], [X(446), 570 + 30 * d], [X(476), ey]];
  }
  var RIBS = [338, 372, 406, 440, 474, 508];
  function ribPath(i, side, r) {
    var y = RIBS[i], w = [86, 116, 138, 152, 161, 166][i], k = r - .5, lift = -26 * k, out = 15 * k;
    var sx = 320 + side * 17, sy = y + 22 - 11 * k;
    return [[320 + side * (w * .62 + out * .5), y - 20 + lift * .7], [320 + side * (w + out), y + 6 + lift], [320 + side * (w * .9 + out), y + 36 + lift], [320 + side * (w * .55 + out * .5), y + 45 + lift * .8], [sx, sy]];
  }
  function ribs(c, r, hi) {
    c.save(); c.globalAlpha = hi === 'rib' ? 1 : .8;
    for (var i = 0; i < RIBS.length; i++) [-1, 1].forEach(function (s) {
      var P = ribPath(i, s, r), bone = P.slice(0, 4), cart = [P[3], [(P[3][0] + P[4][0]) / 2, (P[3][1] + P[4][1]) / 2 + 3], P[4]];
      if (hi === 'rib') { line(c, P, 19, 'rgba(255,214,10,.45)'); }
      line(c, bone, 10, '#8a6a50'); line(c, bone, 7, '#f2e3c6'); line(c, cart, 8, '#6f8c99'); line(c, cart, 5.5, '#cfe3e8');
    });
    var up = -11 * (r - .5);
    spl(c, [[309, 330 + up], [320, 324 + up], [331, 330 + up], [329, 420 + up], [327, 520 + up], [320, 540 + up], [313, 520 + up], [311, 420 + up]], true);
    c.fillStyle = '#f2e3c6'; c.fill(); c.strokeStyle = '#8a6a50'; c.lineWidth = 2; c.stroke();
    c.restore();
  }
  function diaphragm(c, d, r, hi) {
    var P = diaPts(d, r);
    if (hi === 'dia') line(c, P, 34, 'rgba(255,214,10,.45)');
    line(c, P, 19, '#6e2430'); line(c, P, 14, '#c4545c'); line(c, P.map(function (p) { return [p[0], p[1] - 3]; }), 3, '#f0a2a6');
  }
  function lungs(c, d, r, hi) {
    var M = lungMap(d, r), R = LUNG_R.map(M), L = LUNG_L.map(M);
    [R, L].forEach(function (P) {
      spl(c, P, true); c.fillStyle = rg(c, P[3][0] + 40, P[3][1] + 60, 20, 190, [[0, 'rgba(255,190,190,.95)'], [.65, 'rgba(232,134,148,.95)'], [1, 'rgba(176,78,104,.96)']]); c.fill();
      c.strokeStyle = '#7d3348'; c.lineWidth = 2.6; c.stroke();
    });
    FIS.forEach(function (f) { line(c, f.map(M), 3.6, 'rgba(110,36,62,.85)'); });
    BR.forEach(function (b) { line(c, b[0].map(M), b[1] + 3, '#9a5a50'); });
    BR.forEach(function (b) { line(c, b[0].map(M), b[1], '#f6d3c0'); });
    var tr = [[315, 236], [319, 258], [320, 300], M([320, 384])];
    line(c, tr, 27, '#8f5248'); line(c, tr, 22, '#f2cdbc');
    c.strokeStyle = '#c58a7e'; c.lineWidth = 3.4; for (var y = 262; y < 376; y += 10) { c.beginPath(); c.moveTo(310, y - 1); c.quadraticCurveTo(320, y + 3, 330, y - 1); c.stroke(); }
    spl(c, [[303, 236], [315, 232], [328, 236], [329, 250], [320, 262], [309, 260], [302, 248]], true); c.fillStyle = '#e9bda9'; c.fill(); c.strokeStyle = '#8f5248'; c.lineWidth = 2.2; c.stroke();
    c.save(); c.translate(349 - 350 * .17, 522 - 500 * .17 + 22 * (d - .5)); c.scale(.17, .17); window.AN4.outside(c, 0); c.restore();
    if (hi === 'lung') [R, L].forEach(function (P) { spl(c, P, true); c.strokeStyle = 'rgba(255,214,10,.5)'; c.lineWidth = 14; c.stroke(); c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.stroke(); });
  }
  function cavity(c, d, r) {
    var k = r - .5, o = 15 * k, P = diaPts(d, r), up = -18 * k;
    var Q = [[320, 298], [266, 306], [220 - o * .5, 344 + up], [176 - o, 420 + up], [158 - o, 500 + up]].concat(P).concat([[482 + o, 500 + up], [464 + o, 420 + up], [420 + o * .5, 344 + up], [374, 306]]);
    spl(c, Q, true); c.fillStyle = 'rgba(255,214,10,.20)'; c.fill(); c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.setLineDash([12, 8]); c.stroke(); c.setLineDash([]);
  }
  /* 공기 알갱이: flow > 0 들어옴, < 0 나감, 0 이면 그리지 않음 */
  var AIR = [[150, 172], [190, 164], [222, 153], [250, 147], [284, 147], [304, 157], [314, 176], [316, 200], [313, 224], [318, 250], [320, 300], [320, 350]];
  function along(P, u) {
    var n = P.length - 1, i = Math.min(n - 1, Math.floor(u * n)), f = u * n - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f];
  }
  function flowDots(c, P, flow, t, n, rad) {
    if (!flow) return;
    for (var i = 0; i < n; i++) { var u = (i / n + t * .45) % 1; if (flow < 0) u = 1 - u; var q = along(P, u); el(c, q[0], q[1], rad, rad, 0, 'rgba(200,234,255,.98)', '#1668b0', 1.6); }
  }
  /* 방향 화살표 (작은 머리) */
  function arr(c, x1, y1, x2, y2, col, w) {
    var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.fill();
  }
  function chest(c, o) {
    o = o || {}; var d = o.d === undefined ? .5 : o.d, r = o.r === undefined ? .5 : o.r, hi = o.hi;
    c.drawImage(base(), 0, 0, 600, 900);
    lungs(c, d, r, hi); diaphragm(c, d, r, hi); ribs(c, r, hi);
    if (hi === 'cavity') cavity(c, d, r);
    if (o.flow) flowDots(c, AIR, o.flow, o.t || 0, 11, 6);
  }
  /* 움직임 방향 화살표: d·r 가 가려는 쪽 (+1 들숨, -1 날숨) */
  function moveArrows(c, dir, d, r) {
    var P = diaPts(d, r), col = '#ffd60a';
    [2, 4].forEach(function (i) { var x = P[i][0], y = P[i][1]; if (dir > 0) arr(c, x, y + 14, x, y + 54, col, 8); else arr(c, x, y + 56, x, y + 16, col, 8); });
    [-1, 1].forEach(function (s) { var q = ribPath(3, s, r)[1], x = q[0] + s * 18, y = q[1]; if (dir > 0) arr(c, x, y + 20, x + s * 12, y - 26, '#7cf29a', 8); else arr(c, x + s * 12, y - 26, x, y + 20, '#7cf29a', 8); });
  }

  /* ================= 호흡운동 모형 (460×660) ================= */
  function balloon(c, x, y, r, hi) {
    /* 입구(x,y)에서 아래로 늘어진 풍선 */
    var h = r * 2.25, w = r;
    c.beginPath(); c.moveTo(x - 9, y); c.bezierCurveTo(x - 11, y + h * .16, x - w, y + h * .24, x - w, y + h * .6); c.bezierCurveTo(x - w, y + h * .87, x - w * .55, y + h, x, y + h); c.bezierCurveTo(x + w * .55, y + h, x + w, y + h * .87, x + w, y + h * .6); c.bezierCurveTo(x + w, y + h * .24, x + 11, y + h * .16, x + 9, y); c.closePath();
    c.fillStyle = rg(c, x - w * .35, y + h * .45, 3, r * 1.7, [[0, '#ffd0d6'], [.45, '#f26d80'], [1, '#b8324d']]); c.fill(); c.strokeStyle = hi ? '#ffd60a' : '#7d1f35'; c.lineWidth = hi ? 6 : 2.5; c.stroke();
    el(c, x - w * .48, y + h * .5, w * .13, h * .13, .25, 'rgba(255,255,255,.55)');
    box(c, x - 12, y - 6, 24, 12, 5, '#c9dfee', '#4d6c84', 2);
  }
  /* m: 고무막 위치, o = {flow, t, hi:'tube'|'balloon'|'space'|'film', hide} */
  function bottle(c, m, o) {
    o = o || {}; var hi = o.hi, t = o.t || 0, mid = 540 + 82 * m, br = 50 + 22 * m;
    function wall() {   /* 바닥이 뚫린 병: 왼쪽 벽과 오른쪽 벽만 */
      c.beginPath(); c.moveTo(196, 76); c.lineTo(196, 112); c.bezierCurveTo(196, 150, 60, 160, 60, 236); c.lineTo(60, 514); c.quadraticCurveTo(60, 530, 66, 540);
      c.moveTo(394, 540); c.quadraticCurveTo(400, 530, 400, 514); c.lineTo(400, 236); c.bezierCurveTo(400, 160, 264, 150, 264, 112); c.lineTo(264, 76);
    }
    function space() {
      c.beginPath(); c.moveTo(264, 76); c.lineTo(196, 76); c.lineTo(196, 112); c.bezierCurveTo(196, 150, 60, 160, 60, 236); c.lineTo(60, 514); c.quadraticCurveTo(60, 530, 66, 540);
      c.bezierCurveTo(130, 540 + (mid - 540) * 1.34, 330, 540 + (mid - 540) * 1.34, 394, 540);
      c.quadraticCurveTo(400, 530, 400, 514); c.lineTo(400, 236); c.bezierCurveTo(400, 160, 264, 150, 264, 112); c.closePath();
    }
    function film() { c.beginPath(); c.moveTo(66, 540); c.bezierCurveTo(130, 540 + (mid - 540) * 1.34, 330, 540 + (mid - 540) * 1.34, 394, 540); }
    /* 병 속 공간 */
    space();
    c.fillStyle = hi === 'space' ? 'rgba(255,214,10,.30)' : 'rgba(150,205,240,.13)'; c.fill();
    /* 고무막 */
    film(); c.lineCap = 'round'; c.strokeStyle = hi === 'film' ? '#ffd60a' : '#2b6f7d'; c.lineWidth = hi === 'film' ? 26 : 14; c.stroke(); film(); c.strokeStyle = '#64c4cf'; c.lineWidth = 9; c.stroke();
    /* 빨대 (Y 모양) */
    var Y = [[[230, 14], [230, 204]], [[230, 196], [160, 262]], [[230, 196], [300, 262]]];
    Y.forEach(function (s) { line(c, s, 24, hi === 'tube' ? '#ffd60a' : '#4d6c84'); });
    Y.forEach(function (s) { line(c, s, 16, '#c9dfee'); });
    if (o.hide) { [160, 300].forEach(function (x) { el(c, x, 340, 62, 74, 0, '#1b2a3e', 'rgba(255,255,255,.4)', 3); T(c, '?', x, 362, '#cfe0ff', 62, 'center', 900); box(c, x - 12, 256, 24, 12, 5, '#c9dfee', '#4d6c84', 2); }); }
    else { balloon(c, 160, 262, br, hi === 'balloon'); balloon(c, 300, 262, br, hi === 'balloon'); }
    /* 병 벽(유리 느낌)과 마개 */
    wall(); c.strokeStyle = 'rgba(190,228,255,.9)'; c.lineWidth = 7; c.stroke();
    line(c, [[84, 250], [80, 370], [84, 488]], 9, 'rgba(255,255,255,.22)');
    box(c, 188, 58, 84, 26, 8, '#d98a3d', '#7a4a18', 3);
    box(c, 54, 530, 26, 20, 6, '#56606c'); box(c, 380, 530, 26, 20, 6, '#56606c');
    /* 손잡이 고리 */
    var ky = 540 + (mid - 540) * 1.0;
    line(c, [[230, ky + 6], [230, ky + 26]], 6, '#c9a26b');
    el(c, 230, ky + 46, 22, 22, 0, 'rgba(255,255,255,.08)', '#ffd60a', 9);
    if (o.flow) flowDots(c, [[230, -26], [230, 60], [230, 196]], o.flow, t, 6, 6.5);
  }
  function knobY(m) { return 540 + 82 * m + 46; }

  function canvasBase(c) { c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760); }

  /* ================= 실험 1: 모형의 고무막 ================= */
  function createModel() {
    var S, out = [], done = {}, K = .98, OX = 70, OY = 24;
    function reset() { S = { m: 0, prev: 0, drag: false, touched: false, t: 0, flow: 0, hold: 0 }; done = {}; }
    reset();
    return {
      reset: function () { out.length = 0; reset(); },
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) { var px = (x - OX) / K, py = (y - OY) / K; if (Math.abs(px - 230) > 130 || Math.abs(py - knobY(S.m)) > 70) return false; S.drag = true; S.dy = py - knobY(S.m); S.from = S.m; return true; },
      move: function (x, y) { if (!S.drag) return; var py = (y - OY) / K; S.m = clamp((py - S.dy - 586) / 82, -1, 1); if (Math.abs(S.m) > .06) S.touched = true; },
      up: function () {
        if (!S.drag) return; S.drag = false; var ch = S.m - S.from; if (Math.abs(ch) < .25) return;
        var k = ch > 0 ? 'down' : 'up'; done[k] = 1;
        out.push(ch > 0 ? '<b style="color:#ffd60a">고무막 ↓</b> 병 속 공간 커짐 → 풍선 커짐 → 공기 들어옴' : '<b style="color:#7cf29a">고무막 ↑</b> 병 속 공간 작아짐 → 풍선 작아짐 → 공기 나감');
      },
      step: function (dt) {
        S.t += dt; var v = S.m - S.prev; S.prev = S.m;
        if (Math.abs(v) > .004) { S.flow = v > 0 ? 1 : -1; S.hold = .18; } else if ((S.hold -= dt) <= 0) S.flow = 0;
      },
      draw: function (c) {
        canvasBase(c);
        c.save(); c.translate(OX, OY); c.scale(K, K); bottle(c, S.m, { flow: S.flow, t: S.t });
        if (!S.drag && !S.touched) { var y = knobY(S.m); arr(c, 292, y - 8, 292, y - 56, '#ffd60a', 7); arr(c, 292, y + 2, 292, y + 34, '#ffd60a', 7); }
        c.restore();
        box(c, 640, 16, 464, 728, 20, 'rgba(12,22,36,.96)', 'rgba(255,255,255,.25)', 3);
        T(c, '모형 관찰', 872, 74, '#cfe0ff', 40, 'center', 900);
        var on = S.touched, m = S.m;
        function bar(y, name, v, col) {
          T(c, name, 664, y, '#fff', 32, 'left', 800);
          box(c, 664, y + 18, 416, 34, 10, '#1b2a3e', 'rgba(255,255,255,.2)', 2);
          if (on) { box(c, 667, y + 21, 410 * v, 28, 8, col); c.fillStyle = '#fff'; c.fillRect(664 + 208 - 2, y + 12, 4, 46); }
          else T(c, '?', 872, y + 46, '#8b95a3', 30, 'center', 900);
        }
        bar(150, '병 속 공간', .5 + .4 * m, '#3f8fd0'); bar(270, '풍선 크기', .5 + .4 * m, '#f26d80');
        T(c, '가운데 흰 선 = 처음 크기', 872, 366, '#cfe0ff', 26, 'center', 700);
        box(c, 664, 400, 416, 150, 16, '#14263a', S.flow ? '#ffd60a' : 'rgba(255,255,255,.2)', 3);
        T(c, '빨대 속 공기', 872, 446, '#cfe0ff', 30, 'center', 800);
        T(c, !on ? '?' : S.flow > 0 ? '↓ 들어오는 중' : S.flow < 0 ? '↑ 나가는 중' : '멈춤', 872, 516, S.flow ? '#ffd60a' : '#fff', 46, 'center', 900, 390);
        T(c, '노란 고리를 잡고', 872, 610, '#fff', 30, 'center', 800); T(c, '아래 · 위로 끌어요', 872, 654, '#fff', 30, 'center', 800);
        box(c, 12, 12, 250, 38, 10, 'rgba(6,10,16,.85)'); T(c, '병 벽은 안 움직여요', 137, 40, '#cfe0ff', 24, 'center', 700, 236);
      }
    };
  }

  /* ================= 실험 2: 가로막과 갈비뼈 ================= */
  var VK = 1.22, VX = -70, VY = -6;
  function createChest() {
    var S, out = [], done = {};
    function reset() { S = { d: .5, r: .5, prev: .5, drag: null, touched: false, t: 0, flow: 0, hold: 0 }; done = {}; }
    reset();
    function P(x, y) { return [(x - VX) / VK, (y - VY) / VK]; }
    function knobD() { var q = diaPts(S.d, S.r)[3]; return [q[0], q[1] + 6]; }
    function knobR() { var q = ribPath(3, -1, S.r)[1]; return [q[0] - 4, q[1]]; }
    function sw(v) { return v > .62 ? 1 : v < .38 ? -1 : 0; }
    return {
      reset: function () { out.length = 0; reset(); },
      info: function () { return { n: (done.in ? 1 : 0) + (done.out ? 1 : 0) }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var q = P(x, y), a = knobD(), b = knobR();
        if (Math.hypot(q[0] - a[0], q[1] - a[1]) < 46) { S.drag = 'd'; S.y0 = q[1]; S.v0 = S.d; return true; }
        if (Math.hypot(q[0] - b[0], q[1] - b[1]) < 46) { S.drag = 'r'; S.y0 = q[1]; S.v0 = S.r; return true; }
        return false;
      },
      move: function (x, y) {
        if (!S.drag) return; var q = P(x, y), dy = q[1] - S.y0;
        if (S.drag === 'd') S.d = clamp(S.v0 + dy / 40, 0, 1); else S.r = clamp(S.v0 - dy / 40, 0, 1);
        S.touched = true;
      },
      up: function () {
        if (!S.drag) return; var w = S.drag; S.drag = null; if (Math.abs((w === 'd' ? S.d : S.r) - S.v0) < .2) return;
        var d = sw(S.d), r = sw(S.r); if (!d && !r) return;
        var v = .6 * (S.d - .5) + .4 * (S.r - .5);
        if (d > 0 && r > 0) done.in = 1; if (d < 0 && r < 0) done.out = 1;
        var head = '<b style="color:#ffd60a">가로막 ' + (d > 0 ? '↓' : d < 0 ? '↑' : '그대로') + ' · 갈비뼈 ' + (r > 0 ? '↑' : r < 0 ? '↓' : '그대로') + '</b> ';
        out.push(head + (d * r < 0 ? '서로 반대예요. 숨 쉴 때는 이렇게 움직이지 않아요' : v > .08 ? '흉강·폐 커짐 → 들숨' : v < -.08 ? '흉강·폐 작아짐 → 날숨' : '크기 변화가 거의 없어요'));
      },
      step: function (dt) {
        S.t += dt; var v = .6 * S.d + .4 * S.r, dv = v - S.prev; S.prev = v;
        if (Math.abs(dv) > .002) { S.flow = dv > 0 ? 1 : -1; S.hold = .18; } else if ((S.hold -= dt) <= 0) S.flow = 0;
      },
      draw: function (c) {
        canvasBase(c);
        c.save(); c.translate(VX, VY); c.scale(VK, VK); chest(c, { d: S.d, r: S.r, flow: S.flow, t: S.t });
        var a = knobD(), b = knobR(), p = 3 * Math.sin(S.t * 4);
        [[a, '#ffd60a'], [b, '#7cf29a']].forEach(function (k) {
          var q = k[0]; el(c, q[0], q[1], 19, 19, 0, 'rgba(6,10,16,.55)', k[1], 5);
          arr(c, q[0], q[1] - 1, q[0], q[1] - 15, '#fff', 3.5); arr(c, q[0], q[1] + 1, q[0], q[1] + 15, '#fff', 3.5);
          if (!S.touched) { c.setLineDash([7, 6]); c.strokeStyle = k[1]; c.lineWidth = 3; c.beginPath(); c.arc(q[0], q[1], 28 + p, 0, TAU); c.stroke(); c.setLineDash([]); }
        });
        c.restore();
        box(c, 640, 16, 464, 728, 20, 'rgba(12,22,36,.96)', 'rgba(255,255,255,.25)', 3);
        var on = S.touched, v = .6 * (S.d - .5) + .4 * (S.r - .5);
        function row(y, name, col, val) { box(c, 664, y, 416, 92, 14, '#14263a', col, 3); T(c, name, 684, y + 58, col, 34, 'left', 900); T(c, val, 1060, y + 58, '#fff', 34, 'right', 900, 220); }
        row(36, '● 가로막', '#ffd60a', !on ? '?' : sw(S.d) > 0 ? '내려감 ↓' : sw(S.d) < 0 ? '올라감 ↑' : '처음 자리');
        row(144, '● 갈비뼈', '#7cf29a', !on ? '?' : sw(S.r) > 0 ? '올라감 ↑' : sw(S.r) < 0 ? '내려감 ↓' : '처음 자리');
        T(c, '흉강과 폐의 크기', 872, 300, '#fff', 32, 'center', 800);
        box(c, 664, 322, 416, 40, 10, '#1b2a3e', 'rgba(255,255,255,.2)', 2);
        if (on) { box(c, 667, 325, 410 * (.5 + .8 * v), 34, 8, '#e28a9a'); c.fillStyle = '#fff'; c.fillRect(870, 316, 4, 52); } else T(c, '?', 872, 353, '#8b95a3', 32, 'center', 900);
        T(c, '흰 선 = 처음 크기', 872, 402, '#cfe0ff', 26, 'center', 700);
        box(c, 664, 432, 416, 140, 16, '#14263a', S.flow ? '#ffd60a' : 'rgba(255,255,255,.2)', 3);
        T(c, '숨관 속 공기', 872, 476, '#cfe0ff', 30, 'center', 800);
        T(c, !on ? '?' : S.flow > 0 ? '들어오는 중' : S.flow < 0 ? '나가는 중' : '멈춤', 872, 542, S.flow ? '#ffd60a' : '#fff', 46, 'center', 900, 390);
        T(c, '노란 · 초록 동그라미를', 872, 626, '#fff', 30, 'center', 800, 430); T(c, '아래 · 위로 끌어요', 872, 670, '#fff', 30, 'center', 800);
        box(c, 12, 704, 250, 38, 10, 'rgba(6,10,16,.85)'); T(c, '마주 본 사람 · 과장', 137, 732, '#cfe0ff', 24, 'center', 700, 236);
      }
    };
  }

  window.AN8 = { chest: chest, bottle: bottle, moveArrows: moveArrows, knobY: knobY, arr: arr, createModel: createModel, createChest: createChest };
})();
