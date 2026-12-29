/* 화학 반응 8차시 · 교사 화면과 학생 태블릿이 함께 쓰는 실험 4가지 (원본: g3/reaction/src/react8-core.js)
   그림 도구(원자·분자)는 react3-core.js 의 window.RX3 를 함께 쓴다 (react3-core.js 를 먼저 불러야 함)
   RX8.createScale()    원자 저울(생각 실험): 왼쪽 접시의 원자와 오른쪽 접시에 하나씩 올린 원자를 견준다.
                        산소 1 ↔ 수소 16 · 구리 1 ↔ 산소 4 · 마그네슘 2 ↔ 산소 3 에서 수평. 기울기는 질량 차이에 따라 연속으로 변한다.
   RX8.createWater()    가상 실험(지도서): 수소 분자·산소 분자를 반응 상자에 원하는 만큼 넣고 [반응시키기].
                        2H₂ + O₂ → 2H₂O 로 물이 생기고, 모자란 쪽이 다 쓰이면 남는 쪽 분자는 그대로 남는다.
                        결과(물 분자 수 · 원자 수 · 개수비 · 질량비 막대)는 [반응시키기] 뒤에만 보인다.
   RX8.createCrystal()  산화 구리(Ⅱ) · 산화 마그네슘 알갱이: 구리(마그네슘) 입자와 산소 입자를 끌어 규칙 배열 자리에 채운다.
                        한 판(2×2, 4×4, 6×6)을 다 채우면 개수비 1 : 1, 질량비 4 : 1 (3 : 2) 를 기록한다.
                        [전하 보기]를 켜면 Cu²⁺ · Mg²⁺ · O²⁻ 로 보인다. 한 쌍씩 떼어 그리지 않는다 (분자가 아님).
   RX8.createSalt()     소금물 비교: 소금을 한 숟가락씩 넣으면 소금 : 물 비가 달라지지만, 물 분자 속 수소 : 산소는 1 : 8 그대로.
   공통: step(dt) draw(c) down(x,y) move(x,y) up() reset() info() take()   ·  캔버스 좌표 1120×760
   과학 약속: 같은 원소의 원자는 늘 같은 크기·색·글자. 원자 질량은 상대적인 비(수소 1 : 산소 16, 구리 : 산소 = 4 : 1,
              마그네슘 : 산소 = 3 : 2)만 쓰고 원자량 값은 쓰지 않는다. 원자 1개는 실제 저울로 잴 수 없다(생각 실험).
   이 차시에서 다루지 않는 것: 원자량 이름·값 외우기, 그래프 그리기·산화 구리(Ⅰ)(7차시), 기체 반응 부피비(9차시) */
