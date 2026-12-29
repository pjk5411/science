/* 날씨와 기후 변화 5차시 「대기 대순환과 위도별 바람」 실험 core (교사 화면 · 학생 태블릿 공용, 전역 WX5)
   - createSail : 범선을 남북으로 끌어 위도를 고르면 그 위도의 바람이 배를 민다 (바람 띠는 실험 뒤 [바람 띠 보기])
   - createCell : 대기 속에 연기를 놓아 공기가 도는 길 따라가기 (opt.toggle: 도전용 [자전 끄기] 단추)
   - createVane : 북위 40° 바다의 하루하루 바람을 30일 모으기 (꾸민 예시 자료)
   - createSpin : 도전 · 회전판에서 공 굴리기 (회전판 밖에서 본 모습 / 회전판 위에서 본 모습)
   과학 약속: 바람 이름은 「불어오는 방향」. 지표 바람은 1년 평균으로 본 이상화한 모형
   (북반구: 0~30° 무역풍(북동풍), 30~60° 편서풍(서풍 계열), 60~90° 극동풍). 0°·30°·60° 부근은 바람이 약함.
   대기 두께 · 배 속력 · 회전 속도는 과장. 바다와 땅 모양은 간단히 그린 그림(실제 지도 아님).
   공통 틀: step(dt) · draw(c) · down(x,y) · move(x,y) · up() · take() · info() · reset() · 캔버스 1120×760
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
var F = 'Pretendard Variable, Pretendard, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 24) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function rr(c, x, y, w, h, r, fill) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } }
function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
function arrow(c, x1, y1, x2, y2, col, w) { w = w || 4; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.fill(); }
function tagBox(c, s, x, y, col, px, bg, al) { px = px || 20; c.font = '700 ' + px + 'px ' + F; var w = c.measureText(s).width + 22, x0 = al === 'left' ? x : al === 'right' ? x - w : x - w / 2; rr(c, x0, y - px * 1.05, w, px * 1.55, 9, bg || 'rgba(10,14,22,.82)'); txt(c, s, x0 + w / 2, y, col, px); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function sm(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
function btn(c, b, s, on) { rr(c, b.x, b.y, b.w, b.h, 14, on ? '#0a84ff' : 'rgba(10,132,255,.22)'); c.strokeStyle = '#0a84ff'; c.lineWidth = 2; c.stroke(); txt(c, s, b.x + b.w / 2, b.y + b.h / 2 + 8, '#fff', 22, 'center', 800); }
function hit(b, x, y) { return b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }

/* ---------- 지표 바람 (1년 평균, 이상화) : 공기가 가는 방향 [동쪽 +, 북쪽 +], 크기 0~1 ---------- */
function wind(lat) {
  var a = Math.abs(lat), s = lat >= 0 ? 1 : -1, e, n, k;
  if (a < 30) { e = -1; n = -0.45 * s; k = sm(a / 7) * sm((30 - a) / 5); }          /* 무역풍: 서쪽 + 적도 쪽으로 */
  else if (a < 60) { e = 1; n = 0.35 * s; k = sm((a - 30) / 5) * sm((60 - a) / 5); } /* 편서풍: 동쪽 + 극 쪽으로 */
  else { e = -0.9; n = -0.35 * s; k = sm((a - 60) / 5) * sm((90 - a) / 10); }       /* 극동풍: 서쪽 + 적도 쪽으로 */
  return [e * k, n * k];
}
var DIR8 = ['북', '북동', '동', '남동', '남', '남서', '서', '북서'];
/* 방향 [동, 북] → 8방위 이름 */
function dirName(e, n) { var a = Math.atan2(e, n) * 180 / Math.PI; return DIR8[((Math.round(a / 45) % 8) + 8) % 8]; }
function beltName(lat) { var a = Math.abs(lat); return a < 30 ? '무역풍' : a < 60 ? '편서풍' : '극동풍'; }
function latName(l) { var a = Math.round(Math.abs(l) / 5) * 5; return a === 0 ? '적도 부근' : (l >= 0 ? '북위' : '남위') + ' 약 ' + a + '°'; }

