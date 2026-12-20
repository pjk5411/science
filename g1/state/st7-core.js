/* 물질의 상태 변화 7차시 「열 방출」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   ST7.createCool  : 로르산 냉각 — 뜨거운 물속 시험관(액체 로르산, 온도 센서)을 끌어 공기 중에 걸면 온도 그래프가 그려지고 입자 모형이 굳어 감
   ST7.createCurve : 냉각 곡선 읽기 — 이름 카드 다섯 장을 곡선의 알맞은 구간에 끌어 놓기
   ST7.createSort  : 열 출입 분류 — 상태 변화 카드 여섯 장을 「열 흡수」「열 방출」 상자에 끌어 놓기
   ST7.curveCloud  : 정리·개념 장면에서 같이 쓰는 냉각 곡선 그림
   과학 약속
   - 입자는 36개 그대로(종류·수·크기 보존). 달라지는 것은 배열과 움직일 수 있는 범위뿐이다.
   - 같은 온도에서는 입자의 평균 빠르기(떨림의 세기)가 같다. 굳는 동안 온도가 일정하므로 떨림의 세기도 그대로이고, 격자가 만들어져 움직일 수 있는 범위만 줄어든다.
   - 굳는 동안(구간 ②) 배열이 규칙적으로 바뀌며 내놓는 열이 밖으로 잃는 열을 채우므로 온도는 일정하다. 다 굳은 뒤에야 온도가 다시 내려간다.
   - 결과(온도 숫자·그래프·입자 변화)는 시험관을 공기 중에 건 뒤에만 나온다. 걸기 전에는 숫자와 그래프가 비어 있다.
   - 시간(빠르게)·입자 떨림의 세기 변화·열의 출처 막대는 모형값이며 과장(화면에 밝힘). 어는점·응고점이라는 말, 열량 계산, 비열, 과냉각, 분자는 쓰지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 22; c.fillStyle = bg || 'rgba(12,14,20,.85)'; rr(c, x - w / 2, y - px * 1.02, w, px * 1.5, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); }
  function ball(c, x, y, r, fill, edge) { var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .15, x, y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(.35, fill); g.addColorStop(1, edge); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  var PCOL = ['#6fc0ff', '#1f5fa8'];
  var N = 36, RP = 13, SV = 90;
  function fmtT(v) { return (Math.round(v * 10) / 10).toFixed(1); }
  function fmtTime(t) { var m = Math.floor(t / 60), s = Math.floor(t % 60); return m + '분 ' + (s < 10 ? '0' : '') + s + '초'; }

  /* 냉각 곡선 모양 (정규화 좌표 0~1) : 기체 내림 → 액화(일정) → 액체 내림 → 응고(일정) → 고체 내림 */
  var CURVE = [[0, .9], [.2, .72], [.38, .72], [.58, .46], [.76, .46], [.94, .14]];
  var SEGN = ['기체', '액화 중', '액체', '응고 중', '고체'];

  /* =====================================================================
     로르산 냉각 : 시험관을 뜨거운 물에서 꺼내 공기 중에 걸고 온도·입자 변화를 지켜보기
     ===================================================================== */
  function createCool() {
    var W = 1120, H = 760;
    var HOME = { x: 440, y: 190 }, IN = { x: 295, y: 550 }, CH = 280, TW = 46;
    var BOX = { x0: 640, y0: 62, x1: 1050, y1: 312 }, SP = 40;
    var TR = 20, FZ = 43.3, T0 = 55.7, KL = .107 / 60, KS = .14 / 60, LH = 14.96, TEND = 900, SPD = 30, QMAX = 25;
    var GX0 = 690, GX1 = 1075, GY0 = 516, GY1 = 676, TMIN = 20, TMAX = 60, XMAX = 16;
    var S, P, logs = [], ms = 0, tm = 0;
    function pstep(dt) {
      var tgt = S.stage ? Math.round(N * S.f) : 0;
      P.forEach(function (p) { if (p.free && p.rank < tgt) p.free = false; });
      var n = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / n, s, a, b, dx, dy, d, f, k = .72 + .42 * cl((S.T - 25) / 35, 0, 1), F = P.map(function () { return [0, 0]; });
      for (s = 0; s < n; s++) {
        for (a = 0; a < P.length; a++) { F[a][0] = 0; F[a][1] = 0; }
        for (a = 0; a < P.length; a++) for (b = a + 1; b < P.length; b++) { dx = P[b].x - P[a].x; dy = P[b].y - P[a].y; d = Math.hypot(dx, dy); if (d < 34 && d > 1e-4) { f = 900 * (34 - d) / d; F[a][0] -= f * dx; F[a][1] -= f * dy; F[b][0] += f * dx; F[b][1] += f * dy; } }
        for (a = 0; a < P.length; a++) { var p = P[a], gs, sv = SV * k;
          if (p.free) { gs = 6; p.vx += (F[a][0] - gs * p.vx) * h + Math.sqrt(2 * gs * sv * sv * h) * gauss(); p.vy += (F[a][1] + 1200 - gs * p.vy) * h + Math.sqrt(2 * gs * sv * sv * h) * gauss(); }
          else { gs = 2.5; p.vx += (-1000 * (p.x - p.hx) - gs * p.vx + F[a][0] * .25) * h + Math.sqrt(2 * gs * sv * sv * h) * gauss(); p.vy += (-1000 * (p.y - p.hy) - gs * p.vy + F[a][1] * .25) * h + Math.sqrt(2 * gs * sv * sv * h) * gauss(); }
          p.x += p.vx * h; p.y += p.vy * h;
          if (p.x < BOX.x0 + RP) { p.x = BOX.x0 + RP; p.vx = Math.abs(p.vx); } if (p.x > BOX.x1 - RP) { p.x = BOX.x1 - RP; p.vx = -Math.abs(p.vx); }
          if (p.y < BOX.y0 + RP) { p.y = BOX.y0 + RP; p.vy = Math.abs(p.vy); } if (p.y > BOX.y1 - RP) { p.y = BOX.y1 - RP; p.vy = -Math.abs(p.vy); }
        }
      }
    }
    function reset() {
      S = { stage: 0, t: 0, T: T0, ph: 0, f: 0, qm: 0, ff: false, drag: false, cx: IN.x, cy: IN.y, ox: 0, oy: 0, QT: 0, QA: 0, gt: [], gT: [], tm0: -1, tm1: -1, hover: false, fl: {}, sd: 0 };
      ms = 0;
      var w6 = SP * 5, bx = (BOX.x0 + BOX.x1) / 2 - w6 / 2, by = BOX.y1 - RP - 6 - w6, i, j, mx = (BOX.x0 + BOX.x1) / 2, my = by + w6 / 2;
      P = [];
      for (j = 0; j < 6; j++) for (i = 0; i < 6; i++) P.push({ x: bx + i * SP, y: by + j * SP, hx: bx + i * SP, hy: by + j * SP, vx: gauss() * SV * .7, vy: gauss() * SV * .7, free: true, rank: 0 });
      /* 가운데에서 가까운 입자부터 자리를 잡음 */
      var ord = P.map(function (p, n) { return n; }).sort(function (a, b) { return (Math.hypot(P[a].hx - mx, P[a].hy - my) + gauss() * 8) - (Math.hypot(P[b].hx - mx, P[b].hy - my) + gauss() * 8); });
      ord.forEach(function (n, k) { P[n].rank = k; });
      for (i = 0; i < 40; i++) pstep(.05);   /* 액체가 자리 잡을 때까지 미리 돌려 둠 */
    }
    reset();
    function nFree() { var n = 0; P.forEach(function (p) { if (p.free) n++; }); return n; }
    function mark(k, s) { if (!S.fl[k]) { S.fl[k] = 1; logs.push(s); ms++; } }
    function adv(h) {
      if (S.ph === 0) { var dT = -KL * (S.T - TR) * h; S.T += dT; S.QT -= dT; if (S.T <= FZ) { S.QT -= (FZ - S.T); S.T = FZ; S.ph = 1; S.tm0 = S.t; } }
      else if (S.ph === 1) { var q = KL * (FZ - TR); S.QA += q * h; S.qm += q * h; S.f = Math.min(1, S.qm / LH); if (S.f >= 1) { S.ph = 2; S.tm1 = S.t; } }
      else { var d2 = -KS * (S.T - TR) * h; S.T += d2; S.QT -= d2; }
      S.t += h;
      if (S.t - S.sd >= 2) { S.sd = S.t; S.gt.push(S.t); S.gT.push(S.T); }
    }
    function milestones() {
      var nf = nFree();
      if (S.t >= 90 && S.ph === 0) mark('a', '<b>' + fmtTime(S.t) + ' · 식는 중</b> · 온도 ' + fmtT(S.T) + ' °C ▼ 내려가는 중 · 로르산은 아직 투명한 액체(움직이는 입자 ' + nf + '개)');
      if (S.ph >= 1) mark('b', '<b>' + fmtTime(S.tm0) + ' · 굳기 시작</b> · 온도 ' + fmtT(FZ) + ' °C · 하얗게 굳기 시작했어요. 열은 계속 밖으로 나가고 있어요.');
      if (S.ph === 1 && S.f >= .5) mark('c', '<b>' + fmtTime(S.t) + ' · 굳는 중</b> · 온도 ' + fmtT(S.T) + ' °C <b>(그대로)</b> · 열이 계속 나가는데 온도는 안 내려가요 · 자리를 잡은 입자 ' + (N - nf) + '개, 움직이는 입자 ' + nf + '개 · 합계 ' + N + '개');
      if (S.ph >= 2) mark('d', '<b>' + fmtTime(S.tm1) + ' · 모두 굳었어요</b> · 굳는 동안 온도는 계속 ' + fmtT(FZ) + ' °C였어요. 입자 배열이 규칙적으로 바뀌며 내놓은 열이 밖으로 나가는 열을 채웠어요.');
      if (S.ph === 2 && S.T <= 38) mark('e', '<b>' + fmtTime(S.t) + ' · 다시 내려가요</b> · 온도 ' + fmtT(S.T) + ' °C ▼ · 모두 굳은 뒤에는 잃는 열만큼 온도가 내려가요.');
      if (S.t >= TEND && S.stage === 1) { S.stage = 2; mark('f', '<b>관찰 끝</b> · 온도가 내려가다 → ' + fmtT(FZ) + ' °C에서 일정 → 다시 내려가는 모양이에요. 입자는 처음부터 끝까지 ' + N + '개였어요.'); }
    }
    function inAir(x, y) { return y < 340 && x > 330 && x < 570; }
    function tubePath(c, x, top, base) { c.beginPath(); c.moveTo(x - TW, top); c.lineTo(x - TW, base - TW); c.arc(x, base - TW, TW, Math.PI, 0, true); c.lineTo(x + TW, top); }

    /* ---------- 그리기 ---------- */
    function drawStand(c) {
      c.strokeStyle = '#8a929e'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(580, 56); c.lineTo(580, 330); c.stroke();
      c.fillStyle = '#4a5260'; rr(c, 520, 330, 140, 18, 6); c.fill();
      c.beginPath(); c.moveTo(580, 108); c.lineTo(S.stage ? HOME.x + TW + 10 : HOME.x + TW + 10, 108); c.stroke();
      c.lineWidth = 8; c.strokeStyle = '#6b7380'; c.beginPath(); c.arc(HOME.x, 108, TW + 8, -.5, Math.PI + .5, true); c.stroke();
    }
    function drawTube(c) {
      var x = S.cx, y = S.cy, top = y - CH / 2, base = y + CH / 2, f = S.stage ? S.f : 0, lv = top + 78;
      c.save(); tubePath(c, x, top, base); c.clip();
      var a = .22 + .7 * f, rC = Math.round(200 + 50 * f), gC = Math.round(225 + 22 * f), bC = Math.round(245 - 7 * f);
      c.fillStyle = 'rgba(' + rC + ',' + gC + ',' + bC + ',' + a + ')'; c.fillRect(x - TW - 4, lv, TW * 2 + 8, base - lv + 4);
      if (f > 0.02) { c.strokeStyle = 'rgba(190,175,140,.6)'; c.lineWidth = 2; for (var i = 0; i < 5; i++) { var yy = base - 20 - i * 34 * f - 4; c.beginPath(); c.moveTo(x - TW + 8, yy); c.lineTo(x + TW - 8, yy - 6); c.stroke(); } }
      c.restore();
      c.strokeStyle = 'rgba(235,245,255,.9)'; c.lineWidth = 5; tubePath(c, x, top, base); c.stroke();
      c.lineWidth = 6; c.beginPath(); c.moveTo(x - TW - 6, top); c.lineTo(x + TW + 6, top); c.stroke();
      /* 온도 센서 (끝부분이 로르산 속) */
      c.strokeStyle = '#9aa3af'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, top - 44); c.lineTo(x, base - 80); c.stroke();
      c.fillStyle = '#ff9f0a'; c.beginPath(); c.arc(x, base - 80, 8, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.stroke();
      c.strokeStyle = '#6b7380'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, top - 44); c.bezierCurveTo(x, top - 90, 360, 90, 332, 124); c.stroke();
    }
    function drawBath(c) {
      var g = c.createLinearGradient(0, 440, 0, 696); g.addColorStop(0, 'rgba(240,150,100,.55)'); g.addColorStop(1, 'rgba(220,100,70,.62)');
      c.fillStyle = g; c.fillRect(94, 440, 402, 256);
      c.strokeStyle = 'rgba(230,240,255,.9)'; c.lineWidth = 6; c.lineJoin = 'round'; c.beginPath(); c.moveTo(90, 380); c.lineTo(90, 700); c.lineTo(500, 700); c.lineTo(500, 380); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(96, 440); c.lineTo(494, 440); c.stroke();
    }
    function drawGraph(c) {
      var gw = GX1 - GX0, gh = GY1 - GY0, X = function (m) { return GX0 + gw * m / XMAX; }, Y = function (v) { return GY1 - gh * (v - TMIN) / (TMAX - TMIN); }, i;
      txt(c, '온도 (°C)', 640, 496, '#cfe0f5', 20, 'left', 800);
      c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, GX0 - 6, GY0 - 6, gw + 12, gh + 12, 10); c.fill();
      c.lineWidth = 1.5;
      for (i = 20; i <= 60; i += 10) { c.strokeStyle = 'rgba(255,255,255,.16)'; c.beginPath(); c.moveTo(GX0, Y(i)); c.lineTo(GX1, Y(i)); c.stroke(); txt(c, String(i), GX0 - 10, Y(i) + 6, '#aeb8c6', 17, 'right', 700); }
      for (i = 0; i <= XMAX; i += 2) { c.strokeStyle = 'rgba(255,255,255,.1)'; c.beginPath(); c.moveTo(X(i), GY0); c.lineTo(X(i), GY1); c.stroke(); txt(c, String(i), X(i), GY1 + 26, '#aeb8c6', 17, 'center', 700); }
      txt(c, '시간 (분)', GX1, GY1 + 56, '#cfe0f5', 18, 'right', 800);
      if (S.stage && S.tm0 >= 0) { var e = S.tm1 >= 0 ? S.tm1 : S.t; c.fillStyle = 'rgba(255,214,10,.2)'; c.fillRect(X(S.tm0 / 60), GY0, X(e / 60) - X(S.tm0 / 60), gh);
        if (S.tm1 >= 0) { tagBox(c, '로르산이 굳는 구간', (X(S.tm0 / 60) + X(S.tm1 / 60)) / 2, GY0 + 34, '#ffd60a', 19); tagBox(c, '온도 일정', (X(S.tm0 / 60) + X(S.tm1 / 60)) / 2, GY0 + 66, '#ffd60a', 19); } }
      if (S.gt.length > 1) { c.strokeStyle = '#ff9f0a'; c.lineWidth = 6; c.lineJoin = 'round'; c.beginPath(); S.gt.forEach(function (t, k) { var px = X(t / 60), py = Y(S.gT[k]); if (k) c.lineTo(px, py); else c.moveTo(px, py); }); c.lineTo(X(S.t / 60), Y(S.T)); c.stroke(); }
      if (S.stage) { c.fillStyle = '#fff'; c.strokeStyle = '#ff9f0a'; c.lineWidth = 4; c.beginPath(); c.arc(X(S.t / 60), Y(S.T), 8, 0, TAU); c.fill(); c.stroke(); }
      else txt(c, '걸면 그래프가 그려져요', (GX0 + GX1) / 2 + 20, (GY0 + GY1) / 2 + 6, 'rgba(255,255,255,.55)', 19, 'center', 700);
    }
    function drawBars(c) {
      txt(c, '밖으로 나간 열은 어디에서 나왔을까?', 600, 392, '#cfe0f5', 20, 'left', 800);
      [['온도가 내려가며', S.QT, '#ff9f0a', 422], ['배열이 규칙적으로', S.QA, '#bf5af2', 456]].forEach(function (b) {
        txt(c, b[0], 600, b[3] + 5, '#e8eef6', 19, 'left', 800);
        c.fillStyle = 'rgba(255,255,255,.1)'; rr(c, 790, b[3] - 14, 295, 26, 8); c.fill();
        var w = 295 * cl(b[1] / QMAX, 0, 1); if (w > 1) { c.fillStyle = b[2]; rr(c, 790, b[3] - 14, Math.max(14, w), 26, 8); c.fill(); } });
    }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: ms, d: S.stage === 2 }; },
      step: function (dt) {
        tm += dt;
        if (S.stage === 1) { var sdt = dt * SPD * (S.ff ? 4 : 1), n = Math.max(1, Math.ceil(sdt / 1)), h = sdt / n, i; for (i = 0; i < n && S.stage === 1; i++) { adv(h); milestones(); } if (S.t >= TEND) { S.t = TEND; } }
        pstep(Math.min(dt, .05));
      },
      down: function (x, y) {
        if (S.stage === 1 && x > 30 && x < 270 && y > 268 && y < 330) { S.ff = !S.ff; return false; }
        if (S.stage === 0 && Math.abs(x - S.cx) < TW + 40 && y > S.cy - CH / 2 - 50 && y < S.cy + CH / 2 + 10) { S.drag = true; S.ox = x - S.cx; S.oy = y - S.cy; return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; S.cx = cl(x - S.ox, 90, 540); S.cy = cl(y - S.oy, 160, 600); S.hover = inAir(S.cx, S.cy); },
      up: function () {
        if (!S.drag) return; S.drag = false;
        if (inAir(S.cx, S.cy)) { S.cx = HOME.x; S.cy = HOME.y; S.stage = 1; S.hover = false; logs.push('<b>0초 · 시험관을 걸었어요</b> · 온도 센서 ' + fmtT(S.T) + ' °C · 로르산은 투명한 액체이고, 입자 ' + N + '개가 서로 가까이에서 미끄러지며 움직여요.'); ms++; S.gt.push(0); S.gT.push(S.T); }
        else { S.cx = IN.x; S.cy = IN.y; S.hover = false; }
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        c.fillStyle = '#0a0f16'; rr(c, 30, 80, 300, 118, 14); c.fill(); c.strokeStyle = 'rgba(220,235,255,.6)'; c.lineWidth = 3; rr(c, 30, 80, 300, 118, 14); c.stroke();
        txt(c, '온도 센서', 48, 112, '#aeb8c6', 20, 'left', 800);
        txt(c, S.stage ? fmtT(S.T) + ' °C' : '— °C', 48, 176, '#7cf29a', 54, 'left', 900);
        if (S.stage) {
          txt(c, '시간 ' + fmtTime(S.t), 30, 236, '#e8eef6', 22, 'left', 800);
          txt(c, '(시간은 빠르게 보여 줘요)', 30, 260, 'rgba(255,255,255,.55)', 16, 'left', 600);
          c.fillStyle = S.ff ? '#ff9f0a' : 'rgba(255,255,255,.12)'; rr(c, 30, 274, 240, 50, 14); c.fill(); c.strokeStyle = '#ff9f0a'; c.lineWidth = 3; rr(c, 30, 274, 240, 50, 14); c.stroke();
          txt(c, S.ff ? '빠르게 보는 중 ×4' : '빨리 감기 ×4', 150, 307, '#fff', 20, 'center', 800);
        } else txt(c, '시험관을 끌어서 공기 중에 걸어요', 30, 236, '#ffd60a', 20, 'left', 800);
        drawStand(c);
        drawBath(c);
        if (S.drag && S.hover) { c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.setLineDash([12, 9]); rr(c, 340, 40, 224, 296, 12); c.stroke(); c.setLineDash([]); }
        drawTube(c);
        var inW = S.stage === 0 && !S.drag && S.cy > 480 && S.cx < 480;
        if (S.stage === 0 && S.cy + CH / 2 > 440 && S.cx > 100 && S.cx < 490) { c.fillStyle = 'rgba(235,130,90,.20)'; c.fillRect(96, 440, 398, 254); }
        txt(c, '뜨거운 물', 104, 672, '#ffd0bd', 20, 'left', 900);
        if (S.stage) txt(c, '공기 중(실온)에서 식어요', 360, 356, '#cfe0f5', 18, 'left', 700);
        if (S.stage) { var nm = S.ph === 0 ? '액체 로르산' : S.ph === 1 ? '굳는 중' : '고체 로르산'; if (S.stage === 2) nm += ' · 관찰 끝'; tagBox(c, '지금: ' + nm, 215, 396, '#ffd60a', 21); }
        c.fillStyle = 'rgba(150,170,190,.07)'; rr(c, BOX.x0, BOX.y0, BOX.x1 - BOX.x0, BOX.y1 - BOX.y0, 14); c.fill();
        var nf = nFree();
        P.forEach(function (p) { ball(c, p.x, p.y, RP, PCOL[0], PCOL[1]); });
        c.strokeStyle = 'rgba(220,235,255,.85)'; c.lineWidth = 6; c.beginPath(); c.moveTo(BOX.x0 - 4, BOX.y0 - 4); c.lineTo(BOX.x0 - 4, BOX.y1 + 4); c.lineTo(BOX.x1 + 4, BOX.y1 + 4); c.lineTo(BOX.x1 + 4, BOX.y0 - 4); c.stroke();
        txt(c, '시험관 속 입자 모형 (36개)', 600, 52, '#cfe0f5', 20, 'left', 800);
        tagBox(c, '자리를 잡은 입자 ' + (N - nf) + '개 · 움직이는 입자 ' + nf + '개', (BOX.x0 + BOX.x1) / 2, BOX.y1 + 32, '#7cf29a', 17);
        drawBars(c);
        drawGraph(c);
      }
    };
    return core;
  }

  /* =====================================================================
     냉각 곡선 읽기 : 이름 카드를 곡선의 구간에 끌어 놓기
     ===================================================================== */
  function curvePts(x0, y0, w, h) { return CURVE.map(function (p) { return [x0 + p[0] * w, y0 + h - p[1] * h]; }); }
  /* 카드 위 작은 입자 모형 (k: 0 고체 1 굳는/녹는 중 2 액체 3 액화/기화 중 4 기체) */
  function miniModel(c, x, y, w, h, k) {
    var i, j, r = Math.min(w, h) / 18, pts = [];
    var seeds = [[.12, .2], [.78, .15], [.4, .3], [.62, .08], [.25, .55], [.9, .45], [.5, .62], [.08, .8], [.7, .78], [.35, .9], [.93, .9], [.55, .38]];
    if (k === 0) { for (j = 0; j < 3; j++) for (i = 0; i < 4; i++) pts.push([.2 + i * .2, .5 + j * .2]); }
    else if (k === 1) { for (j = 0; j < 2; j++) for (i = 0; i < 3; i++) pts.push([.14 + i * .16, .62 + j * .2]); [[.68, .84], [.8, .66], [.9, .86], [.74, .5], [.58, .9], [.88, .5]].forEach(function (q) { pts.push(q); }); }
    else if (k === 2) { [[.12, .86], [.3, .88], [.5, .84], [.7, .88], [.88, .85], [.2, .68], [.4, .7], [.6, .66], [.8, .7], [.3, .5], [.52, .52], [.72, .5]].forEach(function (q) { pts.push(q); }); }
    else if (k === 3) { [[.14, .88], [.34, .86], [.54, .9], [.74, .86], [.9, .88], [.24, .72], [.5, .7], [.78, .72]].forEach(function (q) { pts.push(q); }); [[.2, .3], [.6, .22], [.84, .4], [.4, .5]].forEach(function (q) { pts.push(q); }); }
    else { seeds.forEach(function (q) { pts.push(q); }); }
    pts.forEach(function (q) { ball(c, x + q[0] * w, y + q[1] * h - h * .08, r, PCOL[0], PCOL[1]); });
  }
  var MODEL_OF = [4, 3, 2, 1, 0];   /* 구간 번호 → 카드 속 입자 모형 */
  function createCurve() {
    var W = 1120, H = 760, PX = 90, PY = 110, PW = 700, PH = 400;
    var pts = curvePts(PX, PY, PW, PH);
    var CARDS = [0, 1, 2, 3, 4], ORD = [3, 0, 4, 1, 2];
    var CW = 200, CHh = 112, TRY = 618;
    var S, logs = [], placedN = 0;
    var SEGT = [
      ['기체 구간', '온도 ▼ 내려가요 · 입자가 멀리 흩어져 날아다니는 채로 열을 잃어요'],
      ['액화 구간', '온도 <b>일정</b> · 열을 방출하는데 온도는 안 내려가요. 입자 사이가 가까워지고 배열이 바뀌며 열을 내놓아요'],
      ['액체 구간', '온도 ▼ 내려가요 · 모두 액체가 된 뒤에는 잃는 열만큼 온도가 내려가요'],
      ['응고 구간', '온도 <b>일정</b> · 열을 방출하는데 온도는 안 내려가요. 입자 배열이 규칙적으로 바뀌며 열을 내놓아요'],
      ['고체 구간', '온도 ▼ 내려가요 · 모두 굳은 뒤에는 잃는 열만큼 온도가 내려가요']];
    function slot(k) { var a = pts[k], b = pts[k + 1]; return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 }; }
    function home(i) { return { x: 30 + ORD.indexOf(i) * (CW + 12), y: TRY }; }
    function reset() { S = { c: CARDS.map(function (k) { var h = home(k); return { k: k, x: h.x, y: h.y, put: -1, shake: 0 }; }), drag: -1, ox: 0, oy: 0, msg: '', mt: 0, hov: -1 }; placedN = 0; }
    reset();
    function nearSlot(x, y) { var best = -1, bd = 1e9; for (var k = 0; k < 5; k++) { var s = slot(k), d = Math.hypot(x - s.x, y - s.y); if (d < bd) { bd = d; best = k; } } return bd < 95 ? best : -1; }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: placedN }; },
      step: function (dt) { S.c.forEach(function (cd) { if (cd.shake > 0) cd.shake -= dt; }); if (S.mt > 0) S.mt -= dt; },
      down: function (x, y) {
        for (var i = S.c.length - 1; i >= 0; i--) { var cd = S.c[i]; if (cd.put < 0 && x > cd.x && x < cd.x + CW && y > cd.y && y < cd.y + CHh) { S.drag = i; S.ox = x - cd.x; S.oy = y - cd.y; var t = S.c.splice(i, 1)[0]; S.c.push(t); S.drag = S.c.length - 1; return true; } }
        return false;
      },
      move: function (x, y) { if (S.drag < 0) return; var cd = S.c[S.drag]; cd.x = cl(x - S.ox, 0, W - CW); cd.y = cl(y - S.oy, 70, H - CHh); S.hov = nearSlot(cd.x + CW / 2, cd.y + CHh / 2); },
      up: function () {
        if (S.drag < 0) return; var cd = S.c[S.drag]; S.drag = -1; var s = nearSlot(cd.x + CW / 2, cd.y + CHh / 2); S.hov = -1;
        if (s < 0) { var h = home(cd.k); cd.x = h.x; cd.y = h.y; return; }
        var occupied = S.c.some(function (o) { return o !== cd && o.put === s; });
        if (s === cd.k && !occupied) { cd.put = s; placedN++; logs.push('<b>' + SEGT[s][0] + '</b> · ' + SEGT[s][1]); S.msg = ''; if (placedN === 5) { logs.push('온도가 일정한 구간은 두 곳, 액화와 응고예요. 열을 방출하는데도 온도가 내려가지 않아요.'); } }
        else { cd.shake = .5; var h2 = home(cd.k); cd.x = h2.x; cd.y = h2.y; S.msg = (s === 1 || s === 3) ? '평평한 구간이에요. 온도가 일정할 때는 입자 배열이 어떻게 되고 있을까요?' : '온도가 내려가는 구간이에요. 입자 모형이 한 가지 상태로만 되어 있는지 살펴봐요.'; S.mt = 4; }
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        txt(c, '카드를 끌어 곡선의 알맞은 자리에 놓아요', 30, 52, '#e8eef6', 28, 'left', 900);
        c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, PX - 10, PY - 20, PW + 40, PH + 70, 12); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(PX, PY - 10); c.lineTo(PX, PY + PH + 14); c.lineTo(PX + PW + 22, PY + PH + 14); c.stroke();
        txt(c, '온도', PX + 8, PY - 26, '#cfe0f5', 20, 'left', 800); txt(c, '열을 일정하게 잃은 시간', PX + PW + 20, PY + PH + 46, '#cfe0f5', 20, 'right', 800);
        var k;
        for (k = 0; k < 5; k++) { var a = pts[k], b = pts[k + 1], on = S.c.some(function (o) { return o.put === k; }), flat = k === 1 || k === 3;
          c.lineCap = 'round'; c.strokeStyle = on ? (flat ? '#ffd60a' : '#7cf29a') : 'rgba(255,255,255,.75)'; c.lineWidth = on ? 10 : 6; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
        for (k = 0; k < 5; k++) { var s = slot(k), pl = S.c.filter(function (o) { return o.put === k; })[0], hv = S.hov === k, flat2 = k === 1 || k === 3;
          if (pl) { var lbl = SEGN[k]; c.font = '900 22px Pretendard Variable, system-ui'; var tw = c.measureText(lbl).width + 26, ty = flat2 ? s.y - 44 : s.y - 40; c.fillStyle = 'rgba(10,14,22,.92)'; rr(c, s.x - tw / 2, ty - 26, tw, 40, 12); c.fill(); c.strokeStyle = flat2 ? '#ffd60a' : '#7cf29a'; c.lineWidth = 3; rr(c, s.x - tw / 2, ty - 26, tw, 40, 12); c.stroke(); txt(c, lbl, s.x, ty + 4, flat2 ? '#ffd60a' : '#7cf29a', 22, 'center', 900); }
          else { c.fillStyle = hv ? 'rgba(255,255,255,.3)' : 'rgba(255,255,255,.12)'; c.beginPath(); c.arc(s.x, s.y, 30, 0, TAU); c.fill(); c.strokeStyle = hv ? '#fff' : 'rgba(255,255,255,.6)'; c.lineWidth = hv ? 5 : 3; c.setLineDash([8, 6]); c.beginPath(); c.arc(s.x, s.y, 30, 0, TAU); c.stroke(); c.setLineDash([]); txt(c, '?', s.x, s.y + 11, '#fff', 32, 'center', 900); } }
        if (S.mt > 0 && S.msg) tagBox(c, S.msg, 570, 594, '#ffb4a8', 20);
        if (placedN === 5) { tagBox(c, '열을 방출하는 구간 2곳은 온도가 일정해요', PX + 330, PY + PH + 110, '#ffd60a', 22); }
        txt(c, '이름 카드', 30, TRY - 14, '#aeb8c6', 18, 'left', 800);
        S.c.forEach(function (cd) {
          if (cd.put >= 0) return;
          var sh = cd.shake > 0 ? Math.sin(cd.shake * 60) * 6 : 0, x = cd.x + sh, y = cd.y, flat = cd.k === 1 || cd.k === 3, lift = S.drag >= 0 && S.c[S.drag] === cd;
          c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, x + 3, y + 5, CW, CHh, 14); c.fill();
          c.fillStyle = lift ? '#2b3a52' : '#1b2638'; rr(c, x, y, CW, CHh, 14); c.fill(); c.strokeStyle = lift ? '#fff' : (flat ? 'rgba(255,214,10,.8)' : 'rgba(124,242,154,.7)'); c.lineWidth = lift ? 5 : 3; rr(c, x, y, CW, CHh, 14); c.stroke();
          txt(c, SEGN[cd.k], x + 12, y + 32, '#fff', 24, 'left', 900);
          miniModel(c, x + 10, y + 40, CW - 20, CHh - 46, MODEL_OF[cd.k]);
        });
      }
    };
    return core;
  }

  /* =====================================================================
     열 출입 분류 : 상태 변화 카드를 「열 흡수」「열 방출」 상자에 끌어 놓기
     ===================================================================== */
  function createSort() {
    var W = 1120, H = 760, CW = 330, CHh = 104;
    var BINS = [{ k: 'abs', x: 30, y: 96, w: 515, h: 330, t: '열을 흡수하는 상태 변화', sub: '주위에서 열이 들어와요', col: '#7ab8ff' }, { k: 'rel', x: 575, y: 96, w: 515, h: 330, t: '열을 방출하는 상태 변화', sub: '주위로 열이 나가요', col: '#ff9f6a' }];
    var DEFS = [
      { n: '융해', ex: '얼음이 녹아요', k: 'abs', say: '입자 배열이 불규칙해지며 열을 <b>흡수</b>해요 · 주위의 열이 들어가므로 주위의 온도가 낮아져요' },
      { n: '기화', ex: '젖은 빨래가 말라요', k: 'abs', say: '입자 사이가 멀어지며 열을 <b>흡수</b>해요 · 주위의 열이 들어가므로 주위의 온도가 낮아져요' },
      { n: '승화 (고체→기체)', ex: '드라이아이스가 작아져요', k: 'abs', say: '고체에서 기체로 바뀌며 열을 <b>흡수</b>해요 · 주위의 온도가 낮아져요' },
      { n: '응고', ex: '물이 얼어요', k: 'rel', say: '입자 배열이 규칙적으로 바뀌며 열을 <b>방출</b>해요 · 방출한 열이 주위로 나가 주위의 온도가 높아져요' },
      { n: '액화', ex: '찬 컵에 물방울이 맺혀요', k: 'rel', say: '입자 사이가 가까워지며 열을 <b>방출</b>해요 · 방출한 열이 주위로 나가 주위의 온도가 높아져요' },
      { n: '승화 (기체→고체)', ex: '유리창에 서리가 껴요', k: 'rel', say: '기체에서 고체로 바뀌며 열을 <b>방출</b>해요 · 주위의 온도가 높아져요' }];
    var ORD = [3, 0, 4, 1, 5, 2];
    var S, logs = [], placedN = 0;
    function home(i) { var p = ORD.indexOf(i); return { x: 30 + (p % 3) * (CW + 20) + (p % 3 === 2 ? 0 : 0), y: 484 + Math.floor(p / 3) * (CHh + 14) }; }
    function reset() { S = { c: DEFS.map(function (d, i) { var h = home(i); return { i: i, x: h.x, y: h.y, put: '', shake: 0 }; }), drag: -1, ox: 0, oy: 0, msg: '', mt: 0, hov: '' }; placedN = 0; }
    reset();
    function binAt(x, y) { for (var i = 0; i < 2; i++) { var b = BINS[i]; if (x > b.x - 10 && x < b.x + b.w + 10 && y > b.y - 10 && y < b.y + b.h + 10) return b.k; } return ''; }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: placedN }; },
      step: function (dt) { S.c.forEach(function (cd) { if (cd.shake > 0) cd.shake -= dt; }); if (S.mt > 0) S.mt -= dt; },
      down: function (x, y) {
        for (var i = S.c.length - 1; i >= 0; i--) { var cd = S.c[i]; if (!cd.put && x > cd.x && x < cd.x + CW && y > cd.y && y < cd.y + CHh) { var t = S.c.splice(i, 1)[0]; S.c.push(t); S.drag = S.c.length - 1; S.ox = x - cd.x; S.oy = y - cd.y; return true; } }
        return false;
      },
      move: function (x, y) { if (S.drag < 0) return; var cd = S.c[S.drag]; cd.x = cl(x - S.ox, 0, W - CW); cd.y = cl(y - S.oy, 70, H - CHh); S.hov = binAt(cd.x + CW / 2, cd.y + CHh / 2); },
      up: function () {
        if (S.drag < 0) return; var cd = S.c[S.drag]; S.drag = -1; var b = binAt(cd.x + CW / 2, cd.y + CHh / 2); S.hov = '';
        var h = home(cd.i);
        if (!b) { cd.x = h.x; cd.y = h.y; return; }
        var d = DEFS[cd.i];
        if (b === d.k) { cd.put = b; placedN++; logs.push('<b>' + d.n + '</b> (' + d.ex + ') · ' + d.say); S.msg = ''; if (placedN === 6) logs.push('입자 배열이 불규칙해지면 열을 <b>흡수</b>하고, 규칙적으로 바뀌면 열을 <b>방출</b>해요.'); }
        else { cd.shake = .5; cd.x = h.x; cd.y = h.y; S.msg = b === 'abs' ? '이 변화에서는 입자 배열이 더 규칙적으로 바뀌어요. 규칙적으로 바뀔 때 열은 어떻게 될까요?' : '이 변화에서는 입자 배열이 더 불규칙해져요. 불규칙해지려면 열이 필요해요.'; S.mt = 4.5; }
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        txt(c, '카드를 끌어 알맞은 상자에 놓아요', 30, 52, '#e8eef6', 28, 'left', 900);
        BINS.forEach(function (b) {
          var hv = S.hov === b.k; c.fillStyle = hv ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.06)'; rr(c, b.x, b.y, b.w, b.h, 16); c.fill();
          c.strokeStyle = b.col; c.lineWidth = hv ? 6 : 3; if (!hv) c.setLineDash([10, 8]); rr(c, b.x, b.y, b.w, b.h, 16); c.stroke(); c.setLineDash([]);
          txt(c, b.t, b.x + 22, b.y + 42, b.col, 29, 'left', 900); txt(c, b.sub, b.x + 22, b.y + 78, '#cfe0f5', 21, 'left', 700);
          var n = 0; S.c.forEach(function (cd) { if (cd.put === b.k) { var yy = b.y + 106 + n * 70; c.fillStyle = 'rgba(10,14,22,.9)'; rr(c, b.x + 22, yy, b.w - 44, 58, 12); c.fill(); c.strokeStyle = b.col; c.lineWidth = 2.5; rr(c, b.x + 22, yy, b.w - 44, 58, 12); c.stroke(); txt(c, DEFS[cd.i].n, b.x + 40, yy + 38, '#fff', 26, 'left', 900); n++; } });
        });
        if (S.mt > 0 && S.msg) tagBox(c, S.msg, 560, 448, '#ffb4a8', 20);
        if (placedN === 6) tagBox(c, '배열이 규칙적으로 바뀌면 열 방출, 불규칙해지면 열 흡수', 560, 448, '#ffd60a', 22);
        txt(c, '상태 변화 카드', 30, 474, '#aeb8c6', 18, 'left', 800);
        S.c.forEach(function (cd) {
          if (cd.put) return;
          var d = DEFS[cd.i], sh = cd.shake > 0 ? Math.sin(cd.shake * 60) * 6 : 0, x = cd.x + sh, y = cd.y, lift = S.drag >= 0 && S.c[S.drag] === cd;
          c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, x + 3, y + 5, CW, CHh, 14); c.fill();
          c.fillStyle = lift ? '#2b3a52' : '#1b2638'; rr(c, x, y, CW, CHh, 14); c.fill(); c.strokeStyle = lift ? '#fff' : 'rgba(200,215,235,.7)'; c.lineWidth = lift ? 5 : 3; rr(c, x, y, CW, CHh, 14); c.stroke();
          txt(c, d.n, x + 16, y + 42, '#fff', 26, 'left', 900); txt(c, d.ex, x + 16, y + 82, '#aeb8c6', 21, 'left', 700);
        });
      }
    };
    return core;
  }

  /* ---------- 정리·개념에서 같이 쓰는 그림 : 냉각 곡선 + 움직이는 점 ---------- */
  function curveCloud(o) {
    return {
      draw: function (c, u, opt) {
        opt = opt || {}; var p = curvePts(o.x0, o.y0, o.w, o.h), k;
        if (opt.axes !== false) { c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(o.x0, o.y0 - 6); c.lineTo(o.x0, o.y0 + o.h + 6); c.lineTo(o.x0 + o.w + 14, o.y0 + o.h + 6); c.stroke(); }
        for (k = 0; k < 5; k++) { var hi = opt.hi && opt.hi.indexOf(k) >= 0, flat = k === 1 || k === 3;
          c.lineCap = 'round'; c.strokeStyle = hi ? (flat ? '#ffd60a' : '#7cf29a') : 'rgba(255,255,255,.6)'; c.lineWidth = hi ? 9 : 5; c.beginPath(); c.moveTo(p[k][0], p[k][1]); c.lineTo(p[k + 1][0], p[k + 1][1]); c.stroke(); }
        if (opt.labels) { [['기체', 0], ['액화', 1], ['액체', 2], ['응고', 3], ['고체', 4]].forEach(function (l) { var a = p[l[1]], b = p[l[1] + 1], fl = l[1] === 1 || l[1] === 3; txt(c, l[0], (a[0] + b[0]) / 2 + (fl ? 0 : 22), (a[1] + b[1]) / 2 + (fl ? -16 : -14), fl ? '#ffd60a' : '#7cf29a', opt.fs || 22, 'center', 900); }); }
        if (u != null) { var tot = 0, ls = [], s; for (k = 0; k < 5; k++) { s = Math.hypot(p[k + 1][0] - p[k][0], p[k + 1][1] - p[k][1]); ls.push(s); tot += s; } var d = cl(u, 0, 1) * tot, q = 0;
          for (k = 0; k < 5; k++) { if (d <= q + ls[k] || k === 4) { var f = cl((d - q) / ls[k], 0, 1); var x = p[k][0] + (p[k + 1][0] - p[k][0]) * f, y = p[k][1] + (p[k + 1][1] - p[k][1]) * f; c.fillStyle = '#fff'; c.strokeStyle = '#ff9f0a'; c.lineWidth = 5; c.beginPath(); c.arc(x, y, 11, 0, TAU); c.fill(); c.stroke(); return k; } q += ls[k]; } }
        return -1;
      },
      pts: function () { return curvePts(o.x0, o.y0, o.w, o.h); }
    };
  }

  window.ST7 = { createCool: createCool, createCurve: createCurve, createSort: createSort, curveCloud: curveCloud, miniModel: miniModel, SEGN: SEGN, CURVE: CURVE };
})();
