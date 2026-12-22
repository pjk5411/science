/* 지권의 변화 6차시 「암석의 순환」 · 실험 핵심 (교사 화면·학생 태블릿·게임이 같이 씀)
   CR6.createJourney : 돌 하나를 끌어 지표·바다 밑·땅속 깊은 곳·아주 뜨거운 곳에 놓아 어떻게 바뀌는지 모음
   CR6.createRing    : 암석의 순환 고리 만들기 — 지금 암석을 끌어 다음 것에 놓고, 알맞은 과정을 골라 고리를 완성
   CR6.land / snapY / net / token / magma : 개념 장면·표지·게임이 같이 쓰는 그림
   과학 약속
   - 화성암·퇴적암·변성암 어느 것이든 지표에 드러나면 부서지고 운반되어 퇴적물이 될 수 있음
   - 퇴적물은 눌리고 굳어 퇴적암. 암석은 높은 열·압력에서 녹지 않고 변성암, 녹으면 마그마, 마그마가 식어 굳으면 화성암
   - 퇴적물에서 바로 변성암·마그마가 되지 않고 먼저 퇴적암이 된 뒤 바뀜. 길은 여러 갈래(한 방향 원이 아님)
   - 깊이·시간은 크게 줄였고 「모형」이라고 밝힘
   그림의 암석은 5차시 도구(CR5.rock · slab)를 씀. CR5 를 먼저 불러야 함.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
var CR6 = (function () {
  'use strict';
  var TAU = Math.PI * 2, F = 'px Pretendard Variable, Pretendard, system-ui';
  function rr(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + F; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function pill(c, s, x, y, col, px, bg) { px = px || 22; c.font = '800 ' + px + F; var w = c.measureText(s).width + 30, z = parseFloat((/([\d.]+)px/.exec(c.font) || [0, px])[1]); c.fillStyle = bg || 'rgba(10,14,22,.92)'; rr(c, x - w / 2, y - z * 1.08, w, z * 1.55, 12); c.fill(); c.fillStyle = col || '#fff'; c.textAlign = 'center'; c.fillText(s, x, y); }
  function fit(c, s, x, y, mw, col, px, wt) { var p = px; c.font = (wt || 800) + ' ' + p + F; while (p > 12 && c.measureText(s).width > mw) { p--; c.font = (wt || 800) + ' ' + p + F; } c.fillStyle = col || '#fff'; c.textAlign = 'center'; c.fillText(s, x, y); }
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function ss(a, b, v) { var t = cl((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function hs(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function inB(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function arrowF(c, x1, y1, x2, y2, col, w) { var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .6, bx = x2 - ux * h, by = y2 - uy * h;
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.fill(); }
  function R5() { return window.CR5; }

  /* =========================================================
     땅 단면 풍경 (1120×760): 왼쪽 화강암 산 → 강 → 바다(바닥에 쌓인 층) → 화산섬, 아래 땅속 깊은 곳·마그마
     ========================================================= */
  var SEA = 318;
  function S(x) {
    var y = 312 - 236 * Math.exp(-Math.pow((x - 170) / 118, 2)) - 96 * Math.exp(-Math.pow((x - 322) / 58, 2)) - 44 * Math.exp(-Math.pow((x - 30) / 62, 2));
    y += 74 * ss(596, 742, x);
    var cone = Math.max(0, 1 - Math.abs(x - 1008) / 126); y -= 138 * Math.pow(cone, 1.35);
    if (Math.abs(x - 1008) < 15) y += 12 * (1 - Math.abs(x - 1008) / 15);
    y += (CRA.f2(x * .045, 7, 3) - .5) * (x < 420 ? 22 : 9);
    return y;
  }
  function ridged(x, y) { return 1 - Math.abs(2 * CRA.n2(x, y) - 1); }
  function far(x) { return 262 - 46 * Math.exp(-Math.pow((x - 520) / 90, 2)) - 62 * Math.exp(-Math.pow((x - 760) / 120, 2)) - 40 * Math.exp(-Math.pow((x - 380) / 60, 2)) + (CRA.f2(x * .02, 11, 4) - .5) * 40; }
  /* 산의 울퉁불퉁한 면(능선·골짜기) 높이 */
  function hgt(x, y) { var wx = x + (CRA.f2(x * .02, y * .02, 3) - .5) * 40, r1 = ridged((wx * .9 + y * .45) * .022, (y - wx * .32) * .009), r2 = ridged((wx - y * .5) * .05 + 7, (y + wx * .2) * .025); return .62 * r1 * r1 + .24 * r2 * r2 + .3 * CRA.f2(x * .03, y * .03, 4); }
  function landImg(k) {
    return CRA.cache('L6' + k, function () {
      var W = Math.round(1120 * k), H = Math.round(760 * k), ST = [], FA = [], SL = [];
      for (var i = 0; i < W; i++) { var X = i / k; ST.push(S(X)); FA.push(far(X)); SL.push((S(X + 16) - S(X - 16)) / 32); }
      return CRA.pix(W, H, function (px, py, O) {
        var x = px / k, y = py / k, s = ST[px], d = y - s, col, f = 1, sp = CRA.hash(px, py);
        if (d < -1) {
          if (y > SEA && x > 590) {
            var w = ss(SEA, 392, y), rip = CRA.n2(x * .022 / (.3 + w), y * .3); col = CRA.mix([104, 178, 208], [20, 66, 112], Math.pow(w, .7)); f = .9 + .2 * rip; if (y < SEA + 3) { col = [206, 236, 248]; f = 1; }
          } else {
            col = CRA.mix([58, 112, 176], [204, 230, 244], cl(y / 310, 0, 1));
            if (y > FA[px] && x > 250) { var v = .95 + .08 * ridged(x * .012 + y * .006, y * .012) + .07 * CRA.f2(x * .04, y * .04, 3); col = CRA.mix([112, 142, 172], [164, 190, 208], ss(200, 320, y)); f = v; }
          }
          O[0] = col[0] * f; O[1] = col[1] * f; O[2] = col[2] * f; return;
        }
        /* ── 땅속 지층(부드러운 띠) ── */
        var warp = 16 * Math.sin(x * .0092 + 1.1) + 9 * Math.sin(x * .023 + 2.6) + (CRA.f2(x * .012, y * .012, 3) - .5) * 14;
        var yy = y + warp, gr = CRA.f2(x * .11, y * .11, 3), fine = CRA.n2(x * .45, y * .45);
        var soil = [[150, 112, 76], [168, 134, 94], [132, 100, 74], [158, 128, 98], [118, 96, 82], [140, 110, 86]];
        if (yy < 640) {
          var th = 33, b = yy / th, bi = Math.floor(b), bf = b - bi;
          col = soil[((bi % 6) + 6) % 6];
          var deep = ss(430, 540, yy); col = CRA.mix(col, ((bi % 2) ? [96, 58, 52] : [118, 68, 56]), deep);
          var red = ss(590, 640, yy); col = CRA.mix(col, [142, 56, 32], red);
          f = .93 + .14 * gr + (fine - .5) * .09;
          if (bf < .07) f *= .76; else if (bf < .16) f *= 1.09;
          if (sp > .985) f *= 1.22; else if (sp < .012) f *= .72;
          if (yy > 480 && CRA.n2(x * .19, y * .19) > .8) f *= 1.16;
        } else {
          var u = cl((yy - 640) / 120, 0, 1), sw = CRA.f2(x * .008 + CRA.f2(x * .01, y * .02, 3) * 1.8, y * .016, 3);
          col = CRA.mix([150, 52, 28], [232, 112, 34], u); col = CRA.mix(col, [255, 190, 78], ss(.52, .78, sw) * (.35 + .65 * u)); col = CRA.mix(col, [110, 34, 20], ss(.56, .8, 1 - sw) * .6); f = .95 + .1 * gr;
          var edge = ss(0, 14, yy - 640); col = CRA.mix([142, 56, 32], col, edge);
        }
        /* ── 지표 가까이 ── */
        var volc = x > 884 && x < 1132 && y < 392 && d < 96 - Math.abs(x - 1008) * .2;
        if (volc) {
          var ang = Math.atan2(x - 1008, y - 190), gul = ridged(ang * 17 + CRA.n2(y * .03, x * .02) * 1.6, y * .012);
          col = CRA.mix([96, 80, 72], [62, 54, 52], ss(200, 340, y)); f = (.66 + .55 * gul * gul + .2 * CRA.f2(x * .07, y * .07, 3)) * (x < 1008 ? 1.14 : .78);
          if (y > 262 && y < SEA + 4 && d < 16 && CRA.f2(x * .1, y * .1, 3) > .46) { col = [70, 112, 56]; f = .8 + .45 * CRA.n2(x * .3, y * .3); }
          if (y > SEA - 4 && y < SEA + 6 && d < 7 + 6 * CRA.n2(x * .1, 1)) { col = [176, 158, 126]; f = .9 + .2 * gr; }
          if (d < 2.5) f *= 1.22;
          if (y > 362) { var bl = ss(362, 392, y); col = CRA.mix(col, soil[2], bl); }
        } else if (x > 596 && x < 930 && s > SEA && d < 66 + 8 * CRA.n2(x * .02, 4)) {
          /* 바다 밑에 쌓인 자갈·모래·진흙 */
          var lb = (d + (CRA.n2(x * .035, 8) - .5) * 7) / 13, li = Math.floor(lb), lf = lb - li;
          col = [[214, 190, 138], [138, 120, 102], [186, 152, 106], [116, 104, 94], [196, 172, 134], [134, 108, 86]][((li % 6) + 6) % 6];
          f = .92 + .12 * gr + (sp - .5) * .14; if (lf < .1) f *= .74;
          if (li === 2 || li === 4) { var pb = CRA.n2(x * .2, y * .24); if (pb > .7) { col = [222, 212, 194]; f = .8 + .35 * (pb - .7) * 3; } }
        } else if (x < 540 && s < 310) {
          /* 산: 드러난 화강암 능선과 아래쪽 숲 */
          var fade = Math.max(ss(292, 372, y + 26 * (CRA.f2(x * .03, y * .03, 3) - .5)), ss(250, 306, s + 30 * (CRA.f2(x * .04, y * .04, 3) - .5)));
          if (fade < 1) {
            var e = 1.6, gx = hgt(x + e, y) - hgt(x - e, y), gy = hgt(x, y + e) - hgt(x, y - e), lam = cl(.72 + gx * 3.4 + gy * 1.6 - SL[px] * .22 * Math.exp(-d / 130), .22, 1.22);
            var rock = [196, 184, 174], g1 = CRA.n2(x * .55, y * .55);
            if (g1 > .72) rock = [208, 170, 156]; else if (g1 < .2) rock = [132, 122, 118];
            rock = CRA.mix(rock, [222, 212, 202], ss(.55, .8, CRA.f2(x * .02, y * .016, 3)));
            var rc = [rock[0] * lam, rock[1] * lam, rock[2] * lam * 1.02];
            var tl = 96 + 74 * CRA.f2(x * .016, 3.3, 3) - 52 * ridged(x * .024, y * .012), fo = ss(tl - 14, tl + 26, d + 34 * (CRA.n2(x * .09, y * .09) - .5));
            fo = Math.max(fo, ss(232, 290, y + 30 * (CRA.n2(x * .05, 7) - .5)));
            if (fo > .03) {
              var G = 9, ti = Math.floor(x / G), tj = Math.floor(y / (G * .8)), best = 9, bx = 0, by = -1, br = 0, bt = 0;
              for (var a = -1; a <= 1; a++) for (var bb = -1; bb <= 1; bb++) { var ci = ti + a, cj = tj + bb, cx = (ci + .2 + .6 * CRA.hash(ci, cj)) * G, cy = (cj + .2 + .6 * CRA.hash(cj, ci + 7)) * G * .8, cr = G * (.58 + .34 * CRA.hash(ci + 3, cj)), dx = (x - cx) / cr, dy = (y - cy) / (cr * .9), q = dx * dx + dy * dy; if (q < 1 && (best >= 1 || cy > by)) { best = q; bx = dx; br = dy; by = cy; bt = CRA.hash(ci, cj + 11); } }
              var cs = best < 1 ? (.36 + .84 * cl(-bx * .55 - br * .5 + Math.sqrt(1 - best) * .65, 0, 1)) * (.62 + .45 * lam) : .26;
              var tc = bt < .7 ? CRA.mix([34, 76, 38], [78, 122, 52], bt / .7) : CRA.mix([62, 102, 42], [104, 136, 54], (bt - .7) / .3);
              rc = CRA.mix(rc, [tc[0] * cs, tc[1] * cs, tc[2] * cs], fo);
            }
            if (d < 2.5) { rc = [rc[0] * 1.2, rc[1] * 1.2, rc[2] * 1.2]; }
            var haze = .14 * (1 - ss(60, 240, y)); rc = CRA.mix(rc, [180, 204, 226], haze);
            O[0] = CRA.mix(rc, [col[0] * f, col[1] * f, col[2] * f], fade)[0]; O[1] = CRA.mix(rc, [col[0] * f, col[1] * f, col[2] * f], fade)[1]; O[2] = CRA.mix(rc, [col[0] * f, col[1] * f, col[2] * f], fade)[2]; O[3] = 255 * cl(d + 1, 0, 1); if (d < 0) O[3] = 255; return;
          }
        }
        if (!volc && d < 15 + 5 * CRA.n2(x * .07, 2) && !(x > 596 && s > SEA)) {
          var gn = CRA.f2(x * .24, y * .24, 3); col = [62 + 62 * gn, 112 + 70 * gn, 42 + 30 * gn]; f = d < 3 ? 1.18 : d > 11 ? .76 : 1;
        }
        O[0] = col[0] * f; O[1] = col[1] * f; O[2] = col[2] * f;
      });
    });
  }
  /* 뜨겁게 빛나는 마그마 덩어리 */
  function magmaTex() {
    return CRA.cache('mg6', function () {
      return CRA.pix(384, 256, function (px, py, O) { var w = CRA.f2(px * .02, py * .03, 4), s = CRA.f2(px * .016 + w * 2.6, py * .022 - w * 2, 5), hot = CRA.ss(.34, .72, s), crack = CRA.ss(.6, .72, CRA.f2(px * .05 + w, py * .06, 3));
        var col = CRA.mix([156, 36, 12], [255, 150, 30], hot); col = CRA.mix(col, [255, 232, 130], CRA.ss(.66, .82, s)); col = CRA.mix(col, [70, 24, 14], crack * (1 - hot) * .85); O[0] = col[0]; O[1] = col[1]; O[2] = col[2]; });
    });
  }
  function blob(c, x, y, rx, ry, t, seed) { c.beginPath(); for (var i = 0; i <= 40; i++) { var a = i * TAU / 40, k = 1 + .07 * Math.sin(a * 3 + t * 1.4 + seed) + .045 * Math.sin(a * 5 - t * 1.1 + seed * 2); var px = x + Math.cos(a) * rx * k, py = y + Math.sin(a) * ry * k; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.closePath(); }
  function magma(c, x, y, rx, ry, t, seed, halo) {
    c.save();
    if (halo !== false) { var h = c.createRadialGradient(x, y, rx * .5, x, y, rx * 1.6); h.addColorStop(0, 'rgba(255,120,30,.4)'); h.addColorStop(1, 'rgba(255,90,20,0)'); c.fillStyle = h; c.beginPath(); c.ellipse(x, y, rx * 1.6, ry * 1.6, 0, 0, TAU); c.fill(); }
    blob(c, x, y, rx, ry, t || 0, seed || 2); c.save(); c.clip(); var off = ((t || 0) * 12) % 96; c.drawImage(magmaTex(), x - rx * 1.5 + off - 48, y - ry * 1.5, rx * 3, ry * 3);
    var g = c.createRadialGradient(x, y - ry * .2, ry * .1, x, y, rx * 1.05); g.addColorStop(0, 'rgba(255,230,140,.25)'); g.addColorStop(1, 'rgba(70,10,4,.5)'); c.fillStyle = g; c.fillRect(x - rx * 1.3, y - ry * 1.3, rx * 2.6, ry * 2.6); c.restore();
    c.strokeStyle = 'rgba(255,190,90,.8)'; c.lineWidth = 3; blob(c, x, y, rx, ry, t || 0, seed || 2); c.stroke(); c.restore();
  }
  var RIVER = null;
  function riverPts() { if (RIVER) return RIVER; RIVER = []; for (var x = 214; x <= 626; x += 8) RIVER.push([x, S(x) + 3 + 3 * Math.sin(x * .05)]); RIVER.push([640, SEA + 2]); return RIVER; }
  /* o.smoke=false 로 화산 연기 끔 */
  function land(c, t, o) {
    o = o || {};
    var k = Math.min(1.5, CRA.scl(c));
    c.drawImage(landImg(k), 0, 0, 1120, 760);
    CRA.cloud(c, 440 + (t * 6) % 80, 96, .5, 3); CRA.cloud(c, 772 - (t * 4) % 60, 130, .36, 5, .92);
    /* 강: 산에서 바다로 */
    var P = riverPts(), i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    for (i = 1; i < P.length; i++) { var a = P[i - 1], b = P[i], w = 1.6 + i * .15; c.strokeStyle = 'rgba(36,70,60,.4)'; c.lineWidth = w + 2.5; c.beginPath(); c.moveTo(a[0], a[1] + 1); c.lineTo(b[0], b[1] + 1); c.stroke(); c.strokeStyle = '#8ec8e8'; c.lineWidth = w; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
    c.strokeStyle = 'rgba(245,252,255,.85)'; c.lineWidth = 1.4; c.setLineDash([3, 17]); c.lineDashOffset = -t * 36; c.beginPath(); P.forEach(function (p, j) { j ? c.lineTo(p[0], p[1] - 1) : c.moveTo(p[0], p[1] - 1); }); c.stroke(); c.setLineDash([]);
    /* 파도 */
    for (i = 0; i < 18; i++) { var gx = 650 + hs(i) * 230, gy = SEA + 6 + hs(i * 3) * 34, al = Math.max(0, Math.sin(t * 2 + i * 1.7)); if (gy > S(gx) - 6) continue; c.strokeStyle = 'rgba(240,250,255,' + (al * .7) + ')'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(gx - 12, gy); c.quadraticCurveTo(gx, gy - 6, gx + 12, gy); c.stroke(); }
    /* 마그마방과 화산으로 올라가는 길 */
    function duct() { c.beginPath(); c.moveTo(1004, 704); c.bezierCurveTo(984, 620, 1030, 520, 1006, 440); c.bezierCurveTo(992, 370, 1010, 300, 1008, S(1008) + 2); }
    c.strokeStyle = 'rgba(80,20,8,.9)'; c.lineWidth = 17; duct(); c.stroke(); c.strokeStyle = '#ff7a1e'; c.lineWidth = 9; duct(); c.stroke();
    c.strokeStyle = '#ffd76a'; c.lineWidth = 4; c.setLineDash([9, 16]); c.lineDashOffset = -t * 30; duct(); c.stroke(); c.setLineDash([]);
    magma(c, 990, 716, 122, 34, t, 4);
    var top = S(1008);
    var gl = c.createRadialGradient(1008, top - 2, 2, 1008, top - 2, 36); gl.addColorStop(0, 'rgba(255,180,70,.95)'); gl.addColorStop(1, 'rgba(255,90,20,0)'); c.fillStyle = gl; c.beginPath(); c.arc(1008, top - 2, 36, 0, TAU); c.fill();
    if (o.smoke !== false) for (i = 0; i < 9; i++) { var u = (t * .18 + i / 9) % 1, sx = 1008 + (hs(i * 7) - .3) * 50 * u + Math.sin(t + i) * 4, sy = top - 8 - u * 100, r = 7 + 24 * u; var sg = c.createRadialGradient(sx - r * .3, sy - r * .3, 1, sx, sy, r); sg.addColorStop(0, 'rgba(176,170,170,' + (.75 * (1 - u)) + ')'); sg.addColorStop(1, 'rgba(90,86,88,0)'); c.fillStyle = sg; c.beginPath(); c.arc(sx, sy, r, 0, TAU); c.fill(); }
  }

  /* =========================================================
     돌·퇴적물·마그마 그림 (개념·실험·게임 공용)
     ========================================================= */
  var GRAINS = (function () { var o = []; for (var i = 0; i < 46; i++) { var u = hs(i * 3) * 2 - 1, v = hs(i * 5); o.push([u, v * (1 - u * u), .05 + .09 * Math.pow(hs(i * 7), 2), i]); } return o.sort(function (a, b) { return b[1] - a[1]; }); })();
  function pile(c, x, y, r) {
    var base = y + r * .55, top = r * 1.02;
    c.save(); c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(x, base + 3, r * 1.2, r * .16, 0, 0, TAU); c.fill();
    c.beginPath(); c.moveTo(x - r * 1.15, base); c.bezierCurveTo(x - r * .6, base - top * .25, x - r * .35, base - top, x, base - top); c.bezierCurveTo(x + r * .4, base - top, x + r * .62, base - top * .2, x + r * 1.15, base); c.quadraticCurveTo(x, base + r * .14, x - r * 1.15, base); c.closePath(); c.save(); c.clip();
    R5().slab(c, x - r * 1.2, base - top - 4, r * 2.4, top + r * .2, 'sandstone', .9);
    var g = c.createLinearGradient(x - r, base - top, x + r, base); g.addColorStop(0, 'rgba(255,240,210,.22)'); g.addColorStop(1, 'rgba(0,0,0,.38)'); c.fillStyle = g; c.fillRect(x - r * 1.2, base - top - 4, r * 2.4, top + r * .2); c.restore();
    var cols = ['#c9b28a', '#8d7560', '#e3d6bd', '#77706a', '#b98766'];
    GRAINS.forEach(function (p) { var gx = x + p[0] * r * .98, gy = base - p[1] * top * .86, gr = r * p[2] * (1.2 - p[1] * .5), G = c.createRadialGradient(gx - gr * .4, gy - gr * .4, 1, gx, gy, gr * 1.2); G.addColorStop(0, '#fff4de'); G.addColorStop(.35, cols[p[3] % 5]); G.addColorStop(1, '#4a3b2c'); c.fillStyle = G; c.beginPath(); c.ellipse(gx, gy, gr * 1.25, gr, hs(p[3]) * 3, 0, TAU); c.fill(); });
    c.restore();
  }
  /* 편마암 조각이 든 역암 */
  function gncong(c, x, y, r) {
    R5().rock(c, x, y, r, 'cong', { seed: 7, shadow: false });
    [[-.42, -.1, .3, .2, -.5], [.22, -.28, .26, .18, .7], [.36, .2, .28, .19, -.2], [-.14, .24, .24, .17, 1.1]].forEach(function (p) {
      var px = x + p[0] * r, py = y + p[1] * r, a = p[2] * r, b = p[3] * r;
      c.save(); c.translate(px, py); c.rotate(p[4]);
      c.fillStyle = 'rgba(30,18,10,.55)'; c.beginPath(); c.ellipse(2, 3, a + 2, b + 2, 0, 0, TAU); c.fill();
      c.beginPath(); c.ellipse(0, 0, a, b, 0, 0, TAU); c.clip(); R5().slab(c, -a, -a, a * 2, a * 2, 'gneiss', .55);
      var g = c.createRadialGradient(-a * .35, -b * .45, 1, 0, 0, a * 1.1); g.addColorStop(0, 'rgba(255,255,255,.22)'); g.addColorStop(.6, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.4)'); c.fillStyle = g; c.fillRect(-a, -b, a * 2, b * 2);
      c.restore();
    });
  }
  /* 지표에서 빨리 식은 화성암: 결정이 아주 작고 밝은 빛 (어떤 암석이 녹았는지에 따라 색이 다르므로 어두운 현무암으로 정하지 않음) */
  function fine(c, x, y, r) {
    var k = CRA.scl(c), W = Math.ceil(r * 3 * k), cv = CRA.cache('fine' + W + '|' + r, function () {
      var o = document.createElement('canvas'); o.width = W; o.height = W; var g = o.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); R5().rock(g, r * 1.5, r * 1.5, r, 'basalt', { shadow: false });
      /* 밝게: 명암을 늘려 올림(결과 그늘은 살림) */
      var im = g.getImageData(0, 0, W, W), D = im.data;
      for (var i = 0; i < D.length; i += 4) { if (!D[i + 3]) continue; D[i] = 48 + D[i] * 1.75; D[i + 1] = 42 + D[i + 1] * 1.7; D[i + 2] = 38 + D[i + 2] * 1.62; }
      g.putImageData(im, 0, 0); return o; });
    c.drawImage(cv, x - r * 1.5, y - r * 1.5, r * 3, r * 3);
  }
  var NAME = { ig: '화성암', sd: '퇴적물', sed: '퇴적암', meta: '변성암', mg: '마그마' };
  var LOOK = { ig: 'granite', sed: 'sandstone', meta: 'gneiss' };
  function token(c, k, x, y, r, t, look) {
    if (k === 'sd') pile(c, x, y, r * .95);
    else if (k === 'mg') magma(c, x, y, r, r * .76, t || 0, 7);
    else if (look === 'gncong') gncong(c, x, y, r);
    else if (look === 'fine') fine(c, x, y, r);
    else if (look === 'bsand') { c.save(); c.translate(x, y); pile(c, 0, 0, r * .95); c.globalCompositeOperation = 'source-atop'; c.restore(); c.save(); var base = y + r * .52; c.beginPath(); c.moveTo(x - r * 1.09, base); c.bezierCurveTo(x - r * .57, base - r * .24, x - r * .33, base - r * .97, x, base - r * .97); c.bezierCurveTo(x + r * .38, base - r * .97, x + r * .59, base - r * .2, x + r * 1.09, base); c.closePath(); c.fillStyle = 'rgba(18,18,24,.72)'; c.fill(); for (var i = 0; i < 40; i++) dot(c, x + (hs(i) - .5) * r * 1.3, base - hs(i * 3) * r * .62 * (1 - Math.abs(hs(i) - .5)), 2 + 2 * hs(i * 5), i % 3 ? '#4a4a52' : '#8a8a94'); c.restore(); }
    else R5().rock(c, x, y, r, look || LOOK[k], { shadow: false });
  }

  /* =========================================================
     암석의 순환 그물 그림 (실험 고리 · 개념 장면 공용)
     ========================================================= */
  /* 가운데 변성암, 둘레에 퇴적물·화성암·마그마·퇴적암: 화살표가 서로 엇갈리지 않는 배치 */
  var NODE = { meta: [560, 376], sd: [560, 90], ig: [950, 376], mg: [560, 630], sed: [170, 376] };
  var PROC = { W: '부서지고 운반', L: '눌리고 굳음', P: '높은 열·압력', M: '녹음', C: '식어서 굳음' };
  var PSH = { W: '부서짐·운반', L: '눌려 굳음', P: '열·압력', M: '녹음', C: '식어 굳음' };
  var EDGE = { 'ig>sd': 'W', 'sed>sd': 'W', 'meta>sd': 'W', 'sd>sed': 'L', 'ig>meta': 'P', 'sed>meta': 'P', 'ig>mg': 'M', 'sed>mg': 'M', 'meta>mg': 'M', 'mg>ig': 'C' };
  /* 가운데에서 바깥으로 휜 정도. 같은 두 곳을 오가는 화살표는 안팎으로 벌림 */
  var BOW = { 'ig>sd': 56, 'sed>sd': 122, 'sd>sed': -6, 'ig>mg': 122, 'mg>ig': -6, 'sed>mg': 56 };
  var NR = 72;
  function curve(key) {
    var p = key.split('>'), a = NODE[p[0]], b = NODE[p[1]], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, ox = mx - 560, oy = my - 376, ol = Math.hypot(ox, oy) || 1, bow = BOW[key] || 0;
    var cx = mx + ox / ol * bow, cy = my + oy / ol * bow;
    var d1 = Math.hypot(cx - a[0], cy - a[1]), d2 = Math.hypot(cx - b[0], cy - b[1]);
    return [a[0] + (cx - a[0]) / d1 * (NR + 7), a[1] + (cy - a[1]) / d1 * (NR + 7), cx, cy, b[0] + (cx - b[0]) / d2 * (NR + 9), b[1] + (cy - b[1]) / d2 * (NR + 9)];
  }
  function qp(C, u) { var v = 1 - u; return [v * v * C[0] + 2 * v * u * C[2] + u * u * C[4], v * v * C[1] + 2 * v * u * C[3] + u * u * C[5]]; }
  function edge(c, key, col, w, t, label) {
    var C = curve(key), end = qp(C, 1), pre = qp(C, .88), L = Math.hypot(end[0] - pre[0], end[1] - pre[1]) || 1, ux = (end[0] - pre[0]) / L, uy = (end[1] - pre[1]) / L, h = Math.max(20, w * 3), bx = end[0] - ux * h, by = end[1] - uy * h;
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(C[0], C[1]);
    for (var i = 1; i <= 24; i++) { var q = qp(C, i / 24); if (Math.hypot(q[0] - end[0], q[1] - end[1]) < h * .8) break; c.lineTo(q[0], q[1]); }
    c.lineTo(bx, by); c.stroke();
    c.fillStyle = col; c.beginPath(); c.moveTo(end[0], end[1]); c.lineTo(bx - uy * h * .55, by + ux * h * .55); c.lineTo(bx + uy * h * .55, by - ux * h * .55); c.closePath(); c.fill();
    if (t != null) { var u = (t * .35) % 1, d = qp(C, u); dot(c, d[0], d[1], w * .9, '#fff'); }
    if (label !== false) { var m = qp(C, .5); pill(c, PSH[EDGE[key]], m[0], m[1] + 8, col === '#ffd60a' ? '#ffd60a' : '#e8f2ff', 21, 'rgba(8,14,24,.94)'); }
  }
  function node(c, k, t, o) {
    var p = NODE[k]; o = o || {};
    c.fillStyle = o.fill || 'rgba(32,46,66,.96)'; c.beginPath(); c.arc(p[0], p[1], NR, 0, TAU); c.fill();
    c.strokeStyle = o.ring || 'rgba(160,190,225,.45)'; c.lineWidth = o.ringW || 3; c.beginPath(); c.arc(p[0], p[1], NR, 0, TAU); c.stroke();
    token(c, k, p[0], p[1] - 14, 42, t);
    pill(c, NAME[k], p[0], p[1] + 52, o.col || '#fff', 25);
  }

  /* =========================================================
     실험 1 · 돌의 여행: 놓는 곳에 따라 바뀜
     ========================================================= */
  var ZONE = { surf: '지표', sea: '바다 밑', under: '얕은 땅속', deep: '땅속 깊은 곳', hot: '아주 뜨거운 곳' };
  function zoneOf(x, y) { var s = S(x); if (y >= 640) return 'hot'; if (y >= 500) return 'deep'; if (y < s + 28 && (x < 612 || s < SEA)) return 'surf'; if (x >= 612 && x < 920 && y < s + 74) return 'sea'; return 'under'; }
  function snapY(x, y, z) { var s = S(x); if (z === 'surf') return s - 30; if (z === 'sea') return s + 26; if (z === 'deep') return cl(y, 545, 592); if (z === 'hot') return cl(y, 646, 652); return cl(y, s + 44, 468); }
  var VERB = { W: '지표에서 부서지고 운반', L: '눌리고 굳어짐', P: '높은 열·압력', M: '녹음', C: '식어서 굳음' };
  function createJourney() {
    var T, logs = [], found = {}, clock = 0;
    var START = [{ k: 'ig', b: { x: 600, y: 14, w: 160, h: 58 } }, { k: 'sed', b: { x: 772, y: 14, w: 160, h: 58 } }, { k: 'meta', b: { x: 944, y: 14, w: 160, h: 58 } }];
    function fresh(k) {
      var x = k === 'ig' ? 196 : k === 'sed' ? 800 : 520, y = k === 'ig' ? S(196) - 30 : k === 'sed' ? S(800) + 26 : 566;
      T = { start: k, k: k, look: LOOK[k], x: x, y: y, drag: false, q: [], p: null, ox: 0, oy: 0, moved: false, msg: '돌을 끌어 여러 곳에 놓아 봐요' };
    }
    function down(x, y) {
      for (var i = 0; i < 3; i++) if (inB(START[i].b, x, y)) { fresh(START[i].k); T.msg = NAME[T.k] + '에서 시작해요. 끌어서 놓아 봐요'; return true; }
      if (Math.hypot(x - T.x, y - T.y) < 76) {
        T.drag = true; T.moved = false; T.ox = x - T.x; T.oy = y - T.y;
        if (T.p && T.p.type === 'T') T.p = null;
        T.hold = T.p; T.p = null; return true;
      }
      return false;
    }
    function move(x, y) { if (!T.drag) return; var nx = cl(x - T.ox, 52, 1068), ny = cl(y - T.oy, 96, 654); if (Math.hypot(nx - T.x, ny - T.y) > 2) T.moved = true; T.x = nx; T.y = ny; }
    function up() {
      if (!T.drag) return; T.drag = false;
      if (!T.moved) { T.p = T.hold; return; }
      var z = zoneOf(T.x, T.y); T.y = snapY(T.x, T.y, z); T.zone = z; T.q = []; T.p = null;
      var k = T.k, rock = k === 'ig' || k === 'sed' || k === 'meta';
      if (z === 'surf') {
        if (rock) T.q = ['W', 'T', 'L']; else if (k === 'sd') T.q = ['T', 'L']; else T.q = ['C'];
      } else if (z === 'sea' || z === 'under') {
        if (k === 'sd') T.q = ['L']; else if (k === 'mg') T.q = ['C'];
        else T.msg = z === 'sea' ? '바다 밑에 놓였어요. 겉으로는 뚜렷한 변화가 없어요' : '얕은 땅속은 열과 압력이 크지 않아 거의 그대로예요';
      } else if (z === 'deep') {
        if (k === 'sd') T.q = ['L', 'P']; else if (k === 'mg') T.q = ['C']; else if (k === 'meta') T.msg = '이미 변성암이에요. 녹지 않고 그대로 눌려 있어요'; else T.q = ['P'];
      } else {
        if (k === 'sd') T.q = ['L', 'M']; else if (k === 'mg') T.msg = '아주 뜨거워 녹은 채로 있어요'; else T.q = ['M'];
      }
      next();
    }
    function next() {
      if (!T.q.length) return;
      var type = T.q.shift(); T.p = { type: type, u: 0, x0: T.x, y0: T.y };
      T.msg = type === 'W' ? '비바람과 흐르는 물에 오랜 시간 부서져요…' : type === 'T' ? '조각이 물에 운반돼요…' : type === 'L' ? '위에 더 쌓이며 눌리고 굳어요…' : type === 'P' ? '높은 열과 압력을 받아요…' : type === 'M' ? '너무 뜨거워 녹아요…' : (T.zone === 'surf' || T.zone === 'sea') ? '지표에서 빠르게 식어요…' : '땅속에서 천천히 식어요…';
    }
    function record(a, type, b) {
      var key = a + '>' + b;
      if (!found[key]) { found[key] = 1; logs.push('<b>' + NAME[a] + '</b> → ' + VERB[type] + ' → <b style="color:#ffd60a">' + NAME[b] + '</b>'); }
    }
    function done() {
      var p = T.p, a = T.k; T.p = null;
      if (p.type === 'W') { T.k = 'sd'; record(a, 'W', 'sd'); T.msg = '퇴적물이 되었어요'; }
      else if (p.type === 'T') { T.msg = '바다 밑에 쌓였어요'; }
      else if (p.type === 'L') { T.k = 'sed'; T.look = 'sandstone'; record(a, 'L', 'sed'); T.msg = '퇴적암이 되었어요. 다른 곳에도 놓아 봐요'; }
      else if (p.type === 'P') { T.k = 'meta'; T.look = a === 'sed' ? 'quartzite' : 'gneiss'; record(a, 'P', 'meta'); T.msg = '녹지 않은 채 변성암이 되었어요'; }
      else if (p.type === 'M') { T.k = 'mg'; record(a, 'M', 'mg'); T.msg = '마그마가 되었어요. 끌어서 덜 뜨거운 곳에 놓아 봐요'; }
      else { T.k = 'ig'; T.look = (T.zone === 'surf' || T.zone === 'sea') ? 'fine' : 'granite'; record(a, 'C', 'ig'); T.msg = '화성암이 되었어요. 다른 곳에도 놓아 봐요'; }
      next();
    }
    function step(dt) {
      clock += dt;
      if (!T.p || T.drag) return;
      var p = T.p; p.u += dt / (p.type === 'T' ? 2 : 2.3);
      if (p.type === 'T') {
        var P = riverPts(), u = cl(p.u, 0, 1), tx = 724, i0 = 0;
        for (var i = 0; i < P.length; i++) if (P[i][0] <= p.x0) i0 = i;
        if (p.x0 > 900) { T.x = lerp(p.x0, 822, u); T.y = lerp(p.y0, S(822) + 26, u) - Math.sin(u * Math.PI) * 30; }
        else if (u < .7) { var j = i0 + (P.length - 1 - i0) * (u / .7), a = P[Math.floor(j)], b = P[Math.min(P.length - 1, Math.floor(j) + 1)], f = j % 1; var rx = lerp(a[0], b[0], f), ry = lerp(a[1], b[1], f) - 22, m = ss(0, .2, u / .7); T.x = lerp(p.x0, rx, m); T.y = lerp(p.y0, ry, m); p.hx = T.x; p.hy = T.y; }
        else { var v = (u - .7) / .3; T.x = lerp(p.hx == null ? p.x0 : p.hx, tx, v); T.y = lerp(p.hy == null ? p.y0 : p.hy, S(tx) + 26, v); }
        T.zone = 'sea';
      }
      if (p.u >= 1) done();
    }
    function ringProg(c, x, y, u) { c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 11; c.beginPath(); c.arc(x, y, 66, 0, TAU); c.stroke(); c.strokeStyle = '#ffd60a'; c.lineWidth = 6; c.beginPath(); c.arc(x, y, 66, -Math.PI / 2, -Math.PI / 2 + cl(u, 0, 1) * TAU); c.stroke(); }
    function drawToken(c) {
      var x = T.x, y = T.y, p = T.drag ? null : T.p, u = p ? cl(p.u, 0, 1) : 0, R = 46;
      var halo = c.createRadialGradient(x, y, 30, x, y, 74); halo.addColorStop(0, 'rgba(255,255,255,.22)'); halo.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = halo; c.beginPath(); c.arc(x, y, 74, 0, TAU); c.fill();
      if (!p) { token(c, T.k, x, y, R, clock, T.look); if (T.k === 'mg') { c.strokeStyle = '#fff'; c.lineWidth = 4; c.setLineDash([10, 7]); c.beginPath(); c.arc(x, y, R + 12, 0, TAU); c.stroke(); c.setLineDash([]); } return; }
      if (p.type === 'W') {
        if (u < .55) { token(c, T.k, x, y, R, clock, T.look); c.strokeStyle = 'rgba(24,14,8,.9)'; c.lineWidth = 3.5; for (var i = 0; i < 4; i++) { var a = i * 1.6 + .5, g = u / .55; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 22 * g, y + Math.sin(a) * 18 * g); c.lineTo(x + Math.cos(a + .35) * 42 * g, y + Math.sin(a + .35) * 32 * g); c.stroke(); } }
        else { var v = (u - .55) / .45; c.save(); c.globalAlpha = 1 - v; for (var j = 0; j < 6; j++) { var an = j * 1.05 + .2; R5().rock(c, x + Math.cos(an) * (16 + 30 * v), y + Math.sin(an) * (12 + 12 * v) + 18 * v, 17 - 6 * v, T.look, { seed: 31 + j, shadow: false }); } c.restore(); c.save(); c.globalAlpha = v; pile(c, x, y, R * .95); c.restore(); }
        for (var d = 0; d < 9; d++) { var w = (clock * 1.6 + d / 9) % 1; c.strokeStyle = 'rgba(190,225,255,' + (1 - w) + ')'; c.lineWidth = 3; c.beginPath(); var dx = x - 44 + d * 11, dy = y - 108 + w * 62; c.moveTo(dx, dy); c.lineTo(dx - 4, dy + 14); c.stroke(); }
      } else if (p.type === 'T') { pile(c, x, y, R * .8); for (var q = 0; q < 8; q++) dot(c, x - 34 - q * 9, y + 14 + 6 * Math.sin(clock * 8 + q), 4.5 - q * .4, '#d9c49a'); }
      else if (p.type === 'L') {
        c.save(); c.translate(x, y + 12 * u); c.scale(1 + .06 * u, 1 - .18 * u); if (u < .7) pile(c, 0, 0, R * .95); else { pile(c, 0, 0, R * .95); c.globalAlpha = (u - .7) / .3; R5().rock(c, 0, 0, R, 'sandstone', { shadow: false }); } c.restore();
        ['#c3a577', '#8b7662', '#b79a6d'].forEach(function (col, n) { var g = cl(u * 3 - n, 0, 1); if (g <= 0) return; c.globalAlpha = .88 * g; c.fillStyle = col; var by = y - 40 - n * 17 - (1 - g) * 40; c.beginPath(); c.moveTo(x - 66, by); c.quadraticCurveTo(x, by - 7, x + 66, by + 2); c.lineTo(x + 66, by + 14); c.quadraticCurveTo(x, by + 8, x - 66, by + 14); c.closePath(); c.fill(); c.globalAlpha = 1; });
        arrowF(c, x + 80, y - 66, x + 80, y - 14, '#4db4ff', 8);
      } else if (p.type === 'P') {
        var gl = c.createRadialGradient(x, y, 10, x, y, 96); gl.addColorStop(0, 'rgba(255,140,40,' + (.7 * u) + ')'); gl.addColorStop(1, 'rgba(255,90,20,0)'); c.fillStyle = gl; c.beginPath(); c.arc(x, y, 96, 0, TAU); c.fill();
        c.save(); c.translate(x, y); c.scale(1 + .08 * u, 1 - .12 * u); token(c, T.k, 0, 0, R, clock, T.look); if (u > .5) { c.globalAlpha = (u - .5) * 2; token(c, 'meta', 0, 0, R, clock, T.k === 'sed' ? 'quartzite' : 'gneiss'); } c.restore();
        var pl = 30 + 6 * Math.sin(clock * 6); arrowF(c, x, y - 64 - pl, x, y - 56, '#4db4ff', 10); arrowF(c, x, y + 64 + pl, x, y + 56, '#4db4ff', 10); arrowF(c, x - 86 - pl * .4, y, x - 76, y, '#4db4ff', 6); arrowF(c, x + 86 + pl * .4, y, x + 76, y, '#4db4ff', 6);
      } else if (p.type === 'M') { c.save(); c.globalAlpha = 1 - u * .8; token(c, T.k, x, y, R, clock, T.look); c.restore(); c.save(); c.globalAlpha = u; magma(c, x, y, R, R * .76, clock, 7); c.restore(); }
      else { c.save(); c.globalAlpha = 1 - u * .7; magma(c, x, y, R * (1 - .2 * u), R * .76 * (1 - .2 * u), clock * (1 - u), 7, u < .5); c.restore(); c.save(); c.globalAlpha = u; token(c, 'ig', x, y, R, 0, (T.zone === 'surf' || T.zone === 'sea') ? 'fine' : 'granite'); c.restore(); }
      ringProg(c, x, y, u);
    }
    function draw(c) {
      land(c, clock);
      var z = T.drag ? zoneOf(T.x, T.y) : null;
      if (z) {
        c.save(); c.fillStyle = 'rgba(255,214,10,.2)'; c.strokeStyle = 'rgba(255,214,10,.9)'; c.lineWidth = 3;
        c.beginPath();
        if (z === 'deep') c.rect(2, 500, 1116, 140);
        else if (z === 'hot') c.rect(2, 640, 1116, 118);
        else if (z === 'sea') { c.moveTo(612, SEA); c.lineTo(920, SEA); for (var x = 920; x >= 612; x -= 14) c.lineTo(x, S(x) + 70); c.closePath(); }
        else if (z === 'surf') { if (T.x < 612) { c.moveTo(2, S(2)); for (var a = 2; a <= 612; a += 10) c.lineTo(a, S(a) - 4); for (var b = 612; b >= 2; b -= 10) c.lineTo(b, S(b) + 30); } else { c.moveTo(930, S(930)); for (var q = 930; q <= 1090; q += 10) c.lineTo(q, S(q) - 4); for (var r = 1090; r >= 930; r -= 10) c.lineTo(r, S(r) + 28); } c.closePath(); }
        else { c.moveTo(2, S(2) + 34); for (var m = 2; m <= 1118; m += 14) c.lineTo(m, S(m) + 72); c.lineTo(1118, 500); c.lineTo(2, 500); c.closePath(); }
        c.fill(); c.stroke(); c.restore();
      }
      c.setLineDash([12, 10]); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2.5; [500, 640].forEach(function (yy) { c.beginPath(); c.moveTo(0, yy); c.lineTo(1120, yy); c.stroke(); }); c.setLineDash([]);
      pill(c, '바다 밑', 858, 354, '#cfe9ff', 23, 'rgba(10,20,34,.85)');
      pill(c, '땅속 깊은 곳 · 높은 열·압력', 210, 528, '#fff', 23, 'rgba(10,14,22,.85)');
      pill(c, '아주 뜨거운 곳', 140, 670, '#ffd2a8', 23, 'rgba(30,12,6,.88)');
      pill(c, '지표', 56, S(56) - 26, '#fff', 23, 'rgba(10,14,22,.82)');
      txt(c, '처음 돌', 588, 52, '#0b1a2c', 25, 'right', 900);
      START.forEach(function (s) { var on = T.start === s.k, b = s.b; rr(c, b.x, b.y, b.w, b.h, 14); c.fillStyle = on ? '#0a84ff' : 'rgba(18,28,42,.94)'; c.fill(); c.strokeStyle = on ? '#bfe2ff' : '#64809e'; c.lineWidth = 3; c.stroke(); txt(c, NAME[s.k], b.x + b.w / 2, b.y + 39, '#fff', 27, 'center', 900); });
      drawToken(c);
      pill(c, T.drag ? ZONE[z] : NAME[T.k], T.x, T.y + (T.y > 590 ? -76 : 82), '#ffd60a', 26);
      pill(c, T.msg, 560, 738, '#ffe9a8', 24);
    }
    fresh('ig');
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { fresh('ig'); found = {}; }, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: Object.keys(found).length }; }, _: function () { return T; } };
  }

  /* =========================================================
     실험 2 · 암석의 순환 고리 만들기
     ========================================================= */
  var WHY = { sd: '퇴적물은 암석이 지표에서 부서지고 운반되어 생겨요', sed: '퇴적암은 무엇이 눌리고 굳어 생길까요?', meta: '변성암은 어떤 암석이 열·압력을 받아 생길까요?', mg: '마그마는 암석이 녹아야 생겨요', ig: '화성암은 무엇이 식어서 생길까요?' };
  function createRing() {
    var St, logs = [], rings = 0, got = {}, seenR = {}, clock = 0;
    var ORD = ['W', 'L', 'P', 'M', 'C'];
    function btn(i) { return { x: 392, y: 196 + i * 70, w: 336, h: 62 }; }
    var CANCEL = { x: 452, y: 550, w: 216, h: 54 };
    function reset() { St = { cur: null, chain: [], procs: [], drag: false, x: 0, y: 0, pick: null, msg: '시작할 암석을 눌러 골라요', flash: 0 }; got = {}; }
    function at(x, y) { for (var k in NODE) if (Math.hypot(x - NODE[k][0], y - NODE[k][1]) < NR + 22) return k; return null; }
    function down(x, y) {
      if (St.pick) {
        for (var i = 0; i < 5; i++) if (inB(btn(i), x, y)) { choose(ORD[i]); return true; }
        if (inB(CANCEL, x, y)) { St.pick = null; St.msg = '다시 끌어 봐요'; } return true;
      }
      var k = at(x, y); if (!k) return false;
      if (St.cur === null) {
        if (k === 'mg' || k === 'sd') { St.msg = '먼저 암석(화성암·퇴적암·변성암) 가운데 하나로 시작해요'; return true; }
        St.cur = k; St.chain = [k]; St.procs = []; St.msg = NAME[k] + '을(를) 끌어 다음에 될 것 위에 놓아요'.replace('을(를)', '을'); return true;
      }
      if (k === St.cur) { St.drag = true; St.x = x; St.y = y; return true; }
      St.msg = '노란 테두리의 ' + NAME[St.cur] + '에서 끌어 시작해요'; return true;
    }
    function move(x, y) { if (St.drag) { St.x = x; St.y = y; } }
    function up() {
      if (!St.drag) return; St.drag = false; var k = at(St.x, St.y);
      if (!k || k === St.cur) { St.msg = '다음에 될 것의 동그라미 위에 놓아요'; return; }
      var key = St.cur + '>' + k;
      if (!EDGE[key]) { St.msg = NAME[St.cur] + '에서 ' + NAME[k] + '(으)로 바로 갈 수는 없어요. ' + WHY[k]; St.msg = St.msg.replace(NAME[k] + '(으)로', NAME[k] + (k === 'mg' ? '로' : '으로')); return; }
      St.pick = { to: k, key: key }; St.msg = '어떤 일을 겪어야 할까요?';
    }
    function choose(pr) {
      var p = St.pick;
      if (EDGE[p.key] !== pr) { St.msg = pr === 'M' ? '녹으면 마그마가 돼요. 다시 골라 봐요' : pr === 'C' ? '식어서 굳는 것은 마그마예요. 다시 골라 봐요' : pr === 'W' ? '부서지고 운반되면 퇴적물이 돼요. 다시 골라 봐요' : pr === 'L' ? '눌리고 굳는 것은 퇴적물이에요. 다시 골라 봐요' : '녹지 않고 열·압력을 받으면 변성암이 돼요. 다시 골라 봐요'; return; }
      St.pick = null; got[p.key] = 1; St.cur = p.to; St.chain.push(p.to); St.procs.push(pr);
      if (p.to === St.chain[0]) {
        var sig = St.chain.join('>');
        if (!seenR[sig]) {
          seenR[sig] = 1; rings++;
          var s = '<b style="color:#ffd60a">고리 ' + rings + '</b> · ' + NAME[St.chain[0]];
          for (var i = 0; i < St.procs.length; i++) s += ' → ' + NAME[St.chain[i + 1]];
          logs.push(s); St.msg = '고리 완성! 이번에는 다른 길로 돌아 봐요';
        } else St.msg = '이미 만든 고리예요. 다른 길로 가 봐요';
        St.flash = 2.2; St.done = St.chain.slice(); St.chain = [p.to]; St.procs = [];
      } else {
        St.msg = '좋아요! 이어서 처음 암석(' + NAME[St.chain[0]] + ')으로 돌아와 고리를 만들어요';
        if (St.chain.length > 9) { St.chain = [p.to]; St.procs = []; St.msg = '길이 길어졌어요. 지금 암석부터 새 고리를 만들어요'; }
      }
    }
    function step(dt) { clock += dt; if (St.flash > 0) St.flash = Math.max(0, St.flash - dt); }
    function draw(c) {
      var bg = c.createRadialGradient(560, 380, 60, 560, 380, 760); bg.addColorStop(0, '#24364f'); bg.addColorStop(1, '#0a111b'); c.fillStyle = bg; c.fillRect(0, 0, 1120, 760);
      var inChain = {}, i;
      for (i = 0; i + 1 < St.chain.length; i++) inChain[St.chain[i] + '>' + St.chain[i + 1]] = 1;
      if (St.flash > 0 && St.done) for (i = 0; i + 1 < St.done.length; i++) inChain[St.done[i] + '>' + St.done[i + 1]] = 1;
      Object.keys(got).forEach(function (k) { if (!inChain[k]) edge(c, k, '#5d86b4', 6, null); });
      Object.keys(got).forEach(function (k) { if (inChain[k]) edge(c, k, '#ffd60a', 8, clock); });
      for (var n in NODE) node(c, n, clock, n === St.cur ? { ring: '#ffd60a', ringW: 6 + 2 * Math.sin(clock * 5), col: '#ffd60a' } : (St.chain[0] === n && St.chain.length > 1 ? { ring: '#7cf29a', ringW: 5 } : null));
      if (St.chain.length > 1) { var s0 = NODE[St.chain[0]]; if (St.chain[0] !== St.cur) pill(c, '처음', s0[0] + NR - 8, s0[1] - NR + 20, '#7cf29a', 23); }
      if (St.drag && St.cur) { var p = NODE[St.cur]; c.setLineDash([14, 10]); c.strokeStyle = '#ffd60a'; c.lineWidth = 5; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(St.x, St.y); c.stroke(); c.setLineDash([]); c.save(); c.globalAlpha = .9; token(c, St.cur, St.x, St.y, 40, clock); c.restore(); }
      txt(c, '만든 고리 ' + rings + '개', 20, 44, '#fff', 27, 'left', 900);
      if (St.pick) {
        c.fillStyle = 'rgba(4,8,14,.62)'; c.fillRect(0, 0, 1120, 760);
        c.fillStyle = 'rgba(16,26,40,.98)'; rr(c, 366, 118, 388, 500, 22); c.fill(); c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.stroke();
        fit(c, NAME[St.cur] + ' → ' + NAME[St.pick.to], 560, 170, 360, '#ffd60a', 30, 900);
        for (i = 0; i < 5; i++) { var b = btn(i); rr(c, b.x, b.y, b.w, b.h, 14); c.fillStyle = '#2a3b55'; c.fill(); c.strokeStyle = '#64aaff'; c.lineWidth = 2.5; c.stroke(); fit(c, PROC[ORD[i]], 560, b.y + 42, b.w - 20, '#fff', 28, 900); }
        rr(c, CANCEL.x, CANCEL.y, CANCEL.w, CANCEL.h, 14); c.fillStyle = 'transparent'; c.strokeStyle = '#8a9bb0'; c.lineWidth = 2; c.stroke(); txt(c, '그만두기', 560, CANCEL.y + 36, '#c9d6e4', 25, 'center', 800);
      }
      var m = St.msg; c.font = '800 24' + F;
      if (c.measureText(m).width > 1080) { var cut = m.indexOf('. '); if (cut > 0) { pill(c, m.slice(0, cut + 1), 560, 700, '#ffe9a8', 24); pill(c, m.slice(cut + 2), 560, 744, '#ffe9a8', 24); } else fit(c, m, 560, 740, 1090, '#ffe9a8', 24); }
      else pill(c, m, 560, 738, '#ffe9a8', 24);
    }
    reset();
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); rings = 0; seenR = {}; }, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: rings }; }, _: function () { return St; } };
  }

  return { createJourney: createJourney, createRing: createRing, land: land, S: S, SEA: SEA, magma: magma, pile: pile, gncong: gncong, token: token,
    node: node, edge: edge, curve: curve, qp: qp, NODE: NODE, EDGE: EDGE, NAME: NAME, PROC: PROC, arrow: arrowF, pill: pill };
})();
window.CR6 = CR6;