(function () {
var W = 1120, H = 760, TAU = 6.2832;
var F = 'Pretendard Variable, system-ui, sans-serif';
function R() { return window.RX3; }
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 28) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function box(c, x, y, w, h, r, fill, stroke, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } }
function disc(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function lerp(a, b, u) { return a + (b - a) * u; }
function ease(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
function hit(x, y, r) { return x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]; }
function hsh(i, k) { var h = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return h - Math.floor(h); }
function bg(c) { var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#101d2b'); g.addColorStop(1, '#0a131d'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function fitTxt(c, s, x, y, col, px, maxW, al, wt) { c.font = (wt || 700) + ' ' + px + 'px ' + F; while (px > 14 && c.measureText(s).width > maxW) { px--; c.font = (wt || 700) + ' ' + px + 'px ' + F; } txt(c, s, x, y, col, px, al, wt); }
function banner(c, s) { box(c, 20, 16, 1080, 58, 14, 'rgba(255,214,10,.12)', 'rgba(255,214,10,.4)', 2); fitTxt(c, s, 560, 55, '#ffd60a', 26, 1040); }
function bigBtn(c, r, lab, on) { box(c, r[0], r[1], r[2], r[3], 18, on ? '#ffd60a' : 'rgba(255,214,10,.25)'); fitTxt(c, lab, r[0] + r[2] / 2, r[1] + r[3] / 2 + 10, on ? '#1d1d1f' : 'rgba(255,255,255,.55)', 28, r[2] - 20, 'center', 800); }
function chip(c, r, lab, on) { box(c, r[0], r[1], r[2], r[3], 14, on ? '#0A84FF' : 'rgba(255,255,255,.08)', on ? '#64aaff' : 'rgba(255,255,255,.3)', 2); fitTxt(c, lab, r[0] + r[2] / 2, r[1] + r[3] / 2 + 9, '#fff', 24, r[2] - 16, 'center', 800); }
function note(c, s) { fitTxt(c, s, W - 20, H - 12, 'rgba(200,210,222,.75)', 18, 1080, 'right', 600); }
function msgBox(c, S) { if (S.msgT > 0 && S.msg) { c.globalAlpha = Math.min(1, S.msgT * 2); banner(c, S.msg); c.globalAlpha = 1; return true; } return false; }

/* RX3 에 구리·마그네슘 원자 그림을 더한다 (같은 원소는 늘 같은 크기·색·글자) */
function ensure() {
  var r = R(); if (!r) return;
  if (!r.EL.Cu) r.EL.Cu = { r: 23, c0: '#f6c39c', c1: '#a4552a', t: '#ffffff', name: '구리' };
  if (!r.EL.Mg) r.EL.Mg = { r: 23, c0: '#eef1f4', c1: '#8e98a3', t: '#1d2a38', name: '마그네슘' };
  if (!r.GEO.N2H4) { r.GEO.N2H4 = [['N', -15, 0], ['N', 15, 0], ['H', -33, -18], ['H', -33, 18], ['H', 33, -18], ['H', 33, 18]]; r.NAME.N2H4 = '하이드라진'; }
}
/* 질량의 크기 비교에만 쓰는 상대값 (화면에는 비로만 쓴다) */
var AM = { H: 1, O: 16, Mg: 24, Cu: 64 };
var KO = { H: '수소', O: '산소', Cu: '구리', Mg: '마그네슘' };
/* 전하를 붙여 그리는 입자 (결정 속 Cu²⁺ · Mg²⁺ · O²⁻) */
function particle(c, x, y, el, s, ch) {
  if (!ch) { R().atom(c, x, y, el, s); return; }
  var e = R().EL[el], r = e.r * s, g = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, e.c0); g.addColorStop(1, e.c1);
  disc(c, x, y, r, g); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 1; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
  var lab = el + (el === 'O' ? '²⁻' : '²⁺');
  c.fillStyle = e.t; c.font = '800 ' + Math.round(r * (lab.length > 3 ? .62 : .72)) + 'px ' + F; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(lab, x, y + 1); c.textBaseline = 'alphabetic';
}
/* 질량 막대 두 개 (같은 눈금). 값은 상대값, 이름표에는 비만 쓴다 */
function bars(c, x, y, w, items, unit) {
  var mx = 0; items.forEach(function (it) { mx = Math.max(mx, it[1]); }); var k = (w - 170) / (mx || 1);
  items.forEach(function (it, i) { var yy = y + i * 46; txt(c, it[0], x, yy + 26, '#d6dde6', 24, 'left', 700);
    box(c, x + 150, yy + 4, Math.max(6, it[1] * k), 30, 8, it[2]); if (unit) txt(c, it[3] || '', x + 158 + Math.max(6, it[1] * k), yy + 28, '#d6dde6', 20, 'left', 700); });
}
function gcd(a, b) { return b ? gcd(b, a % b) : a; }
function rat(a, b) { var g = gcd(a, b) || 1; return (a / g) + ' : ' + (b / g); }

/* =====================================================================
   1. 원자 저울 (생각 실험) · 윗접시 양팔 저울
   ===================================================================== */
function createScale() {
  ensure();
  var MODES = [
    { left: ['O'], el: 'H', max: 22, s: 1.15, chip: '산소 ↔ 수소', ask: '수소 원자를 오른쪽 접시에 하나씩 올려 산소 원자 1개와 맞춰 봐요' },
    { left: ['Cu'], el: 'O', max: 7, s: 1.1, chip: '구리 ↔ 산소', ask: '산소 원자를 오른쪽 접시에 하나씩 올려 구리 원자 1개와 맞춰 봐요' },
    { left: ['Mg', 'Mg'], el: 'O', max: 7, s: 1.1, chip: '마그네슘 ↔ 산소', ask: '산소 원자를 하나씩 올려 마그네슘 원자 2개와 맞춰 봐요' }
  ];
  var CH = [[40, 90, 330, 58], [395, 90, 330, 58], [750, 90, 330, 58]];
  var PX = 560, PY = 430, L = 300, AMAX = .16, TRAY = [300, 600, 520, 104], PANW = 300;
  var S, queue = [], drag = null, t = 0, done = {};
  function reset(keepMode) { var m = S ? S.m : 0; S = { m: keepMode ? m : 0, n: 0, a: 0, va: 0, msg: '', msgT: 0, still: 0, logged: false }; drag = null; }
  function say(m, d) { S.msg = m; S.msgT = d || 3; }
  function M() { return MODES[S.m]; }
  function mL() { var s = 0; M().left.forEach(function (e) { s += AM[e]; }); return s; }
  function mR() { return S.n * AM[M().el] + (drag && drag.from === 'pan' ? AM[M().el] : 0); }
  function onPanN() { return S.n; }
  function ends() { var a = S.a; return { lx: PX - L * Math.cos(a), ly: PY - L * Math.sin(a), rx: PX + L * Math.cos(a), ry: PY + L * Math.sin(a) }; }
  /* 접시 위 원자 쌓기 자리 (가운데 맞춤, 아래 줄부터) */
  function pile(n, x, y, el, s) {
    var d = R().EL[el].r * 2 * s * .96, per = Math.max(1, Math.floor((PANW - 30) / d)), out = [];
    for (var i = 0; i < n; i++) { var row = Math.floor(i / per), k = i % per, inRow = Math.min(per, n - row * per);
      out.push({ x: x + (k - (inRow - 1) / 2) * d + (row % 2 ? d * .25 : 0), y: y - R().EL[el].r * s - row * d * .86 }); }
    return out;
  }
  function panTop(side) { var e = ends(); return side < 0 ? { x: e.lx, y: e.ly - 54 } : { x: e.rx, y: e.ry - 54 }; }
  function trayPts(n) { var out = [], el = M().el, s = M().s, d = R().EL[el].r * 2 * s + 6, per = Math.floor((TRAY[2] - 30) / d);
    for (var i = 0; i < n; i++) { var row = Math.floor(i / per), k = i % per; out.push({ x: TRAY[0] + 20 + d / 2 + k * d, y: TRAY[1] + 24 + d / 2 - 4 + row * (d - 4) }); } return out; }
  function step(dt) {
    t += dt; if (S.msgT > 0) S.msgT -= dt;
    var diff = (S.n * AM[M().el] - mL()) / mL(), tgt = AMAX * Math.tanh(diff * 4);   // 오른쪽이 무거우면 + (오른쪽이 내려감)
    S.va += ((tgt - S.a) * 40 - S.va * 7) * dt; S.a += S.va * dt;
    var bal = S.n * AM[M().el] === mL();
    if (bal && !drag && Math.abs(S.a) < .004 && Math.abs(S.va) < .01) S.still += dt; else S.still = 0;
    if (S.still > .5 && !S.logged) {
      S.logged = true; var m = S.m;
      if (!done[m]) done[m] = 1;
      if (m === 0) queue.push('산소 원자 1개 = 수소 원자 <b>' + S.n + '개</b> → 산소 원자 1개의 질량은 수소 원자 1개의 <b>' + S.n + '배</b>');
      else if (m === 1) queue.push('구리 원자 1개 = 산소 원자 <b>' + S.n + '개</b> → 구리 원자 1개의 질량은 산소 원자 1개의 <b>' + S.n + '배</b>');
      else queue.push('마그네슘 원자 2개 = 산소 원자 <b>' + S.n + '개</b> → 마그네슘 원자 1개 : 산소 원자 1개의 질량비 <b>' + S.n + ' : 2</b>');
      say('수평이 되었어요! 기록을 봐요', 2.6);
    }
    if (!bal) S.logged = false;
  }
  function draw(c) {
    bg(c);
    if (!msgBox(c, S)) banner(c, M().ask);
    CH.forEach(function (r, i) { chip(c, r, MODES[i].chip, i === S.m); });
    // 받침대
    c.fillStyle = '#5a6470'; c.beginPath(); c.moveTo(PX - 34, PY + 142); c.lineTo(PX + 34, PY + 142); c.lineTo(PX + 10, PY); c.lineTo(PX - 10, PY); c.closePath(); c.fill();
    box(c, PX - 180, PY + 138, 360, 16, 8, '#5a6470');
    // 팔
    c.save(); c.translate(PX, PY); c.rotate(S.a); box(c, -L - 24, -8, 2 * L + 48, 16, 8, '#cfd6de'); c.restore();
    var e = ends(), el = M().el, s = M().s;
    [[-1, e.lx, e.ly], [1, e.rx, e.ry]].forEach(function (p) {
      c.fillStyle = '#9aa3ad'; c.fillRect(p[1] - 6, p[2] - 50, 12, 50);
      box(c, p[1] - PANW / 2, p[2] - 62, PANW, 14, 7, '#e3e8ee', '#9aa3ad', 2);
    });
    disc(c, PX, PY, 9, '#ffd60a');
    // 왼쪽 접시 원자
    var lt = panTop(-1), lp = pile(M().left.length, lt.x, lt.y, M().left[0], s);
    M().left.forEach(function (le, i) { R().atom(c, lp[i].x, lp[i].y, le, s); });
    // 오른쪽 접시 원자
    var rt = panTop(1), rp = pile(S.n, rt.x, rt.y, el, s);
    rp.forEach(function (q) { R().atom(c, q.x, q.y, el, s); });
    txt(c, KO[M().left[0]] + ' 원자 ' + M().left.length + '개', e.lx, e.ly + 44, '#d6dde6', 26);
    txt(c, KO[el] + ' 원자 ' + S.n + '개', e.rx, e.ry + 44, '#d6dde6', 26);
    // 상태 (조작에 따라 바뀌는 관찰)
    var st = Math.abs(S.a) < .006 && S.n * AM[el] === mL() ? '수평' : S.a > 0 ? '오른쪽이 무거워요' : '왼쪽이 무거워요';
    if (S.n > 0 || drag) tag2(c, st, PX, 210, st === '수평' ? '#30d158' : '#f5f5f7');
    // 원자 통
    box(c, TRAY[0], TRAY[1], TRAY[2], TRAY[3], 18, 'rgba(255,255,255,.06)', 'rgba(255,255,255,.3)', 2);
    var left = M().max - S.n - (drag ? 1 : 0), tp = trayPts(Math.max(0, left));
    tp.forEach(function (q) { R().atom(c, q.x, q.y, el, s * .9); });
    txt(c, KO[el] + ' 원자 통', TRAY[0] - 14, TRAY[1] + 60, '#a1a1a8', 22, 'right');
    if (drag) R().atom(c, drag.x, drag.y, el, s);
    note(c, '생각 실험 · 원자 1개는 너무 가벼워 실제 저울로 잴 수 없어요 · 원자는 아주 크게 그렸어요');
  }
  function tag2(c, s, x, y, col) { c.font = '800 26px ' + F; var w = c.measureText(s).width + 36; box(c, x - w / 2, y - 34, w, 48, 14, 'rgba(12,24,36,.9)', 'rgba(255,255,255,.3)', 2); txt(c, s, x, y, col, 26, 'center', 800); }
  function down(x, y) {
    for (var i = 0; i < CH.length; i++) if (hit(x, y, CH[i])) { if (i !== S.m) { S.m = i; S.n = 0; S.a = 0; S.va = 0; S.logged = false; S.still = 0; } return true; }
    if (hit(x, y, TRAY)) { if (M().max - S.n <= 0) { say('원자 통이 비었어요. 접시에서 원자를 내려 보세요', 2.6); return true; } drag = { from: 'tray', x: x, y: y }; return true; }
    var rt = panTop(1);
    if (S.n > 0 && Math.abs(x - rt.x) < PANW / 2 && y < rt.y + 20 && y > rt.y - 190) { S.n--; drag = { from: 'pan', x: x, y: y }; return true; }
    var lt = panTop(-1);
    if (Math.abs(x - lt.x) < PANW / 2 && y < lt.y + 20 && y > lt.y - 120) { say('왼쪽 접시 원자는 그대로 두고 오른쪽 접시를 바꿔요', 2.6); return true; }
    return false;
  }
  function move(x, y) { if (!drag) return; drag.x = clamp(x, 20, W - 20); drag.y = clamp(y, 90, H - 20); }
  function up() {
    if (!drag) return; var rt = panTop(1), d = drag; drag = null;
    if (Math.abs(d.x - rt.x) < PANW / 2 + 30 && d.y < rt.y + 40 && d.y > rt.y - 260) { S.n++; return; }
    if (d.from === 'tray' && d.y < TRAY[1] - 20) say('오른쪽 접시 위에 놓아요', 2);
  }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(false); },
    info: function () { return { n: Object.keys(done).length }; }, take: function () { return queue.splice(0); } };
}

