/* 자극과 반응 5차시 「피부감각」 · 손과 피부 그림, 실험 (전역 SE5, 글씨·뇌 그림은 SE1 을 빌림)
   SE5.hand        : 손 (손바닥 쪽 · 손등 쪽, 손가락 끝이 위)
   SE5.skin        : 피부를 잘라 크게 본 모형 (자극을 받아들이는 곳과 신경)
   SE5.createStim  : 피부에 여러 자극 대 보기
   SE5.createTwo   : 면봉 두 개를 손가락 끝·손바닥·손등·팔뚝에 대 보기
   SE5.createWater : 20 ℃ · 30 ℃ · 40 ℃ 물에 손 담그기
   과학 약속
   - 느낌을 알아차리는 곳은 뇌다. 뇌로 가는 것은 물건이나 열이 아니라 신경을 따라 전달되는 자극(네모 점)이다.
   - 온점·냉점은 절대 온도를 재지 않는다. 바로 전 온도와 비교한 변화를 받아들인다.
   - 면봉 실험의 거리 값(부위별 2개로 느끼는 간격)은 예시 모형이다. 사람마다, 조건마다 다르다.
   - 받아들이는 곳의 모양·수·깊이, 알갱이 크기, 시간은 알아보기 쉽게 바꾼 모형이다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, E = window.SE1, T = E.T, bx = E.box, dot = E.dot, lg = E.lg, rg = E.rg, pill = E.pill, rnd = E.rnd;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function line(c, P, w, col) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); P.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); }
  function along(P, f) {
    var L = [], sum = 0, i, d; for (i = 1; i < P.length; i++) { d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); sum += d; }
    var s = f * sum; for (i = 0; i < L.length; i++) { if (s <= L[i] || i === L.length - 1) { var u = L[i] ? s / L[i] : 0; return [P[i][0] + (P[i + 1][0] - P[i][0]) * u, P[i][1] + (P[i + 1][1] - P[i][1]) * u]; } s -= L[i]; }
    return P[0];
  }
  /* 신경을 따라가는 자극 = 노란 네모 */
  function pulses(c, P, t, n, r) { r = r || 9; for (var i = 0; i < n; i++) { var p = along(P, (t * .55 + i / n) % 1); bx(c, p[0] - r, p[1] - r, r * 2, r * 2, 3, '#ffd60a', '#5a4400', 2); } }

  /* ================= 손 (로컬: 손목 가운데 (0,200), 손가락 끝이 위) ================= */
  var HAND = [[-66, 330], [-58, 200], [-74, 148], [-92, 88], [-100, 24], [-112, -40], [-122, -98], [-116, -126], [-100, -130], [-88, -112], [-78, -52], [-68, -18],
    [-70, -68], [-72, -132], [-72, -182], [-62, -204], [-44, -206], [-34, -188], [-31, -130], [-27, -56], [-21, -34],
    [-19, -76], [-19, -158], [-17, -214], [-4, -236], [15, -236], [26, -216], [27, -160], [27, -64], [32, -44],
    [37, -74], [43, -134], [48, -188], [59, -205], [76, -204], [86, -186], [84, -134], [77, -62], [80, -8], [90, 36],
    [112, 14], [139, -30], [157, -62], [174, -70], [188, -58], [188, -38], [170, 10], [146, 70], [112, 130], [76, 186], [70, 230], [86, 330]];
  function smooth(c, P) {
    var n = P.length, i; c.beginPath(); c.moveTo(P[0][0], P[0][1]);
    for (i = 0; i < n - 1; i++) { var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(n - 1, i + 2)]; c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]); }
  }
  function nail(c, x, y, ang, w, h) {
    c.save(); c.translate(x, y); c.rotate(ang);
    c.beginPath(); c.moveTo(-w, h * .7); c.bezierCurveTo(-w * 1.1, -h * 1.1, w * 1.1, -h * 1.1, w, h * .7); c.quadraticCurveTo(0, h, -w, h * .7); c.closePath();
    c.fillStyle = '#f4c3bb'; c.fill(); c.strokeStyle = '#b4736a'; c.lineWidth = 2; c.stroke();
    c.beginPath(); c.moveTo(-w * .7, -h * .55); c.quadraticCurveTo(0, -h * .95, w * .7, -h * .55); c.strokeStyle = 'rgba(255,255,255,.85)'; c.stroke(); c.restore();
  }
  function crease(c, a, b, q, w) { c.strokeStyle = 'rgba(150,85,60,.55)'; c.lineWidth = w || 3; c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(q[0], q[1], b[0], b[1]); c.stroke(); }
  /* o: back(손등) · arm(팔뚝 길이, 기본 330) · fill */
  function hand(c, x, y, k, rot, o) {
    o = o || {};
    c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(o.mirror ? -k : k, k); c.lineCap = 'round'; c.lineJoin = 'round';
    var P = HAND.slice(); if (o.arm) { P[0] = [-92, o.arm]; P[P.length - 1] = [118, o.arm]; }
    smooth(c, P); c.closePath();
    c.fillStyle = lg(c, -120, 0, 180, 60, [[0, o.back ? '#d9a380' : '#eeb996'], [.5, o.back ? '#e9b691' : '#f7cfae'], [1, o.back ? '#cd9370' : '#e2a783']]);
    c.fill(); c.strokeStyle = '#8c5640'; c.lineWidth = 3.5; c.stroke();
    var F = [[-106, -108, -.25, 13], [-53, -184, -.06, 15], [5, -213, 0, 16], [66, -183, .09, 15]];
    if (o.back) {
      F.forEach(function (f) { nail(c, f[0], f[1], f[2], f[3], 20); });
      nail(c, 170, -48, .72, 13, 19);
      [[-95, -70, -.2], [-52, -118, -.04], [4, -140, 0], [63, -116, .08]].forEach(function (j) { var w = 17; crease(c, [j[0] - w, j[1]], [j[0] + w, j[1]], [j[0], j[1] - 8], 2.5); crease(c, [j[0] - w * .7, j[1] + 10], [j[0] + w * .7, j[1] + 10], [j[0], j[1] + 4], 2); });
      [[-80, -8], [-44, -26], [6, -36], [56, -24]].forEach(function (k1) { c.fillStyle = 'rgba(255,225,200,.28)'; c.beginPath(); c.ellipse(k1[0], k1[1], 15, 10, 0, 0, TAU); c.fill(); crease(c, [k1[0] - 14, k1[1] + 8], [k1[0] + 14, k1[1] + 8], [k1[0], k1[1] + 14], 2); });
      crease(c, [132, -4], [160, 14], [142, 10], 2.5);
    } else {
      /* 손가락 마디 주름 */
      [[-104, -68, 16], [-112, -100, 13], [-52, -116, 18], [-55, -162, 16], [5, -138, 21], [5, -190, 18], [60, -114, 19], [66, -160, 17]].forEach(function (j) { crease(c, [j[0] - j[2], j[1] + 1], [j[0] + j[2], j[1]], [j[0], j[1] + 7], 2.5); });
      [[-78, -30, 17], [-48, -46, 19], [6, -56, 22], [56, -46, 20]].forEach(function (j) { crease(c, [j[0] - j[2], j[1] + 4], [j[0] + j[2], j[1] + 4], [j[0], j[1] + 12], 2.5); });
      crease(c, [138, -8], [166, 12], [150, 8]);
      /* 손금 · 손목 */
      crease(c, [-92, 30], [40, -2], [-30, 34]); crease(c, [-60, 62], [78, 24], [30, 30]); crease(c, [78, 24], [-4, 176], [-10, 74]); crease(c, [-54, 196], [66, 196], [6, 208]);
      c.fillStyle = 'rgba(225,120,100,.16)'; [[100, 92, 36, 70, .6], [-64, 100, 26, 66, -.18]].forEach(function (m) { c.beginPath(); c.ellipse(m[0], m[1], m[2], m[3], m[4], 0, TAU); c.fill(); });
    }
    c.restore();
  }
  /* 손 로컬 좌표 → 화면 좌표 */
  function H(x, y, k, rot, p, mirror) { var a = rot || 0, px = p[0] * (mirror ? -k : k), py = p[1] * k; return [x + px * Math.cos(a) - py * Math.sin(a), y + px * Math.sin(a) + py * Math.cos(a)]; }

  /* ================= 자극 물건 ================= */
  function feather(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k); c.rotate(-.5); c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 56); c.bezierCurveTo(-40, 30, -34, -40, 8, -66); c.bezierCurveTo(34, -30, 30, 30, 0, 56); c.closePath(); c.fillStyle = '#e8f1ff'; c.fill(); c.strokeStyle = '#8ea3c4'; c.lineWidth = 2.5; c.stroke();
    c.lineWidth = 1.6; for (var i = -40; i <= 36; i += 11) { c.beginPath(); c.moveTo(0, i + 8); c.lineTo(-24 + Math.abs(i) * .15, i - 8); c.moveTo(0, i + 8); c.lineTo(22 - Math.abs(i) * .12, i - 8); c.stroke(); }
    c.strokeStyle = '#6c7f9e'; c.lineWidth = 4; c.beginPath(); c.moveTo(-3, 78); c.quadraticCurveTo(4, 10, 8, -62); c.stroke(); c.restore();
  }
  function weight(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k);
    c.strokeStyle = '#c3ccd8'; c.lineWidth = 8; c.beginPath(); c.arc(0, -42, 15, 0, TAU); c.stroke();
    c.beginPath(); c.moveTo(-30, -30); c.lineTo(30, -30); c.lineTo(44, 52); c.quadraticCurveTo(0, 64, -44, 52); c.closePath(); c.fillStyle = lg(c, -44, 0, 44, 0, [[0, '#59636f'], [.4, '#aeb8c6'], [1, '#48525e']]); c.fill(); c.strokeStyle = '#dfe6f0'; c.lineWidth = 2.5; c.stroke();
    T(c, '추', 0, 26, '#fff', 34, 'center', 900); c.restore();
  }
  function ice(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k); c.lineJoin = 'round';
    c.beginPath(); c.moveTo(-46, -26); c.quadraticCurveTo(-44, -46, -20, -46); c.lineTo(34, -48); c.quadraticCurveTo(52, -44, 48, -20); c.lineTo(44, 34); c.quadraticCurveTo(40, 52, 16, 50); c.lineTo(-30, 52); c.quadraticCurveTo(-52, 46, -50, 24); c.closePath();
    c.fillStyle = lg(c, -50, -48, 48, 52, [[0, 'rgba(235,250,255,.95)'], [.5, 'rgba(150,210,250,.8)'], [1, 'rgba(95,170,230,.85)']]); c.fill(); c.strokeStyle = '#eaf8ff'; c.lineWidth = 3; c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 5; c.beginPath(); c.moveTo(-32, -28); c.quadraticCurveTo(-4, -36, 22, -32); c.moveTo(-34, -16); c.lineTo(-34, 14); c.stroke(); c.restore();
  }
  function warmpack(c, x, y, k, t) {
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round';
    c.beginPath(); c.moveTo(-48, -22); c.quadraticCurveTo(0, -36, 48, -22); c.quadraticCurveTo(58, 16, 46, 46); c.quadraticCurveTo(0, 58, -46, 46); c.quadraticCurveTo(-58, 16, -48, -22); c.closePath();
    c.fillStyle = lg(c, 0, -34, 0, 56, [[0, '#ffb45a'], [1, '#d9602c']]); c.fill(); c.strokeStyle = '#ffe1bd'; c.lineWidth = 3; c.stroke();
    T(c, '손난로', 0, 26, '#4a1c00', 28, 'center', 900, 84);
    c.strokeStyle = 'rgba(255,190,120,.85)'; c.lineWidth = 5; [-22, 4, 30].forEach(function (d, i) { c.beginPath(); c.moveTo(d, -38); for (var j = 1; j <= 3; j++) c.lineTo(d + Math.sin(j * 2 - (t || 0) * 4 + i) * 7, -38 - j * 10); c.stroke(); });
    c.restore();
  }
  /* 선인장 조각: 가시 끝이 아래 */
  function thorn(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round';
    c.beginPath(); c.ellipse(0, -16, 34, 46, 0, 0, TAU); c.fillStyle = rg(c, -10, -30, 4, 60, [[0, '#8fd07a'], [1, '#2f7a3c']]); c.fill(); c.strokeStyle = '#1f5a2c'; c.lineWidth = 2.5; c.stroke();
    c.strokeStyle = '#fff1c4'; c.lineWidth = 3;
    [[-20, -40, -40, -52], [18, -46, 36, -62], [-28, -12, -52, -10], [28, -8, 52, -4], [0, -30, 4, -46], [-18, 14, -34, 34], [18, 14, 34, 34], [-6, 24, -12, 56], [7, 24, 12, 58], [0, 28, 0, 66]].forEach(function (q) { c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(q[2], q[3]); c.stroke(); });
    c.restore();
  }
  var ITEMS = [
    { id: 'feather', name: '깃털로 살살', feel: '촉감', type: 'touch', draw: feather },
    { id: 'weight', name: '추로 꾹 누르기', feel: '눌림', type: 'press', draw: weight },
    { id: 'ice', name: '얼음', feel: '차가움', type: 'cold', draw: ice },
    { id: 'warm', name: '따뜻한 손난로', feel: '따뜻함', type: 'warm', draw: warmpack },
    { id: 'thorn', name: '뾰족한 가시', feel: '통증', type: 'pain', draw: thorn }
  ];

  /* ================= 피부 단면 모형 (로컬 720×430) =================
     받아들이는 곳: 종류마다 글자(가~마)와 모양이 다르다. 통점 > 압점 > 촉점 > 냉점 > 온점 순으로 수를 그림. */
  var TYPES = {
    pain: { key: '가', name: '통점', col: '#ff8a80', at: [[70, 112], [196, 104], [330, 110], [470, 100], [650, 110]] },
    press: { key: '나', name: '압점', col: '#c9b6ff', at: [[150, 320], [372, 340], [590, 316], [262, 366]] },
    touch: { key: '다', name: '촉점', col: '#7cf29a', at: [[128, 140], [412, 132], [556, 142]] },
    cold: { key: '라', name: '냉점', col: '#7cc4ff', at: [[262, 176], [610, 190]] },
    warm: { key: '마', name: '온점', col: '#ffb45a', at: [[490, 224]] }
  };
  var ORDER = ['pain', 'press', 'touch', 'cold', 'warm'], TRUNK = [[36, 405], [640, 405], [760, 405]];
  function fiber(type, i) { var p = TYPES[type].at[i]; return [p, [p[0] + 18, p[1] + 40], [p[0] + 26, 396], [p[0] + 60, 405], [760, 405]]; }
  function receptor(c, type, p, on, t) {
    var x = p[0], y = p[1], col = TYPES[type].col;
    if (on) { c.fillStyle = rg(c, x, y, 4, 42 + 4 * Math.sin(t * 8), [[0, 'rgba(255,240,120,.95)'], [1, 'rgba(255,240,120,0)']]); c.beginPath(); c.arc(x, y, 48, 0, TAU); c.fill(); }
    c.lineCap = 'round'; c.strokeStyle = col; c.fillStyle = col;
    if (type === 'pain') { c.lineWidth = 3.5; [[-16, -26], [-6, -32], [8, -30], [17, -20], [-20, -10]].forEach(function (d) { c.beginPath(); c.moveTo(x, y + 6); c.quadraticCurveTo(x + d[0] * .2, y + d[1] * .4, x + d[0], y + d[1]); c.stroke(); dot(c, x + d[0], y + d[1], 3, col); }); }
    else if (type === 'press') { c.lineWidth = 3; for (var r = 4; r >= 1; r--) { c.beginPath(); c.ellipse(x, y, r * 6.5, r * 4.6, 0, 0, TAU); c.fillStyle = r % 2 ? '#e7defe' : '#8c74d8'; c.fill(); c.stroke(); } }
    else if (type === 'touch') { c.beginPath(); c.ellipse(x, y, 13, 19, 0, 0, TAU); c.fill(); c.strokeStyle = '#1f6b38'; c.lineWidth = 2.5; [-9, -1, 7].forEach(function (d) { c.beginPath(); c.moveTo(x - 11, y + d); c.quadraticCurveTo(x, y + d + 6, x + 11, y + d); c.stroke(); }); }
    else if (type === 'cold') { c.beginPath(); c.moveTo(x, y - 17); c.lineTo(x + 15, y); c.lineTo(x, y + 17); c.lineTo(x - 15, y); c.closePath(); c.fill(); c.strokeStyle = '#1d5f96'; c.lineWidth = 2.5; c.stroke(); }
    else { c.beginPath(); c.moveTo(x, y - 20); c.lineTo(x + 19, y + 13); c.lineTo(x - 19, y + 13); c.closePath(); c.fill(); c.strokeStyle = '#9a5a10'; c.lineWidth = 2.5; c.stroke(); }
  }
  /* o: lit{type:true} · dent{x,d} · letters · t · nerveHi */
  function skin(c, x, y, k, o) {
    o = o || {}; var t = o.t || 0, lit = o.lit || {}, d = o.dent, i;
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round'; c.lineJoin = 'round';
    function top(px) { var v = 62 + 5 * Math.sin(px / 34); if (d) v += d.d * Math.exp(-Math.pow((px - d.x) / 62, 2)); return v; }
    function surf(off) { c.beginPath(); c.moveTo(0, top(0) + off); for (var px = 8; px <= 720; px += 8) c.lineTo(px, top(px) + off); }
    surf(0); c.lineTo(720, 430); c.lineTo(0, 430); c.closePath(); c.fillStyle = lg(c, 0, 60, 0, 430, [[0, '#f6c6a4'], [.5, '#eeb08f'], [.82, '#d98b72'], [.83, '#f3d69a'], [1, '#e8c070']]); c.fill(); c.strokeStyle = '#8c5640'; c.lineWidth = 3; c.stroke();
    /* 바깥층 */
    surf(0); for (var px = 720; px >= 0; px -= 8) c.lineTo(px, 100 + 9 * Math.sin(px / 19) + (d ? d.d * .5 * Math.exp(-Math.pow((px - d.x) / 80, 2)) : 0)); c.closePath(); c.fillStyle = 'rgba(190,110,80,.35)'; c.fill();
    var r = rnd(21); for (i = 0; i < 130; i++) dot(c, r() * 720, 125 + r() * 225, 1.5 + r() * 2.5, 'rgba(150,70,60,.22)');
    for (i = 0; i < 22; i++) { c.beginPath(); c.ellipse(20 + i * 33, 388 + (i % 3) * 14, 18, 11, 0, 0, TAU); c.strokeStyle = 'rgba(170,125,50,.35)'; c.lineWidth = 2; c.stroke(); }
    /* 신경 */
    ORDER.forEach(function (ty) { TYPES[ty].at.forEach(function (p, j) { line(c, fiber(ty, j), lit[ty] ? 9 : 4, lit[ty] ? '#ffe27a' : 'rgba(150,100,20,.55)'); }); });
    line(c, [[50, 405], [760, 405]], o.nerveHi ? 26 : 18, o.nerveHi ? '#fff' : '#7a5a00'); line(c, [[50, 405], [760, 405]], 11, '#ffd95a');
    ORDER.forEach(function (ty) {
      TYPES[ty].at.forEach(function (p, j) { if (lit[ty]) pulses(c, fiber(ty, j), t * 1.2 + j * .17, 2, 7); receptor(c, ty, p, lit[ty], t); });
      if (o.letters) { var q = TYPES[ty].at[ty === 'pain' ? 2 : 0]; dot(c, q[0] + 30, q[1] - 6, 17, 'rgba(8,12,20,.9)'); T(c, TYPES[ty].key, q[0] + 30, q[1] + 5, TYPES[ty].col, 27, 'center', 900); }
    });
    c.restore();
    function W(p) { return [x + p[0] * k, y + p[1] * k]; }
    return { W: W, at: function (ty, j) { return W(TYPES[ty].at[j || 0]); }, out: W([760, 405]) };
  }

  /* ================= 실험 A: 피부에 자극 대 보기 ================= */
  function createStim() {
    var S, out = [], seen = {}, SX = 20, SY = 236, K = 1, TRAY = [110, 335, 560, 785, 1010].map(function (x) { return { x: x, y: 112 }; });
    function reset() { S = { drag: -1, pos: null, on: -1, x: 0, t: 0, start: 0, done: false }; }
    reset();
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 0; i < 5; i++) if (Math.hypot(x - TRAY[i].x, y - TRAY[i].y) < 72) { S.drag = i; S.pos = [x, y]; S.on = -1; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag >= 0) S.pos = [x, y]; },
      up: function () {
        if (S.drag < 0) return; var p = S.pos;
        if (p[1] > 190 && p[1] < SY + 300 && p[0] < SX + 750) { S.on = S.drag; S.x = clamp(p[0], SX + 70, SX + 650); S.start = S.t; S.done = false; }
        S.drag = -1; S.pos = null;
      },
      step: function (dt) {
        S.t += dt;
        if (S.on >= 0 && !S.done && S.t - S.start > 1.7) {
          var it = ITEMS[S.on], ty = TYPES[it.type]; S.done = true; seen[it.id] = 1;
          out.push('<b>' + it.name + '</b> → <b style="color:' + ty.col + '">' + ty.key + '</b>에서 받아들임 → 신경 → 뇌 → <b style="color:#b58500">' + it.feel + '</b>');
        }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var on = S.on >= 0, age = S.t - S.start, it = on ? ITEMS[S.on] : null, i, lit = {}, dent = null;
        if (on && age > .35) lit[it.type] = true;
        if (on) { var depth = { feather: 3, weight: 34, ice: 10, warm: 10, thorn: 20 }[it.id] * Math.min(1, age * 3); dent = { x: (S.x - SX) / K, d: depth }; }
        var G = skin(c, SX, SY, K, { lit: lit, dent: dent, letters: true, t: S.t });
        line(c, [G.out, [850, 640], [905, 520], [930, 420]], 20, '#7a5a00'); line(c, [G.out, [850, 640], [905, 520], [930, 420]], 12, '#ffd95a');
        if (on && age > .8) pulses(c, [G.out, [850, 640], [905, 520], [930, 420]], S.t, 4, 9);
        E.brain(c, 945, 320, .95, on && age > 1.7); pill(c, '뇌', 1070, 408, '#fff', 34); pill(c, '신경', 992, 540, '#ffd95a', 32);
        bx(c, 800, 600, 300, 128, 20, on && age > 1.7 ? '#fff8d6' : 'rgba(255,255,255,.07)', on && age > 1.7 ? '#ffd60a' : 'rgba(255,255,255,.3)', 3);
        T(c, on && age > 1.7 ? it.feel : '?', 950, 684, on && age > 1.7 ? '#3a2c00' : '#8e9bb0', 56, 'center', 900, 270);
        for (i = 0; i < 5; i++) { if (S.drag !== i && !(on && S.on === i)) ITEMS[i].draw(c, TRAY[i].x, TRAY[i].y - 8, .86, S.t); pill(c, ITEMS[i].name, TRAY[i].x, 198, '#fff', 24); }
        if (on) { var yy = SY + (62 + 5 * Math.sin((S.x - SX) / 34) + dent.d) * K, sway = it.id === 'feather' ? Math.sin(S.t * 5) * 26 : 0; var off = { feather: 46, weight: 50, ice: 44, warm: 44, thorn: 58 }[it.id]; it.draw(c, S.x + sway, yy - off * .86, .86, S.t); }
        if (S.drag >= 0) ITEMS[S.drag].draw(c, S.pos[0], S.pos[1], .95, S.t);
        if (!on) T(c, '물건을 피부 위로 끌어다 놓아요', 380, 250, '#ffd60a', 28, 'center', 900, 560);
        T(c, '피부를 잘라 크게 본 모형', 210, 724, 'rgba(255,255,255,.65)', 27, 'center', 700, 380);
      }
    };
  }

  /* ================= 실험 B: 면봉 두 개 ================= */
  var PART = [
    { id: 'tip', name: '손가락 끝', short: '손끝', th: .3 },
    { id: 'palm', name: '손바닥', short: '손바닥', th: 1.1 },
    { id: 'back', name: '손등', short: '손등', th: 2.3 },
    { id: 'arm', name: '팔뚝', short: '팔뚝', th: 4 }
  ];
  /* 면봉: 끝이 (x,y), 위로 뻗음 */
  function swab(c, x, y, len, k) {
    c.save(); c.translate(x, y); c.scale(k || 1, k || 1);
    bx(c, -5, -len, 10, len - 12, 4, '#f3e3bd', '#a8905c', 2);
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-4, -6, -15, -18, -13, -30); c.bezierCurveTo(-11, -40, 11, -40, 13, -30); c.bezierCurveTo(15, -18, 4, -6, 0, 0); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = '#9fb0c8'; c.lineWidth = 2; c.stroke(); c.restore();
  }
  function createTwo() {
    var S, out = [], res = {}, CM = 150, RX = 150, RY = 46;
    /* 손: 손바닥 쪽은 눕혀서(손가락이 왼쪽), 손등은 아래 */
    var P = { x: 330, y: 372, k: .72, rot: -Math.PI / 2 }, B = { x: 230, y: 620, k: .5, rot: -Math.PI / 2 };
    var SPOT = [H(P.x, P.y, P.k, P.rot, [5, -222]), H(P.x, P.y, P.k, P.rot, [-20, 50]), H(B.x, B.y, B.k, B.rot, [-5, 55]), H(P.x, P.y, P.k, P.rot, [0, 420])];
    var LAB = [[SPOT[0][0] + 6, 280], [SPOT[1][0] + 30, 508], [430, 700], [SPOT[3][0], 260]];
    function reset() { S = { sp: 3, drag: null, pos: null, at: -1, t: 0, start: 0, done: false, ox: 0 }; }
    reset();
    function touch(i) { S.at = i; S.start = S.t; S.done = false; }
    function ruler(c, x, y, sp, k) {
      c.save(); c.translate(x, y); c.scale(k, k);
      bx(c, -34, -10, 3 * CM + 68, 52, 8, '#f2d27a', '#8a6a1a', 3);
      for (var i = 0; i <= 30; i++) { var xx = i * CM / 10; c.strokeStyle = '#4a3600'; c.lineWidth = i % 10 ? 1.5 : 3; c.beginPath(); c.moveTo(xx, -9); c.lineTo(xx, i % 5 ? 2 : 10); c.stroke(); }
      for (i = 0; i <= 3; i++) T(c, i + ' cm', i * CM, 34, '#3a2a00', 24, 'center', 800);
      [0, sp * CM].forEach(function (xx) { swab(c, xx, 104, 70, 1); bx(c, xx - 13, 36, 26, 16, 4, 'rgba(235,245,255,.85)', '#7c8aa0', 2); });
      c.restore();
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(res).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var i;
        if (Math.hypot(x - (RX + S.sp * CM), y - (RY + 84)) < 52) { S.drag = 'swab'; S.ox = x - (RX + S.sp * CM); S.at = -1; return true; }
        for (i = 0; i < 4; i++) if (Math.hypot(x - SPOT[i][0], y - SPOT[i][1]) < 52 || Math.hypot(x - LAB[i][0], y - (LAB[i][1] - 10)) < 56) { touch(i); return false; }
        if (x > RX - 40 && x < RX + 3 * CM + 40 && y > RY - 20 && y < RY + 120) { S.drag = 'ruler'; S.pos = [x, y]; S.ox = x - RX; S.at = -1; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag === 'swab') S.sp = clamp((x - S.ox - RX) / CM, 1, 3); else if (S.drag === 'ruler') S.pos = [x, y]; },
      up: function () {
        if (S.drag === 'swab') S.sp = Math.round(S.sp);
        else if (S.drag === 'ruler') { var tx = S.pos[0] - S.ox + S.sp * CM / 2, ty = S.pos[1] + 50, best = -1, bd = 110; SPOT.forEach(function (p, i) { var d = Math.hypot(p[0] - tx, p[1] - ty); if (d < bd) { bd = d; best = i; } }); if (best >= 0) touch(best); }
        S.drag = null; S.pos = null;
      },
      step: function (dt) {
        S.t += dt;
        if (S.at >= 0 && !S.done && S.t - S.start > 1.2) {
          var p = PART[S.at], n = S.sp > p.th ? 2 : 1, key = p.id + S.sp; S.done = true;
          if (!res[key]) out.push('<b>' + p.name + '</b> · 간격 ' + S.sp + ' cm → <b style="color:#b58500">' + n + '개</b>로 느낌');
          res[key] = n;
        }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var i, j, on = S.at >= 0, age = S.t - S.start, felt = on && age > 1.2;
        hand(c, P.x, P.y, P.k, P.rot, { arm: 600 });
        hand(c, B.x, B.y, B.k, B.rot, { back: true, arm: 420 });
        pill(c, '손바닥 쪽', 660, 478, '#ffe0c8', 24); pill(c, '손등 쪽', 500, 624, '#ffe0c8', 24);
        for (i = 0; i < 4; i++) {
          c.setLineDash([7, 6]); c.strokeStyle = S.at === i ? '#ffd60a' : '#fff'; c.lineWidth = 4; c.beginPath(); c.arc(SPOT[i][0], SPOT[i][1], 30, 0, TAU); c.stroke(); c.setLineDash([]);
          pill(c, PART[i].name, LAB[i][0], LAB[i][1], S.at === i ? '#ffd60a' : '#fff', 30);
        }
        /* 면봉 도구 */
        if (S.drag !== 'ruler') ruler(c, RX, RY, S.sp, 1);
        T(c, '간격 ' + (Math.round(S.sp * 10) / 10) + ' cm', 712, 68, '#ffd60a', 36, 'center', 900, 142);
        T(c, '① 면봉을 끌어 1·2·3 cm', 390, 204, '#cfe0ff', 26, 'center', 800, 480);
        if (on) {
          var q = SPOT[S.at], half = S.sp * 15, dn = Math.min(1, age * 2.5);
          [-half, half].forEach(function (dx) { swab(c, q[0] + dx, q[1] - 40 * (1 - dn), 62, .9); });
        }
        if (S.drag === 'ruler') ruler(c, S.pos[0] - S.ox, S.pos[1], S.sp, 1);
        /* 크게 본 모형: 대어 본 뒤에만 */
        var mx = 935, my = 180, R = 150, z = 80;
        c.save(); c.beginPath(); c.arc(mx, my, R, 0, TAU); c.fillStyle = felt ? '#e9b896' : '#14263f'; c.fill(); c.clip();
        if (felt) {
          var th = PART[S.at].th, gap = Math.max(th, .25) * z, row = gap * .866, half2 = S.sp * z / 2, one = S.sp <= th, x0 = one ? mx : mx - half2, cells = [];
          for (j = -12; j <= 12; j++) for (i = -14; i <= 14; i++) cells.push([x0 + (i + (Math.abs(j) % 2) * .5) * gap, my + j * row]);
          var hit = [mx - half2, mx + half2].map(function (tx) { var b = 0, bd = 1e9; cells.forEach(function (p, n) { var d = Math.hypot(p[0] - tx, p[1] - my); if (d < bd - .01) { bd = d; b = n; } }); return b; });
          cells.forEach(function (p, n) { var h = n === hit[0] || n === hit[1]; if (h) { c.fillStyle = 'rgba(255,214,10,.6)'; c.beginPath(); c.arc(p[0], p[1], clamp(gap * .45, 12, 30), 0, TAU); c.fill(); } dot(c, p[0], p[1], h ? 7 : 4.5, h ? '#7a3c00' : '#9a4a3a'); });
          [-half2, half2].forEach(function (dx) { c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.arc(mx + dx, my, 13, 0, TAU); c.stroke(); c.strokeStyle = '#1d5f96'; c.lineWidth = 2.5; c.stroke(); });
        } else T(c, on ? '…' : '②대어 봐요', mx, my + 12, '#8e9bb0', 36, 'center', 900, 260);
        c.restore(); c.strokeStyle = '#c9d2de'; c.lineWidth = 8; c.beginPath(); c.arc(mx, my, R, 0, TAU); c.stroke();
        pill(c, '점 = 감각점 (모형)', mx, 372, '#ffd2d6', 26);
        var n2 = felt ? (S.sp > PART[S.at].th ? 2 : 1) : 0;
        bx(c, 790, 396, 310, 92, 18, felt ? '#fff8d6' : 'rgba(255,255,255,.07)', felt ? '#ffd60a' : 'rgba(255,255,255,.3)', 3);
        T(c, felt ? '「' + n2 + '개로 느껴!」' : '눈 가린 친구: ?', 945, 456, felt ? '#3a2c00' : '#8e9bb0', 36, 'center', 900, 290);
        /* 비교 표 */
        var TX = 700, TY = 512, cw = 80, rh = 54;
        bx(c, TX - 4, TY, 90 + cw * 4 + 8, rh * 4 + 10, 14, 'rgba(255,255,255,.08)', 'rgba(255,255,255,.3)', 2);
        T(c, '간격', TX + 44, TY + 40, '#cfe0ff', 24, 'center', 800);
        for (i = 0; i < 4; i++) T(c, PART[i].short, TX + 90 + cw * i + cw / 2, TY + 40, '#fff', 24, 'center', 900, cw - 4);
        [3, 2, 1].forEach(function (sp, r) {
          var yy = TY + rh * (r + 1) + 40; T(c, sp + ' cm', TX + 44, yy, '#cfe0ff', 27, 'center', 800);
          for (i = 0; i < 4; i++) { var v = res[PART[i].id + sp]; if (v) { bx(c, TX + 94 + cw * i, yy - 33, cw - 8, 45, 8, v === 2 ? '#1f7a3d' : '#5a4a7a'); T(c, v + '개', TX + 90 + cw * i + cw / 2, yy, '#fff', 28, 'center', 900); } else T(c, '·', TX + 90 + cw * i + cw / 2, yy, '#8e9bb0', 28); }
        });
      }
    };
  }

  /* ================= 실험 C: 세 그릇의 물 ================= */
  var BOWL = [{ T: 20, x: 190, w: 270, col: 'rgba(90,170,255,.55)' }, { T: 30, x: 560, w: 390, col: 'rgba(150,200,235,.5)' }, { T: 40, x: 930, w: 270, col: 'rgba(255,150,90,.5)' }];
  var HOME = [{ x: 400, y: 190 }, { x: 720, y: 190 }], HN = ['손 ㉠', '손 ㉡'];
  function createWater() {
    var S, out = [], seen = {};
    function mk() { return { bowl: -1, skin: 32, from: 0, t: 0, felt: '', d: 0, logged: false, prevT: null }; }
    function reset() { S = { h: [mk(), mk()], drag: -1, pos: null, t: 0 }; }
    reset();
    function place(i) { var h = S.h[i], other = S.h[1 - i]; if (h.bowl < 0) return HOME[i]; var b = BOWL[h.bowl], dx = 0; if (other.bowl === h.bowl && S.drag !== 1 - i) dx = (i ? 1 : -1) * (h.bowl === 1 ? 95 : 60); return { x: b.x + dx, y: 478 }; }
    function feel(d) { return d > 2 ? '따뜻해요' : d < -2 ? '차가워요' : '별 느낌 없어요'; }
    function bowlBack(c, b) {
      var w = b.w / 2;
      c.beginPath(); c.moveTo(b.x - w, 480); c.bezierCurveTo(b.x - w + 16, 620, b.x - w * .5, 650, b.x, 650); c.bezierCurveTo(b.x + w * .5, 650, b.x + w - 16, 620, b.x + w, 480); c.closePath();
      c.fillStyle = 'rgba(200,225,250,.12)'; c.fill();
      c.strokeStyle = '#8fa8c8'; c.lineWidth = 4; c.beginPath(); c.ellipse(b.x, 480, w, 30, 0, Math.PI, TAU); c.stroke();
    }
    function bowlFront(c, b) {
      var w = b.w / 2;
      c.beginPath(); c.ellipse(b.x, 494, w - 6, 24, 0, Math.PI, 0, true); c.bezierCurveTo(b.x + w - 22, 610, b.x + w * .5, 644, b.x, 644); c.bezierCurveTo(b.x - w * .5, 644, b.x - w + 22, 610, b.x - w + 6, 494); c.closePath(); c.fillStyle = b.col; c.fill();
      c.strokeStyle = 'rgba(230,245,255,.8)'; c.lineWidth = 3; c.beginPath(); c.ellipse(b.x, 494, w - 6, 24, 0, 0, TAU); c.stroke();
      c.strokeStyle = '#dcecff'; c.lineWidth = 6; c.beginPath(); c.moveTo(b.x - w, 480); c.bezierCurveTo(b.x - w + 16, 620, b.x - w * .5, 650, b.x, 650); c.bezierCurveTo(b.x + w * .5, 650, b.x + w - 16, 620, b.x + w, 480); c.stroke();
      c.beginPath(); c.ellipse(b.x, 480, w, 30, 0, 0, Math.PI); c.stroke();
      pill(c, b.T + ' ℃ 물', b.x, 696, b.T === 20 ? '#9fd3ff' : b.T === 40 ? '#ffb48a' : '#fff', 36);
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 1; i >= 0; i--) { var p = place(i); if (Math.abs(x - p.x) < 85 && Math.abs(y - p.y) < 135) { S.drag = i; S.pos = [x, y]; return true; } }
        return false;
      },
      move: function (x, y) { if (S.drag >= 0) S.pos = [x, y]; },
      up: function () {
        if (S.drag < 0) return; var h = S.h[S.drag], p = S.pos, b = -1;
        BOWL.forEach(function (q, i) { if (Math.abs(p[0] - q.x) < q.w / 2 + 20 && p[1] > 330) b = i; });
        if (b !== h.bowl) {
          h.bowl = b; h.t = 0; h.logged = false; h.felt = '';
          if (b >= 0) { h.d = BOWL[b].T - h.skin; h.felt = feel(h.d); h.from = h.prevT; }
        }
        S.drag = -1; S.pos = null;
      },
      step: function (dt) {
        S.t += dt;
        S.h.forEach(function (h, i) {
          var target = h.bowl >= 0 ? BOWL[h.bowl].T : 32;
          h.skin += (target - h.skin) * Math.min(1, dt / 1.3);
          if (h.bowl >= 0 && S.drag !== i) {
            h.t += dt;
            if (h.t > .8 && !h.logged) {
              var now = BOWL[h.bowl].T, was = h.from; h.logged = true;
              var col = h.d > 2 ? '#c2410c' : h.d < -2 ? '#1d6fb8' : '#777';
              out.push('<b>' + HN[i] + '</b> · ' + (was ? was + ' ℃ 물에 있다가 ' : '처음 ') + '→ <b>' + now + ' ℃ 물</b>: <b style="color:' + col + '">' + h.felt + '</b>');
              if (was && now === 30 && was !== 30) seen[was] = 1;
            }
            if (h.t > 3.5) h.prevT = BOWL[h.bowl].T;
          }
        });
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        BOWL.forEach(function (b) { bowlBack(c, b); });
        var i;
        for (i = 0; i < 2; i++) {
          var p = S.drag === i ? { x: S.pos[0], y: S.pos[1] } : place(i);
          hand(c, p.x + (i ? -1 : 1) * 14, p.y - 6, .5, Math.PI, { mirror: i === 1, arm: 380 });
        }
        BOWL.forEach(function (b) { bowlFront(c, b); });
        for (i = 0; i < 2; i++) {
          var h = S.h[i], q = S.drag === i ? { x: S.pos[0], y: S.pos[1] } : place(i);
          var cx0 = i ? 950 : 170;
          bx(c, cx0 - 150, 22, 300, 196, 20, 'rgba(255,255,255,.07)', 'rgba(255,255,255,.3)', 2);
          T(c, HN[i], cx0, 62, '#ffe0c8', 36, 'center', 900);
          if (h.bowl < 0 || S.drag === i) T(c, '물에 끌어 넣어요', cx0, 136, '#8e9bb0', 30, 'center', 800, 270);
          else {
            var ad = h.t > 3.5, col = h.d > 2 ? '#ffb48a' : h.d < -2 ? '#9fd3ff' : '#e5e5ea';
            T(c, h.t > .8 ? h.felt : '…', cx0, 108, col, 36, 'center', 900, 280);
            if (h.t > .8 && Math.abs(h.d) > 2) T(c, h.d > 0 ? '▲ 온점이 반응' : '◆ 냉점이 반응', cx0, 148, col, 28, 'center', 900, 280);
            bx(c, cx0 - 120, 165, 240, 12, 6, 'rgba(255,255,255,.18)'); bx(c, cx0 - 120, 165, 240 * clamp(h.t / 3.5, 0, 1), 12, 6, ad ? '#7cf29a' : '#ffd60a');
            T(c, ad ? '익숙해짐' : '익숙해지는 중', cx0, 206, ad ? '#7cf29a' : '#ffd60a', 24, 'center', 800, 270);
          }
          T(c, HN[i].slice(2), q.x + (i ? 66 : -66), q.y - 60, '#fff', 42, 'center', 900);
        }
        T(c, '물의 온도는 40 ℃를 넘기지 않아요', 560, 742, 'rgba(255,255,255,.6)', 24, 'center', 700, 520);
      }
    };
  }

  window.SE5 = { hand: hand, H: H, skin: skin, TYPES: TYPES, ITEMS: ITEMS, feather: feather, weight: weight, ice: ice, warmpack: warmpack, thorn: thorn, swab: swab, pulses: pulses, line: line, receptor: receptor, createStim: createStim, createTwo: createTwo, createWater: createWater };
})();
