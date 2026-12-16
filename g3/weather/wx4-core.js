/* 날씨와 기후 변화 4차시 실험 core (교사 화면과 학생 태블릿이 함께 씀) · 전역 WX4
   - createTrend     : 공개 자료 그래프(이산화 탄소·메테인·지구 평균 기온) 위에 자를 끌어 추세선 긋기
   - createGreenhouse: 굴뚝·자동차에서 온실 기체를 끌어 대기에 넣거나 숲으로 끌어 빼며 지표 온도와 에너지 출입 보기
   - createDisaster  : 가운데 「지구 평균 기온 상승」에서 재난 카드로 선을 끌어 잇기
   자료: 이산화 탄소 NOAA GML 마우나로아 연평균(1959~2025) · 메테인 NOAA GML 전 지구 연평균(1984~2025)
         · 지구 평균 기온 NASA GISTEMP v4 연평균(1880~2025, 1951~1980년 평균과의 차이). 연도별 값만 가져와 새로 그림.
   과학 약속(온실 기체 실험): 한 층 대기 모형. 태양에서 들어오는 에너지는 끝까지 그대로(240, 반사분 생략).
     지표 방출 σT⁴, 대기 흡수율 ε(온실 기체가 많을수록 큼), 대기는 위·아래로 반씩 방출 → 우주로 나감 = σT⁴(1 − ε/2).
     들어옴 > 나감이면 지표 온도가 올라가고, 다시 들어옴 = 나감(복사 평형)이 되면 멈춘다. 온도 변화 크기·빠르기는 과장.
   공통 틀: step(dt) · draw(c) · down(x,y) · move(x,y) · up() · take() · info() · reset() · 캔버스 1120×760
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
var F = 'Pretendard Variable, Pretendard, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 24) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function rr(c, x, y, w, h, r, fill) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } }
function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
function arrow(c, x1, y1, x2, y2, col, w) { w = w || 4; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(12, w * 2.2)), hw = Math.max(h * .55, w * 1.1), bx = x2 - ux * h, by = y2 - uy * h;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'butt'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.fill(); }
function tagBox(c, s, x, y, col, px, bg) { px = px || 20; c.font = '700 ' + px + 'px ' + F; var w = c.measureText(s).width + 22; rr(c, x - w / 2, y - px * 1.05, w, px * 1.55, 9, bg || 'rgba(10,14,22,.82)'); txt(c, s, x, y, col, px); }
function wrap(c, s, x, y, maxW, lh, col, px, al, wt) { c.font = (wt || 700) + ' ' + px + 'px ' + F; var lines = [], l = ''; String(s).split(' ').forEach(function (w) { var t = l ? l + ' ' + w : w; if (c.measureText(t).width > maxW && l) { lines.push(l); l = w; } else l = t; }); if (l) lines.push(l); lines.forEach(function (t, i) { txt(c, t, x, y + i * lh, col, px, al, wt); }); return lines.length; }
function sgn(v) { var r = Math.round(v * 10) / 10; return (r > 0 ? '+' : r < 0 ? '−' : '') + Math.abs(r).toFixed(1); }
var CO2=[315.98,316.91,317.64,318.45,318.99,319.62,320.04,321.37,322.18,323.05,324.62,325.68,326.32,327.46,329.68,330.19,331.13,332.03,333.84,335.41,336.84,338.76,340.12,341.48,343.15,344.87,346.35,347.61,349.31,351.69,353.20,354.45,355.70,356.54,357.21,358.96,360.97,362.74,363.88,366.84,368.54,369.71,371.32,373.45,375.98,377.70,379.98,382.09,384.02,385.83,387.64,390.10,391.85,394.06,396.74,398.81,401.01,404.41,406.76,408.72,411.65,414.21,416.41,418.53,421.08,424.61,427.35],CO2Y=1959;
var CH4=[1644.8,1657.3,1670.1,1682.7,1693.2,1704.5,1714.5,1724.8,1735.5,1736.5,1742.0,1748.9,1751.3,1754.5,1765.5,1772.3,1773.2,1771.3,1772.7,1777.3,1777.0,1774.3,1775.0,1781.4,1787.0,1793.5,1798.9,1803.1,1808.1,1813.4,1822.5,1834.3,1843.1,1849.6,1857.3,1866.5,1878.7,1894.8,1910.9,1921.4,1929.4,1935.7],CH4Y=1984;
var TMP=[-0.17,-0.09,-0.11,-0.17,-0.28,-0.34,-0.32,-0.36,-0.18,-0.11,-0.36,-0.23,-0.28,-0.31,-0.31,-0.23,-0.12,-0.11,-0.28,-0.18,-0.09,-0.16,-0.28,-0.38,-0.47,-0.26,-0.22,-0.38,-0.42,-0.48,-0.43,-0.44,-0.36,-0.35,-0.16,-0.14,-0.36,-0.46,-0.30,-0.28,-0.27,-0.19,-0.28,-0.27,-0.27,-0.22,-0.11,-0.22,-0.20,-0.36,-0.16,-0.09,-0.16,-0.29,-0.13,-0.20,-0.15,-0.03,-0.00,-0.02,0.12,0.18,0.06,0.09,0.20,0.10,-0.07,-0.03,-0.11,-0.11,-0.17,-0.07,0.01,0.08,-0.13,-0.14,-0.19,0.05,0.06,0.03,-0.03,0.06,0.03,0.05,-0.20,-0.11,-0.06,-0.02,-0.08,0.05,0.03,-0.08,0.01,0.16,-0.07,-0.01,-0.10,0.18,0.07,0.16,0.26,0.32,0.14,0.32,0.15,0.12,0.18,0.32,0.39,0.27,0.45,0.41,0.22,0.23,0.31,0.45,0.33,0.47,0.61,0.38,0.40,0.54,0.63,0.62,0.54,0.68,0.64,0.67,0.55,0.66,0.73,0.61,0.65,0.68,0.75,0.90,1.01,0.92,0.85,0.98,1.01,0.85,0.89,1.17,1.28,1.19],TMPY=1880;

/* ============================================================
   1. 자료 탐구 · 추세선 긋기
   ============================================================ */
