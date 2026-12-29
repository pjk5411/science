/* 화학 반응 9차시 · 교사 화면과 학생 태블릿이 함께 쓰는 실험 3가지 (원본: g3/reaction/src/react9-core.js)
   RX9.createGas()  기체 반응 장치: 수소·산소 주사기의 밀대를 끌어 부피(0~50 mL, 10 mL씩)를 정하고 [기체 넣기]로 실린더에 넣는다.
                    [점화하기]를 누르면 반응이 일어나고 피스톤이 내려간다. 표의 ?를 누른 뒤에만 반응한 부피비가 보인다.
   RX9.createBox()  같은 부피 상자: 상자 높이(1~4칸)를 끌어 바꾸면 수소·산소 상자 속 분자 수가 함께 바뀐다(같은 부피 = 같은 분자 수).
                    [반응시키기]를 누르면 수소 2부피 + 산소 1부피 → 수증기 2부피, 분자 수도 2 : 1 : 2가 된다.
   RX9.createSw()   반응 바꾸기: 질소+수소→암모니아, 수소+염소→염화 수소는 노란 예상 화살표를 끌어 반응 후 부피를 예상하고 점화한다.
                    탄산 칼슘+염산은 기체가 아닌 물질이 있어 부피의 정수비를 쓸 수 없다는 것을 본다.
   공통: step(dt) draw(c) down(x,y) move(x,y) up() reset() info() take()   ·  캔버스 좌표 1120×760
   과학 약속: 일정한 온도·압력, 100 ℃보다 높게 유지해 물은 수증기. 분자 1개 = 기체 5 mL로 그린다(과장, 실제로는 셀 수 없이 많다).
              반응 전후 원자 종류·수는 그대로, 분자 수와 부피는 줄 수 있다. 분자 모형은 react3-core.js 의 RX3 을 쓴다(먼저 불러옴).
   이 차시에서 다루지 않는 것: 기체의 압력·온도와 부피 관계(보일·샤를), 몰, 기체 밀도 계산 */
