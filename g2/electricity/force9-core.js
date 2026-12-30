/* 전기 9차시 「자기장 속 코일이 받는 힘」 공통 코어 (교사 화면 · 학생 태블릿 · 게임이 함께 씀)
   coil8-core.js 의 그리기 도구(EECoil8)를 먼저 불러온 뒤 써요.
   과학 약속
   - 코일의 극: 앞쪽 도선의 전류가 아래로 흐르면 오른쪽 면이 N극, 위로 흐르면 왼쪽 면이 N극 (8차시와 같음)
   - 자석과 마주 보는 면이 같은 극이면 밀리고, 다른 극이면 끌린다
   - 전류가 셀수록, 자석이 가까울수록 힘이 크다 · 전류가 없으면 힘도 없다(구리는 자석에 붙지 않음)
   - 그네 코일은 힘과 중력이 평형을 이루는 각도로 기운다 (흔들림은 알아보기 쉽게 천천히)
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function (g) {
'use strict';
var K = g.EECoil8;
var W = 1120, H = 760, TAU = Math.PI * 2;
var YEL = '#FFD60A', CYN = '#64D2FF', RED = '#E8432E', BLU = '#2F7BEA', GRY = '#9fb0c2', ORG = '#FF8A4C', GRN = '#30D158';
function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
/* 힘의 방향 : +1 = 자석 쪽(오른쪽), -1 = 자석 반대쪽. dir: +1 앞쪽 전류 아래(오른쪽 면 N), face: 코일과 마주 보는 자석의 극 */
function forceSign(dir, face) { var coilRight = dir > 0 ? 'N' : 'S'; return coilRight === face ? -1 : 1; }

/* 그네 코일 : (px,py) 에 매달려 th 만큼 기운 코일 (th>0 오른쪽). dir 0 = 전류 없음 */
function swingCoil(c, px, py, L, th, r, dir, t, poles) {
  c.save(); c.translate(px, py); c.rotate(-th);
  var cy = L, i;
  K.line(c, [[-14, 0], [-14, cy - r + 4]], '#c9733a', 6); K.line(c, [[14, 0], [14, cy - r + 4]], '#c9733a', 6);
  var rx = r * .3, off = [-15, -5, 5, 15];
  c.lineCap = 'round';
  off.forEach(function (o) { c.strokeStyle = 'rgba(150,96,52,.62)'; c.lineWidth = 7; c.beginPath(); c.ellipse(o, cy, rx, r, 0, Math.PI / 2, Math.PI * 1.5); c.stroke(); });
  off.forEach(function (o) { c.strokeStyle = '#8a4d1f'; c.lineWidth = 9; c.beginPath(); c.ellipse(o, cy, rx, r, 0, -Math.PI / 2, Math.PI / 2); c.stroke(); c.strokeStyle = '#e39a52'; c.lineWidth = 5; c.stroke(); });
  if (dir) { var u = ((t * .5) % 1) - .5; [-15, 15].forEach(function (o) { var a = (dir > 0 ? u : -u) * 1.5; K.head(c, o + rx * Math.cos(a), cy + r * Math.sin(a), Math.atan2(r * Math.cos(a), -rx * Math.sin(a)) + (dir > 0 ? 0 : Math.PI), 12, YEL); }); }
  if (poles && dir) {
    [[-rx - 56, dir > 0 ? 'S' : 'N'], [rx + 56, dir > 0 ? 'N' : 'S']].forEach(function (a) { K.disc(c, a[0], cy, 23, a[1] === 'N' ? RED : BLU, '#fff', 3); K.txt(c, a[1], a[0], cy + 9, '#fff', 26); });
  }
  c.restore();
}
/* 코일 쪽 면(왼쪽)의 극이 face 인 막대자석. x = 왼쪽 면 */
function faceMagnet(c, x, y, w, h, face) { K.magnet(c, x + w / 2, y, w, h, face === 'S'); }
function arrow(c, x1, y1, x2, y2, col, w) { var a = Math.atan2(y2 - y1, x2 - x1), s = w * 1.6; K.line(c, [[x1, y1], [x2 - Math.cos(a) * s, y2 - Math.sin(a) * s]], col, w); K.head(c, x2 - Math.cos(a) * s, y2 - Math.sin(a) * s, a, s, col); }

