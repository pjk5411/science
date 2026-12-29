/* 화학 반응 4차시 · 교사 화면과 학생 태블릿이 함께 쓰는 실험 2가지 (원본: g3/reaction/src/react4-core.js)
   그림 도구(원자·분자·화학식·반응식)는 react3-core.js 의 window.RX3 를 함께 쓴다 (react3-core.js 를 먼저 불러야 함)
   RX4.createModel()  암모니아 모형 만들기: 질소 분자·수소 분자를 판에 끌어 넣고 [결합 끊기] →
                      그 원자들만 써서 질소 원자(N)에 수소 원자(H) 3개를 붙여 암모니아 분자를 만든다 (새 원자를 더할 수 없다)
                      [다 만들었어요] → 반응하지 않은 원자는 원래 분자(N₂, H₂)로 남는다. 분자 수·원자 수는 완성한 뒤에만 보인다
   RX4.createRatio()  다르게 해 보기: 과산화 수소 분해, 수소 + 염소, 질소 + 수소 중 골라 분자를 넣고 [반응시키기]
                      반응 전후 분자 수(늘어남·같음·줄어듦)와 원소별 원자 수를 비교한다
   공통: step(dt) draw(c) down(x,y) move(x,y) up() reset() info() take()   ·  캔버스 좌표 1120×760
   과학 약속: 원자의 종류·수·크기는 바뀌지 않는다. 반응은 반응식의 계수만큼씩 묶음으로 일어나고, 반응하지 않은 분자는 그대로 남는다.
              이 탐구에서 입자 수는 분자 수를 뜻한다. 원자 혼자 남는 일은 없다.
   이 차시에서 다루지 않는 것: 질량 보존(5차시), 기체 반응 부피비, 질량비 계산 */
