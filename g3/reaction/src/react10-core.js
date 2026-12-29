/* 화학 반응 10차시 · 교사 화면과 학생 태블릿이 함께 쓰는 실험 (원본: g3/reaction/src/react10-core.js)
   RX10.createLab()  열의 출입 실험: 위에서 물질을 고른다.
                     ① 약숟가락을 끌어 병에서 가루를 뜨고 플라스크 입구에 대고 있으면 가루가 조금씩 들어간다(넣은 양은 연속으로 늘어남).
                     ② 플라스크를 좌우로 끌어 흔들면 섞이면서 반응하거나 녹는다. 섞인 만큼만 열이 출입한다.
                     ③ 손을 끌어 플라스크에 대면 손과 플라스크 사이에서 열이 어느 쪽으로 가는지 화살표가 보인다.
                     온도계 · 열 변색 붙임딱지(30 ℃ 이상 / 10 ℃ 이하 칸) · 시간–온도 그래프 · 입자 돋보기가 함께 변한다.
                     온도가 가장 많이 변한 뒤 기록에 한 줄이 적힌다.
   공통: step(dt) draw(c) down(x,y) move(x,y) up() reset() info() take()   ·  캔버스 좌표 1120×760
   과학 약속: 열은 늘 온도가 높은 쪽에서 낮은 쪽으로 이동한다. 발열이면 반응하는 물질 → 주변, 흡열이면 주변 → 반응하는 물질.
              온도와 열(에너지)은 다른 것이다. 열량(J, kcal)은 쓰지 않는다. 온도 숫자는 예로 든 값이고 시간은 빠르게 했다.
              염화 칼슘·질산 암모늄은 「물에 녹을 때」로 부른다(1차시에서 녹는 것은 물리 변화로 배움). 이온 화합물은 분자 짝으로 그리지 않는다.
   이 차시에서 다루지 않는 것: 열량 계산, 반응식, 냉각 장치 만들기·생활 속 예(11차시) */