function base(o) { var q = []; o.W = W; o.H = H; o.t = 0; o.log = function (s) { q.push(s); }; o.take = function () { var r = q; q = []; return r; }; o.clearLog = function () { q = []; }; return o; }

/* ============================================================
   시뮬레이션 1 · 그네 코일 실험
   ============================================================ */
function createSwing() {
  var o = base({});
  var PX = 430, PY = 90, L = 330, R = 76, MY = PY + L, MW = 190, MH = 108, M0 = 662, M1 = 880;
  var TP = [500, 640], TM = [620, 640], SW = { x: 196, y: 576, w: 120, h: 68 }, S0 = 466, S1 = 654, SY = 724, IMAX = 2;
  var sw, I, dir, face, mx, th, om, drag, moved, grab, still, lastKey, poles, seenP, seenD, seenI, openLogged, wasOn;
  o.reset = function () { sw = false; I = 1; dir = 1; face = 'N'; mx = 700; th = 0; om = 0; drag = null; still = 0; lastKey = ''; poles = false; seenP = {}; seenD = {}; seenI = {}; openLogged = false; wasOn = false; o.clearLog(); };
  function cur() { return sw ? I : 0; }
  function strength() { return .25 * cur() * Math.pow(230 / (mx - PX), 3); }
  function target() { return Math.atan(strength() * forceSign(dir, face)); }
  function thMax() { return Math.asin(cl((mx - 10 - PX - R * .3 - 15) / L, 0, .9)); }
  o.pole = function (v) { if (v !== undefined) poles = v; return poles; };
  o.flip = function () { face = face === 'N' ? 'S' : 'N'; still = 0; };
  function record() {
    if (cur() < .05) return;
    var deg = Math.round(Math.min(Math.abs(target()), thMax()) * 180 / Math.PI);
    seenP[face] = 1; seenD[dir] = 1; seenI[Math.round(I * 2)] = 1; wasOn = true; openLogged = false;
    var far = mx < 685 ? '아주 가까이' : mx < 730 ? '가까이' : mx < 800 ? '중간' : '멀리';
    var s = '<b>자석 ' + face + '극 · ' + (dir > 0 ? '처음 연결' : '바꿔 꽂음') + ' · ' + I.toFixed(1) + ' A</b> (' + far + ') → ' +
      (deg < 1 ? '거의 움직이지 않아요' : (forceSign(dir, face) > 0 ? '<b style="color:#64D2FF">자석 쪽으로</b> ' : '<b style="color:#FF8A4C">자석 반대쪽으로</b> ') + deg + '°');
    if (s !== lastKey) { lastKey = s; o.log(s); }
  }
  o.down = function (x, y) {
    moved = false;
    if (x > SW.x && x < SW.x + SW.w && y > SW.y && y < SW.y + SW.h) { sw = !sw; still = 0; drag = 'sw'; return true; }
    if (y > 700 && x > S0 - 30 && x < S1 + 30) { drag = 'knob'; o.move(x, y); return true; }
    var t = [TP, TM];
    for (var i = 0; i < 2; i++) if (Math.hypot(x - t[i][0], y - t[i][1]) < 42) { drag = { plug: i, x: t[i][0], y: t[i][1] }; return true; }
    if (x > mx - 10 && x < mx + MW + 10 && Math.abs(y - MY) < MH / 2 + 20) { drag = 'mag'; grab = x - mx; return true; }
    return false;
  };
  o.move = function (x, y) {
    if (!drag) return; moved = true; still = 0;
    if (drag === 'knob') I = Math.round(cl((x - S0) / (S1 - S0), 0, 1) * IMAX * 10) / 10;
    else if (drag === 'mag') mx = cl(x - grab, M0, M1);
    else if (drag.plug !== undefined) { drag.x = cl(x, 380, 740); drag.y = cl(y, 560, 690); }
  };
  o.up = function () {
    if (!drag) return;
    if (drag.plug !== undefined) { var other = drag.plug ? TP : TM; if (!moved || Math.hypot(drag.x - other[0], drag.y - other[1]) < 60) { dir = -dir; still = 0; } }
    drag = null;
  };
  o.step = function (dt) {
    o.t += dt;
    var T = Math.tan(target());
    om += (-14 * (Math.sin(th) - T * Math.cos(th)) - 3.4 * om) * dt; th += om * dt;
    var mxA = thMax(); if (th > mxA) { th = mxA; om = -om * .2; }
    if (!drag && Math.abs(om) < .05) still += dt; else still = 0;
    if (still > .5) { if (sw) record(); else if (wasOn && !openLogged) { openLogged = true; lastKey = ''; o.log('<b>스위치 열림</b> → 코일이 제자리로 돌아와요'); } }
  };
  o.draw = function (c) {
    var t = o.t, I0 = cur();
    K.bg(c);
    /* 걸이 */
    K.line(c, [[250, 740 - 20], [250, 104]], '#5d6f82', 10); K.line(c, [[250, 104], [PX + 40, 104]], '#5d6f82', 10);
    K.box(c, PX - 34, 80, 68, 20, 6, '#33475c', '#b9c8d8', 2);
    c.setLineDash([6, 9]); K.line(c, [[PX, PY], [PX, MY + R + 26]], 'rgba(255,255,255,.28)', 2); c.setLineDash([]);
    /* 도선 : 왼쪽 걸이 → 스위치 → 전원 → 전류계 → 오른쪽 걸이 */
    var tl = dir > 0 ? TP : TM, tr = dir > 0 ? TM : TP, fl = false, fr = false;
    if (drag && drag.plug !== undefined) { var pos = [drag.x, drag.y]; if ((drag.plug === 0) === (dir > 0)) { tl = pos; fl = true; } else { tr = pos; fr = true; } }
    function lead(pts, from, term, free) { var out = pts.slice(), i; for (i = 0; i <= 16; i++) { var u = i / 16, v = 1 - u, c1 = [from[0] + (term[0] > from[0] ? 70 : -70), from[1]], c2 = [term[0], free ? term[1] - 40 : 562]; out.push([v * v * v * from[0] + 3 * v * v * u * c1[0] + 3 * v * u * u * c2[0] + u * u * u * term[0], v * v * v * from[1] + 3 * v * v * u * c1[1] + 3 * v * u * u * c2[1] + u * u * u * term[1]]); } return out; }
    var pl = lead([[PX - 14, PY], [PX - 14, 44], [60, 44], [60, 610], [196, 610], [316, 610], [360, 610]], [360, 610], tl, fl);
    var pr = lead([[PX + 14, PY], [PX + 14, 56], [1102, 56], [1102, 610], [905, 610], [795, 610], [760, 610]], [760, 610], tr, fr);
    K.line(c, pl, '#e8843c', 6); K.line(c, pr, '#3fb87a', 6);
    K.box(c, 430, 640, 260, 112, 16, '#1d2c3d', '#7d93aa', 3); K.txt(c, '전원 장치', 560, 704, '#E6EDF5', 20);
    [[TP, '+', RED], [TM, '−', '#10151c']].forEach(function (a) { K.disc(c, a[0][0], a[0][1], 17, a[2], '#dfe8f2', 3); K.txt(c, a[1], a[0][0], a[0][1] + 40, a[1] === '+' ? '#FF8A7A' : '#cfd8e2', 28); });
    K.box(c, S0, SY - 4, S1 - S0, 8, 4, '#0c141d'); K.box(c, S0, SY - 4, (S1 - S0) * I / IMAX, 8, 4, YEL); K.disc(c, S0 + (S1 - S0) * I / IMAX, SY, 15, YEL, '#fff', 3);
    K.txt(c, '전류 조절', 405, 731, GRY, 20, 'right', 600);
    [[tl, '#e8843c'], [tr, '#3fb87a']].forEach(function (a) { K.disc(c, a[0][0], a[0][1], 10, a[1], '#fff', 2); });
    K.box(c, SW.x, SW.y, SW.w, SW.h, 14, '#162433', sw ? YEL : '#7d93aa', 3);
    K.disc(c, 222, 610, 8, '#dfe8f2'); K.disc(c, 290, 610, 8, '#dfe8f2');
    K.line(c, [[222, 610], [sw ? 290 : 278, sw ? 610 : 584]], '#dfe8f2', 8);
    K.txt(c, sw ? '스위치 닫힘' : '스위치 열림', 256, 674, sw ? YEL : '#E6EDF5', 22);
    K.box(c, 795, 574, 110, 72, 12, '#0f1b27', CYN, 3); K.txt(c, I0.toFixed(1) + ' A', 850, 621, CYN, 30); K.txt(c, '전류계', 850, 674, '#E6EDF5', 22);
    if (I0 > .04 && !(drag && drag.plug !== undefined)) {
      var path = dir > 0 ? pl.slice().reverse().concat(pr) : pr.slice().reverse().concat(pl);
      K.along(c, path, t * (22 + 34 * I0), 96, 9, function (x, y) { return (y > 560 && y < 660 && ((x > 186 && x < 326) || (x > 784 && x < 916))) || (y < 100 && x > PX - 40 && x < PX + 40); });
    }
    /* 자석과 받침 */
    K.box(c, mx + MW / 2 - 14, MY + MH / 2, 28, 66, 4, '#5d6f82'); K.box(c, mx + 30, MY + MH / 2 + 62, MW - 60, 16, 6, '#7d93aa');
    faceMagnet(c, mx, MY, MW, MH, face);
    K.txt(c, '자석을 좌우로 끌 수 있어요', mx + MW / 2, MY - MH / 2 - 18, GRY, 20, 'center', 600);
    swingCoil(c, PX, PY, L, th, R, I0 > .04 ? dir : 0, t, poles);
    K.txt(c, '매달린 구리 코일', 250 - 16, 300, '#E6EDF5', 21, 'right');
    K.txt(c, '노란 화살표 = 전류의 방향', 90, 88, GRY, 19, 'left', 600);
    if (!sw) { c.globalAlpha = .55 + .45 * Math.sin(t * 4); K.txt(c, '스위치를 눌러 닫아 보세요', 410, 548, YEL, 21); c.globalAlpha = 1; }
  };
  o.info = function () { var p = Object.keys(seenP).length, d = Object.keys(seenD).length, i = Object.keys(seenI).length; return { poles: p, dirs: d, lv: i, n: (p > 1 ? 1 : 0) + (d > 1 ? 1 : 0) + (i > 1 ? 1 : 0) }; };
  o._state = function () { return { sw: sw, I: I, dir: dir, face: face, mx: mx, th: th }; };
  o.reset(); return o;
}