/* =====================================================================
   2. 가상 실험 · 수소 + 산소 → 물 (지도서 가상 실험)
   ===================================================================== */
function createWater() {
  ensure();
  var SC = 1.25, BOX = [250, 96, 620, 360], LT = [26, 96, 200, 360], RT = [894, 96, 200, 360], BTN = [395, 470, 330, 66], PAN = [26, 548, 1068, 184];
  var MAXH = 8, MAXO = 6;
  var S, queue = [], drag = null, t = 0, runs = {};
  function reset() { S = { ph: 'load', mols: [], at: [], u: 0, res: null, msg: '', msgT: 0 }; drag = null; }
  function say(m, d) { S.msg = m; S.msgT = d || 3; }
  function cnt(f) { return S.mols.filter(function (m) { return m.f === f; }).length; }
  function inner() { return [BOX[0] + 50, BOX[1] + 46, BOX[2] - 100, BOX[3] - 92]; }
  function addMol(f, x, y) { var r = inner(); S.mols.push({ f: f, x: clamp(x, r[0], r[0] + r[2]), y: clamp(y, r[1], r[1] + r[3]), a: hsh(S.mols.length, 4) * 6, va: (hsh(S.mols.length, 5) - .5) * .9, vx: (hsh(S.mols.length, 6) - .5) * 70, vy: (hsh(S.mols.length, 7) - .5) * 60 }); }
  function grid(n, k) { var r = inner(), cols = Math.min(k, Math.max(1, n)), rows = Math.ceil(n / cols), out = [];
    for (var i = 0; i < n; i++) { var row = Math.floor(i / cols), col = i % cols; out.push({ x: r[0] + (col + .5) * r[2] / cols, y: r[1] + (row + .5) * r[3] / Math.max(rows, 1) }); } return out; }
  function react() {
    var h = cnt('H2'), o = cnt('O2');
    if (!h || !o) { say('수소 분자와 산소 분자를 모두 넣어요', 2.8); return; }
    var w = Math.min(h, 2 * o), leftO = 2 * o - w;
    if (leftO % 2) { say('이대로면 산소 원자 1개가 짝 없이 남아요. 수소 분자를 하나 더 넣거나 빼 봐요', 4.2); return; }
    var leftH2 = h - w, leftO2 = leftO / 2;
    // 남는 분자는 그대로 (결합이 끊어지지 않음), 반응하는 분자만 원자로 나뉘어 물 분자로
    var hs = S.mols.filter(function (m) { return m.f === 'H2'; }), os = S.mols.filter(function (m) { return m.f === 'O2'; });
    var rest = hs.slice(hs.length - leftH2).concat(os.slice(os.length - leftO2)), go = hs.slice(0, w).concat(os.slice(0, o - leftO2));
    var tg = grid(w + rest.length, 5), wp = tg.slice(0, w), rp = tg.slice(w);
    var src = []; go.forEach(function (m) { R().molPts(m.f, m.x, m.y, SC, m.a).forEach(function (p) { src.push(p); }); });
    var dst = []; wp.forEach(function (q) { R().molPts('H2O', q.x, q.y, SC, 0).forEach(function (p) { dst.push(p); }); });
    var used = dst.map(function () { return false; });
    S.at = src.map(function (p) { for (var i = 0; i < dst.length; i++) if (!used[i] && dst[i].el === p.el) { used[i] = true; return { el: p.el, x0: p.x, y0: p.y, x1: dst[i].x, y1: dst[i].y }; } return { el: p.el, x0: p.x, y0: p.y, x1: p.x, y1: p.y }; });
    S.rest = rest.map(function (m, i) { return { f: m.f, x0: m.x, y0: m.y, a0: m.a, x1: rp[i].x, y1: rp[i].y }; });
    S.mols = []; S.ph = 'anim'; S.u = 0; S.res = { h: h, o: o, w: w, lh: leftH2, lo: leftO2, wp: wp };
  }
  function finish() {
    var r = S.res; S.ph = 'done'; S.at = [];
    S.mols = []; r.wp.forEach(function (q) { S.mols.push({ f: 'H2O', x: q.x, y: q.y, a: 0, va: 0, vx: 0, vy: 0 }); });
    S.rest.forEach(function (m) { S.mols.push({ f: m.f, x: m.x1, y: m.y1, a: m.a0, va: 0, vx: 0, vy: 0 }); }); S.rest = [];
    runs[r.w] = 1;
    var left = r.lh ? '수소 분자 ' + r.lh + '개 남음' : r.lo ? '산소 분자 ' + r.lo + '개 남음' : '남은 것 없음';
    queue.push('수소 ' + r.h + ' + 산소 ' + r.o + ' → 물 분자 <b>' + r.w + '개</b> · H ' + 2 * r.w + '개, O ' + r.w + '개 (개수비 <b>2 : 1</b>) · 질량비 ' + 2 * r.w + ' : ' + 16 * r.w + ' = <b>1 : 8</b> · ' + left);
  }
  function step(dt) {
    t += dt; if (S.msgT > 0) S.msgT -= dt;
    var r = inner();
    if (S.ph === 'load') {
      S.mols.forEach(function (m) { if (drag && drag.m === m) return; m.x += m.vx * dt; m.y += m.vy * dt; m.a += m.va * dt;
        if (m.x < r[0] || m.x > r[0] + r[2]) { m.vx *= -1; m.x = clamp(m.x, r[0], r[0] + r[2]); }
        if (m.y < r[1] || m.y > r[1] + r[3]) { m.vy *= -1; m.y = clamp(m.y, r[1], r[1] + r[3]); } });
      var ib = S.mols.filter(function (m) { return !(drag && drag.m === m); });
      for (var i = 0; i < ib.length; i++) for (var j = i + 1; j < ib.length; j++) { var a = ib[i], b = ib[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1; if (d < 78) { var k = (78 - d) / 2 / d; a.x -= dx * k; a.y -= dy * k; b.x += dx * k; b.y += dy * k; } }
    } else if (S.ph === 'anim') { S.u += dt / 1.8; if (S.u >= 1) finish(); }
  }
  function tray(c, rc, f, n, max, name) {
    box(c, rc[0], rc[1], rc[2], rc[3], 18, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.28)', 2);
    txt(c, name + ' 분자', rc[0] + rc[2] / 2, rc[1] + 38, '#d6dde6', 26);
    for (var i = 0; i < 5; i++) R().drawMol(c, f, rc[0] + rc[2] / 2 + (i % 2 ? 22 : -22), rc[1] + 96 + i * 50, SC, 0);
    txt(c, '끌어서 넣기', rc[0] + rc[2] / 2, rc[1] + rc[3] - 18, '#a1a1a8', 20);
  }
  function draw(c) {
    bg(c);
    if (!msgBox(c, S)) banner(c, S.ph === 'done' ? '결과를 보고, [비우고 다시]를 눌러 넣는 수를 바꿔 봐요' : '수소 분자와 산소 분자를 원하는 만큼 상자에 넣고 [반응시키기]를 눌러요');
    tray(c, LT, 'H2', cnt('H2'), MAXH, '수소'); tray(c, RT, 'O2', cnt('O2'), MAXO, '산소');
    box(c, BOX[0], BOX[1], BOX[2], BOX[3], 22, 'rgba(120,170,220,.08)', '#cfd6de', 4);
    txt(c, '반응 상자', BOX[0] + 80, BOX[1] + 34, '#a1a1a8', 22);
    S.mols.forEach(function (m) { if (drag && drag.m === m) return; R().drawMol(c, m.f, m.x, m.y, SC, m.a); });
    if (S.ph === 'anim') {
      var u = ease(S.u);
      S.rest.forEach(function (m) { R().drawMol(c, m.f, lerp(m.x0, m.x1, u), lerp(m.y0, m.y1, u), SC, m.a0); });
      var o = S.at.map(function (q) { return { el: q.el, x: lerp(q.x0, q.x1, u), y: lerp(q.y0, q.y1, u) - Math.sin(u * Math.PI) * 26 }; });
      o.sort(function (a, b) { return (a.el === 'H') - (b.el === 'H'); }); o.forEach(function (q) { R().atom(c, q.x, q.y, q.el, SC); });
    }
    if (drag) R().drawMol(c, drag.m.f, drag.m.x, drag.m.y, SC, drag.m.a);
    bigBtn(c, BTN, S.ph === 'done' ? '비우고 다시' : '반응시키기', S.ph !== 'anim');
    // 결과 칸
    box(c, PAN[0], PAN[1], PAN[2], PAN[3], 18, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.2)', 2);
    if (S.ph !== 'done') {
      txt(c, '넣은 것: 수소 분자 ' + cnt('H2') + '개 · 산소 분자 ' + cnt('O2') + '개', PAN[0] + 30, PAN[1] + 56, '#f5f5f7', 28, 'left');
      txt(c, S.ph === 'anim' ? '원자가 다시 짝지어요…' : '[반응시키기]를 누르면 결과가 보여요', PAN[0] + 30, PAN[1] + 116, '#a1a1a8', 26, 'left', 600);
    } else {
      var r = S.res, left = r.lh ? '남은 것: 수소 분자 ' + r.lh + '개' : r.lo ? '남은 것: 산소 분자 ' + r.lo + '개' : '남은 것: 없음';
      fitTxt(c, '생긴 물 분자 ' + r.w + '개 · ' + left, PAN[0] + 30, PAN[1] + 46, '#f5f5f7', 26, 470, 'left');
      fitTxt(c, '물 속 원자  H ' + 2 * r.w + '개 · O ' + r.w + '개', PAN[0] + 30, PAN[1] + 96, '#f5f5f7', 26, 470, 'left');
      txt(c, '개수비 H : O = 2 : 1', PAN[0] + 30, PAN[1] + 146, '#ffd60a', 28, 'left', 800);
      bars(c, PAN[0] + 520, PAN[1] + 20, 520, [['수소 질량', 2 * r.w, '#e6edf5'], ['산소 질량', 16 * r.w, '#ff8a80']]);
      fitTxt(c, '질량비 H : O = ' + 2 * r.w + ' : ' + 16 * r.w + ' = 1 : 8', PAN[0] + 520, PAN[1] + 156, '#ffd60a', 28, 530, 'left', 800);
    }
    note(c, '분자는 아주 크게, 수는 줄여서 그렸어요 · 질량은 수소 원자 1개를 1로 본 값');
  }
  function pick(rc) { return hit(arguments[1], arguments[2], rc); }
  function down(x, y) {
    if (hit(x, y, BTN)) { if (S.ph === 'load') react(); else if (S.ph === 'done') { S.mols = []; S.ph = 'load'; S.res = null; } return true; }
    if (S.ph !== 'load') { if (hit(x, y, LT) || hit(x, y, RT)) say('[비우고 다시]를 누른 뒤 넣어요', 2.4); return hit(x, y, BOX); }
    if (hit(x, y, LT)) { if (cnt('H2') >= MAXH) { say('수소 분자는 ' + MAXH + '개까지 넣을 수 있어요', 2.4); return true; } drag = { m: { f: 'H2', x: x, y: y, a: 0 }, nw: true }; return true; }
    if (hit(x, y, RT)) { if (cnt('O2') >= MAXO) { say('산소 분자는 ' + MAXO + '개까지 넣을 수 있어요', 2.4); return true; } drag = { m: { f: 'O2', x: x, y: y, a: 0 }, nw: true }; return true; }
    for (var i = S.mols.length - 1; i >= 0; i--) { var m = S.mols[i]; if (Math.hypot(x - m.x, y - m.y) < 44) { drag = { m: m, nw: false }; return true; } }
    return false;
  }
  function move(x, y) { if (!drag) return; drag.m.x = clamp(x, 30, W - 30); drag.m.y = clamp(y, 90, H - 30); }
  function up() {
    if (!drag) return; var d = drag; drag = null; var inB = hit(d.m.x, d.m.y, BOX);
    if (d.nw) { if (inB) addMol(d.m.f, d.m.x, d.m.y); else say('반응 상자 안에 놓아요', 2); return; }
    if (!inB) { var k = S.mols.indexOf(d.m); if (k >= 0) S.mols.splice(k, 1); }
    else { var r = inner(); d.m.x = clamp(d.m.x, r[0], r[0] + r[2]); d.m.y = clamp(d.m.y, r[1], r[1] + r[3]); }
  }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: reset,
    info: function () { return { n: Object.keys(runs).length }; }, take: function () { return queue.splice(0); } };
}