(function () {
var W = 1120, H = 760, TAU = 6.2832, ML = 5;          // ML: 분자 1개가 나타내는 기체 부피(mL)
var F = 'Pretendard Variable, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 28) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function box(c, x, y, w, h, r, fill, stroke, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } }
function disc(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function lerp(a, b, u) { return a + (b - a) * u; }
function ease(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
function hit(x, y, r) { return x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]; }
function hsh(i, k) { var h = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return h - Math.floor(h); }
function bg(c) { var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#101d2b'); g.addColorStop(1, '#0a131d'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function banner(c, s) { box(c, 20, 16, 1080, 58, 14, 'rgba(255,214,10,.12)', 'rgba(255,214,10,.4)', 2); var px = 26; c.font = '700 ' + px + 'px ' + F; while (px > 15 && c.measureText(s).width > 1040) { px--; c.font = '700 ' + px + 'px ' + F; } txt(c, s, 560, 55, '#ffd60a', px); }
function bigBtn(c, r, lab, on) { box(c, r[0], r[1], r[2], r[3], 16, on ? '#ffd60a' : 'rgba(255,214,10,.25)'); txt(c, lab, r[0] + r[2] / 2, r[1] + r[3] / 2 + 10, '#1d1d1f', 26, 'center', 800); }
function ghostBtn(c, r, lab, on) { box(c, r[0], r[1], r[2], r[3], 14, on ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.05)', on ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.2)', 2); txt(c, lab, r[0] + r[2] / 2, r[1] + r[3] / 2 + 9, on ? '#f5f5f7' : 'rgba(245,245,247,.45)', 24, 'center', 800); }
function note(c, s, y) { txt(c, s, W - 20, y || H - 12, 'rgba(200,210,222,.75)', 17, 'right', 600); }
function toast(c, s, x, y) { c.font = '700 24px ' + F; var w = Math.min(1000, c.measureText(s).width + 40); box(c, x - w / 2, y - 34, w, 50, 14, 'rgba(12,24,36,.94)', 'rgba(255,214,10,.6)', 2); txt(c, s, x, y, '#fff', 24); }
/* 분자 모형·화학식은 3차시 core 를 빌려 쓴다 (원소 기호를 함께 써서 색만으로 구분하지 않음) */
function R3() { return window.RX3; }
function mol(c, f, x, y, s, a) { if (R3()) R3().drawMol(c, f, x, y, s, a); }
function fml(c, f, x, y, px, col, al) { if (R3()) return R3().fml(c, f, x, y, px, col, al || 'center'); txt(c, f, x, y, col, px, al); return 0; }
function fmlW(c, f, px) { return R3() ? R3().fmlW(c, f, px) : f.length * px * .6; }
var NAME = { H2: '수소', O2: '산소', H2O: '수증기', N2: '질소', NH3: '암모니아', Cl2: '염소', HCl: '염화 수소' };
/* 계수를 붙인 반응식을 그리고, 각 물질의 가운데 x 를 돌려준다 */
function eqLine(c, terms, x, y, px, col) {
  var parts = [], w = 0;
  terms.forEach(function (t, i) {
    if (t === '+' || t === '→') { parts.push({ s: t, w: px * (t === '→' ? 2.2 : 1.5) }); return; }
    c.font = '800 ' + px + 'px ' + F; var kw = t[0] > 1 ? c.measureText(String(t[0])).width + 2 : 0, fw = fmlW(c, t[1], px);
    parts.push({ k: t[0], f: t[1], kw: kw, w: kw + fw });
  });
  parts.forEach(function (p) { w += p.w; });
  var cx = x - w / 2, mids = [];
  parts.forEach(function (p) {
    if (p.s === '+') txt(c, '+', cx + p.w / 2, y, col, px, 'center', 700);
    else if (p.s === '→') { if (R3()) R3().arrowR(c, cx + px * .35, cx + p.w - px * .35, y - px * .32, col, Math.max(3, px * .1)); }
    else { if (p.k > 1) txt(c, String(p.k), cx, y, col, px, 'left', 800); fml(c, p.f, cx + p.kw, y, px, col, 'left'); mids.push(cx + p.kw / 2 + p.w / 2); }
    cx += p.w;
  });
  return mids;
}

/* =====================================================================
   실린더 (피스톤이 자유롭게 움직여 압력이 일정, 히터로 100 ℃보다 높게)
   ===================================================================== */
function Cyl(x, w, bot, px) {
  this.x = x; this.w = w; this.bot = bot; this.px = px; this.cap = 100;
  this.vol = 0; this.volT = 0; this.mols = []; this.flash = 0; this.anim = null; this.side = 'L';
}
Cyl.prototype.top = function () { return this.bot - this.cap * this.px - 18; };
Cyl.prototype.py = function () { return this.bot - this.vol * this.px; };
Cyl.prototype.clear = function () { this.mols = []; this.vol = 0; this.volT = 0; this.anim = null; this.flash = 0; };
Cyl.prototype.add = function (f, x, y) {
  var a = Math.random() * TAU, v = 40 + Math.random() * 40;
  this.mols.push({ f: f, x: x == null ? this.x + this.w / 2 + (Math.random() - .5) * (this.w - 70) : x, y: y == null ? this.bot - 20 - Math.random() * Math.max(10, this.vol * this.px - 40) : y,
    vx: Math.cos(a) * v, vy: Math.sin(a) * v, a: Math.random() * TAU, va: (Math.random() - .5) * 1.6, al: 1 });
};
Cyl.prototype.count = function (f) { return this.mols.filter(function (m) { return m.f === f && !m.gone; }).length; };
Cyl.prototype.step = function (dt) {
  var C = this; C.vol += (C.volT - C.vol) * Math.min(1, dt * 2.6); if (Math.abs(C.volT - C.vol) < .05) C.vol = C.volT;
  if (C.flash > 0) C.flash -= dt;
  var x0 = C.x + 28, x1 = C.x + C.w - 28, y0 = C.py() + 26, y1 = C.bot - 24; if (y1 < y0) y0 = y1 = (y0 + y1) / 2;
  if (C.anim) {
    var A = C.anim; A.t += dt;
    if (A.t < A.t1) { var u = ease(A.t / A.t1); A.grp.forEach(function (g) { g.m.forEach(function (m) { m.x = lerp(m.sx, g.cx, u * .82); m.y = lerp(m.sy, g.cy, u * .82); }); }); }
    else if (!A.made) {
      A.made = true; C.flash = .5;
      A.grp.forEach(function (g) { g.m.forEach(function (m) { m.gone = true; }); A.P.forEach(function (p) { for (var i = 0; i < p[1]; i++) C.add(p[0], g.cx + (i - (p[1] - 1) / 2) * 46, g.cy + (Math.random() - .5) * 20); }); });
      C.mols = C.mols.filter(function (m) { return !m.gone; });
      C.volT = C.mols.length * ML;
    } else if (A.t > A.t1 + 1.4) { var cb = A.done; C.anim = null; if (cb) cb(); }
  }
  var busy = C.anim && C.anim.t < C.anim.t1;
  C.mols.forEach(function (m, i) {
    m.a += m.va * dt;
    if (busy && m.inGrp) return;
    for (var j = i + 1; j < C.mols.length; j++) { var n = C.mols[j], dx = n.x - m.x, dy = n.y - m.y, d = Math.hypot(dx, dy) || 1; if (d < 50) { var p = (50 - d) * 2.2 * dt; m.x -= dx / d * p; m.y -= dy / d * p; if (!(busy && n.inGrp)) { n.x += dx / d * p; n.y += dy / d * p; } } }
    m.x += m.vx * dt; m.y += m.vy * dt;
    if (m.x < x0) { m.x = x0; m.vx = Math.abs(m.vx); } if (m.x > x1) { m.x = x1; m.vx = -Math.abs(m.vx); }
    if (m.y < y0) { m.y = y0; m.vy = Math.abs(m.vy); } if (m.y > y1) { m.y = y1; m.vy = -Math.abs(m.vy); }
  });
};
/* 반응: R = { L: [[화학식, 계수]...], P: [[화학식, 계수]...] }. 묶음 수 = 가장 먼저 바닥나는 반응물 기준 */
Cyl.prototype.react = function (R, done) {
  var C = this, g = Infinity;
  R.L.forEach(function (l) { g = Math.min(g, Math.floor(C.count(l[0]) / l[1])); });
  var pool = {}; R.L.forEach(function (l) { pool[l[0]] = C.mols.filter(function (m) { return m.f === l[0]; }); });
  var grp = [];
  for (var i = 0; i < g; i++) {
    var ms = []; R.L.forEach(function (l) { for (var k = 0; k < l[1]; k++) ms.push(pool[l[0]].shift()); });
    var cx = 0, cy = 0; ms.forEach(function (m) { m.inGrp = true; m.sx = m.x; m.sy = m.y; cx += m.x; cy += m.y; });
    grp.push({ m: ms, cx: cx / ms.length, cy: cy / ms.length });
  }
  C.anim = { t: 0, t1: g ? .9 : .01, grp: grp, P: R.P, made: false, done: done };
  C.flash = .35;
  return g;
};
Cyl.prototype.draw = function (c, opt) {
  var C = this, x = C.x, w = C.w, bot = C.bot, top = C.top(), py = C.py();
  opt = opt || {};
  /* 히터 (아래쪽 띠) · 물(수증기)이 나오는 반응에서만 */
  if (opt.heat !== false) {
  box(c, x - 14, bot + 8, w + 28, 26, 8, '#5a3a2a', '#b06040', 2);
  for (var k = 0; k < 7; k++) { var hx = x - 4 + k * (w + 8) / 6; c.strokeStyle = '#ff8a4c'; c.lineWidth = 3; c.beginPath(); c.moveTo(hx - 8, bot + 21); c.quadraticCurveTo(hx, bot + 12, hx + 8, bot + 21); c.stroke(); }
  txt(c, '히터 · 100 ℃보다 높게', x + w / 2, bot + 58, '#ffb38a', 18, 'center', 700);
  }
  /* 유리관 */
  box(c, x, top, w, bot - top, 10, 'rgba(160,200,230,.06)', 'rgba(200,225,245,.75)', 3);
  if (C.vol > .5) box(c, x + 3, py, w - 6, bot - py - 3, 6, 'rgba(127,209,255,.10)');
  /* 눈금 (왼쪽, 10 mL마다) */
  var R = C.side === 'R', ex = R ? x + w : x, sg = R ? -1 : 1;
  for (var v = 0; v <= C.cap; v += 10) { var yy = bot - v * C.px; c.strokeStyle = 'rgba(220,235,250,.8)'; c.lineWidth = 2; c.beginPath(); c.moveTo(ex, yy); c.lineTo(ex + sg * (v % 20 ? 10 : 18), yy); c.stroke(); txt(c, String(v), ex - sg * 8, yy + 7, '#dce8f4', 19, R ? 'left' : 'right', 700); }
  txt(c, 'mL', ex - sg * 8, top - 6, '#9fb3c8', 18, R ? 'left' : 'right', 700);
  /* 분자 */
  c.save(); c.beginPath(); c.rect(x + 2, top, w - 4, bot - top); c.clip();
  C.mols.forEach(function (m) { mol(c, m.f, m.x, m.y, .62, m.a); });
  c.restore();
  /* 피스톤 */
  box(c, x + 3, py - 16, w - 6, 16, 4, '#9aa6b4', '#cfd6de', 2);
  box(c, x + w / 2 - 7, top - 30, 14, py - 16 - top + 30, 3, '#7b8796');
  box(c, x + w / 2 - 40, top - 42, 80, 14, 5, '#9aa6b4');
  if (opt.read && C.vol > .5) { c.strokeStyle = '#ffd60a'; c.lineWidth = 2; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(x - 4, py); c.lineTo(x + w, py); c.stroke(); c.setLineDash([]); }
  /* 점화 플러그 */
  box(c, x + w - 34, bot - 4, 20, 14, 3, '#5b6670');
  if (C.flash > 0) { var a = clamp(C.flash / .35, 0, 1); c.fillStyle = 'rgba(255,240,170,' + (.55 * a) + ')'; c.fillRect(x + 3, py, w - 6, bot - py); for (var s = 0; s < 6; s++) { c.strokeStyle = 'rgba(255,230,120,' + a + ')'; c.lineWidth = 3; var sx = x + w - 24, sy = bot - 6; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + Math.cos(s) * 26, sy - 10 - Math.abs(Math.sin(s * 2)) * 24); c.stroke(); } }
};

/* 주사기 (가로, 끝이 오른쪽): 가운데 y, 끝 x1, mL당 k px, 최대 cap mL */
function syringe(c, f, name, y, x1, k, cap, v, hot) {
  var x0 = x1 - cap * k, head = x1 - v * k;
  box(c, x0 - 8, y - 36, x1 - x0 + 8, 72, 10, 'rgba(160,200,230,.08)', 'rgba(200,225,245,.75)', 3);
  box(c, x1, y - 9, 34, 18, 4, 'rgba(200,225,245,.75)');
  for (var m = 0; m <= cap; m += 10) { var xx = x1 - m * k; c.strokeStyle = 'rgba(220,235,250,.75)'; c.lineWidth = 2; c.beginPath(); c.moveTo(xx, y + 36); c.lineTo(xx, y + 24); c.stroke(); txt(c, String(m), xx, y + 58, '#dce8f4', 17, 'center', 700); }
  if (v > 0) box(c, head + 4, y - 31, x1 - head - 6, 62, 6, 'rgba(127,209,255,.10)');
  var n = Math.round(v / ML);
  for (var i = 0; i < n; i++) { var col = Math.floor(i / 2), row = i % 2; mol(c, f, x1 - 24 - col * (k * ML * 2) - (row ? k * ML : 0), y + (row ? 13 : -13), .5, hsh(i, 3) * 3); }
  /* 밀대 */
  box(c, head - 6, y - 32, 12, 64, 3, '#8e98a3');
  var L = cap * k + 24;
  box(c, head - L, y - 7, L - 4, 14, 4, '#b5bec8');
  box(c, head - L - 20, y - 40, 20, 80, 6, hot ? '#ffd60a' : '#d3d9e0', hot ? '#fff3b0' : '#8e98a3', 2);
  txt(c, '↔', head - L - 10, y + 62, '#ffd60a', 22, 'center', 900);
  fml(c, f, x0 - 8, y - 44, 22, '#f5f5f7', 'left'); txt(c, name, x0 + fmlW(c, f, 22) + 2, y - 44, '#c8d4e0', 20, 'left', 700);
  txt(c, v + ' mL', x1 + 46, y + 9, '#f5f5f7', 24, 'left', 800);
}
/* 관 */
function pipe(c, pts) { c.strokeStyle = 'rgba(200,225,245,.55)'; c.lineWidth = 8; c.lineJoin = 'round'; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); c.strokeStyle = 'rgba(12,24,36,.9)'; c.lineWidth = 3; c.stroke(); }
function legend(c, x, y, fs) {
  fs.forEach(function (f, i) { var yy = y + i * 64; mol(c, f, x + 34, yy, .62, 0); fml(c, f, x + 76, yy + 8, 22, '#f5f5f7', 'left'); txt(c, NAME[f], x + 84 + fmlW(c, f, 22), yy + 8, '#c8d4e0', 19, 'left', 700); });
}

/* =====================================================================
   1. 기체 반응 장치 · 수소 + 산소 → 수증기
   ===================================================================== */
function createGas() {
  var SX1 = 560, SK = 5, SCAP = 50, SY = [{ f: 'H2', n: '수소', y: 150 }, { f: 'O2', n: '산소', y: 290 }];
  var CY = new Cyl(660, 170, 662, 4.3), BTN = [40, 368, 470, 66]; CY.side = 'R';
  var TB = { x: 20, y: 450, cw: [112, 112, 130, 226], hh: 58, rh: 44 };
  var RX = { L: [['H2', 2], ['O2', 1]], P: [['H2O', 2]] };
  var S, queue = [], drag = null, reveals = 0, t = 0;
  function reset() { S = { v: [0, 0], ph: 'set', fill: 0, spawned: 0, rows: [], msg: '', msgT: 0, wait: 0 }; CY.clear(); drag = null; }
  function say(m, d) { S.msg = m; S.msgT = d || 3; }
  function cell(i) { var y = TB.y + TB.hh + i * TB.rh, x = TB.x + TB.cw[0] + TB.cw[1] + TB.cw[2]; return [x + 4, y + 3, TB.cw[3] - 8, TB.rh - 6]; }
  function calc(a, b) { var o = Math.min(b, a / 2), h = 2 * o; return { h: h, o: o, w: h, lh: a - h, lo: b - o, after: h + (a - h) + (b - o) }; }
  function step(dt) {
    t += dt; if (S.msgT > 0) S.msgT -= dt;
    if (S.ph === 'fill') {
      S.fill = Math.min(1, S.fill + dt / 1.4);
      var tot = (S.a + S.b) / ML, want = Math.round(tot * S.fill);
      while (S.spawned < want) { var k = S.spawned, f = (k % 3 === 2 && S.oL > 0) || S.hL <= 0 ? 'O2' : 'H2'; if (f === 'O2') S.oL--; else S.hL--; CY.add(f, CY.x + 40 + Math.random() * 90, CY.bot - 30); S.spawned++; }
      S.v = [Math.round(S.a * (1 - S.fill)), Math.round(S.b * (1 - S.fill))];
      CY.volT = S.spawned * ML;
      if (S.fill >= 1) { S.ph = 'ready'; S.v = [0, 0]; }
    }
    CY.step(dt);
  }
  function fire() {
    S.ph = 'boom';
    CY.react(RX, function () {
      var r = calc(S.a, S.b); S.ph = 'done';
      S.rows.push({ a: S.a, b: S.b, r: r, shown: false }); if (S.rows.length > 5) S.rows.shift();
      queue.push('수소 ' + S.a + ' mL + 산소 ' + S.b + ' mL → 반응 후 <b>' + r.after + ' mL</b>');
      say('표의 ? 를 눌러 반응한 부피의 비를 확인해요', 3.2);
    });
  }
  function draw(c) {
    bg(c);
    banner(c, S.ph === 'set' ? '주사기 밀대(↔)를 끌어 수소와 산소의 부피를 정하고 [기체 넣기]' : S.ph === 'fill' ? '실린더에 기체를 넣고 있어요' : S.ph === 'ready' ? '피스톤 높이를 보고 [점화하기]를 눌러요' : S.ph === 'boom' ? '반응하고 있어요' : '피스톤 눈금을 읽고 표의 ? 를 눌러요. [새로 하기]로 양을 바꿔요');
    pipe(c, [[SX1 + 34, SY[0].y], [620, SY[0].y], [620, CY.bot - 22], [CY.x, CY.bot - 22]]);
    pipe(c, [[SX1 + 34, SY[1].y], [620, SY[1].y]]);
    SY.forEach(function (s, i) { syringe(c, s.f, s.n, s.y, SX1, SK, SCAP, S.v[i], drag && drag.i === i); });
    CY.draw(c, { read: S.ph === 'done' });
    legend(c, 900, 200, ['H2', 'O2', 'H2O']);
    box(c, 900, 400, 208, 160, 12, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.18)', 2);
    txt(c, '분자 1개 = 5 mL', 1004, 436, '#ffd60a', 19, 'center', 800); txt(c, '(과장)', 1004, 464, '#c8d4e0', 16, 'center', 600);
    txt(c, '온도·압력 일정', 1004, 510, '#f5f5f7', 19, 'center', 800); txt(c, '피스톤이 움직여요', 1004, 538, '#c8d4e0', 16, 'center', 600);
    bigBtn(c, BTN, S.ph === 'set' ? '기체 넣기' : S.ph === 'done' ? '새로 하기' : '점화하기', S.ph === 'set' ? (S.v[0] > 0 && S.v[1] > 0) : (S.ph === 'ready' || S.ph === 'done'));
    /* 표 */
    var x = TB.x, y = TB.y, tw = TB.cw.reduce(function (a, b) { return a + b; }, 0);
    box(c, x, y, tw, TB.hh + 5 * TB.rh + 6, 12, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.22)', 2);
    var hd = ['넣은 수소', '넣은 산소', '반응 후 부피'], xx = x;
    hd.forEach(function (h, i) { txt(c, h, xx + TB.cw[i] / 2, y + 36, '#c8d4e0', 18, 'center', 800); xx += TB.cw[i]; });
    txt(c, '반응한 부피비', xx + TB.cw[3] / 2, y + 24, '#c8d4e0', 17, 'center', 800); txt(c, '수소 : 산소 : 수증기', xx + TB.cw[3] / 2, y + 48, '#c8d4e0', 16, 'center', 700);
    S.rows.forEach(function (r, i) {
      var ry = y + TB.hh + i * TB.rh, cx = x;
      c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x + 6, ry); c.lineTo(x + tw - 6, ry); c.stroke();
      [r.a + ' mL', r.b + ' mL', r.r.after + ' mL'].forEach(function (s, j) { txt(c, s, cx + TB.cw[j] / 2, ry + 30, '#f5f5f7', 22, 'center', 700); cx += TB.cw[j]; });
      var q = cell(i);
      if (r.shown) txt(c, r.r.h + ' : ' + r.r.o + ' : ' + r.r.w, q[0] + q[2] / 2, ry + 30, '#ffd60a', 23, 'center', 800);
      else { box(c, q[0], q[1], q[2], q[3], 8, 'rgba(255,214,10,.18)', 'rgba(255,214,10,.6)', 2); txt(c, '?', q[0] + q[2] / 2, ry + 31, '#ffd60a', 26, 'center', 900); }
    });
    if (!S.rows.length) txt(c, '점화하면 여기에 적혀요', x + tw / 2, y + TB.hh + 60, 'rgba(200,210,222,.6)', 20, 'center', 600);
    if (S.msgT > 0) toast(c, S.msg, 560, 420);
    note(c, '실린더·주사기 크기는 실제와 달라요');
  }
  function down(x, y) {
    if (hit(x, y, BTN)) {
      if (S.ph === 'set') {
        if (!(S.v[0] > 0 && S.v[1] > 0)) { say('수소와 산소를 모두 뽑아요', 2.4); return true; }
        S.a = S.v[0]; S.b = S.v[1]; S.hL = S.a / ML; S.oL = S.b / ML; S.spawned = 0; S.fill = 0; S.ph = 'fill'; CY.clear();
        queue.push('넣은 기체: 수소 ' + S.a + ' mL + 산소 ' + S.b + ' mL = ' + (S.a + S.b) + ' mL');
      } else if (S.ph === 'ready') fire();
      else if (S.ph === 'done') { CY.clear(); S.ph = 'set'; S.v = [0, 0]; say('새로 양을 정해요. 이번엔 다르게!', 2.4); }
      return true;
    }
    for (var i = 0; i < S.rows.length; i++) if (hit(x, y, cell(i)) && !S.rows[i].shown) {
      var r = S.rows[i]; r.shown = true; reveals++;
      var left = r.r.lh > 0 ? '남은 수소 ' + r.r.lh + ' mL' : r.r.lo > 0 ? '남은 산소 ' + r.r.lo + ' mL' : '남은 기체 없음';
      queue.push('반응한 수소 ' + r.r.h + ' : 산소 ' + r.r.o + ' : 수증기 ' + r.r.w + ' mL · ' + left);
      return true;
    }
    if (S.ph === 'set') for (i = 0; i < 2; i++) { var head = SX1 - S.v[i] * SK; if (x > head - SCAP * SK - 60 && x < head + 12 && Math.abs(y - SY[i].y) < 48) { drag = { i: i, off: x - head }; return true; } }
    return false;
  }
  function move(x) { if (!drag) return; var head = clamp(x - drag.off, SX1 - SCAP * SK, SX1); S.v[drag.i] = Math.round((SX1 - head) / SK / 10) * 10; }
  function up() { drag = null; }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
    info: function () { return { n: reveals }; }, take: function () { return queue.splice(0); } };
}

