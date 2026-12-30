// 첫 화면(표지) 공통 파일 · 각 수업 화면이 <script> 로 바로 부른다 (tools/cover_tags.py)
// 늦게 부르면 예전 모양이 잠깐 비치므로 live-tv.js 안에서 import 하지 않는다.
// 1) 「생각 열기」 질문 상자를 아래 버튼·저작권 줄과 겹치지 않는 자리에 둔다 (모든 단원).
// 2) 힘·기체 단원의 첫 화면에 전체 화면 배경 모션그래픽을 그린다 (코드로 새로 그림 · 답이나 단서는 그리지 않음).
(function () {
  'use strict';
  var L = window.LESSON;
  var sc = L && L.scenes && L.scenes[0];
  if (!sc || !/^sc-cover/.test(sc.id)) return;
  sc.classList.add('cvr');
  var css = document.createElement('style');
  css.textContent =
    '.cvr>.card:not(#cvExp){top:760px!important;padding:22px 48px!important;background:rgba(18,18,20,.84)!important;backdrop-filter:blur(6px)}' +
    '.cvr>.card:not(#cvExp) .big{font-size:44px!important;line-height:1.3!important;margin-top:6px!important;word-break:keep-all}' +
    '.cvr.cvr-art>.abs:not(.card):not(canvas){text-shadow:0 4px 24px rgba(0,0,0,.85)}' +
    '.cvr.cvr-art>#cvSvg{display:none}' +
    '.cvr.cvr-art>.abs:not(.card) .mute{color:#d2d9e4!important}';
  document.head.appendChild(css);

  var meta = document.querySelector('meta[name="lesson"]'), lid = meta ? meta.content : '';

  /* ---------- 그림 도구 ---------- */
  var TAU = Math.PI * 2;
  function cl(u) { return Math.max(0, Math.min(1, u)); }
  function sm(u) { u = cl(u); return u * u * (3 - 2 * u); }
  function hash(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function grad(c, x1, y1, x2, y2, stops) { var g = c.createLinearGradient(x1, y1, x2, y2); stops.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }
  function rad(c, x, y, r0, r1, stops) { var g = c.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }
  function dot(c, x, y, r, f) { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function oval(c, x, y, rx, ry, f, rot) { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, TAU); c.fill(); }
  function box(c, x, y, w, h, r, f) { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }
  function line(c, x1, y1, x2, y2, col, lw) { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
  function path(c, d, f, s, lw) { var p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 3; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(p); } }
  function sky(c, top, bottom) { c.fillStyle = grad(c, 0, 0, 0, 1080, [[0, top], [1, bottom]]); c.fillRect(0, 0, 1920, 1080); }
  function motes(c, t, n, col, vy, r) { for (var i = 0; i < n; i++) { var x = hash(i) * 1920 + 24 * Math.sin(t * .5 + i), y = ((hash(i + 99) * 1080 + t * vy * (0.5 + hash(i + 7))) % 1080 + 1080) % 1080; dot(c, x, y, (r || 2) * (.5 + hash(i + 3)), col); } }
  function glow(c, x, y, r, col) { c.fillStyle = rad(c, x, y, 0, r, [[0, col], [1, 'rgba(0,0,0,0)']]); c.fillRect(x - r, y - r, r * 2, r * 2); }
  function cloud(c, x, y, s, col) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, 90 * s, 28 * s, 0, 0, TAU); c.ellipse(x - 30 * s, y - 18 * s, 44 * s, 32 * s, 0, 0, TAU); c.ellipse(x + 28 * s, y - 14 * s, 38 * s, 26 * s, 0, 0, TAU); c.fill(); }

  var A = {};

  /* ===================== 힘 ===================== */
  /* 1차시: 활동 그림은 그대로 두고 뒤 배경만 */
  A['force-1'] = function (c, t) {
    sky(c, '#070b16', '#121a2a');
    glow(c, 1450, 500, 620, 'rgba(70,120,200,.22)');
    c.strokeStyle = 'rgba(150,180,230,.09)'; c.lineWidth = 2;
    for (var i = -12; i <= 12; i++) { c.beginPath(); c.moveTo(960 + i * 70, 800); c.lineTo(960 + i * 220, 1080); c.stroke(); }
    [800, 830, 874, 940, 1040].forEach(function (y) { line(c, 0, y, 1920, y, 'rgba(150,180,230,.09)', 2); });
    motes(c, t, 90, 'rgba(180,205,255,.45)', -9, 2);
  };

  /* 2차시: 팽팽한 줄다리기 줄 (두 팀은 화면 밖) */
  A['force-2'] = function (c, t) {
    sky(c, '#14233f', '#43506a');
    for (var i = 0; i < 4; i++) cloud(c, (hash(i) * 2200 + t * 12) % 2200 - 140, 110 + i * 62, .8 + hash(i + 5), 'rgba(255,255,255,.09)');
    glow(c, 1450, 330, 380, 'rgba(255,205,130,.28)');
    for (var f = 0; f < 22; f++) { var fx = 40 + f * 90, fy = 345 + 34 * Math.sin(f / 21 * Math.PI) + 4 * Math.sin(t * 2 + f); if (fx < 900) continue; path(c, 'M' + (fx - 24) + ' ' + fy + 'L' + (fx + 24) + ' ' + fy + 'L' + fx + ' ' + (fy + 52 + 5 * Math.sin(t * 3 + f)) + 'Z', ['#ff6b5e', '#ffd60a', '#4da3ff'][f % 3]); }
    c.fillStyle = grad(c, 0, 640, 0, 1080, [[0, '#a8764a'], [1, '#5c3c22']]); c.fillRect(0, 650, 1920, 430);
    for (var k = 0; k < 260; k++) dot(c, hash(k) * 1920, 662 + hash(k + 31) * 400, 2 + hash(k + 2) * 3, 'rgba(255,230,190,.18)');
    line(c, 1300, 652, 1272, 760, 'rgba(255,255,255,.85)', 12);
    var jit = Math.sin(t * 17) * 1.6, y = 560;
    oval(c, 960, 700, 1000, 14, 'rgba(0,0,0,.18)');
    c.save(); c.beginPath(); c.rect(0, y - 20 + jit, 1920, 40); c.clip();
    c.fillStyle = '#c99a5b'; c.fillRect(0, y - 20 + jit, 1920, 40);
    for (var s = -40; s < 1960; s += 26) line(c, s, y + 22 + jit, s + 30, y - 22 + jit, '#8f6534', 7);
    line(c, 0, y - 13 + jit, 1920, y - 13 + jit, 'rgba(255,240,210,.45)', 5);
    c.restore();
    box(c, 1282, y - 26 + jit, 36, 52, 8, '#e5382f');
    path(c, 'M1290 ' + (y + 24) + 'q' + (-14 + 6 * Math.sin(t * 2.4)) + ' 40 -6 82l20 -12l16 14q-8 -50 -2 -84Z', '#e5382f');
    for (var d = 0; d < 26; d++) { var side = d % 2 ? 1 : -1, u = (t * .35 + hash(d)) % 1; dot(c, (side < 0 ? 860 : 1760) + side * u * 90 + hash(d + 4) * 40, 668 - u * 42 + hash(d + 8) * 24, 8 + u * 16, 'rgba(230,190,140,' + (.28 * (1 - u)) + ')'); }
  };

  /* 3차시: 지구 위쪽과 반대편의 사과나무 */
  function tree(c, t) { /* (0,0)=땅, 위쪽(-y)이 하늘. 줄기·가지·잎 뭉치·사과 */
    var sw = 1.4 * Math.sin(t * 1.3), i;
    path(c, 'M-15 3C-7 -2 -6 -26 -6 -46C-7 -60 -20 -72 -34 -84L-29 -89C-17 -80 -8 -74 -3 -68C-4 -84 -6 -98 -10 -112L-3 -114C1 -100 3 -86 4 -72C10 -82 20 -90 34 -98L38 -92C24 -82 10 -68 8 -52C7 -30 8 -6 16 3Z', '#6b4526');
    line(c, -1, -4, 0, -48, 'rgba(0,0,0,.22)', 2); line(c, 5, -2, 5, -34, 'rgba(255,255,255,.12)', 2);
    var clumps = [[-38, -96, 30], [36, -104, 31], [0, -132, 36], [-22, -122, 30], [22, -126, 30], [-8, -100, 30], [14, -96, 26]];
    clumps.forEach(function (b) { dot(c, b[0] + sw, b[1], b[2], '#1f6b38'); });
    for (i = 0; i < 260; i++) {
      var b = clumps[i % clumps.length], a = hash(i) * TAU, r = Math.sqrt(hash(i + 7)) * b[2] * 1.04;
      var lx = b[0] + Math.cos(a) * r + sw, ly = b[1] + Math.sin(a) * r, up = (b[1] - ly) / b[2];
      c.save(); c.translate(lx, ly); c.rotate(hash(i + 3) * TAU);
      c.fillStyle = up > .35 ? '#63bd63' : up > -.2 ? '#3f9e4d' : '#2a7f40';
      c.beginPath(); c.ellipse(0, 0, 7.5, 4, 0, 0, TAU); c.fill(); c.restore();
    }
    [[-40, -90], [30, -92], [-12, -118], [18, -138], [46, -112], [-30, -130]].forEach(function (p) {
      var x = p[0] + sw, y = p[1];
      line(c, x, y - 12, x + 2, y - 6, '#4a3015', 2);
      c.save(); c.translate(x, y); c.scale(.95, .95);
      path(c, 'M0 -6C3 -10 10 -9 10 -1C10 6 6 11 3 10C1 9 -1 9 -3 10C-6 11 -10 6 -10 -1C-10 -9 -3 -10 0 -6Z', rad(c, -3, -3, 1, 13, [[0, '#ff8a7a'], [.5, '#e53325'], [1, '#9c160f']]));
      path(c, 'M1.5 -9q5 -5 10 -2q-4 6 -10 2Z', '#8fd06a'); c.restore();
    });
  }
  var EARTH = new Image(); EARTH.src = new URL('assets/img/earth-globe.png', (document.currentScript || {}).src || location.href).href;
  A['force-3'] = function (c, t) {
    sky(c, '#03050d', '#0b1226');
    for (var i = 0; i < 220; i++) dot(c, hash(i) * 1920, hash(i + 50) * 1080, .6 + hash(i + 3) * 1.8, 'rgba(255,255,255,' + (.35 + .35 * Math.sin(t * (1 + hash(i)) + i)) + ')');
    var x = 1420, y = 392, R = 170;
    glow(c, x, y, R * 1.6, 'rgba(80,160,255,.4)');
    if (EARTH.complete && EARTH.naturalWidth) c.drawImage(EARTH, x - R * 1.01, y - R * 1.01, R * 2.02, R * 2.02);   /* 5쪽과 같은 지구 그림 */
    else dot(c, x, y, R, '#1f6fb2');
    c.save(); c.translate(x, y - R); tree(c, t); c.restore();
    c.save(); c.translate(x, y + R); c.scale(1, -1); tree(c, t); c.restore();
  };

  /* 4차시: 트램펄린에서 튀는 공 */
  A['force-4'] = function (c, t) {
    sky(c, '#1b3a6b', '#7aa6d8');
    for (var i = 0; i < 5; i++) cloud(c, (hash(i) * 2200 + t * 16) % 2200 - 140, 90 + i * 70, .9, 'rgba(255,255,255,.2)');
    c.fillStyle = grad(c, 0, 690, 0, 1080, [[0, '#4c9a56'], [1, '#235a30']]); c.fillRect(0, 700, 1920, 380);
    var Ta = 1.35, Tc = .34, P = Ta + Tc, u = t % P, H = 330, R = 52, top = 590, sag = 0, by;
    if (u < Ta) { var s = u / Ta; by = top - R - H * 4 * s * (1 - s); }
    else { sag = 56 * Math.sin((u - Ta) / Tc * Math.PI); by = top - R + sag; }
    var x1 = 1110, x2 = 1730, cx = 1420;
    oval(c, cx, 720, 340, 24, 'rgba(0,0,0,.28)');
    [x1 + 30, x1 + 190, x2 - 190, x2 - 30].forEach(function (x) { line(c, x, top + 8, x + (x < cx ? -22 : 22), 718, '#aeb7c2', 14); });
    for (var k = 0; k <= 14; k++) { var xx = x1 + 20 + k * (x2 - x1 - 40) / 14, d = sag * Math.max(0, 1 - Math.abs(xx - cx) / 290); line(c, xx, top + d, xx + (xx < cx ? -10 : 10), top + 16, '#dfe6ee', 4); }
    c.strokeStyle = '#151a22'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1 + 18, top + 4); c.quadraticCurveTo(cx - 120, top + 4 + sag * .55, cx, top + 4 + sag); c.quadraticCurveTo(cx + 120, top + 4 + sag * .55, x2 - 18, top + 4); c.stroke();
    box(c, x1 - 14, top - 8, 46, 26, 12, '#2f7bff'); box(c, x2 - 32, top - 8, 46, 26, 12, '#2f7bff');
    dot(c, cx, by, R, rad(c, cx - 18, by - 18, 6, R * 1.2, [[0, '#ff9d86'], [1, '#d8362a']]));
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 7; c.beginPath(); c.arc(cx, by, R * .72, 3.5, 4.5); c.stroke();
  };

  /* 5차시: 책장을 한 장씩 겹친 두 책을 양쪽에서 당김 */
  A['force-5'] = function (c, t) {
    sky(c, '#1d1626', '#3a2b3c');
    glow(c, 1420, 420, 520, 'rgba(255,200,130,.22)'); motes(c, t, 60, 'rgba(255,225,180,.35)', -8, 2);
    var j = Math.sin(t * 15) * 1.5, y0 = 400;
    oval(c, 1420, 660, 500, 20, 'rgba(0,0,0,.35)');
    var mid = y0 + 83;
    for (var i = 0; i < 24; i++) {
      var right = i % 2, y = y0 + 6 + i * 6.7 + j, from = mid + (i - 11.5) * 5.6 + j;
      c.strokeStyle = right ? '#dcefff' : '#fff0d4'; c.lineWidth = 4.4; c.lineCap = 'round'; c.beginPath();
      if (!right) { c.moveTo(1168, from); c.bezierCurveTo(1260, from, 1280, y, 1370, y); c.lineTo(1540, y); }
      else { c.moveTo(1672, from); c.bezierCurveTo(1580, from, 1560, y, 1470, y); c.lineTo(1300, y); }
      c.stroke();
    }
    [[1120, '#d9822b', '#a85f16', -1], [1670, '#2f6fd6', '#1d4b99', 1]].forEach(function (b) {
      var edge = b[3] < 0 ? b[0] + 48 : b[0] + 2, dir = -b[3];
      [-1, 1].forEach(function (v) { /* 앞·뒤 표지 */
        c.strokeStyle = b[1]; c.lineWidth = 15; c.lineCap = 'round'; c.beginPath();
        c.moveTo(edge, mid + v * 76 + j); c.bezierCurveTo(edge + dir * 90, mid + v * 76 + j, edge + dir * 110, mid + v * 90 + j, edge + dir * 190, mid + v * 90 + j); c.stroke();
      });
      box(c, b[0], mid - 84 + j, 50, 168, 14, b[1]); box(c, b[0] + 8, mid - 62 + j, 34, 10, 4, b[2]); box(c, b[0] + 8, mid + 52 + j, 34, 10, 4, b[2]);
      var sx = b[3] < 0 ? b[0] : b[0] + 50, ex = sx + b[3] * 200;
      line(c, sx, mid + j, ex, mid + j, '#caa46a', 12);
      for (var k = 0; k < 190; k += 18) line(c, sx + b[3] * k, mid + 5 + j, sx + b[3] * (k + 12), mid - 5 + j, '#8f6a34', 3);
    });
  };

  /* 6차시: 바다에 뜬 큰 배 (잠긴 깊이는 일정, 잔물결만) */
  A['force-6'] = function (c, t) {
    sky(c, '#2b5d9c', '#b9d8ee');
    glow(c, 1760, 130, 220, 'rgba(255,240,190,.8)'); dot(c, 1760, 130, 52, '#fff4c8');
    for (var i = 0; i < 4; i++) cloud(c, (hash(i) * 2200 + t * 10) % 2200 - 140, 110 + i * 55, 1, 'rgba(255,255,255,.55)');
    var water = 610, bob = 3 * Math.sin(t * 1.1);
    c.save(); c.translate(0, bob);
    path(c, 'M930 505L1810 505C1800 590 1760 650 1700 678L1040 678C990 640 950 575 930 505Z', '#27313f');
    path(c, 'M978 585L1778 585C1756 635 1735 662 1700 678L1040 678C1015 655 995 625 978 585Z', '#a5342c');
    line(c, 944, 520, 1806, 520, '#e8edf2', 8);
    box(c, 1500, 390, 220, 115, 8, '#eef2f6'); box(c, 1540, 335, 140, 60, 8, '#dde4eb'); box(c, 1620, 270, 46, 70, 6, '#d6483c'); box(c, 1620, 270, 46, 18, 4, '#222');
    for (var w = 0; w < 6; w++) box(c, 1515 + w * 33, 415, 20, 22, 4, '#2d5f8f');
    for (var r = 0; r < 3; r++) for (var k = 0; k < 6 - r; k++) box(c, 1000 + k * 78 + r * 39, 462 - r * 42, 74, 40, 3, ['#e8a33a', '#3d8f63', '#3a73c2', '#c9503f'][(k + r * 2) % 4]);
    for (var p = 0; p < 12; p++) dot(c, 1030 + p * 38, 550, 8, '#9fc6e8');
    c.restore();
    for (var s = 0; s < 220; s++) { var u = (t * .1 + hash(s)) % 1; dot(c, 1640 + u * 60 + 20 * Math.sin(t + s), 262 - u * 150, 3 + u * 14 * hash(s + 1), 'rgba(240,245,250,' + (.05 * (1 - u)) + ')'); }
    for (var L2 = 0; L2 < 3; L2++) {
      var base = water + L2 * 46; c.fillStyle = ['rgba(33,115,170,.80)', 'rgba(22,92,145,.86)', 'rgba(13,62,105,.95)'][L2]; c.beginPath(); c.moveTo(0, 1080); c.lineTo(0, base);
      for (var x = 0; x <= 1920; x += 24) c.lineTo(x, base + (7 + L2 * 3) * Math.sin(x / (90 + L2 * 30) + t * (1.5 - L2 * .3) + L2 * 2));
      c.lineTo(1920, 1080); c.closePath(); c.fill();
    }
    for (var g = 0; g < 3; g++) { var gx = 900 + (t * 34 + g * 340) % 1100, gy = 190 + g * 48 + 12 * Math.sin(t + g), f = 8 * Math.sin(t * 4 + g * 2); path(c, 'M' + (gx - 26) + ' ' + (gy + f) + 'Q' + (gx - 12) + ' ' + (gy - 12) + ' ' + gx + ' ' + gy + 'Q' + (gx + 12) + ' ' + (gy - 12) + ' ' + (gx + 26) + ' ' + (gy + f), null, '#fff', 5); }
  };

  /* 축구공 */
  function soccer(c, x, y, R, rot) {
    dot(c, x, y, R, rad(c, x - R * .35, y - R * .35, R * .1, R * 1.2, [[0, '#ffffff'], [1, '#c3cad4']]));
    c.save(); c.beginPath(); c.arc(x, y, R, 0, TAU); c.clip(); c.translate(x, y); c.rotate(rot);
    function penta(px, py, r, a) { c.fillStyle = '#1d2128'; c.beginPath(); for (var i = 0; i < 5; i++) { var q = a + i * TAU / 5; c[i ? 'lineTo' : 'moveTo'](px + r * Math.cos(q), py + r * Math.sin(q)); } c.closePath(); c.fill(); }
    penta(0, 0, R * .32, -1.571);
    for (var i = 0; i < 5; i++) { var a = -1.571 + i * TAU / 5; line(c, R * .32 * Math.cos(a), R * .32 * Math.sin(a), R * .66 * Math.cos(a), R * .66 * Math.sin(a), '#6b7380', R * .035); penta(R * .94 * Math.cos(a), R * .94 * Math.sin(a), R * .3, a + Math.PI); }
    c.restore();
  }
  function goal(c, x, y, w, h, sway) {
    c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 2;
    for (var i = 1; i < 12; i++) { c.beginPath(); c.moveTo(x + i * w / 12, y); c.quadraticCurveTo(x + i * w / 12 + sway, y + h / 2, x + i * w / 12, y + h); c.stroke(); }
    for (var k = 1; k < 6; k++) line(c, x, y + k * h / 6, x + w, y + k * h / 6, 'rgba(255,255,255,.22)', 2);
    path(c, 'M' + x + ' ' + (y + h) + 'L' + x + ' ' + y + 'L' + (x + w) + ' ' + y + 'L' + (x + w) + ' ' + (y + h), null, '#f4f6fa', 12);
  }
  /* 7차시: 잔디 위를 굴러가는 공 */
  A['force-7'] = function (c, t) {
    sky(c, '#12274a', '#4a76a8');
    for (var i = 0; i < 4; i++) cloud(c, (hash(i) * 2200 + t * 13) % 2200 - 140, 100 + i * 60, .9, 'rgba(255,255,255,.16)');
    c.fillStyle = grad(c, 0, 540, 0, 1080, [[0, '#3f9a4d'], [1, '#1d5a2d']]); c.fillRect(0, 540, 1920, 540);
    for (var s = 0; s < 8; s++) path(c, 'M' + (s * 300 - 120) + ' 540L' + (s * 300 + 30) + ' 540L' + (s * 380 - 300) + ' 1080L' + (s * 380 - 490) + ' 1080Z', 'rgba(255,255,255,.05)');
    goal(c, 1260, 340, 520, 230, 3 * Math.sin(t * 1.6));
    var x = ((t * 190 + 700) % 2300) - 150, R = 62;
    oval(c, x, 700, R * .95, 13, 'rgba(0,0,0,.3)');
    soccer(c, x, 700 - R, R, x / R);
    for (var g = 0; g < 220; g++) { var gx = hash(g) * 1920, gy = 690 + hash(g + 9) * 80; line(c, gx, gy, gx + 3 * Math.sin(t * 2 + g), gy - 12, 'rgba(150,230,140,.4)', 3); }
  };

  /* 8차시: 밀개 로봇이 힘껏 눌러도 꼼짝 않는 상자 */
  A['force-8'] = function (c, t) {
    sky(c, '#101826', '#26324a');
    glow(c, 1450, 360, 520, 'rgba(120,160,220,.2)'); motes(c, t, 50, 'rgba(200,215,240,.3)', -7, 2);
    c.fillStyle = grad(c, 0, 660, 0, 1080, [[0, '#59616f'], [1, '#2a303b']]); c.fillRect(0, 660, 1920, 420);
    for (var k = 0; k < 12; k++) line(c, k * 180, 660, k * 220 - 240, 1080, 'rgba(255,255,255,.06)', 3);
    var j = Math.sin(t * 23) * 1.8;
    c.save(); c.translate(1450, 662); c.scale(.74, .74); c.translate(-1400, -662);
    oval(c, 1560, 664, 230, 16, 'rgba(0,0,0,.4)');
    box(c, 1400, 350, 320, 312, 14, '#b9844c'); box(c, 1420, 370, 280, 272, 8, '#a06f3c');
    line(c, 1430, 380, 1690, 632, '#c8955c', 30); line(c, 1690, 380, 1430, 632, '#c8955c', 30);
    [[1416, 366], [1704, 366], [1416, 646], [1704, 646]].forEach(function (p) { dot(c, p[0], p[1], 8, '#5a3a1a'); });
    oval(c, 1120, 666, 150, 14, 'rgba(0,0,0,.4)');
    c.save(); c.translate(j, 0);
    box(c, 990, 470, 230, 150, 38, grad(c, 0, 470, 0, 620, [[0, '#ffd45a'], [1, '#e09a14']]));
    box(c, 1030, 405, 140, 78, 28, '#f1f4f8'); box(c, 1048, 422, 108, 42, 18, '#1b2433');
    var blink = (t % 3.2) < .14 ? 2 : 11; box(c, 1090, 443 - blink / 2, 15, blink, 3, '#7ee8ff'); box(c, 1128, 443 - blink / 2, 15, blink, 3, '#7ee8ff');
    line(c, 1100, 405, 1100, 372, '#aeb7c2', 7); dot(c, 1100, 366, 12, (t * 3 % 2) < 1 ? '#ff453a' : '#7a2a26');
    box(c, 1210, 520, 160, 34, 8, '#aeb7c2'); box(c, 1360 - j, 486, 40, 102, 12, '#3b4452');
    c.restore();
    [1040, 1180].forEach(function (x) { dot(c, x, 622, 42, '#1b212b'); dot(c, x, 622, 17, '#8d97a5'); for (var s = 0; s < 4; s++) { var a = s * TAU / 4; line(c, x, 622, x + 15 * Math.cos(a), 622 + 15 * Math.sin(a), '#4a5363', 4); } });
    for (var d = 0; d < 6; d++) { var u = (t * 1.4 + d / 6) % 1; line(c, 976 - u * 36, 440 + d * 24, 952 - u * 36, 436 + d * 24, 'rgba(255,255,255,' + (.45 * (1 - u)) + ')', 5); }
    c.restore();
  };

  /* ===================== 기체 ===================== */
  /* 1차시: 얇은 얼음판을 엎드려 기어가는 북극곰 */
  A['gas-1'] = function (c, t) {
    sky(c, '#0d2342', '#8fb7d8');
    path(c, 'M0 590L170 470L300 530L470 440L690 590Z', 'rgba(220,238,255,.2)'); path(c, 'M780 590L1010 430L1130 520L1330 380L1600 590Z', 'rgba(220,238,255,.28)');
    c.fillStyle = grad(c, 0, 620, 0, 1080, [[0, '#1f6a96'], [1, '#082744']]); c.fillRect(0, 624, 1920, 456);
    box(c, -20, 590, 1960, 36, 4, grad(c, 0, 590, 0, 626, [[0, '#f2fbff'], [1, '#9fd0ea']]));
    [[380, 12], [930, -14], [1610, 10], [1840, -8]].forEach(function (k) { path(c, 'M' + k[0] + ' 592l' + k[1] + ' 12l' + (-k[1] * .6) + ' 10l' + k[1] * .8 + ' 11', null, 'rgba(40,110,150,.6)', 3); });
    for (var w = 0; w < 12; w++) { var wx = (w * 170 + t * 22) % 2000 - 40; path(c, 'M' + wx + ' ' + (660 + (w % 3) * 34) + 'q20 -9 40 0t40 0', null, 'rgba(180,230,255,.25)', 4); }
    var x = 1150 + 110 * Math.sin(t * .22), s = Math.sin(t * 2.2);
    c.save(); c.translate(x, 590);
    oval(c, 250, 2, 300, 10, 'rgba(60,110,150,.35)');
    /* 뒷다리(뒤로 뻗음) */
    path(c, 'M70 -52C20 -50 -30 -34 ' + (-56 - 8 * s) + ' -18C' + (-66 - 8 * s) + ' -6 ' + (-48 - 8 * s) + ' 0 -20 -1C20 -2 70 -4 110 -16Z', '#e3e6e4', '#b9c4c8', 3);
    /* 몸통 */
    path(c, 'M40 -30C46 -96 130 -128 220 -118C280 -112 318 -96 356 -98C392 -100 410 -116 436 -122C468 -130 492 -110 512 -96C530 -84 556 -80 566 -68C574 -56 566 -42 548 -40C528 -38 510 -34 486 -30C456 -24 424 -26 400 -20C330 -2 150 0 92 -6C56 -10 38 -16 40 -30Z', grad(c, 0, -125, 0, 0, [[0, '#ffffff'], [1, '#dde3e2']]), '#b9c4c8', 3);
    path(c, 'M436 -118C434 -140 458 -146 468 -126', '#f4f6f4', '#b9c4c8', 3); path(c, 'M446 -122C446 -132 458 -134 461 -123', null, '#c9bfb8', 4);
    path(c, 'M100 -14C130 -70 210 -80 232 -34', null, 'rgba(150,170,180,.45)', 4);
    /* 앞다리(앞으로 뻗음) */
    path(c, 'M316 -50C360 -52 400 -22 ' + (470 + 14 * s) + ' -22C' + (506 + 14 * s) + ' -22 ' + (514 + 14 * s) + ' -4 ' + (490 + 14 * s) + ' -1C440 3 370 2 336 -8C312 -16 300 -36 316 -50Z', '#f1f3f1', '#b9c4c8', 3);
    [0, 12, 24].forEach(function (d) { line(c, 480 + 14 * s + d, -3, 486 + 14 * s + d, -10, '#8d999e', 3); });
    oval(c, 558, -64, 11, 9, '#20242a'); oval(c, 486, -92, 6, 7, '#20242a'); dot(c, 488, -95, 2, '#fff');
    path(c, 'M556 -52C540 -46 522 -48 512 -52', null, '#8d999e', 3);
    c.restore();
    motes(c, t, 120, 'rgba(255,255,255,.7)', 30, 2.4);
  };

  /* 2차시: 고무공 위에 앉는 사람 (공이 눌려 찌그러짐) */
  A['gas-2'] = function (c, t) {
    sky(c, '#14202f', '#33495f');
    glow(c, 1470, 380, 560, 'rgba(150,200,255,.18)');
    c.fillStyle = grad(c, 0, 690, 0, 1080, [[0, '#8a6b4c'], [1, '#463323']]); c.fillRect(0, 690, 1920, 390);
    for (var i = 0; i < 9; i++) line(c, 0, 698 + i * i * 6, 1920, 698 + i * i * 6, 'rgba(0,0,0,.16)', 3);
    var u = (t % 4.6) / 4.6, k = sm((u - .12) / .26) * (1 - sm((u - .68) / .24)); /* 0: 살짝 걸터앉음, 1: 몸을 다 실음 */
    var G = 694, cx = 1530, ry = 148 - 40 * k, rx = 150 + 34 * k, cy = G - ry, seat = cy - ry + 10 + 8 * k, flat = 46 + 50 * k;
    oval(c, cx - 60, G + 2, rx * 1.35, 17, 'rgba(0,0,0,.35)');
    /* 공: 앉은 자리는 평평하게 눌림 */
    function ball() {
      c.beginPath(); c.moveTo(cx - flat, seat);
      c.bezierCurveTo(cx - flat - 50, seat - 8, cx - rx, cy - ry * .62, cx - rx, cy);
      c.bezierCurveTo(cx - rx, cy + ry * .58, cx - rx * .58, G, cx, G);
      c.bezierCurveTo(cx + rx * .58, G, cx + rx, cy + ry * .58, cx + rx, cy);
      c.bezierCurveTo(cx + rx, cy - ry * .62, cx + flat + 50, seat - 8, cx + flat, seat);
      c.quadraticCurveTo(cx, seat - 8, cx - flat, seat); c.closePath();
    }
    ball(); c.fillStyle = rad(c, cx - 60, cy - 40, 20, rx * 1.35, [[0, '#8bdcff'], [1, '#14619f']]); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.38)'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.ellipse(cx, cy, rx * .74, ry * .7, 0, 2.6, 3.7); c.stroke();
    c.strokeStyle = 'rgba(0,40,90,.3)'; c.lineWidth = 5; c.beginPath(); c.ellipse(cx, cy + 6, rx - 4, ry * .3, 0, .08, 3.06); c.stroke();
    /* 사람 (옆모습, 왼쪽을 보고 앉음) */
    var hx = cx + 8, hy = seat - 30, ax = cx - 238, ay = G - 34;           /* 엉덩이, 발목 */
    var L1 = 196, L2 = 206, dx = ax - hx, dy = ay - hy, d = Math.min(Math.hypot(dx, dy), L1 + L2 - 1);
    var th = Math.atan2(dy, dx) + Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d));
    var kx = hx + L1 * Math.cos(th), ky = hy + L1 * Math.sin(th);          /* 무릎 */
    function leg(ox, oy, col, shoe) {
      var K = [kx + ox, ky + oy], An = [ax + ox, ay + oy];
      var sx = An[0] - K[0], sy = An[1] - K[1], sl = Math.hypot(sx, sy), nx = sy / sl, ny = -sx / sl;
      if (nx > 0) { nx = -nx; ny = -ny; }                                   /* 정강이 앞쪽 */
      c.beginPath(); c.moveTo(hx + ox + 18, hy + oy - 30);
      c.bezierCurveTo(hx + ox - 60, hy + oy - 30, K[0] + 66, K[1] - 36, K[0] + 6, K[1] - 30);
      c.bezierCurveTo(K[0] - 28, K[1] - 28, K[0] + nx * 36, K[1] + ny * 36, K[0] + nx * 30 + sx * .16, K[1] + ny * 30 + sy * .16);
      c.bezierCurveTo(K[0] + nx * 22 + sx * .55, K[1] + ny * 22 + sy * .55, An[0] + nx * 17, An[1] + ny * 17, An[0] + nx * 17, An[1] + ny * 17 + 6);
      c.lineTo(An[0] - nx * 17, An[1] - ny * 17 + 6);
      c.bezierCurveTo(K[0] - nx * 34 + sx * .5, K[1] - ny * 34 + sy * .5, K[0] - nx * 30 + sx * .22, K[1] - ny * 30 + sy * .22, K[0] - nx * 14 + 20, K[1] + 30);
      c.bezierCurveTo(K[0] + 80, K[1] + 40, hx + ox - 50, hy + oy + 36, hx + ox + 4, hy + oy + 34);
      c.bezierCurveTo(hx + ox + 46, hy + oy + 34, hx + ox + 62, hy + oy - 24, hx + ox + 18, hy + oy - 30);
      c.closePath(); c.fillStyle = col; c.fill();
      var X = An[0], Y = An[1];                                            /* 운동화 */
      path(c, 'M' + (X + 20) + ' ' + (Y + 2) + 'C' + (X + 28) + ' ' + (Y + 20) + ' ' + (X + 26) + ' ' + (Y + 32) + ' ' + (X + 20) + ' ' + (Y + 34) + 'L' + (X - 62) + ' ' + (Y + 34) + 'C' + (X - 84) + ' ' + (Y + 34) + ' ' + (X - 82) + ' ' + (Y + 14) + ' ' + (X - 56) + ' ' + (Y + 10) + 'C' + (X - 36) + ' ' + (Y + 6) + ' ' + (X - 26) + ' ' + (Y - 4) + ' ' + (X - 18) + ' ' + (Y - 4) + 'Z', shoe);
      line(c, X - 72, Y + 29, X + 20, Y + 29, 'rgba(255,255,255,.85)', 5);
    }
    leg(26, -4, '#273552', '#a8392f');                                     /* 먼 쪽 다리 */
    var sx0 = hx - 26, sy0 = hy - 178;                                     /* 어깨 */
    leg(0, 0, '#3a4d77', '#e05547');                                       /* 가까운 쪽 다리 */
    /* 몸통 (후드티) */
    c.beginPath(); c.moveTo(sx0 - 4, sy0 - 28);
    c.bezierCurveTo(sx0 + 46, sy0 - 34, sx0 + 66, sy0 + 20, hx + 36, hy - 92);
    c.bezierCurveTo(hx + 34, hy - 58, hx + 52, hy - 30, hx + 46, hy - 4);
    c.quadraticCurveTo(hx + 4, hy + 8, hx - 40, hy - 8);
    c.bezierCurveTo(hx - 36, hy - 66, sx0 - 36, sy0 + 62, sx0 - 36, sy0 + 20);
    c.bezierCurveTo(sx0 - 38, sy0 - 6, sx0 - 26, sy0 - 24, sx0 - 4, sy0 - 28); c.closePath();
    c.fillStyle = grad(c, sx0 - 40, 0, sx0 + 70, 0, [[0, '#ffc85a'], [1, '#d88a1e']]); c.fill();
    /* 목과 머리 */
    var Hx = sx0 - 12, Hy = sy0 - 82;
    path(c, 'M' + (sx0 - 16) + ' ' + (sy0 - 20) + 'L' + (Hx - 4) + ' ' + (Hy + 30) + 'L' + (Hx + 24) + ' ' + (Hy + 26) + 'L' + (sx0 + 18) + ' ' + (sy0 - 24) + 'Z', '#e9b48e');
    c.save(); c.translate(Hx, Hy);
    path(c, 'M2 -48C-28 -48 -42 -28 -42 -8C-42 0 -54 12 -52 16C-50 20 -42 20 -42 22C-43 27 -40 29 -41 32C-40 35 -39 36 -40 40C-40 48 -28 52 -14 48C6 46 40 34 42 0C44 -30 28 -48 2 -48Z', '#f3c39c');
    path(c, 'M-40 -22C-38 -54 -6 -66 22 -56C52 -46 58 -4 42 30C34 42 20 42 18 30C26 18 22 6 12 4C8 -6 12 -16 2 -26C-10 -20 -26 -18 -40 -22Z', '#2c201c');
    oval(c, 10, 8, 8, 12, '#e5a97f');
    path(c, 'M-34 -6q7 -5 14 0', null, '#2c201c', 4); dot(c, -27, 2, 3.4, '#2c201c');
    path(c, 'M-40 28q8 5 15 1', null, '#a9564a', 3);
    c.restore();
    /* 팔: 손은 허벅지 위(무릎 가까이)에 얹음 */
    var wx = kx + 62, wy = ky - 34, ex = (sx0 + wx) / 2 + 44, ey = (sy0 + wy) / 2 + 26;
    path(c, 'M' + (sx0 - 8) + ' ' + (sy0 - 8) + 'C' + (sx0 + 34) + ' ' + (sy0 - 14) + ' ' + (ex + 22) + ' ' + (ey - 34) + ' ' + (ex + 18) + ' ' + (ey + 4) + 'C' + (ex + 12) + ' ' + (ey + 30) + ' ' + (ex - 14) + ' ' + (ey + 24) + ' ' + (wx + 8) + ' ' + (wy + 13) + 'L' + (wx - 2) + ' ' + (wy - 13) + 'C' + (ex - 38) + ' ' + (ey - 8) + ' ' + (ex - 16) + ' ' + (ey - 14) + ' ' + (ex - 14) + ' ' + (ey - 22) + 'C' + (ex - 22) + ' ' + (ey - 50) + ' ' + (sx0 - 30) + ' ' + (sy0 + 34) + ' ' + (sx0 - 8) + ' ' + (sy0 - 8) + 'Z', '#eea533', '#b97512', 3);
    c.save(); c.translate(wx, wy);                                         /* 손: 손가락 네 개와 엄지 */
    path(c, 'M2 -12C-12 -14 -26 -8 -36 -2L-54 8C-60 12 -55 19 -49 16L-34 9L-50 21C-55 26 -48 31 -43 27L-27 16L-39 28C-42 33 -35 37 -31 32L-16 20L-23 31C-24 37 -17 38 -14 33L-2 19C6 14 10 8 8 12Z', '#f3c39c', '#c98f68', 2);
    path(c, 'M-10 12C-14 20 -12 28 -6 27C0 24 0 16 4 10', '#f3c39c', '#c98f68', 2);
    c.restore();
  };

  /* 3차시: 끝을 막은 주사기의 피스톤 (입자는 그리지 않음) */
  A['gas-3'] = function (c, t) {
    sky(c, '#0c1526', '#1e2c47');
    glow(c, 1440, 440, 560, 'rgba(100,170,255,.2)'); motes(c, t, 50, 'rgba(180,210,255,.3)', -7, 2);
    c.save(); c.translate(1505, 450); c.rotate(-.2); c.scale(.76, .76);
    var k = .5 - .5 * Math.cos(t * 1.15), px = 150 - 190 * k; /* 막은 끝은 왼쪽 */
    box(c, -382, -34, 40, 68, 10, '#e5483c'); box(c, -346, -20, 50, 40, 6, 'rgba(210,235,255,.5)');
    box(c, -300, -90, 600, 180, 18, 'rgba(190,225,255,.12)');
    box(c, -288, -78, px + 288, 156, 10, 'rgba(120,190,255,.16)');
    box(c, px, -86, 40, 172, 10, '#2b3240'); line(c, px + 8, -82, px + 8, 82, '#59647a', 5);
    box(c, px + 40, -20, 330, 40, 8, grad(c, 0, -20, 0, 20, [[0, '#ffd071'], [1, '#d9921e']])); box(c, px + 362, -90, 36, 180, 14, '#e8a52e');
    c.strokeStyle = 'rgba(225,242,255,.85)'; c.lineWidth = 7; c.beginPath(); c.roundRect(-300, -90, 600, 180, 18); c.stroke();
    box(c, 296, -122, 22, 244, 8, 'rgba(225,242,255,.8)');
    for (var i = 0; i <= 20; i++) line(c, -270 + i * 26, -88, -270 + i * 26, i % 5 ? -68 : -52, 'rgba(235,245,255,.7)', 4);
    line(c, -280, 66, 270, 66, 'rgba(255,255,255,.25)', 9);
    c.restore();
  };

  /* 4차시: 뽁뽁이로 감싼 유리컵이 상자에 담겨 흔들림 */
  A['gas-4'] = function (c, t) {
    sky(c, '#221a2e', '#43344a');
    glow(c, 1430, 400, 540, 'rgba(255,215,170,.18)'); motes(c, t, 40, 'rgba(255,230,200,.3)', -7, 2);
    var j = 5 * Math.sin(t * 2.6) * (.5 + .5 * Math.sin(t * .7));
    oval(c, 1430, 700, 370, 20, 'rgba(0,0,0,.35)');
    path(c, 'M1110 500L1750 500L1730 560L1130 560Z', '#8a5f38');
    c.save(); c.translate(j, 0);
    path(c, 'M1300 200L1560 200L1530 600C1500 625 1360 625 1330 600Z', 'rgba(200,232,255,.22)', 'rgba(235,248,255,.9)', 8);
    oval(c, 1430, 200, 130, 22, 'rgba(235,248,255,.2)'); c.strokeStyle = '#eaf6ff'; c.lineWidth = 6; c.beginPath(); c.ellipse(1430, 200, 130, 22, 0, 0, TAU); c.stroke();
    path(c, 'M1292 262Q1430 300 1568 262L1543 585Q1430 615 1317 585Z', 'rgba(190,225,255,.16)', 'rgba(220,242,255,.6)', 4);
    for (var r = 0; r < 7; r++) for (var q = 0; q < 6; q++) {
      var x = 1334 + q * 38 + (r % 2) * 19, y = 308 + r * 42;
      if (x > 1530) continue;
      dot(c, x, y, 17, rad(c, x - 5, y - 6, 1, 19, [[0, 'rgba(255,255,255,.75)'], [.35, 'rgba(200,232,255,.28)'], [1, 'rgba(170,215,250,.4)']]));
      if (Math.sin(t * 2 + r * 1.7 + q * 2.3) > .93) dot(c, x - 6, y - 6, 4, '#fff');
    }
    line(c, 1322, 225, 1345, 560, 'rgba(255,255,255,.35)', 8);
    c.restore();
    path(c, 'M1130 560L1730 560L1710 700L1150 700Z', grad(c, 0, 560, 0, 700, [[0, '#c4905a'], [1, '#9a6c40']]));
    path(c, 'M1110 500L1060 440L1120 430L1170 500Z', '#b58251'); path(c, 'M1750 500L1805 440L1745 430L1690 500Z', '#b58251');
    box(c, 1390, 560, 80, 140, 0, 'rgba(255,230,180,.35)');
  };

  /* 5차시: 속이 빈 도자기 인형에 뜨거운 물 붓기 */
  A['gas-5'] = function (c, t) {
    sky(c, '#141f33', '#33496b');
    glow(c, 1400, 420, 520, 'rgba(255,205,160,.18)');
    c.fillStyle = grad(c, 0, 660, 0, 1080, [[0, '#6b7f99'], [1, '#2f3d52']]); c.fillRect(0, 660, 1920, 420);
    oval(c, 1380, 662, 190, 18, 'rgba(0,0,0,.35)');
    var body = grad(c, 1250, 0, 1510, 0, [[0, '#d8cfc4'], [.45, '#fffaf2'], [1, '#c9bfb2']]);
    path(c, 'M1305 410C1250 450 1235 580 1270 640C1290 668 1470 668 1490 640C1525 580 1510 450 1455 410Z', body, '#a99e90', 4);
    path(c, 'M1258 560C1300 592 1460 592 1502 560C1505 610 1490 645 1470 655C1420 670 1340 670 1290 655C1270 645 1255 610 1258 560Z', '#3b78b8');
    path(c, 'M1308 430C1262 450 1262 520 1322 545C1340 552 1350 530 1334 522C1300 505 1305 475 1335 455Z', '#4f8fd0', '#2f5f92', 3);
    path(c, 'M1452 430C1498 450 1498 520 1438 545C1420 552 1410 530 1426 522C1460 505 1455 475 1425 455Z', '#4f8fd0', '#2f5f92', 3);
    dot(c, 1380, 335, 98, rad(c, 1350, 305, 20, 120, [[0, '#fffaf2'], [1, '#d8cdbf']]));
    path(c, 'M1300 280C1320 220 1440 220 1460 280C1420 262 1340 262 1300 280Z', '#3a2c26');
    path(c, 'M1335 335q16 -16 32 0M1393 335q16 -16 32 0', null, '#3a2c26', 6);
    oval(c, 1325, 366, 17, 10, 'rgba(255,130,120,.45)'); oval(c, 1435, 366, 17, 10, 'rgba(255,130,120,.45)');
    path(c, 'M1362 378q18 16 36 0', null, '#8a4a40', 6);
    /* 앞쪽 구멍(작은 주둥이)과 그 끝에서 나오는 물줄기 */
    path(c, 'M1366 560C1378 556 1398 562 1408 568L1406 580C1394 584 1376 586 1368 582Z', '#fffaf2', '#a99e90', 3);
    dot(c, 1406, 574, 6, '#4a3a32');
    /* 물줄기 */
    c.strokeStyle = '#7fd0ff'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(1406, 573); c.quadraticCurveTo(1563, 573, 1720, 660); c.stroke();
    c.setLineDash([14, 22]); c.lineDashOffset = -t * 90; c.strokeStyle = '#e6f7ff'; c.lineWidth = 4; c.stroke(); c.setLineDash([]);
    for (var s = 0; s < 14; s++) { var u = (t * 1.6 + s / 14) % 1; dot(c, 1720 + (hash(s) - .5) * 120 * u, 660 - Math.sin(u * Math.PI) * 40, 4, 'rgba(180,230,255,' + (1 - u) + ')'); }
    /* 주전자 */
    c.save(); c.translate(1555, 175); c.rotate(-.5 + .03 * Math.sin(t * 1.4));
    c.strokeStyle = '#8f2c22'; c.lineWidth = 18; c.beginPath(); c.arc(62, -6, 58, -1.9, 1.3); c.stroke();
    box(c, -70, -52, 140, 112, 30, grad(c, 0, -52, 0, 60, [[0, '#ff6a58'], [1, '#b83226']])); box(c, -28, -72, 56, 24, 10, '#8f2c22');
    path(c, 'M-66 -14L-130 -40L-136 -22L-68 26Z', '#c93c2f');
    c.restore();
    c.strokeStyle = '#a9ddff'; c.lineWidth = 11; c.beginPath(); c.moveTo(1424, 217); c.quadraticCurveTo(1388, 213, 1382, 243); c.stroke();
    for (var m = 0; m < 5; m++) { var v = (t * .5 + m / 5) % 1; path(c, 'M' + (1350 + m * 15) + ' ' + (236 - v * 80) + 'q-14 -18 0 -34t0 -34', null, 'rgba(255,255,255,' + (.35 * (1 - v)) + ')', 6); }
  };

  /* 6차시: 은박 풍선이 추운 밖에서 따뜻한 실내로 */
  A['gas-6'] = function (c, t) {
    sky(c, '#0f1e3a', '#35547d');
    box(c, 1440, 0, 480, 1080, 0, grad(c, 1440, 0, 1920, 0, [[0, '#6b4630'], [1, '#a5714a']]));
    glow(c, 1700, 250, 380, 'rgba(255,200,120,.4)');
    box(c, 1420, 0, 34, 1080, 6, '#3b281c');
    c.fillStyle = '#e6eef7'; c.beginPath(); c.moveTo(0, 690); c.quadraticCurveTo(600, 650, 1420, 690); c.lineTo(1420, 1080); c.lineTo(0, 1080); c.fill();
    box(c, 1454, 690, 466, 390, 0, '#8a5c3a');
    c.save(); c.beginPath(); c.rect(0, 0, 1420, 1080); c.clip(); motes(c, t, 130, 'rgba(255,255,255,.8)', 40, 2.6); c.restore();
    var u = (t % 12) / 12, m = sm((u - .15) / .45), k = sm((u - .42) / .38), fade = sm(u / .06) * (1 - sm((u - .93) / .07));
    var x = 1270 + 450 * m, y = 330 + 12 * Math.sin(t * 1.4), R = 128, wr = 1 - k;
    c.save(); c.globalAlpha = fade;
    c.beginPath(); for (var i = 0; i <= 48; i++) { var a = i / 48 * TAU, r = R * (1 - .17 * wr + wr * .09 * Math.sin(a * 7 + 1) + wr * .05 * Math.sin(a * 13)); c[i ? 'lineTo' : 'moveTo'](x + r * Math.cos(a), y + r * Math.sin(a) * (1 - .06 * wr)); } c.closePath();
    c.fillStyle = grad(c, x - R, y - R, x + R, y + R, [[0, '#ffffff'], [.4, '#c3ccd8'], [.6, '#eef2f7'], [1, '#8a95a6']]); c.fill();
    c.globalAlpha = fade * wr; for (var w = 0; w < 6; w++) { var q = w * 1.05 + .4; path(c, 'M' + (x + 30 * Math.cos(q)) + ' ' + (y + 30 * Math.sin(q)) + 'l' + (34 * Math.cos(q + .4)) + ' ' + (34 * Math.sin(q + .4)) + 'l' + (30 * Math.cos(q - .3)) + ' ' + (30 * Math.sin(q - .3)), null, '#7d889a', 4); }
    c.globalAlpha = fade;
    var by = y + R * (1 - .17 * wr);
    path(c, 'M' + x + ' ' + (by - 4) + 'l-14 20l28 0Z', '#a8b2c0');
    path(c, 'M' + x + ' ' + (by + 14) + 'q' + (26 * Math.sin(t * 1.6)) + ' 80 -6 160q-16 60 6 110', null, '#dfe6ef', 4);
    c.restore();
  };

  /* 7차시: 손에 쥐기 전 스포이트와, 천천히 오르내리는 잉크 방울 */
  A['gas-7'] = function (c, t) {
    sky(c, '#131c30', '#2a3b5c');
    glow(c, 1440, 380, 520, 'rgba(130,180,255,.2)'); motes(c, t, 50, 'rgba(190,215,255,.3)', -7, 2);
    var x = 1440, ink = 520 - 120 * (.5 - .5 * Math.cos(t * .9));
    oval(c, x, 706, 200, 16, 'rgba(0,0,0,.3)');
    box(c, x - 38, 280, 76, 330, 30, 'rgba(210,235,255,.14)');
    path(c, 'M' + (x - 38) + ' 590L' + (x - 12) + ' 690L' + (x + 12) + ' 690L' + (x + 38) + ' 590', 'rgba(210,235,255,.14)', 'rgba(230,245,255,.85)', 7);
    c.strokeStyle = 'rgba(230,245,255,.85)'; c.lineWidth = 7; line(c, x - 38, 280, x - 38, 590, 'rgba(230,245,255,.85)', 7); line(c, x + 38, 280, x + 38, 590, 'rgba(230,245,255,.85)', 7);
    box(c, x - 31, ink, 62, 54, 14, grad(c, 0, ink, 0, ink + 54, [[0, '#ff6b8f'], [1, '#c81e55']])); line(c, x - 22, ink + 10, x + 22, ink + 10, 'rgba(255,255,255,.4)', 5);
    path(c, 'M1394 285C1370 250 1366 180 1390 150C1415 118 1465 118 1490 150C1514 180 1510 250 1486 285Z', grad(c, 1370, 0, 1510, 0, [[0, '#b53a30'], [.4, '#ff7a68'], [1, '#98281f']]));
    box(c, x - 52, 272, 104, 26, 10, '#7d251d');
    line(c, x - 22, 320, x - 22, 570, 'rgba(255,255,255,.3)', 8);
  };

  /* 8차시: 눈 오는 운동장의 조금 찌그러진 축구공 */
  A['gas-8'] = function (c, t) {
    sky(c, '#101c36', '#52698c');
    goal(c, 1180, 390, 600, 260, 3 * Math.sin(t * 1.4));
    c.fillStyle = '#e4ecf5'; c.beginPath(); c.moveTo(0, 655); c.quadraticCurveTo(900, 625, 1920, 650); c.lineTo(1920, 1080); c.lineTo(0, 1080); c.fill();
    var x = 1420, R = 122;
    oval(c, x, 724, 160, 17, 'rgba(60,90,130,.35)');
    c.save(); c.translate(x, 724); c.scale(1.06, .84);
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(R * 1.35, 0, R * 1.18, -R * 2.05, R * .38, -R * 1.92); c.bezierCurveTo(R * .12, -R * 1.66, -R * .2, -R * 1.64, -R * .44, -R * 1.9); c.bezierCurveTo(-R * 1.2, -R * 2, -R * 1.35, 0, 0, 0); c.clip();
    soccer(c, 0, -R, R * 1.12, -.25);
    c.restore();
    path(c, 'M' + (x - 46) + ' 566q46 34 92 -2', null, 'rgba(90,100,115,.55)', 6);
    motes(c, t, 190, 'rgba(255,255,255,.85)', 44, 2.8);
  };

  var art = A[lid];
  if (!art) return;
  sc.classList.add('cvr-art');
  var cv = document.createElement('canvas');
  cv.id = 'coverCv'; cv.className = 'abs';
  cv.style.cssText = 'left:0;top:0;width:1920px;height:1080px;pointer-events:none';
  sc.insertBefore(cv, sc.firstChild);
  var d = Math.min(1.5, window.devicePixelRatio || 1);
  cv.width = 1920 * d; cv.height = 1080 * d;
  var c = cv.getContext('2d'), rf = 0, t0 = 0, on = false;
  function loop(ts) { if (!t0) t0 = ts; c.setTransform(d, 0, 0, d, 0, 0); c.save(); art(c, (ts - t0) / 1000); c.restore(); rf = requestAnimationFrame(loop); }
  function onScene(i) { var now = i === 0; if (now === on) return; on = now; cancelAnimationFrame(rf); if (now) { t0 = 0; rf = requestAnimationFrame(loop); } }
  L.onChange.push(onScene); onScene(L.cur);
})();
