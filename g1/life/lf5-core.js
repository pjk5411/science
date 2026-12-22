/* 생물의 구성과 다양성 5차시 「생물 분류와 종」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   LF5.createSort   : 생물 카드를 끌어 두 상자로 나누기 (사람 편의 기준 ↔ 생물 고유의 특징 기준)
   LF5.createMate   : 두 동물을 짝지어 자손이 태어나는지, 그 자손도 번식하는지 확인
   LF5.createLadder : 손잡이를 종 → 계로 올리면 같은 무리에 드는 생물이 늘어남
   과학 약속
   - 생물학적 종: 자연 상태에서 짝짓기하여 번식 능력이 있는 자손을 낳을 수 있는 무리
   - 말 × 당나귀 → 노새: 태어나지만 대부분 새끼를 낳지 못함 (지도서에 없는 예시)
   - 서식지·먹이·크기는 고유의 분류 기준으로 삼지 않음
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2, F = 'px Pretendard Variable, Pretendard, system-ui', YL = '#ffd60a';
  function rr(c, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function box(c, x, y, w, h, r, fill, line, lw) { rr(c, x, y, w, h, r); c.fillStyle = fill; c.fill(); if (line) { c.strokeStyle = line; c.lineWidth = lw || 3; c.stroke(); } }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + F; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function P(c, d, fill, line, lw) { var p = new Path2D(d); if (fill) { c.fillStyle = fill; c.fill(p); } if (line) { c.strokeStyle = line; c.lineWidth = lw || 2.5; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(p); } return p; }
  function eye(c, x, y, r) { dot(c, x, y, r, '#171310'); dot(c, x + r * .35, y - r * .35, r * .36, '#fff'); }

  /* ---------- 네발 동물 (옆모습, 오른쪽을 봄. 발바닥 y = 70, 전체 폭 약 220) ---------- */
  var Q = {
    jindo:   { c: '#d99a52', b: '#fbeed8', d: '#7a4a1e', leg: 50, fat: 1,    ear: 'prick', tail: 'curl', nose: 26 },
    pungsan: { c: '#f4f1ea', b: '#ffffff', d: '#8d877c', leg: 52, fat: 1.12, ear: 'prick', tail: 'curl', nose: 26 },
    puppy:   { c: '#ecd2a6', b: '#fff6e6', d: '#8a6a3c', leg: 34, fat: 1.12, ear: 'prick', tail: 'curl', nose: 16 },
    coyote:  { c: '#a8977c', b: '#e9e0cd', d: '#584a38', leg: 56, fat: .86,  ear: 'big',   tail: 'brush', nose: 36 },
    fox:     { c: '#e4762c', b: '#fff5e8', d: '#6d300c', leg: 40, fat: .86,  ear: 'big',   tail: 'fox',  nose: 30, sock: '#33221a' },
    cat:     { c: '#8f949d', b: '#eef0f3', d: '#3f434c', leg: 40, fat: .92,  ear: 'cat',   tail: 'long', nose: 7,  stripe: 1 },
    cat2:    { c: '#e8a04e', b: '#fdf0dc', d: '#8a4d17', leg: 40, fat: .92,  ear: 'cat',   tail: 'long', nose: 7,  stripe: 1 },
    horse:   { c: '#9a5a2e', b: '#b5744a', d: '#3b2112', leg: 76, fat: 1.04, ear: 'horse', tail: 'flow', nose: 40, hoof: 1, mane: 1 },
    whorse:  { c: '#e9e6df', b: '#ffffff', d: '#8c867c', leg: 76, fat: 1.04, ear: 'horse', tail: 'flow', nose: 40, hoof: 1, mane: 1 },
    donkey:  { c: '#8d8b88', b: '#e8e4dc', d: '#3d3a36', leg: 60, fat: 1.04, ear: 'long',  tail: 'tuft', nose: 34, hoof: 1, mane: 2 },
    mule:    { c: '#6f4a35', b: '#d8c4ae', d: '#2b1b12', leg: 70, fat: 1.04, ear: 'long',  tail: 'flow', nose: 38, hoof: 1, mane: 2 }
  };
  function quad(c, x, y, k, key, flip) {
    var q = Q[key], f = q.fat, L = q.leg, H = !!q.hoof, cat = q.ear === 'cat';
    c.save(); c.translate(x, y); c.scale(k * (flip ? -1 : 1), k); c.translate(0, 0);
    var gy = 70, by = gy - L - 8;      /* 배 아래선 */
    var top = by - 46 * f;             /* 등선 */
    c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(0, gy + 2, 84, 8, 0, 0, TAU); c.fill();
    function leg(px, hind, col, sock, far) {
      var w = H ? 8.5 : 10.5 * f, kx = px + (hind ? -10 : 3), ky = by + (gy - by) * .5, fx = px + (hind ? -3 : 2);
      var d = 'M' + (px - 17) + ' ' + (by - 22) + ' C' + (px - 19) + ' ' + by + ' ' + (kx - w) + ' ' + (ky - 12) + ' ' + (kx - w * .8) + ' ' + ky + ' C' + (kx - w * .7) + ' ' + (ky + 8) + ' ' + (fx - w * .7) + ' ' + (gy - 14) + ' ' + (fx - w * .8) + ' ' + (gy - 4) + ' L' + (fx + w * 1.15) + ' ' + (gy - 4) + ' C' + (fx + w * .5) + ' ' + (gy - 16) + ' ' + (kx + w * .7) + ' ' + (ky + 8) + ' ' + (kx + w * .8) + ' ' + ky + ' C' + (kx + w) + ' ' + (ky - 14) + ' ' + (px + 19) + ' ' + by + ' ' + (px + 16) + ' ' + (by - 22) + ' Z';
      P(c, d, col);
      if (sock) { c.save(); c.clip(new Path2D(d)); c.fillStyle = sock; c.fillRect(px - 30, gy - L * .48, 60, L); c.restore(); }
      if (far) { c.save(); c.clip(new Path2D(d)); c.fillStyle = 'rgba(30,18,8,.3)'; c.fillRect(px - 40, by - 30, 80, L + 50); c.restore(); }
      c.save(); c.beginPath(); c.rect(px - 40, by - (far ? 30 : 2), 80, L + 50); c.clip(); P(c, d, null, q.d, 2); c.restore();
      if (H) P(c, 'M' + (fx - w * .85) + ' ' + (gy - 8) + ' L' + (fx + w * 1.1) + ' ' + (gy - 8) + ' L' + (fx + w * 1.45) + ' ' + (gy + 1) + ' L' + (fx - w) + ' ' + (gy + 1) + ' Z', '#231b16');
      else { P(c, 'M' + (fx - w * .8) + ' ' + (gy - 6) + ' C' + (fx - w) + ' ' + (gy + 2) + ' ' + (fx + w * 1.9) + ' ' + (gy + 3) + ' ' + (fx + w * 1.7) + ' ' + (gy - 4) + ' C' + (fx + w * 1.5) + ' ' + (gy - 10) + ' ' + (fx + w * .5) + ' ' + (gy - 10) + ' ' + (fx - w * .8) + ' ' + (gy - 6) + ' Z', sock || col, q.d, 1.8); P(c, 'M' + (fx + w * .5) + ' ' + (gy - 2) + 'l0 4 M' + (fx + w * 1.1) + ' ' + (gy - 3) + 'l0 4', null, q.d, 1.3); }
    }
    var shade = function (col) { c.save(); c.globalAlpha = .28; c.fillStyle = '#000'; c.fill(col); c.restore(); };
    /* 먼 쪽 다리 */
    c.save(); c.filter = 'none'; leg(-36, true, q.c, q.sock, true); leg(56, false, q.c, q.sock, true); c.restore();
    /* 꼬리 */
    var tx = -68, ty = top + 14;
    if (q.tail === 'curl') P(c, 'M' + (tx + 8) + ' ' + (ty + 6) + ' C' + (tx - 34) + ' ' + (ty - 6) + ' ' + (tx - 30) + ' ' + (ty - 52) + ' ' + (tx + 4) + ' ' + (ty - 48) + ' C' + (tx + 24) + ' ' + (ty - 44) + ' ' + (tx + 22) + ' ' + (ty - 24) + ' ' + (tx + 8) + ' ' + (ty - 24) + ' C' + (tx + 12) + ' ' + (ty - 36) + ' ' + (tx - 8) + ' ' + (ty - 40) + ' ' + (tx - 10) + ' ' + (ty - 22) + ' C' + (tx - 11) + ' ' + (ty - 10) + ' ' + (tx + 4) + ' ' + (ty - 6) + ' ' + (tx + 22) + ' ' + (ty - 4) + ' Z', q.c, q.d);
    if (q.tail === 'brush' || q.tail === 'fox') { var tl = 'M' + (tx + 10) + ' ' + (ty - 6) + ' C' + (tx - 36) + ' ' + (ty - 4) + ' ' + (tx - 62) + ' ' + (ty + 30) + ' ' + (tx - 56) + ' ' + (ty + 58) + ' C' + (tx - 28) + ' ' + (ty + 60) + ' ' + (tx - 2) + ' ' + (ty + 36) + ' ' + (tx + 16) + ' ' + (ty + 18) + ' Z'; P(c, tl, q.c, q.d); c.save(); c.clip(new Path2D(tl)); dot(c, tx - 56, ty + 58, q.tail === 'fox' ? 24 : 15, q.tail === 'fox' ? '#fff7ec' : '#3a2f22'); c.restore(); }
    if (q.tail === 'long') { P(c, 'M' + (tx + 6) + ' ' + (ty + 6) + ' C' + (tx - 40) + ' ' + (ty + 6) + ' ' + (tx - 46) + ' ' + (ty - 44) + ' ' + (tx - 22) + ' ' + (ty - 66), null, q.d, 15); P(c, 'M' + (tx + 6) + ' ' + (ty + 6) + ' C' + (tx - 40) + ' ' + (ty + 6) + ' ' + (tx - 46) + ' ' + (ty - 44) + ' ' + (tx - 22) + ' ' + (ty - 66), null, q.c, 11); }
    if (q.tail === 'flow') P(c, 'M' + (tx + 8) + ' ' + (ty - 4) + ' C' + (tx - 30) + ' ' + (ty - 8) + ' ' + (tx - 36) + ' ' + (ty + 46) + ' ' + (tx - 30) + ' ' + (ty + 82) + ' C' + (tx - 16) + ' ' + (ty + 66) + ' ' + (tx - 12) + ' ' + (ty + 74) + ' ' + (tx - 8) + ' ' + (ty + 56) + ' C' + (tx - 10) + ' ' + (ty + 36) + ' ' + (tx - 4) + ' ' + (ty + 22) + ' ' + (tx + 14) + ' ' + (ty + 14) + ' Z', q.d);
    if (q.tail === 'tuft') { P(c, 'M' + (tx + 6) + ' ' + (ty + 2) + ' C' + (tx - 18) + ' ' + (ty + 8) + ' ' + (tx - 20) + ' ' + (ty + 30) + ' ' + (tx - 20) + ' ' + (ty + 50), null, q.c, 9); P(c, 'M' + (tx - 20) + ' ' + (ty + 40) + ' C' + (tx - 34) + ' ' + (ty + 62) + ' ' + (tx - 24) + ' ' + (ty + 78) + ' ' + (tx - 18) + ' ' + (ty + 80) + ' C' + (tx - 8) + ' ' + (ty + 68) + ' ' + (tx - 10) + ' ' + (ty + 52) + ' ' + (tx - 20) + ' ' + (ty + 40) + 'Z', q.d); }
    /* 머리 자리 */
    var hx = H ? 92 : 74, hy = H ? top - 46 : (cat ? top - 6 : top - 14);
    /* 몸통 + 목 */
    var body = 'M-68 ' + (top + 16) + ' C-64 ' + (top - 6) + ' -30 ' + (top - 2) + ' -4 ' + (top + 6) + ' C18 ' + (top + 9) + ' 32 ' + (top - 2) + ' 42 ' + (top - 4) + ' C' + (hx - 30) + ' ' + (top - 16) + ' ' + (hx - 26) + ' ' + (hy - 20) + ' ' + (hx - 6) + ' ' + (hy - 18) + ' L' + (hx + 16) + ' ' + (hy + 8) + ' C' + (hx + 4) + ' ' + (hy + 22) + ' ' + (hx - 2) + ' ' + (top + 30) + ' 76 ' + (top + 34) + ' C78 ' + (by - 2) + ' 56 ' + (by + 2) + ' 34 ' + (by - 2) + ' C10 ' + (by + 4) + ' -20 ' + (by - 12) + ' -38 ' + (by - 6) + ' C-64 ' + (by + 4) + ' -80 ' + (top + 30) + ' -68 ' + (top + 16) + ' Z';
    var bp = P(c, body, q.c, q.d);
    c.save(); c.clip(bp); c.fillStyle = q.b; c.beginPath(); c.ellipse(10, by + 8, 66, 17 * f, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(hx + 2, hy + 34, 17, 34, .5, 0, TAU); c.fill();
    if (q.stripe) { c.strokeStyle = q.d; c.lineWidth = 6; c.lineCap = 'round'; [-48, -28, -8, 12, 32].forEach(function (sx) { c.beginPath(); c.moveTo(sx, top - 6); c.quadraticCurveTo(sx + 8, top + 8, sx + 3, top + 22); c.stroke(); }); }
    c.restore();
    /* 갈기 */
    if (q.mane) { var m = q.mane === 1 ? 16 : 8, d = 'M38 ' + (top - 4); for (var i = 1; i <= 6; i++) { var u = i / 6, mx = 38 + (hx - 44) * u, my = top - 4 + (hy - 14 - top) * u; d += ' L' + (mx - m) + ' ' + (my - m * .5) + ' L' + mx + ' ' + (my - 4); } d += ' L' + (hx + 4) + ' ' + (hy - 20) + ' C' + (hx - 20) + ' ' + (hy - 4) + ' 58 ' + (top - 6) + ' 38 ' + (top + 2) + 'Z'; P(c, d, q.d); }
    /* 가까운 쪽 다리 */
    leg(-52, true, q.c, q.sock); leg(42, false, q.c, q.sock);
    /* 귀(뒤) · 머리 */
    var n = q.nose;
    function ear(ex, col) {
      var y0 = hy - 14, d;
      if (q.ear === 'prick') d = 'M' + (ex - 10) + ' ' + (y0 + 4) + ' C' + (ex - 8) + ' ' + (y0 - 16) + ' ' + (ex - 1) + ' ' + (y0 - 26) + ' ' + (ex + 3) + ' ' + (y0 - 26) + ' C' + (ex + 10) + ' ' + (y0 - 18) + ' ' + (ex + 13) + ' ' + (y0 - 6) + ' ' + (ex + 12) + ' ' + (y0 + 2) + 'Z';
      else if (q.ear === 'big') d = 'M' + (ex - 12) + ' ' + (y0 + 4) + ' C' + (ex - 14) + ' ' + (y0 - 22) + ' ' + (ex - 6) + ' ' + (y0 - 36) + ' ' + (ex - 2) + ' ' + (y0 - 38) + ' C' + (ex + 10) + ' ' + (y0 - 28) + ' ' + (ex + 16) + ' ' + (y0 - 10) + ' ' + (ex + 12) + ' ' + (y0 + 2) + 'Z';
      else if (q.ear === 'cat') d = 'M' + (ex - 12) + ' ' + (y0 + 4) + ' L' + (ex - 8) + ' ' + (y0 - 24) + ' C' + (ex + 2) + ' ' + (y0 - 18) + ' ' + (ex + 10) + ' ' + (y0 - 8) + ' ' + (ex + 13) + ' ' + (y0 + 2) + 'Z';
      else { var lh = q.ear === 'long' ? 52 : 28; d = 'M' + (ex - 8) + ' ' + (y0) + ' C' + (ex - 16) + ' ' + (y0 - lh * .5) + ' ' + (ex - 8) + ' ' + (y0 - lh * .9) + ' ' + (ex - 4) + ' ' + (y0 - lh) + ' C' + (ex + 6) + ' ' + (y0 - lh * .75) + ' ' + (ex + 11) + ' ' + (y0 - lh * .35) + ' ' + (ex + 7) + ' ' + (y0 + 2) + 'Z'; }
      P(c, d, col, q.d);
      c.save(); c.translate(ex, y0); c.scale(.55, .7); c.translate(-ex, -y0); P(c, d, '#dba59a'); c.restore();
    }
    ear(hx - 12, q.d);
    var hd;
    if (H) hd = 'M' + (hx - 20) + ' ' + (hy - 6) + ' C' + (hx - 16) + ' ' + (hy - 26) + ' ' + (hx + 14) + ' ' + (hy - 24) + ' ' + (hx + 22) + ' ' + (hy - 10) + ' C' + (hx + 34) + ' ' + (hy + 4) + ' ' + (hx + n + 2) + ' ' + (hy + 22) + ' ' + (hx + n + 4) + ' ' + (hy + 36) + ' C' + (hx + n + 4) + ' ' + (hy + 52) + ' ' + (hx + n - 18) + ' ' + (hy + 52) + ' ' + (hx + n - 24) + ' ' + (hy + 40) + ' C' + (hx + 4) + ' ' + (hy + 28) + ' ' + (hx - 24) + ' ' + (hy + 22) + ' ' + (hx - 20) + ' ' + (hy - 6) + 'Z';
    else hd = 'M' + (hx - 22) + ' ' + (hy + 2) + ' C' + (hx - 24) + ' ' + (hy - 26) + ' ' + (hx + 14) + ' ' + (hy - 30) + ' ' + (hx + 24) + ' ' + (hy - 8) + ' C' + (hx + 28) + ' ' + (hy - 2) + ' ' + (hx + 22 + n * .7) + ' ' + (hy - 1) + ' ' + (hx + 22 + n) + ' ' + (hy + 5) + ' C' + (hx + 26 + n) + ' ' + (hy + 14) + ' ' + (hx + 14 + n * .7) + ' ' + (hy + 20) + ' ' + (hx + 16) + ' ' + (hy + 20) + ' C' + (hx - 2) + ' ' + (hy + 30) + ' ' + (hx - 20) + ' ' + (hy + 22) + ' ' + (hx - 22) + ' ' + (hy + 2) + 'Z';
    var hp = P(c, hd, q.c, q.d);
    c.save(); c.clip(hp); c.fillStyle = q.b; c.beginPath(); if (H) c.ellipse(hx + n - 6, hy + 42, 17, 16, .5, 0, TAU); else c.ellipse(hx + 14 + n * .5, hy + 19, 18 + n * .5, 10, 0, 0, TAU); c.fill();
    if (q.stripe) { c.strokeStyle = q.d; c.lineWidth = 4; [-6, 3, 12].forEach(function (s) { c.beginPath(); c.moveTo(hx + s, hy - 24); c.lineTo(hx + s + 2, hy - 12); c.stroke(); }); }
    c.restore();
    ear(hx + 4, q.c);
    eye(c, hx + (H ? 8 : 10), hy - 6, H ? 4.2 : (cat ? 4.8 : 4));
    if (H) { c.fillStyle = '#2a1b14'; c.beginPath(); c.ellipse(hx + n - 3, hy + 35, 3.4, 4.6, -.6, 0, TAU); c.fill(); P(c, 'M' + (hx + n - 16) + ' ' + (hy + 46) + 'q10 1 16 -4', null, q.d, 2); }
    else { c.fillStyle = cat ? '#d9787f' : '#241a15'; c.beginPath(); c.ellipse(hx + 22 + n, hy + 6, cat ? 4 : 6, cat ? 3 : 5, 0, 0, TAU); c.fill(); P(c, 'M' + (hx + 22 + n) + ' ' + (hy + 11) + 'q-3 8 -16 5', null, q.d, 2); }
    if (cat) P(c, 'M' + (hx + 22) + ' ' + (hy + 10) + 'l28 -6 M' + (hx + 22) + ' ' + (hy + 13) + 'l29 2 M' + (hx + 20) + ' ' + (hy + 16) + 'l26 10', null, 'rgba(235,238,245,.85)', 1.4);
    c.restore();
  }

  /* ---------- 그 밖의 생물 (가운데가 (0,0), 폭 약 180) ---------- */
  var O = {
    orca: function (c) {
      P(c, 'M-112 -30 C-94 -26 -86 -8 -80 -4 C-86 4 -92 20 -112 24 C-106 6 -104 -10 -112 -30Z', '#141a22', '#05070a');
      var b = P(c, 'M-84 -5 C-50 -34 -10 -44 30 -40 C68 -36 96 -18 104 -2 C96 18 62 34 20 34 C-22 34 -58 16 -84 3Z', '#161d27', '#05070a');
      c.save(); c.clip(b); P(c, 'M104 2 C70 6 44 4 14 14 C-12 22 -30 8 -52 8 C-36 22 -20 40 20 40 C64 40 96 22 104 2Z', '#f4f6f8'); c.restore();
      P(c, 'M-12 -40 C-6 -62 -2 -78 6 -88 C10 -68 20 -52 32 -40Z', '#161d27', '#05070a');
      P(c, 'M28 20 C34 44 20 62 4 62 C2 46 10 30 18 22Z', '#161d27', '#05070a');
      c.fillStyle = '#f4f6f8'; c.beginPath(); c.ellipse(64, -18, 14, 7, .25, 0, TAU); c.fill(); eye(c, 76, -5, 3.6);
      P(c, 'M102 2 C90 8 80 10 68 9', null, '#5a6676', 2);
    },
    shark: function (c) {
      P(c, 'M-80 0 C-96 -14 -104 -34 -114 -48 C-90 -40 -78 -18 -70 -6 C-78 2 -90 16 -100 26 C-90 24 -78 12 -66 6Z', '#6f8597', '#34424f');
      var b = P(c, 'M-76 -4 C-40 -26 -4 -32 36 -28 C74 -22 100 -8 112 2 C92 14 60 26 20 26 C-18 26 -52 12 -76 4Z', '#738a9d', '#34424f');
      c.save(); c.clip(b); P(c, 'M112 4 C70 6 30 4 -10 8 C-40 10 -60 4 -76 2 L-70 40 L110 40Z', '#eef2f5'); c.restore();
      P(c, 'M-4 -29 C4 -46 10 -60 22 -68 C22 -52 26 -40 36 -28Z', '#738a9d', '#34424f');
      P(c, 'M24 18 C16 36 0 50 -16 52 C-8 38 0 24 6 18Z', '#667d90', '#34424f');
      P(c, 'M-48 -13 l8 -9 l5 10Z', '#738a9d', '#34424f');
      P(c, 'M46 -8 q-5 12 0 22 M55 -9 q-5 12 0 22 M64 -9 q-5 11 0 20', null, '#34424f', 2);
      eye(c, 86, -7, 3.8); P(c, 'M102 8 C90 16 78 15 70 11', null, '#34424f', 2.2);
    },
    octopus: function (c) {
      var col = '#d5604f', dk = '#8a2f25';
      [[-20, 18, -70, 20, -82, 62, -96, 48], [-12, 24, -46, 44, -44, 82, -62, 78], [-4, 28, -20, 56, -6, 82, -20, 90], [6, 28, 22, 54, 12, 80, 30, 88], [14, 24, 46, 40, 44, 80, 66, 74], [22, 16, 70, 20, 80, 62, 98, 46]].forEach(function (a) {
        var d = 'M' + a[0] + ' ' + a[1] + ' C' + a[2] + ' ' + a[3] + ' ' + a[4] + ' ' + a[5] + ' ' + a[6] + ' ' + a[7];
        P(c, d, null, dk, 17); P(c, d, null, col, 13);
        for (var i = 3; i < 9; i++) { var u = i / 10, v = 1 - u, x = v * v * v * a[0] + 3 * v * v * u * a[2] + 3 * v * u * u * a[4] + u * u * u * a[6], y = v * v * v * a[1] + 3 * v * v * u * a[3] + 3 * v * u * u * a[5] + u * u * u * a[7]; dot(c, x, y + 3, 2.6, '#f6c1b5'); }
      });
      P(c, 'M-34 20 C-58 -14 -46 -78 0 -80 C46 -78 58 -14 34 20 C18 36 -18 36 -34 20Z', col, dk);
      [[-18, 4], [18, 4]].forEach(function (p) { c.fillStyle = '#ffe9a8'; c.beginPath(); c.ellipse(p[0], p[1], 10, 8, 0, 0, TAU); c.fill(); c.fillStyle = '#171310'; c.fillRect(p[0] - 7, p[1] - 2, 14, 4); });
      dot(c, -16, -52, 5, 'rgba(255,255,255,.35)'); dot(c, 2, -62, 3, 'rgba(255,255,255,.35)');
    },
    whale: function (c) {
      P(c, 'M-72 0 C-84 -10 -86 -28 -108 -34 C-96 -16 -102 -4 -92 2 C-100 6 -100 18 -112 30 C-90 28 -82 14 -70 8Z', '#4a6b8a', '#22384c');
      var b = P(c, 'M-76 -2 C-40 -40 40 -56 82 -34 C108 -20 108 14 88 26 C50 46 -28 36 -76 8Z', '#527596', '#22384c');
      c.save(); c.clip(b); P(c, 'M110 6 C70 22 10 14 -60 10 L-60 60 L110 60Z', '#dbe6ee'); c.strokeStyle = 'rgba(60,90,115,.5)'; c.lineWidth = 2; for (var i = 0; i < 4; i++) { c.beginPath(); c.moveTo(100, 16 + i * 6); c.quadraticCurveTo(50, 26 + i * 7, -10, 18 + i * 5); c.stroke(); } c.restore();
      P(c, 'M28 20 C22 42 4 52 -14 50 C-4 38 8 24 14 18Z', '#4a6b8a', '#22384c'); eye(c, 70, -4, 4); P(c, 'M104 4 C86 12 70 12 58 8', null, '#22384c', 2.4);
    },
    hen: function (c) {
      P(c, 'M-12 46 l-4 26 M-16 72 l-10 6 M-16 72 l12 6 M14 46 l6 26 M20 72 l-8 6 M20 72 l13 6', null, '#d99316', 5);
      P(c, 'M-44 -6 C-70 -34 -80 -52 -78 -60 C-62 -50 -58 -46 -52 -40 C-56 -58 -52 -66 -46 -70 C-40 -48 -28 -36 -14 -24Z', '#b9652c', '#6b3411');
      P(c, 'M-48 -18 C-24 -18 2 -20 20 -34 C24 -52 30 -66 46 -66 C62 -66 68 -50 62 -36 C60 -26 64 -14 60 4 C52 40 24 52 -4 50 C-40 48 -62 14 -48 -18Z', '#d9863c', '#6b3411');
      P(c, 'M-26 0 C0 -10 32 -2 36 14 C20 34 -16 30 -26 0Z', '#b9652c', '#6b3411'); P(c, 'M-12 10 q20 2 40 6 M-8 18 q16 3 30 5', null, '#6b3411', 1.6);
      P(c, 'M36 -62 C32 -76 40 -80 44 -74 C45 -84 55 -84 55 -73 C62 -78 68 -70 61 -62Z', '#d9342b', '#8a1c16');
      P(c, 'M62 -52 L82 -46 L62 -39Z', '#f2b12c', '#a26f0b'); P(c, 'M58 -38 C66 -30 66 -20 59 -22 C54 -24 54 -34 58 -38Z', '#d9342b'); eye(c, 50, -52, 3.8);
    },
    hamster: function (c) {
      P(c, 'M-60 30 C-70 -16 -34 -44 4 -40 C26 -52 66 -40 70 -6 C76 26 56 48 30 48 L-30 48 C-48 48 -58 42 -60 30Z', '#dfa45c', '#8a5a26');
      P(c, 'M70 2 C68 30 52 46 30 47 L-22 47 C-6 30 8 30 20 14 C36 -2 56 2 70 2Z', '#fff4e2');
      [[18, -40], [50, -36]].forEach(function (p) { dot(c, p[0], p[1], 13, '#8a5a26'); dot(c, p[0], p[1], 10.5, '#dfa45c'); dot(c, p[0], p[1] + 1, 6, '#e9a7a0'); });
      eye(c, 38, -12, 5.5); eye(c, 62, -11, 4.6); c.fillStyle = '#d9787f'; c.beginPath(); c.ellipse(58, 2, 4.5, 3.5, 0, 0, TAU); c.fill(); P(c, 'M58 6 q-4 7 -9 3 M58 6 q3 6 8 3 M66 2 l20 -4 M66 6 l19 4 M46 3 l-18 -2', null, '#8a5a26', 1.6);
      [[-34, 50], [-8, 50], [32, 50], [50, 45]].forEach(function (p) { c.fillStyle = '#f0c3b0'; c.beginPath(); c.ellipse(p[0], p[1], 10, 5.5, 0, 0, TAU); c.fill(); c.strokeStyle = '#8a5a26'; c.lineWidth = 1.4; c.stroke(); });
    },
    lizard: function (c) {
      var leg = function (d) { P(c, d, null, '#3f6b2c', 11); P(c, d, null, '#6fa548', 7.5); };
      leg('M-18 8 C-26 28 -40 26 -44 40 M-44 40 l-10 2 M-44 40 l-4 10 M-44 40 l8 8'); leg('M34 6 C42 26 56 24 60 38 M60 38 l11 0 M60 38 l6 9 M60 38 l-6 9');
      leg('M-18 -6 C-30 -24 -42 -20 -46 -34 M-46 -34 l-10 -3 M-46 -34 l-2 -10 M-46 -34 l9 -6'); leg('M34 -8 C40 -28 56 -26 58 -40 M58 -40 l11 -2 M58 -40 l4 -10 M58 -40 l-8 -8');
      P(c, 'M-104 34 C-92 8 -62 -14 -30 -12 C0 -20 34 -18 50 -12 C62 -22 86 -20 100 -4 C104 0 104 2 100 4 C86 18 62 18 50 10 C30 18 0 18 -28 10 C-58 10 -82 16 -104 34Z', '#6fa548', '#3f6b2c');
      P(c, 'M-60 0 C-20 -6 30 -5 62 -4', null, '#d8e58a', 3); [[-20, 3], [4, -10], [26, 4], [-40, -4]].forEach(function (p) { dot(c, p[0], p[1], 3, '#3f6b2c'); });
      eye(c, 78, -10, 4.4); eye(c, 78, 8, 3); P(c, 'M100 1 l-18 1', null, '#3f6b2c', 1.6);
    },
    frog: function (c) {
      P(c, 'M-34 8 C-78 -6 -86 34 -56 40 L-84 52 M-56 40 L-78 64 M-56 40 L-58 62 M34 8 C78 -6 86 34 56 40 L84 52 M56 40 L78 64 M56 40 L58 62', null, '#2f6b2a', 12);
      P(c, 'M-34 8 C-78 -6 -86 34 -56 40 M34 8 C78 -6 86 34 56 40', null, '#59a83f', 8);
      P(c, 'M-48 8 C-54 -18 -40 -28 -34 -30 C-38 -52 -10 -54 -8 -34 C-2 -36 2 -36 8 -34 C10 -54 38 -52 34 -30 C40 -28 54 -18 48 8 C44 38 20 46 0 46 C-20 46 -44 38 -48 8Z', '#63b447', '#2f6b2a');
      P(c, 'M-28 24 C-20 4 20 4 28 24 C24 40 -24 40 -28 24Z', '#e3efb0');
      [-22, 22].forEach(function (x) { dot(c, x, -36, 9, '#ffe680'); c.fillStyle = '#171310'; c.beginPath(); c.ellipse(x, -36, 6, 4, 0, 0, TAU); c.fill(); });
      P(c, 'M-28 -8 C-10 4 10 4 28 -8', null, '#2f6b2a', 2.6); dot(c, -5, -20, 1.8, '#2f6b2a'); dot(c, 5, -20, 1.8, '#2f6b2a');
      P(c, 'M-22 30 L-30 52 l-9 4 M-30 52 l1 9 M22 30 L30 52 l9 4 M30 52 l-1 9', null, '#2f6b2a', 8);
    },
    butterfly: function (c) {
      [-1, 1].forEach(function (s) { c.save(); c.scale(s, 1);
        var u = P(c, 'M4 -12 C22 -58 68 -68 80 -52 C90 -34 68 -4 6 2Z', '#f2952f', '#2a1a10', 6);
        P(c, 'M6 4 C44 2 68 22 58 44 C46 62 18 48 4 14Z', '#f7b443', '#2a1a10', 6);
        P(c, 'M6 -8 L58 -52 M6 -6 L70 -30 M6 -4 L50 -12 M6 8 L48 36 M6 10 L28 44', null, '#2a1a10', 2.4);
        [[72, -54], [78, -42], [58, -62], [56, 46], [62, 34]].forEach(function (p) { dot(c, p[0], p[1], 2.6, '#fff'); });
        c.restore(); });
      c.fillStyle = '#2a1a10'; c.beginPath(); c.ellipse(0, 8, 6, 30, 0, 0, TAU); c.fill(); dot(c, 0, -24, 8, '#2a1a10'); P(c, 'M-3 -30 C-8 -48 -18 -54 -24 -56 M3 -30 C8 -48 18 -54 24 -56', null, '#2a1a10', 2.4); dot(c, -24, -56, 3.4, '#2a1a10'); dot(c, 24, -56, 3.4, '#2a1a10');
    }
  };
  /* 어떤 생물이든 (x,y)가 몸 가운데, k 배율 */
  function animal(c, key, x, y, k, flip) {
    if (Q[key]) { quad(c, x - (flip ? -8 : 8) * k, y - (Q[key].hoof ? -2 : 8) * k, k * (Q[key].hoof ? .86 : .94), key, flip); return; }
    c.save(); c.translate(x, y); c.scale(k * (flip ? -1 : 1), k); O[key](c); c.restore();
  }
  var NM = { jindo: '진돗개', pungsan: '풍산개', puppy: '강아지', coyote: '코요테', fox: '여우', cat: '고양이', cat2: '고양이', horse: '말', whorse: '말', donkey: '당나귀', mule: '노새', orca: '범고래', shark: '상어', octopus: '문어', whale: '고래', hen: '닭', hamster: '햄스터', lizard: '도마뱀', frog: '개구리', butterfly: '나비' };

  function base(obj, logs) { obj.take = function () { var o = logs.slice(); logs.length = 0; return o; }; obj.step = obj.step || function () {}; return obj; }

  /* ================= 실험 1 · 두 상자로 나누기 ================= */
  function createSort() {
    var KIND = ['hamster', 'hen', 'lizard', 'frog', 'whale', 'butterfly'], EGG = { hamster: 1, hen: 0, lizard: 0, frog: 0, whale: 1, butterfly: 0 };
    var CR = [{ q: '집에서 키울 수 있을까?', a: '키울 수 있다', b: '키우기 어렵다' }, { q: '알을 낳을까, 새끼를 낳을까?', a: '알을 낳는다', b: '새끼를 낳는다' }];
    var S, logs = [], done = {};
    function home(i) { return [100 + i * 184, 634]; }
    function fresh(m) { S = { m: m, t: 0, card: KIND.map(function (k, i) { var h = home(i); return { k: k, x: h[0], y: h[1], in: -1 }; }), drag: null, note: '' }; }
    fresh(0);
    var BOX = [[14, 96, 540, 430], [566, 96, 540, 430]], TAB = [[14, 12, 540, 70], [566, 12, 540, 70]];
    function slot(b, n) { return [BOX[b][0] + 95 + (n % 3) * 175, BOX[b][1] + 130 + Math.floor(n / 3) * 190]; }
    function layout() { [0, 1].forEach(function (b) { var n = 0; S.card.forEach(function (d) { if (d.in === b && d !== S.drag) { var p = slot(b, n++); d.x = p[0]; d.y = p[1]; } }); }); S.card.forEach(function (d, i) { if (d.in < 0 && d !== S.drag) { var h = home(i); d.x = h[0]; d.y = h[1]; } }); }
    function judge() {
      if (S.card.some(function (d) { return d.in < 0; })) return;
      if (S.m === 0) {
        var yes = [], no = []; S.card.forEach(function (d) { (d.in ? no : yes).push(NM[d.k]); });
        done[0] = 1; logs.push('<b>집에서 키우기</b> · 있다: ' + (yes.join(', ') || '없음') + ' / 어렵다: ' + (no.join(', ') || '없음') + ' — 친구와 비교해 봐요');
        S.note = '사람마다 생각이 달라 나눈 결과가 달라질 수 있어요';
      } else {
        var bad = S.card.filter(function (d) { return d.in !== EGG[d.k]; });
        if (bad.length) { bad.forEach(function (d) { d.in = -1; }); S.note = '다시 놓아 봐요. 새끼를 낳아 젖을 먹이는 동물은 누구일까요?'; layout(); }
        else { done[1] = 1; logs.push('<b>알·새끼</b> · 알: 닭, 도마뱀, 개구리, 나비 / 새끼: 햄스터, 고래'); S.note = '누가 나눠도 같은 결과가 나와요'; }
      }
    }
    function down(x, y) {
      for (var t = 0; t < 2; t++) { var b = TAB[t]; if (x > b[0] && x < b[0] + b[2] && y > b[1] && y < b[1] + b[3]) { if (S.m !== t) fresh(t); return false; } }
      for (var i = S.card.length - 1; i >= 0; i--) { var d = S.card[i]; if (Math.abs(x - d.x) < 88 && Math.abs(y - d.y) < 90) { S.drag = d; S.ox = x - d.x; S.oy = y - d.y; S.note = ''; return true; } } return false;
    }
    function move(x, y) { if (S.drag) { S.drag.x = cl(x - S.ox, 80, 1040); S.drag.y = cl(y - S.oy, 100, 690); } }
    function up() { var d = S.drag; if (!d) return; S.drag = null; d.in = -1; BOX.forEach(function (b, i) { if (d.x > b[0] && d.x < b[0] + b[2] && d.y > b[1] && d.y < b[1] + b[3]) d.in = i; }); layout(); judge(); }
    function card(c, d) { box(c, d.x - 84, d.y - 86, 168, 172, 16, '#f4efe4', d === S.drag ? YL : '#b9ad96', d === S.drag ? 6 : 2); animal(c, d.k, d.x, d.y - 18, .66); txt(c, NM[d.k], d.x, d.y + 70, '#2a241b', 24, 'center', 900); }
    function draw(c) {
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, 1120, 760);
      TAB.forEach(function (b, i) { box(c, b[0], b[1], b[2], b[3], 16, S.m === i ? '#0A84FF' : '#2c2c2e', S.m === i ? null : '#58585c', 2); txt(c, (i ? '기준 2 · ' : '기준 1 · ') + (i ? '알 / 새끼' : '집에서 키우기'), b[0] + 270, b[1] + 46, S.m === i ? '#fff' : '#c7c7cc', 27, 'center', 900); });
      BOX.forEach(function (b, i) { box(c, b[0], b[1], b[2], b[3], 18, i ? '#1d2c26' : '#1b2739', i ? '#5fae7e' : '#5b93d6', 3); txt(c, i ? CR[S.m].b : CR[S.m].a, b[0] + 270, b[1] + 36, i ? '#8fe3ae' : '#9fd3ff', 26, 'center', 900); });
      if (S.note) { box(c, 14, 540, 1092, 188, 16, 'rgba(255,255,255,.07)'); }
      var left = S.card.some(function (d) { return d.in < 0; });
      if (S.note && !left) txt(c, S.note, 560, 648, YL, 28, 'center', 900);
      else if (S.note) txt(c, S.note, 560, 752, YL, 22, 'center', 800);
      else if (S.card.every(function (d) { return d.in < 0; })) txt(c, CR[S.m].q + '  카드를 끌어 상자에 넣어요', 560, 752, '#fff', 22, 'center', 800);
      S.card.forEach(function (d) { if (d !== S.drag) card(c, d); }); if (S.drag) card(c, S.drag);
    }
    return base({ draw: draw, down: down, move: move, up: up, reset: function () { fresh(S.m); }, info: function () { return { n: (done[0] || 0) + (done[1] || 0) }; } }, logs);
  }

  /* ================= 실험 2 · 짝짓기와 자손 ================= */
  var PAIRS = [
    { a: 'jindo', b: 'pungsan', kid: 'puppy', next: true, nm: '진돗개 × 풍산개' },
    { a: 'horse', b: 'donkey', kid: 'mule', next: false, nm: '말 × 당나귀' },
    { a: 'jindo', b: 'cat2', kid: null, next: false, nm: '개 × 고양이' }
  ];
  function createMate() {
    var S, logs = [], done = {};
    function fresh(i) { S = { i: i, t: 0, stage: 0, mx: 190, my: 235, kx: 560, ky: 300, drag: 0, born: 0 }; }
    fresh(0);
    var TAB = [0, 1, 2].map(function (i) { return [14 + i * 366, 12, 360, 70]; }), GROW = [700, 440, 406, 300];
    function down(x, y) {
      for (var t = 0; t < 3; t++) { var b = TAB[t]; if (x > b[0] && x < b[0] + b[2] && y > b[1] && y < b[1] + b[3]) { if (S.i !== t) fresh(t); return false; } }
      if (S.stage === 0 && Math.hypot(x - S.mx, y - S.my) < 150) { S.drag = 1; S.ox = x - S.mx; S.oy = y - S.my; return true; }
      if (S.stage === 1 && PAIRS[S.i].kid && Math.hypot(x - S.kx, y - S.ky) < 120) { S.drag = 2; S.ox = x - S.kx; S.oy = y - S.ky; return true; }
      return false;
    }
    function move(x, y) { if (S.drag === 1) { S.mx = cl(x - S.ox, 130, 990); S.my = cl(y - S.oy, 210, 460); } else if (S.drag === 2) { S.kx = cl(x - S.ox, 90, 1030); S.ky = cl(y - S.oy, 170, 650); } }
    function up() {
      var p = PAIRS[S.i], d = S.drag; S.drag = 0;
      if (d === 1) { if (Math.hypot(S.mx - 920, S.my - 235) < 260) { S.stage = 1; S.born = S.t; S.mx = 560; S.my = 160; if (!p.kid) { done[S.i] = 1; logs.push('<b>' + p.nm + '</b> · 자손이 태어나지 않아요'); } } else { S.mx = 190; S.my = 235; } }
      if (d === 2) { if (S.kx > GROW[0] - 40 && S.ky > GROW[1] - 40) { S.stage = 2; done[S.i] = 1; logs.push('<b>' + p.nm + '</b> · 자손 ' + (p.next ? '태어남 → 자손도 새끼를 낳아요' : '(노새) 태어남 → 노새는 대부분 새끼를 낳지 못해요')); } else { S.kx = 560; S.ky = 300 + 30; } }
    }
    function draw(c) {
      var p = PAIRS[S.i];
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, 1120, 760);
      TAB.forEach(function (b, i) { box(c, b[0], b[1], b[2], b[3], 16, S.i === i ? '#0A84FF' : '#2c2c2e', S.i === i ? null : '#58585c', 2); txt(c, PAIRS[i].nm, b[0] + 180, b[1] + 46, S.i === i ? '#fff' : '#c7c7cc', 27, 'center', 900); });
      box(c, 14, 96, 1092, 650, 18, '#1c2a22');
      if (S.stage === 0) {
        c.setLineDash([12, 10]); box(c, 760, 112, 320, 240, 18, 'rgba(255,214,10,.07)', YL, 3); c.setLineDash([]);
        animal(c, p.b, 920, 235, 1.05, true); txt(c, NM[p.b], 920, 390, '#fff', 28, 'center', 900);
        animal(c, p.a, S.mx, S.my, 1.05); txt(c, NM[p.a], S.mx, S.my + 155, '#fff', 28, 'center', 900);
        txt(c, NM[p.a] + '를 끌어 ' + NM[p.b] + ' 곁으로 데려가요', 560, 640, YL, 28, 'center', 900);
      } else {
        animal(c, p.a, 250, 228, .95); animal(c, p.b, 870, 228, .95, true); txt(c, NM[p.a], 250, 350, '#fff', 25, 'center', 900); txt(c, NM[p.b], 870, 350, '#fff', 25, 'center', 900);
        if (!p.kid) { txt(c, '자손이 태어나지 않아요', 560, 520, '#ffb4a8', 40, 'center', 900); return; }
        var kn = S.i === 1 ? '노새' : '자손';
        box(c, GROW[0], GROW[1], GROW[2] - 10, GROW[3], 18, S.stage === 2 ? '#14202c' : 'rgba(255,255,255,.05)', '#64aaff', 3);
        txt(c, '다 자란 뒤 짝짓기', GROW[0] + 198, GROW[1] + 40, '#9fd3ff', 25, 'center', 900);
        if (S.stage === 1) {
          var u = cl((S.t - S.born) * 1.6, 0, 1); animal(c, p.kid, S.kx, S.ky, .8 * u + .05);
          txt(c, kn + '이 태어났어요', S.kx, S.ky + 112, '#fff', 25, 'center', 900);
          if (S.drag !== 2) { txt(c, kn + '을 끌어', 330, 620, YL, 28, 'center', 900); txt(c, '오른쪽 파란 칸에 놓아요 →', 330, 668, YL, 28, 'center', 900); }
        } else {
          animal(c, p.kid, 800, 600, .72); if (p.next) animal(c, p.kid, 1000, 600, .72, true); else animal(c, S.i === 1 ? 'mule' : p.kid, 1000, 600, .72, true);
          txt(c, p.next ? '새끼를 낳을 수 있어요' : '대부분 새끼를 낳지 못해요', GROW[0] + 198, GROW[1] + 268, p.next ? '#7cf29a' : '#ffb4a8', 27, 'center', 900);
          if (p.next) { var v = 1 + .03 * Math.sin(S.t * 5); animal(c, p.kid, 330, 570, .9 * v); txt(c, '그 자손의 자손', 330, 690, '#fff', 26, 'center', 900); }
          else txt(c, '여기에서 대가 끊겨요', 330, 620, '#ffb4a8', 32, 'center', 900);
        }
      }
    }
    return base({ step: function (dt) { S.t += dt; }, draw: draw, down: down, move: move, up: up, reset: function () { fresh(S.i); }, info: function () { return { n: Object.keys(done).length }; } }, logs);
  }

  /* ================= 실험 3 · 분류 단계 사다리 ================= */
  var LV = [['종', '개'], ['속', '개속'], ['과', '개과'], ['목', '식육목'], ['강', '포유동물강'], ['문', '척삭동물문'], ['계', '동물계']];
  var MEM = ['jindo', 'coyote', 'fox', 'cat2', 'orca', 'shark', 'octopus'];
  var POS = [[440, 180], [700, 180], [960, 180], [440, 420], [700, 420], [960, 420], [700, 640]];
  function createLadder() {
    var S, logs = [], seen = {};
    function fresh() { S = { lv: 0, drag: 0, t: 0, y: ry(0), hold: 0 }; }
    function ry(i) { return 660 - i * 96; }
    fresh();
    function down(x, y) { if (x < 270 && Math.abs(y - S.y) < 70) { S.drag = 1; return true; } if (x < 270) { S.drag = 1; move(x, y); return true; } return false; }
    function move(x, y) { if (!S.drag) return; S.y = cl(y, ry(6), ry(0)); var l = Math.round((660 - S.y) / 96); if (l !== S.lv) { S.lv = l; S.hold = 0; note(); } }
    function up() { if (!S.drag) return; S.drag = 0; S.y = ry(S.lv); note(); }
    function note() { if (!seen[S.lv]) { seen[S.lv] = 1; logs.push('<b>' + LV[S.lv][0] + ' · ' + LV[S.lv][1] + '</b> — ' + MEM.slice(0, S.lv + 1).map(function (k, i) { return i ? NM[k] : '개'; }).join(', ')); } }
    function draw(c) {
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, 1120, 760);
      box(c, 14, 14, 270, 732, 18, '#17222f');
      c.strokeStyle = '#58687c'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(56, ry(0)); c.lineTo(56, ry(6)); c.stroke();
      c.strokeStyle = YL; c.beginPath(); c.moveTo(56, ry(0)); c.lineTo(56, S.y); c.stroke();
      LV.forEach(function (v, i) { var on = i === S.lv; dot(c, 56, ry(i), 9, i <= S.lv ? YL : '#58687c'); txt(c, v[0], 110, ry(i) + 11, on ? YL : '#fff', 32, 'left', 900); txt(c, v[1], 158, ry(i) + 9, on ? '#ffe27a' : '#8f9db0', 19, 'left', 700); });
      dot(c, 56, S.y, 30, YL); P(c, 'M46 ' + (S.y - 5) + 'l10 -11 l10 11 M46 ' + (S.y + 5) + 'l10 11 l10 -11', null, '#241a05', 5);
      var n = S.lv + 1;
      MEM.forEach(function (k, i) { var p = POS[i], on = i < n; c.save(); c.globalAlpha = on ? 1 : .22; box(c, p[0] - 124, p[1] - 108, 248, 216, 18, on ? '#f4efe4' : '#3a4354', on ? '#e0b93a' : '#56627a', on ? 5 : 2); animal(c, k, p[0], p[1] - 16, .84); txt(c, i ? NM[k] : '개', p[0], p[1] + 90, on ? '#2a241b' : '#dbe3f0', 26, 'center', 900); c.restore(); });
      box(c, 312, 548, 246, 190, 16, 'rgba(255,214,10,.12)', YL, 2); txt(c, LV[S.lv][0] + ': ' + LV[S.lv][1], 435, 604, YL, 27, 'center', 900); txt(c, '같은 무리', 435, 660, '#fff', 23, 'center', 800); txt(c, n + '가지', 435, 712, '#fff', 36, 'center', 900);
      if (S.lv === 0 && !S.drag) { txt(c, '노란 손잡이를', 976, 620, YL, 24, 'center', 900); txt(c, '위로 끌어요', 976, 662, YL, 24, 'center', 900); }
    }
    return base({ step: function (dt) { S.t += dt; }, draw: draw, down: down, move: move, up: up, reset: fresh, info: function () { return { n: Object.keys(seen).length }; } }, logs);
  }

  window.LF5 = { createSort: createSort, createMate: createMate, createLadder: createLadder, animal: animal, NM: NM };
})();
