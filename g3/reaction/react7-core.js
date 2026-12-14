/* 화학 반응 7차시 · 교사 화면과 학생 태블릿이 함께 쓰는 실험 2가지 (원본: g3/reaction/src/react7-core.js)
   RX7.createCu()  구리 가열: 약숟가락을 끌어 구리 가루를 떠서(한 숟가락 0.4 g) 저울 위 접시에 담는다.
                   접시를 삼발이 위로 옮기고 가열 장치를 끌어 아래에 놓으면 구리가 검게 변하며 산소와 결합한다.
                   접시를 저울에 올려 재고, 다시 가열해 재어 질량이 더 늘지 않으면 표에 한 줄이 적힌다.
                   표의 산소 칸(?)을 누르면 산소 질량(산화 구리(Ⅱ) − 구리)이 나오고 오른쪽 그래프에 점이 찍힌다.
   RX7.createMg()  다르게 해 보기: 마그네슘–산화 마그네슘 그래프에서 값을 읽어, 마그네슘–산소 그래프에 산소 점 5개를 끌어 올린다.
                   [확인하기]를 누른 뒤에만 맞는 점과 직선이 보인다.
   공통: step(dt) draw(c) down(x,y) move(x,y) up() reset() info() take()   ·  캔버스 좌표 1120×760
   과학 약속: 구리 : 산소 = 4 : 1, 마그네슘 : 산소 = 3 : 2 (질량비). 구리는 분자가 아니므로 가루 알갱이로만 그린다.
              원자 모형·원자량은 이 차시에서 쓰지 않는다(8차시). 숫자는 예로 든 값이고, 가열 시간은 빠르게 했다.
   이 차시에서 다루지 않는 것: 원자로 본 까닭, 물·하이드라진의 질량비, 반응하고 남는 양(과량), 혼합물 */
