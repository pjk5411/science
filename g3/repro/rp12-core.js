/* 생식과 유전 12차시 「가계도 분석」 · 그림 도구와 실험 (전역 RP12, 글씨는 rp3-core.js, 기호는 rp11-core.js)
   RP12.createKids : 네 부부의 자녀 20명 살펴보기 (부모 유전자형은 숨김)
   RP12.createGeno : 가상의 3대 가족에게 유전자형 카드 놓기
   RP12.createAbo  : A형 아버지 × B형 어머니의 유전자형 조합 네 가지
   과학 약속
   - 귀지 상태: 한 쌍의 대립유전자, 젖은 귀지 E(우성) > 마른 귀지 e(열성). 돌연변이는 없다고 본다.
   - 표현형만으로 EE는 확정할 수 없다. 정할 수 없는 사람은 「EE 또는 Ee」.
   - 가족은 모두 가상. 색칠(빗금) = 마른 귀지, 사각형 = 남자, 원 = 여자.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var R = window.RP3, P = window.RP11, T = R.T, box = R.box, dot = R.dot, el = R.el, line = R.line;
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function button(c, b, label, col, px) { box(c, b.x, b.y, b.w, b.h, 16, col || '#0a66c2', '#fff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', px || 32, 'center', 800, b.w - 14); }
  function bg(c) { c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760); }

  /* 가상의 가족: 0 가 · 1 나 (1대) / 2 다 · 3 라 · 4 마 · 5 바 (2대, 바는 마의 남편) / 6 사 · 7 아 (3대) */
  var FAM = [
    { n: '가', male: true, on: false, par: null, g: 'Ee' }, { n: '나', male: false, on: false, par: null, g: 'Ee' },
    { n: '다', male: true, on: true, par: [0, 1], g: 'ee' }, { n: '라', male: false, on: false, par: [0, 1], g: '?' },
    { n: '마', male: false, on: false, par: [0, 1], g: 'Ee' }, { n: '바', male: true, on: true, par: null, g: 'ee' },
    { n: '사', male: false, on: false, par: [5, 4], g: 'Ee' }, { n: '아', male: true, on: true, par: [5, 4], g: 'ee' }
  ];
  var POS = [[430, 105], [690, 105], [150, 325], [380, 325], [620, 325], [850, 325], [620, 530], [850, 530]];
  function wires(c, x, y, s) {
    function L(a, b, d, e) { line(c, x + a * s, y + b * s, x + d * s, y + e * s, '#dbe4f5', 5 * s + 1); }
    L(430, 105, 690, 105); L(560, 105, 560, 225); L(150, 225, 620, 225); [150, 380, 620].forEach(function (v) { L(v, 225, v, 325); });
    L(620, 325, 850, 325); L(735, 325, 735, 435); L(620, 435, 850, 435); [620, 850].forEach(function (v) { L(v, 435, v, 530); });
  }
  /* o.r 반지름(기본 40) · o.hi 강조할 사람 목록 · o.lab(i) 기호 아래 글 */
  function family(c, x, y, s, o) {
    o = o || {}; wires(c, x, y, s); var r = (o.r || 40) * s;
    FAM.forEach(function (m, i) {
      var px = x + POS[i][0] * s, py = y + POS[i][1] * s;
      if (o.hi && o.hi.indexOf(i) >= 0) { c.save(); c.globalAlpha = .9; el(c, px, py, r * 1.55, r * 1.55, null, '#ffd60a', 6); c.restore(); }
      P.sym(c, px, py, r, m.male, m.on);
      box(c, px - r * .5, py - r * .5, r, r, r * .3, 'rgba(255,255,255,.94)'); T(c, m.n, px, py + r * .34, '#111', r * .9, 'center', 900);
      if (o.lab) { var t = o.lab(i); if (t) T(c, t, px, py + r + 42 * s, '#ffd60a', Math.max(24, 34 * s), 'center', 900, 190 * s); }
    });
  }

  /* 유전 가능 여부: 유전자형 g(자녀)가 부모 a, b 에게서 하나씩 받은 것인지 */
  function norm(x) { return x === 'eE' ? 'Ee' : x; }
  function kid(g, a, b) { for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) if (norm(a[i] + b[j]) === g) return true; return false; }
  /* 표현형과 모순 없는 모든 유전자형 조합을 전수로 구해 사람마다 가능한 것을 돌려준다 */
  function solve(fam) {
    var n = fam.length, poss = fam.map(function () { return {}; }), g = new Array(n);
    (function rec(i) {
      if (i === n) { for (var k = 0; k < n; k++) if (fam[k].par && !kid(g[k], g[fam[k].par[0]], g[fam[k].par[1]])) return; for (k = 0; k < n; k++) poss[k][g[k]] = 1; return; }
      (fam[i].on ? ['ee'] : ['EE', 'Ee']).forEach(function (v) { g[i] = v; rec(i + 1); });
    })(0);
    return poss.map(function (p) { var a = Object.keys(p); return a.length === 1 ? a[0] : a.length ? '?' : 'x'; });
  }

  /* ---------- 실험 1: 부모와 자녀 ---------- 부모 유전자형은 화면에 쓰지 않는다 */
  var PAIR = [
    { n: '㉮', f: false, m: false, g: ['Ee', 'Ee'] }, { n: '㉯', f: false, m: false, g: ['EE', 'Ee'] },
    { n: '㉰', f: true, m: true, g: ['ee', 'ee'] }, { n: '㉱', f: false, m: true, g: ['Ee', 'ee'] }
  ];
  function word(on) { return on ? '마른 귀지' : '젖은 귀지'; }
  function createKids() {
    var TAB = PAIR.map(function (p, i) { return { x: 22 + i * 272, y: 16, w: 260, h: 126 }; }), GO = { x: 370, y: 668, w: 380, h: 78 };
    var S, out = [], done = {};
    function reset() { S = { k: 0, kids: [null, null, null, null] }; done = {}; }
    reset();
    function make(p) {
      var a;
      do { a = []; for (var i = 0; i < 20; i++) { var g = p.g[0][Math.random() * 2 | 0] + p.g[1][Math.random() * 2 | 0]; a.push({ on: g === 'ee', male: Math.random() < .5 }); } }
      /* 가능한 형질은 빠짐없이 나오게 */
      while (solveHas(p, true) && !a.some(function (v) { return v.on; }) || solveHas(p, false) && !a.some(function (v) { return !v.on; }));
      return a;
    }
    function solveHas(p, on) { for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) if ((p.g[0][i] + p.g[1][j] === 'ee') === on) return true; return false; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 0; i < 4; i++) if (inb(TAB[i], x, y)) { S.k = i; return false; }
        if (inb(GO, x, y)) {
          var p = PAIR[S.k], a = make(p); S.kids[S.k] = a;
          if (!done[S.k]) { done[S.k] = 1; var d = a.filter(function (v) { return v.on; }).length;
            out.push('<b>' + p.n + '</b> ' + word(p.f) + ' 아버지 × ' + word(p.m) + ' 어머니<br>자녀: 젖은 귀지 ' + (20 - d) + ' · 마른 귀지 ' + d); }
        }
        return false;
      },
      move: function () {}, up: function () {}, step: function () {},
      draw: function (c) {
        bg(c);
        PAIR.forEach(function (p, i) { var b = TAB[i]; box(c, b.x, b.y, b.w, b.h, 16, i === S.k ? '#1b3a5c' : 'rgba(255,255,255,.06)', i === S.k ? '#ffd60a' : '#5b7397', i === S.k ? 5 : 2);
          T(c, p.n, b.x + 34, b.y + 74, '#ffd60a', 40, 'center', 900); P.sym(c, b.x + 104, b.y + 62, 32, true, p.f); P.sym(c, b.x + 204, b.y + 62, 32, false, p.m); line(c, b.x + 136, b.y + 62, b.x + 170, b.y + 62, '#dbe4f5', 5);
          T(c, p.f ? '마른' : '젖은', b.x + 104, b.y + 117, '#fff', 26, 'center', 800); T(c, p.m ? '마른' : '젖은', b.x + 204, b.y + 117, '#fff', 26, 'center', 800); });
        var p = PAIR[S.k], a = S.kids[S.k];
        T(c, p.n + '  ' + word(p.f) + ' 아버지 × ' + word(p.m) + ' 어머니', 560, 200, '#fff', 38, 'center', 900, 1040);
        box(c, 40, 224, 1040, 360, 18, 'rgba(255,255,255,.05)', '#2d4560', 2);
        if (!a) T(c, '아래 단추를 눌러 자녀를 살펴봐요', 560, 418, '#ffd60a', 40, 'center', 900);
        else {
          a.forEach(function (v, i) { P.sym(c, 100 + (i % 10) * 102, 310 + Math.floor(i / 10) * 140, 34, v.male, v.on); T(c, v.on ? '마른' : '젖은', 100 + (i % 10) * 102, 374 + Math.floor(i / 10) * 140, v.on ? '#ffb45c' : '#fff', 26, 'center', 800); });
          var d = a.filter(function (v) { return v.on; }).length;
          T(c, '젖은 귀지 ' + (20 - d) + '명 · 마른 귀지 ' + d + '명', 560, 628, '#ffd60a', 38, 'center', 900);
        }
        button(c, GO, '자녀 20명 보기', '#0a66c2', 34);
        T(c, '색칠 = 마른 귀지', 920, 715, '#ffb45c', 28, 'center', 900, 300);
      }
    };
  }

  /* ---------- 해 보기: 가족의 유전자형 ---------- */
  function createGeno() {
    var CARD = [['EE', 'EE'], ['Ee', 'Ee'], ['ee', 'ee'], ['?', 'EE 또는 Ee']].map(function (v, i) { return { v: v[0], t: v[1], x: 30 + i * 195, y: 668, w: 182, h: 76 }; });
    var CHECK = { x: 840, y: 668, w: 250, h: 76 };
    var ANS = solve(FAM);
    var S, out = [], ok = 0;
    function reset() { S = { put: FAM.map(function () { return null; }), mark: null, drag: null, p: { x: 0, y: 0 } }; ok = 0; }
    reset();
    function slot(i) { return { x: POS[i][0] - 92, y: POS[i][1] + 48, w: 184, h: 54 }; }
    var txt = function (v) { return v === '?' ? 'EE 또는 Ee' : v; };
    return {
      reset: reset,
      info: function () { return { n: ok }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(CHECK, x, y)) {
          var left = S.put.filter(function (v) { return v === null; }).length;
          if (left) { out.push('빈칸이 ' + left + '곳 있어요.'); return false; }
          S.mark = S.put.map(function (v, i) { return v === ANS[i]; }); var n = S.mark.filter(Boolean).length; ok = Math.max(ok, n);
          out.push(n === 8 ? '<b>8명 모두 맞았어요.</b> 라는 부모가 Ee × Ee이고 자녀가 없어 EE인지 Ee인지 정할 수 없어요.' : n + '명이 맞았어요. ✕인 사람의 부모와 자녀 중에 색칠한 사람이 있는지 봐요.');
          return false;
        }
        for (var i = 0; i < 4; i++) if (inb(CARD[i], x, y)) { S.drag = CARD[i].v; S.p = { x: x, y: y }; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag !== null) S.p = { x: x, y: y }; },
      up: function () {
        if (S.drag === null) return; var d = S.drag; S.drag = null;
        for (var i = 0; i < 8; i++) { var b = slot(i); if (S.p.x >= b.x - 4 && S.p.x <= b.x + b.w + 4 && S.p.y >= POS[i][1] - 55 && S.p.y <= b.y + b.h + 10) { S.put[i] = d; S.mark = null; return; } }
      },
      step: function () {},
      draw: function (c) {
        bg(c); family(c, 0, 0, 1);
        for (var i = 0; i < 8; i++) {
          var b = slot(i), v = S.put[i], m = S.mark ? S.mark[i] : null;
          box(c, b.x, b.y, b.w, b.h, 12, v === null ? '#14263a' : '#1d4a7a', m === false ? '#ff6b6b' : m ? '#30d158' : '#ffd60a', m === null ? 2 : 5);
          T(c, v === null ? '?' : txt(v) + (m === null ? '' : m ? ' ✓' : ' ✕'), b.x + b.w / 2, b.y + 37, v === null ? '#ffd60a' : '#fff', v === '?' ? 27 : 34, 'center', 900, b.w - 10);
        }
        box(c, 20, 20, 300, 112, 14, 'rgba(255,255,255,.06)');
        T(c, '색칠 = 마른 귀지', 170, 66, '#ffb45c', 30, 'center', 900, 280); T(c, '흰색 = 젖은 귀지', 170, 110, '#fff', 30, 'center', 900, 280);
        CARD.forEach(function (k) { button(c, k, k.t, '#2b4a72', k.v === '?' ? 27 : 36); });
        button(c, CHECK, '확인하기', '#0a66c2', 34);
        if (S.drag !== null) { box(c, S.p.x - 90, S.p.y - 32, 180, 64, 14, '#0a66c2', '#fff', 3); T(c, txt(S.drag), S.p.x, S.p.y + 11, '#fff', S.drag === '?' ? 27 : 36, 'center', 900, 170); }
      }
    };
  }

  /* ---------- 실험 3: ABO식 혈액형 ---------- */
  function pheno(a, b) { var g = [a, b].sort(function (x, y) { return 'ABO'.indexOf(x) - 'ABO'.indexOf(y); }).join(''); return { g: g, p: g === 'AB' ? 'AB' : g[0] === 'O' ? 'O' : g[0] }; }
  var COL = { A: '#ffd60a', B: '#9fd3ff', AB: '#cfc2f4', O: '#f4f6fb' };
  function createAbo() {
    var F = ['AA', 'AO'].map(function (v, i) { return { v: v, x: 190 + i * 150, y: 20, w: 136, h: 74 }; });
    var M = ['BB', 'BO'].map(function (v, i) { return { v: v, x: 750 + i * 150, y: 20, w: 136, h: 74 }; });
    var GO = { x: 370, y: 668, w: 380, h: 78 };
    var S, out = [], done = {};
    function reset() { S = { f: null, m: null, show: false }; done = {}; }
    reset();
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        F.forEach(function (b) { if (inb(b, x, y)) { S.f = b.v; S.show = false; } });
        M.forEach(function (b) { if (inb(b, x, y)) { S.m = b.v; S.show = false; } });
        if (inb(GO, x, y) && S.f && S.m) {
          S.show = true; var k = S.f + ' × ' + S.m;
          if (!done[k]) { done[k] = 1; var seen = {}; [0, 1].forEach(function (i) { [0, 1].forEach(function (j) { seen[pheno(S.f[i], S.m[j]).p] = 1; }); });
            out.push('<b>' + k + '</b><br>자녀: ' + ['A', 'B', 'AB', 'O'].filter(function (p) { return seen[p]; }).map(function (p) { return p + '형'; }).join(', ')); }
        }
        return false;
      },
      move: function () {}, up: function () {}, step: function () {},
      draw: function (c) {
        bg(c);
        T(c, '아버지 A형', 96, 68, '#ffd60a', 30, 'center', 900, 180); T(c, '어머니 B형', 655, 68, '#9fd3ff', 30, 'center', 900, 180);
        F.forEach(function (b) { button(c, b, b.v, S.f === b.v ? '#1f8a3f' : '#2c3a4e', 36); });
        M.forEach(function (b) { button(c, b, b.v, S.m === b.v ? '#1f8a3f' : '#2c3a4e', 36); });
        T(c, '생식세포', 180, 190, '#cfd8ea', 30, 'center', 800);
        for (var j = 0; j < 2; j++) { dot(c, 480 + j * 360, 180, 46, '#1d4a7a'); el(c, 480 + j * 360, 180, 46, 46, null, '#9fd3ff', 4); T(c, S.m ? S.m[j] : '?', 480 + j * 360, 196, '#fff', 46, 'center', 900); }
        for (var i = 0; i < 2; i++) {
          var y = 260 + i * 195; dot(c, 180, y + 90, 46, '#4a3d12'); el(c, 180, y + 90, 46, 46, null, '#ffd60a', 4); T(c, S.f ? S.f[i] : '?', 180, y + 106, '#fff', 46, 'center', 900);
          for (j = 0; j < 2; j++) { var x = 310 + j * 360; box(c, x, y, 340, 180, 18, 'rgba(255,255,255,.06)', '#5b7397', 3);
            if (S.show) { var q = pheno(S.f[i], S.m[j]); T(c, q.g, x + 170, y + 80, '#fff', 58, 'center', 900); T(c, q.p + '형', x + 170, y + 148, COL[q.p], 46, 'center', 900); }
            else T(c, '?', x + 170, y + 112, 'rgba(255,255,255,.35)', 64, 'center', 900); }
        }
        button(c, GO, '자녀 조합 보기', S.f && S.m ? '#0a66c2' : '#2c3a4e', 34);
      }
    };
  }

  window.RP12 = { FAM: FAM, POS: POS, family: family, solve: solve, pheno: pheno, createKids: createKids, createGeno: createGeno, createAbo: createAbo };
})();
