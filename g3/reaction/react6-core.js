/* 화학 반응 6차시 · 교사 화면과 학생 태블릿이 함께 쓰는 실험 3가지 (원본: g3/reaction/src/react6-core.js)
   그림 도구(원자·분자)는 react3-core.js 의 window.RX3 를 함께 쓴다 (react3-core.js 를 먼저 불러야 함)
   RX6.createBox()    반응 상자: 메테인 분자 1개·산소 분자 2개를 상자에 넣고 뚜껑을 닫으면 오른쪽 접시에 같은 질량의 추가 올라간다.
                      [결합 끊기] → 원자를 끌어 이산화 탄소 분자 1개·물 분자 2개 자리에 붙인다 (새 원자를 더할 수 없다).
                      원자 수 표(반응 전·후)는 다 만든 뒤에만 보인다. 그다음 뚜껑을 열면 생긴 기체 분자가 빠져나가 저울이 기운다.
   RX6.createWool()   강철 솜: 「강철 솜만」 토치 불꽃을 대면 공기 중 산소가 철 원자에 결합해 저울 숫자가 는다.
                      「닫힌 병째」 볼록 렌즈로 햇빛을 모아 태우면 병 속 산소만 결합해 저울 숫자가 그대로다.
                      돋보기 속에는 철 원자(Fe) 덩어리에 산소 원자(O)가 붙는 모습만 그린다. 생긴 물질의 화학식은 쓰지 않는다.
   RX6.createSugar()  다르게 해 보기: 설탕을 물에 녹이는 물리 변화. 설탕 입자는 흩어질 뿐 수가 그대로이고 저울 숫자도 같다.
   공통: step(dt) draw(c) down(x,y) move(x,y) up() reset() info() take()   ·  캔버스 좌표 1120×760
   과학 약속: 원자의 종류·수·크기는 바뀌지 않는다. 같은 분자의 원자는 붙여 그리고 반응 중에만 떨어진다.
              원자의 질량 값(원자량)은 화면에 쓰지 않는다. 저울 숫자는 예로 든 값이다.
   이 차시에서 다루지 않는 것: 원자량·질량 계산, 이온, 질량비(7차시), 핵반응 */
(function () {
var W = 1120, H = 760, TAU = 6.2832, DEG = Math.PI / 180;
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
function banner(c, s) { box(c, 20, 16, 1080, 58, 14, 'rgba(255,214,10,.12)', 'rgba(255,214,10,.4)', 2); var px = 26; c.font = '700 ' + px + 'px ' + F; while (px > 16 && c.measureText(s).width > 1040) { px--; c.font = '700 ' + px + 'px ' + F; } txt(c, s, 560, 55, '#ffd60a', px); }
function dashed(c, x, y, w, h, r, col, lw) { c.save(); c.setLineDash([10, 9]); box(c, x, y, w, h, r, null, col || 'rgba(255,255,255,.28)', lw || 3); c.restore(); }
function bigBtn(c, r, lab, on) { box(c, r[0], r[1], r[2], r[3], 18, on ? '#ffd60a' : 'rgba(255,214,10,.25)'); txt(c, lab, r[0] + r[2] / 2, r[1] + r[3] / 2 + 11, '#1d1d1f', 28, 'center', 800); }
function sub(f) { return f.replace(/([A-Za-z)])(\d+)/g, function (m, a, d) { return a + d.replace(/\d/g, function (q) { return '₀₁₂₃₄₅₆₇₈₉'[q]; }); }); }
function g1(v) { return (Math.round(v * 10 + 1e-6) / 10).toFixed(1); }
function note(c, s) { txt(c, s, W - 20, H - 14, 'rgba(200,210,222,.7)', 18, 'right', 600); }

/* RX3 에 메테인 분자 모양과 철 원자 그림을 더한다 (같은 원소는 늘 같은 크기·색·글자) */
function ensure() {
  var r = R(); if (!r || r.GEO.CH4) return;
  r.GEO.CH4 = [['H', -23, -17], ['H', 23, -17], ['H', -23, 17], ['H', 23, 17], ['C', 0, 0]];
  r.NAME.CH4 = '메테인';
  r.EL.Fe = { r: 21, c0: '#d7b49a', c1: '#7a5236', t: '#ffffff', name: '철' };
}
/* 원자 질량의 크기 비교에만 쓰는 값 (화면에 쓰지 않음) */
var AM = { H: 1, C: 12, O: 16, Fe: 56 };

/* 전자저울 (x0~x1, 접시 높이 py, 바닥 by, 표시 값) */
function scale(c, x0, x1, py, by, val, on) {
  box(c, x0 + 20, py + 6, x1 - x0 - 40, by - py - 6, 14, '#d9dde2', '#9aa3ad', 2);
  box(c, x0 + 20, by - 26, x1 - x0 - 40, 26, 10, '#c3c9d0');
  box(c, x0, py - 10, x1 - x0, 14, 7, '#eef1f4', '#aab3bd', 2);
  var cx = (x0 + x1) / 2, dw = 230, dy = py + 26;
  box(c, cx - dw / 2, dy, dw, 66, 10, '#1f2a1f', '#5a6a5a', 3);
  c.save(); c.font = '800 46px ui-monospace, Menlo, Consolas, monospace'; c.textAlign = 'right'; c.fillStyle = on ? '#c8ffb0' : '#6f8f6a'; c.fillText(val, cx + 62, dy + 51); c.restore();
  txt(c, 'g', cx + 88, dy + 50, on ? '#c8ffb0' : '#6f8f6a', 28, 'center', 800);
  txt(c, '전자저울', x1 - 70, by - 36, '#4a535c', 18, 'center', 800);
}
/* 돋보기 테두리 (안쪽은 호출한 쪽이 clip 해서 그린다) */
function lensFrame(c, x, y, r, title) {
  c.strokeStyle = '#cfd6de'; c.lineWidth = 10; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
  c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r + 5, 0, TAU); c.stroke();
  if (title) tag(c, title, x, y - r - 14);
}
function tag(c, s, x, y, col) { c.font = '700 22px ' + F; var w = c.measureText(s).width + 26; box(c, x - w / 2, y - 26, w, 36, 10, 'rgba(12,24,36,.9)', 'rgba(255,255,255,.25)', 2); txt(c, s, x, y, col || '#f5f5f7', 22); }

/* =====================================================================
   1. 반응 상자 · 메테인 + 산소 → 이산화 탄소 + 물 (윗접시 저울 위, 원자 재배열)
   ===================================================================== */
