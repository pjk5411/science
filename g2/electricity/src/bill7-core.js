/* 전기 7차시 「전기 에너지의 전환과 소비 전력」 공통 코어 (교사 화면 · 학생 태블릿 · 게임이 함께 씀)
   - 요금: 한전 주택용 전력 (전력량·기본요금 2023.11.9. 약관, 기후환경 9원·연료비조정 5원/kWh, 부가세 10%, 전력기금 2.7% · 2026년 12월 기준)
   - 그림은 모두 canvas 코드로 그린다. 가전 수치는 대표 예시값이다.
   - 결과(에너지 갈래·사용량·요금)는 학생이 조작한 뒤에만 보인다.
   만든 사람: jaeverse 과학 박재국 */
(function (g) {
'use strict';
var W = 1120, H = 760, F = 'px Pretendard Variable, Pretendard, system-ui, sans-serif';
function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
function won(v) { return Math.round(v).toLocaleString('ko-KR') + '원'; }
function num(v) { return (Math.round(v * 10) / 10).toLocaleString('ko-KR'); }

/* ---------- 요금 계산 ---------- */
var RATE = { low: { base: [910, 1600, 7300], unit: [120, 214.6, 307.3], name: '주택용 저압 (주택·빌라 등)' },
             high: { base: [730, 1260, 6060], unit: [105, 174, 242.3], name: '주택용 고압 (아파트 등)' } };
function bill(kwh, opt) {
  opt = opt || {}; var R = RATE[opt.volt || 'low'], th = opt.summer ? [300, 450] : [200, 400];
  var k = Math.max(0, Math.round(kwh)), tier = k <= th[0] ? 0 : k <= th[1] ? 1 : 2;
  var parts = [Math.min(k, th[0]), cl(k - th[0], 0, th[1] - th[0]), Math.max(0, k - th[1])];
  var energy = Math.floor(parts[0] * R.unit[0] + parts[1] * R.unit[1] + parts[2] * R.unit[2] + 1e-6);
  var base = R.base[tier], climate = k * 9, fuel = k * 5;
  var elec = Math.max(1000, base + energy + climate + fuel);
  var vat = Math.round(elec * 0.1), fund = Math.floor(elec * 0.027 / 10 + 1e-9) * 10;
  return { kwh: k, tier: tier, th: th, parts: parts, base: base, energy: energy, climate: climate, fuel: fuel, elec: elec, vat: vat, fund: fund, total: Math.floor((elec + vat + fund) / 10) * 10 };
}

/* ---------- 그리기 도구 ---------- */
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#E6EDF5'; c.font = (wt || 700) + ' ' + (px || 24) + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function box(c, x, y, w, h, r, fill, stroke, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } }
function circ(c, x, y, r, fill, stroke, lw) { c.beginPath(); c.arc(x, y, r, 0, 6.2832); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } }
function line(c, pts, col, w) { c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.strokeStyle = col; c.lineWidth = w || 2; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); }
function bg(c, w, h) { var gr = c.createLinearGradient(0, 0, 0, h || H); gr.addColorStop(0, '#0c1824'); gr.addColorStop(1, '#09111a'); c.fillStyle = gr; c.fillRect(0, 0, w || W, h || H); }
function metal(c, x, y, w, h, a, b) { var gr = c.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, a); gr.addColorStop(1, b); return gr; }

