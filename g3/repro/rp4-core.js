/* 생식과 유전 4차시 「체세포분열 관찰」 · 그림 도구와 실험 (전역 RP4)
   RP4.cell(c, x, y, w, h, st, seed) : 염색한 양파 뿌리 끝 세포 1개(모형). st 0 분열 전 · 1 전기 · 2 중기 · 3 후기 · 4 말기
   RP4.createPrep  : 현미경 표본을 차례대로 만들기
   RP4.createSkip  : 한 과정을 빼고 만든 표본 비교하기
   RP4.createScope : 표본을 옮겨 가며 세포를 찾아 단계 구분하기
   RP4.createOrder : 여러 세포의 모습을 체세포분열 순서대로 놓기
   과학 약속
   - 표본 만드는 순서: 고정(에탄올 : 아세트산 = 3 : 1) → 해리(묽은 염산, 55~60 ℃) → 증류수로 씻기 → 끝 2 mm → 아세트산 카민 → 해부 침 → 덮개 유리 → 두드리기 → 거름종이로 감싸 누르기
   - 고정한 세포는 분열이 더 진행되지 않는다. 대부분의 세포는 분열이 일어나지 않는 시기의 모습이다.
   - 실제 양파의 염색체는 16개. 모형은 4개만 그린다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, F = 'px Pretendard Variable, Pretendard, system-ui';
  function T(c, s, x, y, col, px, al, wt, max) {
    var p = px || 32, f = function () { c.font = (wt || 800) + ' ' + p + F; };
    f(); if (max) while (p > 14 && c.measureText(s).width > max) { p--; f(); }
    c.fillStyle = col || '#fff'; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y);
  }
  function box(c, x, y, w, h, r, f, l, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (l) { c.strokeStyle = l; c.lineWidth = lw || 2; c.stroke(); } }
  function el(c, x, y, rx, ry, f, l, lw) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (l) { c.strokeStyle = l; c.lineWidth = lw || 2; c.stroke(); } }
  function line(c, x0, y0, x1, y1, col, lw) { c.strokeStyle = col; c.lineWidth = lw || 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function cl(v) { return Math.max(0, Math.min(1, v)); }
  function rnd(s) { var v = Math.sin(s * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); }
  function btn(c, b, label, fill, px) { box(c, b.x, b.y, b.w, b.h, 16, fill || '#0a66c2', '#fff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + (px || 30) * .36, '#fff', px || 30, 'center', 800, b.w - 16); }

  var STAGE = ['분열 전', '전기', '중기', '후기', '말기'];

  /* ---------- 염색한 세포 1개. (x,y)=가운데 ---------- */
  var RED = '#9c1f52', RED2 = '#c4487a';
  function thread(c, pts, lw, col) {
    c.strokeStyle = col || RED; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length - 1; i++) c.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
    c.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); c.stroke();
  }
  function cell(c, x, y, w, h, st, seed, o) {
    o = o || {}; var s = Math.min(w, h), i, j, stain = o.stain == null ? 1 : o.stain;
    c.save(); c.translate(x, y);
    box(c, -w / 2 + 2, -h / 2 + 2, w - 4, h - 4, s * .12, o.fill || (stain ? '#f6dfe4' : '#eef0ee'), stain ? '#c98ea0' : '#c3c8c4', Math.max(2, s * .028));
    for (i = 0; i < 16; i++) el(c, (rnd(seed + i) - .5) * w * .8, (rnd(seed + i + 40) - .5) * h * .8, s * .012, s * .012, stain ? 'rgba(160,60,100,.18)' : 'rgba(120,130,125,.18)');
    if (!stain) { el(c, (rnd(seed) - .5) * w * .06, 0, s * .26, s * .25, 'rgba(160,168,164,.10)', 'rgba(150,158,154,.35)', 1.5); c.restore(); return; }
    var col = o.col || RED;
    if (st === 0) {
      var r = s * .27, ox = (rnd(seed) - .5) * w * .08, oy = (rnd(seed + 1) - .5) * h * .08;
      el(c, ox, oy, r * 1.04, r, RED2, col, Math.max(1.5, s * .018));
      for (i = 0; i < 26; i++) { var a = rnd(seed + i * 3) * TAU, d = Math.sqrt(rnd(seed + i * 3 + 1)) * r * .82; el(c, ox + Math.cos(a) * d, oy + Math.sin(a) * d, s * .018, s * .014, 'rgba(110,15,60,.55)'); }
      el(c, ox + r * .24, oy - r * .18, r * .2, r * .2, col);
    } else if (st === 1) {
      el(c, 0, 0, s * .31, s * .3, 'rgba(196,72,122,.20)');
      for (i = 0; i < 4; i++) { var a1 = i * TAU / 4 + rnd(seed + i) * .9, cx0 = Math.cos(a1) * s * .13, cy0 = Math.sin(a1) * s * .12, P = [];
        for (j = 0; j < 4; j++) P.push([cx0 + (rnd(seed + i * 9 + j) - .5) * s * .3, cy0 + (rnd(seed + i * 9 + j + 5) - .5) * s * .26]);
        thread(c, P, s * .055, col); }
    } else if (st === 2) {
      var X = [-.3, -.105, .105, .3], TL = [-.28, .16, -.12, .26];
      for (i = 0; i < 4; i++) { c.save(); c.translate(X[i] * w, (i % 2 ? .025 : -.025) * s); c.rotate(TL[i]);
        thread(c, [[-s * .05, -s * .12], [-s * .006, 0], [-s * .05, s * .12]], s * .05, col);
        thread(c, [[s * .05, -s * .12], [s * .006, 0], [s * .05, s * .12]], s * .05, col); c.restore(); }
    } else if (st === 3) {
      [-1, 1].forEach(function (d) { for (var i = 0; i < 4; i++) { var mx = [-.3, -.105, .105, .3][i] * w, apex = d * h * ([.31, .26, .32, .27][i]), tail = apex - d * h * .18, lean = [-.03, .02, -.015, .035][i] * s;
        thread(c, [[mx - s * .045 + lean, tail], [mx, apex + d * s * .025], [mx + s * .04 + lean, tail + d * s * .045]], s * .048, col); } });
    } else {
      [-1, 1].forEach(function (d) { var cy1 = d * h * .27;
        el(c, 0, cy1, s * .25, s * .15, 'rgba(196,72,122,.75)', col, Math.max(1.5, s * .016));
        for (var i = 0; i < 9; i++) { var P = [], a0 = rnd(seed + d + i) * TAU; for (var j = 0; j < 3; j++) { var an = a0 + j * 1.3, rd = .25 + rnd(seed + i * 7 + j + d) * .6; P.push([Math.cos(an) * rd * s * .22, cy1 + Math.sin(an) * rd * s * .12]); } thread(c, P, s * .024, col); } });
      /* 세포판: 가운데에서 바깥쪽으로 자라는 중 */
      line(c, -w * .33, 0, w * .33, 0, '#b56f86', Math.max(2, s * .03));
      for (i = -3; i <= 3; i++) el(c, i * w * .095, 0, s * .028, s * .018, '#b56f86');
    }
    c.restore();
  }

  /* ---------- 현미경 시야 (원 안에만 그림) ---------- */
  function lens(c, x, y, r, inner, bg) {
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); c.fillStyle = bg || '#fbf3f4'; c.fillRect(x - r, y - r, r * 2, r * 2); inner(); c.restore();
    el(c, x, y, r + 5, r + 5, null, '#1b2430', 14); el(c, x, y, r + 14, r + 14, null, '#8c9bad', 3);
  }

  /* ---------- 양파와 뿌리. (x,y)=양파 아래 끝. grow 0~1 뿌리 길이 ---------- */
  function onion(c, x, y, s, t) {
    c.save(); c.translate(x, y); c.scale(s, s);
    var g = c.createRadialGradient(-40, -120, 20, 0, -90, 150); g.addColorStop(0, '#f6d9a0'); g.addColorStop(.6, '#d99a4e'); g.addColorStop(1, '#a2602a');
    c.beginPath(); c.moveTo(0, -200); c.bezierCurveTo(30, -185, 120, -150, 122, -82); c.bezierCurveTo(122, -26, 66, 4, 0, 4); c.bezierCurveTo(-66, 4, -122, -26, -122, -82); c.bezierCurveTo(-120, -150, -30, -185, 0, -200); c.closePath(); c.fillStyle = g; c.fill();
    c.strokeStyle = 'rgba(110,60,20,.55)'; c.lineWidth = 3; [-70, -34, 4, 42, 80].forEach(function (k) { c.beginPath(); c.moveTo(0, -196); c.bezierCurveTo(k * 1.5, -150, k * 1.6, -50, k * .5, 1); c.stroke(); });
    line(c, 0, -198, -8, -226, '#b98a4a', 7); line(c, 0, -198, 12, -220, '#c9a060', 5);
    el(c, 0, 0, 56, 10, '#c9a06a');
    c.restore();
  }
  function root(c, x, y, len, bend, w) {
    c.lineCap = 'round'; c.strokeStyle = '#efeadb'; c.lineWidth = w || 9; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + bend * .4, y + len * .55, x + bend, y + len); c.stroke();
    c.strokeStyle = 'rgba(160,150,120,.45)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 2, y); c.quadraticCurveTo(x + bend * .4 + 2, y + len * .55, x + bend + 1, y + len); c.stroke();
  }
  function onionCup(c, x, y, s, t, grow) {
    c.save(); c.translate(x, y); c.scale(s, s);
    var g = grow == null ? 1 : grow;
    box(c, -110, -20, 220, 290, 24, 'rgba(160,210,240,.14)', 'rgba(220,240,255,.75)', 4);
    box(c, -104, 12, 208, 252, 18, 'rgba(90,170,230,.24)');
    line(c, -104, 14, 104, 14, 'rgba(200,235,255,.8)', 3);
    [-44, -26, -9, 8, 26, 44].forEach(function (rx, i) { root(c, rx, -4, (110 + rnd(i + 2) * 100) * (.35 + .65 * g), (i - 2.5) * 12 + Math.sin((t || 0) * .8 + i) * 4, 9); });
    onion(c, 0, 0, 1, t);
    c.restore();
  }
  function microscope(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    box(c, -110, 118, 230, 34, 16, '#596878', '#9fb0c4', 3);
    c.strokeStyle = '#46576b'; c.lineWidth = 40; c.lineCap = 'round'; c.beginPath(); c.moveTo(66, 118); c.bezierCurveTo(130, 40, 100, -70, 20, -96); c.stroke();
    c.save(); c.translate(-6, -96); c.rotate(-.42); box(c, -26, -90, 52, 150, 12, '#7d8ea3', '#c3d0de', 3); box(c, -18, -128, 36, 44, 8, '#2c3744', '#c3d0de', 3); box(c, -20, 58, 40, 30, 6, '#2c3744'); box(c, -9, 86, 18, 28, 5, '#aab8c8'); c.restore();
    box(c, -96, 40, 150, 16, 6, '#2c3744', '#9fb0c4', 3); box(c, -58, 31, 74, 9, 3, '#cfeaff');
    el(c, 82, 52, 22, 22, '#8c9bad', '#dfe8f2', 3); el(c, -22, 92, 22, 12, '#ffe9a6');
    c.restore();
  }

  /* ================= 실험 1: 현미경 표본 만들기 ================= */
  var TOOLS = [
    { k: 'knife', n: ['칼'] }, { k: 'fix', n: ['에탄올 +', '아세트산 (3:1)'] }, { k: 'hcl', n: ['묽은 염산 +', '뜨거운 물'] }, { k: 'water', n: ['증류수'] }, { k: 'dye', n: ['아세트산', '카민 용액'] },
    { k: 'needle', n: ['해부 침'] }, { k: 'cover', n: ['덮개 유리'] }, { k: 'pencil', n: ['고무 달린', '연필'] }, { k: 'paper', n: ['거름종이 +', '손가락 누르기'] }];
  var NEED = ['knife', 'fix', 'hcl', 'water', 'knife', 'dye', 'needle', 'cover', 'pencil', 'paper'];
  var WHY = ['먼저 뿌리의 끝부분을 1 cm 정도 잘라 내야 해요.', '떼어 낸 세포는 곧 살아 있을 때의 모습을 잃어요. 세포의 활동을 먼저 멈추게 해요.', '뿌리가 아직 단단해서 세포가 잘 떨어지지 않아요. 연하게 만들어요.', '조각에 염산이 묻어 있어요. 씻어 내요.', '관찰에 쓸 끝부분만 2 mm 정도 잘라 받침 유리에 올려요.',
    '세포가 거의 투명해서 핵과 염색체가 보이지 않아요. 색깔을 입혀요.', '세포가 덩어리로 뭉쳐 있어요. 잘게 찢어요.', '찢은 조각 위를 덮어야 해요.', '덮개 유리 위를 가볍게 두드려 조각을 더 펴요.', '여분의 용액을 없애고, 지그시 눌러 납작하게 해요.'];
  var LOG = ['뿌리 끝을 <b>1 cm</b> 정도 잘랐어요.', '<b>에탄올과 아세트산(3 : 1)</b>에 하루 정도 → 세포의 활동이 멈추고 모습이 유지돼요.', '<b>묽은 염산</b>에 55~60 ℃로 약 7분 → 뿌리가 연해져요.', '<b>증류수</b>로 염산을 씻었어요.', '끝부분 <b>2 mm</b> 정도를 잘라 받침 유리에 올렸어요.',
    '<b>아세트산 카민 용액</b> 1방울 → 핵과 염색체가 붉게 염색돼요.', '<b>해부 침</b>으로 잘게 찢었어요 → 세포가 흩어져요.', '<b>덮개 유리</b>를 덮었어요.', '<b>연필의 고무</b>로 가볍게 두드렸어요.', '<b>거름종이</b>로 감싸 누르기 → 세포가 한 겹으로 납작해져요. <b>표본 완성!</b>'];
  function toolIcon(c, k, x, y) {
    c.save(); c.translate(x, y);
    function bottle(liq, cap) { box(c, -17, -18, 34, 44, 7, 'rgba(210,235,255,.25)', '#dbeaff', 2.5); box(c, -14, -2, 28, 25, 4, liq); box(c, -9, -30, 18, 13, 3, cap || '#8c9bad'); }
    if (k === 'knife') { c.rotate(-.6); c.beginPath(); c.moveTo(-32, -4); c.lineTo(10, -7); c.lineTo(8, 5); c.quadraticCurveTo(-18, 8, -32, -4); c.fillStyle = '#dfe6ee'; c.fill(); box(c, 8, -8, 28, 14, 5, '#8a5a36'); }
    else if (k === 'fix') bottle('rgba(225,240,250,.55)');
    else if (k === 'hcl') { bottle('rgba(235,235,190,.6)', '#e3b341'); line(c, 24, 24, 24, -24, '#ff6b5e', 4); el(c, 24, 24, 6, 6, '#ff6b5e'); }
    else if (k === 'water') bottle('rgba(110,190,255,.55)', '#4aa3e8');
    else if (k === 'dye') bottle('#b0275f', '#5a1030');
    else if (k === 'needle') { line(c, -30, 20, 6, -4, '#dfe6ee', 3); line(c, 4, -3, 30, -20, '#8a5a36', 9); }
    else if (k === 'cover') { box(c, -26, -18, 52, 36, 3, 'rgba(200,235,255,.3)', '#e8f6ff', 2.5); line(c, -16, -10, -2, -10, '#fff', 3); }
    else if (k === 'pencil') { c.rotate(-.7); box(c, -30, -8, 46, 16, 2, '#f2c230'); box(c, 16, -8, 8, 16, 1, '#aab4c0'); box(c, 23, -8, 13, 16, 5, '#e98aa0'); c.beginPath(); c.moveTo(-30, -8); c.lineTo(-44, 0); c.lineTo(-30, 8); c.fillStyle = '#e9c9a0'; c.fill(); }
    else { box(c, -26, -20, 52, 42, 3, '#f1ead8', '#c9bfa4', 2); for (var i = -12; i <= 12; i += 8) line(c, -18, i, 18, i, '#d8cfb6', 2); }
    c.restore();
  }
  function createPrep() {
    var S, out = [];
    var TB = TOOLS.map(function (t, i) { return i < 5 ? { x: 10 + i * 221, y: 540, w: 215, h: 100 } : { x: 120 + (i - 5) * 221, y: 650, w: 215, h: 100 }; });
    var GOG = { x: 720, y: 14, w: 185, h: 64 }, GLV = { x: 915, y: 14, w: 195, h: 64 };
    function reset() { S = { s: 0, gog: false, glv: false, drag: null, note: '', bad: false, rub: 0, anim: 0, t: 0 }; }
    reset();
    var max = 0;
    function atWork(x, y) { return y < 520 && y > 90 && x > 140 && x < 980; }
    function advance() { var i = S.s; S.s++; S.anim = 0; S.rub = 0; if (S.s > max) max = S.s; out.push((i + 1) + '. ' + LOG[i]); S.note = ''; S.bad = false; }
    function piece(c, x, y, L, red) { c.lineCap = 'round'; line(c, x - L / 2, y, x + L / 2, y, red ? '#c4487a' : '#efeadb', 30); if (red) el(c, x + L / 2 - 8, y, 16, 13, '#8c1746'); }
    function slide(c) { box(c, 290, 290, 540, 130, 8, 'rgba(200,235,255,.18)', '#dff2ff', 3); T(c, '받침 유리', 372, 452, '#cfe0ff', 26); }
    function spread(c, k, flat) {
      for (var i = 0; i < 70; i++) { var a = rnd(i) * TAU, d = Math.sqrt(rnd(i + 70)) * (20 + 150 * k), x = 560 + Math.cos(a) * d * 1.25, y = 355 + Math.sin(a) * d * .34;
        el(c, x, y, (flat ? 9 : 12), (flat ? 8 : 11), 'rgba(196,72,122,.6)', 'rgba(140,23,70,.8)', 2); el(c, x, y, 3, 3, '#7a0f3c'); }
    }
    function scene(c) {
      var s = S.s, i;
      if (s === 0) {
        onionCup(c, 470, 232, .95, S.t, 1);
        c.setLineDash([9, 7]); line(c, 390, 394, 560, 394, '#ffd60a', 4); c.setLineDash([]); T(c, '끝에서 1 cm', 700, 403, '#ffd60a', 30);
        line(c, 565, 394, 610, 394, '#ffd60a', 2);
      } else if (s === 1 || s === 2) {
        box(c, 470, 180, 180, 270, 40, 'rgba(210,235,255,.14)', '#dff2ff', 4);
        if (s === 2) box(c, 477, 270, 166, 173, 34, 'rgba(225,240,250,.3)');
        piece(c, 560, 420, 92);
        T(c, s === 1 ? '잘라 낸 뿌리 조각' : '용액에 담근 지 하루', 560, 490, '#fff', 30);
      } else if (s === 3) {
        box(c, 390, 240, 340, 230, 26, 'rgba(90,170,230,.22)', '#bfe2ff', 4); T(c, '55~60 ℃ 물', 560, 505, '#bfe2ff', 28);
        box(c, 512, 150, 96, 290, 46, 'rgba(210,235,255,.16)', '#dff2ff', 4); box(c, 518, 300, 84, 134, 40, 'rgba(235,235,190,.45)'); piece(c, 560, 410, 58);
        line(c, 690, 150, 690, 420, '#dfe8f2', 10); line(c, 690, 260, 690, 420, '#ff6b5e', 6); el(c, 690, 428, 14, 14, '#ff6b5e');
        T(c, '염산에서 약 7분', 290, 210, '#ffd60a', 30);
      } else if (s === 4) {
        el(c, 560, 360, 190, 80, 'rgba(210,235,255,.14)', '#dff2ff', 4); el(c, 560, 362, 170, 66, 'rgba(110,190,255,.22)'); piece(c, 560, 362, 120);
        c.setLineDash([8, 6]); line(c, 590, 325, 590, 400, '#ffd60a', 4); c.setLineDash([]); T(c, '끝에서 2 mm', 590, 312, '#ffd60a', 28);
        T(c, '증류수로 씻은 뿌리 조각', 560, 490, '#fff', 30);
      } else if (s === 5) {
        slide(c); piece(c, 560, 355, 26); T(c, '뿌리 끝 조각', 560, 270, '#fff', 30);
      } else if (s === 6) {
        slide(c); var k = cl(S.rub / 1100); el(c, 560, 355, 190, 50, 'rgba(176,39,95,.22)');
        if (k < .08) { el(c, 560, 355, 26, 20, '#a02858', '#6c0e38', 3); } else spread(c, k);
        T(c, S.drag && S.drag.k === 'needle' ? '계속 문질러요' : '붉게 염색된 조각', 560, 270, '#fff', 30);
      } else if (s >= 7) {
        slide(c); el(c, 560, 355, 190, 50, 'rgba(176,39,95,.22)');
        spread(c, s >= 9 ? 1.12 : 1, s >= 9);
        if (s >= 8) box(c, 385, 298, 350, 114, 4, 'rgba(200,235,255,.16)', '#fff', 3);
        if (s >= 10) { box(c, 330, 250, 460, 210, 10, 'rgba(241,234,216,' + (1 - cl((S.anim - 1.4) / .8)).toFixed(2) + ')'); }
        T(c, s === 7 ? '잘게 찢은 조각' : s === 8 ? '덮개 유리를 덮었어요' : s === 9 ? '두드려서 더 펴졌어요' : S.anim < 2.2 ? '거름종이로 감싸 지그시 눌러요' : '현미경 표본 완성!', 560, 232, s >= 10 && S.anim >= 2.2 ? '#7cf29a' : '#fff', 30);
      }
    }
    return {
      reset: reset,
      info: function () { return { n: max }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(GOG, x, y)) { S.gog = true; return false; }
        if (inb(GLV, x, y)) { S.glv = true; return false; }
        if (S.s >= NEED.length) return false;
        for (var i = 0; i < TB.length; i++) if (inb(TB[i], x, y)) {
          if (!S.gog || !S.glv) { S.note = '먼저 보안경과 실험용 장갑을 착용해요.'; S.bad = true; return false; }
          S.drag = { k: TOOLS[i].k, x: x, y: y, px: x, py: y, i: i }; return true;
        }
        return false;
      },
      move: function (x, y) {
        var D = S.drag; if (!D) return;
        if (D.k === 'needle' && NEED[S.s] === 'needle' && atWork(x, y)) { S.rub += Math.hypot(x - D.px, y - D.py); if (S.rub >= 1100) { S.drag = null; advance(); return; } }
        D.px = D.x = x; D.py = D.y = y;
      },
      up: function () {
        var D = S.drag; if (!D) return; S.drag = null;
        if (!atWork(D.x, D.y)) return;
        if (D.k !== NEED[S.s]) { S.note = WHY[S.s]; S.bad = true; return; }
        if (D.k === 'needle') { S.note = '해부 침을 조각 위에서 여러 번 문질러요.'; S.bad = false; return; }
        advance();
      },
      step: function (dt) { S.t += dt; S.anim += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        T(c, '표본 만들기 ' + Math.min(S.s, 10) + ' / 10', 24, 56, '#fff', 38, 'left', 900);
        btn(c, GOG, S.gog ? '보안경 ✓' : '보안경 쓰기', S.gog ? '#1f8a3f' : '#a35a00', 28);
        btn(c, GLV, S.glv ? '장갑 ✓' : '장갑 끼기', S.glv ? '#1f8a3f' : '#a35a00', 28);
        scene(c);
        if (S.note) { box(c, 30, 98, 1060, 62, 14, 'rgba(5,14,24,.95)', S.bad ? '#ff9d8f' : '#ffd60a', 3); T(c, S.note, 560, 140, S.bad ? '#ffb4a8' : '#ffd60a', 30, 'center', 800, 1030); }
        if (S.s < NEED.length) T(c, '지금 필요한 것을 골라 위의 그림으로 끌어요', 560, 525, '#ffd60a', 30, 'center', 800, 1060);
        else T(c, '[처음으로]를 누르면 다시 만들 수 있어요', 560, 525, '#cfe0ff', 28);
        TOOLS.forEach(function (t, i) { var b = TB[i];
          box(c, b.x, b.y, b.w, b.h, 14, '#1c2c40', '#3f5a7a', 2);
          toolIcon(c, t.k, b.x + 36, b.y + 52);
          if (t.n.length === 1) T(c, t.n[0], b.x + 140, b.y + 60, '#fff', 24, 'center', 800, 138);
          else { T(c, t.n[0], b.x + 140, b.y + 45, '#fff', 23, 'center', 800, 140); T(c, t.n[1], b.x + 140, b.y + 76, '#fff', 23, 'center', 800, 140); }
        });
        if (S.drag) { el(c, S.drag.x, S.drag.y, 50, 50, 'rgba(255,214,10,.22)', '#ffd60a', 3); toolIcon(c, S.drag.k, S.drag.x, S.drag.y); }
      }
    };
  }

  /* ---------- 표본을 현미경으로 본 모습(모형). miss: 빠뜨린 과정 ---------- */
  var MIX = [0, 0, 1, 0, 0, 4, 0, 2, 0, 0, 0, 3, 0, 1, 0, 0, 0, 0, 0, 4, 0, 0, 1, 0, 0];
  function sample(c, x, y, r, miss) {
    lens(c, x, y, r, function () {
      var w = r * .42, i, gx, gy, n = 0;
      function grid(dx, dy, alpha, stain, jitter) {
        c.save(); c.globalAlpha = alpha;
        for (gy = -2; gy <= 2; gy++) for (gx = -2; gx <= 2; gx++) { var k = (gy + 2) * 5 + gx + 2; cell(c, x + gx * w + dx + (rnd(k) - .5) * jitter, y + gy * w + dy + (rnd(k + 9) - .5) * jitter, w, w, MIX[k], k * 7 + 3, { stain: stain, fill: alpha < 1 ? 'rgba(232,180,196,.55)' : null }); }
        c.restore();
      }
      if (miss === 'none') grid(0, 0, 1, 1, 0);
      else if (miss === 'dye') grid(0, 0, 1, 0, 0);
      else if (miss === 'press') { grid(0, 0, .75, 1, 0); grid(w * .45, w * .38, .6, 1, 6); }
      else if (miss === 'fix') {
        for (i = 0; i < 22; i++) { gx = x + (rnd(i) - .5) * r * 1.7; gy = y + (rnd(i + 30) - .5) * r * 1.7; var rr0 = w * (.35 + rnd(i + 60) * .3);
          c.beginPath(); for (n = 0; n <= 12; n++) { var a = n / 12 * TAU, d = rr0 * (.65 + rnd(i * 13 + n % 12) * .7); if (n) c.lineTo(gx + Math.cos(a) * d, gy + Math.sin(a) * d); else c.moveTo(gx + d, gy); }
          c.fillStyle = 'rgba(224,170,186,.4)'; c.fill(); c.strokeStyle = 'rgba(170,110,130,.5)'; c.lineWidth = 2; c.stroke();
          el(c, gx + (rnd(i + 90) - .5) * rr0, gy, rr0 * .35, rr0 * .25, 'rgba(150,40,90,.3)'); }
      } else {
        /* 염산을 안 씀: 세포벽이 단단해 덩어리째 / 해부 침을 안 씀: 조각이 뭉친 채 */
        grid(0, 0, .5, 1, 0);
        var many = miss === 'hcl' ? 4 : 3;
        for (i = 0; i < many; i++) { c.save(); c.translate(x + (rnd(i + 5) - .5) * r * .3, y + (rnd(i + 8) - .5) * r * .3); c.rotate(miss === 'hcl' ? i * .08 : i * .7); c.globalAlpha = .62;
          var u = w * (miss === 'hcl' ? .72 : .55);
          for (gy = -2; gy < 2; gy++) for (gx = -2; gx < 2; gx++) cell(c, (gx + .5) * u, (gy + .5) * u, u, u, 0, i * 31 + gx + gy * 5, { fill: 'rgba(214,120,150,.5)' }); c.restore(); }
      }
    });
  }

  /* ================= 실험 2: 한 과정을 빼면 ================= */
  var SKIP = [
    { k: 'fix', b: '에탄올·아세트산에 안 담그면', t: '에탄올·아세트산 빼기', msg: '세포가 살아 있을 때의 모습을 잃고 흐트러졌어요.' },
    { k: 'hcl', b: '묽은 염산에 안 담그면', t: '묽은 염산 빼기', msg: '뿌리가 단단해 세포가 떨어지지 않고 덩어리로 겹쳤어요.' },
    { k: 'dye', b: '아세트산 카민을 안 쓰면', t: '아세트산 카민 빼기', msg: '세포가 거의 투명해 핵과 염색체를 알아보기 어려워요.' },
    { k: 'needle', b: '해부 침으로 안 찢으면', t: '해부 침 빼기', msg: '조각이 뭉친 채 남아 가운데가 진하게 겹쳤어요.' },
    { k: 'press', b: '눌러 주지 않으면', t: '누르기 빼기', msg: '세포가 여러 겹으로 겹쳐 하나씩 구분하기 어려워요.' },
    { k: 'none', b: '모든 과정을 하면', t: '모든 과정 하기', msg: '세포가 한 겹으로 펴지고 핵과 염색체가 붉게 보여요.' }];
  function createSkip() {
    var S, out = [], got = {};
    var BT = SKIP.map(function (s, i) { return { x: 700, y: 96 + i * 102, w: 405, h: 88 }; });
    function reset() { S = { cur: null }; }
    reset();
    return {
      reset: reset,
      info: function () { return { n: Object.keys(got).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 0; i < BT.length; i++) if (inb(BT[i], x, y)) { S.cur = SKIP[i]; if (!got[S.cur.k]) { got[S.cur.k] = 1; out.push('<b>' + S.cur.t + '</b>: ' + S.cur.msg); } }
        return false;
      },
      move: function () {}, up: function () {}, step: function () {},
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        T(c, '현미경으로 본 모습 (모형)', 350, 52, '#fff', 36, 'center', 900);
        if (S.cur) sample(c, 350, 370, 278, S.cur.k);
        else lens(c, 350, 370, 278, function () { T(c, '단추를 눌러요', 350, 382, '#8a6070', 36); }, '#f3f1f1');
        T(c, S.cur ? S.cur.t : '어떤 표본이 될까?', 350, 710, '#ffd60a', 34, 'center', 900, 600);
        T(c, '만들 때 …', 902, 60, '#cfe0ff', 30);
        SKIP.forEach(function (s, i) { btn(c, BT[i], s.b + (got[s.k] ? ' ✓' : ''), S.cur === s ? '#8a5a00' : s.k === 'none' ? '#1f7a44' : '#1d4f86', 29); });
      }
    };
  }

  /* ================= 실험 3: 표본에서 세포 찾기 ================= */
  /* 30칸 한 묶음: 분열 전 23 · 전기 3 · 중기 1 · 후기 1 · 말기 2 (예시) */
  var TILE = [0, 0, 1, 0, 0, 0, 0, 4, 0, 0, 3, 0, 0, 0, 0, 2, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 4, 0, 0, 0];
  var CW = 112, COLS = 12, ROWS = 10;
  function stageAt(i, j) { return TILE[(j % 5) * 6 + ((i + (j >= 5 ? 3 : 0)) % 6)]; }
  function createScope() {
    var S, out = [], got = {};
    var LX = 366, LY = 378, LR = 336;
    var BT = STAGE.map(function (s, i) { return i === 0 ? { x: 738, y: 408, w: 360, h: 68 } : { x: 738 + ((i - 1) % 2) * 184, y: 486 + Math.floor((i - 1) / 2) * 78, w: 176, h: 68 }; });
    var WAIT = { x: 738, y: 648, w: 176, h: 72 }, CNT = { x: 922, y: 648, w: 176, h: 72 };
    function reset() { S = { ox: 250, oy: 180, sel: null, drag: null, note: '', ok: false, count: null }; }
    reset();
    function pos(i, j) { return [LX + (i + .5) * CW - S.ox - LR, LY + (j + .5) * CW - S.oy - LR]; }
    function inView(p, pad) { return Math.hypot(p[0] - LX, p[1] - LY) < LR - (pad || 0); }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(got).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (Math.hypot(x - LX, y - LY) < LR) { S.drag = { x: x, y: y, ox: S.ox, oy: S.oy, moved: false }; return true; }
        if (inb(WAIT, x, y)) { if (!S.sel) { S.note = '먼저 세포를 하나 골라요.'; S.ok = false; return false; } S.note = '10분 뒤에도 모습이 그대로예요.'; S.ok = true; if (!S.waited) { S.waited = true; out.push('<b>10분 뒤</b>: 표본 속 세포의 모습은 <b>그대로</b>예요. 다음 단계로 바뀌지 않아요.'); } return false; }
        if (inb(CNT, x, y)) {
          if (Object.keys(got).length < 3) { S.note = '세 가지 단계를 먼저 찾아요.'; S.ok = false; return false; }
          var n = [0, 0, 0, 0, 0], all = 0; for (var j = 0; j < ROWS; j++) for (var i = 0; i < COLS; i++) if (inView(pos(i, j))) { n[stageAt(i, j)]++; all++; }
          S.count = n; out.push('<b>시야의 세포 ' + all + '개</b>: 분열 전 ' + n[0] + ' · 전기 ' + n[1] + ' · 중기 ' + n[2] + ' · 후기 ' + n[3] + ' · 말기 ' + n[4]); return false;
        }
        if (S.sel) for (var k = 0; k < 5; k++) if (inb(BT[k], x, y)) {
          if (k === S.sel.st) { S.note = '맞아요! ' + STAGE[k]; S.ok = true; if (!got[k]) { got[k] = 1; out.push(['<b>분열 전</b>: 핵이 둥글게 보이고 염색체는 따로 보이지 않아요.', '<b>전기</b>: 핵막이 사라지고 염색체가 나타나요.', '<b>중기</b>: 염색체가 세포 가운데에 배열돼요.', '<b>후기</b>: 염색분체가 분리되어 양쪽 끝으로 이동해요.', '<b>말기</b>: 염색체가 풀어지고 세포 가운데에 세포판이 생겨요.'][k]); } }
          else { S.ok = false; S.note = '염색체가 어디에 있는지 다시 봐요.'; }
          return false;
        }
        return false;
      },
      move: function (x, y) {
        var D = S.drag; if (!D) return;
        if (Math.hypot(x - D.x, y - D.y) > 14) D.moved = true;
        if (D.moved) { S.ox = Math.max(0, Math.min(COLS * CW - LR * 2, D.ox - (x - D.x))); S.oy = Math.max(0, Math.min(ROWS * CW - LR * 2, D.oy - (y - D.y))); S.count = null; }
      },
      up: function () {
        var D = S.drag; if (!D) return; S.drag = null; if (D.moved) return;
        var i = Math.floor((D.x - LX + LR + S.ox) / CW), j = Math.floor((D.y - LY + LR + S.oy) / CW);
        if (i < 0 || j < 0 || i >= COLS || j >= ROWS) return;
        S.sel = { i: i, j: j, st: stageAt(i, j) }; S.note = ''; S.waited = false;
      },
      step: function () {},
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        lens(c, LX, LY, LR, function () {
          for (var j = 0; j < ROWS; j++) for (var i = 0; i < COLS; i++) { var p = pos(i, j); if (Math.hypot(p[0] - LX, p[1] - LY) > LR + CW) continue;
            cell(c, p[0], p[1], CW, CW, stageAt(i, j), i * 17 + j * 101);
            if (S.sel && S.sel.i === i && S.sel.j === j) box(c, p[0] - CW / 2 + 3, p[1] - CW / 2 + 3, CW - 6, CW - 6, 12, null, '#0a66c2', 8); }
        });
        T(c, '끌면 표본이 움직여요 · 세포를 누르면 크게 보여요', LX, 748, '#cfe0ff', 26, 'center', 700, 700);
        box(c, 738, 14, 360, 384, 18, '#16283c', '#3f5a7a', 2);
        if (S.sel) { cell(c, 918, 196, 320, 320, S.sel.st, S.sel.i * 17 + S.sel.j * 101); T(c, '고른 세포', 918, 386, '#cfe0ff', 24); }
        else { T(c, '고른 세포가', 918, 190, '#8fa6c4', 34); T(c, '여기에 크게 보여요', 918, 240, '#8fa6c4', 34, 'center', 800, 330); }
        STAGE.forEach(function (s, i) { btn(c, BT[i], s + (got[i] ? ' ✓' : ''), S.sel ? '#1d4f86' : '#263447', 30); });
        btn(c, WAIT, '10분 기다리기', '#4b4f8a', 27); btn(c, CNT, '세포 수 세기', '#4b4f8a', 27);
        if (S.note) { box(c, 40, 16, 660, 62, 14, 'rgba(5,14,24,.95)', S.ok ? '#7cf29a' : '#ffd60a', 3); T(c, S.note, 370, 58, S.ok ? '#7cf29a' : '#ffd60a', 30, 'center', 800, 630); }
      }
    };
  }

  /* ================= 실험 4: 순서대로 놓기 ================= */
  function createOrder() {
    var S, out = [], done = 0;
    var START = [3, 1, 4, 2], NAMES = ['㉠', '㉡', '㉢', '㉣'];
    var SL = [0, 1, 2, 3].map(function (i) { return { x: 40 + i * 275, y: 140, w: 215, h: 215 }; });
    var HM = [0, 1, 2, 3].map(function (i) { return { x: 70 + i * 260, y: 430, w: 200, h: 200 }; });
    var OK = { x: 440, y: 684, w: 240, h: 68 };
    function reset() { S = { at: [-1, -1, -1, -1], drag: null, res: null, note: '' }; }
    reset();
    function where(p) { var k = S.at.indexOf(p); return k < 0 ? HM[p] : SL[k]; }
    function photo(c, p, x, y, w) { cell(c, x + w / 2, y + w / 2, w, w, START[p], p * 57 + 11); box(c, x, y, 52, 46, 10, 'rgba(5,14,24,.9)'); T(c, NAMES[p], x + 26, y + 34, '#ffd60a', 30); }
    return {
      reset: reset,
      info: function () { return { n: done }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(OK, x, y)) {
          if (S.at.indexOf(-1) >= 0) { S.note = '네 칸을 모두 채워요.'; S.res = null; return false; }
          S.res = S.at.map(function (p, i) { return START[p] === i + 1; });
          var n = S.res.filter(Boolean).length;
          out.push('<b>' + S.at.map(function (p) { return NAMES[p]; }).join(' → ') + '</b>: ' + (n === 4 ? '전기 → 중기 → 후기 → 말기. 맞았어요!' : n + '칸이 맞았어요. 염색체의 위치를 다시 봐요.'));
          if (n === 4) done = 1; S.note = ''; return false;
        }
        for (var p = 0; p < 4; p++) { var b = where(p); if (inb(b, x, y)) { S.drag = { p: p, dx: x - b.x, dy: y - b.y, x: x, y: y }; S.res = null; S.note = ''; return true; } }
        return false;
      },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var D = S.drag; if (!D) return; S.drag = null;
        var from = S.at.indexOf(D.p), to = -1; SL.forEach(function (b, i) { if (inb({ x: b.x - 25, y: b.y - 30, w: b.w + 50, h: b.h + 60 }, D.x, D.y)) to = i; });
        if (from >= 0) S.at[from] = -1;
        if (to >= 0) { var old = S.at[to]; S.at[to] = D.p; if (old >= 0 && from >= 0) S.at[from] = old; }
      },
      step: function () {},
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        T(c, '서로 다른 네 세포의 사진을 분열 순서대로 놓아요', 560, 62, '#fff', 36, 'center', 900, 1060);
        SL.forEach(function (b, i) { box(c, b.x - 6, b.y - 6, b.w + 12, b.h + 12, 18, 'rgba(255,255,255,.05)', '#8fa6c4', 3); T(c, (i + 1) + '번째', b.x + b.w / 2, b.y - 20, '#cfe0ff', 30);
          if (i < 3) T(c, '→', b.x + b.w + 30, b.y + b.h / 2 + 14, '#ffd60a', 40);
          if (S.res) T(c, S.res[i] ? '✓ ' + STAGE[i + 1] : '다시 봐요', b.x + b.w / 2, b.y + b.h + 44, S.res[i] ? '#7cf29a' : '#ffb4a8', 30); });
        for (var p = 0; p < 4; p++) { if (S.drag && S.drag.p === p) continue; var b = where(p); photo(c, p, b.x, b.y, b.w); }
        if (S.drag) photo(c, S.drag.p, S.drag.x - S.drag.dx, S.drag.y - S.drag.dy, 210);
        btn(c, OK, '확인하기', '#0a66c2', 32);
        if (S.note) T(c, S.note, 560, 668, '#ffd60a', 28);
      }
    };
  }

  window.RP4 = { T: T, box: box, el: el, line: line, btn: btn, cell: cell, lens: lens, sample: sample, onion: onion, onionCup: onionCup, microscope: microscope, root: root, toolIcon: toolIcon, STAGE: STAGE,
    createPrep: createPrep, createSkip: createSkip, createScope: createScope, createOrder: createOrder };
})();