function createBox() {
  ensure();
  var SC = 1.3, PX = 560, PY = 664, L = 290;          // 저울 받침점, 팔 길이
  var BXW = 420, BXH = 320, BOXM = 120, KT = .0015, AMAX = .12;
  var TRAY = [640, 96, 460, 236], REST = { x: 870, y: 382 }, BTN = [660, 420, 420, 72];
  var HOME = [['CH4', 730, 190], ['O2', 880, 190], ['O2', 1020, 190]];
  var GH = [['CO2', 270, 0, 160], ['H2O', 180, 0, 242], ['H2O', 360, 0, 242]]; // [화학식, x, -, 상자 윗면에서의 깊이]
  var S, queue = [], drag = null, t = 0, done = {};
  function reset() {
    S = { ph: 0, mols: HOME.map(function (h, i) { return { f: h[0], x: h[1], y: h[2], hx: h[1], hy: h[2], a: 0, va: (hsh(i, 3) - .5) * .8, inBox: false, vx: 0, vy: 0 }; }),
      lid: 'rest', lidX: REST.x, lidY: REST.y, wt: 0, wtU: 0, a: AMAX, at: [], slots: [], prod: [], esc: [], gone: 0, msg: '', msgT: 0, done: false, escDone: false };
    drag = null;
  }
  function say(m, d) { S.msg = m; S.msgT = d || 3.6; }
  /* 기울기(a>0: 왼쪽이 내려감). 접시는 늘 수평 (윗접시 저울) */
  function ends(a) { return { lx: PX - L * Math.cos(a), ly: PY - 40 + L * Math.sin(a), rx: PX + L * Math.cos(a), ry: PY - 40 - L * Math.sin(a) }; }
  function boxOrg() { var e = ends(S.a); return { x: e.lx - BXW / 2, y: e.ly - 52 - BXH }; }    // 상자 왼쪽 위 (화면 좌표)
  function inner() { var o = boxOrg(); return [o.x + 16, o.y + 16, BXW - 32, BXH - 26]; }
  function inBox(x, y) { var r = inner(); return hit(x, y, r); }
  function atomsIn() {
    var o = { C: 0, H: 0, O: 0 };
    S.mols.forEach(function (m) { if (m.inBox) { var k = R().count(m.f); for (var e in k) o[e] += k[e]; } });
    S.at.forEach(function (p) { o[p.el]++; });
    S.prod.forEach(function (m) { if (!m.out) { var k = R().count(m.f); for (var e in k) o[e] += k[e]; } });
    return o;
  }
  function massL() { var o = atomsIn(), m = BOXM; for (var e in o) m += o[e] * AM[e]; return m; }
  function closed() { return S.lid === 'on'; }
  function lidPos() { var o = boxOrg(); return { x: o.x + BXW / 2, y: o.y - 8 }; }
  function slotXY(s) { var o = boxOrg(); return { x: o.x + s.x, y: o.y + s.y }; }
  function makeSlots() {
    S.slots = [];
    GH.forEach(function (g, gi) {
      R().molPts(g[0], g[1] - 60, g[3], SC, 0).forEach(function (p) { S.slots.push({ g: gi, el: p.el, x: p.x, y: p.y, who: null }); });
    });
  }
  function breakIt() {
    var o = boxOrg(); S.at = [];
    var spots = [], n = 0;
    for (var i = 0; i < 9; i++) { var row = i < 5 ? 0 : 1, k = row ? i - 5 : i; spots.push({ x: (row ? 102 : 62) + k * 74, y: row ? 98 : 46 }); }
    S.mols.forEach(function (m) {
      R().molPts(m.f, m.x - o.x, m.y - o.y, SC, m.a).forEach(function (p) { var sp = spots[n++]; S.at.push({ el: p.el, x: p.x, y: p.y, fx: p.x, fy: p.y, tx: sp.x, ty: sp.y, u: 0, slot: null }); });
    });
    S.mols = []; makeSlots(); S.ph = 2; say('결합이 끊어졌어요. 원자를 끌어 점선 자리에 붙여요', 4.2);
  }
  function finish() {
    S.ph = 3; S.done = true; S.prod = [];
    GH.forEach(function (g, gi) { var sl = S.slots.filter(function (s) { return s.g === gi; }), cx = 0, cy = 0; sl.forEach(function (s) { cx += s.x; cy += s.y; }); cx /= sl.length; cy /= sl.length;
      S.prod.push({ f: g[0], x: g[1] - 60, y: g[3], vx: 0, vy: 0, a: 0, out: false, gone: false, k: gi }); });
    S.at = [];
    if (!done.box) { done.box = 1; queue.push('<b>닫힌 상자</b> 반응 전 원자 C 1 · H 4 · O 4 → 반응 후 원자 C 1 · H 4 · O 4 · 저울은 <b>수평 그대로</b>'); }
    say('원자의 종류와 수가 그대로예요. 이제 뚜껑을 끌어 열어 볼까요?', 5);
  }
  function startEscape() {
    S.ph = 4; S.prod.forEach(function (m, i) { if (!m.out) { m.vx = (hsh(i, 7) - .5) * 60; m.vy = -(70 + hsh(i, 9) * 40); m.va = (hsh(i, 2) - .5) * 1.2; m.delay = i * .5; } });
    say('뚜껑이 열렸어요. 기체 분자가 어떻게 될까요?', 3.4);
  }
  function step(dt) {
    t += dt; if (S.msgT > 0) S.msgT -= dt;
    // 추 올리기 (뚜껑을 닫은 뒤 한 번)
    if (S.wt && S.wtU < 1) S.wtU = Math.min(1, S.wtU + dt * 1.4);
    var mR = S.wt ? S.wt * ease(S.wtU) : 0, tgt = clamp((massL() - mR) * KT, -AMAX, AMAX);
    S.a += (tgt - S.a) * Math.min(1, dt * 4);
    var o = boxOrg(), r = inner();
    // 상자 속 분자 · 원자 살짝 흔들림
    S.mols.forEach(function (m) {
      if (drag && drag.m === m) return;
      if (m.inBox) { m.x += m.vx * dt; m.y += m.vy * dt; m.a += m.va * dt;
        if (m.x < r[0] + 50 || m.x > r[0] + r[2] - 50) { m.vx *= -1; m.x = clamp(m.x, r[0] + 50, r[0] + r[2] - 50); }
        if (m.y < r[1] + 40 || m.y > r[1] + r[3] - 40) { m.vy *= -1; m.y = clamp(m.y, r[1] + 40, r[1] + r[3] - 40); } }
    });
    var ib = S.mols.filter(function (m) { return m.inBox && !(drag && drag.m === m); });
    for (var i = 0; i < ib.length; i++) for (var j = i + 1; j < ib.length; j++) { var a = ib[i], b = ib[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1; if (d < 110) { var k = (110 - d) / 2 / d; a.x -= dx * k; a.y -= dy * k; b.x += dx * k; b.y += dy * k; } }
    S.at.forEach(function (p) {
      if (p.u < 1) { p.u = Math.min(1, p.u + dt * 1.6); var e = ease(p.u); p.x = lerp(p.fx, p.tx, e); p.y = lerp(p.fy, p.ty, e); }
    });
    if (S.ph === 4) {
      var left = 0;
      S.prod.forEach(function (m) {
        if (m.gone) return; if (m.delay > 0) { m.delay -= dt; left++; return; }
        m.x += m.vx * dt; m.y += m.vy * dt; m.a += m.va * dt;
        if (!m.out) { if (m.x < 46 || m.x > BXW - 46) { m.vx *= -1; m.x = clamp(m.x, 46, BXW - 46); }
          if (closed() && m.y < 40) { m.vy = Math.abs(m.vy); }
          if (m.y < -10) { m.out = true; } }
        if (m.y < -o.y - 60) m.gone = true; else left++;
      });
      if (!closed() && S.prod.every(function (m) { return m.out; }) && !S.escDone) {
        S.escDone = true;
        if (!done.esc) { done.esc = 1; queue.push('<b>뚜껑을 열었더니</b> 이산화 탄소·물 분자가 빠져나가 상자 쪽이 <b>가벼워졌어요</b> (상자 속 원자 0개)'); }
        say('빠져나간 분자까지 세면 원자의 종류와 수는 그대로예요', 5);
      }
    }
  }
  function bannerText() {
    if (S.msgT > 0 && S.msg) return S.msg;
    if (S.ph === 0) { var k = S.mols.filter(function (m) { return m.inBox; }).length; return k < 3 ? '메테인 분자 1개와 산소 분자 2개를 끌어 상자에 넣어요' : '뚜껑을 끌어 상자를 닫아요'; }
    if (S.ph === 1) return S.wtU < 1 ? '오른쪽 접시에 반응 전 상자와 같은 질량의 추를 올려요' : '저울이 수평이에요. [결합 끊기]를 눌러 반응시켜요';
    if (S.ph === 2) { var k2 = S.slots.filter(function (s) { return s.who; }).length; return '원자를 끌어 점선 자리에 붙여요 (' + k2 + ' / 9)'; }
    if (S.ph === 3) return '뚜껑을 끌어 열어 볼까요?';
    return S.escDone ? '열린 상자 쪽이 가벼워졌어요. [처음으로]로 다시 해 볼 수 있어요' : '기체 분자가 빠져나가는 동안 저울을 보세요';
  }
  function drawBalance(c) {
    var e = ends(S.a);
    box(c, PX - 200, PY + 10, 400, 46, 12, '#c3c9d0', '#8e98a2', 2);
    box(c, PX - 16, PY - 40, 32, 54, 6, '#8e98a2');
    c.save(); c.translate(PX, PY - 40); c.rotate(-S.a); box(c, -L - 10, -9, 2 * L + 20, 18, 9, '#d9dde2', '#8e98a2', 2); c.restore();
    disc(c, PX, PY - 40, 9, '#ffd60a');
    [[e.lx, e.ly], [e.rx, e.ry]].forEach(function (p) { box(c, p[0] - 7, p[1] - 44, 14, 44, 4, '#aab3bd'); box(c, p[0] - 130, p[1] - 52, 260, 12, 6, '#eef1f4', '#aab3bd', 2); });
    // 수평 바늘
    c.save(); c.translate(PX, PY - 40); c.rotate(-S.a); box(c, -3, -70, 6, 60, 3, '#ffd60a'); c.restore();
    txt(c, Math.abs(S.a) < .01 ? '수평' : (S.a > 0 ? '상자 쪽이 무거워요' : '추 쪽이 무거워요'), PX, PY + 42, '#1d2a38', 20, 'center', 800);
    // 추
    if (S.wt) {
      var u = ease(S.wtU), wx = lerp(1060, e.rx, u), wy = lerp(140, e.ry - 52, u);
      box(c, wx - 66, wy - 82, 132, 82, 14, '#8d939a', '#5a6068', 3); box(c, wx - 18, wy - 98, 36, 18, 6, '#6c727a');
      txt(c, '추', wx, wy - 30, '#fff', 30, 'center', 800);
    }
  }
  function drawBox(c) {
    var o = boxOrg();
    c.save(); c.translate(o.x, o.y);
    box(c, 0, 0, BXW, BXH, 18, 'rgba(160,200,240,.10)', 'rgba(200,225,250,.7)', 4);
    if (S.ph >= 2 && S.ph < 3) S.slots.forEach(function (s) { if (!s.who) { c.save(); c.setLineDash([6, 6]); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2.5; c.beginPath(); c.arc(s.x, s.y, R().EL[s.el].r * SC, 0, TAU); c.stroke(); c.restore();
      c.globalAlpha = .55; txt(c, s.el, s.x, s.y + 9, '#ffffff', 22, 'center', 800); c.globalAlpha = 1; } });
    if (S.ph === 2) GH.forEach(function (g) { txt(c, R().NAME[g[0]], g[1] - 60, g[3] + (g[0] === 'CO2' ? 46 : 52), 'rgba(207,224,241,.8)', 18, 'center', 700); });
    if (S.ph === 2) S.slots.forEach(function (s) { if (s.who) R().atom(c, s.x, s.y, s.el, SC); });
    S.at.forEach(function (p) { if (!(drag && drag.p === p) && p.slot === null) R().atom(c, p.x, p.y, p.el, SC); });
    S.prod.forEach(function (m) { if (!m.out && !m.gone) R().drawMol(c, m.f, m.x, m.y, SC, m.a); });
    c.restore();
    // 상자 밖으로 나간 분자 (화면 좌표로)
    S.prod.forEach(function (m) { if (m.out && !m.gone) { c.globalAlpha = clamp(1 + (o.y + m.y) / 160, 0, 1); R().drawMol(c, m.f, o.x + m.x, o.y + m.y, SC, m.a); c.globalAlpha = 1; } });
    S.mols.forEach(function (m) { if (m.inBox && !(drag && drag.m === m)) R().drawMol(c, m.f, m.x, m.y, SC, m.a); });
  }
  function drawLid(c) {
    var p = S.lid === 'on' ? lidPos() : { x: S.lidX, y: S.lidY };
    box(c, p.x - 226, p.y - 13, 452, 26, 10, '#2f7de1', '#1b4f93', 3);
    box(c, p.x - 40, p.y - 30, 80, 20, 8, '#1b4f93');
    txt(c, '뚜껑', p.x, p.y + 8, '#fff', 18, 'center', 800);
  }
  function drawTable(c) {
    var x = TRAY[0], y = TRAY[1], w = TRAY[2];
    box(c, x, y, w, 250, 16, 'rgba(255,255,255,.07)', 'rgba(255,255,255,.2)', 2);
    txt(c, '원소별 원자 수', x + w / 2, y + 38, '#f5f5f7', 24, 'center', 800);
    var cols = [x + 110, x + 250, x + 380];
    txt(c, '원소', cols[0], y + 82, '#9fb3c8', 20); txt(c, '반응 전', cols[1], y + 82, '#9fb3c8', 20); txt(c, '반응 후', cols[2], y + 82, '#9fb3c8', 20);
    [['C', 1], ['H', 4], ['O', 4]].forEach(function (q, i) { var yy = y + 128 + i * 48; R().atom(c, cols[0] - 30, yy - 9, q[0], .9); txt(c, R().EL[q[0]].name, cols[0] + 24, yy, '#f5f5f7', 22, 'center', 700);
      txt(c, q[1] + '개', cols[1], yy, '#f5f5f7', 26, 'center', 800); txt(c, q[1] + '개', cols[2], yy, '#ffd60a', 26, 'center', 800); });
  }
  function draw(c) {
    bg(c); banner(c, bannerText());
    // 반응식 (상자 위)
    txt(c, sub('CH4 + 2O2 → CO2 + 2H2O'), 270, 136, '#cfe0f1', 30, 'center', 800);
    txt(c, '메테인 + 산소 → 이산화 탄소 + 물', 270, 172, '#9fb3c8', 20, 'center', 700);
    if (S.ph === 0) {
      box(c, TRAY[0], TRAY[1], TRAY[2], TRAY[3], 16, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.18)', 2);
      txt(c, '재료', TRAY[0] + 40, TRAY[1] + 34, '#9fb3c8', 20, 'center', 800);
      HOME.forEach(function (h) { txt(c, R().NAME[h[0]] + ' 분자', h[1], 290, '#cfe0f1', 20, 'center', 700); });
      S.mols.forEach(function (m) { if (!m.inBox && !(drag && drag.m === m)) R().drawMol(c, m.f, m.x, m.y, SC, m.a); });
    }
    if (S.ph >= 3 && S.ph <= 4) drawTable(c);
    drawBalance(c); drawBox(c);
    if (S.ph >= 1 || S.lid !== 'rest' || S.ph === 0) drawLid(c);
    if (S.ph === 1 && S.wtU >= 1) bigBtn(c, BTN, '결합 끊기', true);
    if (S.ph === 0 && S.lid === 'rest') { /* 뚜껑은 받침 자리에 */ }
    if (drag && drag.m) R().drawMol(c, drag.m.f, drag.m.x, drag.m.y, SC, drag.m.a);
    if (drag && drag.p) { var o = boxOrg(); R().atom(c, o.x + drag.p.x, o.y + drag.p.y, drag.p.el, SC * 1.08); }
    note(c, '원자와 분자는 아주 크게 그렸어요 · 실제로는 불을 붙이면 순식간에 반응해요');
  }
  function down(x, y) {
    var o = boxOrg();
    if (S.ph === 1 && S.wtU >= 1 && hit(x, y, BTN)) { breakIt(); return true; }
    // 뚜껑
    var lp = S.lid === 'on' ? lidPos() : { x: S.lidX, y: S.lidY };
    if (Math.abs(x - lp.x) < 230 && Math.abs(y - lp.y) < 30) {
      if (S.lid === 'on' && S.ph < 3) { say('반응이 끝날 때까지 뚜껑은 닫아 두어요'); return true; }
      drag = { lid: true, dx: lp.x - x, dy: lp.y - y }; if (S.lid === 'on') { S.lid = 'hand'; if (S.ph === 3) startEscape(); } else S.lid = 'hand'; S.lidX = lp.x; S.lidY = lp.y; return true;
    }
    if (S.ph === 0) {
      for (var i = S.mols.length - 1; i >= 0; i--) { var m = S.mols[i]; if (Math.hypot(x - m.x, y - m.y) < 56) { drag = { m: m, dx: m.x - x, dy: m.y - y }; m.inBox = false; return true; } }
    }
    if (S.ph === 2) {
      var lx = x - o.x, ly = y - o.y, best = null, bd = 40;
      S.at.forEach(function (p) { var d = Math.hypot(lx - p.x, ly - p.y); if (d < bd) { bd = d; best = p; } });
      if (best) { if (best.slot !== null) { S.slots[best.slot].who = null; best.slot = null; } best.u = 1; drag = { p: best, dx: best.x - lx, dy: best.y - ly }; return true; }
    }
    return false;
  }
  function move(x, y) {
    if (!drag) return;
    if (drag.lid) { S.lidX = x + drag.dx; S.lidY = y + drag.dy; return; }
    if (drag.m) { drag.m.x = x + drag.dx; drag.m.y = y + drag.dy; return; }
    if (drag.p) { var o = boxOrg(), r = inner(); drag.p.x = clamp(x - o.x + drag.dx, r[0] - o.x + 20, r[0] - o.x + r[2] - 20); drag.p.y = clamp(y - o.y + drag.dy, r[1] - o.y + 20, r[1] - o.y + r[3] - 20); }
  }
  function up() {
    if (!drag) return; var d = drag; drag = null;
    if (d.lid) {
      var lp = lidPos();
      if (Math.abs(S.lidX - lp.x) < 140 && Math.abs(S.lidY - lp.y) < 70) {
        if (S.ph === 0 && S.mols.filter(function (m) { return m.inBox; }).length < 3) { say('분자를 모두 넣고 닫아요'); S.lid = 'rest'; S.lidX = REST.x; S.lidY = REST.y; return; }
        S.lid = 'on';
        if (S.ph === 0) { S.ph = 1; S.wt = massL(); S.wtU = 0; }
        else if (S.ph === 4 && !S.escDone) say('뚜껑을 다시 닫으면 남은 분자는 빠져나가지 못해요');
        return;
      }
      S.lid = 'rest'; S.lidX = REST.x; S.lidY = REST.y; return;
    }
    if (d.m) {
      var m = d.m;
      if (inBox(m.x, m.y) && S.ph === 0) { m.inBox = true; var r = inner(); m.x = clamp(m.x, r[0] + 50, r[0] + r[2] - 50); m.y = clamp(m.y, r[1] + 40, r[1] + r[3] - 40); var a = Math.random() * TAU; m.vx = Math.cos(a) * 28; m.vy = Math.sin(a) * 28; }
      else { m.inBox = false; m.x = m.hx; m.y = m.hy; m.a = 0; }
      return;
    }
    if (d.p) {
      var p = d.p, best = -1, bd = 44;
      S.slots.forEach(function (s, i) { if (s.who || s.el !== p.el) return; var dd = Math.hypot(s.x - p.x, s.y - p.y); if (dd < bd) { bd = dd; best = i; } });
      if (best >= 0) { S.slots[best].who = p; p.slot = best; p.x = S.slots[best].x; p.y = S.slots[best].y; }
      else { var near = S.slots.some(function (s) { return !s.who && Math.hypot(s.x - p.x, s.y - p.y) < 44; }); if (near) say(R().EL[p.el].name + ' 원자는 ' + p.el + ' 자리에만 붙어요', 2.6); }
      if (S.slots.every(function (s) { return s.who; })) finish();
    }
  }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: reset,
    info: function () { return { n: (done.box ? 1 : 0) + (done.esc ? 1 : 0) }; }, take: function () { return queue.splice(0); }, _s: function () { return S; }, _o: boxOrg };
}

