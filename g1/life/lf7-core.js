/* 생물의 구성과 다양성 7차시 「생물다양성보전의 필요성」 · 생물 그림과 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   LF7.createWeb  : 생태 그물에서 생물 하나를 끌어 빼고, 다른 생물에게 번지는 영향 보기 (종류가 적은 곳 ↔ 많은 곳)
   LF7.createGift : 생물 카드를 사람이 받는 도움 상자에 끌어 잇기
   과학 약속
   - 그물은 관계를 단순하게 줄인 예시 모형. 실제 생태계는 훨씬 복잡하고 결과도 여러 가지다.
   - 화살표는 먹히는 생물 → 먹는 생물. 먹이가 모두 사라진 생물은 「사라질 수 있다」, 일부만 사라지면 「먹이가 줄어든다」.
   - 사라진 생물에게 먹히던 생물은 「늘어날 수 있다」.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2, F = 'px Pretendard Variable, Pretendard, system-ui', YL = '#ffd60a';
  function rr(c, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function box(c, x, y, w, h, r, fill, line, lw) { rr(c, x, y, w, h, r); c.fillStyle = fill; c.fill(); if (line) { c.strokeStyle = line; c.lineWidth = lw || 3; c.stroke(); } }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + F; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function P(c, d, fill, line, lw) { var p = new Path2D(d); if (fill) { c.fillStyle = fill; c.fill(p); } if (line) { c.strokeStyle = line; c.lineWidth = lw || 2.5; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(p); } return p; }
  function rnd(i) { var v = Math.sin(i * 57.3) * 43758.5; return v - Math.floor(v); }
  function leaf(c, x, y, a, len, w, fill, line) { c.save(); c.translate(x, y); c.rotate(a); P(c, 'M0 0 C' + len * .3 + ' ' + -w + ' ' + len * .75 + ' ' + -w * .8 + ' ' + len + ' 0 C' + len * .75 + ' ' + w * .8 + ' ' + len * .3 + ' ' + w + ' 0 0Z', fill, line, 1.5); c.restore(); }
  function eye(c, x, y, r) { dot(c, x, y, r, '#171310'); dot(c, x + r * .35, y - r * .35, r * .36, '#fff'); }

  /* ---------- 생물 그림 (가운데 (0,0), 폭 약 170 · 높이 약 130) ---------- */
  var O = {
    grass: function (c) { [-58, -40, -24, -8, 8, 24, 42, 58].forEach(function (x, i) { var h = 62 + rnd(i) * 52, b = (rnd(i + 9) - .5) * 60; P(c, 'M' + (x - 7) + ' 58 C' + (x - 4) + ' 20 ' + (x + b * .3) + ' ' + (58 - h * .8) + ' ' + (x + b) + ' ' + (58 - h) + ' C' + (x + b * .4 + 6) + ' ' + (58 - h * .7) + ' ' + (x + 8) + ' 20 ' + (x + 7) + ' 58Z', i % 2 ? '#6fae3f' : '#57982f', '#3d701f', 1.5); }); P(c, 'M-72 60 C-40 54 40 54 72 60', null, '#7a5a30', 6); },
    flower: function (c) { [[-36, -12, '#f3a0c0'], [32, -28, '#ffd257'], [6, 6, '#a58ae0']].forEach(function (f, k) { var x = f[0], y = f[1]; P(c, 'M' + x * .3 + ' 62 C' + x * .5 + ' 40 ' + x + ' ' + (y + 34) + ' ' + x + ' ' + y, null, '#4a8a34', 5); leaf(c, x * .55, 38, k % 2 ? -.5 : 3.5, 30, 10, '#5fa83f', '#3d701f'); for (var i = 0; i < 6; i++) leaf(c, x, y, i / 6 * TAU + k, 27, 12, f[2], 'rgba(90,40,70,.45)'); dot(c, x, y, 7, '#a8661c'); }); },
    oak: function (c) { P(c, 'M-13 64 C-6 40 -12 18 -34 -4 L-22 -8 C-10 2 -6 8 -3 14 C-2 -4 0 -14 4 -26 L12 -24 C8 -8 8 4 10 16 C16 4 24 -2 36 -8 L42 0 C20 14 8 36 18 64Z', '#8a5a34', '#4f3018', 2.5); [[-38, -22, 34], [2, -40, 38], [42, -24, 32], [-16, -6, 26], [22, -8, 26]].forEach(function (q, k) { for (var i = 0; i < 34; i++) { var a = rnd(i + k * 40) * TAU, r = Math.sqrt(rnd(i + k * 17 + 3)) * q[2]; leaf(c, q[0] + Math.cos(a) * r, q[1] + Math.sin(a) * r * .75, rnd(i + 5) * TAU, 17, 8, i % 3 ? '#3f8a3a' : '#5aa548', '#2c6428'); } }); [[-34, 2], [30, 6]].forEach(function (p) { P(c, 'M' + p[0] + ' ' + p[1] + ' C' + (p[0] - 8) + ' ' + (p[1] + 4) + ' ' + (p[0] - 6) + ' ' + (p[1] + 18) + ' ' + p[0] + ' ' + (p[1] + 21) + ' C' + (p[0] + 6) + ' ' + (p[1] + 18) + ' ' + (p[0] + 8) + ' ' + (p[1] + 4) + ' ' + p[0] + ' ' + p[1] + 'Z', '#c08a3e', '#6f4a18', 1.5); P(c, 'M' + (p[0] - 8) + ' ' + (p[1] + 5) + ' C' + (p[0] - 6) + ' ' + (p[1] - 4) + ' ' + (p[0] + 6) + ' ' + (p[1] - 4) + ' ' + (p[0] + 8) + ' ' + (p[1] + 5) + 'Z', '#6f4a18'); }); },
    apple: function (c) { P(c, 'M-12 64 C-6 40 -8 20 -26 2 L-16 -4 C-6 8 -3 10 -2 14 C-1 2 1 -6 6 -14 L14 -10 C8 0 8 10 9 18 C16 8 22 4 30 0 L34 8 C16 20 10 40 16 64Z', '#8a5a34', '#4f3018', 2.5); [[-38, -20, 34], [2, -40, 38], [40, -22, 34], [-14, -8, 26], [20, -8, 26]].forEach(function (q, k) { for (var i = 0; i < 34; i++) { var a = rnd(i + k * 40) * TAU, r = Math.sqrt(rnd(i + k * 17 + 3)) * q[2]; leaf(c, q[0] + Math.cos(a) * r, q[1] + Math.sin(a) * r * .75, rnd(i + 5) * TAU, 17, 9, i % 3 ? '#3f8a3a' : '#5aa548', '#2c6428'); } }); },
    hopper: function (c) { P(c, 'M-8 14 L-44 -34 L-58 40 L-72 46 M24 20 L22 44 L34 50 M46 18 L54 40 L68 44 M2 18 L-4 44 L6 50', null, '#3f6a1c', 5); P(c, 'M-4 12 C-20 -14 -34 -30 -44 -34 C-46 -22 -34 8 -16 20Z', '#79a83a', '#3f6a1c', 2); P(c, 'M-70 14 C-40 -12 10 -16 46 -10 C66 -6 74 4 70 16 C56 28 20 28 -10 24 C-36 22 -60 22 -70 14Z', '#92c34a', '#3f6a1c', 2.5); P(c, 'M-68 8 C-36 -18 4 -14 34 -4 C6 4 -30 10 -68 8Z', '#6f9c34', '#3f6a1c', 1.5); P(c, 'M42 -9 C40 2 40 14 46 24 M-30 20 q4 -8 0 -14 M-12 24 q4 -10 0 -18', null, '#3f6a1c', 1.8); P(c, 'M62 -4 C68 -30 56 -48 30 -58 M68 -2 C86 -24 84 -42 70 -58', null, '#3f6a1c', 2.2); eye(c, 58, 2, 7); P(c, 'M66 16 q-6 4 -12 2', null, '#3f6a1c', 2); },
    bee: function (c) { [[-12, -26, -.5], [22, -28, .25]].forEach(function (w) { c.save(); c.translate(w[0], w[1]); c.rotate(w[2]); P(c, 'M0 20 C-30 0 -26 -38 0 -40 C24 -36 24 0 0 20Z', 'rgba(215,240,255,.82)', '#6f95b0', 2); P(c, 'M0 18 C-4 -4 -8 -20 -10 -30 M0 8 C8 -8 10 -18 10 -28', null, '#8fb0c8', 1.4); c.restore(); }); var b = P(c, 'M-64 12 C-52 -20 -6 -26 20 -8 C30 0 30 24 16 34 C-12 48 -50 38 -64 12Z', '#f4bb1e', '#4a3208', 2.5); c.save(); c.clip(b); [-40, -18, 4].forEach(function (x) { P(c, 'M' + x + ' -26 C' + (x + 12) + ' -2 ' + (x + 12) + ' 24 ' + x + ' 48 L' + (x + 11) + ' 48 C' + (x + 23) + ' 24 ' + (x + 23) + ' -2 ' + (x + 11) + ' -26Z', '#3a2606'); }); c.restore(); P(c, 'M-64 12 L-76 16 L-63 19Z', '#3a2606'); P(c, 'M20 -6 C34 -18 58 -14 62 4 C66 22 48 34 32 28 C22 22 16 8 20 -6Z', '#5a3c0c', '#2a1c04', 2); P(c, 'M46 -13 C50 -34 62 -42 74 -40 M56 -9 C68 -24 78 -26 86 -18 M-6 38 l-6 16 l-8 3 M14 36 l2 17 l9 4 M34 28 l12 14 l10 1', null, '#3a2606', 3.4); c.fillStyle = '#120d06'; c.beginPath(); c.ellipse(48, 4, 7, 10, .2, 0, TAU); c.fill(); dot(c, 50, 0, 2.6, '#fff'); },
    squirrel: function (c) { P(c, 'M-22 46 C-72 50 -92 4 -72 -34 C-56 -66 -16 -66 -10 -40 C-6 -24 -24 -14 -32 -24 C-48 -10 -40 16 -10 24Z', '#b5672c', '#6b3411', 2.5); P(c, 'M-58 24 C-74 4 -70 -28 -48 -44 M-46 30 C-60 8 -58 -16 -42 -32', null, 'rgba(255,220,180,.5)', 3); var b = P(c, 'M-24 46 C-30 14 -8 -8 12 -10 C16 -24 18 -34 24 -40 L22 -60 C32 -54 36 -46 36 -42 C50 -46 62 -34 66 -22 C68 -14 60 -8 50 -6 C46 0 42 4 40 8 C48 20 48 36 42 46Z', '#d08239', '#6b3411', 2.5); c.save(); c.clip(b); P(c, 'M46 -8 C22 2 14 24 22 50 L52 50Z', '#f8e6cc'); c.restore(); P(c, 'M30 14 C40 16 50 22 54 30 C48 34 42 30 34 30', '#d08239', '#6b3411', 2.2); P(c, 'M52 18 C44 22 46 36 54 38 C62 36 64 22 52 18Z', '#c08a3e', '#6f4a18', 1.8); P(c, 'M44 20 C48 12 60 12 64 20Z', '#6f4a18'); P(c, 'M-26 46 C-6 40 10 44 14 50 L-28 52Z M26 46 C40 42 52 46 54 52 L28 52Z', '#b5672c', '#6b3411', 2); eye(c, 42, -28, 5); dot(c, 65, -20, 3.2, '#2a1408'); },
    rabbit: function (c) { [[14, -.28], [34, .12]].forEach(function (e) { c.save(); c.translate(e[0], -20); c.rotate(e[1]); P(c, 'M-8 6 C-18 -22 -12 -52 0 -54 C12 -50 16 -20 8 8Z', '#c9bba6', '#6f614c', 2.5); P(c, 'M-3 0 C-9 -20 -6 -40 0 -43 C7 -38 8 -18 3 2Z', '#e8b4ac'); c.restore(); }); dot(c, -62, 16, 14, '#f4efe6'); var b = P(c, 'M-60 32 C-64 -4 -30 -20 0 -10 C4 -28 22 -34 40 -28 C58 -20 68 -6 66 6 C62 18 48 20 40 20 C40 32 36 42 30 46 L-40 50 C-54 48 -60 42 -60 32Z', '#c9bba6', '#6f614c', 2.5); c.save(); c.clip(b); P(c, 'M40 18 C20 24 16 40 20 54 L50 54Z', '#f4efe6'); c.restore(); P(c, 'M-44 22 C-22 10 -4 26 -8 46 M-36 48 C-20 40 0 44 6 50 L-38 54Z M22 40 C30 38 42 46 40 52 L20 52Z', null, '#6f614c', 2.2); eye(c, 42, -8, 5.5); P(c, 'M62 -1 l7 2 l-6 5Z', '#b5706a'); P(c, 'M62 8 q-6 6 -12 4 M56 4 l22 -4 M56 8 l21 5', null, '#6f614c', 1.3); },
    sparrow: function (c) { P(c, 'M-40 4 L-84 -10 L-78 4 L-86 14 L-38 22Z', '#7a5232', '#3f2814', 2); var b = P(c, 'M-46 8 C-30 -20 -6 -20 10 -26 C16 -44 44 -46 54 -28 C58 -20 56 -12 54 -8 C54 20 30 40 4 38 C-20 36 -38 26 -46 8Z', '#b98b5c', '#4f3418', 2.5); c.save(); c.clip(b); P(c, 'M60 -12 C36 -2 20 12 -18 30 L-10 50 L70 40Z', '#efe4d2'); P(c, 'M8 -30 C16 -52 46 -50 56 -28 C40 -36 22 -34 8 -30Z', '#7c3f20'); c.fillStyle = '#2c1c10'; c.beginPath(); c.ellipse(38, -14, 8, 6, .3, 0, TAU); c.fill(); c.restore(); P(c, 'M-28 -2 C-8 -12 18 -6 24 8 C10 20 -20 18 -44 14Z', '#8a5c36', '#4f3418', 2); P(c, 'M-22 2 L12 8 M-28 10 L2 14 M-12 -4 L16 2', null, '#e8d6ba', 2.4); eye(c, 40, -28, 4.4); P(c, 'M55 -27 L70 -20 L54 -14Z', '#4a3a2a', '#241a10', 1.5); P(c, 'M-4 37 L-8 56 M-8 56 l-9 4 M-8 56 l10 4 M16 36 L18 56 M18 56 l-8 4 M18 56 l11 3', null, '#8a5c36', 3.4); },
    snake: function (c) { var body = 'M-78 40 C-60 58 -20 56 0 40 C20 24 -10 8 -34 14 C-60 20 -64 -8 -38 -16 C-10 -24 30 4 44 -14 C54 -28 42 -38 46 -44'; P(c, body, null, '#40521c', 22); P(c, body, null, '#8fa83c', 17); c.save(); c.setLineDash([4, 12]); P(c, body, null, '#55691f', 17); c.restore(); P(c, 'M-78 40 C-84 34 -88 28 -86 20', null, '#40521c', 5); P(c, 'M36 -44 C36 -62 58 -68 72 -58 C82 -50 74 -40 62 -38 C50 -34 38 -36 36 -44Z', '#8fa83c', '#40521c', 2.5); eye(c, 58, -54, 4); P(c, 'M76 -48 l12 3 l6 -5 M88 -45 l6 5', null, '#c83a3a', 2.4); },
    hawk: function (c) { P(c, 'M-6 -10 C-30 -50 -60 -62 -88 -58 L-70 -46 L-84 -38 L-62 -32 L-72 -20 L-48 -18 C-36 -4 -20 6 -6 10Z', '#7a5a3a', '#3a2a16', 2.5); P(c, 'M6 -10 C30 -50 60 -62 88 -58 L70 -46 L84 -38 L62 -32 L72 -20 L48 -18 C36 -4 20 6 6 10Z', '#7a5a3a', '#3a2a16', 2.5); P(c, 'M-18 -8 C-36 -30 -52 -42 -66 -46 M18 -8 C36 -30 52 -42 66 -46', null, '#c9a878', 2); P(c, 'M-12 24 L-26 58 L-8 50 L0 62 L8 50 L26 58 L12 24Z', '#8a6a44', '#3a2a16', 2.5); P(c, 'M-22 48 L22 48', null, '#3a2a16', 2); var b = P(c, 'M-16 -14 C-12 -30 12 -30 16 -14 C22 6 16 28 0 34 C-16 28 -22 6 -16 -14Z', '#d9c29a', '#3a2a16', 2.5); c.save(); c.clip(b); for (var i = 0; i < 12; i++) P(c, 'M' + (-12 + (i % 4) * 8) + ' ' + (-2 + Math.floor(i / 4) * 10) + ' l2 6', null, '#7a5a3a', 2.4); c.restore(); P(c, 'M-12 -22 C-14 -42 14 -42 12 -22 C6 -16 -6 -16 -12 -22Z', '#7a5a3a', '#3a2a16', 2.2); P(c, 'M-4 -25 C-2 -18 2 -16 0 -12 C6 -16 6 -22 4 -26Z', '#f2b12c', '#8a6008', 1.4); eye(c, -6, -29, 2.8); eye(c, 7, -29, 2.8); },
    rice: function (c) { [-34, -4, 26].forEach(function (x, k) { var tx = x + 30 + k * 6; P(c, 'M' + x + ' 64 C' + x + ' 10 ' + (x + 6) + ' -46 ' + tx + ' -52 C' + (tx + 14) + ' -54 ' + (tx + 24) + ' -36 ' + (tx + 26) + ' -16', null, '#8a9a34', 4); for (var i = 0; i < 9; i++) { var u = i / 8, gx = tx - 6 + u * 32, gy = -54 + u * u * 40; leaf(c, gx, gy, 1.2 - u * .3, 17, 6, '#e9c65a', '#96761c'); if (i % 2) leaf(c, gx - 4, gy + 2, 2.1, 15, 5.5, '#dcb545', '#96761c'); } leaf(c, x, 60, -2.2 + k * .2, 62, 8, '#7fa83c', '#4f7020'); }); },
    cotton: function (c) { P(c, 'M0 66 C-2 30 4 10 0 -6 M0 40 C-20 24 -36 16 -44 0 M2 26 C22 14 34 4 42 -10', null, '#7a5a30', 5); leaf(c, -2, 52, 3.4, 46, 17, '#5a9a3c', '#356020'); leaf(c, 2, 46, -.3, 46, 17, '#5a9a3c', '#356020'); [[-44, -8], [0, -28], [42, -20]].forEach(function (p) { [[-12, 4], [12, 4], [0, -12], [0, 8]].forEach(function (q) { dot(c, p[0] + q[0], p[1] + q[1], 15, '#fbfbf6'); c.strokeStyle = '#c3c6c0'; c.lineWidth = 1.6; c.beginPath(); c.arc(p[0] + q[0], p[1] + q[1], 15, .4, 2.6); c.stroke(); }); [-1, 0, 1].forEach(function (s) { leaf(c, p[0], p[1] + 20, -1.57 + s * .9, 16, 7, '#8a6a34', '#5a4018'); }); }); },
    reed: function (c) { P(c, 'M-76 42 C-40 34 40 34 76 42 L76 62 L-76 62Z', 'rgba(90,170,220,.75)'); P(c, 'M-60 48 q14 -6 28 0 t28 0 M10 54 q14 -6 28 0 t28 0', null, '#e8f6ff', 2); [[-40, -46], [-10, -58], [22, -40], [48, -52]].forEach(function (p, k) { P(c, 'M' + (p[0] - 4) + ' 46 C' + (p[0] - 2) + ' 10 ' + p[0] + ' -20 ' + p[0] + ' ' + p[1], null, '#7a8a3a', 4); if (k % 2) { box(c, p[0] - 6, p[1] - 4, 12, 38, 6, '#8a5428', '#4f2c10', 1.5); P(c, 'M' + p[0] + ' ' + (p[1] - 4) + ' l0 -10', null, '#7a8a3a', 3); } leaf(c, p[0] - 3, 44, -1.9 + k * .25, 56, 6, '#6fa040', '#456a22'); }); }
  };
  var NM = { grass: '풀', flower: '들꽃', oak: '참나무', hopper: '메뚜기', bee: '벌', squirrel: '다람쥐', rabbit: '토끼', sparrow: '참새', frog: '개구리', snake: '뱀', hawk: '매', fox: '여우', rice: '벼', cotton: '목화', reed: '갈대', penic: '푸른곰팡이', pine: '나무 숲' };
  function org(c, key, x, y, k) {
    if (key === 'frog' || key === 'fox') { window.LF5.animal(c, key, x, y, k * .8); return; }
    if (key === 'penic') { c.save(); c.translate(x, y); c.scale(k, k); box(c, -80, -62, 160, 134, 22, '#3f5f6e'); c.restore(); window.LF6.org(c, key, x, y, k * .92); return; }
    if (key === 'pine') { window.LF6.org(c, key, x, y, k); return; }
    c.save(); c.translate(x, y); c.scale(k, k); O[key](c); c.restore();
  }

  /* ---------- 그물 모형 : food[먹는 생물] = 먹이 목록 ---------- */
  var WEBS = [
    { nm: '종류가 적은 곳', pos: { grass: [150, 560], hopper: [330, 420], frog: [530, 310], snake: [740, 200], hawk: [950, 110] }, food: { hopper: ['grass'], frog: ['hopper'], snake: ['frog'], hawk: ['snake'] } },
    { nm: '종류가 많은 곳', pos: { grass: [150, 570], flower: [420, 590], oak: [930, 570], hopper: [150, 390], rabbit: [520, 420], squirrel: [900, 370], frog: [110, 195], sparrow: [350, 270], snake: [560, 170], fox: [810, 180], hawk: [350, 80] }, food: { hopper: ['grass', 'flower'], rabbit: ['grass', 'flower'], squirrel: ['oak'], sparrow: ['grass', 'hopper'], frog: ['hopper'], snake: ['frog', 'sparrow', 'squirrel'], fox: ['rabbit', 'squirrel', 'sparrow'], hawk: ['snake', 'sparrow', 'rabbit'] } }
  ];
  /* 빼기 결과 : gone = 먹이가 모두 사라져 사라질 수 있음, less = 먹이가 줄어듦, more = 먹는 생물이 줄어 늘 수 있음 */
  function spread(web, key) {
    var gone = {}, order = [], again = true; gone[key] = 1;
    while (again) { again = false; for (var e in web.food) if (!gone[e] && web.food[e].every(function (f) { return gone[f]; })) { gone[e] = 1; order.push(e); again = true; } }
    var less = [], more = [];
    for (var k in web.pos) {
      if (gone[k]) continue;
      if ((web.food[k] || []).some(function (f) { return gone[f]; })) less.push(k);
      else if ((web.food[key] || []).indexOf(k) >= 0) more.push(k);
    }
    return { gone: order, less: less, more: more };
  }
  function link(c, a, b, col, w) {
    var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, r = 62, x0 = a[0] + ux * r, y0 = a[1] + uy * r, x1 = b[0] - ux * r, y1 = b[1] - uy * r, h = Math.min(18, d * .12);
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = w || 3; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 - ux * h * .8, y1 - uy * h * .8); c.stroke();
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - ux * h - uy * h * .5, y1 - uy * h + ux * h * .5); c.lineTo(x1 - ux * h + uy * h * .5, y1 - uy * h - ux * h * .5); c.closePath(); c.fill();
  }
  function node(c, k, x, y, mark) {
    var fill = mark === 'gone' ? '#7b7f86' : '#f4efe4', line = mark === 'out' ? '#fff' : mark === 'gone' ? '#ff6b62' : mark === 'less' ? '#ffb020' : mark === 'more' ? '#4fc3ff' : '#b9ad96';
    box(c, x - 66, y - 54, 132, 108, 14, fill, line, mark ? 7 : 2);
    c.save(); if (mark === 'gone') c.globalAlpha = .4; org(c, k, x, y - 14, .52); c.restore();
    txt(c, NM[k], x, y + 47, '#2a241b', 26, 'center', 900);
    if (mark === 'gone') { c.strokeStyle = '#ff4d42'; c.lineWidth = 7; c.beginPath(); c.moveTo(x - 36, y - 40); c.lineTo(x + 36, y + 14); c.moveTo(x + 36, y - 40); c.lineTo(x - 36, y + 14); c.stroke(); }
    if (mark === 'less' || mark === 'more') { box(c, x - 58, y - 72, 116, 30, 9, mark === 'less' ? '#ffb020' : '#4fc3ff'); txt(c, mark === 'less' ? '먹이 줄어듦' : '늘 수 있음', x, y - 50, '#14181f', 18, 'center', 900); }
  }
  function drawWeb(c, web, out, res, upto, at) {
    var k, mark = {};
    if (out) { mark[out] = 'gone'; res.gone.forEach(function (g, i) { if (i < upto) mark[g] = 'gone'; }); if (upto >= res.gone.length) { res.less.forEach(function (g) { mark[g] = 'less'; }); res.more.forEach(function (g) { mark[g] = 'more'; }); } }
    for (k in web.food) web.food[k].forEach(function (f) { var cut = mark[f] === 'gone' || mark[k] === 'gone'; link(c, web.pos[f], web.pos[k], cut ? 'rgba(255,107,98,.3)' : 'rgba(170,205,240,.75)', cut ? 2 : 3.5); });
    for (k in web.pos) if (!at || k !== at.k) node(c, k, web.pos[k][0], web.pos[k][1], mark[k]);
  }

  function base(api, logs) { api.step = api.step || function () { }; api.take = function () { return logs.splice(0); }; return api; }

  /* ================= 실험 1 · 그물에서 하나 빼기 ================= */
  function createWeb() {
    var logs = [], done = {}, S;
    function fresh(m) { S = { m: m, out: null, res: null, t: 0, drag: null, note: '' }; }
    fresh(0);
    var TAB = [[10, 650, 400, 90], [420, 650, 400, 90]], BIN = [830, 650, 280, 90];
    function inb(x, y, b) { return x > b[0] && x < b[0] + b[2] && y > b[1] && y < b[1] + b[3]; }
    function down(x, y) {
      for (var i = 0; i < 2; i++) if (inb(x, y, TAB[i])) { fresh(i); return false; }
      var web = WEBS[S.m];
      for (var k in web.pos) if (Math.abs(x - web.pos[k][0]) < 70 && Math.abs(y - web.pos[k][1]) < 58) { S.out = null; S.res = null; S.drag = { k: k, x: x, y: y }; return true; }
      return false;
    }
    function move(x, y) { if (S.drag) { S.drag.x = cl(x, 70, 1050); S.drag.y = cl(y, 60, 700); } }
    function up() {
      var d = S.drag; if (!d) return; S.drag = null;
      if (!inb(d.x, d.y, [BIN[0] - 40, BIN[1] - 60, BIN[2] + 80, BIN[3] + 80])) { S.note = '아래 「빼기」 칸까지 끌어다 놓아요'; return; }
      S.note = ''; S.out = d.k; S.res = spread(WEBS[S.m], d.k); S.t = 0; done[S.m] = 1;
      var r = S.res, say = r.gone.length ? '함께 사라질 수 있는 생물: ' + r.gone.map(function (k) { return NM[k]; }).join(', ') : '함께 사라지는 생물: 없음' + (r.less.length ? ' (다른 먹이가 있어요)' : '');
      logs.push('<b>' + WEBS[S.m].nm + ' · ' + NM[d.k] + ' 빼기</b> → ' + say);
    }
    function draw(c) {
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, 1120, 760);
      var web = WEBS[S.m], upto = S.res ? Math.floor(S.t / .9) : 0;
      drawWeb(c, web, S.out, S.res, upto, S.drag);
      TAB.forEach(function (b, i) { box(c, b[0], b[1], b[2], b[3], 16, S.m === i ? '#0A84FF' : '#2c2c2e', '#58585c', 2); txt(c, WEBS[i].nm, b[0] + 200, b[1] + 57, '#fff', 30, 'center', 900); });
      box(c, BIN[0], BIN[1], BIN[2], BIN[3], 16, '#3a2430', '#ff8a80', 4); txt(c, S.out ? NM[S.out] + ' 빠짐' : '여기로 빼기', BIN[0] + 140, BIN[1] + 57, '#ffd2ce', 30, 'center', 900);
      txt(c, '화살표: 먹히는 생물 → 먹는 생물', 1100, 30, '#aeb8c6', 20, 'right', 700);
      if (S.note) txt(c, S.note, 560, 635, YL, 24, 'center', 900); else if (!S.out && !S.drag) txt(c, '생물 하나를 끌어 빼 봐요', 560, 635, '#fff', 22, 'center', 800);
      if (S.drag) node(c, S.drag.k, S.drag.x, S.drag.y, 'out');
    }
    return base({ step: function (dt) { S.t += dt; }, draw: draw, down: down, move: move, up: up, reset: function () { fresh(S.m); }, info: function () { return { n: (done[0] || 0) + (done[1] || 0) }; } }, logs);
  }

  /* ================= 실험 2 · 생물이 주는 도움 ================= */
  var GIFT = [
    { k: 'rice', need: '먹을거리', how: '벼에서 쌀을 얻어요' },
    { k: 'cotton', need: '옷감', how: '목화의 솜으로 실과 천을 만들어요' },
    { k: 'penic', need: '약의 재료', how: '푸른곰팡이에서 페니실린을 찾았어요' },
    { k: 'pine', need: '산소와 목재', how: '숲의 나무가 산소를 내고 목재를 줘요' },
    { k: 'bee', need: '과일 열매', how: '벌이 꽃가루를 옮겨 열매가 맺혀요' },
    { k: 'reed', need: '맑은 물', how: '습지의 식물과 미생물이 물을 맑게 해요' }
  ];
  var ORDER = [2, 4, 0, 5, 1, 3], NEED = [3, 0, 5, 1, 2, 4];
  function createGift() {
    var logs = [], S;
    function home(i) { return [100 + i * 184, 628]; }
    function fresh() { S = { card: ORDER.map(function (g, i) { var h = home(i); return { g: g, x: h[0], y: h[1], in: false }; }), drag: null, note: '' }; }
    fresh();
    function bx(g) { var i = NEED.indexOf(g); return [14 + (i % 3) * 368, 20 + Math.floor(i / 3) * 236, 356, 222]; }
    function down(x, y) { for (var i = 0; i < 6; i++) { var d = S.card[i]; if (!d.in && Math.abs(x - d.x) < 88 && Math.abs(y - d.y) < 100) { S.drag = d; S.ox = x - d.x; S.oy = y - d.y; S.note = ''; return true; } } return false; }
    function move(x, y) { if (S.drag) { S.drag.x = cl(x - S.ox, 90, 1030); S.drag.y = cl(y - S.oy, 100, 660); } }
    function up() {
      var d = S.drag; if (!d) return; S.drag = null;
      for (var g = 0; g < 6; g++) { var b = bx(g); if (d.x > b[0] && d.x < b[0] + b[2] && d.y > b[1] && d.y < b[1] + b[3]) {
        if (g === d.g) { d.in = true; logs.push('<b>' + NM[GIFT[g].k] + ' → ' + GIFT[g].need + '</b> · ' + GIFT[g].how); }
        else S.note = NM[GIFT[d.g].k] + '에게서 무엇을 얻는지 다시 생각해 봐요';
      } }
      var h = home(S.card.indexOf(d)); d.x = h[0]; d.y = h[1];
    }
    function card(c, d) { box(c, d.x - 86, d.y - 98, 172, 196, 16, '#f4efe4', d === S.drag ? YL : '#b9ad96', d === S.drag ? 6 : 2); org(c, GIFT[d.g].k, d.x, d.y - 22, .8); txt(c, NM[GIFT[d.g].k], d.x, d.y + 78, '#2a241b', 23, 'center', 900); }
    function draw(c) {
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, 1120, 760);
      GIFT.forEach(function (g, i) {
        var b = bx(i), inn = S.card.some(function (d) { return d.g === i && d.in; });
        box(c, b[0], b[1], b[2], b[3], 18, inn ? '#1f3d2c' : '#1b2739', inn ? '#7cf29a' : '#5b93d6', 3);
        txt(c, g.need, b[0] + 178, b[1] + 44, inn ? '#7cf29a' : '#9fd3ff', 32, 'center', 900);
        if (inn) { box(c, b[0] + 88, b[1] + 60, 180, 148, 14, '#f4efe4'); org(c, g.k, b[0] + 178, b[1] + 124, .8); txt(c, NM[g.k], b[0] + 178, b[1] + 196, '#2a241b', 22, 'center', 900); }
      });
      var left = S.card.filter(function (d) { return !d.in; }).length;
      txt(c, S.note || (left ? '생물 카드를 알맞은 도움 칸으로 끌어요' : '여섯 가지 도움을 모두 이었어요'), 560, 510, S.note || !left ? YL : '#fff', 26, 'center', 900);
      S.card.forEach(function (d) { if (!d.in && d !== S.drag) card(c, d); }); if (S.drag) card(c, S.drag);
    }
    return base({ draw: draw, down: down, move: move, up: up, reset: fresh, info: function () { return { n: S.card.filter(function (d) { return d.in; }).length }; } }, logs);
  }

  window.LF7 = { createWeb: createWeb, createGift: createGift, org: org, NM: NM, WEBS: WEBS, spread: spread, drawWeb: drawWeb, node: node, link: link };
})();