/* ---------- 가전 그림 : (x,y) 중심, 기준 크기 100×100 · on = 작동 중 · t = 시간 ---------- */
var ICON = {
  fan: function (c, on, t) {
    box(c, -26, 38, 52, 10, 5, '#8fa3b8'); line(c, [0, 38, 0, 6], '#8fa3b8', 7);
    circ(c, 0, -12, 34, '#17222f', '#b9c9da', 3);
    c.save(); c.translate(0, -12); c.rotate(on ? t * 9 : .4);
    for (var i = 0; i < 3; i++) { c.rotate(2.0944); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(6, -26, 30, -28, 24, -10); c.bezierCurveTo(20, -2, 8, 0, 0, 0); c.fillStyle = '#64D2FF'; c.fill(); }
    c.restore(); circ(c, 0, -12, 7, '#e8eef5');
    for (var k = 0; k < 6; k++) { var a = k * 1.047; line(c, [0 + 9 * Math.cos(a), -12 + 9 * Math.sin(a), 33 * Math.cos(a), -12 + 33 * Math.sin(a)], 'rgba(200,215,230,.35)', 1.5); }
  },
  heater: function (c, on, t) {
    box(c, -38, -32, 76, 66, 10, metal(c, -38, -32, 76, 66, '#56677a', '#33414f'), '#b9c9da', 2.5);
    box(c, -30, -24, 60, 48, 6, '#111a24');
    for (var i = 0; i < 4; i++) line(c, [-24, -16 + i * 11, 24, -16 + i * 11], on ? 'rgb(255,' + Math.round(110 + 40 * Math.sin(t * 5 + i)) + ',40)' : '#5d6a78', 5);
    box(c, -30, 34, 12, 10, 3, '#8fa3b8'); box(c, 18, 34, 12, 10, 3, '#8fa3b8');
  },
  lamp: function (c, on) { /* LED 전구 */
    if (on) { var hl = c.createRadialGradient(0, -14, 8, 0, -14, 52); hl.addColorStop(0, 'rgba(255,244,190,.55)'); hl.addColorStop(1, 'rgba(255,244,190,0)'); c.fillStyle = hl; c.fillRect(-52, -66, 104, 104); }
    c.beginPath(); c.arc(0, -16, 26, Math.PI * .82, Math.PI * .18); c.lineTo(14, 18); c.lineTo(-14, 18); c.closePath(); c.fillStyle = on ? '#fff3b8' : '#c9d3de'; c.fill(); c.strokeStyle = '#eef3f8'; c.lineWidth = 2; c.stroke();
    box(c, -15, 18, 30, 10, 2, '#e6e9ee'); box(c, -12, 28, 24, 14, 3, '#8fa3b8'); line(c, [-12, 33, 12, 36], '#5d6a78', 2); line(c, [-10, 38, 10, 41], '#5d6a78', 2); box(c, -6, 42, 12, 5, 2, '#5d6a78');
  },
  bulb: function (c, on) { /* 백열전구 */
    if (on) { var hl = c.createRadialGradient(0, -14, 8, 0, -14, 52); hl.addColorStop(0, 'rgba(255,196,80,.55)'); hl.addColorStop(1, 'rgba(255,196,80,0)'); c.fillStyle = hl; c.fillRect(-52, -66, 104, 104); }
    c.beginPath(); c.moveTo(-12, 24); c.bezierCurveTo(-12, 8, -30, 2, -30, -18); c.arc(0, -18, 30, Math.PI, 0); c.bezierCurveTo(30, 2, 12, 8, 12, 24); c.closePath(); c.fillStyle = on ? 'rgba(255,190,70,.85)' : '#2a3644'; c.fill(); c.strokeStyle = '#dfe8f2'; c.lineWidth = 2.5; c.stroke();
    line(c, [-7, 22, -9, -8, -4, -16, 0, -8, 4, -16, 9, -8, 7, 22], on ? '#fffbe0' : '#9aa7b6', 2.5);
    box(c, -13, 24, 26, 18, 3, '#8fa3b8'); line(c, [-13, 30, 13, 33], '#5d6a78', 2); line(c, [-12, 36, 12, 39], '#5d6a78', 2); box(c, -6, 42, 12, 5, 2, '#5d6a78');
  },
  speaker: function (c, on, t) {
    box(c, -28, -44, 56, 88, 10, metal(c, -28, -44, 56, 88, '#47566a', '#25303d'), '#b9c9da', 2.5);
    circ(c, 0, -22, 10, '#17222f', '#9fb2c6', 3); var p = on ? 1 + .09 * Math.sin(t * 22) : 1;
    circ(c, 0, 14, 21 * p, '#17222f', '#9fb2c6', 3.5); circ(c, 0, 14, 8 * p, '#8fa3b8');
  },
  fridge: function (c) {
    box(c, -28, -46, 56, 92, 8, metal(c, -28, -46, 56, 92, '#eef2f6', '#aebccb'), '#6d7f92', 2);
    line(c, [-28, -12, 28, -12], '#6d7f92', 2.5); line(c, [-18, -34, -18, -20], '#5d6a78', 5); line(c, [-18, -2, -18, 22], '#5d6a78', 5); circ(c, 14, -30, 3, '#30D158');
  },
  cooker: function (c, on, t) {
    c.beginPath(); c.moveTo(-36, -6); c.bezierCurveTo(-34, -36, 34, -36, 36, -6); c.closePath(); c.fillStyle = '#d7dee7'; c.fill();
    box(c, -38, -8, 76, 42, 14, metal(c, -38, -8, 76, 42, '#c0475a', '#7c2634'), '#eadde0', 2);
    box(c, -14, 6, 28, 14, 4, '#17222f'); circ(c, 0, 13, 3, on ? '#FF9F0A' : '#5d6a78'); box(c, -10, -32, 20, 7, 3, '#5d6a78');
    if (on) for (var i = 0; i < 2; i++) { var u = (t * .7 + i * .5) % 1; c.globalAlpha = 1 - u; line(c, [-5 + i * 10, -36 - u * 12, -1 + i * 10, -42 - u * 12], '#e6edf5', 2.5); c.globalAlpha = 1; }
  },
  micro: function (c, on) {
    box(c, -46, -30, 92, 60, 8, metal(c, -46, -30, 92, 60, '#d9e0e8', '#9dacbb'), '#6d7f92', 2);
    box(c, -39, -23, 58, 46, 5, on ? '#6b5420' : '#17222f', '#5d6a78', 2);
    if (on) circ(c, -10, 4, 9, '#FFD60A'); line(c, [-26, 14, 6, 14], '#8fa3b8', 2.5);
    for (var i = 0; i < 3; i++) circ(c, 32, -14 + i * 14, 4.5, '#47566a');
  },
  dryer: function (c, on, t) {
    c.beginPath(); c.moveTo(-6, 4); c.lineTo(4, 44); c.lineTo(22, 40); c.lineTo(16, 4); c.closePath(); c.fillStyle = '#7b5cc4'; c.fill();
    box(c, -22, -30, 56, 40, 20, metal(c, -22, -30, 56, 40, '#b79cff', '#6f4fb8')); box(c, -42, -25, 24, 30, 5, '#4b3a7e'); circ(c, 20, -10, 10, '#4b3a7e', '#d9ccff', 2);
    if (on) for (var i = 0; i < 3; i++) { var u = (t * 1.6 + i / 3) % 1; c.globalAlpha = 1 - u; line(c, [-46 - u * 8, -18 + i * 9, -56 - u * 10, -18 + i * 9], '#FFB36B', 3); c.globalAlpha = 1; }
  },
  pot: function (c, on, t) {
    c.beginPath(); c.moveTo(-24, -24); c.lineTo(22, -24); c.lineTo(30, 32); c.lineTo(-30, 32); c.closePath(); c.fillStyle = metal(c, -30, -24, 60, 56, '#e6ecf3', '#8e9fb1'); c.fill(); c.strokeStyle = '#6d7f92'; c.lineWidth = 2; c.stroke();
    c.beginPath(); c.moveTo(22, -16); c.bezierCurveTo(46, -16, 46, 20, 27, 22); c.strokeStyle = '#3d4b5b'; c.lineWidth = 7; c.stroke();
    line(c, [-23, -18, -40, -30], '#b9c9da', 8); box(c, -16, -34, 30, 10, 5, '#3d4b5b'); box(c, -32, 32, 64, 9, 4, '#3d4b5b'); circ(c, 0, 36, 2.5, on ? '#FF9F0A' : '#5d6a78');
    if (on) for (var i = 0; i < 2; i++) { var u = (t * .8 + i * .5) % 1; c.globalAlpha = 1 - u; line(c, [-40 + i * 5, -36 - u * 10, -36 + i * 5, -44 - u * 10], '#e6edf5', 2.5); c.globalAlpha = 1; }
  },
  dispenser: function (c, on) {
    box(c, -26, -20, 52, 66, 8, metal(c, -26, -20, 52, 66, '#e9eef4', '#a9b8c8'), '#6d7f92', 2);
    box(c, -18, -46, 36, 28, 10, 'rgba(100,210,255,.5)', '#9fd8f5', 2); box(c, -17, -8, 34, 24, 4, '#17222f'); circ(c, -8, -12, 3.5, '#FF6A3D'); circ(c, 8, -12, 3.5, '#3FA9FF'); box(c, -8, 6, 16, 10, 2, '#e6edf5');
    if (on) circ(c, 0, 32, 4, '#FF9F0A');
  },
  laptop: function (c, on) {
    box(c, -34, -32, 68, 46, 5, '#47566a', '#b9c9da', 2); box(c, -29, -27, 58, 36, 2, on ? '#2f7fd6' : '#17222f');
    c.beginPath(); c.moveTo(-34, 16); c.lineTo(34, 16); c.lineTo(46, 30); c.lineTo(-46, 30); c.closePath(); c.fillStyle = '#9dacbb'; c.fill(); box(c, -9, 22, 18, 5, 2, '#6d7f92');
  },
  desktop: function (c, on) {
    box(c, -46, -34, 62, 46, 4, '#3d4b5b', '#b9c9da', 2); box(c, -41, -29, 52, 36, 2, on ? '#2f7fd6' : '#17222f'); line(c, [-15, 12, -15, 28], '#9dacbb', 6); box(c, -32, 28, 34, 7, 3, '#9dacbb');
    box(c, 22, -40, 26, 76, 4, metal(c, 22, -40, 26, 76, '#56677a', '#2b3743'), '#b9c9da', 2); circ(c, 35, -28, 3.5, on ? '#30D158' : '#5d6a78'); line(c, [28, -16, 42, -16], '#17222f', 3); line(c, [28, -8, 42, -8], '#17222f', 3);
  },
  aircon: function (c, on, t) {
    box(c, -46, -32, 92, 34, 12, metal(c, -46, -32, 92, 34, '#f4f7fa', '#bdcad8'), '#6d7f92', 2); line(c, [-36, -8, 36, -8], '#5d6a78', 4); circ(c, 34, -22, 3, on ? '#30D158' : '#8fa3b8');
    if (on) for (var i = 0; i < 4; i++) { var x = -30 + i * 20, u = (t * .9 + i * .23) % 1; c.globalAlpha = 1 - u * .8; line(c, [x, 6 + u * 16, x - 4, 16 + u * 18, x, 26 + u * 18], '#64D2FF', 3); c.globalAlpha = 1; }
  },
  tv: function (c, on) {
    box(c, -46, -34, 92, 56, 6, '#2b3743', '#b9c9da', 2.5); box(c, -40, -28, 80, 44, 3, on ? '#3b8fe0' : '#17222f');
    if (on) { c.beginPath(); c.moveTo(-40, 16); c.lineTo(-12, -8); c.lineTo(6, 8); c.lineTo(20, -2); c.lineTo(40, 16); c.closePath(); c.fillStyle = '#2fae6a'; c.fill(); circ(c, 22, -16, 6, '#FFE16B'); }
    line(c, [-22, 34, 0, 22, 22, 34], '#9dacbb', 5);
  },
  stand: function (c, on, t) {
    box(c, -20, -46, 40, 90, 10, metal(c, -20, -46, 40, 90, '#e8e2d4', '#b3a993'), '#7d745f', 2); box(c, -13, -38, 26, 30, 4, '#4d4838'); for (var j = 0; j < 4; j++) line(c, [-10, -32 + j * 7, 10, -32 + j * 7], '#b3a993', 2);
    circ(c, 0, 6, 4, on ? '#30D158' : '#7d745f'); box(c, -26, 42, 52, 6, 3, '#7d745f');
    if (on) for (var i = 0; i < 3; i++) { var u = (t * .9 + i / 3) % 1; c.globalAlpha = 1 - u; line(c, [24 + u * 16, -34 + i * 10, 36 + u * 18, -34 + i * 10], '#64D2FF', 3); c.globalAlpha = 1; }
  },
  mat: function (c, on, t) {
    c.beginPath(); c.moveTo(-34, -22); c.lineTo(46, -22); c.lineTo(34, 28); c.lineTo(-46, 28); c.closePath(); c.fillStyle = '#8a5a46'; c.fill(); c.strokeStyle = '#d9b29c'; c.lineWidth = 2.5; c.stroke();
    for (var i = 0; i < 4; i++) { var y = -12 + i * 11; line(c, [-28 - i * 2.4, y, 34 - i * 2.4, y], on ? '#FF9F0A' : '#b98a74', 3); }
    box(c, 30, 24, 18, 14, 4, '#3d4b5b'); circ(c, 39, 31, 3, on ? '#FF453A' : '#8fa3b8');
  }
};
function icon(c, id, x, y, s, on, t) { c.save(); c.translate(x, y); c.scale(s / 100, s / 100); ICON[id](c, on, t || 0); c.restore(); }