/* =====================================================================
   2. 강철 솜 · 열린 곳(토치) / 닫힌 병(볼록 렌즈와 햇빛)
   ===================================================================== */
function createWool() {
  ensure();
  var X0 = 60, X1 = 560, PYs = 560, BYs = 700, WX = 310, WY = 470;   // 저울, 강철 솜 자리
  var MC = { x: 860, y: 340, r: 190 }, SITES = 10;
  var CH = [[40, 92, 270, 52], [330, 92, 270, 52]];
  var TOOLREST = [{ x: 900, y: 676 }, { x: 860, y: 652 }], FOC = 220;
  var S, mode = 0, queue = [], drag = null, t = 0, done = {};
  /* 철 원자 덩어리 (돋보기 안, 돋보기 중심 기준) */
  var FE = [], SIT = [];
  (function () {
    var rows = [[-84, 4], [-42, 5], [0, 6], [42, 5]];
    rows.forEach(function (rw, ri) { for (var i = 0; i < rw[1]; i++) FE.push({ x: (i - (rw[1] - 1) / 2) * 42, y: 30 + rw[0] + 42 }); });
    // 겉면 자리: 윗줄 위 4, 둘째 줄 양 끝 2, 셋째 줄 양 끝 2, 윗줄 사이 2
    // 겉면 자리 (돋보기 가운데 기준). 두 자리씩 짝지어 산소 분자 하나가 붙는다
    SIT = [[-42, -46], [0, -46], [42, -46], [100, -24], [-100, -24], [-128, 40], [128, 40], [128, 104], [-128, 104], [-21, 148]];
  })();
  function reset() {
    S = { u: 0, tool: { x: TOOLREST[mode].x, y: TOOLREST[mode].y }, held: false, heat: 0, o2: [], att: [], fly: [], m0: mode ? 155.4 : 5.0, rec: false, msg: '', msgT: 0, spk: 0 };
    var n = mode ? 5 : 4; for (var i = 0; i < n; i++) S.o2.push(newO2(i));
    drag = null;
  }
  function newO2(i) { var a = hsh(i, 4) * TAU; return { x: (hsh(i, 1) - .5) * 240, y: -136 + hsh(i, 2) * 36, vx: Math.cos(a) * 30, vy: Math.sin(a) * 18, a: hsh(i, 3) * TAU, va: (hsh(i, 5) - .5) * 1.6, tgt: null, u: 0 }; }
  function say(m, d) { S.msg = m; S.msgT = d || 3.6; }
  function mass() { return mode ? S.m0 : S.m0 + .5 * S.att.length / SITES; }
  /* 불꽃(또는 햇빛이 모이는 점)의 위치 */
  function woolY() { return mode ? 512 : 484; }
  function hot() { return mode ? { x: S.tool.x, y: S.tool.y + FOC } : { x: S.tool.x - 150, y: S.tool.y }; }
  function touching() { if (!S.held) return false; var h = hot(); return Math.hypot(h.x - WX, h.y - woolY()) < (mode ? 44 : 56); }
  function step(dt) {
    t += dt; if (S.msgT > 0) S.msgT -= dt;
    var on = touching() && S.u < 1;
    S.heat += ((on ? 1 : 0) - S.heat) * Math.min(1, dt * 5);
    if (on) S.u = Math.min(1, S.u + dt * .2);
    var want = Math.floor(S.u * SITES / 2 + 1e-6);              // 결합해야 할 산소 분자 수
    var busy = S.att.length / 2 + S.fly.length;
    while (busy < want) {
      var cand = S.o2.filter(function (m) { return !m.tgt; }); if (!cand.length) break;
      var m = cand[0], k = S.att.length + S.fly.length * 2; m.tgt = [SIT[k], SIT[k + 1]]; m.u = 0; m.sx = m.x; m.sy = m.y; S.fly.push(m); S.o2.splice(S.o2.indexOf(m), 1); busy++;
      if (!mode) { var nw = newO2(Math.floor(t * 10) + S.att.length + 7); nw.x = nw.vx > 0 ? -130 : 130; S.o2.push(nw); }
    }
    S.o2.forEach(function (m) { m.x += m.vx * dt; m.y += m.vy * dt; m.a += m.va * dt;
      if (m.x < -130 || m.x > 130) { m.vx *= -1; m.x = clamp(m.x, -130, 130); }
      if (m.y < -136 || m.y > -100) { m.vy *= -1; m.y = clamp(m.y, -136, -100); } });
    for (var a = 0; a < S.o2.length; a++) for (var b = a + 1; b < S.o2.length; b++) { var A = S.o2[a], B = S.o2[b], dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy) || 1; if (d < 84) { var k = (84 - d) / 2 / d; A.x -= dx * k; A.y -= dy * k; B.x += dx * k; B.y += dy * k; } }
    for (var i = S.fly.length - 1; i >= 0; i--) {
      var f = S.fly[i]; f.u = Math.min(1, f.u + dt * 1.1);
      if (f.u >= 1) { S.att.push(f.tgt[0], f.tgt[1]); S.fly.splice(i, 1); }
    }
    if (S.u >= 1 && !S.fly.length && S.att.length >= SITES && !S.rec) {
      S.rec = true;
      if (mode) { done.b = 1; queue.push('<b>닫힌 병째</b> ' + g1(S.m0) + ' g → <b>' + g1(mass()) + ' g</b> · 같아요 (병 속 산소가 철과 결합)'); say('병 속 산소가 철 원자와 결합했어요. 병째 재면 질량이 그대로예요', 5); }
      else { done.a = 1; queue.push('<b>강철 솜만</b> ' + g1(S.m0) + ' g → <b>' + g1(mass()) + ' g</b> · 늘어났어요 (공기 중 산소가 결합)'); say('공기 중 산소가 결합한 만큼 늘었어요', 5); }
    }
    if (on && Math.random() < dt * 30) S.spk = t;
  }
  function bannerText() {
    if (S.msgT > 0 && S.msg) return S.msg;
    if (S.u <= 0) return mode ? '볼록 렌즈를 끌어 햇빛이 모이는 점을 병 속 강철 솜에 맞춰요' : '토치를 끌어 불꽃 끝을 강철 솜에 대어요';
    if (S.u < 1) return touching() ? '타고 있어요. 저울 숫자와 돋보기를 지켜봐요' : (mode ? '햇빛이 모이는 점을 강철 솜에 계속 맞춰요' : '불꽃을 강철 솜에 계속 대어요');
    return mode ? '[강철 솜만]도 해 보고 결과를 비교해요' : '[닫힌 병째]도 해 보고 결과를 비교해요';
  }
  function drawWool(c, x, y, u) {
    var r = Math.round(170 - u * 120), g = Math.round(176 - u * 130), b = Math.round(184 - u * 136); c.strokeStyle = 'rgb(' + r + ',' + g + ',' + b + ')'; c.lineWidth = 2;
    for (var i = 0; i < 46; i++) { var a = hsh(i, 5) * 6.28, rx = 34 + hsh(i, 6) * 20, ry = 12 + hsh(i, 7) * 10; c.beginPath(); c.ellipse(x + (hsh(i, 8) - .5) * 36, y + (hsh(i, 9) - .5) * 18, rx, ry, a, 0, TAU); c.stroke(); }
    if (S.heat > .1) for (var j = 0; j < 16; j++) { var q = (t * 1.3 + j / 16) % 1; c.globalAlpha = S.heat * (.4 + .6 * Math.abs(Math.sin(t * 8 + j))); disc(c, x + (hsh(j, 11) - .5) * 80, y + (hsh(j, 12) - .5) * 30 - q * 10, 3.2, '#ffb347'); } c.globalAlpha = 1;
  }
  function drawTorch(c) {
    var p = S.tool;
    c.save(); c.translate(p.x, p.y);
    box(c, 20, -26, 130, 52, 14, '#d94a3a', '#8e2a20', 3); txt(c, '토치', 85, 8, '#fff', 20, 'center', 800);
    box(c, -60, -10, 84, 20, 6, '#9aa3ad', '#6c747d', 2); box(c, 4, -16, 18, 32, 6, '#4a535c');
    c.restore();
    if (S.held) { var fx = p.x - 62, fy = p.y; for (var i = 0; i < 3; i++) { var h = 110 - i * 30, w = 16 - i * 4, sw = Math.sin(t * 14 + i) * 3;
      c.fillStyle = ['rgba(90,140,255,.55)', 'rgba(140,190,255,.75)', 'rgba(230,240,255,.85)'][i]; c.beginPath(); c.moveTo(fx, fy - w); c.quadraticCurveTo(fx - h * .6, fy - w + sw, fx - h, fy + sw); c.quadraticCurveTo(fx - h * .6, fy + w + sw, fx, fy + w); c.closePath(); c.fill(); } }
  }
  function hotTorch() { return { x: S.tool.x, y: S.tool.y - 150 }; }
  function drawLens(c) {
    var p = S.tool, h = hot();
    if (S.held) { c.fillStyle = 'rgba(255,236,150,.16)'; c.beginPath(); c.moveTo(p.x - 70, p.y - 6); c.lineTo(p.x + 70, p.y - 6); c.lineTo(h.x + 4, h.y); c.lineTo(h.x - 4, h.y); c.closePath(); c.fill();
      // 위에서 오는 햇빛 (나란한 빛)
      c.strokeStyle = 'rgba(255,224,120,.55)'; c.lineWidth = 2; for (var i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(p.x + i * 30, p.y - 120); c.lineTo(p.x + i * 30, p.y - 6); c.stroke(); c.beginPath(); c.moveTo(p.x + i * 30, p.y + 4); c.lineTo(h.x, h.y); c.stroke(); }
      disc(c, h.x, h.y, 7 + S.heat * 5, 'rgba(255,240,170,.95)'); }
    c.save(); c.translate(p.x, p.y); c.fillStyle = 'rgba(190,225,255,.45)'; c.beginPath(); c.ellipse(0, 0, 76, 16, 0, 0, TAU); c.fill(); c.strokeStyle = '#cfe0f1'; c.lineWidth = 3; c.stroke();
    box(c, 74, -6, 90, 12, 6, '#7a5a3a'); c.restore();
    txt(c, '볼록 렌즈', p.x + 120, p.y + 34, '#cfe0f1', 20, 'center', 800);
  }
  function drawFlask(c) {
    // 둥근 유리병 + 마개 (강철 솜이 안에)
    c.save(); c.fillStyle = 'rgba(190,220,250,.12)'; c.strokeStyle = 'rgba(210,232,252,.8)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(WX - 34, 312); c.lineTo(WX - 34, 362); c.bezierCurveTo(WX - 150, 380, WX - 160, PYs - 14, WX - 100, PYs - 12); c.lineTo(WX + 100, PYs - 12); c.bezierCurveTo(WX + 160, PYs - 14, WX + 150, 380, WX + 34, 362); c.lineTo(WX + 34, 312); c.closePath(); c.fill(); c.stroke();
    box(c, WX - 44, 290, 88, 30, 8, '#7a5a3a', '#4e3a26', 2); c.restore();
    txt(c, '마개로 막은 병', WX - 80, 340, '#cfe0f1', 20, 'right', 800);
  }
  function drawMag(c) {
    var x = MC.x, y = MC.y, r = MC.r;
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    c.fillStyle = '#0c1824'; c.fillRect(x - r, y - r, 2 * r, 2 * r);
    txt(c, mode ? '병 속 공기' : '공기', x, y - r + 34, 'rgba(207,224,241,.75)', 18, 'center', 700);
    FE.forEach(function (a) { R().atom(c, x + a.x, y + a.y, 'Fe', 1); });
    S.att.forEach(function (s) { R().atom(c, x + s[0], y + s[1], 'O', 1); });
    S.fly.forEach(function (f) {
      var u = ease(f.u), sp = clamp((f.u - .55) / .45, 0, 1), mx = lerp(f.sx, (f.tgt[0][0] + f.tgt[1][0]) / 2, Math.min(1, u / .7)), my = lerp(f.sy, (f.tgt[0][1] + f.tgt[1][1]) / 2 - 30, Math.min(1, u / .7));
      if (sp <= 0) R().drawMol(c, 'O2', x + mx, y + my, 1, f.a);
      else { [0, 1].forEach(function (k) { var tx = f.tgt[k][0], ty = f.tgt[k][1], ox = mx + (k ? 16 : -16); R().atom(c, x + lerp(ox, tx, ease(sp)), y + lerp(my, ty, ease(sp)), 'O', 1); }); }
    });
    S.o2.forEach(function (m) { R().drawMol(c, 'O2', x + m.x, y + m.y, 1, m.a); });
    c.restore();
    lensFrame(c, x, y, r, '돋보기로 본 강철 솜의 겉면');
    var nO = S.att.length;
    txt(c, '철 원자 ' + FE.length + '개 · 결합한 산소 원자 ' + nO + '개', x, y + r + 40, '#f5f5f7', 22, 'center', 800);
    if (mode) txt(c, '병 속 산소 분자 ' + S.o2.length + '개 남음', x, y + r + 70, '#9fb3c8', 20, 'center', 700);
    else txt(c, '산소 분자는 공기에서 계속 와요', x, y + r + 70, '#9fb3c8', 20, 'center', 700);
  }
  function draw(c) {
    bg(c); banner(c, bannerText());
    CH.forEach(function (r, i) { box(c, r[0], r[1], r[2], r[3], 14, i === mode ? '#2997ff' : 'rgba(255,255,255,.08)', i === mode ? null : 'rgba(255,255,255,.3)', 2); txt(c, i ? '닫힌 병째' : '강철 솜만', r[0] + r[2] / 2, r[1] + 36, '#fff', 24, 'center', 800); });
    scale(c, X0, X1, PYs, BYs, g1(mass()), true);
    if (mode) { drawFlask(c); drawWool(c, WX, woolY(), S.u); }
    else { // 증발 접시 위 강철 솜
      c.fillStyle = '#e9e4da'; c.beginPath(); c.moveTo(WX - 110, PYs - 60); c.quadraticCurveTo(WX, PYs + 10, WX + 110, PYs - 60); c.closePath(); c.fill(); c.fillStyle = '#cfc8bb'; c.beginPath(); c.ellipse(WX, PYs - 60, 110, 13, 0, 0, TAU); c.fill();
      rr2(c, WX - 34, PYs - 24, 68, 14, '#d8d2c6'); drawWool(c, WX, woolY(), S.u); }
    drawMag(c);
    if (mode) drawLens(c); else drawTorch(c);
    note(c, mode ? '원자는 아주 크게, 산소 분자 수는 줄여서 그렸어요 · 숫자는 예로 든 값' : '원자는 아주 크게 그렸어요 · 숫자는 예로 든 값');
  }
  function rr2(c, x, y, w, h, col) { box(c, x, y, w, h, 5, col); }
  function setMode(m) { if (m === mode) return; mode = m; reset(); say(m ? '닫힌 병째 재어 봐요' : '강철 솜만 저울에 올려 재어 봐요', 2.4); }
  function hitTool(x, y) { var p = S.tool; return mode ? (x > p.x - 90 && x < p.x + 170 && Math.abs(y - p.y) < 36) : (x > p.x - 70 && x < p.x + 160 && Math.abs(y - p.y) < 40); }
  function down(x, y) {
    for (var i = 0; i < 2; i++) if (hit(x, y, CH[i])) { setMode(i); return true; }
    if (hitTool(x, y)) { drag = { dx: S.tool.x - x, dy: S.tool.y - y }; S.held = true; return true; }
    return false;
  }
  function move(x, y) { if (!drag) return; S.tool.x = clamp(x + drag.dx, 90, 1040); S.tool.y = clamp(y + drag.dy, mode ? 160 : 180, 700); if (!mode && S.tool.x - 70 < X1 && S.tool.y > PYs - 40) S.tool.y = PYs - 40; }
  function up() { if (!drag) return; drag = null; S.held = false; S.tool = { x: TOOLREST[mode].x, y: TOOLREST[mode].y }; }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, setMode: setMode,
    info: function () { return { n: (done.a ? 1 : 0) + (done.b ? 1 : 0) }; }, take: function () { return queue.splice(0); } };
}

