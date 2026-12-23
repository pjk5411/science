/* 동물과 에너지 5차시 「혈관과 혈액」 · 그림 도구와 실험 (전역 AN5, 글씨·상자 도구는 AN1)
   AN5.rbc / wbc / plt        : 적혈구 · 백혈구 · 혈소판
   AN5.cross(c,x,y,R,kind,t)  : 혈관 가로 단면 (art 동맥 · cap 모세혈관 · vein 정맥)
   AN5.skin · network         : 도입 · 표지 그림
   AN5.createVein             : 혈관을 눌러 판막 확인 (판막이 없는 모형과 견주기)
   AN5.createSwap             : 모세혈관 벽을 건너는 방향 정하기
   AN5.createSpin             : 혈액을 빠르게 돌려 나누고 돋보기로 보기 (이름은 말하지 않고 생김새만)
   과학 약속
   - 벽 두께: 동맥 > 정맥 > 모세혈관(세포 한 겹). 모세혈관은 실제로 훨씬 가늘어 크게 확대해 그린다.
   - 혈액은 어느 혈관에서나 붉은색이다. 정맥이 살갗에서 푸르게 보이는 것은 살갗을 거쳐 보이는 모습이다.
   - 적혈구: 가운데가 오목한 원반, 핵 없음. 백혈구: 적혈구보다 크고 핵 있음. 혈소판: 가장 작은 조각, 핵 없음.
   - 백혈구·혈소판의 색은 알아보기 위해 칠한 색이다(현미경 염색처럼).
   - 판막이 있는 정맥은 눌렀다 놓을 때마다 혈액이 심장 쪽으로만 간다. 알갱이는 생기거나 없어지지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185;
  function A() { return window.AN1; }
  function T(c, s, x, y, col, px, al, wt, max) { A().T(c, s, x, y, col, px, al, wt, max); }
  function box(c, x, y, w, h, r, f, l, lw) { A().box(c, x, y, w, h, r, f, l, lw); }
  function el(c, x, y, rx, ry, rot, f, l, lw) { A().el(c, x, y, rx, ry, rot, f, l, lw); }
  function lg(c, a, b, d, e, st) { return A().lg(c, a, b, d, e, st); }
  function rg(c, x, y, r0, r1, st) { return A().rg(c, x, y, r0, r1, st); }
  function rnd(s) { return A().rnd(s); }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function tag(c, s, x, y, px, col, line) {
    c.font = '900 ' + px + 'px Pretendard Variable, system-ui'; var z = parseFloat((/([\d.]+)px/.exec(c.font) || [0, px])[1]), w = c.measureText(s).width + 22;
    box(c, x - w / 2, y - z * .76, w, z * 1.48, 10, 'rgba(8,12,20,.92)', line || 'rgba(255,255,255,.4)', 2); c.textAlign = 'center'; c.fillStyle = col || '#fff'; c.fillText(s, x, y + z * .34);
  }

  /* ---------- 혈구 ---------- */
  /* 적혈구: sq = 1 이면 정면(가운데가 옅게 오목), 작을수록 기울어 보임 */
  function rbc(c, x, y, r, ang, sq) {
    sq = sq == null ? 1 : sq; c.save(); c.translate(x, y); c.rotate(ang || 0); c.scale(1, sq);
    el(c, 0, 0, r, r, 0, rg(c, -r * .3, -r * .35, r * .1, r * 1.35, [[0, '#ff8a7c'], [.55, '#e2382f'], [1, '#8f1418']]), '#6d0c12', Math.max(1, r * .08));
    el(c, r * .03, r * .04, r * .5, r * .5, 0, rg(c, r * .12, r * .14, r * .05, r * .56, [[0, 'rgba(255,165,150,.95)'], [.6, 'rgba(214,52,46,.75)'], [1, 'rgba(150,18,24,.45)']]));
    c.strokeStyle = 'rgba(255,215,205,.55)'; c.lineWidth = Math.max(1, r * .1); c.beginPath(); c.arc(0, 0, r * .74, 3.5, 4.9); c.stroke();
    c.restore();
  }
  /* 적혈구를 옆에서 반으로 자른 모양 (가운데가 얇음) */
  function rbcSide(c, x, y, r) {
    c.beginPath(); c.moveTo(x - r, y); c.bezierCurveTo(x - r, y - r * .52, x - r * .45, y - r * .42, x, y - r * .14); c.bezierCurveTo(x + r * .45, y - r * .42, x + r, y - r * .52, x + r, y);
    c.bezierCurveTo(x + r, y + r * .52, x + r * .45, y + r * .42, x, y + r * .14); c.bezierCurveTo(x - r * .45, y + r * .42, x - r, y + r * .52, x - r, y); c.closePath();
    c.fillStyle = lg(c, x, y - r * .5, x, y + r * .5, [[0, '#ff6f62'], [.6, '#d62f2a'], [1, '#8f1418']]); c.fill(); c.strokeStyle = '#6d0c12'; c.lineWidth = Math.max(1.5, r * .05); c.stroke();
  }
  function blob(c, x, y, r, seed, wob, t) {
    var rd = rnd(seed), n = 11, P = [], i; for (i = 0; i < n; i++) { var a = i / n * TAU, k = r * (1 - wob / 2 + rd() * wob + Math.sin((t || 0) * 1.4 + i * 1.9) * wob * .18); P.push([x + Math.cos(a) * k, y + Math.sin(a) * k]); }
    c.beginPath(); c.moveTo((P[0][0] + P[n - 1][0]) / 2, (P[0][1] + P[n - 1][1]) / 2);
    for (i = 0; i < n; i++) { var p = P[i], q = P[(i + 1) % n]; c.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2); } c.closePath();
  }
  function wbc(c, x, y, r, t) {
    blob(c, x, y, r, 17, .12, t); c.fillStyle = rg(c, x - r * .3, y - r * .3, r * .1, r * 1.3, [[0, '#ffffff'], [.6, '#e3e4f4'], [1, '#aeb0d4']]); c.fill(); c.strokeStyle = '#6f719c'; c.lineWidth = Math.max(1.2, r * .05); c.stroke();
    var rd = rnd(5), i; for (i = 0; i < 26; i++) { var a = rd() * TAU, d = Math.sqrt(rd()) * r * .82; el(c, x + Math.cos(a) * d, y + Math.sin(a) * d, r * .045, r * .045, 0, 'rgba(130,110,175,.45)'); }
    /* 여러 갈래로 잘록한 핵 */
    c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = '#6a47a0'; c.lineWidth = r * .12; c.beginPath(); c.moveTo(x - r * .34, y - r * .2); c.quadraticCurveTo(x + r * .1, y - r * .48, x + r * .3, y - r * .1); c.quadraticCurveTo(x + r * .34, y + r * .38, x - r * .06, y + r * .34); c.stroke();
    [[-.34, -.18, .24, .2], [.3, -.12, .22, .26], [-.06, .33, .27, .21]].forEach(function (p) { el(c, x + p[0] * r, y + p[1] * r, p[2] * r, p[3] * r, .5, rg(c, x + p[0] * r - r * .06, y + p[1] * r - r * .06, 1, r * .3, [[0, '#9572c8'], [1, '#553389']])); });
  }
  function plt(c, x, y, r, seed) {
    blob(c, x, y, r, seed || 9, .55, 0); c.fillStyle = rg(c, x - r * .2, y - r * .2, 1, r * 1.3, [[0, '#ffeaa8'], [1, '#d19a3c']]); c.fill(); c.strokeStyle = '#8a5d18'; c.lineWidth = Math.max(1, r * .1); c.stroke();
    var rd = rnd((seed || 9) + 3), i; for (i = 0; i < 4; i++) el(c, x + (rd() - .5) * r * .9, y + (rd() - .5) * r * .9, r * .11, r * .11, 0, 'rgba(120,70,20,.5)');
  }

  /* ---------- 혈관 가로 단면 ---------- */
  function ring(c, x, y, rx, ry, fill, line, lw) { el(c, x, y, rx, ry, 0, fill, line, lw); }
  function cross(c, x, y, R, kind, t) {
    var i, rd;
    if (kind === 'art') {
      var p = Math.pow(Math.max(0, Math.sin((t || 0) * 4.2)), 4), k = 1 + .035 * p, r = R * k, ri = R * (.5 + .09 * p);
      ring(c, x, y, r, r, rg(c, x, y, r * .8, r, [[0, '#f1ccb0'], [1, '#c99074']]), '#7a4a3a', 3);
      ring(c, x, y, r * .86, r * .86, rg(c, x, y, ri, r * .86, [[0, '#d65a52'], [1, '#a83438']]), '#7c2428', 2);
      c.strokeStyle = 'rgba(255,220,205,.45)'; c.lineWidth = 2.4;
      [.64, .73, .81].forEach(function (f) { var q = ri + (r * .86 - ri) * ((f - .64) / .24 + .18); c.beginPath(); for (i = 0; i <= 90; i++) { var a = i / 90 * TAU, d = q + Math.sin(a * 22) * R * .012; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * d, y + Math.sin(a) * d); } c.stroke(); });
      c.beginPath(); for (i = 0; i <= 110; i++) { var a = i / 110 * TAU, d = ri + Math.sin(a * 17) * R * .022 * (1 - p); c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * d, y + Math.sin(a) * d); } c.closePath(); c.fillStyle = '#5a1018'; c.fill(); c.strokeStyle = '#ffc2b4'; c.lineWidth = 4; c.stroke();
      rd = rnd(4); for (i = 0; i < 16; i++) { var an = rd() * TAU, dd = Math.sqrt(rd()) * ri * .74; rbc(c, x + Math.cos(an) * dd, y + Math.sin(an) * dd, R * .085, rd() * 3, .45 + rd() * .55); }
    } else if (kind === 'vein') {
      var rx = R * 1.08, ry = R * .9;
      ring(c, x, y, rx, ry, rg(c, x, y, ry * .7, rx, [[0, '#dcb7b4'], [1, '#a87b88']]), '#6b4658', 3);
      ring(c, x, y, rx * .9, ry * .88, '#a8484c', '#7c2a30', 2);
      blob(c, x, y, R * .83, 31, .09, 0); c.save(); c.translate(x, y); c.scale(1, .86); c.translate(-x, -y); c.fillStyle = '#5a1018'; c.fill(); c.strokeStyle = '#ffc2b4'; c.lineWidth = 3.5; c.stroke(); c.restore();
      rd = rnd(12); for (i = 0; i < 30; i++) { var a2 = rd() * TAU, d2 = Math.sqrt(rd()) * R * .66; rbc(c, x + Math.cos(a2) * d2, y + Math.sin(a2) * d2 * .84, R * .085, rd() * 3, .45 + rd() * .55); }
    } else {
      /* 얇은 세포 한 겹: 세 개의 납작한 세포가 둥글게 이어짐 */
      ring(c, x, y, R, R, '#f2b3a6', '#8a3a34', 3); ring(c, x, y, R * .88, R * .88, '#5a1018', '#ffd3c8', 2.5);
      for (i = 0; i < 3; i++) { var a3 = i * TAU / 3 + .5; c.strokeStyle = '#8a3a34'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + Math.cos(a3) * R * .88, y + Math.sin(a3) * R * .88); c.lineTo(x + Math.cos(a3 + .12) * R, y + Math.sin(a3 + .12) * R); c.stroke(); }
      /* 핵이 있는 곳은 조금 두툼함 */
      c.save(); c.translate(x, y); c.rotate(-2.2); el(c, R * .9, 0, R * .1, R * .3, 0, '#f2b3a6', '#8a3a34', 2); el(c, R * .91, 0, R * .055, R * .2, 0, '#7a4a9c'); c.restore();
      rbc(c, x, y, R * .7, .3 + Math.sin((t || 0) * 1.2) * .08, .96);
    }
  }

  /* ---------- 도입: 살갗 아래를 자른 모습 ---------- */
  function tube(c, y, r, fill, line, pulse) {
    c.beginPath(); var x; for (x = 0; x <= 1120; x += 16) c[x ? 'lineTo' : 'moveTo'](x, y - r - pulse(x) + Math.sin(x / 190) * 9); for (x = 1120; x >= 0; x -= 16) c.lineTo(x, y + r + pulse(x) + Math.sin(x / 190) * 9); c.closePath();
    c.fillStyle = fill; c.fill(); c.strokeStyle = line; c.lineWidth = 3; c.stroke();
  }
  function skin(c, t) {
    var i, rd = rnd(7);
    c.fillStyle = lg(c, 0, 0, 0, 170, [[0, '#14243a'], [1, '#223650']]); c.fillRect(0, 0, 1120, 170);
    c.beginPath(); c.moveTo(0, 190); for (i = 0; i <= 1120; i += 20) c.lineTo(i, 182 + Math.sin(i / 47) * 5); c.lineTo(1120, 760); c.lineTo(0, 760); c.closePath();
    c.fillStyle = lg(c, 0, 180, 0, 760, [[0, '#e2a983'], [.07, '#efc3a0'], [.3, '#e9a894'], [.6, '#efd08e'], [1, '#c9985c']]); c.fill();
    c.strokeStyle = 'rgba(150,80,60,.55)'; c.lineWidth = 3; c.beginPath(); for (i = 0; i <= 1120; i += 14) c[i ? 'lineTo' : 'moveTo'](i, 228 + Math.sin(i / 22) * 8); c.stroke();
    for (i = 0; i < 110; i++) el(c, rd() * 1120, 420 + rd() * 320, 20 + rd() * 16, 14 + rd() * 10, rd() * 3, 'rgba(255,230,160,.35)', 'rgba(150,100,40,.28)', 2);
    /* 얕은 곳의 관 (살갗 가까이) */
    tube(c, 318, 34, lg(c, 0, 280, 0, 356, [[0, '#8f7a9c'], [.5, '#6b5a86'], [1, '#54466c']]), '#40345a', function () { return 0; });
    /* 깊은 곳의 관: 박동에 맞춰 부풀었다 되돌아옴 */
    var pu = function (x) { return 13 * Math.pow(Math.max(0, Math.sin(t * 6 - x / 150)), 6); };
    tube(c, 530, 46, lg(c, 0, 476, 0, 584, [[0, '#d9665c'], [.5, '#c23a3a'], [1, '#8e2028']]), '#6a141c', pu);
    c.strokeStyle = 'rgba(255,205,190,.5)'; c.lineWidth = 3; [-24, 0, 24].forEach(function (d) { c.beginPath(); for (var x = 0; x <= 1120; x += 16) c[x ? 'lineTo' : 'moveTo'](x, 530 + d + Math.sin(x / 190) * 9); c.stroke(); });
  }

  /* ---------- 표지: 가지를 친 혈관과 흐르는 혈구 (이름표·두께 설명 없음) ---------- */
  var NET = null;
  function buildNet() {
    var r = rnd(19), L = [];
    function grow(x, y, a, len, w, d) {
      var mx = x + Math.cos(a) * len * .5 + (r() - .5) * len * .35, my = y + Math.sin(a) * len * .5 + (r() - .5) * len * .35, ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len;
      L.push({ p: [x, y, mx, my, ex, ey], w: w, ph: r() });
      if (d > 0) { grow(ex, ey, a - .35 - r() * .4, len * (.7 + r() * .18), w * .68, d - 1); grow(ex, ey, a + .35 + r() * .4, len * (.7 + r() * .18), w * .68, d - 1); }
    }
    grow(1960, 470, 3.2, 300, 70, 5); grow(1960, 40, 2.6, 220, 30, 4); grow(1920, 1100, 3.9, 250, 34, 4);
    return L;
  }
  function network(c, t) {
    if (!NET) NET = buildNet();
    c.lineCap = 'round';
    [['#5a1520', 1], ['#a12e36', .72], ['rgba(255,150,130,.3)', .24]].forEach(function (s) { NET.forEach(function (b) { var p = b.p; c.beginPath(); c.moveTo(p[0], p[1]); c.quadraticCurveTo(p[2], p[3], p[4], p[5]); c.strokeStyle = s[0]; c.lineWidth = Math.max(2, b.w * s[1]); c.stroke(); }); });
    NET.forEach(function (b, i) {
      if (b.w < 9) return; var p = b.p, n = b.w > 30 ? 4 : 2, k;
      for (k = 0; k < n; k++) { var u = (b.ph + k / n + t * .16) % 1, v = 1 - u, x = v * v * p[0] + 2 * v * u * p[2] + u * u * p[4], y = v * v * p[1] + 2 * v * u * p[3] + u * u * p[5];
        rbc(c, x + Math.sin(k * 7 + i) * b.w * .14, y + Math.cos(k * 5 + i) * b.w * .14, Math.min(18, b.w * .24), k + i + t * .6, .55 + .4 * Math.abs(Math.sin(t + k * 2 + i))); }
    });
  }

  /* ================= 실험 1: 혈관을 눌러 보기 (판막) ================= */
  var V = { y: 340, h: 92, l: 390, r: 730, pc: 560 };   /* 혈관 가운데 · 반지름 · 두 판막 · 누르개 가운데 */
  function halfH(x, s) { var d = (x - V.pc) / 125; return V.h * (1 - .78 * s * (Math.abs(d) < 1 ? Math.pow(Math.cos(d * Math.PI / 2), 2) : 0)); }
  var XS = []; (function () { for (var x = -40; x <= 1160; x += 6) XS.push(x); })();
  function cum(s) { var a = [0], i; for (i = 1; i < XS.length; i++) a[i] = a[i - 1] + 6 * halfH((XS[i] + XS[i - 1]) / 2, s) / V.h; return a; }
  function at(a, x) { var i = clamp(Math.floor((x + 40) / 6), 0, XS.length - 2); return a[i] + (a[i + 1] - a[i]) * (x - XS[i]) / 6; }
  function inv(a, q) { var lo = 0, hi = a.length - 1; if (q <= a[0]) return XS[0] + (q - a[0]); if (q >= a[hi]) return XS[hi] + (q - a[hi]); while (hi - lo > 1) { var m = (lo + hi) >> 1; if (a[m] <= q) lo = m; else hi = m; } return XS[lo] + 6 * (q - a[lo]) / (a[hi] - a[lo] || 1); }
  function createVein(opt) {
    var demo = !!(opt && opt.demo);
    var S, out = [], done = {};
    var VB = { x: 700, y: 640, w: 380, h: 92 }, PAD0 = V.y - V.h - 64;
    function reset(keep) {
      var valves = keep && S ? S.valves : true, r = rnd(6), i;
      S = { s: 0, want: 0, drag: false, valves: valves, t: 0, ph: 0, fwd: 0, back: 0, in0: 0, in1: 0, peak: 0, oL: 0, oR: 0, ps: [] };
      for (i = 0; i < 66; i++) S.ps.push({ x: -40 + (i + .5) * 1200 / 66, f: (r() - .5) * 1.5, a: r() * 3, k: .5 + r() * .5 });
    }
    reset();
    function begin() { S.ph = 1; S.fwd = S.back = S.in0 = S.in1 = 0; S.peak = S.s; }
    function step(dt) {
      S.t += dt; var old = S.s, goal = S.drag ? S.want : 0, ds = clamp(goal - S.s, -dt * (S.drag ? 1.6 : .9), dt * 1.6);
      S.s += ds; S.peak = Math.max(S.peak, S.s);
      if (Math.abs(ds) > 1e-5) {
        var sq = ds > 0, a0 = cum(old), a1 = cum(S.s);
        /* 판막이 닫힌 쪽을 기준으로 부피를 지키며 옮김: 누를 때는 먼 쪽 판막, 놓을 때는 심장 쪽 판막. 판막이 없으면 양쪽으로 */
        var anc = S.valves ? (sq ? V.l : V.r) : V.pc, q0 = at(a0, anc), q1 = at(a1, anc);
        /* 판막 사이 구간의 부피 변화 = 드나든 혈액의 양 (알갱이 1개 분량 = 1200/66) */
        var dm = ((at(a1, V.r) - at(a1, V.l)) - (at(a0, V.r) - at(a0, V.l))) * 66 / 1200;
        if (sq) { if (S.valves) S.fwd -= dm; else { S.fwd -= dm / 2; S.back -= dm / 2; } }
        else { if (S.valves) S.in0 += dm; else { S.in0 += dm / 2; S.in1 += dm / 2; } }
        S.ps.forEach(function (p) {
          var x = p.x;
          if (S.valves && (sq ? x < V.l : x > V.r)) return;
          var nx = inv(a1, q1 + (at(a0, x) - q0));
          if (nx > 1160) nx -= 1200; if (nx < -40) nx += 1200; p.x = nx;
        });
      }
      S.oL += ((S.valves ? (ds < -1e-5 ? 1 : 0) : 1) - S.oL) * Math.min(1, dt * 14);
      S.oR += ((S.valves ? (ds > 1e-5 ? 1 : 0) : 1) - S.oR) * Math.min(1, dt * 14);
      /* 다 놓아 처음 굵기로 돌아오면 한 번의 관찰을 적음 */
      if (S.ph && !S.drag && S.s <= 0) {
        if (S.peak > .45) {
          var tag_ = S.valves ? '판막 있음' : '판막 없음';
          out.push('<b style="color:' + (S.valves ? '#7cf29a' : '#ff9d8f') + '">눌렀을 때 · ' + tag_ + '</b> 심장 쪽으로 ' + Math.round(S.fwd) + '개 · 손 쪽으로 ' + Math.round(S.back) + '개');
          out.push('<b style="color:' + (S.valves ? '#7cf29a' : '#ff9d8f') + '">놓았을 때 · ' + tag_ + '</b> 손 쪽에서 ' + Math.round(S.in0) + '개 · 심장 쪽에서 ' + Math.round(S.in1) + '개 들어옴');
          done[S.valves ? 'on' : 'off'] = 1;
        }
        S.ph = 0;
      }
    }
    function padY() { return PAD0 + S.s * halfDrop(); }
    function halfDrop() { return V.h * .78; }
    function wallPath(c, sign, off) { c.beginPath(); for (var x = -40; x <= 1160; x += 8) c[x > -40 ? 'lineTo' : 'moveTo'](x, V.y + sign * (halfH(x, S.s) + off)); }
    function valve(c, x, o) {
      var h = halfH(x, S.s);
      [-1, 1].forEach(function (sg) {
        var hy = V.y + sg * (h - 2), tx = x + 52 + 26 * o, ty = V.y + sg * (3 + o * h * .58);
        c.lineCap = 'round'; c.beginPath(); c.moveTo(x, hy); c.quadraticCurveTo(x + 52, hy - sg * h * (.16 + .1 * o) , tx, ty); c.strokeStyle = '#6a2f28'; c.lineWidth = 15; c.stroke(); c.strokeStyle = '#ffe3c4'; c.lineWidth = 9; c.stroke();
      });
    }
    return {
      reset: function () { out.length = 0; reset(true); },
      info: function () { return { n: (done.on ? 1 : 0) + (done.off ? 1 : 0) }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (x >= VB.x && x <= VB.x + VB.w && y >= VB.y && y <= VB.y + VB.h) { if (!S.drag && S.s <= 0) { var nv = !S.valves; reset(); S.valves = nv; } return false; }
        if (Math.abs(x - V.pc) < 140 && y > padY() - 90 && y < V.y + 40) { begin(); S.drag = true; S.gy = y - padY(); S.want = S.s; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) S.want = clamp((y - S.gy - PAD0) / halfDrop(), 0, 1); },
      up: function () { S.drag = false; },
      step: step,
      /* 정리 화면용: 누르지 않을 때 심장 쪽으로 천천히 흐름 (판막이 열림) */
      flow: function (dt) { S.ps.forEach(function (p) { p.x += 55 * dt; if (p.x > 1160) p.x -= 1200; }); S.oL = S.oR = 1; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        /* 둘레 조직 */
        box(c, 0, V.y - 150, 1120, 300, 0, lg(c, 0, V.y - 150, 0, V.y + 150, [[0, 'rgba(160,80,80,.05)'], [.5, 'rgba(190,100,90,.22)'], [1, 'rgba(160,80,80,.05)']]));
        c.beginPath(); var x; for (x = -40; x <= 1160; x += 8) c[x > -40 ? 'lineTo' : 'moveTo'](x, V.y - halfH(x, S.s)); for (x = 1160; x >= -40; x -= 8) c.lineTo(x, V.y + halfH(x, S.s)); c.closePath();
        c.fillStyle = lg(c, 0, V.y - V.h, 0, V.y + V.h, [[0, '#43101a'], [.5, '#6d1a24'], [1, '#43101a']]); c.fill();
        S.ps.forEach(function (p) { var h = halfH(p.x, S.s) - 17; rbc(c, p.x, V.y + p.f * Math.max(0, h) * .9, 14, p.a, p.k); });
        [-1, 1].forEach(function (sg) { c.lineJoin = 'round'; wallPath(c, sg, 9); c.strokeStyle = '#6b4658'; c.lineWidth = 24; c.stroke(); wallPath(c, sg, 9); c.strokeStyle = '#c4878c'; c.lineWidth = 17; c.stroke(); wallPath(c, sg, 2); c.strokeStyle = '#ffc2b4'; c.lineWidth = 3; c.stroke(); });
        if (S.valves) { valve(c, V.l, S.oL); valve(c, V.r, S.oR); }
        /* 누르개 */
        var py = padY();
        box(c, V.pc - 24, py - 120, 48, 84, 12, lg(c, V.pc - 24, 0, V.pc + 24, 0, [[0, '#6f7f92'], [.4, '#c9d6e4'], [1, '#5e6d80']]), '#2f3b4c', 3);
        c.beginPath(); c.moveTo(V.pc - 105, py - 44); c.lineTo(V.pc + 105, py - 44); c.bezierCurveTo(V.pc + 102, py - 8, V.pc + 50, py, V.pc, py); c.bezierCurveTo(V.pc - 50, py, V.pc - 102, py - 8, V.pc - 105, py - 44); c.closePath();
        c.fillStyle = lg(c, 0, py - 44, 0, py, [[0, '#ffd769'], [1, '#c98b12']]); c.fill(); c.strokeStyle = S.drag ? '#fff' : '#6d4a05'; c.lineWidth = 4; c.stroke();
        if (demo) { tag(c, '← 손 쪽', 150, 510, 40, '#9fd3ff'); tag(c, '심장 쪽 →', 950, 510, 40, '#ff9d8f'); return; }
        T(c, '끌어내려 누르기', V.pc, py - 138, '#ffd60a', 30, 'center', 900, 320);
        tag(c, '← 손 쪽', 110, 510, 34, '#9fd3ff'); tag(c, '심장 쪽 →', 1000, 510, 34, '#ff9d8f');
        T(c, '팔의 혈관 한 곳을 길게 자른 모형', 40, 590, '#cfe0ff', 30, 'left', 800, 620);
        T(c, '둘레 근육이 누르는 것을 흉내 내요', 40, 638, '#cfe0ff', 28, 'left', 700, 620);
        box(c, VB.x, VB.y, VB.w, VB.h, 22, '#1c2d45', '#7f9cc4', 3); T(c, S.valves ? '판막 없애 보기' : '판막 다시 넣기', VB.x + VB.w / 2, VB.y + 58, '#fff', 36, 'center', 900, VB.w - 24);
        T(c, S.valves ? '지금: 판막 있음' : '지금: 판막 없는 가상 모형', 40, 696, S.valves ? '#7cf29a' : '#ff9d8f', 32, 'left', 900, 620);
      }
    };
  }

  /* ================= 실험 2: 모세혈관 벽을 건너는 방향 ================= */
  var SW = { top: 190, bot: 370 };
  var KIND = [
    { k: 'o2', n: '산소', col: '#ff6b5a', x: 170, to: 1, why: '온몸의 세포는 산소를 써요.' },
    { k: 'co2', n: '이산화 탄소', col: '#9fb3c8', x: 430, to: -1, why: '세포에서 생긴 이산화 탄소는 혈액이 실어 가요.' },
    { k: 'nu', n: '영양소', col: '#ffd60a', x: 700, to: 1, why: '세포는 영양소를 받아야 해요.' },
    { k: 'ws', n: '노폐물', col: '#b58cff', x: 950, to: -1, why: '세포에서 생긴 노폐물은 혈액이 실어 가요.' }];
  function mol(c, k, x, y, r, col) {
    if (k === 'o2') { el(c, x - r * .55, y, r * .72, r * .72, 0, col, '#7c1f16', 2); el(c, x + r * .55, y, r * .72, r * .72, 0, col, '#7c1f16', 2); }
    else if (k === 'co2') { el(c, x - r * .95, y, r * .55, r * .55, 0, '#ff8a7c', '#7c1f16', 2); el(c, x + r * .95, y, r * .55, r * .55, 0, '#ff8a7c', '#7c1f16', 2); el(c, x, y, r * .68, r * .68, 0, col, '#35465a', 2); }
    else { var n = k === 'nu' ? 6 : 4, i; c.beginPath(); for (i = 0; i < n; i++) { var a = i / n * TAU + (k === 'nu' ? 0 : .785); c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = k === 'nu' ? '#7a6200' : '#4a2a80'; c.lineWidth = 2.5; c.stroke(); }
  }
  function createSwap() {
    var S, out = [];
    function reset() { S = { t: 0, ok: {}, drag: null, msg: '', mt: 0, shake: {} }; }
    reset();
    var HOME = SW.bot + 4;
    function hit(x, y) { var i; for (i = 0; i < 4; i++) { var d = KIND[i]; if (!S.ok[d.k] && Math.abs(x - d.x) < 105 && Math.abs(y - HOME) < 62) return d; } return null; }
    function cells(c) {
      var r = rnd(33), i;
      [[0, 280], [280, 570], [570, 850], [850, 1120]].forEach(function (s, j) {
        var x = s[0] + 6, w = s[1] - s[0] - 12;
        box(c, x, 444, w, 250, 62, lg(c, 0, 444, 0, 694, [[0, '#f6c9a8'], [1, '#d99773']]), '#8a5238', 4);
        el(c, x + w * (.4 + .2 * r()), 610, 46, 34, r(), '#9a6ab0', '#5f3a78', 3);
        for (i = 0; i < 16; i++) el(c, x + 24 + r() * (w - 48), 470 + r() * 200, 4 + r() * 5, 4 + r() * 4, 0, 'rgba(150,80,60,.3)');
      });
      tag(c, '둘레의 세포', 1010, 725, 30, '#ffd9bd');
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(S.ok).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) { var d = hit(x, y); if (!d) return false; S.drag = { d: d, x: x, y: y }; return true; },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var g = S.drag; if (!g) return; S.drag = null; var d = g.d, dy = g.y - HOME;
        if (Math.abs(dy) < 55) { S.msg = '혈액 속이나 세포 쪽으로 더 멀리 끌어요'; S.mt = 3; return; }
        var dir = dy > 0 ? 1 : -1;
        if (dir !== d.to) { S.msg = '다시 생각해요. ' + d.n + (d.to > 0 ? '은(는) 누가 쓸까요?' : '은(는) 어디에서 생길까요?'); S.mt = 4; S.shake[d.k] = .6; return; }
        S.ok[d.k] = S.t || .001; S.msg = '';
        out.push('<b style="color:' + d.col + '">' + d.n + '</b> ' + (d.to > 0 ? '혈액 → 세포' : '세포 → 혈액') + ' · ' + d.why);
      },
      step: function (dt) { S.t += dt; if (S.mt > 0) { S.mt -= dt; if (S.mt <= 0) S.msg = ''; } for (var k in S.shake) if (S.shake[k] > 0) S.shake[k] -= dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        cells(c);
        box(c, -10, SW.top, 1140, SW.bot - SW.top, 0, lg(c, 0, SW.top, 0, SW.bot, [[0, '#7a2430'], [.5, '#9a3038'], [1, '#7a2430']]));
        var i; for (i = 0; i < 9; i++) { var x = ((i * 135 + S.t * 26) % 1210) - 45; rbc(c, x, (SW.top + SW.bot) / 2 + Math.sin(i * 2.3) * 22 - 6, 44, .25 * Math.sin(i), .92); }
        [SW.top, SW.bot].forEach(function (y, j) {
          box(c, -10, y - 9, 1140, 18, 9, '#f2b3a6', '#8a3a34', 3);
          [150 + j * 120, 520 + j * 90, 900 - j * 60].forEach(function (x, m) { el(c, x, y + (j ? 4 : -4), 56, 13, 0, '#f2b3a6', '#8a3a34', 3); el(c, x, y + (j ? 4 : -4), 34, 8, 0, '#7a4a9c'); c.strokeStyle = '#8a3a34'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 150, y - 9); c.lineTo(x + 172, y + 9); c.stroke(); });
        });
        /* 맞힌 물질: 정한 방향으로 벽을 건너감 */
        KIND.forEach(function (d) {
          if (!S.ok[d.k]) return; var r = rnd(d.x), j;
          for (j = 0; j < 7; j++) { var u = ((S.t - S.ok[d.k]) * .28 + j / 7) % 1, ya = 285, yb = 530, y = d.to > 0 ? ya + (yb - ya) * u : yb - (yb - ya) * u; if ((S.t - S.ok[d.k]) * .28 + j / 7 < 1 && u > (S.t - S.ok[d.k]) * .28) continue;
            c.globalAlpha = Math.min(1, Math.min(u, 1 - u) * 6); mol(c, d.k, d.x + (r() - .5) * 130, y, 13, d.col); c.globalAlpha = 1; }
          tag(c, d.n + (d.to > 0 ? ' ↓' : ' ↑'), d.x, 420, 30, d.col, '#7cf29a');
        });
        KIND.forEach(function (d) {
          if (S.ok[d.k]) return; var x = d.x, y = HOME, g = S.drag && S.drag.d === d;
          if (g) { x = S.drag.x; y = S.drag.y; } else if (S.shake[d.k] > 0) x += Math.sin(S.t * 45) * 9;
          box(c, x - 100, y - 52, 200, 104, 22, 'rgba(10,16,28,.95)', g ? '#fff' : '#ffd60a', 4); mol(c, d.k, x, y - 20, 16, d.col); T(c, d.n, x, y + 36, '#fff', 30, 'center', 900, 184);
        });
        tag(c, '모세혈관 속 (혈액)', 190, 140, 32, '#ff9d8f');
        T(c, '벽 위의 카드를 위(혈액)나 아래(세포)로 끌어요', 1090, 70, '#ffd60a', 30, 'right', 900, 690);
        T(c, '어느 쪽으로 더 많이 옮겨 갈까요?', 1090, 122, '#cfe0ff', 28, 'right', 700, 690);
        if (S.msg) { box(c, 200, 702, 620, 52, 14, 'rgba(5,10,18,.95)', '#ff9d8f', 3); T(c, S.msg, 510, 739, '#ff9d8f', 30, 'center', 900, 596); }
      }
    };
  }

  /* ================= 실험 3: 혈액 나누기 ================= */
  var TB = { x: 520, top: 120, bot: 660, w: 150 };
  var LAYER = [
    { k: 'up', n: '위층', y0: 168, y1: 438, say: '노르스름한 액체예요. 대부분 물이고, 둥근 알갱이 세포는 거의 없어요.' },
    { k: 'mid', n: '가운데 얇은 층', y0: 438, y1: 470, say: '핵이 있는 큰 세포와, 핵이 없는 아주 작은 조각이 보여요.' },
    { k: 'low', n: '아래층', y0: 470, y1: 660, say: '가운데가 오목한 붉은 원반이 빽빽해요. 핵이 없어요.' }];
  function tubePath(c, x, y0, y1, w) { c.beginPath(); c.moveTo(x - w / 2, y0); c.lineTo(x - w / 2, y1 - w / 2); c.arc(x, y1 - w / 2, w / 2, Math.PI, 0, true); c.lineTo(x + w / 2, y0); }
  function testTube(c, x, y0, y1, w, sep) {
    c.save(); tubePath(c, x, y0, y1, w); c.closePath(); c.fillStyle = 'rgba(200,230,255,.1)'; c.fill(); c.clip();
    var h = y1 - y0, top = y0 + h * .09;
    if (!sep) { c.fillStyle = lg(c, x - w / 2, 0, x + w / 2, 0, [[0, '#6e0a14'], [.35, '#c4202a'], [1, '#5c0810']]); c.fillRect(x - w, top, w * 2, h); }
    else {
      var a = top + (y1 - top) * .53, b = a + h * .06;
      c.fillStyle = lg(c, x - w / 2, 0, x + w / 2, 0, [[0, '#d9a93a'], [.35, '#f7dd86'], [1, '#c4932a']]); c.fillRect(x - w, top, w * 2, a - top);
      c.fillStyle = '#e8e6da'; c.fillRect(x - w, a, w * 2, b - a);
      c.fillStyle = lg(c, x - w / 2, 0, x + w / 2, 0, [[0, '#5c0810'], [.35, '#a8161f'], [1, '#48050c']]); c.fillRect(x - w, b, w * 2, y1);
    }
    el(c, x, top, w / 2, w * .07, 0, 'rgba(255,255,255,.22)'); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(x - w * .34, y0, w * .09, h - w * .3);
    c.restore();
    tubePath(c, x, y0, y1, w); c.strokeStyle = 'rgba(230,244,255,.85)'; c.lineWidth = 4; c.stroke(); box(c, x - w / 2 - 9, y0 - 12, w + 18, 18, 6, '#c9d8e8', '#6a7c92', 2);
  }
  function view(c, k, x, y, R, t) {
    c.save(); c.beginPath(); c.arc(x, y, R, 0, TAU); c.clip(); c.fillStyle = k === 'up' ? '#f6e3a0' : '#f4dfb0'; c.fillRect(x - R, y - R, R * 2, R * 2);
    var r = rnd(k === 'up' ? 2 : k === 'mid' ? 8 : 14), i;
    if (k === 'up') { for (i = 0; i < 60; i++) { var a = r() * TAU, d = Math.sqrt(r()) * R; el(c, x + Math.cos(a) * d + Math.sin(t + i) * 4, y + Math.sin(a) * d + Math.cos(t * .8 + i) * 4, 3, 3, 0, i % 2 ? 'rgba(90,140,200,.7)' : 'rgba(170,120,40,.7)'); } }
    else if (k === 'mid') { wbc(c, x - 52, y - 30, 66, t); wbc(c, x + 80, y + 70, 56, t + 2); [[55, -92], [96, -40], [-96, 72], [-30, 96], [18, 40], [-118, -44], [30, -130], [118, 12]].forEach(function (p, j) { plt(c, x + p[0] + Math.sin(t + j) * 3, y + p[1] + Math.cos(t + j) * 3, 17, j + 3); }); }
    else { for (i = 0; i < 26; i++) { var a2 = i * 2.4, d2 = Math.sqrt(i / 26) * R * .96; rbc(c, x + Math.cos(a2) * d2 + Math.sin(t + i) * 2, y + Math.sin(a2) * d2 + Math.cos(t + i) * 2, 36, r() * 3, .7 + r() * .3); } box(c, x - 88, y + 76, 176, 70, 14, 'rgba(255,255,255,.94)', '#8a5238', 2); rbcSide(c, x - 28, y + 111, 46); c.font = '800 28px Pretendard Variable, system-ui'; c.textAlign = 'center'; c.fillStyle = '#5a2a10'; c.fillText('옆', x + 56, y + 121); }
    c.restore(); c.beginPath(); c.arc(x, y, R, 0, TAU); c.strokeStyle = '#dbe8f6'; c.lineWidth = 10; c.stroke();
  }
  function createSpin() {
    var S, out = [], seen = {};
    var HOME = { x: 160, y: 250 }, CF = { x: 640, y: 420, r: 215 }, LH = { x: 660, y: 700 };
    function reset() { S = { t: 0, stage: 0, sp: 0, tx: HOME.x, ty: HOME.y, lx: LH.x, ly: LH.y, drag: null, at: null, msg: '' }; seen = {}; }
    reset();
    return {
      reset: function () { out.length = 0; reset(); },
      info: function () { return { n: (S.stage === 2 ? 1 : 0) + Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.stage === 0 && Math.abs(x - S.tx) < 90 && Math.abs(y - S.ty) < 190) { S.drag = 't'; S.dx = S.tx - x; S.dy = S.ty - y; return true; }
        if (S.stage === 2 && Math.hypot(x - S.lx, y - S.ly) < 80) { S.drag = 'l'; S.dx = S.lx - x; S.dy = S.ly - y; return true; }
        return false;
      },
      move: function (x, y) {
        if (S.drag === 't') { S.tx = x + S.dx; S.ty = y + S.dy; }
        else if (S.drag === 'l') {
          S.lx = x + S.dx; S.ly = y + S.dy;
          if (Math.abs(S.lx - TB.x) < TB.w / 2 + 20) LAYER.forEach(function (L) { if (S.ly >= L.y0 && S.ly < L.y1) { S.at = L; } });
        }
      },
      up: function () {
        if (S.drag === 't') { if (Math.hypot(S.tx - CF.x, S.ty - CF.y) < CF.r) { S.stage = 1; S.sp = 0; out.push('<b style="color:#ffd60a">돌리기 전</b> 시험관 속은 온통 붉은색 한 가지로 보여요.'); } else { S.tx = HOME.x; S.ty = HOME.y; } }
        else if (S.drag === 'l' && S.at && !seen[S.at.k] && Math.abs(S.lx - TB.x) < TB.w / 2 + 20 && S.ly >= S.at.y0 && S.ly < S.at.y1) { seen[S.at.k] = 1; out.push('<b style="color:#7cf29a">' + S.at.n + '</b> ' + S.at.say); }
        S.drag = null;
      },
      step: function (dt) { S.t += dt; if (S.stage === 1) { S.sp += dt; if (S.sp > 3.6) { S.stage = 2; out.push('<b style="color:#ffd60a">돌린 뒤</b> 위는 노르스름한 액체, 아래는 붉은 층. 사이에 얇은 흰 층이 있어요.'); } } },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        if (S.stage < 2) {
          /* 원심 분리기 (위에서 본 모습) */
          box(c, CF.x - 260, CF.y - 260, 520, 520, 60, lg(c, CF.x - 260, CF.y - 260, CF.x + 260, CF.y + 260, [[0, '#aebccd'], [1, '#5c6b80']]), '#33415a', 4);
          el(c, CF.x, CF.y, CF.r, CF.r, 0, '#1b2638', '#dbe8f6', 6);
          var sp = S.stage === 1 ? Math.sin(Math.min(1, S.sp / 3.6) * Math.PI) : 0, ang = S.stage === 1 ? (S.sp - Math.sin(S.sp * TAU / 3.6) * 3.6 / TAU) * 17 : 0, i;
          c.save(); c.translate(CF.x, CF.y); c.rotate(ang);
          for (i = 0; i < 4; i++) { c.save(); c.rotate(i * TAU / 4); box(c, 30, -14, 150, 28, 14, '#8fa0b6', '#3b4a62', 2); if (S.stage === 1 && i % 2 === 0) { c.save(); c.translate(120, 0); c.rotate(-Math.PI / 2); testTube(c, 0, -62, 62, 34, false); c.restore(); } c.restore(); }
          el(c, 0, 0, 42, 42, 0, '#c9d8e8', '#3b4a62', 4); c.restore();
          if (sp > .2) { c.strokeStyle = 'rgba(200,225,255,' + sp * .5 + ')'; c.lineWidth = 5; [0, 2, 4].forEach(function (k) { c.beginPath(); c.arc(CF.x, CF.y, CF.r - 24, ang + k, ang + k + 1.1); c.stroke(); }); }
          tag(c, S.stage === 1 ? '빠르게 돌리는 중…' : '빠르게 돌리는 장치', CF.x, 718, 34, '#cfe0ff');
          if (S.stage === 0) {
            testTube(c, S.tx, S.ty - 160, S.ty + 160, 84, false);
            tag(c, '혈액 (모형)', S.tx, S.ty + 210, 32, '#ff9d8f');
            T(c, '시험관을 장치로 끌어요 →', 40, 690, '#ffd60a', 34, 'left', 900, 330);
          } else tag(c, '같은 무게를 마주 놓고 돌려요', 230, 380, 28, '#cfe0ff');
          return;
        }
        testTube(c, TB.x, TB.top, TB.bot, TB.w, true);
        LAYER.forEach(function (L, i) {
          var y = [300, 455, 572][i], on = S.at === L;
          c.strokeStyle = on ? '#ffd60a' : 'rgba(255,255,255,.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(TB.x - TB.w / 2 - 4, y); c.lineTo(342, y); c.stroke();
          tag(c, L.n, 236, y, 32, on ? '#ffd60a' : '#fff', on ? '#ffd60a' : null);
        });
        if (S.at) { view(c, S.at.k, 890, 360, 190, S.t); tag(c, S.at.n + ' 확대', 890, 600, 32, '#ffd60a'); }
        else { el(c, 890, 360, 190, 190, 0, 'rgba(255,255,255,.04)', 'rgba(255,255,255,.25)', 4); T(c, '돋보기를 층에', 890, 345, '#cfe0ff', 34, 'center', 800); T(c, '끌어 놓아요', 890, 395, '#cfe0ff', 34, 'center', 800); }
        c.save(); c.translate(S.lx, S.ly); c.lineCap = 'round'; c.strokeStyle = '#7a5a32'; c.lineWidth = 20; c.beginPath(); c.moveTo(36, 30); c.lineTo(88, 40); c.stroke(); el(c, 0, 0, 47, 47, 0, 'rgba(190,225,255,.18)', '#ffd60a', 10); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 32, 3.6, 4.8); c.stroke(); c.restore();
        T(c, '혈액 (모형)', TB.x, 78, '#ff9d8f', 34, 'center', 900);
        T(c, '얇은 층은 잘 보이게 두껍게 그렸어요', 890, 90, '#cfe0ff', 28, 'center', 700, 430);
      }
    };
  }

  window.AN5 = { rbc: rbc, rbcSide: rbcSide, wbc: wbc, plt: plt, cross: cross, skin: skin, network: network, tag: tag, testTube: testTube, view: view, mol: mol, createVein: createVein, createSwap: createSwap, createSpin: createSpin };
})();
