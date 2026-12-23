/* 동물과 에너지 4차시 「심장의 구조와 판막」 · 심장 그림과 실험 (전역 AN4, 글씨·상자 도구는 AN1)
   AN4.heart(c, o)     : 앞에서 잘라 본 심장 (640×760 좌표). o = {a, v, av, sl, valves, hl, flow, t}
   AN4.outside(c, t)   : 겉에서 본 심장 (표지용, 안쪽·판막은 그리지 않음)
   AN4.createBeat      : 심방·심실을 꾹 눌러 짜며 혈액과 판막 보기 · 판막을 없앤 모형과 견주기
   AN4.createThread    : 혈액이 지나는 곳을 실로 차례차례 잇기
   과학 약속
   - 마주 본 사람의 심장이다. 그 사람의 오른쪽(우심방·우심실)이 화면 왼쪽이다.
   - 벽 두께: 심방 < 우심실 < 좌심실(우심실의 약 3배). 좌우 심실 사이 벽도 두껍다.
   - 방실 판막(심방–심실)은 심실 쪽으로만, 반달 판막(심실–동맥)은 동맥 쪽으로만 열린다.
   - 혈액은 어느 곳에서나 붉은색이다(파란색으로 칠하지 않는다). 알갱이 수는 늘 같다.
   - 알갱이·빠르기·크기는 흐름을 보이려는 모형이다. 심장박동의 원리와 주기는 다루지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185;
  function A() { return window.AN1; }
  function T(c, s, x, y, col, px, al, wt, max) { A().T(c, s, x, y, col, px, al, wt, max); }
  function box(c, x, y, w, h, r, f, l, lw) { A().box(c, x, y, w, h, r, f, l, lw); }
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }

  /* ---------- 모양 자료 : [x, y, 조일 때 움직이는 정도] ---------- */
  var RA = [[148, 392, 0], [120, 352, .8], [113, 292, 1], [132, 244, .6], [164, 224, 0], [208, 224, 0], [246, 252, .7], [262, 308, 1], [252, 366, .5], [232, 392, 0]];
  var LA = [[385, 374, 0], [374, 322, .7], [388, 272, .9], [436, 248, 1], [490, 258, .6], [516, 286, 0], [514, 336, 0], [492, 364, .5], [466, 374, 0]];
  var RV = [[148, 393, 0], [232, 393, 0], [241, 385, 0], [290, 385, 0], [300, 430, .15], [308, 500, .25], [334, 570, .25], [385, 642, .1], [318, 633, .7], [226, 577, 1], [168, 501, 1], [148, 436, .6]];
  var LV = [[316, 373, 0], [358, 373, 0], [385, 374, 0], [466, 374, 0], [483, 430, .8], [482, 510, 1], [462, 592, .8], [432, 652, .2], [398, 602, .3], [374, 535, .5], [356, 462, .45], [326, 410, .15]];
  var OUT = [[182, 368, 0], [300, 356, 0], [378, 360, 0], [472, 362, 0], [536, 386, .3], [560, 470, .8], [556, 560, .9], [522, 650, .7], [458, 713, .2], [400, 706, .2], [306, 660, .7], [214, 597, 1], [145, 523, 1], [126, 452, .7], [134, 392, .2]];
  var CEN = { RA: [190, 310], LA: [442, 318], RV: [240, 480], LV: [420, 500], OUT: [360, 500] };

  function squeeze(P, cen, s, k) { return P.map(function (p) { var f = 1 - s * k * p[2]; return [cen[0] + (p[0] - cen[0]) * f, cen[1] + (p[1] - cen[1]) * f, p[2]]; }); }
  /* 부드러운 닫힌 곡선. 움직이지 않는 이웃끼리(판막 자리)는 곧게 */
  function path(c, P) {
    var n = P.length, i; c.beginPath(); c.moveTo(P[0][0], P[0][1]);
    for (i = 0; i < n; i++) {
      var p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
      if (p1[2] === 0 && p2[2] === 0) { c.lineTo(p2[0], p2[1]); continue; }
      c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
    }
    c.closePath();
  }
  function chambers(a, v) {
    return { RA: squeeze(RA, CEN.RA, a, .34), LA: squeeze(LA, CEN.LA, a, .34), RV: squeeze(RV, CEN.RV, v, .36), LV: squeeze(LV, CEN.LV, v, .4), OUT: squeeze(OUT, CEN.OUT, v, .07) };
  }

  /* ---------- 혈관 (가운데 선) ---------- */
  var VS = {
    svc: { p: [[184, 46], [184, 140], [186, 252]], w: 54 },
    ivc: { p: [[90, 712], [90, 560], [92, 420], [156, 350]], w: 52 },
    pv1: { p: [[628, 246], [570, 262], [496, 290]], w: 38 },
    pv2: { p: [[630, 350], [572, 338], [494, 326]], w: 38 },
    paR: { p: [[388, 238], [310, 204], [222, 186], [62, 184]], w: 42 },
    pa: { p: [[265, 386], [266, 322], [300, 280], [398, 236], [446, 213], [510, 190], [630, 190]], w: 52 },
    ao: { p: [[337, 374], [322, 290], [322, 232], [322, 198], [326, 100], [452, 88], [474, 190]], w: 58 },
    desc: { p: [[474, 188], [486, 236], [486, 300], [484, 420]], w: 48 },
    br1: { p: [[352, 130], [344, 92], [336, 44]], w: 26 },
    br2: { p: [[394, 116], [392, 80], [392, 42]], w: 24 },
    br3: { p: [[436, 126], [446, 90], [452, 46]], w: 24 }
  };
  function vpath(c, P) {
    c.beginPath(); c.moveTo(P[0][0], P[0][1]);
    if (P.length === 7) { c.bezierCurveTo(P[1][0], P[1][1], P[2][0], P[2][1], P[3][0], P[3][1]); c.bezierCurveTo(P[4][0], P[4][1], P[5][0], P[5][1], P[6][0], P[6][1]); }
    else if (P.length === 4) c.bezierCurveTo(P[1][0], P[1][1], P[2][0], P[2][1], P[3][0], P[3][1]); else c.quadraticCurveTo(P[1][0], P[1][1], P[2][0], P[2][1]);
  }
  var WALL = '#d98b84', WALLD = '#7c3732', LUM = '#5a1820';
  function tubeWall(c, k, hl) { var s = VS[k]; c.lineCap = 'butt'; vpath(c, s.p); c.strokeStyle = hl ? '#ffd60a' : WALLD; c.lineWidth = s.w + (hl ? 10 : 4); c.stroke(); vpath(c, s.p); c.strokeStyle = WALL; c.lineWidth = s.w; c.stroke(); }
  function tubeLum(c, k) { var s = VS[k]; c.lineCap = 'butt'; vpath(c, s.p); c.strokeStyle = LUM; c.lineWidth = s.w - (s.w > 30 ? 16 : 11); c.stroke(); }
  function group(c, keys, hl) { keys.forEach(function (k) { tubeWall(c, k, hl); }); keys.forEach(function (k) { c.lineCap = 'round'; tubeLum(c, k); }); }

  function muscle(c) { var g = c.createLinearGradient(130, 360, 560, 700); g.addColorStop(0, '#c4645c'); g.addColorStop(.55, '#b14c48'); g.addColorStop(1, '#8c3436'); return g; }

  /* ---------- 판막 ---------- */
  var AV = [{ k: 'tri', a: [148, 393], b: [232, 393], pap: [[190, 522]] }, { k: 'mit', a: [385, 375], b: [466, 375], pap: [[436, 522]] }];
  var SL = [{ k: 'pv', a: [241, 385], b: [290, 385] }, { k: 'av', a: [316, 373], b: [358, 373] }];
  function mix(p, q, t) { return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; }
  function leaf(c, hinge, ctrl, tip, col) {
    c.lineCap = 'round';
    c.beginPath(); c.moveTo(hinge[0], hinge[1]); c.quadraticCurveTo(ctrl[0], ctrl[1], tip[0], tip[1]); c.strokeStyle = '#6a2f28'; c.lineWidth = 11; c.stroke();
    c.strokeStyle = col || '#ffe3c4'; c.lineWidth = 6.5; c.stroke();
  }
  function avValve(c, V, o, v, hl) {
    var w = V.b[0] - V.a[0], mx = (V.a[0] + V.b[0]) / 2, y = V.a[1];
    var tipA = mix([mx - 2, y + 4], [V.a[0] + w * .2, y + 62], o), tipB = mix([mx + 2, y + 4], [V.b[0] - w * .2, y + 62], o);
    var cA = mix([V.a[0] + w * .25, y - 12], [V.a[0] + w * .05, y + 34], o), cB = mix([V.b[0] - w * .25, y - 12], [V.b[0] - w * .05, y + 34], o);
    var pm = [V.pap[0][0] + (V.k === 'tri' ? 1 : -1) * 0, V.pap[0][1] - v * 14];
    /* 힘줄 같은 줄과 그 끝의 근육 돌기: 판막이 심방 쪽으로 뒤집히지 않게 잡아 줌 */
    c.strokeStyle = 'rgba(255,232,210,.85)'; c.lineWidth = 2.2;
    [tipA, tipB].forEach(function (t, i) { [-9, 0, 9].forEach(function (d) { c.beginPath(); c.moveTo(t[0] + (i ? -1 : 1) * Math.abs(d) * .7 + d * .3, t[1] - Math.abs(d) * .25); c.quadraticCurveTo((t[0] + pm[0]) / 2 + d, (t[1] + pm[1]) / 2 + 6, pm[0] + d * .35, pm[1]); c.stroke(); }); });
    var side = V.k === 'tri' ? -1 : 1, base = V.k === 'tri' ? [170, 556] : [478, 548];
    c.lineCap = 'round'; c.strokeStyle = '#a84844'; c.lineWidth = 19; c.beginPath(); c.moveTo(base[0], base[1]); c.quadraticCurveTo(pm[0] + side * 14, pm[1] + 26, pm[0], pm[1] + 4); c.stroke();
    leaf(c, V.a, cA, tipA, hl ? '#ffd60a' : null); leaf(c, V.b, cB, tipB, hl ? '#ffd60a' : null);
  }
  function slValve(c, V, o, hl) {
    var w = V.b[0] - V.a[0], mx = (V.a[0] + V.b[0]) / 2, y = V.a[1];
    [[V.a, -1], [V.b, 1]].forEach(function (q) {
      var h = q[0], s = q[1];
      var tip = mix([mx + s * 1.5, y - 9], [h[0] - s * w * .09, y - 34], o), ctr = mix([h[0] - s * w * .16, y + 14], [h[0] - s * w * .2, y - 12], o);
      leaf(c, h, ctr, tip, hl ? '#ffd60a' : null);
    });
  }

  /* ---------- 심장 ---------- */
  var hlOn = function (o, k) { return !!(o.hl && o.hl.indexOf(k) >= 0); };
  function heart(c, o) {
    o = o || {}; var a = o.a || 0, v = o.v || 0, t = o.t || 0, C = chambers(a, v), pulse = .55 + .45 * Math.sin(t * 4);
    var av = o.av == null ? (v < .08 ? 1 : 0) : o.av, sl = o.sl == null ? 0 : o.sl;
    c.save(); c.lineJoin = 'round';
    /* 뒤쪽 혈관 */
    group(c, ['desc'], hlOn(o, 'ao')); group(c, ['paR'], hlOn(o, 'pa')); group(c, ['ivc'], hlOn(o, 'vc')); group(c, ['pv1', 'pv2'], hlOn(o, 'pv'));
    /* 심실 벽 */
    path(c, C.OUT); c.fillStyle = muscle(c); c.fill(); c.strokeStyle = '#63282a'; c.lineWidth = 4; c.stroke();
    c.save(); path(c, C.OUT); c.clip(); c.strokeStyle = 'rgba(80,18,22,.22)'; c.lineWidth = 3;
    for (var i = 0; i < 16; i++) { c.beginPath(); c.moveTo(100, 350 + i * 30); c.bezierCurveTo(240, 420 + i * 30, 420, 400 + i * 30, 590, 300 + i * 34); c.stroke(); }
    c.restore();
    /* 심방 벽 (얇음) */
    [C.RA, C.LA].forEach(function (P) { path(c, P); c.strokeStyle = '#63282a'; c.lineWidth = 30; c.stroke(); path(c, P); c.strokeStyle = '#bd5d58'; c.lineWidth = 23; c.stroke(); });
    /* 방 속 */
    ['RA', 'LA', 'RV', 'LV'].forEach(function (k) { path(c, C[k]); c.fillStyle = LUM; c.fill(); c.strokeStyle = 'rgba(255,190,170,.35)'; c.lineWidth = 2; c.stroke(); });
    /* 심방과 혈관이 이어지는 곳 */
    c.lineCap = 'round'; c.strokeStyle = LUM;
    function mouth(x1, y1, x2, y2, w) { c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
    group(c, ['svc'], hlOn(o, 'vc')); mouth(185, 228, 188, 268, 37); mouth(153, 353, 168, 342, 34); mouth(508, 287, 484, 298, 22); mouth(508, 327, 484, 322, 22);
    /* 대동맥 → 폐동맥 (폐동맥이 앞) */
    group(c, ['br1', 'br2', 'br3'], hlOn(o, 'ao')); group(c, ['ao'], hlOn(o, 'ao'));
    c.lineCap = 'round'; c.strokeStyle = LUM; mouth(337, 376, 336, 362, 40);
    if (o.under) o.under(c);
    group(c, ['pa'], hlOn(o, 'pa'));
    c.lineCap = 'round'; c.strokeStyle = LUM; mouth(265, 388, 265, 374, 36);
    /* 강조 */
    ['RA', 'LA', 'RV', 'LV'].forEach(function (k) { if (!hlOn(o, k)) return; path(c, C[k]); c.fillStyle = 'rgba(255,214,10,' + (.16 + .14 * pulse) + ')'; c.fill(); c.strokeStyle = '#ffd60a'; c.lineWidth = 6; c.stroke(); });
    if (hlOn(o, 'wallA')) [C.RA, C.LA].forEach(function (P) { path(c, P); c.strokeStyle = 'rgba(255,214,10,' + (.55 + .4 * pulse) + ')'; c.lineWidth = 9; c.stroke(); });
    if (o.over) o.over(c);
    if (o.valves !== false) {
      AV.forEach(function (V) { avValve(c, V, av, v, hlOn(o, 'avv')); });
      SL.forEach(function (V) { slValve(c, V, sl, hlOn(o, 'slv')); });
    } else {
      c.setLineDash([4, 7]); c.strokeStyle = 'rgba(255,255,255,.65)'; c.lineWidth = 3;
      AV.concat(SL).forEach(function (V) { c.beginPath(); c.moveTo(V.a[0], V.a[1]); c.lineTo(V.b[0], V.b[1]); c.stroke(); }); c.setLineDash([]);
    }
    c.restore();
    return C;
  }
  /* 이름표: (x,y) 가운데. 작은 화면에서 글자가 커져도 상자가 따라 커짐 */
  function name(c, s, x, y, px, col, line) {
    c.font = '900 ' + px + 'px Pretendard Variable, system-ui'; var z = parseFloat((/([\d.]+)px/.exec(c.font) || [0, px])[1]), w = c.measureText(s).width + 20;
    box(c, x - w / 2, y - z * .74, w, z * 1.45, 10, 'rgba(8,12,20,.9)', line || 'rgba(255,255,255,.35)', 2);
    c.textAlign = 'center'; c.fillStyle = col || '#fff'; c.fillText(s, x, y + z * .34);
  }

  /* ---------- 겉에서 본 심장 (표지) ---------- */
  function outside(c, t) {
    var beat = Math.pow(Math.max(0, Math.sin(t * 4.2)), 6), k = 1 - .035 * beat;
    c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
    function tube(P, w) { vpath(c, P); c.strokeStyle = '#6e2a2b'; c.lineWidth = w + 5; c.stroke(); vpath(c, P); c.strokeStyle = '#cf7a73'; c.lineWidth = w; c.stroke(); vpath(c, P); c.strokeStyle = 'rgba(255,214,200,.28)'; c.lineWidth = w * .3; c.stroke(); }
    tube(VS.ivc.p, 52); tube(VS.pv1.p, 36); tube(VS.pv2.p, 36); tube(VS.paR.p, 42); tube(VS.desc.p, 46); tube([[184, 46], [184, 200], [190, 336]], 54);
    tube(VS.br1.p, 26); tube(VS.br2.p, 24); tube(VS.br3.p, 24); tube(VS.ao.p, 58);
    c.translate(350, 460); c.scale(k, k); c.translate(-350, -460);
    function shade(P, x, y, r, st) { path(c, P); var g = c.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, st[0]); g.addColorStop(.6, st[1]); g.addColorStop(1, st[2]); c.fillStyle = g; c.fill(); c.strokeStyle = '#4d171c'; c.lineWidth = 3.5; c.stroke(); }
    /* 심방 (뒤·위): 심실 뒤에 낮게 자리잡음 */
    shade([[196, 290], [258, 314], [272, 380], [214, 426], [134, 444], [118, 378], [134, 316]], 180, 330, 140, ['#bd6c6a', '#984246', '#682a30']);
    shade([[462, 296], [522, 314], [536, 372], [484, 396], [416, 380], [408, 332]], 468, 330, 110, ['#bd6c6a', '#984246', '#682a30']);
    /* 심실 덩어리 */
    shade([[128, 440, 1], [200, 408, 1], [270, 360, 1], [350, 350, 1], [430, 370, 1], [530, 372, 1], [566, 460, 1], [556, 572, 1], [516, 662, 1], [446, 716, 1], [330, 672, 1], [216, 598, 1], [146, 520, 1]], 268, 440, 320, ['#d9786b', '#ac4341', '#6f2429']);
    /* 폐동맥 줄기: 심실에서 올라와 대동맥 앞을 지남 */
    var pg = c.createLinearGradient(0, 430, 0, 330); pg.addColorStop(0, 'rgba(207,122,115,0)'); pg.addColorStop(1, '#cf7a73');
    vpath(c, [[282, 436], [262, 400], [265, 370], [268, 330]]); c.strokeStyle = pg; c.lineWidth = 54; c.lineCap = 'butt'; c.stroke(); c.lineCap = 'round';
    tube([[265, 352], [272, 300], [304, 280], [398, 236], [446, 213], [510, 190], [630, 190]], 52);
    /* 심장 겉의 혈관과 지방 */
    function co(P, w, col) { c.beginPath(); c.moveTo(P[0], P[1]); c.bezierCurveTo(P[2], P[3], P[4], P[5], P[6], P[7]); c.strokeStyle = 'rgba(70,14,20,.55)'; c.lineWidth = w + 4; c.stroke(); c.strokeStyle = col || '#e39a80'; c.lineWidth = w; c.stroke(); }
    co([136, 440, 196, 440, 236, 380, 292, 376], 13, '#e8c27a'); co([346, 372, 410, 366, 466, 396, 530, 380], 13, '#e8c27a');
    co([330, 390, 380, 470, 380, 580, 434, 694], 12, '#e8c27a'); co([330, 390, 378, 470, 378, 580, 432, 692], 7);
    co([360, 466, 420, 488, 462, 536, 500, 600], 5); co([374, 540, 338, 576, 332, 606, 318, 646], 4);
    co([140, 442, 190, 446, 200, 520, 262, 566], 6); co([204, 430, 234, 468, 274, 484, 300, 540], 4); co([470, 388, 506, 420, 536, 440, 548, 492], 5);
    /* 심방 끝의 귀 모양 주머니(심이): 큰 혈관 뿌리를 옆에서 감쌈 */
    function ear(P, x0, x1) { path(c, P); var e = c.createLinearGradient(x0, 340, x1, 390); e.addColorStop(0, '#96424a'); e.addColorStop(1, '#c26d6b'); c.fillStyle = e; c.fill(); c.strokeStyle = 'rgba(77,23,28,.85)'; c.lineWidth = 3; c.stroke(); }
    ear([[140, 356], [186, 336], [232, 332], [270, 350, 1], [258, 364], [266, 378], [246, 382], [246, 396], [220, 390], [190, 404], [152, 398]], 140, 270);
    ear([[528, 344], [486, 330], [436, 334], [392, 366, 1], [410, 372], [408, 386], [430, 384], [440, 398], [462, 388], [492, 396], [522, 380]], 530, 392);
    c.restore();
  }

  /* ================= 실험 1: 심장을 눌러 보기 ================= */
  var OX = 14, OY = 4, SC = .99; /* 캔버스 1120×760 안의 심장 자리 */
  var PATH = {
    R: {
      vein: [[[184, 30], [185, 150], [186, 250]], [[90, 730], [90, 540], [96, 420], [130, 372], [166, 338]]],
      gate: [190, 394], semi: [265, 385],
      art: [[[266, 330], [296, 284], [345, 258], [398, 236], [455, 203], [530, 190], [650, 190]], [[266, 330], [296, 284], [345, 258], [396, 236], [310, 204], [220, 186], [40, 184]]]
    },
    L: {
      vein: [[[646, 244], [570, 262], [498, 290]], [[650, 352], [570, 338], [496, 326]]],
      gate: [425, 376], semi: [337, 374],
      art: [[[322, 290], [322, 215], [334, 150], [372, 118], [392, 80], [392, 20]], [[322, 290], [322, 215], [334, 150], [392, 112], [448, 126], [476, 190], [486, 250], [486, 300]]]
    }
  };
  var SLOT = {
    RA: [[160, 270], [200, 260], [232, 292], [140, 312], [182, 312], [222, 334], [152, 352], [196, 356], [176, 290]],
    LA: [[410, 290], [448, 274], [486, 296], [402, 330], [444, 318], [484, 334], [420, 352], [462, 352], [430, 300]],
    RV: [[175, 430], [218, 424], [262, 414], [196, 462], [242, 458], [284, 450], [178, 494], [222, 496], [268, 492], [204, 530], [250, 528], [292, 532], [236, 562], [276, 566], [312, 590], [290, 614], [326, 618], [356, 628]],
    LV: [[345, 400], [395, 410], [440, 414], [372, 440], [420, 446], [466, 450], [378, 480], [424, 482], [468, 488], [396, 514], [440, 520], [470, 530], [404, 552], [446, 556], [414, 588], [450, 592], [426, 620], [440, 570]]
  };
  function createBeat() {
    var S, out = [], done = {};
    var BT = { a: { x: 700, y: 280, w: 390, h: 120 }, v: { x: 700, y: 420, w: 390, h: 120 } }, VB = { x: 700, y: 620, w: 390, h: 92 };
    function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
    function reset(keep) {
      var valves = keep && S ? S.valves : true;
      S = { a: 0, v: 0, hold: null, valves: valves, av: 1, sl: 0, t: 0, side: {}, ep: null, msg: '' };
      ['R', 'L'].forEach(function (k) {
        var sd = S.side[k] = { A: [], V: [], ps: [], wait: [] }, i;
        function mk(x, y, where) { var p = { x: x, y: y, where: where, q: [], n: 0, al: 1 }; sd.ps.push(p); return p; }
        var an = k + 'A', vn = k + 'V';
        for (i = 0; i < 9; i++) sd.A.push(mk(SLOT[k === 'R' ? 'RA' : 'LA'][i][0], SLOT[k === 'R' ? 'RA' : 'LA'][i][1], 'A'));
        for (i = 0; i < 14; i++) sd.V.push(mk(SLOT[k === 'R' ? 'RV' : 'LV'][i][0], SLOT[k === 'R' ? 'RV' : 'LV'][i][1], 'V'));
        for (i = 0; i < 17; i++) { var p = mk(-99, -99, 'W'); p.al = 0; sd.wait.push(p); }
      });
    }
    reset();
    function toVein(k, p) { var r = PATH[k].vein[p.n = (p.n + 1) % 2]; p.x = r[0][0]; p.y = r[0][1]; p.al = 1; p.where = 'vein'; p.q = r.slice(1); }
    function toArt(k, p) { var i = (p.n = (p.n + 1) % 2); p.route = PATH[k].art[i]; p.where = 'art'; p.q = [PATH[k].semi].concat(p.route); }
    function start(kind) {
      if (S.hold) return;
      S.hold = kind;
      if (!S.ep || S.ep.kind !== kind) { flush(); S.ep = { kind: kind, valves: S.valves, fwd: 0, back: 0, peak: 0, idle: 0 }; } else S.ep.idle = 0;
    }
    function flush() {
      var e = S.ep; if (!e) return; S.ep = null;
      if (e.peak < .5) return;
      var tag = e.valves ? '문 있음' : '문 없음';
      if (e.kind === 'a') { out.push('<b style="color:#ffd60a">심방 조이기 · ' + tag + '</b> 심실로 ' + e.fwd + '개' + (e.back ? ' · 심방으로 되돌아옴 ' + e.back + '개' : '')); done['a' + e.valves] = 1; }
      else { out.push('<b style="color:' + (e.valves ? '#7cf29a' : '#ff9d8f') + '">심실 조이기 · ' + tag + '</b> 동맥으로 ' + e.fwd + '개 · 거꾸로 ' + e.back + '개'); done['v' + e.valves] = 1; }
    }
    function step(dt) {
      S.t += dt; var h = S.hold, pa = S.a, pv = S.v;
      S.a = clamp(S.a + (h === 'a' ? dt / .9 : -dt / .6)); S.v = clamp(S.v + (h === 'v' ? dt / 1.1 : -dt / .8));
      var vOn = S.v > .08, pushing = vOn && (h === 'v');
      S.av += (((S.valves && vOn) ? 0 : 1) - S.av) * Math.min(1, dt * 14);
      S.sl += ((pushing ? 1 : 0) - S.sl) * Math.min(1, dt * 14);
      var e = S.ep; if (e) e.peak = Math.max(e.peak, e.kind === 'a' ? S.a : S.v);
      S.acc = (S.acc || 0) + dt;
      var tick = S.acc > .065; if (tick) S.acc = 0;
      ['R', 'L'].forEach(function (k) {
        var sd = S.side[k], vcap = Math.round(18 - 13 * S.v), acap = Math.round(9 - 6 * S.a), p;
        if (tick) {
          /* 심실: 조이면 밀려 나감 */
          if (S.v > pv && sd.V.length > vcap) {
            p = sd.V.pop();
            if (!S.valves && Math.random() < .6) { p.where = 'back'; p.q = [PATH[k].gate]; p.to = 'A'; if (e && e.kind === 'v') e.back++; }
            else { toArt(k, p); if (e && e.kind === 'v') e.fwd++; }
          } else if (!vOn) {
            /* 심실이 펴져 있을 때: 심방 → 심실. 판막이 없으면 동맥에서 거꾸로도 들어옴 */
            var back = null;
            if (!S.valves && sd.V.length < 14 && Math.random() < .5) for (var i = 0; i < sd.ps.length; i++) { var q = sd.ps[i]; if (q.where === 'art' && q.q.length >= q.route.length - 2) { back = q; break; } }
            if (back) { back.where = 'back'; back.q = [PATH[k].semi]; back.to = 'V'; if (e && e.kind === 'v') e.back++; }
            else if (sd.A.length && (sd.V.length < 14 || (sd.A.length > acap && sd.V.length < 18))) { p = sd.A.pop(); p.where = 'gate'; p.q = [PATH[k].gate]; p.to = 'V'; p.in = 1; if (e && e.kind === 'a') e.fwd++; sd.V.push(p); }
          }
          /* 심방: 비면 정맥에서 들어옴 */
          var coming = 0; sd.ps.forEach(function (q) { if (q.where === 'vein') coming++; });
          if (sd.A.length + coming < acap && sd.wait.length) toVein(k, sd.wait.shift());
        }
        /* 알갱이 움직이기 */
        sd.ps.forEach(function (p) {
          if (p.where === 'W') return;
          var tx, ty;
          if (p.q.length) { tx = p.q[0][0]; ty = p.q[0][1]; }
          else if (p.where === 'A' || p.where === 'V') {
            var key = (k === 'R' ? 'R' : 'L') + p.where, list = p.where === 'A' ? sd.A : sd.V, idx = list.indexOf(p), sl = SLOT[key][idx % SLOT[key].length], cen = CEN[key], sq = p.where === 'A' ? S.a * .32 : S.v * .36;
            tx = cen[0] + (sl[0] - cen[0]) * (1 - sq) + Math.sin(S.t * 2 + idx) * 3; ty = cen[1] + (sl[1] - cen[1]) * (1 - sq) + Math.cos(S.t * 1.7 + idx * 2) * 3;
          } else { tx = p.x; ty = p.y; }
          var dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy), sp = (p.q.length ? 420 : 160) * dt;
          if (d <= sp) { p.x = tx; p.y = ty; if (p.q.length) { p.q.shift(); if (!p.q.length) arrive(k, sd, p); } }
          else { p.x += dx / d * sp; p.y += dy / d * sp; }
        });
      });
      if (e && !S.hold && S.a <= 0 && S.v <= 0) { e.idle += dt; if (e.idle > 1.3) flush(); }
    }
    function arrive(k, sd, p) {
      if (p.where === 'vein') { p.where = 'A'; sd.A.push(p); }
      else if (p.where === 'gate') p.where = 'V';
      else if (p.where === 'back') { p.where = p.to; sd[p.to].push(p); }
      else if (p.where === 'art') { p.where = 'W'; p.al = 0; sd.wait.push(p); }
    }
    function dots(c, k, front) {
      S.side[k].ps.forEach(function (p) { if (p.where === 'W' || (k === 'L' && p.where === 'art' && p.x > 452 && p.y > 210)) return; A().el(c, p.x, p.y, 8.5, 8.5, 0, '#ff5a50', '#ffd0c8', 2); });
    }
    function btn(c, b, l1, l2, on, col) { box(c, b.x, b.y, b.w, b.h, 22, on ? col : '#1c2d45', on ? '#fff' : '#7f9cc4', 3); T(c, l1, b.x + b.w / 2, b.y + (l2 ? 56 : b.h / 2 + 13), '#fff', 40, 'center', 900, b.w - 24); if (l2) T(c, l2, b.x + b.w / 2, b.y + 100, on ? '#fff' : '#cfe0ff', 26, 'center', 800, b.w - 24); }
    return {
      reset: function () { flush(); out.length = 0; reset(true); },
      info: function () { return { n: (done.atrue || done.afalse ? 1 : 0) + (done.vtrue ? 1 : 0) + (done.vfalse ? 1 : 0) }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(VB, x, y)) { if (!S.hold) { flush(); var nv = !S.valves; reset(); S.valves = nv; } return false; }
        if (inb(BT.a, x, y)) { start('a'); return true; }
        if (inb(BT.v, x, y)) { start('v'); return true; }
        var hx = (x - OX) / SC, hy = (y - OY) / SC;
        if (hx > 100 && hx < 560 && hy > 220 && hy <= 385) { start('a'); return true; }
        if (hx > 125 && hx < 565 && hy > 385 && hy < 720) { start('v'); return true; }
        return false;
      },
      move: function () {},
      up: function () { S.hold = null; },
      step: step,
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        c.save(); c.translate(OX, OY); c.scale(SC, SC);
        heart(c, { a: S.a, v: S.v, av: S.av, sl: S.sl, valves: S.valves, t: S.t, under: function (c) { dots(c, 'L'); }, over: function (c) { dots(c, 'R'); } });
        name(c, '우심방', 186, 306, 26); name(c, '좌심방', 446, 312, 26); name(c, '우심실', 226, 470, 26); name(c, '좌심실', 424, 505, 26);
        c.restore();
        T(c, '꾹 누르는 동안 조여요', 895, 250, '#ffd60a', 32, 'center', 900, 390);
        btn(c, BT.a, '심방 조이기', '누르고 있기', S.hold === 'a', '#0a66c2');
        btn(c, BT.v, '심실 조이기', '누르고 있기', S.hold === 'v', '#0a66c2');
        btn(c, VB, S.valves ? '문 없애 보기' : '문 다시 넣기', '', false, '');
        T(c, S.valves ? '지금: 문 있음' : '지금: 문 없는 모형', 895, 596, S.valves ? '#7cf29a' : '#ff9d8f', 30, 'center', 900, 390);
        T(c, '마주 본 사람의 심장', 895, 70, '#cfe0ff', 30, 'center', 800, 390);
        T(c, '빨간 알갱이 = 혈액', 895, 122, '#ff9d8f', 30, 'center', 800, 390);
        T(c, '나간 만큼 다시 들어와요', 895, 174, '#cfe0ff', 28, 'center', 700, 390);
      }
    };
  }

  /* ================= 실험 2: 혈액이 지나는 길 실로 잇기 ================= */
  var NODE = {
    vc: { n: '대정맥', x: 184, y: 118 }, ra: { n: '우심방', x: 186, y: 300 }, rv: { n: '우심실', x: 222, y: 486 }, pa: { n: '폐동맥', x: 562, y: 190 },
    pv: { n: '폐정맥', x: 576, y: 264 }, la: { n: '좌심방', x: 444, y: 312 }, lv: { n: '좌심실', x: 424, y: 508 }, ao: { n: '대동맥', x: 396, y: 108 }
  };
  var SEG = {
    'vc>ra': [[184, 118], [186, 220], [186, 300]], 'ra>rv': [[186, 300], [192, 394], [222, 486]],
    'rv>pa': [[222, 486], [262, 440], [265, 386], [266, 325], [296, 282], [345, 258], [398, 236], [455, 203], [562, 190]],
    'pv>la': [[576, 264], [504, 288], [444, 312]], 'la>lv': [[444, 312], [426, 376], [424, 508]],
    'lv>ao': [[424, 508], [372, 448], [337, 374], [324, 300], [322, 215], [336, 148], [396, 108]]
  };
  var ROUTE = [['vc', 'ra', 'rv', 'pa'], ['pv', 'la', 'lv', 'ao']];
  var SAY = {
    'vc>ra': '대정맥으로 온 혈액이 우심방에 들어와요', 'ra>rv': '우심방 → 판막 → 우심실', 'rv>pa': '우심실 → 판막 → 폐동맥',
    'pv>la': '폐정맥으로 온 혈액이 좌심방에 들어와요', 'la>lv': '좌심방 → 판막 → 좌심실', 'lv>ao': '좌심실 → 판막 → 대동맥'
  };
  function createThread() {
    var S, out = [], done = {};
    function reset() { S = { got: [0, 0], drag: null, msg: '', mt: 0, t: 0 }; }
    reset();
    function say(m) { S.msg = m; S.mt = 3.2; }
    function where(k) { var r = ROUTE[0].indexOf(k) >= 0 ? 0 : 1; return { r: r, i: ROUTE[r].indexOf(k) }; }
    function hit(x, y) { var hx = (x - OX) / SC, hy = (y - OY) / SC, best = null, bd = 46; Object.keys(NODE).forEach(function (k) { var d = Math.hypot(hx - NODE[k].x, hy - NODE[k].y); if (d < bd) { bd = d; best = k; } }); return best; }
    function thread(c, pts) { c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length - 1; i++) c.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2); c.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); c.strokeStyle = '#fff'; c.lineWidth = 14; c.stroke(); c.strokeStyle = '#ff2d2d'; c.lineWidth = 8; c.stroke(); }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var k = hit(x, y); if (!k) return false;
        var w = where(k), g = S.got[w.r];
        if (w.i === g && w.i < 3) { S.drag = { from: k, x: x, y: y }; return true; }
        if (g === 0 && w.i > 0) say('길은 혈액이 심장으로 들어오는 혈관에서 시작해요'); else if (w.i === 3 && g === 3) say('이 길은 다 이었어요. 다른 길도 이어 봐요'); else say('지금 실이 끝난 곳에서 이어서 끌어요');
        return false;
      },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null;
        var k = hit(d.x, d.y); if (!k || k === d.from) return;
        var f = where(d.from), t = where(k);
        if (t.r !== f.r) { say('심장의 왼쪽과 오른쪽은 벽으로 막혀 있어요'); return; }
        if (t.i < f.i) { say('거꾸로는 못 가요. 판막이 막아요'); return; }
        if (t.i > f.i + 1) { say('한 곳을 건너뛰었어요'); return; }
        S.got[f.r] = t.i; var key = d.from + '>' + k; done[key] = 1; S.msg = '';
        out.push('<b style="color:#ff9d8f">' + NODE[d.from].n + ' → ' + NODE[k].n + '</b> ' + SAY[key]);
        if (t.i === 3) out.push('<b style="color:#ffd60a">길 완성</b> ' + ROUTE[f.r].map(function (q) { return NODE[q].n; }).join(' → '));
      },
      step: function (dt) { S.t += dt; if (S.mt > 0) { S.mt -= dt; if (S.mt <= 0) S.msg = ''; } },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        c.save(); c.translate(OX, OY); c.scale(SC, SC);
        heart(c, { av: 1, sl: .35, t: S.t });
        ROUTE.forEach(function (R, r) { for (var i = 0; i < S.got[r]; i++) thread(c, SEG[R[i] + '>' + R[i + 1]]); });
        if (S.drag) thread(c, [[NODE[S.drag.from].x, NODE[S.drag.from].y], [(S.drag.x - OX) / SC, (S.drag.y - OY) / SC]]);
        Object.keys(NODE).forEach(function (k) {
          var n = NODE[k], w = where(k), g = S.got[w.r], on = w.i <= g && g > 0, start = w.i === g && w.i < 3 && (g > 0 || w.i === 0);
          if (start && !S.drag) { c.setLineDash([8, 7]); c.strokeStyle = '#ffd60a'; c.lineWidth = 4.5; c.beginPath(); c.arc(n.x, n.y, 30 + 3 * Math.sin(S.t * 4), 0, TAU); c.stroke(); c.setLineDash([]); }
          A().el(c, n.x, n.y, 15, 15, 0, on ? '#ff2d2d' : '#fff', '#16324f', 4);
        });
        name(c, '대정맥', 112, 112, 26); name(c, '우심방', 186, 344, 26); name(c, '우심실', 222, 532, 26); name(c, '폐동맥', 570, 146, 26);
        name(c, '폐정맥', 592, 306, 26); name(c, '좌심방', 448, 270, 26); name(c, '좌심실', 424, 554, 26); name(c, '대동맥', 482, 88, 26);
        c.restore();
        ROUTE.forEach(function (R, r) {
          var y0 = 24 + r * 318;
          box(c, 706, y0, 394, 300, 20, 'rgba(255,255,255,.06)', S.got[r] === 3 ? '#7cf29a' : 'rgba(255,255,255,.25)', S.got[r] === 3 ? 4 : 2);
          T(c, (r ? '길 ②' : '길 ①') + (S.got[r] === 3 ? ' 완성 ✓' : ''), 903, y0 + 46, S.got[r] === 3 ? '#7cf29a' : '#cfe0ff', 32, 'center', 900);
          for (var i = 0; i < 4; i++) { var see = i === 0 || i <= S.got[r]; box(c, 736, y0 + 66 + i * 56, 334, 48, 12, see ? '#27364d' : 'rgba(255,255,255,.05)', see ? '#9fb6d6' : 'rgba(255,255,255,.2)', 2); T(c, see ? NODE[R[i]].n : '?', 903, y0 + 101 + i * 56, see ? '#fff' : '#8b95a3', 32, 'center', 900); }
        });
        if (S.msg) { box(c, 20, 700, 660, 52, 14, 'rgba(5,10,18,.95)', '#ff9d8f', 3); T(c, S.msg, 350, 737, '#ff9d8f', 30, 'center', 900, 636); }
      }
    };
  }

  window.AN4 = { heart: heart, outside: outside, name: name, createBeat: createBeat, createThread: createThread };
})();
