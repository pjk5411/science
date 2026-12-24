/* 자극과 반응 2차시 「밝기·거리에 따른 눈의 변화」 · 눈 그림과 실험 (전역 SE2, 눈을 잘라 본 그림은 SE1 을 빌림)
   SE2.front       : 앞에서 가까이 본 눈 (홍채·동공). 동공 크기만 바뀌고 홍채의 바깥 테두리와 눈 크기는 그대로
   SE2.createLight : 손전등을 눈 옆에서 끌며 동공의 크기를 보고 사진으로 남기기
   SE2.createFocus : 물체를 끌고 수정체 두께를 바꿔 망막에 상이 또렷하게 맺히게 하기
   과학 약속
   - 밝으면 홍채가 확장되면서 동공이 작아지고, 어두우면 홍채가 축소되면서 동공이 커진다. 홍채 근육의 움직임은 다루지 않는다.
   - 가까이 있는 물체를 볼 때 수정체가 두꺼워지고 멀리 있는 물체를 볼 때 얇아진다. 섬모체와 진대의 조절 과정은 설명하지 않지만,
     그림은 사실대로 그린다(두꺼울 때 섬모체 고리가 좁아지고 가는 끈이 느슨함).
   - 수정체와 망막 사이의 거리는 바뀌지 않는다. 너무 얇으면 빛이 망막 뒤쪽에서 모일 모양이 되고, 너무 두꺼우면 망막 앞에서 모인다.
   - 눈의 조절은 실제로는 저절로 일어난다. 손잡이 조작, 두께·굴절 차이, 동공 크기 수치는 모형·예시다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, E = window.SE1, T = E.T, bx = E.box, dot = E.dot, lg = E.lg, rg = E.rg;
  var PMIN = 34, PMAX = 108, IR = 176;   /* 동공 반지름(그림 단위) · 홍채 바깥 반지름은 고정 */
  function mm(p) { return Math.round(p / IR * 12 * 10) / 10; }   /* 홍채 지름 약 12 mm 기준 예시값 */

  /* ---------- 앞에서 가까이 본 눈. 가운데 (x,y), 폭 약 760k ---------- */
  function front(c, x, y, k, o) {
    o = o || {}; var P = o.p == null ? 70 : o.p;
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round'; c.lineJoin = 'round';
    function shape() { c.beginPath(); c.moveTo(-390, 18); c.bezierCurveTo(-270, -193, -60, -258, 110, -235); c.bezierCurveTo(240, -202, 320, -36, 372, -6); c.bezierCurveTo(280, 120, 130, 188, -30, 180); c.bezierCurveTo(-190, 172, -300, 110, -390, 18); c.closePath(); }
    shape(); c.fillStyle = rg(c, 0, 0, 60, 440, [[0, '#fbf7f3'], [.7, '#e7dbd6'], [1, '#b9948c']]); c.fill();
    c.save(); shape(); c.clip();
    var r = E.rnd(41), i, IX = -6, IY = -14;
    c.fillStyle = rg(c, IX, IY, P, IR, [[0, '#4a290f'], [.16, '#a9702e'], [.55, '#8a5a24'], [.88, '#6a4018'], [1, '#2c1807']]); c.beginPath(); c.arc(IX, IY, IR, 0, TAU); c.fill();
    /* 홍채 결: 동공 가장자리에서 바깥 테두리까지 (동공이 커지면 짧아진다) */
    for (i = 0; i < 260; i++) {
      var a = r() * TAU, a2 = a + (r() - .5) * .14, f0 = r() * .25, f1 = .45 + r() * .55, r0 = P + (IR - P) * f0, r1 = P + (IR - P) * f1;
      c.strokeStyle = r() < .5 ? 'rgba(231,183,107,.4)' : 'rgba(52,28,8,.42)'; c.lineWidth = 1.5 + r() * 2.4;
      c.beginPath(); c.moveTo(IX + Math.cos(a) * r0, IY + Math.sin(a) * r0); c.quadraticCurveTo(IX + Math.cos(a2) * (r0 + r1) / 2, IY + Math.sin(a2) * (r0 + r1) / 2, IX + Math.cos(a) * r1, IY + Math.sin(a) * r1); c.stroke();
    }
    c.fillStyle = '#070403'; c.beginPath(); c.arc(IX, IY, P, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255,255,255,.9)'; c.beginPath(); c.ellipse(-62, -92, 24, 19, -.5, 0, TAU); c.fill();
    c.fillStyle = lg(c, 0, -235, 0, -65, [[0, 'rgba(60,20,15,.55)'], [1, 'rgba(60,20,15,0)']]); c.fillRect(-400, -255, 800, 200);
    if (o.hiIris) { c.strokeStyle = '#ffd60a'; c.lineWidth = 9; c.beginPath(); c.arc(IX, IY, IR - 3, 0, TAU); c.stroke(); c.beginPath(); c.arc(IX, IY, P + 5, 0, TAU); c.stroke(); }
    c.restore();
    c.fillStyle = '#c9776f'; c.beginPath(); c.moveTo(372, -6); c.bezierCurveTo(350, 2, 322, 22, 318, 42); c.bezierCurveTo(342, 42, 362, 24, 372, -6); c.fill();
    c.strokeStyle = '#4a2418'; c.lineWidth = 12; c.beginPath(); c.moveTo(-390, 18); c.bezierCurveTo(-270, -193, -60, -258, 110, -235); c.bezierCurveTo(240, -202, 320, -36, 372, -6); c.stroke();
    c.strokeStyle = 'rgba(130,70,55,.8)'; c.lineWidth = 4; c.beginPath(); c.moveTo(372, -6); c.bezierCurveTo(280, 120, 130, 188, -30, 180); c.bezierCurveTo(-190, 172, -300, 110, -390, 18); c.stroke();
    c.strokeStyle = 'rgba(120,60,45,.55)'; c.lineWidth = 5; c.beginPath(); c.moveTo(-360, -60); c.bezierCurveTo(-230, -310, 110, -360, 330, -110); c.stroke();
    var A = [[-390, 18], [-270, -193], [-60, -258], [110, -235]], B = [[110, -235], [240, -202], [320, -36], [372, -6]];
    function bz(S, u) { var v = 1 - u; return [v * v * v * S[0][0] + 3 * v * v * u * S[1][0] + 3 * v * u * u * S[2][0] + u * u * u * S[3][0], v * v * v * S[0][1] + 3 * v * v * u * S[1][1] + 3 * v * u * u * S[2][1] + u * u * u * S[3][1]]; }
    for (i = 0; i < 54; i++) { var f = i / 54, p = f < .62 ? bz(A, f / .62) : bz(B, (f - .62) / .38), dx = (f - .56) * 96, len = 44 + 30 * Math.sin(f * Math.PI) + (i % 3) * 9; c.strokeStyle = '#2a140c'; c.lineWidth = 3.4; c.beginPath(); c.moveTo(p[0], p[1]); c.quadraticCurveTo(p[0] + dx * .3, p[1] - len * .8, p[0] + dx, p[1] - len * .75); c.stroke(); }
    for (i = 0; i < 300; i++) { var g = r(), ex = -360 + g * 740 + (r() - .5) * 30, ey = -300 - 90 * Math.sin(Math.min(1, g * 1.15) * Math.PI * .82) + (r() - .5) * 44 * (1 - g * .6) + g * 40; c.strokeStyle = 'rgba(56,30,18,' + (.45 + r() * .4) + ')'; c.lineWidth = 2 + r() * 2.4; c.beginPath(); c.moveTo(ex, ey); c.quadraticCurveTo(ex + 22, ey - 14, ex + 48, ey - 10 + g * 18); c.stroke(); }
    c.restore();
    return { iris: [x + IX * k, y + IY * k], ir: IR * k, pr: P * k };
  }
  function skin(c, x, y, w, h, light) {
    c.fillStyle = lg(c, x, y, x + w, y + h, [[0, '#8a5a4a'], [.5, '#b07a64'], [1, '#8d5c4b']]); c.fillRect(x, y, w, h);
    c.fillStyle = 'rgba(8,8,20,' + (.62 - .6 * light).toFixed(3) + ')'; c.fillRect(x, y, w, h);
  }

  /* ================= 실험 1: 손전등과 눈 ================= */
  function createLight() {
    var S, out = [], seen = {}, NEAR = 750, FAR = 985, FY = 372, ON = { x: 30, y: 648, w: 340, h: 92 }, SHOT = { x: 400, y: 648, w: 340, h: 92 }, num = 0;
    function reset() { S = { on: false, x: FAR, p: PMAX, drag: false, t: 0, flash: 0 }; }
    reset();
    function level() { return S.on ? 1 - (S.x - NEAR) / (FAR - NEAR) * .65 : 0; }
    function target() { return PMAX - (PMAX - PMIN) * level(); }
    function where() { if (!S.on) return ['off', '손전등 끔']; if (S.x < NEAR + 70) return ['near', '손전등 가까이']; if (S.x > FAR - 70) return ['far', '손전등 멀리']; return ['mid', '손전등 중간']; }
    function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
    function thumb() {
      var cv = document.createElement('canvas'); cv.width = 260; cv.height = 190; var c = cv.getContext('2d');
      skin(c, 0, 0, 260, 190, level()); front(c, 132, 112, .32, { p: S.p }); return cv.toDataURL('image/jpeg', .82);
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(ON, x, y)) { S.on = !S.on; return false; }
        if (inb(SHOT, x, y)) {
          if (Math.abs(S.p - target()) > 3) return false;
          var w = where(); seen[w[0]] = 1; num++; S.flash = .35;
          out.push('<img alt="" src="' + thumb() + '" style="width:150px;height:110px;border-radius:8px;vertical-align:middle;margin-right:14px"><b>' + w[1] + '</b> · 동공 지름 약 <b style="color:#b58500">' + mm(S.p) + ' mm</b>');
          return false;
        }
        if (x > S.x - 90 && x < S.x + 130 && Math.abs(y - FY) < 90) { S.drag = x - S.x; return true; }
        return false;
      },
      move: function (x) { if (S.drag !== false) S.x = Math.max(NEAR, Math.min(FAR, x - S.drag)); },
      up: function () { S.drag = false; },
      step: function (dt) { S.t += dt; var tg = target(), tau = tg < S.p ? .35 : .8; S.p += (tg - S.p) * Math.min(1, dt / tau); if (S.flash > 0) S.flash -= dt; },
      draw: function (c) {
        var L = level();
        skin(c, 0, 0, 1120, 760, L);
        var G = front(c, 372, 390, .84, { p: S.p });
        /* 손전등이 움직이는 길 */
        c.strokeStyle = 'rgba(255,255,255,.45)'; c.setLineDash([10, 12]); c.lineWidth = 4; c.beginPath(); c.moveTo(NEAR - 50, FY + 70); c.lineTo(FAR + 90, FY + 70); c.stroke(); c.setLineDash([]);
        if (S.on) { c.save(); var g = lg(c, S.x - 40, 0, S.x - 440, 0, [[0, 'rgba(255,240,180,' + (.3 + .4 * L) + ')'], [1, 'rgba(255,240,180,0)']]); c.fillStyle = g; c.beginPath(); c.moveTo(S.x - 40, FY - 34); c.lineTo(S.x - 440, FY - 190); c.lineTo(S.x - 440, FY + 190); c.lineTo(S.x - 40, FY + 34); c.closePath(); c.fill(); c.restore(); }
        /* 손전등 */
        c.save(); c.translate(S.x, FY);
        c.fillStyle = lg(c, 0, -30, 0, 30, [[0, '#8d99a8'], [.4, '#d5dde8'], [1, '#515b68']]); c.beginPath(); c.moveTo(-42, -44); c.lineTo(-6, -40); c.quadraticCurveTo(8, -27, 26, -26); c.lineTo(112, -26); c.quadraticCurveTo(124, 0, 112, 26); c.lineTo(26, 26); c.quadraticCurveTo(8, 27, -6, 40); c.lineTo(-42, 44); c.closePath(); c.fill(); c.strokeStyle = '#2a3038'; c.lineWidth = 3; c.stroke();
        c.fillStyle = S.on ? '#fff6c0' : '#39424e'; c.beginPath(); c.ellipse(-42, 0, 10, 43, 0, 0, TAU); c.fill(); c.stroke();
        c.strokeStyle = 'rgba(40,48,58,.6)'; for (var i = 0; i < 6; i++) { c.beginPath(); c.moveTo(42 + i * 11, -25); c.lineTo(42 + i * 11, 25); c.stroke(); }
        bx(c, 2, -36, 26, 12, 5, S.on ? '#ff9f0a' : '#2a3038');
        c.restore();
        E.pill(c, '↔ 끌기', S.x + 36, FY + 128, '#fff', 31);
        E.pill(c, '손전등은 눈 옆에서! 눈 앞으로 비추지 않기', 560, 56, '#ffd60a', 34);
        E.pill(c, '홍채', 120, 160, '#fff', 34); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(150, 176); c.lineTo(G.iris[0] - G.ir * .78, G.iris[1] - G.ir * .5); c.stroke(); dot(c, G.iris[0] - G.ir * .78, G.iris[1] - G.ir * .5, 6, '#fff');
        E.pill(c, '동공', 120, 596, '#fff', 34); c.beginPath(); c.moveTo(160, 560); c.lineTo(G.iris[0] - G.pr * .5, G.iris[1] + G.pr * .5); c.stroke(); dot(c, G.iris[0] - G.pr * .5, G.iris[1] + G.pr * .5, 6, '#fff');
        [[ON, S.on ? '손전등 끄기' : '손전등 켜기', S.on ? '#6b5200' : '#1c2d45', '#ffd60a'], [SHOT, '사진 찍기', '#0a66c2', '#fff']].forEach(function (v) { bx(c, v[0].x, v[0].y, v[0].w, v[0].h, 20, v[2], v[3], 4); T(c, v[1], v[0].x + v[0].w / 2, v[0].y + 62, '#fff', 40, 'center', 900); });
        E.pill(c, '확대한 모습 · 크기는 예시', 940, 712, '#cfe0ff', 31);
        if (S.flash > 0) { c.fillStyle = 'rgba(255,255,255,' + S.flash + ')'; c.fillRect(0, 0, 1120, 760); }
      }
    };
  }

  /* ================= 실험 2: 수정체의 두께 ================= */
  function flower(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round';
    c.strokeStyle = '#3f8f3a'; c.lineWidth = 9; c.beginPath(); c.moveTo(0, 8); c.quadraticCurveTo(-8, 56, 0, 98); c.stroke();
    c.fillStyle = '#4fae46'; c.beginPath(); c.moveTo(-3, 62); c.bezierCurveTo(-20, 36, -50, 40, -56, 52); c.bezierCurveTo(-42, 70, -18, 72, -3, 62); c.fill();
    for (var i = 0; i < 6; i++) { c.save(); c.rotate(i * TAU / 6); c.fillStyle = '#ff7aa8'; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-26, -20, -18, -54, 0, -52); c.bezierCurveTo(18, -54, 26, -20, 0, 0); c.fill(); c.strokeStyle = '#b83a68'; c.lineWidth = 2; c.stroke(); c.restore(); }
    c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(0, 0, 16, 0, TAU); c.fill(); c.strokeStyle = '#a87500'; c.lineWidth = 3; c.stroke();
    c.restore();
  }
  function blurred(c, x, y, k, b) {   /* 흐린 모습: 조금씩 어긋나게 여러 번 겹쳐 그림 (필터를 못 쓰는 태블릿에서도 같게) */
    if (b < 1) { flower(c, x, y, k); return; }
    c.save(); c.globalAlpha = .12; for (var i = 0; i < 14; i++) { var a = i * TAU / 14, d = b * (i % 2 ? 1 : .55); flower(c, x + Math.cos(a) * d, y + Math.sin(a) * d, k); } c.restore();
  }
  /* 눈 앞 점 O에서 나온 빛이 각막·수정체를 지나 F(눈 안의 x)에서 모이는 모양 */
  function beam(c, cx, cy, R, ox, e, t) {
    var ret = cx + .885 * R, lx = cx - .6 * R, fx = ret - e * .75 * R, hits = [];
    [-.15, 0, .15].forEach(function (h) {
      var k = [cx - (1.075 - h * h * 1.6) * R, cy + h * R], l = [lx + .02 * R, cy + h * R * .8];
      var yr = l[1] + (cy - l[1]) * (ret - l[0]) / (fx - l[0]), S = [[ox, cy], k, l, [ret, yr]];
      E.poly(c, S); c.strokeStyle = '#ffe27a'; c.lineWidth = 3.5; c.stroke(); hits.push(yr - cy);
      if (fx > ret + 6 && h) { c.setLineDash([7, 8]); c.strokeStyle = 'rgba(255,226,122,.75)'; c.beginPath(); c.moveTo(ret, yr); c.lineTo(fx, cy); c.stroke(); c.setLineDash([]); }
      var f = (t * .5 + h + 1) % 1, n = Math.min(2, Math.floor(f * 3)), u = f * 3 - n; dot(c, S[n][0] + (S[n + 1][0] - S[n][0]) * u, S[n][1] + (S[n + 1][1] - S[n][1]) * u, 6, '#ffe27a');
    });
    return { fx: fx, hits: hits };
  }
  function createFocus() {
    var S, out = [], seen = {}, CX = 640, CY = 300, R = 172, FARX = 70, NEARX = 280, SL = { x0: 270, x1: 690, y: 694 }, REC = { x: 850, y: 648, w: 240, h: 92 };
    function reset() { S = { u: 0, lz: .5, go: false, drag: null, t: 0 }; }   /* u: 0 먼 곳 ~ 1 가까운 곳 */
    reset();
    function ox() { return FARX + (NEARX - FARX) * S.u; }
    function err() { return S.lz - S.u; }
    function sharp() { return Math.abs(err()) < .13; }
    function dist() { return S.u < .25 ? ['far', '먼 곳'] : S.u > .75 ? ['near', '가까운 곳'] : ['mid', '중간 거리']; }
    function thick() { return S.lz < .25 ? '얇게' : S.lz > .75 ? '두껍게' : '중간 두께'; }
    function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(REC, x, y)) {
          if (!S.go) return false;
          var d = dist(); if (sharp() && d[0] !== 'mid') seen[d[0]] = 1;
          out.push('<b>' + d[1] + '</b>의 꽃 · 수정체 <b>' + thick() + '</b> · <b style="color:' + (sharp() ? '#1f9d55">또렷하게 보여요' : '#e0483a">흐리게 보여요') + '</b>');
          return false;
        }
        if (Math.abs(y - SL.y) < 56 && x > SL.x0 - 40 && x < SL.x1 + 40) { S.drag = 'lens'; S.go = true; this.move(x, y); return true; }
        if (Math.abs(x - ox()) < 80 && Math.abs(y - CY - 20) < 140) { S.drag = 'obj'; S.go = true; return true; }
        return false;
      },
      move: function (x) {
        if (S.drag === 'lens') S.lz = Math.max(0, Math.min(1, (x - SL.x0) / (SL.x1 - SL.x0)));
        if (S.drag === 'obj') S.u = Math.max(0, Math.min(1, (x - FARX) / (NEARX - FARX)));
      },
      up: function () { S.drag = null; },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        E.eyeSide(c, CX, CY, R, { nerve: .25, lz: S.lz, hi: { lens: S.drag === 'lens' } });
        var B = null, x = ox();
        if (S.go) B = beam(c, CX, CY, R, x, err(), S.t);
        flower(c, x, CY, .8);
        c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 4; c.setLineDash([9, 11]); c.beginPath(); c.moveTo(FARX - 20, 470); c.lineTo(NEARX + 20, 470); c.stroke(); c.setLineDash([]); dot(c, x, 470, 11, '#9fd3ff');
        T(c, '먼 곳', FARX + 10, 520, '#cfe0ff', 34); T(c, '가까운 곳', NEARX - 6, 520, '#cfe0ff', 34);
        E.pill(c, '↔ 꽃을 끌어요', 165, 150, '#9fd3ff', 32);
        /* 눈에 보이는 모습 */
        bx(c, 884, 24, 212, 262, 18, '#101d2e', '#7cf29a', 3); T(c, '보이는 모습', 990, 66, '#7cf29a', 32, 'center', 800, 196);
        bx(c, 900, 84, 180, 188, 12, '#fff');
        if (B) { c.save(); c.beginPath(); c.rect(900, 84, 180, 188); c.clip(); blurred(c, 990, 152, 1, Math.min(26, Math.max(0, Math.abs(err()) - .12) * 46)); c.restore(); } else T(c, '?', 990, 206, '#9aa7b5', 76);
        /* 망막 확대 */
        bx(c, 884, 306, 212, 296, 18, '#101d2e', '#ffd60a', 3); T(c, '망막 확대', 990, 348, '#ffd60a', 32);
        c.save(); c.beginPath(); c.roundRect(900, 366, 180, 176, 12); c.clip(); c.fillStyle = '#e98a6c'; c.fillRect(900, 366, 180, 176); c.fillStyle = '#5b2f2a'; c.fillRect(1044, 366, 36, 176);
        if (B) { var spread = Math.abs(B.hits[2] - B.hits[0]) / 2; dot(c, 1030, 454, 7 + spread * 3.6, 'rgba(255,240,150,' + (sharp() ? '1' : '.6') + ')'); }
        c.restore();
        T(c, B ? (sharp() ? '빛이 한 점에' : '빛이 퍼져 있어요') : '?', 990, 584, '#fff', 30, 'center', 800, 196);
        /* 수정체 손잡이 */
        T(c, '수정체 두께', 130, SL.y + 12, '#fff', 34, 'center', 900, 220);
        c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(SL.x0, SL.y); c.lineTo(SL.x1, SL.y); c.stroke();
        var kx = SL.x0 + (SL.x1 - SL.x0) * S.lz; dot(c, kx, SL.y, 34, '#0a84ff'); c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.arc(kx, SL.y, 34, 0, TAU); c.stroke(); T(c, '↔', kx, SL.y + 12, '#fff', 34);
        T(c, '얇게', SL.x0, SL.y - 46, '#cfe0ff', 31); T(c, '두껍게', SL.x1, SL.y - 46, '#cfe0ff', 31);
        c.globalAlpha = S.go ? 1 : .4; bx(c, REC.x, REC.y, REC.w, REC.h, 20, '#14452a', '#7cf29a', 4); T(c, '기록하기', REC.x + REC.w / 2, REC.y + 60, '#fff', 40, 'center', 900); c.globalAlpha = 1;
        T(c, '옆에서 본 모형 · 빛은 세 갈래만', 290, 56, 'rgba(255,255,255,.6)', 31, 'center', 700);
      }
    };
  }

  window.SE2 = { front: front, skin: skin, flower: flower, beam: beam, createLight: createLight, createFocus: createFocus, PMIN: PMIN, PMAX: PMAX, mm: mm };
})();
