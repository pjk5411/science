/* 전기 8차시 「코일 주위의 자기장」 공통 코어 (교사 화면 · 학생 태블릿 · 게임이 함께 씀)
   과학 약속
   - 자기장은 원형 전류를 이어 붙인 코일(솔레노이드)을 비오-사바르 법칙으로 계산한다.
     (고르게 자화된 막대자석의 바깥 자기장은 같은 모양의 코일과 같으므로 막대자석도 이 계산을 쓴다)
   - 나침반 바늘 = 코일 자기장 + 지구 자기장(화면 위쪽이 북쪽)의 합 방향
   - 전류는 닫힌 회로 어디에서나 같은 방향(+ → −)·같은 세기로 흐른다. 노란 화살표 = 전류의 방향
   - 쇠(클립)는 전류 방향과 관계없이 끌려온다
   - 감긴 방향: 앞쪽 도선의 전류가 아래로 흐르면 오른쪽 끝이 N극, 위로 흐르면 왼쪽 끝이 N극
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function (g) {
'use strict';
var W = 1120, H = 760, TAU = Math.PI * 2;
var YEL = '#FFD60A', CYN = '#64D2FF', ORG = '#FF8A4C', RED = '#E8432E', BLU = '#2F7BEA', GRY = '#9fb0c2';
function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col; c.font = (wt || 700) + ' ' + px + 'px Pretendard Variable, Pretendard, system-ui, sans-serif'; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function box(c, x, y, w, h, r, f, s, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 2; c.stroke(); } }
function disc(c, x, y, r, f, s, lw) { c.beginPath(); c.arc(x, y, r, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 2; c.stroke(); } }
function bg(c, w, h) { var gr = c.createLinearGradient(0, 0, 0, h || H); gr.addColorStop(0, '#0c1824'); gr.addColorStop(1, '#09111a'); c.fillStyle = gr; c.fillRect(0, 0, w || W, h || H); }
function head(c, x, y, ang, s, col) { c.save(); c.translate(x, y); c.rotate(ang); c.fillStyle = col; c.beginPath(); c.moveTo(s, 0); c.lineTo(-s * .8, s * .72); c.lineTo(-s * .8, -s * .72); c.closePath(); c.fill(); c.restore(); }

/* ---------- 자기장 계산 ----------
   코일 중심에서 (dx,dy) (화면 좌표: y 아래가 +) 인 곳의 자기장. 코일 N극이 오른쪽일 때,
   코일 한가운데의 값이 (1, 0) 이 되도록 맞춘다. half = 코일 절반 길이, a = 반지름 */
var CACHE = {};
function loops(half, a) {
  var k = half + ',' + a; if (CACHE[k]) return CACHE[k];
  var N = 14, M = 36, seg = [], i, j;
  for (i = 0; i < N; i++) { var x = -half + (i + .5) * 2 * half / N;
    for (j = 0; j < M; j++) { var th = (j + .5) * TAU / M, d = TAU / M;
      seg.push([x, a * Math.cos(th), a * Math.sin(th), -a * Math.sin(th) * d, a * Math.cos(th) * d]); } }
  var o = { seg: seg, norm: 1 }; CACHE[k] = o; o.norm = 1 / raw(o, 0, 0).x; return o;
}
function raw(o, X, Y) {
  var bx = 0, by = 0, s = o.seg, i;
  for (i = 0; i < s.length; i++) {
    var p = s[i], rx = X - p[0], ry = Y - p[1], rz = -p[2], r2 = rx * rx + ry * ry + rz * rz + 20, k = 1 / (r2 * Math.sqrt(r2)), ly = p[3], lz = p[4];
    bx += (ly * rz - lz * ry) * k; by += (lz * rx) * k;
  }
  return { x: bx, y: by };
}
function field(dx, dy, half, a) { var o = loops(half, a), b = raw(o, dx, -dy); return { x: b.x * o.norm, y: -b.y * o.norm }; }