/* =====================================================================
   2. 같은 부피 상자 · 같은 온도·압력에서 같은 부피 속 분자 수는 같다
   ===================================================================== */
function createBox() {
  var BW = 150, BOT = 560, UH = 76, PER = 2;          // 1칸 = 분자 2개 (과장)
  var BX = [{ x: 40, f: 'H2' }, { x: 200, f: 'H2' }, { x: 420, f: 'O2' }, { x: 680, f: 'H2O' }, { x: 840, f: 'H2O' }];
  var BTN = [30, 682, 300, 64];
  var S, queue = [], drag = null, done = 0, seen = {};
  function reset() { S = { u: 2, ph: 'set', t: 0, msg: '', msgT: 0, fly: [] }; drag = null; }
  function say(m, d) { S.msg = m; S.msgT = d || 3; }
  function n() { return S.u * PER; }
  function top() { return BOT - S.u * UH; }
  function slot(b, i) { var m = n(), cols = 2, col = i % cols, row = Math.floor(i / cols), rows = Math.ceil(m / cols), h = BOT - top();
    return { x: b.x + BW * (col + .5) / cols + (hsh(i, b.x) - .5) * 26, y: top() + h * (row + .5) / rows + (hsh(i, b.x + 9) - .5) * 14 }; }
  function step(dt) {
    if (S.msgT > 0) S.msgT -= dt;
    if (S.ph === 'go') { S.t += dt; if (S.t > 2.2) { S.ph = 'done'; done++; seen[S.u] = 1;
      queue.push('한 상자 = ' + S.u + '칸: 수소 ' + (2 * n()) + '개 + 산소 ' + n() + '개 → 수증기 <b>' + (2 * n()) + '개</b> · 부피 2 : 1 : 2, 분자 수 2 : 1 : 2'); } }
  }
  function drawBox(c, b, i, filled, al) {
    var y0 = top(), h = BOT - y0;
    if (filled) box(c, b.x, y0, BW, h, 10, 'rgba(127,209,255,.08)', 'rgba(200,225,245,.75)', 3);
    else { c.save(); c.setLineDash([10, 8]); box(c, b.x, y0, BW, h, 10, null, 'rgba(255,255,255,.35)', 3); c.restore(); }
    for (var u = 1; u < S.u; u++) { c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1; c.beginPath(); c.moveTo(b.x + 6, BOT - u * UH); c.lineTo(b.x + BW - 6, BOT - u * UH); c.stroke(); }
    if (filled) { c.globalAlpha = al == null ? 1 : al; for (var k = 0; k < n(); k++) { var p = slot(b, k); mol(c, b.f, p.x, p.y, .6, hsh(k, i) * 3); } c.globalAlpha = 1; }
    fml(c, b.f, b.x + BW / 2, BOT + 40, 26, '#f5f5f7'); txt(c, NAME[b.f] + ' 1부피', b.x + BW / 2, BOT + 70, '#c8d4e0', 19, 'center', 700);
  }
  function draw(c) {
    bg(c);
    banner(c, S.ph === 'set' ? '맨 앞 상자 위 ↕ 손잡이로 상자 크기를 바꾸고 [반응시키기]' : S.ph === 'go' ? '수소 분자 2개와 산소 분자 1개가 만나 수증기 분자 2개가 돼요' : '분자 수를 세어 봐요. 상자 크기를 바꿔 다시 해 봐요');
    var u = S.ph === 'go' ? ease(S.t / 1.6) : S.ph === 'done' ? 1 : 0;
    BX.forEach(function (b, i) {
      if (i < 3) drawBox(c, b, i, true, 1 - u);
      else drawBox(c, b, i, u > 0, u);
    });
    txt(c, '+', 385, BOT - (BOT - top()) / 2 + 14, '#f5f5f7', 44, 'center', 700);
    if (R3()) R3().arrowR(c, 590, 660, BOT - (BOT - top()) / 2, '#f5f5f7', 6);
    /* 손잡이 */
    var hy = top();
    box(c, BX[0].x + BW / 2 - 40, hy - 22, 80, 30, 10, drag ? '#ffd60a' : '#d3d9e0', '#8e98a3', 2); txt(c, '↕', BX[0].x + BW / 2, hy + 2, '#1d1d1f', 24, 'center', 900);
    txt(c, '상자마다 같은 부피 · 같은 온도 · 같은 압력', 560, 120, '#c8d4e0', 22, 'center', 700);
    /* 분자 수 */
    BX.forEach(function (b, i) {
      var y = BOT + 100, s;
      if (i < 3) s = '분자 ' + n() + '개'; else s = S.ph === 'done' ? '분자 ' + n() + '개' : '분자 ?개';
      txt(c, s, b.x + BW / 2, y, i >= 3 && S.ph === 'done' ? '#ffd60a' : '#f5f5f7', 22, 'center', 800);
    });
    if (S.ph === 'done') { box(c, 560, 150, 540, 46, 12, 'rgba(255,214,10,.12)', 'rgba(255,214,10,.5)', 2); txt(c, '부피 2 : 1 : 2  =  분자 수 2 : 1 : 2', 830, 182, '#ffd60a', 24, 'center', 800); }
    bigBtn(c, BTN, S.ph === 'done' ? '처음 상태로' : '반응시키기', S.ph !== 'go');
    if (S.msgT > 0) toast(c, S.msg, 560, 400);
    note(c, '분자 사이 빈 공간은 실제로 훨씬 넓고, 분자 수는 훨씬 많아요 (과장)');
  }
  function down(x, y) {
    if (hit(x, y, BTN)) { if (S.ph === 'set') { S.ph = 'go'; S.t = 0; } else if (S.ph === 'done') { S.ph = 'set'; } return true; }
    var hy = top(); if (S.ph !== 'go' && Math.abs(x - (BX[0].x + BW / 2)) < 70 && y > hy - 40 && y < hy + 30) { drag = true; if (S.ph === 'done') S.ph = 'set'; return true; }
    if (S.ph !== 'go' && x > BX[0].x && x < BX[2].x + BW && y > hy - 30 && y < BOT) { say('맨 앞 상자 위 ↕ 손잡이를 끌어요', 2.2); return true; }
    return false;
  }
  function move(x, y) { if (!drag) return; var u = clamp(Math.round((BOT - y) / UH), 1, 4); if (u !== S.u) { S.u = u; } }
  function up() { if (drag) { drag = false; } }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
    info: function () { return { n: Object.keys(seen).length }; }, take: function () { return queue.splice(0); } };
}