/* 시계 다이얼 : v/max 만큼 부채꼴 */
function dial(c, x, y, r, v, max, col, hot) {
  circ(c, x, y, r, '#17222f', hot ? '#FFD60A' : '#8fa3b8', 4);
  if (v > 0) { c.beginPath(); c.moveTo(x, y); c.arc(x, y, r - 6, -Math.PI / 2, -Math.PI / 2 + 6.2832 * Math.min(v / max, .99999)); c.closePath(); c.fillStyle = col; c.fill(); }
  for (var i = 0; i < 12; i++) { var a = i * .5236; line(c, [x + (r - 10) * Math.cos(a), y + (r - 10) * Math.sin(a), x + (r - 4) * Math.cos(a), y + (r - 4) * Math.sin(a)], 'rgba(220,232,245,.6)', 2); }
  var h = -Math.PI / 2 + 6.2832 * v / max; line(c, [x, y, x + (r - 14) * Math.cos(h), y + (r - 14) * Math.sin(h)], '#fff', Math.max(3, r * .08)); circ(c, x, y, Math.max(4, r * .09), '#fff');
  circ(c, x + (r - 14) * Math.cos(h), y + (r - 14) * Math.sin(h), Math.max(7, r * .14), '#FFD60A');
}
/* 끌어서 돌리는 값 : 지난 각도와의 차이를 더해 0~max 를 넘지 않게 */
function turner(x, y, max, step) {
  var o = { v: 0, a: null, x: x, y: y, max: max, step: step, raw: 0 };
  o.start = function (px, py) { o.a = Math.atan2(py - o.y, px - o.x); o.raw = o.v; };
  o.move = function (px, py) { var a = Math.atan2(py - o.y, px - o.x), d = a - o.a; if (d > Math.PI) d -= 6.2832; if (d < -Math.PI) d += 6.2832; o.a = a; o.raw = cl(o.raw + d / 6.2832 * o.max, 0, o.max); o.v = Math.round(o.raw / o.step) * o.step; };
  return o;
}