/* ---------- 대서양을 닮게 간단히 그린 바다 (실제 지도 아님) : 위도 0~70° ---------- */
var LAT0Y = 712, PXD = 9.6;
function Ylat(l) { return LAT0Y - l * PXD; }
function latY(y) { return (LAT0Y - y) / PXD; }
var CL = [[-3, 175], [6, 140], [12, 150], [17, 205], [22, 215], [27, 185], [32, 160], [38, 150], [43, 190], [48, 230], [53, 190], [58, 150], [64, 130], [75, 170]];
var CR = [[-3, 990], [4, 950], [8, 905], [14, 885], [20, 905], [26, 935], [31, 955], [36, 975], [41, 960], [46, 985], [51, 1005], [57, 975], [63, 1000], [75, 1010]];
function interp(T, l) { for (var i = 0; i < T.length - 1; i++) if (l <= T[i + 1][0]) { var u = (l - T[i][0]) / (T[i + 1][0] - T[i][0]); return T[i][1] + (T[i + 1][1] - T[i][1]) * u; } return T[T.length - 1][1]; }
function xL(l) { return interp(CL, clamp(l, -3, 75)); }
function xR(l) { return interp(CR, clamp(l, -3, 75)); }
var _mapBg = {};
function seeded(n) { var s = n * 9301 + 49297; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
function landPath(c, side, W, H) { var la; c.beginPath();
  if (side === 0) { c.moveTo(0, H); for (la = -3; la <= 75; la += 1) c.lineTo(xL(la), Ylat(la)); c.lineTo(0, 0); }
  else { c.moveTo(W, H); for (la = -3; la <= 75; la += 1) c.lineTo(xR(la), Ylat(la)); c.lineTo(W, 0); }
  c.closePath(); }
/* 바다·땅 배경은 한 번만 그려 두고 재사용 */
function mapBg(W, H) {
  var k = W + 'x' + H; if (_mapBg[k]) return _mapBg[k];
  var cv = document.createElement('canvas'); cv.width = W; cv.height = H; var c = cv.getContext('2d'), r = seeded(7), i, x, y, la;
  /* 바다: 깊이 색 + 바다 결 */
  var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#12365a'); g.addColorStop(.55, '#1a5683'); g.addColorStop(1, '#2377a3'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  var rg = c.createRadialGradient(W / 2, H * .45, 40, W / 2, H * .45, W * .7); rg.addColorStop(0, 'rgba(120,200,255,.10)'); rg.addColorStop(1, 'rgba(0,0,0,.18)'); c.fillStyle = rg; c.fillRect(0, 0, W, H);
  c.strokeStyle = 'rgba(190,230,255,.13)'; c.lineWidth = 2; c.lineCap = 'round';
  for (i = 0; i < 150; i++) { x = 150 + r() * (W - 300); y = r() * H; var wl = 18 + r() * 26; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + wl / 2, y - 6, x + wl, y); c.stroke(); }
  /* 땅 두 쪽: 얕은 바다띠 → 해안선 → 땅 색 → 숲·산 무늬 */
  [0, 1].forEach(function (side) {
    var X = side ? xR : xL;
    c.save(); landPath(c, side, W, H); c.clip();
    var lg = c.createLinearGradient(side ? W : 0, 0, side ? W - 330 : 330, 0); lg.addColorStop(0, '#46662f'); lg.addColorStop(.6, '#628445'); lg.addColorStop(1, '#7f9b55'); c.fillStyle = lg; c.fillRect(0, 0, W, H);
    for (i = 0; i < 170; i++) { la = r() * 76 - 3; var off = r() * 200 + 12; x = side ? X(la) + off : X(la) - off; y = Ylat(la) + (r() - .5) * 20;
      c.fillStyle = r() < .5 ? 'rgba(30,70,30,.35)' : 'rgba(150,185,90,.28)'; c.beginPath(); c.ellipse(x, y, 8 + r() * 12, 5 + r() * 8, 0, 0, 6.2832); c.fill(); }
    for (i = 0; i < 26; i++) { la = r() * 70; var o2 = 60 + r() * 170; x = side ? X(la) + o2 : X(la) - o2; y = Ylat(la);
      c.fillStyle = 'rgba(110,95,70,.55)'; c.beginPath(); c.moveTo(x - 18, y + 9); c.lineTo(x, y - 17); c.lineTo(x + 18, y + 9); c.closePath(); c.fill();
      c.fillStyle = 'rgba(245,245,235,.55)'; c.beginPath(); c.moveTo(x - 5, y - 8); c.lineTo(x, y - 17); c.lineTo(x + 5, y - 8); c.closePath(); c.fill(); }
    c.restore();
    /* 얕은 바다 + 거품 선 */
    c.save(); c.beginPath(); c.rect(0, 0, W, H); landPath(c, side, W, H); c.clip('evenodd');
    c.strokeStyle = 'rgba(120,225,235,.30)'; c.lineWidth = 26; c.lineJoin = 'round'; c.beginPath(); for (la = -3; la <= 75; la += 1) { if (la === -3) c.moveTo(X(la), Ylat(la)); else c.lineTo(X(la), Ylat(la)); } c.stroke();
    c.restore();
    c.strokeStyle = 'rgba(240,250,235,.75)'; c.lineWidth = 3; c.beginPath(); for (la = -3; la <= 75; la += 1) { if (la === -3) c.moveTo(X(la), Ylat(la)); else c.lineTo(X(la), Ylat(la)); } c.stroke();
  });
  _mapBg[k] = cv; return cv;
}
function drawMap(c, W, H, o) {
  o = o || {};
  c.drawImage(mapBg(W, H), 0, 0);
  /* 위도선 */
  c.setLineDash([6, 8]); c.lineWidth = 1.5;
  for (var l = 0; l <= 70; l += 10) { var y = Ylat(l); c.strokeStyle = l === 0 ? 'rgba(255,214,10,.55)' : 'rgba(255,255,255,.22)'; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  c.setLineDash([]);
  /* 위도 이름 (왼쪽 땅 위) — 무늬 위에서도 읽히게 그림자 */
  c.shadowColor = 'rgba(0,0,0,.85)'; c.shadowBlur = 5;
  for (l = 0; l <= 70; l += 10) txt(c, l === 0 ? '적도' : '북위 ' + l + '°', 10, Ylat(l) + 7, l === 0 ? '#ffd60a' : 'rgba(255,255,255,.85)', 18, 'left', 800);
  if (!o.noNames) {
    txt(c, '아메리카', 70, Ylat(44), '#f4f1de', 22, 'center', 900);
    txt(c, '유럽', W - 60, Ylat(47), '#f4f1de', 22, 'center', 900);
    txt(c, '아프리카', W - 62, Ylat(16), '#f4f1de', 22, 'center', 900);
  }
  c.shadowBlur = 0; c.shadowColor = 'transparent';
  /* 방위 */
  var cx = W - 58, cy = 62; dot(c, cx, cy, 28, 'rgba(10,14,22,.7)'); arrow(c, cx, cy + 18, cx, cy - 20, '#fff', 3); txt(c, '북', cx, cy - 32, '#fff', 16, 'center', 900);
}
/* 범선 (x,y 가 물에 닿는 점). fl: 깃발 방향 [화면 dx, dy] (바람이 가는 쪽) */
function drawShip(c, x, y, k, fl, hl) {
  k = k || 1; c.save(); c.translate(x, y); c.scale(k, k);
  if (hl) { dot(c, 0, -30, 58, 'rgba(255,214,10,.18)'); }
  /* 물결과 그림자 */
  c.fillStyle = 'rgba(0,20,40,.28)'; c.beginPath(); c.ellipse(0, 12, 44, 8, 0, 0, 6.2832); c.fill();
  c.strokeStyle = 'rgba(235,248,255,.65)'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(-46, 10); c.quadraticCurveTo(-36, 5, -26, 10); c.moveTo(26, 10); c.quadraticCurveTo(36, 5, 46, 10); c.stroke();
  /* 선체: 널빤지 무늬 */
  var hg = c.createLinearGradient(0, -8, 0, 12); hg.addColorStop(0, '#a56a32'); hg.addColorStop(1, '#6d4219');
  c.fillStyle = hg; c.beginPath(); c.moveTo(-38, -8); c.quadraticCurveTo(-36, 8, -22, 12); c.lineTo(22, 12); c.quadraticCurveTo(36, 8, 38, -8); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(40,22,8,.55)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-35, -2); c.lineTo(35, -2); c.moveTo(-30, 5); c.lineTo(30, 5); c.stroke();
  c.fillStyle = '#e8d6a8'; c.fillRect(-38, -10, 76, 4);
  /* 돛대 · 돛(바람을 받아 볼록) */
  c.strokeStyle = '#4a3016'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -8); c.lineTo(0, -68); c.stroke();
  var sg = c.createLinearGradient(-26, 0, 28, 0); sg.addColorStop(0, '#d9d4c4'); sg.addColorStop(.5, '#fbf8ee'); sg.addColorStop(1, '#e7e1d0');
  c.fillStyle = sg; c.beginPath(); c.moveTo(3, -62); c.quadraticCurveTo(32, -40, 3, -14); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-3, -58); c.quadraticCurveTo(-26, -38, -3, -16); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(120,110,90,.55)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(3, -48); c.quadraticCurveTo(18, -42, 3, -38); c.moveTo(3, -30); c.quadraticCurveTo(20, -26, 3, -22); c.stroke();
  if (fl) { var L = Math.hypot(fl[0], fl[1]); if (L > .05) { var ux = fl[0] / L, uy = fl[1] / L, len = 14 + 22 * Math.min(1, L);
    c.fillStyle = '#ff453a'; c.beginPath(); c.moveTo(0, -68); c.lineTo(ux * len - uy * 5, -68 + uy * len + ux * 5); c.lineTo(ux * len * .9 + uy * 5, -68 + uy * len * .9 - ux * 5); c.closePath(); c.fill(); }
    else { c.fillStyle = '#ff453a'; c.fillRect(-2, -68, 5, 14); } }
  c.restore();
}
/* 바람 띠 (정답) : 반투명 띠 + 비스듬한 화살표 + 이름 */
function drawBelts(c, W, t, alpha) {
  c.globalAlpha = alpha == null ? 1 : alpha;
  var B = [[0, 30, 'rgba(255,159,10,.10)'], [30, 60, 'rgba(48,209,88,.10)'], [60, 70, 'rgba(100,210,255,.10)']];
  B.forEach(function (b) { c.fillStyle = b[2]; c.fillRect(0, Ylat(b[1]), W, Ylat(b[0]) - Ylat(b[1])); });
  [[6, 13, 20, 25], [36, 43, 50, 55], [65]].forEach(function (L, bi) {
    var col = ['#ffb340', '#5be37d', '#7fd6ff'][bi];
    L.forEach(function (l, j) { var w = wind(l), m = Math.hypot(w[0], w[1]); if (m < .2) return;
      for (var x = 240 + (j % 2) * 70; x < 900; x += 150) { var y = Ylat(l), ux = w[0] / m, uy = -w[1] / m, ph = ((t || 0) * .6 + x * .003) % 1;
        var x0 = x + ux * 18 * ph, y0 = y + uy * 18 * ph; arrow(c, x0 - ux * 26, y0 - uy * 26, x0 + ux * 26, y0 + uy * 26, col, 4); } });
  });
  c.setLineDash([12, 8]); c.lineWidth = 2.5; c.strokeStyle = 'rgba(255,255,255,.7)';
  [30, 60].forEach(function (l) { c.beginPath(); c.moveTo(0, Ylat(l)); c.lineTo(W, Ylat(l)); c.stroke(); }); c.setLineDash([]);
  tagBox(c, '무역풍 (북동쪽에서 불어오는 바람)', 560, Ylat(16) + 8, '#ffcf70', 21);
  tagBox(c, '편서풍 (서쪽에서 불어오는 바람)', 560, Ylat(46) + 8, '#8ff0a4', 21);
  tagBox(c, '극동풍', 560, Ylat(66) + 8, '#a8e4ff', 21);
  [[0, '적도 부근: 바람 약함'], [30, '30° 부근: 바람 약함'], [60, '60° 부근: 바람 약함']].forEach(function (a) { tagBox(c, a[1], 560, Ylat(a[0]) + (a[0] === 0 ? -8 : 7), '#e5e5ea', 16, 'rgba(10,14,22,.65)'); });
  c.globalAlpha = 1;
}

