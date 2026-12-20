/* 수권과 해수의 순환 7차시 「해류가 생기는 까닭과 북태평양 아열대 순환」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   OC7.createFan   : 수조를 위에서 본 모습 — 선풍기를 수조 둘레로 끌어 놓고 [바람 켜기]를 누르면 바람이 수면을 밀어
                     물이 흐르고(작은 유체 계산), 띄운 셀로판지 조각이 흐름을 따라 움직임. 셀로판지·벽돌(육지)도 끌어 놓을 수 있음.
                     바람을 끄면 흐름은 바로 멈추지 않고 천천히 느려짐. 결과는 기록에 쌓임.
   OC7.createGyre  : 북태평양(실제 해안선) — 저위도 띠·중위도 띠의 바람 화살표 끝을 직접 끌어 방향·세기를 정하면
                     바닷물이 연속으로 흐르기 시작함(같은 유체 계산, 육지는 벽). [기록하기]로 바람 배치와 생긴 흐름이 쌓이고,
                     세 가지 넘게 기록하면 [실제 바람과 해류 보기]로 무역풍·편서풍과 네 해류 이름이 나옴.
   OC7.createWarm  : 북태평양 수온계 — 수온계를 끌어 해수면 수온(예시값)을 재고 기록, 서쪽(일본 근처)과 동쪽(캘리포니아 근처)을
                     같은 위도에서 재면 [수온 지도 보기]로 수온 색 지도와 두 해류가 나오고, 「난류」「한류」 카드를 끌어 붙임.
   OC7.Map · OC7.land · OC7.CUR · OC7.drawCur · OC7.sst : 개념·정리·게임 그림용
   과학 약속 (지도서 3-3 대기 대순환으로 생기는 해수의 순환 (1))
   - 해류: 바다에서 일정한 방향으로 나타나는 해수의 흐름. 주로 대기 대순환으로 오랫동안 계속 부는 바람(무역풍·편서풍)이 해수 표면을 밀어 생김.
   - 해류는 해안선(육지)을 만나면 경로가 바뀜. 해류들이 이어져 순환(해양 표층 순환)을 이룸.
   - 북태평양 아열대 순환: 북적도 해류(무역풍, 동→서) → 쿠로시오 해류(서쪽 연안, 저위도→고위도, 난류) → 북태평양 해류(편서풍, 서→동)
     → 캘리포니아 해류(동쪽 연안, 고위도→저위도, 한류) → 다시 북적도 해류, 시계 방향.
   - 오개념 지도: 해류는 까닭 없이 생기거나 바람이 불 때만 잠깐 생기지 않음. 실제 해류는 지구 자전 때문에 바람 방향과 다르게 휘어짐
     (화면에는 한 줄로만, 자전의 효과는 계산하지 않음 · 전향력·에크만 수송은 다루지 않음).
   - 이 계산 모형은 자전을 넣지 않은 단순한 모형: 바람의 힘 + 마찰 + 물이 한곳에 쌓이지 않게 되돌아 흐름(벽 = 육지). 적도 남쪽·북쪽 바다는 벽으로 막음.
     따라서 흐름의 세기·폭·모양은 실제와 다르며(특히 쿠로시오처럼 서쪽 가장자리가 좁고 빠른 모습은 나오지 않음) 화면에 밝힘.
   - 수온은 예시값: −1.8 + 30·cos²(위도) + 쿠로시오 길 +3 °C · 캘리포니아 해류 길 −3.5 °C (3차시 수온 지도와 같은 약속).
   - 난류·한류는 지도서 정의(저위도→고위도 따뜻한 해류 / 고위도→저위도 차가운 해류)대로 쿠로시오·캘리포니아 해류에만 붙임.
   - 이 차시에서 다루지 않음: 해류의 역할(열 운반·기후, 8차시), 우리나라 주변 해류(8차시), 바다 쓰레기(8차시), 심층 순환, 전향력, 용승.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2, W = 1120, H = 760, D2R = Math.PI / 180;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 22; c.fillStyle = bg || 'rgba(12,14,20,.85)'; rr(c, x - w / 2, y - px * 1.05, w, px * 1.55, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function inB(b, x, y) { return b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function btn(c, b, s, hot, px, off) {
    c.globalAlpha = off ? .4 : 1;
    c.fillStyle = hot ? '#0A84FF' : 'rgba(255,255,255,.12)'; rr(c, b.x, b.y, b.w, b.h, 14); c.fill();
    if (!hot) { c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2; rr(c, b.x, b.y, b.w, b.h, 14); c.stroke(); }
    txt(c, s, b.x + b.w / 2, b.y + b.h / 2 + 8, '#fff', px || 22, 'center', 800); c.globalAlpha = 1;
  }
  function arrow(c, x1, y1, x2, y2, col, w) { w = w || 4; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.lineCap = 'butt'; c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.closePath(); c.fill(); }
  function hash(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

  /* =====================================================================
     태평양 지도 (경도 0~360 · 서경은 +360) · 실제 해안선 OCW(Natural Earth 1:110m)
     ===================================================================== */
  var L360 = null;
  function land360() {
    if (L360 || !window.OCW) return L360 || [];
    L360 = OCW.LAND.map(function (p) {
      var s = 0; p.forEach(function (q) { s += q[0]; }); var sh = s / p.length < -25 ? 360 : 0;
      var P = p.map(function (q) { return [q[0] + sh, q[1]]; }), b = [1e9, 1e9, -1e9, -1e9];
      P.forEach(function (q) { b[0] = Math.min(b[0], q[0]); b[1] = Math.min(b[1], q[1]); b[2] = Math.max(b[2], q[0]); b[3] = Math.max(b[3], q[1]); });
      P.bb = b; return P;
    });
    return L360;
  }
  function inPoly(p, lon, lat) { var ins = false; for (var i = 0, j = p.length - 1; i < p.length; j = i++) { var xi = p[i][0], yi = p[i][1], xj = p[j][0], yj = p[j][1]; if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)) ins = !ins; } return ins; }
  function isLand(lon, lat) { var L = land360(); for (var i = 0; i < L.length; i++) { var b = L[i].bb; if (lon < b[0] || lon > b[2] || lat < b[1] || lat > b[3]) continue; if (inPoly(L[i], lon, lat)) return true; } return false; }
  /* 지도: 정거원통(세로 1.22배 = 위도 35° 근처 모양을 맞춤) */
  function Map(x, y, w, lon0, lon1, lat0, lat1) {
    var k = w / (lon1 - lon0), ky = k * 1.22, m = { x: x, y: y, w: w, h: (lat1 - lat0) * ky, s: k, lon0: lon0, lon1: lon1, lat0: lat0, lat1: lat1, P: null };
    m.px = function (lon) { return x + (lon - lon0) * k; }; m.py = function (lat) { return y + (lat1 - lat) * ky; };
    m.lon = function (X) { return lon0 + (X - x) / k; }; m.lat = function (Y) { return lat1 - (Y - y) / ky; };
    m.land = function (c, fill, stroke) {
      if (!m.P && window.Path2D) { var P = new Path2D(); land360().forEach(function (p) { var b = p.bb; if (b[2] < lon0 - 5 || b[0] > lon1 + 5 || b[3] < lat0 - 5 || b[1] > lat1 + 5) return; p.forEach(function (q, i) { var X = m.px(q[0]), Y = m.py(cl(q[1], lat0 - 6, lat1 + 6)); if (i) P.lineTo(X, Y); else P.moveTo(X, Y); }); P.closePath(); }); m.P = P; }
      if (!m.P) return; c.save(); c.beginPath(); c.rect(m.x, m.y, m.w, m.h); c.clip(); c.fillStyle = fill || '#7a8f5a'; c.fill(m.P); c.strokeStyle = stroke || 'rgba(30,40,20,.55)'; c.lineWidth = 1.2; c.stroke(m.P); c.restore();
    };
    m.grid = function (c) {
      c.save(); c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = 1; c.setLineDash([4, 6]);
      for (var la = Math.ceil(lat0 / 10) * 10; la <= lat1; la += 10) { c.beginPath(); c.moveTo(m.x, m.py(la)); c.lineTo(m.x + m.w, m.py(la)); c.stroke(); }
      c.setLineDash([]); c.restore();
    };
    return m;
  }
  function latWord(l) { var a = Math.round(Math.abs(l)); return a === 0 ? '적도' : (l > 0 ? '북위 ' : '남위 ') + a + '°'; }

  /* 북태평양 아열대 순환의 네 해류 (실제 경로를 따라 손으로 고른 점, 경도 0~360) */
  var CUR = [
    { id: 'nec', n: '북적도 해류', w: '무역풍', d: '동 → 서', p: [[244, 15], [228, 13.5], [210, 13], [190, 13], [170, 13], [152, 13.5], [136, 14], [127, 15.5]] },
    { id: 'kur', n: '쿠로시오 해류', w: '', d: '저위도 → 고위도', k: '난류', p: [[127, 15.5], [123.5, 19.5], [122.6, 23.5], [124.5, 26.5], [128.5, 29.2], [132.5, 31.6], [136.5, 33.0], [139.8, 34.0], [143, 35.8]] },
    { id: 'npc', n: '북태평양 해류', w: '편서풍', d: '서 → 동', p: [[143, 35.8], [152, 38.3], [165, 40.3], [180, 41.6], [196, 42.4], [212, 42.8], [226, 43.2], [232, 43.8]] },
    { id: 'cal', n: '캘리포니아 해류', w: '', d: '고위도 → 저위도', k: '한류', p: [[232, 43.8], [233.6, 40], [236, 36], [239.4, 32], [243.5, 27], [247, 22.5], [246.6, 18.5], [244, 15]] }
  ];
  /* 해류 하나를 그림: 넓은 띠 + 흘러가는 점선 + 끝 화살표 · 난류는 실선·「난」, 한류는 긴 점선·「한」 (색만으로 구분하지 않음) */
  function drawCur(c, m, cu, t, o) {
    o = o || {}; var col = o.col || (cu.k === '난류' ? '#ff6b5e' : cu.k === '한류' ? '#5ac8fa' : '#ffd60a');
    var P = cu.p.map(function (q) { return [m.px(q[0]), m.py(q[1])]; }), lw = o.lw || 7;
    c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
    if (o.glow !== false) { c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = lw + 6; c.beginPath(); P.forEach(function (q, i) { if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.stroke(); }
    c.strokeStyle = col; c.lineWidth = lw; c.setLineDash(o.kind && cu.k === '한류' ? [18, 10] : o.dash || [14, 10]); c.lineDashOffset = -t * 34;
    c.beginPath(); P.forEach(function (q, i) { if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.stroke(); c.setLineDash([]);
    var a = P[P.length - 2], b = P[P.length - 1]; arrow(c, a[0] + (b[0] - a[0]) * .25, a[1] + (b[1] - a[1]) * .25, b[0], b[1], col, lw);
    /* 중간쯤에도 방향 화살표 */
    var mi = Math.floor(P.length / 2), A = P[mi - 1], B = P[mi]; arrow(c, A[0], A[1], A[0] + (B[0] - A[0]) * .9, A[1] + (B[1] - A[1]) * .9, col, lw);
    c.restore();
  }

  /* 해수면 수온 (예시값) · 3차시와 같은 바탕 + 해류 길 따라 쿠로시오 +3, 캘리포니아 −3.5 */
  function segD(px, py, ax, ay, bx, by) { var dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, u = L ? cl(((px - ax) * dx + (py - ay) * dy) / L, 0, 1) : 0; return Math.hypot(px - ax - u * dx, py - ay - u * dy); }
  function curD(cu, lon, lat) { var d = 1e9; for (var i = 1; i < cu.p.length; i++) d = Math.min(d, segD(lon, lat, cu.p[i - 1][0], cu.p[i - 1][1], cu.p[i][0], cu.p[i][1])); return d; }
  function sst(lon, lat) {
    var c2 = Math.cos(lat * D2R), t = -1.8 + 30 * c2 * c2;
    var dk = curD(CUR[1], lon, lat), dc = curD(CUR[3], lon, lat);
    if (lat > 18) t += 3 * Math.exp(-dk * dk / (2 * 3.2 * 3.2)) * cl((lat - 18) / 8, 0, 1);
    if (lat > 22) t -= 3.5 * Math.exp(-dc * dc / (2 * 3.6 * 3.6)) * cl((lat - 22) / 6, 0, 1);
    return Math.max(-1.8, t);
  }
  function tcol(t) { var u = cl((t + 2) / 32, 0, 1), st = [[40, 70, 160], [60, 140, 220], [90, 200, 200], [230, 220, 110], [240, 140, 60], [210, 60, 50]];
    var k = u * (st.length - 1), i = Math.min(st.length - 2, Math.floor(k)), f = k - i, a = st[i], b = st[i + 1];
    return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * f) + ',' + Math.round(a[1] + (b[1] - a[1]) * f) + ',' + Math.round(a[2] + (b[2] - a[2]) * f) + ')'; }

  /* =====================================================================
     작은 유체 계산 (위에서 본 물의 겉 흐름) · 격자 가운데에 속도 u(오른쪽+) · v(아래+)
     힘(바람) → 마찰 → 흘러가기(반라그랑주) → 물이 한곳에 쌓이지 않게 고르기(압력 반복) · 벽(육지) 속도 0
     ===================================================================== */
  function Fluid(nx, ny, solid) {
    var N = nx * ny, u = new Float32Array(N), v = new Float32Array(N), u2 = new Float32Array(N), v2 = new Float32Array(N), p = new Float32Array(N), dv = new Float32Array(N);
    function S(i, j) { return i < 0 || j < 0 || i >= nx || j >= ny || solid[j * nx + i]; }
    function samp(a, x, y) {
      x -= .5; y -= .5; x = cl(x, 0, nx - 1.001); y = cl(y, 0, ny - 1.001);
      var i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, k = j * nx + i;
      var a00 = solid[k] ? 0 : a[k], a10 = solid[k + 1] ? 0 : a[k + 1], a01 = solid[k + nx] ? 0 : a[k + nx], a11 = solid[k + nx + 1] ? 0 : a[k + nx + 1];
      return (a00 * (1 - fx) + a10 * fx) * (1 - fy) + (a01 * (1 - fx) + a11 * fx) * fy;
    }
    var F = {
      nx: nx, ny: ny, u: u, v: v, solid: solid,
      clear: function () { u.fill(0); v.fill(0); p.fill(0); },
      step: function (dt, fx, fy, fric, it) {
        var i, j, k, e = Math.exp(-fric * dt);
        for (k = 0; k < N; k++) { if (solid[k]) { u[k] = v[k] = 0; continue; } u[k] = (u[k] + dt * fx[k]) * e; v[k] = (v[k] + dt * fy[k]) * e; }
        for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { k = j * nx + i; if (solid[k]) { u2[k] = v2[k] = 0; continue; }
          var x = i + .5 - dt * u[k], y = j + .5 - dt * v[k]; u2[k] = samp(u, x, y); v2[k] = samp(v, x, y); }
        for (k = 0; k < N; k++) { u[k] = u2[k]; v[k] = v2[k]; }
        for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { k = j * nx + i; if (solid[k]) { dv[k] = 0; continue; }
          var uR = S(i + 1, j) ? -u[k] : u[k + 1], uL = S(i - 1, j) ? -u[k] : u[k - 1], vD = S(i, j + 1) ? -v[k] : v[k + nx], vU = S(i, j - 1) ? -v[k] : v[k - nx];
          dv[k] = .5 * (uR - uL + vD - vU); }
        for (var n = 0; n < (it || 30); n++) for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { k = j * nx + i; if (solid[k]) continue;
          var pc = p[k], s = (S(i + 1, j) ? pc : p[k + 1]) + (S(i - 1, j) ? pc : p[k - 1]) + (S(i, j + 1) ? pc : p[k + nx]) + (S(i, j - 1) ? pc : p[k - nx]);
          p[k] = (s - dv[k]) / 4; }
        for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { k = j * nx + i; if (solid[k]) continue; var pc2 = p[k];
          u[k] -= .5 * ((S(i + 1, j) ? pc2 : p[k + 1]) - (S(i - 1, j) ? pc2 : p[k - 1]));
          v[k] -= .5 * ((S(i, j + 1) ? pc2 : p[k + nx]) - (S(i, j - 1) ? pc2 : p[k - nx])); }
      },
      at: function (x, y) { return [samp(u, x, y), samp(v, x, y)]; },
      speed: function () { var s = 0, n = 0; for (var k = 0; k < N; k++) if (!solid[k]) { s += Math.hypot(u[k], v[k]); n++; } return n ? s / n : 0; }
    };
    return F;
  }

  /* =====================================================================
     실험 ① 수조와 선풍기 (위에서 본 모습)
     ===================================================================== */
  function createFan() {
    var TX = 104, TY = 112, CS = 20, NX = 32, NY = 22, TW = NX * CS, TH = NY * CS;   /* 수조 640 × 440 (둘레에 선풍기 자리) */
    var ON = { x: 790, y: 96, w: 300, h: 70 }, CLR = { x: 790, y: 490, w: 300, h: 56 }, TRAY = { x: 790, y: 304, w: 300, h: 150 };
    var solid = new Uint8Array(NX * NY), fx = new Float32Array(NX * NY), fy = new Float32Array(NX * NY);
    var fl = Fluid(NX, NY, solid), S, logs = [], T = 0, PCOL = ['#ff5a5f', '#ffd60a', '#7cf29a', '#5ac8fa', '#c69cff'];
    function pieces() { var a = []; /* 지도서 해 보기처럼 수조 한쪽 끝(처음 선풍기 쪽)에 띄움 */ for (var i = 0; i < 14; i++) a.push({ x: 2.2 + (i % 3) * 1.9 + hash(i) * .8, y: 5.5 + Math.floor(i / 3) * 2.6 + hash(i + 9) * .8, a: hash(i + 3) * TAU, k: i % 5 }); return a; }
    function reset() { S = { side: 3, pos: .5, on: false, onT: 0, offT: 0, drag: null, blk: null, pcs: pieces(), told: {}, sides: {}, moved: false, spd: 0, peak: 0 }; fl.clear(); buildSolid(); }
    function buildSolid() { solid.fill(0); if (S.blk && S.blk.in) for (var j = S.blk.j; j < S.blk.j + 4; j++) for (var i = S.blk.i; i < S.blk.i + 6; i++) if (i >= 0 && j >= 0 && i < NX && j < NY) solid[j * NX + i] = 1; fl.clear(); }
    /* 선풍기 위치: 변(0 위 · 1 오른쪽 · 2 아래 · 3 왼쪽)과 그 변의 위치(0~1) */
    function fanXY() { var s = S.side, q = S.pos; return s === 0 ? [TX + q * TW, TY - 40] : s === 1 ? [TX + TW + 40, TY + q * TH] : s === 2 ? [TX + q * TW, TY + TH + 40] : [TX - 40 + 0, TY + q * TH]; }
    function fanDir() { return [[0, 1], [-1, 0], [0, -1], [1, 0]][S.side]; }
    var DIRW = ['위쪽 벽에서 아래쪽으로', '오른쪽 벽에서 왼쪽으로', '아래쪽 벽에서 위쪽으로', '왼쪽 벽에서 오른쪽으로'];
    function force() {
      fx.fill(0); fy.fill(0); if (!S.on) return;
      var f = fanXY(), d = fanDir(), gx = (f[0] - TX) / CS, gy = (f[1] - TY) / CS;
      for (var j = 0; j < NY; j++) for (var i = 0; i < NX; i++) {
        var rx = i + .5 - gx, ry = j + .5 - gy, al = rx * d[0] + ry * d[1], cr = Math.abs(rx * d[1] - ry * d[0]);
        if (al < 0) continue; var wdt = 3.4 + al * .25, s = Math.exp(-cr * cr / (2 * wdt * wdt)) * Math.exp(-al / 26) * 3.4 / wdt;
        fx[j * NX + i] = 1.1 * s * d[0]; fy[j * NX + i] = 1.1 * s * d[1];
      }
    }
    reset();
    function inTank(x, y) { return x > TX && x < TX + TW && y > TY && y < TY + TH; }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: Object.keys(S.told).length + (Object.keys(S.sides).length >= 2 ? 1 : 0) }; },
      step: function (dt) {
        T += dt; force(); var sub = 3, h = Math.min(dt, .05) * 2.2 / sub;
        for (var n = 0; n < sub; n++) fl.step(h, fx, fy, .16, 24);
        S.spd = fl.speed(); if (S.on) { S.onT += dt; S.peak = Math.max(S.peak, S.spd); } else S.offT += dt;
        /* 셀로판지는 물 위에 떠서 겉 흐름을 따라 감 */
        S.pcs.forEach(function (p) { if (S.drag && S.drag.p === p) return; var q = fl.at(p.x, p.y), sp = Math.min(dt, .05) * 2.2; p.x = cl(p.x + q[0] * sp, .6, NX - .6); p.y = cl(p.y + q[1] * sp, .6, NY - .6); p.a += (q[0] - q[1]) * .02;
          if (solid[Math.floor(p.y) * NX + Math.floor(p.x)]) { p.y = S.blk.j - .6; } });
        if (S.on && S.onT > 3.2) {
          var key = 'on' + S.side; if (!S.told[key]) { S.told[key] = 1; S.sides[S.side] = 1;
            logs.push('<b>바람: ' + DIRW[S.side] + '</b> → 셀로판지가 <b>바람이 부는 쪽으로</b> 흘러가요. 맞은편 벽에 닿으면 옆으로 갈라져 되돌아와요.' + (S.blk && S.blk.in ? ' 벽돌(육지)을 만나면 둘레를 따라 휘어 돌아가요.' : '')); }
          if (S.blk && S.blk.in && !S.told.blk) { S.told.blk = 1; logs.push('<b>벽돌(육지)</b>을 넣었더니 흐름이 벽돌에 막혀 <b>가장자리를 따라 방향이 바뀌어요</b>. 해안선이 해류의 길을 바꾸는 것과 같아요.'); }
        }
        if (!S.on && S.offT > 4 && S.peak > .2 && !S.told.off) { S.told.off = 1; logs.push('<b>바람을 끄자</b> 흐름이 바로 멈추지 않고 <b>천천히 느려졌어요</b>. 바람이 계속 불어야 흐름이 이어져요.'); }
        if (Object.keys(S.sides).length >= 2 && !S.told.two) { S.told.two = 1; logs.push('선풍기 자리를 바꾸니 흐름 방향도 <b>바람 방향을 따라</b> 바뀌었어요.'); }
      },
      down: function (x, y) {
        if (inB(ON, x, y)) { S.on = !S.on; if (S.on) { S.onT = 0; S.peak = 0; } else S.offT = 0; return true; }
        if (inB(CLR, x, y)) { S.pcs = pieces(); return true; }
        var f = fanXY(); if (Math.hypot(x - f[0], y - f[1]) < 52) { S.drag = { fan: 1 }; return true; }
        if (S.blk && Math.hypot(x - S.blk.x, y - S.blk.y) < 66) { S.drag = { blk: 1 }; return true; }
        if (!S.blk && inB(TRAY, x, y)) { S.blk = { x: x, y: y, in: false }; S.drag = { blk: 1 }; return true; }
        for (var i = S.pcs.length - 1; i >= 0; i--) { var p = S.pcs[i]; if (Math.hypot(x - (TX + p.x * CS), y - (TY + p.y * CS)) < 26) { S.drag = { p: p }; return true; } }
        return false;
      },
      move: function (x, y) {
        var d = S.drag; if (!d) return;
        if (d.fan) { /* 가장 가까운 변에 붙임 */
          var dl = [Math.abs(y - TY), Math.abs(x - (TX + TW)), Math.abs(y - (TY + TH)), Math.abs(x - TX)], s = dl.indexOf(Math.min.apply(null, dl));
          var q = s === 0 || s === 2 ? (x - TX) / TW : (y - TY) / TH; if (s !== S.side) { S.onT = 0; } S.side = s; S.pos = cl(q, .12, .88); S.moved = true; }
        else if (d.blk) { S.blk.x = x; S.blk.y = y; }
        else if (d.p) { if (inTank(x, y)) { d.p.x = (x - TX) / CS; d.p.y = (y - TY) / CS; } }
      },
      up: function () {
        var d = S.drag; S.drag = null; if (!d) return;
        if (d.blk) { var b = S.blk; if (inTank(b.x, b.y)) { b.i = cl(Math.round((b.x - TX) / CS - 3), 2, NX - 8); b.j = cl(Math.round((b.y - TY) / CS - 2), 2, NY - 6); b.in = true; b.x = TX + (b.i + 3) * CS; b.y = TY + (b.j + 2) * CS; }
          else { S.blk = null; } buildSolid(); S.onT = Math.min(S.onT, 1); }
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        /* 물 */
        var g = c.createLinearGradient(TX, TY, TX, TY + TH); g.addColorStop(0, '#2c86c9'); g.addColorStop(1, '#1d69a8'); c.fillStyle = g; c.fillRect(TX, TY, TW, TH);
        /* 물결 무늬: 흐름을 따라 움직이는 작은 물결(흐름이 있을 때만 보임) */
        c.save(); c.beginPath(); c.rect(TX, TY, TW, TH); c.clip();
        for (var j = 1; j < NY; j += 2) for (var i = 1; i < NX; i += 2) { var q = fl.at(i + .5, j + .5), sp = Math.hypot(q[0], q[1]); if (sp < .04) continue;
          var X = TX + (i + .5) * CS, Y = TY + (j + .5) * CS, L = Math.min(16, sp * 22), ux = q[0] / sp, uy = q[1] / sp, ph = ((T * 1.4 + hash(i * 31 + j)) % 1);
          c.globalAlpha = cl(sp * 2, .15, .55) * (1 - Math.abs(ph - .5) * 1.4); c.strokeStyle = '#d7f0ff'; c.lineWidth = 2; c.beginPath(); c.moveTo(X - ux * L * (.5 - ph), Y - uy * L * (.5 - ph)); c.lineTo(X + ux * L * (ph), Y + uy * L * (ph)); c.stroke(); }
        c.globalAlpha = 1;
        /* 셀로판지 조각 (색 + 모양 번호) */
        S.pcs.forEach(function (p, n) { var X = TX + p.x * CS, Y = TY + p.y * CS; c.save(); c.translate(X, Y); c.rotate(p.a); c.globalAlpha = .82; c.fillStyle = PCOL[p.k]; c.fillRect(-11, -8, 22, 16); c.globalAlpha = 1; c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.5; c.strokeRect(-11, -8, 22, 16); c.restore(); });
        c.restore();
        c.strokeStyle = '#cfd8e3'; c.lineWidth = 6; c.strokeRect(TX - 3, TY - 3, TW + 6, TH + 6);
        /* 벽돌 */
        if (S.blk) { var b = S.blk, bw = 6 * CS, bh = 4 * CS; c.fillStyle = '#8a6a4a'; rr(c, b.x - bw / 2, b.y - bh / 2, bw, bh, 6); c.fill(); c.strokeStyle = '#3a2a1a'; c.lineWidth = 2; c.stroke();
          for (var r = 1; r < 4; r++) { c.beginPath(); c.moveTo(b.x - bw / 2, b.y - bh / 2 + r * bh / 4); c.lineTo(b.x + bw / 2, b.y - bh / 2 + r * bh / 4); c.stroke(); }
          txt(c, '벽돌(육지)', b.x, b.y + 7, '#fff', 18, 'center', 800); }
        /* 선풍기 */
        var f = fanXY(), d = fanDir(), ang = Math.atan2(d[1], d[0]);
        c.save(); c.translate(f[0], f[1]); c.rotate(ang);
        c.fillStyle = '#3a3a3c'; rr(c, -46, -40, 22, 80, 6); c.fill();
        c.fillStyle = S.on ? '#e5e5ea' : '#aeaeb2'; c.beginPath(); c.arc(-20, 0, 34, 0, TAU); c.fill(); c.strokeStyle = '#48484a'; c.lineWidth = 3; c.stroke();
        for (var bl = 0; bl < 3; bl++) { var aa = (S.on ? T * 14 : 0) + bl * TAU / 3; c.fillStyle = 'rgba(80,90,100,.85)'; c.beginPath(); c.ellipse(-20 + Math.cos(aa) * 15, Math.sin(aa) * 15, 15, 7, aa, 0, TAU); c.fill(); }
        c.fillStyle = '#2c2c2e'; c.beginPath(); c.arc(-20, 0, 6, 0, TAU); c.fill(); c.restore();
        if (S.on) { c.save(); c.globalAlpha = .55; for (var w2 = 0; w2 < 3; w2++) { var o = (T * 1.6 + w2 / 3) % 1, sx = f[0] + d[0] * (26 + o * 120), sy = f[1] + d[1] * (26 + o * 120);
          c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(sx - d[0] * 20 - d[1] * (w2 - 1) * 26, sy - d[1] * 20 - d[0] * (w2 - 1) * 26); c.lineTo(sx - d[1] * (w2 - 1) * 26, sy - d[0] * (w2 - 1) * 26); c.stroke(); } c.restore();
          tagBox(c, '바람', f[0] + d[0] * 90 + d[1] * 60, f[1] + d[1] * 90 + d[0] * 60, '#fff', 18); }
        if (!S.moved && !S.on) tagBox(c, '선풍기를 끌어 수조 둘레로 옮겨요', f[0] + 250, f[1] + 8, '#ffd60a', 18);
        /* 오른쪽 조작 */
        btn(c, ON, S.on ? '바람 끄기' : '바람 켜기', S.on, 26);
        txt(c, S.on ? '바람이 부는 중' : (fl.speed() > .03 ? '바람 꺼짐 · 물은 아직 흐름' : '바람 꺼짐'), ON.x + ON.w / 2, ON.y + 108, S.on ? '#ffd60a' : '#c7c7cc', 20, 'center', 800);
        /* 흐름 빠르기 막대 (숫자 없이) */
        txt(c, '물 흐름의 빠르기', ON.x, ON.y + 156, '#c7c7cc', 18, 'left', 800);
        c.fillStyle = 'rgba(255,255,255,.12)'; rr(c, ON.x, ON.y + 168, ON.w, 22, 11); c.fill();
        c.fillStyle = '#64d2ff'; rr(c, ON.x, ON.y + 168, Math.max(6, ON.w * cl(S.spd / .45, 0, 1)), 22, 11); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.35)'; c.setLineDash([8, 6]); c.lineWidth = 2; rr(c, TRAY.x, TRAY.y, TRAY.w, TRAY.h, 14); c.stroke(); c.setLineDash([]);
        txt(c, S.blk ? '벽돌을 밖으로 끌면 빠져요' : '벽돌을 수조에 끌어 넣어요', TRAY.x + TRAY.w / 2, TRAY.y + TRAY.h - 16, '#c7c7cc', 17, 'center', 700);
        if (!S.blk) { c.fillStyle = '#8a6a4a'; rr(c, TRAY.x + 90, TRAY.y + 26, 120, 80, 6); c.fill(); c.strokeStyle = '#3a2a1a'; c.lineWidth = 2; c.stroke(); txt(c, '벽돌(육지)', TRAY.x + 150, TRAY.y + 72, '#fff', 18, 'center', 800); }
        btn(c, CLR, '셀로판지 다시 놓기', false, 20);
        txt(c, '수조를 위에서 본 모습 · 셀로판지도 끌어 옮겨요', 24, H - 14, 'rgba(255,255,255,.7)', 17, 'left', 700);
        txt(c, '모형 실험 · 실제 바다와 크기·조건이 달라요', W - 24, H - 14, 'rgba(255,255,255,.5)', 15, 'right', 700);
      }
    };
    return core;
  }

  /* =====================================================================
     실험 ② 북태평양에 바람 불기 (실제 해안선 · 자전 없는 단순 모형)
     ===================================================================== */
  var GLON0 = 110, GLON1 = 256, GLAT0 = 0, GLAT1 = 60, GD = 2, GNX = 73, GNY = 30;
  var GSOLID = null;
  function gyreSolid() {
    if (GSOLID) return GSOLID; var s = new Uint8Array(GNX * GNY);
    for (var j = 0; j < GNY; j++) for (var i = 0; i < GNX; i++) {
      var lon = GLON0 + (i + .5) * GD, lat = GLAT1 - (j + .5) * GD, L = isLand(lon, lat);
      /* 모형에서 막은 곳: 적도 아래·위쪽 가장자리, 둘레 바다(동중국해·황해·동해·오호츠크해·베링해), 필리핀·인도네시아 쪽 */
      if (lat < 3 || lat > 57 || (lon < 121 && lat > 20) || (lon < 142 && lat > 33.5) || (lon < 165 && lat > 45) || (lat > 52 && lon < 205) || (lon < 125 && lat < 20)) L = true;
      s[j * GNX + i] = L ? 1 : 0;
    }
    return (GSOLID = s);
  }
  /* 바람의 힘(동쪽 +): 저위도 띠 값과 중위도 띠 값이 30° 근처에서 부드럽게 이어지고, 남북 벽 가까이에서 줄어듦 */
  function sstep(x) { x = cl(x, 0, 1); return x * x * (3 - 2 * x); }
  function windShape(lat, wt, ww) { var s = sstep((lat - 24) / 12); return sstep((lat - 2) / 8) * sstep((58 - lat) / 8) * (wt * (1 - s) + ww * s); }
  function createGyre() {
    var m = Map(20, 66, 1080, GLON0, GLON1, GLAT0, GLAT1);   /* 높이 약 543 → 아래 끝 609 */
    var REC = { x: 20, y: 676, w: 250, h: 60 }, REV = { x: 286, y: 676, w: 330, h: 60 };
    var solid = gyreSolid(), fx = new Float32Array(GNX * GNY), fy = new Float32Array(GNX * GNY), fl = Fluid(GNX, GNY, solid);
    var S, logs = [], T = 0, PN = 520;
    var HAND = [{ k: 'wt', lat: 22, lab: '저위도 바람' }, { k: 'ww', lat: 50.5, lab: '중위도 바람' }], HX = m.px(186), HL = 150;
    function spawn(p) { for (var n = 0; n < 40; n++) { var lon = GLON0 + 2 + Math.random() * (GLON1 - GLON0 - 4), lat = 4 + Math.random() * 52, i = Math.floor((lon - GLON0) / GD), j = Math.floor((GLAT1 - lat) / GD); if (!solid[j * GNX + i]) { p.lon = lon; p.lat = lat; p.age = 0; p.life = 6 + Math.random() * 8; p.h = []; return; } } }
    function reset() { S = { wt: 0, ww: 0, drag: null, recs: [], rev: false, revT: 0, seen: {}, pat: {} }; fl.clear(); S.ps = []; for (var i = 0; i < PN; i++) { var p = {}; spawn(p); p.age = Math.random() * p.life; S.ps.push(p); } }
    reset();
    function g2(lon, lat) { return [(lon - GLON0) / GD, (GLAT1 - lat) / GD]; }
    /* 생긴 흐름 재기: 가운데 경도(160~214°)에서 남쪽부터 u 를 더한 값(흐름 함수)이 가장 큰/작은 곳, 서쪽·동쪽 가장자리의 남북 흐름 */
    function measure() {
      var psi = 0, mx = 0, mn = 0, w = 0, e = 0, nw = 0, ne = 0, j, i, k;
      for (j = GNY - 1; j >= 0; j--) { var su = 0, n = 0; for (i = 25; i <= 52; i++) { k = j * GNX + i; if (!solid[k]) { su += fl.u[k]; n++; } } psi -= (n ? su / n : 0); mx = Math.max(mx, psi); mn = Math.min(mn, psi); }
      for (j = 5; j < 20; j++) { var lat = GLAT1 - (j + .5) * GD; if (lat < 18 || lat > 46) continue;
        for (i = 1; i < GNX; i++) { k = j * GNX + i; if (!solid[k] && solid[k - 1]) { w -= fl.v[k] + fl.v[k + 1]; nw++; break; } }
        for (i = GNX - 2; i > 0; i--) { k = j * GNX + i; if (!solid[k] && solid[k + 1]) { e -= fl.v[k] + fl.v[k - 1]; ne++; break; } } }
      return { cw: mx, ccw: -mn, west: nw ? w / nw : 0, east: ne ? e / ne : 0, sp: fl.speed() };
    }
    function wWord(v) { var a = Math.abs(v); if (a < .12) return '없음'; return (v < 0 ? '동 → 서' : '서 → 동') + (a > .66 ? '(강)' : a > .33 ? '(보통)' : '(약)'); }
    function result(r) {
      var big = Math.max(r.cw, r.ccw);
      if (r.sp < .02 || big < 2.6 * (Math.abs(S.wt) + Math.abs(S.ww))) return { k: 'none', s: '큰 순환이 <b>거의 생기지 않아요</b>' + (Math.abs(S.wt) + Math.abs(S.ww) > .2 ? ' (물이 한쪽으로 밀려 쌓일 뿐이에요)' : '') };
      var cw = r.cw >= r.ccw, wv = r.west > .01 ? '북쪽' : r.west < -.01 ? '남쪽' : '', ev = r.east > .01 ? '북쪽' : r.east < -.01 ? '남쪽' : '';
      return { k: cw ? 'cw' : 'ccw', s: '<b>' + (cw ? '시계 방향' : '시계 반대 방향') + '</b>으로 크게 돌아요' + (wv && ev ? ' · 서쪽 가장자리는 ' + wv + '으로, 동쪽 가장자리는 ' + ev + '으로' : '') };
    }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: S.rev ? 10 + S.recs.length : Math.min(9, S.recs.length) }; },
      step: function (dt) {
        T += dt; if (S.rev) S.revT = Math.min(1, S.revT + dt / 1.5);
        for (var j = 0; j < GNY; j++) { var lat = GLAT1 - (j + .5) * GD, f = windShape(lat, S.wt, S.ww) * .11; for (var i = 0; i < GNX; i++) fx[j * GNX + i] = f; }
        var sub = 2, h = Math.min(dt, .05) * 3.2 / sub; for (var n = 0; n < sub; n++) fl.step(h, fx, fy, .045, 22);
        var sp = Math.min(dt, .05) * 3.2 * GD;
        S.ps.forEach(function (p) { var q = g2(p.lon, p.lat), v = fl.at(q[0], q[1]); p.h.push([p.lon, p.lat]); if (p.h.length > 7) p.h.shift();
          p.lon += v[0] * sp; p.lat -= v[1] * sp; p.age += dt; var gi = Math.floor((p.lon - GLON0) / GD), gj = Math.floor((GLAT1 - p.lat) / GD);
          if (p.age > p.life || gi < 0 || gj < 0 || gi >= GNX || gj >= GNY || solid[gj * GNX + gi]) spawn(p); });
      },
      down: function (x, y) {
        if (inB(REC, x, y)) { if (Math.abs(S.wt) < .12 && Math.abs(S.ww) < .12) { logs.push('먼저 바람 손잡이를 끌어 바람을 불어요.'); return true; }
          var r = measure(), o = result(r), key = (S.wt < -.12 ? 'W' : S.wt > .12 ? 'E' : '0') + (S.ww < -.12 ? 'W' : S.ww > .12 ? 'E' : '0');
          if (r.sp < .05 && o.k !== 'none') { logs.push('바닷물이 아직 움직이기 시작하는 중이에요. 조금 기다렸다가 기록해요.'); return true; }
          S.recs.push({ wt: S.wt, ww: S.ww, k: o.k }); S.pat[key] = 1;
          logs.push('저위도 바람 <b>' + wWord(S.wt) + '</b> · 중위도 바람 <b>' + wWord(S.ww) + '</b> → ' + o.s);
          if (!S.rev && S.recs.length >= 3 && Object.keys(S.pat).length >= 2 && !S.told) { S.told = 1; logs.push('바람 배치를 바꿔 가며 기록했어요. [실제 바람과 해류 보기]를 눌러 실제 북태평양과 비교해요.'); }
          return true; }
        if (inB(REV, x, y)) { if (S.recs.length < 3 || Object.keys(S.pat).length < 2) { logs.push('바람 배치를 두 가지 넘게 바꿔 세 번 넘게 기록해요.'); return true; }
          if (!S.rev) { S.rev = true; S.revT = 0; S.wt = -.85; S.ww = .85; logs.push('실제 북태평양: 저위도에는 <b>무역풍</b>(동 → 서), 중위도에는 <b>편서풍</b>(서 → 동)이 오랫동안 계속 불어요. 바닷물이 <b>시계 방향</b>으로 크게 돌아요.'); }
          return true; }
        for (var h = 0; h < 2; h++) { var Hd = HAND[h], hy = m.py(Hd.lat), tipx = HX + S[Hd.k] * HL; if (Math.abs(y - hy) < 46 && (Math.abs(x - tipx) < 56 || Math.abs(x - HX) < HL + 30)) { if (S.rev) { logs.push('실제 바람을 보는 중이에요. [처음으로]를 누르면 다시 바람을 바꿀 수 있어요.'); return true; } S.drag = Hd.k; S.seen[Hd.k] = 1; core.move(x, y); return true; } }
        return false;
      },
      move: function (x) { if (!S.drag) return; var v = cl((x - HX) / HL, -1, 1); if (Math.abs(v) < .1) v = 0; S[S.drag] = v; },
      up: function () { S.drag = null; },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        txt(c, '북태평양 (실제 해안선)', m.x, 48, '#fff', 22, 'left', 800);
        c.save(); c.beginPath(); c.rect(m.x, m.y, m.w, m.h); c.clip();
        var sg = c.createLinearGradient(0, m.y, 0, m.y + m.h); sg.addColorStop(0, '#1b5487'); sg.addColorStop(1, '#2471b3'); c.fillStyle = sg; c.fillRect(m.x, m.y, m.w, m.h);
        m.grid(c);
        /* 흐르는 물 알갱이 (꼬리 = 지나온 길) */
        c.lineCap = 'round';
        S.ps.forEach(function (p) { if (p.h.length < 2) return; var a = Math.min(1, p.age / 1.2, (p.life - p.age) / 1.2); if (a <= 0) return; c.globalAlpha = .75 * a; c.strokeStyle = '#e6f6ff'; c.lineWidth = 2.4; c.beginPath(); p.h.forEach(function (q, i) { var X = m.px(q[0]), Y = m.py(q[1]); if (i) c.lineTo(X, Y); else c.moveTo(X, Y); }); c.lineTo(m.px(p.lon), m.py(p.lat)); c.stroke(); });
        c.globalAlpha = 1;
        m.land(c);
        if (S.rev) { c.globalAlpha = S.revT; CUR.forEach(function (cu) { drawCur(c, m, cu, T, { col: '#ffd60a', lw: 6 }); });
          [[CUR[0], 192, 9.2], [CUR[1], 141, 29.5], [CUR[2], 190, 37.6], [CUR[3], 228, 33.5]].forEach(function (q) { tagBox(c, q[0].n, m.px(q[1]), m.py(q[2]), '#ffd60a', 19); }); c.globalAlpha = 1; }
        c.restore();
        c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.strokeRect(m.x, m.y, m.w, m.h);
        [0, 30, 60].forEach(function (l) { txt(c, l + '°N', m.x + 6, m.py(l) + (l === 0 ? -6 : l === 60 ? 20 : -6), 'rgba(255,255,255,.75)', 15, 'left', 800); });
        /* 30° 경계 */
        c.strokeStyle = 'rgba(255,255,255,.35)'; c.setLineDash([10, 8]); c.lineWidth = 2; c.beginPath(); c.moveTo(m.x, m.py(30)); c.lineTo(m.x + m.w, m.py(30)); c.stroke(); c.setLineDash([]);
        txt(c, '아시아', m.px(114), m.py(49), '#1e2a14', 20, 'left', 900); txt(c, '북아메리카', m.px(246), m.py(52), '#1e2a14', 20, 'center', 900);
        /* 바람 손잡이 */
        HAND.forEach(function (Hd) {
          var y = m.py(Hd.lat), v = S[Hd.k], tip = HX + v * HL;
          c.fillStyle = 'rgba(12,14,20,.55)'; rr(c, HX - HL - 30, y - 38, 2 * HL + 60, 76, 38); c.fill();
          c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(HX - HL, y); c.lineTo(HX + HL, y); c.stroke();
          var name = S.rev ? (Hd.k === 'wt' ? '무역풍' : '편서풍') : Hd.lab;
          tagBox(c, name, HX, y - 48, S.rev ? '#ffd60a' : '#fff', 18);
          if (Math.abs(v) >= .1) { var wcol = '#fff'; for (var s = 0; s < 3; s++) { var o = ((T * (.6 + Math.abs(v)) + s / 3) % 1); c.globalAlpha = .35 * (1 - Math.abs(o - .5) * 2); arrow(c, HX + (o - .5) * 2 * HL * Math.sign(v) - Math.sign(v) * 30, y + 26, HX + (o - .5) * 2 * HL * Math.sign(v) + Math.sign(v) * 10, y + 26, wcol, 3); } c.globalAlpha = 1;
            arrow(c, HX, y, tip, y, '#fff', 4 + 6 * Math.abs(v)); }
          c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(tip, y, 20, 0, TAU); c.fill(); c.strokeStyle = '#2a1a00'; c.lineWidth = 3; c.stroke();
          c.fillStyle = '#2a1a00'; c.beginPath(); c.moveTo(tip - 13, y); c.lineTo(tip - 5, y - 7); c.lineTo(tip - 5, y + 7); c.fill(); c.beginPath(); c.moveTo(tip + 13, y); c.lineTo(tip + 5, y - 7); c.lineTo(tip + 5, y + 7); c.fill();
          if (!S.seen[Hd.k] && !S.rev) tagBox(c, '노란 손잡이를 옆으로 끌어요', HX, y + 62, '#ffd60a', 17);
        });
        btn(c, REC, '기록하기 · ' + S.recs.length + '번', Math.abs(S.wt) + Math.abs(S.ww) > .2 && !S.rev, 22, S.rev);
        btn(c, REV, S.rev ? '실제 바람과 해류 보는 중' : '실제 바람과 해류 보기', S.rev, 22, !S.rev && (S.recs.length < 3 || Object.keys(S.pat).length < 2));
        txt(c, '자전 없는 단순 모형 · 빠르기·폭은 과장', W - 22, 700, 'rgba(255,255,255,.55)', 15, 'right', 700);
        txt(c, '흰 꼬리 = 바닷물이 지나온 길', W - 22, 726, 'rgba(255,255,255,.55)', 15, 'right', 700);
      }
    };
    return core;
  }

  /* =====================================================================
     실험 ③ 해류 따라 수온 재기 · 난류와 한류 붙이기
     ===================================================================== */
  function createWarm() {
    var m = Map(20, 70, 1080, 112, 254, 8, 58);   /* 높이 약 464 → 아래 끝 534 */
    var REC = { x: 20, y: 676, w: 230, h: 60 }, REV = { x: 268, y: 676, w: 290, h: 60 };
    var TH0 = { x: 1040, y: 640 }, CARD0 = [{ k: '난류', x: 700, y: 640 }, { k: '한류', x: 880, y: 640 }];
    var SLOT = { kur: [136, 30.3], cal: [237.5, 33.8] };
    var S, logs = [], T = 0, fieldC = null;
    function reset() { S = { tx: TH0.x, ty: TH0.y, drag: null, seen: false, recs: [], rev: false, revT: 0, cards: CARD0.map(function (q) { return { k: q.k, x: q.x, y: q.y, at: null }; }) }; }
    reset();
    function side(lon, lat) { return lon < 150 && lat > 22 ? 'w' : lon > 215 && lat > 22 ? 'e' : ''; }
    function ready() { var w = S.recs.filter(function (r) { return r.s === 'w' && r.lat >= 25 && r.lat <= 45; }), e = S.recs.filter(function (r) { return r.s === 'e' && r.lat >= 25 && r.lat <= 45; });
      for (var i = 0; i < w.length; i++) for (var j = 0; j < e.length; j++) if (Math.abs(w[i].lat - e[j].lat) <= 4) return [w[i], e[j]]; return null; }
    function thSea() { var lon = m.lon(S.tx), lat = m.lat(S.ty - 52); return { lon: lon, lat: lat, ok: lon > 112 && lon < 254 && lat > 8 && lat < 58 && !isLand(lon, lat) }; }
    function field(c) {
      if (!fieldC) { fieldC = document.createElement('canvas'); fieldC.width = 284; fieldC.height = 100; var g = fieldC.getContext('2d');
        for (var j = 0; j < 100; j++) for (var i = 0; i < 284; i++) { g.fillStyle = tcol(sst(112 + (i + .5) * .5, 58 - (j + .5) * .5)); g.fillRect(i, j, 1, 1); } }
      c.imageSmoothingEnabled = true; c.drawImage(fieldC, m.x, m.y, m.w, m.h);
      c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2; var st = 2;
      [5, 10, 15, 20, 25].forEach(function (lv) { c.beginPath();
        for (var la = 58; la > 8; la -= st) for (var lo = 112; lo < 254; lo += st) {
          var v = [sst(lo, la) - lv, sst(lo + st, la) - lv, sst(lo + st, la - st) - lv, sst(lo, la - st) - lv], P = [[lo, la], [lo + st, la], [lo + st, la - st], [lo, la - st]], ed = [];
          for (var e = 0; e < 4; e++) { var a = v[e], b = v[(e + 1) % 4]; if ((a < 0) !== (b < 0)) { var f = a / (a - b), A = P[e], B = P[(e + 1) % 4]; ed.push([A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f]); } }
          if (ed.length >= 2) { c.moveTo(m.px(ed[0][0]), m.py(ed[0][1])); c.lineTo(m.px(ed[1][0]), m.py(ed[1][1])); }
        } c.stroke(); });
      /* 등수온선 이름: 경도 185° 에서 그 수온이 되는 위도 */
      [5, 10, 15, 20, 25].forEach(function (lv) { var a = 8, b = 58; for (var n = 0; n < 30; n++) { var mid = (a + b) / 2; if (sst(185, mid) > lv) a = mid; else b = mid; } if (a > 9 && a < 57) tagBox(c, lv + ' °C', m.px(185), m.py(a) + 6, '#fff', 15); });
    }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { var n = S.recs.length; return { n: S.rev ? 10 + S.cards.filter(function (q) { return q.ok; }).length : Math.min(9, n) }; },
      step: function (dt) { T += dt; if (S.rev) S.revT = Math.min(1, S.revT + dt / 1.2); },
      down: function (x, y) {
        if (inB(REC, x, y)) { var q = thSea(); if (!S.seen) { logs.push('먼저 수온계를 끌어 바다 위에 놓아요.'); return true; }
          if (!q.ok) { logs.push('수온계 끝을 바다 위에 놓아요.'); return true; }
          var t = sst(q.lon, q.lat), s = side(q.lon, q.lat); S.recs.push({ lon: q.lon, lat: q.lat, t: t, s: s });
          logs.push('<b>' + latWord(q.lat) + '</b> · ' + (s === 'w' ? '서쪽(아시아 가까이)' : s === 'e' ? '동쪽(북아메리카 가까이)' : '먼바다') + ' → 수온 <b>' + t.toFixed(1) + ' °C</b>');
          var pr = ready(); if (pr && !S.told) { S.told = 1; var lw = latWord(pr[0].lat) === latWord(pr[1].lat) ? latWord(pr[0].lat) : latWord(pr[0].lat) + '·' + latWord(pr[1].lat); logs.push('같은 위도(' + lw + ')의 서쪽은 <b>' + pr[0].t.toFixed(1) + ' °C</b>, 동쪽은 <b>' + pr[1].t.toFixed(1) + ' °C</b>예요. [수온 지도 보기]를 눌러요.'); }
          return true; }
        if (inB(REV, x, y)) { if (!ready()) { logs.push('위도 25~45° 사이에서 서쪽(일본 근처)과 동쪽(북아메리카 근처)을 비슷한 위도로 하나씩 재요.'); return true; }
          if (!S.rev) { S.rev = true; S.revT = 0; logs.push('수온 지도(예시값): 같은 위도라도 <b>서쪽이 따뜻하고 동쪽이 차가워요</b>. 노란 길 두 개에 「난류」「한류」 카드를 끌어 붙여요.'); } return true; }
        for (var i = S.cards.length - 1; i >= 0; i--) { var cd = S.cards[i]; if (S.rev && !cd.ok && Math.abs(x - cd.x) < 70 && Math.abs(y - cd.y) < 36) { S.drag = { card: cd }; cd.at = null; return true; } }
        if (Math.hypot(x - S.tx, y - S.ty) < 46 || Math.hypot(x - S.tx, y - (S.ty - 52)) < 30) { S.drag = { th: 1 }; return true; }
        return false;
      },
      move: function (x, y) { var d = S.drag; if (!d) return; if (d.th) { S.tx = cl(x, 30, W - 30); S.ty = cl(y, 120, H - 40); S.seen = true; } else { d.card.x = x; d.card.y = y; } },
      up: function () {
        var d = S.drag; S.drag = null; if (!d || !d.card) return; var cd = d.card, best = null, bd = 80;
        Object.keys(SLOT).forEach(function (k) { var X = m.px(SLOT[k][0]), Y = m.py(SLOT[k][1]), dd = Math.hypot(cd.x - X, cd.y - Y); if (dd < bd) { bd = dd; best = k; } });
        var home = CARD0.filter(function (q) { return q.k === cd.k; })[0];
        if (!best) { cd.x = home.x; cd.y = home.y; return; }
        var good = (best === 'kur' && cd.k === '난류') || (best === 'cal' && cd.k === '한류');
        if (good) { cd.ok = true; cd.x = m.px(SLOT[best][0]); cd.y = m.py(SLOT[best][1]);
          logs.push(best === 'kur' ? '<b>쿠로시오 해류 = 난류</b>: 저위도의 따뜻한 바닷물을 고위도로 날라요. 그래서 같은 위도의 주변 바다보다 따뜻해요.' : '<b>캘리포니아 해류 = 한류</b>: 고위도의 차가운 바닷물을 저위도로 날라요. 그래서 같은 위도의 주변 바다보다 차가워요.');
          if (S.cards.every(function (q) { return q.ok; })) logs.push('두 해류를 모두 맞게 붙였어요. 난류와 한류는 <b>어느 쪽에서 어느 쪽으로 흐르는지</b>로 구분해요.'); }
        else { cd.x = home.x; cd.y = home.y; logs.push('힌트: 이 해류는 ' + (best === 'kur' ? '적도 쪽(저위도)에서 북쪽(고위도)으로' : '북쪽(고위도)에서 적도 쪽(저위도)으로') + ' 흘러요. 같은 위도에서 잰 수온도 떠올려 봐요.'); }
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        txt(c, S.rev ? '북태평양 해수면 수온 (예시값)' : '북태평양 (실제 해안선)', m.x, 50, '#fff', 22, 'left', 800);
        c.save(); c.beginPath(); c.rect(m.x, m.y, m.w, m.h); c.clip();
        c.fillStyle = '#1f5f9e'; c.fillRect(m.x, m.y, m.w, m.h);
        if (S.rev) { c.globalAlpha = S.revT; field(c); c.globalAlpha = 1; }
        m.grid(c); m.land(c);
        if (S.rev) { c.globalAlpha = S.revT; drawCur(c, m, CUR[1], T, { col: '#ffd60a', lw: 6 }); drawCur(c, m, CUR[3], T, { col: '#ffd60a', lw: 6 });
          tagBox(c, '쿠로시오 해류', m.px(150), m.py(37.6), '#ffd60a', 17); tagBox(c, '캘리포니아 해류', m.px(222), m.py(28), '#ffd60a', 17); c.globalAlpha = 1; }
        c.restore();
        c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.strokeRect(m.x, m.y, m.w, m.h);
        [10, 20, 30, 40, 50].forEach(function (l) { txt(c, l + '°N', m.x + m.w - 8, m.py(l) - 6, 'rgba(255,255,255,.7)', 14, 'right', 800); });
        /* 기록한 곳 */
        S.recs.forEach(function (r, i) { var X = m.px(r.lon), Y = m.py(r.lat); c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(X, Y, 7, 0, TAU); c.fill(); c.strokeStyle = '#000'; c.lineWidth = 2; c.stroke(); txt(c, (i + 1) + '', X, Y - 12, '#ffd60a', 15, 'center', 900); });
        /* 붙일 자리 */
        if (S.rev) Object.keys(SLOT).forEach(function (k) { var X = m.px(SLOT[k][0]), Y = m.py(SLOT[k][1]), on = S.cards.some(function (q) { return q.ok && Math.hypot(q.x - X, q.y - Y) < 2; });
          if (!on) { c.save(); c.fillStyle = 'rgba(12,14,20,.78)'; rr(c, X - 62, Y - 30, 124, 52, 12); c.fill(); c.setLineDash([6, 5]); c.strokeStyle = '#fff'; c.lineWidth = 2.5; rr(c, X - 62, Y - 30, 124, 52, 12); c.stroke(); c.restore(); txt(c, '?', X, Y + 8, '#fff', 26, 'center', 900); } });
        /* 카드 (글자 + 무늬로 구분) */
        if (S.rev) S.cards.forEach(function (cd) { var warm = cd.k === '난류'; c.fillStyle = warm ? '#d9483b' : '#2e7fc0'; rr(c, cd.x - 62, cd.y - 30, 124, 52, 12); c.fill();
          c.save(); rr(c, cd.x - 62, cd.y - 30, 124, 52, 12); c.clip(); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 3;
          if (warm) { for (var k = -70; k < 70; k += 14) { c.beginPath(); c.moveTo(cd.x + k, cd.y + 24); c.lineTo(cd.x + k + 26, cd.y - 30); c.stroke(); } } else { c.setLineDash([6, 6]); for (var k2 = -24; k2 < 26; k2 += 12) { c.beginPath(); c.moveTo(cd.x - 62, cd.y + k2); c.lineTo(cd.x + 62, cd.y + k2); c.stroke(); } }
          c.restore(); txt(c, cd.k + (cd.ok ? ' ✓' : ''), cd.x, cd.y + 6, '#fff', 24, 'center', 900); });
        else txt(c, '지도 보기 뒤에 「난류」「한류」 카드가 나와요', 580, 700, 'rgba(255,255,255,.55)', 17, 'left', 700);
        /* 수온계 */
        var q = thSea(), X0 = S.tx, Y0 = S.ty;
        c.fillStyle = '#f2f2f7'; rr(c, X0 - 10, Y0 - 52, 20, 80, 10); c.fill(); c.strokeStyle = '#636366'; c.lineWidth = 2; c.stroke();
        c.fillStyle = '#ff453a'; c.beginPath(); c.arc(X0, Y0 + 30, 14, 0, TAU); c.fill(); c.fillRect(X0 - 4, Y0 - 30, 8, 58);
        c.strokeStyle = '#ffd60a'; c.lineWidth = 2; c.beginPath(); c.arc(X0, Y0 - 52, 7, 0, TAU); c.stroke();
        if (S.seen && q.ok) tagBox(c, latWord(q.lat) + ' · ' + sst(q.lon, q.lat).toFixed(1) + ' °C', cl(X0, 160, W - 160), Y0 - 98, '#ffd60a', 19);
        else if (S.seen) tagBox(c, '바다 위에 놓아요', cl(X0, 120, W - 120), Y0 - 98, '#fff', 18);
        else tagBox(c, '수온계를 끌어 바다에 놓아요', X0 - 150, Y0 - 82, '#ffd60a', 18);
        btn(c, REC, '기록하기', S.seen && q.ok && !S.rev, 24);
        btn(c, REV, S.rev ? '수온 지도 보는 중' : '수온 지도 보기', S.rev, 22, !S.rev && !ready());
        txt(c, '수온은 예시값 · 지도의 색은 자료 표시(실제 바닷물 색 아님)', 20, 616 - 40 + 40, 'rgba(255,255,255,.55)', 15, 'left', 700);
      }
    };
    return core;
  }

  window.OC7 = { createFan: createFan, createGyre: createGyre, createWarm: createWarm, Map: Map, land360: land360, isLand: isLand, CUR: CUR, drawCur: drawCur, sst: sst, tcol: tcol, Fluid: Fluid, gyreSolid: gyreSolid, windShape: windShape, GRID: { lon0: GLON0, lat1: GLAT1, d: GD, nx: GNX, ny: GNY } };
})();
