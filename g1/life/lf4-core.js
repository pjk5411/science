/* 생물의 구성과 다양성 4차시 「변이와 생물다양성」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   LF4.createClam   : 돋보기를 끌어 바지락의 무늬·색·크기를 살펴보고 기록
   LF4.createRabbit : 강을 끌어 서식지를 나누고, 시간 손잡이를 끌어 여러 세대 뒤 털색 비율 보기
   LF4.createBanana : 한 품종 밭과 여러 품종 밭에 병을 끌어다 놓고 살아남은 그루 수 비교
   과학 약속
   - 토끼 한 마리의 털색은 평생 바뀌지 않음. 이미 있던 차이 중 일부가 더 많이 살아남아 자손을 남겨 「비율」이 달라짐.
   - 자손의 털색은 부모를 닮되 조금씩 다를 수 있음. 세대 수와 마릿수는 이해를 위한 예시(과장).
   - 바나나 병 실험은 품종에 따라 병을 견디는 정도가 다르다고 정한 모형.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2, F = 'px Pretendard Variable, Pretendard, system-ui', YL = '#ffd60a';
  function rr(c, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + F; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function pill(c, s, x, y, col, px, bg) { px = px || 19; c.font = '800 ' + px + F; var w = c.measureText(s).width + 28; var z = parseFloat((/([\d.]+)px/.exec(c.font) || [0, px])[1]); c.fillStyle = bg || 'rgba(10,14,22,.92)'; rr(c, x - w / 2, y - z * 1.35, w, z * 2.05, 13); c.fill(); txt(c, s, x, y, col, px, 'center', 800); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function rng(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }

  /* ---------- 바지락 ---------- */
  var CLAMS = [
    { base: '#d9c29a', dark: '#8a6a45', pat: 'ring', nm: '누런 바탕', pn: '성장선만 있음', s: 1.0 },
    { base: '#8d7360', dark: '#4a3527', pat: 'zig', nm: '갈색 바탕', pn: '지그재그 무늬', s: 1.12 },
    { base: '#cfc6bb', dark: '#5f6470', pat: 'spot', nm: '회색 바탕', pn: '점무늬', s: .88 },
    { base: '#e8dcc4', dark: '#7a4b3a', pat: 'ray', nm: '흰 바탕', pn: '부챗살 띠', s: 1.05 },
    { base: '#6f6a66', dark: '#2f2b29', pat: 'ring', nm: '어두운 바탕', pn: '성장선만 있음', s: .92 },
    { base: '#c89a6a', dark: '#6b3f22', pat: 'band', nm: '황갈색 바탕', pn: '넓은 띠', s: 1.0 },
    { base: '#d7cdbd', dark: '#4d3b33', pat: 'zig', nm: '흰 바탕', pn: '지그재그 무늬', s: .95 },
    { base: '#a98d73', dark: '#3f2e24', pat: 'spot', nm: '갈색 바탕', pn: '점무늬', s: 1.15 }
  ];
  function shellPath(c) { c.beginPath(); c.moveTo(-8, -52); c.bezierCurveTo(14, -58, 60, -30, 68, 2); c.bezierCurveTo(74, 30, 44, 50, 2, 52); c.bezierCurveTo(-40, 54, -70, 34, -66, 8); c.bezierCurveTo(-62, -20, -30, -46, -8, -52); c.closePath(); }
  function clam(c, x, y, k, i, rot) {
    var d = CLAMS[i % CLAMS.length], R = rng(i * 131 + 7);
    c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(k * d.s, k * d.s);
    c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(6, 48, 66, 12, 0, 0, TAU); c.fill();
    shellPath(c); var g = c.createRadialGradient(-10, -36, 6, 0, 6, 80); g.addColorStop(0, '#fff8ea'); g.addColorStop(.35, d.base); g.addColorStop(1, d.dark); c.fillStyle = g; c.fill();
    c.save(); shellPath(c); c.clip(); var j, a;
    if (d.pat === 'zig') { c.strokeStyle = d.dark; c.lineWidth = 4.5; for (j = 0; j < 4; j++) { c.beginPath(); for (a = 0; a <= 14; a++) { var px = -72 + a * 10.4, py = -20 + j * 19 + (a % 2 ? -7 : 7) + Math.abs(px) * .08; a ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); } }
    if (d.pat === 'spot') { c.fillStyle = d.dark; for (j = 0; j < 46; j++) { c.beginPath(); c.ellipse(-62 + R() * 126, -40 + R() * 88, 2.5 + R() * 4, 2 + R() * 3, R() * 3, 0, TAU); c.fill(); } }
    if (d.pat === 'ray') { c.fillStyle = d.dark; c.globalAlpha = .7; for (j = 0; j < 5; j++) { a = .35 + j * .6; c.beginPath(); c.moveTo(-8, -52); c.lineTo(-8 + Math.cos(a) * 140, -52 + Math.sin(a) * 140); c.lineTo(-8 + Math.cos(a + .17) * 140, -52 + Math.sin(a + .17) * 140); c.closePath(); c.fill(); } c.globalAlpha = 1; }
    if (d.pat === 'band') { c.strokeStyle = d.dark; c.globalAlpha = .75; c.lineWidth = 15; [46, 86].forEach(function (r) { c.beginPath(); c.arc(-8, -52, r, 0, Math.PI); c.stroke(); }); c.globalAlpha = 1; }
    c.strokeStyle = 'rgba(60,40,25,.35)'; c.lineWidth = 1.6; for (j = 1; j < 11; j++) { c.beginPath(); c.arc(-8, -52, j * 10.5, .05, Math.PI - .05); c.stroke(); }
    c.restore();
    shellPath(c); c.strokeStyle = d.dark; c.lineWidth = 3; c.stroke();
    c.beginPath(); c.moveTo(-20, -46); c.quadraticCurveTo(-8, -60, 4, -48); c.fillStyle = d.dark; c.fill();
    c.restore();
  }
  function createClam() {
    var POS = [[140, 150], [390, 120], [640, 165], [910, 130], [200, 380], [470, 350], [730, 390], [975, 355]], HOME = [560, 590];
    var S, seen, logs = [];
    function reset() { S = { x: HOME[0], y: HOME[1], drag: false, over: -1, hold: 0, t: 0, moved: false }; seen = {}; }
    reset();
    function down(x, y) { if (Math.hypot(x - S.x, y - S.y) < 110 || Math.hypot(x - (S.x + 80), y - (S.y + 80)) < 60) { S.drag = true; S.ox = x - S.x; S.oy = y - S.y; return true; } return false; }
    function move(x, y) { if (!S.drag) return; S.x = cl(x - S.ox, 20, 1100); S.y = cl(y - S.oy, 20, 600); S.moved = true; }
    function up() { S.drag = false; }
    function step(dt) {
      S.t += dt; var o = -1; POS.forEach(function (p, i) { if (Math.hypot(S.x - p[0], S.y - p[1]) < 62) o = i; });
      if (o !== S.over) { S.over = o; S.hold = 0; }
      if (o >= 0 && !seen[o]) { S.hold += dt; if (S.hold > .6) { seen[o] = 1; var d = CLAMS[o], n = Object.keys(seen).length; logs.push((o + 1) + '번 바지락 · <b>' + d.nm + '</b> · <b>' + d.pn + '</b>'); if (n === 4) logs.push('비교 · 모두 바지락인데 <b>색과 무늬가 서로 달라요</b>'); } }
    }
    function draw(c) {
      var g = c.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, '#8b7b66'); g.addColorStop(1, '#b7a285'); c.fillStyle = g; c.fillRect(0, 0, 1120, 760);
      var R = rng(5); for (var i = 0; i < 520; i++) dot(c, R() * 1120, R() * 760, 1 + R() * 3, i % 3 ? 'rgba(80,65,48,.35)' : 'rgba(240,228,200,.35)');
      POS.forEach(function (p, i) { clam(c, p[0], p[1], 1.05, i, (i % 3 - 1) * .18); pill(c, (i + 1) + '번' + (seen[i] ? ' ✓' : ''), p[0], p[1] + 98, seen[i] ? '#7cf29a' : '#fff', 19); });
      if (!S.moved) pill(c, '돋보기를 바지락 위로 끌어다 대 보세요', 260, 690, YL, 24);
      var R0 = 92;
      c.save(); c.translate(S.x, S.y); c.strokeStyle = '#4b3a2a'; c.lineCap = 'round'; c.lineWidth = 26; c.beginPath(); c.moveTo(R0 * .72, R0 * .72); c.lineTo(R0 * 1.35, R0 * 1.35); c.stroke(); c.restore();
      if (S.over >= 0) { c.save(); c.beginPath(); c.arc(S.x, S.y, R0, 0, TAU); c.clip(); c.fillStyle = '#a5927a'; c.fillRect(S.x - R0, S.y - R0, R0 * 2, R0 * 2); clam(c, S.x, S.y, 1.55, S.over, (S.over % 3 - 1) * .18); c.restore(); }
      c.strokeStyle = '#e9edf3'; c.lineWidth = 10; c.beginPath(); c.arc(S.x, S.y, R0, 0, TAU); c.stroke(); c.strokeStyle = '#55606e'; c.lineWidth = 3; c.beginPath(); c.arc(S.x, S.y, R0 + 6, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(200,230,255,.1)'; c.beginPath(); c.arc(S.x, S.y, R0 - 5, 0, TAU); c.fill();
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: Object.keys(seen).length }; } };
  }

  /* ---------- 토끼 (옆에서 본 모습) ---------- */
  var COAT = [['#efe3c8', '#b59a72', '밝은'], ['#b98d5e', '#7a5530', '중간'], ['#5a4334', '#2b1d15', '어두운']];
  function rabbit(c, x, y, k, col, flip) {
    var m = COAT[col][0], d = COAT[col][1];
    c.save(); c.translate(x, y); c.scale(k * (flip ? -1 : 1), k); c.lineJoin = 'round'; c.lineCap = 'round';
    c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(0, 31, 40, 6, 0, 0, TAU); c.fill();
    c.strokeStyle = d; c.lineWidth = 2;
    function fill(f) { c.fillStyle = f; c.fill(); c.stroke(); }
    /* 뒤쪽 귀 */
    c.beginPath(); c.moveTo(17, -17); c.bezierCurveTo(8, -34, 7, -52, 13, -55); c.bezierCurveTo(21, -54, 26, -34, 26, -19); c.closePath(); fill(d);
    /* 꼬리 */
    c.beginPath(); c.moveTo(-32, 0); c.bezierCurveTo(-45, -6, -47, 10, -34, 12); c.closePath(); fill('#fbf7ee');
    /* 몸 */
    c.beginPath(); c.moveTo(-34, 12); c.bezierCurveTo(-40, -12, -16, -24, 4, -17); c.bezierCurveTo(12, -14, 14, -18, 18, -20); c.bezierCurveTo(30, -26, 44, -14, 43, -4); c.bezierCurveTo(43, 4, 34, 8, 27, 7); c.bezierCurveTo(27, 14, 26, 19, 25, 26); c.bezierCurveTo(30, 27, 31, 31, 25, 31); c.lineTo(17, 31); c.bezierCurveTo(16, 24, 14, 20, 11, 19); c.bezierCurveTo(5, 23, -3, 24, -9, 24); c.bezierCurveTo(2, 25, 4, 31, -3, 31); c.lineTo(-24, 31); c.bezierCurveTo(-30, 26, -33, 20, -34, 12); c.closePath(); fill(m);
    /* 뒷다리 선 */
    c.beginPath(); c.moveTo(-28, 4); c.bezierCurveTo(-8, -10, 8, 8, -9, 24); c.stroke();
    /* 앞쪽 귀 */
    c.beginPath(); c.moveTo(21, -19); c.bezierCurveTo(19, -36, 24, -55, 31, -55); c.bezierCurveTo(38, -51, 36, -32, 31, -20); c.closePath(); fill(m);
    c.beginPath(); c.moveTo(26, -23); c.bezierCurveTo(25, -36, 27, -47, 30, -49); c.bezierCurveTo(33, -45, 31, -32, 29, -23); c.closePath(); c.fillStyle = '#e9a9a0'; c.fill();
    dot(c, 31, -10, 3, '#1d1410'); dot(c, 32, -11, 1, '#fff'); dot(c, 42, -4, 2.2, '#b9665f');
    c.lineWidth = 1; c.beginPath(); c.moveTo(39, -1); c.lineTo(52, -3); c.moveTo(39, 1); c.lineTo(50, 5); c.stroke();
    c.restore();
  }
  /* 세대별 토끼 무리 (씨앗 고정: 손잡이를 앞뒤로 끌어도 같은 결과) */
  var N = 9, GEN = 6;
  function evolve(seed, favor, start) {
    var R = rng(seed), list = [start.slice()], w;
    for (var g = 1; g <= GEN; g++) {
      var p = list[g - 1], next = [];
      /* 눈에 덜 띄는 색일수록 살아남아 자손을 남길 가능성이 큼 */
      var wt = p.map(function (v) { var diff = Math.abs(v - favor); return favor === 1 ? 1 : (diff === 0 ? 3.4 : diff === 1 ? 1 : .25); });
      var tot = wt.reduce(function (a, b) { return a + b; }, 0);
      for (var i = 0; i < N; i++) { w = R() * tot; var j = 0; while (w > wt[j] && j < N - 1) { w -= wt[j]; j++; } var kid = p[j]; if (R() < .05) kid = cl(kid + (R() < .5 ? -1 : 1), 0, 2); next.push(kid); }
      if (g === GEN && favor !== 1) { var cnt = next.filter(function (v) { return v === favor; }).length; for (i = 0; i < N && cnt < 7; i++) if (next[i] !== favor) { next[i] = favor; cnt++; } }
      list.push(next);
    }
    return list;
  }
  function createRabbit() {
    var LEFT0 = [0, 1, 2, 1, 0, 2, 1, 0, 2], RIGHT0 = [2, 1, 0, 0, 2, 1, 1, 0, 2];
    var L = evolve(11, 2, LEFT0), Rr = evolve(29, 0, RIGHT0), Lm = evolve(11, 1, LEFT0), Rm = evolve(29, 1, RIGHT0);
    var SLOT = [[60, 130], [200, 110], [345, 140], [100, 235], [255, 225], [400, 250], [55, 340], [210, 345], [360, 355]];
    var S, seen, logs = [];
    function reset() { S = { split: false, gen: 0, rx: 150, ry: 690, drag: null, k: 0, t: 0, last: -1 }; seen = {}; }
    reset();
    function knobX() { return 470 + S.gen * 95; }
    function down(x, y) {
      if (!S.split && Math.hypot(x - S.rx, y - S.ry) < 90) { S.drag = 'river'; return true; }
      if (y > 610 && x > 420) { S.drag = 'time'; move(x, y); return true; }
      return false;
    }
    function move(x, y) {
      if (S.drag === 'river') { S.rx = x; S.ry = y; }
      if (S.drag === 'time') S.gen = cl(Math.round((x - 470) / 95), 0, GEN);
    }
    function count(a) { var o = [0, 0, 0]; a.forEach(function (v) { o[v]++; }); return o; }
    function pops() { return S.split ? [L[S.gen], Rr[S.gen]] : [Lm[S.gen], Rm[S.gen]]; }
    function up() {
      var d = S.drag; S.drag = null;
      if (d === 'river') { if (S.ry < 560 && Math.abs(S.rx - 560) < 220) { S.split = true; S.gen = 0; S.last = -1; seen.split = 1; logs.push('강이 생겨 <b>서식지가 둘로</b> 나뉘었어요 (왼쪽 검은 흙 · 오른쪽 모래땅)'); } S.rx = 150; S.ry = 690; return; }
      if (d === 'time' && S.gen > 0 && S.gen !== S.last) {
        S.last = S.gen; var p = pops(), a = count(p[0]), b = count(p[1]);
        if (!S.split) logs.push(S.gen + '번째 자손 · 나뉘기 전 · 세 가지 색이 섞여 있어요');
        else { logs.push(S.gen + '번째 자손 · 검은 흙: 어두운 <b>' + a[2] + '</b> 중간 ' + a[1] + ' 밝은 ' + a[0] + ' / 모래땅: 밝은 <b>' + b[0] + '</b> 중간 ' + b[1] + ' 어두운 ' + b[2]); seen['g' + S.gen] = 1; if (S.gen === GEN && !seen.end) { seen.end = 1; logs.push('비교 · 두 곳의 <b>많은 털색이 서로 달라졌어요</b>'); } }
      }
    }
    function step(dt) { S.t += dt; }
    function ground(c, x, w, base, spot, seed) { c.fillStyle = base; c.fillRect(x, 0, w, 500); var R = rng(seed); for (var i = 0; i < 260; i++) dot(c, x + R() * w, 40 + R() * 460, 2 + R() * 4, spot[i % 2]); }
    function draw(c) {
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, 1120, 760);
      c.save(); rr(c, 14, 14, 1092, 500, 18); c.clip();
      if (S.split) { ground(c, 14, 532, '#4a3628', ['#35261c', '#624a37'], 3); ground(c, 546, 560, '#e3d1a8', ['#cdb888', '#f3e6c4'], 9); }
      else ground(c, 14, 1092, '#a98a62', ['#8d714d', '#c2a57b'], 6);
      var p = pops();
      [0, 1].forEach(function (s) { p[s].forEach(function (col, i) { var x = (s ? 612 : 40) + SLOT[i][0], y = SLOT[i][1] + 14; rabbit(c, x, y, 1.05, col, (i + s) % 3 === 0); }); });
      if (S.split) { c.lineCap = 'butt'; [['#2f78b8', 92], ['#4fa3dc', 68]].forEach(function (q) { c.strokeStyle = q[0]; c.lineWidth = q[1]; c.beginPath(); c.moveTo(560, -10); c.bezierCurveTo(520, 130, 610, 300, 556, 520); c.stroke(); }); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 4; for (var i = 0; i < 6; i++) { var y = (i * 92 + S.t * 40) % 520; c.beginPath(); c.moveTo(545, y); c.quadraticCurveTo(562, y + 10, 578, y); c.stroke(); } }
      c.restore();
      if (S.split) { pill(c, '검은 흙 땅', 130, 52, '#fff', 20); pill(c, '모래땅', 1000, 52, '#fff', 20); }
      else pill(c, '한 곳에서 함께 사는 토끼들', 560, 52, '#fff', 20);
      /* 색별 마릿수 */
      var a = count(p[0]), b = count(p[1]);
      var rows = S.split ? [[14, a], [574, b]] : [[294, [a[0] + b[0], a[1] + b[1], a[2] + b[2]]]];
      rows.forEach(function (q) { rr(c, q[0], 524, 532, 66, 14); c.fillStyle = 'rgba(255,255,255,.08)'; c.fill(); [0, 1, 2].forEach(function (k) { var x = q[0] + 14 + k * 176; rr(c, x, 540, 34, 34, 8); c.fillStyle = COAT[k][0]; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke(); txt(c, COAT[k][2] + ' ' + q[1][k], x + 44, 567, '#fff', 24, 'left', 800); }); });
      /* 강 끌기 */
      rr(c, 14, 604, 380, 142, 16); c.fillStyle = 'rgba(255,255,255,.08)'; c.fill();
      if (!S.split) { txt(c, '강을 끌어 가운데에 놓기', 204, 636, '#9fd3ff', 20, 'center', 800); river(c, S.rx, S.ry); if (S.drag === 'river') { c.strokeStyle = YL; c.lineWidth = 4; c.setLineDash([12, 9]); c.beginPath(); c.moveTo(560, 24); c.lineTo(560, 505); c.stroke(); c.setLineDash([]); } }
      else { txt(c, '✓ 서식지가 나뉘었어요', 204, 682, '#7cf29a', 22, 'center', 800); }
      /* 시간 손잡이 */
      rr(c, 408, 604, 698, 142, 16); c.fillStyle = 'rgba(255,255,255,.08)'; c.fill();
      txt(c, '시간 손잡이 (아주 오랜 시간을 줄여 보여 줘요)', 757, 636, '#fff', 20, 'center', 800);
      c.strokeStyle = '#5b6b80'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(470, 676); c.lineTo(1040, 676); c.stroke();
      for (var g = 0; g <= GEN; g++) { dot(c, 470 + g * 95, 676, 7, g <= S.gen ? YL : '#9fb0c6'); txt(c, g === 0 ? '처음' : '' + g, 470 + g * 95, 730, '#c7d2e0', 18, 'center', 700); }
      dot(c, knobX(), 676, 24, YL); dot(c, knobX(), 676, 9, '#1d1d1f');
    }
    function river(c, x, y) { c.save(); c.translate(x, y); c.lineCap = 'round'; [['#2f78b8', 40], ['#4fa3dc', 26]].forEach(function (q) { c.strokeStyle = q[0]; c.lineWidth = q[1]; c.beginPath(); c.moveTo(-60, 14); c.bezierCurveTo(-30, -30, 20, 40, 60, -8); c.stroke(); }); c.restore(); }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: seen.end ? 2 : seen.split ? 1 : 0 }; } };
  }

  /* ---------- 바나나 ---------- */
  var VAR = [['A', '#f4d23c'], ['B', '#e8893a'], ['C', '#9ad65a'], ['D', '#d96f9d']];
  function plant(c, x, y, k, v, sick) {
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round';
    c.strokeStyle = sick > .5 ? '#7a6540' : '#6b8f3a'; c.lineWidth = 9; c.beginPath(); c.moveTo(0, 34); c.quadraticCurveTo(-3, 8, 1, -14); c.stroke();
    var lc = sick > .5 ? '#a8893f' : '#3f9b4a', ld = sick > .5 ? '#6f5a26' : '#24662f';
    [[-1, -.35], [1, -.35], [-1, .35], [1, .35], [0, -1]].forEach(function (a, i) {
      var dx = a[0] || .12, droop = sick * 26;
      c.save(); c.translate(1, -14); var ex = dx * 34, ey = a[1] * 20 - (i === 4 ? 14 : 6) + droop;
      var nx = -ey, ny = ex, n = Math.hypot(nx, ny) || 1; nx = nx / n * 11; ny = ny / n * 11;
      c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(ex * .3 + nx, ey * .3 + ny - 8, ex * .8 + nx, ey * .8 + ny, ex, ey); c.bezierCurveTo(ex * .8 - nx, ey * .8 - ny, ex * .3 - nx, ey * .3 - ny - 8, 0, 0); c.fillStyle = lc; c.fill(); c.strokeStyle = ld; c.lineWidth = 1.6; c.stroke(); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(ex * .5, ey * .5 - 6, ex, ey); c.stroke(); c.restore();
    });
    if (sick > .5) { dot(c, -16, -6, 3, '#4a2f14'); dot(c, 14, -18, 3.5, '#4a2f14'); dot(c, 8, 4, 2.5, '#4a2f14'); }
    else { c.strokeStyle = VAR[v][1]; c.lineWidth = 6; [[-7, -10], [0, -7], [7, -10]].forEach(function (p) { c.beginPath(); c.moveTo(p[0], p[1]); c.quadraticCurveTo(p[0] + 7, p[1] + 9, p[0] + 1, p[1] + 17); c.stroke(); }); }
    c.restore();
  }
  function germ(c, x, y, k) { c.save(); c.translate(x, y); c.scale(k, k); c.strokeStyle = '#7b4aa8'; c.lineWidth = 5; c.lineCap = 'round'; for (var i = 0; i < 10; i++) { var a = i * TAU / 10; c.beginPath(); c.moveTo(Math.cos(a) * 20, Math.sin(a) * 20); c.lineTo(Math.cos(a) * 34, Math.sin(a) * 34); c.stroke(); dot(c, Math.cos(a) * 36, Math.sin(a) * 36, 4.5, '#b183dd'); } dot(c, 0, 0, 23, '#8f5cc2'); dot(c, -7, -6, 5, '#d9b8f5'); dot(c, 8, 6, 3.5, '#d9b8f5'); c.restore(); }
  function createBanana() {
    var FV = [[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 1, 2, 3, 2, 3, 0, 1, 1, 0, 3, 2]];
    var S, logs = [];
    function reset() { S = { g: null, hit: [null, null], t: 0, done: [false, false] }; }
    reset();
    function pos(f, i) { return [(f ? 560 : 14) + 78 + (i % 4) * 130, 150 + Math.floor(i / 4) * 140]; }
    function down(x, y) { if (y > 560) { S.g = [x, y]; return true; } return false; }
    function move(x, y) { if (S.g) S.g = [x, y]; }
    function up() { var g = S.g; S.g = null; if (!g || g[1] > 540) return; var f = g[0] < 560 ? 0 : 1; if (S.hit[f]) return; var best = 0, d = 1e9, i; for (i = 0; i < 12; i++) { var p = pos(f, i), q = Math.hypot(p[0] - g[0], p[1] - g[1]); if (FV[f][i] === 0 && q < d) { d = q; best = i; } } S.hit[f] = { at: S.t, from: pos(f, best) }; }
    function sickOf(f, i) { if (!S.hit[f] || FV[f][i] !== 0) return 0; var p = pos(f, i), d = Math.hypot(p[0] - S.hit[f].from[0], p[1] - S.hit[f].from[1]); return cl((S.t - S.hit[f].at - d / 210) * 1.6, 0, 1); }
    function step(dt) {
      S.t += dt; [0, 1].forEach(function (f) { if (!S.hit[f] || S.done[f] || S.t - S.hit[f].at < 3.2) return; S.done[f] = true; var alive = FV[f].filter(function (v) { return v !== 0; }).length; logs.push((f ? '여러 품종 밭' : '한 품종(A) 밭') + ' · 12그루 중 <b>' + alive + '그루</b>가 살아남았어요'); if (S.done[0] && S.done[1]) logs.push('비교 · 품종이 여러 가지면 <b>모두 함께 잃을 위험이 작아요</b>'); });
    }
    function draw(c) {
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, 1120, 760);
      [0, 1].forEach(function (f) { var x = f ? 560 : 14; rr(c, x, 14, 546, 526, 18); c.fillStyle = '#4d3b2a'; c.fill(); txt(c, f ? '여러 품종 밭 (A·B·C·D)' : '한 품종 밭 (모두 A)', x + 273, 56, '#fff', 24, 'center', 900); for (var i = 0; i < 12; i++) { var p = pos(f, i), s = sickOf(f, i); plant(c, p[0], p[1], 1.15, FV[f][i], s); pill(c, VAR[FV[f][i]][0] + (s > .9 ? ' ✕' : ''), p[0], p[1] + 62, s > .9 ? '#ff8f8a' : VAR[FV[f][i]][1], 17); } if (S.hit[f]) germ(c, S.hit[f].from[0] + 30, S.hit[f].from[1] + 14, .5); if (S.g && !S.hit[f] && (S.g[0] < 560) === !f && S.g[1] < 540) { rr(c, x + 4, 18, 538, 518, 16); c.strokeStyle = YL; c.lineWidth = 4; c.setLineDash([12, 9]); c.stroke(); c.setLineDash([]); } });
      rr(c, 14, 566, 1092, 180, 16); c.fillStyle = 'rgba(255,255,255,.08)'; c.fill();
      if (!S.g) germ(c, 150, 656, 1.15);
      txt(c, '곰팡이병 (그림은 크게 키운 모형)', 250, 640, '#e0c3ff', 24, 'left', 900);
      txt(c, '두 밭에 하나씩 끌어다 놓아요', 250, 690, '#fff', 22, 'left', 700);
      if (S.g) germ(c, S.g[0], S.g[1], 1);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: (S.done[0] ? 1 : 0) + (S.done[1] ? 1 : 0) }; } };
  }

  /* ---------- 호랑이 얼굴 (눈 위 줄무늬가 저마다 다름) ---------- */
  function tiger(c, x, y, k, v) {
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round'; c.lineJoin = 'round';
    [-1, 1].forEach(function (s) { c.save(); c.scale(s, 1); c.beginPath(); c.moveTo(34, -52); c.bezierCurveTo(46, -86, 78, -76, 68, -38); c.closePath(); c.fillStyle = '#e8892f'; c.fill(); c.strokeStyle = '#4a2a10'; c.lineWidth = 3; c.stroke(); c.beginPath(); c.moveTo(43, -52); c.bezierCurveTo(52, -70, 68, -66, 62, -44); c.fillStyle = '#f6d3bd'; c.fill(); c.restore(); });
    c.beginPath(); c.moveTo(0, -64); c.bezierCurveTo(48, -66, 72, -30, 70, 4); c.bezierCurveTo(86, 22, 66, 34, 62, 32); c.bezierCurveTo(52, 62, 24, 70, 0, 70); c.bezierCurveTo(-24, 70, -52, 62, -62, 32); c.bezierCurveTo(-66, 34, -86, 22, -70, 4); c.bezierCurveTo(-72, -30, -48, -66, 0, -64); c.closePath(); var g = c.createRadialGradient(0, -10, 10, 0, 0, 90); g.addColorStop(0, '#f7a94c'); g.addColorStop(1, '#d9741c'); c.fillStyle = g; c.fill(); c.strokeStyle = '#4a2a10'; c.lineWidth = 3; c.stroke();
    c.beginPath(); c.moveTo(-40, 24); c.bezierCurveTo(-30, 4, -8, 12, 0, 24); c.bezierCurveTo(8, 12, 30, 4, 40, 24); c.bezierCurveTo(44, 52, 16, 62, 0, 58); c.bezierCurveTo(-16, 62, -44, 52, -40, 24); c.fillStyle = '#fff5e8'; c.fill();
    c.strokeStyle = '#2b1606'; c.lineWidth = 6; [-1, 1].forEach(function (s) { [[68, -2, 46, 4], [68, 16, 48, 16], [58, 38, 42, 30]].forEach(function (q) { c.beginPath(); c.moveTo(s * q[0], q[1]); c.quadraticCurveTo(s * (q[0] + q[2]) / 2, q[1] - 4, s * q[2], q[3]); c.stroke(); }); c.beginPath(); c.ellipse(s * 26, -8, 12, 8, s * -.2, 0, TAU); c.fillStyle = '#ffe680'; c.fill(); c.lineWidth = 2.5; c.stroke(); dot(c, s * 25, -8, 5, '#1c1008'); c.lineWidth = 6; });
    c.beginPath(); c.moveTo(-11, 22); c.quadraticCurveTo(0, 17, 11, 22); c.quadraticCurveTo(5, 34, 0, 34); c.quadraticCurveTo(-5, 34, -11, 22); c.fillStyle = '#b5524a'; c.fill(); c.lineWidth = 3; c.beginPath(); c.moveTo(0, 34); c.lineTo(0, 42); c.quadraticCurveTo(-8, 50, -18, 43); c.moveTo(0, 42); c.quadraticCurveTo(8, 50, 18, 43); c.stroke();
    /* 눈 위(이마) 줄무늬: 네 가지 */
    c.lineWidth = 6.5; c.beginPath();
    if (v === 0) { c.moveTo(-18, -48); c.lineTo(0, -28); c.lineTo(18, -48); c.moveTo(-32, -34); c.lineTo(-18, -24); c.moveTo(32, -34); c.lineTo(18, -24); }
    else if (v === 1) { c.moveTo(-20, -50); c.bezierCurveTo(-18, -20, 18, -20, 20, -50); c.moveTo(-36, -34); c.lineTo(-20, -28); c.moveTo(36, -34); c.lineTo(20, -28); }
    else if (v === 2) { c.moveTo(-28, -46); c.lineTo(-14, -28); c.lineTo(0, -46); c.lineTo(14, -28); c.lineTo(28, -46); }
    else { c.moveTo(0, -26); c.bezierCurveTo(-30, -42, -18, -58, 0, -44); c.bezierCurveTo(18, -58, 30, -42, 0, -26); c.moveTo(-36, -30); c.lineTo(-22, -24); c.moveTo(36, -30); c.lineTo(22, -24); }
    c.stroke(); c.restore();
  }

  window.LF4 = { createClam: createClam, createRabbit: createRabbit, createBanana: createBanana, clam: clam, rabbit: rabbit, plant: plant, germ: germ, tiger: tiger, COAT: COAT };
})();
