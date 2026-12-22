/* 지권의 변화 7차시 「풍화와 토양」 · 실험 핵심 (교사 화면·학생 태블릿·게임이 같이 씀)
   CR7.createCandy : 얼음사탕 빻기 — 막자를 끌어 덩어리를 누르고 문지름. 조각은 작아지고 많아지지만 전체 질량은 그대로.
   CR7.createIce   : 바위틈의 물 — 물병을 끌어 틈에 붓고, 온도 손잡이를 0 ℃ 아래·위로 끎. 물이 얼 때마다 틈이 벌어짐.
   CR7.createAgent : 바위를 바꾸는 것 — 씨앗·공기·빗물을 바위에 끌어 놓고 세월 손잡이를 끎.
   CR7.createSoil  : 바위에서 흙까지 — 세월 손잡이를 끌면 바위 → 조각·모래 → 겉흙 → 속흙. 생긴 순서대로 카드 놓기.
   과학 약속
   - 풍화: 지표의 암석이 오랜 시간에 걸쳐 잘게 부서지고 성분이 변하는 것. 침식(깎아 옮김)·운반과 구별.
   - 얼음사탕 빻기는 잘게 부서지는 것만 흉내 낸 모형(성분은 그대로).
   - 물은 얼 때 부피가 커짐(약 9 %, 그림은 과장). 물이 없으면 한 번 차가워진다고 틈이 크게 벌어지지 않음.
   - 토양이 생기는 순서: 바위 → 암석 조각·모래 → 겉흙 → 속흙(겉흙에서 씻겨 내려온 진흙·녹은 물질이 쌓임).
   - 시간·크기·속도는 모두 과장이며 화면에 「모형」이라고 밝힘.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
var CR7 = (function () {
  'use strict';
  var TAU = Math.PI * 2, F = 'px Pretendard Variable, Pretendard, system-ui';
  function rr(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + F; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function pill(c, s, x, y, col, px, bg) { px = px || 24; c.font = '800 ' + px + F; var w = c.measureText(s).width + 30, z = parseFloat((/([\d.]+)px/.exec(c.font) || [0, px])[1]); c.fillStyle = bg || 'rgba(10,14,22,.92)'; rr(c, x - w / 2, y - z * 1.08, w, z * 1.55, 12); c.fill(); c.fillStyle = col || '#fff'; c.textAlign = 'center'; c.fillText(s, x, y); }
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function ss(a, b, v) { var t = cl((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function hs(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function inB(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  var CACHE = {};

  /* =========================================================
     바위 덩어리: 다각형 안을 픽셀마다 계산(모서리 둥근 면 · 깨진 면 · 광물 알갱이 · 빛)
     ========================================================= */
  var PAL = {
    granite: [[.36, 200, 168, 150], [.36, 208, 200, 188], [.21, 174, 170, 164], [.07, 92, 84, 78]],
    gray: [[.4, 156, 150, 142], [.3, 176, 168, 156], [.2, 128, 122, 118], [.1, 70, 64, 60]],
    iron: [[.5, 76, 74, 74], [.3, 62, 62, 66], [.14, 104, 100, 98], [.06, 46, 48, 40]],
    lime: [[.5, 208, 200, 178], [.3, 220, 214, 196], [.2, 186, 178, 158]],
    bed: [[.34, 150, 128, 112], [.34, 170, 152, 136], [.22, 120, 108, 100], [.1, 60, 52, 46]]
  };
  function pick(M, u) { var a = 0; for (var i = 0; i < M.length; i++) { a += M[i][0]; if (u <= a) return M[i]; } return M[M.length - 1]; }
  /* 잔 알갱이/큰 면: 가장 가까운 칸 중심 */
  var CE = { d1: 0, d2: 0, h: 0, i: 0, j: 0 };
  function cell(x, y, seed) {
    var i = Math.floor(x), j = Math.floor(y), d1 = 9, d2 = 9, bi = 0, bj = 0;
    for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) {
      var ci = i + a, cj = j + b, px = ci + .15 + .7 * CRA.hash(ci + seed * 31, cj), py = cj + .15 + .7 * CRA.hash(cj + 7, ci + seed), q = (x - px) * (x - px) + (y - py) * (y - py);
      if (q < d1) { d2 = d1; d1 = q; bi = ci; bj = cj; } else if (q < d2) d2 = q;
    }
    CE.d1 = Math.sqrt(d1); CE.d2 = Math.sqrt(d2); CE.i = bi; CE.j = bj; CE.h = CRA.hash(bi * 13 + seed, bj * 7); return CE;
  }
  /* 직선을 들쭉날쭉하게 */
  function jag(P, amp, seed, step) {
    var out = []; step = step || 26;
    for (var i = 0; i < P.length; i++) {
      var a = P[i], b = P[(i + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / step)), nx = -(b[1] - a[1]) / (L || 1), ny = (b[0] - a[0]) / (L || 1);
      out.push(a);
      for (var k = 1; k < n; k++) { var u = k / n, d = (hs(seed * 7 + i * 31 + k) - .5) * 2 * amp; out.push([a[0] + (b[0] - a[0]) * u + nx * d, a[1] + (b[1] - a[1]) * u + ny * d]); }
    }
    return out;
  }
  var LX = -.52, LY = -.66, LZ = .54;
  function blockImg(P, type, seed, k, o) {
    o = o || {};
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; P.forEach(function (p) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); });
    x0 -= 2; y0 -= 2; x1 += 2; y1 += 2;
    var W = Math.ceil((x1 - x0) * k), H = Math.ceil((y1 - y0) * k), M = PAL[type] || PAL.granite, E = [], i;
    for (i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length], ex = b[0] - a[0], ey = b[1] - a[1], L2 = ex * ex + ey * ey || 1e-6; E.push([a[0], a[1], ex, ey, L2]); }
    var B = o.bevel || Math.max(10, Math.min(x1 - x0, y1 - y0) * .13), fs = o.facet || Math.max(26, Math.min(70, (x1 - x0) * .2)), gs = o.grain || 4.6;
    var cv = CRA.pix(W, H, function (px, py, O) {
      var x = x0 + (px + .5) / k, y = y0 + (py + .5) / k, inside = false, dm = 1e9, gx = 0, gy = 0;
      for (var i = 0; i < E.length; i++) {
        var e = E[i], ax = e[0], ay = e[1], by = ay + e[3];
        if ((ay > y) !== (by > y) && x < ax + e[2] * (y - ay) / e[3]) inside = !inside;
        var u = ((x - ax) * e[2] + (y - ay) * e[3]) / e[4]; u = u < 0 ? 0 : u > 1 ? 1 : u;
        var dx = x - ax - e[2] * u, dy = y - ay - e[3] * u, q = dx * dx + dy * dy; if (q < dm) { dm = q; gx = dx; gy = dy; }
      }
      var d = Math.sqrt(dm), cov = inside ? Math.min(1, d * k + .5) : .5 - d * k; if (cov <= 0) return false;
      var nx = 0, ny = 0, nz = 1, t = inside ? Math.min(1, d / B) : 0;
      if (t < 1 && d > .001) { var s = (1 - t) * (1 - t) * 1.9 * (inside ? -1 : 1); nx = gx / d * s; ny = gy / d * s; }
      /* 큰 깨진 면 */
      var wx = x + (CRA.f2(x * .022, y * .022, 4) - .5) * fs * 2, wy = y + (CRA.f2(x * .022 + 9, y * .022, 4) - .5) * fs * 2;
      cell(wx / fs, wy / fs, seed);
      nx += (CRA.hash(CE.i + seed, CE.j + 3) - .5) * 1.15; ny += (CRA.hash(CE.i + 5, CE.j + seed) - .5) * 1.15;
      var crease = CE.d2 - CE.d1 < .07 ? .62 + (CE.d2 - CE.d1) * 5 : CE.d2 - CE.d1 < .14 ? 1.1 : 1;
      /* 잔 기복 */
      var h0 = CRA.f2(x * .055 + seed, y * .055, 4); nx -= (CRA.f2((x + 2) * .055 + seed, y * .055, 4) - h0) * 7; ny -= (CRA.f2(x * .055 + seed, (y + 2) * .055, 4) - h0) * 7;
      /* 광물 알갱이 */
      cell(x / gs, y / gs, seed + 5); var col = pick(M, CE.h), v = .92 + .16 * CRA.hash(CE.i, CE.j + 11) + (CRA.hash(px, py) - .5) * .1;
      var ln = Math.hypot(nx, ny, nz), dif = Math.max(0, (nx * LX + ny * LY + nz * LZ) / ln), li = (.3 + 1.02 * dif) * crease * (1.1 - .32 * (y - y0) / (y1 - y0));
      var big = .9 + .2 * CRA.f2(x * .012, y * .012 + seed, 3);
      var spec = Math.pow(dif, 18) * (type === 'granite' && col === M[1] ? 48 : 22);
      O[0] = col[1] * v * li * big + spec; O[1] = col[2] * v * li * big + spec; O[2] = col[3] * v * li * big + spec; O[3] = 255 * cov;
    });
    return { cv: cv, x: x0, y: y0, w: W / k, h: H / k };
  }
  function block(key, P, type, seed, k, o) { var id = key + '|' + k; return CACHE[id] || (CACHE[id] = blockImg(P, type, seed, k, o)); }
  function put(c, im, dx, dy) { c.drawImage(im.cv, im.x + (dx || 0), im.y + (dy || 0), im.w, im.h); }
  function kk(c) { return Math.min(1.6, Math.max(1, CRA.scl(c))); }
  function pathP(c, P) { c.beginPath(); P.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); }
  /* 작은 돌멩이 (둥근 빛 받는 면) */
  function pebble(c, x, y, r, i, col) {
    var P = [], n = 7, a0 = hs(i) * TAU; for (var k = 0; k < n; k++) { var a = a0 + k * TAU / n, q = r * (.72 + .45 * hs(i * 11 + k)); P.push([x + Math.cos(a) * q, y + Math.sin(a) * q * .72]); }
    var cols = col || ['#b9a894', '#9b8d80', '#c9b7a6', '#8b8078', '#b58f7a'];
    var g = c.createLinearGradient(x - r, y - r, x + r, y + r); g.addColorStop(0, '#f1e7da'); g.addColorStop(.38, cols[i % cols.length]); g.addColorStop(1, '#4d4238');
    c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(x + r * .2, y + r * .62, r * 1.05, r * .28, 0, 0, TAU); c.fill();
    pathP(c, P); c.fillStyle = g; c.fill();
    if (r > 7) { c.strokeStyle = 'rgba(255,250,240,.35)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(P[4][0], P[4][1]); c.lineTo(x - r * .1, y - r * .1); c.lineTo(P[6][0], P[6][1]); c.stroke(); }
  }
  /* 흙: 색 띠 + 알갱이 */
  function dirtImg(k, w, h, base, seed, dark) {
    return CRA.pix(Math.ceil(w * k), Math.ceil(h * k), function (px, py, O) {
      var x = px / k, y = py / k, n = CRA.f2(x * .03 + seed, y * .05, 4), sp = CRA.hash(px >> 1, py >> 1), v = .76 + .46 * n + (sp - .5) * .22;
      var col = base; if (sp > .965) col = [188, 170, 146]; else if (sp < .045) col = [dark[0], dark[1], dark[2]];
      O[0] = col[0] * v; O[1] = col[1] * v; O[2] = col[2] * v;
    });
  }
  function dirt(c, key, x, y, w, h, base, seed, dark) { var k = 1, id = 'D' + key; var im = CACHE[id] || (CACHE[id] = dirtImg(k, w, h, base, seed, dark || [50, 36, 26])); c.drawImage(im, x, y, w, h); }

  /* =========================================================
     식물: 잎 뭉치 · 나무 · 뿌리 · 풀
     ========================================================= */
  function leafClump(c, x, y, r, seed, t) {
    var sw = Math.sin((t || 0) * 1.2 + seed) * r * .03;
    for (var pass = 0; pass < 3; pass++) {
      var n = pass === 0 ? 34 : pass === 1 ? 30 : 20;
      for (var i = 0; i < n; i++) {
        var a = hs(seed * 3 + i + pass * 50) * TAU, q = Math.sqrt(hs(seed + i * 7 + pass * 91)) * r * (1 - pass * .22), lx = x + Math.cos(a) * q - pass * r * .14 + sw, ly = y + Math.sin(a) * q * .8 - pass * r * .18;
        var L = r * (.16 + .08 * hs(i + pass)), rot = a + (hs(i * 5 + seed) - .5) * 1.4;
        c.fillStyle = pass === 0 ? (i % 2 ? '#24501f' : '#2e6128') : pass === 1 ? (i % 2 ? '#3f8133' : '#4a8f38') : (i % 2 ? '#6fb048' : '#87c455');
        c.save(); c.translate(lx, ly); c.rotate(rot); c.beginPath(); c.moveTo(-L, 0); c.quadraticCurveTo(0, -L * .72, L, 0); c.quadraticCurveTo(0, L * .72, -L, 0); c.fill(); c.restore();
      }
    }
  }
  function limb(c, x0, y0, cx, cy, x1, y1, w0, w1, col, hi) {
    var n = 18, L = [], R = [];
    for (var i = 0; i <= n; i++) {
      var u = i / n, v = 1 - u, x = v * v * x0 + 2 * v * u * cx + u * u * x1, y = v * v * y0 + 2 * v * u * cy + u * u * y1, tx = 2 * v * (cx - x0) + 2 * u * (x1 - cx), ty = 2 * v * (cy - y0) + 2 * u * (y1 - cy), l = Math.hypot(tx, ty) || 1, w = lerp(w0, w1, u) / 2;
      L.push([x - ty / l * w, y + tx / l * w]); R.push([x + ty / l * w, y - tx / l * w]);
    }
    c.fillStyle = col; c.beginPath(); c.moveTo(L[0][0], L[0][1]); L.forEach(function (p) { c.lineTo(p[0], p[1]); }); for (var j = n; j >= 0; j--) c.lineTo(R[j][0], R[j][1]); c.closePath(); c.fill();
    if (hi !== false) { c.strokeStyle = hi || 'rgba(255,226,190,.3)'; c.lineWidth = Math.max(1, w0 * .14); c.beginPath(); c.moveTo((L[1][0] * 3 + R[1][0]) / 4, (L[1][1] * 3 + R[1][1]) / 4); for (var k = 2; k < n - 2; k++) c.lineTo((L[k][0] * 3 + R[k][0]) / 4, (L[k][1] * 3 + R[k][1]) / 4); c.stroke(); }
  }
  /* (x,y) 뿌리목, s 크기(1 = 키 약 220) */
  function tree(c, x, y, s, t, seed) {
    if (s <= .01) return;
    var sway = Math.sin(t * .9 + seed) * 4 * s;
    limb(c, x, y, x - 8 * s, y - 70 * s, x + 6 * s + sway, y - 150 * s, 24 * s, 9 * s, '#5b3f28');
    limb(c, x - 1 * s, y - 72 * s, x - 34 * s, y - 92 * s, x - 56 * s + sway, y - 134 * s, 11 * s, 4 * s, '#5b3f28', false);
    limb(c, x + 2 * s, y - 100 * s, x + 30 * s, y - 112 * s, x + 54 * s + sway, y - 150 * s, 10 * s, 3 * s, '#5b3f28', false);
    leafClump(c, x - 56 * s + sway, y - 148 * s, 46 * s, seed + 1, t);
    leafClump(c, x + 56 * s + sway, y - 164 * s, 44 * s, seed + 2, t);
    leafClump(c, x + 4 * s + sway, y - 190 * s, 60 * s, seed + 3, t);
  }
  /* 뿌리: 아래로 갈라지며 자람. g(0~1) = 자란 정도 */
  function root(c, x, y, len, g, w, seed, ang) {
    if (g <= 0 || len < 14) return;
    ang = ang == null ? Math.PI / 2 : ang;
    var u = Math.min(1, g * 1.5), L = len * u, ex = x + Math.cos(ang) * L + (hs(seed) - .5) * L * .24, ey = y + Math.sin(ang) * L;
    limb(c, x, y, (x + ex) / 2 + (hs(seed + 2) - .5) * L * .4, (y + ey) / 2, ex, ey, w, Math.max(1.5, w * .4), '#b98e62', false);
    if (g > .35) {
      root(c, lerp(x, ex, .45), lerp(y, ey, .45), len * .44, (g - .35) / .65, w * .5, seed * 3 + 1, ang + .8 + hs(seed) * .3);
      root(c, lerp(x, ex, .72), lerp(y, ey, .72), len * .36, (g - .45) / .55, w * .42, seed * 3 + 2, ang - .85 - hs(seed + 1) * .3);
    }
  }
  function tuft(c, x, y, h, seed, t) {
    c.lineCap = 'round';
    for (var i = 0; i < 9; i++) { var bx = x + (i - 4) * h * .09, lean = (i - 4) * h * .1 + Math.sin(t * 1.4 + seed + i) * h * .05, H = h * (.6 + .4 * hs(seed + i)); c.strokeStyle = i % 2 ? '#5c9a3c' : '#86bd52'; c.lineWidth = Math.max(1.6, h * .07); c.beginPath(); c.moveTo(bx, y); c.quadraticCurveTo(bx + lean * .3, y - H * .65, bx + lean, y - H); c.stroke(); }
  }
  function sky(c, w, h, night) {
    var g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, night ? mixC([58, 122, 190], [8, 14, 36], night) : '#3a7abe'); g.addColorStop(1, night ? mixC([206, 232, 246], [40, 58, 96], night) : '#cee8f6');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  }
  function mixC(a, b, u) { return 'rgb(' + Math.round(lerp(a[0], b[0], u)) + ',' + Math.round(lerp(a[1], b[1], u)) + ',' + Math.round(lerp(a[2], b[2], u)) + ')'; }
  function ground(c, key, x, y, w, h) {
    dirt(c, 'g' + key, x, y, w, h, [112, 84, 58], 3);
    var g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); c.fillStyle = g; c.fillRect(x, y, w, h);
  }

  /* =========================================================
     네 가지 장면 (도입·개념·게임이 같이 씀) : (0,0)-(w,h) 안에 그림. u = 진행 정도 0~1
     ========================================================= */
  function iceCrack(c, x, ty, by, gap, fill, ice, t) {
    /* 틈(V) 안 어둠 → 물/얼음 */
    var P = [[x - gap / 2, ty], [x - gap * .26, lerp(ty, by, .5)], [x, by], [x + gap * .3, lerp(ty, by, .46)], [x + gap / 2, ty]];
    c.save(); pathP(c, P); c.fillStyle = '#1a1210'; c.fill(); c.clip();
    if (fill > 0) { var top = lerp(by, ty, fill); if (ice > .5) { var g = c.createLinearGradient(x - gap / 2, ty, x + gap / 2, by); g.addColorStop(0, '#f4fbff'); g.addColorStop(.5, '#bfe4f7'); g.addColorStop(1, '#e8f7ff'); c.fillStyle = g; } else c.fillStyle = 'rgba(70,160,225,.95)'; c.fillRect(x - gap, top, gap * 2, by - top + 4); }
    c.restore();
    if (ice > 0 && fill > .5) {
      var bulge = Math.max(8, gap * .34) * ice;
      var g2 = c.createLinearGradient(x - gap / 2, ty - bulge, x + gap / 2, ty); g2.addColorStop(0, 'rgba(255,255,255,' + ice + ')'); g2.addColorStop(1, 'rgba(176,218,244,' + ice + ')');
      c.fillStyle = g2; c.beginPath(); c.moveTo(x - gap / 2 - 2, ty + 3); c.quadraticCurveTo(x - gap * .2, ty - bulge * 1.5, x, ty - bulge); c.quadraticCurveTo(x + gap * .24, ty - bulge * 1.35, x + gap / 2 + 2, ty + 3); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(255,255,255,' + (.9 * ice) + ')'; c.lineWidth = 2;
      for (var i = 0; i < 6; i++) { var yy = lerp(ty + 6, by - 20, i / 6), half = gap / 2 * (1 - (yy - ty) / (by - ty)); c.beginPath(); c.moveTo(x - half * .6, yy); c.lineTo(x + half * .2, yy + 9); c.lineTo(x + half * .5, yy + 3); c.stroke(); }
    }
  }
  function vIce(c, w, h, t, u, bare) {
    var k = kk(c); sky(c, w, h, .45);
    ground(c, 'vi', 0, h * .82, w, h * .18);
    var L = block('vi-L', jag([[70, 320], [86, 150], [160, 62], [266, 52], [262, 130], [276, 200], [268, 320]], 7, 3), 'granite', 3, k), R = block('vi-R', jag([[268, 320], [276, 200], [262, 130], [266, 52], [372, 74], [452, 170], [466, 318]], 7, 4), 'granite', 4, k);
    c.save(); c.scale(w / 540, h / 360);
    var open = 10 + 26 * u;
    put(c, L, -open / 2); put(c, R, open / 2);
    iceCrack(c, 266, 54, 262, open + 8, bare ? 0 : .96, bare ? 0 : 1, t);
    for (var i = 0; i < (bare ? 0 : 26); i++) { var sx = (hs(i) * 540 + t * 12 * (hs(i + 3) - .3) + 540) % 540, sy = (hs(i * 5) * 360 + t * (24 + 20 * hs(i))) % 300; dot(c, sx, sy, 1.4 + 2 * hs(i * 7), 'rgba(255,255,255,.85)'); }
    c.restore();
  }
  function vRoot(c, w, h, t, u, bare) {
    var k = kk(c); sky(c, w, h, 0);
    ground(c, 'vr', 0, h * .84, w, h * .16);
    var L = block('vr-L', jag([[60, 326], [80, 210], [150, 146], [258, 138], [246, 204], [268, 262], [260, 326]], 6, 7), 'gray', 7, k), R = block('vr-R', jag([[260, 326], [268, 262], [246, 204], [258, 138], [372, 156], [460, 232], [482, 326]], 6, 8), 'gray', 8, k);
    c.save(); c.scale(w / 540, h / 360);
    var open = bare ? 8 : 4 + 28 * u;
    if (bare) tree(c, 300, 164, .6, t, 5);
    put(c, L, -open / 2); put(c, R, open / 2);
    c.fillStyle = '#24180f'; c.beginPath(); c.moveTo(258 - open / 2, 140); c.lineTo(256, 300); c.lineTo(258 + open / 2, 140); c.closePath(); c.fill();
    if (!bare) { root(c, 257, 142, 150, .45 + .55 * u, 9 + 9 * u, 4);
      root(c, 250, 144, 90, u, 6, 9, Math.PI * .62);
      tree(c, 257, 148, .52 + .12 * u, t, 5); }
    tuft(c, 92, 326, 30, 2, t); tuft(c, 494, 328, 26, 6, t);
    c.restore();
  }
  /* 붉게 변하는 겉: 잡음 문턱을 낮춰 가며 퍼지는 얼룩. 그림 im 위에만 */
  function rustImg(im, seed, level) {
    var cv = document.createElement('canvas'); cv.width = im.cv.width; cv.height = im.cv.height; var c = cv.getContext('2d');
    var k = im.cv.width / im.w, th = .78 - .46 * level / 8;
    var r = CRA.pix(cv.width, cv.height, function (px, py, O) { var x = px / k, y = py / k, n = CRA.f2(x * .022 + seed, y * .022, 5), a = ss(th - .06, th + .06, n); if (a <= 0) return false; var v = .75 + .55 * CRA.f2(x * .12, y * .12, 3) + (CRA.hash(px, py) - .5) * .2; O[0] = 178 * v; O[1] = 86 * v; O[2] = 42 * v; O[3] = 255 * a * .84; });
    c.drawImage(r, 0, 0); c.globalCompositeOperation = 'destination-in'; c.drawImage(im.cv, 0, 0);
    return cv;
  }
  function rust(c, im, key, seed, u, dx, dy) {
    if (u <= .02) return;
    var lv = cl(u * 8, 0, 8), a = Math.floor(lv), b = Math.min(8, a + 1), f = lv - a;
    function get(n) { var id = 'RU' + key + n + '|' + im.cv.width; return CACHE[id] || (CACHE[id] = rustImg(im, seed, n)); }
    c.save(); c.globalAlpha = a ? 1 : f; c.drawImage(get(a || 1), im.x + (dx || 0), im.y + (dy || 0), im.w, im.h); if (a && f > 0 && b > a) { c.globalAlpha = f; c.drawImage(get(b), im.x + (dx || 0), im.y + (dy || 0), im.w, im.h); } c.restore();
  }
  function vRed(c, w, h, t, u, bare) {
    var k = kk(c); sky(c, w, h, 0);
    ground(c, 'vd', 0, h * .84, w, h * .16);
    var A = block('vd-A', jag([[72, 318], [92, 168], [178, 82], [316, 66], [430, 132], [474, 318]], 9, 11), 'iron', 11, k);
    c.save(); c.scale(w / 540, h / 360);
    put(c, A); rust(c, A, 'vd', 4, u);
    for (var i = 0; i < 26; i++) { if (i > 26 * u) break; pebble(c, 60 + hs(i * 3) * 430, 318 + hs(i * 7) * 14, 3 + 6 * hs(i), i, ['#a9562c', '#8d4a2a', '#b8683a']); }
    /* 둘레의 공기 */
    for (var j = 0; j < (bare ? 0 : 9); j++) { var a = j * TAU / 9 + t * .12, bx = 272 + Math.cos(a) * 236, by = 176 + Math.sin(a * 1) * 138 + Math.sin(t * 1.6 + j) * 6; if (by > 290) continue; o2(c, bx, by, 8); }
    c.restore();
  }
  /* 산소 분자: 붙어 있는 두 원자 */
  function o2(c, x, y, r) { [[-r * .72, 0], [r * .72, 0]].forEach(function (p) { var g = c.createRadialGradient(x + p[0] - r * .3, y - r * .35, 1, x + p[0], y, r); g.addColorStop(0, '#ffd9d4'); g.addColorStop(.55, '#f0685a'); g.addColorStop(1, '#a32a22'); dot(c, x + p[0], y, r, g); }); }
  function cavePath(c, cx, cy, rx, ry, seed) {
    c.beginPath(); for (var i = 0; i <= 26; i++) { var a = i * TAU / 26, q = 1 + .22 * (hs(seed + (i % 26)) - .5) * 2; var px = cx + Math.cos(a) * rx * q, py = cy + Math.sin(a) * ry * q; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.closePath();
  }
  function hole(c, cx, cy, rx, ry, seed) {
    if (rx < 1.5) return;
    var P = [], N = 14; for (var i = 0; i < N; i++) { var a = i * TAU / N, q = 1 + .24 * (hs(seed + i) - .5); P.push([cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q * (Math.sin(a) > 0 ? .82 : 1)]); }
    function path(dx, dy) { c.beginPath(); c.moveTo((P[N - 1][0] + P[0][0]) / 2 + dx, (P[N - 1][1] + P[0][1]) / 2 + dy); for (var i = 0; i < N; i++) { var n = P[(i + 1) % N]; c.quadraticCurveTo(P[i][0] + dx, P[i][1] + dy, (P[i][0] + n[0]) / 2 + dx, (P[i][1] + n[1]) / 2 + dy); } c.closePath(); }
    path(0, 0); var g = c.createRadialGradient(cx, cy + ry * .35, 2, cx, cy, Math.max(rx, ry) * 1.15); g.addColorStop(0, '#1a120b'); g.addColorStop(.55, '#3a2a1a'); g.addColorStop(1, '#8a7456'); c.fillStyle = g; c.fill();
    c.save(); path(0, 0); c.clip(); path(0, Math.max(3, ry * .14)); c.lineWidth = Math.max(4, ry * .12); c.strokeStyle = 'rgba(12,8,4,.5)'; c.stroke(); c.restore();
    path(0, 0); c.strokeStyle = 'rgba(255,244,220,.4)'; c.lineWidth = 2; c.stroke();
  }
  /* 종유석(위에서 아래) · 석순(아래에서 위): 가늘고 끝이 둥근 고드름 모양 */
  function drip(c, x, y, len, w, dir) {
    var g = c.createLinearGradient(x - w, 0, x + w, 0); g.addColorStop(0, '#f2e9d2'); g.addColorStop(.5, '#c6b492'); g.addColorStop(1, '#7c6a50'); c.fillStyle = g;
    c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x - w * .35, y + dir * len * .35, x - w * .16, y + dir * len * .92); c.quadraticCurveTo(x, y + dir * len * 1.06, x + w * .16, y + dir * len * .92); c.quadraticCurveTo(x + w * .35, y + dir * len * .35, x + w, y); c.closePath(); c.fill();
  }
  function drops(c, x0, x1, y0, y1, t, n) { c.fillStyle = 'rgba(150,210,255,.95)'; for (var i = 0; i < n; i++) { var x = lerp(x0, x1, hs(i * 3 + 1)), u = (t * (.7 + .4 * hs(i)) + hs(i * 7)) % 1, y = lerp(y0, y1, u * u); c.beginPath(); c.moveTo(x, y - 9); c.quadraticCurveTo(x + 6, y + 1, x, y + 4); c.quadraticCurveTo(x - 6, y + 1, x, y - 9); c.fill(); } }
  /* 석회 동굴: 옆으로 길게 이어진 불규칙한 방 + 지표에서 내려오는 틈 + 종유석·석순 */
  var CAVE = [[52, 306], [96, 268], [150, 262], [178, 222], [226, 208], [262, 166], [300, 170], [326, 150], [352, 196], [404, 188], [452, 214], [506, 214], [520, 244], [468, 262], [486, 300], [432, 318], [372, 296], [318, 318], [262, 300], [196, 322], [150, 300], [96, 322], [58, 332]];
  function cave(c, u) {
    var s = .16 + .84 * u, P = CAVE.map(function (p) { return [286 + (p[0] - 286) * s, 262 + (p[1] - 262) * s]; }), N = P.length, i;
    function path(dy) { c.beginPath(); c.moveTo((P[N - 1][0] + P[0][0]) / 2, (P[N - 1][1] + P[0][1]) / 2 + dy); for (var i = 0; i < N; i++) { var n = P[(i + 1) % N]; c.quadraticCurveTo(P[i][0], P[i][1] + dy, (P[i][0] + n[0]) / 2, (P[i][1] + n[1]) / 2 + dy); } c.closePath(); }
    c.strokeStyle = 'rgba(60,46,30,.8)'; c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = 3 + 7 * u; var T = P[5]; c.beginPath(); c.moveTo(236, 62); c.lineTo(250, 92); c.lineTo(238, 122); c.lineTo(256, 146); c.lineTo(T[0], T[1] + 6); c.stroke();
    path(0); var g = c.createLinearGradient(0, 262 - 110 * s, 0, 262 + 80 * s); g.addColorStop(0, '#110b06'); g.addColorStop(.6, '#33241a'); g.addColorStop(1, '#7a6448'); c.fillStyle = g; c.fill();
    c.save(); path(0); c.clip(); path(12 * s); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 12 * s; c.stroke();
    if (u > .35) { var q = (u - .35) / .65;
      [[112, 263, 26, 5], [132, 262, 12, 3], [192, 215, 46, 7], [214, 210, 18, 4], [274, 168, 62, 8], [292, 170, 24, 4], [342, 176, 34, 5], [374, 193, 56, 7], [396, 190, 16, 3], [468, 214, 30, 5], [492, 214, 14, 3]].forEach(function (d) { drip(c, 286 + (d[0] - 286) * s, 262 + (d[1] - 262) * s - 3, d[2] * q * s, d[3] * s, 1); });
      [[122, 318, 16, 8], [214, 316, 28, 9], [232, 312, 12, 6], [338, 312, 44, 11], [362, 304, 18, 6], [452, 312, 22, 9]].forEach(function (d) { drip(c, 286 + (d[0] - 286) * s, 262 + (d[1] - 262) * s + 4, d[2] * q * s, d[3] * s, -1); });
      c.fillStyle = 'rgba(86,170,228,.72)'; c.beginPath(); c.ellipse(286 - 16 * s, 262 + 44 * s, 78 * s, 8 * s, 0, 0, TAU); c.fill(); }
    c.restore();
    path(0); c.strokeStyle = 'rgba(255,244,220,.38)'; c.lineWidth = 2; c.stroke();
  }
  function vCave(c, w, h, t, u, bare) {
    var k = kk(c);
    var R = block('vc-R', jag([[-10, 70], [120, 40], [330, 56], [550, 34], [550, 370], [-10, 370]], 7, 13), 'lime', 13, k, { bevel: 22, facet: 62 });
    sky(c, w, h, 0);
    c.save(); c.scale(w / 540, h / 360);
    put(c, R);
    /* 지층 선 */
    c.strokeStyle = 'rgba(110,96,70,.35)'; c.lineWidth = 2.5; [128, 196, 272].forEach(function (yy, j) { c.beginPath(); c.moveTo(0, yy); for (var i = 1; i <= 18; i++) c.lineTo(i * 30, yy + (hs(j * 40 + i) - .5) * 9); c.stroke(); });
    cave(c, u);
    if (!bare) drops(c, 120, 440, 4, 62, t, 12);
    for (var i = 0; i < (bare ? 0 : 8); i++) { var v = (t * .5 + i / 8) % 1; dot(c, 290 + (hs(i) - .5) * 60, lerp(70, 160, v), 3, 'rgba(150,210,255,' + (1 - v) + ')'); }
    c.restore();
  }

  /* =========================================================
     실험 ① 얼음사탕 빻기
     ========================================================= */
  function createCandy() {
    var S, logs = [], C = { x: 400, y: 392, R: 300, in: 262 };
    function poly(cx, cy, r, seed) { var P = [], n = 7; for (var i = 0; i < n; i++) { var a = i * TAU / n + hs(seed) * 2, q = r * (.84 + .32 * hs(seed * 9 + i)); P.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]); } return P; }
    function area(P) { var s = 0; for (var i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; }
    function cen(P) { var x = 0, y = 0, A = 0; for (var i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length], f = a[0] * b[1] - b[0] * a[1]; A += f; x += (a[0] + b[0]) * f; y += (a[1] + b[1]) * f; } if (!A) return [P[0][0], P[0][1]]; return [x / (3 * A), y / (3 * A)]; }
    function clip(P, o, n, sign) { var out = []; for (var i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length], da = ((a[0] - o[0]) * n[0] + (a[1] - o[1]) * n[1]) * sign, db = ((b[0] - o[0]) * n[0] + (b[1] - o[1]) * n[1]) * sign; if (da >= 0) out.push(a); if ((da > 0 && db < 0) || (da < 0 && db > 0)) { var u = da / (da - db); out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); } } return out; }
    var ID = 0;
    function piece(P) { var m = cen(P), A = area(P); return { P: P.map(function (p) { return [p[0] - m[0], p[1] - m[1]]; }), x: m[0], y: m[1], A: A, r: Math.sqrt(A / Math.PI), d: 0, vx: 0, vy: 0, id: ++ID }; }
    function reset() {
      ID = 0;
      S = { p: [[C.x - 92, C.y - 80, 80, 3], [C.x + 90, C.y - 66, 76, 5], [C.x - 60, C.y + 96, 82, 8], [C.x + 104, C.y + 88, 72, 12]].map(function (a) { return piece(poly(a[0], a[1], a[2], a[3])); }),
        px: 850, py: 300, held: false, lx: 0, ly: 0, hits: 0, t: 0, mile: 0, dust: [], msg: '막자를 잡아 끌어 얼음사탕을 눌러요', nsp: 0 };
    }
    reset();
    var TOTAL = null;
    function split(q) {
      if (q.r < 15) return;
      var W = q.P.map(function (p) { return [p[0] + q.x, p[1] + q.y]; }), a = hs(q.id * 3.7) * Math.PI, n = [Math.cos(a), Math.sin(a)], o = [q.x + (hs(q.id) - .5) * q.r * .3, q.y + (hs(q.id + 5) - .5) * q.r * .3];
      var A = clip(W, o, n, 1), B = clip(W, o, n, -1); if (A.length < 3 || B.length < 3) return;
      var i = S.p.indexOf(q), a1 = piece(A), b1 = piece(B); a1.vx = n[0] * 90; a1.vy = n[1] * 90; b1.vx = -n[0] * 90; b1.vy = -n[1] * 90; S.p.splice(i, 1, a1, b1); S.nsp++;
      for (var k = 0; k < 8; k++) S.dust.push({ x: o[0], y: o[1], vx: (hs(S.nsp * 9 + k) - .5) * 220, vy: (hs(S.nsp * 5 + k) - .5) * 220, t: 0 });
    }
    function crush(x, y, amount) {
      var list = S.p.slice(), any = false;
      list.forEach(function (q) {
        var dx = q.x - x, dy = q.y - y, d = Math.hypot(dx, dy), reach = 40 + q.r * .7;
        if (d < reach) { any = true; q.d += amount * (q.r > 45 ? 1 : .85); var push = (reach - d) * 2.2; if (d > .1) { q.vx += dx / d * push; q.vy += dy / d * push; } if (q.d >= 1) split(q); }
      });
      return any;
    }
    function step(dt) {
      S.t += dt;
      for (var it = 0; it < 2; it++) {
        for (var i = 0; i < S.p.length; i++) { var a = S.p[i]; for (var j = i + 1; j < S.p.length; j++) { var b = S.p[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), m = (a.r + b.r) * .96; if (d < m && d > .01) { var f = (m - d) / d * .4; a.x -= dx * f * (b.A / (a.A + b.A)); a.y -= dy * f * (b.A / (a.A + b.A)); b.x += dx * f * (a.A / (a.A + b.A)); b.y += dy * f * (a.A / (a.A + b.A)); } } }
      }
      S.p.forEach(function (q) { q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= Math.pow(.002, dt); q.vy *= Math.pow(.002, dt); var dx = q.x - C.x, dy = q.y - C.y, d = Math.hypot(dx, dy), m = C.in - q.r - 6; if (d > m && d > 0) { q.x = C.x + dx / d * m; q.y = C.y + dy / d * m; } });
      S.dust = S.dust.filter(function (p) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .9; p.vy *= .9; return p.t < .6; });
      var n = S.p.length, lv = n >= 40 ? 3 : n >= 20 ? 2 : n >= 9 ? 1 : 0;
      if (lv > S.mile) { S.mile = lv; var mx = 0; S.p.forEach(function (q) { mx = Math.max(mx, q.r); }); logs.push('누르기 <b>' + S.hits + '번</b> → 조각 <b>' + n + '개</b> · 가장 큰 조각 <b>' + Math.round(mx / 82 * 100) + '</b>(처음 100) · 전체 질량 40.0 g'); }
    }
    function crystal(c, q) {
      c.save(); c.translate(q.x, q.y);
      var P = q.P, r = q.r;
      c.fillStyle = 'rgba(20,30,50,.32)'; c.beginPath(); P.forEach(function (p, i) { i ? c.lineTo(p[0] + r * .16, p[1] + r * .2) : c.moveTo(p[0] + r * .16, p[1] + r * .2); }); c.closePath(); c.fill();
      pathP(c, P); var g = c.createLinearGradient(-r, -r, r, r); g.addColorStop(0, '#ffffff'); g.addColorStop(.45, '#dfeefb'); g.addColorStop(1, '#93b8d8'); c.fillStyle = g; c.fill();
      for (var i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, l = Math.hypot(mx, my) || 1, lit = (-mx * .55 - my * .7) / l;
        c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(b[0] * .55, b[1] * .55); c.lineTo(a[0] * .55, a[1] * .55); c.closePath();
        c.fillStyle = lit > 0 ? 'rgba(255,255,255,' + (.18 + .6 * lit) + ')' : 'rgba(60,112,160,' + (-.5 * lit + .06) + ')'; c.fill();
        c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1; c.stroke(); }
      pathP(c, P.map(function (p) { return [p[0] * .55, p[1] * .55]; })); c.fillStyle = 'rgba(235,248,255,.55)'; c.fill();
      if (r > 20) { c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 2.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-r * .34, -r * .06); c.lineTo(-r * .08, -r * .3); c.stroke(); }
      pathP(c, P); c.strokeStyle = 'rgba(70,110,150,.75)'; c.lineWidth = 1.4; c.stroke();
      c.restore();
    }
    function mortar(c) {
      c.fillStyle = 'rgba(0,0,0,.45)'; c.beginPath(); c.ellipse(C.x + 14, C.y + 22, C.R + 8, C.R + 2, 0, 0, TAU); c.fill();
      var g = c.createLinearGradient(C.x - C.R, C.y - C.R, C.x + C.R, C.y + C.R); g.addColorStop(0, '#f6f4ee'); g.addColorStop(.5, '#cfcac0'); g.addColorStop(1, '#85807a'); dot(c, C.x, C.y, C.R, g);
      var g2 = c.createLinearGradient(C.x - C.in, C.y - C.in, C.x + C.in, C.y + C.in); g2.addColorStop(0, '#8d8980'); g2.addColorStop(.5, '#cbc6bb'); g2.addColorStop(1, '#f4f1e8'); dot(c, C.x, C.y, C.in + 10, g2);
      var g3 = c.createRadialGradient(C.x + 40, C.y + 50, 20, C.x, C.y, C.in); g3.addColorStop(0, '#ded9cf'); g3.addColorStop(.75, '#c3beb3'); g3.addColorStop(1, '#9d988e'); dot(c, C.x, C.y, C.in - 2, g3);
      for (var i = 0; i < 420; i++) { var a = hs(i) * TAU, q = Math.sqrt(hs(i + 99)) * (C.in - 6); dot(c, C.x + Math.cos(a) * q, C.y + Math.sin(a) * q, .9 + hs(i * 3), 'rgba(80,72,60,.18)'); }
      c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 4; c.beginPath(); c.arc(C.x, C.y, C.R - 6, 3.5, 4.8); c.stroke();
    }
    function pestle(c, x, y, down) {
      /* 끝(x,y)에서 오른쪽 위로 뻗은 사기 막자 */
      var lift = down ? 0 : 14;
      c.save(); c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(x + 6 + lift, y + 10 + lift, 40, 34, 0, 0, TAU); c.fill();
      c.translate(x, y - lift); c.rotate(-.78);
      var g = c.createLinearGradient(0, -40, 0, 40); g.addColorStop(0, '#fbfaf6'); g.addColorStop(.45, '#d8d3c8'); g.addColorStop(1, '#7e786e');
      c.fillStyle = g; c.beginPath(); c.moveTo(0, -40); c.bezierCurveTo(52, -38, 78, -20, 130, -18); c.lineTo(226, -24); c.bezierCurveTo(262, -24, 262, 24, 226, 24); c.lineTo(130, 18); c.bezierCurveTo(78, 20, 52, 38, 0, 40); c.bezierCurveTo(-40, 40, -40, -40, 0, -40); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(2, -26); c.bezierCurveTo(50, -26, 80, -9, 132, -9); c.lineTo(226, -12); c.stroke();
      c.strokeStyle = '#ffd60a'; c.lineWidth = 9; c.beginPath(); c.moveTo(196, -23); c.lineTo(196, 23); c.stroke();
      c.restore();
    }
    function draw(c) {
      var bg = c.createLinearGradient(0, 0, 0, 760); bg.addColorStop(0, '#2b3a50'); bg.addColorStop(1, '#141d2b'); c.fillStyle = bg; c.fillRect(0, 0, 1120, 760);
      mortar(c);
      S.p.forEach(function (q) { crystal(c, q); });
      S.dust.forEach(function (p) { dot(c, p.x, p.y, 3 * (1 - p.t / .6), 'rgba(255,255,255,' + (1 - p.t / .6) + ')'); });
      /* 전자저울 값 */
      var bx = 758, by = 452, bw = 344;
      c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, bx + 8, by + 10, bw, 288, 24); c.fill();
      var g = c.createLinearGradient(0, by, 0, by + 280); g.addColorStop(0, '#e9ecf1'); g.addColorStop(1, '#aab2bd'); c.fillStyle = g; rr(c, bx, by, bw, 288, 24); c.fill();
      txt(c, '전체 질량 (사탕만)', bx + bw / 2, by + 46, '#232a35', 26, 'center', 800);
      c.fillStyle = '#10241a'; rr(c, bx + 34, by + 64, bw - 68, 74, 12); c.fill(); txt(c, '40.0 g', bx + bw / 2, by + 118, '#6dfbb0', 46, 'center', 800);
      txt(c, '조각 수', bx + 46, by + 190, '#232a35', 28, 'left', 800); txt(c, S.p.length + '개', bx + bw - 46, by + 190, '#0b57b8', 36, 'right', 900);
      txt(c, '누른 횟수', bx + 46, by + 246, '#232a35', 28, 'left', 800); txt(c, S.hits + '번', bx + bw - 46, by + 246, '#0b57b8', 36, 'right', 900);
      pestle(c, S.px, S.py, S.held);
      pill(c, S.msg, 400, 52, '#ffd60a', 28);
    }
    function down(x, y) {
      var onStick = Math.hypot(x - S.px, y - S.py) < 62 || distSeg(x, y, S.px, S.py, S.px + 172, S.py - 170) < 46;
      var inBowl = Math.hypot(x - C.x, y - C.y) < C.in;
      if (!onStick && !inBowl) return false;
      S.held = true; if (inBowl) { S.px = x; S.py = y; } S.ox = S.px - x; S.oy = S.py - y; S.lx = S.px; S.ly = S.py;
      if (Math.hypot(S.px - C.x, S.py - C.y) < C.in && crush(S.px, S.py, .5)) S.hits++;
      S.msg = '누르고 문지르며 조각을 살펴봐요';
      return true;
    }
    function move(x, y) {
      if (!S.held) return; var nx = cl(x + S.ox, 60, 900), ny = cl(y + S.oy, 90, 700), d = Math.hypot(nx - S.lx, ny - S.ly);
      S.px = nx; S.py = ny;
      if (d > 16) { if (Math.hypot(nx - C.x, ny - C.y) < C.in && crush(nx, ny, Math.min(.34, d / 190))) { S.acc = (S.acc || 0) + d; if (S.acc > 130) { S.acc = 0; S.hits++; } } S.lx = nx; S.ly = ny; }
    }
    function up() { S.held = false; }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: S.p.length }; }, _: function () { return S; } };
  }
  function distSeg(px, py, ax, ay, bx, by) { var dx = bx - ax, dy = by - ay, u = cl(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(px - ax - dx * u, py - ay - dy * u); }

  /* =========================================================
     실험 ② 바위틈의 물 (얼었다 녹았다)
     ========================================================= */
  var ICE_TH = [0, .018, .04, .066, .098, .14], ICE_TIP = [392, 430, 478, 524, 576, 648];
  function createIce() {
    var S, logs = [], JUG0 = { x: 150, y: 250 }, TOP = 168, CX = 505;
    function reset() { S = { n: 0, th: 0, tip: ICE_TIP[0], temp: 12, water: 0, ice: 0, jx: JUG0.x, jy: JUG0.y, drag: null, t: 0, counted: false, dryLog: false, pour: false, msg: '물병을 끌어 바위틈에 물을 부어요', split: 0 }; }
    reset();
    function halves(c) {
      var k = kk(c);
      var L = block('ic-L', jag([[232, 660], [250, 430], [302, 270], [392, 178], [504, 166], [494, 262], [512, 344], [496, 448], [514, 540], [504, 660]], 8, 17), 'granite', 17, k);
      var R = block('ic-R', jag([[504, 660], [514, 540], [496, 448], [512, 344], [494, 262], [504, 166], [622, 186], [726, 300], [776, 470], [792, 660]], 8, 19), 'granite', 19, k);
      return [L, R];
    }
    function temp2y(v) { return lerp(580, 220, (v + 15) / 35); }
    function y2temp(y) { return cl((580 - y) / 360 * 35 - 15, -15, 20); }
    function step(dt) {
      S.t += dt;
      var target = ICE_TH[S.n]; S.th += (target - S.th) * Math.min(1, dt * 3); S.tip += (ICE_TIP[S.n] - S.tip) * Math.min(1, dt * 3);
      if (S.n >= 5) S.split = Math.min(1, S.split + dt * .9);
      S.pour = false;
      if (S.drag === 'jug' && Math.hypot(S.jx - (CX - 108), S.jy - (TOP - 74)) < 92 && S.n < 5) {
        if (S.temp > 0) { if (S.water < 1) { S.water = Math.min(1, S.water + dt * .8); S.pour = true; if (S.water >= 1) S.msg = '틈에 물이 찼어요. 이제 온도 손잡이를 끌어 내려요'; } }
        else S.msg = '영하에서는 물병의 물도 얼어요. 온도를 0 ℃ 위로 올려요';
      }
      if (S.temp <= -1) {
        if (S.water > .5) { S.ice = Math.min(1, S.ice + dt * .7 * Math.min(1, -S.temp / 5));
          if (S.ice >= 1 && !S.counted) { S.counted = true; S.n = Math.min(5, S.n + 1);
            logs.push(S.n >= 5 ? '<b>' + S.n + '번째</b> 얼었을 때 → 바위가 <b>둘로 갈라졌어요</b>' : '<b>' + S.n + '번째</b> 물이 얼었을 때 → 틈이 <b>더 벌어졌어요</b> (너비 ' + Math.round(10 + ICE_TH[S.n] * 420) + ', 처음 10)');
            S.msg = S.n >= 5 ? '바위가 갈라졌어요! [처음으로]를 눌러 물 없이도 해 봐요' : '틈이 벌어졌어요. 온도를 다시 올려 녹여 봐요'; } }
        else if (S.n === 0 && !S.dryLog && S.temp <= -6 && S.water < .05) { S.dryLog = true; logs.push('<b>물이 없을 때</b> 영하로 내려도 → 틈은 <b>거의 그대로</b>'); S.msg = '온도를 다시 올리고, 이번에는 물을 붓고 해 봐요'; }
      }
      else if (S.temp >= 1) { if (S.ice > 0) { S.ice = Math.max(0, S.ice - dt * .9); if (S.ice === 0 && S.counted) { S.counted = false; if (S.n < 5) S.msg = '녹은 물이 벌어진 틈에 또 스며들었어요. 다시 얼려 봐요'; } } }
    }
    function jug(c, x, y, tilt) {
      c.save(); c.translate(x, y); c.rotate(tilt);
      var g = c.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, 'rgba(220,240,255,.85)'); g.addColorStop(.3, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(150,190,220,.75)');
      c.fillStyle = 'rgba(60,150,225,.85)'; rr(c, -50, -6, 100, 66, 14); c.fill();
      c.fillStyle = g; c.beginPath(); c.moveTo(-54, -62); c.lineTo(46, -62); c.lineTo(72, -76); c.lineTo(56, -46); c.lineTo(56, 52); c.quadraticCurveTo(56, 66, 42, 66); c.lineTo(-40, 66); c.quadraticCurveTo(-54, 66, -54, 52); c.closePath(); c.globalAlpha = .55; c.fill(); c.globalAlpha = 1; c.strokeStyle = '#e8f4ff'; c.lineWidth = 3; c.stroke();
      c.lineWidth = 11; c.strokeStyle = '#cfe3f4'; c.beginPath(); c.moveTo(-54, -36); c.bezierCurveTo(-104, -34, -102, 36, -54, 36); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 5; c.beginPath(); c.moveTo(-36, -46); c.lineTo(-36, 40); c.stroke();
      c.restore();
    }
    function draw(c) {
      var night = cl((8 - S.temp) / 20, 0, 1);
      sky(c, 1120, 760, night);
      if (night > .35) for (var i = 0; i < 60; i++) dot(c, hs(i) * 900, hs(i * 3) * 330, 1 + hs(i * 7), 'rgba(255,255,255,' + (night - .3) * (.5 + .5 * Math.sin(S.t * 2 + i)) + ')');
      else { var sg = c.createRadialGradient(820, 90, 10, 820, 90, 90); sg.addColorStop(0, 'rgba(255,240,180,.95)'); sg.addColorStop(.35, 'rgba(255,220,120,.7)'); sg.addColorStop(1, 'rgba(255,220,120,0)'); dot(c, 820, 90, 90, sg); }
      if (night > .5) for (var s = 0; s < 46; s++) { var sx = (hs(s * 9) * 1120 + S.t * 14) % 1120, sy = (hs(s * 5) * 660 + S.t * (30 + 26 * hs(s))) % 640; dot(c, sx, sy, 1.6 + 2.2 * hs(s), 'rgba(255,255,255,.8)'); }
      ground(c, 'ice', 0, 648, 1120, 112);
      var H = halves(c), th = S.th, sp = S.split, py = S.tip;
      function half(im, sign) { c.save(); if (sp > 0) { var bx = sign < 0 ? 250 : 790; c.translate(sign * 26 * sp, 0); c.translate(bx, 660); c.rotate(sign * (th * .4 + .07 * sp)); c.translate(-bx, -660); } else { c.translate(CX + sign * th * 40, py); c.rotate(sign * th * .45); c.translate(-CX, -py); } put(c, im); c.restore(); }
      half(H[0], -1); half(H[1], 1);
      var gap = 14 + th * 620;
      if (sp < .05) iceCrack(c, CX, TOP + 8, py, gap, S.water, S.ice, S.t);
      else { if (S.ice > 0) { c.save(); c.globalAlpha = S.ice; for (var j = 0; j < 9; j++) pebbleIce(c, CX - 40 + hs(j) * 80, 620 + hs(j * 3) * 34, 8 + 12 * hs(j * 7), j); c.restore(); } for (var q = 0; q < 16; q++) pebble(c, CX - 70 + hs(q * 5) * 140, 648 + hs(q * 9) * 16, 4 + 9 * hs(q), q); }
      tuft(c, 180, 656, 44, 3, S.t); tuft(c, 850, 658, 36, 8, S.t);
      /* 붓는 물 */
      var near = S.drag === 'jug' && Math.hypot(S.jx - (CX - 108), S.jy - (TOP - 74)) < 92;
      if (S.drag === 'jug' && !near && S.n < 5) { c.setLineDash([10, 9]); c.lineWidth = 3; c.strokeStyle = 'rgba(255,214,10,.9)'; c.beginPath(); c.arc(CX - 108, TOP - 74, 80, 0, TAU); c.stroke(); c.setLineDash([]); }
      if (S.pour) { c.strokeStyle = 'rgba(90,180,240,.95)'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(S.jx + 74, S.jy - 40); c.quadraticCurveTo(CX - 4, S.jy - 54, CX, TOP + 20); c.stroke(); c.strokeStyle = 'rgba(220,245,255,.9)'; c.lineWidth = 2.5; c.setLineDash([8, 12]); c.lineDashOffset = -S.t * 90; c.stroke(); c.setLineDash([]); }
      jug(c, S.jx, S.jy, near && S.temp > 0 ? .62 : 0);
      /* 온도 손잡이 */
      var X = 990;
      c.fillStyle = 'rgba(10,16,28,.82)'; rr(c, X - 90, 130, 190, 520, 26); c.fill();
      txt(c, '온도', X + 5, 180, '#fff', 30, 'center', 800);
      var g = c.createLinearGradient(0, 220, 0, 580); g.addColorStop(0, '#ff8a3c'); g.addColorStop(.55, '#ffd9a0'); g.addColorStop(.6, '#bfe4ff'); g.addColorStop(1, '#3f7ad8'); c.fillStyle = g; rr(c, X - 40, 214, 24, 372, 12); c.fill();
      var y0 = temp2y(0); c.strokeStyle = '#fff'; c.lineWidth = 3; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(X - 52, y0); c.lineTo(X + 72, y0); c.stroke(); c.setLineDash([]); txt(c, '0 ℃', X + 70, y0 - 10, '#fff', 24, 'right', 800);
      var y = temp2y(S.temp); c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(X - 28, y, 30, 0, TAU); c.fill(); c.strokeStyle = '#3a2d00'; c.lineWidth = 3; c.stroke(); txt(c, '↕', X - 28, y + 10, '#1c1600', 28, 'center', 900);
      txt(c, (S.temp > 0 ? '+' : '') + Math.round(S.temp) + ' ℃', X + 5, 630, S.temp <= 0 ? '#9fd3ff' : '#ffd2a8', 32, 'center', 900);
      if (S.n > 0 || S.counted) pill(c, '얼었던 횟수 ' + S.n + '번', 160, 96, '#fff', 28);
      if (S.ice > .9 && S.n < 5) pill(c, '얼음: 부피가 커졌어요', 300, 700, '#cfeaff', 28);
      pill(c, S.msg, 505, 56, '#ffd60a', 26);
    }
    function pebbleIce(c, x, y, r, i) { pebble(c, x, y, r, i, ['#d8f0ff', '#bfe4f7', '#eefaff']); }
    function down(x, y) {
      if (Math.abs(x - 962) < 66 && y > 190 && y < 610) { S.drag = 'temp'; S.temp = y2temp(y); return true; }
      if (Math.abs(x - S.jx) < 100 && Math.abs(y - S.jy) < 90) { S.drag = 'jug'; S.ox = S.jx - x; S.oy = S.jy - y; return true; }
      return false;
    }
    function move(x, y) { if (S.drag === 'temp') S.temp = y2temp(y); else if (S.drag === 'jug') { S.jx = cl(x + S.ox, 80, 860); S.jy = cl(y + S.oy, 80, 660); } }
    function up() { if (S.drag === 'jug') { S.jx = JUG0.x; S.jy = JUG0.y; } S.drag = null; }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: S.n }; }, _: function () { return S; } };
  }

  /* =========================================================
     실험 ③ 씨앗 · 공기 · 빗물 — 바위에 놓고 세월 손잡이
     ========================================================= */
  var AG = ['seed', 'air', 'water'], AGN = { seed: '나무 씨앗', air: '공기 (산소)', water: '빗물·지하수' };
  var RK = [['granite', '틈 있는 화강암'], ['iron', '철 든 검은 암석'], ['lime', '석회암']];
  function createAgent() {
    var S, logs = [], seen = {};
    var XS = [190, 560, 930], BASE = 560;
    function home(i) { return { x: 240 + i * 320, y: 150 }; }
    function reset() { S = { on: [null, null, null], u: 0, drag: null, x: 0, y: 0, t: 0, msg: '위의 것을 끌어 바위에 놓고, 아래 세월 손잡이를 밀어요', done: {} }; }
    reset();
    function step(dt) {
      S.t += dt;
      if (S.u > .9) S.on.forEach(function (a, i) {
        if (!a || S.done[i + a]) return; S.done[i + a] = true; seen[i + a] = true;
        var R = {
          seed: ['<b>씨앗 · 화강암</b> → 뿌리가 자라며 <b>틈이 벌어졌어요</b>', '<b>씨앗 · 검은 암석</b> → 틈이 없어 풀만 조금 났어요', '<b>씨앗 · 석회암</b> → 작은 틈에 뿌리가 내려 <b>조금 벌어졌어요</b>'],
          air: ['<b>공기 · 화강암</b> → 겉이 <b>조금 누렇게</b> 변했어요', '<b>공기 · 검은 암석</b> → 겉이 <b>붉게 변하고</b> 부스러졌어요', '<b>공기 · 석회암</b> → 눈에 띄는 변화가 없었어요'],
          water: ['<b>빗물 · 화강암</b> → 겉만 조금 상했어요. 훨씬 오래 걸려요', '<b>빗물 · 검은 암석</b> → 겉만 조금 상했어요. 훨씬 오래 걸려요', '<b>빗물·지하수 · 석회암</b> → 녹아서 <b>구멍(동굴)</b>이 커졌어요']
        };
        logs.push(R[a][i]);
      });
    }
    function rocks(c) {
      var k = kk(c);
      return [
        [block('ag-gL', jag([[40, 560], [56, 430], [112, 340], [196, 318], [184, 392], [200, 450], [192, 560]], 6, 23), 'granite', 23, k), block('ag-gR', jag([[192, 560], [200, 450], [184, 392], [196, 318], [284, 346], [334, 448], [346, 560]], 6, 24), 'granite', 24, k)],
        [block('ag-i', jag([[410, 560], [424, 424], [494, 336], [606, 322], [690, 398], [716, 560]], 9, 27), 'iron', 27, k)],
        [block('ag-l', jag([[778, 560], [788, 372], [860, 330], [1004, 322], [1074, 392], [1086, 560]], 8, 29), 'lime', 29, k)]
      ];
    }
    function icon(c, a, x, y, s) {
      if (a === 'seed') { var g = c.createRadialGradient(x - 8 * s, y - 8 * s, 2, x, y, 26 * s); g.addColorStop(0, '#d9a86a'); g.addColorStop(1, '#6b4320'); c.fillStyle = g; c.beginPath(); c.ellipse(x, y + 6 * s, 17 * s, 23 * s, .35, 0, TAU); c.fill(); c.strokeStyle = '#6fb048'; c.lineWidth = 4 * s; c.beginPath(); c.moveTo(x + 4 * s, y - 13 * s); c.quadraticCurveTo(x + 4 * s, y - 30 * s, x + 18 * s, y - 32 * s); c.stroke(); c.fillStyle = '#87c455'; c.beginPath(); c.ellipse(x + 18 * s, y - 32 * s, 12 * s, 6 * s, -.4, 0, TAU); c.fill(); }
      else if (a === 'air') { o2(c, x - 14 * s, y - 8 * s, 10 * s); o2(c, x + 18 * s, y + 4 * s, 10 * s); o2(c, x - 8 * s, y + 20 * s, 10 * s); }
      else { [[-16, 2, 1], [14, -8, 1.25], [10, 22, .8]].forEach(function (p) { var dx = x + p[0] * s, dy = y + p[1] * s, q = p[2] * s; var g = c.createRadialGradient(dx - 3 * q, dy, 1, dx, dy, 14 * q); g.addColorStop(0, '#e6f6ff'); g.addColorStop(1, '#2f8fd8'); c.fillStyle = g; c.beginPath(); c.moveTo(dx, dy - 20 * q); c.bezierCurveTo(dx + 8 * q, dy - 6 * q, dx + 12 * q, dy, dx + 12 * q, dy + 4 * q); c.arc(dx, dy + 4 * q, 12 * q, 0, Math.PI); c.bezierCurveTo(dx - 12 * q, dy, dx - 8 * q, dy - 6 * q, dx, dy - 20 * q); c.fill(); }); }
    }
    function chip(c, a, x, y, held) {
      c.save(); c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, x - 138 + 6, y - 54 + (held ? 14 : 6), 276, 108, 22); c.fill();
      var g = c.createLinearGradient(0, y - 54, 0, y + 54); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#dfe6ee'); c.fillStyle = g; rr(c, x - 138, y - 54, 276, 108, 22); c.fill(); c.strokeStyle = '#ffd60a'; c.lineWidth = held ? 6 : 3; c.stroke();
      icon(c, a, x - 90, y + 2, 1.05); txt(c, AGN[a], x + 26, y + 10, '#14202e', 25, 'center', 900); c.restore();
    }
    function draw(c) {
      sky(c, 1120, 760, 0);
      CRA.cloud(c, 130, 270, .5, 3); CRA.cloud(c, 1010, 250, .4, 5);
      ground(c, 'ag', 0, BASE - 6, 1120, 206);
      var R = rocks(c), u = S.u;
      for (var i = 0; i < 3; i++) {
        var a = S.on[i];
        if (i === 0) {
          var open = 3 + (a === 'seed' ? 30 * ss(.2, 1, u) : 0);
          put(c, R[0][0], -open / 2); put(c, R[0][1], open / 2);
          c.fillStyle = '#22170f'; c.beginPath(); c.moveTo(194 - open / 2 - 2, 320); c.lineTo(192, 450); c.lineTo(194 + open / 2 + 2, 320); c.closePath(); c.fill();
          if (a === 'air') { rust(c, R[0][0], 'ag0L', 8, u * .4, -open / 2); rust(c, R[0][1], 'ag0R', 9, u * .4, open / 2); }
        } else {
          var rk = R[i][0];
          if (i === 2 && a === 'water') {
            var sh = 1 - .1 * ss(.2, 1, u);
            c.save(); c.translate(XS[2], BASE); c.scale(1, sh); c.translate(-XS[2], -BASE); put(c, rk); c.restore();
            hole(c, 944, 498, 92 * ss(.1, 1, u), 44 * ss(.1, 1, u), 51); hole(c, 862, 446, 30 * ss(.25, 1, u), 22 * ss(.25, 1, u), 57); hole(c, 1010, 398, 14 * ss(.35, 1, u), 30 * ss(.35, 1, u), 61); hole(c, 880, 380, 11 * ss(.45, 1, u), 9 * ss(.45, 1, u), 63);
          } else put(c, rk);
          if (a === 'air' && i === 1) rust(c, rk, 'ag1', 5, u);
          if (a === 'water') rust(c, rk, 'ag' + i + 'w', 12 + i, i === 1 ? u * .18 : 0);
        }
        if (a === 'seed') {
          var tx = i === 0 ? 193 : XS[i] + (i === 1 ? 20 : 10), ty = i === 0 ? 322 : i === 1 ? 330 : 327;
          if (i === 1) { tuft(c, tx, ty + 6, 12 + 40 * ss(.1, .8, u), 4, S.t); tuft(c, tx - 40, ty + 14, 30 * ss(.3, .9, u), 9, S.t); }
          else { if (i === 2 && u > .3) { c.strokeStyle = '#3d3426'; c.lineWidth = 2 + 9 * ss(.3, 1, u); c.beginPath(); c.moveTo(tx, ty); c.lineTo(tx - 12, ty + 40); c.lineTo(tx + 4, ty + 84); c.lineTo(tx - 6, ty + 124); c.stroke(); }
            root(c, tx, ty, i === 0 ? 150 : 110, ss(.08, 1, u), i === 0 ? 13 : 9, 6 + i);
            if (u < .06) icon(c, 'seed', tx, ty - 12, .8); else tree(c, tx, ty + 4, (i === 0 ? .72 : .56) * ss(.04, 1, u), S.t, 3 + i); }
        }
        if (a === 'air') for (var j = 0; j < 6; j++) { var an = j * TAU / 6 + S.t * .5, ox = XS[i] + Math.cos(an) * 160, oy = 430 + Math.sin(an) * 122; if (oy < BASE - 24) o2(c, ox, oy, 9); }
        if (a === 'water') drops(c, XS[i] - 110, XS[i] + 110, 240, i === 2 ? 340 : 350, S.t + i, 12);
        if (a === 'air' && u > .5 && i === 1) for (var p = 0; p < 22; p++) { if (p > (u - .5) * 44) break; pebble(c, 420 + hs(p * 3) * 290, BASE + 4 + hs(p * 7) * 18, 3 + 6 * hs(p), p, ['#a9562c', '#8d4a2a', '#b8683a']); }
        if (a === 'water' && i === 2 && u > .2) { c.strokeStyle = 'rgba(120,195,245,.85)'; c.lineWidth = 9 * ss(.2, .6, u); c.lineCap = 'round'; c.beginPath(); c.moveTo(930, 522); c.quadraticCurveTo(960, 570, 1030, 578); c.lineTo(1120, 582); c.stroke(); c.setLineDash([6, 14]); c.lineDashOffset = -S.t * 40; c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; c.stroke(); c.setLineDash([]); }
        if (S.drag && Math.hypot(S.x - XS[i], S.y - 430) < 170) { c.strokeStyle = '#ffd60a'; c.lineWidth = 6; c.setLineDash([14, 10]); rr(c, XS[i] - 170, 250, 340, 320, 30); c.stroke(); c.setLineDash([]); }
        pill(c, RK[i][1] + (a ? ' + ' + AGN[a].split(' ')[0] : ''), XS[i], 620, a ? '#ffd60a' : '#fff', 24);
      }
      /* 세월 손잡이 */
      c.fillStyle = 'rgba(10,16,28,.88)'; rr(c, 60, 652, 1000, 92, 26); c.fill();
      txt(c, '세월', 116, 710, '#fff', 30, 'center', 800);
      c.fillStyle = 'rgba(255,255,255,.22)'; rr(c, 200, 690, 590, 16, 8); c.fill(); c.fillStyle = '#ffd60a'; if (S.u > 0) { rr(c, 200, 690, Math.max(16, 590 * S.u), 16, 8); c.fill(); }
      dot(c, 200 + 590 * S.u, 698, 30, '#ffd60a'); txt(c, '↔', 200 + 590 * S.u, 708, '#1c1600', 28, 'center', 900);
      txt(c, S.u < .02 ? '처음' : S.u < .5 ? '오랜 시간' : '아주 오랜 시간', 945, 708, '#fff', 25, 'center', 800);
      for (var n = 0; n < 3; n++) { var h = home(n); if (S.drag === AG[n]) { c.globalAlpha = .35; chip(c, AG[n], h.x, h.y); c.globalAlpha = 1; } else chip(c, AG[n], h.x, h.y); }
      if (S.drag && S.drag !== 'time') chip(c, S.drag, S.x, S.y, true);
      pill(c, S.msg, 560, 54, '#ffd60a', 26);
    }
    function down(x, y) {
      if (y > 645 && x > 160 && x < 830) { S.drag = 'time'; S.u = cl((x - 200) / 590, 0, 1); if (!S.on[0] && !S.on[1] && !S.on[2]) S.msg = '먼저 위의 것을 바위에 끌어 놓아요'; return true; }
      for (var n = 0; n < 3; n++) { var h = home(n); if (Math.abs(x - h.x) < 140 && Math.abs(y - h.y) < 58) { S.drag = AG[n]; S.x = x; S.y = y; return true; } }
      return false;
    }
    function move(x, y) { if (S.drag === 'time') { S.u = cl((x - 200) / 590, 0, 1); if (S.u > .9 && (S.on[0] || S.on[1] || S.on[2])) S.msg = '[처음으로]를 누르고 다른 짝으로도 해 봐요'; } else if (S.drag) { S.x = x; S.y = y; } }
    function up() {
      if (S.drag && S.drag !== 'time') for (var i = 0; i < 3; i++) if (Math.hypot(S.x - XS[i], S.y - 430) < 170) { S.on[i] = S.drag; delete S.done[i + S.drag]; S.u = 0; S.msg = '이제 아래 세월 손잡이를 오른쪽으로 밀어요'; break; }
      S.drag = null;
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: Object.keys(seen).length }; }, _: function () { return S; } };
  }

  /* =========================================================
     바위에서 흙까지 (단면). (0,0)-(1120,500), 지표 y=130
     o.lit: 밝게 할 층 0 바위 · 1 조각·모래 · 2 겉흙 · 3 속흙
     ========================================================= */
  var SY = 130;
  function wav(x, y, amp, seed) { return y + (CRA.f2(x * .012 + seed, 2, 3) - .5) * amp; }
  function soilLevels(u) {
    var frag = 300 * ss(.08, .56, u), top = 76 * ss(.4, .68, u), sub = 92 * ss(.64, .94, u);
    return { frag: Math.max(frag, 0), top: top, sub: sub };
  }
  function band(c, y0, y1, amp, s0, s1, H) { c.beginPath(); c.moveTo(0, wav(0, y0, amp, s0)); for (var x = 20; x <= 1120; x += 20) c.lineTo(x, wav(x, y0, amp, s0)); for (var x2 = 1120; x2 >= 0; x2 -= 20) c.lineTo(x2, y1 == null ? H : wav(x2, y1, amp, s1)); c.closePath(); }
  function soilBed(c, H) {
    var id = 'bed' + H; var im = CACHE[id];
    if (!im) {
      im = CACHE[id] = CRA.pix(1120, H - SY + 20, function (px, py, O) {
        var x = px, y = py, wx = x + (CRA.f2(x * .008, y * .008, 4) - .5) * 170, wy = y + (CRA.f2(x * .008 + 5, y * .008, 4) - .5) * 150;
        cell(wx / 330, wy / 210, 41); var edge = CE.d2 - CE.d1, v = .9 + .18 * CE.h;
        var h0 = CRA.f2(x * .022, y * .026, 4), hx = CRA.f2((x + 3) * .022, y * .026, 4) - h0, hy = CRA.f2(x * .022, (y + 3) * .026, 4) - h0, lit = cl(1 + (-hx * 6 - hy * 7), .72, 1.24);
        cell(x / 4.4, y / 4.4, 43); var col = pick(PAL.bed, CE.h), m = [146, 128, 114], k = .34;
        var crack = edge < .012 ? .5 : edge < .03 ? 1.14 : 1, deep = 1 - .22 * (py / (H - SY + 20));
        O[0] = lerp(m[0], col[1], k) * v * lit * crack * deep; O[1] = lerp(m[1], col[2], k) * v * lit * crack * deep; O[2] = lerp(m[2], col[3], k) * v * lit * crack * deep;
      });
    }
    return im;
  }
  function soilColumn(c, u, t, o) {
    o = o || {}; var H = o.h || 500, L = soilLevels(u), i;
    sky(c, 1120, SY + 40, 0);
    CRA.cloud(c, 210 + (t * 4) % 120, 56, .4, 3); CRA.cloud(c, 800 - (t * 3) % 90, 42, .3, 9);
    /* 바위 */
    c.save(); band(c, SY, null, 14, 1, 0, H); c.clip(); c.drawImage(soilBed(c, H), 0, SY - 10); c.restore();
    /* 바위 조각·모래 */
    var fb = SY + L.frag;
    if (L.frag > 6) {
      c.save(); band(c, SY, fb, 14, 1, 2, H); c.clip();
      dirt(c, 'sfr', 0, SY - 10, 1120, H - SY + 10, [156, 132, 108], 9, [80, 66, 54]);
      var shr = 1 - .5 * ss(.3, .9, u);
      for (i = 0; i < 190; i++) { var px = hs(i * 3) * 1120, py = SY + 8 + Math.pow(hs(i * 7), .9) * 300; if (py > fb + 14) continue; var depth = (py - SY) / Math.max(60, L.frag), r = (6 + 26 * Math.pow(hs(i * 11), 2)) * shr * (.55 + .9 * depth); pebble(c, px, py, r, i); }
      c.restore();
      c.save(); c.strokeStyle = 'rgba(40,26,16,.5)'; c.lineWidth = 2; c.beginPath(); for (var x = 0; x <= 1120; x += 20) { x ? c.lineTo(x, wav(x, fb, 14, 2)) : c.moveTo(x, wav(x, fb, 14, 2)); } c.stroke(); c.restore();
    }
    /* 속흙 */
    var tb = SY + L.top, sb = tb + L.sub;
    if (L.sub > 4) {
      c.save(); band(c, tb, sb, 16, 3, 4, H); c.clip(); dirt(c, 'ssub', 0, SY - 10, 1120, H - SY + 10, [176, 112, 62], 15, [110, 68, 40]);
      for (i = 0; i < 40; i++) pebble(c, hs(i * 13) * 1120, tb + 14 + hs(i * 17) * L.sub, 3 + 4 * hs(i), i + 7); c.restore();
    }
    /* 겉흙 */
    if (L.top > 3) {
      c.save(); band(c, SY, tb, 14, 1, 3, H); c.clip(); dirt(c, 'stop', 0, SY - 10, 1120, H - SY + 10, [74, 50, 32], 21, [28, 18, 10]);
      for (i = 0; i < 70; i++) { var lx = hs(i * 19) * 1120, ly = SY + 6 + hs(i * 23) * L.top; c.strokeStyle = 'rgba(190,150,90,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(lx, ly); c.lineTo(lx + (hs(i) - .5) * 22, ly + (hs(i + 1) - .5) * 8); c.stroke(); }
      worm(c, 300, SY + L.top * .6, t, 1); worm(c, 860, SY + L.top * .5, t, 4);
      c.restore();
    }
    /* 빗물이 진흙을 아래로 */
    if (u > .66 && !o.still) {
      drops(c, 30, 1090, 20, SY - 4, t, 22);
      for (i = 0; i < 46; i++) { var v = (t * .22 + hs(i * 29)) % 1, mx = hs(i * 31) * 1120, my = lerp(SY + 14, sb - 8, v); dot(c, mx + Math.sin(t + i) * 3, my, 3.6, 'rgba(214,150,90,' + (1 - v * .5) + ')'); }
    }
    /* 식물 */
    var grow = ss(.36, .8, u);
    for (i = 0; i < 46; i++) { var gx = 12 + i * 24 + hs(i) * 14, g2 = ss(.3 + hs(i * 3) * .3, .72 + hs(i * 3) * .2, u); if (g2 > 0) tuft(c, gx, wav(gx, SY, 14, 1) + 3, 8 + 34 * g2 * (.5 + hs(i * 5)), i, t); }
    if (grow > .25) { var g3 = ss(.6, 1, u); [[170, .5], [620, .38], [940, .56]].forEach(function (p, n) { var yy = wav(p[0], SY, 14, 1) + 2; root(c, p[0], yy, 30 + 66 * g3, g3, 6, 11 + n); tree(c, p[0], yy, p[1] * g3, t, 7 + n); }); }
    if (u < .1) for (i = 0; i < 5; i++) pebble(c, 160 + i * 210 + hs(i) * 60, SY + 2, 5, i);
    /* 밝게 하기 */
    if (o.lit != null) {
      var R = [[fb, H], [sb, fb], [SY, tb], [tb, sb]][o.lit];
      c.save(); c.fillStyle = 'rgba(3,7,13,' + (o.dim || .66) + ')'; c.fillRect(0, 0, 1120, R[0] - 4); c.fillRect(0, R[1] + 4, 1120, H - R[1]); c.strokeStyle = '#ffd60a'; c.lineWidth = 5; c.globalAlpha = .7 + .3 * Math.sin(t * 3); rr(c, 5, R[0] - 2, 1110, Math.max(20, R[1] - R[0] + 4), 16); c.stroke(); c.restore();
    }
    return { rock: (fb + H) / 2, frag: (sb + fb) / 2, top: SY + L.top / 2, sub: (tb + sb) / 2 };
  }
  function worm(c, x, y, t, ph) { c.lineCap = 'round'; c.strokeStyle = '#d5897c'; c.lineWidth = 8; c.beginPath(); for (var i = 0; i <= 16; i++) { var xx = x + i * 3.6, yy = y + Math.sin(i * .6 + t * 2 + ph) * 4; i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke(); c.strokeStyle = 'rgba(120,50,44,.6)'; c.lineWidth = 8; c.setLineDash([1.5, 6]); c.stroke(); c.setLineDash([]); }

  /* =========================================================
     실험 ④ 바위에서 흙까지 + 생긴 순서 카드
     ========================================================= */
  var CARD = ['단단한 바위', '바위 조각·모래', '생물이 사는 겉흙', '진흙이 쌓인 속흙'];
  var LAY = ['바위', '바위 조각·모래', '겉흙', '속흙'];
  function createSoil() {
    var S, logs = [], ORD = [2, 0, 3, 1];
    function home(j) { return { x: 148 + j * 275, y: 614 }; }
    function slot(i) { return { x: 148 + i * 275, y: 708 }; }
    function reset() { S = { u: 0, drag: null, t: 0, open: false, got: [false, false, false, false], x: 0, y: 0, stage: 0, msg: '세월 손잡이를 오른쪽으로 천천히 밀어요', shake: 0, sh: -1 }; }
    reset();
    var seen = [false, false, false, false];
    function step(dt) {
      S.t += dt; if (S.shake > 0) S.shake -= dt;
      var L = soilLevels(S.u), now = [true, L.frag > 90, L.top > 36, L.sub > 46];
      var names = ['처음: 단단한 <b>바위</b>만 있어요', '바위가 부서져 <b>바위 조각과 모래</b>가 생겼어요', '생물의 흔적(유기물)이 섞인 <b>겉흙</b>이 생겼어요', '겉흙에서 씻겨 내려온 진흙이 쌓여 <b>속흙</b>이 생겼어요'];
      for (var i = 1; i < 4; i++) if (now[i] && !seen[i]) { seen[i] = true; logs.push(names[i]); }
      if (S.u > .97 && !S.open) { S.open = true; S.msg = '아래 카드를 끌어, 생긴 순서대로 놓아요'; }
    }
    function card(c, i, x, y, held, ok) {
      c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, x - 130 + 5, y - 38 + (held ? 12 : 5), 260, 76, 16); c.fill();
      c.fillStyle = ok ? '#c8f7d4' : '#f4f6fa'; rr(c, x - 130, y - 38, 260, 76, 16); c.fill(); c.strokeStyle = ok ? '#30d158' : '#ffd60a'; c.lineWidth = held ? 6 : 3; c.stroke();
      txt(c, CARD[i], x, y + 9, '#14202e', 23, 'center', 900);
    }
    function draw(c) {
      c.fillStyle = '#101a28'; c.fillRect(0, 0, 1120, 760);
      c.save(); c.beginPath(); c.rect(0, 0, 1120, 500); c.clip();
      var P = soilColumn(c, S.u, S.t, { h: 500 });
      c.restore();
      /* 생긴 순서를 맞힌 층에만 이름표 */
      var LY = [P.rock, P.frag, P.top, P.sub], LX = [980, 800, 420, 640];
      for (var i = 0; i < 4; i++) if (S.got[i]) pill(c, '①②③④'.charAt(i) + ' ' + LAY[i], LX[i], LY[i] + 9, '#fff', 24);
      /* 세월 손잡이 */
      c.fillStyle = 'rgba(255,255,255,.08)'; rr(c, 30, 510, 1060, 56, 18); c.fill();
      txt(c, '세월', 84, 548, '#fff', 28, 'center', 800);
      c.fillStyle = 'rgba(255,255,255,.22)'; rr(c, 170, 531, 640, 14, 7); c.fill(); c.fillStyle = '#ffd60a'; if (S.u > 0) { rr(c, 170, 531, Math.max(14, 640 * S.u), 14, 7); c.fill(); }
      dot(c, 170 + 640 * S.u, 538, 26, '#ffd60a'); txt(c, '↔', 170 + 640 * S.u, 547, '#1c1600', 26, 'center', 900);
      txt(c, S.u < .02 ? '처음' : S.u < .6 ? '오랜 시간' : '아주 오랜 시간', 962, 548, '#fff', 24, 'center', 800);
      if (!S.open) { txt(c, '끝까지 밀면 「생긴 순서 놓기」가 열려요', 560, 660, '#8a96a3', 28, 'center', 700); }
      else {
        for (var s = 0; s < 4; s++) { var q = slot(s); c.setLineDash([9, 8]); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; rr(c, q.x - 130, q.y - 38, 260, 76, 16); c.stroke(); c.setLineDash([]); if (!S.got[s]) txt(c, ['① 가장 먼저', '② 그다음', '③ 그다음', '④ 가장 나중'][s], q.x, q.y + 9, 'rgba(255,255,255,.55)', 23, 'center', 800); }
        ORD.forEach(function (id, j) { if (S.got[id]) { var q = slot(id); card(c, id, q.x, q.y, false, true); return; } if (S.drag === id) return; var h = home(j), dx = S.sh === id && S.shake > 0 ? Math.sin(S.shake * 40) * 8 : 0; card(c, id, h.x + dx, h.y); });
        if (typeof S.drag === 'number') card(c, S.drag, S.x, S.y, true);
      }
      pill(c, S.msg, 560, 36, '#ffd60a', 24);
    }
    function down(x, y) {
      if (y > 506 && y < 572 && x > 130 && x < 850) { S.drag = 'time'; S.u = cl((x - 170) / 640, 0, 1); return true; }
      if (S.open) for (var j = 0; j < 4; j++) { var id = ORD[j], h = home(j); if (!S.got[id] && Math.abs(x - h.x) < 134 && Math.abs(y - h.y) < 42) { S.drag = id; S.x = x; S.y = y; return true; } }
      return false;
    }
    function move(x, y) { if (S.drag === 'time') S.u = cl((x - 170) / 640, 0, 1); else if (typeof S.drag === 'number') { S.x = x; S.y = y; } }
    function up() {
      if (typeof S.drag === 'number') {
        var id = S.drag;
        for (var i = 0; i < 4; i++) { var q = slot(i); if (Math.abs(S.x - q.x) < 136 && Math.abs(S.y - q.y) < 60) {
          if (i === id) { S.got[id] = true; var n = S.got.filter(Boolean).length; S.msg = n === 4 ? '순서를 모두 맞혔어요!' : '맞아요! 남은 카드도 놓아 봐요';
            if (n === 4) logs.push('생긴 순서: <b>바위 → 바위 조각·모래 → 겉흙 → 속흙</b>'); }
          else { S.sh = id; S.shake = .5; S.msg = id === 3 ? '힌트: 속흙의 진흙은 어느 층에서 씻겨 내려왔을까요?' : '힌트: 세월 손잡이를 처음부터 다시 밀며 무엇이 먼저 생기는지 봐요'; } } }
      }
      S.drag = null;
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); seen = [false, false, false, false]; }, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: S.got.filter(Boolean).length }; }, _: function () { return S; } };
  }

  return { createCandy: createCandy, createIce: createIce, createAgent: createAgent, createSoil: createSoil,
    block: block, put: put, jag: jag, pebble: pebble, dirt: dirt, ground: ground, sky: sky, tree: tree, root: root, tuft: tuft, rust: rust, o2: o2, drops: drops, hole: hole, pill: pill,
    vIce: vIce, vRoot: vRoot, vRed: vRed, vCave: vCave, soilColumn: soilColumn, kk: kk };
})();
window.CR7 = CR7;