/* ============================================================
   1. 바람 타고 항해 : 배를 남북으로 끌어 위도를 고른다. 동서로는 바람이 민다
   ============================================================ */
function createSail() {
  var W = 1120, H = 760, out = [], S, t = 0;
  var SPX = 74, SPL = 0.75, RB = { x: 860, y: 676, w: 230, h: 56 };
  var PORT = 38;
  function reset() { S = { x: xR(PORT) - 30, lat: PORT, drag: null, started: false, seg: null, trail: [], reached: false, back: false, logs: 0, reveal: false, coast: null, belts: {}, ever: false }; }
  reset();
  function water(lat, x) { return clamp(x, xL(lat) + 30, xR(lat) - 30); }
  function logSeg() {
    var sg = S.seg, w = wind(sg.lat), m = Math.hypot(w[0], w[1]), ln = latName(sg.lat), s;
    if (m < .3) s = ln + ' · 바람이 거의 없어 배가 <b>멈춰</b> 있어요.';
    else { s = ln + ' · 바람이 <b>' + dirName(-w[0], -w[1]) + '쪽</b>에서 불어와 배가 <b>' + dirName(w[0], w[1]) + '쪽</b>으로 가요.';
      if (S.coast && sg.moved < 30) s += ' 해안에 막혀 더 못 가요.'; S.belts[beltName(sg.lat)] = 1; }
    out.push(s); S.logs++; sg.logged = true;
  }
  function draw(c) {
    drawMap(c, W, H);
    /* 출발 항구 */
    var px = xR(PORT) - 6, py = Ylat(PORT); dot(c, px + 10, py, 9, '#ffd60a'); tagBox(c, '출발 항구', px + 10, py + 42, '#ffd60a', 17, 'rgba(10,14,22,.8)');
    if (S.reveal) drawBelts(c, W, t);
    /* 지나온 길 */
    if (S.trail.length > 1) { c.setLineDash([4, 7]); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 3; c.beginPath(); S.trail.forEach(function (p, i) { if (i) c.lineTo(p[0], Ylat(p[1])); else c.moveTo(p[0], Ylat(p[1])); }); c.stroke(); c.setLineDash([]); }
    var w = wind(S.lat), fl = (S.started && !S.drag) ? [w[0], -w[1]] : null;
    var bob = Math.sin(t * 2.4) * 2;
    drawShip(c, S.x, Ylat(S.lat) + 18 + bob, 1, fl, !S.started || S.drag);
    if (!S.started) { tagBox(c, '배를 위아래(남북)로 끌어 위도를 골라요', 470, 30, '#ffd60a', 20); } /* 바다 위쪽 빈 곳에 고정: 이름표와 겹치지 않게 */
    if (S.drag) { tagBox(c, latName(S.lat), S.x - 70, Ylat(S.lat) - 60, '#ffd60a', 20); }
    if (S.reached) { dot(c, xL(S.reachLat) + 14, Ylat(S.reachLat), 9, '#30d158'); tagBox(c, '도착', xL(S.reachLat) + 14, Ylat(S.reachLat) + 40, '#30d158', 16); }
    txt(c, '바다·땅 모양은 간단히 그린 그림 · 배 속력은 과장', 300, 748, 'rgba(255,255,255,.8)', 16, 'left', 700);
    if (S.logs >= 3 && !S.reveal) btn(c, RB, '바람 띠 보기', true);
  }
  return {
    step: function (dt) {
      t += dt; if (!S.started || S.drag) return;
      var w = wind(S.lat), ox = S.x;
      S.x += w[0] * SPX * dt; S.lat = clamp(S.lat + w[1] * SPL * dt, 1, 69);
      var L = xL(S.lat) + 30, R = xR(S.lat) - 30; S.coast = null;
      if (S.x <= L) { S.x = L; S.coast = 'L'; } else if (S.x >= R) { S.x = R; S.coast = 'R'; }
      var lp = S.trail[S.trail.length - 1]; if (!lp || Math.hypot(lp[0] - S.x, (lp[1] - S.lat) * PXD) > 6) S.trail.push([S.x, S.lat]);
      if (S.trail.length > 600) S.trail.shift();
      if (S.seg) { S.seg.t += dt; S.seg.moved += Math.abs(S.x - ox); if (!S.seg.logged && (S.seg.moved >= 90 || S.seg.t >= 1.2)) logSeg(); }
      if (S.coast === 'L' && !S.reached) { S.reached = true; S.reachLat = S.lat; out.push('<b>아메리카</b> 해안에 닿았어요 (' + latName(S.lat) + '). 이제 출발한 쪽으로 돌아가 볼까요?'); }
      if (S.coast === 'R' && S.reached && !S.back) { S.back = true; out.push('출발한 쪽 해안으로 <b>돌아왔어요</b> (' + latName(S.lat) + '). 갈 때와 올 때 고른 위도를 비교해 봐요.'); }
    },
    draw: draw,
    down: function (x, y) {
      if (S.logs >= 3 && !S.reveal && hit(RB, x, y)) { S.reveal = true; out.push('바람 띠를 보았어요. 무역풍 · 편서풍 · 극동풍'); return true; }
      var sy = Ylat(S.lat); if (Math.abs(x - S.x) < 70 && y > sy - 90 && y < sy + 50) { S.drag = { dy: sy - y }; S.started = true; S.ever = true; if (S.seg && !S.seg.logged && S.seg.t > .4) logSeg(); S.seg = null; return true; }
      return false;
    },
    move: function (x, y) { if (!S.drag) return; S.lat = clamp(latY(y + S.drag.dy), 2, 68); S.x = water(S.lat, S.x); },
    up: function () { if (!S.drag) return; S.drag = null; S.seg = { lat: S.lat, t: 0, moved: 0, logged: false }; },
    take: function () { var o = out; out = []; return o; },
    info: function () { var n = !S.logs ? 0 : !S.reached ? 1 : !S.back ? 2 : 3; return { n: n, reveal: S.reveal, logs: S.logs }; },
    reveal: function (on) { S.reveal = !!on; },
    reset: reset
  };
}

