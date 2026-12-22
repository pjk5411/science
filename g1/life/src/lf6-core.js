/* 생물의 구성과 다양성 6차시 「생물의 5계」 · 생물 그림과 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   LF6.createGate : 생물 카드를 질문 갈림길(핵 → 균사 → 기관 → 광합성)에서 끌어 보내 계 찾기
   LF6.createBox  : 관찰 기록을 보고 생물 카드를 다섯 상자(계)에 나누기
   과학 약속
   - 5계는 나란히 놓인 다섯 무리. 위아래 서열이나 포함 관계로 그리지 않는다.
   - 원핵생물은 핵이 없을 뿐 유전물질은 있다.
   - 균계 대부분은 몸이 균사로 되어 있고(효모처럼 아닌 것도 있음), 광합성을 하지 않고 분해해 흡수한다.
   - 스트렙토미세스는 세균이므로 균계 예로 쓰지 않는다. 균계 세포벽을 펩티도글리칸이라 하지 않는다.
   - 미역은 뿌리·줄기·잎 같은 기관이 발달하지 않았다.
   - 세균·원생생물 그림은 크게 확대한 모형이라 실제 크기 비율이 아니다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2, F = 'px Pretendard Variable, Pretendard, system-ui', YL = '#ffd60a';
  function rr(c, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function box(c, x, y, w, h, r, fill, line, lw) { rr(c, x, y, w, h, r); c.fillStyle = fill; c.fill(); if (line) { c.strokeStyle = line; c.lineWidth = lw || 3; c.stroke(); } }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + F; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function P(c, d, fill, line, lw) { var p = new Path2D(d); if (fill) { c.fillStyle = fill; c.fill(p); } if (line) { c.strokeStyle = line; c.lineWidth = lw || 2.5; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(p); } return p; }
  function rnd(i) { var v = Math.sin(i * 91.7) * 43758.5; return v - Math.floor(v); }

  /* ---------- 생물 그림 (가운데 (0,0), 폭 약 170 · 높이 약 130) ---------- */
  function rod(c, x, y, a, len, w, fill, line) { c.save(); c.translate(x, y); c.rotate(a); box(c, -len / 2, -w / 2, len, w, w / 2, fill, line, 2.5); var i; for (i = 0; i < 7; i++) dot(c, -len * .28 + rnd(i + x) * len * .56, (rnd(i + y) - .5) * w * .45, 2, 'rgba(60,40,90,.45)'); c.restore(); }
  var O = {
    lacto: function (c) { rod(c, -34, -26, -.5, 74, 28, '#c9b2ee', '#6a4aa0'); rod(c, 24, -34, .2, 62, 27, '#c9b2ee', '#6a4aa0'); rod(c, 30, 22, -.9, 78, 29, '#bfa4ea', '#6a4aa0'); rod(c, -38, 30, .45, 66, 27, '#bfa4ea', '#6a4aa0'); },
    ecoli: function (c) { [[-12, -18, .35], [16, 24, -.25]].forEach(function (p, k) { c.strokeStyle = '#8c5a3c'; c.lineWidth = 2; for (var i = 0; i < 6; i++) { var sx = p[0] + (i < 3 ? -44 : 44), sy = p[1] + (i % 3 - 1) * 12; c.beginPath(); c.moveTo(sx, sy); c.bezierCurveTo(sx + (i < 3 ? -16 : 16), sy - 12, sx + (i < 3 ? -24 : 24), sy + 16, sx + (i < 3 ? -38 : 38), sy + (i % 3 - 1) * 9); c.stroke(); } rod(c, p[0], p[1], p[2], 92, 40, k ? '#f0b487' : '#f4c39a', '#8c5a3c'); }); },
    cyano: function (c) { var i, pts = []; for (i = 0; i < 11; i++) pts.push([-74 + i * 14.8, Math.sin(i * .62) * 30 - 2]); pts.forEach(function (p, i) { dot(c, p[0], p[1], 14, '#2f7d68'); dot(c, p[0], p[1], 11, i === 7 ? '#a9d8a0' : '#4fae8c'); dot(c, p[0] - 4, p[1] - 4, 3, 'rgba(255,255,255,.4)'); }); },
    amoeba: function (c) { var p = P(c, 'M-20 -34 C4 -40 8 -66 30 -60 C46 -54 26 -30 46 -22 C70 -18 90 -20 84 0 C78 16 48 4 42 22 C38 40 58 58 36 62 C18 64 14 36 -6 38 C-28 40 -44 62 -60 48 C-72 34 -38 24 -44 8 C-52 -6 -88 4 -82 -20 C-76 -38 -44 -16 -20 -34Z', '#b8d9e8', '#4a7f9a', 3); c.save(); c.clip(p); for (var i = 0; i < 40; i++) dot(c, -70 + rnd(i) * 140, -52 + rnd(i + 50) * 104, 1.5 + rnd(i + 9) * 2.5, 'rgba(70,115,140,.4)'); c.restore(); dot(c, -8, -2, 17, '#6c5a9e'); dot(c, -12, -7, 6, '#8d7bc0'); dot(c, 24, 8, 10, '#e3f3fa'); },
    paramecium: function (c) { c.save(); c.rotate(-.35); var i; c.strokeStyle = '#5d8f6c'; c.lineWidth = 1.6; for (i = 0; i < 52; i++) { var a = i / 52 * TAU, ex = Math.cos(a) * 82, ey = Math.sin(a) * 34; c.beginPath(); c.moveTo(ex, ey); c.lineTo(ex + Math.cos(a) * 9 - 3, ey + Math.sin(a) * 11); c.stroke(); } P(c, 'M-82 2 C-80 -28 -38 -36 2 -32 C48 -30 82 -20 82 0 C80 24 50 36 10 34 C-30 34 -80 28 -82 2Z', '#c4e3bd', '#4d7d5c', 3); P(c, 'M38 -28 C20 -8 4 0 -10 4 C6 12 30 -2 50 -24', '#a3cc9c', '#4d7d5c', 2); c.fillStyle = '#6c5a9e'; c.beginPath(); c.ellipse(-12, 0 - 8, 22, 13, -.2, 0, TAU); c.fill(); [[-52, 4], [46, 12]].forEach(function (p) { dot(c, p[0], p[1], 8, '#eef8ee'); for (var k = 0; k < 6; k++) { c.beginPath(); c.moveTo(p[0] + Math.cos(k) * 8, p[1] + Math.sin(k) * 8); c.lineTo(p[0] + Math.cos(k) * 15, p[1] + Math.sin(k) * 15); c.stroke(); } }); for (i = 0; i < 12; i++) dot(c, -40 + rnd(i + 3) * 80, 8 + rnd(i + 7) * 18, 3, '#d9a94a'); c.restore(); },
    euglena: function (c) { c.save(); c.rotate(-.25); P(c, 'M66 -6 C86 -24 76 -46 96 -52', null, '#3f7d3a', 2.6); var p = P(c, 'M-84 6 C-56 -8 -30 -30 14 -30 C50 -30 70 -14 70 -2 C68 16 38 28 8 26 C-30 24 -58 14 -84 6Z', '#a8d870', '#3f7d3a', 3); c.save(); c.clip(p); for (var i = 0; i < 16; i++) { c.fillStyle = '#4f9a36'; c.beginPath(); c.ellipse(-44 + rnd(i) * 92, -20 + rnd(i + 20) * 40, 9, 5, rnd(i + 5) * 3, 0, TAU); c.fill(); } c.restore(); dot(c, 4, -2, 14, '#6c5a9e'); dot(c, 52, -12, 6, '#d9432f'); c.restore(); },
    kelp: function (c) {
      P(c, 'M-4 58 C-20 58 -26 68 -34 70 M-2 60 C-6 66 -12 68 -12 74 M2 59 C14 60 20 68 32 68', null, '#4f4a1c', 5);
      /* 미역: 가운데 굵은 줄 양옆으로 깊게 갈라져 물결치는 몸 */
      [-1, 1].forEach(function (s) { for (var i = 0; i < 5; i++) { var y = -46 + i * 20, L = 40 + (i < 3 ? i * 12 : (4 - i) * 14 + 20), w = s * L; P(c, 'M0 ' + (y - 8) + ' C' + (w * .3) + ' ' + (y - 16) + ' ' + (w * .6) + ' ' + (y - 2) + ' ' + w + ' ' + (y + 4 + i) + ' C' + (w * 1.06) + ' ' + (y + 16) + ' ' + (w * .76) + ' ' + (y + 10) + ' ' + (w * .66) + ' ' + (y + 19) + ' C' + (w * .4) + ' ' + (y + 8) + ' ' + (w * .25) + ' ' + (y + 18) + ' 0 ' + (y + 12) + 'Z', i % 2 ? '#6d6a26' : '#7b7529', '#45420f', 2); } });
      P(c, 'M0 -68 C-12 -60 -10 -48 0 -40 C10 -48 12 -60 0 -68Z', '#7b7529', '#45420f', 2);
      P(c, 'M0 -52 C-4 -10 4 24 0 60', null, '#a99a45', 7);
    },
    shiitake: function (c) { P(c, 'M-18 4 C-20 30 -24 52 -18 62 C-6 68 14 68 22 60 C24 46 18 24 18 4Z', '#efe2c4', '#8c7348'); P(c, 'M-72 8 C-60 26 -20 30 0 30 C24 30 62 26 74 6 C40 14 -36 16 -72 8Z', '#e6d3aa', '#8c7348', 2); for (var i = -5; i <= 5; i++) P(c, 'M' + (i * 12) + ' 16 L' + (i * 7) + ' 29', null, '#a98c58', 1.4); var p = P(c, 'M-74 9 C-80 -28 -38 -60 2 -60 C46 -60 82 -26 76 7 C50 20 -44 22 -74 9Z', '#8a5630', '#4f2c12', 3); c.save(); c.clip(p); for (i = 0; i < 16; i++) { c.fillStyle = 'rgba(245,225,190,.75)'; c.beginPath(); c.ellipse(-58 + rnd(i + 1) * 118, -48 + rnd(i + 31) * 52, 7, 3, rnd(i) * 3, 0, TAU); c.fill(); } c.restore(); },
    penic: function (c) { O.fungus(c, '#4f9d86', '#2f6f5e', false); },
    asper: function (c) { O.fungus(c, '#d8b341', '#96781e', true); },
    fungus: function (c, sp, dk, round) { P(c, 'M-84 50 C-50 42 -30 58 0 48 C28 40 52 58 84 46 M-40 50 C-46 62 -62 62 -70 70 M20 47 C30 60 46 60 52 70 M-4 50 C-4 62 -14 66 -16 74', null, '#e8e2d2', 5); [[-48, 49, -34], [0, 48, -52], [46, 50, -28]].forEach(function (s, k) { var x = s[0], ty = s[2]; P(c, 'M' + x + ' ' + s[1] + ' C' + (x - 4) + ' 20 ' + (x + 6) + ' 0 ' + x + ' ' + ty, null, '#e8e2d2', 5); if (round) { dot(c, x, ty, 11, '#e8e2d2'); for (var i = 0; i < 40; i++) { var a = rnd(i + k) * TAU, r = 12 + rnd(i + 40) * 14; dot(c, x + Math.cos(a) * r, ty + Math.sin(a) * r, 4, i % 3 ? sp : dk); } } else for (var j = -2; j <= 2; j++) { P(c, 'M' + x + ' ' + (ty + 4) + ' L' + (x + j * 8) + ' ' + (ty - 10), null, '#e8e2d2', 4); for (var m = 0; m < 4; m++) dot(c, x + j * (9 + m * 2.4), ty - 14 - m * 7, 4, m % 2 ? sp : dk); } }); },
    pine: function (c) { P(c, 'M-10 68 C-6 40 -10 10 -2 -20 L6 -20 C10 12 6 40 14 68Z', '#8a5a34', '#4f3018'); [[0, -58, 34], [-34, -30, 36], [36, -28, 36], [-48, 8, 34], [48, 10, 34], [2, -16, 40]].forEach(function (q, k) { for (var i = 0; i < 70; i++) { var a = rnd(i + k * 9) * TAU, r = rnd(i + 70 + k) * q[2], x = q[0] + Math.cos(a) * r, y = q[1] + Math.sin(a) * r * .55; P(c, 'M' + x + ' ' + y + 'l' + (-9 + rnd(i) * 18) + ' ' + (-8 + rnd(i + 3) * 12), null, i % 3 ? '#2f7a45' : '#4a9a5a', 2.2); } }); P(c, 'M2 6 C-10 14 -8 28 2 32 C12 28 14 14 2 6Z', '#a8743c', '#5f3c18', 2); },
    fern: function (c) { [[0, 0], [-1, 1], [1, 1]].forEach(function (f, k) { var sx = 0, sy = 66, ex = f[0] * 66, ey = k ? -22 : -66, mx = f[0] * 16, my = -30; P(c, 'M' + sx + ' ' + sy + ' Q' + mx + ' ' + my + ' ' + ex + ' ' + ey, null, '#3f7d32', 4); for (var i = 2; i < 12; i++) { var u = i / 12.5, v = 1 - u, x = v * v * sx + 2 * v * u * mx + u * u * ex, y = v * v * sy + 2 * v * u * my + u * u * ey, ta = Math.atan2(2 * v * (my - sy) + 2 * u * (ey - my), 2 * v * (mx - sx) + 2 * u * (ex - mx)), len = 28 * (1 - u * .75); [-1, 1].forEach(function (s) { c.save(); c.translate(x, y); c.rotate(ta + s * 1.15); c.fillStyle = s > 0 ? '#5cab44' : '#4b9838'; c.beginPath(); c.ellipse(len / 2, 0, len / 2, len * .2, 0, 0, TAU); c.fill(); c.restore(); }); } }); }
  };
  var ANI = { jindo: 1, frog: 1, shark: 1, hen: 1, butterfly: 1 };
  function org(c, key, x, y, k) {
    if (ANI[key]) { window.LF5.animal(c, key, x, y, k * .8); return; }
    c.save(); c.translate(x, y); c.scale(k, k); O[key](c); c.restore();
  }

  var KD = [
    { id: 'mon', nm: '원핵생물계', col: '#9b7bd6' },
    { id: 'pro', nm: '원생생물계', col: '#3f8fb5' },
    { id: 'fun', nm: '균계', col: '#b9854a' },
    { id: 'pla', nm: '식물계', col: '#4f9a55' },
    { id: 'ani', nm: '동물계', col: '#c9655a' }
  ];
  /* n 핵, h 균사, o 기관 발달, p 광합성, obs 관찰 기록 */
  var SP = {
    lacto: { nm: '젖산균', k: 0, obs: ['핵이 없어요', '세포벽이 있어요', '세포 1개'] },
    ecoli: { nm: '대장균', k: 0, obs: ['핵이 없어요', '세포벽이 있어요', '세포 1개'] },
    cyano: { nm: '남세균', k: 0, obs: ['핵이 없어요', '세포벽이 있어요', '광합성을 해요'] },
    paramecium: { nm: '짚신벌레', k: 1, obs: ['핵이 있어요', '세포 1개', '기관이 없어요'] },
    amoeba: { nm: '아메바', k: 1, obs: ['핵이 있어요', '세포 1개', '세포벽이 없어요'] },
    euglena: { nm: '유글레나', k: 1, obs: ['핵이 있어요', '세포 1개', '광합성을 해요'] },
    kelp: { nm: '미역', k: 1, obs: ['핵이 있어요', '뿌리·줄기·잎이 발달 안 함', '광합성을 해요'] },
    shiitake: { nm: '표고버섯', k: 2, obs: ['핵이 있어요', '몸이 균사로 되어 있어요', '광합성을 안 해요'] },
    penic: { nm: '푸른곰팡이', k: 2, obs: ['핵이 있어요', '몸이 균사로 되어 있어요', '광합성을 안 해요'] },
    asper: { nm: '누룩곰팡이', k: 2, obs: ['핵이 있어요', '몸이 균사로 되어 있어요', '광합성을 안 해요'] },
    pine: { nm: '소나무', k: 3, obs: ['핵이 있어요', '뿌리·줄기·잎이 있어요', '광합성을 해요'] },
    fern: { nm: '고사리', k: 3, obs: ['핵이 있어요', '뿌리·줄기·잎이 있어요', '광합성을 해요'] },
    jindo: { nm: '개', k: 4, obs: ['핵이 있어요', '세포벽이 없어요', '먹이를 먹어요'] },
    frog: { nm: '개구리', k: 4, obs: ['핵이 있어요', '세포벽이 없어요', '먹이를 먹어요'] },
    shark: { nm: '상어', k: 4, obs: ['핵이 있어요', '세포벽이 없어요', '먹이를 먹어요'] }
  };

  function base(api, logs) {
    api.step = api.step || function () { };
    api.take = function () { return logs.splice(0); };
    return api;
  }

  /* ================= 실험 1 · 질문 갈림길 ================= */
  var QS = [
    { q: '뚜렷한 핵이 있나요?', yes: 1, no: 0 },
    { q: '몸이 실 모양의 균사로 되어 있나요?', yes: 2, no: 2 },
    { q: '뿌리·줄기·잎 같은 기관이 발달했나요?', yes: 3, no: 1 },
    { q: '광합성을 하나요?', yes: 3, no: 4 }
  ];
  var LIST = ['lacto', 'paramecium', 'kelp', 'shiitake', 'pine', 'jindo'];
  /* 각 질문의 [예] 답 */
  var ANS = { lacto: [0], paramecium: [1, 0, 0], kelp: [1, 0, 0], shiitake: [1, 1], pine: [1, 0, 1, 1], jindo: [1, 0, 1, 0] };
  QS[2].q = '기관이 발달했나요?';
  function createGate() {
    var logs = [], done = {}, S;
    function fresh(k) { S = { key: k || null, step: 0, x: 560, y: 345, drag: false, end: -1, note: '', t: 0 }; }
    fresh();
    var BY = 620, NO = [30, 470, 330, 150], YES = [760, 470, 330, 150];
    function pick(i) { return { x: 18 + i * 182, y: 640, w: 176, h: 104 }; }
    function inb(x, y, b) { var x0 = b.x !== undefined ? b.x : b[0], y0 = b.x !== undefined ? b.y : b[1], w = b.x !== undefined ? b.w : b[2], h = b.x !== undefined ? b.h : b[3]; return x > x0 && x < x0 + w && y > y0 && y < y0 + h; }
    function down(x, y) {
      for (var i = 0; i < 6; i++) if (inb(x, y, pick(i))) { fresh(LIST[i]); return false; }
      if (S.key && S.end < 0 && Math.abs(x - S.x) < 120 && Math.abs(y - S.y) < 110) { S.drag = true; S.ox = x - S.x; S.oy = y - S.y; return true; }
      return false;
    }
    function move(x, y) { if (S.drag) { S.x = cl(x - S.ox, 110, 1010); S.y = cl(y - S.oy, 230, 530); } }
    function up() {
      if (!S.drag) return; S.drag = false;
      var say = inb(S.x, S.y, YES) ? 1 : inb(S.x, S.y, NO) ? 0 : -1;
      S.x = 560; S.y = 345;
      if (say < 0) return;
      var right = ANS[S.key][S.step];
      if (say !== right) { S.note = '왼쪽 위 관찰 기록을 다시 살펴봐요'; return; }
      var k = SP[S.key].k, last = S.step === ANS[S.key].length - 1;
      S.note = '';
      if (last) { S.end = k; done[S.key] = 1; logs.push('<b>' + SP[S.key].nm + '</b> → ' + KD[k].nm); }
      else S.step++;
    }
    function draw(c) {
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, 1120, 760);
      LIST.forEach(function (k, i) { var b = pick(i), on = S.key === k; box(c, b.x, b.y, b.w, b.h, 14, on ? '#0A84FF' : done[k] ? '#23402f' : '#2c2c2e', on ? '#fff' : '#58585c', 2); org(c, k, b.x + b.w / 2, b.y + 38, .42); txt(c, SP[k].nm + (done[k] ? ' ✓' : ''), b.x + b.w / 2, b.y + 92, '#fff', 24, 'center', 900); });
      if (!S.key) { txt(c, '아래에서 생물 카드를 하나 골라요', 560, 340, YL, 34, 'center', 900); txt(c, '질문에 답하며 어느 계인지 찾아가요', 560, 400, '#c7d2e0', 26, 'center', 700); return; }
      var s = SP[S.key];
      box(c, 24, 20, 400, 156, 16, 'rgba(255,255,255,.08)'); txt(c, '관찰 기록', 44, 52, '#9fd3ff', 22, 'left', 900);
      s.obs.forEach(function (o, i) { txt(c, '· ' + o, 44, 90 + i * 34, '#fff', 22, 'left', 700); });
      if (S.end >= 0) {
        var kd = KD[S.end];
        box(c, 300, 200, 520, 400, 24, kd.col, '#fff', 4); box(c, 330, 222, 460, 250, 18, '#f4efe4'); org(c, S.key, 560, 347, 1.35);
        txt(c, s.nm, 560, 522, '#fff', 32, 'center', 900); txt(c, kd.nm, 560, 578, '#fff', 44, 'center', 900);
        txt(c, '아래에서 다른 생물을 골라요', 975, 330, YL, 20, 'center', 800);
        return;
      }
      box(c, 450, 20, 646, 156, 16, '#1b2739', '#5b93d6', 3); txt(c, '질문 ' + (S.step + 1), 773, 62, '#9fd3ff', 24, 'center', 900); txt(c, QS[S.step].q, 773, 122, '#fff', 30, 'center', 900);
      [[NO, '아니요', '#3a2430', '#d5707f'], [YES, '예', '#1d3326', '#5fae7e']].forEach(function (g) { box(c, g[0][0], g[0][1], g[0][2], g[0][3], 20, g[2], g[3], 4); txt(c, g[1], g[0][0] + g[0][2] / 2, g[0][1] + 92, '#fff', 42, 'center', 900); });
      box(c, S.x - 105, S.y - 92, 210, 184, 18, '#f4efe4', S.drag ? YL : '#b9ad96', S.drag ? 6 : 2); org(c, S.key, S.x, S.y - 18, .85); txt(c, s.nm, S.x, S.y + 76, '#2a241b', 28, 'center', 900);
      if (S.note) txt(c, S.note, 560, 214, YL, 24, 'center', 900);
      else if (!S.drag) txt(c, '카드를 「예」나 「아니요」로 끌어요', 560, 214, '#c7d2e0', 22, 'center', 700);
    }
    return base({ draw: draw, down: down, move: move, up: up, reset: function () { fresh(); }, info: function () { return { n: Object.keys(done).length }; } }, logs);
  }

  /* ================= 실험 2 · 다섯 상자 ================= */
  var CARDS = ['fern', 'ecoli', 'frog', 'asper', 'euglena', 'cyano', 'shark', 'penic', 'amoeba', 'pine'];
  function createBox() {
    var logs = [], done = {}, S;
    function home(i) { return [118 + (i % 5) * 221, 472 + Math.floor(i / 5) * 168]; }
    function fresh() { S = { card: CARDS.map(function (k, i) { var h = home(i); return { k: k, x: h[0], y: h[1], in: -1 }; }), drag: null, sel: null, note: '' }; done = {}; }
    fresh();
    function bx(i) { return [10 + i * 222, 14, 212, 330]; }
    function layout() { var n = [0, 0, 0, 0, 0]; S.card.forEach(function (d, i) { if (d === S.drag) return; if (d.in >= 0) { var b = bx(d.in), m = n[d.in]++; d.x = b[0] + 106; d.y = 108 + m * 80; } else { var h = home(i); d.x = h[0]; d.y = h[1]; } }); }
    function down(x, y) {
      for (var i = S.card.length - 1; i >= 0; i--) { var d = S.card[i], w = d.in >= 0 ? 98 : 104, h = d.in >= 0 ? 38 : 80; if (Math.abs(x - d.x) < w && Math.abs(y - d.y) < h) { S.sel = d; S.note = ''; if (d.in >= 0) return false; S.drag = d; S.ox = x - d.x; S.oy = y - d.y; return true; } }
      return false;
    }
    function move(x, y) { if (S.drag) { S.drag.x = cl(x - S.ox, 100, 1020); S.drag.y = cl(y - S.oy, 90, 680); } }
    function up() {
      var d = S.drag; if (!d) return; S.drag = null;
      for (var i = 0; i < 5; i++) { var b = bx(i); if (d.x > b[0] && d.x < b[0] + b[2] && d.y > b[1] && d.y < b[1] + b[3]) {
        if (i === SP[d.k].k) { d.in = i; done[d.k] = 1; logs.push('<b>' + SP[d.k].nm + '</b> → ' + KD[i].nm + ' · ' + SP[d.k].obs.slice(0, 2).join(', ')); }
        else S.note = SP[d.k].nm + ': 관찰 기록을 다시 읽어 봐요';
      } }
      layout();
    }
    function draw(c) {
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, 1120, 760);
      KD.forEach(function (k, i) { var b = bx(i); box(c, b[0], b[1], b[2], b[3], 16, 'rgba(255,255,255,.06)', k.col, 4); box(c, b[0], b[1], b[2], 46, 16, k.col); txt(c, k.nm, b[0] + 106, b[1] + 33, '#fff', 26, 'center', 900); });
      var s = S.sel && SP[S.sel.k];
      box(c, 10, 354, 1100, 34, 10, 'rgba(255,255,255,.09)');
      var left = S.card.some(function (d) { return d.in < 0; });
      txt(c, S.note ? S.note + '  (' + s.obs.join(' · ') + ')' : s ? s.nm + ': ' + s.obs.join(' · ') : left ? '카드를 누르면 관찰 기록이 보여요. 알맞은 상자로 끌어요' : '열 가지 생물을 모두 나눴어요', 560, 379, S.note ? YL : '#fff', 19, 'center', 800);
      function card(d) {
        if (d.in >= 0 && d !== S.drag) { box(c, d.x - 98, d.y - 36, 196, 72, 12, '#f4efe4'); org(c, d.k, d.x - 56, d.y, .4); txt(c, SP[d.k].nm, d.x + 34, d.y + 8, '#2a241b', 19, 'center', 900); return; }
        box(c, d.x - 104, d.y - 78, 208, 156, 16, '#f4efe4', d === S.drag ? YL : d === S.sel ? '#0A84FF' : '#b9ad96', d === S.drag || d === S.sel ? 6 : 2); org(c, d.k, d.x, d.y - 16, .7); txt(c, SP[d.k].nm, d.x, d.y + 62, '#2a241b', 24, 'center', 900);
      }
      S.card.forEach(function (d) { if (d !== S.drag) card(d); }); if (S.drag) card(S.drag);
    }
    return base({ draw: draw, down: down, move: move, up: up, reset: fresh, info: function () { return { n: Object.keys(done).length }; } }, logs);
  }

  window.LF6 = { createGate: createGate, createBox: createBox, org: org, SP: SP, KD: KD };
})();
