/* 날씨와 기후 변화 9차시 실험 core (교사 화면과 학생 태블릿이 함께 씀) · 전역 WX9
   - createWarm : 따뜻한 구름 · 내 물방울을 끌어 작은 물방울과 부딪쳐 합치기 (병합)
   - createCold : 차가운 구름 · 얼음 알갱이를 층에 놓으면 주변 물방울이 줄고 얼음 알갱이가 커짐 (빙정)
   - createMelt : 0 ℃ 높이선을 끌어 떨어지는 얼음 알갱이가 녹는 정도 → 마을에 비/눈/눈과 비 섞임
   - createOrder: 병합설·빙정설 순서 카드 놓기 (모형 만들기 뒤 정리)
   - createHail : 도전 · 상승 기류 세기를 끌어 바꾸면 얼음 알갱이가 구름 속을 오르내리며 커짐 (우박)
   과학 약속: 구름은 공기보다 가벼워서 뜨는 것이 아니다. 작은 물방울은 아주 천천히 떨어지고 상승 기류가 받쳐 구름에 머문다.
   커져서 상승 기류보다 빨리 떨어지게 되면 강수. 합쳐도 물의 양(부피)은 그대로 → 반지름 = 세제곱근(r1³ + r2³).
   빙정: 물방울에서 증발한 수증기가 얼음 알갱이에 달라붙음(부딪쳐 붙는 그림 아님). 얼음만 있는 맨 위층에서는 거의 자라지 않음.
   0 ℃보다 따뜻한 공기를 지나는 거리만큼 녹음(연속). 빗방울은 눈물 모양으로 그리지 않음(작으면 공, 크면 밑이 조금 납작).
   크기·빠르기·개수는 모형(화면에 밝힘). 숫자(크기·속도) 없음.
   공통 틀: step(dt) · draw(c) · down(x,y) · move(x,y) · up() · take() · info() · reset() · 캔버스 1120×760
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
/* AI 일러스트 PNG (assets/img): 구름 · 마을 스트립 */
var CLOUD9_IMG = new Image(); CLOUD9_IMG.src = '../../assets/img/cloud.png';
var VIL9_IMG = new Image(); VIL9_IMG.src = '../../assets/img/village-strip.png';
var F = 'Pretendard Variable, Pretendard, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 24) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function rr(c, x, y, w, h, r, fill) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } }
function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(.5, r), 0, 6.2832); c.fill(); }
function arrow(c, x1, y1, x2, y2, col, w) { w = w || 4; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.fill(); }
function tagBox(c, s, x, y, col, px, bg) { px = px || 20; c.font = '700 ' + px + 'px ' + F; var w = c.measureText(s).width + 22; rr(c, x - w / 2, y - px * 1.05, w, px * 1.55, 9, bg || 'rgba(10,14,22,.82)'); txt(c, s, x, y, col, px); }
/* 어두운 반투명 필 배지: 그림(구름·마을) 위에 놓여도 글자가 또렷하게 (2026-12-29) */
function pill(c, s, x, y, col, px, align, bg) { px = px || 20; c.font = '800 ' + px + 'px ' + F; var w = c.measureText(s).width + 26, h = px * 1.56; var bx = align === 'right' ? x - w : (align === 'center' ? x - w / 2 : x); rr(c, bx, y - px * 1.12, w, h, h * .46, bg || 'rgba(10,15,24,.86)'); txt(c, s, bx + 13, y, col, px, 'left', 800); }
/* 시드 고정 난수: 격자점(i*.618, i*.377) 대신 고른 랜덤 분포로 흩어지게 */
function seed9(seed) { var s = seed >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function wrap(c, s, x, y, maxW, px, col, lh, wt) { c.font = (wt || 700) + ' ' + px + 'px ' + F; var lines = [], cur = ''; s.split('').forEach(function (ch) { var t = cur + ch; if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = ch.trim() ? ch : ''; } else cur = t; }); if (cur) lines.push(cur);
  var h = (lh || px * 1.3); lines.forEach(function (l, i) { txt(c, l, x, y + i * h, col, px, 'center', wt); }); return lines.length * h; }
