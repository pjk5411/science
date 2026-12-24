/* 생식과 유전 5차시 「생식세포 형성 과정」 · 그림 도구와 실험 (전역 RP5, 염색체·세포 그림은 rp3-core.js 의 RP3 를 빌려 씀)
   RP5.draw(c, p, o)  : 가운데가 (0,0)인 감수분열. p 0~1 분열 전(DNA 복제) · 1~2 감수 1 전기 · 2~3 중기 · 3~4 후기 · 4~5 말기
                        · 5~6 감수 2 전기·중기 · 6~7 후기 · 7~8 말기(딸세포 4개)
   RP5.createGen      : 생식세포의 염색체 수에 따라 자손의 염색체 수가 세대마다 어떻게 되는지 비교
   RP5.createMeio     : 모세포 1개를 손으로 두 번 나누기
   과학 약속
   - 염색체가 4개(2쌍)인 가상의 동물 세포 모형. DNA 복제는 분열 전에 한 번, 분열은 연속 두 번.
   - 첫 번째 분열에서 상동염색체가 짝을 지었다가 분리되고, 두 번째 분열에서 염색분체가 분리된다.
   - 첫 번째와 두 번째 분열 사이에는 DNA 복제가 없다. 염색체 수는 첫 번째 분열에서 절반이 된다.
   - 파랑·분홍은 아버지·어머니에게서 온 염색체. 어느 쪽이 어느 세포로 가는지는 쌍마다 무작위.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var R = window.RP3, T = R.T, box = R.box, dot = R.dot, el = R.el, line = R.line;
  var TAU = 6.283185;
  var PAIR = [[0, 2], [1, 3]], Y1 = [-84, 112], PX = 34, BX = 58, NY = [-62, 66];
  function cl(v) { return Math.max(0, Math.min(1, v)); }
  function ez(v) { v = cl(v); return v * v * (3 - 2 * v); }
  function mix(a, b, k) { return a + (b - a) * k; }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function button(c, b, label, col) { box(c, b.x, b.y, b.w, b.h, 18, col || '#0a66c2', '#fff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 12, '#fff', 34, 'center', 800, b.w - 20); }
  var one = function (c, x, y, i, s, bend, side) { R.chromatid(c, x, y, R.CH[i], s || 1, side || 0, 0, bend || 0, 27); };
  /* 눕힌 염색체(두 가닥이 위아래) */
  function flat(c, x, y, i, s) { c.save(); c.translate(x, y); c.rotate(-Math.PI / 2); R.chromo(c, 0, 0, i, s || 1); c.restore(); }
  function flat1(c, x, y, i, s, bend, side) { c.save(); c.translate(x, y); c.rotate(-Math.PI / 2); one(c, 0, 0, i, s, bend, side); c.restore(); }

  /* 위아래로 나누어지는 세포 (두 번째 분열). q 0~1 */
  function cellV(c, x, y, q) { c.save(); c.translate(x, y); c.rotate(Math.PI / 2); c.scale(.66, .66); R.animalShape(c, .15, q, 9); c.restore(); }

  /* side[k] = 0 이면 k번 쌍의 첫 염색체가 왼쪽 */
  function left(side, k) { return PAIR[k][side[k]]; }
  function right(side, k) { return PAIR[k][1 - side[k]]; }

  /* ---------- 한 장면. o = {t, side:[0|1,0|1], pos:전기 염색체 위치, bi:중기 짝 위치, q:세포질 나눈 정도} ---------- */
  function draw(c, p, o) {
    o = o || {}; p = Math.max(0, Math.min(8, p)); var t = o.t || 0, side = o.side || [0, 1], i, k, s;
    var SC = [[-170, -90], [140, -100], [-90, 100], [160, 90]];
    if (p <= 5) {
      var ana = ez(p - 3), q = o.q != null ? o.q : ez(cl(p - 4) * 1.15);
      R.animalShape(c, ana, p > 4 || o.q != null ? q : 0);
      if (p < 2) {
        k = cl(p - 1);
        R.membrane(c, 0, 0, 222, 1 - ez(k * 1.3));
        var rep = ez((p - .15) / .75);
        if (k < .65) { c.save(); c.globalAlpha *= 1 - ez(k / .65); for (i = 0; i < 4; i++) R.thread(c, 0, 0, 210, i, rep, t); c.restore(); }
        if (k > .15) {
          c.save(); c.globalAlpha *= ez((k - .15) / .55);
          var pk = ez((p - 1.5) / .5);
          PAIR.forEach(function (pr, j) {
            pr.forEach(function (ci) {
              var tx = (ci === left(side, j) ? -PX : PX) + (j ? 70 : -70), ty = j ? 80 : -80;
              var P = o.pos ? o.pos[ci] : [mix(SC[ci][0], tx, pk), mix(SC[ci][1], ty, pk)];
              R.chromo(c, P[0], P[1], ci, mix(.6, 1, ez(k)));
            });
          });
          c.restore();
        }
        return;
      }
      if (p <= 3) {
        k = ez(p - 2);
        PAIR.forEach(function (pr, j) {
          var P = o.bi ? o.bi[j] : [mix(j ? 70 : -70, 0, k), mix(j ? 80 : -80, Y1[j], k)];
          R.chromo(c, P[0] - PX, P[1], left(side, j)); R.chromo(c, P[0] + PX, P[1], right(side, j));
        });
        return;
      }
      if (p <= 4 && q <= 0) {
        k = ez(p - 3);
        PAIR.forEach(function (pr, j) {
          [-1, 1].forEach(function (d) { R.chromo(c, d * mix(PX, 262, k), Y1[j] * mix(1, .82, k), d < 0 ? left(side, j) : right(side, j)); });
        });
        return;
      }
      k = cl(p - 4);
      var mv = ez(k / .6);
      [-1, 1].forEach(function (d) {
        PAIR.forEach(function (pr, j) { R.chromo(c, mix(d * 262, d * 228, mv), mix(Y1[j] * .82, NY[j], mv), d < 0 ? left(side, j) : right(side, j)); });
      });
      return;
    }
    /* ----- 두 번째 분열 ----- */
    var m = ez(cl((p - 5) / .8)), an = ez(p - 6), tel = cl(p - 7), qv = o.q != null ? o.q : ez(tel * 1.15);
    [-1, 1].forEach(function (d) {
      var cx = d * mix(228, 250, m);
      c.save(); c.translate(cx, 0); c.scale(mix(206 / 182, 1, m), mix(214 / 259, 1, m)); cellV(c, 0, 0, qv); c.restore();
      PAIR.forEach(function (pr, j) {
        var ci = d < 0 ? left(side, j) : right(side, j);
        var mx = cx + (j ? 66 : -52);
        if (an <= 0 && p <= 6) { /* 말기의 세로 모습에서 가로로 돌아 가운데에 배열 */
          c.save(); c.translate(mix(d * 228, mx, m), mix(NY[j], 0, m)); c.rotate(-Math.PI / 2 * m); R.chromo(c, 0, 0, ci); c.restore();
          return;
        }
        [-1, 1].forEach(function (s) {
          var y = s * (13 * (1 - ez(an * 3)) + mix(0, 150, an));
          flat1(c, mx, y, ci, mix(1, .82, ez(tel * 2)), .34 * ez(an * 3) * (1 - ez(tel * 2)), an < .12 ? s : 0);
        });
      });
      if (tel > 0) [-1, 1].forEach(function (s) { c.save(); c.globalAlpha *= ez((tel - .3) / .5) * .5; R.membrane(c, cx, s * 150, 112, 1); c.restore(); });
    });
  }

  /* 작은 염색체(세대 실험·게임용): 막대 */
  function mini(c, x, y, i, s) { one(c, x, y, i, s || .34); }
  /* 세포 안에 염색체 n개. list = [{i}] */
  function cell(c, x, y, rx, ry, list, o) {
    o = o || {};
    el(c, x, y, rx, ry, o.fill || 'rgba(92,190,140,.18)', o.line || '#7fd9a8', o.lw || 5);
    var n = list.length, cols = n <= 4 ? n : n <= 8 ? 4 : 8, rows = Math.ceil(n / cols);
    var gx = Math.min(30, rx * 1.55 / cols), s = rows > 1 ? .34 : .44;
    list.forEach(function (ci, k) {
      var col = k % cols, row = Math.floor(k / cols);
      one(c, x + (col - (cols - 1) / 2) * gx, y + (row - (rows - 1) / 2) * 52 - 4, ci, s * (cols > 4 ? .8 : 1));
    });
  }

  /* ---------- 정자·난자 (교과서 수준의 세포 그림) ---------- */
  function sperm(c, x, y, s, a, t) {
    c.save(); c.translate(x, y); c.rotate(a || 0); c.scale(s || 1, s || 1);
    c.strokeStyle = '#cfe6ff'; c.lineCap = 'round'; c.lineWidth = 5; c.beginPath(); c.moveTo(-30, 0);
    for (var k = 1; k <= 30; k++) { var u = k / 30; c.lineTo(-30 - u * 120, Math.sin(u * 9 - (t || 0) * 7) * 15 * u); }
    c.stroke();
    el(c, -22, 0, 14, 9, '#9fc4ea', '#e8f4ff', 2);
    c.beginPath(); c.moveTo(34, 0); c.bezierCurveTo(30, -20, -6, -20, -12, -8); c.bezierCurveTo(-16, 0, -16, 0, -12, 8); c.bezierCurveTo(-6, 20, 30, 20, 34, 0); c.closePath();
    c.fillStyle = '#7fb5ea'; c.fill(); c.strokeStyle = '#e8f4ff'; c.lineWidth = 3; c.stroke();
    el(c, 4, 0, 14, 10, '#5a4fb0', null);
    c.restore();
  }
  function egg(c, x, y, r) {
    var g = c.createRadialGradient(x - r * .25, y - r * .3, r * .1, x, y, r);
    g.addColorStop(0, '#ffe9c4'); g.addColorStop(1, '#e8ac6c');
    el(c, x, y, r * 1.12, r * 1.12, 'rgba(255,240,215,.18)', 'rgba(255,240,215,.7)', 3);
    el(c, x, y, r, r, g, '#fff0d8', 3);
    for (var k = 0; k < 46; k++) { var a = k * 2.4, d = r * .86 * Math.sqrt(((k * 37) % 46) / 46); dot(c, x + Math.cos(a) * d, y + Math.sin(a) * d, r * .028 + 1, 'rgba(160,100,50,.35)'); }
    el(c, x + r * .22, y - r * .12, r * .27, r * .25, '#8a62c4', '#5d3f96', 3);
  }

  /* ================= 실험 1: 세대를 거듭하면 ================= */
  function createGen() {
    var S, out = [], got = {};
    var B1 = { x: 60, y: 658, w: 320, h: 78 }, B2 = { x: 400, y: 658, w: 320, h: 78 }, BN = { x: 740, y: 658, w: 320, h: 78 };
    var GX = [300, 820], GY = 350;
    var BL = [0, 1], PK = [2, 3];
    function body(n, a) { var L = [], k; for (k = 0; k < n; k++) L.push(k % 4 === 0 ? 0 : k % 4 === 1 ? 3 : k % 4 === 2 ? 2 : 1); return L; }
    function reset() { S = { mode: 0, gen: 1, n: 4, drag: null, p: GX.slice().map(function (x) { return [x, GY]; }), child: null, t: 0, joinT: 0 }; }
    reset();
    function gn() { return S.mode === 1 ? S.n : S.n / 2; }
    function gam(i) { var n = gn(), L = [], k; var base = i === 0 ? [0, 3] : [2, 1]; for (k = 0; k < n; k++) L.push(base[k % 2]); return L; }
    function place() { S.p = [[GX[0], GY], [GX[1], GY]]; S.child = null; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(got).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(B1, x, y) || inb(B2, x, y)) {
          var m = inb(B1, x, y) ? 1 : 2;
          if (S.mode !== m) { S.mode = m; S.gen = 1; S.n = 4; }
          place(); return false;
        }
        if (S.child && S.gen < 2 && inb(BN, x, y)) { S.n = S.child.length; S.gen++; place(); return false; }
        if (!S.mode || S.child) return false;
        for (var i = 0; i < 2; i++) if (Math.hypot(x - S.p[i][0], y - S.p[i][1]) < 110) { S.drag = { i: i, dx: x - S.p[i][0], dy: y - S.p[i][1] }; return true; }
        return false;
      },
      move: function (x, y) { var D = S.drag; if (!D) return; S.p[D.i] = [Math.max(90, Math.min(1030, x - D.dx)), Math.max(300, Math.min(450, y - D.dy))]; },
      up: function () {
        var D = S.drag; if (!D) return; S.drag = null;
        if (Math.hypot(S.p[0][0] - S.p[1][0], S.p[0][1] - S.p[1][1]) < 190) {
          S.child = gam(0).concat(gam(1)); S.joinT = 0;
          var key = S.mode + '-' + S.gen; got[key] = 1;
          out.push('<b>' + (S.mode === 1 ? '체세포와 같은 수' : '체세포의 절반') + '</b> · ' + S.gen + '번째 자손: 생식세포 ' + gn() + '개 + ' + gn() + '개 → 자손의 염색체 <b>' + S.child.length + '개</b>');
        } else S.p[D.i] = [GX[D.i], GY];
      },
      step: function (dt) { S.t += dt; S.joinT += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        T(c, '부모의 체세포 염색체: 각각 ' + S.n + '개', 560, 52, '#fff', 36, 'center', 900, 900);
        cell(c, GX[0], 130, 150, 62, body(S.n)); cell(c, GX[1], 130, 150, 62, body(S.n));
        T(c, '아버지', 92, 142, '#9fd3ff', 30); T(c, '어머니', 1028, 142, '#ffb3d6', 30);
        if (!S.mode) {
          T(c, '생식세포 하나에 염색체를 몇 개 담을까?', 560, 380, '#ffd60a', 40, 'center', 900, 1040);
          T(c, '아래 단추에서 하나를 골라요', 560, 446, '#cfe0ff', 32);
        } else if (!S.child) {
          [0, 1].forEach(function (i) {
            line(c, GX[i], 200, GX[i], 236, 'rgba(255,255,255,.35)', 4);
            cell(c, S.p[i][0], S.p[i][1], 112, S.mode === 1 && S.n > 4 ? 90 : 74, gam(i), { fill: i ? 'rgba(242,127,180,.18)' : 'rgba(95,182,242,.18)', line: i ? '#f27fb4' : '#5fb6f2' });
          });
          T(c, '생식세포 ' + gn() + '개짜리', GX[0], 486, '#9fd3ff', 30); T(c, '생식세포 ' + gn() + '개짜리', GX[1], 486, '#ffb3d6', 30);
          T(c, '한 생식세포를 끌어 다른 생식세포와 합쳐요', 560, 590, '#ffd60a', 34, 'center', 800, 1040);
        } else {
          var k = ez(S.joinT * 1.6);
          cell(c, 560, 376, mix(130, 320, k), mix(80, 150, k), S.child);
          T(c, '자손의 염색체 ' + S.child.length + '개', 560, 576, S.child.length === 4 ? '#7cf29a' : '#ffd60a', 44, 'center', 900);
          T(c, S.gen < 2 ? '[다음 세대]를 눌러 이 자손이 부모가 되면?' : '[처음으로] 또는 다른 단추를 눌러 비교해요', 560, 628, '#cfe0ff', 28, 'center', 700, 1040);
        }
        button(c, B1, '체세포와 같은 수', S.mode === 1 ? '#8a5a00' : '#0a66c2'); button(c, B2, '체세포의 절반', S.mode === 2 ? '#8a5a00' : '#0a66c2');
        if (S.child && S.gen < 2) button(c, BN, '다음 세대 ▶', '#1f7a3d');
      }
    };
  }

  /* ================= 실험 2: 모세포 1개를 두 번 나누기 ================= */
  function createMeio() {
    var S, out = [], done = 0;
    var BTN = { x: 30, y: 662, w: 300, h: 78 }, BDNA = { x: 180, y: 662, w: 360, h: 78 }, BGO = { x: 580, y: 662, w: 360, h: 78 };
    var OX = 560, OY = 362;
    var START = [[-170, -90], [140, -110], [110, 110], [-130, 100]];
    function reset() {
      S = { st: 0, p: 0, going: false, side: [Math.random() < .5 ? 0 : 1, Math.random() < .5 ? 0 : 1], pos: START.map(function (v) { return v.slice(); }), paired: [0, 0], bi: null, snap: [0, 0], drag: null, t: 0, warn: 0 };
    }
    reset();
    function mark(n, s) { done = Math.max(done, n); out.push(s); }
    function pairOf(i) { return (i === 0 || i === 2) ? 0 : 1; }
    function hit(P, ci, lx, ly, pad) { var d = R.CH[ci]; return Math.abs(lx - P[0]) < pad && ly > P[1] - d.cen * d.len - 18 && ly < P[1] + (1 - d.cen) * d.len + 18; }
    return {
      reset: reset,
      info: function () { return { n: done }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.going) return false;
        var lx = x - OX, ly = y - OY, i, j;
        if ((S.st === 0 || S.st === 1) && inb(BTN, x, y)) { S.going = true; return false; }
        if (S.st === 6) {
          if (inb(BDNA, x, y)) { S.warn = 1; return false; }
          if (inb(BGO, x, y)) { S.warn = 0; S.going = true; return false; }
          return false;
        }
        if (S.st === 2) {
          for (i = 3; i >= 0; i--) if (!S.paired[pairOf(i)] && hit(S.pos[i], i, lx, ly, 44)) { S.drag = { i: i, dx: lx - S.pos[i][0], dy: ly - S.pos[i][1], home: S.pos[i].slice() }; return true; }
        }
        if (S.st === 3) {
          for (j = 0; j < 2; j++) if (!S.snap[j] && hit(S.bi[j], PAIR[j][0], lx, ly, 80)) { S.drag = { j: j, dx: lx - S.bi[j][0], dy: ly - S.bi[j][1] }; return true; }
        }
        if (S.st === 4 && Math.abs(lx) < 110 && Math.abs(ly) < 260) { S.drag = { x0: Math.abs(lx) }; return true; }
        if (S.st === 5 && Math.abs(lx) < 100 && Math.abs(ly) > 80 && y > 70 && y < 660) { S.drag = { y0: Math.abs(ly) }; return true; }
        if (S.st === 7 && Math.abs(ly) < 110 && Math.abs(Math.abs(lx) - 250) < 140) { S.drag = { y1: Math.abs(ly) }; return true; }
        if (S.st === 8 && Math.abs(ly) < 80 && Math.abs(lx) > 90 && Math.abs(lx) < 420) { S.drag = { d0: Math.abs(Math.abs(lx) - 250), side: lx < 0 ? -1 : 1 }; return true; }
        return false;
      },
      move: function (x, y) {
        var D = S.drag; if (!D) return; var lx = x - OX, ly = y - OY;
        if (S.st === 2) S.pos[D.i] = [Math.max(-300, Math.min(300, lx - D.dx)), Math.max(-190, Math.min(190, ly - D.dy))];
        else if (S.st === 3) S.bi[D.j] = [Math.max(-250, Math.min(250, lx - D.dx)), Math.max(-170, Math.min(170, ly - D.dy))];
        else if (S.st === 4) S.p = Math.max(S.p, 3 + cl((Math.abs(lx) - D.x0) / 250));
        else if (S.st === 5) S.p = Math.max(S.p, 4 + cl((D.y0 - Math.abs(ly)) / 190));
        else if (S.st === 7) S.p = Math.max(S.p, 6 + cl((Math.abs(ly) - D.y1) / 130));
        else if (S.st === 8) S.p = Math.max(S.p, 7 + cl((D.d0 - Math.abs(Math.abs(lx) - 250)) / 120));
      },
      up: function () {
        var D = S.drag; if (!D) return; S.drag = null;
        if (S.st === 2) {
          var i = D.i, j = pairOf(i), mate = PAIR[j][0] === i ? PAIR[j][1] : PAIR[j][0], P = S.pos[i], M = S.pos[mate];
          var near = -1, k;
          for (k = 0; k < 4; k++) if (k !== i && Math.abs(P[0] - S.pos[k][0]) < 100 && Math.abs(P[1] - S.pos[k][1]) < 90) near = k;
          if (near === mate) {
            var mx = Math.max(-230, Math.min(230, (P[0] + M[0]) / 2)), my = Math.max(-140, Math.min(140, (P[1] + M[1]) / 2));
            var lf = PAIR[j][S.side[j]];
            S.pos[lf] = [mx - PX, my]; S.pos[lf === i ? mate : i] = [mx + PX, my]; S.paired[j] = 1;
            if (S.paired[0] && S.paired[1]) {
              S.bi = [0, 1].map(function (q) { var a = S.pos[PAIR[q][0]], b = S.pos[PAIR[q][1]]; return [(a[0] + b[0]) / 2, a[1]]; });
              /* 가운데 선에 겹쳐 있으면 옆으로 비켜 놓아 학생이 직접 옮기게 함 */
              if (Math.abs(S.bi[0][0]) < 90) S.bi[0][0] = -160;
              if (Math.abs(S.bi[1][0]) < 90) S.bi[1][0] = 160;
              S.st = 3; S.p = 2; mark(2, '크기와 모양이 같은 염색체끼리 <b>짝</b>을 지었어요. 짝은 <b>2</b>쌍, 염색체는 <b>4</b>개예요.');
            }
          } else if (near >= 0) { S.pos[i] = D.home; S.warn = 1; }
        } else if (S.st === 3) {
          var q = D.j;
          if (Math.abs(S.bi[q][0]) < 90) { S.bi[q] = [0, Y1[q]]; S.snap[q] = 1; }
          if (S.snap[0] && S.snap[1]) { S.st = 4; S.p = 3; mark(3, '<b>짝지은 염색체</b> 2쌍이 세포 가운데에 배열되었어요.'); }
        }
        else if (S.st === 4) { if (S.p > 3.5) S.going = true; else S.p = 3; }
        else if (S.st === 5) { if (S.p > 4.45) S.going = true; else S.p = 4; }
        else if (S.st === 7) { if (S.p > 6.45) S.going = true; else S.p = 6; }
        else if (S.st === 8) { if (S.p > 7.4) S.going = true; else S.p = 7; }
      },
      step: function (dt) {
        S.t += dt; if (!S.going) return;
        if (S.st === 0) { S.p = Math.min(1, S.p + dt * .6); if (S.p === 1) { S.going = false; S.st = 1; mark(1, '<b>분열 전</b>: DNA가 복제되었어요. (복제 <b>1번째</b>)'); } }
        else if (S.st === 1) { S.p = Math.min(1.45, S.p + dt * .5); if (S.p === 1.45) { S.going = false; S.st = 2; S.p = 1.99; S.warn = 0; } }
        else if (S.st === 4) { S.p = Math.min(4, S.p + dt * .7); if (S.p === 4) { S.going = false; S.st = 5; mark(4, '짝지었던 두 염색체가 <b>양쪽 끝</b>으로 나뉘었어요. 염색체는 아직 <b>두 가닥</b>이에요.'); } }
        else if (S.st === 5) { S.p = Math.min(5, S.p + dt * .7); if (S.p === 5) { S.going = false; S.st = 6; mark(5, '<b>첫 번째 분열 끝</b>: 세포 <b>2</b>개, 각 세포의 염색체는 <b>2</b>개예요.'); } }
        else if (S.st === 6) { S.p = Math.min(6, S.p + dt * .7); if (S.p === 6) { S.going = false; S.st = 7; mark(6, 'DNA 복제 없이 두 번째 분열이 시작되어, 두 세포에서 염색체가 <b>가운데에 배열</b>되었어요.'); } }
        else if (S.st === 7) { S.p = Math.min(7, S.p + dt * .7); if (S.p === 7) { S.going = false; S.st = 8; mark(7, '두 세포에서 각 염색체의 <b>두 가닥</b>이 분리되었어요.'); } }
        else if (S.st === 8) { S.p = Math.min(8, S.p + dt * .7); if (S.p === 8) { S.going = false; S.st = 9; mark(8, '<b>두 번째 분열 끝</b>: 세포 <b>4</b>개, 각 세포의 염색체는 <b>2</b>개로 처음의 절반이에요.'); } }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        c.save(); c.translate(OX, OY);
        if (S.st === 3) { c.setLineDash([12, 10]); line(c, 0, -260, 0, 260, 'rgba(255,214,10,.85)', 4); c.setLineDash([]); }
        var p = S.p, o = { t: S.t, side: S.side };
        if (S.st === 2) { o.pos = S.pos; p = 2 - .001; }
        if (S.st === 3) { o.bi = S.bi; p = 2.001; }
        draw(c, p, o);
        if (S.st === 4 && !S.going && S.p === 3) [-1, 1].forEach(function (s) { T(c, s < 0 ? '◀' : '▶', s * 122, 26, '#ffd60a', 46, 'center', 900); });
        if (S.st === 5 && !S.going) [-1, 1].forEach(function (s) { var y = s * mix(246, 30, cl(S.p - 4)); dot(c, 0, y, 28, '#ffd60a'); T(c, s < 0 ? '▼' : '▲', 0, y + 11, '#111', 30, 'center', 900); });
        if (S.st === 7 && !S.going && S.p === 6) [-1, 1].forEach(function (d) { [-1, 1].forEach(function (s) { T(c, s < 0 ? '▲' : '▼', d * 250, s * 72 + 14, '#ffd60a', 40, 'center', 900); }); });
        if (S.st === 8 && !S.going) [-1, 1].forEach(function (d) { [-1, 1].forEach(function (s) { var x = d * 250 + s * mix(122, 24, cl(S.p - 7)); dot(c, x, 0, 23, '#ffd60a'); T(c, s < 0 ? '▶' : '◀', x, 10, '#111', 26, 'center', 900); }); });
        c.restore();
        var nm = ['분열 전', '분열 전 (DNA 복제 뒤)', '첫 번째 분열', '첫 번째 분열', '첫 번째 분열', '첫 번째 분열', '세포 2개', '두 번째 분열', '두 번째 분열', '분열 끝'][S.st];
        T(c, nm, 30, 52, '#fff', 40, 'left', 900);
        T(c, '염색체 4개 모형', 1090, 50, '#cfe0ff', 28, 'right', 700, 420);
        if (S.st === 0 && !S.going) button(c, BTN, 'DNA 복제');
        if (S.st === 1 && !S.going) button(c, BTN, '분열 시작');
        if (S.st === 6 && !S.going) {
          if (S.warn) T(c, '첫 번째와 두 번째 분열 사이에는 DNA가 복제되지 않아요', 560, 640, '#ff9d8f', 32, 'center', 900, 1060);
          else T(c, '두 번째 분열 앞에서는 무엇을 누를까?', 560, 640, '#ffd60a', 32, 'center', 900, 1060);
          button(c, BDNA, 'DNA 한 번 더 복제'); button(c, BGO, '바로 두 번째 분열');
        }
        var tip = S.st === 2 ? (S.warn ? '크기와 모양이 같은 염색체끼리 짝을 지어요' : '크기와 모양이 같은 염색체를 끌어 붙여요') : S.st === 3 ? '짝지은 염색체를 노란 점선에 놓아요' : S.st === 4 && !S.going ? '가운데를 잡고 옆으로 끌어요' : S.st === 5 && !S.going ? '노란 동그라미를 가운데로 끌어 세포를 나눠요' : S.st === 7 && !S.going ? '세포 가운데를 잡고 위나 아래로 끌어요' : S.st === 8 && !S.going ? '노란 동그라미를 안으로 끌어 세포를 나눠요' : '';
        if (tip) T(c, tip, 560, 722, '#ffd60a', 32, 'center', 800, 1060);
        if (S.st === 9) T(c, '모세포 1개 → 염색체 수가 절반인 세포 4개', 560, 724, '#7cf29a', 32, 'center', 900, 1060);
      }
    };
  }

  window.RP5 = { draw: draw, cell: cell, sperm: sperm, egg: egg, flat: flat, flat1: flat1, cellV: cellV, mini: mini, createGen: createGen, createMeio: createMeio, PAIR: PAIR };
})();
