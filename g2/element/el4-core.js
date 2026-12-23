/* 물질의 구성 4차시 「원자의 구조」 · 원자 모형과 실험 (전역 EL4, 글씨·상자 도구는 el1-core.js 의 EL1)
   과학 약속
   - 원자핵과 알갱이는 보이게 하려고 실제보다 훨씬 크게 그린다(과장). 색·크기·모양은 실제 모습이 아니다.
   - 전자는 정해진 고리를 돌지 않는다. 원자핵 둘레에 퍼져 빠르게 움직이는 것으로만 그리고, 전자 껍질은 그리지 않는다.
   - 실험에서는 중성자를 생략한다. 원소는 양성자 수로만 정해진다. 동위 원소·질량수·이온 용어는 쓰지 않는다.
   - 원소 이름은 [확인하기] 전에는 화면에 쓰지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var E = window.EL1, T = E.T, box = E.box, TAU = 6.283185;
  var NAMES = ['', '수소', '헬륨', '리튬', '베릴륨', '붕소', '탄소', '질소', '산소', '플루오린', '네온', '나트륨'];

  /* 알갱이: k = p(양성자) n(중성자) e(전자). 색과 함께 기호를 적어 구별 */
  function bead(c, k, x, y, r, noT) {
    var col = k === 'p' ? ['#ffd2c4', '#e8543f', '#8c1f12'] : k === 'n' ? ['#eef1f5', '#9aa4b2', '#4d5663'] : ['#d7f0ff', '#2f9be8', '#0c4a86'];
    var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .08, x, y, r);
    g.addColorStop(0, col[0]); g.addColorStop(.55, col[1]); g.addColorStop(1, col[2]);
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = Math.max(1, r * .08); c.stroke();
    if (noT || k === 'n' || r < 8) return;
    c.strokeStyle = '#fff'; c.lineWidth = Math.max(2, r * .2); c.lineCap = 'round'; c.beginPath(); c.moveTo(x - r * .5, y); c.lineTo(x + r * .5, y);
    if (k === 'p') { c.moveTo(x, y - r * .5); c.lineTo(x, y + r * .5); } c.stroke();
  }
  /* 원자핵: 알갱이를 빽빽하게 뭉침 (양성자와 중성자를 고르게 섞음) */
  function nucleus(c, x, y, p, n, r, noT) {
    var tot = p + n, i, used = 0, list = [];
    for (i = 0; i < tot; i++) { var isP = Math.floor((i + 1) * p / tot) > used; if (isP) used++; list.push(isP ? 'p' : 'n'); }
    for (i = tot - 1; i >= 0; i--) {
      var a = i * 2.39996, d = tot === 1 ? 0 : r * 1.22 * Math.sqrt(i + .35);
      bead(c, list[i], x + Math.cos(a) * d, y + Math.sin(a) * d, r, noT);
    }
  }
  /* i 번째 전자의 자리: 고리를 돌지 않고 원자핵 둘레에 퍼져 이리저리 움직임 */
  function epos(i, t, R, inner) {
    var a = i * 2.39996 + .5 * Math.sin(t * 2.1 + i * 1.7) + .28 * Math.sin(t * 3.7 + i * 4.1);
    var base = inner + (R - inner) * (.3 + .62 * ((i * .618) % 1));
    var d = Math.max(inner, Math.min(R - 8, base + (R - inner) * .13 * Math.sin(t * 2.9 + i * 2.3)));
    return [Math.cos(a) * d, Math.sin(a) * d];
  }
  function cloud(c, x, y, R, a) {
    var g = c.createRadialGradient(x, y, R * .1, x, y, R);
    g.addColorStop(0, 'rgba(120,180,255,' + (a || .2) + ')'); g.addColorStop(.75, 'rgba(120,180,255,' + (a || .2) * .55 + ')'); g.addColorStop(1, 'rgba(120,180,255,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, R, 0, TAU); c.fill();
  }
  /* 원자 모형 하나: R = 전자가 퍼진 크기, o = {r: 핵 알갱이 반지름, er: 전자 반지름, still: 느리게} */
  function atom(c, x, y, p, n, e, R, t, o) {
    o = o || {}; var r = o.r || R * .085, er = o.er || r * .7, inner = r * 1.3 * Math.sqrt(p + n) + er + 6, i;
    cloud(c, x, y, R * 1.08);
    nucleus(c, x, y, p, n, r, o.noT);
    for (i = 0; i < e; i++) { var q = epos(i, t * (o.still ? .25 : 1), R, inner); bead(c, 'e', x + q[0], y + q[1], er, o.noT); }
  }

  /* ---------- 실험 1: 원자 만들기 ---------- */
  function createBuild() {
    var CX = 560, CY = 362, NR = 108, AR = 262, TP = { x: 96, y: 300 }, TE = { x: 1024, y: 300 };
    var GO = { x: 790, y: 660, w: 300, h: 84 }, CLR = { x: 30, y: 660, w: 250, h: 84 };
    var S, out = [];
    function reset() { S = { p: 0, e: 0, drag: null, res: null, done: {}, t: 0, msg: '' }; }
    function clear() { S.p = 0; S.e = 0; S.res = null; S.msg = ''; }
    function check() {
      if (!S.p) { S.msg = '양성자가 없어요. 가운데에 양성자부터 넣어요.'; return; }
      var name = NAMES[S.p], ok = S.p === S.e;
      S.res = { name: name, ok: ok, p: S.p, e: S.e }; S.msg = '';
      if (ok) S.done[S.p] = 1;
      out.push(ok ? '✓ 양성자 <b>' + S.p + '</b> · 전자 <b>' + S.e + '</b> → <b style="font-size:1.15em">' + name + ' 원자</b> (전하의 합 0)'
        : '✗ 양성자 ' + S.p + ' · 전자 ' + S.e + ' → 원소는 ' + name + ', 전하의 합이 0이 아니에요');
    }
    reset();
    return {
      reset: reset,
      info: function () { return { n: Object.keys(S.done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (x >= GO.x && x <= GO.x + GO.w && y >= GO.y - 10) { check(); return false; }
        if (x >= CLR.x && x <= CLR.x + CLR.w && y >= CLR.y - 10) { clear(); return false; }
        if (Math.hypot(x - TP.x, y - TP.y) < 90) { S.drag = { k: 'p', x: x, y: y, x0: x, y0: y, from: 0 }; return true; }
        if (Math.hypot(x - TE.x, y - TE.y) < 90) { S.drag = { k: 'e', x: x, y: y, x0: x, y0: y, from: 0 }; return true; }
        var d = Math.hypot(x - CX, y - CY);
        if (d < NR && S.p) { S.p--; S.res = null; S.drag = { k: 'p', x: x, y: y, x0: x, y0: y, from: 1 }; return true; }
        if (d >= NR && d < AR + 20 && S.e) { S.e--; S.res = null; S.drag = { k: 'e', x: x, y: y, x0: x, y0: y, from: 1 }; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var g = S.drag; if (!g) return; S.drag = null; S.msg = '';
        var tap = Math.hypot(g.x - g.x0, g.y - g.y0) < 16, d = Math.hypot(g.x - CX, g.y - CY);
        if (tap) { if (g.from) return; } /* 원자 속 알갱이를 누르면 빠짐, 곳간을 누르면 하나 들어감 */
        else if (g.k === 'p') { if (d > NR + 20) { if (d < AR && !g.from) S.msg = '양성자는 가운데 원자핵 자리에 넣어요.'; if (!g.from || d > AR) return; } }
        else if (d > AR + 30) return; else if (d < NR - 10) { S.msg = '전자는 원자핵 바깥에 놓아요.'; if (!g.from) return; }
        if (g.k === 'p') { if (S.p < 11) { S.p++; S.res = null; } else S.msg = '이 실험에서는 양성자를 11개까지만 넣어요.'; }
        else { if (S.e < 12) { S.e++; S.res = null; } else S.msg = '이 실험에서는 전자를 12개까지만 넣어요.'; }
      },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.clearRect(0, 0, 1120, 760); c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var i;
        cloud(c, CX, CY, AR + 20, .22);
        c.save(); c.setLineDash([10, 9]); c.strokeStyle = 'rgba(255,214,10,.75)'; c.lineWidth = 3; c.beginPath(); c.arc(CX, CY, NR, 0, TAU); c.stroke(); c.restore();
        T(c, '원자핵 자리', CX, CY - NR - 14, '#ffd60a', 27);
        nucleus(c, CX, CY, S.p, 0, 25);
        for (i = 0; i < S.e; i++) { var q = epos(i, S.t, AR, NR + 30); bead(c, 'e', CX + q[0], CY + q[1], 19); }
        [['p', TP, '양성자', '(+)전하', '#ff9d8f'], ['e', TE, '전자', '(−)전하', '#9fd3ff']].forEach(function (v) {
          box(c, v[1].x - 80, v[1].y - 130, 160, 290, 24, 'rgba(255,255,255,.07)', v[4], 3);
          T(c, v[2], v[1].x, v[1].y - 82, v[4], 34);
          bead(c, v[0], v[1].x, v[1].y, v[0] === 'p' ? 42 : 34);
          T(c, v[3], v[1].x, v[1].y + 88, '#fff', 28);
          T(c, '끌어요', v[1].x, v[1].y + 134, 'rgba(255,255,255,.7)', 26);
        });
        T(c, '양성자 ' + S.p + '개', 250, 56, '#ff9d8f', 38); T(c, '전자 ' + S.e + '개', 870, 56, '#9fd3ff', 38);
        if (S.res) {
          box(c, 290, 636, 490, 110, 22, S.res.ok ? '#10331f' : '#3a2420', S.res.ok ? '#7cf29a' : '#ffb4a8', 4);
          T(c, S.res.ok ? S.res.name + ' 원자' : '원소는 ' + S.res.name, 535, 686, '#fff', 40, 'center', 800, 470);
          T(c, S.res.ok ? '(+)와 (−)의 합이 0' : (S.res.e > S.res.p ? '전자가 ' + (S.res.e - S.res.p) + '개 더 많아요' : '전자가 ' + (S.res.p - S.res.e) + '개 모자라요'), 535, 730, S.res.ok ? '#bfffd0' : '#ffd2cc', 30, 'center', 800, 470);
        } else T(c, S.msg || '알갱이를 누르면 빠져요', 535, 706, S.msg ? '#ff9d8f' : 'rgba(255,255,255,.65)', 28, 'center', 800, 490);
        box(c, GO.x, GO.y, GO.w, GO.h, 20, '#0a84ff', '#fff', 3); T(c, '확인하기', GO.x + GO.w / 2, GO.y + 55, '#fff', 36);
        box(c, CLR.x, CLR.y, CLR.w, CLR.h, 20, '#2c2c2e', '#8e8e93', 3); T(c, '비우기', CLR.x + CLR.w / 2, CLR.y + 55, '#fff', 34);
        if (S.drag && Math.hypot(S.drag.x - S.drag.x0, S.drag.y - S.drag.y0) >= 16) bead(c, S.drag.k, S.drag.x, S.drag.y, S.drag.k === 'p' ? 30 : 24);
      }
    };
  }

  /* ---------- 실험 2: 원자 심사대 (원소별 방으로 보내기) ---------- */
  var GATE = [[6, 6], [8, 8], [7, 7], [8, 10], [7, 10], [6, 5]];
  var ROOMS = [{ n: '탄소 방', z: 6 }, { n: '질소 방', z: 7 }, { n: '산소 방', z: 8 }];
  function createGate() {
    var HOME = { x: 560, y: 268 }, S, out = [];
    function room(i) { return { x: 26 + i * 360, y: 538, w: 348, h: 204 }; }
    function reset() { S = { i: 0, x: HOME.x, y: HOME.y, drag: null, in: [[], [], []], ok: 0, msg: '', good: false, shake: 0, t: 0 }; }
    reset();
    return {
      reset: reset,
      info: function () { return { n: S.ok }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.i >= GATE.length) return false;
        if (Math.hypot(x - S.x, y - S.y) > 215) return false;
        S.drag = { dx: S.x - x, dy: S.y - y }; return true;
      },
      move: function (x, y) { if (!S.drag) return; S.x = Math.max(60, Math.min(1060, x + S.drag.dx)); S.y = Math.max(60, Math.min(720, y + S.drag.dy)); },
      up: function () {
        if (!S.drag) return; S.drag = null;
        var i, to = -1, a = GATE[S.i];
        for (i = 0; i < 3; i++) { var r = room(i); if (S.x > r.x && S.x < r.x + r.w && S.y > r.y - 60) to = i; }
        S.x = HOME.x; S.y = HOME.y;
        if (to < 0) return;
        if (ROOMS[to].z === a[0]) {
          S.ok++; S.in[to].push(S.i); S.good = true; S.msg = '통과! 양성자 ' + a[0] + '개';
          out.push('✓ 양성자 <b>' + a[0] + '</b> · 전자 ' + a[1] + ' → <b>' + ROOMS[to].n + '</b>');
          S.i++;
        } else {
          S.good = false; S.shake = .5; S.msg = '이 방이 아니에요. 가운데 (+) 알갱이를 세어요.';
          out.push('✗ 양성자 ' + a[0] + ' · 전자 ' + a[1] + ' 은 ' + ROOMS[to].n + '이 아니에요');
        }
      },
      step: function (dt) { S.t += dt; if (S.shake > 0) S.shake -= dt; },
      draw: function (c) {
        c.clearRect(0, 0, 1120, 760); c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var i;
        T(c, '원소 심사대', 150, 56, '#ffd60a', 38);
        T(c, Math.min(S.i + 1, GATE.length) + ' / ' + GATE.length, 1030, 56, '#fff', 34);
        box(c, 24, 90, 250, 260, 20, 'rgba(255,255,255,.07)', 'rgba(255,255,255,.3)', 2);
        T(c, '심사 기준표', 149, 134, '#9fd3ff', 30);
        T(c, '양성자 수', 149, 176, 'rgba(255,255,255,.7)', 26);
        ROOMS.forEach(function (r, j) { T(c, r.n.replace(' 방', '') + '  ' + r.z + '개', 149, 228 + j * 50, '#fff', 36); });
        for (i = 0; i < 3; i++) {
          var r = room(i);
          box(c, r.x, r.y, r.w, r.h, 22, '#17283c', '#7fa2cc', 3);
          T(c, ROOMS[i].n, r.x + r.w / 2, r.y + 50, '#fff', 38);
          S.in[i].forEach(function (k, j) { atom(c, r.x + 92 + j * 165, r.y + 130, GATE[k][0], 0, GATE[k][1], 62, S.t, { r: 8, er: 7, still: true, noT: true }); });
        }
        if (S.i < GATE.length) {
          var a = GATE[S.i], sx = S.shake > 0 ? Math.sin(S.shake * 50) * 10 : 0, small = S.drag && S.y > 440;
          atom(c, S.x + sx, S.y, a[0], 0, a[1], small ? 115 : 205, S.t, { r: small ? 12 : 21, er: small ? 9 : 15, still: true });
          if (!S.drag) {
            T(c, '모형을 끌어', 960, 250, 'rgba(255,255,255,.8)', 30);
            T(c, '알맞은 방으로', 960, 296, 'rgba(255,255,255,.8)', 30);
          }
          T(c, S.msg || '가운데 (+) · 바깥 (−)', 560, 514, S.msg ? (S.good ? '#7cf29a' : '#ff9d8f') : 'rgba(255,255,255,.7)', 30, 'center', 800, 1060);
        } else {
          box(c, 310, 150, 500, 250, 28, '#10331f', '#7cf29a', 4);
          T(c, '심사 끝!', 560, 240, '#fff', 60);
          T(c, '방마다 무엇이 같은가요?', 560, 320, '#bfffd0', 34, 'center', 800, 470);
        }
      }
    };
  }
  window.EL4 = { NAMES: NAMES, bead: bead, nucleus: nucleus, atom: atom, cloud: cloud, epos: epos, createBuild: createBuild, createGate: createGate };
})();