(function () {
var W = 1120, H = 760, TAU = 6.2832, SC = 1.35;
var F = 'Pretendard Variable, system-ui, sans-serif';
function R() { return window.RX3; }
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 28) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function box(c, x, y, w, h, r, fill, stroke, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function lerp(a, b, u) { return a + (b - a) * u; }
function ease(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
function hit(x, y, r) { return x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]; }
function bg(c) { var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#101d2b'); g.addColorStop(1, '#0a131d'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function banner(c, s) { box(c, 20, 16, 1080, 58, 14, 'rgba(255,214,10,.12)', 'rgba(255,214,10,.4)', 2); var px = 26; c.font = '700 ' + px + 'px ' + F; while (px > 16 && c.measureText(s).width > 1040) { px--; c.font = '700 ' + px + 'px ' + F; } txt(c, s, 560, 55, '#ffd60a', px); }
function dashed(c, x, y, w, h, r, col, lw) { c.save(); c.setLineDash([10, 9]); box(c, x, y, w, h, r, null, col || 'rgba(255,255,255,.28)', lw || 3); c.restore(); }
/* 원자·분자 판 (두 실험 공통) */
var BX = 20, BY = 150, BW = 690, BH = 440;
function slots() { var o = []; for (var r = 0; r < 3; r++) for (var q = 0; q < 5; q++) o.push({ x: BX + 72 + q * 137, y: BY + 82 + r * 138 }); return o; }
function inBoard(x, y) { return x > BX && x < BX + BW && y > BY && y < BY + BH; }
function nearFree(list, x, y) { var S = slots(), best = -1, bd = 1e9; S.forEach(function (s, i) { if (list.some(function (m) { return m.slot === i; })) return; var d = Math.hypot(s.x - x, s.y - y); if (d < bd) { bd = d; best = i; } }); return best; }
function srcBox(c, r, f, n, off) {
  c.save(); if (off) c.globalAlpha = .35;
  box(c, r[0], r[1], r[2], r[3], 16, 'rgba(255,255,255,.06)', 'rgba(255,255,255,.2)', 2);
  R().drawMol(c, f, r[0] + r[2] / 2, r[1] + 44, SC, 0);
  var nm = R().NAME[f] + ' 분자', px = 22; c.font = '700 ' + px + 'px ' + F; while (px > 14 && c.measureText(nm).width > r[2] - 14) { px--; c.font = '700 ' + px + 'px ' + F; } txt(c, nm, r[0] + r[2] / 2, r[1] + 96, '#f5f5f7', px, 'center', 700);
  R().fml(c, f, r[0] + r[2] / 2, r[1] + 128, 24, '#cfe0f1');
  c.restore();
  if (n) { box(c, r[0] + r[2] - 56, r[1] + 6, 50, 30, 10, 'rgba(41,151,255,.85)'); txt(c, n + '개', r[0] + r[2] - 31, r[1] + 28, '#fff', 18, 'center', 800); }
}
function bigBtn(c, r, lab, on) { box(c, r[0], r[1], r[2], r[3], 18, on ? '#ffd60a' : 'rgba(255,214,10,.25)'); txt(c, lab, r[0] + r[2] / 2, r[1] + r[3] / 2 + 11, '#1d1d1f', 28, 'center', 800); }
function sub(f) { return f.replace(/\d/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[d]; }); }

/* =====================================================================
   1. 암모니아 모형 만들기
   ===================================================================== */
function createModel() {
  var CAP = { N2: 3, H2: 9 }, TOT = 12;
  var SRC = { N2: [20, 606, 170, 144], H2: [200, 606, 170, 144] }, BTN = [390, 606, 320, 70];
  var S, queue = [], rows = [], runs = 0, drag = null, t = 0;
  var HOFF = [[-24, 14], [24, 14], [0, -24]], EL0 = { N: 19, H: 15 };
  function reset() { S = { ph: 0, mols: [], at: [], pt: 0, before: null, res: null, msg: '', msgT: 0 }; drag = null; }
  function say(m, d) { S.msg = m; S.msgT = d || 3.6; }
  function n(f) { return S.mols.filter(function (m) { return m.f === f; }).length; }
  function Ns() { return S.at.filter(function (a) { return a.el === 'N'; }); }
  function made() { return Ns().filter(function (a) { return a.hs.length === 3; }).length; }
  function place(nA) { nA.hs.forEach(function (h, i) { h.x = nA.x + HOFF[i][0] * SC; h.y = nA.y + HOFF[i][1] * SC; }); }
  function breakIt() {
    var nn = n('N2'), nh = n('H2');
    if (!nn || !nh) { say('질소 분자와 수소 분자를 모두 판에 넣어요'); return; }
    S.before = { N2: nn, H2: nh };
    var A = [];
    S.mols.forEach(function (m) {
      var sl = slots()[m.slot];
      R().molPts(m.f, sl.x, sl.y, SC, m.a).forEach(function (p) { A.push({ el: p.el, sx: p.x, sy: p.y, x: p.x, y: p.y, hs: [], on: null }); });
    });
    /* 결합이 끊어진 원자는 판 위에 넓게 흩어 놓는다: N 은 위쪽(암모니아를 만들 자리를 띄워), H 는 아래쪽 두 줄 */
    function spread(L, rowsY, per) { L.forEach(function (a, i) { var r = Math.floor(i / per), inRow = Math.min(per, L.length - r * per), j = i - r * per; a.ex = BX + BW * (j + 1) / (inRow + 1); a.ey = rowsY[r]; }); }
    var NL = A.filter(function (a) { return a.el === 'N'; }), HL = A.filter(function (a) { return a.el === 'H'; });
    spread(NL, [BY + 125, BY + 262], NL.length > 3 ? Math.ceil(NL.length / 2) : 3);
    spread(HL, [BY + 350, BY + 408], HL.length > 9 ? Math.ceil(HL.length / 2) : 9);
    S.at = A; S.mols = []; S.ph = 1; S.pt = 0;
    queue.push('질소 분자 ' + nn + '개 + 수소 분자 ' + nh + '개 · 결합을 끊었어요');
  }
  function done() {
    var NA = Ns(), part = NA.filter(function (a) { return a.hs.length && a.hs.length < 3; });
    if (part.length) { say('수소 원자가 3개 붙지 않은 질소 원자가 있어요. 암모니아(NH₃)는 N 1개에 H 3개예요', 5); return; }
    var a = made(), nN = NA.length, nH = S.at.length - nN, lN = nN - a, lH = nH - 3 * a;
    if (lN % 2 || lH % 2) { say('혼자 남은 원자가 생겨요. 반응하지 않은 원자는 원래 분자로 남아야 해요. 만든 암모니아 수를 바꿔 봐요', 6); return; }
    var u = Math.min(S.before.N2, Math.floor(S.before.H2 / 3));
    if (a < 2 * u) { say('남은 원자로 암모니아 분자를 더 만들 수 있어요', 4); return; }
    /* 반응하지 않은 원자는 원래 분자로: 가까운 것끼리 둘씩 */
    var left = { N: NA.filter(function (q) { return !q.hs.length; }), H: S.at.filter(function (q) { return q.el === 'H' && !q.on; }) }, rest = [];
    ['N', 'H'].forEach(function (e) {
      var L = left[e].slice();
      while (L.length > 1) {
        var p = L.shift(), bi = 0, bd = 1e9; L.forEach(function (q, i) { var d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bd) { bd = d; bi = i; } });
        var q = L.splice(bi, 1)[0], mx = clamp((p.x + q.x) / 2, BX + 50, BX + BW - 50), my = clamp((p.y + q.y) / 2, BY + 50, BY + BH - 84);
        rest.push({ f: e + '2', x: mx, y: my, pa: [p, q], ox: [p.x, p.y, q.x, q.y] });
      }
    });
    var after = { N: nN, H: nH }, mol = a + rest.length;
    S.res = { a: a, rest: rest, lN2: lN / 2, lH2: lH / 2, after: after, mol: mol }; S.ph = 3; S.pt = 0; runs++;
    var row = { n: S.before.N2, m: S.before.H2, a: a, lN2: lN / 2, lH2: lH / 2 }; rows.push(row);
    var lt = (row.lN2 ? ' + 남은 질소 분자 ' + row.lN2 + '개' : '') + (row.lH2 ? ' + 남은 수소 분자 ' + row.lH2 + '개' : '');
    queue.push('모형 ' + runs + ' · 질소 분자 ' + row.n + '개 + 수소 분자 ' + row.m + '개 → 암모니아 분자 ' + a + '개' + lt +
      ' · 원자 수 N ' + nN + '→' + after.N + ', H ' + nH + '→' + after.H + ' · 분자 수 ' + (row.n + row.m) + '→' + mol);
    say(a ? '완성! 오른쪽에서 반응 전과 후를 비교해요' : '이 분자 수로는 암모니아 분자가 생기지 않아요. 분자 수를 바꿔 다시 해 봐요', 5);
  }
  function step(dt) {
    t += dt; if (S.msgT > 0) S.msgT -= dt;
    if (S.ph === 1) { S.pt += dt; var u = ease(S.pt / 1.2); S.at.forEach(function (a) { a.x = lerp(a.sx, a.ex, u); a.y = lerp(a.sy, a.ey, u); }); if (S.pt >= 1.2) { S.ph = 2; say('수소 원자(H)를 끌어 질소 원자(N)에 붙여요. H를 누르면 가까운 N에 붙어요', 6); } }
    if (S.ph === 3) S.pt += dt;
  }
  function bannerText() {
    if (S.msgT > 0) return S.msg;
    if (S.ph === 0) return S.mols.length ? '분자를 더 넣거나 [결합 끊기]를 눌러요' : '아래 질소 분자와 수소 분자를 끌거나 눌러 판에 넣어요';
    if (S.ph === 1) return '분자 속 원자 사이의 결합이 끊어져요';
    if (S.ph === 2) return '암모니아 분자 ' + made() + '개를 만들었어요. 다 만들었으면 [다 만들었어요]';
    return '반응하지 않은 원자는 원래 분자로 남아요. 오른쪽에서 비교해요';
  }
  function drawAtoms(c) {
    var NA = Ns();
    NA.forEach(function (a) { if (a.hs.length === 3) { c.save(); c.globalAlpha = .9; box(c, a.x - 62, a.y - 60, 124, 106, 22, 'rgba(255,214,10,.10)', 'rgba(255,214,10,.65)', 2); c.restore(); } });
    NA.forEach(function (a) { if (drag && drag.a === a) return; R().atom(c, a.x, a.y, 'N', SC); });
    S.at.forEach(function (a) { if (a.el === 'H' && !(drag && drag.a === a)) R().atom(c, a.x, a.y, 'H', SC); });
    NA.forEach(function (a) { if (drag && drag.a === a) a.hs.forEach(function (h) { R().atom(c, h.x, h.y, 'H', SC); }); });
  }
  function drawPanel(c) {
    var PX = 726, PY = 84, PW = 374, PH = 506;
    box(c, PX, PY, PW, PH, 22, 'rgba(255,255,255,.045)', 'rgba(255,255,255,.14)', 2);
    txt(c, '반응 전과 후', PX + PW / 2, PY + 38, '#f5f5f7', 26, 'center', 800);
    if (!S.res) {
      dashed(c, PX + 22, PY + 56, PW - 44, 196, 16);
      txt(c, S.ph ? '[다 만들었어요]를' : '모형을 완성한 뒤에', PX + PW / 2, PY + 146, '#9fb3c8', 22, 'center', 700);
      txt(c, S.ph ? '누르면 보여요' : '볼 수 있어요', PX + PW / 2, PY + 180, '#9fb3c8', 22, 'center', 700);
    } else {
      var r = S.res, b = S.before, y = PY + 70;
      [['분자 수', (b.N2 + b.H2) + '개', r.mol + '개'], ['N 원자', 2 * b.N2 + '개', r.after.N + '개'], ['H 원자', 2 * b.H2 + '개', r.after.H + '개']].forEach(function (q, i) {
        box(c, PX + 16, y + i * 58, PW - 32, 50, 12, i ? 'rgba(255,255,255,.05)' : 'rgba(41,151,255,.14)');
        txt(c, q[0], PX + 30, y + i * 58 + 34, '#cfe0f1', 20, 'left', 700);
        txt(c, q[1] + ' → ' + q[2], PX + PW - 30, y + i * 58 + 35, '#f5f5f7', 24, 'right', 800);
      });
      txt(c, '반응 전 → 반응 후', PX + PW - 30, y - 6, '#7f93a8', 16, 'right', 600);
    }
    /* 기록 표 (처음으로를 눌러도 남는다) */
    var TY = PY + 268;
    txt(c, '기록 표 · 분자 수', PX + 20, TY, '#9fb3c8', 20, 'left', 700);
    var cx = [PX + 62, PX + 140, PX + 222, PX + 312];
    ['N2', 'H2', 'NH3'].forEach(function (f, i) { R().fml(c, f, cx[i], TY + 36, 22, '#f5f5f7'); });
    txt(c, '남은 분자', cx[3], TY + 36, '#f5f5f7', 18, 'center', 700);
    c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(PX + 16, TY + 46, PW - 32, 2);
    if (!rows.length) { txt(c, '아직 없어요', PX + PW / 2, TY + 88, '#5f7388', 20, 'center', 600); return; }
    rows.slice(-5).forEach(function (q, i) {
      var yy = TY + 80 + i * 36;
      txt(c, q.n, cx[0], yy, '#f5f5f7', 22, 'center', 800); txt(c, q.m, cx[1], yy, '#f5f5f7', 22, 'center', 800); txt(c, q.a, cx[2], yy, '#ffd60a', 22, 'center', 800);
      var l = (q.lN2 ? sub('N2') + ' ' + q.lN2 : '') + (q.lN2 && q.lH2 ? ' · ' : '') + (q.lH2 ? sub('H2') + ' ' + q.lH2 : '');
      txt(c, l || '없음', cx[3], yy, l ? '#cfe0f1' : '#7f93a8', 17, 'center', 700);
    });
  }
  function draw(c) {
    bg(c); banner(c, bannerText());
    R().drawEq(c, ['N2', 'H2'], ['NH3'], [1, 3, 2], 40, 126, 30, '#cfe0f1');
    txt(c, '이 반응식을 모형으로', 40 + R().eqW(c, ['N2', 'H2'], ['NH3'], [1, 3, 2], 30) + 18, 124, '#7f93a8', 18, 'left', 600);
    box(c, BX, BY, BW, BH, 26, 'rgba(160,200,240,.07)', 'rgba(210,235,255,.75)', 4);
    txt(c, S.ph >= 1 ? '반응 판 · 이 원자들만 써요' : '반응 판', BX + 20, BY + 32, '#9fb3c8', 20, 'left', 700);
    if (S.ph === 0) S.mols.forEach(function (m) { var sl = slots()[m.slot]; R().drawMol(c, m.f, sl.x, sl.y + Math.sin(t * 1.6 + m.slot) * 2, SC, m.a); });
    if (S.ph === 1 || S.ph === 2) drawAtoms(c);
    if (S.ph === 3) {
      var u = ease(S.pt / .6), r = S.res;
      Ns().forEach(function (a) { if (a.hs.length === 3) { R().atom(c, a.x, a.y, 'N', SC); a.hs.forEach(function (h) { R().atom(c, h.x, h.y, 'H', SC); }); } });
      r.rest.forEach(function (m) {
        var o = m.ox, g = R().molPts(m.f, m.x, m.y, SC, 0);
        if (u > .98) { dashed(c, m.x - 54, m.y - 40, 108, 80, 18, 'rgba(255,255,255,.5)', 2); txt(c, '남은 분자', m.x, m.y + 58, '#cfe0f1', 16, 'center', 700); }
        R().atom(c, lerp(o[0], g[0].x, u), lerp(o[1], g[0].y, u), g[0].el, SC); R().atom(c, lerp(o[2], g[1].x, u), lerp(o[3], g[1].y, u), g[1].el, SC);
      });
    }
    txt(c, '원자는 아주 크게 그린 모형', BX + BW - 18, BY + 32, '#7f93a8', 17, 'right', 600);
    drawPanel(c);
    srcBox(c, SRC.N2, 'N2', S.ph ? 0 : n('N2'), S.ph > 0); srcBox(c, SRC.H2, 'H2', S.ph ? 0 : n('H2'), S.ph > 0);
    var lab = S.ph === 0 ? '결합 끊기' : S.ph === 1 ? '끊는 중…' : S.ph === 2 ? '다 만들었어요' : '다시 하기';
    bigBtn(c, BTN, lab, S.ph !== 1);
    txt(c, S.ph === 0 ? '판 밖으로 끌면 빼기' : S.ph === 2 ? '원자를 끌어 붙이고 떼요' : '', BTN[0] + BTN[2] / 2, 712, '#9fb3c8', 18, 'center', 600);
    txt(c, '모형 ' + runs + '번 완성', BTN[0] + BTN[2] / 2, 742, '#9fb3c8', 18, 'center', 600);
    if (S.ph === 0) { txt(c, '분자를 끌거나 눌러', 918, 640, '#9fb3c8', 18, 'center', 600); txt(c, '판에 넣어요', 918, 668, '#9fb3c8', 18, 'center', 600); }
    if (drag && drag.f) { c.save(); c.globalAlpha = .9; R().drawMol(c, drag.f, drag.x, drag.y, SC, 0); c.restore(); if (inBoard(drag.x, drag.y)) box(c, BX, BY, BW, BH, 26, null, 'rgba(255,214,10,.8)', 4); }
    if (drag && drag.a) { R().atom(c, drag.a.x, drag.a.y, drag.a.el, SC); }
  }
  function pickAtom(x, y) {
    /* 위에 그린 수소 원자를 먼저 고른다 */
    var best = null, bd = 1e9;
    ['H', 'N'].some(function (e) { S.at.forEach(function (a) { if (a.el !== e) return; var d = Math.hypot(a.x - x, a.y - y); if (d < EL0[e] * SC + 6 && d < bd) { bd = d; best = a; } }); return !!best; });
    return best;
  }
  function attach(h, cand) {
    var free = Ns().filter(function (a) { return a.hs.length < 3; });
    if (cand) free = free.filter(function (a) { return Math.hypot(a.x - h.x, a.y - h.y) < 74; });
    if (!free.length) return false;
    free.sort(function (p, q) { return Math.hypot(p.x - h.x, p.y - h.y) - Math.hypot(q.x - h.x, q.y - h.y); });
    var nA = free[0]; nA.hs.push(h); h.on = nA; place(nA); return true;
  }
  function down(x, y) {
    if (hit(x, y, BTN)) { if (S.ph === 0) breakIt(); else if (S.ph === 2) done(); else if (S.ph === 3) { reset(); say('분자 수를 바꿔 다시 해 봐요'); } return true; }
    if (S.ph === 0) {
      for (var f in SRC) if (hit(x, y, SRC[f])) { drag = { f: f, x: x, y: y, sx: x, sy: y }; return true; }
      var S0 = slots(), best = null, bd = 56; S.mols.forEach(function (m) { var d = Math.hypot(S0[m.slot].x - x, S0[m.slot].y - y); if (d < bd) { bd = d; best = m; } });
      if (best) { S.mols.splice(S.mols.indexOf(best), 1); drag = { f: best.f, x: x, y: y, old: true }; return true; }
      return false;
    }
    if (S.ph === 2) {
      var a = pickAtom(x, y); if (!a) return false;
      if (a.el === 'H' && a.on) { var nA = a.on; nA.hs.splice(nA.hs.indexOf(a), 1); a.on = null; place(nA); a.prev = nA; }
      drag = { a: a, sx: x, sy: y, dx: a.x - x, dy: a.y - y };
      return true;
    }
    if (hit(x, y, SRC.N2) || hit(x, y, SRC.H2)) { say(S.ph === 3 ? '다시 하려면 [다시 하기]를 눌러요' : '이제는 판 위의 원자만 쓸 수 있어요'); return true; }
    return false;
  }
  function move(x, y) {
    if (!drag) return;
    if (drag.f) { drag.x = x; drag.y = y; return; }
    var a = drag.a; a.x = clamp(x + drag.dx, BX + 24, BX + BW - 24); a.y = clamp(y + drag.dy, BY + 24, BY + BH - 24); if (a.el === 'N') place(a);
  }
  function up() {
    var d = drag; if (!d) return; drag = null;
    if (d.f) {
      if (!d.old && Math.hypot(d.x - d.sx, d.y - d.sy) < 12) { d.x = BX + 40; d.y = BY + 40; }
      if (inBoard(d.x, d.y)) {
        if (!d.old && (n(d.f) >= CAP[d.f] || S.mols.length >= TOT)) { say(n(d.f) >= CAP[d.f] ? R().NAME[d.f] + ' 분자는 ' + CAP[d.f] + '개까지 넣을 수 있어요' : '판이 꽉 찼어요'); return; }
        var s = nearFree(S.mols, d.x, d.y); if (s < 0) { say('판이 꽉 찼어요'); return; }
        S.mols.push({ f: d.f, slot: s, a: 0 });
      } else if (d.old) say(R().NAME[d.f] + ' 분자 하나를 뺐어요');
      return;
    }
    var a = d.a, tap = Math.hypot(a.x - (d.sx + d.dx), a.y - (d.sy + d.dy)) < 12;
    if (a.el === 'H') {
      var prev = a.prev; a.prev = null;
      if (tap && prev) { prev.hs.push(a); a.on = prev; place(prev); return; }
      if (!attach(a, !tap) && tap) say('수소 원자를 더 붙일 수 있는 질소 원자가 없어요');
    }
  }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, info: function () { return { n: runs }; }, take: function () { return queue.splice(0); } };
}

