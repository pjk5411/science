/* 동물과 에너지 9차시 「배설계와 오줌이 만들어지는 과정」 · 그림 도구와 실험 (전역 AN9)
   몸 윤곽은 2차시 AN2.bare, 적혈구는 5차시 AN5.rbc, 글씨·상자 도구는 AN1.
   AN9.person(c)        : 겉에서 본 사람(600×900 좌표, 마주 봄)
   AN9.system(c, o)     : 사람 위에 콩팥·오줌관·방광·요도 (600×900 좌표). o = {hi:'kidney'|'ureter'|'bladder'|'urethra'|'all', t, flow}
   AN9.kidney(c,x,y,s)  : 콩팥 겉모습 · AN9.cut(c,x,y,s,o) : 콩팥을 잘라 본 모습 (겉질·속질·콩팥깔때기)
   AN9.neph(c, o)       : 네프론을 펼쳐 단순하게 그린 모식도(1120×760 좌표). o = {t, hi, show, names, letters}
   AN9.bit(c,kind,x,y,k): 혈액 속 알갱이
   AN9.createSieve      : 알갱이를 끌어 토리의 벽을 지나게 해 보기
   AN9.createSample     : 세 곳의 액체를 스포이트로 검사
   AN9.createRoute      : 물질을 끌어 지나는 길(모식도) 그리기
   과학 약속
   - 여과: 토리 → 보먼주머니. 물·포도당·아미노산·요소·무기염류는 빠져나가고 혈구·단백질은 남는다.
   - 재흡수: 세뇨관 → 모세혈관. 건강하면 포도당·아미노산은 모두, 물은 대부분, 요소는 일부만.
   - 분비: 모세혈관 → 세뇨관. 여과되지 않고 혈액에 남은 노폐물 일부.
   - 오줌: 세뇨관 → 콩팥깔때기 → 오줌관 → 방광 → 요도. 요소는 간에서 만들어지고 콩팥은 걸러 내보낸다.
   - 마주 본 사람: 그 사람의 오른쪽 콩팥 = 화면 왼쪽, 조금 낮다.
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
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function tag(c, s, x, y, px, col, line) {
    c.font = '900 ' + px + 'px Pretendard Variable, system-ui'; var z = parseFloat((/([\d.]+)px/.exec(c.font) || [0, px])[1]), w = c.measureText(s).width + 22;
    box(c, x - w / 2, y - z * .76, w, z * 1.48, 10, 'rgba(8,12,20,.92)', line || 'rgba(255,255,255,.4)', 2); c.textAlign = 'center'; c.fillStyle = col || '#fff'; c.fillText(s, x, y + z * .34);
  }
  /* 점들을 부드럽게 잇는 촘촘한 꺾은선 */
  function smooth(P) {
    var Q = [], n = P.length, g = function (i) { return P[Math.max(0, Math.min(n - 1, i))]; };
    for (var i = 0; i < n - 1; i++) { var a = g(i - 1), b = g(i), d = g(i + 1), e = g(i + 2); for (var k = 0; k < 12; k++) { var t = k / 12, t2 = t * t, t3 = t2 * t; Q.push([0, 1].map(function (j) { return .5 * (2 * b[j] + (d[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * t2 + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * t3); })); } }
    Q.push(P[n - 1].slice());
    var L = [0]; for (var m = 1; m < Q.length; m++) L[m] = L[m - 1] + Math.hypot(Q[m][0] - Q[m - 1][0], Q[m][1] - Q[m - 1][1]);
    return { p: Q, l: L, len: L[L.length - 1] };
  }
  function at(S, u) {
    var s = clamp(u, 0, 1) * S.len, lo = 0, hi = S.l.length - 1; while (hi - lo > 1) { var m = (lo + hi) >> 1; if (S.l[m] <= s) lo = m; else hi = m; }
    var f = (s - S.l[lo]) / (S.l[hi] - S.l[lo] || 1); return [S.p[lo][0] + (S.p[hi][0] - S.p[lo][0]) * f, S.p[lo][1] + (S.p[hi][1] - S.p[lo][1]) * f];
  }
  function path(c, S) { c.beginPath(); c.moveTo(S.p[0][0], S.p[0][1]); for (var i = 1; i < S.p.length; i++) c.lineTo(S.p[i][0], S.p[i][1]); }
  function stroke(c, S, w, col) { path(c, S); c.lineWidth = w; c.strokeStyle = col; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); }
  function pipe(c, S, w, edge, wall, inner) { stroke(c, S, w, edge); stroke(c, S, w - 5, wall); if (inner) stroke(c, S, w * .56, inner); }
  function arr(c, x1, y1, x2, y2, col, w) {
    var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.fill();
  }

  /* ---------- 혈액 속 알갱이 (색과 모양을 함께 다르게) ---------- */
  var NAME = { rbc: '적혈구', pro: '단백질', glu: '포도당', ami: '아미노산', urea: '요소', salt: '무기염류', water: '물', waste: '노폐물' };
  function poly(c, x, y, r, n, rot, f, l) { c.beginPath(); for (var i = 0; i < n; i++) { var a = rot + i / n * TAU; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); c.fillStyle = f; c.fill(); c.strokeStyle = l; c.lineWidth = Math.max(1.2, r * .12); c.stroke(); }
  function bit(c, kind, x, y, k) {
    k = k || 1;
    if (kind === 'rbc') window.AN5.rbc(c, x, y, 46 * k, -.3, .72);
    else if (kind === 'pro') {
      /* 긴 사슬이 뭉친 덩어리 */
      var r = rnd(33), i; el(c, x, y, 38 * k, 34 * k, .3, 'rgba(120,80,170,.35)');
      for (i = 0; i < 16; i++) { var a = r() * TAU, d = Math.sqrt(r()) * 27 * k; el(c, x + Math.cos(a) * d, y + Math.sin(a) * d, 12 * k, 12 * k, 0, rg(c, x + Math.cos(a) * d - 4 * k, y + Math.sin(a) * d - 4 * k, 1, 14 * k, [[0, '#e4ccff'], [1, '#8a58c4']]), '#4f2f7c', 1.4); }
    }
    else if (kind === 'glu') poly(c, x, y, 17 * k, 6, 0, '#ffd23f', '#8a6200');
    else if (kind === 'ami') poly(c, x, y, 18 * k, 4, TAU / 8, '#6fdc8c', '#1d6b35');
    else if (kind === 'urea') poly(c, x, y, 18 * k, 3, -TAU / 4, '#ff9a4d', '#8a3f00');
    else if (kind === 'salt') poly(c, x, y, 13 * k, 4, 0, '#f4f7ff', '#5a6d92');
    else if (kind === 'waste') poly(c, x, y, 17 * k, 5, -TAU / 4, '#d98bd0', '#6c2a66');
    else { c.beginPath(); c.moveTo(x, y - 17 * k); c.bezierCurveTo(x + 4 * k, y - 8 * k, x + 12 * k, y - 2 * k, x + 12 * k, y + 5 * k); c.arc(x, y + 5 * k, 12 * k, 0, Math.PI); c.bezierCurveTo(x - 12 * k, y - 2 * k, x - 4 * k, y - 8 * k, x, y - 17 * k); c.closePath(); c.fillStyle = '#7cc8ff'; c.fill(); c.strokeStyle = '#1668b0'; c.lineWidth = 1.6; c.stroke(); }
  }

  /* ---------- 사람 ---------- */
  var BASE = null;
  function person(c) {
    if (!BASE) {
      BASE = document.createElement('canvas'); BASE.width = 1200; BASE.height = 1800; var g = BASE.getContext('2d'); g.scale(2, 2); window.AN2.bare(g);
      /* 잘라 본 입안을 살갗으로 덮고 다문 입술만 (7·8차시와 같음) */
      var s = g.createRadialGradient(270, 110, 20, 310, 150, 190); s.addColorStop(0, '#f6cdb0'); s.addColorStop(1, '#d59c7e');
      g.fillStyle = s; g.strokeStyle = s; g.lineWidth = 7; g.lineJoin = 'round'; g.beginPath(); g.moveTo(229, 183); g.bezierCurveTo(250, 163, 296, 164, 322, 190); g.bezierCurveTo(336, 214, 330, 240, 318, 240); g.bezierCurveTo(300, 230, 270, 222, 244, 214); g.lineTo(228, 196); g.closePath(); g.fill(); g.stroke();
      g.lineCap = 'round'; g.fillStyle = '#c97a72'; g.beginPath(); g.moveTo(224, 186); g.quadraticCurveTo(232, 181, 242, 188); g.quadraticCurveTo(252, 190, 256, 189); g.quadraticCurveTo(244, 200, 228, 196); g.closePath(); g.fill();
      g.strokeStyle = '#8a4a44'; g.lineWidth = 2; g.beginPath(); g.moveTo(225, 190); g.quadraticCurveTo(242, 192, 257, 189); g.stroke();
    }
    c.drawImage(BASE, 0, 0, 600, 900);
  }

  /* ---------- 콩팥 겉모습 (side: 1 이면 오목한 곳이 오른쪽) ---------- */
  function bean(c, s) {
    c.beginPath(); c.moveTo(26 * s, -22 * s);
    c.bezierCurveTo(30 * s, -52 * s, 2 * s, -66 * s, -20 * s, -58 * s); c.bezierCurveTo(-46 * s, -46 * s, -50 * s, 8 * s, -40 * s, 34 * s);
    c.bezierCurveTo(-30 * s, 62 * s, 6 * s, 70 * s, 22 * s, 52 * s); c.bezierCurveTo(34 * s, 38 * s, 32 * s, 24 * s, 22 * s, 16 * s);
    c.bezierCurveTo(12 * s, 8 * s, 12 * s, -8 * s, 26 * s, -22 * s); c.closePath();
  }
  function kidney(c, x, y, s, side, hi) {
    c.save(); c.translate(x, y); c.scale(side || 1, 1);
    bean(c, s); c.fillStyle = rg(c, -14 * s, -22 * s, 4 * s, 80 * s, [[0, '#c4645a'], [.6, '#96362f'], [1, '#6c201e']]); c.fill();
    c.strokeStyle = hi ? '#ffd60a' : '#4e1512'; c.lineWidth = hi ? 6 : 2.4; c.stroke();
    c.strokeStyle = 'rgba(255,215,205,.45)'; c.lineWidth = 5 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(-24 * s, -40 * s); c.quadraticCurveTo(-38 * s, -12 * s, -30 * s, 22 * s); c.stroke();
    c.restore();
  }

  /* ---------- 배설계 (600×900 몸 좌표) ---------- */
  var KR = [256, 662], KL = [384, 638];
  var UR = [smooth([[268, 668], [292, 686], [296, 730], [292, 780], [304, 812]]), smooth([[372, 644], [348, 664], [344, 720], [350, 778], [336, 812]])];
  var BL = [320, 832];
  function system(c, o) {
    o = o || {}; var hi = o.hi, t = o.t || 0, all = hi === 'all';
    person(c);
    var on = function (k) { return all || hi === k; };
    /* 콩팥동맥·정맥 (등뼈 앞의 큰 혈관에서 갈라짐). 마주 본 사람이라 대동맥은 화면 오른쪽(그 사람의 왼쪽),
       대정맥은 화면 왼쪽. 오른콩팥동맥은 대정맥 뒤로, 왼콩팥정맥은 대동맥 앞으로 지나간다. */
    var AO = 331, VC = 309;
    [KR, KL].forEach(function (k, i) { var x = k[0] + (i ? -10 : 10), y = k[1]; stroke(c, smooth([[AO, y - 20], [x, y - 8]]), 7, '#a8323a'); });
    stroke(c, smooth([[VC, 560], [VC, 720], [307, 770]]), 14, '#6d3f6a'); stroke(c, smooth([[AO, 560], [AO, 720], [333, 770]]), 12, '#a8323a');
    [KR, KL].forEach(function (k, i) { var x = k[0] + (i ? -10 : 10), y = k[1]; stroke(c, smooth([[VC, y - 2], [x, y + 6]]), 8, '#6d3f6a'); });
    UR.forEach(function (S) { if (on('ureter')) stroke(c, S, 17, 'rgba(255,214,10,.55)'); pipe(c, S, 10, '#8a6a2a', '#f0d28a'); });
    /* 방광 */
    c.beginPath(); c.moveTo(320, 797); c.bezierCurveTo(356, 797, 362, 826, 352, 846); c.bezierCurveTo(344, 862, 330, 864, 326, 870); c.lineTo(314, 870); c.bezierCurveTo(310, 864, 296, 862, 288, 846); c.bezierCurveTo(278, 826, 284, 797, 320, 797); c.closePath();
    c.fillStyle = rg(c, 308, 815, 3, 55, [[0, '#ffe2b8'], [.6, '#e8a878'], [1, '#b8705a']]); c.fill(); c.strokeStyle = on('bladder') ? '#ffd60a' : '#7a3f30'; c.lineWidth = on('bladder') ? 6 : 2.4; c.stroke();
    var u = smooth([[320, 870], [320, 896]]); if (on('urethra')) stroke(c, u, 19, 'rgba(255,214,10,.6)'); pipe(c, u, 11, '#8a6a2a', '#f0d28a');
    kidney(c, KR[0], KR[1], .84, 1, on('kidney')); kidney(c, KL[0], KL[1], .84, -1, on('kidney'));
    if (o.flow) [UR[0], UR[1], u].forEach(function (S, j) { for (var i = 0; i < (j < 2 ? 4 : 1); i++) { var q = at(S, (i / (j < 2 ? 4 : 1) + t * .3) % 1); el(c, q[0], q[1], 3.6, 3.6, 0, '#fff3a0', '#8a6200', 1); } });
  }

  /* ---------- 콩팥을 잘라 본 모습 (오목한 곳이 오른쪽, 가운데 0,0 · 대략 360×440) ---------- */
  function cut(c, x, y, s, o) {
    o = o || {}; var hi = o.hi;
    c.save(); c.translate(x, y); c.scale(s, s);
    var outline = function () { c.save(); c.scale(3.6, 3.4); bean(c, 1); c.restore(); };
    outline(); c.fillStyle = hi === 'cortex' ? '#d9786a' : '#a8443a'; c.fill(); c.strokeStyle = '#4e1512'; c.lineWidth = 3; c.stroke();
    c.save(); outline(); c.clip();
    c.save(); c.translate(6, 2); c.scale(.76, .79); outline(); c.restore(); c.fillStyle = '#e9a08a'; c.fill();
    var r = rnd(8), i; for (i = 0; i < 130; i++) { var a = r() * TAU; el(c, -14 + Math.cos(a) * 126 + (r() - .5) * 24, 4 + Math.sin(a) * 180 + (r() - .5) * 26, 3, 3, 0, 'rgba(80,10,10,.45)'); }
    /* 속질: 콩팥깔때기 쪽으로 뾰족한 덩어리들 */
    [-112, -150, 178, 142, 106].forEach(function (deg) {
      var a = deg * Math.PI / 180, ox = 34, oy = 2, len = Math.abs(deg) === 178 ? 130 : 138, bx = ox + Math.cos(a) * len, by = oy + Math.sin(a) * len * 1.06, tx = ox + Math.cos(a) * 48, ty = oy + Math.sin(a) * 52, nx = -Math.sin(a) * 36, ny = Math.cos(a) * 36;
      c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(bx + nx * 1.15, by + ny * 1.15, bx + nx * .5, by + ny * .5); c.quadraticCurveTo(bx + Math.cos(a) * 16, by + Math.sin(a) * 16, bx - nx * .5, by - ny * .5); c.quadraticCurveTo(bx - nx * 1.15, by - ny * 1.15, tx, ty); c.closePath();
      c.fillStyle = hi === 'medulla' ? '#e06a5c' : '#b04a40'; c.fill(); c.strokeStyle = hi === 'medulla' ? '#ffd60a' : '#6c201e'; c.lineWidth = hi === 'medulla' ? 4 : 2; c.stroke();
      c.strokeStyle = 'rgba(255,215,190,.5)'; c.lineWidth = 1.6; for (var k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(tx, ty); c.lineTo(bx + nx * k * .2, by + ny * k * .2); c.stroke(); }
    });
    c.restore();
    /* 콩팥깔때기 → 오줌관 */
    var fun = function () { c.beginPath(); c.moveTo(30, -74); c.bezierCurveTo(62, -66, 56, -26, 84, -14); c.bezierCurveTo(112, -4, 118, 14, 112, 46); c.lineTo(118, 222); c.lineTo(98, 224); c.lineTo(92, 56); c.bezierCurveTo(78, 34, 64, 74, 28, 76); c.bezierCurveTo(50, 54, 26, 38, -10, 40); c.bezierCurveTo(28, 26, 28, 10, -20, -2); c.bezierCurveTo(28, -8, 28, -26, -8, -42); c.bezierCurveTo(30, -38, 50, -48, 30, -74); c.closePath(); };
    fun(); c.fillStyle = '#f5d98f'; c.fill(); c.strokeStyle = hi === 'pelvis' ? '#ffd60a' : '#8a6a2a'; c.lineWidth = hi === 'pelvis' ? 6 : 2.4; c.stroke();
    stroke(c, smooth([[190, -54], [130, -46], [84, -38], [48, -30]]), 15, '#c2383e'); stroke(c, smooth([[52, -18], [92, -12], [140, -20], [190, -22]]), 17, '#7a4a80');
    c.restore();
  }

  /* ---------- 네프론 모식도 (1120×760) ---------- */
  var G = [250, 300];
  var AFF = smooth([[-20, 92], [60, 122], [140, 182], [196, 240], [228, 282]]);
  var EFF = smooth([[248, 272], [244, 205], [268, 128], [350, 96], [440, 130], [478, 232], [515, 332], [590, 378], [700, 376], [830, 380], [940, 364], [1030, 326], [1140, 296]]);
  var TUB = smooth([[292, 404], [316, 462], [356, 520], [430, 540], [520, 532], [610, 546], [700, 538], [790, 548], [880, 536], [955, 556], [990, 610], [992, 660], [992, 725]]);
  var LOOPS = [smooth([[228, 282], [188, 270], [178, 312], [214, 322], [232, 290], [262, 262], [298, 270], [292, 306], [256, 300], [248, 272]]),
    smooth([[228, 282], [206, 330], [222, 370], [258, 362], [250, 326], [282, 318], [318, 336], [308, 372], [272, 356], [300, 298], [266, 236], [248, 272]]),
    smooth([[228, 282], [180, 340], [196, 368], [236, 340], [244, 300], [216, 240], [182, 252], [196, 290], [248, 272]])];
  function capsule(c, hi) {
    var a0 = 4.62, a1 = 3.5 + TAU;
    c.beginPath(); c.arc(G[0], G[1], 150, a0, a1); c.arc(G[0], G[1], 104, a1, a0, true); c.closePath();
    c.fillStyle = hi === 'caps' ? 'rgba(255,214,10,.35)' : 'rgba(250,224,150,.3)'; c.fill();
    c.strokeStyle = hi === 'caps' ? '#ffd60a' : '#d9b25a'; c.lineWidth = hi === 'caps' ? 8 : 6; c.stroke();
  }
  /* o.names: {glom, caps, tube, cap, art, vein, urine} 켜면 이름표 · o.hi 밝게 · o.dim 나머지 어둡게 */
  function neph(c, o) {
    o = o || {}; var hi = o.hi, t = o.t || 0, i;
    /* 혈관 */
    if (hi === 'cap') stroke(c, EFF, 66, 'rgba(255,214,10,.4)');
    pipe(c, AFF, 46, '#5e141c', '#b3363f', '#8a1f2a'); pipe(c, EFF, 42, '#5e141c', '#b3363f', '#8a1f2a');
    /* 세뇨관 */
    var join = smooth([[264, 416], [292, 404], [300, 424]]);
    if (hi === 'tube') stroke(c, TUB, 82, 'rgba(255,214,10,.4)');
    stroke(c, TUB, 58, '#8a6a2a'); stroke(c, join, 40, '#8a6a2a'); capsule(c, hi); stroke(c, TUB, 50, '#e9c877'); stroke(c, join, 33, '#e9c877'); stroke(c, TUB, 30, '#fbeab4');
    /* 토리 = 뭉친 모세혈관 */
    if (hi === 'glom') el(c, G[0], G[1], 92, 90, 0, 'rgba(255,214,10,.4)');
    el(c, G[0], G[1], 80, 78, 0, 'rgba(94,20,28,.45)');
    LOOPS.forEach(function (L) { stroke(c, L, 19, '#5e141c'); stroke(c, L, 13, '#d4525a'); stroke(c, L, 4, 'rgba(255,190,180,.55)'); });
    stroke(c, smooth([[172, 218], [196, 240], [228, 282]]), 30, '#a8303a'); stroke(c, smooth([[248, 272], [244, 222], [246, 196]]), 28, '#a8303a');
    var nm = o.names || {}, px = o.px || 30;
    if (nm.art) tag(c, nm.art, 92, 64, px - 4, '#ffb7b7');
    if (nm.vein) tag(c, nm.vein, 1030, 250, px - 4, '#ffb7b7');
    if (nm.glom) tag(c, nm.glom, 102, 312, px, '#fff', hi === 'glom' ? '#ffd60a' : null);
    if (nm.caps) tag(c, nm.caps, 160, 494, px, '#fff', hi === 'caps' ? '#ffd60a' : null);
    if (nm.cap) tag(c, nm.cap, 728, 320, px, '#fff', hi === 'cap' ? '#ffd60a' : null);
    if (nm.tube) tag(c, nm.tube, 690, 606, px, '#fff', hi === 'tube' ? '#ffd60a' : null);
    if (nm.urine) tag(c, nm.urine, 880, 704, px - 4, '#ffe9a0');
    if (o.letters) o.letters.forEach(function (L) { el(c, L[1], L[2], 30, 30, 0, 'rgba(8,12,20,.94)', '#ffd60a', 4); T(c, L[0], L[1], L[2] + 14, '#fff', 40, 'center', 900); });
  }
  /* 혈관을 따라 흐르는 알갱이 */
  function run(c, S, kinds, n, sp, t, k, u0, u1) { u0 = u0 || 0; u1 = u1 == null ? 1 : u1; for (var i = 0; i < n; i++) { var u = u0 + (u1 - u0) * ((i / n + t * sp) % 1), q = at(S, u); bit(c, kinds[i % kinds.length], q[0], q[1] + ((i * 7) % 3 - 1) * 5, k); } }
  var SMALL = ['water', 'glu', 'urea', 'water', 'salt', 'ami'];
  /* 여과: 토리에서 보먼주머니 속을 지나 세뇨관으로. 큰 것은 혈관에 남음 */
  function filterFlow(c, t) {
    run(c, AFF, ['rbc', 'water', 'glu', 'pro', 'urea', 'water'], 7, .11, t, .42);
    run(c, EFF, ['rbc', 'pro', 'water', 'rbc', 'pro'], 14, .06, t, .42);
    for (var i = 0; i < 12; i++) {
      var u = (i / 12 + t * .22) % 1, a = [.4, 1.2, 1.9, 2.5, 3.1, 5.9][i % 6], x, y;
      if (u < .55) { var r = 40 + u / .55 * 87; x = G[0] + Math.cos(a) * r; y = G[1] + Math.sin(a) * r; }
      else { var v = (u - .55) / .45, p = [G[0] + Math.cos(a) * 127, G[1] + Math.sin(a) * 127], e = [296, 420]; x = p[0] + (e[0] - p[0]) * v; y = p[1] + (e[1] - p[1]) * v; }
      bit(c, SMALL[i % 6], x, y, .5);
    }
    run(c, TUB, SMALL, 10, .07, t, .5);
  }
  /* 재흡수(위로) · 분비(아래로) 알갱이 */
  var RE_X = [560, 640, 720], SE_X = 862;
  function reabsorb(c, t) { var K = ['glu', 'water', 'ami']; RE_X.forEach(function (x, j) { for (var i = 0; i < 2; i++) { var u = (i / 2 + t * .35 + j * .17) % 1; bit(c, K[j], x + (i - .5) * 14, 534 - 152 * u, .7); } }); }
  function secrete(c, t) { for (var i = 0; i < 3; i++) { var u = (i / 3 + t * .35) % 1; bit(c, 'waste', SE_X + (i - 1) * 10, 384 + 152 * u, .7); } }

  function canvasBase(c) { c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760); }

  /* ================= 실험 1: 토리의 벽 ================= */
  function createSieve() {
    var KIND = ['water', 'rbc', 'glu', 'pro', 'urea', 'ami', 'salt'], BIG = { rbc: 1, pro: 1 };
    var HOME = [[90, 130], [225, 205], [385, 120], [545, 205], [690, 125], [850, 205], [1000, 150]];
    var LOW = [[90, 530], [225, 620], [385, 530], [545, 620], [690, 530], [850, 620], [1000, 530]];
    var S, out = [], done = {};
    function reset() { S = { p: KIND.map(function (k, i) { return { k: k, x: HOME[i][0], y: HOME[i][1], i: i, st: 0 }; }), drag: null, t: 0, touched: false, bump: 0 }; done = {}; }
    reset();
    return {
      reset: function () { out.length = 0; reset(); },
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) { for (var i = 0; i < S.p.length; i++) { var p = S.p[i]; if (p.st !== 1 && Math.hypot(x - p.x, y - p.y) < 66) { S.drag = p; p.dx = x - p.x; p.dy = y - p.y; return true; } } return false; },
      move: function (x, y) {
        var p = S.drag; if (!p) return; p.x = clamp(x - p.dx, 55, 1065); p.y = clamp(y - p.dy, 80, 690); S.touched = true;
        if (BIG[p.k] && p.y > 318) { p.y = 318; S.bump = .6; }   /* 큰 것은 벽에 걸림 */
      },
      up: function () {
        var p = S.drag; if (!p) return; S.drag = null;
        if (BIG[p.k]) { if (S.bump > 0) { p.st = 2; done[p.k] = 1; out.push('<b style="color:#ff9d8f">✗ ' + NAME[p.k] + '</b> 벽의 구멍보다 커서 혈액에 남았어요'); } p.x = HOME[p.i][0]; p.y = HOME[p.i][1]; }
        else if (p.y > 395) { p.st = 1; p.x = LOW[p.i][0]; p.y = LOW[p.i][1]; done[p.k] = 1; out.push('<b style="color:#7cf29a">✓ ' + NAME[p.k] + '</b> 구멍을 지나 보먼주머니로 빠져나갔어요'); }
        else { p.x = HOME[p.i][0]; p.y = HOME[p.i][1]; }
      },
      step: function (dt) { S.t += dt; if (!S.drag && S.bump > 0) S.bump -= dt; },
      draw: function (c) {
        canvasBase(c);
        c.fillStyle = lg(c, 0, 0, 0, 350, [[0, '#6a141f'], [1, '#8c2230']]); c.fillRect(0, 0, 1120, 350);
        c.fillStyle = '#4a3c1c'; c.fillRect(0, 385, 1120, 375);
        /* 벽: 구멍이 난 얇은 세포층 */
        for (var x = -30; x < 1130; x += 96) { box(c, x, 350, 62, 36, 16, '#f2b3a6', '#8a3a34', 3); el(c, x + 31, 368, 9, 6, 0, '#a86a9a'); }
        tag(c, '토리의 모세혈관 속 (혈액)', 214, 40, 30, '#ffd0d0'); tag(c, '보먼주머니 속', 140, 724, 30, '#ffe9a0'); tag(c, '모세혈관 벽 · 작은 구멍', 940, 368, 24, '#fff');
        S.p.forEach(function (p) {
          var y = p.y + (S.drag === p || p.st === 1 ? 0 : Math.sin(S.t * 1.6 + p.i) * 4);
          if (S.drag === p) el(c, p.x, y, 60, 60, 0, 'rgba(255,214,10,.25)', '#ffd60a', 3);
          bit(c, p.k, p.x, y, p.k === 'rbc' || p.k === 'pro' ? 1.25 : 1.6);
          tag(c, NAME[p.k] + (p.st === 2 ? ' ✗' : p.st === 1 ? ' ✓' : ''), p.x, y + 74, 28, p.st === 2 ? '#ff9d8f' : p.st === 1 ? '#7cf29a' : '#fff');
        });
        if (!S.touched) { arr(c, 640, 300, 640, 344, '#ffd60a', 7); T(c, '알갱이를 아래로 끌어요', 660, 334, '#ffd60a', 28, 'left', 900); }
      }
    };
  }

  /* ================= 실험 2: 세 곳의 액체 검사 ================= */
  var SK = .72, SX = 190, SY = 4;
  var SPOT = [[92, 150], [250, 428], [990, 680]];
  var COL = ['ⓐ 들어온 혈액', 'ⓑ 보먼주머니 속', 'ⓒ 오줌'];
  var VAL = [['단백질', ['약 8 %', '없음', '없음']], ['포도당', ['약 0.1 %', '약 0.1 %', '없음']], ['요소', ['약 0.03 %', '약 0.03 %', '약 2 %']]];
  function createSample() {
    var HOME = [92, 420], S, out = [], done = {};
    function reset() { S = { x: HOME[0], y: HOME[1], drag: false, t: 0, got: [0, 0, 0], full: -1 }; done = {}; }
    reset();
    function sp(i) { return [SPOT[i][0] * SK + SX, SPOT[i][1] * SK + SY]; }
    return {
      reset: function () { out.length = 0; reset(); },
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) { if (Math.abs(x - S.x) > 70 || y < S.y - 170 || y > S.y + 40) return false; S.drag = true; S.dx = x - S.x; S.dy = y - S.y; S.full = -1; return true; },
      move: function (x, y) { if (!S.drag) return; S.x = clamp(x - S.dx, 30, 1090); S.y = clamp(y - S.dy, 130, 540); },
      up: function () {
        if (!S.drag) return; S.drag = false;
        for (var i = 0; i < 3; i++) { var q = sp(i); if (Math.hypot(S.x - q[0], S.y - q[1]) < 56) { S.x = q[0]; S.y = q[1]; S.full = i; if (!done[i]) { done[i] = 1; S.got[i] = 1; out.push('<b style="color:#ffd60a">' + COL[i] + '</b> 단백질 ' + VAL[0][1][i] + ' · 포도당 ' + VAL[1][1][i] + ' · 요소 ' + VAL[2][1][i]); } return; } }
      },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        canvasBase(c);
        c.save(); c.translate(SX, SY); c.scale(SK, SK); c.beginPath(); c.rect(0, 0, 1120, 750); c.clip();
        neph(c, { names: { glom: '토리', caps: '보먼주머니', tube: '세뇨관', cap: '모세혈관' }, px: 38 }); c.restore();
        for (var i = 0; i < 3; i++) { var q = sp(i), p = 3 * Math.sin(S.t * 4); c.setLineDash([8, 6]); c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.beginPath(); c.arc(q[0], q[1], 30 + (S.got[i] ? 0 : p), 0, TAU); c.stroke(); c.setLineDash([]); tag(c, 'ⓐⓑⓒ'[i] + (S.got[i] ? ' ✓' : ''), q[0] + (i === 2 ? 72 : -62), q[1] - (i === 0 ? 30 : 0), 30, '#ffd60a'); }
        /* 스포이트 (끝이 S.x, S.y) */
        var x = S.x, y = S.y;
        c.beginPath(); c.moveTo(x - 3, y); c.lineTo(x - 13, y - 40); c.lineTo(x - 13, y - 112); c.lineTo(x + 13, y - 112); c.lineTo(x + 13, y - 40); c.lineTo(x + 3, y); c.closePath();
        c.fillStyle = 'rgba(210,235,255,.35)'; c.fill(); c.strokeStyle = '#dcefff'; c.lineWidth = 3; c.stroke();
        if (S.full >= 0) { c.beginPath(); c.moveTo(x - 2, y - 4); c.lineTo(x - 10, y - 40); c.lineTo(x - 10, y - 80); c.lineTo(x + 10, y - 80); c.lineTo(x + 10, y - 40); c.lineTo(x + 2, y - 4); c.closePath(); c.fillStyle = ['#b8303c', '#e8cf7a', '#f0c030'][S.full]; c.fill(); }
        box(c, x - 20, y - 124, 40, 14, 6, '#8aa0b8'); el(c, x, y - 142, 20, 24, 0, rg(c, x - 7, y - 150, 2, 30, [[0, '#9fd3ff'], [1, '#2f6fa8']]), '#1b4670', 3);
        /* 결과 표 */
        box(c, 12, 556, 1096, 194, 16, 'rgba(12,22,36,.97)', 'rgba(255,255,255,.25)', 2);
        for (var k = 0; k < 3; k++) T(c, COL[k], 390 + k * 270, 596, '#cfe0ff', 30, 'center', 900, 260);
        VAL.forEach(function (row, r) { var yy = 642 + r * 42; T(c, row[0], 130, yy, '#fff', 30, 'center', 900); for (var k = 0; k < 3; k++) T(c, S.got[k] ? row[1][k] : '?', 390 + k * 270, yy, S.got[k] ? '#ffd60a' : '#8b95a3', 30, 'center', 900); });
        if (!S.got[0] && !S.got[1] && !S.got[2] && !S.drag) { T(c, '스포이트를', 92, 468, '#ffd60a', 28, 'center', 900, 170); T(c, 'ⓐⓑⓒ에 끌기', 92, 506, '#ffd60a', 28, 'center', 900, 170); }
      }
    };
  }

  /* ================= 실험 3: 물질이 지나는 길 그리기 ================= */
  var TOK = [
    { k: 'pro', n: '단백질', col: '#c9a0ff', off: -12, ans: ['B', 'F'] },
    { k: 'glu', n: '포도당', col: '#ffd23f', off: -6, ans: ['A', 'C'] },
    { k: 'water', n: '물 대부분', col: '#7cc8ff', off: 0, ans: ['A', 'C'] },
    { k: 'urea', n: '남는 요소', col: '#ff9a4d', off: 6, ans: ['A', 'D'] },
    { k: 'waste', n: '못 걸러진 노폐물', col: '#e58ad8', off: 12, ans: ['B', 'E'] }
  ];
  var TG = { A: [250, 428, '보먼주머니로', 404, 420], B: [478, 232, '나가는 혈관에 남기', 640, 196], C: [640, 376, '모세혈관으로', 530, 316], D: [992, 668, '오줌 쪽으로', 992, 736], E: [862, 540, '세뇨관으로', 984, 500], F: [1066, 312, '정맥으로 나가기', 970, 240] };
  var ROUTE = {
    AC: smooth([[250, 300], [250, 428], [292, 404], [316, 462], [356, 520], [430, 540], [610, 546], [640, 470], [640, 376], [830, 380], [940, 364], [1030, 326], [1105, 304]]),
    AD: smooth([[250, 300], [250, 428], [292, 404], [316, 462], [356, 520], [430, 540], [610, 546], [790, 548], [880, 536], [955, 556], [990, 610], [992, 700]]),
    BF: smooth([[250, 300], [244, 205], [268, 128], [350, 96], [440, 130], [478, 232], [515, 332], [590, 378], [830, 380], [940, 364], [1030, 326], [1105, 304]]),
    BE: smooth([[250, 300], [244, 205], [268, 128], [350, 96], [440, 130], [478, 232], [515, 332], [590, 378], [830, 380], [862, 440], [862, 540], [955, 556], [990, 610], [992, 700]])
  };
  function chip(i) { return { x: 8 + i * 174, y: 656, w: 166, h: 96 }; }
  function createRoute() {
    var S, out = [], done = {};
    function reset() { S = { sel: -1, stage: 0, x: 0, y: 0, drag: false, first: '', t: 0, msg: '먼저 아래에서 물질을 골라요', anim: null }; done = {}; }
    reset();
    function opts() { return S.stage === 0 ? ['A', 'B'] : S.first === 'A' ? ['C', 'D'] : ['E', 'F']; }
    function home() { var q = S.stage === 0 ? G : TG[S.first]; S.x = q[0]; S.y = q[1]; }
    function finish(i, key) {
      done[i] = 1; S.anim = { i: i, key: key, u: 0 }; S.sel = -1;
      out.push('<b style="color:' + TOK[i].col + '">' + TOK[i].n + '</b> ' + ({ AC: '토리 → 보먼주머니 → 세뇨관 → 모세혈관 → 정맥', AD: '토리 → 보먼주머니 → 세뇨관 → 오줌', BF: '토리에서 안 빠짐 → 혈액에 남아 정맥', BE: '토리에서 안 빠짐 → 모세혈관 → 세뇨관 → 오줌' })[key]);
    }
    return {
      reset: function () { out.length = 0; reset(); },
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.sel >= 0 && Math.hypot(x - S.x, y - S.y) < 60) { S.drag = true; return true; }
        for (var i = 0; i < TOK.length; i++) { var b = chip(i); if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { S.sel = i; S.stage = 0; S.first = ''; S.anim = null; home(); S.msg = '토리에서 어디로 갈까? 끌어다 놓아요'; return true; } }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; S.x = clamp(x, 30, 1090); S.y = clamp(y, 30, 730); },
      up: function () {
        if (!S.drag) return; S.drag = false;
        var o = opts(), hit = null; o.forEach(function (k) { if (Math.hypot(S.x - TG[k][0], S.y - TG[k][1]) < 62) hit = k; });
        if (!hit) { home(); return; }
        var tk = TOK[S.sel];
        if (S.stage === 0) {
          if (hit === tk.ans[0]) { S.first = hit; S.stage = 1; home(); S.msg = '그다음은 어디로 갈까?'; }
          else { home(); S.msg = tk.ans[0] === 'B' ? (tk.k === 'pro' ? '크기를 떠올려요. 벽의 구멍을 지날 수 있었나요?' : '이번에는 토리에서 빠지지 못한 노폐물이에요') : '실험 1을 떠올려요. 작은 알갱이는 어디로 갔나요?'; }
        } else {
          if (hit === tk.ans[1]) { finish(S.sel, S.first + (hit === 'C' ? 'C' : hit === 'D' ? 'D' : hit === 'E' ? 'E' : 'F')); S.msg = '길이 그려졌어요. 다른 물질도 해 봐요'; }
          else { home(); S.msg = tk.k === 'urea' ? '요소도 일부는 되돌아가요. 이번에는 남는 요소의 길!' : tk.k === 'glu' ? '실험 2: 건강한 사람의 오줌에 포도당이 있었나요?' : tk.k === 'water' ? '몸에 필요한 물은 대부분 어디로 가야 할까요?' : tk.k === 'pro' ? '단백질은 계속 혈액 속에 있어요' : '노폐물은 몸 밖으로 내보내야 해요'; }
        }
      },
      step: function (dt) { S.t += dt; if (S.anim) S.anim.u = Math.min(1, S.anim.u + dt / 1.8); },
      draw: function (c) {
        canvasBase(c);
        neph(c, { names: { glom: '토리', caps: '보먼주머니', tube: '세뇨관', cap: '모세혈관' } });
        TOK.forEach(function (tk, i) {
          if (!done[i]) return; var R = ROUTE[tk.ans[0] + tk.ans[1]], anim = S.anim && S.anim.i === i, u = anim ? S.anim.u : 1;
          c.save(); c.translate(0, tk.off); c.beginPath(); for (var m = 0; m <= 90 * u; m++) { var q = at(R, m / 90); c[m ? 'lineTo' : 'moveTo'](q[0], q[1]); } c.strokeStyle = tk.col; c.lineWidth = 5; c.setLineDash([14, 8]); c.lineDashOffset = -S.t * 24; c.stroke(); c.setLineDash([]);
          var q2 = at(R, u); bit(c, tk.k, q2[0], q2[1], 1); c.restore();
        });
        if (S.sel >= 0) {
          opts().forEach(function (k) { var g = TG[k]; c.setLineDash([9, 7]); c.strokeStyle = '#ffd60a'; c.lineWidth = 5; c.beginPath(); c.arc(g[0], g[1], 38 + 3 * Math.sin(S.t * 4), 0, TAU); c.stroke(); c.setLineDash([]); tag(c, g[2], g[3], g[4], 28, '#ffd60a', '#ffd60a'); });
          el(c, S.x, S.y, 34, 34, 0, 'rgba(8,12,20,.85)', '#fff', 4); bit(c, TOK[S.sel].k, S.x, S.y, 1.3);
        }
        box(c, 560, 12, 548, 64, 14, 'rgba(8,12,20,.94)', '#ffd60a', 2); T(c, S.msg, 834, 54, '#fff', 28, 'center', 800, 524);
        TOK.forEach(function (tk, i) { var b = chip(i); box(c, b.x, b.y, b.w, b.h, 14, S.sel === i ? '#2b4060' : '#14263a', S.sel === i ? '#ffd60a' : done[i] ? tk.col : 'rgba(255,255,255,.3)', S.sel === i ? 5 : 3); bit(c, tk.k, b.x + b.w / 2, b.y + 32, .9); T(c, tk.n + (done[i] ? ' ✓' : ''), b.x + b.w / 2, b.y + 82, '#fff', 25, 'center', 900, b.w - 12); });
      }
    };
  }

  window.AN9 = { bit: bit, NAME: NAME, person: person, system: system, kidney: kidney, cut: cut, neph: neph, filterFlow: filterFlow, reabsorb: reabsorb, secrete: secrete, run: run, at: at, smooth: smooth, stroke: stroke, arr: arr, tag: tag, createSieve: createSieve, createSample: createSample, createRoute: createRoute };
})();