function cbrt(v) { return Math.pow(Math.max(0, v), 1 / 3); }
var DROP = '#7cc8ff', DROPD = '#2f86d6', ICE = '#f2f8ff', VAP = 'rgba(170,220,255,';
/* 물방울: 작으면 공, 크면 밑이 조금 납작 (눈물 모양 아님) */
function drop(c, x, y, R, col, edge) {
  var fl = R > 13 ? Math.min(.22, (R - 13) * .025) : 0;
  c.beginPath(); c.arc(x, y, R, Math.PI, 0); c.ellipse(x, y, R * (1 + fl * .3), R * (1 - fl), 0, 0, Math.PI); c.closePath();
  var g = c.createRadialGradient(x - R * .35, y - R * .35, R * .1, x, y, R * 1.1); g.addColorStop(0, '#e6f6ff'); g.addColorStop(.45, col || DROP); g.addColorStop(1, DROPD); c.fillStyle = g; c.fill();
  if (edge) { c.strokeStyle = edge; c.lineWidth = 3; c.stroke(); }
}
/* 얼음 알갱이: 여섯 갈래 결정 */
function flake(c, x, y, R, col, rot) {
  c.save(); c.translate(x, y); c.rotate(rot || 0); c.strokeStyle = col || ICE; c.lineCap = 'round'; c.lineWidth = Math.max(1.6, R * .16);
  for (var k = 0; k < 6; k++) { var a = k * Math.PI / 3, ux = Math.cos(a), uy = Math.sin(a); c.beginPath(); c.moveTo(0, 0); c.lineTo(ux * R, uy * R); c.stroke();
    if (R > 7) { var b = R * .55, s = R * .28; c.beginPath(); c.moveTo(ux * b, uy * b); c.lineTo(ux * b + Math.cos(a + .9) * s, uy * b + Math.sin(a + .9) * s); c.moveTo(ux * b, uy * b); c.lineTo(ux * b + Math.cos(a - .9) * s, uy * b + Math.sin(a - .9) * s); c.stroke(); } }
  dot(c, 0, 0, Math.max(1.5, R * .18), col || ICE); c.restore();
}
function shade(col, k) { /* '#rrggbb' 또는 'rgb(..)' 색을 k배로 밝게/어둡게 */
  var m = /^#([0-9a-f]{6})$/i.exec(col); var r, g, b, a = 1;
  if (m) { r = parseInt(m[1].substr(0, 2), 16); g = parseInt(m[1].substr(2, 2), 16); b = parseInt(m[1].substr(4, 2), 16); }
  else { var n = (col.match(/[\d.]+/g) || [120, 130, 145]).map(Number); r = n[0]; g = n[1]; b = n[2]; if (n.length > 3) a = n[3]; }
  return 'rgba(' + Math.min(255, Math.round(r * k)) + ',' + Math.min(255, Math.round(g * k)) + ',' + Math.min(255, Math.round(b * k)) + ',' + a + ')';
}
/* 구름: 원래 모양을 지키고 색만 입체감 있게(위는 밝게, 아래는 어둡게) */
function cloudBlob(c, x0, y0, x1, y1, col) {
  if (CLOUD9_IMG.complete && CLOUD9_IMG.naturalWidth) {
    c.save(); c.globalAlpha = .94; c.drawImage(CLOUD9_IMG, x0, y0 - (y1 - y0) * .04, x1 - x0, (y1 - y0) * 1.06); c.restore(); return;
  }
  var bg = c.createLinearGradient(0, y0, 0, y1); bg.addColorStop(0, shade(col, 1.1)); bg.addColorStop(1, shade(col, .75));
  c.fillStyle = bg; c.beginPath(); c.roundRect(x0, y0 + 30, x1 - x0, y1 - y0 - 30, 40); c.fill();
  var n = Math.max(3, Math.round((x1 - x0) / 120)); for (var i = 0; i < n; i++) { var cx = x0 + 60 + i * (x1 - x0 - 120) / (n - 1), r = 56 + (i % 2) * 18, cy = y0 + 50;
    var g = c.createRadialGradient(cx - r * .3, cy - r * .4, r * .1, cx, cy, r); g.addColorStop(0, shade(col, 1.25)); g.addColorStop(1, shade(col, .95)); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, r, 0, 6.2832); c.fill(); }
  c.strokeStyle = 'rgba(255,255,255,.10)'; c.lineWidth = 3; c.beginPath(); c.roundRect(x0 + 4, y0 + 34, x1 - x0 - 8, y1 - y0 - 40, 36); c.stroke();
}
function tree(c, x, y, h, snow) {
  c.fillStyle = '#4a3622'; c.fillRect(x - 3, y - h * .3, 6, h * .3);
  [[.9, .0, '#2f6a3a'], [.72, .22, '#3a7d45'], [.5, .45, '#48915a']].forEach(function (L) { c.fillStyle = L[2]; c.beginPath(); c.moveTo(x - h * .3 * L[0] - 6, y - h * (.3 + L[1] * .5)); c.lineTo(x, y - h * (.55 + L[1] * .9)); c.lineTo(x + h * .3 * L[0] + 6, y - h * (.3 + L[1] * .5)); c.closePath(); c.fill(); });
  if (snow > 0) { c.globalAlpha = Math.min(1, snow); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x - 10, y - h * .76); c.lineTo(x, y - h * 1.0); c.lineTo(x + 10, y - h * .76); c.closePath(); c.fill(); c.globalAlpha = 1; }
}
function village(c, y, W0, W1, snow) {
  var gg = c.createLinearGradient(0, y, 0, y + 120); gg.addColorStop(0, '#4f7a3a'); gg.addColorStop(1, '#2f4a28'); c.fillStyle = gg; c.fillRect(W0, y, W1 - W0, 800);
  if (snow > 0) { c.globalAlpha = Math.min(1, snow); c.fillStyle = '#f2f6fa'; c.fillRect(W0, y, W1 - W0, 8 + 10 * Math.min(1, snow)); c.globalAlpha = 1; }
  if (VIL9_IMG.complete && VIL9_IMG.naturalWidth) {
    var vw = W1 - W0, vh = vw * VIL9_IMG.naturalHeight / VIL9_IMG.naturalWidth;
    if (vh > 152) { vh = 152; vw = vh * VIL9_IMG.naturalWidth / VIL9_IMG.naturalHeight; }
    c.drawImage(VIL9_IMG, W0 + Math.max(0, (W1 - W0 - vw) * .5), y + 6 - vh, vw, vh);
    return;
  }
  [W0 + 30, W0 + 160, W0 + 330, W0 + 490, W0 + 640].forEach(function (x, i) { if (x < W1 - 20) tree(c, x, y + 4, 44 + (i % 3) * 8, snow); });
  [[W0 + 80, 70], [W0 + 230, 54], [W0 + 400, 66], [W0 + 560, 50]].forEach(function (h) { if (h[0] > W1 - 40) return;
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(h[0] + 10, y + 30, 52, 8, 0, 0, 6.2832); c.fill();
    c.fillStyle = '#e4d3b0'; c.fillRect(h[0] - 34, y - h[1] + 28, 68, h[1] - 28); c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(h[0] + 8, y - h[1] + 28, 26, h[1] - 28);
    c.fillStyle = '#9b4a3a'; c.beginPath(); c.moveTo(h[0] - 44, y - h[1] + 30); c.lineTo(h[0], y - h[1] - 6); c.lineTo(h[0] + 44, y - h[1] + 30); c.closePath(); c.fill();
    c.fillStyle = '#6a3126'; c.fillRect(h[0] + 18, y - h[1] - 8, 10, 22);
    if (snow > 0) { c.globalAlpha = Math.min(1, snow); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(h[0] - 40, y - h[1] + 26); c.lineTo(h[0], y - h[1] - 6); c.lineTo(h[0] + 40, y - h[1] + 26); c.lineTo(h[0], y - h[1] + 4); c.closePath(); c.fill(); c.globalAlpha = 1; }
    c.fillStyle = '#ffd98a'; c.fillRect(h[0] - 24, y - h[1] + 38, 16, 16); c.fillStyle = '#8a5a2b'; c.fillRect(h[0] + 6, y - h[1] + 40, 14, h[1] - 40 + 28 - 12);
    c.strokeStyle = '#5a3a1c'; c.lineWidth = 2; c.strokeRect(h[0] - 24, y - h[1] + 38, 16, 16); });
}
function updraftArrows(c, x0, x1, y0, y1, t, a) { c.globalAlpha = a == null ? .35 : a; for (var i = 0; i < 4; i++) { var x = x0 + (i + .5) * (x1 - x0) / 4, p = (t * .35 + i * .27) % 1, y = y1 - p * (y1 - y0); arrow(c, x, y + 40, x, y, 'rgba(255,214,10,.9)', 4); } c.globalAlpha = 1; }

/* ============================================================
   1. 따뜻한 구름 · 병합 : 내 물방울을 끌어 작은 물방울과 합치기
   ============================================================ */
