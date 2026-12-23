/* 식물과 에너지 4차시 「광합성과 호흡의 관계」 · 실험 (전역 PL4, 그림 도구는 PL1)
   과학 약속
   - 낮(빛이 있을 때)에도 호흡은 일어난다. 광합성과 호흡은 함께 일어난다.
   - 밖으로 드나드는 기체는 두 과정의 「차이」다. 광합성이 더 많으면 산소가 나가고, 적으면 산소가 들어온다.
     두 양이 같으면 겉으로는 드나드는 기체가 없어 보인다(둘 다 일어나는 중).
   - 이 모형에서 호흡은 밝기와 관계없이 같게, 광합성은 밝을수록 늘다가 일정하게 둔다. 값은 예시이며 식물·환경마다 다르다.
   - 빛은 물질이 아니라 에너지다. 분자 모형의 원자는 서로 붙여 그리고, 크기는 실제 비율이 아니다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, P = window.PL1, T = P.T, box = P.box, lg = P.lg, leaf = P.leaf;
  function btn(c, b, label, on, col, off) { box(c, b.x, b.y, b.w, b.h, 18, off ? '#2a3340' : (on ? (col || '#0a84ff') : '#27364d'), off ? '#55606e' : '#cfe0ff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 11, off ? '#8b95a3' : '#fff', 30, 'center', 800, b.w - 16); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function ell(c, x, y, r, fill, line, lw) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = fill; c.fill(); if (line) { c.strokeStyle = line; c.lineWidth = lw || 1.5; c.stroke(); } }
  /* ---------- 물질 모형 : (x,y) 가운데, k 크기 ---------- */
  var LN = 'rgba(0,0,0,.45)';
  function mol(c, id, x, y, k) {
    var i, a;
    c.save(); c.translate(x, y); c.scale(k, k);
    if (id === 'co2') { ell(c, -17, 0, 13, '#e5675a', LN); ell(c, 17, 0, 13, '#e5675a', LN); ell(c, 0, 0, 12, '#6b7280', LN); }
    else if (id === 'h2o') { ell(c, -12, 10, 8.5, '#f2f4f8', LN); ell(c, 12, 10, 8.5, '#f2f4f8', LN); ell(c, 0, -1, 13.5, '#e5675a', LN); }
    else if (id === 'o2') { ell(c, -9, 0, 13, '#e5675a', LN); ell(c, 9, 0, 13, '#e5675a', LN); }
    else if (id === 'glu') { c.beginPath(); for (i = 0; i < 6; i++) { a = i / 6 * TAU; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * 25, Math.sin(a) * 22); } c.closePath(); c.fillStyle = '#ffd60a'; c.fill(); c.strokeStyle = '#8a6a00'; c.lineWidth = 3; c.stroke(); }
    else if (id === 'sun') { c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.lineCap = 'round'; for (i = 0; i < 8; i++) { a = i / 8 * TAU; c.beginPath(); c.moveTo(Math.cos(a) * 17, Math.sin(a) * 17); c.lineTo(Math.cos(a) * 25, Math.sin(a) * 25); c.stroke(); } ell(c, 0, 0, 13, '#ffe45a'); }
    else { c.beginPath(); for (i = 0; i < 16; i++) { a = i / 16 * TAU; var r = i % 2 ? 13 : 26; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fillStyle = '#ff9f43'; c.fill(); c.strokeStyle = '#8a4a00'; c.lineWidth = 2; c.stroke(); }
    c.restore();
  }
  var TWO = { co2: ['이산화', '탄소'], sun: ['빛', '에너지'], use: ['생명활동', '에너지'] };
  var NAME = { co2: '이산화 탄소', h2o: '물', o2: '산소', glu: '포도당', sun: '빛에너지', use: '생명활동 에너지' };

  /* ================= 실험 1: 물질·에너지 모형 올리기 ================= */
  var SLOT = [], WANT = [['co2', 'h2o'], ['o2', 'glu'], ['sun'], ['o2', 'glu'], ['co2', 'h2o'], ['use']];
  (function () {
    [0, 1].forEach(function (p) {
      var x0 = p ? 578 : 30, g = p * 3;
      [0, 1].forEach(function (i) { SLOT.push({ x: x0 + 14 + i * 250, y: 126, w: 236, h: 92, g: g }); });
      [0, 1].forEach(function (i) { SLOT.push({ x: x0 + 14 + i * 250, y: 274, w: 236, h: 92, g: g + 1 }); });
      SLOT.push({ x: x0 + 126, y: 424, w: 260, h: 92, g: g + 2 });
    });
  })();
  var TOK = ['o2', 'co2', 'glu', 'h2o', 'sun', 'h2o', 'o2', 'use', 'co2', 'glu'];
  function createModel() {
    var S, out = [], best = 0;
    var B = { x: 922, y: 590, w: 176, h: 152 };
    function home(i) { return { x: 22 + (i % 5) * 178, y: 580 + Math.floor(i / 5) * 90 }; }
    function reset() { S = { at: TOK.map(function () { return -1; }), ok: {}, drag: null, tries: 0, msg: '' }; }
    reset();
    function inSlot(s) { return S.at.indexOf(s); }
    function chip(c, id, x, y, w, h, hi) { box(c, x, y, w, h, 14, hi ? '#1f4d33' : '#22344c', hi ? '#7cf29a' : '#9fb6d6', 3); mol(c, id, x + 36, y + h / 2, .9); var tx = x + (w + 70) / 2, two = TWO[id]; if (two) { T(c, two[0], tx, y + h / 2 - 5, '#fff', 25, 'center', 800, w - 80); T(c, two[1], tx, y + h / 2 + 25, '#fff', 25, 'center', 800, w - 80); } else T(c, NAME[id], tx, y + h / 2 + 10, '#fff', 28, 'center', 800, w - 80); }
    function count() { return Object.keys(S.ok).length; }
    return {
      reset: function () { best = 0; reset(); },
      info: function () { return { n: best }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(B, x, y)) {
          var put = S.at.filter(function (s) { return s >= 0; }).length;
          if (count() === 10) { S.msg = ''; return false; }
          if (put === count()) { S.msg = '모형을 칸에 먼저 올려요'; return false; }
          S.tries++; var used = {}, bad = [];
          TOK.forEach(function (id, i) { var s = S.at[i]; if (s >= 0 && S.ok[i]) used[SLOT[s].g + id] = 1; });
          TOK.forEach(function (id, i) { var s = S.at[i]; if (s < 0 || S.ok[i]) return; var g = SLOT[s].g; if (WANT[g].indexOf(id) >= 0 && !used[g + id]) { S.ok[i] = 1; used[g + id] = 1; } else bad.push(i); });
          bad.forEach(function (i) { S.at[i] = -1; });
          best = Math.max(best, count());
          S.msg = count() === 10 ? '열 칸을 모두 맞혔어요!' : bad.length ? '틀린 모형은 아래로 돌아왔어요' : '좋아요, 나머지도 올려요';
          out.push('<b>' + S.tries + '번째 확인</b> · 맞은 칸 <b style="color:#7cf29a">' + count() + '/10</b>' + (bad.length ? ' · 다시 놓을 모형 ' + bad.length + '개' : ''));
          return false;
        }
        for (var i = 0; i < TOK.length; i++) {
          if (S.ok[i]) continue;
          var r = S.at[i] < 0 ? { x: home(i).x, y: home(i).y, w: 170, h: 80 } : SLOT[S.at[i]];
          if (inb(r, x, y)) { S.drag = { i: i, x: x, y: y }; S.at[i] = -1; S.msg = ''; return true; }
        }
        return false;
      },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null;
        for (var s = 0; s < SLOT.length; s++) if (inb(SLOT[s], d.x, d.y)) { var o = inSlot(s); if (o >= 0) { if (S.ok[o]) return; S.at[o] = -1; } S.at[d.i] = s; return; }
      },
      step: function () {},
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        [0, 1].forEach(function (p) {
          var x0 = p ? 578 : 30;
          box(c, x0, 14, 512, 530, 24, p ? 'rgba(255,150,90,.10)' : 'rgba(110,220,120,.10)', p ? '#ffb08a' : '#8fe08a', 3);
          T(c, p ? '호흡' : '광합성', x0 + 256, 62, p ? '#ffc2a3' : '#b7f2a8', 40, 'center', 900);
          T(c, '필요한 물질', x0 + 256, 112, '#cfe0ff', 26, 'center', 700);
          T(c, '만들어진 물질', x0 + 256, 260, '#cfe0ff', 26, 'center', 700);
          T(c, '드나드는 에너지', x0 + 256, 410, '#cfe0ff', 26, 'center', 700);
        });
        SLOT.forEach(function (s, k) { if (inSlot(k) < 0) { c.save(); c.setLineDash([10, 8]); box(c, s.x, s.y, s.w, s.h, 14, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.45)', 3); c.restore(); } });
        /* 다 맞힌 쪽에만 물질·에너지가 가는 방향을 그림 */
        [0, 1].forEach(function (p) { var x0 = p ? 578 : 30, n = 0; TOK.forEach(function (id, i) { if (S.ok[i] && SLOT[S.at[i]].g >= p * 3 && SLOT[S.at[i]].g < p * 3 + 3) n++; }); if (n === 5) { arrow(c, x0 + 488, 214, x0 + 488, 276, '#fff', 8); if (p) arrow(c, x0 + 396, 470, x0 + 486, 470, '#ff9f43', 9); else arrow(c, x0 + 22, 470, x0 + 118, 470, '#ffd60a', 9); } });
        TOK.forEach(function (id, i) {
          if (S.drag && S.drag.i === i) return;
          var s = S.at[i]; if (s >= 0) { var r = SLOT[s]; chip(c, id, r.x, r.y, r.w, r.h, !!S.ok[i]); if (S.ok[i]) T(c, '✓', r.x + r.w - 20, r.y + 30, '#7cf29a', 28); }
          else chip(c, id, home(i).x, home(i).y, 170, 80, false);
        });
        if (S.drag) chip(c, TOK[S.drag.i], S.drag.x - 90, S.drag.y - 44, 180, 88, false);
        btn(c, B, '확인하기', count() < 10, '#0a84ff', count() === 10);
        if (S.msg) { box(c, 310, 534, 500, 44, 12, 'rgba(8,12,20,.95)', '#ffd60a', 2); T(c, S.msg, 560, 565, '#ffd60a', 26, 'center', 800, 470); }
      }
    };
  }
  function arrow(c, x1, y1, x2, y2, col, w) { var a = Math.atan2(y2 - y1, x2 - x1), h = w * 2.3; c.strokeStyle = col; c.fillStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - Math.cos(a) * h, y2 - Math.sin(a) * h); c.stroke(); c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - Math.cos(a) * h + Math.sin(a) * h * .5, y2 - Math.sin(a) * h - Math.cos(a) * h * .5); c.lineTo(x2 - Math.cos(a) * h - Math.sin(a) * h * .5, y2 - Math.sin(a) * h + Math.cos(a) * h * .5); c.fill(); }

  /* ================= 실험 2: 밝기를 바꿔 드나드는 기체 재기 ================= */
  var R = 3;
  function photo(L) { return Math.min(8, L); }
  function sg(v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v); }
  function lname(L) { return L === 0 ? '빛 없음' : '밝기 ' + L; }
  function createBright() {
    var S, out = [], seen = {}, DUR = 4, TR = { x: 80, y: 640, w: 440 };
    var B1 = { x: 586, y: 620, w: 164, h: 76 }, B2 = { x: 762, y: 620, w: 208, h: 76 }, B3 = { x: 982, y: 620, w: 126, h: 76 };
    function reset() { S = { L: 6, run: false, done: false, in: false, p: 0, td: false, msg: '', t: 0 }; }
    reset();
    function net() { return photo(S.L) - R; }
    function says(n) { return n > 0 ? '산소가 나가고 이산화 탄소가 들어와 보여요' : n < 0 ? '산소가 들어오고 이산화 탄소가 나가 보여요' : '드나드는 기체가 없어 보여요'; }
    function dots(c, n, x, y, matched) { for (var i = 0; i < n; i++) { c.globalAlpha = i < matched ? .32 : 1; mol(c, 'o2', x + i * 58, y, 1.05); } c.globalAlpha = 1; }
    return {
      reset: function () { seen = {}; reset(); },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(B1, x, y)) { if (!S.run) { if (S.done) S.msg = '다시 재려면 [환기]를 눌러요'; else { S.run = true; S.p = 0; S.msg = ''; } } return false; }
        if (inb(B2, x, y)) { if (!S.done) S.msg = '먼저 [10분 재기]를 눌러요'; else if (!S.in) { S.in = true; S.msg = ''; out.push('&nbsp;&nbsp;↳ 속: 광합성에서 생긴 산소 <b>' + photo(S.L) + '</b> · 호흡에 쓴 산소 <b>' + R + '</b>'); } return false; }
        if (inb(B3, x, y)) { if (!S.run) { S.done = false; S.in = false; S.p = 0; S.msg = ''; } return false; }
        if (y > TR.y - 46 && y < TR.y + 46 && x > TR.x - 46 && x < TR.x + TR.w + 46) { if (S.run) return false; if (S.done) { S.msg = '밝기를 바꾸려면 [환기]를 눌러요'; return false; } S.td = true; this.move(x, y); return true; }
        return false;
      },
      move: function (x) { if (S.td) { S.L = Math.max(0, Math.min(10, Math.round((x - TR.x) / TR.w * 10))); S.msg = ''; } },
      up: function () { S.td = false; },
      step: function (dt) {
        S.t += dt;
        if (S.run) { S.p = Math.min(1, S.p + dt / DUR); if (S.p >= 1) { S.run = false; S.done = true; var n = net(); seen[n > 0 ? 'out' : n < 0 ? 'in' : 'zero'] = 1; out.push('<b>' + lname(S.L) + '</b> · 산소 ' + sg(n * 20) + ' · 이산화 탄소 ' + sg(-n * 20) + ' ppm'); } }
      },
      draw: function (c) {
        var f = S.L / 10, n = net(), shown = S.run || S.done, v = Math.round(n * 20 * (S.done ? 1 : S.p));
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        box(c, 18, 24, 540, 556, 22, lg(c, 0, 24, 0, 580, [[0, '#0a0d14'], [1, '#141a24']]), '#6b7280', 4);
        /* 전등 */
        box(c, 188, 46, 200, 40, 14, '#59636f', '#cfd6de', 2);
        if (S.L) { var g = c.createLinearGradient(0, 86, 0, 540); g.addColorStop(0, 'rgba(255,236,150,' + (.15 + f * .6) + ')'); g.addColorStop(1, 'rgba(255,236,150,' + (f * .12) + ')'); c.fillStyle = g; c.beginPath(); c.moveTo(208, 86); c.lineTo(368, 86); c.lineTo(520, 540); c.lineTo(56, 540); c.closePath(); c.fill(); }
        box(c, 214, 80, 148, 16, 6, S.L ? '#fff3a8' : '#3a4250');
        /* 밀폐 용기와 잎 */
        box(c, 98, 196, 380, 340, 28, 'rgba(160,205,240,.10)', 'rgba(220,240,255,.85)', 4);
        box(c, 86, 176, 404, 30, 10, 'rgba(120,175,230,.6)', '#dbe9f8', 3);
        [[196, 470, -2.3], [260, 500, -1.85], [330, 488, -1.25], [384, 468, -.8], [252, 420, -2.6], [330, 408, -.55]].forEach(function (l) { leaf(c, l[0], l[1], 108, 74, l[2], { shadow: true }); });
        if (S.L < 10) { c.fillStyle = 'rgba(3,6,14,' + (.5 * (1 - f)) + ')'; c.fillRect(100, 208, 376, 326); }
        T(c, '막은 용기 속 시금칫잎', 288, 566, '#cfe0ff', 26, 'center', 700);
        if (S.run) T(c, Math.floor(S.p * 10) + '분…', 140, 252, '#ffd60a', 34);
        /* 밝기 손잡이 */
        box(c, TR.x, TR.y - 7, TR.w, 14, 7, lg(c, TR.x, 0, TR.x + TR.w, 0, [[0, '#1c2233'], [1, '#ffe45a']]), '#8a9ab2', 1.5);
        var hx = TR.x + TR.w * S.L / 10; ell(c, hx, TR.y, 32, '#ffd60a', '#fff', 4); T(c, '↔', hx, TR.y + 11, '#000', 32);
        T(c, '빛 없음', TR.x, 716, '#fff', 25, 'center', 700); T(c, '밝게', TR.x + TR.w, 716, '#fff', 25, 'center', 700);
        T(c, '빛의 밝기: ' + lname(S.L), TR.x + TR.w / 2, 744, '#ffd60a', 27, 'center', 800);
        /* 센서: 겉으로 드나든 기체 */
        box(c, 578, 24, 530, 242, 20, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.3)', 2);
        T(c, '센서: 용기 속 기체의 변화', 843, 64, '#cfe0ff', 28);
        [[712, '산소', v, '#ff9d8f'], [974, '이산화 탄소', -v, '#cfe0ff']].forEach(function (s) { box(c, s[0] - 120, 82, 240, 112, 14, '#10202e', '#7e93ad', 3); T(c, s[1], s[0], 120, s[3], 26, 'center', 800, 220); T(c, shown ? sg(s[2]) + ' ppm' : '—', s[0], 176, s[3], 40, 'center', 900, 222); });
        T(c, S.done ? says(n) : '처음보다 얼마나 달라졌는지 재요', 843, 240, S.done ? '#ffd60a' : 'rgba(255,255,255,.6)', 26, 'center', 800, 505);
        /* 속 들여다보기 */
        box(c, 578, 282, 530, 298, 20, 'rgba(255,255,255,.05)', S.in ? '#ffd60a' : 'rgba(255,255,255,.3)', 2);
        if (!S.in) { T(c, '잎 속에서는?', 843, 400, '#fff', 36); T(c, S.done ? '[속 들여다보기]를 눌러요' : '재고 난 뒤 들여다봐요', 843, 450, 'rgba(255,255,255,.6)', 27, 'center', 700); }
        else {
          var p = photo(S.L), m = Math.min(p, R);
          T(c, '광합성에서 생긴 산소 ' + p, 600, 322, '#b7f2a8', 27, 'left'); if (p) dots(c, p, 620, 358, m); else T(c, '없어요', 620, 368, '#8b95a3', 28, 'left');
          T(c, '호흡에 쓴 산소 ' + R, 600, 420, '#ffc2a3', 27, 'left'); dots(c, R, 620, 456, m);
          box(c, 596, 494, 494, 70, 14, '#10202e', '#ffd60a', 2);
          T(c, n > 0 ? '남는 산소 ' + n + ' → 밖으로 나가요' : n < 0 ? '모자란 산소 ' + -n + ' → 밖에서 들어와요' : '딱 맞아요 → 드나들 것이 없어요', 843, 539, '#ffd60a', 30, 'center', 900, 470);
        }
        btn(c, B1, S.run ? '재는 중' : '10분 재기', !S.done && !S.run, '#0a84ff', S.done || S.run);
        btn(c, B2, '속 들여다보기', S.done && !S.in, '#a86a00', !S.done || S.in);
        btn(c, B3, '환기', S.done, '#1f7a44', !S.done);
        T(c, S.msg || '수치·개수는 예시, 시간은 빠르게', 848, 738, S.msg ? '#ffb4a8' : 'rgba(255,255,255,.55)', S.msg ? 27 : 23, 'center', 800, 510);
      }
    };
  }
  window.PL4 = { mol: mol, createModel: createModel, createBright: createBright };
})();
