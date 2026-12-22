/* 생물의 구성과 다양성 3차시 「생물의 구성 단계」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀, LF2 의 세포 그림을 빌려 씀)
   LF3.createZoom  : 줌 여행 — 손잡이를 끌면 세포 하나에서 몸 전체까지 연속으로 멀어짐. 동물(사람)·식물 두 길이 표에 쌓임.
   LF3.createBuild : 위 만들기 — 조직 조각을 위에 끌어 넣고 음식을 넣어 봄. 한 조직만 많이 넣은 위와 여러 조직이 함께 있는 위를 비교.
   LF3.createStem  : 단면 모형 — 세 조직계를 자른 면의 알맞은 자리에 붙이고, 노란 고리를 잎·줄기·뿌리로 옮겨 이어져 있는지 봄.
   과학 약속
   - 동물: 세포 → 조직 → 기관 → 기관계 → 개체 / 식물: 세포 → 조직 → 조직계 → 기관 → 개체.
   - 기관은 「여러 조직」이 모인 것(같은 조직이 많이 모인 것이 아님). 조직계는 뿌리·줄기·잎에 이어져 있음.
   - 몸 그림은 마주 본 모습: 위는 보는 사람의 오른쪽, 간은 왼쪽. 크기 비율·색은 실제와 다른 모형.
   - 위벽은 안쪽부터 상피조직 · 결합조직 · 근육조직, 신경조직은 근육층 사이에 그물처럼 있음(단순화).
   - 물관·체관, 울타리조직·해면조직, 소화 과정의 이름은 다루지 않음.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2, F = 'px Pretendard Variable, Pretendard, system-ui', YL = '#ffd60a';
  function rr(c, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + F; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function fit(c, s, x, y, mw, col, px, al, wt) { var p = px || 20; c.font = (wt || 700) + ' ' + p + F; while (p > 11 && c.measureText(s).width > mw) { p--; c.font = (wt || 700) + ' ' + p + F; } txt(c, s, x, y, col, p, al, wt); }
  function pill(c, s, x, y, col, px, bg) { px = px || 19; c.font = '800 ' + px + F; var w = c.measureText(s).width + 28, h = px * 2.1; c.fillStyle = bg || 'rgba(10,14,22,.92)'; rr(c, x - w / 2, y - h * .68, w, h, 13); c.fill(); txt(c, s, x, y, col, px, 'center', 800); return w; }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ss(a, b, v) { v = cl((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }
  function hs(i) { var s = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  /* 점을 지나는 부드러운 곡선 */
  function spl(c, P, closed, go) {
    var n = P.length, g = function (i) { return closed ? P[(i + n) % n] : P[cl(i, 0, n - 1)]; }; if (!go) c.beginPath();
    c.moveTo(P[0][0], P[0][1]);
    for (var i = 0; i < (closed ? n : n - 1); i++) { var a = g(i - 1), b = g(i), d = g(i + 1), e = g(i + 2); c.bezierCurveTo(b[0] + (d[0] - a[0]) / 6, b[1] + (d[1] - a[1]) / 6, d[0] - (e[0] - b[0]) / 6, d[1] - (e[1] - b[1]) / 6, d[0], d[1]); }
    if (closed) c.closePath();
  }
  function sample(P, closed, m) { var n = P.length, o = [], g = function (i) { return closed ? P[(i + n) % n] : P[cl(i, 0, n - 1)]; }; for (var i = 0; i < (closed ? n : n - 1); i++) for (var k = 0; k < m; k++) { var t = k / m, a = g(i - 1), b = g(i), d = g(i + 1), e = g(i + 2), q = function (j) { return .5 * (2 * b[j] + (d[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * t * t + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * t * t * t); }; o.push([q(0), q(1)]); } if (!closed) o.push(P[n - 1].slice()); return o; }
  function mir(P) { return P.concat(P.slice().reverse().map(function (p) { return [-p[0], p[1]]; })); }
  function L2() { return window.LF2; }

  /* =====================================================================
     사람 그림 (키 = 100, 가운데 x = 0, 정수리 y = 0). 앞에서 본 모습
     ===================================================================== */
  var TORSO = [[2.5, 12], [2.7, 15], [4.4, 16.8], [8, 17.9], [10.8, 19.2], [12.3, 22], [12.7, 26], [13, 31], [13.8, 36], [15.2, 41.5], [16.2, 46.6], [14.3, 47.2], [12.6, 42], [11.2, 36.6], [10.3, 31], [9.5, 26.4], [9.1, 31], [8.2, 37], [8.3, 41], [9.3, 45.5], [9.9, 50], [9.8, 56], [9, 64], [7.9, 71], [8, 76], [8, 81], [6.8, 88], [5.7, 94], [2.9, 94], [2.7, 88], [2.1, 80], [2.5, 72], [2, 64], [.6, 53.5]];
  function hand(c, s) {
    c.save(); c.translate(s * 15.3, 46.6); c.scale(s, 1); c.rotate(-.16); c.lineCap = 'round'; c.lineJoin = 'round';
    var FG = [[-.95, 4.1, -1.15, 7.7], [-.2, 4.4, -.25, 8.5], [.58, 4.3, .68, 8.1], [1.25, 3.9, 1.5, 7]];
    function all() { c.beginPath(); c.moveTo(-1, -.3); c.bezierCurveTo(-1.5, 1.5, -1.5, 3, -1.25, 4.4); c.lineTo(1.55, 4.2); c.bezierCurveTo(1.6, 2.6, 1.3, 1.2, 1, -.3); c.closePath(); }
    c.strokeStyle = '#b9785c'; [[1.12, '#b9785c'], [.86, '#f2c3a4']].forEach(function (q) { c.strokeStyle = q[1]; c.lineWidth = q[0]; FG.forEach(function (f) { c.beginPath(); c.moveTo(f[0], f[1]); c.lineTo(f[2], f[3]); c.stroke(); }); c.lineWidth = q[0] * 1.15; c.beginPath(); c.moveTo(-1, 1.5); c.quadraticCurveTo(-2.3, 2.6, -2.5, 4.9); c.stroke(); });
    all(); c.fillStyle = '#f2c3a4'; c.fill(); c.strokeStyle = 'rgba(185,120,92,.55)'; c.lineWidth = .13; c.beginPath(); c.moveTo(-1, -.3); c.bezierCurveTo(-1.5, 1.5, -1.5, 3, -1.25, 4.4); c.moveTo(1.55, 4.2); c.bezierCurveTo(1.6, 2.6, 1.3, 1.2, 1, -.3); c.stroke();
    c.fillStyle = '#fbe0d0'; FG.forEach(function (f) { c.beginPath(); c.ellipse(f[2], f[3] + .05, .22, .32, 0, 0, TAU); c.fill(); }); c.restore();
  }
  function bodyPath(c) { spl(c, mir(TORSO), true); }
  function headPath(c) { spl(c, mir([[0, .2], [2.6, .7], [4.2, 2.9], [4.5, 6], [4.1, 9], [2.8, 11.9], [1, 13.2]]), true); }
  /* ghost = 몸 윤곽만 (기관계를 그릴 바탕) */
  function person(c, ghost) {
    c.save(); c.lineJoin = 'round';
    if (ghost) {
      c.fillStyle = '#24344a'; c.strokeStyle = '#6f8aad'; c.lineWidth = .28;
      bodyPath(c); c.fill(); c.stroke(); headPath(c); c.fill(); c.stroke(); c.fillStyle = '#24344a'; c.fillRect(-2.3, 11.6, 4.6, 3); c.restore(); return;
    }
    hand(c, 1); hand(c, -1);
    [1, -1].forEach(function (s) { c.save(); c.scale(s, 1); spl(c, [[2.7, 92.4], [5.8, 92.4], [6.6, 95.2], [8.6, 97.4], [8.4, 99.6], [5, 100], [2.5, 99.4], [2.3, 96]], true); c.fillStyle = '#e9edf3'; c.fill(); c.strokeStyle = '#7d8896'; c.lineWidth = .25; c.stroke(); c.beginPath(); c.moveTo(2.4, 98.4); c.quadraticCurveTo(5.5, 99.3, 8.6, 98.4); c.strokeStyle = '#4a90d9'; c.lineWidth = .7; c.stroke(); c.restore(); });
    bodyPath(c); var g = c.createLinearGradient(-15, 0, 15, 0); g.addColorStop(0, '#e8b191'); g.addColorStop(.5, '#f6cfb4'); g.addColorStop(1, '#e8b191'); c.fillStyle = g; c.fill(); c.strokeStyle = '#b9785c'; c.lineWidth = .22; c.stroke();
    /* 반바지 · 티셔츠 */
    spl(c, mir([[0, 45], [9.3, 45], [10.3, 50], [10.5, 57], [10.2, 65.5], [6, 66.4], [1.9, 65.8], [1.1, 58], [0, 55]]), true); c.fillStyle = '#3c5a86'; c.fill(); c.strokeStyle = '#243a5c'; c.lineWidth = .22; c.stroke();
    c.beginPath(); var S = [[2.9, 15.8], [5, 16.6], [8.6, 17.5], [11.4, 18.8], [13, 22], [13.6, 30.6]], T = [[10, 31.4], [9.7, 27.4]], U = [[9.5, 31], [8.9, 38], [9.4, 43], [10.2, 48.4]];
    c.moveTo(0, 18.6); c.quadraticCurveTo(2.3, 18.4, 2.9, 15.8); [1, -1].forEach(function () { });
    var R = S.concat(T, U), L = R.slice().reverse().map(function (p) { return [-p[0], p[1]]; }); c.beginPath(); c.moveTo(0, 18.8); c.quadraticCurveTo(2.4, 18.4, 2.9, 15.8);
    R.slice(1).forEach(function (p, i) { var a = R[i]; if (i === 4 || i === 5 || i === 6) c.lineTo(p[0], p[1]); else c.quadraticCurveTo(a[0], a[1], (a[0] + p[0]) / 2, (a[1] + p[1]) / 2), c.lineTo(p[0], p[1]); });
    c.quadraticCurveTo(0, 49.6, -10.2, 48.4); L.slice(1).forEach(function (p) { c.lineTo(p[0], p[1]); }); c.quadraticCurveTo(-2.4, 18.4, 0, 18.8); c.closePath();
    c.fillStyle = '#54b8a6'; c.fill(); c.strokeStyle = '#2b7468'; c.lineWidth = .24; c.stroke(); c.strokeStyle = 'rgba(30,90,80,.45)'; c.lineWidth = .2; [[-8.6, 33, -6.4, 35], [8.6, 33, 6.4, 35], [-8.9, 43, -6, 42.4], [8.9, 43, 6, 42.4]].forEach(function (q) { c.beginPath(); c.moveTo(q[0], q[1]); c.quadraticCurveTo(q[0] * .85, q[3], q[2], q[3]); c.stroke(); });
    /* 머리 */
    [1, -1].forEach(function (s) { c.beginPath(); c.ellipse(s * 4.45, 7.2, .7, 1.25, s * .15, 0, TAU); c.fillStyle = '#eab595'; c.fill(); c.strokeStyle = '#b9785c'; c.lineWidth = .16; c.stroke(); });
    headPath(c); c.fillStyle = '#f6cfb4'; c.fill(); c.strokeStyle = '#b9785c'; c.lineWidth = .2; c.stroke();
    c.beginPath(); c.moveTo(-4.5, 6.4); c.bezierCurveTo(-5.4, 1.6, -3, -.9, .3, -.9); c.bezierCurveTo(3.6, -.8, 5.3, 1.8, 4.5, 6.4); c.bezierCurveTo(4.1, 5, 3.7, 4.1, 3, 3.4); c.bezierCurveTo(1.2, 4.2, -1.2, 4, -2.4, 3); c.bezierCurveTo(-3.4, 3.8, -4.1, 4.8, -4.5, 6.4); c.closePath(); c.fillStyle = '#3a2c28'; c.fill();
    [1, -1].forEach(function (s) { c.beginPath(); c.ellipse(s * 1.75, 6.9, .72, .46, 0, 0, TAU); c.fillStyle = '#fff'; c.fill(); dot(c, s * 1.75, 6.95, .4, '#33231d'); c.strokeStyle = '#4a342b'; c.lineWidth = .2; c.beginPath(); c.arc(s * 1.75, 7.1, .85, -2.7, -.45); c.stroke(); c.lineWidth = .3; c.beginPath(); c.moveTo(s * .95, 5.4); c.quadraticCurveTo(s * 1.9, 4.9, s * 2.8, 5.5); c.stroke(); });
    c.strokeStyle = '#c28164'; c.lineWidth = .18; c.beginPath(); c.moveTo(-.15, 7.2); c.quadraticCurveTo(-.7, 8.9, .3, 9); c.stroke(); c.strokeStyle = '#b4574e'; c.lineWidth = .32; c.lineCap = 'round'; c.beginPath(); c.moveTo(-1.2, 10.4); c.quadraticCurveTo(0, 11.1, 1.2, 10.4); c.stroke();
    c.restore();
  }

  /* =====================================================================
     기관 그림. 위의 좌표는 52~410 × 20~372
     ===================================================================== */
  var ST = [[164, 92], [206, 70], [262, 24], [334, 18], [392, 68], [412, 150], [394, 240], [342, 318], [264, 364], [180, 374], [112, 352], [62, 320], [52, 292], [62, 266], [104, 266], [158, 276], [202, 250], [222, 200], [206, 142]];
  var STAX = sample([[214, 60], [300, 90], [310, 170], [274, 270], [180, 322], [58, 293]], false, 8);
  function tube(c, P, w, a, b) { c.lineCap = 'butt'; c.lineJoin = 'round'; spl(c, P, false); c.strokeStyle = b; c.lineWidth = w + 7; c.stroke(); spl(c, P, false); c.strokeStyle = a; c.lineWidth = w; c.stroke(); }
  function stomach(c, cut) {
    c.save(); tube(c, [[150, -40], [160, 20], [186, 84]], 40, '#e58d86', '#8f3b40'); tube(c, [[64, 293], [20, 300], [-4, 332], [-8, 384]], 44, '#e9a184', '#8f3b40');
    spl(c, ST, true); var g = c.createRadialGradient(300, 110, 20, 250, 220, 260); g.addColorStop(0, '#f7b3a6'); g.addColorStop(.6, '#e17f79'); g.addColorStop(1, '#bf565b'); c.fillStyle = g; c.fill(); c.strokeStyle = '#8f3b40'; c.lineWidth = 5; c.stroke();
    c.save(); spl(c, ST, true); c.clip(); c.strokeStyle = 'rgba(143,59,64,.28)'; c.lineWidth = 3; for (var i = 0; i < 9; i++) { c.beginPath(); c.moveTo(250 + i * 19, 12); c.bezierCurveTo(258 + i * 18, 150, 226 + i * 17, 270, 60, 300 + i * 9); c.stroke(); } c.strokeStyle = 'rgba(255,240,235,.5)'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(350, 58); c.quadraticCurveTo(384, 110, 380, 176); c.stroke(); c.restore();
    if (cut) { var W = [[250, 120], [318, 104], [356, 160], [346, 238], [288, 300], [214, 316], [200, 292], [250, 246], [262, 190]];
      spl(c, W, true); c.fillStyle = '#a8464c'; c.fill(); c.save(); c.clip(); c.strokeStyle = '#f6c3b0'; c.lineWidth = 34; spl(c, W, true); c.stroke(); c.strokeStyle = '#d9776f'; c.lineWidth = 16; spl(c, W, true); c.stroke(); c.lineCap = 'round'; for (i = 0; i < 5; i++) { c.strokeStyle = i % 2 ? '#e79a8b' : '#d58277'; c.lineWidth = 11; c.beginPath(); c.moveTo(278 + i * 15, 128); c.bezierCurveTo(292 + i * 12, 180, 270 + i * 13, 240, 214 + i * 16, 300); c.stroke(); } c.restore(); spl(c, W, true); c.strokeStyle = '#7c2f35'; c.lineWidth = 4; c.stroke(); }
    c.restore();
  }
  function gut(c, P, r, a, b) { /* 볼록볼록한 큰창자 */ var S = sample(P, false, 14); [[r + .22, b], [r, a]].forEach(function (q) { S.forEach(function (p, i) { dot(c, p[0], p[1], q[0] * (.86 + .2 * Math.abs(Math.sin(i * .33))), q[1]); }); }); }
  var SU = .0224, SX = -1.1 - 58 * SU, SY = 35.8 - 293 * SU;
  /* 소화계 (사람 좌표) */
  function digest(c, o) {
    o = o || {}; c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    [[1.5, '#8f3b40'], [1.1, '#e58d86']].forEach(function (q) { c.strokeStyle = q[1]; c.lineWidth = q[0]; c.beginPath(); c.moveTo(0, 10.6); c.bezierCurveTo(.1, 16, .2, 24, 1.8, 30.6); c.stroke(); });
    gut(c, [[-5.2, 46.6], [-5.9, 43], [-5.8, 39.6], [-3, 39.2], [0, 40.1], [3.2, 39.1], [5.8, 38], [6.3, 42], [6, 45.6], [4, 47.6], [1.6, 47.4], [.3, 49], [0, 51.4]], .98, '#d99a72', '#7d4a2c');
    var P = [[-1.5, 36.6], [-2.6, 38.4], [-1, 41.4], [2.6, 41], [4, 42], [1, 42.6], [-3.4, 42.4], [-4.1, 43.5], [-.6, 43.9], [3.6, 43.5], [4.1, 44.7], [.4, 45.2], [-3.3, 44.9], [-3.5, 46.2], [0, 46.5], [2.4, 46.2]];
    [[1.28, '#8a4a3a'], [.98, '#f0b59a']].forEach(function (q) { spl(c, P, false); c.strokeStyle = q[1]; c.lineWidth = q[0]; c.stroke(); });
    spl(c, [[-1.9, 37.4], [.4, 36.9], [3, 36.4], [5.8, 34.9], [6.1, 35.7], [3.4, 37.7], [.4, 38.3], [-1.6, 38.6]], true); c.fillStyle = '#f2c65e'; c.fill(); c.strokeStyle = '#8d6a1c'; c.lineWidth = .18; c.stroke();
    c.save(); c.translate(SX, SY); c.scale(SU, SU); spl(c, ST, true); c.fillStyle = '#e8837c'; c.fill(); c.strokeStyle = '#8f3b40'; c.lineWidth = 9; c.stroke(); c.restore();
    spl(c, [[-8, 31], [-7, 28.6], [-3.6, 27.7], [.4, 28.4], [3.2, 29.6], [1.7, 31], [-1.4, 32.2], [-4, 34.6], [-7, 35.6], [-8, 34]], true); c.fillStyle = '#9a4a3e'; c.fill(); c.strokeStyle = '#57231d'; c.lineWidth = .2; c.stroke();
    c.restore();
  }
  /* 심장(가운데에서 보는 사람의 오른쪽으로 조금 치우침) */
  function heart(c) {
    c.save(); c.lineCap = 'round';
    [[1.5, '#7d1f28'], [1.12, '#d8434b']].forEach(function (q) { c.strokeStyle = q[1]; c.lineWidth = q[0]; c.beginPath(); c.moveTo(.6, 24.2); c.bezierCurveTo(.2, 20, 2.8, 19.6, 2.4, 23); c.stroke(); });
    [[1.3, '#24427a'], [.95, '#4f7fd0']].forEach(function (q) { c.strokeStyle = q[1]; c.lineWidth = q[0]; c.beginPath(); c.moveTo(-1.5, 20.2); c.lineTo(-1.6, 24.6); c.stroke(); });
    spl(c, [[-2, 23.8], [-.4, 22.8], [1.2, 23.3], [3, 23], [4.5, 24.8], [4.6, 27.4], [3.7, 29.9], [1.8, 29.6], [-.6, 28.4], [-2.2, 26.4]], true); var g = c.createRadialGradient(.8, 24.6, .3, 1.4, 26.4, 4); g.addColorStop(0, '#ef7a78'); g.addColorStop(1, '#b52f3a'); c.fillStyle = g; c.fill(); c.strokeStyle = '#6e1a24'; c.lineWidth = .22; c.stroke();
    c.strokeStyle = 'rgba(255,225,190,.75)'; c.lineWidth = .24; c.beginPath(); c.moveTo(1.4, 23.6); c.quadraticCurveTo(1.9, 26.2, 3.4, 29.2); c.moveTo(1.8, 25.6); c.quadraticCurveTo(.6, 26.4, .2, 27.8); c.stroke(); c.restore();
  }
  function vessels(c) {
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    function v(P, w, col) { spl(c, P, false); c.strokeStyle = col; c.lineWidth = w; c.stroke(); }
    [1, -1].forEach(function (s) { v([[.9 + .4 * s, 21], [2.4 * s, 18.2], [8 * s, 19.6], [11 * s, 23], [11.6 * s, 31], [13 * s, 38.6], [15 * s, 46]], .48, '#e2525a'); v([[-.9 + .4 * s, 20.6], [2.6 * s, 19.2], [7.6 * s, 20.7], [10.2 * s, 24], [10.9 * s, 31], [12.2 * s, 38.8], [14.5 * s, 46.2]], .48, '#5b8be0'); v([[.8 + .5 * s, 21], [1.5 * s, 16], [1.6 * s, 9]], .42, '#e2525a'); v([[-.8 + .5 * s, 21], [2.2 * s, 16], [2.5 * s, 9.4]], .42, '#5b8be0');
      v([[.5, 45], [3.2 * s, 49], [5 * s, 57], [5.3 * s, 71], [4.8 * s, 91]], .6, '#e2525a'); v([[-.5, 45.4], [4 * s, 49.6], [5.9 * s, 57], [6.1 * s, 71], [5.5 * s, 90]], .6, '#5b8be0'); });
    v([[2.2, 22], [1.4, 30], [.5, 38], [.5, 45]], .8, '#e2525a'); v([[-1.2, 28], [-.8, 36], [-.5, 45.4]], .8, '#5b8be0'); c.restore(); heart(c);
  }
  function lungs(c) {
    c.save(); c.lineCap = 'round';
    [[1.6, '#5e7486'], [1.1, '#cfe0ea']].forEach(function (q) { c.strokeStyle = q[1]; c.lineWidth = q[0]; c.beginPath(); c.moveTo(0, 9.4); c.lineTo(0, 21.6); c.stroke(); });
    var R = [[-1.5, 21.4], [-2.6, 18.7], [-4.4, 18.5], [-6.6, 21.4], [-7.9, 26], [-8, 30], [-6, 30.4], [-3.6, 29.2], [-1.7, 29.6], [-1.3, 25.4]], L = [[1.5, 21.4], [2.6, 18.7], [4.4, 18.5], [6.6, 21.4], [7.9, 26], [8, 30.4], [6, 31], [4.7, 29.6], [4.2, 27], [2.4, 25.6], [1.4, 24]];
    [R, L].forEach(function (P) { spl(c, P, true); c.fillStyle = '#ee9fa6'; c.fill(); c.strokeStyle = '#8f4350'; c.lineWidth = .24; c.stroke(); });
    c.strokeStyle = '#cfe0ea'; [1, -1].forEach(function (s) { c.lineWidth = .72; c.beginPath(); c.moveTo(0, 21.4); c.quadraticCurveTo(1.4 * s, 22.4, 3 * s, 23.6); c.stroke(); c.lineWidth = .36; [[3, 23.6, 4.8, 21.2], [3, 23.6, 6, 24.8], [4.2, 24.2, 5.9, 27.8]].forEach(function (q) { c.beginPath(); c.moveTo(q[0] * s, q[1]); c.lineTo(q[2] * s, q[3]); c.stroke(); }); });
    c.strokeStyle = '#8fa6b5'; c.lineWidth = .16; for (var i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-.5, 14 + i * 1.15); c.lineTo(.5, 14 + i * 1.15); c.stroke(); } c.restore();
  }
  function kidneys(c) {
    c.save(); c.lineCap = 'round'; [1, -1].forEach(function (s) { var y = s < 0 ? .7 : 0; c.strokeStyle = '#d8b25a'; c.lineWidth = .42; c.beginPath(); c.moveTo(3 * s, 36.4 + y); c.bezierCurveTo(2 * s, 39, 2.2 * s, 43, 1 * s, 47.4); c.stroke();
      spl(c, [[2.9 * s, 35.6 + y], [3 * s, 33.4 + y], [4.6 * s, 32.4 + y], [6 * s, 34 + y], [6 * s, 37 + y], [4.7 * s, 38.8 + y], [3.2 * s, 38 + y], [3.4 * s, 36.6 + y]], true); c.fillStyle = '#a84a4a'; c.fill(); c.strokeStyle = '#5c2023'; c.lineWidth = .22; c.stroke(); });
    spl(c, mir([[0, 46.6], [1.9, 47], [2.6, 48.8], [1.4, 50.6], [.4, 51.4]]), true); c.fillStyle = '#e6c36e'; c.fill(); c.strokeStyle = '#876420'; c.lineWidth = .22; c.stroke(); c.restore();
  }
  var SYS = { digest: digest, vessels: vessels, lungs: lungs, kidneys: kidneys, heart: heart };

  /* =====================================================================
     세포 · 조직 그림
     ===================================================================== */
  /* 위 안쪽의 기둥 모양 상피세포 */
  function colCell(c, x, y, w, h) {
    c.beginPath(); c.moveTo(x, y + h * .06); c.quadraticCurveTo(x + w / 2, y - h * .035, x + w, y + h * .06); c.lineTo(x + w * .985, y + h * .97); c.quadraticCurveTo(x + w / 2, y + h * 1.012, x + w * .015, y + h * .97); c.closePath();
    var g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#fbe3da'); g.addColorStop(.45, '#f5c3b4'); g.addColorStop(1, '#eda593'); c.fillStyle = g; c.fill(); c.strokeStyle = '#b0574c'; c.lineWidth = Math.max(1.5, w * .03); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.55)'; for (var i = 0; i < 9; i++) { c.beginPath(); c.arc(x + w * (.18 + .64 * hs(i + 3)), y + h * (.1 + .17 * hs(i + 31)), w * .05, 0, TAU); c.fill(); }
    L2().nucleus(c, x + w * .5, y + h * .72, w * .24); [[.28, .47, .9], [.7, .52, -1], [.3, .89, .2], [.74, .87, -.4]].forEach(function (m) { L2().mito(c, x + w * m[0], y + h * m[1], w * .12, m[2]); });
  }
  function sheet(c, n, w, h) { for (var i = -n; i <= n; i++) colCell(c, i * w - w / 2, -h / 2 + 10 * Math.sin(i * .8) * (w / 80), w, h); c.strokeStyle = '#d9b48f'; c.lineWidth = w * .1; c.beginPath(); for (i = -n; i <= n; i++) { var y = h / 2 + 10 * Math.sin(i * .8) * (w / 80) + w * .05; i === -n ? c.moveTo((i - .5) * w, y) : 0; c.lineTo(i * w, y); } c.lineTo((n + .5) * w, y); c.stroke(); }
  function muscle(c, x, y, w, h) { c.save(); rr(c, x, y, w, h, 10); c.clip(); c.fillStyle = '#a5404a'; c.fillRect(x, y, w, h); var n = 5, rh = h / n; for (var i = -1; i <= n; i++) for (var j = -1; j < 4; j++) { var l = w * .5, cx = x + (j + (i & 1 ? .5 : 0)) * l, cy = y + (i + .5) * rh; c.beginPath(); c.moveTo(cx - l * .55, cy); c.quadraticCurveTo(cx, cy - rh * .95, cx + l * .55, cy); c.quadraticCurveTo(cx, cy + rh * .95, cx - l * .55, cy); c.fillStyle = i & 1 ? '#e57c78' : '#dc6d6c'; c.fill(); c.strokeStyle = '#8c303a'; c.lineWidth = 1.5; c.stroke(); c.beginPath(); c.ellipse(cx, cy, rh * .5, rh * .2, 0, 0, TAU); c.fillStyle = '#6d4fae'; c.fill(); } c.restore(); }
  function nerve(c, x, y, w, h) { c.save(); rr(c, x, y, w, h, 10); c.fillStyle = '#2a2f45'; c.fill(); c.clip(); L2().neuron(c, x + w * .22, y + h * .34, h * .15, w * .46); L2().neuron(c, x + w * .3, y + h * .76, h * .13, w * .5); c.restore(); }
  function connect(c, x, y, w, h) { c.save(); rr(c, x, y, w, h, 10); c.fillStyle = '#f3e3bf'; c.fill(); c.clip(); c.lineCap = 'round'; for (var i = 0; i < 16; i++) { c.strokeStyle = i % 3 ? '#d8b36c' : '#c28f4b'; c.lineWidth = i % 3 ? 2 : 3.4; var y0 = y + h * hs(i), y1 = y + h * hs(i + 40); c.beginPath(); c.moveTo(x - 5, y0); c.bezierCurveTo(x + w * .3, y0 + 34 * (hs(i + 9) - .5), x + w * .6, y1 + 40 * (hs(i + 19) - .5), x + w + 5, y1); c.stroke(); } for (i = 0; i < 6; i++) { c.save(); c.translate(x + w * (.1 + .8 * hs(i + 71)), y + h * (.15 + .7 * hs(i + 77))); c.rotate(hs(i + 5) - .5); c.beginPath(); c.ellipse(0, 0, h * .13, h * .05, 0, 0, TAU); c.fillStyle = '#8fa9d6'; c.fill(); c.strokeStyle = '#4b68a0'; c.lineWidth = 1.4; c.stroke(); dot(c, 0, 0, h * .03, '#4a3282'); c.restore(); } c.restore(); }
  function epiPatch(c, x, y, w, h) { c.save(); rr(c, x, y, w, h, 10); c.fillStyle = '#3a2630'; c.fill(); c.clip(); var n = 5, q = w / n; for (var i = 0; i < n; i++) colCell(c, x + i * q, y + h * .1, q, h * .82); c.restore(); }
  var TS = [['상피조직', epiPatch, '#ffb4a8'], ['근육조직', muscle, '#ff8f8a'], ['신경조직', nerve, '#ffd97a'], ['결합조직', connect, '#f3dca6']];

  /* =====================================================================
     식물 그림
     ===================================================================== */
  function leaf(c, L) { /* 잎자루 끝 (0,0) → 잎 끝 (L,0) */
    c.save(); c.lineCap = 'round'; c.strokeStyle = '#4f8a35'; c.lineWidth = L * .028; c.beginPath(); c.moveTo(0, 0); c.lineTo(L * .2, 0); c.stroke();
    var U = [], n = 22; for (var i = 0; i <= n; i++) { var t = i / n, w = .215 * Math.pow(Math.sin(Math.PI * Math.pow(t, .78)), .9) + (i && i < n ? (i % 2 ? .009 : -.004) : 0); U.push([L * (.14 + .86 * t), -L * w]); }
    var P = U.concat(U.slice(1, -1).reverse().map(function (p) { return [p[0], -p[1]]; })); c.beginPath(); P.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); c.lineJoin = 'round';
    var g = c.createLinearGradient(0, -L * .22, 0, L * .22); g.addColorStop(0, '#7cc65a'); g.addColorStop(.5, '#4fa143'); g.addColorStop(1, '#3a8437'); c.fillStyle = g; c.fill(); c.strokeStyle = '#2b6429'; c.lineWidth = L * .007; c.stroke();
    c.strokeStyle = '#b9e29a'; c.lineWidth = L * .013; c.beginPath(); c.moveTo(L * .14, 0); c.lineTo(L * .97, 0); c.stroke();
    for (i = 1; i < 8; i++) [1, -1].forEach(function (s) { var x = L * (.14 + .095 * i), t = (i * .095 + .075) / .86, h = L * .185 * Math.sin(Math.PI * Math.pow(Math.min(1, t), .78)); c.lineWidth = L * .0065; c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + L * .035, s * h * .55, x + L * .095, s * h * .93); c.stroke(); c.lineWidth = L * .003; c.beginPath(); c.moveTo(x + L * .035, s * h * .45); c.lineTo(x + L * .1, s * h * .4); c.stroke(); });
    c.restore();
  }
  var STEM = [[0, 122], [5, 60], [-3, -10], [3, -90], [0, -196]], LEAF = [[2, 74, -1, 150, .3], [1, 26, 1, 165, -.3], [-2, -34, -1, 145, .42], [1, -84, 1, 122, -.52], [1, -130, -1, 92, .62]], ROOT = [[0, 118], [2, 160], [-3, 205], [1, 252]];
  function flower(c, x, y, r, rot) { c.save(); c.translate(x, y); c.rotate(rot || 0); for (var i = 0; i < 5; i++) { c.save(); c.rotate(i * TAU / 5); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-r * .75, -r * .4, -r * .6, -r * 1.1, 0, -r * .92); c.bezierCurveTo(r * .6, -r * 1.1, r * .75, -r * .4, 0, 0); var g = c.createRadialGradient(0, 0, 1, 0, 0, r); g.addColorStop(0, '#fff0f5'); g.addColorStop(.5, '#ff8fb4'); g.addColorStop(1, '#e8477f'); c.fillStyle = g; c.fill(); c.strokeStyle = '#a92a5b'; c.lineWidth = r * .04; c.stroke(); c.restore(); } dot(c, 0, 0, r * .17, '#ffe07a'); c.restore(); }
  function rootHairs(c) { c.lineCap = 'round'; for (var i = 0; i < 11; i++) { var t = i / 11, y = 134 + 104 * t, s = i % 2 ? 1 : -1, l = 66 * (1 - t * .7); [[4.6, '#8a6a42'], [3, '#e3cda2']].forEach(function (q) { c.strokeStyle = q[1]; c.lineWidth = q[0] * (1 - .4 * t); c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(s * l * .35, y + 4, s * l * .7, y + 16, s * l, y + 24 + 10 * hs(i)); c.stroke(); }); } }
  function flora(c, o) { /* 꽃이 핀 식물 한 포기(특정 종 아님): 가운데 (0,0), 높이 약 520 */
    o = o || {}; c.save(); c.lineCap = 'round'; if (!o.noSoil) { c.fillStyle = 'rgba(122,88,56,.34)'; rr(c, -210, 118, 420, 144, 20); c.fill(); c.strokeStyle = '#8a6a46'; c.lineWidth = 4; c.beginPath(); c.moveTo(-210, 119); c.lineTo(210, 119); c.stroke(); }
    rootHairs(c); [[12, '#8a6a42'], [8.5, '#ecd9b2']].forEach(function (q) { var S = sample(ROOT, false, 8); S.forEach(function (p, i) { if (i) { c.strokeStyle = q[1]; c.lineWidth = q[0] * (1 - .72 * i / S.length); c.beginPath(); c.moveTo(S[i - 1][0], S[i - 1][1]); c.lineTo(p[0], p[1]); c.stroke(); } }); });
    LEAF.forEach(function (l) { c.save(); c.translate(l[0], l[1]); c.scale(l[2], 1); c.rotate(l[4] * l[2] * (l[2] < 0 ? 1 : 1)); leaf(c, l[3]); c.restore(); });
    [[17, '#3f7030'], [12.5, '#8cc466']].forEach(function (q) { spl(c, STEM, false); c.strokeStyle = q[1]; c.lineWidth = q[0]; c.stroke(); });
    c.strokeStyle = '#5b9a43'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, -178); c.quadraticCurveTo(-26, -196, -40, -204); c.moveTo(0, -186); c.quadraticCurveTo(24, -204, 36, -214); c.stroke(); flower(c, -46, -208, 32, -.4); flower(c, 42, -218, 34, .5); flower(c, 0, -232, 30, 0); c.restore();
  }

  /* 자른 면: 칠한 것만 색, 나머지는 회색. m = {e,g,v} */
  var CO = { e: ['#ffd166', '#9a6d10'], g: ['#94d47a', '#3f7d33'], v: ['#ff9f80', '#a3422a'], x: ['#9aa4b4', '#4e5868'] };
  function pc(c, P, col, lw) { c.beginPath(); var n = P.length; for (var i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n], z = P[(i + n - 1) % n], q = .24; var x0 = a[0] + (z[0] - a[0]) * q, y0 = a[1] + (z[1] - a[1]) * q; i ? c.lineTo(x0, y0) : c.moveTo(x0, y0); c.quadraticCurveTo(a[0], a[1], a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q); } c.closePath(); c.fillStyle = col[0]; c.fill(); c.strokeStyle = col[1]; c.lineWidth = lw || 1.6; c.stroke(); }
  function ringCells(c, r0, r1, sz, col, seed) { var rm = (r0 + r1) / 2, n = Math.max(5, Math.round(TAU * rm / sz)), off = hs(seed) * TAU, A = []; for (var i = 0; i < n; i++) A.push(off + (i + (hs(seed * 7 + i) - .5) * .35) / n * TAU); for (i = 0; i < n; i++) { var a = A[i], b = A[(i + 1) % n] + (i === n - 1 ? TAU : 0), j = 1 - .04 * hs(seed + i * 3); pc(c, [[Math.cos(a) * r0, Math.sin(a) * r0], [Math.cos(a) * r1 * j, Math.sin(a) * r1 * j], [Math.cos(b) * r1 * j, Math.sin(b) * r1 * j], [Math.cos(b) * r0, Math.sin(b) * r0]], col); } }
  function clump(c, a, b, sz, col, seed, big) { /* 타원 안을 채운 세포 */ c.beginPath(); c.ellipse(0, 0, a, b, 0, 0, TAU); c.fillStyle = col[1]; c.fill(); c.save(); c.clip(); var i = 0; for (var y = -b; y <= b + sz; y += sz * .86) for (var x = -a; x <= a + sz; x += sz) { var px = x + ((Math.round(y / sz) & 1) ? sz / 2 : 0) + (hs(seed + i) - .5) * sz * .25, r = sz * (.38 + .12 * hs(seed + i * 3)); c.beginPath(); c.arc(px, y, r, 0, TAU); c.fillStyle = big ? '#fff2ea' : col[0]; c.fill(); if (big) { c.strokeStyle = col[0]; c.lineWidth = sz * .16; c.stroke(); } i++; } c.restore(); c.beginPath(); c.ellipse(0, 0, a, b, 0, 0, TAU); c.strokeStyle = col[1]; c.lineWidth = 2.4; c.stroke(); }
  function pick(m, k) { return m[k] ? CO[k] : CO.x; }
  function big2(col) { return col === CO.x ? ['#838d9d', '#454e5c'] : col; }
  function stemSec(c, m) { var R = 232, r; dot(c, 0, 0, R, '#1a2431'); for (r = R - 24; r > 12; r -= 27) ringCells(c, Math.max(0, r - 26), r, 30, pick(m, 'g'), r); for (var i = 0; i < 8; i++) { c.save(); c.rotate(i * TAU / 8 + .2); c.translate(152, 0); dot(c, 0, 0, 1, '#000'); var v = big2(pick(m, 'v')); c.save(); c.translate(-17, 0); clump(c, 26, 25, 15, v, i * 9, true); c.restore(); c.translate(21, 0); clump(c, 15, 23, 8.5, v, i * 5, false); c.restore(); } ringCells(c, R - 23, R, 32, pick(m, 'e'), 5); }
  function rootSec(c, m) { var R = 205, e = pick(m, 'e'), i, r; c.lineCap = 'round'; for (i = 0; i < 26; i++) { var a = i * TAU / 26 + .1 * hs(i), l = 34 + 20 * hs(i + 8), x = Math.cos(a), y = Math.sin(a), dx = -y * 9 * (hs(i + 2) - .5), dy = x * 9 * (hs(i + 2) - .5); [[13, e[1]], [9.5, e[0]]].forEach(function (q) { c.strokeStyle = q[1]; c.lineWidth = q[0]; c.beginPath(); c.moveTo(x * (R - 8), y * (R - 8)); c.quadraticCurveTo(x * (R + l * .5) + dx, y * (R + l * .5) + dy, x * (R + l), y * (R + l)); c.stroke(); }); }
    dot(c, 0, 0, R, '#1a2431'); for (r = R - 22; r > 78; r -= 26) ringCells(c, Math.max(70, r - 25), r, 31, pick(m, 'g'), r + 3); var v = big2(pick(m, 'v')); dot(c, 0, 0, 72, v[1]); c.save(); c.beginPath(); c.arc(0, 0, 69, 0, TAU); c.clip(); c.fillStyle = v[0]; c.globalAlpha = .55; c.fillRect(-72, -72, 144, 144); c.globalAlpha = 1; for (i = 0; i < 4; i++) { c.save(); c.rotate(i * TAU / 4 + TAU / 8); c.translate(46, 0); clump(c, 13, 18, 8, v, i * 7, false); c.restore(); c.save(); c.rotate(i * TAU / 4); [[17, 12], [39, 9.5], [57, 7]].forEach(function (q) { dot(c, q[0], 0, q[1], v[1]); dot(c, q[0], 0, q[1] * .66, '#fff2ea'); }); c.restore(); } dot(c, 0, 0, 12, v[1]); dot(c, 0, 0, 8, '#fff2ea'); c.restore(); ringCells(c, R - 21, R, 30, e, 11); }
  var LV = { x: 96, y: 26, a: 62, b: 58 };
  function leafSec(c, m, o) { /* 폭 600(±300), 높이 ±190 */
    o = o || {}; var W = o.w || 300, e = pick(m, 'e'), g = pick(m, 'g'), i, j; c.save(); c.beginPath(); c.rect(-W, -196, 2 * W, 392); c.clip(); c.fillStyle = '#1a2431'; c.fillRect(-W, -190, 2 * W, 380);
    var w = 44; for (j = 0; j < 2; j++) for (i = -Math.ceil(W / w) - 1; i <= W / w + 1; i++) { var x = i * w - w / 2, y = -159 + j * 83; if (o.live) L2().plant(c, x + 1.5, y, w - 3, 81, { t: 3.6 }); else { pc(c, [[x + 1.5, y], [x + w - 1.5, y], [x + w - 1.5, y + 81], [x + 1.5, y + 81]], g, 1.8); } }
    for (i = 0; i < W / 300 * 62; i++) { var sx = (hs(i * 3 + 1) * 2 - 1) * W, sy = 26 + hs(i * 5 + 2) * 112, r = 17 + 7 * hs(i + 4), P = []; sx = (Math.floor(i / 3) + .5) / (W / 300 * 62 / 3) * 2 * W - W + (hs(i) - .5) * 14; sy = 30 + (i % 3) * 45 + (hs(i + 7) - .5) * 10; if (Math.hypot(sx - LV.x, sy - LV.y) < 56) continue; for (j = 0; j < 7; j++) P.push([sx + Math.cos(j * TAU / 7) * r * (.82 + .4 * hs(i * 9 + j)), sy + Math.sin(j * TAU / 7) * r * (.82 + .4 * hs(i * 11 + j))]); pc(c, P, g, 1.8); if (o.live) for (j = 0; j < 4; j++) L2().chloro(c, sx + Math.cos(j * 1.57 + i) * r * .55, sy + Math.sin(j * 1.57 + i) * r * .55, 5, i + j); }
    var v = big2(pick(m, 'v')); c.save(); c.translate(LV.x, LV.y); c.beginPath(); c.ellipse(0, 0, LV.a - 4, LV.b - 2, 0, 0, TAU); c.fillStyle = v[1]; c.fill(); c.save(); c.translate(0, -19); clump(c, 46, 30, 18, v, 3, true); c.restore(); c.save(); c.translate(0, 28); clump(c, 38, 19, 9.5, v, 8, false); c.restore(); c.restore();
    for (i = -Math.ceil(W / 52) - 1; i <= W / 52 + 1; i++) { var ex = i * 52 + 9; pc(c, [[ex, -190], [ex + 50, -190], [ex + 50, -162], [ex, -162]], e, 2); var low = ((i % 5) + 5) % 5 === 3; if (low) { [0, 1].forEach(function (q) { c.beginPath(); c.ellipse(ex + 16 + q * 18, 176, 7, 13, q ? -.3 : .3, 0, TAU); c.fillStyle = e[0]; c.fill(); c.strokeStyle = e[1]; c.lineWidth = 2; c.stroke(); }); } else pc(c, [[ex, 162], [ex + 50, 162], [ex + 50, 190], [ex, 190]], e, 2); }
    c.restore();
  }

  /* =====================================================================
     구성 단계 그림: lv(c, 'A'|'P', 단계, 가운데 x, y, 배율). 기본 상자 900×520
     ===================================================================== */
  var NM = { A: ['세포', '조직', '기관', '기관계', '개체'], P: ['세포', '조직', '조직계', '기관', '개체'] };
  var EX = { A: ['위의 상피세포', '상피조직', '위', '소화계', '사람'], P: ['잎의 세포', '잎 세포의 조직', '기본조직계', '잎', '식물 한 포기'] };
  var LAY = {
    A: [function (c) { colCell(c, -110, -235, 220, 470); }, function (c) { sheet(c, 5, 80, 171); },
      function (c) { c.save(); c.scale(1.25, 1.25); c.translate(-231, -196); stomach(c, true); c.restore(); },
      function (c) { c.save(); c.beginPath(); c.rect(-300, -262, 600, 524); c.clip(); c.scale(13.4, 13.4); c.translate(0, -32); person(c, true); digest(c); c.restore(); },
      function (c) { c.save(); c.scale(5.1, 5.1); c.translate(0, -50); person(c); c.restore(); }],
    P: [function (c) { L2().plant(c, -130, -240, 260, 480, {}); }, function (c) { for (var i = -4; i <= 4; i++) L2().plant(c, i * 90 - 44, -83, 88, 166, { t: 7 }); },
      function (c) { leafSec(c, { g: 1 }, { w: 440, live: true }); },
      function (c) { c.save(); c.rotate(-.3); c.translate(-400, 0); leaf(c, 800); c.restore(); }, function (c) { flora(c); }]
  };
  /* k: 다음 단계 그림에서 앞 단계가 몇 배 작아지나, a: 그 자리, b: 노란 테두리의 반 크기 */
  function rot(x, y, a) { return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; }
  var lp = rot(-60, -70, -.3), pl = rot(82.5 - 60 * .206, -70 * .206, -.3);
  var LK = { A: [null, { k: 2.75, a: [0, 0], b: [42, 92] }, { k: 11, a: [139, 45], b: [36, 20] }, { k: 4.16, a: [37, 21], b: [64, 62] }, { k: 2.627, a: [0, -92], b: [62, 100] }],
    P: [null, { k: 2.89, a: [0, 0], b: [48, 88] }, { k: 2.05, a: [0, -118], b: [150, 46] }, { k: 15, a: lp, b: [30, 16] }, { k: 4.848, a: [1 + rot(82.5, 0, -.3)[0], 26 + rot(82.5, 0, -.3)[1]], b: [90, 48] }] };
  var CV = {};
  function lv(c, K, i, x, y, s) { /* 정지 그림은 한 번만 그려 둠 */
    var q = s > 1.15 ? 0 : 1, key = K + i; if (!q) { c.save(); c.translate(x, y); c.scale(s, s); LAY[K][i](c); c.restore(); return; }
    if (!CV[key]) { var e = document.createElement('canvas'), z = 1.7; e.width = 920 * z; e.height = 540 * z; var g = e.getContext('2d'); g.scale(z, z); g.translate(460, 270); LAY[K][i](g); CV[key] = e; }
    c.drawImage(CV[key], x - 460 * s, y - 270 * s, 920 * s, 540 * s);
  }

  /* =====================================================================
     1. 줌 여행
     ===================================================================== */
  function createZoom() {
    var W = 1120, H = 760, AR = { x: 14, y: 14, w: 906, h: 540 }, CX = 467, CY = 292, TX = 1020, T0 = 462, T1 = 104;
    var S, logs = [], got = { A: {}, P: {} }, fin = false;
    function reset() { S = { K: 'A', z: 0, to: null, drag: false, hold: 0, t: 0, moved: false }; got = { A: {}, P: {} }; fin = false; }
    reset();
    function zy(z) { return T0 + (T1 - T0) * z / 4; }
    function n(K) { return Object.keys(got[K]).length; }
    function down(x, y) {
      if (y < 78 && x > 24 && x < 300) { var K = x < 162 ? 'A' : 'P'; if (K !== S.K) { S.K = K; S.z = 0; S.to = null; S.hold = 0; } return true; }
      if (x > 930 && y > 40 && y < 545) { S.drag = true; S.to = null; S.off = Math.abs(y - zy(S.z)) < 60 ? zy(S.z) - y : 0; move(x, y); return true; }
      return false;
    }
    function move(x, y) { if (!S.drag) return; S.z = cl((y + S.off - T0) / (T1 - T0) * 4, 0, 4); S.moved = true; }
    function up() { if (!S.drag) return; S.drag = false; S.to = Math.round(S.z); }
    function step(dt) {
      S.t += dt; if (S.to != null) { S.z += (S.to - S.z) * Math.min(1, dt * 7); if (Math.abs(S.to - S.z) < .004) { S.z = S.to; S.to = null; } }
      var i = Math.round(S.z); if (S.moved && Math.abs(S.z - i) < .1 && !got[S.K][i]) { S.hold += dt; if (S.hold > .55) { S.hold = 0; got[S.K][i] = 1; logs.push((S.K === 'A' ? '동물' : '식물') + ' · <b>' + NM[S.K][i] + '</b> (' + EX[S.K][i] + ')'); if (n('A') === 5 && n('P') === 5 && !fin) { fin = true; logs.push('비교 · 동물에는 <b>기관계</b>, 식물에는 <b>조직계</b>가 있었어요'); } } } else S.hold = 0;
    }
    function view(c) {
      var K = S.K, i = Math.min(3, Math.floor(S.z)), f = S.z - i, L = LK[K][i + 1], k = L.k, e = f, s = Math.pow(k, 1 - e), p0 = k / (k - 1), q = [L.a[0] * p0 * (s - 1) / s, L.a[1] * p0 * (s - 1) / s];
      if (f < .001) { lv(c, K, i, CX, CY, 1); return; }
      if (f > .999) { lv(c, K, i + 1, CX, CY, 1); }
      else { c.save(); c.globalAlpha = ss(.02, .4, f); lv(c, K, i + 1, CX - q[0] * s, CY - q[1] * s, s); c.restore(); var o = 1 - ss(.45, .95, f); if (o > .01) { c.save(); c.globalAlpha = o; lv(c, K, i, CX + (L.a[0] - q[0]) * s, CY + (L.a[1] - q[1]) * s, s / k); c.restore(); } }
      if (f > .5) { var X = CX + (L.a[0] - q[0]) * s, Y = CY + (L.a[1] - q[1]) * s; c.save(); c.globalAlpha = ss(.5, .85, f) * (.65 + .35 * Math.sin(S.t * 3)); c.strokeStyle = YL; c.lineWidth = 4; c.setLineDash([11, 8]); rr(c, X - L.b[0] * s, Y - L.b[1] * s, 2 * L.b[0] * s, 2 * L.b[1] * s, 14); c.stroke(); c.restore(); }
    }
    function draw(c) {
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, W, H); c.save(); rr(c, AR.x, AR.y, AR.w, AR.h, 18); c.fillStyle = '#111d2c'; c.fill(); c.clip(); view(c); c.restore();
      if (S.z > .999 && Math.abs(S.z - Math.round(S.z)) < .002) { var i4 = Math.round(S.z), l = LK[S.K][i4]; if (i4) { c.save(); c.globalAlpha = .65 + .35 * Math.sin(S.t * 3); c.strokeStyle = YL; c.lineWidth = 4; c.setLineDash([11, 8]); rr(c, CX + l.a[0] - l.b[0], CY + l.a[1] - l.b[1], 2 * l.b[0], 2 * l.b[1], 14); c.stroke(); c.restore(); } }
      [['A', '동물', 28], ['P', '식물', 166]].forEach(function (b) { var on = S.K === b[0]; rr(c, b[2], 26, 128, 52, 26); c.fillStyle = on ? YL : 'rgba(20,30,44,.95)'; c.fill(); c.strokeStyle = on ? YL : '#5b6b80'; c.lineWidth = 2; c.stroke(); txt(c, b[1], b[2] + 64, 62, on ? '#1b1b1d' : '#d5deea', 24, 'center', 900); });
      var i = Math.round(S.z); if (got[S.K][i] && Math.abs(S.z - i) < .15) pill(c, NM[S.K][i] + ' · ' + EX[S.K][i], CX, 534, '#ffe27a', 24);
      /* 손잡이 */
      c.fillStyle = 'rgba(255,255,255,.06)'; rr(c, 934, 14, 172, 540, 18); c.fill(); c.lineCap = 'round'; c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 14; c.beginPath(); c.moveTo(TX, T0); c.lineTo(TX, T1); c.stroke();
      txt(c, '멀리', TX, 48, '#9fb0c6', 22, 'center', 700); txt(c, '가까이', TX, 541, '#9fb0c6', 22, 'center', 700);
      for (var j = 0; j < 5; j++) dot(c, TX, zy(j), 11, got[S.K][j] ? '#7cf29a' : '#5b6b80');
      var y = zy(S.z); if (S.hold > .05) { c.strokeStyle = '#7cf29a'; c.lineWidth = 8; c.beginPath(); c.arc(TX, y, 44, -TAU / 4, -TAU / 4 + TAU * cl(S.hold / .55, 0, 1)); c.stroke(); }
      if (!S.moved) { c.strokeStyle = 'rgba(255,214,10,' + (.35 + .35 * Math.sin(S.t * 4)) + ')'; c.lineWidth = 6; c.beginPath(); c.arc(TX, y, 46, 0, TAU); c.stroke(); }
      dot(c, TX, y, 36, YL); c.fillStyle = '#1d1d1f'; [[-1, -7], [1, 7]].forEach(function (q) { c.beginPath(); c.moveTo(TX, y + q[1] + 14 * q[0]); c.lineTo(TX - 13, y + q[1]); c.lineTo(TX + 13, y + q[1]); c.fill(); });
      /* 표 */
      ['A', 'P'].forEach(function (K, r) { var y0 = 570 + r * 92, w = 196; c.fillStyle = K === S.K ? 'rgba(255,214,10,.1)' : 'rgba(255,255,255,.05)'; rr(c, 14, y0, 1092, 84, 14); c.fill(); txt(c, r ? '식물' : '동물', 66, y0 + 52, r ? '#d5ecb0' : '#ffd0c8', 25, 'center', 900);
        for (var j = 0; j < 5; j++) { var x = 122 + j * w, on = got[K][j], key = fin && j > 0 && (K === 'A' ? j === 3 : j === 2); c.fillStyle = on ? (key ? 'rgba(255,214,10,.3)' : 'rgba(124,242,154,.18)') : 'rgba(255,255,255,.07)'; rr(c, x, y0 + 7, w - 16, 70, 12); c.fill(); if (key) { c.strokeStyle = YL; c.lineWidth = 3; c.stroke(); } if (on) { fit(c, NM[K][j], x + (w - 16) / 2, y0 + 37, w - 24, key ? YL : '#fff', 24, 'center', 900); fit(c, EX[K][j], x + (w - 16) / 2, y0 + 66, w - 24, '#b9c6d8', 18, 'center', 600); } else txt(c, String(j + 1), x + (w - 16) / 2, y0 + 52, '#6f7f95', 26, 'center', 800); if (j < 4) { c.fillStyle = '#8492a6'; c.beginPath(); c.moveTo(x + w - 13, y0 + 34); c.lineTo(x + w - 3, y0 + 42); c.lineTo(x + w - 13, y0 + 50); c.fill(); } } });
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: n('A') + n('P') }; }, _: function () { return S; } };
  }

  /* =====================================================================
     2. 위 만들기
     ===================================================================== */
  function createBuild() {
    var W = 1120, H = 760, OX = 160, OY = 82, SC = 1.07, TW = 212, RUN = 6.2;
    var BASE = sample(ST, true, 7), NB = BASE.length, PR = BASE.map(function (p) { var b = 1e9, g = 0; STAX.forEach(function (q, i) { var d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < b) { b = d; g = i / (STAX.length - 1); } }); return g; });
    var CK = ['위액이 나오나?', '음식을 섞나?', '움직임이 맞춰지나?', '서로 이어져 있나?'];
    var S, logs = [], one = 0, all = 0;
    function reset() { S = { w: [], g: null, run: -1, res: null, t: 0, msg: '조직 조각을 끌어 위에 넣어 봐요', mt: 6, food: null }; }
    reset();
    function cnt(k) { return S.w.filter(function (v) { return v === k; }).length; }
    function say(m) { S.msg = m; S.mt = 3; }
    function inS(x, y) { var px = (x - OX) / SC, py = (y - OY) / SC; return px > 20 && px < 440 && py > -10 && py < 400; }
    function busy() { return S.run >= 0 && S.run < RUN; }
    function down(x, y) {
      if (x > 800 && x < 1090 && y > 448 && y < 518) { if (S.w.length) { S.w = []; S.run = -1; S.res = null; say('위를 비웠어요. 다시 만들어 봐요'); } return true; }
      if (y > 572) { var k = Math.floor((x - 14) / (TW + 8)); if (k >= 0 && k < 5) { S.g = { k: k, x: x, y: y }; return true; } } return false;
    }
    function move(x, y) { if (S.g) { S.g.x = x; S.g.y = y; } }
    function up() {
      var g = S.g; if (!g) return; S.g = null; if (!inS(g.x, g.y)) return; if (busy()) { say('위가 일하는 중이에요. 잠시 기다려요'); return; }
      if (g.k < 4) { if (S.w.length >= 4) { say('조각은 4개까지예요. [위 비우기]로 다시 만들어요'); return; } S.w.push(g.k); S.run = -1; S.res = null; say(TS[g.k][0] + ' 조각을 넣었어요'); }
      else { if (!S.w.length) { say('조직 조각을 먼저 넣어요'); return; } S.run = 0; S.res = null; }
    }
    function judge() {
      var e = cnt(0), m = cnt(1), n = cnt(2), k = cnt(3), kinds = [e, m, n, k].filter(function (v) { return v; }).length; S.res = [e > 0, m > 0, m > 0 && n > 0, k > 0 && kinds > 1];
      var nm = []; [0, 1, 2, 3].forEach(function (i) { if (cnt(i)) nm.push(TS[i][0].replace('조직', '') + (cnt(i) > 1 ? '×' + cnt(i) : '')); }); var r = S.res, ox = function (v) { return v ? '○' : '✕'; }, a = r[0] && r[1] && r[2] && r[3];
      if (a) all = 1; if (kinds === 1 && S.w.length > 1) one = 1;
      logs.push('<b>' + nm.join(' + ') + '</b> → 위액 ' + ox(r[0]) + ' 섞기 ' + ox(r[1]) + ' 맞춤 ' + ox(r[2]) + ' 이음 ' + ox(r[3]) + (a ? ' · <b>위가 일해요!</b>' : ''));
      say(a ? '여러 조직이 함께 있어야 위가 일해요' : kinds === 1 && S.w.length > 1 ? '같은 조직만 많이 넣으니 어떤가요?' : '무엇이 모자랄까요?');
    }
    function step(dt) { S.t += dt; if (S.mt > 0) S.mt -= dt; if (busy()) { S.run += dt; if (S.run >= RUN) judge(); } }
    /* 벽의 모양: 안쪽으로 조이는 물결이 위에서 아래쪽 출구로 지나감. 신경조직이 없으면 여기저기 제각각 */
    function shape() {
      var on = busy() && S.run > 1.1 && cnt(1), n = cnt(2), P = BASE.map(function (p, i) { return p.slice(); }); if (!on) return P;
      var amp0 = 30 * ss(1.1, 1.7, S.run) * (1 - ss(RUN - .6, RUN, S.run)); return P.map(function (p, i) { var amp = amp0 * (1 - ss(.72, .9, PR[i])); var a = BASE[(i + NB - 1) % NB], b = BASE[(i + 1) % NB], tx = b[0] - a[0], ty = b[1] - a[1], L = Math.hypot(tx, ty) || 1, g = PR[i], d = 0; if (n) { for (var q = 0; q < 2; q++) { var u = ((S.run - 1.1) * .42 + q * .55) % 1.1; d += amp * Math.exp(-Math.pow((g - u) / .075, 2)) * ss(.08, .25, g); } } else d = amp * .8 * Math.max(0, Math.sin(S.run * 6.1 + i * .33) * Math.sin(S.run * 3.7 - i * .19)); return [p[0] - ty / L * d, p[1] + tx / L * d]; });
    }
    function off(P, i, d) { var n = P.length, a = P[(i + n - 1) % n], b = P[(i + 1) % n], tx = b[0] - a[0], ty = b[1] - a[1], L = Math.hypot(tx, ty) || 1; return [P[i][0] - ty / L * d, P[i][1] + tx / L * d]; }
    function poly(c, P) { c.beginPath(); P.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); }
    function organ(c) {
      var e = cnt(0), m = cnt(1), n = cnt(2), k = cnt(3), P = shape(); c.save(); c.translate(OX, OY); c.scale(SC, SC); c.lineJoin = 'round';
      if (!S.w.length) { c.setLineDash([14, 11]); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; poly(c, P); c.stroke(); spl(c, [[132, -36], [142, 24], [166, 88]], false); c.stroke(); spl(c, [[172, -42], [180, 14], [206, 70]], false); c.stroke(); spl(c, [[62, 266], [10, 278], [-26, 330], [-28, 388]], false); c.stroke(); spl(c, [[62, 320], [34, 326], [16, 350], [14, 388]], false); c.stroke(); c.setLineDash([]); c.restore(); return; }
      c.globalAlpha = .55; tube(c, [[150, -40], [160, 20], [186, 84]], 40, '#7a5a60', '#4d3439'); tube(c, [[64, 293], [20, 300], [-4, 332], [-8, 384]], 44, '#7a5a60', '#4d3439'); c.globalAlpha = 1;
      poly(c, P); c.fillStyle = '#2b1a22'; c.fill();
      var shake = !k && [e, m, n].filter(function (v) { return v; }).length > 1 ? 7 + (busy() ? 4 * Math.sin(S.run * 7) : 0) : 0, d = 0, M = m * 15, Nn = n ? 5 + n * 5 : 0;
      c.save(); poly(c, P); c.clip();
      var bands = []; if (m) { bands.push([1, d, M]); d += M + shake; } if (n && !m) { bands.push([2, d, Nn]); d += Nn + shake; } if (k) { bands.push([3, d, k * 11]); d += k * 11; } if (e) { bands.push([0, d, e * 17]); d += e * 17; }
      var col = { 1: ['#d96a6a', '#8c303a'], 3: ['#f0dcae', '#c28f4b'], 0: ['#f7c8b8', '#b0574c'], 2: ['#39415e', '#1d2338'] };
      bands.forEach(function (b) { var A = P.map(function (_, i) { return off(P, i, b[1]); }), B = P.map(function (_, i) { return off(P, i, b[1] + b[2]); }); c.beginPath(); A.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); B.slice().reverse().forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); c.fillStyle = col[b[0]][0]; c.fill('evenodd'); c.strokeStyle = col[b[0]][1]; c.lineWidth = 2;
        c.beginPath(); A.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); c.stroke(); c.beginPath(); B.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); c.stroke();
        if (b[0] === 0) { c.lineWidth = 1.6; A.forEach(function (p, i) { var q = B[i]; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); var r = B[(i + 1) % NB], z = A[(i + 1) % NB]; dot(c, (p[0] * 1.3 + q[0] * .7 + z[0] * 1.3 + r[0] * .7) / 4, (p[1] * 1.3 + q[1] * .7 + z[1] * 1.3 + r[1] * .7) / 4, 2.7, '#5a3f9a'); }); }
        if (b[0] === 1) for (var u = 0; u < m * 2; u++) { c.strokeStyle = u % 2 ? '#a5404a' : '#f0a09a'; c.lineWidth = 2; c.setLineDash([16, 7]); c.beginPath(); P.forEach(function (_, i) { var p = off(P, i, b[1] + b[2] * (u + .5) / (m * 2)); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); c.stroke(); c.setLineDash([]); }
        if (b[0] === 3) { c.strokeStyle = '#c28f4b'; c.lineWidth = 1.5; c.beginPath(); P.forEach(function (_, i) { var p = off(P, i, b[1] + b[2] * (.5 + .38 * Math.sin(i * 1.3))); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); c.stroke(); } });
      if (n) { var dd = m ? M * .5 : Nn * .5; c.strokeStyle = '#ffd97a'; c.lineWidth = 2.4 + n * .5; c.beginPath(); P.forEach(function (_, i) { var p = off(P, i, dd + (m ? 3 : 2) * Math.sin(i * .9)); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); c.stroke(); for (var i = 0; i < NB; i += 7) { var p = off(P, i, dd); dot(c, p[0], p[1], 4 + n * .7, '#ffe9a8'); dot(c, p[0], p[1], 2, '#5a3f9a'); } if (busy() && S.run > 1) for (i = 0; i < 6; i++) { p = off(P, Math.floor((S.run * 30 + i * NB / 6) % NB), dd); dot(c, p[0], p[1], 5, '#fffbe0'); } }
      c.restore(); c.strokeStyle = '#e9d8d4'; c.lineWidth = 3; poly(c, P); c.stroke();
      /* 들어오는 곳 · 나가는 곳 */ c.lineCap = 'round'; c.strokeStyle = '#2b1a22'; c.lineWidth = 24; c.beginPath(); c.moveTo(152, -44); c.quadraticCurveTo(160, 30, 198, 112); c.stroke(); c.lineWidth = 26; c.beginPath(); c.moveTo(96, 298); c.lineTo(58, 294); c.quadraticCurveTo(-4, 300, -8, 388); c.stroke();
      /* 음식 · 위액 */
      if (S.run >= 0) { var r = S.run, inn = ss(0, 1, r), mix = m ? ss(1.4, RUN - .5, r) : 0, juice = e ? ss(.9, 3.4, r) : 0;
        c.save(); poly(c, P.map(function (_, i) { return off(P, i, d + 1); })); c.clip(); if (juice) { var lvl = 352 - 92 * juice; c.fillStyle = 'rgba(190,226,120,.55)'; c.beginPath(); c.moveTo(20, 400); c.lineTo(20, lvl); for (i = 0; i <= 20; i++) c.lineTo(20 + i * 20, lvl + 3 * Math.sin(i * .8 + S.t * 3)); c.lineTo(420, 400); c.fill(); if (busy()) for (i = 0; i < 16; i++) { var ph = (r * .8 + hs(i)) % 1, q0 = off(P, Math.floor(hs(i + 9) * NB), d + 5); dot(c, q0[0], q0[1] + ph * ph * 60, 4.5, 'rgba(205,240,140,' + (1 - ph) + ')'); } } c.restore();
        for (i = 0; i < 14; i++) { var hx = 186 + (hs(i) - .5) * 24, hy = -30 + i * 2, a = 210 + (i % 7) * 18, by = 300 - Math.floor(i / 7) * 22, mx = a, my = by; if (m) { var w = mix * (busy() ? 1 : .8), an = S.t * (n ? 1.3 : 3 * hs(i + 3)) * (busy() ? 1 : 0) + i; mx = a + w * (Math.sin(an) * 44 * (hs(i + 5) + .4) - 18); my = by + w * (Math.cos(an * 1.2) * 22 * (hs(i + 6) + .3) - 8); } var x = hx + (mx - hx) * inn, y = hy + (my - hy) * inn; c.save(); c.translate(x, y); c.rotate(i + mix * 3); c.fillStyle = i % 3 ? '#e2b266' : '#a9d17c'; c.strokeStyle = '#7a5426'; c.lineWidth = 1.6; rr(c, -9, -7, 18, 14, 5); c.fill(); c.stroke(); c.restore(); } }
      c.restore();
    }
    function draw(c) {
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, W, H); rr(c, 14, 14, 760, 510, 18); c.fillStyle = '#111d2c'; c.fill(); c.save(); c.clip(); organ(c); c.restore();
      if (S.g && inS(S.g.x, S.g.y)) { rr(c, 18, 18, 752, 502, 16); c.strokeStyle = YL; c.lineWidth = 4; c.stroke(); }
      txt(c, '조직 조각 ' + S.w.length + ' / 4', 34, 54, '#c7d2e0', 22, 'left', 800);
      rr(c, 786, 14, 320, 510, 18); c.fillStyle = 'rgba(255,255,255,.06)'; c.fill();
      CK.forEach(function (s, i) { var y = 24 + i * 106, r = S.res; rr(c, 800, y, 292, 98, 14); c.fillStyle = r ? (r[i] ? 'rgba(124,242,154,.2)' : 'rgba(255,138,128,.18)') : 'rgba(255,255,255,.06)'; c.fill(); fit(c, s, 946, y + 38, 276, '#fff', 23, 'center', 800); txt(c, r ? (r[i] ? '○' : '✕') : '?', 946, y + 84, r ? (r[i] ? '#7cf29a' : '#ff8a80') : '#6f7f95', 30, 'center', 900); });
      rr(c, 800, 452, 292, 62, 20); c.fillStyle = S.w.length ? '#0A84FF' : '#2c3a4d'; c.fill(); txt(c, '위 비우기', 946, 492, S.w.length ? '#fff' : '#8593a6', 24, 'center', 900);
      if (S.mt > 0) pill(c, S.msg, W / 2, 556, '#ffe27a', 21);
      for (var k = 0; k < 5; k++) { var x = 14 + k * (TW + 8); rr(c, x, 574, TW, 176, 16); c.fillStyle = 'rgba(255,255,255,.1)'; c.fill(); if (!(S.g && S.g.k === k)) piece(c, k, x + TW / 2, 646, 1); txt(c, k < 4 ? TS[k][0] : '음식', x + TW / 2, 738, k < 4 ? TS[k][2] : '#ffe27a', 24, 'center', 900); }
      if (S.g) piece(c, S.g.k, S.g.x, S.g.y, 1.05);
    }
    function piece(c, k, x, y, s) { if (k < 4) { c.save(); c.translate(x, y); c.scale(s, s); TS[k][1](c, -90, -58, 180, 116); rr(c, -90, -58, 180, 116, 10); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.stroke(); c.restore(); } else { c.save(); c.translate(x, y); c.scale(s, s); /* 주먹밥 */ spl(c, [[0, -50], [20, -40], [52, 22], [44, 42], [0, 48], [-44, 42], [-52, 22], [-20, -40]], true); c.fillStyle = '#fbf8ef'; c.fill(); c.strokeStyle = '#b7ab8c'; c.lineWidth = 2.5; c.stroke(); for (var i = 0; i < 26; i++) { var a = hs(i) * TAU, r = Math.sqrt(hs(i + 50)) * 34; c.save(); c.translate(Math.cos(a) * r, 4 + Math.sin(a) * r * .9); c.rotate(a * 2); c.beginPath(); c.ellipse(0, 0, 5, 2.4, 0, 0, TAU); c.strokeStyle = '#d8ceb2'; c.lineWidth = 1.2; c.stroke(); c.restore(); } rr(c, -19, 12, 38, 36, 3); c.fillStyle = '#22382b'; c.fill(); c.restore(); } }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: one + all }; }, _: function () { return S; } };
  }

  /* =====================================================================
     3. 단면 모형
     ===================================================================== */
  function createStem() {
    var W = 1120, H = 760, PX = 222, PY = 270, QX = 776, QY = 270, FS = .94, QS = .92, KS = ['e', 'g', 'v'], NMS = { e: '표피조직계', g: '기본조직계', v: '관다발조직계' }, JOB = { e: '겉을 덮어 보호해요', g: '양분을 만들고 저장해요', v: '물과 양분이 지나가요' };
    var l = LEAF[1], tip = rot(l[3] * .82, 0, l[4]), jn = rot(0, 0, 0), PATH = [];
    (function () { for (var i = 0; i <= 20; i++) { var q = rot(l[3] * (.82 - .82 * i / 20), 0, l[4]); PATH.push([l[0] + q[0], l[1] + q[1], i < 17 ? 0 : 1, l[4] + Math.PI / 2, i < 17 ? 38 : 14]); } var S1 = sample(STEM, false, 14).filter(function (p) { return p[1] <= 112 && p[1] > 26; }).sort(function (a, b) { return a[1] - b[1]; }); S1.forEach(function (p) { PATH.push([p[0], p[1], 1, 0, 24]); }); sample(ROOT, false, 10).forEach(function (p) { if (p[1] > 128 && p[1] < 240) PATH.push([p[0], p[1], 2, 0, 22]); }); })();
    var PN = ['잎', '줄기', '뿌리'], SEC = [leafSec, stemSec, rootSec], S, logs = [], seen = {}, CA = {}, START = Math.floor(PATH.findIndex(function (p) { return p[1] > 68 && p[2] === 1 && p[3] === 0; }));
    function reset() { S = { i: START, m: {}, g: null, ring: false, hold: 0, t: 0, msg: '아래 조직계를 끌어 자른 면의 알맞은 자리에 붙여요', mt: 7, fade: 1, part: 1, prev: 1, moved: false }; seen = {}; }
    reset();
    function say(m) { S.msg = m; S.mt = 3.4; }
    function full() { return S.m.e && S.m.g && S.m.v; }
    function sec(c, p, a) { var key = p + (S.m.e ? 'e' : '') + (S.m.g ? 'g' : '') + (S.m.v ? 'v' : ''); if (!CA[key]) { var e = document.createElement('canvas'); e.width = 960; e.height = 800; var q = e.getContext('2d'); q.scale(1.5, 1.5); q.translate(320, 266); SEC[p](q, { e: S.m.e, g: S.m.g, v: S.m.v }); CA[key] = e; } c.save(); c.globalAlpha = a; c.drawImage(CA[key], QX - 320 * QS, QY - 266 * QS, 640 * QS, 533 * QS); c.restore(); }
    function hit(x, y) { x = (x - QX) / QS; y = (y - QY) / QS; var p = S.part, r = Math.hypot(x, y); if (p === 1) { if (r > 262) return null; if (r > 203) return 'e'; for (var i = 0; i < 8; i++) { var a = i * TAU / 8 + .2; if (Math.hypot(x - Math.cos(a) * 154, y - Math.sin(a) * 154) < 36) return 'v'; } return 'g'; } if (p === 2) { if (r > 270) return null; return r > 178 ? 'e' : r < 74 ? 'v' : 'g'; } if (Math.abs(x) > 305 || Math.abs(y) > 215) return null; if (Math.abs(y) > 156) return 'e'; return Math.hypot(x - LV.x, y - LV.y) < 60 ? 'v' : 'g'; }
    function near(x, y) { var b = 1e9, k = 0; PATH.forEach(function (p, i) { var d = Math.hypot(PX + p[0] * FS - x, PY + p[1] * FS - y); if (d < b) { b = d; k = i; } }); return [k, b]; }
    function down(x, y) { if (y > 572) { var k = Math.floor((x - 14) / 367); if (k >= 0 && k < 3) { S.g = { k: KS[k], x: x, y: y }; return true; } return false; } if (x < 432) { var q = near(x, y); if (q[1] < 90) { S.ring = true; move(x, y); return true; } } return false; }
    function move(x, y) { if (S.g) { S.g.x = x; S.g.y = y; return; } if (!S.ring) return; var q = near(x, y); S.i = q[0]; S.moved = true; var p = PATH[S.i][2]; if (p !== S.part) { S.prev = S.part; S.part = p; S.fade = 0; S.hold = 0; } }
    function up() {
      S.ring = false; var g = S.g; if (!g) return; S.g = null; var h = hit(g.x, g.y); if (!h) return; if (S.m[g.k]) { say('이미 붙였어요'); return; }
      if (h === g.k) { S.m[g.k] = 1; logs.push(PN[S.part] + ' 단면에 <b>' + NMS[g.k] + '</b>를 붙였어요'); say(full() ? '노란 고리를 잎과 뿌리로도 옮겨 봐요' : NMS[g.k] + '의 자리예요'); }
      else say(g.k === 'e' ? '겉을 덮어 보호하려면 어디에 있어야 할까요?' : g.k === 'v' ? '물이 지나가는 길은 작은 다발로 모여 있어요' : '가장 넓게 채우고 있는 곳을 찾아봐요');
    }
    function step(dt) { S.t += dt; if (S.mt > 0) S.mt -= dt; S.fade = Math.min(1, S.fade + dt * 3); if (full() && !seen[S.part]) { S.hold += dt; if (S.hold > .8) { S.hold = 0; seen[S.part] = 1; logs.push(PN[S.part] + ' · 세 조직계가 <b>모두</b> 있어요'); if (seen[0] && seen[1] && seen[2]) { logs.push('비교 · 자리는 달라도 세 조직계가 <b>잎·줄기·뿌리에 이어져</b> 있어요'); say('잎, 줄기, 뿌리에 모두 이어져 있어요'); } } } }
    var LAB = [{ e: [-190, -176, -196, -232], g: [-150, 60, -196, 232], v: [LV.x, LV.y, 190, 232] }, { e: [-150, -164, -214, -232], g: [-20, 20, -214, 236], v: [150, 30, 214, 236] }, { e: [-128, -150, -214, -232], g: [-110, 60, -214, 236], v: [20, 20, 214, 236] }];
    function draw(c) {
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, W, H); rr(c, 14, 14, 418, 510, 18); c.fillStyle = '#111d2c'; c.fill(); rr(c, 446, 14, 660, 510, 18); c.fill();
      if (!CA.fl) { var e = document.createElement('canvas'); e.width = 840; e.height = 1080; var q = e.getContext('2d'); q.scale(2, 2); q.translate(210, 270); flora(q); CA.fl = e; } c.drawImage(CA.fl, PX - 210 * FS, PY - 270 * FS, 420 * FS, 540 * FS);
      /* 노란 고리: 자르는 자리 */
      var p = PATH[S.i], x = PX + p[0] * FS, y = PY + p[1] * FS; c.save(); c.translate(x, y); c.rotate(p[3]); c.strokeStyle = YL; c.lineWidth = 6; c.beginPath(); c.ellipse(0, 0, p[4] + 6, 9, 0, 0, TAU); c.stroke(); c.restore();
      var hx = PX + (p[2] === 0 ? 0 : 70), pulse = S.moved ? 0 : .5 + .5 * Math.sin(S.t * 4); var ox = p[2] === 0 ? [x + 6, y + 62] : [x + 66, y + (p[3] ? 50 : 0)]; c.strokeStyle = YL; c.lineWidth = 4; c.beginPath(); c.moveTo(x + (ox[0] - x) * .3, y + (ox[1] - y) * .3); c.lineTo(ox[0], ox[1]); c.stroke(); if (pulse) { c.strokeStyle = 'rgba(255,214,10,' + pulse * .6 + ')'; c.lineWidth = 6; c.beginPath(); c.arc(ox[0], ox[1], 30, 0, TAU); c.stroke(); } dot(c, ox[0], ox[1], 23, YL); c.fillStyle = '#1d1d1f'; [[-1, -5], [1, 5]].forEach(function (a) { c.beginPath(); c.moveTo(ox[0], ox[1] + a[1] + 9 * a[0]); c.lineTo(ox[0] - 9, ox[1] + a[1]); c.lineTo(ox[0] + 9, ox[1] + a[1]); c.fill(); });
      PN.forEach(function (s, i) { if (seen[i]) txt(c, '✓ ' + s, 34, 50 + i * 36, '#7cf29a', 21, 'left', 800); });
      c.save(); rr(c, 446, 14, 660, 510, 18); c.clip(); if (S.fade < 1) sec(c, S.prev, 1 - S.fade); sec(c, S.part, S.fade); c.restore();
      pill(c, PN[S.part] + '을 자른 면'.replace('을', S.part === 0 ? '을' : '를'), 1010, 52, '#fff', 22, '#27405e');
      if (S.fade > .9) KS.forEach(function (k) { if (!S.m[k]) return; var a = LAB[S.part][k]; c.strokeStyle = CO[k][0]; c.lineWidth = 3; c.beginPath(); c.moveTo(QX + a[0] * QS, QY + a[1] * QS); c.lineTo(QX + a[2], QY + a[3] * .98); c.stroke(); dot(c, QX + a[0] * QS, QY + a[1] * QS, 7, '#fff'); pill(c, NMS[k], QX + a[2], QY + a[3] * .98 + 8, CO[k][0], 21, '#0b1220'); });
      if (S.g) { rr(c, 450, 18, 652, 502, 16); c.strokeStyle = YL; c.lineWidth = 3; c.setLineDash([12, 9]); c.stroke(); c.setLineDash([]); }
      KS.forEach(function (k, i) { var x = 14 + i * 367, on = S.m[k]; rr(c, x, 574, 358, 176, 16); c.fillStyle = on ? 'rgba(124,242,154,.14)' : 'rgba(255,255,255,.1)'; c.fill(); if (!(S.g && S.g.k === k)) clay(c, k, x + 60, 640, on ? .5 : 1); fit(c, NMS[k], x + 118, 636, 230, CO[k][0], 27, 'left', 900); fit(c, on ? '✓ 붙였어요' : '끌어서 붙이기', x + 118, 674, 230, on ? '#7cf29a' : '#9fb0c6', 20, 'left', 700); fit(c, JOB[k], x + 179, 728, 338, '#fff', 23, 'center', 700); });
      if (S.mt > 0) pill(c, S.msg, W / 2, 556, '#ffe27a', 21); if (S.g) clay(c, S.g.k, S.g.x, S.g.y, 1);
    }
    function clay(c, k, x, y, a) { c.save(); c.globalAlpha = a; c.translate(x, y); spl(c, [[-34, -18], [-8, -34], [26, -26], [38, 2], [24, 30], [-10, 34], [-38, 14]], true); var g = c.createRadialGradient(-10, -14, 3, 0, 0, 42); g.addColorStop(0, '#fff'); g.addColorStop(.35, CO[k][0]); g.addColorStop(1, CO[k][1]); c.fillStyle = g; c.fill(); c.strokeStyle = CO[k][1]; c.lineWidth = 2.5; c.stroke(); c.restore(); }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: Object.keys(seen).length }; }, _: function () { return S; } };
  }

  window.LF3 = { createZoom: createZoom, createBuild: createBuild, createStem: createStem, lv: lv, NM: NM, EX: EX, LK: LK, person: person, SYS: SYS, stomach: stomach, digest: digest, heart: heart, lungs: lungs, kidneys: kidneys, vessels: vessels, leaf: leaf, flora: flora, flower: flower, TS: TS, stemSec: stemSec, rootSec: rootSec, leafSec: leafSec, muscle: muscle, colCell: colCell, CO: CO, spl: spl };
})();
