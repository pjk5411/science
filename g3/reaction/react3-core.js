/* 화학 반응 3차시 · 교사 화면과 학생 태블릿이 함께 쓰는 실험 3가지 (원본: g3/reaction/src/react3-core.js)
   RX3.createBox()   반응 상자: 수소 분자·산소 분자를 끌어 넣고 [반응시키기] → 결합이 끊어지고 원자가 다시 짝지어 물 분자
                     원소별 원자 수 막대(반응 전·후)는 반응한 뒤에만 보인다
   RX3.createEq()    반응식 만들기: 단어 카드 → 화학식 카드 → 계수 올리고 내리기 (첨자는 자물쇠로 잠금)
                     계수에 따라 분자 모형 수와 원소별 원자 저울이 바로 변하고, 맞춘 반응식은 아래에 쌓인다
   RX3.createMore()  다르게 해 보기: 수소+염소, 일산화 탄소+산소, 과산화 수소 분해 중 골라 계수 맞추기
   RX3.createAmm()   4차시 암모니아 반응식 만들기: 질소·수소·암모니아 카드로 같은 3단계 (react4-core.js 도 이 파일의 그림 도구를 씀)
   공통: step(dt) draw(c) down(x,y) move(x,y) up() reset() info() take()   ·  캔버스 좌표 1120×760
   과학 약속: 원자의 종류·수·크기는 바뀌지 않는다. 같은 분자의 원자는 붙여 그리고 반응 중에만 떨어진다.
              첨자는 바꾸지 않는다(바꾸면 다른 물질). 계수는 가장 간단한 정수, 1은 쓰지 않는다. 화살표 대신 = 를 쓰지 않는다.
   이 차시에서 다루지 않는 것: 계수비 = 입자 수비(4차시), 질량 보존, 상태 기호, 반응 조건 */
