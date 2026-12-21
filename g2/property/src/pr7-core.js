/* 물질의 특성 7차시 「끓는점·녹는점 차를 이용한 혼합물의 분리」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   PR7.createStill   : 지도서 해 보기 「끓는점 차를 이용한 혼합물 분리 알아보기」 — 선반의 플라스크(물 25 mL + 에탄올 25 mL · 에탄올 50 mL · 물 50 mL)를
                       끌어 가열 장치에 올리고, 끓임쪽을 넣은 뒤 불 세기 손잡이를 끌어 가열. 가지 부근 온도 센서의 온도–시간 그래프,
                       찬물 속 시험관에 모이는 액체, 빈 시험관을 끌어 찬물 비커에 넣으면 바꿔 받음, 돋보기 원은 가지를 지나는 기체 입자.
   PR7.createLiquate : 녹는점 차를 이용한 분리 — 「얼음 + 초 부스러기(냉동실에서 꺼냄)」·「주석 + 철 조각」 봉지를 끌어 기울어진 금속판에 붓고
                       가열 장치 온도 손잡이를 끌어 판의 온도를 바꿈. 녹는점보다 높아진 물질만 녹아 흘러 컵으로 모임, 컵은 끌어 바꿈.
   과학 약속
   - 물과 에탄올 혼합물(1기압): 끓기 시작하는 온도와 끓어 나오는 기체의 성분은 실제 기체–액체 평형 자료(몰분율, 대략값)로 계산.
     물 25 mL + 에탄올 25 mL는 약 83 °C에서 끓어 나오기 시작하고, 에탄올이 줄수록 온도가 조금씩 오르다가 100 °C에 가까워짐.
     순물질(물·에탄올)처럼 또렷한 두 개의 평평한 구간이 생기지 않음(지도서 유의점). 먼저 모은 액체에도 물이 섞여 나옴 → 한 번으로 완전히 나뉘지 않음.
     온도 센서는 가지 부근(끓어 나온 기체의 온도). 끓어 나온 기체가 가지에 닿기 전에는 센서가 실온 쪽.
   - 입자 수 보존: 혼합물은 ▲ 에탄올 20 · ○ 물 64 (입자 하나 ≈ 0.021 mol, 꾸며 그림). 끓어 나간 만큼 한 개씩 시험관으로 옮겨 세어,
     플라스크 + 시험관들의 합이 늘 같음. 에탄올 50 mL = ▲ 40, 물 50 mL = ○ 128.
   - 녹는점: 얼음 0 °C, 초(파라핀) 약 50~60 °C(여러 물질이 섞여 범위), 주석 232 °C, 철 1538 °C. 녹는 동안은 받은 열이 상태 변화에 쓰여
     판 위 혼합물의 온도가 그 녹는점 근처에 머묾. 가열 장치 손잡이는 20~300 °C(철은 녹지 않음). 녹은 액체만 기울어진 판을 따라 흐름.
   - 결과(끓기 시작 온도·그래프·모인 액체·입자 수·녹아 흐름)는 조작한 뒤에만 나온다. 색만으로 구분하지 않고 모양(● ▲ ■ ○ ◆)과 이름을 함께 쓴다.
   - 「증류」라는 용어는 쓰지 않는다(지도서 유의점). 에탄올은 불이 붙기 쉬워 불꽃 대신 전기 가열 장치로 한다(안전).
   - 이 차시에서 다루지 않음: 「증류」·「분별 증류」 용어, 증기 압력, 공비, 분리 실험 설계(8차시), 어는점 차 분리.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function fit(c, s, x, y, maxW, col, px, al, wt) { var p = px || 20; c.font = (wt || 700) + ' ' + p + 'px Pretendard Variable, system-ui'; while (p > 11 && c.measureText(s).width > maxW) { p -= 1; c.font = (wt || 700) + ' ' + p + 'px Pretendard Variable, system-ui'; } txt(c, s, x, y, col, p, al, wt); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 20; c.fillStyle = bg || 'rgba(12,14,20,.88)'; rr(c, x - w / 2, y - px * 1.05, w, px * 1.5, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); return w; }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function hash(i) { var s = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); }
  function in_(x, y, b) { return x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h; }

  /* ---------- 물–에탄올 기체–액체 평형 (1기압, x = 액체 속 에탄올 몰분율, 대략값) ---------- */
  var VX = [0, .019, .0721, .0966, .1238, .1661, .2337, .2608, .3273, .3965, .5079, .5732, .6763, .7472, .8943, 1];
  var VT = [100, 95.5, 89.0, 86.7, 85.3, 84.1, 82.7, 82.3, 81.5, 80.7, 79.8, 79.3, 78.74, 78.41, 78.15, 78.3];
  var VY = [0, .17, .3891, .4375, .4704, .5089, .5445, .5580, .5826, .6122, .6564, .6841, .7385, .7815, .8943, 1];
  function vip(A, x) { x = cl(x, 0, 1); for (var i = 0; i < VX.length - 1; i++) if (x <= VX[i + 1]) { var f = (x - VX[i]) / (VX[i + 1] - VX[i]); return A[i] + (A[i + 1] - A[i]) * f; } return A[A.length - 1]; }
  function tb(x) { return vip(VT, x); }      /* 끓기 시작하는 온도(°C) */
  function yv(x) { return vip(VY, x); }      /* 끓어 나오는 기체 속 에탄올 몰분율 */
  var ME = 58.4, MW = 18.07;                /* 1 mol 의 부피(mL): 에탄올·물 */
  /* 물 25 mL + 에탄올 25 mL 를 같은 빠르기로 끓여 낼 때 가지 쪽 온도 곡선 (개념 장면용): [[끓어 나온 부피 mL, 온도], ...] */
  function mixCurve() { var E = 25 * .789 / 46.07, Wm = 25 / 18.02, v = 0, out = []; while (E * ME + Wm * MW > 4) { var x = E / (E + Wm), y = yv(x); out.push([v, tb(x), y]); var dn = .004; E = Math.max(0, E - y * dn); Wm -= (1 - y) * dn; v += y * dn * ME + (1 - y) * dn * MW; } return out; }

  /* ---------- 그림 도구 (6차시와 같은 화풍) ---------- */
  function bench(c, W, H, y) {
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#142032'); g.addColorStop(1, '#0c1420'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = '#2a2f38'; c.fillRect(0, y, W, H - y); c.fillStyle = '#3a414d'; c.fillRect(0, y, W, 6);
  }
  function beakerGlass(c, x, y, w, h) {
    c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 4; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(x - w / 2 - 10, y - h - 6); c.lineTo(x - w / 2, y - h + 6); c.lineTo(x - w / 2, y - 8); c.quadraticCurveTo(x - w / 2, y, x - w / 2 + 8, y); c.lineTo(x + w / 2 - 8, y); c.quadraticCurveTo(x + w / 2, y, x + w / 2, y - 8); c.lineTo(x + w / 2, y - h); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - w / 2 + 12, y - h + 20); c.lineTo(x - w / 2 + 12, y - 24); c.stroke();
  }
  function bubble(c, x, y, r, a) { c.strokeStyle = 'rgba(235,248,255,' + (a == null ? .85 : a) + ')'; c.lineWidth = 1.6; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); }
  function hotplate(c, x, y, w, p) {
    c.fillStyle = '#3b414c'; rr(c, x - w / 2, y, w, 42, 8); c.fill(); c.fillStyle = '#20252d'; rr(c, x - w / 2 + 8, y - 8, w - 16, 12, 5); c.fill();
    c.fillStyle = 'rgba(255,' + Math.round(110 - 60 * p) + ',40,' + (.15 + .75 * p) + ')'; rr(c, x - w / 2 + 14, y - 5, w - 28, 5, 3); c.fill();
    c.fillStyle = p > .02 ? '#ff6b3d' : '#555'; c.beginPath(); c.arc(x + w / 2 - 18, y + 22, 6, 0, TAU); c.fill();
  }
  function ice(c, x, y, s) { c.fillStyle = 'rgba(235,248,255,.85)'; rr(c, x, y, s, s * .85, 4); c.fill(); c.strokeStyle = 'rgba(160,210,255,.9)'; c.lineWidth = 1.5; c.stroke(); }
  /* 입자 한 개: 종류마다 모양이 다름 — 색만으로 구분하지 않음
     0 물 ○ · 1 에탄올 ▲ · 2 초(파라핀) ■ · 3 주석 ◆ · 4 철 ▲(진한 회색, 각진 결정) */
  var KIND = [{ s: 0, col: '#7cc4ff' }, { s: 2, col: '#8ff0b8' }, { s: 3, col: '#ffe8a0' }, { s: 1, col: '#d6dde6' }, { s: 2, col: '#a39a92' }];
  function pk(c, k, x, y, r) {
    var K = KIND[k], g = c.createRadialGradient(x - r * .35, y - r * .4, r * .15, x, y, r * 1.1); g.addColorStop(0, '#fff'); g.addColorStop(.45, K.col); g.addColorStop(1, 'rgba(0,0,0,.3)'); c.fillStyle = g; c.beginPath();
    if (K.s === 0) c.arc(x, y, r, 0, TAU);
    else if (K.s === 1) { c.moveTo(x, y - r * 1.25); c.lineTo(x + r * 1.15, y); c.lineTo(x, y + r * 1.25); c.lineTo(x - r * 1.15, y); c.closePath(); }
    else if (K.s === 2) { c.moveTo(x, y - r * 1.2); c.lineTo(x + r * 1.15, y + r * .85); c.lineTo(x - r * 1.15, y + r * .85); c.closePath(); }
    else c.rect(x - r * .92, y - r * .92, r * 1.84, r * 1.84);
    c.fill(); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1; c.stroke();
  }
  function relax(P, r, x0, y0, x1, y1) { for (var it = 0; it < 3; it++) for (var i = 0; i < P.length; i++) { for (var j = i + 1; j < P.length; j++) { var dx = P[j][0] - P[i][0], dy = P[j][1] - P[i][1], d = Math.hypot(dx, dy); if (d < 2 * r && d > .01) { var k = (2 * r - d) / 2 / d; P[i][0] -= dx * k; P[i][1] -= dy * k; P[j][0] += dx * k; P[j][1] += dy * k; } }
    P[i][0] = cl(P[i][0], x0 + r, x1 - r); P[i][1] = cl(P[i][1], y0 + r, y1 - r); } }
  /* 상자 안 입자 모형: kinds = [[종류, 개수], ...], mode 0 고체(제자리 떨림) 1 액체 2 기체 */
  function cloud(c, x, y, w, h, kinds, mode, t, seed, r) {
    r = r || 8; var P = [], K = [], cols = Math.max(2, Math.floor(w / (2.25 * r)));
    kinds.forEach(function (q) { for (var i = 0; i < q[1]; i++) K.push(q[0]); });
    var order = K.map(function (k, i) { return [hash(i * 7 + seed), k]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (q) { return q[1]; });
    order.forEach(function (k, i) {
      var px, py;
      if (mode === 0) { var cx = i % cols, cy = Math.floor(i / cols); px = x + r + 2 + cx * 2.2 * r + (cy % 2) * r * .4 + Math.sin(t * 9 + i) * 1.2; py = y + h - r - 2 - cy * 2.05 * r + Math.cos(t * 8 + i) * 1.2; }
      else if (mode === 1) { px = x + r + hash(i * 3 + seed) * (w - 2 * r) + Math.sin(t * (1 + hash(i)) + i) * 9; py = y + r + hash(i * 5 + seed + 1) * (h - 2 * r) + Math.cos(t * 1.2 + i * 2) * 6; }
      else { px = x + r + ((hash(i * 3 + seed) * (w - 2 * r)) + t * 50 * (.5 + hash(i * 2))) % (w - 2 * r); py = y + r + ((hash(i * 5 + seed) * (h - 2 * r)) + t * 38 * (.5 + hash(i * 4))) % (h - 2 * r); }
      P.push([px, py]);
    });
    if (mode === 1) relax(P, r, x, y, x + w, y + h);
    P.forEach(function (p, i) { pk(c, order[i], p[0], p[1], r); });
  }
  function axes(c, G, xMax, yMin, yMax, xStep, yStep, xl, yl) {
    c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, G.x - 62, G.y - 38, G.w + 80, G.h + 84, 14); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1;
    for (var v = yMin; v <= yMax + 1e-6; v += yStep) { var yy = G.y + G.h - (v - yMin) / (yMax - yMin) * G.h; c.beginPath(); c.moveTo(G.x, yy); c.lineTo(G.x + G.w, yy); c.stroke(); txt(c, String(Math.round(v)), G.x - 8, yy + 6, '#c7d2e0', 16, 'right', 600); }
    for (var u = 0; u <= xMax + 1e-6; u += xStep) { var xx = G.x + u / xMax * G.w; c.beginPath(); c.moveTo(xx, G.y); c.lineTo(xx, G.y + G.h); c.stroke(); txt(c, String(Math.round(u)), xx, G.y + G.h + 22, '#c7d2e0', 16, 'center', 600); }
    c.strokeStyle = 'rgba(230,238,246,.85)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(G.x, G.y); c.lineTo(G.x, G.y + G.h); c.lineTo(G.x + G.w, G.y + G.h); c.stroke();
    txt(c, yl, G.x - 54, G.y - 14, '#e8eef6', 17, 'left', 800); txt(c, xl, G.x + G.w, G.y + G.h + 50, '#e8eef6', 17, 'right', 800);
  }
  /* 그래프 점 모양: 0 ● · 1 ▲ · 2 ■ */
  function mark(c, k, x, y, s, col) {
    c.fillStyle = col; c.strokeStyle = '#0b1220'; c.lineWidth = 1.5; c.beginPath();
    if (k === 0) c.arc(x, y, s, 0, TAU);
    else if (k === 1) { c.moveTo(x, y - s * 1.2); c.lineTo(x + s * 1.1, y + s * .8); c.lineTo(x - s * 1.1, y + s * .8); c.closePath(); }
    else c.rect(x - s * .9, y - s * .9, s * 1.8, s * 1.8);
    c.fill(); c.stroke();
  }
  var DASH = [[], [14, 8], [4, 6]];
  function trace(c, G, pts, xMax, yMin, yMax, k, col, every) {
    if (pts.length < 2) return; var X = function (t) { return G.x + t / xMax * G.w; }, Y = function (v) { return G.y + G.h - (cl(v, yMin, yMax) - yMin) / (yMax - yMin) * G.h; };
    c.save(); c.beginPath(); c.rect(G.x - 2, G.y - 8, G.w + 10, G.h + 10); c.clip();
    c.strokeStyle = col; c.lineWidth = 3.5; c.lineJoin = 'round'; c.setLineDash(DASH[k]); c.beginPath();
    for (var i = 0; i < pts.length; i++) { var px = X(pts[i][0]), py = Y(pts[i][1]); i ? c.lineTo(px, py) : c.moveTo(px, py); }
    c.stroke(); c.setLineDash([]);
    var nx = 0; for (var j = 0; j < pts.length; j++) { if (pts[j][0] >= nx) { mark(c, k, X(pts[j][0]), Y(pts[j][1]), 6, col); nx += every; } }
    c.restore();
  }
  function lens(c, x, y, R, fn) { c.save(); c.beginPath(); c.arc(x, y, R, 0, TAU); c.fillStyle = '#0a1018'; c.fill(); c.clip(); fn(); c.restore(); c.strokeStyle = '#c9a86a'; c.lineWidth = 7; c.beginPath(); c.arc(x, y, R, 0, TAU); c.stroke(); }
  /* 가지 달린 삼각 플라스크 (밑 가운데 x, 밑 y) — 몸통 경로 */
  function flaskPath(c, x, by, s) { s = s || 1; var bw = 86 * s, nw = 22 * s, nh = 175 * s, top = by - 300 * s; c.beginPath(); c.moveTo(x - nw, top); c.lineTo(x - nw, by - nh); c.lineTo(x - bw, by - 14 * s); c.quadraticCurveTo(x - bw, by, x - bw + 14 * s, by); c.lineTo(x + bw - 14 * s, by); c.quadraticCurveTo(x + bw, by, x + bw, by - 14 * s); c.lineTo(x + nw, by - nh); c.lineTo(x + nw, top); }
  /* 플라스크 그리기: lv 액체 높이(px), col 액체 색, armTo [x,y] 가지 끝 */
  function flask(c, x, by, lv, col, s) {
    s = s || 1; c.save(); flaskPath(c, x, by, s); c.closePath(); c.clip(); if (lv > 0) { c.fillStyle = col; c.fillRect(x - 100 * s, by - lv, 200 * s, lv); c.fillStyle = 'rgba(230,245,255,.55)'; c.fillRect(x - 100 * s, by - lv, 200 * s, 2); } c.restore();
    c.strokeStyle = 'rgba(225,240,255,.92)'; c.lineWidth = 4; c.lineJoin = 'round'; flaskPath(c, x, by, s); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 60 * s, by - 26 * s); c.lineTo(x - 18 * s, by - 150 * s); c.stroke();
  }
  /* 가지 (목 오른쪽에서 오른쪽 아래로) */
  /* 고무관: 가지 끝 → 찬물 속 시험관 입구. 기체 입자는 관 가운데 선(hosePt)으로만 움직임 (관 밖으로 나가지 않게, 2026-12-21) */
  function hosePt(arm, tx, ttop, s, w) { s = s || 1; var p0x = arm[0], p0y = arm[1], p1x = arm[0] + 60 * s, p1y = arm[1] + 10 * s, p2x = tx - 10 * s, p2y = ttop - 110 * s, p3x = tx, p3y = ttop + 6 * s, v = 1 - w;
    return [v * v * v * p0x + 3 * v * v * w * p1x + 3 * v * w * w * p2x + w * w * w * p3x, v * v * v * p0y + 3 * v * v * w * p1y + 3 * v * w * w * p2y + w * w * w * p3y]; }
  function hose(c, arm, tx, ttop, s, wd) { s = s || 1; wd = wd || 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(arm[0], arm[1]); c.bezierCurveTo(arm[0] + 60 * s, arm[1] + 10 * s, tx - 10 * s, ttop - 110 * s, tx, ttop + 6 * s);
    c.strokeStyle = '#7a4a3a'; c.lineWidth = wd; c.stroke(); c.strokeStyle = 'rgba(22,30,42,.88)'; c.lineWidth = wd * .62; c.stroke(); }
  function sideArm(c, x, by, s, L) { s = s || 1; L = L || 110; var y0 = by - 258 * s; c.strokeStyle = 'rgba(225,240,255,.92)'; c.lineWidth = 4; c.beginPath(); c.moveTo(x + 22 * s, y0 - 8 * s); c.lineTo(x + 22 * s + L * s, y0 + 28 * s - 8 * s); c.moveTo(x + 22 * s, y0 + 8 * s); c.lineTo(x + 22 * s + L * s, y0 + 28 * s + 8 * s); c.stroke(); return [x + 22 * s + L * s, y0 + 28 * s]; }
  function testTube(c, x, top, h, lv, col, w) { w = w || 32; var by = top + h; c.save(); c.beginPath(); c.moveTo(x - w / 2, top); c.lineTo(x - w / 2, by - w / 2); c.arc(x, by - w / 2, w / 2, Math.PI, 0, true); c.lineTo(x + w / 2, top); c.closePath(); c.clip(); if (lv > 0) { c.fillStyle = col; c.fillRect(x - w, by - lv, 2 * w, lv); } c.restore();
    c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - w / 2, top); c.lineTo(x - w / 2, by - w / 2); c.arc(x, by - w / 2, w / 2, Math.PI, 0, true); c.lineTo(x + w / 2, top); c.stroke(); }

  /* =====================================================================
     1. 끓는점 차를 이용한 분리 — 가지 달린 삼각 플라스크 · 고무관 · 찬물 속 시험관
     ===================================================================== */
  var FL = [
    { k: 'mix', n1: '물 25 mL', n2: '+ 에탄올 25 mL', m: 0, col: '#ffd60a', E: 25 * .789 / 46.07, Wm: 25 / 18.02, NE: 20, NW: 64, liq: 'rgba(160,205,240,.5)' },
    { k: 'eth', n1: '에탄올', n2: '50 mL', m: 1, col: '#7cf29a', E: 50 * .789 / 46.07, Wm: 0, NE: 40, NW: 0, liq: 'rgba(180,240,210,.45)' },
    { k: 'wat', n1: '물', n2: '50 mL', m: 2, col: '#7cb6ff', E: 0, Wm: 50 / 18.02, NE: 0, NW: 128, liq: 'rgba(120,180,240,.5)' }
  ];
  var MARKS = ['●', '▲', '■'];
  function createStill() {
    var W = 1120, H = 760, BY = 690, HX = 200, FB = BY - 50, TX = 470, TTOP = BY - 205, TH = 185, CAPV = 20;
    var SHELF = [{ x: 345, y: 236 }, { x: 482, y: 236 }, { x: 604, y: 236 }], CHIP = { x: 100, y: 170 };
    var RACK = [0, 1, 2, 3, 4].map(function (i) { return { x: 612 + i * 38 }; }), RTOP = BY - 150, RH = 140;
    var KN = { x0: 124, x1: 340, y: 727 }, FAST = { x: 976, y: 704, w: 128, h: 44 };
    var G = { x: 822, y: 66, w: 268, h: 214 }, LX = 955, LY = 470, LR = 98;
    var S, logs = [], drag = null, runs = {};
    function newTubes() { return ['A', 'B', 'C', 'D', 'E'].map(function (id, i) { return { id: id, i: i, E: 0, Wm: 0, pE: 0, pW: 0, t0: null, t1: null, used: false }; }); }
    function reset() { S = { fl: null, chips: false, P: 0, Tl: 20, Th: 20, v: 0, boil: false, tm: 0, on: false, started: false, fast: false, tubes: newTubes(), cur: 0, clock: 0, msg: '', msgT: 0, said: {}, pts: [], ptT: 0, done: false, n: 0, mixDone: false, pureDone: {} }; S.tubes[0].used = true; drag = null; runs = {}; }
    reset();
    function F() { return S.fl ? FL[S.fl.i] : null; }
    function vol() { return S.fl ? S.fl.E * ME + S.fl.Wm * MW : 0; }
    function tubeVol(T) { return T.E * ME + T.Wm * MW; }
    function xE() { var f = S.fl; return f && f.E + f.Wm > 0 ? f.E / (f.E + f.Wm) : 0; }
    function say(k, s) { if (!S.said[k]) { S.said[k] = true; logs.push(s); } }
    function msg(s) { S.msg = s; S.msgT = 2.8; }
    function place(i) {
      if (S.fl && S.P > .02) { msg('불을 끈 뒤에 플라스크를 바꿔요.'); return; }
      var D = FL[i]; S.fl = { i: i, E: D.E, Wm: D.Wm, E0: D.E, W0: D.Wm, pE: D.NE, pW: D.NW, acE: 0, acW: 0 };
      S.hold = false; S.chips = false; S.Tl = 20; S.Th = 20; S.v = 0; S.boil = false; S.tm = 0; S.on = false; S.started = false; S.tubes = newTubes(); S.cur = 0; S.tubes[0].used = true; S.pts = []; S.ptT = 0; S.done = false; S.said = {};
      logs.push('플라스크 <b>「' + D.n1 + ' ' + D.n2 + '」</b>를 가열 장치에 올렸어요. ' + MARKS[D.m] + ' 표시로 그래프에 그려져요.');
    }
    /* 찬물 속 시험관을 꺼내 제자리(선반)에 둠 */
    function tInfo(T) { var v = tubeVol(T), a = Math.round(T.t0), b = Math.round(T.t1); return '약 <b>' + Math.round(v) + ' mL</b>' + (T.t0 != null ? ', 가지 쪽 ' + (a === b ? '약 ' + a + ' °C' : '약 ' + a + '~' + b + ' °C') + '에서 모음' : '') + ' · 입자 모형 ▲ 에탄올 <b>' + T.pE + '</b> · ○ 물 <b>' + T.pW + '</b>'; }
    function takeOut(quiet) {
      var T = S.tubes[S.cur]; if (!T || !T.used) return;
      var v = tubeVol(T); if (v < .3) { T.used = false; T.E = T.Wm = 0; T.pE = T.pW = 0; T.t0 = T.t1 = null; return; }
      logs.push('시험관 <b>' + T.id + '</b>를 꺼냈어요: ' + tInfo(T));
      if (F() && F().k === 'mix' && T.pE > 0 && T.pW > 0 && T.pE * 64 > T.pW * 20 * 1.5) say('impure', '처음 플라스크보다 에탄올의 비율이 훨씬 커졌지만 <b>물도 섞여</b> 있어요.');
      T.done = true; S.cur = -1;
    }
    function down(x, y) {
      if (in_(x, y, FAST)) { S.fast = !S.fast; return false; }
      if (Math.abs(x - (KN.x0 + (KN.x1 - KN.x0) * S.P)) < 30 && Math.abs(y - KN.y) < 30 || (y > KN.y - 22 && y < KN.y + 22 && x > KN.x0 - 10 && x < KN.x1 + 10)) { drag = { k: 'kn' }; move(x, y); return true; }
      for (var i = 0; i < 3; i++) { var P = SHELF[i]; if (!(S.fl && S.fl.i === i) && Math.abs(x - P.x) < 50 && y > P.y - 130 && y < P.y + 10) { drag = { k: 'fl', i: i, x: x, y: y }; return true; } }
      if (!S.chips && S.fl && Math.hypot(x - CHIP.x, y - CHIP.y) < 44) { drag = { k: 'chip', x: x, y: y }; return true; }
      for (var j = 0; j < 5; j++) { var T = S.tubes[j]; if (j !== S.cur && !T.done && Math.abs(x - RACK[j].x) < 20 && y > RTOP - 10 && y < BY) { drag = { k: 'tube', i: j, x: x, y: y }; return true; } }
      return false;
    }
    function move(x, y) { if (!drag) return; if (drag.k === 'kn') { S.P = cl((x - KN.x0) / (KN.x1 - KN.x0), 0, 1); if (S.P < .04) S.P = 0; if (S.P > 0 && S.fl && !S.chips) { S.P = 0; msg('먼저 끓임쪽을 넣어요. 갑자기 끓어 넘치는 것을 막아요.'); } if (S.P > 0 && !S.fl) { S.P = 0; msg('먼저 플라스크를 가열 장치에 올려요.'); } if (S.P > 0 && S.done) { S.P = 0; msg('[처음으로]를 누르거나 다른 플라스크로 바꿔요.'); } if (S.P > 0 && S.cur < 0) { S.P = 0; msg('빈 시험관을 끌어 찬물 비커에 넣어요.'); } return; } drag.x = x; drag.y = y; }
    function up() {
      if (!drag) return; var d = drag; drag = null;
      if (d.k === 'kn') { if (S.P > 0 && !S.on) { S.on = true; logs.push((S.started ? '다시 가열했어요' : '가열을 시작했어요') + ' (불 세기 ' + Math.round(S.P * 100) + ' %).'); S.started = true; } if (S.P === 0) S.on = false; return; }
      if (d.k === 'fl') { if (Math.abs(d.x - HX) < 110 && d.y > FB - 320 && d.y < BY + 20) place(d.i); return; }
      if (d.k === 'chip') { if (Math.abs(d.x - HX) < 90 && d.y > FB - 300 && d.y < FB + 10) { S.chips = true; logs.push('플라스크에 <b>끓임쪽</b>을 넣었어요.'); } return; }
      if (d.k === 'tube') { if (Math.abs(d.x - TX) < 90 && d.y > TTOP - 80 && d.y < BY) { if (S.cur >= 0) takeOut(); S.cur = d.i; S.tubes[d.i].used = true; if (S.hold) { S.hold = false; } logs.push('빈 시험관 <b>' + S.tubes[d.i].id + '</b>를 찬물 비커에 넣었어요.'); } return; }
    }
    function step(dt) {
      S.clock += dt; if (S.msgT > 0) S.msgT -= dt; if (!S.fl || S.hold) return;
      var f = S.fl, D = F(), m = dt * .25 * (S.fast ? 3 : 1);   /* m: 이번에 흐른 시간(분) */
      if (S.started && !S.done) S.tm += m;
      var x = xE(), Tb = f.E > 0 && f.Wm > 0 ? tb(x) : (f.E > 0 ? 78.3 : 100), v0 = vol();
      if (S.P > 0 && S.Tl < Tb - .01) { S.Tl = Math.min(Tb, S.Tl + 24 * S.P * m * Math.sqrt(50 / Math.max(10, v0))); S.boil = false; }
      else if (S.P > 0) { S.Tl = Tb; if (!S.boil) { S.boil = true; say('boil', '약 ' + S.tm.toFixed(1) + '분: 플라스크 속 액체가 <b>끓기 시작</b>했어요.'); } }
      else { S.boil = false; S.Tl += (20 - S.Tl) * Math.min(1, m * .12); }
      /* 끓어 나온 기체가 가지까지 올라감 */
      if (S.boil) S.v = Math.min(1, S.v + m * 4); else S.v = Math.max(0, S.v - m * 2);
      var target = S.v >= 1 ? S.Tl : 20 + (S.Th - 20) * .999;
      if (S.v >= 1) S.Th += (target - S.Th) * Math.min(1, m / .12); else S.Th += (20 - S.Th) * Math.min(1, m * .5);
      if (S.v >= 1 && S.boil && S.cur >= 0) {
        say('head', '가지 쪽 온도 센서가 약 <b>' + Math.round(S.Tl) + ' °C</b>로 올라갔어요. 끓어 나온 기체가 고무관을 지나 찬물 속 시험관에서 다시 액체가 돼요.');
        var dn = .25 * S.P * m, y = f.E > 0 && f.Wm > 0 ? yv(x) : (f.E > 0 ? 1 : 0), dE = Math.min(f.E, y * dn), dW = Math.min(f.Wm, (1 - y) * dn), T = S.tubes[S.cur];
        f.E -= dE; f.Wm -= dW; T.E += dE; T.Wm += dW; f.acE += dE; f.acW += dW;
        if (T.t0 == null) T.t0 = S.Tl; T.t0 = Math.min(T.t0, S.Tl); T.t1 = Math.max(T.t1 || 0, S.Tl);
        var uE = D.NE ? D.E / D.NE : 1, uW = D.NW ? D.Wm / D.NW : 1;
        while (D.NE && f.acE >= uE * .5 && f.pE > 0) { f.acE -= uE; f.pE--; T.pE++; }
        while (D.NW && f.acW >= uW * .5 && f.pW > 0) { f.acW -= uW; f.pW--; T.pW++; }
        if (tubeVol(T) >= CAPV) { S.hold = true; logs.push('시험관 ' + T.id + '가 가득 찼어요. 빈 시험관으로 바꾸는 동안 <b>잠시 멈춰요</b>.'); }
        if (vol() <= 4.5) { S.P = 0; S.on = false; S.done = true; logs.push('플라스크에 액체가 약 4 mL 남아 <b>가열을 멈췄어요</b> (다 마를 때까지 가열하지 않아요).');
          logs.push('시험관 <b>' + T.id + '</b> (찬물 속): ' + tInfo(T));
          if (D.k === 'mix') { S.mixDone = true; say('curve', '그래프: 순물질처럼 한 온도에 오래 머물지 않고, 약 ' + Math.round(S.tubes[0].t0) + ' °C부터 조금씩 오르다가 100 °C 가까이에서 거의 평평해졌어요.'); }
          else { S.pureDone[D.k] = true; logs.push('그래프: 끓어 나오는 동안 약 <b>' + (D.k === 'eth' ? 78 : 100) + ' °C</b>에서 평평했어요.'); } }
      }
      if (S.started && !S.done && S.tm <= 20) { S.ptT += m; if (S.ptT >= .1 || !S.pts.length) { S.ptT = 0; S.pts.push([S.tm, S.Th]); runs[D.k] = { pts: S.pts, m: D.m, col: D.col }; } }
      S.n = (S.mixDone ? 1 : 0) + ((S.pureDone.eth || S.pureDone.wat) ? 1 : 0);
    }
    function draw(c) {
      var t = S.clock, D = F(); bench(c, W, H, BY);
      /* 선반 플라스크 */
      FL.forEach(function (Q, i) { if (S.fl && S.fl.i === i) return; var dg = drag && drag.k === 'fl' && drag.i === i, x = dg ? drag.x : SHELF[i].x, y = dg ? drag.y + 30 : SHELF[i].y, s = .36; flask(c, x, y, 34, Q.liq, s); if (!dg) { txt(c, MARKS[Q.m] + ' ' + Q.n1, x, y + 24, Q.col, 15, 'center', 800); txt(c, Q.n2, x, y + 44, '#e8eef6', 15, 'center', 800); } });
      /* 끓임쪽 */
      if (S.fl && !S.chips) { var cx2 = drag && drag.k === 'chip' ? drag.x : CHIP.x, cy2 = drag && drag.k === 'chip' ? drag.y : CHIP.y; c.fillStyle = 'rgba(255,255,255,.14)'; c.beginPath(); c.ellipse(cx2, cy2, 40, 13, 0, 0, TAU); c.fill(); for (var q = 0; q < 6; q++) { c.fillStyle = '#e9e4da'; rr(c, cx2 - 24 + q * 8, cy2 - 10 - (q % 2) * 4, 7, 6, 2); c.fill(); } if (!drag) txt(c, '끓임쪽', cx2, cy2 + 32, '#e8eef6', 15, 'center', 800); }
      /* 가열 장치 + 플라스크 */
      hotplate(c, HX, BY - 42, 210, S.P);
      var arm = sideArm(c, HX, FB, 1, 112);
      if (D) {
        var v = vol(), lv = v > .1 ? 12 + 92 * Math.pow(v / 50, .85) : 0; flask(c, HX, FB, lv, D.liq, 1);
        /* 플라스크 속 입자 (남은 수 비율대로, 수는 줄여 그림) */
        var nE = S.fl.pE, nW = S.fl.pW, tot = nE + nW, k = Math.min(14, tot), kE = tot ? Math.round(k * nE / tot) : 0;
        if (lv > 20) { c.save(); flaskPath(c, HX, FB, 1); c.closePath(); c.clip(); cloud(c, HX - 70, FB - lv + 4, 140, lv - 8, [[1, kE], [0, k - kE]], 1, t * (S.boil ? 2.2 : .8), 11, 7); c.restore(); }
        if (S.chips) for (var q2 = 0; q2 < 5; q2++) { c.fillStyle = '#e9e4da'; rr(c, HX - 30 + q2 * 13, FB - 9 - (q2 % 2) * 3, 8, 6, 2); c.fill(); }
        if (S.boil) for (var b = 0; b < Math.round(4 + 16 * S.P); b++) { var u = (t * (1.2 + hash(b)) + hash(b * 5)) % 1; bubble(c, HX - 50 + hash(b * 3) * 100, FB - 8 - u * Math.max(4, lv - 12), 2 + 3 * hash(b * 7)); }
        /* 끓어 나온 기체 (흐린 김) */
        if (S.v > 0) { c.fillStyle = 'rgba(230,240,255,' + (.06 + .1 * S.v) + ')'; c.fillRect(HX - 20, FB - 175 - 90 * S.v, 40, 90 * S.v); }
      } else { c.save(); c.globalAlpha = .35; flask(c, HX, FB, 0, '', 1); c.restore(); txt(c, '여기에 올려요', HX, FB - 80, '#ffd60a', 18, 'center', 800); }
      /* 마개 + 온도 센서(끝이 가지 부근) */
      c.fillStyle = '#5a4a3a'; rr(c, HX - 26, FB - 318, 52, 26, 5); c.fill(); c.fillStyle = '#c8ccd2'; c.fillRect(HX - 3, FB - 350, 6, 92); c.beginPath(); c.arc(HX, FB - 258, 6, 0, TAU); c.fill(); c.fillStyle = '#2d3138'; rr(c, HX - 9, FB - 372, 18, 26, 4); c.fill();
      tagBox(c, (S.fl ? Math.round(S.Th) : 20) + ' °C', HX - 70, FB - 330, '#ffb06b', 17); txt(c, '온도 센서', HX - 70, FB - 360, '#c7d2e0', 14, 'center', 700);
      /* 고무관 */
      hose(c, arm, TX, TTOP, 1, 13);
      if (S.v >= 1 && S.boil && S.cur >= 0) { for (var dd = 0; dd < 4; dd++) { var w2 = (t * 1.5 + dd / 4) % 1, hp = hosePt(arm, TX, TTOP, 1, w2); c.fillStyle = 'rgba(230,240,255,.75)'; c.beginPath(); c.arc(hp[0], hp[1], 3, 0, TAU); c.fill(); } }
      /* 찬물 비커 + 시험관 */
      c.fillStyle = 'rgba(150,200,245,.28)'; c.fillRect(TX - 73, BY - 150, 146, 148); for (var k3 = 0; k3 < 4; k3++) ice(c, TX - 66 + k3 * 34, BY - 148 + (k3 % 2) * 8, 22);
      var Tc = S.cur >= 0 ? S.tubes[S.cur] : null;
      if (Tc) { var tv = tubeVol(Tc); testTube(c, TX, TTOP, TH, tv / CAPV * (TH - 26), 'rgba(170,215,245,.78)', 34); tubeParts(c, TX, TTOP + TH, Tc, TH - 26, t); tagBox(c, Tc.id, TX + 34, TTOP + 16, '#ffd60a', 16); if (S.v >= 1 && S.boil) { var dr = (t * 2) % 1; c.fillStyle = 'rgba(200,230,255,.85)'; c.beginPath(); c.arc(TX, TTOP + 14 + dr * 40, 3, 0, TAU); c.fill(); } }
      beakerGlass(c, TX, BY, 150, 190); txt(c, '찬물', TX, BY + 30, '#9fd3ff', 15, 'center', 800);
      /* 시험관 선반 */
      c.fillStyle = '#4a4036'; c.fillRect(RACK[0].x - 26, BY - 64, 4 * 38 + 52, 10);
      S.tubes.forEach(function (T, i) { if (i === S.cur) return; var dg = drag && drag.k === 'tube' && drag.i === i, x = dg ? drag.x : RACK[i].x, top = dg ? drag.y - 40 : RTOP; var tv2 = tubeVol(T); testTube(c, x, top, RH, tv2 / CAPV * (RH - 22), 'rgba(170,215,245,.78)', 28); if (tv2 > .3) tubeParts(c, x, top + RH, T, RH - 22, t); if (!dg) txt(c, T.id, x, BY + 24, T.done ? '#ffd60a' : '#c7d2e0', 16, 'center', 800); });
      txt(c, '시험관 (끌어서 바꿔요)', RACK[2].x, RTOP - 16, '#c7d2e0', 14, 'center', 700);
      /* 불 세기 손잡이 */
      txt(c, '불 세기', KN.x0 - 14, KN.y + 6, '#c7d2e0', 15, 'right', 800);
      c.fillStyle = 'rgba(255,255,255,.16)'; rr(c, KN.x0, KN.y - 6, KN.x1 - KN.x0, 12, 6); c.fill(); c.fillStyle = 'rgba(255,120,60,.8)'; rr(c, KN.x0, KN.y - 6, (KN.x1 - KN.x0) * S.P, 12, 6); c.fill();
      var kx = KN.x0 + (KN.x1 - KN.x0) * S.P; c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(kx, KN.y, 16, 0, TAU); c.fill(); c.strokeStyle = '#000'; c.lineWidth = 2; c.stroke();
      txt(c, S.P ? Math.round(S.P * 100) + ' %' : '꺼짐', KN.x1 + 16, KN.y + 6, '#e8eef6', 15, 'left', 800);
      /* 빨리 감기 */
      c.fillStyle = S.fast ? '#ffd60a' : 'rgba(255,255,255,.12)'; rr(c, FAST.x, FAST.y, FAST.w, FAST.h, 10); c.fill(); txt(c, '빨리 감기 ×3', FAST.x + FAST.w / 2, FAST.y + 29, S.fast ? '#000' : '#e8eef6', 16, 'center', 800);
      /* 그래프 (가지 쪽 온도) */
      axes(c, G, 20, 20, 110, 5, 10, '시간(분)', '가지 쪽 온도(°C)');
      var ks = Object.keys(runs); ks.forEach(function (k) { var r = runs[k]; trace(c, G, r.pts, 20, 20, 110, r.m, r.col, 1); });
      if (ks.length) { var lg = ks.map(function (k) { var Q = FL.filter(function (q) { return q.k === k; })[0]; return MARKS[Q.m] + ' ' + (Q.k === 'mix' ? '물+에탄올' : Q.n1); }).join('  '); fit(c, lg, G.x + G.w / 2 - 10, G.y + G.h + 74, 330, '#e8eef6', 15, 'center', 800); }
      /* 돋보기: 가지를 지나는 기체 */
      lens(c, LX, LY, LR, function () {
        if (!(S.v >= 1 && S.boil && D)) { txt(c, '지나는 기체가', LX, LY - 6, 'rgba(255,255,255,.55)', 16, 'center', 700); txt(c, '아직 없어요', LX, LY + 18, 'rgba(255,255,255,.55)', 16, 'center', 700); return; }
        var y = D.k === 'mix' ? yv(xE()) : (D.k === 'eth' ? 1 : 0), n = 10, ne = Math.round(n * y);
        for (var i = 0; i < n; i++) { var u = (t * .35 + hash(i * 5)) % 1; pk(c, i < ne ? 1 : 0, LX - LR + u * 2 * LR, LY - 60 + hash(i * 3) * 120 + Math.sin(t * 3 + i) * 6, 10); }
      });
      txt(c, '돋보기: 가지를 지나는 기체', LX, LY + LR + 26, '#c7d2e0', 15, 'center', 800); fit(c, '▲ 에탄올 · ○ 물 (입자 모형)', LX, LY + LR + 48, 260, '#e8eef6', 14, 'center', 700);
      /* 안내 */
      var hint = S.msgT > 0 ? S.msg : !S.fl ? '플라스크를 끌어 가열 장치에 올려요' : !S.chips ? '끓임쪽을 끌어 플라스크에 넣어요' : S.cur < 0 || S.hold ? '시험관이 찼어요. 빈 시험관을 찬물 비커로 끌어요' : !S.on && !S.done ? '불 세기 손잡이를 오른쪽으로 끌어요' : S.done ? '다른 플라스크로도 해 보고 그래프를 비교해요' : '빈 시험관으로 바꿔 가며 받아 봐요';
      tagBox(c, hint, 470, 56, '#ffd60a', 17);
      txt(c, '시간은 빨리 감기 · 온도·입자 수는 모형(대략값)', 650, H - 8, 'rgba(255,255,255,.5)', 13, 'center', 600);
    }
    /* 시험관 속 입자 (수는 줄여 그림, 비율은 그대로) */
    function tubeParts(c, x, by, T, hmax, t) { var tot = T.pE + T.pW; if (!tot) return; var k = Math.min(10, tot), kE = Math.round(k * T.pE / tot), lv = Math.max(14, tubeVol(T) / CAPV * hmax); for (var i = 0; i < k; i++) { var col = i % 2, row = Math.floor(i / 2); pk(c, i < kE ? 1 : 0, x - 7 + col * 14, by - 10 - row * Math.min(13, (lv - 10) / Math.ceil(k / 2)) + Math.sin(t * 2 + i) * .8, 5); } }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); }, st: function () { return S; },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: S.n }; } };   /* n: 물+에탄올 끝까지 끓여 보기 + 순물질 한 가지 끓여 보기 */
  }

  /* =====================================================================
     2. 녹는점 차를 이용한 분리 — 기울어진 금속판 · 가열 장치 · 컵
     ===================================================================== */
  /* 성분: k 입자 종류, mp 녹는점(범위면 [a,b]) */
  var MXL = [
    { k: 'ice', n1: '얼음 + 초 부스러기', o: '를', n2: '(냉동실에서 꺼냄)', T0: -10, a: { n: '얼음', s: '얼음이', p: 0, mp: [0, 0], col: 'rgba(235,248,255,.9)', liq: 'rgba(120,180,240,.6)', ln: '물' }, b: { n: '초', s: '초가', p: 2, mp: [50, 60], col: '#f3ead0', liq: 'rgba(250,230,170,.85)', ln: '녹은 초' } },
    { k: 'tin', n1: '주석 + 철 조각', o: '을', n2: '', T0: 20, a: { n: '주석', s: '주석이', p: 3, mp: [232, 232], col: '#cfd6df', liq: 'rgba(215,222,232,.95)', ln: '녹은 주석' }, b: { n: '철', s: '철이', p: 4, mp: [1538, 1538], col: '#7d756e', liq: '#7d756e', ln: '' } }
  ];
  function createLiquate() {
    var W = 1120, H = 760, BY = 690, P0 = { x: 150, y: 452 }, P1 = { x: 560, y: 540 }, SP = { x: 590, y: BY }, HOME = { x: 730, y: BY };
    var BAG = [{ x: 90, y: 150 }, { x: 260, y: 150 }], KN = { x0: 130, x1: 400, y: 727 }, G = { x: 822, y: 66, w: 268, h: 214 }, LX = 955, LY = 494, LR = 96;
    var S, logs = [], drag = null;
    function reset() { S = { mx: null, T: 20, set: 20, fa: 0, fb: 0, flowA: 0, flowB: 0, cups: [{ id: 'A', x: SP.x, a: 0, b: 0 }, { id: 'B', x: HOME.x, a: 0, b: 0 }], clock: 0, tm: 0, pts: [], ptT: 0, said: {}, msg: '', msgT: 0, n: 0, good: {} }; drag = null; }
    reset();
    function M() { return S.mx ? MXL[S.mx.i] : null; }
    function say(k, s) { if (!S.said[k]) { S.said[k] = true; logs.push(s); } }
    function atSpot() { for (var i = 0; i < 2; i++) if (Math.abs(S.cups[i].x - SP.x) < 4) return S.cups[i]; return null; }
    function load(i) { var Q = MXL[i]; S.mx = { i: i }; S.fa = 0; S.fb = 0; S.flowA = 0; S.flowB = 0; S.T = Q.T0; S.tm = 0; S.pts = []; S.ptT = 0; S.said = {}; S.cups.forEach(function (u) { u.a = 0; u.b = 0; }); S.cups[0].x = SP.x; S.cups[1].x = HOME.x;
      logs.push('<b>「' + Q.n1 + '」</b>' + Q.o + ' 금속판에 부었어요 (처음 약 ' + Q.T0 + ' °C). 컵을 비웠어요.'); }
    function down(x, y) {
      if (y > KN.y - 24 && y < KN.y + 24 && x > KN.x0 - 14 && x < KN.x1 + 14) { drag = { k: 'kn' }; move(x, y); return true; }
      for (var i = 0; i < 2; i++) { var B = BAG[i]; if (!(S.mx && S.mx.i === i) && Math.abs(x - B.x) < 66 && Math.abs(y - B.y) < 66) { drag = { k: 'bag', i: i, x: x, y: y }; return true; } }
      for (var j = 0; j < 2; j++) { var U = S.cups[j]; if (Math.abs(x - U.x) < 50 && y > BY - 100 && y < BY + 10) { drag = { k: 'cup', i: j, x: x, y: y }; return true; } }
      return false;
    }
    function move(x, y) { if (!drag) return; if (drag.k === 'kn') { S.set = Math.round(20 + 280 * cl((x - KN.x0) / (KN.x1 - KN.x0), 0, 1)); return; } drag.x = x; drag.y = y; }
    function up() {
      if (!drag) return; var d = drag; drag = null;
      if (d.k === 'kn') { if (S.mx) logs.push('가열 장치를 <b>' + S.set + ' °C</b>로 맞췄어요.'); return; }
      if (d.k === 'bag') { if (d.x > P0.x - 40 && d.x < P1.x && d.y > 330 && d.y < 600) load(d.i); return; }
      if (d.k === 'cup') { var U = S.cups[d.i], O = S.cups[1 - d.i];
        if (Math.abs(d.x - SP.x) < 80 && Math.abs(U.x - SP.x) > 4) { var Q = M(); if (Q && (O.a + O.b) > .02) logs.push('컵 <b>' + O.id + '</b>를 빼냈어요: ' + cupStr(O, Q)); O.x = U.x; U.x = SP.x; logs.push('컵 <b>' + U.id + '</b>를 판 끝 아래에 놓았어요.'); } }
    }
    function cupStr(U, Q) { var nm = Q.k === 'ice' ? ['물', '초'] : ['주석', '철'], s = []; if (U.a > .02) s.push(nm[0]); if (U.b > .02) s.push(nm[1]); return s.length === 1 ? '<b>' + s[0] + '만</b> 들어 있어요' : s.length ? '<b>' + s.join('과 ') + '</b>이 섞여 있어요' : '비어 있어요'; }
    function mpOf(C, f) { return C.mp[0] + (C.mp[1] - C.mp[0]) * f; }
    function step(dt) {
      S.clock += dt; if (S.msgT > 0) S.msgT -= dt; var Q = M(); if (!Q) return;
      var m = dt * .2; S.tm += m;
      /* 녹는 중인 성분이 있으면 온도가 그 녹는점에 머묾 */
      var target = S.set, holdA = S.fa < 1 && S.T >= mpOf(Q.a, S.fa) - .01 && target > mpOf(Q.a, S.fa), holdB = !holdA && S.fb < 1 && S.T >= mpOf(Q.b, S.fb) - .01 && target > mpOf(Q.b, S.fb);
      if (holdA) { var mpA = mpOf(Q.a, S.fa); S.T = mpA; S.fa = Math.min(1, S.fa + (1.4 * (target - mpA) / 100 + .15) * m); say('ma', '약 <b>' + Math.round(mpA) + ' °C</b>: ' + Q.a.s + ' <b>녹기 시작</b>했어요. 녹는 동안 판 위 온도가 거의 그대로예요.'); if (S.fa >= 1) say('ma2', Q.a.s + ' 모두 녹아 판을 따라 흘러내렸어요.'); }
      else if (holdB) { var mpB = mpOf(Q.b, S.fb); S.T = Math.max(S.T, mpB); S.fb = Math.min(1, S.fb + (1.4 * (target - mpB) / 100 + .15) * m); say('mb', '약 <b>' + Math.round(mpB) + ' °C</b>: ' + Q.b.n + '도 녹기 시작했어요. 녹은 ' + Q.b.n + '도 판을 따라 흘러요.'); if (S.fb >= 1) say('mb2', Q.b.n + '도 모두 녹아 흘러내렸어요.'); }
      else S.T += (target - S.T) * Math.min(1, m / .5);
      /* 녹은 것은 판을 따라 흘러 컵으로 (조금 늦게) */
      var U = atSpot(), ga = Math.max(0, S.fa - S.flowA), gb = Math.max(0, S.fb - S.flowB), ra = Math.min(ga, m * 1.6), rb = Math.min(gb, m * 1.6);
      S.flowA += ra; S.flowB += rb; if (U) { U.a += ra; U.b += rb; }
      if (U && S.fa >= 1 && S.flowA >= .999 && U.a > .95 && U.b < .02 && !S.good[Q.k]) { S.good[Q.k] = true; logs.push('컵 ' + U.id + '에 <b>' + Q.a.ln + '만</b> 모였고, 판 위에는 <b>' + Q.b.n + '</b>' + (Q.k === 'ice' ? '가' : '이') + ' 남았어요.'); }
      S.n = Object.keys(S.good).length;
      S.ptT += m; if (S.tm <= 12 && (S.ptT >= .08 || !S.pts.length)) { S.ptT = 0; S.pts.push([S.tm, S.T]); }
    }
    function plateY(x) { return P0.y + (P1.y - P0.y) * (x - P0.x) / (P1.x - P0.x); }
    function draw(c) {
      var t = S.clock, Q = M(); bench(c, W, H, BY);
      /* 봉지 */
      MXL.forEach(function (B, i) { if (S.mx && S.mx.i === i) return; var dg = drag && drag.k === 'bag' && drag.i === i, x = dg ? drag.x : BAG[i].x, y = dg ? drag.y : BAG[i].y;
        c.fillStyle = 'rgba(230,240,255,.16)'; rr(c, x - 60, y - 60, 120, 96, 14); c.fill(); c.strokeStyle = 'rgba(230,240,255,.6)'; c.lineWidth = 2; c.stroke();
        for (var k = 0; k < 14; k++) { var px = x - 44 + hash(k * 3 + i) * 88, py = y - 40 + hash(k * 7 + i) * 60; chip(c, k % 2 ? B.b : B.a, px, py, 9, k + i); }
        if (!dg) { fit(c, B.n1, x, y + 62, 170, '#e8eef6', 15, 'center', 800); if (B.n2) fit(c, B.n2, x, y + 82, 170, '#9fd3ff', 14, 'center', 700); } });
      /* 가열 장치 + 기울어진 판 */
      c.fillStyle = '#3b414c'; rr(c, P0.x + 10, 560, P1.x - P0.x - 40, BY - 560, 10); c.fill(); c.fillStyle = '#2b3038'; c.fillRect(P0.x + 30, plateY(P0.x + 30) + 12, 8, 560 - plateY(P0.x + 30)); c.fillRect(P1.x - 60, plateY(P1.x - 60) + 12, 8, 560 - plateY(P1.x - 60));
      var hot = cl((S.set - 20) / 280, 0, 1); c.fillStyle = 'rgba(255,' + Math.round(120 - 60 * hot) + ',40,' + (.1 + .7 * hot) + ')'; rr(c, P0.x + 30, 566, P1.x - P0.x - 80, 6, 3); c.fill();
      txt(c, '가열 장치', (P0.x + P1.x) / 2 - 10, 640, '#c7d2e0', 16, 'center', 800);
      c.strokeStyle = '#b8c0cb'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(P0.x, P0.y); c.lineTo(P1.x, P1.y); c.stroke(); c.lineWidth = 5; c.beginPath(); c.moveTo(P0.x, P0.y); c.lineTo(P0.x, P0.y - 30); c.stroke();
      c.strokeStyle = '#b8c0cb'; c.lineWidth = 6; c.beginPath(); c.moveTo(P1.x - 4, P1.y); c.lineTo(SP.x + 2, P1.y + 22); c.stroke();
      if (Q) {
        /* 판 위 고체 조각: a 는 녹은 만큼 줄고, b 는 그대로(녹기 전) */
        var nA = 16, nB = 16;
        for (var i = 0; i < nB; i++) { if (hash(i * 13 + 2) < S.fb) continue; var x = P0.x + 30 + hash(i * 5 + 1) * 210, y = plateY(x) - 10 - hash(i * 9) * 14; chip(c, Q.b, x, y, 11, i + 3); }
        for (var j = 0; j < nA; j++) { if (hash(j * 11) < S.fa) continue; var x2 = P0.x + 34 + hash(j * 7) * 200, y2 = plateY(x2) - 10 - hash(j * 3) * 16; chip(c, Q.a, x2, y2, 11, j); }
        /* 흐르는 액체 */
        [[Q.a, S.fa - S.flowA], [Q.b, S.fb - S.flowB]].forEach(function (L) { if (L[1] <= .002) return; c.strokeStyle = L[0].liq; c.lineWidth = 7; c.beginPath(); c.moveTo(P0.x + 120, plateY(P0.x + 120) - 5); c.lineTo(P1.x, P1.y - 5); c.lineTo(SP.x, P1.y + 22); c.stroke(); for (var d = 0; d < 3; d++) { var u = (t * 1.4 + d / 3) % 1; c.fillStyle = L[0].liq; c.beginPath(); c.arc(SP.x, P1.y + 26 + u * (BY - 90 - P1.y - 26), 4, 0, TAU); c.fill(); } });
        tagBox(c, '판 ' + Math.round(S.T) + ' °C', P0.x + 120, P0.y - 70, '#ffb06b', 18);
      } else txt(c, '혼합물 봉지를 끌어 판 위에 부어요', (P0.x + P1.x) / 2, P0.y - 60, '#ffd60a', 18, 'center', 800);
      /* 컵 */
      S.cups.forEach(function (U, i) { var dg = drag && drag.k === 'cup' && drag.i === i, x = dg ? drag.x : U.x, y = dg ? Math.min(BY, drag.y + 50) : BY; cup(c, x, y, U, Q, t); txt(c, '컵 ' + U.id, x, BY + 26, '#c7d2e0', 15, 'center', 800); });
      /* 온도 손잡이 */
      txt(c, '가열 장치', KN.x0 - 14, KN.y + 6, '#c7d2e0', 15, 'right', 800);
      c.fillStyle = 'rgba(255,255,255,.16)'; rr(c, KN.x0, KN.y - 6, KN.x1 - KN.x0, 12, 6); c.fill(); var u2 = (S.set - 20) / 280; c.fillStyle = 'rgba(255,120,60,.8)'; rr(c, KN.x0, KN.y - 6, (KN.x1 - KN.x0) * u2, 12, 6); c.fill();
      var kx = KN.x0 + (KN.x1 - KN.x0) * u2; c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(kx, KN.y, 16, 0, TAU); c.fill(); c.strokeStyle = '#000'; c.lineWidth = 2; c.stroke();
      txt(c, S.set <= 20 ? '꺼짐 (실온)' : S.set + ' °C', KN.x1 + 18, KN.y + 6, '#e8eef6', 15, 'left', 800);
      /* 그래프 */
      var xM = 12; axes(c, G, xM, -20, 300, 3, 40, '시간(분)', '판 위 온도(°C)');
      if (Q) trace(c, G, S.pts, xM, -20, 300, 0, '#ffd60a', 1);
      /* 녹는점 자료 */
      if (Q) { fit(c, Q.a.n + ' 녹는점 ' + (Q.a.mp[0] === Q.a.mp[1] ? Q.a.mp[0] + ' °C' : '약 ' + Q.a.mp[0] + '~' + Q.a.mp[1] + ' °C'), G.x + G.w / 2 - 10, G.y + G.h + 74, 330, '#e8eef6', 15, 'center', 800);
        fit(c, Q.b.n + ' 녹는점 ' + (Q.b.mp[0] === Q.b.mp[1] ? Q.b.mp[0] + ' °C' : '약 ' + Q.b.mp[0] + '~' + Q.b.mp[1] + ' °C (여러 물질이 섞여 범위)'), G.x + G.w / 2 - 10, G.y + G.h + 96, 330, '#e8eef6', 15, 'center', 800); }
      /* 돋보기: 판 위 조각 */
      lens(c, LX, LY, LR, function () {
        if (!Q) { txt(c, '혼합물을', LX, LY - 6, 'rgba(255,255,255,.55)', 16, 'center', 700); txt(c, '부어 봐요', LX, LY + 18, 'rgba(255,255,255,.55)', 16, 'center', 700); return; }
        var sa = Math.round(12 * (1 - S.fa)), sb = Math.round(12 * (1 - S.fb)), ga = S.fa - S.flowA, gb = S.fb - S.flowB, la = ga > .003 ? Math.min(12, Math.max(2, Math.round(36 * ga))) : 0, lb = gb > .003 ? Math.min(12, Math.max(2, Math.round(36 * gb))) : 0;
        if (sa) cloud(c, LX - 88, LY - 6, 80, 64, [[Q.a.p, sa]], 0, t, 3, 9);
        if (sb) cloud(c, LX + 6, LY - 6, 80, 64, [[Q.b.p, sb]], 0, t, 5, 9);
        if (la + lb) { c.save(); c.translate(((t * 30) % 40) - 20, 0); cloud(c, LX - 80, LY + 50, 160, 34, [[Q.a.p, la], [Q.b.p, lb]], 1, t, 7, 8); c.restore(); }
        if (sa) txt(c, '고체', LX - 48, LY - 30, 'rgba(255,255,255,.6)', 14, 'center', 700); if (sb) txt(c, '고체', LX + 46, LY - 30, 'rgba(255,255,255,.6)', 14, 'center', 700); if (!sa && !sb && !la && !lb) txt(c, '판 위가 비었어요', LX, LY, 'rgba(255,255,255,.55)', 16, 'center', 700);
      });
      txt(c, '돋보기: 판 위 (입자 모형)', LX, LY + LR + 26, '#c7d2e0', 15, 'center', 800);
      if (Q) fit(c, ['○ 얼음·물', '◆ 주석'][Q.k === 'ice' ? 0 : 1] + ' · ' + ['■ 초', '▲ 철'][Q.k === 'ice' ? 0 : 1] + ' · 아래 = 녹아 흐름', LX, LY + LR + 48, 280, '#e8eef6', 14, 'center', 700);
      var hint = S.msgT > 0 ? S.msg : !Q ? '봉지를 끌어 기울어진 판 위에 부어요' : '손잡이로 온도를 바꾸고, 컵을 끌어 바꿔 받아요';
      tagBox(c, hint, 400, 40, '#ffd60a', 17);
      txt(c, '시간은 빨리 감기 · 녹는점 외의 값은 모형(대략값)', 820, H - 8, 'rgba(255,255,255,.5)', 13, 'center', 600);
    }
    /* 고체 조각 그림 (모양으로도 구분) */
    function chip(c, C, x, y, s, seed) {
      c.save(); c.translate(x, y); c.rotate((hash(seed * 7) - .5) * 1.2); c.fillStyle = C.col; c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 1.5; c.beginPath();
      if (C.n === '얼음') { rr(c, -s, -s * .8, 2 * s, 1.6 * s, 3); }
      else if (C.n === '초') { c.moveTo(-s, -s * .5); c.lineTo(s * .7, -s * .8); c.lineTo(s, s * .6); c.lineTo(-s * .6, s * .8); c.closePath(); }
      else if (C.n === '주석') { c.arc(0, 0, s * .8, 0, TAU); }
      else { c.moveTo(-s * 1.2, -s * .3); c.lineTo(-s * .2, -s * .9); c.lineTo(s * 1.1, -s * .4); c.lineTo(s * .7, s * .7); c.lineTo(-s * .9, s * .6); c.closePath(); }
      c.fill(); c.stroke(); c.restore();
    }
    /* 컵: 액체·굳은 것을 층으로 (주석은 아래, 물, 초는 물 위) */
    function cup(c, x, y, U, Q, t) {
      var w = 84, h = 86, a = U.a, b = U.b;
      if (Q) { var layers = [];
        if (Q.k === 'ice') { layers.push([a, 'rgba(120,180,240,.6)', '물']); layers.push([b, '#f3ead0', '초']); }
        else { layers.push([a, '#cfd6df', '주석']); }
        var yy = y - 4; layers.forEach(function (L) { if (L[0] < .01) return; var hh = L[0] * 46; c.fillStyle = L[1]; c.fillRect(x - w / 2 + 3, yy - hh, w - 6, hh); yy -= hh; });
        if (Q.k === 'tin' && a > .01) { c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x - w / 2 + 6, y - 4 - a * 46, w - 12, 2); } }
      c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(x - w / 2, y - h); c.lineTo(x - w / 2 + 4, y); c.lineTo(x + w / 2 - 4, y); c.lineTo(x + w / 2, y - h); c.stroke();
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); }, st: function () { return S; },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: S.n }; } };   /* n: 녹는점이 낮은 물질만 컵에 모은 혼합물 수 */
  }

  window.PR7 = { createStill: createStill, createLiquate: createLiquate, tb: tb, yv: yv, mixCurve: mixCurve, ME: ME, MW: MW,
    flask: flask, flaskPath: flaskPath, sideArm: sideArm, hose: hose, hosePt: hosePt, testTube: testTube, ice: ice, hotplate: hotplate, beakerGlass: beakerGlass, bubble: bubble,
    pk: pk, cloud: cloud, axes: axes, mark: mark, trace: trace, lens: lens, fit: fit, tagBox: tagBox, bench: bench };
})();
