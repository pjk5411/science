/* 지권의 변화 2차시 「광물의 특성」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   CR2.createStreak  : 색과 조흔색 — 광물 조각을 조흔판에 끌어 긁으면 지나간 길에 광물 가루(조흔)가 남음. 「암석 속 광물」과 「색이 여러 가지인 석영」 두 묶음.
   CR2.createScratch : 굳기 — 석영과 방해석을 서로 문지름. 문지른 만큼 흠집·가루가 생기고, 가루를 닦으면 흠집만 남음.
   CR2.createTest    : 염산 반응과 자성 — 보안경·장갑을 쓰고 묽은 염산을 떨어뜨림 / 광물을 클립에 가져감. 결과가 아래 표에 차례로 쌓임.
   과학 약속
   - 조흔색: 석영·방해석·장석·흑운모 흰색, 자철석 검은색, 적철석 적갈색. 석영은 겉색이 여러 가지여도 조흔색은 흰색.
     (석영은 조흔판보다 단단해 가루가 아주 적게 남음 → 흐리게 그림)
   - 굳기: 지도서 유의점대로 석영과 방해석의 상대적 비교만. 석영이 방해석보다 단단함(방해석에 흠집). 방해석으로 석영을 문지르면 흰 가루가 묻을 뿐 흠집 없음.
   - 염산 반응: 다섯 광물 중 방해석만 거품(이산화 탄소 기체). 자성: 자철석만 클립을 끌어당김(적철석은 끌어당기지 않음).
   - 색만으로 구분하지 않고 이름·글을 함께 씀. 광물 모양·크기는 그림으로 단순하게.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2, F = 'px Pretendard Variable, Pretendard, system-ui';
  function rr(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + F; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function fit(c, s, x, y, mw, col, px, al, wt) { var p = px || 20; c.font = (wt || 700) + ' ' + p + F; while (p > 11 && c.measureText(s).width > mw) { p--; c.font = (wt || 700) + ' ' + p + F; } txt(c, s, x, y, col, p, al, wt); }
  function pill(c, s, x, y, col, px, bg) { px = px || 19; c.font = '800 ' + px + F; var w = c.measureText(s).width + 30; c.fillStyle = bg || 'rgba(10,14,22,.9)'; rr(c, x - w / 2, y - px * 1.25, w, px * 1.9, 12); c.fill(); txt(c, s, x, y, col, px, 'center', 800); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function hs(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function btn(c, b, s, on, col) { rr(c, b.x, b.y, b.w, b.h, 14); c.fillStyle = on ? (col || '#0a84ff') : '#1c2733'; c.fill(); c.strokeStyle = on ? '#9fd3ff' : '#4a5a6c'; c.lineWidth = 2.5; c.stroke(); fit(c, s, b.x + b.w / 2, b.y + b.h / 2 + 8, b.w - 18, '#fff', 21, 'center', 800); }
  function inB(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function rgb(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  function shade(h, f, a) { var v = rgb(h).map(function (k) { return Math.round(f >= 0 ? k + (255 - k) * f : k * (1 + f)); }); return 'rgba(' + v[0] + ',' + v[1] + ',' + v[2] + ',' + (a == null ? 1 : a) + ')'; }

  /* ================= 광물 자료 ================= */
  var M = {
    quartz: { n: '석영', col: '#d3e0e8', sty: 'glass', cn: '무색·흰색', st: '#fbfbf8', sn: '흰색', faint: true },
    calcite: { n: '방해석', col: '#e4e2d4', sty: 'cleave', cn: '무색·흰색', st: '#fdfdfb', sn: '흰색' },
    feld: { n: '장석', col: '#e3b8a6', sty: 'cleave', cn: '분홍색·흰색', st: '#fdfbf9', sn: '흰색' },
    biotite: { n: '흑운모', col: '#342e29', sty: 'flaky', cn: '검은색', st: '#f4f2ee', sn: '흰색' },
    magnetite: { n: '자철석', col: '#35373c', sty: 'metal', cn: '검은색', st: '#1f1e20', sn: '검은색' },
    hematite: { n: '적철석', col: '#3c3538', sty: 'metal', cn: '검은색', st: '#93311f', sn: '적갈색' },
    gold: { n: '금', col: '#dfae32', sty: 'gold', cn: '노란색', st: '#e2b63b', sn: '노란색' },
    pyrite: { n: '황철석', col: '#cfae46', sty: 'gold', cn: '노란색', st: '#232c24', sn: '검은색' },
    hornblende: { n: '각섬석', col: '#263029', sty: 'cleave', cn: '검은색', st: '#f4f2ee', sn: '흰색' },
    augite: { n: '휘석', col: '#3b3d2b', sty: 'cleave', cn: '검은색', st: '#f4f2ee', sn: '흰색' },
    olivine: { n: '감람석', col: '#667d2c', sty: 'glass', cn: '녹색', st: '#fbfbf8', sn: '흰색' },
    q0: { n: '석영 (무색)', col: '#d6e6f0', sty: 'glass', cn: '무색', st: '#fbfbf8', sn: '흰색', faint: true },
    q1: { n: '석영 (흰색)', col: '#eceae2', sty: 'glass', cn: '흰색', st: '#fbfbf8', sn: '흰색', faint: true },
    q2: { n: '석영 (보라색)', col: '#8d63b5', sty: 'glass', cn: '보라색', st: '#fbfbf8', sn: '흰색', faint: true },
    q3: { n: '석영 (갈색)', col: '#7b6352', sty: 'glass', cn: '갈색', st: '#fbfbf8', sn: '흰색', faint: true },
    q4: { n: '석영 (분홍색)', col: '#dc9ba8', sty: 'glass', cn: '분홍색', st: '#fbfbf8', sn: '흰색', faint: true }
  };

  /* ================= 그림 도구 ================= */
  /* ================= 입체 그림 (화소마다 빛 계산) =================
     광물 = 평면 여러 장으로 둘러싼 입체. 화소마다 어느 면이 보이는지 구해 왼쪽 위 빛으로 명암·반사를 계산하고,
     광물마다 다른 결(쪼개짐 선, 얇은 층, 금속 반짝임, 유리 같은 속비침)을 입힌다. 한 번 그린 것은 저장해 다시 씀. */
  function hs3(x, y, z) { var h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  function sm(t) { return t * t * (3 - 2 * t); }
  function vn(x, y, z) { var ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z), fx = sm(x - ix), fy = sm(y - iy), fz = sm(z - iz);
    function L(a, b, t) { return a + (b - a) * t; }
    return L(L(L(hs3(ix, iy, iz), hs3(ix + 1, iy, iz), fx), L(hs3(ix, iy + 1, iz), hs3(ix + 1, iy + 1, iz), fx), fy), L(L(hs3(ix, iy, iz + 1), hs3(ix + 1, iy, iz + 1), fx), L(hs3(ix, iy + 1, iz + 1), hs3(ix + 1, iy + 1, iz + 1), fx), fy), fz); }
  function fbm(x, y, z) { return vn(x, y, z) * .55 + vn(x * 2.1, y * 2.1, z * 2.1) * .3 + vn(x * 4.3, y * 4.3, z * 4.3) * .15; }
  function norm(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  var LIT = norm([-.5, -.66, .56]), HALF = norm([LIT[0], LIT[1], LIT[2] + 1]);
  function newCv(w, h) { var cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; }
  /* 평면 목록 만들기: [nx,ny,nz,d] (광물 좌표: y 가 위) */
  function sphereN(i, n, seed) { var y = 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996 + seed; return norm([Math.cos(a) * r + (hs(seed * 7 + i) - .5) * .35, y + (hs(seed * 3 + i * 5) - .5) * .35, Math.sin(a) * r + (hs(seed + i * 11) - .5) * .35]); }
  function blob(n, seed, sx, sy, sz, rough) { var P = []; for (var i = 0; i < n; i++) { var v = sphereN(i, n, seed), e = Math.sqrt(v[0] * v[0] * sx * sx + v[1] * v[1] * sy * sy + v[2] * v[2] * sz * sz); P.push([v[0], v[1], v[2], e * (1 - rough / 2 + rough * hs(seed * 13 + i * 3))]); } return P; }
  function ring(k, ny, d, off, P) { for (var i = 0; i < k; i++) { var a = i / k * TAU + off, v = norm([Math.cos(a), ny, Math.sin(a)]); P.push([v[0], v[1], v[2], d * (.95 + .1 * hs(i * 17 + k))]); } }
  function shapeOf(key, seed) {
    var P = [], yaw = .5 + hs(seed) * .5, pitch = .5, roll = 0, v;
    if (key === 'crystal') { ring(6, 0, .46, 0, P); ring(6, 1.1, .92, 0, P); P.push([0, -1, 0, 1.05]); pitch = .25; roll = 0; }
    else if (key === 'quartz' || key.charAt(0) === 'q') { ring(6, 0, .72, 0, P); ring(6, 1.05, .98, 0, P); P.push(norm([.25, -1, .12]).concat(.7)); P.push(norm([-.7, .2, .68]).concat(.86)); roll = -.72; pitch = .42; yaw = .32 + hs(seed) * .25; }
    else if (key === 'calcite') { var A = [[1, .28, 0], [-.3, 1, .12], [-.12, .2, 1]]; A.forEach(function (n, i) { var u = norm(n), d = [.72, .55, .6][i]; P.push([u[0], u[1], u[2], d]); P.push([-u[0], -u[1], -u[2], d]); }); yaw = .62; pitch = .48; roll = -.08; }
    else if (key === 'feld') { [[1, 0, 0, .9], [-1, 0, 0, .88], [0, 1, 0, .66], [0, -1, 0, .66], [0, 0, 1, .7], [0, 0, -1, .7], [.7, .72, 0, .92], [-.55, .2, .8, .9], [.6, -.55, .55, .98]].forEach(function (n) { var u = norm(n); P.push([u[0], u[1], u[2], n[3]]); }); yaw = .55; roll = .1; }
    else if (key === 'biotite') { ring(6, 0, 1, .3, P); P.push([0, 1, 0, .42]); P.push([0, -1, 0, .42]); P.push(norm([.5, 1, .3]).concat(.72)); pitch = .62; yaw = .2; roll = -.12; }
    else if (key === 'magnetite') { for (var i = 0; i < 8; i++) { v = norm([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]); P.push([v[0], v[1], v[2], .68 + .06 * hs(i + seed)]); } P = P.concat(blob(10, seed + 2, 1.12, 1, 1.05, .14)); yaw = .7; pitch = .5; roll = .12; }
    else if (key === 'hematite') { P = blob(30, seed, 1.1, .82, .95, .2); }
    else if (key === 'gold') { P = blob(44, seed, 1.14, .8, .9, .26); }
    else if (key === 'pyrite') { [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(function (n) { P.push([n[0], n[1], n[2], .68]); }); yaw = .68; pitch = .55; roll = -.1; }
    else if (key === 'hornblende') { ring(6, 0, .52, .2, P); P.push(norm([.5, 1, 0]).concat(1.02)); P.push(norm([-.6, 1, .2]).concat(.98)); P.push([0, -1, 0, .9]); roll = -.85; pitch = .35; }
    else if (key === 'augite') { ring(8, 0, .7, .1, P); P.push(norm([.6, 1, 0]).concat(.9)); P.push(norm([-.6, 1, 0]).concat(.9)); P.push([0, -1, 0, .76]); roll = -.5; pitch = .4; }
    else if (key === 'olivine') { P = blob(20, seed + 4, 1.06, .86, .92, .2); }
    else if (key === 'diamond') { P.push([0, 1, 0, .42]); P.push([0, -1, 0, .92]); for (var j = 0; j < 8; j++) { var a = j / 8 * TAU; v = norm([Math.cos(a), 1.15, Math.sin(a)]); P.push([v[0], v[1], v[2], .76]); v = norm([Math.cos(a + TAU / 16), -.95, Math.sin(a + TAU / 16)]); P.push([v[0], v[1], v[2], .68]); } ring(16, 0, 1, 0, P); pitch = .32; yaw = .13; }
    else if (key === 'granite') { P = blob(34, seed, 1.16, .9, .9, .22); pitch = .35; }
    else if (key === 'rock') { P = blob(26, seed, 1.3, .5, .8, .24); pitch = .3; }
    else { P = blob(18, seed, 1.08, .84, .9, .22); }
    return { P: P, yaw: yaw, pitch: pitch, roll: roll };
  }
  function hex(c) { return rgb(c); }
  /* 화강암 알갱이(3차원 보로노이): 0 석영 · 1 장석(분홍) · 2 장석(흰) · 3 흑운모 */
  function cell3(x, y, z) { var ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z), d1 = 9, d2 = 9, id = 0;
    for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) for (var c = -1; c <= 1; c++) { var h = hs3(ix + a, iy + b, iz + c), px = ix + a + h, py = iy + b + hs3(iy + b, iz + c, ix + a), pz = iz + c + hs3(iz + c, ix + a, iy + b), d = (x - px) * (x - px) + (y - py) * (y - py) + (z - pz) * (z - pz); if (d < d1) { d2 = d1; d1 = d; id = h; } else if (d < d2) d2 = d; }
    return [Math.floor(hs3(Math.floor(id * 9973), 7, 3) * 8), Math.sqrt(d2) - Math.sqrt(d1), id]; }
  /* 2차원 보로노이 (동굴 벽 돌덩이) */
  function cell2(x, y, seed) { var ix = Math.floor(x), iy = Math.floor(y), d1 = 9, d2 = 9, id = 0;
    for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) { var h = hs3(ix + a, iy + b, seed | 0), px = ix + a + h, py = iy + b + hs3(iy + b, ix + a, 11), d = (x - px) * (x - px) + (y - py) * (y - py); if (d < d1) { d2 = d1; d1 = d; id = h; } else if (d < d2) d2 = d; }
    return [0, Math.sqrt(d2) - Math.sqrt(d1), id]; }
  var GRAIN = [[[196, 204, 210], .8, 80], [[214, 160, 142], .3, 30], [[232, 224, 214], .3, 30], [[36, 31, 28], .9, 60]], GMAP = [0, 0, 1, 1, 1, 2, 2, 3];
  /* 화소 한 점의 색·반사 */
  function material(key, col, p, n, face, seed) {
    var x = p[0], y = p[1], z = p[2], m = { c: col, ks: .25, sh: 24, metal: 0, rim: 0, bump: .12, bf: 7 }, f = fbm(x * 3 + seed, y * 3, z * 3), g;
    if (key === 'quartz' || key.charAt(0) === 'q' || key === 'crystal' || key === 'olivine') {
      var cl2 = fbm(x * 2.2 - seed, y * 1.6, z * 2.2), vein = Math.abs((x * .8 + y * .35 + z * .45) * 2.6 + vn(x * 2, y * 2, z * 2) * 1.6 % 1 - .9), k = (cl2 - .5) * .6 + (vein < .05 ? .22 : 0);
      m.c = col.map(function (v) { return k > 0 ? v + (255 - v) * k : v * (1 + k); }); m.ks = .55; m.sh = 70; m.rim = .5; m.bump = .035; m.glass = 1;
    } else if (key === 'calcite') {
      var t1 = (x * .9 + y * .45 + z * .1) * 3.1 + vn(z * 2, x * 2, y) * .25, t2 = (z * .95 + y * .3 - x * .2) * 2.6, ln = Math.min(Math.abs(t1 - Math.round(t1)), Math.abs(t2 - Math.round(t2))), q = (f - .5) * .34 - .07 + (ln < .018 ? -.1 : ln < .045 ? .14 : 0);
      m.c = col.map(function (v, i) { return (q > 0 ? v + (255 - v) * q : v * (1 + q)) - (i === 2 ? (f - .5) * 16 : 0); }); m.ks = .4; m.sh = 55; m.rim = .25; m.bump = .07; m.glass = .6;
    } else if (key === 'feld') {
      g = vn(x * 2.2 + fbm(x * 3, y * 3, z * 3) * 2, y * 9 + x * 4, z * 2.2); var w = g > .66 ? (g - .66) * 1.7 : 0, t3 = (y * .9 + x * .35) * 5, l3 = Math.abs(t3 - Math.round(t3)), q3 = (f - .5) * .3 + (l3 < .03 ? -.14 : 0);
      m.c = col.map(function (v) { var u = q3 > 0 ? v + (255 - v) * q3 : v * (1 + q3); return u + (250 - u) * w; }); m.ks = .42; m.sh = 34; m.bump = .14;
    } else if (key === 'biotite') {
      var lay = y * 26 + vn(x * 2, y * 4, z * 2) * 3, l4 = Math.abs(lay - Math.round(lay)), top = hs3(Math.round(lay), 3, seed);
      var k4 = (l4 < .12 ? -.45 : top > .78 ? .35 : top * .12) + (f - .5) * .4; m.c = [col[0] * (1 + k4) + (k4 > .25 ? 30 : 0), col[1] * (1 + k4) + (k4 > .25 ? 18 : 0), col[2] * (1 + k4)]; m.ks = .9; m.sh = 38; m.bump = .08;
    } else if (key === 'magnetite') {
      m.c = col.map(function (v) { return v * (.92 + .22 * f); }); m.metal = .8; m.ks = .75; m.sh = 30; m.bump = .1; m.bf = 8;
    } else if (key === 'hematite') {
      var red = Math.max(0, fbm(x * 1.8, y * 1.8 + seed, z * 1.8) - .5) * 1.7; m.c = [col[0] * (.9 + .25 * f) + 58 * red, col[1] * (.9 + .25 * f) + 10 * red, col[2] * (.9 + .25 * f) + 4 * red]; m.metal = .4; m.ks = .35; m.sh = 16; m.bump = .24; m.bf = 7;
    } else if (key === 'gold' || key === 'pyrite') {
      var st = key === 'pyrite' ? Math.sin((face < 2 ? y : face < 4 ? z : x) * 46) * .08 : 0; m.c = col.map(function (v) { return v * (.95 + .12 * f + st); }); m.metal = .7; m.ks = .75; m.sh = 22; m.bump = key === 'gold' ? .2 : .03; m.bf = 5;
    } else if (key === 'hornblende' || key === 'augite') {
      var t5 = (x * .8 + z * .6) * (key === 'augite' ? 7 : 10), l5 = Math.abs(t5 - Math.round(t5)), q5 = (f - .5) * .5 + (l5 < .05 ? -.3 : l5 < .1 ? .3 : 0); m.c = col.map(function (v) { return v * (1 + q5); }); m.ks = .65; m.sh = 40; m.bump = .14;
    } else if (key === 'diamond') {
      var hue = hs(face * 7.3 + 1), lum = .72 + .55 * hs(face * 3.1 + 2) + (vn(x * 5, y * 5, z * 5) - .5) * .5; m.c = [(205 + 45 * (hue > .66 ? 1 : 0)) * lum, (228 + 20 * (hue > .33 && hue <= .66 ? 1 : 0)) * lum, 255 * lum]; m.ks = 1.3; m.sh = 110; m.rim = .5; m.bump = 0;
    } else if (key === 'granite') {
      var wx = (vn(x * 7, y * 7, z * 7) - .5) * .2 + (vn(x * 17, y * 17, z * 17) - .5) * .09, gc = cell3((x + wx) * 8.6, (y - wx * .7) * 8.6, (z + wx * .5) * 8.6), T = GRAIN[GMAP[gc[0]]], sp8 = hs3(Math.floor(x * 70), Math.floor(y * 70), Math.floor(z * 70)), q6 = (gc[2] % .1) * 2.4 - .12 + (gc[1] < .05 ? -.1 : 0) + (vn(x * 19, y * 19, z * 19) - .5) * .34 + (vn(x * 47, y * 47, z * 47) - .5) * .22 + (sp8 > .97 ? -.3 : sp8 < .03 ? .28 : 0);
      m.c = T[0].map(function (v) { return v * (1 + q6); }); m.ks = T[1]; m.sh = T[2]; m.bump = .34; m.bf = 13;
    } else {
      m.c = col.map(function (v) { return v * (.9 + .2 * f); }); m.ks = .3; m.sh = 30; m.bump = .14; m.bf = 5;
    }
    return m;
  }
  var COL = { rock: '#7a6650', crystal: '#d6e6f0', diamond: '#e8f6ff', granite: '#bbaaa0' };
  var CACHE = {};
  function specimen(key, seed, RP) {
    var id = key + '|' + seed + '|' + RP; if (CACHE[id]) return CACHE[id];
    var base = M[key], skey = base || COL[key] ? key : 'plain', colHex = base ? base.col : COL[key] || key, col = hex(colHex);
    var S = shapeOf(skey, seed), cy = Math.cos(S.yaw), sy = Math.sin(S.yaw), cp = Math.cos(S.pitch), sp = Math.sin(S.pitch), cr = Math.cos(S.roll), sr = Math.sin(S.roll);
    function toView(v) { var x = v[0] * cy + v[2] * sy, z = -v[0] * sy + v[2] * cy, y = -v[1]; var y2 = y * cp + z * sp, z2 = -y * sp + z * cp; return [x * cr - y2 * sr, x * sr + y2 * cr, z2]; }
    var ex = toView([1, 0, 0]), ey = toView([0, 1, 0]), ez = toView([0, 0, 1]);
    var P = S.P.map(function (q) { var v = toView(q); return [v[0], v[1], v[2], q[3]]; });
    var W = Math.ceil(RP * 3), cv = newCv(W, W), c = cv.getContext('2d'), img = c.createImageData(W, W), D = img.data, maxV = -9, minV = 9, N = P.length;
    for (var py = 0; py < W; py++) {
      var v = (py + .5 - W / 2) / RP;
      for (var px = 0; px < W; px++) {
        var u = (px + .5 - W / 2) / RP, z1 = 9, z2 = 9, i1 = -1, i2 = -1, lo = -9, out = false;
        for (var i = 0; i < N; i++) { var q = P[i], t = q[3] - q[0] * u - q[1] * v; if (q[2] > 1e-4) { var z = t / q[2]; if (z < z1) { z2 = z1; i2 = i1; z1 = z; i1 = i; } else if (z < z2) { z2 = z; i2 = i; } } else if (q[2] < -1e-4) { var zz = t / q[2]; if (zz > lo) lo = zz; } else if (t < 0) { out = true; break; } }
        if (out || i1 < 0 || lo > z1) continue;
        var fc = P[i1], n = [fc[0], fc[1], fc[2]], hx = u * ex[0] + v * ex[1] + z1 * ex[2], hy = u * ey[0] + v * ey[1] + z1 * ey[2], hz = u * ez[0] + v * ez[1] + z1 * ez[2];
        var m = material(skey, col, [hx, hy, hz], n, i1, seed);
        if (m.bump) { var bf = m.bf, e = .09, h0 = fbm(hx * bf, hy * bf, hz * bf), gx = fbm((hx + e * ex[0]) * bf, (hy + e * ey[0]) * bf, (hz + e * ez[0]) * bf) - h0, gy = fbm((hx + e * ex[1]) * bf, (hy + e * ey[1]) * bf, (hz + e * ez[1]) * bf) - h0; n = norm([n[0] - gx * m.bump * 5, n[1] - gy * m.bump * 5, n[2]]); }
        var dif = Math.max(0, n[0] * LIT[0] + n[1] * LIT[1] + n[2] * LIT[2]), spc = Math.pow(Math.max(0, n[0] * HALF[0] + n[1] * HALF[1] + n[2] * HALF[2]), m.sh) * m.ks, light = .36 + .82 * dif, r, gg, b;
        if (m.metal) { var ry = 2 * n[2] * n[1], rx = 2 * n[2] * n[0], sky = cl(.55 - ry * .6 - rx * .2 + (vn(rx * 1.6 + 5, ry * 1.6, seed) - .5) * .25, 0, 1), k = m.metal; light = (1 - k) * light + k * (.34 + .52 * dif + .45 * sky * sky); r = m.c[0] * light + spc * (m.c[0] * .6 + 110); gg = m.c[1] * light + spc * (m.c[1] * .6 + 110); b = m.c[2] * light + spc * (m.c[2] * .6 + 110); }
        else { r = m.c[0] * light + spc * 235; gg = m.c[1] * light + spc * 240; b = m.c[2] * light + spc * 250; }
        if (m.rim) { var rm = Math.pow(1 - Math.abs(n[2]), 2) * m.rim * 190; r += rm * .8; gg += rm * .9; b += rm; }
        if (m.glass) { var through = Math.max(0, n[0] * -LIT[0] + n[1] * -LIT[1]) * 70 * m.glass; r += through * col[0] / 255; gg += through * col[1] / 255; b += through * col[2] / 255; }
        if (i2 >= 0 && z2 < 8) { var o = P[i2], ddx = -o[0] / o[2] + fc[0] / fc[2], ddy = -o[1] / o[2] + fc[1] / fc[2], dist = (z2 - z1) / (Math.hypot(ddx, ddy) || 1) * RP; if (dist < 2) { var ea = (2 - dist) / 2 * (dif > .25 ? .55 : .22), ec = dif > .25 ? 255 : 150; r += (ec - r) * ea; gg += (ec - gg) * ea; b += (ec - b) * ea; } }
        var ao = 1 - cl((v - .35) * .42, 0, .34), o4 = (py * W + px) * 4;
        D[o4] = r * ao; D[o4 + 1] = gg * ao; D[o4 + 2] = b * ao; D[o4 + 3] = 255;
        if (v > maxV) maxV = v; if (v < minV) minV = v;
      }
    }
    c.putImageData(img, 0, 0);
    return (CACHE[id] = { cv: cv, bottom: maxV, top: minV });
  }
  /* 광물·바위 하나를 그림: (x,y) 가운데, r 반지름 */
  function lump(c, x, y, r, key, seed, noShadow) {
    seed = seed || 1;
    var sp2 = specimen(key, seed, r > 165 ? 260 : r > 70 ? 170 : 96);
    if (!noShadow) { var sy2 = y + r * sp2.bottom * .95; c.save(); c.translate(x + r * .14, sy2); c.scale(1, .24); var g = c.createRadialGradient(0, 0, r * .2, 0, 0, r * 1.2); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(.65, 'rgba(0,0,0,.3)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r * 1.2, 0, TAU); c.fill(); c.restore(); }
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    c.drawImage(sp2.cv, x - r * 1.5, y - r * 1.5, r * 3, r * 3);
  }
  /* 돋보기 속 알갱이(경계가 들쭉날쭉한 보로노이). grainType: 0 석영 · 1 장석(분홍) · 2 장석(흰) · 3 흑운모 — 이름표 선이 맞는 알갱이를 가리키게 */
  function grain(x, y, seed) { var a = (vn(x * .045, y * .045, 7) - .5) * 30 + (vn(x * .13, y * .13, 8) - .5) * 12, b = (vn(x * .045, y * .045, 9) - .5) * 30 + (vn(x * .13, y * .13, 10) - .5) * 12; return cell3((x + a) / 42, (y + b) / 42, seed + .4); }
  function grainType(x, y, seed) { return GMAP[grain(x, y, seed || 0)[0]]; }
  /* 평평한 겉면 그림(조흔판·나무 탁자·동굴 벽·알갱이·광물 겉면) */
  function texture(kind, W, H, seed) {
    var id = 'T' + kind + '|' + W + '|' + H + '|' + (seed || 0); if (CACHE[id]) return CACHE[id];
    seed = seed || 0;
    var cv = newCv(W, H), c = cv.getContext('2d'), img = c.createImageData(W, H), D = img.data;
    function height(x, y) {
      if (kind === 'cave') { var wx = x + vn(x * .03, y * .03, 4) * 22, wy = y + vn(x * .03, y * .03, 9) * 22, k0 = cell2(wx / 58, wy / 46, seed); return Math.min(k0[1], .34) * 40 + fbm(x * .02 + seed, y * .02, 1.7) * 16 + vn(x * .11, y * .11, 3) * 3 + (k0[2] * 9 % 1) * 3; }
      if (kind === 'porcelain') return fbm(x * .14, y * .14, seed + 4) * 1.7 + vn(x * .7, y * .7, 8) * .55;
      if (kind === 'wood') return vn(x * .02, y * .3, seed) * 1.2;
      return 0;
    }
    var W2 = kind.indexOf('surf-') === 0 ? M[kind.slice(5)] : null, wc = W2 ? hex(W2.col) : null, V = null;
    if (kind === 'grains') V = function (x, y) { return grain(x, y, seed); };
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var r, g, b, nx = 0, ny = 0, nz = 1, ks = 0, sh = 20;
      if (kind === 'cave') {
        var h0 = height(x, y); nx = -(height(x + 2, y) - h0) * .55; ny = -(height(x, y + 2) - h0) * .55;
        var t = fbm(x * .006, y * .006, 5), t2 = vn(x * .05, y * .05, 6); r = 70 + 52 * t + 14 * t2; g = 54 + 38 * t + 12 * t2; b = 42 + 30 * t + 12 * t2; var sh2 = cl((h0 - 2) / 24, .32, 1); r *= sh2; g *= sh2; b *= sh2; ks = .12;
      } else if (kind === 'porcelain') {
        var p0 = height(x, y); nx = -(height(x + 1, y) - p0) * .55; ny = -(height(x, y + 1) - p0) * .55;
        var sp3 = hs3(x, y, 7), tn = (fbm(x * .02, y * .02, 2) - .5) * 16; r = 224 + tn; g = 220 + tn; b = 209 + tn; if (sp3 > .992) { r -= 55; g -= 55; b -= 55; }
      } else if (kind === 'wood') {
        var vv = y * .075 + fbm(x * .006, y * .04, seed) * 4.2, ring2 = vv - Math.floor(vv), k2 = ring2 < .5 ? ring2 * 2 : (1 - ring2) * 2, fine = vn(x * .05, y * 1.3, 3) - .5; r = 96 + 46 * k2 + 26 * fine; g = 64 + 32 * k2 + 18 * fine; b = 40 + 20 * k2 + 12 * fine; ks = .2; sh = 12;
      } else if (kind === 'grains') {
        var gc = V(x, y), T = GRAIN[GMAP[gc[0]]], q = (gc[2] % .1) * 2.2 - .11 + (vn(x * .09, y * .09, 3) - .5) * .28 + (vn(x * .28, y * .28, 4) - .5) * .2 + (vn(x * .55, y * .55, 5) > .82 ? -.16 : 0) + (gc[1] < .035 ? -.16 : 0), ti = gc[2] * 97 % 1, ti2 = gc[2] * 53 % 1;
        r = T[0][0] * (1 + q); g = T[0][1] * (1 + q); b = T[0][2] * (1 + q); nx = (ti - .5) * .9 + (vn(x * .09, y * .09, 1) - .5) * .5; ny = (ti2 - .5) * .9 + (vn(x * .09, y * .09, 2) - .5) * .5; if (gc[1] < .09) { nx *= 1.8; ny *= 1.8; } ks = T[1]; sh = T[2];
      } else {
        var m = material(kind.slice(5), wc, [x / 190 - 1, 1 - y / 190, (x + y) / 900], [0, 0, 1], 0, 3); r = m.c[0]; g = m.c[1]; b = m.c[2]; var f0 = fbm(x * .05, y * .05, 4); nx = -(fbm((x + 3) * .05, y * .05, 4) - f0) * 1.6; ny = -(fbm(x * .05, (y + 3) * .05, 4) - f0) * 1.6; ks = m.ks; sh = m.sh;
      }
      var n = norm([nx, ny, nz]), dif = Math.max(0, n[0] * LIT[0] + n[1] * LIT[1] + n[2] * LIT[2]), spc = ks ? Math.pow(Math.max(0, n[0] * HALF[0] + n[1] * HALF[1] + n[2] * HALF[2]), sh) * ks * 200 : 0, li = kind === 'cave' ? .25 + 1.15 * dif : .5 + .85 * dif, o = (y * W + x) * 4;
      D[o] = r * li + spc; D[o + 1] = g * li + spc; D[o + 2] = b * li + spc; D[o + 3] = 255;
    }
    c.putImageData(img, 0, 0);
    return (CACHE[id] = cv);
  }
  /* 조흔판: 유약을 바르지 않은 도자기 판 */
  function plate(c, x, y, w, h) {
    c.save(); c.fillStyle = 'rgba(0,0,0,.45)'; rr(c, x + 9, y + 18, w, h, 22); c.fill();
    var side = c.createLinearGradient(0, y + h - 20, 0, y + h + 14); side.addColorStop(0, '#c9c4b5'); side.addColorStop(1, '#8f8a7c'); c.fillStyle = side; rr(c, x, y + 12, w, h, 22); c.fill();
    rr(c, x, y, w, h, 22); c.clip(); c.drawImage(texture('porcelain', 380, 212, 1), x, y, w, h);
    var g = c.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, 'rgba(255,255,255,.22)'); g.addColorStop(.55, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(90,82,60,.2)'); c.fillStyle = g; c.fillRect(x, y, w, h); c.restore();
    c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 2; rr(c, x + 1, y + 1, w - 2, h - 2, 21); c.stroke();
  }
  /* 광물 가루 자국 한 토막 */
  function powder(c, x0, y0, x1, y1, key, seed) {
    var m = M[key], n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 3));
    for (var i = 0; i < n; i++) {
      var u = (i + 1) / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u, K = m.faint ? 4 : 9;
      for (var k = 0; k < K; k++) {
        var h1 = hs(seed + i * 17 + k * 3), h2 = hs(seed * 1.7 + i * 5 + k * 13), a = h1 * TAU, d = h2 * h2 * 13, r = .8 + 2.4 * hs(seed + k * 7 + i);
        if (m.sn === '흰색') { dot(c, x + Math.cos(a) * d + 1.4, y + Math.sin(a) * d + 1.8, r, 'rgba(120,110,92,' + (m.faint ? .14 : .2) + ')'); dot(c, x + Math.cos(a) * d, y + Math.sin(a) * d, r, 'rgba(255,255,255,' + (m.faint ? .7 : .95) + ')'); }
        else dot(c, x + Math.cos(a) * d, y + Math.sin(a) * d, r, shade(m.st, (h1 - .5) * .18, .62));
      }
    }
  }
  function swatch(col) { return '<span style="display:inline-block;width:22px;height:22px;border-radius:6px;vertical-align:-3px;margin:0 6px 0 2px;background:' + col + ';border:2px solid rgba(255,255,255,.7)"></span>'; }
  /* 클립 */
  function clip(c, x, y, a, s) {
    c.save(); c.translate(x, y); c.rotate(a); c.scale(s || 1, s || 1); c.lineCap = 'round'; c.lineJoin = 'round';
    function path() { c.beginPath(); c.moveTo(-10, -5); c.lineTo(14, -5); c.arc(14, 0, 5, -Math.PI / 2, Math.PI / 2); c.lineTo(-18, 5); c.arc(-18, -2, 7, Math.PI / 2, Math.PI * 1.5); c.lineTo(17, -9); c.arc(17, 0, 9, -Math.PI / 2, Math.PI / 2); c.lineTo(-8, 9); }
    c.strokeStyle = '#59636f'; c.lineWidth = 4.2; path(); c.stroke(); c.strokeStyle = '#cfd8e2'; c.lineWidth = 2.2; path(); c.stroke(); c.restore();
  }

  function backdrop(c, w, h) { var g = c.createRadialGradient(w * .45, h * .3, 40, w * .5, h * .5, w * .75); g.addColorStop(0, '#24344a'); g.addColorStop(1, '#0a111b'); c.fillStyle = g; c.fillRect(0, 0, w, h); }
  /* ================= 1) 색과 조흔색 ================= */
  function createStreak() {
    var W = 1120, H = 760, PX = 24, PY = 216, PW = 760, PH = 424, NEED = 160;
    var SETS = [['quartz', 'calcite', 'feld', 'biotite', 'magnetite', 'hematite'], ['q0', 'q1', 'q2', 'q3', 'q4']];
    var TABS = [{ x: 20, y: 12, w: 300, h: 56, n: '암석 속 광물' }, { x: 336, y: 12, w: 420, h: 56, n: '색이 여러 가지인 석영' }];
    var WIPE = { x: 830, y: 682, w: 266, h: 62 };
    var S, logs = [], clock = 0, layer = document.createElement('canvas');
    layer.width = PW * 2; layer.height = PH * 2; var lc = layer.getContext('2d');
    function home(set, i) { var n = SETS[set].length, gap = 1120 / n; return { x: gap * (i + .5), y: 124 }; }
    function mk(set) { return SETS[set].map(function (k, i) { var h = home(set, i); return { k: k, i: i, set: set, x: h.x, y: h.y, back: false }; }); }
    function wipe() { lc.setTransform(1, 0, 0, 1, 0, 0); lc.clearRect(0, 0, layer.width, layer.height); lc.setTransform(2, 0, 0, 2, 0, 0); S.dirty = false; }
    function reset() { S = { tab: 0, it: [mk(0), mk(1)], drag: null, len: {}, done: {}, cur: null, seed: 1, msg: '광물 조각을 끌어 조흔판에 대고 문질러 긁어요', mt: 6 }; wipe(); }
    function onPlate(x, y) { return x > PX + 14 && x < PX + PW - 14 && y > PY + 14 && y < PY + PH - 14; }
    function step(dt) {
      clock += dt; if (S.mt > 0) S.mt -= dt;
      S.it[S.tab].forEach(function (s) { if (!s.back) return; var h = home(s.set, s.i); s.x += (h.x - s.x) * Math.min(1, dt * 10); s.y += (h.y - s.y) * Math.min(1, dt * 10); if (Math.hypot(h.x - s.x, h.y - s.y) < 2) { s.x = h.x; s.y = h.y; s.back = false; } });
    }
    function down(x, y) {
      for (var t = 0; t < 2; t++) if (inB(TABS[t], x, y)) { if (S.tab !== t) { S.tab = t; S.cur = null; wipe(); S.msg = t ? '겉색이 서로 다른 석영을 하나씩 긁어 봐요' : '광물 조각을 끌어 조흔판에 긁어요'; S.mt = 4; } return false; }
      if (inB(WIPE, x, y)) { wipe(); S.msg = '조흔판을 깨끗이 닦았어요'; S.mt = 2.5; return false; }
      var list = S.it[S.tab];
      for (var i = 0; i < list.length; i++) { var s = list[i]; if (Math.hypot(x - s.x, y - s.y) < 62) { S.drag = { s: s, dx: s.x - x, dy: s.y - y, px: null, py: null }; s.back = false; S.cur = s.k; return true; } }
      return false;
    }
    function move(x, y) {
      var d = S.drag; if (!d) return; var s = d.s; s.x = cl(x + d.dx, 50, W - 50); s.y = cl(y + d.dy, 50, H - 60);
      /* 광물 조각의 아래쪽 끝이 판에 닿아 긁힘 */
      var tx = s.x, ty = s.y + 40;
      if (onPlate(tx, ty)) {
        if (d.px != null) {
          var seg = Math.hypot(tx - d.px, ty - d.py);
          if (seg >= 2) {
            S.seed++; powder(lc, d.px - PX, d.py - PY, tx - PX, ty - PY, s.k, S.seed * 7.3); S.dirty = true;
            S.len[s.k] = (S.len[s.k] || 0) + Math.min(seg, 60); d.px = tx; d.py = ty;
            if (!S.done[s.k] && S.len[s.k] >= NEED) { S.done[s.k] = 1; var m = M[s.k]; logs.push('<b>' + m.n + '</b> · 겉색 ' + swatch(m.col) + m.cn + ' → 가루 색 ' + swatch(m.st) + '<b>' + m.sn + '</b>'); }
          }
        } else { d.px = tx; d.py = ty; }
      } else d.px = null;
    }
    function up() { if (!S.drag) return; S.drag.s.back = true; S.drag = null; }
    function draw(c) {
      c.clearRect(0, 0, W, H); backdrop(c, W, H);
      TABS.forEach(function (b, t) { btn(c, b, (S.tab === t ? '● ' : '○ ') + b.n, S.tab === t); });
      c.fillStyle = '#1b2634'; rr(c, 10, 78, 1100, 122, 16); c.fill();
      var list = S.it[S.tab];
      list.forEach(function (s) { var h = home(s.set, s.i); fit(c, M[s.k].n, h.x, 196, 1100 / list.length - 10, '#dfe8f2', 19, 'center', 800); });
      plate(c, PX, PY, PW, PH);
      c.drawImage(layer, PX, PY, PW, PH);
      if (!S.dirty) txt(c, '조흔판', PX + PW / 2, PY + PH / 2 + 10, 'rgba(110,102,88,.75)', 30, 'center', 900);
      /* 오른쪽: 지금 긁는 광물 */
      var X = 806, Y = 216; c.fillStyle = '#16202c'; rr(c, X, Y, 296, 446, 16); c.fill();
      if (S.cur) {
        var m = M[S.cur];
        fit(c, m.n, X + 148, Y + 46, 270, '#fff', 30, 'center', 900);
        txt(c, '겉색', X + 24, Y + 96, '#a1a1a8', 20); lump(c, X + 90, Y + 170, 60, S.cur, list_seed(S.cur)); fit(c, m.cn, X + 215, Y + 178, 130, '#fff', 25, 'center', 800);
        txt(c, '가루 색 (조흔색)', X + 24, Y + 276, '#a1a1a8', 20);
        c.fillStyle = '#e4e0d4'; rr(c, X + 30, Y + 296, 120, 112, 14); c.fill();
        if (S.done[S.cur]) { powder(c, X + 56, Y + 376, X + 126, Y + 326, S.cur, 31); fit(c, m.sn, X + 219, Y + 362, 126, '#ffd60a', 30, 'center', 900); }
        else { txt(c, '?', X + 90, Y + 376, '#8a8474', 56, 'center', 900); txt(c, '더 긁어 봐요', X + 219, Y + 360, '#a1a1a8', 19, 'center'); }
      } else { txt(c, '광물 조각을', X + 148, Y + 200, '#a1a1a8', 24, 'center'); txt(c, '끌어 보세요', X + 148, Y + 240, '#a1a1a8', 24, 'center'); }
      btn(c, WIPE, '조흔판 닦기', false);
      list.forEach(function (s) { if (!S.drag || S.drag.s !== s) lump(c, s.x, s.y, 40, s.k, list_seed(s.k), Math.abs(s.y - 124) > 4); });
      if (S.drag) lump(c, S.drag.s.x, S.drag.s.y, 56, S.drag.s.k, list_seed(S.drag.s.k), true);
      if (S.mt > 0) pill(c, S.msg, 405, 716, '#ffe27a', 19);
      else txt(c, '광물 모양은 그림으로 단순하게 나타냈어요', 24, 724, '#6f7b88', 15, 'left', 700);
    }
    reset();
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: Object.keys(S.done).length }; }, _: function () { return S; } };
  }
  function list_seed(k) { return ({ quartz: 3, calcite: 8, feld: 14, biotite: 22, magnetite: 31, hematite: 47, gold: 55, pyrite: 63, q0: 3, q1: 11, q2: 19, q3: 27, q4: 39 })[k] || 5; }

  /* ================= 2) 굳기: 석영과 방해석 ================= */
  function createScratch() {
    var W = 1120, H = 760, R = 118, NEED = 260;
    var HOME = { quartz: [270, 208], calcite: [850, 208] };
    var WIPE = { x: 452, y: 372, w: 216, h: 64 };
    var S, logs = [], clock = 0;
    function reset() { S = { p: { quartz: { x: 270, y: 208, g: [], d: [], back: false }, calcite: { x: 850, y: 208, g: [], d: [], back: false } }, drag: null, rub: { qc: 0, cq: 0 }, done: {}, wiped: false, msg: '한 광물을 끌어 다른 광물에 대고 문질러요', mt: 6, k: 0 }; }
    function step(dt) { clock += dt; if (S.mt > 0) S.mt -= dt; ['quartz', 'calcite'].forEach(function (k) { var s = S.p[k]; if (!s.back) return; var h = HOME[k]; s.x += (h[0] - s.x) * Math.min(1, dt * 9); s.y += (h[1] - s.y) * Math.min(1, dt * 9); if (Math.hypot(h[0] - s.x, h[1] - s.y) < 2) { s.x = h[0]; s.y = h[1]; s.back = false; } }); }
    function down(x, y) {
      if (inB(WIPE, x, y)) {
        var had = S.p.quartz.d.length > 0;
        S.p.quartz.d = []; S.p.calcite.d = [];
        if (had && !S.done.wipe) { S.done.wipe = 1; logs.push('가루를 닦고 보니 <b>석영에는 흠집이 없어요</b>.'); }
        S.msg = '묻은 가루를 닦았어요. 표면을 다시 살펴봐요'; S.mt = 3; return false;
      }
      var ks = ['quartz', 'calcite'];
      for (var i = 0; i < 2; i++) { var s = S.p[ks[i]]; if (Math.hypot(x - s.x, y - s.y) < R) { S.drag = { k: ks[i], dx: s.x - x, dy: s.y - y }; s.back = false; return true; } }
      return false;
    }
    function add(list, v, max) { list.push(v); if (list.length > max) list.shift(); }
    function move(x, y) {
      var d = S.drag; if (!d) return; var a = S.p[d.k], ok = d.k === 'quartz' ? 'calcite' : 'quartz', b = S.p[ok];
      var nx = cl(x + d.dx, R, W - R), ny = cl(y + d.dy, R, 380), mv = Math.hypot(nx - a.x, ny - a.y), vx = nx - a.x, vy = ny - a.y; a.x = nx; a.y = ny;
      var gap = Math.hypot(a.x - b.x, a.y - b.y);
      if (gap < R * 1.55 && mv > .5) {
        var u = [(a.x - b.x) / (gap || 1), (a.y - b.y) / (gap || 1)], key = d.k === 'quartz' ? 'qc' : 'cq';
        S.rub[key] += Math.min(mv, 50); S.k++;
        var lx = (a.x - b.x) / 2 + (hs(S.k) - .5) * 30, ly = (a.y - b.y) / 2 + (hs(S.k * 3) - .5) * 30, dirx = vx / mv, diry = vy / mv, L = 14 + 16 * hs(S.k * 7);
        lx = cl(lx, -R * .6, R * .6); ly = cl(ly, -R * .5, R * .5);
        if (d.k === 'quartz') {
          /* 방해석(b)에 흠집 + 방해석 가루 */
          if (S.k % 3 === 0) add(b.g, [lx, ly, lx + dirx * L, ly + diry * L], 46);
          if (S.k % 2 === 0) add(b.d, [lx + (hs(S.k * 9) - .5) * 26, ly + (hs(S.k * 11) - .5) * 26], 70);
        } else {
          /* 석영(b)에는 방해석 가루만 묻고, 끄는 방해석(a) 모서리에 흠집 */
          if (S.k % 2 === 0) add(b.d, [lx + dirx * L * hs(S.k), ly + diry * L * hs(S.k)], 110);
          var ax = cl(-u[0] * R * .5 + (hs(S.k * 13) - .5) * 34, -R * .6, R * .6), ay = cl(-u[1] * R * .42 + (hs(S.k * 17) - .5) * 34, -R * .5, R * .5);
          if (S.k % 3 === 0) add(a.g, [ax, ay, ax + dirx * L, ay + diry * L], 46);
        }
        if (S.rub[key] >= NEED && !S.done[key]) {
          S.done[key] = 1;
          logs.push(key === 'qc' ? '<b>석영으로 방해석</b>을 문질렀더니 → 방해석에 <b>흠집</b>이 생겼어요.' : '<b>방해석으로 석영</b>을 문질렀더니 → 석영에 <b>흰 자국</b>이 생기고, 방해석 모서리에 흠집이 났어요.');
          if (key === 'cq') { S.msg = '흰 자국이 흠집일까요? [닦기]를 눌러 확인해요'; S.mt = 5; }
        }
      }
    }
    function up() { if (!S.drag) return; S.p[S.drag.k].back = true; S.drag = null; }
    function marks(c, s, sc, ox, oy) {
      s.g.forEach(function (g) { c.lineCap = 'round'; c.strokeStyle = 'rgba(70,66,56,.85)'; c.lineWidth = 2.6 * sc * .8; c.beginPath(); c.moveTo(ox + g[0] * sc, oy + g[1] * sc); c.lineTo(ox + g[2] * sc, oy + g[3] * sc); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.2 * sc; c.beginPath(); c.moveTo(ox + g[0] * sc + 2, oy + g[1] * sc + 2.4); c.lineTo(ox + g[2] * sc + 2, oy + g[3] * sc + 2.4); c.stroke(); });
      s.d.forEach(function (p, i) { dot(c, ox + p[0] * sc + 1, oy + p[1] * sc + 1.5, (2.2 + 2 * hs(i)) * sc * .9, 'rgba(120,110,95,.3)'); dot(c, ox + p[0] * sc, oy + p[1] * sc, (2.2 + 2 * hs(i)) * sc * .9, 'rgba(255,255,255,.93)'); });
    }
    function lens(c, k, x, y, r) {
      var s = S.p[k], m = M[k];
      c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
      c.drawImage(texture('surf-' + k, 300, 300, 1), x - r, y - r, 2 * r, 2 * r);
      var g = c.createRadialGradient(x - r * .3, y - r * .3, r * .2, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(0,0,0,.3)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r);
      marks(c, s, 1.45, x, y);
      c.restore(); c.strokeStyle = '#c3ccd6'; c.lineWidth = 7; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.strokeStyle = '#5a6674'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r + 5, 0, TAU); c.stroke();
    }
    function draw(c) {
      c.clearRect(0, 0, W, H); backdrop(c, W, H);
      c.drawImage(texture('wood', 560, 40, 2), 0, 290, W, 66); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, 356, W, 8);
      var order = S.drag && S.drag.k === 'calcite' ? ['quartz', 'calcite'] : ['calcite', 'quartz'];
      order.forEach(function (k) { var s = S.p[k]; lump(c, s.x, s.y, R, k, list_seed(k), Math.abs(s.y - HOME[k][1]) > 6); marks(c, s, 1, s.x, s.y); });
      order.forEach(function (k) { var s = S.p[k]; pill(c, M[k].n, s.x, Math.max(48, s.y - R - 6), '#fff', 24); });
      btn(c, WIPE, '묻은 가루 닦기', false);
      lens(c, 'quartz', 270, 570, 138); lens(c, 'calcite', 850, 570, 138);
      txt(c, '석영 표면 (크게 보기)', 270, 744, '#cfd8e3', 20, 'center', 800); txt(c, '방해석 표면 (크게 보기)', 850, 744, '#cfd8e3', 20, 'center', 800);
      txt(c, '면장갑을 끼고', 560, 540, '#8e99a8', 18, 'center'); txt(c, '손을 조심해요', 560, 572, '#8e99a8', 18, 'center');
      if (S.mt > 0) pill(c, S.msg, 560, 40, '#ffe27a', 19);
    }
    reset();
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: (S.done.qc ? 1 : 0) + (S.done.cq ? 1 : 0) }; }, _: function () { return S; } };
  }

  /* ================= 3) 염산 반응과 자성 ================= */
  function createTest() {
    var W = 1120, H = 760, KEYS = ['quartz', 'calcite', 'feld', 'magnetite', 'hematite'];
    var GOG = { x: 20, y: 14, w: 228, h: 60 }, GLV = { x: 262, y: 14, w: 250, h: 60 };
    var BOT = [1020, 92], PILE = [560, 446];
    var S, logs = [], clock = 0;
    function hx(i) { return 116 + i * 222; }
    function reset() {
      S = { it: KEYS.map(function (k, i) { return { k: k, i: i, x: hx(i), y: 250, back: false, drop: 0, fizz: 0, b: [], acid: null, mag: null, near: 0 }; }), gog: false, glv: false, drag: null, fall: null, dx: BOT[0], dy: BOT[1], dback: false,
        cl: [], msg: '보안경과 장갑을 먼저 쓰고, 스포이트를 끌어 광물 위에서 놓아요', mt: 7 };
      for (var i = 0; i < 17; i++) S.cl.push({ hx: PILE[0] - 150 + (i % 6) * 58 + (hs(i) - .5) * 26, hy: PILE[1] + Math.floor(i / 6) * 30 + (hs(i * 3) - .5) * 18, x: 0, y: 0, a: (hs(i * 5) - .5) * 2.4, on: null, ox: 0, oy: 0 });
      S.cl.forEach(function (q) { q.x = q.hx; q.y = q.hy; });
    }
    function step(dt) {
      clock += dt; if (S.mt > 0) S.mt -= dt;
      S.it.forEach(function (s) {
        if (s.back) { s.x += (hx(s.i) - s.x) * Math.min(1, dt * 9); s.y += (250 - s.y) * Math.min(1, dt * 9); if (Math.hypot(hx(s.i) - s.x, 250 - s.y) < 2) { s.x = hx(s.i); s.y = 250; s.back = false; } }
        if (s.fizz > 0) { s.fizz -= dt; if (Math.random() < dt * 90 * Math.min(1, s.fizz / 2)) s.b.push({ x: (Math.random() - .5) * 58, y: -34 + Math.random() * 18, r: 4 + Math.random() * 7, l: .6 + Math.random() * .7, t: 0 }); }
        s.b.forEach(function (b) { b.t += dt; b.y -= dt * 34; }); s.b = s.b.filter(function (b) { return b.t < b.l; });
      });
      if (S.dback) { S.dx += (BOT[0] - S.dx) * Math.min(1, dt * 7); S.dy += (BOT[1] - S.dy) * Math.min(1, dt * 7); if (Math.hypot(BOT[0] - S.dx, BOT[1] - S.dy) < 2) { S.dx = BOT[0]; S.dy = BOT[1]; S.dback = false; } }
      if (S.fall) { S.fall.t += dt; if (S.fall.t > .3) { var s = S.it[S.fall.i]; s.drop = 1; S.fall = null; var bub = s.k === 'calcite'; if (bub) s.fizz = 7; if (s.acid == null) { s.acid = bub; logs.push('<b>' + M[s.k].n + '</b> + 묽은 염산 → ' + (bub ? '<b style="color:#7cf29a">거품이 생겨요</b>' : '거품이 생기지 않아요')); } S.dback = true; } }
      /* 클립: 자철석에만 끌려감 */
      var mg = S.it[3];
      S.cl.forEach(function (q, i) {
        if (q.on) { q.x += (mg.x + q.ox - q.x) * Math.min(1, dt * 22); q.y += (mg.y + q.oy - q.y) * Math.min(1, dt * 22); return; }
        var d = Math.hypot(mg.x - q.x, mg.y + 40 - q.y), held = S.drag && S.drag.s === mg;
        if (held && d < 120) {
          var pull = (120 - d) / 120; q.x += (mg.x - q.x) * pull * dt * 16; q.y += (mg.y + 40 - q.y) * pull * dt * 16;
          if (d < 62) { q.on = true; var a = .25 + hs(i * 7) * (Math.PI - .5); q.ox = Math.cos(a) * (46 + 14 * hs(i)) ; q.oy = Math.sin(a) * (40 + 12 * hs(i * 2)); }
        } else { q.x += (q.hx - q.x) * Math.min(1, dt * 1.2); q.y += (q.hy - q.y) * Math.min(1, dt * 1.2); }
      });
      /* 클립에 가져가 본 기록 */
      if (S.drag && S.drag.s) {
        var s = S.drag.s, over = Math.abs(s.x - PILE[0]) < 210 && s.y + 40 > PILE[1] - 30 && s.y < PILE[1] + 80;
        if (over) { s.near += dt; var stuck = s.k === 'magnetite' && S.cl.some(function (q) { return q.on; });
          if (s.mag == null && (stuck || (s.k !== 'magnetite' && s.near > .6))) { s.mag = stuck; logs.push('<b>' + M[s.k].n + '</b>을 클립에 댔더니 → ' + (stuck ? '<b style="color:#7cf29a">클립이 붙어요</b>' : '클립이 붙지 않아요')); }
        } else s.near = 0;
      }
    }
    function down(x, y) {
      if (inB(GOG, x, y)) { S.gog = !S.gog; return false; }
      if (inB(GLV, x, y)) { S.glv = !S.glv; return false; }
      if (Math.abs(x - S.dx) < 46 && Math.abs(y - S.dy) < 76) {
        if (!S.gog || !S.glv) { S.msg = '먼저 보안경과 실험용 장갑을 눌러 착용해요'; S.mt = 3.5; return false; }
        if (S.fall) return false; S.drag = { dr: true, dx: S.dx - x, dy: S.dy - y }; S.dback = false; return true;
      }
      for (var i = 0; i < S.it.length; i++) { var s = S.it[i]; if (Math.hypot(x - s.x, y - s.y) < 74) { S.drag = { s: s, dx: s.x - x, dy: s.y - y }; s.back = false; s.near = 0; s.b = []; s.fizz = 0; s.drop = 0; return true; } }
      return false;
    }
    function move(x, y) { var d = S.drag; if (!d) return; if (d.dr) { S.dx = cl(x + d.dx, 40, W - 40); S.dy = cl(y + d.dy, 80, 330); if (Math.hypot(S.dx - BOT[0], S.dy - BOT[1]) > 14) d.moved = true; } else { d.s.x = cl(x + d.dx, 70, W - 70); d.s.y = cl(y + d.dy, 150, 500); } }
    function up() {
      var d = S.drag; if (!d) return; S.drag = null;
      if (d.dr) {
        if (!d.moved) { S.dback = true; return; }
        var hit = -1; S.it.forEach(function (s, i) { if (Math.abs(S.dx - s.x) < 72 && S.dy + 66 < s.y + 30 && S.dy + 66 > s.y - 150) hit = i; });
        if (hit >= 0) S.fall = { i: hit, t: 0, x: S.dx, y: S.dy + 66 }; else { S.dback = true; S.msg = '스포이트 끝을 광물 바로 위에 두고 놓아요'; S.mt = 3; }
      } else d.s.back = true;
    }
    function dish(c, x, y, rx, ry) {
      c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(x + 8, y + 16, rx, ry, 0, 0, TAU); c.fill();
      var g = c.createLinearGradient(x - rx, 0, x + rx, 0); g.addColorStop(0, 'rgba(200,228,255,.45)'); g.addColorStop(.18, 'rgba(200,228,255,.12)'); g.addColorStop(.8, 'rgba(200,228,255,.1)'); g.addColorStop(1, 'rgba(230,244,255,.5)');
      c.fillStyle = g; c.beginPath(); c.ellipse(x, y + 8, rx, ry, 0, 0, Math.PI); c.ellipse(x, y - 8, rx, ry, 0, Math.PI, 0, true); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(225,242,255,.85)'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(x, y - 8, rx, ry, 0, 0, TAU); c.stroke(); c.beginPath(); c.ellipse(x, y + 8, rx, ry, 0, 0, Math.PI); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 4; c.beginPath(); c.ellipse(x, y - 8, rx - 5, ry - 4, 0, Math.PI * .62, Math.PI * .9); c.stroke();
    }
    function dropper(c, x, y) {
      var bg = c.createLinearGradient(x - 18, 0, x + 18, 0); bg.addColorStop(0, '#7d1f16'); bg.addColorStop(.35, '#e65a47'); bg.addColorStop(1, '#8e241a'); c.fillStyle = bg; rr(c, x - 18, y - 68, 36, 42, 16); c.fill(); c.fillStyle = 'rgba(255,255,255,.45)'; rr(c, x - 10, y - 62, 7, 26, 4); c.fill();
      var cg = c.createLinearGradient(x - 21, 0, x + 21, 0); cg.addColorStop(0, '#171c22'); cg.addColorStop(.4, '#5a6676'); cg.addColorStop(1, '#1d232b'); c.fillStyle = cg; rr(c, x - 21, y - 30, 42, 12, 4); c.fill();
      c.fillStyle = 'rgba(215,235,255,.22)'; c.strokeStyle = 'rgba(230,242,255,.95)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 11, y - 18); c.lineTo(x - 11, y + 36); c.lineTo(x - 3, y + 62); c.lineTo(x + 3, y + 62); c.lineTo(x + 11, y + 36); c.lineTo(x + 11, y - 18); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = 'rgba(190,230,255,.6)'; c.fillRect(x - 8, y + 8, 16, 28); c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(x - 7, y - 14, 3, 46);
    }
    function draw(c) {
      c.clearRect(0, 0, W, H); backdrop(c, W, H);
      btn(c, GOG, (S.gog ? '✓ 보안경 착용' : '○ 보안경 쓰기'), S.gog, '#1f7a46'); btn(c, GLV, (S.glv ? '✓ 실험용 장갑 착용' : '○ 실험용 장갑 끼기'), S.glv, '#1f7a46');
      txt(c, '묽은 염산', BOT[0] - 40, 64, '#ffb4a8', 20, 'right', 800);
      S.it.forEach(function (s) {
        var x = hx(s.i);
        dish(c, x, 296, 100, 28);
        pill(c, M[s.k].n, x, 356, '#fff', 22, '#1b2634');
      });
      /* 클립 더미 */
      c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, PILE[0] - 200, PILE[1] - 30, 400, 110, 20); c.fill();
      txt(c, '클립 ▶', PILE[0] - 214, PILE[1] + 34, '#cfd8e3', 22, 'right', 800);
      txt(c, '광물을 끌어다 대 봐요', PILE[0] + 214, PILE[1] + 34, '#8e99a8', 17, 'left', 700);
      S.cl.forEach(function (q) { if (!q.on) clip(c, q.x, q.y, q.a, 1); });
      S.it.forEach(function (s) {
        lump(c, s.x, s.y, 64, s.k, list_seed(s.k), Math.abs(s.y - 250) > 6);
        if (s.fizz > 0) { c.fillStyle = 'rgba(240,250,255,' + (.85 * Math.min(1, s.fizz / 2)) + ')'; for (var f = 0; f < 16; f++) dot(c, s.x + (hs(f) - .5) * 52, s.y - 34 + (hs(f * 3) - .5) * 14, 3 + 4 * hs(f * 5) + Math.sin(clock * 14 + f), c.fillStyle); }
        if (s.drop) { c.fillStyle = 'rgba(195,232,255,.62)'; c.beginPath(); c.ellipse(s.x, s.y - 32, 24, 10, 0, 0, TAU); c.fill(); dot(c, s.x - 8, s.y - 35, 3, 'rgba(255,255,255,.95)'); }
        s.b.forEach(function (b) { var a = 1 - b.t / b.l; c.strokeStyle = 'rgba(255,255,255,' + (.95 * a) + ')'; c.lineWidth = 2.6; c.fillStyle = 'rgba(220,242,255,' + (.6 * a) + ')'; c.beginPath(); c.arc(s.x + b.x, s.y + b.y, b.r, 0, TAU); c.fill(); c.stroke(); });
      });
      S.cl.forEach(function (q) { if (q.on) clip(c, q.x, q.y, q.a, 1); });
      if (S.fall) { var u = S.fall.t / .3, t = S.it[S.fall.i], yy = S.fall.y + (t.y - 34 - S.fall.y) * u * u; c.fillStyle = 'rgba(200,235,255,.95)'; c.beginPath(); c.arc(S.fall.x + (t.x - S.fall.x) * u, yy, 7, 0, TAU); c.fill(); }
      dropper(c, S.dx, S.dy);
      /* 표 */
      var ty = 572; c.fillStyle = '#16202c'; rr(c, 6, ty, 1108, 182, 16); c.fill();
      txt(c, '염산', 24, ty + 56, '#ffb4a8', 22, 'left', 900); txt(c, '거품?', 24, ty + 88, '#ffb4a8', 18, 'left', 700);
      txt(c, '클립', 24, ty + 136, '#9fd3ff', 22, 'left', 900); txt(c, '붙나?', 24, ty + 168, '#9fd3ff', 18, 'left', 700);
      S.it.forEach(function (s) {
        var x = 190 + s.i * 204;
        fit(c, M[s.k].n, x, ty + 30, 180, '#fff', 20, 'center', 800);
        [[s.acid, '생겨요', '없어요', 46], [s.mag, '붙어요', '안 붙어요', 118]].forEach(function (r) {
          var v = r[0]; c.fillStyle = v == null ? 'rgba(255,255,255,.07)' : v ? '#1f5c37' : '#2c3644'; rr(c, x - 92, ty + r[3], 184, 58, 10); c.fill();
          fit(c, v == null ? '?' : v ? '○ ' + r[1] : '× ' + r[2], x, ty + r[3] + 38, 170, v == null ? '#7d8794' : '#fff', 22, 'center', 800);
        });
      });
      if (S.mt > 0) pill(c, S.msg, 560, 118, '#ffe27a', 19);
    }
    reset();
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: S.it.reduce(function (a, s) { return a + (s.acid != null ? 1 : 0) + (s.mag != null ? 1 : 0); }, 0) }; }, _: function () { return S; } };
  }

  window.CR2 = { createStreak: createStreak, createScratch: createScratch, createTest: createTest, M: M, lump: lump, specimen: specimen, texture: texture, grainType: grainType, plate: plate, powder: powder, clip: clip, rr: rr, hs: hs, shade: shade, seed: list_seed };
})();