/* ============================================================
   2. 공기 따라가기 : 지구 단면의 대기(두께 과장) 속에 연기를 놓으면 순환을 따라 돈다
   opt.toggle : 도전 · [자전 끄기] 단추 (자전이 없으면 반구마다 커다란 순환 하나)
   ============================================================ */
function createCell(opt) {
  opt = opt || {};
  var W = 1120, H = 760, CX = 290, CY = 380, R = 232, HS = 100, A = 0.115, out = [], S, t = 0;
  var TB = { x: 16, y: 16, w: 200, h: 54 }, RB = { x: 16, y: 690, w: 200, h: 54 };
  var GX = 905, GY = 228, GR = 118;
  function reset(keepSpin) { var sp = S && keepSpin ? S.spin : true; S = { spin: sp, puffs: [], seen: {}, cnt: {}, ev: 0, reveal: 0, focus: null, drag: null, id: 0, ever: false }; }
  reset();
  function B() { return S.spin ? [0, 30, 60, 90] : [0, 90]; }
  function cellOf(a) { var b = B(); for (var i = 0; i < b.length - 1; i++) if (a < b[i + 1]) return i; return b.length - 2; }
  function vel(a, z, i) {
    var b = B(), a0 = b[i], wd = b[i + 1] - a0, s = (a - a0) / wd, sg = i % 2 === 0 ? -1 : 1, P = Math.PI;
    return [sg * A * P * Math.cos(P * z) * Math.sin(P * s) * wd, -sg * A * P * Math.sin(P * z) * Math.cos(P * s), s];
  }
  function toXY(lat, z) { var r = R + z * HS, f = lat * Math.PI / 180; return [CX + r * Math.cos(f), CY - r * Math.sin(f)]; }
  function fromXY(x, y) { var dx = x - CX, dy = CY - y, r = Math.hypot(dx, dy); return [Math.atan2(dy, Math.max(dx, 1e-3)) * 180 / Math.PI, (r - R) / HS, r, dx]; }
  function fix(p) { var b = B(), a0 = b[p.cell], wd = b[p.cell + 1] - a0, s = clamp((p.a - a0) / wd, .06, .94); p.z = clamp(p.z, .06, .94);
    if (Math.abs(s - .5) < .1 && Math.abs(p.z - .5) < .1) p.z = .3; p.a = a0 + s * wd; }
  function place(p, x, y) { var q = fromXY(x, y); p.h = q[0] >= 0 ? 1 : -1; p.a = clamp(Math.abs(q[0]), .5, 89.5); p.z = clamp(q[1], .06, .94); p.cell = cellOf(p.a); fix(p); }
  function hemi(h) { return h > 0 ? '북위' : '남위'; }
  function bLat(h, a) { return a === 0 ? '적도 부근' : a === 90 ? (h > 0 ? '북극 부근' : '남극 부근') : hemi(h) + ' ' + a + '° 부근'; }
  function say(key, cellKey, s) { if (S.seen[key]) return; S.seen[key] = 1; S.cnt[cellKey] = (S.cnt[cellKey] || 0) + 1; S.ev++; out.push(s); }
  function advance(p, dt) {
    var b = B(), a0 = b[p.cell], a1 = b[p.cell + 1], k1 = vel(p.a, p.z, p.cell);
    var am = clamp(p.a + k1[0] * dt / 2, a0 + .3, a1 - .3), zm = clamp(p.z + k1[1] * dt / 2, .03, .97), k2 = vel(am, zm, p.cell);
    var oz = p.z, os = k1[2];
    p.a = clamp(p.a + k2[0] * dt, a0 + .3, a1 - .3); p.z = clamp(p.z + k2[1] * dt, .03, .97);
    var ns = (p.a - a0) / (a1 - a0), ck = p.h + ':' + p.cell + ':' + (S.spin ? 1 : 0), mode = S.spin ? 's' : 'n';
    p.vs = k2[0]; p.vz = k2[1];
    if ((oz - .5) * (p.z - .5) < 0) {   /* 가운데 높이를 지날 때: 올라가는지 내려오는지 */
      var up = p.z > oz, edge = ns < .5 ? a0 : a1;
      say(mode + 'v' + p.h + edge, ck, bLat(p.h, edge) + ' · 공기가 <b>' + (up ? '올라가요' : '내려와요') + '</b>.');
    }
    if (p.z < .5 && (os - .5) * (ns - .5) < 0) {   /* 땅 가까이 가운데를 지날 때: 적도 쪽인지 극 쪽인지 */
      var eq = k2[0] < 0, mid = Math.round((a0 + a1) / 2 / 5) * 5, dn = p.h > 0 ? (eq ? '남쪽' : '북쪽') : (eq ? '북쪽' : '남쪽');
      say(mode + 's' + p.h + p.cell, ck, hemi(p.h) + ' 약 ' + mid + '° 땅 가까이 · 공기가 <b>' + (eq ? '적도 쪽' : '극 쪽') + '(' + dn + ')</b>으로 가요.' +
        (S.spin ? '' : ' → <b>' + (p.h > 0 ? '북' : '남') + '쪽에서 불어오는 바람</b>'));
    }
    p.tr.push([p.h * p.a, p.z]); if (p.tr.length > 260) p.tr.shift();
  }
  function loopPts(h, i, sc) {   /* 순환 고리 (보기용 타원) */
    var b = B(), a0 = b[i], wd = b[i + 1] - a0, pts = [];
    for (var k = 0; k <= 48; k++) { var th = k / 48 * 6.2832, s = .5 + .37 * sc * Math.cos(th), z = .5 + .34 * sc * Math.sin(th); pts.push(toXY(h * (a0 + s * wd), z)); }
    return pts;
  }
  function drawLoops(c) {
    var b = B(), cols = ['#ffb340', '#5be37d', '#7fd6ff'];
    [1, -1].forEach(function (h) {
      for (var i = 0; i < b.length - 1; i++) {
        var col = S.spin ? cols[i] : '#ffb340', pts = loopPts(h, i, 1), sg = i % 2 === 0 ? -1 : 1;
        c.strokeStyle = col; c.globalAlpha = .75; c.lineWidth = 4; c.beginPath(); pts.forEach(function (p, k) { if (k) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); c.globalAlpha = 1;
        /* 아래(땅 가까이)와 위 쪽에 화살촉: 해들리형(sg<0)은 땅 가까이에서 적도 쪽으로 */
        [36, 12].forEach(function (k) { var p0 = pts[k], p1 = pts[sg < 0 ? k - 3 : k + 3]; arrow(c, p0[0], p0[1], p1[0], p1[1], col, 5); });
      }
      /* 올라감 · 내려옴 표시 */
      for (i = 0; i < b.length; i++) {
        var a = b[i], up = S.spin ? (a === 0 || a === 60) : a === 0, f = a * Math.PI / 180, rr0 = R + HS + 28;
        var lx = CX + rr0 * Math.cos(f), ly = CY - h * rr0 * Math.sin(f);
        if (a === 90) { tagBox(c, (h > 0 ? '북극' : '남극') + ' 부근 ' + (up ? '올라감' : '내려옴'), CX - 14, CY - h * (R + HS / 2) + 7, up ? '#ff9f0a' : '#64d2ff', 18, null, 'right'); continue; }
        if (a === 0) { if (h > 0) tagBox(c, '적도 올라감', CX + R + HS + 84, CY - 16, '#ff9f0a', 18); continue; }
        tagBox(c, a + '° ' + (up ? '올라감' : '내려옴'), lx + 30, ly + 6, up ? '#ff9f0a' : '#64d2ff', 18);
      }
    });
  }
  function drawNames(c) {
    if (!S.spin) { [1, -1].forEach(function (h) { var p = toXY(h * 45, .5); tagBox(c, '커다란 순환 하나', p[0], p[1] + 7, '#ffcf70', 17); }); return; }
    var N = ['해들리 순환', '페렐 순환', '극 순환'];
    [1, -1].forEach(function (h) { for (var i = 0; i < 3; i++) { var p = toXY(h * (i * 30 + 15), .5); tagBox(c, N[i], p[0] + 8, p[1] + 7, '#fff', 15, 'rgba(10,14,22,.7)'); } });
  }
  function drawGlobe(c, p) {
    txt(c, '앞에서 본 지구', GX, 44, 'rgba(255,255,255,.85)', 20, 'center', 800);
    var g = c.createRadialGradient(GX - 40, GY - 50, 20, GX, GY, GR); g.addColorStop(0, '#4f8fc9'); g.addColorStop(1, '#1d4a78'); c.fillStyle = g; c.beginPath(); c.arc(GX, GY, GR, 0, 6.2832); c.fill();
    c.strokeStyle = 'rgba(255,214,10,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(GX - GR, GY); c.lineTo(GX + GR, GY); c.stroke();
    txt(c, '적도', GX + GR + 8, GY + 6, '#ffd60a', 16, 'left', 800); txt(c, '북극', GX, GY - GR - 8, '#fff', 16, 'center', 800); txt(c, '남극', GX, GY + GR + 22, '#fff', 16, 'center', 800);
    if (!p) { txt(c, '연기를 놓으면', GX, GY - 6, '#fff', 19, 'center', 800); txt(c, '그 위도가 표시돼요', GX, GY + 20, '#fff', 19, 'center', 800); return; }
    var lat = p.h * p.a, f = lat * Math.PI / 180, y = GY - GR * Math.sin(f), hw = GR * Math.cos(f);
    c.strokeStyle = '#ffd60a'; c.lineWidth = 5; c.beginPath(); c.moveTo(GX - hw, y); c.lineTo(GX + hw, y); c.stroke();
    tagBox(c, latName(lat), GX, y + (lat >= 0 ? -10 : 30), '#ffd60a', 18);
  }
  function drawGround(c, p) {
    var x0 = 700, y0 = 385, w = 410, h = 290; rr(c, x0, y0, w, h, 16, 'rgba(10,14,22,.6)');
    txt(c, '땅 가까이 공기가 가는 쪽', x0 + w / 2, y0 + 34, 'rgba(255,255,255,.85)', 19, 'center', 800);
    var cx = x0 + 105, cy = y0 + 150; c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, 66, 0, 6.2832); c.stroke();
    txt(c, '북', cx, cy - 76, '#fff', 17, 'center', 800); txt(c, '남', cx, cy + 92, '#fff', 17, 'center', 800); txt(c, '서', cx - 84, cy + 6, '#fff', 17, 'center', 800); txt(c, '동', cx + 84, cy + 6, '#fff', 17, 'center', 800);
    if (!p || !p.free) { txt(c, '연기를 놓아 보세요', x0 + 300, cy + 6, '#c7c7cc', 18, 'center', 700); return; }
    var hgt = p.z < .32 ? '땅 가까이' : p.z > .68 ? '높은 곳' : '중간 높이';
    if (p.z < .32 && Math.abs(p.vs) > .4) { var north = (p.vs > 0) === (p.h > 0); arrow(c, cx, cy + (north ? 44 : -44), cx, cy + (north ? -52 : 52), '#ffd60a', 8);
      txt(c, (north ? '북' : '남') + '쪽으로', x0 + 300, cy - 8, '#ffd60a', 22, 'center', 900); txt(c, '가요', x0 + 300, cy + 22, '#ffd60a', 22, 'center', 900); }
    else { txt(c, '지금 ' + hgt, x0 + 300, cy - 16, '#e5e5ea', 20, 'center', 800); txt(c, '땅 가까이 오면', x0 + 300, cy + 14, '#a1a1a6', 16, 'center', 700); txt(c, '화살표가 보여요', x0 + 300, cy + 38, '#a1a1a6', 16, 'center', 700); }
    txt(c, '동서로 휘는 것은 이 그림에 없어요', x0 + w / 2, y0 + h - 16, '#a1a1a6', 15, 'center', 700);
  }
  function draw(c) {
    c.fillStyle = '#05070d'; c.fillRect(0, 0, W, H);
    for (var i = 0; i < 40; i++) dot(c, ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*W), ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*H), 1.2, 'rgba(255,255,255,.35)');
    /* 대기 (두께 과장) */
    c.fillStyle = 'rgba(120,190,255,.10)'; c.beginPath(); c.arc(CX, CY, R + HS, 0, 6.2832); c.fill();
    c.fillStyle = 'rgba(120,190,255,.16)'; c.beginPath(); c.arc(CX, CY, R + HS, -Math.PI / 2, Math.PI / 2); c.arc(CX, CY, R, Math.PI / 2, -Math.PI / 2, true); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(150,210,255,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(CX, CY, R + HS, -Math.PI / 2, Math.PI / 2); c.stroke();
    /* 지구 */
    var g = c.createRadialGradient(CX - 60, CY - 80, 30, CX, CY, R); g.addColorStop(0, '#3f7fb8'); g.addColorStop(1, '#17375a'); c.fillStyle = g; c.beginPath(); c.arc(CX, CY, R, 0, 6.2832); c.fill();
    c.strokeStyle = 'rgba(255,214,10,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(CX - R, CY); c.lineTo(CX + R + HS, CY); c.stroke();
    for (var a = -75; a <= 75; a += 15) { if (!a) continue; var f = a * Math.PI / 180; c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(CX + R * Math.cos(f), CY - R * Math.sin(f)); c.lineTo(CX + (R - 14) * Math.cos(f), CY - (R - 14) * Math.sin(f)); c.stroke(); }
    if (S.reveal) {
      c.setLineDash([8, 7]); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2;
      B().slice(1, -1).forEach(function (a) { [1, -1].forEach(function (h) { var p = toXY(h * a, 0), q = toXY(h * a, 1.08); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke(); }); });
      c.setLineDash([]); drawLoops(c); if (S.reveal >= 2) drawNames(c);
    }
    txt(c, '적도', CX + R + HS + 8, CY + 26, '#ffd60a', 18, 'left', 800);
    txt(c, '북극', CX, CY - R + 34, '#fff', 18, 'center', 800); txt(c, '남극', CX, CY + R - 18, '#fff', 18, 'center', 800);
    /* 연기 */
    S.puffs.forEach(function (p) {
      if (p.tr.length > 1) { for (var k = 1; k < p.tr.length; k++) { var u = toXY(p.tr[k - 1][0], p.tr[k - 1][1]), v = toXY(p.tr[k][0], p.tr[k][1]); c.globalAlpha = .15 + .7 * k / p.tr.length; c.strokeStyle = '#e8e8ee'; c.lineWidth = 3; c.beginPath(); c.moveTo(u[0], u[1]); c.lineTo(v[0], v[1]); c.stroke(); } c.globalAlpha = 1; }
      var q = toXY(p.h * p.a, p.z); for (var j = 0; j < 4; j++) dot(c, q[0] + Math.cos(t * 3 + j * 1.6) * 6, q[1] + Math.sin(t * 3 + j * 1.6) * 6, 9, 'rgba(240,240,245,.55)');
      dot(c, q[0], q[1], 8, p === S.focus ? '#ffd60a' : '#ffffff'); txt(c, String(p.n), q[0], q[1] + 6, '#111', 15, 'center', 900);
    });
    if (!S.ever) tagBox(c, '오른쪽 대기 속을 눌러 연기를 놓아요', CX + 170, CY - 40, '#ffd60a', 19);
    drawGlobe(c, S.focus); drawGround(c, S.focus);
    txt(c, '대기 두께는 크게 과장 (실제는 지구 반지름의 수백 분의 1)', 240, 752, 'rgba(255,255,255,.75)', 15, 'left', 700);
    if (opt.toggle) btn(c, TB, S.spin ? '자전 끄기' : '자전 켜기', !S.spin);
    if (S.ev >= 3 && !S.reveal) btn(c, RB, '순환 보기', true);
  }
  return {
    step: function (dt) { t += dt; var n = Math.max(1, Math.ceil(dt / .02)); S.puffs.forEach(function (p) { if (!p.free) return; for (var k = 0; k < n; k++) advance(p, dt / n); }); },
    draw: draw,
    down: function (x, y) {
      if (opt.toggle && hit(TB, x, y)) { S.spin = !S.spin; S.puffs = []; S.focus = null; S.reveal = 0;
        out.push(S.spin ? '<b>자전을 켰어요.</b> 다시 연기를 놓아 봐요.' : '<b>자전을 껐어요.</b> 지구가 돌지 않는다면 공기는 어떻게 돌까요? 연기를 놓아 봐요.'); return true; }
      if (S.ev >= 3 && !S.reveal && hit(RB, x, y)) { S.reveal = 1; return true; }
      var q = fromXY(x, y); if (q[3] < -8 || q[2] < R - 6 || q[2] > R + HS + 14) return false;
      if (S.puffs.length >= 6) S.puffs.shift();
      var p = { tr: [], free: false, n: ++S.id, vs: 0, vz: 0 }; place(p, x, y); S.puffs.push(p); S.focus = p; S.drag = p; S.ever = true; return true;
    },
    move: function (x, y) { if (!S.drag) return; place(S.drag, x, y); S.drag.tr = []; },
    up: function () { if (!S.drag) return; S.drag.free = true; S.drag = null; },
    take: function () { var o = out; out = []; return o; },
    info: function () { var nh = 0; for (var k in S.cnt) if (S.cnt[k] >= 2 && k.charAt(0) === '1' && k.slice(-1) === '1') nh++;
      var off = 0; for (k in S.cnt) if (S.cnt[k] >= 2 && k.slice(-1) === '0') off++;
      return { n: nh, off: off, spin: S.spin, reveal: S.reveal, ev: S.ev }; },
    reveal: function (lv) { S.reveal = lv ? lv : 0; },
    reset: function () { reset(false); }
  };
}