var GR = [
  { k: 'co2', name: '이산화 탄소', d: CO2, y0: CO2Y, lo: 300, hi: 440, step: 20, unit: 'ppm', axis: '농도 (ppm)', src: '출처: NOAA GML 마우나로아 관측소 연평균', col: '#64d2ff', line: true, fmt: function (v) { return Math.round(v) + ' ppm'; } },
  { k: 'ch4', name: '메테인', d: CH4, y0: CH4Y, lo: 1600, hi: 1960, step: 60, unit: 'ppb', axis: '농도 (ppb)', src: '출처: NOAA GML 전 지구 연평균', col: '#bf9bff', line: true, fmt: function (v) { return Math.round(v) + ' ppb'; } },
  { k: 'tmp', name: '지구 평균 기온', d: TMP, y0: TMPY, lo: -0.6, hi: 1.4, step: 0.4, unit: '℃', axis: '1951~1980년 평균과의 차이 (℃)', src: '출처: NASA GISTEMP v4 연평균', col: '#ff9f43', line: false, fmt: function (v) { return sgn(v) + ' ℃'; } }
];
function fit(d) { var n = d.length, sx = 0, sy = 0, sxx = 0, sxy = 0; for (var i = 0; i < n; i++) { sx += i; sy += d[i]; sxx += i * i; sxy += i * d[i]; } var b = (n * sxy - sx * sy) / (n * sxx - sx * sx); return { b: b, a: (sy - b * sx) / n }; }
function createTrend() {
  var GX0 = 150, GX1 = 1060, GY0 = 150, GY1 = 610, out = [], t = 0, S;
  function reset() { S = { g: 0, drag: null, mine: [null, null, null], ok: [false, false, false], miss: [0, 0, 0], all: false }; }
  reset();
  function say(s) { out.push(s); }
  var G = function () { return GR[S.g]; };
  function X(i, g) { return GX0 + (GX1 - GX0) * i / (g.d.length - 1); }
  function Y(v, g) { return GY1 - (GY1 - GY0) * (v - g.lo) / (g.hi - g.lo); }
  function judge() {
    var g = G(), L = S.mine[S.g], dy = L.y2 - L.y1, dx = L.x2 - L.x1, k = S.g;
    if (dx < 0) { dx = -dx; dy = -dy; }  // 오른쪽(나중 연도)으로 가며 위로 가는지
    var rise = -dy / Math.max(1, dx);
    if (rise > 0.08) {
      if (!S.ok[k]) { S.ok[k] = true; var f = g.d;
        say('<b>' + g.name + '</b> · 내가 그은 선: 오르막 ↗ · 실제 경향: <b>증가</b> (' + g.y0 + '년 ' + g.fmt(f[0]) + ' → ' + (g.y0 + f.length - 1) + '년 ' + g.fmt(f[f.length - 1]) + ')'); }
      if (!S.all && S.ok[0] && S.ok[1] && S.ok[2]) { S.all = true; say('세 자료 모두 시간이 지날수록 <b>증가</b>하는 경향이에요. 온실 기체가 늘어나는 동안 지구 평균 기온도 높아졌어요.'); }
    } else {
      S.miss[k]++;
      if (S.miss[k] >= 2 && !S.ok[k]) { S.ok[k] = true; say('<b>' + g.name + '</b> · 정답 선(점선)을 보여 줄게요. 해마다 오르내려도 전체로 보면 <b>증가</b>해요.'); if (!S.all && S.ok[0] && S.ok[1] && S.ok[2]) { S.all = true; say('세 자료 모두 시간이 지날수록 <b>증가</b>하는 경향이에요. 온실 기체가 늘어나는 동안 지구 평균 기온도 높아졌어요.'); } }
      else if (!S.ok[k]) say('<b>' + g.name + '</b> · 내가 그은 선은 ' + (rise < -0.08 ? '내리막이에요' : '거의 평평해요') + '. 해마다 오르내리는 것은 무시하고 처음과 끝을 비교해 다시 그어 봐요.');
    }
  }
  function down(x, y) {
    if (y < 110) { for (var i = 0; i < 3; i++) if (x > 150 + i * 310 && x < 440 + i * 310) { S.g = i; S.drag = null; } return false; }
    if (x > GX0 - 20 && x < GX1 + 20 && y > GY0 - 30 && y < GY1 + 20) { S.drag = { x1: x, y1: y, x2: x, y2: y }; return true; }
    return false;
  }
  function move(x, y) { if (!S.drag) return; S.drag.x2 = Math.max(GX0, Math.min(GX1, x)); S.drag.y2 = Math.max(GY0 - 30, Math.min(GY1 + 20, y)); }
  function up() { var d = S.drag; S.drag = null; if (!d) return; if (Math.hypot(d.x2 - d.x1, d.y2 - d.y1) < 140) { say('자를 더 길게 끌어 그래프 처음부터 끝까지 그어 봐요.'); return; } S.mine[S.g] = d; judge(); }
  function draw(c) {
    var g = G();
    c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
    for (var i = 0; i < 3; i++) { var on = i === S.g; rr(c, 150 + i * 310, 24, 290, 66, 16, on ? '#0A84FF' : '#1f2a36'); txt(c, (S.ok[i] ? '✓ ' : '') + GR[i].name, 295 + i * 310, 68, on ? '#fff' : '#c8d2dc', 26, 'center', 800); }
    txt(c, '자료', 74, 68, '#8e98a3', 24, 'center', 700);
    /* 축 */
    c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1.5;
    for (var v = g.lo; v <= g.hi + 1e-9; v += g.step) { var yy = Y(v, g); c.beginPath(); c.moveTo(GX0, yy); c.lineTo(GX1, yy); c.stroke(); txt(c, g.k === 'tmp' ? sgn(v) : String(Math.round(v)), GX0 - 12, yy + 8, '#a1a9b3', 20, 'right', 600); }
    var n = g.d.length, ys = g.k === 'tmp' ? 20 : 10;
    for (var yr = Math.ceil(g.y0 / ys) * ys; yr <= g.y0 + n - 1; yr += ys) { var xx = X(yr - g.y0, g); c.beginPath(); c.moveTo(xx, GY0); c.lineTo(xx, GY1); c.stroke(); txt(c, String(yr), xx, GY1 + 32, '#a1a9b3', 20, 'center', 600); }
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(GX0, GY0 - 10); c.lineTo(GX0, GY1); c.lineTo(GX1 + 10, GY1); c.stroke();
    txt(c, g.axis, GX0, GY0 - 22, '#c8d2dc', 21, 'left', 700); txt(c, '연도', GX1, GY1 + 62, '#a1a9b3', 20, 'right', 700);
    if (g.k === 'tmp') { c.setLineDash([6, 6]); c.strokeStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(GX0, Y(0, g)); c.lineTo(GX1, Y(0, g)); c.stroke(); c.setLineDash([]); }
    /* 자료 */
    if (g.line) { c.strokeStyle = g.col; c.lineWidth = 3; c.beginPath(); for (i = 0; i < n; i++) { if (i) c.lineTo(X(i, g), Y(g.d[i], g)); else c.moveTo(X(i, g), Y(g.d[i], g)); } c.stroke(); for (i = 0; i < n; i++) dot(c, X(i, g), Y(g.d[i], g), 3.5, g.col); }
    else { c.strokeStyle = 'rgba(255,159,67,.45)'; c.lineWidth = 2; c.beginPath(); for (i = 0; i < n; i++) { if (i) c.lineTo(X(i, g), Y(g.d[i], g)); else c.moveTo(X(i, g), Y(g.d[i], g)); } c.stroke(); for (i = 0; i < n; i++) dot(c, X(i, g), Y(g.d[i], g), 4, g.col); }
    /* 실제 추세선 (맞혔거나 두 번 틀린 뒤에만) */
    if (S.ok[S.g]) { var f = fit(g.d); c.setLineDash([14, 10]); c.strokeStyle = '#FFD60A'; c.lineWidth = 4; c.beginPath(); c.moveTo(X(0, g), Y(f.a, g)); c.lineTo(X(n - 1, g), Y(f.a + f.b * (n - 1), g)); c.stroke(); c.setLineDash([]);
      tagBox(c, '실제 경향: 증가', GX1 - 130, GY0 + 40, '#FFD60A', 24); }
    /* 내가 그은 자 */
    var L = S.drag || S.mine[S.g];
    if (L) { var a = Math.atan2(L.y2 - L.y1, L.x2 - L.x1), len = Math.hypot(L.x2 - L.x1, L.y2 - L.y1);
      c.save(); c.translate(L.x1, L.y1); c.rotate(a); rr(c, 0, -26, len, 26, 4, 'rgba(255,214,10,.22)'); c.strokeStyle = 'rgba(255,214,10,.6)'; c.lineWidth = 1.5;
      for (var m = 0; m < len; m += 20) { c.beginPath(); c.moveTo(m, -26); c.lineTo(m, -26 + (m % 100 === 0 ? 14 : 7)); c.stroke(); } c.restore();
      c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.beginPath(); c.moveTo(L.x1, L.y1); c.lineTo(L.x2, L.y2); c.stroke(); dot(c, L.x1, L.y1, 7, '#fff'); dot(c, L.x2, L.y2, 7, '#fff');
      if (!S.drag) tagBox(c, '내 추세선', (L.x1 + L.x2) / 2, Math.min(L.y1, L.y2) - 20, '#fff', 22); }
    else if (!S.ok[S.g]) { tagBox(c, '그래프 위에서 끌어 자로 추세선을 그어요', 605, 400, '#FFD60A', 26, 'rgba(10,14,22,.88)'); }
    txt(c, g.src, GX1, 730, '#8e98a3', 19, 'right', 600);
    txt(c, g.k === 'tmp' ? '하루 날씨가 아닌, 지구 전체의 1년 평균이에요' : '해마다 평균한 값이에요', GX0, 730, '#8e98a3', 19, 'left', 600);
  }
  return { step: function (dt) { t += dt; }, draw: draw, down: down, move: move, up: up, reset: reset,
    take: function () { var o = out; out = []; return o; },
    info: function () { var k = (S.ok[0] ? 1 : 0) + (S.ok[1] ? 1 : 0) + (S.ok[2] ? 1 : 0); return { n: k, all: S.all }; } };
}