(function () {
var W = 1120, H = 760, TAU = 6.2832;
var F = 'Pretendard Variable, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 28) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function box(c, x, y, w, h, r, fill, stroke, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } }
function disc(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function lerp(a, b, u) { return a + (b - a) * u; }
function hit(x, y, r) { return x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]; }
function hsh(i, k) { var h = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return h - Math.floor(h); }
function bg(c) { var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#101d2b'); g.addColorStop(1, '#0a131d'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function banner(c, s) { box(c, 20, 16, 1080, 58, 14, 'rgba(255,214,10,.12)', 'rgba(255,214,10,.4)', 2); var px = 26; c.font = '700 ' + px + 'px ' + F; while (px > 15 && c.measureText(s).width > 1040) { px--; c.font = '700 ' + px + 'px ' + F; } txt(c, s, 560, 55, '#ffd60a', px); }
function bigBtn(c, r, lab, on) { box(c, r[0], r[1], r[2], r[3], 16, on ? '#ffd60a' : 'rgba(255,214,10,.25)'); txt(c, lab, r[0] + r[2] / 2, r[1] + r[3] / 2 + 10, '#1d1d1f', 26, 'center', 800); }
function g1(v) { return (Math.round(v * 10 + 1e-6) / 10).toFixed(1); }
function note(c, s) { txt(c, s, W - 20, H - 12, 'rgba(200,210,222,.7)', 17, 'right', 600); }
function toast(c, s, x, y) { c.font = '700 24px ' + F; var w = Math.min(1000, c.measureText(s).width + 40); box(c, x - w / 2, y - 34, w, 50, 14, 'rgba(12,24,36,.94)', 'rgba(255,214,10,.6)', 2); txt(c, s, x, y, '#fff', 24); }
var CU = '#c8783e', CUD = '#8a4a20', CUO = '#2a2523';
function grainCol(u) { /* 구리 → 산화 구리(Ⅱ): 적갈색에서 검은색으로 */ var a = [200, 120, 62], b = [42, 37, 35]; return 'rgb(' + a.map(function (v, i) { return Math.round(lerp(v, b[i], u)); }).join(',') + ')'; }

/* 전자저울 (0.1 g 까지, 접시 무게는 뺀 값을 보여 줌) */
function scale(c, x0, x1, py, by, val) {
  box(c, x0 + 16, py + 6, x1 - x0 - 32, by - py - 6, 14, '#d9dde2', '#9aa3ad', 2);
  box(c, x0 + 16, by - 24, x1 - x0 - 32, 24, 10, '#c3c9d0');
  box(c, x0 + 20, py - 10, x1 - x0 - 40, 14, 7, '#eef1f4', '#aab3bd', 2);
  var cx = (x0 + x1) / 2, dw = 200, dy = py + 22;
  box(c, cx - dw / 2, dy, dw, 62, 10, '#1f2a1f', '#5a6a5a', 3);
  c.save(); c.font = '800 44px ui-monospace, Menlo, Consolas, monospace'; c.textAlign = 'right'; c.fillStyle = '#c8ffb0'; c.fillText(val, cx + 50, dy + 48); c.restore();
  txt(c, 'g', cx + 74, dy + 46, '#c8ffb0', 26, 'center', 800);
  txt(c, '전자저울', cx, by - 34, '#4a535c', 17, 'center', 800);
}
/* 증발 접시 (가운데 x, 테두리 높이 y) + 담긴 가루 */
function dish(c, x, y, n, u, seed, hot) {
  var w = 78;
  c.fillStyle = hot ? '#f2e2d6' : '#eef0f2'; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, y + 62, x + w, y); c.closePath(); c.fill();
  c.strokeStyle = '#a7b0ba'; c.lineWidth = 2; c.stroke();
  for (var i = 0; i < n; i++) {
    var a = hsh(i, seed), b = hsh(i, seed + 7), gx = x + (a - .5) * 112 * (1 - b * .35), gy = y + 6 + b * 18 + Math.abs(a - .5) * -8;
    var th = hsh(i, 3) * .8;                         // 알갱이마다 검게 바뀌는 때가 조금씩 다름
    disc(c, gx, gy, 6.5, grainCol(clamp((u - th) / .25, 0, 1)));
  }
  box(c, x - w - 4, y - 4, 2 * w + 8, 8, 4, hot ? '#f5ddc9' : '#f7f8fa', '#a7b0ba', 1.5);
}
/* 약숟가락 (끝 = 숟가락 오목한 곳) */
function spoon(c, x, y, load) {
  c.save(); c.translate(x, y); c.rotate(-.18);
  box(c, 14, -6, 150, 12, 6, '#d8dde3', '#8e98a3', 1.5);
  c.fillStyle = '#e8ecf0'; c.beginPath(); c.ellipse(0, 0, 22, 14, 0, 0, TAU); c.fill(); c.strokeStyle = '#8e98a3'; c.lineWidth = 1.5; c.stroke();
  if (load) for (var i = 0; i < 9; i++) disc(c, (hsh(i, 2) - .5) * 26, (hsh(i, 5) - .5) * 12 - 2, 5, CU);
  c.restore();
}

/* =====================================================================
   1. 구리 가열 · 구리 + 산소 → 산화 구리(Ⅱ)
   ===================================================================== */
function createCu() {
  var JAR = [44, 104, 132, 150], SP0 = { x: 220, y: 236 };
  var BX0 = 30, BX1 = 330, BPY = 566, BBY = 706, PAN = { x: 180, y: BPY - 12 };
  var TX = 476, GZ = 456, GAUZE = { x: TX, y: GZ - 6 };
  var BU0 = { x: 588, y: 704 }, BUU = { x: TX, y: 704 };
  var TB = { x: 646, y: 92, cw: [130, 200, 130], rh: 40, hh: 56 };
  var GR = { ox: 714, oy: 676, lx: 360, ly: 220, xm: 5, ym: 1.5 };
  var S, queue = [], drag = null, t = 0, total = 0;
  function reset() {
    S = { cu: 0, u: 0, dish: { at: 'pan', x: PAN.x, y: PAN.y }, sp: { at: 'rest', x: SP0.x, y: SP0.y, load: 0, inJar: 0 },
      bu: { at: 'rest', x: BU0.x, y: BU0.y }, heatSince: 0, heated: false, settle: 0, weighed: false, prevW: null, needAgain: false,
      rows: [], seed: 1 + Math.floor(Math.random() * 50), msg: '', msgT: 0, newT: 0, logCu: -1 };
    drag = null;
  }
  function say(m, d) { S.msg = m; S.msgT = d || 3.2; }
  function log(s) { queue.push(s); }
  function mass() { return S.cu * (1 + .25 * S.u); }
  function heating() { return S.dish.at === 'gauze' && S.bu.at === 'under'; }
  function grains() { return Math.round(S.cu / .4) * 9; }
  function cellO(i) { var y = TB.y + TB.hh + i * TB.rh, x = TB.x + TB.cw[0] + TB.cw[1]; return [x + 6, y + 4, TB.cw[2] - 12, TB.rh - 8]; }
  function gx(v) { return GR.ox + v / GR.xm * GR.lx; }
  function gy(v) { return GR.oy - v / GR.ym * GR.ly; }

  function weigh() {   // 접시가 저울에 놓이고 숫자가 멈췄을 때
    var w = g1(mass());
    if (S.cu <= 0) return;
    if (!S.heated) return;
    if (S.heatSince < .8) { if (S.prevW !== null) say('조금 더 가열한 뒤 다시 재어 봐요', 2.6); return; }
    log('가열한 뒤 <b>' + w + ' g</b>');
    if (S.prevW !== null && S.prevW === w) {
      S.u = Math.max(S.u, .999);
      log('<b>질량이 더 늘지 않아요</b> → 표에 적었어요');
      S.rows.push({ cu: g1(S.cu), cuo: w, o: g1(+w - S.cu), shown: false });
      if (S.rows.length > 5) S.rows.shift();
      S.newT = 2.4; say('표에 적었어요. 산소 칸의 ? 를 눌러 봐요', 3);
      S.prevW = null;
    } else {
      if (S.prevW !== null) say('질량이 또 늘었어요. 한 번 더 가열해 봐요', 3);
      else say('한 번 더 가열한 뒤 다시 재어 봐요', 3);
      S.prevW = w;
    }
    S.heatSince = 0;
  }
  function step(dt) {
    t += dt; if (S.msgT > 0) S.msgT -= dt;
    if (heating() && S.cu > 0) {
      var T = 2.6 + S.cu * .9;
      S.u = Math.min(1, S.u + dt * (1.25 - S.u) / (T * .7));
      S.heatSince += dt; S.heated = true;
    }
    if (S.dish.at === 'pan' && S.settle > 0) { S.settle -= dt; if (S.settle <= 0) weigh(); }
    if (S.newT > 0) { S.newT -= dt; if (S.newT <= 0) { S.cu = 0; S.u = 0; S.heated = false; S.heatSince = 0; S.seed++; S.logCu = -1; S.dish = { at: 'pan', x: PAN.x, y: PAN.y }; S.settle = 0;
      log('새 접시를 저울에 올렸어요'); say('구리 양을 바꿔 다시 해 봐요', 2.8); } }
    if (drag && drag.k === 'sp') {
      if (hit(S.sp.x, S.sp.y, JAR) && !S.sp.load) { S.sp.inJar += dt; if (S.sp.inJar > .35) { S.sp.load = 1; } } else S.sp.inJar = 0;
    }
  }
  function phase() {
    var shown = S.rows.filter(function (r) { return r.shown; }).length;
    if (S.rows.some(function (r) { return !r.shown; })) return '표의 산소 칸 ? 를 눌러 구리와 결합한 산소의 질량을 구해요';
    if (S.cu === 0) return shown >= 3 ? '구리 양을 바꿔 더 해 봐도 좋아요 · 그래프의 점들을 살펴봐요' : '① 약숟가락을 끌어 구리 가루를 떠서 저울 위 접시에 담아요 (한 숟가락 0.4 g)';
    if (!S.heated) return '② 접시를 끌어 삼발이 위에 올리고, 가열 장치를 끌어 아래에 놓아요';
    if (heating() && S.u >= .999 && S.heatSince >= 1.5) return '색이 더 변하지 않아요 · 접시를 끌어 저울에 올려 질량을 재요';
    if (heating()) return '가열하는 중 · 구리 가루의 색을 봐요 (시간을 빠르게 했어요)';
    if (S.dish.at !== 'pan') return '③ 접시를 끌어 저울에 올려 질량을 재요';
    return '④ 다시 가열하고 재어요 · 질량이 더 늘지 않으면 표에 적혀요';
  }
  function drawBench(c) {
    /* 탁자 */
    box(c, 16, 710, 620, 16, 6, '#3a3128');
    /* 구리 가루 병 */
    var jx = JAR[0], jy = JAR[1], jw = JAR[2], jh = JAR[3];
    box(c, jx, jy + 20, jw, jh - 20, 16, 'rgba(220,235,250,.12)', 'rgba(220,235,250,.55)', 2);
    box(c, jx + 6, jy + 70, jw - 12, jh - 76, 10, CUD);
    for (var i = 0; i < 40; i++) disc(c, jx + 12 + hsh(i, 9) * (jw - 24), jy + 76 + hsh(i, 4) * (jh - 90), 5, CU);
    box(c, jx - 4, jy + 8, jw + 8, 16, 6, '#5b6670');
    txt(c, '구리 가루', jx + jw / 2, jy - 4, '#f5f5f7', 22);
    /* 저울 */
    scale(c, BX0, BX1, BPY, BBY, S.dish.at === 'pan' && S.settle <= 0 ? g1(mass()) : S.dish.at === 'pan' ? '- -' : '0.0');
    txt(c, '접시 무게는 뺀 값', (BX0 + BX1) / 2, BBY - 6 + 0, '#4a535c', 15, 'center', 700);
    /* 삼발이 + 쇠그물 */
    c.strokeStyle = '#6d7782'; c.lineWidth = 7; c.beginPath(); c.moveTo(TX - 86, 720); c.lineTo(TX - 66, GZ + 4); c.moveTo(TX + 86, 720); c.lineTo(TX + 66, GZ + 4); c.moveTo(TX, 716); c.lineTo(TX, GZ + 4); c.stroke();
    box(c, TX - 96, GZ - 2, 192, 12, 4, '#8c96a1');
    c.strokeStyle = 'rgba(40,46,52,.7)'; c.lineWidth = 1; for (var k = -88; k <= 88; k += 10) { c.beginPath(); c.moveTo(TX + k, GZ - 1); c.lineTo(TX + k, GZ + 9); c.stroke(); }
    box(c, TX - 34, GZ - 1, 68, 10, 3, 'rgba(210,214,220,.55)');
    txt(c, '삼발이', TX + 132, GZ + 62, 'rgba(200,210,222,.8)', 18, 'center', 700);
    /* 가열 장치 (알코올램프 모양) */
    var b = S.bu; burner(c, b.x, b.y, S.bu.at === 'under');
    if (S.bu.at === 'rest' && !drag) txt(c, '가열 장치', b.x, b.y + 22, 'rgba(200,210,222,.8)', 16, 'center', 700);
    /* 약숟가락 */
    if (!(drag && drag.k === 'sp')) spoon(c, S.sp.x, S.sp.y, S.sp.load);
  }
  function burner(c, x, y, lit) {
    box(c, x - 34, y - 70, 68, 70, 16, 'rgba(220,235,250,.22)', 'rgba(220,235,250,.7)', 2);
    box(c, x - 28, y - 36, 56, 32, 10, 'rgba(120,170,255,.35)');
    box(c, x - 10, y - 88, 20, 20, 4, '#9aa3ad'); c.fillStyle = '#f3efe6'; c.fillRect(x - 3, y - 98, 6, 12);
    if (lit) { for (var i = 0; i < 3; i++) { var h = (150 - i * 40), w = (20 - i * 6), sw = Math.sin(t * 9 + i * 2) * 4; c.fillStyle = ['rgba(120,170,255,.55)', 'rgba(255,190,90,.8)', 'rgba(255,240,200,.9)'][i];
      c.beginPath(); c.moveTo(x - w, y - 98); c.quadraticCurveTo(x - w * .8 + sw, y - 98 - h * .6, x + sw, y - 98 - h * .9); c.quadraticCurveTo(x + w * .8 + sw, y - 98 - h * .6, x + w, y - 98); c.closePath(); c.fill(); } }
  }
  function drawDish(c) {
    var d = S.dish, hot = S.dish.at === 'gauze' && heating();
    var y = d.at === 'pan' ? BPY - 44 : d.at === 'gauze' ? GZ - 34 : d.y - 30;
    var x = d.at === 'pan' ? PAN.x : d.at === 'gauze' ? GAUZE.x : d.x;
    if (hot) { var gl = c.createRadialGradient(x, y + 30, 10, x, y + 30, 120); gl.addColorStop(0, 'rgba(255,150,70,.35)'); gl.addColorStop(1, 'rgba(255,150,70,0)'); c.fillStyle = gl; c.fillRect(x - 130, y - 90, 260, 220); }
    dish(c, x, y, grains(), S.u, S.seed, hot);
    if (hot && S.u < .99) for (var i = 0; i < 4; i++) { var q = (t * .7 + i / 4) % 1; c.globalAlpha = .35 * (1 - q); disc(c, x - 40 + i * 26 + Math.sin(t * 2 + i) * 6, y - 20 - q * 90, 8 + q * 10, '#c9d3de'); } c.globalAlpha = 1;
    return { x: x, y: y };
  }
  function drawTable(c) {
    var x = TB.x, y = TB.y, cw = TB.cw, w = cw[0] + cw[1] + cw[2], n = 5;
    box(c, x, y, w, TB.hh + n * TB.rh + 6, 14, 'rgba(255,255,255,.06)', 'rgba(255,255,255,.2)', 2);
    var hx = [x + cw[0] / 2, x + cw[0] + cw[1] / 2, x + cw[0] + cw[1] + cw[2] / 2];
    ['구리', '산화 구리(Ⅱ)', '산소'].forEach(function (s, i) { txt(c, s, hx[i], y + 28, '#f5f5f7', 20, 'center', 800); txt(c, '(g)', hx[i], y + 50, 'rgba(200,210,222,.8)', 16, 'center', 600); });
    c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 8, y + TB.hh); c.lineTo(x + w - 8, y + TB.hh); c.stroke();
    for (var i = 0; i < n; i++) {
      var ry = y + TB.hh + i * TB.rh, r = S.rows[i];
      if (i) { c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x + 8, ry); c.lineTo(x + w - 8, ry); c.stroke(); }
      if (!r) continue;
      txt(c, r.cu, hx[0], ry + 29, '#f5f5f7', 24, 'center', 800); txt(c, r.cuo, hx[1], ry + 29, '#f5f5f7', 24, 'center', 800);
      if (r.shown) txt(c, r.o, hx[2], ry + 29, '#ffd60a', 24, 'center', 800);
      else { var q = cellO(i); box(c, q[0], q[1], q[2], q[3], 10, 'rgba(255,214,10,' + (.25 + .15 * Math.sin(t * 4)) + ')', '#ffd60a', 2); txt(c, '?', hx[2], ry + 29, '#ffd60a', 26, 'center', 900); }
    }
    if (!S.rows.length) txt(c, '질량이 더 늘지 않으면 여기에 적혀요', x + w / 2, y + TB.hh + 2.6 * TB.rh, 'rgba(200,210,222,.6)', 19, 'center', 600);
  }
  function drawGraph(c) {
    var ox = GR.ox, oy = GR.oy;
    box(c, 646, 372, 460, 380, 14, 'rgba(255,255,255,.04)');
    c.strokeStyle = 'rgba(255,255,255,.1)'; c.lineWidth = 1;
    for (var v = 1; v <= GR.xm; v++) { c.beginPath(); c.moveTo(gx(v), oy); c.lineTo(gx(v), oy - GR.ly); c.stroke(); }
    for (var q = .5; q <= GR.ym + 1e-6; q += .5) { c.beginPath(); c.moveTo(ox, gy(q)); c.lineTo(ox + GR.lx, gy(q)); c.stroke(); }
    c.strokeStyle = '#cfd6de'; c.lineWidth = 3; c.beginPath(); c.moveTo(ox, oy - GR.ly - 10); c.lineTo(ox, oy); c.lineTo(ox + GR.lx + 10, oy); c.stroke();
    for (v = 0; v <= GR.xm; v++) txt(c, String(v), gx(v), oy + 24, 'rgba(220,228,236,.85)', 18, 'center', 600);
    for (q = .5; q <= GR.ym + 1e-6; q += .5) txt(c, q.toFixed(1), ox - 8, gy(q) + 6, 'rgba(220,228,236,.85)', 18, 'right', 600);
    txt(c, '0', ox - 8, oy + 6, 'rgba(220,228,236,.85)', 18, 'right', 600);
    txt(c, '구리의 질량 (g)', ox + GR.lx + 8, oy + 52, '#f5f5f7', 18, 'right', 700);
    txt(c, '산소의 질량 (g)', ox + 4, oy - GR.ly - 18, '#f5f5f7', 18, 'left', 700);
    var pts = S.rows.filter(function (r) { return r.shown; });
    if (pts.length >= 3) { c.save(); c.setLineDash([10, 8]); c.strokeStyle = 'rgba(255,214,10,.75)'; c.lineWidth = 3; c.beginPath(); c.moveTo(ox, oy); c.lineTo(gx(5.2), gy(1.3)); c.stroke(); c.restore();
      txt(c, '점들이 원점을 지나는 직선 위에 있어요', ox + 10, oy - GR.ly + 22, '#ffd60a', 18, 'left', 700); }
    pts.forEach(function (r) { var x = gx(+r.cu), y = gy(+r.o); disc(c, x, y, 10, '#1d2a38'); disc(c, x, y, 7.5, '#ffd60a'); });
    if (!pts.length) txt(c, '산소 질량을 구하면 점이 찍혀요', ox + GR.lx / 2, oy - GR.ly / 2, 'rgba(200,210,222,.55)', 19, 'center', 600);
  }
  function draw(c) {
    bg(c); banner(c, phase());
    drawBench(c); var dp = drawDish(c); drawTable(c); drawGraph(c);
    if (drag && drag.k === 'sp') spoon(c, S.sp.x, S.sp.y, S.sp.load);
    if (S.sp.inJar > 0 && !S.sp.load && drag) txt(c, '뜨는 중…', S.sp.x, S.sp.y - 30, '#ffd60a', 20, 'center', 800);
    if (S.cu > 0) tag2(c, '구리 ' + g1(S.cu) + ' g 넣음', dp.x, dp.y - 34);
    if (S.msgT > 0) toast(c, S.msg, 330, 330);
    txt(c, '한 숟가락 = 0.4 g · 가열한 접시는 식힌 뒤 잰다고 생각해요', 20, 752, 'rgba(200,210,222,.7)', 16, 'left', 600);
  }
  function tag2(c, s, x, y) { c.font = '700 18px ' + F; var w = c.measureText(s).width + 20; box(c, x - w / 2, y - 22, w, 30, 9, 'rgba(12,24,36,.85)', 'rgba(255,255,255,.25)', 1.5); txt(c, s, x, y, '#f5f5f7', 18); }
  function dishPos() { var d = S.dish; return d.at === 'pan' ? PAN : d.at === 'gauze' ? GAUZE : d; }
  function down(x, y) {
    for (var i = 0; i < S.rows.length; i++) if (!S.rows[i].shown && hit(x, y, cellO(i))) {
      var r = S.rows[i]; r.shown = true; total++;
      log('산소 = ' + r.cuo + ' − ' + r.cu + ' = <b>' + r.o + ' g</b> (구리 ' + r.cu + ' g)'); return true; }
    if (Math.hypot(x - S.sp.x - 40, y - S.sp.y) < 80 && S.newT <= 0) { drag = { k: 'sp', dx: S.sp.x - x, dy: S.sp.y - y }; S.sp.at = 'hand'; return true; }
    var p = dishPos();
    if (Math.abs(x - p.x) < 95 && y > p.y - 80 && y < p.y + 30 && S.newT <= 0) { drag = { k: 'dish', from: S.dish.at, dx: p.x - x, dy: p.y - y }; S.dish = { at: 'hand', x: p.x, y: p.y }; S.settle = 0; return true; }
    if (Math.abs(x - S.bu.x) < 50 && y > S.bu.y - 110 && y < S.bu.y + 10) { drag = { k: 'bu', dx: S.bu.x - x, dy: S.bu.y - y }; S.bu.at = 'hand'; return true; }
    return false;
  }
  function move(x, y) {
    if (!drag) return;
    var nx = clamp(x + drag.dx, 30, 1090), ny = clamp(y + drag.dy, 100, 740);
    if (drag.k === 'sp') { S.sp.x = nx; S.sp.y = ny; }
    else if (drag.k === 'dish') { S.dish.x = nx; S.dish.y = ny; }
    else { S.bu.x = clamp(nx, 40, 620); S.bu.y = clamp(ny, 400, 740); }
  }
  function up() {
    if (!drag) return; var k = drag.k, from = drag.from; drag = null;
    if (k === 'sp') {
      var nearDish = Math.hypot(S.sp.x - dishPos().x, S.sp.y - (dishPos().y - 30)) < 110;
      if (S.sp.load && nearDish) {
        if (S.dish.at !== 'pan') say('접시를 저울에 올린 채로 구리를 담아요', 2.8);
        else if (S.heated) say('가열한 접시예요. 표에 적히면 새 접시가 나와요', 3);
        else if (S.cu >= 4.8 - 1e-6) say('접시가 가득 찼어요 (4.8 g까지)', 2.6);
        else { S.cu = Math.round((S.cu + .4) * 10) / 10; S.settle = .7; }
      } else if (S.sp.load && !hit(S.sp.x, S.sp.y, JAR)) say('구리 가루를 접시 위에서 놓아야 담겨요', 2.4);
      else if (!S.sp.load && !hit(S.sp.x, S.sp.y, JAR)) say('약숟가락을 병 속에 잠시 넣어 구리 가루를 떠요', 2.6);
      S.sp = { at: 'rest', x: SP0.x, y: SP0.y, load: 0, inJar: 0 };
      return;
    }
    if (k === 'dish') {
      var d = S.dish;
      if (Math.abs(d.x - PAN.x) < 120 && Math.abs(d.y - PAN.y) < 120) { S.dish = { at: 'pan', x: PAN.x, y: PAN.y }; S.settle = 1.0; return; }
      if (Math.abs(d.x - GAUZE.x) < 120 && Math.abs(d.y - GAUZE.y) < 120) {
        if (S.cu <= 0) { say('먼저 구리 가루를 담아요', 2.4); S.dish = { at: 'pan', x: PAN.x, y: PAN.y }; return; }
        if (!S.heated && S.logCu !== S.cu) { S.logCu = S.cu; log('가열 전 구리 <b>' + g1(S.cu) + ' g</b>'); }
        S.dish = { at: 'gauze', x: GAUZE.x, y: GAUZE.y }; if (S.bu.at !== 'under') say('가열 장치를 끌어 삼발이 아래에 놓아요', 2.6); return; }
      S.dish = { at: from, x: 0, y: 0 }; if (from === 'pan') S.settle = 1.0;
      return;
    }
    if (Math.abs(S.bu.x - BUU.x) < 100 && S.bu.y > 560) { S.bu = { at: 'under', x: BUU.x, y: BUU.y }; if (S.dish.at !== 'gauze') say('접시를 삼발이 위에 올려야 가열돼요', 2.6); }
    else S.bu = { at: 'rest', x: BU0.x, y: BU0.y };
  }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
    info: function () { return { n: total }; }, take: function () { return queue.splice(0); } };
}

