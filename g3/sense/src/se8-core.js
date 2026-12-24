/* 자극과 반응 8차시 「여러 가지 반응」 · 그림과 실험 (전역 SE8, 글씨·뇌는 SE1 을 빌림)
   SE8.sitter      : 책상에 걸터앉은 사람 (옆모습, 종아리가 무릎에서 움직임)
   SE8.mallet      : 고무망치
   SE8.way         : 신호가 지나는 곳(감각기관·감각신경·척수·대뇌·운동신경·근육) 그림
   SE8.createKnee  : 지도서 탐구 (가) 닿는 것을 느끼고 다리 들기 / (나) 무릎뼈 아래 치기 · 시간 재기
   SE8.createWay   : 노란 신호를 끌어 반응 경로 만들기
   SE8.createSort  : 반응 카드를 두 상자에 나누기
   과학 약속
   - 걸린 시간은 고무망치가 닿는 순간부터 다리가 올라올 때까지의 예시 값이며, 화면은 4배 느리게 보여 준다.
   - (가)의 「살짝 대기」는 무릎반사가 일어나지 않게 무릎 위쪽에, (나)는 무릎뼈 바로 아래에 댄다.
   - 무릎 실험 화면에는 신호의 길을 미리 그리지 않는다.
   - 무릎반사·손 떼기의 명령은 척수에서 나오고, 그때도 자극 정보는 대뇌로 전달된다.
   - 감각신경과 운동신경은 실제로는 한 다발로 지나가기도 한다. 그림은 단순화한 모형이다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, E = window.SE1, T = E.T, bx = E.box, dot = E.dot, lg = E.lg, rg = E.rg;
  var SEN = '#7cc4ff', MOT = '#8fe3a0', SIG = '#ffd60a';
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function path(c, d) { /* [['M',x,y],['C',...],['Q',...],['L',x,y]] */
    c.beginPath(); d.forEach(function (s) { if (s[0] === 'M') c.moveTo(s[1], s[2]); else if (s[0] === 'L') c.lineTo(s[1], s[2]); else if (s[0] === 'Q') c.quadraticCurveTo(s[1], s[2], s[3], s[4]); else if (s[0] === 'C') c.bezierCurveTo(s[1], s[2], s[3], s[4], s[5], s[6]); });
  }
  function shape(c, d, fill, line, lw) { path(c, d); c.closePath(); c.fillStyle = fill; c.fill(); if (line) { c.strokeStyle = line; c.lineWidth = lw || 2.5; c.stroke(); } }
  var SKIN = '#f0bd98', SKL = '#8c5640';

  /* ================= 걸터앉은 사람 (옆모습, 오른쪽을 봄) · 무릎 = (0,0) ================= */
  function sitter(c, x, y, k, a, o) {
    o = o || {}; c.save(); c.translate(x, y); c.scale(k, k); c.lineJoin = 'round'; c.lineCap = 'round';
    /* 책상 */
    bx(c, -330, 62, 300, 30, 8, lg(c, 0, 62, 0, 92, [[0, '#b98251'], [1, '#855a34']]), '#4f341d', 3);
    bx(c, -316, 92, 24, 208, 4, '#6d4a2c'); bx(c, -86, 92, 24, 208, 4, '#6d4a2c');
    /* 뒤쪽 다리 */
    c.save(); c.globalAlpha = .55; shape(c, [['M', -36, 20], ['C', -16, 70, -22, 150, -20, 196], ['L', 4, 196], ['C', 12, 140, 22, 70, 10, 24]], '#2c3f63'); shape(c, [['M', -22, 194], ['C', -26, 216, -16, 224, 6, 224], ['C', 34, 224, 46, 216, 34, 208], ['C', 18, 204, 10, 200, 6, 192]], '#33291f'); c.restore();
    /* 몸통 */
    shape(c, [['M', -262, 40], ['C', -282, -20, -268, -110, -240, -170], ['C', -228, -196, -176, -200, -164, -170], ['C', -146, -128, -150, -70, -158, -34], ['C', -164, -4, -168, 4, -160, 12], ['L', -172, 56], ['C', -200, 66, -244, 62, -262, 40]], lg(c, -270, 0, -150, 0, [[0, '#2f7a6a'], [1, '#49a48f']]), '#1f4f45');
    /* 목 */
    shape(c, [['M', -226, -184], ['L', -222, -212], ['L', -188, -214], ['C', -186, -196, -184, -188, -182, -182], ['Q', -204, -172, -226, -184]], SKIN, SKL);
    /* 머리 (옆얼굴) */
    shape(c, [['M', -232, -230], ['C', -246, -284, -208, -310, -178, -302], ['C', -152, -296, -144, -274, -148, -262], ['C', -148, -254, -132, -242, -134, -236], ['C', -138, -232, -146, -232, -146, -229], ['C', -144, -222, -148, -220, -150, -218], ['C', -146, -214, -148, -202, -162, -200], ['C', -184, -198, -222, -204, -232, -230]], SKIN, SKL);
    shape(c, [['M', -234, -228], ['C', -258, -268, -238, -316, -192, -316], ['C', -158, -316, -140, -296, -142, -276], ['C', -156, -282, -174, -280, -186, -272], ['C', -188, -258, -196, -250, -206, -252], ['C', -210, -236, -218, -220, -226, -214], ['Q', -232, -220, -234, -228]], '#2a1d18');
    c.beginPath(); c.ellipse(-199, -240, 8, 11, 0, 0, TAU); c.fillStyle = SKIN; c.fill(); c.strokeStyle = SKL; c.lineWidth = 2; c.stroke();
    c.strokeStyle = '#3a241a'; c.lineWidth = 3; path(c, o.eyes ? [['M', -164, -253], ['Q', -158, -258, -153, -253]] : [['M', -166, -254], ['Q', -159, -248, -152, -253]]); c.stroke(); if (o.eyes) dot(c, -158, -252, 3.2, '#1c1c1e');
    path(c, [['M', -170, -266], ['Q', -160, -271, -150, -266]]); c.stroke();
    path(c, [['M', -160, -216], ['Q', -155, -214, -150, -218]]); c.strokeStyle = '#9c4a44'; c.stroke();
    /* 팔과 손 (책상을 짚음) */
    shape(c, [['M', -232, -158], ['C', -252, -130, -258, -74, -250, -30], ['C', -248, -6, -246, 20, -244, 44], ['L', -218, 46], ['C', -220, 16, -214, -12, -214, -32], ['C', -208, -74, -196, -114, -192, -146], ['C', -196, -172, -222, -174, -232, -158]], lg(c, -255, 0, -195, 0, [[0, '#3a8d7b'], [1, '#5cb8a1']]), '#1f4f45');
    shape(c, [['M', -243, 42], ['C', -248, 52, -246, 60, -236, 62], ['L', -200, 63], ['C', -192, 62, -192, 56, -200, 55], ['L', -214, 52], ['C', -214, 46, -218, 42, -220, 44]], SKIN, SKL);
    c.strokeStyle = SKL; c.lineWidth = 1.6; [[-226, 55, -198, 58], [-230, 59, -204, 61.5]].forEach(function (q) { c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(q[2], q[3]); c.stroke(); });
    /* 허벅지 */
    shape(c, [['M', -222, 4], ['C', -170, -22, -80, -38, -10, -36], ['C', 22, -34, 38, -16, 36, 6], ['C', 34, 28, 14, 38, -8, 38], ['C', -70, 44, -140, 60, -200, 62], ['C', -236, 62, -244, 20, -222, 4]], lg(c, 0, -36, 0, 60, [[0, '#4d6aa0'], [1, '#33497a']]), '#22345c');
    /* 종아리 (무릎에서 앞으로 올라감) */
    c.save(); c.rotate(-a);
    shape(c, [['M', -26, 4], ['C', -38, 50, -30, 110, -16, 168], ['L', -15, 186], ['L', 16, 186], ['C', 18, 130, 34, 66, 30, 6], ['C', 20, -14, -16, -14, -26, 4]], lg(c, -34, 0, 34, 0, [[0, '#33497a'], [1, '#4d6aa0']]), '#22345c');
    shape(c, [['M', -13, 184], ['L', -12, 194], ['L', 13, 194], ['L', 14, 184]], SKIN, SKL, 2);
    shape(c, [['M', -17, 192], ['C', -26, 206, -24, 220, -12, 222], ['L', 46, 222], ['C', 62, 220, 58, 206, 40, 204], ['C', 26, 202, 18, 196, 14, 192], ['Q', -2, 198, -17, 192]], '#4a3a2c', '#241a12');
    path(c, [['M', -20, 214], ['L', 56, 214]]); c.strokeStyle = '#d9cdbb'; c.lineWidth = 4; c.stroke();
    c.restore();
    /* 무릎뼈 */
    c.save(); c.rotate(-a * .35); c.beginPath(); c.ellipse(23, -8, 10, 17, -.35, 0, TAU); c.fillStyle = 'rgba(255,255,255,.14)'; c.fill(); c.strokeStyle = 'rgba(225,235,255,.55)'; c.lineWidth = 2; c.setLineDash([5, 4]); c.stroke(); c.setLineDash([]); c.restore();
    c.restore();
  }
  /* 고무망치: (x,y) = 고무 머리 끝(닿는 곳) */
  function mallet(c, x, y, ang) {
    c.save(); c.translate(x, y); c.rotate(ang == null ? .62 : ang); c.lineJoin = 'round'; c.lineCap = 'round';
    c.strokeStyle = '#5f6b7c'; c.lineWidth = 17; c.beginPath(); c.moveTo(26, -8); c.lineTo(30, -150); c.stroke(); c.strokeStyle = '#d5dde8'; c.lineWidth = 11; c.stroke();
    c.strokeStyle = '#2e3848'; c.lineWidth = 20; c.beginPath(); c.moveTo(29, -110); c.lineTo(30, -152); c.stroke();
    shape(c, [['M', 0, -3], ['C', -2, -12, 6, -20, 14, -22], ['L', 48, -34], ['C', 60, -36, 66, -8, 56, 2], ['C', 50, 8, 40, 12, 30, 9], ['C', 18, 6, 4, 6, 0, -3]], lg(c, 0, -34, 40, 12, [[0, '#e8685a'], [1, '#a93228']]), '#631b14');
    c.restore();
  }

  /* ================= 신호가 지나는 곳 ================= */
  var NODE = {
    org: { p: [112, 640], n: '감각기관', col: SEN }, sen: { p: [318, 560], n: '감각신경', col: SEN },
    cord: { p: [560, 494], n: '척수', col: '#ffd9a0' }, cer: { p: [560, 215], n: '대뇌', col: '#f6bdb4' },
    mot: { p: [802, 560], n: '운동신경', col: MOT }, mus: { p: [1008, 640], n: '근육', col: MOT }
  };
  function curve(P, f) { var u = 1 - f; return [u * u * P[0][0] + 2 * u * f * P[1][0] + f * f * P[2][0], u * u * P[0][1] + 2 * u * f * P[1][1] + f * f * P[2][1]]; }
  var SEG = {
    'org>sen': [[112, 640], [200, 570], [318, 560]], 'sen>cord': [[318, 560], [440, 556], [522, 505]],
    'cord>cer': [[528, 468], [462, 360], [530, 250]], 'cer>cord': [[590, 250], [658, 360], [592, 468]],
    'cord>mot': [[598, 505], [680, 556], [802, 560]], 'mot>mus': [[802, 560], [920, 570], [1008, 640]]
  };
  function segPts(key) { var P = SEG[key], out = [], i; for (i = 0; i <= 14; i++) out.push(curve(P, i / 14)); return out; }
  function pathPts(keys) { var out = [], i; for (i = 1; i < keys.length; i++) out = out.concat(segPts(keys[i - 1] + '>' + keys[i])); return out; }
  function lenOf(P) { var s = 0, i; for (i = 1; i < P.length; i++) s += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return s; }
  function at(P, d) { var i, l; for (i = 1; i < P.length; i++) { l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (d <= l && l > 0) return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * d / l, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * d / l]; d -= l; } return P[P.length - 1]; }
  function sig(c, p, r) { r = r || 13; c.fillStyle = rg(c, p[0], p[1], 2, r * 2.8, [[0, 'rgba(255,230,90,.9)'], [1, 'rgba(255,230,90,0)']]); c.beginPath(); c.arc(p[0], p[1], r * 2.8, 0, TAU); c.fill(); bx(c, p[0] - r, p[1] - r, r * 2, r * 2, 4, SIG, '#5a4400', 3); }
  function seg(c, key, col, w, alpha) { c.save(); c.globalAlpha = alpha; var P = segPts(key); c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); P.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.strokeStyle = col; c.lineWidth = w; c.stroke(); c.restore(); }
  function cordSec(c, x, y, r) { /* 척수를 가로로 자른 모습 */
    c.save(); c.translate(x, y); c.beginPath(); c.ellipse(0, 0, r * 1.12, r, 0, 0, TAU); c.fillStyle = rg(c, -r * .3, -r * .3, 4, r * 1.3, [[0, '#fff0d4'], [1, '#dcae6c']]); c.fill(); c.strokeStyle = '#7d5626'; c.lineWidth = 3; c.stroke();
    /* 가운데 회색질: 나비 모양 */
    var k = r / 54; c.scale(k, k); c.fillStyle = '#b98a86'; c.beginPath();
    c.moveTo(0, -12); c.bezierCurveTo(8, -13, 9, -36, 17, -39); c.bezierCurveTo(25, -38, 22, -20, 24, -10); c.bezierCurveTo(42, -2, 44, 30, 28, 33); c.bezierCurveTo(13, 35, 13, 14, 0, 13);
    c.bezierCurveTo(-13, 14, -13, 35, -28, 33); c.bezierCurveTo(-44, 30, -42, -2, -24, -10); c.bezierCurveTo(-22, -20, -25, -38, -17, -39); c.bezierCurveTo(-9, -36, -8, -13, 0, -12); c.fill();
    dot(c, 0, 0, 3, '#7d5626'); c.restore();
  }
  /* o: {hi:[강조할 구간], on:[켜진 곳], names:{cord:'?'}, dim} */
  function way(c, o) {
    o = o || {}; var names = o.names || {};
    Object.keys(SEG).forEach(function (k) {
      var col = /org|sen>/.test(k) ? SEN : /mot|>mot/.test(k) ? MOT : k === 'cord>cer' ? SEN : MOT, on = o.hi && o.hi.indexOf(k) >= 0;
      seg(c, k, col, on ? 20 : 11, o.hi ? (on ? 1 : .28) : .75);
      if (on) seg(c, k, '#fff', 4, .85);
    });
    E.brain(c, NODE.cer.p[0], NODE.cer.p[1] - 8, .78, false);
    cordSec(c, NODE.cord.p[0], NODE.cord.p[1], 54);
    ['org', 'sen', 'mot', 'mus'].forEach(function (k) { var p = NODE[k].p; dot(c, p[0], p[1], 40, '#14283f'); c.strokeStyle = NODE[k].col; c.lineWidth = 5; c.beginPath(); c.arc(p[0], p[1], 40, 0, TAU); c.stroke(); });
    var LAB = { org: [112, 726], sen: [318, 640], cord: [560, 596], cer: [430, 196], mot: [802, 640], mus: [1008, 726] };
    Object.keys(NODE).forEach(function (k) { var l = LAB[k], s = names[k] || NODE[k].n; c.font = '900 34px Pretendard Variable, system-ui'; var w = Math.max(90, c.measureText(s).width + 30); bx(c, l[0] - w / 2, l[1] - 36, w, 52, 14, 'rgba(5,10,18,.93)', NODE[k].col, 2.5); T(c, s, l[0], l[1] + 2, '#fff', 34, 'center', 900); });
  }

  /* ================= 실험 1: 다리가 올라올 때까지 ================= */
  var KN = { x: 392, y: 392 }, GA = [378, 352], NA = [428, 418], HOME = [590, 250];
  var KIND = { a: { name: '(가) 닿는 것을 느끼고 다리 들기', s: '(가)', lo: .59, hi: .72, col: '#7cc4ff' }, b: { name: '(나) 무릎뼈 아래 치기', s: '(나)', lo: .22, hi: .29, col: '#ffb4a8' } };
  var SLOW = 4;
  function createKnee() {
    var S, out = [];
    function reset() { S = { a: [], b: [], drag: false, m: HOME.slice(), run: null, leg: 0, t: 0, msg: '', col: SIG }; }
    reset();
    function strike(k) {
      var K = KIND[k], v = Math.round((K.lo + Math.random() * (K.hi - K.lo)) * 100) / 100;
      S.run = { k: k, v: v, t: 0, logged: false }; S.m = (k === 'a' ? GA : NA).slice(); S.msg = '';
    }
    function avg(L) { return L.reduce(function (p, q) { return p + q; }, 0) / L.length; }
    function table(c) {
      bx(c, 700, 76, 404, 500, 18, '#101d2e', 'rgba(255,255,255,.3)', 2);
      T(c, '다리가 올라올 때까지(초)', 902, 122, '#fff', 30, 'center', 900, 384);
      T(c, '(가) 느끼고', 806, 172, KIND.a.col, 30, 'center', 900, 186); T(c, '(나) 치기', 1000, 172, KIND.b.col, 30, 'center', 900, 186);
      for (var i = 0; i < 5; i++) {
        var y = 224 + i * 56; T(c, (i + 1) + '회', 724, y, '#8fa0b8', 24, 'left', 700);
        ['a', 'b'].forEach(function (k, j) { var v = S[k][i]; T(c, v == null ? '–' : v.toFixed(2), 842 + j * 176, y, v == null ? '#566780' : '#fff', 34, 'center', 800); });
      }
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(716, 496); c.lineTo(1088, 496); c.stroke();
      T(c, '평균', 724, 546, SIG, 28, 'left', 900);
      ['a', 'b'].forEach(function (k, j) { T(c, S[k].length ? avg(S[k]).toFixed(2) : '–', 842 + j * 176, 546, SIG, 38, 'center', 900); });
    }
    return {
      reset: reset,
      info: function () { return { n: Math.min(3, S.a.length) + Math.min(3, S.b.length) }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (S.run) return false;
        if (Math.hypot(x - (S.m[0] + 70), y - (S.m[1] - 70)) < 120 || Math.hypot(x - S.m[0], y - S.m[1]) < 60) { S.drag = true; S.off = [S.m[0] - x, S.m[1] - y]; S.msg = ''; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) S.m = [clamp(x + S.off[0], 20, 660), clamp(y + S.off[1], 160, 660)]; },
      up: function () {
        if (!S.drag) return; S.drag = false;
        var da = Math.hypot(S.m[0] - GA[0], S.m[1] - GA[1]), db = Math.hypot(S.m[0] - NA[0], S.m[1] - NA[1]);
        var k = Math.min(da, db) > 52 ? null : da < db ? 'a' : 'b';
        if (!k) { if (Math.hypot(S.m[0] - HOME[0], S.m[1] - HOME[1]) > 40) { S.msg = '표시한 두 곳에만 가볍게 대요.'; S.col = '#ff8a80'; } S.m = HOME.slice(); return; }
        if (S[k].length >= 5) { S.msg = KIND[k].s + '는 5번을 모두 쟀어요.'; S.col = SIG; S.m = HOME.slice(); return; }
        strike(k);
      },
      step: function (dt) {
        S.t += dt; var R = S.run; if (!R) { S.leg += (0 - S.leg) * Math.min(1, dt * 5); return; }
        R.t += dt / SLOW;
        var rise = R.k === 'b' ? .12 : .16, start = R.v - rise;
        S.leg = R.t < start ? 0 : R.t < R.v ? (R.t - start) / rise * .66 : .66 * Math.max(0, 1 - (R.t - R.v - .12) / .2);
        S.leg = Math.min(.66, S.leg);
        if (R.t >= R.v && !R.logged) { R.logged = true; S[R.k].push(R.v); out.push('<b style="color:#1667b0">' + KIND[R.k].s + ' ' + S[R.k].length + '회</b> ' + R.v.toFixed(2) + '초' + (S[R.k].length >= 3 ? ' · 평균 ' + avg(S[R.k]).toFixed(2) + '초' : '')); }
        if (R.t > R.v + .34) { S.run = null; S.m = HOME.slice(); }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        bx(c, 0, 690, 680, 6, 3, 'rgba(255,255,255,.18)');
        var R = S.run;
        sitter(c, KN.x, KN.y, 1, S.leg, { eyes: false });
        T(c, '눈을 감고 있어요', 210, 58, '#cfe0ff', 30, 'center', 800);
        /* 대는 곳 */
        if (!R) {
          [[GA, KIND.a.col], [NA, KIND.b.col]].forEach(function (q) { c.save(); c.strokeStyle = q[1]; c.lineWidth = 4; c.setLineDash([9, 7]); c.lineDashOffset = -S.t * 16; c.beginPath(); c.arc(q[0][0], q[0][1], 30, 0, TAU); c.stroke(); c.restore(); });
          c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2.5;
          c.beginPath(); c.moveTo(GA[0] - 16, GA[1] - 26); c.lineTo(440, 274); c.stroke(); c.beginPath(); c.moveTo(NA[0] + 26, NA[1] + 16); c.lineTo(530, 500); c.stroke();
          bx(c, 320, 222, 250, 52, 12, 'rgba(5,10,18,.95)', KIND.a.col, 2.5); T(c, '(가) 살짝 대기', 445, 259, '#fff', 30, 'center', 900, 232);
          bx(c, 470, 498, 200, 90, 12, 'rgba(5,10,18,.95)', KIND.b.col, 2.5); T(c, '(나) 무릎뼈', 570, 535, '#fff', 30, 'center', 900, 184); T(c, '아래 치기', 570, 574, '#fff', 30, 'center', 900, 184);
        }
        var swing = R && R.t < .06 ? 0 : 0;
        mallet(c, S.m[0] + swing, S.m[1], .7);
        if (R && R.t < .09) { c.strokeStyle = SIG; c.lineWidth = 4; for (var i = 0; i < 6; i++) { var a = 2 + i * .7; c.beginPath(); c.moveTo(S.m[0] + Math.cos(a) * 16, S.m[1] + Math.sin(a) * 16); c.lineTo(S.m[0] + Math.cos(a) * 34, S.m[1] + Math.sin(a) * 34); c.stroke(); } }
        if (!R && !S.a.length && !S.b.length && !S.drag) T(c, '망치를 끌어요', 590, 300, SIG, 28, 'center', 800, 170);
        /* 초시계 */
        bx(c, 20, 626, 250, 112, 18, '#05080d', '#9fd3ff', 3);
        T(c, '초시계', 145, 660, '#9fd3ff', 24, 'center', 800);
        T(c, (R ? Math.min(R.t, R.v) : 0).toFixed(2) + '초', 145, 720, '#fff', 54, 'center', 900);
        if (S.msg) T(c, S.msg, 480, 670, S.col, 28, 'center', 900, 390);
        T(c, '4배 느리게 보여 줘요', 480, 724, 'rgba(255,255,255,.65)', 26, 'center', 700, 390);
        table(c);
        T(c, '값은 예시예요', 902, 614, 'rgba(255,255,255,.65)', 26, 'center', 700);
      }
    };
  }

  /* ================= 실험 2: 신호의 길 만들기 ================= */
  var TASK = [
    { t: ['닿는 것을 느끼고', '다리를 든다'], s: '느끼고 다리 들기', p: ['org', 'sen', 'cord', 'cer', 'cord', 'mot', 'mus'] },
    { t: ['무릎뼈 아래를 치자', '다리가 들린다'], s: '무릎뼈 아래 치기', p: ['org', 'sen', 'cord', 'mot', 'mus'] },
    { t: ['뜨거운 것에 닿자', '손을 뗀다'], s: '뜨거운 것에서 손 떼기', p: ['org', 'sen', 'cord', 'mot', 'mus'] }
  ];
  function createWay() {
    var S, out = [], seen = {};
    function reset() { S = { task: -1, i: 0, drag: false, pos: null, run: -1, t: 0, msg: '먼저 위에서 반응을 골라요.', col: SIG }; }
    reset();
    var BT = [0, 1, 2].map(function (i) { return { x: 12 + i * 368, y: 10, w: 360, h: 84 }; });
    function cur() { return NODE[TASK[S.task].p[S.i]].p; }
    function done() { return S.task >= 0 && S.i === TASK[S.task].p.length - 1; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 0; i < 3; i++) { var q = BT[i]; if (x > q.x && x < q.x + q.w && y > q.y && y < q.y + q.h) { S.task = i; S.i = 0; S.run = -1; S.msg = '노란 신호를 다음으로 지나갈 곳에 끌어요.'; S.col = SIG; return false; } }
        if (S.task >= 0 && !done() && Math.hypot(x - cur()[0], y - cur()[1]) < 70) { S.drag = true; S.pos = [x, y]; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) S.pos = [x, y]; },
      up: function () {
        if (!S.drag) return; S.drag = false; var P = TASK[S.task].p, now = P[S.i], hit = null, best = 82;
        Object.keys(NODE).forEach(function (k) { var d = Math.hypot(S.pos[0] - NODE[k].p[0], S.pos[1] - NODE[k].p[1]); if (d < best) { best = d; hit = k; } });
        if (!hit || hit === now) return;
        if (hit === P[S.i + 1]) {
          S.i++; S.msg = NODE[hit].n + '!'; S.col = '#30d158';
          if (done()) { S.run = S.t; S.msg = '길이 이어졌어요. 신호가 가는 것을 봐요.'; seen[S.task] = 1; out.push('<b>' + TASK[S.task].s + '</b>: ' + P.map(function (k) { return NODE[k].n; }).join(' → ')); }
        } else {
          S.col = '#ff8a80';
          if (now === 'cord' && hit === 'cer') S.msg = '이 반응의 명령은 대뇌의 판단을 거치지 않아요.';
          else if (now === 'cord' && hit === 'mot' && S.task === 0) S.msg = '느끼고 판단해서 드는 반응이에요. 어디를 거칠까요?';
          else S.msg = '바로 이어진 다음 곳을 골라요.';
        }
      },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var P = S.task >= 0 ? TASK[S.task].p : null, hi = [], i;
        if (P) for (i = 1; i <= S.i; i++) hi.push(P[i - 1] + '>' + P[i]);
        way(c, { hi: hi });
        TASK.forEach(function (k, j) { var q = BT[j], on = S.task === j; bx(c, q.x, q.y, q.w, q.h, 16, on ? '#0a66c2' : 'rgba(255,255,255,.1)', on ? '#fff' : 'rgba(255,255,255,.35)', 3); T(c, k.t[0], q.x + q.w / 2, q.y + 36, '#fff', 28, 'center', 900, q.w - 20); T(c, k.t[1] + (seen[j] ? ' ✓' : ''), q.x + q.w / 2, q.y + 72, '#fff', 28, 'center', 900, q.w - 20); });
        if (S.task >= 0) {
          if (done()) {
            var L = pathPts(P), tot = lenOf(L), d = ((S.t - S.run) * 300) % (tot + 260);
            sig(c, at(L, Math.min(d, tot)), 13);
            if (S.task > 0) { var U = segPts('cord>cer'), dd = clamp(d - lenOf(pathPts(['org', 'sen', 'cord'])), 0, lenOf(U)); if (dd > 0) sig(c, at(U, dd), 9); bx(c, 704, 300, 400, 96, 14, 'rgba(5,10,18,.94)', '#ffd60a', 2.5); T(c, '이때 자극은', 904, 339, '#fff', 30, 'center', 900, 380); T(c, '대뇌에도 전달돼요', 904, 378, '#ffd60a', 30, 'center', 900, 380); }
          } else {
            var p = S.drag ? S.pos : cur(); sig(c, p, 17 + Math.sin(S.t * 6) * 2);
          }
        }
        bx(c, 200, 682, 720, 66, 14, 'rgba(5,10,18,.95)'); T(c, S.msg, 560, 726, S.col, 29, 'center', 900, 690);
      }
    };
  }

  /* ================= 실험 3: 반응 카드 나누기 ================= */
  var CARDS = [
    { k: 'c', t: ['날아오는 공을 보고', '방망이를 휘두른다'] }, { k: 'r', t: ['뜨거운 것에 닿자', '손을 뗀다'] },
    { k: 'r', t: ['밝은 빛을 보자', '동공이 작아진다'] }, { k: 'c', t: ['팔에 앉은 모기를', '보고 손으로 쫓는다'] },
    { k: 'c', t: ['컵을 보고', '물을 따른다'] }, { k: 'r', t: ['코에 먼지가 들어와', '재채기가 난다'] },
    { k: 'r', t: ['무릎뼈 아래를 치자', '다리가 들린다'] }, { k: 'c', t: ['흔들리는 배에서', '손잡이를 잡는다'] }
  ];
  var BOX = { c: { x: 10, n: '의식적 반응', col: '#7cc4ff' }, r: { x: 750, n: '무조건반사', col: '#ffb4a8' } };
  function createSort() {
    var S, out = [];
    function reset() { S = { done: [], drag: -1, pos: null, msg: '', col: SIG, t: 0 }; }
    reset();
    function home(i) { return { x: 382, y: 6 + i * 86, w: 356, h: 80 }; }
    function has(i) { return S.done.indexOf(i) >= 0; }
    function card(c, i, x, y, w, h, fill, line) { bx(c, x, y, w, h, 14, fill, line, 3); T(c, CARDS[i].t[0], x + w / 2, y + h / 2 - 7, '#fff', 28, 'center', 800, w - 18); T(c, CARDS[i].t[1], x + w / 2, y + h / 2 + 29, '#fff', 28, 'center', 800, w - 18); }
    return {
      reset: reset,
      info: function () { return { n: S.done.length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) { for (var i = 0; i < 8; i++) { var h = home(i); if (!has(i) && x > h.x && x < h.x + h.w && y > h.y && y < h.y + h.h) { S.drag = i; S.pos = [x, y]; S.msg = ''; return true; } } return false; },
      move: function (x, y) { if (S.drag >= 0) S.pos = [x, y]; },
      up: function () {
        if (S.drag < 0) return; var i = S.drag, x = S.pos[0]; S.drag = -1; S.pos = null;
        var to = x < 372 ? 'c' : x > 748 ? 'r' : null; if (!to) return;
        if (to === CARDS[i].k) { S.done.push(i); S.msg = '맞아요!'; S.col = '#30d158'; out.push('<b style="color:#1f9a4a">○</b> ' + CARDS[i].t.join(' ') + ' → <b>' + BOX[to].n + '</b>'); }
        else { S.msg = '대뇌의 판단을 거치는지 생각해요.'; S.col = '#ff8a80'; }
      },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        ['c', 'r'].forEach(function (k) {
          var B = BOX[k], n = 0; bx(c, B.x, 8, 360, 686, 18, 'rgba(255,255,255,.05)', B.col, 3);
          T(c, B.n, B.x + 180, 62, B.col, 40, 'center', 900, 340);
          S.done.forEach(function (i) { if (CARDS[i].k !== k) return; card(c, i, B.x + 12, 90 + n * 112, 336, 100, 'rgba(48,209,88,.18)', '#30d158'); n++; });
        });
        CARDS.forEach(function (d, i) { if (!has(i) && S.drag !== i) { var h = home(i); card(c, i, h.x, h.y, h.w, h.h, '#1d2b3f', 'rgba(255,255,255,.45)'); } });
        if (S.drag >= 0) card(c, S.drag, S.pos[0] - 178, S.pos[1] - 40, 356, 80, '#1e4f86', SIG);
        var m = S.done.length === 8 ? '8장을 모두 나눴어요!' : S.msg;
        if (m) { bx(c, 200, 700, 720, 56, 14, 'rgba(5,10,18,.96)'); T(c, m, 560, 739, S.done.length === 8 ? '#30d158' : S.col, 30, 'center', 900, 690); }
      }
    };
  }

  window.SE8 = { sitter: sitter, mallet: mallet, way: way, pathPts: pathPts, segPts: segPts, lenOf: lenOf, at: at, sig: sig, NODE: NODE, createKnee: createKnee, createWay: createWay, createSort: createSort };
})();
