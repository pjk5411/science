/* 운동과 에너지 5차시 「중력에 대해서 한 일과 위치 에너지」 · 실험 (전역 MV5, 그림 도구는 mv1-core.js 의 MV1)
   MV5.createSense : 전자저울로 질량, 힘 센서로 힘을 재고 물체를 천천히 들어 올리기 (한 일 · 9.8×질량×높이)
   MV5.createStake : 추를 들어 올렸다 놓아 말뚝 박기 · 높이–위치 에너지 그래프
   MV5.createRef   : 책과 「0 m 면」(기준면)을 옮겨 가며 위치 에너지 구하기
   과학 약속
   - 천천히 일정한 속력으로 들어 올린다. 이때 위로 당기는 힘의 크기 = 중력의 크기 = 9.8 × 질량 (지구 표면 근처).
   - 위쪽 힘(노랑)과 중력(분홍)은 방향이 반대이고 길이가 같다.
   - 위치 에너지는 기준면에서 잰 높이로 구한다. 이 수업에서는 물체보다 아래(또는 같은 높이)의 면만 기준면으로 고른다.
   - 말뚝이 박힌 깊이는 위치 에너지에 비례하는 예시 모형이다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var M = window.MV1, T = M.T, box = M.box, lg = M.lg, disc = M.disc, ln = M.ln, head = M.head, TAU = 6.283185, G = 9.8;
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function btn(c, b, s, fill, on, px) { box(c, b.x, b.y, b.w, b.h, 16, fill, on ? '#ffd60a' : '#8ea6c4', on ? 4 : 2); T(c, s, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', px || 32, 'center', 900, b.w - 16); }
  function arr(c, x1, y1, x2, y2, col, w, dash) {
    var L = Math.hypot(x2 - x1, y2 - y1); if (L < 4) return;
    var a = Math.atan2(y2 - y1, x2 - x1), h = Math.min(L * .42, Math.max(14, w * 2.3));
    ln(c, x1, y1, x2 - Math.cos(a) * h * .8, y2 - Math.sin(a) * h * .8, col, w, dash); head(c, x2, y2, a, h * 1.1, col);
  }
  function f2(v) { return String(Math.round(v * 100) / 100); }

  /* ---------- 물건 셋: (x,y) = 아래 가운데 ---------- */
  function thing(c, kind, x, y) {
    c.save(); c.translate(x, y);
    if (kind === 0) { /* 필통 */
      box(c, -52, -46, 104, 46, 20, lg(c, 0, -46, 0, 0, [[0, '#7fe0c4'], [1, '#1c8f78']]), '#0e5a4b', 3);
      ln(c, -40, -30, 40, -30, '#e9fff8', 4, [7, 5]); disc(c, 42, -30, 6, '#ffd60a');
    } else if (kind === 1) { /* 물병 */
      c.fillStyle = lg(c, -34, 0, 34, 0, [[0, '#4aa8e8'], [.4, '#c9ecff'], [1, '#2a7fc4']]);
      c.beginPath(); c.moveTo(-34, -6); c.lineTo(-34, -70); c.quadraticCurveTo(-34, -88, -13, -94); c.lineTo(-13, -104); c.lineTo(13, -104); c.lineTo(13, -94); c.quadraticCurveTo(34, -88, 34, -70); c.lineTo(34, -6); c.quadraticCurveTo(34, 0, 28, 0); c.lineTo(-28, 0); c.quadraticCurveTo(-34, 0, -34, -6); c.fill();
      box(c, -15, -114, 30, 13, 4, '#1b4f86'); box(c, -34, -58, 68, 28, 0, 'rgba(255,255,255,.75)'); T(c, '물', 0, -37, '#14507f', 22, 'center', 900);
    } else { /* 사전 */
      box(c, -54, -92, 108, 92, 8, lg(c, -54, 0, 54, 0, [[0, '#8f2f4a'], [.2, '#c4496a'], [1, '#a53a57']]), '#5c1a2c', 3);
      box(c, -44, -10, 94, 8, 2, '#f2ead8'); ln(c, -40, -90, -40, -14, 'rgba(0,0,0,.35)', 3); box(c, -22, -72, 62, 30, 5, '#f4dfa0'); T(c, '사전', 9, -50, '#5c1a2c', 22, 'center', 900);
    }
    c.restore();
  }
  var OBJ = [{ n: '필통', m: .2, h: 46 }, { n: '물병', m: .5, h: 114 }, { n: '사전', m: 1, h: 92 }];

  /* ================= 실험 1: 질량·힘·높이를 재어 한 일 구하기 ================= */
  function createSense() {
    var TY = 600, HX = 690, B0 = 550, PX = 520, HMAX = .6, SC = { x: 440, y: TY - 34 }, SLOT = [82, 200, 312], GO = { x: 830, y: 632, w: 270, h: 108 };
    var S, out = [], seen = {};
    function reset() { S = { where: ['t', 't', 't'], h: 0, m: [0, 0, 0], drag: null, last: null, note: '' }; }
    reset();
    function on(w) { return S.where.indexOf(w); }
    function pos(i) {
      if (S.drag && S.drag.i === i) return [S.drag.x, S.drag.y];
      if (S.where[i] === 's') return [SC.x, SC.y];
      if (S.where[i] === 'h') return [HX, B0 - S.h * PX];
      return [SLOT[i], TY];
    }
    function hookY() { var i = on('h'); return (i >= 0 && !(S.drag && S.drag.i === i)) ? B0 - S.h * PX - OBJ[i].h - 16 : B0 - 130; }
    function record() {
      var i = on('h'); if (i < 0) { S.note = '먼저 물건을 힘 센서의 고리에 걸어요'; return; }
      if (!S.m[i]) { S.note = '먼저 전자저울로 ' + OBJ[i].n + '의 질량을 재요'; return; }
      var h = Math.round(S.h * 20) / 20; if (h <= 0) { S.note = '힘 센서를 위로 끌어 들어 올려요'; return; }
      var m = OBJ[i].m, F = G * m; S.last = { i: i, h: h }; seen[i + '-' + h] = 1; S.note = '';
      out.push('<b style="color:#d97706">' + OBJ[i].n + ' ' + h.toFixed(2) + ' m</b><br>한 일 ' + f2(F) + ' N × ' + h.toFixed(2) + ' m = <b>' + f2(F * h) + '&nbsp;J</b><br>9.8 × ' + f2(m) + ' kg × ' + h.toFixed(2) + ' m = <b>' + f2(G * m * h) + '&nbsp;J</b>');
    }
    return {
      reset: function () { reset(); seen = {}; },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(GO, x, y)) { record(); return false; }
        var i = on('h');
        if (i >= 0 && x > HX - 90 && x < HX + 90 && y > hookY() - 120 && y < B0 - S.h * PX + 30) { S.drag = { lift: true, y: y, h: S.h }; S.note = ''; return true; } /* 센서나 걸린 물건을 잡고 위로 끌면 함께 올라감 */
        for (var k = 0; k < 3; k++) { var p = pos(k); if (Math.abs(x - p[0]) < 66 && y > p[1] - OBJ[k].h - 26 && y < p[1] + 30) { S.drag = { i: k, x: p[0], y: p[1], dx: p[0] - x, dy: p[1] - y }; if (S.where[k] === 'h') S.h = 0; S.where[k] = 't'; S.note = ''; return true; } }
        return false;
      },
      move: function (x, y) {
        var d = S.drag; if (!d) return;
        if (d.lift && Math.abs(x - HX) > 150) { var j = on('h'); S.where[j] = 't'; S.h = 0; S.last = null; S.drag = { i: j, x: x, y: y + OBJ[j].h / 2, dx: 0, dy: OBJ[j].h / 2 }; return; } /* 옆으로 멀리 끌면 고리에서 뺌 */
        if (d.lift) { S.h = Math.max(0, Math.min(HMAX, d.h + (d.y - y) / PX)); S.last = null; }
        else { d.x = x + d.dx; d.y = y + d.dy; }
      },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null;
        if (d.lift) { S.h = Math.round(S.h * 20) / 20; return; }
        var i = d.i, cx = d.x, cy = d.y - OBJ[i].h / 2;
        if (Math.hypot(cx - SC.x, cy - (SC.y - 40)) < 110) { var o = on('s'); if (o >= 0) S.where[o] = 't'; S.where[i] = 's'; S.m[i] = 1; }
        else if (Math.abs(cx - HX) < 110 && cy > 250 && cy < 600) { var q = on('h'); if (q >= 0) S.where[q] = 't'; S.where[i] = 'h'; S.h = 0; S.last = null; }
      },
      step: function () { },
      draw: function (c) {
        M.hall(c, 1120, 760, TY);
        box(c, 20, TY, 500, 22, 6, lg(c, 0, TY, 0, TY + 22, [[0, '#d79a5b'], [1, '#9a6330']])); ln(c, 50, TY + 20, 50, 752, '#7a4f27', 18); ln(c, 494, TY + 20, 494, 752, '#7a4f27', 18);
        /* 전자저울 */
        box(c, SC.x - 76, SC.y, 152, 34, 10, lg(c, 0, SC.y, 0, TY, [[0, '#e6ebf3'], [1, '#8b95a8']]), '#4b5464', 2);
        box(c, SC.x - 56, SC.y + 6, 112, 24, 5, '#0d1b14');
        var si = on('s'); T(c, si >= 0 ? OBJ[si].m.toFixed(2) + ' kg' : '0.00 kg', SC.x, SC.y + 26, '#7cf29a', 20, 'center', 900);
        T(c, '전자저울', SC.x, TY + 56, '#fff', 28, 'center', 800);
        /* 받침대와 힘 센서 */
        ln(c, HX + 116, 176, HX + 116, TY + 40, '#8b95a8', 14); box(c, HX + 60, TY + 36, 112, 20, 6, '#4b5464');
        /* 높이 자: 처음 물건의 아래 끝이 0 */
        ln(c, 578, B0 - HMAX * PX, 578, B0, '#e8f0ff', 3);
        for (var k = 0; k <= 12; k++) { var gy = B0 - k * .05 * PX; ln(c, 578, gy, k % 2 ? 588 : 596, gy, '#e8f0ff', 3); if (k % 2 === 0) T(c, (k / 20).toFixed(1), 570, gy + 9, '#fff', 24, 'right', 800); }
        T(c, 'm', 578, B0 - HMAX * PX - 16, '#cfe0ff', 24, 'center', 800);
        ln(c, 596, B0, 800, B0, 'rgba(255,255,255,.55)', 3, [10, 8]);
        var hi = on('h'), hy = hookY(), sy = hy - 108;
        box(c, HX - 62, sy, 124, 76, 14, lg(c, HX - 62, 0, HX + 62, 0, [[0, '#ffd65a'], [1, '#d8920a']]), '#7a5200', 3);
        box(c, HX - 50, sy + 12, 100, 40, 6, '#0d1b14');
        T(c, hi >= 0 ? f2(G * OBJ[hi].m) + ' N' : '0 N', HX, sy + 42, '#7cf29a', 30, 'center', 900);
        T(c, '힘 센서', HX, sy + 70, '#3a2500', 18, 'center', 900);
        c.strokeStyle = '#d6dbe4'; c.lineWidth = 7; c.beginPath(); c.arc(HX, sy - 16, 17, 0, TAU); c.stroke();
        ln(c, HX, sy + 76, HX, hy - 6, '#d6dbe4', 5); c.beginPath(); c.arc(HX - 8, hy - 2, 9, -.2, 2.9); c.lineWidth = 5; c.stroke();
        for (k = 0; k < 3; k++) { var p = pos(k); thing(c, k, p[0], p[1]); if (p[1] === TY && !(S.drag && S.drag.i === k)) T(c, OBJ[k].n, p[0], TY + 56, '#fff', 28, 'center', 800); }
        if (hi >= 0) {
          var by = B0 - S.h * PX, L = 30 + G * OBJ[hi].m * 8, my = by - OBJ[hi].h / 2;
          var ty = by - OBJ[hi].h; /* 당기는 힘의 작용점 = 고리에 걸린 곳, 중력 = 물체 가운데. 옆에 그리고 점선으로 작용점을 잇는다 */
          ln(c, HX - 74, ty, HX, ty, '#ffd60a', 3, [6, 5]); disc(c, HX, ty, 6, '#fff'); ln(c, HX, my, HX + 74, my, '#ff7a6b', 3, [6, 5]); disc(c, HX, my, 6, '#fff');
          arr(c, HX - 74, ty, HX - 74, ty - L, '#ffd60a', 11); disc(c, HX - 74, ty, 7, '#fff');
          arr(c, HX + 74, my, HX + 74, my + L, '#ff7a6b', 11); disc(c, HX + 74, my, 7, '#fff');
        }
        /* 오른쪽 판 */
        box(c, 830, 176, 270, 148, 16, 'rgba(5,10,18,.9)', '#8ea6c4'); T(c, '들어 올린 높이', 965, 220, '#cfe0ff', 28, 'center', 800); T(c, hi >= 0 ? S.h.toFixed(2) + ' m' : '— m', 965, 292, '#fff', 56, 'center', 900);
        box(c, 830, 336, 270, 148, 16, 'rgba(5,10,18,.9)', '#8ea6c4'); T(c, '한 일', 965, 380, '#cfe0ff', 28, 'center', 800); T(c, S.last ? f2(G * OBJ[S.last.i].m * S.last.h) + ' J' : '? J', 965, 454, '#7cf29a', 56, 'center', 900);
        box(c, 830, 496, 270, 124, 16, 'rgba(5,10,18,.9)', '#8ea6c4'); T(c, '노랑: 당기는 힘', 965, 544, '#ffd60a', 26, 'center', 900, 250); T(c, '분홍: 중력', 965, 592, '#ff9a8c', 26, 'center', 900, 250);
        btn(c, GO, '기록하기', on('h') >= 0 && S.h > 0 ? '#c2410c' : '#2c3a4e', on('h') >= 0 && S.h > 0, 36);
        box(c, 20, 20, 780, 66, 14, 'rgba(5,10,18,.9)'); T(c, S.note || '물건을 끌어 저울에 올리고, 다음에 고리에 걸어요', 410, 64, S.note ? '#ffb4a8' : '#ffd60a', 30, 'center', 900, 750);
      }
    };
  }

  /* ================= 실험 2: 질량·높이를 바꿔 말뚝 박기 + 그래프 ================= */
  function createStake() {
    var PM = 150, TOPY = 440, GROUND = 540, X = 270, WW = 130, WH = 66, CM = 6;
    var SEL = [1, 2, 3].map(function (m, i) { return { x: 486 + i * 208, y: 626, w: 196, h: 108, v: m }; }), GO = { x: 30, y: 626, w: 420, h: 108 };
    var GR = { x: 570, y: 100, w: 500, h: 420 }, COL = { 1: '#64d2ff', 2: '#ffd60a', 3: '#ff9ac2' };
    var S, out = [], seen = {}, pts = [];
    function reset() { S = { m: (S && S.m) || 1, h: 0, phase: 0, t: 0, h0: 0, depth: 0, drag: null }; }
    reset();
    function fresh() { S.h = 0; S.phase = 0; S.depth = 0; }
    function gx(h) { return GR.x + h / 2 * GR.w; }
    function gy(e) { return GR.y + GR.h - e / 60 * GR.h; }
    function mark(c, m, x, y) {
      c.fillStyle = COL[m]; c.beginPath();
      if (m === 1) c.arc(x, y, 11, 0, TAU); else if (m === 2) { c.moveTo(x, y - 14); c.lineTo(x + 13, y + 9); c.lineTo(x - 13, y + 9); c.closePath(); } else c.rect(x - 11, y - 11, 22, 22);
      c.fill();
    }
    return {
      reset: function () { S = null; reset(); seen = {}; pts = []; },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.phase === 1 || S.phase === 2) return false;
        for (var i = 0; i < 3; i++) if (inb(SEL[i], x, y)) { S.m = SEL[i].v; fresh(); return false; }
        if (inb(GO, x, y)) { if (S.phase === 3) fresh(); else if (S.h >= .5) { S.phase = 1; S.h0 = S.h; S.t = 0; } return false; }
        var wy = TOPY - S.h * PM;
        if (S.phase === 0 && Math.abs(x - X) < 120 && y > wy - WH - 60 && y < wy + 40) { S.drag = { y: y, h: S.h }; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) S.h = Math.max(0, Math.min(2, S.drag.h + (S.drag.y - y) / PM)); },
      up: function () { if (!S.drag) return; S.drag = null; S.h = Math.round(S.h * 2) / 2; },
      step: function (dt) {
        if (S.phase === 1) { S.t += dt * .7; S.h = S.h0 - 4.9 * S.t * S.t; if (S.h <= 0) { S.h = 0; S.phase = 2; S.t = 0; } }
        else if (S.phase === 2) {
          var E = G * S.m * S.h0, D = E / 4; S.t += dt; S.depth = D * Math.min(1, S.t / .45);
          if (S.t >= .45) {
            S.phase = 3; var k = S.m + '-' + S.h0;
            if (!seen[k]) { seen[k] = 1; pts.push({ m: S.m, h: S.h0 }); }
            out.push('<b style="color:#d97706">' + S.m + ' kg · ' + S.h0.toFixed(1) + ' m</b> 위치 에너지 <b>' + f2(E) + '&nbsp;J</b> · 말뚝 ' + D.toFixed(1) + ' cm');
          }
        }
      },
      draw: function (c) {
        c.fillStyle = lg(c, 0, 0, 0, GROUND, [[0, '#1b4a7a'], [1, '#9ccbe6']]); c.fillRect(0, 0, 1120, GROUND);
        /* 말뚝 */
        var sy = TOPY + S.depth * CM, w = 44;
        c.fillStyle = lg(c, X - w / 2, 0, X + w / 2, 0, [[0, '#7a4f27'], [.4, '#c58c50'], [1, '#6a421f']]);
        c.beginPath(); c.moveTo(X - w / 2, sy); c.lineTo(X + w / 2, sy); c.lineTo(X + w / 2, sy + 190); c.lineTo(X, sy + 232); c.lineTo(X - w / 2, sy + 190); c.closePath(); c.fill(); box(c, X - 26, sy - 4, 52, 14, 4, '#59616f');
        c.fillStyle = lg(c, 0, GROUND, 0, 760, [[0, '#8a6a43'], [1, '#4a3520']]); c.globalAlpha = .93; c.fillRect(0, GROUND, 1120, 220); c.globalAlpha = 1; ln(c, 0, GROUND, 1120, GROUND, '#c9a472', 5);
        ln(c, X - 96, 70, X - 96, GROUND, '#59616f', 14); ln(c, X + 96, 70, X + 96, GROUND, '#59616f', 14); box(c, X - 114, 56, 228, 24, 8, '#39404d');
        ln(c, 110, TOPY - 2 * PM, 110, TOPY, '#fff', 3);
        for (var i = 0; i <= 4; i++) { var y0 = TOPY - i / 2 * PM; ln(c, 110, y0, i % 2 ? 122 : 134, y0, '#fff', 3); T(c, (i / 2).toFixed(1), 100, y0 + 10, '#fff', 28, 'right', 900); }
        T(c, 'm', 110, TOPY - 2 * PM - 18, '#fff', 26, 'center', 900);
        var y = TOPY - S.h * PM + (S.phase >= 2 ? S.depth * CM : 0);
        if (S.phase === 0) ln(c, X, 80, X, y - WH - 14, '#e8f0ff', 5);
        box(c, X - WW / 2, y - WH, WW, WH, 10, lg(c, X - WW / 2, 0, X + WW / 2, 0, [[0, '#8b95a8'], [.3, '#e2e8f2'], [.65, '#737d90'], [1, '#3f4756']]), '#272d38', 3);
        c.strokeStyle = '#c9d2de'; c.lineWidth = 7; c.beginPath(); c.arc(X, y - WH, 15, Math.PI, TAU); c.stroke();
        T(c, S.m + ' kg', X, y - WH / 2 + 11, '#10151f', 30, 'center', 900);
        if (S.phase === 0 && S.h === 0 && !S.drag) T(c, '추를 위로 끌어요', X, 590, '#ffd60a', 32, 'center', 900);
        /* 그래프 */
        box(c, 470, 20, 632, 582, 16, 'rgba(5,10,18,.92)', '#8ea6c4');
        T(c, '위치 에너지 (J)', 490, 62, '#fff', 28, 'left', 800);
        for (i = 1; i <= 4; i++) { ln(c, gx(i / 2), GR.y, gx(i / 2), GR.y + GR.h, 'rgba(160,190,225,.22)', 2); T(c, (i / 2).toFixed(1), gx(i / 2), GR.y + GR.h + 34, '#cfe0ff', 24, 'center', 800); }
        for (i = 1; i <= 6; i++) { ln(c, GR.x, gy(i * 10), GR.x + GR.w, gy(i * 10), 'rgba(160,190,225,.22)', 2); T(c, i * 10 + '', GR.x - 14, gy(i * 10) + 9, '#cfe0ff', 24, 'right', 800); }
        T(c, '0', GR.x - 14, GR.y + GR.h + 30, '#cfe0ff', 24, 'right', 800);
        ln(c, GR.x, GR.y - 10, GR.x, GR.y + GR.h, '#fff', 4); ln(c, GR.x, GR.y + GR.h, GR.x + GR.w + 14, GR.y + GR.h, '#fff', 4);
        T(c, '높이 (m)', GR.x + GR.w / 2, 590, '#fff', 26, 'center', 800);
        [1, 2, 3].forEach(function (m) {
          var a = pts.filter(function (p) { return p.m === m; });
          if (a.length >= 2) { var mh = Math.max.apply(null, a.map(function (p) { return p.h; })); ln(c, gx(0), gy(0), gx(mh), gy(G * m * mh), COL[m], 4, m === 1 ? null : m === 2 ? [14, 9] : [4, 8]); }
          a.forEach(function (p) { mark(c, m, gx(p.h), gy(G * m * p.h)); });
          if (a.length) { var k = m - 1; mark(c, m, 620, 134 + k * 42); T(c, m + ' kg', 644, 143 + k * 42, COL[m], 26, 'left', 900); }
        });
        box(c, 0, 608, 1120, 152, 0, 'rgba(8,14,28,.96)');
        btn(c, GO, S.phase === 3 ? '새 말뚝으로 다시' : S.phase ? '떨어지는 중…' : '추 놓기', S.phase === 3 || (!S.phase && S.h >= .5) ? '#c2410c' : '#2c3a4e', S.phase === 3 || (!S.phase && S.h >= .5), 36);
        SEL.forEach(function (b) { btn(c, b, '추 ' + b.v + ' kg', S.m === b.v ? '#0a66c2' : '#1f3149', S.m === b.v, 34); });
      }
    };
  }

  /* ================= 실험 3: 기준면 옮기기 ================= */
  function createRef() {
    var FY = 690, PM = 300, LV = [{ h: 0, n: '바닥' }, { h: .8, n: '책상 면' }, { h: 1.6, n: '선반' }], BX = [120, 390, 640], GO = { x: 810, y: 440, w: 290, h: 110 };
    var S, out = [], seen = {};
    function reset() { S = { b: 1, z: 0, drag: null, last: false, note: '' }; }
    reset();
    function ly(i) { return FY - LV[i].h * PM; }
    function near(y) { var k = 0; for (var i = 1; i < 3; i++) if (Math.abs(y - ly(i)) < Math.abs(y - ly(k))) k = i; return k; }
    function book(c, x, y) {
      box(c, x - 58, y - 46, 116, 46, 6, lg(c, 0, y - 46, 0, y, [[0, '#6f8ff0'], [1, '#2f49a8']]), '#1a2a66', 3);
      box(c, x - 48, y - 12, 100, 8, 2, '#f2ead8'); T(c, '책 1 kg', x, y - 20, '#fff', 24, 'center', 900);
    }
    return {
      reset: function () { reset(); seen = {}; },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(GO, x, y)) {
          var h = LV[S.b].h - LV[S.z].h; S.last = true; seen[S.b + '-' + S.z] = 1;
          out.push('<b style="color:#d97706">책: ' + LV[S.b].n + ' · 0 m: ' + LV[S.z].n + '</b><br>9.8 × 1 kg × ' + h.toFixed(1) + ' m = <b>' + f2(G * h) + '&nbsp;J</b>'); return false;
        }
        if (Math.abs(x - BX[S.b]) < 90 && y > ly(S.b) - 90 && y < ly(S.b) + 20) { S.drag = { k: 'b', x: x, y: y - 20 }; S.last = false; S.note = ''; return true; }
        if (x > 700 && x < 800 && Math.abs(y - ly(S.z)) < 60) { S.drag = { k: 'z', y: y }; S.last = false; S.note = ''; return true; }
        return false;
      },
      move: function (x, y) { var d = S.drag; if (!d) return; d.x = x; d.y = y; },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null;
        if (d.k === 'z') { var z = near(d.y); if (z > S.b) { z = S.b; S.note = '0 m 면은 책이 있는 곳까지만 올려요'; } S.z = z; }
        else { var k = 0; for (var i = 1; i < 3; i++) if (Math.hypot(d.x - BX[i], d.y - ly(i)) < Math.hypot(d.x - BX[k], d.y - ly(k))) k = i; S.b = k; if (S.z > k) { S.z = k; S.note = '0 m 면이 책이 있는 곳으로 내려왔어요'; } }
      },
      step: function () { },
      draw: function (c) {
        M.hall(c, 1120, 760, FY);
        /* 책상 */
        box(c, 290, ly(1), 200, 18, 5, lg(c, 0, ly(1), 0, ly(1) + 18, [[0, '#d79a5b'], [1, '#9a6330']])); ln(c, 308, ly(1) + 16, 308, FY, '#7a4f27', 14); ln(c, 472, ly(1) + 16, 472, FY, '#7a4f27', 14);
        /* 선반 */
        box(c, 540, ly(2), 200, 18, 5, lg(c, 0, ly(2), 0, ly(2) + 18, [[0, '#d79a5b'], [1, '#9a6330']])); ln(c, 560, ly(2) + 18, 596, ly(2) + 58, '#59616f', 9); ln(c, 720, ly(2) + 18, 684, ly(2) + 58, '#59616f', 9);
        /* 높이 표시: 바닥에서 잰 값 */
        ln(c, 250, FY, 250, ly(1), '#fff', 3); head(c, 250, ly(1), -1.5708, 16, '#fff'); head(c, 250, FY, 1.5708, 16, '#fff'); T(c, '0.8 m', 236, (FY + ly(1)) / 2 + 10, '#fff', 28, 'right', 900);
        ln(c, 520, ly(1), 520, ly(2), '#fff', 3); head(c, 520, ly(2), -1.5708, 16, '#fff'); head(c, 520, ly(1), 1.5708, 16, '#fff'); T(c, '0.8 m', 506, (ly(1) + ly(2)) / 2 + 10, '#fff', 28, 'right', 900);
        ln(c, 520, ly(1), 540, ly(1), '#fff', 2, [6, 6]);
        var zy = S.drag && S.drag.k === 'z' ? Math.max(ly(2), Math.min(FY, S.drag.y)) : ly(S.z);
        ln(c, 30, zy, 752, zy, '#7cf29a', 6, [18, 10]);
        box(c, 700, zy - 26, 96, 52, 12, '#12703c', '#7cf29a', 4); T(c, '0 m', 748, zy + 11, '#fff', 30, 'center', 900);
        var bx = BX[S.b], by = ly(S.b); if (S.drag && S.drag.k === 'b') { bx = S.drag.x; by = S.drag.y + 20; }
        book(c, bx, by);
        box(c, 20, 20, 760, 66, 14, 'rgba(5,10,18,.9)'); T(c, S.note || '책과 초록색 「0 m」 손잡이를 끌어 옮겨요', 400, 64, S.note ? '#ffb4a8' : '#ffd60a', 30, 'center', 900, 730);
        var h = LV[S.b].h - LV[S.z].h;
        box(c, 810, 20, 290, 170, 16, 'rgba(5,10,18,.9)', '#8ea6c4'); T(c, '0 m에서 책까지', 955, 66, '#cfe0ff', 28, 'center', 800, 270); T(c, S.last ? h.toFixed(1) + ' m' : '? m', 955, 150, '#fff', 56, 'center', 900);
        box(c, 810, 204, 290, 190, 16, 'rgba(5,10,18,.9)', '#8ea6c4'); T(c, '책의 위치 에너지', 955, 250, '#cfe0ff', 28, 'center', 800, 270); T(c, S.last ? f2(G * h) + ' J' : '? J', 955, 340, '#7cf29a', 56, 'center', 900);
        btn(c, GO, '기록하기', '#c2410c', true, 36);
      }
    };
  }

  window.MV5 = { createSense: createSense, createStake: createStake, createRef: createRef, arr: arr, thing: thing };
})();
