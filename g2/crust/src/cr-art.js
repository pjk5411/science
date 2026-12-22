/* 지권의 변화 단원 정밀 그림 도구 (전역 CRA)
   - 단순 도형을 이어 붙이지 않고, 잡음(노이즈)·빛·그림자를 픽셀마다 계산해 실제 풍경처럼 그림
   - 픽셀 계산 그림(지구본·산·바다·흙·수박·화산·빙하)은 처음 한 번 계산해 두고(cache) 다시 씀 → 태블릿에서도 버벅이지 않게
   - 지구본은 실제 해안선(CRW.LAND, Natural Earth 1:110m)을 정사 투영해 그림
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
var CRA = (function () {
  'use strict';
  var TAU = Math.PI * 2;
  /* ---------- 잡음 ---------- */
  function h2(i, j) { var h = (Math.imul(i, 374761393) + Math.imul(j, 668265263)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
  function h3(i, j, k) { var h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 1440662683)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
  function sm(t) { return t * t * (3 - 2 * t); }
  function n2(x, y) { var i = Math.floor(x), j = Math.floor(y), u = sm(x - i), v = sm(y - j), a = h2(i, j), b = h2(i + 1, j), c = h2(i, j + 1), d = h2(i + 1, j + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
  function f2(x, y, o) { var s = 0, a = .5, k = 0; for (; k < (o || 5); k++) { s += a * n2(x, y); x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; a *= .5; } return s / (1 - Math.pow(.5, o || 5)); }
  function n3(x, y, z) { var i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), u = sm(x - i), v = sm(y - j), w = sm(z - k);
    var a = h3(i, j, k), b = h3(i + 1, j, k), c = h3(i, j + 1, k), d = h3(i + 1, j + 1, k), e = h3(i, j, k + 1), f = h3(i + 1, j, k + 1), g = h3(i, j + 1, k + 1), h = h3(i + 1, j + 1, k + 1);
    var p = a + (b - a) * u, q = c + (d - c) * u, r = e + (f - e) * u, s = g + (h - g) * u, m = p + (q - p) * v, n = r + (s - r) * v; return m + (n - m) * w; }
  function f3(x, y, z, o) { var s = 0, a = .5, k = 0; o = o || 4; for (; k < o; k++) { s += a * n3(x, y, z); x = x * 2.03 + 5.3; y = y * 2.03 + 1.7; z = z * 2.03 + 3.1; a *= .5; } return s / (1 - Math.pow(.5, o)); }
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ss(a, b, x) { var t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  /* ---------- 미리 그려 두기 ---------- */
  var CACHE = {};
  function mk(w, h) { var cv = document.createElement('canvas'); cv.width = Math.max(1, w | 0); cv.height = Math.max(1, h | 0); return cv; }
  function scl(c) { var m = c.getTransform ? c.getTransform() : null; var s = m ? Math.hypot(m.a, m.b) : 1; return Math.ceil(cl(s, .5, 3) * 4) / 4; }
  function cache(key, f) { return CACHE[key] || (CACHE[key] = f()); }
  /* 픽셀마다 fn(x,y,O) 를 불러 O=[r,g,b,a] 를 채움(false 를 돌려주면 투명) */
  function pix(w, h, fn) { var cv = mk(w, h), c = cv.getContext('2d'), im = c.createImageData(cv.width, cv.height), d = im.data, O = [0, 0, 0, 255], i = 0;
    for (var y = 0; y < cv.height; y++) for (var x = 0; x < cv.width; x++, i += 4) { O[3] = 255; if (fn(x, y, O) === false) continue; d[i] = O[0]; d[i + 1] = O[1]; d[i + 2] = O[2]; d[i + 3] = O[3]; }
    c.putImageData(im, 0, 0); return cv; }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }

  /* =========================================================
     지구본 (실제 해안선 · 정사 투영 · 구름 · 낮 쪽 빛)
     ========================================================= */
  var MASK = null, MW = 1080, MH = 540;
  function mask() {
    if (MASK) return MASK;
    var cv = mk(MW, MH), c = cv.getContext('2d'); c.fillStyle = '#000'; c.fillRect(0, 0, MW, MH); c.fillStyle = '#fff'; c.beginPath();
    ((window.CRW && CRW.LAND) || []).forEach(function (P) { P.forEach(function (p, i) { var x = (p[0] + 180) / 360 * MW, y = (90 - p[1]) / 180 * MH; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); });
    c.fill(); c.fillRect(0, MH - 18, MW, 18);   /* 남극 대륙 아래쪽 */
    var d = c.getImageData(0, 0, MW, MH).data, m = new Float32Array(MW * MH), b = new Float32Array(MW * MH), tmp = new Float32Array(MW * MH), i, x, y, R = 5;
    for (i = 0; i < m.length; i++) m[i] = d[i * 4] / 255;
    /* 바닷가 얕은 바다용으로 흐리게 */
    for (y = 0; y < MH; y++) { var s = 0; for (x = -R; x <= R; x++) s += m[y * MW + ((x + MW) % MW)]; for (x = 0; x < MW; x++) { tmp[y * MW + x] = s / (2 * R + 1); s += m[y * MW + ((x + R + 1) % MW)] - m[y * MW + ((x - R + MW) % MW)]; } }
    for (x = 0; x < MW; x++) { for (y = 0; y < MH; y++) { var t = 0, n = 0; for (var k = -R; k <= R; k++) { var yy = y + k; if (yy < 0 || yy >= MH) continue; t += tmp[yy * MW + x]; n++; } b[y * MW + x] = t / n; } }
    return MASK = { m: m, b: b };
  }
  function samp(A, lat, lon) { var fx = ((lon + 180) / 360 * MW - .5 + MW * 4) % MW, fy = cl((90 - lat) / 180 * MH - .5, 0, MH - 1.001), x0 = fx | 0, y0 = fy | 0, x1 = (x0 + 1) % MW, u = fx - x0, v = fy - y0;
    return (A[y0 * MW + x0] * (1 - u) + A[y0 * MW + x1] * u) * (1 - v) + (A[(y0 + 1) * MW + x0] * (1 - u) + A[(y0 + 1) * MW + x1] * u) * v; }
  function box(lat, lon, a0, a1, o0, o1, s) { return ss(a0 - s, a0 + s, lat) * (1 - ss(a1 - s, a1 + s, lat)) * ss(o0 - s, o0 + s, lon) * (1 - ss(o1 - s, o1 + s, lon)); }
  function landCol(lat, lon, n, O) {
    var al = Math.abs(lat), la = lat + (n - .5) * 12, lo = lon + (n - .5) * 18, dry = Math.max(box(la, lo, 14, 33, -17, 60, 5), .75 * box(la, lo, 37, 47, 55, 110, 6), .7 * box(la, lo, 24, 33, 60, 74, 4),
      .9 * box(la, lo, -31, -20, 118, 143, 5), .6 * box(la, lo, -30, -18, 13, 25, 4), .65 * box(la, lo, 26, 40, -119, -101, 4), .5 * box(la, lo, -28, -16, -72, -67, 3), .45 * box(la, lo, -40, -28, -70, -63, 4));
    var hi = box(la, lo, 29, 38, 78, 100, 4);   /* 티베트 고원 */
    var trop = [36, 92, 40], temp = [72, 112, 52], bor = [44, 74, 50], tun = [122, 118, 96], des = [208, 172, 118], stp = [158, 150, 96];
    var g = al < 22 ? trop : al < 48 ? mix(trop, temp, ss(20, 30, al)) : mix(temp, bor, ss(48, 58, al));
    g = mix(g, tun, ss(60, 70, al));
    g = mix(g, mix(stp, des, ss(.4, .9, dry + (n - .5) * .5)), cl(dry * 1.1, 0, 1));
    g = mix(g, [150, 138, 120], hi * .7);
    var v = .82 + .36 * n; O[0] = g[0] * v; O[1] = g[1] * v; O[2] = g[2] * v;
    var ice = al > 66 ? ss(64, 72, al) : 0; if ((lat > 59 && lon > -74 && lon < -11 && lat > 60 + 6 * (n - .5)) || lat < -60) ice = 1;   /* 그린란드 · 남극 */
    if (ice) { var w = [236 + 14 * n, 241 + 10 * n, 248]; O[0] += (w[0] - O[0]) * ice; O[1] += (w[1] - O[1]) * ice; O[2] += (w[2] - O[2]) * ice; }
    return ice;
  }
  /* 화면 위치 → 위도·경도 / 위도·경도 → 화면 위치 */
  function view(o) { var la = (o && o.lat != null ? o.lat : 22) * Math.PI / 180; return { lon0: o && o.lon != null ? o.lon : 128, cs: Math.cos(la), sn: Math.sin(la) }; }
  function geo(lat, lon, x, y, r, o) {
    var V = view(o), a = lat * Math.PI / 180, b = (lon - V.lon0) * Math.PI / 180, X = Math.cos(a) * Math.sin(b), Zp = Math.cos(a) * Math.cos(b), Yp = Math.sin(a);
    var Y = Yp * V.cs - Zp * V.sn, Z = Yp * V.sn + Zp * V.cs; return { x: x + X * r, y: y - Y * r, vis: Z > 0, z: Z };
  }
  function globeImg(rp, o) {
    var V = view(o), M = mask(), L = [-.5, .48, .72], ln = Math.hypot(L[0], L[1], L[2]); L = [L[0] / ln, L[1] / ln, L[2] / ln];
    var Hh = [L[0], L[1], L[2] + 1], hn = Math.hypot(Hh[0], Hh[1], Hh[2]); Hh = [Hh[0] / hn, Hh[1] / hn, Hh[2] / hn];
    var cld = !(o && o.clouds === 0), D = rp * 2 + 2, c0 = rp + 1;
    return pix(D, D, function (px, py, O) {
      var nx = (px + .5 - c0) / rp, ny = -(py + .5 - c0) / rp, q = nx * nx + ny * ny; if (q > 1.0 + 2.2 / rp) return false;
      var cov = cl((1 - Math.sqrt(q)) * rp + .6, 0, 1); q = Math.min(q, 1); var nz = Math.sqrt(1 - q);
      var yp = ny * V.cs + nz * V.sn, zp = -ny * V.sn + nz * V.cs, lat = Math.asin(cl(yp, -1, 1)) * 180 / Math.PI, lon = V.lon0 + Math.atan2(nx, zp) * 180 / Math.PI;
      lon = ((lon + 540) % 360) - 180;
      var cx = Math.cos(lat * Math.PI / 180), wx = cx * Math.sin(lon * Math.PI / 180), wz = cx * Math.cos(lon * Math.PI / 180);
      var land = samp(M.m, lat, lon), nn = f3(wx * 9 + 3, yp * 9, wz * 9, 4), ice = 0, isL = land > .5;
      if (isL) { ice = landCol(lat, lon, nn, O); }
      else { var sh = samp(M.b, lat, lon), dp = .82 + .18 * f3(wx * 4, yp * 4, wz * 4, 3), al = Math.abs(lat);
        O[0] = (12 + 26 * sh) * dp; O[1] = (48 + 60 * sh) * dp; O[2] = (96 + 62 * sh) * dp;
        if (al > 74) { var si = ss(74, 82, al + 4 * (nn - .5)); O[0] += (220 - O[0]) * si; O[1] += (232 - O[1]) * si; O[2] += (244 - O[2]) * si; ice = si; } }
      /* 바닷가 가장자리 부드럽게 */
      if (land > .02 && land < .98 && !isL) { var t = land; O[0] = O[0] * (1 - t) + 70 * t; O[1] = O[1] * (1 - t) + 100 * t; O[2] = O[2] * (1 - t) + 70 * t; }
      var cloud = 0;
      if (cld) { var al2 = Math.abs(lat), band = .13 * Math.exp(-Math.pow((lat - 6) / 9, 2)) + .11 * Math.exp(-Math.pow((al2 - 52) / 12, 2)) - .12 * Math.exp(-Math.pow((al2 - 24) / 8, 2));
        var cw = f3(wx * 3.1 + 29, yp * 3.6 + 7, wz * 3.1, 5), cs = f3(wx * 7 + cw * 2, yp * 9 + cw, wz * 7, 3);
        cloud = ss(.6, .7, cw * .8 + cs * .3 + band - .02) * (.75 + .25 * ss(.66, .8, cw * .8 + cs * .3 + band)); }
      var dif = Math.max(0, nx * L[0] + ny * L[1] + nz * L[2]), lit = .24 + .86 * Math.pow(dif, .8);
      var spec = (!isL && !ice) ? Math.pow(Math.max(0, nx * Hh[0] + ny * Hh[1] + nz * Hh[2]), 70) * .75 * (1 - cloud) : 0;
      var r = O[0] * lit + 255 * spec, g = O[1] * lit + 245 * spec, b = O[2] * lit + 225 * spec;
      if (cloud) { var cv2 = 255 * (.3 + .78 * Math.pow(dif, .7)); r += (cv2 - r) * cloud * .95; g += (cv2 - g) * cloud * .95; b += (cv2 * 1.02 - b) * cloud * .95; }
      var rim = Math.pow(1 - nz, 2.4) * (.35 + .65 * dif); r += (120 - r) * rim * .7; g += (175 - g) * rim * .7; b += (255 - b) * rim * .7;
      O[0] = cl(r, 0, 255); O[1] = cl(g, 0, 255); O[2] = cl(b, 0, 255); O[3] = 255 * cov;
    });
  }
  function globe(c, x, y, r, o) {
    o = o || {}; var rp = Math.round(Math.min(400, r * scl(c))), key = 'g' + rp + '|' + (o.lon || 128) + '|' + (o.lat == null ? 22 : o.lat) + '|' + (o.clouds === 0 ? 0 : 1);
    if (o.atm) { var th = r * o.atm, g = c.createRadialGradient(x, y, r * .985, x, y, r + th); g.addColorStop(0, 'rgba(140,200,255,.75)'); g.addColorStop(.35, 'rgba(110,175,255,.32)'); g.addColorStop(1, 'rgba(90,150,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r + th, 0, TAU); c.fill(); }
    var im = cache(key, function () { return globeImg(rp, o); });
    c.drawImage(im, x - r * (rp + 1) / rp, y - r * (rp + 1) / rp, r * (im.width) / rp, r * (im.height) / rp);
  }

  /* =========================================================
     산 · 바다 · 하늘 풍경 (논리 크기 1120 × 460)
     ========================================================= */
  function ridgeArr(seed, n, rough) { var a = new Float32Array(n + 1), st = n, amp = 1; a[0] = h2(seed, 1) - .5; a[n] = h2(seed, 2) - .5;
    while (st > 1) { var hf = st >> 1; for (var i = hf; i < n; i += st) a[i] = (a[i - hf] + a[i + hf]) / 2 + (h2(seed + i, st) - .5) * amp; amp *= rough; st = hf; } return a; }
  var RD = null;
  function ridges() { if (RD) return RD; var A = ridgeArr(7, 512, .62), B = ridgeArr(31, 512, .52);
    function main(x) { var u = x / 770; if (u > 1.02) return 999;
      var env = 292 - 215 * Math.exp(-Math.pow((u - .32) / .14, 2)) - 175 * Math.exp(-Math.pow((u - .13) / .1, 2)) - 120 * Math.exp(-Math.pow((u - .5) / .09, 2)) - 70 * Math.exp(-Math.pow((u + .02) / .12, 2)) + 150 * ss(.84, 1.0, u);
      var i = cl(u, 0, 1) * 512, k = i | 0, f = i - k, d = A[k] * (1 - f) + A[Math.min(512, k + 1)] * f; return env + d * 120 * (.35 + .9 * Math.exp(-Math.pow((u - .3) / .2, 2))); }
    function back(x) { var u = x / 1120; if (u > .62) return 999; var env = 262 - 50 * Math.exp(-Math.pow((u - .42) / .12, 2)) - 30 * Math.exp(-Math.pow((u - .05) / .1, 2)) + 60 * ss(.5, .62, u);
      var i = cl(u, 0, 1) * 512, k = i | 0, f = i - k, d = B[k] * (1 - f) + B[Math.min(512, k + 1)] * f; return env + d * 40; }
    return RD = { main: main, back: back };
  }
  /* 바위산 + 숲 (픽셀 계산) */
  function mountainImg(k) {
    var R = ridges(), W = Math.round(780 * k), H = Math.round(400 * k);
    return pix(W, H, function (px, py, O) {
      var X = (px + .5) / k, Y = (py + .5) / k, top = R.main(X); if (Y < top - 1.5) return false;
      var cov = cl(Y - top + 1, 0, 1), dd = Y - top;
      /* 큰 면의 방향: 봉우리 왼쪽 면은 빛을 받고 오른쪽 면은 그늘 */
      var sl = (R.main(X + 14) - R.main(X - 14)) / 28, face = cl(.5 - sl * 1.1, 0, 1), fd = Math.exp(-dd / 120);
      /* 작은 기복: 골짜기(리지 잡음) */
      function hgt(x, y) { var r1 = 1 - Math.abs(2 * n2(x * .02, y * .012) - 1), r2 = 1 - Math.abs(2 * n2(x * .05 + 7, y * .03) - 1); return .5 * f2(x * .01, y * .01, 3) + .6 * r1 * r1 + .22 * r2; }
      var e = 1.4, gx = hgt(X + e, Y) - hgt(X - e, Y), gy = hgt(X, Y + e) - hgt(X, Y - e), nx = -gx * 4, ny = -gy * 3 - .3, nl = Math.hypot(nx, ny, 1);
      var lam = cl((nx * -.65 + ny * -.3 + .7) / nl, 0, 1), shade = cl(.22 + .6 * lam + .8 * (face - .5) * fd + .12, .15, 1.2);
      var valley = 1 - Math.abs(2 * n2(X * .02, Y * .012) - 1);
      /* 숲 경계: 아래로 갈수록 숲, 골짜기를 따라 위로 올라감 */
      var tl = 70 + 80 * f2(X * .012, 3.3, 3) - 55 * valley + (X > 560 ? -20 : 0);
      var forest = Math.max(ss(tl - 12, tl + 22, dd + 24 * (n2(X * .08, Y * .08) - .5)), ss(250, 300, Y + 30 * n2(X * .05, 7)) * (1 - ss(690, 750, X + 50 * n2(Y * .05, 3))));
      var jn = n2(X * .16, Y * .02), joint = 1 - .34 * ss(.74, .79, jn) * (1 - ss(.79, .84, jn)) - .14 * ss(.62, .72, n2(X * .03, Y * .09)) - .1 * ss(.5, .9, n2(X * .012, Y * .05));
      var gr = .92 + .12 * n2(X * .5, Y * .5), rv = 200 * joint * gr;
      var rock = [rv * shade, rv * .97 * shade, rv * .91 * shade * 1.03];
      var cs = 0, fcol = [0, 0, 0];
      if (forest > .02) { /* 나무 머리(둥근 수관)를 하나씩: 가까운 나무 중심 찾기 */
        var G = 8.5, gi = Math.floor(X / G), gj = Math.floor(Y / (G * .8)), best = 9, bx = 0, by = 0, br = 1, bt = 0;
        for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) { var ci = gi + a, cj = gj + b, cx = (ci + .2 + .6 * h2(ci, cj)) * G, cy = (cj + .2 + .6 * h2(cj, ci + 7)) * G * .8, cr = G * (.55 + .35 * h2(ci + 3, cj)), dx = (X - cx) / cr, dy = (Y - cy) / (cr * .9), q = dx * dx + dy * dy;
          if (q < 1 && cy > by - 0.01 && (best >= 1 || cy > by)) { best = q; bx = dx; by = cy; br = dy; bt = h2(ci, cj + 11); } }
        if (best < 1) { var z = Math.sqrt(1 - best), ll = cl(-bx * .55 - br * .5 + z * .65, 0, 1); cs = (.35 + .8 * ll) * (.75 + .4 * shade) * (.88 + .14 * n2(X * 1.3, Y * 1.3)); }
        else cs = .22 * (.7 + .4 * shade);
        fcol = bt < .7 ? mix([34, 72, 36], [72, 112, 48], bt / .7) : mix([60, 98, 40], [96, 126, 50], (bt - .7) / .3); }
      var col = mix(rock, [fcol[0] * cs, fcol[1] * cs, fcol[2] * cs], forest);
      col = mix(col, [176, 196, 214], .2 * (1 - ss(60, 320, Y)));
      O[0] = col[0]; O[1] = col[1]; O[2] = col[2]; O[3] = 255 * cov * (X > 600 ? 1 - ss(390, 400, Y) : 1);
    });
  }
  function backImg(k) {
    var R = ridges(), W = Math.round(1120 * k), H = Math.round(240 * k);
    return pix(W, H, function (px, py, O) { var X = (px + .5) / k, Y = (py + .5) / k + 120, top = R.back(X); if (Y < top - 1.5) return false;
      var cov = cl(Y - top + 1, 0, 1), n = f2(X * .02, Y * .03, 4), r1 = 1 - Math.abs(2 * n2(X * .025, Y * .04) - 1), v = .86 + .2 * n + .12 * r1;
      var col = mix([122, 148, 172], [150, 172, 192], ss(140, 300, Y)); O[0] = col[0] * v; O[1] = col[1] * v; O[2] = col[2] * v; O[3] = 255 * cov; });
  }
  function seaImg(k) { var W = Math.round(480 * k), H = Math.round(170 * k);
    return pix(W, H, function (px, py, O) { var X = (px + .5) / k + 640, Y = (py + .5) / k + 296, d = cl((Y - 300) / 130, 0, 1);
      var col = mix([150, 192, 218], [22, 82, 132], Math.pow(d, .6)), rip = n2(X * .025 / (.2 + d), Y * .9 / (.25 + d)), rip2 = n2(X * .08, Y * 1.6);
      var v = .9 + .2 * rip + .06 * rip2; O[0] = col[0] * v; O[1] = col[1] * v; O[2] = col[2] * v; if (Y < 300) O[3] = 255 * cl(Y - 299, 0, 1); });
  }
  function shore(X) { return 392 + 9 * Math.sin((X - 620) / 500 * 3.2) - 6 * Math.sin((X - 620) / 90); }
  function sandImg(k) { var W = Math.round(500 * k), H = Math.round(80 * k);
    return pix(W, H, function (px, py, O) { var X = (px + .5) / k + 620, Y = (py + .5) / k + 382, n = n2(X * .9, Y * .9), m = f2(X * .03, Y * .06, 3), sh = shore(X); if (Y < sh - 1) return false; var wet = 1 - ss(4, 16, Y - sh);
      var col = mix([232, 214, 172], [182, 160, 122], wet * .85); var v = .9 + .1 * n + .08 * m; O[0] = col[0] * v; O[1] = col[1] * v; O[2] = col[2] * v; O[3] = 255 * cl(Y - sh + 1, 0, 1); });
  }
  /* 풀밭 (풀잎을 하나씩 그림) */
  function meadowImg(k, h) {
    var cv = mk(780 * k, h * k), c = cv.getContext('2d'); c.scale(k, k);
    var g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5f8a3f'); g.addColorStop(1, '#3f6a2e'); c.fillStyle = g; c.fillRect(0, 0, 780, h);
    for (var i = 0; i < 2600; i++) { var x = h2(i, 3) * 790 - 5, y = 4 + h2(i, 4) * (h + 6), L = 7 + 16 * h2(i, 5) * (.5 + y / h), lean = (h2(i, 6) - .5) * 9, sh = h2(i, 7);
      c.strokeStyle = 'rgb(' + (70 + 70 * sh | 0) + ',' + (110 + 70 * sh | 0) + ',' + (40 + 35 * sh | 0) + ')'; c.lineWidth = .8 + .9 * h2(i, 8); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + lean * .3, y - L * .6, x + lean, y - L); c.stroke(); }
    return cv;
  }
  /* 흙 단면 (위: 부식토 · 아래로 갈수록 바위) */
  function soilImg(k, w, h, o) {
    var W = Math.round(w * k), H = Math.round(h * k), gw = o && o.gw;
    var cv = pix(W, H, function (px, py, O) { var X = (px + .5) / k, Y = (py + .5) / k, b1 = 14 + 6 * n2(X * .03, 1), b2 = 52 + 14 * n2(X * .02, 2), b3 = 120 + 30 * n2(X * .015, 3), n = n2(X * .6, Y * .6), m = f2(X * .04, Y * .05, 3);
      var col = Y < b1 ? [62, 44, 30] : Y < b2 ? mix([92, 64, 40], [128, 92, 60], ss(b1, b2, Y)) : Y < b3 ? mix([140, 108, 74], [152, 128, 96], ss(b2, b3, Y)) : [104, 100, 96];
      if (Y > b3) { var j = n2(X * .05, Y * .2), jt = ss(.72, .76, j) * (1 - ss(.76, .8, j)); col = mix(col, [60, 56, 54], jt * .8); }
      var v = .86 + .16 * n + .12 * m; col = [col[0] * v, col[1] * v, col[2] * v];
      if (gw && Y > gw) col = mix(col, [64, 112, 150], .34 + .1 * n);
      if (o && o.fade) { var f = ss(o.fade[0], o.fade[1], Y); col = mix(col, [6, 8, 12], f); }
      O[0] = col[0]; O[1] = col[1]; O[2] = col[2]; });
    var c = cv.getContext('2d'); c.scale(k, k);
    /* 돌멩이(빛 받는 쪽 밝게) */
    for (var i = 0; i < w * h / 520; i++) { var x = h2(i, 21) * w, y = 18 + h2(i, 22) * (h - 18), r = 2.5 + 7 * h2(i, 23) * (y > 50 ? 1 : .5), a = h2(i, 24) * 3;
      if (o && o.fade && y > o.fade[0]) continue;
      var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r * 1.1); g.addColorStop(0, '#cfc6b6'); g.addColorStop(.6, '#8f857a'); g.addColorStop(1, '#4e463e');
      c.fillStyle = 'rgba(30,20,12,.35)'; c.beginPath(); c.ellipse(x + r * .25, y + r * .3, r * 1.05, r * .75, a, 0, TAU); c.fill();
      c.fillStyle = g; c.beginPath(); c.ellipse(x, y, r, r * .72, a, 0, TAU); c.fill(); }
    /* 뿌리 */
    c.strokeStyle = 'rgba(214,190,150,.55)'; c.lineCap = 'round';
    for (var j = 0; j < w / 26; j++) { var rx = h2(j, 31) * w, ry = 2, len = 26 + 40 * h2(j, 32); c.lineWidth = 1.6; c.beginPath(); c.moveTo(rx, ry);
      for (var s = 1; s <= 6; s++) { rx += (h2(j, 33 + s) - .5) * 9; ry += len / 6; c.lineTo(rx, ry); } c.stroke(); }
    return cv;
  }
  function soil(c, x, y, w, h, o) { var k = scl(c), key = 'soil' + k + '|' + w + '|' + h + '|' + JSON.stringify(o || {}); var im = cache(key, function () { return soilImg(k, w, h, o); }); c.drawImage(im, x, y, w, h); }
  /* 뭉게구름 (빛 받는 위쪽 밝게, 아래쪽 평평하고 어둡게) */
  function cloudImg(k, seed) { var W = 300, H = 140, cv = mk(W * k, H * k), c = cv.getContext('2d'); c.scale(k, k);
    var P = []; for (var i = 0; i < 26; i++) { var u = h2(seed, i), x = 40 + u * 220, top = 88 - 58 * Math.exp(-Math.pow((u - .45) / .28, 2)); P.push([x + (h2(seed, i + 40) - .5) * 20, top + h2(seed, i + 80) * 30, 18 + 26 * h2(seed, i + 120) * (1 - Math.abs(u - .45))]); }
    c.save(); c.beginPath(); c.rect(0, 0, W, 112); c.clip();
    P.forEach(function (p) { var g = c.createRadialGradient(p[0] - p[2] * .35, p[1] - p[2] * .45, p[2] * .1, p[0], p[1], p[2]); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.7, 'rgba(236,242,250,.96)'); g.addColorStop(1, 'rgba(200,214,232,0)'); c.fillStyle = g; c.beginPath(); c.arc(p[0], p[1], p[2], 0, TAU); c.fill(); });
    c.globalCompositeOperation = 'source-atop'; var sh = c.createLinearGradient(0, 50, 0, 112); sh.addColorStop(0, 'rgba(150,170,200,0)'); sh.addColorStop(1, 'rgba(140,160,190,.55)'); c.fillStyle = sh; c.fillRect(0, 0, W, 112);
    c.restore(); return cv; }
  function cloud(c, x, y, s, seed, a) { var k = scl(c) * s, im = cache('cl' + Math.round(k * 4) + '|' + (seed || 1), function () { return cloudImg(Math.round(k * 4) / 4, seed || 1); }); c.globalAlpha = a == null ? 1 : a; c.drawImage(im, x - 150 * s, y - 70 * s, 300 * s, 140 * s); c.globalAlpha = 1; }
  function sky(c, x, y, w, h, t, space) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    if (space) { g.addColorStop(0, '#03050d'); g.addColorStop(.18, '#0d1a36'); g.addColorStop(.42, '#3c73ad'); g.addColorStop(.75, '#8fbde0'); g.addColorStop(1, '#d4e8f4'); }
    else { g.addColorStop(0, '#3f7fc0'); g.addColorStop(.6, '#8dbde2'); g.addColorStop(1, '#dbeaf3'); }
    c.fillStyle = g; c.fillRect(x, y, w, h);
    if (space) for (var i = 0; i < 70; i++) { var sy = h2(i, 51) * h * .3, a = (.35 + .55 * Math.abs(Math.sin(t * .8 + i * 1.7))) * (1 - sy / (h * .3)); c.globalAlpha = a; dot(c, x + h2(i, 52) * w, y + sy, .7 + 1.3 * h2(i, 53), '#fff'); }
    c.globalAlpha = 1;
  }
  function moon(c, x, y, r) { var im = cache('moon' + Math.round(r * scl(c)), function () { var k = Math.round(r * scl(c)) / r;
      return pix(2 * r * k + 2, 2 * r * k + 2, function (px, py, O) { var nx = (px + .5) / k - r - 1 / k, ny = (py + .5) / k - r - 1 / k, q = (nx * nx + ny * ny) / (r * r); if (q > 1.02) return false;
        var n = f2(nx / r * 3 + 5, ny / r * 3, 4), mare = ss(.55, .62, f2(nx / r * 1.4 + 2, ny / r * 1.4, 3)), v = (200 + 40 * n) * (1 - .3 * mare), lim = .75 + .25 * Math.sqrt(Math.max(0, 1 - q));
        O[0] = v * lim; O[1] = v * lim * .99; O[2] = v * lim * .94; O[3] = 255 * cl((1 - Math.sqrt(q)) * r * k + .5, 0, 1); }); });
    var g = c.createRadialGradient(x, y, r, x, y, r * 2.2); g.addColorStop(0, 'rgba(230,235,255,.25)'); g.addColorStop(1, 'rgba(230,235,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 2.2, 0, TAU); c.fill();
    c.drawImage(im, x - r - 1 / (im.width / (2 * r + 2)), y - r - 1 / (im.width / (2 * r + 2)), im.width / (im.width / (2 * r + 2)), im.height / (im.width / (2 * r + 2))); }
  /* 갈매기 (날개 위는 회색, 끝은 검게) */
  function gull(c, x, y, s, t, ph) {
    var f = Math.sin(t * 5 + (ph || 0)), up = f * 9 * s; c.save(); c.translate(x, y); c.lineJoin = 'round';
    [-1, 1].forEach(function (d) { c.fillStyle = '#c9ced6'; c.beginPath(); c.moveTo(d * 3 * s, -1 * s); c.quadraticCurveTo(d * 12 * s, -6 * s - up * .6, d * 20 * s, -3 * s - up); c.quadraticCurveTo(d * 27 * s, -2 * s - up * 1.1, d * 33 * s, 1 * s - up * 1.25);
      c.quadraticCurveTo(d * 22 * s, 2 * s - up * .7, d * 3 * s, 3 * s); c.closePath(); c.fill();
      c.fillStyle = '#23262b'; c.beginPath(); c.moveTo(d * 26 * s, -1.2 * s - up * 1.12); c.quadraticCurveTo(d * 30 * s, -1 * s - up * 1.18, d * 33 * s, 1 * s - up * 1.25); c.quadraticCurveTo(d * 29 * s, 1.6 * s - up * 1.05, d * 25 * s, 1 * s - up * .95); c.closePath(); c.fill(); });
    c.fillStyle = '#f7f8fa'; c.beginPath(); c.ellipse(0, 1.5 * s, 9 * s, 3.4 * s, -.08, 0, TAU); c.fill(); c.beginPath(); c.arc(8 * s, 0, 3 * s, 0, TAU); c.fill();
    c.fillStyle = '#f2b632'; c.beginPath(); c.moveTo(10.5 * s, .2 * s); c.lineTo(15 * s, 1 * s); c.lineTo(10.5 * s, 1.8 * s); c.fill(); c.restore();
  }
  /* 야생화 세 종류: 0 구절초(흰 꽃) · 1 원추리(주황) · 2 도라지(보라) */
  function leaf(c, x, y, L, a, col) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L * .5, -L * .22, L, 0); c.quadraticCurveTo(L * .5, L * .2, 0, 0); c.fill(); c.strokeStyle = 'rgba(20,50,20,.5)'; c.lineWidth = .8; c.beginPath(); c.moveTo(0, 0); c.lineTo(L * .9, 0); c.stroke(); c.restore(); }
  function flower(c, x, y, s, t, kind, i) {
    var sw = Math.sin(t * 1.3 + i * 1.7) * 3 * s, hx = x + sw, hy = y - (34 + 10 * h2(i, 9)) * s;
    var sg = c.createLinearGradient(x, y, hx, hy); sg.addColorStop(0, '#2f5e2a'); sg.addColorStop(1, '#5c8f45'); c.strokeStyle = sg; c.lineWidth = 2.2 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + sw * .1, y - 12 * s, hx - sw * .4, hy + 12 * s, hx, hy); c.stroke();
    leaf(c, x + sw * .15, y - 9 * s, 15 * s, -2.5 + .2 * Math.sin(i), '#4a7f3a'); leaf(c, x + sw * .3, y - 16 * s, 13 * s, -.6, '#5a8f44');
    c.save(); c.translate(hx, hy);
    if (kind === 0) { c.scale(1, .78); for (var p = 0; p < 15; p++) { var a = p * TAU / 15 + i; c.save(); c.rotate(a); var g = c.createLinearGradient(0, 0, 11 * s, 0); g.addColorStop(0, '#f3dbe6'); g.addColorStop(.4, '#ffffff'); g.addColorStop(1, '#f6f2f6'); c.fillStyle = g;
        c.beginPath(); c.moveTo(2 * s, 0); c.bezierCurveTo(5 * s, -2.6 * s, 10 * s, -2.2 * s, 11.5 * s, 0); c.bezierCurveTo(10 * s, 2.2 * s, 5 * s, 2.6 * s, 2 * s, 0); c.fill(); c.strokeStyle = 'rgba(180,170,190,.6)'; c.lineWidth = .5; c.stroke(); c.restore(); }
      var cg = c.createRadialGradient(-1 * s, -1 * s, .5, 0, 0, 4.2 * s); cg.addColorStop(0, '#ffe066'); cg.addColorStop(1, '#d89b12'); c.fillStyle = cg; c.beginPath(); c.arc(0, 0, 4.2 * s, 0, TAU); c.fill();
      c.fillStyle = 'rgba(150,90,10,.6)'; for (var q = 0; q < 10; q++) { var b = q * 2.4; dot(c, Math.cos(b) * 2.6 * s * Math.sqrt(q / 10), Math.sin(b) * 2.6 * s * Math.sqrt(q / 10), .45 * s, 'rgba(150,90,10,.6)'); } }
    else if (kind === 1) { c.rotate(-.35); for (var p2 = 0; p2 < 6; p2++) { var a2 = -Math.PI / 2 + (p2 - 2.5) * .55 + (p2 % 2 ? .12 : 0); c.save(); c.rotate(a2 + Math.PI / 2); var L = (p2 % 2 ? 13 : 14.5) * s;
        var g2 = c.createLinearGradient(0, 0, 0, -L); g2.addColorStop(0, '#d4561a'); g2.addColorStop(.35, '#f58a2a'); g2.addColorStop(1, '#ffb347'); c.fillStyle = g2;
        c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-4.6 * s, -L * .35, -3.6 * s, -L * .8, 0, -L); c.bezierCurveTo(3.6 * s, -L * .8, 4.6 * s, -L * .35, 0, 0); c.fill();
        c.strokeStyle = 'rgba(255,230,170,.7)'; c.lineWidth = .7 * s; c.beginPath(); c.moveTo(0, -L * .15); c.lineTo(0, -L * .85); c.stroke(); c.restore(); }
      c.strokeStyle = '#f6c34a'; c.lineWidth = .8 * s; for (var m = 0; m < 3; m++) { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo((m - 1) * 3 * s, -6 * s, (m - 1) * 4 * s, -11 * s); c.stroke(); dot(c, (m - 1) * 4 * s, -11 * s, 1 * s, '#7a3f10'); } }
    else { c.scale(1, .85); var bg = c.createRadialGradient(-2 * s, -2 * s, 1, 0, 0, 11 * s); bg.addColorStop(0, '#d9c3ff'); bg.addColorStop(.6, '#8b62d9'); bg.addColorStop(1, '#5b3aa6'); c.fillStyle = bg;
      c.beginPath(); for (var p3 = 0; p3 < 10; p3++) { var a3 = -Math.PI / 2 + p3 * TAU / 10 + i * .3, rd = p3 % 2 ? 6 * s : 11 * s; c.lineTo(Math.cos(a3) * rd, Math.sin(a3) * rd); } c.closePath(); c.fill();
      c.strokeStyle = 'rgba(60,30,120,.55)'; c.lineWidth = .6 * s; for (var v = 0; v < 5; v++) { var a4 = -Math.PI / 2 + v * TAU / 5 + i * .3; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a4) * 9.5 * s, Math.sin(a4) * 9.5 * s); c.stroke(); }
      dot(c, 0, 0, 2.2 * s, '#efe4ff'); }
    c.restore();
  }
  /* 계곡물: 골짜기를 따라 흐르는 물줄기 (넓어지며 흰 물보라) */
  function stream(c, t, P) { P = P || [[336, 222], [344, 240], [338, 258], [350, 276], [366, 292], [362, 310], [378, 326], [404, 338], [430, 346], [470, 352], [520, 356]];
    for (var pass = 0; pass < 2; pass++) { for (var i = 1; i < P.length; i++) { var a = P[i - 1], b = P[i], w = 2.2 + i * .75;
        c.strokeStyle = pass ? 'rgba(150,200,232,1)' : 'rgba(30,52,44,.6)'; c.lineWidth = pass ? w : w + 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); } }
    c.strokeStyle = 'rgba(235,248,255,.85)'; c.lineWidth = 1.6; c.setLineDash([6, 10]); c.lineDashOffset = -t * 40; c.beginPath(); P.forEach(function (p, i) { i ? c.lineTo(p[0] + 1, p[1] - 1) : c.moveTo(p[0] + 1, p[1] - 1); }); c.stroke(); c.setLineDash([]); }
  /* 바람(공기의 움직임을 나타낸 기호) */
  function wind(c, x, y, s, t) { c.lineCap = 'round'; for (var k = 0; k < 3; k++) { var o = ((t * 55 + k * 40) % 120) * s; c.globalAlpha = .85 - o / (140 * s); c.strokeStyle = '#ffffff'; c.lineWidth = 2.6 * s; c.beginPath(); c.moveTo(x + o - 40 * s, y + k * 15 * s); c.bezierCurveTo(x + o, y + k * 15 * s - 9 * s, x + o + 30 * s, y + k * 15 * s + 7 * s, x + o + 44 * s, y + k * 15 * s - 6 * s); c.stroke(); } c.globalAlpha = 1; }
  /* 남극 빙하 사진 (얼음 절벽 · 바다 · 떠 있는 얼음) */
  function glacierImg(k, w, h) { return pix(w * k, h * k, function (px, py, O) { var X = (px + .5) / k, Y = (py + .5) / k, u = X / w, v = Y / h, top = .3 + .06 * Math.sin(u * 9) + .05 * n2(X * .1, 1), bot = .72 + .02 * n2(X * .2, 2);
      var col;
      if (v < top - .1) col = mix([120, 160, 200], [190, 214, 232], v / top);
      else if (v < top) col = [238, 244, 250];
      else if (v < bot) { var st = n2(X * .35, Y * .04), cr = ss(.7, .8, n2(X * .22, Y * .06)); col = mix([226, 240, 250], [130, 190, 225], .35 + .4 * st); col = mix(col, [50, 110, 165], cr * .8); var sh = .85 + .25 * (1 - (v - top) / (bot - top)); col = [col[0] * sh, col[1] * sh, col[2] * sh]; }
      else { var rip = n2(X * .1, Y * .9); col = mix([30, 70, 105], [16, 44, 72], (v - bot) / (1 - bot)); col = [col[0] * (.9 + .2 * rip), col[1] * (.9 + .2 * rip), col[2] * (.9 + .2 * rip)];
        var fl = n2(X * .08 + 4, Y * .25); if (fl > .78 && v > bot + .05) col = mix(col, [228, 240, 248], ss(.78, .82, fl)); }
      O[0] = col[0]; O[1] = col[1]; O[2] = col[2]; }); }
  function glacier(c, x, y, w, h) { var k = scl(c), im = cache('gl' + k + '|' + w + 'x' + h, function () { return glacierImg(k, w, h); }); c.drawImage(im, x, y, w, h); }

  /* 풍경 한 장 (논리 1120×460) · o.space 하늘 위 우주 · o.soil 땅 단면('gw' 지하수, 'deep' 어둠으로) · o.ground 풀밭 아래 끝 y */
  function scene(c, t, o) {
    o = o || {}; var k = scl(c), kk = Math.min(2, k);
    sky(c, 0, 0, 1120, 310, t, o.space);
    if (o.space) moon(c, 1036, 52, 20);
    cloud(c, 170 + (t * 5) % 1000 - 60, 196, .62, 3); cloud(c, 620 + (t * 3.2) % 700 - 100, 236, .46, 5, .95); cloud(c, 980 - (t * 2) % 300, 262, .34, 9, .9);
        var sea = cache('sea' + kk, function () { return seaImg(kk); }); c.drawImage(sea, 640, 296, 480, 170);
    /* 반짝이는 물결 · 밀려오는 파도 */
    for (var g = 0; g < 46; g++) { var gx = 720 + h2(g, 61) * 400, gy = 306 + Math.pow(h2(g, 62), 1.4) * 90, a = Math.max(0, Math.sin(t * 2.2 + g * 1.9)); if (a < .2) continue; c.globalAlpha = a * .8; c.fillStyle = '#fff'; c.fillRect(gx, gy, 3 + 9 * (gy - 300) / 90, 1.2 + (gy - 300) / 70); }
    c.globalAlpha = 1;
    c.drawImage(cache('sd' + kk, function () { return sandImg(kk); }), 620, 382, 500, 80);
    for (var wv = 0; wv < 3; wv++) { var u = ((t * .2 + wv / 3) % 1), al = Math.sin(u * Math.PI); c.strokeStyle = 'rgba(255,255,255,' + (.8 * al) + ')'; c.lineWidth = 1.5 + 2 * u; c.beginPath();
      for (var q = 0; q <= 34; q++) { var xx = 650 + q * 14, yb = shore(xx) - 16 + u * 15 - 2 * Math.sin(q * .9 + wv * 2); q ? c.lineTo(xx, yb) : c.moveTo(xx, yb); } c.stroke(); }
    c.drawImage(cache('mt' + kk, function () { return mountainImg(kk); }), 0, 0, 780, 400);
    if (o.trail) { c.strokeStyle = 'rgba(235,220,190,.75)'; c.lineWidth = 2.4; c.setLineDash([5, 6]); c.beginPath(); c.moveTo(560, 360); c.bezierCurveTo(500, 320, 470, 300, 440, 262); c.bezierCurveTo(410, 222, 360, 200, 330, 150); c.stroke(); c.setLineDash([]); }
    stream(c, t);
    var gtop = o.ground || 350, mh = (o.soil ? 372 : 460) - gtop + 12;
    var md = cache('md' + kk + '|' + mh, function () { return meadowImg(kk, mh); });
    c.save(); c.beginPath(); c.moveTo(0, gtop + 8); for (var m = 0; m <= 26; m++) { var mx = m * 26; c.lineTo(mx, gtop + 6 * Math.sin(m * 1.7) + 4 * h2(m, 71) + (mx > 560 ? (mx - 560) * .25 : 0)); } c.lineTo(690, (o.soil ? 372 : 460) + 2); c.lineTo(0, (o.soil ? 372 : 460) + 2); c.closePath(); c.clip(); c.drawImage(md, 0, gtop - 6, 780, mh); c.restore();
    if (o.soil) { soil(c, 0, 372, 690, 88, { gw: o.soil === 'gw' ? 44 : 0 }); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, 372, 690, 2); }
    if (o.flowers !== false) { var F = o.flowerAt || [[470, 0], [500, 1], [532, 2], [560, 0], [590, 1], [618, 2], [646, 0]]; F.forEach(function (f, i) { flower(c, f[0], (o.soil ? 370 : 436) - 2 * (i % 2), o.soil ? .95 : 1.25, t, f[1], i); }); }
    gull(c, 820 + Math.sin(t * .5) * 30, 214, 1.15, t, 0); gull(c, 950 + Math.sin(t * .4 + 1) * 24, 244, .85, t, 1.3);
    if (o.wind !== false) wind(c, 520, 158, 1, t);
  }

  /* =========================================================
     수박 (탁자 위, 줄무늬가 둥근 면을 따라 휨)
     ========================================================= */
  function melonImg(k, rx, ry) { var W = Math.round((rx * 2 + 8) * k), H = Math.round((ry * 2 + 8) * k), L = [-.55, -.6, .58], ln = Math.hypot(L[0], L[1], L[2]);
    return pix(W, H, function (px, py, O) { var X = (px + .5) / k - rx - 4, Y = (py + .5) / k - ry - 4, u = X / rx, v = Y / ry, q = u * u + v * v; if (q > 1.01) return false;
      var cov = cl((1 - Math.sqrt(q)) * Math.min(rx, ry) * k + .5, 0, 1); q = Math.min(q, 1); var w = Math.sqrt(1 - q), nx = u / rx, ny = v / ry, nz = w / Math.min(rx, ry) * .9, nl = Math.hypot(nx, ny, nz); nx /= nl; ny /= nl; nz /= nl;
      var lam = cl((nx * L[0] + ny * L[1] + nz * L[2]) / ln, 0, 1), phi = Math.atan2(v, w), wob = .5 * f2(u * 2.2 + 3, phi * 1.3, 4) + .25 * n2(u * 9, phi * 6);
      var st = Math.sin(phi * 7.2 + wob * 4.6 + Math.sin(u * 3) * .4), dark = ss(-.15, .25, st) * (.75 + .35 * n2(u * 14, phi * 10));
      var col = mix([104, 158, 70], [26, 70, 30], cl(dark, 0, 1)), mot = .88 + .2 * n2(u * 26, phi * 22);
      var shd = .32 + .85 * lam, spec = Math.pow(cl(nx * -.3 + ny * -.4 + nz * .86, 0, 1), 26) * .45;
      var bot = ss(.35, 1, v) * .35; col = [col[0] * mot * shd * (1 - bot) + 255 * spec, col[1] * mot * shd * (1 - bot) + 255 * spec, col[2] * mot * shd * (1 - bot) + 240 * spec];
      O[0] = cl(col[0], 0, 255); O[1] = cl(col[1], 0, 255); O[2] = cl(col[2], 0, 255); O[3] = 255 * cov; }); }
  function woodImg(k, w, h) { return pix(w * k, h * k, function (px, py, O) { var X = (px + .5) / k, Y = (py + .5) / k, board = Math.floor(Y / 46), yy = Y - board * 46, gr = f2(X * .004 + board * 3, Y * .09, 4), ring = Math.sin(gr * 40 + X * .01) * .5 + .5;
      var col = mix([150, 98, 58], [196, 140, 88], ring * .7 + .3 * n2(X * .05, Y * .3)), edge = yy < 1.6 ? .55 : yy < 3 ? .85 : 1, v = (.85 + .15 * n2(board * 7, 1)) * edge * (.78 + .3 * (Y / h));
      O[0] = col[0] * v; O[1] = col[1] * v; O[2] = col[2] * v; }); }
  function melon(c, x, y, rx, ry, t) { var k = scl(c);
    var sh = c.createRadialGradient(x + rx * .1, y + ry * .92, 4, x + rx * .1, y + ry * .92, rx * 1.15); sh.addColorStop(0, 'rgba(0,0,0,.55)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = sh; c.beginPath(); c.ellipse(x + rx * .1, y + ry * .92, rx * 1.15, ry * .28, 0, 0, TAU); c.fill();
    var im = cache('ml' + k + '|' + rx + 'x' + ry, function () { return melonImg(k, rx, ry); }); c.drawImage(im, x - rx - 4, y - ry - 4, rx * 2 + 8, ry * 2 + 8);
    /* 꼭지 */
    c.strokeStyle = '#6b5a2a'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - rx * .97, y - ry * .08); c.quadraticCurveTo(x - rx * 1.07, y - ry * .2, x - rx * 1.05, y - ry * .34); c.stroke(); }
  function table(c, x, y, w, h) { var k = scl(c), im = cache('wd' + k + '|' + w + 'x' + h, function () { return woodImg(k, w, h); }); c.drawImage(im, x, y, w, h); }

  /* =========================================================
     화산 (원뿔 산 · 분화구 빛 · 화산재 구름) · 시추 탑
     ========================================================= */
  function volcanoImg(k, w, h) { return pix(w * k, h * k, function (px, py, O) { var X = (px + .5) / k - w / 2, Y = (py + .5) / k, u = Math.abs(X) / (w / 2), cr = 34;
      var top = h * .16 + (Math.abs(X) < cr ? 10 * Math.sqrt(1 - Math.pow(X / cr, 2)) : 0), prof = top + (h - top) * Math.pow(cl((Math.abs(X) - cr * .8) / (w / 2 - cr * .8), 0, 1), .62) + 8 * (n2(X * .05, 3) - .5);
      if (Y < prof - 1) return false; var cov = cl(Y - prof + 1, 0, 1), ang = Math.atan2(X, Y - h * .1), gul = n2(ang * 30, Y * .02), rad = 1 - .35 * ss(.6, .85, gul);
      var lam = .55 + .45 * (X < 0 ? .9 : .45) + .2 * (n2(ang * 12, Y * .05) - .5), v = (.8 + .25 * f2(X * .03, Y * .03, 4)) * rad * lam;
      var col = mix([92, 78, 70], [62, 54, 50], ss(h * .3, h, Y)); col = [col[0] * v, col[1] * v, col[2] * v];
      var lava = Math.abs(X + 6 * Math.sin(Y * .05)) < (4 + Y * .03) && Y < h * .7 ? 1 - ss(h * .45, h * .7, Y) : 0; if (lava) col = mix(col, [255, 120, 30], lava * (.7 + .3 * n2(Y * .2, 9)));
      O[0] = col[0]; O[1] = col[1]; O[2] = col[2]; O[3] = 255 * cov; }); }
  function volcano(c, x, y, w, h, t) { var k = scl(c), im = cache('vo' + k + '|' + w + 'x' + h, function () { return volcanoImg(k, w, h); });
    for (var i = 0; i < 18; i++) { var u = ((t * .22 + i / 18) % 1), px = x + (h2(i, 81) - .5) * w * .55 * u + Math.sin(t + i) * 6, py = y + h * .14 - u * h * 1.05, r = (14 + 46 * u) * w / 420;
      var g = c.createRadialGradient(px - r * .3, py - r * .3, 1, px, py, r); g.addColorStop(0, 'rgba(150,146,146,' + (.9 * (1 - u)) + ')'); g.addColorStop(1, 'rgba(80,76,78,0)'); c.fillStyle = g; c.beginPath(); c.arc(px, py, r, 0, TAU); c.fill(); }
    var gl = c.createRadialGradient(x, y + h * .17, 2, x, y + h * .17, w * .14); gl.addColorStop(0, 'rgba(255,170,60,.9)'); gl.addColorStop(1, 'rgba(255,90,20,0)'); c.fillStyle = gl; c.beginPath(); c.arc(x, y + h * .17, w * .14, 0, TAU); c.fill();
    c.drawImage(im, x - w / 2, y, w, h); }
  function rig(c, x, y, s) { /* 시추 탑: 다리 네 개 · 가로·대각 버팀대 · 꼭대기 도르래 · 아래 작업대 */
    var H = 150 * s, B = 34 * s, T = 7 * s; c.lineCap = 'round';
    function lx(f, side) { return x + side * (B + (T - B) * f); }
    c.fillStyle = '#5c6470'; c.fillRect(x - B - 16 * s, y - 8 * s, 2 * B + 32 * s, 8 * s); c.fillStyle = '#7c8794'; c.fillRect(x - B - 16 * s, y - 10 * s, 2 * B + 32 * s, 3 * s);
    c.strokeStyle = '#c9d1db'; c.lineWidth = 2.6 * s; c.beginPath(); c.moveTo(lx(0, -1), y - 8 * s); c.lineTo(lx(1, -1), y - H); c.moveTo(lx(0, 1), y - 8 * s); c.lineTo(lx(1, 1), y - H); c.stroke();
    c.lineWidth = 1.3 * s; c.strokeStyle = '#aab3bf'; for (var i = 0; i < 7; i++) { var f0 = i / 7, f1 = (i + 1) / 7, y0 = y - 8 * s - (H - 8 * s) * f0, y1 = y - 8 * s - (H - 8 * s) * f1;
      c.beginPath(); c.moveTo(lx(f0, -1), y0); c.lineTo(lx(f0, 1), y0); c.moveTo(lx(f0, -1), y0); c.lineTo(lx(f1, 1), y1); c.moveTo(lx(f0, 1), y0); c.lineTo(lx(f1, -1), y1); c.stroke(); }
    c.fillStyle = '#e0a32a'; c.fillRect(x - 10 * s, y - H - 8 * s, 20 * s, 9 * s); c.strokeStyle = '#3a3f46'; c.lineWidth = 1.5 * s; c.beginPath(); c.moveTo(x, y - H); c.lineTo(x, y - 8 * s); c.stroke();
    c.fillStyle = '#8b939e'; c.fillRect(x + B + 4 * s, y - 26 * s, 26 * s, 18 * s); c.fillStyle = '#c75b39'; c.fillRect(x + B + 6 * s, y - 24 * s, 10 * s, 6 * s); }

  /* =========================================================
     지구 속 층 단면 무늬 (실제 사진이 없으므로 '상태'를 오해하지 않게: 맨틀 = 고체 암석 알갱이, 외핵 = 흐르는 금속 액체, 내핵 = 단단한 금속)
     ========================================================= */
  function texCol(kind, x, y, d) { var col;
    if (kind === 'crust') { var n = n2(x * .4, y * .4); col = mix([118, 92, 70], [168, 132, 96], .5 + .5 * f2(x * .05, y * .05, 3)); col = mix(col, [70, 58, 50], ss(.7, .8, n) * .7); col = mix(col, [205, 180, 150], ss(.82, .9, n2(x * .25 + 3, y * .25)) * .5); }
    else if (kind === 'mantle') { var g1 = n2(x * .35, y * .35), g2 = f2(x * .025, y * .025, 4), hot = 1 - d;
      col = mix([150, 76, 40], [98, 38, 22], ss(.3, 1, hot)); var v = .78 + .3 * g2 + .16 * (g1 - .5); col = [col[0] * v, col[1] * v, col[2] * v]; col = mix(col, [60, 26, 16], ss(.72, .8, g1) * .55); col = mix(col, [196, 120, 70], ss(.78, .86, n2(x * .12 + 5, y * .12)) * .4); }
    else if (kind === 'outer') { var w = f2(x * .012, y * .012, 3), sw = f2(x * .02 + w * 3, y * .02 - w * 3, 4), str = .5 + .5 * Math.sin((Math.atan2(y, x) * 6 + sw * 9 + d * 10));
      col = mix([214, 104, 30], [255, 184, 76], .35 + .45 * str * sw + .2 * (1 - d)); }
    else { var c2 = n2(x * .5, y * .5), hl = 1 - ss(0, 1, d * 1.2);
      col = mix([214, 178, 100], [255, 244, 206], .35 + .5 * hl + .15 * c2); col = mix(col, [190, 150, 80], ss(.75, .85, n2(x * .15, y * .15)) * .35); }
    return col; }
  function layerImg(kind, rp, k) { var D = 2 * rp + 2;
    return pix(D, D, function (px, py, O) { var X = px + .5 - rp - 1, Y = py + .5 - rp - 1, d = Math.hypot(X, Y) / rp; if (d > 1.01) return false; var col = texCol(kind, X / k, Y / k, d);
      O[0] = col[0]; O[1] = col[1]; O[2] = col[2]; O[3] = 255 * cl((1 - d) * rp + .6, 0, 1); }); }
  /* 네모 칸에 층 무늬 (확대 기둥용) */
  function rect(c, x, y, w, h, kind) { if (w <= 0 || h <= 0) return; var k = scl(c), im = cache('rt' + kind + k + '|' + Math.round(w) + 'x' + Math.round(h), function () { return pix(w * k, h * k, function (px, py, O) { var col = texCol(kind, px / k + 300, py / k + 300, .5); O[0] = col[0]; O[1] = col[1]; O[2] = col[2]; }); }); c.drawImage(im, x, y, w, h); }
  function layer(c, x, y, r0, r1, kind) { if (r1 <= 0) return; var k = scl(c), rp = Math.max(2, Math.round(Math.min(520, r1 * k))), im = cache('ly' + kind + rp, function () { return layerImg(kind, rp, rp / r1); });
    c.save(); c.beginPath(); c.arc(x, y, r1, 0, TAU); if (r0 > 0) c.arc(x, y, r0, 0, TAU, true); c.clip('evenodd'); c.drawImage(im, x - r1 * (rp + 1) / rp, y - r1 * (rp + 1) / rp, r1 * (2 * rp + 2) / rp, r1 * (2 * rp + 2) / rp); c.restore(); }
  /* 실제 비율 단면 전체 (지각 두께 35 km 는 선 굵기로 보임) */
  function section(c, x, y, r) { var RE = 6400; layer(c, x, y, r * (RE - 2900) / RE, r, 'mantle'); layer(c, x, y, r * (RE - 5100) / RE, r * (RE - 2900) / RE, 'outer'); layer(c, x, y, 0, r * (RE - 5100) / RE, 'inner');
    c.strokeStyle = '#b48a62'; c.lineWidth = Math.max(1.5, r * 35 / RE); c.beginPath(); c.arc(x, y, r - c.lineWidth / 2, 0, TAU); c.stroke(); }

  return { layer: layer, section: section, rect: rect, n2: n2, f2: f2, f3: f3, hash: h2, scl: scl, cache: cache, pix: pix, mix: mix, ss: ss,
    globe: globe, geo: geo, scene: scene, sky: sky, cloud: cloud, moon: moon, gull: gull, flower: flower, wind: wind, glacier: glacier, soil: soil,
    melon: melon, table: table, volcano: volcano, rig: rig, stream: stream };
})();
