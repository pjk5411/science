/* 물질의 특성 4차시 「녹는점과 끓는점」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   PR4.createMelt  : 지도서 탐구 1 + 다르게 해 보기 — 팔미트산 5 g·10 g, 파라-다이클로로벤젠 10 g·20 g 시험관을 끌어
                     뜨거운 물중탕(약 90 °C)에 넣으면 온도 센서 그래프가 그려지고, 다 녹은 뒤 찬물(약 20 °C)로 옮기면
                     굳는 동안의 온도도 같은 그래프에 이어 그려짐. 돋보기 원에는 같은 입자 28개의 모형.
   PR4.createBoil  : 지도서 탐구 2 — 에탄올 10 mL·20 mL 플라스크를 물중탕에 넣고 가열 장치의 불 세기 손잡이를 끌어
                     물중탕 온도를 바꿈. 끓기 시작하는 시간·기포 수는 달라도 끓는 동안의 온도는 그대로(오개념 지도).
   PR4.createMount : 끓는점과 압력 — 유리 냄비를 산비탈(바닷가 0 m ~ 8849 m)로 끌어 올리면 기압이 낮아져 물이 끓는 온도가
                     낮아지고, 압력솥 뚜껑을 덮으면 높아짐. 기압 바늘과 「기압–끓는 온도」 점이 함께 변함.
   PR4.createState : 온도에 따른 물질의 상태 — 온도 손잡이를 끌면 질소·수은·물·갈륨·염화 나트륨·텅스텐(지도서 표 1-1)의
                     상태가 고체·액체·기체로 바뀜(녹는점보다 낮으면 고체, 녹는점과 끓는점 사이면 액체, 끓는점보다 높으면 기체).
   과학 약속
   - 녹는 동안·끓는 동안 온도는 일정(녹는점·끓는점). 일정한 압력에서 물질의 양과 관계없이 같고, 물질의 종류마다 다르다.
     양이 많으면 녹는 데(끓기까지) 시간이 더 걸릴 뿐이다. 같은 물질의 녹는점과 어는점은 같다(굳는 동안 같은 온도).
   - 계산은 열의 출입 모형: 받는 열 = (주위 온도 − 시료 온도) × 열이 드나드는 빠르기. 녹는 동안·끓는 동안 받은 열은
     상태 변화에 쓰여 온도가 오르지 않음(1학년 상태 변화). 값은 대략값(팔미트산 녹는점 62.5 °C, 파라-다이클로로벤젠 53 °C,
     에탄올 끓는점 78.3 °C — 지도서). 시간은 빨리 감기(화면에 밝힘).
   - 물의 끓는 온도와 압력: 1기압 100 °C, 압력이 낮으면 낮고 높으면 높다(지도서). 높이에 따른 기압은 대략값(예시) —
     기압 = e^(−높이/8000 m). 끓는 온도는 물의 증기 압력 자료에 맞춘 식(대략값). 압력솥은 바깥보다 약 0.9기압 높게(예시).
   - 결과(그래프·기록·상태)는 조작한 뒤에만 나온다. 입자 크기·개수는 과장했고, 같은 온도에서는 같은 빠르기로 떨게 그린다.
   - 이 차시에서 다루지 않음: 순물질·혼합물(5차시), 혼합물의 끓는점, 증기 압력·융해열·기화열 용어와 계산, 분리(6·7차시).
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 20; c.fillStyle = bg || 'rgba(12,14,20,.88)'; rr(c, x - w / 2, y - px * 1.05, w, px * 1.5, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); return w; }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function hash(i) { var s = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); }
  function f1(v) { return (Math.round(v * 10) / 10).toFixed(1); }
  var CIRC = ['①', '②', '③', '④'];

  /* ---------- 그림 도구 (3차시와 같은 화풍) ---------- */
  function bench(c, W, H, y) {
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#142032'); g.addColorStop(1, '#0c1420'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = '#2a2f38'; c.fillRect(0, y, W, H - y); c.fillStyle = '#3a414d'; c.fillRect(0, y, W, 6);
  }
  function beakerGlass(c, x, y, w, h) {
    c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 4; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(x - w / 2 - 10, y - h - 6); c.lineTo(x - w / 2, y - h + 6); c.lineTo(x - w / 2, y - 8); c.quadraticCurveTo(x - w / 2, y, x - w / 2 + 8, y); c.lineTo(x + w / 2 - 8, y); c.quadraticCurveTo(x + w / 2, y, x + w / 2, y - 8); c.lineTo(x + w / 2, y - h); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2; for (var k = 1; k <= 4; k++) { var yy = y - h * k / 5; c.beginPath(); c.moveTo(x + w / 2 - 6, yy); c.lineTo(x + w / 2 - 22, yy); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - w / 2 + 12, y - h + 20); c.lineTo(x - w / 2 + 12, y - 24); c.stroke();
  }
  function water(c, x, y, w, lv, col) { c.fillStyle = col || 'rgba(110,170,235,.32)'; c.fillRect(x - w / 2 + 2, y - lv, w - 4, lv - 2); c.fillStyle = 'rgba(220,240,255,.55)'; c.fillRect(x - w / 2 + 2, y - lv, w - 4, 2); }
  function tubePath(c, x, y, h, w) { c.beginPath(); c.moveTo(x - w / 2, y - h); c.lineTo(x - w / 2, y - w / 2); c.arc(x, y - w / 2, w / 2, Math.PI, 0, true); c.lineTo(x + w / 2, y - h); }
  function tubeGlass(c, x, y, h, w) {
    tubePath(c, x, y, h, w); c.strokeStyle = 'rgba(225,240,255,.92)'; c.lineWidth = 3; c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - w / 2 + 6, y - h + 10); c.lineTo(x - w / 2 + 6, y - w / 2); c.stroke();
    c.strokeStyle = 'rgba(225,240,255,.92)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - w / 2 - 5, y - h); c.lineTo(x + w / 2 + 5, y - h); c.stroke();
  }
  function bubble(c, x, y, r, a) { c.strokeStyle = 'rgba(235,248,255,' + (a == null ? .85 : a) + ')'; c.lineWidth = 1.6; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.fillStyle = 'rgba(255,255,255,' + (.25 * (a == null ? 1 : a)) + ')'; c.beginPath(); c.arc(x - r * .35, y - r * .35, r * .3, 0, TAU); c.fill(); }
  function steam(c, x, y, t, n, w) { w = w || 30; c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 4; c.lineCap = 'round'; for (var i = 0; i < (n || 3); i++) { var ph = (t * .5 + i / 3) % 1; c.globalAlpha = .9 * (1 - ph); var bx = x - w + i * w; c.beginPath(); c.moveTo(bx, y - ph * 50); c.bezierCurveTo(bx - 10, y - 18 - ph * 50, bx + 10, y - 34 - ph * 50, bx, y - 50 - ph * 50); c.stroke(); } c.globalAlpha = 1; }
  /* 가열 장치(전기 가열판) · 가운데 x, 윗면 y, 폭 w, 세기 p(0~1) */
  function hotplate(c, x, y, w, p) {
    c.fillStyle = '#3b414c'; rr(c, x - w / 2, y, w, 42, 8); c.fill(); c.fillStyle = '#20252d'; rr(c, x - w / 2 + 8, y - 8, w - 16, 12, 5); c.fill();
    var g = 'rgba(255,' + Math.round(110 - 60 * p) + ',40,' + (.35 + .55 * p) + ')'; c.fillStyle = g; rr(c, x - w / 2 + 14, y - 5, w - 28, 5, 3); c.fill();
    c.fillStyle = p > .02 ? '#ff6b3d' : '#555'; c.beginPath(); c.arc(x + w / 2 - 18, y + 22, 6, 0, TAU); c.fill();
  }
  /* 입자 한 개 (밝은 원 + 테두리) */
  function ball(c, x, y, r, col) { var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .15, x, y, r); g.addColorStop(0, '#fff'); g.addColorStop(.4, col); g.addColorStop(1, 'rgba(0,0,0,.25)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1; c.stroke(); }
  /* 겹친 입자를 살짝 밀어냄 (모형에서 입자가 서로 겹쳐 보이지 않게) */
  function relax(P, r, cx, cy, R) { for (var it = 0; it < 3; it++) for (var i = 0; i < P.length; i++) { for (var j = i + 1; j < P.length; j++) { var dx = P[j][0] - P[i][0], dy = P[j][1] - P[i][1], d = Math.hypot(dx, dy); if (d < 2 * r && d > .01) { var k = (2 * r - d) / 2 / d; P[i][0] -= dx * k; P[i][1] -= dy * k; P[j][0] += dx * k; P[j][1] += dy * k; } }
    var ex = P[i][0] - cx, ey = P[i][1] - cy, e = Math.hypot(ex, ey); if (e > R - r) { P[i][0] = cx + ex * (R - r) / e; P[i][1] = cy + ey * (R - r) / e; } } }
  /* 시간–온도 그래프 틀 */
  function axes(c, G, tMax, yMin, yMax, tStep, yStep, xl, yl) {
    c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, G.x - 64, G.y - 40, G.w + 84, G.h + 90, 14); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1;
    for (var v = yMin; v <= yMax + 1e-6; v += yStep) { var yy = G.y + G.h - (v - yMin) / (yMax - yMin) * G.h; c.beginPath(); c.moveTo(G.x, yy); c.lineTo(G.x + G.w, yy); c.stroke(); txt(c, String(Math.round(v * 10) / 10), G.x - 8, yy + 7, '#c7d2e0', 18, 'right', 600); }
    for (var u = 0; u <= tMax + 1e-6; u += tStep) { var xx = G.x + u / tMax * G.w; c.beginPath(); c.moveTo(xx, G.y); c.lineTo(xx, G.y + G.h); c.stroke(); txt(c, String(Math.round(u * 10) / 10), xx, G.y + G.h + 24, '#c7d2e0', 18, 'center', 600); }
    c.strokeStyle = 'rgba(230,238,246,.85)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(G.x, G.y); c.lineTo(G.x, G.y + G.h); c.lineTo(G.x + G.w, G.y + G.h); c.stroke();
    txt(c, yl, G.x - 56, G.y - 14, '#e8eef6', 19, 'left', 800); txt(c, xl, G.x + G.w, G.y + G.h + 48, '#e8eef6', 19, 'right', 800);
  }
  /* 기록 모양: 원·세모·네모·마름모 (색만으로 구분하지 않음) */
  function mark(c, k, x, y, s, col) {
    c.fillStyle = col; c.strokeStyle = '#0b1220'; c.lineWidth = 1.5; c.beginPath();
    if (k === 0) c.arc(x, y, s, 0, TAU);
    else if (k === 1) { c.moveTo(x, y - s * 1.2); c.lineTo(x + s * 1.1, y + s * .8); c.lineTo(x - s * 1.1, y + s * .8); c.closePath(); }
    else if (k === 2) c.rect(x - s * .9, y - s * .9, s * 1.8, s * 1.8);
    else { c.moveTo(x, y - s * 1.25); c.lineTo(x + s * 1.1, y); c.lineTo(x, y + s * 1.25); c.lineTo(x - s * 1.1, y); c.closePath(); }
    c.fill(); c.stroke();
  }
  var DASH = [[], [14, 8], [4, 6], [16, 6, 4, 6]];
  function trace(c, G, pts, tMax, yMin, yMax, k, col, every) {
    if (pts.length < 2) return; var X = function (t) { return G.x + t / tMax * G.w; }, Y = function (v) { return G.y + G.h - (v - yMin) / (yMax - yMin) * G.h; };
    c.strokeStyle = col; c.lineWidth = 3.5; c.lineJoin = 'round'; c.setLineDash(DASH[k]); c.beginPath(); c.moveTo(X(pts[0][0]), Y(pts[0][1]));
    for (var i = 1; i < pts.length; i++) c.lineTo(X(pts[i][0]), Y(pts[i][1])); c.stroke(); c.setLineDash([]);
    var nx = 0; for (var j = 0; j < pts.length; j++) { if (pts[j][0] >= nx) { mark(c, k, X(pts[j][0]), Y(pts[j][1]), 6, col); nx += every; } }
  }

  /* =====================================================================
     녹는 온도·굳는 온도 — 팔미트산 / 파라-다이클로로벤젠 시험관 · 뜨거운 물중탕 · 찬물
     ===================================================================== */
  var SUB = {
    pal: { n: '팔미트산', mp: 62.5, L: 200, c: 2.0, rho: .85, sol: '#f3efe4', liq: 'rgba(250,232,170,.30)', p: '#f2d98b' },
    dcb: { n: '파라-다이클로로벤젠', mp: 53.0, L: 124, c: 1.2, rho: 1.25, sol: '#eef4fb', liq: 'rgba(190,220,255,.26)', p: '#9cc7ff' }
  };
  function createMelt() {
    var W = 1120, H = 760, BY = 600, T0 = 22, SPEED = 60, TMAX = 30;
    var DEF = [{ s: 'pal', m: 5 }, { s: 'pal', m: 10 }, { s: 'dcb', m: 10 }, { s: 'dcb', m: 20 }];
    var COL = ['#ffd166', '#ff9f43', '#5ec8ff', '#b39dff'];
    var RACK = [62, 118, 174, 230], RY = BY - 6, TH = 222, TW = 38;
    var BATH = [{ n: '뜨거운 물', T: 90, x: 350, y: BY - 30, k: 'hot' }, { n: '찬물', T: 20, x: 520, y: BY, k: 'cold' }];
    var BW = 128, BH = 186, WL = 150;
    var G = { x: 690, y: 104, w: 400, h: 240 }, MG = { x: 706, y: 516, r: 88 };
    var S, logs = [], drag = null, act = 0, NP = 28;
    function colH(tb) { return 14 + 11 * tb.m / SUB[tb.s].rho; }
    function mk(i) {
      var d = DEF[i], P = [];
      for (var k = 0; k < NP; k++) P.push({ o: hash(k * 7 + i * 3 + 1), a: hash(k * 13 + 5) * TAU, b: .6 + .8 * hash(k * 17 + 2), g: hash(k * 29 + 3) });
      return { i: i, s: d.s, m: d.m, H: 0, T: T0, f: 0, t: 0, run: false, place: -1, x: RACK[i], y: RY, pts: [[0, T0]], nextP: .1,
        mS: -1, mE: -1, fS: -1, fE: -1, end: false, P: P };
    }
    function reset() { S = { tb: [0, 1, 2, 3].map(mk), clock: 0, any: false }; drag = null; act = 0; }
    reset();
    function props(tb) { var u = SUB[tb.s], C = tb.m * u.c, Hs = C * (u.mp - T0), Hl = Hs + tb.m * u.L; return { u: u, C: C, Hs: Hs, Hl: Hl }; }
    function stateOf(tb) { var q = props(tb); if (tb.H < q.Hs) { tb.T = T0 + tb.H / q.C; tb.f = 0; } else if (tb.H < q.Hl) { tb.T = q.u.mp; tb.f = (tb.H - q.Hs) / (q.Hl - q.Hs); } else { tb.T = q.u.mp + (tb.H - q.Hl) / q.C; tb.f = 1; } }
    function nm(tb) { return '<b>' + CIRC[tb.i] + '</b> ' + SUB[tb.s].n + ' ' + tb.m + ' g'; }
    function stepTube(tb, ds) {
      var env = tb.place >= 0 ? BATH[tb.place].T : T0, K = (tb.place >= 0 ? .12 : .014) * Math.pow(tb.m / 5, .3);
      var n = Math.max(1, Math.ceil(ds / 2)), h = ds / n, pf = tb.f;
      for (var k = 0; k < n; k++) { tb.H += K * (env - tb.T) * h; stateOf(tb); }
      tb.t += ds;
      var mn = tb.t / 60, u = SUB[tb.s];
      if (tb.f > .004 && pf <= .004 && tb.f > pf && tb.mS < 0) { tb.mS = mn; logs.push(nm(tb) + ' · <b>녹기 시작</b> ' + f1(mn) + '분 · ' + f1(tb.T) + ' °C'); }
      if (tb.f >= 1 && pf < 1 && tb.mS >= 0 && tb.mE < 0) { tb.mE = mn; logs.push(nm(tb) + ' · <b>모두 녹음</b> ' + f1(mn) + '분 · 녹는 동안 온도 <b>' + f1(u.mp) + ' °C</b> · 녹는 데 ' + f1(tb.mE - tb.mS) + '분'); }
      if (tb.mE >= 0 && tb.f < .996 && pf >= .996 && tb.f < pf && tb.fS < 0) { tb.fS = mn; logs.push(nm(tb) + ' · <b>굳기 시작</b> ' + f1(mn) + '분 · ' + f1(tb.T) + ' °C'); }
      if (tb.fS >= 0 && tb.f <= 0 && pf > 0 && tb.fE < 0) { tb.fE = mn; logs.push(nm(tb) + ' · <b>모두 굳음</b> ' + f1(mn) + '분 · 굳는 동안 온도 <b>' + f1(u.mp) + ' °C</b> · 굳는 데 ' + f1(tb.fE - tb.fS) + '분'); }
      while (mn >= tb.nextP) { tb.pts.push([tb.nextP, tb.T]); tb.nextP += .1; }
      if (mn >= TMAX) { tb.end = true; tb.run = false; tb.pts.push([TMAX, tb.T]); logs.push(nm(tb) + ' · 그래프 시간(30분)이 끝났어요. 처음으로를 누르면 새 시험관으로 다시 해요.'); }
    }
    function step(dt) {
      S.clock += dt;
      S.tb.forEach(function (tb) { if (tb.run && !tb.end && !(drag && drag.tb === tb)) stepTube(tb, dt * SPEED); });
    }
    function home(tb) { if (tb.place < 0) return { x: RACK[tb.i], y: RY }; var b = BATH[tb.place]; return { x: b.x, y: b.y - 10 }; }
    function hit(x, y) { for (var k = S.tb.length - 1; k >= 0; k--) { var tb = S.tb[k]; if (Math.abs(x - tb.x) < TW / 2 + 14 && y > tb.y - TH - 10 && y < tb.y + 8) return tb; } return null; }
    function down(x, y) { var tb = hit(x, y); if (!tb || tb.end) return false; drag = { tb: tb, dx: x - tb.x, dy: y - tb.y }; act = tb.i; return true; }
    function move(x, y) { if (!drag) return; drag.tb.x = cl(x - drag.dx, 30, 620); drag.tb.y = cl(y - drag.dy, TH + 20, BY + 40); }
    function up() {
      if (!drag) return; var tb = drag.tb, put = -1; drag = null;
      BATH.forEach(function (b, k) { if (Math.abs(tb.x - b.x) < BW / 2 + 26 && tb.y > b.y - BH - 60 && tb.y < b.y + 60) put = k; });
      if (put >= 0) { S.tb.forEach(function (o) { if (o !== tb && o.place === put) { o.place = -1; var h = home(o); o.x = h.x; o.y = h.y; } });
        tb.place = put; if (put === 0 && !tb.run && !tb.end) { tb.run = true; S.any = true; } }
      else tb.place = -1;
      var h = home(tb); tb.x = h.x; tb.y = h.y;
    }
    /* 시험관 속 시료: 고체(흰 덩어리)는 녹을수록 가운데로 작아지고, 액체(투명)가 둘레를 채움 */
    function tubeBody(c, tb) {
      var x = tb.x, y = tb.y, u = SUB[tb.s], hc = colH(tb), top = y - 4 - hc;
      c.save(); tubePath(c, x, y, TH, TW); c.closePath(); c.clip();
      if (tb.f > 0) { c.fillStyle = u.liq; c.fillRect(x - TW / 2, top, TW, hc + 6); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x - TW / 2, top, TW, 2); }
      var s = 1 - tb.f; if (s > .003) { var w = (TW - 6) * (tb.f > 0 ? .3 + .7 * s : 1), hh = (hc + 4) * (tb.f > 0 ? .25 + .75 * s : 1);
        c.fillStyle = u.sol; rr(c, x - w / 2, y + 2 - hh, w, hh, tb.f > 0 ? 8 : 3); c.fill();
        c.fillStyle = 'rgba(160,170,185,.35)'; for (var k = 0; k < 8; k++) { var px = x - w / 2 + 3 + hash(k * 5 + tb.i) * (w - 6), py = y - hh + 3 + hash(k * 9 + tb.i) * (hh - 6); c.fillRect(px, py, 2, 2); } }
      /* 온도 센서 막대 */
      c.fillStyle = '#9aa4b2'; c.fillRect(x + 6, y - TH - 30, 4, TH + 30 - 24); c.restore();
      c.fillStyle = '#9aa4b2'; c.fillRect(x + 6, y - TH - 34, 4, 40);
      tubeGlass(c, x, y, TH, TW);
      c.fillStyle = COL[tb.i]; rr(c, x - 17, y - TH - 64, 34, 30, 9); c.fill(); txt(c, CIRC[tb.i], x, y - TH - 41, '#111', 22, 'center', 900);
    }
    function magnify(c, t) {
      var tb = S.tb[act], u = SUB[tb.s], X = MG.x, Y = MG.y, R = MG.r, r = 9.5;
      c.fillStyle = 'rgba(6,12,22,.95)'; c.beginPath(); c.arc(X, Y, R, 0, TAU); c.fill();
      c.save(); c.beginPath(); c.arc(X, Y, R - 3, 0, TAU); c.clip();
      var amp = 1.2 + 2.4 * cl((tb.T + 20) / 120, 0, 1), cols = 7, sp = 2 * r + 1.2, ox = X - (cols - 1) * sp / 2, oy = Y - 12, P = [];
      var nl = Math.round(tb.f * NP), ord = tb.P.map(function (p, k) { return [p.o, k]; }).sort(function (a, b) { return a[0] - b[0]; });
      var liq = {}; for (var j = 0; j < nl; j++) liq[ord[j][1]] = 1;
      tb.P.forEach(function (p, k) {
        var gx = ox + (k % cols) * sp, gy = oy + Math.floor(k / cols) * sp, x = gx + Math.sin(t * 9 * p.b + p.a) * amp, y = gy + Math.cos(t * 8 * p.b + p.a) * amp;
        if (liq[k]) { x = gx + Math.sin(t * .9 * p.b + p.a) * 18 + (p.g - .5) * 14; y = gy - 4 + Math.cos(t * .7 * p.b + p.a * 1.3) * 11; }
        P.push([x, y, liq[k]]);
      });
      relax(P, r, X, Y, R - 4);
      P.forEach(function (q) { ball(c, q[0], q[1], r, u.p); });
      c.restore(); c.strokeStyle = COL[tb.i]; c.lineWidth = 4; c.beginPath(); c.arc(X, Y, R, 0, TAU); c.stroke();
      txt(c, CIRC[tb.i] + ' 속 입자 모형', X, Y + R + 28, '#c7d2e0', 19, 'center', 700);
    }
    function draw(c) {
      var t = S.clock; bench(c, W, H, BY);
      /* 물중탕 · 찬물 */
      hotplate(c, BATH[0].x, BATH[0].y, 170, 1);
      BATH.forEach(function (b, k) {
        water(c, b.x, b.y, BW, WL, k === 0 ? 'rgba(130,170,230,.34)' : 'rgba(110,170,235,.30)');
        if (k === 1) { for (var q = 0; q < 3; q++) { c.save(); c.translate(b.x - 36 + q * 34, b.y - WL + 12 + (q % 2) * 6); c.rotate(q * .5); c.fillStyle = 'rgba(230,246,255,.7)'; rr(c, -11, -11, 22, 22, 4); c.fill(); c.restore(); } }
        if (k === 0) steam(c, b.x, b.y - BH - 10, t, 3, 28);
      });
      /* 시험관 (물에 넣은 것은 비커 그리기 전에) */
      var inB = S.tb.filter(function (tb) { return tb.place >= 0 && !(drag && drag.tb === tb); }), out = S.tb.filter(function (tb) { return inB.indexOf(tb) < 0; });
      inB.forEach(function (tb) { tubeBody(c, tb); });
      BATH.forEach(function (b, k) { c.fillStyle = 'rgba(110,170,235,.16)'; c.fillRect(b.x - BW / 2 + 2, b.y - WL, BW - 4, WL - 2); beakerGlass(c, b.x, b.y, BW, BH); });
      tagBox(c, '물중탕 약 90 °C', BATH[0].x, BATH[0].y + 72, '#ffb38a', 18); tagBox(c, '찬물 약 20 °C', BATH[1].x, BATH[1].y + 42, '#9fd3ff', 18);
      /* 시험관대 */
      c.fillStyle = '#5a4634'; rr(c, 30, RY - 64, 232, 12, 4); c.fill(); rr(c, 30, RY - 2, 232, 10, 4); c.fill();
      out.forEach(function (tb) { if (!(drag && drag.tb === tb)) tubeBody(c, tb); });
      if (drag) tubeBody(c, drag.tb);
      txt(c, '시험관대', 146, BY + 34, '#c7d2e0', 18, 'center', 700);
      /* 그래프 */
      axes(c, G, TMAX, 0, 100, 5, 20, '가열 시간(분)', '온도(°C)');
      var any = false; S.tb.forEach(function (tb) { if (tb.t > 0) { any = true; trace(c, G, tb.pts, TMAX, 0, 100, tb.i, COL[tb.i], 2); } });
      if (!any) { txt(c, '시험관을 물중탕에 넣으면', G.x + G.w / 2, G.y + G.h / 2 - 14, 'rgba(255,255,255,.6)', 19, 'center', 700); txt(c, '그래프가 그려져요', G.x + G.w / 2, G.y + G.h / 2 + 16, 'rgba(255,255,255,.6)', 19, 'center', 700); }
      var a = S.tb[act];
      if (a.t > 0) tagBox(c, CIRC[a.i] + ' 온도 센서 ' + f1(a.T) + ' °C · ' + f1(a.t / 60) + '분', G.x + G.w / 2, G.y - 52, COL[a.i], 20);
      txt(c, '빨리 감기 ×60', G.x - 56, G.y + G.h + 48, 'rgba(255,255,255,.6)', 15, 'left', 600);
      /* 범례 (색 + 모양 + 선) : 물질 이름 한 줄, 그 아래 두 시험관 */
      var lx = 822, ly = 452; c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, lx - 14, ly - 34, 296, 176, 12); c.fill();
      ['팔미트산', '파라-다이클로로벤젠'].forEach(function (s0, g) { var yy = ly + g * 82; txt(c, s0, lx, yy, '#e8eef6', 18, 'left', 800);
        [0, 1].forEach(function (j) { var k = g * 2 + j, tb = S.tb[k], x0 = lx + j * 140, y1 = yy + 36; c.strokeStyle = COL[k]; c.lineWidth = 3; c.setLineDash(DASH[k]); c.beginPath(); c.moveTo(x0, y1 - 7); c.lineTo(x0 + 36, y1 - 7); c.stroke(); c.setLineDash([]); mark(c, k, x0 + 18, y1 - 7, 6, COL[k]);
          txt(c, CIRC[k] + ' ' + tb.m + ' g', x0 + 44, y1, '#e8eef6', 18, 'left', 700); }); });
      magnify(c, t);
      txt(c, '입자 크기는 과장했어요', MG.x, MG.y + MG.r + 52, 'rgba(255,255,255,.5)', 16, 'center', 600);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { var n = 0; S.tb.forEach(function (tb) { if (tb.mE >= 0) n++; }); return { n: n, froze: S.tb.some(function (tb) { return tb.fE >= 0; }) }; } };   /* n: 모두 녹을 때까지 잰 시험관 수 */
  }

  /* =====================================================================
     끓는 온도 — 에탄올 10 mL · 20 mL · 물중탕 · 불 세기 손잡이
     ===================================================================== */
  function createBoil() {
    var W = 1120, H = 760, BY = 600, T0 = 22, SPEED = 60, TMAX = 12, BP = 78.3, LV = 841;
    var FL = [{ v: 10 }, { v: 20 }], COL = ['#ffd166', '#5ec8ff'], RACK = [76, 200], RY = BY;
    var BX = 400, BYb = BY - 34, BW = 210, BHh = 176, WL = 128, KN = { x0: 330, x1: 500, y: BY + 104 };
    var G = { x: 690, y: 104, w: 400, h: 240 };
    var S, logs = [], drag = null, act = 0;
    function mk(i) { return { i: i, v: FL[i].v, mass: .789 * FL[i].v, T: T0, t: 0, run: false, end: false, inB: false, x: RACK[i], y: RY, pts: [[0, T0]], nextP: .1, bS: -1, said1: false, rate: 0, bub: [], acc: 0, cnt: [], lastP: -1, pChg: -1 }; }
    function reset() { S = { fl: [mk(0), mk(1)], p: .45, Tb: 84 + 15 * .45, clock: 0, knob: false, pSeen: {} }; drag = null; act = 0; }
    reset();
    function tgt() { return 84 + 15 * S.p; }
    function pName(p) { return p < .34 ? '약' : p < .67 ? '중간' : '강'; }
    function nm(f) { return '<b>' + (f.i ? '②' : '①') + '</b> 에탄올 ' + f.v + ' mL'; }
    function stepFl(f, ds) {
      var env = f.inB ? S.Tb : T0, K = (f.inB ? .3 : .03) * Math.pow(f.v / 10, .35), C = f.mass * 2.44 + 12;
      var n = Math.max(1, Math.ceil(ds / 2)), h = ds / n, boilE = 0;
      for (var k = 0; k < n; k++) { var Q = K * (env - f.T) * h; if (f.T >= BP - 1e-6 && Q > 0) { boilE += Q; f.T = BP; } else { f.T += Q / C; if (f.T > BP) { boilE += (f.T - BP) * C; f.T = BP; } } }
      var dm = boilE / LV; f.mass = Math.max(.2, f.mass - dm); f.rate = boilE / ds;   /* 끓는 데 쓰인 열(W) */
      f.t += ds; var mn = f.t / 60;
      if (boilE > 0 && f.bS < 0) { f.bS = mn; logs.push(nm(f) + ' · <b>끓기 시작</b> ' + f1(mn) + '분 · ' + f1(f.T) + ' °C'); }
      /* 1분 동안 생긴 기포 수(모형): 끓는 데 쓰인 열에 비례 */
      f.cnt.push([mn, boilE / ds]); while (f.cnt.length && f.cnt[0][0] < mn - 1) f.cnt.shift();
      if (f.bS >= 0 && !f.said1 && mn - f.bS >= 1) { f.said1 = true; f.lastP = S.p; logs.push(nm(f) + ' · 끓는 동안 온도 <b>' + f1(f.T) + ' °C</b> · 불 세기 ' + pName(S.p) + ' · 1분 동안 기포 약 ' + bub1(f) + '개'); }
      if (f.said1 && f.inB && Math.abs(S.p - f.lastP) > .25 && !S.knob) { if (f.pChg < 0) f.pChg = mn; if (mn - f.pChg >= 1) { var up = S.p > f.lastP; f.lastP = S.p; f.pChg = -1; S.pSeen[up ? 'up' : 'dn'] = 1;
        logs.push(nm(f) + ' · 불 세기 ' + pName(S.p) + '(' + (up ? '세게' : '약하게') + ') → 1분 동안 기포 약 ' + bub1(f) + '개 · 온도 <b>' + f1(f.T) + ' °C</b>'); } }
      while (mn >= f.nextP) { f.pts.push([f.nextP, f.T]); f.nextP += .1; }
      if (mn >= TMAX) { f.end = true; f.run = false; f.pts.push([TMAX, f.T]); logs.push(nm(f) + ' · 그래프 시간(12분)이 끝났어요.'); }
    }
    function bub1(f) { var s = 0; f.cnt.forEach(function (q) { s += q[1]; }); return Math.round(s / Math.max(1, f.cnt.length) * 9); }
    function step(dt) {
      S.clock += dt; S.Tb += (tgt() - S.Tb) * Math.min(1, dt * SPEED / 25);
      S.fl.forEach(function (f) {
        if (f.run && !f.end && !(drag && drag.f === f)) stepFl(f, dt * SPEED);
        /* 기포 그림: 끓는 데 쓰인 열에 비례해 생김 (보이는 크기·수는 과장) */
        if (f.inB && f.rate > 0 && !(drag && drag.f === f)) { f.acc += dt * f.rate * 1.6; while (f.acc > 1) { f.acc -= 1; f.bub.push({ x: (hash(f.bub.length + S.clock * 7) - .5) * 50, y: 0, r: 3 + 3 * Math.random(), v: 40 + 35 * Math.random() }); } }
        f.bub.forEach(function (b) { b.y += b.v * dt; b.r += dt * 2; }); f.bub = f.bub.filter(function (b) { return b.y < lvl(f) - 6; });
      });
    }
    function lvl(f) { return 20 + 3.6 * f.mass / .789; }   /* 플라스크 속 에탄올 높이(px) */
    function home(f) { return f.inB ? { x: BX, y: BYb - 8 } : { x: RACK[f.i], y: RY }; }
    function hitF(x, y) { for (var k = 1; k >= 0; k--) { var f = S.fl[k]; if (Math.abs(x - f.x) < 52 && y > f.y - 150 && y < f.y + 6) return f; } return null; }
    function down(x, y) {
      if (Math.abs(y - KN.y) < 30 && x > KN.x0 - 30 && x < KN.x1 + 30) { drag = { knob: true }; S.knob = true; move(x, y); return true; }
      var f = hitF(x, y); if (!f || f.end) return false; drag = { f: f, dx: x - f.x, dy: y - f.y }; act = f.i; return true;
    }
    function move(x, y) { if (!drag) return; if (drag.knob) { S.p = cl((x - KN.x0) / (KN.x1 - KN.x0), 0, 1); return; } drag.f.x = cl(x - drag.dx, 40, 600); drag.f.y = cl(y - drag.dy, 170, BY + 30); }
    function up() {
      if (!drag) return; if (drag.knob) { drag = null; S.knob = false; return; }
      var f = drag.f; drag = null;
      if (Math.abs(f.x - BX) < BW / 2 + 20 && f.y > BYb - BHh - 50) { S.fl.forEach(function (o) { if (o !== f && o.inB) { o.inB = false; var h = home(o); o.x = h.x; o.y = h.y; } }); f.inB = true; if (!f.run && !f.end) f.run = true; }
      else f.inB = false;
      var h = home(f); f.x = h.x; f.y = h.y;
    }
    function flask(c, f, t) {
      var x = f.x, y = f.y, w = 96, h = 140, nk = 26, L = lvl(f);
      function path() { c.beginPath(); c.moveTo(x - nk / 2, y - h); c.lineTo(x - nk / 2, y - h * .62); c.lineTo(x - w / 2, y - 10); c.quadraticCurveTo(x - w / 2, y, x - w / 2 + 10, y); c.lineTo(x + w / 2 - 10, y); c.quadraticCurveTo(x + w / 2, y, x + w / 2, y - 10); c.lineTo(x + nk / 2, y - h * .62); c.lineTo(x + nk / 2, y - h); }
      c.save(); path(); c.closePath(); c.clip(); c.fillStyle = 'rgba(200,225,255,.26)'; c.fillRect(x - w / 2, y - L, w, L); c.fillStyle = 'rgba(230,245,255,.6)'; c.fillRect(x - w / 2, y - L, w, 2);
      for (var k = 0; k < 5; k++) { c.fillStyle = '#7d848f'; c.beginPath(); c.ellipse(x - 26 + k * 13, y - 5, 5, 3.5, k, 0, TAU); c.fill(); }
      f.bub.forEach(function (b) { bubble(c, x + b.x, y - 8 - b.y, b.r, .85); });
      c.fillStyle = '#9aa4b2'; c.fillRect(x + 3, y - h - 40, 4, h + 40 - 14); c.restore(); c.fillStyle = '#9aa4b2'; c.fillRect(x + 3, y - h - 44, 4, 46);
      path(); c.strokeStyle = 'rgba(225,240,255,.92)'; c.lineWidth = 3; c.stroke();
      c.fillStyle = COL[f.i]; rr(c, x - 17, y - h - 76, 34, 30, 9); c.fill(); txt(c, f.i ? '②' : '①', x, y - h - 53, '#111', 22, 'center', 900);
    }
    function draw(c) {
      var t = S.clock; bench(c, W, H, BY);
      hotplate(c, BX, BYb, 250, S.p); water(c, BX, BYb, BW, WL, 'rgba(130,170,230,.34)');
      if (S.Tb > 80) steam(c, BX, BYb - BHh - 8, t, 3, 40);
      var inF = S.fl.filter(function (f) { return f.inB && !(drag && drag.f === f); });
      inF.forEach(function (f) { flask(c, f, t); });
      beakerGlass(c, BX, BYb, BW, BHh);
      tagBox(c, '물중탕 물 ' + Math.round(S.Tb) + ' °C', BX, BYb - BHh - 72, '#ffb38a', 19);
      /* 불 세기 손잡이 */
      c.fillStyle = '#20252d'; rr(c, KN.x0 - 20, KN.y - 9, KN.x1 - KN.x0 + 40, 18, 9); c.fill();
      var gr = c.createLinearGradient(KN.x0, 0, KN.x1, 0); gr.addColorStop(0, '#ffcf6b'); gr.addColorStop(1, '#ff4d2e'); c.fillStyle = gr; rr(c, KN.x0, KN.y - 5, (KN.x1 - KN.x0) * S.p, 10, 5); c.fill();
      var kx = KN.x0 + (KN.x1 - KN.x0) * S.p; c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(kx, KN.y, 18, 0, TAU); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 2; c.stroke();
      txt(c, '불 세기', KN.x0 - 34, KN.y + 7, '#e8eef6', 19, 'right', 800); txt(c, '약', KN.x0 - 2, KN.y + 44, '#c7d2e0', 17, 'center', 700); txt(c, '강', KN.x1 + 2, KN.y + 44, '#c7d2e0', 17, 'center', 700);
      /* 플라스크 자리 */
      c.fillStyle = 'rgba(255,255,255,.06)'; rr(c, 24, RY - 6, 222, 10, 4); c.fill();
      S.fl.forEach(function (f) { if (inF.indexOf(f) < 0 && !(drag && drag.f === f)) flask(c, f, t); });
      if (drag && drag.f) flask(c, drag.f, t);
      S.fl.forEach(function (f, k) { txt(c, (k ? '② ' : '① ') + '에탄올', RACK[k], RY + 30, '#e8eef6', 18, 'center', 700); txt(c, f.v + ' mL', RACK[k], RY + 56, '#e8eef6', 18, 'center', 700); });
      /* 그래프 */
      axes(c, G, TMAX, 0, 100, 2, 20, '가열 시간(분)', '온도(°C)');
      var any = false; S.fl.forEach(function (f) { if (f.t > 0) { any = true; trace(c, G, f.pts, TMAX, 0, 100, f.i ? 1 : 0, COL[f.i], 1); } });
      if (!any) { txt(c, '플라스크를 물중탕에 넣으면', G.x + G.w / 2, G.y + G.h / 2 - 14, 'rgba(255,255,255,.6)', 19, 'center', 700); txt(c, '그래프가 그려져요', G.x + G.w / 2, G.y + G.h / 2 + 16, 'rgba(255,255,255,.6)', 19, 'center', 700); }
      var a = S.fl[act]; if (a.t > 0) tagBox(c, (a.i ? '②' : '①') + ' 온도 센서 ' + f1(a.T) + ' °C · ' + f1(a.t / 60) + '분', G.x + G.w / 2, G.y - 52, COL[a.i], 20);
      txt(c, '빨리 감기 ×60', G.x - 56, G.y + G.h + 48, 'rgba(255,255,255,.6)', 15, 'left', 600);
      /* 지금 1분 동안 기포 수 (조작 뒤에만) */
      var px = 700, py = 456; c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, px - 14, py - 34, 414, 150, 12); c.fill();
      S.fl.forEach(function (f, k) { var yy = py + k * 62; c.strokeStyle = COL[k]; c.lineWidth = 3; c.setLineDash(DASH[k]); c.beginPath(); c.moveTo(px, yy - 7); c.lineTo(px + 40, yy - 7); c.stroke(); c.setLineDash([]); mark(c, k, px + 20, yy - 7, 6, COL[k]);
        txt(c, (k ? '② ' : '① ') + '에탄올 ' + f.v + ' mL', px + 52, yy, '#e8eef6', 18, 'left', 700);
        var s = f.bS < 0 ? (f.t > 0 ? '아직 안 끓어요' : '') : (f.inB && f.rate > 0 ? '1분 동안 기포 약 ' + bub1(f) + '개' : '물중탕 밖');
        txt(c, s, px + 52, yy + 28, '#c7d2e0', 17, 'left', 600); });
      txt(c, '에탄올은 불이 붙기 쉬워 물중탕으로 가열해요', W - 16, H - 14, 'rgba(255,255,255,.55)', 16, 'right', 600);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { var b = S.fl.filter(function (f) { return f.said1; }).length; return { n: b + (S.pSeen.up || S.pSeen.dn ? 1 : 0), boiled: b, fire: !!(S.pSeen.up || S.pSeen.dn) }; } };   /* n: 1분 넘게 끓인 플라스크 수 + 끓는 동안 불 세기 바꿔 봄 */
  }

  /* =====================================================================
     끓는점과 압력 — 산비탈의 유리 냄비 · 압력솥 뚜껑
     ===================================================================== */
  var R_H = 8.314 / 40660;
  function bpWater(P) { return 1 / (1 / 373.15 - R_H * Math.log(P)) - 273.15; }   /* 물의 끓는 온도(°C), P 기압 (대략값) */
  function pAir(h) { return Math.exp(-h / 8000); }                                    /* 높이 h(m)의 기압 (대략값) */
  var PEAKS = [{ n: '한라산', h: 1947 }, { n: '백두산', h: 2744 }, { n: '에베레스트산', h: 8849 }];
  var HMAX = 8849;
  var SEA = 236;
  function slopeX(h) { return SEA + 424 * Math.pow(h / HMAX, .82); }
  function slopeY(h) { return 640 - 540 * (h / HMAX); }
  function mountainBG(c, W, H, x1) {
    var g = c.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, '#0e2240'); g.addColorStop(1, '#3a6aa6'); c.fillStyle = g; c.fillRect(0, 0, x1, H);
    c.fillStyle = '#2f5d8a'; c.fillRect(0, 640, SEA, H - 640); c.fillStyle = 'rgba(200,230,255,.35)'; c.fillRect(0, 640, SEA, 3);
    c.beginPath(); c.moveTo(SEA, 640); for (var k = 0; k <= 60; k++) { var h = HMAX * k / 60; c.lineTo(slopeX(h) + Math.sin(k * 1.7) * 4, slopeY(h)); }
    c.lineTo(x1, slopeY(HMAX) + 40); c.lineTo(x1, H); c.lineTo(SEA, H); c.closePath();
    var m = c.createLinearGradient(0, 100, 0, 760); m.addColorStop(0, '#9aa3ad'); m.addColorStop(.35, '#6f6658'); m.addColorStop(1, '#3d4a35'); c.fillStyle = m; c.fill();
    c.beginPath(); c.moveTo(slopeX(6600), slopeY(6600)); for (var j = 0; j <= 20; j++) { var hh = 6600 + (HMAX - 6600) * j / 20; c.lineTo(slopeX(hh), slopeY(hh)); } c.lineTo(x1, slopeY(HMAX) + 40); c.lineTo(x1, slopeY(6200)); c.closePath(); c.fillStyle = 'rgba(240,246,252,.9)'; c.fill();
  }
  function createMount() {
    var W = 1120, H = 760, X1 = 712;
    var LIDP = { x: 540, y: 712 }, GA = { x: 816, y: 150, r: 74 }, G = { x: 820, y: 330, w: 270, h: 250 };
    var S, logs = [], drag = null;
    function reset() { S = { h: 0, lid: false, T: 20, clock: 0, stab: 0, recs: [], lidX: LIDP.x, lidY: LIDP.y, bub: [], acc: 0, flash: 0, moved: false, on: false }; drag = null; }
    reset();
    function P() { return pAir(S.h) + (S.lid ? .9 : 0); }
    function potXY() { return { x: slopeX(S.h), y: slopeY(S.h) }; }
    function step(dt) {
      S.clock += dt; var bp = bpWater(P()), boil = 0;
      if (!S.on) return;
      if (S.T < bp - .02) { S.T = Math.min(bp, S.T + 16 * dt); }
      else { if (S.T > bp + .02) { S.flash = 1; S.T += (bp - S.T) * Math.min(1, dt * 3); } else S.T = bp; boil = 1; }
      S.flash = Math.max(0, S.flash - dt);
      if (boil && !drag) S.stab += dt; else S.stab = 0;
      if (boil) { S.acc += dt * (14 + 30 * S.flash); while (S.acc > 1) { S.acc -= 1; S.bub.push({ x: (Math.random() - .5) * 60, y: 0, r: 3 + 3 * Math.random(), v: 50 + 40 * Math.random() }); } }
      S.bub.forEach(function (b) { b.y += b.v * dt; b.r += dt * 2; }); S.bub = S.bub.filter(function (b) { return b.y < 44; });
      if (S.stab > 1.6 && S.moved) {
        var p = P(), dup = S.recs.some(function (r) { return r.lid === S.lid && Math.abs(r.h - S.h) < 300; });
        if (!dup) { S.recs.push({ h: S.h, lid: S.lid, p: p, T: S.T }); S.moved = false;
          logs.push((S.lid ? '<b>압력솥</b>(뚜껑 닫음) · ' : '') + (S.h < 60 ? '바닷가(높이 0 m)' : '높이 약 ' + Math.round(S.h / 10) * 10 + ' m') + ' · ' + (S.lid ? '솥 안 압력' : '기압') + ' 약 ' + p.toFixed(2) + '기압 · 물이 끓는 온도 <b>' + f1(S.T) + ' °C</b>'); }
      }
    }
    function down(x, y) {
      var q = potXY();
      if (Math.hypot(x - S.lidX, y - S.lidY) < 46) { drag = { lid: true, dx: x - S.lidX, dy: y - S.lidY }; return true; }
      if (Math.abs(x - q.x) < 64 && y > q.y - 120 && y < q.y + 30) { drag = { pot: true }; if (!S.on) { S.on = true; S.moved = true; } return true; }
      return false;
    }
    function move(x, y) {
      if (!drag) return;
      if (drag.lid) { S.lidX = cl(x - drag.dx, 30, X1 - 30); S.lidY = cl(y - drag.dy, 60, H - 30); return; }
      /* 냄비: 손가락 위치에서 가장 가까운 비탈 지점 */
      var best = S.h, bd = 1e9; for (var k = 0; k <= 200; k++) { var h = HMAX * k / 200, d = Math.hypot(slopeX(h) - x, slopeY(h) - 40 - y); if (d < bd) { bd = d; best = h; } }
      if (Math.abs(best - S.h) > 1) S.moved = true; S.h = best;
    }
    function up() {
      if (!drag) return;
      if (drag.lid) { var q = potXY(); if (Math.hypot(S.lidX - q.x, S.lidY - (q.y - 104)) < 80) { if (!S.lid) S.moved = true; S.lid = true; } else { if (S.lid) S.moved = true; S.lid = false; S.lidX = LIDP.x; S.lidY = LIDP.y; } }
      drag = null;
    }
    function pot(c, x, y, t) {
      /* 바위 받침 · 버너 (불은 냄비를 처음 끌거나 누르면 켜짐) */
      c.fillStyle = '#5b5348'; c.beginPath(); c.moveTo(x - 70, y + 2); c.lineTo(x + 70, y + 2); c.lineTo(x + 86, y + 26); c.lineTo(x - 54, y + 30); c.closePath(); c.fill(); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(x - 70, y, 140, 3);
      c.fillStyle = '#2b3038'; rr(c, x - 44, y - 22, 88, 22, 6); c.fill(); c.fillStyle = '#ff7a3d'; if (S.on) for (var k = 0; k < 5; k++) { var fx = x - 28 + k * 14, fl = 10 + 4 * Math.sin(t * 12 + k); c.beginPath(); c.moveTo(fx - 5, y - 22); c.quadraticCurveTo(fx, y - 22 - fl * 2, fx + 5, y - 22); c.fill(); }
      /* 내열 유리 냄비 */
      var w = 112, h = 80, by = y - 30, lv = 58;
      c.save(); rr(c, x - w / 2, by - h, w, h, 12); c.clip(); c.fillStyle = 'rgba(120,175,235,.42)'; c.fillRect(x - w / 2, by - lv, w, lv); c.fillStyle = 'rgba(230,245,255,.7)'; c.fillRect(x - w / 2, by - lv, w, 2);
      S.bub.forEach(function (b) { bubble(c, x + b.x * .8, by - 4 - b.y, b.r, .85); }); c.restore();
      c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 3; rr(c, x - w / 2, by - h, w, h, 12); c.stroke();
      c.fillStyle = '#4a4f58'; rr(c, x - w / 2 - 16, by - h + 8, 16, 8, 3); c.fill(); rr(c, x + w / 2, by - h + 8, 16, 8, 3); c.fill();
      /* 온도계 막대 */
      c.fillStyle = '#c9d3df'; c.fillRect(x + 24, by - h - 38, 5, h + 30);
      if (S.lid) lidDraw(c, x, by - h - 2, true);
    }
    function lidDraw(c, x, y, on) {
      c.fillStyle = '#7f8794'; rr(c, x - 64, y - 14, 128, 16, 7); c.fill(); c.fillStyle = '#5d6470'; rr(c, x - 50, y - 26, 100, 14, 6); c.fill();
      c.fillStyle = '#d64040'; rr(c, x - 8, y - 42, 16, 18, 4); c.fill(); c.fillStyle = '#2b3038'; rr(c, x + 30, y - 36, 36, 10, 4); c.fill();
      if (!on) tagBox(c, '압력솥 뚜껑', x, y + 34, '#ffd60a', 18);
    }
    function draw(c) {
      var t = S.clock; c.fillStyle = '#0c1420'; c.fillRect(0, 0, W, H);
      mountainBG(c, W, H, X1);
      /* 높이 눈금 (이름은 자리만 알려 줌) */
      c.setLineDash([6, 6]); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 1.5;
      PEAKS.forEach(function (p) { var y = slopeY(p.h); c.beginPath(); c.moveTo(14, y); c.lineTo(slopeX(p.h) - 6, y); c.stroke(); });
      c.setLineDash([]);
      PEAKS.forEach(function (p) { var y = slopeY(p.h); txt(c, p.n + ' ' + p.h + ' m', 16, y - 8, '#e8eef6', 17, 'left', 800); });
      txt(c, '바다 (높이 0 m)', 100, 700, '#e8eef6', 17, 'center', 800);
      var q = potXY(); pot(c, q.x, q.y, t);
      if (!S.lid) lidDraw(c, S.lidX, S.lidY, false);
      /* 오른쪽 · 기압계와 온도 */
      c.fillStyle = '#121c2a'; c.fillRect(X1, 0, W - X1, H);
      c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, X1 + 14, 20, W - X1 - 28, 250, 14); c.fill();
      var p = P(); c.fillStyle = '#1b2230'; c.beginPath(); c.arc(GA.x, GA.y, GA.r, 0, TAU); c.fill(); c.strokeStyle = '#c7d2e0'; c.lineWidth = 3; c.stroke();
      for (var k = 0; k <= 4; k++) { var a = Math.PI * (.75 + 1.5 * k / 4); c.strokeStyle = '#c7d2e0'; c.lineWidth = 2; c.beginPath(); c.moveTo(GA.x + Math.cos(a) * (GA.r - 14), GA.y + Math.sin(a) * (GA.r - 14)); c.lineTo(GA.x + Math.cos(a) * (GA.r - 4), GA.y + Math.sin(a) * (GA.r - 4)); c.stroke();
        txt(c, String(k / 2), GA.x + Math.cos(a) * (GA.r - 30), GA.y + Math.sin(a) * (GA.r - 30) + 6, '#c7d2e0', 15, 'center', 700); }
      var an = Math.PI * (.75 + 1.5 * cl(p / 2, 0, 1)); c.strokeStyle = '#ffd60a'; c.lineWidth = 5; c.beginPath(); c.moveTo(GA.x, GA.y); c.lineTo(GA.x + Math.cos(an) * (GA.r - 18), GA.y + Math.sin(an) * (GA.r - 18)); c.stroke(); c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(GA.x, GA.y, 7, 0, TAU); c.fill();
      txt(c, (S.lid ? '솥 안 ' : '') + p.toFixed(2) + '기압', GA.x, GA.y + GA.r + 34, '#9fd3ff', 20, 'center', 800);
      txt(c, '물의 온도', 1006, 98, '#c7d2e0', 19, 'center', 700); txt(c, f1(S.T) + ' °C', 1006, 150, '#ffb38a', 36, 'center', 900);
      var boil = S.on && S.T >= bpWater(p) - .05; tagBox(c, !S.on ? '불이 꺼져 있어요' : boil ? '끓고 있어요' : '데우는 중', 1006, 206, boil ? '#7cf29a' : '#c7d2e0', 18);
      if (!S.on) tagBox(c, '냄비를 누르면 불이 켜져요 · 끌어서 산 위로', q.x + 190, q.y - 190, '#ffd60a', 17);
      /* 기압–끓는 온도 그래프 */
      c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, X1 + 14, 290, W - X1 - 28, 384, 14); c.fill();
      txt(c, '끓는 온도(°C)', G.x - 92, G.y - 10, '#e8eef6', 18, 'left', 800); txt(c, '기압', G.x + G.w, G.y + G.h + 44, '#e8eef6', 18, 'right', 800);
      c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1;
      for (var v = 60; v <= 130; v += 10) { var yy = G.y + G.h - (v - 60) / 70 * G.h; c.beginPath(); c.moveTo(G.x, yy); c.lineTo(G.x + G.w, yy); c.stroke(); if (v % 20 === 0) txt(c, String(v), G.x - 8, yy + 6, '#c7d2e0', 16, 'right', 600); }
      for (var u = 0; u <= 2; u += .5) { var xx = G.x + u / 2 * G.w; c.beginPath(); c.moveTo(xx, G.y); c.lineTo(xx, G.y + G.h); c.stroke(); txt(c, String(u), xx, G.y + G.h + 22, '#c7d2e0', 16, 'center', 600); }
      c.strokeStyle = 'rgba(230,238,246,.85)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(G.x, G.y); c.lineTo(G.x, G.y + G.h); c.lineTo(G.x + G.w, G.y + G.h); c.stroke();
      if (!S.recs.length) { txt(c, '끓는 온도를 기록하면', G.x + G.w / 2, G.y + G.h / 2 - 12, 'rgba(255,255,255,.55)', 17, 'center', 700); txt(c, '점이 찍혀요', G.x + G.w / 2, G.y + G.h / 2 + 14, 'rgba(255,255,255,.55)', 17, 'center', 700); }
      S.recs.forEach(function (r) { mark(c, r.lid ? 2 : 0, G.x + r.p / 2 * G.w, G.y + G.h - (r.T - 60) / 70 * G.h, 8, r.lid ? '#ff9f43' : '#9fd3ff'); });
      mark(c, 0, X1 + 40, 702, 7, '#9fd3ff'); txt(c, '산 위·바닷가', X1 + 54, 708, '#c7d2e0', 16, 'left', 700); mark(c, 2, X1 + 200, 702, 7, '#ff9f43'); txt(c, '압력솥', X1 + 214, 708, '#c7d2e0', 16, 'left', 700);
      txt(c, '높이에 따른 기압·압력솥 압력은 대략값이에요', X1 + 14, H - 16, 'rgba(255,255,255,.5)', 14, 'left', 600);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { var hs = S.recs.filter(function (r) { return !r.lid; }); return { n: Math.min(3, hs.length) + (S.recs.some(function (r) { return r.lid; }) ? 1 : 0) }; } };   /* n: 기록한 곳 수(산 위·바닷가 최대 3) + 압력솥 */
  }

  /* =====================================================================
     온도에 따른 물질의 상태 — 지도서 표 1-1 (1기압, °C)
     ===================================================================== */
  var TAB = [
    { n: '질소', mp: -210, bp: -195.8, col: '#9fd3ff' }, { n: '수은', mp: -38.8, bp: 356.6, col: '#c9d3df' },
    { n: '물', mp: 0, bp: 100, col: '#6fc0ff' }, { n: '갈륨', mp: 29.8, bp: 2229, col: '#d8dee8' },
    { n: '염화 나트륨', mp: 802, bp: 1465, col: '#f2f2f2' }, { n: '텅스텐', mp: 3414, bp: 5555, col: '#ffcf8a' }
  ];
  function phase(m, T) { return T < m.mp - .4 ? 0 : T <= m.mp + .4 ? .5 : T < m.bp - .4 ? 1 : T <= m.bp + .4 ? 1.5 : 2; }
  function createState() {
    var W = 1120, H = 760, TL = -220, TH = 320, SX = 150, SY0 = 66, SY1 = 646;
    var CH = [{ n: '실온 25 °C', T: 25, x: 70 }, { n: '체온 36.5 °C', T: 36.5, x: 196 }];
    var S, logs = [], drag = false;
    function reset() { S = { T: 25, seen: false, recs: [], clock: 0 }; drag = false; }
    reset();
    function yOf(T) { return SY1 - (T - TL) / (TH - TL) * (SY1 - SY0); }
    function tOf(y) { return TL + (SY1 - y) / (SY1 - SY0) * (TH - TL); }
    function rec() {
      var T = Math.round(S.T * 10) / 10; if (S.recs.some(function (r) { return Math.abs(r - T) < 8; })) return; S.recs.push(T);
      var g = [[], [], [], []]; TAB.forEach(function (m) { var p = phase(m, T); g[p === 0 ? 0 : p === 1 ? 1 : p === 2 ? 2 : 3].push(m.n); });
      var nmz = ['고체', '액체', '기체', '상태가 변하는 중'], s = '<b>' + f1(T) + ' °C</b>';
      g.forEach(function (L, k) { if (L.length) s += ' · ' + nmz[k] + ': ' + L.join(', '); }); logs.push(s);
    }
    function down(x, y) {
      for (var k = 0; k < 2; k++) { var b = CH[k]; if (Math.abs(x - b.x) < 62 && Math.abs(y - 712) < 24) { S.T = b.T; S.seen = true; rec(); return true; } }
      if (x > SX - 60 && x < SX + 60 && y > SY0 - 30 && y < SY1 + 30) { drag = true; S.seen = true; S.T = cl(tOf(y), TL, TH); return true; }
      return false;
    }
    function move(x, y) { if (drag) S.T = cl(tOf(y), TL, TH); }
    function up() { if (drag) { drag = false; rec(); } }
    function mini(c, x, y, w, h, p, col, t, seed) {
      c.fillStyle = 'rgba(150,170,190,.1)'; rr(c, x, y, w, h, 8); c.fill(); c.strokeStyle = 'rgba(220,235,255,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + h); c.lineTo(x + w, y + h); c.lineTo(x + w, y); c.stroke();
      var r = 7, n = 9, pts = [];
      for (var k = 0; k < n; k++) {
        var gx = x + w / 2 + (k % 3 - 1) * 15, gy = y + h - 10 - Math.floor(k / 3) * 15, a = 1.4;
        var lx = x + 14 + (k % 4) * 19 + Math.sin(t * 1.6 * (.6 + hash(k)) + k) * 7, ly = y + h - 10 - Math.floor(k / 4) * 14 + Math.cos(t * 1.3 + k * 2) * 3;
        var vx = x + 10 + ((hash(k * 5 + seed) * (w - 20)) + t * 36 * (.6 + hash(k * 2))) % (w - 20), vy = y + 10 + ((hash(k * 11 + seed) * (h - 20)) + t * 28 * (.6 + hash(k * 4))) % (h - 20);
        var q = p < .25 ? [gx + Math.sin(t * 9 + k) * a, gy + Math.cos(t * 8 + k) * a] : p < 1.25 ? [lx, ly] : [vx, vy];
        if (p === .5 && k < 5) q = [gx + Math.sin(t * 9 + k) * a, gy];
        if (p === 1.5 && k < 4) q = [lx, ly];
        pts.push(q);
      }
      for (var it = 0; it < 3; it++) for (var i = 0; i < n; i++) { for (var j = i + 1; j < n; j++) { var dx = pts[j][0] - pts[i][0], dy = pts[j][1] - pts[i][1], d = Math.hypot(dx, dy); if (d < 2 * r && d > .01) { var kk = (2 * r - d) / 2 / d; pts[i][0] -= dx * kk; pts[i][1] -= dy * kk; pts[j][0] += dx * kk; pts[j][1] += dy * kk; } }
        pts[i][0] = cl(pts[i][0], x + r + 2, x + w - r - 2); pts[i][1] = cl(pts[i][1], y + r + 2, y + h - r - 2); }
      pts.forEach(function (q) { ball(c, q[0], q[1], r, col); });
    }
    function step(dt) { S.clock += dt; }
    function draw(c) {
      var t = S.clock; c.fillStyle = '#0c1420'; c.fillRect(0, 0, W, H);
      /* 온도 손잡이 */
      c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, 20, 22, 262, 658, 14); c.fill();
      txt(c, '온도(°C)', SX, 46, '#e8eef6', 19, 'center', 800);
      c.fillStyle = 'rgba(240,245,255,.9)'; rr(c, SX - 9, SY0 - 4, 18, SY1 - SY0 + 8, 9); c.fill();
      for (var v = -200; v <= 300; v += 50) { var yy = yOf(v); c.strokeStyle = '#c7d2e0'; c.lineWidth = 2; c.beginPath(); c.moveTo(SX - 22, yy); c.lineTo(SX - 12, yy); c.stroke(); if (v % 100 === 0) txt(c, String(v), SX - 28, yy + 6, '#c7d2e0', 17, 'right', 700); }
      var ky = yOf(S.T); c.fillStyle = '#e53935'; c.fillRect(SX - 4, ky, 8, SY1 + 4 - ky); c.beginPath(); c.arc(SX, SY1 + 14, 16, 0, TAU); c.fill();
      c.fillStyle = '#ffd60a'; rr(c, SX + 14, ky - 18, 104, 36, 10); c.fill(); txt(c, f1(S.T), SX + 66, ky + 8, '#111', 22, 'center', 900);
      c.fillStyle = '#ffd60a'; c.beginPath(); c.moveTo(SX + 14, ky - 8); c.lineTo(SX + 4, ky); c.lineTo(SX + 14, ky + 8); c.fill();
      CH.forEach(function (b) { c.fillStyle = 'rgba(10,132,255,.9)'; rr(c, b.x - 60, 694, 120, 36, 12); c.fill(); txt(c, b.n, b.x, 718, '#fff', 16, 'center', 800); });
      /* 표 */
      var X0 = 304, cx1 = 330, cx2 = 600, cx3 = 730, cx4 = 850; c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, X0, 22, W - X0 - 16, 658, 14); c.fill();
      txt(c, '물질', cx1, 56, '#c7d2e0', 19, 'left', 800); txt(c, '녹는점', cx2, 56, '#c7d2e0', 19, 'center', 800); txt(c, '끓는점', cx3, 56, '#c7d2e0', 19, 'center', 800); txt(c, '이 온도에서', cx4 + 110, 56, '#c7d2e0', 19, 'center', 800);
      TAB.forEach(function (m, i) {
        var y = 84 + i * 98; c.fillStyle = i % 2 ? 'rgba(255,255,255,.03)' : 'rgba(255,255,255,.07)'; rr(c, X0 + 8, y, W - X0 - 32, 90, 10); c.fill();
        txt(c, m.n, cx1, y + 54, '#fff', 24, 'left', 800); txt(c, String(m.mp), cx2, y + 54, '#ffd166', 22, 'center', 800); txt(c, String(m.bp), cx3, y + 54, '#9fd3ff', 22, 'center', 800);
        if (!S.seen) { txt(c, '?', cx4 + 110, y + 56, 'rgba(255,255,255,.4)', 30, 'center', 900); return; }
        var p = phase(m, S.T); mini(c, cx4, y + 10, 92, 70, p, m.col, t, i * 17);
        txt(c, p === 0 ? '고체' : p === 1 ? '액체' : p === 2 ? '기체' : p === .5 ? '녹는 중' : '끓는 중', cx4 + 170, y + 56, p === 0 ? '#ffd166' : p === 1 ? '#7cf29a' : p === 2 ? '#9fd3ff' : '#ffb4a8', 24, 'center', 900);
      });
      txt(c, '1기압 · 녹는점·끓는점 단위 °C (지도서 표) · 입자 크기는 과장', X0 + 8, H - 20, 'rgba(255,255,255,.5)', 15, 'left', 600);
      if (!S.seen) { var hy = yOf(S.T); txt(c, '손잡이를', SX + 78, hy + 46, '#ffd60a', 17, 'center', 800); txt(c, '위아래로 끌어요', SX + 78, hy + 68, '#ffd60a', 17, 'center', 800); } /* 제목 「온도(°C)」와 겹치지 않게 노란 표 아래에 (2026-12-21) */
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: S.recs.length }; } };   /* n: 서로 다른 온도에서 기록한 수 */
  }

  window.PR4 = { createMelt: createMelt, createBoil: createBoil, createMount: createMount, createState: createState, SUB: SUB, TAB: TAB, bpWater: bpWater, pAir: pAir, slopeX: slopeX, slopeY: slopeY, mountainBG: mountainBG,
    bench: bench, beakerGlass: beakerGlass, water: water, tubePath: tubePath, tubeGlass: tubeGlass, bubble: bubble, steam: steam, hotplate: hotplate, ball: ball, relax: relax, axes: axes, mark: mark, trace: trace, DASH: DASH };
})();
