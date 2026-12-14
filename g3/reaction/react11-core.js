/* 화학 반응 11차시 · 교사 화면과 학생 태블릿이 함께 쓰는 실험 (원본: g3/reaction/src/react11-core.js)
   RX11.createPack()  냉각 장치 만들기: 위에서 가루를 고른다(질산 암모늄 · 비교용 염화 칼슘).
                      ① 약숟가락을 끌어 병에서 가루를 떠서 큰 지퍼 백 입구(점선)에 대고 있으면 가루가 조금씩 들어간다.
                      ② 물이 든 작은 지퍼 백을 끌어 큰 지퍼 백 안에 넣는다.
                      ③ 큰 지퍼 백을 누르고 있으면 누르는 동안 작은 백에서 물이 조금씩 새어 나와 가루가 녹는다.
                      ④ 팔을 끌어 지퍼 백에 대면 팔과 지퍼 백 사이에서 열이 어느 쪽으로 가는지 화살표가 보인다.
                      다 녹고 온도가 가장 많이 변하면 기록에 한 줄, 오른쪽 아래 「넣은 양 – 가장 낮은(높은) 온도」 막대에 하나씩 쌓인다.
   RX11.createLife()  생활 속 예: 가스레인지(메테인이 탈 때) · 오븐 속 빵 반죽(제빵 소다를 가열할 때)
                      가스레인지: 손잡이를 끌어 불 세기를 정한다 → 불꽃에서 냄비로 열이 가서 물의 온도가 올라간다.
                      빵 반죽: 가열 장치를 끌어 반죽에 가까이 · 멀리 → 가까이 있는 동안만 제빵 소다가 분해되어 이산화 탄소 기포가 생긴다.
   공통: step(dt) draw(c) down(x,y) move(x,y) up() reset() info() take()   ·  캔버스 좌표 1120×760
   과학 약속: 열은 늘 온도가 높은 쪽에서 낮은 쪽으로 이동한다. 「냉기」는 이동하지 않는다. 열량(J, kcal)은 쓰지 않는다.
              온도 숫자는 예로 든 값이고 시간은 빠르게 했다. 질산 암모늄·염화 칼슘은 「물에 녹을 때」로 부른다.
              「흡열 반응은 모두 계속 가열해야 한다」로 일반화하지 않는다: 제빵 소다(탄산수소 나트륨)의 분해에 한정해 말한다.
   이 차시에서 다루지 않는 것: 열량 계산, 반응식, 결합 에너지, 광합성·전지 */
