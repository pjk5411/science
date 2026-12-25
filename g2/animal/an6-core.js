/* 동물과 에너지 6차시 「혈액이 순환하는 경로」 · 순환 그림과 실험 (전역 AN6)
   심장 그림은 4차시 AN4.heart, 적혈구는 5차시 AN5.rbc, 글씨·상자 도구는 AN1 을 그대로 씀.
   AN6.diagram(c, o)  : 폐(위) · 심장(가운데) · 온몸(아래)을 잇는 760×760 그림
   AN6.createLoop     : 적혈구를 끌어 한 바퀴 돌기
   AN6.createProbe    : 산소 센서를 네 혈관에 대 보기
   과학 약속
   - 마주 본 사람의 심장이다. 그 사람의 오른쪽(우심방·우심실)이 화면 왼쪽이다.
   - 좌심실 → 대동맥 → 온몸의 모세혈관 → 대정맥 → 우심방 → 우심실 → 폐동맥 → 폐의 모세혈관 → 폐정맥 → 좌심방 → 좌심실
   - 산소가 많은 혈액 = 밝은 빨강, 산소가 적은 혈액 = 어두운 빨강(파란색을 쓰지 않는다). 적어도 0은 아니다.
   - 색과 함께 글자로도 알린다. 대동맥·대정맥 등의 다른 갈래는 줄이거나 잘라 그렸다. 크기·빠르기는 모형이다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, K = .62, OX = 163, OY = 128;
  function A() { return window.AN1; }
  function T(c, s, x, y, col, px, al, wt, max) { A().T(c, s, x, y, col, px, al, wt, max); }
  function box(c, x, y, w, h, r, f, l, lw) { A().box(c, x, y, w, h, r, f, l, lw); }
  function el(c, x, y, rx, ry, rot, f, l, lw) { A().el(c, x, y, rx, ry, rot, f, l, lw); }
  function tag(c, s, x, y, px, col, line) { window.AN4.name(c, s, x, y, px, col, line); }
  function H(x, y) { return [OX + K * x, OY + K * y]; }

  var RICH = '#ff3b30', POOR = '#8c1c46';
  /* 길: 좌심실에서 시작해 한 바퀴 */
  var SEGS = [
    { k: 'lv', n: '좌심실', at: [430, 446], dur: .9, p: [H(425, 376), H(424, 470), H(404, 490), H(366, 436), H(337, 374)] },
    { k: 'ao', n: '대동맥', at: [590, 598], dur: 1.4, p: [H(337, 374), H(324, 300), H(322, 215), H(336, 150), H(382, 108), H(442, 114), H(474, 188), H(486, 260), H(486, 430), H(496, 600), H(505, 690), [532, 604], [610, 634], [674, 674]] },
    { k: 'body', n: '온몸의 모세혈관', at: [380, 650], dur: 1.3, p: [[674, 674], [580, 694], [380, 698], [190, 694], [96, 674]] },
    { k: 'vc', n: '대정맥', at: [132, 520], dur: 1.2, p: [[96, 674], [150, 640], H(90, 712), H(90, 560), H(92, 420), H(110, 384), H(156, 350)] },
    { k: 'ra', n: '우심방', at: [272, 318], dur: .9, p: [H(156, 350), H(186, 300), H(206, 330), H(192, 394)] },
    { k: 'rv', n: '우심실', at: [300, 420], dur: .9, p: [H(192, 394), H(212, 470), H(250, 482), H(268, 436), H(265, 386)] },
    { k: 'pa', n: '폐동맥', at: [112, 232], dur: 1.4, p: [H(265, 386), H(266, 322), H(294, 282), H(322, 244), H(304, 206), H(222, 186), H(130, 184), H(62, 184), [140, 218], [104, 166], [102, 92]] },
    { k: 'lung', n: '폐의 모세혈관', at: [380, 116], dur: 1.3, p: [[102, 92], [200, 74], [380, 70], [560, 74], [660, 92]] },
    { k: 'pv', n: '폐정맥', at: [650, 214], dur: 1.2, p: [[660, 92], [668, 170], [636, 244], H(628, 246), H(570, 262), H(496, 290)] },
    { k: 'la', n: '좌심방', at: [446, 290], dur: .9, p: [H(496, 290), H(444, 312), H(428, 340), H(425, 376)] }
  ];
  var PTS = [], LEN = 0, BY = {};
  (function () {
    SEGS.forEach(function (s, si) {
      s.s0 = LEN; var P = s.p, n = P.length;
      for (var i = 0; i < n - 1; i++) {
        var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(n - 1, i + 2)];
        var m = Math.max(4, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 4));
        for (var j = 1; j <= m; j++) {
          var t = j / m, t2 = t * t, t3 = t2 * t;
          var q = [0, 1].map(function (d) { return .5 * (2 * p1[d] + (-p0[d] + p2[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t3); });
          var last = PTS.length ? PTS[PTS.length - 1] : { x: P[0][0], y: P[0][1] };
          if (!PTS.length) PTS.push({ x: P[0][0], y: P[0][1], s: 0, i: 0 });
          LEN += Math.hypot(q[0] - last.x, q[1] - last.y);
          PTS.push({ x: q[0], y: q[1], s: LEN, i: si });
        }
      }
      s.s1 = LEN; BY[s.k] = s;
    });
  })();
  var RICH_FROM = (BY.lung.s0 + BY.lung.s1) / 2, RICH_TO = (BY.body.s0 + BY.body.s1) / 2;
  function wrap(s) { return ((s % LEN) + LEN) % LEN; }
  function rich(s) { s = wrap(s); return s >= RICH_FROM || s < RICH_TO; }
  function at(s) {
    s = wrap(s); var lo = 0, hi = PTS.length - 1;
    while (hi - lo > 1) { var m = (lo + hi) >> 1; if (PTS[m].s < s) lo = m; else hi = m; }
    var a = PTS[lo], b = PTS[hi], t = (s - a.s) / ((b.s - a.s) || 1);
    return [a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t];
  }
  function segAt(s) { s = wrap(s); for (var i = 0; i < SEGS.length; i++) if (s < SEGS[i].s1) return SEGS[i]; return SEGS[0]; }
  /* 심장 뒤를 지나는 대동맥 (점선으로 표시) */
  function hidden(p) { return p.i === 1 && p.y > 392 && p.y < 560 && p.x < 486; }

  function line(c, P, w, col) { c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length - 1; i++) c.quadraticCurveTo(P[i][0], P[i][1], (P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2); c.lineTo(P[P.length - 1][0], P[P.length - 1][1]); c.strokeStyle = col; c.lineWidth = w; c.stroke(); }
  function tube(c, P, w) { c.lineCap = 'round'; c.lineJoin = 'round'; line(c, P, w + 4, '#7c3732'); line(c, P, w, '#d98b84'); line(c, P, w - 13, '#5a1820'); }
  function capill(c, y, x0, x1, mid) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    [-30, 26].forEach(function (d, j) {
      var P = [[x0, mid], [x0 + 90, y + d], [(x0 + x1) / 2, y + d * .7], [x1 - 90, y + d], [x1, mid]];
      line(c, P, 12, '#c9756e'); line(c, P, 6, '#5a1820');
    });
    [180, 290, 440, 560].forEach(function (x, i) { var P = [[x, y - 24], [x + 18, y], [x - 6, y + 20]]; line(c, P, 9, '#c9756e'); line(c, P, 4, '#5a1820'); });
  }
  function organs(c) {
    box(c, 30, 8, 700, 130, 46, '#4a2a40', '#d8a0b8', 3);
    var r = A().rnd(12), i; for (i = 0; i < 44; i++) { var x = 56 + r() * 648, y = 26 + r() * 92; el(c, x, y, 13 + r() * 5, 12 + r() * 4, 0, 'rgba(255,205,215,.13)', 'rgba(255,205,215,.28)', 1.5); }
    box(c, 30, 624, 700, 128, 40, '#3c2c20', '#d8b48c', 3);
    r = A().rnd(31); for (i = 0; i < 34; i++) { var x2 = 60 + r() * 640, y2 = 644 + r() * 90; el(c, x2, y2, 20, 15, r() * 3, 'rgba(240,190,150,.2)', 'rgba(240,190,150,.3)', 1.5); el(c, x2, y2, 5, 5, 0, 'rgba(160,110,200,.55)'); }
    /* 바깥 혈관 */
    tube(c, [H(70, 184), [140, 218], [104, 168], [100, 96]], 34);
    tube(c, [[662, 96], [670, 172], [636, 244], H(612, 250)], 30);
    tube(c, [H(486, 410), H(490, 520), H(500, 640), H(508, 690), [534, 606], [610, 634], [674, 676]], 34);
    tube(c, [[96, 676], [148, 644], H(90, 726), H(90, 660)], 36);
    capill(c, 72, 102, 660, 94); capill(c, 696, 96, 674, 674);
  }
  function heartAt(c, t) { c.save(); c.translate(OX, OY); c.scale(K, K); window.AN4.heart(c, { av: 1, sl: .35, t: t }); c.restore(); }
  function trail(c, a, b, w, alpha) {
    if (b - a < 1) return;
    c.save(); c.globalAlpha = alpha == null ? .95 : alpha; c.lineCap = 'round'; c.lineJoin = 'round';
    var prev = at(a), pr = rich(a), pi = 0;
    for (var s = a + 4; ; s += 4) {
      var e = Math.min(s, b), p = at(e), r = rich(e - 2), seg = segAt(e - 2), hd = hidden({ i: SEGS.indexOf(seg), x: p[0], y: p[1] });
      pi++;
      if (!hd || pi % 4 < 2) { c.beginPath(); c.moveTo(prev[0], prev[1]); c.lineTo(p[0], p[1]); c.strokeStyle = r ? RICH : POOR; c.lineWidth = hd ? w * .6 : w; c.stroke(); }
      prev = p; if (e >= b) break;
    }
    c.restore();
  }
  function cell(c, x, y, r, isRich, ang) {
    window.AN5.rbc(c, x, y, r, ang || 0, .85);
    if (!isRich) el(c, x, y, r, r * .85, ang || 0, 'rgba(52,0,32,.55)');
  }
  function o2(c, x, y, r) { el(c, x, y, r, r, 0, '#fff', '#c21d14', 2); }
  /* o = {t, flow:'all'|'body'|'lung'|null, names:{k:1}, hi:[k], organs:false}  */
  function diagram(c, o) {
    o = o || {}; var t = o.t || 0;
    organs(c); heartAt(c, t);
    if (o.flow) {
      var list = o.flow === 'body' ? ['lv', 'ao', 'body', 'vc', 'ra'] : o.flow === 'lung' ? ['rv', 'pa', 'lung', 'pv', 'la'] : null;
      var hi = o.hi || list;
      if (hi) hi.forEach(function (k) { trail(c, BY[k].s0, BY[k].s1, 13, .9); });
      else trail(c, 0, LEN, 9, .8);
      var n = 34, i;
      for (i = 0; i < n; i++) { var s = wrap(i * LEN / n + t * 90), seg = segAt(s); if (hi && hi.indexOf(seg.k) < 0) continue; var p = at(s); if (hidden({ i: SEGS.indexOf(seg), x: p[0], y: p[1] })) continue; cell(c, p[0], p[1], 9.5, rich(s), i); }
    }
    tag(c, '폐', 58, 34, 26, '#ffd9e4'); tag(c, '온몸', 76, 736, 26, '#ffe2c4');
    if (o.names) SEGS.forEach(function (s) { if (o.names[s.k]) tag(c, s.n, s.at[0], s.at[1], 25, '#fff', o.hi && o.hi.indexOf(s.k) >= 0 ? '#ffd60a' : null); });
  }

  /* ================= 실험 1: 적혈구를 끌어 한 바퀴 ================= */
  var SAY = {
    ao: '좌심실에서 나온 혈액이 온몸으로 가요', body: '산소·영양소를 세포에 주고, 이산화 탄소·노폐물을 받아요', vc: '온몸을 돈 혈액이 심장으로 들어가요',
    ra: '심장에 돌아왔어요', rv: '판막을 지나 아래 방으로 왔어요', pa: '심장에서 폐로 가요 · 산소가 적어요', lung: '이산화 탄소를 내보내고 산소를 받아요', pv: '심장으로 들어가요 · 산소가 많아요', la: '심장에 또 돌아왔어요', lv: '처음 자리! 한 바퀴를 돌았어요'
  };
  function createLoop() {
    var S, out = [], seen = {};
    var START = BY.lv.s0 + (BY.lv.s1 - BY.lv.s0) * .34, END = START + LEN;
    function reset() { S = { p: START, drag: false, t: 0, k: 'lv', body: false, lung: false, done: false }; seen = {}; }
    reset();
    function enter(k) {
      if (seen[k]) return; seen[k] = 1; var s = BY[k], col = k === 'body' ? '#ffd9a8' : k === 'lung' ? '#ffc4d8' : '#ffd60a';
      out.push('<b style="color:' + col + '">' + s.n + '</b> ' + SAY[k]);
    }
    function forward(np) {
      var p = S.p; while (p < np) { p = Math.min(np, p + 4); var k = p >= END - 2 ? 'lv' : segAt(p).k; if (k !== S.k) { S.k = k; enter(k); } }
      S.p = np; if (np >= END - 1) S.done = true;
    }
    return {
      reset: function () { out.length = 0; reset(); },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) { var q = at(S.p); if (S.done || Math.hypot(x - q[0], y - q[1]) > 62) return false; S.drag = true; return true; },
      move: function (x, y) {
        if (!S.drag) return;
        var best = S.p, bd = Math.hypot(x - at(S.p)[0], y - at(S.p)[1]);
        for (var s = S.p + 4; s <= Math.min(END, S.p + 84); s += 4) { var q = at(s), d = Math.hypot(x - q[0], y - q[1]); if (d < bd) { bd = d; best = s; } }
        if (bd < 130 && best > S.p) forward(best);
      },
      up: function () { S.drag = false; },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var gone = S.p - START, isR = rich(S.p), q = at(S.p);
        diagram(c, { t: S.t });
        /* 지나온 길: 색은 지난 뒤에만 */
        trail(c, START, S.p, 12);
        var vis = {}; Object.keys(seen).forEach(function (k) { vis[k] = 1; });
        if (!S.done) for (var i = 1; i <= 4; i++) { var g = at(S.p + 14 + i * 17); el(c, g[0], g[1], 5.5 - i * .6, 5.5 - i * .6, 0, 'rgba(255,255,255,' + (.95 - i * .16) + ')'); }
        cell(c, q[0], q[1], 21, isR);
        if (isR) [[-18, -18], [18, -18], [-18, 18], [18, 18]].forEach(function (o) { o2(c, q[0] + o[0], q[1] + o[1], 6.5); });
        else o2(c, q[0] + 18, q[1] - 18, 6.5);
        if (!S.done && !S.drag) { c.setLineDash([8, 7]); c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.beginPath(); c.arc(q[0], q[1], 34 + 3 * Math.sin(S.t * 4), 0, TAU); c.stroke(); c.setLineDash([]); }
        SEGS.forEach(function (s) { if (vis[s.k]) tag(c, s.n, s.at[0], s.at[1], 24); });
        /* 오른쪽 안내 칸 */
        box(c, 750, 16, 356, 150, 18, 'rgba(255,255,255,.07)', 'rgba(255,255,255,.25)', 2);
        T(c, '지금 있는 곳', 928, 62, '#cfe0ff', 30, 'center', 800);
        T(c, S.done ? '좌심실' : segAt(S.p).n, 928, 128, '#ffd60a', 44, 'center', 900, 330);
        box(c, 750, 182, 356, 190, 18, 'rgba(255,255,255,.07)', isR ? RICH : '#c2557c', 3);
        T(c, '적혈구가 실은 산소', 928, 228, '#cfe0ff', 30, 'center', 800, 330);
        cell(c, 830, 292, 34, isR); if (isR) [[-30, -30], [30, -30], [-30, 30], [30, 30]].forEach(function (o) { o2(c, 830 + o[0], 292 + o[1], 9); }); else o2(c, 860, 262, 9);
        T(c, isR ? '많아요' : '적어요', 990, 306, isR ? '#ff8a80' : '#f0a0c0', 46, 'center', 900, 210);
        T(c, '흰 입자 = 산소 (모형)', 928, 354, '#cfe0ff', 24, 'center', 700, 330);
        var hc = (seen.ra ? 1 : 0) + (seen.la ? 1 : 0);
        box(c, 750, 388, 356, 140, 18, 'rgba(255,255,255,.07)', 'rgba(255,255,255,.25)', 2);
        T(c, '심장에 돌아온 횟수', 928, 434, '#cfe0ff', 30, 'center', 800, 330);
        T(c, hc + '번', 928, 500, '#7cf29a', 52, 'center', 900);
        T(c, S.done ? '한 바퀴 완성 ✓' : gone < 30 ? '적혈구를 끌어요' : '흰 점을 따라가요', 928, 578, S.done ? '#7cf29a' : '#ffd60a', 34, 'center', 900, 340);
        T(c, '밝은 빨강: 산소 많음', 928, 640, '#ff8a80', 27, 'center', 800, 340);
        T(c, '어두운 빨강: 산소 적음', 928, 682, '#f0a0c0', 27, 'center', 800, 340);
        T(c, '마주 본 사람의 심장', 928, 730, '#cfe0ff', 26, 'center', 700, 340);
      }
    };
  }

  /* ================= 실험 2: 산소 센서 대 보기 ================= */
  var SPOT = [
    { k: 'ao', n: '대동맥', x: 578, y: 624, lx: 590, ly: 570, rich: true },
    { k: 'vc', n: '대정맥', x: 219, y: 500, lx: 130, ly: 500, rich: false },
    { k: 'pa', n: '폐동맥', x: 103, y: 168, lx: 108, ly: 240, rich: false },
    { k: 'pv', n: '폐정맥', x: 668, y: 170, lx: 650, ly: 246, rich: true }
  ];
  function createProbe() {
    var S, out = [], seen = {}, HOME = { x: 920, y: 620 };
    function reset() { S = { x: HOME.x, y: HOME.y, drag: false, at: null, t: 0, rt: 0 }; seen = {}; }
    reset();
    function bar(c, y, name, v, col, word) {
      T(c, name, 772, y, '#cfe0ff', 28, 'left', 800, 210); T(c, word, 1086, y, col, 34, 'right', 900);
      box(c, 772, y + 16, 314, 30, 10, 'rgba(255,255,255,.12)'); if (v) box(c, 772, y + 16, 314 * v, 30, 10, col);
    }
    /* 손잡이가 뻗는 방향: 폐 쪽 혈관에서는 위로 꺾어 이름표와 화면을 가리지 않게 */
    function dir(x, y) { return y < 220 ? (x > 380 ? [-1, -1] : [1, -1]) : [1, 1]; }
    function body(x, y) { var d = dir(x, y); return { x: x + (d[0] > 0 ? 26 : -118), y: y + (d[1] > 0 ? 26 : -88), w: 92, h: 62 }; }
    function sensor(c, x, y) {
      var d = S.drag ? [1, 1] : dir(x, y), b = S.drag ? { x: x + 26, y: y + 26, w: 92, h: 62 } : body(x, y);
      c.lineCap = 'round'; c.strokeStyle = '#e8eef7'; c.lineWidth = 7; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 34 * d[0], y + 34 * d[1]); c.stroke();
      el(c, x, y, 9, 9, 0, '#ffd60a', '#6a4a00', 3);
      box(c, b.x, b.y, b.w, b.h, 14, '#2b4a72', '#fff', 3); T(c, 'O₂', b.x + 46, b.y + 42, '#fff', 30, 'center', 900);
    }
    return {
      reset: function () { out.length = 0; reset(); },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) { var b = body(S.x, S.y); if (Math.hypot(x - S.x, y - S.y) < 46 || (x > b.x - 12 && x < b.x + b.w + 12 && y > b.y - 12 && y < b.y + b.h + 12)) { S.drag = true; S.dx = S.x - x; S.dy = S.y - y; S.at = null; return true; } return false; },
      move: function (x, y) { if (S.drag) { S.x = x + S.dx; S.y = y + S.dy; } },
      up: function () {
        if (!S.drag) return; S.drag = false;
        var hit = null; SPOT.forEach(function (p) { if (Math.hypot(S.x - p.x, S.y - p.y) < 56) hit = p; });
        if (!hit) { S.x = HOME.x; S.y = HOME.y; return; }
        S.x = hit.x; S.y = hit.y; S.at = hit; S.rt = 0;
        if (!seen[hit.k]) { seen[hit.k] = 1; out.push('<b style="color:' + (hit.rich ? '#ff8a80' : '#f0a0c0') + '">' + hit.n + '</b> 산소 ' + (hit.rich ? '많음' : '적음') + ' · 이산화 탄소 ' + (hit.rich ? '적음' : '많음')); }
      },
      step: function (dt) { S.t += dt; S.rt += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        diagram(c, { t: S.t });
        SPOT.forEach(function (p) {
          if (seen[p.k]) { el(c, p.x, p.y, 19, 19, 0, p.rich ? RICH : POOR, '#fff', 3); }
          else { c.setLineDash([7, 6]); c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.beginPath(); c.arc(p.x, p.y, 25 + 2 * Math.sin(S.t * 4), 0, TAU); c.stroke(); c.setLineDash([]); }
          tag(c, p.n + (seen[p.k] ? (p.rich ? ' 많음' : ' 적음') : ''), p.lx, p.ly, 24);
        });
        box(c, 750, 16, 356, 420, 18, 'rgba(255,255,255,.07)', 'rgba(255,255,255,.25)', 2);
        var h = S.at, g = h ? Math.min(1, S.rt / .7) : 0;
        T(c, h ? h.n + ' 속 혈액' : '센서 화면', 928, 68, h ? '#ffd60a' : '#cfe0ff', 36, 'center', 900, 330);
        bar(c, 130, '산소', h ? g * (h.rich ? 1 : .72) : 0, h && h.rich ? '#ff6b5a' : '#d0628c', h ? (h.rich ? '많음' : '적음') : '—');
        bar(c, 240, '이산화 탄소', h ? g * (h.rich ? .82 : 1) : 0, '#9fb3c8', h ? (h.rich ? '적음' : '많음') : '—');
        if (h) { cell(c, 850, 372, 34, h.rich); cell(c, 928, 372, 34, h.rich, 1); cell(c, 1006, 372, 34, h.rich, 2); }
        else T(c, '혈관에 끝을 대 보세요', 928, 378, '#cfe0ff', 28, 'center', 700, 330);
        T(c, '막대 길이는 비교하기 위한 예시', 928, 476, '#cfe0ff', 24, 'center', 700, 340);
        T(c, '‘적음’도 0은 아니에요', 928, 520, '#cfe0ff', 24, 'center', 700, 340);
        T(c, '잰 곳 ' + Object.keys(seen).length + ' / 4', 928, 576, '#7cf29a', 32, 'center', 900);
        sensor(c, S.x, S.y);
      }
    };
  }

  window.AN6 = { SEGS: SEGS, BY: BY, LEN: LEN, at: at, segAt: segAt, rich: rich, wrap: wrap, hidden: hidden, diagram: diagram, trail: trail, cell: cell, createLoop: createLoop, createProbe: createProbe };
})();
