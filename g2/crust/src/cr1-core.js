/* 지권의 변화 1차시 「지구계와 지권의 층상 구조」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   CR1.createSort : 지구계 나누기 — 여행지(산·바다) 풍경 속 카드 10장을 지권·수권·기권·생물권·외권 상자로 끌어 놓음. 틀리면 힌트와 함께 제자리로.
   CR1.createLink : 서로 영향을 주고받아요 — 현상 카드를 다섯 요소 사이의 선에 끌어 놓음(현상 중심, 물질 순환·에너지 이동은 다루지 않음).
   CR1.createDive : 지구 속으로 — 탐사 장치를 끌어 지표에서 지구 중심까지 내려감. 실제 비율 단면 + 0~60 km 확대 기둥.
                    지나간 깊이까지만 층이 드러나고, 깊이·층·상태·알아낸 방법(시추 / 지진파로 추정)이 바뀜. 대륙·바다 출발점 고르기.
   과학 약속
   - 지구 반지름 약 6400 km. 지각: 대륙 평균 약 35 km · 해양 평균 약 5 km, 고체(여러 가지 암석). 맨틀: ~약 2900 km, 고체, 지구 부피의 약 80 %.
     외핵: 약 2900~5100 km, 액체로 추정. 내핵: 약 5100 km~중심, 고체로 추정. 핵은 철·니켈 같은 금속 성분으로 추정. (교과서 대략값)
   - 가장 깊은 시추공 약 12 km(지각의 일부). 그보다 깊은 곳은 지진파로 간접 추정. 지진파의 특성은 다루지 않음.
   - 맨틀은 고체로 그림(녹은 마그마 바다처럼 그리지 않음). 외핵만 흐르는 무늬. 색만으로 구분하지 않고 무늬·이름을 함께 씀.
   - 빙하·지하수는 수권, 사람은 생물권. 생물권은 지권·수권·기권에 걸쳐 있음. 외권은 기권 바깥의 우주 공간.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2, F = 'px Pretendard Variable, Pretendard, system-ui';
  function rr(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + F; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function fit(c, s, x, y, mw, col, px, al, wt) { var p = px || 20; c.font = (wt || 700) + ' ' + p + F; while (p > 11 && c.measureText(s).width > mw) { p--; c.font = (wt || 700) + ' ' + p + F; } txt(c, s, x, y, col, p, al, wt); }
  function pill(c, s, x, y, col, px, bg) { px = px || 19; c.font = '800 ' + px + F; var w = c.measureText(s).width + 30; c.fillStyle = bg || 'rgba(10,14,22,.9)'; rr(c, x - w / 2, y - px * 1.25, w, px * 1.9, 12); c.fill(); txt(c, s, x, y, col, px, 'center', 800); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function hs(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function wrap(c, s, x, y, mw, lh, col, px, wt) { c.font = (wt || 700) + ' ' + px + F; var ws = s.split(' '), line = '', n = 0; ws.forEach(function (w) { var t = line ? line + ' ' + w : w; if (c.measureText(t).width > mw && line) { txt(c, line, x, y + n * lh, col, px, 'left', wt); n++; line = w; } else line = t; }); if (line) { txt(c, line, x, y + n * lh, col, px, 'left', wt); n++; } return n; }
  function fmt(n) { return Math.round(n).toLocaleString('ko-KR'); }

  /* ================= 그림 도구 ================= */
  /* 바위 봉우리가 많은 산(화강암 바위산 느낌) · 바다 · 하늘 · 우주 */
  function sky(c, x, y, w, h, t, space) {
    var g = c.createLinearGradient(0, y, 0, y + h); if (space) { g.addColorStop(0, '#060a1a'); g.addColorStop(.22, '#16264a'); g.addColorStop(.5, '#4f86c0'); g.addColorStop(1, '#bcdcf0'); } else { g.addColorStop(0, '#5d9ad0'); g.addColorStop(1, '#cfe6f4'); }
    c.fillStyle = g; c.fillRect(x, y, w, h);
    if (space) for (var i = 0; i < 46; i++) { var a = .25 + .6 * Math.abs(Math.sin(t * .8 + i * 1.7)); c.globalAlpha = a * cl(1 - (hs(i + 9) * h * .3) / (h * .3), .2, 1); dot(c, x + hs(i) * w, y + hs(i * 3.1) * h * .26, .8 + 1.6 * hs(i * 7), '#fff'); }
    c.globalAlpha = 1;
  }
  function cloud(c, x, y, s, a) { c.globalAlpha = a == null ? .92 : a; c.fillStyle = '#fbfdff'; [[0, 0, 34], [30, -14, 30], [62, 0, 32], [28, 10, 30], [-26, 8, 24], [88, 10, 22]].forEach(function (p) { c.beginPath(); c.arc(x + p[0] * s, y + p[1] * s, p[2] * s, 0, TAU); c.fill(); }); c.fillStyle = 'rgba(160,185,210,.35)'; c.beginPath(); c.ellipse(x + 30 * s, y + 22 * s, 70 * s, 12 * s, 0, 0, TAU); c.fill(); c.globalAlpha = 1; }
  function mountain(c, x, y, w, h) {
    /* 뒤 능선 */
    c.fillStyle = '#7f95a8'; c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + h * .55); for (var i = 0; i <= 20; i++) { var px = x + w * i / 20, e = Math.max(0, (i - 13) / 7); c.lineTo(px, y + h * ((.42 + .16 * Math.sin(i * 1.3) + .08 * hs(i)) * (1 - e) + .98 * e)); } c.lineTo(x + w, y + h); c.closePath(); c.fill();
    /* 앞 바위 봉우리 */
    var P = [[0, 1], [.06, .62], [.12, .5], [.17, .3], [.21, .16], [.24, .05], [.27, .12], [.3, .02], [.33, .14], [.37, .1], [.41, .24], [.46, .2], [.5, .36], [.56, .3], [.62, .46], [.7, .52], [.8, .66], [.9, .74], [1, .8], [1, 1]];
    var g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#c9c2b8'); g.addColorStop(.45, '#9d968e'); g.addColorStop(1, '#5d6b52');
    c.fillStyle = g; c.beginPath(); P.forEach(function (p, i) { var px = x + p[0] * w, py = y + p[1] * h; i ? c.lineTo(px, py) : c.moveTo(px, py); }); c.closePath(); c.fill();
    /* 바위 틈(결) */
    c.strokeStyle = 'rgba(70,62,56,.55)'; c.lineWidth = 2; for (var k = 0; k < 16; k++) { var bx = x + w * (.14 + .34 * hs(k * 4.1)), by = y + h * (.1 + .32 * hs(k * 2.3)); c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + (hs(k) - .5) * 14, by + 26 + 20 * hs(k * 5)); c.stroke(); }
    /* 숲 (아래쪽) */
    for (var j = 0; j < 46; j++) { var fx = x + w * hs(j * 1.9), fy = y + h * (.62 + .36 * hs(j * 2.7)); if (fy < y + h * (.5 + .55 * Math.abs(fx - x - w * .3) / w)) continue; c.fillStyle = ['#3f6b3a', '#4d7d42', '#335a30', '#5a8a46'][j % 4]; c.beginPath(); c.moveTo(fx, fy - 22); c.lineTo(fx - 11, fy + 4); c.lineTo(fx + 11, fy + 4); c.closePath(); c.fill(); }
  }
  function sea(c, x, y, w, h, t) {
    var g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#2b6fa6'); g.addColorStop(1, '#174a78'); c.fillStyle = g; c.fillRect(x, y, w, h);
    c.strokeStyle = 'rgba(220,240,255,.55)'; c.lineWidth = 2.4; for (var r = 0; r < 6; r++) { var yy = y + 10 + r * h / 6; c.beginPath(); for (var k = 0; k <= 24; k++) { var px = x + w * k / 24, py = yy + 3 * Math.sin(k * 1.1 + t * 1.6 + r); k ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); }
  }
  function flower(c, x, y, s, t, col, i) {
    var sw = Math.sin(t * 1.4 + i) * 4 * s; c.strokeStyle = '#3d7a34'; c.lineWidth = 3 * s; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + sw * .3, y - 20 * s, x + sw, y - 40 * s); c.stroke();
    c.fillStyle = '#4f8f3c'; c.beginPath(); c.ellipse(x - 7 * s, y - 14 * s, 8 * s, 3.4 * s, -.6, 0, TAU); c.fill();
    var fx = x + sw, fy = y - 42 * s; for (var p = 0; p < 6; p++) { var a = p * TAU / 6 + i; c.fillStyle = col; c.beginPath(); c.ellipse(fx + Math.cos(a) * 7 * s, fy + Math.sin(a) * 7 * s, 6.5 * s, 3.6 * s, a, 0, TAU); c.fill(); }
    dot(c, fx, fy, 3.6 * s, '#ffd34d');
  }
  function gull(c, x, y, s, t) { var f = Math.sin(t * 6) * 5 * s; c.strokeStyle = '#f4f6f8'; c.lineWidth = 3 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 18 * s, y - 2 * s + f); c.quadraticCurveTo(x - 8 * s, y - 10 * s, x, y); c.quadraticCurveTo(x + 8 * s, y - 10 * s, x + 18 * s, y - 2 * s + f); c.stroke(); dot(c, x, y + 1, 2.6 * s, '#f4f6f8'); }
  function moon(c, x, y, r) { var g = c.createRadialGradient(x - r * .3, y - r * .3, r * .2, x, y, r); g.addColorStop(0, '#fbfbf2'); g.addColorStop(1, '#bdbcae'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.fillStyle = 'rgba(120,120,110,.35)'; [[-.3, -.1, .22], [.25, .2, .16], [.05, -.42, .12]].forEach(function (k) { c.beginPath(); c.arc(x + k[0] * r, y + k[1] * r, k[2] * r, 0, TAU); c.fill(); }); }
  function wind(c, x, y, s, t) { c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3 * s; c.lineCap = 'round'; for (var k = 0; k < 3; k++) { var o = ((t * 60 + k * 40) % 120) * s; c.globalAlpha = .9 - o / (130 * s); c.beginPath(); c.moveTo(x + o - 40 * s, y + k * 16 * s); c.bezierCurveTo(x + o, y + k * 16 * s - 10 * s, x + o + 30 * s, y + k * 16 * s + 8 * s, x + o + 44 * s, y + k * 16 * s - 6 * s); c.stroke(); } c.globalAlpha = 1; }
  function glacier(c, x, y, w, h) { c.fillStyle = '#9cc8e4'; c.fillRect(x, y, w, h); c.fillStyle = '#eef7fc'; c.beginPath(); c.moveTo(x, y + h * .52); c.lineTo(x + w * .2, y + h * .2); c.lineTo(x + w * .38, y + h * .34); c.lineTo(x + w * .6, y + h * .08); c.lineTo(x + w * .82, y + h * .3); c.lineTo(x + w, y + h * .24); c.lineTo(x + w, y + h * .7); c.lineTo(x, y + h * .74); c.closePath(); c.fill(); c.fillStyle = '#bfe0f2'; c.fillRect(x, y + h * .7, w, h * .08); c.fillStyle = '#2d6a96'; c.fillRect(x, y + h * .78, w, h * .22); c.strokeStyle = 'rgba(110,160,195,.7)'; c.lineWidth = 2; for (var k = 1; k < 6; k++) { c.beginPath(); c.moveTo(x + w * k / 6, y + h * .4); c.lineTo(x + w * k / 6 + 6, y + h * .72); c.stroke(); } }
  function backpack(c, x, y, s) { c.fillStyle = '#d2513e'; rr(c, x - 16 * s, y - 22 * s, 32 * s, 42 * s, 9 * s); c.fill(); c.fillStyle = '#a83c2d'; rr(c, x - 12 * s, y - 2 * s, 24 * s, 16 * s, 5 * s); c.fill(); c.strokeStyle = '#5b2a20'; c.lineWidth = 3 * s; c.beginPath(); c.arc(x, y - 22 * s, 8 * s, Math.PI, 0); c.stroke(); }
  /* 지구계 다섯 요소 기호 (색과 모양을 함께) */
  var SPH = [
    { k: 'geo', n: '지권', s: '땅', col: '#c98a4b', bg: '#4a3220' },
    { k: 'hyd', n: '수권', s: '물', col: '#5fb4ff', bg: '#163b5e' },
    { k: 'atm', n: '기권', s: '공기', col: '#cfe7ff', bg: '#2c4056' },
    { k: 'bio', n: '생물권', s: '생물', col: '#7ee07a', bg: '#1f4a24' },
    { k: 'ext', n: '외권', s: '우주', col: '#c9a7ff', bg: '#2a2050' }];
  function icon(c, k, x, y, r, t) {
    t = t || 0; c.save(); c.translate(x, y);
    if (k === 'geo') { c.fillStyle = '#8a5a34'; c.beginPath(); c.moveTo(-r, r * .55); c.lineTo(-r * .35, -r * .55); c.lineTo(0, -r * .15); c.lineTo(r * .4, -r * .7); c.lineTo(r, r * .55); c.closePath(); c.fill(); c.strokeStyle = '#d8a874'; c.lineWidth = r * .1; c.beginPath(); c.moveTo(-r * .7, r * .2); c.lineTo(r * .75, r * .2); c.moveTo(-r * .5, r * .42); c.lineTo(r * .85, r * .42); c.stroke(); }
    else if (k === 'hyd') { c.fillStyle = '#5fb4ff'; c.beginPath(); c.moveTo(0, -r * .85); c.bezierCurveTo(r * .65, -r * .05, r * .6, r * .7, 0, r * .72); c.bezierCurveTo(-r * .6, r * .7, -r * .65, -r * .05, 0, -r * .85); c.fill(); c.strokeStyle = '#e6f4ff'; c.lineWidth = r * .1; c.beginPath(); c.arc(-r * .18, r * .2, r * .3, 2.4, 3.6); c.stroke(); }
    else if (k === 'atm') { c.strokeStyle = '#e8f4ff'; c.lineWidth = r * .13; c.lineCap = 'round'; for (var i = 0; i < 3; i++) { var yy = -r * .45 + i * r * .42, o = Math.sin(t * 2 + i) * r * .08; c.beginPath(); c.moveTo(-r * .8 + o, yy); c.lineTo(r * .35 + o, yy); c.arc(r * .35 + o, yy - r * .18, r * .18, Math.PI / 2, -Math.PI * .9, true); c.stroke(); } }
    else if (k === 'bio') { c.fillStyle = '#6ad36a'; c.beginPath(); c.moveTo(-r * .7, r * .6); c.bezierCurveTo(-r * .8, -r * .4, r * .2, -r * .9, r * .78, -r * .72); c.bezierCurveTo(r * .7, r * .1, -r * .1, r * .7, -r * .7, r * .6); c.fill(); c.strokeStyle = '#1f5a22'; c.lineWidth = r * .09; c.beginPath(); c.moveTo(-r * .7, r * .6); c.quadraticCurveTo(0, 0, r * .6, -r * .56); c.stroke(); }
    else { c.fillStyle = '#ffd66b'; c.beginPath(); for (var p = 0; p < 10; p++) { var a = -Math.PI / 2 + p * TAU / 10, rd = p % 2 ? r * .3 : r * .72; c.lineTo(Math.cos(a) * rd - r * .2, Math.sin(a) * rd - r * .15); } c.closePath(); c.fill(); dot(c, r * .5, r * .45, r * .26, '#c9a7ff'); c.strokeStyle = '#efe2ff'; c.lineWidth = r * .06; c.beginPath(); c.ellipse(r * .5, r * .45, r * .44, r * .12, -.4, 0, TAU); c.stroke(); }
    c.restore();
  }

  /* ---- 지구 단면 · 층 ---- */
  var RE = 6400, OUT = 2900, INN = 5100;
  var LAY = [
    { k: 'crust', n: '지각', st: '고체', mat: '여러 가지 암석', col: '#a06a3c', col2: '#6e4422' },
    { k: 'mantle', n: '맨틀', st: '고체', mat: '지각보다 밀도가 큰 암석', col: '#8a4a2e', col2: '#5a2c1a' },
    { k: 'outer', n: '외핵', st: '액체로 추정', mat: '철·니켈 같은 금속으로 추정', col: '#e0953a', col2: '#b8661c' },
    { k: 'inner', n: '내핵', st: '고체로 추정', mat: '철·니켈 같은 금속으로 추정', col: '#f2d68a', col2: '#c9a74a' }];
  function layerAt(d, cb) { return d < cb ? 0 : d < OUT ? 1 : d < INN ? 2 : 3; }
  /* 층 무늬: 맨틀 = 암석 알갱이(고체, 녹은 것처럼 그리지 않음), 외핵 = 흐르는 줄, 내핵 = 격자 */
  function shell(c, cx, cy, r0, r1, L, t, clipX) {
    c.save(); c.beginPath(); c.arc(cx, cy, r1, 0, TAU); if (r0 > 0) c.arc(cx, cy, r0, 0, TAU, true); c.clip('evenodd');
    var g = c.createRadialGradient(cx, cy, r0, cx, cy, r1); g.addColorStop(0, L.col2); g.addColorStop(1, L.col); c.fillStyle = g; c.fillRect(cx - r1, cy - r1, r1 * 2, r1 * 2);
    if (L.k === 'mantle') { for (var i = 0; i < 260; i++) { var a = hs(i) * TAU, d = r0 + (r1 - r0) * hs(i * 3.3); c.fillStyle = i % 3 ? 'rgba(40,20,10,.35)' : 'rgba(200,140,100,.28)'; c.beginPath(); c.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 2 + 3 * hs(i * 7), 0, TAU); c.fill(); } }
    else if (L.k === 'outer') { c.strokeStyle = 'rgba(255,240,200,.45)'; c.lineWidth = 3; for (var j = 0; j < 7; j++) { var rr2 = r0 + (r1 - r0) * (j + .5) / 7; c.beginPath(); for (var q = 0; q <= 90; q++) { var aa = q / 90 * TAU, w2 = rr2 + 4 * Math.sin(aa * 9 + t * 1.2 + j * 2); q ? c.lineTo(cx + Math.cos(aa) * w2, cy + Math.sin(aa) * w2) : c.moveTo(cx + Math.cos(aa) * w2, cy + Math.sin(aa) * w2); } c.stroke(); } }
    else if (L.k === 'inner') { c.strokeStyle = 'rgba(120,90,30,.45)'; c.lineWidth = 2; for (var u = -r1; u <= r1; u += 16) { c.beginPath(); c.moveTo(cx + u, cy - r1); c.lineTo(cx + u, cy + r1); c.moveTo(cx - r1, cy + u); c.lineTo(cx + r1, cy + u); c.stroke(); } }
    c.restore();
  }
  /* 상태 작은 그림: 고체(제자리 떨림) / 액체(자리를 바꾸며 움직임) */
  function stateBox(c, x, y, w, h, li, t) {
    var L = LAY[li]; rr(c, x, y, w, h, 12); c.fillStyle = 'rgba(0,0,0,.35)'; c.fill(); c.save(); rr(c, x, y, w, h, 12); c.clip();
    var liq = li === 2, n = 0, col = li >= 2 ? '#d9c38a' : (li === 0 ? '#c79a6e' : '#a8735a');
    for (var r = 0; r < 4; r++) for (var k = 0; k < 6; k++) { n++; var bx = x + 20 + k * (w - 40) / 5, by = y + 18 + r * (h - 36) / 3, ox, oy;
      if (liq) { ox = Math.sin(t * .9 + n * 1.7) * 16 + Math.sin(t * .37 + n) * 10; oy = Math.cos(t * .8 + n * 2.3) * 9; } else { ox = Math.sin(t * 9 + n * 2.1) * 1.6; oy = Math.cos(t * 8 + n * 1.3) * 1.6; }
      dot(c, bx + ox, by + oy, 8.5, col); c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 1.5; c.stroke(); }
    c.restore();
  }

  /* ================= 1. 지구계 나누기 ================= */
  function createSort() {
    var W = 1120, H = 760, TOP = 460;
    var BOX = SPH.map(function (s, i) { return { x: 12 + i * 221, y: 520, w: 210, h: 228, s: s, i: i, got: [] }; });
    var IT = [
      { n: '바위 봉우리', a: 0, x: 310, y: 120, h: '바위는 땅을 이루는 단단한 물질이에요' },
      { n: '모래사장의 모래', a: 0, x: 900, y: 420, h: '모래는 바위가 잘게 부서진 알갱이예요' },
      { n: '동해 바닷물', a: 1, x: 900, y: 330, h: '지구에 있는 물이에요' },
      { n: '계곡물', a: 1, x: 420, y: 372, h: '지구에 있는 물이에요' },
      { n: '남극의 빙하', a: 1, x: 120, y: 172, h: '빙하는 무엇이 얼어서 생겼을까요?' },
      { n: '땅속 지하수', a: 1, x: 220, y: 430, h: '땅속에 있어도 무엇인지 생각해 봐요' },
      { n: '시원한 바람', a: 2, x: 560, y: 136, h: '바람은 무엇이 움직이는 것일까요?' },
      { n: '산의 야생화', a: 3, x: 590, y: 420, h: '살아 있는 것이에요' },
      { n: '갈매기', a: 3, x: 880, y: 200, h: '살아 있는 것이에요' },
      { n: '등산하는 나', a: 3, x: 420, y: 230, h: '사람도 살아 있는 생물이에요' },
      { n: '달이 있는 우주 공간', a: 4, x: 960, y: 58, h: '공기가 있는 곳(대기)의 바깥은 어디일까요?' }];
    var S, logs = [], g = null, clock = 0;
    function reset() { S = { it: IT.map(function (o, i) { return { o: o, i: i, x: o.x, y: o.y, box: -1, back: 0, miss: 0 }; }), msg: '카드를 끌어 알맞은 상자에 넣어요', mt: 4, ok: 0, shake: -1, st: 0 }; BOX.forEach(function (b) { b.got = []; }); g = null; }
    reset();
    function say(m, d) { S.msg = m; S.mt = d || 3.4; }
    function cw(c, s) { c.font = '800 19' + F; return Math.max(110, c.measureText(s).width + 30); }
    var MC = document.createElement('canvas').getContext('2d');
    function hit(x, y) { for (var i = S.it.length - 1; i >= 0; i--) { var q = S.it[i]; if (q.box >= 0) continue; var w = cw(MC, q.o.n); if (x > q.x - w / 2 - 8 && x < q.x + w / 2 + 8 && y > q.y - 28 && y < q.y + 22) return q; } return null; }
    function down(x, y) { var q = hit(x, y); if (!q) return false; g = { q: q, dx: q.x - x, dy: q.y - y }; S.it.splice(S.it.indexOf(q), 1); S.it.push(q); return true; }
    function move(x, y) { if (!g) return; g.q.x = cl(x + g.dx, 60, W - 60); g.q.y = cl(y + g.dy, 30, H - 20); }
    function up() {
      if (!g) return; var q = g.q; g = null;
      var b = BOX.filter(function (b) { return q.x > b.x && q.x < b.x + b.w && q.y > b.y - 20 && q.y < b.y + b.h; })[0];
      if (!b) { if (q.y > TOP) { q.back = 1; } return; }
      if (b.i === q.o.a) { q.box = b.i; b.got.push(q); S.ok++; logs.push('<b>' + q.o.n + '</b> → ' + SPH[b.i].n + (q.miss ? ' (다시 해서 맞힘)' : '')); say(S.ok === IT.length ? '모두 나눴어요! 상자마다 무엇이 모였는지 비교해 봐요' : SPH[b.i].n + '에 넣었어요', 3); }
      else { q.miss++; q.back = 1; S.shake = b.i; S.st = .5; say('힌트 · ' + q.o.h, 4.5); logs.push('<span style="color:#ffb4a8">' + q.o.n + ' → ' + SPH[b.i].n + '? 다시 생각해 봐요</span>'); }
    }
    function step(dt) { clock += dt; if (S.mt > 0) S.mt -= dt; if (S.st > 0) S.st -= dt; S.it.forEach(function (q) { if (q.back) { q.x += (q.o.x - q.x) * Math.min(1, dt * 9); q.y += (q.o.y - q.y) * Math.min(1, dt * 9); if (Math.hypot(q.o.x - q.x, q.o.y - q.y) < 1) { q.x = q.o.x; q.y = q.o.y; q.back = 0; } } }); }
    function land(c, t) {
      c.save(); rr(c, 8, 8, W - 16, TOP - 8, 18); c.clip();
      sky(c, 0, 0, W, 300, t, true); moon(c, 1040, 54, 22);
      cloud(c, 140 + (t * 6) % 900, 190, .8); cloud(c, 640 + (t * 4) % 500, 236, .6, .8);
      sea(c, 700, 300, W - 700, 120, t);
      mountain(c, 0, 70, 760, 300);
      /* 해변 */
      c.fillStyle = '#e6d3a2'; c.beginPath(); c.moveTo(700, 420); c.quadraticCurveTo(820, 396, W, 404); c.lineTo(W, TOP); c.lineTo(640, TOP); c.closePath(); c.fill();
      for (var s = 0; s < 60; s++) dot(c, 700 + hs(s) * 420, 418 + hs(s * 2) * 40, 1.4, 'rgba(150,120,70,.6)');
      /* 계곡 */
      c.strokeStyle = '#6fb6e8'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(330, 230); c.bezierCurveTo(380, 290, 360, 330, 440, 370); c.quadraticCurveTo(520, 400, 640, 410); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.setLineDash([10, 14]); c.lineDashOffset = -t * 30; c.stroke(); c.setLineDash([]);
      /* 땅 단면(지하수) */
      c.fillStyle = '#6e5233'; c.fillRect(0, 370, 640, 90); c.fillStyle = '#5a7f3e'; c.fillRect(0, 366, 640, 8);
      for (var k = 0; k < 130; k++) { var gx = 6 + hs(k * 1.3) * 628, gy = 380 + hs(k * 2.9) * 74; dot(c, gx, gy, 3 + 3 * hs(k), gy > 418 ? '#4f8fc0' : '#8a6a45'); }
      c.fillStyle = 'rgba(80,150,210,.35)'; c.fillRect(0, 416, 640, 44);
      /* 꽃 · 갈매기 · 바람 · 빙하 사진 · 배낭 */
      [[540, 450, '#f06292'], [570, 456, '#ffd54f'], [610, 448, '#ba68c8'], [640, 455, '#f06292'], [672, 450, '#fff']].forEach(function (f, i) { flower(c, f[0], f[1], 1.05, t, f[2], i); });
      gull(c, 820 + Math.sin(t * .5) * 30, 228, 1.2, t); gull(c, 950 + Math.sin(t * .4 + 1) * 24, 256, .9, t + 1);
      wind(c, 520, 160, 1, t);
      c.save(); c.translate(40, 22); c.rotate(-.04); c.fillStyle = '#f4f4f0'; c.fillRect(0, 0, 150, 116); glacier(c, 8, 8, 134, 84); txt(c, '다음 여행지', 75, 110, '#333', 15, 'center', 800); c.restore();
      backpack(c, 382, 254, .9);
      c.restore();
    }
    function draw(c) {
      var t = clock; c.clearRect(0, 0, W, H); c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H); land(c, t);
      BOX.forEach(function (b) {
        var sx = S.shake === b.i && S.st > 0 ? Math.sin(S.st * 60) * 6 : 0;
        c.save(); c.translate(sx, 0); rr(c, b.x, b.y, b.w, b.h, 16); c.fillStyle = b.s.bg; c.fill(); c.strokeStyle = b.s.col; c.lineWidth = 3; c.stroke();
        icon(c, b.s.k, b.x + 34, b.y + 32, 22, t); txt(c, b.s.n, b.x + 62, b.y + 32, '#fff', 25, 'left', 900); txt(c, b.s.s, b.x + 64, b.y + 56, b.s.col, 17, 'left', 700);
        b.got.forEach(function (q, j) { var yy = b.y + 88 + j * 34; c.fillStyle = 'rgba(255,255,255,.12)'; rr(c, b.x + 8, yy - 22, b.w - 16, 30, 9); c.fill(); fit(c, q.o.n, b.x + b.w / 2, yy, b.w - 26, '#fff', 17, 'center', 700); });
        c.restore();
      });
      S.it.forEach(function (q) { if (q.box >= 0) return; var w = cw(c, q.o.n), on = g && g.q === q; c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = on ? 18 : 8; rr(c, q.x - w / 2, q.y - 24, w, 38, 12); c.fillStyle = on ? '#ffe27a' : 'rgba(255,255,255,.95)'; c.fill(); c.restore(); c.strokeStyle = '#ffd60a'; c.lineWidth = 2.5; rr(c, q.x - w / 2, q.y - 24, w, 38, 12); c.stroke(); txt(c, q.o.n, q.x, q.y + 2, '#1b2430', 19, 'center', 800); });
      if (S.mt > 0) pill(c, S.msg, W / 2, 500, '#ffe27a', 19);
      txt(c, S.ok + ' / ' + IT.length, W - 22, 498, '#a1a1a8', 18, 'right', 700);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: S.ok }; }, _: function () { return S; } };
  }

  /* ================= 2. 서로 영향을 주고받아요 ================= */
  var LINKS = [
    { t: '강물이 흐르며 강가의 땅을 깎아요', a: [1, 0] },
    { t: '화산재가 햇빛을 가려 기온이 낮아져요', a: [0, 2] },
    { t: '나무가 공기를 깨끗하게 해요', a: [3, 2] },
    { t: '바람이 불어 바다에 파도가 일어요', a: [2, 1] },
    { t: '비가 오지 않으면 강물이 줄어 식물이 말라요', a: [1, 3] },
    { t: '우주에서 운석이 떨어져 땅에 큰 구덩이가 생겨요', a: [4, 0] }];
  function createLink() {
    var W = 1120, H = 760, CX = 330, CY = 390, RN = 250, NR = 62;
    var ND = SPH.map(function (s, i) { var a = -Math.PI / 2 + i * TAU / 5; return { x: CX + Math.cos(a) * RN, y: CY + Math.sin(a) * RN, s: s, i: i }; });
    var ED = []; for (var i = 0; i < 5; i++) for (var j = i + 1; j < 5; j++) ED.push({ a: i, b: j, on: [] });
    var CARD = LINKS.map(function (o, k) { return { o: o, k: k, x0: 908, y0: 72 + k * 106 }; });
    var S, logs = [], g = null, clock = 0;
    function reset() { S = { c: CARD.map(function (q) { return { q: q, x: q.x0, y: q.y0, done: false, back: 0, miss: 0 }; }), hov: null, msg: '현상 카드를 끌어, 서로 영향을 주고받는 두 요소 사이의 선에 놓아요', mt: 5, ok: 0, pulse: null, pt: 0 }; ED.forEach(function (e) { e.on = []; }); g = null; }
    reset();
    function say(m, d) { S.msg = m; S.mt = d || 3.6; }
    function segD(px, py, e) { var A = ND[e.a], B = ND[e.b], vx = B.x - A.x, vy = B.y - A.y, u = cl(((px - A.x) * vx + (py - A.y) * vy) / (vx * vx + vy * vy), .15, .85); return Math.hypot(A.x + vx * u - px, A.y + vy * u - py); }
    function near(x, y) { var best = null, bd = 56; ED.forEach(function (e) { var d = segD(x, y, e); if (d < bd) { bd = d; best = e; } }); return best; }
    function down(x, y) { for (var k = S.c.length - 1; k >= 0; k--) { var q = S.c[k]; if (q.done) continue; if (Math.abs(x - q.x) < 196 && Math.abs(y - q.y) < 46) { g = { q: q, dx: q.x - x, dy: q.y - y }; return true; } } return false; }
    function move(x, y) { if (!g) return; g.q.x = cl(x + g.dx, 120, W - 60); g.q.y = cl(y + g.dy, 40, H - 40); S.hov = near(g.q.x - 150, g.q.y); }
    function up() {
      if (!g) return; var q = g.q, e = S.hov; g = null; S.hov = null;
      if (!e) { q.back = 1; return; }
      var A = q.q.o.a, ok = (e.a === Math.min(A[0], A[1]) && e.b === Math.max(A[0], A[1]));
      var nm = SPH[e.a].n + ' ↔ ' + SPH[e.b].n;
      if (ok) { q.done = true; e.on.push(q.q.k); S.ok++; S.pulse = e; S.pt = 1.6; logs.push('<b>' + q.q.o.t + '</b><br>→ ' + nm); say(S.ok === LINKS.length ? '모두 이었어요! 지구계의 요소는 서로 영향을 주고받아요' : nm + ' 사이에 놓았어요', 3.4); }
      else { q.miss++; q.back = 1; say('힌트 · 이 현상에서 무엇이 무엇을 바꾸었는지 두 가지를 찾아봐요', 4.2); logs.push('<span style="color:#ffb4a8">' + q.q.o.t + ' → ' + nm + '? 다시 생각해 봐요</span>'); }
    }
    function step(dt) { clock += dt; if (S.mt > 0) S.mt -= dt; if (S.pt > 0) S.pt -= dt; S.c.forEach(function (q) { if (q.back) { q.x += (q.q.x0 - q.x) * Math.min(1, dt * 9); q.y += (q.q.y0 - q.y) * Math.min(1, dt * 9); if (Math.hypot(q.q.x0 - q.x, q.q.y0 - q.y) < 1) { q.x = q.q.x0; q.y = q.q.y0; q.back = 0; } } }); }
    function draw(c) {
      var t = clock; c.clearRect(0, 0, W, H); c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
      c.save(); rr(c, 8, 8, 650, H - 16, 18); c.clip(); var bg = c.createRadialGradient(CX, CY, 40, CX, CY, 420); bg.addColorStop(0, '#16324c'); bg.addColorStop(1, '#0a1622'); c.fillStyle = bg; c.fillRect(0, 0, 660, H); c.restore();
      ED.forEach(function (e) { var A = ND[e.a], B = ND[e.b], lit = e.on.length > 0, hv = S.hov === e;
        c.strokeStyle = hv ? '#ffd60a' : lit ? '#7cf29a' : 'rgba(255,255,255,.18)'; c.lineWidth = hv ? 8 : lit ? 7 : 3; c.setLineDash(lit || hv ? [] : [10, 10]); c.beginPath(); c.moveTo(A.x, A.y); c.lineTo(B.x, B.y); c.stroke(); c.setLineDash([]);
        if (lit) { var mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2; e.on.forEach(function (k, j) { dot(c, mx + j * 30 - (e.on.length - 1) * 15, my, 17, '#1d3b26'); c.strokeStyle = '#7cf29a'; c.lineWidth = 3; c.beginPath(); c.arc(mx + j * 30 - (e.on.length - 1) * 15, my, 17, 0, TAU); c.stroke(); txt(c, String.fromCharCode(9312 + k), mx + j * 30 - (e.on.length - 1) * 15, my + 8, '#fff', 22, 'center', 900); }); } });
      ND.forEach(function (n) { var pr = S.pt > 0 && S.pulse && (S.pulse.a === n.i || S.pulse.b === n.i) ? 1 + .12 * Math.sin(S.pt * 12) : 1, r = NR * pr;
        c.save(); c.shadowColor = n.s.col; c.shadowBlur = pr > 1 ? 30 : 10; dot(c, n.x, n.y, r, n.s.bg); c.restore(); c.strokeStyle = n.s.col; c.lineWidth = 4; c.beginPath(); c.arc(n.x, n.y, r, 0, TAU); c.stroke();
        icon(c, n.s.k, n.x, n.y - 12, 26, t); txt(c, n.s.n, n.x, n.y + 40, '#fff', 22, 'center', 900); });
      S.c.forEach(function (q) { if (q.done) return; var on = g && g.q === q, w = 392, h = 92, x = q.x - w / 2, y = q.y - h / 2;
        c.save(); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = on ? 22 : 6; rr(c, x, y, w, h, 14); c.fillStyle = on ? '#fff3b0' : '#f4f6f8'; c.fill(); c.restore(); c.strokeStyle = '#ffd60a'; c.lineWidth = on ? 4 : 2; rr(c, x, y, w, h, 14); c.stroke();
        txt(c, String.fromCharCode(9312 + q.q.k), x + 26, y + 38, '#b8860b', 26, 'center', 900); wrap(c, q.q.o.t, x + 50, y + 34, w - 64, 28, '#1b2430', 21, 800);
        if (on) { arrow(c, x - 4, q.y, x - 140, q.y, '#ffd60a'); } });
      if (S.mt > 0) pill(c, S.msg, 330, H - 34, '#ffe27a', 18);
    }
    function arrow(c, x1, y1, x2, y2, col) { c.strokeStyle = col; c.lineWidth = 4; c.setLineDash([8, 8]); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 + 12, y2); c.stroke(); c.setLineDash([]); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 + 13, y2 - 7); c.lineTo(x2 + 13, y2 + 7); c.fill(); }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: S.ok }; }, _: function () { return S; } };
  }

  /* ================= 3. 지구 속으로 ================= */
  function createDive() {
    var W = 1120, H = 760, CX = 330, CY = 402, R = 314, ZX = 680, ZY = 96, ZW = 428, ZH = 300, Z0 = 150, ZK = 4, DRILL = 12;
    var S, logs = [], g = null, clock = 0;
    function reset() { S = { d: 0, max: 0, mode: 0, cb: 35, found: [0, 0, 0, 0], crustM: [0, 0], center: 0, moved: false, drillMsg: false, msg: '노란 탐사 장치를 아래로 끌어 보세요', mt: 5, flash: 0 }; g = null; }
    reset();
    function say(m, d) { S.msg = m; S.mt = d || 3.6; }
    function cbOf(m) { return m ? 5 : 35; }
    function mainY(d) { return CY - R + d / RE * R; }
    function zoomY(d) { return ZY + Z0 - 48 + d * ZK; }
    var BT = [{ x: ZX, y: 18, w: 206, h: 56, m: 0, n: '대륙에서 출발' }, { x: ZX + 222, y: 18, w: 206, h: 56, m: 1, n: '바다에서 출발' }];
    function setD(d) {
      d = cl(d, 0, RE); var prev = S.d; S.d = d; if (d > 0.3) S.moved = true; S.max = Math.max(S.max, d);
      var la = layerAt(Math.min(prev, d), S.cb), lb = layerAt(Math.max(prev, d), S.cb);
      if (S.moved) for (var li = la; li <= lb; li++) if (!S.found[li]) { S.found[li] = 1; S.flash = 1.2; var L = LAY[li]; logs.push('새 층 · <b>' + L.n + '</b> · ' + L.st + (li ? ' · 깊이 약 ' + fmt(li === 1 ? S.cb : li === 2 ? OUT : INN) + ' km부터' : '')); }
      if (prev < S.cb && d >= S.cb && !S.crustM[S.mode]) { S.crustM[S.mode] = 1; logs.push((S.mode ? '해양' : '대륙') + ' 지각의 두께 · <b>약 ' + S.cb + ' km</b>'); }
      if (prev <= DRILL && d > DRILL && !S.drillMsg) { S.drillMsg = true; logs.push('시추는 약 <b>12 km</b>까지 · 더 깊은 곳은 지진파로 추정해요'); say('여기부터는 지진파로 알아낸 모습이에요', 4); }
      if (d >= RE - 1 && !S.center) { S.center = 1; logs.push('<b>지구 중심</b> 도착 · 약 6,400 km'); }
    }
    function down(x, y) {
      for (var i = 0; i < 2; i++) { var b = BT[i]; if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { if (S.mode !== b.m) { S.mode = b.m; S.cb = cbOf(b.m); setD(0); S.d = 0; say(b.m ? '바다 밑 땅(해저)에서 출발해요' : '대륙의 땅에서 출발해요', 3); } return true; } }
      var py = mainY(S.d); if (Math.hypot(x - CX, y - py) < 46 || (Math.abs(x - CX) < 40 && y > CY - R - 30 && y < CY + 10)) { g = 'm'; setD((y - (CY - R)) / R * RE); return true; }
      if (x > ZX && x < ZX + ZW && y > ZY + Z0 - 60 && y < ZY + ZH) { g = 'z'; if (S.d <= 62) setD((y - (ZY + Z0 - 48)) / ZK); return true; }
      return false;
    }
    function move(x, y) { if (g === 'm') setD((y - (CY - R)) / R * RE); else if (g === 'z') { var d = (y - (ZY + Z0 - 48)) / ZK; if (S.d <= 62 || d < 62) setD(cl(d, 0, 62)); } }
    function up() { g = null; }
    function step(dt) { clock += dt; if (S.mt > 0) S.mt -= dt; if (S.flash > 0) S.flash -= dt; }
    function earth(c, t) {
      /* 아직 모르는 곳 */
      var u = c.createRadialGradient(CX, CY, 10, CX, CY, R); u.addColorStop(0, '#1f2530'); u.addColorStop(1, '#2b3442'); dot(c, CX, CY, R, '#2b3442'); c.fillStyle = u; c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.fill();
      var cb = S.cb, rv = S.max;
      /* 지나간 깊이까지 층이 드러남 (층은 둥글게 이어져 있다고 봄) */
      var shells = [[RE - INN, 0, 3], [RE - OUT, RE - INN, 2], [RE - cb, RE - OUT, 1], [RE, RE - cb, 0]];
      shells.forEach(function (s) { var li = s[2], top = li === 0 ? 0 : li === 1 ? cb : li === 2 ? OUT : INN; if (rv <= top) return; var r1 = s[0] / RE * R, r0 = Math.max(s[1] / RE * R, (RE - rv) / RE * R);
        if (li === 0) { c.strokeStyle = LAY[0].col; c.lineWidth = 3; c.beginPath(); c.arc(CX, CY, R - 1, 0, TAU); c.stroke(); return; }
        shell(c, CX, CY, r0, r1, LAY[li], t); });
      /* 모르는 곳 표시 */
      if (rv < RE - 40) { var rr0 = (RE - rv) / RE * R; c.fillStyle = 'rgba(255,255,255,.28)'; c.font = '900 ' + Math.min(110, rr0 * .7) + F; c.textAlign = 'center'; c.fillText('?', CX, CY + Math.min(110, rr0 * .7) * .35); }
      /* 바깥 테두리와 표면 */
      c.strokeStyle = '#5ba6e6'; c.lineWidth = 3; c.beginPath(); c.arc(CX, CY, R + 2, 0, TAU); c.stroke();
      /* 경계 깊이 · 층 이름 (지나간 뒤에만) */
      [[cb, 1], [OUT, 2], [INN, 3]].forEach(function (b) { if (rv < b[0]) return; if (b[1] > 1) { var r = (RE - b[0]) / RE * R; c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.5; c.setLineDash([6, 6]); c.beginPath(); c.arc(CX, CY, r, 0, TAU); c.stroke(); c.setLineDash([]); fit(c, '약 ' + fmt(b[0]) + ' km', CX + r * .7 + 12, CY - r * .7 + 4, 140, '#fff', 17, 'left', 800); } });
      var NP = [[1, (RE - (cb + OUT) / 2) / RE * R], [2, (RE - (OUT + INN) / 2) / RE * R], [3, 0]];
      NP.forEach(function (p) { if (!S.found[p[0]]) return; var y = p[0] === 3 ? CY + 6 : CY + p[1]; pill(c, LAY[p[0]].n, CX - (p[0] === 3 ? 0 : 0), y + 8, '#fff', 20, 'rgba(10,12,18,.72)'); });
      if (S.found[0]) { pill(c, '지각 (아주 얇아요)', CX - 210, CY - R + 70, '#ffd9b0', 17, 'rgba(10,12,18,.78)'); c.strokeStyle = '#ffd9b0'; c.lineWidth = 2; c.beginPath(); c.moveTo(CX - 160, CY - R + 50); c.lineTo(CX - 90, CY - R + 18); c.stroke(); }
      /* 탐사 줄 · 장치 */
      var py = mainY(S.d); c.strokeStyle = 'rgba(255,214,10,.85)'; c.lineWidth = 3; c.setLineDash([8, 7]); c.beginPath(); c.moveTo(CX, CY - R - 8); c.lineTo(CX, py); c.stroke(); c.setLineDash([]);
      probe(c, CX, py, 1, t);
      txt(c, '실제 비율로 그린 지구 단면', CX, 36, '#cfd8e3', 21, 'center', 800);
      if (!S.moved) { c.save(); c.globalAlpha = .6 + .4 * Math.sin(t * 4); txt(c, '아래로 끌어요 ↓', CX + 70, CY - R + 56, '#ffd60a', 20, 'left', 900); c.restore(); }
    }
    function probe(c, x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(255,214,10,.18)'; c.beginPath(); c.arc(0, 0, 30 + 3 * Math.sin(t * 4), 0, TAU); c.fill();
      var g2 = c.createLinearGradient(-12, 0, 12, 0); g2.addColorStop(0, '#c99a00'); g2.addColorStop(.5, '#ffe36a'); g2.addColorStop(1, '#b38600'); c.fillStyle = g2; c.beginPath(); c.moveTo(0, 22); c.lineTo(-12, 6); c.lineTo(-12, -18); c.quadraticCurveTo(0, -26, 12, -18); c.lineTo(12, 6); c.closePath(); c.fill(); c.strokeStyle = '#5a4300'; c.lineWidth = 2; c.stroke(); dot(c, 0, -6, 5, '#28465e'); c.restore(); }
    function zoom(c, t) {
      c.save(); rr(c, ZX, ZY, ZW, ZH, 16); c.clip(); c.fillStyle = '#121a24'; c.fillRect(ZX, ZY, ZW, ZH);
      var y0 = zoomY(0), cb = S.cb, rv = Math.min(S.max, 62);
      /* 땅 위: 대륙 = 산과 시추 장치, 바다 = 바닷물(수권) */
      if (S.mode) { var sg = c.createLinearGradient(0, ZY, 0, y0); sg.addColorStop(0, '#2d78b4'); sg.addColorStop(1, '#16496f'); c.fillStyle = sg; c.fillRect(ZX, ZY, ZW, y0 - ZY); txt(c, '바닷물 (수권 · 지권 아님)', ZX + 14, ZY + 28, '#d7ecff', 16, 'left', 800); }
      else { c.fillStyle = '#86b5dc'; c.fillRect(ZX, ZY, ZW, y0 - ZY); c.fillStyle = '#6b8f4f'; c.beginPath(); c.moveTo(ZX, y0); c.lineTo(ZX + 70, y0 - 22); c.lineTo(ZX + 140, y0 - 8); c.lineTo(ZX + 230, y0 - 30); c.lineTo(ZX + 330, y0 - 10); c.lineTo(ZX + ZW, y0 - 18); c.lineTo(ZX + ZW, y0); c.closePath(); c.fill(); }
      /* 시추 장치(탑) */
      var rx = ZX + 110; c.strokeStyle = '#d0d6de'; c.lineWidth = 3; c.beginPath(); c.moveTo(rx - 16, y0); c.lineTo(rx, y0 - 44); c.lineTo(rx + 16, y0); c.moveTo(rx - 10, y0 - 16); c.lineTo(rx + 10, y0 - 16); c.moveTo(rx - 6, y0 - 30); c.lineTo(rx + 6, y0 - 30); c.stroke(); if (S.mode) { c.fillStyle = '#c7cdd4'; c.fillRect(rx - 30, ZY + 34, 60, 10); c.strokeStyle = '#c7cdd4'; c.beginPath(); c.moveTo(rx, ZY + 44); c.lineTo(rx, y0); c.stroke(); }
      /* 땅속: 아직 모르는 곳은 어둡게 */
      c.fillStyle = '#242c37'; c.fillRect(ZX, y0, ZW, ZH);
      if (S.moved) { var cBot = Math.min(rv, cb); c.fillStyle = LAY[0].col; c.fillRect(ZX, y0, ZW, cBot * ZK); for (var i = 0; i < 90; i++) { var yy = y0 + hs(i * 2.1) * cBot * ZK; dot(c, ZX + hs(i) * ZW, yy, 2 + 2 * hs(i * 5), i % 2 ? 'rgba(60,35,15,.45)' : 'rgba(230,190,140,.35)'); }
        if (rv > cb) { c.fillStyle = LAY[1].col; c.fillRect(ZX, y0 + cb * ZK, ZW, (rv - cb) * ZK); for (var j = 0; j < 120; j++) { var y2 = y0 + cb * ZK + hs(j * 3.1) * (rv - cb) * ZK; dot(c, ZX + hs(j * 1.7) * ZW, y2, 2 + 3 * hs(j * 9), 'rgba(40,20,10,.4)'); }
          c.strokeStyle = '#fff'; c.lineWidth = 2; c.setLineDash([8, 6]); c.beginPath(); c.moveTo(ZX, y0 + cb * ZK); c.lineTo(ZX + ZW, y0 + cb * ZK); c.stroke(); c.setLineDash([]); pill(c, '지각 | 맨틀 경계 · 약 ' + cb + ' km', ZX + 286, y0 + cb * ZK + 6, '#fff', 15, 'rgba(10,12,18,.8)'); } }
      /* 시추관: 12 km 까지만 */
      var dd = Math.min(S.d, DRILL); c.strokeStyle = '#d0d6de'; c.lineWidth = 4; c.beginPath(); c.moveTo(rx, y0); c.lineTo(rx, y0 + dd * ZK); c.stroke();
      if (S.max > DRILL) { c.strokeStyle = '#ffd60a'; c.lineWidth = 2; c.beginPath(); c.moveTo(rx - 22, y0 + DRILL * ZK); c.lineTo(rx + 22, y0 + DRILL * ZK); c.stroke(); txt(c, '가장 깊은 시추공 약 12 km', rx + 28, y0 + DRILL * ZK + 6, '#ffe27a', 15, 'left', 800); }
      if (S.d <= 62) { var zy = zoomY(S.d); c.strokeStyle = 'rgba(255,214,10,.8)'; c.lineWidth = 2; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(ZX + 300, y0); c.lineTo(ZX + 300, zy); c.stroke(); c.setLineDash([]); probe(c, ZX + 300, zy, .8, t); }
      /* 눈금 */
      for (var k = 0; k <= 60; k += 10) { var ty = zoomY(k); if (ty > ZY + ZH - 4) continue; c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(ZX + ZW - 16, ty); c.lineTo(ZX + ZW, ty); c.stroke(); txt(c, k + '', ZX + ZW - 20, ty + 6, '#cfd8e3', 14, 'right', 700); }
      c.restore(); c.strokeStyle = '#3c4b5c'; c.lineWidth = 3; rr(c, ZX, ZY, ZW, ZH, 16); c.stroke();
      pill(c, '확대: 지표 ~ 약 60 km', ZX + ZW / 2, ZY + ZH - 12, '#cfd8e3', 15, 'rgba(10,12,18,.8)');
    }
    function panel(c, t) {
      var x = ZX, y = 412, w = ZW, h = 336; rr(c, x, y, w, h, 16); c.fillStyle = '#16202c'; c.fill();
      if (!S.moved) { wrap(c, '탐사 장치를 끌면 깊이와 그곳의 모습이 여기에 나와요.', x + 22, y + 52, w - 44, 32, '#a1a1a8', 22, 700); return; }
      var li = layerAt(S.d, S.cb), L = LAY[li];
      txt(c, '깊이', x + 22, y + 40, '#a1a1a8', 18, 'left', 700); txt(c, '약 ' + fmt(S.d) + ' km', x + 22, y + 84, '#fff', 38, 'left', 900);
      txt(c, L.n, x + w - 22, y + 84, '#ffd60a', 38, 'right', 900);
      txt(c, '상태 · ' + L.st, x + 22, y + 126, '#fff', 22, 'left', 800); fit(c, L.mat, x + 22, y + 158, 250, '#cfd8e3', 18, 'left', 700);
      stateBox(c, x + 270, y + 104, 138, 84, li, t);
      var dir = S.d <= DRILL; rr(c, x + 18, y + 206, w - 36, 56, 12); c.fillStyle = dir ? '#1f3d2a' : '#3a2f12'; c.fill();
      fit(c, dir ? '시추로 직접 확인할 수 있는 깊이' : '지진파로 알아낸 모습 (추정)', x + w / 2, y + 242, w - 60, dir ? '#7cf29a' : '#ffd60a', 21, 'center', 800);
      var nf = S.found.reduce(function (a, b) { return a + b; }, 0); txt(c, '찾은 층 ' + nf + ' / 4', x + 22, y + 300, '#a1a1a8', 19, 'left', 700); txt(c, '지각 두께: 대륙 ' + (S.crustM[0] ? '✓' : '·') + '  바다 ' + (S.crustM[1] ? '✓' : '·'), x + w - 22, y + 300, '#a1a1a8', 19, 'right', 700);
    }
    function draw(c) {
      var t = clock; c.clearRect(0, 0, W, H); c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
      c.save(); rr(c, 8, 8, 652, H - 16, 18); c.clip(); c.fillStyle = '#05080f'; c.fillRect(0, 0, 660, H); for (var i = 0; i < 40; i++) dot(c, hs(i) * 660, hs(i * 3) * H, 1 + hs(i * 7), 'rgba(255,255,255,.5)'); earth(c, t); c.restore();
      BT.forEach(function (b) { var on = S.mode === b.m; rr(c, b.x, b.y, b.w, b.h, 14); c.fillStyle = on ? '#0a84ff' : '#1c2733'; c.fill(); c.strokeStyle = on ? '#9fd3ff' : '#3c4b5c'; c.lineWidth = 2.5; c.stroke(); txt(c, (on ? '● ' : '○ ') + b.n, b.x + b.w / 2, b.y + 37, '#fff', 21, 'center', 800); });
      zoom(c, t); panel(c, t);
      if (S.mt > 0) pill(c, S.msg, CX, H - 34, '#ffe27a', 17);
      txt(c, '장치·글자 크기는 과장', 22, H - 70, '#6f7b88', 15, 'left', 700);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: S.found.reduce(function (a, b) { return a + b; }, 0) + (S.crustM[0] && S.crustM[1] ? 1 : 0) }; }, _: function () { return S; }, set: setD };
  }

  window.CR1 = { createSort: createSort, createLink: createLink, createDive: createDive, sky: sky, cloud: cloud, mountain: mountain, sea: sea, flower: flower, gull: gull, moon: moon, wind: wind, glacier: glacier, icon: icon, SPH: SPH, LAY: LAY, shell: shell, stateBox: stateBox, RE: RE, OUT: OUT, INN: INN, hs: hs, rr: rr, LINKS: LINKS };
})();
