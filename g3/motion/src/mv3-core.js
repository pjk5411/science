/* 운동과 에너지 3차시 「자유 낙하 하는 물체의 운동」 · 실험 (전역 MV3, 그림 도구는 mv1-core.js 의 MV1)
   MV3.createTube : 낙하 관의 공기를 손잡이로 빼고 쇠공과 깃털을 함께 떨어뜨리기
   MV3.createDrop : 아주 긴 진공 장치에서 1초마다 공의 위치 읽기 (질량이 다른 공 세 가지)
   MV3.createPlot : 점을 끌어 쇠구슬·탁구공의 시간–속력 그래프 만들기
   과학 약속
   - 자유 낙하는 중력만 받는 운동이다. 진공에서는 질량·모양과 관계없이 v = 9.8t, 낙하 거리 4.9t²(화면에는 값만).
   - 공기가 있으면 운동 방향과 반대로 공기 저항이 작용한다. 모형: dv/dt = 9.8 − k·(공기의 양)·v²
     (깃털 끝 속력 약 1 m/s, 쇠공 약 40 m/s 인 예시 모형. 실제 깃털은 팔랑거린다).
   - 구간 속력은 그 1초 동안의 평균 속력이므로 구간의 가운데 시각에 점을 찍는다.
   - 떨어지는 물체에 「떨어지는 힘」을 따로 그리지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var M = window.MV1, T = M.T, box = M.box, lg = M.lg, disc = M.disc, ln = M.ln, head = M.head, TAU = 6.283185, G = 9.8;
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function btn(c, b, s, fill, on, px) { box(c, b.x, b.y, b.w, b.h, 16, fill, on ? '#ffd60a' : '#8ea6c4', on ? 4 : 2); T(c, s, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', px || 32, 'center', 900, b.w - 16); }
  function arr(c, x1, y1, x2, y2, col, w, dash) { var L = Math.hypot(x2 - x1, y2 - y1); if (L < 4) return; var a = Math.atan2(y2 - y1, x2 - x1), h = Math.min(L * .42, Math.max(10, w * 2.3)); ln(c, x1, y1, x2 - Math.cos(a) * h * .8, y2 - Math.sin(a) * h * .8, col, w, dash); head(c, x2, y2, a, h * 1.1, col); }

  /* ---------- 공: (x,y) = 가운데 ---------- */
  var BALLS = { steel: ['#f4f7fb', '#9aa5b5', '#3f4756'], bowl: ['#8f9bff', '#3b3f9e', '#141640'], ping: ['#ffffff', '#ffd9a0', '#c9842c'], wood: ['#f1cf9c', '#b97f45', '#6b4320'] };
  function ball(c, x, y, r, kind, alpha) {
    var k = BALLS[kind || 'steel'], g = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
    g.addColorStop(0, k[0]); g.addColorStop(.55, k[1]); g.addColorStop(1, k[2]);
    c.save(); if (alpha != null) c.globalAlpha = alpha; disc(c, x, y, r, g);
    if (kind === 'bowl') { [[-.1, -.45], [.25, -.3], [-.05, -.12]].forEach(function (p) { disc(c, x + p[0] * r, y + p[1] * r, r * .11, '#0b0c22'); }); }
    c.restore();
  }
  /* ---------- 깃털: (x,y) = 아래 끝(깃대) ---------- */
  function feather(c, x, y, k, a, alpha) {
    c.save(); c.translate(x, y); c.rotate(a || 0); c.scale(k || 1, k || 1); if (alpha != null) c.globalAlpha = alpha;
    var g = lg(c, -22, 0, 22, 0, [[0, '#8fd3ff'], [.5, '#f4fbff'], [1, '#6fb6ea']]);
    c.fillStyle = g; c.beginPath(); c.moveTo(0, -12); c.bezierCurveTo(-26, -24, -30, -62, -8, -92); c.quadraticCurveTo(0, -102, 4, -104);
    c.bezierCurveTo(22, -82, 30, -52, 16, -28); c.quadraticCurveTo(10, -18, 0, -12); c.fill();
    c.strokeStyle = 'rgba(30,90,140,.55)'; c.lineWidth = 1.4;
    for (var i = 0; i < 7; i++) { var yy = -24 - i * 10; c.beginPath(); c.moveTo(0, yy); c.quadraticCurveTo(-10, yy - 6, -21 + i * 1.6, yy - 14); c.stroke(); c.beginPath(); c.moveTo(1, yy); c.quadraticCurveTo(11, yy - 6, 20 - i * 2, yy - 13); c.stroke(); }
    ln(c, 0, 0, 3, -96, '#c78d3a', 2.6); c.restore();
  }

  /* ================= 실험 1: 낙하 관의 공기 빼기 ================= */
  function createTube() {
    var H = 1.5, TOP = 118, BOT = 518, PX = (BOT - TOP) / H, SLOW = .25, SL = { x0: 90, x1: 640, y: 668 }, GO = { x: 760, y: 610, w: 340, h: 112 };
    var XB = 250, XF = 410, S, out = [], seen = {};
    var dots = [], i; for (i = 0; i < 150; i++) dots.push([(Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1), (Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1), (Math.abs(Math.sin(i*39.3468+2.7)*31415.9265)%1)]);
    function reset() { S = { air: 1, t: 0, phase: 0, b: { y: 0, v: 0, t: 0, g: [] }, f: { y: 0, v: 0, t: 0, g: [] }, drag: false, clock: 0 }; }
    function hard() { reset(); seen = {}; }
    reset();
    function sx() { return SL.x0 + (1 - S.air) * (SL.x1 - SL.x0); }
    function fall(o, k, dt) {
      if (o.y >= H) return;
      var h = 1 / 2000, n = Math.round(dt / h), j;
      for (j = 0; j < n; j++) {
        o.v += (G - k * S.air * o.v * o.v) * h; o.y += o.v * h; o.t += h;
        if (o.t >= o.g.length * .1) o.g.push(o.y);
        if (o.y >= H) { o.y = H; break; }
      }
    }
    function done() {
      var pct = Math.round(S.air * 100), d = S.f.t - S.b.t;
      if (pct === 0) seen.vac = 1; if (pct >= 50) seen.air = 1;
      out.push('<b style="color:#d97706">' + (pct === 0 ? '진공 (공기 0 %)' : '공기 ' + pct + ' %') + '</b> 쇠공 ' + S.b.t.toFixed(2) + '초 · 깃털 ' + S.f.t.toFixed(2) + '초 → <b>' + (d < .03 ? '동시에 도달했어요' : '깃털이 늦게 도달했어요') + '</b>');
    }
    return {
      reset: hard,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(GO, x, y)) { if (S.phase === 0) S.phase = 1; else if (S.phase === 2) { var a = S.air; reset(); S.air = a; } return false; }
        if (y > SL.y - 56 && x > SL.x0 - 50 && x < SL.x1 + 50) { if (S.phase === 1) return false; if (S.phase === 2) reset(); S.drag = true; this.move(x, y); return true; }
        return false;
      },
      move: function (x) { if (S.drag) { var f = Math.max(0, Math.min(1, (x - SL.x0) / (SL.x1 - SL.x0))); S.air = Math.round((1 - f) * 20) / 20; } },
      up: function () { S.drag = false; },
      step: function (dt) {
        S.clock += dt;
        if (S.phase !== 1) return;
        var d = dt * SLOW; S.t += d; fall(S.b, .006125, d); fall(S.f, 9.8, d);
        if (S.b.y >= H && S.f.y >= H) { S.phase = 2; done(); }
      },
      draw: function (c) {
        c.fillStyle = lg(c, 0, 0, 0, 586, [[0, '#12233b'], [1, '#22395a']]); c.fillRect(0, 0, 1120, 760);
        /* 관 */
        var L = 150, R = 510;
        box(c, L, 40, R - L, 540, 60, 'rgba(150,200,240,.10)', '#cfe9ff', 5);
        ln(c, L + 26, 110, L + 26, 500, 'rgba(255,255,255,.35)', 9);
        var n = Math.round(dots.length * S.air);
        for (var i = 0; i < n; i++) { var p = dots[i]; disc(c, L + 20 + p[0] * (R - L - 40) + Math.sin(S.clock * 2 + p[2] * 9) * 6, 80 + p[1] * 480 + Math.cos(S.clock * 2.3 + p[2] * 7) * 6, 4, 'rgba(190,220,255,.6)'); }
        box(c, L + 20, BOT, R - L - 40, 14, 5, '#8b96a8');
        /* 흔적(0.1초마다) */
        S.b.g.forEach(function (yy) { ball(c, XB, TOP - 22 + yy * PX, 22, 'steel', .2); });
        S.f.g.forEach(function (yy, j) { if (j % 2 === 0 || S.f.g.length < 9) feather(c, XF, TOP + yy * PX, .56, .35, .2); });
        ball(c, XB, TOP - 22 + S.b.y * PX, 22, 'steel');
        feather(c, XF, TOP + S.f.y * PX, .56, .35 + (S.f.y > 0 && S.f.y < H ? Math.sin(S.f.t * 9) * .3 * S.air : 0));
        if (S.phase === 0) { box(c, L + 40, TOP + 3, 120, 9, 3, '#e8533a'); box(c, R - 160, TOP + 3, 120, 9, 3, '#e8533a'); }
        T(c, '쇠공', XB, 568, '#fff', 26, 'center', 900); T(c, '깃털', XF, 568, '#fff', 26, 'center', 900);
        /* 오른쪽 */
        box(c, 560, 40, 540, 190, 14, 'rgba(5,10,18,.85)', '#8ea6c4');
        T(c, '관 속 공기', 830, 88, '#cfe0ff', 30, 'center', 800);
        T(c, Math.round(S.air * 100) + ' %', 830, 165, '#fff', 66, 'center', 900);
        T(c, S.air === 0 ? '진공 (공기가 없음)' : '점 = 공기 (모형)', 830, 210, S.air === 0 ? '#ffd60a' : '#8ea6c4', 26, 'center', 800);
        box(c, 560, 250, 540, 190, 14, 'rgba(5,10,18,.85)', '#8ea6c4');
        T(c, '걸린 시간', 830, 296, '#cfe0ff', 30, 'center', 800);
        T(c, '쇠공  ' + (S.phase ? S.b.t.toFixed(2) : '—') + ' 초', 830, 355, '#fff', 40, 'center', 900);
        T(c, '깃털  ' + (S.phase ? S.f.t.toFixed(2) : '—') + ' 초', 830, 415, '#9fd3ff', 40, 'center', 900);
        T(c, '관 높이 1.5 m · 4배 느리게 보기', 830, 488, '#8ea6c4', 26, 'center', 800);
        T(c, '흐린 그림 = 일정한 시간 간격', 830, 528, '#8ea6c4', 26, 'center', 800);
        box(c, 0, 590, 1120, 170, 0, 'rgba(8,14,28,.96)');
        T(c, '손잡이를 오른쪽으로 끌면 공기를 빼요', 365, 626, '#cfe0ff', 28, 'center', 800, 660);
        ln(c, SL.x0, SL.y, SL.x1, SL.y, '#5c6f8f', 12);
        T(c, '공기 100 %', SL.x0, 730, '#fff', 28, 'center', 900); T(c, '0 %', SL.x1, 730, '#fff', 28, 'center', 900);
        disc(c, sx(), SL.y, 30, '#64d2ff'); T(c, '↔', sx(), SL.y + 11, '#06243a', 32, 'center', 900);
        btn(c, GO, S.phase === 0 ? '▼ 동시에 떨어뜨리기' : S.phase === 1 ? '떨어지는 중…' : '다시 위로 올리기', S.phase === 1 ? '#2c3a4e' : '#c2410c', S.phase !== 1, 32);
      }
    };
  }

  /* ================= 실험 2: 1초마다 위치 읽기 ================= */
  var OBJ = [{ n: '볼링공', m: '5 kg', k: 'bowl', r: 30 }, { n: '쇠구슬', m: '260 g', k: 'steel', r: 21 }, { n: '탁구공', m: '2.7 g', k: 'ping', r: 21 }];
  function createDrop() {
    var Y0 = 60, PM = 11, SL = { x0: 70, x1: 540, y: 668 }, PL = { x: 626, y: 612, w: 250, h: 112 }, GO = { x: 892, y: 612, w: 212, h: 112 };
    var OB = [0, 1, 2].map(function (i) { return { x: 790, y: 150 + i * 104, w: 310, h: 90 }; }), BX = 450;
    var S, out = [];
    function reset() { S = { o: (S && S.o) || 0, t: 0, m: 30, rec: {}, said: {}, drag: null, note: '', nt: 0, play: false, seen: 0 }; }
    reset();
    function pos(t) { return 4.9 * t * t; }
    function py(m) { return Y0 + m * PM; }
    function hx(t) { return SL.x0 + t / 3 * (SL.x1 - SL.x0); }
    function say(s) { S.note = s; S.nt = 3; }
    function key(t) { return S.o + '-' + t; }
    function record() {
      var t = Math.round(S.t);
      if (S.play) return say('공이 멈춘 뒤에 읽어요');
      if (Math.abs(S.t - t) > .001) return say('시간을 정확히 0, 1, 2, 3초에 맞춰요');
      var p = pos(t);
      if (Math.abs(S.m - p) > 1.3) return say('노란 선을 공의 가운데(흰 점선)에 맞춰요');
      if (S.rec[key(t)] != null) return say(t + '초는 이미 기록했어요. 시간을 바꿔요');
      S.rec[key(t)] = p; say('기록했어요');
      var tag = OBJ[S.o].n + ' ';
      out.push('<b style="color:#d97706">' + tag + t + '초</b> 떨어진 거리 <b>' + p.toFixed(1) + ' m</b>');
      for (var a = 0; a < 3; a++) if (S.rec[key(a)] != null && S.rec[key(a + 1)] != null && !S.said[key(a)]) {
        S.said[key(a)] = 1; var d = S.rec[key(a + 1)] - S.rec[key(a)];
        out.push(tag + a + '~' + (a + 1) + '초: ' + d.toFixed(1) + ' m 이동 → 구간 속력 <b>' + d.toFixed(1) + ' m/s</b>');
      }
    }
    return {
      reset: function () { S.o = 0; reset(); },
      info: function () { return { n: Object.keys(S.rec).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var i;
        for (i = 0; i < 3; i++) if (inb(OB[i], x, y)) { S.o = i; S.t = 0; S.seen = 0; S.play = false; return false; }
        if (inb(GO, x, y)) { record(); return false; }
        if (inb(PL, x, y)) { S.play = true; S.t = 0; S.seen = 0; S.nt = 0; return false; }
        if (y > SL.y - 56 && x > SL.x0 - 50 && x < SL.x1 + 50) { S.play = false; S.drag = 't'; this.move(x, y); return true; }
        if (y < 585 && x > 40 && x < 700 && Math.abs(y - py(S.m)) < 50) { S.drag = 'm'; S.off = y - py(S.m); return true; }
        return false;
      },
      move: function (x, y) {
        if (S.drag === 't') S.t = Math.round(Math.max(0, Math.min(3, (x - SL.x0) / (SL.x1 - SL.x0) * 3)) * 10) / 10;
        if (S.drag === 'm') S.m = Math.round(Math.max(0, Math.min(46, (y - S.off - Y0) / PM)) * 10) / 10;
      },
      up: function () { if (S.drag === 't' && Math.abs(S.t - Math.round(S.t)) <= .25) S.t = Math.round(S.t); S.drag = null; },
      step: function (dt) {
        if (S.nt > 0) S.nt -= dt;
        if (S.play) { S.t = Math.min(3, S.t + dt); S.seen = Math.max(S.seen, Math.floor(S.t + 1e-6)); if (S.t >= 3) { S.play = false; say('손잡이로 다시 보며 위치를 읽어요'); } }
      },
      draw: function (c) {
        c.fillStyle = lg(c, 0, 0, 0, 586, [[0, '#101f36'], [1, '#1d3350']]); c.fillRect(0, 0, 1120, 760);
        var o = OBJ[S.o], t, p = pos(S.t), m;
        box(c, BX - 90, 20, 180, 560, 24, 'rgba(150,200,240,.08)', '#cfe9ff', 4);
        /* 자 */
        box(c, 150, Y0 - 14, 92, 46 * PM + 28, 8, '#f4e7b8', '#7d6a2a', 3);
        for (m = 0; m <= 45; m++) { var yy = py(m); ln(c, 242 - (m % 5 ? 12 : 26), yy, 240, yy, '#4b3f14', m % 5 ? 1.5 : 3.5); if (m % 10 === 0) T(c, String(m), 188, yy + 9, '#2b2408', 26, 'center', 900); }
        T(c, '(m)', 196, 30, '#fff', 24, 'center', 800);
        for (t = 0; t <= S.seen; t++) if (t < S.t - .05) ball(c, BX, py(pos(t)), o.r, o.k, .28);
        ball(c, BX, py(p), o.r, o.k);
        ln(c, 250, py(p), BX - o.r - 4, py(p), '#fff', 3, [9, 8]);
        var my = py(S.m);
        ln(c, 100, my, 420, my, '#ffd60a', 5);
        disc(c, 92, my, 32, '#ffd60a'); T(c, '↕', 92, my + 12, '#14203a', 36, 'center', 900);
        box(c, 790, 20, 310, 68, 12, 'rgba(5,10,18,.92)', '#8ea6c4'); T(c, '시간 ' + S.t.toFixed(Math.abs(S.t - Math.round(S.t)) < .001 ? 0 : 1) + ' 초', 945, 66, '#fff', 36, 'center', 900);
        T(c, '떨어뜨릴 공 고르기', 945, 130, '#cfe0ff', 26, 'center', 800);
        OB.forEach(function (b, i) { btn(c, b, OBJ[i].n + ' ' + OBJ[i].m, S.o === i ? '#0a66c2' : '#1f3149', S.o === i, 30); });
        T(c, '아주 긴 진공 장치라고', 945, 500, '#8ea6c4', 24, 'center', 800); T(c, '상상한 모형 (약 45 m)', 945, 536, '#8ea6c4', 24, 'center', 800);
        box(c, 0, 586, 1120, 174, 0, 'rgba(8,14,28,.96)');
        T(c, S.nt > 0 ? S.note : '손잡이로 영상을 앞뒤로 돌려 봐요', 305, 626, S.nt > 0 ? '#ffd60a' : '#cfe0ff', 28, 'center', 800, 560);
        ln(c, SL.x0, SL.y, SL.x1, SL.y, '#5c6f8f', 12);
        for (t = 0; t <= 3; t++) { ln(c, hx(t), SL.y - 16, hx(t), SL.y + 16, '#8ea6c4', 4); T(c, t + '초', hx(t), 740, '#fff', 30, 'center', 900); }
        disc(c, hx(S.t), SL.y, 30, '#64d2ff'); T(c, '↔', hx(S.t), SL.y + 11, '#06243a', 32, 'center', 900);
        btn(c, PL, '▶ 가만히 놓기', '#0a66c2', false, 30);
        btn(c, GO, '기록하기', '#c2410c', true, 34);
      }
    };
  }

  /* ================= 실험 3: 점을 끌어 시간–속력 그래프 ================= */
  var SETS = [{ n: '쇠구슬', k: 'steel', t: [0, 1, 2, 3], d: ['0', '4.9', '19.6', '44.1'], v: [4.9, 14.7, 24.5], col: '#64d2ff' },
    { n: '탁구공', k: 'ping', t: [3, 4, 5, 6], d: ['44.1', '78.4', '122.5', '176.4'], v: [34.3, 44.1, 53.9], col: '#ffb45a' }];
  function createPlot() {
    var R = { x: 120, y: 290, w: 660, h: 370 }, YM = 58.8;
    var CB = [{ x: 838, y: 96, w: 262, h: 84 }, { x: 838, y: 192, w: 262, h: 84 }];
    var GO = { x: 830, y: 612, w: 270, h: 112 };
    var S, out = [];
    function reset() { S = { set: 0, pts: [[0, 0, 0], [0, 0, 0]], ok: [false, false], bad: [], drag: -1, note: '', good: false }; }
    reset();
    function X(t) { return R.x + t / 6 * R.w; }
    function Y(v) { return R.y + R.h - v / YM * R.h; }
    function mid(s, i) { return SETS[s].t[i] + .5; }
    function check() {
      var C = SETS[S.set], p = S.pts[S.set], bad = [];
      C.v.forEach(function (w, i) { if (Math.abs(p[i] - w) > .01) bad.push(i); });
      S.bad = bad;
      if (bad.length) { S.good = false; S.note = '✕ 표시한 점은 1초 동안 이동한 거리를 다시 구해 봐요'; return; }
      S.good = true; S.note = '맞았어요!';
      if (!S.ok[S.set]) { S.ok[S.set] = true; out.push('<b style="color:#d97706">' + C.n + '</b> 구간 속력 ' + C.v.join(', ') + ' m/s → 1초마다 <b>9.8 m/s</b>씩 증가해요'); }
    }
    return {
      reset: reset,
      info: function () { return { n: S.ok.filter(Boolean).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var i;
        for (i = 0; i < 2; i++) if (inb(CB[i], x, y)) { S.set = i; S.bad = []; S.note = ''; S.good = false; return false; }
        if (inb(GO, x, y)) { check(); return false; }
        for (i = 0; i < 3; i++) if (Math.abs(x - X(mid(S.set, i))) < 52 && y > R.y - 30 && y < R.y + R.h + 40) { if (S.ok[S.set]) return false; S.drag = i; this.move(x, y); return true; }
        return false;
      },
      move: function (x, y) { if (S.drag < 0) return; var v = (R.y + R.h - y) / R.h * YM; S.pts[S.set][S.drag] = Math.round(Math.max(0, Math.min(YM, Math.round(v / 4.9) * 4.9)) * 10) / 10; S.bad = []; S.note = ''; },
      up: function () { S.drag = -1; },
      step: function () { },
      draw: function (c) {
        c.fillStyle = '#0c1a2c'; c.fillRect(0, 0, 1120, 760);
        var C = SETS[S.set];
        box(c, 20, 20, 790, 176, 14, '#13263f', '#41587a');
        ln(c, 20, 108, 810, 108, '#41587a', 2); ln(c, 300, 20, 300, 196, '#41587a', 2);
        T(c, '시간 (s)', 160, 76, '#cfe0ff', 32, 'center', 900, 260); T(c, '떨어진 거리 (m)', 160, 164, C.col, 30, 'center', 900, 260);
        for (var t = 0; t < 4; t++) { T(c, String(C.t[t]), 364 + t * 127, 76, '#fff', 36, 'center', 900); T(c, C.d[t], 364 + t * 127, 164, '#fff', 34, 'center', 900, 118); }
        T(c, '표의 공', 969, 72, '#cfe0ff', 26, 'center', 800);
        CB.forEach(function (b, i) { btn(c, b, SETS[i].n, S.set === i ? '#0a66c2' : '#1f3149', S.set === i, 30); });
        M.graph(c, R, { xm: 6, ym: YM, xs: .5, xn: 1, ys: 4.9, yn: 9.8, xl: '시간 (s)', yl: '속력 (m/s)', px: 26, gap: 8 });
        if (S.ok[0] && S.ok[1]) ln(c, X(0), Y(0), X(6), Y(58.8), '#7cf29a', 6);
        [0, 1].forEach(function (s) {
          var K = SETS[s], cur = s === S.set, done = S.ok[s];
          if (!cur && !done) return;
          if (done) K.v.forEach(function (w, i) { disc(c, X(mid(s, i)), Y(w), 12, K.col); });
          if (done && !(S.ok[0] && S.ok[1])) ln(c, X(K.t[0] + .5), Y(K.v[0]), X(K.t[0] + 2.5), Y(K.v[2]), K.col, 5);
          if (done) T(c, K.n, X(K.t[0] + 1.5) + 24, Y(K.v[1]) + 36, K.col, 28, 'left', 900);
          if (cur && !done) S.pts[s].forEach(function (v, i) {
            var x = X(mid(s, i)), y = Y(v), bad = S.bad.indexOf(i) >= 0;
            ln(c, x, R.y, x, R.y + R.h, 'rgba(255,214,10,.28)', 5, [6, 10]);
            disc(c, x, y, 23, '#ffd60a'); T(c, bad ? '✕' : '↕', x, y + 11, bad ? '#c4001a' : '#14203a', 32, 'center', 900);
            if (bad) { c.beginPath(); c.arc(x, y, 32, 0, TAU); c.strokeStyle = '#ff6b6b'; c.lineWidth = 5; c.stroke(); }
          });
        });
        T(c, '점은 각 1초 구간의 가운데에 찍어요', 450, 748, '#8ea6c4', 24, 'center', 800);
        box(c, 838, 300, 262, 290, 14, 'rgba(255,255,255,.07)');
        var msg = S.note || (S.ok[0] && S.ok[1] ? '두 공의 점이 한 직선 위에 놓여요' : '점을 위아래로 끌고 확인해요'), words = msg.split(' '), lines = [''], w;
        c.font = '800 28px "Pretendard Variable",Pretendard,sans-serif';
        for (w = 0; w < words.length; w++) { var tr = (lines[lines.length - 1] + ' ' + words[w]).trim(); if (c.measureText(tr).width > 220 && lines[lines.length - 1]) lines.push(words[w]); else lines[lines.length - 1] = tr; }
        lines.slice(0, 6).forEach(function (s, i) { T(c, s, 969, 350 + i * 38, S.good && S.note ? '#7cf29a' : S.bad.length ? '#ffb4a8' : '#fff', 28, 'center', 800, 244); });
        btn(c, GO, '확인하기', '#c2410c', true, 36);
      }
    };
  }

  window.MV3 = { ball: ball, feather: feather, arr: arr, createTube: createTube, createDrop: createDrop, createPlot: createPlot };
})();