function createWarm() {
  var W = 1120, H = 760, CX0 = 20, CX1 = 760, CY0 = 60, CY1 = 500, GY = 690;
  var U = 14, K = .12; /* 상승 기류 · 떨어지는 빠르기 = K·R² (그림용) */
  var S, out = [], t = 0;
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function small() { return { x: rnd(CX0 + 30, CX1 - 30), y: rnd(CY0 + 70, CY1 - 20), r: rnd(3.4, 5.6), ph: Math.random() * 6.28 }; }
  function newMine() { return { x: 390, y: 300, R: 7, held: false, free: false, vy: 0, n: 0, fell: false, land: 0 }; }
  function reset() { S = { drops: [], me: newMine(), n: 0, said: {}, splash: [], rain: [], wait: 0, cnt: 0 }; for (var i = 0; i < 80; i++) S.drops.push(small()); }
  reset();
  function say(k, s) { if (k && S.said[k]) return; if (k) S.said[k] = 1; out.push(s); }
  function vf(R) { return K * R * R; }
  function merge(m) {
    for (var i = S.drops.length - 1; i >= 0; i--) { var d = S.drops[i]; if (Math.hypot(d.x - m.x, d.y - m.y) < m.R + d.r) {
      m.R = Math.min(26, cbrt(m.R * m.R * m.R + d.r * d.r * d.r)); m.n++; S.drops.splice(i, 1);
      if (S.n < 1) S.n = 1; say('m1', '작은 물방울과 <b>부딪쳐 합쳐졌어요</b>. 물의 양은 두 물방울을 더한 만큼 · 물방울이 <b>커져요</b>.'); } }
  }
  function step(dt) {
    t += dt; var m = S.me;
    S.drops.forEach(function (d) { d.ph += dt; d.x += Math.sin(d.ph * .7 + d.r) * 6 * dt; d.y += Math.cos(d.ph * .9) * 5 * dt + (vf(d.r) - U) * .15 * dt; if (d.y < CY0 + 60) d.y += 20 * dt; if (d.y > CY1 - 10) d.y -= 20 * dt; d.x = Math.max(CX0 + 20, Math.min(CX1 - 20, d.x)); });
    if (S.drops.length < 55 && Math.random() < dt * 3) { var nd = small(); if (Math.hypot(nd.x - m.x, nd.y - m.y) > 120) S.drops.push(nd); }
    if (m.held) merge(m);
    else if (m.free) {
      var v = vf(m.R) - U; m.vy += (v - m.vy) * Math.min(1, dt * 3); m.vy = Math.min(260, m.vy);
      m.y += m.vy * dt; m.x += Math.sin(t * 1.3) * 4 * dt;
      if (m.y < CY0 + 50) { m.y = CY0 + 50; }
      if (m.y < CY1) merge(m);
      if (v < 0 && m.y < CY1) say('stay', '아직 작아서 <b>상승 기류</b>에 실려 구름 속에 머물러요. 그 사이에도 부딪치면 합쳐져요.');
      if (v > 0 && !m.fell && m.y > CY1 - 30) { m.fell = true; say('fall', '물방울이 커져 <b>상승 기류보다 빨리</b> 떨어지기 시작했어요.'); }
      if (m.y >= GY - m.R) { S.splash.push({ x: m.x, t: 0 }); S.cnt++; if (S.n < 2) S.n = 2; out.push('✓ 빗방울이 되어 땅에 떨어졌어요. (합친 작은 물방울 <b>' + m.n + '개</b>)'); S.me = newMine(); S.me.y = -100; S.wait = 1.2; }
    }
    if (S.wait > 0) { S.wait -= dt; if (S.wait <= 0) { S.me = newMine(); say('again', '구름 속에 새 물방울이 생겼어요. 다시 끌어 합쳐 봐요.'); } }
    S.splash = S.splash.filter(function (s) { s.t += dt; return s.t < .8; });
  }
  function panel(c) {
    var x0 = 790, m = S.me;
    rr(c, x0, 60, 310, 360, 16, 'rgba(255,255,255,.06)');
    txt(c, '크기 비교', x0 + 155, 96, '#f5f5f7', 22, 'center', 800);
    drop(c, x0 + 70, 220, 5 * 2.2); txt(c, '구름 물방울', x0 + 70, 300, '#c8d2dc', 18, 'center', 700);
    var R = m && m.y > 0 ? m.R : 7; drop(c, x0 + 210, 220, Math.min(70, R * 2.2), DROP, '#ffd60a'); txt(c, '내 물방울', x0 + 210, 300, '#ffd60a', 18, 'center', 800);
    txt(c, '(그림 크기 2배로 확대)', x0 + 155, 400, 'rgba(255,255,255,.6)', 15, 'center', 600);
    rr(c, x0, 440, 310, 240, 16, 'rgba(255,255,255,.06)');
    txt(c, '내 물방울은?', x0 + 155, 476, '#f5f5f7', 22, 'center', 800);
    if (!S.n) { txt(c, '물방울을 합치면 보여요', x0 + 155, 570, 'rgba(255,255,255,.55)', 18, 'center', 700); return; }
    var L = 270, up = U / 36, dn = Math.min(1, vf(R) / 36);
    txt(c, '상승 기류', x0 + 20, 512, '#ffd60a', 17, 'left', 700); rr(c, x0 + 20, 520, L, 18, 8, 'rgba(255,255,255,.1)'); rr(c, x0 + 20, 520, L * up, 18, 8, '#ffd60a');
    txt(c, '떨어지는 빠르기', x0 + 20, 568, '#7cc8ff', 17, 'left', 700); rr(c, x0 + 20, 576, L, 18, 8, 'rgba(255,255,255,.1)'); rr(c, x0 + 20, 576, Math.max(4, L * dn), 18, 8, '#7cc8ff');
    var fall = vf(R) > U; txt(c, fall ? '상승 기류보다 빨라 → 떨어져요' : '상승 기류가 받쳐 → 구름에 머물러요', x0 + 155, 640, fall ? '#30d158' : '#ffd60a', 17, 'center', 800);
  }
  function draw(c) {
    c.clearRect(0, 0, W, H);
    var g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, '#1b2433'); g.addColorStop(1, '#3a4656'); c.fillStyle = g; c.fillRect(0, 0, CX1 + 10, GY);
    cloudBlob(c, CX0, CY0 - 20, CX1, CY1 + 10, 'rgba(200,210,224,.22)');
    txt(c, '따뜻한 구름 · 꼭대기까지 0 ℃보다 따뜻함', 30, 36, '#ffd2a8', 20, 'left', 800);
    updraftArrows(c, CX0 + 40, CX1 - 40, CY0 + 80, CY1 - 10, t);
    S.drops.forEach(function (d) { drop(c, d.x, d.y, d.r); });
    var m = S.me;
    if (m.y > 0) { drop(c, m.x, m.y, m.R, DROP, '#ffd60a'); if (!m.held && !m.free) { c.globalAlpha = .55 + .45 * Math.sin(t * 4); c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.beginPath(); c.arc(m.x, m.y, m.R + 14, 0, 6.2832); c.stroke(); c.globalAlpha = 1; tagBox(c, '내 물방울 · 끌어 움직여요', m.x, m.y - m.R - 26, '#ffd60a', 19); } }
    village(c, GY, 0, CX1 + 10, 0);
    S.splash.forEach(function (s) { c.strokeStyle = 'rgba(160,210,255,' + (1 - s.t / .8) + ')'; c.lineWidth = 3; c.beginPath(); c.ellipse(s.x, GY + 4, 10 + s.t * 50, 4 + s.t * 10, 0, 0, 6.2832); c.stroke(); });
    if (S.cnt) tagBox(c, '땅에 내린 빗방울 ' + S.cnt + '개', 620, GY + 46, '#bfe3ff', 18);
    txt(c, '모형 · 물방울 크기는 크게, 개수는 적게 그림', 22, 748, 'rgba(255,255,255,.7)', 16, 'left', 600);
    txt(c, '노란 화살표: 상승 기류', CX1 - 10, 36, '#ffe680', 17, 'right', 700);
    panel(c);
  }
  return {
    step: step, draw: draw,
    down: function (x, y) { var m = S.me; if (m.y > 0 && Math.hypot(x - m.x, y - m.y) < m.R + 34) { m.held = true; m.free = false; m.dx = m.x - x; m.dy = m.y - y; return true; } return false; },
    move: function (x, y) { var m = S.me; if (!m.held) return; m.x = Math.max(CX0 + 20, Math.min(CX1 - 20, x + m.dx)); m.y = Math.max(CY0 + 40, Math.min(CY1 - 10, y + m.dy)); },
    up: function () { var m = S.me; if (!m.held) return; m.held = false; m.free = true; m.vy = 0; },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: S.n }; },
    reset: reset
  };
}

/* ============================================================
   2. 차가운 구름 · 빙정 : 얼음 알갱이를 층에 놓기
   ============================================================ */
