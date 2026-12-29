/* 날씨와 기후 변화 12차시 「전선」 실험 core (교사 화면 · 학생 태블릿 공용, 전역 WX12)
   - createTank  : 칸막이 수조. 두 칸의 물 온도를 정하고 칸막이를 위로 끌어 빼면, 더 차가운 물이 아래로 파고들고 더 따뜻한 물이 위로 올라가
                   기울어진 경계면이 생김. 온도 차가 클수록 빨리, 같으면 파고들지 않고 천천히 섞이기만 함.
   - createFront : 찬 공기와 따뜻한 공기 단면. 찬 공기를 밀면 한랭 전선(가파른 전선면 · 위로 솟는 구름 · 전선 뒤 좁은 곳에 강한 비),
                   따뜻한 공기를 밀면 온난 전선(완만한 전선면 · 넓게 퍼진 구름 · 전선 앞 넓은 곳에 약한 비). 위에서 본 지도와 두 마을 날씨가 함께 바뀜.
   - createOcc   : ① 따라잡기 — 빠른 한랭 전선을 끌어 온난 전선을 따라잡으면 따뜻한 공기가 땅에서 떨어져 위로 밀려 올라감(폐색 전선)
                   ② 힘겨루기 — 두 공기를 미는 힘 화살표를 끌어 정함. 힘이 비슷하면 전선이 거의 멈추고 한곳에 비가 오래 내림(정체 전선)
   과학 약속
   · 찬 공기는 늘 아래에 있다(밀도가 커서). 따뜻한 공기가 찬 공기를 땅에서 밀어내는 그림은 그리지 않는다.
   · 전선면 = 두 공기 덩어리의 경계면, 전선 = 전선면이 땅과 만나는 선. 기호의 삼각형·반원은 전선이 움직이는 쪽에 붙음.
   · 한랭 전선 비: 전선 뒤쪽 좁은 곳(전선 가까이부터) · 온난 전선 비: 전선 앞쪽 넓은 곳 (지도서 해설·예시 답)
   · 수조 모형: 앞 끝 빠르기 ∝ √(온도 차) (밀도 차가 클수록 빠름) — 숫자는 비교용 모형
   · 높이는 크게 과장(실제 전선면 기울기는 훨씬 완만), 움직임은 아주 빠르게. 중위도 저기압(두 전선을 함께 단 저기압)은 13차시라 그리지 않음.
   공통 틀: step(dt) · draw(c) · down(x,y) · move(x,y) · up() · take() · info() · reset() · reveal(n) · 캔버스 1120×760
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
/* AI 일러스트 PNG (assets/img/hand-press.png): 누르는 손 힌트 */
var HAND_IMG = new Image(); HAND_IMG.src = '../../assets/img/hand-press.png';
var F = 'Pretendard Variable, Pretendard, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 24) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function rr(c, x, y, w, h, r, fill) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } }
function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
function arrow(c, x1, y1, x2, y2, col, w) { w = w || 4; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .45, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.fill(); }
function tagBox(c, s, x, y, col, px, bg, al) { px = px || 20; c.font = '700 ' + px + 'px ' + F; var w = c.measureText(s).width + 22, x0 = al === 'left' ? x : al === 'right' ? x - w : x - w / 2; rr(c, x0, y - px * 1.05, w, px * 1.55, 9, bg || 'rgba(10,14,22,.82)'); txt(c, s, x0 + w / 2, y, col, px); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function lerp(a, b, u) { return a + (b - a) * u; }
function sm(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
function hand(c, x, y, s, col) { s = s || 1;
  if (HAND_IMG.complete && HAND_IMG.naturalWidth) { var hh = 56 * s, ww = hh * HAND_IMG.naturalWidth / HAND_IMG.naturalHeight; c.drawImage(HAND_IMG, x - ww / 2, y + 20 * s - hh, ww, hh); return; }
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col || '#ffd60a'; c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 2;
  c.beginPath(); c.roundRect(-11, -4, 22, 24, 7); c.fill(); c.stroke(); [[-10, -16], [-4, -22], [2, -22], [8, -18]].forEach(function (p) { c.beginPath(); c.roundRect(p[0], p[1], 5.5, 22, 3); c.fill(); c.stroke(); }); c.restore(); }

/* ---------- 구름·비 그리기 ---------- */
function puff(c, x, y, r, a, tint) { var g = c.createRadialGradient(x - r * .3, y - r * .35, r * .1, x, y, r); g.addColorStop(0, 'rgba(255,255,255,' + a + ')'); g.addColorStop(.65, (tint || 'rgba(214,222,232,') + a * .92 + ')'); g.addColorStop(1, (tint || 'rgba(200,210,222,') + '0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
function hsh(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
/* 위로 높이 솟는 구름(적운형) : 바닥 yb, 꼭대기 yt, 너비 w */
function tower(c, x, yb, yt, w, a) { if (a < .02) return; var h = yb - yt, P = [];
  for (var i = 0; i < 46; i++) { var v = hsh(i), u = hsh(i + 77) * 2 - 1, anv = v > .84, ww = anv ? w * 1.7 : w * (.55 + .35 * v), y = yb - v * h + (anv ? (v - .84) * h * .4 : 0);
    P.push([x + u * ww * .5, y, w * (anv ? .11 : .15) * (.8 + .45 * hsh(i + 13)), v]); }
  P.sort(function (p, q) { return q[1] - p[1]; });
  P.forEach(function (p) { puff(c, p[0], p[1], p[2], a, p[3] < .3 ? 'rgba(150,160,176,' : 'rgba(214,222,232,'); }); }
/* 옆으로 넓게 퍼진 구름(층운형) : 바닥선 함수 fy(x), 두께 함수 th(x) */
function sheet(c, xa, xb, fy, th, a) { if (a < .02) return; var x0 = Math.min(xa, xb), x1 = Math.max(xa, xb), n = Math.max(8, Math.round((x1 - x0) / 14)), i, x;
  c.beginPath(); for (i = 0; i <= n; i++) { x = lerp(x0, x1, i / n); var y = fy(x) - th(x) - 4 * Math.sin(x * .09); if (!i) c.moveTo(x, y); else c.lineTo(x, y); }
  for (i = n; i >= 0; i--) { x = lerp(x0, x1, i / n); c.lineTo(x, fy(x) + 3 * Math.sin(x * .13)); } c.closePath();
  var g = c.createLinearGradient(0, fy((x0 + x1) / 2) - 80, 0, fy((x0 + x1) / 2) + 10); g.addColorStop(0, 'rgba(232,236,242,' + .92 * a + ')'); g.addColorStop(1, 'rgba(150,160,175,' + .92 * a + ')'); c.fillStyle = g; c.fill();
  for (i = 0; i <= n; i += 2) { x = lerp(x0, x1, i / n); var t2 = th(x); if (t2 > 10) puff(c, x, fy(x) - t2 + 4, Math.min(26, t2 * .45 + 6), a * .8); } }
/* 비 줄기 : kind 2 강한 비, 1 약한 비 */
function rain(c, xa, xb, ytop, yb, kind, t, a) { if (a < .02 || xb <= xa) return; var heavy = kind === 2, n = Math.round((xb - xa) / (heavy ? 9 : 22));
  c.strokeStyle = heavy ? 'rgba(150,200,255,' + .95 * a + ')' : 'rgba(170,210,250,' + .7 * a + ')'; c.lineWidth = heavy ? 3 : 1.8; c.lineCap = 'round'; c.beginPath();
  for (var i = 0; i < n; i++) { var x = xa + ((i * 37.7) % 1 + i) / n * (xb - xa), L = heavy ? 26 : 12, sp = heavy ? 420 : 150, y = ytop + ((i * 53.1 + t * sp) % (yb - ytop)); c.moveTo(x, y); c.lineTo(x - (heavy ? 4 : 2), Math.min(yb, y + L)); }
  c.stroke(); }

/* ---------- 전선 기호 (위에서 본 지도) : 세로 전선선 x, y0~y1, side +1 오른쪽 / −1 왼쪽에 기호 ---------- */
var BLUE = '#3d9bff', RED = '#ff5a4f', PUR = '#c77dff';
function frontLine(c, x, y0, y1, kind, side, t) {
  var wob = function (y) { return x + Math.sin(y * .045 + 1.3) * 5; };
  c.lineWidth = 5; c.lineCap = 'round';
  if (kind === 'N') { c.setLineDash([10, 10]); c.strokeStyle = 'rgba(255,255,255,.75)'; c.beginPath(); for (var y = y0; y <= y1; y += 6) { if (y === y0) c.moveTo(wob(y), y); else c.lineTo(wob(y), y); } c.stroke(); c.setLineDash([]); return; }
  if (kind === 'S') { /* 정체: 빨강·파랑이 번갈아 · 삼각형(파랑)은 오른쪽, 반원(빨강)은 왼쪽 */
    var seg = 44; for (var k = 0, yy = y0; yy < y1; k++, yy += seg) { var ye = Math.min(y1, yy + seg); c.strokeStyle = k % 2 ? RED : BLUE; c.beginPath(); c.moveTo(wob(yy), yy); c.lineTo(wob(ye), ye); c.stroke();
      var ym = (yy + ye) / 2, xm = wob(ym); if (k % 2) { c.fillStyle = RED; c.beginPath(); c.arc(xm, ym, 11, Math.PI / 2, Math.PI * 1.5); c.fill(); } else { c.fillStyle = BLUE; c.beginPath(); c.moveTo(xm, ym - 12); c.lineTo(xm + 18, ym); c.lineTo(xm, ym + 12); c.fill(); } }
    return; }
  var col = kind === 'C' ? BLUE : kind === 'W' ? RED : PUR; c.strokeStyle = col; c.beginPath(); for (y = y0; y <= y1; y += 6) { if (y === y0) c.moveTo(wob(y), y); else c.lineTo(wob(y), y); } c.stroke();
  var gap = 36; for (k = 0, yy = y0 + 18; yy < y1 - 6; k++, yy += gap) { var xm2 = wob(yy), tri = kind === 'C' || (kind === 'O' && k % 2 === 0);
    c.fillStyle = col; c.beginPath();
    if (tri) { c.moveTo(xm2, yy - 12); c.lineTo(xm2 + side * 18, yy); c.lineTo(xm2, yy + 12); }
    else { c.arc(xm2, yy, 11, side > 0 ? -Math.PI / 2 : Math.PI / 2, side > 0 ? Math.PI / 2 : Math.PI * 1.5); }
    c.fill(); }
}
function house(c, x, y, s, col) { s = s || 1; c.fillStyle = col || '#f2e6d0'; c.fillRect(x - 13 * s, y - 16 * s, 26 * s, 16 * s); c.fillStyle = '#c0574b'; c.beginPath(); c.moveTo(x - 17 * s, y - 15 * s); c.lineTo(x, y - 29 * s); c.lineTo(x + 17 * s, y - 15 * s); c.fill(); c.fillStyle = '#6a4a2e'; c.fillRect(x - 3 * s, y - 9 * s, 6 * s, 9 * s); }
function tree(c, x, y, s) { s = s || 1; c.fillStyle = '#5a4030'; c.fillRect(x - 2 * s, y - 12 * s, 4 * s, 12 * s); dot(c, x, y - 18 * s, 10 * s, '#3f7a3a'); dot(c, x - 5 * s, y - 13 * s, 7 * s, '#4c8a44'); }

/* ---------- 공통 단면 그림 ----------
   o: {L,R 좌우 끝, top, GY 땅, xf 전선 x, k 전선면 기울기(px당 높이), cap 전선면 최대 높이, mode 'N'|'C'|'W'|'S',
       a 구름 세기 0~1, t 시간, warmCol, coldCol} · 찬 공기는 언제나 왼쪽 아래 */
function hOf(o, x) { return x >= o.xf ? 0 : o.cap * (1 - Math.exp(-(o.xf - x) * o.k / o.cap)); }
function sky(c, o) { var g = c.createLinearGradient(0, o.top, 0, o.GY); g.addColorStop(0, '#16263c'); g.addColorStop(1, '#3d6a92'); c.fillStyle = g; c.fillRect(o.L, o.top, o.R - o.L, o.GY - o.top); }
function ground(c, o, towns) { var g = c.createLinearGradient(0, o.GY, 0, o.GY + 24); g.addColorStop(0, '#5d7a3e'); g.addColorStop(1, '#3f5a2a'); c.fillStyle = g; c.fillRect(o.L, o.GY, o.R - o.L, 24);
  (towns || []).forEach(function (tw) { house(c, tw.x - 22, o.GY, 1.05); house(c, tw.x + 10, o.GY, .9); tree(c, tw.x + 40, o.GY, 1); }); }
function airMasses(c, o) {
  /* 따뜻한 공기는 위 전체 · 찬 공기는 전선면 아래 */
  c.fillStyle = 'rgba(255,140,80,.20)'; c.fillRect(o.L, o.top, o.R - o.L, o.GY - o.top);
  c.beginPath(); c.moveTo(o.L, o.GY); for (var x = o.L; x <= Math.min(o.R, o.xf); x += 6) c.lineTo(x, o.GY - hOf(o, x)); c.lineTo(Math.min(o.R, o.xf), o.GY); c.closePath();
  var g = c.createLinearGradient(0, o.GY - o.cap, 0, o.GY); g.addColorStop(0, 'rgba(70,140,230,.55)'); g.addColorStop(1, 'rgba(60,120,210,.78)'); c.fillStyle = g; c.fill();
  /* 전선면 */
  c.strokeStyle = '#ffffff'; c.lineWidth = 3.5; c.setLineDash([12, 8]); c.beginPath(); var st = false;
  for (x = o.L; x <= Math.min(o.R, o.xf); x += 4) { var h = hOf(o, x); if (h > o.cap * .97 && x < o.xf - 30) continue; if (!st) { c.moveTo(x, o.GY - h); st = true; } else c.lineTo(x, o.GY - h); }
  c.stroke(); c.setLineDash([]);
}
/* 구름·비: mode 별 자리 (그림 좌표). 마을 날씨 계산에도 씀 */
function wxAt(o, x) {
  var a = o.a || 0, r = { cloud: 0, cname: '맑음', rain: 0, rname: '비 없음', cold: x < o.xf ? 1 : 0 };
  r.temp = 1 - sm((o.xf - x + 18) / 36);
  if (a < .3) return r;
  if (o.mode === 'C') { if (x > o.xf - 150 && x < o.xf + 60) { r.cloud = 2; r.cname = '높이 솟은 구름'; } if (x > o.xf - 150 && x < o.xf + 15) { r.rain = 2; r.rname = '강한 비'; } }
  else if (o.mode === 'W' || o.mode === 'S') { var far = o.mode === 'S' ? 340 : 640, rf = o.mode === 'S' ? 230 : 380;
    if (x > o.xf - far && x < o.xf + 20) { r.cloud = 1; r.cname = '넓게 퍼진 구름'; } if (x > o.xf - rf && x < o.xf - 4) { r.rain = 1; r.rname = '약한 비'; } }
  return r;
}
function weather(c, o) {
  var a = o.a || 0, t = o.t || 0, GY = o.GY; if (a < .02) return;
  c.save(); c.beginPath(); c.rect(o.L, o.top, o.R - o.L, o.GY - o.top); c.clip();
  if (o.mode === 'C') {
    /* 전선 앞쪽에서 따뜻한 공기가 빠르게 들려 올라감 */
    for (var i = 0; i < 3; i++) { var ph = (t * .9 + i / 3) % 1, ax = o.xf + 26 + i * 16, ay = GY - 20 - ph * 200; c.globalAlpha = a * Math.sin(ph * Math.PI); arrow(c, ax, ay, ax - 8, ay - 54, '#ffb37a', 5); } c.globalAlpha = 1;
    rain(c, o.xf - 150, o.xf + 15, GY - 200, GY, 2, t, a);
    tower(c, o.xf - 40, GY - 190, o.top + 26, 230, a);
  } else if (o.mode === 'W' || o.mode === 'S') {
    var far = o.mode === 'S' ? 340 : 640, rf = o.mode === 'S' ? 230 : 380;
    for (i = 0; i < 4; i++) { var p2 = (t * .35 + i / 4) % 1, x2 = o.xf - 40 - p2 * 420, y2 = GY - hOf(o, x2) - 16; c.globalAlpha = a * Math.sin(p2 * Math.PI) * .9; arrow(c, x2 + 28, GY - hOf(o, x2 + 28) - 16, x2 - 30, GY - hOf(o, x2 - 30) - 18, '#ffb37a', 4); } c.globalAlpha = 1;
    rain(c, o.xf - rf, o.xf - 4, GY - 120, GY, 1, t, a);
    sheet(c, o.xf + 10, o.xf - far, function (x) { return GY - Math.max(hOf(o, x), 0) - 26 - (o.xf - x) * .05; }, function (x) { var d = (o.xf - x) / far; return 70 * (1 - d) + 12; }, a);
  }
  c.restore();
}
function townCard(c, x, y, w, h, name, r, active) {
  rr(c, x, y, w, h, 14, active ? 'rgba(255,214,10,.12)' : 'rgba(255,255,255,.07)'); if (active) { c.strokeStyle = 'rgba(255,214,10,.7)'; c.lineWidth = 2; c.stroke(); }
  txt(c, name, x + 16, y + 34, '#fff', 22, 'left', 900);
  var col = [x + 122, x + 290, x + 408];
  /* 구름 */ txt(c, '구름', col[0], y + 30, '#c7c7cc', 16, 'left', 700); txt(c, r.cname, col[0], y + 60, '#fff', 17, 'left', 800);
  /* 비 */ txt(c, '비', col[1], y + 30, '#c7c7cc', 16, 'left', 700); txt(c, r.rname, col[1], y + 60, r.rain === 2 ? '#8fd0ff' : '#fff', 17, 'left', 800);
  for (var i = 0; i < r.rain * 2; i++) { var dx = col[1] + 6 + i * 13, dy = y + 82; c.fillStyle = '#9fd8ff'; c.beginPath(); c.moveTo(dx, dy - 8); c.quadraticCurveTo(dx + 5, dy, dx, dy + 4); c.quadraticCurveTo(dx - 5, dy, dx, dy - 8); c.fill(); }
  /* 기온 */ txt(c, '기온', col[2], y + 30, '#c7c7cc', 16, 'left', 700);
  var bw = w - (col[2] - x) - 18; rr(c, col[2], y + 44, bw, 14, 7, 'rgba(255,255,255,.14)'); rr(c, col[2], y + 44, Math.max(14, bw * (.25 + .6 * r.temp)), 14, 7, r.temp > .5 ? '#ff8a3d' : '#5ab8ff');
  txt(c, r.temp > .5 ? '높은 편' : '낮은 편', col[2], y + 82, '#e5e5ea', 17, 'left', 800);
}
function wxText(r) { return r.cname + ' · ' + r.rname + ' · 기온 ' + (r.temp > .5 ? '높은 편' : '낮은 편'); }

/* ============================================================
   1. 칸막이 수조
   ============================================================ */
function createTank() {
  var W = 1120, H = 760, out = [], S, t = 0;
  var TX = 70, TW = 980, TY = 250, TB = 610, MID = TX + TW / 2, WT = 268;          /* 물 윗면 WT */
  var TH = [{ x: 190 }, { x: 930 }], TT = 70, TBb = 330;                           /* 온도 정하는 온도계 (위 TT · 아래 TBb) */
  function reset() { S = { TL: 12, TR: 38, lift: 0, pull: false, Lf: 0, settle: 0, run: false, slow: false, drag: null, ever: false, tStart: 0, mixW: 0, logged: false, trials: {}, reveal: S ? S.reveal : 0, same: false, tip: '' }; }
  reset();
  function dT() { return S.TR - S.TL; }
  function speed() { return 24 * Math.sqrt(Math.abs(dT())); }                         /* px/s (모형) : 밀도 차가 클수록 빠름 */
  function colY(T) { return lerp(TBb - 22, TT + 18, (T - 5) / 40); }
  function wcol(T, dye) { var u = clamp((T - 5) / 40, 0, 1); if (dye) return 'rgba(' + Math.round(lerp(30, 95, u)) + ',' + Math.round(lerp(105, 140, u)) + ',' + Math.round(lerp(230, 225, u)) + ',.9)';
    return 'rgba(' + Math.round(lerp(205, 255, u)) + ',' + Math.round(lerp(228, 226, u)) + ',' + Math.round(lerp(245, 205, u)) + ',.55)'; }
  function step(dt) {
    t += dt; var d = dt * (S.slow ? .25 : 1);
    if (S.pull) S.lift = Math.min(1, S.lift + dt * 2.2);
    if (S.lift > .3 && !S.run) { S.run = true; S.tStart = 0; }
    if (S.run) { S.tStart += d;
      if (Math.abs(dT()) < 1) { S.mixW = Math.min(150, S.mixW + d * 12); if (S.tStart > 5 && !S.logged) { S.logged = true; S.same = true; S.trials['0'] = 1;
          out.push('두 물 모두 <b>' + S.TL + ' ℃</b> (차이 0) → 아래로 파고들지 않고, 경계에서 <b>천천히 섞이기만</b> 해요'); } }
      else { S.Lf = Math.min(TW / 2, S.Lf + speed() * d);
        if (S.Lf >= TW / 2) { S.settle = Math.min(1, S.settle + d / 2.6); if (!S.logged) { S.logged = true; S.trials[String(Math.abs(dT()))] = 1;
          var dyeCold = S.TL < S.TR;
          out.push('파란 물 <b>' + S.TL + ' ℃</b> · 오른쪽 물 <b>' + S.TR + ' ℃</b> (차이 ' + Math.abs(dT()) + ' ℃) → ' + (dyeCold ? '차가운 파란 물이 <b>아래로 파고들고</b> 따뜻한 물은 위로' : '따뜻한 파란 물이 <b>위로 올라타고</b> 차가운 물은 아래로') + ' · 끝까지 ' + S.tStart.toFixed(1) + '초(모형)'); } } }
    }
  }
  function ifaceY(x) { var sg = dT() > 0 ? 1 : -1, L = Math.max(1, S.Lf), xa = MID - sg * L, xb = MID + sg * L, u = (x - xa) / (xb - xa), y = u <= 0 ? WT : u >= 1 ? TB : lerp(WT, TB, u);
    var wave = (1 - S.settle) * 7 * Math.sin(x * .05 - t * 3) * Math.sin(clamp(u, 0, 1) * Math.PI);
    return lerp(y + wave, (WT + TB) / 2, sm(S.settle)); }
  function draw(c) {
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1d2a3a'); g.addColorStop(1, '#2c3b4e'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    g = c.createLinearGradient(0, TB + 10, 0, H); g.addColorStop(0, '#6a5038'); g.addColorStop(1, '#3a2c1f'); c.fillStyle = g; c.fillRect(0, TB + 14, W, H - TB - 14);
    c.fillStyle = '#d9e3ee'; c.fillRect(TX, TY, TW, TB - TY); c.save(); c.beginPath(); c.rect(TX, WT, TW, TB - WT); c.clip();
    c.fillStyle = wcol(S.TR, false); c.fillRect(TX, WT, TW, TB - WT);
    if (!S.run || Math.abs(dT()) < 1) { var w = S.mixW, gg = c.createLinearGradient(MID - w - 1, 0, MID + w + 1, 0); gg.addColorStop(0, wcol(S.TL, true)); gg.addColorStop(1, 'rgba(60,130,235,0)');
      c.fillStyle = wcol(S.TL, true); c.fillRect(TX, WT, TW / 2 - w, TB - WT); if (w > 0) { c.fillStyle = gg; c.fillRect(MID - w - 1, WT, 2 * w + 2, TB - WT); } }
    else { var dense = dT() > 0, x; c.beginPath();
      if (dense) { c.moveTo(TX, TB); for (x = TX; x <= TX + TW; x += 6) c.lineTo(x, ifaceY(x)); c.lineTo(TX + TW, TB); }
      else { c.moveTo(TX, WT); for (x = TX; x <= TX + TW; x += 6) c.lineTo(x, ifaceY(x)); c.lineTo(TX + TW, WT); }
      c.closePath(); c.fillStyle = wcol(S.TL, true); c.fill();
      if (S.Lf > 20 && S.Lf < TW / 2 - 40) { var sg = dense ? 1 : -1, hx = MID + sg * S.Lf, hy = dense ? TB - 24 : WT + 24; c.beginPath(); c.ellipse(hx - sg * 16, hy, 30, 24, 0, 0, 6.2832); c.fill(); } }
    c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2; c.beginPath(); for (x = TX; x <= TX + TW; x += 8) { var yy = WT + 2 + Math.sin(x * .04 + t * 2) * 1.5; if (x === TX) c.moveTo(x, yy); else c.lineTo(x, yy); } c.stroke();
    c.restore();
    c.strokeStyle = 'rgba(220,235,255,.9)'; c.lineWidth = 5; c.beginPath(); c.moveTo(TX - 2, TY); c.lineTo(TX - 2, TB + 2); c.lineTo(TX + TW + 2, TB + 2); c.lineTo(TX + TW + 2, TY); c.stroke();
    
    /* 칸막이 */ var py = TY - 30 - S.lift * 420;
    rr(c, MID - 7, py, 14, TB - TY + 30, 4, 'rgba(235,240,248,.95)'); c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 1.5; c.stroke();
    if (py > -40) { rr(c, MID - 42, py - 36, 84, 36, 12, '#ffd60a'); txt(c, '칸막이', MID, py - 11, '#1c1c1e', 19, 'center', 900); }
    if (!S.ever) { hand(c, MID + 56, py - 4, 1.2); arrow(c, MID + 82, py + 34, MID + 82, py - 40, '#ffd60a', 5); txt(c, '위로 끌어 빼기', MID + 104, py + 10, '#ffd60a', 18, 'left', 900); }
    /* 온도계 (온도 정하기) */
    [0, 1].forEach(function (i) { var T = i ? S.TR : S.TL, x = TH[i].x, cy = colY(T);
      rr(c, x - 12, TT, 24, TBb - TT, 12, 'rgba(240,244,250,.92)'); dot(c, x, TBb + 4, 19, '#ff453a'); c.fillStyle = '#ff453a'; c.fillRect(x - 6, cy, 12, TBb - cy);
      for (var m = 0; m <= 4; m++) { var y2 = lerp(TBb - 22, TT + 18, m / 4); c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 12, y2); c.lineTo(x - 4, y2); c.stroke(); }
      dot(c, x, cy, 16, S.run ? '#8e8e93' : '#ff9f0a'); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.arc(x, cy, 16, 0, 6.2832); c.stroke();
      tagBox(c, T + ' ℃', x + (i ? -34 : 34), cy + 8, '#fff', 22, null, i ? 'right' : 'left');
      txt(c, i ? '오른쪽 물 (색 없음)' : '왼쪽 물 (파란 색소)', x + (i ? 24 : -24), 46, i ? '#ffd9b0' : '#9fd0ff', 19, i ? 'right' : 'left', 900); });
    if (!S.run) txt(c, '주황 손잡이를 위아래로 끌어 두 물의 온도를 정해요', W / 2 - 60, H - 88, 'rgba(255,255,255,.88)', 19, 'center', 800);
    else if (S.tip) tagBox(c, S.tip, W / 2, 200, '#ff9f0a', 18);
    rr(c, W - 196, H - 66, 180, 48, 14, S.slow ? '#0a84ff' : 'rgba(255,255,255,.14)'); txt(c, S.slow ? '느리게: 켜짐' : '느리게 보기', W - 106, H - 34, '#fff', 20, 'center', 900);
    if (S.reveal && S.run && Math.abs(dT()) >= 1) { var dn = dT() > 0, L = S.settle > .5 ? 260 : Math.max(120, S.Lf * .6);
      tagBox(c, '더 차가운 물 → 무거워 아래로', MID + (dn ? L : -L), TB - 34, '#bfe6ff', 19);
      tagBox(c, '더 따뜻한 물 → 가벼워 위로', MID + (dn ? -L : L) * .8, WT + 74, '#ffd9b0', 19);
      if (S.settle < .5) tagBox(c, '기울어진 경계면', MID + (dn ? 70 : -70), (WT + TB) / 2 + 6, '#ffd60a', 20); }
    txt(c, '간단히 그린 그림 · 물의 움직임은 비교용 모형 · 실제 실험은 뜨거운 물에 데지 않게', 18, H - 24, 'rgba(255,255,255,.72)', 15, 'left', 700);
  }
  function down(x, y) {
    if (x > W - 196 && x < W - 16 && y > H - 66 && y < H - 18) { S.slow = !S.slow; return false; }
    var py = TY - 30 - S.lift * 420;
    if (!S.pull && Math.abs(x - MID) < 70 && y > py - 50 && y < py + 140) { S.drag = { k: 'lift', dy: y, l0: S.lift }; S.ever = true; return true; }
    for (var i = 0; i < 2; i++) { var T = i ? S.TR : S.TL;
      if (Math.abs(x - TH[i].x) < 44 && Math.abs(y - colY(T)) < 44) { if (S.run) { S.tip = '처음으로를 누르고 온도를 바꿔요'; return true; } S.drag = { k: 'T', i: i }; S.tip = ''; return true; } }
    return false; }
  function move(x, y) { if (!S.drag) return;
    if (S.drag.k === 'lift') { S.lift = clamp(S.drag.l0 + (S.drag.dy - y) / 420, 0, 1); if (S.lift > .15) { S.pull = true; S.drag = null; } }
    else { var T = Math.round(lerp(5, 45, clamp((TBb - 22 - y) / (TBb - 22 - TT - 18), 0, 1))); if (S.drag.i) S.TR = T; else S.TL = T; } }
  function up() { if (S.drag && S.drag.k === 'lift' && !S.pull) S.lift = 0; S.drag = null; }
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
    take: function () { var o = out; out = []; return o; }, info: function () { return { n: Object.keys(S.trials).length, same: S.same, reveal: S.reveal }; }, reveal: function (v) { S.reveal = v; } };
}

/* ============================================================
   2. 전선 만들기 (단면 + 위에서 본 지도 + 두 마을 날씨)
   위 단추로 「찬 공기가 밀고 들어올 때」 · 「따뜻한 공기가 밀고 들어올 때」를 고르고, 그 공기 손잡이를 끌어 민다
   ============================================================ */
function createFront() {
  var W = 1120, H = 760, out = [], S, t = 0;
  var TAB = [{ x: 20, w: 400, n: '찬 공기가 밀고 들어올 때', m: 'C' }, { x: 434, w: 430, n: '따뜻한 공기가 밀고 들어올 때', m: 'W' }];
  var MAP = { x: 20, y: 82, w: 1080, h: 96 }, TOP = 194, GY = 548, X0 = 20, X1 = 1100;
  var TW = [{ k: 'A', x: 400 }, { k: 'B', x: 720 }];
  var K = { N: .8, C: 2.4, W: .30 }, CAP = { C: 250, W: 290 }, START = { C: 130, W: 990 };
  function reset(m) { m = m || 'C'; S = { m: m, xf: START[m], k: K.N, a: 0, drag: null, push: false, logs: S ? S.logs : {}, seen: S ? S.seen : {}, snap: {}, rainW: { A: 0, B: 0 }, maxR: { A: 0, B: 0 }, reveal: S ? S.reveal : 0, tip: '' }; }
  reset('C');
  function mode() { return S.push ? S.m : 'N'; }
  function O() { return { L: X0, R: X1, top: TOP, GY: GY, xf: S.xf, k: S.k, cap: CAP[S.m], mode: mode(), a: S.a, t: t }; }
  function hdl() { return S.m === 'C' ? { x: Math.max(64, S.xf - 150), y: GY - 74 } : { x: Math.min(X1 - 54, S.xf + 150), y: GY - 120 }; }
  function step(dt) { t += dt; S.k += (K[mode()] - S.k) * (1 - Math.exp(-dt * 5)); S.a += ((S.push ? 1 : 0) - S.a) * (1 - Math.exp(-dt * 3)); }
  function draw(c) {
    c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
    TAB.forEach(function (b) { var on = S.m === b.m; rr(c, b.x, 16, b.w, 52, 14, on ? '#0a84ff' : 'rgba(255,255,255,.1)'); txt(c, b.n, b.x + b.w / 2, 51, '#fff', 21, 'center', 900); });
    var o = O(), md = mode(), side = S.m === 'W' ? -1 : 1;
    /* 위에서 본 지도 */
    rr(c, MAP.x, MAP.y, MAP.w, MAP.h, 14, '#3e5a33'); c.save(); c.beginPath(); c.roundRect(MAP.x, MAP.y, MAP.w, MAP.h, 14); c.clip();
    c.fillStyle = 'rgba(70,140,230,.30)'; c.fillRect(MAP.x, MAP.y, S.xf - MAP.x, MAP.h); c.fillStyle = 'rgba(255,140,80,.18)'; c.fillRect(S.xf, MAP.y, MAP.x + MAP.w - S.xf, MAP.h);
    c.setLineDash([8, 8]); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(MAP.x, MAP.y + 70); c.lineTo(MAP.x + MAP.w, MAP.y + 70); c.stroke(); c.setLineDash([]);
    TW.forEach(function (tw) { house(c, tw.x, MAP.y + 74, .7); txt(c, tw.k, tw.x + 22, MAP.y + 90, '#fff', 16, 'left', 900); });
    frontLine(c, S.xf, MAP.y + 6, MAP.y + MAP.h - 6, md === 'N' ? 'N' : S.m, side, t);
    if (md !== 'N') arrow(c, S.xf + side * 34, MAP.y + 30, S.xf + side * 100, MAP.y + 30, '#ffd60a', 5);
    c.restore();
    tagBox(c, '위에서 본 지도 · 점선을 따라 자른 단면이 아래 그림', MAP.x + 8, MAP.y + 26, 'rgba(255,255,255,.88)', 14, 'rgba(10,14,22,.6)', 'left');
    /* 단면 */
    sky(c, o); airMasses(c, o); weather(c, o); ground(c, o, TW);
    TW.forEach(function (tw) { txt(c, tw.k + ' 마을', tw.x + 4, GY + 50, '#fff', 19, 'center', 900); });
    if (S.m === 'C') { if (S.xf > 260) txt(c, '찬 공기', clamp(S.xf > 420 ? S.xf - 280 : (X0 + S.xf) / 2, 70, 1040), GY - 100, '#dcecff', 21, 'center', 900);
      txt(c, '따뜻한 공기', S.xf > 700 ? 240 : clamp((S.xf + X1) / 2 + 60, 140, X1 - 90), TOP + 84, '#ffd9b0', 21, 'center', 900); }
    else { txt(c, '찬 공기', 90, GY - 26, '#dcecff', 21, 'center', 900); txt(c, '따뜻한 공기', clamp(S.xf + 330, 140, X1 - 90), TOP + 84, '#ffd9b0', 21, 'center', 900); }
    var p = hdl(), on = !!S.drag; dot(c, p.x, p.y, 30, S.m === 'C' ? 'rgba(61,155,255,.95)' : 'rgba(255,120,70,.95)'); c.strokeStyle = on ? '#ffd60a' : '#fff'; c.lineWidth = 4; c.beginPath(); c.arc(p.x, p.y, 30, 0, 6.2832); c.stroke();
    arrow(c, p.x - side * 13, p.y, p.x + side * 17, p.y, '#fff', 5); txt(c, S.m === 'C' ? '찬 공기 밀기' : '따뜻한 공기 밀기', clamp(p.x, 110, W - 130), p.y - 42, '#fff', 17, 'center', 900);
    if (!S.push) tagBox(c, S.m === 'C' ? '파란 손잡이를 오른쪽으로 끌어 밀어 봐요' : '주황 손잡이를 왼쪽으로 끌어 밀어 봐요', 560, TOP + 110, '#ffd60a', 21);
    else if (S.tip) tagBox(c, S.tip, 560, TOP + 110, '#ff9f0a', 19);
    if (S.reveal && md !== 'N') { tagBox(c, S.m === 'C' ? '한랭 전선' : '온난 전선', S.xf, GY + 50, S.m === 'C' ? '#9fd0ff' : '#ffb3a8', 19);
      tagBox(c, S.m === 'C' ? '한랭 전선: 전선면 가파름 · 전선 뒤 좁은 곳에 강한 비' : '온난 전선: 전선면 완만함 · 전선 앞 넓은 곳에 약한 비', 560, TOP + 30, '#fff', 18);
      tagBox(c, S.m === 'C' ? '삼각형 쪽으로 움직여요' : '반원 쪽으로 움직여요', 640, MAP.y + 26, S.m === 'C' ? '#9fd0ff' : '#ffb3a8', 15); }
    txt(c, '높이는 크게 과장(실제 전선면은 훨씬 완만) · 움직임은 아주 빠르게', X1 - 4, GY + 82, 'rgba(255,255,255,.72)', 14, 'right', 700);
    TW.forEach(function (tw, i) { var r = wxAt(o, tw.x), near = Math.abs(tw.x - S.xf) < 220 && S.push; townCard(c, 20 + i * 545, 648, 535, 104, tw.k + ' 마을', r, near); });
  }
  function track() { var o = O(); TW.forEach(function (tw) { var r = wxAt(o, tw.x), k = tw.k, cold = tw.x < S.xf; if (!S.snap[k]) S.snap[k] = { r: r, side: cold }; if (r.rain) S.maxR[k] = Math.max(S.maxR[k], r.rain); }); }
  function down(x, y) {
    for (var i = 0; i < 2; i++) { var b = TAB[i]; if (x > b.x && x < b.x + b.w && y > 16 && y < 68) { if (S.m !== b.m) reset(b.m); return false; } }
    var p = hdl(); if (Math.hypot(x - p.x, y - p.y) < 52) { S.drag = { dx: S.xf - x }; if (!S.push) { S.push = true; track(); } S.tip = ''; return true; } return false; }
  function move(x, y) { if (!S.drag) return; var nx = clamp(x + S.drag.dx, S.m === 'C' ? 110 : 250, S.m === 'C' ? 900 : 1010), px = S.xf;
    nx = S.m === 'C' ? Math.max(nx, S.xf) : Math.min(nx, S.xf); S.xf = nx;
    var o = O(); TW.forEach(function (tw) { if (wxAt(o, tw.x).rain) S.rainW[tw.k] += Math.abs(nx - px); }); track(); }
  function up() { if (!S.drag) return; S.drag = null; var w = S.m, left = false;
    TW.forEach(function (tw) { var key = w + tw.k, past = w === 'C' ? S.xf - tw.x : tw.x - S.xf; if (S.logs[key] || !S.snap[tw.k]) return;
      if (past < 0) { left = true; return; } if (past < 120) { left = true; return; }
      S.logs[key] = 1; S.seen[w] = 1; var a = S.snap[tw.k].r, b = wxAt(O(), tw.x), rw = S.rainW[tw.k];
      out.push('<b>' + (w === 'C' ? '찬 공기' : '따뜻한 공기') + '가 밀고 들어옴</b> → ' + tw.k + ' 마을<br>지나기 전: ' + wxText(a) + '<br>지날 때: <b>' + (S.maxR[tw.k] === 2 ? '강한 비' : S.maxR[tw.k] ? '약한 비' : '비 없음') + '</b>가 ' + (rw < 230 ? '<b>짧게</b>(좁은 곳)' : '<b>오래</b>(넓은 곳)') + ', ' + (w === 'C' ? '전선이 지나간 <b>뒤</b>' : '전선이 오기 <b>전</b>') + '<br>지난 뒤: ' + wxText(b)); });
    if (left) S.tip = '두 마을을 모두 지나도록 끝까지 밀어 봐요'; }
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(S.m); },
    take: function () { var o = out; out = []; return o; }, info: function () { return { n: Object.keys(S.logs).length, C: !!S.seen.C, W: !!S.seen.W, reveal: S.reveal, mode: S.m }; }, reveal: function (v) { S.reveal = v; } };
}

/* ============================================================
   3. 따라잡기(폐색) · 힘겨루기(정체)
   ============================================================ */
function createOcc() {
  var W = 1120, H = 760, out = [], S, t = 0;
  var TAB = [{ x: 20, w: 250, n: '① 따라잡기' }, { x: 284, w: 250, n: '② 힘겨루기' }];
  var MAP = { x: 20, y: 84, w: 1080, h: 96 }, TOP = 196, GY = 580, X0 = 20, X1 = 1100, CAP = 300;
  function reset(tab) { S = { tab: tab || 0, xc: 200, xw: 560, xc0: 200, xw0: 560, occ: false, drag: null, ever: false, done: {}, reveal: S ? S.reveal : 0,
    pc: 0, pw: 0, xf: 560, k: .8, mode: 'N', still: 0, rainT: 0, stLog: false, mvLog: {}, a: 0 }; }
  reset(0);
  function hC(x) { return x >= S.xc ? 0 : CAP * (1 - Math.exp(-(S.xc - x) * 2.4 / CAP)); }       /* 한랭 전선 뒤 찬 공기 */
  function hK(x) { return x <= S.xw ? 0 : CAP * .8 * (1 - Math.exp(-(x - S.xw) * .32 / (CAP * .8))); }  /* 온난 전선 앞 덜 찬 공기 */
  function step(dt) { t += dt;
    if (S.tab === 1 && S.ever) { var v = 120 * (S.pc - S.pw); S.xf = clamp(S.xf + v * dt, 200, 940); var md = Math.abs(S.pc - S.pw) < .08 ? 'S' : v > 0 ? 'C' : 'W';
      S.mode = md; S.k += ({ S: .30, C: 2.4, W: .30 }[md] - S.k) * (1 - Math.exp(-dt * 4)); S.a = Math.min(1, S.a + dt * 2);
      var o = { L: X0, R: X1, top: TOP, GY: GY, xf: S.xf, k: S.k, cap: 330, mode: S.mode, a: S.a, t: t };
      if (wxAt(o, 450).rain) S.rainT += dt;
      if (md === 'S' && S.pc > .15 && S.pw > .15 && !S.drag) { S.still += dt; if (S.still > 6 && !S.stLog) { S.stLog = true; S.done.S = 1;
          out.push('두 공기를 <b>비슷한 힘</b>으로 밀었어요 → 전선이 <b>거의 움직이지 않고</b>, 마을에 비가 오래 내려요 (비 온 시간 ' + S.rainT.toFixed(0) + '초, 모형)'); } }
      else { S.still = 0; if (md !== 'S') { S.stLog = false; if (!S.mvLog[md] && !S.drag) { S.mvLog[md] = 1; out.push(md === 'C' ? '찬 공기 힘이 더 세요 → 전선이 따뜻한 공기 쪽으로 움직여요' : '따뜻한 공기 힘이 더 세요 → 전선이 찬 공기 쪽으로 움직여요'); } } }
    }
  }
  function drawTabs(c) { TAB.forEach(function (b, i) { rr(c, b.x, 18, b.w, 52, 14, S.tab === i ? '#0a84ff' : 'rgba(255,255,255,.1)'); txt(c, b.n, b.x + b.w / 2, 53, '#fff', 22, 'center', 900); }); }
  function drawCatch(c) {
    var o = { L: X0, R: X1, top: TOP, GY: GY };
    sky(c, o); c.fillStyle = 'rgba(255,140,80,.20)'; c.fillRect(X0, TOP, X1 - X0, GY - TOP);
    /* 덜 찬 공기 (오른쪽 앞) */
    c.beginPath(); c.moveTo(Math.max(X0, S.xw), GY); for (var x = Math.max(X0, S.xw); x <= X1; x += 6) c.lineTo(x, GY - hK(x)); c.lineTo(X1, GY); c.closePath(); c.fillStyle = 'rgba(110,170,235,.55)'; c.fill();
    /* 찬 공기 (왼쪽 뒤) — 덜 찬 공기 아래로 파고듦 */
    c.beginPath(); c.moveTo(X0, GY); for (x = X0; x <= S.xc; x += 6) c.lineTo(x, GY - hC(x)); c.lineTo(S.xc, GY); c.closePath(); c.fillStyle = 'rgba(50,110,215,.8)'; c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 3; c.setLineDash([12, 8]); c.beginPath(); for (x = X0; x <= S.xc; x += 4) { if (x === X0) c.moveTo(x, GY - hC(x)); else c.lineTo(x, GY - hC(x)); } c.stroke();
    c.beginPath(); var st = false; for (x = S.xw; x <= X1; x += 4) { var hk = hK(x); if (S.occ && hk < hC(x)) { st = false; continue; } if (!st) { c.moveTo(x, GY - hk); st = true; } else c.lineTo(x, GY - hk); } c.stroke(); c.setLineDash([]);
    /* 구름·비 */
    c.save(); c.beginPath(); c.rect(X0, TOP, X1 - X0, GY - TOP); c.clip();
    if (!S.occ) { rain(c, S.xc - 140, S.xc + 12, GY - 190, GY, 2, t, 1); tower(c, S.xc - 36, GY - 180, TOP + 30, 200, 1);
      rain(c, S.xw + 8, Math.min(X1, S.xw + 300), GY - 120, GY, 1, t, 1);
      sheet(c, S.xw - 6, Math.min(X1 + 30, S.xw + 520), function (x) { return GY - hK(x) - 22; }, function (x) { return 60 * (1 - (x - S.xw) / 520) + 10; }, 1); }
    else { var xm = S.xc; rain(c, xm - 200, xm + 220, GY - 170, GY, 1, t, 1); rain(c, xm - 60, xm + 70, GY - 170, GY, 2, t, .8);
      sheet(c, xm + 10, xm + 420, function (x) { return GY - hK(x) - 26; }, function (x) { return 56 * (1 - (x - xm) / 440) + 10; }, 1); tower(c, xm - 10, GY - 230, TOP + 26, 170, .8);
      /* 따뜻한 공기가 땅에서 떨어져 밀려 올라감 */
      for (var i = 0; i < 3; i++) { var ph = (t * .6 + i / 3) % 1; c.globalAlpha = Math.sin(ph * Math.PI); arrow(c, xm - 40 + i * 40, GY - 230 - ph * 60, xm - 40 + i * 40, GY - 290 - ph * 60, '#ffb37a', 5); } c.globalAlpha = 1; }
    c.restore();
    ground(c, o, []);
    txt(c, '찬 공기', Math.max(X0 + 168, S.xc - 260), GY - 20, '#dcecff', 21, 'center', 900);
    txt(c, '따뜻한 공기', S.occ ? S.xc - 330 : (S.xc + S.xw) / 2, S.occ ? TOP + 40 : GY - 30, '#ffd9b0', 21, 'center', 900);
    txt(c, '덜 찬 공기', Math.min(X1 - 80, Math.max(S.xw, S.xc) + 210), GY - 20, '#e4f0ff', 21, 'center', 900);
    /* 손잡이: 한랭 전선 */
    if (!S.occ || S.xc < 1000) { var hx = S.xc - 150, hy = GY - 60; dot(c, hx, hy, 30, 'rgba(61,155,255,.92)'); c.strokeStyle = S.drag ? '#ffd60a' : '#fff'; c.lineWidth = 4; c.beginPath(); c.arc(hx, hy, 30, 0, 6.2832); c.stroke(); arrow(c, hx - 12, hy, hx + 18, hy, '#fff', 5);
      txt(c, '한랭 전선 끌기', Math.max(110, hx), hy - 44, '#fff', 17, 'center', 900); }
    if (!S.ever) tagBox(c, '파란 손잡이를 오른쪽으로 끌어 한랭 전선을 움직여요', 560, TOP + 120, '#ffd60a', 20);
    if (S.reveal && S.occ) tagBox(c, '폐색 전선 · 따뜻한 공기가 위로 들려요', S.xc, TOP + 92, '#e0b8ff', 20);
    /* 지도 */
    rr(c, MAP.x, MAP.y, MAP.w, MAP.h, 14, '#3e5a33'); c.save(); c.beginPath(); c.roundRect(MAP.x, MAP.y, MAP.w, MAP.h, 14); c.clip();
    if (!S.occ) { frontLine(c, S.xc, MAP.y + 6, MAP.y + MAP.h - 6, 'C', 1, t); frontLine(c, S.xw, MAP.y + 6, MAP.y + MAP.h - 6, 'W', 1, t); }
    else frontLine(c, S.xc, MAP.y + 6, MAP.y + MAP.h - 6, 'O', 1, t);
    c.restore(); txt(c, '위에서 본 지도', MAP.x + 10, MAP.y + 22, 'rgba(255,255,255,.85)', 15, 'left', 800);
    if (S.reveal) { if (!S.occ) { tagBox(c, '한랭 전선', S.xc, MAP.y + MAP.h - 12, '#9fd0ff', 15); tagBox(c, '온난 전선', S.xw, MAP.y + MAP.h - 12, '#ffb3a8', 15); } else tagBox(c, '폐색 전선 (보라)', S.xc + 30, MAP.y + MAP.h - 12, '#e0b8ff', 15, null, 'left'); }
    /* 아래 상태 */
    rr(c, 20, 640, 1080, 108, 14, 'rgba(255,255,255,.07)');
    var gap = Math.max(0, S.xw - S.xc);
    txt(c, S.occ ? '두 전선이 겹쳤어요' : '두 전선 사이 거리', 44, 684, '#c7c7cc', 19, 'left', 800);
    rr(c, 44, 700, 520, 18, 9, 'rgba(255,255,255,.14)'); if (gap > 0) rr(c, 44, 700, 520 * clamp(gap / 400, 0, 1), 18, 9, '#ffb37a');
    txt(c, S.occ ? '땅에 닿은 따뜻한 공기: 없음' : '땅에 닿은 따뜻한 공기: 있음', 620, 724, '#fff', 21, 'left', 900);
    txt(c, '한랭 전선이 온난 전선보다 빨리 움직여요', 620, 678, '#c7c7cc', 17, 'left', 700);
  }
  function drawPush(c) {
    var o = { L: X0, R: X1, top: TOP, GY: GY, xf: S.xf, k: S.k, cap: 330, mode: S.mode, a: S.a, t: t };
    sky(c, o); airMasses(c, o); weather(c, o); ground(c, o, [{ x: 450 }]);
    txt(c, '마을', 444, GY + 48, '#fff', 19, 'center', 900);
    txt(c, '찬 공기', Math.max(X0 + 70, S.xf - 330), GY - 22, '#dcecff', 22, 'center', 900); txt(c, '따뜻한 공기', Math.min(X1 - 90, S.xf + 230), TOP + 44, '#ffd9b0', 22, 'center', 900);
    /* 미는 힘 화살표 (끝을 끌어 길이를 정함) */
    var cx0 = 70, cy = GY - 60, cL = 40 + S.pc * 200, wx0 = 1050, wy = TOP + 150, wL = 40 + S.pw * 200;
    arrow(c, cx0, cy, cx0 + cL, cy, '#3d9bff', 14); dot(c, cx0 + cL, cy, 17, '#fff'); dot(c, cx0 + cL, cy, 10, '#3d9bff'); txt(c, '찬 공기가 미는 힘', cx0, cy - 26, '#bfe0ff', 17, 'left', 900);
    arrow(c, wx0, wy, wx0 - wL, wy, '#ff7a45', 14); dot(c, wx0 - wL, wy, 17, '#fff'); dot(c, wx0 - wL, wy, 10, '#ff7a45'); txt(c, '따뜻한 공기가 미는 힘', wx0, wy - 26, '#ffd0b8', 17, 'right', 900);
    if (!S.ever) tagBox(c, '두 화살표의 끝을 끌어 미는 힘을 정해요', 560, TOP + 120, '#ffd60a', 20);
    if (S.reveal && S.mode === 'S') tagBox(c, '정체 전선 · 한곳에 오래 머물러 비가 오래 와요', 560, TOP + 92, '#fff', 19);
    /* 지도 */
    rr(c, MAP.x, MAP.y, MAP.w, MAP.h, 14, '#3e5a33'); c.save(); c.beginPath(); c.roundRect(MAP.x, MAP.y, MAP.w, MAP.h, 14); c.clip();
    c.fillStyle = 'rgba(70,140,230,.28)'; c.fillRect(MAP.x, MAP.y, S.xf - MAP.x, MAP.h); house(c, 450, MAP.y + 76, .7);
    frontLine(c, S.xf, MAP.y + 6, MAP.y + MAP.h - 6, S.mode, S.mode === 'W' ? -1 : 1, t);
    c.restore(); txt(c, '위에서 본 지도', MAP.x + 10, MAP.y + 22, 'rgba(255,255,255,.85)', 15, 'left', 800);
    if (S.reveal && S.mode === 'S') tagBox(c, '정체 전선 기호', S.xf + 30, MAP.y + MAP.h - 12, '#fff', 15, null, 'left');
    /* 아래 상태 */
    rr(c, 20, 640, 1080, 108, 14, 'rgba(255,255,255,.07)');
    var v = S.pc - S.pw; txt(c, '전선의 움직임', 44, 684, '#c7c7cc', 19, 'left', 800);
    txt(c, Math.abs(v) < .08 ? '거의 멈춤' : v > 0 ? '따뜻한 공기 쪽으로 →' : '← 찬 공기 쪽으로', 44, 722, '#fff', 24, 'left', 900);
    txt(c, '마을에 비가 내린 시간', 560, 684, '#c7c7cc', 19, 'left', 800); rr(c, 560, 700, 500, 18, 9, 'rgba(255,255,255,.14)'); rr(c, 560, 700, Math.max(18, 500 * clamp(S.rainT / 20, 0, 1)), 18, 9, '#8fd0ff');
    txt(c, S.rainT.toFixed(0) + '초 (모형)', 1060, 740, '#e5e5ea', 17, 'right', 800);
  }
  function draw(c) { c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H); drawTabs(c); if (S.tab === 0) drawCatch(c); else drawPush(c);
    txt(c, '높이 과장 · 움직임은 아주 빠르게', X1, 52, 'rgba(255,255,255,.7)', 15, 'right', 700); }
  function down(x, y) {
    for (var i = 0; i < 2; i++) { var b = TAB[i]; if (x > b.x && x < b.x + b.w && y > 18 && y < 70) { if (S.tab !== i) { var r = S.reveal, d = S.done, ev = S.ever; reset(i); S.reveal = r; S.done = d; } return false; } }
    if (S.tab === 0) { var hx = S.xc - 150, hy = GY - 60; if (Math.hypot(x - hx, y - hy) < 52) { S.drag = { dx: S.xc - x }; S.ever = true; return true; } return false; }
    var cL = 40 + S.pc * 200, wL = 40 + S.pw * 200;
    if (Math.hypot(x - (70 + cL), y - (GY - 60)) < 46) { S.drag = { k: 'c' }; S.ever = true; return true; }
    if (Math.hypot(x - (1050 - wL), y - (TOP + 150)) < 46) { S.drag = { k: 'w' }; S.ever = true; return true; }
    return false; }
  function move(x, y) { if (!S.drag) return;
    if (S.tab === 0) { var nx = clamp(x + S.drag.dx, S.xc, 1000); S.xc = nx; if (!S.occ) S.xw = S.xw0 + .35 * (S.xc - S.xc0); if (!S.occ && S.xc >= S.xw) { S.occ = true; S.done.O = 1;
        out.push('빠른 <b>한랭 전선</b>이 <b>온난 전선</b>을 따라잡았어요 → 따뜻한 공기가 <b>땅에서 떨어져 위로</b> 밀려 올라가요. 땅에는 두 찬 공기만 남아요'); }
      if (S.occ) S.xw = Math.min(S.xw + (nx - S.xw) * .02, S.xc); return; }
    if (S.drag.k === 'c') S.pc = clamp((x - 70 - 40) / 200, 0, 1); else S.pw = clamp((1050 - 40 - x) / 200, 0, 1); }
  function up() { S.drag = null; }
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { var r = S.reveal, d = S.done, tb = S.tab; reset(tb); S.reveal = r; S.done = d; },
    take: function () { var o = out; out = []; return o; }, info: function () { return { n: Object.keys(S.done).length, O: !!S.done.O, S: !!S.done.S, reveal: S.reveal, tab: S.tab }; }, reveal: function (v) { S.reveal = v; } };
}

window.WX12 = { createTank: createTank, createFront: createFront, createOcc: createOcc,
  /* 장면 그림용 */
  section: function (c, o, towns) { sky(c, o); airMasses(c, o); weather(c, o); ground(c, o, towns || []); }, wxAt: wxAt, frontLine: frontLine, tower: tower, sheet: sheet, rain: rain, puff: puff, house: house, tree: tree, hOf: hOf };
})();
