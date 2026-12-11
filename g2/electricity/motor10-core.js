/* 전기 10차시 「전동기와 생활 속 활용」 공통 코어 (교사 화면 · 학생 태블릿 · 게임)
   coil8-core.js(EECoil8) 의 그리기 도구를 먼저 불러온 뒤 써요.
   과학 약속
   - 자석 사이의 코일은 코일의 N극이 자석의 S극을 향하려는 쪽으로 힘을 받는다
   - 전류 방향이 그대로면 코일의 자기장과 자석의 자기장이 나란한 자리에서 멈춘다
   - 나란해지는 순간 전류 방향을 바꾸면(정류자) 같은 방향으로 계속 돈다
   - 전류가 세거나 자석이 세면 더 빨리 돈다 · 빠르기는 알아보기 쉽게 느리게
   - 스피커: 전류의 방향이 바뀌면 코일·진동판이 앞뒤로 움직이고, 번갈아 바뀌면 떨려 소리가 난다
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function (g) {
'use strict';
var K = g.EECoil8;
var W = 1120, H = 760, TAU = Math.PI * 2;
var YEL = '#FFD60A', CYN = '#64D2FF', RED = '#E8432E', BLU = '#2F7BEA', GRY = '#9fb0c2', ORG = '#FF8A4C', GRN = '#30D158';
function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
function base(o) { var q = []; o.W = W; o.H = H; o.t = 0; o.log = function (s) { q.push(s); }; o.take = function () { var r = q; q = []; return r; }; o.clearLog = function () { q = []; }; return o; }

/* 축 방향에서 본 회전 코일. phi: 수학 좌표 각도(반시계 +), dir: ±1 (0 = 전류 없음). dir>0 이면 phi 쪽 끝이 N극 */
function rotor(c, x, y, R, phi, dir) {
  var s = R / 180;
  c.save(); c.translate(x, y); c.rotate(-phi);
  K.box(c, -R, -44 * s, R * 2, 88 * s, 18 * s, '#33475c', '#b9c8d8', 2);
  for (var i = -5; i <= 5; i++) K.line(c, [[i * 19 * s - 7 * s, -56 * s], [i * 19 * s + 7 * s, 56 * s]], i % 2 ? '#e39a52' : '#c9733a', 11 * s);
  c.restore();
  if (dir) [[1, dir > 0 ? 'N' : 'S'], [-1, dir > 0 ? 'S' : 'N']].forEach(function (e) {
    var px = x + e[0] * Math.cos(phi) * (R - 26 * s), py = y - e[0] * Math.sin(phi) * (R - 26 * s);
    K.disc(c, px, py, 28 * s, e[1] === 'N' ? RED : BLU, '#fff', 3); K.txt(c, e[1], px, py + 11 * s, '#fff', Math.round(32 * s));
  });
  K.disc(c, x, y, 13 * s, '#dfe8f2', '#33475c', 3);
}
/* 정류자(두 조각 고리)와 브러시 : 틈이 브러시를 지나는 순간 전류 방향이 바뀐다 */
function commutator(c, x, y, phi, s) {
  s = s || 1;
  c.lineCap = 'butt';
  [['#e8843c', 0], ['#3fb87a', Math.PI]].forEach(function (a) { c.strokeStyle = a[0]; c.lineWidth = 16 * s; c.beginPath(); c.arc(x, y, 36 * s, -phi + a[1] + .16, -phi + a[1] + Math.PI - .16); c.stroke(); });
  K.box(c, x + 45 * s, y - 11 * s, 22 * s, 22 * s, 4, '#cfd8e2', '#10151c', 2); K.box(c, x - 67 * s, y - 11 * s, 22 * s, 22 * s, 4, '#cfd8e2', '#10151c', 2);
}
/* 양쪽의 고정 자석 : m>0 이면 왼쪽 안쪽 면 N, 오른쪽 안쪽 면 S */
function stators(c, x, y, gap, w, h, m, strong) {
  [-1, 1].forEach(function (sd) { var mx = x + sd * (gap + w / 2); K.magnet(c, mx, y, w, h, m > 0); if (strong) K.box(c, mx - w / 2 - 8, y - h / 2 - 8, w + 16, h + 16, 10, null, YEL, 3); });
}

