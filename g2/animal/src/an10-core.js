/* 동물과 에너지 10차시 「세포호흡과 기관계의 통합」 · 그림 도구와 실험 (전역 AN10)
   몸 그림은 2차시 AN2.body, 심장 4차시 AN4.outside, 적혈구 5차시 AN5.rbc, 가슴 7차시 AN7.chest, 사람·배설계 9차시 AN9.
   AN10.cell(c,x,y,r,o)  : 세포 하나와 그 속의 마이토콘드리아
   AN10.mol(c,k,x,y,s)   : 알갱이 모형 glu · o2 · co2 · h2o (같은 분자의 원자는 붙여 그림)
   AN10.map(c,o)         : 네 기관계 · 간 · 세포 · 몸 밖 그림 지도 (1120×760)
   AN10.createRun        : 활동 카드를 사람에게 끌어 놓고 체온·맥박수·호흡수 재기
   AN10.createCell       : 영양소·산소를 세포 속으로 끌어 넣기
   AN10.createMap        : 물질을 끌어 지나는 곳으로 나르기
   과학 약속
   - 세포호흡: 영양소(포도당) + 산소 → 이산화 탄소 + 물 + 에너지. 살아 있는 세포에서 늘 일어남. 모형의 알갱이 수는 1 + 6 → 6 + 6.
   - 숨쉬기(호흡)는 폐에서 기체를 바꾸는 일이고, 세포호흡과 다름.
   - 에너지의 일부는 열. 흡수되지 않은 찌꺼기(대변)는 혈액에 들어간 적이 없어 배설이 아님.
   - 암모니아는 간에서 요소로 바뀐 뒤 콩팥으로 감.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185;
  function A() { return window.AN1; }
  function T(c, s, x, y, col, px, al, wt, max) { A().T(c, s, x, y, col, px, al, wt, max); }
  function box(c, x, y, w, h, r, f, l, lw) { A().box(c, x, y, w, h, r, f, l, lw); }
  function el(c, x, y, rx, ry, rot, f, l, lw) { A().el(c, x, y, rx, ry, rot, f, l, lw); }
  function rg(c, x, y, r0, r1, st) { return A().rg(c, x, y, r0, r1, st); }
  function lg(c, a, b, d, e, st) { return A().lg(c, a, b, d, e, st); }
  function rnd(s) { return A().rnd(s); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function tag(c, s, x, y, px, col, line) { window.AN9.tag(c, s, x, y, px, col, line); }
  function canvasBase(c) { c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760); }

  /* ---------- 알갱이 모형 ---------- */
  function ball(c, x, y, r, hi, mid, line) { el(c, x, y, r, r, 0, rg(c, x - r * .35, y - r * .4, 1, r * 1.2, [[0, hi], [1, mid]]), line, Math.max(1, r * .13)); }
  function mol(c, k, x, y, s) {
    s = s || 1;
    if (k === 'glu') { c.beginPath(); for (var i = 0; i < 6; i++) { var a = i / 6 * TAU; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * 30 * s, y + Math.sin(a) * 30 * s); } c.closePath(); c.fillStyle = rg(c, x - 9 * s, y - 11 * s, 2, 40 * s, [[0, '#fff1a8'], [1, '#e3a81c']]); c.fill(); c.strokeStyle = '#7a5600'; c.lineWidth = 3 * s; c.stroke(); }
    else if (k === 'o2') { ball(c, x - 7 * s, y, 11 * s, '#ffb3ab', '#e0453c', '#7e1a14'); ball(c, x + 7 * s, y, 11 * s, '#ffb3ab', '#e0453c', '#7e1a14'); }
    else if (k === 'co2') { ball(c, x - 14 * s, y, 10 * s, '#ffb3ab', '#e0453c', '#7e1a14'); ball(c, x + 14 * s, y, 10 * s, '#ffb3ab', '#e0453c', '#7e1a14'); ball(c, x, y, 10 * s, '#c9cdd6', '#4a4f5c', '#20232b'); }
    else { ball(c, x - 10 * s, y + 7 * s, 7 * s, '#ffffff', '#c3d2e8', '#56688a'); ball(c, x + 10 * s, y + 7 * s, 7 * s, '#ffffff', '#c3d2e8', '#56688a'); ball(c, x, y, 11 * s, '#ffb3ab', '#e0453c', '#7e1a14'); }
  }

  /* ---------- 마이토콘드리아 · 세포 ---------- */
  function mito(c, x, y, s, rot, hi) {
    c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s, s);
    var out = function (w, h) { c.beginPath(); c.moveTo(-w, 0); c.bezierCurveTo(-w, -h * 1.05, -w * .35, -h, 0, -h * .88); c.bezierCurveTo(w * .45, -h * 1.12, w, -h * .9, w, 0); c.bezierCurveTo(w, h * 1.05, w * .4, h * 1.05, 0, h * .9); c.bezierCurveTo(-w * .4, h * 1.08, -w, h, -w, 0); c.closePath(); };
    out(120, 68); c.fillStyle = rg(c, -35, -25, 6, 160, [[0, '#f2a06a'], [1, '#b9532f']]); c.fill(); c.strokeStyle = hi ? '#ffd60a' : '#6e2c16'; c.lineWidth = hi ? 8 : 4; c.stroke();
    out(105, 53); c.fillStyle = '#f7c49a'; c.fill(); c.strokeStyle = '#8d3d20'; c.lineWidth = 3; c.stroke();
    /* 속막이 안으로 접힌 주름 */
    c.save(); out(105, 53); c.clip(); c.lineCap = 'round';
    [[-72, -1], [-44, 1], [-14, -1], [16, 1], [46, -1], [76, 1]].forEach(function (f) {
      var px = f[0], d = f[1];
      function fold() { c.beginPath(); c.moveTo(px - 6, d * 60); c.bezierCurveTo(px - 12, d * 20, px + 12, d * 6, px + 4, -d * 20); }
      fold(); c.strokeStyle = '#8d3d20'; c.lineWidth = 14; c.stroke(); fold(); c.strokeStyle = '#eb9466'; c.lineWidth = 8; c.stroke();
    });
    c.restore(); c.restore();
  }
  function cell(c, x, y, r, o) {
    o = o || {}; var t = o.t || 0;
    function outline() { c.beginPath(); for (var i = 0; i <= 72; i++) { var a = i / 72 * TAU, k = r * (1 + .035 * Math.sin(a * 3 + 1) + .02 * Math.sin(a * 5 + t * .6)); c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * k * 1.08, y + Math.sin(a) * k); } c.closePath(); }
    if (o.warm) { c.fillStyle = rg(c, x, y, r * .5, r * 1.5, [[0, 'rgba(255,150,60,' + (.45 * o.warm) + ')'], [1, 'rgba(255,150,60,0)']]); c.fillRect(x - r * 1.7, y - r * 1.6, r * 3.4, r * 3.2); }
    outline(); c.fillStyle = rg(c, x - r * .3, y - r * .35, r * .1, r * 1.4, [[0, '#ffe3d6'], [.6, '#f3bcab'], [1, '#d58a80']]); c.fill(); c.strokeStyle = '#8a4a44'; c.lineWidth = Math.max(3, r * .022); c.stroke();
    var q = rnd(12); c.save(); outline(); c.clip(); for (var i = 0; i < 80; i++) el(c, x + (q() - .5) * r * 2.1, y + (q() - .5) * r * 1.9, 2 + q() * 4, 2 + q() * 4, 0, 'rgba(140,60,60,.16)'); c.restore();
    /* 핵 */
    el(c, x + r * .56, y - r * .46, r * .24, r * .22, .3, rg(c, x + r * .5, y - r * .53, 2, r * .34, [[0, '#c79bd8'], [1, '#70408c']]), '#4a2560', 3);
    mito(c, x + r * .52, y + r * .55, r / 620, -.5); mito(c, x - r * .62, y - r * .5, r / 660, .6);
    mito(c, x - r * .04, y + r * .03, r / (o.big || 250), -.12, o.hi);
  }

  /* ---------- 간 ---------- */
  function liver(c, x, y, k) { c.save(); c.translate(x, y); c.scale(k, k); c.beginPath(); c.moveTo(-110, -20); c.bezierCurveTo(-104, -72, -30, -80, 30, -58); c.bezierCurveTo(70, -48, 108, -44, 112, -26); c.bezierCurveTo(90, -6, 40, -2, 10, 18); c.bezierCurveTo(-30, 46, -70, 70, -94, 58); c.bezierCurveTo(-112, 46, -116, 14, -110, -20); c.closePath(); c.fillStyle = rg(c, -50, -30, 6, 160, [[0, '#c46a50'], [1, '#7a2c22']]); c.fill(); c.strokeStyle = '#4e1a12'; c.lineWidth = 3; c.stroke(); c.strokeStyle = 'rgba(255,210,190,.4)'; c.beginPath(); c.moveTo(14, -62); c.quadraticCurveTo(0, -30, 12, 16); c.stroke(); c.restore(); }

  /* ---------- 그림 지도 ---------- */
  var ST = {
    out: { x: 425, y: 92, w: 270, h: 84, n: '몸 밖' },
    dig: { x: 30, y: 92, w: 290, h: 250, n: '소화계' },
    res: { x: 800, y: 92, w: 290, h: 250, n: '호흡계' },
    cir: { x: 420, y: 222, w: 280, h: 230, n: '순환계 (혈액)' },
    liv: { x: 30, y: 400, w: 290, h: 220, n: '간' },
    exc: { x: 800, y: 400, w: 290, h: 250, n: '배설계' },
    cel: { x: 420, y: 492, w: 280, h: 166, n: '온몸의 세포' }
  };
  var PIC = null;
  function pics() {
    if (PIC) return PIC; PIC = {};
    function mk(k, f) { var s = ST[k], cv = document.createElement('canvas'); cv.width = s.w * 2; cv.height = s.h * 2; var g = cv.getContext('2d'); g.scale(2, 2); f(g, s.w, s.h); PIC[k] = cv; }
    /* 몸 그림의 필요한 부분만 잘라 넣음: (cx, cy) 가 칸 가운데 */
    function crop(g, w, h, cx, cy, k, f) { g.save(); g.translate(w / 2 - cx * k, h / 2 + 18 - cy * k); g.scale(k, k); f(g); g.restore(); }
    mk('dig', function (g, w, h) { crop(g, w, h, 310, 610, .39, function (q) { window.AN2.body(q, 0, 0, 1); }); });
    mk('res', function (g, w, h) { crop(g, w, h, 310, 410, .4, function (q) { window.AN7.chest(q, {}); }); });
    mk('cir', function (g, w, h) { crop(g, w, h, 350, 400, .24, function (q) { window.AN4.outside(q, 0); }); });
    mk('liv', function (g, w, h) { liver(g, w / 2, h / 2 + 18, .95); });
    mk('exc', function (g, w, h) { crop(g, w, h, 320, 750, .54, function (q) { window.AN9.system(q, {}); }); });
    mk('cel', function (g, w, h) { cell(g, w / 2, h / 2 + 18, 58, { big: 130 }); });
    return PIC;
  }
  function station(c, k, hi) {
    var s = ST[k], P = pics();
    box(c, s.x, s.y, s.w, s.h, 18, '#14283c', hi ? '#ffd60a' : 'rgba(255,255,255,.28)', hi ? 6 : 2);
    if (P[k]) { c.save(); c.beginPath(); c.roundRect(s.x + 4, s.y + 4, s.w - 8, s.h - 8, 14); c.clip(); c.drawImage(P[k], s.x, s.y, s.w, s.h); c.restore(); }
    if (k === 'out') T(c, s.n, s.x + s.w / 2, s.y + 54, hi ? '#ffd60a' : '#cfe0ff', 34, 'center', 900);
    else tag(c, s.n, s.x + s.w / 2, s.y + 28, 30, hi ? '#ffd60a' : '#fff', hi ? '#ffd60a' : null);
  }
  function mid(k) { var s = ST[k]; return [s.x + s.w / 2, s.y + s.h / 2]; }
  /* 두 칸을 잇는 선의 양 끝(칸 둘레) */
  function ends(a, b) {
    var p = mid(a), q = mid(b), dx = q[0] - p[0], dy = q[1] - p[1];
    function cut(s) { var t = Math.min((s.w / 2 + 4) / (Math.abs(dx) || 1e-6), (s.h / 2 + 4) / (Math.abs(dy) || 1e-6)); return t; }
    var t1 = cut(ST[a]), t2 = cut(ST[b]);
    return [p[0] + dx * t1, p[1] + dy * t1, q[0] - dx * t2, q[1] - dy * t2];
  }
  function link(c, a, b, col, off, t, on) {
    var e = ends(a, b), dx = e[2] - e[0], dy = e[3] - e[1], L = Math.hypot(dx, dy) || 1, ox = -dy / L * off, oy = dx / L * off;
    window.AN9.arr(c, e[0] + ox, e[1] + oy, e[2] + ox, e[3] + oy, col, 9);
    if (on) { var u = (t * .6) % 1; el(c, e[0] + ox + dx * u, e[1] + oy + dy * u, 9, 9, 0, '#fff', col, 4); }
  }
  /* o = {hi:[키…], links:[[a,b,색,옆으로]], t} */
  function map(c, o) {
    o = o || {}; var hi = o.hi || [];
    for (var k in ST) station(c, k, hi.indexOf(k) >= 0);
    (o.links || []).forEach(function (l) { link(c, l[0], l[1], l[2], l[3] || 0, o.t || 0, true); });
  }

  /* ---------- 실험 1: 활동 바꾸고 재기 ---------- */
  var ACT = [
    { k: 'rest', n: '편히 앉아 쉬기', temp: 36.5, hr: 72, br: 16 },
    { k: 'walk', n: '1분 제자리 걷기', temp: 36.6, hr: 94, br: 21 },
    { k: 'run', n: '1분 제자리 달리기', temp: 36.8, hr: 128, br: 30 }
  ];
  function meters(c, x, y, v, t) {
    var rows = [['체온', v ? v.temp.toFixed(1) + ' ℃' : '—', '#ffb36b'], ['1분 맥박수', v ? v.hr + '번' : '—', '#ff8f95'], ['1분 호흡수', v ? v.br + '번' : '—', '#9fd3ff']];
    rows.forEach(function (r, i) {
      var yy = y + i * 134;
      box(c, x, yy, 350, 118, 16, '#14283c', r[2], 3);
      T(c, r[0], x + 20, yy + 40, r[2], 30, 'left', 900);
      T(c, r[1], x + 330, yy + 96, '#fff', 52, 'right', 900);
      if (v && i) { var rate = (i === 1 ? v.hr : v.br) / 60, p = Math.pow(Math.max(0, Math.sin(t * Math.PI * rate)), 4); el(c, x + 54, yy + 82, 14 + 12 * p, 14 + 12 * p, 0, r[2]); }
    });
  }
  function createRun() {
    var S, out = [], done = {};
    function reset() { S = { drag: -1, x: 0, y: 0, act: -1, u: 0, res: null, t: 0 }; }
    reset();
    function card(i) { return { x: 24 + i * 364, y: 636, w: 348, h: 100 }; }
    return {
      reset: function () { reset(); },
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) { if (S.act >= 0 && !S.res) return false; for (var i = 0; i < 3; i++) { var b = card(i); if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { S.drag = i; S.x = x; S.y = y; return true; } } return false; },
      move: function (x, y) { if (S.drag < 0) return; S.x = clamp(x, 60, 1060); S.y = clamp(y, 40, 720); },
      up: function () { if (S.drag < 0) return; var i = S.drag; S.drag = -1; if (S.x > 120 && S.x < 640 && S.y > 40 && S.y < 610) { S.act = i; S.u = 0; S.res = null; } },
      step: function (dt) { S.t += dt; if (S.act >= 0 && !S.res) { S.u += dt / 3.2; if (S.u >= 1) { var a = ACT[S.act]; S.res = a; done[a.k] = 1; out.push('<b style="color:#ffd60a">' + a.n + '</b> 체온 ' + a.temp.toFixed(1) + ' ℃ · 맥박 ' + a.hr + '번 · 호흡 ' + a.br + '번'); } } },
      draw: function (c) {
        canvasBase(c);
        var over = S.drag >= 0 && S.x > 120 && S.x < 640 && S.y > 40 && S.y < 610;
        box(c, 120, 20, 520, 590, 22, '#10202f', over ? '#ffd60a' : 'rgba(255,255,255,.2)', over ? 6 : 2);
        c.save(); c.beginPath(); c.roundRect(124, 24, 512, 582, 18); c.clip();
        var r = S.res, br = r ? r.br / 60 : 0, k = .72, ox = 160, oy = 34, sw = r ? 1 + .012 * Math.sin(S.t * TAU * br) : 1;
        c.translate(ox + 310 * k, oy); c.scale(k * sw, k); c.translate(-310, 0); window.AN9.person(c);
        if (r) { var p = Math.pow(Math.max(0, Math.sin(S.t * Math.PI * r.hr / 60)), 4); c.save(); c.translate(336, 476); c.scale(.2 * (1 + .12 * p), .2 * (1 + .12 * p)); c.translate(-350, -460); window.AN4.outside(c, 0); c.restore();
          var u = (S.t * br) % 1; if (u > .5) { var q = (u - .5) * 2; for (var i = 0; i < 4; i++) el(c, 205 - q * 90 - i * 12, 186 + (i - 1.5) * 13 * q, 8 + q * 9, 7 + q * 8, 0, 'rgba(200,232,255,' + (.6 * (1 - q)) + ')'); } }
        c.restore();
        if (S.act >= 0 && !r) { box(c, 160, 264, 440, 150, 18, 'rgba(8,12,20,.94)', '#ffd60a', 3); T(c, ACT[S.act].n, 380, 318, '#ffd60a', 36, 'center', 900, 410); box(c, 190, 350, 380, 24, 12, '#2a3b52'); box(c, 190, 350, 380 * Math.min(1, S.u), 24, 12, '#7cf29a'); T(c, '빨리 감기', 380, 404, '#cfe0ff', 28); }
        else if (!r) tag(c, '활동 카드를 여기로', 380, 566, 34, '#ffd60a', '#ffd60a');
        else tag(c, r.n + ' 뒤', 380, 566, 32, '#fff');
        meters(c, 746, 100, r, S.t);
        T(c, r ? '방금 잰 값' : '재기 전', 920, 68, '#cfe0ff', 30, 'center', 800);
        T(c, '예시값이에요', 920, 540, 'rgba(255,255,255,.6)', 28); T(c, '사람마다 달라요', 920, 576, 'rgba(255,255,255,.6)', 28);
        for (var j = 0; j < 3; j++) { var b = card(j); box(c, b.x, b.y, b.w, b.h, 16, '#22344c', done[ACT[j].k] ? '#7cf29a' : 'rgba(255,255,255,.45)', 3); T(c, ACT[j].n + (done[ACT[j].k] ? ' ✓' : ''), b.x + b.w / 2, b.y + 62, '#fff', 32, 'center', 900, b.w - 16); }
        if (S.drag >= 0) { box(c, S.x - 170, S.y - 42, 340, 84, 16, 'rgba(43,64,96,.96)', '#ffd60a', 4); T(c, ACT[S.drag].n, S.x, S.y + 12, '#fff', 32, 'center', 900, 320); }
      }
    };
  }

  /* ---------- 실험 2: 세포 속으로 넣기 ---------- */
  var CX = 720, CY = 380, MX = 708, MY = 390;
  function createCell() {
    var S, out = [], done = {};
    function reset() { S = { g: 0, o: 0, drag: null, x: 0, y: 0, rx: -1, t: 0, warm: 0 }; }
    reset();
    var SRC = { glu: { x: 34, y: 120, w: 270, h: 150, n: '영양소 (포도당)' }, o2: { x: 34, y: 300, w: 270, h: 150, n: '산소' } };
    function btn() { return { x: 34, y: 640, w: 270, h: 84 }; }
    function six(c, k, x, y, s, gap) { for (var i = 0; i < 6; i++) mol(c, k, x + (i % 3 - 1) * gap, y + (Math.floor(i / 3) - .5) * gap * .8, s); }
    function log(key, s) { done[key] = 1; out.push(s); }
    return {
      reset: function () { reset(); },
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var b = btn(); if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { S.g = 0; S.o = 0; S.rx = -1; S.warm = 0; return false; }
        if (S.rx >= 0 && S.rx < 1) return false;
        for (var k in SRC) { var s = SRC[k]; if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) { S.drag = k; S.x = x; S.y = y; return true; } }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; S.x = clamp(x, 40, 1080); S.y = clamp(y, 40, 720); },
      up: function () {
        if (!S.drag) return; var k = S.drag; S.drag = null;
        if (Math.hypot((S.x - CX) / 1.08, S.y - CY) > 310) return;
        if (S.rx >= 1) { S.g = 0; S.o = 0; S.rx = -1; }
        if (k === 'glu') { if (S.g) return; S.g = 1; } else { if (S.o) return; S.o = 1; }
        if (S.g && S.o) S.rx = 0;
        else log(k, k === 'glu' ? '<b style="color:#ffd60a">영양소만</b> 넣었더니 그대로 남아 있어요.' : '<b style="color:#ff8f95">산소만</b> 넣었더니 그대로 남아 있어요.');
      },
      step: function (dt) {
        S.t += dt;
        if (S.rx >= 0 && S.rx < 1) { S.rx = Math.min(1, S.rx + dt / 3.4); if (S.rx >= 1) log('both', '<b style="color:#7cf29a">영양소 + 산소</b> → 이산화 탄소 + 물, 그리고 <b>에너지</b>! 세포 둘레가 따뜻해졌어요.'); }
        S.warm = S.rx > .35 ? Math.min(1, S.warm + dt * .8) : Math.max(0, S.warm - dt);
      },
      draw: function (c) {
        canvasBase(c);
        cell(c, CX, CY, 292, { t: S.t, warm: S.warm, big: 200, hi: !!S.drag });
        for (var k in SRC) { var s = SRC[k]; box(c, s.x, s.y, s.w, s.h, 18, '#22344c', 'rgba(255,255,255,.45)', 3); T(c, s.n, s.x + s.w / 2, s.y + 40, '#fff', 30, 'center', 900, s.w - 14); if (k === 'glu') mol(c, 'glu', s.x + s.w / 2, s.y + 96, 1.2); else six(c, 'o2', s.x + s.w / 2, s.y + 100, 1, 62); }
        var u = S.rx;
        if (u < .45) {
          var j = u < 0 ? 0 : u / .45;
          if (S.g) mol(c, 'glu', MX - 60 * (1 - j), MY + 2, 1.35);
          if (S.o) for (var i = 0; i < 6; i++) { var a = i / 6 * TAU + .3, R = 82 * (1 - j) + 6; mol(c, 'o2', MX + Math.cos(a) * R * 1.3, MY + Math.sin(a) * R * .8, 1); }
        } else {
          var v = Math.min(1, (u - .45) / .55);
          c.fillStyle = rg(c, MX, MY, 10, 190, [[0, 'rgba(255,240,120,' + (.95 - .6 * v) + ')'], [1, 'rgba(255,240,120,0)']]); c.fillRect(MX - 200, MY - 200, 400, 400);
          for (var m = 0; m < 6; m++) {
            var p = [[560, 235], [650, 205], [760, 200], [590, 590], [700, 610], [810, 575]][m], q = [[850, 235], [915, 320], [930, 420], [870, 510], [500, 330], [490, 450]][m];
            mol(c, 'co2', MX + (p[0] - MX) * v, MY + (p[1] - MY) * v, 1.05); mol(c, 'h2o', MX + (q[0] - MX) * v, MY + (q[1] - MY) * v, 1.05);
          }
          if (v > .5) { tag(c, '에너지 ✦', MX, MY, 40, '#ffe566', '#ffd60a'); tag(c, '이산화 탄소 6', 650, 140, 30, '#fff'); tag(c, '물 6', 956, 510, 30, '#9fd3ff'); }
        }
        var msg = S.rx >= 1 ? '무엇이 없어지고 무엇이 생겼나요?' : S.rx >= 0 ? '세포 속에서 반응이 일어나요' : S.g ? '영양소만 있어요. 달라지는 게 있나요?' : S.o ? '산소만 있어요. 달라지는 게 있나요?' : '왼쪽 알갱이를 세포 속으로 끌어요';
        box(c, 320, 14, 780, 66, 14, 'rgba(8,12,20,.94)', '#ffd60a', 2); T(c, msg, 710, 57, '#fff', 30, 'center', 800, 750);
        var b = btn(); box(c, b.x, b.y, b.w, b.h, 16, '#2c2c2e', '#9fb6d6', 3); T(c, '세포 속 비우기', b.x + b.w / 2, b.y + 54, '#fff', 30, 'center', 900, b.w - 16);
        T(c, '알갱이의 크기와 수는 견주기 위한 모형', 720, 738, 'rgba(255,255,255,.6)', 26);
        if (S.drag) { el(c, S.x, S.y, S.drag === 'glu' ? 48 : 88, S.drag === 'glu' ? 48 : 70, 0, 'rgba(8,12,20,.8)', '#ffd60a', 4); if (S.drag === 'glu') mol(c, 'glu', S.x, S.y, 1.2); else six(c, 'o2', S.x, S.y, .95, 52); }
      }
    };
  }

  /* ---------- 실험 3: 몸속 배달 ---------- */
  var ITEM = [
    { k: 'nut', n: '영양소', col: '#ffd23f', path: ['dig', 'cir', 'cel'], log: '소화계에서 흡수 → 순환계 → 세포', why: ['흡수한 영양소는 무엇을 타고 갈까요?', '혈액은 영양소를 어디에 전해 줄까요?'] },
    { k: 'o2', n: '산소', col: '#ff8f95', path: ['res', 'cir', 'cel'], log: '호흡계에서 흡수 → 순환계 → 세포', why: ['폐로 들어온 산소는 무엇을 타고 갈까요?', '산소를 써서 에너지를 얻는 곳은?'] },
    { k: 'co2', n: '이산화 탄소', col: '#c9cdd6', path: ['cel', 'cir', 'res'], log: '세포 → 순환계 → 호흡계(날숨)', why: ['세포에서 나온 것은 먼저 무엇이 실어 가나요?', '이산화 탄소를 몸 밖으로 내보내는 곳은?'] },
    { k: 'water', n: '물(남는 것)', col: '#7cc8ff', path: ['cel', 'cir', 'exc'], log: '세포 → 순환계 → 배설계(오줌). 일부는 날숨으로도 나가요', why: ['세포에서 나온 것은 먼저 무엇이 실어 가나요?', '남는 물은 주로 어디서 오줌이 될까요?'] },
    { k: 'nh3', n: '암모니아', col: '#ff9a4d', path: ['cel', 'cir', 'liv', 'cir', 'exc'], log: '세포 → 순환계 → 간(요소로) → 순환계 → 배설계', why: ['세포에서 나온 것은 먼저 무엇이 실어 가나요?', '독성이 강해요. 덜 독한 물질로 바꾸는 곳은?', '바뀐 요소는 다시 무엇을 탈까요?', '요소를 걸러 내보내는 곳은?'] },
    { k: 'rest', n: '남은 찌꺼기', col: '#c8a27a', path: ['dig', 'out'], log: '소화계 → 몸 밖(대변). 혈액에 들어간 적이 없어요', why: ['흡수되지 않았어요. 혈액으로 들어갈 수 있을까요?'] }
  ];
  function token(c, k, x, y) {
    el(c, x, y, 36, 36, 0, 'rgba(8,12,20,.9)', '#fff', 4);
    if (k === 'nut') mol(c, 'glu', x, y, .75); else if (k === 'o2') mol(c, 'o2', x, y, 1.2); else if (k === 'co2') mol(c, 'co2', x, y, 1); else if (k === 'water') mol(c, 'h2o', x, y - 3, 1.3);
    else if (k === 'nh3') window.AN9.bit(c, 'waste', x, y, 1.2); else if (k === 'urea') window.AN9.bit(c, 'urea', x, y + 3, 1.2);
    else { el(c, x - 6, y + 4, 15, 12, .3, '#a57b50', '#5a3c1e', 2); el(c, x + 9, y - 3, 13, 11, -.4, '#b98e62', '#5a3c1e', 2); el(c, x, y - 9, 9, 7, 0, '#8d6840', '#5a3c1e', 2); }
  }
  function createMap() {
    var S, out = [], done = {};
    function reset() { S = { sel: -1, at: 0, drag: false, x: 0, y: 0, t: 0, msg: '아래에서 물질을 골라요' }; done = {}; }
    reset();
    function chip(i) { return { x: 14 + i * 184, y: 668, w: 172, h: 84 }; }
    function here() { return ITEM[S.sel].path[S.at]; }
    function home() { var p = mid(here()); S.x = p[0]; S.y = p[1] + (here() === 'out' ? 0 : 20); }
    function carrying() { var it = ITEM[S.sel]; return it.k === 'nh3' && S.at >= 2 ? 'urea' : it.k; }
    return {
      reset: function () { out.length = 0; reset(); },
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.sel >= 0 && Math.hypot(x - S.x, y - S.y) < 62) { S.drag = true; return true; }
        for (var i = 0; i < ITEM.length; i++) { var b = chip(i); if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { S.sel = i; S.at = 0; home(); S.msg = ITEM[i].n + ': 다음에 갈 곳으로 끌어요'; return true; } }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; S.x = clamp(x, 30, 1090); S.y = clamp(y, 100, 730); },
      up: function () {
        if (!S.drag) return; S.drag = false;
        var it = ITEM[S.sel], hit = null; for (var k in ST) { var s = ST[k]; if (S.x >= s.x && S.x <= s.x + s.w && S.y >= s.y && S.y <= s.y + s.h) hit = k; }
        if (!hit || hit === here()) { home(); return; }
        if (hit !== it.path[S.at + 1]) { S.msg = it.why[S.at]; home(); return; }
        S.at++; home();
        if (S.at === it.path.length - 1) { done[S.sel] = 1; out.push('<b style="color:' + it.col + '">' + it.n + '</b> ' + it.log); S.msg = '도착! 다른 물질도 날라 봐요'; }
        else S.msg = it.k === 'nh3' && S.at === 2 ? '간에서 요소로 바뀌었어요. 다음은?' : '좋아요. 그다음은?';
      },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        canvasBase(c);
        map(c, {});
        if (S.sel >= 0) { var it = ITEM[S.sel], cols = it.col; for (var i = 0; i < S.at; i++) link(c, it.path[i], it.path[i + 1], cols, it.k === 'nh3' ? 16 : 0, S.t, i === S.at - 1); token(c, carrying(), S.x, S.y); }
        box(c, 14, 10, 1092, 66, 14, 'rgba(8,12,20,.94)', '#ffd60a', 2); T(c, S.msg, 560, 54, '#fff', 32, 'center', 800, 1060);
        ITEM.forEach(function (t, i) { var b = chip(i); box(c, b.x, b.y, b.w, b.h, 14, S.sel === i ? '#2b4060' : '#22344c', S.sel === i ? '#ffd60a' : done[i] ? '#7cf29a' : 'rgba(255,255,255,.35)', S.sel === i ? 5 : 3); T(c, t.n, b.x + b.w / 2, b.y + 38, t.col, 28, 'center', 900, b.w - 10); T(c, done[i] ? '도착 ✓' : '나르기', b.x + b.w / 2, b.y + 70, '#fff', 26, 'center', 700); });
      }
    };
  }

  window.AN10 = { mol: mol, mito: mito, cell: cell, liver: liver, map: map, link: link, station: station, token: token, ST: ST, ITEM: ITEM, createRun: createRun, createCell: createCell, createMap: createMap };
})();
