/* 물질의 특성 5차시 「순물질과 혼합물」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   PR5.createSort : 지도서 탐구 「순물질과 혼합물 분류하기」 — 물질 카드 8장(헬륨·포도당·에탄올·구리·공기·우유·스테인리스강·바닷물)을
                    눌러 특성 자료를 조사하고, 끌어서 「순물질」·「혼합물」 상자에 넣은 뒤 [확인하기]. 틀린 카드는 제자리로 돌아가고
                    힌트가 기록되며, 맞은 카드에만 입자 모형(한 종류 / 여러 종류)이 나옴.
   PR5.createLens : 균일 혼합물·불균일 혼합물 — 돋보기를 끌어 소금물·흙탕물·공기·화강암의 여러 곳(위·가운데·아래 / 왼·가운데·오른)을
                    크게 보면, 그곳의 입자(알갱이) 모형과 섞인 비율이 나옴. 곳마다 비율이 같은지 비교함.
   PR5.createEgg  : 지도서 그림 1-10 — 물 300 g 비커의 달걀. 소금 숟가락(10 g)을 끌어 넣거나 물(100 g)을 부으면 소금물의 밀도가 변하고
                    달걀이 가라앉거나 떠오름. 「물 100 g에 녹인 소금–밀도」 그래프에 점이 찍힘.
   PR5.createSalt : 지도서 그림 1-11 — 물 100 g, 물 100 g + 소금 10 g, 물 100 g + 소금 20 g 비커를 가열 장치에 끌어 놓으면
                    온도 센서 그래프(전체 + 끓는 동안 크게 보기)가 그려짐. 물은 끓는 동안 100 °C 그대로, 소금물은 100 °C보다 높은 온도에서
                    끓기 시작하고 끓는 동안 물이 기화해 진해지면서 온도가 계속 오름.
   과학 약속
   - 순물질은 특정한 조건(온도·압력)에서 밀도·녹는점·끓는점이 일정한 값, 혼합물은 섞인 순물질의 비율에 따라 달라짐(범위로 나타남).
     자료 값은 지도서 탐구 값(1기압, 밀도는 20 °C·우유 15 °C). 헬륨 밀도·우유 끓는 온도는 쓰지 않음(지도서 값이 실제와 다르게 읽힘).
   - 소금물 밀도(20 °C) = 0.998 + 0.7w + 0.4w² (w = 소금 질량 ÷ 소금물 질량, 실제 자료에 맞춘 대략값). 소금은 물 100 g에 36 g까지 녹음.
     달걀 밀도 1.08 g/mL(예시). 소금물이 달걀보다 밀도가 작으면 바닥에 가라앉고, 크면 떠서 물 위로 나온 부분이 밀도에 따라 커짐
     (밀도가 같지 않은 한 중간에 떠 있게 그리지 않음).
   - 소금물이 끓기 시작하는 온도 = 100 + 0.16s + 0.0015s² (s = 물 100 g에 녹아 있는 소금 g, 1기압, 대략값). 끓는 동안 받은 열로
     물만 기화해(소금은 남음) s 가 커지므로 온도가 계속 오름. 물은 끓는 동안 100 °C 그대로. 시간은 빨리 감기(화면에 밝힘).
   - 균일 혼합물(소금물·공기)은 어느 곳을 봐도 섞인 비율이 같고, 불균일 혼합물(흙탕물·화강암)은 곳마다 다름.
     흙 알갱이·광물 알갱이는 물 입자보다 훨씬 큼(크기는 과장, 화면에 밝힘). 입자 모형의 색·모양은 실제 모습이 아님.
   - 결과(자료·판정·입자 모형·밀도·그래프)는 조작한 뒤에만 나온다. 색만으로 구분하지 않고 모양(○ ◆ ▲ ■)과 이름을 함께 쓴다.
   - 이 차시에서 다루지 않음: 혼합물 분리 방법(6·7차시), 원소·화합물·원자·분자·이온, 질량 백분율 농도 계산, 끓는점 오름 이름·식.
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

  /* ---------- 그림 도구 (4차시와 같은 화풍) ---------- */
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
    { s: 3, col: '#a9e3ff' }    /* 11 포도당 ■ */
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
    txt(c, yl, G.x - 54, G.y - 14, '#e8eef6', 17, 'left', 800); txt(c, xl, G.x + G.w, G.y + G.h + 44, '#e8eef6', 17, 'right', 800);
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

  /* =====================================================================
     1. 순물질과 혼합물 분류하기 (지도서 탐구) — 카드 조사 · 상자에 넣기 · 확인
     ===================================================================== */
  var CARDS = [
    { n: '헬륨', ph: '기체', d: ['끓는점 −268.9 °C'], full: '끓는점 −268.9 °C (1기압)', pure: 1, k: [[9, 14]], mode: 2, hint: '헬륨은 끓는점이 하나의 값으로 정해져 있어요.' },
    { n: '포도당', ph: '고체', d: ['밀도 1.56 g/cm³', '용해도 90.9'], full: '밀도 1.56 g/cm³ (20 °C) · 물에 대한 용해도 90.9 (20 °C)', pure: 1, k: [[11, 18]], mode: 0, hint: '포도당의 밀도와 용해도는 각각 하나의 값이에요.' },
    { n: '에탄올', ph: '액체', d: ['밀도 0.79 g/mL', '끓는점 약 78 °C'], full: '밀도 0.79 g/mL (20 °C) · 끓는점 약 78 °C (1기압)', pure: 1, k: [[10, 16]], mode: 1, hint: '에탄올의 밀도와 끓는점은 각각 하나의 값이에요.' },
    { n: '구리', ph: '고체', d: ['밀도 8.96 g/cm³', '녹는점 1085 °C'], full: '밀도 8.96 g/cm³ (20 °C) · 녹는점 1085 °C (1기압)', pure: 1, k: [[6, 18]], mode: 0, hint: '구리의 밀도와 녹는점은 각각 하나의 값이에요.' },
    { n: '공기', ph: '기체', d: ['밀도 약 0.00120 g/mL', '끓는점 한 값이 아님'], full: '밀도 약 0.00120 g/mL (20 °C, 1기압) · 끓는점을 한 값으로 정할 수 없어요', pure: 0, k: [[2, 11], [3, 3]], mode: 2, hint: '공기는 끓는점을 한 값으로 정할 수 없어요.' },
    { n: '우유', ph: '액체', d: ['밀도 1.03~1.04 g/mL'], full: '밀도 1.03~1.04 g/mL (15 °C) · 제품마다 조금씩 달라요', pure: 0, k: [[0, 12], [7, 3], [8, 2]], mode: 1, hint: '우유의 밀도는 하나의 값이 아니라 범위로 나와요.' },
    { n: '스테인리스강', ph: '고체', d: ['밀도 7.70~8.03 g/cm³', '녹는 온도 1350~1530 °C'], full: '밀도 7.70~8.03 g/cm³ · 녹는 온도 1350~1530 °C (1기압)', pure: 0, k: [[6, 12], [5, 4], [8, 2]], mode: 0, hint: '스테인리스강의 밀도와 녹는 온도는 범위로 나와요.' },
    { n: '바닷물', ph: '액체', d: ['밀도 1.02~1.03 g/mL', '어는 온도 곳마다 다름'], full: '밀도 1.02~1.03 g/mL (20 °C) · 어는 온도는 약 −2 °C이고 곳마다 조금씩 달라요', pure: 0, k: [[0, 14], [1, 3]], mode: 1, hint: '바닷물의 밀도는 범위로 나오고, 어는 온도도 곳마다 달라요.' }
  ];
  function createSort() {
    var W = 1120, H = 760, SW = 262, SH = 150, BOXY = 380, BOXH = 324, CW = 256, CH = 64;
    var BOX = [{ x: 16, y: BOXY, w: 540, h: BOXH, n: '순물질' }, { x: 564, y: BOXY, w: 540, h: BOXH, n: '혼합물' }];
    var BTN = { x: 440, y: 712, w: 240, h: 42 };
    var S, logs = [], drag = null;
    function slot(i) { return { x: 16 + (i % 4) * (SW + 10), y: 46 + Math.floor(i / 4) * (SH + 10), w: SW, h: SH }; }
    function reset() {
      S = { cards: CARDS.map(function (d, i) { var p = slot(i); return { i: i, d: d, open: false, box: -1, lock: false, miss: 0, x: p.x, y: p.y, flash: 0 }; }), checks: 0, clock: 0, msg: '', msgT: 0, done: false };
      drag = null;
    }
    reset();
    function chipPos(b, k) { var B = BOX[b]; return { x: B.x + 10 + (k % 2) * (CW + 8), y: B.y + 44 + Math.floor(k / 2) * (CH + 6), w: CW, h: CH }; }
    function layout() {
      [0, 1].forEach(function (b) { var k = 0; S.cards.forEach(function (cd) { if (cd.box === b) { cd.tgt = chipPos(b, k++); } }); });
      S.cards.forEach(function (cd) { if (cd.box < 0) cd.tgt = slot(cd.i); });
    }
    layout(); S.cards.forEach(function (cd) { cd.x = cd.tgt.x; cd.y = cd.tgt.y; });
    function rectOf(cd) { return cd.box < 0 ? { x: cd.x, y: cd.y, w: SW, h: SH } : { x: cd.x, y: cd.y, w: CW, h: CH }; }
    function openCard(cd) { if (cd.open) return; cd.open = true; logs.push('<b>' + cd.d.n + '</b>(' + cd.d.ph + ') 조사 · ' + cd.d.full); }
    function down(x, y) {
      if (in_(x, y, BTN)) { check(); return true; }
      for (var i = S.cards.length - 1; i >= 0; i--) { var cd = S.cards[i], r = rectOf(cd); if (in_(x, y, r)) {
        if (cd.lock) { return true; }
        drag = { cd: cd, ox: x - cd.x, oy: y - cd.y, sx: x, sy: y, moved: false }; S.cards.splice(i, 1); S.cards.push(cd); return true; } }
      return false;
    }
    function move(x, y) { if (!drag) return; if (Math.hypot(x - drag.sx, y - drag.sy) > 8) drag.moved = true; if (drag.moved) { drag.cd.x = x - drag.ox; drag.cd.y = y - drag.oy; drag.cx = x; drag.cy = y; } }
    function up() {
      if (!drag) return; var cd = drag.cd;
      if (!drag.moved) { openCard(cd); }
      else {
        var nb = -1; BOX.forEach(function (B, b) { if (in_(drag.cx, drag.cy, B)) nb = b; });
        if (nb >= 0) { openCard(cd); var cnt = S.cards.filter(function (q) { return q.box === nb && q !== cd; }).length; if (cnt >= 8) nb = cd.box; }
        cd.box = nb;
      }
      drag = null; layout();
    }
    function check() {
      var placed = S.cards.filter(function (cd) { return cd.box >= 0 && !cd.lock; });
      if (!placed.length) { S.msg = '먼저 카드를 끌어 상자에 넣어요.'; S.msgT = 2.5; return; }
      S.checks++; var ok = 0, bad = [];
      placed.forEach(function (cd) { var right = (cd.box === 0) === !!cd.d.pure; if (right) { cd.lock = true; ok++; } else { cd.miss++; cd.box = -1; cd.flash = 1.2; bad.push(cd); } });
      var s = '확인 ' + S.checks + ' · 맞음 ' + ok + (bad.length ? ' · 다시 ' + bad.length + '(' + bad.map(function (q) { return q.d.n; }).join(', ') + ')' : '');
      logs.push(s);
      bad.forEach(function (cd) { logs.push('힌트 · ' + (cd.miss >= 2 ? cd.d.hint : '값이 하나로 정해지는지, 범위로 나오는지 비교해 봐요.')); });
      var all = S.cards.every(function (cd) { return cd.lock; });
      if (all && !S.done) { S.done = true; logs.push('<b>8장 모두 맞았어요!</b> 맞은 카드의 입자 모형도 비교해 봐요.'); }
      S.msg = bad.length ? '돌아간 카드는 자료를 다시 보고 옮겨요.' : (all ? '모두 맞았어요!' : '맞은 카드는 상자에 고정돼요.'); S.msgT = 3;
      layout();
    }
    function step(dt) {
      S.clock += dt; if (S.msgT > 0) S.msgT -= dt;
      S.cards.forEach(function (cd) { if (cd.flash > 0) cd.flash -= dt; if (drag && drag.cd === cd && drag.moved) return; cd.x += (cd.tgt.x - cd.x) * Math.min(1, dt * 12); cd.y += (cd.tgt.y - cd.y) * Math.min(1, dt * 12); });
    }
    function drawCard(c, cd, t) {
      var big = cd.box < 0 && !(drag && drag.cd === cd && drag.moved && false), r = rectOf(cd), shake = cd.flash > 0 ? Math.sin(cd.flash * 40) * 6 * cd.flash : 0;
      c.save(); c.translate(shake, 0);
      c.fillStyle = cd.lock ? '#173a28' : cd.open ? '#1f2a3a' : '#2c2c2e'; rr(c, r.x, r.y, r.w, r.h, 14); c.fill();
      c.strokeStyle = cd.flash > 0 ? '#ff8a80' : cd.lock ? '#7cf29a' : cd.open ? '#64aaff' : '#58585c'; c.lineWidth = cd.flash > 0 || cd.lock ? 3 : 2; c.stroke();
      if (big) {
        fit(c, cd.d.n, r.x + 14, r.y + 36, 160, '#fff', 26, 'left', 800); txt(c, cd.d.ph, r.x + r.w - 14, r.y + 34, '#aeb8c6', 17, 'right', 700);
        if (cd.open) cd.d.d.forEach(function (s, k) { fit(c, s, r.x + 14, r.y + 78 + k * 36, r.w - 28, '#ffd166', 18, 'left', 700); });
        else { txt(c, '눌러서 조사', r.x + r.w / 2, r.y + 96, '#ffd60a', 18, 'center', 700); }
      } else {
        var mx = cd.lock ? 66 : 0;
        fit(c, cd.d.n, r.x + 12, r.y + 28, r.w - 24 - mx, '#fff', 21, 'left', 800);
        if (cd.open) fit(c, cd.d.d[0], r.x + 12, r.y + 54, r.w - 24 - mx, '#ffd166', 15, 'left', 700);
        if (cd.lock) { var bx = r.x + r.w - 70, by = r.y + 5; c.fillStyle = 'rgba(0,0,0,.35)'; rr(c, bx, by, 64, r.h - 10, 8); c.fill(); c.save(); rr(c, bx, by, 64, r.h - 10, 8); c.clip(); cloud(c, bx + 2, by + 2, 60, r.h - 14, cd.d.k.map(function (q) { return [q[0], Math.max(1, Math.round(q[1] * .45))]; }), cd.d.mode, t, cd.i * 13, 5.5); c.restore(); }
      }
      c.restore();
    }
    function draw(c) {
      var t = S.clock; c.fillStyle = '#0c1420'; c.fillRect(0, 0, W, H);
      txt(c, '물질 카드 · 눌러서 조사하고, 끌어서 상자에 넣어요', 18, 30, '#c7d2e0', 18, 'left', 800);
      txt(c, '밀도 20 °C(우유 15 °C) · 녹는점·끓는점 1기압', W - 18, 30, 'rgba(255,255,255,.5)', 15, 'right', 600);
      BOX.forEach(function (B, b) { c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, B.x, B.y, B.w, B.h, 16); c.fill(); c.strokeStyle = b ? 'rgba(255,184,120,.6)' : 'rgba(159,211,255,.6)'; c.setLineDash([10, 7]); c.lineWidth = 2.5; c.stroke(); c.setLineDash([]);
        txt(c, (b ? '■ ' : '● ') + B.n, B.x + 16, B.y + 32, b ? '#ffb878' : '#9fd3ff', 24, 'left', 900);
        txt(c, b ? '두 가지 이상이 섞인 물질' : '한 가지로 된 물질', B.x + B.w - 16, B.y + 30, 'rgba(255,255,255,.55)', 16, 'right', 700); });
      S.cards.forEach(function (cd) { drawCard(c, cd, t); });
      var any = S.cards.some(function (cd) { return cd.box >= 0 && !cd.lock; });
      c.fillStyle = any ? '#0A84FF' : '#3a3a3c'; rr(c, BTN.x, BTN.y, BTN.w, BTN.h, 14); c.fill(); txt(c, '확인하기', BTN.x + BTN.w / 2, BTN.y + 30, any ? '#fff' : '#9a9aa0', 22, 'center', 800);
      if (S.msgT > 0) fit(c, S.msg, BTN.x + BTN.w + 16, BTN.y + 29, 400, '#ffd60a', 16, 'left', 700);
      if (S.cards.some(function (cd) { return cd.lock; })) txt(c, '입자 모형은 크기·색을 꾸며 그렸어요', 18, BTN.y + 29, 'rgba(255,255,255,.5)', 14, 'left', 600);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); layout(); S.cards.forEach(function (cd) { cd.x = cd.tgt.x; cd.y = cd.tgt.y; }); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: S.cards.filter(function (cd) { return cd.lock; }).length, checks: S.checks }; } };   /* n: 맞게 분류해 고정된 카드 수 */
  }

  /* =====================================================================
     2. 돋보기로 보기 — 균일 혼합물 · 불균일 혼합물
     ===================================================================== */
  var LENS = [
    { n: '소금물', x: 105, kind: 'liq', zones: ['위', '가운데', '아래'] },
    { n: '흙탕물', x: 275, kind: 'mud', zones: ['위', '가운데', '아래'] },
    { n: '공기', x: 445, kind: 'gas', zones: ['위', '가운데', '아래'] },
    { n: '화강암', x: 615, kind: 'rock', zones: ['왼쪽', '가운데', '오른쪽'] }
  ];
  var MUD = [1, 3, 7], ROCK = [[7, 4, 1], [3, 7, 2], [3, 3, 6]];
  function createLens() {
    var W = 1120, H = 760, BY = 640, TOP = 160, CW = 150, ZX = 905, ZY = 210, ZR = 165;
    var S, logs = [], drag = false;
    function reset() { S = { lx: 560, ly: 100, /* 처음 자리: 기록 표를 가리지 않게 시료 위 빈 곳 (2026-12-21) */ at: null, recs: {}, clock: 0, seen: false, pairs: {} }; drag = false; }
    reset();
    function spot(x, y) {
      for (var i = 0; i < LENS.length; i++) { var L = LENS[i]; if (Math.abs(x - L.x) < CW / 2 - 4 && y > TOP + 6 && y < BY - 6) {
        if (L.kind === 'rock') { var zx = cl(Math.floor((x - (L.x - CW / 2)) / (CW / 3)), 0, 2); return { i: i, z: zx }; }
        var top = L.kind === 'gas' ? TOP + 20 : TOP + 40; if (y < top) return null; var zy = cl(Math.floor((y - top) / ((BY - 8 - top) / 3)), 0, 2); return { i: i, z: zy }; } }
      return null;
    }
    function desc(i, z) {
      var L = LENS[i];
      if (L.kind === 'liq') return '물 ○ 26 : 소금 ◆ 5';
      if (L.kind === 'mud') return '흙 알갱이 ' + MUD[z] + '개';
      if (L.kind === 'gas') return '질소 ○ 16 : 산소 ▲ 4';
      var q = ROCK[z]; return '석영 ' + q[0] + ' · 장석 ' + q[1] + ' · 흑운모 ' + q[2];
    }
    function short(i, z) { var L = LENS[i]; if (L.kind === 'liq') return '26:5'; if (L.kind === 'mud') return '흙 ' + MUD[z]; if (L.kind === 'gas') return '16:4'; var q = ROCK[z]; return q.join(':'); }
    function rec() {
      var sp = S.at; if (!sp) return; var key = sp.i + '-' + sp.z; if (S.recs[key]) return; S.recs[key] = true;
      var L = LENS[sp.i]; logs.push('<b>' + L.n + '</b> · ' + L.zones[sp.z] + ' — ' + desc(sp.i, sp.z));
      var zs = [0, 1, 2].filter(function (z) { return S.recs[sp.i + '-' + z]; });
      if (zs.length === 2 && !S.pairs[sp.i]) { S.pairs[sp.i] = true; var same = L.kind === 'liq' || L.kind === 'gas';
        var z0 = L.zones[zs[0]], jo = (z0.charCodeAt(z0.length - 1) - 0xAC00) % 28 ? '과 ' : '와 '; logs.push(L.n + ' · ' + z0 + jo + L.zones[zs[1]] + '의 섞인 비율이 <b>' + (same ? '같아요' : '달라요') + '</b>'); }
    }
    function down(x, y) { if (Math.hypot(x - S.lx, y - S.ly) < 52 || (x > S.lx + 20 && x < S.lx + 110 && y > S.ly + 20 && y < S.ly + 110)) { drag = true; S.seen = true; return true; } return false; }
    function move(x, y) { if (!drag) return; S.lx = cl(x, 30, W - 30); S.ly = cl(y, 30, H - 30); S.at = spot(S.lx, S.ly); }
    function up() { if (!drag) return; drag = false; S.at = spot(S.lx, S.ly); rec(); }
    function step(dt) { S.clock += dt; }
    /* 시료 그림 */
    function vessel(c, L, t) {
      var x = L.x, top = TOP, w = CW;
      if (L.kind === 'rock') {
        c.fillStyle = '#c9c2b8'; rr(c, x - w / 2, top + 60, w, BY - top - 60, 16); c.fill();
        c.save(); rr(c, x - w / 2, top + 60, w, BY - top - 60, 16); c.clip();
        for (var k = 0; k < 170; k++) { var px = x - w / 2 + hash(k * 3) * w, py = top + 60 + hash(k * 7 + 1) * (BY - top - 60), zr = cl(Math.floor((px - (x - w / 2)) / (w / 3)), 0, 2), q = ROCK[zr], u = hash(k * 11) * (q[0] + q[1] + q[2]);
          c.fillStyle = u < q[0] ? '#e8e6e1' : u < q[0] + q[1] ? '#e7b7a8' : '#2c2a2b'; c.beginPath(); c.ellipse(px, py, 4 + 5 * hash(k), 3 + 4 * hash(k * 5), hash(k * 9) * 3, 0, TAU); c.fill(); }
        c.restore(); txt(c, L.n, x, BY + 34, '#e8eef6', 22, 'center', 800); return;
      }
      if (L.kind === 'gas') {
        /* 마개를 막은 유리병 */
        c.fillStyle = 'rgba(200,225,255,.05)'; rr(c, x - w / 2 + 6, top + 40, w - 12, BY - top - 40, 18); c.fill();
        c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 4; rr(c, x - w / 2 + 6, top + 40, w - 12, BY - top - 40, 18); c.stroke();
        c.fillStyle = '#8b6b4a'; rr(c, x - 24, top + 14, 48, 34, 6); c.fill();
        txt(c, L.n, x, BY + 34, '#e8eef6', 22, 'center', 800); return;
      }
      var lv = BY - top - 40;
      if (L.kind === 'liq') { c.fillStyle = 'rgba(140,190,240,.30)'; c.fillRect(x - w / 2 + 2, BY - lv, w - 4, lv - 2); }
      else {
        var g = c.createLinearGradient(0, BY - lv, 0, BY); g.addColorStop(0, 'rgba(150,120,80,.28)'); g.addColorStop(.6, 'rgba(140,105,65,.55)'); g.addColorStop(1, 'rgba(110,80,45,.85)'); c.fillStyle = g; c.fillRect(x - w / 2 + 2, BY - lv, w - 4, lv - 2);
        c.fillStyle = '#6b4f30'; c.fillRect(x - w / 2 + 2, BY - 26, w - 4, 24);
        for (var j = 0; j < 22; j++) { var gx = x - w / 2 + 8 + hash(j * 3) * (w - 16), gy = BY - 30 - Math.pow(hash(j * 5), 2.2) * (lv - 40) + Math.sin(t * .7 + j) * 3; c.fillStyle = '#7a5a36'; c.beginPath(); c.arc(gx, gy, 2 + 2 * hash(j), 0, TAU); c.fill(); }
      }
      c.fillStyle = 'rgba(220,240,255,.55)'; c.fillRect(x - w / 2 + 2, BY - lv, w - 4, 2);
      beakerGlass(c, x, BY, w, BY - top);
      txt(c, L.n, x, BY + 34, '#e8eef6', 22, 'center', 800);
    }
    function zoom(c, t) {
      c.save(); c.beginPath(); c.arc(ZX, ZY, ZR, 0, TAU); c.fillStyle = '#0a1018'; c.fill(); c.clip();
      var sp = S.at && !drag ? S.at : (drag ? S.at : null), x0 = ZX - ZR, y0 = ZY - ZR, w = ZR * 2;
      if (!sp) { txt(c, S.seen ? '시료 위에 놓아요' : '?', ZX, ZY + 14, S.seen ? '#c7d2e0' : 'rgba(255,255,255,.4)', S.seen ? 22 : 60, 'center', 800); }
      else {
        var L = LENS[sp.i], seed = sp.i * 31 + sp.z * 7;
        if (L.kind === 'liq') { c.fillStyle = 'rgba(140,190,240,.12)'; c.fillRect(x0, y0, w, w); cloud(c, x0 + 30, y0 + 30, w - 60, w - 60, [[0, 26], [1, 5]], 1, t, seed, 15); }
        else if (L.kind === 'gas') { cloud(c, x0 + 26, y0 + 26, w - 52, w - 52, [[2, 16], [3, 4]], 2, t, seed, 12); }
        else if (L.kind === 'mud') { c.fillStyle = 'rgba(140,190,240,.10)'; c.fillRect(x0, y0, w, w); cloud(c, x0 + 30, y0 + 30, w - 60, w - 60, [[0, 22]], 1, t, seed, 11);
          for (var k = 0; k < MUD[sp.z]; k++) { var gx = ZX + (hash(k * 3 + sp.z) - .5) * 210, gy = ZY + (hash(k * 7 + sp.z * 2) - .5) * 210 + Math.sin(t * .6 + k) * 4; c.fillStyle = '#8a6438'; c.beginPath();
            for (var a = 0; a < 9; a++) { var ang = a / 9 * TAU, rad = 30 + 10 * hash(k * 13 + a); a ? c.lineTo(gx + Math.cos(ang) * rad, gy + Math.sin(ang) * rad) : c.moveTo(gx + Math.cos(ang) * rad, gy + Math.sin(ang) * rad); } c.closePath(); c.fill(); c.strokeStyle = '#5b3f20'; c.lineWidth = 2; c.stroke();
            c.fillStyle = 'rgba(255,255,255,.2)'; c.beginPath(); c.arc(gx - 8, gy - 8, 6, 0, TAU); c.fill(); } }
        else { var q = ROCK[sp.z], tot = q[0] + q[1] + q[2], cells = 12, col = ['#e8e6e1', '#e7b7a8', '#2c2a2b'], nm = ['석영', '장석', '흑운모'];
          var ord = []; q.forEach(function (m, j) { for (var u = 0; u < m; u++) ord.push(j); }); for (var si = ord.length - 1; si > 0; si--) { var sj = Math.floor(hash(si * 17 + seed) * (si + 1)), tmp = ord[si]; ord[si] = ord[sj]; ord[sj] = tmp; }
          for (var k2 = 0; k2 < cells; k2++) { var cx = x0 + 10 + (k2 % 4) * (w - 20) / 4, cy = y0 + 46 + Math.floor(k2 / 4) * (w - 92) / 3, mj = ord[k2 % ord.length];
            c.fillStyle = col[mj]; c.beginPath(); c.moveTo(cx + 6, cy + 8); c.lineTo(cx + (w - 20) / 4 - 4, cy + 3); c.lineTo(cx + (w - 20) / 4 - 8, cy + (w - 92) / 3 - 6); c.lineTo(cx + 3, cy + (w - 92) / 3 - 2); c.closePath(); c.fill();
            c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 2; c.stroke(); txt(c, ['석', '장', '흑'][mj], cx + (w - 20) / 8, cy + (w - 92) / 6 + 8, mj === 2 ? '#eee' : '#333', 20, 'center', 900); } }
      }
      c.restore();
      c.strokeStyle = '#c9a86a'; c.lineWidth = 10; c.beginPath(); c.arc(ZX, ZY, ZR, 0, TAU); c.stroke();
      if (sp) { var Ls = LENS[sp.i]; tagBox(c, Ls.n + ' · ' + Ls.zones[sp.z], ZX, ZY - ZR - 8, '#ffd60a', 20); fit(c, desc(sp.i, sp.z), ZX, ZY + ZR + 34, 330, '#fff', 20, 'center', 800); }
      txt(c, '크게 본 모습 · 크기·색은 꾸몄어요', ZX, ZY + ZR + 62, 'rgba(255,255,255,.5)', 14, 'center', 600);
    }
    function table(c) {
      var x0 = 728, y0 = 470, w = 376; c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, x0, y0, w, 280, 14); c.fill();
      txt(c, '본 곳 기록', x0 + 14, y0 + 28, '#c7d2e0', 17, 'left', 800); fit(c, '물:소금 · 흙 알갱이 · 질소:산소 · 석영:장석:흑운모', x0 + w / 2, y0 + 266, w - 24, 'rgba(255,255,255,.6)', 14, 'center', 600); /* 제목과 겹치지 않게 표 아래로 (2026-12-21) */
      LENS.forEach(function (L, i) { var y = y0 + 64 + i * 52; txt(c, L.n, x0 + 14, y, '#fff', 19, 'left', 800);
        for (var z = 0; z < 3; z++) { var bx = x0 + 104 + z * 90; c.fillStyle = S.recs[i + '-' + z] ? 'rgba(10,132,255,.28)' : 'rgba(255,255,255,.05)'; rr(c, bx, y - 24, 84, 36, 8); c.fill();
          fit(c, S.recs[i + '-' + z] ? short(i, z) : L.zones[z], bx + 42, y, 78, S.recs[i + '-' + z] ? '#fff' : 'rgba(255,255,255,.35)', 15, 'center', 700); } });
    }
    function draw(c) {
      var t = S.clock; bench(c, W, H, BY);
      txt(c, '돋보기를 끌어 시료의 여러 곳에 놓아 봐요', 20, 34, '#c7d2e0', 19, 'left', 800);
      LENS.forEach(function (L) { vessel(c, L, t); });
      zoom(c, t); table(c);
      /* 돋보기 */
      var lx = S.lx, ly = S.ly; c.strokeStyle = '#8b6b4a'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(lx + 32, ly + 32); c.lineTo(lx + 86, ly + 86); c.stroke();
      c.fillStyle = 'rgba(200,230,255,.18)'; c.beginPath(); c.arc(lx, ly, 44, 0, TAU); c.fill(); c.strokeStyle = '#c9a86a'; c.lineWidth = 7; c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 3; c.beginPath(); c.arc(lx, ly, 30, 3.6, 4.6); c.stroke();
      if (!S.seen) tagBox(c, '끌어 봐요', lx, ly - 60, '#ffd60a', 18);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: Object.keys(S.pairs).length }; } };   /* n: 두 곳 이상 본 시료 수 */
  }

  /* =====================================================================
     3. 소금물과 달걀 — 혼합물의 밀도는 섞인 비율에 따라 달라짐
     ===================================================================== */
  var EGG_D = 1.08, SOLMAX = 36;
  function rhoSalt(D, Wt) { var w = D / (D + Wt); return 0.998 + 0.7 * w + 0.4 * w * w; }
  function createEgg() {
    var W = 1120, H = 760, BY = 650, BX = 300, BW = 330, BH = 400, VMAX = 600;
    var JAR = { x: 600, y: 600 }, JUG = { x: 600, y: 420 }, G = { x: 790, y: 70, w: 300, h: 250 };
    var S, logs = [], drag = null;
    function reset() { S = { Wt: 300, D: 0, pend: 0, undis: 0, eggY: 0, eggV: 0, act: false, settle: 0, pts: [], seenFloat: false, sank: false, floated: false, sinkAgain: false, clock: 0, stir: 0, pour: 0, msg: '', msgT: 0 }; drag = null; S.eggY = eggTarget(); }
    function rho() { return rhoSalt(S.D, S.Wt); }
    function vol() { return (S.Wt + S.D) / rho(); }
    function lvl() { return vol() / VMAX * (BH - 20); }
    var EH = 128, EW = 98;
    function eggTarget() { var r = rho(), surf = BY - lvl(); if (r <= EGG_D) return BY - 4 - EH / 2; var f = EGG_D / r; return surf + EH * f - EH / 2; }
    reset();
    function down(x, y) {
      if (Math.hypot(x - JAR.x, y - (JAR.y - 40)) < 70) { drag = { k: 'salt', x: x, y: y }; return true; }
      if (Math.hypot(x - JUG.x, y - (JUG.y - 50)) < 70) { drag = { k: 'water', x: x, y: y }; return true; }
      return false;
    }
    function move(x, y) { if (drag) { drag.x = x; drag.y = y; } }
    function overBeaker(x, y) { return Math.abs(x - BX) < BW / 2 + 40 && y < BY - 40 && y > BY - BH - 140; }
    function up() {
      if (!drag) return; var d = drag; drag = null;
      if (!overBeaker(d.x, d.y)) return;
      if (S.pend > 0 || S.pour > 0) { S.msg = '녹는 동안 기다려요.'; S.msgT = 2; return; }
      if (d.k === 'salt') { S.pend = 10; S.act = true; S.stir = 1; }
      else { if (vol() + 100 > VMAX - 10) { S.msg = '비커가 가득 찼어요.'; S.msgT = 2.5; logs.push('비커가 가득 차서 물을 더 부을 수 없어요.'); return; } S.pour = 100; S.act = true; if (S.undis > 0) S.stir = 1; }
      S.settle = 0;
    }
    function step(dt) {
      S.clock += dt; if (S.msgT > 0) S.msgT -= dt;
      var busy = false;
      if (S.pour > 0) { var p = Math.min(S.pour, 120 * dt); S.pour -= p; S.Wt += p; busy = true; }
      if (S.pend > 0) { var a = Math.min(S.pend, 7 * dt); S.pend -= a; S.undis += a; busy = true; }
      /* 녹을 수 있는 만큼 녹음 (물 100 g에 36 g) */
      var cap = S.Wt * SOLMAX / 100; if (S.undis > 0 && S.D < cap) { var m = Math.min(S.undis, cap - S.D, 6 * dt); S.D += m; S.undis -= m; if (m > 1e-4) busy = true; }
      if (S.undis < 1e-3) S.undis = 0;
      if (S.stir > 0) S.stir = busy ? 1 : Math.max(0, S.stir - dt);
      var tg = eggTarget(), k = 2.5; S.eggV += ((tg - S.eggY) * k - S.eggV * 1.6) * dt * 4; S.eggY += S.eggV * dt; if (S.eggY > BY - 4 - EH / 2) { S.eggY = BY - 4 - EH / 2; S.eggV = 0; }
      if (S.act && !busy) { S.settle += dt; if (S.settle > 1.4) { S.act = false; record(); } }
    }
    function record() {
      var r = rho(), s = S.D / S.Wt * 100, fl = r > EGG_D;
      S.pts.push([s, r, fl]);
      var pos = fl ? '떠올라요' : '바닥에 가라앉아요';
      logs.push('물 ' + Math.round(S.Wt) + ' g + 소금 ' + Math.round(S.D) + ' g → 밀도 <b>' + r.toFixed(3) + ' g/mL</b> · 달걀이 ' + pos + (S.undis > .5 ? ' · 소금 ' + Math.round(S.undis) + ' g은 녹지 않음' : ''));
      if (fl && !S.seenFloat) { S.seenFloat = true; logs.push('달걀의 밀도는 약 1.08 g/mL(예시)예요. 그래프의 점선과 비교해 봐요.'); }
      if (fl) S.floated = true; else { if (S.floated) S.sinkAgain = true; S.sank = true; }
      if (S.undis > .5) { S.msg = '더 녹지 않아요.'; S.msgT = 2.5; }
    }
    function egg(c, x, y) {
      var g = c.createRadialGradient(x - EW * .2, y - EH * .25, 6, x, y, EH * .7); g.addColorStop(0, '#fff8ea'); g.addColorStop(.6, '#f1dcc0'); g.addColorStop(1, '#c9a988');
      c.fillStyle = g; c.beginPath();
      for (var a = 0; a <= 40; a++) { var u = a / 40 * TAU, ex = Math.sin(u) * EW / 2, ey = -Math.cos(u) * EH / 2; ex *= 1 - .12 * Math.cos(u); a ? c.lineTo(x + ex, y + ey) : c.moveTo(x + ex, y + ey); }
      c.closePath(); c.fill(); c.strokeStyle = 'rgba(120,90,60,.6)'; c.lineWidth = 2; c.stroke();
    }
    function draw(c) {
      var t = S.clock; bench(c, W, H, BY);
      var L = lvl(), surf = BY - L, r = rho(), salty = S.D / Math.max(1, S.Wt);
      c.fillStyle = 'rgba(120,180,240,' + (.26 + salty * .5) + ')'; c.fillRect(BX - BW / 2 + 2, surf, BW - 4, L - 2);
      if (S.undis > .3) { c.fillStyle = 'rgba(250,250,250,.85)'; c.beginPath(); c.ellipse(BX + 60, BY - 8, 14 + S.undis * .9, 6 + S.undis * .2, 0, 0, TAU); c.fill(); }
      if (S.pend > 0) for (var k = 0; k < 14; k++) { var u = (t * 1.2 + hash(k)) % 1; c.fillStyle = 'rgba(255,255,255,.85)'; c.fillRect(BX - 40 + hash(k * 3) * 80, surf + u * (L - 10), 4, 4); }
      egg(c, BX - 30, S.eggY);
      c.fillStyle = 'rgba(220,240,255,.6)'; c.fillRect(BX - BW / 2 + 2, surf, BW - 4, 2);
      beakerGlass(c, BX, BY, BW, BH);
      for (var v = 100; v <= 600; v += 100) { var yy = BY - v / VMAX * (BH - 20); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(BX + BW / 2 - 6, yy); c.lineTo(BX + BW / 2 - 26, yy); c.stroke(); txt(c, String(v), BX + BW / 2 - 30, yy + 6, 'rgba(255,255,255,.55)', 14, 'right', 600); }
      txt(c, 'mL', BX + BW / 2 - 30, BY - BH + 8, 'rgba(255,255,255,.55)', 14, 'right', 600);
      if (S.stir > 0) { var sx = BX + 70 + Math.sin(t * 6) * 40; c.strokeStyle = 'rgba(235,245,255,.9)'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(sx, BY - 20); c.lineTo(sx + 30, BY - BH - 30); c.stroke(); tagBox(c, '유리 막대로 저어요', BX, BY - BH - 50, '#c7d2e0', 17); }
      /* 소금 통과 숟가락 */
      var jx = JAR.x, jy = JAR.y; c.fillStyle = 'rgba(240,240,240,.92)'; rr(c, jx - 50, jy - 80, 100, 80, 14); c.fill(); c.fillStyle = '#3a6fb0'; rr(c, jx - 54, jy - 96, 108, 20, 8); c.fill(); txt(c, '소금', jx, jy - 30, '#223', 22, 'center', 900);
      var spx = drag && drag.k === 'salt' ? drag.x : jx + 10, spy = drag && drag.k === 'salt' ? drag.y : jy - 120;
      c.strokeStyle = '#c0c6cf'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(spx + 10, spy - 6); c.lineTo(spx + 70, spy - 36); c.stroke(); c.fillStyle = '#d9dee6'; c.beginPath(); c.ellipse(spx, spy, 22, 12, -.4, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(spx, spy - 4, 15, 7, -.4, 0, TAU); c.fill();
      txt(c, '한 숟가락 10 g', jx, jy + 26, '#c7d2e0', 16, 'center', 700);
      /* 물 비커(붓기) */
      var wx = drag && drag.k === 'water' ? drag.x : JUG.x, wy = drag && drag.k === 'water' ? drag.y + 50 : JUG.y;
      c.fillStyle = 'rgba(120,180,240,.32)'; c.fillRect(wx - 42, wy - 70, 84, 66); beakerGlass(c, wx, wy, 90, 110); txt(c, '물 100 g', wx, wy + 26, '#c7d2e0', 16, 'center', 700);
      /* 밀도 표시 */
      var R = { x: 740, y: 440, w: 360, h: 200 }; c.fillStyle = 'rgba(255,255,255,.06)'; rr(c, R.x, R.y, R.w, R.h, 14); c.fill();
      txt(c, '비커 속', R.x + 16, R.y + 32, '#c7d2e0', 17, 'left', 800);
      txt(c, '물 ' + Math.round(S.Wt) + ' g · 소금 ' + Math.round(S.D) + ' g', R.x + 16, R.y + 72, '#fff', 22, 'left', 800);
      var shown = S.pts.length > 0 || S.act;
      txt(c, '밀도', R.x + 16, R.y + 120, '#c7d2e0', 19, 'left', 800); txt(c, shown ? r.toFixed(3) + ' g/mL' : '?', R.x + 90, R.y + 122, '#ffd166', shown ? 30 : 34, 'left', 900);
      txt(c, '20 °C · 질량 ÷ 부피로 구한 값', R.x + 16, R.y + 160, 'rgba(255,255,255,.5)', 14, 'left', 600);
      if (S.msgT > 0) tagBox(c, S.msg, BX, 60, '#ffd60a', 20);
      /* 그래프 */
      axes(c, G, 40, 1.00, 1.24, 10, .04, '물 100 g에 녹인 소금(g)', '밀도(g/mL)', 2);
      if (S.seenFloat) { var ye = G.y + G.h - (EGG_D - 1) / .24 * G.h; c.setLineDash([8, 6]); c.strokeStyle = 'rgba(255,214,10,.85)'; c.lineWidth = 2; c.beginPath(); c.moveTo(G.x, ye); c.lineTo(G.x + G.w, ye); c.stroke(); c.setLineDash([]); txt(c, '달걀', G.x + G.w - 4, ye - 8, '#ffd60a', 16, 'right', 800); }
      S.pts.forEach(function (p) { var px = G.x + cl(p[0], 0, 40) / 40 * G.w, py = G.y + G.h - cl(p[1] - 1, 0, .24) / .24 * G.h; mark(c, p[2] ? 0 : 2, px, py, 7, p[2] ? '#7cf29a' : '#ff9f80', false); });
      txt(c, '● 달걀이 뜸 · ■ 가라앉음', G.x + G.w, G.y - 14, 'rgba(255,255,255,.6)', 14, 'right', 700);
      txt(c, '달걀 크기는 과장 · 밀도는 대략값', 20, H - 18, 'rgba(255,255,255,.5)', 14, 'left', 600);
      if (!S.pts.length && !S.act) tagBox(c, '숟가락이나 물 비커를 끌어 넣어요', BX, 60, '#ffd60a', 18);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: (S.sank ? 1 : 0) + (S.floated ? 1 : 0) + (S.sinkAgain ? 1 : 0), float: S.floated }; } };   /* n: 가라앉음·뜸·다시 가라앉음 본 수 */
  }

  /* =====================================================================
     4. 물과 소금물을 끓이면 — 혼합물의 끓는점
     ===================================================================== */
  var BK = [{ n: '물', s: 0, col: '#7cc4ff' }, { n: '소금물 (소금 10 g)', s: 10, col: '#ffd166' }, { n: '소금물 (소금 20 g)', s: 20, col: '#ff9f80' }];
  function tbSalt(salt, wat) { var s = salt / Math.max(1, wat) * 100; return 100 + .16 * s + .0015 * s * s; }
  function createSalt() {
    var W = 1120, H = 760, BY = 640, PW = 210, PL = [{ x: 150 }, { x: 410 }], RACKY = 300, RX = [110, 290, 470];
    var G1 = { x: 690, y: 60, w: 400, h: 250 }, G2 = { x: 690, y: 430, w: 400, h: 200 }, TMAX = 16, SPD = .6;
    var S, logs = [], drag = null;
    function mk(i) { return { i: i, salt: BK[i].s, wat: 100, T: 22, t: 0, on: -1, x: RX[i], y: RACKY, pts: [[0, 22]], nextP: .1, bS: -1, said: false, said2: false, bub: [] }; }
    function reset() { S = { b: [0, 1, 2].map(mk), clock: 0 }; drag = null; }
    reset();
    function home(b) { return b.on >= 0 ? { x: PL[b.on].x, y: BY - 8 } : { x: RX[b.i], y: RACKY }; }
    function down(x, y) { for (var i = 2; i >= 0; i--) { var b = S.b[i]; if (Math.abs(x - b.x) < 70 && y < b.y + 10 && y > b.y - 160) { drag = { b: b, ox: x - b.x, oy: y - b.y }; return true; } } return false; }
    function move(x, y) { if (drag) { drag.b.x = x - drag.ox; drag.b.y = y - drag.oy; } }
    function up() {
      if (!drag) return; var b = drag.b; drag = null; var np = -1;
      PL.forEach(function (p, k) { if (Math.abs(b.x - p.x) < 110 && b.y > BY - 170) np = k; });
      if (np >= 0 && S.b.some(function (q) { return q !== b && q.on === np; })) np = -1;
      if (np >= 0 && b.on < 0) { if (b.t >= TMAX - .05) { logs.push(BK[b.i].n + ' · 그래프가 다 찼어요. [처음으로]를 눌러 다시 해요.'); np = -1; } else logs.push('<b>' + BK[b.i].n + '</b> 가열 시작'); }
      if (np < 0 && b.on >= 0) logs.push(BK[b.i].n + ' · 가열 장치에서 내렸어요');
      b.on = np; var h = home(b); b.x = h.x; b.y = h.y;
    }
    function step(dt) {
      S.clock += dt;
      S.b.forEach(function (b) {
        if (drag && drag.b === b) return;
        var h = home(b); b.x += (h.x - b.x) * Math.min(1, dt * 10); b.y += (h.y - b.y) * Math.min(1, dt * 10);
        var heat = b.on >= 0 && b.t < TMAX, Tb = tbSalt(b.salt, b.wat);
        if (b.on >= 0 || b.t > 0) {
          var dm = dt * SPD; /* 분 */
          if (b.t < TMAX) {
            b.t += dm;
            if (heat) { var Cp = b.wat * 4.18 + b.salt * .88, P = 9500; /* J/분 (예시) */
              if (b.T < Tb - .01) { b.T = Math.min(Tb, b.T + P * dm / Cp); }
              else { var ev = P * .65 * dm / 2260; /* 끓는 동안 열의 일부는 주위로 나감(예시) */ b.wat = Math.max(40, b.wat - ev); b.T = tbSalt(b.salt, b.wat); if (b.bS < 0) { b.bS = b.t; logs.push('<b>' + BK[b.i].n + '</b> 끓기 시작 · ' + b.T.toFixed(1) + ' °C'); } }
            } else { b.T += (22 - b.T) * .08 * dm; }
            if (b.t >= b.nextP) { b.pts.push([b.t, b.T]); b.nextP += .1; }
            if (b.bS >= 0 && !b.said && b.t - b.bS >= 3) { b.said = true; var T0 = b.pts.find(function (p) { return p[0] >= b.bS; }) || [0, b.T];
              logs.push(BK[b.i].n + ' · 끓은 지 3분: ' + f1(tbSalt(b.salt, 100)) + ' → ' + b.T.toFixed(1) + ' °C' + (b.salt ? '' : ' (그대로)')); }
            if (b.t >= TMAX && !b.said2) { b.said2 = true; logs.push(BK[b.i].n + ' · 16분 끝 · 남은 물 약 ' + Math.round(b.wat) + ' g, 온도 ' + b.T.toFixed(1) + ' °C'); }
          }
        }
        var boiling = heat && b.bS >= 0;
        b.bub = b.bub.filter(function (q) { q.y -= q.v * dt; return q.y > 0; });
        if (boiling && Math.random() < dt * 30) b.bub.push({ x: (Math.random() - .5) * 90, y: 60 * Math.random() + 20, v: 60 + 60 * Math.random(), r: 2 + 3 * Math.random() });
      });
    }
    function beaker(c, b, t) {
      var x = b.x, y = b.y, w = 120, h = 150, lv = 20 + b.wat / 100 * 90;
      c.fillStyle = b.salt ? 'rgba(150,200,240,.42)' : 'rgba(120,180,240,.32)'; c.fillRect(x - w / 2 + 2, y - lv, w - 4, lv - 2);
      b.bub.forEach(function (q) { if (q.y < lv - 6) bubble(c, x + q.x * .9, y - q.y, q.r, .8); });
      c.fillStyle = 'rgba(220,240,255,.55)'; c.fillRect(x - w / 2 + 2, y - lv, w - 4, 2);
      if (b.on >= 0 && b.bS >= 0 && b.t < TMAX) steam(c, x, y - h - 4, t, 3, 26);
      beakerGlass(c, x, y, w, h);
      /* 온도 센서 */
      c.strokeStyle = '#d0d6de'; c.lineWidth = 5; c.beginPath(); c.moveTo(x + 34, y - h - 30); c.lineTo(x + 34, y - 16); c.stroke();
      mark(c, b.i, x - 30, y - h - 22, 8, BK[b.i].col, false);
      fit(c, BK[b.i].n, x, y + 28, 170, '#e8eef6', 17, 'center', 800);
      if (b.t > 0) tagBox(c, b.T.toFixed(1) + ' °C', x + 34, y - h - 40, '#ffb38a', 17);
    }
    function draw(c) {
      var t = S.clock; bench(c, W, H, BY);
      txt(c, '비커를 끌어 가열 장치에 올려요', 20, 34, '#c7d2e0', 19, 'left', 800);
      c.fillStyle = '#4a3a2a'; c.fillRect(30, RACKY, 560, 12); txt(c, '선반', 40, RACKY + 34, 'rgba(255,255,255,.45)', 15, 'left', 600);
      PL.forEach(function (p, k) { var on = S.b.some(function (b) { return b.on === k && b.t < TMAX; }); hotplate(c, p.x, BY, PW, on ? 1 : 0); txt(c, '가열 장치 ' + (k + 1), p.x, BY + 70, '#c7d2e0', 16, 'center', 700); });
      S.b.forEach(function (b) { beaker(c, b, t); });
      axes(c, G1, TMAX, 20, 110, 4, 10, '시간(분)', '온도(°C)');
      S.b.forEach(function (b) { trace(c, G1, b.pts, TMAX, 20, 110, b.i, BK[b.i].col, 2); });
      axes(c, G2, TMAX, 99, 108, 4, 1, '시간(분)', '끓는 동안 크게 보기(°C)');
      var anyB = S.b.some(function (b) { return b.bS >= 0; });
      if (anyB) S.b.forEach(function (b) { if (b.bS >= 0) trace(c, G2, b.pts, TMAX, 99, 108, b.i, BK[b.i].col, 2); });
      else txt(c, '끓기 시작하면 여기에 크게 그려져요', G2.x + G2.w / 2, G2.y + G2.h / 2, 'rgba(255,255,255,.45)', 17, 'center', 700);
      var ly = G1.y + G1.h + 64; BK.forEach(function (k, i) { mark(c, i, G1.x - 40 + i * 140, ly - 6, 7, k.col, false); fit(c, i ? '소금 ' + k.s + ' g' : '물', G1.x - 28 + i * 140, ly, 110, '#e8eef6', 15, 'left', 700); });
      txt(c, '1기압 · 물은 모두 100 g에서 시작 · 시간은 빨리 감기 · 온도는 대략값', 20, H - 16, 'rgba(255,255,255,.5)', 14, 'left', 600);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { var n = S.b.filter(function (b) { return b.said; }).length; return { n: n, salt: S.b.some(function (b) { return b.said && b.salt; }), water: S.b[0].said }; } };   /* n: 3분 넘게 끓인 비커 수 */
  }

  window.PR5 = { createSort: createSort, createLens: createLens, createEgg: createEgg, createSalt: createSalt, CARDS: CARDS, rhoSalt: rhoSalt, tbSalt: tbSalt, EGG_D: EGG_D,
    bench: bench, beakerGlass: beakerGlass, bubble: bubble, steam: steam, hotplate: hotplate, pk: pk, cloud: cloud, axes: axes, mark: mark, trace: trace, fit: fit };
})();
