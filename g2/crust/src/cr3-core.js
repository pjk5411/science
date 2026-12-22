/* 지권의 변화 3차시 「화성암」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   CR3.createCool  : 식는 빠르기와 결정 크기 — 녹인 스테아르산 접시를 물중탕에 끌어 넣음. 물 온도는 손잡이를 끌어 0~60 °C 에서 정함.
                     결정 씨앗(핵)이 생기고 자라서 서로 맞닿을 때까지 자라는 모습(위에서 본 모습)을 그림. 접시 결과가 아래에 쌓여 비교.
   CR3.createDeep  : 마그마가 식는 곳 — 두 가지 마그마(어두운색·밝은색 광물이 많음) 중 고르고, 마그마 덩어리를 끌어 식을 깊이를 정한 뒤 [식히기].
                     깊이에 따라 식는 시간과 결정 크기가 이어서 변함. 만든 암석 표본이 아래에 쌓임.
   CR3.createClass : 화성암 분류 — 돋보기를 끌어 알갱이를 살펴보고, 암석 A~D 를 「색 × 결정 크기」 표에 끌어 놓음. 맞으면 이름이 나타남.
   과학 약속
   - 화성암 = 마그마가 식어 굳은 암석. 빨리 식을수록 결정이 작고, 천천히 식을수록 결정이 큼.
   - 암석의 색은 들어 있는 광물에 따라 달라짐(식는 빠르기와 관계없음). 어두운색: 휘석·감람석 등이 많음 / 밝은색: 석영·장석이 많음.
   - 지표 부근에서 식으면 화산암(현무암·유문암), 지하 깊은 곳에서 식으면 심성암(반려암·화강암). 중간 깊이는 「중간 크기」로만 말함.
   - 구멍(기공)은 용암이 지표로 나와 가스가 빠질 때 생길 수 있음. 없는 현무암도 있음(땅속 얕은 곳에서 식으면 구멍이 없게 그림).
   - 스테아르산 실험은 마그마를 대신한 모형. 결정 모양·크기·시간은 과장.
   - 색만으로 구분하지 않고 이름·글을 함께 씀.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2, F = 'px Pretendard Variable, Pretendard, system-ui';
  function rr(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + F; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function fit(c, s, x, y, mw, col, px, al, wt) { var p = px || 20; c.font = (wt || 700) + ' ' + p + F; while (p > 11 && c.measureText(s).width > mw) { p--; c.font = (wt || 700) + ' ' + p + F; } txt(c, s, x, y, col, p, al, wt); }
  function pill(c, s, x, y, col, px, bg) { px = px || 19; c.font = '800 ' + px + F; var w = c.measureText(s).width + 30; c.fillStyle = bg || 'rgba(10,14,22,.92)'; rr(c, x - w / 2, y - px * 1.25, w, px * 1.9, 12); c.fill(); txt(c, s, x, y, col, px, 'center', 800); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function hs(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function inB(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function btn(c, b, s, on, col, px) { rr(c, b.x, b.y, b.w, b.h, 14); c.fillStyle = on ? (col || '#0a84ff') : '#1c2733'; c.fill(); c.strokeStyle = on ? '#9fd3ff' : '#4a5a6c'; c.lineWidth = 2.5; c.stroke(); fit(c, s, b.x + b.w / 2, b.y + b.h / 2 + 8, b.w - 18, '#fff', px || 21, 'center', 800); }
  function canvasOf(w, h) { var cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; }

  /* =========================================================
     암석 그림 (픽셀마다 빛·그림자·알갱이를 계산) — 3차원 모양 · 3차원 결정 알갱이 · 기공
     ========================================================= */
  var LIT = norm([-.55, -.66, .52]), HALF = norm([LIT[0], LIT[1], LIT[2] + 1]);
  function norm(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  function hh(i, j, k) { var h = (Math.imul(i | 0, 374761393) + Math.imul(j | 0, 668265263) + Math.imul(k | 0, 1440662683)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
  /* 광물: [비율, r,g,b, 반짝임, 반짝임 날카로움, 결정면 기울기] */
  var MIN = {
    granite: [[.3, 190, 192, 188, .55, 60, .5], [.33, 216, 162, 142, .3, 26, .45], [.28, 232, 228, 218, .25, 22, .4], [.09, 36, 30, 26, .8, 40, .7]],
    gabbro: [[.46, 36, 44, 36, .42, 34, .6], [.36, 138, 142, 146, .25, 24, .45], [.11, 96, 108, 46, .35, 30, .45], [.07, 16, 16, 18, .75, 50, .6]],
    basalt: [[.55, 62, 63, 65, .05, 10, .2], [.3, 46, 48, 50, .04, 10, .2], [.1, 92, 94, 96, .25, 30, .5], [.05, 30, 34, 26, .1, 20, .3]],
    rhyolite: [[.5, 203, 180, 164, .05, 10, .2], [.33, 214, 194, 178, .05, 10, .2], [.11, 180, 160, 150, .05, 10, .2], [.06, 232, 228, 222, .3, 34, .4]]
  };
  var CELL = { granite: .15, gabbro: .15, basalt: .026, rhyolite: .026 };
  function pick(M, u) { var a = 0; for (var i = 0; i < M.length; i++) { a += M[i][0]; if (u <= a) return M[i]; } return M[M.length - 1]; }
  /* 3차원 결정: 가까운 두 씨앗까지의 거리 */
  var G = { d1: 0, d2: 0, id: 0 };
  function grain3(x, y, z, seed) {
    var i = Math.floor(x - .5), j = Math.floor(y - .5), k = Math.floor(z - .5), d1 = 1e9, d2 = 1e9, id = 0;
    for (var a = 0; a < 2; a++) for (var b = 0; b < 2; b++) for (var c = 0; c < 2; c++) {
      var ci = i + a, cj = j + b, ck = k + c, h = hh(ci + seed * 17, cj, ck), px = ci + .15 + .7 * h, py = cj + .15 + .7 * hh(cj, ck + 9, ci), pz = ck + .15 + .7 * hh(ck + 4, ci, cj + 2),
        dx = x - px, dy = y - py, dz = z - pz, q = dx * dx + dy * dy + dz * dz;
      if (q < d1) { d2 = d1; d1 = q; id = (ci * 73856093) ^ (cj * 19349663) ^ (ck * 83492791) ^ (seed * 977); } else if (q < d2) d2 = q;
    }
    G.d1 = Math.sqrt(d1); G.d2 = Math.sqrt(d2); G.id = id; return G;
  }
  /* 점 p 의 재질: o = {c:[r,g,b], ks, sh, n:[dx,dy,dz]} */
  var MT = { c: [0, 0, 0], ks: 0, sh: 10, t: [0, 0, 0] };
  function material(type, x, y, z, seed, cs) {
    var s = cs || CELL[type], wx = (CRA.f3(x * 9 + seed, y * 9, z * 9, 2) - .5) * s * .9, wy = (CRA.f3(x * 9, y * 9 + 5, z * 9 + seed, 2) - .5) * s * .9;
    var g = grain3((x + wx) / s, (y + wy) / s, z / s, seed), id = g.id, m = pick(MIN[type], hh(id, 1, 2)), v = .86 + .28 * hh(id, 3, 4);
    var f = CRA.f3(x * 30, y * 30, z * 30 + seed, 2) - .5;
    MT.c[0] = m[1] * v + f * 34; MT.c[1] = m[2] * v + f * 32; MT.c[2] = m[3] * v + f * 30; MT.ks = m[4]; MT.sh = m[5];
    MT.t[0] = (hh(id, 5, 1) - .5) * m[6]; MT.t[1] = (hh(id, 6, 1) - .5) * m[6]; MT.t[2] = (hh(id, 7, 1) - .5) * m[6] * .5;
    if (type === 'granite' || type === 'gabbro') { if (g.d2 - g.d1 < .07) { MT.c[0] *= .66; MT.c[1] *= .66; MT.c[2] *= .66; MT.ks *= .3; } }
    else if (type === 'rhyolite') { var band = Math.sin((y * 1.0 + x * .25 + .22 * CRA.f3(x * 3, y * 3, z * 3, 3)) * 26); MT.c[0] += band * 9; MT.c[1] += band * 9; MT.c[2] += band * 8; }
    if (type === 'granite' && m === MIN.granite[0]) { var q = (CRA.f3(x * 40, y * 40, z * 40, 2) - .5) * 50; MT.c[0] += q; MT.c[1] += q; MT.c[2] += q; }
    return MT;
  }
  /* 바위 모양: 둥근 덩어리를 여러 면으로 깨뜨린 꼴 */
  function shapeOf(seed, aspect) {
    var P = [], N = 16, i;
    for (i = 0; i < N; i++) {
      var yy = 1 - 2 * (i + .5) / N, rr0 = Math.sqrt(1 - yy * yy), a = i * 2.39996 + seed, n = norm([rr0 * Math.cos(a) + (hh(seed, i, 1) - .5) * .5, yy + (hh(seed, i, 2) - .5) * .5, rr0 * Math.sin(a) + (hh(seed, i, 3) - .5) * .5]);
      P.push([n[0], n[1], n[2], .8 + .2 * hh(seed, i, 4)]);
    }
    P.push([0, 1, 0, .78]);
    P.forEach(function (p) { var n = norm([p[0], p[1] / aspect, p[2]]); var l = Math.hypot(p[0], p[1] / aspect, p[2]); p[0] = n[0]; p[1] = n[1]; p[2] = n[2]; p[3] = p[3] / l; });
    return P;
  }
  var SZ = { z: 0, n: [0, 0, 1], cov: 0 };
  function surface(P, u, v, aspect) {
    var k = 26, zf = 9, zb = -9, i, p, z, acc = 0, nx = 0, ny = 0, nz = 0, cov = 9;
    var L = [], el = 1.12 * 1.12 - u * u - (v / aspect) * (v / aspect); if (el <= 0) return false; var ze = Math.sqrt(el);
    for (i = 0; i < P.length; i++) {
      p = P[i]; var t = p[3] - p[0] * u - p[1] * v;
      if (p[2] > 1e-3) { z = t / p[2]; if (z < zf) zf = z; L.push(z, p[0], p[1], p[2]); }
      else if (p[2] < -1e-3) { z = t / p[2]; if (z > zb) zb = z; }
      else if (t < 0) return false;
    }
    var en = norm([u, v / (aspect * aspect), ze]); L.push(ze, en[0], en[1], en[2]); if (ze < zf) zf = ze; if (-ze > zb) zb = -ze;
    if (zf < zb) return false;
    for (i = 0; i < L.length; i += 4) { var w = Math.exp(-k * (L[i] - zf)); acc += w; nx += w * L[i + 1]; ny += w * L[i + 2]; nz += w * L[i + 3]; }
    var ln = Math.hypot(nx, ny, nz) || 1;
    SZ.z = zf - Math.log(acc) / k * .5; SZ.n[0] = nx / ln; SZ.n[1] = ny / ln; SZ.n[2] = nz / ln; SZ.cov = zf - zb; return true;
  }
  function poreList(P, seed, aspect, n) {
    var out = [], i = 0, tries = 0;
    while (out.length < n && tries < n * 4) {
      tries++; var a = hh(seed, tries, 11) * TAU, q = Math.sqrt(hh(seed, tries, 12)) * .9, u = Math.cos(a) * q, v = Math.sin(a) * q * aspect;
      if (!surface(P, u, v, aspect)) continue;
      var r = .022 + .085 * Math.pow(hh(seed, tries, 13), 2.4), ok = true;
      for (i = 0; i < out.length; i++) if (Math.hypot(out[i][0] - u, out[i][1] - v) < (out[i][3] + r) * 1.05) { ok = false; break; }
      if (ok) out.push([u, v, SZ.z, r]);
    }
    return out;
  }
  function shade(out, m, nx, ny, nz, ao) {
    var dif = Math.max(0, nx * LIT[0] + ny * LIT[1] + nz * LIT[2]), sp = Math.pow(Math.max(0, nx * HALF[0] + ny * HALF[1] + nz * HALF[2]), m.sh) * m.ks, li = (.34 + .9 * dif) * ao;
    out[0] = m.c[0] * li + sp * 210 * ao; out[1] = m.c[1] * li + sp * 214 * ao; out[2] = m.c[2] * li + sp * 220 * ao;
  }
  var RC = {};
  /* 암석 한 개의 그림(캔버스). type: granite|gabbro|basalt|rhyolite, pores: 구멍, RP: 반지름 픽셀 */
  function rockImg(type, pores, seed, RP, cs) {
    var key = type + '|' + (pores ? 1 : 0) + '|' + seed + '|' + RP + '|' + (cs || 0); if (RC[key]) return RC[key];
    var aspect = .74, P = shapeOf(seed, aspect), W = Math.ceil(RP * 2.5), H = Math.ceil(RP * 2.1), PL = pores ? poreList(P, seed, aspect, 75) : [], minV = 9, maxV = -9;
    var cv = CRA.pix(W, H, function (px, py, O) {
      var u = (px + .5 - W / 2) / RP, v = (py + .5 - H / 2) / RP;
      /* 겉을 울퉁불퉁하게: 윤곽을 잡음으로 흔듦 */
      var ju = u + (CRA.f2(u * 5 + seed, v * 5, 3) - .5) * .09, jv = v + (CRA.f2(u * 5, v * 5 + seed, 3) - .5) * .09;
      if (!surface(P, ju, jv, aspect)) return false;
      var z = SZ.z, nx = SZ.n[0], ny = SZ.n[1], nz = SZ.n[2], cov = Math.min(1, SZ.cov * RP * .7);
      var e = .025, h0 = CRA.f3(u * 5.5, v * 5.5, z * 5.5 + seed, 3), bx = CRA.f3((u + e) * 5.5, v * 5.5, z * 5.5 + seed, 3) - h0, by = CRA.f3(u * 5.5, (v + e) * 5.5, z * 5.5 + seed, 3) - h0, B = type === 'basalt' || type === 'rhyolite' ? 3.4 : 2.6;
      var m = material(type, u, v, z, seed, cs);
      nx += -bx * B + m.t[0]; ny += -by * B + m.t[1]; nz += m.t[2];
      var ao = 1 - CRA.ss(.15, .75, v) * .32, hole = 1;
      for (var i = 0; i < PL.length; i++) {
        var p = PL[i], dx = u - p[0], dy = v - p[1], q = Math.hypot(dx, dy * 1.12) / p[3];
        if (q < 1.22 && Math.abs(z - p[2]) < .3) {
          if (q < 1) { var dp = Math.sqrt(1 - q * q); nx = -dx / p[3] * .9; ny = -dy / p[3] * .9; nz = .35 + .65 * (1 - dp); hole = .3 + .45 * q * q * q; m.ks = .05; }
          else { var lip = 1 - (q - 1) / .22; if (dx * LIT[0] + dy * LIT[1] < 0) { hole = 1 + .5 * lip; } else hole = 1 - .25 * lip; }
          break;
        }
      }
      var ln = Math.hypot(nx, ny, nz) || 1; shade(O, m, nx / ln, ny / ln, nz / ln, ao * hole);
      O[3] = 255 * cov;
      if (v > maxV) maxV = v; if (v < minV) minV = v;
    });
    return (RC[key] = { cv: cv, bottom: maxV, W: W, H: H, RP: RP });
  }
  /* (x,y) 가운데, r 가로 반지름 */
  function rock(c, x, y, r, type, o) {
    o = o || {};
    var k = CRA.scl(c), RP = Math.max(24, Math.min(240, Math.round(r * k * (o.q || 1.15) / 8) * 8)), s = rockImg(type, o.pores, o.seed || 7, RP, o.cs);
    if (o.shadow !== false) { var sy = y + r * Math.max(.5, s.bottom) * .98; c.save(); c.translate(x + r * .12, sy); c.scale(1, .2); var g = c.createRadialGradient(0, 0, r * .3, 0, 0, r * 1.15); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, r * 1.15, 0, TAU); c.fill(); c.restore(); }
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    var W = s.W / s.RP * r, H = s.H / s.RP * r; c.drawImage(s.cv, x - W / 2, y - H / 2, W, H);
  }
  /* 평평하게 자른 면(돋보기 속·땅속 암석): span = 그림 가로가 보여 주는 암석 길이(바위 반지름 단위) */
  function flatImg(type, pores, seed, W, H, span, cs) {
    var key = 'F' + type + '|' + (pores ? 1 : 0) + '|' + seed + '|' + W + '|' + H + '|' + span + '|' + (cs || 0); if (RC[key]) return RC[key];
    var sc = span / W, PL = [];
    if (pores) for (var t = 0; t < 120 && PL.length < 16; t++) { var pu = hh(seed, t, 21) * span, pv = hh(seed, t, 22) * span * H / W, pr = span * (.025 + .09 * Math.pow(hh(seed, t, 23), 2)), ok = true; for (var j = 0; j < PL.length; j++) if (Math.hypot(PL[j][0] - pu, PL[j][1] - pv) < PL[j][2] + pr) ok = false; if (ok) PL.push([pu, pv, pr]); }
    var cv = CRA.pix(W, H, function (px, py, O) {
      var u = (px + .5) * sc, v = (py + .5) * sc, m = material(type, u, v, .37, seed, cs);
      var e = span * .006, h0 = CRA.f3(u * 14, v * 14, seed, 3), nx = m.t[0] - (CRA.f3((u + e) * 14, v * 14, seed, 3) - h0) * 2, ny = m.t[1] - (CRA.f3(u * 14, (v + e) * 14, seed, 3) - h0) * 2, nz = 1 + m.t[2], ao = 1;
      for (var i = 0; i < PL.length; i++) { var p = PL[i], dx = u - p[0], dy = v - p[1], q = Math.hypot(dx, dy) / p[2]; if (q < 1.2) { if (q < 1) { nx = -dx / p[2] * .9; ny = -dy / p[2] * .9; nz = .4 + .6 * (1 - Math.sqrt(1 - q * q)); ao = .3 + .45 * q * q * q; m.ks = .05; } else ao = dx * LIT[0] + dy * LIT[1] < 0 ? 1 + .4 * (1.2 - q) * 5 : .85; break; } }
      var ln = Math.hypot(nx, ny, nz) || 1; shade(O, m, nx / ln, ny / ln, nz / ln, ao * 1.04);
    });
    return (RC[key] = cv);
  }
  /* 돋보기 속: 같은 암석을 크게 */
  function lensView(c, x, y, r, type, o) {
    o = o || {};
    var k = CRA.scl(c), D = Math.max(64, Math.min(420, Math.round(r * 2 * k / 8) * 8));
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    c.drawImage(flatImg(type, o.pores, (o.seed || 7) + 1, D, D, o.span || .78, o.cs), x - r, y - r, 2 * r, 2 * r);
    var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.14)'); g.addColorStop(.6, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.42)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r);
    c.restore();
  }
  /* 돋보기 테두리(금속)와 손잡이 */
  function ring(c, x, y, r, handle) {
    if (handle) { c.save(); c.translate(x, y); c.rotate(Math.PI / 4); var hg = c.createLinearGradient(0, -14, 0, 14); hg.addColorStop(0, '#b98a58'); hg.addColorStop(.45, '#8a5f36'); hg.addColorStop(1, '#4b3119'); c.fillStyle = '#9aa4b0'; rr(c, r + 2, -10, 22, 20, 4); c.fill(); c.fillStyle = hg; rr(c, r + 22, -13, r * .7, 26, 12); c.fill(); c.restore(); }
    var g = c.createLinearGradient(x - r, y - r, x + r, y + r); g.addColorStop(0, '#f2f5f8'); g.addColorStop(.35, '#9aa6b3'); g.addColorStop(.6, '#dfe5ec'); g.addColorStop(1, '#5e6874');
    c.strokeStyle = '#2a3038'; c.lineWidth = Math.max(8, r * .16); c.beginPath(); c.arc(x, y, r + 2, 0, TAU); c.stroke(); c.strokeStyle = g; c.lineWidth = Math.max(6, r * .11); c.beginPath(); c.arc(x, y, r + 2, 0, TAU); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, r * .8, 3.6, 4.4); c.stroke();
  }
  /* 마그마 무늬 (뜨겁게 빛나는 액체 암석, 검은 껍질이 떠다님) */
  function magmaTex() { if (RC.mg) return RC.mg;
    return (RC.mg = CRA.pix(384, 256, function (px, py, O) { var w = CRA.f2(px * .02, py * .03, 4), s = CRA.f2(px * .016 + w * 2.6, py * .022 - w * 2, 5), hot = CRA.ss(.34, .72, s), crack = CRA.ss(.6, .72, CRA.f2(px * .05 + w, py * .06, 3));
      var col = CRA.mix([156, 36, 12], [255, 150, 30], hot); col = CRA.mix(col, [255, 232, 130], CRA.ss(.66, .82, s)); col = CRA.mix(col, [70, 24, 14], crack * (1 - hot) * .85); O[0] = col[0]; O[1] = col[1]; O[2] = col[2]; })); }
  /* 덩어리 모양 마그마. hot 0~1 (식으면 어두워짐), flow: 흐르는 정도 */
  function blobPath(c, x, y, rx, ry, t, seed) { c.beginPath(); for (var i = 0; i <= 40; i++) { var a = i * TAU / 40, k = 1 + .07 * Math.sin(a * 3 + t * 1.4 + seed) + .045 * Math.sin(a * 5 - t * 1.1 + seed * 2) + .05 * (hh(seed, i % 40, 3) - .5); var px = x + Math.cos(a) * rx * k, py = y + Math.sin(a) * ry * k; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.closePath(); }
  function magma(c, x, y, rx, ry, t, o) {
    o = o || {}; var hot = o.hot == null ? 1 : o.hot, seed = o.seed || 2;
    c.save(); var halo = c.createRadialGradient(x, y, rx * .5, x, y, rx * 1.7); halo.addColorStop(0, 'rgba(255,110,30,' + (.34 * hot) + ')'); halo.addColorStop(1, 'rgba(255,90,20,0)'); c.fillStyle = halo; c.beginPath(); c.ellipse(x, y, rx * 1.5, ry * 1.7, 0, 0, TAU); c.fill();
    blobPath(c, x, y, rx, ry, t * hot, seed); c.save(); c.clip();
    var T = magmaTex(), ox = ((t * 14 * hot) % 192), W = Math.max(384, rx * 2.4), H = Math.max(256, ry * 2.6); c.drawImage(T, x - W / 2 - 96 + ox, y - H / 2, W + 192, H);
    var g = c.createRadialGradient(x, y - ry * .2, ry * .1, x, y, rx * 1.05); g.addColorStop(0, 'rgba(255,230,140,' + (.25 * hot) + ')'); g.addColorStop(1, 'rgba(70,10,4,.55)'); c.fillStyle = g; c.fillRect(x - rx * 1.3, y - ry * 1.3, rx * 2.6, ry * 2.6);
    if (hot < 1) { c.fillStyle = 'rgba(40,16,10,' + ((1 - hot) * .6) + ')'; c.fillRect(x - rx * 1.3, y - ry * 1.3, rx * 2.6, ry * 2.6); }
    c.restore(); c.strokeStyle = 'rgba(255,170,80,' + (.3 + .5 * hot) + ')'; c.lineWidth = 3; blobPath(c, x, y, rx, ry, t * hot, seed); c.stroke(); c.restore();
  }
  /* 땅속 단면: 지표 gy 아래 (x,w) 가로. 깊을수록 붉고 뜨거움 */
  function crustImg(w, h) { var key = 'cr' + w + 'x' + h; if (RC[key]) return RC[key];
    return (RC[key] = CRA.pix(w, h, function (px, py, O) {
      var v = py / h, warp = CRA.f2(px * .006, py * .004, 4) * 90, b = (py + warp) / 62, band = hh(Math.floor(b), 7, 1), edge = b - Math.floor(b);
      var col = CRA.mix(CRA.mix([150, 116, 84], [108, 84, 66], band), [112, 58, 46], CRA.ss(.35, .85, v)); col = CRA.mix(col, [150, 52, 30], CRA.ss(.82, 1, v));
      var gr = CRA.f2(px * .09, py * .09, 4), sp = CRA.f2(px * .21 + 9, py * .21, 2), e = CRA.f2(px * .045 + 1.5, py * .045, 4) - CRA.f2(px * .045, py * .045 + 1.5, 4);
      var f = .72 + .46 * gr + e * 1.3; f *= 1 + .5 * CRA.ss(.72, .86, sp) - .34 * CRA.ss(.72, .86, 1 - sp); if (edge < .05) f *= .74; else if (edge < .1) f *= 1.12;
      O[0] = col[0] * f; O[1] = col[1] * f; O[2] = col[2] * f; })); }
  function crust(c, x, y, w, h) { c.drawImage(crustImg(Math.round(w), Math.round(h)), x, y, w, h); }
  /* 지표의 풀 */
  function grass(c, x, y, w, seed) { c.fillStyle = '#48702f'; c.fillRect(x, y - 3, w, 9); for (var i = 0; i < w / 3.2; i++) { var gx = x + hh(seed, i, 1) * w, L = 5 + 11 * hh(seed, i, 2), s = hh(seed, i, 3); c.strokeStyle = 'rgb(' + (64 + 66 * s | 0) + ',' + (104 + 70 * s | 0) + ',' + (38 + 34 * s | 0) + ')'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(gx, y + 3); c.quadraticCurveTo(gx, y - L * .5, gx + (hh(seed, i, 4) - .5) * 7, y - L); c.stroke(); } }
  /* 조용한 산(분화구 구름 없이) · 분출하는 화산 */
  function mound(c, x, y, w, h, t, erupt) {
    if (erupt) { CRA.volcano(c, x, y, w, h, t); return; }
    c.save(); c.beginPath(); c.rect(x - w / 2, y + h * .155, w, h); c.clip(); CRA.volcano(c, x, y, w, h, 0); c.restore();
  }

  /* ================= 결정이 생겨 자라는 무늬 =================
     씨앗마다 생긴 때(t0)와 자라는 방향이 있고, 각 점은 가장 먼저 도착한 결정의 것이 됨 */
  function makeGrowth(N, size, seed) {
    var cv = canvasOf(size, size), R = size / 2, seeds = [], i;
    for (i = 0; i < N; i++) { var a = hs(seed + i * 3) * TAU, q = Math.sqrt((i + hs(seed + i)) / N) * R * .98; seeds.push({ x: R + Math.cos(a + i * 2.4) * q, y: R + Math.sin(a + i * 2.4) * q, t: hs(seed + i * 13) * (size / Math.sqrt(N)) * .55, co: Math.cos(hs(seed + i * 5) * Math.PI), si: Math.sin(hs(seed + i * 5) * Math.PI), sh: .8 + .2 * hs(seed + i * 17) }); }
    var T = new Float32Array(size * size), O = new Int16Array(size * size), tmax = 0, x, y, k;
    for (y = 0; y < size; y++) for (x = 0; x < size; x++) {
      var p = y * size + x, best = 1e9, bo = -1;
      if ((x - R) * (x - R) + (y - R) * (y - R) > R * R) { O[p] = -1; continue; }
      for (k = 0; k < N; k++) { var s = seeds[k], dx = x - s.x, dy = y - s.y, u = dx * s.co + dy * s.si, v = -dx * s.si + dy * s.co, t = s.t + Math.sqrt(u * u * .55 + v * v * 2.1); if (t < best) { best = t; bo = k; } }
      T[p] = best; O[p] = bo; if (best > tmax) tmax = best;
    }
    var edge = new Uint8Array(size * size);
    for (y = 0; y < size - 1; y++) for (x = 0; x < size - 1; x++) { var q2 = y * size + x; if (O[q2] >= 0 && ((O[q2 + 1] >= 0 && O[q2 + 1] !== O[q2]) || (O[q2 + size] >= 0 && O[q2 + size] !== O[q2]))) edge[q2] = 1; }
    var cx = cv.getContext('2d'), img = cx.createImageData(size, size), last = -1;
    var BASE = new Uint8ClampedArray(size * size * 3), LIQ = new Uint8ClampedArray(size * size * 3);
    for (var p0 = 0; p0 < size * size; p0++) {
      var o0 = O[p0]; if (o0 < 0) continue; var x0 = p0 % size, y0 = (p0 / size) | 0, s0 = seeds[o0], ddx = x0 - s0.x, ddy = y0 - s0.y, dist = Math.hypot(ddx, ddy), an = Math.atan2(ddy, ddx),
        fr = CRA.f2(an * (N > 120 ? 3 : 7) + o0 * 3.7, dist * .05 + o0, 3), plate = CRA.f2(ddx * .09 + o0, ddy * .09, 3), rim = (x0 - size / 2) * -.55 + (y0 - size / 2) * -.65;
      var f = s0.sh * (.78 + .34 * fr) + (plate - .5) * .14 + rim / size * .22 - (edge[p0] ? .34 : 0) + (dist < 2.2 ? -.16 : 0);
      BASE[p0 * 3] = 246 * f; BASE[p0 * 3 + 1] = 242 * f; BASE[p0 * 3 + 2] = 230 * f;
      var ca = CRA.f2(x0 * .035 + CRA.f2(x0 * .02, y0 * .02, 3) * 4, y0 * .05, 3), lg = .72 + .5 * ca + rim / size * .3;
      LIQ[p0 * 3] = 70 * lg; LIQ[p0 * 3 + 1] = 100 * lg; LIQ[p0 * 3 + 2] = 120 * lg;
    }
    function paint(prog) {
      if (prog === last) return cv; last = prog; var now = prog * tmax * 1.001, D = img.data;
      for (var p = 0; p < size * size; p++) {
        var q = p * 4; if (O[p] < 0) { D[q + 3] = 0; continue; }
        var A = T[p] <= now ? BASE : LIQ, hi = A === BASE && prog < 1 && now - T[p] < 2.5 ? 26 : 0;
        D[q] = A[p * 3] + hi; D[q + 1] = A[p * 3 + 1] + hi; D[q + 2] = A[p * 3 + 2] + hi; D[q + 3] = 255;
      }
      cx.putImageData(img, 0, 0); return cv;
    }
    return { paint: paint, n: N, cv: cv };
  }

  /* ================= 1) 식는 빠르기와 결정 크기 ================= */
  function createCool() {
    var W = 1120, H = 760, G = 240;
    var BATH = { x: 40, y: 320, w: 400, h: 270 }, HOME = [240, 176], IN = [240, 372];
    var TH = { x: 516, y0: 560, y1: 150 };          /* 온도 손잡이: 아래 0 °C · 위 60 °C */
    var NEW = { x: 80, y: 660, w: 320, h: 72 };
    var VIEW = { x: 852, y: 298, r: 188 };
    var S, logs = [], clock = 0, shelf = [], done = {};
    function reset() { S = { temp: 25, dish: { x: HOME[0], y: HOME[1], in: false, back: false }, drag: null, prog: 0, gr: null, fin: false, msg: '물 온도를 정하고, 녹인 스테아르산 접시를 물에 띄워요', mt: 7 }; }
    function clearAll() { shelf = []; done = {}; }
    function yOf(t) { return TH.y0 + (TH.y1 - TH.y0) * t / 60; }
    function nOf(t) { return Math.round(Math.exp(lerp(Math.log(420), Math.log(7), t / 60))); }
    function durOf(t) { return lerp(3.2, 9.5, t / 60); }
    function step(dt) {
      clock += dt; if (S.mt > 0) S.mt -= dt;
      var d = S.dish;
      if (d.back) { d.x += (HOME[0] - d.x) * Math.min(1, dt * 9); d.y += (HOME[1] - d.y) * Math.min(1, dt * 9); if (Math.hypot(d.x - HOME[0], d.y - HOME[1]) < 2) { d.x = HOME[0]; d.y = HOME[1]; d.back = false; } }
      if (d.in && !S.fin) {
        S.prog = Math.min(1, S.prog + dt / durOf(S.temp));
        if (S.prog >= 1) {
          S.fin = true; var t = Math.round(S.temp), n = S.gr.n, sz = n > 130 ? '작아요' : n > 30 ? '중간이에요' : '커요';
          var thumb = canvasOf(G, G); thumb.getContext('2d').drawImage(S.gr.paint(1), 0, 0);
          shelf.push({ t: t, img: thumb, sz: sz, fast: durOf(S.temp) < 5 ? '빨리' : durOf(S.temp) < 7.2 ? '보통' : '천천히' }); if (shelf.length > 3) shelf.shift();
          done[t < 20 ? 'a' : t < 45 ? 'b' : 'c'] = 1;
          logs.push('물 <b>' + t + ' °C</b> → ' + shelf[shelf.length - 1].fast + ' 굳고, 결정 크기가 <b>' + sz + '</b>');
          S.msg = '결정을 살펴봐요. 온도를 바꿔 새 접시로도 해 봐요'; S.mt = 5;
        }
      }
    }
    function down(x, y) {
      if (inB(NEW, x, y)) { if (S.dish.in) { S.dish = { x: HOME[0], y: HOME[1], in: false, back: false }; S.gr = null; S.prog = 0; S.fin = false; S.msg = '녹인 스테아르산 접시를 새로 준비했어요'; S.mt = 3; } return false; }
      var ky = yOf(S.temp);
      if (Math.abs(x - TH.x) < 56 && y > TH.y1 - 34 && y < TH.y0 + 34) {
        if (S.dish.in) { S.msg = '물 온도는 새 접시를 준비한 뒤 바꿔요'; S.mt = 3; return false; }
        S.drag = { th: true, dy: Math.abs(y - ky) < 40 ? ky - y : 0 }; move(x, y); return true;
      }
      var d = S.dish; if (!d.in && Math.hypot(x - d.x, (y - d.y) * 1.6) < 100) { S.drag = { dx: d.x - x, dy: d.y - y }; d.back = false; return true; }
      return false;
    }
    function move(x, y) {
      var g = S.drag; if (!g) return;
      if (g.th) { S.temp = cl((TH.y0 - (y + g.dy)) / (TH.y0 - TH.y1) * 60, 0, 60); return; }
      S.dish.x = cl(x + g.dx, 100, 480); S.dish.y = cl(y + g.dy, 90, 520);
    }
    function up() {
      var g = S.drag; if (!g) return; S.drag = null; if (g.th) return;
      var d = S.dish;
      if (d.x > BATH.x && d.x < BATH.x + BATH.w && d.y > BATH.y - 60) { d.in = true; d.x = IN[0]; d.y = IN[1]; S.prog = 0; S.fin = false; S.gr = makeGrowth(nOf(S.temp), G, 11 + Math.round(S.temp) + shelf.length * 5); S.msg = '접시를 위에서 본 모습을 지켜봐요 (빨리 감기)'; S.mt = 4; }
      else d.back = true;
    }
    function hotplate(c, x, y) {
      c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(x, y + 52, 150, 16, 0, 0, TAU); c.fill();
      var g = c.createLinearGradient(0, y + 8, 0, y + 50); g.addColorStop(0, '#dfe5ec'); g.addColorStop(.25, '#8c96a3'); g.addColorStop(1, '#3a414b'); c.fillStyle = g; rr(c, x - 132, y + 12, 264, 38, 12); c.fill();
      c.fillStyle = '#23282f'; c.beginPath(); c.ellipse(x, y + 14, 112, 13, 0, 0, TAU); c.fill(); var gl = c.createRadialGradient(x, y + 14, 8, x, y + 14, 110); gl.addColorStop(0, 'rgba(255,120,40,.9)'); gl.addColorStop(1, 'rgba(255,80,20,0)'); c.fillStyle = gl; c.beginPath(); c.ellipse(x, y + 14, 110, 12, 0, 0, TAU); c.fill();
      dot(c, x + 100, y + 33, 8, '#d9534f'); dot(c, x + 76, y + 33, 8, '#c9d1db');
    }
    function dishSide(c, x, y, prog) {
      var f = prog || 0;
      /* 유리 접시: 뒤쪽 테두리 → 내용물 → 앞 유리 */
      c.strokeStyle = 'rgba(225,240,255,.6)'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(x, y - 16, 94, 22, 0, Math.PI, TAU); c.stroke();
      var liq = c.createLinearGradient(x - 90, 0, x + 90, 0); liq.addColorStop(0, f < .5 ? 'rgba(190,225,240,.75)' : '#e9e4d6'); liq.addColorStop(.35, f < .5 ? 'rgba(232,248,255,.8)' : '#fffdf4'); liq.addColorStop(1, f < .5 ? 'rgba(150,200,225,.75)' : '#c9c3b3');
      c.fillStyle = liq; c.beginPath(); c.moveTo(x - 89, y - 4); c.lineTo(x - 83, y + 18); c.quadraticCurveTo(x, y + 36, x + 83, y + 18); c.lineTo(x + 89, y - 4); c.closePath(); c.fill(); c.beginPath(); c.ellipse(x, y - 4, 89, 19, 0, 0, TAU); c.fill();
      if (f > .02 && f < 1) { c.fillStyle = 'rgba(255,253,244,' + (.9 * f) + ')'; c.beginPath(); c.ellipse(x, y - 4, 89, 19, 0, 0, TAU); c.fill(); }
      var gl = c.createLinearGradient(x - 94, 0, x + 94, 0); gl.addColorStop(0, 'rgba(255,255,255,.34)'); gl.addColorStop(.12, 'rgba(255,255,255,.06)'); gl.addColorStop(.85, 'rgba(255,255,255,.04)'); gl.addColorStop(1, 'rgba(255,255,255,.28)');
      c.fillStyle = gl; c.beginPath(); c.moveTo(x - 94, y - 16); c.lineTo(x - 86, y + 20); c.quadraticCurveTo(x, y + 42, x + 86, y + 20); c.lineTo(x + 94, y - 16); c.ellipse(x, y - 16, 94, 22, 0, 0, Math.PI, false); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(240,250,255,.95)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 94, y - 16); c.lineTo(x - 86, y + 20); c.quadraticCurveTo(x, y + 42, x + 86, y + 20); c.lineTo(x + 94, y - 16); c.stroke(); c.beginPath(); c.ellipse(x, y - 16, 94, 22, 0, 0, Math.PI); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 70, y + 6); c.lineTo(x - 64, y + 22); c.stroke();
    }
    function ice(c, x, y, a, i) {
      c.save(); c.translate(x, y); c.rotate(a);
      var g = c.createLinearGradient(-22, -20, 22, 20); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.45, 'rgba(198,232,250,.72)'); g.addColorStop(1, 'rgba(120,185,225,.66)'); c.fillStyle = g; rr(c, -23, -20, 46, 40, 10); c.fill();
      c.fillStyle = 'rgba(255,255,255,.42)'; c.beginPath(); c.moveTo(-18, -14); c.lineTo(14, -16); c.lineTo(6, -4); c.lineTo(-12, -2); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 1.8; rr(c, -23, -20, 46, 40, 10); c.stroke(); c.beginPath(); c.moveTo(-12, -2); c.lineTo(-16, 14); c.moveTo(6, -4); c.lineTo(18, 12); c.stroke(); c.restore();
    }
    function steam(c, x, y, n) { for (var k = 0; k < n; k++) for (var j = 0; j < 7; j++) { var ph = (clock * .28 + j / 7 + k * .31) % 1, px = x + k * 300 / Math.max(1, n - 1) + Math.sin(ph * 6 + k) * 14, py = y - ph * 110, r = 10 + ph * 26;
        if (S.dish.in && Math.abs(px - 240) < 120) continue; var g = c.createRadialGradient(px, py, 1, px, py, r); g.addColorStop(0, 'rgba(235,244,255,' + (.26 * (1 - ph)) + ')'); g.addColorStop(1, 'rgba(235,244,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(px, py, r, 0, TAU); c.fill(); } }
    function thermo(c, t) {
      var x = TH.x, gl = c.createLinearGradient(x - 16, 0, x + 16, 0); gl.addColorStop(0, 'rgba(255,255,255,.55)'); gl.addColorStop(.3, 'rgba(255,255,255,.12)'); gl.addColorStop(1, 'rgba(255,255,255,.3)');
      c.fillStyle = '#e9eef3'; rr(c, x - 15, TH.y1 - 20, 30, TH.y0 - TH.y1 + 46, 15); c.fill(); c.fillStyle = '#cfd8e0'; rr(c, x - 5, TH.y1 - 8, 10, TH.y0 - TH.y1 + 34, 5); c.fill();
      var lq = c.createLinearGradient(x - 8, 0, x + 8, 0); lq.addColorStop(0, '#ff8a75'); lq.addColorStop(1, '#b8231a'); c.fillStyle = lq; rr(c, x - 6, yOf(t), 12, TH.y0 - yOf(t) + 30, 6); c.fill(); dot(c, x, TH.y0 + 34, 22, '#c62f22'); dot(c, x - 7, TH.y0 + 27, 6, 'rgba(255,255,255,.6)');
      c.fillStyle = gl; rr(c, x - 15, TH.y1 - 20, 30, TH.y0 - TH.y1 + 46, 15); c.fill();
      for (var v = 0; v <= 60; v += 5) { var yy = yOf(v), big = v % 20 === 0; c.strokeStyle = big ? '#dbe6f0' : '#8fa3b8'; c.lineWidth = big ? 2.6 : 1.4; c.beginPath(); c.moveTo(x + 18, yy); c.lineTo(x + (big ? 34 : 27), yy); c.stroke(); if (big) txt(c, v + '', x + 39, yy + 7, '#dbe6f0', 18, 'left', 800); }
      var ky = yOf(t); c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, x - 36, ky - 18 + 4, 72, 38, 19); c.fill(); var kg = c.createLinearGradient(0, ky - 19, 0, ky + 19); kg.addColorStop(0, '#ffffff'); kg.addColorStop(1, '#b9c4d1'); c.fillStyle = kg; rr(c, x - 36, ky - 19, 72, 38, 19); c.fill(); txt(c, '↕', x, ky + 10, '#b8231a', 28, 'center', 900);
    }
    function draw(c) {
      c.clearRect(0, 0, W, H); var bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#182535'); bg.addColorStop(1, '#0c131d'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
      CRA.table(c, 0, 566, 590, 194);
      var t = S.temp;
      hotplate(c, HOME[0], HOME[1]);
      /* 물중탕 (유리 수조) */
      c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(BATH.x + BATH.w / 2 + 8, BATH.y + BATH.h + 6, BATH.w / 2 + 14, 20, 0, 0, TAU); c.fill();
      var wg = c.createLinearGradient(0, 368, 0, BATH.y + BATH.h); wg.addColorStop(0, 'rgba(' + Math.round(92 + t * .2) + ',' + Math.round(176 - t * .25) + ',' + Math.round(232 - .4 * t) + ',.78)'); wg.addColorStop(1, 'rgba(22,76,' + Math.round(140 - t * .2) + ',.9)');
      c.fillStyle = wg; rr(c, BATH.x + 7, 372, BATH.w - 14, BATH.y + BATH.h - 379, 22); c.fill();
      c.fillStyle = 'rgba(220,244,255,.5)'; c.fillRect(BATH.x + 10, 370, BATH.w - 20, 5);
      if (t < 16) { var ni = Math.round((16 - t) / 16 * 12) + 1; for (var i = 0; i < ni; i++) { var ix = BATH.x + 42 + hs(i * 3) * (BATH.w - 84), iy = 392 + hs(i * 7) * 130 + Math.sin(clock * 1.5 + i) * 3; if (S.dish.in && iy < 420 && Math.abs(ix - 240) < 120) iy += 80; ice(c, ix, iy, hs(i) - .5 + Math.sin(clock + i) * .03, i); } }
      for (var cz = 0; cz < 5; cz++) { c.strokeStyle = 'rgba(220,245,255,.16)'; c.lineWidth = 3; c.beginPath(); for (var k = 0; k <= 20; k++) { var px = BATH.x + 20 + k * (BATH.w - 40) / 20, py = 408 + cz * 36 + 5 * Math.sin(k * .9 + clock * 1.3 + cz * 2); k ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); }
      var gg = c.createLinearGradient(BATH.x, 0, BATH.x + BATH.w, 0); gg.addColorStop(0, 'rgba(255,255,255,.3)'); gg.addColorStop(.09, 'rgba(255,255,255,.04)'); gg.addColorStop(.9, 'rgba(255,255,255,.02)'); gg.addColorStop(1, 'rgba(255,255,255,.24)'); c.fillStyle = gg; rr(c, BATH.x, BATH.y, BATH.w, BATH.h, 28); c.fill();
      c.strokeStyle = 'rgba(232,244,255,.9)'; c.lineWidth = 4; rr(c, BATH.x, BATH.y, BATH.w, BATH.h, 28); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(BATH.x + 20, BATH.y + 40); c.lineTo(BATH.x + 20, BATH.y + 190); c.stroke();
      if (t > 40) steam(c, BATH.x + 50, 366, Math.round((t - 40) / 20 * 4) + 1);
      thermo(c, t);
      pill(c, '물 ' + Math.round(t) + ' °C', TH.x, TH.y1 - 58, '#fff', 25);
      var d = S.dish; dishSide(c, d.x, d.y, d.in ? S.prog : 0);
      if (!d.in) { txt(c, '녹인 스테아르산 (약 80 °C)', HOME[0], 96, '#ffd9a8', 22, 'center', 800); if (!S.drag) pill(c, '접시를 끌어 물에 띄워요 ↓', HOME[0], 288, '#fff', 20); }
      else txt(c, '물 위에 띄운 접시', HOME[0], 300, '#e8f4ff', 20, 'center', 800);
      /* 위에서 본 모습 */
      var vr = VIEW.r; c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.arc(VIEW.x + 8, VIEW.y + 12, vr + 14, 0, TAU); c.fill();
      c.fillStyle = '#16202c'; c.beginPath(); c.arc(VIEW.x, VIEW.y, vr + 12, 0, TAU); c.fill();
      txt(c, '접시를 위에서 본 모습 (크게)', VIEW.x, 78, '#dfe8f2', 23, 'center', 800);
      if (S.gr) { c.imageSmoothingEnabled = true; c.drawImage(S.gr.paint(S.prog), VIEW.x - vr, VIEW.y - vr, vr * 2, vr * 2); }
      else { txt(c, '접시를 물에 띄우면', VIEW.x, VIEW.y - 6, '#8593a3', 25, 'center', 700); txt(c, '여기에 보여요', VIEW.x, VIEW.y + 36, '#8593a3', 25, 'center', 700); }
      var gr = c.createRadialGradient(VIEW.x - vr * .4, VIEW.y - vr * .45, 4, VIEW.x, VIEW.y, vr); gr.addColorStop(0, 'rgba(255,255,255,.16)'); gr.addColorStop(.55, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,.3)'); c.fillStyle = gr; c.beginPath(); c.arc(VIEW.x, VIEW.y, vr, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(232,244,255,.9)'; c.lineWidth = 7; c.beginPath(); c.arc(VIEW.x, VIEW.y, vr + 3, 0, TAU); c.stroke(); c.strokeStyle = 'rgba(232,244,255,.4)'; c.lineWidth = 2; c.beginPath(); c.arc(VIEW.x, VIEW.y, vr + 12, 0, TAU); c.stroke();
      /* 보관 선반 */
      for (var j = 0; j < 3; j++) {
        var bx = 610 + j * 168, by = 522; c.fillStyle = '#1a2533'; rr(c, bx, by, 160, 228, 14); c.fill(); c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 2; rr(c, bx, by, 160, 228, 14); c.stroke();
        var it = shelf[j];
        if (it) { c.drawImage(it.img, bx + 14, by + 10, 132, 132); c.strokeStyle = 'rgba(232,244,255,.85)'; c.lineWidth = 3; c.beginPath(); c.arc(bx + 80, by + 76, 66, 0, TAU); c.stroke(); txt(c, '물 ' + it.t + ' °C', bx + 80, by + 176, '#ffd60a', 23, 'center', 900); txt(c, '결정 ' + (it.sz === '작아요' ? '작음' : it.sz === '커요' ? '큼' : '중간'), bx + 80, by + 212, '#fff', 22, 'center', 800); }
        else txt(c, '보관 ' + (j + 1), bx + 80, by + 122, '#5d6b7a', 21, 'center', 700);
      }
      btn(c, NEW, '새 접시 준비', S.fin);
      if (S.mt > 0) pill(c, S.msg, 560, 34, '#ffe27a', 19);
    }
    reset();
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); clearAll(); }, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: Object.keys(done).length }; }, _: function () { return S; } };
  }

  /* ================= 2) 마그마가 식는 곳 ================= */
  var NAME = { dark: { s: '현무암', b: '반려암', tone: '어두운색' }, light: { s: '유문암', b: '화강암', tone: '밝은색' } };
  function createDeep() {
    var W = 1120, H = 760, GY = 250, BOT = 650, MX = 300;
    var TABS = [{ x: 20, y: 12, w: 340, h: 62, k: 'dark', n: '마그마 ㉠ 어두운 광물 많음' }, { x: 376, y: 12, w: 340, h: 62, k: 'light', n: '마그마 ㉡ 밝은 광물 많음' }];
    var GO = { x: 462, y: 628, w: 236, h: 78 };
    var S, logs = [], clock = 0, shelf = [], made = {};
    function reset() { S = { kind: 'dark', y: 450, drag: null, run: false, prog: 0, fin: false, msg: '마그마 덩어리를 위아래로 끌어 식을 곳을 정해요', mt: 7 }; }
    function clearAll() { shelf = []; made = {}; }
    function depth() { return cl((S.y - GY) / (BOT - GY), 0, 1); }
    function grain(d) { var u = cl((d - .14) / .62, 0, 1); u = u * u * (3 - 2 * u); return lerp(.026, .15, u); }
    function zone(d) { return d < .09 ? 'lava' : d < .3 ? 'near' : d < .66 ? 'mid' : 'deep'; }
    function dur(d) { return lerp(2.4, 8.4, d); }
    function zname(z) { return z === 'lava' ? '지표로 나온 용암' : z === 'near' ? '지표 부근' : z === 'mid' ? '중간 깊이' : '지하 깊은 곳'; }
    function step(dt) {
      clock += dt; if (S.mt > 0) S.mt -= dt;
      if (S.run && !S.fin) {
        S.prog = Math.min(1, S.prog + dt / dur(depth()));
        if (S.prog >= 1) {
          S.fin = true; var d = depth(), z = zone(d), g = grain(d), sz = d < .3 ? '작음' : d < .66 ? '중간' : '큼';
          var name = z === 'mid' ? '' : d < .3 ? NAME[S.kind].s : NAME[S.kind].b;
          var it = { kind: S.kind, d: g, pores: z === 'lava' && S.kind === 'dark', z: z, sz: sz, name: name };
          var same = -1; shelf.forEach(function (o, i) { if (o.kind === it.kind && o.sz === it.sz && o.z === it.z) same = i; });
          if (same >= 0) shelf.splice(same, 1); shelf.push(it); if (shelf.length > 4) shelf.shift();
          if (name) made[name] = 1;
          logs.push('마그마 ' + (S.kind === 'dark' ? '㉠' : '㉡') + ' · <b>' + zname(z) + '</b> → ' + NAME[S.kind].tone + ', 결정 <b>' + sz + '</b>' + (name ? ' · <b style="color:#ffd60a">' + name + '</b>' : ''));
          S.msg = z === 'mid' ? '결정이 중간 크기예요. 더 얕게, 더 깊게도 해 봐요' : '돋보기 속 알갱이를 살펴보고 깊이를 바꿔 봐요'; S.mt = 5;
        }
      }
    }
    function restart() { S.run = false; S.fin = false; S.prog = 0; }
    function down(x, y) {
      for (var i = 0; i < 2; i++) if (inB(TABS[i], x, y)) { if (S.kind !== TABS[i].k) { S.kind = TABS[i].k; restart(); } return false; }
      if (inB(GO, x, y)) { if (S.run && !S.fin) return false; if (S.fin) { restart(); S.msg = '새 마그마를 준비했어요. 식을 곳을 정해요'; S.mt = 3; return false; } S.run = true; S.msg = '식는 중… (아주 긴 시간을 빨리 감기)'; S.mt = 9; return false; }
      if (Math.abs(x - MX) < 120 && y > GY - 80 && y < BOT + 40) { if (S.run && !S.fin) { S.msg = '다 식을 때까지 기다려요'; S.mt = 2.5; return false; } restart(); S.drag = { dy: Math.abs(y - S.y) < 70 ? S.y - y : 0 }; move(x, y); return true; }
      return false;
    }
    function move(x, y) { if (!S.drag) return; S.y = cl(y + S.drag.dy, GY, BOT); }
    function up() { S.drag = null; }
    function typeOf(kind, g) { return g < .045 ? (kind === 'dark' ? 'basalt' : 'rhyolite') : (kind === 'dark' ? 'gabbro' : 'granite'); }
    function scene(c) {
      CRA.sky(c, 20, 84, 696, GY - 84, clock); CRA.cloud(c, 110 + (clock * 4) % 30, 138, .36, 3); CRA.cloud(c, 590 + (clock * 3) % 30, 122, .42, 5);
      CR3.crust(c, 20, GY, 696, 720 - GY);
      var hg = c.createLinearGradient(0, GY, 0, 720); hg.addColorStop(0, 'rgba(0,0,0,0)'); hg.addColorStop(.6, 'rgba(60,8,4,.18)'); hg.addColorStop(1, 'rgba(255,90,20,.35)'); c.fillStyle = hg; c.fillRect(20, GY, 696, 720 - GY);
      var z = zone(depth()), erupt = z === 'lava' && S.run && S.prog < .6;
      CR3.grass(c, 20, GY, 696, 4);
      CR3.mound(c, MX, GY - 140, 420, 144, clock, erupt);
      /* 마그마가 올라오는 통로 · 깊은 곳의 마그마 */
      c.save(); c.beginPath(); c.moveTo(MX - 7, GY - 112); c.bezierCurveTo(MX - 22, 330, MX + 6, 500, MX - 16, 700); c.lineTo(MX + 34, 700); c.bezierCurveTo(MX + 26, 520, MX + 4, 340, MX + 7, GY - 112); c.closePath(); c.clip(); c.drawImage(CR3.magmaTex(), MX - 190, 100, 400, 640); c.fillStyle = 'rgba(60,10,4,.35)'; c.fillRect(MX - 40, 100, 90, 620); c.restore();
      c.save(); c.beginPath(); c.rect(20, 600, 696, 120); c.clip(); CR3.magma(c, MX + 20, 738, 270, 46, clock, { seed: 6 }); c.restore();
      var lab = function (s, y) { pill(c, s, 632, y, '#ffe9cf', 20); };
      txt(c, '지표', 700, GY - 14, '#0d2742', 23, 'right', 900); lab('지표 부근', GY + 46); lab('지하 깊은 곳', 600);
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.setLineDash([10, 10]); c.lineWidth = 2.5; c.beginPath(); c.moveTo(632, GY + 70); c.lineTo(632, 552); c.stroke(); c.setLineDash([]);
      c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.moveTo(624, 548); c.lineTo(640, 548); c.lineTo(632, 564); c.fill();
      txt(c, '깊이는 과장했어요', 36, 706, '#ffe6dc', 17, 'left', 800);
    }
    function lavaPath(c) { c.beginPath(); c.moveTo(MX + 8, GY - 116); c.bezierCurveTo(MX + 46, GY - 76, MX + 70, GY - 30, MX + 130, GY - 12); c.quadraticCurveTo(MX + 180, GY - 30, MX + 240, GY - 18); c.quadraticCurveTo(MX + 300, GY - 24, MX + 318, GY + 4); c.quadraticCurveTo(MX + 200, GY + 18, MX + 108, GY + 6); c.bezierCurveTo(MX + 60, GY - 30, MX + 30, GY - 74, MX - 6, GY - 114); c.closePath(); }
    function magma(c) {
      var d = depth(), z = zone(d), hot = S.run ? 1 - S.prog : 1, y = S.y, g = grain(d), type = typeOf(S.kind, g), crystal = S.run ? cl((S.prog - .2) / .75, 0, 1) : 0;
      if (z === 'lava') {
        c.save(); lavaPath(c); c.clip(); c.drawImage(CR3.magmaTex(), MX - 40 + (clock * 10) % 40 - 40, GY - 150, 460, 190); c.fillStyle = 'rgba(30,12,8,' + ((1 - hot) * .65) + ')'; c.fillRect(MX - 20, GY - 140, 360, 170);
        if (crystal > 0) { c.globalAlpha = crystal; c.drawImage(CR3.flat(type, S.kind === 'dark', 10, 360, 180, 2.6, g), MX - 20, GY - 140, 360, 170); c.globalAlpha = 1; }
        c.restore(); c.strokeStyle = 'rgba(255,170,80,' + (.3 + .5 * hot) + ')'; c.lineWidth = 2.5; lavaPath(c); c.stroke();
        if (S.run && hot > .3) for (var k = 0; k < 5; k++) { var ph = (clock * .45 + k / 5) % 1, sx = MX + 120 + k * 44, sy = GY - 34 - ph * 50, rd = 8 + ph * 18, sg = c.createRadialGradient(sx, sy, 1, sx, sy, rd); sg.addColorStop(0, 'rgba(240,244,250,' + (.55 * (1 - ph) * hot) + ')'); sg.addColorStop(1, 'rgba(240,244,250,0)'); c.fillStyle = sg; c.beginPath(); c.arc(sx, sy, rd, 0, TAU); c.fill(); }
        if (!S.run) handle(c, MX, GY);
      } else {
        CR3.magma(c, MX, y, 108, 56, clock, { hot: hot, seed: 2 });
        if (crystal > 0) { c.save(); CR3.blob(c, MX, y, 108, 56, clock * hot, 2); c.clip(); c.globalAlpha = crystal; c.drawImage(CR3.flat(type, false, 10, 300, 160, 2.0, g), MX - 120, y - 64, 240, 128); c.globalAlpha = 1; var sh = c.createRadialGradient(MX - 30, y - 24, 6, MX, y, 118); sh.addColorStop(0, 'rgba(255,255,255,.14)'); sh.addColorStop(1, 'rgba(0,0,0,.5)'); c.fillStyle = sh; c.fillRect(MX - 130, y - 70, 260, 140); c.restore(); }
        else handle(c, MX, y);
      }
      if (!S.run) pill(c, '↕ 마그마를 끌어요', MX + 210, cl(y, 330, 540), '#fff', 20);
    }
    function handle(c, x, y) { dot(c, x, y, 24, 'rgba(255,255,255,.95)'); txt(c, '↕', x, y + 9, '#7a2410', 26, 'center', 900); }
    function draw(c) {
      c.clearRect(0, 0, W, H); c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
      TABS.forEach(function (b) { btn(c, b, (S.kind === b.k ? '● ' : '○ ') + b.n, S.kind === b.k, b.k === 'dark' ? '#3d4a3a' : '#8a6a58', 20); });
      c.save(); rr(c, 20, 84, 696, 636, 18); c.clip(); scene(c); magma(c); c.restore();
      btn(c, GO, S.fin ? '다시 해 보기' : S.run ? '식는 중…' : '식히기', !S.run || S.fin, '#0a84ff', 28);
      var cx = 928, cy = 240, d = depth(), g = grain(d), type = typeOf(S.kind, g), por = zone(d) === 'lava' && S.kind === 'dark';
      c.fillStyle = '#16202c'; rr(c, 732, 12, 376, 474, 18); c.fill();
      txt(c, '식은 암석을 돋보기로', cx, 52, '#dfe8f2', 23, 'center', 800);
      if (S.fin) CR3.lens(c, cx, cy, 148, type, { pores: por, seed: 9, cs: g });
      else { c.fillStyle = '#0d1520'; c.beginPath(); c.arc(cx, cy, 148, 0, TAU); c.fill(); txt(c, '?', cx, cy + 36, '#5d6b7a', 104, 'center', 900); }
      ring(c, cx, cy, 150);
      if (S.run && !S.fin) {
        var frac = dur(d) / dur(1); txt(c, '식는 데 걸리는 시간', cx, 424, '#cfd8e3', 20, 'center', 800);
        c.fillStyle = '#2c3644'; rr(c, 760, 438, 320, 20, 10); c.fill(); c.fillStyle = '#ffd60a'; rr(c, 760, 438, Math.max(20, 320 * frac * S.prog), 20, 10); c.fill();
        txt(c, '짧음', 760, 478, '#aeb8c6', 17, 'left', 700); txt(c, '아주 긺', 1080, 478, '#aeb8c6', 17, 'right', 700);
      } else if (S.fin) {
        var last = shelf[shelf.length - 1];
        fit(c, NAME[S.kind].tone + ' · 결정 ' + last.sz, cx, 430, 350, '#fff', 28, 'center', 900);
        fit(c, (d < .3 ? '빨리 식었어요' : d < .66 ? '빠르기가 중간' : '아주 천천히 식었어요'), cx, 470, 350, '#ffd60a', 24, 'center', 800);
      } else { txt(c, '[식히기]를 누르면', cx, 430, '#8593a3', 22, 'center', 700); txt(c, '결정이 보여요', cx, 468, '#8593a3', 22, 'center', 700); }
      for (var j = 0; j < 4; j++) {
        var bx = 732 + (j % 2) * 192, by = 496 + Math.floor(j / 2) * 128; c.fillStyle = '#1a2533'; rr(c, bx, by, 184, 122, 14); c.fill();
        var it = shelf[j];
        if (it) { rock(c, bx + 92, by + 42, 48, typeOf(it.kind, it.d), { pores: it.pores, seed: 9, cs: it.d }); fit(c, it.name || '중간 크기', bx + 92, by + 94, 172, '#ffd60a', 22, 'center', 900); fit(c, zname(it.z), bx + 92, by + 116, 172, '#cfd8e3', 15, 'center', 700); }
        else txt(c, '표본 ' + (j + 1), bx + 92, by + 70, '#5d6b7a', 20, 'center', 700);
      }
      if (S.mt > 0) pill(c, S.msg, 368, 118, '#ffe27a', 19);
    }
    reset();
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); clearAll(); }, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: Object.keys(made).length }; }, _: function () { return S; } };
  }

  /* ================= 3) 화성암 분류 ================= */
  var ROCKS = {
    basalt: { n: '현무암', col: 0, size: 0, pores: true, place: '지표 부근에서 빨리 식음' },
    gabbro: { n: '반려암', col: 0, size: 1, place: '지하 깊은 곳에서 천천히 식음' },
    rhyolite: { n: '유문암', col: 1, size: 0, place: '지표 부근에서 빨리 식음' },
    granite: { n: '화강암', col: 1, size: 1, place: '지하 깊은 곳에서 천천히 식음' }
  };
  function createClass() {
    var W = 1120, H = 760, LET = ['A', 'B', 'C', 'D'], ORDER = ['granite', 'basalt', 'gabbro', 'rhyolite'];
    var LHOME = [1016, 130], R = 84;
    var CELL = []; for (var r = 0; r < 2; r++) for (var q = 0; q < 2; q++) CELL.push({ x: 226 + q * 444, y: 354 + r * 198, w: 432, h: 190, col: q, size: r });
    var S, logs = [], clock = 0;
    function hx(i) { return 118 + i * 228; }
    function reset() { S = { it: ORDER.map(function (k, i) { return { k: k, i: i, x: hx(i), y: 128, cell: -1, back: false, seed: 9 + i * 4 }; }), lx: LHOME[0], ly: LHOME[1], lback: false, drag: null, msg: '돋보기를 암석 위로 끌어 알갱이를 살펴본 뒤, 암석을 표에 놓아요', mt: 8 }; }
    function target(s) { if (s.cell < 0) return [hx(s.i), 128]; var b = CELL[s.cell]; return [b.x + b.w / 2, b.y + 78]; }
    function step(dt) {
      clock += dt; if (S.mt > 0) S.mt -= dt;
      S.it.forEach(function (s) { if (!s.back) return; var t = target(s); s.x += (t[0] - s.x) * Math.min(1, dt * 10); s.y += (t[1] - s.y) * Math.min(1, dt * 10); if (Math.hypot(t[0] - s.x, t[1] - s.y) < 2) { s.x = t[0]; s.y = t[1]; s.back = false; } });
      if (S.lback) { S.lx += (LHOME[0] - S.lx) * Math.min(1, dt * 8); S.ly += (LHOME[1] - S.ly) * Math.min(1, dt * 8); if (Math.hypot(LHOME[0] - S.lx, LHOME[1] - S.ly) < 2) S.lback = false; }
    }
    function down(x, y) {
      if (Math.hypot(x - S.lx, y - S.ly) < 80) { S.drag = { lens: true, dx: S.lx - x, dy: S.ly - y }; S.lback = false; return true; }
      for (var i = 0; i < S.it.length; i++) { var s = S.it[i]; if (s.cell < 0 && Math.hypot(x - s.x, (y - s.y) * 1.3) < R + 8) { S.drag = { s: s, dx: s.x - x, dy: s.y - y }; s.back = false; return true; } }
      return false;
    }
    function move(x, y) { var g = S.drag; if (!g) return; if (g.lens) { S.lx = cl(x + g.dx, 40, W - 40); S.ly = cl(y + g.dy, 40, H - 40); } else { g.s.x = cl(x + g.dx, R, W - R); g.s.y = cl(y + g.dy, 60, H - 60); } }
    function up() {
      var g = S.drag; if (!g) return; S.drag = null;
      if (g.lens) { if (!over()) S.lback = true; return; }
      var s = g.s, hit = -1; CELL.forEach(function (b, i) { if (inB(b, s.x, s.y)) hit = i; });
      if (hit >= 0) {
        var b = CELL[hit], m = ROCKS[s.k];
        if (b.col === m.col && b.size === m.size) { s.cell = hit; logs.push('<b>' + LET[s.i] + '</b> · ' + (m.col ? '밝은색' : '어두운색') + ', 결정 ' + (m.size ? '큼' : '작음') + ' → <b style="color:#ffd60a">' + m.n + '</b>'); S.msg = m.n + ' · ' + m.place; S.mt = 5; }
        else { S.msg = b.col !== m.col ? '암석의 색이 어두운지 밝은지 다시 봐요' : '돋보기로 알갱이 크기를 다시 살펴봐요'; S.mt = 4; }
      }
      s.back = true;
    }
    function over() { for (var i = 0; i < S.it.length; i++) { var s = S.it[i]; if (Math.hypot(S.lx - s.x, (S.ly - s.y) * 1.25) < R + 4) return s; } return null; }
    function tray(c, b, light) {
      c.fillStyle = 'rgba(0,0,0,.4)'; rr(c, b.x + 4, b.y + 7, b.w, b.h, 20); c.fill();
      var g = c.createLinearGradient(b.x, b.y, b.x + b.w, b.y + b.h); g.addColorStop(0, light ? '#4a4436' : '#2b3846'); g.addColorStop(1, light ? '#2e2a22' : '#1a232e'); c.fillStyle = g; rr(c, b.x, b.y, b.w, b.h, 20); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 2.5; rr(c, b.x + 6, b.y + 6, b.w - 12, b.h - 12, 15); c.stroke();
    }
    function draw(c) {
      c.clearRect(0, 0, W, H); c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
      CRA.table(c, 10, 14, 930, 236);
      var sg = c.createLinearGradient(0, 14, 0, 250); sg.addColorStop(0, 'rgba(0,0,0,.15)'); sg.addColorStop(1, 'rgba(0,0,0,.35)'); c.fillStyle = sg; c.fillRect(10, 14, 930, 236);
      txt(c, '어두운색', CELL[0].x + CELL[0].w / 2, 338, '#9fb6cc', 29, 'center', 900); txt(c, '밝은색', CELL[1].x + CELL[1].w / 2, 338, '#fff3b0', 29, 'center', 900);
      txt(c, '결정이 작다', 110, 450, '#fff', 26, 'center', 900); txt(c, '결정이 크다', 110, 648, '#fff', 26, 'center', 900);
      CELL.forEach(function (b) { tray(c, b, b.col); });
      var list = S.it.slice().sort(function (a, b) { return (S.drag && S.drag.s === a) ? 1 : (S.drag && S.drag.s === b) ? -1 : 0; });
      list.forEach(function (s) {
        var m = ROCKS[s.k], placed = s.cell >= 0 && !s.back;
        rock(c, s.x, s.y, R, s.k, { pores: m.pores, seed: s.seed, shadow: !(S.drag && S.drag.s === s) });
        dot(c, s.x - R * .9, s.y - R * .56, 22, '#fff'); txt(c, LET[s.i], s.x - R * .9, s.y - R * .56 + 9, '#10202f', 25, 'center', 900);
        if (placed) pill(c, m.n, s.x, s.y + 92, '#ffd60a', 27);
      });
      var o = over();
      if (!o) { c.fillStyle = 'rgba(180,215,255,.16)'; c.beginPath(); c.arc(S.lx, S.ly, 72, 0, TAU); c.fill(); }
      else { var mm = ROCKS[o.k]; CR3.lens(c, S.lx, S.ly, 72, o.k, { pores: mm.pores, seed: o.seed }); }
      ring(c, S.lx, S.ly, 72, true);
      if (o) pill(c, LET[o.i] + ' 크게 보기', S.lx > 900 ? S.lx - 60 : S.lx, Math.min(H - 16, S.ly + 118), '#fff', 20);
      else if (!S.drag) txt(c, '돋보기', 1024, 262, '#dfe8f2', 23, 'center', 800);
      var left = S.it.filter(function (s) { return s.cell < 0; }).length;
      if (!left) pill(c, '모두 나눴어요!', 1010, 276, '#7cf29a', 20);
      if (S.mt > 0) pill(c, S.msg, 470, 288, '#ffe27a', 19);
    }
    reset();
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: S.it.filter(function (s) { return s.cell >= 0; }).length }; }, _: function () { return S; } };
  }

  window.CR3 = { createCool: createCool, createDeep: createDeep, createClass: createClass, rock: rock, lens: lensView, ring: ring, growth: makeGrowth, hs: hs, rr: rr, flat: flatImg, magma: magma, magmaTex: magmaTex, blob: blobPath, crust: crust, grass: grass, mound: mound };
})();
