/* 화학 반응 2차시 · 교사 화면과 학생 태블릿이 함께 쓰는 실험 3가지 (원본: g3/reaction/src/react2-core.js)
   RX2.createGas()   탄산수소 나트륨 + 식초(또는 물) → 고무관 → 석회수 : 병·핀치 집게·고무관 끝·검은 종이를 끌어 조작
   RX2.createView()  입자 돋보기: 플라스크 기포 속 · 고무관 속 · 석회수 속
   RX2.createInd()   다르게 해 보기: 수산화 나트륨 용액 + 페놀프탈레인 용액에 묽은 염산을 한 방울씩
   공통: step(dt) draw(c) down(x,y) move(x,y) up() reset() info() take()   ·  캔버스 좌표 1120×760
   과학 메모: 석회수는 이산화 탄소를 더 넣으면 다시 맑아지기도 하지만(교육과정 밖) 이 실험은 흐려진 데서 멈추게 단순화했다. */
(function () {
var W = 1120, H = 760, TAU = 6.2832;
var F = 'Pretendard Variable, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 28) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function box(c, x, y, w, h, r, fill, stroke, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } }
function disc(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
function ring(c, x, y, r, col, lw) { c.strokeStyle = col; c.lineWidth = lw || 2; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function lerp(a, b, u) { return a + (b - a) * u; }
function ease(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
function hash(i) { var s = Math.sin(i * 127.1 + 31.7) * 43758.5453; return s - Math.floor(s); }
function bg(c) { var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#101d2b'); g.addColorStop(1, '#0a131d'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function atom(c, x, y, el, r) {
  var col = { O: ['#ff8a80', '#d93025', '#fff'], H: ['#ffffff', '#b9c7d6', '#1d2a38'], C: ['#9aa0a8', '#4a4f57', '#fff'] }[el];
  var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]);
  disc(c, x, y, r, g);
  c.fillStyle = col[2]; c.font = '800 ' + Math.round(r * 1.05) + 'px ' + F; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(el, x, y + 1); c.textBaseline = 'alphabetic';
}
/* 이산화 탄소 분자: 탄소 원자 1개 양옆에 산소 원자 2개가 맞닿아 일직선 */
function co2(c, x, y, a, s) {
  s = s || 1; var d = 33 * s, dx = Math.cos(a) * d, dy = Math.sin(a) * d;
  atom(c, x - dx, y - dy, 'O', 21 * s); atom(c, x + dx, y + dy, 'O', 21 * s); atom(c, x, y, 'C', 19 * s);
}
function banner(c, s) { box(c, 20, 16, 1080, 58, 14, 'rgba(255,214,10,.12)', 'rgba(255,214,10,.4)', 2); txt(c, s, 560, 55, '#ffd60a', 27); }

/* ---------- 실험 장치 그림 (createGas 와 createView 가 함께 씀) ----------
   S: { soda 0~1, L 플라스크 속 액체 양(0~1 = 10 mL), liq 'vin'|'water'|null, fv 깔때기 속 양, fl 깔때기 속 액체,
        o 핀치 집게 열림, I 기포 세기, flow 관 속 기체 흐름, E 고무관 끝 {x,y}, inJar, cloud 0~1, paper, bub[], jb[] } */
var FX = 300, FBOT = 584, NECK = 282, JX = 840, JTOP = 352, JBOT = 598, LW = 420;
function flaskPath(c) {
  c.beginPath(); c.moveTo(FX - 32, NECK); c.lineTo(FX - 32, 334); c.lineTo(FX - 140, FBOT - 22); c.quadraticCurveTo(FX - 146, FBOT, FX - 120, FBOT);
  c.lineTo(FX + 120, FBOT); c.quadraticCurveTo(FX + 146, FBOT, FX + 140, FBOT - 22); c.lineTo(FX + 32, 334); c.lineTo(FX + 32, NECK);
}
function halfW(y) { return y < 334 ? 32 : 32 + (y - 334) / (FBOT - 22 - 334) * 108; }
function tubePath(c, E) { c.beginPath(); c.moveTo(FX + 104, 318); c.bezierCurveTo(FX + 230, 300, E.x, E.y - 260, E.x, E.y); }
function tubePt(E, u) {
  var p0 = { x: FX + 104, y: 318 }, p1 = { x: FX + 230, y: 300 }, p2 = { x: E.x, y: E.y - 260 }, p3 = E, v = 1 - u;
  return { x: v * v * v * p0.x + 3 * v * v * u * p1.x + 3 * v * u * u * p2.x + u * u * u * p3.x, y: v * v * v * p0.y + 3 * v * v * u * p1.y + 3 * v * u * u * p2.y + u * u * u * p3.y };
}
function stand(c) {
  box(c, 60, 590, 170, 16, 6, '#5d6876'); box(c, 104, 70, 12, 524, 5, '#9aa6b4');
  box(c, 110, 146, 140, 10, 4, '#9aa6b4');
  box(c, 110, 300, 150, 10, 4, '#9aa6b4'); box(c, 252, 292, 16, 26, 4, '#6f7b88');
}
function liquidCol(liq, a) { return liq === 'vin' ? 'rgba(236,214,150,' + a + ')' : 'rgba(170,215,255,' + a + ')'; }
function rig(c, S, t, labels) {
  /* 뒤 배경: 밝은 창 쪽 벽 (흰 흐림이 잘 안 보이게 하는 배경) */
  box(c, 640, 96, 440, 500, 22, '#c3ced9'); box(c, 652, 108, 416, 476, 16, '#d4dde6');
  if (S.paper) box(c, JX - 112, JTOP - 26, 224, 274, 8, '#0b0c0f');
  /* 실험대 */
  box(c, 20, 600, 1080, 14, 6, '#3a4655');
  stand(c);
  /* 깔때기 */
  c.fillStyle = 'rgba(200,228,255,.12)'; c.strokeStyle = 'rgba(210,235,255,.85)'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(FX - 78, 96); c.lineTo(FX + 78, 96); c.lineTo(FX + 9, 158); c.lineTo(FX + 9, 186); c.lineTo(FX - 9, 186); c.lineTo(FX - 9, 158); c.closePath(); c.fill(); c.stroke();
  if (S.fv > .01) {
    var fy = 158 - 58 * Math.sqrt(S.fv), fw = 9 + (158 - fy) * 69 / 62;
    c.fillStyle = liquidCol(S.fl, .72); c.beginPath(); c.moveTo(FX - fw + 2, fy); c.lineTo(FX + fw - 2, fy); c.lineTo(FX + 7, 158); c.lineTo(FX + 7, 184); c.lineTo(FX - 7, 184); c.lineTo(FX - 7, 158); c.closePath(); c.fill();
  }
  c.strokeStyle = '#9aa6b4'; c.lineWidth = 6; c.beginPath(); c.ellipse(FX, 150, 48, 8, 0, 0, TAU); c.stroke();
  /* 고무관 (깔때기 → 마개) + 핀치 집게 */
  box(c, FX - 11, 186, 22, 68, 6, '#b5653a'); box(c, FX - 6, 186, 4, 68, 2, 'rgba(255,255,255,.25)');
  var o = S.o, jaw = 3 + o * 9;
  c.save(); c.translate(FX, 222);
  c.strokeStyle = '#c9d3de'; c.lineWidth = 7; c.lineCap = 'round';
  var hx = 36 + o * 48;
  c.beginPath(); c.moveTo(-20, -jaw - 4); c.lineTo(20, -jaw - 4); c.lineTo(hx, -12); c.moveTo(-20, jaw + 4); c.lineTo(20, jaw + 4); c.lineTo(hx, 12); c.stroke();
  c.restore();
  var K = { x: FX + 52 + o * 48, y: 222 };
  disc(c, K.x, K.y, 17, '#2997ff'); ring(c, K.x, K.y, 17, '#bfe0ff', 3);
  c.fillStyle = '#fff'; c.beginPath(); c.moveTo(K.x + 6, K.y); c.lineTo(K.x - 4, K.y - 7); c.lineTo(K.x - 4, K.y + 7); c.fill();
  /* 마개와 유리관 */
  box(c, FX - 36, 252, 72, 34, 6, '#3d3f44'); box(c, FX - 5, 254, 10, 110, 3, 'rgba(210,235,255,.5)');
  /* 플라스크 */
  c.save(); flaskPath(c); c.closePath(); c.fillStyle = 'rgba(170,210,250,.08)'; c.fill(); c.clip();
  /* 탄산수소 나트륨 가루 */
  var ph = 34 * (.35 + .65 * S.soda), pw = 104 * (.55 + .45 * S.soda);
  c.fillStyle = '#f2f2ee'; c.beginPath(); c.moveTo(FX - pw, FBOT); c.quadraticCurveTo(FX, FBOT - ph * 2, FX + pw, FBOT); c.fill();
  c.fillStyle = 'rgba(0,0,0,.08)'; for (var k = 0; k < 26; k++) disc(c, FX + (hash(k) - .5) * pw * 1.6, FBOT - hash(k + 9) * ph * .8, 2.2, 'rgba(160,160,150,.5)');
  /* 넣은 액체 */
  var ly = FBOT - 56 * Math.sqrt(S.L);
  if (S.L > .005) {
    c.fillStyle = liquidCol(S.liq, .42); c.fillRect(FX - 150, ly, 300, FBOT - ly + 4);
    c.strokeStyle = liquidCol(S.liq, .9); c.lineWidth = 2; c.beginPath(); c.moveTo(FX - halfW(ly), ly); c.lineTo(FX + halfW(ly), ly); c.stroke();
  }
  /* 거품층 */
  if (S.I > .05 && S.L > .005) {
    for (var f = 0; f < 34; f++) { var fx = FX + (hash(f * 3) - .5) * 2 * (halfW(ly) - 8), fh = 6 + 26 * S.I * hash(f * 7); ring(c, fx, ly - fh * (.3 + .7 * Math.abs(Math.sin(t * 3 + f))), 4 + 6 * hash(f), 'rgba(250,250,240,' + (.35 + .5 * S.I) + ')', 2); }
  }
  /* 기포 */
  S.bub.forEach(function (b) { ring(c, b.x, b.y, b.r, 'rgba(255,255,255,.85)', 2); disc(c, b.x - b.r * .3, b.y - b.r * .3, b.r * .25, 'rgba(255,255,255,.7)'); });
  c.restore();
  c.save(); flaskPath(c); c.strokeStyle = 'rgba(210,235,255,.85)'; c.lineWidth = 4; c.stroke(); c.restore();
  /* 가지 */
  c.strokeStyle = 'rgba(210,235,255,.85)'; c.lineWidth = 4; c.beginPath(); c.moveTo(FX + 32, 304); c.lineTo(FX + 104, 312); c.moveTo(FX + 32, 320); c.lineTo(FX + 104, 326); c.stroke();
  /* 떨어지는 방울 */
  S.drops.forEach(function (d) { disc(c, FX, d.y, 5, liquidCol(S.liq || S.fl, .95)); });
  /* 집기병 (뒤) + 석회수 */
  c.fillStyle = 'rgba(190,220,245,.16)'; box(c, JX - 80, JTOP, 160, JBOT - JTOP, 16, 'rgba(190,220,245,.14)');
  box(c, JX - 74, LW, 148, JBOT - LW - 6, 12, 'rgba(200,230,255,.24)');
  if (S.cloud > .005) {
    box(c, JX - 74, LW, 148, JBOT - LW - 6, 12, 'rgba(246,246,240,' + (.82 * S.cloud) + ')');
    for (var q = 0; q < 90; q++) { var qx = JX - 68 + hash(q * 5) * 136, qy = LW + 6 + ((hash(q * 11) * (JBOT - LW - 14)) + t * 4 * (.5 + hash(q))) % (JBOT - LW - 14); disc(c, qx, qy, 1.6 + 1.4 * hash(q * 3), 'rgba(255,255,255,' + (.9 * S.cloud) + ')'); }
  }
  S.jb.forEach(function (b) { ring(c, b.x, b.y, b.r, 'rgba(255,255,255,.9)', 2); });
  c.strokeStyle = 'rgba(200,228,255,.9)'; c.lineWidth = 2; c.beginPath(); c.moveTo(JX - 74, LW); c.lineTo(JX + 74, LW); c.stroke();
  /* 고무관 (가지 → 끝) */
  c.lineCap = 'round'; c.strokeStyle = '#7a3f1f'; c.lineWidth = 18; tubePath(c, S.E); c.stroke();
  c.strokeStyle = '#c4703f'; c.lineWidth = 13; tubePath(c, S.E); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 3; c.save(); c.translate(-3, -3); tubePath(c, S.E); c.stroke(); c.restore();
  box(c, S.E.x - 6, S.E.y - 4, 12, 26, 3, 'rgba(210,235,255,.8)');
  if (!S.inJar) { ring(c, S.E.x, S.E.y + 4, 30, 'rgba(41,151,255,.75)', 3); }
  /* 관 속 기체 흐름 표시 (흐를 때만, 이름 없이) */
  if (S.flow > .02) {
    for (var m = 0; m < 6; m++) { var u = ((t * .45 + m / 6) % 1), p = tubePt(S.E, u * .9 + .05), p2 = tubePt(S.E, Math.min(1, u * .9 + .08)), a = Math.atan2(p2.y - p.y, p2.x - p.x);
      c.save(); c.translate(p.x, p.y); c.rotate(a); c.fillStyle = 'rgba(255,255,255,' + clamp(S.flow * 4, .3, .95) + ')'; c.beginPath(); c.moveTo(7, 0); c.lineTo(-4, -5); c.lineTo(-4, 5); c.fill(); c.restore(); }
  }
  /* 집기병 (앞 유리) */
  c.strokeStyle = 'rgba(220,240,255,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(JX - 80, JTOP - 6); c.lineTo(JX - 80, JBOT - 14); c.quadraticCurveTo(JX - 80, JBOT, JX - 64, JBOT); c.lineTo(JX + 64, JBOT); c.quadraticCurveTo(JX + 80, JBOT, JX + 80, JBOT - 14); c.lineTo(JX + 80, JTOP - 6); c.stroke();
  box(c, JX - 88, JTOP - 14, 176, 12, 5, 'rgba(220,240,255,.5)');
  c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(JX - 64, JTOP + 10, 8, JBOT - JTOP - 40);
  if (labels) {
    txt(c, '깔때기', FX - 96, 120, '#cfe0f1', 22, 'right', 600);
    txt(c, '핀치 집게', FX + 66 + o * 48 + 24, 214, '#9fd0ff', 22, 'left', 700);
    box(c, FX - 104, FBOT - 90, 208, 36, 10, 'rgba(8,16,26,.62)'); txt(c, '탄산수소 나트륨', FX, FBOT - 64, '#cfe0f1', 22, 'center', 600);
    txt(c, '고무관', FX + 210, 282, '#e0b08f', 22, 'center', 600);
    txt(c, '집기병 속 석회수', JX, JTOP - 30, S.paper ? '#1d2a38' : '#1d2a38', 22, 'center', 700);
    if (S.liq) txt(c, '+ ' + (S.liq === 'vin' ? '식초' : '물'), FX + 150, FBOT - 36, S.liq === 'vin' ? '#ecd696' : '#aad7ff', 22, 'left', 700);
  }
}
function bottle(c, x, y, kind, a) {
  c.save(); c.translate(x, y); c.rotate(a || 0);
  var col = kind === 'vin' ? 'rgba(236,214,150,.85)' : 'rgba(170,215,255,.8)';
  box(c, -26, -40, 52, 82, 12, 'rgba(220,240,255,.18)', 'rgba(220,240,255,.85)', 3); box(c, -21, -12, 42, 50, 9, col);
  box(c, -10, -62, 20, 24, 4, 'rgba(220,240,255,.85)');
  box(c, -24, -2, 48, 24, 4, '#f5f5f7'); txt(c, kind === 'vin' ? '식초' : '물', 0, 17, '#1d1d1f', 17, 'center', 800);
  c.restore();
}

/* ================= 1. 탄산수소 나트륨 + 식초 → 석회수 ================= */
function createGas() {
  var S, t = 0, drag = null, note = '', noteT = 0, queue = [], said = {}, seen = {}, sus = {};
  var HOME = { vin: { x: 130, y: 690 }, water: { x: 280, y: 690 }, paper: { x: 960, y: 690 } }, E0 = { x: 610, y: 560 };
  function reset() {
    S = { soda: 1, L: 0, liq: null, fv: 0, fl: null, o: 0, I: 0, A: 0, flow: 0, buf: 0, pushed: 0, E: { x: E0.x, y: E0.y }, inJar: false, cloud: 0, paper: false, bub: [], jb: [], drops: [], dAcc: 0, gas: 0, poured: 0, outT: 0 };
    drag = null; queue = []; said = {}; sus = {}; note = ''; noteT = 0; /* seen 은 처음으로를 눌러도 남김: 식초와 물을 모두 해 봤는지 */
  }
  function say(s) { note = s; noteT = 3; }
  function log(key, text) { if (said[key]) return; said[key] = 1; queue.push(text); }
  function name() { return S.liq === 'vin' ? '<b>식초</b>' : '<b>물</b>'; }
  function step(dt) {
    t += dt; if (noteT > 0) noteT -= dt;
    /* 병을 깔때기에 대면 붓기 */
    if (drag && (drag.k === 'vin' || drag.k === 'water')) {
      drag.pour = Math.abs(drag.x - (FX + 40)) < 150 && drag.y > 10 && drag.y < 190; /* 깔때기 위 넓은 범위 */
      if (drag.pour) {
        if (S.liq && S.liq !== drag.k) { drag.pour = false; say('다른 액체로 해 보려면 [처음으로]를 눌러요'); }
        else if (S.fl && S.fl !== drag.k && S.fv > .02) { drag.pour = false; say('깔때기 속 액체를 다 쓴 뒤에 부어요'); }
        else if (S.poured < .999) { S.fl = drag.k; var add = Math.min(dt * .55, 1 - S.poured); S.fv += add; S.poured += add; }
        else { drag.pour = false; say('10 mL를 다 부었어요'); }
      }
    }
    /* 핀치 집게를 연 만큼 한 방울씩 */
    var rate = S.fv > .001 ? .16 * S.o * S.o : 0, dv = Math.min(S.fv, rate * dt);
    S.fv -= dv;
    if (dv > 0) { S.liq = S.fl; S.dAcc += dv; if (S.dAcc > .02) { S.dAcc = 0; S.drops.push({ y: 360, v: 0 }); } }
    S.drops = S.drops.filter(function (d) { d.v += 900 * dt; d.y += d.v * dt; return d.y < FBOT - 56 * Math.sqrt(S.L) - 4; });
    S.L = Math.min(1.05, S.L + dv);
    /* 식초면 반응: 넣은 식초가 탄산수소 나트륨과 만나 기체가 생긴다 */
    var r = 0;
    if (S.liq === 'vin') { S.A += dv; r = 1.3 * S.A; S.A -= r * dt; S.soda = Math.max(0, S.soda - r * dt * .16); S.gas += r * dt; S.buf += r * dt; }
    S.I += (clamp(r / .12, 0, 1) - S.I) * Math.min(1, dt * 3);
    /* 기포 만들기 */
    if (S.L > .005) { var ly = FBOT - 56 * Math.sqrt(S.L), n = S.I * 55 * dt; while (Math.random() < n) { n -= 1; S.bub.push({ x: FX + (Math.random() - .5) * 170, y: FBOT - 8 - Math.random() * 18, r: 3 + Math.random() * 6, top: ly }); } }
    S.bub = S.bub.filter(function (b) { b.y -= (70 + b.r * 12) * dt; b.x += Math.sin(t * 7 + b.r) * .5; return b.y > b.top + 2; });
    /* 관을 따라 기체가 나가요. 처음 조금은 플라스크 안에 있던 공기 */
    var out = S.buf * Math.min(1, dt * 2.2); S.buf -= out; S.flow += (out / Math.max(dt, .001) - S.flow) * Math.min(1, dt * 4);
    var air = Math.min(out, Math.max(0, .06 - S.pushed)); S.pushed += out;
    S.inJar = S.E.x > JX - 70 && S.E.x < JX + 70 && S.E.y > LW + 14 && S.E.y < JBOT - 10;
    if (S.inJar) {
      S.cloud = Math.min(1, S.cloud + (out - air) * 1.5);
      var m = out / Math.max(dt, .001) * 26 * dt; while (Math.random() < m) { m -= 1; S.jb.push({ x: S.E.x + (Math.random() - .5) * 10, y: S.E.y + 20, r: 3 + Math.random() * 5 }); }
      S.outT = 0;
    } else if (S.flow > .03) { S.outT += dt; if (S.outT > 1.2 && noteT <= 0) say('기체가 공기 중으로 나가요. 고무관 끝을 석회수 속에 넣어요'); }
    S.jb = S.jb.filter(function (b) { b.y -= (80 + b.r * 10) * dt; b.x += Math.sin(t * 8 + b.r) * .6; return b.y > LW + 4; });
    /* 관찰 기록 */
    if (S.liq === 'vin' && S.I > .3) { sus.b = (sus.b || 0) + dt; if (sus.b > .6) { seen.bub = 1; log('bub', name() + ' · 플라스크 안: <b>기포가 생겨요.</b> 탄산수소 나트륨 가루 쪽에서 부글부글 올라와요.'); } }
    if (S.liq === 'vin' && S.soda < .93) log('soda', name() + ' · 탄산수소 나트륨 가루가 <b>조금씩 줄어요.</b>');
    if (S.cloud > .3) { seen.cloud = 1; log('cloud', name() + ' · 석회수: <b>뿌옇게 흐려져요.</b>' + (S.paper ? '' : ' 검은 종이를 대면 더 잘 보여요.')); }
    if (S.paper && S.cloud > .2) log('paper', '검은 종이를 대니 <b>흐림이 뚜렷하게</b> 보여요.');
    /* 물: 조금만 부어도(예전에는 3 mL 넘게 부어야 기록됨) 잠시 지켜보면 기록. 석회수 쪽은 고무관 끝을 넣고 2초 지켜보면 기록 */
    if (S.liq === 'water' && S.L > .04) { sus.w = (sus.w || 0) + dt; if (sus.w > 1.5) { seen.water = 1; log('water', name() + ' · 플라스크 안: <b>기포가 생기지 않아요.</b>'); } }
    if (S.liq === 'water' && S.L > .04 && S.inJar) { sus.wj = (sus.wj || 0) + dt; if (sus.wj > 2) log('water2', name() + ' · 석회수: <b>변화가 없어요.</b>'); }
    if (S.liq === 'vin' && S.poured >= .999 && S.fv < .001 && S.A < .002 && said.cloud) log('end', '식초를 다 넣었더니 기포가 멈췄어요. 석회수는 흐린 그대로예요.');
  }
  function guide() {
    if (note && noteT > 0) return note;
    if (!S.fl && !S.liq) return '병 하나를 끌어 깔때기에 부어요';
    if (S.fv > .01 && S.o < .15) return '파란 손잡이를 끌어 핀치 집게를 열어요';
    if (!S.inJar && (S.L > .02 || S.o > .15)) return '고무관 끝을 끌어 석회수 속에 넣어요';
    if (S.cloud > .2 && !S.paper) return '검은 종이를 끌어 집기병 뒤에 대 보세요';
    if (S.liq === 'vin' && said.end) return '[처음으로]를 누르고 물로도 해 보세요';
    if (S.liq === 'water' && said.water2) return '식초로 했을 때와 무엇이 다른지 비교해요';
    return '플라스크 안과 석회수를 번갈아 살펴봐요';
  }
  function draw(c) {
    bg(c); banner(c, guide());
    rig(c, S, t, true);
    /* 도구 상자 */
    box(c, 20, 628, 1080, 118, 18, 'rgba(255,255,255,.045)', 'rgba(255,255,255,.12)', 2);
    ['vin', 'water'].forEach(function (k) { if (!drag || drag.k !== k) bottle(c, HOME[k].x, HOME[k].y, k); });
    if (!S.paper && !(drag && drag.k === 'paper')) { box(c, HOME.paper.x - 70, HOME.paper.y - 46, 140, 92, 8, '#0b0c0f', 'rgba(255,255,255,.35)', 2); txt(c, '검은 종이', HOME.paper.x, HOME.paper.y + 8, '#d7dde4', 21, 'center', 700); }
    txt(c, '가상 실험 · 기포와 흐림은 크게 그렸어요', 600, 680, '#7f93a8', 19, 'center', 600);
    txt(c, '석회수가 흐려진 뒤의 변화는 단순화했어요', 600, 712, '#7f93a8', 19, 'center', 600);
    if (drag && (drag.k === 'vin' || drag.k === 'water')) {
      var bx = drag.pour ? FX + 84 : drag.x, by = drag.pour ? 66 : drag.y; /* 범위 안이면 깔때기 위로 붙여서 붓기 */
      bottle(c, bx, by, drag.k, drag.pour ? -2.2 : 0);
      if (drag.pour) { c.strokeStyle = liquidCol(drag.k, .9); c.lineWidth = 6; c.beginPath(); c.moveTo(bx - 52, by - 34); c.quadraticCurveTo(FX + 10, 60, FX, 120); c.stroke(); }
    }
    if (drag && drag.k === 'paper') box(c, drag.x - 90, drag.y - 110, 180, 220, 8, 'rgba(11,12,15,.92)', 'rgba(255,255,255,.4)', 2);
  }
  function knob() { return { x: FX + 52 + S.o * 48, y: 222 }; }
  function down(x, y) {
    var K = knob();
    if (Math.hypot(x - K.x, y - K.y) < 46) { drag = { k: 'clamp', ox: K.x - x }; return true; }
    if (Math.hypot(x - S.E.x, y - (S.E.y + 6)) < 52) { drag = { k: 'tube', ox: S.E.x - x, oy: S.E.y - y }; return true; }
    var ks = ['vin', 'water'];
    for (var i = 0; i < 2; i++) { var h = HOME[ks[i]]; if (Math.abs(x - h.x) < 60 && Math.abs(y - h.y) < 66) { drag = { k: ks[i], x: x, y: y - 40 }; return true; } }
    if (!S.paper && Math.abs(x - HOME.paper.x) < 80 && Math.abs(y - HOME.paper.y) < 56) { drag = { k: 'paper', x: x, y: y }; return true; }
    if (S.paper && Math.abs(x - JX) < 112 && y > JTOP - 26 && y < JTOP + 30) { S.paper = false; drag = { k: 'paper', x: x, y: y }; return true; }
    return false;
  }
  function move(x, y) {
    if (!drag) return;
    if (drag.k === 'clamp') { S.o = clamp((x + drag.ox - FX - 52) / 48, 0, 1); return; }
    if (drag.k === 'tube') {
      var ex = clamp(x + drag.ox, 470, 1060), ey = clamp(y + drag.oy, 240, JBOT - 18);
      /* 집기병 근처(병보다 넓게, 입구 위쪽까지)에 가져가면 고무관 끝이 석회수 속으로 들어간다 */
      if (Math.abs(ex - JX) < 160 && ey > JTOP - 90) { ex = clamp(ex, JX - 56, JX + 56); ey = clamp(Math.max(ey, LW + 70), LW + 30, JBOT - 24); }
      S.E = { x: ex, y: ey }; return;
    }
    drag.x = clamp(x, 40, 1080); drag.y = clamp(y - (drag.k === 'paper' ? 0 : 40), 40, 720);
  }
  function up() {
    if (drag && drag.k === 'paper') { if (Math.abs(drag.x - JX) < 210 && drag.y > 150 && drag.y < 700) { S.paper = true; } }
    drag = null;
  }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, info: function () { return { n: Object.keys(seen).length }; }, take: function () { return queue.splice(0); } };
}

/* ================= 2. 입자 돋보기 ================= */
function createView() {
  var t = 0, lens, drag, off, queue, said, dwell, grains;
  var ZONE = [
    { x: FX, y: 540, r: 90, name: '플라스크 기포 속' },
    { x: FX + 200, y: 300, r: 70, name: '고무관 속' },
    { x: JX, y: 520, r: 80, name: '석회수 속' }
  ];
  var VX = 860, VY = 300, VR = 232, SC = .56, OX = 14, OY = 150;
  var S = { soda: .9, L: .6, liq: 'vin', fv: .6, fl: 'vin', o: .7, I: .8, flow: .3, E: { x: JX, y: 560 }, inJar: true, cloud: .5, paper: true, bub: [], jb: [], drops: [] };
  function reset() { lens = { x: 140, y: 680 }; drag = false; queue = []; said = {}; dwell = [0, 0, 0]; grains = []; }
  function toRig(p) { return { x: (p.x - OX) / SC, y: (p.y - OY) / SC }; }
  function zone() { var p = toRig(lens), best = -1, bd = 1e9; for (var i = 0; i < 3; i++) { var d = Math.hypot(p.x - ZONE[i].x, p.y - ZONE[i].y); if (d < ZONE[i].r + 50 && d < bd) { bd = d; best = i; } } return best; }
  function step(dt) {
    t += dt;
    var ly = FBOT - 56 * Math.sqrt(S.L), n = S.I * 50 * dt;
    while (Math.random() < n) { n -= 1; S.bub.push({ x: FX + (Math.random() - .5) * 170, y: FBOT - 8 - Math.random() * 18, r: 3 + Math.random() * 6, top: ly }); }
    S.bub = S.bub.filter(function (b) { b.y -= (70 + b.r * 12) * dt; return b.y > b.top + 2; });
    var m = 14 * dt; while (Math.random() < m) { m -= 1; S.jb.push({ x: S.E.x + (Math.random() - .5) * 10, y: S.E.y + 20, r: 3 + Math.random() * 5 }); }
    S.jb = S.jb.filter(function (b) { b.y -= (80 + b.r * 10) * dt; return b.y > LW + 4; });
    S.cloud = .45 + .1 * Math.sin(t * .4);
    var z = zone();
    for (var i = 0; i < 3; i++) dwell[i] = i === z ? dwell[i] + dt : 0;
    if (z === 2) { if (grains.length < 26 && Math.random() < dt * 3) grains.push({ x: (Math.random() - .5) * 300, y: (Math.random() - .5) * 260, s: 0, k: Math.random() * 1000 }); }
    grains.forEach(function (g) { g.s = Math.min(1, g.s + dt * .8); g.y += dt * 6; if (g.y > 150) g.y -= 300; });
    if (dwell[0] > 1.3 && !said[0]) { said[0] = 1; queue.push('<b>플라스크 기포 속</b> 탄소 원자 1개와 산소 원자 2개가 붙은 <b>이산화 탄소</b> 분자가 가득해요. 처음 넣은 물질에는 없던 기체예요.'); }
    if (dwell[1] > 1.3 && !said[1]) { said[1] = 1; queue.push('<b>고무관 속</b> 같은 분자가 집기병 쪽으로 옮겨 가요. 원자의 종류와 수, 크기는 그대로예요.'); }
    if (dwell[2] > 1.3 && !said[2]) { said[2] = 1; queue.push('<b>석회수 속</b> 물에 녹지 않는 하얀 알갱이(<b>탄산 칼슘</b>)가 생겨 뿌옇게 보여요. 이것도 새로운 물질이에요.'); }
  }
  function view(c) {
    var z = zone();
    c.save(); c.beginPath(); c.arc(VX, VY, VR, 0, TAU); c.clip();
    c.fillStyle = '#08111b'; c.fillRect(VX - VR, VY - VR, VR * 2, VR * 2);
    if (z === 0) {
      c.fillStyle = 'rgba(236,214,150,.22)'; c.fillRect(VX - VR, VY - VR, VR * 2, VR * 2);
      var by = VY + 10 + Math.sin(t * .8) * 8;
      c.fillStyle = 'rgba(255,255,255,.06)'; c.beginPath(); c.arc(VX, by, 168, 0, TAU); c.fill(); ring(c, VX, by, 168, 'rgba(255,255,255,.85)', 4);
      var P = [[-70, -70], [64, -84], [-92, 40], [40, 20], [-10, 104]];
      P.forEach(function (p, k) { co2(c, VX + p[0] + Math.sin(t * 1.3 + k * 2) * 14, by + p[1] + Math.cos(t * 1.1 + k) * 12, t * (.4 + k * .13) + k, 1); });
      txt(c, '기포', VX, VY - 186, '#f5f5f7', 24, 'center', 700);
      txt(c, '식초가 섞인 액체', VX, VY + 214, '#ecd696', 21, 'center', 600);
    } else if (z === 1) {
      box(c, VX - VR, VY - 92, VR * 2, 184, 0, 'rgba(255,255,255,.04)');
      c.fillStyle = '#c4703f'; c.fillRect(VX - VR, VY - 120, VR * 2, 28); c.fillRect(VX - VR, VY + 92, VR * 2, 28);
      for (var k = 0; k < 6; k++) { var x = VX - VR + ((t * 70 + k * 86) % (VR * 2 + 80)) - 40, y = VY - 48 + (k % 3) * 46 + Math.sin(t * 2 + k) * 8; co2(c, x, y, Math.sin(t + k) * .6 + k, 1); }
      txt(c, '→ 집기병 쪽', VX + 40, VY + 160, '#9fd0ff', 22, 'center', 700);
    } else if (z === 2) {
      c.fillStyle = 'rgba(200,230,255,.16)'; c.fillRect(VX - VR, VY - VR, VR * 2, VR * 2);
      grains.forEach(function (g) {
        var s = 8 + 10 * g.s, x = VX + g.x, y = VY + g.y;
        c.fillStyle = 'rgba(250,250,246,' + (.95 * g.s) + ')'; c.beginPath();
        for (var a = 0; a < 7; a++) { var rr = s * (.75 + .35 * hash(g.k + a)), an = a / 7 * TAU; c[a ? 'lineTo' : 'moveTo'](x + Math.cos(an) * rr, y + Math.sin(an) * rr); }
        c.closePath(); c.fill();
      });
      for (var b = 0; b < 3; b++) { var ph = (t * .35 + b / 3) % 1; ring(c, VX - 120 + b * 120, VY + 200 - ph * 420, 14 + b * 4, 'rgba(255,255,255,.8)', 3); }
      txt(c, '물에 녹지 않는 알갱이', VX, VY + 186, '#f5f5f7', 22, 'center', 700);
    } else {
      txt(c, '돋보기를 실험 장치의', VX, VY - 10, '#8ea2b8', 28); txt(c, '세 곳에 대 보세요', VX, VY + 32, '#8ea2b8', 28);
    }
    c.restore();
    ring(c, VX, VY, VR, z >= 0 ? '#ffd60a' : 'rgba(255,255,255,.2)', 5);
    if (z >= 0) {
      box(c, VX + 150, VY - VR + 6, 78, 36, 10, 'rgba(255,214,10,.9)'); txt(c, '과장', VX + 189, VY - VR + 32, '#1d1d1f', 21, 'center', 800);
      txt(c, ZONE[z].name + (z === 2 ? ' · 알갱이를 크게 본 모습' : ' · 크게 본 모형'), VX, 582, '#f5f5f7', 26);
      if (z < 2) txt(c, '원자의 종류·개수·크기는 그대로', VX, 618, '#ffd60a', 22, 'center', 700);
    }
  }
  function draw(c) {
    bg(c);
    c.save(); c.translate(OX, OY); c.scale(SC, SC); rig(c, S, t, false); c.restore();
    ZONE.forEach(function (Z, i) { var p = { x: OX + Z.x * SC, y: OY + Z.y * SC }; c.setLineDash([6, 6]); ring(c, p.x, p.y, Z.r * SC, 'rgba(255,214,10,.45)', 2); c.setLineDash([]); txt(c, String(i + 1), p.x + Z.r * SC + 10, p.y - Z.r * SC + 6, '#ffd60a', 22, 'center', 800); });
    view(c);
    c.save(); c.translate(lens.x, lens.y);
    c.strokeStyle = '#d8e4f0'; c.lineWidth = 9; c.beginPath(); c.arc(0, 0, 40, 0, TAU); c.stroke(); c.fillStyle = 'rgba(170,215,255,.14)'; c.fill();
    c.strokeStyle = '#2997ff'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(31, 31); c.lineTo(76, 76); c.stroke();
    c.restore();
    txt(c, '입자 모형 · 실제 입자는 눈에 보이지 않아요', 1100, 745, '#7f93a8', 20, 'right', 600);
  }
  function down(x, y) { if (Math.hypot(x - lens.x, y - lens.y) < 64 || Math.hypot(x - lens.x - 56, y - lens.y - 56) < 50) { off = { x: lens.x - x, y: lens.y - y }; drag = true; return true; } return false; }
  function move(x, y) { if (drag) lens = { x: clamp(x + off.x, 40, 600), y: clamp(y + off.y, 60, 710) }; }
  function up() { drag = false; }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, info: function () { return { n: Object.keys(said).length }; }, take: function () { return queue.splice(0); } };
}

/* ================= 3. 다르게 해 보기 · 지시약의 색 ================= */
function createInd() {
  var t = 0, S, drag, queue, said, seen;
  var MX = 560, MB = 560, NEQ = 10, HOME = { ph: { x: 250, y: 668 }, acid: { x: 870, y: 668 } };
  function reset() { S = { ph: 0, n: 0, I: 0, spots: [], drops: [], acc: 0 }; drag = null; queue = []; said = {}; seen = {}; }
  function log(k, s) { if (said[k]) return; said[k] = 1; queue.push(s); }
  function target() { if (!S.ph) return 0; var f = Math.max(0, (NEQ - S.n) / NEQ); return ease(f / .55); }
  function colName() { return !S.ph ? '무색 (지시약 넣기 전)' : S.I > .75 ? '붉은색' : S.I > .12 ? '옅은 붉은색' : '무색'; }
  /* 플라스크 입구 위 넓은 범위(입구 폭보다 훨씬 넓게, 위쪽으로 넉넉히)에 대면 입구 위로 붙고 한 방울씩 떨어진다 */
  function over(d) { return d && Math.abs(d.x - MX) < 200 && d.y > 100 && d.y < 340; }
  function at(d) { return over(d) ? { x: MX, y: clamp(d.y, 236, 286) } : d; }
  function step(dt) {
    t += dt;
    if (drag && over(drag)) {
      drag.hold = (drag.hold || 0) + dt;
      if (drag.hold > .6) {
        drag.hold = 0;
        if (drag.k === 'ph' && S.ph >= 3) { S.msg = '지시약은 몇 방울이면 충분해요'; S.msgT = 2.5; }
        else S.drops.push({ k: drag.k, y: at(drag).y + 46, v: 0 });
      }
    } else if (drag) drag.hold = 0;
    S.drops = S.drops.filter(function (d) {
      d.v += 900 * dt; d.y += d.v * dt;
      if (d.y < 390) return true;
      if (d.k === 'ph') { S.ph++; S.spots.push({ x: MX + (Math.random() - .5) * 60, a: 1, pink: true }); }
      else { S.n++; if (S.ph) S.spots.push({ x: MX + (Math.random() - .5) * 60, a: 1, pink: false }); }
      return false;
    });
    S.I += (target() - S.I) * Math.min(1, dt * 1.4);
    S.spots = S.spots.filter(function (p) { p.a -= dt * .7; return p.a > 0; });
    if (S.msgT > 0) S.msgT -= dt;
    if (S.ph && S.I > .7) { seen.red = 1; log('red', '페놀프탈레인 용액을 넣으니 수산화 나트륨 용액이 <b>붉은색</b>이 되었어요.'); }
    if (S.n && !S.ph) log('noind', '지시약 없이 염산을 넣으면 색 변화를 볼 수 없어요. 먼저 페놀프탈레인 용액을 넣어 보세요.');
    if (S.ph && S.I < .7 && S.n > 0) { seen.fade = 1; log('fade', '염산 ' + S.n + '방울: 붉은색이 <b>옅어지기 시작</b>해요.'); }
    if (S.ph && S.I < .03 && S.n >= NEQ) { seen.clear = 1; log('clear', '염산 ' + S.n + '방울: <b>무색</b>이 되었어요.'); }
    if (said.clear && S.n >= NEQ + 3) log('more', '더 넣어도 <b>무색 그대로</b>예요.');
  }
  function flask(c) {
    c.beginPath(); c.moveTo(MX - 34, 330); c.lineTo(MX - 34, 380); c.lineTo(MX - 160, MB - 24); c.quadraticCurveTo(MX - 166, MB, MX - 138, MB); c.lineTo(MX + 138, MB); c.quadraticCurveTo(MX + 166, MB, MX + 160, MB - 24); c.lineTo(MX + 34, 380); c.lineTo(MX + 34, 330);
  }
  function dropper(c, x, y, k, active, sc) {
    c.save(); c.translate(x, y); if (sc) c.scale(sc, sc);
    c.fillStyle = k === 'ph' ? '#8e8e93' : '#ff6a3d'; c.beginPath(); c.ellipse(0, -96, 22, 24, 0, 0, TAU); c.fill();
    box(c, -13, -76, 26, 74, 7, 'rgba(220,240,255,.25)', 'rgba(220,240,255,.85)', 3);
    box(c, -8, -50, 16, 44, 4, k === 'ph' ? 'rgba(240,240,240,.5)' : 'rgba(190,230,255,.6)');
    c.fillStyle = 'rgba(220,240,255,.85)'; c.beginPath(); c.moveTo(-6, -2); c.lineTo(6, -2); c.lineTo(2, 40); c.lineTo(-2, 40); c.fill();
    if (active) disc(c, 0, 46 + (t * 60) % 14, 5, k === 'ph' ? '#f2f2f2' : '#cfeaff');
    c.restore();
  }
  function draw(c) {
    bg(c);
    banner(c, S.msgT > 0 ? S.msg : !S.ph ? '먼저 페놀프탈레인 용액 스포이트를 끌어 플라스크 위에 대요' : S.n < NEQ ? '이제 묽은 염산 스포이트를 플라스크 위에 대고 기다려요' : '색이 어떻게 달라졌는지 기록을 확인해요');
    box(c, 20, 600, 1080, 14, 6, '#3a4655');
    c.save(); flask(c); c.closePath(); c.fillStyle = 'rgba(170,210,250,.07)'; c.fill(); c.clip();
    var ly = 440;
    c.fillStyle = 'rgba(200,225,245,.22)'; c.fillRect(MX - 170, ly, 340, MB - ly + 4);
    if (S.I > .005) { c.fillStyle = 'rgba(232,30,110,' + (.72 * S.I) + ')'; c.fillRect(MX - 170, ly, 340, MB - ly + 4); }
    S.spots.forEach(function (p) {
      var g = c.createRadialGradient(p.x, ly + 20, 2, p.x, ly + 20, 30 + (1 - p.a) * 90);
      if (p.pink) { g.addColorStop(0, 'rgba(232,30,110,' + (.8 * p.a) + ')'); g.addColorStop(1, 'rgba(232,30,110,0)'); }
      else { g.addColorStop(0, 'rgba(225,235,245,' + (.85 * p.a * S.I) + ')'); g.addColorStop(1, 'rgba(225,235,245,0)'); }
      c.fillStyle = g; c.fillRect(MX - 170, ly, 340, MB - ly);
    });
    c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(MX - 110, ly); c.lineTo(MX + 110, ly); c.stroke();
    c.restore();
    c.save(); flask(c); c.strokeStyle = 'rgba(210,235,255,.85)'; c.lineWidth = 4; c.stroke(); c.restore();
    S.drops.forEach(function (d) { disc(c, MX, d.y, 6, d.k === 'ph' ? '#f2f2f2' : '#cfeaff'); });
    txt(c, '묽은 수산화 나트륨 용액', MX, MB + 30, '#cfe0f1', 22, 'center', 600);
    /* 색 이름을 글로 함께 */
    box(c, 770, 360, 310, 172, 18, 'rgba(255,255,255,.06)', 'rgba(255,255,255,.18)', 2);
    txt(c, '지금 색', 925, 398, '#a1b4c8', 22, 'center', 600);
    txt(c, colName(), 925, 442, S.I > .12 ? '#ff7aa8' : '#f5f5f7', S.ph ? 32 : 24, 'center', 800);
    txt(c, '페놀프탈레인 ' + S.ph + '방울', 925, 478, '#f5f5f7', 20, 'center', 600); txt(c, '염산 ' + S.n + '방울', 925, 506, '#f5f5f7', 20, 'center', 600);
    box(c, 20, 628, 1080, 118, 18, 'rgba(255,255,255,.045)', 'rgba(255,255,255,.12)', 2);
    [['ph', '페놀프탈레인 용액'], ['acid', '묽은 염산']].forEach(function (d) {
      var h = HOME[d[0]]; txt(c, d[1], h.x + 50, 700, '#f5f5f7', 24, 'left', 700);
      if (!drag || drag.k !== d[0]) dropper(c, h.x, h.y + 46, d[0], false, .68);
    });
    if (drag) { var q = at(drag); c.save(); c.strokeStyle = over(drag) ? 'rgba(255,214,10,.75)' : 'rgba(255,255,255,.28)'; c.lineWidth = 3; c.setLineDash([10, 8]); c.beginPath(); c.roundRect(MX - 200, 130, 400, 250, 22); c.stroke(); c.restore(); dropper(c, q.x, q.y, drag.k, over(drag)); }
    txt(c, '가상 실험 · 방울은 크게 그렸어요', 1090, 108, '#7f93a8', 19, 'right', 600);
  }
  function down(x, y) {
    for (var k in HOME) { var h = HOME[k]; if (Math.abs(x - h.x) < 60 && y > h.y - 110 && y < h.y + 90) { drag = { k: k, x: x, y: y - 60 }; return true; } }
    return false;
  }
  function move(x, y) { if (drag) { drag.x = clamp(x, 40, 1080); drag.y = clamp(y - 60, 110, 700); } }
  function up() { drag = null; }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, info: function () { return { n: Object.keys(seen).length }; }, take: function () { return queue.splice(0); } };
}

window.RX2 = { createGas: createGas, createView: createView, createInd: createInd, atom: atom, co2: co2, rig: rig, bottle: bottle };
})();
