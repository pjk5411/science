/* 생식과 유전 11차시 「사람의 유전 연구 방법」 · 그림 도구와 실험 (전역 RP11, 글씨·도형은 rp3-core.js)
   RP11.createYears  : 햇수 손잡이를 끌어 완두와 사람의 세대·자손 수 비교 (예시 값)
   RP11.createSurvey : 가상의 지역에서 귀지 상태 · 키를 여러 사람 조사
   RP11.createFamily : 가상의 가족을 기호로 나타내기 (남 사각형 · 여 원 · 형질은 색칠)
   RP11.createTwin   : 두 무리의 쌍둥이 100쌍씩 조사 (가상의 자료)
   RP11.sym · tree   : 가계도 기호 그림
   과학 약속
   - 실험 자료는 모두 가상이다. 학생 본인·가족의 형질은 묻지 않는다.
   - 한 쌍의 유전자로 정해지는 사람 형질의 예는 귀지 상태만 쓴다 (젖은 귀지 > 마른 귀지).
   - 키는 여러 유전자와 환경의 영향을 받아 연속적으로 나타난다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var R = window.RP3, T = R.T, box = R.box, dot = R.dot, el = R.el, line = R.line;
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function button(c, b, label, col, px) { box(c, b.x, b.y, b.w, b.h, 16, col || '#0a66c2', '#fff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', px || 32, 'center', 800, b.w - 14); }
  function bg(c) { c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760); }

  /* ---------- 가계도 기호 ---------- male: 사각형, 아니면 원. on: 특정 형질(색칠 + 빗금) */
  function sym(c, x, y, r, male, on) {
    function path() { c.beginPath(); if (male) c.rect(x - r, y - r, r * 2, r * 2); else c.arc(x, y, r * 1.06, 0, 6.2832); }
    path(); c.fillStyle = on ? '#ff9f43' : '#f4f6fb'; c.fill();
    if (on) { c.save(); path(); c.clip(); for (var k = -2; k <= 2; k++) line(c, x + k * r * .6 - r, y + r, x + k * r * .6 + r, y - r, '#8a4a0c', Math.max(2, r * .09)); c.restore(); }
    path(); c.strokeStyle = '#1b2638'; c.lineWidth = Math.max(3, r * .12); c.stroke();
  }
  /* 가상의 가족: 1세대 가·나, 2세대 다(가·나의 딸)·라(다의 남편), 3세대 마(딸)·바(아들) */
  var FAM = [
    { n: '가', male: true, on: false }, { n: '나', male: false, on: true },
    { n: '다', male: false, on: false }, { n: '라', male: true, on: false },
    { n: '마', male: false, on: true }, { n: '바', male: true, on: false }
  ];
  var POS = [[150, 130], [390, 130], [270, 335], [510, 335], [285, 545], [495, 545]];
  /* 선: hi = 'pair' 부부 선 · 'child' 자손 선 */
  function wires(c, x, y, s, hi) {
    function L(a, b, cc, d, kind) { line(c, x + a * s, y + b * s, x + cc * s, y + d * s, hi === kind ? '#ffd60a' : '#dbe4f5', (hi === kind ? 10 : 5) * s + 1); }
    L(150, 130, 390, 130, 'pair'); L(270, 335, 510, 335, 'pair');
    L(270, 130, 270, 335, 'child');
    L(390, 335, 390, 450, 'child'); L(285, 450, 495, 450, 'child'); L(285, 450, 285, 545, 'child'); L(495, 450, 495, 545, 'child');
  }
  function tree(c, x, y, s, o) {
    o = o || {}; wires(c, x, y, s, o.hi);
    FAM.forEach(function (m, i) { sym(c, x + POS[i][0] * s, y + POS[i][1] * s, 46 * s, m.male, m.on); if (o.names) T(c, m.n, x + POS[i][0] * s, y + (POS[i][1] + 98) * s, '#fff', Math.max(26, 34 * s), 'center', 900); });
  }

  /* ---------- 실험 1: 햇수와 세대 ---------- */
  function createYears() {
    var X0 = 130, X1 = 990, Y = 620, REC = { x: 430, y: 670, w: 260, h: 72 }, P = { x: 700, y: 34, w: 380, h: 68 }, H = { x: 700, y: 290, w: 380, h: 68 };
    var S, out = [], rec = {};
    function reset() { S = { yr: 0, drag: false, p: false, h: false }; rec = {}; }
    reset();
    function gen(k) { return k ? Math.floor(S.yr / 30) : S.yr; }
    function row(c, top, name, k) {
      var g = gen(k), n = k ? g * 2 : g * 30;
      box(c, 30, top, 1060, 226, 18, 'rgba(255,255,255,.05)', k ? '#ffb3d6' : '#9be37a', 3);
      T(c, name, 56, top + 50, k ? '#ffd0e4' : '#c6f5ae', 36, 'left', 900, 600);
      T(c, k ? '약 30년에 한 세대 · 자녀 2명 (예시)' : '1년에 한 세대 · 씨 30개 (예시)', 56, top + 94, '#cfd8ea', 27, 'left', 800, 620);
      if (!S.yr) { T(c, '햇수를 정해 보세요', 420, top + 180, '#ffd60a', 34, 'center', 800); return; }
      T(c, '지난 세대  ' + g, 56, top + 160, '#fff', 40, 'left', 900); T(c, '살펴본 자손  ' + n, 56, top + 208, '#ffd60a', 40, 'left', 900);
      var m = Math.min(g, 100), cols = 25;
      for (var i = 0; i < m; i++) { var px = 480 + (i % cols) * 23, py = top + 130 + Math.floor(i / cols) * 24; if (k) sym(c, px + (i % cols) * 0, py, 9, i % 2, false); else el(c, px, py, 9, 10, '#f1c933', '#7a5f08', 2); }
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(rec).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (Math.abs(y - Y) < 46 && x > X0 - 40 && x < X1 + 40) { S.drag = true; this.move(x, y); return true; }
        if (inb(P, x, y)) { if (!S.p) out.push('<b>완두</b>: 원하는 두 그루를 골라 교배할 수 있어요.'); S.p = true; return false; }
        if (inb(H, x, y)) { if (!S.h) out.push('<b>사람</b>: 연구를 위해 결혼과 출산을 정할 수는 없어요.'); S.h = true; return false; }
        if (inb(REC, x, y) && S.yr && !rec[S.yr]) { rec[S.yr] = 1; out.push('<b>' + S.yr + '년 동안</b><br>완두 ' + gen(0) + '세대 · 자손 ' + gen(0) * 30 + '<br>사람 ' + gen(1) + '세대 · 자손 ' + gen(1) * 2); }
        return false;
      },
      move: function (x) { if (S.drag) S.yr = Math.round(Math.max(0, Math.min(1, (x - X0) / (X1 - X0))) * 20) * 5; },
      up: function () { S.drag = false; },
      step: function () {},
      draw: function (c) {
        bg(c);
        row(c, 14, '완두', 0); row(c, 270, '사람', 1);
        button(c, P, S.p ? '교배할 수 있어요 ✓' : '원하는 짝 고르기', S.p ? '#1f8a3f' : '#0a66c2', 30);
        button(c, H, S.h ? '정할 수 없어요 ✕' : '원하는 짝 고르기', S.h ? '#a3352c' : '#0a66c2', 30);
        T(c, '연구한 햇수  ' + S.yr + '년', 560, 558, '#fff', 36, 'center', 900);
        box(c, X0, Y - 8, X1 - X0, 16, 8, '#3b5572'); var hx = X0 + (X1 - X0) * S.yr / 100; box(c, X0, Y - 8, hx - X0, 16, 8, '#ffd60a'); dot(c, hx, Y, 28, '#ffd60a'); T(c, '↔', hx, Y + 12, '#111', 34, 'center', 900);
        T(c, '0년', 70, Y + 12, '#cfd8ea', 28, 'center', 800); T(c, '100년', 1058, Y + 12, '#cfd8ea', 28, 'center', 800);
        button(c, REC, '기록하기', S.yr ? '#0a66c2' : '#2c3a4e');
      }
    };
  }

  /* ---------- 실험 2: 여러 사람 조사 ---------- */
  function createSurvey() {
    var TAB = [{ x: 40, y: 24, w: 510, h: 76 }, { x: 570, y: 24, w: 510, h: 76 }];
    var ADD = [{ x: 40, y: 660, w: 330, h: 80 }, { x: 395, y: 660, w: 330, h: 80 }, { x: 750, y: 660, w: 330, h: 80 }], NS = [10, 100, 1000];
    var S, out = [], done = {};
    function empty(k) { var a = []; for (var i = 0; i < (k ? 20 : 2); i++) a.push(0); return { n: 0, b: a }; }
    function reset() { S = { k: 0, d: [empty(0), empty(1)] }; done = {}; }
    reset();
    function add(m) {
      var d = S.d[S.k];
      for (var i = 0; i < m && d.n < 5000; i++) {
        if (!S.k) d.b[Math.random() < .6 ? 0 : 1]++;
        else { var u = 1 - Math.random(), v = Math.random(), h = 162 + 6 * Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v); d.b[Math.max(0, Math.min(19, Math.floor((h - 142) / 2)))]++; }
        d.n++;
      }
      if (d.n >= 100 && !done[S.k]) { done[S.k] = 1; out.push(S.k ? '<b>키</b> (' + d.n + '명): 두 무리로 뚜렷이 나뉘지 않고 <b>연속적</b>으로 이어져요.' : '<b>귀지 상태</b> (' + d.n + '명): 젖은 귀지 ' + d.b[0] + '명 · 마른 귀지 ' + d.b[1] + '명. <b>두 가지</b>로 뚜렷이 나뉘어요.'); }
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 0; i < 2; i++) if (inb(TAB[i], x, y)) { S.k = i; return false; }
        for (var j = 0; j < 3; j++) if (inb(ADD[j], x, y)) { add(NS[j]); return false; }
        return false;
      },
      move: function () {}, up: function () {}, step: function () {},
      draw: function (c) {
        bg(c); button(c, TAB[0], '귀지 상태', S.k === 0 ? '#1f8a3f' : '#2c3a4e', 36); button(c, TAB[1], '키', S.k === 1 ? '#1f8a3f' : '#2c3a4e', 36);
        var d = S.d[S.k];
        T(c, '가상의 지역에서 조사한 사람  ' + d.n + '명', 560, 156, '#fff', 36, 'center', 900, 1040);
        line(c, 80, 560, 1040, 560, '#8fa0bb', 4);
        if (!d.n) T(c, '아래 단추를 눌러 조사해요', 560, 380, '#ffd60a', 40, 'center', 900);
        else {
          var mx = Math.max.apply(null, d.b);
          if (!S.k) [['젖은 귀지', 330, '#ffb45c'], ['마른 귀지', 790, '#8fd3ff']].forEach(function (v, i) { var h = 330 * d.b[i] / mx; box(c, v[1] - 110, 560 - h, 220, h, 8, v[2]); T(c, d.b[i] + '명', v[1], 545 - h, '#fff', 36, 'center', 900); T(c, v[0], v[1], 610, '#fff', 34, 'center', 900); });
          else { for (var i = 0; i < 20; i++) { var h = 350 * d.b[i] / mx; if (h) box(c, 164 + i * 40, 560 - h, 36, h, 4, '#b7a6ff'); } [150, 160, 170].forEach(function (v) { var x = 164 + (v - 142) / 2 * 40; line(c, x, 560, x, 572, '#8fa0bb', 4); T(c, v + ' cm', x, 610, '#cfd8ea', 30, 'center', 800); }); T(c, '사람 수', 90, 215, '#cfd8ea', 28, 'left', 800); }
        }
        ADD.forEach(function (b, j) { button(c, b, NS[j] + '명 더 조사', '#0a66c2', 34); });
      }
    };
  }

  /* ---------- 실험 3: 가족 관계를 기호로 ---------- */
  function createFamily() {
    var PAL = [[true, false, '남자'], [false, false, '여자'], [true, true, '남자'], [false, true, '여자']].map(function (v, i) { return { male: v[0], on: v[1], name: v[2], x: 130 + i * 170, y: 690 }; });
    var CHECK = { x: 800, y: 660, w: 280, h: 76 };
    var INFO = [['가', '남자 · 젖은 귀지'], ['나', '여자 · 마른 귀지'], ['다', '가와 나의 딸 · 젖은 귀지'], ['라', '다의 남편 · 젖은 귀지'], ['마', '다와 라의 딸 · 마른 귀지'], ['바', '다와 라의 아들 · 젖은 귀지']];
    var S, out = [], ok = 0;
    function reset() { S = { put: [null, null, null, null, null, null], mark: null, drag: null, p: { x: 0, y: 0 } }; ok = 0; }
    reset();
    var OX = 0, OY = -14, K = .98;
    function at(i) { return [OX + POS[i][0] * K, OY + POS[i][1] * K]; }
    return {
      reset: reset,
      info: function () { return { n: ok }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(CHECK, x, y)) {
          var left = S.put.filter(function (v) { return v === null; }).length;
          if (left) { out.push('빈자리가 ' + left + '곳 있어요.'); return false; }
          var m = S.put.map(function (v, i) { return PAL[v].male === FAM[i].male && PAL[v].on === FAM[i].on; }), n = m.filter(Boolean).length;
          S.mark = m; ok = Math.max(ok, n);
          out.push(n === 6 ? '<b>6명 모두 맞았어요.</b> 가족 관계와 귀지 상태가 한눈에 보여요.' : n + '명이 맞았어요. ✕가 있는 자리의 설명을 다시 읽어 봐요.');
          return false;
        }
        for (var i = 0; i < 4; i++) if (Math.hypot(x - PAL[i].x, y - PAL[i].y) < 62) { S.drag = i; S.p = { x: x, y: y }; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag !== null) S.p = { x: x, y: y }; },
      up: function () {
        if (S.drag === null) return; var d = S.drag; S.drag = null;
        for (var i = 0; i < 6; i++) { var q = at(i); if (Math.hypot(S.p.x - q[0], S.p.y - q[1]) < 80) { S.put[i] = d; S.mark = null; return; } }
      },
      step: function () {},
      draw: function (c) {
        bg(c); wires(c, OX, OY, K);
        for (var i = 0; i < 6; i++) {
          var q = at(i), v = S.put[i];
          if (v === null) { dot(c, q[0], q[1], 48, '#14263a'); c.setLineDash([10, 8]); el(c, q[0], q[1], 48, 48, null, '#ffd60a', 4); c.setLineDash([]); }
          else sym(c, q[0], q[1], 44, PAL[v].male, PAL[v].on);
          T(c, INFO[i][0] + (S.mark ? (S.mark[i] ? ' ✓' : ' ✕') : ''), q[0], q[1] + 88, S.mark && !S.mark[i] ? '#ff9d8f' : '#fff', 32, 'center', 900);
        }
        box(c, 590, 20, 510, 250, 16, 'rgba(255,255,255,.07)', '#5b7397', 3);
        INFO.forEach(function (v, i) { T(c, v[0] + '  ' + v[1], 610, 58 + i * 39, '#fff', 27, 'left', 800, 478); });
        box(c, 30, 622, 740, 134, 16, 'rgba(255,255,255,.06)');
        PAL.forEach(function (p) { sym(c, p.x, p.y - 12, 34, p.male, p.on); T(c, p.name + (p.on ? ' 색칠' : ''), p.x, p.y + 56, '#cfd8ea', 25, 'center', 800, 165); });
        if (S.drag !== null) sym(c, S.p.x, S.p.y, 44, PAL[S.drag].male, PAL[S.drag].on);
        button(c, CHECK, '확인하기', '#0a66c2', 34);
        T(c, '색칠 = 마른 귀지', 940, 625, '#ffb45c', 30, 'center', 900, 290);
      }
    };
  }

  /* ---------- 실험 4: 쌍둥이 조사 ---------- 형질 (가)·(나)는 가상의 자료 */
  function createTwin() {
    var TAB = [{ x: 40, y: 20, w: 510, h: 72 }, { x: 570, y: 20, w: 510, h: 72 }], ADD = { x: 380, y: 668, w: 360, h: 78 };
    var SAME = [[88, 44], [33, 30]];
    var S, out = [], done = {};
    function deck(k) { var a = []; for (var i = 0; i < 100; i++) a.push(i < k); for (var j = 99; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)), t = a[j]; a[j] = a[r]; a[r] = t; } return a; }
    function reset() { S = { k: 0, n: [0, 0], d: SAME.map(function (v) { return [deck(v[0]), deck(v[1])]; }) }; done = {}; }
    reset();
    function count(a, n) { var k = 0; for (var i = 0; i < n; i++) if (a[i]) k++; return k; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 0; i < 2; i++) if (inb(TAB[i], x, y)) { S.k = i; return false; }
        if (inb(ADD, x, y) && S.n[S.k] < 100) {
          S.n[S.k] += 25;
          if (S.n[S.k] === 100) { done[S.k] = 1; var d = S.d[S.k]; out.push('<b>형질 ' + (S.k ? '(나)' : '(가)') + '</b><br>㉮ 100쌍 중 ' + count(d[0], 100) + '쌍<br>㉯ 100쌍 중 ' + count(d[1], 100) + '쌍'); }
        }
        return false;
      },
      move: function () {}, up: function () {}, step: function () {},
      draw: function (c) {
        bg(c); button(c, TAB[0], '형질 (가)', S.k === 0 ? '#1f8a3f' : '#2c3a4e', 36); button(c, TAB[1], '형질 (나)', S.k === 1 ? '#1f8a3f' : '#2c3a4e', 36);
        var n = S.n[S.k];
        T(c, '한 명에게 형질이 나타난 쌍둥이만 모았어요', 560, 136, '#cfd8ea', 30, 'center', 800, 1040);
        [['㉮ 수정란 1개에서', '#ffd60a'], ['㉯ 수정란 2개에서', '#8fd3ff']].forEach(function (v, g) {
          var x0 = 40 + g * 530, a = S.d[S.k][g];
          box(c, x0, 156, 510, 496, 18, 'rgba(255,255,255,.05)', v[1], 3); T(c, v[0], x0 + 255, 200, v[1], 34, 'center', 900, 490);
          for (var i = 0; i < 100; i++) { var x = x0 + 34 + (i % 10) * 46, y = 232 + Math.floor(i / 10) * 33, on = i < n && a[i];
            box(c, x - 4, y - 14, 40, 28, 14, i < n ? (on ? v[1] : 'rgba(255,255,255,.16)') : 'rgba(255,255,255,.05)');
            if (i < n) { dot(c, x + 7, y, 9, on ? '#14200a' : '#fff'); if (on) dot(c, x + 25, y, 9, '#14200a'); else el(c, x + 25, y, 8, 8, null, '#fff', 2); } }
          T(c, n ? '둘 다 나타난 쌍  ' + count(a, n) + ' / ' + n : '조사 전', x0 + 255, 614, '#fff', 36, 'center', 900, 490);
        });
        button(c, ADD, n < 100 ? '25쌍씩 더 조사' : '100쌍 조사 끝', n < 100 ? '#0a66c2' : '#2c3a4e', 34);
      }
    };
  }

  window.RP11 = { sym: sym, tree: tree, createYears: createYears, createSurvey: createSurvey, createFamily: createFamily, createTwin: createTwin };
})();
