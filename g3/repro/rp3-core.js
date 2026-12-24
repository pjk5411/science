/* 생식과 유전 3차시 「체세포분열」 · 그림 도구와 실험 (전역 RP3)
   RP3.draw(c, p, o) : 가운데가 (0,0)인 세포 하나의 체세포분열. p 0~1 분열 전(DNA 복제) · 1~2 전기 · 2~3 중기 · 3~4 후기 · 4~5 말기와 세포질분열
   RP3.createMitosis : DNA 복제 → 분열 시작 → 염색체 배열 → 염색분체 분리 → 세포질 나누기를 손으로 진행
   RP3.createCyto    : 동물 세포와 식물 세포의 세포질이 나누어지는 모습 비교
   과학 약속
   - 염색체가 4개(2쌍)인 가상의 동물 세포 모형. DNA는 분열 전에 복제되고, 그때 염색체 수는 늘지 않는다.
   - 체세포분열에서는 상동염색체끼리 짝을 짓지 않고, 각 염색체의 염색분체가 분리된다. 분리된 가닥은 각각 염색체 1개로 센다.
   - 딸세포 2개의 염색체 수와 구성은 모세포와 같다.
   - 동물 세포는 세포막이 밖에서 안으로 잘록해지고, 식물 세포는 가운데에 생긴 세포판이 바깥쪽으로 자란다.
   - 손으로 끄는 것은 과정을 차례로 보기 위한 것이고, 실제 세포에서는 저절로 이어진다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, F = 'px Pretendard Variable, Pretendard, system-ui';
  function T(c, s, x, y, col, px, al, wt, max) {
    var p = px || 32, f = function () { c.font = (wt || 800) + ' ' + p + F; };
    f(); if (max) while (p > 14 && c.measureText(s).width > max) { p--; f(); }
    c.fillStyle = col || '#fff'; c.textAlign = al || 'center'; c.fillText(s, x, y);
  }
  function box(c, x, y, w, h, r, f, l, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (l) { c.strokeStyle = l; c.lineWidth = lw || 2; c.stroke(); } }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function el(c, x, y, rx, ry, f, l, lw) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (l) { c.strokeStyle = l; c.lineWidth = lw || 2; c.stroke(); } }
  function line(c, x0, y0, x1, y1, col, lw) { c.strokeStyle = col; c.lineWidth = lw || 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function button(c, b, label) { box(c, b.x, b.y, b.w, b.h, 18, '#0a66c2', '#fff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 12, '#fff', 34, 'center', 800, b.w - 20); }
  function cl(v) { return Math.max(0, Math.min(1, v)); }
  function ez(v) { v = cl(v); return v * v * (3 - 2 * v); }
  function mix(a, b, k) { return a + (b - a) * k; }

  var BLUE = ['#155a96', '#5fb6f2'], PINK = ['#97285e', '#f27fb4'];
  /* 염색체 4개: 긴 것 한 쌍, 짧은 것 한 쌍. 파랑·분홍은 아버지·어머니에게서 온 것 */
  var CH = [{ len: 126, cen: .42, col: BLUE }, { len: 82, cen: .3, col: PINK }, { len: 126, cen: .42, col: PINK }, { len: 82, cen: .3, col: BLUE }];
  var SCAT = [[-140, -80], [120, -95], [-70, 95], [150, 85]];   /* 전기: 흩어진 자리 */
  var COL = [[0, -168], [0, -50], [0, 66], [0, 180]];           /* 중기: 가운데 한 줄 */
  var NUC = [[-42, -26], [36, -52], [-18, 52], [52, 38]];       /* 말기: 딸핵 속 */

  /* ---------- 염색분체 1가닥. (x,y)=잘록한 곳, side=벌어지는 쪽, sp=X 모양으로 벌어진 정도, bend=끌려가며 굽은 정도 ---------- */
  function chromatid(c, x, y, d, s, side, sp, bend, w) {
    var N = 40, L = [], R = [], i, u, e, round, q, h, mx, my, k, r = w / 2;
    for (i = 0; i <= N; i++) {
      u = i / N; my = y + (u - d.cen) * d.len * s;
      k = Math.min(1, Math.abs(u - d.cen) * d.len / 66);
      mx = x + side * sp * w * (.24 + .38 * k * k * (3 - 2 * k)) - side * bend * Math.abs(u - d.cen) * d.len * s;
      e = Math.min(u, 1 - u) * d.len * s; round = e < r ? Math.sqrt(Math.max(0, r * r - (r - e) * (r - e))) / r : 1;
      q = (u - d.cen) * d.len * s / (w * .55); h = r * round * (1 - .42 * Math.exp(-q * q));
      L.push([mx - h, my]); R.push([mx + h, my]);
    }
    c.beginPath(); L.forEach(function (p, j) { if (j) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); });
    for (i = N; i >= 0; i--) c.lineTo(R[i][0], R[i][1]);
    c.closePath(); c.fillStyle = d.col[1]; c.fill(); c.strokeStyle = d.col[0]; c.lineWidth = 3; c.stroke();
  }
  /* 두 가닥으로 된 염색체 1개 */
  function chromo(c, x, y, i, s, w) { chromatid(c, x, y, CH[i], s || 1, -1, 1, 0, w || 27); chromatid(c, x, y, CH[i], s || 1, 1, 1, 0, w || 27); }
  /* 가닥 하나짜리 염색체(분리된 뒤) */
  function single(c, x, y, i, s, w) { chromatid(c, x, y, CH[i], s || 1, 0, 0, 0, w || 27); }

  /* ---------- 핵 속에 실처럼 풀어진 DNA. rep = 복제된 정도(0~1) ---------- */
  function thread(c, nx, ny, r, i, rep, t) {
    var P = [], j, u, a = i * 1.7 + .6, ox = [-.3, .28, -.18, .24][i] * r, oy = [-.3, -.24, .32, .28][i] * r;
    for (j = 0; j <= 60; j++) {
      u = j / 60;
      P.push([nx + ox + Math.sin(u * 8 + a * 2) * r * .3 * Math.cos(u * 3 + a) + (u - .5) * r * .45 * Math.cos(a), ny + oy + Math.cos(u * 10 + a) * r * .22 + (u - .5) * r * .5 * Math.sin(a) + Math.sin((t || 0) + j * .3 + i) * 1.5]);
    }
    function st(n, dx, dy) { if (n < 2) return; c.strokeStyle = CH[i].col[1]; c.lineWidth = 3.5; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); for (var k = 0; k < n; k++) { if (k) c.lineTo(P[k][0] + dx, P[k][1] + dy); else c.moveTo(P[k][0] + dx, P[k][1] + dy); } c.stroke(); }
    st(P.length, 0, 0);
    if (rep > 0) st(Math.round(P.length * rep), 6, 7);
  }
  function membrane(c, x, y, r, a) { if (a <= 0) return; c.save(); c.globalAlpha *= a; el(c, x, y, r, r * .95, 'rgba(190,175,240,.22)', '#b9a6f5', 6); c.restore(); }

  /* ---------- 세포 모양 ---------- */
  function animalShape(c, ana, q, lw) {
    var HW = mix(392, 438, ana), HH = mix(276, 246, ana), x, pts = [], h, lobe;
    var fill = 'rgba(92,190,140,.20)', ln = '#7fd9a8';
    if (q > .985) { [-1, 1].forEach(function (s) { el(c, s * 228, 0, 206, 214, fill, ln, lw || 7); }); return; }
    for (x = -HW; x <= HW + .1; x += HW / 60) {
      h = HH * Math.sqrt(Math.max(0, 1 - (x / HW) * (x / HW)));
      lobe = 214 * Math.sqrt(Math.max(0, 1 - Math.pow((Math.abs(x) - 228) / 206, 2)));
      pts.push([x, mix(h, lobe, q)]);
    }
    c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], -p[1]); else c.moveTo(p[0], -p[1]); });
    for (var i = pts.length - 1; i >= 0; i--) c.lineTo(pts[i][0], pts[i][1]);
    c.closePath(); c.fillStyle = fill; c.fill(); c.strokeStyle = ln; c.lineWidth = lw || 7; c.lineJoin = 'round'; c.stroke();
  }
  function plantShape(c, q) {
    box(c, -446, -268, 892, 536, 46, '#6f8f3c', '#c3e07a', 5);
    box(c, -428, -250, 856, 500, 34, '#173a2c', '#7fd9a8', 4);
    if (q <= 0) return;
    var h = 254 * cl(q), y;
    if (q < .999) { for (y = -h; y <= h; y += 17) { el(c, 0, y, 11, 8, '#c3e07a', '#6f8f3c', 2); } }
    else { c.fillStyle = '#6f8f3c'; c.fillRect(-13, -266, 26, 532); line(c, -13, -250, -13, 250, '#7fd9a8', 4); line(c, 13, -250, 13, 250, '#7fd9a8', 4); line(c, 0, -262, 0, 262, '#c3e07a', 5); }
  }

  /* ---------- 체세포분열 한 장면. o = {plant, t, pos:[[x,y]×4], q:세포질 나눈 정도(주지 않으면 p 를 따름)} ---------- */
  function draw(c, p, o) {
    o = o || {}; p = Math.max(0, Math.min(5, p)); var t = o.t || 0;
    var ana = ez(p - 3), tel = cl(p - 4), q = o.q != null ? o.q : ez(tel * 1.15), i, k;
    if (o.plant) plantShape(c, q); else animalShape(c, ana, q);
    if (p < 2) {
      k = cl(p - 1);
      membrane(c, 0, 0, 222, 1 - ez(k * 1.3));
      var rep = ez((p - .2) / .7);
      if (k < .65) { c.save(); c.globalAlpha = 1 - ez(k / .65); for (i = 0; i < 4; i++) thread(c, 0, 0, 210, i, rep, t); c.restore(); }
      if (k > .15) { c.save(); c.globalAlpha = ez((k - .15) / .55); for (i = 0; i < 4; i++) chromo(c, SCAT[i][0], SCAT[i][1], i, mix(.6, 1, ez(k))); c.restore(); }
      return;
    }
    if (p <= 3) {
      k = ez(p - 2);
      for (i = 0; i < 4; i++) {
        var P = o.pos ? o.pos[i] : [mix(SCAT[i][0], COL[i][0], k), mix(SCAT[i][1], COL[i][1], k)];
        chromo(c, P[0], P[1], i);
      }
      return;
    }
    if (p <= 4) {
      k = p - 3;
      for (i = 0; i < 4; i++) [-1, 1].forEach(function (s) {
        chromatid(c, s * 262 * ez(k), COL[i][1] * mix(1, .82, ez(k)), CH[i], 1, s, 1 - ez(k * 4), .42 * ez(k * 3), 27);
      });
      return;
    }
    k = tel;
    var thr = ez((k - .4) / .5), mv = ez(k / .5);
    [-1, 1].forEach(function (s) {
      var nx = s * 228;
      membrane(c, nx, 0, 128, ez((k - .25) / .45));
      if (thr < 1) { c.save(); c.globalAlpha = 1 - thr; for (i = 0; i < 4; i++) chromatid(c, mix(s * 262, nx + NUC[i][0], mv), mix(COL[i][1] * .82, NUC[i][1], mv), CH[i], mix(1, .72, mv), s, 0, .42 * (1 - mv), 25); c.restore(); }
      if (thr > 0) { c.save(); c.globalAlpha = thr; for (i = 0; i < 4; i++) thread(c, nx, 0, 122, i, 0, t); c.restore(); }
    });
  }

  /* ================= 실험 1: 체세포분열을 차례로 진행하기 ================= */
  function createMitosis() {
    var S, out = [], done = 0;
    var BTN = { x: 30, y: 660, w: 300, h: 80 }, OX = 560, OY = 368;
    function reset() { S = { st: 0, p: 0, going: false, pos: SCAT.map(function (v) { return v.slice(); }), snap: [0, 0, 0, 0], drag: null, t: 0 }; }
    reset();
    function mark(n) { done = Math.max(done, n); }
    return {
      reset: reset,
      info: function () { return { n: done }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if ((S.st === 0 || S.st === 1) && inb(BTN, x, y)) { S.going = true; return false; }
        var lx = x - OX, ly = y - OY, i;
        if (S.st === 2) {
          for (i = 3; i >= 0; i--) if (!S.snap[i] && Math.abs(lx - S.pos[i][0]) < 56 && ly > S.pos[i][1] - CH[i].cen * CH[i].len - 16 && ly < S.pos[i][1] + (1 - CH[i].cen) * CH[i].len + 16) { S.drag = { i: i, dx: lx - S.pos[i][0], dy: ly - S.pos[i][1] }; return true; }
        }
        if (S.st === 3 && Math.abs(lx) < 90 && Math.abs(ly) < 250) { S.drag = { x0: lx }; return true; }
        if (S.st === 4 && Math.abs(lx) < 90 && Math.abs(ly) > 90 && y > 80 && y < 660) { S.drag = { y0: Math.abs(ly) }; return true; }
        return false;
      },
      move: function (x, y) {
        var D = S.drag; if (!D) return; var lx = x - OX, ly = y - OY;
        if (S.st === 2) { S.pos[D.i] = [Math.max(-300, Math.min(300, lx - D.dx)), Math.max(-200, Math.min(200, ly - D.dy))]; }
        else if (S.st === 3) { S.p = Math.max(S.p, 3 + cl((Math.abs(lx) - Math.abs(D.x0)) / 250)); }
        else if (S.st === 4) { S.p = Math.max(S.p, 4 + cl((D.y0 - Math.abs(ly)) / 190)); }
      },
      up: function () {
        var D = S.drag; if (!D) return; S.drag = null;
        if (S.st === 2) {
          var i = D.i;
          if (Math.abs(S.pos[i][0]) < 80) { S.pos[i] = COL[i].slice(); S.snap[i] = 1; }
          if (S.snap.every(function (v) { return v; })) { S.st = 3; S.p = 3; mark(3); out.push('<b>중기</b>: 염색체 <b>4</b>개가 세포 가운데에 한 줄로 배열되었어요.'); }
        } else if (S.st === 3) { if (S.p > 3.55) S.going = true; else S.p = 3; }
        else if (S.st === 4) { if (S.p > 4.45) S.going = true; else S.p = 4; }
      },
      step: function (dt) {
        S.t += dt; if (!S.going) return;
        if (S.st === 0) { S.p = Math.min(1, S.p + dt * .6); if (S.p === 1) { S.going = false; S.st = 1; mark(1); out.push('<b>분열 전</b>: DNA가 복제되어 <b>2배</b>가 되었어요. 아직 핵 속에 실처럼 풀어져 있어요.'); } }
        else if (S.st === 1) { S.p = Math.min(2, S.p + dt * .6); if (S.p === 2) { S.going = false; S.st = 2; mark(2); out.push('<b>전기</b>: 핵막이 사라지고 염색체 <b>4</b>개가 나타났어요. 염색체 1개는 <b>두 가닥</b>이에요.'); } }
        else if (S.st === 3) { S.p = Math.min(4, S.p + dt * .7); if (S.p === 4) { S.going = false; S.st = 4; mark(4); out.push('<b>후기</b>: 두 가닥이 분리되어 양쪽 끝으로 갔어요. <b>양쪽에 염색체 4개씩</b>이에요.'); } }
        else if (S.st === 4) { S.p = Math.min(5, S.p + dt * .6); if (S.p === 5) { S.going = false; S.st = 5; mark(5); out.push('<b>말기와 세포질분열</b>: 세포 <b>2</b>개가 되었어요. 각 세포의 염색체는 <b>4</b>개로, 처음 세포와 같아요.'); } }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var names = ['분열 전', '전기', '중기', '후기', '말기'];
        c.save(); c.translate(OX, OY);
        if (S.st === 2) { c.setLineDash([12, 10]); line(c, 0, -250, 0, 250, 'rgba(255,214,10,.85)', 4); c.setLineDash([]); }
        draw(c, S.p, { t: S.t, pos: S.st === 2 ? S.pos : null });
        if (S.st === 3 && !S.going && S.p === 3) [-1, 1].forEach(function (s) { T(c, s < 0 ? '◀' : '▶', s * 86, 14, '#ffd60a', 44, 'center', 900); });
        if (S.st === 4 && !S.going) { var h = mix(246, 30, cl(S.p - 4)); [-1, 1].forEach(function (s) { dot(c, 0, s * h, 28, '#ffd60a'); T(c, s < 0 ? '▼' : '▲', 0, s * h + 11, '#111', 30, 'center', 900); }); }
        c.restore();
        var nm = S.going ? '' : S.st === 0 ? '분열 전' : S.st === 1 ? '분열 전 (DNA 복제 뒤)' : S.st === 2 ? '전기' : S.st === 3 ? '중기' : S.st === 4 ? '후기' : '분열 끝';
        if (nm) T(c, nm, 30, 56, '#fff', 40, 'left', 900);
        T(c, '염색체가 4개인 생물의 세포 (모형)', 1090, 52, '#cfe0ff', 28, 'right', 700, 560);
        if (S.st === 0 && !S.going) button(c, BTN, 'DNA 복제');
        if (S.st === 1 && !S.going) button(c, BTN, '분열 시작');
        var tip = S.st === 2 ? '염색체를 하나씩 끌어 노란 점선에 놓아요' : S.st === 3 && !S.going ? '가운데를 잡고 옆으로 끌어 두 가닥을 나눠요' : S.st === 4 && !S.going ? '노란 동그라미를 가운데로 끌어 세포질을 나눠요' : '';
        if (tip) T(c, tip, 560, 722, '#ffd60a', 32, 'center', 800, 1060);
        if (S.st === 5) T(c, '모세포 1개 → 염색체 수가 같은 세포 2개', 560, 722, '#7cf29a', 32, 'center', 900, 1060);
      }
    };
  }

  /* ================= 실험 2: 동물 세포와 식물 세포의 세포질 ================= */
  function createCyto() {
    var S, out = [], got = {};
    var PL = [{ x: 286, y: 380 }, { x: 834, y: 380 }], SC = .56;
    function reset() { S = { q: [0, 0], drag: null, going: [false, false], t: 0 }; }
    reset();
    function hy(i) { return i === 0 ? mix(276, 34, S.q[0]) * SC : mix(34, 250, S.q[1]) * SC; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(got).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 0; i < 2; i++) { var P = PL[i]; if (S.q[i] < 1 && !S.going[i] && Math.abs(x - P.x) < 70 && Math.abs(y - P.y) < 190) { S.drag = { i: i, y0: Math.abs(y - P.y), q0: S.q[i] }; return true; } }
        return false;
      },
      move: function (x, y) {
        var D = S.drag; if (!D) return; var d = Math.abs(y - PL[D.i].y);
        var m = D.i === 0 ? (D.y0 - d) / 120 : (d - D.y0) / 120;
        S.q[D.i] = Math.max(S.q[D.i], cl(D.q0 + m));
      },
      up: function () { var D = S.drag; if (!D) return; S.drag = null; if (S.q[D.i] > .55) S.going[D.i] = true; },
      step: function (dt) {
        S.t += dt;
        for (var i = 0; i < 2; i++) if (S.going[i]) {
          S.q[i] = Math.min(1, S.q[i] + dt * .7);
          if (S.q[i] === 1) { S.going[i] = false; if (!got[i]) got[i] = 1; out.push(i === 0 ? '<b>동물 세포</b>: 세포막이 <b>밖에서 안으로</b> 잘록하게 들어가 세포질이 나누어졌어요.' : '<b>식물 세포</b>: 가운데에 생긴 <b>세포판</b>이 <b>안에서 바깥으로</b> 자라 세포질이 나누어졌어요.'); }
        }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        T(c, '동물 세포', PL[0].x, 86, '#fff', 42, 'center', 900); T(c, '식물 세포', PL[1].x, 86, '#fff', 42, 'center', 900);
        line(c, 560, 60, 560, 660, 'rgba(255,255,255,.2)', 3);
        PL.forEach(function (P, i) {
          c.save(); c.translate(P.x, P.y); c.scale(SC, SC);
          if (i) plantShape(c, S.q[1]); else animalShape(c, .7, S.q[0], 10);
          [-1, 1].forEach(function (s) { var nx = s * 228; membrane(c, nx, 0, 120, 1); for (var k = 0; k < 4; k++) thread(c, nx, 0, 114, k, 0, S.t); });
          c.restore();
          if (S.q[i] < 1 && !S.going[i]) [-1, 1].forEach(function (s) { var y = P.y + s * hy(i); dot(c, P.x, y, 24, '#ffd60a'); T(c, (i === 0) === (s < 0) ? '▼' : '▲', P.x, y + 10, '#111', 28, 'center', 900); });
        });
        T(c, S.q[0] < 1 ? '노란 동그라미를 안으로 끌어요' : '세포 2개!', PL[0].x, 612, S.q[0] < 1 ? '#ffd60a' : '#7cf29a', 30, 'center', 800, 500);
        T(c, S.q[1] < 1 ? '노란 동그라미를 바깥으로 끌어요' : '세포 2개!', PL[1].x, 612, S.q[1] < 1 ? '#ffd60a' : '#7cf29a', 30, 'center', 800, 500);
        T(c, '핵이 2개 생긴 뒤의 세포 (모형) · 끄는 손잡이는 과정을 보기 위한 것이에요', 560, 722, '#cfe0ff', 26, 'center', 700, 1060);
      }
    };
  }
  window.RP3 = { T: T, box: box, dot: dot, el: el, line: line, draw: draw, chromo: chromo, single: single, chromatid: chromatid, thread: thread, membrane: membrane, animalShape: animalShape, plantShape: plantShape, createMitosis: createMitosis, createCyto: createCyto, BLUE: BLUE, PINK: PINK, CH: CH };
})();