/* ============================================================
   3. 오늘 바람 기록 : 북위 40° 바다(예시)의 하루하루 바람을 30일 모은다 (꾸민 예시 자료)
   ============================================================ */
function createVane() {
  var W = 1120, H = 760, out = [], S, t = 0;
  var CAL = { x: 30, y: 30, w: 190, h: 150 }, B10 = { x: 240, y: 76, w: 150, h: 58 };
  var BAG = { '서': 9, '남서': 7, '북서': 5, '남': 2, '남동': 2, '북동': 2, '북': 2, '동': 1 };
  var RX = 845, RY = 360, RM = 200;
  function bag() { var a = []; for (var k in BAG) for (var i = 0; i < BAG[k]; i++) a.push(k); for (i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function reset() { S = { day: 0, cnt: {}, today: null, ang: 0, target: 0, bag: [], drag: null, tear: 0, reveal: false }; DIR8.forEach(function (d) { S.cnt[d] = 0; }); }
  reset();
  function west() { return S.cnt['서'] + S.cnt['남서'] + S.cnt['북서']; }
  function nextDay(quiet) {
    if (S.day >= 90) return; if (!S.bag.length) S.bag = bag();
    var d = S.bag.pop(); S.day++; S.cnt[d]++; S.today = d; S.target = DIR8.indexOf(d) * 45;
    if (!quiet && S.day <= 3) out.push(S.day + '일째 · <b>' + d + '풍</b> (' + d + '쪽에서 불어와요)');
    if (S.day % 10 === 0) out.push(S.day + '일 모음 · 서쪽 계열(남서·서·북서)에서 불어온 날 <b>' + west() + '일</b> / 그 밖 ' + (S.day - west()) + '일');
    if (S.day === 30) out.push('날마다 바람은 바뀌어도, 오래 모으면 <b>서쪽에서 불어오는 바람</b>이 가장 많아요.');
  }
  function draw(c) {
    c.fillStyle = '#0b1622'; c.fillRect(0, 0, W, H);
    /* 왼쪽: 위에서 본 바다 */
    var g = c.createRadialGradient(290, 420, 30, 290, 420, 260); g.addColorStop(0, '#2a6d9c'); g.addColorStop(1, '#123a5c'); c.fillStyle = g; c.beginPath(); c.arc(290, 420, 230, 0, 6.2832); c.fill();
    txt(c, '북위 40° 바다', 410, 100, 'rgba(255,255,255,.85)', 19, 'left', 800); txt(c, '(위에서 본 모습)', 410, 128, 'rgba(255,255,255,.7)', 17, 'left', 700);
    txt(c, '북', 290, 214, '#fff', 20, 'center', 900); txt(c, '남', 290, 644, '#fff', 20, 'center', 900); txt(c, '서', 70, 428, '#fff', 20, 'center', 900); txt(c, '동', 510, 428, '#fff', 20, 'center', 900);
    if (S.today) {
      var a = S.ang * Math.PI / 180, fx = Math.sin(a), fy = -Math.cos(a);   /* 불어오는 쪽 (화면) */
      for (var i = 0; i < 9; i++) { var off = (i - 4) * 40, ph = (t * .5 + i * .37) % 1, ox = -fy * off, oy = fx * off;
        var sx = 290 + fx * 170 - fx * ph * 340 + ox, sy = 420 + fy * 170 - fy * ph * 340 + oy;
        if (Math.hypot(sx - 290, sy - 420) < 215) { c.strokeStyle = 'rgba(220,240,255,.45)'; c.lineWidth = 3; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx - fx * 34, sy - fy * 34); c.stroke(); } }
      arrow(c, 290 + fx * 150, 420 + fy * 150, 290 + fx * 30, 420 + fy * 30, '#ffd60a', 8);
    }
    dot(c, 290, 420, 16, '#ff9f0a'); dot(c, 290, 420, 7, '#fff');
    /* 달력 */
    rr(c, CAL.x, CAL.y + S.tear, CAL.w, CAL.h, 14, '#f5f5f7'); rr(c, CAL.x, CAL.y + S.tear, CAL.w, 40, 14, '#ff453a');
    txt(c, '바람 기록', CAL.x + CAL.w / 2, CAL.y + 28 + S.tear, '#fff', 19, 'center', 900);
    txt(c, S.day ? S.day + '일째' : '시작 전', CAL.x + CAL.w / 2, CAL.y + 102 + S.tear, '#1d1d1f', S.day ? 38 : 30, 'center', 900);
    txt(c, '눌러서 하루 넘기기', CAL.x + CAL.w / 2, CAL.y + 136 + S.tear, '#6e6e73', 15, 'center', 700);
    btn(c, B10, '+10일', false);
    if (S.today) tagBox(c, '오늘: ' + S.today + '풍 (' + S.today + '쪽에서 불어와요)', 290, 700, '#ffd60a', 22);
    /* 오른쪽: 방향별 날수 */
    txt(c, '바람이 불어온 방향별 날수', RX, 60, 'rgba(255,255,255,.85)', 20, 'center', 800);
    var mx = 1; DIR8.forEach(function (d) { mx = Math.max(mx, S.cnt[d]); });
    c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 1.5; [.33, .66, 1].forEach(function (k) { c.beginPath(); c.arc(RX, RY, RM * k, 0, 6.2832); c.stroke(); });
    DIR8.forEach(function (d, k) {
      var a = k * 45 * Math.PI / 180, ux = Math.sin(a), uy = -Math.cos(a), L = RM * .76 * S.cnt[d] / Math.max(mx, 10), isW = d === '서' || d === '남서' || d === '북서';
      c.strokeStyle = (S.reveal && isW) ? '#5be37d' : '#64d2ff'; c.lineWidth = 30; c.lineCap = 'butt'; if (L > 1) { c.beginPath(); c.moveTo(RX + ux * 14, RY + uy * 14); c.lineTo(RX + ux * (14 + L), RY + uy * (14 + L)); c.stroke(); }
      txt(c, d, RX + ux * (RM + 30), RY + uy * (RM + 30) + 7, '#fff', 19, 'center', 800);
      if (S.cnt[d]) txt(c, String(S.cnt[d]), RX + ux * (36 + L), RY + uy * (36 + L) + 7, '#ffd60a', 17, 'center', 900);
    });
    dot(c, RX, RY, 12, '#0b1622');
    if (S.reveal && S.day >= 30) tagBox(c, '서쪽 계열이 가장 많아요 → 편서풍', RX, RY + RM + 90, '#5be37d', 21);
    txt(c, '꾸민 예시 자료 (실제 관측값 아님)', W - 16, 750, 'rgba(255,255,255,.75)', 15, 'right', 700);
  }
  return {
    step: function (dt) { t += dt; var d = ((S.target - S.ang + 540) % 360) - 180; S.ang += d * Math.min(1, dt * 6); if (!S.drag) S.tear *= Math.max(0, 1 - dt * 10); },
    draw: draw,
    down: function (x, y) {
      if (hit(B10, x, y)) { for (var i = 0; i < 10; i++) nextDay(true); if (S.day >= 30) S.reveal = true; return true; }
      if (hit({ x: CAL.x, y: CAL.y, w: CAL.w, h: CAL.h + S.tear }, x, y)) { S.drag = { y0: y, moved: false }; return true; }
      return false;
    },
    move: function (x, y) { if (!S.drag) return; S.tear = clamp(y - S.drag.y0, 0, 90); },
    up: function () { if (!S.drag) return; S.drag = null; nextDay(false); if (S.day >= 30) S.reveal = true; S.tear = Math.max(S.tear, 18); },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: S.day, west: west() }; },
    reveal: function (on) { S.reveal = !!on; },
    reset: reset
  };
}