function base(o) {
  var q = [], count = 0;
  o.W = W; o.H = H; o.t = 0;
  o.log = function (s) { q.push(s); count++; };
  o.take = function () { var a = q.slice(); q.length = 0; return a; };
  o.info = function () { return { n: count }; };
  o.resetLog = function () { q.length = 0; count = 0; };
  return o;
}

/* ============================================================
   1) 플러그 꽂기 : 전기 기구의 플러그를 끌어 콘센트에 꽂으면 에너지가 갈라져 나온다
   ============================================================ */
var DEV = [
  { id: 'fan', name: '선풍기', main: '운동 에너지', other: ['소리 에너지', '열에너지'] },
  { id: 'heater', name: '전기난로', main: '열에너지', other: ['빛에너지'] },
  { id: 'lamp', name: '전등', main: '빛에너지', other: ['열에너지'] },
  { id: 'speaker', name: '스피커', main: '소리 에너지', other: ['열에너지'] }
];
var ECOL = { '운동 에너지': '#64D2FF', '열에너지': '#FF8A4C', '빛에너지': '#FFE16B', '소리 에너지': '#C79BFF' };
function createPlug() {
  var o = base({}), on = -1, drag = false, seen = {}, OUT = { x: 150, y: 600 }, plug;
  function home() { return { x: 360, y: 640 }; }
  function sel(i) { cur = i; plug = home(); on = -1; }
  var cur = 0;
  o.reset = function () { seen = {}; o.resetLog(); sel(0); };
  o.down = function (x, y) {
    if (y < 150) { var i = Math.floor((x - 40) / 262); if (i >= 0 && i < 4) sel(i); return false; }
    if (Math.hypot(x - plug.x, y - plug.y) < 70) { drag = true; on = -1; return true; }
    return false;
  };
  o.move = function (x, y) { plug.x = cl(x, 40, W - 40); plug.y = cl(y, 180, H - 40); };
  o.up = function () {
    drag = false;
    if (Math.hypot(plug.x - OUT.x, plug.y - OUT.y) < 80) {
      plug.x = OUT.x - 10; plug.y = OUT.y; on = cur; var d = DEV[cur];
      if (!seen[d.id]) { seen[d.id] = 1; o.log('<b>' + d.name + '</b> · 전기 에너지 → <b style="color:' + ECOL[d.main] + '">' + d.main + '</b> (그 밖에 ' + d.other.join(', ') + ')'); }
    } else plug = home();
  };
  o.step = function (dt) { o.t += dt; };
  o.draw = function (c) {
    var t = o.t, d = DEV[cur], run = on === cur;
    bg(c);
    DEV.forEach(function (v, i) { var x = 40 + i * 262; box(c, x, 20, 248, 118, 18, i === cur ? '#203246' : '#121e2b', i === cur ? '#64D2FF' : 'rgba(255,255,255,.12)', 3); icon(c, v.id, x + 62, 80, 82, false, t); txt(c, v.name, x + 168, 88, '#E6EDF5', 28); });
    /* 콘센트 */
    box(c, OUT.x - 66, OUT.y - 70, 112, 140, 18, '#e9eef4', '#8fa3b8', 3); circ(c, OUT.x - 10, OUT.y, 42, '#cfd9e4', '#8fa3b8', 3); circ(c, OUT.x - 24, OUT.y, 8, '#17222f'); circ(c, OUT.x + 6, OUT.y, 8, '#17222f');
    txt(c, '콘센트', OUT.x - 10, OUT.y + 106, '#cfd8e2', 24);
    /* 전선 + 플러그 · 꽂으면 플러그 몸체가 콘센트의 오목한 곳에 쏙 들어가 구멍을 다 덮는다 */
    var ax = run ? plug.x + 18 : plug.x + 34, ay = run ? plug.y + 30 : plug.y, ax2 = run ? plug.x + 90 : plug.x + 150, ay2 = run ? plug.y + 120 : plug.y + 90;
    function cord() { c.beginPath(); c.moveTo(ax, ay); c.bezierCurveTo(ax2, ay2, 430, 560, 430, 440); c.strokeStyle = '#d7dee7'; c.lineWidth = 12; c.lineCap = 'round'; c.stroke(); }
    if (!run) { cord(); box(c, plug.x - 24, plug.y - 28, 60, 56, 14, '#47566a', '#dfe8f2', 3); line(c, [plug.x - 24, plug.y - 12, plug.x - 46, plug.y - 12], '#cfd9e4', 9); line(c, [plug.x - 24, plug.y + 12, plug.x - 46, plug.y + 12], '#cfd9e4', 9); }
    else {
      circ(c, plug.x, plug.y, 43, 'rgba(0,0,0,.38)');
      circ(c, plug.x, plug.y, 39, '#47566a', '#dfe8f2', 3);
      circ(c, plug.x, plug.y, 27, '#56677d', 'rgba(20,28,38,.55)', 3);
      line(c, [plug.x - 12, plug.y - 9, plug.x + 12, plug.y - 9], 'rgba(225,236,248,.55)', 5); line(c, [plug.x - 12, plug.y + 3, plug.x + 12, plug.y + 3], 'rgba(225,236,248,.55)', 5);
      cord(); box(c, plug.x + 6, plug.y + 18, 24, 26, 8, '#47566a', '#dfe8f2', 2);
    }
    if (!run && !drag) { c.globalAlpha = .5 + .5 * Math.sin(t * 4); circ(c, plug.x, plug.y, 52, null, '#FFD60A', 4); c.globalAlpha = 1; txt(c, '끌어서 꽂아요', plug.x + 20, plug.y + 84, '#FFD60A', 24); }
    /* 기구 */
    icon(c, d.id, 430, 330, 240, run, t); txt(c, d.name, 430, 190, '#E6EDF5', 28);
    if (!run) { txt(c, '?', 760, 360, 'rgba(220,232,245,.28)', 120); txt(c, '꽂으면 전기 에너지가 어떻게 될까?', 780, 440, '#9fb0c2', 25); return; }
    /* 들어가는 전기 에너지 */
    for (var k = 0; k < 7; k++) { var u = (t * .4 + k / 7) % 1, v = 1 - u, X = [ax, ax2, 430, 430], Y = [ay, ay2, 560, 440];
      circ(c, v * v * v * X[0] + 3 * v * v * u * X[1] + 3 * v * u * u * X[2] + u * u * u * X[3], v * v * v * Y[0] + 3 * v * v * u * Y[1] + 3 * v * u * u * Y[2] + u * u * u * Y[3], 8, '#FFD60A', '#fff3b0', 2); }
    txt(c, '전기 에너지', 340, 704, '#FFD60A', 27);
    /* 갈라져 나오는 에너지 (갈래의 굵기·알갱이 수는 비율이 아니에요) */
    var list = [d.main].concat(d.other), ys = list.length === 2 ? [270, 470] : [230, 380, 530];
    list.forEach(function (nm, i) {
      var col = ECOL[nm], y = ys[i];
      for (var k = 0; k < 6; k++) { var u = (t * .45 + k / 6) % 1, x = 560 + 200 * u, yy = 330 + (y - 330) * u * u * (3 - 2 * u) / 1; circ(c, x, yy, 8, col); }
      box(c, 772, y - 42, 316, 84, 18, '#121e2b', col, i === 0 ? 5 : 2);
      txt(c, nm, 930, y - 2, col, 31); txt(c, i === 0 ? '주로 쓰려는 에너지' : '함께 나오는 에너지', 930, y + 29, '#b8c6d5', 20, 'center', 600);
    });
    txt(c, '※ 알갱이는 에너지를 나타낸 모형이에요 (실제 알갱이나 비율이 아니에요)', W - 24, H - 16, 'rgba(220,228,238,.62)', 18, 'right', 600);
  };
  o.reset(); return o;
}

