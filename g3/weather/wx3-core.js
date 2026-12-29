/* 날씨와 기후 변화 3차시 실험 core (교사 화면과 학생 태블릿이 함께 씀) · 전역 WX3
   - createGreen : 대기를 끌어 씌우거나 걷어 내며 지표 온도와 복사 평형을 비교 (지구처럼 / 달처럼)
   - createBudget: 지구의 복사 평형 그림에 숫자 카드(30·20·50·70) 놓기
   모형: 햇빛 100 가운데 30은 반사(대기 유무와 관계없이 같다고 둠). 대기가 있으면 20은 대기, 50은 지표가 흡수.
         대기는 지표에서 나온 적외선의 대부분(ε≈0.95)을 흡수하고 위(우주)와 아래(지표)로 똑같이 다시 내보냄.
         평형에서 지표 온도: 대기 있음 약 288 K(약 15 ℃), 대기 없음 약 255 K. 화면에는 숫자 대신 「훨씬 낮다」로만 보여 줌.
   과학 약속: 대기는 유리 뚜껑처럼 에너지를 가두지 않는다. 흡수한 만큼 다시 내보내고, 평형에서 흡수 = 방출(둘 다 0 아님).
   시간은 빠르게, 에너지 점·물결은 모형(화면에 밝힘). 실제 달은 지구보다 햇빛을 덜 반사함(이 모형은 반사를 같게 둠).
   공통 틀: step(dt) · draw(c) · down(x,y) · move(x,y) · up() · take() · info() · reset() · 캔버스 1120×760
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
var F = 'Pretendard Variable, Pretendard, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 24) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function rr(c, x, y, w, h, r, fill) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } }
function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
function arrow(c, x1, y1, x2, y2, col, w) { w = w || 4; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.fill(); }
function tagBox(c, s, x, y, col, px, bg) { px = px || 20; c.font = '700 ' + px + 'px ' + F; var w = c.measureText(s).width + 22; rr(c, x - w / 2, y - px * 1.05, w, px * 1.55, 9, bg || 'rgba(10,14,22,.82)'); txt(c, s, x, y, col, px); }
/* 물결(적외선) 한 조각: (x,y)에서 방향 dir(위 -1, 아래 +1)으로 길이 len */
function wave(c, x, y, dir, len, col, a) { c.globalAlpha = a == null ? 1 : a; c.strokeStyle = col; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); for (var q = 0; q <= len; q += 3) { var xx = x + Math.sin(q * .45) * 6, yy = y - dir * q; if (q) c.lineTo(xx, yy); else c.moveTo(xx, yy); } c.stroke(); c.globalAlpha = 1; }
var SUN = '#ffd60a', IRC = '#ff6b4a', REF = '#e8eef5', AIRC = 'rgba(100,190,255,';

/* ---------- 에너지 수지 모형 (햇빛 100 단위) ---------- */
var EPS = 0.946, S_EQ = 60 / (1 - EPS / 2), SIG = S_EQ / Math.pow(288, 4);
var CS = 4.75, CA = 1.5; /* 열용량(그림용): 평형까지 약 몇 초 */
function eqT(on) { return on ? 288 : Math.pow(70 / SIG, .25); }

/* ============================================================
   1. 대기 씌우기 : 지구처럼(대기 있음) ↔ 달처럼(대기 없음)
   ============================================================ */
