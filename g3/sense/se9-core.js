/* 자극과 반응 9차시 「호르몬」 · 그림과 실험 (전역 SE9, 글씨·뇌는 SE1, 몸 윤곽은 SE7 을 빌림)
   SE9.pituitary / thyroid / pancreas / liver : 몸에 얹어 그리는 기관
   SE9.loop        : 혈관 고리와 혈액 속 호르몬
   SE9.createBlood : 분비된 호르몬을 혈관 여러 곳에서 확인하고, 어느 세포가 반응하는지 보기
   SE9.createEffect: 내분비샘을 눌러 호르몬을 분비시키고 몸에서 일어나는 일 보기
   SE9.createSignal: 신경으로 보낸 신호와 호르몬으로 보낸 신호 비교
   과학 약속
   - 호르몬은 혈액을 따라 온몸으로 퍼지며, 충분히 섞이면 어느 혈관에서나 같은 농도이다.
     호르몬이 작용할 세포로만 날아가는 그림은 그리지 않는다. 다른 세포에도 닿지만 표적세포만 반응한다.
   - 세포의 홈 모양(● ▲)은 「결합할 수 있는 호르몬이 정해져 있다」는 것을 나타낸 모형이다.
   - 신경은 연결된 곳으로만 빠르게 전달하고 효과가 곧 사라진다. 호르몬은 느리고 넓게, 비교적 오래 작용한다.
   - 알갱이 수·크기·빠르기·시간은 크게 바꾼 모형이다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, E = window.SE1, T = E.T, bx = E.box, dot = E.dot, lg = E.lg, rg = E.rg;
  var SIG = '#ffd60a', H1 = '#ffd60a', H2 = '#7ee7ff';
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function blob(c, d, fill, line, lw) {
    c.beginPath(); d.forEach(function (s) { if (s.length === 2) c.moveTo(s[0], s[1]); else c.bezierCurveTo(s[0], s[1], s[2], s[3], s[4], s[5]); });
    c.closePath(); c.fillStyle = fill; c.fill(); if (line) { c.strokeStyle = line; c.lineWidth = lw || 2.5; c.lineJoin = 'round'; c.stroke(); }
  }

  /* ---------- 기관 (가운데 (x,y), s = 크기) ---------- */
  function pituitary(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.strokeStyle = '#8c4a2a'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -13); c.lineTo(0, -5); c.stroke();
    blob(c, [[-9, 0], [-9, -8, -1, -9, 0, -4], [2, -10, 10, -8, 9, 0], [8, 9, -7, 9, -9, 0]], rg(c, -3, -3, 1, 14, [[0, '#ffd3a0'], [1, '#d9773c']]), '#7a3d17', 1.6);
    c.restore();
  }
  function thyroid(c, x, y, s) { /* 숨관 앞의 나비 모양 */
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#cfd8e6'; c.beginPath(); c.roundRect(-6, -20, 12, 42, 5); c.fill();
    c.strokeStyle = '#8c9bb3'; c.lineWidth = 1.5; [-14, -6, 2, 10].forEach(function (yy) { c.beginPath(); c.moveTo(-6, yy); c.lineTo(6, yy); c.stroke(); });
    blob(c, [[0, 2], [-6, -2, -8, -14, -15, -16], [-24, -16, -25, 8, -18, 15], [-12, 20, -7, 9, 0, 9], [7, 9, 12, 20, 18, 15], [25, 8, 24, -16, 15, -16], [8, -14, 6, -2, 0, 2]],
      lg(c, 0, -16, 0, 18, [[0, '#e98a6a'], [1, '#b9482f']]), '#6e2416', 1.8);
    c.restore();
  }
  function pancreas(c, x, y, s) { /* 마주 본 모습: 머리(넓은 쪽)가 화면 왼쪽 */
    c.save(); c.translate(x, y); c.scale(s, s);
    blob(c, [[-42, 2], [-44, -16, -24, -18, -14, -8], [0, -12, 20, -20, 40, -16], [52, -14, 52, -2, 40, -1], [20, 2, 6, 10, -10, 9], [-18, 24, -42, 20, -42, 2]],
      lg(c, 0, -18, 0, 22, [[0, '#ffdf8e'], [1, '#d99c34']]), '#7d5612', 1.8);
    c.fillStyle = 'rgba(125,86,18,.55)'; [[-30, 0], [-26, 10], [-16, 1], [-4, -2], [8, -4], [20, -9], [32, -10], [-32, -9]].forEach(function (p) { c.beginPath(); c.ellipse(p[0], p[1], 3.4, 2.4, .4, 0, TAU); c.fill(); });
    c.restore();
  }
  function liver(c, x, y, s) { /* 마주 본 모습: 큰 쪽이 화면 왼쪽 */
    c.save(); c.translate(x, y); c.scale(s, s);
    blob(c, [[-62, -8], [-60, -36, -20, -36, 6, -26], [30, -24, 60, -20, 62, -10], [44, -4, 24, 4, 6, 16], [-14, 30, -52, 36, -60, 18], [-64, 10, -64, 0, -62, -8]],
      lg(c, -40, -30, 20, 30, [[0, '#b4584a'], [1, '#7c2f2a']]), '#4e1713', 2);
    c.strokeStyle = 'rgba(255,210,200,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(6, -24); c.quadraticCurveTo(0, -6, 6, 14); c.stroke();
    c.restore();
  }
  /* 알갱이 */
  function horm(c, x, y, shape, r) {
    c.lineWidth = 2; c.strokeStyle = '#3c2c00';
    if (shape === 'b') { c.strokeStyle = '#06323d'; c.fillStyle = H2; c.beginPath(); c.moveTo(x, y - r * 1.2); c.lineTo(x + r * 1.1, y + r * .8); c.lineTo(x - r * 1.1, y + r * .8); c.closePath(); c.fill(); c.stroke(); return; }
    c.fillStyle = H1; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke();
  }
  function hexa(c, x, y, r, col) { c.beginPath(); for (var i = 0; i < 6; i++) { var a = i * TAU / 6; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); c.fillStyle = col || '#fff'; c.fill(); c.strokeStyle = '#7a5a10'; c.lineWidth = 1.5; c.stroke(); }
  /* 세포: (x,y) 가운데. shape = 홈 모양, on = 반응 (0~1), bound = 결합한 알갱이 */
  function cell(c, x, y, k, shape, on, bound) {
    c.save(); c.translate(x, y); c.scale(k, k);
    if (on > 0) { c.fillStyle = rg(c, 0, 8, 30, 120, [[0, 'rgba(255,230,90,' + .75 * on + ')'], [1, 'rgba(255,230,90,0)']]); c.fillRect(-120, -112, 240, 240); }
    var top = -52;
    c.beginPath(); c.moveTo(-70, -30); c.bezierCurveTo(-64, -54, -34, -54, -16, top);
    if (shape === 'b') { c.lineTo(0, -22); c.lineTo(16, top); }
    else { c.bezierCurveTo(-16, -24, 16, -24, 16, top); }
    c.bezierCurveTo(34, -54, 66, -54, 72, -28); c.bezierCurveTo(86, 0, 82, 40, 50, 54); c.bezierCurveTo(20, 66, -36, 64, -60, 46); c.bezierCurveTo(-84, 26, -82, -6, -70, -30); c.closePath();
    c.fillStyle = on > .5 ? lg(c, 0, -50, 0, 60, [[0, '#ffe59a'], [1, '#e7a93d']]) : lg(c, 0, -50, 0, 60, [[0, '#9fb6dc'], [1, '#556d99']]);
    c.fill(); c.strokeStyle = on > .5 ? '#fff3b0' : '#d5e2fa'; c.lineWidth = 3; c.stroke();
    c.beginPath(); c.ellipse(4, 18, 24, 19, 0, 0, TAU); c.fillStyle = 'rgba(40,30,70,.6)'; c.fill();
    if (bound) horm(c, 0, shape === 'b' ? -38 : -35, shape, 14);
    c.restore();
  }

  /* ---------- 혈관 고리 (둥근 네모) ---------- */
  var LP = { x0: 130, x1: 990, y0: 160, y1: 440, r: 90, w: 76 };
  var SW = LP.x1 - LP.x0 - 2 * LP.r, SH = LP.y1 - LP.y0 - 2 * LP.r, ARC = LP.r * TAU / 4, LEN = 2 * SW + 2 * SH + 4 * ARC;
  function at(d) { /* 위쪽 곧은 부분의 왼쪽 끝에서 시계 방향 */
    d = ((d % LEN) + LEN) % LEN; var R = LP.r, a;
    var S = [[SW, function (u) { return [LP.x0 + R + u, LP.y0, 0, 1]; }], [ARC, function (u) { a = -TAU / 4 + u / R; return [LP.x1 - R + Math.cos(a) * R, LP.y0 + R + Math.sin(a) * R, -Math.cos(a), -Math.sin(a)]; }],
      [SH, function (u) { return [LP.x1, LP.y0 + R + u, -1, 0]; }], [ARC, function (u) { a = u / R; return [LP.x1 - R + Math.cos(a) * R, LP.y1 - R + Math.sin(a) * R, -Math.cos(a), -Math.sin(a)]; }],
      [SW, function (u) { return [LP.x1 - R - u, LP.y1, 0, -1]; }], [ARC, function (u) { a = TAU / 4 + u / R; return [LP.x0 + R + Math.cos(a) * R, LP.y1 - R + Math.sin(a) * R, -Math.cos(a), -Math.sin(a)]; }],
      [SH, function (u) { return [LP.x0, LP.y1 - R - u, 1, 0]; }], [ARC, function (u) { a = TAU / 2 + u / R; return [LP.x0 + R + Math.cos(a) * R, LP.y0 + R + Math.sin(a) * R, -Math.cos(a), -Math.sin(a)]; }]];
    for (var i = 0; i < S.length; i++) { if (d <= S[i][0]) return S[i][1](d); d -= S[i][0]; }
    return S[0][1](0);
  }
  function vessel(c, t) {
    c.save(); c.lineJoin = 'round';
    function ring(w, col) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.roundRect(LP.x0, LP.y0, LP.x1 - LP.x0, LP.y1 - LP.y0, LP.r); c.stroke(); }
    ring(LP.w + 12, '#c4544c'); ring(LP.w, '#6d1f25'); ring(LP.w - 30, '#7a252b');
    /* 적혈구: 흐르는 방향을 보여 줌 */
    for (var i = 0; i < 46; i++) {
      var p = at(i * LEN / 46 + (t || 0) * 90), o = ((i * 37) % 9 - 4) * 5.5, x = p[0] + p[2] * o, y = p[1] + p[3] * o;
      c.save(); c.translate(x, y); c.rotate(Math.atan2(p[3], p[2])); c.beginPath(); c.ellipse(0, 0, 8, 13, 0, 0, TAU); c.fillStyle = 'rgba(226,86,80,.62)'; c.fill(); c.beginPath(); c.ellipse(0, 0, 3, 6, 0, 0, TAU); c.fillStyle = 'rgba(120,30,34,.5)'; c.fill(); c.restore();
    }
    c.restore();
  }
  /* 분비하는 곳(내분비샘 모형): 분비관 없이 혈관에 붙어 있음 */
  function gland(c, x, y, active, t) {
    blob(c, [[x - 66, y - 6], [x - 72, y - 52, x - 30, y - 66, x, y - 48], [x + 30, y - 68, x + 74, y - 46, x + 64, y - 4], [x + 56, y + 32, x + 20, y + 30, x, y + 30], [x - 20, y + 30, x - 60, y + 32, x - 66, y - 6]],
      rg(c, x - 15, y - 25, 8, 90, [[0, '#ffc7a6'], [1, '#cf6a4c']]), '#71301f', 3);
    [[-34, -20], [0, -30], [32, -18], [-12, 4], [20, 6]].forEach(function (p, i) { c.beginPath(); c.arc(x + p[0], y + p[1], 13, 0, TAU); c.fillStyle = 'rgba(255,240,225,.55)'; c.fill(); dot(c, x + p[0], y + p[1], 3.4, '#8a3d28'); if (active) horm(c, x + p[0] + Math.sin(t * 5 + i) * 4, y + p[1] + 8, active, 6); });
  }

  /* ================= 실험 1: 온몸으로 퍼지는 호르몬 ================= */
  var SPOT = [{ k: 'L', n: '왼쪽 혈관', d: 2 * SW + 3 * ARC + SH * 1.5 }, { k: 'R', n: '오른쪽 혈관', d: SW + ARC + SH / 2 }, { k: 'B', n: '아래쪽 혈관', d: SW + 2 * ARC + SH + SW / 2 }];
  SPOT[0].p = [LP.x0, (LP.y0 + LP.y1) / 2]; SPOT[1].p = [LP.x1, (LP.y0 + LP.y1) / 2]; SPOT[2].p = [(LP.x0 + LP.x1) / 2, LP.y1];
  var CELLS = [{ n: '세포 (가)', s: 'a', x: 250 }, { n: '세포 (나)', s: 'b', x: 560 }, { n: '세포 (다)', s: 'a', x: 870 }];
  var CY = 560, NH = 48, HOME = [560, 300], GX = 330;
  var BTN = { a: { x: 20, y: 676, w: 300, h: 70 }, b: { x: 340, y: 676, w: 300, h: 70 } };
  var GD = GX - (LP.x0 + LP.r);
  function createBlood() {
    var S, out = [], seen = {};
    function reset() { S = { t: 0, rel: { a: -1, b: -1 }, m: HOME.slice(), drag: false, read: '', col: '#fff', msg: '' }; }
    reset();
    function count(sh) { var t0 = S.rel[sh]; if (t0 < 0) return 0; return Math.min(NH, Math.floor((S.t - t0) / .11) + 1); }
    function hpos(sh, i) { /* i 번째 알갱이의 현재 위치(고리 거리). 고루 퍼지면 간격이 일정 */
      var age = S.t - S.rel[sh] - i * .11; var goal = i * LEN / NH + (sh === 'b' ? LEN / NH / 2 : 0);
      var u = clamp(age / 9, 0, 1); u = u * u * (3 - 2 * u);
      return GD + S.t * 90 + goal * u;
    }
    function mixed(sh) { return S.rel[sh] >= 0 && S.t - S.rel[sh] > 9 + NH * .11; }
    function inWindow(sh, d) { var n = 0, step = LEN / NH, half = 3 * step; for (var i = 0; i < count(sh); i++) { var x = (((hpos(sh, i) - d + half) % LEN) + LEN) % LEN; if (x < 2 * half) n++; } return n; }
    function probe() {
      var x = S.m[0], y = S.m[1], i, any = S.rel.a >= 0 || S.rel.b >= 0;
      for (i = 0; i < 3; i++) if (Math.hypot(x - SPOT[i].p[0], y - SPOT[i].p[1]) < 72) {
        var P = SPOT[i];
        if (!any) { S.msg = '아직 분비하지 않았어요. 아래 단추를 눌러요.'; S.col = SIG; return; }
        var ok = (S.rel.a < 0 || mixed('a')) && (S.rel.b < 0 || mixed('b'));
        if (!ok) { S.msg = '아직 퍼지는 중이에요. 잠시 뒤에 다시 대 봐요.'; S.col = SIG; return; }
        var parts = []; if (S.rel.a >= 0) parts.push('● ' + NH / LP_WIN + '개'); if (S.rel.b >= 0) parts.push('▲ ' + NH / LP_WIN + '개');
        S.msg = P.n + ': ' + parts.join(' · '); S.col = '#7cf29a'; seen[P.k] = 1;
        out.push('<b style="color:#1667b0">' + P.n + '</b> · 돋보기 안에 ' + parts.join(', ')); return;
      }
      for (i = 0; i < 3; i++) if (Math.hypot(x - CELLS[i].x, y - CY) < 90) {
        var C = CELLS[i], sh = C.s;
        if (!any) { S.msg = '아직 분비하지 않았어요. 아래 단추를 눌러요.'; S.col = SIG; return; }
        var other = sh === 'a' ? 'b' : 'a';
        if (S.rel[sh] >= 0 && S.t - S.rel[sh] > 6) { var m = sh === 'a' ? '●' : '▲'; S.msg = C.n + ': ' + m + ' 호르몬과 결합해 반응해요'; S.col = SIG; seen[C.n] = 1; out.push('<b style="color:#b06a00">' + C.n + '</b> · ' + m + ' 호르몬에 <b>반응해요</b>'); }
        else if (S.rel[sh] >= 0) { S.msg = '아직 퍼지는 중이에요.'; S.col = SIG; }
        else if (S.t - S.rel[other] > 6) { var o = other === 'a' ? '●' : '▲'; S.msg = C.n + ': ' + o + ' 호르몬이 지나가도 반응 없음'; S.col = '#cfe0ff'; seen[C.n + other] = 1; seen[C.n] = 1; out.push('<b style="color:#667">' + C.n + '</b> · ' + o + ' 호르몬에는 <b>반응하지 않아요</b>'); }
        else { S.msg = '아직 퍼지는 중이에요.'; S.col = SIG; }
        return;
      }
      S.msg = '혈관이나 세포 위에 대 봐요.'; S.col = SIG;
    }
    var LP_WIN = LEN / (6 * LEN / NH);
    function button(c, k) {
      var B = BTN[k], on = S.rel[k] >= 0; bx(c, B.x, B.y, B.w, B.h, 16, on ? '#3a3a3c' : '#0a66c2', on ? '#777' : '#fff', 2.5);
      horm(c, B.x + 42, B.y + 35, k, 14); T(c, on ? '분비했어요' : (k === 'a' ? '호르몬 분비' : '호르몬 분비'), B.x + B.w / 2 + 26, B.y + 46, '#fff', 30, 'center', 900, B.w - 90);
    }
    return {
      reset: reset,
      info: function () { var n = 0; ['L', 'R', 'B', '세포 (가)', '세포 (나)', '세포 (다)'].forEach(function (k) { if (seen[k]) n++; }); return { n: n }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var k in BTN) { var B = BTN[k]; if (x > B.x && x < B.x + B.w && y > B.y && y < B.y + B.h) { if (S.rel[k] < 0) { S.rel[k] = S.t; S.msg = '혈액을 따라 퍼져요.'; S.col = SIG; } return false; } }
        if (Math.hypot(x - S.m[0], y - S.m[1]) < 90) { S.drag = true; S.off = [S.m[0] - x, S.m[1] - y]; S.msg = ''; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) S.m = [clamp(x + S.off[0], 50, 1070), clamp(y + S.off[1], 90, 640)]; },
      up: function () { if (!S.drag) return; S.drag = false; probe(); },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        T(c, '혈관', 560, 232, '#ff9d8f', 30, 'center', 900);
        vessel(c, S.t);
        var active = S.rel.a >= 0 && S.t - S.rel.a < 7 ? 'a' : S.rel.b >= 0 && S.t - S.rel.b < 7 ? 'b' : null;
        gland(c, GX, 96, active, S.t);
        bx(c, 420, 44, 270, 56, 14, 'rgba(5,10,18,.95)', '#ffb4a8', 2); T(c, '분비하는 곳', 555, 84, '#fff', 32, 'center', 900);
        ['a', 'b'].forEach(function (sh) { for (var i = 0; i < count(sh); i++) { var p = at(hpos(sh, i)), o = (sh === 'a' ? -13 : 13) + ((i * 13) % 7 - 3) * 2.4; horm(c, p[0] + p[2] * o, p[1] + p[3] * o, sh, 9); } });
        SPOT.forEach(function (P) { c.save(); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3; c.setLineDash([9, 8]); c.beginPath(); c.arc(P.p[0], P.p[1], 56, 0, TAU); c.stroke(); c.restore(); });
        CELLS.forEach(function (C) {
          var on = S.rel[C.s] >= 0 ? clamp((S.t - S.rel[C.s] - 4) / 1.5, 0, 1) : 0;
          c.strokeStyle = 'rgba(196,84,76,.55)'; c.lineWidth = 10; c.beginPath(); c.moveTo(C.x, LP.y1 + 42); c.lineTo(C.x, CY - 48); c.stroke();
          if (on > 0 && on < 1) horm(c, C.x, LP.y1 + 30 + (CY - 38 - LP.y1 - 30) * on, C.s, 11);
          cell(c, C.x, CY, .9, C.s, on >= 1 ? 1 : 0, on >= 1);
          T(c, C.n, C.x, CY + 92, '#fff', 30, 'center', 900);
        });
        /* 돋보기 */
        var mx = S.m[0], my = S.m[1];
        c.save(); c.strokeStyle = '#e8eef8'; c.lineWidth = 9; c.beginPath(); c.arc(mx, my, 56, 0, TAU); c.stroke(); c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.moveTo(mx + 42, my + 42); c.lineTo(mx + 78, my + 78); c.stroke(); c.fillStyle = 'rgba(200,230,255,.1)'; c.beginPath(); c.arc(mx, my, 52, 0, TAU); c.fill(); c.restore();
        if (!S.drag && S.m[0] === HOME[0] && S.m[1] === HOME[1]) T(c, '돋보기를 끌어요', 560, 376, SIG, 30, 'center', 900);
        if (S.drag) SPOT.forEach(function () {});
        button(c, 'a'); button(c, 'b');
        if (S.msg) { bx(c, 660, 676, 444, 70, 14, 'rgba(5,10,18,.96)', 'rgba(255,255,255,.25)', 2); T(c, S.msg, 882, 721, S.col, 28, 'center', 900, 424); }
        else T(c, '빠르기는 크게 바꾼 모형', 882, 721, 'rgba(255,255,255,.6)', 26, 'center', 700);
      }
    };
  }

  /* ================= 몸 속 내분비샘 (마주 본 모습) ================= */
  var ORG = { pit: [0, 68], thy: [0, 124], liv: [-34, 268], pan: [12, 302] };
  function organs(c, x, y, k, hi) {
    window.SE7.body(c, x, y, k, { plain: true });
    function P(q) { return [x + q[0] * k, y + q[1] * k]; }
    function halo(q, r) { var p = P(q); c.fillStyle = rg(c, p[0], p[1], 4, r * k, [[0, 'rgba(255,214,10,.85)'], [1, 'rgba(255,214,10,0)']]); c.beginPath(); c.arc(p[0], p[1], r * k, 0, TAU); c.fill(); }
    if (hi === 'pit') halo(ORG.pit, 34); if (hi === 'thy') halo(ORG.thy, 52); if (hi === 'pan') halo(ORG.pan, 80); if (hi === 'liv') halo(ORG.liv, 90);
    var p;
    p = P(ORG.liv); liver(c, p[0], p[1], .92 * k);
    p = P(ORG.pan); pancreas(c, p[0], p[1], .9 * k);
    p = P(ORG.thy); thyroid(c, p[0], p[1], .82 * k);
    p = P(ORG.pit); pituitary(c, p[0], p[1], .85 * k);
  }

  /* ================= 실험 2: 분비되면 몸에서 ================= */
  var HM = {
    gh: { g: 'pit', gn: '뇌하수체', n: '성장호르몬', say: '뼈와 근육이 자라요', col: '#7cf29a' },
    tx: { g: 'thy', gn: '갑상샘', n: '타이록신', say: '세포에서 산소와 양분을 더 많이 써요', col: '#ff9d8f' },
    ins: { g: 'pan', gn: '이자', n: '인슐린', say: '혈액 속 포도당이 줄어요', col: '#9fd3ff' },
    glu: { g: 'pan', gn: '이자', n: '글루카곤', say: '혈액 속 포도당이 늘어요', col: '#ffd60a' }
  };
  var BX = 190, BY = 26, BK_ = .98;
  var GB = [{ g: 'pit', x: 320, y: 40 }, { g: 'thy', x: 320, y: 122 }, { g: 'pan', x: 320, y: 308 }];
  /* 관찰 창: 420~1104 × 96~640 */
  function meter(c, x, y, w, v, name, col) { T(c, name, x, y, '#fff', 28, 'left', 800, w); bx(c, x, y + 14, w, 34, 10, 'rgba(255,255,255,.1)', 'rgba(255,255,255,.35)', 2); bx(c, x + 4, y + 18, Math.max(12, (w - 8) * v), 26, 8, col); }
  function bone(c, x, y, len) { /* 긴뼈(정면) */
    var h = len / 2;
    blob(c, [[x - 30, y - h + 14], [x - 56, y - h - 30, x - 6, y - h - 40, x, y - h - 12], [x + 8, y - h - 42, x + 58, y - h - 26, x + 30, y - h + 18], [x + 14, y - h + 40, x + 16, y + h - 46, x + 32, y + h - 20], [x + 58, y + h + 14, x + 16, y + h + 38, x, y + h + 10], [x - 16, y + h + 38, x - 58, y + h + 14, x - 32, y + h - 20], [x - 16, y + h - 46, x - 14, y - h + 40, x - 30, y - h + 14]],
      lg(c, x - 30, 0, x + 30, 0, [[0, '#d9c9a4'], [.45, '#fff6dd'], [1, '#c3b08a']]), '#7d6c48', 3);
  }
  function muscle(c, x, y, len, fat) {
    var h = len / 2;
    blob(c, [[x, y - h], [x + 24 + fat, y - h * .55, x + 30 + fat, y + h * .2, x + 10, y + h * .8], [x + 6, y + h, x - 6, y + h, x - 10, y + h * .8], [x - 30 - fat, y + h * .2, x - 24 - fat, y - h * .55, x, y - h]], lg(c, x - 40, 0, x + 40, 0, [[0, '#a83c3a'], [.5, '#e3706a'], [1, '#96302f']]), '#5d1a18', 2.5);
    c.strokeStyle = 'rgba(255,220,215,.4)'; c.lineWidth = 2; [-.45, 0, .45].forEach(function (u) { c.beginPath(); c.moveTo(x, y - h + 8); c.quadraticCurveTo(x + u * 60, y, x, y + h * .8); c.stroke(); });
  }
  var GLU = []; (function () { for (var i = 0; i < 22; i++) GLU.push([(i % 11) * 58 + (i > 10 ? 29 : 0), i > 10 ? 1 : 0]); })();
  function sugar(c, id, p, t) { /* 인슐린·글루카곤: 혈관과 간(·세포) */
    var vy = 180, n0 = id === 'ins' ? 22 : 10, n1 = 15, n = Math.round(n0 + (n1 - n0) * p), i;
    bx(c, 440, vy, 644, 110, 40, '#6d1f25', '#c4544c', 6); T(c, '혈관', 486, vy - 14, '#ff9d8f', 28, 'center', 900);
    var order = [0, 11, 5, 16, 2, 13, 8, 19, 4, 15, 9, 20, 1, 12, 6, 17, 10, 21, 3, 14, 7, 18];
    for (i = 0; i < n; i++) { var g = GLU[order[i]]; hexa(c, 470 + (g[0] + t * 26) % 586, vy + 34 + g[1] * 42 + Math.sin(t * 2 + i) * 3, 13); }
    liver(c, 610, 470, 1.55); T(c, '간', 610, 548, '#fff', 30, 'center', 900);
    var moving = p > 0 && p < 1;
    if (id === 'ins') {
      cell(c, 930, 460, .95, 'x', 0, false); T(c, '세포', 930, 548, '#fff', 30, 'center', 900);
      if (moving) for (i = 0; i < 5; i++) { var u = (t * .7 + i / 5) % 1; hexa(c, 610 + i * 6, 290 + u * 140, 12); hexa(c, 930 - i * 6, 290 + u * 130, 12); }
    } else if (moving) for (i = 0; i < 6; i++) { var v = (t * .7 + i / 6) % 1; hexa(c, 580 + i * 14, 440 - v * 160, 12); }
    hexa(c, 800, 351, 12); T(c, '포도당', 822, 362, '#fff', 28, 'left', 800);
    meter(c, 440, 596, 644, n / 26, '혈액 속 포도당의 양', '#ffd60a');
  }
  function effect(c, id, p, t) {
    if (id === 'gh') {
      bone(c, 600, 360, 190 + 110 * p); muscle(c, 860, 360, 210 + 100 * p, 14 * p);
      c.save(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 3; c.setLineDash([9, 8]); [360 - 95 - 26, 360 + 95 + 26].forEach(function (y) { c.beginPath(); c.moveTo(500, y); c.lineTo(960, y); c.stroke(); }); c.restore();
      T(c, '처음 길이', 1036, 250, 'rgba(255,255,255,.7)', 26, 'center', 700);
      T(c, '뼈', 600, 586, '#fff', 30, 'center', 900); T(c, '근육', 860, 586, '#fff', 30, 'center', 900);
      T(c, p < 1 ? '몇 년 동안의 변화를 빠르게' : '뼈와 근육이 자랐어요', 760, 630, p < 1 ? '#cfe0ff' : '#7cf29a', 30, 'center', 900);
    } else if (id === 'tx') {
      cell(c, 640, 320, 2.1, 'x', 0, false);
      var sp = .25 + .55 * p;
      for (var i = 0; i < 5; i++) { var u = (t * sp + i / 5) % 1; dot(c, 450 + u * 140, 250 + i * 34, 9, '#9fd3ff'); hexa(c, 450 + ((u + .5) % 1) * 140, 268 + i * 34, 10); }
      for (i = 0; i < Math.round(3 + 6 * p); i++) { var h = (t * sp * .8 + i / 9) % 1, hx = 780 + (i % 3) * 48; c.strokeStyle = 'rgba(255,140,90,' + (1 - h) + ')'; c.lineWidth = 5; c.beginPath(); c.moveTo(hx, 420 - h * 200); c.bezierCurveTo(hx - 16, 402 - h * 200, hx + 16, 384 - h * 200, hx, 366 - h * 200); c.stroke(); }
      T(c, '● 산소   ⬢ 양분', 560, 186, '#cfe0ff', 28, 'center', 800); T(c, '나오는 열', 830, 186, '#ff9d8f', 28, 'center', 800);
      T(c, '세포', 640, 476, '#fff', 30, 'center', 900);
      meter(c, 440, 524, 644, .36 + .42 * p, '세포가 쓰는 산소', '#9fd3ff');
    } else sugar(c, id, p, t);
  }
  function createEffect() {
    var S, out = [], seen = {};
    function reset() { S = { t: 0, gland: null, h: null, at: 0 }; }
    reset();
    function hbtn() {
      if (!S.gland) return [];
      var ids = Object.keys(HM).filter(function (k) { return HM[k].g === S.gland; });
      return ids.map(function (k, i) { return { k: k, x: 440 + i * 330, y: 18, w: ids.length > 1 ? 314 : 644, h: 68 }; });
    }
    function hit(b, x, y) { return x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 0; i < 3; i++) { var G = GB[i]; if (x > G.x - 320 + 4 && x < 404 && Math.abs(y - G.y) < 40 && x > 214) { S.gland = G.g; S.h = null; return false; } }
        var q = ORG; for (i = 0; i < 3; i++) { var g = GB[i].g, p = [BX + q[g][0] * BK_, BY + q[g][1] * BK_]; if (Math.hypot(x - p[0], y - p[1]) < (g === 'pit' ? 36 : 48)) { S.gland = g; S.h = null; return false; } }
        var B = hbtn(); for (i = 0; i < B.length; i++) if (hit(B[i], x, y)) { S.h = B[i].k; S.at = S.t; S.logged = false; return false; }
        return false;
      },
      move: function () {}, up: function () {},
      step: function (dt) {
        S.t += dt;
        if (S.h && !S.logged && S.t - S.at > 3.6) { S.logged = true; var H = HM[S.h]; seen[S.h] = 1; out.push('<b style="color:#1667b0">' + H.gn + '</b> → <b>' + H.n + '</b> → ' + H.say); }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        organs(c, BX, BY, BK_, S.gland);
        GB.forEach(function (G) {
          var p = [BX + ORG[G.g][0] * BK_, BY + ORG[G.g][1] * BK_], on = S.gland === G.g, name = G.g === 'pit' ? '뇌하수체' : G.g === 'thy' ? '갑상샘' : '이자';
          var y = G.y + (G.g === 'pit' ? 6 : 0);
          c.strokeStyle = on ? SIG : 'rgba(255,255,255,.5)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(p[0] + (G.g === 'pan' ? 40 : 14), p[1]); c.lineTo(262, y); c.stroke();
          bx(c, 248, y - 32, 156, 62, 16, on ? '#5a4a08' : '#173454', on ? SIG : '#8fb8ee', 3); T(c, name, 326, y + 11, '#fff', 32, 'center', 900, 144);
        });
        bx(c, 424, 100, 680, 548, 18, 'rgba(255,255,255,.04)', 'rgba(255,255,255,.22)', 2);
        hbtn().forEach(function (b) { var H = HM[b.k], on = S.h === b.k; bx(c, b.x, b.y, b.w, b.h, 16, on ? '#3a3a3c' : '#0a66c2', on ? H.col : '#fff', 3); T(c, H.n + ' 분비', b.x + b.w / 2, b.y + 45, '#fff', 32, 'center', 900, b.w - 16); });
        if (!S.gland) { T(c, '몸에서 뇌하수체, 갑상샘,', 764, 340, '#fff', 36, 'center', 900); T(c, '이자를 눌러요', 764, 396, SIG, 36, 'center', 900); }
        else if (!S.h) {
          if (S.gland === 'pit') { bone(c, 640, 370, 190); muscle(c, 880, 370, 210, 0); }
          else if (S.gland === 'thy') effect(c, 'tx', 0, S.t);
          else { T(c, '이자에서 나오는 호르몬은', 764, 340, '#fff', 34, 'center', 900); T(c, '두 가지예요. 하나씩 눌러요', 764, 396, SIG, 34, 'center', 900); }
          if (S.gland !== 'pan') T(c, '위의 단추를 눌러요', 764, 140, SIG, 30, 'center', 800);
        } else {
          var p = clamp((S.t - S.at - .5) / 3, 0, 1); effect(c, S.h, p, S.t);
          if (p >= 1) { bx(c, 424, 650, 680, 76, 16, 'rgba(5,10,18,.96)', HM[S.h].col, 3); T(c, HM[S.h].say, 764, 700, '#fff', 34, 'center', 900, 656); }
        }
        T(c, '크기와 시간은 바꾼 모형', 764, 752, 'rgba(255,255,255,.6)', 24, 'center', 700);
      }
    };
  }

  /* ================= 실험 3: 두 가지 신호 ================= */
  var SB = { n: { x: 16, y: 120, w: 190, h: 120 }, h: { x: 16, y: 486, w: 190, h: 120 } };
  var NERVE_T = .7, NERVE_END = 2.2, HOR_T = 4, HOR_END = 13;
  function nerveLv(a) { return a < 0 ? 0 : a < NERVE_T ? 0 : a < NERVE_T + .2 ? (a - NERVE_T) / .2 : a < NERVE_END ? 1 : Math.max(0, 1 - (a - NERVE_END) / .35); }
  function horLv(a) { return a < HOR_T ? 0 : a < HOR_T + 2 ? (a - HOR_T) / 2 : a < HOR_END - 4 ? 1 : Math.max(0, 1 - (a - HOR_END + 4) / 4); }
  function graph(c, x, y, f, a, col) {
    var w = 250, h = 150; bx(c, x, y, w, h + 66, 14, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.25)', 2);
    T(c, '작용의 세기', x + 14, y + 34, '#fff', 25, 'left', 800);
    c.strokeStyle = '#8fa0b8'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 18, y + 48); c.lineTo(x + 18, y + h + 30); c.lineTo(x + w - 14, y + h + 30); c.stroke();
    T(c, '시간 →', x + w - 16, y + h + 58, '#8fa0b8', 24, 'right', 700);
    if (a < 0) return;
    c.strokeStyle = col; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath();
    for (var u = 0; u <= Math.min(a, HOR_END); u += .1) { var px = x + 18 + (w - 40) * u / HOR_END, py = y + h + 28 - (h - 34) * f(u); if (u) c.lineTo(px, py); else c.moveTo(px, py); }
    c.stroke();
  }
  function armMuscle(c, x, y, a) { muscle(c, x, y, 150 - 30 * a, 12 * a); }
  function createSignal() {
    var S, out = [], seen = {};
    function reset() { S = { t: 0, n: -1, h: -1, ln: false, lh: false }; }
    reset();
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var k in SB) { var B = SB[k]; if (x > B.x && x < B.x + B.w && y > B.y && y < B.y + B.h) { if (S[k] < 0 || S.t - S[k] > (k === 'n' ? NERVE_END + .5 : HOR_END)) { S[k] = S.t; S['l' + k] = false; } } }
        return false;
      },
      move: function () {}, up: function () {},
      step: function (dt) {
        S.t += dt;
        if (S.n >= 0 && !S.ln && S.t - S.n > NERVE_END + .5) { S.ln = true; seen.n = 1; out.push('<b style="color:#1f8a4a">신경</b> · 바로 나타나고, 연결된 근육 <b>한 곳</b>에서, 곧 사라져요'); }
        if (S.h >= 0 && !S.lh && S.t - S.h > HOR_END) { S.lh = true; seen.h = 1; out.push('<b style="color:#b06a00">호르몬</b> · 천천히 나타나고, <b>여러 곳</b>의 표적세포에서, 비교적 오래가요'); }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        bx(c, 8, 10, 1104, 366, 18, 'rgba(143,227,160,.07)', 'rgba(143,227,160,.5)', 2);
        bx(c, 8, 386, 1104, 366, 18, 'rgba(255,214,10,.06)', 'rgba(255,214,10,.5)', 2);
        T(c, '신경으로 보내는 신호', 30, 58, '#8fe3a0', 34, 'left', 900);
        T(c, '호르몬으로 보내는 신호', 30, 434, '#ffd60a', 34, 'left', 900);
        var an = S.n < 0 ? -1 : S.t - S.n, ah = S.h < 0 ? -1 : S.t - S.h;
        [['n', an], ['h', ah]].forEach(function (q) {
          var B = SB[q[0]], busy = q[1] >= 0 && q[1] < (q[0] === 'n' ? NERVE_END + .5 : HOR_END);
          bx(c, B.x, B.y, B.w, B.h, 18, busy ? '#3a3a3c' : '#0a66c2', '#fff', 2.5); T(c, '신호', B.x + B.w / 2, B.y + 50, '#fff', 34, 'center', 900); T(c, busy ? '보냈어요' : '보내기', B.x + B.w / 2, B.y + 96, '#fff', 34, 'center', 900);
        });
        /* 신경: 뇌 → 뉴런 → 근육 하나 */
        E.brain(c, 300, 190, .62, false);
        var lv = an < 0 ? 0 : nerveLv(an);
        var NP = [[360, 196], [470, 190], [560, 130], [660, 140]];
        c.lineCap = 'round'; c.strokeStyle = '#4f9a68'; c.lineWidth = 12; c.beginPath(); c.moveTo(NP[0][0], NP[0][1]); c.bezierCurveTo(NP[1][0], NP[1][1], NP[2][0], NP[2][1], NP[3][0], NP[3][1]); c.stroke(); c.strokeStyle = '#bff0cc'; c.lineWidth = 3; c.stroke();
        if (an >= 0 && an < NERVE_END) { for (var i = 0; i < 4; i++) { var u = an / NERVE_T - i * .5; if (u > 0 && u < 1) { var v = 1 - u, px = v * v * v * NP[0][0] + 3 * v * v * u * NP[1][0] + 3 * v * u * u * NP[2][0] + u * u * u * NP[3][0], py = v * v * v * NP[0][1] + 3 * v * v * u * NP[1][1] + 3 * v * u * u * NP[2][1] + u * u * u * NP[3][1]; bx(c, px - 11, py - 11, 22, 22, 4, SIG, '#5a4400', 3); } } }
        if (lv > .5) { c.fillStyle = rg(c, 720, 150, 20, 120, [[0, 'rgba(255,230,90,.7)'], [1, 'rgba(255,230,90,0)']]); c.fillRect(600, 30, 240, 240); }
        armMuscle(c, 720, 150, lv); armMuscle(c, 720, 296, 0);
        T(c, '연결된 근육', 640, 90, lv > .5 ? SIG : '#fff', 28, 'right', 900); T(c, '다른 근육', 660, 306, '#8fa0b8', 28, 'right', 800);
        T(c, '뇌', 300, 286, '#fff', 28, 'center', 800); T(c, '뉴런', 500, 224, '#bff0cc', 28, 'center', 800);
        /* 호르몬: 내분비샘 → 혈관 → 여러 세포 */
        bx(c, 250, 520, 560, 56, 26, '#6d1f25', '#c4544c', 5);
        for (i = 0; i < 12; i++) { var x = 270 + (i * 47 + S.t * 60) % 520; c.beginPath(); c.ellipse(x, 548 + Math.sin(i * 2) * 8, 13, 8, 0, 0, TAU); c.fillStyle = 'rgba(226,86,80,.55)'; c.fill(); }
        gland(c, 300, 500, ah >= 0 && ah < 3 ? 'a' : null, S.t);
        if (ah >= 0 && ah < HOR_END) for (i = 0; i < 18; i++) { var age = ah - i * .12; if (age <= 0) continue; var reach = clamp(age / HOR_T, 0, 1), hx = 290 + reach * ((i * 29) % 505); var fade = ah < HOR_END - 4 ? 1 : 1 - (ah - HOR_END + 4) / 4; c.globalAlpha = fade; horm(c, hx + Math.sin(S.t * 2 + i) * 6, 532 + (i % 3) * 16, 'a', 8); c.globalAlpha = 1; }
        var hl = ah < 0 ? 0 : horLv(ah);
        [[360, 'a'], [500, 'b'], [630, 'a'], [756, 'a']].forEach(function (q) { var on = q[1] === 'a' && hl > .4; cell(c, q[0], 660, .66, q[1], on ? 1 : 0, on); });
        T(c, '내분비샘 모형', 300, 732, '#ffb4a8', 25, 'center', 800); T(c, '여러 곳의 세포 (● 표적 3, ▲ 1)', 600, 732, '#cfe0ff', 25, 'center', 800);
        graph(c, 850, 76, nerveLv, an, '#8fe3a0'); graph(c, 850, 462, horLv, ah, '#ffd60a');
        T(c, '빠르기와 시간은 크게 바꾼 모형', 540, 58, 'rgba(255,255,255,.6)', 26, 'left', 700);
      }
    };
  }

  window.SE9 = { pituitary: pituitary, thyroid: thyroid, pancreas: pancreas, liver: liver, horm: horm, hexa: hexa, cell: cell, vessel: vessel, gland: gland, at: at, LEN: LEN, organs: organs, ORG: ORG, bone: bone, muscle: muscle, createBlood: createBlood, createEffect: createEffect, createSignal: createSignal };
})();