function createCold() {
  var W = 1120, H = 760, X0 = 30, X1 = 740, Y0 = 70, YA = 200, Y0C = 420, Y1 = 540, GY = 700;
  var TRAY = { x: 820, y: 120, w: 240, h: 120 };
  var S, out = [], t = 0;
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function layer(y) { return y < YA ? 'top' : (y < Y0C ? 'mid' : (y < Y1 ? 'low' : 'out')); }
  function reset() {
    S = { drops: [], ice: [], vap: [], me: { x: TRAY.x + TRAY.w / 2, y: TRAY.y + TRAY.h / 2 + 6, R: 5, iceV: 125, watV: 0, st: 'tray', vy: 0, rot: 0, tm: 0 }, n: 0, f: {}, said: {}, wait: 0 };
    for (var i = 0; i < 46; i++) S.drops.push({ x: rnd(X0 + 20, X1 - 20), y: rnd(YA + 16, Y0C - 14), r: rnd(3.8, 5.2), ph: Math.random() * 6 });
    for (i = 0; i < 26; i++) S.drops.push({ x: rnd(X0 + 20, X1 - 20), y: rnd(Y0C + 14, Y1 - 14), r: rnd(3.8, 5.2), ph: Math.random() * 6 });
    for (i = 0; i < 16; i++) S.ice.push({ x: rnd(X0 + 20, X1 - 20), y: rnd(Y0 + 30, YA - 14), r: rnd(3.5, 5), rot: Math.random() * 3 });
    for (i = 0; i < 5; i++) S.ice.push({ x: rnd(X0 + 20, X1 - 20), y: rnd(YA + 20, Y0C - 20), r: rnd(3.5, 4.5), rot: Math.random() * 3 });
  }
  reset();
  function say(k, s) { if (k && S.said[k]) return; if (k) S.said[k] = 1; out.push(s); }
  function flag(k) { if (!S.f[k]) { S.f[k] = 1; S.n = Object.keys(S.f).length; } }
  function step(dt) {
    t += dt; var m = S.me;
    S.drops.forEach(function (d) { d.ph += dt; d.x += Math.sin(d.ph * .8 + d.r) * 5 * dt; d.y += Math.cos(d.ph * .7) * 4 * dt; });
    S.ice.forEach(function (d) { d.rot += dt * .2; d.x += Math.sin(t * .6 + d.r) * 3 * dt; });
    m.rot += dt * .3;
    var V = m.iceV + m.watV; m.R = cbrt(V);
    if (m.st === 'in' || m.st === 'fall') {
      var L = layer(m.y);
      if (L === 'mid' && m.iceV > 0) {
        /* 주변 물방울에서 증발한 수증기가 얼음 알갱이에 달라붙음 */
        var near = 0;
        for (var i = S.drops.length - 1; i >= 0; i--) { var d = S.drops[i]; if (layer(d.y) !== 'mid') continue; var dist = Math.hypot(d.x - m.x, d.y - m.y); if (dist > 170) continue; near++;
          var dv = Math.min(d.r * d.r * d.r, 22 * dt); d.r = cbrt(d.r * d.r * d.r - dv); m.iceV += dv;
          if (Math.random() < dt * 5) S.vap.push({ x: d.x, y: d.y, tx: m, p: 0 });
          if (d.r < 1.3) S.drops.splice(i, 1); }
        if (near) { flag('mid'); say('mid', '얼음 알갱이 둘레의 <b>물방울이 작아지고</b>, <b>얼음 알갱이가 커져요</b>. 물방울에서 증발한 수증기가 얼음 알갱이에 달라붙기 때문이에요.'); }
        else say('far', '이 근처에는 물방울이 거의 남지 않았어요. 물방울이 많은 곳으로 옮겨 봐요.');
      } else if (L === 'top' && m.st === 'in') {
        m.iceV += 1.5 * dt; m.tm += dt; if (m.tm > 2.5) { flag('top'); say('top', '맨 위층은 <b>얼음 알갱이만</b> 있어요. 둘레에 물방울이 없어 <b>거의 자라지 않아요</b>. 아래층으로 옮겨 봐요.'); }
      } else if (L === 'low' || L === 'out') {
        /* 0 ℃보다 따뜻한 곳: 녹음 */
        if (m.iceV > 0) { var mv = Math.min(m.iceV, (m.st === 'fall' ? Math.max(700, (m.iceV + m.watV) * .9) : 120) * dt); m.iceV -= mv; m.watV += mv; if (m.st === 'in') { flag('low'); say('low', '0 ℃보다 따뜻한 층이라 얼음 알갱이가 <b>녹아요</b>. 녹으면 물방울이 돼요.'); } }
      }
      if (m.st === 'in' && L !== 'top') m.tm = 0;
      /* 커지면 떨어짐 */
      var vfall = .13 * m.R * m.R, U = 16;
      if (m.st === 'in' && vfall > U && L !== 'low') { m.st = 'fall'; m.vy = 0; say('fall', '얼음 알갱이가 커져 <b>무거워지자</b> 떨어지기 시작했어요.'); }
      if (m.st === 'fall') { m.vy += (Math.max(120, Math.min(230, vfall * 6)) - m.vy) * Math.min(1, dt * 2); m.y += m.vy * dt;
        if (m.y > GY - m.R) { flag('fell'); var r = m.iceV <= 0 ? '<b>비</b>(다 녹은 물방울)' : (m.watV > 1 ? '덜 녹은 얼음 알갱이' : '<b>눈</b>'); out.push('✓ 떨어지며 0 ℃보다 따뜻한 층을 지나 땅에는 ' + r + '로 내렸어요.'); m.st = 'done'; S.wait = 1.4; } }
      else if (m.st === 'in' && L === 'low' && m.iceV <= 0) { m.st = 'melted'; S.wait = 1.6; }
    }
    if (S.wait > 0) { S.wait -= dt; if (S.wait <= 0) { S.me = { x: TRAY.x + TRAY.w / 2, y: TRAY.y + TRAY.h / 2 + 6, R: 5, iceV: 125, watV: 0, st: 'tray', vy: 0, rot: 0, tm: 0 }; say('new', '보관함에 새 얼음 알갱이가 있어요. 다른 층에도 놓아 봐요.'); } }
    S.vap = S.vap.filter(function (v) { v.p += dt * 1.4; return v.p < 1; });
    if (S.drops.length < 50 && Math.random() < dt * 2) { var y = Math.random() < .6 ? rnd(YA + 16, Y0C - 14) : rnd(Y0C + 14, Y1 - 14), x = rnd(X0 + 20, X1 - 20); if (Math.hypot(x - m.x, y - m.y) > 220) S.drops.push({ x: x, y: y, r: 4.2, ph: 0 }); }
  }
  function draw(c) {
    c.clearRect(0, 0, W, H); var m = S.me;
    var g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, '#111a2a'); g.addColorStop(1, '#344052'); c.fillStyle = g; c.fillRect(0, 0, X1 + 20, GY);
    cloudBlob(c, X0, Y0 - 30, X1, Y1, 'rgba(200,210,224,.18)');
    c.fillStyle = 'rgba(120,180,255,.10)'; c.fillRect(X0, Y0, X1 - X0, YA - Y0); c.fillStyle = 'rgba(120,180,255,.05)'; c.fillRect(X0, YA, X1 - X0, Y0C - YA); c.fillStyle = 'rgba(255,170,90,.07)'; c.fillRect(X0, Y0C, X1 - X0, Y1 - Y0C);
    c.setLineDash([8, 6]); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(X0, YA); c.lineTo(X1, YA); c.stroke(); c.strokeStyle = '#ff9f0a'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, Y0C); c.lineTo(X1 + 20, Y0C); c.stroke(); c.setLineDash([]);
    tagBox(c, '0 ℃', X1 - 30, Y0C + 6, '#ff9f0a', 18);
    tagBox(c, '아주 차가움 · 얼음 알갱이만', X0 + 160, Y0 + 26, '#bfe3ff', 17);
    tagBox(c, '0 ℃보다 차가움 · 얼음 알갱이 + 물방울', X0 + 210, YA + 28, '#dbeeff', 17);
    tagBox(c, '0 ℃보다 따뜻함 · 물방울', X0 + 140, Y0C + 34, '#ffd2a8', 17);
    S.ice.forEach(function (d) { flake(c, d.x, d.y, d.r * 1.6, 'rgba(240,248,255,.9)', d.rot); });
    S.drops.forEach(function (d) { drop(c, d.x, d.y, d.r); });
    S.vap.forEach(function (v) { var x = v.x + (v.tx.x - v.x) * v.p, y = v.y + (v.tx.y - v.y) * v.p; dot(c, x, y, 2.2, VAP + (1 - v.p * .5) + ')'); });
    village(c, GY, 0, X1 + 20, 0);
    /* 보관함 */
    rr(c, TRAY.x, TRAY.y, TRAY.w, TRAY.h, 14, 'rgba(255,255,255,.07)'); c.setLineDash([6, 6]); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2; c.beginPath(); c.roundRect(TRAY.x, TRAY.y, TRAY.w, TRAY.h, 14); c.stroke(); c.setLineDash([]);
    txt(c, '보관함', TRAY.x + TRAY.w / 2, TRAY.y - 12, 'rgba(255,255,255,.7)', 18, 'center', 700);
    /* 내 얼음 알갱이 */
    if (m.st !== 'melted' && m.st !== 'done' || S.wait > 0) {
      var iceR = cbrt(m.iceV), Rt = m.R * 1.7;
      if (m.watV > 1) drop(c, m.x, m.y, Math.max(3, m.R * (m.iceV > 0 ? 1.25 : 1)), DROP);
      if (m.iceV > 0) flake(c, m.x, m.y, iceR * 1.9, '#ffffff', m.rot);
      c.strokeStyle = '#ffd60a'; c.lineWidth = 2.5; c.beginPath(); c.arc(m.x, m.y, Rt + 10, 0, 6.2832); c.stroke();
      if (m.st === 'tray') { c.globalAlpha = .55 + .45 * Math.sin(t * 4); tagBox(c, '끌어서 구름 속에 놓아요', TRAY.x + TRAY.w / 2, TRAY.y + TRAY.h + 40, '#ffd60a', 18); c.globalAlpha = 1; }
    }
    /* 오른쪽 크기 비교 */
    rr(c, 800, 300, 300, 300, 16, 'rgba(255,255,255,.06)'); txt(c, '내 얼음 알갱이', 950, 336, '#f5f5f7', 21, 'center', 800);
    if (m.st === 'tray' && !S.n) txt(c, '구름 속에 놓으면 보여요', 950, 460, 'rgba(255,255,255,.55)', 18, 'center', 700);
    else { var ir = cbrt(m.iceV); if (m.iceV > 0) flake(c, 950, 460, Math.min(110, ir * 6), '#ffffff', 0); else drop(c, 950, 460, Math.min(80, m.R * 4)); txt(c, m.iceV > 0 ? (m.watV > 1 ? '녹는 중' : '얼음 알갱이') : '물방울(다 녹음)', 950, 584, m.iceV > 0 ? '#dbeeff' : '#7cc8ff', 18, 'center', 800); }
    txt(c, '모형 · 크기는 크게 그림 · 수증기는 보이지 않지만 점으로 그림', 22, 748, 'rgba(255,255,255,.7)', 16, 'left', 600);
    dot(c, 820, 650, 3, VAP + '1)'); txt(c, '수증기(보이게 그림)', 832, 656, '#bfe3ff', 16, 'left', 700);
  }
  return {
    step: step, draw: draw,
    down: function (x, y) { var m = S.me; if ((m.st === 'tray' || m.st === 'in') && Math.hypot(x - m.x, y - m.y) < m.R * 1.7 + 40) { m.prev = m.st; m.st = 'drag'; m.dx = m.x - x; m.dy = m.y - y; return true; } return false; },
    move: function (x, y) { var m = S.me; if (m.st !== 'drag') return; m.x = Math.max(20, Math.min(W - 20, x + m.dx)); m.y = Math.max(20, Math.min(H - 20, y + m.dy)); },
    up: function () { var m = S.me; if (m.st !== 'drag') return; if (m.x > X0 && m.x < X1 && m.y > Y0 && m.y < Y1) { m.st = 'in'; m.tm = 0; } else { m.st = 'tray'; m.x = TRAY.x + TRAY.w / 2; m.y = TRAY.y + TRAY.h / 2 + 6; } },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: S.n }; },
    reset: reset
  };
}