/* ============================================================
   2. 온실 기체를 더하면 (한 층 대기 모형)
   ============================================================ */
var SIG = 5.670e-8, T0 = 288, E0 = 2 * (1 - 240 / (5.670e-8 * Math.pow(288, 4))), DE = 0.0062, SUN = 240, CAP = 8.3, NMAX = 12;
function olr(T, e) { return SIG * Math.pow(T, 4) * (1 - e / 2); }
function createGreenhouse() {
  var W = 1120, H = 760, AY0 = 150, AY1 = 320, GY = 560, out = [], t = 0, S;
  var SRC = [{ x: 110, y: 470, w: 90, h: 90, name: '공장' }, { x: 230, y: 505, w: 110, h: 55, name: '자동차' }], FOR = { x: 470, y: 440, w: 200, h: 120 };
  function mol(added) { return { x: 40 + Math.random() * 640, y: AY0 + 24 + Math.random() * (AY1 - AY0 - 48), vx: (Math.random() - .5) * 30, vy: (Math.random() - .5) * 18, a: Math.random() * 6, added: added }; }
  function reset() { S = { T: T0, mols: [], drag: null, hist: [], ht: 0, started: false, lastLogN: 0, pending: false, said: {}, eqs: 0, maxAdd: 0 }; for (var i = 0; i < 8; i++) S.mols.push(mol(false)); }
  reset();
  function say(s) { out.push(s); }
  function nAdd() { var k = 0; S.mols.forEach(function (m) { if (m.added) k++; }); return k; }
  function eps() { return E0 + DE * nAdd(); }
  function inside(x, y, r) { return x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h; }
  function down(x, y) {
    for (var i = 0; i < SRC.length; i++) if (inside(x, y, { x: SRC[i].x - 10, y: SRC[i].y - 60, w: SRC[i].w + 20, h: SRC[i].h + 70 })) {
      if (nAdd() >= NMAX) { if (!S.said.max) { S.said.max = 1; say('더할 수 있는 만큼 다 더했어요. 숲으로 끌어 빼 볼 수도 있어요.'); } return false; }
      S.drag = { m: { x: x, y: y, vx: 0, vy: 0, a: 0, added: true }, from: 'src' }; return true; }
    for (i = S.mols.length - 1; i >= 0; i--) { var m = S.mols[i]; if (Math.hypot(x - m.x, y - m.y) < 34) {
      if (!m.added) { if (!S.said.base) { S.said.base = 1; say('흐린 분자는 <b>원래 있던 온실 기체</b>예요. 원래 있던 온실 효과 덕분에 지구가 따뜻해요. 더한 분자(노란 테)만 뺄 수 있어요.'); } return false; }
      S.mols.splice(i, 1); S.drag = { m: m, from: 'air' }; return true; } }
    return false;
  }
  function move(x, y) { if (!S.drag) return; S.drag.m.x = Math.max(20, Math.min(700, x)); S.drag.m.y = Math.max(20, Math.min(740, y)); }
  function up() {
    var d = S.drag; S.drag = null; if (!d) return; var m = d.m;
    if (m.y > AY0 - 10 && m.y < AY1 + 10) { m.y = Math.max(AY0 + 20, Math.min(AY1 - 20, m.y)); m.vx = (Math.random() - .5) * 30; m.vy = (Math.random() - .5) * 18; S.mols.push(m);
      if (d.from === 'src') { S.started = true; S.pending = true; if (!S.said.first) { S.said.first = 1; say('대기에 온실 기체를 더했어요. 우주로 나가는 에너지가 줄어 <b>들어옴 > 나감</b>이 됐어요.'); } } return; }
    if (d.from === 'air' && inside(m.x, m.y, { x: FOR.x - 20, y: FOR.y - 40, w: FOR.w + 40, h: FOR.h + 60 })) { S.pending = true; if (!S.said.tree) { S.said.tree = 1; say('나무가 광합성으로 이산화 탄소를 흡수해 대기 중 온실 기체가 줄었어요.'); } return; }
    if (d.from === 'air') { m.y = Math.max(AY0 + 20, Math.min(AY1 - 20, m.y)); S.mols.push(m); }
  }
  function step(dt) {
    t += dt; var e = eps(), imb = SUN - olr(S.T, e);
    S.T += imb / CAP * dt;
    S.mols.forEach(function (m) { m.x += m.vx * dt; m.y += m.vy * dt; m.a += dt; if (m.x < 30 || m.x > 690) m.vx *= -1; if (m.y < AY0 + 18 || m.y > AY1 - 18) m.vy *= -1; m.x = Math.max(30, Math.min(690, m.x)); m.y = Math.max(AY0 + 18, Math.min(AY1 - 18, m.y)); });
    if (S.started) { S.ht += dt; if (S.hist.length === 0 || S.ht - S.hist[S.hist.length - 1][0] > .1) S.hist.push([S.ht, S.T - T0]); while (S.hist.length && S.ht - S.hist[0][0] > 30) S.hist.shift(); }
    if (S.pending && Math.abs(imb) < 0.12) { S.pending = false; var n = nAdd();
      if (n !== S.lastLogN) { S.eqs++; S.lastLogN = n; S.maxAdd = Math.max(S.maxAdd, n);
        say('더한 온실 기체 <b>' + n + '개</b> → 다시 <b>들어옴 = 나감</b>(복사 평형) · 지표 온도 산업화 이전보다 <b>' + sgn(S.T - T0) + ' ℃</b> (과장)'); } }
  }
  function molDraw(c, m) {
    var r = 13, x = m.x, y = m.y, a = Math.sin(m.a * 2) * .3;
    c.save(); c.translate(x, y); c.rotate(a); c.globalAlpha = m.added ? 1 : .55;
    dot(c, -r * 1.7, 0, r * .8, '#e5484d'); dot(c, r * 1.7, 0, r * .8, '#e5484d'); dot(c, 0, 0, r, '#6b7480');
    if (m.added) { c.strokeStyle = '#FFD60A'; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, r * 2.9, r * 1.35, 0, 0, 6.2832); c.stroke(); }
    c.restore(); c.globalAlpha = 1;
  }
  function draw(c) {
    var e = eps(), T = S.T, up4 = SIG * Math.pow(T, 4), back = e * up4 / 2, leave = olr(T, e), wk = 16 / 240;
    /* 하늘·우주 */
    var g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, '#050a18'); g.addColorStop(.25, '#0d2347'); g.addColorStop(1, '#2f6ea3'); c.fillStyle = g; c.fillRect(0, 0, 720, GY);
    txt(c, '우주', 690, 40, '#8e98a3', 22, 'right', 800);
    rr(c, 0, AY0, 720, AY1 - AY0, 0, 'rgba(140,200,255,.14)'); c.strokeStyle = 'rgba(160,210,255,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, AY0); c.lineTo(720, AY0); c.moveTo(0, AY1); c.lineTo(720, AY1); c.stroke();
    txt(c, '대기', 690, AY0 + 32, '#c8e6ff', 22, 'right', 800);
    /* 태양 */
    dot(c, 70, 50, 34, '#ffd60a');
    /* 땅 */
    c.fillStyle = '#4a6b2e'; c.fillRect(0, GY, 720, H - GY);
    /* 공장·자동차 */
    var f = SRC[0]; rr(c, f.x, f.y, f.w, f.h, 6, '#6f7782'); rr(c, f.x + 58, f.y - 60, 22, 64, 3, '#8a929c');
    for (var k = 0; k < 3; k++) { var p = (t * .5 + k / 3) % 1; c.globalAlpha = (1 - p) * .55; dot(c, f.x + 69 + p * 30, f.y - 70 - p * 70, 10 + p * 14, '#c9ced4'); } c.globalAlpha = 1;
    var cr = SRC[1]; rr(c, cr.x, cr.y + 12, cr.w, 30, 10, '#d0453b'); rr(c, cr.x + 22, cr.y - 6, 62, 24, 10, '#d0453b'); dot(c, cr.x + 24, cr.y + 44, 10, '#222'); dot(c, cr.x + 86, cr.y + 44, 10, '#222');
    txt(c, '공장·자동차에서 끌어요', 220, 610, '#f5f5f7', 22, 'center', 800);
    /* 숲 */
    for (k = 0; k < 4; k++) { var tx = FOR.x + 25 + k * 50; rr(c, tx - 6, FOR.y + 70, 12, 50, 3, '#6b4a2b'); dot(c, tx, FOR.y + 52, 30, '#2f8f46'); dot(c, tx, FOR.y + 26, 22, '#3aa957'); }
    txt(c, '숲으로 끌면 흡수', 570, 610, '#f5f5f7', 22, 'center', 800);
    /* 에너지 화살표 (두께 = 에너지 양) */
    arrow(c, 70, 90, 70, GY - 4, '#FFD60A', SUN * wk);
    tagBox(c, '태양에서 들어옴', 190, 104, '#FFD60A', 20);
    arrow(c, 330, GY - 4, 330, AY1 + 6, '#ff9f43', up4 * wk);
    tagBox(c, '지표가 내보냄', 330, 410, '#ffb067', 20);
    arrow(c, 420, AY1 + 6, 420, GY - 4, '#ff6b4a', back * wk);
    tagBox(c, '대기가 되돌려 보냄', 470, 370, '#ff9a80', 20);
    arrow(c, 560, AY0 - 4, 560, 20, '#ff9f43', leave * wk);
    tagBox(c, '우주로 나감', 560, 118, '#ffb067', 20);
    /* 분자 */
    S.mols.forEach(function (m) { molDraw(c, m); }); if (S.drag) molDraw(c, S.drag.m);
    txt(c, '흐린 분자: 원래 있던 온실 기체 · 노란 테: 더한 온실 기체', 360, 742, '#d6dce3', 19, 'center', 700);
    /* 오른쪽 판 */
    rr(c, 730, 0, 390, H, 0, '#0c1824');
    txt(c, '지표 온도', 925, 44, '#c8d2dc', 24, 'center', 800);
    var an = T - T0, th = Math.max(0, Math.min(1, (an + .5) / 5.5));
    rr(c, 770, 70, 26, 200, 13, '#2a3440'); rr(c, 773, 73 + 194 * (1 - th), 20, 194 * th + 10, 10, '#ff6b4a'); dot(c, 783, 282, 20, '#ff6b4a');
    txt(c, '산업화 이전보다', 960, 130, '#a1a9b3', 22, 'center', 700);
    txt(c, (S.started ? sgn(an) : '+0.0') + ' ℃', 960, 190, '#ffffff', 54, 'center', 900);
    txt(c, '(크기 과장)', 960, 226, '#8e98a3', 19, 'center', 600);
    /* 들어옴 · 나감 저울 */
    txt(c, '지구 전체 에너지 출입', 925, 340, '#c8d2dc', 23, 'center', 800);
    var bw = 300 / 300; rr(c, 760, 360, SUN * bw, 30, 6, '#FFD60A'); txt(c, '들어옴 (태양)', 765, 420, '#FFD60A', 20, 'left', 800);
    rr(c, 760, 432, Math.min(330, leave * bw), 30, 6, '#ff9f43'); txt(c, '우주로 나감', 765, 492, '#ffb067', 20, 'left', 800);
    var imb = SUN - leave, msg = Math.abs(imb) < 0.35 ? '들어옴 = 나감 · 복사 평형' : imb > 0 ? '들어옴 > 나감 → 온도 오름' : '들어옴 < 나감 → 온도 내림';
    tagBox(c, msg, 925, 535, Math.abs(imb) < 0.35 ? '#30d158' : '#FFD60A', 21);
    /* 시간-온도 그래프 */
    var GX0 = 760, GX1 = 1100, GY0 = 575, GY1 = 715; c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(GX0, GY0); c.lineTo(GX0, GY1); c.lineTo(GX1, GY1); c.stroke();
    txt(c, '시간 →', GX1 - 4, GY1 - 8, '#a1a9b3', 18, 'right', 700); txt(c, '온도 ↑', GX0 + 6, GY0 + 4, '#a1a9b3', 18, 'left', 700);
    if (S.hist.length > 1) { var t1 = S.hist[S.hist.length - 1][0], ty = function (v) { return GY1 - 6 - (GY1 - GY0 - 14) * Math.max(0, Math.min(1, (v + .3) / 5.3)); };
      c.strokeStyle = '#ff6b4a'; c.lineWidth = 3; c.beginPath(); S.hist.forEach(function (h, i) { var xx = GX1 - (t1 - h[0]) / 30 * (GX1 - GX0); if (i) c.lineTo(xx, ty(h[1])); else c.moveTo(xx, ty(h[1])); }); c.stroke(); }
    else txt(c, '온실 기체를 더하면 그려져요', 930, 655, '#6e7781', 19, 'center', 700);
    txt(c, '빠르기·온도 크기는 과장했어요', 930, 752, '#8e98a3', 17, 'center', 600);
  }
  return { step: step, draw: draw, down: down, move: move, up: up, reset: reset,
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: S.eqs, add: nAdd(), dT: S.T - T0 }; } };
}

