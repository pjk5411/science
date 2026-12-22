/* 생물의 구성과 다양성 1차시 「세포 관찰」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   LF1.createSlide : 표본 만들기 — 면봉으로 볼 안쪽을 살살 문질러 받침 유리에 묻히기 / 핀셋으로 양파 안쪽 표피를 벗겨 펴기 → 염색액 → 덮개 유리(기울여 천천히) → 거름종이.
                     덮개 유리를 내리는 빠르기에 따라 기포가 생김.
   LF1.createScope : 현미경 관찰 — 표본 4장(입안·양파 × 염색 전·후)을 재물대에 놓고, 받침 유리를 끌고, 대물렌즈(4×·10×·40×)와 초점 나사를 돌림. 사진 찍기로 기록에 쌓음.
   LF1.createPeel  : 왜 낱개로 보일까 — 면봉에는 떨어진 세포만 묻고, 양파 표피는 한 겹이 통째로 벗겨짐. 옮긴 세포의 수와 모양은 그대로.
   과학 약속
   - 길이 단위는 µm. 입안 상피세포 지름 약 60~75, 핵 약 10. 양파 표피세포 길이 약 200~380 · 폭 약 66, 핵 약 20×15.
     보이는 범위의 지름 = 18 mm ÷ 대물렌즈 배율(4× 4.5 mm · 10× 1.8 mm · 40× 0.45 mm), 접안렌즈 10×. 배율이 바뀌어도 세포의 실제 크기·수·자리는 그대로.
   - 상은 위아래·좌우가 뒤집혀 보임(일반 광학 현미경): 받침 유리를 오른쪽으로 밀면 상은 왼쪽으로 움직임.
   - 배율이 높을수록 초점이 맞는 범위가 좁고 시야가 어두움. 핵은 염색 전에는 거의 투명함. 염색액: 메틸렌 블루(푸른색)·아세트산 카민(붉은색).
   - 볼 안쪽 표면의 세포도 촘촘히 붙어 있음. 낱개로 보이는 것은 면봉에 묻은 세포만 보기 때문.
   - 양파에서 세포막은 세포벽에 붙어 있어 따로 구분해 그리지 않음(「세포의 경계」). 엽록체·마이토콘드리아·세포벽의 기능은 2차시.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2, F = 'px Pretendard Variable, Pretendard, system-ui';
  function rr(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + F; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function fit(c, s, x, y, mw, col, px, al, wt) { var p = px || 20; c.font = (wt || 700) + ' ' + p + F; while (p > 11 && c.measureText(s).width > mw) { p--; c.font = (wt || 700) + ' ' + p + F; } txt(c, s, x, y, col, p, al, wt); }
  function pill(c, s, x, y, col, px, bg) { px = px || 19; c.font = '800 ' + px + F; var w = c.measureText(s).width + 30; c.fillStyle = bg || 'rgba(10,14,22,.9)'; rr(c, x - w / 2, y - px * 1.25, w, px * 1.9, 12); c.fill(); txt(c, s, x, y, col, px, 'center', 800); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function hs(i) { var s = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); }
  function hs2(a, b) { return hs(a * 157.31 + b * 311.7 + .37); }
  function inb(x, y, b) { return x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h; }

  /* ---------- 세포 그림 ---------- */
  /* 모서리가 둥근 다각형 길 */
  function rpoly(c, P, k) { var n = P.length; c.beginPath(); for (var i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n], z = P[(i + n - 1) % n], q = k == null ? .28 : k; var x0 = a[0] + (z[0] - a[0]) * q, y0 = a[1] + (z[1] - a[1]) * q, x1 = a[0] + (b[0] - a[0]) * q, y1 = a[1] + (b[1] - a[1]) * q; i ? c.lineTo(x0, y0) : c.moveTo(x0, y0); c.quadraticCurveTo(a[0], a[1], x1, y1); } c.closePath(); }
  /* 입안 상피세포 하나: 납작하고 모양이 제각각, 가장자리가 접힌 곳도 있음. r µm(그림은 s 배) */
  function cheekPts(seed, r) { var n = 6 + Math.floor(hs(seed) * 3), P = [], off = hs(seed + .5) * TAU; for (var i = 0; i < n; i++) { var a = off + (i + (hs(seed * 3 + i) - .5) * .55) / n * TAU, q = r * (.8 + .36 * hs(seed * 7 + i * 1.7)); P.push([Math.cos(a) * q, Math.sin(a) * q * (.82 + .18 * hs(seed + 9))]); } return P; }
  function cheekCell(c, x, y, r, seed, st, o) {
    o = o || {}; var P = o.pts || cheekPts(seed, r), big = r > 13; c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot);
    rpoly(c, P); if (big && st) { var g = c.createRadialGradient(0, 0, r * .1, 0, 0, r * 1.1); g.addColorStop(0, 'rgba(116,158,226,.62)'); g.addColorStop(.75, 'rgba(140,178,234,.46)'); g.addColorStop(1, 'rgba(104,146,216,.6)'); c.fillStyle = g; } else c.fillStyle = st ? 'rgba(128,168,230,.55)' : 'rgba(255,255,255,.28)';
    c.fill(); c.strokeStyle = st ? 'rgba(62,98,176,.85)' : 'rgba(120,124,130,.55)'; c.lineWidth = Math.max(.6, r * .035); c.stroke();
    if (big) { c.save(); rpoly(c, P); c.clip();
      for (var i = 0; i < 16; i++) { var a = hs(seed * 11 + i) * TAU, d = Math.sqrt(hs(seed * 13 + i)) * r * .85; c.fillStyle = st ? 'rgba(52,86,168,.32)' : 'rgba(110,114,120,.2)'; c.beginPath(); c.arc(Math.cos(a) * d, Math.sin(a) * d, r * (.012 + .016 * hs(i + seed)), 0, TAU); c.fill(); }
      c.strokeStyle = st ? 'rgba(74,110,186,.38)' : 'rgba(120,124,130,.25)'; c.lineWidth = Math.max(.5, r * .022); for (i = 0; i < 2; i++) { var b = hs(seed * 17 + i) * TAU; c.beginPath(); c.moveTo(Math.cos(b) * r, Math.sin(b) * r); c.quadraticCurveTo(Math.cos(b + .5) * r * .7, Math.sin(b + .5) * r * .7, Math.cos(b + .95) * r, Math.sin(b + .95) * r); c.stroke(); }
      c.restore(); }
    var nx = (hs(seed * 19) - .5) * r * .4, ny = (hs(seed * 23) - .5) * r * .34, nr = Math.max(.9, r * .15);
    nucleus(c, nx, ny, nr * 1.08, nr * .94, hs(seed) * 3, st ? '#2546a6' : null, big); c.restore(); return [x + nx, y + ny, nr];
  }
  function nucleus(c, x, y, a, b, rot, col, big) {
    c.save(); c.translate(x, y); c.rotate(rot || 0); c.beginPath(); c.ellipse(0, 0, a, b, 0, 0, TAU);
    if (col) { c.fillStyle = col; c.globalAlpha = .9; c.fill(); c.globalAlpha = 1; if (big) { c.fillStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.ellipse(-a * .3, -b * .32, a * .34, b * .26, 0, 0, TAU); c.fill(); } }
    else { c.fillStyle = 'rgba(140,144,150,.12)'; c.fill(); c.strokeStyle = 'rgba(130,134,140,.22)'; c.lineWidth = .7; c.stroke(); } c.restore();
  }
  /* 양파 표피: 세계 좌표(µm)에서 줄 i 의 위 경계, 줄 안 세포의 끝 */
  var RW = 66;
  function yb(i, x) { return i * RW + (hs(i * 1.31) - .5) * 14 + 5 * Math.sin(x / 260 + i * 1.7) + 3 * Math.sin(x / 97 + i * 2.9); }
  function xe(i, j) { return j * 290 + hs(i * 2.17) * 290 + (hs2(i, j) - .5) * 110; }
  function sl(i, j) { return (hs2(i + 40, j) - .5) * 60; }
  /* x0..x1, y0..y1 (µm) 안의 양파 세포를 그림. 좌표계는 이미 µm → 화면으로 맞춰져 있어야 함. px = 화면 px/µm */
  function onion(c, x0, y0, x1, y1, px, st, o) {
    o = o || {}; var i0 = Math.floor(y0 / RW) - 1, i1 = Math.ceil(y1 / RW) + 1, big = px > .22, step = px > .6 ? 24 : 70;
    for (var i = i0; i <= i1; i++) { var j0 = Math.floor((x0 - hs(i * 2.17) * 290) / 290) - 1, j1 = Math.ceil((x1 - hs(i * 2.17) * 290) / 290) + 1;
      for (var j = j0; j <= j1; j++) { var a = xe(i, j), b = xe(i, j + 1), sa = sl(i, j), sb = sl(i, j + 1), x;
        c.beginPath(); c.moveTo(a, yb(i, a)); for (x = a + step; x < b; x += step) c.lineTo(x, yb(i, x)); c.lineTo(b, yb(i, b)); c.lineTo(b + sb, yb(i + 1, b + sb)); for (x = b + sb - step; x > a + sa; x -= step) c.lineTo(x, yb(i + 1, x)); c.lineTo(a + sa, yb(i + 1, a + sa)); c.closePath();
        c.fillStyle = st ? 'rgba(236,150,160,' + (.2 + .1 * hs2(i, j + 7)) + ')' : 'rgba(255,255,255,' + (.16 + .1 * hs2(i, j + 7)) + ')'; c.fill();
        c.lineJoin = 'round';
        if (big) { c.strokeStyle = st ? 'rgba(150,66,82,.8)' : 'rgba(112,120,112,.62)'; c.lineWidth = 4.6; c.stroke(); c.strokeStyle = st ? 'rgba(250,214,214,.95)' : 'rgba(238,242,230,.95)'; c.lineWidth = 1.9; c.stroke(); }
        else { c.strokeStyle = st ? 'rgba(150,66,82,.75)' : 'rgba(112,120,112,.5)'; c.lineWidth = Math.max(3.6, .75 / px); c.stroke(); }
        var fx = .2 + .6 * hs2(i + 11, j), fy = hs2(i + 23, j) < .5 ? .3 : .68, nx = a + (sa * fy) + (b - a) * fx, ny = yb(i, nx) + RW * fy;
        nucleus(c, nx, ny, Math.max(10, 1.1 / px), Math.max(7.6, .9 / px), (hs2(i, j + 3) - .5) * .5, st ? '#ad2338' : null, px > .6);
        if (st && px > .6) { c.fillStyle = 'rgba(150,40,60,.35)'; for (var k = 0; k < 7; k++) { c.beginPath(); c.arc(a + 14 + hs2(i * 3 + k, j) * (b - a - 28), yb(i, nx) + 8 + hs2(i * 5 + k, j) * (RW - 18), 1 + hs(k + i) * .8, 0, TAU); c.fill(); } } } }
  }
  /* 흩어진 입안 세포: 140 µm 칸마다 있을 수도 없을 수도, 몇 개는 겹쳐 있음 */
  function cheeks(c, x0, y0, x1, y1, px, st) {
    var G = 140, i0 = Math.floor(x0 / G) - 1, i1 = Math.ceil(x1 / G) + 1, j0 = Math.floor(y0 / G) - 1, j1 = Math.ceil(y1 / G) + 1;
    for (var j = j0; j <= j1; j++) for (var i = i0; i <= i1; i++) { var h = hs2(i, j), cl2 = .42 + .24 * Math.sin(i * .7 + 1) * Math.cos(j * .6); if (h > cl2 && !(i === 0 && j === 0)) continue;
      var x = i * G + (hs2(i + 5, j) - .5) * 70, y = j * G + (hs2(i, j + 5) - .5) * 70; cheekCell(c, x, y, 30 + 8 * hs2(i + 9, j), Math.abs(i * 31 + j * 17) + 3 + h, st);
      if (hs2(i + 2, j + 3) < .22) cheekCell(c, x + 46, y + 20, 31, Math.abs(i * 7 + j * 13) + 60 + h, st); }
  }
  /* 기포: 가장자리가 검고 굵으며 안이 밝고 매끈함 */
  function airbub(c, x, y, r) { var g = c.createRadialGradient(x, y, r * .2, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.72, 'rgba(238,240,240,.8)'); g.addColorStop(.84, 'rgba(60,62,66,.95)'); g.addColorStop(.95, 'rgba(24,25,28,.95)'); g.addColorStop(1, 'rgba(90,92,96,.7)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  /* 아메바: 위족을 내밀며 모양이 바뀜. 세포 하나 */
  function amoeba(c, x, y, r, t, st) {
    var N = 44, P = []; for (var i = 0; i < N; i++) { var a = i / N * TAU, q = r * (.68 + .2 * Math.sin(3 * a + t * .5) + .15 * Math.sin(5 * a - t * .33 + 1) + .09 * Math.sin(2 * a + t * .21)); P.push([x + Math.cos(a) * q * 1.12, y + Math.sin(a) * q * .92]); }
    function path() { c.beginPath(); for (var i = 0; i < N; i++) { var p = P[i], n = P[(i + 1) % N], mx = (p[0] + n[0]) / 2, my = (p[1] + n[1]) / 2; i ? c.quadraticCurveTo(p[0], p[1], mx, my) : c.moveTo((P[N - 1][0] + p[0]) / 2, (P[N - 1][1] + p[1]) / 2) || c.quadraticCurveTo(p[0], p[1], mx, my); } c.closePath(); }
    path(); var g = c.createRadialGradient(x, y, r * .1, x, y, r * 1.1); g.addColorStop(0, 'rgba(176,196,170,.95)'); g.addColorStop(.7, 'rgba(196,212,192,.85)'); g.addColorStop(1, 'rgba(222,234,220,.7)'); c.fillStyle = g; c.fill(); c.strokeStyle = 'rgba(84,104,82,.9)'; c.lineWidth = Math.max(1, r * .022); c.stroke();
    c.save(); path(); c.clip(); for (i = 0; i < 46; i++) { var b = hs(i * 3) * TAU + Math.sin(t * .25 + i) * .2, d = Math.sqrt(hs(i * 7)) * r * .62; c.fillStyle = i % 5 ? 'rgba(92,112,82,.45)' : 'rgba(128,104,60,.55)'; c.beginPath(); c.arc(x + Math.cos(b) * d * 1.1, y + Math.sin(b) * d * .9, r * (.012 + .02 * hs(i)), 0, TAU); c.fill(); }
    c.fillStyle = 'rgba(240,248,244,.8)'; c.strokeStyle = 'rgba(100,120,100,.6)'; c.lineWidth = 1; c.beginPath(); c.arc(x + r * .3, y - r * .2, r * (.08 + .02 * Math.sin(t * .8)), 0, TAU); c.fill(); c.stroke(); c.restore();
    nucleus(c, x - r * .16, y + r * .08, r * .16, r * .13, .4, st ? '#2546a6' : '#8b9a86', true); return [x - r * .16, y + r * .08];
  }
  /* 촘촘히 붙은 다각형 무늬: 꼭짓점을 이웃과 함께 씀 → 빈틈이 없음 */
  function meshCells(x0, y0, x1, y1, s, seed) {
    var out = [], w = s * Math.sqrt(3), r0 = Math.floor(y0 / (1.5 * s)) - 1, r1 = Math.ceil(y1 / (1.5 * s)) + 1;
    for (var r = r0; r <= r1; r++) for (var q = Math.floor(x0 / w) - 1; q <= Math.ceil(x1 / w) + 1; q++) { var cx = w * (q + (r & 1) / 2), cy = 1.5 * s * r, P = [];
      for (var k = 0; k < 6; k++) { var a = Math.PI / 6 + k * Math.PI / 3, vx = cx + Math.cos(a) * s, vy = cy + Math.sin(a) * s, ka = Math.round(vx / (s / 4)), kb = Math.round(vy / (s / 4)); P.push([vx + (hs2(ka + (seed || 0), kb) - .5) * s * .62, vy + (hs2(ka, kb + 77 + (seed || 0)) - .5) * s * .62]); }
      out.push({ x: cx, y: cy, p: P, id: Math.abs(r * 53 + q * 19) + 1 }); }
    return out;
  }
  function pathP(c, P) { c.beginPath(); P.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); }
  function tissue(c, m, col) { pathP(c, m.p); c.fillStyle = col || ['#eeb0a6', '#f0b8ad', '#eba99f'][m.id % 3]; c.fill(); c.strokeStyle = '#b9655d'; c.lineWidth = 2; c.stroke(); c.fillStyle = 'rgba(150,72,84,.55)'; c.beginPath(); c.ellipse(m.x + (hs(m.id) - .5) * 9, m.y + (hs(m.id * 3) - .5) * 9, 5.6, 4.8, 0, 0, TAU); c.fill(); }
  /* 피부 표면(돋보기 수준): 잔주름이 만든 무늬·털·땀구멍. 세포는 아님 */
  function skin(c, x0, y0, x1, y1, s, a) {
    c.save(); c.beginPath(); c.rect(x0, y0, x1 - x0, y1 - y0); c.clip(); var g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, '#e3b094'); g.addColorStop(1, '#c58c70'); c.fillStyle = g; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    /* 여러 방향으로 엇갈리는 잔주름 줄 (닫힌 칸으로 그리지 않아 세포로 오해하지 않게) + 땀구멍 + 털 */
    var L = Math.hypot(x1 - x0, y1 - y0), mx = (x0 + x1) / 2, my = (y0 + y1) / 2; c.lineCap = 'round';
    [[.42, 1, 1], [-.62, 1.15, .85], [1.38, 1.9, .5]].forEach(function (f, k) { c.save(); c.translate(mx, my); c.rotate(f[0]); var gap = s * f[1], n = Math.ceil(L / gap / 2); for (var i = -n; i <= n; i++) { var y = i * gap + (hs(i * 3.1 + k * 50) - .5) * gap * .5, x = -L / 2 - hs(i + k) * s * 4; while (x < L / 2) { var len = s * (3 + 6 * hs(x * .013 + i * 7.7 + k)), am = s * .16, w = s * .075 * f[2] * (.5 + .8 * hs(i * 5 + x * .01)); [['rgba(255,232,212,.42)', w * .9], ['rgba(112,60,42,.5)', 0]].forEach(function (q) { c.strokeStyle = q[0]; c.lineWidth = Math.max(.8, w); c.beginPath(); c.moveTo(x, y + q[1]); c.bezierCurveTo(x + len * .3, y + am * Math.sin(i + x) + q[1], x + len * .7, y - am * Math.cos(i * 2 + x) + q[1], x + len, y + (hs(i + x * .1) - .5) * am * 2 + q[1]); c.stroke(); }); x += len + s * .7 * hs(i * 9 + x); } } c.restore(); });
    var A = (x1 - x0) * (y1 - y0) / (s * s); for (var i = 0; i < A / 9; i++) { var px = x0 + hs(i * 3.3) * (x1 - x0), py = y0 + hs(i * 7.9) * (y1 - y0); c.fillStyle = 'rgba(96,52,38,.55)'; c.beginPath(); c.ellipse(px, py, s * .085, s * .065, .4, 0, TAU); c.fill(); }
    for (i = 0; i < A / 34; i++) { px = x0 + hs(i * 4.7 + 1) * (x1 - x0); py = y0 + hs(i * 8.3 + 2) * (y1 - y0); var l = s * (2.6 + 2.6 * hs(i)), bw = s * .085, ex = px + l, ey = py - l * (.4 + .3 * hs(i * 5)); c.fillStyle = 'rgba(70,38,28,.35)'; c.beginPath(); c.ellipse(px, py, s * .2, s * .15, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(46,30,24,.88)'; c.beginPath(); c.moveTo(px - bw, py); c.quadraticCurveTo(px + l * .4, py - l * .52 - bw, ex, ey); c.quadraticCurveTo(px + l * .4 + bw, py - l * .52 + bw * 1.6, px + bw, py + bw * .6); c.closePath(); c.fill(); }
    c.restore();
  }
  /* 둥근 시야: 배경 빛 + 표본 (상은 뒤집혀 보임) */
  function field(c, cx, cy, R, kind, st, wx, wy, dia, dim) {
    var px = 2 * R / dia; c.save(); c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.clip(); c.fillStyle = '#f3f2e8'; c.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    c.save(); c.translate(cx, cy); c.scale(-px, -px); c.translate(-wx, -wy); var h = dia / 2 + 20; (kind === 'onion' ? onion : cheeks)(c, wx - h, wy - h, wx + h, wy + h, px, st); c.restore();
    var g = c.createRadialGradient(cx, cy, R * .55, cx, cy, R); g.addColorStop(0, 'rgba(20,20,10,' + (dim || 0) + ')'); g.addColorStop(.9, 'rgba(20,20,10,' + ((dim || 0) + .1) + ')'); g.addColorStop(1, 'rgba(10,10,6,.55)'); c.fillStyle = g; c.fillRect(cx - R, cy - R, 2 * R, 2 * R); c.restore();
  }
  function bench(c, W, H, y) { var g = c.createLinearGradient(0, 0, 0, y); g.addColorStop(0, '#152236'); g.addColorStop(1, '#0f1927'); c.fillStyle = g; c.fillRect(0, 0, W, y); g = c.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#39414e'); g.addColorStop(1, '#262c36'); c.fillStyle = g; c.fillRect(0, y, W, H - y); }

  /* ---------- 실험 도구 그림 (tx,ty = 도구 끝) ---------- */
  function swab(c, x, y, load) { c.save(); c.translate(x, y); c.rotate(.62); c.lineCap = 'round'; c.strokeStyle = '#d9c7a0'; c.lineWidth = 7; c.beginPath(); c.moveTo(0, -24); c.lineTo(0, -170); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-2, -30); c.lineTo(-2, -166); c.stroke(); var g = c.createLinearGradient(-13, 0, 13, 0); g.addColorStop(0, '#fff'); g.addColorStop(1, '#c9d0d8'); c.fillStyle = g; c.beginPath(); c.moveTo(0, 6); c.bezierCurveTo(16, 4, 14, -34, 5, -46); c.lineTo(-5, -46); c.bezierCurveTo(-14, -34, -16, 4, 0, 6); c.fill(); if (load) { c.fillStyle = 'rgba(232,170,160,.75)'; c.beginPath(); c.ellipse(0, -6, 11, 9, 0, 0, TAU); c.fill(); } c.restore(); }
  function tweezers(c, x, y, open) { c.save(); c.translate(x, y); c.rotate(.55); [[-1], [1]].forEach(function (q) { var s = q[0], o = open ? 13 : 3, g = c.createLinearGradient(-14, 0, 14, 0); g.addColorStop(0, '#f2f5f8'); g.addColorStop(1, '#8a95a3'); c.fillStyle = g; c.strokeStyle = '#5d6774'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(s * o * .4, 0); c.quadraticCurveTo(s * (o + 9), -70, s * 5, -168); c.lineTo(s * 12, -168); c.quadraticCurveTo(s * (o + 20), -70, s * (o * .4 + 3), 0); c.closePath(); c.fill(); c.stroke(); }); c.fillStyle = '#aeb8c4'; rr(c, -12, -182, 24, 18, 6); c.fill(); c.restore(); }
  function dropper(c, x, y, col) { c.save(); c.translate(x, y); c.rotate(.3); c.fillStyle = 'rgba(225,240,250,.35)'; c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-3, 0); c.lineTo(-4, -26); c.lineTo(-9, -38); c.lineTo(-9, -110); c.lineTo(9, -110); c.lineTo(9, -38); c.lineTo(4, -26); c.lineTo(3, 0); c.closePath(); c.fill(); c.fillStyle = col; c.beginPath(); c.moveTo(-2, -2); c.lineTo(-3, -26); c.lineTo(-7.5, -38); c.lineTo(-7.5, -88); c.lineTo(7.5, -88); c.lineTo(7.5, -38); c.lineTo(3, -26); c.lineTo(2, -2); c.fill(); c.beginPath(); c.moveTo(-3, 0); c.lineTo(-4, -26); c.lineTo(-9, -38); c.lineTo(-9, -110); c.lineTo(9, -110); c.lineTo(9, -38); c.lineTo(4, -26); c.lineTo(3, 0); c.stroke(); c.fillStyle = '#c94f4f'; rr(c, -12, -156, 24, 50, 11); c.fill(); c.fillStyle = 'rgba(255,255,255,.25)'; rr(c, -8, -150, 5, 34, 3); c.fill(); c.restore(); }
  function paper(c, x, y, wet) { c.save(); c.translate(x, y); c.fillStyle = '#f4f3ec'; c.strokeStyle = '#bdbbae'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 0); c.lineTo(70, -18); c.lineTo(108, -92); c.lineTo(30, -78); c.closePath(); c.fill(); c.stroke(); if (wet) { c.fillStyle = wet; c.beginPath(); c.moveTo(0, 0); c.lineTo(38, -10); c.quadraticCurveTo(34, -34, 13, -34); c.closePath(); c.fill(); } c.restore(); }
  /* 비스듬히 본 받침 유리: 왼쪽 아래 (x,y) */
  function glass(c, x, y, w, d, k) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.lineTo(x + w + k, y - d); c.lineTo(x + k, y - d); c.closePath(); c.fillStyle = 'rgba(198,226,240,.24)'; c.fill(); c.strokeStyle = 'rgba(225,242,252,.85)'; c.lineWidth = 2; c.stroke(); c.fillStyle = 'rgba(170,205,224,.5)'; c.fillRect(x, y, w, 5); }

  /* =====================================================================
     1. 표본 만들기
     ===================================================================== */
  function createSlide() {
    var W = 1120, H = 760, SL = [{ x: 60, y: 452, n: '입안', dye: 'rgba(40,86,190,', dn: '메틸렌 블루' }, { x: 610, y: 452, n: '양파', dye: 'rgba(196,40,66,', dn: '아세트산 카민' }], SW = 380, SD = 96, SK = 50;
    var SRC = [{ x: 60, y: 66, w: 430, h: 196 }, { x: 620, y: 66, w: 430, h: 196 }];
    var TOOL = [{ id: 'swab', n: '면봉', x: 92 }, { id: 'twz', n: '핀셋', x: 272 }, { id: 'dye0', n: '메틸렌 블루', x: 470 }, { id: 'dye1', n: '아세트산 카민', x: 650 }, { id: 'cover', n: '덮개 유리', x: 836 }, { id: 'paper', n: '거름종이', x: 1010 }];
    var S, logs = [], g = null, clock = 0, total = 0;
    function blank() { return { st: 0, amt: 0, fold: 0, wait: 0, bub: [], wet: 0, cov: false, ang: 0, done: false }; }
    function reset() { S = { s: [blank(), blank()], load: 0, rub: 0, film: false, msg: '면봉이나 핀셋을 끌어 시작해요', mt: 4, drops: [], trail: 0 }; g = null; }
    reset();
    function say(m) { S.msg = m; S.mt = 3.2; }
    function mid(k) { return [SL[k].x + SW / 2 + SK / 2, SL[k].y - SD / 2]; }
    function onSlide(x, y) { for (var k = 0; k < 2; k++) if (x > SL[k].x - 10 && x < SL[k].x + SW + SK + 10 && y > SL[k].y - SD - 46 && y < SL[k].y + 26) return k; return -1; }
    function reBtn(k) { return { x: SL[k].x + SW - 116, y: SL[k].y - SD - 62, w: 156, h: 50 }; }
    function down(x, y) {
      for (var k = 0; k < 2; k++) { var q = S.s[k]; if (q.cov && q.bub.length && inb(x, y, reBtn(k))) { q.cov = false; q.bub = []; q.done = false; q.wet = 1; q.st = 2; say('덮개 유리를 걷었어요. 이번에는 천천히 덮어 봐요'); return true; }
        if (k === 1 && q.st === 1 && q.fold > 0) { var h = foldPt(); if (Math.hypot(x - h[0], y - h[1]) < 46) { g = { t: 'fold' }; return true; } } }
      for (var i = 0; i < TOOL.length; i++) if (Math.abs(x - TOOL[i].x) < 84 && y > 548) { g = { t: TOOL[i].id, x: x, y: y, tx: x - 14, ty: y - 36, hist: [] }; return true; }
      return false;
    }
    function foldPt() { var m = mid(1); return [m[0] + 96 - 78 * S.s[1].fold, m[1] + 34 - 40 * S.s[1].fold]; }
    function need(k) { var q = S.s[k]; return q.st === 0 ? '먼저 시료를 받침 유리에 올려요' : q.st === 1 ? '먼저 염색액을 떨어뜨려요' : ''; }
    function move(x, y) {
      if (!g) return; var d; 
      if (g.t === 'fold') { var m = mid(1); S.s[1].fold = cl(1 - (x - (m[0] + 18)) / 78, 0, 1); if (S.s[1].fold <= .04) { S.s[1].fold = 0; g = null; logs.push('양파 · 겹친 곳을 펴서 표피를 <b>한 겹</b>으로 만들었어요'); say('잘 폈어요. 아세트산 카민을 한 방울 떨어뜨려요'); } return; }
      d = Math.hypot(x - g.x, y - g.y); g.x = x; g.y = y;
      if (g.hinge != null) { if (y < g.y0) g.y0 = y; var now = Date.now(), a = cl(46 - (y - g.y0) * .34, 0, 46); g.hist.push([now, a]); while (g.hist.length > 2 && now - g.hist[0][0] > 160) g.hist.shift(); S.s[g.hinge].ang = a; if (a <= 0) { var h = g.hist[0], v = (h[1] - 0) / Math.max(.016, (now - h[0]) / 1000); land(g.hinge, v); g = null; } return; }
      g.tx = x - 14; g.ty = y - 36; var k = onSlide(g.tx, g.ty);
      if (g.t === 'swab') { if (S.load < 1 && inb(g.tx, g.ty, SRC[0])) { S.rub += Math.min(d, 24); S.load = cl(S.rub / 420, 0, 1); if (S.load >= 1) say('다 묻었어요. 면봉을 왼쪽 받침 유리에 문질러요'); }
        else if (inb(g.tx, g.ty, SRC[1])) say('양파는 핀셋으로 벗겨요');
        else if (k === 0 && S.s[0].st === 0) { if (S.load <= 0) say('먼저 볼 안쪽을 살살 문질러요'); else { S.s[0].amt = Math.min(S.load, S.s[0].amt + d / 340); if (S.s[0].amt >= Math.min(.98, S.load) && S.load > .3) { S.s[0].amt = 1; S.s[0].st = 1; S.load = 0; S.rub = 0; logs.push('입안 · 면봉으로 볼 안쪽을 <b>살살</b> 문질러 받침 유리에 묻혔어요'); say('맨눈에는 잘 안 보여도 괜찮아요. 메틸렌 블루를 떨어뜨려요'); } } } }
      if (g.t === 'twz') { if (!S.film && S.s[1].st === 0 && inb(g.tx, g.ty, SRC[1])) { S.film = true; say('얇은 표피가 벗겨졌어요. 오른쪽 받침 유리로 옮겨요'); } else if (inb(g.tx, g.ty, SRC[0])) say('볼 안쪽은 면봉으로 살살 문질러요'); }
      if (g.t === 'cover' && k >= 0) { var q = S.s[k]; if (q.cov) return; var w = need(k); if (w) { say(w); return; } if (q.wait < 1) { say('염색될 때까지 조금 기다려요'); return; } g.hinge = k; g.y0 = y; g.hist = [[Date.now(), 46]]; q.ang = 46; say('한쪽 끝을 대었어요. 아래로 끌어 덮어요'); }
      if (g.t === 'paper' && k >= 0) { q = S.s[k]; if (q.cov && !q.done) { q.wet = Math.max(0, q.wet - d / 260); g.wetc = SL[k].dye + '.6)'; if (q.wet <= 0) fin(k); } else if (!q.cov) say('거름종이는 덮개 유리를 덮은 다음에 써요'); }
    }
    function fin(k) { var q = S.s[k]; q.done = true; if (!q.cnt) { q.cnt = 1; total |= 1 << k; } logs.push(SL[k].n + ' · <b>표본 완성</b> · 기포 ' + q.bub.length + '개'); say(SL[k].n + ' 표본이 완성됐어요'); }
    function land(k, v) { var q = S.s[k], n = v < 75 ? 0 : Math.min(7, 1 + Math.floor((v - 75) / 45)); q.cov = true; q.ang = 0; q.st = 3; q.wet = 1; q.bub = []; for (var i = 0; i < n; i++) q.bub.push([(hs(i * 3 + clock) - .5) * 120, (hs(i * 7 + clock) - .5) * 48, 5 + 6 * hs(i + clock)]); logs.push(SL[k].n + ' · 덮개 유리를 ' + (n ? '빨리' : '천천히') + ' 덮음 → <b>기포 ' + n + '개</b>'); say(n ? '기포가 생겼어요. [다시 덮기]로 천천히 덮어 봐요' : '기포 없이 덮었어요. 거름종이로 남은 염색액을 닦아요'); }
    function up() {
      if (!g) return; var G = g; g = null; if (G.t === 'fold') return;
      if (G.hinge != null) { land(G.hinge, S.s[G.hinge].ang < 12 ? 20 : 260); return; }
      var k = onSlide(G.tx, G.ty), q;
      if (G.t === 'twz' && S.film) { if (k === 1) { S.film = false; S.s[1].st = 1; S.s[1].amt = 1; S.s[1].fold = 1; logs.push('양파 · 핀셋으로 안쪽 표피를 벗겨 받침 유리에 올렸어요'); say('한쪽이 겹쳤어요. 노란 점을 끌어 펴요'); } else if (k === 0) say('양파 표피는 오른쪽 받침 유리에 올려요'); }
      if (G.t === 'dye0' || G.t === 'dye1') { var w = G.t === 'dye0' ? 0 : 1; if (k < 0) return; q = S.s[k]; if (q.st === 0) { say('먼저 시료를 받침 유리에 올려요'); return; } if (k === 1 && q.fold > 0) { say('겹친 표피를 먼저 펴요'); return; } if (q.st > 1) { say('염색액은 한 방울이면 충분해요'); return; } if (k !== w) { say(SL[k].n + '에는 ' + SL[k].dn + ' 용액을 써 봐요'); return; } S.drops.push({ k: k, x: G.tx, y: G.ty, t: 0 }); }
    }
    function step(dt) {
      clock += dt; if (S.mt > 0) S.mt -= dt;
      S.drops = S.drops.filter(function (d) { d.t += dt; if (d.t > .35) { var q = S.s[d.k]; if (q.st === 1) { q.st = 2; q.wet = 1; q.wait = 0; logs.push(SL[d.k].n + ' · ' + SL[d.k].dn + ' 용액을 한 방울 떨어뜨렸어요'); } return false; } return true; });
      S.s.forEach(function (q, k) { if (q.st === 2 && q.wait < 1) { q.wait = Math.min(1, q.wait + dt / 4); if (q.wait >= 1) { logs.push(SL[k].n + ' · 약 5분 동안 염색했어요'); say('염색이 끝났어요. 덮개 유리를 끌어와요'); } } });
    }
    function film(c, x, y, fold, col) { c.save(); c.translate(x, y); c.beginPath(); c.moveTo(-88, 30); c.lineTo(-58, -30); c.lineTo(118, -30); if (fold > 0) { c.lineTo(104, -4); c.lineTo(96 - 78 * fold, 34); } else c.lineTo(96, 34); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.5; c.stroke(); if (fold > 0) { c.beginPath(); c.moveTo(104, -4); c.lineTo(96 - 78 * fold, 34); c.lineTo(96 - 100 * fold, -8); c.closePath(); c.fillStyle = 'rgba(244,238,214,.85)'; c.fill(); c.strokeStyle = 'rgba(120,110,80,.7)'; c.stroke(); } c.restore(); }
    function drawTool(c, id, x, y) { if (id === 'swab') swab(c, x, y, S.load > .15); else if (id === 'twz') { if (S.film && g && g.t === 'twz') film(c, x + 6, y + 26, 0, 'rgba(246,242,222,.62)'); tweezers(c, x, y, !(S.film && g && g.t === 'twz')); } else if (id === 'dye0') dropper(c, x, y, '#2856be'); else if (id === 'dye1') dropper(c, x, y, '#c42842'); else if (id === 'cover') { c.beginPath(); c.moveTo(x - 52, y + 26); c.lineTo(x + 46, y + 26); c.lineTo(x + 66, y - 34); c.lineTo(x - 32, y - 34); c.closePath(); c.fillStyle = 'rgba(215,238,250,.32)'; c.fill(); c.strokeStyle = 'rgba(235,248,255,.95)'; c.lineWidth = 2; c.stroke(); } else paper(c, x, y, g && g.wetc); }
    function draw(c) {
      bench(c, W, H, 300);
      /* 볼 안쪽 (모형) */
      var a = SRC[0], q = c.createRadialGradient(a.x + 170, a.y + 60, 20, a.x + 215, a.y + 100, 270); q.addColorStop(0, '#f3aaa2'); q.addColorStop(1, '#a9474c'); c.save(); c.beginPath(); c.moveTo(a.x + 20, a.y + 40); c.bezierCurveTo(a.x + 90, a.y - 20, a.x + 330, a.y - 14, a.x + a.w - 16, a.y + 34); c.bezierCurveTo(a.x + a.w + 12, a.y + 110, a.x + a.w - 30, a.y + a.h - 6, a.x + 300, a.y + a.h - 4); c.bezierCurveTo(a.x + 170, a.y + a.h + 14, a.x + 10, a.y + a.h - 10, a.x + 6, a.y + 120); c.bezierCurveTo(a.x + 2, a.y + 80, a.x + 6, a.y + 56, a.x + 20, a.y + 40); c.closePath(); c.fillStyle = q; c.fill(); c.clip(); c.strokeStyle = 'rgba(255,220,214,.35)'; c.lineWidth = 7; c.lineCap = 'round'; for (var i = 0; i < 4; i++) { c.beginPath(); c.moveTo(a.x + 60 + i * 96, a.y + 26 + (i % 2) * 16); c.quadraticCurveTo(a.x + 80 + i * 96, a.y + 52, a.x + 128 + i * 90, a.y + 44 + (i % 2) * 14); c.stroke(); } c.strokeStyle = 'rgba(160,50,60,.35)'; c.lineWidth = 2; for (i = 0; i < 6; i++) { c.beginPath(); c.moveTo(a.x + 40 + i * 66, a.y + 170); c.bezierCurveTo(a.x + 60 + i * 60, a.y + 130, a.x + 40 + i * 70, a.y + 110, a.x + 76 + i * 62, a.y + 84); c.stroke(); } c.restore();
      txt(c, '볼 안쪽 (모형)', a.x + a.w / 2, 44, '#ffd0c8', 22, 'center', 800);
      /* 양파 비늘잎 조각 */
      a = SRC[1]; c.save(); c.beginPath(); c.moveTo(a.x + 14, a.y + 60); c.bezierCurveTo(a.x + 110, a.y - 24, a.x + 320, a.y - 24, a.x + a.w - 14, a.y + 60); c.lineTo(a.x + a.w - 44, a.y + a.h - 22); c.bezierCurveTo(a.x + 300, a.y + 128, a.x + 130, a.y + 128, a.x + 44, a.y + a.h - 22); c.closePath(); q = c.createLinearGradient(0, a.y, 0, a.y + a.h); q.addColorStop(0, '#fbfaf0'); q.addColorStop(1, '#cfd6b8'); c.fillStyle = q; c.fill(); c.strokeStyle = '#a9b290'; c.lineWidth = 3; c.stroke(); c.clip(); c.strokeStyle = 'rgba(140,156,110,.45)'; c.lineWidth = 2; for (i = 1; i < 12; i++) { c.beginPath(); c.moveTo(a.x + 14 + i * 34, a.y); c.quadraticCurveTo(a.x + 60 + i * 27, a.y + 90, a.x + 44 + i * 29, a.y + a.h); c.stroke(); } if (S.film || S.s[1].st > 0) { c.fillStyle = 'rgba(214,222,188,.9)'; rr(c, a.x + 130, a.y + 40, 170, 66, 8); c.fill(); c.strokeStyle = '#97a27a'; c.setLineDash([8, 6]); c.stroke(); c.setLineDash([]); } c.restore();
      txt(c, '양파 비늘잎 안쪽', a.x + a.w / 2, 44, '#e4ecc8', 22, 'center', 800);
      if (S.rub > 0 && S.load < 1 && g && g.t === 'swab') { c.fillStyle = 'rgba(0,0,0,.4)'; rr(c, 180, 268, 200, 14, 7); c.fill(); c.fillStyle = '#ffd60a'; rr(c, 180, 268, Math.max(14, 200 * S.load), 14, 7); c.fill(); }
      /* 받침 유리 */
      SL.forEach(function (L, k) { var s = S.s[k], m = mid(k); c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(m[0], L.y + 14, SW * .56, 14, 0, 0, TAU); c.fill(); glass(c, L.x, L.y, SW, SD, SK);
        c.fillStyle = 'rgba(245,247,250,.85)'; c.beginPath(); c.moveTo(L.x + 4, L.y - 3); c.lineTo(L.x + 66, L.y - 3); c.lineTo(L.x + 66 + SK - 4, L.y - SD + 3); c.lineTo(L.x + SK + 1, L.y - SD + 3); c.closePath(); c.fill(); txt(c, L.n, L.x + 58, L.y - SD / 2 + 8, '#1b2430', 20, 'center', 900);
        if (k === 0 && s.amt > 0) { c.fillStyle = 'rgba(255,244,240,' + (.1 + .16 * s.amt) + ')'; c.beginPath(); c.ellipse(m[0] + 20, m[1], 92 * (.4 + .6 * s.amt), 26, 0, 0, TAU); c.fill(); }
        if (k === 1 && s.st > 0) film(c, m[0] + 10, m[1], s.fold, s.st > 1 ? 'rgba(236,' + Math.round(232 - 90 * s.wait) + ',' + Math.round(220 - 70 * s.wait) + ',.7)' : 'rgba(246,242,222,.6)');
        if (s.st >= 2) { var R = s.cov ? 1 : .8; c.fillStyle = L.dye + (.2 + .22 * (s.done ? .3 : 1)) + ')'; c.beginPath(); c.ellipse(m[0] + 16, m[1] + 2, (s.cov ? 74 + 44 * s.wet : 84) * R, 24 + 16 * (s.cov ? s.wet : .6), 0, 0, TAU); c.fill(); }
        if (s.cov || (g && g.hinge === k)) { var an = s.ang * Math.PI / 180, Lc = 150, x0 = m[0] - 68, y0 = m[1] + 34, ex = x0 + Lc * Math.cos(an), ey = y0 - Lc * Math.sin(an) - 2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(ex, ey); c.lineTo(ex + 36, ey - 68); c.lineTo(x0 + 36, y0 - 68); c.closePath(); c.fillStyle = 'rgba(215,238,250,.24)'; c.fill(); c.strokeStyle = 'rgba(240,250,255,.95)'; c.lineWidth = 2; c.stroke(); s.bub.forEach(function (b) { c.strokeStyle = 'rgba(255,255,255,.95)'; c.fillStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.beginPath(); c.ellipse(m[0] + 22 + b[0], m[1] + b[1], b[2], b[2] * .7, 0, 0, TAU); c.fill(); c.stroke(); }); }
        if (s.st === 2 && s.wait < 1) { var ux = m[0] + 16, uy = L.y - SD - 34; c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 7; c.beginPath(); c.arc(ux - 92, uy, 16, 0, TAU); c.stroke(); c.strokeStyle = '#ffd60a'; c.beginPath(); c.arc(ux - 92, uy, 16, -TAU / 4, -TAU / 4 + TAU * s.wait); c.stroke(); txt(c, '염색 중 (빨리 감기)', ux - 64, uy + 7, '#ffe27a', 19, 'left', 800); }
        if (s.done) txt(c, '✓ 완성', L.x + 110, L.y - SD - 26, '#7cf29a', 24, 'center', 900);
        if (s.cov && s.bub.length) { var b = reBtn(k); c.fillStyle = '#ffd60a'; rr(c, b.x, b.y, b.w, b.h, 14); c.fill(); txt(c, '다시 덮기', b.x + b.w / 2, b.y + 33, '#1d1d1f', 21, 'center', 900); } });
      if (S.s[1].st === 1 && S.s[1].fold > 0) { var h = foldPt(), pu = 1 + .18 * Math.sin(clock * 5); c.fillStyle = 'rgba(255,214,10,.3)'; c.beginPath(); c.arc(h[0], h[1], 24 * pu, 0, TAU); c.fill(); c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(h[0], h[1], 11, 0, TAU); c.fill(); }
      S.drops.forEach(function (d) { var y = d.y + 60 * d.t * 3; c.fillStyle = SL[d.k].dye + '1)'; c.beginPath(); c.moveTo(d.x, y - 14); c.quadraticCurveTo(d.x + 11, y + 4, d.x, y + 8); c.quadraticCurveTo(d.x - 11, y + 4, d.x, y - 14); c.fill(); });
      /* 도구 칸 */
      c.fillStyle = 'rgba(10,14,20,.55)'; rr(c, 14, 546, W - 28, 204, 18); c.fill();
      TOOL.forEach(function (T) { if (!(g && g.t === T.id)) { c.save(); c.beginPath(); c.rect(T.x - 88, 552, 176, 152); c.clip(); c.translate(T.x, 0); var u = { swab: [-44, 694, .9], twz: [-42, 694, .84], dye0: [-22, 694, .9], dye1: [-22, 694, .9], cover: [-6, 646, 1.05], paper: [-54, 684, 1] }[T.id]; c.translate(u[0], u[1]); c.scale(u[2], u[2]); drawTool(c, T.id, 0, 0); c.restore(); } fit(c, T.n, T.x, 734, 168, '#fff', 20, 'center', 800); });
      if (g && g.t !== 'fold' && g.hinge == null) drawTool(c, g.t, g.tx, g.ty);
      if (S.mt > 0) pill(c, S.msg, W / 2, 526, '#ffe27a', 20);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: (total & 1) + (total >> 1 & 1) }; }, _: function () { return S; } };
  }

  /* =====================================================================
     2. 현미경 관찰
     ===================================================================== */
  var OB = [{ m: 4, z0: 60, k: .26, dim: 0, len: 30, col: '#e2574c' }, { m: 10, z0: 60.8, k: .62, dim: .05, len: 42, col: '#f2c230' }, { m: 40, z0: 62, k: 1.3, dim: .13, len: 58, col: '#4aa3e8' }];
  var SP = [{ kind: 'cheek', st: 0, n: '입안', s: '염색 전' }, { kind: 'cheek', st: 1, n: '입안', s: '염색 후' }, { kind: 'onion', st: 0, n: '양파', s: '염색 전' }, { kind: 'onion', st: 1, n: '양파', s: '염색 후' }];
  function createScope() {
    var W = 1120, H = 760, VX = 292, VY = 322, VR = 266, S, logs = [], g = null, clock = 0, got = {}, off = null, small = null, key = '';
    var ST = { x: 606, y: 470, w: 500, h: 276 }, KN = { x: 1010, y: 352, r: 78 }, TU = { x: 1000, y: 132 }, SH = { x: 450, y: 566, w: 128, h: 50 };
    function reset() { S = { sp: -1, ob: 0, z: 84, px: 0, py: 0, tr: 0, ka: 0, msg: '표본을 끌어 재물대에 놓아요', mt: 5, fl: 0 }; g = null; key = ''; }
    reset();
    function say(m) { S.msg = m; S.mt = 3.2; }
    function rack(i) { return { x: 16 + i * 140, y: 636, w: 132, h: 108 }; }
    function blur() { var o = OB[S.ob]; return Math.abs(S.z - o.z0) * o.k; }
    function lens(i) { var d = ((i - S.ob + 4) % 3) - 1 + S.tr; return { x: TU.x + d * 74, a: d }; }
    function setOb(i) { if (i === S.ob) return; S.tr = ((i - S.ob + 4) % 3) - 1; S.ob = i; if (S.z > OB[i].z0 + 9) { S.z = OB[i].z0 + 9; say('렌즈가 길어서 재물대를 조금 내렸어요'); } }
    function setSp(i) { S.sp = i; S.px = 0; S.py = 0; key = ''; say(blur() > 1.6 ? '초점 나사를 돌려 또렷하게 맞춰요' : '받침 유리를 끌어 움직여 봐요'); }
    function down(x, y) {
      for (var i = 0; i < 4; i++) if (inb(x, y, rack(i))) { g = { t: 'sp', i: i, x: x, y: y, sx: x, sy: y }; return true; }
      if (inb(x, y, SH)) { shoot(); return true; }
      if (Math.hypot(x - KN.x, y - KN.y) < KN.r + 26) { g = { t: 'kn', a: Math.atan2(y - KN.y, x - KN.x) }; return true; }
      if (y > 44 && y < 236 && x > 868) { g = { t: 'tu', x: x, sx: x }; return true; }
      if (inb(x, y, ST)) { if (S.sp < 0) { say('먼저 표본을 끌어 재물대에 놓아요'); return true; } g = { t: 'pan', x: x, y: y }; return true; }
      return false;
    }
    function move(x, y) {
      if (!g) return;
      if (g.t === 'sp') { g.x = x; g.y = y; }
      else if (g.t === 'pan') { S.px = cl(S.px + x - g.x, -112, 112); S.py = cl(S.py + y - g.y, -58, 58); g.x = x; g.y = y; }
      else if (g.t === 'kn') { var a = Math.atan2(y - KN.y, x - KN.x), d = a - g.a; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; g.a = a; S.ka += d; var mx = Math.min(100, OB[S.ob].z0 + (S.ob === 2 ? 9 : S.ob === 1 ? 24 : 40)), z = S.z + d / TAU * 26; if (z > mx) { z = mx; say('렌즈가 덮개 유리에 닿으려 해요! 반대로 돌려 재물대를 내려요'); } S.z = Math.max(10, z); }
      else if (g.t === 'tu') { if (Math.abs(x - g.x) > 56) { var dir = x < g.x ? 1 : -1; g.x = x; setOb((S.ob + dir + 3) % 3); } }
    }
    function up() {
      if (!g) return; var G = g; g = null;
      if (G.t === 'sp') { var tap = Math.hypot(G.x - G.sx, G.y - G.sy) < 10; if (tap || G.x > 590) setSp(G.i); }
      if (G.t === 'tu' && Math.abs(G.x - G.sx) < 10) { for (var i = 0; i < 3; i++) if (Math.abs(lens(i).x - 6 - G.x) < 38) { setOb(i); break; } }
    }
    function mk(n) { var e = document.createElement('canvas'); e.width = e.height = n; return e; }
    function render() { var k = [S.sp, S.ob, Math.round(S.px * 4), Math.round(S.py * 4)].join(); if (k === key) return; key = k; if (!off) { off = mk(800); small = mk(800); } var c = off.getContext('2d'), p = SP[S.sp], o = OB[S.ob]; c.clearRect(0, 0, 800, 800); field(c, 400, 400, 400, p.kind, p.st, -S.px * 7, -S.py * 7, 18000 / o.m, o.dim); }
    function view(c, cx, cy, R) {
      render(); var b = blur() * 800 / (2 * 266), src = off, n = 800; if (b > .9) { n = Math.max(14, Math.round(800 / (1 + b * .62))); var q = small.getContext('2d'); q.clearRect(0, 0, 800, 800); q.imageSmoothingEnabled = true; q.imageSmoothingQuality = 'high'; q.drawImage(off, 0, 0, 800, 800, 0, 0, n, n); src = small; }
      c.save(); c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.clip(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; if (src === small) { c.fillStyle = '#d9d8cc'; c.fillRect(cx - R, cy - R, 2 * R, 2 * R); [[0, 0, 1], [-.35, -.35, .5], [.35, .35, .34]].forEach(function (o) { var u = 2 * R / n * (b > 3 ? .8 : .3); c.globalAlpha = o[2]; c.drawImage(small, 0, 0, n, n, cx - R + o[0] * u, cy - R + o[1] * u, 2 * R, 2 * R); }); c.globalAlpha = 1; } else c.drawImage(src, cx - R, cy - R, 2 * R, 2 * R); c.restore();
    }
    function shoot() {
      if (S.sp < 0) { say('먼저 표본을 끌어 재물대에 놓아요'); return; } if (blur() > 1.9) { say('아직 흐려요. 초점을 맞추고 찍어요'); return; }
      var e = mk(240), c = e.getContext('2d'); c.fillStyle = '#10161f'; c.fillRect(0, 0, 240, 240); view(c, 120, 120, 118); var p = SP[S.sp], m = OB[S.ob].m * 10; S.fl = .35; if (p.st && S.ob > 0) got[p.kind + m] = 1;
      logs.push('<span style="display:flex;gap:14px;align-items:center"><img alt="관찰 사진" src="' + e.toDataURL('image/jpeg', .82) + '" style="width:132px;height:132px;border-radius:50%;flex:none"><span><b>' + p.n + ' · ' + p.s + '</b><br>' + m + '배 · 보이는 범위 약 ' + (18 / OB[S.ob].m).toFixed(OB[S.ob].m === 40 ? 2 : 1) + ' mm</span></span>'); say('사진을 기록에 붙였어요');
    }
    function step(dt) { clock += dt; if (S.mt > 0) S.mt -= dt; if (S.fl > 0) S.fl -= dt; S.tr *= Math.max(0, 1 - dt * 9); if (Math.abs(S.tr) < .003) S.tr = 0; }
    function lensDraw(c, x, y, o, sc) { var L = o.len * sc, w = 15 * sc, q = c.createLinearGradient(x - w, 0, x + w, 0); q.addColorStop(0, '#f4f6f8'); q.addColorStop(.5, '#aeb7c2'); q.addColorStop(1, '#6b7582'); c.fillStyle = q; c.beginPath(); c.moveTo(x - w, y); c.lineTo(x + w, y); c.lineTo(x + w, y + L * .62); c.lineTo(x + w * .5, y + L); c.lineTo(x - w * .5, y + L); c.lineTo(x - w, y + L * .62); c.closePath(); c.fill(); c.fillStyle = o.col; c.fillRect(x - w, y + L * .4, 2 * w, 5 * sc); }
    function micro(c) {   /* 옆에서 본 현미경 */
      var x = 722, z = (S.z - 60) * .55, sy = 318 - z; c.save();
      var g1 = c.createLinearGradient(640, 0, 850, 0); g1.addColorStop(0, '#e9edf2'); g1.addColorStop(1, '#98a3b1');
      c.fillStyle = '#4a5463'; c.beginPath(); c.moveTo(618, 446); c.quadraticCurveTo(620, 414, 660, 412); c.lineTo(824, 412); c.quadraticCurveTo(852, 414, 852, 446); c.closePath(); c.fill();
      c.fillStyle = g1; c.beginPath(); c.moveTo(838, 416); c.bezierCurveTo(862, 330, 856, 210, 806, 152); c.lineTo(760, 140); c.lineTo(752, 176); c.bezierCurveTo(800, 206, 816, 330, 790, 416); c.closePath(); c.fill(); c.strokeStyle = '#6b7685'; c.lineWidth = 2; c.stroke();
      c.save(); c.translate(x + 8, 160); c.rotate(-.5); c.fillStyle = g1; rr(c, -24, -92, 48, 96, 8); c.fill(); c.stroke(); c.fillStyle = '#20262f'; rr(c, -19, -124, 38, 38, 6); c.fill(); c.restore();
      c.fillStyle = '#5a6574'; c.beginPath(); c.moveTo(x - 44, 180); c.lineTo(x + 52, 180); c.lineTo(x + 42, 200); c.lineTo(x - 34, 200); c.closePath(); c.fill();
      var ob = OB[S.ob]; lensDraw(c, x, 200, ob, 1.15);
      var lit = c.createLinearGradient(0, 400, 0, sy); lit.addColorStop(0, 'rgba(255,240,170,.75)'); lit.addColorStop(1, 'rgba(255,240,170,.1)'); c.fillStyle = lit; c.beginPath(); c.moveTo(x - 20, 404); c.lineTo(x + 20, 404); c.lineTo(x + 7, sy); c.lineTo(x - 7, sy); c.closePath(); c.fill(); c.fillStyle = '#ffe9a0'; rr(c, x - 24, 402, 48, 12, 5); c.fill();
      c.fillStyle = '#2c333e'; rr(c, x - 84, sy, 180, 13, 4); c.fill(); if (S.sp >= 0) { c.fillStyle = 'rgba(205,234,248,.95)'; c.fillRect(x - 50 + S.px * .12, sy - 5, 100, 5); c.fillStyle = SP[S.sp].st ? (SP[S.sp].kind === 'onion' ? '#c42842' : '#2856be') : '#f2efe2'; c.fillRect(x - 9 + S.px * .12, sy - 8, 18, 3); }
      c.fillStyle = '#39424f'; c.beginPath(); c.arc(826, 356, 21, 0, TAU); c.fill(); c.strokeStyle = '#8b96a5'; c.lineWidth = 3; c.stroke(); c.beginPath(); c.moveTo(826, 356); c.lineTo(826 + Math.cos(S.ka) * 16, 356 + Math.sin(S.ka) * 16); c.stroke();
      c.restore();
    }
    function sdraw(c, x, y, w, h, i) { var p = SP[i]; c.fillStyle = 'rgba(196,226,240,.42)'; rr(c, x, y, w, h, 4); c.fill(); c.strokeStyle = 'rgba(232,246,255,.95)'; c.lineWidth = 2; c.stroke(); c.fillStyle = 'rgba(250,250,246,.95)'; c.fillRect(x + 3, y + 3, w * .22, h - 6); c.fillStyle = p.st ? (p.kind === 'onion' ? 'rgba(200,50,74,.6)' : 'rgba(46,90,190,.5)') : 'rgba(250,248,234,.4)'; if (p.kind === 'onion') { rr(c, x + w * .5, y + h * .22, w * .24, h * .56, 3); c.fill(); } else { c.beginPath(); c.ellipse(x + w * .62, y + h * .5, w * .12, h * .26, 0, 0, TAU); c.fill(); } c.strokeStyle = 'rgba(240,250,255,.7)'; c.lineWidth = 1.5; c.strokeRect(x + w * .44, y + h * .1, w * .36, h * .8); }
    function draw(c) {
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, W, H);
      /* 접안렌즈로 본 모습 */
      c.fillStyle = '#05080c'; c.beginPath(); c.arc(VX, VY, VR + 16, 0, TAU); c.fill(); c.strokeStyle = '#3c4655'; c.lineWidth = 6; c.stroke();
      if (S.sp >= 0) view(c, VX, VY, VR); else { var q = c.createRadialGradient(VX, VY, 20, VX, VY, VR); q.addColorStop(0, '#f3f2e8'); q.addColorStop(.92, '#dddccf'); q.addColorStop(1, '#8c8b80'); c.fillStyle = q; c.beginPath(); c.arc(VX, VY, VR, 0, TAU); c.fill(); txt(c, '아직 표본이 없어요', VX, VY + 8, '#5a5a50', 26, 'center', 800); }
      if (S.fl > 0) { c.fillStyle = 'rgba(255,255,255,' + S.fl * 2 + ')'; c.beginPath(); c.arc(VX, VY, VR, 0, TAU); c.fill(); }
      txt(c, OB[S.ob].m * 10 + '배', 16, 44, '#ffd60a', 32, 'left', 900); if (S.sp >= 0) { txt(c, SP[S.sp].n, 566, 34, '#fff', 22, 'right', 900); txt(c, SP[S.sp].s, 566, 64, '#c7d2e0', 19, 'right', 700); }
      txt(c, '보이는 범위', 14, 576, '#c7d2e0', 17, 'left', 700); txt(c, '지름 약 ' + (18 / OB[S.ob].m).toFixed(S.ob === 2 ? 2 : 1) + ' mm', 14, 604, '#e8eef6', 18, 'left', 800);
      c.fillStyle = S.sp >= 0 && blur() <= 1.9 ? '#0A84FF' : '#3a3f48'; rr(c, SH.x, SH.y, SH.w, SH.h, 14); c.fill(); txt(c, '사진 찍기', SH.x + SH.w / 2, SH.y + 33, '#fff', 20, 'center', 900);
      micro(c);
      /* 대물렌즈 */
      c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, 876, 14, 236, 226, 16); c.fill(); txt(c, '대물렌즈', TU.x - 6, 42, '#e8eef6', 20, 'center', 900); c.fillStyle = '#566170'; c.beginPath(); c.ellipse(TU.x - 6, 92, 96, 20, 0, 0, TAU); c.fill(); c.save(); c.beginPath(); c.rect(878, 80, 232, 158); c.clip();
      [0, 1, 2].forEach(function (i) { var l = lens(i), x = l.x - 6, on = i === S.ob; c.globalAlpha = on ? 1 : .55; lensDraw(c, x, 98, OB[i], on ? 1.25 : .95); c.globalAlpha = 1; pill(c, OB[i].m + '×', x, 222, on ? '#1d1d1f' : '#fff', 19, on ? '#ffd60a' : 'rgba(60,68,80,.95)'); }); c.restore();
      /* 초점 나사 */
      txt(c, '초점 나사', KN.x, 266, '#e8eef6', 20, 'center', 900); q = c.createRadialGradient(KN.x - 24, KN.y - 24, 8, KN.x, KN.y, KN.r); q.addColorStop(0, '#8793a3'); q.addColorStop(1, '#343c48'); c.fillStyle = q; c.beginPath(); c.arc(KN.x, KN.y, KN.r, 0, TAU); c.fill(); c.save(); c.translate(KN.x, KN.y); c.rotate(S.ka); c.strokeStyle = 'rgba(15,20,28,.8)'; c.lineWidth = 3; for (var i = 0; i < 28; i++) { c.rotate(TAU / 28); c.beginPath(); c.moveTo(KN.r - 11, 0); c.lineTo(KN.r - 1, 0); c.stroke(); } c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(KN.r - 27, 0, 11, 0, TAU); c.fill(); c.restore();
      txt(c, '↻ 올리기', 866, 456, '#dbe4ee', 18, 'left', 700); txt(c, '내리기 ↺', 1112, 456, '#dbe4ee', 18, 'right', 700);
      /* 재물대 (위에서 본 모습) */
      c.save(); rr(c, ST.x, ST.y, ST.w, ST.h, 16); c.fillStyle = '#1c232d'; c.fill(); c.clip(); var hx = ST.x + ST.w / 2, hy = ST.y + ST.h / 2 + 8; c.fillStyle = '#2b3440'; rr(c, ST.x + 34, ST.y + 44, ST.w - 68, ST.h - 66, 12); c.fill(); q = c.createRadialGradient(hx, hy, 3, hx, hy, 36); q.addColorStop(0, '#fffbe6'); q.addColorStop(1, '#e8cf76'); c.fillStyle = q; c.beginPath(); c.arc(hx, hy, 32, 0, TAU); c.fill();
      if (S.sp >= 0) { sdraw(c, hx - 186 + S.px, hy - 50 + S.py, 300, 100, S.sp); c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.beginPath(); c.arc(hx, hy, 14, 0, TAU); c.stroke(); } c.restore();
      txt(c, S.sp >= 0 ? '재물대 · 받침 유리를 끌어요' : '재물대 · 여기에 표본을 놓아요', ST.x + 18, ST.y + 32, '#e8eef6', 19, 'left', 800);
      /* 표본 4장 */
      SP.forEach(function (p, i) { var b = rack(i), on = S.sp === i; c.fillStyle = on ? 'rgba(255,214,10,.16)' : 'rgba(255,255,255,.06)'; rr(c, b.x, b.y, b.w, b.h, 12); c.fill(); if (on) { c.strokeStyle = '#ffd60a'; c.lineWidth = 2.5; c.stroke(); } sdraw(c, b.x + 10, b.y + 10, b.w - 20, 38, i); txt(c, p.n, b.x + b.w / 2, b.y + 72, '#fff', 19, 'center', 900); txt(c, p.s, b.x + b.w / 2, b.y + 98, '#c7d2e0', 17, 'center', 700); });
      if (g && g.t === 'sp' && Math.hypot(g.x - g.sx, g.y - g.sy) > 6) sdraw(c, g.x - 100, g.y - 70, 200, 66, g.i);
      if (S.mt > 0) pill(c, S.msg, VX, VY + 196, '#ffe27a', 18);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: Object.keys(got).length }; }, _: function () { return S; } };
  }

  /* =====================================================================
     3. 왜 낱개로 보일까 — 면봉에 묻은 세포 · 통째로 벗긴 표피
     ===================================================================== */
  function createPeel() {
    var W = 1120, H = 760, A = { x: 16, y: 52, w: 532, h: 316 }, B = { x: 572, y: 52, w: 532, h: 316 }, C = { x: 16, y: 436, w: 532, h: 308 }, D = { x: 572, y: 436, w: 532, h: 308 }, SH = { w: 330, h: 206 }, K = .62, MAX = 11;
    var S, logs = [], g = null, clock = 0, total = 0;
    function reset() { S = { cells: meshCells(A.x, A.y, A.x + A.w, A.y + A.h, 34, 0).filter(function (m) { return m.x > A.x - 20 && m.x < A.x + A.w + 20 && m.y > A.y - 20 && m.y < A.y + A.h + 20; }), held: [], down: [], sw: [470, 330], tz: [1040, 336], sh: { x: B.x + 90, y: B.y + 56, on: 0 }, mv: 0, d1: false, msg: '면봉과 핀셋을 끌어 세포를 옮겨요', mt: 4 }; g = null; }
    reset();
    function say(m) { S.msg = m; S.mt = 3.2; }
    function down(x, y) { if (Math.hypot(x - S.sw[0] - 50, y - S.sw[1] + 60) < 86) { g = { t: 's', ox: S.sw[0] - x, oy: S.sw[1] - y, x: x, y: y }; return true; } if (Math.hypot(x - S.tz[0] - 40, y - S.tz[1] + 60) < 86) { g = { t: 't', ox: S.tz[0] - x, oy: S.tz[1] - y, x: x, y: y }; return true; } return false; }
    function move(x, y) {
      if (!g) return; var d = Math.hypot(x - g.x, y - g.y); g.x = x; g.y = y; var tx = cl(x + g.ox, 10, W - 90), ty = cl(y + g.oy, 60, H - 14);
      if (g.t === 's') { S.sw = [tx, ty]; if (inb(tx, ty, A) && S.held.length + S.down.length < MAX) { S.mv += d; if (S.mv > 26) { var best = null, bd = 44; S.cells.forEach(function (m) { if (m.x < A.x + 20 || m.x > A.x + A.w - 20 || m.y < A.y + 20 || m.y > A.y + A.h - 20) return; var q = Math.hypot(m.x - tx, m.y - ty); if (!m.off && q < bd) { bd = q; best = m; } }); if (best) { best.off = true; S.held.push(best); S.mv = 0; if (S.held.length === MAX) say('면봉에 세포가 묻었어요. 아래 받침 유리에 문질러요'); } } }
        else if (inb(tx, ty, C) && S.held.length) { S.mv += d; if (S.mv > 30) { S.mv = 0; var m = S.held.shift(); S.down.push({ m: m, x: cl(tx + (hs(m.id) - .5) * 60, C.x + 44, C.x + C.w - 44), y: cl(ty + (hs(m.id * 3) - .5) * 60, C.y + 44, C.y + C.h - 40), r: hs(m.id * 5) * TAU }); if (!S.held.length && !S.d1) { S.d1 = true; total |= 1; logs.push('면봉 · 볼 안쪽에서 <b>떨어진 세포 ' + S.down.length + '개</b>만 묻어 받침 유리에 흩어졌어요'); say('위쪽 볼 안쪽 표면과 비교해 봐요'); } } }
        else if (inb(tx, ty, B)) say('양파 표피는 핀셋으로 벗겨요'); }
      else { S.tz = [tx, ty]; if (!S.sh.on && tx > S.sh.x && tx < S.sh.x + SH.w && ty > S.sh.y && ty < S.sh.y + SH.h) { S.sh.on = 1; S.sh.ox = S.sh.x - tx; S.sh.oy = S.sh.y - ty; say('한 겹이 통째로 벗겨졌어요. 받침 유리로 옮겨요'); } if (S.sh.on === 1) { S.sh.x = tx + S.sh.ox; S.sh.y = ty + S.sh.oy; } }
    }
    function up() { if (!g) return; var G = g; g = null; if (G.t === 't' && S.sh.on === 1) { var mx = S.sh.x + SH.w / 2, my = S.sh.y + SH.h / 2; if (inb(mx, my, D)) { S.sh.on = 2; S.sh.x = cl(S.sh.x, D.x + 14, D.x + D.w - SH.w - 14); S.sh.y = cl(S.sh.y, D.y + 44, D.y + D.h - SH.h - 10); total |= 2; logs.push('핀셋 · 양파 표피 <b>한 겹이 통째로</b> 벗겨져 세포가 이어진 채 옮겨졌어요'); } } }
    function step(dt) { clock += dt; if (S.mt > 0) S.mt -= dt; }
    function sheet(c, x, y, ex) { c.save(); c.translate(x, y); c.beginPath(); c.moveTo(0, 8); for (var i = 1; i <= 11; i++) c.lineTo(i * SH.w / 11, (i % 2) * 7); for (i = 1; i <= 7; i++) c.lineTo(SH.w - (i % 2) * 8, i * SH.h / 7); for (i = 10; i >= 0; i--) c.lineTo(i * SH.w / 11, SH.h - (i % 2) * 7); c.closePath(); if (ex) { c.fillStyle = '#b8c29a'; c.fill(); c.strokeStyle = '#8d9870'; c.lineWidth = 3; c.setLineDash([9, 7]); c.stroke(); c.setLineDash([]); c.restore(); return; } c.save(); c.clip(); c.fillStyle = '#f1efdc'; c.fillRect(0, 0, SH.w, SH.h); c.scale(K, K); c.translate(130, 90); onion(c, -130, -90, SH.w / K - 130, SH.h / K - 90, K * 1.2, 1); c.restore(); c.strokeStyle = 'rgba(120,60,72,.7)'; c.lineWidth = 2; c.stroke(); c.restore(); }
    function draw(c) {
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, W, H);
      txt(c, '볼 안쪽 표면', A.x + 8, 38, '#ffd0c8', 24, 'left', 900); txt(c, '양파 비늘잎 안쪽 표면', B.x + 8, 38, '#e4ecc8', 24, 'left', 900);
      c.save(); rr(c, A.x, A.y, A.w, A.h, 16); c.clip(); c.fillStyle = '#c9756d'; c.fillRect(A.x, A.y, A.w, A.h); meshCells(A.x, A.y, A.x + A.w, A.y + A.h, 30, 31).forEach(function (m) { pathP(c, m.p); c.fillStyle = m.id % 2 ? '#c97a72' : '#c2716a'; c.fill(); c.strokeStyle = 'rgba(140,62,58,.6)'; c.lineWidth = 1.5; c.stroke(); }); S.cells.forEach(function (m) { if (!m.off) tissue(c, m); }); c.restore();
      c.save(); rr(c, B.x, B.y, B.w, B.h, 16); c.clip(); c.fillStyle = '#e9ebd2'; c.fillRect(B.x, B.y, B.w, B.h); c.save(); c.translate(B.x + 90, B.y + 56); c.scale(K, K); c.translate(130, 90); onion(c, -290, -200, B.w / K, B.h / K, K * 1.2, 1); c.restore(); if (S.sh.on) sheet(c, B.x + 90, B.y + 56, true); c.restore();
      [[C, '받침 유리'], [D, '받침 유리']].forEach(function (q) { var b = q[0]; c.fillStyle = 'rgba(196,226,240,.16)'; rr(c, b.x, b.y, b.w, b.h, 14); c.fill(); c.strokeStyle = 'rgba(232,246,255,.8)'; c.lineWidth = 2.5; c.stroke(); txt(c, q[1], b.x + 14, b.y + 32, '#dcebf5', 20, 'left', 800); });
      S.down.forEach(function (d) { c.save(); c.translate(d.x, d.y); c.rotate(d.r); c.translate(-d.m.x, -d.m.y); tissue(c, d.m); c.restore(); });
      if (S.sh.on) sheet(c, S.sh.x, S.sh.y);
      swab(c, S.sw[0], S.sw[1], false); S.held.forEach(function (m, i) { c.save(); c.translate(S.sw[0] + (hs(i) - .5) * 22, S.sw[1] - 12 + (hs(i * 3) - .5) * 26); c.rotate(i); c.scale(.42, .42); c.translate(-m.x, -m.y); tissue(c, m); c.restore(); });
      tweezers(c, S.tz[0], S.tz[1], S.sh.on !== 1);
      [A.x + 40, B.x + B.w - 40].forEach(function (x) { c.strokeStyle = '#aeb8c6'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, 382); c.lineTo(x, 420); c.moveTo(x - 9, 411); c.lineTo(x, 421); c.lineTo(x + 9, 411); c.stroke(); });
      if (S.mt > 0) pill(c, S.msg, W / 2, 411, '#ffe27a', 19);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: (total & 1) + (total >> 1 & 1) }; }, _: function () { return S; } };
  }

  window.LF1 = { createSlide: createSlide, createScope: createScope, createPeel: createPeel, field: field, onion: onion, cheekCell: cheekCell, cheekPts: cheekPts, airbub: airbub, amoeba: amoeba, meshCells: meshCells, tissue: tissue, skin: skin, hs: hs, rpoly: rpoly, nucleus: nucleus, swab: swab, rr: rr };
})();