(function () {
var W = 1120, H = 760, TAU = 6.2832;
var F = 'Pretendard Variable, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 28) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function box(c, x, y, w, h, r, fill, stroke, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } }
function disc(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function hit(x, y, r) { return x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]; }
function hsh(i, k) { var h = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return h - Math.floor(h); }
function bg(c) { var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#101d2b'); g.addColorStop(1, '#0a131d'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function banner(c, s) { box(c, 20, 16, 1080, 58, 14, 'rgba(255,214,10,.12)', 'rgba(255,214,10,.4)', 2); var px = 26; c.font = '700 ' + px + 'px ' + F; while (px > 15 && c.measureText(s).width > 1040) { px--; c.font = '700 ' + px + 'px ' + F; } txt(c, s, 560, 55, '#ffd60a', px); }
function toast(c, s, x, y) { c.font = '700 24px ' + F; var w = Math.min(1000, c.measureText(s).width + 40); x = clamp(x, w / 2 + 6, W - w / 2 - 6); box(c, x - w / 2, y - 34, w, 50, 14, 'rgba(12,24,36,.94)', 'rgba(255,214,10,.6)', 2); txt(c, s, x, y, '#fff', 24); }
function arrow(c, x1, y1, x2, y2, col, w) { w = w || 5; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.closePath(); c.fill(); }
function heatTag(c, x, y) { box(c, x - 22, y - 24, 44, 32, 8, 'rgba(12,24,36,.92)'); txt(c, '열', x, y, HEAT, 22, 'center', 900); }
function g1(v) { return (Math.round(v * 10 + 1e-6) / 10).toFixed(1); }
var HEAT = '#ff9f43';
var ROOM = 25, SKIN = 33;   // 한여름 캠핑장 공기, 팔 피부 온도 (℃, 예로 든 값)

/* 디지털 온도계 */
function meter(c, x, y, T, lab) {
  box(c, x, y, 150, 66, 12, '#1f2a1f', '#5a6a5a', 3);
  c.save(); c.font = '800 34px ui-monospace, Menlo, Consolas, monospace'; c.textAlign = 'right'; c.fillStyle = '#c8ffb0'; c.fillText(g1(T), x + 112, y + 46); c.restore();
  txt(c, '℃', x + 132, y + 44, '#c8ffb0', 22, 'center', 800); txt(c, lab || '온도계', x + 75, y - 10, '#9fb3c8', 17, 'center', 700);
}
/* 시간–온도 그래프 */
function graph(c, Gr, hist, title, ref, refLab) {
  box(c, 640, 92, 464, 360, 16, 'rgba(255,255,255,.04)');
  txt(c, title || '시간에 따른 온도', 660, 128, '#9fb3c8', 22, 'left', 800);
  var X = function (s) { return Gr.x0 + s / Gr.tm * Gr.w; }, Y = function (v) { return Gr.y0 + Gr.h - (v - Gr.tmin) / (Gr.tmax - Gr.tmin) * Gr.h; };
  c.strokeStyle = 'rgba(255,255,255,.1)'; c.lineWidth = 1;
  for (var v = Gr.tmin; v <= Gr.tmax; v += Gr.step) { c.beginPath(); c.moveTo(Gr.x0, Y(v)); c.lineTo(Gr.x0 + Gr.w, Y(v)); c.stroke(); txt(c, String(v), Gr.x0 - 8, Y(v) + 6, 'rgba(220,228,236,.85)', 16, 'right', 600); }
  c.strokeStyle = '#cfd6de'; c.lineWidth = 3; c.beginPath(); c.moveTo(Gr.x0, Gr.y0 - 6); c.lineTo(Gr.x0, Gr.y0 + Gr.h); c.lineTo(Gr.x0 + Gr.w + 8, Gr.y0 + Gr.h); c.stroke();
  txt(c, '온도(℃)', Gr.x0 + 8, Gr.y0 - 10, '#f5f5f7', 17, 'left', 700); txt(c, '시간 → (빠르게)', Gr.x0 + Gr.w, Gr.y0 + Gr.h + 30, '#f5f5f7', 17, 'right', 700);
  c.save(); c.setLineDash([7, 6]); c.strokeStyle = 'rgba(200,210,222,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(Gr.x0, Y(ref)); c.lineTo(Gr.x0 + Gr.w, Y(ref)); c.stroke(); c.restore();
  txt(c, refLab || '처음 온도', Gr.x0 + Gr.w - 4, Y(ref) - 8, 'rgba(200,210,222,.8)', 15, 'right', 700);
  if (hist.length > 1) { c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.lineJoin = 'round'; c.beginPath(); hist.forEach(function (p, i) { var px = X(p[0]), py = Y(clamp(p[1], Gr.tmin, Gr.tmax)); if (i) c.lineTo(px, py); else c.moveTo(px, py); }); c.stroke();
    var l = hist[hist.length - 1]; disc(c, X(l[0]), Y(clamp(l[1], Gr.tmin, Gr.tmax)), 7, '#ffd60a'); }
}
function spoon(c, s, col, t, pourT) {
  c.save(); c.translate(s.x, s.y); c.rotate(-.2);
  box(c, 12, -6, 140, 12, 6, '#d8dde3', '#8e98a3', 1.5);
  c.fillStyle = '#e8ecf0'; c.beginPath(); c.ellipse(0, 0, 22, 14, 0, 0, TAU); c.fill(); c.strokeStyle = '#8e98a3'; c.lineWidth = 1.5; c.stroke();
  var n = Math.ceil(s.load * 2); for (var i = 0; i < n; i++) disc(c, (hsh(i, 2) - .5) * 26, (hsh(i, 5) - .5) * 12 - 2, 4.5, col);
  c.restore();
  if (pourT > 0) for (i = 0; i < 6; i++) { var q = (t * 3 + i / 6) % 1; disc(c, s.x - 4 + (hsh(i, 7) - .5) * 10, s.y + 10 + q * 90, 3.5, col); }
}
function jar(c, x, y, name, col) {
  box(c, x - 52, y - 40, 104, 150, 16, 'rgba(220,232,244,.16)', 'rgba(220,232,244,.6)', 3);
  box(c, x - 40, y - 56, 80, 20, 6, '#6b7682');
  for (var i = 0; i < 34; i++) disc(c, x - 40 + hsh(i, 4) * 80, y + 50 + hsh(i, 5) * 52, 5, col);
  box(c, x - 48, y + 2, 96, 34, 8, 'rgba(12,24,36,.85)');
  txt(c, name, x, y + 26, '#f5f5f7', name.length > 4 ? 17 : 20, 'center', 800);
}

/* ================= 냉각 장치 ================= */
/* q: 다 녹았을 때 물 50 mL 쪽 온도 변화 = q × 녹은 양 / (50 + 녹은 양) (℃, 예로 든 값)
   질산 암모늄은 물에 녹을 때 열을 흡수, 염화 칼슘은 물에 녹을 때 열을 방출 */
var PMATS = [
  { key: 'nh4no3', name: '질산 암모늄', sub: '냉각 장치 만들기', q: -77, max: 20, k: .9, pc: '#f4f4f0' },
  { key: 'cacl2', name: '염화 칼슘', sub: '비교해 보기', q: 120, max: 12, k: 1.1, pc: '#e9edf2' }
];
function createPack() {
  var TABS = [[24, 86, 300, 62], [334, 86, 300, 62]];
  var JAR = { x: 96, y: 300 }, BAG = { x: 380, y: 470, w: 300, h: 250 }, MOUTH = { x: 380, y: 334 };
  var SP0 = { x: 150, y: 222 }, WB0 = { x: 100, y: 480 }, ARM0 = { x: 160, y: 690 }, ARMON = { x: 156, y: 575 };
  var Gr = { x0: 690, y0: 180, w: 400, h: 220, tm: 120, tmin: -10, tmax: 70, step: 10 };
  var S, queue = [], drag = null, t = 0, trials = [], mi = 0;
  function reset() {
    S = { amt: 0, D: 0, Wt: 0, T: ROOM, tt: 0, hist: [], started: false, sp: { x: SP0.x, y: SP0.y, load: 0 }, wb: { x: WB0.x, y: WB0.y, inBag: false },
      arm: { x: ARM0.x, y: ARM0.y, on: false }, press: 0, pressY: 0, ext: ROOM, logged: false, armLogged: 0, rate: 0, msg: '', msgT: 0, pourT: 0 };
    drag = null;
  }
  function say(m, d) { S.msg = m; S.msgT = d || 3; }
  function M() { return PMATS[mi]; }
  function f(D) { return M().q * D / (50 + D); }
  function step(dt) {
    t += dt; if (S.msgT > 0) S.msgT -= dt; if (S.pourT > 0) S.pourT -= dt;
    var m = M(), sim = dt * 4;
    /* ① 숟가락을 입구에 대고 있으면 가루가 조금씩 들어감 (물이 나오기 전에만) */
    if (drag === 'sp' && S.sp.load > 0 && Math.hypot(S.sp.x - MOUTH.x, S.sp.y - MOUTH.y) < 70) {
      if (S.Wt > 0) say('물이 나온 뒤에는 넣지 않아요. [처음으로]를 눌러 다시 해요', 2.6);
      else { var d = Math.min(S.sp.load, dt * 3, m.max - S.amt); if (d > 0) { S.amt += d; S.sp.load -= d; S.pourT = .3; } else say('이 지퍼 백에는 ' + m.max + ' g까지만 넣어요', 2.4); }
    }
    /* ③ 누르는 동안 작은 백에서 물이 새어 나옴 (누르는 깊이만큼 빠르게) */
    if (drag === 'press' && S.wb.inBag && S.Wt < 50) { S.Wt = Math.min(50, S.Wt + dt * 30 * S.press); if (S.Wt > 0) S.started = true; }
    /* 나온 물에 닿은 가루만 녹음 → 녹은 만큼 열 출입 */
    var target = S.amt * (S.Wt / 50), d0 = S.D, dD = Math.max(0, target - S.D) * (1 - Math.exp(-m.k * sim * .25));
    S.D += dD; S.rate = dt > 0 ? dD / dt : 0;
    S.T += f(S.D) - f(d0);
    S.T += (ROOM - S.T) * (1 - Math.exp(-.004 * sim));
    if (S.arm.on) S.T += (SKIN - S.T) * (1 - Math.exp(-.006 * sim));
    if (S.started) { S.tt += sim; if (S.tt <= Gr.tm && (!S.hist.length || S.tt - S.hist[S.hist.length - 1][0] > .4)) S.hist.push([S.tt, S.T]); }
    if (Math.abs(S.T - ROOM) > Math.abs(S.ext - ROOM)) S.ext = S.T;
    /* 다 녹고 온도가 되돌아가기 시작하면 한 줄 기록 */
    if (!S.logged && S.amt > .5 && S.Wt >= 49.5 && S.D > S.amt * .97 && Math.abs(S.ext - ROOM) > 1 && Math.abs(S.T - S.ext) > .3) {
      S.logged = true; var up = S.ext > ROOM;
      queue.push('<b>' + m.name + '</b> ' + g1(S.amt) + ' g + 물 50 mL → ' + ROOM + ' ℃에서 <b>' + Math.round(S.ext) + ' ℃</b>까지 ' + (up ? '올라감 (열 방출)' : '내려감 (열 흡수)'));
      trials.push({ mi: mi, amt: S.amt, ext: S.ext }); if (trials.length > 6) trials.shift();
    }
  }
  function phase() {
    if (S.arm.on && Math.abs(S.T - SKIN) >= 1) return S.T > SKIN ? '지퍼 백이 팔보다 뜨거워요 → 열이 지퍼 백에서 팔로 이동해요' : '지퍼 백이 팔보다 차가워요 → 열이 팔에서 지퍼 백으로 이동해요';
    if (S.arm.on) return '팔과 지퍼 백의 온도가 비슷해요';
    if (S.amt <= 0) return S.sp.load > 0 ? '숟가락을 큰 지퍼 백 입구(점선)에 대고 있으면 가루가 들어가요' : '약숟가락을 끌어 병 속에 넣었다가 꺼내요 (가루 뜨기)';
    if (!S.wb.inBag) return '물이 든 작은 지퍼 백을 끌어 큰 지퍼 백 안에 넣어요';
    if (S.Wt < 50) return '큰 지퍼 백을 누르고 있어요. 아래로 더 누를수록 물이 빨리 나와요';
    if (!S.arm.on && S.tt > 20 && S.Wt >= 50) return '팔을 끌어 지퍼 백에 대 봐요. 열은 어느 쪽으로 갈까요?';
    return S.logged ? '넣는 양을 바꾸거나 다른 가루로 다시 해 봐요 ([처음으로])' : '가루가 녹는 동안 온도계와 그래프를 봐요';
  }
  function drawBag(c) {
    var b = BAG, m = M(), sq = S.press * 16, x0 = b.x - b.w / 2, y0 = b.y - b.h / 2 + sq * .5;
    /* 큰 지퍼 백 */
    box(c, x0, y0, b.w, b.h - sq * .5, 26, 'rgba(210,228,245,.14)', 'rgba(220,232,244,.75)', 3);
    box(c, x0 + 6, y0 + 8, b.w - 12, 12, 4, 'rgba(220,232,244,.55)');
    txt(c, '큰 지퍼 백', b.x, y0 + 40, '#c8d2dc', 18, 'center', 700);
    /* 새어 나온 물 */
    if (S.Wt > 0) { var wh = 20 + S.Wt * 1.5; box(c, x0 + 10, b.y + b.h / 2 - wh - 6, b.w - 20, wh, 16, 'rgba(127,190,255,.32)'); }
    /* 가루 (녹지 않은 만큼) */
    var left = Math.round((S.amt - S.D) * 3);
    for (var i = 0; i < Math.min(left, 70); i++) disc(c, x0 + 26 + hsh(i, 11) * (b.w - 52), b.y + b.h / 2 - 16 - hsh(i, 12) * 26, 4.5, m.pc);
    /* 작은 지퍼 백 (물) */
    if (S.wb.inBag) drawWB(c, b.x + 45, b.y + 10 + sq * .4, 1 - S.Wt / 50);
    txt(c, '넣은 ' + m.name + ' ' + g1(S.amt) + ' g', b.x, b.y + b.h / 2 + 40, S.amt > 0 ? '#ffd60a' : '#7d8b99', 22, 'center', 800);
    if (S.wb.inBag && S.Wt < 50 && drag !== 'press') txt(c, '↓ 눌러서 물 터뜨리기', b.x, y0 + 76, '#7fd1ff', 20, 'center', 800);
    /* 붙임딱지 + 온도계 */
    /* 열 변색 붙임딱지: 바뀐 칸은 색과 함께 굵은 흰 테두리 */
    var hot = S.T >= 30, cold = S.T <= 10, sx = x0 + 12, sy = y0 + 100;
    box(c, sx, sy, 112, 84, 8, '#f4efe6', '#9a8f7c', 2);
    box(c, sx + 5, sy + 6, 102, 32, 5, hot ? '#e0533d' : '#bdb5a6', hot ? '#fff' : null, 4); txt(c, '30 ℃ 이상', sx + 56, sy + 28, hot ? '#fff' : '#5a5348', 15, 'center', 800);
    box(c, sx + 5, sy + 45, 102, 32, 5, cold ? '#2f7fd8' : '#bdb5a6', cold ? '#fff' : null, 4); txt(c, '10 ℃ 이하', sx + 56, sy + 67, cold ? '#fff' : '#5a5348', 15, 'center', 800);
    meter(c, 460, 186, S.T, '지퍼 백 속 온도');
    c.strokeStyle = '#9aa3ad'; c.lineWidth = 3; c.beginPath(); c.moveTo(535, 252); c.lineTo(510, y0 + 14); c.lineTo(505, b.y + 80); c.stroke();
  }
  function drawWB(c, x, y, full) {
    box(c, x - 70, y - 50, 140, 100, 18, 'rgba(210,228,245,.22)', 'rgba(220,232,244,.8)', 2.5);
    if (full > .02) box(c, x - 62, y + 42 - 84 * full, 124, 84 * full, 12, 'rgba(127,190,255,.55)');
    txt(c, full > .02 ? '물 50 mL' : '빈 작은 백', x, y + 8, '#f5f5f7', 18, 'center', 800);
  }
  function drawArm(c) {
    var a = S.arm; c.save(); c.translate(a.x, a.y);
    c.fillStyle = '#e8b796'; c.beginPath(); c.roundRect(-130, -26, 150, 52, 26); c.fill();
    c.beginPath(); c.ellipse(30, 0, 34, 30, 0, 0, TAU); c.fill();
    for (var i = 0; i < 4; i++) { c.beginPath(); c.roundRect(50, -26 + i * 14, 34, 11, 5.5); c.fill(); }
    c.restore(); txt(c, '팔', a.x - 60, a.y + 50, '#f5f5f7', 20, 'center', 800);
  }
  function drawArmHeat(c) {
    if (!S.arm.on) return;
    var dTh = S.T - SKIN, w = clamp(Math.abs(dTh) / 2.6, 4, 10), y = S.arm.y, ax = S.arm.x + 88, bx = BAG.x - 40;
    if (Math.abs(dTh) < 1) return;
    if (dTh > 0) arrow(c, bx, y, ax, y, HEAT, w); else arrow(c, ax, y, bx, y, HEAT, w);
    heatTag(c, (ax + bx) / 2, y - 18);
  }
  function drawTrials(c) {
    box(c, 640, 466, 464, 282, 16, 'rgba(255,255,255,.04)');
    txt(c, '녹인 양에 따른 온도 변화', 660, 500, '#9fb3c8', 21, 'left', 800);
    var x0 = 700, y0 = 530, h = 170, Y = function (v) { return y0 + h - (v + 10) / 80 * h; };
    c.strokeStyle = '#cfd6de'; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0, y0 + h); c.lineTo(1090, y0 + h); c.stroke();
    [0, 25, 50].forEach(function (v) { txt(c, String(v), x0 - 8, Y(v) + 6, 'rgba(220,228,236,.85)', 15, 'right', 600); });
    c.save(); c.setLineDash([6, 6]); c.strokeStyle = 'rgba(200,210,222,.5)'; c.beginPath(); c.moveTo(x0, Y(ROOM)); c.lineTo(1090, Y(ROOM)); c.stroke(); c.restore();
    txt(c, '처음 ' + ROOM + ' ℃', 1088, Y(ROOM) - 6, 'rgba(200,210,222,.8)', 14, 'right', 700);
    if (!trials.length) { txt(c, '다 녹으면 여기에 하나씩 쌓여요', 895, y0 + 50, 'rgba(200,210,222,.7)', 18, 'center', 700); return; }
    var bw = 44;
    trials.forEach(function (r, i) { var x = x0 + 16 + i * 62, yR = Y(ROOM), yE = Y(clamp(r.ext, -10, 70)), col = r.ext < ROOM ? '#5aa9ff' : '#ff6b5a';
      box(c, x, Math.min(yR, yE), bw - 6, Math.max(3, Math.abs(yE - yR)), 6, col);
      txt(c, Math.round(r.ext) + '℃', x + (bw - 6) / 2, r.ext < ROOM ? yE + 18 : yE - 6, '#fff', 14, 'center', 800);
      txt(c, (r.mi ? '염' : '질') + ' ' + Math.round(r.amt) + 'g', x + (bw - 6) / 2, y0 + h + 20, '#d6dde4', 14, 'center', 700); });
    txt(c, '질: 질산 암모늄 · 염: 염화 칼슘', 1090, y0 + h + 44, 'rgba(200,210,222,.75)', 14, 'right', 600);
  }
  function draw(c) {
    bg(c); banner(c, phase());
    TABS.forEach(function (r, i) { var on = i === mi, m = PMATS[i]; box(c, r[0], r[1], r[2], r[3], 14, on ? '#ffd60a' : 'rgba(255,255,255,.08)', on ? null : 'rgba(255,255,255,.2)', 2);
      txt(c, m.name, r[0] + r[2] / 2, r[1] + 28, on ? '#1d1d1f' : '#f5f5f7', 21, 'center', 800); txt(c, m.sub, r[0] + r[2] / 2, r[1] + 52, on ? '#3a3a3c' : '#a8b4c0', 16, 'center', 700); });
    box(c, 20, 158, 600, 594, 16, 'rgba(255,255,255,.03)');
    jar(c, JAR.x, JAR.y, M().name, M().pc);
    drawBag(c);
    if (!S.wb.inBag) drawWB(c, S.wb.x, S.wb.y, 1);
    c.save(); c.setLineDash([6, 6]); c.strokeStyle = 'rgba(255,214,10,.55)'; c.lineWidth = 2; c.beginPath(); c.arc(MOUTH.x, MOUTH.y, 40, 0, TAU); c.stroke(); c.restore();
    drawArmHeat(c); drawArm(c); spoon(c, S.sp, M().pc, t, S.pourT);
    graph(c, Gr, S.hist, '지퍼 백 속 온도', ROOM, '처음 온도');
    drawTrials(c);
    if (S.msgT > 0) toast(c, S.msg, 330, 236);
  }
  function inBag(x, y) { return Math.abs(x - BAG.x) < BAG.w / 2 && Math.abs(y - BAG.y) < BAG.h / 2; }
  function down(x, y) {
    for (var i = 0; i < 2; i++) if (hit(x, y, TABS[i])) { if (i !== mi) { mi = i; reset(); } return true; }
    var s = S.sp; if (Math.hypot(x - s.x, y - s.y) < 46 || (x > s.x && x < s.x + 150 && Math.abs(y - (s.y - (x - s.x) * .2)) < 24)) { drag = 'sp'; return true; }
    if (x > S.arm.x - 130 && x < S.arm.x + 90 && Math.abs(y - S.arm.y) < 40) { drag = 'arm'; S.arm.on = false; return true; }
    if (!S.wb.inBag && Math.abs(x - S.wb.x) < 75 && Math.abs(y - S.wb.y) < 55) { drag = 'wb'; return true; }
    if (inBag(x, y)) {
      if (S.amt <= 0) { say('먼저 숟가락으로 가루를 넣어요', 2.2); return true; }
      if (!S.wb.inBag) { say('물이 든 작은 지퍼 백을 먼저 넣어요', 2.2); return true; }
      drag = 'press'; S.pressY = y; S.press = .25; return true; }
    return false;
  }
  function move(x, y) {
    if (drag === 'sp') { S.sp.x = clamp(x, 40, 600); S.sp.y = clamp(y, 170, 720); if (S.sp.load <= 0 && Math.abs(x - JAR.x) < 50 && y > JAR.y + 20 && y < JAR.y + 110) S.sp.load = 4; }
    else if (drag === 'wb') { S.wb.x = clamp(x, 80, 560); S.wb.y = clamp(y, 200, 700); }
    else if (drag === 'arm') { S.arm.x = clamp(x, 140, 500); S.arm.y = clamp(y, 420, 716); }
    else if (drag === 'press') S.press = clamp(.25 + (y - S.pressY) / 120, .25, 1);
  }
  function up() {
    if (drag === 'wb') { if (inBag(S.wb.x, S.wb.y)) { S.wb.inBag = true; } else { S.wb.x = WB0.x; S.wb.y = WB0.y; } }
    else if (drag === 'arm') { var on = S.arm.x + 84 > BAG.x - BAG.w / 2 - 50 && S.arm.x + 84 < BAG.x + 40 && S.arm.y > BAG.y - 80 && S.arm.y < BAG.y + BAG.h / 2 + 40;
      if (on) { S.arm.x = ARMON.x; S.arm.y = ARMON.y; S.arm.on = true;
        var sg = S.T > SKIN ? 1 : -1; if (S.started && S.armLogged !== sg && Math.abs(S.T - SKIN) > 3 && Math.abs(S.T - ROOM) > 3) { S.armLogged = sg; queue.push(M().name + ': 팔에 대니 ' + (S.T > SKIN ? '<b>뜨거워요</b> · 열은 지퍼 백 → 팔' : '<b>차가워요</b> · 열은 팔 → 지퍼 백')); } }
      else { S.arm.x = ARM0.x; S.arm.y = ARM0.y; S.arm.on = false; } }
    else if (drag === 'sp') { if (S.sp.load <= 0 || Math.hypot(S.sp.x - MOUTH.x, S.sp.y - MOUTH.y) >= 70) { S.sp.x = SP0.x; S.sp.y = SP0.y; } }
    else if (drag === 'press') S.press = 0;
    drag = null;
  }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
    info: function () { return { n: trials.length }; }, take: function () { return queue.splice(0); } };
}

/* ================= 생활 속 예 ================= */
function createLife() {
  var TABS = [[24, 86, 300, 62], [334, 86, 300, 62]];
  var GrA = { x0: 690, y0: 180, w: 400, h: 220, tm: 120, tmin: 0, tmax: 100, step: 20 };
  var GrB = { x0: 690, y0: 180, w: 400, h: 220, tm: 120, tmin: 0, tmax: 250, step: 50 };
  var POT = { x: 300, y: 380 }, BURN = { x: 300, y: 560 }, KNOB = { x: 300, y: 690 };
  var DOUGH = { x: 280, y: 380 }, HT0 = { x: 500, y: 680 };
  var S, queue = [], drag = null, t = 0, mi = 0, done = [false, false];
  var P = []; for (var i = 0; i < 26; i++) P.push({ x: (hsh(i, 1) - .5) * 180, y: (hsh(i, 2) - .5) * 180, a: hsh(i, 3) * TAU });
  function reset() {
    S = { gas: 0, Tw: 20, tt: 0, hist: [], started: false, logA: false,
      ht: { x: HT0.x, y: HT0.y }, Td: 25, dec: 0, rate: 0, bub: [], logB1: false, logB2: false, wasHot: false, msg: '', msgT: 0 };
    drag = null;
  }
  function say(m, d) { S.msg = m; S.msgT = d || 3; }
  /* 가열 장치가 반죽에 얼마나 가까운가 (0~1) */
  function near() { var d = Math.hypot(S.ht.x - DOUGH.x, S.ht.y - (DOUGH.y + 150)); return clamp(1 - (d - 30) / 180, 0, 1); }
  function step(dt) {
    t += dt; if (S.msgT > 0) S.msgT -= dt;
    var sim = dt * 4;
    if (mi === 0) {
      /* 메테인이 타며 열 방출 → 냄비의 물로 (불 세기만큼) · 공기로 조금씩 식음 */
      S.Tw += S.gas * .9 * sim * (S.Tw < 100 ? 1 : 0); S.Tw += (20 - S.Tw) * (1 - Math.exp(-.002 * sim)); S.Tw = Math.min(S.Tw, 100);
      if (S.gas > .05) S.started = true;
      if (S.started) { S.tt += sim; if (S.tt <= GrA.tm && (!S.hist.length || S.tt - S.hist[S.hist.length - 1][0] > .4)) S.hist.push([S.tt, S.Tw]); }
      if (!S.logA && S.Tw > 60) { S.logA = true; queue.push('<b>가스레인지</b>: 메테인이 타면서 열을 <b>방출</b> → 냄비의 물이 20 ℃에서 60 ℃ 넘게 올라감 (발열 반응)'); if (!done[0]) done[0] = true; }
    } else {
      /* 가열 장치가 가까울수록 반죽으로 열이 많이 감 · 멀면 공기로 식음 */
      var n = near(), heatIn = n * n * 6;
      S.Td += heatIn * sim; S.Td += (25 - S.Td) * (1 - Math.exp(-.03 * sim));
      /* 제빵 소다(탄산수소 나트륨)는 뜨거울 때만 분해 · 분해하면서 열을 흡수(반죽 온도를 조금 낮춤) */
      var r = S.Td > 80 && S.dec < 1 ? Math.min(1 - S.dec, (S.Td - 80) / 120 * .02 * sim) : 0;
      S.dec += r; S.Td -= r * 40; S.rate = dt > 0 ? r / dt : 0;
      if (n > .05) S.started = true;
      if (S.started) { S.tt += sim; if (S.tt <= GrB.tm && (!S.hist.length || S.tt - S.hist[S.hist.length - 1][0] > .4)) S.hist.push([S.tt, S.Td]); }
      if (S.rate > .002 && Math.random() < S.rate * 4) S.bub.push({ x: DOUGH.x + (Math.random() - .5) * 220, y: DOUGH.y + 40 + Math.random() * 30, r: 3, life: 0 });
      S.bub.forEach(function (b) { b.life += dt; b.r = Math.min(10, b.r + dt * 6); b.y -= dt * 14; }); S.bub = S.bub.filter(function (b) { return b.life < 2.2; });
      if (S.rate > .002) S.wasHot = true;
      if (!S.logB1 && S.dec > .08) { S.logB1 = true; queue.push('<b>빵 반죽</b>: 열을 받으니 제빵 소다가 분해되며 <b>이산화 탄소 기포</b>가 생김'); }
      if (S.logB1 && !S.logB2 && !S.logB3 && S.dec >= .98) { S.logB3 = true; queue.push('제빵 소다가 다 분해됐어요. [처음으로]를 누르고 이번에는 중간에 가열 장치를 떼 봐요'); }
      if (S.logB1 && !S.logB2 && S.wasHot && S.rate < .0005 && n < .1 && S.dec < .98) { S.logB2 = true; queue.push('<b>빵 반죽</b>: 가열 장치를 멀리 떼니 <b>기포가 멈춤</b> → 제빵 소다의 분해는 열을 <b>흡수</b>하는 반응이라 열을 받는 동안만 일어나요'); if (!done[1]) done[1] = true; }
    }
  }
  function phase() {
    if (mi === 0) {
      if (S.gas <= .05) return '손잡이를 오른쪽으로 끌어 불을 켜요. 많이 돌릴수록 불이 세져요';
      return S.logA ? '불을 줄이거나 끄면 어떻게 될까요? 빵 반죽도 해 봐요' : '불꽃과 냄비 사이 화살표, 온도계, 그래프를 봐요';
    }
    var n = near();
    if (!S.logB1) return n < .3 ? '가열 장치를 끌어 반죽 바로 아래에 가까이 대요' : '반죽이 뜨거워지기를 기다려요. 기포를 봐요';
    if (!S.logB2) return '이제 가열 장치를 끌어 멀리 떼 봐요. 기포는 어떻게 될까요?';
    return '다시 가까이 대면 어떻게 될까요? 가스레인지와 비교해요';
  }
  function drawGas(c) {
    /* 냄비 */
    var x = POT.x, y = POT.y;
    box(c, x - 150, y - 90, 300, 170, 14, '#5d6772', '#8a96a3', 3); box(c, x - 180, y - 100, 30, 16, 6, '#3b434c'); box(c, x + 150, y - 100, 30, 16, 6, '#3b434c');
    c.save(); c.beginPath(); c.roundRect(x - 140, y - 60, 280, 130, 10); c.clip(); c.fillStyle = 'rgba(127,190,255,.4)'; c.fillRect(x - 140, y - 60, 280, 130);
    if (S.Tw >= 99) for (var i = 0; i < 10; i++) { var q = (t * 1.5 + i / 10) % 1; disc(c, x - 120 + hsh(i, 3) * 240, y + 60 - q * 110, 5 + q * 4, 'rgba(255,255,255,.5)'); }
    c.restore(); txt(c, '냄비 속 물', x, y + 8, '#f5f5f7', 22, 'center', 800); if (S.Tw >= 99) txt(c, '끓어요', x, y + 40, '#fff', 20, 'center', 800);
    /* 화구와 불꽃 */
    box(c, x - 120, BURN.y - 10, 240, 26, 10, '#2b2f35'); box(c, x - 200, BURN.y + 16, 400, 50, 12, '#1d2127', '#3a414a', 2);
    if (S.gas > .05) for (i = 0; i < 9; i++) { var fx = x - 96 + i * 24, fh = 20 + S.gas * 50 + Math.sin(t * 18 + i * 1.7) * 6;
      c.fillStyle = 'rgba(90,150,255,.85)'; c.beginPath(); c.moveTo(fx - 9, BURN.y - 8); c.quadraticCurveTo(fx, BURN.y - 8 - fh * 1.2, fx + 9, BURN.y - 8); c.fill();
      c.fillStyle = 'rgba(200,225,255,.9)'; c.beginPath(); c.moveTo(fx - 4, BURN.y - 8); c.quadraticCurveTo(fx, BURN.y - 8 - fh * .5, fx + 4, BURN.y - 8); c.fill(); }
    /* 열 화살표: 불꽃 → 냄비 */
    if (S.gas > .05) { var w = 4 + S.gas * 6; for (i = 0; i < 3; i++) arrow(c, x - 80 + i * 80, BURN.y - 14, x - 80 + i * 80, y + 40, HEAT, w); heatTag(c, x + 124, y + 106); }
    txt(c, '메테인 + 산소', x - 120, BURN.y + 48, '#c8d2dc', 18, 'left', 700); txt(c, '(도시가스)', x + 50, BURN.y + 48, '#9fb3c8', 16, 'left', 600);
    /* 손잡이: 왼쪽 끝 꺼짐, 오른쪽으로 끌수록 세게 */
    var kx = KNOB.x - 150 + S.gas * 300;
    box(c, KNOB.x - 160, KNOB.y - 8, 320, 16, 8, '#2c3742'); box(c, KNOB.x - 160, KNOB.y - 8, (kx - KNOB.x + 160), 16, 8, '#4c7fd0');
    disc(c, kx, KNOB.y, 26, '#e9edf2'); disc(c, kx, KNOB.y, 18, '#c7cdd4');
    txt(c, '꺼짐', KNOB.x - 182, KNOB.y + 8, '#a8b4c0', 18, 'right', 700); txt(c, '세게', KNOB.x + 182, KNOB.y + 8, '#a8b4c0', 18, 'left', 700);
    txt(c, '불 세기 손잡이 ↔', KNOB.x, KNOB.y + 52, '#7fd1ff', 20, 'center', 800);
    meter(c, 460, 186, S.Tw, '물 온도');
  }
  function drawBake(c) {
    var x = DOUGH.x, y = DOUGH.y, n = near(), rise = S.dec * 70;
    /* 오븐 틀 */
    box(c, x - 200, y - 130, 400, 340, 20, 'rgba(255,255,255,.03)', 'rgba(220,232,244,.35)', 2);
    txt(c, '오븐 속 (옆에서 본 모습)', x, y - 100, '#9fb3c8', 18, 'center', 700);
    /* 틀과 반죽 */
    box(c, x - 150, y + 20, 300, 70, 10, '#6b5d52', '#8f7f72', 2);
    c.fillStyle = '#e8c98f'; c.beginPath(); c.moveTo(x - 140, y + 22); c.quadraticCurveTo(x, y - 40 - rise, x + 140, y + 22); c.closePath(); c.fill();
    c.fillStyle = '#e8c98f'; c.fillRect(x - 140, y + 20, 280, 66);
    /* 제빵 소다 알갱이 (남은 만큼) */
    for (var i = 0; i < 24; i++) if (hsh(i, 9) > S.dec) disc(c, x - 120 + hsh(i, 7) * 240, y + 30 + hsh(i, 8) * 50, 4, '#ffffff');
    /* 기포(이산화 탄소) */
    S.bub.forEach(function (b) { c.strokeStyle = 'rgba(120,80,40,.8)'; c.lineWidth = 2; c.beginPath(); c.arc(b.x, b.y, b.r, 0, TAU); c.stroke(); });
    txt(c, '빵 반죽 + 제빵 소다', x, y - 64, '#c8d2dc', 20, 'center', 800);
    /* 가열 장치 (끌어서 움직임) */
    var hx = S.ht.x, hy = S.ht.y; box(c, hx - 90, hy - 18, 180, 36, 12, '#3a3f46', '#5b636d', 2);
    for (i = 0; i < 5; i++) box(c, hx - 80 + i * 34, hy - 26, 24, 8, 3, n > .05 ? '#ff6b3d' : '#7a4a3a');
    txt(c, '가열 장치 (끌기)', hx, hy + 44, '#7fd1ff', 18, 'center', 800);
    /* 열 화살표: 가열 장치 → 반죽 (가까울 때만) */
    if (n > .05) { var w = 4 + n * 6; arrow(c, hx, hy - 34, x, y + 96, HEAT, w); heatTag(c, (hx + x) / 2 + 30, (hy - 34 + y + 96) / 2); }
    meter(c, 460, 186, S.Td, '반죽 온도');
    /* 분해된 정도 막대 (숫자 없음) */
    box(c, 40, 700, 260, 22, 10, '#2c3742'); box(c, 40, 700, 260 * S.dec, 22, 10, '#e8c98f'); txt(c, '분해된 제빵 소다', 40, 690, '#c8d2dc', 17, 'left', 700);
  }
  function drawZoom(c) {
    box(c, 640, 466, 464, 282, 16, 'rgba(255,255,255,.04)');
    var x = 750, y = 604, r = 100;
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.fillStyle = '#0c1824'; c.fill(); c.clip();
    if (mi === 0) { var sp = clamp(.3 + S.Tw / 60, .3, 2.2); P.forEach(function (p, i) { var a = p.a + t * 3 * sp + i, j = 9 * sp; disc(c, x + p.x + Math.cos(a * 1.7) * j, y + p.y + Math.sin(a * 2.3) * j, 6, '#8fc4ff'); }); }
    else { var on = S.rate > .002; disc(c, x, y, 26, '#ffffff'); txt(c, '소다', x, y + 7, '#1d2a38', 17, 'center', 900);
      if (on) { for (var k = 0; k < 6; k++) { var an = k / 6 * TAU + t * .3, ax = Math.cos(an), ay = Math.sin(an); arrow(c, x + ax * 88, y + ay * 88, x + ax * 34, y + ay * 34, HEAT, 5); }
        for (k = 0; k < 4; k++) { var q = (t * .8 + k / 4) % 1; c.strokeStyle = '#d6dde4'; c.lineWidth = 2; c.beginPath(); c.arc(x - 60 + k * 40, y - 20 - q * 60, 8, 0, TAU); c.stroke(); } } }
    c.restore(); c.strokeStyle = '#7fd1ff'; c.lineWidth = 4; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    txt(c, '돋보기', 866, 512, '#7fd1ff', 22, 'left', 800);
    if (mi === 0) { txt(c, '물 입자가 빨라지면', 866, 552, '#d6dde4', 19, 'left', 700); txt(c, '온도가 높아요', 866, 582, '#d6dde4', 19, 'left', 700); }
    else { txt(c, '열을 받는 동안', 866, 552, '#d6dde4', 19, 'left', 700); txt(c, '분해되며 기체가', 866, 582, '#d6dde4', 19, 'left', 700); txt(c, '생겨요', 866, 612, '#d6dde4', 19, 'left', 700);
      txt(c, S.rate > .002 ? '열을 흡수하는 중' : '분해 멈춤', 866, 656, S.rate > .002 ? HEAT : '#a8b4c0', 20, 'left', 800); }
    txt(c, '입자 크기·빠르기는 과장했어요', 1090, 736, 'rgba(200,210,222,.75)', 15, 'right', 600);
  }
  function draw(c) {
    bg(c); banner(c, phase());
    var names = [['가스레인지', '메테인이 탈 때'], ['빵 반죽', '제빵 소다를 가열할 때']];
    TABS.forEach(function (r, i) { var on = i === mi; box(c, r[0], r[1], r[2], r[3], 14, on ? '#ffd60a' : 'rgba(255,255,255,.08)', on ? null : 'rgba(255,255,255,.2)', 2);
      txt(c, names[i][0], r[0] + r[2] / 2, r[1] + 28, on ? '#1d1d1f' : '#f5f5f7', 21, 'center', 800); txt(c, names[i][1], r[0] + r[2] / 2, r[1] + 52, on ? '#3a3a3c' : '#a8b4c0', 16, 'center', 700); });
    box(c, 20, 158, 600, 594, 16, 'rgba(255,255,255,.03)');
    if (mi === 0) { drawGas(c); graph(c, GrA, S.hist, '냄비 속 물의 온도', 20, '처음 온도'); }
    else { drawBake(c); graph(c, GrB, S.hist, '반죽의 온도', 25, '처음 온도'); }
    drawZoom(c);
    if (S.msgT > 0) toast(c, S.msg, 330, 236);
  }
  function down(x, y) {
    for (var i = 0; i < 2; i++) if (hit(x, y, TABS[i])) { if (i !== mi) { mi = i; reset(); } return true; }
    if (mi === 0) { var kx = KNOB.x - 150 + S.gas * 300; if (Math.abs(y - KNOB.y) < 40 && x > KNOB.x - 180 && x < KNOB.x + 180) { drag = 'knob'; S.gas = clamp((x - KNOB.x + 150) / 300, 0, 1); return true; } return false; }
    if (Math.abs(x - S.ht.x) < 100 && Math.abs(y - S.ht.y) < 50) { drag = 'ht'; return true; }
    return false;
  }
  function move(x, y) {
    if (drag === 'knob') S.gas = clamp((x - KNOB.x + 150) / 300, 0, 1);
    else if (drag === 'ht') { S.ht.x = clamp(x, 110, 520); S.ht.y = clamp(y, 560, 700); }
  }
  function up() { if (drag === 'ht' && near() > .6) { S.ht.x = DOUGH.x; S.ht.y = DOUGH.y + 170; } drag = null; }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
    info: function () { return { n: (done[0] ? 1 : 0) + (done[1] ? 1 : 0) }; }, take: function () { return queue.splice(0); } };
}

window.RX11 = { createPack: createPack, createLife: createLife, arrow: arrow };
})();