/* ============================================================
   3. 0 ℃ 높이선 끌기 : 비? 눈? (마을에서 본 창밖)
   ============================================================ */
function createMelt() {
  var W = 1120, H = 760, SX1 = 740, CB = 190, GY = 660, MELT = 230;
  var S, out = [], t = 0;
  /* 창밖 입자 자리: 시드 고정 랜덤 (대각선 띠 방지, 매번 같은 분포) */
  var WV = []; (function () { var r = seed9(5137); for (var i = 0; i < 44; i++) WV.push({ a: r(), b: r(), r: r(), s: .85 + r() * .3 }); })();
  function reset() { S = { line: 300, drag: false, on: false, fl: [], acc: 0, hist: [], snow: 0, rel: -1, seen: {}, n: 0, res: '', moved: false }; }
  reset();
  function word(d) { return d >= MELT ? '땅에서 높은 곳' : (d > 34 ? '땅에서 조금 위' : '땅과 거의 같거나 더 아래'); }
  function kind(m) { return m >= 1 ? 'rain' : (m <= .15 ? 'snow' : 'mix'); }
  var NAME = { rain: '비', snow: '눈', mix: '눈과 비가 섞여' };
  function step(dt) {
    t += dt;
    if (S.on) { S.acc += dt * 5; while (S.acc >= 1) { S.acc--; S.fl.push({ x: 40 + Math.random() * (SX1 - 80), y: CB + 6, m: 0, rot: Math.random() * 3, sw: Math.random() * 6 }); } }
    S.fl = S.fl.filter(function (f) {
      var v = 80 + 150 * Math.min(1, f.m); f.y += v * dt; f.rot += dt; f.x += Math.sin(t * 1.5 + f.sw) * (1 - Math.min(1, f.m)) * 20 * dt;
      if (f.y > S.line) f.m = Math.min(1, f.m + v * dt / MELT);
      if (f.y >= GY) { var k = kind(f.m); S.hist.push([t, k]); if (k === 'snow') S.snow = Math.min(1, S.snow + .03); else if (k === 'rain') S.snow = Math.max(0, S.snow - .04); return false; }
      return true;
    });
    S.hist = S.hist.filter(function (h) { return t - h[0] < 2.2; });
    if (S.rel >= 0 && t - S.rel > 3.2 && S.hist.length > 4) {
      var c = { rain: 0, snow: 0, mix: 0 }; S.hist.forEach(function (h) { c[h[1]]++; }); var best = 'rain'; ['snow', 'mix'].forEach(function (k) { if (c[k] > c[best]) best = k; });
      S.res = best; S.rel = -1;
      if (!S.seen[best]) { S.seen[best] = 1; S.n = Object.keys(S.seen).length; }
      out.push('0 ℃ 높이: <b>' + word(GY - S.line) + '</b> → 마을에는 <b>' + NAME[best] + (best === 'mix' ? ' 내려요</b>' : (best === 'snow' ? '</b>이 내려요' : '</b>가 내려요')));
    }
  }
  function windowView(c) {
    var x0 = 790, y0 = 120, w = 310, h = 300;
    txt(c, '마을에서 본 창밖', x0 + w / 2, y0 - 18, '#f5f5f7', 21, 'center', 800);
    rr(c, x0 - 8, y0 - 8, w + 16, h + 16, 14, '#8a6a4a'); c.save(); c.beginPath(); c.roundRect(x0, y0, w, h, 8); c.clip();
    var g = c.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, '#5b6675'); g.addColorStop(1, '#7c8794'); c.fillStyle = g; c.fillRect(x0, y0, w, h);
    c.fillStyle = '#3c5a32'; c.fillRect(x0, y0 + h - 50, w, 50); if (S.snow > 0) { c.globalAlpha = S.snow; c.fillStyle = '#f4f8fb'; c.fillRect(x0, y0 + h - 50, w, 14); c.globalAlpha = 1; }
    var c0 = { rain: 0, snow: 0, mix: 0 }; S.hist.forEach(function (hh) { c0[hh[1]]++; }); var tot = S.hist.length || 1;
    for (var i = 0; i < WV.length; i++) { var q = WV[i], k = q.r < c0.rain / tot ? 'rain' : (q.r < (c0.rain + c0.mix) / tot ? 'mix' : 'snow'); if (!S.hist.length) break;
      var sp = (k === 'rain' ? 1.6 : (k === 'mix' ? 1 : .45)) * q.s, yy = y0 + ((q.b + t * sp * .5) % 1) * (h - 50), xx = x0 + 8 + q.a * (w - 16) + (k === 'snow' ? Math.sin(t * 2 + i) * 8 : 0);
      if (k === 'rain') { c.strokeStyle = 'rgba(190,225,255,.9)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx - 3, yy + 22); c.stroke(); }
      else if (k === 'snow') flake(c, xx, yy, 7, '#ffffff', t + i);
      else { dot(c, xx, yy, 5, 'rgba(235,245,255,.95)'); c.strokeStyle = 'rgba(190,225,255,.8)'; c.lineWidth = 2; c.beginPath(); c.moveTo(xx, yy + 6); c.lineTo(xx - 2, yy + 18); c.stroke(); } }
    c.restore(); c.strokeStyle = '#8a6a4a'; c.lineWidth = 8; c.beginPath(); c.moveTo(x0 + w / 2, y0); c.lineTo(x0 + w / 2, y0 + h); c.moveTo(x0, y0 + h / 2); c.lineTo(x0 + w, y0 + h / 2); c.stroke();
    if (S.res && S.rel < 0) tagBox(c, S.res === 'mix' ? '눈과 비가 섞여 내려요' : (S.res === 'rain' ? '비가 내려요' : '눈이 내려요'), x0 + w / 2, y0 + h + 52, S.res === 'rain' ? '#7cc8ff' : '#ffffff', 22);
    else if (!S.on) txt(c, '0 ℃ 높이선을 끌어 정하면 내려요', x0 + w / 2, y0 + h + 52, 'rgba(255,255,255,.6)', 18, 'center', 700);
  }
  function draw(c) {
    c.clearRect(0, 0, W, H);
    var lineY = Math.min(S.line, H - 8);
    var g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, '#1d2634'); g.addColorStop(1, '#3d4958'); c.fillStyle = g; c.fillRect(0, 0, SX1, GY);
    if (lineY < GY) { c.fillStyle = 'rgba(255,150,70,.13)'; c.fillRect(0, lineY, SX1, GY - lineY); }
    cloudBlob(c, 0, 10, SX1, CB + 10, 'rgba(200,210,224,.30)');
    pill(c, '차가운 구름 · 얼음 알갱이가 커져 떨어져요', 16, 48, '#dbeeff', 20, 'left');
    S.fl.forEach(function (f) { if (f.m >= 1) { c.strokeStyle = 'rgba(160,210,255,.95)'; c.lineWidth = 3; c.beginPath(); c.moveTo(f.x, f.y - 10); c.lineTo(f.x, f.y + 6); c.stroke(); dot(c, f.x, f.y + 6, 3.4, '#9fd4ff'); }
      else if (f.m > 0) { flake(c, f.x, f.y, 8 * (1 - f.m) + 3, 'rgba(255,255,255,.95)', f.rot); dot(c, f.x, f.y + 3, 2 + 3 * f.m, 'rgba(140,200,255,.9)'); }
      else flake(c, f.x, f.y, 8, '#ffffff', f.rot); });
    village(c, GY, 0, SX1, S.snow);
    /* 0 ℃ 높이선 */
    c.setLineDash([12, 8]); c.strokeStyle = '#ff9f0a'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, lineY); c.lineTo(SX1, lineY); c.stroke(); c.setLineDash([]);
    rr(c, 12, lineY - 26, 112, 52, 14, '#ff9f0a'); txt(c, '0 ℃ ↕', 68, lineY + 9, '#1d1d1f', 24, 'center', 900);
    if (!S.moved) { c.globalAlpha = .55 + .45 * Math.sin(t * 4); arrow(c, 160, lineY - 10, 160, lineY - 70, '#ffd60a', 5); arrow(c, 160, lineY + 10, 160, lineY + 70, '#ffd60a', 5); c.globalAlpha = 1; tagBox(c, '끌어서 높이를 정해요', 300, lineY - 40, '#ffd60a', 19); }
    if (lineY < GY - 30) { pill(c, '0 ℃보다 차가움', SX1 - 12, lineY - 12, '#bfe3ff', 18, 'right'); pill(c, '0 ℃보다 따뜻함', SX1 - 12, lineY + 32, '#ffd2a8', 18, 'right'); }
    else pill(c, '땅 근처까지 0 ℃보다 차가움', SX1 - 12, GY + 50, '#bfe3ff', 18, 'right');
    txt(c, '모형 · 높이·크기는 실제 비율 아님', 22, 748, 'rgba(255,255,255,.7)', 16, 'left', 600);
    windowView(c);
  }
  return {
    step: step, draw: draw,
    down: function (x, y) { if (x < SX1 && Math.abs(y - Math.min(S.line, H - 8)) < 44) { S.drag = true; return true; } return false; },
    move: function (x, y) { if (!S.drag) return; S.line = Math.max(CB + 30, Math.min(GY + 40, y)); S.moved = true; S.res = ''; },
    up: function () { if (!S.drag) return; S.drag = false; S.on = true; S.rel = t; S.res = ''; },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: S.n }; },
    reset: reset
  };
}

