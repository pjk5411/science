/* 동물과 에너지 3차시 「소화 과정과 영양소의 흡수」 · 그림과 실험 (전역 AN3, 그림 도구는 AN1 · 몸 그림은 AN2)
   AN3.createPath : 영양소 모형을 끌어 입 → 위 → 작은창자로 보내며 분해되는 곳과 물질 보기
   AN3.createFold : 작은창자 안쪽 벽을 접고 작은 돌기를 세워, 같은 시간에 흡수되는 양 견주기
   과학 약속
   - 녹말 조각(육각형)·아미노산(동그라미)·지방 분자의 수는 분해 전후에 같다. 새로 생기거나 사라지지 않는다.
   - 녹말은 입에서 일부만 엿당이 되고, 작은창자에서 모두 포도당이 된다. 위액에는 녹말을 분해하는 효소가 없다.
   - 쓸개즙은 효소가 아니다. 지방 덩어리를 작은 방울로 흩을 뿐 분자는 그대로다.
   - 지방은 지방산 2개와 모노글리세리드 1개로 분해된다.
   - 벽의 모양·길이·흡수 수는 이해를 돕는 모형(예시)이다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, F = 'px Pretendard Variable, Pretendard, system-ui';
  function A() { return window.AN1; }
  function T(c, s, x, y, col, px, al, wt, max) { A().T(c, s, x, y, col, px, al, wt, max); }
  function box(c, x, y, w, h, r, f, l, lw) { A().box(c, x, y, w, h, r, f, l, lw); }
  function ease(p) { p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); }

  /* ---------- 분자 모형 ---------- */
  var AA = ['#e58fd0', '#8fc8ff', '#9be08a', '#ffb066', '#c5a3ff', '#ff9d8f', '#7fe0d0', '#f2d35e'];
  /* 조각 8개의 자리: cut = 덩어리별 개수. 덩어리끼리는 떨어지고 덩어리 안은 이어져 있음 */
  function layout(cut) {
    if (cut.length === 1) return { p: [[-154, 16], [-110, -14], [-66, 16], [-22, -14], [22, 16], [66, -14], [110, 16], [154, -14]], b: [0, 1, 2, 3, 4, 5, 6] };
    var centers = cut.length === 3 ? [[-105, -62], [100, -40], [-10, 76]] : cut.length === 8 ?
      [[-150, -80], [-48, -46], [52, -92], [148, -38], [-128, 52], [-30, 88], [66, 34], [146, 92]] : [[-100, -66], [92, -76], [0, 56]];
    var p = [], b = [], i = 0;
    cut.forEach(function (n, k) {
      for (var j = 0; j < n; j++, i++) {
        p.push([centers[k][0] + (j - (n - 1) / 2) * 46, centers[k][1] + (j % 2 ? -13 : 13) * (n > 1 ? 1 : 0)]);
        if (j) b.push(i - 1);
      }
    });
    return { p: p, b: b };
  }
  var CUTS = { starch: [[8], [2, 2, 4], [1, 1, 1, 1, 1, 1, 1, 1]], protein: [[8], [3, 3, 2], [1, 1, 1, 1, 1, 1, 1, 1]] };
  function hexa(c, x, y, r) { c.beginPath(); for (var i = 0; i < 6; i++) { var a = i * TAU / 6; if (i) c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); else c.moveTo(x + r, y); } c.closePath(); c.fillStyle = '#ffe9a8'; c.fill(); c.strokeStyle = '#8a6a20'; c.lineWidth = Math.max(1.5, r * .11); c.stroke(); }
  /* 녹말·단백질: from 단계 → to 단계를 p(0~1)만큼 */
  function chain(c, kind, x, y, k, from, to, p, t) {
    var a = layout(CUTS[kind][from]), b = layout(CUTS[kind][to]), e = ease(p), P = [], i;
    for (i = 0; i < 8; i++) P.push([x + (a.p[i][0] + (b.p[i][0] - a.p[i][0]) * e) * k + Math.sin((t || 0) * 1.6 + i) * 2.5 * k, y + (a.p[i][1] + (b.p[i][1] - a.p[i][1]) * e) * k + Math.cos((t || 0) * 1.3 + i) * 2.5 * k]);
    var keep = e < .15 ? a.b : b.b;
    c.lineWidth = 6 * k; c.lineCap = 'round'; c.strokeStyle = kind === 'starch' ? '#c9a23e' : '#cfd6e2';
    keep.forEach(function (j) { c.beginPath(); c.moveTo(P[j][0], P[j][1]); c.lineTo(P[j + 1][0], P[j + 1][1]); c.stroke(); });
    P.forEach(function (q, i) { if (kind === 'starch') hexa(c, q[0], q[1], 23 * k); else A().el(c, q[0], q[1], 21 * k, 21 * k, 0, AA[i], '#3b2c4a', 2 * k); });
  }
  /* 지방 분자 1개: 뼈대 + 지방산 꼬리 3개. split 0~1: 위·아래 꼬리 2개가 떨어져 지방산이 됨 */
  function tail(c, x, y, len, k) {
    c.strokeStyle = '#8a6a10'; c.lineCap = 'round'; c.lineJoin = 'round';
    function z() { c.beginPath(); c.moveTo(x, y); for (var i = 1; i <= 5; i++) c.lineTo(x + len * i / 5 * k, y + (i % 2 ? -5 : 5) * k); c.stroke(); }
    c.lineWidth = 11 * k; z(); c.strokeStyle = '#ffd84a'; c.lineWidth = 7 * k; z();
    A().el(c, x, y, 7 * k, 7 * k, 0, '#ff8a5c', '#7a2e14', 1.5 * k);
  }
  function fat(c, x, y, k, split) {
    var e = ease(split);
    c.strokeStyle = '#8a3a5a'; c.lineWidth = 13 * k; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 30 * k, y - 26 * k); c.lineTo(x - 30 * k, y + 26 * k); c.stroke();
    c.strokeStyle = '#f08ab0'; c.lineWidth = 8 * k; c.stroke();
    tail(c, x - 26 * k, y, 60, k);
    tail(c, x - 26 * k + e * 34 * k, y - 24 * k - e * 26 * k, 60, k);
    tail(c, x - 26 * k + e * 34 * k, y + 24 * k + e * 26 * k, 60, k);
  }
  var FATPOS = { lump: [[-52, -52], [34, 2], [-46, 56]], apart: [[-120, -80], [112, -30], [-40, 100]] };
  /* stage: 0 덩어리 → 1 흩어진 작은 방울 → 2 분해 */
  function fats(c, x, y, k, emul, split) {
    var e = ease(emul), i;
    if (e < .5) A().el(c, x, y, 132 * k * (1 - e * .5), 116 * k * (1 - e * .5), 0, 'rgba(255,214,70,.24)', 'rgba(255,224,110,.85)', 3 * k);
    for (i = 0; i < 3; i++) {
      var a = FATPOS.lump[i], b = FATPOS.apart[i], px = x + (a[0] + (b[0] - a[0]) * e) * k, py = y + (a[1] + (b[1] - a[1]) * e) * k;
      if (e >= .5 && split <= 0) A().el(c, px, py, 70 * k, 58 * k, 0, 'rgba(255,214,70,.22)', 'rgba(255,224,110,.8)', 2.5 * k);
      fat(c, px, py, k * .92, split);
    }
  }

  /* ================= 실험 1: 세 영양소의 길 ================= */
  var NUT = { starch: { n: '녹말', col: '#c99a1e' }, protein: { n: '단백질', col: '#a0509a' }, fat: { n: '지방', col: '#b8662a' } };
  var ST = [{ k: 'mouth', n: '입', x: 190, y: 164, lx: 74, ly: 222 }, { k: 'sto', n: '위', x: 282, y: 420, lx: 410, ly: 372 }, { k: 'small', n: '작은창자', x: 236, y: 576, lx: 92, ly: 694 }];
  var SAY = {
    starch: ['침의 <b>아밀레이스</b>: 녹말 일부가 <b>엿당</b>으로', '위액에는 녹말을 분해하는 효소가 없어 <b>그대로</b>', '이자액과 작은창자의 효소: 모두 <b>포도당</b>으로'],
    protein: ['침에는 단백질을 분해하는 효소가 없어 <b>그대로</b>', '위액의 <b>펩신</b>: 작은 조각들로 분해', '<b>트립신</b>(이자액)과 작은창자의 효소: <b>아미노산</b>으로'],
    fat: ['침에는 지방을 분해하는 효소가 없어 <b>그대로</b>', '위에서는 <b>거의 그대로</b>', '<b>쓸개즙</b>이 작은 지방 방울로 나누고(유화), <b>라이페이스</b>가 <b>지방산·모노글리세리드</b>로']
  };
  var LINE = {
    starch: [['녹말 일부가 엿당이 됐어요', '침의 아밀레이스'], ['녹말은 그대로예요', '위액에는 분해하는 효소가 없어요'], ['모두 포도당이 됐어요', '이자액 · 작은창자의 효소']],
    protein: [['그대로예요', '침에는 분해하는 효소가 없어요'], ['작은 조각들이 됐어요', '위액의 펩신'], ['아미노산이 됐어요', '트립신 · 작은창자의 효소']],
    fat: [['그대로예요', '침에는 분해하는 효소가 없어요'], ['거의 그대로예요', '지방은 주로 다음 곳에서'], ['지방산 · 모노글리세리드', '쓸개즙이 작은 지방 방울로 나누고(유화),|라이페이스가 분해']]
  };
  function createPath() {
    var S, out = [], done = {};
    var PICK = [{ k: 'starch', x: 492 }, { k: 'protein', x: 694 }, { k: 'fat', x: 896 }], HOME = { x: 62, y: 74 };
    function reset() { S = { nut: null, at: -1, anim: 1, drag: null, t: 0, msg: '', mt: 0 }; }
    reset();
    function say(m) { S.msg = m; S.mt = 3; }
    function pos() { return S.at < 0 ? HOME : ST[S.at]; }
    function bead(c, x, y, k) { A().el(c, x, y, 34, 34, 0, '#fff', NUT[k].col, 7); T(c, k === 'starch' ? '녹' : k === 'protein' ? '단' : '지', x, y + 11, '#111', 30, 'center', 900); }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 0; i < 3; i++) if (x >= PICK[i].x && x <= PICK[i].x + 190 && y >= 24 && y <= 108) { S.nut = PICK[i].k; S.at = -1; S.anim = 1; S.msg = ''; return false; }
        if (!S.nut) { say('먼저 위에서 영양소를 골라요'); return false; }
        var p = pos(); if (Math.hypot(x - p.x, y - p.y) < 62) { if (S.anim < 1) return false; S.drag = { x: x, y: y }; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null;
        for (var i = 0; i < 3; i++) if (Math.hypot(d.x - ST[i].x, d.y - ST[i].y) < 66) {
          if (i === S.at) return;
          if (i !== S.at + 1) { say(i > S.at ? '입 → 위 → 작은창자 순서로 지나요' : '음식은 거꾸로 가지 않아요'); return; }
          S.at = i; S.anim = 0; S.msg = ''; return;
        }
      },
      step: function (dt) {
        S.t += dt; if (S.mt > 0) { S.mt -= dt; if (S.mt <= 0) S.msg = ''; }
        if (S.at >= 0 && S.anim < 1) {
          S.anim = Math.min(1, S.anim + dt / (S.nut === 'fat' && S.at === 2 ? 3.4 : 1.8));
          if (S.anim >= 1) { out.push('<b style="color:#ffd60a">' + NUT[S.nut].n + ' · ' + ST[S.at].n + '</b> ' + SAY[S.nut][S.at]); if (S.at === 2) done[S.nut] = 1; }
        }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var Q = window.AN2, i;
        c.save(); c.translate(-20, 10); c.scale(.8, .8); Q.body(c, 0, 0, 1);
        if (S.at >= 0) Q.glow(c, ST[S.at].k, .7 + .3 * Math.sin(S.t * 5));
        if (S.at === 2 && S.anim < 1) { Q.juice(c, 'gall', (S.t % 1.2) / 1.2); Q.juice(c, 'panc', (S.t % 1.2) / 1.2); }
        if (S.at === 0 && S.anim < 1) Q.juice(c, 'sal', (S.t % 1.2) / 1.2);
        c.restore();
        ST.forEach(function (s, i) {
          if (S.nut && i === S.at + 1 && S.anim >= 1) { c.setLineDash([9, 8]); c.lineWidth = 4.5; c.strokeStyle = '#fff'; c.beginPath(); c.arc(s.x, s.y, 44 + 3 * Math.sin(S.t * 4), 0, TAU); c.stroke(); c.setLineDash([]); }
          c.strokeStyle = '#cfe0ff'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.lx, s.ly - 8); c.stroke();
          var w = s.n.length > 2 ? 150 : 72; box(c, s.lx - w / 2, s.ly - 34, w, 46, 12, 'rgba(5,10,18,.95)', i === S.at ? '#ffd60a' : '#6f8aad', 2.5); T(c, s.n, s.lx, s.ly - 1, '#fff', 31, 'center', 900);
        });
        /* 영양소 고르기 */
        PICK.forEach(function (p) { var on = S.nut === p.k; box(c, p.x, 24, 190, 84, 18, on ? '#0a66c2' : '#1c2d45', on ? '#fff' : '#6f8aad', 3); T(c, NUT[p.k].n, p.x + 95, 80, '#fff', 40, 'center', 900); if (done[p.k]) T(c, '✓', p.x + 168, 62, '#7cf29a', 34, 'center', 900); });
        /* 돋보기 */
        box(c, 476, 124, 624, 452, 24, '#14263a', '#8fb4dd', 3);
        T(c, '크게 본 모형', 790, 164, '#cfe0ff', 28, 'center', 800);
        var cx = 788, cy = 366;
        if (!S.nut) { T(c, '영양소를 하나 골라', cx, 348, '#fff', 44, 'center', 900); T(c, '입부터 끌어 보내요', cx, 412, '#fff', 44, 'center', 900); }
        else {
          var at = S.at, a = S.anim;
          if (S.nut === 'fat') fats(c, cx, cy - 22, 1.1, at === 2 ? Math.min(1, a / .45) : 0, at === 2 ? Math.max(0, (a - .55) / .45) : 0);
          else {
            var seq = S.nut === 'starch' ? [0, 1, 1, 2] : [0, 0, 1, 2];
            chain(c, S.nut, cx, cy, S.nut ? 1.35 : 1, seq[Math.max(0, at)], seq[at + 1], at < 0 ? 1 : a, S.t);
          }
          if (S.nut === 'fat' && at === 2) T(c, a < .55 ? '① 쓸개즙: 작은 방울로 흩어져요' : '② 라이페이스: 분자가 분해돼요', cx, 552, '#ffd60a', 31, 'center', 900);
          else if (S.nut === 'starch') T(c, '⬡ 는 포도당 한 개 크기의 조각', cx, 552, 'rgba(255,255,255,.65)', 25, 'center', 700);
          else if (S.nut === 'protein') T(c, '○ 는 아미노산 한 개 크기의 조각', cx, 552, 'rgba(255,255,255,.65)', 25, 'center', 700);
          else T(c, '꼬리 3개가 달린 지방 분자 3개', cx, 552, 'rgba(255,255,255,.65)', 25, 'center', 700);
        }
        /* 결과 */
        box(c, 476, 592, 624, 148, 20, 'rgba(255,255,255,.06)', 'rgba(255,255,255,.22)', 2);
        if (S.msg) T(c, S.msg, 788, 678, '#ff9d8f', 34, 'center', 900, 590);
        else if (!S.nut) T(c, '녹말 · 단백질 · 지방을 차례로 해 봐요', 788, 678, '#cfe0ff', 32, 'center', 800, 590);
        else if (S.at < 0) T(c, '동그라미를 끌어 「입」에 놓아요', 788, 678, '#fff', 34, 'center', 900, 590);
        else if (S.anim < 1) T(c, ST[S.at].n + '에서 지켜봐요…', 788, 678, '#fff', 34, 'center', 900, 590);
        else { var L = LINE[S.nut][S.at]; T(c, L[0], 788, 656, '#ffd60a', 38, 'center', 900, 596); var L1 = L[1].split('|'); if (L1.length > 1) L1.forEach(function (s, i) { T(c, s, 788, 698 + i * 34, '#fff', 28, 'center', 800, 596); }); else T(c, L[1], 788, 712, '#fff', 30, 'center', 800, 596); }
        /* 모형 구슬 */
        if (S.nut) { var p = S.drag || pos(); if (!S.drag && S.at < 0) { box(c, 12, 118, 100, 40, 10, 'rgba(5,10,18,.9)'); T(c, '먹기 전', 62, 147, '#cfe0ff', 26, 'center', 800); } bead(c, p.x, p.y, S.nut); }
      }
    };
  }

  /* ================= 실험 2: 안쪽 벽의 모양과 흡수 ================= */
  var X0 = 60, X1 = 1060, BASE = 450;
  function wallY(x, fold) { return BASE - fold * 150 * Math.pow(.5 - .5 * Math.cos((x - X0) / (X1 - X0) * TAU * 4), 1.6); }
  /* 벽 위의 점(길이 간격 d)과 법선, 전체 길이 */
  function wallPts(fold, d) {
    var o = [], acc = 0, next = d / 2, px = X0, py = wallY(X0, fold), x;
    for (x = X0 + 2; x <= X1; x += 2) {
      var y = wallY(x, fold), l = Math.hypot(x - px, y - py);
      while (acc + l >= next) { var f = (next - acc) / l, nx = (y - py) / l, ny = -(x - px) / l; o.push([px + (x - px) * f, py + (y - py) * f, nx, ny]); next += d; }
      acc += l; px = x; py = y;
    }
    return { p: o, len: acc };
  }
  function ratio(fold, vil) { var w = wallPts(fold, 20); return (w.len + w.p.length * 2 * 46 * vil) / (X1 - X0); }
  function drawWall(c, fold, vil, t) {
    var x, w = wallPts(fold, 20);
    c.beginPath(); c.moveTo(X0, wallY(X0, fold)); for (x = X0; x <= X1; x += 4) c.lineTo(x, wallY(x, fold)); c.lineTo(X1, 500); c.lineTo(X0, 500); c.closePath();
    c.fillStyle = '#c9645c'; c.fill();
    if (vil > .02) w.p.forEach(function (q, i) {
      var L = 46 * vil, bx = q[0], by = q[1], sway = Math.sin((t || 0) * 1.4 + i * .5) * 2 * vil, tx = bx + q[2] * L + sway, ty = by + q[3] * L;
      c.lineCap = 'round'; c.strokeStyle = '#8a3f3c'; c.lineWidth = 15; c.beginPath(); c.moveTo(bx, by + 4); c.lineTo(tx, ty); c.stroke();
      c.strokeStyle = '#f0a194'; c.lineWidth = 11; c.stroke();
    });
    c.beginPath(); for (x = X0; x <= X1; x += 4) { if (x === X0) c.moveTo(x, wallY(x, fold)); else c.lineTo(x, wallY(x, fold)); } c.strokeStyle = '#ffc0b0'; c.lineWidth = 5; c.stroke();
    box(c, X0, 496, X1 - X0, 30, 6, '#8d4440'); T(c, '작은창자의 바깥쪽 벽', 560, 519, '#ffd9d0', 22, 'center', 700);
  }
  var SHAPE = function (f, v) { var a = f >= .35, b = v >= .35; return a && b ? '주름 + 돌기' : a ? '주름만' : b ? '돌기만' : '매끈한 벽'; };
  function createFold() {
    var S, out = [], done = {}, N = 60;
    var SL = [{ k: 'fold', n: '벽 접기 (주름)', y: 612 }, { k: 'vil', n: '작은 돌기 세우기', y: 698 }], SX = 320, SW = 420, BTN = { x: 800, y: 586, w: 290, h: 148 };
    function reset() { S = { fold: 0, vil: 0, drag: null, run: -1, res: null, t: 0 }; }
    reset();
    function set(k, x) { S[k] = Math.round(Math.max(0, Math.min(1, (x - SX) / SW)) * 20) / 20; S.run = -1; S.res = null; }
    function targets() {
      var w = wallPts(S.fold, 20), L = 46 * S.vil;
      return w.p.map(function (q) { return [q[0] + q[2] * L * .7, q[1] + q[3] * L * .7]; });
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.run >= 0 && S.run < 1) return false;
        for (var i = 0; i < 2; i++) if (x > SX - 40 && x < SX + SW + 40 && Math.abs(y - SL[i].y) < 40) { S.drag = SL[i].k; set(S.drag, x); return true; }
        if (x >= BTN.x && x <= BTN.x + BTN.w && y >= BTN.y && y <= BTN.y + BTN.h) { S.run = 0; S.res = null; S.tg = targets(); S.r = ratio(S.fold, S.vil); S.abs = Math.min(56, Math.round(S.r * 6)); }
        return false;
      },
      move: function (x) { if (S.drag) set(S.drag, x); },
      up: function () { S.drag = null; },
      step: function (dt) {
        S.t += dt;
        if (S.run >= 0 && S.run < 1) { S.run = Math.min(1, S.run + dt / 4.5); if (S.run >= 1) { var nm = SHAPE(S.fold, S.vil); S.res = { r: S.r, a: S.abs, n: nm }; done[nm] = 1; out.push('<b style="color:#ffd60a">' + nm + '</b> 닿는 길이 약 ' + S.r.toFixed(1) + '배 · 흡수 <b>' + S.abs + '</b> / ' + N); } }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        box(c, X0 - 20, 70, X1 - X0 + 40, 470, 22, '#1b2130');
        T(c, '창자 속 (잘라 본 모형) · 영양소 →', 70, 112, '#cfe0ff', 28, 'left', 800);
        drawWall(c, S.fold, S.vil, S.t);
        /* 영양소 알갱이 */
        var r = A().rnd(7), i, run = S.run;
        for (i = 0; i < N; i++) {
          var y = 138 + r() * 120, x0 = 80 + r() * 300, d = r(), x, yy = y, al = 1, hit = run >= 0 && (i * 37) % N < S.abs;
          if (run < 0) { x = 76 + (i % 12) * 24; yy = 140 + Math.floor(i / 12) * 24 + Math.sin(S.t * 2 + i) * 2; }
          else {
            x = 76 + (i % 12) * 24 + Math.min(1, run * 1.4) * (600 * d + 40);
            if (hit) { var tg = S.tg[Math.floor((x - X0) / (X1 - X0) * S.tg.length) % S.tg.length] || S.tg[0], e = ease((run - .25 - d * .35) / .4); var sx = x; x = sx + (tg[0] - sx) * e; yy = 140 + Math.floor(i / 12) * 24 + (tg[1] - (140 + Math.floor(i / 12) * 24)) * e; if (e >= 1) { x = tg[0]; yy = tg[1] + (run > .9 ? (run - .9) * 120 : 0); al = .95; } }
            else { x += run * 260; yy = 140 + Math.floor(i / 12) * 24 + Math.sin(S.t * 2 + i) * 4; if (x > X1) al = Math.max(0, 1 - (x - X1) / 60); }
          }
          c.globalAlpha = al; A().el(c, x, yy, 7.5, 7.5, 0, '#8effb4', '#14452a', 2); c.globalAlpha = 1;
        }
        SL.forEach(function (s) {
          var v = S[s.k]; T(c, s.n, 40, s.y + 10, '#fff', 30, 'left', 900, 250);
          box(c, SX, s.y - 8, SW, 16, 8, '#2c3a4e'); box(c, SX, s.y - 8, SW * v + 1, 16, 8, '#0a84ff');
          A().el(c, SX + SW * v, s.y, 26, 26, 0, '#fff', '#0a66c2', 5);
        });
        var busy = S.run >= 0 && S.run < 1;
        box(c, BTN.x, BTN.y, BTN.w, BTN.h, 22, busy ? '#2c3a4e' : '#0a66c2', '#fff', 3);
        T(c, busy ? '흐르는 중…' : '영양소', BTN.x + 145, BTN.y + (busy ? 88 : 62), '#fff', 40, 'center', 900); if (!busy) T(c, '흘려보내기', BTN.x + 145, BTN.y + 114, '#fff', 40, 'center', 900);
        if (S.res) { box(c, 570, 82, 480, 122, 18, 'rgba(5,10,18,.95)', '#ffd60a', 3); T(c, '닿는 길이: 매끈한 벽의 약 ' + S.res.r.toFixed(1) + '배', 810, 132, '#fff', 29, 'center', 800, 456); T(c, '같은 시간 흡수 ' + S.res.a + ' / ' + N, 810, 182, '#ffd60a', 36, 'center', 900, 456); }
      }
    };
  }

  window.AN3 = { chain: chain, fats: fats, fat: fat, drawWall: drawWall, ratio: ratio, createPath: createPath, createFold: createFold };
})();