/* =====================================================================
   3. 산화 구리(Ⅱ) · 산화 마그네슘 알갱이 채우기 (규칙 배열)
   ===================================================================== */
function createCrystal() {
  ensure();
  var CH = [[40, 90, 300, 58], [360, 90, 300, 58]], CHG = [820, 90, 260, 58];
  var CX = 560, CY = 364, D = 58, SIZES = [2, 4, 6];
  var SUP = { M: [30, 170, 200, 420], O: [890, 170, 200, 420] }, FILL = [300, 578, 250, 60], MORE = [570, 578, 250, 60], PAN = [26, 642, 1068, 86];
  var S, queue = [], drag = null, t = 0, done = {};
  function reset(keep) { var me = S ? S.me : 'Cu', ch = S ? S.ch : false; S = { me: keep ? me : 'Cu', ch: keep ? ch : false, k: 0, occ: {}, logged: {}, msg: '', msgT: 0, pop: 0 }; drag = null; }
  function say(m, d) { S.msg = m; S.msgT = d || 3; }
  function name() { return S.me === 'Cu' ? '산화 구리(Ⅱ)' : '산화 마그네슘'; }
  function slots(k) { var out = [], h = k / 2; for (var i = -h; i < h; i++) for (var j = -h; j < h; j++) out.push({ i: i, j: j, x: CX + (i + .5) * D, y: CY + (j + .5) * D, el: ((i + j) % 2 + 2) % 2 ? 'O' : 'M' }); return out; }
  function key(s) { return s.i + ',' + s.j; }
  function cur() { return slots(SIZES[S.k]); }
  function counts() { var m = 0, o = 0; cur().forEach(function (s) { if (S.occ[key(s)]) { if (s.el === 'M') m++; else o++; } }); return { m: m, o: o }; }
  function full() { return cur().every(function (s) { return S.occ[key(s)]; }); }
  function elOf(k) { return k === 'M' ? S.me : 'O'; }
  function checkFull() {
    if (!full()) return; var k = SIZES[S.k], c = counts(), id = S.me + k;
    if (!S.logged[id]) { S.logged[id] = 1; done[id] = 1; S.pop = 1;
      var mr = S.me === 'Cu' ? 4 * c.m + ' : ' + c.o + ' = 4 : 1' : 3 * c.m + ' : ' + 2 * c.o + ' = 3 : 2';
      queue.push(name() + ' ' + k + '×' + k + '칸 · ' + KO[S.me] + ' ' + c.m + '개, 산소 ' + c.o + '개 (개수비 <b>1 : 1</b>) · 질량비 ' + KO[S.me] + ' : 산소 = ' + mr.replace(/(\d+ : \d+)$/, '<b>$1</b>'));
      say(S.k < SIZES.length - 1 ? '다 채웠어요! [더 크게]로 알갱이를 키워 봐요' : '가장 큰 알갱이까지 채웠어요. 기록을 비교해 봐요', 3.4); }
  }
  function step(dt) { t += dt; if (S.msgT > 0) S.msgT -= dt; if (S.pop > 0) S.pop = Math.max(0, S.pop - dt * 1.5); }
  function draw(c) {
    bg(c);
    if (!msgBox(c, S)) banner(c, KO[S.me] + ' 입자와 산소 입자를 끌어 점선 자리에 채워요');
    chip(c, CH[0], '산화 구리(Ⅱ)', S.me === 'Cu'); chip(c, CH[1], '산화 마그네슘', S.me === 'Mg'); chip(c, CHG, S.ch ? '전하 숨기기' : '전하 보기', S.ch);
    // 공급 통
    [['M', S.me], ['O', 'O']].forEach(function (p) { var r = SUP[p[0]]; box(c, r[0], r[1], r[2], r[3], 18, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.28)', 2);
      txt(c, KO[p[1]] + ' 입자', r[0] + r[2] / 2, r[1] + 40, '#d6dde6', 26);
      for (var i = 0; i < 9; i++) particle(c, r[0] + 50 + (i % 3) * 50 + (Math.floor(i / 3) % 2 ? 0 : 0), r[1] + 110 + Math.floor(i / 3) * 52, p[1], 1, S.ch);
      txt(c, '끌어서 넣기', r[0] + r[2] / 2, r[1] + r[3] - 22, '#a1a1a8', 20); });
    // 결정 틀 · 앞 판 자리(채운 것)와 이번 판 빈자리
    var k = SIZES[S.k], h = k / 2;
    box(c, CX - h * D - 10, CY - h * D - 10, k * D + 20, k * D + 20, 14, 'rgba(255,255,255,.04)', 'rgba(255,255,255,.22)', 2);
    cur().forEach(function (s) { var on = S.occ[key(s)];
      if (on) particle(c, s.x, s.y, elOf(s.el), 1.06, S.ch);
      else { c.save(); c.setLineDash([6, 6]); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2; c.beginPath(); c.arc(s.x, s.y, 22, 0, TAU); c.stroke(); c.restore();
        txt(c, s.el === 'M' ? S.me : 'O', s.x, s.y + 8, 'rgba(255,255,255,.4)', 20, 'center', 700); } });
    if (S.pop > 0) { c.globalAlpha = S.pop; c.strokeStyle = '#ffd60a'; c.lineWidth = 6; c.beginPath(); c.roundRect(CX - h * D - 14, CY - h * D - 14, k * D + 28, k * D + 28, 16); c.stroke(); c.globalAlpha = 1; }
    bigBtn(c, FILL, '가득 채우기', !full());
    bigBtn(c, MORE, '더 크게', full() && S.k < SIZES.length - 1);
    // 결과 칸
    box(c, PAN[0], PAN[1], PAN[2], PAN[3], 16, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.2)', 2);
    var cn = counts();
    if (!full()) txt(c, '채운 입자: ' + KO[S.me] + ' ' + cn.m + '개 · 산소 ' + cn.o + '개 · 다 채우면 결과가 보여요', PAN[0] + 24, PAN[1] + 58, '#d6dde6', 26, 'left', 600);
    else {
      txt(c, KO[S.me] + ' ' + cn.m + ' : 산소 ' + cn.o + ' → 개수비 1 : 1', PAN[0] + 24, PAN[1] + 34, '#f5f5f7', 26, 'left');
      fitTxt(c, S.me === 'Cu' ? '구리 : 산소 원자 1개의 질량 4 : 1 → 질량비 4 : 1' : '마그네슘 : 산소 원자 1개의 질량 3 : 2 → 질량비 3 : 2', PAN[0] + 24, PAN[1] + 72, '#ffd60a', 26, 640, 'left', 800);
      var mm = S.me === 'Cu' ? 4 : 3, oo = S.me === 'Cu' ? 1 : 2;
      bars(c, PAN[0] + 700, PAN[1] + 4, 350, [[KO[S.me], mm, S.me === 'Cu' ? '#d98a5a' : '#c3cbd3'], ['산소', oo, '#ff8a80']]);
    }
    if (S.ch) fitTxt(c, '전하의 합: (+2) × ' + cn.m + ' + (−2) × ' + cn.o + ' = ' + (2 * cn.m - 2 * cn.o), 560, 171, '#9fd0ff', 24, 520, 'center', 700);
    if (drag) particle(c, drag.x, drag.y, drag.el, 1.06, S.ch);
    note(c, '모형 · 입자는 아주 크게, 평면에 펼쳐 그렸어요 · 크기는 실제 비율과 달라요');
  }
  function place(el, x, y) {
    var best = null, bd = 46; cur().forEach(function (s) { if (S.occ[key(s)]) return; var d = Math.hypot(s.x - x, s.y - y); if (d < bd) { bd = d; best = s; } });
    if (!best) { say('점선 자리 위에 놓아요', 2); return; }
    if (elOf(best.el) !== el) { say('그 자리는 ' + KO[elOf(best.el)] + ' 자리예요. ' + KO[S.me] + '과 산소가 번갈아 놓여요', 3); return; }
    S.occ[key(best)] = 1; checkFull();
  }
  function down(x, y) {
    if (hit(x, y, CH[0]) || hit(x, y, CH[1])) { var me = hit(x, y, CH[0]) ? 'Cu' : 'Mg'; if (me !== S.me) { S.me = me; S.k = 0; S.occ = {}; S.logged = {}; } return true; }
    if (hit(x, y, CHG)) { S.ch = !S.ch; return true; }
    if (hit(x, y, FILL)) { if (!full()) { cur().forEach(function (s) { S.occ[key(s)] = 1; }); checkFull(); } return true; }
    if (hit(x, y, MORE)) { if (!full()) say('먼저 지금 칸을 다 채워요', 2.4); else if (S.k < SIZES.length - 1) S.k++; return true; }
    if (hit(x, y, SUP.M)) { drag = { el: S.me, x: x, y: y }; return true; }
    if (hit(x, y, SUP.O)) { drag = { el: 'O', x: x, y: y }; return true; }
    return false;
  }
  function move(x, y) { if (!drag) return; drag.x = clamp(x, 20, W - 20); drag.y = clamp(y, 90, H - 20); }
  function up() { if (!drag) return; var d = drag; drag = null; place(d.el, d.x, d.y); }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(false); },
    info: function () { return { n: Object.keys(done).length }; }, take: function () { return queue.splice(0); } };
}