/* ============================================================
   4. 순서 카드 : 병합설 3칸 · 빙정설 4칸
   ============================================================ */
var ORD = [
  { tr: 0, k: 0, s: '크고 작은 물방울이 섞여 있다' },
  { tr: 0, k: 1, s: '물방울끼리 부딪쳐 합쳐진다' },
  { tr: 0, k: 2, s: '커진 물방울이 떨어져 비가 된다' },
  { tr: 1, k: 0, s: '0 ℃보다 차가운 곳에 얼음 알갱이와 물방울이 함께 있다' },
  { tr: 1, k: 1, s: '물방울에서 증발한 수증기가 얼음 알갱이에 붙는다' },
  { tr: 1, k: 2, s: '얼음 알갱이가 커져 무거워지면 떨어진다' },
  { tr: 1, k: 3, s: '떨어지다 녹으면 비, 녹지 않으면 눈' }
];
var ORD_HINT = [
  ['먼저 구름 속에 무엇이 있는지부터 시작해요.', '합쳐지려면 먼저 물방울이 부딪쳐야 해요.', '마지막은 땅으로 떨어지는 장면이에요.'],
  ['차가운 구름에서는 얼음 알갱이와 물방울이 함께 있는 것부터예요.', '얼음 알갱이가 자라려면 무엇이 달라붙어야 할까요?', '커지는 것이 먼저, 떨어지는 것은 그다음이에요.', '마지막은 땅에 닿을 때 무엇이 되는지예요.']
];
function createOrder() {
  var W = 1120, H = 760, CW = 250, CH = 112;
  var TR = [{ name: '따뜻한 구름 · 병합설', y: 70, n: 3, x0: 150 }, { name: '차가운 구름 · 빙정설', y: 260, n: 4, x0: 20 }];
  var S, out = [], t = 0;
  function slot(tr, k) { var T = TR[tr]; return [T.x0 + CW / 2 + k * (CW + 26), T.y + 40 + CH / 2]; }
  function home(i) { var r = Math.floor(i / 4), c = i % 4; return [20 + CW / 2 + c * (CW + 26) + (r ? (CW + 26) / 2 : 0), 470 + CH / 2 + r * (CH + 20)]; }
  function reset() {
    var idx = ORD.map(function (_, i) { return i; }); for (var i = idx.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = idx[i]; idx[i] = idx[j]; idx[j] = x; }
    if (idx.every(function (v, i) { return v === i; })) idx.reverse();
    S = { cards: idx.map(function (o, p) { var h = home(p); return { o: o, p: p, x: h[0], y: h[1], at: null, sh: 0 }; }), drag: -1, n: 0, tries: 0, done: false };
  }
  reset();
  function filled(tr, k) { for (var i = 0; i < S.cards.length; i++) { var a = S.cards[i].at; if (a && a[0] === tr && a[1] === k) return true; } return false; }
  function card(c, x, y, s, st) {
    c.save(); if (st !== 'set') { c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 12; }
    rr(c, x - CW / 2, y - CH / 2, CW, CH, 14, st === 'set' ? 'rgba(48,209,88,.9)' : (st === 'drag' ? '#fff6c0' : '#f5f5f7')); c.restore();
    c.font = '700 19px ' + F; var lines = [], cur = ''; s.split('').forEach(function (ch) { var tt = cur + ch; if (c.measureText(tt).width > CW - 24 && cur) { lines.push(cur); cur = ch === ' ' ? '' : ch; } else cur = tt; }); if (cur) lines.push(cur);
    var lh = 25, y0 = y - (lines.length - 1) * lh / 2 + 7; lines.forEach(function (l, i) { txt(c, l, x, y0 + i * lh, st === 'set' ? '#04210d' : '#1d1d1f', 19, 'center', 800); });
  }
  function draw(c) {
    c.clearRect(0, 0, W, H); c.fillStyle = '#0c1522'; c.fillRect(0, 0, W, H);
    TR.forEach(function (T, tr) {
      txt(c, T.name, T.x0, T.y + 22, tr ? '#dbeeff' : '#ffd2a8', 22, 'left', 800);
      for (var k = 0; k < T.n; k++) { var p = slot(tr, k);
        if (!filled(tr, k)) { var hl = S.drag >= 0 && Math.hypot(S.cards[S.drag].x - p[0], S.cards[S.drag].y - p[1]) < 100; rr(c, p[0] - CW / 2, p[1] - CH / 2, CW, CH, 14, hl ? 'rgba(255,214,10,.25)' : 'rgba(255,255,255,.07)'); c.setLineDash([6, 5]); c.strokeStyle = hl ? '#ffd60a' : 'rgba(255,255,255,.45)'; c.lineWidth = 2; c.beginPath(); c.roundRect(p[0] - CW / 2, p[1] - CH / 2, CW, CH, 14); c.stroke(); c.setLineDash([]); txt(c, (k + 1) + '', p[0], p[1] + 14, 'rgba(255,255,255,.45)', 40, 'center', 900); }
        if (k < T.n - 1) arrow(c, p[0] + CW / 2 + 2, p[1], p[0] + CW / 2 + 24, p[1], 'rgba(255,255,255,.55)', 4); }
    });
    txt(c, '카드 (끌어서 순서대로 놓아요)', 20, 452, '#c8d2dc', 19, 'left', 700);
    S.cards.forEach(function (cd, i) { if (i === S.drag) return; var x = cd.x + (cd.sh > 0 ? Math.sin(t * 60) * 8 * cd.sh : 0); card(c, x, cd.y, ORD[cd.o].s, cd.at ? 'set' : ''); });
    if (S.drag >= 0) { var d = S.cards[S.drag]; card(c, d.x, d.y, ORD[d.o].s, 'drag'); }
    if (S.done) tagBox(c, '모두 맞게 놓았어요!', 940, 452, '#30d158', 22);
  }
  return {
    step: function (dt) { t += dt; S.cards.forEach(function (cd) { if (cd.sh > 0) cd.sh = Math.max(0, cd.sh - dt * 2); }); },
    draw: draw,
    down: function (x, y) { for (var i = S.cards.length - 1; i >= 0; i--) { var cd = S.cards[i]; if (!cd.at && Math.abs(x - cd.x) < CW / 2 && Math.abs(y - cd.y) < CH / 2) { S.drag = i; S.dx = cd.x - x; S.dy = cd.y - y; return true; } } return false; },
    move: function (x, y) { if (S.drag < 0) return; var cd = S.cards[S.drag]; cd.x = Math.max(CW / 2, Math.min(W - CW / 2, x + S.dx)); cd.y = Math.max(CH / 2, Math.min(H - CH / 2, y + S.dy)); },
    up: function () {
      if (S.drag < 0) return; var i = S.drag, cd = S.cards[i], O = ORD[cd.o]; S.drag = -1;
      var best = null, bd = 110; TR.forEach(function (T, tr) { for (var k = 0; k < T.n; k++) { var p = slot(tr, k), d = Math.hypot(cd.x - p[0], cd.y - p[1]); if (d < bd && !filled(tr, k)) { bd = d; best = [tr, k]; } } });
      var h = home(cd.p); if (!best) { cd.x = h[0]; cd.y = h[1]; return; }
      S.tries++;
      if (best[0] === O.tr && best[1] === O.k) { cd.at = best; var p = slot(best[0], best[1]); cd.x = p[0]; cd.y = p[1]; S.n++; out.push('✓ ' + TR[best[0]].name.split(' · ')[1] + ' ' + (best[1] + 1) + '번: ' + O.s);
        if (S.n >= ORD.length && !S.done) { S.done = true; out.push('두 과정을 모두 순서대로 놓았어요. (시도 ' + S.tries + '번)'); } }
      else { cd.x = h[0]; cd.y = h[1]; cd.sh = 1; out.push('다시 · ' + (best[0] !== O.tr ? '이 카드는 「' + TR[O.tr].name + '」 쪽이에요.' : '힌트: ' + ORD_HINT[best[0]][best[1]])); }
    },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: S.n }; },
    reset: reset
  };
}

