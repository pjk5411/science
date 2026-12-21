/* 물질의 특성 2차시 「용해와 용해도」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   PR2.createStir  : 녹이고 저어 보기 — 물 50 g(20 °C)이 든 비커 두 개에 황산 구리(Ⅱ)·흙 숟가락을 끌어 넣고, 유리 막대를 끌어 저어 봄.
                     돋보기 원에는 입자 모형(물 입자 ○, 황산 구리(Ⅱ) 입자 ◆)이 함께 움직임.
   PR2.createCool  : 고체가 생기기 시작하는 온도 — 시험관 (가) 물 10 g+질산 칼륨 5 g, (나) 10 g+10 g, (다) 20 g+10 g, (라) 내가 정한 시험관을
                     물중탕에 넣어 모두 녹이고, 식히는 곳(검은 종이 앞)에 옮겨 흰색 고체가 보이면 시험관을 눌러 그때의 온도를 기록.
   PR2.createCurve : 용해도 곡선 그리기(가상 실험) — 물 100 g이 든 비커에 물질 카드를 끌어 넣고(다 녹지 않을 만큼 충분히), 온도 손잡이를 끌면
                     녹은 양이 그래프에 점으로 이어져 곡선이 그려짐. 온도를 낮추면 녹아 있던 용질이 다시 고체로 나옴(석출).
   과학 약속
   - 용해도(물 100 g에 최대로 녹는 g 수)는 자료값(대략)으로 계산한다: 질산 칼륨 20 °C 31.6 · 40 °C 63.9 · 60 °C 109, 질산 나트륨 20 °C 88,
     염화 나트륨 20 °C 35.9, 붕산 20 °C 4.72 … (아래 SOLT). 같은 온도에서 최대로 녹는 양은 물의 양에 비례한다.
   - 시험관 (가)·(다)는 물과 용질의 비율이 같아 같은 온도(약 32 °C)에서, (나)는 더 높은 온도(약 57 °C)에서 고체가 생기기 시작한다(지도서 약 30 · 약 60 °C).
   - 젓기는 녹는 빠르기만 바꾸고, 주어진 온도에서 최대로 녹는 양은 바꾸지 않는다. 흙은 녹지 않아 뿌옇다가 가라앉는다(용해 아님).
   - 녹은 용질 입자는 없어지지 않는다: 입자 모형에서 황산 구리(Ⅱ) 입자 수(숟가락마다 4개) = 고체 + 녹은 것, 늘 같다.
   - 황산 구리(Ⅱ) 실험은 숟가락 수로만 말한다(한 숟가락의 질량은 쓰지 않음, 녹는 한계는 예시값). 시간은 빠르게 보여 준다.
   - 석출되는 양은 계산해 보여 주지 않는다(지도서 유의점). 결과(녹는 모습·온도·곡선)는 조작한 뒤에만 나온다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 22; c.fillStyle = bg || 'rgba(12,14,20,.88)'; rr(c, x - w / 2, y - px * 1.05, w, px * 1.5, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function btn(c, b, s, on, px) { c.fillStyle = on ? '#0A84FF' : 'rgba(255,255,255,.1)'; rr(c, b.x, b.y, b.w, b.h, 12); c.fill(); c.strokeStyle = on ? '#64aaff' : 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.stroke(); txt(c, s, b.x + b.w / 2, b.y + b.h / 2 + 7, '#fff', px || 20, 'center', 800); }
  function inB(b, x, y) { return x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h; }
  function hash(i) { var s = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); }
  var CIRC = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];

  /* ---------- 용해도 자료 (물 100 g에 녹는 최대 g, 0·10·…·100 °C, 대략값) ---------- */
  var SOLT = {
    '질산 칼륨': [13.3, 20.9, 31.6, 45.8, 63.9, 85.5, 109, 138, 169, 202, 246],
    '질산 나트륨': [73, 80, 88, 96, 104, 114, 124, 134, 148, 163, 180],
    '염화 나트륨': [35.7, 35.8, 35.9, 36.1, 36.4, 36.7, 37.1, 37.5, 38.0, 38.5, 39.2],
    '붕산': [2.52, 3.49, 4.72, 6.23, 8.08, 10.3, 12.9, 15.8, 19.1, 23.3, 27.5]
  };
  function sol(n, T) { var a = SOLT[n]; T = cl(T, 0, 100); var i = Math.min(9, Math.floor(T / 10)), f = (T - i * 10) / 10; return a[i] + (a[i + 1] - a[i]) * f; }
  /* 물 100 g에 r g 녹인 용액이 포화가 되는 온도 (자료 범위 밖이면 −1 또는 101) */
  function tsat(n, r) { var a = SOLT[n]; if (r <= a[0]) return -1; if (r > a[10]) return 101; for (var i = 0; i < 10; i++) if (r <= a[i + 1]) return (i + (r - a[i]) / (a[i + 1] - a[i])) * 10; return 101; }
  var STYLE = {   /* 곡선: 색 + 선 무늬 + 점 모양 (색만으로 구분하지 않음) */
    '질산 칼륨': { col: '#ffd60a', dash: [], mk: '●' },
    '질산 나트륨': { col: '#7cf29a', dash: [16, 9], mk: '■' },
    '염화 나트륨': { col: '#9fd3ff', dash: [3, 7], mk: '▲' },
    '붕산': { col: '#ffb4a8', dash: [18, 6, 4, 6], mk: '◆' }
  };

  /* ---------- 실험대 ---------- */
  function bench(c, W, H, y) {
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#142032'); g.addColorStop(1, '#0c1420'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = '#2a2f38'; c.fillRect(0, y, W, H - y); c.fillStyle = '#3a414d'; c.fillRect(0, y, W, 6);
  }
  /* ---------- 비커 (밑 가운데 x, 밑 y, 폭 w, 높이 h) · 액체는 o.lv(0~1) ---------- */
  function beakerGlass(c, x, y, w, h) {
    c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 4; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(x - w / 2 - 10, y - h - 6); c.lineTo(x - w / 2, y - h + 6); c.lineTo(x - w / 2, y - 8); c.quadraticCurveTo(x - w / 2, y, x - w / 2 + 8, y); c.lineTo(x + w / 2 - 8, y); c.quadraticCurveTo(x + w / 2, y, x + w / 2, y - 8); c.lineTo(x + w / 2, y - h); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2; for (var k = 1; k <= 4; k++) { var yy = y - h * k / 5; c.beginPath(); c.moveTo(x + w / 2 - 6, yy); c.lineTo(x + w / 2 - 26, yy); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - w / 2 + 14, y - h + 20); c.lineTo(x - w / 2 + 14, y - 24); c.stroke();
  }
  /* 결정 더미 (밑 가운데 x, y), amt 0~1 크기, kind: cu(파랑) · wh(흰색) · soil(갈색) */
  function pile(c, x, y, w, amt, kind, seed) {
    if (amt <= 0.003) return;
    var n = Math.round(6 + 60 * Math.min(1, amt)), hh = 6 + 40 * Math.sqrt(Math.min(1, amt)), ww = Math.min(w, 30 + w * Math.sqrt(Math.min(1, amt)));
    for (var i = 0; i < n; i++) {
      var u = hash(i * 7 + (seed || 0)), v = hash(i * 13 + 3 + (seed || 0)), px = x + (u - .5) * ww, top = hh * (1 - Math.pow(2 * Math.abs(u - .5), 1.6)), py = y - 3 - v * top, s = 3 + 3 * hash(i * 5 + 1);
      if (kind === 'cu') { c.fillStyle = i % 3 ? '#1f6fd6' : '#4aa3ff'; c.save(); c.translate(px, py); c.rotate(u * 3); c.fillRect(-s, -s * .7, s * 2, s * 1.4); c.restore(); }
      else if (kind === 'soil') { c.fillStyle = i % 2 ? '#6b4b2e' : '#8a6440'; c.beginPath(); c.arc(px, py, s * .9, 0, TAU); c.fill(); }
      else { c.fillStyle = i % 3 ? '#f2f5f8' : '#cfd8e2'; c.save(); c.translate(px, py); c.rotate(u * 3); c.fillRect(-s, -s * .45, s * 2, s * .9); c.restore(); }
    }
  }
  /* 액체 안에 떠다니는 결정(석출) — n 개, 시간 t */
  function needles(c, x0, x1, y0, y1, n, t, seed) {
    for (var i = 0; i < n; i++) {
      var u = hash(i * 3 + (seed || 0)), v = (hash(i * 11 + 5) + t * (.08 + .05 * hash(i))) % 1, px = x0 + u * (x1 - x0), py = y0 + v * (y1 - y0);
      c.save(); c.translate(px, py); c.rotate(u * 6 + t * .3); c.fillStyle = 'rgba(245,250,255,.92)'; c.fillRect(-4, -1.2, 8, 2.4); c.fillRect(-1.2, -3, 2.4, 6); c.restore();
    }
  }
  /* 숟가락 (자루 끝이 오른쪽) */
  function spoon(c, x, y, kind) {
    c.save(); c.translate(x, y);
    c.strokeStyle = '#c9d0da'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(18, 0); c.lineTo(92, -10); c.stroke();
    c.fillStyle = '#d7dde6'; c.beginPath(); c.ellipse(0, 2, 28, 16, -.1, 0, TAU); c.fill();
    pile(c, 0, 4, 40, .18, kind, 9);
    c.restore();
  }
  function rod(c, x1, y1, x2, y2) { c.strokeStyle = 'rgba(220,240,255,.95)'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x1 + 2, y1 + 1); c.lineTo(x2 + 2, y2 + 1); c.stroke(); }
  function heater(c, x, y, w, on) {
    c.fillStyle = '#4a515d'; rr(c, x - w / 2, y, w, 58, 12); c.fill();
    c.fillStyle = on ? '#ff6b3d' : '#6b7380'; rr(c, x - w / 2 + 12, y - 8, w - 24, 12, 6); c.fill();
    if (on) { c.fillStyle = 'rgba(255,120,60,.25)'; rr(c, x - w / 2 + 6, y - 14, w - 12, 20, 8); c.fill(); }
    c.fillStyle = on ? '#ff9f0a' : '#2d333c'; c.beginPath(); c.arc(x + w / 2 - 30, y + 30, 11, 0, TAU); c.fill();
  }
  /* 시험관 (밑 가운데 x, 밑 y, 높이 h), lv 0~1 액체 높이 */
  function tubePath(c, x, y, h, w) { c.beginPath(); c.moveTo(x - w / 2, y - h); c.lineTo(x - w / 2, y - w / 2); c.arc(x, y - w / 2, w / 2, Math.PI, 0, true); c.lineTo(x + w / 2, y - h); }
  function tube(c, x, y, h, w, lv, o) {
    o = o || {};
    c.save(); tubePath(c, x, y, h, w); c.closePath(); c.fillStyle = 'rgba(200,225,255,.08)'; c.fill(); c.clip();
    var top = y - h * lv; c.fillStyle = o.tint || 'rgba(120,180,240,.4)'; c.fillRect(x - w, top, 2 * w, y - top + 4); c.fillStyle = 'rgba(210,240,255,.8)'; c.fillRect(x - w, top, 2 * w, 2);
    if (o.solid > 0) pile(c, x, y - 2, w - 8, o.solid, 'wh', o.seed || 1);
    if (o.cry > 0) needles(c, x - w / 2 + 5, x + w / 2 - 5, top + 8, y - 10, Math.round(3 + 34 * Math.min(1, o.cry)), o.t || 0, o.seed || 1);
    c.restore();
    tubePath(c, x, y, h, w); c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 3; c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - w / 2 + 6, y - h + 10); c.lineTo(x - w / 2 + 6, y - w / 2); c.stroke();
  }

  /* =====================================================================
     녹이고 저어 보기 (황산 구리(Ⅱ) · 흙 · 유리 막대 · 입자 모형)
     ===================================================================== */
  function createStir() {
    var W = 1120, H = 760, BY = 690, BW = 210, BH = 260, LV = .62, CAP = 5.2, NP = 4;
    var BX = [400, 670], HOME = { cu: { x: 90, y: 200 }, soil: { x: 90, y: 360 }, rod: { x: 50, y: 546 } };
    var LN = { x: 948, y: 236, r: 156 }, FF = { x: 848, y: 452, w: 200, h: 54 };
    var S, B, logs = [], flags;
    function mkB(i) {
      var wp = []; for (var k = 0; k < 64; k++) wp.push({ x: hash(k * 3 + i) * 2 - 1, y: hash(k * 7 + 2 + i) * 2 - 1 });
      return { i: i, n: ['가', '나'][i], x: BX[i], add: 0, solid: 0, dl: 0, du: 0, soil: 0, susp: 0, sat: false, stirSat: 0, stirLog: false, soilWait: false, uniLog: false,
        k: 0, t0: 0, stirA: 0, timeA: 0, wp: wp, sp: [], drops: [], stir: 0 };
    }
    function reset() {
      S = { drag: null, ox: 0, oy: 0, it: { cu: { x: HOME.cu.x, y: HOME.cu.y }, soil: { x: HOME.soil.x, y: HOME.soil.y }, rod: { x: HOME.rod.x, y: HOME.rod.y } }, rodIn: -1, rodV: 0, lastP: null, sel: 0, t: 0, ff: false, msg: '', msgT: 0 };
      B = [mkB(0), mkB(1)]; flags = { stirred: false, still: false, sat: false, soil: false };
    }
    reset();
    function say(s) { S.msg = s; S.msgT = 3.4; }
    function log(s) { logs.push(s); }
    function dis(b) { return b.dl + b.du; }
    function nm(b) { return '<b>' + b.n + ' 비커</b>'; }
    function over(x, y) { for (var i = 0; i < 2; i++) if (Math.abs(x - BX[i]) < BW / 2 + 20 && y > BY - BH - 170 && y < BY - BH * LV + 30) return i; return -1; }
    function inside(x, y) { for (var i = 0; i < 2; i++) if (Math.abs(x - BX[i]) < BW / 2 - 14 && y > BY - BH - 40 && y < BY - 6) return i; return -1; }
    function syncParticles(b) {
      /* 황산 구리(Ⅱ) 입자: 숟가락마다 4개, 고체 → 녹음으로만 바뀜 (늘 같은 수) */
      var tot = Math.min(44, b.add * NP), nd = Math.min(tot, Math.round(dis(b) * NP));
      while (b.sp.length < tot) b.sp.push({ d: false, x: 0, y: 0, j: b.sp.length });
      var cur = b.sp.filter(function (p) { return p.d; }).length;
      for (var i = b.sp.length - 1; i >= 0 && cur < nd; i--) if (!b.sp[i].d) { var p = b.sp[i], q = latPos(i); p.d = true; p.x = q.x; p.y = q.y; cur++; }
    }
    function latPos(i) { var row = Math.floor(i / 6), col = i % 6; return { x: -.44 + col * .15 + (row % 2) * .075, y: .7 - row * .13 }; }
    function step(dt) {
      var sp = S.ff ? 4 : 1; dt *= sp; S.t += dt; if (S.msgT > 0) S.msgT -= dt / sp;
      S.rodV *= Math.pow(.02, dt / sp);
      B.forEach(function (b) {
        var target = S.rodIn === b.i ? cl(S.rodV / 520, 0, 1) : 0;
        b.stir += (target - b.stir) * Math.min(1, dt * 3);
        if (b.stir < .01) b.stir = 0;
        /* 녹기: 젓기는 빠르기만 바꿈 (최대로 녹는 양 CAP 은 그대로) */
        var rem = CAP - dis(b);
        if (b.solid > 1e-4 && rem > 1e-4) {
          var r = .055 * (1 + 7 * b.stir) * Math.max(.18, Math.min(1, rem / .5)) * Math.min(1, b.solid / .25 + .2);
          var dd = Math.min(b.solid, rem, r * dt); b.solid -= dd; b.dl += dd;
        }
        /* 섞이기 (바닥 가까운 층 ↔ 나머지): 젓지 않아도 아주 천천히 퍼짐 */
        var f = .16, cL = b.dl / f, cU = b.du / (1 - f), m = (.025 + 2.6 * b.stir) * (cL - cU) * f * (1 - f) * dt;
        m = cl(m, -b.du, b.dl); b.dl -= m; b.du += m;
        /* 흙: 젓는 동안은 떠 있고, 멈추면 천천히 가라앉음 */
        if (b.soil > 0) { b.susp = cl(b.susp + (b.stir > .2 ? dt * 1.2 * b.stir : -dt * .055), 0, 1);
          if (b.soilWait && b.susp < .06) { b.soilWait = false; log(nm(b) + ' · 흙이 바닥에 가라앉고 위쪽 물은 맑아져요.'); } }
        /* 기록: 한 숟가락이 다 녹을 때마다 */
        if (b.add > 0) { b.timeA += dt; if (b.stir > .25) b.stirA += dt; }
        var whole = Math.floor(dis(b) + 1e-3);
        if (whole > b.k && whole <= b.add) {
          b.k = whole; var tt = Math.max(1, Math.round(b.timeA)), st = b.stirA > b.timeA * .35;
          if (st) flags.stirred = true; else flags.still = true;
          log(nm(b) + ' · 황산 구리(Ⅱ) ' + whole + '숟가락째까지 모두 녹았어요 · ' + tt + '초 · ' + (st ? '<b>저으며</b>' : '<b>젓지 않고</b>'));
          b.timeA = 0; b.stirA = 0;
        }
        var satNow = b.solid > .04 && CAP - dis(b) < .02;
        if (satNow && !b.sat) { b.sat = true; flags.sat = true; log(nm(b) + ' · ' + b.add + '숟가락을 넣었더니 <b>더 녹지 않고 바닥에 남아요</b>.'); b.timeA = 0; b.stirA = 0; }
        if (b.sat && b.stir > .3) { b.stirSat += dt; if (b.stirSat > 3 && !b.stirLog) { b.stirLog = true; log(nm(b) + ' · 한참 저어도 <b>바닥에 남은 양이 그대로</b>예요.'); } }
        if (!b.uniLog && dis(b) > .6 && Math.abs(b.dl / .16 - b.du / .84) < .08 * (dis(b) + .1)) { b.uniLog = true; log(nm(b) + ' · 파란색이 비커 전체에 <b>고르게</b> 퍼졌어요. 바닥까지 같은 색이에요.'); }
        /* 떨어지는 알갱이 */
        b.drops = b.drops.filter(function (d) { d.t += dt / sp; return d.t < 1; });
        syncParticles(b);
        /* 입자 움직임 (돋보기 원 안 좌표 −1~1): 제자리 떨림 + 무작위 걸음 + 저을 때 빙글 */
        var wv = .9 * (1 + 3 * b.stir), rot = 2.4 * b.stir;
        function walk(p, s) { var ax = (hash(p.j * 3 + Math.floor(S.t * 9)) - .5) * s * dt, ay = (hash(p.j * 7 + 1 + Math.floor(S.t * 9)) - .5) * s * dt;
          var x = p.x + ax - p.y * rot * dt, y = p.y + ay + p.x * rot * dt; var d = Math.hypot(x, y); if (d > .9) { x *= .9 / d; y *= .9 / d; } p.x = x; p.y = y; }
        b.wp.forEach(function (p, k) { p.j = k; walk(p, wv * 1.2); });
        b.sp.forEach(function (p) { if (p.d) walk(p, wv); });
      });
    }
    function down(x, y) {
      if (inB(FF, x, y)) { S.ff = !S.ff; return true; }
      var it = S.it;
      if (Math.hypot(x - it.cu.x, y - it.cu.y) < 54) { S.drag = 'cu'; S.ox = x - it.cu.x; S.oy = y - it.cu.y; return true; }
      if (Math.hypot(x - it.soil.x, y - it.soil.y) < 54) { S.drag = 'soil'; S.ox = x - it.soil.x; S.oy = y - it.soil.y; return true; }
      var r = it.rod, d = distSeg(x, y, r.x, r.y, r.x + 150, r.y - 120);
      if (S.rodIn >= 0) { var bx = BX[S.rodIn]; d = Math.min(d, distSeg(x, y, r.x, r.y, r.x + 40, r.y - 260)); }
      if (d < 34) { S.drag = 'rod'; S.ox = x - r.x; S.oy = y - r.y; S.lastP = [x, y, performance.now()]; return true; }
      for (var i = 0; i < 2; i++) if (Math.abs(x - BX[i]) < BW / 2 && y > BY - BH && y < BY) { S.sel = i; return true; }
      if (Math.hypot(x - LN.x, y - LN.y) < LN.r) { S.sel = 1 - S.sel; return true; }
      return false;
    }
    function distSeg(px, py, x1, y1, x2, y2) { var dx = x2 - x1, dy = y2 - y1, u = cl(((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy), 0, 1); return Math.hypot(px - x1 - u * dx, py - y1 - u * dy); }
    function move(x, y) {
      if (S.drag === 'cu' || S.drag === 'soil') { var p = S.it[S.drag]; p.x = cl(x - S.ox, 40, W - 40); p.y = cl(y - S.oy, 40, H - 40); }
      else if (S.drag === 'rod') {
        var r = S.it.rod; r.x = cl(x - S.ox, 20, W - 60); r.y = cl(y - S.oy, 60, H - 20);
        var i = inside(r.x, r.y); S.rodIn = i; if (i >= 0) S.sel = i;
        var now = performance.now();
        if (S.lastP) { var dtt = Math.max(.008, (now - S.lastP[2]) / 1000), v = Math.hypot(x - S.lastP[0], y - S.lastP[1]) / dtt; S.rodV = S.rodV * .7 + v * .3; }
        S.lastP = [x, y, now];
      }
    }
    function up() {
      if (S.drag === 'cu' || S.drag === 'soil') {
        var p = S.it[S.drag], i = over(p.x, p.y);
        if (i >= 0) {
          var b = B[i]; S.sel = i;
          if (S.drag === 'cu') { b.add++; b.solid += 1; if (b.add === 1) { b.timeA = 0; b.stirA = 0; } b.sat = b.sat && b.solid > .04; b.drops.push({ t: 0, k: 'cu' });
            log(nm(b) + ' · 황산 구리(Ⅱ) 한 숟가락 넣음 (' + b.add + '숟가락째)'); if (b.add > 9) say('숟가락은 충분히 넣었어요. 비교해 봐요.'); }
          else { b.soil = Math.min(3, b.soil + 1); b.susp = 1; b.soilWait = true; flags.soil = true; b.drops.push({ t: 0, k: 'soil' });
            log(nm(b) + ' · 흙 한 숟가락 넣음 · 물이 <b>뿌옇게</b> 흐려져요.'); }
        }
        p.x = HOME[S.drag].x; p.y = HOME[S.drag].y;
      } else if (S.drag === 'rod') {
        if (S.rodIn < 0) { S.it.rod.x = HOME.rod.x; S.it.rod.y = HOME.rod.y; }
        S.lastP = null;
      }
      S.drag = null;
    }
    function solColor(conc, a) { var k = cl(conc / 1.0, 0, 1.3); return 'rgba(' + Math.round(120 - 95 * Math.min(1, k)) + ',' + Math.round(180 - 70 * Math.min(1, k)) + ',' + Math.round(240 - 10 * Math.min(1, k)) + ',' + (a == null ? (.32 + .5 * Math.min(1, k)) : a) + ')'; }
    function drawBeaker(c, b) {
      var x = b.x, top = BY - BH * LV, f = .16, hL = (BY - top) * f, cU = b.du / (1 - f) / CAP * 1.6, cL = b.dl / f / CAP * 1.6;
      c.save(); c.beginPath(); c.rect(x - BW / 2 + 2, top, BW - 4, BY - top - 2); c.clip();
      c.fillStyle = solColor(cU); c.fillRect(x - BW / 2, top, BW, BY - hL * 1.8 - top);
      var g = c.createLinearGradient(0, BY - hL * 1.8, 0, BY); g.addColorStop(0, solColor(cU)); g.addColorStop(1, solColor(cL)); c.fillStyle = g; c.fillRect(x - BW / 2, BY - hL * 1.8, BW, hL * 1.8);
      c.fillStyle = 'rgba(210,240,255,.8)'; c.fillRect(x - BW / 2, top, BW, 3);
      if (b.soil > 0) {
        c.fillStyle = 'rgba(140,100,60,' + (.55 * b.susp * Math.min(1, b.soil / 2 + .4)) + ')'; c.fillRect(x - BW / 2, top, BW, BY - top);
        for (var i = 0; i < 40 * b.susp; i++) { var u = hash(i * 5 + b.i), v = (hash(i * 9 + 2) + S.t * .02 * (1 + 4 * b.stir)) % 1; c.fillStyle = 'rgba(110,80,45,.8)'; c.beginPath(); c.arc(x - BW / 2 + 10 + u * (BW - 20), top + 8 + v * (BY - top - 20), 2 + 2 * hash(i), 0, TAU); c.fill(); }
        c.fillStyle = '#6b4b2e'; var sh = 4 + 9 * b.soil * (1 - b.susp); c.fillRect(x - BW / 2, BY - sh, BW, sh);
      }
      pile(c, x, BY - (b.soil > 0 ? 4 + 9 * b.soil * (1 - b.susp) : 0), BW - 40, b.solid / 2.2, 'cu', b.i * 31 + 1);
      if (b.stir > .05) { c.strokeStyle = 'rgba(255,255,255,' + (.25 + .4 * b.stir) + ')'; c.lineWidth = 2.5; for (var k = 0; k < 3; k++) { var a = S.t * 6 * b.stir + k * 2.1; c.beginPath(); c.ellipse(x, top + 40 + k * 38, 70 - k * 8, 10, 0, a, a + 2.6); c.stroke(); } }
      b.drops.forEach(function (d) { for (var j = 0; j < 9; j++) { var px = x - 20 + j * 5 + Math.sin(j * 3) * 6, py = top - 140 + d.t * (BY - top + 120) * (1 + j * .02); if (py > BY - 8) continue; if (d.k === 'cu') { c.fillStyle = '#2f86f0'; c.fillRect(px, py, 6, 4); } else { c.fillStyle = '#7a5634'; c.beginPath(); c.arc(px, py, 3, 0, TAU); c.fill(); } } });
      c.restore();
      beakerGlass(c, x, BY, BW, BH);
      if (S.sel === b.i) { c.strokeStyle = 'rgba(255,214,10,.55)'; c.lineWidth = 3; c.setLineDash([8, 8]); rr(c, x - BW / 2 - 16, BY - BH - 22, BW + 32, BH + 34, 16); c.stroke(); c.setLineDash([]); }
      txt(c, b.n + ' 비커', x, BY + 32, '#e8eef6', 21, 'center', 800);
      var put = (b.add ? '황산 구리(Ⅱ) ' + b.add + '숟가락' : '') + (b.add && b.soil ? ' · ' : '') + (b.soil ? '흙 ' + b.soil + '숟가락' : '');
      if (put) txt(c, put, x, BY + 58, '#c7d2e0', b.add && b.soil ? 13 : 15, 'center', 700);
    }
    function drawLens(c) {
      var b = B[S.sel], L = LN;
      c.save(); c.beginPath(); c.arc(L.x, L.y, L.r, 0, TAU); c.fillStyle = '#0a1622'; c.fill(); c.clip();
      var conc = dis(b) / CAP; c.fillStyle = 'rgba(40,110,210,' + (.06 + .18 * conc) + ')'; c.fillRect(L.x - L.r, L.y - L.r, 2 * L.r, 2 * L.r);
      var k = L.r * .98;
      b.wp.forEach(function (p) { c.strokeStyle = 'rgba(190,225,255,.85)'; c.lineWidth = 2; c.beginPath(); c.arc(L.x + p.x * k, L.y + p.y * k, 6, 0, TAU); c.stroke(); });
      b.sp.forEach(function (p, i) {
        var q = p.d ? p : latPos(i); var px = L.x + q.x * k, py = L.y + q.y * k;
        c.fillStyle = '#2f86f0'; c.strokeStyle = '#bfe0ff'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(px, py - 9); c.lineTo(px + 8, py); c.lineTo(px, py + 9); c.lineTo(px - 8, py); c.closePath(); c.fill(); c.stroke();
      });
      if (b.soil > 0) { var sy = L.y - L.r * .2 + L.r * .95 * (1 - b.susp); c.fillStyle = '#7a5634'; c.beginPath(); for (var j = 0; j <= 12; j++) { var a = j / 12 * TAU, rad = 62 * (.8 + .2 * hash(j + 7)); if (j) c.lineTo(L.x - 40 + Math.cos(a) * rad, sy + Math.sin(a) * rad * .7); else c.moveTo(L.x - 40 + Math.cos(a) * rad, sy + Math.sin(a) * rad * .7); } c.fill();
        txt(c, '흙 알갱이', L.x - 40, sy + 6, '#f1e2cf', 17, 'center', 800); }
      c.restore();
      c.strokeStyle = '#d7dde6'; c.lineWidth = 8; c.beginPath(); c.arc(L.x, L.y, L.r, 0, TAU); c.stroke();
      c.strokeStyle = '#8c96a3'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(L.x - L.r * .72, L.y + L.r * .72); c.lineTo(L.x - L.r * 1.02, L.y + L.r * 1.02); c.stroke();
      tagBox(c, b.n + ' 비커 속 입자 모형 (확대·과장)', L.x, L.y - L.r - 16, '#ffd60a', 17);
      txt(c, '○ 물  ◆ 황산 구리(Ⅱ)', L.x, L.y + L.r + 34, '#c7d2e0', 16, 'center', 700);
    }
    function draw(c) {
      bench(c, W, H, BY);
      tagBox(c, '두 비커 모두 물 50 g · 20 °C', 535, 40, '#c7d2e0', 18);
      /* 도구 자리 */
      c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, 14, 120, 210, 470, 16); c.fill();
      txt(c, '황산 구리(Ⅱ)', 118, 256, '#9fd3ff', 17, 'center', 800); txt(c, '흙', 118, 416, '#d9b48a', 17, 'center', 800); txt(c, '유리 막대', 140, 578, '#e8eef6', 17, 'center', 800);
      B.forEach(function (b) { drawBeaker(c, b); });
      drawLens(c);
      btn(c, FF, S.ff ? '빨리 감기 켬' : '빨리 감기', S.ff, 20);
      /* 끌 수 있는 도구 (맨 위에 그림) */
      var r = S.it.rod;
      if (S.rodIn >= 0 || S.drag === 'rod') { var bx = S.rodIn >= 0 ? r.x : r.x; rod(c, r.x, r.y, r.x + 30 + Math.sin(S.t * 8) * 4 * B[Math.max(0, S.rodIn)].stir, r.y - 270); }
      else rod(c, r.x, r.y, r.x + 150, r.y - 120);
      spoon(c, S.it.soil.x, S.it.soil.y, 'soil'); spoon(c, S.it.cu.x, S.it.cu.y, 'cu');
      if (!B[0].add && !B[1].add && !B[0].soil && !B[1].soil && !S.drag) txt(c, '숟가락·막대를 끌어 보세요', 118, 108, '#ffd60a', 17, 'center', 700);
      if (S.msgT > 0) tagBox(c, S.msg, 560, 600, '#ffb4a8', 19);
      txt(c, '크기·시간은 실제와 달라요', LN.x, 545, 'rgba(255,255,255,.55)', 15, 'center', 600);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: (flags.sat ? 1 : 0) + (flags.soil ? 1 : 0), sat: flags.sat, soil: flags.soil, stirred: flags.stirred, still: flags.still }; }   /* n: 포화까지 넣기·흙 넣기 중 한 수(학생 태블릿은 n 만 보냄) */ };
  }

  /* =====================================================================
     고체가 생기기 시작하는 온도 (지도서 탐구 · 질산 칼륨 / 붕산)
     ===================================================================== */
  function createCool() {
    var W = 1120, H = 760, BY = 690, TH = 210, TW = 42;
    var HOMEX = [64, 156, 248, 340], HOMEY = 370;
    var BATH = { x: 582, y: 610, w: 230, h: 230 }, BSLOT = [524, 562, 602, 640];
    var RACK = { x0: 724, x1: 1104, y0: 150, y1: 470 }, RSLOT = [774, 866, 958, 1050], RY = 450;
    var FF = { x: 442, y: 20, w: 200, h: 52 };
    var CP = { x: 16, y: 476, w: 420, h: 212 };   /* (라) 정하기 칸 */
    var CB = { wm: { x: 140, y: 512, w: 54, h: 48 }, wp: { x: 300, y: 512, w: 54, h: 48 }, mm: { x: 140, y: 568, w: 54, h: 48 }, mp: { x: 300, y: 568, w: 54, h: 48 }, sw: { x: 30, y: 626, w: 390, h: 50 } };
    var S, Tb, logs = [];
    function mk(i, id, sol, w, m) { var t = { i: i, id: id, sol: sol, w: w, m: m, T: 20, pos: 'home', x: HOMEX[i], y: HOMEY, slot: -1, hot: false, msd: null, miss: false, never: false, stuck: false, done: false };
      t.dis = Math.min(m, sol0(t, 20)); return t; }
    function sol0(t, T) { return SOLT[t.sol] ? sol(t.sol, T) * t.w / 100 : 0; }
    function reset() {
      S = { drag: null, press: null, ox: 0, oy: 0, t: 0, ff: false, msg: '', msgT: 0 };
      Tb = [mk(0, '가', '질산 칼륨', 10, 5), mk(1, '나', '질산 칼륨', 10, 10), mk(2, '다', '질산 칼륨', 20, 10), mk(3, '라', '질산 칼륨', 10, 8)];
    }
    reset();
    function say(s) { S.msg = s; S.msgT = 3.6; }
    function log(s) { logs.push(s); }
    function desc(t) { return '(' + t.id + ') 물 ' + t.w + ' g + ' + t.sol + ' ' + t.m + ' g'; }
    function solid(t) { return Math.max(0, t.m - t.dis); }
    function used(arr, k) { return Tb.some(function (t) { return t.pos === arr && t.slot === k; }); }
    function place(t, where) {
      if (where === 'bath') { var k = -1; for (var j = 0; j < 4; j++) if (!used('bath', j)) { k = j; break; } if (k < 0) return false; t.pos = 'bath'; t.slot = k; t.x = BSLOT[k]; t.y = BATH.y - 22; return true; }
      if (where === 'rack') { var best = -1, bd = 1e9; for (var j2 = 0; j2 < 4; j2++) if (!used('rack', j2)) { var d = Math.abs(t.x - RSLOT[j2]); if (d < bd) { bd = d; best = j2; } } if (best < 0) return false; t.pos = 'rack'; t.slot = best; t.x = RSLOT[best]; t.y = RY; return true; }
      t.pos = 'home'; t.slot = -1; t.x = HOMEX[t.i]; t.y = HOMEY; return true;
    }
    function step(dt) {
      var sp = S.ff ? 4 : 1; dt *= sp; S.t += dt; if (S.msgT > 0) S.msgT -= dt / sp;
      Tb.forEach(function (t) {
        var env = t.pos === 'bath' ? 90 : 20, tau = t.pos === 'bath' ? 4.5 : 15;
        t.T += (env - t.T) * Math.min(1, dt / tau);
        var cap = sol0(t, t.T), sd = solid(t);
        if (t.dis < cap && sd > 0) t.dis = Math.min(t.m, t.dis + Math.min(sd, (cap - t.dis), dt * (.6 + .25 * t.m)));
        else if (t.dis > cap) t.dis = Math.max(cap, t.dis - dt * (.8 + .3 * t.m));
        if (t.dis > t.m) t.dis = t.m;
        sd = solid(t);
        if (sd < .004 && !t.hot) { t.hot = true; t.miss = false; t.never = false; if (t.pos === 'bath') log(desc(t) + ' · 물중탕에서 <b>모두 녹았어요</b>.'); }
        if (t.pos === 'bath' && t.T > 88.5 && sd > .02 && !t.stuck) { t.stuck = true; log(desc(t) + ' · 물중탕(약 90 °C)에서도 다 녹지 않아요.'); say('(' + t.id + ')는 물중탕에서도 다 녹지 않아요. 양을 줄여 봐요.'); }
        if (t.pos === 'rack' && t.hot && t.msd == null && !t.miss) {
          var ts = tsat(t.sol, t.m / t.w * 100);
          if (sd > .02 && t.T < ts - 6) { t.miss = true; log(desc(t) + ' · 고체가 이미 많이 생겼어요. 처음 생긴 순간을 놓쳤어요 → 물중탕에서 다시 녹여요.'); say('흰색 고체가 생기기 시작한 순간을 놓쳤어요. 다시 녹여 재요.'); }
          if (sd < .02 && t.T < 20.6 && !t.never) { t.never = true; log(desc(t) + ' · 20 °C까지 식혀도 고체가 생기지 않았어요.'); }
        }
        if (t.pos === 'bath' && t.miss) { t.miss = false; t.hot = false; }
        if (t.pos === 'bath' && t.msd != null && solid(t) < .004) { /* 다시 재기 가능 */ }
      });
    }
    function tubeAt(x, y) { for (var i = Tb.length - 1; i >= 0; i--) { var t = Tb[i]; if (Math.abs(x - t.x) < TW / 2 + 14 && y > t.y - TH - 10 && y < t.y + 10) return t; } return null; }
    function down(x, y) {
      if (inB(FF, x, y)) { S.ff = !S.ff; return true; }
      var t4 = Tb[3];
      if (t4.pos === 'home') {
        var hit = null; for (var k in CB) if (inB(CB[k], x, y)) hit = k;
        if (hit) {
          if (hit === 'wm') t4.w = Math.max(5, t4.w - 5); if (hit === 'wp') t4.w = Math.min(20, t4.w + 5);
          if (hit === 'mm') t4.m = Math.max(1, t4.m - 1); if (hit === 'mp') t4.m = Math.min(20, t4.m + 1);
          if (hit === 'sw') { t4.sol = t4.sol === '질산 칼륨' ? '붕산' : '질산 칼륨'; if (t4.sol === '붕산') t4.m = Math.min(t4.m, 3); }
          t4.T = 20; t4.hot = false; t4.msd = null; t4.miss = false; t4.never = false; t4.stuck = false; t4.dis = Math.min(t4.m, sol0(t4, 20));
          return true;
        }
      }
      var t = tubeAt(x, y); if (!t) return false;
      S.press = { t: t, x: x, y: y, moved: false }; S.ox = x - t.x; S.oy = y - t.y; return true;
    }
    function move(x, y) {
      var p = S.press; if (!p) return;
      if (!p.moved && Math.hypot(x - p.x, y - p.y) > 12) { p.moved = true; S.drag = p.t; p.t.pos = 'drag'; p.t.slot = -1; }
      if (S.drag) { S.drag.x = cl(x - S.ox, 30, W - 30); S.drag.y = cl(y - S.oy, TH + 20, BY); }
    }
    function up() {
      var p = S.press; S.press = null; if (!p) return;
      var t = p.t;
      if (!p.moved) {   /* 눌렀음: 식히는 곳에서만 「고체가 보여요」 기록 */
        if (t.pos !== 'rack') { say('물중탕에서 모두 녹인 뒤 식히는 곳으로 옮겨요.'); return; }
        if (!t.hot) { say('먼저 물중탕에서 모두 녹여요.'); return; }
        if (t.msd != null) { say('(' + t.id + ')는 이미 기록했어요. 다시 재려면 물중탕에 넣어요.'); return; }
        if (t.miss) { say('물중탕에서 다시 녹인 뒤 재요.'); return; }
        if (solid(t) < .012) { say('아직 흰색 고체가 보이지 않아요. 계속 지켜봐요.'); return; }
        t.msd = Math.round(t.T); t.done = true;
        log('<b>' + desc(t) + ' · 고체가 생기기 시작한 온도 ' + t.msd + ' °C</b>');
        return;
      }
      S.drag = null;
      if (Math.abs(t.x - BATH.x) < BATH.w / 2 + 20 && t.y > BATH.y - BATH.h - 60 && t.y < BATH.y + 40) {
        if (!place(t, 'bath')) { say('물중탕이 꽉 찼어요.'); place(t, 'home'); }
        else { t.hot = solid(t) < .004 && t.hot; if (t.msd != null) { t.msd = null; } t.miss = false; t.never = false; }
        return;
      }
      if (t.x > RACK.x0 - 30 && t.y > RACK.y0 && t.y < BY + 10) {
        if (!place(t, 'rack')) { say('식히는 곳이 꽉 찼어요.'); place(t, 'home'); return; }
        if (!t.hot) say('(' + t.id + ')는 아직 다 녹지 않았어요. 물중탕에서 모두 녹여요.');
        return;
      }
      place(t, 'home');
      if (t.i === 3) { t.T = Math.min(t.T, 90); }
    }
    function drawTube(c, t) {
      var lv = .2 + .032 * t.w, sd = solid(t), cry = t.hot && sd > .012 ? sd / Math.max(1, t.m) * 2.2 : 0, pileAmt = t.hot ? 0 : sd / Math.max(2, t.m) * 1.3;
      if (t.hot && sd > .012) pileAmt = Math.min(.5, sd / Math.max(1, t.m) * .9);
      tube(c, t.x, t.y, TH, TW, lv, { solid: pileAmt, cry: cry, t: S.t, seed: t.i * 17 + 3 });
      if (t.pos === 'bath' || t.pos === 'rack' || (t.pos === 'drag' && Math.abs(t.T - 20) > .5)) {
        c.strokeStyle = '#d5dbe3'; c.lineWidth = 4; c.beginPath(); c.moveTo(t.x + 8, t.y - TH - 26); c.lineTo(t.x + 8, t.y - 24); c.stroke();
        c.fillStyle = '#ff6b6b'; c.beginPath(); c.arc(t.x + 8, t.y - 22, 5, 0, TAU); c.fill();
        tagBox(c, Math.round(t.T) + ' °C', t.x, t.y - TH - 38, t.pos === 'rack' ? '#7cf29a' : '#ffb06b', 18);
      }
      var lab = '(' + t.id + ')';
      txt(c, lab, t.x, t.y + 28, t.msd != null ? '#7cf29a' : '#e8eef6', 20, 'center', 800);
    }
    function draw(c) {
      bench(c, W, H, BY);
      /* 왼쪽: 시험관대 · 담은 양 */
      c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, 14, 96, 420, 368, 16); c.fill();
      txt(c, '시험관대', 30, 128, '#c7d2e0', 18, 'left', 800);
      c.fillStyle = '#5c4632'; c.fillRect(24, HOMEY - 70, 400, 12); c.fillRect(24, HOMEY + 2, 400, 12);
      Tb.forEach(function (t, i) { if (i < 3) { txt(c, '물 ' + t.w + ' g', HOMEX[i], HOMEY + 50, '#c7d2e0', 14, 'center', 700); txt(c, '질산 칼륨', HOMEX[i], HOMEY + 68, '#c7d2e0', 13, 'center', 700); txt(c, t.m + ' g', HOMEX[i], HOMEY + 86, '#c7d2e0', 14, 'center', 700); } });
      /* (라) 정하기 */
      var t4 = Tb[3];
      c.fillStyle = 'rgba(255,214,10,.08)'; rr(c, CP.x, CP.y, CP.w, CP.h, 14); c.fill(); c.strokeStyle = 'rgba(255,214,10,.35)'; c.lineWidth = 2; c.stroke();
      txt(c, '(라) 내가 정해요', CP.x + 14, CP.y + 26, '#ffd60a', 17, 'left', 800);
      var on = t4.pos === 'home';
      txt(c, '물', 40, 544, '#e8eef6', 19, 'left', 800); btn(c, CB.wm, '−', false, 26); txt(c, t4.w + ' g', 247, 544, '#fff', 22, 'center', 800); btn(c, CB.wp, '+', false, 26);
      txt(c, '용질', 40, 600, '#e8eef6', 19, 'left', 800); btn(c, CB.mm, '−', false, 26); txt(c, t4.m + ' g', 247, 600, '#fff', 22, 'center', 800); btn(c, CB.mp, '+', false, 26);
      btn(c, CB.sw, '용질: ' + t4.sol + ' (눌러 바꾸기)', false, 17);
      if (!on) { c.fillStyle = 'rgba(12,20,32,.95)'; rr(c, CP.x, CP.y + 34, CP.w, CP.h - 34, 12); c.fill(); txt(c, '(라) 시험관을 시험관대로', CP.x + CP.w / 2, CP.y + 112, '#c7d2e0', 18, 'center', 700); txt(c, '돌려놓으면 바꿀 수 있어요', CP.x + CP.w / 2, CP.y + 138, '#c7d2e0', 18, 'center', 700); } /* 아래 물·용질 줄이 비쳐 글자와 겹쳐 보이지 않게 거의 가림 (2026-12-21) */
      /* 가운데: 물중탕 */
      heater(c, BATH.x, BATH.y + 22, BATH.w + 30, true);
      c.save(); c.beginPath(); c.rect(BATH.x - BATH.w / 2 + 3, BATH.y - BATH.h * .7, BATH.w - 6, BATH.h * .7); c.clip();
      c.fillStyle = 'rgba(90,160,240,.32)'; c.fillRect(BATH.x - BATH.w / 2, BATH.y - BATH.h * .7, BATH.w, BATH.h);
      for (var i = 0; i < 10; i++) { var ph = (S.t * .5 + i * .37) % 1; c.strokeStyle = 'rgba(230,245,255,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(BATH.x - 100 + (i * 23) % 200, BATH.y - 6 - ph * BATH.h * .6, 3, 0, TAU); c.stroke(); }
      c.restore();
      beakerGlass(c, BATH.x, BATH.y, BATH.w, BATH.h);
      txt(c, '물중탕 · 약 90 °C', BATH.x - 20, BATH.y + 64, '#ffd2b0', 17, 'center', 800);
      /* 오른쪽: 식히는 곳 (뒤에 검은 종이) */
      c.fillStyle = '#050608'; rr(c, RACK.x0, RACK.y0, RACK.x1 - RACK.x0, RACK.y1 - RACK.y0, 12); c.fill();
      txt(c, '식히는 곳 · 뒤에 검은 종이', (RACK.x0 + RACK.x1) / 2, RACK.y0 - 50, '#9fd3ff', 19, 'center', 800);
      c.fillStyle = '#5c4632'; c.fillRect(RACK.x0 + 4, RY - 70, RACK.x1 - RACK.x0 - 8, 12);
      /* 기록표 */
      c.fillStyle = 'rgba(8,14,24,.85)'; rr(c, RACK.x0, 520, RACK.x1 - RACK.x0, 160, 14); c.fill();
      txt(c, '고체가 생기기 시작한 온도', RACK.x0 + 14, 548, '#ffd60a', 17, 'left', 800);
      Tb.forEach(function (t, i) { var xx = RACK.x0 + 14 + (i % 2) * 190, yy = 586 + Math.floor(i / 2) * 44; txt(c, '(' + t.id + ')', xx, yy, '#c7d2e0', 19, 'left', 800); txt(c, t.msd != null ? t.msd + ' °C' : '—', xx + 168, yy, t.msd != null ? '#7cf29a' : 'rgba(255,255,255,.35)', 21, 'right', 800); });
      btn(c, FF, S.ff ? '빨리 감기 켬' : '빨리 감기', S.ff, 19);
      Tb.forEach(function (t) { if (t !== S.drag) drawTube(c, t); }); if (S.drag) drawTube(c, S.drag);
      if (Tb.every(function (t) { return t.pos === 'home'; }) && Tb.every(function (t) { return !t.hot && t.msd == null; })) tagBox(c, '시험관을 물중탕에 넣어요', 580, 118, '#ffd60a', 16);
      else if (Tb.some(function (t) { return t.pos === 'rack' && t.hot && t.msd == null && !t.miss; })) tagBox(c, '흰색 고체가 보이면 그 시험관을 눌러요', (RACK.x0 + RACK.x1) / 2, RACK.y0 - 14, '#ffd60a', 17);
      if (S.msgT > 0) tagBox(c, S.msg, 560, 720, '#ffb4a8', 18);
      txt(c, '시간은 빠르게 · 1기압', W - 14, H - 12, 'rgba(255,255,255,.5)', 15, 'right', 600);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: Tb.slice(0, 3).filter(function (t) { return t.msd != null; }).length }; } };
  }

  /* =====================================================================
     용해도 곡선 그리기 (가상 실험 · 물 100 g)
     ===================================================================== */
  var CURVE_ORDER = ['질산 칼륨', '질산 나트륨', '염화 나트륨', '붕산'];
  var EXCESS = { '질산 칼륨': 185, '질산 나트륨': 172, '염화 나트륨': 46, '붕산': 25 };
  /* 그래프 틀 (T 0~80 °C, 0~180 g) */
  function axes(c, G, opt) {
    opt = opt || {};
    var X = function (T) { return G.x0 + (G.x1 - G.x0) * T / G.tmax; }, Y = function (m) { return G.y1 - (G.y1 - G.y0) * m / G.mmax; };
    c.fillStyle = 'rgba(8,14,24,.88)'; rr(c, G.x0 - 74, G.y0 - 56, G.x1 - G.x0 + 100, G.y1 - G.y0 + 124, 16); c.fill();
    for (var m = 0; m <= G.mmax; m += G.mstep) { c.strokeStyle = m ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.6)'; c.lineWidth = m ? 1 : 2; c.beginPath(); c.moveTo(G.x0, Y(m)); c.lineTo(G.x1, Y(m)); c.stroke(); txt(c, '' + m, G.x0 - 8, Y(m) + 6, '#aeb8c6', opt.fs || 16, 'right', 600); }
    for (var T = 0; T <= G.tmax; T += G.tstep) { c.strokeStyle = T ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.6)'; c.lineWidth = T ? 1 : 2; c.beginPath(); c.moveTo(X(T), G.y0); c.lineTo(X(T), G.y1); c.stroke(); txt(c, '' + T, X(T), G.y1 + 22, '#aeb8c6', opt.fs || 16, 'center', 600); }
    txt(c, '용해도 (g/물 100 g)', G.x0 - 64, G.y0 - 28, '#c7d2e0', opt.fs || 17, 'left', 700);
    txt(c, '온도 (°C)', G.x1, G.y1 + 50, '#c7d2e0', opt.fs || 17, 'right', 700);
    return { X: X, Y: Y };
  }
  function curve(c, A, n, t0, t1, lw) {
    var s = STYLE[n]; c.save(); c.strokeStyle = s.col; c.lineWidth = lw || 4; c.setLineDash(s.dash); c.lineJoin = 'round'; c.beginPath();
    for (var T = t0, k = 0; T <= t1 + 1e-6; T += .5, k++) { var x = A.X(T), y = A.Y(sol(n, T)); if (k) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); c.restore();
  }
  function createCurve() {
    var W = 1120, H = 760, BY = 640;
    var G = { x0: 104, x1: 664, y0: 70, y1: 600, tmax: 80, mmax: 180, tstep: 10, mstep: 20 };
    var BK = { x: 905, y: 560, w: 200, h: 230 }, HD = { y: 676 };
    var CARD = CURVE_ORDER.map(function (n, i) { return { n: n, x: 724 + (i % 2) * 192, y: 24 + Math.floor(i / 2) * 62, w: 182, h: 52 }; });
    var CMP = { x: 724, y: 664, w: 376, h: 52 };
    var S, logs = [], seen, cmp;
    function reset() { S = { sub: null, T: 20, dis: 0, drag: null, dragCard: null, cx: 0, cy: 0, t: 0, crys: 0, moved: false, msg: '', msgT: 0, lastLogT: null };
      seen = {}; CURVE_ORDER.forEach(function (n) { seen[n] = []; }); cmp = false; }
    reset();
    function say(s) { S.msg = s; S.msgT = 3.2; }
    var A = { X: function (T) { return G.x0 + (G.x1 - G.x0) * T / G.tmax; }, Y: function (m) { return G.y1 - (G.y1 - G.y0) * m / G.mmax; } };
    function span(n) { var a = seen[n]; if (!a.length) return 0; return Math.max.apply(null, a) - Math.min.apply(null, a); }
    function ready() { return CURVE_ORDER.filter(function (n) { return span(n) >= 30; }).length >= 2; }
    function mark(T) { var n = S.sub, k = Math.round(T); if (seen[n].indexOf(k) < 0) seen[n].push(k); }
    function step(dt) {
      S.t += dt; if (S.msgT > 0) S.msgT -= dt;
      if (!S.sub) return;
      var cap = Math.min(EXCESS[S.sub], sol(S.sub, S.T)), prev = S.dis;
      S.dis += (cap - S.dis) * Math.min(1, dt * 3.5);
      if (S.dis < prev - .01) S.crys = Math.min(1, S.crys + (prev - S.dis) / 12); else S.crys = Math.max(0, S.crys - dt * .25);
    }
    function down(x, y) {
      if (cmp === false && ready() && inB(CMP, x, y)) { cmp = true; logs.push('<b>곡선 비교</b> · 네 물질의 용해도 곡선(자료값)을 함께 보았어요.'); return true; }
      for (var i = 0; i < CARD.length; i++) if (inB(CARD[i], x, y)) { S.dragCard = CARD[i]; S.cx = x; S.cy = y; return true; }
      var hx = A.X(S.T);
      if (Math.abs(x - hx) < 40 && Math.abs(y - HD.y) < 36) { if (!S.sub) { say('먼저 물질 카드를 끌어 비커에 넣어요.'); return true; } S.drag = 'T'; S.moved = false; return true; }
      if (S.sub && y > G.y0 && y < G.y1 + 30 && x > G.x0 && x < G.x1) { S.drag = 'T'; S.moved = true; S.T = cl((x - G.x0) / (G.x1 - G.x0) * G.tmax, 0, 80); mark(S.T); return true; }
      return false;
    }
    function move(x, y) {
      if (S.dragCard) { S.cx = x; S.cy = y; return; }
      if (S.drag === 'T') { var T = cl((x - G.x0) / (G.x1 - G.x0) * G.tmax, 0, 80); if (Math.abs(T - S.T) > .2) S.moved = true; var a = S.T, b = T, st = a < b ? 1 : -1; for (var k = Math.round(a); k !== Math.round(b); k += st) mark(k); S.T = T; mark(T); }
    }
    function up() {
      if (S.dragCard) {
        var d = S.dragCard; S.dragCard = null;
        if (Math.abs(S.cx - BK.x) < BK.w / 2 + 30 && S.cy > BK.y - BK.h - 60 && S.cy < BK.y + 20) {
          S.sub = d.n; S.dis = Math.min(EXCESS[d.n], sol(d.n, S.T)); S.crys = 0; mark(S.T);
          logs.push('<b>' + d.n + '</b>을 물 100 g에 다 녹지 않을 만큼 넣었어요 · ' + Math.round(S.T) + ' °C에서 ' + fmtG(sol(d.n, S.T)) + ' g 녹아요');
        }
        return;
      }
      if (S.drag === 'T' && S.sub && S.moved) { var T = Math.round(S.T); if (S.lastLogT !== S.sub + T) { S.lastLogT = S.sub + T; logs.push(S.sub + ' · ' + T + ' °C · 물 100 g에 최대 <b>' + fmtG(sol(S.sub, T)) + ' g</b>'); } }
      S.drag = null;
    }
    function fmtG(v) { return v < 20 ? (Math.round(v * 10) / 10).toFixed(1) : '' + Math.round(v); }
    function draw(c) {
      bench(c, W, H, BY + 64);
      axes(c, G);
      if (cmp) { CURVE_ORDER.forEach(function (n) { c.save(); c.globalAlpha = .45; curve(c, A, n, 0, 80, 3); c.restore(); var s = STYLE[n], at = { '질산 칼륨': [55, 155], '질산 나트륨': [20, 70], '염화 나트륨': [12, 47], '붕산': [60, 23] }[n]; tagBoxL(c, s.mk + ' ' + n, A.X(at[0]), A.Y(at[1]), s.col); }); }
      /* 내가 지나간 온도 범위의 곡선 */
      CURVE_ORDER.forEach(function (n) {
        var a = seen[n].slice().sort(function (p, q) { return p - q; }); if (!a.length) return;
        var s = STYLE[n], segs = [], st = a[0], pv = a[0];
        for (var i = 1; i <= a.length; i++) { if (i === a.length || a[i] > pv + 1) { segs.push([st, pv]); if (i < a.length) st = a[i]; } if (i < a.length) pv = a[i]; }
        segs.forEach(function (g) { if (g[1] > g[0]) curve(c, A, n, g[0], g[1], 5); else { c.fillStyle = s.col; c.beginPath(); c.arc(A.X(g[0]), A.Y(sol(n, g[0])), 4, 0, TAU); c.fill(); } });
        if (!cmp && span(n) >= 8) { var Te = a[a.length - 1]; tagBoxL(c, s.mk + ' ' + n, A.X(Te), A.Y(sol(n, Te)) - 16, s.col); }
      });
      /* 지금 점 */
      if (S.sub) { var s2 = STYLE[S.sub], px = A.X(S.T), py = A.Y(S.dis);
        c.strokeStyle = 'rgba(255,255,255,.4)'; c.setLineDash([5, 6]); c.lineWidth = 2; c.beginPath(); c.moveTo(px, G.y1); c.lineTo(px, py); c.lineTo(G.x0, py); c.stroke(); c.setLineDash([]);
        mk(c, s2.mk, px, py, s2.col, 13); }
      /* 온도 손잡이 */
      var hx = A.X(S.T); c.fillStyle = S.sub ? '#ffd60a' : 'rgba(255,214,10,.45)'; c.beginPath(); c.moveTo(hx, HD.y - 20); c.lineTo(hx + 22, HD.y + 16); c.lineTo(hx - 22, HD.y + 16); c.closePath(); c.fill();
      txt(c, '온도 손잡이 ◀ ▶', hx + 30 > G.x1 - 120 ? hx - 30 : hx + 30, HD.y + 12, '#ffd60a', 16, hx + 30 > G.x1 - 120 ? 'right' : 'left', 800);
      /* 오른쪽: 물질 카드 · 비커 */
      CARD.forEach(function (d) { var on = S.sub === d.n; c.fillStyle = on ? 'rgba(10,132,255,.35)' : 'rgba(255,255,255,.08)'; rr(c, d.x, d.y, d.w, d.h, 12); c.fill(); c.strokeStyle = STYLE[d.n].col; c.lineWidth = on ? 3 : 1.5; c.stroke();
        txt(c, STYLE[d.n].mk + ' ' + d.n, d.x + d.w / 2, d.y + 34, '#fff', 18, 'center', 800); });
      heater(c, BK.x, BK.y + 14, BK.w + 40, S.sub && S.T > 21);
      c.save(); c.beginPath(); c.rect(BK.x - BK.w / 2 + 3, BK.y - BK.h * .6, BK.w - 6, BK.h * .6 - 2); c.clip();
      c.fillStyle = 'rgba(120,180,240,.36)'; c.fillRect(BK.x - BK.w / 2, BK.y - BK.h * .6, BK.w, BK.h);
      if (S.sub) { var left = Math.max(0, EXCESS[S.sub] - S.dis); pile(c, BK.x, BK.y - 2, BK.w - 30, left / EXCESS[S.sub] * 1.4, 'wh', 5);
        if (S.crys > .01) needles(c, BK.x - BK.w / 2 + 12, BK.x + BK.w / 2 - 12, BK.y - BK.h * .6 + 10, BK.y - 14, Math.round(30 * S.crys), S.t, 7); }
      c.restore();
      beakerGlass(c, BK.x, BK.y, BK.w, BK.h);
      txt(c, '물 100 g', BK.x, BK.y - BK.h - 18, '#c7d2e0', 18, 'center', 800);
      if (S.dragCard) { var d2 = S.dragCard; c.globalAlpha = .9; c.fillStyle = 'rgba(10,132,255,.5)'; rr(c, S.cx - 91, S.cy - 26, 182, 52, 12); c.fill(); txt(c, STYLE[d2.n].mk + ' ' + d2.n, S.cx, S.cy + 8, '#fff', 18, 'center', 800); c.globalAlpha = 1; }
      c.fillStyle = 'rgba(8,14,24,.85)'; rr(c, 724, 150, 376, 120, 14); c.fill();
      if (S.sub) { txt(c, S.sub, 740, 184, STYLE[S.sub].col, 20, 'left', 800); txt(c, '온도 ' + Math.round(S.T) + ' °C', 740, 220, '#fff', 20, 'left', 800); txt(c, '녹은 양 ' + fmtG(S.dis) + ' g', 1084, 220, '#7cf29a', 21, 'right', 800);
        txt(c, '바닥에 남은 고체 있음', 740, 254, '#c7d2e0', 16, 'left', 700); if (S.crys > .05) txt(c, '새로 생기는 고체!', 1084, 254, '#ffd60a', 16, 'right', 800); }
      else txt(c, '물질 카드를 끌어 비커에 넣어요', 912, 216, '#ffd60a', 18, 'center', 800);
      if (ready() && !cmp) btn(c, CMP, '곡선 비교하기', false, 20);
      if (S.msgT > 0) tagBox(c, S.msg, 384, 40, '#ffb4a8', 18);
      txt(c, '가상 실험 · 용해도는 대략적인 자료값', W - 14, H - 12, 'rgba(255,255,255,.5)', 15, 'right', 600);
    }
    function tagBoxL(c, s, x, y, col) { c.font = '800 17px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 20; x = cl(x, G.x0 + w / 2, G.x1 - w / 2); y = cl(y, G.y0 + 10, G.y1 - 6); c.fillStyle = 'rgba(8,12,20,.9)'; rr(c, x - w / 2, y - 18, w, 26, 8); c.fill(); txt(c, s, x, y + 1, col, 17, 'center', 800); }
    function mk(c, k, x, y, col, r) { c.fillStyle = col; c.strokeStyle = '#0b1320'; c.lineWidth = 3; c.beginPath();
      if (k === '■') c.rect(x - r, y - r, 2 * r, 2 * r); else if (k === '▲') { c.moveTo(x, y - r * 1.2); c.lineTo(x + r * 1.1, y + r * .8); c.lineTo(x - r * 1.1, y + r * .8); c.closePath(); }
      else if (k === '◆') { c.moveTo(x, y - r * 1.3); c.lineTo(x + r, y); c.lineTo(x, y + r * 1.3); c.lineTo(x - r, y); c.closePath(); } else c.arc(x, y, r, 0, TAU);
      c.fill(); c.stroke(); }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: CURVE_ORDER.filter(function (n) { return span(n) >= 30; }).length }; } };
  }

  window.PR2 = { createStir: createStir, createCool: createCool, createCurve: createCurve,
    SOLT: SOLT, sol: sol, tsat: tsat, STYLE: STYLE, axes: axes, curve: curve,
    bench: bench, beakerGlass: beakerGlass, pile: pile, needles: needles, spoon: spoon, rod: rod, heater: heater, tube: tube };
})();