/* =====================================================================
   3. 다르게 해 보기 · 설탕을 물에 녹이기 (물리 변화)
   ===================================================================== */
function createSugar() {
  ensure();
  var X0 = 60, X1 = 600, PYs = 560, BYs = 700, BKX = 250, BKW = 210, BKH = 230, CUBE0 = { x: 480, y: PYs - 40 };
  var MC = { x: 880, y: 330, r: 190 }, NS = 8, NW = 12;
  var S, queue = [], drag = null, t = 0, done = {};
  function reset() {
    S = { cube: { x: CUBE0.x, y: CUBE0.y, at: 'pan' }, d: 0, sug: [], wat: [], before: 260.0, rec: false, msg: '', msgT: 0 };
    for (var i = 0; i < NW; i++) { var a = hsh(i, 3) * TAU; S.wat.push({ x: (hsh(i, 1) - .5) * 300, y: (hsh(i, 2) - .5) * 300, vx: Math.cos(a) * 40, vy: Math.sin(a) * 40, a: hsh(i, 4) * TAU, va: (hsh(i, 5) - .5) * 2 }); }
    for (var j = 0; j < NS; j++) S.sug.push({ x: ((j % 4) - 1.5) * 50 + (Math.floor(j / 4) ? 25 : 0) - 12, y: 104 + Math.floor(j / 4) * 44, vx: 0, vy: 0, free: false, rel: (j + 1) / (NS + 1) });
    drag = null;
  }
  function say(m, d) { S.msg = m; S.msgT = d || 3.6; }
  function reading() { var m = 100.0 + 150.0; if (S.cube.at !== 'hand') m += 10.0; return m; }
  function inBeaker(x, y) { return x > BKX - BKW / 2 && x < BKX + BKW / 2 && y > PYs - 18 - BKH - 60 && y < PYs - 18; }
  function onPan(x, y) { return x > X0 && x < X1 && y > PYs - 160 && y < PYs + 10; }
  function step(dt) {
    t += dt; if (S.msgT > 0) S.msgT -= dt;
    if (S.cube.at === 'water' && S.d < 1) { S.d = Math.min(1, S.d + dt * .16); }
    S.sug.forEach(function (s) { if (!s.free && S.cube.at === 'water' && S.d >= s.rel) { s.free = true; var a = Math.random() * TAU; s.vx = Math.cos(a) * 30; s.vy = -20 - Math.random() * 30; } });
    function wander(p, lim) { p.x += p.vx * dt; p.y += p.vy * dt; if (p.x < -lim || p.x > lim) { p.vx *= -1; p.x = clamp(p.x, -lim, lim); } if (p.y < -lim || p.y > lim) { p.vy *= -1; p.y = clamp(p.y, -lim, lim); } }
    S.wat.forEach(function (w) { wander(w, 150); w.a += w.va * dt; });
    S.sug.forEach(function (s) { if (s.free) { s.vx += (Math.random() - .5) * 60 * dt; s.vy += (Math.random() - .5) * 60 * dt; var sp = Math.hypot(s.vx, s.vy); if (sp > 40) { s.vx *= 40 / sp; s.vy *= 40 / sp; } wander(s, 140); } });
    var P = S.wat.slice(); if (S.cube.at === 'water') S.sug.forEach(function (q) { P.push(q); });
    for (var i = 0; i < P.length; i++) for (var j = i + 1; j < P.length; j++) { var A = P[i], B = P[j], dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy) || 1; if (d < 60) { var k = (60 - d) / 2 / d, fa = A.free === false ? 0 : 1, fb = B.free === false ? 0 : 1; if (!fa && !fb) continue; var sa = fa / (fa + fb) * 2, sb = fb / (fa + fb) * 2; A.x -= dx * k * sa; A.y -= dy * k * sa; B.x += dx * k * sb; B.y += dy * k * sb; } }
    if (S.d >= 1 && !S.rec) { S.rec = true; done.s = 1; queue.push('<b>설탕 녹이기</b> ' + g1(S.before) + ' g → <b>' + g1(reading()) + ' g</b> · 같아요 · 설탕 입자 ' + NS + '개 그대로'); say('설탕은 보이지 않게 흩어졌지만 입자 수도 질량도 그대로예요', 5); }
  }
  function bannerText() {
    if (S.msgT > 0 && S.msg) return S.msg;
    if (S.cube.at === 'hand') return '들고 있는 동안은 저울이 설탕을 재지 못해요. 비커 위에 놓아요';
    if (S.cube.at === 'pan') return '저울 위 설탕 덩어리를 끌어 비커의 물에 넣어요';
    return S.d < 1 ? '설탕이 녹고 있어요. 돋보기와 저울 숫자를 함께 봐요' : '다 녹았어요. 저울 숫자를 처음과 비교해 봐요';
  }
  function cube(c, x, y, k) {
    if (k <= .02) return; var s = 26 * Math.sqrt(k);
    [[-1, 0], [1, 0], [0, -1]].forEach(function (q) { box(c, x + q[0] * s * 1.05 - s, y + q[1] * s * 1.9 - s * 1.9, s * 2, s * 1.9, 4, '#fbfbf7', '#c9c6bd', 2); });
  }
  function sugarP(c, x, y, s) {
    c.save(); c.translate(x, y); c.beginPath(); for (var i = 0; i < 6; i++) { var a = i * TAU / 6 + .52; c.lineTo(Math.cos(a) * 17 * s, Math.sin(a) * 17 * s); } c.closePath();
    c.fillStyle = '#ffe3a3'; c.fill(); c.strokeStyle = '#b68b2c'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#5a4210'; c.font = '800 ' + Math.round(11 * s) + 'px ' + F; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('설탕', 0, 1); c.textBaseline = 'alphabetic'; c.restore();
  }
  function drawBeaker(c) {
    var x0 = BKX - BKW / 2, yb = PYs - 12, yt = yb - BKH, wl = yb - BKH * .72;
    c.fillStyle = 'rgba(120,180,255,.28)'; c.fillRect(x0 + 6, wl, BKW - 12, yb - wl - 6);
    c.strokeStyle = 'rgba(210,232,252,.85)'; c.lineWidth = 4; c.beginPath(); c.moveTo(x0 - 8, yt); c.lineTo(x0, yt + 8); c.lineTo(x0, yb); c.lineTo(x0 + BKW, yb); c.lineTo(x0 + BKW, yt + 8); c.lineTo(x0 + BKW + 8, yt); c.stroke();
    if (S.cube.at === 'water') cube(c, BKX, yb - 8, 1 - S.d);
    txt(c, '물', BKX, wl + 40, 'rgba(207,224,241,.9)', 22, 'center', 800);
  }
  function drawMag(c) {
    var x = MC.x, y = MC.y, r = MC.r;
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); c.fillStyle = '#0c2238'; c.fillRect(x - r, y - r, 2 * r, 2 * r);
    S.wat.forEach(function (w) { R().drawMol(c, 'H2O', x + w.x, y + w.y, .9, w.a); });
    if (S.cube.at === 'water') S.sug.forEach(function (s) { sugarP(c, x + s.x, y + s.y, 1.5); });
    c.restore();
    lensFrame(c, x, y, r, '돋보기로 본 비커 속');
    var inW = S.cube.at === 'water';
    txt(c, '물 분자 ' + NW + '개' + (inW ? ' · 설탕 입자 ' + NS + '개' : ''), x, y + r + 40, '#f5f5f7', 22, 'center', 800);
    txt(c, inW ? (S.d < 1 ? '설탕 입자가 물 분자 사이로 흩어지는 중' : '흩어져도 설탕 입자 수는 그대로') : '설탕은 아직 물 밖에 있어요', x, y + r + 70, '#9fb3c8', 20, 'center', 700);
  }
  function draw(c) {
    bg(c); banner(c, bannerText());
    scale(c, X0, X1, PYs, BYs, g1(reading()), true);
    drawBeaker(c);
    if (S.cube.at === 'pan') { box(c, CUBE0.x - 50, PYs - 22, 100, 10, 4, '#f3efe6'); cube(c, S.cube.x, S.cube.y + 20, 1); }
    drawMag(c);
    if (S.cube.at === 'hand') cube(c, S.cube.x, S.cube.y + 20, 1);
    note(c, '물 분자와 설탕 입자는 아주 크게, 수는 줄여서 그렸어요 · 숫자는 예로 든 값');
  }
  function down(x, y) {
    if (S.cube.at === 'pan' && Math.abs(x - S.cube.x) < 60 && y > S.cube.y - 80 && y < S.cube.y + 30) { drag = { dx: S.cube.x - x, dy: S.cube.y - y }; S.cube.at = 'hand'; return true; }
    if (S.cube.at === 'water' && S.d < .05) { say('이미 물에 넣었어요. 녹는 모습을 지켜봐요', 2.4); return true; }
    return false;
  }
  function move(x, y) { if (!drag) return; S.cube.x = clamp(x + drag.dx, 40, 1080); S.cube.y = clamp(y + drag.dy, 120, 700); }
  function up() {
    if (!drag) return; drag = null;
    if (inBeaker(S.cube.x, S.cube.y)) { S.cube.at = 'water'; S.d = 0; S.before = 260.0; say('설탕을 물에 넣었어요', 2.2); return; }
    if (onPan(S.cube.x, S.cube.y)) { S.cube.at = 'pan'; S.cube.x = CUBE0.x; S.cube.y = CUBE0.y; return; }
    S.cube.at = 'pan'; S.cube.x = CUBE0.x; S.cube.y = CUBE0.y; say('설탕을 저울 위 비커에 넣어요', 2.4);
  }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: reset,
    info: function () { return { n: done.s ? 1 : 0 }; }, take: function () { return queue.splice(0); } };
}

/* 정리·표지에서 쓰는 작은 그림 */
function fePatch(c, x, y, nO, s) {
  ensure(); s = s || 1;
  var pts = [[-42, 0], [0, 0], [42, 0], [-21, 36], [21, 36]];
  pts.forEach(function (p) { R().atom(c, x + p[0] * s, y + p[1] * s, 'Fe', s); });
  var os = [[-21, -36], [21, -36], [-63, -12], [63, -12]];
  for (var i = 0; i < nO && i < os.length; i++) R().atom(c, x + os[i][0] * s, y + os[i][1] * s, 'O', s);
}

window.RX6 = { createBox: createBox, createWool: createWool, createSugar: createSugar, scale: scale, fePatch: fePatch, ensure: ensure };
})();
