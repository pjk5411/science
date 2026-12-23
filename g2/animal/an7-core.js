/* 동물과 에너지 7차시 「호흡계와 기체 교환」 · 공기의 길 그림과 실험 (전역 AN7)
   몸 윤곽은 2차시 AN2.bare, 심장 겉모습은 4차시 AN4.outside, 적혈구는 5차시 AN5.rbc, 글씨·상자 도구는 AN1.
   AN7.chest(c, o)   : 마주 본 몸(머리는 옆모습) 위에 코·숨관·숨관가지·폐 (몸 좌표 600×900)
   AN7.cluster(...)  : 가지 끝의 작은 공기주머니와 모세혈관
   AN7.createAir     : 공기 덩이를 끌어 코에서 작은 공기주머니까지
   AN7.createSplit   : 큰 원 하나와 작은 원 여럿의 테두리를 줄자로 펼쳐 재기
   AN7.createGas     : 혈액을 끌어 폐·온몸 조직 곁을 지나가며 알갱이가 건너는 것 보기
   과학 약속
   - 마주 본 사람이다. 그 사람의 오른쪽 폐(세 덩이)가 화면 왼쪽, 왼쪽 폐(두 덩이, 심장 자리가 파임)가 화면 오른쪽이다.
   - 오른쪽 숨관가지는 더 곧게 내려가고, 왼쪽 숨관가지는 더 옆으로 뻗는다.
   - 알갱이는 벽을 양쪽으로 모두 건넌다. 많은 쪽에서 적은 쪽으로 가는 알갱이가 더 많다. 알갱이 수·크기·빠르기는 모형이다.
   - 내쉰 숨에도 산소가 있고, 산소가 적은 혈액에도 산소는 남아 있다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185;
  function A() { return window.AN1; }
  function T(c, s, x, y, col, px, al, wt, max) { A().T(c, s, x, y, col, px, al, wt, max); }
  function box(c, x, y, w, h, r, f, l, lw) { A().box(c, x, y, w, h, r, f, l, lw); }
  function el(c, x, y, rx, ry, rot, f, l, lw) { A().el(c, x, y, rx, ry, rot, f, l, lw); }
  function rg(c, x, y, r0, r1, st) { return A().rg(c, x, y, r0, r1, st); }
  function lg(c, a, b, d, e, st) { return A().lg(c, a, b, d, e, st); }
  function rnd(s) { return A().rnd(s); }
  function name(c, s, x, y, px, col, line) { window.AN4.name(c, s, x, y, px, col, line); }
  function spl(c, P, closed) {
    var n = P.length, g = function (i) { return closed ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]; };
    c.beginPath(); c.moveTo(P[0][0], P[0][1]);
    for (var i = 0; i < (closed ? n : n - 1); i++) { var a = g(i - 1), b = g(i), d = g(i + 1), e = g(i + 2); c.bezierCurveTo(b[0] + (d[0] - a[0]) / 6, b[1] + (d[1] - a[1]) / 6, d[0] - (e[0] - b[0]) / 6, d[1] - (e[1] - b[1]) / 6, d[0], d[1]); }
    if (closed) c.closePath();
  }
  function line(c, P, w, col) { spl(c, P, false); c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); }

  /* ================= 가슴 속 (몸 좌표) ================= */
  var LUNG_R = [[292, 316], [262, 328], [230, 350], [204, 390], [185, 446], [173, 508], [172, 564], [192, 574], [228, 553], [264, 546], [298, 558], [307, 522], [302, 474], [299, 420], [300, 362], [299, 330]];
  var LUNG_L = [[348, 316], [378, 328], [410, 352], [436, 394], [454, 450], [465, 510], [468, 566], [448, 576], [420, 558], [392, 556], [381, 542], [394, 522], [387, 488], [362, 470], [346, 436], [341, 372], [341, 332]];
  var TRACHEA = [[315, 236], [319, 258], [320, 300], [320, 384]];
  var NASAL = [[214, 157], [228, 141], [254, 131], [290, 132], [312, 147], [322, 170], [320, 192], [306, 176], [288, 164], [250, 163], [226, 167]];
  var THROAT = [[308, 172], [316, 198], [313, 222], [315, 240]];
  /* 가지: [점들, 굵기] */
  var BR = [
    [[[320, 380], [296, 408], [270, 428]], 15], [[[320, 380], [350, 406], [390, 420]], 13],
    [[[282, 418], [262, 390], [238, 382]], 9], [[[270, 428], [250, 452], [240, 478], [226, 494]], 10], [[[258, 440], [236, 450], [206, 466]], 7],
    [[[270, 428], [262, 466], [244, 500], [226, 528]], 8], [[[378, 418], [396, 396], [414, 372]], 9], [[[390, 420], [414, 452], [424, 486], [432, 512]], 9]
  ];
  var TWIGS = [];
  function inPoly(P, x, y) { var h = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) h = !h; return h; }
  (function () {
    var r = 19, f = function () { r = (r * 16807) % 2147483647; return (r - 1) / 2147483646; };
    function grow(x, y, a, len, w, d, P) {
      var x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
      if (!inPoly(P, x2, y2) || !inPoly(P, x2 + Math.cos(a) * 6, y2 + Math.sin(a) * 6)) { x2 = x + Math.cos(a) * len * .5; y2 = y + Math.sin(a) * len * .5; if (!inPoly(P, x2, y2)) return; d = 0; }
      TWIGS.push([x, y, x2, y2, w, d === 0]);
      if (d > 0) { grow(x2, y2, a - .5 - f() * .35, len * .76, w * .68, d - 1, P); grow(x2, y2, a + .5 + f() * .35, len * .76, w * .68, d - 1, P); }
    }
    BR.forEach(function (b, i) {
      if (i < 2) return;
      var P = b[0], e = P[P.length - 1], p = P[P.length - 2], a = Math.atan2(e[1] - p[1], e[0] - p[0]), L = e[0] < 320 ? LUNG_R : LUNG_L;
      grow(e[0], e[1], a - .6, 27, 4.4, 2, L); grow(e[0], e[1], a + .6, 27, 4.4, 2, L);
      var m = P[Math.floor(P.length / 2)]; grow(m[0], m[1], a + (i % 2 ? 1.4 : -1.4), 24, 3.6, 2, L);
    });
  })();
  function lobe(c, P, t) {
    spl(c, P, true); c.fillStyle = rg(c, P[3][0] + 40, P[3][1] + 60, 20, 190, [[0, 'rgba(255,190,190,.9)'], [.65, 'rgba(232,134,148,.9)'], [1, 'rgba(176,78,104,.92)']]); c.fill();
    c.strokeStyle = '#7d3348'; c.lineWidth = 2.6; c.stroke();
  }
  var BASE = null;
  function paintChest(g) {
    window.AN2.bare(g);
    /* 콧속 · 목구멍 */
    spl(g, NASAL, true); g.fillStyle = '#c96a72'; g.fill(); g.strokeStyle = '#8d3a45'; g.lineWidth = 2.2; g.stroke();
    line(g, [[216, 158], [240, 148], [270, 145], [298, 150], [312, 168]], 7, '#7a2b36');
    line(g, [[234, 156], [256, 154], [282, 156]], 3.5, '#f0a2a6'); line(g, [[240, 140], [262, 137], [292, 141]], 3.5, '#f0a2a6');
    line(g, THROAT, 17, '#8d3a45'); line(g, THROAT, 11, '#d98a86');
    lobe(g, LUNG_R); lobe(g, LUNG_L);
    /* 폐의 갈라진 금: 오른쪽(화면 왼쪽) 2줄 = 세 덩이, 왼쪽(화면 오른쪽) 1줄 = 두 덩이 */
    function fis(P) { line(g, P, 4, 'rgba(110,36,62,.9)'); line(g, P.map(function (p) { return [p[0], p[1] + 3.5]; }), 1.6, 'rgba(255,214,214,.55)'); }
    fis([[190, 432], [224, 426], [262, 434], [301, 446]]); fis([[175, 476], [206, 498], [238, 524], [274, 549]]);
    fis([[461, 470], [440, 494], [416, 522], [396, 554]]);
  }
  function tubes(g) {
    g.lineCap = 'round';
    TWIGS.forEach(function (w) { g.beginPath(); g.moveTo(w[0], w[1]); g.lineTo(w[2], w[3]); g.strokeStyle = '#ffe3cf'; g.lineWidth = w[4]; g.stroke(); });
    TWIGS.forEach(function (w) { if (w[5]) [[0, 0], [4, -3], [3, 4]].forEach(function (o) { el(g, w[2] + o[0], w[3] + o[1], 3.3, 3.3, 0, '#ffd2c8', '#a85566', .9); }); });
    BR.forEach(function (b) { line(g, b[0], b[1] + 3, '#9a5a50'); });
    BR.forEach(function (b) { line(g, b[0], b[1], '#f6d3c0'); });
    line(g, TRACHEA, 27, '#8f5248'); line(g, TRACHEA, 22, '#f2cdbc');
    /* 연골 고리 */
    g.strokeStyle = '#c58a7e'; g.lineWidth = 3.4; for (var y = 262; y < 382; y += 10) { g.beginPath(); g.moveTo(310, y - 1); g.quadraticCurveTo(320, y + 3, 330, y - 1); g.stroke(); }
    /* 후두 */
    spl(g, [[303, 236], [315, 232], [328, 236], [329, 250], [320, 262], [309, 260], [302, 248]], true); g.fillStyle = '#e9bda9'; g.fill(); g.strokeStyle = '#8f5248'; g.lineWidth = 2.2; g.stroke();
  }
  function base() {
    if (!BASE) {
      BASE = document.createElement('canvas'); BASE.width = 1200; BASE.height = 1800;
      var g = BASE.getContext('2d'); g.scale(2, 2); paintChest(g); tubes(g);
      g.save(); g.translate(349 - 350 * .17, 522 - 500 * .17); g.scale(.17, .17); g.globalAlpha = .93; window.AN4.outside(g, 0); g.restore();
    }
    return BASE;
  }
  /* o = {hi:'all'|'nose'|'trachea'|'bronchi'|'lungs'|null} — 몸 좌표계(600×900)에서 그림 */
  function chest(c, o) {
    o = o || {}; c.drawImage(base(), 0, 0, 600, 900);
    var hi = o.hi; if (!hi) return;
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    function glowLine(P, w) { line(c, P, w, 'rgba(255,214,10,.45)'); line(c, P, 4, '#fff2a0'); }
    function ring(P) { spl(c, P, true); c.strokeStyle = 'rgba(255,214,10,.45)'; c.lineWidth = 12; c.stroke(); c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.stroke(); }
    if (hi === 'nose' || hi === 'all') ring(NASAL);
    if (hi === 'all') glowLine(THROAT, 20);
    if (hi === 'trachea' || hi === 'all') glowLine(TRACHEA, 34);
    if (hi === 'bronchi' || hi === 'all') BR.forEach(function (b) { glowLine(b[0], b[1] + 10); });
    if (hi === 'lungs' || hi === 'all') { ring(LUNG_R); ring(LUNG_L); }
    c.restore();
  }

  /* ================= 작은 공기주머니 ================= */
  var SACS = [[0, -.62, .46], [.6, -.34, .44], [.66, .34, .45], [.12, .66, .47], [-.56, .42, .44], [-.64, -.24, .45], [0, 0, .5]];
  function blob(c, x, y, r, seed) {
    var P = []; for (var i = 0; i < 11; i++) { var a = i * TAU / 11, k = 1 + .07 * Math.sin(i * 2.7 + seed * 1.9); P.push([x + Math.cos(a) * r * k, y + Math.sin(a) * r * k]); }
    spl(c, P, true);
  }
  /* (x,y) 가운데, R 전체 반지름. o = {t, caps, stem:false, cut:false} */
  function cluster(c, x, y, R, o) {
    o = o || {}; var t = o.t || 0, br = 1 + .025 * Math.sin(t * 1.6);
    c.save(); c.translate(x, y); c.scale(br, br);
    if (o.stem !== false) { line(c, [[-R * 1.55, -R * 1.2], [-R * 1.05, -R * .95], [-R * .45, -R * .4]], R * .34, '#8f5248'); line(c, [[-R * 1.55, -R * 1.2], [-R * 1.05, -R * .95], [-R * .45, -R * .4]], R * .25, '#f2cdbc'); }
    SACS.forEach(function (s, i) {
      blob(c, s[0] * R, s[1] * R, s[2] * R * 1.04, i);
      c.fillStyle = rg(c, s[0] * R - s[2] * R * .3, s[1] * R - s[2] * R * .35, 2, s[2] * R * 1.3, [[0, '#ffe6e2'], [.6, '#f4a9ab'], [1, '#c4606f']]); c.fill(); c.strokeStyle = '#8e3d4e'; c.lineWidth = Math.max(1.5, R * .022); c.stroke();
    });
    if (o.caps !== false) {
      /* 모세혈관 그물: 왼쪽(산소 적음, 어두운 빨강)에서 들어와 주머니 겉을 감싸고 오른쪽(산소 많음, 밝은 빨강)으로 나감 */
      var g = lg(c, -R, 0, R, 0, [[0, '#8a1538'], [.5, '#bd2334'], [1, '#f4453a']]), w = Math.max(2, R * .036), r = rnd(41);
      function vessel(P, wd) { line(c, P, wd + 2.4, 'rgba(80,8,20,.85)'); line(c, P, wd, g); }
      SACS.forEach(function (s, i) {
        var sx = s[0] * R, sy = s[1] * R, sr = s[2] * R * .92, a0 = r() * TAU;
        for (var k = 0; k < 2; k++) {
          var a = a0 + k * 1.9, p0 = [sx + Math.cos(a) * sr, sy + Math.sin(a) * sr], p3 = [sx + Math.cos(a + 2.6) * sr, sy + Math.sin(a + 2.6) * sr];
          var m1 = [sx + Math.cos(a + .7) * sr * .5 + (r() - .5) * sr * .3, sy + Math.sin(a + .7) * sr * .5], m2 = [sx + Math.cos(a + 1.9) * sr * .62, sy + Math.sin(a + 1.9) * sr * .62 + (r() - .5) * sr * .3];
          vessel([p0, m1, m2, p3], w);
          vessel([m1, [sx + (r() - .5) * sr * .5, sy + (r() - .5) * sr * .5], m2], w * .6);
        }
      });
      vessel([[-R * 1.6, R * .55], [-R * 1.2, R * .42], [-R * .82, R * .12], [-R * .62, -R * .2]], w * 2.6);
      vessel([[R * .7, R * .2], [R * .98, R * .42], [R * 1.22, R * .8], [R * 1.55, R * .92]], w * 2.6);
    }
    c.restore();
  }

  /* ================= 실험 1: 공기의 길 ================= */
  var PATH = [[206, 164], [222, 152], [246, 146], [280, 146], [303, 155], [314, 174], [316, 200], [313, 224], [316, 244], [320, 282], [320, 336], [320, 380], [300, 404], [280, 420], [264, 438], [248, 456], [240, 478], [228, 492], [214, 506]];
  var PTS = [], LEN = 0;
  (function () {
    for (var i = 0; i < PATH.length - 1; i++) {
      var a = PATH[i], b = PATH[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.ceil(L / 3));
      for (var j = 0; j < m; j++) { PTS.push({ x: a[0] + (b[0] - a[0]) * j / m, y: a[1] + (b[1] - a[1]) * j / m, s: LEN + L * j / m }); }
      LEN += L;
    }
    var e = PATH[PATH.length - 1]; PTS.push({ x: e[0], y: e[1], s: LEN });
  })();
  function at(s) { s = Math.max(0, Math.min(LEN, s)); var i = 0; while (i < PTS.length - 2 && PTS[i + 1].s < s) i++; var a = PTS[i], b = PTS[i + 1], f = (s - a.s) / ((b.s - a.s) || 1); return [a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f]; }
  function sAt(x, y) { var best = 0, bd = 1e9; PTS.forEach(function (p) { var d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; best = p.s; } }); return best; }
  var STOPS = [
    { k: 'nose', n: '콧속', s: sAt(246, 146), a: '콧속의 털과 끈끈한 액이 먼지를 거르고,', b: '공기를 따뜻하고 축축하게 해요.', say: '털과 끈끈한 액으로 먼지를 거르고 공기를 데우고 적셔요' },
    { k: 'trachea', n: '숨관', s: sAt(320, 320), a: 'C자 모양 연골이 받쳐 눌리지 않고,', b: '가는 털(섬모)이 먼지를 위로 밀어 올려요.', say: '연골이 받치고, 섬모가 먼지 묻은 끈끈한 액을 위로 밀어요' },
    { k: 'bronchi', n: '숨관가지', s: sAt(282, 419), a: '숨관이 두 갈래로 나뉘어', b: '양쪽 폐로 하나씩 들어가요.', say: '두 갈래로 나뉘어 양쪽 폐로 들어가요' },
    { k: 'twig', n: '더 가는 가지', s: sAt(243, 468), a: '폐 속에서 여러 번 갈라지며', b: '점점 가늘어져요.', say: '폐 속에서 거듭 갈라지며 가늘어져요' },
    { k: 'sac', n: '작은 공기주머니', s: LEN, a: '가지 끝마다 작은 공기주머니가 있고,', b: '가는 혈관이 둘러싸고 있어요.', say: '가지 끝의 주머니를 가는 혈관이 둘러싸요' }
  ];
  var VK = 1.22, VX = -70, VY = 14;
  function detail(c, k, t) {
    /* (0,0) ~ (380,330) 크게 보기 */
    var i, r = rnd(7);
    if (k === 'nose') {
      c.fillStyle = '#2a1a24'; c.fillRect(0, 0, 380, 330);
      spl(c, [[-20, 215], [90, 205], [200, 226], [300, 208], [400, 222], [400, 350], [-20, 350]], true); c.fillStyle = lg(c, 0, 200, 0, 330, [[0, '#f09aa0'], [1, '#a8434f']]); c.fill();
      for (i = 0; i < 4; i++) { var y = 268 + i % 2 * 30; line(c, [[-10, y], [90, y - 18], [200, y + 8], [300, y - 14], [390, y]], 9, '#8f1e2c'); line(c, [[-10, y], [90, y - 18], [200, y + 8], [300, y - 14], [390, y]], 5, '#e2483f'); if (i > 0) break; }
      line(c, [[-10, 212], [90, 200], [200, 221], [300, 203], [390, 217]], 13, 'rgba(190,230,180,.65)');
      for (i = 0; i < 16; i++) { var hx = 14 + i * 23 + r() * 8, hy = 208 + r() * 14, h = 60 + r() * 50; line(c, [[hx, hy], [hx + 8, hy - h * .5], [hx + 24 + Math.sin(t * 1.4 + i) * 5, hy - h]], 3, '#6b4a3a'); }
      for (i = 0; i < 12; i++) { var caught = i < 6, x = caught ? 40 + i * 58 : (i * 53 + t * 46) % 420 - 20, yy = caught ? 202 + (i % 3) * 6 : 50 + (i % 5) * 20 + Math.sin(t * 2 + i) * 6; el(c, x, yy, 6, 5, i, '#b9a27c', '#6b5a3e', 1.5); }
      for (i = 0; i < 9; i++) el(c, (i * 47 + t * 50) % 420 - 20, 36 + (i % 4) * 30, 4, 4, 0, 'rgba(255,255,255,.75)');
    } else if (k === 'trachea') {
      c.fillStyle = '#141d2b'; c.fillRect(0, 0, 380, 330);
      el(c, 100, 165, 86, 86, 0, '#d98f92', '#8d3a45', 4);
      c.beginPath(); c.arc(100, 165, 72, Math.PI * .72, Math.PI * 2.28); c.strokeStyle = '#8fb8d6'; c.lineWidth = 18; c.lineCap = 'round'; c.stroke(); c.strokeStyle = '#d6ecfa'; c.lineWidth = 8; c.stroke();
      el(c, 100, 165, 46, 46, 0, '#2a1a24', '#b95c68', 6);
      T(c, '자른 모습', 100, 296, '#cfe0ff', 26, 'center', 800);
      box(c, 208, 20, 160, 290, 14, '#2a1a24', '#8d3a45', 3);
      c.fillStyle = '#e28f95'; c.fillRect(304, 24, 60, 282);
      for (i = 0; i < 9; i++) el(c, 332, 42 + i * 31, 22, 14, 0, '#f0b0b2', '#a8505c', 2), el(c, 340, 42 + i * 31, 6, 6, 0, '#7a4a86');
      line(c, [[268, 26], [262, 100], [270, 180], [262, 300]], 12, 'rgba(190,230,180,.55)');
      for (i = 0; i < 27; i++) { var y2 = 30 + i * 10.2, w = Math.sin(t * 6 - i * .7); line(c, [[304, y2], [288, y2 - 3 - w * 4], [272, y2 - 8 - w * 11]], 2.6, '#ffd9c8'); }
      for (i = 0; i < 4; i++) { var py = 290 - ((t * 26 + i * 68) % 260); el(c, 262, py, 7, 6, i, '#b9a27c', '#6b5a3e', 1.5); }
      T(c, '안쪽 벽', 250, 326, '#cfe0ff', 24, 'center', 800);
    } else if (k === 'bronchi' || k === 'twig') {
      c.fillStyle = '#14202f'; c.fillRect(0, 0, 380, 330);
      c.save(); var sc = k === 'bronchi' ? 1.55 : 3.1, cx0 = k === 'bronchi' ? 320 : 232, cy0 = k === 'bronchi' ? 420 : 486;
      c.translate(190, 165); c.scale(sc, sc); c.translate(-cx0, -cy0); c.drawImage(base(), 0, 0, 600, 900); c.restore();
    } else {
      c.fillStyle = '#14202f'; c.fillRect(0, 0, 380, 330); cluster(c, 214, 188, 104, { t: t });
    }
  }
  function createAir() {
    var S, out = [], seen = {};
    function reset() { S = { s: 0, drag: false, t: 0, cur: null }; seen = {}; }
    reset();
    function P(x, y) { return [(x - VX) / VK, (y - VY) / VK]; }
    function forward(ns) {
      S.s = ns;
      STOPS.forEach(function (p, i) { if (ns >= p.s - 4 && !seen[p.k]) { seen[p.k] = 1; S.cur = p; out.push('<b style="color:#ffd60a">' + (i + 1) + ' ' + p.n + '</b> ' + p.say); } });
    }
    return {
      reset: function () { out.length = 0; reset(); },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) { var q = P(x, y), a = at(S.s); if (Math.hypot(q[0] - a[0], q[1] - a[1]) > 46) return false; S.drag = true; return true; },
      move: function (x, y) {
        if (!S.drag) return; var q = P(x, y), best = null, bd = 1e9;
        for (var s = Math.max(0, S.s - 40); s <= Math.min(LEN, S.s + 60); s += 3) { var a = at(s), d = Math.hypot(q[0] - a[0], q[1] - a[1]); if (d < bd) { bd = d; best = s; } }
        if (bd < 80) { forward(Math.max(best, 0)); STOPS.forEach(function (p) { if (seen[p.k] && Math.abs(best - p.s) < 26) S.cur = p; }); }
      },
      up: function () { S.drag = false; },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        c.save(); c.translate(VX, VY); c.scale(VK, VK); chest(c);
        /* 지나온 길 */
        if (S.s > 2) { c.beginPath(); var a0 = at(0); c.moveTo(a0[0], a0[1]); for (var s = 3; s <= S.s; s += 3) { var a = at(s); c.lineTo(a[0], a[1]); } c.strokeStyle = 'rgba(80,170,255,.9)'; c.lineWidth = 6; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); }
        if (S.s < LEN - 3) for (var i = 1; i <= 3; i++) { var g = at(S.s + 12 + i * 12); el(c, g[0], g[1], 4.4 - i * .6, 4.4 - i * .6, 0, 'rgba(255,255,255,' + (1 - i * .2) + ')', '#0a3a66', 1); }
        var q = at(S.s);
        [[0, 0, 11], [-8, 5, 8], [8, 4, 8], [0, -8, 7]].forEach(function (o) { el(c, q[0] + o[0], q[1] + o[1], o[2], o[2], 0, 'rgba(190,228,255,.95)'); });
        el(c, q[0], q[1], 7, 7, 0, '#fff');
        if (!S.drag && S.s < LEN - 3) { c.setLineDash([7, 6]); c.strokeStyle = '#ffd60a'; c.lineWidth = 3.4; c.beginPath(); c.arc(q[0], q[1], 24 + 2.5 * Math.sin(S.t * 4), 0, TAU); c.stroke(); c.setLineDash([]); }
        c.restore();
        var p = S.cur;
        box(c, 640, 16, 464, 728, 20, 'rgba(12,22,36,.96)', p ? '#ffd60a' : 'rgba(255,255,255,.25)', 3);
        T(c, p ? p.n : '크게 보기', 872, 76, p ? '#ffd60a' : '#cfe0ff', 44, 'center', 900, 430);
        c.save(); c.translate(682, 104); c.beginPath(); c.roundRect(0, 0, 380, 330, 14); c.clip();
        if (p) detail(c, p.k, S.t); else { c.fillStyle = '#14202f'; c.fillRect(0, 0, 380, 330); T(c, '?', 190, 200, '#5d6b7e', 110, 'center', 900); }
        c.restore();
        if (p) { T(c, p.a, 872, 480, '#fff', 28, 'center', 800, 436); T(c, p.b, 872, 522, '#fff', 28, 'center', 800, 436); }
        else { T(c, '흰 공기 덩이를 끌어', 872, 480, '#fff', 30, 'center', 800, 436); T(c, '흰 점을 따라가요', 872, 522, '#fff', 30, 'center', 800, 436); }
        STOPS.forEach(function (st, i) { var y = 548 + i * 38, on = !!seen[st.k]; box(c, 682, y, 380, 33, 9, on ? '#4a3d0c' : '#1b2a3e'); T(c, (i + 1) + '  ' + (on ? st.n : '?'), 872, y + 25, on ? '#fff' : '#8b95a3', 25, 'center', 800, 360); });
        box(c, 12, 700, 160, 38, 10, 'rgba(6,10,16,.85)'); T(c, '마주 본 사람', 92, 728, '#cfe0ff', 24, 'center', 700, 148);
      }
    };
  }

  /* ================= 실험 2: 테두리 펼쳐 재기 ================= */
  var R0 = 1, SHAPES = (function () {
    var o = {}; o[1] = [[0, 0, 1]];
    var r3 = 2 * Math.sqrt(3) - 3, d = 1 - r3; o[3] = [0, 1, 2].map(function (i) { var a = -Math.PI / 2 + i * TAU / 3; return [Math.cos(a) * d, Math.sin(a) * d, r3]; });
    o[7] = [[0, 0, 1 / 3]]; for (var i = 0; i < 6; i++) { var a = i * TAU / 6; o[7].push([Math.cos(a) * 2 / 3, Math.sin(a) * 2 / 3, 1 / 3]); }
    o[19] = [[0, 0, .2]]; for (i = 0; i < 6; i++) { a = i * TAU / 6; o[19].push([Math.cos(a) * .4, Math.sin(a) * .4, .2]); }
    for (i = 0; i < 12; i++) { a = i * TAU / 12; var rr = i % 2 ? .4 * Math.sqrt(3) : .8; o[19].push([Math.cos(a) * rr, Math.sin(a) * rr, .2]); }
    return o;
  })();
  function lenOf(n) { return 10 * SHAPES[n].reduce(function (s, p) { return s + p[2]; }, 0); }
  function shape(c, x, y, R, n, traced) {
    el(c, x, y, R + 8, R + 8, 0, '#3a2430');
    SHAPES[n].forEach(function (p) { el(c, x + p[0] * R, y + p[1] * R, p[2] * R, p[2] * R, 0, rg(c, x + p[0] * R - p[2] * R * .3, y + p[1] * R - p[2] * R * .3, 2, p[2] * R * 1.3, [[0, '#ffe8e4'], [1, '#e0878f']]), '#8e3d4e', 3); });
    if (traced > 0) {
      var total = SHAPES[n].reduce(function (s, p) { return s + TAU * p[2] * R; }, 0), left = total * traced;
      c.lineCap = 'round'; c.strokeStyle = '#ffd60a'; c.lineWidth = 7;
      for (var i = 0; i < SHAPES[n].length && left > 0; i++) { var q = SHAPES[n][i], L = TAU * q[2] * R, f = Math.min(1, left / L); c.beginPath(); c.arc(x + q[0] * R, y + q[1] * R, q[2] * R, -Math.PI / 2, -Math.PI / 2 + TAU * f); c.stroke(); left -= L; }
    }
  }
  var NS = [1, 3, 7, 19], X0 = 70, CM = 25;
  function createSplit() {
    var S, out = [], done = {};
    function reset() { S = { n: 1, got: 0, drag: false }; done = {}; }
    reset();
    function btn(i) { return { x: 700, y: 110 + i * 100, w: 380, h: 82 }; }
    function label(n) { return n === 1 ? '큰 원 1개' : '작은 원 ' + n + '개'; }
    return {
      reset: function () { out.length = 0; reset(); },
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 0; i < 4; i++) { var b = btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { S.n = NS[i]; S.got = done[S.n] ? lenOf(S.n) : 0; return false; } }
        if (Math.hypot(x - (X0 + S.got * CM), y - 646) < 60) { S.drag = true; S.dx = X0 + S.got * CM - x; return true; }
        return false;
      },
      move: function (x) {
        if (!S.drag) return; var L = lenOf(S.n), v = (x + S.dx - X0) / CM; v = Math.max(0, Math.min(L, v, S.got + 3));
        if (v > S.got) S.got = v;
        if (S.got >= L - .15) { S.got = L; if (!done[S.n]) { done[S.n] = 1; out.push('<b style="color:#ffd60a">' + label(S.n) + '</b> 테두리 약 ' + Math.round(L) + ' cm (예시)'); } }
      },
      up: function () { S.drag = false; },
      step: function () {},
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var L = lenOf(S.n), f = S.got / L;
        T(c, label(S.n), 350, 60, '#fff', 40, 'center', 900);
        shape(c, 350, 300, 200, S.n, f);
        T(c, '바깥 크기는 모두 같아요', 350, 546, '#cfe0ff', 28, 'center', 700);
        T(c, '모양 고르기', 890, 80, '#cfe0ff', 34, 'center', 900);
        NS.forEach(function (n, i) { var b = btn(i); box(c, b.x, b.y, b.w, b.h, 18, S.n === n ? '#0a66c2' : '#27364d', S.n === n ? '#fff' : '#9fb6d6', 3); T(c, label(n) + (done[n] ? ' ✓' : ''), b.x + b.w / 2, b.y + 53, '#fff', 34, 'center', 900); });
        T(c, '테두리를 곧게 펼친 줄', 350, 590, '#ffd60a', 30, 'center', 900);
        box(c, X0 - 14, 624, 40 * CM + 28, 44, 12, '#1b2a3e', 'rgba(255,255,255,.25)', 2);
        for (var v = 0; v <= 40; v++) { c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(X0 + v * CM - 1, 668, 2, v % 10 ? 9 : 17); if (v % 10 === 0) T(c, v + '', X0 + v * CM, 716, '#cfe0ff', 26, 'center', 700); }
        if (S.got > 0) { c.strokeStyle = '#ffd60a'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(X0, 646); c.lineTo(X0 + S.got * CM, 646); c.stroke(); }
        var hx = X0 + S.got * CM; el(c, hx, 646, 30, 30, 0, '#fff', '#c98a00', 6); el(c, hx, 646, 9, 9, 0, '#c98a00');
        T(c, f >= 1 ? '약 ' + Math.round(L) + ' cm' : f > 0 ? '끝까지 당겨요' : '흰 손잡이를 → 로 끌어요', 890, 560, f >= 1 ? '#7cf29a' : '#ffd60a', f >= 1 ? 54 : 32, 'center', 900, 400);
        T(c, '평면 그림 모형 · 길이는 예시', 560, 748, '#cfe0ff', 24, 'center', 700);
      }
    };
  }

  /* ================= 실험 3: 벽을 건너는 알갱이 ================= */
  function gas(c, x, y, k, r) {
    r = r || 14;
    if (k === 'o') { el(c, x - r * .55, y, r * .72, r * .72, 0, '#ff5a4d', '#fff', 2); el(c, x + r * .55, y, r * .72, r * .72, 0, '#ff5a4d', '#fff', 2); }
    else { el(c, x - r * .95, y, r * .66, r * .66, 0, '#ff8d80', '#fff', 1.6); el(c, x + r * .95, y, r * .66, r * .66, 0, '#ff8d80', '#fff', 1.6); el(c, x, y, r * .76, r * .76, 0, '#59636f', '#fff', 2); }
  }
  var PLACE = {
    lung: { n: '폐', nb: '작은 공기주머니 속 공기', o: 16, c: 3, bo: 5, bc: 13 },
    body: { n: '온몸의 조직', nb: '조직세포', o: 4, c: 13, bo: 16, bc: 3 }
  };
  var ZX0 = 300, ZX1 = 820, BW = 270, TOP = 116, WALL = 372, BY0 = 446, BY1 = 636;
  function createGas() {
    var S, out = [], done = {}, r = rnd(Math.floor(Math.random() * 9999) + 5);
    function mk(k, side) { return { k: k, side: side, x: r(), y: r(), a: r() * TAU, b: r() * TAU, m: 0, fx: 0, fy: 0 }; }
    function load(key) {
      var p = PLACE[key], L = [], i;
      for (i = 0; i < p.o; i++) L.push(mk('o', 0)); for (i = 0; i < p.c; i++) L.push(mk('c', 0));
      for (i = 0; i < p.bo; i++) L.push(mk('o', 1)); for (i = 0; i < p.bc; i++) L.push(mk('c', 1));
      S = { key: key, P: L, x: 24, drag: false, t: 0, contact: 0, inN: { o: 0, c: 0 }, outN: { o: 0, c: 0 }, logged: false, ai: { o: .5, c: .5 }, ao: { o: 0, c: 0 } };
    }
    function reset() { done = {}; load('lung'); }
    reset();
    function overlap() { return Math.max(0, Math.min(S.x + BW, ZX1) - Math.max(S.x, ZX0)) / BW; }
    function count(k, side) { var n = 0; S.P.forEach(function (p) { if (p.k === k && p.side === side) n++; }); return n; }
    function place(p) {
      var t = S.t, x, y;
      if (p.side === 0) { x = ZX0 + 26 + (ZX1 - ZX0 - 52) * p.x; y = TOP + 74 + (WALL - TOP - 118) * p.y; }
      else { x = S.x + 24 + (BW - 48) * p.x; y = BY0 + 22 + (BY1 - BY0 - 44) * p.y; }
      return [x + Math.sin(t * 1.7 + p.a) * 9, y + Math.cos(t * 2.1 + p.b) * 8];
    }
    function tab(i) { return { x: 40 + i * 290, y: 16, w: 270, h: 70 }; }
    return {
      reset: function () { out.length = 0; reset(); },
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var keys = ['lung', 'body'];
        for (var i = 0; i < 2; i++) { var b = tab(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { load(keys[i]); return false; } }
        if (x > S.x - 20 && x < S.x + BW + 20 && y > BY0 - 40 && y < BY1 + 30) { S.drag = true; S.dx = S.x - x; return true; }
        return false;
      },
      move: function (x) { if (S.drag) S.x = Math.max(24, Math.min(1096 - BW, x + S.dx)); },
      up: function () { S.drag = false; },
      step: function (dt) {
        S.t += dt; var ov = overlap(), p = PLACE[S.key];
        S.P.forEach(function (q) { if (q.m > 0) q.m = Math.max(0, q.m - dt * 1.6); });
        if (ov > 0) {
          S.contact += dt * ov;
          /* 건너는 수 = 그쪽 알갱이 수에 비례 (양쪽 모두). 정수가 찰 때마다 하나씩 옮겨 끝값이 곁의 수를 넘나들지 않게 */
          ['o', 'c'].forEach(function (k) {
            var p0 = PLACE[S.key], nb = k === 'o' ? p0.o : p0.c;
            S.ai[k] += dt * .55 * ov * nb; S.ao[k] += dt * .55 * ov * count(k, 1);
            while (S.ai[k] >= 1 || S.ao[k] >= 1) {
              var side = S.ai[k] >= S.ao[k] ? 0 : 1;
              var list = S.P.filter(function (q) { return q.k === k && q.side === side; });
              if (side === 0) S.ai[k] -= 1; else S.ao[k] -= 1;
              if (!list.length) continue;
              var q = list[Math.floor(r() * list.length)], from = place(q);
              if (side === 0) { S.inN[k]++; S.P.push(mk(k, 0)); q.side = 1; }   /* 곁은 늘 새로 채워져 수가 유지돼요 */
              else { S.outN[k]++; q.side = 2; q.x = Math.max(.02, Math.min(.98, (from[0] - ZX0) / (ZX1 - ZX0))); }
              q.m = 1; q.fx = from[0]; q.fy = from[1];
            }
          });
        }
        S.P = S.P.filter(function (q) { return !(q.side === 2 && q.m <= 0); });
        if (!S.logged && S.x > ZX1 - BW * .25 && S.contact > 1.4) {
          S.logged = true; done[S.key] = 1;
          out.push('<b style="color:#ffd60a">' + p.n + ' 곁</b> 혈액 속 산소 ' + p.bo + '→' + count('o', 1) + ', 이산화 탄소 ' + p.bc + '→' + count('c', 1));
        }
      },
      draw: function (c) {
        var p = PLACE[S.key], lung = S.key === 'lung';
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        ['lung', 'body'].forEach(function (k, i) { var b = tab(i); box(c, b.x, b.y, b.w, b.h, 16, S.key === k ? '#0a66c2' : '#27364d', S.key === k ? '#fff' : '#9fb6d6', 3); T(c, (i ? '② 온몸에서' : '① 폐에서') + (done[k] ? ' ✓' : ''), b.x + b.w / 2, b.y + 47, '#fff', 32, 'center', 900); });
        gas(c, 672, 50, 'o'); T(c, '산소', 704, 61, '#fff', 30, 'left', 800); gas(c, 850, 50, 'c'); T(c, '이산화 탄소', 892, 61, '#fff', 30, 'left', 800);
        /* 곁: 공기주머니 / 조직세포 */
        if (lung) {
          c.beginPath(); c.roundRect(ZX0, TOP, ZX1 - ZX0, WALL - TOP + 6, [150, 150, 26, 26]); c.fillStyle = lg(c, 0, TOP, 0, WALL, [[0, '#24435f'], [1, '#2f567a']]); c.fill(); c.strokeStyle = '#f4a9ab'; c.lineWidth = 16; c.stroke();
          [380, 560, 735].forEach(function (x) { el(c, x, WALL + 2, 24, 7, 0, '#8e3d6e'); });
        } else {
          for (var i = 0; i < 3; i++) { var cx = ZX0 + 6 + i * 172; spl(c, [[cx + 14, TOP + 14], [cx + 90, TOP], [cx + 160, TOP + 20], [cx + 168, TOP + 140], [cx + 156, WALL - 8], [cx + 80, WALL + 2], [cx + 8, WALL - 14], [cx, TOP + 120]], true); c.fillStyle = '#6a4a35'; c.fill(); c.strokeStyle = '#e8bc92'; c.lineWidth = 6; c.stroke(); el(c, cx + 84, TOP + 130 + (i % 2) * 40, 30, 24, .3, 'rgba(150,110,190,.75)'); }
        }
        box(c, ZX0 + 70, TOP + 8, ZX1 - ZX0 - 140, 46, 12, 'rgba(6,10,16,.85)'); T(c, p.nb, (ZX0 + ZX1) / 2, TOP + 42, '#ffe2c4', 30, 'center', 900, ZX1 - ZX0 - 160);
        /* 모세혈관 */
        c.fillStyle = '#4a141c'; c.fillRect(0, BY0 - 16, 1120, BY1 - BY0 + 32);
        c.fillStyle = '#d98b84'; c.fillRect(0, BY0 - 30, 1120, 16); c.fillRect(0, BY1 + 14, 1120, 16);
        c.strokeStyle = '#8a3f3c'; c.lineWidth = 2; for (var k = 0; k < 9; k++) { c.beginPath(); c.moveTo(k * 138 + 60, BY0 - 30); c.lineTo(k * 138 + 76, BY0 - 14); c.stroke(); }
        T(c, '모세혈관', 90, BY0 - 44, '#ff9d95', 28, 'center', 800);
        box(c, S.x, BY0 - 6, BW, BY1 - BY0 + 12, 40, 'rgba(190,40,50,.55)', '#ffd60a', 4);
        [[.14, .3], [.5, .75], [.84, .35], [.3, .8], [.68, .2]].forEach(function (q, i) { window.AN5.rbc(c, S.x + BW * q[0], BY0 + (BY1 - BY0) * q[1], 26, i, .8); });
        S.P.forEach(function (q) {
          var t = place({ side: q.side === 2 ? 0 : q.side, x: q.x, y: q.side === 2 ? .85 : q.y, a: q.a, b: q.b }), x = t[0], y = t[1];
          if (q.m > 0) { var u = 1 - q.m; x = q.fx + (x - q.fx) * u; y = q.fy + (y - q.fy) * u; c.globalAlpha = q.side === 2 ? Math.min(1, q.m * 2) : 1; el(c, x, y, 26, 26, 0, 'rgba(255,214,10,.35)'); }
          gas(c, x, y, q.k, 13); c.globalAlpha = 1;
        });
        box(c, S.x + 55, BY1 + 12, BW - 110, 38, 19, '#ffd60a'); T(c, '← 끌기 →', S.x + BW / 2, BY1 + 41, '#1c1400', 30, 'center', 900);
        /* 옆 칸: 곁의 수 · 혈액의 수 */
        function panel(x, y, title, o, cc, col) { box(c, x, y, 264, 130, 16, 'rgba(255,255,255,.08)', col, 3); T(c, title, x + 132, y + 36, col, 28, 'center', 900, 250); gas(c, x + 44, y + 68, 'o', 12); T(c, '산소 ' + o, x + 92, y + 78, '#fff', 30, 'left', 800, 165); gas(c, x + 44, y + 106, 'c', 12); T(c, 'CO₂ ' + cc, x + 92, y + 116, '#fff', 30, 'left', 800, 165); }
        panel(16, 140, lung ? '공기주머니 속' : '세포 쪽', count('o', 0), count('c', 0), '#9fd3ff');
        panel(840, 140, '이 혈액 속', count('o', 1), count('c', 1), '#ff9d95');
        T(c, '벽을 건넌 횟수', 560, 716, '#cfe0ff', 26, 'center', 800);
        T(c, '산소: 혈액으로 ' + S.inN.o + ' · 밖으로 ' + S.outN.o, 290, 748, '#ff9d95', 28, 'center', 800, 500);
        T(c, 'CO₂: 혈액으로 ' + S.inN.c + ' · 밖으로 ' + S.outN.c, 830, 748, '#d6dde6', 28, 'center', 800, 500);
      }
    };
  }

  window.AN7 = { chest: chest, cluster: cluster, gas: gas, shape: shape, lenOf: lenOf, detail: detail, createAir: createAir, createSplit: createSplit, createGas: createGas, STOPS: STOPS, LUNG_R: LUNG_R, LUNG_L: LUNG_L };
})();
