/* 자극과 반응 7차시 「자극을 전달하는 신경계 (2)」 · 몸·뇌 그림과 실험 (전역 SE7, 글씨 도구는 SE1 을 빌림)
   SE7.body        : 마주 본 사람의 온몸과 신경 (뇌·척수 / 온몸에 퍼진 신경)
   SE7.brainSec    : 뇌를 세로로 잘라 옆에서 본 모습 (앞쪽이 왼쪽) · 척수
   SE7.createRoute : 자극을 고르고 신호가 지나는 길 보기, 길의 한 곳을 막아 보기
   SE7.createMatch : 반응 카드를 중추신경계의 알맞은 곳에 끌어 놓기
   과학 약속
   - 손·발에서 온 자극은 감각신경 → 척수 → 뇌, 뇌의 명령은 뇌 → 척수 → 운동신경 → 근육 순서로 간다.
   - 눈에서 온 자극은 척수를 지나지 않고 신경을 통해 뇌로 전달된다.
   - 팔·다리에서 감각신경과 운동신경은 실제로는 한 다발로 함께 지나간다. 모형에서는 나란히 나누어 그렸다.
   - 척수는 척추(뼈) 속에 있는 신경이며, 다리로 가는 신경이 갈라지는 허리 부근에서 끝난다.
   - 무조건반사(척수에서 곧바로 내리는 명령)는 다음 차시에서 다루며, 이 실험의 길에는 넣지 않는다.
   - 신호를 나타내는 노란 네모의 크기와 빠르기, 신경의 굵기는 알아보기 쉽게 바꾼 모형이다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, E = window.SE1, T = E.T, bx = E.box, dot = E.dot, lg = E.lg, rg = E.rg, pill = E.pill, rnd = E.rnd;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var CNS = '#ffd60a', SEN = '#7cc4ff', MOT = '#8fe3a0', PNS = '#c9d8ff';
  function line(c, P, w, col) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); P.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); }
  function spl(c, P, closed) { /* 부드러운 곡선 */
    var n = P.length, i; c.beginPath(); c.moveTo(P[0][0], P[0][1]);
    for (i = 0; i < (closed ? n : n - 1); i++) {
      var p0 = P[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[closed ? (i + 2) % n : Math.min(n - 1, i + 2)];
      c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
    }
    if (closed) c.closePath();
  }
  function lenOf(P) { var s = 0, i; for (i = 1; i < P.length; i++) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return s; }
  function at(P, f) {
    var s = clamp(f, 0, 1) * lenOf(P), i, d;
    for (i = 1; i < P.length; i++) { d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (s <= d || i === P.length - 1) { var u = d ? s / d : 0; return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * u, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * u]; } s -= d; }
    return P[0];
  }
  function sig(c, p, r) { r = r || 10; c.fillStyle = rg(c, p[0], p[1], 2, r * 3, [[0, 'rgba(255,230,90,.9)'], [1, 'rgba(255,230,90,0)']]); c.beginPath(); c.arc(p[0], p[1], r * 3, 0, TAU); c.fill(); bx(c, p[0] - r, p[1] - r, r * 2, r * 2, 3, '#ffd60a', '#5a4400', 3); }

  /* ================= 몸 (마주 본 모습, 정수리 (0,0) · 키 720) ================= */
  var HALF = [[17, 100], [19, 120], [40, 131], [74, 138], [96, 152], [106, 178], [114, 225], [125, 270], [131, 292], [144, 340], [157, 386],
    [168, 402], [185, 418], [193, 438], [188, 444], [180, 436], [172, 424], [176, 448], [181, 472], [176, 477], [170, 464], [167, 450], [168, 481], [161, 485], [158, 468], [157, 450], [155, 478], [148, 480], [147, 462], [148, 448], [143, 466], [137, 465], [137, 448], [136, 426], [135, 396],
    [122, 350], [108, 296], [100, 272], [86, 226], [78, 200], [68, 252], [59, 312], [64, 346], [76, 390], [76, 440], [66, 520], [59, 560], [62, 596], [52, 660], [46, 686], [56, 702], [66, 712], [56, 719], [30, 718], [24, 704], [27, 682], [24, 620], [21, 560], [22, 530], [13, 470], [4, 418]];
  var OUT = HALF.concat([[0, 412]]).concat(HALF.slice().reverse().map(function (p) { return [-p[0], p[1]]; }));
  var HEADP = [[0, 3], [27, 9], [40, 32], [41, 56], [34, 82], [20, 100], [0, 108], [-20, 100], [-34, 82], [-41, 56], [-40, 32], [-27, 9]];
  /* 팔·다리 신경 (사람의 왼팔·왼다리 = 화면 오른쪽, side=1) */
  var ARM = [[0, 134], [34, 144], [82, 160], [100, 210], [118, 275], [135, 335], [148, 392], [158, 432], [164, 458]];
  var LEG = [[0, 326], [20, 356], [38, 388], [45, 440], [42, 530], [40, 570], [39, 640], [38, 694], [48, 710]];
  function mir(P, s) { return P.map(function (p) { return [p[0] * s, p[1]]; }); }
  function off(P, d) { return P.map(function (p, i) { return [p[0] + (i ? d : 0), p[1]]; }); }
  function miniBrain(c, a) {
    c.save(); c.globalAlpha *= a;
    spl(c, [[0, 17], [20, 14], [32, 28], [33, 46], [24, 55], [10, 54], [6, 66], [-6, 66], [-10, 54], [-24, 55], [-33, 46], [-32, 28], [-20, 14]], true); c.fillStyle = '#e59a94'; c.fill(); c.strokeStyle = CNS; c.lineWidth = 3; c.stroke();
    c.strokeStyle = '#8c4a46'; c.lineWidth = 1.6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 18); c.lineTo(0, 52); c.stroke();
    [-1, 1].forEach(function (s) { c.beginPath(); c.moveTo(s * 5, 26); c.bezierCurveTo(s * 18, 20, s * 14, 36, s * 27, 34); c.moveTo(s * 7, 42); c.bezierCurveTo(s * 16, 36, s * 18, 50, s * 27, 45); c.stroke(); });
    c.restore();
  }
  /* o: {cns:0~1 뇌·척수 밝기, pns:0~1 온몸 신경 밝기, plain: 신경 없이} */
  function body(c, x, y, k, o) {
    o = o || {}; var ca = o.cns == null ? 1 : o.cns, pa = o.pns == null ? 1 : o.pns, i;
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round'; c.lineJoin = 'round';
    var skin = lg(c, -190, 0, 190, 0, [[0, '#5d7698'], [.5, '#8ea6c6'], [1, '#5d7698']]);
    spl(c, OUT, true); c.fillStyle = skin; c.globalAlpha = .34; c.fill(); c.globalAlpha = 1; c.strokeStyle = '#a9c0de'; c.lineWidth = 2.5; c.stroke();
    spl(c, HEADP, true); c.fillStyle = '#56708f'; c.fill(); c.stroke();
    /* 눈 */
    [-1, 1].forEach(function (s) { c.beginPath(); c.ellipse(s * 16, 72, 9, 5.5, 0, 0, TAU); c.fillStyle = '#f4f8ff'; c.fill(); dot(c, s * 16, 72, 3.4, '#1c1c1e'); });
    c.strokeStyle = 'rgba(235,245,255,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-9, 90); c.quadraticCurveTo(0, 95, 9, 90); c.stroke();
    if (!o.plain) {
      /* 온몸에 퍼진 신경 */
      c.save(); c.globalAlpha = .16 + .84 * pa; var pw = 2.6 + 1.4 * pa;
      [-1, 1].forEach(function (s) {
        spl(c, mir(ARM, s)); c.strokeStyle = PNS; c.lineWidth = pw + 1; c.stroke();
        spl(c, mir(LEG, s)); c.stroke();
        for (i = 0; i < 3; i++) { var yy = 176 + i * 50; spl(c, [[0, yy], [s * 14, yy + 14], [s * (26 + i * 3), yy + 42], [s * (48 - i * 4), yy + 70]]); c.lineWidth = pw * .75; c.strokeStyle = PNS; c.stroke(); line(c, [[s * (26 + i * 3), yy + 42], [s * (20 + i * 3), yy + 66]], pw * .5, PNS); }
        line(c, [[s * 12, 50], [s * 24, 66], [s * 30, 84]], pw * .8, PNS); line(c, [[s * 7, 56], [s * 12, 70], [s * 6, 90]], pw * .8, PNS);
        line(c, [[s * 135, 335], [s * 146, 400], [s * 146, 452]], pw * .6, PNS); line(c, [[s * 148, 392], [s * 180, 430]], pw * .6, PNS);
        line(c, [[s * 42, 530], [s * 54, 640]], pw * .6, PNS);
      });
      c.restore();
      /* 뇌와 척수 */
      c.save(); c.globalAlpha = .2 + .8 * ca;
      line(c, [[0, 60], [0, 330]], 13, '#8a6a10'); line(c, [[0, 60], [0, 330]], 8, CNS);
      c.restore();
      miniBrain(c, .25 + .75 * ca);
    }
    c.restore();
  }

  /* ================= 뇌를 세로로 잘라 본 그림 (앞쪽이 왼쪽) · 가운데 (x,y) ================= */
  var PART = {
    cer: { name: '대뇌', a: [-90, -135], col: ['#f6bdb4', '#c8726c'] },
    dien: { name: '사이뇌', a: [-22, 2], col: ['#ffe29a', '#c99322'] },
    mid: { name: '중간뇌', a: [16, 58], col: ['#b9e8a8', '#4f9a48'] },
    med: { name: '숨골', a: [28, 172], col: ['#a9dcff', '#2f78ae'] },
    cbl: { name: '소뇌', a: [142, 122], col: ['#d9c2ff', '#7550b8'] },
    cord: { name: '척수', a: [31, 268], col: ['#ffd9a0', '#b87424'] }
  };
  var SHAPE = {
    cer: [[-232, 22], [-240, -50], [-204, -120], [-130, -168], [-30, -188], [70, -180], [160, -142], [222, -82], [244, -12], [226, 48], [180, 70], [128, 66], [92, 44], [96, 6], [72, -40], [20, -62], [-50, -60], [-102, -36], [-122, 2], [-96, 12], [-70, 30], [-108, 62], [-168, 72], [-214, 56]],
    dien: [[-86, 4], [-70, -28], [-22, -40], [28, -30], [46, -2], [34, 28], [6, 40], [-28, 40], [-52, 54], [-68, 66], [-78, 54], [-64, 36]],
    mid: [[-12, 38], [36, 34], [46, 56], [44, 82], [-4, 86], [-12, 62]],
    pons: [[-4, 86], [44, 82], [54, 112], [50, 140], [8, 142], [-30, 132], [-34, 106]],
    med: [[8, 142], [50, 140], [48, 176], [44, 204], [18, 204], [12, 176]],
    cord: [[18, 204], [44, 204], [45, 262], [42, 322], [32, 340], [22, 322], [19, 262]],
    cbl: [[56, 96], [88, 68], [136, 58], [188, 72], [222, 104], [224, 140], [194, 172], [140, 182], [90, 170], [62, 142]]
  };
  var ORDER = ['cer', 'dien', 'mid', 'pons', 'med', 'cord', 'cbl'];
  function brainSec(c, x, y, k, o) {
    o = o || {}; var hi = o.hi || null;
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round'; c.lineJoin = 'round';
    if (!o.nohead) { /* 머리뼈 둘레를 알아보기 위한 옅은 선 */
      spl(c, [[-262, 20], [-262, -80], [-190, -178], [-40, -214], [110, -198], [220, -126], [268, -14], [252, 90], [208, 160], [130, 200], [72, 214]], false); c.strokeStyle = 'rgba(210,225,245,.35)'; c.lineWidth = 9; c.stroke();
    }
    ORDER.forEach(function (key) {
      var P = PART[key], on = !hi || hi === key;
      c.save(); c.globalAlpha = on ? 1 : .3;
      spl(c, SHAPE[key], true);
      c.fillStyle = P ? rg(c, P.a[0] - 20, P.a[1] - 24, 6, key === 'cer' ? 330 : 110, [[0, P.col[0]], [1, P.col[1]]]) : '#b79a96'; c.fill(); c.strokeStyle = '#5a322f'; c.lineWidth = 2.6; c.stroke();
      c.save(); spl(c, SHAPE[key], true); c.clip();
      if (key === 'cer') {
        c.strokeStyle = 'rgba(120,52,48,.75)'; c.lineWidth = 3;
        [[-226, -18, -196, -36, -210, -70, -176, -82], [-206, 30, -168, 16, -180, -16, -142, -30], [-164, -112, -134, -90, -156, -66, -112, -62], [-110, -156, -92, -126, -124, -110, -82, -94], [-40, -180, -20, -150, -58, -130, -30, -96], [34, -184, 22, -150, 60, -140, 40, -104], [102, -164, 82, -130, 124, -122, 104, -82], [170, -124, 140, -102, 172, -82, 130, -56], [236, -52, 198, -58, 204, -24, 160, -30], [230, 30, 196, 20, 196, 44, 150, 30], [-156, 66, -134, 40, -162, 30, -130, 16], [150, 6, 124, 16, 140, 40, 110, 40], [-190, -60, -160, -50, -150, -40, -120, -46], [70, -86, 94, -74, 92, -52, 122, -34]].forEach(function (q) { c.beginPath(); c.moveTo(q[0], q[1]); c.bezierCurveTo(q[2], q[3], q[4], q[5], q[6], q[7]); c.stroke(); });
      }
      if (key === 'cbl') {
        c.strokeStyle = '#f3eaff'; c.lineWidth = 7; c.beginPath(); c.moveTo(62, 122); c.quadraticCurveTo(100, 118, 134, 116); c.stroke();
        c.lineWidth = 3.4; [[134, 116, 196, 86], [134, 116, 214, 124], [128, 118, 182, 162], [112, 118, 140, 72], [106, 120, 118, 168]].forEach(function (q) { c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(q[2], q[3]); c.stroke(); var mx = (q[0] + q[2]) / 2, my = (q[1] + q[3]) / 2; c.beginPath(); c.moveTo(mx, my); c.lineTo(mx + 20, my - 12); c.moveTo(mx, my); c.lineTo(mx + 6, my + 20); c.stroke(); });
      }
      c.restore();
      c.restore();
    });
    /* 좌우 대뇌를 잇는 흰 다리(이름은 다루지 않음) */
    c.save(); c.globalAlpha = !hi || hi === 'cer' ? 1 : .3; c.beginPath(); c.moveTo(-108, -10); c.bezierCurveTo(-92, -66, 56, -70, 84, 14); c.strokeStyle = '#f3ded8'; c.lineWidth = 15; c.stroke(); c.restore();
    if (hi) {
      spl(c, SHAPE[hi], true); c.strokeStyle = 'rgba(255,214,10,.45)'; c.lineWidth = 18 + 5 * Math.sin((o.t || 0) * 4); c.stroke(); c.strokeStyle = CNS; c.lineWidth = 5; c.stroke();
    }
    c.restore();
  }
  function anchor(x, y, k, key) { return [x + PART[key].a[0] * k, y + PART[key].a[1] * k]; }
  function hitPart(px, py, x, y, k) { var u = (px - x) / k, v = (py - y) / k, i, keys = ['dien', 'mid', 'med', 'cbl', 'cord', 'cer'];
    function inside(P) { var n = false; for (var a = 0, b = P.length - 1; a < P.length; b = a++) if ((P[a][1] > v) !== (P[b][1] > v) && u < (P[b][0] - P[a][0]) * (v - P[a][1]) / (P[b][1] - P[a][1]) + P[a][0]) n = !n; return n; }
    for (i = 0; i < keys.length; i++) if (inside(SHAPE[keys[i]])) return keys[i];
    return null; }

  /* ================= 실험 A: 신호의 길 ================= */
  var STIM = [{ k: 'hand', label: '손에 공이 닿음', short: '손에 닿음' }, { k: 'foot', label: '발바닥이 간지러움', short: '발바닥' }, { k: 'eye', label: '눈으로 공을 봄', short: '눈으로 봄' }];
  var BLOCK = [{ k: 'sen', label: '팔의 감각신경', p: [101, 240] }, { k: 'mot', label: '팔의 운동신경', p: [132, 300] }, { k: 'cord', label: '척수의 아래쪽', p: [0, 268] }];
  function createRoute() {
    var S, out = [], seen = {}, BX = 250, BY = 22, K = .99;
    function reset() { S = { stim: -1, block: -1, run: -1, t: 0, res: null, logged: true }; }
    reset();
    function W(p) { return [BX + p[0] * K, BY + p[1] * K]; }
    function Ws(P) { return P.map(W); }
    var SA = off(ARM, -7), MA = off(ARM, 7), SL = off(LEG, -7), ML = off(LEG, 7);
    var B = { s: [0, 1, 2].map(function (i) { return { x: 510, y: 66 + i * 86, w: 590, h: 74 }; }), b: [0, 1, 2].map(function (i) { return { x: 510, y: 386 + i * 86, w: 590, h: 74 }; }), go: { x: 560, y: 654, w: 490, h: 90 } };
    function inside(q, x, y) { return x > q.x && x < q.x + q.w && y > q.y && y < q.y + q.h; }
    /* 신호가 지나는 길: [감각 쪽, 뇌, 명령 쪽] 을 하나의 선으로. stop = 막히는 곳까지의 비율 */
    function route(stim, block) {
      var inP, outP, stopP = null, why = '', res;
      if (stim === 0) { inP = SA.slice().reverse().concat([[0, 110], [0, 46]]); outP = [[0, 46], [0, 110]].concat(MA); }
      else if (stim === 1) { inP = SL.slice().reverse().concat([[0, 110], [0, 46]]); outP = [[0, 46], [0, 110]].concat(ML); }
      else { inP = [[16, 72], [10, 58], [0, 46]]; outP = [[0, 46], [0, 110]].concat(MA); }
      var feel = stim === 2 ? '공이 보여요' : stim === 1 ? '간지러움을 느껴요' : '닿은 것을 느껴요';
      var act = stim === 1 ? '발을 움직여요' : '손으로 공을 잡아요';
      var nofeel = stim === 1 ? '간지러움을 느끼지 못해요' : '닿은 것을 느끼지 못해요';
      var path = inP.concat(outP.slice(1)), inLen = lenOf(inP), total = lenOf(path);
      function upto(P, idx) { return lenOf(P.slice(0, idx + 1)); }
      if (stim === 0 && block === 0) stopP = (upto(path, 4) + 36) / total;
      else if (stim !== 1 && block === 1) stopP = (inLen + upto(outP, 6) + 26) / total;
      else if (stim === 1 && block === 2) stopP = (upto(path, 8) + 58) / total;
      if (stopP == null) res = { ok: true, feel: feel, act: act };
      else if (stopP * total <= inLen + 1) res = { ok: false, nf: true, feel: nofeel, act: stim === 1 ? '발이 반응하지 않아요' : '손이 반응하지 않아요' };
      else res = { ok: false, feel: feel, act: stim === 1 ? '발이 움직이지 않아요' : '손이 움직이지 않아요' };
      return { path: Ws(path), inF: inLen / total, stop: stopP, res: res };
    }
    function go() {
      if (S.stim < 0 || S.run >= 0) return;
      S.r = route(S.stim, S.block); S.run = S.t; S.res = null; S.logged = false;
    }
    var DUR = 3.4;
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var i;
        for (i = 0; i < 3; i++) if (inside(B.s[i], x, y)) { S.stim = i; S.run = -1; S.res = null; return false; }
        for (i = 0; i < 3; i++) if (inside(B.b[i], x, y)) { S.block = S.block === i ? -1 : i; S.run = -1; S.res = null; return false; }
        if (inside(B.go, x, y)) go();
        return false;
      },
      move: function () {}, up: function () {},
      step: function (dt) {
        S.t += dt;
        if (S.run >= 0 && !S.logged && S.t - S.run > DUR * (S.r.stop == null ? 1 : S.r.stop) + .35) {
          S.logged = true; S.res = S.r.res;
          var key = S.stim + ':' + S.block;
          if (!seen[key]) {
            seen[key] = 1;
            out.push('<b style="color:' + (S.res.ok ? '#1f9a4a">○' : '#c0392b">✗') + '</b> <b>' + STIM[S.stim].short + '</b> · ' + (S.block < 0 ? '막은 곳 없음' : BLOCK[S.block].label + ' 막음') + ': ' + S.res.feel + ' → ' + S.res.act);
          }
        }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        body(c, BX, BY, K, { cns: 1, pns: .5 });
        /* 감각신경(파랑) · 운동신경(초록) */
        c.save(); c.translate(BX, BY); c.scale(K, K);
        spl(c, SA); c.strokeStyle = SEN; c.lineWidth = 4.5; c.stroke(); spl(c, SL); c.stroke();
        spl(c, MA); c.strokeStyle = MOT; c.stroke(); spl(c, ML); c.stroke();
        line(c, [[16, 72], [10, 58], [0, 46]], 4.5, SEN);
        c.restore();
        /* 공 · 깃털 */
        if (S.stim === 0) { var h = W([172, 466]); E.dot(c, h[0] + 16, h[1] + 14, 22, rg(c, h[0] + 10, h[1] + 6, 2, 28, [[0, '#fff'], [1, '#d2453c']])); }
        if (S.stim === 1) { var f = W([46, 716]); c.save(); c.translate(f[0] + 34 + Math.sin(S.t * 7) * 6, f[1] - 2); c.rotate(-.35); c.beginPath(); c.ellipse(0, 0, 32, 9, 0, 0, TAU); c.fillStyle = '#f2f6ff'; c.fill(); line(c, [[-38, 0], [30, 0]], 2.5, '#9aa9c4'); c.restore(); }
        if (S.stim === 2) { E.dot(c, BX + 150, 46, 24, rg(c, BX + 144, 40, 2, 30, [[0, '#fff'], [1, '#d2453c']])); c.setLineDash([9, 9]); line(c, [[BX + 124, 52], W([24, 70])], 3, 'rgba(255,255,255,.55)'); c.setLineDash([]); }
        /* 막은 곳 */
        if (S.block >= 0) { var p = W(BLOCK[S.block].p); line(c, [[p[0] - 15, p[1] - 15], [p[0] + 15, p[1] + 15]], 9, '#ff6b5e'); line(c, [[p[0] + 15, p[1] - 15], [p[0] - 15, p[1] + 15]], 9, '#ff6b5e'); }
        if (S.run >= 0) {
          var f2 = (S.t - S.run) / DUR, lim = S.r.stop == null ? 1 : S.r.stop;
          sig(c, at(S.r.path, Math.min(f2, lim)), 10);
        }
        line(c, [[14, 690], [48, 690]], 8, SEN); T(c, '감각신경', 56, 701, SEN, 31, 'left', 900, 140); line(c, [[14, 736], [48, 736]], 8, MOT); T(c, '운동신경', 56, 747, MOT, 31, 'left', 900, 140);
        T(c, '① 자극 고르기', 805, 46, '#ffd60a', 32, 'center', 900);
        STIM.forEach(function (s, i) { var q = B.s[i], on = S.stim === i; bx(c, q.x, q.y, q.w, q.h, 18, on ? '#0a66c2' : 'rgba(255,255,255,.1)', on ? '#fff' : 'rgba(255,255,255,.35)', 3); T(c, s.label, q.x + q.w / 2, q.y + 50, '#fff', 34, 'center', 900, q.w - 30); });
        T(c, '② 길 막기 (다시 누르면 풀려요)', 805, 364, '#ffd60a', 32, 'center', 900, 580);
        BLOCK.forEach(function (s, i) { var q = B.b[i], on = S.block === i; bx(c, q.x, q.y, q.w, q.h, 18, on ? '#8e2f2a' : 'rgba(255,255,255,.1)', on ? '#ff6b5e' : 'rgba(255,255,255,.35)', 3); T(c, (on ? '✕ ' : '') + s.label, q.x + q.w / 2, q.y + 50, '#fff', 34, 'center', 900, q.w - 30); });
        var busy = S.run >= 0 && !S.logged;
        bx(c, B.go.x, B.go.y, B.go.w, B.go.h, 22, busy ? '#2c2c2e' : S.stim < 0 ? '#3a3a3c' : '#0a66c2', '#fff', 3);
        T(c, busy ? '신호 전달 중…' : S.stim < 0 ? '자극을 먼저 골라요' : '▶ ③ 자극 주기', B.go.x + B.go.w / 2, B.go.y + 58, '#fff', 38, 'center', 900, B.go.w - 24);
        if (S.res) { bx(c, 300, 8, 196, 92, 14, 'rgba(5,10,18,.95)', S.res.ok ? '#30d158' : '#ff6b5e', 3); T(c, S.res.ok ? '반응 ○' : S.res.nf ? '못 느낌 ✗' : '안 움직임 ✗', 398, 66, S.res.ok ? '#30d158' : '#ff8a80', 32, 'center', 900, 180); }
      }
    };
  }

  /* ================= 실험 B: 반응 카드를 중추신경계에 놓기 ================= */
  var CARDS = [
    { p: 'cbl', t: ['한 발로 서서', '몸의 균형을 잡아요'], h: '몸의 자세와 균형을 맡는 곳을 떠올려요.' },
    { p: 'med', t: ['긴장하니', '심장이 빨리 뛰어요'], h: '심장박동과 호흡운동을 조절하는 곳이에요.' },
    { p: 'cer', t: ['음악을 듣고', '옛일을 떠올려요'], h: '기억 같은 정신 활동을 맡는 곳이에요.' },
    { p: 'cord', t: ['뜨거운 것에 닿자', '나도 모르게 손을 떼요'], h: '빠른 반응이 필요할 때 곧바로 명령을 내리는 곳이에요.' },
    { p: 'dien', t: ['더울 때 땀이 나며', '체온이 조절돼요'], h: '체온 같은 몸의 상태를 일정하게 하는 곳이에요.' },
    { p: 'mid', t: ['밝은 곳을 보니', '동공이 작아져요'], h: '눈의 운동과 동공의 크기를 조절하는 곳이에요.' }
  ];
  var LAB = { cer: [150, 60], dien: [150, 228], mid: [150, 320], med: [150, 412], cbl: [985, 344], cord: [985, 478] };
  var BR = { x: 540, y: 222, k: 1 };
  function createMatch() {
    var S, out = [];
    function reset() { S = { done: {}, drag: -1, pos: null, msg: '', col: '#ffd60a', t: 0 }; }
    reset();
    function home(i) { return { x: 14 + (i % 3) * 368, y: 570 + Math.floor(i / 3) * 96, w: 356, h: 88 }; }
    function card(c, i, x, y, w, h, drag) {
      bx(c, x, y, w, h, 16, drag ? '#1e4f86' : '#1d2b3f', drag ? '#ffd60a' : 'rgba(255,255,255,.45)', 3);
      T(c, CARDS[i].t[0], x + w / 2, y + 36, '#fff', 30, 'center', 800, w - 20); T(c, CARDS[i].t[1], x + w / 2, y + 72, '#fff', 30, 'center', 800, w - 20);
    }
    function target(x, y) {
      var k;
      for (k in LAB) if (Math.abs(x - LAB[k][0]) < 120 && Math.abs(y - LAB[k][1]) < 44) return k;
      return hitPart(x, y, BR.x, BR.y, BR.k);
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(S.done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 0; i < 6; i++) { var h = home(i); if (!S.done[CARDS[i].p] && x > h.x && x < h.x + h.w && y > h.y && y < h.y + h.h) { S.drag = i; S.pos = [x, y]; S.msg = ''; return true; } }
        return false;
      },
      move: function (x, y) { if (S.drag >= 0) S.pos = [x, y]; },
      up: function () {
        if (S.drag < 0) return; var i = S.drag, t = target(S.pos[0], S.pos[1]); S.drag = -1; S.pos = null;
        if (!t) return;
        if (t === CARDS[i].p) { S.done[t] = 1; S.msg = '맞아요! ' + PART[t].name; S.col = '#30d158'; out.push('<b style="color:#1f9a4a">○</b> ' + CARDS[i].t.join(' ') + ' → <b>' + PART[t].name + '</b>'); }
        else { S.msg = CARDS[i].h; S.col = '#ff8a80'; }
      },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        brainSec(c, BR.x, BR.y, BR.k, {});
        Object.keys(LAB).forEach(function (k) {
          var l = LAB[k], a = anchor(BR.x, BR.y, BR.k, k), ok = S.done[k], left = l[0] < 500;
          line(c, [[l[0] + (left ? 104 : -104), l[1]], a], 3, 'rgba(255,255,255,.55)'); dot(c, a[0], a[1], 7, '#fff');
          bx(c, l[0] - 104, l[1] - 34, 208, 68, 16, ok ? '#1f6b39' : 'rgba(5,10,18,.95)', ok ? '#30d158' : '#fff', 3);
          T(c, PART[k].name + (ok ? ' ✓' : ''), l[0], l[1] + 13, '#fff', 36, 'center', 900, 196);
        });
        var n = Object.keys(S.done).length;
        var m = n === 6 ? '6장을 모두 놓았어요!' : S.msg, ws = m.split(' '), h = Math.ceil(ws.length / 2); T(c, ws.slice(0, h).join(' '), 190, 506, n === 6 ? '#30d158' : S.col, 28, 'center', 900, 350); T(c, ws.slice(h).join(' '), 190, 544, n === 6 ? '#30d158' : S.col, 28, 'center', 900, 350);
        CARDS.forEach(function (d, i) { if (!S.done[d.p] && S.drag !== i) { var h = home(i); card(c, i, h.x, h.y, h.w, h.h); } });
        if (S.drag >= 0) card(c, S.drag, S.pos[0] - 178, S.pos[1] - 44, 356, 88, true);
        T(c, '뇌를 세로로 잘라 본 모형', 962, 40, 'rgba(255,255,255,.6)', 28, 'center', 700, 300);
      }
    };
  }

  window.SE7 = { body: body, brainSec: brainSec, anchor: anchor, PART: PART, ARM: ARM, LEG: LEG, off: off, mir: mir, spl: spl, line: line, at: at, sig: sig, createRoute: createRoute, createMatch: createMatch };
})();