/* =====================================================================
   3. 반응 바꾸기 · 암모니아, 염화 수소, 그리고 기체가 아닌 물질이 있는 반응
   ===================================================================== */
function createSw() {
  var RXS = [
    { lab: '질소 + 수소 → 암모니아', eq: [[1, 'N2'], '+', [3, 'H2'], '→', [2, 'NH3']], st: ['기체', '기체', '기체'], R: { L: [['N2', 1], ['H2', 3]], P: [['NH3', 2]] },
      amt: [[10, 30], [20, 60], [20, 30], [10, 60]] },
    { lab: '수소 + 염소 → 염화 수소', eq: [[1, 'H2'], '+', [1, 'Cl2'], '→', [2, 'HCl']], st: ['기체', '기체', '기체'], R: { L: [['H2', 1], ['Cl2', 1]], P: [['HCl', 2]] },
      amt: [[20, 20], [30, 10], [10, 40]] },
    { lab: '탄산 칼슘 + 염산', eq: [[1, 'CaCO3'], '+', [2, 'HCl'], '→', [1, 'CaCl2'], '+', [1, 'H2O'], '+', [1, 'CO2']], st: ['고체', '수용액', '수용액', '액체', '기체'], solid: true }
  ];
  var TABS = [[20, 88, 350, 60], [385, 88, 350, 60], [750, 88, 350, 60]];
  var CY = new Cyl(720, 160, 652, 4.1), FIRE = [40, 610, 300, 72], MORE = [356, 610, 250, 72];
  var MK = { x: 900 };
  var S, queue = [], drag = null, tries = 0;
  function reset(keep) { S = { k: keep ? S.k : 0, j: keep ? S.j : 0, ph: 'ready', mark: null, msg: '', msgT: 0, bub: [], bt: 0 }; load(); drag = null; }
  function say(m, d) { S.msg = m; S.msgT = d || 3; }
  function cur() { return RXS[S.k]; }
  function load() {
    CY.clear(); S.mark = null; S.ph = 'ready'; S.bub = []; S.bt = 0;
    var r = cur(); if (r.solid) return;
    var a = r.amt[S.j % r.amt.length]; S.a = a[0]; S.b = a[1];
    CY.vol = CY.volT = a[0] + a[1];
    for (var i = 0; i < a[0] / ML; i++) CY.add(r.R.L[0][0]); for (i = 0; i < a[1] / ML; i++) CY.add(r.R.L[1][0]);
  }
  function step(dt) {
    if (S.msgT > 0) S.msgT -= dt; CY.step(dt);
    if (cur().solid && S.ph !== 'ready') { S.bt += dt; if (S.bub.length < 40 && Math.random() < dt * 22) S.bub.push({ x: 820 + (Math.random() - .5) * 150, y: 640, v: 60 + Math.random() * 70 }); S.bub.forEach(function (b) { b.y -= b.v * dt; }); S.bub = S.bub.filter(function (b) { return b.y > 440; }); }
  }
  function markY() { return CY.bot - S.mark * CY.px; }
  function draw(c) {
    bg(c); var r = cur();
    banner(c, r.solid ? '[반응시키기]를 눌러 보고, 반응식의 계수비를 부피비로 쓸 수 있는지 생각해요' : S.ph === 'ready' ? '노란 화살표 ◀를 끌어 반응 후 부피를 예상하고 [점화하기]' : S.ph === 'boom' ? '반응하고 있어요' : '예상과 비교해요. [다른 양]이나 위의 다른 반응도 해 봐요');
    RXS.forEach(function (q, i) { var b = TABS[i], on = i === S.k; box(c, b[0], b[1], b[2], b[3], 14, on ? 'rgba(255,214,10,.18)' : 'rgba(255,255,255,.05)', on ? '#ffd60a' : 'rgba(255,255,255,.25)', on ? 4 : 2); txt(c, (on ? '✓ ' : '') + q.lab, b[0] + b[2] / 2, b[1] + 39, on ? '#ffd60a' : '#e6edf4', 22, 'center', 800); });
    /* 반응식과 상태 */
    var px = r.solid ? 26 : 38, mids = eqLine(c, r.eq, r.solid ? 330 : 320, 226, px, '#f5f5f7');
    mids.forEach(function (m, i) { var st = r.st[i]; box(c, m - 40, 244, 80, 32, 8, st === '기체' ? 'rgba(127,209,255,.16)' : 'rgba(255,179,138,.16)', st === '기체' ? 'rgba(127,209,255,.6)' : 'rgba(255,179,138,.7)', 2); txt(c, st, m, 268, '#f5f5f7', 19, 'center', 800); });
    if (r.solid) { drawSolid(c, r); }
    else {
      txt(c, '넣은 기체', 40, 340, '#c8d4e0', 22, 'left', 700);
      txt(c, NAME[r.R.L[0][0]] + ' ' + S.a + ' mL + ' + NAME[r.R.L[1][0]] + ' ' + S.b + ' mL = ' + (S.a + S.b) + ' mL', 40, 380, '#f5f5f7', 26, 'left', 800);
      legend(c, 30, 440, [r.R.L[0][0], r.R.L[1][0], r.R.P[0][0]]);
      CY.draw(c, { read: S.ph === 'done', heat: false });
      /* 예상 화살표 */
      var my = S.mark == null ? CY.bot - (S.a + S.b) * CY.px - 30 : markY();
      if (S.mark == null) my = Math.max(CY.top() + 10, my);
      c.fillStyle = drag ? '#fff3b0' : '#ffd60a'; c.beginPath(); c.moveTo(CY.x + CY.w + 8, my); c.lineTo(CY.x + CY.w + 40, my - 18); c.lineTo(CY.x + CY.w + 40, my + 18); c.closePath(); c.fill();
      box(c, CY.x + CY.w + 40, my - 18, 110, 36, 8, 'rgba(255,214,10,.18)', '#ffd60a', 2);
      txt(c, S.mark == null ? '예상 ↕' : '예상 ' + S.mark, CY.x + CY.w + 95, my + 8, '#ffd60a', 20, 'center', 800);
      if (S.ph === 'done') { var ok = Math.abs(S.mark - S.after) < .1; txt(c, ok ? '✓ 예상이 맞았어요' : '✗ 실제는 ' + S.after + ' mL', CY.x + CY.w / 2, CY.top() - 56, ok ? '#30d158' : '#ff8a80', 22, 'center', 800); }
      bigBtn(c, FIRE, '점화하기', S.ph === 'ready' && S.mark != null);
      ghostBtn(c, MORE, '다른 양', S.ph !== 'boom');
      box(c, 920, 668, 190, 80, 10, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.18)', 2); txt(c, '분자 1개 = 5 mL', 1015, 700, '#ffd60a', 18, 'center', 800); txt(c, '(과장)', 1015, 730, '#c8d4e0', 16, 'center', 600);
    }
    if (S.msgT > 0) toast(c, S.msg, 560, 420);
  }
  function drawSolid(c, r) {
    /* 비커 속 염산과 탄산 칼슘 조각, 거품(이산화 탄소) */
    var bx = 700, by = 420, bw = 240, bh = 240;
    box(c, bx, by, bw, bh, 14, 'rgba(160,200,230,.06)', 'rgba(200,225,245,.75)', 3);
    box(c, bx + 4, by + 70, bw - 8, bh - 74, 10, 'rgba(140,200,255,.22)');
    txt(c, '묽은 염산', bx + bw / 2, by + 104, '#dce8f4', 20, 'center', 700);
    for (var i = 0; i < 5; i++) { var sx = bx + 40 + i * 40, sy = by + bh - 22 - (i % 2) * 10; c.fillStyle = '#e8e2d6'; c.beginPath(); c.moveTo(sx - 16, sy + 10); c.lineTo(sx - 8, sy - 12); c.lineTo(sx + 14, sy - 8); c.lineTo(sx + 16, sy + 10); c.closePath(); c.fill(); c.strokeStyle = '#9a9080'; c.lineWidth = 1.5; c.stroke(); }
    txt(c, '탄산 칼슘 조각 (고체)', bx + bw / 2, by + bh + 34, '#e8e2d6', 19, 'center', 700);
    S.bub.forEach(function (b) { c.strokeStyle = 'rgba(230,245,255,.85)'; c.lineWidth = 2; c.beginPath(); c.arc(b.x, b.y, 7, 0, TAU); c.stroke(); });
    if (S.ph !== 'ready') txt(c, '거품 = 이산화 탄소 (기체)', bx + bw / 2 + 30, by - 16, '#bfe6ff', 20, 'center', 800);
    bigBtn(c, FIRE, S.ph === 'ready' ? '반응시키기' : '다시 보기', true);
    if (S.ph !== 'ready') {
      box(c, 30, 320, 620, 270, 14, 'rgba(255,214,10,.08)', 'rgba(255,214,10,.45)', 2);
      ['계수비는 1 : 2 : 1 : 1 : 1 이지만', '탄산 칼슘은 고체, 염산·염화 칼슘은 수용액,', '물은 액체예요. 기체는 이산화 탄소뿐이에요.', '→ 계수비를 부피비로 쓸 수 없어요.', '기체 반응 법칙은 기체 사이에서만 성립해요.'].forEach(function (s, i) { txt(c, s, 52, 364 + i * 48, i >= 3 ? '#ffd60a' : '#f5f5f7', 22, 'left', i >= 3 ? 800 : 700); });
    } else { txt(c, '반응물과 생성물이 모두 기체일까요?', 40, 380, '#f5f5f7', 26, 'left', 800); }
  }
  function down(x, y) {
    for (var i = 0; i < 3; i++) if (hit(x, y, TABS[i])) { if (S.ph === 'boom') return true; S.k = i; S.j = 0; load(); return true; }
    var r = cur();
    if (r.solid) { if (hit(x, y, FIRE)) { if (S.ph === 'ready') { S.ph = 'done'; tries++; queue.push('탄산 칼슘 + 염산: 기체는 이산화 탄소뿐 → <b>부피 규칙을 쓸 수 없어요</b>'); } else { S.ph = 'ready'; S.bub = []; } return true; } return false; }
    if (hit(x, y, FIRE)) {
      if (S.ph !== 'ready') return true;
      if (S.mark == null) { say('먼저 노란 화살표 ◀를 끌어 반응 후 부피를 예상해요', 2.6); return true; }
      S.ph = 'boom';
      CY.react(r.R, function () {
        S.ph = 'done'; S.after = CY.mols.length * ML; tries++;
        var L0 = r.R.L[0][0], L1 = r.R.L[1][0], P0 = r.R.P[0][0], left = CY.count(L0) ? NAME[L0] + ' ' + CY.count(L0) * ML + ' mL 남음' : CY.count(L1) ? NAME[L1] + ' ' + CY.count(L1) * ML + ' mL 남음' : '남은 기체 없음';
        queue.push(NAME[L0] + ' ' + S.a + ' + ' + NAME[L1] + ' ' + S.b + ' = ' + (S.a + S.b) + ' mL → 반응 후 <b>' + S.after + ' mL</b> (' + NAME[P0] + ' ' + CY.count(P0) * ML + ' mL, ' + left + ') · 예상 ' + S.mark + (Math.abs(S.mark - S.after) < .1 ? ' ✓' : ' ✗'));
      });
      return true;
    }
    if (hit(x, y, MORE)) { if (S.ph !== 'boom') { S.j++; load(); } return true; }
    var my = S.mark == null ? Math.max(CY.top() + 10, CY.bot - (S.a + S.b) * CY.px - 30) : markY();
    if (S.ph === 'ready' && x > CY.x + CY.w && x < CY.x + CY.w + 160 && Math.abs(y - my) < 34) { drag = true; move(x, y); return true; }
    return false;
  }
  function move(x, y) { if (!drag) return; S.mark = clamp(Math.round((CY.bot - y) / CY.px / 5) * 5, 0, 100); }
  function up() { drag = false; }
  S = { k: 0, j: 0 }; reset(true);
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(false); },
    info: function () { return { n: tries }; }, take: function () { return queue.splice(0); } };
}

window.RX9 = { createGas: createGas, createBox: createBox, createSw: createSw, Cyl: Cyl, syringe: syringe, eqLine: eqLine };
})();