(function () {
var W = 1120, H = 760, TAU = 6.2832;
var HPRESS_IMG = new Image(); HPRESS_IMG.src = '../../assets/img/hand-press.png';   /* 실험에서 끄는 손 (AI PNG) */
var F = 'Pretendard Variable, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 28) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function box(c, x, y, w, h, r, fill, stroke, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } }
function disc(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function hit(x, y, r) { return x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]; }
function hsh(i, k) { var h = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return h - Math.floor(h); }
function bg(c) { var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#101d2b'); g.addColorStop(1, '#0a131d'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function banner(c, s) { box(c, 20, 16, 1080, 58, 14, 'rgba(255,214,10,.12)', 'rgba(255,214,10,.4)', 2); var px = 26; c.font = '700 ' + px + 'px ' + F; while (px > 15 && c.measureText(s).width > 1040) { px--; c.font = '700 ' + px + 'px ' + F; } txt(c, s, 560, 55, '#ffd60a', px); }
function toast(c, s, x, y) { c.font = '700 24px ' + F; var w = Math.min(1000, c.measureText(s).width + 40); box(c, x - w / 2, y - 34, w, 50, 14, 'rgba(12,24,36,.94)', 'rgba(255,214,10,.6)', 2); txt(c, s, x, y, '#fff', 24); }
/* 작은 화살촉 규칙: 촉 길이 max(10, 굵기×2.3), 폭은 그 절반, 선 길이의 42% 넘지 않게 */
function arrow(c, x1, y1, x2, y2, col, w) { w = w || 5; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.closePath(); c.fill(); }
function g1(v) { return (Math.round(v * 10 + 1e-6) / 10).toFixed(1); }
var HEAT = '#ff9f43';      // 열 화살표 색 (글자 「열」을 늘 함께 씀)
var ROOM = 20, SKIN = 33;   // 처음 온도(실온), 손 피부 온도 (℃, 예로 든 값)

/* 물질 4가지
   dT: 1 g 이 다 반응(녹음)했을 때 플라스크 온도 변화(℃, 예로 든 값) · k: 빠르기 · max: 넣을 수 있는 양(g)
   kind: 'dis' 물에 녹을 때, 'rx' 화학 반응 */
var MATS = [
  { key: 'cacl2', tab: ['염화 칼슘', '+ 물'], kind: 'dis', jar: '염화 칼슘', base: '물 10 mL', dT: 4.6, k: 1.3, max: 8, pc: '#e9edf2', liquid: true },
  { key: 'bah', tab: ['수산화 바륨', '+ 염화 암모늄'], kind: 'rx', jar: '염화 암모늄', base: '수산화 바륨 10 g', dT: -2.4, k: .75, max: 8, pc: '#f2f2ee', liquid: false },
  { key: 'fe', tab: ['철 가루', '+ 산소 (손난로)'], kind: 'rx', jar: '철 가루', base: '숯가루·소금물 조금', dT: 4.2, k: .32, max: 8, pc: '#5b6168', liquid: false },
  { key: 'nh4no3', tab: ['질산 암모늄', '+ 물 (냉각 팩)'], kind: 'dis', jar: '질산 암모늄', base: '물 10 mL', dT: -2.6, k: 1.1, max: 8, pc: '#f4f4f0', liquid: true }
];

function createLab() {
  var TABS = MATS.map(function (m, i) { return [24 + i * 272, 86, 262, 66]; });
  var JAR = { x: 96, y: 300 }, MOUTH = { x: 330, y: 300 }, FL0 = { x: 330, y: 500 };
  var SP0 = { x: 150, y: 248 }, HAND0 = { x: 110, y: 680 };
  var G = { x0: 690, y0: 232, w: 400, h: 222, tm: 90, tmin: -10, tmax: 60 };
  var MAG = { x: 760, y: 620, r: 112 };
  var S, queue = [], drag = null, t = 0, done = {}, total = 0, mi = 0;
  var P = []; for (var i = 0; i < 30; i++) P.push({ x: (hsh(i, 1) - .5) * 180, y: (hsh(i, 2) - .5) * 180, a: hsh(i, 3) * TAU });
  /* keepMat: 위 물질 탭을 누를 때만 true (고른 탭은 그대로 두고 실험만 새로 시작).
     [처음으로] 와 첫 진입은 keepMat 없이 불러 1번째 탭(염화 칼슘 + 물, idx 0)부터 다시 시작한다. */
  function reset(keepMat) {
    if (!keepMat) mi = 0;
    S = { amt: 0, mix: 0, R: 0, T: ROOM, tt: 0, hist: [], started: false, sp: { x: SP0.x, y: SP0.y, load: 0 }, flx: FL0.x, hand: { x: HAND0.x, y: HAND0.y }, onFl: false,
      ext: ROOM, logged: false, logAmt: 0, handLogged: false, rate: 0, msg: '', msgT: 0, pourT: 0, shake: 0, lastX: 0 };
    drag = null; queue = [];
  }
  function say(m, d) { S.msg = m; S.msgT = d || 3; }
  function log(s) { queue.push(s); }
  function M() { return MATS[mi]; }
  function step(dt) {
    t += dt; if (S.msgT > 0) S.msgT -= dt;
    var m = M(), sim = dt * 3;                     // 시간은 3배 빠르게
    /* ① 숟가락을 입구에 대고 있으면 가루가 조금씩 들어감 */
    if (drag === 'sp' && S.sp.load > 0 && Math.hypot(S.sp.x - MOUTH.x, S.sp.y - MOUTH.y) < 70) {
      var d = Math.min(S.sp.load, dt * 1.6, m.max - S.amt);
      if (d > 0) { S.amt += d; S.sp.load -= d; S.pourT = .3; S.started = true; }
      else if (S.amt >= m.max - 1e-6) say('더 넣을 수 없어요. 플라스크를 좌우로 끌어 흔들어요', 2.4);
    }
    if (S.pourT > 0) S.pourT -= dt;
    /* ② 섞인 만큼만 반응(녹음) → 열 출입. 섞임은 시간이 지나도 조금씩 늘어남 */
    S.mix = clamp(S.mix + sim * .004 * (S.amt > 0 ? 1 : 0), 0, 1);
    var target = S.amt * S.mix, dR = Math.max(0, (target - S.R)) * (1 - Math.exp(-m.k * sim));
    S.R += dR; S.rate = dt > 0 ? dR / dt : 0;
    S.T += m.dT * dR;
    /* 주변(공기)과 열을 주고받아 천천히 처음 온도 쪽으로, 손을 대면 손과도 */
    S.T += (ROOM - S.T) * (1 - Math.exp(-.004 * sim));
    if (S.onFl) S.T += (SKIN - S.T) * (1 - Math.exp(-.004 * sim));
    if (S.started) { S.tt += sim; if (S.tt <= G.tm && (!S.hist.length || S.tt - S.hist[S.hist.length - 1][0] > .25)) S.hist.push([S.tt, S.T]); }
    if (Math.abs(S.T - ROOM) > Math.abs(S.ext - ROOM)) S.ext = S.T;
    /* 가장 많이 변한 뒤(반응이 거의 끝나고 온도가 되돌아가기 시작) 한 줄 기록 */
    if (S.amt > S.logAmt + .3 && S.mix > .6 && S.R > target * .97 && Math.abs(S.ext - ROOM) > 1 && Math.abs(S.T - S.ext) > .3) {
      S.logged = true; S.logAmt = S.amt; var up = S.ext > ROOM;
      log('<b>' + m.jar + '</b> ' + g1(S.amt) + ' g' + (m.liquid ? ' + 물 10 mL' : (mi === 1 ? ' + 수산화 바륨 10 g' : '')) + ' → ' + ROOM + ' ℃에서 <b>' + Math.round(S.ext) + ' ℃</b>까지 ' + (up ? '올라감' : '내려감'));
      if (!done[mi]) { done[mi] = 1; total++; }
    }
  }
  function phase() {
    if (S.amt <= 0) return S.sp.load > 0 ? '숟가락을 플라스크 입구(점선)에 대고 있으면 가루가 들어가요' : '약숟가락을 끌어 병 속에 넣었다가 꺼내요 (가루 뜨기)';
    if (S.mix < .25) return '플라스크를 좌우로 끌어 흔들어요. 더 넣고 싶으면 숟가락으로 더 떠요';
    if (!S.onFl && S.started && S.tt > 8) return '손을 끌어 플라스크에 대 봐요. 열은 어느 쪽으로 갈까요?';
    return S.logged ? '다른 물질을 골라 해 봐요. 넣는 양을 바꿔 다시 해도 좋아요' : '흔들수록 더 많이 섞여요. 온도계와 그래프를 봐요';
  }
  /* ---------- 그림 ---------- */
  function drawJar(c) {
    var x = JAR.x, y = JAR.y, m = M();
    box(c, x - 52, y - 40, 104, 150, 16, 'rgba(220,232,244,.16)', 'rgba(220,232,244,.6)', 3);
    box(c, x - 40, y - 56, 80, 20, 6, '#6b7682');
    for (var i = 0; i < 34; i++) disc(c, x - 40 + hsh(i, 4) * 80, y + 50 + hsh(i, 5) * 52, 5, m.pc);
    box(c, x - 46, y + 2, 92, 34, 8, 'rgba(12,24,36,.85)');
    var px = m.jar.length > 4 ? 17 : 20; txt(c, m.jar, x, y + 26, '#f5f5f7', px, 'center', 800);
  }
  function flaskPath(c, x, y) { c.beginPath(); c.moveTo(x - 24, y - 190); c.lineTo(x - 24, y - 120); c.lineTo(x - 110, y + 70); c.quadraticCurveTo(x - 116, y + 92, x - 92, y + 92); c.lineTo(x + 92, y + 92); c.quadraticCurveTo(x + 116, y + 92, x + 110, y + 70); c.lineTo(x + 24, y - 120); c.lineTo(x + 24, y - 190); }
  function drawFlask(c) {
    var x = S.flx, y = FL0.y, m = M(), wob = drag === 'fl' ? Math.sin(t * 30) * 2 : 0;
    /* 내용물 */
    c.save(); flaskPath(c, x, y); c.clip();
    var top = m.liquid ? y + 10 : y + 52;
    if (m.liquid || S.amt > 0 || !m.liquid) { c.fillStyle = m.liquid ? 'rgba(127,190,255,.28)' : 'rgba(255,255,255,.05)'; c.fillRect(x - 130, top + wob, 260, 120); }
    /* 바닥에 깔린 처음 물질 */
    if (mi === 1) for (var i = 0; i < 40; i++) disc(c, x - 90 + hsh(i, 8) * 180, y + 86 - hsh(i, 9) * 26, 5, '#f2f2ee');
    if (mi === 2) for (i = 0; i < 26; i++) disc(c, x - 80 + hsh(i, 8) * 160, y + 88 - hsh(i, 9) * 14, 4, '#1c1c1c');
    /* 넣은 가루: 섞이지 않은 것은 바닥에, 섞이면 흩어지고(녹은 것은 안 보임) */
    var n = Math.round(S.amt * 6), left = m.liquid ? Math.round((S.amt - S.R) * 6) : n;
    for (i = 0; i < Math.min(n, 60); i++) {
      if (m.liquid && i >= left) continue;
      var sx = x - 86 + hsh(i, 11) * 172, sy = y + 86 - hsh(i, 12) * 20, u = S.mix;
      sx = sx + (hsh(i, 13) - .5) * 40 * u; sy = sy - hsh(i, 14) * 60 * u;
      var col = mi === 2 ? (i < S.R * 6 ? '#8a4b2a' : m.pc) : m.pc;   // 철 가루는 반응하면 녹슨 색으로
      disc(c, sx, sy, 4.5, col);
    }
    c.restore();
    /* 유리 */
    flaskPath(c, x, y); c.strokeStyle = 'rgba(220,232,244,.85)'; c.lineWidth = 4; c.stroke();
    box(c, x - 30, y - 198, 60, 12, 5, 'rgba(220,232,244,.85)');
    txt(c, m.base, x, y + 124, '#c8d2dc', 20, 'center', 700);
    txt(c, '넣은 ' + m.jar + ' ' + g1(S.amt) + ' g', x, y + 152, S.amt > 0 ? '#ffd60a' : '#7d8b99', 22, 'center', 800);
    /* 열 변색 붙임딱지 (두 칸: 30 ℃ 이상 · 10 ℃ 이하), 색이 바뀌면 글자로도 표시 */
    var hot = S.T >= 30, cold = S.T <= 10;
    box(c, x + 30, y - 20, 104, 86, 8, '#f4efe6', '#9a8f7c', 2);
    box(c, x + 36, y - 14, 92, 30, 5, hot ? '#e0533d' : '#bdb5a6'); txt(c, '30 ℃ 이상', x + 82, y + 7, hot ? '#fff' : '#5a5348', 15, 'center', 800);
    box(c, x + 36, y + 24, 92, 30, 5, cold ? '#2f7fd8' : '#bdb5a6'); txt(c, '10 ℃ 이하', x + 82, y + 45, cold ? '#fff' : '#5a5348', 15, 'center', 800);
    if (hot || cold) { box(c, x + 140, y + (hot ? -14 : 24), 84, 30, 8, 'rgba(12,24,36,.9)'); txt(c, '색 변함', x + 182, y + (hot ? 7 : 45), '#fff', 17, 'center', 800); }
    txt(c, '붙임딱지', x + 82, y - 28, '#9fb3c8', 16, 'center', 700);
    /* 온도계 (디지털, 탐침을 플라스크에 꽂음) */
    c.strokeStyle = '#9aa3ad'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 4, y + 60); c.lineTo(x - 4, y - 214); c.lineTo(FL0.x + 120, y - 250); c.stroke();
    var tx = FL0.x; box(c, tx + 110, y - 290, 150, 70, 12, '#1f2a1f', '#5a6a5a', 3);
    c.save(); c.font = '800 36px ui-monospace, Menlo, Consolas, monospace'; c.textAlign = 'right'; c.fillStyle = '#c8ffb0'; c.fillText(g1(S.T), tx + 222, y - 242); c.restore();
    txt(c, '℃', tx + 242, y - 244, '#c8ffb0', 22, 'center', 800); txt(c, '온도계', tx + 185, y - 300, '#9fb3c8', 17, 'center', 700);
    if (drag !== 'fl' && S.amt > 0) txt(c, '↔ 끌어 흔들기', x, y + 182, '#7fd1ff', 20, 'center', 800);
  }
  function drawSpoon(c) {
    var s = S.sp; c.save(); c.translate(s.x, s.y); c.rotate(-.2);
    box(c, 12, -6, 140, 12, 6, '#d8dde3', '#8e98a3', 1.5);
    c.fillStyle = '#e8ecf0'; c.beginPath(); c.ellipse(0, 0, 22, 14, 0, 0, TAU); c.fill(); c.strokeStyle = '#8e98a3'; c.lineWidth = 1.5; c.stroke();
    var n = Math.ceil(s.load * 4); for (var i = 0; i < n; i++) disc(c, (hsh(i, 2) - .5) * 26, (hsh(i, 5) - .5) * 12 - 2, 4.5, M().pc);
    c.restore();
    if (S.pourT > 0) for (i = 0; i < 6; i++) { var q = (t * 3 + i / 6) % 1; disc(c, s.x - 4 + (hsh(i, 7) - .5) * 10, s.y + 10 + q * 120, 3.5, M().pc); }
  }
  function drawHand(c) {
    var h = S.hand; c.save(); c.translate(h.x, h.y);
    if (HPRESS_IMG.complete && HPRESS_IMG.naturalWidth) { var hh = 120, ww = hh * HPRESS_IMG.naturalWidth / HPRESS_IMG.naturalHeight; c.drawImage(HPRESS_IMG, -ww / 2, -hh + 40, ww, hh); }
    else { c.fillStyle = '#e8b796'; c.beginPath(); c.roundRect(-34, -30, 68, 70, 20); c.fill();
      for (var i = 0; i < 4; i++) { c.beginPath(); c.roundRect(-32 + i * 17, -62, 14, 40, 7); c.fill(); }
      c.beginPath(); c.roundRect(28, -18, 30, 14, 7); c.fill(); }
    c.restore(); txt(c, '손', h.x, h.y + 64, '#f5f5f7', 20, 'center', 800);
  }
  function drawHandHeat(c) {
    if (!S.onFl) return;
    var dTh = S.T - SKIN, w = clamp(Math.abs(dTh) / 2.2, 4, 10), ay = FL0.y + 10, fx = S.flx - 92, hx = S.hand.x - 52;
    if (Math.abs(dTh) < 1) { toast(c, '손과 플라스크의 온도가 비슷해요', 330, 720); return; }
    if (dTh > 0) arrow(c, fx, ay, hx, ay, HEAT, w); else arrow(c, hx, ay, fx, ay, HEAT, w);
    var mx = (fx + hx) / 2, my = ay - 18; box(c, mx - 22, my - 24, 44, 32, 8, 'rgba(12,24,36,.9)'); txt(c, '열', mx, my, HEAT, 22, 'center', 900);
    toast(c, dTh > 0 ? '손보다 뜨거워요 → 열이 플라스크에서 손으로' : '손보다 차가워요 → 열이 손에서 플라스크로', 330, 720);
  }
  function drawGraph(c) {
    box(c, 640, 162, 464, 330, 16, 'rgba(255,255,255,.04)');
    txt(c, '시간에 따른 온도', 660, 198, '#9fb3c8', 22, 'left', 800); txt(c, '시간은 빠르게', 1090, 198, 'rgba(200,210,222,.7)', 16, 'right', 600);
    var X = function (s) { return G.x0 + s / G.tm * G.w; }, Y = function (v) { return G.y0 + G.h - (v - G.tmin) / (G.tmax - G.tmin) * G.h; };
    c.strokeStyle = 'rgba(255,255,255,.1)'; c.lineWidth = 1;
    for (var v = -10; v <= 60; v += 10) { c.beginPath(); c.moveTo(G.x0, Y(v)); c.lineTo(G.x0 + G.w, Y(v)); c.stroke(); txt(c, String(v), G.x0 - 8, Y(v) + 6, 'rgba(220,228,236,.85)', 16, 'right', 600); }
    c.strokeStyle = '#cfd6de'; c.lineWidth = 3; c.beginPath(); c.moveTo(G.x0, G.y0 - 6); c.lineTo(G.x0, G.y0 + G.h); c.lineTo(G.x0 + G.w + 8, G.y0 + G.h); c.stroke();
    txt(c, '온도(℃)', G.x0 + 8, G.y0 - 10, '#f5f5f7', 17, 'left', 700); txt(c, '시간 →', G.x0 + G.w, G.y0 + G.h + 30, '#f5f5f7', 17, 'right', 700);
    c.save(); c.setLineDash([7, 6]); c.strokeStyle = 'rgba(200,210,222,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(G.x0, Y(ROOM)); c.lineTo(G.x0 + G.w, Y(ROOM)); c.stroke(); c.restore();
    txt(c, '처음 온도', G.x0 + G.w - 4, Y(ROOM) - 8, 'rgba(200,210,222,.8)', 15, 'right', 700);
    if (S.hist.length > 1) { c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.lineJoin = 'round'; c.beginPath(); S.hist.forEach(function (p, i) { var px = X(p[0]), py = Y(clamp(p[1], G.tmin, G.tmax)); if (i) c.lineTo(px, py); else c.moveTo(px, py); }); c.stroke();
      var l = S.hist[S.hist.length - 1]; disc(c, X(l[0]), Y(clamp(l[1], G.tmin, G.tmax)), 7, '#ffd60a'); }
  }
  function drawMag(c) {
    var x = MAG.x, y = MAG.y, r = MAG.r, m = M(), sp = clamp(.25 + (S.T + 10) / 40, .15, 2.4);
    box(c, 640, 502, 464, 246, 16, 'rgba(255,255,255,.04)');
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = '#0c1824'; c.fill(); c.clip();
    P.forEach(function (p, i) { var a = p.a + t * 3.1 * sp + i, j = 9 * sp; disc(c, x + p.x + Math.cos(a * 1.7) * j, y + p.y + Math.sin(a * 2.3) * j, 6, '#b9c6d3'); });
    /* 반응(녹음)이 일어나는 동안만: 가운데 물질과 주변 입자 사이 열 화살표 */
    if (S.rate > .02) { var out = m.dT > 0; for (var k = 0; k < 6; k++) { var an = k / 6 * TAU + t * .3, r1 = 26, r2 = 84; var ax = Math.cos(an), ay = Math.sin(an);
        if (out) arrow(c, x + ax * r1, y + ay * r1, x + ax * r2, y + ay * r2, HEAT, 5); else arrow(c, x + ax * r2, y + ay * r2, x + ax * r1, y + ay * r1, HEAT, 5); }
      disc(c, x, y, 20, m.pc); txt(c, '열', x, y + 7, '#1d2a38', 20, 'center', 900); }
    c.restore(); c.strokeStyle = '#7fd1ff'; c.lineWidth = 4; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    txt(c, '입자 돋보기', 890, 548, '#7fd1ff', 22, 'left', 800);
    txt(c, '빠르게 움직일수록', 890, 584, '#d6dde4', 19, 'left', 700); txt(c, '온도가 높아요', 890, 610, '#d6dde4', 19, 'left', 700);
    txt(c, '입자 크기·빠르기는', 890, 668, 'rgba(200,210,222,.75)', 17, 'left', 600); txt(c, '과장했어요', 890, 692, 'rgba(200,210,222,.75)', 17, 'left', 600);
    if (S.rate > .02) txt(c, m.dT > 0 ? '열을 내놓는 중' : '열을 흡수하는 중', 890, 730, HEAT, 20, 'left', 800);
  }
  function draw(c) {
    bg(c); banner(c, phase());
    TABS.forEach(function (r, i) { var on = i === mi, m = MATS[i]; box(c, r[0], r[1], r[2], r[3], 14, on ? '#ffd60a' : 'rgba(255,255,255,.08)', on ? null : 'rgba(255,255,255,.2)', 2);
      txt(c, m.tab[0] + ' ' + m.tab[1].replace(/ \(.+\)/, ''), r[0] + r[2] / 2, r[1] + 28, on ? '#1d1d1f' : '#f5f5f7', 19, 'center', 800);
      txt(c, (m.kind === 'dis' ? '물에 녹을 때' : '화학 반응') + (m.tab[1].indexOf('(') > 0 ? ' · ' + m.tab[1].replace(/.*\((.+)\)/, '$1') : ''), r[0] + r[2] / 2, r[1] + 54, on ? '#3a3a3c' : '#a8b4c0', 17, 'center', 700); });
    box(c, 20, 162, 600, 590, 16, 'rgba(255,255,255,.03)');
    drawJar(c); drawFlask(c);
    c.save(); c.setLineDash([6, 6]); c.strokeStyle = 'rgba(255,214,10,.55)'; c.lineWidth = 2; c.beginPath(); c.arc(MOUTH.x, MOUTH.y, 46, 0, TAU); c.stroke(); c.restore();
    drawHandHeat(c); drawHand(c); drawSpoon(c);
    drawGraph(c); drawMag(c);
    if (S.msgT > 0) toast(c, S.msg, 330, 230);
  }
  /* ---------- 조작 ---------- */
  function down(x, y) {
    for (var i = 0; i < 4; i++) if (hit(x, y, TABS[i])) { if (i !== mi) { mi = i; reset(true); } return true; }
    var s = S.sp; if (Math.hypot(x - s.x, y - s.y) < 46 || (x > s.x && x < s.x + 150 && Math.abs(y - (s.y - (x - s.x) * .2)) < 24)) { drag = 'sp'; return true; }
    if (Math.hypot(x - S.hand.x, y - S.hand.y + 10) < 56) { drag = 'hand'; S.onFl = false; return true; }
    if (x > S.flx - 115 && x < S.flx + 115 && y > FL0.y - 120 && y < FL0.y + 95) {
      if (S.amt <= 0) { say('먼저 숟가락으로 가루를 넣어요', 2.2); return true; }
      drag = 'fl'; S.lastX = x; S.grab = x - S.flx; return true; }
    return false;
  }
  function move(x, y) {
    if (drag === 'sp') { S.sp.x = clamp(x, 40, 600); S.sp.y = clamp(y, 180, 720);
      if (S.sp.load <= 0 && Math.abs(x - JAR.x) < 50 && y > JAR.y + 20 && y < JAR.y + 110) { S.sp.load = 2; } }
    else if (drag === 'hand') { S.hand.x = clamp(x, 40, 600); S.hand.y = clamp(y, 200, 720); }
    else if (drag === 'fl') { var nx = clamp(x - S.grab, FL0.x - 70, FL0.x + 70); S.mix = clamp(S.mix + Math.abs(nx - S.flx) / 2600, 0, 1); S.flx = nx; }
  }
  function up() {
    if (drag === 'hand') { var on = Math.abs(S.hand.x - (S.flx - 70)) < 90 && S.hand.y > FL0.y - 40 && S.hand.y < FL0.y + 130;
      if (on) { S.hand.x = S.flx - 155; S.hand.y = FL0.y + 100; S.onFl = true;
        var sg = S.T > SKIN ? 1 : -1; if (S.started && S.handLogged !== sg && Math.abs(S.T - SKIN) > 3 && Math.abs(S.T - ROOM) > 3) { S.handLogged = sg; log(M().jar + ': 손을 대니 ' + (S.T > SKIN ? '<b>뜨거워요</b> · 열은 플라스크 → 손' : '<b>차가워요</b> · 열은 손 → 플라스크')); } }
      else { S.hand.x = HAND0.x; S.hand.y = HAND0.y; S.onFl = false; } }
    else if (drag === 'sp') { if (Math.hypot(S.sp.x - MOUTH.x, S.sp.y - MOUTH.y) >= 70) { S.sp.x = SP0.x; S.sp.y = SP0.y; } }
    else if (drag === 'fl') { S.flx = FL0.x; }
    drag = null;
  }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
    info: function () { return { n: total }; }, take: function () { return queue.splice(0); } };
}

window.RX10 = { createLab: createLab, MATS: MATS, arrow: arrow };
})();