(function () {
var W = 1120, H = 760, TAU = 6.2832;
var F = 'Pretendard Variable, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 28) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function box(c, x, y, w, h, r, fill, stroke, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } }
function disc(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function lerp(a, b, u) { return a + (b - a) * u; }
function ease(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
function hit(x, y, r) { return x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]; }
function gcd(a, b) { return b ? gcd(b, a % b) : a; }
function bg(c) { var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#101d2b'); g.addColorStop(1, '#0a131d'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function banner(c, s) { box(c, 20, 16, 1080, 58, 14, 'rgba(255,214,10,.12)', 'rgba(255,214,10,.4)', 2); txt(c, s, 560, 55, '#ffd60a', 26); }
function dashed(c, x, y, w, h, r, col) { c.save(); c.setLineDash([10, 9]); box(c, x, y, w, h, r, null, col || 'rgba(255,255,255,.28)', 3); c.restore(); }

/* ---------- 원자와 분자 ----------
   색만으로 구분하지 않도록 원자마다 원소 기호를 함께 쓴다. 크기는 원소마다 고정 (반응해도 그대로) */
var EL = {
  H: { r: 15, c0: '#ffffff', c1: '#b9c7d6', t: '#1d2a38', name: '수소' },
  O: { r: 21, c0: '#ff8a80', c1: '#d93025', t: '#ffffff', name: '산소' },
  C: { r: 19, c0: '#9aa0a8', c1: '#4a4f57', t: '#ffffff', name: '탄소' },
  N: { r: 19, c0: '#9cc2ff', c1: '#2f5fd0', t: '#ffffff', name: '질소' },
  Cl: { r: 24, c0: '#d4f5a8', c1: '#4f9a2a', t: '#14300a', name: '염소' }
};
function atom(c, x, y, el, s) {
  var e = EL[el], r = e.r * (s || 1);
  var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, e.c0); g.addColorStop(1, e.c1);
  disc(c, x, y, r, g); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 1; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
  c.fillStyle = e.t; c.font = '800 ' + Math.round(r * (el.length > 1 ? .8 : 1.05)) + 'px ' + F; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(el, x, y + 1); c.textBaseline = 'alphabetic';
}
/* 분자 속 원자 자리 (배율 1). 결합한 원자는 서로 겹치게 붙여 그린다. 그리는 순서 = 적힌 순서 */
var GEO = {
  H2: [['H', -11, 0], ['H', 11, 0]],
  O2: [['O', -16, 0], ['O', 16, 0]],
  N2: [['N', -14, 0], ['N', 14, 0]],
  Cl2: [['Cl', -18, 0], ['Cl', 18, 0]],
  H2O: [['O', 0, -5], ['H', -22, 13], ['H', 22, 13]],
  H2O2: [['O', -15, 2], ['O', 15, -2], ['H', -33, -13], ['H', 33, 13]],
  HCl: [['Cl', 10, 0], ['H', -20, 0]],
  CO: [['C', -14, 0], ['O', 15, 0]],
  CO2: [['O', -30, 0], ['O', 30, 0], ['C', 0, 0]],
  NO: [['N', -14, 0], ['O', 15, 0]],
  NO2: [['N', 0, -7], ['O', -26, 10], ['O', 26, 10]],
  O3: [['O', 0, -11], ['O', -28, 9], ['O', 28, 9]],
  NH3: [['N', 0, 2], ['H', -24, 14], ['H', 24, 14], ['H', 0, -24]]
};
var NAME = { H2: '수소', O2: '산소', N2: '질소', Cl2: '염소', H2O: '물', H2O2: '과산화 수소', HCl: '염화 수소', CO: '일산화 탄소', CO2: '이산화 탄소', NO: '일산화 질소', NO2: '이산화 질소', O3: '오존', NH3: '암모니아' };
function molPts(f, x, y, s, a) {
  var ca = Math.cos(a || 0), sa = Math.sin(a || 0);
  return GEO[f].map(function (p) { return { el: p[0], x: x + (p[1] * ca - p[2] * sa) * s, y: y + (p[1] * sa + p[2] * ca) * s }; });
}
function drawMol(c, f, x, y, s, a) { molPts(f, x, y, s, a).forEach(function (p) { atom(c, p.x, p.y, p.el, s); }); }
/* 화학식 읽기: 'H2O' → [['H',2],['O',1]] */
function toks(f) { var out = [], re = /([A-Z][a-z]?)(\d*)/g, m; while ((m = re.exec(f))) out.push([m[1], m[2] ? +m[2] : 1, m[2]]); return out; }
function count(f, k) { var o = {}; toks(f).forEach(function (t) { o[t[0]] = (o[t[0]] || 0) + t[1] * (k || 1); }); return o; }
/* 화학식 쓰기: 첨자는 작게 아래로. 30px 이하는 교사 화면에서 함께 1.32배가 되고, 그보다 크면 둘 다 그대로 (첨자는 pt 로 지정) */
function subFont(px, wt) { var sp = px * .62; return (wt || 800) + ' ' + (px > 30 ? (sp * .75).toFixed(1) + 'pt' : sp.toFixed(1) + 'px') + ' ' + F; }
function fmlW(c, f, px, wt) {
  var w = 0; toks(f).forEach(function (t) { c.font = (wt || 800) + ' ' + px + 'px ' + F; w += c.measureText(t[0]).width; if (t[2]) { c.font = subFont(px, wt); w += c.measureText(t[2]).width + 1; } }); return w;
}
function fml(c, f, x, y, px, col, al, wt) {
  var w = fmlW(c, f, px, wt); x = al === 'left' ? x : al === 'right' ? x - w : x - w / 2;
  c.fillStyle = col || '#f5f5f7'; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  toks(f).forEach(function (t) {
    c.font = (wt || 800) + ' ' + px + 'px ' + F; c.fillText(t[0], x, y); x += c.measureText(t[0]).width;
    if (t[2]) { c.font = subFont(px, wt); var sw = c.measureText(t[2]).width; c.fillText(t[2], x + .5, y + px * .2); x += sw + 1; }
  });
  return w;
}
/* 반응식 (계수 1은 쓰지 않는다) */
function eqParts(L, R, k) {
  var p = [], i;
  for (i = 0; i < L.length; i++) { if (i) p.push(['+']); p.push(['f', L[i], k[i]]); }
  p.push(['>']);
  for (i = 0; i < R.length; i++) { if (i) p.push(['+']); p.push(['f', R[i], k[L.length + i]]); }
  return p;
}
function eqW(c, L, R, k, px) {
  var w = 0; eqParts(L, R, k).forEach(function (q) {
    if (q[0] === 'f') { if (q[2] > 1) { c.font = '800 ' + px + 'px ' + F; w += c.measureText(String(q[2])).width + 2; } w += fmlW(c, q[1], px); }
    else w += q[0] === '>' ? px * 2.4 : px * 1.5;
  }); return w;
}
function drawEq(c, L, R, k, x, y, px, col) {
  eqParts(L, R, k).forEach(function (q) {
    if (q[0] === 'f') { if (q[2] > 1) { txt(c, String(q[2]), x, y, col, px, 'left', 800); c.font = '800 ' + px + 'px ' + F; x += c.measureText(String(q[2])).width + 2; } x += fml(c, q[1], x, y, px, col, 'left'); }
    else if (q[0] === '+') { txt(c, '+', x + px * .75, y, col, px, 'center', 700); x += px * 1.5; }
    else { arrowR(c, x + px * .45, x + px * 1.95, y - px * .32, col, Math.max(3, px * .11)); x += px * 2.4; }
  });
}
function arrowR(c, x1, x2, y, col, w) { c.strokeStyle = col; c.fillStyle = col; c.lineWidth = w; c.lineCap = 'round'; var h = w * 3.2; c.beginPath(); c.moveTo(x1, y); c.lineTo(x2 - h, y); c.stroke(); c.beginPath(); c.moveTo(x2, y); c.lineTo(x2 - h, y - h * .6); c.lineTo(x2 - h, y + h * .6); c.fill(); }
function fmlHTML(f) { return f.replace(/(\d+)/g, '<sub>$1</sub>'); }
function eqHTML(L, R, k) {
  var a = L.map(function (f, i) { return (k[i] > 1 ? k[i] : '') + fmlHTML(f); }).join(' + ');
  var b = R.map(function (f, i) { return (k[L.length + i] > 1 ? k[L.length + i] : '') + fmlHTML(f); }).join(' + ');
  return a + ' → ' + b;
}
function lockIcon(c, x, y, s, col) {
  c.save(); c.translate(x, y); c.scale(s, s);
  c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.arc(0, -6, 6, Math.PI, 0); c.lineTo(6, 0); c.moveTo(-6, 0); c.lineTo(-6, -6); c.stroke();
  box(c, -9, -1, 18, 14, 3, col); disc(c, 0, 5, 2.2, 'rgba(0,0,0,.55)');
  c.restore();
}

/* =====================================================================
   1. 반응 상자
   ===================================================================== */
function createBox() {
  var BX = 40, BY = 96, BW = 650, BH = 470, SC = 1.35, CAP = 8, TOT = 12;
  var SRC = { H2: [40, 598, 190, 140], O2: [250, 598, 190, 140] }, BTN = [740, 604, 350, 78];
  var S, queue = [], runs = 0, drag = null, t = 0;
  function reset() { S = { mols: [], ph: 0, pt: 0, at: null, done: false, before: null, after: null, msg: '', msgT: 0 }; drag = null; }
  function say(m) { S.msg = m; S.msgT = 3.2; }
  function n(f) { return S.mols.filter(function (m) { return m.f === f; }).length; }
  function add(f, x, y) { var a = Math.random() * TAU, v = 35 + Math.random() * 30; S.mols.push({ f: f, x: clamp(x, BX + 50, BX + BW - 50), y: clamp(y, BY + 50, BY + BH - 50), vx: Math.cos(a) * v, vy: Math.sin(a) * v, a: Math.random() * TAU, va: (Math.random() - .5) * 1.4 }); }
  function atoms() { var o = { H: 0, O: 0 }; S.mols.forEach(function (m) { var k = count(m.f); for (var e in k) o[e] += k[e]; }); return o; }
  function inBox(x, y) { return x > BX && x < BX + BW && y > BY && y < BY + BH; }
  function go() {
    if (S.done) { reset(); say('새로 분자를 넣어 다시 해 봐요'); return; }
    if (S.ph) return;
    var nh = n('H2'), no = n('O2');
    if (!nh || !no) { say('수소 분자와 산소 분자를 모두 상자에 넣어요'); return; }
    var k = Math.min(Math.floor(nh / 2), no);
    if (!k) { say('이 분자들로는 물 분자가 생기지 않았어요. 분자를 더 넣어 봐요'); return; }
    S.before = atoms();
    var hs = [], os = [], rest = [];
    S.mols.forEach(function (m) { if (m.f === 'H2' && hs.length < 2 * k) hs.push(m); else if (m.f === 'O2' && os.length < k) os.push(m); else rest.push(m); });
    /* 물 분자 j: O2 의 원자 하나 + 서로 다른 H2 에서 온 H 원자 두 개 (결합이 끊어지고 다시 짝지음) */
    var slot = [], cols = 4, A = [];
    for (var j = 0; j < 2 * k; j++) slot.push({ x: BX + 92 + (j % cols) * 155, y: BY + 92 + Math.floor(j / cols) * 150 + (j % 2) * 26 });
    function pts(m) { return molPts(m.f, m.x, m.y, SC, m.a).map(function (p) { var dx = p.x - m.x, dy = p.y - m.y, L = Math.hypot(dx, dy) || 1; return { el: p.el, sx: p.x, sy: p.y, mx: clamp(p.x + dx / L * 40, BX + 30, BX + BW - 30), my: clamp(p.y + dy / L * 40, BY + 30, BY + BH - 30) }; }); }
    var hp = hs.map(pts), op = os.map(pts);
    for (j = 0; j < 2 * k; j++) {
      var w = molPts('H2O', slot[j].x, slot[j].y, SC, 0);
      var o = op[j >> 1][j & 1], h1 = hp[j][0], h2 = hp[(j + 1) % (2 * k)][1];
      [o, h1, h2].forEach(function (p, i) { p.ex = w[i].x; p.ey = w[i].y; p.w = j; A.push(p); });
    }
    S.at = A; S.slot = slot; S.mols = rest; S.ph = 1; S.pt = 0;
  }
  function finish() {
    S.slot.forEach(function (p) { var a = Math.random() * TAU, v = 30 + Math.random() * 25; S.mols.push({ f: 'H2O', x: p.x, y: p.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, a: 0, va: (Math.random() - .5) * 1.2 }); });
    S.at = null; S.ph = 0; S.done = true; S.after = atoms(); runs++;
    queue.push('반응 ' + runs + ' · 수소 원자(H) 반응 전 ' + S.before.H + '개, 반응 후 ' + S.after.H + '개 · 산소 원자(O) 반응 전 ' + S.before.O + '개, 반응 후 ' + S.after.O + '개');
  }
  function step(dt) {
    t += dt; if (S.msgT > 0) S.msgT -= dt;
    S.mols.forEach(function (m) {
      if (m === (drag && drag.m)) return;
      var sp = S.ph === 1 && S.pt < 1 ? 2.2 : 1;
      m.x += m.vx * dt * sp; m.y += m.vy * dt * sp; m.a += m.va * dt;
      if (m.x < BX + 46) { m.x = BX + 46; m.vx = Math.abs(m.vx); } if (m.x > BX + BW - 46) { m.x = BX + BW - 46; m.vx = -Math.abs(m.vx); }
      if (m.y < BY + 46) { m.y = BY + 46; m.vy = Math.abs(m.vy); } if (m.y > BY + BH - 46) { m.y = BY + BH - 46; m.vy = -Math.abs(m.vy); }
    });
    if (S.ph) { S.pt += dt; if (S.pt > 5.2) finish(); }
  }
  function phaseMsg() {
    var p = S.pt; return p < 1 ? '분자들이 빠르게 움직이며 부딪쳐요' : p < 2.6 ? '분자 속 원자 사이의 결합이 끊어져요' : p < 4.3 ? '원자들이 새로 짝지어요' : '새로운 분자가 생겼어요';
  }
  function draw(c) {
    bg(c);
    banner(c, S.msgT > 0 ? S.msg : S.ph ? phaseMsg() : S.done ? '반응이 끝났어요. 오른쪽에서 반응 전과 후의 원자 수를 비교해요' : !S.mols.length ? '아래 수소 분자와 산소 분자를 끌어 상자에 넣어요' : '분자를 더 넣거나 [반응시키기]를 눌러요');
    /* 상자 */
    box(c, BX, BY, BW, BH, 26, 'rgba(160,200,240,.07)', 'rgba(210,235,255,.75)', 4);
    txt(c, '반응 상자', BX + 22, BY + 36, '#9fb3c8', 24, 'left', 700);
    S.mols.forEach(function (m) { if (!drag || drag.m !== m) drawMol(c, m.f, m.x, m.y, SC, m.a); });
    if (S.at) {
      var p = S.pt;
      S.at.forEach(function (q, i) {
        var x, y;
        if (p < 1) { var j = Math.sin(t * 40 + i * 1.7) * 3 * p; x = q.sx + j; y = q.sy + Math.cos(t * 37 + i) * 3 * p; }
        else if (p < 2.6) { var u = ease((p - 1) / 1.1); x = lerp(q.sx, q.mx, u); y = lerp(q.sy, q.my, u); }
        else { var u2 = ease((p - 2.6) / 1.5); x = lerp(q.mx, q.ex, u2); y = lerp(q.my, q.ey, u2); }
        q.x = x; q.y = y;
      });
      /* 물 분자 안에서는 O 를 먼저, H 를 위에 */
      S.at.filter(function (q) { return q.el === 'O'; }).forEach(function (q) { atom(c, q.x, q.y, 'O', SC); });
      S.at.filter(function (q) { return q.el === 'H'; }).forEach(function (q) { atom(c, q.x, q.y, 'H', SC); });
    }
    txt(c, '원자는 크게, 반응은 느리게 그린 모형', BX + BW - 18, BY + BH - 16, '#7f93a8', 19, 'right', 600);
    /* 원자 수 막대: 반응한 뒤에만 */
    var PX = 720, PY = 96, PW = 380;
    box(c, PX, PY, PW, BH, 22, 'rgba(255,255,255,.045)', 'rgba(255,255,255,.14)', 2);
    txt(c, '원자 수 세기', PX + PW / 2, PY + 42, '#f5f5f7', 28, 'center', 800);
    if (!S.done) {
      dashed(c, PX + 26, PY + 70, PW - 52, BH - 96, 16);
      txt(c, S.ph ? '반응하는 중…' : '반응시킨 뒤에', PX + PW / 2, PY + 250, '#9fb3c8', 26, 'center', 700);
      if (!S.ph) txt(c, '볼 수 있어요', PX + PW / 2, PY + 292, '#9fb3c8', 26, 'center', 700);
    } else {
      [['H', '수소 원자'], ['O', '산소 원자']].forEach(function (e, i) {
        var y0 = PY + 78 + i * 196, k = (PW - 200) / 16;
        box(c, PX + 18, y0, PW - 36, 180, 14, 'rgba(255,255,255,.05)');
        atom(c, PX + 46, y0 + 34, e[0], 1); txt(c, e[1] + ' (' + e[0] + ')', PX + 72, y0 + 44, '#f5f5f7', 26, 'left', 800);
        [['반응 전', S.before[e[0]], '#64aaff'], ['반응 후', S.after[e[0]], '#ffd60a']].forEach(function (b, j) {
          var by = y0 + 80 + j * 52;
          txt(c, b[0], PX + 34, by + 26, '#cfe0f1', 22, 'left', 700);
          box(c, PX + 120, by, Math.max(6, b[1] * k), 34, 8, b[2]);
          { c.save(); for (var q = 0; q < b[1]; q++) { c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(PX + 120 + q * k + k - 1.5, by + 6, 1.5, 22); } c.restore(); }
          txt(c, b[1] + '개', PX + 128 + Math.max(6, b[1] * k), by + 27, '#f5f5f7', 24, 'left', 800);
        });
      });
    }
    /* 아래: 분자 꺼내는 곳 + 버튼 */
    box(c, 20, 586, 700, 164, 18, 'rgba(255,255,255,.045)', 'rgba(255,255,255,.12)', 2);
    ['H2', 'O2'].forEach(function (f) {
      var r = SRC[f], off = S.done || S.ph;
      c.save(); if (off) c.globalAlpha = .35;
      box(c, r[0], r[1], r[2], r[3], 16, 'rgba(255,255,255,.06)', 'rgba(255,255,255,.2)', 2);
      drawMol(c, f, r[0] + r[2] / 2, r[1] + 44, SC, 0);
      txt(c, NAME[f] + ' 분자', r[0] + r[2] / 2, r[1] + 96, '#f5f5f7', 24, 'center', 700);
      fml(c, f, r[0] + r[2] / 2, r[1] + 128, 26, '#cfe0f1');
      c.restore();
      if (n(f)) { box(c, r[0] + r[2] - 58, r[1] + 6, 52, 30, 10, 'rgba(41,151,255,.85)'); txt(c, n(f) + '개', r[0] + r[2] - 32, r[1] + 28, '#fff', 18, 'center', 800); }
    });
    txt(c, '끌어서 상자에 넣기', 585, 652, '#9fb3c8', 20, 'center', 700);
    txt(c, '상자 밖으로 끌면 빼기', 585, 690, '#9fb3c8', 20, 'center', 700);
    var lab = S.done ? '다시 하기' : S.ph ? '반응하는 중…' : '반응시키기';
    box(c, BTN[0], BTN[1], BTN[2], BTN[3], 18, S.ph ? 'rgba(255,214,10,.25)' : '#ffd60a');
    txt(c, lab, BTN[0] + BTN[2] / 2, BTN[1] + 51, '#1d1d1f', 30, 'center', 800);
    txt(c, '반응 ' + runs + '번 해 봤어요', BTN[0] + BTN[2] / 2, 730, '#9fb3c8', 20, 'center', 600);
    if (drag) { c.save(); c.globalAlpha = .9; drawMol(c, drag.f, drag.x, drag.y, SC, drag.a || 0); c.restore(); if (inBox(drag.x, drag.y)) box(c, BX, BY, BW, BH, 26, null, 'rgba(255,214,10,.8)', 4); }
  }
  function down(x, y) {
    if (hit(x, y, BTN)) { go(); return true; }
    if (S.ph) return false;
    for (var f in SRC) if (hit(x, y, SRC[f])) {
      if (S.done) { say('다시 하려면 [다시 하기]를 눌러요'); return true; }
      drag = { f: f, x: x, y: y, a: 0 }; return true;
    }
    if (inBox(x, y) && !S.done) {
      var best = null, bd = 50; S.mols.forEach(function (m) { var d = Math.hypot(m.x - x, m.y - y); if (d < bd) { bd = d; best = m; } });
      if (best) { S.mols.splice(S.mols.indexOf(best), 1); drag = { f: best.f, x: x, y: y, a: best.a, old: true }; return true; }
    }
    return false;
  }
  function move(x, y) { if (drag) { drag.x = x; drag.y = y; } }
  function up() {
    if (!drag) return; var d = drag; drag = null;
    if (inBox(d.x, d.y)) {
      if (!d.old && (n(d.f) >= CAP || S.mols.length >= TOT)) { say('상자가 꽉 찼어요'); return; }
      add(d.f, d.x, d.y); if (d.old) S.mols[S.mols.length - 1].a = d.a;
    } else if (d.old) say(NAME[d.f] + ' 분자 하나를 뺐어요');
  }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, info: function () { return { n: runs }; }, take: function () { return queue.splice(0); } };
}

/* =====================================================================
   2·3. 반응식 만들기 / 다르게 해 보기 (같은 틀)
   ===================================================================== */
var RXS = [
  { key: 'w', L: ['H2', 'O2'], R: ['H2O'], chip: '수소 + 산소' },
  { key: 'hcl', L: ['H2', 'Cl2'], R: ['HCl'], chip: '수소 + 염소' },
  { key: 'co', L: ['CO', 'O2'], R: ['CO2'], chip: '일산화 탄소 + 산소' },
  { key: 'hp', L: ['H2O2'], R: ['H2O', 'O2'], chip: '과산화 수소 분해' }
];
/* 받침이 있으면 a(은·이), 없으면 b(는·가) */
function josa(w, a, b) { var c = w.charCodeAt(w.length - 1) - 0xAC00; return c >= 0 && c < 11172 && c % 28 ? a : b; }
var AMM = { key: 'nh3', L: ['N2', 'H2'], R: ['NH3'], chip: '질소 + 수소' };
/* mode 0 = 물이 생기는 반응(3차시), 1 = 다르게 해 보기(3차시), 2 = 암모니아가 생기는 반응(4차시) */
function makeEq(mode) {
  var more = mode === 1;
  var T = more ? 50 : 0, MT = more ? 338 : 296, MH = more ? 152 : 190, RG = more ? 50 : 62;
  var S, queue = [], t = 0, solved = {}, results = [], chips = [];
  function reset() {
    var rx = more ? RXS[1] : mode === 2 ? AMM : RXS[0];
    S = { rx: rx, terms: rx.L.concat(rx.R), stage: more ? 3 : 1, k: [1, 1, 1], flip: [more ? 1 : 0, more ? 1 : 0, more ? 1 : 0], ft: [more ? 1 : 0, more ? 1 : 0, more ? 1 : 0],
      slot: [null, null, null], cards: [], drag: null, cd: null, msg: '', msgT: 0, lockT: 0, lockI: -1, logAt: 0, th: {}, best: 0 };
    if (!more) {
      (mode === 2 ? [['질소', 'N2'], ['암모니아', 'NH3'], ['수소', 'H2']] : [['수소', 'H2'], ['물', 'H2O'], ['산소', 'O2']]).forEach(function (w, i) { S.cards.push({ w: w[0], f: w[1], hx: 330 + i * 230, hy: MT + 70, x: 330 + i * 230, y: MT + 70, at: -1 }); });
    }
    results = []; solved = {};
  }
  function say(m, d) { S.msg = m; S.msgT = d || 3.6; }
  function lay() {
    var n = S.terms.length, nl = S.rx.L.length, plus = n - 2, tot = n * 220 + plus * 50 + 100, x = (W - tot) / 2, g = [], sg = [];
    for (var i = 0; i < n; i++) {
      if (i && i !== nl) { sg.push({ s: '+', x: x + 25 }); x += 50; }
      if (i === nl) { sg.push({ s: '>', x: x + 50 }); x += 100; }
      g.push({ x: x, kb: [x, 130 + T, 64, 100], cb: [x + 72, 130 + T, 148, 100], up: [x, 82 + T, 64, 42], dn: [x, 236 + T, 64, 42], mx: x + 110 });
      x += 220;
    }
    return { g: g, s: sg, arrowX: sg.filter(function (q) { return q.s === '>'; })[0].x };
  }
  function cnt() { var L = {}, R = {}, nl = S.rx.L.length; S.terms.forEach(function (f, i) { var o = count(f, S.k[i]), tgt = i < nl ? L : R; for (var e in o) tgt[e] = (tgt[e] || 0) + o[e]; }); return { L: L, R: R }; }
  function els() { var o = []; S.terms.forEach(function (f) { toks(f).forEach(function (q) { if (o.indexOf(q[0]) < 0) o.push(q[0]); }); }); return o; }
  function check(fromUser) {
    var c2 = cnt(), ok = els().every(function (e) { return c2.L[e] === c2.R[e]; });
    if (!ok) { if (fromUser) S.logAt = t + 1.6; return; }
    var gg = S.k.slice(0, S.terms.length).reduce(function (a, b) { return gcd(a, b); });
    if (gg > 1) { say('양쪽 원자 수는 같아요. 계수는 가장 간단한 정수로 써요', 4.5); S.logAt = t + 1.6; return; }
    S.stage = 4; S.logAt = 0; solved[S.rx.key] = S.k.slice(0, S.terms.length);
    results.push({ rx: S.rx, k: S.k.slice(0, S.terms.length) });
    queue.push('✓ ' + eqHTML(S.rx.L, S.rx.R, S.k) + ' · 남는 원자 없이 맞았어요');
    say(more ? '남는 원자 없이 맞았어요! 다른 반응도 골라 봐요' : '남는 원자 없이 맞았어요! 계수 1은 쓰지 않아요', 6);
  }
  function logTry() {
    var c2 = cnt(); queue.push(eqHTML(S.rx.L, S.rx.R, S.k) + ' · ' + els().map(function (e) { return e + ' 왼쪽 ' + (c2.L[e] || 0) + '개, 오른쪽 ' + (c2.R[e] || 0) + '개'; }).join(' / '));
  }
  function setK(i, v) { v = clamp(v, 1, 6); if (S.k[i] === v) return; S.k[i] = v; check(true); }
  function pick(rx) {
    S.rx = rx; S.terms = rx.L.concat(rx.R); S.lockI = -1; S.th = {};
    if (solved[rx.key]) { S.k = solved[rx.key].concat([1, 1, 1]).slice(0, 3); S.stage = 4; say('이미 맞춘 반응이에요'); }
    else { S.k = [1, 1, 1]; S.stage = 3; say(NAME[rx.L[0]] + (rx.L[1] ? ' + ' + NAME[rx.L[1]] : '') + ' → ' + rx.R.map(function (f) { return NAME[f]; }).join(' + '), 3); }
  }
  function info() { return { n: more ? Object.keys(solved).length : S.stage >= 4 ? 3 : S.stage - 1 }; }
  function step(dt) {
    t += dt; if (S.msgT > 0) S.msgT -= dt; if (S.lockT > 0) S.lockT -= dt;
    for (var i = 0; i < 3; i++) S.ft[i] += (S.flip[i] - S.ft[i]) * Math.min(1, dt * 7);
    if (S.logAt && t > S.logAt) { S.logAt = 0; if (S.stage === 3) logTry(); }
    if (S.stage >= 3) { var c2 = cnt(); els().forEach(function (e) { var tg = clamp(((c2.R[e] || 0) - (c2.L[e] || 0)) * .07, -.22, .22); S.th[e] = (S.th[e] || 0) + (tg - (S.th[e] || 0)) * Math.min(1, dt * 6); }); }
  }
  function bannerText() {
    if (S.msgT > 0) return S.msg;
    if (S.stage === 1) return '단어 카드를 끌어 빈칸에 놓아 반응을 말로 써요';
    if (S.stage === 2) return '카드를 눌러 화학식으로 바꿔요';
    if (S.stage === 3) return '아래 원자 저울을 보고 계수를 올리고 내려요 (▲ ▼)';
    return more ? '맞춘 반응식은 아래에 쌓여요. 다른 반응도 골라 봐요' : '반응식을 완성했어요. 아래에 쌓였어요';
  }
  function drawCard(c, g, i) {
    var r = g.cb, f = S.terms[i], st = S.stage;
    if (st === 1) {
      var cd = S.slot[i];
      if (cd == null) { dashed(c, r[0], r[1], r[2], r[3], 14, 'rgba(255,214,10,.55)'); txt(c, '?', r[0] + r[2] / 2, r[1] + 64, 'rgba(255,214,10,.6)', 40, 'center', 800); }
      return;
    }
    var u = S.ft[i], sx = Math.abs(Math.cos(Math.PI * u)), cx0 = r[0] + r[2] / 2, wig = S.lockI === i && S.lockT > 0 ? Math.sin(t * 50) * 5 * S.lockT : 0;
    c.save(); c.translate(cx0 + wig, 0); c.scale(Math.max(.02, sx), 1); c.translate(-cx0, 0);
    box(c, r[0], r[1], r[2], r[3], 14, '#f5f7fa', 'rgba(255,255,255,.9)', 2);
    if (u < .5) { txt(c, NAME[f], cx0, r[1] + 62, '#1d2a38', NAME[f].length > 3 ? 26 : 32, 'center', 800); if (st === 2) txt(c, '눌러 보기', cx0, r[1] + 90, '#7f93a8', 16, 'center', 600); }
    else { fml(c, f, cx0, r[1] + 60, 44, '#1d2a38'); txt(c, NAME[f], cx0, r[1] + 90, '#5b6b7c', 18, 'center', 600); }
    c.restore();
    if (u > .5 && st >= 3) lockIcon(c, r[0] + r[2] - 16, r[1] + 18, .9, S.lockI === i && S.lockT > 0 ? '#ff9f0a' : '#8e9aa8');
  }
  function drawK(c, g, i) {
    if (S.stage < 3) return;
    var r = g.kb, v = S.k[i], act = S.stage === 3;
    box(c, r[0], r[1], r[2], r[3], 12, act ? 'rgba(255,214,10,.16)' : 'rgba(255,255,255,.06)', act ? 'rgba(255,214,10,.75)' : 'rgba(255,255,255,.2)', 2);
    txt(c, String(v), r[0] + r[2] / 2, r[1] + 66, v === 1 ? '#7f93a8' : '#ffd60a', 48, 'center', 800);
    if (v === 1) txt(c, '(생략)', r[0] + r[2] / 2, r[1] + 92, '#7f93a8', 15, 'center', 600);
    if (act) [g.up, g.dn].forEach(function (b, j) {
      var en = j ? v > 1 : v < 6; box(c, b[0], b[1], b[2], b[3], 10, en ? '#2997ff' : 'rgba(41,151,255,.25)');
      c.fillStyle = '#fff'; c.beginPath(); var cx0 = b[0] + b[2] / 2, cy0 = b[1] + b[3] / 2;
      if (!j) { c.moveTo(cx0, cy0 - 9); c.lineTo(cx0 - 12, cy0 + 8); c.lineTo(cx0 + 12, cy0 + 8); } else { c.moveTo(cx0, cy0 + 9); c.lineTo(cx0 - 12, cy0 - 8); c.lineTo(cx0 + 12, cy0 - 8); }
      c.fill();
    });
  }
  function drawModels(c, Lg) {
    if (S.stage < 2) return;
    if (S.stage === 2) { txt(c, '화학식으로 바꾸면 분자 모형과 원자 저울이 나타나요', 560, MT + 100, '#7f93a8', 22, 'center', 600); return; }
    if (S.stage < 3) return;
    txt(c, '분자 모형', 36, MT + 20, '#7f93a8', 18, 'left', 700);
    var ax = Lg.arrowX; c.save(); c.setLineDash([8, 8]); c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 2; c.beginPath(); c.moveTo(ax, MT); c.lineTo(ax, MT + MH); c.stroke(); c.restore();
    Lg.g.forEach(function (g, i) {
      var f = S.terms[i], s = f === 'CO2' || f === 'H2O2' ? .74 : .82;
      for (var q = 0; q < S.k[i]; q++) {
        var col = q % 2, row = Math.floor(q / 2), x = g.mx + (col ? 54 : -54), y = MT + 30 + row * RG + Math.sin(t * 1.6 + q + i) * 2;
        drawMol(c, f, x, y, s, 0);
      }
    });
  }
  function drawScales(c) {
    var es = els(), Y = 590;
    if (S.stage < 3) { if (S.stage === 2 || S.stage === 1) dashed(c, 40, 506, 1040, 172, 18, 'rgba(255,255,255,.12)'); if (S.stage === 1) txt(c, '원자 저울은 화학식으로 바꾼 뒤에 나타나요', 560, 600, '#5f7388', 22, 'center', 600); return; }
    var c2 = cnt();
    es.forEach(function (e, i) {
      var cx0 = es.length === 1 ? 560 : es.length === 2 ? 290 + i * 540 : 200 + i * 360, th = S.th[e] || 0, L = c2.L[e] || 0, R = c2.R[e] || 0, same = L === R;
      box(c, cx0 - 250, 504, 500, 176, 16, 'rgba(255,255,255,.035)');
      txt(c, EL[e].name + ' 원자 (' + e + ')', cx0, 532, '#f5f5f7', 22, 'center', 800);
      c.fillStyle = '#5d6876'; c.beginPath(); c.moveTo(cx0, Y); c.lineTo(cx0 - 26, Y + 54); c.lineTo(cx0 + 26, Y + 54); c.fill();
      var ca = Math.cos(th), sa = Math.sin(th), bl = 160;
      c.strokeStyle = '#c9d3de'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx0 - bl * ca, Y - bl * sa); c.lineTo(cx0 + bl * ca, Y + bl * sa); c.stroke();
      disc(c, cx0, Y, 7, '#9aa6b4');
      [[-1, L], [1, R]].forEach(function (p) {
        var ex = cx0 + p[0] * bl * ca, ey = Y + p[0] * bl * sa, py = ey + 34;
        c.strokeStyle = 'rgba(201,211,222,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(ex, ey); c.lineTo(ex - 52, py); c.moveTo(ex, ey); c.lineTo(ex + 52, py); c.stroke();
        c.fillStyle = '#8e9aa8'; c.beginPath(); c.ellipse(ex, py, 62, 8, 0, 0, TAU); c.fill();
        var s = .55, rr = EL[e].r * s, sp = rr * 1.9, per = 6, nn = Math.min(p[1], 18);
        for (var q = 0; q < nn; q++) { var row = Math.floor(q / per), inRow = Math.min(per, nn - row * per), col = q % per; atom(c, ex + (col - (inRow - 1) / 2) * sp, py - rr - 2 - row * (rr * 1.8), e, s); }
        txt(c, (p[0] < 0 ? '왼쪽 ' : '오른쪽 ') + p[1] + '개', ex, 674, '#cfe0f1', 20, 'center', 700);
      });
      txt(c, same ? '같아요 ✓' : '달라요', cx0, 674, same ? '#30d158' : '#ff9f0a', 21, 'center', 800);
    });
  }
  function drawResults(c) {
    box(c, 20, 690, 1080, 60, 14, 'rgba(255,255,255,.045)', 'rgba(255,255,255,.12)', 2);
    txt(c, '맞춘 반응식', 38, 729, '#9fb3c8', 20, 'left', 700);
    if (!results.length) { txt(c, '아직 없어요', 180, 729, '#5f7388', 20, 'left', 600); return; }
    var px = 24, x = 180, avail = 1090 - x, ws;
    for (;;) { ws = results.map(function (r) { return eqW(c, r.rx.L, r.rx.R, r.k, px); }); var sum = ws.reduce(function (a, b) { return a + b; }, 0) + (ws.length - 1) * 40; if (sum <= avail || px <= 16) break; px -= 2; }
    results.forEach(function (r, i) { drawEq(c, r.rx.L, r.rx.R, r.k, x, 730, px, '#ffd60a'); x += ws[i] + 40; });
  }
  function draw(c) {
    bg(c); banner(c, bannerText());
    if (more) {
      var x = 40; chips = [];
      c.font = '700 22px ' + F;
      RXS.slice(1).forEach(function (rx) { c.font = '700 22px ' + F; var w = c.measureText(rx.chip).width + 64; chips.push({ rx: rx, r: [x, 82, w, 44] }); x += w + 14; });
      chips.forEach(function (ch) { var on = ch.rx === S.rx, ok = !!solved[ch.rx.key];
        box(c, ch.r[0], ch.r[1], ch.r[2], ch.r[3], 22, on ? '#2997ff' : 'rgba(255,255,255,.08)', on ? '#bfe0ff' : 'rgba(255,255,255,.25)', 2);
        txt(c, (ok ? '✓ ' : '') + ch.rx.chip, ch.r[0] + ch.r[2] / 2, ch.r[1] + 30, '#fff', 22, 'center', 700); });
    }
    var Lg = lay();
    Lg.s.forEach(function (q) {
      var cy = 180 + T;
      if (q.s === '+') txt(c, '+', q.x, cy + 16, '#f5f5f7', 48, 'center', 700);
      else { arrowR(c, q.x - 38, q.x + 38, cy, '#f5f5f7', 6); }
    });
    if (S.stage === 1) {
      txt(c, '반응하기 전', (Lg.g[0].cb[0] + Lg.g[Lg.g.length - 2].cb[0] + 148) / 2, 120, '#7f93a8', 18, 'center', 600);
      txt(c, '반응한 뒤', Lg.g[Lg.g.length - 1].cb[0] + 74, 120, '#7f93a8', 18, 'center', 600);
    }
    Lg.g.forEach(function (g, i) { drawK(c, g, i); drawCard(c, g, i); });
    drawModels(c, Lg);
    if (S.stage === 1) {
      txt(c, '단어 카드', 36, MT + 20, '#7f93a8', 18, 'left', 700);
      S.cards.forEach(function (cd) {
        if (cd === S.drag) return;
        var r = cd.at >= 0 ? Lg.g[cd.at].cb : [cd.x - 74, cd.y - 50, 148, 100];
        box(c, r[0], r[1], r[2], r[3], 14, '#f5f7fa', 'rgba(255,255,255,.9)', 2); txt(c, cd.w, r[0] + 74, r[1] + 62, '#1d2a38', 32, 'center', 800);
      });
      if (S.drag) { var d = S.drag; box(c, d.x - 74, d.y - 50, 148, 100, 14, '#ffffff', '#ffd60a', 4); txt(c, d.w, d.x, d.y + 12, '#1d2a38', 32, 'center', 800); }
    }
    drawScales(c); drawResults(c);
  }
  function down(x, y) {
    if (more) for (var q = 0; q < chips.length; q++) if (hit(x, y, chips[q].r)) { if (chips[q].rx !== S.rx) pick(chips[q].rx); return true; }
    var Lg = lay(), i, g;
    if (S.stage === 1) {
      for (i = S.cards.length - 1; i >= 0; i--) { var cd = S.cards[i], r = cd.at >= 0 ? Lg.g[cd.at].cb : [cd.x - 74, cd.y - 50, 148, 100];
        if (hit(x, y, r)) { if (cd.at >= 0) { S.slot[cd.at] = null; cd.at = -1; } cd.x = x; cd.y = y; cd.ox = x; cd.oy = y; S.drag = cd; return true; } }
      return false;
    }
    if (hit(x, y, [Lg.arrowX - 50, 130 + T, 100, 100])) { say('→ 는 반응물이 생성물로 변하는 방향이에요. 같다는 뜻이 아니라서 = 로 쓰지 않아요', 5); return true; }
    for (i = 0; i < Lg.g.length; i++) {
      g = Lg.g[i];
      if (S.stage === 2 && hit(x, y, g.cb)) { if (!S.flip[i]) { S.flip[i] = 1; if (S.flip.slice(0, S.terms.length).every(Boolean)) { S.stage = 3; S.logAt = 0; queue.push(eqHTML(S.rx.L, S.rx.R, [1, 1, 1]) + ' · 화학식으로 바꿨어요'); say('화학식으로 바꿨어요. 이제 원자 저울을 보고 계수를 맞춰요', 4); } } return true; }
      if (S.stage >= 3 && hit(x, y, g.cb)) { S.lockI = i; S.lockT = 1; say('첨자는 잠겨 있어요. 첨자를 바꾸면 다른 물질이 돼요 (H₂O₂는 물이 아니라 과산화 수소)', 5.5); return true; }
      if (S.stage === 3) {
        if (hit(x, y, g.up)) { setK(i, S.k[i] + 1); return true; }
        if (hit(x, y, g.dn)) { setK(i, S.k[i] - 1); return true; }
        if (hit(x, y, g.kb)) { S.cd = { i: i, y: y, k: S.k[i] }; return true; }
      }
    }
    return false;
  }
  function move(x, y) {
    if (S.drag) { S.drag.x = x; S.drag.y = y; }
    if (S.cd) setK(S.cd.i, S.cd.k + Math.round((S.cd.y - y) / 40));
  }
  function up() {
    S.cd = null;
    var cd = S.drag; if (!cd) return; S.drag = null;
    var Lg = lay(), nl = S.rx.L.length, put = -1;
    Lg.g.forEach(function (g, i) { var r = g.cb; if (hit(cd.x, cd.y, [r[0] - 20, r[1] - 30, r[2] + 40, r[3] + 60])) put = i; });
    if (put < 0) { cd.x = cd.hx; cd.y = cd.hy; return; }
    var left = put < nl, isL = S.rx.L.indexOf(cd.f) >= 0;
    if (S.slot[put] != null) { cd.x = cd.hx; cd.y = cd.hy; say('이미 카드가 있어요. 다른 빈칸에 놓아요'); return; }
    if (left !== isL) { cd.x = cd.hx; cd.y = cd.hy; say(isL ? cd.w + josa(cd.w, '은', '는') + ' 반응하는 물질(반응물)이에요. 화살표 왼쪽에 놓아요' : cd.w + josa(cd.w, '은', '는') + ' 반응으로 새로 생기는 물질(생성물)이에요. 화살표 오른쪽에 놓아요', 5); return; }
    S.slot[put] = cd; cd.at = put; S.terms[put] = cd.f;
    if (S.slot.slice(0, S.terms.length).every(function (s) { return s != null; })) {
      S.rx = { key: S.rx.key, L: S.terms.slice(0, nl), R: S.terms.slice(nl), chip: S.rx.chip }; S.stage = 2;
      queue.push(S.terms.slice(0, nl).map(function (f) { return NAME[f]; }).join(' + ') + ' → ' + S.terms.slice(nl).map(function (f) { return NAME[f]; }).join(' + ') + ' · 말로 썼어요');
      say('말로 썼어요. 이제 카드를 눌러 화학식으로 바꿔요', 4);
    }
  }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, info: info, take: function () { return queue.splice(0); } };
}
function createEq() { return makeEq(0); }
function createMore() { return makeEq(1); }
function createAmm() { return makeEq(2); }

window.RX3 = { createBox: createBox, createEq: createEq, createMore: createMore, createAmm: createAmm, EL: EL, GEO: GEO, toks: toks, eqHTML: eqHTML, fmlHTML: fmlHTML, atom: atom, drawMol: drawMol, molPts: molPts, fml: fml, fmlW: fmlW, drawEq: drawEq, eqW: eqW, arrowR: arrowR, lockIcon: lockIcon, count: count, NAME: NAME };
})();
