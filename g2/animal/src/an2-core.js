/* 동물과 에너지 2차시 「소화계와 침의 작용」 · 몸속 그림과 실험 (전역 AN2, 그림 도구는 AN1 을 빌림)
   AN2.createRoute  : 삼킨 주먹밥을 끌어 소화관을 따라 보내고, 소화샘을 눌러 액이 가는 길 보기
   AN2.createSaliva : 침의 소화 작용 탐구 (녹말 용액 + 증류수 / 침 희석액, 35~40 ℃, 녹말·당 검출)
   과학 약속
   - 몸은 마주 본 모습: 몸의 오른쪽 = 화면 왼쪽(간·쓸개·맹장), 몸의 왼쪽 = 화면 오른쪽(위·이자 꼬리). 머리는 옆모습.
   - 음식은 소화관만 지난다. 간·쓸개·이자·침샘 속은 지나지 않고, 액만 흘러 들어온다.
   - 그림의 길이·굵기·색은 알아보기 쉽게 단순화한 모형. 작은창자는 실제로 훨씬 길다.
   - 아이오딘 용액: 녹말이 있으면 청람색. 베네딕트 용액: 당(엿당 등)이 있으면 데운 뒤 황적색.
   - 실험 결과는 예시이고, 침 희석액을 넣은 시험관은 35~40 ℃에서 10분 뒤의 모습이다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, F = 'px Pretendard Variable, Pretendard, system-ui';
  function A() { return window.AN1; }
  function T(c, s, x, y, col, px, al, wt, max) { A().T(c, s, x, y, col, px, al, wt, max); }
  function box(c, x, y, w, h, r, f, l, lw) { A().box(c, x, y, w, h, r, f, l, lw); }
  function spl(c, P, closed, keep) {
    var n = P.length, g = function (i) { return closed ? P[(i + n) % n] : P[Math.max(0, Math.min(n - 1, i))]; };
    if (!keep) c.beginPath(); c.moveTo(P[0][0], P[0][1]);
    for (var i = 0; i < (closed ? n : n - 1); i++) { var a = g(i - 1), b = g(i), d = g(i + 1), e = g(i + 2); c.bezierCurveTo(b[0] + (d[0] - a[0]) / 6, b[1] + (d[1] - a[1]) / 6, d[0] - (e[0] - b[0]) / 6, d[1] - (e[1] - b[1]) / 6, d[0], d[1]); }
    if (closed) c.closePath();
  }
  function sample(P, m) {
    var n = P.length, o = [], g = function (i) { return P[Math.max(0, Math.min(n - 1, i))]; };
    for (var i = 0; i < n - 1; i++) for (var k = 0; k < m; k++) {
      var t = k / m, a = g(i - 1), b = g(i), d = g(i + 1), e = g(i + 2), q = [0, 0];
      for (var j = 0; j < 2; j++) q[j] = .5 * (2 * b[j] + (d[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * t * t + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * t * t * t);
      o.push(q);
    }
    o.push(P[n - 1]); return o;
  }

  /* ================= 몸 좌표 (폭 600 × 높이 900) ================= */
  var HEAD = [[308, 20], [262, 34], [238, 68], [231, 100], [229, 116], [224, 126], [212, 142], [200, 156], [204, 163], [222, 167], [221, 178], [231, 188], [223, 197], [229, 210], [228, 224], [240, 240], [262, 248], [284, 252], [288, 268], [284, 296], [356, 298], [352, 262], [356, 236], [378, 206], [396, 165], [398, 112], [384, 64], [350, 30]];
  var TORSO = [[286, 282], [282, 298], [236, 316], [176, 332], [126, 362], [98, 420], [82, 510], [70, 620], [62, 760], [52, 930], [128, 930], [132, 760], [140, 620], [152, 520], [162, 600], [176, 700], [164, 800], [150, 930], [470, 930], [456, 800], [444, 700], [458, 600], [468, 520], [480, 620], [488, 760], [492, 930], [568, 930], [558, 760], [550, 620], [538, 510], [522, 420], [494, 362], [444, 332], [384, 316], [358, 298], [354, 282]];
  var PATH = {
    mouth: [[232, 188], [256, 190], [284, 192], [304, 200], [314, 214]],
    eso: [[314, 214], [316, 250], [314, 300], [310, 370], [312, 420], [320, 448], [330, 470]],
    sto: [[330, 470], [352, 492], [384, 508], [400, 535], [388, 562], [356, 576], [320, 578], [284, 576]],
    small: [[284, 576], [262, 574], [245, 581], [238, 602], [240, 628], [255, 645], [288, 649], [325, 640], [352, 630], [384, 650], [399, 694], [374, 714], [332, 702], [290, 718], [250, 704], [230, 720], [250, 736], [296, 730], [342, 742], [384, 730], [398, 750], [372, 766], [332, 754], [290, 772], [250, 758], [232, 772], [252, 790], [292, 786], [268, 800], [234, 794], [208, 770]],
    large: [[208, 770], [197, 735], [192, 695], [196, 664], [216, 660], [250, 678], [310, 687], [372, 674], [412, 640], [430, 612], [446, 634], [444, 700], [438, 760], [418, 796], [382, 802], [350, 794], [326, 812], [310, 840], [303, 868], [302, 890]]
  };
  var ORDER = ['mouth', 'eso', 'sto', 'small', 'large', 'anus'];
  var NAME = { mouth: '입', eso: '식도', sto: '위', small: '작은창자', large: '큰창자', anus: '항문', sal: '침샘', liver: '간', gall: '쓸개', panc: '이자' };
  var DOES = {
    mouth: '이로 잘게 부수고 침과 섞어요.', eso: '음식물을 위로 내려보내요.', sto: '음식물을 잠시 저장하고 위액을 분비해요.',
    small: '영양소를 소화하고, 영양소와 대부분의 물을 흡수해요.', large: '흡수되고 남은 것에서 물을 흡수해요.', anus: '남은 것을 몸 밖으로 내보내요.',
    sal: '침을 만들어 입안으로 보내요.', liver: '쓸개즙을 만들어 쓸개로 보내요.', gall: '쓸개즙을 저장했다가 작은창자로 보내요.', panc: '이자액을 만들어 작은창자로 보내요.'
  };
  /* 소화관 한 줄 길: 점과 누적 길이 */
  var PTS = [], LEN = [], RANGE = {};
  (function () {
    var acc = 0, prev = null;
    ['mouth', 'eso', 'sto', 'small', 'large'].forEach(function (k) {
      var from = acc;
      sample(PATH[k], 10).forEach(function (p) { if (prev) acc += Math.hypot(p[0] - prev[0], p[1] - prev[1]); PTS.push(p); LEN.push(acc); prev = p; });
      RANGE[k] = [from, acc];
    });
    RANGE.anus = [acc - 14, acc]; RANGE.large[1] = acc - 14;
  })();
  var TOTAL = LEN[LEN.length - 1];
  function at(s) { s = Math.max(0, Math.min(TOTAL, s)); var i = 1; while (i < LEN.length - 1 && LEN[i] < s) i++; var a = PTS[i - 1], b = PTS[i], f = (s - LEN[i - 1]) / Math.max(.001, LEN[i] - LEN[i - 1]); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }
  function organAt(s) { for (var i = 0; i < ORDER.length; i++) if (s <= RANGE[ORDER[i]][1] + .01) return ORDER[i]; return 'anus'; }

  /* 소화샘 윤곽과 액이 흐르는 관 */
  var LIVER = [[153, 530], [164, 482], [200, 456], [250, 446], [305, 454], [350, 466], [378, 480], [346, 494], [306, 510], [278, 534], [240, 556], [198, 578], [166, 592], [152, 570]];
  var GALL = [[250, 536], [258, 548], [250, 566], [238, 584], [224, 588], [218, 576], [224, 560], [238, 546]];
  var PANC = [[250, 598], [270, 596], [300, 604], [340, 598], [386, 580], [424, 562], [444, 564], [440, 578], [412, 594], [380, 610], [340, 624], [305, 630], [290, 644], [268, 644], [254, 628]];
  var SALS = [[[316, 160], [330, 164], [334, 182], [326, 200], [314, 204], [306, 190], [308, 172]], [[284, 230], [302, 228], [310, 238], [298, 246], [282, 242]], [[248, 214], [268, 212], [278, 220], [264, 226], [250, 224]]];
  var DUCT = {
    sal: [[[312, 180], [290, 172], [268, 180], [262, 188]], [[290, 232], [270, 220], [254, 204]], [[262, 216], [252, 204]]],
    liver: [[[268, 514], [262, 530], [252, 544], [240, 552]]],
    gall: [[[240, 560], [258, 556], [262, 580], [256, 596], [242, 606]]],
    panc: [[[430, 570], [380, 594], [320, 614], [280, 620], [260, 612], [242, 606]]]
  };

  /* ---------- 질감 있는 기관 ---------- */
  function organ(c, P, c0, c1, c2, line, gx, gy, r) {
    var sm = r < 60 ? .35 : 1;
    spl(c, P, true); var g = c.createRadialGradient(gx, gy, 4, gx, gy, r); g.addColorStop(0, c0); g.addColorStop(.55, c1); g.addColorStop(1, c2); c.fillStyle = g; c.fill();
    c.save(); spl(c, P, true); c.clip();
    c.shadowColor = 'rgba(40,5,5,.55)'; c.shadowBlur = 16 * sm; c.shadowOffsetX = -7 * sm; c.shadowOffsetY = -8 * sm; c.lineWidth = 14 * sm; c.strokeStyle = 'rgba(60,10,10,.55)';
    c.beginPath(); c.rect(-200, -200, 1000, 1300); spl(c, P, true, true); c.stroke(); c.restore();
    spl(c, P, true); c.strokeStyle = line; c.lineWidth = 2.6; c.stroke();
  }
  function seg(c, a, b, w, col) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }
  function pline(c, S, off) { off = off || [0, 0]; c.beginPath(); S.forEach(function (p, i) { if (i) c.lineTo(p[0] + off[0], p[1] + off[1]); else c.moveTo(p[0] + off[0], p[1] + off[1]); }); }
  /* 둥근 관: 조금씩 이어 그려 겹치는 곳이 위아래로 보이게 */
  function pipe(c, S, w, edge, base, light, folds) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    for (var i = 0; i < S.length - 1; i += 8) {
      var part = S.slice(i, i + 10);
      c.lineCap = i ? 'butt' : 'round';
      pline(c, part); c.strokeStyle = edge; c.lineWidth = w + 4; c.stroke();
      c.lineCap = 'round';
      pline(c, part); c.strokeStyle = base; c.lineWidth = w; c.stroke();
      if (folds) { var a = part[4], b = part[5]; if (a && b) { var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; c.strokeStyle = folds; c.lineWidth = 1.4; c.beginPath(); c.moveTo(a[0] - dy / L * w * .46, a[1] + dx / L * w * .46); c.quadraticCurveTo(a[0] + dx / L * 5, a[1] + dy / L * 5, a[0] + dy / L * w * .46, a[1] - dx / L * w * .46); c.stroke(); } }
    }
    c.save(); c.globalAlpha = .75; pline(c, S, [-w * .07, -w * .13]); c.strokeStyle = light; c.lineWidth = w * .26; c.lineCap = 'round'; c.stroke(); c.restore();
  }
  function colon(c) {
    var S = sample(PATH.large, 16), acc = 0, i, B = [], G = [];
    /* 맹장과 막창자꼬리 */
    c.lineCap = 'round'; c.lineJoin = 'round'; var ap = sample([[204, 796], [212, 812], [226, 818], [230, 832]], 10); pline(c, ap); c.strokeStyle = '#7b3f2c'; c.lineWidth = 11; c.stroke(); pline(c, ap); c.strokeStyle = '#d8987a'; c.lineWidth = 7; c.stroke();
    var up = [], low = []; S.forEach(function (p) { if (low.length || (p[1] > 806 && p[0] < 340)) low.push(p); else up.push(p); }); low.unshift(up[up.length - 1]);
    var main = [[204, 788]].concat(up);
    for (i = 1; i < main.length; i++) { var d = Math.hypot(main[i][0] - main[i - 1][0], main[i][1] - main[i - 1][1]); var before = acc; acc += d; if (Math.floor(acc / 23) > Math.floor(before / 23)) B.push({ p: main[i], q: main[i - 1] }); else if (Math.floor((acc + 11.5) / 23) > Math.floor((before + 11.5) / 23)) G.push({ p: main[i], q: main[i - 1] }); }
    function layer(col, extra) {
      c.fillStyle = col; c.strokeStyle = col;
      pline(c, low); c.lineWidth = 21 + extra * 2; c.stroke(); pline(c, main); c.lineWidth = 31 + extra * 2; c.stroke();
      G.forEach(function (g) { c.beginPath(); c.arc(g.p[0], g.p[1], 19 + extra, 0, TAU); c.fill(); });
      c.beginPath(); c.arc(206, 782, 21 + extra, 0, TAU); c.fill();
    }
    layer('#7d452f', 2.6); layer('#d38e6d', 0);
    c.save(); c.globalAlpha = .9; pline(c, main); c.strokeStyle = '#e2a482'; c.lineWidth = 24; c.stroke(); c.restore();
    G.forEach(function (g) { var r = c.createRadialGradient(g.p[0] - 6, g.p[1] - 8, 1, g.p[0], g.p[1], 18); r.addColorStop(0, 'rgba(255,214,186,.95)'); r.addColorStop(1, 'rgba(255,214,186,0)'); c.fillStyle = r; c.beginPath(); c.arc(g.p[0], g.p[1], 18, 0, TAU); c.fill(); });
    B.forEach(function (b) { var dx = b.p[0] - b.q[0], dy = b.p[1] - b.q[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, x = b.p[0], y = b.p[1]; c.strokeStyle = 'rgba(125,69,47,.75)'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(x + nx * 16, y + ny * 16); c.quadraticCurveTo(x + dx / L * 6, y + dy / L * 6, x - nx * 16, y - ny * 16); c.stroke(); });
    pline(c, main); c.strokeStyle = 'rgba(160,95,66,.45)'; c.lineWidth = 3.5; c.stroke();
    pline(c, low, [-4, -1]); c.strokeStyle = 'rgba(255,214,186,.55)'; c.lineWidth = 5; c.stroke();
  }
  function bodyShape(c) {
    var skin = c.createLinearGradient(60, 0, 560, 0); skin.addColorStop(0, '#b77f63'); skin.addColorStop(.25, '#e7b597'); skin.addColorStop(.6, '#f0c3a5'); skin.addColorStop(1, '#b47c61');
    spl(c, TORSO, true); c.fillStyle = skin; c.fill(); c.strokeStyle = '#8a5540'; c.lineWidth = 2.4; c.stroke();
    /* 속이 보이도록 몸통 안쪽을 옅게 */
    c.save(); spl(c, TORSO, true); c.clip(); var g = c.createRadialGradient(310, 620, 40, 310, 620, 260); g.addColorStop(0, 'rgba(120,45,40,.55)'); g.addColorStop(.75, 'rgba(120,45,40,.32)'); g.addColorStop(1, 'rgba(120,45,40,0)'); c.fillStyle = g; c.fillRect(0, 300, 620, 620); c.restore();
    c.strokeStyle = 'rgba(138,85,64,.55)'; c.lineWidth = 2.2; c.lineCap = 'round';
    [[282, 322, 232, 330, 176, 340], [358, 322, 408, 330, 464, 340], [152, 520, 150, 470, 168, 430], [468, 520, 470, 470, 452, 430]].forEach(function (q) { c.beginPath(); c.moveTo(q[0], q[1]); c.quadraticCurveTo(q[2], q[3], q[4], q[5]); c.stroke(); });
    /* 머리(옆모습) */
    var hg = c.createRadialGradient(270, 110, 20, 310, 150, 190); hg.addColorStop(0, '#f6cdb0'); hg.addColorStop(1, '#d59c7e');
    spl(c, HEAD, true); c.fillStyle = hg; c.fill(); c.strokeStyle = '#8a5540'; c.lineWidth = 2.4; c.stroke();
    /* 머리카락 */
    var hair = [[308, 16], [262, 30], [236, 64], [240, 76], [264, 62], [296, 66], [322, 84], [330, 112], [346, 118], [362, 132], [360, 168], [372, 196], [388, 190], [402, 150], [402, 100], [386, 56], [352, 26]];
    spl(c, hair, true); var k = c.createLinearGradient(260, 20, 400, 180); k.addColorStop(0, '#5b4036'); k.addColorStop(1, '#2b1d18'); c.fillStyle = k; c.fill();
    c.strokeStyle = 'rgba(160,125,105,.22)'; c.lineWidth = 1.4; for (var i = 0; i < 9; i++) { c.beginPath(); c.moveTo(252 + i * 5, 52 - i * 2); c.bezierCurveTo(300 + i * 8, 30 + i * 6, 366 + i * 3, 64 + i * 8, 368 + i * 3, 128 + i * 7); c.stroke(); }
    /* 귀 · 눈 · 눈썹 · 콧구멍 */
    c.beginPath(); c.ellipse(346, 144, 13, 22, .12, 0, TAU); c.fillStyle = '#e9b597'; c.fill(); c.strokeStyle = '#8a5540'; c.lineWidth = 2; c.stroke();
    c.beginPath(); c.moveTo(350, 130); c.bezierCurveTo(336, 134, 340, 148, 346, 152); c.bezierCurveTo(350, 156, 346, 162, 342, 160); c.stroke();
    c.beginPath(); c.moveTo(238, 124); c.quadraticCurveTo(250, 116, 262, 124); c.quadraticCurveTo(250, 130, 238, 124); c.fillStyle = '#fff'; c.fill(); c.fillStyle = '#3a2620'; c.beginPath(); c.arc(246, 123.5, 3.8, 0, TAU); c.fill();
    c.strokeStyle = '#4a302a'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(236, 122); c.quadraticCurveTo(250, 113, 265, 124); c.stroke(); c.lineWidth = 4; c.beginPath(); c.moveTo(233, 106); c.quadraticCurveTo(250, 98, 270, 106); c.stroke();
    c.lineWidth = 1.8; c.beginPath(); c.moveTo(208, 160); c.quadraticCurveTo(216, 154, 222, 162); c.stroke();
    /* 입안(잘라 본 모습): 입천장 · 혀 · 이 · 인두 */
    spl(c, [[228, 184], [244, 172], [274, 168], [304, 176], [324, 196], [328, 220], [320, 236], [304, 226], [290, 214], [262, 214], [240, 206], [229, 194]], true); c.fillStyle = '#6e2a2c'; c.fill(); c.strokeStyle = '#a34e4c'; c.lineWidth = 2.4; c.stroke();
    spl(c, [[240, 200], [256, 194], [282, 192], [300, 200], [310, 218], [306, 230], [290, 218], [262, 216], [244, 208]], true); var tg = c.createLinearGradient(0, 190, 0, 228); tg.addColorStop(0, '#ef8b8c'); tg.addColorStop(1, '#b8494f'); c.fillStyle = tg; c.fill();
    c.fillStyle = '#fbf6ea'; c.strokeStyle = '#9b8f7c'; c.lineWidth = 1; [[232, 179, 6, 10], [240, 176, 7, 9], [249, 174, 8, 8], [233, 196, 6, -9], [241, 199, 7, -8]].forEach(function (t) { c.beginPath(); c.roundRect(t[0], t[3] < 0 ? t[1] + t[3] + 4 : t[1], t[2], Math.abs(t[3]), 2); c.fill(); c.stroke(); });
  }
  var LAYER = null;
  function paintOrgans(c) {
    bodyShape(c);
    /* 식도 */
    pipe(c, sample(PATH.eso, 16), 15, '#7e3b36', '#e08b7c', '#f0a999', null);
    /* 이자(위 뒤) */
    organ(c, PANC, '#ffe2a0', '#e9b95a', '#b98a33', '#7f5a1c', 300, 605, 150);
    c.fillStyle = 'rgba(150,100,30,.32)'; var r = A().rnd(9), i; for (i = 0; i < 70; i++) { var x = 258 + r() * 180, y = 568 + r() * 68; c.save(); spl(c, PANC, true); c.clip(); c.beginPath(); c.arc(x, y, 2 + r() * 3, 0, TAU); c.fill(); c.restore(); }
    /* 작은창자 · 큰창자 */
    pipe(c, sample(PATH.small.slice(8), 16), 19, '#8a3f3c', '#eaa093', '#f6bdb1', 'rgba(150,65,60,.4)');
    colon(c);
    /* 위 */
    var ST = [[320, 462], [344, 440], [386, 434], [422, 456], [434, 500], [426, 546], [398, 578], [356, 595], [310, 594], [282, 586], [281, 567], [310, 562], [344, 550], [360, 525], [352, 500], [326, 486]];
    organ(c, ST, '#ffc4b4', '#e88580', '#b64e55', '#83333a', 402, 482, 135);
    c.save(); spl(c, ST, true); c.clip(); c.strokeStyle = 'rgba(131,51,58,.28)'; c.lineWidth = 2; for (i = 0; i < 6; i++) { c.beginPath(); c.moveTo(336 + i * 16, 446 + i * 6); c.bezierCurveTo(390 + i * 9, 478 + i * 10, 388 + i * 5, 548 + i * 6, 318 + i * 9, 570 + i * 6); c.stroke(); } c.restore();
    /* 십이지장(작은창자의 첫 부분) */
    pipe(c, sample(PATH.small.slice(0, 10), 16), 22, '#8a3f3c', '#eaa093', '#f6bdb1', 'rgba(150,65,60,.4)');
    /* 간 */
    organ(c, LIVER, '#c4705a', '#9b4136', '#6b231f', '#4e1613', 215, 490, 165);
    c.strokeStyle = 'rgba(255,205,190,.45)'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(292, 453); c.bezierCurveTo(286, 476, 296, 498, 290, 522); c.stroke();
    /* 쓸개 · 관 */
    organ(c, GALL, '#c8e58a', '#7fa93e', '#4c6b20', '#34501a', 236, 556, 46);
    c.lineCap = 'round'; ['gall', 'panc'].forEach(function (k) { var S = sample(DUCT[k][0], 12); pline(c, S); c.strokeStyle = k === 'gall' ? '#4c6b20' : '#8a6420'; c.lineWidth = k === 'gall' ? 5 : 3.4; c.stroke(); if (k === 'gall') { pline(c, S); c.strokeStyle = '#a9cd5e'; c.lineWidth = 2.4; c.stroke(); } });
    /* 침샘 */
    SALS.forEach(function (s) { organ(c, s, '#fff0c4', '#f0cd78', '#c99a45', '#8d6a28', s[0][0], s[0][1] + 8, 44); c.fillStyle = 'rgba(150,108,40,.4)'; var rr = A().rnd(s[0][0]); for (var i = 0; i < 10; i++) { c.beginPath(); c.arc(s[0][0] - 8 + rr() * 22, s[0][1] + 4 + rr() * 26, 1.8, 0, TAU); c.save(); spl(c, s, true); c.clip(); c.beginPath(); c.arc(s[0][0] - 8 + rr() * 22, s[0][1] + 4 + rr() * 26, 2, 0, TAU); c.fill(); c.restore(); } });
    DUCT.sal.forEach(function (d) { pline(c, sample(d, 10)); c.strokeStyle = 'rgba(214,170,80,.95)'; c.lineWidth = 2.6; c.stroke(); });
  }
  /* 몸 그림 (world 600×900 을 (x,y) 왼쪽 위, 배율 k) · 한 번만 계산해 둠 */
  function body(c, x, y, k) {
    if (!LAYER) { LAYER = document.createElement('canvas'); LAYER.width = 1200; LAYER.height = 1800; var g = LAYER.getContext('2d'); g.scale(2, 2); paintOrgans(g); }
    c.drawImage(LAYER, x, y, 600 * k, 900 * k);
  }
  /* 강조: (몸 좌표계 안에서) 기관 하나를 노랗게 */
  function glow(c, key, a) {
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = a == null ? 1 : a;
    function ring(P) { spl(c, P, true); c.strokeStyle = 'rgba(255,214,10,.4)'; c.lineWidth = 14; c.stroke(); c.strokeStyle = '#ffd60a'; c.lineWidth = 4.5; c.stroke(); }
    function line(S, w) { pline(c, S); c.strokeStyle = 'rgba(255,214,10,.42)'; c.lineWidth = w; c.stroke(); c.strokeStyle = '#fff2a0'; c.lineWidth = 4; c.stroke(); }
    if (key === 'liver') ring(LIVER); else if (key === 'gall') ring(GALL); else if (key === 'panc') ring(PANC); else if (key === 'sal') SALS.forEach(ring);
    else if (key === 'anus') { c.beginPath(); c.arc(302, 890, 14, 0, TAU); c.strokeStyle = '#ffd60a'; c.lineWidth = 5; c.stroke(); }
    else line(sample(PATH[key], 8), { mouth: 20, eso: 22, sto: 44, small: 24, large: 34 }[key]);
    c.restore();
  }
  /* 액이 흐르는 방울: p = 0~1 */
  function juice(c, key, p) {
    DUCT[key].forEach(function (d) { var S = sample(d, 14); for (var j = 0; j < 3; j++) { var q = p * 1.3 - j * .14; if (q < 0 || q > 1) continue; var pt = S[Math.round(q * (S.length - 1))]; c.fillStyle = key === 'sal' ? '#dff4ff' : key === 'panc' ? '#ffe27a' : '#c6f26a'; c.strokeStyle = '#1b2a10'; c.lineWidth = 1.5; c.beginPath(); c.arc(pt[0], pt[1], 6, 0, TAU); c.fill(); c.stroke(); } });
  }
  var GLANDPOS = { sal: [320, 184], liver: [198, 505], gall: [236, 566], panc: [372, 600] };
  function glandAt(x, y) { /* 몸 좌표 */
    var d = function (a, b) { return Math.hypot(x - a, y - b); };
    if (d(236, 566) < 30) return 'gall';
    if (d(320, 184) < 34 || d(295, 236) < 24 || d(262, 220) < 22) return 'sal';
    if (x > 150 && x < 330 && y > 446 && y < 585 && !(x > 278 && y > 520)) return 'liver';
    if (x > 250 && x < 448 && y > 566 && y < 644) return 'panc';
    return null;
  }

  /* ================= 실험 1: 음식이 가는 길 ================= */
  function createRoute() {
    var S, out = [], seen = {}, K = .84, OX = 50, OY = -7;
    function reset() { S = { s: 0, max: -1, drag: false, t: 0, cur: null, anim: null, got: {} }; }
    reset();
    function visit(k) {
      if (S.got[k]) return; S.got[k] = 1; seen[k] = 1;
      var gl = !RANGE[k];
      out.push('<b style="color:' + (gl ? '#9fd3ff' : '#ffd60a') + '">' + (gl ? '소화샘 ' : '지나감 · ') + NAME[k] + '</b> ' + DOES[k]);
    }
    function P(x, y) { return [(x - OX) / K, (y - OY) / K]; }
    function near(q) { var best = -1, bd = 1e9; for (var i = 0; i < PTS.length; i++) { if (LEN[i] < S.s - 50 || LEN[i] > S.s + 70) continue; var d = Math.hypot(PTS[i][0] - q[0], PTS[i][1] - q[1]); if (d < bd) { bd = d; best = i; } } return bd < 90 ? LEN[best] : null; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var q = P(x, y), f = at(S.s);
        if (Math.hypot(q[0] - f[0], q[1] - f[1]) < 52) { S.drag = true; S.cur = organAt(S.s); visit(S.cur); return true; }
        var g = glandAt(q[0], q[1]); if (g) { visit(g); S.anim = { k: g, t: 0 }; S.cur = g; }
        return false;
      },
      move: function (x, y) {
        if (!S.drag) return; var s = near(P(x, y)); if (s == null) return;
        S.s = s; S.cur = organAt(s); if (s >= TOTAL - 3) { S.cur = 'anus'; S.s = TOTAL; } visit(S.cur);
      },
      up: function () { S.drag = false; },
      step: function (dt) { S.t += dt; if (S.anim) { S.anim.t += dt; if (S.anim.t > 2.4) S.anim = null; } },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        c.save(); c.translate(OX, OY); c.scale(K, K);
        body(c, 0, 0, 1);
        if (S.anim) { glow(c, S.anim.k, .65 + .35 * Math.sin(S.t * 6)); juice(c, S.anim.k, (S.anim.t % 1.2) / 1.2); }
        /* 지나온 길 */
        if (S.s > 2) { var T0 = []; for (var i = 0; i < PTS.length && LEN[i] <= S.s; i++) T0.push(PTS[i]); pline(c, T0); c.lineCap = 'round'; c.lineJoin = 'round'; c.setLineDash([2, 10]); c.strokeStyle = '#fff7b0'; c.lineWidth = 4.5; c.stroke(); c.setLineDash([]); }
        var f = at(S.s);
        c.beginPath(); c.arc(f[0], f[1], 22 + 3 * Math.sin(S.t * 4), 0, TAU); c.strokeStyle = S.drag ? '#fff' : '#ffd60a'; c.lineWidth = 3; c.stroke();
        A().riceBall(c, f[0], f[1] + 16, .19);
        c.restore();
        /* 오른쪽: 지금 있는 곳 */
        var cur = S.cur;
        box(c, 600, 24, 496, 250, 22, '#17283d', cur ? '#ffd60a' : 'rgba(255,255,255,.25)', 3);
        if (!cur) { T(c, '주먹밥을 끌어', 848, 108, '#fff', 46, 'center', 900); T(c, '길을 따라 보내요', 848, 170, '#fff', 46, 'center', 900); T(c, '다른 기관은 눌러 보세요', 848, 236, '#9fd3ff', 33); }
        else {
          T(c, RANGE[cur] ? '음식이 지금 있는 곳' : '눌러 본 곳 (액만 보냄)', 848, 70, RANGE[cur] ? '#cfe0ff' : '#9fd3ff', 30, 'center', 700);
          T(c, NAME[cur], 848, 148, '#ffd60a', 64, 'center', 900);
          wrap(c, DOES[cur], 848, 206, 460, 31);
        }
        box(c, 600, 292, 496, 444, 22, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.2)', 2);
        T(c, '음식이 지나간 순서', 848, 338, '#cfe0ff', 30, 'center', 800);
        ORDER.forEach(function (k, i) { var y = 356 + i * 46, on = !!S.got[k]; box(c, 640, y, 190, 40, 10, on ? '#6b5200' : '#1b2a3e', on ? '#ffd60a' : 'rgba(255,255,255,.2)', 2); T(c, on ? NAME[k] : '?', 735, y + 30, on ? '#fff' : '#8b95a3', 28, 'center', 800); });
        T(c, '눌러 본 곳', 966, 388, '#9fd3ff', 27, 'center', 800);
        ['sal', 'liver', 'gall', 'panc'].forEach(function (k, i) { var y = 402 + i * 52, on = !!S.got[k]; box(c, 882, y, 170, 44, 10, on ? '#0f4a6e' : '#1b2a3e', on ? '#9fd3ff' : 'rgba(255,255,255,.2)', 2); T(c, on ? NAME[k] : '?', 967, y + 33, on ? '#fff' : '#8b95a3', 29, 'center', 800); });
        T(c, '몸은 마주 본 모습 · 단순화한 모형', 848, 716, 'rgba(255,255,255,.6)', 24, 'center', 700);
      }
    };
  }
  function wrap(c, s, x, y, mw, px) {
    c.font = '800 ' + px + F; var w = s.split(' '), line = '', L = [];
    w.forEach(function (t) { var n = line ? line + ' ' + t : t; if (c.measureText(n).width > mw && line) { L.push(line); line = t; } else line = n; }); L.push(line);
    L.forEach(function (l, i) { T(c, l, x, y + i * px * 1.25, '#fff', px, 'center', 800, mw); });
  }

  /* ================= 실험 2: 침의 소화 작용 ================= */
  function createSaliva() {
    var S, out = [], done = {}, TX = [130, 320], TY = 196, TW = 72, TH = 230;
    var WARM = { x: 450, y: 252, w: 280, h: 230, sx: [520, 650] }, HOT = { x: 800, y: 252, w: 280, h: 230, sx: [875, 1005] }, BY = 190;
    var SAFE = { x: 24, y: 648, w: 310, h: 92 }, DY = 540;
    var BOT = [{ k: 'water', n: '증류수', col: 'rgba(170,215,245,.75)', x: 430 }, { k: 'saliva', n: '침 희석액', col: 'rgba(225,240,255,.9)', x: 600 }, { k: 'iod', n: '녹말 검출', col: '#b8862c', x: 800 }, { k: 'ben', n: '당 검출', col: '#3f9fd8', x: 990 }];
    var GUESS = [['가', '(가)'], ['나', '(나)'], ['둘', '둘 다'], ['무', '둘 다 아님']];
    function gb(i) { return { x: 400 + i * 176, y: 24, w: 164, h: 68 }; }
    function reset() { S = { safe: false, guess: null, tb: [0, 1].map(function () { return { liq: null, where: 'rack', w: 0, done: false, dish: 0, iod: 0, ben: false, h: 0, res: false }; }), drag: null, t: 0, msg: '', mt: 0, drop: null }; }
    reset();
    function say(m) { S.msg = m; S.mt = 3.2; }
    function nm(i) { return i ? '(나)' : '(가)'; }
    function liqName(t) { return t.liq === 'water' ? '녹말+증류수' : t.liq === 'saliva' ? '녹말+침 희석액' : '녹말 용액'; }
    function tpos(i) { var t = S.tb[i]; return t.where === 'rack' ? { x: TX[i], y: TY } : { x: (t.where === 'warm' ? WARM : HOT).sx[i], y: BY + 30 }; }
    function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
    function col(t) {
      if (t.ben) { if (t.liq === 'saliva') { var st = [[120, 185, 232], [86, 165, 120], [208, 176, 46], [208, 86, 30]], f = t.h * 3, n = Math.min(2, Math.floor(f)), q = Math.min(1, f - n); return 'rgba(' + [0, 1, 2].map(function (j) { return Math.round(st[n][j] + (st[n + 1][j] - st[n][j]) * q); }).join(',') + ',.95)'; } return 'rgba(110,180,232,.92)'; }
      return 'rgba(222,232,242,.55)';
    }
    function drawTube(c, i, x, y) {
      var t = S.tb[i], L = t.liq ? [[col(t), .58]] : [[col(t), .3]];
      A().tube(c, x, y, TW, TH, L, t.ben && t.liq === 'saliva' ? Math.max(0, t.h - .55) / .45 * .9 : 0);
      box(c, x - 58, y - 56, 116, 42, 10, '#fff'); T(c, '시험관 ' + nm(i), x, y - 27, '#111', 25, 'center', 900, 108);
    }
    function tick(i, kind) {
      var t = S.tb[i];
      if (kind === 'iod') { done['i' + i] = 1; out.push('<b>' + nm(i) + ' ' + liqName(t) + '</b> · 녹말 검출 → ' + (t.liq === 'water' ? '<b style="color:#9aa8ff">청람색 (녹말 있음)</b>' : '청람색이 되지 않음')); }
      else { done['b' + i] = 1; out.push('<b>' + nm(i) + ' ' + liqName(t) + '</b> · 당 검출 → ' + (t.liq === 'saliva' ? '<b style="color:#ff9a5c">황적색 (당 있음)</b>' : '푸른색 그대로')); }
      if (Object.keys(done).length >= 4 && !S.told) { S.told = true; var sal = S.tb[0].liq === 'saliva' ? '가' : '나'; out.push('내 가설 <b>' + GUESS.filter(function (g) { return g[0] === S.guess; })[0][1] + '</b> · 당이 검출된 시험관 <b>(' + sal + ')</b> → ' + (S.guess === sal ? '가설과 같아요' : '가설과 달라요. 까닭을 이야기해요')); }
    }
    function next() {
      var a = S.tb[0], b = S.tb[1];
      if (!S.safe) return '먼저 보안경과 장갑을 착용해요';
      if (!S.guess) return '당이 생길 시험관을 예상해 눌러요 (가설)';
      if (!a.liq || !b.liq) return '증류수와 침 희석액을 시험관에 하나씩 끌어 넣어요';
      if (!a.done || !b.done) return '두 시험관을 35~40 ℃ 물에 끌어 담가요';
      if (a.where !== 'rack' && !a.ben || b.where !== 'rack' && !b.ben) return '시험관을 다시 시험관대로 끌어 와요';
      if (!a.iod || !b.iod) return '녹말 검출 용액을 두 접시에 끌어 떨어뜨려요';
      if (!a.ben || !b.ben) return '남은 용액의 시험관에 당 검출 용액을 끌어 넣어요';
      if (!a.res || !b.res) return '두 시험관을 80~90 ℃ 물에 끌어 담가요';
      return '두 시험관의 결과를 비교해 보세요';
    }
    return {
      reset: function () { reset(); },
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        S.msg = '';
        if (!S.safe && inb(SAFE, x, y)) { S.safe = true; return false; }
        var i;
        for (i = 0; i < 4; i++) if (inb(gb(i), x, y)) { if (!S.safe) say('먼저 보안경과 장갑을 착용해요'); else if (!S.tb[0].done && !S.tb[1].done) S.guess = GUESS[i][0]; return false; }
        for (i = 0; i < 4; i++) { var b = BOT[i]; if (Math.abs(x - b.x) < 66 && y > 610 && y < 750) { if (!S.safe) { say('먼저 보안경과 장갑을 착용해요'); return false; } if (!S.guess) { say('먼저 가설을 골라요'); return false; } S.drag = { bot: i, x: x, y: y }; return true; } }
        for (i = 0; i < 2; i++) { var p = tpos(i); if (Math.abs(x - p.x) < 58 && y > p.y - 58 && y < p.y + TH + 6) { if (!S.safe || !S.guess) { say(next()); return false; } S.drag = { tube: i, x: x, y: y, dx: p.x - x, dy: p.y - y }; return true; } }
        return false;
      },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null; var i, t;
        if (d.bot != null) {
          var k = BOT[d.bot].k;
          if (k === 'iod') { for (i = 0; i < 2; i++) if (Math.abs(d.x - TX[i]) < 80 && Math.abs(d.y - DY) < 90) { t = S.tb[i]; if (!t.dish) say('10분 반응시킨 뒤 접시에 덜어요'); else if (!t.iod) { t.iod = .01; } } return; }
          for (i = 0; i < 2; i++) {
            var p = tpos(i); if (!(Math.abs(d.x - p.x) < 66 && d.y > 60 && d.y < p.y + TH)) continue; t = S.tb[i];
            if (k === 'ben') { if (!t.done) say('35~40 ℃에서 반응시킨 뒤에 넣어요'); else if (t.where !== 'rack') say('시험관대에서 넣어요'); else if (!t.iod) say('먼저 접시의 녹말 검출을 해요'); else t.ben = true; }
            else if (t.liq) say('이 시험관에는 이미 넣었어요');
            else if (t.where !== 'rack' || t.done) say('시험관대에서 넣어요');
            else if (S.tb[1 - i].liq === k) say('두 시험관은 한 가지만 다르게 해요');
            else t.liq = k;
            return;
          }
          return;
        }
        t = S.tb[d.tube]; var nx = d.x + d.dx;
        if (nx > WARM.x - 20 && nx < WARM.x + WARM.w + 20) {
          if (!t.liq) say('먼저 증류수나 침 희석액을 넣어요'); else if (t.done) say('10분 반응은 끝났어요'); else t.where = 'warm';
        } else if (nx >= HOT.x - 20) {
          if (!t.ben) say(t.done ? '당 검출 용액을 넣은 뒤에 담가요' : '지금은 35~40 ℃ 물에 담가요'); else t.where = 'hot';
        } else t.where = 'rack';
      },
      step: function (dt) {
        S.t += dt; if (S.mt > 0) { S.mt -= dt; if (S.mt <= 0) S.msg = ''; }
        S.tb.forEach(function (t, i) {
          var held = S.drag && S.drag.tube === i;
          if (t.where === 'warm' && !t.done && !held) { t.w = Math.min(1, t.w + dt / 5); if (t.w >= 1) { t.done = true; } }
          if (t.done && t.where === 'rack' && !held && t.dish < 1) t.dish = Math.min(1, t.dish + dt / .7);
          if (t.iod && t.iod < 1) { t.iod = Math.min(1, t.iod + dt / 1.2); if (t.iod >= 1) tick(i, 'iod'); }
          if (t.where === 'hot' && !held && t.h < 1) { t.h = Math.min(1, t.h + dt / 4); if (t.h >= 1) { t.res = true; tick(i, 'ben'); } }
        });
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var i;
        T(c, '가설: 당이', 200, 54, '#ffd60a', 33, 'center', 900); T(c, '생기는 곳은?', 200, 94, '#ffd60a', 33, 'center', 900);
        GUESS.forEach(function (g, i) { var b = gb(i), on = S.guess === g[0]; box(c, b.x, b.y, b.w, b.h, 14, on ? '#0a66c2' : '#1c2d45', on ? '#fff' : '#6f8aad', 3); T(c, g[1], b.x + b.w / 2, b.y + 45, '#fff', 30, 'center', 900, b.w - 14); });
        /* 시험관대 */
        box(c, 40, 118, 380, 500, 20, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.22)', 2);
        box(c, 56, 372, 348, 26, 8, A().lg(c, 0, 372, 0, 398, [[0, '#c99b6a'], [1, '#7a5433']]));
        /* 비커 */
        [[WARM, '35~40 ℃의 물', '#8fd0ff'], [HOT, '80~90 ℃의 물', '#ffb08a']].forEach(function (q) {
          var b = q[0]; box(c, b.x, b.y, b.w, b.h, 18, q[0] === HOT ? 'rgba(255,150,90,.12)' : 'rgba(130,200,255,.1)');
          T(c, q[1], b.x + b.w / 2, b.y + b.h + 44, q[2], 30, 'center', 800);
        });
        for (i = 0; i < 2; i++) { if (S.drag && S.drag.tube === i) continue; var p = tpos(i); drawTube(c, i, p.x, p.y); }
        [[WARM, 'warm'], [HOT, 'hot']].forEach(function (q) {
          var b = q[0]; c.fillStyle = 'rgba(120,185,250,.16)'; c.fillRect(b.x, b.y + 50, b.w, b.h - 50); box(c, b.x, b.y, b.w, b.h, 18, null, 'rgba(225,240,255,.85)', 4);
          c.strokeStyle = 'rgba(225,240,255,.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(b.x, b.y + 50); c.quadraticCurveTo(b.x + b.w / 2, b.y + 58, b.x + b.w, b.y + 50); c.stroke();
        });
        /* 시간 */
        var wm = S.tb.filter(function (t) { return t.where === 'warm' && !t.done; });
        if (wm.length) { var m = Math.floor(Math.min.apply(null, wm.map(function (t) { return t.w; })) * 10); T(c, m + '분 (빨리 감기)', 590, 150, '#fff', 30, 'center', 800); }
        /* 접시 */
        for (i = 0; i < 2; i++) {
          var t = S.tb[i], x = TX[i];
          A().el(c, x, DY, 78, 42, 0, 'rgba(225,240,255,.16)', 'rgba(230,244,255,.85)', 3); A().el(c, x, DY + 3, 66, 33, 0, 'rgba(255,255,255,.9)');
          if (t.done && t.where === 'rack') {
            if (t.dish < 1) A().drop(c, x, DY - 110 + t.dish * 110, 9, 'rgba(180,200,220,.9)');
            else { A().el(c, x, DY + 2, 30, 17, 0, 'rgba(188,208,228,.85)'); if (t.iod) { c.globalAlpha = Math.min(1, t.iod * 1.4); A().el(c, x, DY + 2, 20 + 22 * t.iod, 11 + 13 * t.iod, 0, t.liq === 'water' ? '#23286e' : '#b9872f'); c.globalAlpha = 1; } }
          }
          T(c, '접시 ' + nm(i), x, DY + 68, '#cfe0ff', 26, 'center', 800);
        }
        /* 병 · 보안경 */
        if (S.safe) { box(c, SAFE.x, SAFE.y, SAFE.w, SAFE.h, 18, '#14452a', '#7cf29a', 3); A().goggles(c, SAFE.x + 72, SAFE.y + 46, true); T(c, '착용 완료', SAFE.x + 216, SAFE.y + 58, '#7cf29a', 31); }
        else { box(c, SAFE.x, SAFE.y, SAFE.w, SAFE.h, 18, '#7a4a00', '#ffd60a', 4); A().goggles(c, SAFE.x + 72, SAFE.y + 46, false); T(c, '보안경·장갑', SAFE.x + 220, SAFE.y + 58, '#fff', 29, 'center', 900, 170); }
        BOT.forEach(function (b, i) { if (!(S.drag && S.drag.bot === i)) A().bottle(c, b.x, 714, b.col, .76); T(c, b.n, b.x, 746, '#fff', 27, 'center', 800); });
        /* 안내 */
        var m2 = S.msg || next(); c.font = '800 29' + F; var mw = Math.min(650, c.measureText(m2).width + 40);
        box(c, 764 - 340, 546, 680, 52, 14, 'rgba(10,14,20,.95)', S.msg ? '#ff9d8f' : '#6f8aad', 2); T(c, m2, 764, 582, S.msg ? '#ff9d8f' : '#fff', 29, 'center', 800, 656);
        if (S.drag) { if (S.drag.bot != null) { var b = BOT[S.drag.bot]; A().bottle(c, S.drag.x, S.drag.y + 40, b.col, .82); } else drawTube(c, S.drag.tube, S.drag.x + S.drag.dx, S.drag.y + S.drag.dy); }
      }
    };
  }

  window.AN2 = { bare: bodyShape, body: body, glow: glow, juice: juice, at: at, organAt: organAt, glandAt: glandAt, RANGE: RANGE, TOTAL: TOTAL, NAME: NAME, DOES: DOES, ORDER: ORDER, GLANDPOS: GLANDPOS, PTS: PTS, LEN: LEN, pline: pline, wrap: wrap, createRoute: createRoute, createSaliva: createSaliva };
})();