/* ============================================================
   시뮬레이션 1 · 전동기 돌리기
   ============================================================ */
function createMotor() {
  var o = base({});
  var CX = 560, CY = 330, R = 170;
  var SW = { x: 70, y: 610, w: 190, h: 84 }, FL = { x: 290, y: 610, w: 270, h: 84 }, S0 = 650, S1 = 900, SY = 652, IMAX = 2;
  var phi, om, sw, p, I, auto, m, strong, drag, grabA, still, turned, flips, stopped, manualDone, autoT, seenA, logged, avg = 0;
  o.reset = function () { phi = 1.9; om = 0; sw = false; p = 1; I = 1; auto = false; m = 1; strong = false; drag = null; still = 0; turned = 0; flips = 0; stopped = false; manualDone = false; autoT = 0; seenA = {}; logged = {}; o.clearLog(); };
  function dirNow() { if (!sw || I < .05) return 0; return auto ? (Math.sin(phi) >= 0 ? -p : p) : p; }
  function restart() { still = 0; turned = 0; flips = 0; autoT = 0; avg = 0; }
  o.auto = function (v) { if (v !== undefined && v !== auto) { auto = v; restart(); } return auto; };
  o.flipMagnet = function () { m = -m; restart(); };
  o.strong = function (v) { if (v !== undefined) { strong = v; autoT = 0; } return strong; };
  function hit(b, x, y) { return x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h; }
  o.down = function (x, y) {
    if (hit(SW, x, y)) { sw = !sw; restart(); drag = 'btn'; return true; }
    if (hit(FL, x, y)) { p = -p; flips++; still = 0; autoT = 0; drag = 'btn'; return true; }
    if (x > S0 - 30 && x < S1 + 30 && Math.abs(y - SY) < 40) { drag = 'knob'; o.move(x, y); return true; }
    if (Math.hypot(x - CX, y - CY) < R + 20) { drag = 'rot'; grabA = Math.atan2(CY - y, x - CX) - phi; om = 0; restart(); return true; }
    return false;
  };
  o.move = function (x, y) {
    if (drag === 'knob') { I = Math.round(cl((x - S0) / (S1 - S0), 0, 1) * IMAX * 10) / 10; autoT = 0; }
    else if (drag === 'rot') { var n = Math.atan2(CY - y, x - CX) - grabA, d = Math.atan2(Math.sin(n - phi), Math.cos(n - phi)); om = cl(d * 30, -6, 6); phi += d; }
  };
  o.up = function () { drag = null; };
  o.step = function (dt) {
    o.t += dt; avg += (om - avg) * Math.min(1, dt * 1.4);
    var n = 5, h = dt / n, k = (strong ? 1.8 : 1) * 9;
    if (drag !== 'rot') for (var i = 0; i < n; i++) { var d = dirNow(); om += (-k * I * d * m * Math.sin(phi) - 1.1 * om) * h; phi += om * h; turned += om * h; }
    if (!dirNow()) { turned = 0; still = 0; autoT = 0; return; }
    if (drag) return;
    if (!auto) {
      var aligned = Math.cos(phi) * dirNow() * m > .96;
      if (aligned && Math.abs(om) < .25) still += dt; else still = 0;
      if (still > .5 && !logged.stop) { logged.stop = true; stopped = true; o.log('<b>직접 · 전류를 그대로 두면</b> → 코일의 <b>N극이 자석의 S극 쪽</b>을 향한 채 <b style="color:#FF8A4C">멈춰요</b>'); }
      if (Math.abs(turned) > TAU * 2 && flips >= 2 && !manualDone) { manualDone = true; o.log('<b>직접 · 때맞춰 방향 바꾸기</b> → <b style="color:#30D158">두 바퀴 넘게 돌렸어요!</b> (' + flips + '번 바꿈)'); }
    } else {
      autoT += dt;
      if (autoT > 4 && Math.abs(avg) > .5) {
        var rps = Math.abs(avg) / TAU, key = I.toFixed(1) + (strong ? 's' : 'w') + (avg > 0 ? 'L' : 'R');
        if (!seenA[key]) { seenA[key] = 1; o.log('<b>정류자 · ' + I.toFixed(1) + ' A · ' + (strong ? '센 자석' : '보통 자석') + '</b> → ' + (avg > 0 ? '시계 반대 방향' : '시계 방향') + ', 1초에 약 <b>' + rps.toFixed(1) + '바퀴</b>'); }
      }
    }
  };
  o.draw = function (c) {
    var t = o.t, d = dirNow();
    K.bg(c);
    stators(c, CX, CY, R + 24, 200, 150, m, strong);
    K.txt(c, '고정된 자석', CX - R - 124, CY + 124, GRY, 22); K.txt(c, '고정된 자석', CX + R + 124, CY + 124, GRY, 22);
    c.setLineDash([8, 10]); c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 2; c.beginPath(); c.arc(CX, CY, R + 6, 0, TAU); c.stroke(); c.setLineDash([]);
    rotor(c, CX, CY, R, phi, d);
    if (auto) commutator(c, CX, CY, phi, 1);
    K.txt(c, '회전축 방향에서 본 모습 · 코일을 손으로 돌릴 수 있어요', CX, 60, GRY, 21, 'center', 600);
    K.txt(c, auto ? '정류자가 전류 방향을 저절로 바꿔요' : '전류 방향은 아래 단추로 직접 바꿔요', CX, 556, auto ? CYN : '#f5f5f7', 26);
    K.box(c, SW.x, SW.y, SW.w, SW.h, 18, sw ? 'rgba(255,214,10,.16)' : '#142333', sw ? YEL : '#7d93aa', 3); K.txt(c, sw ? '스위치 닫힘' : '스위치 열림', SW.x + SW.w / 2, SW.y + 52, sw ? YEL : '#fff', 27);
    c.globalAlpha = auto ? .35 : 1;
    K.box(c, FL.x, FL.y, FL.w, FL.h, 18, '#142333', CYN, 3); K.txt(c, '전류 방향 바꾸기 ⇄', FL.x + FL.w / 2, FL.y + 52, '#fff', 26);
    c.globalAlpha = 1;
    K.box(c, S0, SY - 5, S1 - S0, 10, 5, '#0c141d'); K.box(c, S0, SY - 5, (S1 - S0) * I / IMAX, 10, 5, YEL); K.disc(c, S0 + (S1 - S0) * I / IMAX, SY, 18, YEL, '#fff', 3);
    K.txt(c, '전류 세기', (S0 + S1) / 2, 606, GRY, 21, 'center', 600);
    K.box(c, 944, 616, 120, 72, 12, '#0f1b27', CYN, 3); K.txt(c, (sw ? I : 0).toFixed(1) + ' A', 1004, 664, CYN, 31);
    K.txt(c, '현재 전류', 1004, 722, GRY, 20, 'center', 600);
    if (!sw) { c.globalAlpha = .55 + .45 * Math.sin(t * 4); K.txt(c, '▼ 스위치를 눌러 보세요', 165, 590, YEL, 22); c.globalAlpha = 1; }
  };
  o.info = function () { var a = Object.keys(seenA).length; return { n: (stopped ? 1 : 0) + (manualDone ? 1 : 0) + Math.min(2, a) }; };
  o._state = function () { return { phi: phi, om: om, sw: sw, p: p, I: I, auto: auto, m: m, dir: dirNow() }; };
  o.reset(); return o;
}