function createGreen() {
  var W = 1120, H = 760;
  var SX0 = 0, SX1 = 690;                 /* 장면 */
  var GY = 640;                           /* 지표 윗면 */
  var AY0 = 300, AY1 = 410;               /* 대기 띠 */
  var TRAY = { x: 500, y: 112, w: 176, h: 64 }; /* 대기 보관함 */
  var GX0 = 730, GX1 = 1096, GY0 = 70, GY1 = 330; /* 그래프 */
  var S, out = [], t = 0;
  function reset() {
    S = { on: false, Ts: eqT(false), Ta: 250, drag: null, dx: 0, dy: 0, ax: 0, ay: 0, started: false,
      hist: [], ht: 0, calm: 0, eq: false, eqOn: false, eqOff: false, ever: false, showRef: false, sun: [], ir: [], acc: { s: 0, g: 0, a: 0 }, n: 0, hint: 0 };
  }
  reset();
  function say(s) { out.push(s); }
  /* 지금 흐름(햇빛 100 단위) */
  function flux() {
    var g = SIG * Math.pow(S.Ts, 4), a = SIG * Math.pow(S.Ta, 4);
    if (S.on) return { gUp: g, aAbs: EPS * g, aUp: EPS * a, aDown: EPS * a, space: (1 - EPS) * g + EPS * a, gIn: 50 + EPS * a, sunG: 50, sunA: 20, netG: 50 + EPS * a - g, netA: 20 + EPS * g - 2 * EPS * a };
    return { gUp: g, aAbs: 0, aUp: 0, aDown: 0, space: g, gIn: 70, sunG: 70, sunA: 0, netG: 70 - g, netA: 0 };
  }
  function physics(dt) {
    var n = Math.max(1, Math.round(dt / .01)), h = dt / n;
    for (var i = 0; i < n; i++) { var f = flux(); S.Ts += f.netG / CS * h; if (S.on) S.Ta += f.netA / CA * h; }
  }
  function setOn(v) {
    if (v === S.on) return;
    S.on = v; S.calm = 0; S.eq = false;
    if (v) { S.Ta = Math.pow((20 + EPS * SIG * Math.pow(S.Ts, 4)) / (2 * EPS * SIG), .25); } /* 대기는 처음 들어올 때 그 자리 평형 온도로 */
    if (!S.started) { S.started = true; S.hist = [[0, S.Ts]]; S.ht = 0; }
    if (v) { S.ever = true; if (S.n < 1) S.n = 1; say('대기를 씌웠어요. 햇빛은 대기를 거의 그대로 통과해요. 땅에서 나온 에너지(적외선)는 대기가 <b>흡수</b>했다가 <b>위와 아래로</b> 다시 내보내요.'); }
    else say('대기를 걷었어요. 땅에서 나온 에너지가 <b>바로 우주로</b> 나가요.');
  }
  /* 에너지 점과 물결 만들기 */
  var K = .075; /* 1 단위당 1초에 만드는 점 수(그림용) */
  function spawn(dt) {
    var f = flux();
    S.acc.s += 100 * K * dt; while (S.acc.s >= 1) { S.acc.s--; var r = Math.random(), kind = r < .3 ? 'ref' : (S.on && r < .5 ? 'air' : 'gnd'); S.sun.push({ x: 120 + Math.random() * 340, y: 96, k: kind, up: false }); }
    S.acc.g += f.gUp * K * dt; while (S.acc.g >= 1) { S.acc.g--; S.ir.push({ x: 40 + Math.random() * 620, y: GY - 4, d: -1, k: S.on && Math.random() < EPS ? 'abs' : 'out' }); }
    if (S.on) { S.acc.a += f.aUp * 2 * K * dt; while (S.acc.a >= 1) { S.acc.a--; var dn = Math.random() < .5; S.ir.push({ x: 40 + Math.random() * 620, y: dn ? AY1 - 6 : AY0 + 6, d: dn ? 1 : -1, k: dn ? 'down' : 'out', fromA: true }); } }
  }
  function move(dt) {
    var v = 230;
    S.sun = S.sun.filter(function (p) {
      if (!p.up) { p.y += v * dt; p.x += v * .18 * dt;
        if (p.k === 'ref' && p.y >= (S.on ? AY0 + 10 : GY - 6)) p.up = true;
        else if (p.k === 'air' && p.y >= (AY0 + AY1) / 2) { if (!S.on) p.k = 'gnd'; else return false; }
        else if (p.k === 'gnd' && p.y >= GY - 2) return false;
      } else { p.y -= v * dt; p.x += v * .18 * dt; if (p.y < 70) return false; }
      return p.x < SX1 - 8;
    });
    S.ir = S.ir.filter(function (p) {
      p.y += p.d * 150 * dt;
      if (p.d < 0 && p.k === 'abs') { if (!S.on) p.k = 'out'; else if (p.y <= (AY0 + AY1) / 2) return false; }
      if (p.d > 0 && p.y >= GY - 2) return false;
      return p.y > 60;
    });
  }
  function graph(c) {
    rr(c, GX0 - 10, GY0 - 44, GX1 - GX0 + 20, GY1 - GY0 + 96, 16, 'rgba(255,255,255,.06)');
    txt(c, '지표 온도', GX0 + 4, GY0 - 14, '#f5f5f7', 22, 'left', 800);
    c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2; c.beginPath(); c.moveTo(GX0 + 40, GY0); c.lineTo(GX0 + 40, GY1); c.lineTo(GX1, GY1); c.stroke();
    txt(c, '따뜻함', GX0 + 32, GY0 + 18, '#ffb067', 17, 'right', 700); txt(c, '차가움', GX0 + 32, GY1 - 4, '#64d2ff', 17, 'right', 700);
    txt(c, '시간 → (빠르게)', GX1, GY1 + 28, 'rgba(255,255,255,.7)', 17, 'right', 600);
    function Y(T) { return GY1 - (T - 236) / (300 - 236) * (GY1 - GY0); }
    var span = 30, t1 = Math.max(span, S.ht), t0 = t1 - span, X = function (tt) { return GX0 + 40 + (tt - t0) / span * (GX1 - GX0 - 40); };
    if (S.showRef) { c.setLineDash([8, 6]); c.strokeStyle = 'rgba(255,214,10,.8)'; c.lineWidth = 2; c.beginPath(); c.moveTo(GX0 + 40, Y(288)); c.lineTo(GX1, Y(288)); c.stroke(); c.setLineDash([]); tagBox(c, '지구 평균 약 15 ℃', GX1 - 100, Y(288) - 10, '#ffd60a', 16); }
    if (!S.started) { txt(c, '대기를 옮기면 그려져요', (GX0 + GX1) / 2 + 20, (GY0 + GY1) / 2 + 8, 'rgba(255,255,255,.55)', 20, 'center', 700); return; }
    c.strokeStyle = '#ff9f0a'; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath(); var first = true;
    S.hist.forEach(function (p) { if (p[0] < t0) return; var x = X(p[0]), y = Y(p[1]); if (first) { c.moveTo(x, y); first = false; } else c.lineTo(x, y); });
    c.stroke();
    var last = S.hist[S.hist.length - 1]; if (last) dot(c, X(last[0]), Y(last[1]), 7, '#ff9f0a');
  }
  function bars(c) {
    var x0 = GX0, y0 = 430, f = flux(), MX = 120, L = GX1 - x0 - 4;
    rr(c, x0 - 10, y0 - 46, GX1 - x0 + 20, 262, 16, 'rgba(255,255,255,.06)');
    txt(c, '에너지 비교 (모형)', x0 + 4, y0 - 16, '#f5f5f7', 22, 'left', 800);
    if (!S.started) { txt(c, '대기를 옮기면 보여요', (x0 + GX1) / 2, y0 + 90, 'rgba(255,255,255,.55)', 20, 'center', 700); return; }
    var rows = [['흡수한 햇빛', 70, SUN], ['우주로 나간 에너지', f.space, IRC], ['지표가 받는 에너지', f.gIn, '#ffb067']];
    rows.forEach(function (r, i) { var y = y0 + 14 + i * 62; txt(c, r[0], x0, y + 4, '#e5e5ea', 19, 'left', 700); rr(c, x0, y + 14, L, 22, 8, 'rgba(255,255,255,.1)'); rr(c, x0, y + 14, Math.max(4, L * Math.min(r[1], MX) / MX), 22, 8, r[2]); });
    var same = Math.abs(f.space - 70) < 1.2;
    txt(c, same ? '흡수 = 방출 → 복사 평형' : (f.space < 70 ? '흡수 > 방출 → 온도가 올라가요' : '흡수 < 방출 → 온도가 내려가요'), x0, y0 + 196, same ? '#30d158' : '#ffd60a', 19, 'left', 800);
  }
  function draw(c) {
    c.clearRect(0, 0, W, H);
    var g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, '#02040b'); g.addColorStop(1, S.on ? '#123a63' : '#0b1220'); c.fillStyle = g; c.fillRect(SX0, 0, SX1 - SX0, GY);
    for (var i = 0; i < 30; i++) { var a = (Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1), b = (Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1); c.globalAlpha = .25 + .5 * Math.abs(Math.sin(t + i)); dot(c, 20 + a * 640, 20 + b * 240, 1.6, '#fff'); } c.globalAlpha = 1;
    /* 태양 */
    var sg = c.createRadialGradient(54, 52, 6, 54, 52, 90); sg.addColorStop(0, '#fff6c0'); sg.addColorStop(.4, '#ffd60a'); sg.addColorStop(1, 'rgba(255,214,10,0)'); c.fillStyle = sg; c.fillRect(0, 0, 150, 150);
    txt(c, '태양', 110, 40, '#ffd60a', 20, 'left', 800);
    txt(c, '우주', 640, 40, '#c8d2dc', 22, 'right', 800);
    /* 대기 띠 */
    if (S.on && !S.drag) { var ag = c.createLinearGradient(0, AY0, 0, AY1); ag.addColorStop(0, AIRC + '.10)'); ag.addColorStop(.5, AIRC + '.32)'); ag.addColorStop(1, AIRC + '.14)'); rr(c, SX0 + 10, AY0, SX1 - 20, AY1 - AY0, 18, ag); c.strokeStyle = AIRC + '.6)'; c.lineWidth = 2; c.stroke();
      txt(c, '대기 (온실 기체 포함)', 26, AY0 + 30, '#bfe3ff', 20, 'left', 800); }
    else if (!S.drag) { c.setLineDash([10, 8]); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.beginPath(); c.roundRect(SX0 + 10, AY0, SX1 - 20, AY1 - AY0, 18); c.stroke(); c.setLineDash([]); txt(c, '대기를 놓는 곳', 26, AY0 + 30, 'rgba(255,255,255,.55)', 20, 'left', 700); }
    /* 지표 */
    var gg = c.createLinearGradient(0, GY, 0, H); gg.addColorStop(0, S.on ? '#4f7a3a' : '#6f7378'); gg.addColorStop(1, S.on ? '#2f4f22' : '#45484c'); c.fillStyle = gg; c.fillRect(SX0, GY, SX1 - SX0, H - GY);
    txt(c, S.on ? '지표 · 대기 있음 (지구처럼)' : '지표 · 대기 없음 (달처럼)', 22, GY + 40, '#fff', 22, 'left', 800);
    /* 온도계 (숫자 없음) */
    var tx = 640, ty0 = 470, ty1 = 620, fr = Math.max(0, Math.min(1, (S.Ts - 236) / (300 - 236)));
    rr(c, tx - 12, ty0, 24, ty1 - ty0, 12, 'rgba(255,255,255,.85)'); rr(c, tx - 7, ty1 - (ty1 - ty0 - 10) * fr - 4, 14, (ty1 - ty0 - 10) * fr + 4, 7, '#ff453a'); dot(c, tx, ty1 + 8, 16, '#ff453a');
    txt(c, '지표 온도', tx, ty0 - 12, '#f5f5f7', 17, 'center', 700);
    /* 햇빛 점 */
    S.sun.forEach(function (p) { var col = p.up ? REF : SUN; c.strokeStyle = col; c.globalAlpha = .45; c.lineWidth = 3; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x - (p.up ? -1 : 1) * 4, p.y + (p.up ? 18 : -18)); c.stroke(); c.globalAlpha = 1; dot(c, p.x, p.y, 6, col); });
    /* 적외선 물결 */
    S.ir.forEach(function (p) { wave(c, p.x, p.y, -p.d, 30, IRC, p.fromA ? .9 : 1); });
    /* 보관함 · 대기 조각 */
    if (!S.on || S.drag) { rr(c, TRAY.x, TRAY.y, TRAY.w, TRAY.h, 14, 'rgba(255,255,255,.08)'); c.setLineDash([6, 6]); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2; c.beginPath(); c.roundRect(TRAY.x, TRAY.y, TRAY.w, TRAY.h, 14); c.stroke(); c.setLineDash([]); txt(c, '보관함', TRAY.x + TRAY.w / 2, TRAY.y - 8, 'rgba(255,255,255,.6)', 16, 'center', 700); }
    if (S.drag) { var w = 300, h = 70; var dg = c.createLinearGradient(0, S.ay - h / 2, 0, S.ay + h / 2); dg.addColorStop(0, AIRC + '.25)'); dg.addColorStop(.5, AIRC + '.55)'); dg.addColorStop(1, AIRC + '.25)'); rr(c, S.ax - w / 2, S.ay - h / 2, w, h, 16, dg); txt(c, '대기', S.ax, S.ay + 8, '#fff', 24, 'center', 800); }
    else if (!S.on) { var cxm = TRAY.x + TRAY.w / 2, cym = TRAY.y + TRAY.h / 2, dg2 = c.createLinearGradient(0, TRAY.y, 0, TRAY.y + TRAY.h); dg2.addColorStop(0, AIRC + '.25)'); dg2.addColorStop(.5, AIRC + '.6)'); dg2.addColorStop(1, AIRC + '.25)'); rr(c, TRAY.x + 6, TRAY.y + 6, TRAY.w - 12, TRAY.h - 12, 12, dg2); txt(c, '대기', cxm, cym + 8, '#fff', 24, 'center', 800);
      if (!S.ever) { c.globalAlpha = .55 + .45 * Math.sin(t * 4); arrow(c, cxm, TRAY.y + TRAY.h + 12, cxm - 40, AY0 - 14, '#ffd60a', 6); c.globalAlpha = 1; tagBox(c, '끌어서 씌워요', cxm - 70, AY0 - 40, '#ffd60a', 20); } }
    else if (S.on && S.n >= 2 && !S.eqOff) { tagBox(c, '대기를 끌어 보관함으로 걷어 봐요', 470, AY1 + 44, '#ffd60a', 19); }
    /* 범례 */
    var ly = 712; dot(c, 420, ly - 6, 6, SUN); txt(c, '햇빛', 434, ly, '#ffe680', 18, 'left', 700); dot(c, 490, ly - 6, 6, REF); txt(c, '반사', 504, ly, REF, 18, 'left', 700);
    wave(c, 566, ly + 8, 1, 22, IRC); txt(c, '적외선', 580, ly, '#ffb3a1', 18, 'left', 700);
    txt(c, '모형 · 시간 빠르게 · 점과 물결은 에너지의 흐름', 22, 748, 'rgba(255,255,255,.65)', 16, 'left', 600);
    graph(c); bars(c);
  }
  function inBand(x, y) { return x > SX0 && x < SX1 && y > AY0 - 50 && y < AY1 + 50; }
  return {
    step: function (dt) {
      t += dt; var sp = 1.4; physics(dt * sp); spawn(dt); move(dt);
      if (S.started) { S.ht += dt * sp; var lh = S.hist[S.hist.length - 1]; if (!lh || S.ht - lh[0] > .2) S.hist.push([S.ht, S.Ts]); if (S.hist.length > 400) S.hist.shift(); }
      var f = flux(), calm = Math.abs(f.netG) < .6 && Math.abs(f.netA) < .6;
      S.calm = calm ? S.calm + dt : 0;
      if (S.started && !S.drag && S.calm > 1 && !S.eq) {
        S.eq = true;
        if (S.on) { S.showRef = true; if (!S.eqOn) { S.eqOn = true; S.n = Math.max(S.n, 2); } say('지표 온도가 더 오르지 않아요. 흡수한 햇빛 = 우주로 나간 에너지 → <b>복사 평형</b>. 대기가 없을 때보다 <b>더 높은 온도</b>에서 평형이에요. (지구 평균 약 15 ℃)'); }
        else if (S.ever) { if (!S.eqOff && S.eqOn) { S.eqOff = true; S.n = Math.max(S.n, 3); } say('다시 <b>복사 평형</b>이에요. 대기가 있을 때보다 지표 온도가 <b>훨씬 낮아요</b>. (달처럼)'); }
      }
    },
    draw: draw,
    down: function (x, y) {
      if (!S.on && x > TRAY.x - 20 && x < TRAY.x + TRAY.w + 20 && y > TRAY.y - 20 && y < TRAY.y + TRAY.h + 20) { S.drag = { from: 'tray' }; S.ax = x; S.ay = y; return true; }
      if (S.on && inBand(x, y)) { S.drag = { from: 'band' }; S.ax = x; S.ay = y; return true; }
      return false;
    },
    move: function (x, y) { if (!S.drag) return; S.ax = Math.max(160, Math.min(W - 160, x)); S.ay = Math.max(40, Math.min(H - 40, y)); },
    up: function () {
      if (!S.drag) return; var put = S.ax < SX1 + 40 && S.ay > AY0 - 90 && S.ay < AY1 + 120;
      S.drag = null; setOn(put);
      if (!put && !S.ever) { S.hint++; }
    },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: S.n }; },
    reset: function () { reset(); }
  };
}

