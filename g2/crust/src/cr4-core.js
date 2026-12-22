/* 지권의 변화 4차시 「퇴적암」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   CR4.createFlow  : 강물이 바다로 — 자갈·모래·진흙이 섞인 바가지를 강에 붓고, 강물 빠르기를 손잡이로 바꿔 알갱이가 가라앉는 곳을 비교. 쌓인 것은 남아 겹겹이 쌓임.
   CR4.createMake  : 퇴적암 만들기 — 퇴적물을 층층이 붓고(조개 껍데기도), 손잡이를 끌어 위에 퇴적물을 더 쌓아 누르고, 광물 성분이 녹은 물을 부어 굳힌 뒤 꺼냄.
   CR4.createKind  : 퇴적암 나누기 — 돋보기·묽은 염산으로 살펴 암석 A~E 를 상자 네 개에 끌어 놓음. 맞으면 이름이 나타남.
   과학 약속
   - 퇴적암 = 퇴적물이 쌓이고, 다져지고(위에 쌓인 퇴적물의 무게), 광물 성분이 알갱이를 붙여 굳어 만들어진 암석. 녹지 않음.
   - 알갱이 수와 크기는 눌러도 그대로이고, 알갱이 사이의 틈만 줄어듦.
   - 흐르는 물에서는 큰 알갱이가 먼저 가라앉고 작은 알갱이는 더 멀리 감. 강물이 빠르면 모두 더 멀리 감.
   - 역암(자갈이 섞임)·사암(주로 모래)·이암(주로 진흙)은 알갱이 크기로, 석회암은 석회질 물질·조개껍데기가 굳은 것이라 크기로 나누지 않음(묽은 염산에 거품).
   - 알갱이 크기·거리·시간은 과장. 색만으로 구분하지 않고 이름을 함께 씀.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
var CR4 = (function () {
  'use strict';
  var TAU = Math.PI * 2, F = 'px Pretendard Variable, Pretendard, system-ui';
  function rr(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + F; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  /* 가운데 맞춘 이름표 상자. 글꼴을 바꿔치기해 키우는 화면(bindLab)에서도 상자가 글자에 맞음 */
  function pill(c, s, x, y, col, px, bg) { px = px || 22; c.font = '800 ' + px + F; var w = c.measureText(s).width + 30, z = parseFloat((/([\d.]+)px/.exec(c.font) || [0, px])[1]); c.fillStyle = bg || 'rgba(10,14,22,.9)'; rr(c, x - w / 2, y - z * 1.08, w, z * 1.55, 12); c.fill(); c.fillStyle = col || '#fff'; c.textAlign = 'center'; c.fillText(s, x, y); }
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function hs(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function inB(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function mk(w, h) { var cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(w)); cv.height = Math.max(1, Math.round(h)); return cv; }
  var CACHE = {};
  function cache(k, f) { return CACHE[k] || (CACHE[k] = f()); }
  function rgb(a, v) { v = v || 1; return 'rgb(' + cl(a[0] * v, 0, 255 | 0) + ',' + cl(a[1] * v, 0, 255) + ',' + cl(a[2] * v, 0, 255) + ')'; }

  /* =========================================================
     알갱이 하나 (둥근 자갈 · 모서리 있는 모래알)
     ========================================================= */
  var PEB = [[150, 146, 138], [122, 100, 80], [86, 82, 80], [182, 118, 92], [222, 214, 198], [160, 140, 108], [108, 116, 106]];
  var SAND = [[214, 180, 122], [196, 158, 104], [232, 208, 160], [168, 128, 86], [236, 226, 200], [120, 96, 70]];
  function pebblePath(c, x, y, rx, ry, a, seed, rough) {
    var n = 11, pts = [], i; for (i = 0; i < n; i++) { var t = i / n * TAU, k = 1 + (hs(seed * 7 + i) - .5) * (rough || .22); pts.push([Math.cos(t) * rx * k, Math.sin(t) * ry * k]); }
    c.save(); c.translate(x, y); c.rotate(a); c.beginPath();
    for (i = 0; i < n; i++) { var p = pts[i], q = pts[(i + 1) % n], mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; if (!i) { var z = pts[n - 1]; c.moveTo((z[0] + p[0]) / 2, (z[1] + p[1]) / 2); } c.quadraticCurveTo(p[0], p[1], mx, my); }
    c.closePath(); c.restore();
  }
  function pebble(c, x, y, r, seed, col) {
    col = col || PEB[(hs(seed * 3.1) * PEB.length) | 0]; var a = hs(seed * 5.7) * Math.PI, rx = r * (1.02 + hs(seed) * .24), ry = r * (.72 + hs(seed * 2) * .2);
    c.save(); c.globalAlpha *= .45; pebblePath(c, x + r * .14, y + r * .2, rx, ry, a, seed); c.fillStyle = '#1a120a'; c.fill(); c.restore();
    var g = c.createRadialGradient(x - r * .42, y - r * .48, r * .08, x, y, r * 1.25); g.addColorStop(0, rgb(col, 1.34)); g.addColorStop(.5, rgb(col, 1)); g.addColorStop(1, rgb(col, .5));
    pebblePath(c, x, y, rx, ry, a, seed); c.fillStyle = g; c.fill();
    if (r > 6) { c.save(); pebblePath(c, x, y, rx, ry, a, seed); c.clip(); for (var i = 0; i < r * 1.4; i++) { c.fillStyle = hs(seed + i * 1.7) < .5 ? 'rgba(40,28,18,.28)' : 'rgba(255,248,230,.26)'; c.fillRect(x + (hs(seed * 9 + i) - .5) * 2 * rx, y + (hs(seed * 11 + i * 3) - .5) * 2 * ry, 1 + r * .06, 1 + r * .05); } c.restore(); }
  }
  function sandGrain(c, x, y, r, seed) {
    var col = SAND[(hs(seed * 3.3) * SAND.length) | 0];
    pebblePath(c, x + r * .18, y + r * .24, r, r * .86, hs(seed) * 3, seed, .5); c.fillStyle = 'rgba(40,24,8,.4)'; c.fill();
    var g = c.createRadialGradient(x - r * .4, y - r * .45, 0, x, y, r * 1.3); g.addColorStop(0, rgb(col, 1.22)); g.addColorStop(.6, rgb(col, .98)); g.addColorStop(1, rgb(col, .62));
    pebblePath(c, x, y, r, r * .86, hs(seed) * 3, seed, .5); c.fillStyle = g; c.fill();
  }

  /* =========================================================
     층 무늬 (자갈·모래·진흙·석회질) — 네모 그림, 처음 한 번만 계산
     s = 알갱이 크기 배율 (돋보기는 크게)
     ========================================================= */
  function baseImg(w, h, col, amp, fx, fy, seed, speck) {
    return CRA.pix(w, h, function (px, py, O) {
      var n = CRA.f2(px * fx + seed * 7.3, py * fy + seed * 3.1, 4), m = CRA.hash(px + seed * 131, py - seed * 57), v = 1 + (n - .5) * amp + (m - .5) * (speck || .16);
      O[0] = col[0] * v; O[1] = col[1] * v; O[2] = col[2] * v;
    });
  }
  function texture(type, w, h, seed, s) {
    s = s || 1; w = Math.round(w); h = Math.round(h); seed = seed || 1;
    return cache('tx' + type + w + 'x' + h + '|' + seed + '|' + s, function () {
      var cv = mk(w, h), c = cv.getContext('2d'), i, j, k = 0;
      if (type === 'gravel') {
        c.drawImage(baseImg(w, h, [168, 138, 98], .4, .05, .05, seed, .5), 0, 0);
        for (i = 0; i < w * h / (60 * s * s); i++) sandGrain(c, hs(i * 3 + seed) * w, hs(i * 5 + seed * 2) * h, (1.4 + 1.8 * hs(i + seed)) * s, i + seed);
        var G = 27 * s;
        for (j = 0; j * G * .82 < h + G; j++) for (i = 0; i * G < w + G; i++) { k++; var q = hs(k * 1.9 + seed); if (q < .12) continue; pebble(c, i * G + (j % 2) * G * .5 + (hs(k + seed) - .5) * G * .5, j * G * .82 + (hs(k * 2 + seed) - .5) * G * .4, (6 + 9 * hs(k * 4 + seed) * q) * s, k + seed * 13); }
      } else if (type === 'sand') {
        c.drawImage(baseImg(w, h, [196, 160, 106], .26, .03, .08, seed, .46), 0, 0);
        var S = 5.2 * s;
        for (j = 0; j * S < h + S; j++) for (i = 0; i * S < w + S; i++) { k++; sandGrain(c, i * S + (j % 2) * S * .5 + (hs(k + seed) - .5) * S * .6, j * S + (hs(k * 2 + seed) - .5) * S * .6, S * (.42 + .24 * hs(k * 7 + seed)), k + seed * 7); }
      } else if (type === 'mud') {
        c.drawImage(baseImg(w, h, [104, 92, 84], .34, .012, .05, seed, .12), 0, 0);
        for (i = 0; i < h / (7 * s); i++) { var y = (i + hs(i + seed)) * 7 * s; c.strokeStyle = hs(i * 3 + seed) < .5 ? 'rgba(40,32,28,.35)' : 'rgba(190,176,160,.2)'; c.lineWidth = 1 * s; c.beginPath(); c.moveTo(0, y); for (var x = 0; x <= w; x += 24) c.lineTo(x, y + (CRA.n2(x * .02 + i, seed) - .5) * 5 * s); c.stroke(); }
      } else {   /* lime: 고운 석회질 바탕 + 조개껍데기 조각 */
        c.drawImage(baseImg(w, h, [186, 180, 166], .26, .02, .03, seed, .14), 0, 0);
        for (i = 0; i < w * h / (1500 * s * s); i++) shellBit(c, hs(i * 7 + seed) * w, hs(i * 11 + seed) * h, (6 + 11 * hs(i * 2 + seed) * hs(i * 5)) * s, hs(i + seed) * TAU, i + seed);
      }
      return cv;
    });
  }
  function shellBit(c, x, y, r, a, seed) {
    c.save(); c.translate(x, y); c.rotate(a);
    if (hs(seed * 3) < .72) { /* 조개껍데기 조각(활 모양) */
      c.lineCap = 'round'; c.strokeStyle = 'rgba(80,66,48,.55)'; c.lineWidth = r * .36; c.beginPath(); c.arc(1, 1.5, r, -.2, Math.PI * .95); c.stroke();
      c.strokeStyle = '#efe7d2'; c.lineWidth = r * .28; c.beginPath(); c.arc(0, 0, r, -.2, Math.PI * .95); c.stroke();
    } else { dot(c, 0, 0, r * .45, '#e9e0c8'); dot(c, 0, 0, r * .16, '#8d806a'); c.strokeStyle = 'rgba(90,76,56,.6)'; c.lineWidth = 1; for (var i = 0; i < 6; i++) { c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(i * TAU / 6) * r * .45, Math.sin(i * TAU / 6) * r * .45); c.stroke(); } }
    c.restore();
  }
  /* 조개 껍데기 하나 (부챗살 무늬) */
  function shell(c, x, y, r, tilt) {
    c.save(); c.translate(x, y); c.rotate(tilt || 0);
    c.fillStyle = 'rgba(30,18,8,.35)'; c.beginPath(); c.moveTo(3, r * .62 + 4); c.quadraticCurveTo(-r * 1.15 + 3, r * .1 + 4, -r * .82 + 3, -r * .42 + 4); c.quadraticCurveTo(3, -r * 1.06 + 4, r * .82 + 3, -r * .42 + 4); c.quadraticCurveTo(r * 1.15 + 3, r * .1 + 4, 3, r * .62 + 4); c.fill();
    var g = c.createRadialGradient(-r * .2, r * .35, r * .1, 0, 0, r * 1.1); g.addColorStop(0, '#fff6e2'); g.addColorStop(.7, '#e8cfa6'); g.addColorStop(1, '#b8936a');
    c.fillStyle = g; c.beginPath(); c.moveTo(0, r * .62); c.quadraticCurveTo(-r * 1.15, r * .1, -r * .82, -r * .42);
    for (var i = 0; i < 7; i++) { var u0 = -.82 + i * 1.64 / 7, u1 = -.82 + (i + 1) * 1.64 / 7, um = (u0 + u1) / 2; c.quadraticCurveTo(um * r, -r * (1.02 - .5 * um * um), u1 * r, -r * (.42 + .42 * (1 - Math.pow(u1 / .82, 2)))); }
    c.quadraticCurveTo(r * 1.15, r * .1, 0, r * .62); c.fill();
    c.strokeStyle = 'rgba(128,92,56,.6)'; c.lineWidth = Math.max(1, r * .035); c.stroke();
    for (i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * r * .03, r * .55); c.quadraticCurveTo(i * r * .2, 0, i * r * .25, -r * (.82 - Math.abs(i) * .1)); c.stroke(); }
    c.restore();
  }

  /* =========================================================
     암석 표본 (들쭉날쭉한 덩어리 + 빛·그림자를 픽셀마다 계산)
     type: cong(역암) · sandstone(사암) · redsand(붉은 사암) · mudstone(이암) · limestone(석회암)
     ========================================================= */
  var KIND = { cong: ['gravel', null], sandstone: ['sand', null], redsand: ['sand', [1.02, .72, .62]], mudstone: ['mud', [.82, .82, .86]], limestone: ['lime', [.96, .97, .98]] };
  var NAME = { cong: '역암', sandstone: '사암', redsand: '사암', mudstone: '이암', limestone: '석회암' };
  function rockImg(type, rp, seed) {
    rp = Math.max(8, Math.round(rp)); var K = KIND[type];
    return cache('rk' + type + rp + '|' + seed, function () {
      var W = Math.round(rp * 2.36), H = Math.round(rp * 2.1), sc = rp / 110;
      var t = texture(K[0], W, H, seed, Math.max(.35, sc)), d = t.getContext('2d').getImageData(0, 0, t.width, t.height).data;
      return CRA.pix(W, H, function (px, py, O) {
        var x = (px - W / 2) / rp, y = (py - H / 2) / (rp * .86), a = Math.atan2(y, x), q = Math.hypot(x, y);
        var R = 1 + .2 * (CRA.f2(Math.cos(a) * 1.7 + seed, Math.sin(a) * 1.7 + seed * 2, 3) - .5) + .05 * (CRA.f2(a * 4 + seed, 1, 3) - .5) + .08 * Math.cos(2 * a + seed);
        if (q > R) return false;
        var u = q / R, e = .02;
        function hgt(xx, yy) { var v = CRA.f2(xx * 2.1 + seed * 3, yy * 2.1 + seed, 4); var b = K[0] === 'mud' ? .34 : K[0] === 'lime' ? .66 : 1; return .5 * Math.sqrt(Math.max(0, 1 - Math.pow(Math.hypot(xx, yy) / R, 4))) + b * (.6 * v + .12 * Math.floor(v * 7) / 7); }
        var hx = (hgt(x + e, y) - hgt(x - e, y)) / (2 * e), hy = (hgt(x, y + e) - hgt(x, y - e)) / (2 * e), n = [-hx, -hy, 1], ln = Math.hypot(n[0], n[1], n[2]);
        var lam = Math.max(0, (n[0] * -.52 + n[1] * -.62 + n[2] * .59) / ln), lit = .34 + .9 * lam;
        if (u > .9) lit *= 1 - .45 * (u - .9) / .1;
        var i = (Math.min(t.height - 1, py) * t.width + Math.min(t.width - 1, px)) * 4, m = K[1] || [1, 1, 1];
        O[0] = d[i] * m[0] * lit; O[1] = d[i + 1] * m[1] * lit; O[2] = d[i + 2] * m[2] * lit;
        O[3] = q > R - 1.6 / rp ? 255 * cl((R - q) * rp / 1.6, 0, 1) : 255;
      });
    });
  }
  function rock(c, x, y, r, type, o) {
    o = o || {}; var sc = CRA.scl(c), rp = Math.min(260, r * sc), im = rockImg(type, rp, o.seed || (type.length + 3)), k = r / Math.max(8, Math.round(rp));
    if (o.shadow !== false) { var g = c.createRadialGradient(x, y + r * .78, 2, x, y + r * .78, r * 1.15); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.save(); c.translate(0, y + r * .78); c.scale(1, .28); c.translate(0, -(y + r * .78)); c.fillStyle = g; c.beginPath(); c.arc(x, y + r * .78, r * 1.2, 0, TAU); c.fill(); c.restore(); }
    c.drawImage(im, x - im.width * k / 2, y - im.height * k / 2, im.width * k, im.height * k);
  }
  /* 돋보기 속 (크게 본 알갱이) */
  function lens(c, x, y, r, type, o) {
    o = o || {}; var sc = CRA.scl(c), rp = Math.round(Math.min(300, r * sc)), K = KIND[type], big = { gravel: 2.7, sand: 2.9, mud: 1, lime: 2.1 }[K[0]] * rp / 130;
    var im = texture(K[0], rp * 2, rp * 2, (o.seed || 5), Math.round(big * 4) / 4);
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); c.drawImage(im, x - r, y - r, r * 2, r * 2);
    if (K[1]) { c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgb(' + (cl(K[1][0], 0, 1) * 255 | 0) + ',' + (cl(K[1][1], 0, 1) * 255 | 0) + ',' + (cl(K[1][2], 0, 1) * 255 | 0) + ')'; c.fillRect(x - r, y - r, r * 2, r * 2); c.globalCompositeOperation = 'source-over'; }
    var g = c.createRadialGradient(x - r * .3, y - r * .35, r * .1, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.14)'); g.addColorStop(.62, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore();
  }
  function ring(c, x, y, r, handle) {
    c.save(); c.lineCap = 'round';
    if (handle) { c.strokeStyle = '#6b4a2a'; c.lineWidth = Math.max(9, r * .17); c.beginPath(); c.moveTo(x + r * .72, y + r * .72); c.lineTo(x + r * 1.34, y + r * 1.34); c.stroke(); }
    c.strokeStyle = '#49525c'; c.lineWidth = Math.max(6, r * .085); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    c.strokeStyle = '#d9e2ea'; c.lineWidth = Math.max(2, r * .028); c.beginPath(); c.arc(x, y, r - r * .012, 0, TAU); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = Math.max(2, r * .035); c.beginPath(); c.arc(x, y, r * .84, Math.PI * 1.08, Math.PI * 1.42); c.stroke(); c.restore();
  }

  /* =========================================================
     층 (울퉁불퉁한 경계를 가진 가로 띠)
     ========================================================= */
  function band(c, x, w, y0, y1, type, seed, o) {
    o = o || {}; var amp = o.amp == null ? 3 : o.amp, tint = o.tint;
    function edge(yy, sd) { var pts = []; for (var i = 0; i <= 32; i++) pts.push([x + w * i / 32, yy + (CRA.n2(i * .45 + sd, sd * 3.7) - .5) * 2 * amp]); return pts; }
    var T = edge(y0, o.ti != null ? o.ti : seed), B = edge(y1, o.bi != null ? o.bi : seed + 1);
    c.save(); c.beginPath(); T.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); for (var i = B.length - 1; i >= 0; i--) c.lineTo(B[i][0], B[i][1] + 1.4); c.closePath(); c.clip();
    var sc = CRA.scl(c), im = texture(type, w * sc, 130 * sc, (seed % 5) + 1, sc * (o.s || 1)), hh = Math.max(y1 - y0 + amp * 2, 1);
    for (var yy = y0 - amp; yy < y0 - amp + hh; yy += 130) c.drawImage(im, x, yy, w, 130);
    if (tint) { c.fillStyle = tint; c.fillRect(x, y0 - amp - 2, w, hh + 4); }
    var g = c.createLinearGradient(0, y0, 0, y1 + .1); g.addColorStop(0, 'rgba(255,255,255,.12)'); g.addColorStop(.25, 'rgba(255,255,255,0)'); g.addColorStop(.8, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.28)'); c.fillStyle = g; c.fillRect(x, y0 - amp - 2, w, hh + 4);
    c.restore();
  }

  /* =========================================================
     강이 바다로 들어가는 옆 모습 (1120×760 논리 좌표)
     ========================================================= */
  var SEA = 262, MOUTH = 188;
  function floorY(x) { if (x < MOUTH) return SEA + 40 - (MOUTH - x) * .55; return SEA + 40 + (x - MOUTH) * .335; }
  function profileImg(k) {
    return cache('pf' + k, function () {
      var W = 1120, H = 760, cv = mk(W * k, H * k), c = cv.getContext('2d'); c.scale(k, k);
      var sky = c.createLinearGradient(0, 0, 0, SEA); sky.addColorStop(0, '#2f6aa8'); sky.addColorStop(1, '#bcdcf0'); c.fillStyle = sky; c.fillRect(0, 0, W, SEA + 4);
      var wat = c.createLinearGradient(0, SEA, 0, H - 60); wat.addColorStop(0, '#3c93bd'); wat.addColorStop(.45, '#1d5f8d'); wat.addColorStop(1, '#0b2c4c'); c.fillStyle = wat; c.fillRect(0, SEA, W, H - SEA);
      /* 먼 산 */
      var mt = CRA.pix(360, SEA, function (px, py, O) {
        function top(x) { return 66 + 90 * Math.pow(Math.abs(x - 74) / 150, 1.1) - 46 * Math.exp(-Math.pow((x - 230) / 52, 2)) + (CRA.f2(x * .035, 5, 4) - .5) * 40; }
        function hg(x, y) { return CRA.f2(x * .028 + y * .009, y * .02, 4) + .35 * CRA.f2(x * .09, y * .07, 3); }
        var t = top(px); if (py < t || py > t + 400 || (px > 250 && py < SEA - (350 - px) * 1.2)) return false;
        var lit = cl(.92 - (hg(px + 2.5, py) - hg(px - 2.5, py)) * 5, .55, 1.35), green = CRA.ss(.45, .62, CRA.f2(px * .05, py * .05, 4)) * CRA.ss(t + 14, t + 70, py), haze = .28 + .3 * CRA.ss(SEA - 110, SEA, py);
        var col = CRA.mix([122, 112, 104], [66, 100, 68], green); col = CRA.mix([col[0] * lit, col[1] * lit, col[2] * lit], [150, 188, 214], haze);
        O[0] = col[0]; O[1] = col[1]; O[2] = col[2];
      });
      c.drawImage(mt, 0, 0);
      /* 땅(강바닥 → 바다 밑) */
      c.save(); c.beginPath(); c.moveTo(0, 150); c.bezierCurveTo(60, 168, 110, floorY(130) - 30, 150, floorY(150) - 6);
      for (var x = 160; x <= W; x += 16) c.lineTo(x, floorY(x) + (CRA.n2(x * .03, 2) - .5) * 6);
      c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.clip();
      c.drawImage(baseImg(W / 2, H / 2, [112, 94, 74], .6, .03, .06, 3, .3), 0, 0, W, H);
      /* 바닥 아래 기반암: 쌓인 알갱이와 헷갈리지 않게 자갈 모양은 넣지 않고 어두운 결만 */
      c.strokeStyle = 'rgba(24,16,10,.28)'; c.lineWidth = 3; for (var j = 1; j < 9; j++) { c.beginPath(); for (var bx = 0; bx <= W; bx += 24) { var by = floorY(bx) + j * 52 + (CRA.n2(bx * .012, j * 4) - .5) * 30; bx ? c.lineTo(bx, by) : c.moveTo(bx, by); } c.stroke(); }
      var sh = c.createLinearGradient(0, SEA, 0, H); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.5)'); c.fillStyle = sh; c.fillRect(0, 0, W, H);
      c.restore();
      /* 강 언덕 풀 */
      c.lineCap = 'round'; for (var i = 0; i < 90; i++) { var t = i / 90, gx = t * 140, gy = 150 + (floorY(150) - 156) * Math.pow(t, 1.6) + 4; c.strokeStyle = 'rgb(' + (66 + 50 * hs(i) | 0) + ',' + (112 + 60 * hs(i) | 0) + ',52)'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(gx, gy + 2); c.quadraticCurveTo(gx - 2, gy - 8, gx + (hs(i * 3) - .5) * 10, gy - 8 - 10 * hs(i * 5)); c.stroke(); }
      return cv;
    });
  }
  function profile(c, t, U) {
    var k = CRA.scl(c); c.drawImage(profileImg(k), 0, 0, 1120, 760);
    CRA.cloud(c, 420 + (t * 5) % 60, 74, .48, 3); CRA.cloud(c, 1010 - (t * 3) % 40, 118, .36, 5);
    /* 강물 */
    var riv = c.createLinearGradient(0, 200, 0, floorY(MOUTH)); riv.addColorStop(0, 'rgba(120,196,224,.95)'); riv.addColorStop(1, 'rgba(48,128,172,.9)');
    c.fillStyle = riv; c.beginPath(); c.moveTo(0, 128); c.bezierCurveTo(70, 150, 120, SEA - 4, MOUTH + 20, SEA); c.lineTo(150, floorY(150) - 8); c.bezierCurveTo(110, floorY(130) - 32, 60, 166, 0, 148); c.closePath(); c.fill();
    /* 물결 · 흐름 (빠르기만큼 빨리 움직임) */
    c.strokeStyle = 'rgba(230,248,255,.85)'; c.lineWidth = 3; c.beginPath(); for (var x = MOUTH; x <= 1120; x += 10) { var y = SEA + Math.sin(x * .045 - t * 2) * 2.4; x === MOUTH ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke();
    var v = (U || 100); c.lineCap = 'round';
    for (var i = 0; i < 16; i++) { var sx = 200 + ((hs(i * 3) * 900 + t * v * (1.1 - .5 * hs(i))) % 900), sy = SEA + 18 + hs(i * 7) * Math.max(10, floorY(sx) - SEA - 44), L = 12 + v * .2, al = .5 * (1 - cl((sx - 200) / 1000, 0, .8));
      c.strokeStyle = 'rgba(220,244,255,' + al + ')'; c.lineWidth = 3; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + L, sy); c.moveTo(sx + L - 7, sy - 5); c.lineTo(sx + L, sy); c.lineTo(sx + L - 7, sy + 5); c.stroke(); }
    for (i = 0; i < 4; i++) { var u = ((t * v / 190 + i / 4) % 1), rx = u * 178, ry = 134 + (SEA - 136) * Math.pow(u, 1.25) + 8; c.strokeStyle = 'rgba(240,252,255,.75)'; c.lineWidth = 3; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx + 16, ry + 8 + 6 * u); c.stroke(); }
  }
  /* 알갱이: g 자갈 · s 모래 · m 진흙 */
  var GR = { g: { r: 8.5, k: .55, T: 1.3, h: 6.5, n: 14 }, s: { r: 4, k: 2.55, T: 2.6, h: 2.5, n: 40 }, m: { r: 2.3, k: 5.25, T: 4.4, h: 1.15, n: 80 } };
  function grainDraw(c, type, x, y, seed) {
    if (type === 'g') pebble(c, x, y, GR.g.r * (.85 + .35 * hs(seed)), seed, [PEB[seed % 4][0] + 20, PEB[seed % 4][1] + 20, PEB[seed % 4][2] + 20]);
    else if (type === 's') sandGrain(c, x, y, GR.s.r * (.85 + .3 * hs(seed)), seed);
    else { dot(c, x + .6, y + .8, GR.m.r, 'rgba(20,10,6,.45)'); dot(c, x, y, GR.m.r * (.85 + .3 * hs(seed)), ['#8d6e58', '#7a5f4e', '#a0826a'][seed % 3]); }
  }

  /* =========================================================
     실험 1 · 강물이 바다로
     ========================================================= */
  function createFlow() {
    var S, logs = [], heap, parts, landed, nPour = 0, used = {};
    var TR = { x0: 420, x1: 760, y: 708 }, HOME = [96, 92];
    function uOf(u) { return lerp(62, 165, u); }
    function reset() { S = { u: .35, bx: HOME[0], by: HOME[1], drag: null, pour: null, t: 0, msg: '바가지를 강물 위로 끌어다 놓아요' }; heap = {}; parts = []; landed = []; nPour = 0; }
    function clearAll() { used = {}; }
    function spawn() {
      var U = uOf(S.u), x0 = MOUTH + 6, list = [], order = 0;
      ['g', 's', 'm'].forEach(function (k) { var P = GR[k]; for (var i = 0; i < P.n; i++) { order++; var sd = nPour * 500 + order, xl = cl(x0 + U * P.k * (.82 + .36 * hs(sd * 1.3)) + (hs(sd * 2.7) - .5) * 26, x0 + 6, 1106); list.push({ k: k, seed: sd, x0: x0, xl: xl, delay: hs(sd * 3.1) * .7, T: P.T * (.85 + .3 * hs(sd * 4.3)), done: false }); } });
      /* 내려앉는 차례: 먼저 닿는 것부터 쌓임 */
      list.sort(function (a, b) { return (a.delay + a.T) - (b.delay + b.T); });
      list.forEach(function (p) { var P = GR[p.k], i0 = Math.round(p.xl / 9), h = Math.max(heap[i0 - 1] || 0, heap[i0] || 0, heap[i0 + 1] || 0) * .55 + (heap[i0] || 0) * .45; p.yl = floorY(p.xl) - h - P.r * .7; heap[i0] = (heap[i0] || 0) + P.h * .62; heap[i0 - 1] = (heap[i0 - 1] || 0) + P.h * .25; heap[i0 + 1] = (heap[i0 + 1] || 0) + P.h * .25; });
      parts = list; nPour++;
      S.pour = { t: 0, U: U, u: S.u };
    }
    function record() {
      var med = {}; ['g', 's', 'm'].forEach(function (k) { var a = parts.filter(function (p) { return p.k === k; }).map(function (p) { return p.xl; }).sort(function (x, y) { return x - y; }); med[k] = a[a.length >> 1]; });
      var u = S.pour.u, word = u < .34 ? '느림' : u < .67 ? '보통' : '빠름'; used[word] = 1;
      var mark = function (k, name, col) { var pc = cl((med[k] - MOUTH) / (1106 - MOUTH) * 90, 2, 88); return '<span style="position:absolute;left:' + pc.toFixed(1) + '%;top:2px;background:' + col + ';color:#111;border-radius:7px;padding:0 6px;font-size:22px;font-weight:800;white-space:nowrap">' + name + '</span>'; };
      logs.push('<div style="display:flex;gap:10px;align-items:center"><b style="white-space:nowrap">' + nPour + ') 빠르기 ' + word + '</b><span style="position:relative;flex:1;height:34px;border-bottom:4px solid #6fb7dc">' + mark('g', '자갈', '#cfc8bb') + mark('s', '모래', '#e9c98a') + mark('m', '진흙', '#c29a80') + '</span></div>');
    }
    function step(dt) {
      S.t += dt;
      var p = S.pour; if (!p) return;
      p.t += dt; var all = true;
      parts.forEach(function (q) { if (q.done) return; if (p.t - q.delay >= q.T) { q.done = true; landed.push(q); } else all = false; });
      if (all) { record(); S.pour = null; parts = []; S.msg = nPour >= 5 ? '충분히 쌓였어요. [처음으로]를 누르면 다시 시작해요' : '강물 빠르기를 바꿔 한 번 더 부어 봐요'; }
    }
    function down(x, y) {
      if (Math.hypot(x - S.bx, y - S.by) < 92) { S.drag = 'bucket'; return true; }
      if (y > 660 && x > TR.x0 - 50 && x < TR.x1 + 50) { S.drag = 'knob'; move(x, y); return true; }
      return false;
    }
    function move(x, y) { if (S.drag === 'bucket') { S.bx = cl(x, 60, 1060); S.by = cl(y, 60, 600); } else if (S.drag === 'knob') S.u = cl((x - TR.x0) / (TR.x1 - TR.x0), 0, 1); }
    function up() {
      if (S.drag === 'bucket') {
        if (S.bx < 290 && S.by < 340) { if (S.pour) S.msg = '지금 쌓이는 중이에요. 잠깐 기다려요'; else if (nPour >= 5) S.msg = '[처음으로]를 누르고 다시 해요'; else { spawn(); S.msg = '알갱이가 물에 실려 가며 가라앉아요 (시간은 줄여 보여 줘요)'; } }
        else S.msg = '바가지를 왼쪽 강물 위에 놓아요';
        S.bx = HOME[0]; S.by = HOME[1];
      }
      S.drag = null;
    }
    function bucket(c, x, y, tip) {
      c.save(); c.translate(x, y); c.rotate(tip ? -.9 : 0);
      c.strokeStyle = '#cfd8e2'; c.lineWidth = 5; c.beginPath(); c.arc(0, -26, 44, Math.PI * 1.04, Math.PI * 1.96); c.stroke();
      var g = c.createLinearGradient(-56, 0, 56, 0); g.addColorStop(0, '#8b98a8'); g.addColorStop(.3, '#e3e9f0'); g.addColorStop(1, '#6d7a8a');
      c.fillStyle = g; c.beginPath(); c.moveTo(-58, -30); c.lineTo(58, -30); c.lineTo(42, 46); c.quadraticCurveTo(0, 60, -42, 46); c.closePath(); c.fill();
      c.fillStyle = '#4a3a2c'; c.beginPath(); c.ellipse(0, -30, 58, 15, 0, 0, TAU); c.fill();
      for (var i = 0; i < 46; i++) { var gx = (hs(i * 3) - .5) * 96, gy = -31 + (hs(i * 5) - .5) * 18; grainDraw(c, i % 7 === 0 ? 'g' : i % 2 ? 's' : 'm', gx, gy, i + 3); }
      c.strokeStyle = '#e9eef5'; c.lineWidth = 4; c.beginPath(); c.ellipse(0, -30, 58, 15, 0, 0, Math.PI); c.stroke();
      c.restore();
    }
    function draw(c) {
      var U = uOf(S.u);
      profile(c, S.t, U);
      landed.forEach(function (q) { grainDraw(c, q.k, q.xl, q.yl, q.seed); });
      var p = S.pour;
      if (p) parts.forEach(function (q) { if (q.done) return; var s = cl((p.t - q.delay) / q.T, 0, 1); if (p.t < q.delay) return; var y0 = SEA + 8; grainDraw(c, q.k, lerp(q.x0, q.xl, s), lerp(y0, q.yl, Math.pow(s, q.k === 'm' ? 1.15 : .95)) + Math.sin(S.t * 3 + q.seed) * (1 - s) * (q.k === 'g' ? 2 : 6), q.seed); });
      pill(c, '강', 48, 274, '#fff', 30);
      pill(c, '바다', 934, 232, '#fff', 30);
      pill(c, '← 강어귀에서 가까운 곳', 390, 643, '#dbe7f2', 22);
      pill(c, '먼 곳 →', 1030, 643, '#dbe7f2', 22);
      /* 범례 */
      c.fillStyle = 'rgba(8,14,24,.86)'; rr(c, 742, 14, 364, 100, 16); c.fill();
      for (var i = 0; i < 3; i++) grainDraw(c, 'g', 772 + i * 17, 44 + (i % 2) * 8, i + 1);
      for (i = 0; i < 6; i++) grainDraw(c, 's', 932 + (i % 3) * 11, 40 + (i / 3 | 0) * 11, i + 1);
      for (i = 0; i < 16; i++) grainDraw(c, 'm', 772 + (i % 8) * 7, 84 + (i / 8 | 0) * 7, i + 1);
      txt(c, '자갈', 830, 57, '#fff', 26, 'left', 800); txt(c, '모래', 976, 57, '#fff', 26, 'left', 800); txt(c, '진흙', 838, 99, '#fff', 26, 'left', 800);
      bucket(c, p && p.t < .9 ? MOUTH - 40 : S.bx, p && p.t < .9 ? 160 : S.by, p && p.t < .9);
      if (!S.drag && !p) pill(c, '끌어다 부어요', HOME[0] + 8, HOME[1] + 90, '#ffd60a', 22);
      /* 강물 빠르기 손잡이 */
      c.fillStyle = 'rgba(8,14,24,.9)'; rr(c, 160, 668, 800, 84, 20); c.fill();
      txt(c, '강물 빠르기', 184, 720, '#fff', 27, 'left', 900);
      c.strokeStyle = '#4a5a6c'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(TR.x0, TR.y); c.lineTo(TR.x1, TR.y); c.stroke();
      var kx = lerp(TR.x0, TR.x1, S.u); c.strokeStyle = '#4db4ff'; c.beginPath(); c.moveTo(TR.x0, TR.y); c.lineTo(kx, TR.y); c.stroke();
      dot(c, kx, TR.y, 26, '#fff'); dot(c, kx, TR.y, 15, '#0a84ff');
      txt(c, '느리게', TR.x0 - 16, TR.y + 36, '#9fb4c8', 20, 'right'); txt(c, '빠르게', TR.x1 + 30, TR.y + 36, '#9fb4c8', 20, 'left');
      txt(c, S.u < .34 ? '느림' : S.u < .67 ? '보통' : '빠름', 872, 720, '#ffd60a', 28, 'center', 900);
      pill(c, S.msg, 660, 170, '#ffe9a8', 23);
    }
    reset();
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); clearAll(); }, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: Object.keys(used).length }; }, _: function () { return S; } };
  }

  /* =========================================================
     알갱이 확대 (눌리면 틈이 줄고, 광물 성분이 틈을 채움)
     loose/tight 자리를 미리 만들어 두고 사이를 이어 그림 — 알갱이 수·크기는 그대로
     ========================================================= */
  var PACK = {};
  function packing(type) {
    if (PACK[type]) return PACK[type];
    var R = type === 'gravel' ? 36 : type === 'sand' ? 17 : 8, list = [], i, j, k = 0, W = 560, dx = R * 1.86, dy = R * 1.6;
    for (j = -1; j * dy < 620; j++) for (i = -1; i * dx < W; i++) { k++; var r = R * (.82 + .28 * hs(k * 3 + R)); list.push({ x: i * dx + (j & 1) * dx / 2 - W / 2 + (hs(k) - .5) * R * .25, y: j * dy + (hs(k * 7) - .5) * R * .25, r: r, seed: k + R, jx: (hs(k * 11) - .5), jy: (hs(k * 13) - .5) }); }
    return (PACK[type] = { R: R, list: list });
  }
  /* comp 0(헐거움)~1(다져짐), cem 0~1 */
  function grains(c, x, y, r, type, comp, cem, t) {
    var P = packing(type), k = r / 210, sp = lerp(1.34, 1.02, comp);
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    c.fillStyle = '#2e6f9e'; c.fillRect(x - r, y - r, r * 2, r * 2);
    for (var i = 0; i < 40; i++) { var wx = x + (hs(i * 3) - .5) * 2 * r, wy = y - r + ((hs(i * 5) * 2 * r - t * 14 * (comp > 0 && comp < 1 ? 1.6 : .15)) % (2 * r) + 2 * r) % (2 * r); dot(c, wx, wy, 2.5 * k + 1, 'rgba(190,230,255,.45)'); }
    if (cem > 0) { c.globalAlpha = cem; var im = cache('cem', function () { return baseImg(256, 256, [226, 214, 180], .5, .04, .04, 9, .35); }); c.drawImage(im, x - r, y - r, r * 2, r * 2); c.globalAlpha = 1; }
    c.translate(x, y + r * .96);
    P.list.forEach(function (g) {
      var gx = (g.x * sp + g.jx * P.R * (1 - comp) * .5) * k, gy = -((590 - g.y) - 40) * sp * k + g.jy * P.R * (1 - comp) * .5 * k;
      if (Math.abs(gx) > r + g.r * k || gy < -2 * r - g.r * k || gy > g.r * k + 20) return;
      if (type === 'gravel') pebble(c, gx, gy, g.r * k, g.seed);
      else if (type === 'sand') sandGrain(c, gx, gy, g.r * k * 1.04, g.seed);
      else { dot(c, gx + 1, gy + 1.4, g.r * k, 'rgba(20,12,8,.45)'); dot(c, gx, gy, g.r * k, ['#8a7566', '#75645a', '#9b8776'][g.seed % 3]); }
    });
    c.restore();
  }

  /* =========================================================
     실험 2 · 퇴적암 만들기
     ========================================================= */
  var TNAME = { gravel: '자갈', sand: '모래', mud: '진흙' };
  function createMake() {
    var S, logs = [], made = 0;
    var TK = { x: 70, w: 500, bot: 706 }, LH = 74, TRAY = [['gravel', 112], ['sand', 244], ['mud', 376], ['shell', 508]], TY = 92, JUG = [704, 100], BTN = { x: 800, y: 678, w: 190, h: 72 };
    function reset() { S = { layers: [], shells: [], over: 0, comp: 0, cem: 0, pouring: 0, drag: null, dx: 0, dy: 0, out: null, outT: 0, t: 0, msg: '퇴적물 그릇을 끌어 통에 부어요 (2층 이상)' }; }
    function thick() { return LH * (1 - .3 * S.comp); }
    function topY() { return TK.bot - S.layers.length * thick(); }
    function handle() { return { x: TK.x + TK.w / 2, y: topY() - S.over * 150 - 30 }; }
    function step(dt) {
      S.t += dt;
      S.layers.forEach(function (L) { L.a = Math.min(1, L.a + dt * 1.8); });
      if (S.pouring > 0) { S.pouring = Math.max(0, S.pouring - dt); S.cem = Math.min(1, S.cem + dt / 2.6); if (S.cem >= 1) { S.pouring = 0; S.msg = '틈이 채워지며 알갱이가 서로 붙었어요. [꺼내 보기]를 눌러요'; } }
      if (S.out) S.outT = Math.min(1, S.outT + dt * 1.4);
    }
    function down(x, y) {
      if (inB(BTN, x, y)) { takeOut(); return true; }
      if (S.out) return false;
      for (var i = 0; i < 4; i++) if (Math.abs(x - TRAY[i][1]) < 64 && Math.abs(y - TY) < 66) { S.drag = TRAY[i][0]; S.dx = x; S.dy = y; return true; }
      if (Math.abs(x - JUG[0]) < 80 && Math.abs(y - JUG[1]) < 82) { S.drag = 'jug'; S.dx = x; S.dy = y; return true; }
      if (S.layers.length) { var h = handle(); if (Math.abs(x - h.x) < 150 && Math.abs(y - h.y) < 56) { S.drag = 'load'; S.off = y - h.y; return true; } }
      return false;
    }
    function move(x, y) {
      if (!S.drag) return;
      if (S.drag === 'load') { if (S.cem > 0) { S.msg = '이미 굳어서 더 눌리지 않아요'; return; } var max = 150; S.over = cl((topY() - 30 - (y - S.off)) / max, 0, 1); if (S.over > S.comp) { S.comp = S.over; S.msg = S.comp > .92 ? '틈이 많이 줄었어요. 이제 광물 성분이 녹은 물을 부어요' : '위에 쌓인 퇴적물의 무게로 아래가 눌려요. 물이 빠져나가요'; } }
      else { S.dx = x; S.dy = y; }
    }
    function up() {
      var d = S.drag; S.drag = null; if (!d || d === 'load') return;
      var onTank = S.dx > TK.x - 30 && S.dx < TK.x + TK.w + 30 && S.dy > 190;
      if (!onTank) { S.msg = '통 안으로 끌어다 놓아요'; return; }
      if (d === 'jug') { if (!S.layers.length) S.msg = '먼저 퇴적물을 부어요'; else if (S.cem >= 1) S.msg = '이미 굳었어요'; else { S.pouring = 2.8; S.msg = '광물 성분이 녹은 물이 틈으로 스며들어요'; } return; }
      if (S.cem > 0) { S.msg = '이미 굳었어요. [꺼내 보기]를 누르거나 [처음으로]'; return; }
      if (d === 'shell') { if (!S.layers.length) S.msg = '먼저 퇴적물을 한 층 부어요'; else if (S.shells.length >= 3) S.msg = '조개 껍데기는 3개까지예요'; else { S.shells.push({ lv: S.layers.length, x: cl(S.dx, TK.x + 60, TK.x + TK.w - 60), tilt: (hs(S.shells.length * 7 + 2) - .5) * .7 }); S.msg = '조개 껍데기가 놓였어요. 위에 퇴적물을 더 덮어 봐요'; } return; }
      if (S.layers.length >= 4) { S.msg = '통이 찼어요. 이제 손잡이를 위로 끌어 눌러요'; return; }
      S.layers.push({ type: d, a: 0, seed: S.layers.length * 3 + d.length }); S.over = 0; S.msg = S.layers.length < 2 ? TNAME[d] + '을 부었어요. 다른 퇴적물도 부어 봐요' : '손잡이를 위로 끌어 위에 퇴적물을 더 쌓아 봐요';
    }
    function takeOut() {
      if (S.out) return;
      if (!S.layers.length) { S.msg = '먼저 퇴적물을 부어요'; return; }
      var ok = S.cem >= 1;
      S.out = { ok: ok, firm: ok && S.comp >= .6, layers: S.layers.length }; S.outT = 0;
      var names = S.layers.map(function (L) { return TNAME[L.type]; }).join('→');
      if (S.out.firm && S.layers.length >= 2) made++;
      logs.push('<b>' + names + '</b>' + (S.shells.length ? ' + 조개' : '') + ' · 누름 ' + (S.comp >= .6 ? '○' : '×') + ' · 붙임 ' + (ok ? '○' : '×') + ' → ' + (ok ? (S.out.firm ? '<b style="color:#7cf29a">치밀한 암석</b>' : '틈 많은 암석') : '<b style="color:#ffb4a8">흩어짐</b>'));
      S.msg = ok ? (S.out.firm ? (S.layers.length > 1 ? '줄무늬가 있는 단단한 암석이 됐어요' : '단단한 암석이 됐어요. 여러 층으로도 만들어 봐요') : '붙었지만 틈이 많아요. 더 눌러서도 만들어 봐요') : '알갱이가 서로 붙지 않아 흩어졌어요. [처음으로] 누르고 다시!';
    }
    function scoop(c, type, x, y) {
      var g = c.createLinearGradient(x - 58, 0, x + 58, 0); g.addColorStop(0, '#7b5a3a'); g.addColorStop(.35, '#c69a68'); g.addColorStop(1, '#5e4228');
      if (type === 'shell') { c.fillStyle = 'rgba(255,255,255,.08)'; rr(c, x - 60, y - 52, 120, 104, 18); c.fill(); shell(c, x, y - 6, 36, -.15); txt(c, '조개', x, y + 46, '#fff', 23, 'center', 800); return; }
      c.save(); c.beginPath(); c.ellipse(x, y - 8, 56, 18, 0, 0, TAU); c.clip(); c.drawImage(texture(type, 112, 40, 2, type === 'gravel' ? .7 : 1), x - 56, y - 28, 112, 40); c.restore();
      c.save(); c.beginPath(); c.moveTo(x - 50, y - 12); c.quadraticCurveTo(x, y - 46, x + 50, y - 12); c.closePath(); c.clip(); c.drawImage(texture(type, 112, 40, 3, type === 'gravel' ? .7 : 1), x - 56, y - 46, 112, 40); c.restore();
      c.fillStyle = g; c.beginPath(); c.moveTo(x - 57, y - 9); c.quadraticCurveTo(x, y + 20, x + 57, y - 9); c.quadraticCurveTo(x + 40, y + 34, x, y + 36); c.quadraticCurveTo(x - 40, y + 34, x - 57, y - 9); c.fill();
      txt(c, TNAME[type], x, y + 62, '#fff', 25, 'center', 800);
    }
    function jug(c, x, y, tip) {
      c.save(); c.translate(x, y); c.rotate(tip ? -.8 : 0);
      c.strokeStyle = '#bcd6ea'; c.lineWidth = 9; c.beginPath(); c.arc(42, -4, 24, -1.3, 1.3); c.stroke();
      c.fillStyle = 'rgba(200,225,245,.25)'; rr(c, -44, -48, 88, 100, 14); c.fill();
      c.fillStyle = 'rgba(214,224,190,.85)'; rr(c, -40, -18, 80, 66, 10); c.fill();
      for (var i = 0; i < 16; i++) dot(c, -34 + hs(i * 3) * 68, -12 + hs(i * 5) * 54, 2.6, 'rgba(255,250,230,.95)');
      c.strokeStyle = '#eaf4ff'; c.lineWidth = 3.5; rr(c, -44, -48, 88, 100, 14); c.stroke();
      c.restore();
    }
    function tankLayers(c, x, w, bot, th, list, cem, shells) {
      list.forEach(function (L, i) {
        var y1 = bot - i * th, y0 = y1 - th * (L.a == null ? 1 : L.a);
        band(c, x, w, y0, y1, L.type, L.seed, { ti: i + 8, bi: i + 7, amp: 3.5, tint: cem > 0 ? 'rgba(232,218,180,' + (.2 * cem) + ')' : null });
      });
      (shells || []).forEach(function (s) { var yy = bot - s.lv * th; shell(c, s.x, yy - 2, 24, s.tilt); });
    }
    function draw(c) {
      var bg = c.createLinearGradient(0, 0, 0, 760); bg.addColorStop(0, '#22344c'); bg.addColorStop(1, '#0a111b'); c.fillStyle = bg; c.fillRect(0, 0, 1120, 760);
      TRAY.forEach(function (tr) { c.fillStyle = 'rgba(255,255,255,.07)'; rr(c, tr[1] - 63, 24, 126, 140, 18); c.fill(); if (S.drag !== tr[0]) scoop(c, tr[0], tr[1], tr[0] === 'shell' ? TY : TY - 2); });
      /* 통 */
      c.fillStyle = 'rgba(120,190,230,.14)'; c.fillRect(TK.x, 196, TK.w, TK.bot - 196);
      var th = thick();
      tankLayers(c, TK.x, TK.w, TK.bot, th, S.layers, S.cem, S.shells);
      /* 위에 더 쌓인 퇴적물 */
      if (S.layers.length) {
        var ty = topY(), oh = S.over * 150;
        if (oh > 2) { c.save(); c.globalAlpha = .9; band(c, TK.x, TK.w, ty - oh, ty, 'sand', 4, { bi: S.layers.length + 7, amp: 3.5, tint: 'rgba(60,40,24,.45)' }); c.restore(); if (oh > 40) pill(c, '위에 더 쌓인 퇴적물 (무게)', TK.x + TK.w / 2, ty - oh / 2 + 9, '#ffe9cf', 23); for (var a = 0; a < 3; a++) { var ax = TK.x + 90 + a * 160; c.strokeStyle = '#ffd60a'; c.fillStyle = '#ffd60a'; c.lineWidth = 6; c.beginPath(); c.moveTo(ax, ty - 18); c.lineTo(ax, ty + 4); c.stroke(); c.beginPath(); c.moveTo(ax - 9, ty + 1); c.lineTo(ax, ty + 15); c.lineTo(ax + 9, ty + 1); c.closePath(); c.fill(); } }
        if (S.cem === 0 && !S.out) { var h = handle(); c.fillStyle = S.drag === 'load' ? '#ffd60a' : 'rgba(255,214,10,.92)'; rr(c, h.x - 142, h.y - 27, 284, 54, 27); c.fill(); txt(c, '▲ 끌어 올려 더 쌓기', h.x, h.y + 10, '#1b1404', 25, 'center', 900); }
      }
      c.strokeStyle = '#bfe0f5'; c.lineWidth = 7; c.beginPath(); c.moveTo(TK.x - 4, 196); c.lineTo(TK.x - 4, TK.bot + 4); c.lineTo(TK.x + TK.w + 4, TK.bot + 4); c.lineTo(TK.x + TK.w + 4, 196); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 5; c.beginPath(); c.moveTo(TK.x + 14, 210); c.lineTo(TK.x + 14, TK.bot - 14); c.stroke();
      /* 광물 성분이 녹은 물 */
      c.fillStyle = 'rgba(255,255,255,.07)'; rr(c, 606, 24, 196, 168, 18); c.fill();
      if (S.drag !== 'jug' && !S.pouring) jug(c, JUG[0] - 6, JUG[1] - 12, false);
      txt(c, '광물 성분이 녹은 물', JUG[0], 178, '#fff', 20, 'center', 800);
      if (S.pouring > 0) { jug(c, TK.x + TK.w - 60, 216, true); for (var i = 0; i < 26; i++) { var u = (S.t * 1.3 + i / 26) % 1; dot(c, TK.x + TK.w - 110 - u * 60 + (hs(i) - .5) * 26, 230 + u * (Math.max(20, topY() - 230)), 5, 'rgba(232,238,205,.95)'); } for (i = 0; i < 60; i++) { var v = (S.t * .5 + hs(i * 3)) % 1; dot(c, TK.x + 20 + hs(i * 5) * (TK.w - 40), topY() + v * (TK.bot - topY() - 8), 2.6, 'rgba(255,250,226,.9)'); } }
      /* 오른쪽: 크게 보기 / 꺼낸 암석 */
      var cx = 886, cy = 446, R = 186;
      if (!S.out) {
        pill(c, '맨 아래층을 크게 보면', cx, 232, '#dfe8f2', 24);
        if (S.layers.length) { grains(c, cx, cy, R, S.layers[0].type, S.comp, S.cem, S.t); ring(c, cx, cy, R); pill(c, TNAME[S.layers[0].type] + ' · ' + (S.cem > 0 ? '틈이 채워지는 중' + (S.cem >= 1 ? ' → 붙음' : '') : S.comp > .05 ? '틈이 줄어요' : '틈에 물이 있어요'), cx, 660 - 8, '#fff', 23); }
        else { c.fillStyle = '#0d1520'; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.fill(); ring(c, cx, cy, R); txt(c, '?', cx, cy + 34, '#5d6b7a', 100, 'center', 900); }
      } else {
        var e = S.outT, oy = lerp(40, 0, e); c.globalAlpha = e;
        pill(c, '통에서 꺼냈어요', cx, 222, '#ffd60a', 26);
        if (S.out.ok) core(c, cx, 440 + oy, S.layers, S.shells, S.out.firm);
        else { for (i = 0; i < 170; i++) { var g = S.layers[i % S.layers.length].type, sx = cx + (hs(i * 3) - .5) * 360, hgt = (1 - Math.pow(Math.abs(sx - cx) / 190, 2)) * 150 * hs(i * 5), sy = 610 - hgt; if (g === 'gravel') pebble(c, sx, sy, 7 + 8 * hs(i), i); else if (g === 'sand') sandGrain(c, sx, sy, 6, i); else dot(c, sx, sy, 4, '#8a7566'); } pill(c, '알갱이가 흩어졌어요', cx, 660 - 8, '#ffb4a8', 25); }
        c.globalAlpha = 1;
      }
      rr(c, BTN.x, BTN.y, BTN.w, BTN.h, 18); c.fillStyle = S.out ? '#1c2733' : '#0a84ff'; c.fill(); c.strokeStyle = '#9fd3ff'; c.lineWidth = 2.5; c.stroke(); txt(c, '꺼내 보기', BTN.x + BTN.w / 2, BTN.y + 47, '#fff', 30, 'center', 900);
      /* 끌고 있는 것 */
      if (S.drag && S.drag !== 'load') { if (S.drag === 'jug') jug(c, S.dx, S.dy, false); else scoop(c, S.drag, S.dx, S.dy); }
      pill(c, S.msg, 395, 744, '#ffe9a8', 19);
    }
    /* 꺼낸 암석 기둥: 층 · 조개 흔적 */
    function core(c, cx, cy, layers, shells, firm) {
      var w = 300, th = 340 / Math.max(3, layers.length), H = th * layers.length, x = cx - w / 2, bot = cy + H / 2 - 4;
      c.save(); c.fillStyle = 'rgba(0,0,0,.45)'; c.beginPath(); c.ellipse(cx, bot + 12, w * .62, 22, 0, 0, TAU); c.fill();
      c.beginPath(); var i; c.moveTo(x, bot - H + 6); for (i = 0; i <= 10; i++) c.lineTo(x + w * i / 10, bot - H + (hs(i * 3 + 1) - .5) * 14); for (i = 0; i <= 8; i++) c.lineTo(x + w + (hs(i * 5) - .5) * 10, bot - H + H * i / 8); for (i = 10; i >= 0; i--) c.lineTo(x + w * i / 10, bot + (hs(i * 7) - .5) * 8); for (i = 8; i >= 0; i--) c.lineTo(x + (hs(i * 11) - .5) * 10, bot - H + H * i / 8); c.closePath(); c.clip();
      tankLayers(c, x - 8, w + 16, bot, th, layers.map(function (L) { return { type: L.type, seed: L.seed }; }), firm ? 1 : .6, shells.map(function (s) { return { lv: s.lv, tilt: s.tilt, x: cx - w / 2 + (s.x - TK.x) / TK.w * w }; }));
      var g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, 'rgba(255,255,255,.2)'); g.addColorStop(.3, 'rgba(255,255,255,0)'); g.addColorStop(.7, 'rgba(0,0,0,.08)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); c.fillStyle = g; c.fillRect(x - 12, bot - H - 16, w + 24, H + 30);
      if (!firm) for (i = 0; i < 46; i++) dot(c, x + hs(i * 3) * w, bot - hs(i * 5) * H, 3 + 4 * hs(i), 'rgba(16,10,6,.75)');
      c.restore();
      if (layers.length > 1) pill(c, '줄무늬가 생겼어요', cx, 660 - 8, '#7cf29a', 25); else pill(c, firm ? '단단한 암석' : '틈이 많은 암석', cx, 660 - 8, '#7cf29a', 25);
    }
    reset();
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); made = 0; }, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: made }; }, _: function () { return S; } };
  }

  /* =========================================================
     실험 3 · 퇴적암 나누기
     ========================================================= */
  function createKind() {
    var S, logs = [], seen = {};
    var ROCKS = [['A', 'sandstone', 5], ['B', 'limestone', 7], ['C', 'cong', 2], ['D', 'mudstone', 4], ['E', 'redsand', 9]];
    var BINS = [{ k: 'cong', t: '자갈이 섞여 있음', s: '눈에 띄게 큰 알갱이' }, { k: 'sandstone', t: '주로 모래', s: '작은 낱알이 보임' }, { k: 'mudstone', t: '주로 진흙', s: '낱알이 거의 안 보임' }, { k: 'limestone', t: '석회질 물질', s: '크기로 나누지 않음' }];
    var LENS0 = [66, 418], DROP0 = [1052, 402], GOG = { x: 420, y: 388, w: 280, h: 72 };
    function home(i) { return [112 + i * 224, 248]; }
    function binBox(i) { return { x: 8 + i * 278, y: 506, w: 270, h: 244 }; }
    function reset() { S = { rocks: ROCKS.map(function (r, i) { var h = home(i); return { id: r[0], type: r[1], seed: r[2], x: h[0], y: h[1], bin: -1, fizz: null }; }), drag: null, lx: LENS0[0], ly: LENS0[1], dx: DROP0[0], dy: DROP0[1], gog: false, t: 0, msg: '돋보기를 암석 위로 끌어 알갱이를 살펴봐요', ox: 0, oy: 0 }; }
    function done() { return S.rocks.filter(function (r) { return r.bin >= 0; }).length; }
    function step(dt) { S.t += dt; S.rocks.forEach(function (r) { if (r.fizz != null) r.fizz += dt; }); }
    function down(x, y) {
      if (inB(GOG, x, y)) { S.gog = !S.gog; S.msg = S.gog ? '착용했어요. 스포이트를 암석 위로 끌어 놓아요' : '보안경과 장갑을 벗었어요'; return true; }
      if (Math.hypot(x - S.lx, y - S.ly) < 62) { S.drag = 'lens'; return true; }
      if (Math.abs(x - S.dx) < 60 && Math.abs(y - S.dy) < 80) { S.drag = 'drop'; return true; }
      for (var i = 0; i < S.rocks.length; i++) { var r = S.rocks[i]; if (r.bin < 0 && Math.hypot(x - r.x, y - r.y) < 96) { S.drag = i; S.ox = x - r.x; S.oy = y - r.y; return true; } }
      return false;
    }
    function move(x, y) {
      if (S.drag === null) return;
      if (S.drag === 'lens') { S.lx = cl(x, 30, 1090); S.ly = cl(y, 60, 720); }
      else if (S.drag === 'drop') { S.dx = cl(x, 30, 1090); S.dy = cl(y, 60, 720); }
      else { var r = S.rocks[S.drag]; r.x = x - S.ox; r.y = y - S.oy; }
    }
    function under(x, y) { for (var i = 0; i < S.rocks.length; i++) { var r = S.rocks[i]; if (r.bin < 0 && Math.hypot(x - r.x, y - r.y) < 96) return r; } return null; }
    function up() {
      var d = S.drag; S.drag = null;
      if (d === 'drop') {
        var r = under(S.dx, S.dy + 66);
        if (r) {
          if (!S.gog) S.msg = '먼저 [보안경·장갑]을 눌러 착용해요';
          else { r.fizz = 0; var yes = r.type === 'limestone'; S.msg = r.id + ': ' + (yes ? '거품(이산화 탄소)이 생겨요!' : '거품이 생기지 않아요'); if (!seen[r.id]) { seen[r.id] = 1; logs.push('<b>' + r.id + '</b> 묽은 염산 → ' + (yes ? '<b style="color:#7cf29a">거품 생김</b>' : '거품 없음')); } }
        }
        S.dx = DROP0[0]; S.dy = DROP0[1]; return;
      }
      if (d === 'lens') { S.lx = LENS0[0]; S.ly = LENS0[1]; return; }
      if (d === null) return;
      var q = S.rocks[d], h = home(d);
      for (var i = 0; i < 4; i++) if (inB(binBox(i), q.x, q.y)) {
        var want = q.type === 'redsand' ? 'sandstone' : q.type;
        if (BINS[i].k === want) { q.bin = i; var b = binBox(i), nth = S.rocks.filter(function (z) { return z.bin === i; }).length; q.x = b.x + (want === 'sandstone' ? (nth === 1 ? 72 : 198) : b.w / 2); q.y = b.y + 114; q.fizz = null;
          S.msg = '맞아요! ' + q.id + '는 ' + NAME[q.type] + '이에요' + (done() === 5 ? ' · 모두 나눴어요!' : '');
          logs.push('<b>' + q.id + '</b> → ' + BINS[i].t + ' · <b style="color:#ffd60a">' + NAME[q.type] + '</b>'); }
        else { S.msg = want === 'limestone' || BINS[i].k === 'limestone' ? '묽은 염산을 떨어뜨려 거품이 나는지 확인해 봐요' : '돋보기로 알갱이 크기를 다시 봐요. 색은 기준이 아니에요'; q.x = h[0]; q.y = h[1]; }
        return;
      }
      q.x = h[0]; q.y = h[1];
    }
    function dropper(c, x, y) {
      c.fillStyle = '#e8454f'; rr(c, x - 17, y - 70, 34, 38, 14); c.fill();
      c.fillStyle = 'rgba(220,240,255,.35)'; rr(c, x - 12, y - 34, 24, 66, 6); c.fill(); c.fillStyle = 'rgba(190,225,255,.85)'; c.fillRect(x - 9, y - 8, 18, 38);
      c.strokeStyle = '#eaf4ff'; c.lineWidth = 3; rr(c, x - 12, y - 34, 24, 66, 6); c.stroke(); c.beginPath(); c.moveTo(x - 9, y + 32); c.lineTo(x - 3, y + 58); c.lineTo(x + 3, y + 58); c.lineTo(x + 9, y + 32); c.stroke();
      dot(c, x, y + 66, 4.5, '#cfe8ff');
    }
    function draw(c) {
      var bg = c.createLinearGradient(0, 0, 0, 760); bg.addColorStop(0, '#24374f'); bg.addColorStop(1, '#0b121c'); c.fillStyle = bg; c.fillRect(0, 0, 1120, 760);
      CRA.table(c, 0, 290, 1120, 70); c.fillStyle = 'rgba(255,230,190,.3)'; c.fillRect(0, 290, 1120, 3); c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(0, 352, 1120, 8);
      BINS.forEach(function (B, i) { var b = binBox(i); c.fillStyle = 'rgba(255,255,255,.07)'; rr(c, b.x, b.y, b.w, b.h, 18); c.fill(); c.strokeStyle = '#7f93aa'; c.lineWidth = 3; c.setLineDash([11, 9]); rr(c, b.x, b.y, b.w, b.h, 18); c.stroke(); c.setLineDash([]); txt(c, B.t, b.x + b.w / 2, b.y + 36, '#fff', 25, 'center', 900); txt(c, B.s, b.x + b.w / 2, b.y + 232, '#9fb4c8', 19, 'center'); });
      S.rocks.forEach(function (r, i) {
        var small = r.bin >= 0, rad = small ? (r.type === 'sandstone' || r.type === 'redsand' ? 54 : 70) : 88;
        rock(c, r.x, r.y, rad, r.type, { seed: r.seed, shadow: S.drag !== i });
        if (small) { pill(c, r.id + ' ' + NAME[r.type], r.x, r.y + 80, '#ffd60a', 21); }
        else { c.fillStyle = 'rgba(8,12,18,.92)'; c.beginPath(); c.arc(r.x - rad * .9, r.y - rad * .72, 24, 0, TAU); c.fill(); txt(c, r.id, r.x - rad * .9, r.y - rad * .72 + 10, '#fff', 28, 'center', 900); }
        if (r.fizz != null && r.fizz < 6) {
          if (r.type === 'limestone') { for (var k = 0; k < 26; k++) { var u = (r.fizz * 1.1 + hs(k * 3)) % 1, bx = r.x + (hs(k * 5) - .5) * 80, by = r.y - 30 + (hs(k * 7) - .5) * 24 - u * 34; c.strokeStyle = 'rgba(245,252,255,' + (1 - u * .8) + ')'; c.fillStyle = 'rgba(220,240,255,.35)'; c.lineWidth = 2.2; c.beginPath(); c.arc(bx, by, 3 + 8 * hs(k) * (1 - u * .5), 0, TAU); c.fill(); c.stroke(); } }
          else { c.fillStyle = 'rgba(190,225,255,.45)'; c.beginPath(); c.ellipse(r.x, r.y - 34, 30, 9, 0, 0, TAU); c.fill(); dot(c, r.x - 8, r.y - 37, 3, 'rgba(255,255,255,.8)'); }
        }
      });
      /* 보안경·장갑 */
      rr(c, GOG.x, GOG.y, GOG.w, GOG.h, 16); c.fillStyle = S.gog ? '#1f6f45' : '#1c2733'; c.fill(); c.strokeStyle = S.gog ? '#7cf29a' : '#4a5a6c'; c.lineWidth = 3; c.stroke(); txt(c, (S.gog ? '✓ ' : '') + '보안경·장갑', GOG.x + GOG.w / 2, GOG.y + 46, '#fff', 28, 'center', 900);
      pill(c, done() + ' / 5 나눔', 560, 494, '#dfe8f2', 21);
      /* 돋보기 */
      if (S.drag === 'lens') {
        var tgt = under(S.lx, S.ly);
        if (tgt) { var vx = S.lx < 560 ? S.lx + 270 : S.lx - 270, vy = 268; c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(S.lx, S.ly); c.lineTo(vx, vy); c.stroke(); lens(c, vx, vy, 156, tgt.type, { seed: tgt.seed }); ring(c, vx, vy, 156); pill(c, tgt.id + '를 크게 본 모습', vx, vy + 192, '#fff', 23); }
        ring(c, S.lx, S.ly, 52, true); c.fillStyle = 'rgba(190,225,255,.14)'; c.beginPath(); c.arc(S.lx, S.ly, 50, 0, TAU); c.fill();
      } else { ring(c, S.lx, S.ly, 40, true); txt(c, '돋보기', S.lx + 8, S.ly + 80, '#fff', 21, 'center', 800); }
      dropper(c, S.dx, S.dy); if (S.drag !== 'drop') txt(c, '묽은 염산', DROP0[0] - 8, DROP0[1] + 94, '#fff', 21, 'center', 800);
      pill(c, S.msg, 560, 62, '#ffe9a8', 25);
    }
    reset();
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); seen = {}; }, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: done() }; }, _: function () { return S; } };
  }

  return { createFlow: createFlow, createMake: createMake, createKind: createKind, texture: texture, band: band, rock: rock, lens: lens, ring: ring, shell: shell, pebble: pebble, sandGrain: sandGrain, grainDraw: grainDraw, grains: grains, profile: profile, floorY: floorY, SEA: SEA, MOUTH: MOUTH, NAME: NAME };
})();
window.CR4 = CR4;