/* ---------- 스피커 그림 : x = 움직이는 양(px, + 앞), dir: 코일 왼쪽 면 극을 정함(-1 = N, +1 = S, 0 = 없음) ---------- */
function speaker(c, x0, y, disp, dir, ghost) {
  var cx = x0 + disp;
  if (ghost !== undefined && ghost !== null) { c.save(); c.setLineDash([10, 8]); c.strokeStyle = YEL; c.lineWidth = 4; var gx = x0 + ghost; c.beginPath(); c.moveTo(gx + 50, y - 56); c.quadraticCurveTo(gx + 130, y - 90, gx + 190, y - 190); c.moveTo(gx + 50, y + 56); c.quadraticCurveTo(gx + 130, y + 90, gx + 190, y + 190); c.stroke(); c.restore(); }
  /* 진동판 */
  var gr = c.createLinearGradient(cx + 40, 0, cx + 200, 0); gr.addColorStop(0, '#56606c'); gr.addColorStop(1, '#a9b6c4');
  c.fillStyle = gr; c.beginPath(); c.moveTo(cx + 44, y - 58); c.quadraticCurveTo(cx + 130, y - 90, cx + 190, y - 190); c.lineTo(cx + 204, y - 186); c.quadraticCurveTo(cx + 150, y, cx + 204, y + 186); c.lineTo(cx + 190, y + 190); c.quadraticCurveTo(cx + 130, y + 90, cx + 44, y + 58); c.closePath(); c.fill();
  /* 코일 : 진동판에 붙어 있음 */
  K.box(c, cx - 46, y - 52, 96, 104, 8, '#33475c', '#b9c8d8', 2);
  for (var i = 0; i < 6; i++) K.line(c, [[cx - 38 + i * 15, y - 62], [cx - 28 + i * 15, y + 62]], i % 2 ? '#e39a52' : '#c9733a', 9);
  /* 틀과 가장자리 : 진동판을 부드럽게 붙잡음 */
  K.line(c, [[x0 + 236, y - 214], [x0 + 236, y - 196]], '#7d93aa', 14); K.line(c, [[x0 + 236, y + 196], [x0 + 236, y + 214]], '#7d93aa', 14);
  K.line(c, [[x0 + 236, y - 196], [cx + 200, y - 188]], '#8fa3b8', 7); K.line(c, [[x0 + 236, y + 196], [cx + 200, y + 188]], '#8fa3b8', 7);
  if (dir) { var n = dir < 0 ? 'N' : 'S'; K.disc(c, cx - 20, y - 98, 24, n === 'N' ? RED : BLU, '#fff', 3); K.txt(c, n, cx - 20, y - 89, '#fff', 27); }
}

