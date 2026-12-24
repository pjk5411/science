/* 생식과 유전 2차시 「염색체와 유전자」 · 그림 도구와 실험 (전역 RP2)
   RP2.createFly  : 두 초파리의 염색체에 돋보기를 끌어 같은 자리의 유전자를 읽어 표에 적기
   RP2.createCoil : DNA를 복제하고, 손잡이를 끌어 꼬이고 뭉치는 모습 보기
   RP2.createPair : 크기와 모양이 같은 염색체끼리 끌어다 짝짓기
   과학 약속
   - DNA의 일부분만 유전자이고, 하나의 염색체에는 수많은 유전자가 있다(그림은 몇 곳만 나타낸 모형).
   - 분열할 때 보이는 X 모양은 염색체 1개이고, 두 가닥(염색분체)은 DNA가 복제되어 생겨 유전정보가 같다.
   - 짝을 이루는 두 염색체는 같은 자리에 같은 생김새를 결정하는 유전자가 있지만, 유전정보는 다를 수 있다.
   - 유전자의 자리와 수, 염색체의 모양은 알아보기 위한 모형이며 실제와 다르다.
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
  function el(c, x, y, rx, ry, a, f, l, lw) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (l) { c.strokeStyle = l; c.lineWidth = lw || 2; c.stroke(); } }
  function lg(c, x0, y0, x1, y1, st) { var g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }
  function rg(c, x, y, r0, r1, st) { var g = c.createRadialGradient(x, y, r0, x, y, r1); st.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }
  function line(c, a, b, col, lw) { c.strokeStyle = col; c.lineWidth = lw || 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
  function button(c, b, label, on) { box(c, b.x, b.y, b.w, b.h, 18, on === false ? '#33404f' : '#0a66c2', '#fff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 12, on === false ? '#9aa8b8' : '#fff', 34, 'center', 800, b.w - 20); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function bg(c) { c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760); }
  var GC = ['#ffb020', '#4cc9f0', '#72e06a'];   /* 유전자 자리 색 (이름을 함께 씀) */
  var VIOLET = ['#4b2f9a', '#9a7cf0', '#5a3cb0'], BLUE = ['#155a96', '#5fb6f2', '#1b6aad'], PINK = ['#97285e', '#f27fb4', '#ad3270'];

  /* ---------- 염색체 ----------
     가닥 하나: 길이 len, 굵기 w, 잘록한 곳 cen(0~1, 위에서부터). off(u) = 가운데에서 옆으로 벌어진 거리 */
  function half(u, len, w, cen) {
    var e = Math.min(u, 1 - u) * len, r = w / 2, round = e < r ? Math.sqrt(Math.max(0, r * r - (r - e) * (r - e))) / r : 1;
    var d = (u - cen) * len / (w * .55);
    return r * round * (1 - .42 * Math.exp(-d * d));
  }
  function spread(u, len, w, cen) { var k = Math.min(1, Math.abs(u - cen) * len / (w * 2.2)); return w * (.27 + .36 * k * k * (3 - 2 * k)); }
  function chromatid(c, x, top, len, w, cen, side, col, bands) {
    var N = 70, L = [], R = [], i, u, mx;
    for (i = 0; i <= N; i++) {
      u = i / N; mx = x + side * spread(u, len, w, cen);
      L.push([mx - half(u, len, w, cen), top + u * len]); R.push([mx + half(u, len, w, cen), top + u * len]);
    }
    function path() { c.beginPath(); L.forEach(function (p, k) { if (k) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); for (var k = N; k >= 0; k--) c.lineTo(R[k][0], R[k][1]); c.closePath(); }
    var cx = x + side * w * .5;
    path(); c.fillStyle = lg(c, cx - w * .75, 0, cx + w * .75, 0, [[0, col[0]], [.42, col[1]], [1, col[2]]]); c.fill();
    c.save(); path(); c.clip();
    /* 꼬이고 뭉친 결 */
    c.strokeStyle = 'rgba(20,8,60,.22)'; c.lineWidth = Math.max(2, w * .07);
    for (var y = top - 6; y < top + len; y += w * .24) { c.beginPath(); c.moveTo(x - w * 1.8, y); c.quadraticCurveTo(x + side * w * .5, y + w * .3, x + w * 1.8, y + w * .05); c.stroke(); }
    (bands || []).forEach(function (b) { c.fillStyle = b.col; c.fillRect(x - w * 2, top + b.u * len - b.h * len / 2, w * 4, b.h * len); });
    c.restore();
    path(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.stroke();
  }
  /* 두 가닥으로 이루어진 염색체 1개. o={len,w,cen,col,bands,only} */
  function chrom(c, x, top, o) {
    [-1, 1].forEach(function (s) {
      if (o.dim && o.only !== s) c.globalAlpha = .28;
      chromatid(c, x, top, o.len, o.w, o.cen, s, o.col || VIOLET, o.bands); c.globalAlpha = 1;
    });
  }

  /* ---------- 초파리 (위에서 본 모습, 머리가 위). (x,y) 가슴 가운데, k=1 → 날개 끝까지 약 260 ---------- */
  function fly(c, x, y, k, o) {
    o = o || {}; var black = o.body === 'black', vest = o.wing === 'short', t = o.t || 0;
    var B = black ? ['#5b5a66', '#2a2932', '#121117'] : ['#e8b469', '#b9792f', '#6d4314'];
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round'; c.lineJoin = 'round';
    /* 다리 6개 (마디 셋) */
    [[-20, -16, -58, -44, -70, -78, -82, -86], [-24, 4, -72, -2, -94, 20, -110, 24], [-18, 20, -58, 46, -68, 92, -82, 108]].forEach(function (L) {
      [1, -1].forEach(function (s) {
        c.strokeStyle = black ? '#3a3844' : '#7a4d1c';
        c.lineWidth = 7; c.beginPath(); c.moveTo(s * L[0], L[1]); c.lineTo(s * L[2], L[3]); c.stroke();
        c.lineWidth = 5; c.beginPath(); c.moveTo(s * L[2], L[3]); c.lineTo(s * L[4], L[5]); c.stroke();
        c.lineWidth = 3; c.beginPath(); c.moveTo(s * L[4], L[5]); c.lineTo(s * L[6], L[7]); c.stroke();
      });
    });
    /* 배 */
    c.save(); c.beginPath(); c.moveTo(-28, 26); c.bezierCurveTo(-52, 58, -40, 116, 0, 132); c.bezierCurveTo(40, 116, 52, 58, 28, 26); c.quadraticCurveTo(0, 14, -28, 26); c.closePath();
    c.fillStyle = rg(c, -10, 62, 6, 84, [[0, B[0]], [.6, B[1]], [1, B[2]]]); c.fill(); c.clip();
    c.strokeStyle = black ? 'rgba(0,0,0,.75)' : 'rgba(60,30,5,.7)'; c.lineWidth = 7;
    [50, 72, 93, 112].forEach(function (yy) { c.beginPath(); c.moveTo(-56, yy - 9); c.quadraticCurveTo(0, yy + 9, 56, yy - 9); c.stroke(); });
    c.restore();
    /* 가슴 */
    el(c, 0, 0, 33, 38, 0, rg(c, -9, -12, 3, 46, [[0, B[0]], [.65, B[1]], [1, B[2]]]), B[2], 2);
    c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 2.5; [-10, 10].forEach(function (s) { c.beginPath(); c.moveTo(s, -30); c.quadraticCurveTo(s * 1.4, 0, s * .8, 30); c.stroke(); });
    /* 머리 · 겹눈 · 더듬이 */
    el(c, 0, -50, 27, 21, 0, rg(c, -6, -56, 2, 30, [[0, B[0]], [1, B[1]]]), B[2], 2);
    [-1, 1].forEach(function (s) {
      el(c, s * 25, -52, 15, 20, s * .35, rg(c, s * 22, -59, 2, 24, [[0, '#d98a5a'], [.45, '#8d3f22'], [1, '#4a1a0c']]), '#2e0f06', 2);
      for (var i = -1; i <= 1; i++) for (var j = -2; j <= 2; j++) dot(c, s * 25 + i * 7 + (j % 2) * 3.5, -52 + j * 6, 1.3, 'rgba(255,220,190,.35)');
      c.strokeStyle = B[2]; c.lineWidth = 3; c.beginPath(); c.moveTo(s * 7, -68); c.quadraticCurveTo(s * 10, -84, s * 22, -88); c.stroke(); dot(c, s * 7, -70, 4.5, B[1]);
    });
    /* 날개: 긴 날개는 배 끝을 넘고, 흔적 날개는 짧고 쭈글쭈글 */
    [-1, 1].forEach(function (s) {
      c.save(); c.scale(s, 1); c.translate(18, -8); c.rotate(Math.sin(t * 2) * .012);
      c.beginPath();
      if (vest) { c.moveTo(0, 0); c.bezierCurveTo(16, -4, 36, 4, 40, 18); c.quadraticCurveTo(30, 18, 34, 32); c.quadraticCurveTo(22, 28, 22, 42); c.quadraticCurveTo(8, 30, 0, 0); }
      else { c.moveTo(0, 0); c.bezierCurveTo(46, 4, 84, 98, 58, 162); c.bezierCurveTo(42, 188, 14, 162, 6, 112); c.bezierCurveTo(0, 74, -4, 34, 0, 0); }
      c.closePath(); c.fillStyle = 'rgba(205,232,255,.42)'; c.fill(); c.strokeStyle = 'rgba(235,246,255,.9)'; c.lineWidth = 2; c.stroke();
      c.strokeStyle = 'rgba(70,90,120,.75)'; c.lineWidth = 1.6;
      (vest ? [[22, 8, 32, 17], [16, 18, 27, 28], [9, 20, 18, 36]] : [[36, 40, 66, 128], [28, 52, 56, 162], [16, 56, 34, 168], [6, 50, 14, 128]]).forEach(function (v) { c.beginPath(); c.moveTo(1, 2); c.quadraticCurveTo(v[0], v[1], v[2], v[3]); c.stroke(); });
      c.restore();
    });
    c.restore();
  }

  /* ================= 실험 1: 두 초파리의 염색체 읽기 ================= */
  var SLOT = [{ u: .16, tr: '몸 색', a: '갈색 몸', b: '검은 몸' }, { u: .55, tr: '날개 모양', a: '긴 날개', b: '흔적 날개' }, { u: .82, tr: '눈 색', a: '갈색 눈', b: '갈색 눈' }];
  function createFly() {
    var S, out = [], seen = {};
    var TOP = 372, LEN = 300, X1 = 310, X2 = 810, REC = { x: 450, y: 688, w: 220, h: 64 };
    function reset() { S = { y: 480, drag: false, at: -1, t: 0, last: '' }; }
    reset();
    function near(y) { for (var i = 0; i < 3; i++) if (Math.abs(y - (TOP + SLOT[i].u * LEN)) < 32) return i; return -1; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(REC, x, y)) {
          if (S.at >= 0) { var s = SLOT[S.at]; seen[S.at] = 1; out.push('자리 <b style="color:' + GC[S.at] + '">' + '①②③'[S.at] + '</b> (' + s.tr + ') · 왼쪽 <b>' + s.a + ' 유전자</b> · 오른쪽 <b>' + s.b + ' 유전자</b>'); }
          else S.last = '먼저 돋보기를 색 띠에 맞춰요';
          return false;
        }
        if (y > 340 && y < 684) { S.drag = true; this.move(x, y); return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; S.y = Math.max(TOP - 14, Math.min(TOP + LEN, y)); S.at = near(S.y); if (S.at >= 0) S.y = TOP + SLOT[S.at].u * LEN; S.last = ''; },
      up: function () { S.drag = false; },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        bg(c);
        box(c, 24, 16, 500, 300, 18, '#dfeaf2'); box(c, 596, 16, 500, 300, 18, '#dfeaf2');
        fly(c, 274, 140, 1.02, { body: 'brown', wing: 'long', t: S.t }); fly(c, 846, 140, 1.02, { body: 'black', wing: 'short', t: S.t });
        T(c, '초파리 (가)', 40, 52, '#14324d', 30, 'left', 900); T(c, '초파리 (나)', 612, 52, '#14324d', 30, 'left', 900);
        [[X1, 0], [X2, 1]].forEach(function (p) {
          chrom(c, p[0], TOP, { len: LEN, w: 46, cen: .36, bands: SLOT.map(function (s, i) { return { u: s.u, h: .075, col: GC[i] }; }) });
          if (S.at >= 0) { var s = SLOT[S.at], yy = TOP + s.u * LEN, bx = p[1] ? p[0] + 74 : p[0] - 294; line(c, [p[1] ? p[0] + 40 : p[0] - 40, yy], [p[1] ? bx : bx + 220, yy], GC[S.at], 4); box(c, bx, yy - 40, 220, 80, 14, '#14263a', GC[S.at], 3); T(c, (p[1] ? s.b : s.a), bx + 110, yy - 4, '#fff', 34, 'center', 900, 204); T(c, '유전자', bx + 110, yy + 30, GC[S.at], 28); }
        });
        T(c, '(가)의 염색체', X1 - 150, 356, '#9fd3ff', 28); T(c, '(나)의 염색체', X2 + 150, 356, '#9fd3ff', 28);
        /* 돋보기 띠 */
        c.fillStyle = 'rgba(255,255,255,.10)'; c.fillRect(X1 - 52, S.y - 26, X2 - X1 + 104, 52);
        c.setLineDash([10, 8]); line(c, [X1 + 52, S.y], [X2 - 52, S.y], 'rgba(255,255,255,.6)', 3); c.setLineDash([]);
        el(c, 560, S.y, 46, 46, 0, 'rgba(160,210,255,.25)', '#ffd60a', 7); line(c, [592, S.y + 33], [624, S.y + 66], '#ffd60a', 13);
        T(c, S.at >= 0 ? '①②③'[S.at] : '↕', 560, S.y + 14, '#fff', 40, 'center', 900);
        button(c, REC, '표에 적기', S.at >= 0);
        T(c, S.last || '돋보기를 위아래로 끌어요', 40, 742, S.last ? '#ff9d8f' : '#cfe0ff', 28, 'left');
      }
    };
  }

  /* ================= 실험 2: DNA 복제 → 꼬이고 뭉치기 ================= */
  var NS = 620, GENE = [[.12, .17], [.56, .61], [.8, .85]];
  var CTRL = [[250, 300], [390, 170], [560, 250], [470, 380], [260, 440], [310, 580], [520, 610], [640, 500], [520, 450], [600, 300], [760, 190], [840, 330], [700, 420], [760, 580], [880, 500]];
  function catmull(P, u) {
    var n = P.length - 1, s = Math.min(n - 1e-6, u * n), i = Math.floor(s), t = s - i;
    function p(k) { return P[Math.max(0, Math.min(n, k))]; }
    var a = p(i - 1), b = p(i), c2 = p(i + 1), d = p(i + 2), t2 = t * t, t3 = t2 * t;
    return [0, 1].map(function (j) { return .5 * (2 * b[j] + (-a[j] + c2[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c2[j] - d[j]) * t2 + (-a[j] + 3 * b[j] - 3 * c2[j] + d[j]) * t3); });
  }
  var CX = 560, CTOP = 110, CLEN = 540, CW = 92, CEN = .4;
  function tight(u, side) { var h = half(u, CLEN, CW, CEN); return [CX + side * spread(u, CLEN, CW, CEN) + Math.sin(u * TAU * 34) * h * .82, CTOP + u * CLEN + Math.cos(u * TAU * 34) * 7]; }
  function geneAt(u) { for (var i = 0; i < 3; i++) if (u >= GENE[i][0] && u <= GENE[i][1]) return i; return -1; }
  /* DNA 실 한 가닥. p = 뭉친 정도 0~1, side = 뭉쳤을 때의 쪽, dx = 풀려 있을 때 옆으로 비킨 거리, upto = 그릴 길이 */
  function dna(c, p, side, dx, upto, t) {
    var e = p * p * (3 - 2 * p), P = [], i, u, a, b;
    for (i = 0; i <= NS * upto; i++) {
      u = i / NS; a = catmull(CTRL, u); b = tight(u, side);
      var wob = (1 - e) * 4;
      P.push([(a[0] + dx) * (1 - e) + b[0] * e + Math.sin(u * 60 + t) * wob, (a[1] + dx) * (1 - e) + b[1] * e + Math.cos(u * 47 + t) * wob]);
    }
    /* 단백질 */
    for (i = 8; i < P.length; i += 20) { if (geneAt(i / NS) < 0) dot(c, P[i][0], P[i][1], 9.5, '#c9a15a'); }
    c.lineCap = 'round'; c.lineJoin = 'round';
    function stroke(from, to, col, lw) { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); for (var k = from; k <= to && k < P.length; k++) { if (k === from) c.moveTo(P[k][0], P[k][1]); else c.lineTo(P[k][0], P[k][1]); } c.stroke(); }
    stroke(0, P.length - 1, '#e6ddff', 4.5);
    GENE.forEach(function (g, k) { var f = Math.floor(g[0] * NS), to = Math.ceil(g[1] * NS); if (f < P.length) stroke(f, to, GC[k], 11); });
    return P;
  }
  function createCoil() {
    var S, out = [], seen = {};
    var COPY = { x: 24, y: 648, w: 260, h: 88 }, TR = { x: 1040, y: 150, h: 440 };
    function reset() { S = { rep: 0, going: false, p: 0, drag: false, t: 0, msg: '' }; }
    reset();
    function ky() { return TR.y + S.p * TR.h; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(COPY, x, y)) { if (!S.going && S.rep < 1) { S.going = true; S.msg = ''; } return false; }
        if (x > 960) {
          if (S.rep < 1) { S.msg = '분열하기 전에 먼저 [DNA 복제]를 눌러요'; return false; }
          S.drag = true; this.move(x, y); return true;
        }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; S.p = Math.max(0, Math.min(1, (y - TR.y) / TR.h)); if (S.p > .97) S.p = 1; if (S.p < .03) S.p = 0;
        if (S.p === 1 && !seen.coil) { seen.coil = 1; out.push('꼬이고 뭉치면 <b>막대 모양의 염색체</b>가 보여요. 두 가닥의 같은 자리에 <b>같은 색 유전자</b>가 있어요.'); }
        if (S.p === 0 && seen.coil && !seen.open) { seen.open = 1; out.push('풀면 다시 <b>실처럼 가는 모양</b>이에요. DNA와 유전자는 그대로 있어요.'); } },
      up: function () { S.drag = false; },
      step: function (dt) {
        S.t += dt;
        if (S.going) { S.rep = Math.min(1, S.rep + dt * .55); if (S.rep === 1) { S.going = false; if (!seen.rep) { seen.rep = 1; out.push('DNA 복제: DNA가 <b>2배</b>가 되었어요. 두 DNA의 유전자 색과 차례가 <b>같아요</b>.'); } } }
      },
      draw: function (c) {
        bg(c);
        var e = S.p;
        c.globalAlpha = 1 - e; el(c, 560, 388, 440, 285, 0, rg(c, 500, 330, 40, 460, [[0, '#2b2a55'], [1, '#171a38']]), '#7f83c9', 4); c.globalAlpha = 1;
        T(c, e < .5 ? '핵 속의 DNA (일부)' : '분열할 때의 염색체 1개', 40, 52, '#fff', 36, 'left', 900);
        /* 풀려 있을 때 DNA 두 개는 나란히, 뭉치면 두 가닥으로 */
        var side = S.rep > 0 ? 1 : 0;
        dna(c, e, -side, 0, 1, S.t);
        if (S.rep > 0) dna(c, e, 1, 17, S.rep, S.t);
        if (e > .7) { c.globalAlpha = (e - .7) / .3 * .5; [-1, 1].forEach(function (s) { chromatid(c, CX, CTOP, CLEN, CW, CEN, s, VIOLET, GENE.map(function (g, k) { return { u: (g[0] + g[1]) / 2, h: g[1] - g[0], col: GC[k] }; })); }); c.globalAlpha = 1; }
        /* 손잡이 */
        box(c, TR.x - 9, TR.y, 18, TR.h, 9, '#26384d');
        T(c, '풀림', TR.x, TR.y - 52, '#cfe0ff', 30); T(c, '뭉침', TR.x, TR.y + TR.h + 68, '#cfe0ff', 30);
        dot(c, TR.x, ky(), 32, S.rep < 1 ? '#66707c' : '#ffd60a'); T(c, '↕', TR.x, ky() + 12, '#111', 34, 'center', 900);
        button(c, COPY, S.rep >= 1 ? '복제 완료' : 'DNA 복제', S.rep < 1);
        /* 범례 */
        line(c, [310, 712], [352, 712], '#e6ddff', 6); T(c, 'DNA', 362, 722, '#fff', 28, 'left');
        dot(c, 462, 712, 11, '#c9a15a'); T(c, '단백질', 482, 722, '#fff', 28, 'left');
        GC.forEach(function (g, i) { line(c, [612 + i * 34, 712], [634 + i * 34, 712], g, 12); }); T(c, '유전자', 718, 722, '#fff', 28, 'left');
        if (S.msg) { box(c, 230, 66, 660, 58, 14, '#3a1f1f', '#ff9d8f', 2); T(c, S.msg, 560, 106, '#ffd0c8', 30, 'center', 800, 630); }
      }
    };
  }

  /* ================= 실험 3: 크기와 모양이 같은 것끼리 ================= */
  var KIND = [{ len: 250, cen: .5, u: [.2, .78] }, { len: 196, cen: .25, u: [.55, .82] }, { len: 140, cen: .5, u: [.2] }];
  function pairArt(c, x, y, k, col, sc) {
    var K = KIND[k], s = sc || 1;
    chrom(c, x, y - K.len * s / 2, { len: K.len * s, w: 34 * s, cen: K.cen, col: col, bands: K.u.map(function (u, i) { return { u: u, h: .075, col: 'rgba(255,255,255,.75)' }; }) });
  }
  function createPair() {
    var S, out = [], seen = {};
    var HOME = [[96, 2], [262, 0], [424, 1], [612, 2], [780, 1], [980, 0]];   /* [x, 종류] */
    var BOXES = [{ x: 30, y: 388, w: 344, h: 290 }, { x: 388, y: 388, w: 344, h: 290 }, { x: 746, y: 388, w: 344, h: 290 }];
    var CHK = { x: 450, y: 690, w: 220, h: 60 };
    function reset() { S = { it: HOME.map(function (h, i) { return { k: h[1], hx: h[0], x: h[0], y: 200, box: -1, slot: 0, ok: false, par: i < 3 ? 0 : 1 }; }), drag: null, msg: '' }; }
    reset();
    function place(it) { if (it.box < 0) { it.x = it.hx; it.y = 200; } else { it.x = BOXES[it.box].x + (it.slot ? 244 : 100); it.y = 540; } }
    function inBox(b) { return S.it.filter(function (q) { return q.box === b; }); }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(CHK, x, y)) {
          if (S.it.some(function (q) { return q.box < 0; })) { S.msg = '6개를 모두 둘씩 짝지은 뒤 눌러요'; return false; }
          var wrong = 0;
          [0, 1, 2].forEach(function (b) {
            var P = inBox(b); if (P[0].k === P[1].k) { if (!P[0].ok) { seen[P[0].k] = 1; P[0].ok = P[1].ok = true; } } else { wrong++; P.forEach(function (q) { q.box = -1; place(q); }); }
          });
          if (wrong) { S.msg = '크기와 잘록한 곳의 위치를 다시 비교해요'; }
          else { S.msg = ''; out.push('염색체 <b>6</b>개 = 크기와 모양이 같은 것끼리 <b>3쌍</b>. 한 쌍은 <b style="color:#5fb6f2">아버지</b>와 <b style="color:#f27fb4">어머니</b>에게서 하나씩 물려받아요.'); }
          return false;
        }
        for (var i = S.it.length - 1; i >= 0; i--) { var q = S.it[i], K = KIND[q.k]; if (!q.ok && Math.abs(x - q.x) < 52 && Math.abs(y - q.y) < K.len / 2 + 18) { S.drag = q; S.dx = x - q.x; S.dy = y - q.y; q.box = -1; S.msg = ''; S.it.splice(i, 1); S.it.push(q); return true; } }
        return false;
      },
      move: function (x, y) { var q = S.drag; if (!q) return; q.x = Math.max(50, Math.min(1070, x - S.dx)); q.y = Math.max(120, Math.min(640, y - S.dy)); },
      up: function () {
        var q = S.drag; if (!q) return; S.drag = null;
        for (var b = 0; b < 3; b++) { var B = BOXES[b]; if (q.x > B.x && q.x < B.x + B.w && q.y > B.y - 40) { var P = inBox(b); if (P.length < 2) { q.slot = P.length && P[0].slot === 0 ? 1 : 0; q.box = b; } break; } }
        place(q);
      },
      step: function () { },
      draw: function (c) {
        bg(c);
        var done = S.it.every(function (q) { return q.ok; });
        box(c, 30, 62, 1060, 290, 30, '#152a3f', '#4c6a8c', 3);
        T(c, '어떤 생물의 세포 1개에 있는 염색체 (모형)', 40, 40, '#fff', 32, 'left', 900);
        BOXES.forEach(function (B, i) { box(c, B.x, B.y, B.w, B.h, 20, '#101f30', '#6b86a6', 3); T(c, '짝 ' + (i + 1), B.x + 34, B.y + 38, '#9fd3ff', 28, 'left'); });
        S.it.forEach(function (q) { pairArt(c, q.x, q.y, q.k, done ? (q.par ? PINK : BLUE) : VIOLET, q.box >= 0 && S.drag !== q ? .76 : 1); });
        if (done) S.it.forEach(function (q) { T(c, q.par ? '어머니' : '아버지', q.x, BOXES[0].y + 282, q.par ? '#f27fb4' : '#5fb6f2', 28); });
        button(c, CHK, '확인하기', !done);
        T(c, done ? '크기와 모양이 같은 것끼리 3쌍!' : (S.msg || '끌어다 짝 칸에 둘씩 놓아요'), 40, 728, S.msg ? '#ff9d8f' : done ? '#7cf29a' : '#cfe0ff', 26, 'left', 800, 396);
      }
    };
  }
  window.RP2 = { T: T, box: box, dot: dot, el: el, lg: lg, rg: rg, line: line, chrom: chrom, chromatid: chromatid, spread: spread, half: half, fly: fly, dna: dna, catmull: catmull, pairArt: pairArt, GC: GC, VIOLET: VIOLET, BLUE: BLUE, PINK: PINK, createFly: createFly, createCoil: createCoil, createPair: createPair };
})();
