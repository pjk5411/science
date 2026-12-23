/* 별과 우주 7차시 「팽창하는 우주」 · 그림 도구와 실험 (전역 SR7, 글씨·하늘 도구는 SR1)
   SR7.createBalloon : 풍선 크기를 손잡이로 바꾸고 기준 붙임딱지를 골라 [거리 재기]
   SR7.createView    : 관측할 은하를 고르고 시간 손잡이를 끌어 [기록하기]
   과학 약속
   - 풍선 모형에서 우주에 해당하는 것은 겉면뿐이다. 거리는 겉면을 따라 잰다(대원의 길이). 붙임딱지(은하) 크기는 그대로다.
   - 우주 모형에서는 모든 은하 사이의 거리가 같은 비율로 변한다. 어느 은하를 기준으로 해도 같다. 특별한 중심도 가장자리도 없다.
   - 은하 자체는 커지지 않는다. 서로 중력으로 묶인 가까운 은하의 움직임은 이 모형에 넣지 않았다.
   - 크기·거리·시간은 실제와 다른 예시 모형이다. 누르기 전에는 잰 값과 화살표를 그리지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var P = window.SR1 || SR1, TAU = 6.283185, D = Math.PI / 180, T = P.T, box = P.box, lg = P.lg, rg = P.rg, ln = P.line, disc = P.disc;
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function btn(c, b, label, fill, on) { box(c, b.x, b.y, b.w, b.h, 16, fill, on ? '#ffd60a' : '#8ea6c4', on ? 4 : 2); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', 32, 'center', 900, b.w - 14); }

  /* ---------- 은하 그림 (한 번만 그려 두고 다시 씀) ---------- */
  var GC = {};
  function galImg(kind) {
    if (GC[kind]) return GC[kind];
    var S = 160, cv = document.createElement('canvas'); cv.width = cv.height = S; var c = cv.getContext('2d'), q = P.rnd(101 + kind * 37), i, k;
    var tone = ['255,226,180', '185,208,255', '255,205,215', '210,225,255'][kind % 4];
    c.translate(80, 80); c.rotate(kind * 1.1); c.scale(1, [.62, .5, .74, .4][kind % 4]);
    c.fillStyle = rg(c, 0, 0, 0, 68, [[0, 'rgba(' + tone + ',.95)'], [.25, 'rgba(' + tone + ',.45)'], [1, 'rgba(' + tone + ',0)']]); c.fillRect(-70, -70, 140, 140);
    if (kind % 4 !== 2) for (k = 0; k < 2; k++) for (i = 0; i < 420; i++) { var u = i / 420, th = k * Math.PI + u * 4.4, r = 8 + u * 62, x = Math.cos(th) * r + (q() - .5) * (6 + u * 16), y = Math.sin(th) * r + (q() - .5) * (6 + u * 16); disc(c, x, y, .7 + q() * 1.5, 'rgba(' + tone + ',' + (.85 - u * .55) + ')'); }
    else for (i = 0; i < 600; i++) { var a = q() * TAU, d = Math.pow(q(), 1.6) * 56; disc(c, Math.cos(a) * d, Math.sin(a) * d, .8 + q(), 'rgba(255,232,200,.6)'); }
    c.fillStyle = rg(c, 0, 0, 0, 16, [[0, '#fffdf2'], [1, 'rgba(255,240,200,0)']]); c.fillRect(-16, -16, 32, 32);
    return (GC[kind] = cv);
  }
  function galaxy(c, x, y, r, kind) { c.drawImage(galImg(kind || 0), x - r, y - r, r * 2, r * 2); }

  /* ---------- 풍선 ---------- */
  function unit(lon, lat) { return [Math.cos(lat * D) * Math.sin(lon * D), Math.sin(lat * D), Math.cos(lat * D) * Math.cos(lon * D)]; }
  var ST = [{ k: 'A', v: unit(-44, 6), col: '#ffd60a' }, { k: 'B', v: unit(-16, 24), col: '#7cf29a' }, { k: 'C', v: unit(12, -22), col: '#9fd3ff' }, { k: 'D', v: unit(50, 22), col: '#ff9ac2' }];
  function ang(a, b) { return Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))); }
  function balloonBody(c, x, y, R) {
    c.save();
    c.strokeStyle = '#cfd8ea'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y + R + 14); c.bezierCurveTo(x - 24, y + R + 34, x + 20, y + R + 44, x - 4, y + R + 62); c.stroke();
    c.fillStyle = '#a3172a'; c.beginPath(); c.moveTo(x, y + R - 4); c.lineTo(x - 17, y + R + 18); c.quadraticCurveTo(x, y + R + 11, x + 17, y + R + 18); c.closePath(); c.fill();
    disc(c, x, y, R, rg(c, x - R * .35, y - R * .4, R * .05, R * 1.35, [[0, '#ffb0b6'], [.3, '#e8455a'], [.75, '#c11f38'], [1, '#7c0f22']]));
    c.translate(x - R * .46, y - R * .52); c.rotate(-.7); c.beginPath(); c.ellipse(0, 0, R * .09, R * .2, 0, 0, TAU); c.fillStyle = 'rgba(255,255,255,.55)'; c.fill();
    c.restore();
  }
  function onBall(v, x, y, R) { return [x + R * v[0], y - R * v[1]]; }
  /* 겉면을 따라가는 줄자(대원의 일부) */
  function tape(c, a, b, x, y, R, col) {
    var th = ang(a, b), i, n = 30; c.beginPath();
    for (i = 0; i <= n; i++) { var u = i / n, s0 = Math.sin((1 - u) * th) / Math.sin(th), s1 = Math.sin(u * th) / Math.sin(th), p = onBall([a[0] * s0 + b[0] * s1, a[1] * s0 + b[1] * s1], x, y, R); if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }
    c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 11; c.stroke(); c.strokeStyle = col; c.lineWidth = 6; c.stroke();
  }
  /* 붙임딱지: 풍선 크기와 상관없이 크기가 같다 */
  function sticker(c, x, y, r, s, base) {
    disc(c, x + 2, y + 3, r, 'rgba(0,0,0,.35)'); disc(c, x, y, r, '#fffaf0'); c.beginPath(); c.arc(x, y, r - 3, 0, TAU); c.strokeStyle = s.col; c.lineWidth = 6; c.stroke();
    if (base) { c.beginPath(); c.arc(x, y, r + 9, 0, TAU); c.setLineDash([7, 6]); c.strokeStyle = '#fff'; c.lineWidth = 4; c.stroke(); c.setLineDash([]); }
    T(c, s.k, x, y + r * .42, '#14203a', r * 1.2, 'center', 900);
  }
  /* 장면 그림용: 풍선과 딱지만 */
  function balloon(c, x, y, R, sr, base) { balloonBody(c, x, y, R); ST.forEach(function (s, i) { var p = onBall(s.v, x, y, R); sticker(c, p[0], p[1], sr || 24, s, base === i); }); }

  /* ================= 실험 1: 풍선 불기 ================= */
  function createBalloon() {
    var CX = 370, CY = 345, SL = { x: 790, top: 150, bot: 620 };
    var PICK = [0, 1, 2, 3].map(function (i) { return { x: 862 + (i % 2) * 124, y: 116 + Math.floor(i / 2) * 92, w: 112, h: 80 }; });
    var GO = { x: 862, y: 548, w: 236, h: 100 };
    var S, out = [], got = {};
    function reset() { S = { k: 0, base: 0, show: false, drag: false }; got = {}; }
    reset();
    function rcm() { return 4 + S.k; }               /* 모형 반지름 4~8 cm */
    function rpx() { return 168 + S.k * 40; }
    function dist(i, j, r) { return Math.round(ang(ST[i].v, ST[j].v) * r * 10) / 10; }
    function record() {
      var b = S.base, r = rcm(), g = got[b] || (got[b] = {}), prev = null, k;
      for (k in g) if (+k !== r && (prev === null || +k < prev)) prev = +k;
      var fresh = !g[r]; g[r] = 1; if (!fresh) return;
      var others = [0, 1, 2, 3].filter(function (i) { return i !== b; });
      var h = '<b style="color:#d97706">기준 ' + ST[b].k + ' · 지름 ' + r * 2 + ' cm</b> → ' + others.map(function (i) { return ST[i].k + ' ' + dist(b, i, r).toFixed(1) + ' cm'; }).join(', ');
      if (prev !== null) { var lo = Math.min(prev, r), hi = Math.max(prev, r); h += '<br>지름 ' + lo * 2 + ' → ' + hi * 2 + ' cm 일 때 늘어난 길이: ' + others.map(function (i) { return ST[i].k + ' <b>+' + (dist(b, i, hi) - dist(b, i, lo)).toFixed(1) + '</b>'; }).join(', '); }
      out.push(h);
    }
    return {
      reset: reset,
      info: function () { var n = 0, b; for (b in got) if (Object.keys(got[b]).length >= 2) n++; return { n: n }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 0; i < 4; i++) if (inb(PICK[i], x, y)) { if (S.base !== i) { S.base = i; S.show = false; } return false; }
        if (inb(GO, x, y)) { S.show = true; record(); return false; }
        if (x > SL.x - 62 && x < SL.x + 62 && y > SL.top - 50 && y < SL.bot + 50) { S.drag = true; this.move(x, y); return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; var k = Math.max(0, Math.min(4, Math.round((SL.bot - y) / (SL.bot - SL.top) * 4))); if (k !== S.k) { S.k = k; S.show = false; } },
      up: function () { S.drag = false; },
      step: function () { },
      draw: function (c) {
        c.drawImage(P.sky(1120, 760, 83, false), 0, 0);
        var R = rpx(), b = S.base;
        balloonBody(c, CX, CY, R);
        var labels = [];
        if (S.show) ST.forEach(function (s, i) { if (i !== b) tape(c, ST[b].v, s.v, CX, CY, R, s.col); });
        ST.forEach(function (s, i) { var p = onBall(s.v, CX, CY, R); sticker(c, p[0], p[1], 24, s, b === i); if (S.show && i !== b) labels.push([p, i]); });
        labels.forEach(function (l) { var p = l[0], i = l[1], t = dist(b, i, rcm()).toFixed(1) + ' cm'; var w = 128, x = p[0] - w / 2, y = p[1] + (i === 2 ? 34 : -80); box(c, x, y, w, 44, 10, 'rgba(5,10,18,.94)', ST[i].col, 3); T(c, t, p[0], y + 33, '#fff', 30, 'center', 900, w - 10); });
        T(c, '풍선 모형', 22, 42, '#cfe0ff', 30, 'left', 900);
        T(c, '지름 ' + rcm() * 2 + ' cm', 22, 738, '#fff', 34, 'left', 900);
        /* 크기 손잡이 */
        T(c, '크게', SL.x, SL.top - 58, '#fff', 30, 'center', 900);
        ln(c, SL.x, SL.top, SL.x, SL.bot, '#5c6f8f', 12);
        for (var i = 0; i <= 4; i++) ln(c, SL.x - 16, SL.bot - i * (SL.bot - SL.top) / 4, SL.x + 16, SL.bot - i * (SL.bot - SL.top) / 4, '#8ea6c4', 4);
        var hy = SL.bot - S.k * (SL.bot - SL.top) / 4;
        disc(c, SL.x, hy, 34, '#ffd60a'); T(c, '↕', SL.x, hy + 13, '#14203a', 38, 'center', 900);
        T(c, '작게', SL.x, SL.bot + 68, '#fff', 30, 'center', 900);
        T(c, '기준 딱지', 980, 92, '#cfe0ff', 30, 'center', 900);
        PICK.forEach(function (p, i) { btn(c, p, (b === i ? '✓ ' : '') + ST[i].k, b === i ? '#0a66c2' : '#1f3149', b === i); });
        btn(c, GO, '거리 재기', '#c2410c', true);
        T(c, '풍선을 따라', 980, 690, '#8ea6c4', 24, 'center', 800); T(c, '줄자로 재요', 980, 724, '#8ea6c4', 24, 'center', 800);
      }
    };
  }

  /* ---------- 우주 모형: 가장자리 없이 이어지는 은하들 ---------- */
  var NAMED = [{ k: '가', x: 330, y: 290 }, { k: '나', x: 500, y: 240 }, { k: '다', x: 420, y: 430 }, { k: '라', x: 720, y: 380 }, { k: '마', x: 190, y: 450 }];
  var MORE = (function () {
    var q = P.rnd(57), a = [], i, j;
    for (i = -5; i < 12; i++) for (j = -5; j < 10; j++) {
      var x = i * 150 + q() * 100, y = j * 140 + q() * 90;
      if (NAMED.every(function (n) { return Math.hypot(n.x - x, n.y - y) > 105; })) a.push({ x: x, y: y, g: Math.floor(q() * 4), r: 16 + q() * 14 });
    }
    return a;
  })();
  /* h = 기준 은하(화면에서 제자리), s = 거리의 배수 */
  function at(p, h, s) { return [h.x + (p.x - h.x) * s, h.y + (p.y - h.y) * s]; }
  function field(c, h, s, W, H) { MORE.forEach(function (p) { var q = at(p, h, s); if (q[0] > -40 && q[0] < W + 40 && q[1] > -40 && q[1] < H + 40) galaxy(c, q[0], q[1], p.r, p.g); }); }

  /* ================= 실험 2: 다른 은하에서 보기 ================= */
  function createView() {
    var W = 1120, VH = 600, SL = { x0: 130, x1: 650, y: 690 }, GO = { x: 830, y: 640, w: 268, h: 100 };
    var S, out = [], got = {};
    function reset() { S = { h: 0, k: 0, rec: false, drag: false }; got = {}; }
    reset();
    function sc() { return 1 + S.k * .1; }           /* k = -3(과거) ~ +3(나중) */
    function hx(k) { return SL.x0 + (k + 3) * (SL.x1 - SL.x0) / 6; }
    function d(i, j) { return Math.hypot(NAMED[i].x - NAMED[j].x, NAMED[i].y - NAMED[j].y) / 100; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(got).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(GO, x, y)) {
          if (!S.k) return false;
          S.rec = true; var h = S.h, key = h + (S.k > 0 ? 'f' : 'p');
          if (!got[h]) got[h] = {};
          if (!got[h][key]) {
            got[h][key] = 1;
            var o = [0, 1, 2, 3, 4].filter(function (i) { return i !== h; }).sort(function (a, b) { return d(h, a) - d(h, b); }), n = o[0], f = o[3];
            var chg = function (i) { return Math.abs(d(h, i) * (sc() - 1)).toFixed(1); };
            out.push('<b style="color:#d97706">' + NAMED[h].k + ' 은하에서 · ' + (S.k > 0 ? '나중' : '과거') + '</b> → 네 은하 모두 지금보다 <b>' + (S.k > 0 ? '멀어요' : '가까워요') + '</b>. 거리 차이: 가까운 ' + NAMED[n].k + ' ' + chg(n) + '칸, 먼 ' + NAMED[f].k + ' <b>' + chg(f) + '칸</b>');
          }
          return false;
        }
        if (y > SL.y - 55 && x > SL.x0 - 50 && x < SL.x1 + 50) { S.drag = true; this.move(x, y); return true; }
        if (y < VH) for (var i = 0; i < 5; i++) { var q = at(NAMED[i], NAMED[S.h], sc()); if (Math.hypot(x - q[0], y - q[1]) < 55) { if (i !== S.h) { S.h = i; S.k = 0; S.rec = false; } return false; } }
        return false;
      },
      move: function (x) { if (!S.drag) return; var k = Math.max(-3, Math.min(3, Math.round((x - SL.x0) / (SL.x1 - SL.x0) * 6) - 3)); if (k !== S.k) { S.k = k; S.rec = false; } },
      up: function () { S.drag = false; },
      step: function () { },
      draw: function (c) {
        c.drawImage(P.sky(1120, 760, 89, false), 0, 0);
        var h = NAMED[S.h], s = sc();
        c.save(); c.beginPath(); c.rect(0, 0, W, VH); c.clip();
        field(c, h, s, W, VH);
        if (S.rec) NAMED.forEach(function (p, i) {
          if (i === S.h) return; var q = at(p, h, s);
          c.beginPath(); c.arc(p.x, p.y, 30, 0, TAU); c.setLineDash([5, 6]); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 3; c.stroke(); c.setLineDash([]);
          var a = Math.atan2(q[1] - p.y, q[0] - p.x), L = Math.hypot(q[0] - p.x, q[1] - p.y), hd = Math.min(18, L * .42);
          ln(c, p.x, p.y, q[0] - Math.cos(a) * hd * .8, q[1] - Math.sin(a) * hd * .8, '#ffd60a', 6);
          c.fillStyle = '#ffd60a'; c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(q[0] - Math.cos(a - .5) * hd, q[1] - Math.sin(a - .5) * hd); c.lineTo(q[0] - Math.cos(a + .5) * hd, q[1] - Math.sin(a + .5) * hd); c.fill();
        });
        NAMED.forEach(function (p, i) {
          var q = at(p, h, s); galaxy(c, q[0], q[1], 40, i);
          box(c, q[0] - 30, q[1] + 30, 60, 44, 10, i === S.h ? '#0a66c2' : 'rgba(5,10,18,.9)', i === S.h ? '#ffd60a' : '#8ea6c4', 3); T(c, p.k, q[0], q[1] + 63, '#fff', 32, 'center', 900);
          if (i === S.h) { c.beginPath(); c.arc(q[0], q[1], 46, 0, TAU); c.strokeStyle = '#ffd60a'; c.lineWidth = 5; c.stroke(); }
        });
        c.restore();
        box(c, 14, 12, 372, 52, 12, 'rgba(5,10,18,.92)'); T(c, '지금 ' + h.k + ' 은하에서 보는 중', 200, 50, '#ffd60a', 30, 'center', 900, 350);
        box(c, 0, VH, W, 160, 0, 'rgba(8,14,28,.97)');
        ln(c, SL.x0, SL.y, SL.x1, SL.y, '#5c6f8f', 12);
        for (var i = -3; i <= 3; i++) ln(c, hx(i), SL.y - 16, hx(i), SL.y + 16, i ? '#8ea6c4' : '#fff', i ? 4 : 6);
        disc(c, hx(S.k), SL.y, 32, '#ffd60a'); T(c, '↔', hx(S.k), SL.y + 12, '#14203a', 36, 'center', 900);
        T(c, '과거', SL.x0, 746, '#fff', 30, 'center', 900); T(c, '지금', hx(0), 746, '#fff', 30, 'center', 900); T(c, '나중', SL.x1, 746, '#fff', 30, 'center', 900);
        T(c, '시간 손잡이를 옆으로 끌어요', (SL.x0 + SL.x1) / 2, 640, '#cfe0ff', 28, 'center', 800);
        btn(c, GO, '기록하기', S.k ? '#c2410c' : '#27405c', true);
      }
    };
  }

  window.SR7 = { galaxy: galaxy, balloon: balloon, balloonBody: balloonBody, sticker: sticker, onBall: onBall, ST: ST, NAMED: NAMED, at: at, field: field, createBalloon: createBalloon, createView: createView };
})();