/* ============================================================
   3. 환경 재난 잇기 · 가운데에서 카드로 선 끌기 (함정 카드 1장)
   ============================================================ */
var DIS = [
  { k: 'wx', name: '기상 이변', sub: '폭염·가뭄·폭우', x: 40, y: 40, why: '<b>기상 이변</b> · 기온이 높아지면 증발이 늘어 땅이 메말라 폭염·가뭄·산불이 잦아지고, 공기 중 수증기가 많아져 폭우도 잦아져요.' },
  { k: 'sea', name: '해수면 상승', sub: '해안 침수', x: 740, y: 40, why: '<b>해수면 상승</b> · 육지의 빙하가 녹아 바다로 흘러들고, 데워진 바닷물의 부피가 늘어 해수면이 높아져요. 해안 저지대가 물에 잠길 수 있어요.' },
  { k: 'eco', name: '생태계 변화', sub: '산호 백화', x: 40, y: 520, why: '<b>생태계 변화</b> · 바닷물이 따뜻해지면 산호가 하얗게 변하고(백화), 생물이 살기 알맞은 곳이 북쪽이나 높은 곳으로 옮겨 가요.' },
  { k: 'ill', name: '질병 확산', sub: '모기 서식지 확대', x: 740, y: 520, why: '<b>질병 확산</b> · 따뜻한 지역이 넓어지면 모기 같은 생물이 사는 곳이 넓어져 말라리아 같은 질병이 퍼질 수 있어요.' },
  { k: 'quake', name: '지진', sub: '땅이 흔들림', x: 390, y: 600, trap: true, why: '' }
];
var CW = 340, CH = 140, CX = 560, CY = 360, CR = 104;
function createDisaster() {
  var out = [], t = 0, S;
  function reset() { S = { link: {}, drag: null, n: 0, all: false, flash: null }; }
  reset();
  function say(s) { out.push(s); }
  function hit(x, y) { for (var i = 0; i < DIS.length; i++) { var d = DIS[i]; if (x > d.x && x < d.x + CW && y > d.y && y < d.y + CH) return d; } return null; }
  function down(x, y) { if (Math.hypot(x - CX, y - CY) < CR + 10) { S.drag = { x: x, y: y }; return true; } return false; }
  function move(x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } }
  function up() {
    var d = S.drag; S.drag = null; if (!d) return; var c = hit(d.x, d.y); if (!c) return;
    if (c.trap) { S.flash = { k: c.k, t: 1.2 }; say('<b>지진</b>은 땅속에서 오랫동안 쌓인 힘 때문에 일어나요. 기온 상승과 관계없어요.'); return; }
    if (S.link[c.k]) return; S.link[c.k] = t; S.n++; say(c.why);
    if (S.n === 4 && !S.all) { S.all = true; say('네 가지 재난 모두 <b>지구 평균 기온 상승</b>이라는 같은 원인에서 이어져요.'); }
  }
  function anchor(d) { return [Math.max(d.x, Math.min(d.x + CW, CX)), Math.max(d.y, Math.min(d.y + CH, CY))]; }
  function icon(c, d, x, y, on, u) {
    c.save(); c.translate(x, y);
    if (d.k === 'wx') { dot(c, -20, -8, 22, '#ffd60a'); c.strokeStyle = '#8a6a45'; c.lineWidth = 3; c.beginPath(); c.moveTo(-50, 34); c.lineTo(50, 34); c.moveTo(-30, 34); c.lineTo(-20, 44); c.moveTo(10, 34); c.lineTo(18, 46); c.stroke();
      if (on) { for (var k = 0; k < 3; k++) { var p = (u * .8 + k / 3) % 1; c.globalAlpha = 1 - p; c.fillStyle = '#ff6b2a'; c.beginPath(); c.moveTo(14 + k * 12, 30); c.quadraticCurveTo(8 + k * 12, 14 - p * 16, 18 + k * 12, 0 - p * 20); c.quadraticCurveTo(26 + k * 12, 16 - p * 10, 22 + k * 12, 30); c.fill(); } c.globalAlpha = 1; } }
    if (d.k === 'sea') { var lv = on ? Math.min(1, u / 2) * 18 : 0; rr(c, -14, -10, 30, 30, 3, '#d9c7a6'); c.fillStyle = '#a14a3a'; c.beginPath(); c.moveTo(-20, -10); c.lineTo(1, -30); c.lineTo(22, -10); c.fill();
      c.fillStyle = 'rgba(64,156,255,.75)'; c.fillRect(-56, 28 - lv, 112, 16 + lv); }
    if (d.k === 'eco') { for (var j = 0; j < 4; j++) { var col = on && u > j * .4 ? '#f2f2f2' : '#ff7a8a'; c.strokeStyle = col; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(-36 + j * 24, 40); c.lineTo(-36 + j * 24, 10 - (j % 2) * 10); c.lineTo(-26 + j * 24, 0 - (j % 2) * 10); c.stroke(); } }
    if (d.k === 'ill') { var mx = on ? Math.sin(u * 2) * 30 : 0, my = on ? Math.cos(u * 3) * 8 : 0; dot(c, mx, my, 7, '#3a3a3c'); c.strokeStyle = '#cfd6de'; c.lineWidth = 2; c.beginPath(); c.ellipse(mx - 6, my - 8, 10, 5, -.6, 0, 6.28); c.ellipse(mx + 6, my - 8, 10, 5, .6, 0, 6.28); c.stroke(); c.strokeStyle = '#3a3a3c'; c.beginPath(); c.moveTo(mx + 6, my + 2); c.lineTo(mx + 18, my + 10); c.stroke(); }
    if (d.k === 'quake') { c.strokeStyle = '#a1a9b3'; c.lineWidth = 4; c.beginPath(); c.moveTo(-40, 20); for (var q = 0; q < 8; q++) c.lineTo(-40 + q * 11, 20 + (q % 2 ? -14 : 14)); c.stroke(); }
    c.restore();
  }
  function draw(c) {
    c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
    DIS.forEach(function (d) { if (S.link[d.k] === undefined) return; var a = anchor(d); c.strokeStyle = '#FFD60A'; c.lineWidth = 6; c.beginPath(); c.moveTo(CX, CY); c.lineTo(a[0], a[1]); c.stroke();
      var mx = (CX + a[0]) / 2, my = (CY + a[1]) / 2, ang = Math.atan2(a[1] - CY, a[0] - CX); c.save(); c.translate(mx, my); c.rotate(ang); c.fillStyle = '#FFD60A'; c.beginPath(); c.moveTo(16, 0); c.lineTo(-10, -12); c.lineTo(-10, 12); c.fill(); c.restore(); });
    if (S.drag) { c.setLineDash([10, 8]); c.strokeStyle = '#ffffff'; c.lineWidth = 5; c.beginPath(); c.moveTo(CX, CY); c.lineTo(S.drag.x, S.drag.y); c.stroke(); c.setLineDash([]); dot(c, S.drag.x, S.drag.y, 10, '#fff'); }
    var hv = S.drag ? hit(S.drag.x, S.drag.y) : null;
    DIS.forEach(function (d) {
      var on = S.link[d.k] !== undefined, bad = S.flash && S.flash.k === d.k;
      rr(c, d.x, d.y, CW, CH, 18, bad ? '#4a1c1c' : on ? '#3a3210' : hv === d ? '#24384f' : '#1c2733');
      c.strokeStyle = bad ? '#ff6b6b' : on ? '#FFD60A' : hv === d ? '#64d2ff' : 'rgba(255,255,255,.18)'; c.lineWidth = on || bad || hv === d ? 4 : 2; c.beginPath(); c.roundRect(d.x, d.y, CW, CH, 18); c.stroke();
      icon(c, d, d.x + 62, d.y + 70, on, on ? t - S.link[d.k] : 0);
      txt(c, d.name, d.x + 124, d.y + 60, '#ffffff', 26, 'left', 900); txt(c, d.sub, d.x + 124, d.y + 98, '#c8d2dc', 20, 'left', 700);
      if (on) txt(c, '✓ 이어짐', d.x + CW - 16, d.y + 128, '#FFD60A', 18, 'right', 900);
      if (bad) txt(c, '관계없어요', d.x + CW - 18, d.y + 128, '#ff8a80', 18, 'right', 800);
    });
    var pul = S.n ? 0 : 6 * Math.abs(Math.sin(t * 2.5));
    dot(c, CX, CY, CR + pul, 'rgba(255,107,74,.25)'); dot(c, CX, CY, CR, '#c2412b');
    txt(c, '지구 평균', CX, CY - 8, '#fff', 30, 'center', 900); txt(c, '기온 상승', CX, CY + 32, '#fff', 30, 'center', 900);
    if (!S.n && !S.drag) tagBox(c, '여기서 끌어 재난 카드로', CX, CY + CR + 44, '#FFD60A', 22);
    txt(c, '그림은 실제 비율이 아니에요', 1100, 750, '#8e98a3', 18, 'right', 600);
  }
  return { step: function (dt) { t += dt; if (S.flash) { S.flash.t -= dt; if (S.flash.t <= 0) S.flash = null; } }, draw: draw, down: down, move: move, up: up, reset: reset,
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: S.n }; } };
}

window.WX4 = { createTrend: createTrend, createGreenhouse: createGreenhouse, createDisaster: createDisaster, GR: GR };
})();