/* ============================================================
   시뮬레이션 2 · 스피커 속 코일
   ============================================================ */
function createSpeaker() {
  var o = base({});
  var X0 = 520, Y = 340, HX = 110, HY = 340, HR = 220;
  var h, ac, freq, amp, disp, drag, still, hist, wig, wigT, lastS, seen;
  o.reset = function () { h = 0; ac = false; freq = 1; amp = 1; disp = 0; drag = false; still = 0; hist = []; wig = 0; wigT = 0; lastS = 0; seen = {}; o.clearLog(); };
  o.ac = function (v) { if (v !== undefined) { ac = v; if (!v) h = 0; still = 0; wig = 0; } return ac; };
  o.fast = function (v) { if (v !== undefined) freq = v ? 2.2 : 1; return freq > 1; };
  o.big = function (v) { if (v !== undefined) amp = v ? 2 : 1; return amp > 1; };
  function note(k, s) { if (!seen[k]) { seen[k] = 1; o.log(s); } }
  o.down = function (x, y) { if (x < 250 && y > HY - HR - 40 && y < HY + HR + 40) { drag = true; ac = false; o.move(x, y); return true; } return false; };
  o.move = function (x, y) { if (drag) h = Math.round(cl((HY - y) / HR, -1, 1) * 20) / 10; };
  o.up = function () { drag = false; };
  o.step = function (dt) {
    o.t += dt;
    if (ac) h = amp * Math.sin(o.t * TAU * .8 * freq);
    disp += (h * 34 - disp) * Math.min(1, dt * 22);
    hist.push([o.t, disp]); while (hist.length && o.t - hist[0][0] > 3) hist.shift();
    if (ac) { still += dt; if (still > 2) note('ac' + amp + freq, '<b>번갈아 흘리기 · ' + (freq > 1 ? '빠르게' : '느리게') + ' · 전류 ' + (amp > 1 ? '세게' : '약하게') + '</b> → 진동판이 ' + (freq > 1 ? '자주 ' : '') + (amp > 1 ? '크게' : '작게') + ' <b style="color:#30D158">떨려 소리</b>'); return; }
    if (Math.abs(h) > .45) {
      var s = h > 0 ? 1 : -1;
      if (lastS && s !== lastS) { if (o.t - wigT > 2.5) wig = 0; wig++; wigT = o.t; still = 0; if (wig >= 4) note('wig', '<b>손으로 번갈아 바꾸기</b> → 진동판이 <b style="color:#30D158">앞뒤로 떨려요</b>'); }
      lastS = s; still += dt;
      if (still > 1.3 && o.t - wigT > 1.3) note('dc' + s, '<b>' + (s > 0 ? '한쪽 방향' : '반대 방향') + ' 전류를 그대로</b> → 진동판이 <b style="color:' + (s > 0 ? '#FF8A4C">앞으로 밀려난' : '#64D2FF">안으로 끌려간') + '</b> 채 멈춤 (떨림 없음)');
    } else still = 0;
  };
  o.draw = function (c) {
    var t = o.t, dir = Math.abs(h) < .08 ? 0 : h > 0 ? -1 : 1;
    K.bg(c);
    /* 공기 : 진동판의 떨림이 조금씩 늦게 전해짐 */
    for (var i = 0; i < 15; i++) {
      var bx = 780 + i * 22, back = i * .09, v = 0, j;
      for (j = hist.length - 1; j >= 0; j--) if (t - hist[j][0] >= back) { v = hist[j][1]; break; }
      for (var r = 0; r < 9; r++) K.disc(c, bx + (v - 0) * .42 + ((r % 2) * 7), 170 + r * 42 + ((i % 2) * 12), 4.5, 'rgba(150,210,255,.75)');
    }
    K.txt(c, '공기 입자 (확대해 그림)', 940, 590, GRY, 20, 'center', 600);
    K.magnet(c, 312, Y, 170, 110, true); K.txt(c, '고정된 자석', 312, Y + 100, GRY, 22);
    speaker(c, X0, Y, disp, dir);
    K.txt(c, '코일', X0 + disp, Y + 110, ORG, 23); K.txt(c, '진동판', X0 + 160, Y + 240, '#E6EDF5', 23);
    c.setLineDash([6, 8]); K.line(c, [[X0, 120], [X0, Y - 130]], 'rgba(255,255,255,.3)', 2); c.setLineDash([]); K.txt(c, '처음 위치', X0, 104, GRY, 19, 'center', 600);
    if (Math.abs(disp) > 6) { var a = disp > 0 ? 1 : -1, ax = X0 + disp; K.line(c, [[ax, 160], [ax + a * 60, 160]], a > 0 ? ORG : CYN, 9); K.head(c, ax + a * 60, 160, a > 0 ? 0 : Math.PI, 18, a > 0 ? ORG : CYN); }
    /* 전류 손잡이 */
    K.box(c, HX - 7, HY - HR, 14, HR * 2, 7, '#0c141d', '#7d93aa', 2); K.line(c, [[HX - 24, HY], [HX + 24, HY]], '#7d93aa', 3);
    K.disc(c, HX, HY - h / 2 * HR, 30, YEL, '#fff', 4);
    K.txt(c, '전류 손잡이', HX, HY - HR - 46, '#fff', 24); K.txt(c, '↑ 한 방향', HX + 40, HY - HR + 24, GRY, 20, 'left', 600); K.txt(c, '↓ 반대 방향', HX + 40, HY + HR - 10, GRY, 20, 'left', 600);
    K.txt(c, Math.abs(h).toFixed(1) + ' A', HX, HY + HR + 68, CYN, 32);
    K.txt(c, '손잡이를 위아래로 끌어 코일에 흐르는 전류를 바꿔요', 620, 710, '#f5f5f7', 25);
  };
  o.info = function () { return { n: Object.keys(seen).length }; };
  o._state = function () { return { h: h, ac: ac, disp: disp }; };
  o.reset(); return o;
}

g.EEMotor10 = { rotor: rotor, commutator: commutator, stators: stators, speaker: speaker, createMotor: createMotor, createSpeaker: createSpeaker };
})(typeof window !== 'undefined' ? window : globalThis);