/* =====================================================================
   2. 다르게 해 보기 · 분자 수는 늘까, 줄까?
   ===================================================================== */
var RXR = [
  { key: 'hp', L: ['H2O2'], R: ['H2O', 'O2'], k: [2, 2, 1], chip: '과산화 수소 분해', cap: { H2O2: 6 } },
  { key: 'hcl', L: ['H2', 'Cl2'], R: ['HCl'], k: [1, 1, 2], chip: '수소 + 염소', cap: { H2: 5, Cl2: 5 } },
  { key: 'nh3', L: ['N2', 'H2'], R: ['NH3'], k: [1, 3, 2], chip: '질소 + 수소', cap: { N2: 3, H2: 6 } }
];
function createRatio() {
  var BTN = [740, 606, 360, 70], S, queue = [], done = {}, drag = null, t = 0, chips = [], src = [];
  function reset() { var rx = S ? S.rx : RXR[0]; S = { rx: rx, ph: 0, mols: [], at: null, pt: 0, before: null, res: null, msg: '', msgT: 0 }; drag = null; }
  function say(m, d) { S.msg = m; S.msgT = d || 3.6; }
  function n(f) { return S.mols.filter(function (m) { return m.f === f; }).length; }
  function atoms(list) { var o = {}; list.forEach(function (m) { var k = R().count(m.f); for (var e in k) o[e] = (o[e] || 0) + k[e]; }); return o; }
  function go() {
    if (S.ph === 2) { reset(); say('분자 수를 바꿔 다시 해 봐요'); return; }
    if (S.ph) return;
    var rx = S.rx, nl = rx.L.length;
    if (rx.L.some(function (f) { return !n(f); })) { say('반응물 분자를 모두 넣어요'); return; }
    var u = Math.min.apply(null, rx.L.map(function (f, i) { return Math.floor(n(f) / rx.k[i]); }));
    if (!u) { say('이 분자 수로는 반응식만큼 묶음이 되지 않아요. 분자를 더 넣어 봐요', 4.5); return; }
    S.before = { mol: S.mols.length, at: atoms(S.mols) };
    var take = [], rest = [], need = {}; rx.L.forEach(function (f, i) { need[f] = rx.k[i] * u; });
    S.mols.forEach(function (m) { if (need[m.f]) { need[m.f]--; take.push(m); } else rest.push(m); });
    /* 반응한 분자의 원자를 생성물 자리로: 원소마다 가까운 원자부터 */
    var pool = [], S0 = slots();
    take.forEach(function (m) { var sl = S0[m.slot]; R().molPts(m.f, sl.x, sl.y, SC, 0).forEach(function (p) { var dx = p.x - sl.x, dy = p.y - sl.y, L = Math.hypot(dx, dy) || 1; pool.push({ el: p.el, sx: p.x, sy: p.y, mx: clamp(p.x + dx / L * 30, BX + 26, BX + BW - 26), my: clamp(p.y + dy / L * 30, BY + 26, BY + BH - 26) }); }); });
    var prods = [], used = rest.map(function (m) { return m.slot; }), A = [];
    rx.R.forEach(function (f, j) { for (var q = 0; q < rx.k[nl + j] * u; q++) {
      var cen = take[Math.min(take.length - 1, prods.length)], s0 = S0[cen.slot], best = -1, bd = 1e9;
      S0.forEach(function (s, i) { if (used.indexOf(i) >= 0) return; var dd = Math.hypot(s.x - s0.x, s.y - s0.y); if (dd < bd) { bd = dd; best = i; } });
      used.push(best); prods.push({ f: f, slot: best, a: 0 });
    } });
    prods.forEach(function (pm) { var sl = S0[pm.slot]; R().molPts(pm.f, sl.x, sl.y, SC, 0).forEach(function (p) {
      var bi = -1, bd = 1e9; pool.forEach(function (q, i) { if (q.el !== p.el || q.used) return; var dd = Math.hypot(q.mx - p.x, q.my - p.y); if (dd < bd) { bd = dd; bi = i; } });
      var q = pool[bi]; q.used = true; q.ex = p.x; q.ey = p.y; A.push(q); }); });
    S.at = A; S.mols = rest; S.prods = prods; S.ph = 1; S.pt = 0;
  }
  function finish() {
    S.mols = S.mols.concat(S.prods); S.at = null; S.ph = 2;
    var b = S.before, aA = atoms(S.mols), mol = S.mols.length, rx = S.rx, nl = rx.L.length;
    var tr = mol > b.mol ? '늘어났어요' : mol < b.mol ? '줄어들었어요' : '그대로예요';
    S.res = { mol: mol, at: aA, tr: tr };
    done[rx.key] = { b: b.mol, a: mol, tr: tr };
    var es = Object.keys(b.at);
    queue.push(R().eqHTML(rx.L, rx.R, rx.k) + ' · 분자 수 ' + b.mol + '개 → ' + mol + '개 (' + tr + ') · 원자 수 ' + es.map(function (e) { return e + ' ' + b.at[e] + '→' + aA[e]; }).join(', '));
    say('분자 수는 ' + tr + '. 원자 수는 어떤가요?', 5);
  }
  function step(dt) { t += dt; if (S.msgT > 0) S.msgT -= dt; if (S.ph === 1) { S.pt += dt; if (S.pt > 4.2) finish(); } }
  function bannerText() {
    if (S.msgT > 0) return S.msg;
    if (S.ph === 1) return S.pt < 1.6 ? '반응한 분자 속 원자 사이의 결합이 끊어져요' : '원자가 다시 결합해 새로운 분자가 돼요';
    if (S.ph === 2) return '반응하지 않은 분자는 그대로 남아요. 오른쪽에서 비교해요';
    return S.mols.length ? '분자를 더 넣거나 [반응시키기]를 눌러요' : '아래 반응물 분자를 끌거나 눌러 판에 넣어요';
  }
  function draw(c) {
    bg(c); banner(c, bannerText());
    var x = 20; chips = [];
    RXR.forEach(function (rx) { c.font = '700 22px ' + F; var w = c.measureText(rx.chip).width + 64; chips.push({ rx: rx, r: [x, 84, w, 46] }); x += w + 12; });
    chips.forEach(function (ch) { var on = ch.rx === S.rx, ok = !!done[ch.rx.key];
      box(c, ch.r[0], ch.r[1], ch.r[2], ch.r[3], 22, on ? '#2997ff' : 'rgba(255,255,255,.08)', on ? '#bfe0ff' : 'rgba(255,255,255,.25)', 2);
      txt(c, (ok ? '✓ ' : '') + ch.rx.chip, ch.r[0] + ch.r[2] / 2, ch.r[1] + 31, '#fff', 22, 'center', 700); });
    var rx = S.rx, S0 = slots();
    box(c, BX, BY, BW, BH, 26, 'rgba(160,200,240,.07)', 'rgba(210,235,255,.75)', 4);
    txt(c, '반응 판', BX + 20, BY + 32, '#9fb3c8', 20, 'left', 700);
    S.mols.forEach(function (m) { var sl = S0[m.slot]; R().drawMol(c, m.f, sl.x, sl.y + Math.sin(t * 1.6 + m.slot) * 2, SC, 0); });
    if (S.at) {
      var p = S.pt;
      S.at.forEach(function (q, i) {
        if (p < .8) { q.x = q.sx + Math.sin(t * 40 + i) * 3 * p; q.y = q.sy + Math.cos(t * 37 + i) * 3 * p; }
        else if (p < 1.8) { var u = ease(p - .8); q.x = lerp(q.sx, q.mx, u); q.y = lerp(q.sy, q.my, u); }
        else { var u2 = ease((p - 1.8) / 1.6); q.x = lerp(q.mx, q.ex, u2); q.y = lerp(q.my, q.ey, u2); }
      });
      ['O', 'Cl', 'N', 'H'].forEach(function (e) { S.at.forEach(function (q) { if (q.el === e) R().atom(c, q.x, q.y, e, SC); }); });
    }
    txt(c, '원자는 크게, 반응은 느리게 그린 모형', BX + BW - 18, BY + BH - 14, '#7f93a8', 17, 'right', 600);
    /* 오른쪽: 반응 전과 후 (반응한 뒤에만) + 반응마다 기록 */
    var PX = 726, PY = 150, PW = 374;
    box(c, PX, PY, PW, BH, 22, 'rgba(255,255,255,.045)', 'rgba(255,255,255,.14)', 2);
    var ew = R().eqW(c, rx.L, rx.R, rx.k, 22); R().drawEq(c, rx.L, rx.R, rx.k, PX + PW / 2 - ew / 2, PY + 38, 22, '#cfe0f1');
    if (S.res) txt(c, '반응 전 → 반응 후', PX + PW - 30, PY + 68, '#7f93a8', 15, 'right', 600);
    if (!S.res) { dashed(c, PX + 22, PY + 54, PW - 44, 196, 16); txt(c, S.ph ? '반응하는 중…' : '반응시킨 뒤에', PX + PW / 2, PY + 144, '#9fb3c8', 22, 'center', 700); if (!S.ph) txt(c, '볼 수 있어요', PX + PW / 2, PY + 178, '#9fb3c8', 22, 'center', 700); }
    else {
      var b = S.before, es = Object.keys(b.at), list = [['분자 수', b.mol, S.res.mol]].concat(es.map(function (e) { return [e + ' 원자', b.at[e], S.res.at[e]]; }));
      list.forEach(function (q, i) { var yy = PY + 78 + i * 54; box(c, PX + 16, yy, PW - 32, 48, 12, i ? 'rgba(255,255,255,.05)' : 'rgba(41,151,255,.14)'); txt(c, q[0], PX + 30, yy + 32, '#cfe0f1', 19, 'left', 700); txt(c, q[1] + '개 → ' + q[2] + '개', PX + PW - 30, yy + 33, '#f5f5f7', 22, 'right', 800); });
    }
    var TY = PY + 292; txt(c, '반응마다 분자 수', PX + 20, TY, '#9fb3c8', 20, 'left', 700);
    RXR.forEach(function (q, i) { var d = done[q.key], yy = TY + 34 + i * 36; txt(c, q.chip, PX + 20, yy, '#cfe0f1', 18, 'left', 700); txt(c, d ? d.b + '→' + d.a + ' ' + d.tr.replace('났어요', '남').replace('들었어요', '듦').replace('그대로예요', '같음') : '-', PX + PW - 20, yy, d ? '#ffd60a' : '#5f7388', 19, 'right', 800); });
    /* 아래: 반응물 꺼내는 곳 + 버튼 */
    src = rx.L.map(function (f, i) { return { f: f, r: [20 + i * 190, 606, 176, 144] }; });
    src.forEach(function (s) { srcBox(c, s.r, s.f, S.ph ? 0 : n(s.f), S.ph > 0); });
    txt(c, '반응물만 넣어요 · 판 밖으로 끌면 빼기', rx.L.length > 1 ? 400 : 210, 740, '#9fb3c8', 17, 'left', 600);
    bigBtn(c, BTN, S.ph === 2 ? '다시 하기' : S.ph ? '반응하는 중…' : '반응시키기', S.ph !== 1);
    if (drag) { c.save(); c.globalAlpha = .9; R().drawMol(c, drag.f, drag.x, drag.y, SC, 0); c.restore(); if (inBoard(drag.x, drag.y)) box(c, BX, BY, BW, BH, 26, null, 'rgba(255,214,10,.8)', 4); }
  }
  function down(x, y) {
    for (var q = 0; q < chips.length; q++) if (hit(x, y, chips[q].r)) { if (S.ph !== 1 && chips[q].rx !== S.rx) { S.rx = chips[q].rx; reset(); say(chips[q].rx.chip + ' · 반응물 분자를 넣어 봐요'); } return true; }
    if (hit(x, y, BTN)) { go(); return true; }
    if (S.ph) { if (src.some(function (s) { return hit(x, y, s.r); })) { if (S.ph === 2) say('다시 하려면 [다시 하기]를 눌러요'); return true; } return false; }
    for (var i = 0; i < src.length; i++) if (hit(x, y, src[i].r)) { drag = { f: src[i].f, x: x, y: y, sx: x, sy: y }; return true; }
    var S0 = slots(), best = null, bd = 56; S.mols.forEach(function (m) { var d = Math.hypot(S0[m.slot].x - x, S0[m.slot].y - y); if (d < bd) { bd = d; best = m; } });
    if (best) { S.mols.splice(S.mols.indexOf(best), 1); drag = { f: best.f, x: x, y: y, old: true }; return true; }
    return false;
  }
  function move(x, y) { if (drag) { drag.x = x; drag.y = y; } }
  function up() {
    var d = drag; if (!d) return; drag = null;
    if (!d.old && Math.hypot(d.x - d.sx, d.y - d.sy) < 12) { d.x = BX + 40; d.y = BY + 40; }
    if (!inBoard(d.x, d.y)) { if (d.old) say(R().NAME[d.f] + ' 분자 하나를 뺐어요'); return; }
    var cap = S.rx.cap[d.f];
    if (!d.old && n(d.f) >= cap) { say(R().NAME[d.f] + ' 분자는 ' + cap + '개까지 넣을 수 있어요'); return; }
    var s = nearFree(S.mols, d.x, d.y); if (s < 0) { say('판이 꽉 찼어요'); return; }
    S.mols.push({ f: d.f, slot: s, a: 0 });
  }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { S = null; reset(); }, info: function () { return { n: Object.keys(done).length }; }, take: function () { return queue.splice(0); } };
}

window.RX4 = { createModel: createModel, createRatio: createRatio };
})();
