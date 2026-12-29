/* 수권과 해수의 순환 4차시 「해수의 연직 수온 분포 실험」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   OC4.createTank   : 수조 두 개 동시 실험 — A(적외선등만) · B(적외선등 + 선풍기). 등 단추를 켜고, 선풍기를 수조 쪽으로 끌어
                      바람 세기를 정하면 깊이 1·4·7·10·13 cm 의 수온과 그래프가 시간에 따라 연속으로 변함. 10분이 끝나면 결과가 기록에 쌓임.
   OC4.createSeason : 동해의 계절별 연직 수온 분포 — 해(햇빛 세기)와 바람 화살표를 끌면 0~500 m 수온 그래프가 바뀜. 기록 → 동해 자료와 비교.
   OC4.pair         : 개념·정리 장면용 두 수조 그림 · OC4.sea(s, w, d) 바다 수온(예시) · OC4.mixDepth(w) · OC4.tcol
   과학 약속 (지도서 2-1 위도와 깊이에 따른 해수의 온도 (2), 교과서 탐구 「해수의 연직 수온 분포 실험하기」)
   - 적외선등 = 태양 복사 에너지(수면을 데우는 에너지원), 선풍기 = 바다 위의 바람, 수조의 물 = 해수.
   - 등만 켜면 수면이 가장 따뜻하고 깊을수록 수온이 낮아진다. 바람을 함께 일으키면 수면 근처에 수온이 거의 일정한 구간(혼합층)이 생긴다.
   - 바람의 핵심 역할은 물을 「섞는」 것(지도서 오개념 지도: 선풍기가 물을 식힌다는 생각). 그래서 모형에서 바람은 위아래 물을 섞기만 하고
     물에서 열을 빼앗지 않는다(수면에서 공기로 나가는 열은 A·B 모두 같은 식). 화면의 「받은 열(합계)」 막대가 A·B 거의 같다.
   - 계산: 수조 15 cm 를 0.5 cm 칸 30개로 나눔. 칸 수온 변화 = 등에서 흡수(수면 가까울수록 많음, e-배 깊이 2.6 cm)
     + 칸 사이 열 이동(물의 전도는 아주 작음 + 바람이 섞는 깊이(2 + 7×세기 cm)까지는 크게 섞임) − 수면에서 공기로 나가는 열(A·B 같음).
     처음 수온 20 °C, 10분 동안 가열(화면에서는 빨리 감기 ×24). 값은 예시값.
   - 계절(지도서 그림 3-6 동해): 여름은 햇빛이 많아 표층 수온이 높고(약 25 °C) 바람이 약해 혼합층이 얇음. 겨울은 표층 수온이 낮고(약 13 °C)
     북서 계절풍 등 센 바람으로 혼합층이 두꺼움. 심해층(약 300 m 아래)은 계절과 관계없이 낮고 거의 일정.
     모형: 혼합층 두께 = 10 + 140×바람^1.1 m, 표층 수온 = 1 + (6 + 20×햇빛)×(1 − 0.3×(두께 − 10)/140) (같은 열이 더 많은 물에 나뉨),
     혼합층 아래는 1 °C 쪽으로 지수로 낮아짐(50 m). 값은 예시값.
   - 결과(수온 숫자·그래프·층 표시)는 등을 켜거나 손잡이를 움직인 뒤에만 보인다. 색만으로 구분하지 않고 숫자·이름·모양(●▲)을 함께 쓴다.
   - 이 차시에서 다루지 않음: 염분, 해류, 밀도 계산, 전향력.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2, W = 1120, H = 760;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 22; c.fillStyle = bg || 'rgba(12,14,20,.85)'; rr(c, x - w / 2, y - px * 1.05, w, px * 1.55, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function inB(b, x, y) { return b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function btn(c, b, s, hot, px) {
    c.fillStyle = hot ? '#0A84FF' : 'rgba(255,255,255,.12)'; rr(c, b.x, b.y, b.w, b.h, 14); c.fill();
    if (!hot) { c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2; rr(c, b.x, b.y, b.w, b.h, 14); c.stroke(); }
    txt(c, s, b.x + b.w / 2, b.y + b.h / 2 + 9, '#fff', px || 23, 'center', 800);
  }
  function arrow(c, x1, y1, x2, y2, col, w) { w = w || 4; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.fill(); }
  /* 수온 → 색 (색만으로 구분하지 않도록 숫자를 함께 씀) */
  function tcol(t, lo, hi) { lo = lo == null ? 18 : lo; hi = hi == null ? 30 : hi; var u = cl((t - lo) / (hi - lo), 0, 1), st = [[40, 70, 160], [60, 140, 220], [90, 200, 200], [230, 220, 110], [240, 140, 60], [210, 60, 50]];
    var k = u * (st.length - 1), i = Math.min(st.length - 2, Math.floor(k)), f = k - i, a = st[i], b = st[i + 1];
    return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * f) + ',' + Math.round(a[1] + (b[1] - a[1]) * f) + ',' + Math.round(a[2] + (b[2] - a[2]) * f) + ')'; }
  function windWord(w) { return w < .05 ? '꺼짐' : w < .4 ? '약함' : w < .75 ? '보통' : '셈'; }
  function seaWord(w) { return w < .35 ? '약함' : w < .7 ? '보통' : '셈'; }
  function sunWord(s) { return s < .35 ? '약함' : s < .7 ? '보통' : '강함'; }

  /* =====================================================================
     수조 모형 (A·B 같은 식, 다른 것은 바람 세기 하나)
     ===================================================================== */
  var NZ = 30, DZ = .5, DEL = 2.6, KAP = .004, KW = .5, HL = .002, P0 = .06, T0 = 20, DEP = [1, 4, 7, 10, 13];
  var QZ = (function () { var q = [], s = 0; for (var i = 0; i < NZ; i++) { q[i] = Math.exp(-(i + .5) * DZ / DEL); s += q[i] * DZ; } return q.map(function (v) { return v / s; }); })();
  function mixDepth(w) { return w > .02 ? 2 + 7 * w : 0; }
  function tankNew() { var T = []; for (var i = 0; i < NZ; i++) T[i] = T0; return T; }
  /* 실제 시간 sec 동안 (0.1 s 걸음) · P: 등 세기(0 또는 1) · w: 바람 세기 0~1 */
  function tankStep(T, sec, P, w) {
    var hm = mixDepth(w), K = [], i, n = Math.max(1, Math.ceil(sec / .1)), dt = sec / n;
    for (i = 0; i < NZ - 1; i++) { var z = (i + 1) * DZ; K[i] = KAP + (w > .02 ? KW * w * (z < hm ? 1 : Math.exp(-(z - hm) / .6)) : 0); }
    for (var k = 0; k < n; k++) {
      var N = T.slice();
      for (i = 0; i < NZ; i++) { var f = 0; if (i > 0) f += K[i - 1] * (T[i - 1] - T[i]) / DZ / DZ; if (i < NZ - 1) f += K[i] * (T[i + 1] - T[i]) / DZ / DZ;
        N[i] = T[i] + dt * (f + P * P0 * QZ[i] - (i === 0 ? HL * (T[0] - T0) / DZ : 0)); }
      for (i = 0; i < NZ; i++) T[i] = N[i];
    }
  }
  function tAt(T, d) { var u = d / DZ - .5, i = cl(Math.floor(u), 0, NZ - 2), f = cl(u - i, 0, 1); return T[i] + (T[i + 1] - T[i]) * f; }
  function heat(T) { var s = 0; for (var i = 0; i < NZ; i++) s += (T[i] - T0) * DZ; return s; }
  /* 수면부터 수온이 거의 같은(±0.6 °C) 측정 깊이 */
  function flatTo(T) { var t1 = tAt(T, 1), k = 1; for (var j = 1; j < DEP.length; j++) { if (Math.abs(tAt(T, DEP[j]) - t1) <= .6) k = DEP[j]; else break; } return k; }

  /* 적외선등 (갓 + 전구, 켜지면 붉은 빛) */
  function lamp(c, x, y, on, t) {
    c.strokeStyle = '#8e8e93'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y - 70); c.lineTo(x, y - 30); c.stroke();
    if (on) { var g = c.createRadialGradient(x, y + 10, 6, x, y + 30, 150); g.addColorStop(0, 'rgba(255,120,60,.55)'); g.addColorStop(1, 'rgba(255,90,40,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x - 46, y); c.lineTo(x + 46, y); c.lineTo(x + 120, y + 130); c.lineTo(x - 120, y + 130); c.closePath(); c.fill(); }
    c.fillStyle = '#5a5f66'; c.beginPath(); c.moveTo(x - 52, y + 2); c.quadraticCurveTo(x - 46, y - 34, x, y - 36); c.quadraticCurveTo(x + 46, y - 34, x + 52, y + 2); c.closePath(); c.fill();
    c.fillStyle = on ? (Math.sin(t * 6) > -.9 ? '#ff6a3d' : '#ff8a5d') : '#4a2a24'; c.beginPath(); c.ellipse(x, y + 2, 30, 13, 0, 0, TAU); c.fill();
    if (on) { c.fillStyle = 'rgba(255,200,160,.8)'; c.beginPath(); c.ellipse(x - 8, y, 10, 4, 0, 0, TAU); c.fill(); }
  }
  /* 선풍기 (옆에서 본 모습: 둥근 망 + 날개, 바람 세기만큼 빨리 돎) · 왼쪽(수조 쪽)으로 바람 */
  function fan(c, x, y, w, t, hot) {
    c.fillStyle = '#3a3f46'; c.fillRect(x + 14, y + 40, 10, 382 - 40); rr(c, x - 22, y + 380, 82, 16, 8); c.fill();
    c.fillStyle = '#555b63'; rr(c, x + 6, y - 14, 34, 28, 8); c.fill();
    c.strokeStyle = hot ? '#ffd60a' : '#c7ccd3'; c.lineWidth = hot ? 4 : 3; c.beginPath(); c.ellipse(x - 4, y, 14, 52, 0, 0, TAU); c.stroke();
    var a = t * (2 + 30 * w); c.fillStyle = 'rgba(210,220,230,.9)';
    for (var k = 0; k < 3; k++) { var yy = y + Math.sin(a + k * TAU / 3) * 40; c.beginPath(); c.ellipse(x - 4, yy, 7, 12, 0, 0, TAU); c.fill(); }
    c.fillStyle = '#2c2c2e'; c.beginPath(); c.arc(x - 4, y, 7, 0, TAU); c.fill();
  }

  /* =====================================================================
     수조 두 개 동시 실험
     ===================================================================== */
  var KPX = 25, SY = 262;               /* 1 cm = 25 px, 수면 y */
  function zy(z) { return SY + z * KPX; }
  function createTank() {
    var TA = { x: 58, y: 236, w: 240 }, TB = { x: 338, y: 236, w: 240 }, LB = { x: 20, y: 14, w: 230, h: 54 };
    var GR = { x: 812, w: 280 }, FX0 = 612, FX1 = 742, LIM = 600, SPD = 24;
    var S, logs = [], T = 0, runs = [];
    function dots(tk) { var a = []; for (var i = 0; i < 46; i++) a.push({ x: 12 + (Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1) * (tk.w - 24), z: .3 + (Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1) * 14.4 }); return a; }
    function reset() { S = { A: tankNew(), B: tankNew(), on: false, seen: false, t: 0, done: false, fx: S ? S.fx : FX1, drag: false, da: dots(TA), db: dots(TB) }; }
    reset();
    function wind() { return cl((FX1 - S.fx) / (FX1 - FX0 - 12), 0, 1); }
    function finish() {
      S.done = true; S.on = false; var w = wind(), f = flatTo(S.B), fa = flatTo(S.A);
      var row = function (Tk) { return DEP.map(function (d) { return '<b>' + tAt(Tk, d).toFixed(1) + '</b>'; }).join(' · '); };
      runs.push(windWord(w));
      logs.push('<b>바람 ' + windWord(w) + '</b> · 10분 뒤 수온(1·4·7·10·13 cm, °C)<br>A ● ' + row(S.A) + '<br>B ▲ ' + row(S.B) +
        '<br>' + (w < .05 ? 'B도 바람이 없어서 A와 같아요.' : f > 1 ? 'B는 수면에서 <b>약 ' + f + ' cm</b>까지 수온이 거의 같아요.' : 'B도 아직 수온이 거의 같은 구간이 뚜렷하지 않아요.') +
        ' 받은 열(합계)은 A·B가 거의 같아요.');
      if (runs.length === 1) logs.push('[처음으로]를 누르고 선풍기 거리를 바꿔 다시 해 봐요.');
    }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { var u = {}; runs.forEach(function (r) { u[r] = 1; }); return { runs: runs.length, ws: Object.keys(u).length }; },
      wind: function () { return wind(); },
      step: function (dt) {
        T += dt;
        if (S.on && !S.done) { var sec = Math.min(LIM - S.t, dt * SPD); tankStep(S.A, sec, 1, 0); tankStep(S.B, sec, 1, wind()); S.t += sec; if (S.t >= LIM - 1e-6) finish(); }
        else if (!S.done && S.seen) { /* 등을 끈 동안에도 섞임·열 이동은 계속 (시계는 멈춤) */ tankStep(S.A, dt * SPD * .25, 0, 0); tankStep(S.B, dt * SPD * .25, 0, wind()); }
        /* 흐름 점: A 는 제자리 떨림, B 는 섞이는 깊이 안에서 돌기 (바람 세기만큼) */
        var w = wind(), hm = mixDepth(w);
        S.da.forEach(function (p) { p.x += (Math.random() - .5) * .6; p.z += (Math.random() - .5) * .02; p.x = cl(p.x, 8, TA.w - 8); p.z = cl(p.z, .2, 14.8); });
        S.db.forEach(function (p) {
          if (hm > 0 && p.z < hm) { var L = TB.w, n = Math.max(1, Math.round(L / KPX / hm)), kx = Math.PI * n / L, kz = Math.PI / hm, A = 60 * w;
            var u = A * Math.sin(kx * p.x) * Math.cos(kz * p.z) * kz * KPX, v = -A * Math.cos(kx * p.x) * Math.sin(kz * p.z) * kx;
            p.x += u * dt; p.z += v * dt; if (p.z > hm - .1) p.z = hm - .1; }
          else { p.x += (Math.random() - .5) * .6; p.z += (Math.random() - .5) * .02; }
          p.x = cl(p.x, 8, TB.w - 8); p.z = cl(p.z, .2, 14.8); });
      },
      down: function (x, y) {
        if (inB(LB, x, y)) { if (S.done) { logs.push('10분 실험이 끝났어요. 다시 하려면 [처음으로]를 눌러요.'); return true; } S.on = !S.on; if (S.on) S.seen = true; return true; }
        if (Math.abs(x - (S.fx - 4)) < 60 && y > 150 && y < 330) { S.drag = true; return true; }
        return false;
      },
      move: function (x) { if (S.drag) S.fx = cl(x + 4, FX0, FX1); },
      up: function () { S.drag = false; },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        btn(c, LB, S.done ? '실험 끝' : S.on ? '등 끄기' : '등 켜기', S.on, 24);
        var mm = Math.floor(S.t / 60), ss = Math.floor(S.t % 60);
        txt(c, '지난 시간 ' + mm + ':' + (ss < 10 ? '0' : '') + ss + ' / 10:00', 270, 50, S.on ? '#ffd60a' : '#c8d2dc', 22, 'left', 800);
        txt(c, '빨리 감기 ×' + SPD, 270, 76, 'rgba(255,255,255,.55)', 15, 'left', 700);
        txt(c, '같게 한 것: 물의 양 · 처음 수온 · 등까지 거리 · 시간', 1092, 100, 'rgba(255,255,255,.7)', 17, 'right', 700);
        txt(c, '다르게 한 것: B에만 선풍기 바람', 1092, 128, '#ffd60a', 17, 'right', 800);
        var w = wind();
        lamp(c, TA.x + TA.w / 2, 150, S.on, T); lamp(c, TB.x + TB.w / 2, 150, S.on, T);
        [[TA, S.A, S.da, 0], [TB, S.B, S.db, w]].forEach(function (q, ti) {
          var tk = q[0], Tk = q[1], P = q[2], ww = q[3];
          /* 물 (0.5 cm 칸마다 수온 색) */
          for (var i = 0; i < NZ; i++) { c.fillStyle = tcol(Tk[i]); c.fillRect(tk.x, zy(i * DZ), tk.w, DZ * KPX + .6); }
          c.fillStyle = 'rgba(255,255,255,.06)'; c.fillRect(tk.x, tk.y, tk.w, SY - tk.y);
          /* 수면 물결 (B 는 바람 세기만큼) */
          c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2.5; c.beginPath();
          for (var xx = 0; xx <= tk.w; xx += 6) { var yy = SY + Math.sin(xx * .09 + T * (2 + 8 * ww)) * (1 + 5 * ww); if (xx) c.lineTo(tk.x + xx, yy); else c.moveTo(tk.x + xx, yy); } c.stroke();
          /* 흐름 점 */
          c.fillStyle = 'rgba(255,255,255,.75)'; P.forEach(function (p) { c.beginPath(); c.arc(tk.x + p.x, zy(p.z), 2.6, 0, TAU); c.fill(); });
          /* 유리 벽 */
          c.strokeStyle = 'rgba(220,235,255,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(tk.x, tk.y); c.lineTo(tk.x, zy(15) + 4); c.lineTo(tk.x + tk.w, zy(15) + 4); c.lineTo(tk.x + tk.w, tk.y); c.stroke();
          /* 수온 센서 막대 + 측정 깊이 */
          var rx = tk.x + tk.w - 34; c.strokeStyle = '#d1d5db'; c.lineWidth = 6; c.beginPath(); c.moveTo(rx, 196); c.lineTo(rx, zy(13.6)); c.stroke();
          DEP.forEach(function (d) { c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(rx, zy(d), 6, 0, TAU); c.fill();
            if (S.seen) tagBox(c, tAt(Tk, d).toFixed(1), rx - 56, zy(d) + 7, '#fff', 17); });
          /* 이름 · 받은 열 */
          txt(c, ti ? 'B ▲ 등 + 선풍기' : 'A ● 등만', tk.x + tk.w / 2, 684, ti ? '#9fe0ff' : '#ffc9a3', 20, 'center', 800);
          if (S.seen) { var hv = heat(Tk); c.fillStyle = 'rgba(255,255,255,.12)'; rr(c, tk.x + 80, 700, tk.w - 80, 20, 6); c.fill(); c.fillStyle = '#ff9f6b'; rr(c, tk.x + 80, 700, Math.max(3, (tk.w - 80) * cl(hv / 40, 0, 1)), 20, 6); c.fill(); txt(c, '받은 열', tk.x, 717, 'rgba(255,255,255,.8)', 16, 'left', 700); }
        });
        /* 깊이 눈금 (A 왼쪽) */
        [0, 5, 10, 15].forEach(function (d) { txt(c, d + '', TA.x - 6, zy(d) + 6, 'rgba(255,255,255,.6)', 13, 'right', 700); }); txt(c, 'cm', TA.x - 6, SY - 10, 'rgba(255,255,255,.6)', 13, 'right', 700);
        /* 바람 */
        if (w > .02) { for (var k = 0; k < 4; k++) { var u = (T * (.6 + w) + k / 4) % 1, ax = S.fx - 30 - u * 230 * (.4 + .6 * w); c.globalAlpha = 1 - u; arrow(c, ax + 50, 222 + k * 8, ax, 226 + k * 9, 'rgba(255,255,255,.85)', 3); } c.globalAlpha = 1; }
        fan(c, S.fx, 230, w, T, S.drag);
        tagBox(c, '선풍기 바람 ' + windWord(w), S.fx - 10, 316, w > .02 ? '#ffd60a' : '#c8d2dc', 17);
        if (!S.seen && wind() < .02) tagBox(c, '← 끌어 보세요', S.fx - 10, 352, '#ffd60a', 16);
        /* 그래프: 위 0 cm, 아래로 깊어짐 · 가로 수온 */
        var gx = function (t) { return GR.x + (t - 18) / 12 * GR.w; };
        c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.strokeRect(GR.x, SY, GR.w, 15 * KPX);
        [18, 22, 26, 30].forEach(function (t) { txt(c, t + '', gx(t), SY - 8, 'rgba(255,255,255,.75)', 15, 'center', 700); c.strokeStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.moveTo(gx(t), SY); c.lineTo(gx(t), zy(15)); c.stroke(); });
        DEP.forEach(function (d) { c.strokeStyle = 'rgba(255,255,255,.1)'; c.beginPath(); c.moveTo(GR.x, zy(d)); c.lineTo(GR.x + GR.w, zy(d)); c.stroke(); txt(c, d + '', GR.x - 6, zy(d) + 5, 'rgba(255,255,255,.6)', 13, 'right', 700); });
        txt(c, '수온 (°C)', GR.x + GR.w, SY - 32, '#fff', 17, 'right', 800); txt(c, '깊이 (cm) ↓', GR.x - 4, SY - 32, '#fff', 15, 'left', 800);
        if (S.seen) {
          if (S.done && w > .02) { var f = flatTo(S.B); if (f > 1) { c.fillStyle = 'rgba(255,214,10,.14)'; c.fillRect(GR.x, SY, GR.w, f * KPX); tagBox(c, '수온이 거의 같은 구간', GR.x + GR.w / 2, SY + f * KPX / 2 + 8, '#ffd60a', 15); } }
          [[S.A, '#ffb07c', 0], [S.B, '#64d2ff', 1]].forEach(function (q) { var Tk = q[0];
            c.strokeStyle = q[1]; c.lineWidth = 3; c.setLineDash(q[2] ? [10, 6] : []); c.beginPath(); DEP.forEach(function (d, j) { var x = gx(tAt(Tk, d)), y = zy(d); if (j) c.lineTo(x, y); else c.moveTo(x, y); }); c.stroke(); c.setLineDash([]);
            DEP.forEach(function (d) { var x = gx(tAt(Tk, d)), y = zy(d); c.fillStyle = q[1]; c.beginPath(); if (q[2]) { c.moveTo(x, y - 8); c.lineTo(x + 8, y + 6); c.lineTo(x - 8, y + 6); c.closePath(); } else c.arc(x, y, 6.5, 0, TAU); c.fill(); }); });
          txt(c, '● A 등만   ▲ B 등 + 바람', GR.x + GR.w, zy(15) + 28, '#c8d2dc', 16, 'right', 800);
        } else txt(c, '등을 켜면 그래프가 그려져요', GR.x + GR.w / 2, SY + 190, 'rgba(255,255,255,.6)', 18, 'center', 800);
        txt(c, '수조·시간은 모형 · 수온은 예시값', 1092, H - 14, 'rgba(255,255,255,.5)', 15, 'right', 700);
      }
    };
    return core;
  }

  /* =====================================================================
     동해의 계절별 연직 수온 분포 (예시 모형)
     ===================================================================== */
  function seaMix(w) { return 10 + 140 * Math.pow(cl(w, 0, 1), 1.1); }
  function seaSfc(s, w) { return 1 + (6 + 20 * s) * (1 - .3 * (seaMix(w) - 10) / 140); }
  function sea(s, w, d) { var hm = seaMix(w), ts = seaSfc(s, w); return d <= hm ? ts : 1 + (ts - 1) * Math.exp(-(d - hm) / 50); }
  var OBS = { sum: { name: '여름 동해', s: .93, w: .07 }, win: { name: '겨울 동해', s: .49, w: .8 } };
  function createSeason() {
    var SEC = { x: 20, w: 560 }, SY2 = 250, KM = .9, GR = { x: 660, w: 420 }, RB = { x: 660, y: 14, w: 200, h: 52 }, OB = { x: 876, y: 14, w: 220, h: 52 };
    var SC = { x: 300, y: 215, r: 175 }, S, logs = [], T = 0, recs = [], match = {};
    function reset() { S = { s: .55, w: .35, seen: false, drag: null, obs: S ? S.obs : false }; }
    reset();
    function dy(d) { return SY2 + d * KM; }
    function sunXY() { var th = (12 + 76 * S.s) * Math.PI / 180; return [SC.x - SC.r * Math.cos(th), SC.y - SC.r * Math.sin(th)]; }
    function windX() { return SEC.x + 60 + 400 * S.w; }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: recs.length, sum: match.sum ? 1 : 0, win: match.win ? 1 : 0 }; },
      step: function (dt) { T += dt; },
      down: function (x, y) {
        if (S.seen && inB(RB, x, y)) {
          var ts = seaSfc(S.s, S.w), hm = seaMix(S.w); recs.push(1);
          var m = '';
          if (Math.abs(ts - 25) <= 2.5 && hm <= 40) { m = ' ✓ <b>여름 동해</b> 자료와 비슷해요.'; match.sum = 1; }
          else if (Math.abs(ts - 13) <= 2.5 && hm >= 90) { m = ' ✓ <b>겨울 동해</b> 자료와 비슷해요.'; match.win = 1; }
          logs.push('햇빛 <b>' + sunWord(S.s) + '</b> · 바람 <b>' + seaWord(S.w) + '</b> → 표층 수온 <b>' + ts.toFixed(0) + ' °C</b> · 수온이 거의 같은 층 0~약 <b>' + (Math.round(hm / 10) * 10) + ' m</b>' + (S.obs ? m : ''));
          if (recs.length === 2 && !S.obs) logs.push('[동해 자료 보기]를 눌러 여름과 겨울 자료를 만들어 봐요.');
          if (match.sum && match.win && !match.said) { match.said = 1; logs.push('여름: 햇빛 강함·바람 약함 → 표층이 따뜻하고 혼합층이 얇아요. 겨울: 바람이 세서 혼합층이 두꺼워요. 심해층은 둘 다 낮고 거의 같아요.'); }
          return true; }
        if (recs.length >= 2 && inB(OB, x, y)) { S.obs = !S.obs; return true; }
        var p = sunXY(); if (Math.hypot(x - p[0], y - p[1]) < 60) { S.drag = 'sun'; return true; }
        if (Math.abs(x - windX()) < 60 && Math.abs(y - 228) < 40) { S.drag = 'wind'; return true; }
        return false;
      },
      move: function (x, y) {
        if (S.drag === 'sun') { var th = Math.atan2(SC.y - y, SC.x - x) * 180 / Math.PI; S.s = cl((th - 12) / 76, 0, 1); S.seen = true; }
        else if (S.drag === 'wind') { S.w = cl((x - SEC.x - 60) / 400, 0, 1); S.seen = true; }
      },
      up: function () { S.drag = null; },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        if (S.seen) btn(c, RB, '기록하기', true, 23);
        if (recs.length >= 2) btn(c, OB, S.obs ? '동해 자료 끄기' : '동해 자료 보기', S.obs, 22);
        /* 하늘 · 해 */
        c.save(); rr(c, SEC.x, 14, SEC.w, dy(500) - 14 + 6, 16); c.clip();
        var sk = c.createLinearGradient(0, 14, 0, SY2); sk.addColorStop(0, '#22344d'); sk.addColorStop(1, '#5d86ad'); c.fillStyle = sk; c.fillRect(SEC.x, 14, SEC.w, SY2 - 14);
        c.strokeStyle = 'rgba(255,214,10,.35)'; c.setLineDash([6, 8]); c.lineWidth = 2; c.beginPath(); c.arc(SC.x, SC.y, SC.r, Math.PI + 12 * Math.PI / 180, Math.PI + 88 * Math.PI / 180); c.stroke(); c.setLineDash([]);
        var p = sunXY(), sr = 22 + 12 * S.s; var gl = c.createRadialGradient(p[0], p[1], 4, p[0], p[1], sr * 2.4); gl.addColorStop(0, 'rgba(255,214,10,' + (.3 + .4 * S.s) + ')'); gl.addColorStop(1, 'rgba(255,214,10,0)'); c.fillStyle = gl; c.beginPath(); c.arc(p[0], p[1], sr * 2.4, 0, TAU); c.fill();
        c.fillStyle = '#ffd34d'; c.beginPath(); c.arc(p[0], p[1], sr, 0, TAU); c.fill(); c.strokeStyle = S.drag === 'sun' ? '#fff' : 'rgba(0,0,0,.4)'; c.lineWidth = 3; c.stroke();
        /* 바다 */
        var ts = seaSfc(S.s, S.w), hm = seaMix(S.w);
        for (var d = 0; d < 500; d += 5) { c.fillStyle = S.seen ? tcol(sea(S.s, S.w, d + 2.5), 0, 28) : '#16406f'; c.fillRect(SEC.x, dy(d), SEC.w, 5 * KM + .6); }
        if (S.seen) for (var i = 0; i < 7; i++) { var cx2 = SEC.x + SEC.w * (i + .5) / 7, cy2 = dy(hm / 2), a = T * (.8 + 2 * S.w) + i; c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(cx2, cy2, SEC.w / 17, hm * KM * .36, 0, a, a + 4.2); c.stroke(); }
        c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2.5; c.beginPath(); for (var xx = 0; xx <= SEC.w; xx += 8) { var yy = SY2 + Math.sin(xx * .05 + T * (1 + 5 * S.w)) * (1.5 + 7 * S.w); if (xx) c.lineTo(SEC.x + xx, yy); else c.moveTo(SEC.x + xx, yy); } c.stroke();
        c.restore();
        /* 바람 화살표 (끝 손잡이를 끌어 세기) */
        var wx = windX(); arrow(c, SEC.x + 40, 228, wx, 228, '#fff', 4 + 6 * S.w);
        c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(wx + 10, 228, 15, 0, TAU); c.fill(); c.strokeStyle = '#000'; c.lineWidth = 2; c.stroke(); txt(c, '↔', wx + 10, 234, '#000', 15, 'center', 900);
        tagBox(c, '바람 ' + seaWord(S.w), SEC.x + SEC.w - 80, 190, '#fff', 17);
        tagBox(c, '햇빛 ' + sunWord(S.s), p[0] + sr + 72, p[1] + 6, '#ffd60a', 17);
        if (!S.seen) tagBox(c, '해와 바람 손잡이를 끌어 봐요', SEC.x + SEC.w / 2, dy(200), '#ffd60a', 18);
        /* 깊이 눈금 · 그래프 */
        var gx = function (t) { return GR.x + t / 30 * GR.w; };
        c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.strokeRect(GR.x, SY2, GR.w, 500 * KM);
        [0, 100, 200, 300, 400, 500].forEach(function (d) { txt(c, d + ' m', GR.x - 8, dy(d) + 6, 'rgba(255,255,255,.75)', 15, 'right', 700); c.strokeStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.moveTo(GR.x, dy(d)); c.lineTo(GR.x + GR.w, dy(d)); c.stroke(); });
        [0, 5, 10, 15, 20, 25, 30].forEach(function (t) { txt(c, t + '', gx(t), SY2 - 8, 'rgba(255,255,255,.75)', 15, 'center', 700); });
        txt(c, '수온 (°C)', GR.x + GR.w, SY2 - 34, '#fff', 17, 'right', 800); txt(c, '깊이 ↓', GR.x - 8, SY2 - 34, '#fff', 17, 'right', 800);
        if (S.obs) [['sum', '#ff9f6b'], ['win', '#9fd3ff']].forEach(function (q) { var o = OBS[q[0]]; c.strokeStyle = q[1]; c.lineWidth = 3; c.setLineDash([9, 7]); c.beginPath();
          for (var d2 = 0; d2 <= 500; d2 += 5) { var x2 = gx(sea(o.s, o.w, d2)); if (d2) c.lineTo(x2, dy(d2)); else c.moveTo(x2, dy(d2)); } c.stroke(); c.setLineDash([]);
          tagBox(c, o.name + '(예시)', gx(sea(o.s, o.w, 0)) + (q[0] === 'sum' ? -60 : 40), dy(q[0] === 'sum' ? 60 : 210), q[1], 15); });
        if (S.seen) { c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.beginPath(); for (var d3 = 0; d3 <= 500; d3 += 4) { var x3 = gx(sea(S.s, S.w, d3)); if (d3) c.lineTo(x3, dy(d3)); else c.moveTo(x3, dy(d3)); } c.stroke();
          tagBox(c, '표층 ' + ts.toFixed(0) + ' °C', gx(ts) - 10, SY2 + 34, '#ffd60a', 16);
          c.strokeStyle = 'rgba(255,214,10,.7)'; c.setLineDash([6, 6]); c.lineWidth = 2; c.beginPath(); c.moveTo(GR.x, dy(hm)); c.lineTo(GR.x + GR.w, dy(hm)); c.stroke(); c.setLineDash([]);
          txt(c, '혼합층 아래 끝', GR.x + 8, dy(hm) + 20, '#ffd60a', 15, 'left', 800); }
        txt(c, '수온은 예시값 · 깊이 500 m까지', 1092, H - 14, 'rgba(255,255,255,.5)', 15, 'right', 700);
      }
    };
    return core;
  }

  /* ---------- 개념·정리용 두 수조 그림 (st 0~3) : 0 빈 수조, 1 A 가열(위가 따뜻), 2 B 섞임 흐름, 3 받은 열 막대 같음 ---------- */
  var PA = null, PB = null, PT = -1;
  function pair(c, x, y, w, h, t, st) {
    if (!PA || t < PT) { PA = tankNew(); PB = tankNew(); tankStep(PA, 600, 1, 0); tankStep(PB, 600, 1, .75); }
    PT = t;
    var tw = w * .42, gap = w * .16, kz = (h - 70) / 15;
    [[x, PA, 0], [x + tw + gap, PB, 1]].forEach(function (q) { var tx0 = q[0], Tk = q[1], b = q[2];
      for (var i = 0; i < NZ; i++) { c.fillStyle = st >= 1 ? tcol(Tk[i]) : tcol(T0); c.fillRect(tx0, y + 40 + i * DZ * kz, tw, DZ * kz + .6); }
      if (b && st >= 2) { var hm = mixDepth(.75); for (var k = 0; k < 3; k++) { var cx2 = tx0 + tw * (k + .5) / 3, cy2 = y + 40 + hm * kz / 2, a = t * 2 + k * 2; c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3; c.beginPath(); c.ellipse(cx2, cy2, tw / 8, hm * kz * .36, 0, a, a + 4.4); c.stroke();
        var ex = cx2 + Math.cos(a + 4.4) * tw / 8, ey = cy2 + Math.sin(a + 4.4) * hm * kz * .36; c.fillStyle = '#fff'; c.beginPath(); c.arc(ex, ey, 4, 0, TAU); c.fill(); } }
      c.strokeStyle = 'rgba(220,235,255,.9)'; c.lineWidth = 3; c.strokeRect(tx0, y + 40, tw, 15 * kz);
      if (st >= 1) { c.fillStyle = 'rgba(255,110,60,.5)'; c.beginPath(); c.moveTo(tx0 + tw * .3, y + 6); c.lineTo(tx0 + tw * .7, y + 6); c.lineTo(tx0 + tw * .9, y + 40); c.lineTo(tx0 + tw * .1, y + 40); c.closePath(); c.fill(); }
      if (b && st >= 2) for (var j = 0; j < 3; j++) { var u = (t * .8 + j / 3) % 1; arrow(c, tx0 + tw + gap * .8 - u * tw * .5, y + 30 + j * 4, tx0 + tw + gap * .8 - u * tw * .5 - 46, y + 33 + j * 4, 'rgba(255,255,255,' + (1 - u) + ')', 3); }
      if (st >= 3) { var hv = heat(Tk); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(tx0, y + h - 20, tw, 16); c.fillStyle = '#ff9f6b'; c.fillRect(tx0, y + h - 20, tw * cl(hv / 40, 0, 1), 16); }
    });
  }

  window.OC4 = { createTank: createTank, createSeason: createSeason, pair: pair, sea: sea, seaMix: seaMix, seaSfc: seaSfc, mixDepth: mixDepth, tcol: tcol, lamp: lamp, fan: fan, OBS: OBS,
    tank: function (w) { var A = tankNew(); tankStep(A, 600, 1, w); return DEP.map(function (d) { return tAt(A, d); }); } };
})();