/* ============================================================
   2) 시계 돌리기 : 같은 밝기의 백열전구(60 W)와 LED등(10 W)이 쓰는 전기 에너지
      1 W = 1초에 1 J → 1시간에 1 Wh.  빛으로 나가는 양(3 W)은 같게 둔 예시값
   ============================================================ */
function createClock() {
  var o = base({}), kn = turner(190, 390, 10, .5), drag = false, last = 0;
  o.reset = function () { kn.v = 0; last = 0; o.resetLog(); };
  o.down = function (x, y) { if (Math.hypot(x - kn.x, y - kn.y) < 160) { kn.start(x, y); drag = true; return true; } return false; };
  o.move = function (x, y) { kn.move(x, y); };
  o.up = function () { drag = false; if (kn.v > 0 && kn.v !== last) { last = kn.v; o.log('<b>' + num(kn.v) + '시간</b> · 백열전구 <b style="color:#FF8A4C">' + num(60 * kn.v) + ' Wh</b> · LED등 <b style="color:#64D2FF">' + num(10 * kn.v) + ' Wh</b>'); } };
  o.step = function (dt) { o.t += dt; };
  o.draw = function (c) {
    var h = kn.v, t = o.t; bg(c);
    txt(c, '켜 둔 시간', 190, 190, '#E6EDF5', 30); dial(c, kn.x, kn.y, 140, h, 10, 'rgba(255,214,10,.28)', drag);
    txt(c, num(h) + '시간', 190, 600, '#FFD60A', 48);
    if (h === 0) { c.globalAlpha = .55 + .45 * Math.sin(t * 4); txt(c, '바늘을 끌어 돌려요 ↻', 190, 652, '#FFD60A', 25); c.globalAlpha = 1; }
    txt(c, '두 전등의 밝기는 같아요', 740, 54, '#cfd8e2', 28);
    [['bulb', '백열전구', 60, 560, '#FF8A4C'], ['lamp', 'LED등', 10, 900, '#64D2FF']].forEach(function (a) {
      var x = a[3], p = a[2];
      icon(c, a[0], x, 142, 120, h > 0, t); txt(c, a[1], x, 238, '#E6EDF5', 30); txt(c, '소비 전력 ' + p + ' W', x, 274, a[4], 26);
      /* 사용한 전기 에너지 막대 : 600 Wh = 360 px */
      var yb = 670, k = 320 / 600, tot = p * h * k, light = 3 * h * k;
      box(c, x - 70, yb - 320, 140, 320, 8, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.18)', 2);
      if (h > 0) {
        c.fillStyle = '#FFE16B'; c.fillRect(x - 70, yb - light, 140, light);
        c.fillStyle = '#E8622C'; c.fillRect(x - 70, yb - tot, 140, tot - light);
        txt(c, num(p * h) + ' Wh', x, Math.max(yb - tot - 14, 336), '#fff', 30);
        txt(c, '빛 ' + num(3 * h) + ' Wh', x + 82, yb - 6, '#FFE16B', 22, 'left');
        txt(c, '열 ' + num((p - 3) * h) + ' Wh', x + 82, yb - Math.max(36, tot / 2), '#FF9A6B', 22, 'left');
      }
      txt(c, '사용한 전기 에너지', x, 706, '#9fb0c2', 21, 'center', 600);
    });
    txt(c, '※ 빛·열의 양은 이해를 돕는 예시값이에요', W - 20, H - 14, 'rgba(220,228,238,.6)', 18, 'right', 600);
  };
  o.reset(); return o;
}

