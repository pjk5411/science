/* 수권과 해수의 순환 8차시 「해류의 역할과 단원 정리」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   OC8.createCarry : 북태평양(실제 해안선)에 부는 바람 손잡이를 끌어 바람(→ 해류)의 세기를 정하면, 해류가 저위도의 따뜻한 물을
                     고위도로, 고위도의 차가운 물을 저위도로 나르며 위도별 해수면 수온(예시값 모형)이 연속으로 변함.
                     지도 색 · 위도별 수온 그래프 · 해류가 나른 열 막대가 함께 변하고, [기록하기]로 결과가 쌓이며
                     세 번 넘게(바람 없음 · 센 바람 포함) 기록하면 [기록 비교하기]로 그래프를 겹쳐 봄.
   OC8.createDrift : 북태평양에 쓰레기(페트병·비닐봉지·부표)를 끌어 놓으면 해류를 따라 흘러가는 길이 꼬리로 남고, 지나간 해류가
                     기록에 쌓임. 세 개 넘게 서로 다른 곳에서 띄우면 [관측 자료 보기]로 해류와 「쓰레기가 많이 모이는 곳(관측)」이
                     나오고, 수거 장치를 끌어 놓을 자리를 골라 봄.
   OC8.zonal · OC8.PATCH · OC8.BRANCH · OC8.trash : 개념·정리·게임 그림용
   과학 약속 (지도서 3-3 대기 대순환으로 생기는 해수의 순환 (2) · 문제 해결하기)
   - 해류는 순환하면서 저위도의 남는 에너지를 고위도로 운반: 저위도의 에너지는 줄고 고위도의 에너지는 늚 → 에너지 재분배, 기후에 영향.
     해류의 순환이 변하면 기후가 변할 수 있음. (열은 대기도 함께 나르지만 이 모형은 바다가 나르는 몫만 봄 — 화면에 밝힘)
   - 모형: 위도 0~60°를 2.5° 칸으로 나눈 해수면 수온 T. 햇빛으로 데워지고 공간으로 식는 몫이 해류가 없을 때의 수온 T0 를 만듦
     (T0 = 30.5 − 43·sin²위도, 예시값). 해류가 이웃 칸으로 나르는 열 = K·(수온 차), K = 110 × 해류 세기(0~1).
     칸 사이로 주고받기만 하므로 바다 전체 평균 수온은 그대로(에너지를 만들거나 없애지 않고 옮기기만 함).
     세기 1 에서 적도 근처 약 28 °C · 위도 55° 약 6 °C(실제 경향과 비슷한 예시값), 해류 없음은 가정한 모습.
   - 지도 색 = 위도별 수온 + 해류 세기 × (쿠로시오 길 따뜻함 · 캘리포니아 해류 길 차가움, 7차시와 같은 약속). 색은 자료 표시.
   - 바다 쓰레기: 해류를 따라 이동함(관찰). 북태평양 순환 가운데 쪽에 쓰레기가 많이 모이는 것은 관측 사실로만 보여 주고,
     모이는 까닭(지구 자전)은 다루지 않음. 이 모형은 해류를 따라 흐르게만 하고 가운데로 끌어 모으지 않음(화면에 밝힘).
   - 쓰레기 흐름 모형: 가장 가까운 해류 길의 방향으로 흐르고, 길에서 멀수록 느림. 육지에 닿으면 바닷가에 멈춤. 빨리 감기(과장).
   - 이 차시에서 다루지 않음: 지구 자전·에크만 수송·심층 순환·엘니뇨 계산, 영화 속 과장된 기후 이야기.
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
  function O7() { return window.OC7; }
  function latWord(l) { var a = Math.round(Math.abs(l)); return a === 0 ? '적도' : (l > 0 ? '북위 ' : '남위 ') + a + '°'; }
  function sea(c, m, t) { var g = c.createLinearGradient(0, m.y, 0, m.y + m.h); g.addColorStop(0, '#174f86'); g.addColorStop(1, '#1d6aa8'); c.fillStyle = g; c.fillRect(m.x, m.y, m.w, m.h);
    for (var j = 0; j < 10; j++) { c.strokeStyle = 'rgba(255,255,255,' + (.04 + .02 * (j % 3)) + ')'; c.lineWidth = 2; c.beginPath(); for (var X = m.x; X <= m.x + m.w; X += 16) { var yy = m.y + 18 + j * m.h / 10 + Math.sin(X * .012 + t * (.5 + .05 * j) + j) * 5; if (X > m.x) c.lineTo(X, yy); else c.moveTo(X, yy); } c.stroke(); } }

  /* =====================================================================
     위도별 수온 모형 (해류가 열을 나름)
     ===================================================================== */
  var NZ = 25, DZ = 2.5, KMAX = 110;
  function T0(lat) { var s = Math.sin(lat * D2R); return 30.5 - 43 * s * s; }
  function Zonal() {
    var T = new Float64Array(NZ), T0a = new Float64Array(NZ), F = new Float64Array(NZ + 1), i;
    for (i = 0; i < NZ; i++) T0a[i] = T[i] = T0(i * DZ);
    var Z = {
      T: T, s: 0,
      reset: function () { for (var i = 0; i < NZ; i++) T[i] = T0a[i]; Z.s = 0; },
      /* dt: 모형 시간 (1 = 해류 없을 때 제자리 수온으로 돌아가는 빠르기) */
      step: function (dt) {
        var K = KMAX * Z.s, n = Math.max(1, Math.ceil(dt / .01)), h = dt / n, i, k;
        for (k = 0; k < n; k++) {
          F[0] = F[NZ] = 0;                                     /* 적도·북위 60° 바깥으로는 주고받지 않음 */
          for (i = 1; i < NZ; i++) F[i] = K * (T[i - 1] - T[i]) / (DZ * DZ);   /* i−1 → i 로 가는 열 */
          for (i = 0; i < NZ; i++) T[i] += h * ((T0a[i] - T[i]) + F[i] - F[i + 1]);
        }
      },
      at: function (lat) { var u = cl(lat / DZ, 0, NZ - 1.0001), i = Math.floor(u), f = u - i; return T[i] * (1 - f) + T[i + 1] * f; },
      mean: function () { var s = 0; for (var i = 0; i < NZ; i++) s += T[i]; return s / NZ; },
      flux: function (lat) { var i = Math.round(lat / DZ); return KMAX * Z.s * (T[i - 1] - T[i]) / (DZ * DZ); }
    };
    return Z;
  }
  /* 세기 s 에서 오래 지난 뒤의 모습 (정리 카드·게임 그림용) */
  function zonal(s) { var Z = Zonal(); Z.s = s; for (var k = 0; k < 40; k++) Z.step(.5); return Z; }
  function show(t) { return Math.max(-1.8, t); }

  /* 해류 길 따라 같은 위도의 주변보다 따뜻함·차가움 (7차시 sst 와 같은 약속) */
  function segD(px, py, ax, ay, bx, by) { var dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, u = L ? cl(((px - ax) * dx + (py - ay) * dy) / L, 0, 1) : 0; return Math.hypot(px - ax - u * dx, py - ay - u * dy); }
  function pathD(p, lon, lat) { var d = 1e9; for (var i = 1; i < p.length; i++) d = Math.min(d, segD(lon, lat, p[i - 1][0], p[i - 1][1], p[i][0], p[i][1])); return d; }
  function anom(lon, lat) {
    var C = O7().CUR, dk = pathD(C[1].p, lon, lat), dc = pathD(C[3].p, lon, lat), a = 0;
    if (lat > 18) a += 3 * Math.exp(-dk * dk / (2 * 3.2 * 3.2)) * cl((lat - 18) / 8, 0, 1);
    if (lat > 22) a -= 3.5 * Math.exp(-dc * dc / (2 * 3.6 * 3.6)) * cl((lat - 22) / 6, 0, 1);
    return a;
  }

  /* =====================================================================
     실험 ① 해류가 열을 나르면
     ===================================================================== */
  function createCarry() {
    var o7 = O7(), m = o7.Map(20, 66, 742, 112, 254, 0, 60);      /* 높이 약 383 → 아래 끝 449 */
    var GX = 812, GW = 286, TMIN = -4, TMAX = 32;                 /* 오른쪽 그래프: 가로 = 수온, 세로 = 지도와 같은 위도 */
    var REC = { x: 20, y: 676, w: 230, h: 60 }, REV = { x: 268, y: 676, w: 300, h: 60 };
    var HX0 = m.px(150), HX1 = m.px(236), HY = m.py(46);
    var GLON = [], GN = 96, GM = 40, AN = null, img = null, imgS = -1, Z = Zonal();
    var S, logs = [], T = 0, MK = ['●', '▲', '■', '◆', '★'], DASH = [[10, 7], [3, 6], [16, 6, 3, 6], [22, 8], [6, 4]];
    function reset() { Z.reset(); S = { s: 0, seen: false, drag: false, recs: [], rev: false, revT: 0, par: [] }; for (var i = 0; i < 46; i++) S.par.push({ u: i / 46 + Math.random() * .01 }); }
    reset();
    function word(s) { return s < .05 ? '바람 없음' : s < .35 ? '약한 바람' : s < .7 ? '보통 바람' : '센 바람'; }
    function gx(t) { return GX + (cl(t, TMIN, TMAX) - TMIN) / (TMAX - TMIN) * GW; }
    /* 지도 색 (자료 표시): 작은 그림에 칠한 뒤 늘림 */
    function paint(c) {
      if (!AN) { AN = new Float32Array(GN * GM); for (var j = 0; j < GM; j++) for (var i = 0; i < GN; i++) { var lo = 112 + (i + .5) * 142 / GN, la = 60 - (j + .5) * 60 / GM; AN[j * GN + i] = o7.isLand(lo, la) ? NaN : anom(lo, la); } }
      if (!img) { img = document.createElement('canvas'); img.width = GN; img.height = GM; }
      var g = img.getContext('2d'), id = g.createImageData(GN, GM), d = id.data;
      for (var j = 0; j < GM; j++) { var tz = Z.at(60 - (j + .5) * 60 / GM); for (var i = 0; i < GN; i++) { var a = AN[j * GN + i], k = (j * GN + i) * 4; if (a !== a) { d[k + 3] = 0; continue; }
        var col = o7.tcol(show(tz + S.s * a)).match(/\d+/g); d[k] = +col[0]; d[k + 1] = +col[1]; d[k + 2] = +col[2]; d[k + 3] = 255; } }
      g.putImageData(id, 0, 0); c.imageSmoothingEnabled = true; c.drawImage(img, m.x, m.y, m.w, m.h);
    }
    /* 고리를 도는 물 알갱이: 따뜻한 물(빨강·원)은 쿠로시오 → 북태평양 해류로, 차가운 물(파랑·네모)은 캘리포니아 해류로 */
    var LOOP = null;
    function loop() { if (LOOP) return LOOP; var P = []; o7.CUR.forEach(function (cu) { cu.p.forEach(function (q, i) { if (i || !P.length) P.push(q); }); });
      var L = [0]; for (var i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); LOOP = { P: P, L: L, tot: L[L.length - 1] }; return LOOP; }
    function along(u) { var Lp = loop(), d = (u % 1) * Lp.tot, i = 1; while (i < Lp.L.length - 1 && Lp.L[i] < d) i++; var f = (d - Lp.L[i - 1]) / (Lp.L[i] - Lp.L[i - 1] || 1), a = Lp.P[i - 1], b = Lp.P[i]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }
    function waterT(u) { /* 고리 위 물의 온도 느낌: 북적도에서 데워지고 고위도에서 식음 → 쿠로시오 구간이 가장 따뜻, 캘리포니아 구간이 가장 차가움 */
      var q = along(u); return Z.at(q[1]) + S.s * anom(q[0], q[1]) * 1.6; }
    function ready() { var lo = S.recs.some(function (r) { return r.s < .1; }), hi = S.recs.some(function (r) { return r.s > .6; }); return S.recs.length >= 3 && lo && hi; }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: S.rev ? 10 + S.recs.length : Math.min(9, S.recs.length) }; },
      step: function (dt) { T += dt; Z.s = S.s; Z.step(Math.min(.06, dt) * 1.3);
        var v = .022 * S.s; S.par.forEach(function (p) { p.u = (p.u + v * dt) % 1; });
        if (S.rev) S.revT = Math.min(1, S.revT + dt / 1.2); },
      down: function (x, y) {
        if (inB(REC, x, y)) { if (!S.seen) { logs.push('먼저 노란 바람 손잡이를 끌어 보아요.'); return true; }
          if (S.recs.length >= 5) { logs.push('기록은 다섯 개까지예요. [처음으로]를 누르면 다시 할 수 있어요.'); return true; }
          var r = { s: S.s, a: show(Z.at(2.5)), b: show(Z.at(55)), mean: Z.mean(), prof: Array.prototype.slice.call(Z.T), k: S.recs.length };
          S.recs.push(r);
          logs.push(MK[r.k] + ' <b>' + word(r.s) + '</b> → 적도 근처 <b>' + r.a.toFixed(1) + ' °C</b> · 북위 55° <b>' + r.b.toFixed(1) + ' °C</b> · 차이 <b>' + (r.a - r.b).toFixed(1) + ' °C</b> · 전체 평균 ' + r.mean.toFixed(1) + ' °C');
          if (ready() && !S.told) { S.told = 1; logs.push('바람 없음과 센 바람을 모두 기록했어요. [기록 비교하기]를 눌러요.'); }
          return true; }
        if (inB(REV, x, y)) { if (!ready()) { logs.push('바람 없음과 센 바람을 포함해 세 번 넘게 기록해요.'); return true; }
          if (!S.rev) { S.rev = true; S.revT = 0; var lo = S.recs.filter(function (r) { return r.s < .1; })[0], hi = S.recs.filter(function (r) { return r.s > .6; }).pop();
            logs.push('비교: 해류가 셀수록 적도 근처는 <b>' + (lo.a - hi.a).toFixed(1) + ' °C 낮아지고</b>, 북위 55°는 <b>' + (hi.b - lo.b).toFixed(1) + ' °C 높아졌어요</b>. 전체 평균은 거의 그대로예요. 해류는 열을 만들지 않고 <b>옮겨요</b>.'); }
          return true; }
        if (Math.hypot(x - (HX0 + (HX1 - HX0) * S.s), y - HY) < 48) { S.drag = true; S.seen = true; return true; }
        return false;
      },
      move: function (x) { if (S.drag) S.s = cl((x - HX0) / (HX1 - HX0), 0, 1); },
      up: function () { S.drag = false; },
      draw: function (c) {
        c.save(); rr(c, 0, 0, W, H, 18); c.clip(); c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        txt(c, '북태평양 해수면 수온 (예시값 모형)', 20, 44, '#fff', 24, 'left', 800);
        c.save(); c.beginPath(); c.rect(m.x, m.y, m.w, m.h); c.clip();
        if (S.seen) paint(c); else sea(c, m, T);
        m.grid(c); m.land(c, '#5e7346', 'rgba(20,30,15,.6)'); c.restore();
        c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.strokeRect(m.x, m.y, m.w, m.h);
        [0, 30, 60].forEach(function (l) { txt(c, l + '°N', m.x + 8, m.py(l) + (l === 60 ? 22 : -6), 'rgba(255,255,255,.85)', 16, 'left', 800); });
        /* 물 알갱이 (세기에 따라 빨라짐 · 바람이 없으면 멈춤) */
        if (S.seen && S.s > .02) S.par.forEach(function (p) { var q = along(p.u), X = m.px(q[0]), Y = m.py(q[1]), wt = waterT(p.u), warm = wt > Z.at(q[1]) + .3, cold = wt < Z.at(q[1]) - .3;
          c.globalAlpha = .45 + .55 * S.s; c.fillStyle = warm ? '#ff8a7a' : cold ? '#7fd0ff' : '#f2f2f7'; c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 1.5;
          if (cold) { c.fillRect(X - 5, Y - 5, 10, 10); c.strokeRect(X - 5, Y - 5, 10, 10); } else { c.beginPath(); c.arc(X, Y, 5.5, 0, TAU); c.fill(); c.stroke(); } c.globalAlpha = 1; });
        /* 바람 화살표 (무역풍 동 → 서 · 편서풍 서 → 동), 노란 손잡이 하나로 둘 다 */
        var hx = HX0 + (HX1 - HX0) * S.s, L = hx - HX0;
        if (L > 30) { arrow(c, HX0, HY, hx - 20, HY, "#fff", 6); arrow(c, HX1, m.py(14), HX1 - L + 20, m.py(14), "#fff", 6);
          tagBox(c, '편서풍', (HX0 + hx) / 2, HY - 20, '#fff', 17); tagBox(c, '무역풍', HX1 - L / 2, m.py(14) - 20, '#fff', 17); }
        c.fillStyle = '#ffd60a'; c.strokeStyle = '#7a5a00'; c.lineWidth = 3; c.beginPath(); c.arc(hx, HY, 17, 0, TAU); c.fill(); c.stroke();
        if (!S.seen) { var pu = .5 + .5 * Math.sin(T * 4); c.strokeStyle = 'rgba(255,214,10,' + (.3 + .5 * pu) + ')'; c.lineWidth = 3; c.beginPath(); c.arc(hx, HY, 26 + 6 * pu, 0, TAU); c.stroke(); tagBox(c, '바람 손잡이를 오른쪽으로 끌어요 →', hx + 196, HY + 8, '#ffd60a', 18); }
        else tagBox(c, '바람: ' + word(S.s), hx, HY + 44, '#ffd60a', 18);
        /* 오른쪽 그래프 */
        c.fillStyle = 'rgba(255,255,255,.06)'; rr(c, GX - 14, m.y - 6, GW + 28, m.h + 12, 12); c.fill();
        txt(c, '위도별 수온 (°C)', GX + GW / 2, 44, '#fff', 20, 'center', 800);
        c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 1; [0, 10, 20, 30].forEach(function (v) { var X = gx(v); c.beginPath(); c.moveTo(X, m.y); c.lineTo(X, m.y + m.h); c.stroke(); txt(c, v + '', X, m.y + m.h + 22, 'rgba(255,255,255,.7)', 15, 'center', 700); });
        [0, 30, 60].forEach(function (l) { c.beginPath(); c.moveTo(GX, m.py(l)); c.lineTo(GX + GW, m.py(l)); c.stroke(); });
        function prof(P, col, lw, dash) { c.save(); c.strokeStyle = col; c.lineWidth = lw; c.setLineDash(dash || []); c.beginPath(); for (var i = 0; i < NZ; i++) { var X = gx(show(P[i])), Y = m.py(i * DZ); if (i) c.lineTo(X, Y); else c.moveTo(X, Y); } c.stroke(); c.restore(); }
        if (S.seen) {
          S.recs.forEach(function (r, i) { if (!S.rev && i < S.recs.length) { c.globalAlpha = S.rev ? 1 : .55; }
            prof(r.prof, S.rev ? ['#ff9f0a', '#5ac8fa', '#bf5af2', '#30d158', '#ff6b5e'][i] : 'rgba(255,255,255,.6)', 3, DASH[i]); c.globalAlpha = 1;
            txt(c, MK[i], gx(show(r.prof[22])) + (i % 2 ? 14 : -14), m.py(55) + 6 + (i - 2) * 4, '#fff', 18, 'center', 900); });
          prof(Z.T, '#ffd60a', 5);
          txt(c, '지금', gx(show(Z.T[2])) - 8, m.py(5) - 6, '#ffd60a', 17, 'right', 800);
        } else txt(c, '손잡이를 끌면 나와요', GX + GW / 2, m.py(30) + 6, 'rgba(255,255,255,.55)', 18, 'center', 700);
        /* 해류가 고위도 쪽으로 나른 열 (북위 30° 를 지나는 양) */
        var fl = S.seen ? Math.max(0, Z.flux(30)) : 0, fmax = 26, fw = cl(fl / fmax, 0, 1);
        c.fillStyle = 'rgba(255,255,255,.07)'; rr(c, 20, 478, 1080, 170, 16); c.fill();
        txt(c, '해류가 고위도 쪽으로 나른 열', 40, 516, '#fff', 22, 'left', 800);
        txt(c, '(북위 30°를 지나는 양 · 모형)', 40, 544, 'rgba(255,255,255,.6)', 17, 'left', 700);
        c.fillStyle = '#3a3a3c'; rr(c, 40, 568, 640, 30, 15); c.fill();
        if (fw > .01) { var gr = c.createLinearGradient(40, 0, 680, 0); gr.addColorStop(0, '#ff6b5e'); gr.addColorStop(1, '#ffb3ab'); c.fillStyle = gr; rr(c, 40, 568, Math.max(30, 640 * fw), 30, 15); c.fill(); }
        txt(c, S.seen ? (fw < .02 ? '거의 없음' : fw < .4 ? '조금' : fw < .75 ? '많이' : '아주 많이') : '?', 700, 591, '#ffd60a', 22, 'left', 800);
        /* 저위도 · 고위도 칸: 해류 없을 때보다 높아졌나 낮아졌나 (손잡이를 끈 뒤에만) */
        [[2.5, '적도 근처', 0], [55, '북위 55°', 1]].forEach(function (q) { var X = 820 + q[2] * 140, base = T0(q[0]), now = Z.at(q[0]), d = now - base;
          c.fillStyle = 'rgba(255,255,255,.08)'; rr(c, X, 500, 128, 128, 14); c.fill(); txt(c, q[1], X + 64, 528, '#fff', 18, 'center', 800);
          if (S.seen) { txt(c, show(now).toFixed(1) + ' °C', X + 64, 568, '#fff', 24, 'center', 900); txt(c, Math.abs(d) < .15 ? '해류 없을 때와 같음' : (d > 0 ? '▲ ' : '▼ ') + Math.abs(d).toFixed(1) + ' °C', X + 64, 604, Math.abs(d) < .15 ? 'rgba(255,255,255,.6)' : d > 0 ? '#ff9f8a' : '#8ad2ff', 16, 'center', 800); }
          else txt(c, '?', X + 64, 584, 'rgba(255,255,255,.5)', 40, 'center', 900); });
        btn(c, REC, '기록하기', S.seen, 24);
        btn(c, REV, S.rev ? '비교하는 중' : '기록 비교하기', S.rev, 22, !S.rev && !ready());
        txt(c, '수온은 예시값 · 지도 색은 자료 표시 · 빨리 감기(과장)', 590, 702, 'rgba(255,255,255,.6)', 16, 'left', 700);
        txt(c, '열은 대기(바람)도 나르지만, 이 모형은 바다가 나르는 몫만 봐요', 590, 726, 'rgba(255,255,255,.6)', 16, 'left', 700);
        if (S.seen) { txt(c, '● 따뜻한 물  ■ 차가운 물', m.x + m.w - 10, m.y + m.h - 12, '#fff', 16, 'right', 800); }
        c.restore();
      }
    };
    return core;
  }

  /* =====================================================================
     실험 ② 바다 쓰레기는 어디로 갈까?
     ===================================================================== */
  /* 관측: 북태평양 순환 가운데 쪽(하와이와 캘리포니아 사이)에 떠다니는 쓰레기가 많이 모임 — 대략적인 위치만 */
  var PATCH = { lon: 217, lat: 32, rx: 13, ry: 6.5 };
  /* 우리나라 쪽으로 갈라진 따뜻한 해류 (6차시 지도와 같은 길을 쿠로시오에서 이어 그림) */
  var BRANCH = [[127.6, 29.4], [127.0, 31.4], [127.6, 33.0], [128.6, 34.0], [129.0, 34.7], [129.75, 35.5], [130.3, 36.8], [131.6, 38.1]];
  function flow(lon, lat) {   /* 가장 가까운 해류 길의 방향(경도·위도 단위), 길에서 멀수록 느림 */
    var best = 1e9, tx = 0, ty = 0, id = -1;
    O7().CUR.forEach(function (cu, k) { var p = cu.p; for (var i = 1; i < p.length; i++) { var d = segD(lon, lat, p[i - 1][0], p[i - 1][1], p[i][0], p[i][1]); if (d < best) { best = d; var L = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]) || 1; tx = (p[i][0] - p[i - 1][0]) / L; ty = (p[i][1] - p[i - 1][1]) / L; id = k; } } });
    var sp = .28 + .72 * Math.exp(-best * best / (2 * 4.5 * 4.5));
    return { u: tx * sp, v: ty * sp, d: best, id: id };
  }
  function region(lon, lat) {
    if (lon < 146 && lat > 24) return '일본·우리나라 가까운 바다';
    if (lon < 150) return '필리핀 동쪽 바다';
    if (lon > 222 && lat > 24) return '북아메리카 서쪽 바다';
    if (lon > 196 && lat <= 24) return '하와이 근처 바다';
    if (lat > 40) return '북태평양 북쪽 바다';
    return '태평양 한가운데';
  }
  function trash(c, x, y, k, s, a) {   /* 페트병 · 비닐봉지 · 부표 (그림) */
    c.save(); c.translate(x, y); c.rotate(a || 0); c.scale(s || 1, s || 1); c.lineWidth = 1.6;
    if (k === 0) { c.fillStyle = 'rgba(190,235,255,.9)'; c.strokeStyle = '#2b5d7a'; c.beginPath(); c.moveTo(-14, -6); c.lineTo(6, -6); c.quadraticCurveTo(10, -6, 11, -3); c.lineTo(16, -3); c.lineTo(16, 3); c.lineTo(11, 3); c.quadraticCurveTo(10, 6, 6, 6); c.lineTo(-14, 6); c.quadraticCurveTo(-17, 0, -14, -6); c.fill(); c.stroke(); c.fillStyle = '#0a84ff'; c.fillRect(15, -3.5, 4, 7); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(-10, -4, 12, 2); }
    else if (k === 1) { c.fillStyle = 'rgba(245,245,245,.85)'; c.strokeStyle = '#8e8e93'; c.beginPath(); c.moveTo(-11, -9); c.lineTo(-6, -4); c.lineTo(6, -4); c.lineTo(11, -9); c.lineTo(13, 9); c.quadraticCurveTo(0, 13, -13, 9); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = 'rgba(120,120,128,.6)'; c.beginPath(); c.moveTo(-6, 2); c.lineTo(5, 6); c.stroke(); }
    else { c.fillStyle = '#ff9f0a'; c.strokeStyle = '#7a3e00'; c.beginPath(); c.ellipse(0, 0, 11, 9, 0, 0, TAU); c.fill(); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.moveTo(-9, -2); c.lineTo(9, -2); c.stroke(); c.fillStyle = '#5a5a5e'; c.fillRect(-1.5, -15, 3, 7); }
    c.restore();
  }
  function createDrift() {
    var o7 = O7(), m = o7.Map(20, 58, 1080, 112, 254, 5, 60);    /* 높이 약 510 → 아래 끝 568 */
    var REV = { x: 760, y: 672, w: 340, h: 64 };
    var TRAY = [{ k: 0, n: '페트병', x: 80 }, { k: 1, n: '비닐봉지', x: 220 }, { k: 2, n: '부표', x: 360 }], TY = 656, DEV0 = { x: 560, y: 640 };
    var NM = ['북적도 해류', '쿠로시오 해류', '북태평양 해류', '캘리포니아 해류'];
    var S, logs = [], T = 0;
    function reset() { S = { items: [], drag: null, starts: {}, logged: 0, rev: false, revT: 0, dev: { x: DEV0.x, y: DEV0.y, at: null }, devN: 0 }; }
    reset();
    function sea2(x, y) { var lon = m.lon(x), lat = m.lat(y); return { lon: lon, lat: lat, ok: lon > 113 && lon < 253 && lat > 6 && lat < 59 && !o7.isLand(lon, lat) }; }
    function ready() { return S.logged >= 3 && Object.keys(S.starts).length >= 2; }
    function devPlace(q) {
      var e = Math.hypot((q.lon - PATCH.lon) / PATCH.rx, (q.lat - PATCH.lat) / PATCH.ry), f = flow(q.lon, q.lat);
      if (e <= 1) return '쓰레기가 많이 모이는 곳(관측)이에요. 떠다니는 쓰레기를 모으기 좋은 자리예요.';
      if (f.d < 2.8) return NM[f.id] + ' 길 위예요. 쓰레기가 해류를 타고 <b>지나가는 길목</b>이에요.';
      if (q.lon < 146 && q.lat > 24 || q.lon > 228 && q.lat > 24) return '바닷가 가까이예요. 바다로 들어가기 전에 바닷가와 강 하구에서 막는 것도 방법이에요.';
      return '해류 길에서 떨어진 곳이에요. 이곳으로는 쓰레기가 잘 지나가지 않아요.';
    }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: S.rev ? 10 + S.devN : Math.min(9, S.logged) }; },
      step: function (dt) { T += dt; if (S.rev) S.revT = Math.min(1, S.revT + dt / 1.2);
        S.items.forEach(function (it) { if (it.stop) return; it.age += dt;
          for (var k = 0; k < 3; k++) { var h = dt / 3 * 9, f = flow(it.lon, it.lat), mlon = it.lon + f.u * h / 2, mlat = it.lat + f.v * h / 2, f2 = flow(mlon, mlat), nlon = it.lon + f2.u * h, nlat = it.lat + f2.v * h;
            if (nlon < 113 || nlon > 253 || nlat < 6 || nlat > 59) { it.stop = 'out'; break; }
            if (o7.isLand(nlon, nlat)) { it.stop = 'shore'; it.shore = nlon < 180 ? '아시아' : '북아메리카'; break; }
            it.lon = nlon; it.lat = nlat; if (f2.d < 9 && it.seq[it.seq.length - 1] !== f2.id) it.seq.push(f2.id); }
          var X = m.px(it.lon), Y = m.py(it.lat), lt = it.tr[it.tr.length - 1]; if (!lt || Math.hypot(X - lt[0], Y - lt[1]) > 6) { it.tr.push([X, Y]); if (it.tr.length > 260) it.tr.shift(); }
          if (!it.logged && (it.age > 14 || it.stop)) { it.logged = true; S.logged++;
            var path = it.seq.slice(0, 5).map(function (i) { return NM[i]; }).join(' → ');
            logs.push(it.mk + ' ' + it.from + '에 띄운 ' + it.name + ' → ' + (path ? '<b>' + path + '</b>를 따라 흘렀어요' : '해류 길에서 멀어 천천히 떠돌았어요') + (it.stop === 'shore' ? ' · ' + it.shore + ' 바닷가에 닿았어요' : ''));
            if (ready() && !S.told) { S.told = 1; logs.push('서로 다른 곳에서 띄운 쓰레기 길을 비교했어요. [관측 자료 보기]를 눌러요.'); } } });
      },
      down: function (x, y) {
        if (inB(REV, x, y)) { if (!ready()) { logs.push('서로 다른 두 곳 넘게에서 쓰레기를 세 개 넘게 띄워 흘러가는 길을 봐요.'); return true; }
          if (!S.rev) { S.rev = true; S.revT = 0; logs.push('관측 자료: 북태평양 순환의 <b>가운데 쪽</b>(하와이와 북아메리카 사이)에 떠다니는 쓰레기가 많이 모여 있어요. 모이는 까닭은 고등학교에서 배워요. 이제 수거 장치를 끌어 놓을 자리를 골라 봐요.'); }
          return true; }
        if (S.rev && Math.hypot(x - S.dev.x, y - S.dev.y) < 40) { S.drag = { dev: 1 }; return true; }
        for (var i = 0; i < TRAY.length; i++) if (Math.hypot(x - TRAY[i].x, y - TY) < 46) { S.drag = { k: TRAY[i].k, n: TRAY[i].n, x: x, y: y }; return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; if (S.drag.dev) { S.dev.x = x; S.dev.y = y; } else { S.drag.x = x; S.drag.y = y; } },
      up: function () { var d = S.drag; S.drag = null; if (!d) return;
        if (d.dev) { var q = sea2(S.dev.x, S.dev.y); if (!q.ok || S.dev.y > m.y + m.h) { S.dev.x = DEV0.x; S.dev.y = DEV0.y; S.dev.at = null; if (S.dev.y <= m.y + m.h) logs.push('수거 장치는 바다 위에 놓아요.'); return; }
          S.dev.at = q; S.devN++; logs.push('🛟 수거 장치 · ' + latWord(q.lat) + ' ' + region(q.lon, q.lat) + ' → ' + devPlace(q)); return; }
        var q2 = sea2(d.x, d.y); if (!q2.ok) { if (d.y < m.y + m.h) logs.push('바다 위에 놓아요.'); return; }
        if (S.items.length >= 12) S.items.shift();
        var mk = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩', '⑪', '⑫'][(S.logged + S.items.filter(function (i) { return !i.logged; }).length) % 12];
        var from = region(q2.lon, q2.lat); S.starts[from] = 1;
        S.items.push({ k: d.k, name: d.n, lon: q2.lon, lat: q2.lat, age: 0, tr: [], seq: [], stop: null, logged: false, from: from, mk: mk, a: Math.random() * 3 }); },
      draw: function (c) {
        c.save(); rr(c, 0, 0, W, H, 18); c.clip(); c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        txt(c, '북태평양에 띄운 쓰레기는 어디로 갈까?', 20, 42, '#fff', 24, 'left', 800);
        c.save(); c.beginPath(); c.rect(m.x, m.y, m.w, m.h); c.clip(); sea(c, m, T); m.grid(c);
        if (S.rev) { c.globalAlpha = S.revT; o7.CUR.forEach(function (cu) { o7.drawCur(c, m, cu, T, { lw: 5, col: 'rgba(255,214,10,.75)' }); });
          var px = m.px(PATCH.lon), py = m.py(PATCH.lat), rx = PATCH.rx * m.s, ry = PATCH.ry * m.s * 1.22;
          c.save(); c.beginPath(); c.ellipse(px, py, rx, ry, 0, 0, TAU); c.fillStyle = 'rgba(255,255,255,.14)'; c.fill(); c.clip(); c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2; for (var hx = -rx - ry; hx < rx + ry; hx += 12) { c.beginPath(); c.moveTo(px + hx, py - ry); c.lineTo(px + hx + 2 * ry, py + ry); c.stroke(); } c.restore();
          c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.setLineDash([8, 6]); c.beginPath(); c.ellipse(px, py, rx, ry, 0, 0, TAU); c.stroke(); c.setLineDash([]);
          for (var n = 0; n < 26; n++) { var a = n * 2.4, r = Math.sqrt((n + .5) / 26); trash(c, px + Math.cos(a) * rx * r * .85, py + Math.sin(a) * ry * r * .8 + Math.sin(T + n) * 1.5, n % 3, .55, a); }
          c.globalAlpha = 1; }
        m.land(c, '#5e7346', 'rgba(20,30,15,.6)'); c.restore();
        c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.strokeRect(m.x, m.y, m.w, m.h);
        [10, 30, 50].forEach(function (l) { txt(c, l + '°N', m.x + 8, m.py(l) - 6, 'rgba(255,255,255,.8)', 15, 'left', 800); });
        /* 쓰레기와 꼬리 */
        S.items.forEach(function (it) {
          if (it.tr.length > 1) { c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2.5; c.setLineDash([4, 6]); c.beginPath(); it.tr.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.lineTo(m.px(it.lon), m.py(it.lat)); c.stroke(); c.setLineDash([]); }
          var X = m.px(it.lon), Y = m.py(it.lat); trash(c, X, Y, it.k, 1, it.stop ? it.a : it.a + Math.sin(T * 2 + it.a) * .3);
          txt(c, it.mk, X + 14, Y - 12, '#ffd60a', 17, 'left', 900); });
        if (S.rev) tagBox(c, '관측: 쓰레기가 많이 모이는 곳 (대략적인 위치)', m.px(PATCH.lon), m.py(PATCH.lat - PATCH.ry) + 34, '#fff', 17);
        if (!S.items.length) tagBox(c, '아래 쓰레기를 끌어 바다 위 여러 곳에 띄워요', m.x + m.w / 2, m.y + m.h / 2, '#ffd60a', 20);
        /* 쓰레기 상자 · 수거 장치 · 버튼 */
        c.fillStyle = 'rgba(255,255,255,.07)'; rr(c, 20, 588, 450, 152, 16); c.fill();
        txt(c, '끌어서 띄우기', 36, 610, 'rgba(255,255,255,.75)', 17, 'left', 800);
        TRAY.forEach(function (q) { c.fillStyle = 'rgba(255,255,255,.1)'; c.beginPath(); c.arc(q.x, TY, 38, 0, TAU); c.fill(); trash(c, q.x, TY, q.k, 1.8, 0); txt(c, q.n, q.x, TY + 66, '#fff', 18, 'center', 800); });
        if (S.drag && !S.drag.dev) trash(c, S.drag.x, S.drag.y, S.drag.k, 1.6, 0);
        c.fillStyle = 'rgba(255,255,255,.07)'; rr(c, 488, 588, 250, 152, 16); c.fill();
        if (S.rev) { var dx = S.dev.x, dy = S.dev.y;
          c.strokeStyle = '#ffd60a'; c.lineWidth = 5; c.beginPath(); c.arc(dx, dy, 22, .25 * Math.PI, 1.75 * Math.PI, true); c.stroke();
          c.fillStyle = '#ffd60a'; [-1, 1].forEach(function (sg) { c.beginPath(); c.arc(dx + Math.cos(Math.PI * (sg > 0 ? .25 : 1.75)) * 22, dy + Math.sin(Math.PI * (sg > 0 ? .25 : 1.75)) * 22, 5, 0, TAU); c.fill(); });
          if (!S.dev.at) txt(c, '수거 장치를 끌어 놓아요', 613, 728, '#ffd60a', 17, 'center', 800); else txt(c, '수거 장치', 613, 728, 'rgba(255,255,255,.75)', 17, 'center', 800); }
        else txt(c, '수거 장치는 관측 자료를 본 뒤에', 613, 668, 'rgba(255,255,255,.5)', 16, 'center', 700), txt(c, '나와요', 613, 692, 'rgba(255,255,255,.5)', 16, 'center', 700);
        btn(c, REV, S.rev ? '관측 자료 보는 중' : '관측 자료 보기', S.rev, 24, !S.rev && !ready());
        txt(c, '빨리 감기(과장) · 쓰레기 크기 과장', 760, 616, 'rgba(255,255,255,.6)', 16, 'left', 700);
        txt(c, '해류를 따라 흐르게만 한 단순 모형', 760, 642, 'rgba(255,255,255,.6)', 16, 'left', 700);
        c.restore();
      }
    };
    return core;
  }

  window.OC8 = { createCarry: createCarry, createDrift: createDrift, zonal: zonal, T0: T0, anom: anom, PATCH: PATCH, BRANCH: BRANCH, trash: trash, flow: flow, show: show };
})();
