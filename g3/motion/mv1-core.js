/* 운동과 에너지 1차시 「속력이 일정한 물체의 운동」 · 그림 도구와 실험 (전역 MV1)
   MV1.createBelt  : 시간 손잡이로 컨베이어를 움직이고 노란 자를 가방 앞쪽 끝에 맞춰 위치 기록
   MV1.createPlot  : 점을 끌어 시간–이동 거리 · 시간–속력 그래프 만들기
   MV1.createDrive : 장난감 자동차를 끌어 5초 동안의 운동을 그래프 두 개로 기록
   과학 약속
   - 모두 한 방향 직선 운동이다. 뒤로 가지 않으므로 이동 거리는 줄지 않는다.
   - 컨베이어 위 가방은 벨트와 같은 속력, 바퀴·굴림대는 겉면 속력이 벨트(길)와 같게 돈다.
   - 구간 속력 = 구간 이동 거리 ÷ 걸린 시간. 속력 그래프의 점은 구간의 가운데에 찍는다.
   - 그래프는 원점·눈금·단위를 갖추고, 선은 학생이 조작한 뒤에만 그린다. 만든 수치는 예시다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185;
  var CAR1_IMG = new Image(); CAR1_IMG.src = '../../assets/img/car.png';   /* AI 일러스트: 장난감 자동차 */
  function T(c, s, x, y, col, px, al, wt, mw) {
    px = px || 28; c.textAlign = al || 'left'; c.textBaseline = 'alphabetic';
    function f() { c.font = (wt || 800) + ' ' + px + 'px "Pretendard Variable",Pretendard,system-ui,sans-serif'; }
    f(); if (mw) { var w = c.measureText(s).width; if (w > mw) { c.save(); c.translate(x, 0); c.scale(mw / w, 1); c.fillStyle = col || '#fff'; c.fillText(s, 0, y); c.restore(); return; } }
    c.fillStyle = col || '#fff'; c.fillText(s, x, y);
  }
  function box(c, x, y, w, h, r, fill, line, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = lw || 2.5; c.stroke(); } }
  function lg(c, x0, y0, x1, y1, st) { var g = c.createLinearGradient(x0, y0, x1, y1); st.forEach(function (s) { g.addColorStop(s[0], s[1]); }); return g; }
  function disc(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = fill; c.fill(); }
  function ln(c, x1, y1, x2, y2, col, w, dash) { c.save(); if (dash) c.setLineDash(dash); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.strokeStyle = col; c.lineWidth = w || 3; c.lineCap = 'round'; c.stroke(); c.restore(); }
  function head(c, x, y, a, s, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x, y); c.lineTo(x - Math.cos(a - .45) * s, y - Math.sin(a - .45) * s); c.lineTo(x - Math.cos(a + .45) * s, y - Math.sin(a + .45) * s); c.closePath(); c.fill(); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function btn(c, b, s, fill, on, px) { box(c, b.x, b.y, b.w, b.h, 16, fill, on ? '#ffd60a' : '#8ea6c4', on ? 4 : 2); T(c, s, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', px || 32, 'center', 900, b.w - 16); }
  function num(v) { return String(Math.round(v * 10) / 10); }

  /* ---------- 방(공항) 배경 ---------- */
  function hall(c, W, H, floorY) {
    c.fillStyle = lg(c, 0, 0, 0, floorY, [[0, '#12233b'], [1, '#243d5e']]); c.fillRect(0, 0, W, floorY);
    var i; for (i = 0; i < W; i += 224) {
      box(c, i + 18, 26, 188, floorY * .52, 10, lg(c, 0, 26, 0, floorY * .52, [[0, '#4a79ad'], [.6, '#8fb8dd'], [1, '#d5e6f2']]), '#1b2c46', 8);
      ln(c, i + 112, 30, i + 112, 22 + floorY * .52, '#1b2c46', 6);
      c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.moveTo(i + 40, 30); c.lineTo(i + 80, 30); c.lineTo(i + 38, 30 + floorY * .3); c.lineTo(i + 24, 30 + floorY * .3); c.fill();
    }
    c.fillStyle = lg(c, 0, floorY, 0, H, [[0, '#5b6675'], [1, '#232a35']]); c.fillRect(0, floorY, W, H - floorY);
  }
  /* ---------- 여행 가방: x = 앞쪽(오른쪽) 끝, y = 바닥 ---------- */
  function suitcase(c, x, y, k, alpha) {
    c.save(); c.translate(x, y); c.scale(k || 1, k || 1); if (alpha != null) c.globalAlpha = alpha;
    c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(-70, 1, 78, 7, 0, 0, TAU); c.fill();
    c.strokeStyle = '#2b303a'; c.lineWidth = 9; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-96, -150); c.lineTo(-96, -172); c.quadraticCurveTo(-96, -182, -84, -182); c.lineTo(-56, -182); c.quadraticCurveTo(-44, -182, -44, -172); c.lineTo(-44, -150); c.stroke();
    disc(c, -116, -9, 10, '#1b1f27'); disc(c, -24, -9, 10, '#1b1f27'); disc(c, -116, -9, 4, '#8b94a3'); disc(c, -24, -9, 4, '#8b94a3');
    box(c, -140, -154, 140, 138, 22, lg(c, -140, -154, 0, -16, [[0, '#ff8f70'], [.45, '#e8533a'], [1, '#a9301f']]), '#7d2114', 3);
    [-108, -70, -32].forEach(function (gx) { ln(c, gx, -138, gx, -32, 'rgba(120,28,14,.55)', 7); ln(c, gx - 4, -138, gx - 4, -32, 'rgba(255,190,170,.45)', 2.5); });
    box(c, -132, -148, 124, 14, 7, 'rgba(255,255,255,.22)');
    box(c, -88, -158, 36, 10, 5, '#3a404c');
    c.strokeStyle = '#d9dee8'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-56, -152); c.quadraticCurveTo(-40, -140, -40, -122); c.stroke();
    c.translate(-40, -112); c.rotate(.18); box(c, -13, -10, 26, 36, 5, '#fff3c4', '#8a7a3a', 2); ln(c, -7, 6, 7, 6, '#8a7a3a', 2); ln(c, -7, 14, 5, 14, '#8a7a3a', 2);
    c.restore();
  }
  /* ---------- 컨베이어: 윗면 y, off = 벨트가 움직인 거리(px) ---------- */
  function conveyor(c, x0, x1, y, off) {
    var i, R = 22, cy = y + 30;
    for (i = x0 + 80; i < x1; i += 300) { box(c, i, y + 46, 26, 66, 4, lg(c, i, 0, i + 26, 0, [[0, '#9aa5b5'], [1, '#4b5464']])); box(c, i - 14, y + 108, 54, 10, 4, '#333b48'); }
    box(c, x0, y + 8, x1 - x0, 46, 23, '#20252e');
    for (i = x0 + R + 4; i <= x1 - R; i += (x1 - x0 - 2 * R - 8) / 8) {
      disc(c, i, cy, R - 4, lg(c, i - R, cy - R, i + R, cy + R, [[0, '#c9d2de'], [1, '#59616f']])); c.save(); c.translate(i, cy); c.rotate(off / (R - 4));
      ln(c, -13, 0, 13, 0, '#333b48', 3); ln(c, 0, -13, 0, 13, '#333b48', 3); c.restore(); disc(c, i, cy, 4, '#20252e');
    }
    box(c, x0, y, x1 - x0, 12, 6, lg(c, 0, y, 0, y + 12, [[0, '#59616f'], [1, '#1a1e26']]));
    c.save(); c.beginPath(); c.rect(x0 + 4, y, x1 - x0 - 8, 12); c.clip();
    for (i = x0 - 60 + ((off % 46) + 46) % 46; i < x1 + 20; i += 46) ln(c, i, y + 1, i - 5, y + 11, 'rgba(190,200,215,.55)', 3);
    c.restore();
  }
  /* ---------- 장난감 자동차: x = 앞 범퍼, y = 바닥, d = 굴러간 거리(px) ---------- */
  function car(c, x, y, k, d, col) {
    k = k || 1; col = col || ['#7fd0ff', '#1e86d6', '#0d5596'];
    if (CAR1_IMG.complete && CAR1_IMG.naturalWidth) {
      var cw = 144 * k, ch = cw * CAR1_IMG.naturalHeight / CAR1_IMG.naturalWidth;
      c.fillStyle = 'rgba(0,0,0,.32)'; c.beginPath(); c.ellipse(x - cw * .5, y + 1, cw * .5, 6 * k, 0, 0, TAU); c.fill();
      c.drawImage(CAR1_IMG, x - cw + 1 * k, y - ch + 2 * k, cw, ch);
      return;
    }
    c.save(); c.translate(x, y); c.scale(k, k);
    c.fillStyle = 'rgba(0,0,0,.32)'; c.beginPath(); c.ellipse(-70, 1, 76, 6, 0, 0, TAU); c.fill();
    var g = lg(c, 0, -86, 0, -14, [[0, col[0]], [.5, col[1]], [1, col[2]]]);
    c.fillStyle = g; c.beginPath(); c.moveTo(-138, -20); c.bezierCurveTo(-142, -44, -134, -52, -118, -54); c.bezierCurveTo(-106, -80, -92, -86, -68, -86); c.bezierCurveTo(-46, -86, -34, -74, -24, -56); c.bezierCurveTo(-8, -54, 0, -46, 0, -34); c.bezierCurveTo(1, -22, -3, -18, -10, -18); c.lineTo(-132, -18); c.quadraticCurveTo(-137, -18, -138, -20); c.fill();
    c.fillStyle = lg(c, 0, -80, 0, -56, [[0, '#eefaff'], [1, '#7fa9cc']]);
    c.beginPath(); c.moveTo(-106, -56); c.bezierCurveTo(-98, -74, -88, -78, -74, -78); c.lineTo(-74, -56); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(-66, -78); c.bezierCurveTo(-52, -78, -42, -70, -34, -56); c.lineTo(-66, -56); c.closePath(); c.fill();
    ln(c, -130, -48, -14, -46, 'rgba(255,255,255,.45)', 3);
    disc(c, -5, -38, 4.5, '#fff3a6'); box(c, -138, -42, 6, 12, 2, '#d63b2f');
    [-108, -30].forEach(function (wx) {
      disc(c, wx, -18, 22, col[2]); disc(c, wx, -18, 18, '#191c22'); disc(c, wx, -18, 10, lg(c, wx - 10, -28, wx + 10, -8, [[0, '#f0f3f8'], [1, '#7a8292']]));
      c.save(); c.translate(wx, -18); c.rotate((d || 0) / (18 * k)); for (var j = 0; j < 3; j++) { c.rotate(TAU / 3); ln(c, 0, 0, 9, 0, '#3b414d', 2.5); } c.restore();
    });
    c.restore();
  }
  function domino(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k || 1, k || 1);
    c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(2, 1, 17, 4, 0, 0, TAU); c.fill();
    c.fillStyle = '#b9b29c'; c.beginPath(); c.moveTo(8, -62); c.lineTo(15, -66); c.lineTo(15, -4); c.lineTo(8, 0); c.fill();
    box(c, -10, -62, 18, 62, 3, lg(c, -10, 0, 8, 0, [[0, '#fffdf4'], [1, '#e8e0c8']]), '#8c846e', 1.5);
    ln(c, -7, -31, 5, -31, '#4b463a', 2); [[-1, -47], [-4, -18], [3, -12]].forEach(function (p) { disc(c, p[0], p[1], 3, '#2b2822'); });
    c.restore();
  }
  /* ---------- 그래프: r = {x,y,w,h} 가 그래프 안쪽. o = {xm,ym,xs,ys,xl,yl,xn,yn,px} ---------- */
  function graph(c, r, o) {
    var px = o.px || 26;
    function X(t) { return r.x + t / o.xm * r.w; }
    function Y(v) { return r.y + r.h - v / o.ym * r.h; }
    var v, gap = o.gap || 0;
    for (v = o.xs; v <= o.xm + 1e-6; v += o.xs) ln(c, X(v), r.y, X(v), r.y + r.h, 'rgba(160,190,225,.22)', 2);
    for (v = o.ys; v <= o.ym + 1e-6; v += o.ys) ln(c, r.x, Y(v), r.x + r.w, Y(v), 'rgba(160,190,225,.22)', 2);
    ln(c, r.x, r.y + r.h, r.x + r.w + 24, r.y + r.h, '#e8f0ff', 4); head(c, r.x + r.w + 36, r.y + r.h, 0, 16, '#e8f0ff');
    ln(c, r.x, r.y + r.h, r.x, r.y - 16, '#e8f0ff', 4); head(c, r.x, r.y - 28, -1.5708, 16, '#e8f0ff');
    for (v = o.xn || o.xs; v <= o.xm + 1e-6; v += o.xn || o.xs) T(c, num(v), X(v), r.y + r.h + px + 6 + gap, '#fff', px, 'center', 800);
    for (v = o.yn || o.ys; v <= o.ym + 1e-6; v += o.yn || o.ys) T(c, num(v), r.x - 12, Y(v) + px * .36, '#fff', px, 'right', 800);
    T(c, '0', r.x - 12, r.y + r.h + px + 6 + gap, '#fff', px, 'right', 800);
    T(c, o.xl, r.x + r.w + 30, r.y + r.h + px * 2 + 12 + gap, '#cfe0ff', px, 'right', 800);
    T(c, o.yl, r.x - 40, r.y - 46, '#cfe0ff', px, 'left', 800);
    return { X: X, Y: Y };
  }

  /* ================= 실험 1: 컨베이어 가방 ================= */
  function createBelt() {
    var V = .4, X0 = 200, U = 340, BY = 372, SL = { x0: 90, x1: 790, y: 668 }, GO = { x: 884, y: 610, w: 214, h: 112 };
    var S, out = [];
    function reset() { S = { t: 0, m: 2.4, rec: {}, said: {}, drag: null, note: '', nt: 0 }; }
    reset();
    function xm(m) { return X0 + m * U; }
    function hx(t) { return SL.x0 + t / 5 * (SL.x1 - SL.x0); }
    function say(s) { S.note = s; S.nt = 3; }
    function record() {
      var t = Math.round(S.t);
      if (Math.abs(S.t - t) > .001) return say('시간 손잡이를 정확히 0, 1, 2 … 초에 맞춰요');
      var p = V * t;
      if (Math.abs(S.m - p) > .05) return say('노란 선을 가방의 앞쪽 끝(흰 점선)에 맞춰요');
      if (S.rec[t] != null) return say(t + '초는 이미 기록했어요. 시간을 바꿔요');
      S.rec[t] = p; say('기록했어요');
      out.push('<b style="color:#d97706">' + t + '초</b> 가방의 위치 <b>' + p.toFixed(1) + ' m</b>');
      for (var a = 0; a < 5; a++) if (S.rec[a] != null && S.rec[a + 1] != null && !S.said[a]) {
        S.said[a] = 1; var d = S.rec[a + 1] - S.rec[a];
        out.push(a + '~' + (a + 1) + '초 구간: 이동 거리 ' + d.toFixed(1) + ' m → ' + d.toFixed(1) + ' m ÷ 1 s = <b>' + d.toFixed(1) + ' m/s</b>');
      }
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(S.rec).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(GO, x, y)) { record(); return false; }
        if (y > SL.y - 56 && x > SL.x0 - 50 && x < SL.x1 + 50) { S.drag = 't'; this.move(x, y); return true; }
        if (y > 90 && y < 560 && Math.abs(x - xm(S.m)) < 70) { S.drag = 'm'; this.move(x, y); return true; }
        return false;
      },
      move: function (x) {
        if (S.drag === 't') S.t = Math.round(Math.max(0, Math.min(5, (x - SL.x0) / (SL.x1 - SL.x0) * 5)) * 10) / 10;
        if (S.drag === 'm') S.m = Math.round(Math.max(0, Math.min(2.4, (x - X0) / U)) * 10) / 10;
      },
      up: function () { if (S.drag === 't' && Math.abs(S.t - Math.round(S.t)) <= .25) S.t = Math.round(S.t); S.drag = null; },
      step: function (dt) { if (S.nt > 0) S.nt -= dt; },
      draw: function (c) {
        hall(c, 1120, 760, 470);
        var front = xm(V * S.t), t;
        conveyor(c, 30, 1090, BY, V * S.t * U);
        for (t = 0; t <= 5; t++) if (S.rec[t] != null) { suitcase(c, xm(S.rec[t]), BY, 1, .22); }
        suitcase(c, front, BY, 1);
        ln(c, front, BY - 196, front, BY + 6, '#fff', 3, [9, 8]);
        /* 줄자 */
        box(c, X0 - 34, 494, 2.4 * U + 68, 70, 10, '#f4e7b8', '#7d6a2a', 3);
        for (var i = 0; i <= 24; i++) { var rx = xm(i / 10); ln(c, rx, 496, rx, 496 + (i % 2 ? 12 : 24), '#4b3f14', i % 2 ? 2 : 3.5); if (i % 2 === 0) T(c, (i / 10).toFixed(1), rx, 553, '#2b2408', 26, 'center', 800); }
        T(c, 'm', X0 + 2.4 * U + 54, 545, '#fff', 30, 'left', 800);
        /* 노란 자 */
        var mx = xm(S.m);
        ln(c, mx, 118, mx, 494, '#ffd60a', 6);
        disc(c, mx, 118, 32, '#ffd60a'); T(c, '↔', mx, 129, '#14203a', 34, 'center', 900);
        for (t = 0; t <= 5; t++) if (S.rec[t] != null) { disc(c, xm(S.rec[t]), 478, 10, '#ff9f0a'); }
        box(c, 16, 14, 250, 62, 12, 'rgba(5,10,18,.92)', '#8ea6c4'); T(c, '시간 ' + S.t.toFixed(Math.abs(S.t - Math.round(S.t)) < .001 ? 0 : 1) + ' 초', 141, 57, '#fff', 36, 'center', 900);
        box(c, 0, 586, 1120, 174, 0, 'rgba(8,14,28,.96)');
        T(c, S.nt > 0 ? S.note : '시간 손잡이를 끌면 벨트가 움직여요', 440, 626, S.nt > 0 ? '#ffd60a' : '#cfe0ff', 28, 'center', 800, 820);
        ln(c, SL.x0, SL.y, SL.x1, SL.y, '#5c6f8f', 12);
        for (t = 0; t <= 5; t++) { ln(c, hx(t), SL.y - 16, hx(t), SL.y + 16, '#8ea6c4', 4); T(c, t + '초', hx(t), 740, '#fff', 30, 'center', 900); }
        disc(c, hx(S.t), SL.y, 30, '#64d2ff'); T(c, '↔', hx(S.t), SL.y + 11, '#06243a', 32, 'center', 900);
        btn(c, GO, '기록하기', '#c2410c', true, 34);
      }
    };
  }

  /* ================= 실험 2: 점을 끌어 그래프 만들기 ================= */
  var CARTS = [{ n: '수레 가', d: [0, 2, 4, 6, 8], v: 2, col: '#64d2ff' }, { n: '수레 나', d: [0, 1, 2, 3, 4], v: 1, col: '#ff9ac2' }];
  function createPlot() {
    var R = { x: 110, y: 300, w: 640, h: 354 };
    var CB = [{ x: 830, y: 40, w: 130, h: 76 }, { x: 970, y: 40, w: 130, h: 76 }];
    var KB = [{ x: 830, y: 250, w: 270, h: 84 }, { x: 830, y: 346, w: 270, h: 84 }];
    var GO = { x: 830, y: 612, w: 270, h: 112 };
    var S, out = [];
    function reset() { S = { cart: 0, kind: 0, pts: {}, ok: {}, bad: [], drag: -1, note: '', good: false }; }
    reset();
    function key() { return S.cart + '-' + S.kind; }
    function ts() { return S.kind ? [.5, 1.5, 2.5, 3.5] : [1, 2, 3, 4]; }
    function ym() { return S.kind ? 4 : 10; }
    function pts() { return S.pts[key()] || (S.pts[key()] = [0, 0, 0, 0]); }
    function X(t) { return R.x + t / 4 * R.w; }
    function Y(v) { return R.y + R.h - v / ym() * R.h; }
    function check() {
      var C = CARTS[S.cart], p = pts(), T0 = ts(), bad = [];
      T0.forEach(function (t, i) { var want = S.kind ? C.v : C.d[t]; if (Math.abs(p[i] - want) > .01) bad.push(i); });
      S.bad = bad;
      if (bad.length) { S.good = false; S.note = '✕ 표시한 점을 표와 다시 비교해요' + (S.kind ? ' (1초마다 간 거리)' : ''); return; }
      S.good = true; S.note = '맞았어요!';
      if (!S.ok[key()]) {
        S.ok[key()] = 1;
        out.push('<b style="color:#d97706">' + C.n + ' · ' + (S.kind ? '시간–속력' : '시간–이동 거리') + '</b> ' +
          (S.kind ? '→ 시간축에 <b>나란한 직선</b> (' + C.v + ' m/s)' : '→ 원점을 지나는 <b>비스듬한 직선</b> (1초에 ' + C.v + ' m씩)'));
      }
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(S.ok).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var i;
        for (i = 0; i < 2; i++) if (inb(CB[i], x, y)) { S.cart = i; S.bad = []; S.note = ''; return false; }
        for (i = 0; i < 2; i++) if (inb(KB[i], x, y)) { S.kind = i; S.bad = []; S.note = ''; return false; }
        if (inb(GO, x, y)) { check(); return false; }
        var T0 = ts();
        for (i = 0; i < 4; i++) if (Math.abs(x - X(T0[i])) < (S.kind ? 66 : 70) && y > R.y - 30 && y < R.y + R.h + 40) { if (S.ok[key()]) return false; S.drag = i; this.move(x, y); return true; }
        return false;
      },
      move: function (x, y) {
        if (S.drag < 0) return; var st = S.kind ? .5 : 1, v = (R.y + R.h - y) / R.h * ym();
        pts()[S.drag] = Math.max(0, Math.min(ym(), Math.round(v / st) * st)); S.bad = []; S.note = '';
      },
      up: function () { S.drag = -1; },
      step: function () { },
      draw: function (c) {
        c.fillStyle = '#0c1a2c'; c.fillRect(0, 0, 1120, 760);
        var C = CARTS[S.cart];
        /* 표 */
        box(c, 20, 20, 780, 176, 14, '#13263f', '#41587a');
        ln(c, 20, 108, 800, 108, '#41587a', 2); ln(c, 290, 20, 290, 196, '#41587a', 2);
        T(c, '시간 (s)', 155, 76, '#cfe0ff', 32, 'center', 900, 250); T(c, C.n + ' 이동 거리 (m)', 155, 164, C.col, 30, 'center', 900, 250);
        for (var t = 0; t <= 4; t++) { T(c, String(t), 340 + t * 102, 76, '#fff', 36, 'center', 900); T(c, String(C.d[t]), 340 + t * 102, 164, '#fff', 36, 'center', 900); }
        T(c, '표의 수레', 965, 148, '#cfe0ff', 26, 'center', 800);
        CB.forEach(function (b, i) { btn(c, b, CARTS[i].n, S.cart === i ? '#0a66c2' : '#1f3149', S.cart === i, 30); });
        T(c, '그릴 그래프', 965, 230, '#cfe0ff', 26, 'center', 800);
        KB.forEach(function (b, i) { btn(c, b, i ? '시간–속력' : '시간–이동 거리', S.kind === i ? '#0a66c2' : '#1f3149', S.kind === i, 30); });
        graph(c, R, { xm: 4, ym: ym(), xs: S.kind ? .5 : 1, xn: 1, ys: S.kind ? .5 : 1, yn: S.kind ? 1 : 2, xl: '시간 (s)', yl: S.kind ? '속력 (m/s)' : '이동 거리 (m)', px: 28, gap: 14 });
        /* 먼저 맞힌 다른 수레의 선(견주기) */
        var o = (1 - S.cart) + '-' + S.kind;
        function line(cart, alpha) {
          var K = CARTS[cart]; c.save(); c.globalAlpha = alpha;
          if (S.kind) ln(c, X(0), Y(K.v), X(4), Y(K.v), K.col, 7); else ln(c, X(0), Y(0), X(4), Y(K.d[4]), K.col, 7);
          T(c, K.n.slice(-1), X(4) + 26, Y(S.kind ? K.v : K.d[4]) + 11, K.col, 32, 'center', 900); c.restore();
        }
        if (S.ok[o]) line(1 - S.cart, .55);
        if (S.ok[key()]) line(S.cart, 1);
        var p = S.ok[key()] ? ts().map(function (t2) { return S.kind ? C.v : C.d[t2]; }) : pts();
        if (!S.kind) disc(c, X(0), Y(0), 11, '#fff');
        ts().forEach(function (t2, i) {
          var x = X(t2), y = Y(p[i]), bad = S.bad.indexOf(i) >= 0;
          if (!S.ok[key()]) ln(c, x, R.y, x, R.y + R.h, 'rgba(255,214,10,.28)', 5, [6, 10]);
          disc(c, x, y, S.ok[key()] ? 13 : 24, S.ok[key()] ? C.col : '#ffd60a');
          if (!S.ok[key()]) T(c, bad ? '✕' : '↕', x, y + 11, bad ? '#c4001a' : '#14203a', 32, 'center', 900);
          if (bad) { c.beginPath(); c.arc(x, y, 33, 0, TAU); c.strokeStyle = '#ff6b6b'; c.lineWidth = 5; c.stroke(); }
        });
        if (S.kind) T(c, '점은 각 1초 구간의 가운데에 찍어요', 390, 746, '#8ea6c4', 24, 'center', 800);
        box(c, 830, 450, 270, 146, 14, 'rgba(255,255,255,.07)');
        var msg = S.note || '점을 위아래로 끌어 올린 뒤 확인해요', words = msg.split(' '), lines = [''], w;
        c.font = '800 28px "Pretendard Variable",Pretendard,sans-serif';
        for (w = 0; w < words.length; w++) { var tr = (lines[lines.length - 1] + ' ' + words[w]).trim(); if (c.measureText(tr).width > 230 && lines[lines.length - 1]) lines.push(words[w]); else lines[lines.length - 1] = tr; }
        lines.slice(0, 4).forEach(function (s, i) { T(c, s, 965, 488 + i * 34, S.good && S.note ? '#7cf29a' : S.bad.length ? '#ffb4a8' : '#fff', 28, 'center', 800, 250); });
        btn(c, GO, '확인하기', '#c2410c', true, 36);
      }
    };
  }

  /* ================= 실험 3: 자동차를 끌어 그래프 만들기 ================= */
  function createDrive() {
    var X0 = 175, U = 44, RY = 170, G1 = { x: 90, y: 340, w: 420, h: 330 }, G2 = { x: 660, y: 340, w: 400, h: 330 };
    var S, out = [], runs = 0, last = null;
    function reset() { S = { on: false, done: false, t: 0, d: 0, want: 0, s: [[0, 0]], iv: [], drag: false, off: 0 }; }
    function hardReset() { reset(); runs = 0; last = null; }
    reset();
    function at(t) { for (var i = 1; i < S.s.length; i++) if (S.s[i][0] >= t) { var a = S.s[i - 1], b = S.s[i]; return a[1] + (b[1] - a[1]) * ((t - a[0]) / ((b[0] - a[0]) || 1)); } return S.d; }
    function finishRun() {
      S.on = false; S.done = true; S.drag = false; runs++;
      var v = S.iv, mx = Math.max.apply(null, v), mn = Math.min.apply(null, v), mean = S.d / 5, say;
      if (mn < .2 && mx > 1) say = '멈춘 구간이 있어요: 이동 거리 선은 <b>평평</b>, 속력은 <b>0</b>';
      else if (mx - mn <= Math.max(.5, mean * .25)) say = '속력이 <b>거의 일정</b>: 이동 거리 선이 거의 곧은 직선';
      else say = '속력이 <b>변했어요</b>: 이동 거리 선이 휘어요';
      out.push('<b style="color:#d97706">' + runs + '번째</b> 1초마다 ' + v.map(function (a) { return a.toFixed(1); }).join(', ') + ' m/s<br>' + say);
      last = { s: S.s.slice() };
    }
    return {
      reset: hardReset,
      info: function () { return { n: runs }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.done) { if (inb({ x: 420, y: 6, w: 280, h: 72 }, x, y)) reset(); return false; }
        if (y > 60 && y < 220 && x > X0 + S.d * U - 190 && x < X0 + S.d * U + 70) { S.drag = true; S.off = x - (X0 + S.d * U); return true; }
        return false;
      },
      move: function (x) { if (!S.drag || S.done) return; var d = Math.max(0, Math.min(20, (x - S.off - X0) / U)); S.want = Math.max(S.want, d); if (!S.on && S.want > .1) S.on = true; },
      up: function () { S.drag = false; },
      step: function (dt) {
        if (!S.on) return;
        /* 손가락을 따라 앞으로만 */
        S.d += (S.want - S.d) * Math.min(1, dt * 14);
        S.t = Math.min(5, S.t + dt); S.s.push([S.t, S.d]);
        while (S.iv.length < 5 && S.t >= S.iv.length + 1 - 1e-6) { var k = S.iv.length; S.iv.push(at(k + 1) - at(k)); }
        if (S.t >= 5) finishRun();
      },
      draw: function (c) {
        c.fillStyle = '#0c1a2c'; c.fillRect(0, 0, 1120, 760);
        box(c, 16, 96, 1088, 130, 14, lg(c, 0, 96, 0, 226, [[0, '#1d3350'], [1, '#122238']]));
        c.fillStyle = '#4a5466'; c.fillRect(16, RY, 1088, 26); ln(c, 16, RY, 1104, RY, '#aeb9cc', 3);
        for (var i = 0; i <= 20; i++) { ln(c, X0 + i * U, RY + 2, X0 + i * U, RY + (i % 5 ? 12 : 24), '#fff', 3); if (i % 5 === 0) T(c, i + ' m', X0 + i * U, RY + 52, '#fff', 26, 'center', 800); }
        car(c, X0 + S.d * U, RY, 1, S.d * U);
        if (!S.on && !S.done) { T(c, '자동차를 잡고 오른쪽으로 끌어요 →', 700, 140, '#ffd60a', 30, 'center', 900); }
        box(c, 16, 16, 250, 66, 12, 'rgba(5,10,18,.95)', '#8ea6c4'); T(c, '시간 ' + S.t.toFixed(1) + ' 초', 141, 61, '#fff', 34, 'center', 900);
        if (S.done) btn(c, { x: 420, y: 6, w: 280, h: 72 }, '다시 달리기', '#0a66c2', true, 32);
        else T(c, S.on ? '5초 동안 기록 중' : '움직이면 시간이 가요', 560, 60, '#cfe0ff', 28, 'center', 800);
        var a = graph(c, G1, { xm: 5, ym: 20, xs: 1, ys: 5, xl: '시간 (s)', yl: '이동 거리 (m)', px: 26 });
        var top = S.iv.length ? Math.max(10, Math.ceil(Math.max.apply(null, S.iv) / 5) * 5) : 10;
        var b = graph(c, G2, { xm: 5, ym: top, xs: 1, ys: top / 5, xl: '시간 (s)', yl: '1초 구간 속력 (m/s)', px: 26 });
        function path(s, col, w, dash) { if (s.length < 2) return; c.save(); if (dash) c.setLineDash(dash); c.beginPath(); s.forEach(function (p, i) { var x = a.X(p[0]), y = a.Y(p[1]); if (i) c.lineTo(x, y); else c.moveTo(x, y); }); c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.stroke(); c.restore(); }
        if (last && !S.done) path(last.s, 'rgba(255,255,255,.35)', 4, [10, 8]);
        path(S.s, '#ffd60a', 7);
        S.iv.forEach(function (v, i) { var y = b.Y(v); ln(c, b.X(i) + 5, y, b.X(i + 1) - 5, y, '#64d2ff', 9); });
        if (last && !S.done) T(c, '흐린 점선 = 바로 앞 기록', 300, 750, '#8ea6c4', 24, 'center', 800);
      }
    };
  }

  window.MV1 = { T: T, box: box, lg: lg, disc: disc, ln: ln, head: head, hall: hall, suitcase: suitcase, conveyor: conveyor, car: car, domino: domino, graph: graph, createBelt: createBelt, createPlot: createPlot, createDrive: createDrive };
})();