/* ---------- 막대자석 (nRight: N극이 오른쪽) ---------- */
function magnet(c, x, y, w, h, nRight) {
  var l = nRight ? ['S', BLU] : ['N', RED], r = nRight ? ['N', RED] : ['S', BLU];
  c.save(); c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, Math.min(10, h * .18)); c.clip();
  c.fillStyle = l[1]; c.fillRect(x - w / 2, y - h / 2, w / 2, h); c.fillStyle = r[1]; c.fillRect(x, y - h / 2, w / 2, h);
  var gr = c.createLinearGradient(0, y - h / 2, 0, y + h / 2); gr.addColorStop(0, 'rgba(255,255,255,.38)'); gr.addColorStop(.45, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,.3)'); c.fillStyle = gr; c.fillRect(x - w / 2, y - h / 2, w, h);
  c.restore(); box(c, x - w / 2, y - h / 2, w, h, Math.min(10, h * .18), null, 'rgba(255,255,255,.55)', 2);
  var px = Math.round(h * .55); txt(c, l[0], x - w / 4, y + px * .36, '#fff', px); txt(c, r[0], x + w / 4, y + px * .36, '#fff', px);
}

/* ---------- 나침반 : ang = 바늘 N극이 향하는 방향 (0 = 오른쪽, -π/2 = 위) ---------- */
function compass(c, x, y, r, ang, label) {
  disc(c, x, y, r, '#b98a3e'); disc(c, x, y, r * .88, '#f4f1e8', '#6b4e20', Math.max(1, r * .05));
  for (var i = 0; i < 12; i++) { var a = i * TAU / 12; c.strokeStyle = 'rgba(60,50,30,.5)'; c.lineWidth = i % 3 ? 1 : 2; c.beginPath(); c.moveTo(x + Math.cos(a) * r * .72, y + Math.sin(a) * r * .72); c.lineTo(x + Math.cos(a) * r * .84, y + Math.sin(a) * r * .84); c.stroke(); }
  c.save(); c.translate(x, y); c.rotate(ang);
  c.fillStyle = '#D92D1B'; c.beginPath(); c.moveTo(r * .8, 0); c.lineTo(0, -r * .19); c.lineTo(0, r * .19); c.closePath(); c.fill();
  c.fillStyle = '#56677d'; c.beginPath(); c.moveTo(-r * .8, 0); c.lineTo(0, -r * .19); c.lineTo(0, r * .19); c.closePath(); c.fill();
  c.restore(); disc(c, x, y, r * .09, '#2a2216');
  if (label) { disc(c, x + r * .78, y - r * .78, r * .34, '#0c1824', YEL, 2); txt(c, label, x + r * .78, y - r * .78 + r * .15, YEL, Math.round(r * .42)); }
}

/* ---------- 코일 ----------
   G = {x,y,half,a,n,wind}  wind: 1 = 왼쪽 끝에서 오른쪽 끝으로 따라가면 앞쪽 도선이 아래로, -1 = 위로 */
