/* 자극과 반응 3차시 「청각과 평형감각을 담당하는 귀」 · 귀 그림과 실험 (전역 SE3, 글씨·뇌 그림은 SE1 을 빌림)
   SE3.ear          : 귀를 잘라 본 모형 (귓바퀴·바깥귀길·고막·귓속뼈·귀인두관·달팽이관·반고리관·안뜰·신경)
   SE3.createDrum   : 북의 진동 모형 (랩 위 소금, 랩에 실로 매단 유산지)
   SE3.createHear   : 소리를 내고 귀마개를 끼워 보며 진동과 자극의 전달 보기
   SE3.createSpin   : 의자를 돌리며 반고리관 속 액체와 감각세포 보기
   SE3.createTilt   : 머리를 기울이며 안뜰의 작은 돌과 감각세포 보기
   과학 약속
   - 뇌까지 가는 것은 진동이 아니라 청각신경을 따라 전달되는 자극이다. 진동(물결 모양)과 자극(점)을 다르게 그린다.
   - 공기 알갱이는 제자리 근처에서 소리가 가는 방향으로 떨릴 뿐, 귀까지 날아가지 않는다.
   - 귀마개는 진동이 고막까지 가는 것을 줄일 뿐 완전히 막지는 못한다.
   - 반고리관: 몸이 돌기 시작하면 액체는 뒤처지고, 같은 빠르기로 계속 돌면 함께 돌며, 갑자기 멈추면 액체는 더 움직인다.
   - 안뜰: 머리가 기울면 작은 돌이 중력 때문에 낮은 쪽으로 밀려 감각세포의 털이 휜다.
   - 크기·움직임·시간은 알아보기 쉽게 바꾼 모형이다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, E = window.SE1, T = E.T, bx = E.box, dot = E.dot, lg = E.lg, rg = E.rg, pill = E.pill;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function curve(c, p) { c.beginPath(); c.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 6) c.bezierCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3], p[i + 4], p[i + 5]); }
  function tube(c, p, w, edge, fill) { c.lineCap = 'round'; c.lineJoin = 'round'; curve(c, p); c.strokeStyle = edge; c.lineWidth = w + 6; c.stroke(); c.strokeStyle = fill; c.lineWidth = w; c.stroke(); }
  function bez(p, u) { var v = 1 - u; return [v * v * v * p[0] + 3 * v * v * u * p[2] + 3 * v * u * u * p[4] + u * u * u * p[6], v * v * v * p[1] + 3 * v * v * u * p[3] + 3 * v * u * u * p[5] + u * u * u * p[7]]; }
  function along(P, f) { var n = P.length - 1, i = Math.min(n - 1, Math.floor(f * n)), u = f * n - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * u, P[i][1] + (P[i + 1][1] - P[i][1]) * u]; }
  function btn(c, b, label, fill, line, px) { bx(c, b.x, b.y, b.w, b.h, 20, fill, line, 4); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 13, '#fff', px || 38, 'center', 900, b.w - 20); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }

  /* 달팽이 모양 관 (2바퀴 반) */
  function spiral() {
    var P = [], i, n = 150, cx = 668, cy = 420;
    for (i = 0; i <= n; i++) { var u = i / n, a = -2.25 + u * TAU * 2.45, r = 86 - 68 * u; P.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * .92]); }
    return P;
  }
  var SP = spiral();
  var CANALS = [
    [622, 280, 566, 232, 566, 144, 626, 142, 684, 142, 682, 232, 644, 282],
    [636, 278, 640, 200, 704, 152, 740, 188, 778, 228, 722, 288, 656, 300],
    [628, 292, 668, 246, 776, 232, 776, 282, 776, 326, 708, 334, 652, 316]
  ];
  var ANERVE = [[668, 424], [740, 420], [810, 396], [870, 372], [940, 362]], BNERVE = [[652, 300], [720, 318], [800, 334], [870, 340], [940, 344]];

  /* ---------- 귀를 잘라 본 모형 ----------
     로컬 좌표 약 960×620. (x,y) 는 왼쪽 위, k 는 배율.
     o.d 고막 흔들림(px) · o.cell 청각세포 밝기 0~1 · o.hi {pinna,canal,drum,bones,cochlea,semi,vest,tube,anerve,bnerve} */
  function ear(c, x, y, k, o) {
    o = o || {}; var H = o.hi || {}, d = o.d || 0, i;
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round'; c.lineJoin = 'round';
    /* 머리 속(뼈와 살) */
    curve(c, [232, 92, 380, 40, 700, 36, 880, 92, 960, 150, 966, 480, 872, 560, 760, 636, 420, 628, 280, 560, 190, 500, 180, 160, 232, 92]);
    c.fillStyle = lg(c, 200, 60, 900, 600, [[0, '#c79a80'], [.3, '#d8bd97'], [1, '#c4a47c']]); c.fill(); c.strokeStyle = '#8d6a50'; c.lineWidth = 3; c.stroke();
    var r = E.rnd(77); c.save(); c.clip(); for (i = 0; i < 260; i++) { c.fillStyle = r() < .5 ? 'rgba(122,88,56,.22)' : 'rgba(255,236,200,.25)'; c.beginPath(); c.ellipse(330 + r() * 620, 60 + r() * 560, 4 + r() * 9, 3 + r() * 5, r() * 3, 0, TAU); c.fill(); } c.restore();
    /* 귓바퀴 */
    curve(c, [232, 270, 222, 150, 160, 50, 92, 66, 22, 84, 8, 190, 36, 290, 54, 356, 58, 402, 86, 462, 110, 520, 180, 540, 196, 478, 208, 440, 196, 406, 232, 366, 240, 340, 240, 300, 232, 270]);
    c.fillStyle = rg(c, 140, 260, 30, 300, [[0, '#f4c3a3'], [1, '#d69577']]); c.fill(); c.strokeStyle = H.pinna ? '#ffd60a' : '#8a4f3c'; c.lineWidth = H.pinna ? 9 : 3; c.stroke();
    c.strokeStyle = 'rgba(138,79,60,.75)'; c.lineWidth = 7;
    curve(c, [196, 236, 184, 140, 134, 90, 96, 108, 54, 130, 46, 204, 68, 284, 84, 342, 96, 384, 130, 392]); c.stroke();
    curve(c, [190, 262, 170, 190, 128, 164, 108, 196, 90, 230, 106, 286, 130, 316, 148, 340, 144, 368, 168, 372]); c.stroke();
    /* 가운데귀 공간 · 귀인두관 */
    tube(c, [520, 372, 552, 432, 580, 520, 640, 618], 30, H.tube ? '#ffd60a' : '#8d6a50', '#3d2a2a');
    curve(c, [452, 254, 470, 204, 560, 214, 588, 270, 610, 330, 578, 390, 520, 394, 478, 398, 456, 372, 452, 254]);
    c.fillStyle = '#4a3232'; c.fill(); c.strokeStyle = '#8d6a50'; c.lineWidth = 3; c.stroke();
    /* 바깥귀길 */
    var CAN = [182, 330, 270, 292, 350, 352, 452, 320];
    curve(c, CAN); c.strokeStyle = H.canal ? '#ffd60a' : '#b97c65'; c.lineWidth = 92; c.lineCap = 'butt'; c.stroke(); c.strokeStyle = '#3d2624'; c.lineWidth = 72; c.stroke(); c.lineCap = 'round';
    /* 고막 (얇은 막, 살짝 안으로 오목) */
    function drum(w, col) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(444, 270); c.quadraticCurveTo(478 + d * 2, 318, 450, 374); c.stroke(); }
    if (H.drum) drum(18, '#ffd60a'); drum(8, '#f3c9d0');
    /* 귓속뼈: 망치뼈 · 모루뼈 · 등자뼈 */
    var b = d * .7;
    function bone() { c.fillStyle = '#fbf3dc'; c.fill(); c.strokeStyle = H.bones ? '#ffd60a' : '#7d6a44'; c.lineWidth = H.bones ? 6 : 2.5; c.stroke(); }
    curve(c, [461 + d, 318, 470 + d, 300, 478 + b, 280, 480 + b, 262, 474 + b, 244, 492 + b, 232, 506 + b, 242, 520 + b, 254, 506 + b, 272, 494 + b, 274, 488 + b, 290, 476 + d, 312, 468 + d, 326, 464 + d, 330, 459 + d, 326, 461 + d, 318]); bone();
    curve(c, [504 + b, 246, 514 + b, 232, 536 + b, 232, 540 + b, 252, 544 + b, 268, 536 + b, 280, 540 + b, 296, 544 + b, 308, 552 + b, 312, 548 + b, 322, 540 + b, 332, 530 + b, 322, 528 + b, 306, 524 + b, 286, 512 + b, 274, 502 + b, 270, 508 + b, 262, 500 + b, 254, 504 + b, 246]); bone();
    c.strokeStyle = H.bones ? '#ffd60a' : '#7d6a44'; c.lineWidth = 11; curve(c, [546 + b, 318, 556 + b, 296, 578 + b, 296, 592 + b, 306]); c.stroke(); curve(c, [546 + b, 318, 556 + b, 340, 578 + b, 340, 592 + b, 330]); c.stroke(); c.strokeStyle = '#fbf3dc'; c.lineWidth = 6; curve(c, [546 + b, 318, 556 + b, 296, 578 + b, 296, 592 + b, 306]); c.stroke(); curve(c, [546 + b, 318, 556 + b, 340, 578 + b, 340, 592 + b, 330]); c.stroke();
    c.strokeStyle = H.bones ? '#ffd60a' : '#7d6a44'; c.lineWidth = 10; c.beginPath(); c.moveTo(595 + b, 298); c.lineTo(595 + b, 340); c.stroke(); c.strokeStyle = '#fbf3dc'; c.lineWidth = 5; c.stroke();
    /* 신경 */
    function nerve(P, on, col) { c.beginPath(); P.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.strokeStyle = on ? '#fff' : '#8a6a10'; c.lineWidth = on ? 30 : 25; c.stroke(); c.strokeStyle = col; c.lineWidth = 19; c.stroke(); }
    nerve(BNERVE, H.bnerve, '#f2b53a'); nerve(ANERVE, H.anerve, '#ffd95a');
    /* 반고리관 (고리 세 개) */
    CANALS.forEach(function (p) { tube(c, p, 19, H.semi ? '#ffd60a' : '#2f5f86', '#8fd0f0'); });
    /* 안뜰 */
    curve(c, [596, 300, 604, 264, 662, 266, 666, 304, 670, 340, 640, 362, 612, 352, 590, 342, 590, 322, 596, 300]);
    c.fillStyle = '#a9dcf6'; c.fill(); c.strokeStyle = H.vest ? '#ffd60a' : '#2f5f86'; c.lineWidth = H.vest ? 9 : 3; c.stroke();
    /* 달팽이관 */
    function sp(w, col) { c.beginPath(); c.moveTo(626, 346); SP.forEach(function (p) { c.lineTo(p[0], p[1]); }); c.strokeStyle = col; c.lineWidth = w; c.stroke(); }
    c.beginPath(); c.moveTo(626, 346); c.lineTo(SP[0][0], SP[0][1]); c.strokeStyle = H.cochlea ? '#ffd60a' : '#5d4a86'; c.lineWidth = 30; c.stroke();
    for (i = 0; i < SP.length - 1; i += 1) { var w = 26 - 17 * i / SP.length; c.beginPath(); c.moveTo(SP[i][0], SP[i][1]); c.lineTo(SP[i + 1][0], SP[i + 1][1]); c.strokeStyle = H.cochlea ? '#ffd60a' : '#5d4a86'; c.lineWidth = w + 7; c.stroke(); }
    for (i = 0; i < SP.length - 1; i += 1) { w = 26 - 17 * i / SP.length; c.beginPath(); c.moveTo(SP[i][0], SP[i][1]); c.lineTo(SP[i + 1][0], SP[i + 1][1]); c.strokeStyle = '#c3b2ee'; c.lineWidth = w; c.stroke(); }
    c.beginPath(); c.moveTo(626, 346); c.lineTo(SP[0][0], SP[0][1]); c.strokeStyle = '#c3b2ee'; c.lineWidth = 23; c.stroke();
    if (o.cell) { for (i = 2; i < 80; i += 7) { dot(c, SP[i][0], SP[i][1], 5 + 3 * o.cell, 'rgba(255,120,40,' + (.35 + .65 * o.cell) + ')'); } }
    c.restore();
    function W(p) { return [x + p[0] * k, y + p[1] * k]; }
    return { W: W, pinna: W([100, 170]), canal: W([300, 322]), drum: W([458, 322]), bones: W([520, 270]), cochlea: W([668, 420]), semi: W([700, 190]), vest: W([630, 305]), tube: W([584, 525]), anerve: W([810, 396]), bnerve: W([800, 334]), an: ANERVE.map(W), bn: BNERVE.map(W), end: W([940, 355]) };
  }
  /* 이름표와 가리킴선 */
  function call(c, s, lx, ly, p, col, px) { c.strokeStyle = col || '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(lx, ly + (p[1] > ly ? 14 : -34)); c.lineTo(p[0], p[1]); c.stroke(); dot(c, p[0], p[1], 6, col || '#fff'); pill(c, s, lx, ly, col || '#fff', px || 34); }
  /* 신경을 따라가는 자극(점) */
  function pulses(c, P, t, n, r) { for (var i = 0; i < n; i++) { var p = along(P, (t * .55 + i / n) % 1); dot(c, p[0], p[1], r || 8, '#ff5a1f'); dot(c, p[0], p[1], (r || 8) * .45, '#fff'); } }

  /* ================= 실험 1: 북의 진동 모형 ================= */
  function createDrum() {
    var S, out = [], seen = {}, CX = 500, WY = 470, NEARY = 250, FARY = 130;
    var salt = [], r = E.rnd(9); for (var i = 0; i < 90; i++) salt.push([(r() - .5) * 230, r(), r() * TAU]);
    function reset() { S = { y: FARY, pull: 0, drag: null, vib: 0, t: 0, hit: -9, sw: 0 }; }
    reset();
    function tip() { var a = -.06 - S.pull * .85; return [CX + 30 + 330 - 330 * Math.cos(a), S.y - 50 + 330 * Math.sin(a)]; }
    function strike() {
      if (S.pull < .15) { S.pull = 0; return; }
      var near = (S.y - FARY) / (NEARY - FARY), s = S.pull > .55 ? 1 : .45, amp = s * (.55 + .45 * near);
      S.vib = amp; S.hit = S.t; S.pull = 0;
      var sn = s > .9 ? '세게' : '약하게', dn = near > .6 ? '가까이' : near < .4 ? '멀리' : '중간 거리';
      seen[sn + dn] = 1;
      var lv = amp > .75 ? '많이' : amp > .4 ? '조금 더' : '조금';
      out.push('<b>' + dn + '</b>에서 <b>' + sn + '</b> · 소금이 <b style="color:#b58500">' + lv + '</b> 튀어 오르고, 유산지도 <b style="color:#b58500">' + (amp > .75 ? '크게' : amp > .4 ? '조금 더 크게' : '조금') + '</b> 흔들려요');
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var p = tip();
        if (Math.hypot(x - p[0], y - p[1]) < 75 || (x > CX + 170 && x < CX + 400 && Math.abs(y - (p[1] + S.y - 40) / 2) < 70)) { S.drag = 'stick'; return true; }
        if (Math.abs(x - CX) < 160 && Math.abs(y - S.y) < 75) { S.drag = 'drum'; S.off = y - S.y; return true; }
        return false;
      },
      move: function (x, y) {
        if (S.drag === 'stick') S.pull = clamp((S.y - 55 - y) / 130, 0, 1);
        if (S.drag === 'drum') S.y = clamp(y - S.off, FARY, NEARY);
      },
      up: function () { if (S.drag === 'stick') strike(); S.drag = null; },
      step: function (dt) { S.t += dt; S.sw += dt; if (S.t - S.hit > .1) S.vib *= Math.exp(-dt / 1.6); if (S.vib < .02) S.vib = 0; },
      draw: function (c) {
        var V = S.vib, t = S.t, i;
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        c.fillStyle = lg(c, 0, 660, 0, 760, [[0, '#7a5a3c'], [1, '#4d3724']]); c.fillRect(0, 668, 1120, 92);
        /* 공기 알갱이: 제자리 근처에서 위아래로 떨림 */
        var top = S.y + 54, age = t - S.hit;
        for (var row = 0; row < 9; row++) for (var col = 0; col < 9; col++) {
          var y0 = top + 14 + row * (WY - top - 40) / 8, x0 = CX - 128 + col * 32 + (row % 2) * 14, arrived = age > (y0 - top) / 700;
          var dy = arrived ? V * 11 * Math.sin((y0 - top) * .07 - t * 22) : 0;
          dot(c, x0, y0 + dy, 4.2, 'rgba(150,205,255,.75)');
        }
        /* 컵 */
        c.strokeStyle = 'rgba(210,235,255,.9)'; c.lineWidth = 5; c.fillStyle = 'rgba(170,210,240,.12)';
        c.beginPath(); c.moveTo(CX - 130, WY); c.lineTo(CX - 100, 668); c.quadraticCurveTo(CX, 682, CX + 100, 668); c.lineTo(CX + 130, WY); c.fill(); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 7; c.beginPath(); c.moveTo(CX - 106, WY + 30); c.lineTo(CX - 86, 640); c.stroke();
        /* 랩 · 실 · 유산지 */
        var wd = V * 9 * Math.sin(t * 34), sw = V * 30 * Math.sin(t * 17);
        c.strokeStyle = 'rgba(190,240,255,.95)'; c.lineWidth = 5; c.beginPath(); c.moveTo(CX - 132, WY); c.quadraticCurveTo(CX, WY + wd * 2, CX + 132, WY); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.beginPath(); c.ellipse(CX, WY + 6, 134, 9, 0, 0, Math.PI); c.stroke();
        c.strokeStyle = '#e8e2d4'; c.lineWidth = 3; c.beginPath(); c.moveTo(CX, WY + wd); c.lineTo(CX + sw, 572 + wd * .5); c.stroke();
        c.save(); c.translate(CX + sw, 572 + wd * .5); c.rotate(-sw / 130); bx(c, -30, 0, 60, 44, 4, 'rgba(226,196,148,.95)', '#8a6a40', 2); c.restore();
        for (i = 0; i < salt.length; i++) {
          var s = salt[i], jump = V * 46 * Math.abs(Math.sin(t * (9 + s[1] * 8) + s[2]));
          bx(c, CX + s[0] * .98 - 3, WY - 8 - s[1] * 5 - jump * (1 - Math.abs(s[0]) / 260), 6, 6, 1.5, '#fff');
        }
        /* 북 */
        var dv = V * 6 * Math.sin(t * 30);
        c.fillStyle = lg(c, CX - 140, 0, CX + 140, 0, [[0, '#7d1f1a'], [.4, '#d2463a'], [1, '#6d1712']]); c.beginPath(); c.moveTo(CX - 138, S.y - 44); c.bezierCurveTo(CX - 160, S.y - 10, CX - 160, S.y + 10, CX - 138, S.y + 44); c.lineTo(CX + 138, S.y + 44); c.bezierCurveTo(CX + 160, S.y + 10, CX + 160, S.y - 10, CX + 138, S.y - 44); c.closePath(); c.fill();
        [-44, 44].forEach(function (yy) { c.strokeStyle = '#e8d2a8'; c.lineWidth = 12; c.beginPath(); c.moveTo(CX - 138, S.y + yy); c.quadraticCurveTo(CX, S.y + yy + dv * 2, CX + 138, S.y + yy); c.stroke(); for (var j = 0; j <= 8; j++) dot(c, CX - 130 + j * 32.5, S.y + yy * .78, 5, '#e2b648'); });
        /* 북채 */
        var p = tip(), hx = CX + 360, hy = S.y - 50;
        c.lineCap = 'round'; c.strokeStyle = '#c99a5b'; c.lineWidth = 18; c.beginPath(); c.moveTo(hx + 20, hy + (hy - p[1]) * .06); c.lineTo(p[0], p[1]); c.stroke(); dot(c, p[0], p[1], 27, '#8a5a2e'); dot(c, p[0] - 8, p[1] - 8, 8, 'rgba(255,255,255,.35)');
        pill(c, '북채를 위로 끌었다 놓기', 870, S.y + 62, '#ffd60a', 32);
        pill(c, '↕ 북 끌기', CX - 270, S.y + 12, '#9fd3ff', 32);
        function tagL(s, y, to) { c.strokeStyle = '#cfe0ff'; c.lineWidth = 3; c.beginPath(); c.moveTo(250, y - 10); c.lineTo(to[0], to[1]); c.stroke(); dot(c, to[0], to[1], 6, '#cfe0ff'); pill(c, s, 180, y, '#fff', 34); }
        tagL('소금', 420, [CX - 100, WY - 12]); tagL('랩', 510, [CX - 112, WY + 2]); tagL('실', 545 + 40, [CX - 2, 540]); tagL('유산지', 660 - 6, [CX - 28, 600]);
        T(c, '공기 알갱이와 떨림은 크게 그린 모형', 850, 728, 'rgba(255,255,255,.75)', 31, 'center', 700, 480);
      }
    };
  }

  /* ================= 실험 2: 귀 속의 진동 ================= */
  function createHear() {
    var S, out = [], seen = {}, EX = 40, EY = 60, K = .9;
    var SOFT = { x: 30, y: 656, w: 250, h: 86 }, LOUD = { x: 300, y: 656, w: 250, h: 86 }, TRAY = { x: 610, y: 656, w: 270, h: 86 };
    var SLOT = [EX + 270 * K, EY + 318 * K];
    function reset() { S = { plug: null, drag: false, t: 0, start: -9, amp: 0, pend: null }; }
    reset();
    function inCanal() { return S.plug && Math.abs(S.plug[0] - SLOT[0]) < 2; }
    function play(a, name) {
      if (S.pend) return;
      S.amp = a; S.start = S.t; S.pend = { key: name + (inCanal() ? 'p' : 'o'), name: name, plug: inCanal() };
    }
    function plugShape(c, x, y) {
      c.save(); c.translate(x, y); c.rotate(.12);
      bx(c, -40, -33, 74, 66, 26, lg(c, 0, -33, 0, 33, [[0, '#ffc15a'], [1, '#d9761a']]), '#8a4a08', 3); bx(c, -54, -14, 26, 28, 8, '#e88a22', '#8a4a08', 3);
      var r = E.rnd(3); for (var i = 0; i < 40; i++) dot(c, -34 + r() * 60, -26 + r() * 52, 2, 'rgba(120,60,0,.35)');
      c.restore();
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(SOFT, x, y)) { play(.45, '작은 소리'); return false; }
        if (inb(LOUD, x, y)) { play(1, '큰 소리'); return false; }
        if (S.pend) return false;
        if (S.plug && Math.hypot(x - S.plug[0], y - S.plug[1]) < 75) { S.drag = true; return true; }
        if (!S.plug && inb(TRAY, x, y)) { S.plug = [x, y]; S.drag = true; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) S.plug = [x, y]; },
      up: function () {
        if (!S.drag) return; S.drag = false;
        if (Math.abs(S.plug[0] - SLOT[0]) < 120 && Math.abs(S.plug[1] - SLOT[1]) < 90) S.plug = SLOT.slice(); else S.plug = null;
      },
      step: function (dt) {
        S.t += dt;
        if (S.pend && S.t - S.start > 3) {
          var p = S.pend; S.pend = null; seen[p.key] = 1;
          out.push('<b>' + p.name + '</b> · 귀마개 <b>' + (p.plug ? '끼움' : '없음') + '</b> → 고막이 <b style="color:#b58500">' + (p.plug ? '아주 조금' : p.name === '큰 소리' ? '크게' : '조금') + '</b> 떨리고, <b style="color:#b58500">' + (p.plug ? '훨씬 작게' : p.name === '큰 소리' ? '크게' : '작게') + '</b> 들려요');
        }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var age = S.t - S.start, on = age < 4.2, A = on ? S.amp : 0, pg = inCanal() ? .15 : 1;
        var drumA = age > .7 ? A * pg : 0, d = drumA * 7 * Math.sin(S.t * 24);
        var G = ear(c, EX, EY, K, { d: d, cell: age > 1.3 ? A * pg : 0 });
        /* 공기의 진동: 알갱이가 좌우로 떨림 */
        var px = inCanal() ? S.plug[0] : 9999;
        if (on) for (var col = 0; col < 26; col++) {
          var x0 = 14 + col * 16, reach = age * 650 > x0;
          for (var row = -2; row <= 2; row++) {
            var u = clamp((x0 - (EX + 182 * K)) / (270 * K), 0, 1), cy = bez([0, 330, 0, 292, 0, 352, 0, 320], u)[1], yy = EY + cy * K + row * (x0 < EX + 190 * K ? 24 : 12);
            var am = A * (x0 > px ? .15 : 1), dx = reach ? am * 9 * Math.sin(x0 * .09 - S.t * 24) : 0;
            if (x0 < EX + 438 * K && Math.abs(x0 - px) > 40) dot(c, x0 + dx, yy, 3.6, x0 > px ? 'rgba(160,215,255,.45)' : 'rgba(170,220,255,.95)');
          }
        }
        c.strokeStyle = '#ffd95a'; c.lineWidth = 17; c.lineCap = 'round'; c.beginPath(); c.moveTo(G.end[0] - 2, G.end[1] + 7); c.lineTo(962, 398); c.stroke();
        if (age > 1.5 && on) pulses(c, G.an.concat([[962, 398]]), S.t, inCanal() ? 1 : S.amp > .7 ? 5 : 3, 9);
        E.brain(c, 1022, 420, .72, age > 1.9 && on);
        T(c, '뇌', 1032, 540, '#fff', 36);
        call(c, '귓바퀴', 108, 46, G.pinna, '#fff'); call(c, '바깥귀길', 250, 570, G.canal, '#fff'); call(c, '고막', 420, 140, G.W([454, 290]), '#fff'); call(c, '귓속뼈', 560, 74, G.bones, '#fff');
        call(c, '달팽이관', 770, 590, G.W([720, 470]), '#fff'); call(c, '청각신경', 990, 260, G.anerve, '#fff');
        pill(c, '점 = 신경을 따라가는 자극', 872, 70, '#ff9d6b', 31);
        btn(c, SOFT, '작은 소리 내기', S.pend ? '#2c2c2e' : '#0a66c2', '#fff', 34); btn(c, LOUD, '큰 소리 내기', S.pend ? '#2c2c2e' : '#0a66c2', '#fff', 34);
        bx(c, TRAY.x, TRAY.y, TRAY.w, TRAY.h, 20, '#1c2d45', '#c9d2de', 3); T(c, S.plug ? '귀마개' : '끌기 ↑', TRAY.x + (S.plug ? 135 : 180), TRAY.y + 54, '#fff', 32, 'center', 900, 150);
        if (!S.plug) pill(c, '귀마개', TRAY.x + 56, TRAY.y - 14, '#ffc15a', 31);
        if (!S.plug) plugShape(c, TRAY.x + 56, TRAY.y + 43); else plugShape(c, S.plug[0], S.plug[1]);
        T(c, '옆에서 잘라 본 모형', 1000, 706, 'rgba(255,255,255,.6)', 31, 'center', 700, 220);
      }
    };
  }

  /* ---------- 반고리관 하나를 크게 (위에서 본 모습) ---------- th 머리 각, tf 액체 각, b 털 휨(−1~1) */
  function canal(c, x, y, R, th, tf, b) {
    var i;
    c.lineCap = 'round';
    c.strokeStyle = '#2f5f86'; c.lineWidth = R * .5 + 12; c.beginPath(); c.arc(x, y, R, 0, TAU); c.stroke();
    c.strokeStyle = '#bfe6fa'; c.lineWidth = R * .5; c.stroke();
    for (i = 0; i < 34; i++) { var a = tf + i * TAU / 34, rr = R + ((i * 7) % 5 - 2) * R * .07; dot(c, x + Math.cos(a) * rr, y + Math.sin(a) * rr, R * .036, '#2f86c9'); }
    /* 관에 붙어 있는 감각세포와 털 */
    var p = th + Math.PI / 2;
    c.save(); c.translate(x, y); c.rotate(p);
    var out = R + R * .25, inn = R - R * .2, bend = b * R * .36;
    for (i = -2; i <= 2; i++) {
      /* 로컬 +y 가 각이 커지는 방향 */
      c.strokeStyle = '#7a3f10'; c.lineWidth = R * .028; c.beginPath(); c.moveTo(out - R * .12, i * R * .055); c.quadraticCurveTo(R, i * R * .055, inn, i * R * .055 + bend); c.stroke();
    }
    c.fillStyle = '#f0a04b'; c.strokeStyle = '#7a3f10'; c.lineWidth = 2.5;
    for (i = -2; i <= 2; i++) { c.beginPath(); c.ellipse(out - R * .05, i * R * .09, R * .085, R * .04, 0, 0, TAU); c.fill(); c.stroke(); }
    c.restore();
  }
  /* ---------- 안뜰의 감각세포와 작은 돌 ---------- 가운데 (x,y), 기울기 th(라디안, +는 시계 방향) */
  function stones(c, x, y, k, th) {
    var sh = Math.sin(th) * 62, i, r = E.rnd(17);
    c.save(); c.translate(x, y); c.rotate(th); c.scale(k, k); c.lineCap = 'round';
    bx(c, -210, 62, 420, 34, 14, '#c98a6a', '#7a4430', 3);
    for (i = -4; i <= 4; i++) { c.fillStyle = '#f0a04b'; c.strokeStyle = '#7a3f10'; c.lineWidth = 3; c.beginPath(); c.moveTo(i * 42 - 16, 62); c.bezierCurveTo(i * 42 - 24, 20, i * 42 - 8, 8, i * 42, 8); c.bezierCurveTo(i * 42 + 8, 8, i * 42 + 24, 20, i * 42 + 16, 62); c.fill(); c.stroke(); dot(c, i * 42, 42, 7, '#7a3f10'); }
    c.fillStyle = 'rgba(170,225,210,.5)'; c.strokeStyle = 'rgba(200,245,230,.9)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-200 + sh * .2, 6); c.lineTo(200 + sh * .2, 6); c.lineTo(194 + sh, -46); c.lineTo(-194 + sh, -46); c.closePath(); c.fill(); c.stroke();
    for (i = -4; i <= 4; i++) for (var j = -1; j <= 1; j++) { c.strokeStyle = '#5a2c08'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(i * 42 + j * 8, 10); c.quadraticCurveTo(i * 42 + j * 8, -14, i * 42 + j * 8 + sh * .72, -36); c.stroke(); }
    for (i = 0; i < 62; i++) { var sx = -188 + (i % 21) * 18.6 + r() * 8 + sh, sy = -54 - Math.floor(i / 21) * 14 - r() * 5; c.fillStyle = r() < .5 ? '#f4f0e4' : '#d9d2bf'; c.strokeStyle = '#7d765f'; c.lineWidth = 2; c.beginPath(); c.ellipse(sx, sy, 10 + r() * 3, 7 + r() * 2, r() * 3, 0, TAU); c.fill(); c.stroke(); }
    c.restore();
  }
  /* ---------- 위에서 본 머리와 회전의자 ---------- */
  function headTop(c, x, y, R, th) {
    c.save(); c.translate(x, y); c.rotate(th);
    c.fillStyle = '#2b3442'; c.beginPath(); c.arc(0, 0, R * 1.22, 0, TAU); c.fill(); c.strokeStyle = '#8fa0b8'; c.lineWidth = 6; c.stroke();
    bx(c, -R * .8, R * .78, R * 1.6, R * .34, R * .15, '#4a5668', '#8fa0b8', 3);
    c.fillStyle = '#3f6ea8'; c.beginPath(); c.ellipse(0, R * .12, R * 1.08, R * .5, 0, 0, TAU); c.fill();
    c.fillStyle = '#e8b595'; [-1, 1].forEach(function (s) { c.beginPath(); c.ellipse(s * R * .68, -R * .02, R * .12, R * .2, s * .15, 0, TAU); c.fill(); });
    c.beginPath(); c.moveTo(-R * .16, -R * .7); c.quadraticCurveTo(0, -R * 1.34, R * .16, -R * .7); c.fill(); c.strokeStyle = '#a86a50'; c.lineWidth = 3; c.stroke();
    c.fillStyle = rg(c, -R * .2, -R * .2, R * .1, R * .9, [[0, '#6a4a34'], [1, '#33211a']]); c.beginPath(); c.ellipse(0, -R * .08, R * .66, R * .74, 0, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(150,110,80,.5)'; c.lineWidth = 3; for (var i = 0; i < 9; i++) { c.beginPath(); c.moveTo(R * .05, -R * .02); c.quadraticCurveTo(Math.cos(i * .7) * R * .45, Math.sin(i * .7) * R * .2 - R * .1, Math.cos(i * .7 + .4) * R * .58, Math.sin(i * .7 + .4) * R * .66 - R * .08); c.stroke(); }
    c.restore();
  }

  /* ================= 실험 3: 도는 의자와 반고리관 ================= */
  function createSpin() {
    var S, out = [], seen = {}, HX = 290, HY = 370, STOP = { x: 90, y: 648, w: 340, h: 92 }, REC = { x: 640, y: 648, w: 340, h: 92 }, TAUF = 2.2;
    function reset() { S = { th: 0, tf: 0, w: 0, wf: 0, b: 0, drag: false, last: 0, pend: 0, go: false }; }
    reset();
    function ang(x, y) { return Math.atan2(y - HY, x - HX); }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(STOP, x, y)) { S.w = 0; return false; }
        if (inb(REC, x, y)) {
          if (!S.go) return false;
          var key, s;
          if (Math.abs(S.w) < .1) { if (Math.abs(S.b) > .2) { key = 'stop'; s = '<b>돌다가 멈춘 뒤</b> · 관은 멈췄는데 액체는 계속 움직여 털이 <b style="color:#b58500">돌던 쪽</b>으로 휘어요'; } else { key = 'still'; s = '<b>가만히 있을 때</b> · 털이 <b style="color:#b58500">휘지 않아요</b>'; } }
          else if (S.b * S.w < -.2 * Math.abs(S.w)) { key = 'start'; s = '<b>돌기 시작할 때</b> · 액체가 뒤처져 털이 <b style="color:#b58500">도는 쪽의 반대쪽</b>으로 휘어요'; }
          else if (Math.abs(S.b) < .12) { key = 'keep'; s = '<b>같은 빠르기로 계속 돌 때</b> · 액체도 함께 돌아 털이 <b style="color:#b58500">거의 휘지 않아요</b>'; }
          else { key = 'change'; s = '<b>빠르기가 달라질 때</b> · 액체와 관의 빠르기가 달라 털이 <b style="color:#b58500">휘어요</b>'; }
          seen[key] = 1; out.push(s); return false;
        }
        if (Math.hypot(x - HX, y - HY) < 250) { S.drag = true; S.go = true; S.last = ang(x, y); S.pend = 0; return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; var a = ang(x, y), da = a - S.last; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU; S.last = a; S.pend += da; },
      up: function () { S.drag = false; },
      step: function (dt) {
        if (dt <= 0) return;
        if (S.drag) { var v = clamp(S.pend / dt, -4, 4); S.w += (v - S.w) * Math.min(1, dt * 8); S.pend = 0; }
        if (Math.abs(S.w) < .06 && !S.drag) S.w = 0;
        S.th += S.w * dt; S.wf += (S.w - S.wf) * Math.min(1, dt / TAUF); S.tf += S.wf * dt;
        S.b += (clamp((S.wf - S.w) / 1.8, -1, 1) - S.b) * Math.min(1, dt * 6);
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        headTop(c, HX, HY, 165, S.th);
        pill(c, '손가락으로 빙글 돌려 보기', HX, 110, '#9fd3ff', 34);
        T(c, '위에서 본 머리와 회전의자', HX, 614, '#cfe0ff', 32);
        canal(c, 820, 360, 165, S.th, S.tf, S.b);
        pill(c, '반고리관 하나를 크게', 820, 92, '#fff', 34);
        /* 이름표는 감각세포를 가리지 않게 관 바깥쪽 옆으로 비켜 놓고 선으로 잇는다 */
        var p = S.th + Math.PI / 2, q = p + .66, ex = clamp(820 + Math.cos(q) * 258, 640, 1040), ey = clamp(360 + Math.sin(q) * 250, 155, 600);
        c.strokeStyle = '#ffb45a'; c.lineWidth = 3; c.beginPath(); c.moveTo(820 + Math.cos(p + .13) * 207, 360 + Math.sin(p + .13) * 207); c.lineTo(ex, ey); c.stroke();
        pill(c, '감각세포', ex, ey + 10, '#ffb45a', 31);
        T(c, '액체', 820, 350, '#8fd0f0', 40); T(c, '(파란 점)', 820, 398, '#8fd0f0', 32);
        btn(c, STOP, '의자 멈추기', '#5c2b2b', '#ff9d8f'); c.globalAlpha = S.go ? 1 : .4; btn(c, REC, '지금 모습 기록', '#14452a', '#7cf29a'); c.globalAlpha = 1;
        T(c, '빠르기·시간은 바꾼 모형', 540, 40, 'rgba(255,255,255,.55)', 31, 'center', 700, 420);
      }
    };
  }

  /* ---------- 앞에서 본 머리 (목 아래를 축으로 기울어짐) ---------- */
  function headFront(c, x, y, k, th) {
    c.save(); c.translate(x, y); c.scale(k, k);
    c.fillStyle = '#3f6ea8'; curve(c, [-150, 170, -138, 108, -70, 96, -40, 90, -10, 108, 10, 108, 40, 90, 70, 96, 138, 108, 150, 170]); c.closePath(); c.fill();
    c.translate(0, 80); c.rotate(th); c.translate(0, -80);
    c.fillStyle = '#dfa888'; bx(c, -36, 20, 72, 86, 26, '#dfa888');
    [-1, 1].forEach(function (s) { c.fillStyle = '#e8b595'; c.beginPath(); c.ellipse(s * 99, -52, 18, 32, s * .14, 0, TAU); c.fill(); c.strokeStyle = '#a86a50'; c.lineWidth = 3; c.stroke(); });
    curve(c, [-96, -80, -98, -20, -74, 38, -36, 62, -14, 76, 14, 76, 36, 62, 74, 38, 98, -20, 96, -80, 94, -188, -94, -188, -96, -80]); c.fillStyle = rg(c, -20, -70, 20, 160, [[0, '#f6cbac'], [1, '#dfa181']]); c.fill();
    curve(c, [-102, -58, -118, -190, -40, -202, 4, -200, 80, -200, 122, -150, 102, -58, 92, -92, 88, -116, 62, -126, 20, -108, -30, -130, -66, -126, -92, -108, -90, -90, -102, -58]); c.fillStyle = '#3a261c'; c.fill();
    [-1, 1].forEach(function (s) { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(s * 38, -52, 17, 10, 0, 0, TAU); c.fill(); dot(c, s * 38, -52, 7.5, '#3a2414'); c.strokeStyle = '#3a261c'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(s * 20, -76); c.quadraticCurveTo(s * 40, -86, s * 60, -75); c.stroke(); });
    c.strokeStyle = '#b9745a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-4, -40); c.quadraticCurveTo(-12, -8, -8, -2); c.quadraticCurveTo(0, 4, 10, -2); c.stroke();
    c.strokeStyle = '#a84f4a'; c.lineWidth = 6; c.beginPath(); c.moveTo(-28, 26); c.quadraticCurveTo(0, 40, 28, 26); c.stroke();
    c.restore();
  }

  /* ================= 실험 4: 고개 기울이기와 안뜰 ================= */
  function createTilt() {
    var S, out = [], seen = {}, REC = { x: 390, y: 648, w: 340, h: 92 }, HX = 270, HY = 380;
    function reset() { S = { th: 0, tg: 0, drag: false, go: false }; }
    reset();
    function deg() { return S.th * 180 / Math.PI; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(REC, x, y)) {
          if (!S.go) return false;
          var a = deg(), key = a < -8 ? 'l' : a > 8 ? 'r' : 'c', name = key === 'l' ? '왼쪽으로 기울임' : key === 'r' ? '오른쪽으로 기울임' : '똑바로';
          seen[key] = 1;
          out.push('<b>' + name + '</b> · ' + (key === 'c' ? '작은 돌이 가운데에 있고 털이 <b style="color:#b58500">휘지 않아요</b>' : '작은 돌이 <b style="color:#b58500">' + (key === 'l' ? '왼쪽' : '오른쪽') + ' 아래</b>로 밀려 털이 <b style="color:#b58500">' + (Math.abs(a) > 25 ? '많이' : '조금') + '</b> 휘어요'));
          return false;
        }
        if (x < 520 && y > 100 && y < 620) { S.drag = true; S.go = true; this.move(x, y); return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) S.tg = clamp(Math.atan2(x - HX, Math.max(60, HY + 80 - y)), -.7, .7); },
      up: function () { S.drag = false; },
      step: function (dt) { S.th += (S.tg - S.th) * Math.min(1, dt * 7); },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        headFront(c, HX, HY, 1.2, S.th);
        pill(c, '↔ 머리를 끌어 기울이기', HX, 96, '#9fd3ff', 34);
        stones(c, 815, 345, .98, S.th);
        pill(c, '안뜰 속을 크게', 815, 92, '#fff', 34);
        /* 중력 */
        c.strokeStyle = c.fillStyle = '#ff9d8f'; c.lineWidth = 8; c.beginPath(); c.moveTo(1070, 110); c.lineTo(1070, 178); c.stroke(); c.beginPath(); c.moveTo(1070, 204); c.lineTo(1055, 174); c.lineTo(1085, 174); c.fill(); T(c, '중력', 1062, 248, '#ff9d8f', 34);
        c.fillStyle = '#f4f0e4'; dot(c, 610, 596, 11, '#f4f0e4'); T(c, '작은 돌', 700, 608, '#fff', 34); dot(c, 850, 596, 12, '#f0a04b'); T(c, '감각세포와 털', 990, 608, '#fff', 34, 'center', 800, 230);
        c.globalAlpha = S.go ? 1 : .4; btn(c, REC, '지금 모습 기록', '#14452a', '#7cf29a'); c.globalAlpha = 1;
        T(c, '움직임을 크게 그린 모형', 920, 708, 'rgba(255,255,255,.55)', 31, 'center', 700, 340);
      }
    };
  }

  window.SE3 = { ear: ear, call: call, pulses: pulses, canal: canal, stones: stones, headTop: headTop, headFront: headFront, createDrum: createDrum, createHear: createHear, createSpin: createSpin, createTilt: createTilt };
})();
