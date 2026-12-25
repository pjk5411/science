/* 별과 우주 3차시 「겉보기 등급과 절대 등급」 · 실험 (전역 SR3, 그림 도구는 SR1)
   SR3.createLadder : 별을 등급 눈금에 끌어 놓고 [빛 모으기] — 6등급 별 몇 개의 빛과 같은지
   SR3.createShift  : 실제 별을 지금 자리와 10 pc 자리에 놓고 [밝기 재기]
   SR3.createZone   : 두 등급을 읽고 별 카드를 10 pc보다 가까이 · 10 pc · 멀리에 놓고 [확인하기]
   과학 약속
   - 등급 숫자가 작을수록 밝다. 5등급 차 = 밝기 100배, 1등급 차 = 100의 5제곱근 ≈ 2.512배 (화면에는 「약 2.5배」).
   - 절대 등급 = 별이 10 pc(약 32.6광년)에 있다고 했을 때의 등급. 10 pc로 옮기는 것은 생각 속(계산) 실험이다.
   - 별의 값은 널리 쓰는 측정값을 어림한 것 (태양 −26.7 / 4.8, 시리우스 −1.5 / 1.4 / 약 2.6 pc,
     폴룩스 1.1 / 1.1 / 약 10 pc, 베텔게우스 약 0.5 / 약 −6 / 약 200 pc: 밝기가 변하는 별이고 거리 측정값도 차이가 큼)
   - 「빛 모으기」「밝기 재기」「확인하기」를 누르기 전에는 결과를 그리지 않는다.
   - 별 그림의 번짐 크기는 밝기를 나타내는 과장이고 별의 실제 크기가 아니다. 가·나·다·라는 가상의 별이다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var P = window.SR1 || SR1, TAU = 6.283185, T = P.T, box = P.box, lg = P.lg, rg = P.rg, ln = P.line, disc = P.disc;
  function btn(c, b, label, on) { box(c, b.x, b.y, b.w, b.h, 18, on ? '#0a66c2' : '#27405c', '#cfe0ff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 12, '#fff', 34, 'center', 900, b.w - 20); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function mt(m) { return (m < 0 ? '−' : '') + Math.abs(m); }   /* 음수는 긴 빼기표 */
  /* 등급 m 인 별: 등급이 작을수록 크고 진하게 (눈에 느끼는 밝기처럼 등급에 따라 고르게) */
  function glowM(c, x, y, m, t, max) {
    var mm = Math.max(-7, Math.min(7, m)), r = Math.max(2.5, 3 + (7 - mm) * 2.1), a = Math.max(.35, Math.min(1, 1.05 - mm * .09)), R = Math.min(max || 110, r * 4.4);
    c.fillStyle = rg(c, x, y, 0, R, [[0, 'rgba(255,255,255,' + a * .9 + ')'], [.22, 'rgba(190,210,255,' + a * .45 + ')'], [1, 'rgba(190,210,255,0)']]); c.fillRect(x - R, y - R, R * 2, R * 2);
    P.star(c, x, y, Math.min(r * .75, R / 5) * (1 + .03 * Math.sin((t || 0) * 3)), '#ffffff', a);
  }
  /* 6등급 별 몇 개의 빛과 같은가 */
  var COUNT = { '6': 1, '5': 2.512, '4': 6.31, '3': 15.85, '2': 39.8, '1': 100, '0': 251, '-1': 631 };
  var CTXT = { '6': '1', '5': '2.5', '4': '6.3', '3': '16', '2': '40', '1': '100', '0': '250', '-1': '630' };
  /* 점 n개(소수 부분은 부채꼴)를 네모 칸에 */
  function dots(c, n, x, y, w, h, k) {
    var full = Math.floor(n + 1e-6), part = n - full, total = full + (part > .02 ? 1 : 0);
    var s = Math.min(96, Math.sqrt(w * h / total)), cols = Math.max(1, Math.floor(w / s));
    while (Math.ceil(total / cols) * s > h) { s -= .5; cols = Math.floor(w / s); }
    var rows = Math.ceil(total / cols), ox = x + (w - Math.min(cols, total) * s) / 2 + s / 2, oy = y + (h - rows * s) / 2 + s / 2, r = Math.max(3.4, s * .3);
    var shown = Math.ceil(total * Math.min(1, k));
    for (var i = 0; i < shown; i++) {
      var px = ox + (i % cols) * s, py = oy + Math.floor(i / cols) * s;
      if (s > 40) { c.fillStyle = rg(c, px, py, 0, r * 2, [[0, 'rgba(255,230,140,.55)'], [1, 'rgba(255,230,140,0)']]); c.fillRect(px - r * 2, py - r * 2, r * 4, r * 4); }
      if (i < full) disc(c, px, py, r, '#ffe27a');
      else { c.beginPath(); c.arc(px, py, r, 0, TAU); c.strokeStyle = 'rgba(255,226,122,.55)'; c.lineWidth = 2; c.stroke(); c.beginPath(); c.moveTo(px, py); c.arc(px, py, r, -TAU / 4, -TAU / 4 + TAU * part); c.closePath(); c.fillStyle = '#ffe27a'; c.fill(); }
    }
  }

  /* ================= 실험 1: 등급 사다리 ================= */
  function createLadder() {
    var S, out = [], done = {};
    var Y0 = 106, DY = 78, BTN = { x: 880, y: 14, w: 222, h: 82 };
    function yOf(m) { return Y0 + (m + 1) * DY; }
    function reset() { S = { m: 6, drag: false, seen: false, k: 0, t: 0 }; }
    reset();
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(BTN, x, y)) {
          if (S.seen) return false; S.seen = true; S.k = 0; done[S.m] = 1;
          var s = '<b style="color:#ffd60a">' + mt(S.m) + '등급</b> 별 1개의 빛 = 6등급 별 약 <b>' + CTXT[S.m] + '개</b>';
          if (S.m < 6 && done[S.m + 1]) s += ' · ' + mt(S.m + 1) + '등급의 약 <b>2.5배</b>';
          out.push(s); return false;
        }
        if (x < 300 && y > 60 && y < 720) { S.drag = true; this.move(x, y); return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; var m = Math.max(-1, Math.min(6, Math.round((y - Y0) / DY) - 1)); if (m !== S.m) { S.m = m; S.seen = false; } },
      up: function () { S.drag = false; },
      step: function (dt) { S.t += dt; S.k = Math.min(1, S.k + dt * 1.1); },
      draw: function (c) {
        c.drawImage(P.sky(1120, 760, 31, false), 0, 0);
        box(c, 12, 12, 290, 736, 18, 'rgba(8,16,32,.88)', '#4d6488', 2);
        T(c, '등급 눈금', 157, 54, '#cfe0ff', 30, 'center', 900);
        ln(c, 92, yOf(-1), 92, yOf(6), '#8aa4c8', 5);
        for (var m = -1; m <= 6; m++) { var y = yOf(m); ln(c, 80, y, 104, y, '#cfe0ff', 4); T(c, mt(m), 56, y + 12, m === S.m ? '#ffd60a' : '#fff', 36, 'center', 900); if (done[m]) T(c, '✓', 272, y + 11, '#7cf29a', 30, 'center', 900); }
        var sy = yOf(S.m);
        box(c, 112, sy - 34, 140, 68, 16, 'rgba(255,214,10,.14)', '#ffd60a', 3);
        glowM(c, 148, sy, S.m, S.t, 40); T(c, '↕ 끌기', 210, sy + 10, '#ffe9a8', 25, 'center', 800, 76);
        T(c, '6등급: 맨눈에 겨우', 157, 736, 'rgba(255,255,255,.6)', 23, 'center', 700, 270);
        T(c, mt(S.m) + '등급 별 1개', 330, 66, '#fff', 40, 'left', 900);
        btn(c, BTN, '빛 모으기', !S.seen);
        box(c, 320, 110, 786, 640, 18, 'rgba(2,6,14,.9)', '#4d6488', 2);
        T(c, '같은 빛을 내려면 6등급 별이 몇 개?', 713, 160, '#cfe0ff', 34, 'center', 900, 740);
        if (S.seen) {
          dots(c, COUNT[S.m], 350, 182, 726, 466, S.k);
          T(c, '6등급 별 약 ' + CTXT[S.m] + '개', 713, 706, '#ffd60a', 52, 'center', 900);
          T(c, '점 1개 = 6등급 별 1개의 빛', 713, 740, 'rgba(255,255,255,.6)', 24, 'center', 700);
        } else {
          T(c, '?', 713, 456, 'rgba(255,255,255,.28)', 150, 'center', 900);
          T(c, '별을 눈금에 놓고 [빛 모으기]', 713, 706, 'rgba(255,255,255,.6)', 32, 'center', 800);
        }
      }
    };
  }

  /* ================= 실험 2: 10 pc 자리에 세워 보기 ================= */
  var STARS = [
    { k: 'sun', n: '태양', m: -26.7, M: 4.8, d: null, dt: '아주 가까워요', col: '#ffd84d' },
    { k: 'sirius', n: '시리우스', m: -1.5, M: 1.4, d: 2.6, dt: '약 2.6 pc', col: '#cfe0ff' },
    { k: 'pollux', n: '폴룩스', m: 1.1, M: 1.1, d: 10.3, dt: '약 10 pc', col: '#ffc56b' },
    { k: 'betel', n: '베텔게우스', m: 0.5, M: -6, d: 200, dt: '약 200 pc', col: '#ff9a6b' }
  ];
  function createShift() {
    var S, out = [], got = {};
    var X10 = 520, DEC = 300, AY = 232, BTN = { x: 872, y: 112, w: 230, h: 82 };
    function xOf(s) { return s.d === null ? 120 : X10 + DEC * Math.log(s.d / 10) / Math.LN10; }
    function chip(i) { return { x: 18 + i * 274, y: 12, w: 262, h: 74 }; }
    function reset() { S = { i: 0, x: xOf(STARS[0]), at: 'now', drag: false, moved: false, t: 0 }; }
    reset();
    function st() { return STARS[S.i]; }
    function near10(s) { return s.d !== null && Math.abs(xOf(s) - X10) < 30; }
    return {
      reset: reset,
      info: function () { return { n: STARS.filter(function (s) { var g = got[s.k]; return g && g.now && g.ten; }).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 0; i < 4; i++) if (inb(chip(i), x, y)) { S.i = i; S.x = xOf(STARS[i]); S.at = 'now'; return false; }
        var s = st();
        if (inb(BTN, x, y)) {
          var g = got[s.k] || (got[s.k] = {});
          if (near10(s)) { if (g.now && g.ten) return false; g.now = 1; g.ten = 1; out.push('<b style="color:#ffd60a">' + s.n + '</b> 지금 자리(약 10 pc): <b>' + mt(s.m) + '등급</b> · 10 pc 자리도 거의 그대로'); }
          else if (S.at === 'now') { g.now = 1; out.push('<b style="color:#ffd60a">' + s.n + '</b> 지금 자리(' + s.dt + '): <b>' + mt(s.m) + '등급</b>'); }
          else { g.ten = 1; var t = '<b style="color:#ffd60a">' + s.n + '</b> 10 pc 자리: <b>' + mt(s.M) + '등급</b>'; if (g.now) t += ' · 지금보다 ' + (s.M > s.m ? '<b>어두워졌어요</b>' : '<b>밝아졌어요</b>'); out.push(t); }
          return false;
        }
        if (Math.abs(x - S.x) < 60 && Math.abs(y - AY) < 70) { S.drag = true; return true; }
        return false;
      },
      move: function (x) { if (!S.drag) return; S.x = Math.max(120, Math.min(940, x)); S.at = 'move'; },
      up: function () {
        if (!S.drag) return; S.drag = false; var s = st();
        if (Math.abs(S.x - X10) < Math.abs(S.x - xOf(s))) { S.x = X10; S.at = near10(s) ? 'now' : 'ten'; } else { S.x = xOf(s); S.at = 'now'; }
      },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        var s = st(), g = got[s.k] || {}, i;
        c.drawImage(P.sky(1120, 760, 47, false), 0, 0);
        for (i = 0; i < 4; i++) { var b = chip(i), on = S.i === i, gg = got[STARS[i].k] || {}; box(c, b.x, b.y, b.w, b.h, 16, on ? '#ffd60a' : '#26344c', on ? '#fff' : '#8aa4c8', 3); T(c, STARS[i].n + (gg.now && gg.ten ? ' ✓' : ''), b.x + b.w / 2, b.y + 49, on ? '#000' : '#fff', 34, 'center', 900, b.w - 16); }
        box(c, 12, 100, 1096, 236, 18, 'rgba(8,16,32,.86)', '#4d6488', 2);
        T(c, '별까지의 거리', 30, 144, '#cfe0ff', 30, 'left', 900);
        ln(c, 44, AY, 76, AY, '#8aa4c8', 4); ln(c, 92, AY, 1090, AY, '#8aa4c8', 4); ln(c, 74, AY + 16, 86, AY - 16, '#8aa4c8', 4); ln(c, 86, AY + 16, 98, AY - 16, '#8aa4c8', 4);
        P.earth(c, 44, AY, 20, -200, AY); T(c, '지구', 44, AY + 60, '#cfe0ff', 26, 'center', 800);
        [[1, '1 pc'], [100, '100 pc']].forEach(function (q) { var x = X10 + DEC * Math.log(q[0] / 10) / Math.LN10; ln(c, x, AY - 12, x, AY + 12, '#cfe0ff', 4); T(c, q[1], x, AY + 60, '#cfe0ff', 28, 'center', 800); });
        c.setLineDash([9, 8]); ln(c, X10, 164, X10, AY + 26, '#7cf29a', 4, [9, 8]); c.setLineDash([]);
        T(c, '10 pc 자리', X10, AY + 60, '#7cf29a', 32, 'center', 900);
        if (S.x !== xOf(s)) { c.setLineDash([5, 6]); c.beginPath(); c.arc(xOf(s), AY, 22, 0, TAU); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; c.stroke(); c.setLineDash([]); }
        disc(c, S.x, AY, 40, rg(c, S.x, AY, 4, 40, [[0, 'rgba(255,255,255,.5)'], [1, 'rgba(255,255,255,0)']])); disc(c, S.x, AY, 19, s.col);
        c.setLineDash([7, 8]); c.beginPath(); c.arc(S.x, AY, 32 + 2 * Math.sin(S.t * 4), 0, TAU); c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.stroke(); c.setLineDash([]);
        T(c, s.n + ' ↔', Math.max(130, Math.min(760, S.x)), AY - 46, '#fff', 30, 'center', 900);
        T(c, '눈금 한 칸마다 10배 멀어져요 (태양은 훨씬 왼쪽)', 30, 326, 'rgba(255,255,255,.6)', 21, 'left', 700);
        btn(c, BTN, '밝기 재기', true);
        [[12, '지금 자리에서 보면', g.now, s.m], [566, '10 pc에 놓는다면', g.ten, s.M]].forEach(function (v) {
          var x = v[0];
          box(c, x, 350, 542, 278, 18, 'rgba(2,5,12,.92)', '#4d6488', 2);
          T(c, v[1], x + 271, 396, '#cfe0ff', 34, 'center', 900);
          if (v[2]) {
            if (s.k === 'sun' && x < 300) { disc(c, x + 150, 510, 96, rg(c, x + 150, 510, 10, 96, [[0, '#fffdf0'], [.35, '#ffe27a'], [1, 'rgba(255,200,80,0)']])); P.sun(c, x + 150, 510, 34, S.t); }
            else glowM(c, x + 150, 510, v[3], S.t, 100);
            T(c, mt(v[3]), x + 385, 522, '#ffd60a', 78, 'center', 900, 210); T(c, '등급', x + 385, 576, '#ffd60a', 34, 'center', 800);
          } else T(c, '?', x + 271, 540, 'rgba(255,255,255,.3)', 100, 'center', 900);
        });
        box(c, 12, 642, 1096, 106, 18, 'rgba(8,16,32,.92)', '#4d6488', 2);
        T(c, '별', 82, 682, '#cfe0ff', 28, 'center', 900); T(c, '지금→10pc', 82, 728, '#cfe0ff', 22, 'center', 800, 130);
        for (i = 0; i < 4; i++) {
          var q = got[STARS[i].k] || {}, cx0 = 278 + i * 236;
          T(c, STARS[i].n, cx0, 682, '#fff', 28, 'center', 900, 220);
          T(c, (q.now ? mt(STARS[i].m) : '?') + ' → ' + (q.ten ? mt(STARS[i].M) : '?'), cx0, 730, q.now && q.ten ? '#ffd60a' : '#cfe0ff', 34, 'center', 900, 220);
        }
      }
    };
  }

  /* ================= 실험 3: 별은 어디에? ================= */
  var CARDS = [{ n: '가', m: 1, M: 4, z: 0 }, { n: '나', m: 3, M: 3, z: 1 }, { n: '다', m: 2, M: -3, z: 2 }, { n: '라', m: 5, M: 7, z: 0 }];
  var ZN = ['10 pc보다 가까이', '10 pc', '10 pc보다 멀리'];
  function createZone() {
    var S, out = [], ever = 0;
    var EX = 330, EY = 420, R = 210, W0 = 262, H0 = 134, BTN = { x: 530, y: 16, w: 222, h: 82 };
    function home(i) { return { x: 816 + W0 / 2 + 8, y: 100 + i * 162 + H0 / 2 }; }
    function reset() { S = { drag: -1, dx: 0, dy: 0, msg: '', t: 0, c: CARDS.map(function (v, i) { var h = home(i); return { x: h.x, y: h.y, z: -1, ok: false }; }) }; }
    reset();
    function zoneAt(x, y) { if (x > 780) return -1; var r = Math.hypot(x - EX, y - EY); return r < R - 46 ? 0 : r <= R + 46 ? 1 : 2; }
    function size(k) { return k.z < 0 ? { w: W0, h: H0 } : { w: 176, h: 102 }; }
    return {
      reset: reset,
      info: function () { return { n: ever }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(BTN, x, y)) {
          var placed = S.c.filter(function (k) { return k.z >= 0 && !k.ok; }).length;
          if (!placed) { S.msg = '먼저 별 카드를 자리에 끌어 놓아요.'; return false; }
          var good = [], bad = [];
          S.c.forEach(function (k, i) { if (k.z < 0 || k.ok) return; var d = CARDS[i]; if (k.z === d.z) { k.ok = true; good.push(d); } else { bad.push(d); var h = home(i); k.x = h.x; k.y = h.y; k.z = -1; } });
          good.forEach(function (d) { out.push('<b style="color:#7cf29a">✓ 별 ' + d.n + '</b> 겉보기 ' + mt(d.m) + ' · 절대 ' + mt(d.M) + ' → <b>' + ZN[d.z] + '</b>'); });
          if (bad.length) { out.push('<b style="color:#ffb4a8">별 ' + bad.map(function (d) { return d.n; }).join(', ') + '</b> 다시! 10 pc로 옮기면 밝아질까, 어두워질까?'); S.msg = '별 ' + bad.map(function (d) { return d.n; }).join(', ') + ' 카드는 돌아왔어요. 두 숫자를 다시 비교해요.'; }
          else S.msg = '놓은 별은 모두 맞았어요.';
          ever = Math.max(ever, S.c.filter(function (k) { return k.ok; }).length);
          return false;
        }
        for (var i = 3; i >= 0; i--) { var k = S.c[i], z = size(k); if (!k.ok && Math.abs(x - k.x) < z.w / 2 && Math.abs(y - k.y) < z.h / 2) { S.drag = i; S.dx = k.x - x; S.dy = k.y - y; return true; } }
        return false;
      },
      move: function (x, y) { if (S.drag < 0) return; var k = S.c[S.drag]; k.x = Math.max(90, Math.min(1030, x + S.dx)); k.y = Math.max(60, Math.min(700, y + S.dy)); k.z = -1; S.msg = ''; },
      up: function () {
        if (S.drag < 0) return; var i = S.drag, k = S.c[i]; S.drag = -1; var z = zoneAt(k.x, k.y);
        if (z < 0) { var h = home(i); k.x = h.x; k.y = h.y; return; }
        k.z = z; k.x = Math.max(92, Math.min(690, k.x)); k.y = Math.max(160, Math.min(690, k.y));
      },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.drawImage(P.sky(1120, 760, 53, false), 0, 0);
        box(c, 12, 12, 768, 736, 18, 'rgba(8,16,32,.8)', '#4d6488', 2);
        T(c, '지구에서 잰 거리', 30, 58, '#cfe0ff', 30, 'left', 900);
        c.beginPath(); c.arc(EX, EY, R + 46, 0, TAU); c.arc(EX, EY, R - 46, 0, TAU, true); c.fillStyle = 'rgba(124,242,154,.14)'; c.fill();
        c.setLineDash([10, 9]); c.beginPath(); c.arc(EX, EY, R, 0, TAU); c.strokeStyle = '#7cf29a'; c.lineWidth = 4; c.stroke(); c.setLineDash([]);
        P.earth(c, EX, EY, 30, -400, EY); T(c, '지구', EX, EY + 66, '#cfe0ff', 26, 'center', 800);
        T(c, '10 pc보다 가까이', EX, EY + 118, '#ffd60a', 30, 'center', 900);
        box(c, EX - 62, EY - R - 22, 124, 44, 10, 'rgba(8,16,32,.96)'); T(c, '10 pc', EX, EY - R + 11, '#7cf29a', 34, 'center', 900);
        T(c, '10 pc보다 멀리', EX, 110, '#9fd3ff', 30, 'center', 900);
        box(c, 800, 12, 308, 736, 18, 'rgba(2,5,12,.88)', '#4d6488', 2);
        T(c, '별 카드', 954, 66, '#cfe0ff', 32, 'center', 900);
        btn(c, BTN, '확인하기', true);
        var self = this;
        var order = [0, 1, 2, 3]; if (S.drag >= 0) { order.splice(order.indexOf(S.drag), 1); order.push(S.drag); }
        order.forEach(function (i) {
          var k = S.c[i], d = CARDS[i], z = size(k), small = k.z >= 0, x = k.x - z.w / 2, y = k.y - z.h / 2;
          box(c, x, y, z.w, z.h, 14, k.ok ? '#17452c' : '#1c2d45', k.ok ? '#7cf29a' : S.drag === i ? '#ffd60a' : '#9fb6d6', 3);
          T(c, (k.ok ? '✓ ' : '') + '별 ' + d.n, k.x, y + (small ? 32 : 40), '#fff', small ? 28 : 34, 'center', 900);
          T(c, '겉보기 ' + mt(d.m), k.x, y + (small ? 62 : 80), '#ffd60a', small ? 26 : 32, 'center', 900, z.w - 12);
          T(c, '절대 ' + mt(d.M), k.x, y + (small ? 92 : 118), '#9fd3ff', small ? 26 : 32, 'center', 900, z.w - 12);
        });
        if (S.msg) { box(c, 24, 696, 744, 44, 10, 'rgba(5,10,18,.96)'); T(c, S.msg, 396, 728, '#ffe9a8', 26, 'center', 800, 720); }
      }
    };
  }

  window.SR3 = { createLadder: createLadder, createShift: createShift, createZone: createZone, glowM: glowM, dots: dots, mt: mt };
})();