function turns(G) {
  var p = 2 * G.half / G.n, x0 = G.x - G.half, top = G.y - G.a, bot = G.y + G.a, out = [], i;
  for (i = 0; i < G.n; i++) { var xa = x0 + i * p, xm = xa + p / 2, xb = xa + p;
    if (G.wind > 0) { out.push({ front: false, p: [[xa, bot], [xm, top]] }); out.push({ front: true, p: [[xm, top], [xb, bot]] }); }
    else { out.push({ front: true, p: [[xa, bot], [xm, top]] }); out.push({ front: false, p: [[xm, top], [xb, bot]] }); } }
  return out;
}
/* 앞쪽 도선에서 전류가 아래로 흐르는가 → N극이 오른쪽. flow: +1 = 전류가 왼쪽 끝으로 들어감 */
function northRight(wind, flow) { return wind * flow > 0; }
function strand(c, s, front, wid) {
  var a = s.p[0], b = s.p[1]; c.lineCap = 'round';
  c.strokeStyle = front ? '#8a4d1f' : 'rgba(150,96,52,.55)'; c.lineWidth = wid; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
  if (front) { c.strokeStyle = '#e39a52'; c.lineWidth = wid * .55; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.strokeStyle = 'rgba(255,224,190,.7)'; c.lineWidth = wid * .16; c.beginPath(); c.moveTo(a[0] - wid * .1, a[1]); c.lineTo(b[0] - wid * .1, b[1]); c.stroke(); }
}
function coilBack(c, G, wid) {
  var gr = c.createLinearGradient(0, G.y - G.a, 0, G.y + G.a); gr.addColorStop(0, 'rgba(180,200,225,.24)'); gr.addColorStop(.5, 'rgba(180,200,225,.07)'); gr.addColorStop(1, 'rgba(180,200,225,.2)');
  box(c, G.x - G.half, G.y - G.a, 2 * G.half, 2 * G.a, 10, gr, 'rgba(200,220,240,.3)', 2);
  turns(G).forEach(function (s) { if (!s.front) strand(c, s, false, wid || 9); });
}
function coilFront(c, G, wid) { turns(G).forEach(function (s) { if (s.front) strand(c, s, true, wid || 9); }); }
/* 앞쪽 도선 위의 전류 방향 화살표 (flow: ±1) */
function frontArrows(c, G, flow, t, size, speed) {
  turns(G).forEach(function (s, i) {
    if (!s.front || i % 4 > 1) return;
    var a = flow > 0 ? s.p[0] : s.p[1], b = flow > 0 ? s.p[1] : s.p[0], u = (((t || 0) * (speed || .35)) % 1) * .5 + .25;
    head(c, a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, Math.atan2(b[1] - a[1], b[0] - a[0]), size || 11, YEL);
  });
}

/* ---------- 폴리라인 위를 따라 움직이는 전류 화살표 ---------- */
function along(c, pts, offset, gap, size, skip) {
  var acc = 0, next = offset % gap, i;
  for (i = 0; i + 1 < pts.length; i++) { var a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); if (L < .001) continue;
    while (next <= acc + L) { var u = (next - acc) / L; var px = a[0] + dx * u, py = a[1] + dy * u; if (a[2] !== 0 && !(skip && skip(px, py))) head(c, px, py, Math.atan2(dy, dx), size, YEL); next += gap; }
    acc += L; }
}
function bez(p0, p1, p2, p3, n) { var out = [], i; for (i = 0; i <= n; i++) { var u = i / n, v = 1 - u; out.push([v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]]); } return out; }
function line(c, pts, col, w) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.stroke(); }

function base(o) {
  var q = [];
  o.W = W; o.H = H; o.t = 0;
  o.log = function (s) { q.push(s); };
  o.take = function () { var r = q; q = []; return r; };
  o.clearLog = function () { q = []; };
  return o;
}

/* ============================================================
   시뮬레이션 1 · 철 가루를 뿌려 막대자석과 코일을 비교
   ============================================================ */
