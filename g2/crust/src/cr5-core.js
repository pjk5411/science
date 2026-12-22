/* 지권의 변화 5차시 「변성암과 암석·광물의 쓰임」 · 실험 핵심 (교사 화면·학생 태블릿·게임이 같이 씀)
   CR5.createPress : 색점토 누르기 — 점토 덩어리 속 둥근 알갱이를 누름판을 끌어 누름(위아래 / 양옆). 알갱이가 누른 방향에 수직으로 납작해짐.
   CR5.createDeep  : 땅속 깊이 보내기 — 사암·석회암·이암·화강암을 끌어 땅속에 놓고 오랜 시간을 보냄. 깊이(열·압력)에 따라 규암·대리암·편암·편마암.
   CR5.createSort  : 암석 여섯 개 분류 — 돋보기·묽은 염산으로 살펴 화성암·퇴적암·변성암 상자에 끌어 놓음. 맞으면 이름이 나타남.
   CR5.createUse   : 암석·광물의 쓰임 — 재료를 끌어 물건에 놓음. 맞는 재료면 물건이 그 재료의 모습으로 빛남.
   과학 약속
   - 변성 작용은 암석이 녹지 않은 채(고체 상태) 열과 압력으로 성질이 바뀌는 것. 녹으면 마그마이고, 식으면 화성암.
   - 엽리는 한쪽 방향으로 더 세게 누를 때, 누른 방향에 수직으로 광물이 늘어서 생김. 규암·대리암은 보통 엽리가 없고 결정이 커지며 서로 맞물림.
   - 사암→규암, 석회암→대리암, 이암→편암→편마암, 화강암→편마암 (지도서 기준).
   - 색점토는 모형이며 눌러도 점토의 양은 그대로(단면 넓이 일정). 알갱이 수도 그대로.
   - 깊이·온도·시간은 정해진 값을 쓰지 않고 「과장」이라고 밝힘.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
var CR5 = (function () {
  'use strict';
  var TAU = Math.PI * 2, F = 'px Pretendard Variable, Pretendard, system-ui';
  function rr(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + F; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function pill(c, s, x, y, col, px, bg) { px = px || 22; c.font = '800 ' + px + F; var w = c.measureText(s).width + 30, z = parseFloat((/([\d.]+)px/.exec(c.font) || [0, px])[1]); c.fillStyle = bg || 'rgba(10,14,22,.92)'; rr(c, x - w / 2, y - z * 1.08, w, z * 1.55, 12); c.fill(); c.fillStyle = col || '#fff'; c.textAlign = 'center'; c.fillText(s, x, y); }
  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function hs(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function inB(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function arrowF(c, x1, y1, x2, y2, col, w) { var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .6, bx = x2 - ux * h, by = y2 - uy * h;
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.fill(); }
  var CACHE = {};
  function cache(k, f) { return CACHE[k] || (CACHE[k] = f()); }

  /* =========================================================
     암석·광물 그림: 픽셀마다 3차원 모양 · 결정 알갱이 · 빛과 그림자를 계산
     ========================================================= */
  function norm(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  var LIT = norm([-.55, -.66, .52]), HALF = norm([LIT[0], LIT[1], LIT[2] + 1]);
  function hh(i, j, k) { var h = (Math.imul(i | 0, 374761393) + Math.imul(j | 0, 668265263) + Math.imul(k | 0, 1440662683)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
  var G = { d1: 0, d2: 0, id: 0, dx: 0, dy: 0 };
  function grain(x, y, z, seed) {
    var i = Math.floor(x - .5), j = Math.floor(y - .5), k = Math.floor(z - .5), d1 = 1e9, d2 = 1e9, id = 0, ox = 0, oy = 0;
    for (var a = 0; a < 2; a++) for (var b = 0; b < 2; b++) for (var c = 0; c < 2; c++) {
      var ci = i + a, cj = j + b, ck = k + c, h = hh(ci + seed * 17, cj, ck), px = ci + .15 + .7 * h, py = cj + .15 + .7 * hh(cj, ck + 9, ci), pz = ck + .15 + .7 * hh(ck + 4, ci, cj + 2),
        dx = x - px, dy = y - py, dz = z - pz, q = dx * dx + dy * dy + dz * dz;
      if (q < d1) { d2 = d1; d1 = q; ox = dx; oy = dy; id = (ci * 73856093) ^ (cj * 19349663) ^ (ck * 83492791) ^ (seed * 977); } else if (q < d2) d2 = q;
    }
    G.d1 = Math.sqrt(d1); G.d2 = Math.sqrt(d2); G.id = id; G.dx = ox; G.dy = oy; return G;
  }
  function pick(M, u) { var a = 0; for (var i = 0; i < M.length; i++) { a += M[i][0]; if (u <= a) return M[i]; } return M[M.length - 1]; }
  /* 광물: [비율, r,g,b, 반짝임, 반짝임 날카로움, 결정면 기울기] */
  var MIN = {
    granite: [[.3, 190, 192, 188, .55, 60, .5], [.33, 216, 162, 142, .3, 26, .45], [.28, 232, 228, 218, .25, 22, .4], [.09, 36, 30, 26, .8, 40, .7]],
    basalt: [[.55, 62, 63, 65, .05, 10, .2], [.3, 46, 48, 50, .04, 10, .2], [.1, 92, 94, 96, .25, 30, .5], [.05, 30, 34, 26, .1, 20, .3]],
    sandstone: [[.56, 204, 170, 120, .12, 14, .45], [.22, 226, 208, 172, .25, 26, .45], [.14, 176, 136, 94, .08, 10, .45], [.08, 104, 84, 66, .12, 14, .5]],
    matrix: [[.5, 170, 142, 108, .06, 10, .5], [.3, 196, 172, 136, .1, 14, .5], [.2, 128, 104, 82, .05, 10, .5]],
    mudstone: [[.6, 118, 104, 94, .03, 8, .12], [.3, 134, 120, 108, .03, 8, .12], [.1, 96, 84, 78, .03, 8, .12]],
    limestone: [[.55, 196, 190, 172, .06, 10, .22], [.33, 208, 202, 186, .06, 10, .22], [.12, 164, 156, 138, .05, 8, .22]],
    marble: [[.34, 232, 233, 236, .6, 34, .72], [.3, 208, 213, 222, .55, 30, .72], [.24, 246, 243, 236, .5, 28, .66], [.12, 188, 194, 204, .6, 40, .8]],
    quartzite: [[.36, 228, 214, 206, .75, 60, .7], [.3, 206, 190, 184, .65, 48, .7], [.22, 240, 234, 228, .7, 60, .66], [.12, 178, 160, 154, .6, 40, .75]],
    schist: [[.38, 172, 176, 168, 1.05, 22, .5], [.28, 120, 130, 114, .8, 26, .5], [.2, 200, 198, 184, .6, 30, .4], [.14, 74, 78, 72, .9, 30, .55]],
    gdark: [[.55, 44, 40, 38, .8, 34, .6], [.27, 76, 70, 66, .5, 26, .55], [.18, 128, 122, 116, .3, 24, .45]],
    glight: [[.36, 232, 226, 214, .3, 26, .4], [.3, 218, 192, 176, .25, 22, .4], [.26, 196, 198, 196, .55, 50, .45], [.08, 110, 104, 98, .5, 30, .5]],
    graphite: [[.5, 66, 70, 78, 1.2, 16, .9], [.3, 92, 98, 108, 1.0, 22, .85], [.2, 40, 42, 48, .9, 14, .8]],
    chalco: [[.52, 206, 168, 62, 1.0, 30, .9], [.3, 224, 190, 82, .9, 36, .85], [.12, 160, 126, 48, .8, 24, .9], [.06, 120, 96, 130, .9, 30, .9]]
  };
  var PEBC = [[150, 146, 138], [122, 100, 80], [96, 92, 90], [188, 122, 94], [224, 216, 200], [164, 144, 110], [106, 116, 106]];
  var MT = { c: [0, 0, 0], ks: 0, sh: 10, t: [0, 0, 0] };
  function setM(m, v, f, tk) { MT.c[0] = m[1] * v + f; MT.c[1] = m[2] * v + f; MT.c[2] = m[3] * v + f; MT.ks = m[4]; MT.sh = m[5]; MT.t[0] = MT.t[1] = MT.t[2] = 0; if (tk) { MT.t[0] = (hh(G.id, 5, 1) - .5) * m[6] * tk; MT.t[1] = (hh(G.id, 6, 1) - .5) * m[6] * tk; MT.t[2] = (hh(G.id, 7, 1) - .5) * m[6] * .5 * tk; } }
  function darkEdge(w, k) { if (G.d2 - G.d1 < w) { MT.c[0] *= k; MT.c[1] *= k; MT.c[2] *= k; MT.ks *= .3; } }
  function mineral(tab, u, v, z, s, seed, sy) {
    var wx = (CRA.f3(u * 9 + seed, v * 9, z * 9, 2) - .5) * s * .9, wy = (CRA.f3(u * 9, v * 9 + 5, z * 9 + seed, 2) - .5) * s * .9;
    grain((u + wx) / s, (v + wy) / (s * (sy || 1)), z / s, seed);
    var m = pick(MIN[tab], hh(G.id, 1, 2)), f = (CRA.f3(u * 30, v * 30, z * 30 + seed, 2) - .5) * 30;
    setM(m, .86 + .28 * hh(G.id, 3, 4), f, 1);
    return m;
  }
  function material(type, u, v, z, seed) {
    if (type === 'granite') { var m = mineral('granite', u, v, z, .15, seed); darkEdge(.07, .66); if (m === MIN.granite[0]) { var q = (CRA.f3(u * 40, v * 40, z * 40, 2) - .5) * 50; MT.c[0] += q; MT.c[1] += q; MT.c[2] += q; } }
    else if (type === 'basalt') mineral('basalt', u, v, z, .028, seed);
    else if (type === 'sandstone') { mineral('sandstone', u, v, z, .046, seed); darkEdge(.14, .74); var bd = 1 + .09 * Math.sin((v + .1 * CRA.f3(u * 2, v, z, 2)) * 24); MT.c[0] *= bd; MT.c[1] *= bd; MT.c[2] *= bd; }
    else if (type === 'cong') {
      var s = .33; grain((u + (CRA.f3(u * 6, v * 6, z * 6, 2) - .5) * .12) / s, (v + (CRA.f3(u * 6 + 4, v * 6, z * 6, 2) - .5) * .12) / s, z / s, seed + 3);
      var R = .34 + .17 * hh(G.id, 8, 2), id = G.id, dx = G.dx, dy = G.dy, d1 = G.d1;
      if (d1 < R) { var pc = PEBC[(hh(id, 2, 7) * PEBC.length) | 0], g = .86 + .3 * CRA.f3(u * 22, v * 22, z * 22, 3), e = d1 / R, ed = e > .84 ? 1 - (e - .84) * 2.6 : 1;
        MT.c[0] = pc[0] * g * ed; MT.c[1] = pc[1] * g * ed; MT.c[2] = pc[2] * g * ed; MT.ks = .28; MT.sh = 20; MT.t[0] = dx / R * e * .8; MT.t[1] = dy / R * e * .8; MT.t[2] = 0; }
      else { mineral('matrix', u, v, z, .045, seed); darkEdge(.14, .76); if (d1 < R + .07) { MT.c[0] *= .66; MT.c[1] *= .66; MT.c[2] *= .66; } }
    }
    else if (type === 'mudstone') { mineral('mudstone', u, v, z, .02, seed); var ln = (v + .06 * CRA.f3(u * 3, v * 3, z * 3, 2)) * 11; ln -= Math.floor(ln); var k = ln < .1 ? .84 : ln < .2 ? 1.06 : 1; MT.c[0] *= k; MT.c[1] *= k; MT.c[2] *= k; MT.t[0] *= .4; MT.t[1] *= .4; }
    else if (type === 'limestone') {
      mineral('limestone', u, v, z, .025, seed);
      var sc = .2; grain(u / sc, v / sc, z / sc, seed + 11);
      if (hh(G.id, 4, 4) < .5 && Math.abs(G.d1 - .36) < .065) { var an = hh(G.id, 1, 9) * TAU; if (G.dx * Math.cos(an) + G.dy * Math.sin(an) > -.05) { var rib = .9 + .12 * Math.sin(Math.atan2(G.dy, G.dx) * 16); MT.c[0] = 240 * rib; MT.c[1] = 232 * rib; MT.c[2] = 212 * rib; MT.ks = .3; MT.sh = 24; } }
    }
    else if (type === 'marble') {
      mineral('marble', u, v, z, .13, seed); darkEdge(.05, .86);
      var vn = CRA.f3(u * 1.7 + seed, v * 3.1 + CRA.f3(u * 3, v * 3, z * 3, 3) * 1.6, z * 2, 4), a = 1 - CRA.ss(.004, .04, Math.abs(vn - .5));
      MT.c[0] = lerp(MT.c[0], 138, a * .75); MT.c[1] = lerp(MT.c[1], 146, a * .75); MT.c[2] = lerp(MT.c[2], 160, a * .75);
    }
    else if (type === 'quartzite') { mineral('quartzite', u, v, z, .075, seed); darkEdge(.06, .86); }
    else if (type === 'schist') {
      var wv = v + .07 * Math.sin(u * 4.2 + seed) + .06 * (CRA.f3(u * 3, v * 2, z * 3, 3) - .5);
      mineral('schist', u, wv, z, .11, seed, .24); darkEdge(.08, .66);
      var fl = Math.sin(wv * 62 + CRA.f3(u * 5, wv * 5, z, 2) * 5); if (fl > .86) { MT.c[0] *= .66; MT.c[1] *= .66; MT.c[2] *= .66; } MT.t[1] += .16 * Math.sin(wv * 62);
    }
    else if (type === 'gneiss' || type === 'gstripe') {   /* gstripe: 방향을 읽기 쉽게 거의 곧은 줄무늬(게임 목표) */
      var wk = type === 'gstripe' ? .18 : 1, gv = v + wk * (.11 * Math.sin(u * 3.1 + seed) + .05 * Math.sin(u * 7.3 + 2) + .16 * (CRA.f3(u * 2.2, v * 2.2, z * 2.2 + seed, 3) - .5));
      var bw = gv / (type === 'gstripe' ? .19 : .155) + .7 * wk * (CRA.f3(gv * 3, seed, 1, 2) - .5), bi = Math.floor(bw), fr = bw - bi, dark = ((bi % 2) + 2) % 2 === 1;
      var edge = (CRA.f3(u * 16, gv * 16, z * 16, 2) - .5) * (type === 'gstripe' ? .2 : .5); if (fr + edge < .08 || fr + edge > .95) dark = !dark;
      mineral(dark ? 'gdark' : 'glight', u, gv, z, .072, seed, .45); darkEdge(.07, .72); if (type === 'gstripe') { var tk = dark ? .62 : 1.08; MT.c[0] *= tk; MT.c[1] *= tk; MT.c[2] *= tk; }
    }
    else if (type === 'graphite') { var gw = v + .1 * Math.sin(u * 3 + seed); mineral('graphite', u, gw, z, .2, seed, .2); darkEdge(.05, .7); }
    else if (type === 'chalco') { mineral('chalco', u, v, z, .24, seed); darkEdge(.05, .62); }
    return MT;
  }
  function shapeOf(seed, aspect) {
    var P = [], N = 16, i;
    for (i = 0; i < N; i++) { var yy = 1 - 2 * (i + .5) / N, r0 = Math.sqrt(1 - yy * yy), a = i * 2.39996 + seed, n = norm([r0 * Math.cos(a) + (hh(seed, i, 1) - .5) * .5, yy + (hh(seed, i, 2) - .5) * .5, r0 * Math.sin(a) + (hh(seed, i, 3) - .5) * .5]); P.push([n[0], n[1], n[2], .8 + .2 * hh(seed, i, 4)]); }
    P.push([0, 1, 0, .78]);
    P.forEach(function (p) { var n = norm([p[0], p[1] / aspect, p[2]]); var l = Math.hypot(p[0], p[1] / aspect, p[2]); p[0] = n[0]; p[1] = n[1]; p[2] = n[2]; p[3] = p[3] / l; });
    return P;
  }
  var SZ = { z: 0, n: [0, 0, 1], cov: 0 };
  function surface(P, u, v, aspect) {
    var k = 26, zf = 9, zb = -9, i, p, z, acc = 0, nx = 0, ny = 0, nz = 0, L = [], el = 1.12 * 1.12 - u * u - (v / aspect) * (v / aspect); if (el <= 0) return false; var ze = Math.sqrt(el);
    for (i = 0; i < P.length; i++) { p = P[i]; var t = p[3] - p[0] * u - p[1] * v;
      if (p[2] > 1e-3) { z = t / p[2]; if (z < zf) zf = z; L.push(z, p[0], p[1], p[2]); } else if (p[2] < -1e-3) { z = t / p[2]; if (z > zb) zb = z; } else if (t < 0) return false; }
    var en = norm([u, v / (aspect * aspect), ze]); L.push(ze, en[0], en[1], en[2]); if (ze < zf) zf = ze; if (-ze > zb) zb = -ze; if (zf < zb) return false;
    for (i = 0; i < L.length; i += 4) { var w = Math.exp(-k * (L[i] - zf)); acc += w; nx += w * L[i + 1]; ny += w * L[i + 2]; nz += w * L[i + 3]; }
    var ln = Math.hypot(nx, ny, nz) || 1; SZ.z = zf - Math.log(acc) / k * .5; SZ.n[0] = nx / ln; SZ.n[1] = ny / ln; SZ.n[2] = nz / ln; SZ.cov = zf - zb; return true;
  }
  var PORES = { basalt: 60 };
  function poreList(P, seed, aspect, n) {
    var out = [], tries = 0;
    while (out.length < n && tries < n * 4) { tries++; var a = hh(seed, tries, 11) * TAU, q = Math.sqrt(hh(seed, tries, 12)) * .9, u = Math.cos(a) * q, v = Math.sin(a) * q * aspect; if (!surface(P, u, v, aspect)) continue;
      var r = .022 + .075 * Math.pow(hh(seed, tries, 13), 2.4), ok = true; for (var i = 0; i < out.length; i++) if (Math.hypot(out[i][0] - u, out[i][1] - v) < (out[i][3] + r) * 1.05) { ok = false; break; } if (ok) out.push([u, v, SZ.z, r]); }
    return out;
  }
  function shade(O, m, nx, ny, nz, ao) {
    var dif = Math.max(0, nx * LIT[0] + ny * LIT[1] + nz * LIT[2]), sp = Math.pow(Math.max(0, nx * HALF[0] + ny * HALF[1] + nz * HALF[2]), m.sh) * m.ks, li = (.34 + .9 * dif) * ao;
    O[0] = m.c[0] * li + sp * 210 * ao; O[1] = m.c[1] * li + sp * 214 * ao; O[2] = m.c[2] * li + sp * 220 * ao;
  }
  var ASPECT = { gneiss: .68, schist: .62, mudstone: .66, graphite: .66, marble: .76 };
  function rockImg(type, seed, RP) {
    return cache('R' + type + '|' + seed + '|' + RP, function () {
      var aspect = ASPECT[type] || .74, P = shapeOf(seed, aspect), W = Math.ceil(RP * 2.5), H = Math.ceil(RP * 2.1), PL = PORES[type] ? poreList(P, seed, aspect, PORES[type]) : [], maxV = -9;
      var flat = type === 'schist' || type === 'gneiss' || type === 'mudstone' || type === 'graphite';   /* 얇은 결을 따라 쪼개진 겉 */
      var cv = CRA.pix(W, H, function (px, py, O) {
        var u = (px + .5 - W / 2) / RP, v = (py + .5 - H / 2) / RP, ju = u + (CRA.f2(u * 5 + seed, v * 5, 3) - .5) * .09, jv = v + (CRA.f2(u * 5, v * 5 + seed, 3) - .5) * (flat ? .06 : .09);
        if (!surface(P, ju, jv, aspect)) return false;
        var z = SZ.z, nx = SZ.n[0], ny = SZ.n[1], nz = SZ.n[2], cov = Math.min(1, SZ.cov * RP * .7);
        var e = .025, h0 = CRA.f3(u * 5.5, v * 5.5, z * 5.5 + seed, 3), bx = CRA.f3((u + e) * 5.5, v * 5.5, z * 5.5 + seed, 3) - h0, by = CRA.f3(u * 5.5, (v + e) * 5.5, z * 5.5 + seed, 3) - h0, B = type === 'basalt' ? 3.4 : type === 'mudstone' ? 1.6 : 2.6;
        if (flat) { var st = CRA.f2(u * 1.6 + seed, v * 9, 3), st2 = CRA.f2(u * 1.6 + seed, (v + .02) * 9, 3); by += (st2 - st) * .5; }
        var m = material(type, u, v, z, seed);
        nx += -bx * B + m.t[0]; ny += -by * B + m.t[1]; nz += m.t[2];
        var ao = 1 - CRA.ss(.15, .75, v) * .32, hole = 1;
        for (var i = 0; i < PL.length; i++) { var p = PL[i], dx = u - p[0], dy = v - p[1], q = Math.hypot(dx, dy * 1.12) / p[3];
          if (q < 1.22 && Math.abs(z - p[2]) < .3) { if (q < 1) { var dp = Math.sqrt(1 - q * q); nx = -dx / p[3] * .9; ny = -dy / p[3] * .9; nz = .35 + .65 * (1 - dp); hole = .3 + .45 * q * q * q; m.ks = .05; } else { var lip = 1 - (q - 1) / .22; hole = dx * LIT[0] + dy * LIT[1] < 0 ? 1 + .5 * lip : 1 - .25 * lip; } break; } }
        var ln = Math.hypot(nx, ny, nz) || 1; shade(O, m, nx / ln, ny / ln, nz / ln, ao * hole); O[3] = 255 * cov; if (v > maxV) maxV = v;
      });
      return { cv: cv, bottom: maxV, W: W, H: H, RP: RP };
    });
  }
  /* (x,y) 가운데, r 가로 반지름 */
  function rock(c, x, y, r, type, o) {
    o = o || {}; var k = CRA.scl(c), RP = Math.max(24, Math.min(240, Math.round(r * k * 1.15 / 8) * 8)), s = rockImg(type, o.seed || SEED[type] || 7, RP);
    if (o.shadow !== false) { var sy = y + r * Math.max(.45, s.bottom) * .98; c.save(); c.translate(x + r * .12, sy); c.scale(1, .2); var g = c.createRadialGradient(0, 0, r * .3, 0, 0, r * 1.15); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r * 1.15, 0, TAU); c.fill(); c.restore(); }
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    var W = s.W / s.RP * r, H = s.H / s.RP * r; c.drawImage(s.cv, x - W / 2, y - H / 2, W, H);
  }
  var SEED = { granite: 5, basalt: 9, sandstone: 14, limestone: 21, mudstone: 4, cong: 2, marble: 12, quartzite: 17, schist: 8, gneiss: 6, graphite: 11, chalco: 26 };
  /* 평평하게 자른 면(돋보기 속). span = 그림이 보여 주는 길이(바위 반지름 단위) */
  function flatImg(type, seed, W, H, span) {
    return cache('F' + type + '|' + seed + '|' + W + '|' + H + '|' + span, function () {
      var sc = span / W;
      return CRA.pix(W, H, function (px, py, O) {
        var u = (px + .5) * sc - span / 2, v = (py + .5) * sc - span * H / W / 2, m = material(type, u, v, .37, seed);
        var e = span * .006, h0 = CRA.f3(u * 14, v * 14, seed, 3), nx = m.t[0] - (CRA.f3((u + e) * 14, v * 14, seed, 3) - h0) * 2, ny = m.t[1] - (CRA.f3(u * 14, (v + e) * 14, seed, 3) - h0) * 2, nz = 1 + m.t[2];
        var ln = Math.hypot(nx, ny, nz) || 1; shade(O, m, nx / ln, ny / ln, nz / ln, 1.05);
      });
    });
  }
  var SPAN = { granite: .9, cong: 1.3, basalt: .55, marble: .8, quartzite: .6, sandstone: .55, mudstone: .55, limestone: .75, schist: .8, gneiss: 1.0, gstripe: 1.0, graphite: 1, chalco: 1 };
  /* 돋보기 속: 원 안에 크게 본 면. rot = 결(줄무늬) 돌리기 */
  function lens(c, x, y, r, type, o) {
    o = o || {}; var k = CRA.scl(c), D = Math.max(64, Math.min(360, Math.round(r * 2 * k / 8) * 8));
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    var im = flatImg(type, (o.seed || SEED[type] || 7) + 1, D, D, o.span || SPAN[type] || .8), R = o.rot ? r * 1.42 : r;
    c.translate(x, y); if (o.rot) c.rotate(o.rot); c.drawImage(im, -R, -R, 2 * R, 2 * R); c.rotate(-(o.rot || 0)); c.translate(-x, -y);
    var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.14)'); g.addColorStop(.6, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.42)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r);
    c.restore();
  }
  /* 네모 면 (재료를 칠한 물건·땅속 암석) */
  function slab(c, x, y, w, h, type, span) {
    var k = CRA.scl(c), W = Math.max(32, Math.min(520, Math.round(w * k / 8) * 8)), H = Math.max(16, Math.round(W * h / w));
    c.drawImage(flatImg(type, (SEED[type] || 7) + 2, W, H, span || (SPAN[type] || .8) * w / 220), x, y, w, h);
  }
  function ring(c, x, y, r, handle) {
    if (handle) { c.save(); c.translate(x, y); c.rotate(Math.PI / 4); var hg = c.createLinearGradient(0, -14, 0, 14); hg.addColorStop(0, '#b98a58'); hg.addColorStop(.45, '#8a5f36'); hg.addColorStop(1, '#4b3119'); c.fillStyle = '#9aa4b0'; rr(c, r + 2, -10, 22, 20, 4); c.fill(); c.fillStyle = hg; rr(c, r + 22, -13, r * .7, 26, 12); c.fill(); c.restore(); }
    var g = c.createLinearGradient(x - r, y - r, x + r, y + r); g.addColorStop(0, '#f2f5f8'); g.addColorStop(.35, '#9aa6b3'); g.addColorStop(.6, '#dfe5ec'); g.addColorStop(1, '#5e6874');
    c.strokeStyle = '#2a3038'; c.lineWidth = Math.max(8, r * .12); c.beginPath(); c.arc(x, y, r + 2, 0, TAU); c.stroke(); c.strokeStyle = g; c.lineWidth = Math.max(5, r * .08); c.beginPath(); c.arc(x, y, r + 2, 0, TAU); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, r * .82, 3.6, 4.4); c.stroke();
  }
  function fizz(c, x, y, w, t) { for (var k = 0; k < 28; k++) { var u = (t * 1.1 + hs(k * 3)) % 1, bx = x + (hs(k * 5) - .5) * w, by = y + (hs(k * 7) - .5) * 24 - u * 36; c.strokeStyle = 'rgba(245,252,255,' + (1 - u * .8) + ')'; c.fillStyle = 'rgba(220,240,255,.35)'; c.lineWidth = 2.2; c.beginPath(); c.arc(bx, by, 3 + 8 * hs(k) * (1 - u * .5), 0, TAU); c.fill(); c.stroke(); } }

  /* =========================================================
     실험 1 · 색점토 누르기
     ========================================================= */
  function clayTex(kind) {
    return cache('clay' + kind, function () {
      var col = kind === 'a' ? [222, 156, 98] : [72, 108, 172];
      return CRA.pix(384, 384, function (px, py, O) {
        var n = CRA.f2(px * .02, py * .02, 4), e = CRA.f2(px * .02 + .12, py * .02 + .12, 4) - n, m = CRA.hash(px, py), v = .94 + .14 * n + e * 1.4 + (m - .5) * .07;
        O[0] = col[0] * v; O[1] = col[1] * v; O[2] = col[2] * v;
      });
    });
  }
  var BALLS = (function () { var out = [], rows = [[-.33, -.02, .3], [-.18, .17, .0], [-.32, .02, .33], [-.17, .18, 0]]; var pts = [[-.31, -.32], [.02, -.34], [.32, -.29], [-.17, -.11], [.19, -.1], [-.34, .08], [.01, .11], [.34, .09], [-.18, .3], [.18, .31], [-.36, -.13], [.37, -.11]]; pts.forEach(function (p, i) { out.push({ a: p[0] + (hs(i * 3) - .5) * .03, b: p[1] + (hs(i * 5) - .5) * .03, r: 27 + 5 * hs(i * 7) }); }); return out; })();
  /* 점토 덩어리(가운데 cx,cy · 가로 w · 세로 h). 넓이 w*h 는 누르기 전(S0*S0)과 같음 */
  function clay(c, cx, cy, w, h, S0) {
    var x = cx - w / 2, y = cy - h / 2, sx = w / S0, sy = h / S0, rad = 46;
    c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 24; c.shadowOffsetY = 10; rr(c, x, y, w, h, rad * Math.min(sx, sy)); c.fillStyle = '#b97a48'; c.fill(); c.restore();
    c.save(); rr(c, x, y, w, h, rad * Math.min(sx, sy)); c.clip(); c.drawImage(clayTex('a'), x, y, w, h);
    var tb = clayTex('b');
    BALLS.forEach(function (b, i) {
      var px = cx + b.a * w, py = cy + b.b * h, rx = b.r * sx, ry = b.r * sy;
      c.save(); c.beginPath(); c.ellipse(px, py, rx, ry, 0, 0, TAU); c.clip(); c.drawImage(tb, (i % 4) * 70, (i % 3) * 90, 120, 120, px - rx, py - ry, rx * 2, ry * 2);
      var g = c.createRadialGradient(px - rx * .35, py - ry * .4, 1, px, py, Math.max(rx, ry) * 1.1); g.addColorStop(0, 'rgba(255,255,255,.28)'); g.addColorStop(.55, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(10,14,40,.45)'); c.fillStyle = g; c.fillRect(px - rx, py - ry, rx * 2, ry * 2); c.restore();
      c.strokeStyle = 'rgba(40,22,10,.55)'; c.lineWidth = 2; c.beginPath(); c.ellipse(px, py, rx, ry, 0, 0, TAU); c.stroke();
    });
    var sh = c.createRadialGradient(cx - w * .2, cy - h * .25, 10, cx, cy, Math.max(w, h) * .75); sh.addColorStop(0, 'rgba(255,240,210,.16)'); sh.addColorStop(1, 'rgba(40,16,0,.34)'); c.fillStyle = sh; c.fillRect(x, y, w, h);
    c.restore();
  }
  /* 나무 누름판: (x,y) 가운데, 길이 L, 두께 T, 가로(true)/세로 */
  function board(c, x, y, L, T, horiz) {
    c.save(); c.translate(x, y); if (!horiz) c.rotate(Math.PI / 2);
    c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 16; c.shadowOffsetY = 6; rr(c, -L / 2, -T / 2, L, T, 12); c.fillStyle = '#9a6a3e'; c.fill(); c.shadowColor = 'transparent';
    c.save(); rr(c, -L / 2, -T / 2, L, T, 12); c.clip(); CRA.table(c, -L / 2, -T / 2 - 3, L, T + 6); var g = c.createLinearGradient(0, -T / 2, 0, T / 2); g.addColorStop(0, 'rgba(255,235,200,.3)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); c.fillStyle = g; c.fillRect(-L / 2, -T / 2, L, T); c.restore();
    c.restore();
  }
  function createPress() {
    var S0 = 372, MIN_D = 210, CX = 560, CY = 402, T = 44, S, logs = [], got = {};
    var BV = { x: 16, y: 18, w: 300, h: 66 }, BH = { x: 16, y: 96, w: 300, h: 66 };
    function reset() { S = { mode: 'v', d: S0, drag: null, side: 1, t: 0, msg: '누름판을 끌어 점토를 눌러요', off: 0 }; }
    function dims() { var d = S.d, o = S0 * S0 / d; return S.mode === 'v' ? { w: o, h: d } : { w: d, h: o }; }
    function boards() { var D = dims(); return S.mode === 'v' ? [{ x: CX, y: CY - D.h / 2 - T / 2, side: -1 }, { x: CX, y: CY + D.h / 2 + T / 2, side: 1 }] : [{ x: CX - D.w / 2 - T / 2, y: CY, side: -1 }, { x: CX + D.w / 2 + T / 2, y: CY, side: 1 }]; }
    function down(x, y) {
      if (inB(BV, x, y)) { if (S.mode !== 'v') { S.mode = 'v'; S.d = S0; S.msg = '새 점토예요. 위아래에서 눌러요'; } return true; }
      if (inB(BH, x, y)) { if (S.mode !== 'h') { S.mode = 'h'; S.d = S0; S.msg = '새 점토예요. 양옆에서 눌러요'; } return true; }
      var D = dims(), B = boards();
      for (var i = 0; i < 2; i++) { var b = B[i], hx = S.mode === 'v' ? D.w / 2 + 40 : T, hy = S.mode === 'v' ? T : D.h / 2 + 40;
        if (Math.abs(x - b.x) < hx && Math.abs(y - b.y) < hy) { S.drag = b.side; S.off = (S.mode === 'v' ? y - CY : x - CX) * b.side - S.d / 2; return true; } }
      return false;
    }
    function move(x, y) { if (S.drag === null) return; var v = ((S.mode === 'v' ? y - CY : x - CX) * S.drag - S.off) * 2; S.d = Math.min(S.d, cl(v, MIN_D, S0)); }   /* 점토는 다시 부풀지 않음 */
    function up() {
      if (S.drag === null) return; S.drag = null;
      if (S.d <= S0 * .7) { if (!got[S.mode]) { got[S.mode] = 1; logs.push(S.mode === 'v' ? '<b>위아래</b>에서 눌렀어요 → 알갱이가 <b style="color:#ffd60a">가로로 납작 ━</b>' : '<b>양옆</b>에서 눌렀어요 → 알갱이가 <b style="color:#ffd60a">세로로 납작 ┃</b>'); }
        S.msg = got.v && got.h ? '두 방향을 비교해 봐요' : '이번에는 다른 방향으로도 눌러 봐요'; }
      else if (S.d < S0 - 6) S.msg = '조금 더 꾹 눌러 봐요';
    }
    function step(dt) { S.t += dt; }
    function btn(c, b, s, on) { rr(c, b.x, b.y, b.w, b.h, 14); c.fillStyle = on ? '#0a84ff' : '#1c2733'; c.fill(); c.strokeStyle = on ? '#9fd3ff' : '#4a5a6c'; c.lineWidth = 2.5; c.stroke(); txt(c, s, b.x + b.w / 2, b.y + 43, '#fff', 27, 'center', 900); }
    function draw(c) {
      var bg = c.createRadialGradient(560, 320, 60, 560, 420, 760); bg.addColorStop(0, '#2b3d56'); bg.addColorStop(1, '#0b111b'); c.fillStyle = bg; c.fillRect(0, 0, 1120, 760);
      var D = dims(); clay(c, CX, CY, D.w, D.h, S0);
      var B = boards(), pulse = S.d > S0 - 2 && !S.drag ? Math.sin(S.t * 4) * 6 : 0;
      B.forEach(function (b) {
        var L = (S.mode === 'v' ? D.w : D.h) + 56; board(c, b.x, b.y, L, T, S.mode === 'v');
        if (S.d > S0 - 2 || S.drag !== null) { if (S.mode === 'v') arrowF(c, CX + D.w / 2 + 62, b.y + b.side * (34 - pulse), CX + D.w / 2 + 62, b.y - b.side * (16 + pulse), '#ffd60a', 8); else arrowF(c, b.x + b.side * (78 - pulse), CY, b.x + b.side * (30 - pulse), CY, '#ffd60a', 8); }
      });
      btn(c, BV, '위아래에서 누르기', S.mode === 'v'); btn(c, BH, '양옆에서 누르기', S.mode === 'h');
      pill(c, S.msg, 726, 52, '#ffe9a8', 25);
      c.fillStyle = 'rgba(8,12,20,.9)'; rr(c, 824, 668, 280, 76, 14); c.fill(); c.drawImage(clayTex('b'), 0, 0, 60, 60, 842, 688, 36, 36); txt(c, '= 광물 알갱이(모형)', 888, 716, '#fff', 23, 'left', 800);
    }
    reset();
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); got = {}; }, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: Object.keys(got).length }; }, _: function () { return S; } };
  }

  /* =========================================================
     땅속 단면 (1120×760). 지표 y=132, 아래로 얕은 곳 → 깊은 곳 → 더 깊은 곳 → 아주 뜨거운 곳
     ========================================================= */
  var GY = 132, Z = [132, 290, 450, 610, 760];
  function groundImg() {
    return cache('ground', function () {
      return CRA.pix(1120, 760, function (px, py, O) {
        var y = py, col, f = 1;
        var gy = GY + (CRA.f2(px * .02, 3, 3) - .5) * 10;
        if (y < gy) { var s = y / GY; col = CRA.mix([64, 122, 186], [200, 226, 240], s); O[0] = col[0]; O[1] = col[1]; O[2] = col[2]; return; }
        var warp = (CRA.f2(px * .006, py * .004, 4) - .5) * 60, yy = y + warp * .5;
        col = yy < 200 ? CRA.mix([150, 114, 78], [134, 106, 80], (yy - GY) / 68) : yy < 330 ? [128, 104, 84] : yy < 470 ? CRA.mix([112, 84, 74], [120, 72, 58], (yy - 330) / 140) : yy < 620 ? CRA.mix([120, 66, 50], [140, 54, 34], (yy - 470) / 150) : CRA.mix([150, 46, 24], [236, 110, 30], (yy - 620) / 140);
        var b = (py + warp) / 44, bh = CRA.hash(Math.floor(b), 5), edge = b - Math.floor(b);
        var gr = CRA.f2(px * .09, py * .09, 4), e = CRA.f2(px * .045 + 1.5, py * .045, 4) - CRA.f2(px * .045, py * .045 + 1.5, 4);
        f = (.78 + .36 * gr + e * 1.1) * (.92 + .16 * bh); if (edge < .05 && y < 600) f *= .76;
        if (y > 600) { var g = CRA.f2(px * .016 + CRA.f2(px * .02, py * .03, 3) * 2.4, py * .022, 5); var hot = CRA.ss(.52, .7, g) * CRA.ss(600, 700, y); col = CRA.mix(col, [255, 206, 90], hot); }
        if (y < gy + 14) { var gn = CRA.f2(px * .2, py * .2, 3); col = [56 + 60 * gn, 104 + 70 * gn, 40 + 30 * gn]; f = 1; }
        O[0] = col[0] * f; O[1] = col[1] * f; O[2] = col[2] * f;
      });
    });
  }
  function ground(c) { c.drawImage(groundImg(), 0, 0, 1120, 760); }
  var NEW = { sandstone: '사암', limestone: '석회암', mudstone: '이암', granite: '화강암', quartzite: '규암', marble: '대리암', schist: '편암', gneiss: '편마암' };
  var CHANGE = { sandstone: [null, 'quartzite', 'quartzite'], limestone: [null, 'marble', 'marble'], mudstone: [null, 'schist', 'gneiss'], schist: [null, null, 'gneiss'], granite: [null, null, 'gneiss'], quartzite: [null, null, null], marble: [null, null, null], gneiss: [null, null, null] };
  var ZN = ['얕은 곳', '깊은 곳', '더 깊은 곳'];
  function createDeep() {
    var W = 1120, ORDER = ['sandstone', 'limestone', 'mudstone', 'granite'], S, logs = [], made = {}, clock = 0;
    function hx(i) { return 76 + i * 146; }
    function reset() { S = { p: ORDER.map(function (k, i) { return { k: k, k0: k, x: hx(i), y: 100, prog: -1, melt: -1, i: i }; }), drag: -1, sel: 0, msg: '암석 하나를 끌어 땅속에 놓아 봐요', ox: 0, oy: 0 }; }
    function zoneOf(y) { return y < Z[0] + 18 ? -1 : y < Z[1] ? 0 : y < Z[2] ? 1 : y < Z[3] ? 2 : 3; }
    function heat(y) { return cl((y - GY) / (720 - GY), 0, 1); }
    function down(x, y) {
      var order = S.p.map(function (p, i) { return i; }).reverse();
      for (var j = 0; j < order.length; j++) { var i = order[j], p = S.p[i]; if (p.melt < 0 && Math.hypot(x - p.x, y - p.y) < 80) { S.drag = i; S.sel = i; p.prog = -1; S.ox = x - p.x; S.oy = y - p.y; return true; } }
      return false;
    }
    function move(x, y) { if (S.drag < 0) return; var p = S.p[S.drag]; p.x = cl(x - S.ox, 70, 510); p.y = cl(y - S.oy, 90, 712); }
    function up() {
      if (S.drag < 0) return; var p = S.p[S.drag]; S.drag = -1; var z = zoneOf(p.y);
      if (z < 0) { p.y = 100; p.x = hx(p.i); S.msg = p.k === p.k0 ? '땅속에 놓아 봐요' : '지표로 올라와도 바뀐 성질은 그대로예요'; return; }
      if (z === 3) { p.melt = 0; S.msg = '너무 뜨거워 녹기 시작해요! 녹으면 마그마예요'; return; }
      p.prog = 0; S.msg = '아주 오랜 시간이 흘러요… (시간은 크게 줄였어요)';
    }
    function finish(p) {
      var z = zoneOf(p.y), to = CHANGE[p.k][z], from = p.k, key = from + '>' + (to || '-') + z;
      if (to) { p.k = to; S.msg = NEW[from] + ' → ' + NEW[to] + '! 녹지 않고 바뀌었어요';
        if (!made[key]) { made[key] = 1; logs.push('<b>' + NEW[from] + '</b> · ' + ZN[z] + ' → <b style="color:#ffd60a">' + NEW[to] + '</b>' + (to === 'schist' || to === 'gneiss' ? ' (줄무늬)' : '')); } }
      else { var done = from === 'quartzite' || from === 'marble' || from === 'gneiss';
        S.msg = z === 0 ? '얕은 곳은 열과 압력이 크지 않아 거의 그대로예요' : done ? NEW[from] + '이에요. 더 눈에 띄는 변화는 없어요' : '아직 뚜렷하게 변하지 않았어요. 더 깊이 놓아 봐요';
        if (!done && !made[key]) { made[key] = 1; logs.push('<b>' + NEW[from] + '</b> · ' + ZN[z] + ' → 거의 그대로'); } }
    }
    function step(dt) {
      clock += dt;
      S.p.forEach(function (p) {
        if (p.prog >= 0) { p.prog += dt / 2.6; if (p.prog >= 1) { p.prog = -1; finish(p); } }
        if (p.melt >= 0) { p.melt += dt; if (p.melt > 2.4) { p.melt = -1; p.y = 100; p.x = hx(p.i); S.msg = '녹았다 식으면 화성암이에요. 변성암은 녹지 않고 만들어져요'; if (!made.melt) { made.melt = 1; logs.push('아주 뜨거운 곳 → <b style="color:#ffb4a8">녹음</b> (마그마, 변성암 아님)'); } } }
      });
    }
    function draw(c) {
      ground(c); CRA.cloud(c, 240 + (clock * 6) % 60, 46, .42, 3); CRA.cloud(c, 620 - (clock * 4) % 40, 62, .3, 5);
      /* 깊이 구역 */
      var cur = S.drag >= 0 ? zoneOf(S.p[S.drag].y) : -2;
      c.setLineDash([12, 10]); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2.5; for (var i = 1; i < 4; i++) { c.beginPath(); c.moveTo(0, Z[i]); c.lineTo(742, Z[i]); c.stroke(); } c.setLineDash([]);
      if (cur >= 0) { c.fillStyle = 'rgba(255,214,10,.13)'; c.fillRect(0, Z[cur], 742, Z[cur + 1] - Z[cur]); }
      ['얕은 곳', '깊은 곳', '더 깊은 곳', '아주 뜨거운 곳'].forEach(function (s, i) { pill(c, s, 662, Z[i] + 40, i === 3 ? '#ffd2a8' : '#fff', i === 3 ? 20 : 22, 'rgba(10,14,22,.82)'); });
      /* 오른쪽 판: 돋보기 + 열·압력 */
      c.fillStyle = 'rgba(8,13,22,.94)'; rr(c, 748, 10, 364, 740, 18); c.fill(); c.strokeStyle = '#32465e'; c.lineWidth = 2; c.stroke();
      var s = S.p[S.sel];
      txt(c, NEW[s.k], 930, 52, '#ffd60a', 34, 'center', 900);
      lens(c, 930, 230, 154, s.melt > 1 ? 'granite' : s.k);
      if (s.melt >= 0) { c.save(); c.beginPath(); c.arc(930, 230, 154, 0, TAU); c.clip(); c.fillStyle = 'rgba(255,110,20,' + cl(s.melt, 0, .88) + ')'; c.fillRect(776, 76, 308, 308); for (var q = 0; q < 24; q++) dot(c, 790 + hs(q) * 280 + Math.sin(clock * 2 + q) * 10, 90 + hs(q * 3) * 280, 14 + 20 * hs(q * 7), 'rgba(255,220,110,' + cl(s.melt - .2, 0, .5) + ')'); c.restore(); }
      ring(c, 930, 230, 154);
      txt(c, '돋보기로 본 모습', 930, 420, '#c9d6e4', 22, 'center', 700);
      var y = S.drag >= 0 ? S.p[S.drag].y : s.y, h = heat(y);
      [['열', 846, '#ff7a3c'], ['압력', 1012, '#4db4ff']].forEach(function (g) {
        txt(c, g[0], g[1], 470, '#fff', 30, 'center', 900);
        c.fillStyle = '#1c2733'; rr(c, g[1] - 30, 486, 60, 220, 14); c.fill();
        var bh = 220 * h; if (bh > 2) { c.fillStyle = g[2]; rr(c, g[1] - 30, 706 - bh, 60, bh, Math.min(14, bh / 2)); c.fill(); }
        c.strokeStyle = '#8a9bb0'; c.lineWidth = 2; rr(c, g[1] - 30, 486, 60, 220, 14); c.stroke();
      });
      txt(c, '↓ 깊을수록 커져요', 930, 738, '#9fb4c8', 20, 'center', 700);
      /* 암석 */
      S.p.forEach(function (p, i) {
        var z = zoneOf(p.y), zz = S.drag === i;
        if (p.melt >= 0) { var g = c.createRadialGradient(p.x, p.y, 10, p.x, p.y, 110); g.addColorStop(0, 'rgba(255,190,60,.95)'); g.addColorStop(1, 'rgba(255,90,20,0)'); c.fillStyle = g; c.beginPath(); c.arc(p.x, p.y, 110, 0, TAU); c.fill(); }
        c.save(); if (p.melt > 0) c.globalAlpha = cl(1 - p.melt / 2.4, .15, 1);
        rock(c, p.x, p.y, 62, p.k, { shadow: z < 0 && !zz, seed: SEED[p.k0] }); c.restore();
        /* 깊은 곳: 누르는 압력 (위아래가 더 세게) */
        if (z > 0 && z < 3 && p.melt < 0 && (zz || p.prog >= 0)) { var pl = 26 + 20 * h; arrowF(c, p.x, p.y - 56 - pl, p.x, p.y - 56, '#4db4ff', 9); arrowF(c, p.x, p.y + 56 + pl, p.x, p.y + 56, '#4db4ff', 9); arrowF(c, p.x - 74 - pl * .4, p.y, p.x - 74, p.y, '#4db4ff', 5); arrowF(c, p.x + 74 + pl * .4, p.y, p.x + 74, p.y, '#4db4ff', 5); }
        if (p.prog >= 0) { c.strokeStyle = 'rgba(0,0,0,.6)'; c.lineWidth = 12; c.beginPath(); c.arc(p.x, p.y, 82, 0, TAU); c.stroke(); c.strokeStyle = '#ffd60a'; c.lineWidth = 7; c.beginPath(); c.arc(p.x, p.y, 82, -Math.PI / 2, -Math.PI / 2 + p.prog * TAU); c.stroke(); }
        if (!zz && p.prog < 0 && p.melt < 0) pill(c, NEW[p.k], p.x, z < 0 ? 38 : p.y + 80, '#fff', 24);
      });
      pill(c, S.msg, 374, 736, '#ffe9a8', 23);
    }
    reset();
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); made = {}; }, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: Object.keys(made).length }; }, _: function () { return S; } };
  }

  /* =========================================================
     실험 3 · 암석 여섯 개 나누기 (지도서 탐구: 대리암·현무암·화강암·역암·이암·편마암)
     ========================================================= */
  var SORT = [['A', 'gneiss', 'meta', '편마암'], ['B', 'basalt', 'ig', '현무암'], ['C', 'cong', 'sed', '역암'], ['D', 'marble', 'meta', '대리암'], ['E', 'granite', 'ig', '화강암'], ['F', 'mudstone', 'sed', '이암']];
  var SEEN = { gneiss: '밝고 어두운 <b>줄무늬</b>', basalt: '아주 <b>작은 결정</b>, 구멍', cong: '둥근 <b>자갈</b>이 모래에 박힘', marble: '<b>큰 결정</b>이 맞물림, 줄무늬 없음', granite: '<b>큰 결정</b>, 방향은 제각각', mudstone: '아주 <b>고운 알갱이</b>' };
  var HINT = { gneiss: '줄무늬가 왜 생겼을지 생각해 봐요', basalt: '아주 작은 결정은 무엇이 빨리 식은 걸까요?', cong: '자갈은 어떻게 모여 굳었을까요?', marble: '결정이 큰데 염산에 거품이 나요. 무엇이 변했을까요?', granite: '결정 방향이 제각각이고 줄무늬가 없어요. 무엇이 식었을까요?', mudstone: '고운 알갱이가 가라앉아 굳었어요' };
  function createSort() {
    var W = 1120, BINS = [{ k: 'ig', t: '화성암' }, { k: 'sed', t: '퇴적암' }, { k: 'meta', t: '변성암' }], S, logs = [], seen = {}, acid = {};
    var L0 = [70, 388], D0 = [1054, 372], GOG = { x: 420, y: 356, w: 280, h: 68 };
    function home(i) { return [106 + i * 182, 208]; }
    function bin(i) { return { x: 12 + i * 370, y: 450, w: 356, h: 298 }; }
    function reset() { S = { r: SORT.map(function (r, i) { var h = home(i); return { id: r[0], type: r[1], bin: r[2], n: r[3], x: h[0], y: h[1], in: -1, slot: 0, fz: -1 }; }), drag: null, lx: L0[0], ly: L0[1], dx: D0[0], dy: D0[1], gog: false, t: 0, msg: '돋보기를 암석 위로 끌어 살펴봐요', ox: 0, oy: 0 }; }
    function done() { return S.r.filter(function (r) { return r.in >= 0; }).length; }
    function step(dt) { S.t += dt; S.r.forEach(function (r) { if (r.fz >= 0) r.fz += dt; }); }
    function under(x, y) { for (var i = 0; i < S.r.length; i++) { var r = S.r[i]; if (r.in < 0 && Math.hypot(x - r.x, y - r.y) < 88) return r; } return null; }
    function note(r) { if (!seen[r.id]) { seen[r.id] = 1; logs.push('<b>' + r.id + '</b> 돋보기 → ' + SEEN[r.type]); } }
    function down(x, y) {
      if (inB(GOG, x, y)) { S.gog = !S.gog; S.msg = S.gog ? '착용했어요. 스포이트를 암석 위로 끌어 놓아요' : '보안경과 장갑을 벗었어요'; return true; }
      if (Math.hypot(x - S.lx, y - S.ly) < 62) { S.drag = 'lens'; return true; }
      if (Math.abs(x - S.dx) < 60 && Math.abs(y - S.dy) < 80) { S.drag = 'drop'; return true; }
      for (var i = 0; i < S.r.length; i++) { var r = S.r[i]; if (r.in < 0 && Math.hypot(x - r.x, y - r.y) < 88) { S.drag = i; S.ox = x - r.x; S.oy = y - r.y; return true; } }
      return false;
    }
    function move(x, y) {
      if (S.drag === null) return;
      if (S.drag === 'lens') { S.lx = cl(x, 30, 1090); S.ly = cl(y, 60, 720); var t = under(S.lx, S.ly); if (t) note(t); }
      else if (S.drag === 'drop') { S.dx = cl(x, 30, 1090); S.dy = cl(y, 60, 720); }
      else { var r = S.r[S.drag]; r.x = x - S.ox; r.y = y - S.oy; }
    }
    function up() {
      var d = S.drag; S.drag = null;
      if (d === 'drop') {
        var r = under(S.dx, S.dy + 66);
        if (r) { if (!S.gog) S.msg = '먼저 [보안경·장갑]을 눌러 착용해요';
          else { r.fz = 0; var yes = r.type === 'marble'; S.msg = r.id + ': ' + (yes ? '거품(이산화 탄소)이 생겨요!' : '거품이 생기지 않아요'); if (!acid[r.id]) { acid[r.id] = 1; logs.push('<b>' + r.id + '</b> 묽은 염산 → ' + (yes ? '<b style="color:#7cf29a">거품 생김</b>' : '거품 없음')); } } }
        S.dx = D0[0]; S.dy = D0[1]; return;
      }
      if (d === 'lens') { S.lx = L0[0]; S.ly = L0[1]; return; }
      if (d === null) return;
      var q = S.r[d], h = home(d);
      for (var i = 0; i < 3; i++) if (inB(bin(i), q.x, q.y)) {
        if (BINS[i].k === q.bin) { var b = bin(i), nth = S.r.filter(function (z) { return z.in === i; }).length; q.in = i; q.x = b.x + (nth ? 266 : 90); q.y = b.y + 150; q.fz = -1;
          S.msg = '맞아요! ' + q.id + '는 ' + q.n + ' · ' + BINS[i].t + (done() === 6 ? ' · 모두 나눴어요!' : '');
          logs.push('<b>' + q.id + '</b> → <b style="color:#ffd60a">' + q.n + '</b> · ' + BINS[i].t); }
        else { S.msg = HINT[q.type]; q.x = h[0]; q.y = h[1]; }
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
      CRA.table(c, 0, 258, 1120, 66); c.fillStyle = 'rgba(255,230,190,.3)'; c.fillRect(0, 258, 1120, 3); c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(0, 318, 1120, 8);
      BINS.forEach(function (B, i) { var b = bin(i); c.fillStyle = 'rgba(255,255,255,.07)'; rr(c, b.x, b.y, b.w, b.h, 18); c.fill(); c.strokeStyle = '#7f93aa'; c.lineWidth = 3; c.setLineDash([11, 9]); rr(c, b.x, b.y, b.w, b.h, 18); c.stroke(); c.setLineDash([]); txt(c, B.t, b.x + b.w / 2, b.y + 50, '#fff', 36, 'center', 900); });
      S.r.forEach(function (r, i) {
        var small = r.in >= 0, rad = small ? 72 : 80;
        rock(c, r.x, r.y, rad, r.type, { shadow: S.drag !== i });
        if (small) pill(c, r.id + ' ' + r.n, r.x, r.y + 98, '#ffd60a', 24);
        else { dot(c, r.x - rad * .86, r.y - rad * .74, 25, 'rgba(8,12,18,.92)'); txt(c, r.id, r.x - rad * .86, r.y - rad * .74 + 10, '#fff', 28, 'center', 900); }
        if (r.fz >= 0 && r.fz < 6) { if (r.type === 'marble') fizz(c, r.x, r.y - 26, 86, r.fz); else { c.fillStyle = 'rgba(190,225,255,.45)'; c.beginPath(); c.ellipse(r.x, r.y - 30, 28, 9, 0, 0, TAU); c.fill(); dot(c, r.x - 8, r.y - 33, 3, 'rgba(255,255,255,.8)'); } }
      });
      rr(c, GOG.x, GOG.y, GOG.w, GOG.h, 16); c.fillStyle = S.gog ? '#1f6f45' : '#1c2733'; c.fill(); c.strokeStyle = S.gog ? '#7cf29a' : '#4a5a6c'; c.lineWidth = 3; c.stroke(); txt(c, (S.gog ? '✓ ' : '') + '보안경·장갑', GOG.x + GOG.w / 2, GOG.y + 44, '#fff', 28, 'center', 900);
      pill(c, done() + ' / 6 나눔', 880, 398, '#dfe8f2', 23);
      if (S.drag === 'lens') {
        var tgt = under(S.lx, S.ly);
        if (tgt) { var vx = S.lx < 560 ? Math.min(900, S.lx + 290) : Math.max(220, S.lx - 290), vy = 420; c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(S.lx, S.ly); c.lineTo(vx, vy); c.stroke(); lens(c, vx, vy, 196, tgt.type); ring(c, vx, vy, 196); pill(c, tgt.id + '를 크게 본 모습', vx, vy + 240, '#fff', 25); }
        ring(c, S.lx, S.ly, 52, true); c.fillStyle = 'rgba(190,225,255,.14)'; c.beginPath(); c.arc(S.lx, S.ly, 50, 0, TAU); c.fill();
      } else { ring(c, S.lx, S.ly, 40, true); txt(c, '돋보기', S.lx + 10, S.ly + 82, '#fff', 22, 'center', 800); }
      dropper(c, S.dx, S.dy); if (S.drag !== 'drop') txt(c, '묽은 염산', D0[0] - 10, D0[1] + 70, '#fff', 22, 'center', 800);
      pill(c, S.msg, 560, 52, '#ffe9a8', 26);
    }
    reset();
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); seen = {}; acid = {}; }, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: done() }; }, _: function () { return S; } };
  }

  /* =========================================================
     재료 · 물건 그림
     ========================================================= */
  function quartzCrystal(c, x, y, s) {   /* 육각기둥 결정 뭉치 */
    function one(dx, dy, w, h, a) {
      c.save(); c.translate(x + dx * s, y + dy * s); c.rotate(a); w *= s; h *= s;
      var faces = [[-.5, -.18, '#dfeaf2', '#a9bccb'], [-.18, .2, '#ffffff', '#c9dbe8'], [.2, .5, '#b9cddc', '#7e97aa']];
      faces.forEach(function (f) { var g = c.createLinearGradient(0, -h, 0, 0); g.addColorStop(0, f[2]); g.addColorStop(1, f[3]); c.fillStyle = g; c.beginPath(); c.moveTo(f[0] * w, 0); c.lineTo(f[0] * w, -h * .72); c.lineTo(0, -h); c.lineTo(f[1] * w, -h * .72); c.lineTo(f[1] * w, 0); c.closePath(); c.fill(); c.strokeStyle = 'rgba(70,95,115,.55)'; c.lineWidth = 1.4; c.stroke(); });
      c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-.18 * w, -h * .72); c.lineTo(-.18 * w, -h * .08); c.stroke(); c.restore();
    }
    one(-30, 30, 30, 62, -.45); one(30, 30, 32, 70, .42); one(0, 34, 46, 104, .02);
    for (var i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#8a97a2' : '#aab6c0'; c.beginPath(); c.ellipse(x + (i - 3.5) * 11 * s, y + 34 * s + (i % 3) * 3 * s, 10 * s, 7 * s, 0, 0, TAU); c.fill(); }
  }
  var MAT = { quartz: '석영', graphite: '흑연', chalco: '구리 광석', limestone: '석회암', granite: '화강암', marble: '대리암' };
  function material2(c, k, x, y, r) { if (k === 'quartz') quartzCrystal(c, x, y - r * .1, r / 62); else rock(c, x, y, r, k, {}); }
  /* 물건: lit = 맞는 재료를 놓은 뒤(빛남) */
  function thing(c, k, x, y, t) {
    c.save(); c.translate(x, y);
    if (k === 'glass') {
      var g = c.createLinearGradient(-52, 0, 52, 0); g.addColorStop(0, 'rgba(210,236,255,.75)'); g.addColorStop(.18, 'rgba(255,255,255,.28)'); g.addColorStop(.7, 'rgba(170,205,235,.22)'); g.addColorStop(1, 'rgba(225,244,255,.8)');
      c.fillStyle = g; c.beginPath(); c.moveTo(-54, -74); c.lineTo(-40, 62); c.quadraticCurveTo(0, 78, 40, 62); c.lineTo(54, -74); c.closePath(); c.fill(); c.strokeStyle = '#eaf6ff'; c.lineWidth = 3; c.stroke();
      c.beginPath(); c.ellipse(0, -74, 54, 13, 0, 0, TAU); c.fillStyle = 'rgba(200,232,255,.3)'; c.fill(); c.stroke();
      c.beginPath(); c.ellipse(0, 56, 38, 8, 0, 0, TAU); c.strokeStyle = 'rgba(234,246,255,.7)'; c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-36, -52); c.lineTo(-27, 40); c.stroke();
    } else if (k === 'pencil') {
      c.rotate(-.62);
      var faces = [['#f6c02c', -20, 13], ['#ffd54a', -7, 14], ['#d99a14', 7, 13]]; faces.forEach(function (f) { c.fillStyle = f[0]; c.fillRect(-92, f[1], 150, f[2]); });
      c.fillStyle = '#c9ced6'; c.fillRect(-116, -20, 24, 40); c.fillStyle = '#8f98a4'; c.fillRect(-110, -20, 3, 40); c.fillRect(-100, -20, 3, 40); c.fillStyle = '#ef7d86'; rr(c, -136, -20, 24, 40, 9); c.fill();
      c.fillStyle = '#e7bd8c'; c.beginPath(); c.moveTo(58, -20); c.lineTo(58, -20); c.quadraticCurveTo(68, -16, 62, -7); c.quadraticCurveTo(70, 0, 61, 7); c.quadraticCurveTo(68, 14, 58, 20); c.lineTo(106, 3); c.lineTo(106, -3); c.closePath(); c.fill();
      c.fillStyle = '#3c4048'; c.beginPath(); c.moveTo(88, -10); c.lineTo(122, 0); c.lineTo(88, 10); c.closePath(); c.fill(); c.strokeStyle = 'rgba(210,220,235,.7)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(92, -5); c.lineTo(114, -1); c.stroke();
    } else if (k === 'wire') {
      c.lineCap = 'round';
      for (var i = 0; i < 7; i++) { var ox = -54 + i * 18; [['#7d3f1c', 14], ['#c6733a', 10], ['#f3b27a', 3]].forEach(function (p, j) { c.strokeStyle = p[0]; c.lineWidth = p[1]; c.beginPath(); c.ellipse(ox - (j === 2 ? 3 : 0), 0, 17, 52, .16, 0, TAU); c.stroke(); }); }
      [['#7d3f1c', 14], ['#c6733a', 10], ['#f3b27a', 3]].forEach(function (p) { c.strokeStyle = p[0]; c.lineWidth = p[1]; c.beginPath(); c.moveTo(-62, 46); c.quadraticCurveTo(-104, 66, -112, 30); c.moveTo(56, -48); c.quadraticCurveTo(96, -72, 112, -36); c.stroke(); });
    } else if (k === 'bridge') {
      var cg = c.createLinearGradient(0, -60, 0, 70); cg.addColorStop(0, '#d3d6d8'); cg.addColorStop(1, '#8b8f93');
      c.fillStyle = '#2f6c98'; c.fillRect(-130, 52, 260, 26); c.strokeStyle = 'rgba(220,244,255,.7)'; c.lineWidth = 2; for (var w = 0; w < 5; w++) { c.beginPath(); c.moveTo(-120 + w * 56, 62 + (w % 2) * 8); c.quadraticCurveTo(-106 + w * 56, 56 + (w % 2) * 8, -92 + w * 56, 62 + (w % 2) * 8); c.stroke(); }
      c.fillStyle = cg; c.beginPath(); c.moveTo(-132, -48); c.lineTo(132, -48); c.lineTo(132, -16); c.lineTo(96, -16); c.quadraticCurveTo(60, 2, 56, 66); c.lineTo(32, 66); c.quadraticCurveTo(28, -26, -28, -16); c.quadraticCurveTo(-30, -16, -32, 66); c.lineTo(-56, 66); c.quadraticCurveTo(-60, 2, -96, -16); c.lineTo(-132, -16); c.closePath(); c.fill();
      c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(-132, -22, 264, 6); c.strokeStyle = '#c9ced4'; c.lineWidth = 4; c.beginPath(); c.moveTo(-130, -68); c.lineTo(130, -68); c.stroke(); for (var p2 = -120; p2 <= 120; p2 += 30) { c.beginPath(); c.moveTo(p2, -68); c.lineTo(p2, -48); c.stroke(); }
    } else if (k === 'stairs') {
      for (var s = 0; s < 4; s++) { var sx = -124 + s * 46, sy = 40 - s * 34, wd = 252 - s * 46;
        slab(c, sx, sy, wd, 34, 'granite', 1.5 - s * .2); c.fillStyle = 'rgba(255,255,255,.34)'; c.fillRect(sx, sy, wd, 7); c.fillStyle = 'rgba(0,0,0,.34)'; c.fillRect(sx, sy + 26, wd, 8); }
    } else {   /* 대리암 조각 기둥 */
      function part(px, py, pw, ph) { slab(c, px, py, pw, ph, 'marble', pw / 190); var sg = c.createLinearGradient(px, 0, px + pw, 0); sg.addColorStop(0, 'rgba(0,0,0,.3)'); sg.addColorStop(.3, 'rgba(255,255,255,.22)'); sg.addColorStop(1, 'rgba(0,0,0,.45)'); c.fillStyle = sg; c.fillRect(px, py, pw, ph); }
      part(-58, 58, 116, 20); part(-44, 44, 88, 14); part(-30, -52, 60, 96); part(-46, -68, 92, 16);
      c.strokeStyle = 'rgba(80,90,110,.4)'; c.lineWidth = 3; for (var f = -18; f <= 18; f += 12) { c.beginPath(); c.moveTo(f, -48); c.lineTo(f, 40); c.stroke(); }
      [-1, 1].forEach(function (d) { c.strokeStyle = '#e8e9ec'; c.lineWidth = 8; c.beginPath(); c.arc(d * 44, -66, 14, 0, TAU); c.stroke(); c.strokeStyle = 'rgba(70,80,100,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(d * 44, -66, 14, 0, TAU); c.stroke(); });
    }
    c.restore();
  }
  var THINGS = [['glass', '유리컵', 'quartz'], ['pencil', '연필심', 'graphite'], ['wire', '전선', 'chalco'], ['bridge', '시멘트 다리', 'limestone'], ['stairs', '돌계단', 'granite'], ['column', '조각 기둥', 'marble']];
  var WHY = { quartz: '<b>석영</b> → 유리컵 (유리의 원료)', graphite: '<b>흑연</b> → 연필심 (무르고 잘 묻어남)', chalco: '<b>구리 광석</b> → 전선 (구리를 뽑아냄)', limestone: '<b>석회암</b> → 시멘트 (다리·건물)', granite: '<b>화강암</b> → 돌계단 (단단함)', marble: '<b>대리암</b> → 조각 기둥 (다듬기 좋음)' };
  var TIP = { glass: '투명한 결정을 녹여 만들어요', pencil: '종이에 문지르면 검게 묻어나는 광물이에요', wire: '전기가 잘 통하는 금속을 뽑아내야 해요', bridge: '묽은 염산에 거품이 나는 암석을 구워 만들어요', stairs: '단단하고 알록달록한 결정이 보이는 화성암이에요', column: '석회암이 변해서 생긴, 다듬기 좋은 암석이에요' };
  function createUse() {
    var ORD = ['limestone', 'quartz', 'granite', 'graphite', 'marble', 'chalco'], S, logs = [], got = {};
    function cell(i) { return { x: 14 + (i % 3) * 368, y: 14 + (i / 3 | 0) * 262, w: 356, h: 250 }; }
    function home(j) { return [100 + j * 184, 636]; }
    function reset() { S = { m: ORD.map(function (k, j) { var h = home(j); return { k: k, x: h[0], y: h[1], used: false, j: j }; }), fill: [null, null, null, null, null, null], drag: -1, t: 0, ox: 0, oy: 0, msg: '재료를 끌어 알맞은 물건에 놓아요', flash: [0, 0, 0, 0, 0, 0] }; }
    function down(x, y) { for (var j = 0; j < S.m.length; j++) { var m = S.m[j]; if (!m.used && Math.hypot(x - m.x, y - m.y) < 80) { S.drag = j; S.ox = x - m.x; S.oy = y - m.y; return true; } } return false; }
    function move(x, y) { if (S.drag < 0) return; var m = S.m[S.drag]; m.x = x - S.ox; m.y = y - S.oy; }
    function up() {
      if (S.drag < 0) return; var m = S.m[S.drag]; S.drag = -1; var h = home(m.j);
      for (var i = 0; i < 6; i++) if (inB(cell(i), m.x, m.y)) {
        if (S.fill[i]) break;
        if (THINGS[i][2] === m.k) { m.used = true; S.fill[i] = m.k; S.flash[i] = 1; got[m.k] = 1; logs.push(WHY[m.k]); S.msg = '맞아요! ' + MAT[m.k] + ' → ' + THINGS[i][1] + (S.fill.filter(Boolean).length === 6 ? ' · 모두 찾았어요!' : ''); }
        else S.msg = THINGS[i][1] + ': ' + TIP[THINGS[i][0]];
        break;
      }
      m.x = h[0]; m.y = h[1];
    }
    function step(dt) { S.t += dt; for (var i = 0; i < 6; i++) if (S.flash[i] > 0) S.flash[i] = Math.max(0, S.flash[i] - dt * .6); }
    function draw(c) {
      var bg = c.createLinearGradient(0, 0, 0, 760); bg.addColorStop(0, '#24374f'); bg.addColorStop(1, '#0b121c'); c.fillStyle = bg; c.fillRect(0, 0, 1120, 760);
      for (var i = 0; i < 6; i++) { var b = cell(i), on = !!S.fill[i];
        c.fillStyle = on ? 'rgba(124,242,154,.12)' : 'rgba(255,255,255,.07)'; rr(c, b.x, b.y, b.w, b.h, 18); c.fill(); c.strokeStyle = on ? '#7cf29a' : '#52657c'; c.lineWidth = on ? 4 : 2.5; rr(c, b.x, b.y, b.w, b.h, 18); c.stroke();
        thing(c, THINGS[i][0], b.x + b.w / 2, b.y + 112, S.t);
        if (S.flash[i] > 0) { c.save(); c.globalAlpha = S.flash[i]; for (var q = 0; q < 12; q++) { var a = q * TAU / 12 + S.t; dot(c, b.x + b.w / 2 + Math.cos(a) * 140 * (1.1 - S.flash[i] * .4), b.y + 112 + Math.sin(a) * 90 * (1.1 - S.flash[i] * .4), 5, '#ffd60a'); } c.restore(); }
        pill(c, on ? MAT[S.fill[i]] + ' → ' + THINGS[i][1] : THINGS[i][1], b.x + b.w / 2, b.y + b.h - 16, on ? '#ffd60a' : '#fff', 26);
      }
      c.fillStyle = 'rgba(8,13,22,.9)'; rr(c, 8, 540, 1104, 210, 18); c.fill();
      txt(c, '재료', 30, 574, '#9fb4c8', 24, 'left', 900);
      S.m.forEach(function (m, j) { if (m.used) { var h = home(j); txt(c, '✓', h[0], h[1] + 14, '#4a6a58', 44, 'center', 900); return; } material2(c, m.k, m.x, m.y, 66); pill(c, MAT[m.k], m.x, m.y + 92, '#fff', 25); });
      pill(c, S.msg, 620, 578, '#ffe9a8', 24);
    }
    reset();
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); got = {}; }, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: Object.keys(got).length }; }, _: function () { return S; } };
  }

  return { createPress: createPress, createDeep: createDeep, createSort: createSort, createUse: createUse,
    rock: rock, lens: lens, ring: ring, slab: slab, clay: clay, board: board, ground: ground, thing: thing, quartz: quartzCrystal, fizz: fizz, arrow: arrowF, NAME: NEW };
})();
window.CR5 = CR5;