/* ============================================================
   3) 누진 요금 : 사용량 손잡이를 끌면 3칸 물탱크가 차고 고지서가 만들어진다
   ============================================================ */
function createBill() {
  var o = base({}), k = 0, summer = false, volt = 'low', drag = false, last = '', X0 = 60, X1 = 560, YS = 650, MAX = 600;
  var BT = [['summer', 0, 40, 20, 250, '봄·가을·겨울'], ['summer', 1, 300, 20, 170, '7·8월'], ['volt', 'low', 620, 20, 220, '주택(저압)'], ['volt', 'high', 850, 20, 230, '아파트(고압)']];
  o.reset = function () { k = 0; summer = false; volt = 'low'; last = ''; o.resetLog(); };
  function rec() { var key = k + '/' + summer + volt; if (k > 0 && key !== last) { last = key; var b = bill(k, { summer: summer, volt: volt }); o.log('<b>' + k + ' kWh</b> · ' + (summer ? '7·8월' : '다른 계절') + ' · ' + (volt === 'low' ? '저압' : '고압') + ' · ' + (b.tier + 1) + '단계 → <b style="color:#FFD60A">' + won(b.total) + '</b>'); } }
  o.down = function (x, y) {
    for (var i = 0; i < BT.length; i++) { var B = BT[i]; if (x >= B[2] && x <= B[2] + B[4] && y >= B[3] && y <= B[3] + 58) { if (B[0] === 'summer') summer = !!B[1]; else volt = B[1]; rec(); return false; } }
    if (y >= 690 && x >= 60 && x <= 560) { var d = x < 190 ? -10 : x < 310 ? -1 : x > 430 ? 10 : 1; k = cl(k + d, 0, MAX); rec(); return false; }
    if (x < 600 && y > 110) { drag = true; o.move(x, y); return true; }
    return false;
  };
  o.move = function (x, y) { k = Math.round(cl((YS - y) / 500, 0, 1) * MAX / 10) * 10; };
  o.up = function () { drag = false; rec(); };
  o.step = function (dt) { o.t += dt; };
  o.draw = function (c) {
    var b = bill(k, { summer: summer, volt: volt }), R = RATE[volt], th = b.th; bg(c);
    BT.forEach(function (B) { var on = B[0] === 'summer' ? summer === !!B[1] : volt === B[1]; box(c, B[2], B[3], B[4], 58, 29, on ? '#0A84FF' : '#162433', on ? null : 'rgba(255,255,255,.2)'); txt(c, B[5], B[2] + B[4] / 2, B[3] + 38, '#fff', 26); });
    var yy = function (v) { return YS - v / MAX * 500; };
    var cols = ['rgba(48,209,88,', 'rgba(255,214,10,', 'rgba(255,106,61,'], lim = [0, th[0], th[1], MAX];
    for (var i = 0; i < 3; i++) {
      var top = yy(lim[i + 1]), bot = yy(lim[i]);
      c.fillStyle = cols[i] + '.12)'; c.fillRect(170, top, 200, bot - top);
      var fill = cl(k, lim[i], lim[i + 1]); if (k > lim[i]) { c.fillStyle = cols[i] + '.9)'; c.fillRect(170, yy(fill), 200, bot - yy(fill)); }
      line(c, [170, top, 370, top], 'rgba(255,255,255,.45)', 2);
      txt(c, (i + 1) + '단계', 396, (top + bot) / 2 - 6, cols[i] + '1)', 26, 'left');
      txt(c, '1 kWh에 ' + R.unit[i] + '원', 396, (top + bot) / 2 + 26, '#cfd8e2', 22, 'left', 600);
    }
    box(c, 170, yy(MAX), 200, 500, 6, null, '#dfe8f2', 3);
    var hy = yy(k); line(c, [70, hy, 170, hy], '#fff', 4);
    [0, th[0], th[1], 600].forEach(function (v) { box(c, 110, yy(v) - 14, 50, 28, 8, '#0b141f'); txt(c, v + '', 156, yy(v) + 8, '#9fb0c2', 22, 'right', 600); });
    circ(c, 70, hy, drag ? 30 : 26, '#FFD60A', '#fff', 4); txt(c, '↕', 70, hy + 10, '#000', 30);
    txt(c, '한 달 사용량  ' + k + ' kWh', 290, 122, '#fff', 32);
    [['−10', 60], ['−1', 190], ['+1', 310], ['+10', 440]].forEach(function (a) { box(c, a[1], 692, 116, 54, 16, '#162433', 'rgba(255,255,255,.25)'); txt(c, a[0], a[1] + 58, 728, '#fff', 28); });
    /* 고지서 */
    box(c, 640, 100, 440, 646, 20, '#f6f3ea'); txt(c, '전기요금 고지서', 860, 152, '#1c2430', 34);
    if (!k) { txt(c, '왼쪽 손잡이를', 860, 380, '#6d7480', 28); txt(c, '위로 끌어 보세요', 860, 420, '#6d7480', 28); return; }
    var rows = [['기본요금 (' + (b.tier + 1) + '단계)', b.base], ['전력량요금', b.energy], ['기후환경요금', b.climate], ['연료비조정요금', b.fuel], ['부가가치세 10%', b.vat], ['전력산업기반기금', b.fund]];
    var y = 208;
    rows.forEach(function (r, i) {
      txt(c, r[0], 670, y, '#2b3442', 25, 'left', 600); txt(c, won(r[1]), 1050, y, '#111', 27, 'right'); y += 44;
      if (i === 1) for (var j = 0; j <= b.tier; j++) { txt(c, b.parts[j] + ' kWh × ' + R.unit[j] + '원', 690, y - 8, '#6d7480', 21, 'left', 600); y += 32; }
    });
    line(c, [666, 600, 1054, 600], '#1c2430', 3); txt(c, '청구 금액', 670, 662, '#1c2430', 30, 'left'); txt(c, won(b.total), 1050, 664, '#C0261C', 46, 'right');
    txt(c, '2026년 12월 단가 · 할인·TV 수신료 제외', 860, 722, '#6d7480', 19, 'center', 600);
  };
  o.reset(); return o;
}

g.EEBill7 = { W: W, H: H, bill: bill, RATE: RATE, won: won, num: num, icon: icon, dial: dial, turner: turner, createPlug: createPlug, createClock: createClock, createBill: createBill };
})(typeof window !== 'undefined' ? window : globalThis);