function createFiling() {
  var o = base({}), HALF = 95, A = 42, CY = 318;
  var P = [{ cx: 285, x: 20, name: '막대자석' }, { cx: 835, x: 570, name: '전류를 흘릴 코일' }];
  var HOME = { x: 560, y: 690 }, can = { x: HOME.x, y: HOME.y }, drag = null, F = [[], []], occ = [{}, {}], on = false, seen = {};
  var SW = { x: 735, y: 560, w: 200, h: 58 };
  var G = { x: P[1].cx, y: CY, half: HALF, a: A, n: 7, wind: 1 };
  o.reset = function () { F = [[], []]; occ = [{}, {}]; on = false; seen = {}; can.x = HOME.x; can.y = HOME.y; drag = null; o.clearLog(); };
  function once(k, s) { if (!seen[k]) { seen[k] = 1; o.log(s); } }
  function panelAt(x, y) { for (var i = 0; i < 2; i++) if (x > P[i].x + 14 && x < P[i].x + 516 && y > 78 && y < 535) return i; return -1; }
  function align(f, i) {
    var b = field(f.x - P[i].cx, f.y - CY, HALF, A), m = Math.hypot(b.x, b.y), s = cl(Math.sqrt(m / .012), 0, 1);
    f.to = Math.atan2(b.y, b.x) + (Math.random() - .5) * 2.4 * (1 - s); f.s = s;
  }
  function sprinkle(x, y, k) {
    var i = panelAt(x, y); if (i < 0) return;
    for (var n = 0; n < k; n++) {
      var r = 62 * Math.sqrt(Math.random()), th = Math.random() * TAU, px = x + r * Math.cos(th), py = y + r * Math.sin(th);
      if (panelAt(px, py) !== i) continue;
      if (i === 0 && Math.abs(px - P[0].cx) < HALF + 6 && Math.abs(py - CY) < A + 6) continue;
      var key = Math.round(px / 13) + ':' + Math.round(py / 13); if (occ[i][key]) continue; occ[i][key] = 1;
      var f = { x: px, y: py, a: Math.random() * Math.PI, s: .3, to: null };
      if (i === 0 || on) { align(f, i); f.a = f.to; }
      F[i].push(f);
    }
    if (i === 0 && F[0].length > 220) once('m', '<b>막대자석</b> · 가루가 줄을 지어 놓였어요. 어디에 가장 몰렸나요?');
    if (i === 1 && F[1].length > 220) once(on ? 'c1' : 'c0', on ? '<b>코일 (스위치 닫힘)</b> · 가루가 줄을 지어 놓였어요.' : '<b>코일 (스위치 열림)</b> · 가루가 제멋대로 놓여요.');
    done();
  }
  function done() { if (F[0].length > 220 && F[1].length > 220 && on) once('cmp', '👉 두 무늬를 견주어 보세요. <b>어디가 닮았나요?</b>'); }
  o.setSwitch = function (v) {
    if (v === on) return; on = v;
    if (on) { F[1].forEach(function (f) { align(f, 1); }); if (F[1].length > 40) once('close', '스위치를 닫고 판을 톡톡 치자 코일 둘레의 가루가 <b>줄을 맞춰</b> 섰어요.'); }
    else { F[1].forEach(function (f) { f.to = null; }); if (F[1].length > 40) once('open', '스위치를 열어도 놓인 가루는 그대로예요. [처음으로] 뒤 다시 뿌려 보세요.'); }
    done();
  };
  o.down = function (x, y) {
    if (x > SW.x && x < SW.x + SW.w && y > SW.y && y < SW.y + SW.h) { o.setSwitch(!on); drag = 'sw'; return true; }
    if (Math.hypot(x - can.x, y - can.y) < 70) { drag = 'can'; return true; }
    if (panelAt(x, y) >= 0) { drag = 'can'; can.x = x; can.y = y; sprinkle(x, y + 8, 40); return true; }
    return false;
  };
  o.move = function (x, y) { if (drag !== 'can') return; var d = Math.hypot(x - can.x, y - can.y); can.x = cl(x, 30, W - 30); can.y = cl(y, 40, H - 30); sprinkle(can.x, can.y + 8, Math.min(60, 8 + Math.round(d * .8))); };
  o.up = function () { if (drag === 'can') { can.x = HOME.x; can.y = HOME.y; } drag = null; };
  o.step = function (dt) {
    o.t += dt;
    F[1].forEach(function (f) { if (f.to === null || f.to === undefined) return; var d = f.to - f.a; d = Math.atan2(Math.sin(2 * d), Math.cos(2 * d)) / 2; f.a += d * Math.min(1, dt * (1.5 + 6 * f.s)); });
  };
  function filings(c, i) {
    c.lineCap = 'round';
    F[i].forEach(function (f) { var dx = Math.cos(f.a) * 6.4, dy = Math.sin(f.a) * 6.4; c.strokeStyle = 'rgba(214,222,232,' + (.5 + .5 * f.s) + ')'; c.lineWidth = 2.3; c.beginPath(); c.moveTo(f.x - dx, f.y - dy); c.lineTo(f.x + dx, f.y + dy); c.stroke(); });
  }
  o.draw = function (c) {
    bg(c);
    P.forEach(function (p, i) { box(c, p.x, 20, 530, 620, 22, '#101e2c', 'rgba(160,190,220,.25)', 2); txt(c, p.name, p.cx, 60, '#E6EDF5', 30); });
    filings(c, 0); magnet(c, P[0].cx, CY, 2 * HALF, 2 * A, true);
    coilBack(c, G, 7); filings(c, 1); coilFront(c, G, 6);
    /* 코일 회로 : 전지 + 스위치 */
    var L = [G.x - HALF, CY + A], R = [G.x + HALF, CY + A];
    line(c, [L, [L[0], 590], [SW.x, 590]], '#c9733a', 5); line(c, [R, [R[0], 590], [SW.x + SW.w, 590]], '#c9733a', 5);
    box(c, SW.x, SW.y, SW.w, SW.h, 16, on ? '#2d3d16' : '#1c2a3a', on ? YEL : '#8fa3b8', 3);
    txt(c, on ? '스위치 닫힘' : '스위치 열림', SW.x + SW.w / 2, SW.y + 38, on ? YEL : '#E6EDF5', 26);
    if (on) frontArrows(c, G, 1, o.t, 8);
    txt(c, '눌러서 열고 닫기', P[1].cx, 662, GRY, 20, 'center', 600);
    if (!F[0].length && !F[1].length && drag !== 'can') { c.globalAlpha = .55 + .45 * Math.sin(o.t * 4); txt(c, '철 가루 통을 판 위로 끌어 흔들어요 ↑', 560, 748, YEL, 24); c.globalAlpha = 1; }
    else txt(c, '철 가루 통', 560, 753, GRY, 20, 'center', 600);
    /* 철 가루 통 */
    c.save(); c.translate(can.x, can.y); if (drag === 'can') c.rotate(Math.PI + Math.sin(o.t * 22) * .18);
    box(c, -26, -34, 52, 68, 10, '#c7d0da', '#6d7f92', 3); box(c, -29, -46, 58, 16, 6, '#7f8fa1', '#4d5d6e', 2);
    for (var k = -2; k <= 2; k++) disc(c, k * 9, -40, 2.4, '#2b3644');
    box(c, -19, -14, 38, 30, 5, '#34465a'); txt(c, 'Fe', 0, 8, '#e6edf5', 18); c.restore();
  };
  o.info = function () { var m = F[0].length > 220, k = !!seen.c1 || (on && F[1].length > 220); return { n: (m ? 1 : 0) + (k ? 1 : 0) }; };
  o.reset(); return o;
}