/* =====================================================================
   4. 소금물 비교 · 혼합물은 섞는 양에 따라 비가 달라진다
   ===================================================================== */
function createSalt() {
  ensure();
  var BK = [90, 250, 330, 400], JAR = [470, 536, 170, 170], LX = 820, LY = 330, LR = 200, MAX = 5, PER = 5, WATER = 100;
  var WM = 12, wm = [];
  for (var i = 0; i < WM; i++) wm.push({ x: ((i % 4) - 1.5) * 90 + (hsh(i, 1) - .5) * 20, y: (Math.floor(i / 4) - 1) * 90 + (hsh(i, 2) - .5) * 20, a: hsh(i, 3) * 6, vx: (hsh(i, 4) - .5) * 40, vy: (hsh(i, 5) - .5) * 40, va: (hsh(i, 6) - .5) });
  var S, queue = [], drag = null, t = 0;
  function reset() { S = { n: 0, salt: [], fall: 0, msg: '', msgT: 0 }; drag = null; }
  function say(m, d) { S.msg = m; S.msgT = d || 3; }
  function spoonHome() { return { x: JAR[0] + JAR[2] / 2 + 30, y: JAR[1] + 20 }; }
  function step(dt) {
    t += dt; if (S.msgT > 0) S.msgT -= dt; if (S.fall > 0) S.fall = Math.max(0, S.fall - dt * .9);
    var all = wm.concat(S.salt);
    for (var i = 0; i < all.length; i++) for (var j = i + 1; j < all.length; j++) { var A = all[i], B = all[j], dx = B.x - A.x, dy = B.y - A.y, dd = Math.hypot(dx, dy) || 1; if (dd < 58) { var push = (58 - dd) / 2 / dd; A.x -= dx * push; A.y -= dy * push; B.x += dx * push; B.y += dy * push; } }
    all.forEach(function (p) { p.x += p.vx * dt; p.y += p.vy * dt; p.a += (p.va || 0) * dt; var d = Math.hypot(p.x, p.y); if (d > LR - 34) { var k = (LR - 34) / d; p.x *= k; p.y *= k; p.vx *= -1; p.vy *= -1; } });
  }
  function saltP(c, x, y, s) { box(c, x - 15 * s, y - 15 * s, 30 * s, 30 * s, 5 * s, '#f4f6f8', '#9aa3ad', 2); c.fillStyle = '#3a4048'; c.font = '800 ' + Math.round(12 * s) + 'px ' + F; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('소금', x, y + 1); c.textBaseline = 'alphabetic'; }
  function draw(c) {
    bg(c);
    if (!msgBox(c, S)) banner(c, S.n < MAX ? '숟가락을 끌어 비커에 소금을 한 숟가락씩 넣어요' : '소금을 다 넣었어요. 기록을 비교해 봐요');
    // 비커
    var wy = BK[1] + 90;
    c.fillStyle = 'rgba(120,180,240,' + (.22 + S.n * .01) + ')'; c.fillRect(BK[0] + 6, wy, BK[2] - 12, BK[1] + BK[3] - wy - 6);
    c.strokeStyle = '#d6e2ee'; c.lineWidth = 5; c.beginPath(); c.moveTo(BK[0], BK[1]); c.lineTo(BK[0], BK[1] + BK[3]); c.lineTo(BK[0] + BK[2], BK[1] + BK[3]); c.lineTo(BK[0] + BK[2], BK[1]); c.stroke();
    txt(c, '물 ' + WATER + ' g', BK[0] + BK[2] / 2, BK[1] + BK[3] + 40, '#d6dde6', 26);
    if (S.fall > 0) for (var g = 0; g < 14; g++) { var u = 1 - S.fall, yy = BK[1] - 10 + u * 160 + g * 7; if (yy < wy) disc(c, BK[0] + BK[2] / 2 - 30 + (g * 13) % 60, yy, 4, '#f4f6f8'); }
    // 소금 통과 숟가락
    box(c, JAR[0], JAR[1] + 40, JAR[2], JAR[3] - 40, 18, 'rgba(240,244,248,.18)', '#cfd6de', 3);
    for (var q = 0; q < 18; q++) disc(c, JAR[0] + 20 + ((Math.abs(Math.sin(q*12.9898+4.1)*43758.5453)%1)*(JAR[2] - 40)), JAR[1] + 72 + ((Math.abs(Math.sin(q*78.233+1.3)*24634.6345)%1)*50), 5, '#f4f6f8');
    txt(c, '소금 (한 숟가락 ' + PER + ' g)', JAR[0] + JAR[2] / 2, JAR[1] + JAR[3] - 12, '#d6dde6', 19);
    var sp = drag ? drag : spoonHome();
    c.strokeStyle = '#b9c2cc'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(sp.x + 24, sp.y - 10); c.lineTo(sp.x + 66, sp.y - 84); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = '#cfd6de'; c.beginPath(); c.ellipse(sp.x, sp.y, 34, 18, -.3, 0, TAU); c.fill(); if (S.n < MAX) { disc(c, sp.x - 6, sp.y - 6, 9, '#f4f6f8'); disc(c, sp.x + 8, sp.y - 4, 8, '#f4f6f8'); }
    // 돋보기
    c.save(); c.beginPath(); c.arc(LX, LY, LR, 0, TAU); c.clip(); c.fillStyle = 'rgba(70,130,190,.35)'; c.fillRect(LX - LR, LY - LR, 2 * LR, 2 * LR);
    wm.forEach(function (p) { R().drawMol(c, 'H2O', LX + p.x, LY + p.y, 1.05, p.a); });
    S.salt.forEach(function (p) { saltP(c, LX + p.x, LY + p.y, 1.05); });
    c.restore();
    c.strokeStyle = '#cfd6de'; c.lineWidth = 10; c.beginPath(); c.arc(LX, LY, LR, 0, TAU); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; c.setLineDash([8, 8]); c.beginPath(); c.moveTo(BK[0] + BK[2] - 20, wy + 80); c.lineTo(LX - LR + 6, LY + 40); c.stroke(); c.setLineDash([]);
    // 결과 칸
    box(c, 650, 540, 444, 186, 16, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.2)', 2);
    fitTxt(c, '물 분자 속 수소 : 산소', 670, 584, '#d6dde6', 20, 280, 'left', 700); txt(c, '1 : 8', 1076, 584, '#f5f5f7', 26, 'right', 800);
    fitTxt(c, '소금물 속 소금 : 물', 670, 630, '#d6dde6', 20, 280, 'left', 700);
    if (S.n) {
      txt(c, S.n * PER + ' : ' + WATER, 1076, 630, '#ffd60a', 26, 'right', 800);
      box(c, 670, 648, 400 * S.n * PER / WATER, 28, 7, '#f4f6f8'); box(c, 670, 684, 400, 28, 7, 'rgba(120,180,240,.7)');
      txt(c, '소금', 678 + 400 * S.n * PER / WATER, 670, '#d6dde6', 18, 'left'); txt(c, '물', 1062, 706, '#0c1824', 18, 'right', 800);
    } else fitTxt(c, '소금을 넣으면 보여요', 670, 684, '#a1a1a8', 20, 400, 'left', 600);
    note(c, '물 분자와 소금 입자는 아주 크게, 수는 줄여서 그렸어요 · 소금 입자는 간단히 나타냈어요');
  }
  function down(x, y) { var h = spoonHome(); if (Math.hypot(x - h.x, y - h.y) < 60 || hit(x, y, JAR)) { if (S.n >= MAX) { say('이번 실험에서는 ' + MAX + '숟가락까지 넣어요', 2.4); return true; } drag = { x: h.x, y: h.y, dx: h.x - x, dy: h.y - y }; return true; } return false; }
  function move(x, y) { if (!drag) return; drag.x = clamp(x + drag.dx, 40, W - 140); drag.y = clamp(y + drag.dy, 100, H - 30); }
  function up() {
    if (!drag) return; var d = drag; drag = null;
    if (d.x > BK[0] - 20 && d.x < BK[0] + BK[2] + 20 && d.y > BK[1] - 140 && d.y < BK[1] + BK[3]) {
      S.n++; S.fall = 1; for (var i = 0; i < 2; i++) { var k = S.salt.length; S.salt.push({ x: (hsh(k, 8) - .5) * 260, y: (hsh(k, 9) - .5) * 260, vx: (hsh(k, 10) - .5) * 50, vy: (hsh(k, 11) - .5) * 50 }); }
      queue.push('소금 <b>' + S.n + '숟가락</b> · 소금 : 물 = ' + S.n * PER + ' : ' + WATER + ' = <b>' + rat(S.n * PER, WATER) + '</b> · 물 분자 속 수소 : 산소 = <b>1 : 8</b> 그대로');
      return;
    }
    say('숟가락을 비커 위로 가져가요', 2);
  }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: reset,
    info: function () { return { n: S.n >= 2 ? 1 : 0 }; }, take: function () { return queue.splice(0); } };
}

window.RX8 = { createScale: createScale, createWater: createWater, createCrystal: createCrystal, createSalt: createSalt, ensure: ensure, particle: particle };
})();