/* =====================================================================
   2. 다르게 해 보기 · 마그네슘 – 산화 마그네슘 그래프 → 마그네슘 – 산소 그래프
   ===================================================================== */
function createMg() {
  var MG = [.6, 1.2, 1.8, 2.4, 3.0], MGO = [1, 2, 3, 4, 5], OX = MGO.map(function (v, i) { return Math.round((v - MG[i]) * 10) / 10; });
  var L = { ox: 96, oy: 620, lx: 400, ly: 420, xm: 3.0, ym: 5 };
  var R = { ox: 650, oy: 620, lx: 400, ly: 420, xm: 3.0, ym: 2.5 };
  var BTN = [860, 690, 236, 56];
  var S, queue = [], drag = null, t = 0, checks = 0;
  function reset() { S = { v: MG.map(function () { return 0; }), moved: MG.map(function () { return false; }), pick: -1, checked: false, okN: 0, msg: '', msgT: 0 }; drag = null; }
  function say(m, d) { S.msg = m; S.msgT = d || 3; }
  function lx(v) { return L.ox + v / L.xm * L.lx; } function ly(v) { return L.oy - v / L.ym * L.ly; }
  function rx(v) { return R.ox + v / R.xm * R.lx; } function ry(v) { return R.oy - v / R.ym * R.ly; }
  function axes(c, G, X, Y, xs, ys, xl, yl, yt) {
    c.strokeStyle = 'rgba(255,255,255,.1)'; c.lineWidth = 1;
    xs.forEach(function (v) { c.beginPath(); c.moveTo(X(v), G.oy); c.lineTo(X(v), G.oy - G.ly); c.stroke(); });
    ys.forEach(function (v) { c.beginPath(); c.moveTo(G.ox, Y(v)); c.lineTo(G.ox + G.lx, Y(v)); c.stroke(); });
    c.strokeStyle = '#cfd6de'; c.lineWidth = 3; c.beginPath(); c.moveTo(G.ox, G.oy - G.ly - 10); c.lineTo(G.ox, G.oy); c.lineTo(G.ox + G.lx + 10, G.oy); c.stroke();
    xs.forEach(function (v) { txt(c, v.toFixed(1), X(v), G.oy + 26, 'rgba(220,228,236,.85)', 19, 'center', 600); });
    ys.forEach(function (v) { txt(c, yt(v), G.ox - 10, Y(v) + 7, 'rgba(220,228,236,.85)', 19, 'right', 600); });
    txt(c, '0', G.ox - 10, G.oy + 7, 'rgba(220,228,236,.85)', 19, 'right', 600);
    txt(c, xl, G.ox + G.lx - 90, G.oy + 56, '#f5f5f7', 19, 'center', 700);
    txt(c, yl, G.ox - 40, G.oy - G.ly - 26, '#f5f5f7', 19, 'left', 700);
  }
  function step(dt) { t += dt; if (S.msgT > 0) S.msgT -= dt; }
  function draw(c) {
    bg(c);
    banner(c, S.checked ? (S.okN === 5 ? '모두 맞았어요! 마그네슘과 결합한 산소의 질량을 그래프로 나타냈어요' : '빨간 ✗ 점을 다시 끌어 맞춰 보고 [확인하기]를 눌러요')
      : '왼쪽 점을 눌러 값을 읽고, 산소의 질량만큼 오른쪽 ↕ 점을 끌어 올려요');
    /* 왼쪽: 마그네슘 – 산화 마그네슘 (주어진 자료) */
    box(c, 16, 90, 534, 664, 16, 'rgba(255,255,255,.04)');
    txt(c, '주어진 자료', 36, 130, '#9fb3c8', 22, 'left', 800); txt(c, '숫자는 예로 든 값', 530, 130, 'rgba(200,210,222,.7)', 17, 'right', 600);
    axes(c, L, lx, ly, MG, [1, 2, 3, 4, 5], '마그네슘의 질량 (g)', '산화 마그네슘의 질량 (g)', function (v) { return String(v); });
    c.strokeStyle = 'rgba(207,214,222,.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(L.ox, L.oy); c.lineTo(lx(3.0), ly(5)); c.stroke();
    MG.forEach(function (m, i) { var x = lx(m), y = ly(MGO[i]), on = S.pick === i;
      if (on) { c.save(); c.setLineDash([8, 7]); c.strokeStyle = '#7fd1ff'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, L.oy); c.lineTo(x, y); c.lineTo(L.ox, y); c.stroke(); c.restore(); }
      disc(c, x, y, on ? 13 : 10, '#1d2a38'); disc(c, x, y, on ? 10 : 7.5, '#f5f5f7'); });
    if (S.pick >= 0) { var p = S.pick, s = '마그네슘 ' + MG[p].toFixed(1) + ' g → 산화 마그네슘 ' + MGO[p].toFixed(1) + ' g';
      c.font = '700 21px ' + F; var w = c.measureText(s).width + 24, bx = 283 - w / 2;
      box(c, bx, 694, w, 40, 10, 'rgba(12,24,36,.92)', '#7fd1ff', 2); txt(c, s, bx + w / 2, 722, '#e8f6ff', 21, 'center', 700); }
    /* 오른쪽: 마그네슘 – 산소 (학생이 만드는 그래프) */
    box(c, 570, 90, 534, 664, 16, 'rgba(255,255,255,.04)');
    txt(c, '내가 만드는 그래프', 590, 130, '#ffd60a', 22, 'left', 800);
    axes(c, R, rx, ry, MG, [.5, 1.0, 1.5, 2.0, 2.5], '마그네슘의 질량 (g)', '산소의 질량 (g)', function (v) { return v.toFixed(1); });
    if (S.checked) { c.save(); c.setLineDash([10, 8]); c.strokeStyle = 'rgba(255,214,10,.8)'; c.lineWidth = 3; c.beginPath(); c.moveTo(R.ox, R.oy); c.lineTo(rx(3.0), ry(2.0)); c.stroke(); c.restore();
      OX.forEach(function (o, i) { disc(c, rx(MG[i]), ry(o), 7, 'rgba(255,214,10,.9)'); }); }
    MG.forEach(function (m, i) {
      var x = rx(m), y = ry(S.v[i]), good = S.checked && Math.abs(S.v[i] - OX[i]) < .05;
      c.strokeStyle = 'rgba(127,209,255,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, R.oy); c.lineTo(x, y); c.stroke();
      if (!S.moved[i]) { c.strokeStyle = '#7fd1ff'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 14, 0, TAU); c.stroke(); txt(c, '↕', x, y - 22, '#7fd1ff', 22, 'center', 900); }
      else { disc(c, x, y, 13, '#0c1824'); disc(c, x, y, 10, '#7fd1ff');
        txt(c, S.v[i].toFixed(1), x + 18, y - 12, '#e8f6ff', 19, 'left', 800);
        if (S.checked) txt(c, good ? '✓' : '✗', x - 22, y - 10, good ? '#30d158' : '#ff6b6b', 26, 'center', 900); }
    });
    if (S.checked && S.okN === 5) txt(c, '마그네슘이 늘면 산소도 일정하게 늘어요', 668, 236, '#ffd60a', 19, 'left', 700);
    bigBtn(c, BTN, '확인하기', S.moved.every(Boolean));
    if (S.msgT > 0) toast(c, S.msg, 560, 400);
    
  }
  function down(x, y) {
    if (hit(x, y, BTN)) {
      if (!S.moved.every(Boolean)) { say('산소 점 5개를 모두 옮긴 뒤에 눌러요', 2.6); return true; }
      S.checked = true; checks++; S.okN = 0;
      var parts = MG.map(function (m, i) { var ok = Math.abs(S.v[i] - OX[i]) < .05; if (ok) S.okN++; return m.toFixed(1) + '→' + S.v[i].toFixed(1) + (ok ? '✓' : '✗'); });
      queue.push('확인: 5개 중 <b>' + S.okN + '개</b> 맞음 · ' + parts.join(' '));
      if (S.okN === 5) queue.push('마그네슘 ' + MG.map(function (m) { return m.toFixed(1); }).join(', ') + ' g → 산소 <b>' + OX.map(function (o) { return o.toFixed(1); }).join(', ') + ' g</b>');
      return true;
    }
    for (var i = 0; i < 5; i++) { if (Math.abs(x - rx(MG[i])) < 26 && Math.abs(y - ry(S.v[i])) < 34) { drag = i; S.checked = false; return true; } }
    for (i = 0; i < 5; i++) { if (Math.hypot(x - lx(MG[i]), y - ly(MGO[i])) < 30) { S.pick = S.pick === i ? -1 : i; return true; } }
    return false;
  }
  function move(x, y) { if (drag === null) return; var v = (R.oy - clamp(y, R.oy - R.ly, R.oy)) / R.ly * R.ym; S.v[drag] = Math.round(v * 10) / 10; S.moved[drag] = true; }
  function up() { drag = null; }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
    info: function () { return { n: checks, ok: S.okN }; }, take: function () { return queue.splice(0); } };
}

window.RX7 = { createCu: createCu, createMg: createMg, scale: scale, dish: dish, spoon: spoon, grainCol: grainCol };
})();
