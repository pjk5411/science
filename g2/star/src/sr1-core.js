/* 별과 우주 1차시 「연주 시차로 구하는 별까지의 거리」 · 그림 도구와 실험 (전역 SR1)
   SR1.createEyes  : 두 자리에서 본 풍선 — 거리·두 자리의 간격을 바꾸며 뒤 배경에 대한 위치 견주기
   SR1.createOrbit : 지구를 옮기며 별 사진 두 장 찍어 겹치기
   SR1.createPlace : 겹친 사진을 보고 별 세 개를 알맞은 거리에 놓기
   과학 약속
   - 별과 뒤쪽 별(배경별)은 움직이지 않는다. 달라지는 것은 보는 자리(지구·사진기)뿐이다.
   - 겉보기 위치 차이는 보는 자리의 간격 ÷ 물체까지의 거리에 비례한다. 배경은 아주 멀어 움직이지 않는다.
   - 별의 시차 = 6개월 간격 두 자리에서 본 위치 차이, 연주 시차 = 그 절반. 거리(pc) = 1 ÷ 연주 시차(″).
   - 그림의 「위」를 보고 설 때 왼쪽 자리에서 보면 가까운 것은 배경의 오른쪽에, 오른쪽 자리에서 보면 왼쪽에 보인다.
   - 별의 거리, 별·지구·태양의 크기, 사진 속 벌어짐은 크게 과장한 모형이다. 별 가·나·다는 가상의 별이다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, F = 'px Pretendard Variable, Pretendard, system-ui';
  function T(c, s, x, y, col, px, al, wt, max) { c.font = (wt || 800) + ' ' + (px || 32) + F; c.textAlign = al || 'center'; c.fillStyle = col || '#fff'; var w = c.measureText(s).width; if (max && w > max) { c.save(); c.translate(x, y); c.scale(max / w, 1); c.fillText(s, 0, 0); c.restore(); } else c.fillText(s, x, y); }
  function box(c, x, y, w, h, r, fill, line, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = lw || 2; c.stroke(); } }
  function lg(c, x1, y1, x2, y2, st) { var g = c.createLinearGradient(x1, y1, x2, y2); for (var i = 0; i < st.length; i++) g.addColorStop(st[i][0], st[i][1]); return g; }
  function rg(c, x, y, r0, r1, st) { var g = c.createRadialGradient(x, y, r0, x, y, r1); for (var i = 0; i < st.length; i++) g.addColorStop(st[i][0], st[i][1]); return g; }
  function rnd(seed) { var s = seed || 1; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function disc(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = fill; c.fill(); }
  function line(c, x1, y1, x2, y2, col, w, dash) { c.beginPath(); c.setLineDash(dash || []); c.moveTo(x1, y1); c.lineTo(x2, y2); c.strokeStyle = col; c.lineWidth = w || 3; c.stroke(); c.setLineDash([]); }
  function num(v) { return String(Math.round(v * 100) / 100); }
  function btn(c, b, label, on, off) { box(c, b.x, b.y, b.w, b.h, 18, off ? '#2a3340' : (on ? '#0a84ff' : '#27507f'), off ? '#55606e' : '#cfe0ff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 12, off ? '#8b95a3' : '#fff', 34, 'center', 900, b.w - 20); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }

  /* ---------- 밤하늘: 점 별 · 은하수 (한 번만 그려 두고 다시 씀) ---------- */
  var SKY = {};
  function sky(W, H, seed, milky) {
    var key = W + 'x' + H + ':' + seed + ':' + (milky ? 1 : 0);
    if (SKY[key]) return SKY[key];
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H; var c = cv.getContext('2d'), r = rnd(seed), i;
    c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#03060f'], [.6, '#081127'], [1, '#14203c']]); c.fillRect(0, 0, W, H);
    if (milky) {
      /* 비스듬한 띠에 옅은 빛 뭉치와 어두운 먼지 띠 */
      for (i = 0; i < 520; i++) { var u = r(), x = u * W * 1.2 - W * .1, y = H * .62 - u * H * .55 + (r() - .5) * H * .26 * (1 - .4 * Math.abs(u - .5)), rr = 14 + r() * 70; c.fillStyle = rg(c, x, y, 1, rr, [[0, i % 5 ? 'rgba(150,170,230,.055)' : 'rgba(235,205,190,.07)'], [1, 'rgba(150,170,230,0)']]); c.fillRect(x - rr, y - rr, rr * 2, rr * 2); }
      for (i = 0; i < 160; i++) { var u2 = r(), x2 = u2 * W, y2 = H * .62 - u2 * H * .55 + (r() - .5) * H * .07, r2 = 8 + r() * 34; c.fillStyle = rg(c, x2, y2, 1, r2, [[0, 'rgba(3,6,15,.28)'], [1, 'rgba(3,6,15,0)']]); c.fillRect(x2 - r2, y2 - r2, r2 * 2, r2 * 2); }
      for (i = 0; i < 2600; i++) { var u3 = r(), x3 = u3 * W, y3 = H * .62 - u3 * H * .55 + (r() - .5) * (r() - .5) * H * .9; c.globalAlpha = .18 + r() * .5; c.fillStyle = '#dfe6ff'; c.fillRect(x3, y3, 1.2 + r() * .8, 1.2 + r() * .8); }
      c.globalAlpha = 1;
    }
    var n = Math.round(W * H / 1500), cols = ['#ffffff', '#cfdcff', '#fff2d8', '#ffffff'];
    for (i = 0; i < n; i++) { var s = r(), px = r() * W, py = r() * H; c.globalAlpha = .22 + r() * .55; disc(c, px, py, s > .985 ? 2.3 : s > .9 ? 1.4 : .8, cols[i % 4]); }
    c.globalAlpha = 1;
    return (SKY[key] = cv);
  }
  /* 밝은 별: 번짐 + 가는 빛살 */
  function star(c, x, y, r, col, a) {
    c.save(); c.globalAlpha = a == null ? 1 : a;
    c.fillStyle = rg(c, x, y, 0, r * 5, [[0, col || '#ffffff'], [.18, 'rgba(190,210,255,.5)'], [1, 'rgba(190,210,255,0)']]); c.fillRect(x - r * 5, y - r * 5, r * 10, r * 10);
    c.globalAlpha *= .7; c.fillStyle = lg(c, x - r * 6, y, x + r * 6, y, [[0, 'rgba(255,255,255,0)'], [.5, '#ffffff'], [1, 'rgba(255,255,255,0)']]); c.fillRect(x - r * 6, y - .9, r * 12, 1.8);
    c.fillStyle = lg(c, x, y - r * 6, x, y + r * 6, [[0, 'rgba(255,255,255,0)'], [.5, '#ffffff'], [1, 'rgba(255,255,255,0)']]); c.fillRect(x - .9, y - r * 6, 1.8, r * 12);
    c.globalAlpha = a == null ? 1 : a; disc(c, x, y, r, '#ffffff'); c.restore();
  }

  /* ---------- 지구: 빛을 받는 쪽이 태양을 향함 (위에서 본 모습, 대륙 무늬는 단순화) ---------- */
  var LAND = null;
  function landTex() {
    if (LAND) return LAND;
    var S = 200, cv = document.createElement('canvas'); cv.width = cv.height = S; var c = cv.getContext('2d'), d = c.createImageData(S, S), G = [], r = rnd(91), i, x, y;
    for (i = 0; i < 40 * 40; i++) G.push(r());
    function n2(u, v) { var x0 = Math.floor(u), y0 = Math.floor(v), fx = u - x0, fy = v - y0; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); function g(a, b) { return G[((b % 40 + 40) % 40) * 40 + ((a % 40 + 40) % 40)]; } return (g(x0, y0) * (1 - fx) + g(x0 + 1, y0) * fx) * (1 - fy) + (g(x0, y0 + 1) * (1 - fx) + g(x0 + 1, y0 + 1) * fx) * fy; }
    function fbm(u, v) { return n2(u, v) * .55 + n2(u * 2.1 + 7, v * 2.1 + 3) * .27 + n2(u * 4.3 + 11, v * 4.3 + 5) * .12 + n2(u * 9, v * 9) * .06; }
    for (y = 0; y < S; y++) for (x = 0; x < S; x++) {
      var dx = (x - S / 2) / (S / 2), dy = (y - S / 2) / (S / 2), q = dx * dx + dy * dy, k = (y * S + x) * 4;
      if (q > 1) continue;
      var z = Math.sqrt(1 - q), u = dx / (z * .55 + .75), v = dy / (z * .55 + .75), h = fbm(u * 2.6 + 3, v * 2.6 + 9), cl = fbm(u * 3.4 + 21, v * 5 + 2), R, G1, B;
      if (h > .56) { var t = Math.min(1, (h - .56) * 6); R = 62 + t * 110; G1 = 122 + t * 20; B = 62 + t * 30; } else { var w = h / .56; R = 14 + w * 20; G1 = 58 + w * 60; B = 128 + w * 60; }
      if (q < .09) { var ice = Math.max(0, 1 - q / .09 + (h - .5)); R += (235 - R) * ice; G1 += (242 - G1) * ice; B += (248 - B) * ice; }
      var cc = Math.max(0, cl - .55) * 2.6; R += (245 - R) * cc; G1 += (247 - G1) * cc; B += (250 - B) * cc;
      var limb = .55 + .45 * z; d.data[k] = R * limb; d.data[k + 1] = G1 * limb; d.data[k + 2] = B * limb; d.data[k + 3] = Math.min(255, (1 - q) * S * 90);
    }
    c.putImageData(d, 0, 0); return (LAND = cv);
  }
  function earth(c, x, y, r, sx, sy) {
    c.save(); c.fillStyle = rg(c, x, y, r * .8, r * 1.45, [[0, 'rgba(110,180,255,.55)'], [1, 'rgba(110,180,255,0)']]); c.fillRect(x - r * 2, y - r * 2, r * 4, r * 4);
    c.drawImage(landTex(), x - r, y - r, r * 2, r * 2);
    var a = Math.atan2(sy - y, sx - x); c.translate(x, y); c.rotate(a);
    c.beginPath(); c.arc(0, 0, r, 0, TAU); c.clip();
    c.fillStyle = lg(c, r * .35, 0, -r * .45, 0, [[0, 'rgba(2,6,18,0)'], [1, 'rgba(2,6,18,.86)']]); c.fillRect(-r, -r, r * 2, r * 2);
    c.restore();
  }
  function sun(c, x, y, r, t) {
    c.fillStyle = rg(c, x, y, r * .6, r * 2.6, [[0, 'rgba(255,190,70,.75)'], [.35, 'rgba(255,140,40,.25)'], [1, 'rgba(255,140,40,0)']]); c.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
    disc(c, x, y, r, rg(c, x - r * .25, y - r * .25, r * .05, r * 1.05, [[0, '#fffbe0'], [.45, '#ffd84d'], [.85, '#ff9f1c'], [1, '#e8630a']]));
    var q = rnd(5); c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    for (var i = 0; i < 60; i++) { var a = q() * TAU, d = Math.sqrt(q()) * r; disc(c, x + Math.cos(a) * d, y + Math.sin(a) * d, r * (.05 + q() * .07), 'rgba(255,250,200,' + (.1 + .1 * Math.sin((t || 0) * 1.5 + i)) + ')'); }
    c.restore();
  }

  /* ---------- 풍선 · 사진기(위에서 본 모습) · 먼 풍경 ---------- */
  function balloon(c, x, y, r, str) {
    if (str) { c.beginPath(); c.moveTo(x, y + r * 1.22); c.bezierCurveTo(x - r * .5, y + r * 1.8, x + r * .5, y + r * 2.3, x, y + r * 3); c.strokeStyle = '#e8eef8'; c.lineWidth = Math.max(1.5, r * .07); c.stroke(); }
    c.beginPath(); c.moveTo(x, y + r * 1.12); c.bezierCurveTo(x - r * .55, y + r * .9, x - r, y + r * .4, x - r, y - r * .12); c.bezierCurveTo(x - r, y - r * .72, x - r * .55, y - r * 1.12, x, y - r * 1.12); c.bezierCurveTo(x + r * .55, y - r * 1.12, x + r, y - r * .72, x + r, y - r * .12); c.bezierCurveTo(x + r, y + r * .4, x + r * .55, y + r * .9, x, y + r * 1.12); c.closePath();
    c.fillStyle = rg(c, x - r * .35, y - r * .45, r * .08, r * 1.5, [[0, '#ffc2b4'], [.35, '#ff5a48'], [1, '#97130f']]); c.fill();
    c.beginPath(); c.moveTo(x, y + r * 1.08); c.lineTo(x - r * .17, y + r * 1.3); c.quadraticCurveTo(x, y + r * 1.22, x + r * .17, y + r * 1.3); c.closePath(); c.fillStyle = '#b81f17'; c.fill();
    c.save(); c.translate(x - r * .42, y - r * .48); c.rotate(-.6); c.beginPath(); c.ellipse(0, 0, r * .13, r * .26, 0, 0, TAU); c.fillStyle = 'rgba(255,255,255,.7)'; c.fill(); c.restore();
  }
  function camera(c, x, y, k, label, col) {
    c.save(); c.translate(x, y); c.scale(k, k);
    box(c, -34, -16, 68, 40, 9, lg(c, -34, -16, -34, 24, [[0, '#5b6473'], [1, '#232934']]), '#c7d0dc', 2);
    box(c, -15, -34, 30, 20, 5, lg(c, -15, 0, 15, 0, [[0, '#1a1f29'], [.45, '#59677c'], [1, '#141821']]), '#c7d0dc', 2);
    c.beginPath(); c.ellipse(0, -34, 12, 4, 0, 0, TAU); c.fillStyle = '#6fc2ff'; c.fill();
    disc(c, 22, -4, 5, col);
    c.restore();
    if (label) T(c, label, x, y + 24 * k + 36, col, 32, 'center', 900);
  }
  /* 아주 먼 풍경 띠 (눈금 말뚝 번호 포함). cx0 = 화면 가운데, gap = 눈금 간격 */
  function farView(c, x, y, w, h, gap, scaleW) {
    c.save(); box(c, x, y, w, h, 14); c.clip();
    c.fillStyle = lg(c, x, y, x, y + h, [[0, '#4f93d8'], [.62, '#cfe8fb'], [1, '#e9f4ff']]); c.fillRect(x, y, w, h);
    var r = rnd(33), i, j, base = y + h * .68;
    [[0, '#8fa9c9', h * .36, 90], [1, '#5f8b9c', h * .24, 64]].forEach(function (l) {
      c.beginPath(); c.moveTo(x, y + h); var px = x, py = base - l[2] * (.4 + r() * .6); c.lineTo(px, py);
      while (px < x + w) { var nx = px + l[3] * (.7 + r()), ny = base - l[2] * (.25 + r() * .75) + l[0] * 14; c.quadraticCurveTo((px + nx) / 2, Math.min(py, ny) - l[2] * .22, nx, ny); px = nx; py = ny; }
      c.lineTo(px, y + h); c.closePath(); c.fillStyle = l[1]; c.fill();
    });
    c.fillStyle = lg(c, x, base, x, y + h, [[0, '#5d8f4a'], [1, '#2f5d2c']]); c.fillRect(x, base + 4, w, y + h - base);
    for (i = 0; i < 46; i++) { var tx = x + r() * w, ty = base + 2 + r() * 12, tr = 7 + r() * 9; for (j = 0; j < 7; j++) disc(c, tx + (r() - .5) * tr * 1.6, ty - r() * tr, tr * (.45 + r() * .3), j > 4 ? '#4d8a50' : '#2e6a3b'); }
    /* 눈금 말뚝 */
    if (gap) for (i = -6; i <= 6; i++) { var mx = x + w / 2 + i * gap; if (mx < x + 16 || mx > x + w - 16) continue; line(c, mx, y + h - 46, mx, y + h - 34, '#fff', 4); T(c, String(i + 7), mx, y + h - 8, '#fff', 26 * (scaleW || 1), 'center', 900); }
    c.restore(); box(c, x, y, w, h, 14, null, '#dfe8f4', 3);
  }

  /* ---------- 별 사진: 가로 = 하늘의 각도(″). 뒤쪽 별은 늘 같은 자리 ---------- */
  var BGS = (function () { var r = rnd(17), a = [], i; for (i = 0; i < 46; i++) a.push([r(), r(), .9 + r() * r() * 2.4]); return a; })();
  /* marks: [{v: ″ 단위 위치, col, a(투명도), label}] */
  function photo(c, x, y, w, h, o) {
    c.save(); box(c, x, y, w, h, 14); c.clip();
    c.fillStyle = lg(c, x, y, x, y + h, [[0, '#040a18'], [1, '#0d1a33']]); c.fillRect(x, y, w, h);
    BGS.forEach(function (s) { c.globalAlpha = .75; disc(c, x + 8 + s[0] * (w - 16), y + 8 + s[1] * (h - 16), s[2], '#dfe7ff'); }); c.globalAlpha = 1;
    var ax = y + h - (o.ruler ? 46 : 0), sy = y + (ax - y) * .56;
    if (o.ruler) {
      var U = o.U; c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(x, ax, w, 46);
      for (var i = -5; i <= 5; i++) { var v = i * .25, mx = x + w / 2 + v * U; if (Math.abs(v * U) > w / 2 - 6) continue; line(c, mx, ax + 2, mx, ax + (i % 2 ? 9 : 16), '#9fb6d6', i % 2 ? 2 : 3); if (i % 2 === 0) T(c, (v === 0 ? '0' : num(Math.abs(v))) + '″', mx, ax + 42, '#cfe0ff', 26, 'center', 800); }
    }
    (o.marks || []).forEach(function (m) { if (m.v == null) return; star(c, x + w / 2 + m.v * o.U, sy + (m.dy || 0), m.r || 8, m.col, m.a); if (m.label) T(c, m.label, x + w / 2 + m.v * o.U, sy - 24, m.col || '#fff', 30, 'center', 900); });
    c.restore(); box(c, x, y, w, h, 14, null, o.line || '#6f8aad', 3);
    if (o.title) { c.font = '900 30' + F; var tw = c.measureText(o.title).width + 26; box(c, x + 10, y + 10, tw, 44, 10, 'rgba(0,0,0,.72)'); T(c, o.title, x + 23, y + 43, o.tcol || '#fff', 30, 'left', 900); }
  }

  /* ================= 실험 1: 두 자리에서 본 풍선 ================= */
  function createEyes() {
    var S, out = [], done = {};
    var CX = 560, CAMY = 372, UD = 52, US = 62, BTN = { x: 900, y: 316, w: 198, h: 92 };
    function reset() { S = { d: 2, s: 2, drag: null, shot: null, t: 0, msg: '' }; }
    reset();
    function by() { return CAMY - 30 - S.d * UD; }
    function xs() { return [CX - S.s * US, CX + S.s * US]; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(BTN, x, y)) {
          S.shot = { d: S.d, s: S.s }; var v = Math.round(S.s / S.d * 40) / 10; var key = S.d + '-' + S.s;
          if (!done[key]) { done[key] = 1; out.push('<b style="color:#ffd60a">거리 ' + S.d + '칸 · 사진기 간격 ' + S.s * 2 + '칸</b> → 풍선 자리 차이 <b>눈금 ' + num(v) + '칸</b>'); }
          return false;
        }
        if (Math.hypot(x - CX, y - by()) < 70) { S.drag = 'b'; return true; }
        var p = xs(); if (Math.hypot(x - p[1], y - CAMY) < 60) { S.drag = 'r'; return true; }
        if (Math.hypot(x - p[0], y - CAMY) < 60) { S.drag = 'l'; return true; }
        return false;
      },
      move: function (x, y) {
        if (!S.drag) return;
        var d = S.d, s = S.s;
        if (S.drag === 'b') d = Math.max(1, Math.min(4, Math.round((CAMY - 30 - y) / UD)));
        else s = Math.max(1, Math.min(3, Math.round(Math.abs(x - CX) / US)));
        if (d !== S.d || s !== S.s) { S.d = d; S.s = s; S.shot = null; }
      },
      up: function () { S.drag = null; },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        /* 위에서 본 모습 */
        box(c, 12, 10, 1096, 420, 18, lg(c, 0, 10, 0, 430, [[0, '#24452f'], [1, '#1b3324']]), '#4d7a5a', 2);
        var p = xs(), y = by(), i;
        var r = rnd(4); for (i = 0; i < 260; i++) { var gx = 20 + r() * 1080, gy = 70 + r() * 354; line(c, gx, gy, gx + 2, gy - 5 - r() * 4, 'rgba(140,200,140,.28)', 2); }
        var q = rnd(29);
        c.beginPath(); c.moveTo(14, 50); var mx0 = 14, my0 = 34; c.lineTo(mx0, my0); while (mx0 < 1106) { var mx1 = Math.min(1106, mx0 + 90 + q() * 110), my1 = 18 + q() * 26; c.quadraticCurveTo((mx0 + mx1) / 2, Math.min(my0, my1) - 14, mx1, my1); mx0 = mx1; my0 = my1; } c.lineTo(1106, 50); c.closePath(); c.fillStyle = '#5b7f8f'; c.fill();
        for (i = 0; i < 620; i++) { var tx = 24 + q() * 1070, ty = 36 + q() * 16, tr = 3 + q() * 6; disc(c, tx, ty, tr, ['#2b5b38', '#356b42', '#447d4c', '#24503a'][i % 4]); }
        T(c, '아주 먼 산과 나무 (실제로는 훨씬 멀어요)', 570, 78, '#e8f4ea', 30, 'center', 800);
        T(c, '위에서 본 모습', 28, 118, '#cfe8d4', 30, 'left', 900);
        if (S.shot) p.forEach(function (px, k) { var tx = px + (CX - px) * (CAMY - 96) / (CAMY - y); line(c, px, CAMY - 34, tx, 96, k ? '#9fd3ff' : '#ffd60a', 4, [12, 9]); });
        /* 간격 눈금 */
        line(c, p[0], CAMY + 6, p[1], CAMY + 6, 'rgba(255,255,255,.35)', 3, [6, 8]);
        camera(c, p[0], CAMY, 1, null, '#ffd60a'); camera(c, p[1], CAMY, 1, null, '#9fd3ff');
        T(c, '왼쪽', p[0] - 46, CAMY + 14, '#ffd60a', 30, 'right', 900); T(c, '오른쪽', p[1] + 46, CAMY + 14, '#9fd3ff', 30, 'left', 900);
        balloon(c, CX, y, 28);
        var ar = 46 + 3 * Math.sin(S.t * 4); c.setLineDash([8, 8]); c.beginPath(); c.arc(CX, y, ar, 0, TAU); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; c.stroke(); c.setLineDash([]);
        box(c, 862, 100, 236, 116, 14, 'rgba(5,12,10,.82)');
        T(c, '풍선 ' + S.d + '칸 앞', 980, 146, '#fff', 34, 'center', 900); T(c, '간격 ' + S.s * 2 + '칸', 980, 196, '#cfe0ff', 34, 'center', 900);
        btn(c, BTN, '사진 찍기', !S.shot);
        /* 두 사진 */
        [0, 1].forEach(function (k) {
          var x = 12 + k * 556, y0 = 444, w = 540, h = 304, col = k ? '#9fd3ff' : '#ffd60a', gap = 38;
          if (S.shot) {
            farView(c, x, y0, w, h, gap);
            var v = (k ? -1 : 1) * S.shot.s / S.shot.d * 2; /* 눈금 칸: 왼쪽에서 보면 오른쪽으로 */
            var br = 62 / (S.shot.d * .45 + .55);
            balloon(c, x + w / 2 + v * gap, y0 + 140, br, true);
          } else {
            box(c, x, y0, w, h, 14, '#152234', '#55688a', 3);
            T(c, '?', x + w / 2, y0 + 200, 'rgba(255,255,255,.35)', 96, 'center', 900);
          }
          box(c, x + 12, y0 + 12, 300, 46, 10, 'rgba(0,0,0,.72)'); T(c, (k ? '오른쪽' : '왼쪽') + ' 사진기 사진', x + 162, y0 + 46, col, 30, 'center', 900, 284);
        });
      }
    };
  }

  /* ================= 실험 2: 지구를 옮기며 별 사진 찍기 ================= */
  function createOrbit() {
    var S, out = [], done = {};
    var SX = 300, SY = 652, R = 84, UD = 116, BTN = { x: 14, y: 14, w: 214, h: 80 }, U = 190;
    function reset() { S = { i: 2, d: 2, drag: null, shots: [], t: 0, msg: '', mt: 0 }; }
    reset();
    function epos(i) { var a = i * TAU / 12; return { x: SX + R * Math.cos(a), y: SY - R * Math.sin(a) }; }
    function starY(d) { return SY - d * UD; }
    function val(i, d) { return -Math.cos(i * TAU / 12) / d; } /* 사진 속 별의 자리(″), 왼쪽에서 보면 + */
    function say(m) { S.msg = m; S.mt = 3.2; }
    function months(a, b) { var m = Math.abs(a - b); return Math.min(m, 12 - m); }
    function shoot() {
      if (S.i === 9) { say('지금은 별이 태양 쪽에 있어 밤에 볼 수 없어요'); return; }
      if (S.shots.length >= 2) S.shots = [];
      if (S.shots.length === 1 && S.shots[0].i === S.i) { say('지구를 다른 자리로 옮긴 뒤 찍어요'); return; }
      S.shots.push({ i: S.i });
      if (S.shots.length === 2) {
        var a = S.shots[0].i, b = S.shots[1].i, m = months(a, b), diff = Math.abs(val(a, S.d) - val(b, S.d));
        var good = (a === 0 && b === 6) || (a === 6 && b === 0);
        if (good) done[S.d] = 1;
        out.push('<b style="color:#ffd60a">별 ' + S.d + '칸</b> · ' + (good ? '㉠·㉡ (6개월 간격)' : m + '개월 간격') + ' → 사진 속 자리 차이 <b>' + num(diff) + '″</b>' + (good ? '' : ' <span style="opacity:.75">(㉠·㉡이 아니에요)</span>'));
      }
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(BTN, x, y)) { shoot(); return false; }
        var e = epos(S.i);
        if (Math.hypot(x - e.x, y - e.y) < 52) { S.drag = 'e'; return true; }
        if (Math.hypot(x - SX, y - starY(S.d)) < 56) { S.drag = 's'; return true; }
        return false;
      },
      move: function (x, y) {
        if (S.drag === 'e') { if (Math.hypot(x - SX, y - SY) < 16) return; var a = Math.atan2(SY - y, x - SX); S.i = (Math.round(a / (TAU / 12)) + 12) % 12; }
        else if (S.drag === 's') { var d = Math.max(1, Math.min(5, Math.round((SY - y) / UD))); if (d !== S.d) { S.d = d; S.shots = []; } }
      },
      up: function () { S.drag = null; },
      step: function (dt) { S.t += dt; if (S.mt > 0) { S.mt -= dt; if (S.mt <= 0) S.msg = ''; } },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        c.save(); box(c, 0, 0, 598, 760, 18); c.clip(); c.drawImage(sky(598, 760, 7, false), 0, 0);
        var sy = starY(S.d), e = epos(S.i), k;
        /* 거리 눈금 */
        line(c, SX, SY - 40, SX, starY(5), 'rgba(255,255,255,.16)', 2, [4, 10]);
        for (k = 1; k <= 5; k++) { line(c, SX + 186, starY(k), SX + 216, starY(k), 'rgba(207,224,255,.6)', 3); T(c, k + '칸', SX + 232, starY(k) + 11, '#cfe0ff', 30, 'left', 800); }
        T(c, '태양에서', SX + 232, starY(5) - 38 < 40 ? 34 : starY(5) - 38, '#cfe0ff', 28, 'center', 800);
        c.beginPath(); c.arc(SX, SY, R, 0, TAU); c.strokeStyle = 'rgba(190,210,255,.55)'; c.lineWidth = 2.5; c.setLineDash([6, 8]); c.stroke(); c.setLineDash([]);
        /* 찍은 자리와 보는 방향: 찍은 뒤에만 */
        S.shots.forEach(function (s, n) { var p = epos(s.i), col = n ? '#9fd3ff' : '#ffd60a', t = (p.y - 6) / (p.y - sy); line(c, p.x, p.y, p.x + (SX - p.x) * t, 6, col, 3.5, [12, 8]); disc(c, p.x, p.y, 8, col); });
        sun(c, SX, SY, 26, S.t);
        [[0, '㉠', 40, 0], [6, '㉡', -40, 0]].forEach(function (m) { var p = epos(m[0]); disc(c, p.x, p.y, 7, '#fff'); T(c, m[1], p.x + m[2], p.y + 14 + m[3], '#fff', 40, 'center', 900); });
        star(c, SX, sy, 11, '#ffe9a8'); c.setLineDash([6, 7]); c.beginPath(); c.arc(SX, sy, 34 + 2 * Math.sin(S.t * 4), 0, TAU); c.strokeStyle = 'rgba(255,233,168,.75)'; c.lineWidth = 2.5; c.stroke(); c.setLineDash([]);
        T(c, '별', SX - 56, sy + 12, '#ffe9a8', 34, 'center', 900);
        earth(c, e.x, e.y, 25, SX, SY);
        T(c, '지구', e.x + (e.x >= SX ? 0 : 0), e.y + (e.y > SY ? -36 : 58), '#cfe0ff', 30, 'center', 900);
        T(c, '태양', SX - 196, SY - 56, '#ffd84d', 30, 'center', 900); line(c, SX - 160, SY - 58, SX - 24, SY - 12, 'rgba(255,216,77,.6)', 2);
        T(c, '위에서 본 모습', 18, 742, '#cfe0ff', 28, 'left', 900);
        btn(c, BTN, '사진 찍기', S.shots.length < 2);
        if (S.msg) { box(c, 20, 104, 558, 58, 12, 'rgba(0,0,0,.85)', '#ffd60a', 2); T(c, S.msg, 299, 143, '#ffd60a', 30, 'center', 800, 540); }
        c.restore();
        /* 사진 두 장 + 겹친 사진 */
        [0, 1].forEach(function (n) {
          var y = 8 + n * 226, s = S.shots[n], col = n ? '#9fd3ff' : '#ffd60a';
          photo(c, 610, y, 500, 214, { U: U, ruler: false, title: '사진 ' + (n + 1), tcol: col, line: col, marks: s ? [{ v: val(s.i, S.d), col: '#ffe9a8' }] : [] });
          if (!s) T(c, '아직 안 찍었어요', 860, y + 122, 'rgba(255,255,255,.6)', 34, 'center', 800);
        });
        var two = S.shots.length === 2, va = two ? val(S.shots[0].i, S.d) : 0, vb = two ? val(S.shots[1].i, S.d) : 0;
        photo(c, 610, 462, 500, 290, { U: U, ruler: true, title: '두 사진 겹치기', marks: two ? [{ v: va, col: '#ffd60a' }, { v: vb, col: '#9fd3ff' }] : [] });
        if (two && Math.abs(va - vb) > .01) {
          var x1 = 860 + Math.min(va, vb) * U, x2 = 860 + Math.max(va, vb) * U, yy = 666;
          line(c, x1, yy, x2, yy, '#fff', 4); line(c, x1, yy - 12, x1, yy + 12, '#fff', 4); line(c, x2, yy - 12, x2, yy + 12, '#fff', 4);
          box(c, 786, 532, 148, 48, 10, 'rgba(0,0,0,.85)', '#fff', 2); T(c, num(x2 > x1 ? Math.abs(va - vb) : 0) + '″', 860, 568, '#fff', 36, 'center', 900);
        } else if (!two) T(c, '두 장을 찍으면 겹쳐져요', 860, 626, 'rgba(255,255,255,.6)', 32, 'center', 800);
        else T(c, '차이 0″', 860, 560, '#fff', 36, 'center', 900);
      }
    };
  }

  /* ================= 실험 3: 별의 자리 찾기 ================= */
  function createPlace() {
    var STARS = [{ n: '가', d: 2 }, { n: '나', d: 5 }, { n: '다', d: 1 }];
    var S, out = [], best = 0, X0 = 500, UD = 116, ROW = [24, 242, 460], BTN = { x: 760, y: 672, w: 340, h: 76 }, U = 150;
    function reset() { S = { at: [0, 0, 0], res: null, drag: -1, dx: 0, t: 0, msg: '' }; }
    reset();
    function xOf(i) { return S.at[i] ? X0 + S.at[i] * UD : 410; }
    function pair(d) { return [{ v: 1 / d, col: '#ffd60a', r: 7 }, { v: -1 / d, col: '#9fd3ff', r: 7 }]; }
    return {
      reset: reset,
      info: function () { return { n: best }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(BTN, x, y)) {
          if (S.at.indexOf(0) >= 0) { S.msg = '세 별을 모두 거리 줄에 놓아요'; return false; }
          S.res = STARS.map(function (s, i) { return S.at[i] === s.d; });
          var n = S.res.filter(Boolean).length; best = Math.max(best, n);
          out.push('<b style="color:#ffd60a">확인</b> ' + STARS.map(function (s, i) { return s.n + ' ' + S.at[i] + '칸 ' + (S.res[i] ? '○' : '✕'); }).join(' · '));
          S.msg = n === 3 ? '세 별 모두 맞아요!' : n + '개 맞았어요. ✕ 별을 다시 옮겨요'; return false;
        }
        for (var i = 0; i < 3; i++) if (Math.hypot(x - xOf(i), y - (ROW[i] + 100)) < 58) { S.drag = i; S.dx = x; return true; }
        return false;
      },
      move: function (x) { if (S.drag >= 0) S.dx = x; },
      up: function () {
        if (S.drag < 0) return; var i = S.drag, k = Math.round((S.dx - X0) / UD); S.drag = -1;
        var v = k < 1 ? (S.dx > X0 + 40 ? 1 : 0) : Math.min(5, k);
        if (v !== S.at[i]) { S.at[i] = v; S.res = null; S.msg = ''; }
      },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        STARS.forEach(function (s, i) {
          var y = ROW[i], ok = S.res ? S.res[i] : null, k;
          box(c, 10, y - 14, 1100, 210, 18, '#13223a', ok == null ? '#3d5478' : ok ? '#7cf29a' : '#ff9d8f', ok == null ? 2 : 4);
          photo(c, 22, y - 2, 340, 186, { U: U, ruler: true, title: '별 ' + s.n, marks: pair(s.d) });
          var ly = y + 100;
          line(c, X0, ly, X0 + 5 * UD + 20, ly, '#6f8aad', 4);
          earth(c, X0, ly, 22, X0 - 60, ly);
          for (k = 1; k <= 5; k++) { line(c, X0 + k * UD, ly - 12, X0 + k * UD, ly + 12, '#cfe0ff', 3); T(c, k + '칸', X0 + k * UD, ly + 58, '#cfe0ff', 30, 'center', 800); }
          T(c, '지구·태양', X0, ly + 58, '#9fd3ff', 28, 'center', 800);
          var sx = S.drag === i ? Math.max(390, Math.min(X0 + 5 * UD, S.dx)) : xOf(i);
          if (!S.at[i] && S.drag !== i) { c.setLineDash([7, 7]); c.beginPath(); c.arc(410, ly, 36 + 2 * Math.sin(S.t * 4), 0, TAU); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke(); c.setLineDash([]); }
          star(c, sx, ly, 11, '#ffe9a8'); T(c, s.n, sx, ly - 34, '#ffe9a8', 36, 'center', 900);
          if (ok === true) T(c, '○ 맞아요', 1096, y + 30, '#7cf29a', 34, 'right', 900);
          if (ok === false) T(c, '✕ ' + S.at[i] + '칸이면 ' + num(2 / S.at[i]) + '″ 벌어져요', 1096, y + 30, '#ff9d8f', 32, 'right', 900);
        });
        T(c, S.msg || '별을 끌어 알맞은 거리에 놓아요', 24, 722, S.msg ? '#ffd60a' : '#cfe0ff', 34, 'left', 900, 710);
        btn(c, BTN, '확인하기', true);
      }
    };
  }

  window.SR1 = { T: T, box: box, lg: lg, rg: rg, rnd: rnd, disc: disc, line: line, num: num, sky: sky, star: star, earth: earth, sun: sun, balloon: balloon, camera: camera, farView: farView, photo: photo, createEyes: createEyes, createOrbit: createOrbit, createPlace: createPlace };
})();
