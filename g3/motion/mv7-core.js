/* 운동과 에너지 7차시 「역학적 에너지의 전환과 보존」 · 실험 (전역 MV7, 그림 도구는 mv1-core.js 의 MV1)
   MV7.createToss    : 던져 올린 공을 끌어 올라갈 때·가장 높은 곳·내려올 때의 두 에너지 보기
   MV7.createFall    : 쇠구슬 자유 낙하, 속력 측정기 A 를 끌어 놓고 O·A·B 의 에너지 구하기
   MV7.createCoaster : 롤러코스터 수레를 끌어 올려 놓기 (마찰 없음 / 마찰 있음)
   과학 약속
   - 마찰·공기 저항이 없을 때만 위치 에너지 + 운동 에너지가 일정하다. 마찰이 있으면 줄고, 줄어든 만큼은 다른 에너지가 된다.
   - 위로 던진 공은 가장 높은 곳에서 속력이 0 이지만 중력은 계속 아래로 작용한다.
   - 기준면(위치 에너지 0)은 화면에 적는다. 값과 막대는 학생이 조작한 뒤에만 나타난다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var M = window.MV1, T = M.T, box = M.box, lg = M.lg, disc = M.disc, ln = M.ln, head = M.head, TAU = 6.283185, G = 9.8;
  var CP = '#ffd60a', CK = '#30d158', CH = '#ff8a5c';
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function btn(c, b, s, fill, on, px) { box(c, b.x, b.y, b.w, b.h, 16, fill, on ? '#ffd60a' : '#8ea6c4', on ? 4 : 2); T(c, s, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', px || 32, 'center', 900, b.w - 16); }
  function arr(c, x1, y1, x2, y2, col, w, dash) {
    var L = Math.hypot(x2 - x1, y2 - y1); if (L < 4) return;
    var a = Math.atan2(y2 - y1, x2 - x1), h = Math.min(L * .42, Math.max(14, w * 2.3));
    ln(c, x1, y1, x2 - Math.cos(a) * h * .8, y2 - Math.sin(a) * h * .8, col, w, dash); head(c, x2, y2, a, h * 1.1, col);
  }
  function f2(v) { return (Math.round(v * 100 + 1e-7) / 100).toFixed(2); }
  function ball(c, x, y, r) { disc(c, x, y, r, lg(c, x - r, y - r, x + r, y + r, [[0, '#f2f5fa'], [.45, '#9aa6b8'], [1, '#3f4756']])); }
  /* 위치 에너지는 노란색 빗금, 운동 에너지는 초록색 점: 색만으로 구분하지 않음 */
  function seg(c, x, y, w, h, kind) {
    if (w < 1 || h < 1) return;
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.fillStyle = kind === 'p' ? CP : kind === 'k' ? CK : CH; c.fill(); c.clip();
    if (kind === 'p') for (var i = -h; i < w; i += 18) ln(c, x + i, y + h, x + i + h, y, 'rgba(90,60,0,.45)', 3);
    else if (kind === 'k') for (var a = x + 9; a < x + w; a += 18) for (var b = y + 9; b < y + h; b += 18) disc(c, a, b, 3, 'rgba(0,50,15,.45)');
    else for (var j = 0; j < w; j += 14) ln(c, x + j, y, x + j, y + h, 'rgba(90,25,0,.4)', 3);
    c.restore();
  }
  function mini(s, n) { return '<span style="display:inline-block;vertical-align:middle;height:16px;border-radius:4px;background:' + s + ';width:' + Math.round(n * 110 + 2) + 'px"></span>'; }

  /* ================= 실험 1: 던져 올린 공 ================= */
  function createToss() {
    var GY = 590, TOPY = 190, HP = GY - TOPY, X = 230, GO = { x: 650, y: 626, w: 420, h: 108 };
    var S, out = [], seen = {};
    function reset() { S = { s: 0, dir: 1, touched: false, drag: null }; }
    reset();
    function by() { return GY - 34 - S.s * HP; }
    function phase() { if (S.s >= 1) return '가장 높은 곳'; if (S.s < .06) return S.dir > 0 ? '던지는 곳' : '받는 곳'; return S.dir > 0 ? '올라가는 중' : '내려오는 중'; }
    return {
      reset: function () { reset(); seen = {}; },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(GO, x, y)) {
          if (!S.touched) return false;
          var p = phase(); seen[p] = 1;
          out.push('<b style="color:#d97706">' + p + '</b> · 높이 ' + (S.s < .34 ? '낮음' : S.s < .8 ? '중간' : '높음') + '<br>위치 ' + mini(CP, S.s) + '<br>운동 ' + mini(CK, 1 - S.s));
          return false;
        }
        if (Math.abs(x - X) < 90 && Math.abs(y - by()) < 70) { S.drag = { dy: by() - y }; S.touched = true; return true; }
        return false;
      },
      move: function (x, y) {
        if (!S.drag) return;
        var s = Math.max(0, Math.min(1, (GY - 34 - (y + S.drag.dy)) / HP));
        if (s > .96) { s = 1; S.dir = -1; } else if (S.s <= 0 && s > 0) S.dir = 1;
        S.s = s;
      },
      up: function () { S.drag = null; },
      step: function () { },
      draw: function (c) {
        c.fillStyle = lg(c, 0, 0, 0, GY, [[0, '#163356'], [1, '#4d7aa8']]); c.fillRect(0, 0, 1120, 760);
        c.fillStyle = '#55613f'; c.fillRect(0, GY, 600, 760 - GY); ln(c, 0, GY, 600, GY, '#c9d79a', 4);
        ln(c, 60, TOPY - 34, 190, TOPY - 34, 'rgba(255,255,255,.45)', 3, [10, 9]); T(c, '가장 높은 곳', 60, TOPY - 90, '#fff', 30, 'left', 900);
        T(c, '던지는 곳 (기준면)', 268, GY + 48, '#fff', 30, 'left', 900, 320);
        var y = by(), v = Math.sqrt(1 - S.s);
        ball(c, X, y, 34);
        arr(c, X, y, X, y + 110, '#ff7a6b', 10); T(c, '중력', X - 18, y + 108, '#ffb4a8', 30, 'right', 900);
        if (S.touched) {
          if (S.s >= 1) T(c, '속력 0', X + 60, y + 12, '#9fdcff', 34, 'left', 900);
          else if (v > .08) { var L = v * 120; if (S.dir > 0) arr(c, X + 66, y + L / 2, X + 66, y - L / 2, '#9fdcff', 7, [14, 9]); else arr(c, X + 66, y - L / 2, X + 66, y + L / 2, '#9fdcff', 7, [14, 9]); T(c, '운동 방향', X + 88, y + 10, '#9fdcff', 30, 'left', 900); }
        } else T(c, '공을 잡고 위로 끌어요', X + 60, y + 10, '#ffd60a', 32, 'left', 900);
        box(c, 610, 30, 490, 570, 16, 'rgba(5,10,18,.92)', '#8ea6c4');
        T(c, S.touched ? phase() : '에너지 막대', 855, 80, '#ffd60a', 36, 'center', 900);
        [[650, '위치', 'p', S.s], [800, '운동', 'k', 1 - S.s]].forEach(function (a) {
          box(c, a[0], 130, 90, 390, 8, '#1b2a42');
          if (S.touched) seg(c, a[0], 520 - 390 * a[3], 90, 390 * a[3], a[2]);
          T(c, a[1], a[0] + 45, 562, a[2] === 'p' ? CP : CK, 30, 'center', 900);
        });
        box(c, 950, 130, 90, 390, 8, '#1b2a42');
        if (S.touched) { seg(c, 950, 520 - 390 * S.s, 90, 390 * S.s, 'p'); seg(c, 950, 130, 90, 390 * (1 - S.s), 'k'); }
        T(c, '합', 995, 562, '#fff', 30, 'center', 900);
        box(c, 0, 670, 600, 90, 0, 'rgba(8,14,28,.9)'); T(c, '공기 저항은 없다고 봐요', 30, 726, '#cfe0ff', 30, 'left', 800);
        btn(c, GO, '이 순간 기록하기', S.touched ? '#c2410c' : '#2c3a4e', S.touched, 34);
      }
    };
  }

  /* ================= 실험 2: 자유 낙하 쇠구슬 ================= */
  function createFall() {
    var BY = 570, PM = 450, X = 150, OY = BY - PM;
    var SEL = [{ x: 410, y: 626, w: 190, h: 108, v: .1 }, { x: 612, y: 626, w: 190, h: 108, v: .2 }], GO = { x: 830, y: 626, w: 270, h: 108 };
    var S, out = [], seen = {};
    function reset(m, h) { S = { m: m || (S && S.m) || .1, h: h != null ? h : (S ? S.h : .5), phase: 0, t: 0, fall: 0, drag: null, sy: null, gotA: false }; }
    reset(.1, .5);
    function yy(h) { return BY - h * PM; }
    return {
      reset: function () { S = null; reset(.1, .5); seen = {}; },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.phase === 1) return false;
        for (var i = 0; i < 2; i++) if (inb(SEL[i], x, y)) { reset(SEL[i].v); return false; }
        if (inb(GO, x, y)) { if (S.phase === 2) reset(); else { S.phase = 1; S.t = 0; } return false; }
        if (x < 400 && Math.abs(y - yy(S.h)) < 50) { reset(); S.drag = { dy: yy(S.h) - y }; S.sy = yy(S.h); return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) S.sy = Math.max(yy(.8), Math.min(yy(.2), y + S.drag.dy)); },
      up: function () { if (!S.drag) return; S.h = Math.round((BY - S.sy) / PM * 10) / 10; S.drag = null; S.sy = null; },
      step: function (dt) {
        if (S.phase !== 1) return;
        S.t += dt * .25; S.fall = 4.9 * S.t * S.t;
        if (S.fall >= 1 - S.h) S.gotA = true;
        if (S.fall >= 1) {
          S.fall = 1; S.phase = 2;
          var E = G * S.m, P = G * S.m * S.h, K = E - P; seen[S.h] = 1;
          out.push('<b style="color:#d97706">' + S.m + ' kg · A 높이 ' + S.h + ' m</b><br>A: 위치 ' + f2(P) + ' + 운동 ' + f2(K) + ' = <b>' + f2(E) + '&nbsp;J</b><br>O→A: 줄어든 위치 에너지 ' + f2(E - P) + '&nbsp;J, 늘어난 운동 에너지 ' + f2(K) + '&nbsp;J');
        }
      },
      draw: function (c) {
        c.fillStyle = lg(c, 0, 0, 0, 760, [[0, '#12233b'], [1, '#2d4a6e']]); c.fillRect(0, 0, 1120, 760);
        var E = G * S.m, h = S.sy != null ? (BY - S.sy) / PM : S.h, ay = S.sy != null ? S.sy : yy(S.h);
        box(c, X - 40, OY - 50, 80, PM + 80, 14, 'rgba(180,220,255,.13)', 'rgba(210,235,255,.6)', 3);
        box(c, X - 56, BY + 30, 112, 40, 8, '#b9925a'); T(c, '모래', X, BY + 60, '#3b2a10', 26, 'center', 900);
        ln(c, X - 60, OY, X + 60, OY, '#fff', 3, [9, 7]); T(c, 'O 1 m', X - 58, OY - 12, '#fff', 30, 'right', 900, 90);
        [[ay, 'A', S.gotA, Math.sqrt(2 * G * (1 - S.h))], [BY, 'B', S.phase === 2, Math.sqrt(2 * G)]].forEach(function (a) {
          box(c, X - 64, a[0] - 9, 128, 18, 6, '#1f7a3d', '#7cf29a', 3); T(c, a[1], X - 76, a[0] + 11, '#7cf29a', 34, 'right', 900);
          box(c, X + 74, a[0] - 27, 170, 54, 12, '#0d1b14', '#7cf29a', 3); T(c, a[2] ? f2(a[3]) + ' m/s' : '? m/s', X + 159, a[0] + 11, '#7cf29a', 30, 'center', 900, 156);
        });
        T(c, 'A 높이 ' + (Math.round(h * 10) / 10) + ' m', 20, 678, '#fff', 30, 'left', 900);
        T(c, 'B = 기준면', 20, 713, '#cfe0ff', 28, 'left', 800);
        if (S.phase === 0 && !S.drag) T(c, 'A를 위아래로 끌어요', 20, 747, '#ffd60a', 28, 'left', 800, 370);
        ball(c, X, OY + S.fall * PM, 19);
        /* 표 */
        box(c, 410, 20, 690, 262, 16, 'rgba(5,10,18,.92)', '#8ea6c4');
        T(c, '지점', 462, 66, '#cfe0ff', 28, 'center', 800); T(c, '위치 에너지', 605, 66, CP, 28, 'center', 800); T(c, '운동 에너지', 795, 66, CK, 28, 'center', 800); T(c, '합 (J)', 995, 66, '#fff', 28, 'center', 800);
        var rows = [['O', E, 0, S.phase > 0], ['A', G * S.m * S.h, E - G * S.m * S.h, S.gotA], ['B', 0, E, S.phase === 2]];
        rows.forEach(function (r, i) {
          var y = 130 + i * 62; ln(c, 430, y - 42, 1080, y - 42, 'rgba(160,190,225,.3)', 2); T(c, r[0], 462, y, '#fff', 34, 'center', 900);
          T(c, r[3] ? f2(r[1]) : '?', 605, y, CP, 34, 'center', 900); T(c, r[3] ? f2(r[2]) : '?', 795, y, CK, 34, 'center', 900); T(c, r[3] ? f2(E) : '?', 995, y, '#fff', 34, 'center', 900);
        });
        /* 막대그래프 */
        box(c, 410, 296, 690, 312, 16, 'rgba(5,10,18,.92)', '#8ea6c4');
        T(c, '에너지 (J)', 430, 336, '#fff', 26, 'left', 800);
        var base = 560, u = 100; ln(c, 490, base, 920, base, '#fff', 4); ln(c, 490, base - 210, 490, base, '#fff', 4);
        [0, 1, 2].forEach(function (j) { ln(c, 484, base - j * u, 920, base - j * u, 'rgba(160,190,225,.25)', 2); T(c, j + '', 474, base - j * u + 9, '#cfe0ff', 24, 'right', 800); });
        rows.forEach(function (r, i) {
          var x = 540 + i * 130; T(c, r[0], x + 35, 596, '#fff', 28, 'center', 900);
          if (!r[3]) return; seg(c, x, base - r[1] * u, 70, r[1] * u, 'p'); seg(c, x, base - E * u, 70, r[2] * u, 'k');
        });
        seg(c, 940, 392, 26, 26, 'p'); T(c, '위치', 976, 415, CP, 28, 'left', 900); seg(c, 940, 440, 26, 26, 'k'); T(c, '운동', 976, 463, CK, 28, 'left', 900);
        box(c, 400, 612, 720, 148, 0, 'rgba(8,14,28,.96)');
        SEL.forEach(function (b) { btn(c, b, b.v + ' kg', S.m === b.v ? '#0a66c2' : '#1f3149', S.m === b.v, 32); });
        btn(c, GO, S.phase === 2 ? '다시 놓기' : S.phase ? '낙하 중…' : '쇠구슬 놓기', S.phase === 1 ? '#2c3a4e' : '#c2410c', S.phase !== 1, 32);
      }
    };
  }

  /* ================= 실험 3: 롤러코스터 ================= */
  var PTS = [[0, 7], [5, 0], [10, 2.5], [15, 0], [20, 7]];
  function trackH(x) { var i = 0; while (i < PTS.length - 2 && x > PTS[i + 1][0]) i++; var a = PTS[i], b = PTS[i + 1], u = Math.max(0, Math.min(1, (x - a[0]) / (b[0] - a[0]))); return a[1] + (b[1] - a[1]) * (1 - Math.cos(Math.PI * u)) / 2; }
  function slope(x) { return (trackH(x + .002) - trackH(x - .002)) / .004; }
  function xOfH(h) { return 5 / Math.PI * Math.acos(2 * h / 7 - 1); }
  function createCoaster() {
    var GY = 400, PY = 48, PX = 52, FR = .6;
    var SEL = [{ x: 30, y: 640, w: 270, h: 100, v: 0 }, { x: 316, y: 640, w: 270, h: 100, v: 1 }], GO = { x: 790, y: 640, w: 300, h: 100 };
    var S, out = [], seen = {};
    function sx(x) { return 40 + x * PX; }
    function sy(h) { return GY - h * PY; }
    function reset(fr, h0) { fr = fr != null ? fr : (S ? S.fr : 0); h0 = h0 || (S ? S.h0 : 5); S = { fr: fr, h0: h0, x: xOfH(h0), v: 0, E: G * h0, phase: 0, drag: false, h1: null, moved: false }; }
    reset(0, 5);
    function sim(dt) {
      var n = 40, d = dt / n;
      for (var i = 0; i < n; i++) {
        var m = slope(S.x), cs = 1 / Math.sqrt(1 + m * m), a = -G * m * cs, old = S.v;
        if (S.fr && old) a -= FR * (old > 0 ? 1 : -1);
        S.v += a * d;
        if (S.moved && old > 0 && S.v <= 0) { S.v = 0; S.phase = 2; S.h1 = trackH(S.x); S.E = G * S.h1; finish(); return; }
        var dx = S.v * cs * d; S.x += dx;
        if (S.v > .5) S.moved = true;
        if (S.fr) S.E -= FR * Math.abs(S.v) * d;
        if (Math.abs(S.v) > .8) S.v = (S.v > 0 ? 1 : -1) * Math.sqrt(Math.max(0, 2 * (S.E - G * trackH(S.x))));
      }
    }
    function finish() {
      var h1 = Math.round(S.h1 * 10) / 10, key = S.fr + '-' + S.h0; seen[key] = 1;
      out.push('<b style="color:#d97706">' + (S.fr ? '마찰 있음' : '마찰 없음') + ' · ' + S.h0 + ' m에서 출발</b><br>반대편 ' + h1.toFixed(1) + ' m까지 올라감<br>역학적 에너지 ' + Math.round(G * S.h0) + '&nbsp;J → <b>' + Math.round(G * S.h1) + '&nbsp;J</b>');
    }
    return {
      reset: function () { S = null; reset(0, 5); seen = {}; },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.phase === 1) return false;
        for (var i = 0; i < 2; i++) if (inb(SEL[i], x, y)) { reset(SEL[i].v); return false; }
        if (inb(GO, x, y)) { if (S.phase === 2) reset(); else S.phase = 1; return false; }
        if (Math.hypot(x - sx(S.x), y - (sy(trackH(S.x)) - 24)) < 80) { reset(); S.drag = true; return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; var h = Math.max(2, Math.min(6, (GY - y - 24) / PY)); S.h0 = h; S.x = xOfH(h); },
      up: function () { if (!S.drag) return; S.drag = false; reset(S.fr, Math.round(S.h0)); },
      step: function (dt) { if (S.phase === 1) sim(dt * .7); },
      draw: function (c) {
        c.fillStyle = lg(c, 0, 0, 0, GY, [[0, '#163356'], [1, '#3f6690']]); c.fillRect(0, 0, 1120, 760);
        var i, x, h;
        for (i = 0; i <= 20; i += 1.25) ln(c, sx(i), sy(trackH(i)), sx(i), GY + 12, 'rgba(190,205,225,.35)', 5);
        for (h = 0; h <= 6; h += 2) { ln(c, 40, sy(h), 1080, sy(h), 'rgba(255,255,255,.12)', 2); T(c, h + ' m', 8, sy(h) + 9, '#cfe0ff', 24, 'left', 800); }
        ln(c, 0, GY + 14, 1120, GY + 14, '#c9a472', 6); T(c, '기준면 (0 m)', 560, GY + 46, '#fff', 28, 'center', 800);
        c.strokeStyle = '#e4ecf8'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath();
        for (x = 0; x <= 20.001; x += .1) { if (x === 0) c.moveTo(sx(x), sy(trackH(x)) + 6); else c.lineTo(sx(x), sy(trackH(x)) + 6); } c.stroke();
        if (S.phase > 0) { ln(c, sx(xOfH(S.h0)), sy(S.h0), 1080, sy(S.h0), 'rgba(255,255,255,.75)', 3, [10, 8]); T(c, '출발 높이', 700, sy(S.h0) - 10, '#fff', 26, 'center', 800); }
        if (S.fr) for (x = .4; x < 20; x += .5) ln(c, sx(x), sy(trackH(x)) + 13, sx(x) + 7, sy(trackH(x)) + 21, CH, 3);
        var cx0 = sx(S.x), cy0 = sy(trackH(S.x)), a = Math.atan(-slope(S.x) * PY / PX);
        c.save(); c.translate(cx0, cy0); c.rotate(a);
        box(c, -38, -44, 76, 34, 10, lg(c, 0, -44, 0, -10, [[0, '#ff8f70'], [1, '#b8331f']]), '#7d2114', 3); disc(c, -22, -6, 10, '#161a22'); disc(c, 22, -6, 10, '#161a22'); disc(c, -22, -6, 4, '#c9d2de'); disc(c, 22, -6, 4, '#c9d2de'); c.restore();
        if (S.phase === 0) T(c, S.drag ? Math.round(S.h0) + ' m에서 출발' : '수레를 끌어 높이를 정해요', 560, 40, '#ffd60a', 32, 'center', 900);
        else if (S.phase === 2) T(c, '반대편 ' + S.h1.toFixed(1) + ' m까지 올라갔어요', 560, 40, '#ffd60a', 32, 'center', 900);
        /* 에너지 막대 */
        box(c, 20, 452, 1080, 178, 14, 'rgba(5,10,18,.92)', '#8ea6c4');
        var on = S.phase > 0, P = G * trackH(S.x), K = Math.max(0, S.E - P), O = Math.max(0, G * S.h0 - S.E), u = 10.5;
        var rows = [['위치 에너지', CP], ['운동 에너지', CK], ['역학적 에너지', '#fff'], ['다른 에너지', CH]];
        rows.forEach(function (r, j) {
          var y = 462 + j * 41; T(c, r[0], 250, y + 28, r[1], 28, 'right', 900, 215); box(c, 270, y + 3, 640, 32, 6, '#1b2a42');
          if (!on) { T(c, '?', 290, y + 29, '#8ea6c4', 28, 'left', 900); return; }
          var v = [P, K, P + K, O][j];
          if (j === 0) seg(c, 270, y + 3, P * u, 32, 'p'); else if (j === 1) seg(c, 270, y + 3, K * u, 32, 'k'); else if (j === 2) { seg(c, 270, y + 3, P * u, 32, 'p'); seg(c, 270 + P * u, y + 3, K * u, 32, 'k'); } else seg(c, 270, y + 3, O * u, 32, 'h');
          T(c, Math.round(v) + ' J', 930, y + 29, r[1], 28, 'left', 900);
        });
        box(c, 0, 634, 1120, 126, 0, 'rgba(8,14,28,.96)');
        SEL.forEach(function (b) { btn(c, b, b.v ? '마찰 있음' : '마찰 없음', S.fr === b.v ? '#0a66c2' : '#1f3149', S.fr === b.v, 32); });
        T(c, '수레 1 kg', 690, 702, '#cfe0ff', 28, 'center', 800);
        btn(c, GO, S.phase === 2 ? '다시 놓기' : S.phase ? '달리는 중…' : '수레 놓기', S.phase === 1 ? '#2c3a4e' : '#c2410c', S.phase !== 1, 34);
      }
    };
  }

  window.MV7 = { createToss: createToss, createFall: createFall, createCoaster: createCoaster, arr: arr, ball: ball, seg: seg, trackH: trackH };
})();
