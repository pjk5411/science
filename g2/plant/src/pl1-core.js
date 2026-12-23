/* 식물과 에너지 1차시 「식물이 양분을 만드는 일」 · 그림 도구와 실험 (전역 PL1)
   과학 약속
   - 빛은 물질이 아니라 에너지다. 광합성의 재료가 되는 물질은 이산화 탄소와 물이다.
   - 빛이 없을 때 밀폐 용기 속 이산화 탄소가 그대로이거나 줄지 않는다(식물도 숨을 쉬므로 조금 늘어날 수 있다).
   - 녹말 확인 실험의 잎은 미리 어두운 곳에 두어 원래 있던 녹말을 없앤 것으로 한다. 에탄올은 물중탕으로만 데운다.
   - 버드나무 질량은 헬몬트의 기록(반올림한 값), 이산화 탄소 수치와 걸리는 시간은 예시이며 빠르게 보여 준다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, F = 'Pretendard Variable, Pretendard, system-ui';
  function T(c, s, x, y, col, px, al, wt, max) { c.font = (wt || 800) + ' ' + (px || 30) + 'px ' + F; c.textAlign = al || 'center'; c.fillStyle = col || '#fff'; var w = c.measureText(s).width; if (max && w > max) { c.save(); c.translate(x, y); c.scale(max / w, 1); c.fillText(s, 0, 0); c.restore(); } else c.fillText(s, x, y); }
  function box(c, x, y, w, h, r, fill, line, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = lw || 2; c.stroke(); } }
  function lg(c, x1, y1, x2, y2, st) { var g = c.createLinearGradient(x1, y1, x2, y2); for (var i = 0; i < st.length; i++) g.addColorStop(st[i][0], st[i][1]); return g; }
  function rnd(seed) { var s = seed || 1; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function btn(c, b, label, on, col, off) { box(c, b.x, b.y, b.w, b.h, 18, off ? '#2a3340' : (on ? (col || '#0a84ff') : '#27364d'), off ? '#55606e' : '#9fb6d6', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 11, off ? '#8b95a3' : '#fff', 31, 'center', 800, b.w - 20); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }

  /* ---------- 잎 (시금칫잎 모양) : (x,y) = 잎자루 끝, ang = 잎끝 방향 ---------- */
  var GREEN = { a: '#8fd062', b: '#3f9a3a', c: '#1f6a2b', v: 'rgba(214,245,170,.8)' };
  var PALE = { a: '#f4f1d8', b: '#e4dfbb', c: '#c9c299', v: 'rgba(150,140,100,.55)' };
  var BLUE = { a: '#4a5aa8', b: '#232f70', c: '#121a48', v: 'rgba(150,165,225,.45)' };
  var IOD = { a: '#ecd28a', b: '#cf9f45', c: '#a2722a', v: 'rgba(120,85,30,.5)' };
  function half(u, W) { return W * .5 * Math.pow(Math.sin(Math.PI * Math.pow(u, .72)), .85) * (1 + .035 * Math.sin(u * 26)); }
  function leafPath(c, L, W, P) {
    var i, u; c.beginPath(); c.moveTo(P, 0);
    for (i = 1; i <= 30; i++) { u = i / 30; c.lineTo(P + u * L, -half(u, W) - Math.sin(u * 3.1) * W * .02); }
    for (i = 29; i >= 0; i--) { u = i / 30; c.lineTo(P + u * L, half(u, W) * .94); }
    c.closePath();
  }
  function leaf(c, x, y, L, W, ang, o) {
    o = o || {}; var C = o.col || GREEN, P = o.noStem ? 0 : L * .2, i;
    c.save(); c.translate(x, y); c.rotate(ang);
    if (P) { c.strokeStyle = C === GREEN ? '#69a84a' : C.b; c.lineCap = 'round'; c.lineWidth = Math.max(3, W * .075); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(P * .6, W * .06, P + L * .06, 0); c.stroke(); }
    if (o.shadow) { c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 12; c.shadowOffsetY = 6; }
    leafPath(c, L, W, P); c.fillStyle = lg(c, P, -W * .5, P + L * .3, W * .5, [[0, C.a], [.5, C.b], [1, C.c]]); c.fill();
    c.shadowColor = 'transparent';
    c.save(); leafPath(c, L, W, P); c.clip();
    c.fillStyle = 'rgba(255,255,255,.10)'; c.beginPath(); c.ellipse(P + L * .45, -W * .22, L * .32, W * .12, -.05, 0, TAU); c.fill();
    c.fillStyle = 'rgba(0,0,0,.10)'; c.fillRect(P, 0, L, W);
    if (o.vari) { /* 무늬 잎: 가장자리는 희고 안쪽만 초록 */
      c.fillStyle = 'rgba(248,246,218,.97)'; c.fillRect(P - 4, -W, L + 8, W * 2);
      c.beginPath(); for (i = 0; i <= 60; i++) { var a = i / 60 * TAU, k = 1 + .09 * Math.sin(a * 7) + .05 * Math.sin(a * 13 + 1); c[i ? 'lineTo' : 'moveTo'](P + L * .47 + Math.cos(a) * L * .36 * k, Math.sin(a) * W * .26 * k); }
      c.fillStyle = lg(c, P, -W * .3, P + L * .3, W * .3, [[0, C.a], [.5, C.b], [1, C.c]]); c.fill();
    }
    c.strokeStyle = C.v; c.lineCap = 'round';
    for (i = 1; i <= 6; i++) {
      var bx = P + L * (i * .125), s;
      for (s = -1; s <= 1; s += 2) { c.lineWidth = Math.max(1, W * .022 * (1 - i * .1)); c.beginPath(); c.moveTo(bx, 0); c.quadraticCurveTo(bx + L * .1, s * W * .14, bx + L * .2, s * W * .4); c.stroke(); c.lineWidth = Math.max(.6, W * .007); c.beginPath(); c.moveTo(bx + L * .07, s * W * .1); c.quadraticCurveTo(bx + L * .15, s * W * .13, bx + L * .19, s * W * .2); c.stroke(); }
    }
    c.lineWidth = Math.max(1.6, W * .04); c.beginPath(); c.moveTo(P, 0); c.quadraticCurveTo(P + L * .5, -W * .03, P + L * .93, 0); c.stroke();
    c.restore();
    leafPath(c, L, W, P); c.strokeStyle = 'rgba(10,45,18,.55)'; c.lineWidth = Math.max(1, W * .012); c.stroke();
    c.restore();
  }

  /* ---------- 검정말 : (x,y) = 줄기 아래 끝, h = 길이. 가는 잎이 마디마다 돌려남 ---------- */
  function sprig(c, x, y, h, t, o) {
    o = o || {}; var C = o.col || GREEN, n = Math.round(h / 17), i, k, pts = [];
    for (i = 0; i <= n; i++) { var u = i / n; pts.push([x + Math.sin(u * 3.4 + (o.ph || 0)) * h * .035 + Math.sin(t * 1.3 + u * 3) * 2 * u, y - u * h]); }
    function whorl(i, back) {
      var p = pts[i], u = i / n, len = h * .15 * (1 - u * .45), w = len * .17, list = back ? [-2.55, -.6, -1.57] : [-2.95, -.2, -2.15, -1.0];
      for (k = 0; k < list.length; k++) {
        var a = list[k] + Math.sin(i * 7 + k * 3) * .16 + (back ? 0 : .05), l = len * (.85 + .25 * Math.abs(Math.sin(i * 3 + k)));
        if (!back && k > 1) l *= .72;
        c.save(); c.translate(p[0], p[1]); c.rotate(a);
        c.fillStyle = back ? C.c : lg(c, 0, -w, l, w, [[0, C.c], [.45, C.b], [1, C.a]]);
        c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * .45, -w, l, -w * .1); c.quadraticCurveTo(l * .45, w * .9, 0, 0); c.fill();
        if (!back) { c.strokeStyle = C.v; c.lineWidth = .8; c.beginPath(); c.moveTo(2, 0); c.lineTo(l * .82, -w * .1); c.stroke(); }
        c.restore();
      }
    }
    for (i = 1; i <= n; i++) whorl(i, true);
    c.strokeStyle = C.b; c.lineWidth = Math.max(3, h * .016); c.lineCap = 'round'; c.beginPath(); pts.forEach(function (p, j) { c[j ? 'lineTo' : 'moveTo'](p[0], p[1]); }); c.stroke();
    for (i = 1; i <= n; i++) whorl(i, false);
    var tip = pts[n]; for (k = -2; k <= 2; k++) { c.save(); c.translate(tip[0], tip[1]); c.rotate(-1.57 + k * .32); c.fillStyle = C.a; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(h * .03, -4, h * .065, 0); c.quadraticCurveTo(h * .03, 4, 0, 0); c.fill(); c.restore(); }
  }

  /* ---------- 유리 ---------- */
  function tubePath(c, x, y, w, h) { c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w / 2, y + h - w / 2); c.arc(x, y + h - w / 2, w / 2, Math.PI, 0, true); c.lineTo(x + w / 2, y); }
  function tube(c, x, y, w, h, liquid, inner, level, stopper) {
    var ly = y + h * (1 - (level || .86));
    c.save(); tubePath(c, x, y, w, h); c.clip();
    c.fillStyle = liquid || 'rgba(140,200,255,.22)'; c.fillRect(x - w / 2, ly, w, h - (ly - y));
    if (inner) inner();
    c.fillStyle = lg(c, x - w / 2, 0, x + w / 2, 0, [[0, 'rgba(255,255,255,.28)'], [.16, 'rgba(255,255,255,.05)'], [.8, 'rgba(255,255,255,0)'], [.92, 'rgba(255,255,255,.18)'], [1, 'rgba(255,255,255,.05)']]); c.fillRect(x - w / 2, y, w, h);
    c.strokeStyle = 'rgba(230,245,255,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - w / 2, ly); c.quadraticCurveTo(x, ly + 7, x + w / 2, ly); c.stroke();
    c.restore();
    tubePath(c, x, y, w, h); c.strokeStyle = 'rgba(225,240,255,.85)'; c.lineWidth = 3.5; c.stroke();
    c.beginPath(); c.ellipse(x, y, w / 2 + 3, 6, 0, 0, TAU); c.stroke();
    if (stopper) { c.fillStyle = lg(c, x - w / 2, 0, x + w / 2, 0, [[0, '#7a5138'], [.4, '#b9855c'], [1, '#6a432e']]); c.beginPath(); c.moveTo(x - w / 2 - 2, y - 24); c.lineTo(x + w / 2 + 2, y - 24); c.lineTo(x + w / 2 - 5, y + 14); c.lineTo(x - w / 2 + 5, y + 14); c.closePath(); c.fill(); }
  }
  function foil(c, x, y, w, h) {
    var r = rnd(7), i;
    c.save(); c.beginPath(); c.moveTo(x - w / 2, y); for (i = 1; i <= 6; i++) c.lineTo(x - w / 2 + w * i / 6, y + (i % 2 ? -7 : 2)); c.lineTo(x + w / 2 + 2, y + h - w * .35); c.quadraticCurveTo(x + w * .4, y + h + 6, x, y + h + 7); c.quadraticCurveTo(x - w * .4, y + h + 6, x - w / 2 - 2, y + h - w * .35); c.closePath();
    c.fillStyle = lg(c, x - w / 2, 0, x + w / 2, 0, [[0, '#767d86'], [.22, '#e9edf2'], [.45, '#a6adb7'], [.68, '#f7f9fb'], [1, '#70777f']]); c.fill(); c.clip();
    for (i = 0; i < 40; i++) { var px = x - w / 2 + r() * w, py = y + r() * h; c.strokeStyle = r() > .5 ? 'rgba(255,255,255,.55)' : 'rgba(70,80,95,.4)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(px, py); c.lineTo(px + (r() - .5) * 36, py + (r() - .5) * 26); c.stroke(); }
    c.restore();
  }

  /* ---------- 버드나무 : (x,y) = 밑동, s = 0(어린나무)~1(5년 뒤) ---------- */
  function willow(c, x, y, s, t) {
    var H = 120 + 250 * s, tw = 7 + 30 * s, r = rnd(11), i, k;
    var bark = lg(c, x - tw, 0, x + tw, 0, [[0, '#3d2a1d'], [.45, '#8a6647'], [.7, '#6c4d35'], [1, '#33231a']]);
    c.fillStyle = bark; c.beginPath(); c.moveTo(x - tw * 1.5, y); c.bezierCurveTo(x - tw * .7, y - H * .1, x - tw * .55, y - H * .3, x - tw * .35, y - H * .62); c.lineTo(x + tw * .35, y - H * .62); c.bezierCurveTo(x + tw * .5, y - H * .3, x + tw * .7, y - H * .1, x + tw * 1.5, y); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(30,18,10,.55)'; c.lineWidth = 1.4; for (i = 0; i < 14 * s + 3; i++) { var bx = x + (r() - .5) * tw * 1.1, by = y - r() * H * .42; c.beginPath(); c.moveTo(bx, by); c.quadraticCurveTo(bx + (r() - .5) * 7, by - 10, bx + (r() - .5) * 4, by - 16 - r() * 14); c.stroke(); }
    var ends = [], nb = 7;
    for (i = 0; i < nb; i++) {
      var u = i / (nb - 1) - .5, ex = x + u * H * .92, ey = y - H * (.93 - u * u * .75) - (i % 2) * 14 * s, sy = y - H * (.45 + .14 * (1 - Math.abs(u) * 2));
      c.strokeStyle = bark; c.lineCap = 'round'; c.lineWidth = Math.max(2, tw * .34); c.beginPath(); c.moveTo(x, sy); c.quadraticCurveTo(x + u * H * .3, ey - H * .04, ex, ey); c.stroke();
      ends.push([ex, ey], [(x + ex) / 2 + u * H * .1, ey - H * .03]);
    }
    var per = Math.round(3 + 4 * s);
    for (k = 0; k < 2; k++) for (i = 0; i < ends.length; i++) for (var j = 0; j < per; j++) {
      if ((i + j) % 2 !== k) continue;
      var p = ends[i], x0 = p[0] + (r() - .5) * H * .17, y0 = p[1] + (r() - .5) * H * .06, len = H * (.16 + r() * .26), sw = Math.sin(t * 1.1 + i + j * .7) * (3 + 5 * s), dx = (x0 - x) * .08 + sw;
      var cx1 = x0 + dx * .2, cy1 = y0 - H * .03, x2 = x0 + dx, y2 = Math.min(y - 14, y0 + len);
      c.strokeStyle = k ? '#8fbf4f' : '#587f2f'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(p[0], p[1]); c.quadraticCurveTo(cx1, cy1, x0, y0); c.quadraticCurveTo(x0 + dx * .2, (y0 + y2) / 2, x2, y2); c.stroke();
      c.fillStyle = k ? (j % 3 ? '#9ccc58' : '#b7dc74') : (j % 3 ? '#5f8f34' : '#729f3c');
      var ll = 8 + 7 * s;
      for (var m = 1; m <= 7; m++) { var q = m / 8, lx = x0 + dx * (.4 * q * (1 - q) + q * q), ly = y0 + (y2 - y0) * q; for (var sd = -1; sd <= 1; sd += 2) { c.save(); c.translate(lx, ly); c.rotate(1.57 - sd * (.55 + .2 * Math.sin(m + i))); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(ll * .5, -ll * .18, ll, 0); c.quadraticCurveTo(ll * .5, ll * .18, 0, 0); c.fill(); c.restore(); } }
    }
  }
  /* 큰 나무 통 화분 : 윗변 가운데 (x,y) */
  function barrel(c, x, y, w, h) {
    var i, r = rnd(5);
    c.fillStyle = lg(c, x - w / 2, 0, x + w / 2, 0, [[0, '#4a2f1c'], [.3, '#a8774a'], [.55, '#8d603a'], [1, '#3d2717']]);
    c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y); c.lineTo(x + w * .4, y + h); c.quadraticCurveTo(x, y + h + 12, x - w * .4, y + h); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(40,22,10,.6)'; c.lineWidth = 2; for (i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(x + i * w / 8, y); c.lineTo(x + i * w * .8 / 8, y + h + 4); c.stroke(); }
    [[.2, .97], [.78, .85]].forEach(function (v) { var yy = y + h * v[0], ww = w * (1 - .2 * v[0]); c.strokeStyle = lg(c, x - ww / 2, 0, x + ww / 2, 0, [[0, '#2b2f36'], [.35, '#9aa2ad'], [1, '#24272d']]); c.lineWidth = 13; c.beginPath(); c.moveTo(x - ww / 2, yy); c.quadraticCurveTo(x, yy + 10, x + ww / 2, yy); c.stroke(); });
    c.fillStyle = '#4b3424'; c.beginPath(); c.ellipse(x, y, w / 2 - 6, 17, 0, 0, TAU); c.fill();
    for (i = 0; i < 110; i++) { var a = r() * TAU, d = Math.sqrt(r()); c.fillStyle = ['#6b4a31', '#32221a', '#8a6645'][i % 3]; c.beginPath(); c.arc(x + Math.cos(a) * d * (w / 2 - 14), y + Math.sin(a) * d * 13, 1.5 + r() * 2.5, 0, TAU); c.fill(); }
  }
  function drop(c, x, y, r, col) { c.fillStyle = col || '#7cc4ff'; c.beginPath(); c.moveTo(x, y - r * 1.8); c.bezierCurveTo(x + r * .3, y - r, x + r, y - r * .5, x + r, y); c.arc(x, y, r, 0, Math.PI); c.bezierCurveTo(x - r, y - r * .5, x - r * .3, y - r, x, y - r * 1.8); c.fill(); }
  function wcan(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k); c.rotate(-.35);
    var m = lg(c, -55, 0, 55, 0, [[0, '#4d6270'], [.4, '#c2d3de'], [1, '#46596a']]);
    c.strokeStyle = m; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(-45, 20); c.lineTo(-112, -28); c.stroke();
    c.lineWidth = 9; c.beginPath(); c.arc(8, -38, 42, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); c.beginPath(); c.arc(52, 0, 30, -1.3, 1.4); c.stroke();
    box(c, -52, -40, 104, 84, 14, m, '#2f404d', 2);
    c.fillStyle = m; c.save(); c.translate(-116, -31); c.rotate(.62); c.fillRect(-8, -18, 14, 36); c.restore();
    c.restore();
  }
  /* 창밖 햇빛 */
  function sun(c, x, y, r, t) {
    var g = c.createRadialGradient(x, y, r * .5, x, y, r * 3.4); g.addColorStop(0, 'rgba(255,231,140,.65)'); g.addColorStop(1, 'rgba(255,231,140,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 3.4, 0, TAU); c.fill();
    g = c.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r); g.addColorStop(0, '#fffbe0'); g.addColorStop(1, '#ffc629'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
  }
  function ledLamp(c, x, y, on) {
    if (on) { var g = c.createRadialGradient(x, y + 20, 10, x, y + 190, 290); g.addColorStop(0, 'rgba(255,246,190,.55)'); g.addColorStop(1, 'rgba(255,246,190,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x - 80, y + 18); c.lineTo(x + 80, y + 18); c.lineTo(x + 210, y + 360); c.lineTo(x - 210, y + 360); c.fill(); }
    box(c, x - 92, y - 22, 184, 40, 12, lg(c, 0, y - 22, 0, y + 18, [[0, '#d5dbe2'], [1, '#707a86']]), '#333b45', 2);
    for (var i = 0; i < 7; i++) { c.fillStyle = on ? '#fff6b0' : '#8a8f7a'; c.beginPath(); c.arc(x - 66 + i * 22, y + 18, 8, 0, Math.PI); c.fill(); }
  }

  /* ================= 실험 1: 버드나무의 5년 ================= */
  function createWillow() {
    var S, out = [], TR = { x: 90, y: 700, w: 560 }, BT = { x: 760, y: 440, w: 320, h: 74 };
    var seen = {};
    function reset() { S = { s: 0, drag: false, t: 0, pour: 0 }; }
    reset();
    function weigh() { var at = S.s < .02 ? 0 : S.s > .98 ? 5 : -1; if (at < 0) return; if (!seen[at]) { seen[at] = 1; out.push(at ? '<b>5년 뒤</b> · 버드나무 76.7 kg · 마른 흙 90.6 kg' : '<b>처음</b> · 버드나무 2.2 kg · 마른 흙 90.7 kg'); } S.w = at; }
    return {
      reset: function () { seen = {}; reset(); },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) { if (inb(BT, x, y)) { weigh(); return false; } if (y > TR.y - 55 && x > TR.x - 40 && x < TR.x + TR.w + 40) { S.drag = true; this.move(x, y); return true; } return false; },
      move: function (x) { if (!S.drag) return; var s = Math.max(0, Math.min(1, (x - TR.x) / TR.w)); if (s > .96) s = 1; if (s < .04) s = 0; if (s !== S.s) S.pour = .7; S.s = s; if (s > .001 && s < .999) S.w = undefined; if ((S.w === 0 && s) || (S.w === 5 && s < 1)) S.w = undefined; },
      up: function () { S.drag = false; },
      step: function (dt) { S.t += dt; if (S.pour > 0) S.pour -= dt; },
      draw: function (c) {
        c.fillStyle = lg(c, 0, 0, 0, 760, [[0, '#22405e'], [.72, '#15283c'], [1, '#0c1824']]); c.fillRect(0, 0, 1120, 760);
        c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(0, 622, 700, 8);
        barrel(c, 360, 500, 300, 122);
        willow(c, 360, 500, S.s, S.t);
        if (S.pour > 0 || S.s === 0) { wcan(c, 590, 420, .9); for (var i = 0; i < 5; i++) { var f = (S.t * 1.6 + i * .2) % 1; drop(c, 488 - f * 26 + i * 3, 408 + f * 80, 5); } }
        T(c, '빗물·물만 줬어요', 620, 512, '#9fd3ff', 30);
        box(c, 730, 40, 360, 370, 20, 'rgba(8,14,22,.75)', '#7e93ad', 3);
        T(c, '저울에 잰 값', 910, 92, '#ffd60a', 36);
        var w = S.w;
        [['버드나무', w === undefined ? '? kg' : (w ? '76.7 kg' : '2.2 kg')], ['마른 흙', w === undefined ? '? kg' : (w ? '90.6 kg' : '90.7 kg')]].forEach(function (v, i) { var y = 112 + i * 106; box(c, 756, y, 308, 96, 14, '#0f2a1f', '#3f7a5c', 2); T(c, v[0], 910, y + 34, '#cfe8da', 28); T(c, v[1], 910, y + 80, '#8effb4', 48, 'center', 900); });
        if (seen[0] && seen[5]) { T(c, '나무 +74.5 kg', 910, 352, '#fff', 30); T(c, '흙은 겨우 −0.1 kg', 910, 392, '#ffb4a8', 26); }
        var ok = S.s === 0 || S.s === 1;
        btn(c, BT, '무게 재기', ok, '#0a84ff', !ok);
        if (!ok) T(c, '중간에는 재지 않았어요', 920, 556, '#aab6c6', 27, 'center', 700);
        box(c, TR.x, TR.y - 7, TR.w, 14, 7, '#33475f'); box(c, TR.x, TR.y - 7, Math.max(14, TR.w * S.s), 14, 7, '#6fbf4a');
        var hx = TR.x + TR.w * S.s; c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(hx, TR.y, 30, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 4; c.stroke(); T(c, '↔', hx, TR.y + 10, '#000', 30);
        T(c, '처음', TR.x, TR.y - 40, '#fff', 30); T(c, '5년 뒤', TR.x + TR.w, TR.y - 40, '#fff', 30); T(c, '손잡이를 끌어 시간을 보내요', TR.x + TR.w / 2, TR.y + 58, 'rgba(255,255,255,.6)', 26, 'center', 700);
      }
    };
  }

  /* ================= 실험 2: 밀폐 용기 속 이산화 탄소 ================= */
  function createCO2() {
    var S, out = [], seen = {}, hist = [], DUR = 10;
    var B1 = { x: 660, y: 566, w: 214, h: 76 }, B2 = { x: 890, y: 566, w: 214, h: 76 }, SW = { x: 440, y: 566, w: 190, h: 76 };
    function home(i) { return { x: 42 + i * 92, y: 706 }; }
    function reset() { S = { lv: [0, 1, 2, 3].map(function (i) { var h = home(i); return { x: h.x, y: h.y, in: false }; }), drag: null, led: false, run: false, m: 0, v: 600, cur: null, t: 0, used: false, msg: '' }; }
    reset();
    function count() { return S.lv.filter(function (l) { return l.in; }).length; }
    function start() {
      if (S.run) return;
      if (S.used) { S.msg = '먼저 [환기하기]를 눌러요'; return; }
      S.run = true; S.m = 0; S.msg = ''; S.cur = { led: S.led, mixed: false, n: count(), p: [[0, 600]] }; hist.push(S.cur); if (hist.length > 4) hist.shift();
    }
    function done() {
      S.run = false; S.used = true; var r = S.cur, v = Math.round(S.v), d = v - 600;
      var name = r.mixed ? '중간에 LED를 바꿈' : (r.led ? 'LED 켬' : 'LED 끔');
      out.push('<b>' + name + '</b> · 시금칫잎 ' + r.n + '장 · 5분: 600 → ' + v + ' ppm (' + (d < -2 ? '줄었어요' : d > 2 ? '조금 늘었어요' : '그대로') + ')');
      if (!r.mixed && r.n) seen[r.led ? 'on' : 'off'] = 1;
    }
    return {
      reset: function () { seen = {}; hist = []; reset(); },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(SW, x, y)) { S.led = !S.led; if (S.run && S.m > 0) S.cur.mixed = true; else if (S.run) S.cur.led = S.led; return false; }
        if (inb(B1, x, y)) { start(); return false; }
        if (inb(B2, x, y)) { if (!S.run) { S.v = 600; S.used = false; S.msg = ''; } return false; }
        if (S.run) return false;
        for (var i = 3; i >= 0; i--) { var l = S.lv[i]; if (Math.hypot(x - l.x - 30, y - l.y) < 62) { if (S.used) { S.msg = '먼저 [환기하기]를 눌러요'; return false; } S.drag = { l: l, dx: l.x - x, dy: l.y - y }; l.in = false; return true; } }
        return false;
      },
      move: function (x, y) { var d = S.drag; if (d) { d.l.x = Math.max(20, Math.min(1040, x + d.dx)); d.l.y = Math.max(40, Math.min(730, y + d.dy)); } },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null; var l = d.l, i = S.lv.indexOf(l);
        if (l.x + 30 > 60 && l.x + 30 < 430 && l.y > 190 && l.y < 560) { l.in = true; l.x = 96 + i * 66; l.y = 500 - (i % 2) * 34; }
        else { var h = home(i); l.x = h.x; l.y = h.y; }
      },
      step: function (dt) {
        S.t += dt; if (!S.run) return;
        var dm = Math.min(5 - S.m, dt * 5 / DUR), n = S.cur.n; S.m += dm; S.v += (S.led ? -36 : 7) * n / 4 * dm; S.cur.p.push([S.m, S.v]);
        if (S.m >= 4.999) done();
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        /* 어둠상자 */
        box(c, 18, 24, 614, 528, 22, '#050608', '#6b7280', 5);
        box(c, 38, 44, 574, 488, 12, lg(c, 0, 44, 0, 532, [[0, S.led ? '#4a4630' : '#171a20'], [1, S.led ? '#232218' : '#0b0d11']]));
        T(c, '어둠상자 (속이 보이게 그렸어요)', 270, 80, 'rgba(255,255,255,.7)', 27, 'center', 700);
        ledLamp(c, 500, 120, S.led);
        /* 밀폐 용기 */
        box(c, 66, 280, 360, 252, 24, 'rgba(160,205,240,.10)', 'rgba(220,240,255,.8)', 4);
        S.lv.forEach(function (l, i) { if (l.in) leaf(c, l.x, l.y, 104, 76, -.5 + (i % 2) * .25, { shadow: true }); });
        box(c, 56, 258, 380, 30, 10, 'rgba(120,175,230,.55)', '#dbe9f8', 3);
        c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(82, 300, 16, 200);
        /* 센서 */
        box(c, 270, 190, 30, 170, 8, lg(c, 270, 0, 300, 0, [[0, '#59636f'], [.5, '#cfd6de'], [1, '#4a535e']]));
        for (var k = 0; k < 4; k++) box(c, 276, 318 + k * 10, 18, 4, 2, '#20262e');
        box(c, 120, 108, 300, 90, 14, '#10202e', '#7e93ad', 3);
        T(c, '이산화 탄소 센서', 270, 140, '#cfe0ff', 26, 'center', 700);
        T(c, (S.run || S.used) ? Math.round(S.v) + ' ppm' : '— ppm', 270, 184, '#8effb4', 42, 'center', 900);
        c.strokeStyle = '#8d97a5'; c.lineWidth = 5; c.beginPath(); c.moveTo(285, 196); c.lineTo(285, 200); c.stroke();
        /* 잎 바구니 */
        box(c, 18, 640, 390, 108, 18, 'rgba(160,120,70,.18)', '#a98256', 3);
        T(c, '시금칫잎을 용기로 끌어요', 213, 628, 'rgba(255,255,255,.75)', 27, 'center', 700);
        S.lv.forEach(function (l, i) { if (!l.in) leaf(c, l.x, l.y, 62, 50, -.25 + i * .08, { shadow: true }); });
        /* 그래프 */
        var gx = 706, gy = 74, gw = 380, gh = 410, Y = function (v) { return gy + gh - (v - 350) / 350 * gh; }, X = function (m) { return gx + m / 5 * gw; };
        box(c, 646, 24, 462, 528, 22, 'rgba(255,255,255,.04)', 'rgba(255,255,255,.25)', 2);
        T(c, '이산화 탄소 (ppm)', 668, 56, '#cfe0ff', 27, 'left', 700);
        for (var v = 400; v <= 700; v += 100) { c.strokeStyle = 'rgba(255,255,255,.13)'; c.lineWidth = 2; c.beginPath(); c.moveTo(gx, Y(v)); c.lineTo(gx + gw, Y(v)); c.stroke(); T(c, '' + v, gx - 8, Y(v) + 9, 'rgba(255,255,255,.7)', 26, 'right', 600); }
        for (var m = 0; m <= 5; m++) T(c, '' + m, X(m), gy + gh + 30, 'rgba(255,255,255,.7)', 26, 'center', 600);
        T(c, '시간(분)', gx + gw / 2, gy + gh + 62, '#cfe0ff', 26, 'center', 700);
        var used = [];
        hist.forEach(function (r) {
          var col = r.mixed ? '#c9a7ff' : r.led ? '#ffd60a' : '#7cc4ff';
          c.save(); if (!r.led && !r.mixed) c.setLineDash([14, 9]); c.strokeStyle = col; c.lineWidth = 6; c.beginPath(); r.p.forEach(function (p, i) { c[i ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1])); }); c.stroke(); c.restore();
          var last = r.p[r.p.length - 1], ly = Y(last[1]) - 14; while (used.some(function (u) { return Math.abs(u - ly) < 34; })) ly += 34; used.push(ly);
          if (last[0] > .5) T(c, (r.mixed ? '바꿈' : r.led ? 'LED 켬' : 'LED 끔') + (r.n ? '' : ' · 잎 없음'), X(last[0]) - 4, ly, col, 27, 'right', 800);
        });
        btn(c, SW, S.led ? 'LED 끄기' : 'LED 켜기', S.led, '#b7791f');
        btn(c, B1, S.run ? '재는 중…' : '5분 재기', !S.used, '#0a84ff', S.run || S.used);
        btn(c, B2, '환기하기', S.used && !S.run, '#1f7a44', S.run);
        T(c, '수치는 예시 · 빠르게 보여요', 878, 690, 'rgba(255,255,255,.55)', 26, 'center', 600);
        if (S.msg) T(c, S.msg, 760, 736, '#ff9d8f', 32);
        else T(c, '용기 속 시금칫잎 ' + count() + '장', 760, 736, '#fff', 30);
        if (S.drag) leaf(c, S.drag.l.x, S.drag.l.y, 104, 76, -.35, { shadow: true });
      }
    };
  }

  /* ================= 실험 3: 검정말잎의 녹말 확인 ================= */
  function createLeaf() {
    var S, out = [], done = {};
    var SUNB = { x: 76, y: 432, w: 330, h: 70 }, FOIL = { x: 472, y: 250 }, TX = { A: 150, B: 320 }, BX = { A: 790, B: 950 }, DX = { A: 290, B: 640 }, DY = 640, DROP = { x: 928, y: 640 };
    function reset() { S = { foil: { A: false, B: false }, sun: 0, sunOn: false, where: { A: 'tube', B: 'tube' }, bath: { A: 0, B: 0 }, stain: { A: 0, B: 0 }, lit: { A: false, B: false }, drag: null, t: 0, msg: '' }; }
    reset();
    function pale(k) { return S.where[k] === 'bath' && S.bath[k] >= 1; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        S.msg = '';
        if (S.sun === 0 && inb(SUNB, x, y)) { S.sunOn = true; S.sun = .001; return false; }
        var ks = ['A', 'B'], i, k;
        if (S.sun === 0) {
          if (Math.hypot(x - FOIL.x, y - FOIL.y) < 70) { S.drag = { type: 'foil', x: x, y: y }; return true; }
          for (i = 0; i < 2; i++) { k = ks[i]; if (S.foil[k] && Math.abs(x - TX[k]) < 62 && y > 120 && y < 420) { S.foil[k] = false; S.drag = { type: 'foil', x: x, y: y }; return true; } }
        }
        for (i = 0; i < 2; i++) {
          k = ks[i];
          if (S.where[k] === 'tube' && Math.abs(x - TX[k]) < 70 && y > 110 && y < 420) { if (S.sun < 1) { S.msg = '먼저 햇빛에 1시간 두어요'; return false; } S.drag = { type: 'leaf', k: k, from: 'tube', x: x, y: y }; return true; }
          if (S.where[k] === 'bath' && Math.abs(x - BX[k]) < 70 && y > 80 && y < 360) { if (!pale(k)) { S.msg = '잎의 색이 빠질 때까지 기다려요'; return false; } S.drag = { type: 'leaf', k: k, from: 'bath', x: x, y: y }; return true; }
        }
        if (Math.hypot(x - DROP.x, y - DROP.y) < 90) { S.drag = { type: 'drop', x: x, y: y }; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null;
        if (d.type === 'foil') { ['A', 'B'].forEach(function (k) { if (Math.abs(d.x - TX[k]) < 70 && d.y > 100 && d.y < 450) S.foil[k] = true; }); return; }
        if (d.type === 'leaf') {
          if (d.from === 'tube' && d.x > 560 && d.y < 500) { S.where[d.k] = 'bath'; S.foil[d.k] = false; }
          else if (d.from === 'bath' && d.y > 480) S.where[d.k] = 'dish';
          else S.msg = d.from === 'tube' ? '에탄올 물중탕 비커로 옮겨요' : '아래 페트리 접시로 옮겨요';
          return;
        }
        var hit = null; ['A', 'B'].forEach(function (k) { if (Math.hypot(d.x - DX[k], d.y - DY) < 170) hit = k; });
        if (hit) { if (S.where[hit] !== 'dish') S.msg = '색을 뺀 잎을 접시에 먼저 올려요'; else if (!S.stain[hit]) S.stain[hit] = .001; }
      },
      step: function (dt) {
        S.t += dt;
        if (S.sunOn) { S.sun = Math.min(1, S.sun + dt / 4); if (S.sun >= 1) { S.sunOn = false; S.lit = { A: !S.foil.A, B: !S.foil.B }; } }
        ['A', 'B'].forEach(function (k) {
          if (S.where[k] === 'bath' && S.bath[k] < 1) S.bath[k] = Math.min(1, S.bath[k] + dt / 4);
          if (S.stain[k] > 0 && S.stain[k] < 1) {
            S.stain[k] = Math.min(1, S.stain[k] + dt / 1.6);
            if (S.stain[k] >= 1) { var key = k + (S.lit[k] ? 1 : 0); done[key] = 1; out.push('<b>' + k + '</b> (' + (S.lit[k] ? '빛을 받음' : '포일로 빛을 가림') + ') → ' + (S.lit[k] ? '<b style="color:#9fb0ff">청람색으로 변함</b>' : '색 변화 없음(아이오딘 용액의 색)')); }
          }
        });
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        /* 햇빛 드는 창가 */
        box(c, 16, 16, 530, 480, 20, lg(c, 0, 16, 0, 496, [[0, '#2c5d8c'], [1, '#16314c']]), '#8fb4d8', 3);
        T(c, '① 햇빛이 드는 창가', 40, 58, '#fff', 30, 'left');
        sun(c, 490, 76, 30, S.t);
        if (S.sunOn) { c.fillStyle = 'rgba(255,230,140,.2)'; c.beginPath(); c.moveTo(470, 90); c.lineTo(510, 120); c.lineTo(230, 396); c.lineTo(60, 330); c.fill(); }
        ['A', 'B'].forEach(function (k) {
          var x = TX[k], inside = S.where[k] === 'tube' && !(S.drag && S.drag.type === 'leaf' && S.drag.k === k);
          tube(c, x, 150, 78, 250, 'rgba(120,200,255,.24)', function () {
            if (!inside) return; sprig(c, x, 388, 188, S.t, { ph: k === 'A' ? 0 : 2 });
            if (S.sunOn && !S.foil[k]) for (var i = 0; i < 6; i++) { var f = (S.t * .5 + i * .17) % 1; c.strokeStyle = 'rgba(235,250,255,.85)'; c.lineWidth = 2; c.beginPath(); c.arc(x - 18 + (i * 13) % 38, 370 - f * 160, 3 + i % 3, 0, TAU); c.stroke(); }
          }, .88, true);
          if (S.foil[k]) foil(c, x, 148, 90, 260);
          box(c, x - 26, 88, 52, 34, 8, '#fff'); T(c, k, x, 116, '#000', 30, 'center', 900);
        });
        box(c, 70, 404, 340, 18, 6, lg(c, 0, 404, 0, 422, [[0, '#b98d5f'], [1, '#6d4a2d']]));
        if (S.sun === 0) {
          box(c, FOIL.x - 46, FOIL.y - 26, 92, 52, 26, lg(c, 0, FOIL.y - 26, 0, FOIL.y + 26, [[0, '#f4f6f9'], [.5, '#9ca4ae'], [1, '#d9dee4']]), '#5d656f', 2); c.fillStyle = '#6b737d'; c.beginPath(); c.ellipse(FOIL.x + 36, FOIL.y, 11, 20, 0, 0, TAU); c.fill();
          T(c, '알루미늄', FOIL.x, FOIL.y + 66, '#fff', 26); T(c, '포일', FOIL.x, FOIL.y + 98, '#fff', 26);
          btn(c, SUNB, '햇빛에 1시간 두기', true, '#b7791f');
        } else if (S.sun < 1) { box(c, SUNB.x, SUNB.y + 22, SUNB.w, 24, 12, '#27364d'); box(c, SUNB.x, SUNB.y + 22, Math.max(24, SUNB.w * S.sun), 24, 12, '#ffd60a'); T(c, '시간이 흘러요', 241, SUNB.y + 12, '#fff', 28); }
        else T(c, '1시간 지남 · 검정말을 끌어요', 241, 474, '#ffd60a', 30);
        /* 물중탕 */
        box(c, 562, 16, 542, 480, 20, 'rgba(255,255,255,.04)', 'rgba(255,255,255,.3)', 3);
        T(c, '② 에탄올에 넣고 물중탕', 586, 58, '#fff', 30, 'left');
        ['A', 'B'].forEach(function (k) {
          var x = BX[k], p = S.bath[k], here = S.where[k] === 'bath', g = Math.min(1, p);
          var liq = here ? 'rgba(' + Math.round(200 - 110 * g) + ',' + Math.round(225 - 35 * g) + ',' + Math.round(245 - 165 * g) + ',' + (.25 + .3 * g) + ')' : 'rgba(200,225,245,.22)';
          var flying = S.drag && S.drag.type === 'leaf' && S.drag.k === k && S.drag.from === 'bath';
          tube(c, x, 96, 74, 270, liq, function () { if (here && !flying) { sprig(c, x, 354, 182, S.t * .4, { col: p < .5 ? GREEN : p < 1 ? { a: '#d3e29c', b: '#a9bf6a', c: '#869a4c', v: 'rgba(90,110,50,.4)' } : PALE, ph: k === 'A' ? 0 : 2 }); } }, .84, false);
          box(c, x - 26, 68, 52, 34, 8, '#fff'); T(c, k, x, 96, '#000', 30, 'center', 900);
        });
        box(c, 706, 220, 328, 186, 14, 'rgba(120,185,250,.16)', 'rgba(225,240,255,.85)', 4);
        c.strokeStyle = 'rgba(225,240,255,.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(706, 246); c.quadraticCurveTo(870, 254, 1034, 246); c.stroke();
        for (var i = 0; i < 9; i++) { var f = (S.t * .7 + i * .11) % 1; c.strokeStyle = 'rgba(230,245,255,.6)'; c.lineWidth = 1.5; c.beginPath(); c.arc(728 + (i * 71) % 290, 400 - f * 140, 4, 0, TAU); c.stroke(); }
        T(c, '물', 682, 300, '#cfe0ff', 30);
        box(c, 690, 408, 360, 52, 14, lg(c, 0, 408, 0, 460, [[0, '#707b89'], [1, '#2e3540']]), '#9aa6b5', 2); T(c, '가열 장치', 870, 444, '#fff', 28);
        T(c, '불꽃에 직접 데우지 않아요', 834, 486, '#ff9d8f', 27, 'center', 800);
        /* 접시 */
        T(c, '③ 녹말 확인', 24, 540, '#fff', 30, 'left');
        ['A', 'B'].forEach(function (k) {
          var x = DX[k];
          c.fillStyle = 'rgba(190,225,255,.12)'; c.beginPath(); c.ellipse(x, DY + 6, 150, 86, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(225,240,255,.8)'; c.lineWidth = 4; c.stroke(); c.lineWidth = 2; c.beginPath(); c.ellipse(x, DY, 138, 76, 0, 0, TAU); c.stroke();
          if (S.where[k] === 'dish') {
            c.save(); c.translate(x - 96, DY + 8); c.rotate(1.5708); sprig(c, 0, 0, 190, 0, { col: PALE, ph: 1 }); if (S.stain[k]) { c.globalAlpha = S.stain[k]; sprig(c, 0, 0, 190, 0, { col: S.lit[k] ? BLUE : IOD, ph: 1 }); c.globalAlpha = 1; } c.restore();
          }
          box(c, x - 26, DY + 70, 52, 34, 8, '#fff'); T(c, k, x, DY + 98, '#000', 30, 'center', 900);
        });
        function bottle(x, y) {
          box(c, x - 42, y - 6, 84, 92, 14, lg(c, x - 42, 0, x + 42, 0, [[0, '#4a2a0c'], [.4, '#a86a24'], [1, '#3b2108']]), '#d9a35a', 2);
          box(c, x - 18, y - 30, 36, 26, 5, '#20262e'); c.fillStyle = lg(c, x - 14, 0, x + 14, 0, [[0, '#a33'], [.5, '#f66'], [1, '#822']]); c.beginPath(); c.ellipse(x, y - 52, 15, 24, 0, 0, TAU); c.fill();
        }
        if (!(S.drag && S.drag.type === 'drop')) bottle(DROP.x, DROP.y);
        T(c, '아이오딘-', 1046, 572, '#fff', 25, 'center', 700); T(c, '아이오딘화', 1046, 602, '#fff', 25, 'center', 700); T(c, '칼륨 용액', 1046, 632, '#fff', 25, 'center', 700);
        if (S.drag) {
          if (S.drag.type === 'foil') foil(c, S.drag.x, S.drag.y - 80, 90, 180);
          else if (S.drag.type === 'leaf') sprig(c, S.drag.x, S.drag.y + 90, 180, S.t, { col: S.drag.from === 'bath' ? PALE : GREEN });
          else { bottle(S.drag.x, S.drag.y - 40); drop(c, S.drag.x, S.drag.y + 80, 8, '#c58a2e'); }
        }
        if (S.msg) { box(c, 250, 502, 620, 50, 14, 'rgba(10,14,20,.92)', '#ff9d8f', 2); T(c, S.msg, 560, 537, '#ff9d8f', 29); }
      }
    };
  }

  window.PL1 = { T: T, box: box, lg: lg, rnd: rnd, leaf: leaf, sprig: sprig, tube: tube, foil: foil, willow: willow, barrel: barrel, drop: drop, wcan: wcan, sun: sun, ledLamp: ledLamp, GREEN: GREEN, PALE: PALE, BLUE: BLUE, IOD: IOD, createWillow: createWillow, createCO2: createCO2, createLeaf: createLeaf };
})();
