/* 자극과 반응 1차시 「눈의 구조와 보는 과정」 · 눈 그림과 실험 (전역 SE1)
   SE1.eyeSide / eyeTop : 눈을 잘라 본 그림 (각막·홍채·동공·수정체·망막·황반·맹점·시각신경)
   SE1.createBlind : 화면의 고양이가 사라지는 직접 실험
   SE1.createPath  : 고양이를 끌어 빛의 길과 눈 안에 맺히는 상, 뇌까지의 전달 보기
   SE1.createSpot  : 위에서 본 왼쪽 눈 · 고양이를 옆으로 끌어 상이 맺히는 곳 찾기
   과학 약속
   - 한 점에서 나온 빛은 동공의 여러 곳을 지나 눈 안의 한 점에 모인다. 상은 위아래·좌우가 거꾸로다.
   - 빛은 각막과 수정체를 지나며 굴절된다. 눈에서 빛이 나가는 그림은 그리지 않는다.
   - 망막의 시각세포가 빛을 받아들이고, 자극이 시각신경을 거쳐 뇌로 전달된다. 빛 자체가 뇌로 가지 않는다.
   - 맹점은 시각신경이 모여 나가는 곳으로 시각세포가 없다. 황반에서 코 쪽으로 약 15° 떨어져 있다(폭 약 5°).
   - 그림은 단순화한 모형이며 신호를 나타내는 노란 점은 알아보기 쉽게 크게·느리게 그렸다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, F = 'px Pretendard Variable, Pretendard, system-ui';
  var BLIND = 15, HALF = 2.5, D2R = Math.PI / 180;
  function T(c, s, x, y, col, px, al, wt, max) {
    var p = px || 32, f = function () { c.font = (wt || 800) + ' ' + p + F; };
    f(); if (max) while (p > 16 && c.measureText(s).width > max) { p--; f(); }
    c.fillStyle = col || '#fff'; c.textAlign = al || 'center'; c.fillText(s, x, y);
  }
  function box(c, x, y, w, h, r, f, l, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (l) { c.strokeStyle = l; c.lineWidth = lw || 2; c.stroke(); } }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function lg(c, x0, y0, x1, y1, st) { var g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }
  function rg(c, x, y, r0, r1, st) { var g = c.createRadialGradient(x, y, r0, x, y, r1); st.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }
  function rnd(seed) { var s = seed || 1; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function pill(c, s, x, y, col, px) { c.font = '800 ' + px + F; var w = c.measureText(s).width + 28, z = parseFloat((/([\d.]+)px/.exec(c.font) || [0, px])[1]); box(c, x - w / 2, y - z * 1.04, w, z * 1.46, 12, 'rgba(5,10,18,.93)', col, 2); c.fillStyle = col; c.textAlign = 'center'; c.fillText(s, x, y); }
  function poly(c, S) { c.beginPath(); S.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); }

  /* ---------- 고양이 (앉은 모습, 앞에서) · 발 아래 가운데가 (x,y+50s), 높이 약 100s ---------- */
  function cat(c, x, y, s, col) {
    var body = col || '#e8953f', dark = '#9c5a1c', light = '#fbe3c2';
    c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = 'round'; c.lineCap = 'round';
    /* 꼬리 */
    c.beginPath(); c.moveTo(20, 40); c.bezierCurveTo(48, 50, 56, 22, 42, 8); c.strokeStyle = dark; c.lineWidth = 12; c.stroke(); c.strokeStyle = body; c.lineWidth = 8; c.stroke();
    /* 몸 */
    c.beginPath(); c.moveTo(-14, -6); c.bezierCurveTo(-24, 8, -34, 30, -28, 44); c.bezierCurveTo(-22, 54, 22, 54, 28, 44); c.bezierCurveTo(34, 30, 24, 8, 14, -6); c.closePath(); c.fillStyle = body; c.fill(); c.strokeStyle = dark; c.lineWidth = 2; c.stroke();
    c.beginPath(); c.moveTo(-9, 2); c.bezierCurveTo(-16, 22, -8, 34, 0, 36); c.bezierCurveTo(8, 34, 16, 22, 9, 2); c.closePath(); c.fillStyle = light; c.fill();
    /* 앞발 */
    [-10, 10].forEach(function (px) { c.beginPath(); c.moveTo(px - 6, 26); c.bezierCurveTo(px - 8, 40, px - 9, 50, px, 50); c.bezierCurveTo(px + 9, 50, px + 8, 40, px + 6, 26); c.fillStyle = body; c.fill(); c.strokeStyle = dark; c.lineWidth = 1.6; c.stroke(); c.beginPath(); c.moveTo(px - 2.6, 45); c.lineTo(px - 2.6, 49); c.moveTo(px + 2.6, 45); c.lineTo(px + 2.6, 49); c.stroke(); });
    /* 머리와 귀 */
    c.beginPath(); c.moveTo(-24, -30); c.bezierCurveTo(-27, -44, -26, -54, -22, -55); c.bezierCurveTo(-18, -54, -11, -48, -8, -45); c.bezierCurveTo(-3, -46, 3, -46, 8, -45); c.bezierCurveTo(11, -48, 18, -54, 22, -55); c.bezierCurveTo(26, -54, 27, -44, 24, -30); c.bezierCurveTo(30, -14, 18, -1, 0, -1); c.bezierCurveTo(-18, -1, -30, -14, -24, -30); c.closePath(); c.fillStyle = body; c.fill(); c.strokeStyle = dark; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#f2a9a0'; [[-1], [1]].forEach(function (v) { var k = v[0]; c.beginPath(); c.moveTo(k * 21, -50); c.quadraticCurveTo(k * 23, -42, k * 21, -36); c.quadraticCurveTo(k * 16, -43, k * 12, -45); c.closePath(); c.fill(); });
    c.strokeStyle = dark; c.lineWidth = 2.2; [-6, 0, 6].forEach(function (px) { c.beginPath(); c.moveTo(px, -44); c.lineTo(px * .7, -36); c.stroke(); });
    c.beginPath(); c.ellipse(0, -13, 12, 9, 0, 0, TAU); c.fillStyle = light; c.fill();
    [-10, 10].forEach(function (px) { c.beginPath(); c.ellipse(px, -24, 5.4, 6, 0, 0, TAU); c.fillStyle = '#c9e36a'; c.fill(); c.strokeStyle = '#3b2a12'; c.lineWidth = 1.4; c.stroke(); c.beginPath(); c.ellipse(px, -24, 1.8, 5, 0, 0, TAU); c.fillStyle = '#14100a'; c.fill(); dot(c, px - 1.6, -26.6, 1.5, '#fff'); });
    c.beginPath(); c.moveTo(-3.4, -16); c.lineTo(3.4, -16); c.lineTo(0, -12.6); c.closePath(); c.fillStyle = '#b8574f'; c.fill();
    c.strokeStyle = dark; c.lineWidth = 1.3; c.beginPath(); c.moveTo(0, -12.6); c.quadraticCurveTo(-3, -7, -7, -9); c.moveTo(0, -12.6); c.quadraticCurveTo(3, -7, 7, -9); c.stroke();
    c.strokeStyle = 'rgba(90,60,30,.75)'; c.lineWidth = .9; [-1, 1].forEach(function (k) { [-15, -11, -7].forEach(function (yy, i) { c.beginPath(); c.moveTo(k * 9, yy); c.quadraticCurveTo(k * 22, yy - 3 + i * 2, k * 33, yy - 3 + i * 4); c.stroke(); }); });
    c.restore();
  }

  /* ---------- 뇌 (옆모습, 가운데 (x,y), 폭 약 220s) ---------- */
  function brain(c, x, y, s, on) {
    c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round'; c.lineJoin = 'round';
    if (on) { c.fillStyle = rg(c, 0, 0, 40, 170, [[0, 'rgba(255,214,10,.45)'], [1, 'rgba(255,214,10,0)']]); c.fillRect(-180, -170, 360, 340); }
    /* 뇌줄기 · 소뇌 */
    c.beginPath(); c.moveTo(14, 34); c.bezierCurveTo(30, 60, 30, 82, 40, 108); c.lineTo(62, 102); c.bezierCurveTo(54, 74, 60, 54, 56, 34); c.closePath(); c.fillStyle = '#c98b85'; c.fill(); c.strokeStyle = '#7c4440'; c.lineWidth = 2.5; c.stroke();
    c.beginPath(); c.moveTo(50, 40); c.bezierCurveTo(64, 26, 112, 30, 104, 58); c.bezierCurveTo(98, 82, 58, 80, 48, 62); c.closePath(); c.fillStyle = '#d89a92'; c.fill(); c.stroke();
    c.lineWidth = 1.6; [42, 50, 58, 66].forEach(function (yy) { c.beginPath(); c.moveTo(56, yy); c.quadraticCurveTo(78, yy + 8, 100, yy); c.stroke(); });
    /* 대뇌 */
    c.beginPath(); c.moveTo(-104, 8); c.bezierCurveTo(-116, -34, -80, -78, -30, -80); c.bezierCurveTo(10, -96, 72, -78, 90, -50); c.bezierCurveTo(118, -30, 120, 14, 96, 30); c.bezierCurveTo(80, 48, 46, 40, 30, 36); c.bezierCurveTo(14, 56, -34, 58, -50, 38); c.bezierCurveTo(-72, 40, -100, 30, -104, 8); c.closePath();
    c.fillStyle = rg(c, -30, -40, 10, 170, [[0, '#f8c4bb'], [1, '#d58a84']]); c.fill(); c.strokeStyle = '#7c4440'; c.lineWidth = 3; c.stroke();
    c.lineWidth = 2.4; [[-84, -28, -60, -46, -66, -12, -38, -20], [-40, -62, -22, -40, -48, -36, -26, -14], [0, -74, 16, -52, -12, -40, 8, -20], [42, -66, 34, -42, 62, -44, 50, -16], [84, -30, 62, -28, 88, -4, 62, 4], [-72, 12, -50, -6, -30, 18, -8, 0], [-34, 30, -16, 14, 6, 36, 22, 14], [22, -6, 40, 10, 46, -16, 70, 18]].forEach(function (q) { c.beginPath(); c.moveTo(q[0], q[1]); c.bezierCurveTo(q[2], q[3], q[4], q[5], q[6], q[7]); c.stroke(); });
    c.restore();
  }

  /* ---------- 눈을 잘라 본 그림 ----------
     로컬 좌표: 눈알 가운데 (0,0), 앞쪽이 −x. ns = 시각신경이 나가는 쪽(+1 아래 / −1 위) */
  function geo(R, ns) {
    var Rr = R * .885, Nx = -.42 * R;
    function hit(ox, oy) { /* 물체점에서 수정체 뒤쪽 점(N)을 지나 망막에 닿는 곳 */
      var dx = Nx - ox, dy = -oy, L = Math.hypot(dx, dy); dx /= L; dy /= L;
      var b = Nx * dx, q = Nx * Nx - Rr * Rr, t = -b + Math.sqrt(b * b - q); return [Nx + t * dx, t * dy];
    }
    var fovea = [Rr, 0], disc = hit(Nx - 100 * Math.cos(BLIND * D2R), -ns * 100 * Math.sin(BLIND * D2R));
    return { R: R, Rr: Rr, N: [Nx, 0], hit: hit, fovea: fovea, disc: disc, ns: ns, lensX: -.6 * R, irisX: -.73 * R };
  }
  function eyeSide(c, cx, cy, R, o) {
    o = o || {}; var ns = o.ns || 1, G = geo(R, ns), k = R / 220, hi = o.hi || {};
    /* o.lz(0~1): 수정체 두께(0 얇음 · 1 두꺼움). 주지 않으면 1차시 그림 그대로. 두꺼워지면 지름이 조금 줄고 섬모체 고리가 좁아지며 가는 끈이 느슨해진다 */
    var lz = o.lz, has = lz != null, lf = has ? .095 + .085 * lz : .14, lb = has ? .14 + .12 * lz : .21, hh = has ? .375 - .045 * lz : .36, cs = has ? .05 * lz : 0;
    function lensPath(x) { var q = hh / .36; c.beginPath(); c.moveTo(x, -hh * R); c.bezierCurveTo(x - lf * R, -.25 * q * R, x - lf * R, .25 * q * R, x, hh * R); c.bezierCurveTo(x + lb * R, .26 * q * R, x + lb * R, -.26 * q * R, x, -hh * R); c.closePath(); }
    var da = Math.atan2(G.disc[1], G.disc[0]);
    c.save(); c.translate(cx, cy); c.lineCap = 'round'; c.lineJoin = 'round';
    /* 시각신경 (눈알 뒤에서 나감) */
    var ox = Math.cos(da), oy = Math.sin(da), nl = o.nerve == null ? .62 : o.nerve;
    var p0 = [ox * R * .97, oy * R * .97], p1 = [ox * R * (1 + nl * .55), oy * R * (1 + nl * .55)], p2 = [R * (1 + nl), oy * R * (1.05 + nl * .7)];
    var nerve = []; for (var i = 0; i <= 24; i++) { var t = i / 24, u = 1 - t; nerve.push([u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0], u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]]); }
    poly(c, nerve); c.lineCap = 'butt'; c.strokeStyle = '#8a6a2a'; c.lineWidth = .19 * R; c.stroke(); c.strokeStyle = '#efd68e'; c.lineWidth = .165 * R; c.stroke();
    c.strokeStyle = 'rgba(150,110,40,.6)'; c.lineWidth = 1.6 * k; [-.052, -.018, .018, .052].forEach(function (off) { poly(c, nerve.map(function (p) { return [p[0] - oy * off * R, p[1] + ox * off * R]; })); c.stroke(); });
    c.lineCap = 'round';
    /* 각막 (앞으로 볼록한 투명한 막) */
    var a0 = 2.62; var ex = Math.cos(a0) * R, ey = Math.sin(a0) * R;
    c.beginPath(); c.moveTo(ex, -ey); c.bezierCurveTo(-1.16 * R, -.4 * R, -1.16 * R, .4 * R, ex, ey); c.lineTo(ex + .05 * R, ey - .03 * R); c.bezierCurveTo(-1.07 * R, .36 * R, -1.07 * R, -.36 * R, ex + .05 * R, -ey + .03 * R); c.closePath();
    c.fillStyle = lg(c, -1.15 * R, 0, -.85 * R, 0, [[0, 'rgba(190,232,255,.95)'], [1, 'rgba(150,205,245,.7)']]); c.fill(); c.strokeStyle = '#d8f0ff'; c.lineWidth = 2.4 * k; c.stroke();
    c.beginPath(); c.moveTo(ex + .05 * R, -ey + .03 * R); c.bezierCurveTo(-1.07 * R, -.36 * R, -1.07 * R, .36 * R, ex + .05 * R, ey - .03 * R); c.closePath(); c.fillStyle = 'rgba(150,215,250,.22)'; c.fill();
    /* 공막 · 맥락막 · 망막 */
    function ring(r, a, col) { c.beginPath(); c.arc(0, 0, r, -a, a); c.closePath(); c.fillStyle = col; c.fill(); }
    c.beginPath(); c.arc(0, 0, R, -a0, a0); c.fillStyle = rg(c, 0, 0, R * .9, R, [[0, '#f6f1ea'], [1, '#d9cfc4']]); c.fill(); c.strokeStyle = '#94877c'; c.lineWidth = 2.4 * k; c.stroke();
    c.beginPath(); c.arc(0, 0, R * .945, -a0 + .05, a0 - .05); c.fillStyle = '#5b2f2a'; c.fill();
    c.beginPath(); c.arc(0, 0, R * .915, -2.3, 2.3); c.fillStyle = '#e98a6c'; c.fill();
    c.beginPath(); c.arc(0, 0, R * .85, 0, TAU); c.fillStyle = rg(c, -.2 * R, -.25 * R, 10, R, [[0, '#2d5c7e'], [1, '#14324a']]); c.fill();
    /* 앞방(각막과 홍채 사이) */
    c.beginPath(); c.moveTo(ex + .05 * R, -ey + .03 * R); c.lineTo(G.irisX, -.46 * R); c.lineTo(G.irisX, .46 * R); c.lineTo(ex + .05 * R, ey - .03 * R); c.bezierCurveTo(-1.07 * R, .36 * R, -1.07 * R, -.36 * R, ex + .05 * R, -ey + .03 * R); c.fillStyle = '#245272'; c.fill();
    /* 섬모체와 가는 끈 */
    [-1, 1].forEach(function (s) {
      c.strokeStyle = 'rgba(235,225,200,.75)'; c.lineWidth = 1.3 * k;
      for (var i = 0; i < 5; i++) { var fx0 = -.63 * R + i * .016 * R, fy0 = s * (.56 - i * .012 - cs) * R, fx1 = G.lensX - .03 * R + i * .02 * R, fy1 = s * (hh - .005) * R; c.beginPath(); c.moveTo(fx0, fy0); if (cs) c.quadraticCurveTo((fx0 + fx1) / 2 + cs * .9 * R, (fy0 + fy1) / 2, fx1, fy1); else c.lineTo(fx1, fy1); c.stroke(); }
      c.beginPath(); c.moveTo(ex + .04 * R, s * (ey - .02 * R)); c.quadraticCurveTo(-.55 * R, s * .72 * R, -.5 * R, s * (.66 - cs * .6) * R); c.quadraticCurveTo(-.56 * R, s * (.54 - cs) * R, -.68 * R, s * (.53 - cs) * R); c.closePath(); c.fillStyle = '#8c4f45'; c.fill();
    });
    /* 홍채 (가운데 빈 곳 = 동공) */
    var ph = o.pupil || .17;
    function irisDraw() {
    [-1, 1].forEach(function (s) {
      c.beginPath(); c.moveTo(ex + .03 * R, s * (ey - .03 * R)); c.quadraticCurveTo(-.8 * R, s * .36 * R, G.irisX - .045 * R, s * ph * R); c.quadraticCurveTo(G.irisX + .005 * R, s * (ph - .015) * R, G.irisX + .008 * R, s * (ph + .02) * R); c.quadraticCurveTo(-.7 * R, s * .38 * R, -.69 * R, s * .53 * R); c.closePath();
      c.fillStyle = lg(c, 0, s * ph * R, 0, s * .5 * R, [[0, '#8a5526'], [1, '#5a3315']]); c.fill(); c.strokeStyle = '#c99560'; c.lineWidth = 1.5 * k; c.stroke();
    });
    }
    irisDraw();
    /* 수정체 (앞이 덜 볼록한 볼록 렌즈 모양) */
    var lx = G.lensX;
    lensPath(lx);
    c.fillStyle = rg(c, lx - .02 * R, -.1 * R, 4, .42 * R, [[0, 'rgba(255,252,225,.96)'], [1, 'rgba(206,226,214,.85)']]); c.fill(); c.strokeStyle = '#f4f8dc'; c.lineWidth = 2 * k; c.stroke();
    if (has) irisDraw();   /* 홍채는 수정체 앞에 있다 */
    /* 황반(오목한 곳) · 맹점(시각신경이 나가는 곳) */
    var Rr = G.Rr;
    c.strokeStyle = '#f3c62c'; c.lineWidth = .055 * R; c.beginPath(); c.arc(0, 0, Rr, -.08, .08); c.stroke();
    dot(c, Rr + .006 * R, 0, .016 * R, '#b97d10');
    c.save(); c.rotate(da); box(c, R * .83, -.066 * R, .125 * R, .132 * R, .03 * R, '#efd68e'); c.strokeStyle = 'rgba(150,110,40,.7)'; c.lineWidth = 1.4 * k; [-.035, 0, .035].forEach(function (v) { c.beginPath(); c.moveTo(R * .84, v * R); c.lineTo(R * .99, v * R); c.stroke(); }); c.restore();
    /* 강조 */
    var glowStroke = function () { c.strokeStyle = 'rgba(255,214,10,.4)'; c.lineWidth = 16 * k; c.stroke(); c.strokeStyle = '#ffd60a'; c.lineWidth = 5 * k; c.stroke(); };
    if (hi.cornea) { c.beginPath(); c.moveTo(ex, -ey); c.bezierCurveTo(-1.16 * R, -.4 * R, -1.16 * R, .4 * R, ex, ey); glowStroke(); }
    if (hi.iris) [-1, 1].forEach(function (s) { c.beginPath(); c.moveTo(ex + .03 * R, s * (ey - .03 * R)); c.quadraticCurveTo(-.8 * R, s * .36 * R, G.irisX - .045 * R, s * ph * R); glowStroke(); });
    if (hi.pupil) { c.beginPath(); c.ellipse(G.irisX - .03 * R, 0, .045 * R, ph * R, 0, 0, TAU); glowStroke(); }
    if (hi.lens) { lensPath(lx); glowStroke(); }
    if (hi.retina) { c.beginPath(); c.arc(0, 0, Rr, -2.3, 2.3); glowStroke(); }
    if (hi.fovea) { c.beginPath(); c.arc(Rr, 0, .1 * R, 0, TAU); glowStroke(); }
    if (hi.disc) { c.beginPath(); c.arc(G.disc[0], G.disc[1], .11 * R, 0, TAU); glowStroke(); }
    if (hi.nerve) { poly(c, nerve); glowStroke(); }
    c.restore();
    G.cx = cx; G.cy = cy; G.path = nerve.map(function (p) { return [p[0] + cx, p[1] + cy]; }); G.W = function (p) { return [cx + p[0], cy + p[1]]; };
    return G;
  }
  /* 위에서 본 눈: 앞이 위쪽. 왼쪽 눈이면 코 쪽(화면 오른쪽)에 시각신경 */
  function eyeTop(c, cx, cy, R, o) {
    o = o || {}; var q = { ns: -1, hi: o.hi, nerve: o.nerve };
    c.save(); c.translate(cx, cy); c.rotate(Math.PI / 2); var G = eyeSide(c, 0, 0, R, q); c.restore();
    G.W = function (p) { return [cx - p[1], cy + p[0]]; };
    G.path = G.path.map(function (p) { return [cx - p[1], cy + p[0]]; });
    G.cx = cx; G.cy = cy; return G;
  }
  /* 선을 따라 흐르는 신호 점 */
  function signal(c, S, t, n, r) {
    var L = [0], i; for (i = 1; i < S.length; i++) L.push(L[i - 1] + Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]));
    var tot = L[L.length - 1];
    for (var j = 0; j < (n || 3); j++) {
      var s = ((t * .45 + j / (n || 3)) % 1) * tot; i = 1; while (i < S.length - 1 && L[i] < s) i++;
      var f = (s - L[i - 1]) / Math.max(.001, L[i] - L[i - 1]), x = S[i - 1][0] + (S[i][0] - S[i - 1][0]) * f, y = S[i - 1][1] + (S[i][1] - S[i - 1][1]) * f;
      dot(c, x, y, (r || 8) * 1.7, 'rgba(255,214,10,.3)'); dot(c, x, y, r || 8, '#ffd60a');
    }
  }
  /* 한 점 O(화면)에서 나와 눈 안의 점 I(화면)에 모이는 빛. 앞쪽에서 굴절: O → 각막 → 수정체 → I (옆에서 본 눈 전용) */
  function rays(c, G, O, I, col, t) {
    var R = G.R;
    [-.11, 0, .11].forEach(function (h) {
      var yo = O[1] - G.cy, yi = I[1] - G.cy;
      var k = [G.cx - (1.075 - h * h * 1.6) * R, G.cy + h * R + yo * .02], l = [G.cx + G.lensX + .02 * R, G.cy + h * R * .75 + yi * .04];
      poly(c, [O, k, l, I]); c.strokeStyle = col; c.lineWidth = 3; c.globalAlpha = .85; c.stroke(); c.globalAlpha = 1;
      var f = (t * .5) % 1, seg = [O, k, l, I], x, y, a, b, u = f * 3, n = Math.min(2, Math.floor(u)); a = seg[n]; b = seg[n + 1]; u -= n; x = a[0] + (b[0] - a[0]) * u; y = a[1] + (b[1] - a[1]) * u; dot(c, x, y, 5, col);
    });
  }

  /* ================= 실험 1: 사라지는 고양이 ================= */
  function createBlind() {
    var S, out = [], seen = {}, CX = 110, CY = 250, NY = 250, X0 = 240, DX = 100;
    function reset() { S = { sel: 0, t: 0, ans: {} }; }
    reset();
    function nx(i) { return X0 + (i - 1) * DX; }
    var B1 = { x: 130, y: 632, w: 400, h: 104 }, B2 = { x: 590, y: 632, w: 400, h: 104 };
    function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 1; i <= 9; i++) if (Math.abs(x - nx(i)) <= 50 && y > NY - 90 && y < NY + 90) { S.sel = i; return false; }
        if (S.sel && (inb(B1, x, y) || inb(B2, x, y))) {
          var v = inb(B1, x, y); S.ans[S.sel] = v; seen[S.sel] = 1;
          out.push('숫자 <b>' + S.sel + '</b>을 볼 때 · 고양이가 <b style="color:' + (v ? '#7cf29a">보여요' : '#ff9d8f">안 보여요') + '</b>');
        }
        return false;
      },
      move: function () {}, up: function () {},
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        T(c, '① 오른쪽 눈을 손으로 가려요 (누르지 않기)', 560, 52, '#fff', 36);
        T(c, '② 왼쪽 눈으로 숫자만 똑바로 봐요. 1부터 차례로!', 560, 104, '#ffd60a', 36);
        box(c, 24, 134, 1072, 236, 22, '#ffffff');
        cat(c, CX, CY, 1);
        for (var i = 1; i <= 9; i++) {
          var on = S.sel === i;
          if (on) dot(c, nx(i), NY, 38, '#ffd60a');
          T(c, String(i), nx(i), NY + 17, '#111', 48, 'center', 900);
        }
        T(c, '숫자를 누르면 표시돼요', 640, 348, '#57606a', 31, 'center', 700);
        T(c, '고양이를 쳐다보지 말고, 곁눈에 보이는지만 느껴요', 560, 424, '#cfe0ff', 32);
        T(c, '손에 든 화면은 약 30 cm, 안 사라지면 앞뒤로 천천히', 560, 472, '#9fb3c8', 31, 'center', 700, 1060);
        T(c, '큰 화면은 자리마다 사라지는 숫자가 달라요', 560, 518, '#9fb3c8', 31, 'center', 700, 1060);
        T(c, S.sel ? '③ 지금 ' + S.sel + '을 보고 있을 때, 고양이는?' : '③ 먼저 숫자를 눌러요', 560, 596, '#fff', 36);
        [[B1, '보여요', '#14452a', '#7cf29a', true], [B2, '안 보여요', '#5a1f24', '#ff9d8f', false]].forEach(function (b) {
          var on = S.sel && S.ans[S.sel] === b[4];
          c.globalAlpha = S.sel ? 1 : .4; box(c, b[0].x, b[0].y, b[0].w, b[0].h, 22, b[2], on ? '#fff' : b[3], on ? 7 : 3); T(c, b[1], b[0].x + b[0].w / 2, b[0].y + 70, '#fff', 48, 'center', 900); c.globalAlpha = 1;
        });
      }
    };
  }

  /* ================= 실험 2: 빛의 길 ================= */
  function createPath() {
    var S, out = [], seen = {}, EX = 620, EY = 380, ER = 200, OX = 130;
    var LAMP = { x: 30, y: 650, w: 330, h: 90 }, TRAY = { x: 400, y: 650, w: 330, h: 90 };
    function reset() { S = { on: false, y: 380, cover: null, drag: null, t: 0, moved: 0 }; }
    reset();
    function note(k, s) { if (seen[k]) return; seen[k] = 1; out.push(s); }
    function covered() { return S.cover && S.cover[0] > 230 && S.cover[0] < EX - ER * 1.06 && Math.abs(S.cover[1] - EY) < 150; }
    function seeing() { return S.on && !covered() && !(S.drag === 'cover'); }
    function judge() {
      if (!S.on) return;
      if (covered()) { note('cover', '<b>눈 앞을 가림</b> · 빛이 눈에 들어오지 못해 <b style="color:#ff9d8f">자극 없음</b> → 안 보여요'); return; }
      if (S.y < 310) note('up', '<b>고양이를 위로</b> · 눈 안의 상은 <b style="color:#ffd60a">아래로</b>');
      else if (S.y > 450) note('down', '<b>고양이를 아래로</b> · 눈 안의 상은 <b style="color:#ffd60a">위로</b>');
      else note('on', '<b>전등 켬</b> · 고양이에서 온 빛이 눈 안에 <b style="color:#ffd60a">거꾸로 선 상</b>');
    }
    function mini(c, x, y, title, flip, show, col) {
      box(c, x, y, 230, 196, 18, '#101d2e', col, 3);
      T(c, title, x + 115, y + 40, col, 31, 'center', 800, 214);
      if (show) { c.save(); c.translate(x + 115, y + 122 - (S.y - 380) * (flip ? .12 : -.12)); if (flip) c.rotate(Math.PI); cat(c, 0, 0, .9); c.restore(); }
      else T(c, S.on ? '없음' : '깜깜', x + 115, y + 134, '#7d8b9c', 42);
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (x >= LAMP.x && x <= LAMP.x + LAMP.w && y >= LAMP.y) { S.on = !S.on; if (!S.on && seen.on) note('off', '<b>전등 끔</b> · 눈을 떠도 빛이 없으면 <b style="color:#ff9d8f">자극 없음</b>'); else judge(); return false; }
        if (S.cover && Math.abs(x - S.cover[0]) < 60 && Math.abs(y - S.cover[1]) < 140) { S.drag = 'cover'; return true; }
        if (x >= TRAY.x && x <= TRAY.x + TRAY.w && y >= TRAY.y) { S.cover = [x, y]; S.drag = 'cover'; return true; }
        if (Math.abs(x - OX) < 80 && Math.abs(y - S.y) < 90) { S.drag = 'cat'; return true; }
        return false;
      },
      move: function (x, y) {
        if (S.drag === 'cat') S.y = Math.max(230, Math.min(530, y));
        if (S.drag === 'cover') S.cover = [x, y];
      },
      up: function () {
        var d = S.drag; S.drag = null;
        if (d === 'cover' && !covered()) S.cover = null;
        if (d) judge();
      },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = S.on ? '#0f2033' : '#05080d'; c.fillRect(0, 0, 1120, 760);
        var see = seeing();
        var G = eyeSide(c, EX, EY, ER, { nerve: .5 });
        /* 물체 */
        c.strokeStyle = 'rgba(255,255,255,.18)'; c.setLineDash([8, 10]); c.lineWidth = 3; c.beginPath(); c.moveTo(OX, 210); c.lineTo(OX, 560); c.stroke(); c.setLineDash([]);
        c.globalAlpha = S.on ? 1 : .28; cat(c, OX, S.y, 1.05); c.globalAlpha = 1;
        T(c, '↕ 끌기', OX, 595, '#9fd3ff', 31);
        var top = [OX, S.y - 55], bot = [OX, S.y + 50];
        if (see) {
          var tI = G.W(G.hit(top[0] - EX, top[1] - EY)), bI = G.W(G.hit(bot[0] - EX, bot[1] - EY));
          rays(c, G, top, tI, '#ffe27a', S.t); rays(c, G, bot, bI, '#7fd6ff', S.t + .5);
          dot(c, tI[0], tI[1], 9, '#ffe27a'); dot(c, bI[0], bI[1], 9, '#7fd6ff');
          signal(c, G.path, S.t, 3, 7);
          var end = G.path[G.path.length - 1];
          signal(c, [end, [end[0] + 30, end[1] + 26], [950, 545]], S.t, 2, 6);
        } else if (S.on && covered()) {
          [top, bot].forEach(function (p) { c.strokeStyle = '#ffe27a'; c.lineWidth = 3; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(S.cover[0] - 14, p[1] + (EY - p[1]) * ((S.cover[0] - p[0]) / (EX - ER - p[0]))); c.stroke(); });
        }
        brain(c, 985, 560, .85, see);
        T(c, '뇌', 985, 706, see ? '#ffd60a' : '#8b98a8', 34);
        mini(c, 866, 24, '눈 안에 맺힌 상', true, see, '#ffe27a');
        mini(c, 866, 602 - 372, '뇌가 알아차림', false, see, '#7cf29a');
        if (S.cover) { box(c, S.cover[0] - 17, S.cover[1] - 140, 34, 280, 12, '#3a3f47', '#c9d2de', 3); }
        box(c, LAMP.x, LAMP.y, LAMP.w, LAMP.h, 20, S.on ? '#6b5200' : '#1c2d45', '#ffd60a', S.on ? 5 : 3); T(c, S.on ? '전등 끄기' : '전등 켜기', LAMP.x + LAMP.w / 2, LAMP.y + 60, '#fff', 40, 'center', 900);
        box(c, TRAY.x, TRAY.y, TRAY.w, TRAY.h, 20, '#1c2d45', '#c9d2de', 3); T(c, '가리개 끌어내기 ↑', TRAY.x + TRAY.w / 2, TRAY.y + 58, '#fff', 34, 'center', 900, 310);
        T(c, '옆에서 본 모형 · 빛은 세 갈래만', 290, 56, 'rgba(255,255,255,.6)', 31, 'center', 700);
      }
    };
  }

  /* ================= 실험 3: 상이 맺히는 곳 (위에서 본 왼쪽 눈) ================= */
  var SPOT = { cx: 420, cy: 580, R: 150, card: 92 };
  function angleOf(dx, D) { return Math.atan2(dx, D) / D2R; }
  function createSpot() {
    var S, out = [], seen = {}, E = SPOT, D = E.cy - .42 * E.R - E.card;
    function xOf(th) { return E.cx + D * Math.tan(th * D2R); }
    function reset() { S = { th: -30, drag: false, t: 0, touched: false }; }
    reset();
    function zone(th) { if (th > -3 && th < 3) return 'star'; if (Math.abs(th + BLIND) <= HALF) return 'blind'; if (th < -BLIND) return 'far'; if (th < 0) return 'near'; return 'right'; }
    var NAME = { star: '★와 겹친 곳', far: '★에서 왼쪽으로 멀리', blind: '★의 왼쪽 어느 한 곳', near: '★의 왼쪽 가까이', right: '★의 오른쪽' };
    function judge() {
      var z = zone(S.th); if (seen[z]) return; seen[z] = 1;
      out.push('<b>' + NAME[z] + '</b> · ' + (z === 'blind' ? '상이 <b style="color:#ff9d8f">맹점</b>에 → 안 보여요' : z === 'star' ? '상이 <b style="color:#ffd60a">황반</b>에 → 또렷하게 보여요' : '상이 망막의 <b style="color:#7cf29a">시각세포가 있는 곳</b>에 → 보여요'));
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) { if (Math.abs(x - xOf(S.th)) < 60 && y < E.card + 90) { S.drag = true; return true; } return false; },
      move: function (x) { if (!S.drag) return; S.touched = true; S.th = Math.max(-32, Math.min(32, angleOf(x - E.cx, D))); },
      up: function () { if (S.drag) { S.drag = false; if (S.touched) judge(); } },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        box(c, 24, 24, 792, 136, 18, '#ffffff');
        T(c, '★', E.cx, E.card + 16, '#111', 48);
        var x = xOf(S.th), blind = Math.abs(S.th + BLIND) <= HALF;
        var G = eyeTop(c, E.cx, E.cy, E.R, { nerve: .5 });
        if (S.touched) {
          var O = [x, E.card], P = G.hit(G.N[0] - D, -(x - E.cx)), I = G.W(P), N = G.W(G.N);
          [-22, 0, 22].forEach(function (h) { poly(c, [O, [E.cx + h, E.cy - E.R * 1.04], I]); c.strokeStyle = 'rgba(255,226,122,.85)'; c.lineWidth = 3; c.stroke(); });
          dot(c, I[0], I[1], 10, blind ? '#ff6b6b' : '#7cf29a');
          if (!blind) signal(c, G.path, S.t, 3, 7);
        }
        cat(c, x, E.card, .5);
        c.strokeStyle = S.drag ? '#111' : '#d18b00'; c.lineWidth = 3; c.beginPath(); c.arc(x, E.card, 42, 0, TAU); c.stroke();
        T(c, '↔ 고양이를 끌어요', 190, 200, '#9fd3ff', 32);
        T(c, '눈은 ★만 보고 있어요', 650, 200, '#ffd60a', 32);
        T(c, '위에서 본 왼쪽 눈', 150, 560, '#cfe0ff', 31); T(c, '(코는 오른쪽)', 150, 606, '#cfe0ff', 31);
        /* 왼쪽 눈에 보이는 모습 */
        box(c, 838, 24, 258, 712, 18, '#101d2e', '#7cf29a', 3);
        T(c, '뇌가', 967, 76, '#7cf29a', 34); T(c, '알아차린 모습', 967, 122, '#7cf29a', 32, 'center', 800, 236);
        box(c, 852, 150, 230, 230, 14, '#ffffff');
        if (S.touched) {
          T(c, '★', 967, 283, '#111', 40);
          if (!blind) cat(c, 967 + (x - E.cx) * .33, 266, .4);
          T(c, Math.abs(S.th) < 3 ? '★와 겹쳤어요' : blind ? '고양이가 없어요' : '고양이가 보여요', 967, 436, blind ? '#ff9d8f' : '#fff', 31, 'center', 800, 236);
          T(c, '상의 위치', 967, 520, '#9fb3c8', 31, 'center', 700);
          T(c, blind ? '맹점' : Math.abs(S.th) < 3 ? '황반' : '망막', 967, 578, blind ? '#ff9d8f' : '#ffd60a', 48);
          T(c, blind ? '시각세포 없음' : '시각세포 있음', 967, 628, '#cfe0ff', 31, 'center', 700, 236);
        } else { T(c, '?', 967, 290, '#9aa7b5', 80); T(c, '끌면 나타나요', 967, 436, '#9fb3c8', 31, 'center', 700, 236); }
      }
    };
  }

  window.SE1 = { cat: cat, brain: brain, eyeSide: eyeSide, eyeTop: eyeTop, geo: geo, signal: signal, rays: rays, T: T, box: box, dot: dot, lg: lg, rg: rg, pill: pill, rnd: rnd, poly: poly, BLIND: BLIND, HALF: HALF, createBlind: createBlind, createPath: createPath, createSpot: createSpot };
})();