/* ============================================================
   4. 도전 · 회전판에서 공 굴리기 : 우주에서 보면 곧게, 회전판 위에서 보면 휘어 보인다
   북반구 = 북극 위에서 보면 시계 반대 방향 회전 → 가는 방향의 오른쪽으로 휨 · 남반구 = 왼쪽
   ============================================================ */
function createSpin() {
  var W = 1120, H = 760, out = [], S, t = 0, RD = 205, OM = 0.95;
  var P = [[285, 420], [835, 420]], HB = { x: 400, y: 14, w: 320, h: 56 };
  function reset() { var nh = S ? S.nh : true; S = { nh: nh, th: 0, ball: null, drag: null, throws: 0, didN: S ? S.didN : false, didS: S ? S.didS : false, trA: [], trB: [] }; }
  reset(); S.didN = false; S.didS = false;
  function rot(v, a) { var c0 = Math.cos(a), s0 = Math.sin(a); return [v[0] * c0 - v[1] * s0, v[0] * s0 + v[1] * c0]; }
  function disk(c, cx, cy, th, title) {
    txt(c, title, cx, 110, 'rgba(255,255,255,.9)', 21, 'center', 800);
    var g = c.createRadialGradient(cx - 50, cy - 50, 20, cx, cy, RD); g.addColorStop(0, '#3a4a5e'); g.addColorStop(1, '#1f2a38'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, RD, 0, 6.2832); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; c.stroke();
    for (var k = 0; k < 8; k++) { var a = th + k * Math.PI / 4; c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 2; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + RD * Math.cos(a), cy - RD * Math.sin(a)); c.stroke(); }
    var oa = th + Math.PI / 2; dot(c, cx + (RD - 16) * Math.cos(oa), cy - (RD - 16) * Math.sin(oa), 10, '#ff9f0a');
    dot(c, cx, cy, 7, 'rgba(255,255,255,.6)');
  }
  function path(c, tr, cx, cy, col) { if (tr.length < 2) return; c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); tr.forEach(function (p, i) { if (i) c.lineTo(cx + p[0], cy - p[1]); else c.moveTo(cx + p[0], cy - p[1]); }); c.stroke(); }
  function draw(c) {
    c.fillStyle = '#05070d'; c.fillRect(0, 0, W, H);
    btn(c, HB, S.nh ? '북반구 (시계 반대 방향)' : '남반구 (시계 방향)', true);
    disk(c, P[0][0], P[0][1], S.th, '회전판 밖(우주)에서 본 모습');
    disk(c, P[1][0], P[1][1], 0, '회전판 위(지구)에서 본 모습');
    /* 돌아가는 방향 표시 (왼쪽 판) */
    c.strokeStyle = 'rgba(255,214,10,.8)'; c.lineWidth = 3; c.beginPath(); c.arc(P[0][0], P[0][1], RD + 18, -2.3, -1.2, false); c.stroke();
    /* 화면에서 시계 반대 방향 = 각도가 줄어드는 쪽 (y가 아래로) */
    var ea = S.nh ? -2.3 : -1.2, sg = S.nh ? -1 : 1, ex = P[0][0] + (RD + 18) * Math.cos(ea), ey = P[0][1] + (RD + 18) * Math.sin(ea), tx = -Math.sin(ea) * sg, ty = Math.cos(ea) * sg;
    arrow(c, ex - tx * 2, ey - ty * 2, ex + tx * 18, ey + ty * 18, '#ffd60a', 3);
    path(c, S.trA, P[0][0], P[0][1], '#ffd60a'); path(c, S.trB, P[1][0], P[1][1], '#ffd60a');
    if (S.ball) { var b = S.ball, pa = b.p, pb = rot(pa, -S.th); dot(c, P[0][0] + pa[0], P[0][1] - pa[1], 12, '#fff'); dot(c, P[1][0] + pb[0], P[1][1] - pb[1], 12, '#fff'); }
    if (S.drag) { var q = S.drag, k = q.panel; arrow(c, P[k][0], P[k][1], P[k][0] + q.v[0] * .55, P[k][1] - q.v[1] * .55, '#30d158', 5); }
    if (!S.throws && !S.drag && !S.ball) { tagBox(c, '가운데 공을 끌었다 놓아 굴려요', 560, 690, '#ffd60a', 20); }
    if (!S.ball && !S.drag) { dot(c, P[0][0], P[0][1], 12, '#fff'); dot(c, P[1][0], P[1][1], 12, '#fff'); }
    txt(c, '주황 점: 회전판 위에 선 관찰자 · 회전 속도는 과장', 560, 748, 'rgba(255,255,255,.75)', 16, 'center', 700);
  }
  return {
    step: function (dt) {
      t += dt; S.th += (S.nh ? 1 : -1) * OM * dt;
      var b = S.ball; if (!b) return;
      b.p = [b.p[0] + b.v[0] * dt, b.p[1] + b.v[1] * dt];
      var pb = rot(b.p, -S.th); S.trA.push(b.p.slice()); S.trB.push(pb);
      if (Math.hypot(b.p[0], b.p[1]) > RD - 8) {
        var u0 = b.u0, cr = u0[0] * pb[1] - u0[1] * pb[0], right = cr < 0;
        S.throws++; if (S.nh) S.didN = true; else S.didS = true;
        out.push((S.nh ? '북반구' : '남반구') + ' 회전판 · 우주에서 보면 공이 <b>곧게</b> 갔지만, 회전판 위에서 보면 가는 방향의 <b>' + (right ? '오른쪽' : '왼쪽') + '</b>으로 휘었어요.');
        S.ball = null;
      }
    },
    draw: draw,
    down: function (x, y) {
      if (hit(HB, x, y)) { S.nh = !S.nh; S.ball = null; S.trA = []; S.trB = []; out.push(S.nh ? '<b>북반구</b>로 바꿨어요. (북극 위에서 보면 지구는 시계 반대 방향으로 돌아요)' : '<b>남반구</b>로 바꿨어요. (남극 위에서 보면 지구는 시계 방향으로 돌아요)'); return true; }
      if (S.ball) return false;
      for (var k = 0; k < 2; k++) if (Math.hypot(x - P[k][0], y - P[k][1]) < 60) { S.drag = { panel: k, v: [0, 0] }; return true; }
      return false;
    },
    move: function (x, y) { if (!S.drag) return; var k = S.drag.panel, v = [(x - P[k][0]) / .55, (P[k][1] - y) / .55], m = Math.hypot(v[0], v[1]); if (m > 300) v = [v[0] * 300 / m, v[1] * 300 / m]; S.drag.v = v; },
    up: function () {
      if (!S.drag) return; var q = S.drag; S.drag = null; var m = Math.hypot(q.v[0], q.v[1]); if (m < 40) return;
      var sp = clamp(m, 140, 300), u = [q.v[0] / m, q.v[1] / m], v = [u[0] * sp, u[1] * sp];
      if (q.panel === 1) v = rot(v, S.th);   /* 회전판 위에서 던진 방향 → 우주에서 본 방향 */
      S.ball = { p: [0, 0], v: v, th0: S.th, u0: rot([v[0] / sp, v[1] / sp], -S.th) }; S.trA = [[0, 0]]; S.trB = [[0, 0]];
    },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: S.throws, nh: S.didN, sh: S.didS }; },
    reset: reset
  };
}

window.WX5 = { createSail: createSail, createCell: createCell, createCellSpin: function () { return createCell({ toggle: true }); }, createVane: createVane, createSpin: createSpin,
  wind: wind, dirName: dirName, drawMap: drawMap, drawShip: drawShip, drawBelts: drawBelts, Ylat: Ylat, xL: xL, xR: xR };
})();
