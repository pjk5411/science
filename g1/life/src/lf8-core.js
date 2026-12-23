/* 생물의 구성과 다양성 8차시 「생물다양성 보전 방법」 · 장면 그림과 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   LF8.createSave  : 네 곳(도로·숲의 난초·연못·안개 숲)에 알맞은 노력 카드를 끌어 놓고 달라지는 모습 보기
   LF8.createLevel : 실천 카드 9장을 개인 / 사회·국가 / 국제 칸에 나누기
   LF8.scene(c,k,w,h,t,fixed) : 감소 원인 네 가지 그림 (fixed = 노력을 한 뒤)
   과학 약속
   - 그림의 변화는 노력의 방향을 보여 주는 예시이며, 실제 회복에는 긴 시간이 걸리고 늘 성공하지는 않는다.
   - 기후 변화를 줄이는 노력(온실 기체 줄이기)은 지금 당장 숲을 되돌리지 않는다.
   - 외래종이 모두 해로운 것은 아니며, 생태계를 크게 흔드는 것을 관리한다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2, F = 'px Pretendard Variable, Pretendard, system-ui', YL = '#ffd60a';
  function rr(c, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function box(c, x, y, w, h, r, fill, line, lw) { rr(c, x, y, w, h, r); c.fillStyle = fill; c.fill(); if (line) { c.strokeStyle = line; c.lineWidth = lw || 3; c.stroke(); } }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + F; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function P(c, d, fill, line, lw) { var p = new Path2D(d); if (fill) { c.fillStyle = fill; c.fill(p); } if (line) { c.strokeStyle = line; c.lineWidth = lw || 2.5; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(p); } return p; }
  function rnd(i) { var v = Math.sin(i * 33.7) * 43758.5; return v - Math.floor(v); }
  function G(c, k, x, y, s) { window.LF7.org(c, k, x, y, s); }

  function car(c, x, y, col, dir) { c.save(); c.translate(x, y); c.scale(dir, 1); P(c, 'M-52 6 C-52 -8 -44 -10 -32 -12 C-22 -30 18 -32 30 -12 C46 -10 54 -6 54 6 L50 14 L-48 14Z', col, '#22262e', 2.5); P(c, 'M-24 -12 C-16 -24 -4 -25 -2 -24 L-2 -12Z M4 -24 C14 -24 20 -18 24 -12 L4 -12Z', '#cfe8ff', '#22262e', 1.5); [-30, 32].forEach(function (w) { dot(c, w, 14, 11, '#1c1c1e'); dot(c, w, 14, 5, '#9aa0a8'); }); c.restore(); }
  function bass(c, x, y, k, dir) { c.save(); c.translate(x, y); c.scale(k * dir, k); P(c, 'M-44 0 C-58 -10 -62 -20 -70 -20 C-66 -6 -66 6 -70 20 C-60 18 -54 10 -44 0Z', '#5d6e32', '#2f3a14', 2); var b = P(c, 'M-48 0 C-30 -28 20 -32 58 -8 L44 -2 L60 8 C40 26 -20 28 -48 0Z', '#7b8d3e', '#2f3a14', 2.5); c.save(); c.clip(b); P(c, 'M-50 6 C-10 14 30 14 62 8 L60 30 L-50 30Z', '#d9d8b0'); P(c, 'M-40 -2 L-24 2 L-8 -3 L8 3 L24 -2', null, '#34401a', 5); c.restore(); P(c, 'M-14 -23 C-8 -40 14 -40 22 -24Z', '#5d6e32', '#2f3a14', 2); dot(c, 36, -9, 5.5, '#f2e6a0'); dot(c, 37, -9, 3, '#14120a'); P(c, 'M14 -16 C8 -6 8 8 14 16', null, '#2f3a14', 2); c.restore(); }
  function fry(c, x, y, k, dir) { c.save(); c.translate(x, y); c.scale(k * dir, k); P(c, 'M-14 0 L-28 -10 L-24 0 L-28 10Z', '#c9a24a', '#6f5414', 1.5); P(c, 'M-18 0 C-6 -13 16 -13 28 0 C16 12 -6 12 -18 0Z', '#f0c95c', '#6f5414', 2); dot(c, 17, -2, 2.6, '#14120a'); c.restore(); }
  function orchid(c, x, y, k) { c.save(); c.translate(x, y); c.scale(k, k); [[-1, -40], [1, -46], [-1, -16], [1, -20]].forEach(function (s, i) { P(c, 'M0 34 C' + (s[0] * 26) + ' ' + (s[1] + 30) + ' ' + (s[0] * 40) + ' ' + (s[1] + 36) + ' ' + (s[0] * (46 + i * 3)) + ' ' + (s[1] + 52) + ' C' + (s[0] * 30) + ' ' + (s[1] + 46) + ' ' + (s[0] * 12) + ' ' + (s[1] + 44) + ' 0 34Z', '#4f8f36', '#2c5a1c', 1.8); }); P(c, 'M0 34 C-2 4 4 -24 20 -40', null, '#6a8a3a', 4); [[20, -40], [4, -18], [-2, 4]].forEach(function (f) { for (var i = 0; i < 5; i++) { c.save(); c.translate(f[0], f[1]); c.rotate(i * 1.2566); P(c, 'M0 0 C-7 -8 -6 -19 0 -22 C6 -19 7 -8 0 0Z', '#fdf6fb', '#c07aa8', 1.4); c.restore(); } dot(c, f[0], f[1], 4, '#d94f8a'); }); c.restore(); }

  /* 440 × 300 안에 그림. k = 0 서식지 파괴, 1 포획(남획·채취), 2 외래종, 3 기후 변화 */
  function scene(c, k, w, h, t, fixed) {
    c.save(); c.scale(w / 440, h / 300); rr(c, 0, 0, 440, 300, 16); c.clip();
    var i, g = c.createLinearGradient(0, 0, 0, 300);
    if (k === 0) {
      c.fillStyle = '#8cc06a'; c.fillRect(0, 0, 440, 300);
      G(c, 'pine', 60, 56, .62); G(c, 'oak', 150, 52, .62); G(c, 'pine', 380, 54, .62); G(c, 'reed', 70, 262, .7); G(c, 'grass', 360, 262, .7);
      c.fillStyle = '#565b63'; c.fillRect(0, 108, 440, 100); c.strokeStyle = '#f4f1e8'; c.lineWidth = 5; c.setLineDash([26, 20]); c.beginPath(); c.moveTo(0, 158); c.lineTo(440, 158); c.stroke(); c.setLineDash([]);
      car(c, (t * 90) % 560 - 60, 134, '#d9534f', 1); car(c, 500 - (t * 70 + 200) % 560, 182, '#4a86c8', -1);
      if (fixed) { P(c, 'M150 108 L290 108 L300 208 L140 208Z', '#6f9e4f', '#4a6e34', 3); P(c, 'M140 208 C160 176 280 176 300 208 L300 214 L140 214Z', '#33363c'); [[168, 128], [262, 140], [182, 186], [272, 190]].forEach(function (p) { G(c, 'grass', p[0], p[1], .28); }); for (i = 0; i < 3; i++) { var u = (t * .18 + i / 3) % 1; window.LF5.animal(c, 'frog', 215 + 10 * Math.sin(i * 3), 262 - u * 224 - 8 * Math.abs(Math.sin(t * 6 + i)), .34); } }
      else { for (i = 0; i < 3; i++) window.LF5.animal(c, 'frog', 170 + i * 48, 250 + 6 * Math.sin(t * 3 + i), .36); }
    } else if (k === 1) {
      g.addColorStop(0, '#cfe6d8'); g.addColorStop(1, '#7ea064'); c.fillStyle = g; c.fillRect(0, 0, 440, 300);
      P(c, 'M0 300 L0 120 C60 108 110 150 130 190 C190 180 250 220 300 210 C360 200 400 230 440 220 L440 300Z', '#8d8578', '#5f574c', 3); P(c, 'M20 150 L70 190 L60 250 M320 230 L350 270', null, '#6f675c', 3);
      var there = fixed ? [[66, 98, 1], [180, 160, .9], [300, 180, .95], [390, 190, .85]] : [[66, 98, 1]];
      there.forEach(function (p) { orchid(c, p[0], p[1], p[2]); });
      if (!fixed) [[180, 196], [300, 216], [390, 224]].forEach(function (p) { c.fillStyle = '#5a4630'; c.beginPath(); c.ellipse(p[0], p[1], 30, 10, 0, 0, TAU); c.fill(); c.strokeStyle = '#3a2c1c'; c.lineWidth = 2; c.stroke(); });
      if (fixed) { box(c, 196, 28, 214, 66, 10, '#f4efe4', '#7a5a30', 4); txt(c, '채취 금지', 303, 72, '#a8322a', 34, 'center', 900); c.fillStyle = '#7a5a30'; c.fillRect(298, 94, 10, 40); }
    } else if (k === 2) {
      c.fillStyle = '#bfe0f0'; c.fillRect(0, 0, 440, 62); c.fillStyle = '#2f7fa0'; c.fillRect(0, 62, 440, 238);
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; c.beginPath(); for (i = 0; i <= 440; i += 10) { var yy = 64 + 4 * Math.sin(i * .05 + t * 2); i ? c.lineTo(i, yy) : c.moveTo(i, yy); } c.stroke();
      [40, 70, 390, 415].forEach(function (x, j) { P(c, 'M' + x + ' 300 C' + (x - 14) + ' 250 ' + (x + 14 + 6 * Math.sin(t + j)) + ' 220 ' + x + ' 180', null, '#3f7a3a', 8); });
      var n = fixed ? 9 : 3; for (i = 0; i < n; i++) fry(c, 60 + rnd(i) * 320 + 22 * Math.sin(t * .8 + i), 100 + rnd(i + 20) * 170, .85, i % 2 ? 1 : -1);
      if (!fixed) { bass(c, 150 + 40 * Math.sin(t * .6), 140, 1.05, 1); bass(c, 300 - 40 * Math.sin(t * .7), 225, 1.15, -1); bass(c, 320 + 24 * Math.sin(t), 110, .8, -1); }
      else { box(c, 120, 10, 200, 44, 10, '#f4efe4', '#1f5f7a', 3); txt(c, '감시하고 줄여요', 220, 41, '#14414f', 24, 'center', 900); }
    } else {
      g.addColorStop(0, fixed ? '#b9d4e4' : '#f4d6a0'); g.addColorStop(1, fixed ? '#5f8f62' : '#b99b5e'); c.fillStyle = g; c.fillRect(0, 0, 440, 300);
      if (!fixed) { dot(c, 370, 52, 32, '#ffb02e'); }
      G(c, 'oak', 70, 150, 1.25); G(c, 'pine', 372, 160, 1.2);
      P(c, 'M0 242 C80 224 150 250 220 244 C300 236 360 252 440 232 L440 300 L0 300Z', fixed ? '#4f7f44' : '#a5854c', fixed ? '#35582e' : '#7a5f30', 3);
      if (!fixed) P(c, 'M120 262 l24 14 l-10 16 M250 258 l-12 20 l20 16 M330 266 l16 12', null, '#6a4f24', 3);
      else { P(c, 'M140 268 C190 250 260 254 300 272 C260 290 180 290 140 268Z', '#6fb4d8', '#3f7f9f', 2); window.LF5.animal(c, 'frog', 220, 238 - 5 * Math.abs(Math.sin(t * 2)), .55); c.fillStyle = 'rgba(255,255,255,.4)'; for (i = 0; i < 4; i++) { var mx = (i * 130 + t * 16) % 520 - 40, my = 70 + i * 34; c.beginPath(); c.ellipse(mx, my, 62, 17, 0, 0, TAU); c.ellipse(mx + 34, my - 10, 34, 15, 0, 0, TAU); c.fill(); } }
    }
    c.restore();
  }

  var CAUSE = [
    { nm: '서식지 파괴', what: '도로가 숲과 습지를 갈라놓았어요', fix: '생태통로 만들기', done: '동물이 길 위로 건너다닐 수 있어요' },
    { nm: '불법·과도한 포획', what: '예쁜 난초를 마구 캐 갔어요', fix: '채취 금지와 단속', done: '캐 가지 않으면 다시 늘어날 수 있어요' },
    { nm: '외래종 유입', what: '밖에서 온 배스가 작은 물고기를 먹어요', fix: '외래종 감시와 관리', done: '토박이 물고기가 다시 늘 수 있어요' },
    { nm: '기후 변화', what: '안개 숲이 점점 덥고 말라 가요', fix: '온실 기체 줄이기', done: '더 마르는 것을 늦춰요. 시간이 오래 걸려요' }
  ];
  function base(api, logs) { api.step = api.step || function () { }; api.take = function () { return logs.splice(0); }; return api; }

  /* ================= 실험 1 · 알맞은 노력 ================= */
  var ORD = [2, 0, 3, 1];
  function createSave() {
    var logs = [], S;
    function home(i) { return [142 + i * 279, 704]; }
    function fresh() { S = { t: 0, ok: [false, false, false, false], card: ORD.map(function (g, i) { var h = home(i); return { g: g, x: h[0], y: h[1] }; }), drag: null, note: '' }; }
    fresh();
    function bx(i) { return [14 + (i % 2) * 552, 12 + Math.floor(i / 2) * 318, 540, 308]; }
    function down(x, y) { for (var i = 0; i < 4; i++) { var d = S.card[i]; if (!S.ok[d.g] && Math.abs(x - d.x) < 134 && Math.abs(y - d.y) < 44) { S.drag = d; S.ox = x - d.x; S.oy = y - d.y; S.note = ''; return true; } } return false; }
    function move(x, y) { if (S.drag) { S.drag.x = cl(x - S.ox, 134, 986); S.drag.y = cl(y - S.oy, 46, 714); } }
    function up() {
      var d = S.drag; if (!d) return; S.drag = null;
      for (var i = 0; i < 4; i++) { var b = bx(i); if (d.x > b[0] && d.x < b[0] + b[2] && d.y > b[1] && d.y < b[1] + b[3]) {
        if (i === d.g) { S.ok[i] = true; logs.push('<b>' + CAUSE[i].nm + ' → ' + CAUSE[i].fix + '</b> · ' + CAUSE[i].done); }
        else S.note = '그 곳의 문제가 무엇인지 다시 살펴봐요';
      } }
      var h = home(S.card.indexOf(d)); d.x = h[0]; d.y = h[1];
    }
    function card(c, d) { box(c, d.x - 132, d.y - 40, 264, 80, 16, '#f4efe4', d === S.drag ? YL : '#b9ad96', d === S.drag ? 6 : 2); txt(c, CAUSE[d.g].fix, d.x, d.y + 9, '#2a241b', 25, 'center', 900); }
    function draw(c) {
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, 1120, 760);
      CAUSE.forEach(function (q, i) {
        var b = bx(i), ok = S.ok[i];
        c.save(); c.translate(b[0], b[1]); scene(c, i, b[2], 252, S.t, ok); c.restore();
        box(c, b[0], b[1] + 252, b[2], 56, 12, ok ? '#1f4a30' : '#2b3446'); txt(c, ok ? q.nm + ' → ' + q.fix : q.what, b[0] + 270, b[1] + 289, ok ? '#9ff0bb' : '#fff', 23, 'center', 800);
        if (ok) { rr(c, b[0], b[1], b[2], b[3], 14); c.strokeStyle = '#7cf29a'; c.lineWidth = 4; c.stroke(); }
      });
      var left = S.ok.filter(function (v) { return !v; }).length;
      if (!left) txt(c, '네 곳에 알맞은 노력을 모두 놓았어요', 560, 714, YL, 28, 'center', 900);
      S.card.forEach(function (d) { if (!S.ok[d.g] && d !== S.drag) card(c, d); }); if (S.drag) card(c, S.drag);
      if (S.note) { box(c, 300, 638, 520, 26, 8, 'rgba(0,0,0,.85)'); txt(c, S.note, 560, 658, YL, 19, 'center', 900); }
    }
    return base({ step: function (dt) { S.t += dt; }, draw: draw, down: down, move: move, up: up, reset: fresh, info: function () { return { n: S.ok.filter(Boolean).length }; } }, logs);
  }

  /* ================= 실험 2 · 누가 할 수 있을까 ================= */
  var LV = [{ nm: '개인', col: '#4f9a55' }, { nm: '사회·국가', col: '#3f7fc0' }, { nm: '국제', col: '#9b6fd0' }];
  var ACT = [
    ['야생 생물 캐 오지 않기', 0], ['국립공원 지정하기', 1], ['생물다양성협약 맺기', 2], ['지속 가능 어업 표시 고르기', 0],
    ['생태통로 설치하기', 1], ['람사르 협약으로 습지 지키기', 2], ['반려 외래종 버리지 않기', 0], ['멸종 위기종 법으로 보호', 1], ['기후변화협약 맺기', 2]
  ];
  var SHOW = [4, 0, 8, 6, 1, 5, 3, 7, 2];
  function createLevel() {
    var logs = [], S;
    function home(i) { return [190 + (i % 3) * 370, 488 + Math.floor(i / 3) * 92]; }
    function fresh() { S = { card: SHOW.map(function (a, i) { var h = home(i); return { a: a, x: h[0], y: h[1], in: false }; }), drag: null, note: '' }; }
    fresh();
    function bx(i) { return [14 + i * 368, 14, 356, 384]; }
    function down(x, y) { for (var i = 0; i < 9; i++) { var d = S.card[i]; if (!d.in && Math.abs(x - d.x) < 178 && Math.abs(y - d.y) < 42) { S.drag = d; S.ox = x - d.x; S.oy = y - d.y; S.note = ''; return true; } } return false; }
    function move(x, y) { if (S.drag) { S.drag.x = cl(x - S.ox, 176, 944); S.drag.y = cl(y - S.oy, 60, 716); } }
    function up() {
      var d = S.drag; if (!d) return; S.drag = null;
      for (var i = 0; i < 3; i++) { var b = bx(i); if (d.x > b[0] && d.x < b[0] + b[2] && d.y > b[1] && d.y < b[1] + b[3]) {
        if (i === ACT[d.a][1]) { d.in = true; logs.push('<b>' + LV[i].nm + '</b> · ' + ACT[d.a][0]); }
        else S.note = '누가 주로 할 수 있는 일일까요?';
      } }
      var h = home(S.card.indexOf(d)); d.x = h[0]; d.y = h[1];
    }
    function card(c, d) { box(c, d.x - 178, d.y - 40, 356, 80, 14, '#f4efe4', d === S.drag ? YL : '#b9ad96', d === S.drag ? 6 : 2); txt(c, ACT[d.a][0], d.x, d.y + 9, '#2a241b', 24, 'center', 900); }
    function draw(c) {
      c.fillStyle = '#0d1622'; c.fillRect(0, 0, 1120, 760);
      LV.forEach(function (v, i) {
        var b = bx(i), n = 0; box(c, b[0], b[1], b[2], b[3], 18, 'rgba(255,255,255,.06)', v.col, 4); box(c, b[0], b[1], b[2], 60, 18, v.col); txt(c, v.nm, b[0] + 178, b[1] + 42, '#fff', 32, 'center', 900);
        S.card.forEach(function (d) { if (d.in && ACT[d.a][1] === i) { var y = b[1] + 122 + n++ * 98; box(c, b[0] + 10, y - 40, 336, 80, 14, '#f4efe4'); txt(c, ACT[d.a][0], b[0] + 178, y + 9, '#2a241b', 23, 'center', 900); } });
      });
      var left = S.card.filter(function (d) { return !d.in; }).length;
      txt(c, S.note || (left ? '실천 카드를 알맞은 칸으로 끌어요' : '모두 함께해야 지킬 수 있어요'), 560, 432, S.note || !left ? YL : '#fff', 27, 'center', 900);
      S.card.forEach(function (d) { if (!d.in && d !== S.drag) card(c, d); }); if (S.drag) card(c, S.drag);
    }
    return base({ draw: draw, down: down, move: move, up: up, reset: fresh, info: function () { return { n: S.card.filter(function (d) { return d.in; }).length }; } }, logs);
  }

  window.LF8 = { createSave: createSave, createLevel: createLevel, scene: scene, CAUSE: CAUSE };
})();