/* ============================================================
   시뮬레이션 2 · 극으로 예상하기 (자석 극과 전류 방향 → 밀릴까? 끌릴까?)
   ============================================================ */
function createPole() {
  var o = base({});
  var PX = 380, PY = 90, L = 300, R = 84, MY = PY + L, MX = 650, MW = 220, MH = 120;
  var BT = { x: 300, y: 500, w: 160, h: 60 }, B1 = { x: 190, y: 656, w: 340, h: 76 }, B2 = { x: 590, y: 656, w: 340, h: 76 };
  var face, dir, choice, th, om, seen, summed, rt;
  o.reset = function () { face = 'N'; dir = 1; choice = 0; th = 0; om = 0; seen = {}; summed = false; rt = 0; o.clearLog(); };
  function ans() { return forceSign(dir, face); }
  function hit(b, x, y) { return x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h; }
  o.down = function (x, y) {
    if (x > MX - 10 && x < MX + MW + 10 && Math.abs(y - MY) < MH / 2 + 30) { face = face === 'N' ? 'S' : 'N'; choice = 0; return true; }
    if (x > BT.x - 20 && x < BT.x + BT.w + 20 && y > BT.y - 24 && y < BT.y + BT.h + 16) { dir = -dir; choice = 0; return true; }
    var c = hit(B1, x, y) ? -1 : hit(B2, x, y) ? 1 : 0;
    if (c && !choice) {
      choice = c; rt = 0; var k = face + dir, a = ans(), first = !seen[k];
      if (first) { seen[k] = a; o.log('<b>자석 ' + face + '극 · ' + (dir > 0 ? '처음 연결' : '바꿔 연결') + '</b> → ' + (a > 0 ? '<b style="color:#64D2FF">끌려와요</b>' : '<b style="color:#FF8A4C">밀려나요</b>') + ' (내 예상 ' + (c === a ? '○' : '×') + ')'); }
      if (!summed && Object.keys(seen).length === 4) { summed = true; o.log('<b>네 가지를 비교해요</b> · 하나만 바꾸면 반대, <b>둘 다 바꾸면 처음과 같아요</b>.'); }
      return true;
    }
    return !!c;
  };
  o.move = function () {}; o.up = function () {};
  o.step = function (dt) { o.t += dt; rt += choice ? dt : 0; var tg = choice ? .27 * ans() : 0; om += (-14 * (th - tg) - 3 * om) * dt; th += om * dt; };
  o.draw = function (c) {
    var t = o.t; K.bg(c);
    K.box(c, PX - 40, 70, 80, 22, 6, '#33475c', '#b9c8d8', 2);
    c.setLineDash([6, 9]); K.line(c, [[PX, PY], [PX, MY + R + 14]], 'rgba(255,255,255,.28)', 2); c.setLineDash([]);
    /* 전지 : 볼록한 돌기 쪽이 (+). dir>0 이면 왼쪽이 (+) */
    var y = BT.y + BT.h / 2, left = dir > 0;
    K.line(c, [[PX - 14, PY], [PX - 14, 46], [130, 46], [130, y], [left ? BT.x - 12 : BT.x, y]], '#e8843c', 6);
    K.line(c, [[PX + 14, PY], [PX + 14, 60], [560, 60], [560, y], [left ? BT.x + BT.w : BT.x + BT.w + 12, y]], '#3fb87a', 6);
    K.box(c, BT.x, BT.y, BT.w, BT.h, 10, '#3d4f63', '#b9c8d8', 2);
    K.box(c, left ? BT.x : BT.x + BT.w - 46, BT.y, 46, BT.h, 8, '#b8452f');
    K.box(c, left ? BT.x - 12 : BT.x + BT.w, y - 13, 12, 26, 3, '#d9e1ea');
    K.txt(c, '+', left ? BT.x + 22 : BT.x + BT.w - 22, y + 11, '#fff', 32); K.txt(c, '−', left ? BT.x + BT.w - 22 : BT.x + 22, y + 11, '#fff', 32);
    K.txt(c, '전지를 눌러 방향 바꾸기', BT.x + BT.w / 2, BT.y + BT.h + 30, GRY, 20, 'center', 600);
    faceMagnet(c, MX, MY, MW, MH, face);
    K.txt(c, '자석을 눌러 뒤집기', MX + MW / 2, MY + MH / 2 + 38, GRY, 20, 'center', 600);
    swingCoil(c, PX, PY, L, th, R, dir, t, !!choice);
    K.txt(c, '앞쪽 전류 : ' + (dir > 0 ? '아래로 ↓' : '위로 ↑'), 840, 60, YEL, 28);
    if (choice) {
      var a = ans(), cx = PX + L * Math.sin(th);
      arrow(c, cx + a * 30, MY - R - 52, cx + a * 160, MY - R - 52, a > 0 ? CYN : ORG, 12);
      K.txt(c, '코일이 받는 힘', Math.max(236, cx + a * 95), MY - R - 76, a > 0 ? CYN : ORG, 24);
      var right = dir > 0 ? 'N' : 'S';
      K.txt(c, '마주 보는 면 : 코일 ' + right + '극 · 자석 ' + face + '극 → ' + (a > 0 ? '다른 극이라 끌려요' : '같은 극이라 밀려요'), 560, 634, '#f5f5f7', 26);
      K.box(c, 330, 656, 460, 76, 18, choice === a ? 'rgba(48,209,88,.2)' : 'rgba(255,106,61,.2)', choice === a ? GRN : ORG, 3);
      K.txt(c, (choice === a ? '예상이 맞았어요!' : '예상과 달라요') + ' 바꿔 눌러 보세요', 560, 704, '#fff', 25);
    } else {
      K.txt(c, '전류를 흘리면 코일은 어느 쪽으로 움직일까요? 골라 보세요', 560, 634, '#f5f5f7', 26);
      [[B1, '← 밀려난다', ORG], [B2, '끌려온다 →', CYN]].forEach(function (a2) { var b = a2[0]; K.box(c, b.x, b.y, b.w, b.h, 18, '#142333', a2[2], 3); K.txt(c, a2[1], b.x + b.w / 2, b.y + 49, '#fff', 30); });
    }
  };
  o.info = function () { return { n: Object.keys(seen).length }; };
  o._state = function () { return { face: face, dir: dir, choice: choice, ans: ans() }; };
  o.reset(); return o;
}

g.EEForce9 = { forceSign: forceSign, swingCoil: swingCoil, faceMagnet: faceMagnet, arrow: arrow, createSwing: createSwing, createPole: createPole };
})(typeof window !== 'undefined' ? window : globalThis);