/* ============================================================
   5. 도전 · 우박 : 상승 기류 세기를 끌어 바꾸기
   ============================================================ */
function createHail() {
  var W = 1120, H = 760, X0 = 90, X1 = 690, CT = 60, Z0 = 360, CB = 520, GY = 700, COL0 = 300, COL1 = 480, TOPY = 110, RE = 470;
  var S, out = [], t = 0;
  function reset() { S = { s: .5, drag: false, set: false, p: null, wait: 0, n: 0, seen: {}, cnt: 0, trail: [], ground: [] }; }
  reset();
  function U() { return 70 + 280 * S.s; }
  function vf(R) { return 2 * R * R; }
  function word() { return S.s < .25 ? '약한' : (S.s < .65 ? '보통' : '강한'); }
  function spawn() { S.p = { x: (COL0 + COL1) / 2, y: CB - 20, iceV: 64, watV: 0, ph: 'up', loops: 0, rings: [], vy: 0 }; S.trail = []; }
  function step(dt) {
    t += dt; var p = S.p;
    if (!p && S.set) { S.wait -= dt; if (S.wait <= 0) spawn(); return; }
    if (!p) return;
    var R = cbrt(p.iceV + p.watV), cold = p.y < Z0 && p.y > CT;
    if (cold && p.ph !== 'out') { var before = p.iceV; p.iceV += 240 * dt; if (Math.floor(before / 400) !== Math.floor(p.iceV / 400)) p.rings.push(cbrt(before)); }
    if (p.ph === 'up') { var v = Math.max(160, (U() - vf(R)) * 2); p.y -= v * dt; p.x += ((COL0 + COL1) / 2 - p.x) * dt; if (p.y < TOPY) { p.ph = 'side'; } }
    else if (p.ph === 'side') { p.x += 360 * dt; p.y += 30 * dt; if (p.x > COL1 + 70) p.ph = 'down'; }
    else if (p.ph === 'down') { p.y += (300 + vf(R) * .6) * dt; if (p.y > RE) { p.ph = 'back'; } }
    else if (p.ph === 'back') { p.x -= 360 * dt; if (p.x < (COL0 + COL1) / 2 + 40) { if (U() > vf(R) * 1.05) { p.ph = 'up'; p.loops++; } else p.ph = 'out'; } }
    else if (p.ph === 'out') { p.vy += (150 + vf(R) * .7 - p.vy) * Math.min(1, dt * 2); p.y += p.vy * dt;
      if (p.y > Z0 && p.iceV > 0) { var mv = Math.min(p.iceV, 900 * dt); p.iceV -= mv; p.watV += mv; }
      if (p.y > GY - 6) { var hail = p.iceV > 0, k = hail ? 'hail' : 'rain'; if (!S.seen[k]) { S.seen[k] = 1; S.n = Object.keys(S.seen).length; }
        S.ground.push({ x: p.x, R: R, hail: hail, t: 0 }); if (S.ground.length > 8) S.ground.shift(); S.cnt++;
        out.push(word() + ' 상승 기류 · 구름 속을 <b>' + (p.loops + 1) + '번</b> 오르내림 → ' + (hail ? '<b>' + (R > 11 ? '큰 ' : '작은 ') + '우박</b> (녹기 전에 땅에 닿음)' : '다 녹아 <b>비</b>'));
        S.p = null; S.wait = 1.2; return; } }
    var lt = S.trail[S.trail.length - 1]; if (!lt || Math.hypot(lt[0] - p.x, lt[1] - p.y) > 8) S.trail.push([p.x, p.y]); if (S.trail.length > 200) S.trail.shift();
  }
  function draw(c) {
    c.clearRect(0, 0, W, H);
    var g = c.createLinearGradient(0, 0, 0, GY); g.addColorStop(0, '#141c2a'); g.addColorStop(1, '#3a4656'); c.fillStyle = g; c.fillRect(0, 0, X1 + 60, GY);
    c.fillStyle = 'rgba(200,210,224,.2)'; c.beginPath(); c.moveTo(X0, CB); c.lineTo(X0 + 40, CT + 60); c.quadraticCurveTo(X0 + 60, CT - 10, 240, CT); c.lineTo(560, CT); c.quadraticCurveTo(X1 + 10, CT - 10, X1 - 20, CT + 60); c.lineTo(X1, CB); c.closePath(); c.fill();
    c.setLineDash([10, 7]); c.strokeStyle = '#ff9f0a'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, Z0); c.lineTo(X1 + 60, Z0); c.stroke(); c.setLineDash([]); tagBox(c, '0 ℃', X1 + 10, Z0 + 6, '#ff9f0a', 18);
    txt(c, '0 ℃보다 차가움 · 얼음 알갱이 + 물방울', 100, CT + 90, '#dbeeff', 17, 'left', 700); txt(c, '0 ℃보다 따뜻함', 100, Z0 + 34, '#ffd2a8', 17, 'left', 700);
    /* 상승 기류 기둥 */
    c.fillStyle = 'rgba(255,214,10,' + (.05 + .12 * S.s) + ')'; c.fillRect(COL0, TOPY, COL1 - COL0, CB + 60 - TOPY);
    for (var i = 0; i < 3; i++) { var x = COL0 + (i + .5) * (COL1 - COL0) / 3, pp = (t * (.2 + .6 * S.s) + i * .33) % 1, y = CB + 40 - pp * (CB + 40 - TOPY); c.globalAlpha = .3 + .5 * S.s; arrow(c, x, y + 30 + 30 * S.s, x, y, '#ffd60a', 3 + 4 * S.s); c.globalAlpha = 1; }
    /* 손잡이: 상승 기류 세기 */
    var hx = (COL0 + COL1) / 2, hy0 = CB + 150, len = 40 + 130 * S.s;
    arrow(c, hx, hy0, hx, hy0 - len, '#ffd60a', 10 + 8 * S.s); rr(c, hx - 46, hy0 - len - 20, 92, 40, 12, '#ffd60a'); txt(c, '↕ 세기', hx, hy0 - len + 8, '#1d1d1f', 20, 'center', 900);
    tagBox(c, '상승 기류: ' + word(), hx + 150, hy0 - 30, '#ffe680', 19);
    if (!S.set) { c.globalAlpha = .55 + .45 * Math.sin(t * 4); tagBox(c, '노란 손잡이를 위아래로 끌어 세기를 정해요', hx, hy0 - len - 44, '#ffd60a', 18); c.globalAlpha = 1; }
    /* 길 · 알갱이 */
    c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 2; c.beginPath(); S.trail.forEach(function (q, i) { if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.stroke();
    var p = S.p; if (p) { var R = cbrt(p.iceV + p.watV), ir = cbrt(p.iceV), k = 1.6;
      if (p.watV > 1) dot(c, p.x, p.y, R * k, 'rgba(124,200,255,.95)'); if (p.iceV > 0) { dot(c, p.x, p.y, ir * k, '#eef6ff'); p.rings.forEach(function (rg) { c.strokeStyle = 'rgba(150,180,210,.8)'; c.lineWidth = 1.5; c.beginPath(); c.arc(p.x, p.y, rg * k, 0, 6.2832); c.stroke(); }); }
    }
    village(c, GY, 0, X1 + 60, 0);
    S.ground.forEach(function (q, i) { var x = 40 + i * 78; if (q.hail) { dot(c, x, GY + 22, Math.min(22, q.R * 1.6), '#eef6ff'); txt(c, '우박', x, GY + 48, '#fff', 14, 'center', 800); } else { dot(c, x, GY + 22, 6, '#7cc8ff'); txt(c, '비', x, GY + 48, '#bfe3ff', 14, 'center', 800); } });
    rr(c, 790, 80, 310, 300, 16, 'rgba(255,255,255,.06)'); txt(c, '도전 · 우박', 945, 118, '#f5f5f7', 22, 'center', 800);
    wrap(c, '얼음 알갱이가 상승 기류를 타고 0 ℃보다 차가운 층을 오르내릴 때마다 0 ℃보다 차가운 물방울이 부딪쳐 얼어붙어 커져요.', 945, 160, 270, 18, '#dbeeff', 26, 700);
    wrap(c, '상승 기류가 받치지 못할 만큼 무거워지면 떨어져요.', 945, 290, 270, 18, '#ffe680', 26, 700);
    if (S.p) txt(c, '지금 알갱이: ' + (S.p.loops + 1) + '번째 오르내림', 945, 362, '#ffffff', 18, 'center', 800);
    txt(c, '모형 · 크기·빠르기는 실제 비율 아님', 22, 30, 'rgba(255,255,255,.7)', 16, 'left', 600);
  }
  return {
    step: step, draw: draw,
    down: function (x, y) { var hx = (COL0 + COL1) / 2, hy0 = CB + 150, len = 40 + 130 * S.s; if (Math.abs(x - hx) < 80 && y > hy0 - len - 50 && y < hy0 + 20) { S.drag = true; return true; } return false; },
    move: function (x, y) { if (!S.drag) return; var hy0 = CB + 150; S.s = Math.max(0, Math.min(1, (hy0 - y - 40) / 130)); },
    up: function () { if (!S.drag) return; S.drag = false; if (!S.set) { S.set = true; S.wait = .2; } },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: S.n }; },
    reset: reset
  };
}

window.WX9 = { createWarm: createWarm, createCold: createCold, createMelt: createMelt, createOrder: createOrder, createHail: createHail, drop: drop, flake: flake };
})();