/* ============================================================
   2. 지구의 복사 평형 그림에 숫자 카드 놓기
   ============================================================ */
var SLOTS = [
  { key: 'ref', name: '반사', v: 30, x: 250, y: 150, hint: '햇빛 100 가운데 대기와 지표에서 그대로 반사되어 나가는 양이에요. 반사는 흡수가 아니에요.' },
  { key: 'air', name: '대기가 흡수', v: 20, x: 290, y: 360, hint: '대기가 흡수하는 햇빛은 지표가 흡수하는 햇빛보다 적어요. 햇빛은 대기를 대부분 통과하니까요.' },
  { key: 'gnd', name: '지표가 흡수', v: 50, x: 250, y: 560, hint: '흡수하는 햇빛은 지표가 가장 많아요.' },
  { key: 'out', name: '우주로 방출', v: 70, x: 590, y: 150, hint: '복사 평형이면 흡수한 만큼 방출해요. 흡수한 양은 100에서 반사한 양을 뺀 만큼이에요.' }
];
function createBudget() {
  var W = 1120, H = 760, CARD = [30, 20, 50, 70], TX = 880;
  var S, out = [], t = 0;
  function home(i) { return [TX, 200 + i * 120]; }
  function reset() { S = { cards: CARD.map(function (v, i) { var h = home(i); return { v: v, x: h[0], y: h[1], at: -1, sh: 0 }; }), drag: -1, dx: 0, dy: 0, n: 0, tries: 0, done: false }; }
  reset();
  function filled(k) { for (var i = 0; i < S.cards.length; i++) if (S.cards[i].at === k) return S.cards[i]; return null; }
  function draw(c) {
    c.clearRect(0, 0, W, H); c.fillStyle = '#0a1320'; c.fillRect(0, 0, W, H);
    /* 우주·대기·지표 */
    var sp = c.createLinearGradient(0, 0, 0, 260); sp.addColorStop(0, '#02040b'); sp.addColorStop(1, '#0d1b30'); c.fillStyle = sp; c.fillRect(0, 0, 760, 260);
    var ag = c.createLinearGradient(0, 260, 0, 460); ag.addColorStop(0, 'rgba(100,190,255,.14)'); ag.addColorStop(.5, 'rgba(100,190,255,.3)'); ag.addColorStop(1, 'rgba(100,190,255,.16)'); c.fillStyle = ag; c.fillRect(0, 260, 760, 200);
    c.fillStyle = '#4f7a3a'; c.fillRect(0, 620, 760, 140); c.fillStyle = '#1a2a3a'; c.fillRect(0, 460, 760, 160);
    txt(c, '우주', 740, 36, '#c8d2dc', 22, 'right', 800); txt(c, '대기', 740, 292, '#bfe3ff', 22, 'right', 800); txt(c, '지표', 740, 660, '#fff', 22, 'right', 800);
    /* 태양 복사 100 */
    arrow(c, 70, 60, 70, 600, SUN, 14); tagBox(c, '태양 복사 100', 150, 70, SUN, 22);
    /* 반사 (대기·지표에서) */
    arrow(c, 90, 300, 200, 104, REF, 8); arrow(c, 110, 600, 270, 190, REF, 5);
    /* 대기 흡수 · 지표 흡수 지점 */
    dot(c, 70, 360, 10, SUN); dot(c, 70, 600, 12, SUN);
    c.setLineDash([5, 6]); c.strokeStyle = 'rgba(255,214,10,.75)'; c.lineWidth = 3; c.beginPath(); c.moveTo(82, 360); c.lineTo(226, 360); c.moveTo(84, 596); c.lineTo(186, 572); c.stroke(); c.setLineDash([]);
    /* 우주로 방출: 지표 일부 + 대기 */
    wave(c, 548, 600, 1, 404, IRC, .9); wave(c, 624, 300, 1, 104, IRC, .9); arrow(c, 676, 150, 676, 52, IRC, 6);
    /* 지표 ↔ 대기 (두께로만 · 숫자 없음) */
    c.globalAlpha = .9; arrow(c, 380, 612, 380, 440, IRC, 16); arrow(c, 470, 440, 470, 608, '#ffb067', 13); c.globalAlpha = 1;
    tagBox(c, '지표 → 대기', 380, 540, '#ffb3a1', 17); tagBox(c, '대기 → 지표', 470, 500, '#ffd2a8', 17);
    txt(c, '화살표 두께 = 에너지의 양(대강)', 740, 748, 'rgba(255,255,255,.6)', 16, 'right', 600);
    /* 빈칸 */
    SLOTS.forEach(function (s, k) {
      var f = filled(k), hl = S.drag >= 0 && Math.hypot(S.cards[S.drag].x - s.x, S.cards[S.drag].y - s.y) < 90;
      rr(c, s.x - 60, s.y - 34, 120, 68, 14, f ? 'rgba(48,209,88,.9)' : (hl ? 'rgba(255,214,10,.3)' : 'rgba(255,255,255,.12)'));
      if (!f) { c.setLineDash([6, 5]); c.strokeStyle = hl ? '#ffd60a' : 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.beginPath(); c.roundRect(s.x - 60, s.y - 34, 120, 68, 14); c.stroke(); c.setLineDash([]); txt(c, '?', s.x, s.y + 12, 'rgba(255,255,255,.75)', 34, 'center', 800); }
      tagBox(c, s.name, s.x, s.y - 50, '#f5f5f7', 18);
    });
    /* 카드 */
    txt(c, '숫자 카드', TX, 120, '#c8d2dc', 22, 'center', 800);
    S.cards.forEach(function (cd, i) {
      if (i === S.drag) return; var x = cd.x + (cd.sh > 0 ? Math.sin(t * 60) * 9 * cd.sh : 0), y = cd.y;
      if (cd.at >= 0) { txt(c, String(cd.v), x, y + 14, '#04210d', 38, 'center', 900); return; }
      c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 14; rr(c, x - 64, y - 40, 128, 80, 16, '#f5f5f7'); c.restore(); txt(c, String(cd.v), x, y + 14, '#1d1d1f', 42, 'center', 900);
    });
    if (S.drag >= 0) { var d = S.cards[S.drag]; c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 20; rr(c, d.x - 64, d.y - 40, 128, 80, 16, '#fff6c0'); c.restore(); txt(c, String(d.v), d.x, d.y + 14, '#1d1d1f', 42, 'center', 900); }
    if (S.n === 0 && S.drag < 0) { c.globalAlpha = .55 + .45 * Math.sin(t * 4); arrow(c, TX - 90, 400, 700, 400, '#ffd60a', 6); c.globalAlpha = 1; }
    if (S.done) { rr(c, 790, 600, 320, 140, 16, 'rgba(48,209,88,.18)'); txt(c, '흡수 20 + 50 = 70', 950, 642, '#f5f5f7', 24, 'center', 800); txt(c, '방출 70', 950, 676, '#f5f5f7', 24, 'center', 800); txt(c, '→ 복사 평형', 950, 714, '#30d158', 26, 'center', 900); }
  }
  return {
    step: function (dt) { t += dt; S.cards.forEach(function (cd) { if (cd.sh > 0) cd.sh = Math.max(0, cd.sh - dt * 2); }); },
    draw: draw,
    down: function (x, y) { for (var i = S.cards.length - 1; i >= 0; i--) { var cd = S.cards[i]; if (cd.at < 0 && Math.abs(x - cd.x) < 74 && Math.abs(y - cd.y) < 50) { S.drag = i; S.dx = cd.x - x; S.dy = cd.y - y; return true; } } return false; },
    move: function (x, y) { if (S.drag < 0) return; var cd = S.cards[S.drag]; cd.x = Math.max(60, Math.min(W - 60, x + S.dx)); cd.y = Math.max(40, Math.min(H - 40, y + S.dy)); },
    up: function () {
      if (S.drag < 0) return; var i = S.drag, cd = S.cards[i]; S.drag = -1;
      var k = -1; SLOTS.forEach(function (s, j) { if (!filled(j) && Math.hypot(cd.x - s.x, cd.y - s.y) < 90) k = j; });
      var h = home(i);
      if (k < 0) { cd.x = h[0]; cd.y = h[1]; return; }
      S.tries++;
      if (SLOTS[k].v === cd.v) { cd.at = k; cd.x = SLOTS[k].x; cd.y = SLOTS[k].y; S.n++; out.push('✓ <b>' + SLOTS[k].name + ' ' + cd.v + '</b>');
        if (S.n >= 4 && !S.done) { S.done = true; out.push('모두 놓았어요. 흡수한 햇빛 20 + 50 = <b>70</b>, 우주로 방출 <b>70</b> → 흡수 = 방출, <b>복사 평형</b>이에요. (시도 ' + S.tries + '번)'); } }
      else { cd.x = h[0]; cd.y = h[1]; cd.sh = 1; out.push('다시 · ' + cd.v + '은 「' + SLOTS[k].name + '」 칸의 값이 아니에요. 힌트: ' + SLOTS[k].hint); }
    },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: S.n }; },
    reset: reset
  };
}

window.WX3 = { createGreen: createGreen, createBudget: createBudget, eqT: eqT };
})();