/* ============================================================
   시뮬레이션 2 · 회로 + 코일 + 나침반 / 클립
   ============================================================ */
var HOMES = [[285, 285], [560, 134], [560, 436], [835, 285]];
var KG = 1.2;   /* 코일 옆 ①자리에서 1 A 일 때 코일 자기장 / 지구 자기장 */
function createCoil() {
  var o = base({});
  var G = { x: 560, y: 285, half: 150, a: 68, n: 8, wind: 1 };
  var L0 = [G.x - G.half, G.y + G.a], R0 = [G.x + G.half, G.y + G.a];
  var TP = [500, 640], TM = [620, 640];
  var SW = { x: 196, y: 576, w: 120, h: 68 };
  var S0 = 466, S1 = 654, SY = 724, IMAX = 2;
  var cps, sw, I, dir, mode, drag, moved, grab, clipX, clipV, dirsSeen, lvSeen, clipSeen, lastKey, wasOn, openLogged, showPole;
  var REF = Math.abs(field(HOMES[0][0] - G.x, HOMES[0][1] - G.y, G.half, G.a).x);
  o.reset = function () {
    cps = HOMES.map(function (h) { return { x: h[0], y: h[1], ang: -Math.PI / 2, w: 0 }; });
    sw = false; I = 1; dir = 1; mode = 'compass'; drag = null; clipX = 0; clipV = 0; dirsSeen = {}; lvSeen = {}; clipSeen = false; lastKey = ''; wasOn = false; openLogged = false; showPole = false; o.clearLog();
  };
  o.setMode = function (m) { if (m !== mode) { mode = m; lastKey = ''; if (sw) record(); } };
  o.mode = function () { return mode; };
  o.pole = function (v) { if (v !== undefined) showPole = v; return showPole; };
  function cur() { return sw ? I : 0; }
  function nr() { return northRight(G.wind, dir); }
  function target(p) {
    var b = field(p.x - G.x, p.y - G.y, G.half, G.a), k = KG * cur() / REF * (nr() ? 1 : -1);
    return { x: b.x * k, y: b.y * k - 1 };
  }
  var ARW = ['→', '↘', '↓', '↙', '←', '↖', '↑', '↗'];
  function arrowOf(a) { return ARW[((Math.round(a / (Math.PI / 4)) % 8) + 8) % 8]; }
  function turned(a) { var d = a + Math.PI / 2; return Math.round(Math.abs(Math.atan2(Math.sin(d), Math.cos(d))) * 180 / Math.PI); }
  function clipTarget() { return -16 * cur() * cur(); }
  function tilt(x) { return Math.round(Math.atan(Math.abs(x) / 190) * 180 / Math.PI); }
  function wireName() { return dir > 0 ? '처음 연결' : '바꿔 꽂음'; }
  function record() {
    if (!sw) { if (wasOn && !openLogged) { openLogged = true; o.log('<b>스위치 열림</b> · ' + (mode === 'clip' ? '클립이 곧게 늘어져요.' : '바늘이 모두 북쪽(↑)을 가리켜요.')); lastKey = ''; } return; }
    wasOn = true; openLogged = false;
    if (I < .05) return;
    dirsSeen[dir] = 1; lvSeen[Math.round(I * 2)] = 1;
    var head0 = '<b>' + wireName() + ' · ' + I.toFixed(1) + ' A</b> ', body;
    if (mode === 'clip') { clipSeen = true; body = '· 클립이 코일 쪽으로 <b>' + tilt(clipTarget()) + '°</b> 기울어요'; }
    else body = '· ' + cps.map(function (p, i) { var t = target(p), a = Math.atan2(t.y, t.x); return '<span style="white-space:nowrap">' + '①②③④'[i] + ' ' + arrowOf(a) + ' ' + turned(a) + '°</span>'; }).join(' &nbsp;');
    var key = mode + head0 + body; if (key !== lastKey) { lastKey = key; o.log(head0 + body); }
  }
  function swap() { dir = -dir; record(); }
  o.down = function (x, y) {
    moved = false;
    if (x > SW.x && x < SW.x + SW.w && y > SW.y && y < SW.y + SW.h) { sw = !sw; drag = 'sw'; record(); return true; }
    if (y > 700 && x > S0 - 30 && x < S1 + 30) { drag = 'knob'; o.move(x, y); return true; }
    var t = [TP, TM];
    for (var i = 0; i < 2; i++) if (Math.hypot(x - t[i][0], y - t[i][1]) < 42) { drag = { plug: i, x: t[i][0], y: t[i][1] }; return true; }
    if (mode === 'compass') for (var k = 0; k < cps.length; k++) if (Math.hypot(x - cps[k].x, y - cps[k].y) < 52) { drag = { cp: k }; grab = { x: x - cps[k].x, y: y - cps[k].y }; return true; }
    return false;
  };
  o.move = function (x, y) {
    if (!drag) return; moved = true;
    if (drag === 'knob') { I = Math.round(cl((x - S0) / (S1 - S0), 0, 1) * IMAX * 10) / 10; }
    else if (drag.plug !== undefined) { drag.x = cl(x, 380, 740); drag.y = cl(y, 540, 690); }
    else if (drag.cp !== undefined) { var p = cps[drag.cp]; p.x = cl(x - grab.x, 50, W - 50); p.y = cl(y - grab.y, 92, 440); }
  };
  o.up = function () {
    if (!drag) return;
    if (drag === 'knob') record();
    else if (drag.plug !== undefined) { var other = drag.plug ? TP : TM; if (!moved || Math.hypot(drag.x - other[0], drag.y - other[1]) < 60) { drag = null; swap(); return; } }
    else if (drag.cp !== undefined && moved && sw) record();
    drag = null;
  };
  o.step = function (dt) {
    o.t += dt;
    cps.forEach(function (p) {
      var t = target(p), to = Math.atan2(t.y, t.x), d = to - p.ang; d = Math.atan2(Math.sin(d), Math.cos(d));
      var k = 14 + 22 * Math.min(3, Math.hypot(t.x, t.y));   /* 자기장이 셀수록 빨리 흔들림 */
      p.w += (k * d - 4.6 * p.w) * dt; p.ang += p.w * dt;
    });
    clipV += (40 * (clipTarget() - clipX) - 5 * clipV) * dt; clipX += clipV * dt;
  };
  /* 도선 경로 : 코일 끝 → 전원 단자 */
  function leadL(term, free) { var a = [L0, [L0[0], 480], [150, 480], [150, 610], [196, 610], [316, 610], [360, 610]]; return a.concat(bez([360, 610], [430, 610], [term[0], free ? term[1] - 40 : 560], term, 18)); }
  function leadR(term, free) { var a = [R0, [R0[0], 480], [970, 480], [970, 610], [905, 610], [795, 610], [760, 610]]; return a.concat(bez([760, 610], [690, 610], [term[0], free ? term[1] - 40 : 560], term, 18)); }
  function winding() { var out = []; turns(G).forEach(function (s) { out.push([s.p[0][0], s.p[0][1], s.front ? 1 : 0]); out.push([s.p[1][0], s.p[1][1], 1]); }); return out; }
  o.draw = function (c) {
    var t = o.t, I0 = cur();
    bg(c);
    /* 어느 단자에 꽂혔나 : dir>0 이면 왼쪽 도선이 (+) */
    var tl = dir > 0 ? TP : TM, tr = dir > 0 ? TM : TP, fl = false, fr = false;
    if (drag && drag.plug !== undefined) { var pos = [drag.x, drag.y]; if ((drag.plug === 0) === (dir > 0)) { tl = pos; fl = true; } else { tr = pos; fr = true; } }
    var pl = leadL(tl, fl), pr = leadR(tr, fr);
    coilBack(c, G, 11);
    line(c, pl, '#e8843c', 7); line(c, pr, '#3fb87a', 7);
    coilFront(c, G, 11);
    /* 전원 장치 */
    box(c, 430, 640, 260, 112, 16, '#1d2c3d', '#7d93aa', 3);
    txt(c, '전원 장치', 560, 704, '#E6EDF5', 20);
    [[TP, '+', RED], [TM, '−', '#10151c']].forEach(function (a) { disc(c, a[0][0], a[0][1], 17, a[2], '#dfe8f2', 3); txt(c, a[1], a[0][0], a[0][1] + 40, a[1] === '+' ? '#FF8A7A' : '#cfd8e2', 28); });
    box(c, S0, SY - 4, S1 - S0, 8, 4, '#0c141d'); box(c, S0, SY - 4, (S1 - S0) * I / IMAX, 8, 4, YEL); disc(c, S0 + (S1 - S0) * I / IMAX, SY, 15, YEL, '#fff', 3);
    txt(c, '전류 조절', 405, 731, GRY, 20, 'right', 600);
    [[tl, '#e8843c'], [tr, '#3fb87a']].forEach(function (a) { disc(c, a[0][0], a[0][1], 10, a[1], '#fff', 2); });
    /* 스위치 */
    box(c, SW.x, SW.y, SW.w, SW.h, 14, '#162433', sw ? YEL : '#7d93aa', 3);
    disc(c, 222, 610, 8, '#dfe8f2'); disc(c, 290, 610, 8, '#dfe8f2');
    c.strokeStyle = '#dfe8f2'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(222, 610); c.lineTo(sw ? 290 : 278, sw ? 610 : 584); c.stroke();
    txt(c, sw ? '스위치 닫힘' : '스위치 열림', 256, 674, sw ? YEL : '#E6EDF5', 22);
    /* 전류계 */
    box(c, 795, 574, 110, 72, 12, '#0f1b27', CYN, 3); txt(c, I0.toFixed(1) + ' A', 850, 621, CYN, 30); txt(c, '전류계', 850, 674, '#E6EDF5', 22);
    /* 전류 화살표 : 닫힌 회로를 + 에서 − 까지 한 줄로 */
    if (I0 > .04 && !(drag && drag.plug !== undefined)) {
      var wd = winding(), path = dir > 0 ? pl.slice().reverse().concat(wd, pr) : pr.slice().reverse().concat(wd.slice().reverse(), pl);
      along(c, path, t * (22 + 34 * I0), 86, 9, function (x, y) { return y > 560 && y < 660 && ((x > 186 && x < 326) || (x > 784 && x < 916)); });
    }
    txt(c, '노란 화살표 = 전류의 방향 (+ → −)', 24, 34, GRY, 20, 'left', 600);
    txt(c, '화면 위쪽이 북쪽', 1096, 34, GRY, 20, 'right', 600); head(c, 1000, 56, -Math.PI / 2, 11, GRY); txt(c, '북', 1030, 64, GRY, 20);
    if (mode === 'compass') {
      cps.forEach(function (p, i) { compass(c, p.x, p.y, 38, p.ang, '①②③④'[i]); });
    } else {
      line(c, [[1060, 480], [1060, 100], [820, 100]], '#8a99aa', 10);
      var cx = 820 + clipX, cy = 100 + Math.sqrt(190 * 190 - clipX * clipX);
      c.setLineDash([7, 7]); line(c, [[820, 100], [820, 318]], 'rgba(255,255,255,.28)', 2); c.setLineDash([]);
      line(c, [[820, 100], [cx, cy]], '#e8e2d0', 2.5);
      c.save(); c.translate(cx, cy); c.rotate(Math.atan2(-clipX, 190));
      c.strokeStyle = '#cdd7e2'; c.lineWidth = 4; c.beginPath(); c.roundRect(-11, 0, 22, 54, 11); c.stroke(); c.beginPath(); c.roundRect(-5.5, 8, 11, 36, 5.5); c.stroke(); c.restore();
      txt(c, '쇠 클립', 900, 332, '#E6EDF5', 22);
      txt(c, '※ 기울기는 알아보기 쉽게 과장했어요', 1096, 420, 'rgba(220,228,238,.6)', 18, 'right', 600);
    }
    if (showPole && I0 > .04) {
      var n = nr();
      [[G.x - G.half, n ? 'S극' : 'N극', n ? BLU : RED], [G.x + G.half, n ? 'N극' : 'S극', n ? RED : BLU]].forEach(function (a) { box(c, a[0] - 36, 176, 72, 38, 10, a[2], '#fff', 2); txt(c, a[1], a[0], 203, '#fff', 24); });
    }
    if (!sw) { c.globalAlpha = .55 + .45 * Math.sin(t * 4); txt(c, '스위치를 눌러 닫아 보세요', 290, 540, YEL, 21); c.globalAlpha = 1; }
  };
  o.info = function () { var d = Object.keys(dirsSeen).length; return { dirs: d, lv: Object.keys(lvSeen).length, clip: clipSeen, n: (d > 1 ? 1 : 0) + (Object.keys(lvSeen).length > 1 ? 1 : 0) + (clipSeen ? 1 : 0) }; };
  o._state = function () { return { sw: sw, I: I, dir: dir, mode: mode, cps: cps, clipX: clipX, north: nr() ? 'right' : 'left' }; };
  o.reset(); return o;
}

g.EECoil8 = { W: W, H: H, field: field, magnet: magnet, compass: compass, turns: turns, northRight: northRight, coilBack: coilBack, coilFront: coilFront, frontArrows: frontArrows, along: along, head: head, line: line, txt: txt, box: box, disc: disc, bg: bg, createFiling: createFiling, createCoil: createCoil };
})(typeof window !== 'undefined' ? window : globalThis);
