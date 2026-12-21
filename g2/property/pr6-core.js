/* 물질의 특성 6차시 「밀도·용해도 차를 이용한 혼합물의 분리」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   PR6.createFunnel  : 분별 깔때기 — 「물 + 식용유」 또는 「물 + 에탄올」 병을 끌어 깔때기에 붓고(마개가 열려 있어야 부을 수 있음),
                       층이 생기기를 기다린 뒤 마개를 끌어 빼고 꼭지 손잡이를 옆으로 끌어 열면 아래쪽 액체부터 받는 비커로 빠짐.
                       받는 비커는 끌어서 바꿈. 마개를 닫은 채 꼭지를 열면 공기가 꼭지로 들어와 층이 섞임(지도서 보충).
                       돋보기 원: 층의 경계 입자 모형(○ 물 · ■ 식용유 · ▲ 에탄올).
   PR6.createPlastic : 밀도가 다른 고체 혼합물 — 플라스틱 조각 봉지(PP ● · PS ▲ · PET ■ 6개씩)를 물 200 g 비커에 넣고,
                       소금 숟가락(10 g)이나 에탄올(40 g, 약 50 mL)을 끌어 넣어 액체의 밀도를 바꿈. 조각은 액체보다 밀도가 작으면 뜨고 크면 가라앉음.
                       뜰채를 끌어 뜬 조각을 건져 그릇 1·2·3에 담음.
   PR6.createRecry   : 지도서 해 보기 「용해도 차를 이용해 혼합물 분리하기」 — 질산 칼륨 15 g + 황산 구리(Ⅱ) 1 g 혼합물을 물 50 g 비커에 넣고,
                       비커를 실온·물중탕·얼음물로 끌어 옮긴 뒤 거름 장치로 끌어 거름. 용해도 곡선(물 100 g 기준) 위 점과 돋보기 입자 모형이 함께 변함.
   과학 약속
   - 물과 식용유는 서로 섞이지 않고(식용유가 물에 녹지 않음) 밀도가 달라(식용유 약 0.92 < 물 1.00 g/mL) 두 층이 됨. 물과 에탄올은 잘 섞여 층이 생기지 않음.
     분별 깔때기는 마개를 먼저 열고 꼭지를 돌려 밀도가 큰 아래층(물)부터 받음. 층이 생기기 전에 빼면 섞여 나옴.
   - 고체 혼합물은 고체를 녹이지 않고 밀도가 두 고체의 중간인 액체에 넣음. 플라스틱 밀도는 지도서 보충 표(PP 0.90~0.92, PS 1.05~1.07, PET 1.38~1.40 g/cm³),
     조각마다 범위 안에서 조금씩 다름. 소금물 밀도(20 °C) = 0.998 + 0.7w + 0.4w² (w = 소금 ÷ 소금물, 물 100 g에 36 g까지 녹음, 5차시와 같음),
     물–에탄올 밀도 = 0.998 − 0.165x − 0.04x² (x = 에탄올 ÷ 전체 질량, 대략값). 물(1.00)에는 PS·PET가 모두 가라앉음
     (지도서 참고 자료 예시 답안의 「물에 PS가 뜬다」는 표의 밀도와 맞지 않아 쓰지 않음).
   - 용해도(g/물 100 g): 질산 칼륨은 2차시 자료(PR2 SOLT)와 같은 값, 황산 구리(Ⅱ)는 대략값 0 °C 14.3 … 80 °C 55.
     질산 칼륨 15 g은 물 50 g에 약 19 °C 아래에서 다 녹지 못해 결정으로 나오고, 황산 구리(Ⅱ) 1 g은 얼음물에서도 녹아 있음.
     온도는 놓은 곳(실온 20 °C · 물중탕 약 80 °C · 얼음물 약 3 °C)의 온도로 천천히 다가감(빨리 감기). 입자 수(◆ 15 · ■ 2)는 녹거나 결정이 되어도 그대로.
   - 결과(층·밀도·뜨고 가라앉음·결정·그래프 점)는 조작한 뒤에만 나온다. 색만으로 구분하지 않고 모양(● ▲ ■ ○ ◆)과 이름을 함께 쓴다.
   - 이 차시에서 다루지 않음: 끓는점·녹는점 차를 이용한 분리(7차시), 「증류」, 재결정·분별 결정이라는 이름과 구별, 석출량 계산, 원심 분리의 원리.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  /* 폭 안에 들어가게 글자 크기를 줄여 씀 */
  function fit(c, s, x, y, maxW, col, px, al, wt) { var p = px || 20; c.font = (wt || 700) + ' ' + p + 'px Pretendard Variable, system-ui'; while (p > 11 && c.measureText(s).width > maxW) { p -= 1; c.font = (wt || 700) + ' ' + p + 'px Pretendard Variable, system-ui'; } txt(c, s, x, y, col, p, al, wt); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 20; c.fillStyle = bg || 'rgba(12,14,20,.88)'; rr(c, x - w / 2, y - px * 1.05, w, px * 1.5, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); return w; }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function hash(i) { var s = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); }
  function f1(v) { return (Math.round(v * 10) / 10).toFixed(1); }
  function in_(x, y, b) { return x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h; }

  /* ---------- 그림 도구 (4·5차시와 같은 화풍) ---------- */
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
  function steam(c, x, y, t, n, w) { w = w || 30; c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 4; c.lineCap = 'round'; for (var i = 0; i < (n || 3); i++) { var ph = (t * .5 + i / 3) % 1; c.globalAlpha = .9 * (1 - ph); var bx = x - w + i * w; c.beginPath(); c.moveTo(bx, y - ph * 40); c.bezierCurveTo(bx - 10, y - 14 - ph * 40, bx + 10, y - 28 - ph * 40, bx, y - 40 - ph * 40); c.stroke(); } c.globalAlpha = 1; }
  function hotplate(c, x, y, w, p) {
    c.fillStyle = '#3b414c'; rr(c, x - w / 2, y, w, 42, 8); c.fill(); c.fillStyle = '#20252d'; rr(c, x - w / 2 + 8, y - 8, w - 16, 12, 5); c.fill();
    c.fillStyle = 'rgba(255,' + Math.round(110 - 60 * p) + ',40,' + (.35 + .55 * p) + ')'; rr(c, x - w / 2 + 14, y - 5, w - 28, 5, 3); c.fill();
    c.fillStyle = p > .02 ? '#ff6b3d' : '#555'; c.beginPath(); c.arc(x + w / 2 - 18, y + 22, 6, 0, TAU); c.fill();
  }
  /* 입자 한 개: 종류마다 모양이 다름 (0 ○ 원 · 1 ◆ 마름모 · 2 ▲ 세모 · 3 ■ 네모) — 색만으로 구분하지 않음 */
  var KIND = [
    { s: 0, col: '#7cc4ff' },   /* 0 물 ○ */
    { s: 1, col: '#f5f5f5' },   /* 1 소금 ◆ */
    { s: 0, col: '#9fb4ff' },   /* 2 질소 ○ */
    { s: 2, col: '#ff9f80' },   /* 3 산소 ▲ */
    { s: 0, col: '#ffd84a' },   /* 4 금 ○ */
    { s: 2, col: '#d9dee6' },   /* 5 은 ▲ */
    { s: 3, col: '#e08a5a' },   /* 6 구리 ■ */
    { s: 3, col: '#ffe8a0' },   /* 7 지방 ■ */
    { s: 1, col: '#c3a5ff' },   /* 8 기타 ◆ */
    { s: 1, col: '#ffb3d9' },   /* 9 헬륨 ◆ */
    { s: 2, col: '#8ff0b8' },   /* 10 에탄올 ▲ */
    { s: 3, col: '#a9e3ff' },   /* 11 포도당 ■ */
    { s: 3, col: '#3d8bff' },   /* 12 황산 구리(Ⅱ) ■ */
    { s: 1, col: '#eef2f7' }    /* 13 질산 칼륨 ◆ */
  ];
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
    r = r || 8; var P = [], K = [], n = 0, cols = Math.max(2, Math.floor(w / (2.25 * r)));
    kinds.forEach(function (q) { for (var i = 0; i < q[1]; i++) K.push(q[0]); });
    /* 종류를 고르게 섞어 배치 */
    var order = K.map(function (k, i) { return [hash(i * 7 + seed), k]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (q) { return q[1]; });
    order.forEach(function (k, i) {
      var px, py;
      if (mode === 0) { var cx = i % cols, cy = Math.floor(i / cols); px = x + r + 2 + cx * 2.2 * r + (cy % 2) * r * .4 + Math.sin(t * 9 + i) * 1.2; py = y + h - r - 2 - cy * 2.05 * r + Math.cos(t * 8 + i) * 1.2; }
      else if (mode === 1) { px = x + r + hash(i * 3 + seed) * (w - 2 * r) + Math.sin(t * (1 + hash(i)) + i) * 9; py = y + r + hash(i * 5 + seed + 1) * (h - 2 * r) + Math.cos(t * 1.2 + i * 2) * 6; }
      else { px = x + r + ((hash(i * 3 + seed) * (w - 2 * r)) + t * 50 * (.5 + hash(i * 2))) % (w - 2 * r); py = y + r + ((hash(i * 5 + seed) * (h - 2 * r)) + t * 38 * (.5 + hash(i * 4))) % (h - 2 * r); }
      P.push([px, py]); n++;
    });
    if (mode === 1) relax(P, r, x, y, x + w, y + h);
    P.forEach(function (p, i) { pk(c, order[i], p[0], p[1], r); });
  }
  function axes(c, G, xMax, yMin, yMax, xStep, yStep, xl, yl, dec) {
    c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, G.x - 62, G.y - 38, G.w + 80, G.h + 84, 14); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1;
    for (var v = yMin; v <= yMax + 1e-6; v += yStep) { var yy = G.y + G.h - (v - yMin) / (yMax - yMin) * G.h; c.beginPath(); c.moveTo(G.x, yy); c.lineTo(G.x + G.w, yy); c.stroke(); txt(c, dec ? v.toFixed(dec) : String(Math.round(v * 10) / 10), G.x - 8, yy + 6, '#c7d2e0', 16, 'right', 600); }
    for (var u = 0; u <= xMax + 1e-6; u += xStep) { var xx = G.x + u / xMax * G.w; c.beginPath(); c.moveTo(xx, G.y); c.lineTo(xx, G.y + G.h); c.stroke(); txt(c, String(Math.round(u * 10) / 10), xx, G.y + G.h + 22, '#c7d2e0', 16, 'center', 600); }
    c.strokeStyle = 'rgba(230,238,246,.85)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(G.x, G.y); c.lineTo(G.x, G.y + G.h); c.lineTo(G.x + G.w, G.y + G.h); c.stroke();
    txt(c, yl, G.x - 54, G.y - 14, '#e8eef6', 17, 'left', 800); txt(c, xl, G.x + G.w, G.y + G.h + 50, '#e8eef6', 17, 'right', 800);
  }
  function mark(c, k, x, y, s, col, hollow) {
    c.fillStyle = col; c.strokeStyle = hollow ? col : '#0b1220'; c.lineWidth = hollow ? 2.5 : 1.5; c.beginPath();
    if (k === 0) c.arc(x, y, s, 0, TAU);
    else if (k === 1) { c.moveTo(x, y - s * 1.2); c.lineTo(x + s * 1.1, y + s * .8); c.lineTo(x - s * 1.1, y + s * .8); c.closePath(); }
    else c.rect(x - s * .9, y - s * .9, s * 1.8, s * 1.8);
    if (hollow) { c.fillStyle = '#0c1420'; c.fill(); c.stroke(); } else { c.fill(); c.stroke(); }
  }
  var DASH = [[], [14, 8], [4, 6]];
  function trace(c, G, pts, xMax, yMin, yMax, k, col, every) {
    if (pts.length < 2) return; var X = function (t) { return G.x + t / xMax * G.w; }, Y = function (v) { return G.y + G.h - (cl(v, yMin, yMax) - yMin) / (yMax - yMin) * G.h; };
    c.save(); c.beginPath(); c.rect(G.x - 2, G.y - 8, G.w + 10, G.h + 10); c.clip();
    c.strokeStyle = col; c.lineWidth = 3.5; c.lineJoin = 'round'; c.setLineDash(DASH[k]); c.beginPath(); var on = false;
    for (var i = 0; i < pts.length; i++) { var v = pts[i][1]; if (v < yMin - 1 && !on) continue; var px = X(pts[i][0]), py = Y(v); on ? c.lineTo(px, py) : c.moveTo(px, py); on = true; }
    c.stroke(); c.setLineDash([]);
    var nx = 0; for (var j = 0; j < pts.length; j++) { if (pts[j][0] >= nx) { if (pts[j][1] >= yMin - .01) mark(c, k, X(pts[j][0]), Y(pts[j][1]), 6, col); nx += every; } }
    c.restore();
  }


  function lerp(a, b, u) { return a + (b - a) * u; }
  function oilDrop(c, x, y, r) { var g = c.createRadialGradient(x - r * .3, y - r * .3, 1, x, y, r); g.addColorStop(0, '#fff6c8'); g.addColorStop(1, 'rgba(240,196,60,.85)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  /* 둥근 돋보기 테두리 + 안쪽 그림 */
  function lens(c, x, y, R, fn) { c.save(); c.beginPath(); c.arc(x, y, R, 0, TAU); c.fillStyle = '#0a1018'; c.fill(); c.clip(); fn(); c.restore(); c.strokeStyle = '#c9a86a'; c.lineWidth = 7; c.beginPath(); c.arc(x, y, R, 0, TAU); c.stroke(); }
  /* 받는 비커 (작은 비커): a = 물(또는 용액) mL, b = 식용유/에탄올 mL */
  function smallBeaker(c, x, y, a, b, kind, w, h) {
    w = w || 110; h = h || 130; var cap = 120, la = a / cap * (h - 14), lb = b / cap * (h - 14);
    if (kind === 'eth') { if (a + b > .2) { c.fillStyle = 'rgba(170,215,240,.42)'; c.fillRect(x - w / 2 + 2, y - la - lb, w - 4, la + lb - 2); } }
    else { if (a > .2) { c.fillStyle = 'rgba(120,180,240,.5)'; c.fillRect(x - w / 2 + 2, y - la, w - 4, la - 2); } if (b > .2) { c.fillStyle = 'rgba(240,200,70,.62)'; c.fillRect(x - w / 2 + 2, y - la - lb, w - 4, lb); } }
    beakerGlass(c, x, y, w, h);
  }

  /* =====================================================================
     1. 분별 깔때기 — 섞이지 않는 두 액체를 밀도 차로 분리
     ===================================================================== */
  function createFunnel() {
    var W = 1120, H = 760, BY = 690, FX = 430, NECK = 196, BOT = 470, TAPY = 512, STEM = 596, CAP = 110;
    var SPOT = { x: FX, y: BY }, HOME = [{ x: 610, y: BY }, { x: 740, y: BY }], HOLD = { x: 640, y: 150 };
    var MIX = [{ k: 'oil', n: '물 + 식용유', x: 100, y: 430, a: 60, b: 40 }, { k: 'eth', n: '물 + 에탄올', x: 230, y: 430, a: 50, b: 50 }];
    /* 깔때기 몸통 반지름 (아래 좁고 위 넓은 배 모양) */
    function rad(y) { if (y >= BOT) return 14; if (y <= NECK) return 22; if (y >= 300) { var u = (BOT - y) / (BOT - 300); return 14 + 91 * Math.sin(u * Math.PI / 2); } var v = (300 - y) / (300 - NECK); return 22 + 83 * Math.cos(v * Math.PI / 2); }
    var CUM = [0], tot = 0; for (var yy = BOT; yy > NECK; yy--) { tot += rad(yy) * rad(yy); CUM.push(tot); }
    function level(v) { var t2 = cl(v / CAP, 0, 1) * tot; for (var i = 1; i < CUM.length; i++) if (CUM[i] >= t2) return BOT - i + 1 - (CUM[i] - t2) / Math.max(1e-6, CUM[i] - CUM[i - 1]); return NECK; }
    function bulb(c) { c.beginPath(); c.moveTo(FX - 22, NECK - 30); c.lineTo(FX - 22, NECK); for (var y = NECK; y <= BOT; y += 4) c.lineTo(FX - rad(y), y); c.lineTo(FX - 8, BOT + 14); c.lineTo(FX + 8, BOT + 14); for (var y2 = BOT; y2 >= NECK; y2 -= 4) c.lineTo(FX + rad(y2), y2); c.lineTo(FX + 22, NECK - 30); }
    var S, logs = [], drag = null;
    function reset() {
      S = { kind: null, a: 0, b: 0, s: 0, mix: 0, pour: 0, pourK: -1, stop: true, sx: FX, sy: NECK - 44, u: 0, flowed: 0, bub: [], drops: [], clock: 0, msg: '', msgT: 0, waitT: 0, saidL: false, saidE: false, warned: false,
        bk: [{ x: SPOT.x, a: 0, b: 0, id: 'A' }, { x: HOME[1].x, a: 0, b: 0, id: 'B' }], good: false, eth: false };
      drag = null;
    }
    reset();
    function atSpot() { for (var i = 0; i < 2; i++) if (Math.abs(S.bk[i].x - SPOT.x) < 4) return S.bk[i]; return null; }
    function vol() { return S.a + S.b; }
    function down(x, y) {
      if (S.pour > 0) return false;
      if (S.stop && Math.hypot(x - FX, y - (NECK - 44)) < 46) { drag = { k: 'stop', x: x, y: y }; return true; }
      if (!S.stop && Math.hypot(x - S.sx, y - S.sy) < 46) { drag = { k: 'stop', x: x, y: y }; return true; }
      if (Math.abs(x - FX) < 70 && Math.abs(y - TAPY) < 40) { drag = { k: 'tap', x0: x, u0: S.u }; return true; }
      for (var i = 0; i < 2; i++) { var M = MIX[i]; if (Math.abs(x - M.x) < 46 && y > M.y - 150 && y < M.y + 10) { drag = { k: 'mix', i: i, x: x, y: y }; return true; } }
      for (var j = 0; j < 2; j++) { var B = S.bk[j]; if (Math.abs(x - B.x) < 58 && y > BY - 140 && y < BY + 10) { drag = { k: 'bk', i: j, x: x, y: y, ox: B.x }; return true; } }
      return false;
    }
    function move(x, y) {
      if (!drag) return;
      if (drag.k === 'tap') { S.u = cl(drag.u0 + (x - drag.x0) / 90, 0, 1); return; }
      drag.x = x; drag.y = y;
    }
    function up() {
      if (!drag) return; var d = drag; drag = null;
      if (d.k === 'stop') { if (Math.hypot(d.x - FX, d.y - (NECK - 44)) < 60) { S.stop = true; } else { S.stop = false; S.sx = HOLD.x; S.sy = HOLD.y; } return; }
      if (d.k === 'tap') { if (S.u < .06) S.u = 0; return; }
      if (d.k === 'bk') {
        var B = S.bk[d.i], other = S.bk[1 - d.i];
        if (Math.abs(d.x - SPOT.x) < 90) { if (S.u > 0 && vol() > .5 && Math.abs(B.x - SPOT.x) > 4) { S.msg = '꼭지를 잠근 뒤 비커를 바꿔요.'; S.msgT = 2.5; return; }
          if (Math.abs(other.x - SPOT.x) < 4) other.x = Math.abs(d.ox - SPOT.x) < 4 ? HOME[1 - d.i].x : d.ox; B.x = SPOT.x; }
        else { if (Math.abs(B.x - SPOT.x) < 4 && S.u > 0 && vol() > .5) { S.msg = '꼭지를 잠근 뒤 비커를 옮겨요.'; S.msgT = 2.5; return; } B.x = HOME[d.i].x; if (Math.abs(other.x - HOME[d.i].x) < 4) other.x = HOME[1 - d.i].x; }
        return;
      }
      if (d.k === 'mix') {
        if (Math.abs(d.x - FX) > 120 || d.y > NECK + 60 || d.y < NECK - 230) return;
        if (S.stop) { S.msg = '마개를 빼야 부을 수 있어요.'; S.msgT = 2.5; return; }
        if (vol() > .5) { S.msg = '깔때기에 액체가 남아 있어요. 꼭지를 열어 비우거나 [처음으로]를 눌러요.'; S.msgT = 3; return; }
        if (S.u > 0) { S.msg = '꼭지를 먼저 잠가요.'; S.msgT = 2.5; return; }
        var M = MIX[d.i]; S.kind = M.k; S.pour = 1; S.pourK = d.i; S.a = 0; S.b = 0; S.s = 0; S.mix = 0; S.waitT = 0; S.saidL = false; S.saidE = false; S.warned = false;
        S.bk.forEach(function (B) { B.a = 0; B.b = 0; });
        S.drops = []; for (var k = 0; k < 26; k++) S.drops.push({ h: hash(k * 3 + d.i), x: hash(k * 7 + 1) * 2 - 1, r: 5 + 6 * hash(k * 11) });
        logs.push('<b>' + M.n + '</b>' + (M.k === 'oil' ? '를' : '을') + ' 깔때기에 부었어요. 받는 비커는 새것으로 바꿨어요.');
      }
    }
    function step(dt) {
      S.clock += dt; if (S.msgT > 0) S.msgT -= dt;
      if (S.pour > 0) { var M = MIX[S.pourK], p = Math.min(S.pour, dt / 1.4); S.pour -= p; S.a += M.a * p; S.b += M.b * p; if (S.pour <= 1e-4) { S.pour = 0; S.a = M.a; S.b = M.b; } return; }
      if (!S.kind) return;
      var flowing = S.u > 0 && vol() > .05;
      var B = atSpot();
      if (flowing && !B) { if (S.msgT <= 0) { S.msg = '받을 비커를 꼭지 아래에 놓아요.'; S.msgT = 2; } flowing = false; }
      if (flowing) {
        var rate = 26 * S.u * (S.stop ? .12 : 1), dv = Math.min(vol(), rate * dt), layered = S.kind === 'oil' && S.s > .92;
        var da, db; if (layered) { da = Math.min(S.a, dv); db = Math.min(S.b, dv - da); } else { var f = S.a / Math.max(1e-6, vol()); da = dv * f; db = dv - da; }
        S.a -= da; S.b -= db; B.a += da; B.b += db; S.flowed += dv;
        if (S.stop && S.kind === 'oil') { S.mix = Math.min(1, S.mix + dt * .9); S.s = Math.max(0, S.s - dt * .9); if (Math.random() < dt * 5) S.bub.push({ y: BOT + 10, x: (Math.random() - .5) * 16, v: 60 + 40 * Math.random() });
          if (!S.warned) { S.warned = true; logs.push('마개를 닫은 채 꼭지를 열었더니 공기 방울이 꼭지로 들어가 <b>층이 섞였어요</b>. 마개를 먼저 빼요.'); } }
        if (vol() < .05) { S.a = 0; S.b = 0; }
      } else if (S.flowed > .5 && S.u === 0) { report(); }
      /* 층 생기기 (식용유만): 기다리면 식용유 방울이 위로 모여요 */
      if (S.kind === 'oil' && !(flowing && S.stop)) { S.s = Math.min(1, S.s + dt / 4.2); if (S.s >= 1 && !S.saidL && vol() > 5) { S.saidL = true; logs.push('기다렸더니 <b>위층 식용유 · 아래층 물</b>, 두 층이 생겼어요.'); } }
      if (S.kind === 'eth') { S.waitT += dt; if (S.waitT > 5 && !S.saidE) { S.saidE = true; S.eth = true; logs.push('물과 에탄올은 기다려도 <b>층이 생기지 않아요</b>. 고르게 섞였어요.'); } }
      S.bub = S.bub.filter(function (b) { b.y -= b.v * dt; return b.y > level(vol()) + 4; });
    }
    function report() {
      var B = null; S.bk.forEach(function (b) { if (b.a + b.b > .5) B = B || b; });
      S.flowed = 0;
      var parts = S.bk.filter(function (b) { return b.a + b.b > .5; }).map(function (b) {
        if (S.kind === 'eth') return '비커 ' + b.id + ': 물과 에탄올이 섞인 액체 ' + Math.round(b.a + b.b) + ' mL';
        var s = '비커 ' + b.id + ': ' + (b.a > .5 ? '물 ' + Math.round(b.a) + ' mL' : '') + (b.a > .5 && b.b > .5 ? ' + ' : '') + (b.b > .5 ? '식용유 ' + Math.round(b.b) + ' mL' : '');
        return s; });
      if (parts.length) logs.push('꼭지를 잠갔어요 → ' + parts.join(' · '));
      if (S.kind === 'oil') S.bk.forEach(function (b) { if (b.a > 45 && b.b < 1.5) { if (!S.good) logs.push('물만 따로 받았어요. 밀도가 큰 <b>아래층부터</b> 빠져나와요.'); S.good = true; } });
      if (S.kind === 'eth') S.eth = true;
    }
    function draw(c) {
      var t = S.clock; bench(c, W, H, BY);
      /* 스탠드 */
      c.fillStyle = '#4a4f58'; c.fillRect(FX - 200, BY - 10, 120, 12); c.fillRect(FX - 130, 110, 12, BY - 112); c.fillRect(FX - 130, 300, 110, 10);
      c.strokeStyle = '#6b717c'; c.lineWidth = 6; c.beginPath(); c.ellipse(FX, 305, 40, 10, 0, 0, TAU); c.stroke();
      /* 섞인 액체 병 (선반) */
      c.fillStyle = '#4a3a2a'; c.fillRect(20, MIX[0].y, 270, 12);
      MIX.forEach(function (M, i) {
        var dg = drag && drag.k === 'mix' && drag.i === i, x = dg ? drag.x : M.x, y = dg ? drag.y + 10 : M.y; if (S.pourK === i && (S.pour > 0 || S.kind)) { if (!dg) { txt(c, '(부었어요)', M.x, M.y - 60, 'rgba(255,255,255,.45)', 15, 'center', 700); return; } }
        c.save(); c.translate(x, y); if (dg) c.rotate(-.5);
        c.fillStyle = 'rgba(225,240,255,.16)'; rr(c, -34, -120, 68, 120, 10); c.fill();
        if (M.k === 'oil') { c.fillStyle = 'rgba(120,180,240,.5)'; c.fillRect(-30, -58, 60, 54); c.fillStyle = 'rgba(240,200,70,.62)'; c.fillRect(-30, -94, 60, 36); }
        else { c.fillStyle = 'rgba(170,215,240,.42)'; c.fillRect(-30, -94, 60, 90); }
        c.strokeStyle = 'rgba(225,240,255,.85)'; c.lineWidth = 3; rr(c, -34, -120, 68, 120, 10); c.stroke(); c.fillStyle = '#ddd'; c.fillRect(-14, -136, 28, 18);
        c.restore(); if (!dg) fit(c, M.n, M.x, M.y + 32, 140, '#e8eef6', 17, 'center', 800);
      });
      /* 깔때기 속 액체 */
      var V = vol(), top = level(V);
      c.save(); bulb(c); c.closePath(); c.clip();
      if (V > .05) {
        if (S.kind === 'eth') { c.fillStyle = 'rgba(170,215,240,.42)'; c.fillRect(FX - 120, top, 240, BOT + 16 - top); }
        else {
          var la = level(S.a), u = S.s;
          c.fillStyle = 'rgba(150,185,215,' + (.5 - .1 * u) + ')'; c.fillRect(FX - 120, top, 240, BOT + 16 - top);
          c.fillStyle = 'rgba(120,180,240,' + (.5 * u) + ')'; c.fillRect(FX - 120, la, 240, BOT + 16 - la);
          c.fillStyle = 'rgba(240,200,70,' + (.62 * u) + ')'; c.fillRect(FX - 120, top, 240, la - top);
          if (u < .99) S.drops.forEach(function (d, i) { var y0 = lerp(BOT - 8, top + 8, d.h), y1 = lerp(la, top, d.h * .9 + .05), y = lerp(y0, y1, u), r = rad(y) - 8; c.globalAlpha = 1 - u; oilDrop(c, FX + d.x * Math.max(0, r - d.r), y + Math.sin(t * 2 + i) * 2, d.r); c.globalAlpha = 1; });
        }
        c.fillStyle = 'rgba(225,240,255,.55)'; c.fillRect(FX - 120, top, 240, 2);
        S.bub.forEach(function (b) { bubble(c, FX + b.x, b.y, 5); });
      }
      c.restore();
      c.strokeStyle = 'rgba(225,240,255,.92)'; c.lineWidth = 4; c.lineJoin = 'round'; bulb(c); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 5; c.beginPath(); c.moveTo(FX - 70, 280); c.quadraticCurveTo(FX - 92, 340, FX - 60, 400); c.stroke();
      /* 아래 관 · 꼭지 */
      c.strokeStyle = 'rgba(225,240,255,.92)'; c.lineWidth = 4; c.beginPath(); c.moveTo(FX - 8, BOT + 14); c.lineTo(FX - 7, STEM); c.moveTo(FX + 8, BOT + 14); c.lineTo(FX + 7, STEM); c.stroke();
      if (V > .05 && S.u > 0 && atSpot()) { c.fillStyle = S.kind === 'eth' ? 'rgba(170,215,240,.7)' : (S.kind === 'oil' && S.s > .92 && S.a < .05 ? 'rgba(240,200,70,.85)' : 'rgba(120,180,240,.8)'); c.fillRect(FX - 3 * Math.max(.4, S.u), STEM, 6 * Math.max(.4, S.u), BY - 30 - STEM - (atSpot().a + atSpot().b) / 120 * 116); }
      c.fillStyle = '#d0d6de'; c.beginPath(); c.arc(FX, TAPY, 16, 0, TAU); c.fill();
      c.save(); c.translate(FX, TAPY); c.rotate(S.u * Math.PI / 2); c.fillStyle = '#3a7bd5'; rr(c, -54, -9, 108, 18, 8); c.fill(); c.restore();
      txt(c, '꼭지', FX + 74, TAPY + 6, '#c7d2e0', 16, 'left', 800); txt(c, S.u > 0 ? (S.u > .95 ? '열림' : '조금 열림') : '잠김', FX + 74, TAPY + 28, S.u > 0 ? '#7cf29a' : '#ffb4a8', 15, 'left', 800);
      /* 마개 */
      var mx = drag && drag.k === 'stop' ? drag.x : S.stop ? FX : S.sx, my = drag && drag.k === 'stop' ? drag.y : S.stop ? NECK - 44 : S.sy;
      if (!S.stop) { c.fillStyle = 'rgba(255,255,255,.08)'; c.beginPath(); c.ellipse(HOLD.x, HOLD.y + 26, 50, 12, 0, 0, TAU); c.fill(); txt(c, '마개 두는 곳', HOLD.x, HOLD.y + 60, 'rgba(255,255,255,.45)', 14, 'center', 700); }
      c.fillStyle = '#8b5a2b'; c.beginPath(); c.moveTo(mx - 26, my - 16); c.lineTo(mx + 26, my - 16); c.lineTo(mx + 19, my + 18); c.lineTo(mx - 19, my + 18); c.closePath(); c.fill(); c.fillStyle = '#a8703a'; c.fillRect(mx - 26, my - 16, 52, 6);
      txt(c, '마개', mx + 34, my + 6, '#c7d2e0', 16, 'left', 800);
      /* 받는 비커 */
      S.bk.forEach(function (B, i) { var dg = drag && drag.k === 'bk' && drag.i === i, x = dg ? drag.x : B.x, y = dg ? Math.min(BY, drag.y + 70) : BY; smallBeaker(c, x, y, B.a, B.b, S.kind, 110, 130); txt(c, '비커 ' + B.id, x, y + 26, '#c7d2e0', 16, 'center', 800); });
      if (!atSpot()) { c.setLineDash([6, 6]); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.strokeRect(SPOT.x - 58, BY - 134, 116, 134); c.setLineDash([]); txt(c, '받는 곳', SPOT.x, BY - 60, 'rgba(255,255,255,.5)', 16, 'center', 700); }
      /* 층 이름 (층이 생긴 뒤에만) */
      if (S.kind === 'oil' && S.s >= 1 && V > 3) { var la2 = level(S.a), tp = level(V); if (S.b > 3) tagBox(c, '식용유 (0.92 g/mL)', FX + 210, (tp + la2) / 2 + 6, '#ffd166', 16); if (S.a > 3) tagBox(c, '물 (1.00 g/mL)', FX + 210, Math.min(BOT, (la2 + BOT) / 2) + 6, '#9fd3ff', 16); }
      /* 돋보기: 층의 경계 입자 모형 */
      var LX = 890, LY = 230, LR = 128;
      lens(c, LX, LY, LR, function () {
        if (!S.kind || V < .5) { txt(c, '깔때기에 부으면', LX, LY - 6, 'rgba(255,255,255,.5)', 18, 'center', 700); txt(c, '보여요', LX, LY + 22, 'rgba(255,255,255,.5)', 18, 'center', 700); return; }
        if (S.kind === 'eth') { cloud(c, LX - LR, LY - LR, 2 * LR, 2 * LR, [[0, 22], [10, 16]], 1, t, 3, 11); return; }
        var u2 = S.s, yb = LY + 6;
        if (u2 > .5) { cloud(c, LX - LR, LY - LR, 2 * LR, yb - (LY - LR) - 2, [[7, 14]], 1, t, 5, 11); cloud(c, LX - LR, yb + 2, 2 * LR, LY + LR - yb, [[0, 18]], 1, t, 7, 11); c.strokeStyle = 'rgba(255,255,255,' + (u2 - .5) + ')'; c.setLineDash([5, 5]); c.lineWidth = 2; c.beginPath(); c.moveTo(LX - LR, yb); c.lineTo(LX + LR, yb); c.stroke(); c.setLineDash([]); }
        else { cloud(c, LX - LR, LY - LR, 2 * LR, 2 * LR, [[0, 26]], 1, t, 9, 11); for (var k = 0; k < 4; k++) { var bx = LX - 70 + hash(k * 5) * 140, by = LY - 60 + hash(k * 9) * 120 - u2 * 60; cloud(c, bx - 26, by - 22, 52, 44, [[7, 4]], 1, t, 11 + k, 10); } }
      });
      txt(c, '돋보기 · 경계 부분 (입자 모형)', LX, LY + LR + 30, '#c7d2e0', 16, 'center', 800);
      txt(c, S.kind === 'eth' ? '○ 물 · ▲ 에탄올' : '○ 물 · ■ 식용유', LX, LY + LR + 54, '#e8eef6', 16, 'center', 700);
      txt(c, '입자의 크기·모양·개수는 꾸며 그렸어요', LX, LY + LR + 76, 'rgba(255,255,255,.45)', 13, 'center', 600);
      if (S.msgT > 0) tagBox(c, S.msg, W / 2 - 60, 60, '#ffd60a', 19);
      else if (!S.kind) tagBox(c, S.stop ? '마개를 끌어 빼고, 병을 끌어 깔때기에 부어요' : '병을 끌어 깔때기 위에 놓아요', W / 2 - 60, 60, '#ffd60a', 18);
      else if (S.kind === 'oil' && S.s < 1 && V > 1 && S.u === 0) tagBox(c, '잠시 기다려요…', W / 2 - 60, 60, '#c7d2e0', 18);
      txt(c, '양·시간은 빨리 감기 · 밀도는 20 °C 대략값', 20, H - 18, 'rgba(255,255,255,.5)', 14, 'left', 600);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: (S.good ? 1 : 0) + (S.eth ? 1 : 0), good: S.good }; } };   /* n: 물만 따로 받기 · 물+에탄올 해 보기 */
  }

  /* =====================================================================
     2. 플라스틱 조각 분리 — 고체를 녹이지 않는 액체의 밀도 바꾸기
     ===================================================================== */
  var PL = [{ n: 'PP', f: '폴리프로필렌', lo: .90, hi: .92, sh: 0, col: '#ffd166' }, { n: 'PS', f: '폴리스타이렌', lo: 1.05, hi: 1.07, sh: 1, col: '#9fd3ff' }, { n: 'PET', f: '페트', lo: 1.38, hi: 1.40, sh: 2, col: '#ff9f80' }];
  function rhoSalt(D, Wt) { var w = D / (D + Wt); return 0.998 + 0.7 * w + 0.4 * w * w; }
  function rhoEth(E, Wt) { var x = E / (E + Wt); return 0.998 - 0.165 * x - 0.04 * x * x; }
  function chip(c, k, x, y, s, rot) {
    var P = PL[k]; c.save(); c.translate(x, y); c.rotate(rot || 0); c.fillStyle = P.col; c.strokeStyle = '#0b1220'; c.lineWidth = 1.6; c.beginPath();
    if (P.sh === 0) c.arc(0, 0, s, 0, TAU); else if (P.sh === 1) { c.moveTo(0, -s * 1.15); c.lineTo(s * 1.1, s * .8); c.lineTo(-s * 1.1, s * .8); c.closePath(); } else c.rect(-s * .9, -s * .9, s * 1.8, s * 1.8);
    c.fill(); c.stroke(); c.restore();
  }
  function createPlastic() {
    var W = 1120, H = 760, BY = 650, BX = 300, BW = 320, BH = 400, VMAX = 500;
    var BAG = { x: 650, y: 200 }, JAR = { x: 590, y: 560 }, ETH = { x: 790, y: 560 }, NET = { x: 690, y: 390 }, DISH = [{ x: 860 }, { x: 960 }, { x: 1060 }], DY = 700;
    var S, logs = [], drag = null;
    function reset() {
      S = { Wt: 200, D: 0, E: 0, pend: 0, undis: 0, pour: 0, act: false, settle: 0, clock: 0, stir: 0, msg: '', msgT: 0, added: false, n: 0, shown: false, chips: [], dish: [[], [], []] };
      for (var k = 0; k < 3; k++) for (var i = 0; i < 6; i++) { var h = hash(k * 31 + i * 7 + 3); S.chips.push({ k: k, d: PL[k].lo + (PL[k].hi - PL[k].lo) * h, st: 'bag', x: 0, y: 0, vx: (hash(k * 13 + i) - .5), rot: hash(i * 5 + k) * 6, dish: -1 }); }
      drag = null;
    }
    reset();
    function rho() { return S.D > 0 ? rhoSalt(S.D, S.Wt) : S.E > 0 ? rhoEth(S.E, S.Wt) : 0.998; }
    function vol() { return (S.Wt + S.D + S.E) / rho(); }
    function lvl() { return vol() / VMAX * (BH - 20); }
    function inB() { return S.chips.filter(function (q) { return q.st === 'in'; }); }
    function floats(q) { return q.d < rho(); }
    function down(x, y) {
      if (!S.added && Math.hypot(x - BAG.x, y - BAG.y) < 70) { drag = { k: 'bag', x: x, y: y }; return true; }
      if (Math.hypot(x - JAR.x, y - (JAR.y - 40)) < 64) { drag = { k: 'salt', x: x, y: y }; return true; }
      if (Math.hypot(x - ETH.x, y - (ETH.y - 60)) < 64) { drag = { k: 'eth', x: x, y: y }; return true; }
      if (Math.hypot(x - NET.x, y - NET.y) < 70) { drag = { k: 'net', x: x, y: y, carry: [] }; return true; }
      return false;
    }
    function overB(x, y) { return Math.abs(x - BX) < BW / 2 + 30 && y < BY - 30 && y > BY - BH - 150; }
    function move(x, y) {
      if (!drag) return; drag.x = x; drag.y = y;
      if (drag.k === 'net' && S.settle >= 0) { var surf = BY - lvl(); if (Math.abs(x - BX) < BW / 2 && Math.abs(y - surf) < 60) inB().forEach(function (q) { if (q.y < surf + 22 && floats(q) && drag.carry.indexOf(q) < 0) { drag.carry.push(q); q.st = 'net'; } }); }
    }
    function busy() { return S.pend > 0 || S.pour > 0 || S.undis > 0 && S.D < S.Wt * .36 - .01; }
    function up() {
      if (!drag) return; var d = drag; drag = null;
      if (d.k === 'net') {
        var di = -1; DISH.forEach(function (D, i) { if (Math.abs(d.x - D.x) < 50 && d.y > DY - 110) di = i; });
        if (!d.carry.length) { if (overB(d.x, d.y)) { S.msg = '물 위에 뜬 조각만 건질 수 있어요.'; S.msgT = 2.2; } return; }
        if (di < 0) { d.carry.forEach(function (q) { q.st = 'in'; q.y = BY - lvl(); }); S.msg = '건진 조각을 그릇에 담아요.'; S.msgT = 2.2; return; }
        d.carry.forEach(function (q) { q.st = 'dish'; q.dish = di; S.dish[di].push(q); });
        var cnt = [0, 0, 0]; d.carry.forEach(function (q) { cnt[q.k]++; });
        logs.push('그릇 ' + (di + 1) + '에 건짐: ' + cnt.map(function (v, k) { return v ? (['●', '▲', '■'][k] + ' ' + PL[k].n + ' ' + v + '개') : ''; }).filter(Boolean).join(', '));
        count(); return;
      }
      if (!overB(d.x, d.y)) return;
      if (d.k === 'bag') { S.added = true; S.chips.forEach(function (q, i) { q.st = 'in'; q.x = BX + (hash(i * 17) - .5) * (BW - 70); q.y = BY - lvl() - 30 - hash(i * 3) * 60; q.fall = 1; }); S.act = true; S.settle = 0; S.stir = 1; logs.push('플라스틱 조각 18개(PP·PS·PET 6개씩)를 물에 넣고 저었어요.'); return; }
      if (busy()) { S.msg = '저어서 섞는 동안 기다려요.'; S.msgT = 2; return; }
      if (d.k === 'salt') { if (S.E > 0) { S.msg = '에탄올을 섞은 액체예요. [처음으로]를 눌러 물부터 다시 해요.'; S.msgT = 3; return; } S.pend = 10; }
      else { if (S.D > 0) { S.msg = '소금물이에요. [처음으로]를 눌러 물부터 다시 해요.'; S.msgT = 3; return; } if (vol() + 52 > VMAX) { S.msg = '비커가 가득 찼어요.'; S.msgT = 2.4; return; } S.pour = 40; }
      S.act = true; S.settle = 0; S.stir = 1;
    }
    function count() {
      var n = 0; for (var k = 0; k < 3; k++) { for (var i = 0; i < 3; i++) { var L = S.dish[i]; if (L.length === 6 && L.every(function (q) { return q.k === k; })) n++; } }
      var rest = inB(); if (S.added && n >= 1 && rest.length === 6 && rest.every(function (q) { return q.k === rest[0].k; })) n++;
      if (n > S.n) { S.n = n; if (n >= 3) logs.push('세 가지 플라스틱을 <b>모두 따로</b> 나누었어요!'); }
    }
    function step(dt) {
      S.clock += dt; if (S.msgT > 0) S.msgT -= dt;
      var b = false;
      if (S.pour > 0) { var p = Math.min(S.pour, 50 * dt); S.pour -= p; S.E += p; b = true; }
      if (S.pend > 0) { var a = Math.min(S.pend, 8 * dt); S.pend -= a; S.undis += a; b = true; }
      var cap = S.Wt * .36; if (S.undis > 0 && S.D < cap) { var m = Math.min(S.undis, cap - S.D, 6 * dt); S.D += m; S.undis -= m; if (m > 1e-4) b = true; }
      if (S.undis < 1e-3) S.undis = 0;
      S.stir = b ? 1 : Math.max(0, S.stir - dt * 1.6);
      var surf = BY - lvl(), floor = BY - 14;
      S.chips.forEach(function (q, i) {
        if (q.st !== 'in') return;
        var tg; if (S.stir > .3) tg = surf + 40 + (hash(i * 9) * (BY - surf - 70)) + Math.sin(S.clock * 2 + i) * 20;
        else tg = floats(q) ? surf + 4 + (i % 3) * 3 : floor - Math.floor(hash(i * 5) * 3) * 12;
        q.y += cl(tg - q.y, -140 * dt, 140 * dt); q.x = cl(q.x + q.vx * 30 * dt * S.stir, BX - BW / 2 + 24, BX + BW / 2 - 24); if (Math.abs(q.x - (BX - BW / 2 + 24)) < 1 || Math.abs(q.x - (BX + BW / 2 - 24)) < 1) q.vx = -q.vx;
      });
      if (S.act && !b && S.stir < .05) { S.settle += dt; if (S.settle > .45) { S.act = false; record(); } }
    }
    function record() {
      S.shown = true; var r = rho(), up_ = [0, 0, 0], dn = [0, 0, 0]; inB().forEach(function (q) { (floats(q) ? up_ : dn)[q.k]++; });
      var liq = '물 ' + Math.round(S.Wt) + ' g' + (S.D > 0 ? ' + 소금 ' + Math.round(S.D) + ' g' : '') + (S.E > 0 ? ' + 에탄올 ' + Math.round(S.E) + ' g' : '');
      var f = function (A) { var s = A.map(function (v, k) { return v ? ['●', '▲', '■'][k] + ' ' + PL[k].n + ' ' + v : ''; }).filter(Boolean).join(', '); return s || '없음'; };
      logs.push(liq + ' → 밀도 <b>' + r.toFixed(2) + ' g/mL</b><br>뜬 조각: ' + f(up_) + ' · 가라앉은 조각: ' + f(dn));
      for (var k = 0; k < 3; k++) if (up_[k] && dn[k]) logs.push(PL[k].n + '는 일부만 떴어요. 액체의 밀도가 ' + PL[k].n + ' 조각의 밀도와 거의 같아요.');
      if (S.undis > .5) { S.msg = '소금이 더 녹지 않아요.'; S.msgT = 2.5; }
      count();
    }
    function draw(c) {
      var t = S.clock; bench(c, W, H, BY);
      var L = lvl(), surf = BY - L, r = rho();
      c.fillStyle = S.D > 0 ? 'rgba(130,185,240,' + (.3 + S.D / S.Wt * .6) + ')' : S.E > 0 ? 'rgba(160,210,235,.34)' : 'rgba(120,180,240,.3)'; c.fillRect(BX - BW / 2 + 2, surf, BW - 4, L - 2);
      if (S.undis > .3) { c.fillStyle = 'rgba(250,250,250,.85)'; c.beginPath(); c.ellipse(BX + 70, BY - 8, 14 + S.undis * .9, 6 + S.undis * .2, 0, 0, TAU); c.fill(); }
      if (S.pend > 0) for (var k = 0; k < 14; k++) { var u = (t * 1.2 + hash(k)) % 1; c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(BX - 40 + hash(k * 3) * 80, surf + u * (L - 10), 4, 4); }
      if (S.pour > 0) { c.fillStyle = 'rgba(190,230,245,.7)'; c.fillRect(BX + 40, BY - BH - 40, 8, BH + 40 - L); }
      S.chips.forEach(function (q) { if (q.st === 'in') chip(c, q.k, q.x, q.y, 11, q.rot + (S.stir > .3 ? t : 0)); });
      c.fillStyle = 'rgba(220,240,255,.6)'; c.fillRect(BX - BW / 2 + 2, surf, BW - 4, 2);
      beakerGlass(c, BX, BY, BW, BH);
      for (var v = 100; v <= 500; v += 100) { var yy = BY - v / VMAX * (BH - 20); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(BX + BW / 2 - 6, yy); c.lineTo(BX + BW / 2 - 26, yy); c.stroke(); txt(c, String(v), BX + BW / 2 - 30, yy + 6, 'rgba(255,255,255,.55)', 14, 'right', 600); }
      if (S.stir > .05) { var sx = BX - 80 + Math.sin(t * 6) * 40; c.strokeStyle = 'rgba(235,245,255,.9)'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(sx, BY - 20); c.lineTo(sx - 30, BY - BH - 30); c.stroke(); }
      /* 조각 봉지 */
      if (!S.added || (drag && drag.k === 'bag')) { var gx = drag && drag.k === 'bag' ? drag.x : BAG.x, gy = drag && drag.k === 'bag' ? drag.y : BAG.y;
        c.fillStyle = 'rgba(230,236,245,.25)'; c.beginPath(); c.moveTo(gx - 60, gy - 60); c.lineTo(gx + 60, gy - 60); c.lineTo(gx + 70, gy + 60); c.lineTo(gx - 70, gy + 60); c.closePath(); c.fill(); c.strokeStyle = 'rgba(230,236,245,.8)'; c.lineWidth = 2.5; c.stroke();
        for (var m = 0; m < 12; m++) chip(c, m % 3, gx - 44 + hash(m * 3) * 88, gy - 30 + hash(m * 7) * 76, 9, m);
        if (!drag) fit(c, '플라스틱 조각 (섞임)', gx, gy + 86, 190, '#e8eef6', 16, 'center', 800); }
      /* 소금 통·숟가락 */
      var jx = JAR.x, jy = JAR.y; c.fillStyle = 'rgba(240,240,240,.92)'; rr(c, jx - 46, jy - 76, 92, 76, 14); c.fill(); c.fillStyle = '#3a6fb0'; rr(c, jx - 50, jy - 92, 100, 20, 8); c.fill(); txt(c, '소금', jx, jy - 28, '#223', 22, 'center', 900);
      var spx = drag && drag.k === 'salt' ? drag.x : jx + 10, spy = drag && drag.k === 'salt' ? drag.y : jy - 116;
      c.strokeStyle = '#c0c6cf'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(spx + 10, spy - 6); c.lineTo(spx + 66, spy - 34); c.stroke(); c.fillStyle = '#d9dee6'; c.beginPath(); c.ellipse(spx, spy, 22, 12, -.4, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(spx, spy - 4, 15, 7, -.4, 0, TAU); c.fill();
      txt(c, '한 숟가락 10 g', jx, jy + 26, '#c7d2e0', 15, 'center', 700);
      /* 에탄올 병 */
      var ex = drag && drag.k === 'eth' ? drag.x : ETH.x, ey = drag && drag.k === 'eth' ? drag.y + 60 : ETH.y;
      c.save(); c.translate(ex, ey); if (drag && drag.k === 'eth') c.rotate(-.6); c.fillStyle = 'rgba(190,230,245,.4)'; c.fillRect(-30, -86, 60, 82); c.strokeStyle = 'rgba(225,240,255,.85)'; c.lineWidth = 3; rr(c, -34, -110, 68, 110, 10); c.stroke(); c.fillStyle = '#ddd'; c.fillRect(-12, -126, 24, 18); txt(c, '에탄올', 0, -42, '#e8fff4', 18, 'center', 900); c.restore();
      txt(c, '한 번 40 g', ETH.x, ETH.y + 26, '#c7d2e0', 15, 'center', 700);
      /* 뜰채 */
      var nx = drag && drag.k === 'net' ? drag.x : NET.x, ny = drag && drag.k === 'net' ? drag.y : NET.y;
      c.strokeStyle = '#c9a86a'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(nx + 30, ny - 14); c.lineTo(nx + 100, ny - 74); c.stroke();
      c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.ellipse(nx, ny, 42, 16, 0, 0, TAU); c.fill(); c.strokeStyle = '#d9dee6'; c.lineWidth = 3; c.stroke();
      for (var g = -30; g <= 30; g += 10) { c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 1; c.beginPath(); c.moveTo(nx + g, ny - 12); c.lineTo(nx + g, ny + 12); c.stroke(); }
      if (drag && drag.k === 'net') drag.carry.forEach(function (q, i) { chip(c, q.k, nx - 26 + (i % 6) * 10, ny - 4 - Math.floor(i / 6) * 10, 8, q.rot); });
      if (!drag || drag.k !== 'net') txt(c, '뜰채', NET.x, NET.y + 44, '#c7d2e0', 16, 'center', 800);
      /* 그릇 */
      DISH.forEach(function (D, i) { c.fillStyle = 'rgba(255,255,255,.1)'; c.beginPath(); c.ellipse(D.x, DY - 6, 46, 14, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(225,240,255,.7)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(D.x - 46, DY - 6); c.quadraticCurveTo(D.x, DY + 26, D.x + 46, DY - 6); c.stroke();
        S.dish[i].forEach(function (q, j) { chip(c, q.k, D.x - 30 + (j % 6) * 12, DY - 12 - Math.floor(j / 6) * 12, 7, q.rot); });
        txt(c, '그릇 ' + (i + 1), D.x, DY + 40, '#c7d2e0', 15, 'center', 800); });
      /* 자료 · 밀도 */
      var R = { x: 790, y: 30, w: 310, h: 236 }; c.fillStyle = 'rgba(255,255,255,.06)'; rr(c, R.x, R.y, R.w, R.h, 14); c.fill();
      txt(c, '조각의 밀도 (g/cm³)', R.x + 14, R.y + 28, '#c7d2e0', 16, 'left', 800);
      PL.forEach(function (P, k) { chip(c, k, R.x + 26, R.y + 56 + k * 30, 9, 0); txt(c, P.n + ' ' + P.f, R.x + 44, R.y + 62 + k * 30, '#fff', 16, 'left', 700); txt(c, P.lo.toFixed(2) + '~' + P.hi.toFixed(2), R.x + R.w - 12, R.y + 62 + k * 30, P.col, 16, 'right', 800); });
      txt(c, '비커 속 액체', R.x + 14, R.y + 164, '#c7d2e0', 16, 'left', 800);
      fit(c, '물 ' + Math.round(S.Wt) + ' g' + (S.D > 0 ? ' + 소금 ' + Math.round(S.D) + ' g' : '') + (S.E > 0 ? ' + 에탄올 ' + Math.round(S.E) + ' g' : ''), R.x + 14, R.y + 190, R.w - 24, '#fff', 17, 'left', 800);
      var ok = S.shown || (!S.D && !S.E); txt(c, '밀도', R.x + 14, R.y + 222, '#c7d2e0', 16, 'left', 800); txt(c, ok && !S.act ? r.toFixed(2) + ' g/mL' : '?', R.x + 70, R.y + 224, '#ffd166', 22, 'left', 900);
      if (S.msgT > 0) tagBox(c, S.msg, BX + 60, 40, '#ffd60a', 18);
      else if (!S.added) tagBox(c, '조각 봉지를 끌어 비커에 넣어요', BX + 60, 40, '#ffd60a', 18);
      txt(c, '조각 크기는 과장 · 밀도는 20 °C 대략값 · 조각마다 밀도가 조금씩 달라요', 20, H - 16, 'rgba(255,255,255,.5)', 14, 'left', 600);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: S.n }; } };   /* n: 한 가지로만 모인 플라스틱 종류 수 (그릇에 6개 + 비커에 남은 한 종류) */
  }

  /* =====================================================================
     3. 용해도 차를 이용한 분리 (지도서 해 보기) — 녹이고, 식히고, 거르기
     ===================================================================== */
  var KNO3 = [13.3, 20.9, 31.6, 45.8, 63.9, 85.5, 109, 138, 169, 202, 246];   /* 2차시 PR2 SOLT 와 같은 값 */
  var CUSO4 = [14.3, 17.2, 20.7, 24.4, 28.5, 33.3, 40.0, 47.0, 55.0, 64.0, 75.4];   /* 황산 구리(Ⅱ), 대략값 */
  function solv(a, T) { T = cl(T, 0, 100); var i = Math.min(9, Math.floor(T / 10)), f = (T - i * 10) / 10; return a[i] + (a[i + 1] - a[i]) * f; }
  function createRecry() {
    var W = 1120, H = 760, BY = 690, BW = 120, BH = 150;
    var SP = [{ x: 110, T: 20, n: '실온' }, { x: 290, T: 80, n: '물중탕' }, { x: 470, T: 3, n: '얼음물' }], FIL = { x: 650, y: 470 }, DISHP = { x: 110, y: 400 };
    var G = { x: 840, y: 60, w: 250, h: 230 };
    var S, logs = [], drag = null;
    function reset() { S = { at: 0, T: 20, added: false, Ks: 0, Kd: 0, Cs: 0, Cd: 0, cryst: false, said: false, done: false, fil: null, clock: 0, msg: '', msgT: 0, pts: [], ptT: 0, n: 0 }; drag = null; }
    reset();
    function bx() { return SP[S.at].x; }
    function down(x, y) {
      if (!S.added && Math.hypot(x - DISHP.x, y - DISHP.y) < 60) { drag = { k: 'dish', x: x, y: y }; return true; }
      if (!S.done && Math.abs(x - bx()) < 70 && y > BY - BH - 40 && y < BY + 10) { drag = { k: 'bk', x: x, y: y }; return true; }
      return false;
    }
    function move(x, y) { if (drag) { drag.x = x; drag.y = y; } }
    function up() {
      if (!drag) return; var d = drag; drag = null;
      if (d.k === 'dish') { if (Math.abs(d.x - bx()) < 80 && d.y < BY - 20 && d.y > BY - BH - 160) { S.added = true; S.Ks = 15; S.Cs = 1; logs.push('질산 칼륨 15 g + 황산 구리(Ⅱ) 1 g 혼합물을 물 50 g에 넣었어요 (' + SP[S.at].n + ').'); } return; }
      if (Math.abs(d.x - FIL.x) < 90 && d.y < BY - 60) { filter(); return; }
      var best = -1, bd = 1e9; SP.forEach(function (p, i) { var dd = Math.abs(d.x - p.x); if (dd < bd) { bd = dd; best = i; } });
      if (bd < 90 && best !== S.at) { S.at = best; logs.push('비커를 <b>' + SP[best].n + '</b>(약 ' + SP[best].T + ' °C)에 놓았어요.'); }
    }
    function filter() {
      if (!S.added) { S.msg = '먼저 혼합물을 물에 넣어요.'; S.msgT = 2.4; return; }
      S.done = true; S.fil = { K: S.Ks, C: S.Cs, T: S.T, u: 0 };
      var parts = [];
      if (S.Ks > .1) parts.push('거름종이 위에 <b>흰색 결정 약 ' + f1(S.Ks) + ' g</b> (질산 칼륨)'); else parts.push('거름종이 위에 남은 고체가 <b>없어요</b> (모두 녹아 있음)');
      if (S.Cs > .05) parts.push('파란 알갱이도 남았어요 (황산 구리(Ⅱ)가 다 녹기 전)');
      parts.push('거른 용액은 <b>파란색</b>');
      logs.push('약 ' + Math.round(S.T) + ' °C에서 걸렀어요 → ' + parts.join(' · '));
      if (S.Ks > 3 && S.Cs < .05) { S.n = 1; logs.push('질산 칼륨만 결정으로 나와 걸러졌고, 황산 구리(Ⅱ)는 용액에 녹아 있어요.'); }
      else if (S.Ks <= .1) logs.push('[처음으로]를 눌러 다시 해요. 결정이 생긴 뒤에 걸러야 해요.');
    }
    function step(dt) {
      S.clock += dt; if (S.msgT > 0) S.msgT -= dt;
      if (S.fil) { S.fil.u = Math.min(1, S.fil.u + dt / 1.6); return; }
      S.T += (SP[S.at].T - S.T) * Math.min(1, dt / 2.6);
      if (!S.added) return;
      var capK = solv(KNO3, S.T) * .5, rate = .3 + S.T / 28;
      if (S.Kd < capK && S.Ks > 0) { var m = Math.min(S.Ks, capK - S.Kd, rate * dt); S.Kd += m; S.Ks -= m; }
      else if (S.Kd > capK) { var e = Math.min(S.Kd - capK, (S.Kd - capK) * 2.2 * dt + .02 * dt); S.Kd -= e; S.Ks += e; if (S.Ks > .05 && !S.cryst) { S.cryst = true; logs.push('약 <b>' + Math.round(S.T) + ' °C</b>에서 흰색 결정이 생기기 시작했어요.'); } }
      if (S.Ks < 1e-4) S.Ks = 0;
      if (S.Cs > 0) { var mc = Math.min(S.Cs, .25 * dt * (1 + S.T / 40)); S.Cs -= mc; S.Cd += mc; if (S.Cs < 1e-4) { S.Cs = 0; S.Cd = 1; } }
      if (!S.said && S.Ks === 0 && S.Cs === 0) { S.said = true; logs.push('혼합물이 <b>모두 녹았어요</b> (약 ' + Math.round(S.T) + ' °C). 파란 용액이에요.'); }
      S.ptT += dt; if (S.ptT > .4) { S.ptT = 0; S.pts.push([S.T, S.Kd * 2]); if (S.pts.length > 400) S.pts.shift(); }
    }
    function crystals(c, x, y, w, g, seed) { var n = Math.round(6 + g * 7); for (var i = 0; i < n; i++) { var px = x - w / 2 + 8 + hash(i * 3 + seed) * (w - 16), py = y - 4 - hash(i * 7 + seed) * Math.min(26, 4 + g * 2.6), a = hash(i * 11) * 3; c.save(); c.translate(px, py); c.rotate(a); c.fillStyle = 'rgba(246,248,252,.95)'; c.fillRect(-7, -1.6, 14, 3.2); c.restore(); } }
    function draw(c) {
      var t = S.clock; bench(c, W, H, BY);
      /* 놓는 곳들 */
      hotplate(c, SP[1].x, BY, 170, 1);
      [1, 2].forEach(function (i) { var x = SP[i].x, top = BY - 112; c.fillStyle = i === 1 ? 'rgba(140,190,240,.3)' : 'rgba(170,215,255,.32)'; c.fillRect(x - 78, top, 156, 106); c.strokeStyle = 'rgba(225,240,255,.7)'; c.lineWidth = 3; c.strokeRect(x - 80, top - 2, 160, 110);
        if (i === 2) for (var k = 0; k < 6; k++) { c.fillStyle = 'rgba(235,248,255,.85)'; rr(c, x - 70 + k * 24, top + 4 + (k % 2) * 8, 18, 16, 4); c.fill(); }
        if (i === 1) steam(c, x, top - 6, t, 3, 40); });
      SP.forEach(function (p) { txt(c, p.n + ' (약 ' + p.T + ' °C)', p.x, BY + 30, '#c7d2e0', 15, 'center', 800); });
      /* 거름 장치 */
      var fx = FIL.x, fy = FIL.y; c.fillStyle = '#4a4f58'; c.fillRect(fx + 80, 230, 10, BY - 232); c.fillRect(fx + 20, fy - 6, 70, 8); c.fillRect(fx + 50, BY - 10, 80, 10);
      c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(fx - 70, fy - 90); c.lineTo(fx - 6, fy); c.lineTo(fx - 6, fy + 70); c.moveTo(fx + 70, fy - 90); c.lineTo(fx + 6, fy); c.lineTo(fx + 6, fy + 70); c.stroke();
      c.fillStyle = 'rgba(250,250,245,.85)'; c.beginPath(); c.moveTo(fx - 60, fy - 84); c.lineTo(fx + 60, fy - 84); c.lineTo(fx, fy - 6); c.closePath(); c.fill();
      /* 받는 삼각 플라스크 */
      var ky = BY, kw = 120; c.beginPath(); c.moveTo(fx - 16, ky - 150); c.lineTo(fx - 16, ky - 110); c.lineTo(fx - kw / 2, ky); c.lineTo(fx + kw / 2, ky); c.lineTo(fx + 16, ky - 110); c.lineTo(fx + 16, ky - 150);
      if (S.fil && S.fil.u > .2) { c.save(); c.clip(); c.fillStyle = 'rgba(70,140,255,.55)'; var lv = 50 * Math.min(1, (S.fil.u - .2) / .8); c.fillRect(fx - kw / 2, ky - lv, kw, lv); c.restore(); }
      c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(fx - 16, ky - 150); c.lineTo(fx - 16, ky - 110); c.lineTo(fx - kw / 2, ky); c.lineTo(fx + kw / 2, ky); c.lineTo(fx + 16, ky - 110); c.lineTo(fx + 16, ky - 150); c.stroke();
      txt(c, '거름 장치', fx, 214, '#c7d2e0', 16, 'center', 800);
      if (S.fil) { var u = S.fil.u; if (u < .8) { c.fillStyle = 'rgba(70,140,255,.6)'; c.fillRect(fx - 3, fy, 6, 100 * u); }
        c.save(); c.beginPath(); c.moveTo(fx - 60, fy - 84); c.lineTo(fx + 60, fy - 84); c.lineTo(fx, fy - 6); c.closePath(); c.clip(); if (u < .6) { c.fillStyle = 'rgba(70,140,255,.45)'; c.fillRect(fx - 60, fy - 84 + 70 * u, 120, 90); }
        crystals(c, fx, fy - 10, 60, S.fil.K * u, 5); if (S.fil.C > .05) for (var q = 0; q < 5; q++) { c.fillStyle = '#3d8bff'; c.fillRect(fx - 12 + hash(q) * 24, fy - 24 - hash(q * 3) * 10, 5, 5); } c.restore();
        if (u >= 1) { tagBox(c, S.fil.K > .1 ? '흰색 결정' : '남은 고체 없음', fx, fy - 108, '#f5f5f5', 17); tagBox(c, '파란 용액', fx, BY - 64, '#9fd3ff', 17); } }
      /* 혼합물 접시 */
      if (!S.added) { var dx = drag && drag.k === 'dish' ? drag.x : DISHP.x, dy = drag && drag.k === 'dish' ? drag.y : DISHP.y;
        c.fillStyle = 'rgba(255,255,255,.14)'; c.beginPath(); c.ellipse(dx, dy, 52, 16, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(225,240,255,.7)'; c.lineWidth = 2; c.stroke();
        for (var k2 = 0; k2 < 26; k2++) { c.fillStyle = k2 % 9 === 0 ? '#3d8bff' : '#f2f5f8'; c.fillRect(dx - 34 + hash(k2 * 3) * 68, dy - 12 - hash(k2 * 7) * 12 * (1 - Math.abs(hash(k2 * 3) - .5) * 1.6), 5, 4); }
        if (!drag) { fit(c, '질산 칼륨 15 g', dx, dy + 40, 170, '#e8eef6', 15, 'center', 800); fit(c, '+ 황산 구리(Ⅱ) 1 g', dx, dy + 62, 170, '#9fd3ff', 15, 'center', 800); } }
      /* 비커 */
      if (!S.done) {
        var dg = drag && drag.k === 'bk', x = dg ? drag.x : bx(), y = dg ? Math.min(BY, drag.y + 80) : BY - (S.at ? 8 : 0), lvl2 = 74;
        var blue = S.added ? Math.min(1, S.Cd) : 0; c.fillStyle = 'rgba(' + Math.round(120 - 60 * blue) + ',' + Math.round(180 - 40 * blue) + ',' + Math.round(240 + 15 * blue) + ',' + (.3 + .25 * blue) + ')'; c.fillRect(x - BW / 2 + 2, y - lvl2, BW - 4, lvl2 - 2);
        if (S.Ks > .01) { if (S.cryst) crystals(c, x, y - 3, BW - 10, S.Ks, 9); else { var n2 = Math.round(10 + S.Ks * 3); for (var j = 0; j < n2; j++) { c.fillStyle = '#f2f5f8'; c.fillRect(x - 40 + hash(j * 3) * 80, y - 6 - hash(j * 5) * Math.min(14, S.Ks), 4, 3); } } }
        if (S.Cs > .01) for (var j2 = 0; j2 < Math.round(S.Cs * 8); j2++) { c.fillStyle = '#3d8bff'; c.fillRect(x - 30 + hash(j2 * 9) * 60, y - 6 - hash(j2 * 4) * 6, 5, 4); }
        if (S.added && (S.Ks > 0 && !S.cryst || S.Cs > 0)) { var sx = x + 22 + Math.sin(t * 6) * 18; c.strokeStyle = 'rgba(235,245,255,.9)'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(sx, y - 12); c.lineTo(sx + 18, y - BH - 20); c.stroke(); }
        beakerGlass(c, x, y, BW, BH); txt(c, '물 50 g', x, y - BH - 14, '#9fd3ff', 15, 'center', 800);
        /* 온도계 */
        var tx = x - 40, tL = 120; c.fillStyle = 'rgba(240,245,255,.9)'; rr(c, tx - 4, y - 14 - tL, 8, tL, 4); c.fill(); c.fillStyle = '#e53935'; c.beginPath(); c.arc(tx, y - 14, 7, 0, TAU); c.fill(); c.fillRect(tx - 2, y - 14 - tL * (.08 + .85 * S.T / 90), 4, tL * (.08 + .85 * S.T / 90));
        tagBox(c, Math.round(S.T) + ' °C', x, y - BH - 44, '#ffb06b', 17);
      }
      /* 용해도 곡선 (물 100 g 기준) */
      axes(c, G, 80, 0, 60, 20, 20, '온도(°C)', '용해도(g/물 100 g)');
      [[KNO3, '#ffd60a', []], [CUSO4, '#5aa0ff', [10, 7]]].forEach(function (q) { c.save(); c.beginPath(); c.rect(G.x, G.y - 4, G.w, G.h + 4); c.clip(); c.strokeStyle = q[1]; c.lineWidth = 3; c.setLineDash(q[2]); c.beginPath(); for (var T = 0; T <= 80; T += 1) { var px = G.x + T / 80 * G.w, py = G.y + G.h - solv(q[0], T) / 60 * G.h; T ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); c.setLineDash([]); c.restore(); });
      txt(c, '● 질산 칼륨', G.x + 128, G.y + 22, '#ffd60a', 15, 'left', 800); txt(c, '■ 황산 구리(Ⅱ)', G.x + 120, G.y + 178, '#7cb6ff', 15, 'left', 800);
      if (S.added) { var gx = G.x + cl(S.T, 0, 80) / 80 * G.w, gk = G.y + G.h - cl(S.Kd * 2, 0, 60) / 60 * G.h, gc = G.y + G.h - S.Cd * 2 / 60 * G.h;
        c.strokeStyle = 'rgba(255,255,255,.4)'; c.setLineDash([4, 5]); c.lineWidth = 1.5; c.beginPath(); c.moveTo(gx, G.y); c.lineTo(gx, G.y + G.h); c.stroke(); c.setLineDash([]);
        mark(c, 0, gx, gk, 8, '#ffd60a', false); mark(c, 2, gx, gc, 7, '#5aa0ff', false);
        txt(c, '녹아 있는 양', G.x + G.w, G.y - 12, 'rgba(255,255,255,.6)', 14, 'right', 700); }
      /* 돋보기 입자 모형 */
      var LX = 965, LY = 520, LR = 118;
      lens(c, LX, LY, LR, function () {
        cloud(c, LX - LR, LY - LR, 2 * LR, 2 * LR - 40, [[0, 16]], 1, t, 3, 10);
        if (!S.added) return;
        var nd = Math.round(cl(S.Kd / 15, 0, 1) * 15), nc = 15 - nd, cd = S.Cd > .5 ? 2 : S.Cd > .05 ? 1 : 0;
        cloud(c, LX - LR + 10, LY - LR + 10, 2 * LR - 20, 2 * LR - 60, [[13, nd], [12, cd]], 1, t, 5, 10);
        cloud(c, LX - 70, LY + LR - 48, 140, 34, [[13, nc], [12, 2 - cd]], 0, t, 7, 9);
      });
      txt(c, '돋보기 (입자 모형)', LX, LY + LR + 28, '#c7d2e0', 15, 'center', 800); fit(c, '○ 물 · ◆ 질산 칼륨 · ■ 황산 구리(Ⅱ)', LX, LY + LR + 50, 300, '#e8eef6', 14, 'center', 700);
      if (S.msgT > 0) tagBox(c, S.msg, 420, 60, '#ffd60a', 18);
      else if (!S.added) tagBox(c, '혼합물 접시를 끌어 비커에 넣어요', 420, 60, '#ffd60a', 18);
      else if (!S.done) tagBox(c, '비커를 끌어 옮겨 보고, 거름 장치에 놓아 걸러요', 420, 60, '#ffd60a', 17);
      txt(c, '시간은 빨리 감기 · 용해도·온도는 대략값 · 입자 수는 꾸며 그림', 20, H - 16, 'rgba(255,255,255,.5)', 14, 'left', 600);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: S.n }; } };   /* n: 질산 칼륨 결정만 걸러 낸 수 */
  }

  window.PR6 = { createFunnel: createFunnel, createPlastic: createPlastic, createRecry: createRecry, PL: PL, KNO3: KNO3, CUSO4: CUSO4, solv: solv, rhoSalt: rhoSalt, rhoEth: rhoEth,
    chip: chip, oilDrop: oilDrop, lens: lens, smallBeaker: smallBeaker, bench: bench, beakerGlass: beakerGlass, bubble: bubble, steam: steam, hotplate: hotplate, pk: pk, cloud: cloud, axes: axes, mark: mark, fit: fit, tagBox: tagBox };
})();
