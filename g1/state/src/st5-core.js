/* 물질의 상태 변화 5차시 「질량과 부피」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   ST5.createDry : 드라이아이스 실험 — 조각을 비닐봉지에 끌어 넣으면 봉지가 저울 위에서 시간이 흐름 (질량 그대로, 부피 커짐)
   ST5.createVol : 질량·부피 기록 — 시료(일반 물질 / 물)를 고체·액체·기체 칸으로 끌어 옮기며 부피 눈금과 질량을 기록
   과학 약속
   - 상태가 변해도 입자의 종류·수(36개)·크기는 그대로다 → 질량(저울 숫자)은 그대로. 코드에서 입자 수를 센다.
   - 달라지는 것은 입자 사이의 거리·배열 → 부피. 일반 물질은 융해·기화·고체→기체 승화에서 부피가 커지고, 응고·액화·기체→고체 승화에서 작아진다.
   - 물은 예외: 얼음은 입자가 빈 곳이 많은 구조로 늘어서므로 응고할 때 부피가 커지고, 융해할 때 작아진다.
   - 결과(저울 숫자·부피 눈금·변화 이름)는 시료를 옮기거나 봉지에 넣은 뒤에만 나온다. 열·온도는 다루지 않는다(6·7차시). 분자라는 말은 쓰지 않는다.
   - 봉지가 부푸는 정도·기체의 듬성함·부피 눈금(기체 100칸)·시간(빠르게)은 과장(화면에 밝힘). 저울에는 봉지 속 공기를 최대한 뺀 봉지를 올렸다고 밝힌다(부력 영향).
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 22; c.fillStyle = bg || 'rgba(12,14,20,.85)'; rr(c, x - w / 2, y - px * 1.02, w, px * 1.5, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); }
  function ball(c, x, y, r, fill, edge) { var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .15, x, y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(.35, fill); g.addColorStop(1, edge); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  var N = 36, RP = 12, SV = 90, MASS = '61.7';
  var NAME = { 'solid>liquid': '융해', 'liquid>solid': '응고', 'liquid>gas': '기화', 'gas>liquid': '액화', 'solid>gas': '승화', 'gas>solid': '승화' };
  var SN = { solid: '고체', liquid: '액체', gas: '기체' };

  /* ---------- 드라이아이스 조각 (밝은 얼음 덩어리) ---------- */
  function iceBlock(c, x, y, s) {
    if (s < 3) return;
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x + 3, y + s * .52, s * .62, s * .12, 0, 0, TAU); c.fill();
    var g = c.createLinearGradient(x - s / 2, y - s / 2, x + s / 2, y + s / 2); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#b9d7ee');
    c.fillStyle = g; rr(c, x - s / 2, y - s / 2, s, s, s * .14); c.fill();
    c.fillStyle = 'rgba(255,255,255,.55)'; rr(c, x - s / 2 + s * .08, y - s / 2 + s * .08, s * .5, s * .18, s * .08); c.fill();
    c.strokeStyle = 'rgba(120,160,200,.7)'; c.lineWidth = 2; rr(c, x - s / 2, y - s / 2, s, s, s * .14); c.stroke();
  }

  /* =====================================================================
     드라이아이스 실험 : 비닐봉지에 넣고 입구를 막아 저울에 올려 두기
     ===================================================================== */
  function createDry() {
    var W = 1120, H = 760;
    var PLATE = { x: 130, y: 330 }, BAGX = 320, BASEY = 600, SLOT = 32;
    var S, logs = [], cloud;
    function bounds(u) { return { x0: 670, x1: 670 + 200 + 220 * u, y1: 540, y0: 540 - (215 + 185 * u) }; }
    function reset() {
      S = { stage: 0, u: 0, ff: false, drag: false, bx: PLATE.x, by: PLATE.y - 10, seal: 0, T: 0, f1: 0, f2: 0, f3: 0 };
      var b = bounds(0), P = [], i, j, k = 0;
      for (j = 0; j < 6; j++) for (i = 0; i < 6; i++) { var hx = b.x0 + 24 + RP + i * SLOT, hy = b.y1 - RP - 8 - (5 - j) * SLOT; P.push({ x: hx, y: hy, hx: hx, hy: hy, vx: 0, vy: 0, gas: false, row: j, r: Math.random() }); }
      P.sort(function (a, b2) { return a.row - b2.row || a.r - b2.r; }); P.forEach(function (p, n) { p.k = n; });
      cloud = P;
    }
    reset();
    function released() { return Math.min(N, Math.floor(S.u * N + 1e-6)); }
    function volCells() { return Math.round(24 + 64 * S.u); }
    function releaseNow() {
      var n = released(), b = bounds(S.u);
      cloud.forEach(function (p) { if (!p.gas && p.k < n) { p.gas = true; var a = -Math.PI * (.12 + .76 * Math.random()), sp = SV * (.6 + .8 * Math.random()); p.vx = Math.cos(a) * sp; p.vy = Math.sin(a) * sp; } });
    }
    function step(dt) {
      S.T += dt;
      if (S.stage === 1) {
        S.seal = Math.min(1, S.seal + dt * 2.2);
        S.u = Math.min(1, S.u + dt * (S.ff ? 4 : 1) / 30);
        releaseNow();
        if (S.u >= .34 && !S.f1) { S.f1 = 1; logs.push('<b>조금 지나서</b> · 저울 ' + MASS + ' g <b>(그대로)</b> · 봉지 부피 ' + volCells() + '칸 ▲ · 고체 조각 입자 ' + (N - released()) + '개, 기체 입자 ' + released() + '개 · 합계 ' + N + '개'); }
        if (S.u >= .67 && !S.f2) { S.f2 = 1; logs.push('<b>더 지나서</b> · 저울 ' + MASS + ' g <b>(그대로)</b> · 봉지 부피 ' + volCells() + '칸 ▲ · 고체 조각 입자 ' + (N - released()) + '개, 기체 입자 ' + released() + '개 · 합계 ' + N + '개'); }
        if (S.u >= 1 && !S.f3) { S.f3 = 1; logs.push('<b>모두 기체가 되었어요</b> · 저울 ' + MASS + ' g <b>(그대로)</b> · 봉지 부피 ' + volCells() + '칸 ▲ · 입자 ' + N + '개 그대로, 입자 사이의 거리만 멀어졌어요.'); }
      }
      var b = bounds(S.stage ? S.u : 0), h = dt / Math.max(1, Math.ceil(dt / (1 / 120))), n = Math.max(1, Math.ceil(dt / (1 / 120))), s, a, c2, d, nx, ny, rv, ov, dx, dy;
      for (s = 0; s < n; s++) {
        for (a = 0; a < cloud.length; a++) {
          var p = cloud[a];
          if (!p.gas) { p.vx += (-1000 * (p.x - p.hx) - 2.5 * p.vx) * h + Math.sqrt(2 * 2.5 * SV * SV * h) * gauss(); p.vy += (-1000 * (p.y - p.hy) - 2.5 * p.vy) * h + Math.sqrt(2 * 2.5 * SV * SV * h) * gauss(); p.x += p.vx * h; p.y += p.vy * h; }
          else { p.x += p.vx * h; p.y += p.vy * h;
            if (p.x < b.x0 + RP) { p.x = b.x0 + RP; p.vx = Math.abs(p.vx); } if (p.x > b.x1 - RP) { p.x = b.x1 - RP; p.vx = -Math.abs(p.vx); }
            if (p.y < b.y0 + RP) { p.y = b.y0 + RP; p.vy = Math.abs(p.vy); } if (p.y > b.y1 - RP) { p.y = b.y1 - RP; p.vy = -Math.abs(p.vy); } }
        }
        for (a = 0; a < cloud.length; a++) for (c2 = a + 1; c2 < cloud.length; c2++) {
          var A = cloud[a], B = cloud[c2]; if (!A.gas && !B.gas) continue;
          dx = B.x - A.x; dy = B.y - A.y; d = Math.hypot(dx, dy); if (d >= 2 * RP || d < 1e-4) continue; nx = dx / d; ny = dy / d;
          if (A.gas && B.gas) { rv = (B.vx - A.vx) * nx + (B.vy - A.vy) * ny; if (rv < 0) { A.vx += rv * nx; A.vy += rv * ny; B.vx -= rv * nx; B.vy -= rv * ny; } ov = (2 * RP - d) / 2; A.x -= nx * ov; A.y -= ny * ov; B.x += nx * ov; B.y += ny * ov; }
          else { var G = A.gas ? A : B, K = A.gas ? B : A, sx = A.gas ? -nx : nx, sy = A.gas ? -ny : ny; /* sx,sy: 고체 → 기체 방향 */
            var vn = G.vx * sx + G.vy * sy; if (vn < 0) { G.vx -= 2 * vn * sx; G.vy -= 2 * vn * sy; } G.x = K.x + sx * 2 * RP; G.y = K.y + sy * 2 * RP; }
        }
      }
    }
    function bagShape(c, u, open) {
      var bw = 170 + 150 * u, bh = 190 + 120 * u, x = BAGX, y = BASEY, tx = open ? 46 : 14;
      c.beginPath(); c.moveTo(x - bw / 2, y); c.bezierCurveTo(x - bw / 2 - 18 * (.4 + u), y - bh * .4, x - bw / 2 - 6 * u, y - bh * .8, x - tx, y - bh);
      if (open) c.lineTo(x + tx, y - bh); else c.quadraticCurveTo(x, y - bh - 6, x + tx, y - bh);
      c.bezierCurveTo(x + bw / 2 + 6 * u, y - bh * .8, x + bw / 2 + 18 * (.4 + u), y - bh * .4, x + bw / 2, y); c.closePath();
      return { bw: bw, bh: bh };
    }
    function drawBag(c) {
      var u = S.stage ? S.u : 0, open = S.stage === 0, d = bagShape(c, u, open);
      c.fillStyle = 'rgba(210,235,255,.14)'; c.fill(); c.strokeStyle = 'rgba(230,245,255,.9)'; c.lineWidth = 4; c.stroke();
      /* 주름 (부풀수록 사라짐) */
      c.strokeStyle = 'rgba(255,255,255,' + (.35 * (1 - u)) + ')'; c.lineWidth = 2;
      for (var i = 0; i < 4; i++) { c.beginPath(); c.moveTo(BAGX - d.bw * .3 + i * d.bw * .2, BASEY - 14); c.quadraticCurveTo(BAGX - d.bw * .25 + i * d.bw * .2 + 10, BASEY - d.bh * .5, BAGX - d.bw * .2 + i * d.bw * .13, BASEY - d.bh + 18); c.stroke(); }
      c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.ellipse(BAGX - d.bw * .3, BASEY - d.bh * .5, 8, d.bh * .22, .08, 0, TAU); c.fill();
      if (open) { c.setLineDash([9, 7]); c.strokeStyle = 'rgba(255,214,10,' + (S.drag ? .95 : .55) + ')'; c.lineWidth = 3; c.beginPath(); c.ellipse(BAGX, BASEY - d.bh, 46, 10, 0, 0, TAU); c.stroke(); c.setLineDash([]); txt(c, '입구', BAGX, BASEY - d.bh - 22, '#ffd60a', 22, 'center', 800); }
      else { /* 입구를 묶음 */
        var ty = BASEY - d.bh - 2; c.strokeStyle = '#ffd60a'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(BAGX - 18, ty + 8); c.lineTo(BAGX + 18, ty + 8); c.stroke();
        c.strokeStyle = 'rgba(230,245,255,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(BAGX - 14, ty + 4); c.lineTo(BAGX - 30, ty - 20); c.moveTo(BAGX + 14, ty + 4); c.lineTo(BAGX + 30, ty - 20); c.stroke(); }
      if (S.stage === 1) { var s = 66 * Math.cbrt(Math.max(0, 1 - S.u)); if (S.u < .995) iceBlock(c, BAGX - 8, BASEY - 8 - s / 2, s); }
    }
    function drawScale(c) {
      c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(BAGX, 722, 250, 18, 0, 0, TAU); c.fill();
      c.fillStyle = '#c9ced6'; rr(c, 100, 600, 440, 18, 8); c.fill();
      var g = c.createLinearGradient(0, 618, 0, 712); g.addColorStop(0, '#8d949f'); g.addColorStop(1, '#5d636d'); c.fillStyle = g; rr(c, 80, 618, 480, 94, 18); c.fill();
      c.fillStyle = '#0c1410'; rr(c, 120, 634, 250, 62, 10); c.fill(); c.strokeStyle = '#2d3a30'; c.lineWidth = 3; rr(c, 120, 634, 250, 62, 10); c.stroke();
      txt(c, S.stage ? MASS + ' g' : '— — — g', 245, 681, S.stage ? '#7cf29a' : '#3d5a46', 44, 'center', 800);
      txt(c, '저울', 480, 672, '#e8eef6', 28, 'center', 800);
    }
    function drawPanel(c) {
      var b = bounds(S.stage ? S.u : 0);
      c.fillStyle = 'rgba(150,170,190,.07)'; rr(c, 660, 136, 440, 416, 14); c.fill();
      if (!S.stage) { txt(c, '봉지에 드라이아이스를 넣으면', 880, 316, '#aeb8c6', 26, 'center', 700); txt(c, '속 입자 모형을 볼 수 있어요', 880, 354, '#aeb8c6', 26, 'center', 700); return; }
      c.strokeStyle = 'rgba(220,235,255,.85)'; c.lineWidth = 6; c.lineJoin = 'round'; c.beginPath(); c.moveTo(b.x0 - 3, b.y0 - 3); c.lineTo(b.x0 - 3, b.y1 + 3); c.lineTo(b.x1 + 3, b.y1 + 3); c.lineTo(b.x1 + 3, b.y0 - 3); c.closePath(); c.stroke();
      c.fillStyle = 'rgba(210,235,255,.06)'; c.fillRect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0);
      cloud.forEach(function (p) { ball(c, p.x, p.y, RP, '#6fc0ff', '#1f5fa8'); });
      var rel = released();
      tagBox(c, '합계 ' + N + '개 그대로', 880, 84, '#ffd60a', 24);
      tagBox(c, '고체 조각 입자 ' + (N - rel) + '개 · 기체 입자 ' + rel + '개', 880, 122, '#7cf29a', 22);
    }
    function drawReadout(c) {
      txt(c, '질량', 676, 602, '#e8eef6', 26, 'left', 800); txt(c, '부피', 676, 652, '#e8eef6', 26, 'left', 800);
      c.fillStyle = 'rgba(255,255,255,.1)'; rr(c, 750, 578, 330, 34, 8); c.fill(); rr(c, 750, 628, 330, 34, 8); c.fill();
      if (S.stage) {
        c.fillStyle = '#ffd60a'; rr(c, 750, 578, 330, 34, 8); c.fill(); txt(c, MASS + ' g · 그대로', 915, 602, '#1a1400', 17, 'center', 900);
        var v = volCells(); c.fillStyle = '#6fc0ff'; rr(c, 750, 628, Math.max(30, 330 * v / 100), 34, 8); c.fill(); txt(c, v + '칸', 750 + Math.max(30, 330 * v / 100) / 2, 652, '#071826', 17, 'center', 900);
      } else { txt(c, '— —', 915, 603, '#6b7584', 22, 'center', 800); txt(c, '— —', 915, 653, '#6b7584', 22, 'center', 800); }
      c.fillStyle = S.ff ? '#0A84FF' : 'rgba(255,255,255,.12)'; rr(c, 750, 690, 330, 52, 14); c.fill(); c.strokeStyle = '#0A84FF'; c.lineWidth = 3; rr(c, 750, 690, 330, 52, 14); c.stroke();
      txt(c, S.ff ? '▶▶ 빨리 감기 켜짐' : '▶▶ 빨리 감기', 915, 726, '#ffffff', 26, 'center', 800);
    }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: S.stage === 0 ? 0 : (S.u >= 1 ? 2 : 1) }; },
      step: step,
      down: function (x, y) {
        if (x > 750 && x < 1080 && y > 690 && y < 742) { S.ff = !S.ff; return false; }
        if (S.stage === 0 && Math.hypot(x - S.bx, y - S.by) < 70) { S.drag = true; S.ox = x - S.bx; S.oy = y - S.by; return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; S.bx = cl(x - S.ox, 40, W - 40); S.by = cl(y - S.oy, 90, H - 40); },
      up: function () {
        if (!S.drag) return; S.drag = false;
        var d = bagShape({ beginPath: function () {}, moveTo: function () {}, bezierCurveTo: function () {}, lineTo: function () {}, quadraticCurveTo: function () {}, closePath: function () {} }, 0, true);
        if (S.bx > BAGX - 130 && S.bx < BAGX + 130 && S.by > BASEY - d.bh - 70 && S.by < BASEY) {
          S.stage = 1; S.u = 0; S.seal = 0; S.bx = PLATE.x; S.by = PLATE.y - 10;
          logs.push('<b>봉지에 넣고 입구를 막았어요</b> · 저울 ' + MASS + ' g · 봉지 부피 ' + volCells() + '칸 · 고체 조각 입자 ' + N + '개');
        } else { S.bx = PLATE.x; S.by = PLATE.y - 10; }
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        txt(c, '안전: 드라이아이스는 맨손으로 만지지 않아요 (장갑·집게)', 40, 52, '#ffb4a8', 22, 'left', 800);
        /* 쟁반 */
        c.fillStyle = '#7b8594'; c.beginPath(); c.ellipse(PLATE.x, PLATE.y + 22, 118, 28, 0, 0, TAU); c.fill(); c.fillStyle = '#9aa4b3'; c.beginPath(); c.ellipse(PLATE.x, PLATE.y + 16, 108, 22, 0, 0, TAU); c.fill();
        txt(c, '쟁반', PLATE.x, PLATE.y + 76, '#aeb8c6', 22, 'center', 700);
        drawScale(c); drawBag(c); drawPanel(c); drawReadout(c);
        if (S.stage === 0) { iceBlock(c, S.bx, S.by, 74); if (!S.drag) tagBox(c, '드라이아이스를 끌어 봉지에 넣어요', 250, 214, '#ffd60a', 22); }
        
      }
    };
    return core;
  }

  /* =====================================================================
     질량·부피 기록 : 시료(일반 물질 / 물)를 고체·액체·기체 칸으로 끌어 옮기기
     ===================================================================== */
  function createVol() {
    var W = 1120, H = 760;
    var BOX = { x0: 40, y0: 170, x1: 500, y1: 690 };
    var GX = 530, GW = 92;
    var PAD = [
      { k: 'gas', x: 700, y: 170, w: 380, h: 150, col: '#7cf29a' },
      { k: 'liquid', x: 700, y: 340, w: 380, h: 150, col: '#ffd60a' },
      { k: 'solid', x: 700, y: 510, w: 380, h: 150, col: '#9fd3ff' }
    ];
    var VOL = { gen: { solid: 27, liquid: 30, gas: 100 }, water: { solid: 33, liquid: 30, gas: 100 } };
    var SAMP = { gen: '일반 물질', water: '물' };
    function pad(k) { return PAD.filter(function (p) { return p.k === k; })[0]; }
    var cloud, S, logs = [], seen = {}, nseen = 0, waterFreeze = false, first = false, gv = 27;
    function mkCloud(sm) { var o = { x0: BOX.x0, y0: BOX.y0, x1: BOX.x1, y1: BOX.y1, sp: sm === 'water' ? 46 : 36 }; return ST4.phaseCloud(o, 'solid'); }
    function reset(sm) { sm = sm || 'gen'; cloud = mkCloud(sm); S = { sm: sm, st: 'solid', tx: 0, ty: 0, drag: false, hover: null, shown: null }; home(); gv = VOL[sm].solid; first = false; }
    function home() { var p = pad(S.st); S.tx = p.x + p.w / 2; S.ty = p.y + p.h / 2 + 10; }
    function padAt(x, y) { for (var i = 0; i < PAD.length; i++) { var p = PAD[i]; if (x > p.x - 14 && x < p.x + p.w + 14 && y > p.y - 14 && y < p.y + p.h + 14) return p; } return null; }
    reset('gen');
    function sample(c, x, y, big) {
      var r = big ? 52 : 46, g = c.createRadialGradient(x - r * .3, y - r * .35, 6, x, y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(.3, '#cfe8ff'); g.addColorStop(1, '#4a8fd6');
      c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(x + 4, y + r + 6, r * .9, 10, 0, 0, TAU); c.fill();
      c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.stroke();
      txt(c, S.sm === 'water' ? '물' : '시료', x, y + 11, '#0b2a4a', 30, 'center', 900);
    }
    function drawGauge(c) {
      var gy = BOX.y0, gh = BOX.y1 - BOX.y0;
      c.fillStyle = 'rgba(255,255,255,.06)'; rr(c, GX, gy, GW, gh, 12); c.fill();
      var fh = (gh - 8) * gv / 100, g = c.createLinearGradient(0, gy + gh, 0, gy); g.addColorStop(0, '#2f7fcf'); g.addColorStop(1, '#8fd0ff');
      c.fillStyle = g; c.fillRect(GX + 4, gy + gh - 4 - fh, GW - 8, fh);
      c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 1.5;
      for (var i = 10; i < 100; i += 10) { var yy = gy + gh - 4 - (gh - 8) * i / 100; c.beginPath(); c.moveTo(GX + 4, yy); c.lineTo(GX + (i % 50 ? 22 : 40), yy); c.stroke(); }
      c.strokeStyle = 'rgba(220,235,255,.85)'; c.lineWidth = 4; rr(c, GX, gy, GW, gh, 12); c.stroke();
      txt(c, '50', GX + GW + 6, gy + gh / 2 + 6, '#aeb8c6', 18, 'left', 700); txt(c, '100', GX + GW + 6, gy + 18, '#aeb8c6', 18, 'left', 700);
      tagBox(c, '부피 ' + (first ? Math.round(gv) + '칸' : '—'), GX + GW / 2, gy - 12, '#9fd3ff', 22);
    }
    var core = {
      reset: function () { reset('gen'); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: nseen, w: waterFreeze }; },
      step: function (dt) { cloud.step(dt); if (first) gv += (VOL[S.sm][S.st] - gv) * Math.min(1, dt * 5); },
      down: function (x, y) {
        if (y > 60 && y < 116 && x > 700 && x < 1080) { var sm = x < 890 ? 'gen' : 'water'; if (sm !== S.sm) reset(sm); return false; }
        if (Math.hypot(x - S.tx, y - S.ty) < 76) { S.drag = true; S.ox = x - S.tx; S.oy = y - S.ty; return true; } return false;
      },
      move: function (x, y) { if (!S.drag) return; S.tx = cl(x - S.ox, 40, W - 40); S.ty = cl(y - S.oy, 130, H - 20); S.hover = padAt(S.tx, S.ty); },
      up: function () {
        if (!S.drag) return; S.drag = false; S.hover = null;
        var p = padAt(S.tx, S.ty);
        if (!p || p.k === S.st) { home(); return; }
        var key = S.st + '>' + p.k, nm = NAME[key], v0 = VOL[S.sm][S.st], v1 = VOL[S.sm][p.k], up = v1 > v0, water = S.sm === 'water';
        if (!first) { first = true; gv = v0; }
        cloud.setState(p.k); S.shown = { nm: nm, from: S.st, to: p.k, up: up, v0: v0, v1: v1 }; S.st = p.k; home();
        var sk = S.sm + key; if (!seen[sk]) { seen[sk] = 1; nseen++; }
        var why = up ? '입자 사이의 거리가 멀어져서 부피가 커져요.' : '입자 사이의 거리가 가까워져서 부피가 작아져요.';
        if (water && key === 'liquid>solid') { waterFreeze = true; why = '물은 예외예요! 입자가 빈 곳이 많은 구조로 늘어서서 부피가 커져요.'; }
        if (water && key === 'solid>liquid') why = '물은 예외예요! 빈 곳이 많던 배열이 무너져 입자가 촘촘해져서 부피가 작아져요.';
        logs.push('<b>' + SAMP[S.sm] + ' · ' + nm + '</b> · ' + SN[S.shown.from] + ' → ' + SN[p.k] + ' · 부피 ' + (up ? '▲ 커져요' : '▼ 작아져요') + ' (' + v0 + '칸 → ' + v1 + '칸) · 질량 <b>그대로</b>(입자 ' + N + '개) · ' + why);
        if (waterFreeze && nseen >= 5 && !core._done) { core._done = true; logs.push('기록을 모두 모았어요. 질량은 늘 그대로이고, 부피는 입자 사이의 거리 때문에 달라져요. 물만 응고할 때 부피가 커져요.'); }
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        if (S.shown) { txt(c, S.shown.nm, 40, 74, '#ffd60a', 54, 'left', 900); txt(c, SN[S.shown.from] + ' → ' + SN[S.shown.to], 40 + c.measureText(S.shown.nm).width + 26, 74, '#e8eef6', 30, 'left', 800);
          txt(c, '부피 ' + (S.shown.up ? '▲ 커졌어요' : '▼ 작아졌어요') + ' · 질량 그대로', 40, 124, S.shown.up ? '#7cf29a' : '#9fd3ff', 30, 'left', 800); }
        else { txt(c, '지금 상태: ' + SN[S.st], 40, 74, '#e8eef6', 40, 'left', 900); txt(c, '시료를 다른 칸으로 끌어다 놓아요', 40, 118, '#aeb8c6', 22, 'left', 700); }
        c.fillStyle = 'rgba(150,170,190,.07)'; rr(c, BOX.x0, BOX.y0, BOX.x1 - BOX.x0, BOX.y1 - BOX.y0, 14); c.fill();
        cloud.draw(c);
        c.strokeStyle = 'rgba(220,235,255,.85)'; c.lineWidth = 6; c.beginPath(); c.moveTo(BOX.x0 - 4, BOX.y0 - 4); c.lineTo(BOX.x0 - 4, BOX.y1 + 4); c.lineTo(BOX.x1 + 4, BOX.y1 + 4); c.lineTo(BOX.x1 + 4, BOX.y0 - 4); c.stroke();
        tagBox(c, '입자 ' + cloud.count() + '개', BOX.x0 + 78, BOX.y0 + 34, '#7cf29a', 24);
        drawGauge(c);
        /* 시료 고르기 */
        [['gen', 700, 180], ['water', 890, 190]].forEach(function (b) { var on = S.sm === b[0]; c.fillStyle = on ? '#0A84FF' : 'rgba(255,255,255,.1)'; rr(c, b[1], 62, b[2], 52, 14); c.fill(); c.strokeStyle = '#0A84FF'; c.lineWidth = 3; rr(c, b[1], 62, b[2], 52, 14); c.stroke(); txt(c, SAMP[b[0]], b[1] + b[2] / 2, 98, '#ffffff', 26, 'center', 800); });
        PAD.forEach(function (p) {
          var cur = S.st === p.k, hv = S.hover === p;
          c.fillStyle = cur ? 'rgba(255,255,255,.1)' : 'rgba(255,255,255,.04)'; rr(c, p.x, p.y, p.w, p.h, 18); c.fill();
          c.strokeStyle = hv ? '#ffffff' : (cur ? p.col : 'rgba(255,255,255,.28)'); c.lineWidth = hv ? 7 : (cur ? 5 : 2); rr(c, p.x, p.y, p.w, p.h, 18); c.stroke();
          txt(c, SN[p.k], p.x + 26, p.y + 48, p.col, 38, 'left', 900);
        });
        sample(c, S.tx, S.ty, S.drag);
        txt(c, '부피 눈금 · 기체 100칸은 과장했어요', 40, 724, 'rgba(255,255,255,.55)', 17, 'left', 600);
        txt(c, '입자 크기·기체의 듬성한 정도도 과장했어요', 40, 748, 'rgba(255,255,255,.55)', 17, 'left', 600);
      }
    };
    return core;
  }

  window.ST5 = { createDry: createDry, createVol: createVol, MASS: MASS };
})();
