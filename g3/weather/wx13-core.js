/* 날씨와 기후 변화 13차시 「고기압과 저기압 · 중위도 저기압」 실험 core (교사 화면 · 학생 태블릿 공용, 전역 WX13)
   - createPress : 오른쪽 기압 그래프의 가운데 손잡이를 위아래로 끌어 가운데 기압을 주위보다 낮게·높게 바꿈
                   → 위에서 본 모습(등압선 · 공기 흐름)과 옆에서 본 모습(모여 올라감·내려와 퍼짐, 구름·비)이 연속으로 바뀜
   - createSheet : 꾸민 위성 사진 위에 투명한 일기도를 끌어 겹친 뒤 A~D를 눌러 기압과 하늘을 표로 모음 → 저기압 = 구름, 고기압 = 맑음 찾기
   - createPass  : 중위도 저기압(온난 전선 · 한랭 전선)을 동쪽으로 끌어 보내며 한 마을의 하늘과 기온을 차례로 기록 (서쪽으로 끌면 시간 되감기)
   과학 약속
   · 기압이 주위보다 낮은 곳 = 저기압, 높은 곳 = 고기압. 등압선 = 기압이 같은 곳을 이은 선
   · 저기압: 땅 가까이 공기가 모여들어 올라감 → 단열 팽창으로 식어 구름·비 (흐림)
     고기압: 위에서 공기가 내려와 땅 가까이에서 퍼져 나감 → 구름이 생기기 어려움 (맑음). 맑음은 구름이 하나도 없다는 뜻이 아님
   · 북반구에서 관측되는 바람: 저기압은 시계 반대 방향으로 돌며 모여들고, 고기압은 시계 방향으로 돌며 퍼져 나감
     (휘는 까닭 = 전향력은 5차시 도전에서 다룸. 여기서는 「관측되는 모양」으로만 그림)
   · 중위도 저기압: 남동쪽에 온난 전선, 남서쪽에 한랭 전선을 달고 편서풍을 따라 대체로 서 → 동으로 이동
     마을에는 차례로 ① 구름이 끼기 시작 ② 온난 전선 앞 넓은 곳에 층운형 구름·약한 비가 오래 ③ 온난 전선이 지나면 맑고 기온이 오름(두 전선 사이)
     ④ 한랭 전선 뒤 좁은 곳에 적운형 구름·강한 소나기 ⑤ 지나가면 맑고 기온이 내려감
   · 크기·빠르기는 과장, 기압·기온 숫자는 꾸민 예시. 폐색·정체 전선, 저기압의 일생, 일기 기호는 다루지 않음
   공통 틀: step(dt) · draw(c) · down(x,y) · move(x,y) · up() · take() · info() · reset() · reveal(n) · 캔버스 1120×760
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
var F = 'Pretendard Variable, Pretendard, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 24) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function rr(c, x, y, w, h, r, fill) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } }
function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
function arrow(c, x1, y1, x2, y2, col, w) { w = w || 4; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .45, Math.max(9, w * 2.1)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.fill(); }
function tagBox(c, s, x, y, col, px, bg, al) { px = px || 20; c.font = '700 ' + px + 'px ' + F; var w = c.measureText(s).width + 22, x0 = al === 'left' ? x : al === 'right' ? x - w : x - w / 2; rr(c, x0, y - px * 1.05, w, px * 1.55, 9, bg || 'rgba(10,14,22,.82)'); txt(c, s, x0 + w / 2, y, col, px); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function lerp(a, b, u) { return a + (b - a) * u; }
function sm(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
function hsh(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function hand(c, x, y, s, col) { s = s || 1; c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col || '#ffd60a'; c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 2;
  c.beginPath(); c.roundRect(-11, -4, 22, 24, 7); c.fill(); c.stroke(); [[-10, -16], [-4, -22], [2, -22], [8, -18]].forEach(function (p) { c.beginPath(); c.roundRect(p[0], p[1], 5.5, 22, 3); c.fill(); c.stroke(); }); c.restore(); }

/* ---------- 구름 · 비 ---------- */
function puff(c, x, y, r, a, tint) { if (a < .02 || r < 1) return; var g = c.createRadialGradient(x - r * .3, y - r * .35, r * .1, x, y, r); g.addColorStop(0, 'rgba(255,255,255,' + a + ')'); g.addColorStop(.65, (tint || 'rgba(214,222,232,') + a * .92 + ')'); g.addColorStop(1, (tint || 'rgba(200,210,222,') + '0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
/* 위로 높이 솟는 구름(적운형) */
function tower(c, x, yb, yt, w, a) { if (a < .02) return; var h = yb - yt, P = [];
  for (var i = 0; i < 46; i++) { var v = hsh(i), u = hsh(i + 77) * 2 - 1, anv = v > .84, ww = anv ? w * 1.7 : w * (.55 + .35 * v), y = yb - v * h + (anv ? (v - .84) * h * .4 : 0);
    P.push([x + u * ww * .5, y, w * (anv ? .11 : .15) * (.8 + .45 * hsh(i + 13)), v]); }
  P.sort(function (p, q) { return q[1] - p[1]; });
  P.forEach(function (p) { puff(c, p[0], p[1], p[2], a, p[3] < .3 ? 'rgba(150,160,176,' : 'rgba(214,222,232,'); }); }
/* 옆으로 넓게 퍼진 구름(층운형) : x0~x1, 바닥 yb, 두께 th */
function layer(c, x0, x1, yb, th, a, dark) { if (a < .02 || x1 <= x0) return; var n = Math.max(6, Math.round((x1 - x0) / 16)), i, x;
  c.beginPath(); for (i = 0; i <= n; i++) { x = lerp(x0, x1, i / n); var y = yb - th - 5 * Math.sin(x * .07); if (!i) c.moveTo(x, y); else c.lineTo(x, y); }
  for (i = n; i >= 0; i--) { x = lerp(x0, x1, i / n); c.lineTo(x, yb + 3 * Math.sin(x * .11)); } c.closePath();
  var g = c.createLinearGradient(0, yb - th, 0, yb); g.addColorStop(0, 'rgba(232,236,242,' + .93 * a + ')'); g.addColorStop(1, dark ? 'rgba(118,126,140,' + .95 * a + ')' : 'rgba(165,174,188,' + .9 * a + ')'); c.fillStyle = g; c.fill(); }
/* 비 줄기 : kind 2 강한 비, 1 약한 비 */
function rain(c, xa, xb, ytop, yb, kind, t, a) { if (a < .02 || xb <= xa) return; var heavy = kind === 2, n = Math.round((xb - xa) / (heavy ? 8 : 20));
  c.strokeStyle = heavy ? 'rgba(150,200,255,' + .95 * a + ')' : 'rgba(170,210,250,' + .75 * a + ')'; c.lineWidth = heavy ? 3 : 1.8; c.lineCap = 'round'; c.beginPath();
  for (var i = 0; i < n; i++) { var x = xa + ((i * 37.7) % 1 + i) / n * (xb - xa), L = heavy ? 26 : 12, sp = heavy ? 420 : 150, y = ytop + ((i * 53.1 + t * sp) % (yb - ytop)); c.moveTo(x, y); c.lineTo(x - (heavy ? 4 : 2), Math.min(yb, y + L)); }
  c.stroke(); }
function sun(c, x, y, r, a, t) { if (a < .02) return; c.globalAlpha = a; c.strokeStyle = '#ffd60a'; c.lineWidth = 4; for (var i = 0; i < 10; i++) { var q = i / 10 * 6.2832 + t * .3; c.beginPath(); c.moveTo(x + Math.cos(q) * (r + 8), y + Math.sin(q) * (r + 8)); c.lineTo(x + Math.cos(q) * (r + 20), y + Math.sin(q) * (r + 20)); c.stroke(); }
  dot(c, x, y, r, '#ffd60a'); c.globalAlpha = 1; }
function house(c, x, y, s, col) { s = s || 1; c.fillStyle = col || '#f2e6d0'; c.fillRect(x - 13 * s, y - 16 * s, 26 * s, 16 * s); c.fillStyle = '#c0574b'; c.beginPath(); c.moveTo(x - 17 * s, y - 15 * s); c.lineTo(x, y - 29 * s); c.lineTo(x + 17 * s, y - 15 * s); c.fill(); c.fillStyle = '#6a4a2e'; c.fillRect(x - 3 * s, y - 9 * s, 6 * s, 9 * s); }
function tree(c, x, y, s) { s = s || 1; c.fillStyle = '#5a4030'; c.fillRect(x - 2 * s, y - 12 * s, 4 * s, 12 * s); dot(c, x, y - 18 * s, 10 * s, '#3f7a3a'); dot(c, x - 5 * s, y - 13 * s, 7 * s, '#4c8a44'); }
function drops(c, x, y, n, s) { s = s || 1; for (var i = 0; i < n; i++) { var dx = x + (i - (n - 1) / 2) * 15 * s; c.fillStyle = '#9fd8ff'; c.beginPath(); c.moveTo(dx, y - 9 * s); c.quadraticCurveTo(dx + 6 * s, y, dx, y + 5 * s); c.quadraticCurveTo(dx - 6 * s, y, dx, y - 9 * s); c.fill(); } }

/* ---------- 전선 (위에서 본 지도) : 꺾은선 P, 기호는 동쪽(진행 방향)으로 ---------- */
var BLUE = '#3d9bff', RED = '#ff5a4f';
function frontPath(c, P, kind) {
  var col = kind === 'C' ? BLUE : RED; c.strokeStyle = col; c.lineWidth = 5; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); P.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke();
  var acc = 0, gap = 38, next = 22; c.fillStyle = col;
  for (var i = 1; i < P.length; i++) { var a = P[i - 1], b = P[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!L) continue; var ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, nx = uy, ny = -ux; if (nx < 0) { nx = -nx; ny = -ny; }
    while (next <= acc + L) { var s = next - acc, x = a[0] + ux * s, y = a[1] + uy * s; c.beginPath();
      if (kind === 'C') { c.moveTo(x - ux * 11, y - uy * 11); c.lineTo(x + nx * 17, y + ny * 17); c.lineTo(x + ux * 11, y + uy * 11); }
      else { var ang = Math.atan2(ny, nx); c.arc(x, y, 10, ang - Math.PI / 2, ang + Math.PI / 2); }
      c.fill(); next += gap; }
    acc += L; }
}
/* 꺾은선 P 위에서 y 높이일 때 x (P 는 y 가 늘어나는 차례) */
function xAtY(P, y) { for (var i = 1; i < P.length; i++) { var a = P[i - 1], b = P[i]; if ((y >= a[1] && y <= b[1]) || (y <= a[1] && y >= b[1])) { var u = (y - a[1]) / ((b[1] - a[1]) || 1); return lerp(a[0], b[0], u); } } return null; }

/* ============================================================
   1. 기압 손잡이 : 가운데 기압을 주위보다 낮게 · 높게
   ============================================================ */
function createPress() {
  var W = 1120, H = 760, out = [], S, t = 0;
  var PX = 20, PY = 56, PW = 600, PH = 318;               /* 위에서 본 모습 */
  var XX = 20, XY = 410, XW = 600, XH = 330;               /* 옆에서 본 모습 */
  var GX = 650, GY = 56, GW = 450, GH = 380;               /* 기압 그래프 */
  var P0 = 1012, R = 118, N = 70;
  var gy0 = GY + 70, gy1 = GY + GH - 50;                    /* 그래프 세로: 1028 hPa(위) ~ 996 hPa(아래) */
  function yOf(p) { return lerp(gy1, gy0, (p - 996) / 32); }
  function pOf(y) { return 996 + (gy1 - y) / (gy1 - gy0) * 32; }
  function parts() { var A = []; for (var i = 0; i < N; i++) A.push({ r: 20 + hsh(i) * R * 1.6, a: hsh(i + 50) * 6.2832 }); return A; }
  function reset() { S = { d: 0, f: 0, cl: 0, drag: false, ever: false, kinds: {}, last: null, reveal: S ? S.reveal : 0, P: parts() }; }
  reset();
  function step(dt) {
    t += dt; var tg = S.d / 16; S.f += (tg - S.f) * (1 - Math.exp(-dt * 2.2));
    var s = Math.abs(S.f), ct = S.f < 0 ? sm((s - .12) / .55) : 0; S.cl += (ct - S.cl) * (1 - Math.exp(-dt * (ct > S.cl ? .9 : 1.6)));
    var low = S.f < 0;
    S.P.forEach(function (p, i) {
      if (s < .02) return;
      var vr = (22 + 60 * s) * s * dt, va = (.55 + .9 * s) * s * dt * (60 / (p.r + 30));
      if (low) { p.r -= vr; p.a -= va; if (p.r < 12) { p.r = R * 1.5 + hsh(i + t) * R * .25; p.a = hsh(i * 3 + t) * 6.2832; } }
      else { p.r += vr; p.a += va; if (p.r > R * 1.75) { p.r = 10 + hsh(i + t) * 20; p.a = hsh(i * 3 + t) * 6.2832; } }
    });
  }
  function P(r) { return P0 + S.d * Math.exp(-(r / R) * (r / R)); }
  function sky() { var s = Math.abs(S.f); if (!S.ever || s < .1) return '구름 조금 · 그대로'; if (S.f < 0) return S.cl > .72 ? '두꺼운 구름 · 비' : S.cl > .3 ? '구름이 많아져요' : '구름이 생기기 시작해요'; return s > .4 ? '구름이 거의 없이 맑아요' : '구름이 줄어들어요'; }
  function draw(c) {
    c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
    var s = Math.abs(S.f), low = S.f < 0, high = S.f > 0;
    /* --- 위에서 본 모습 --- */
    txt(c, '위에서 본 모습', PX + 4, PY - 14, '#e5e5ea', 19, 'left', 800);
    var g = c.createLinearGradient(0, PY, 0, PY + PH); g.addColorStop(0, '#53703a'); g.addColorStop(1, '#43602e'); rr(c, PX, PY, PW, PH, 16, g);
    c.save(); c.beginPath(); c.roundRect(PX, PY, PW, PH, 16); c.clip();
    var cx0 = PX + PW / 2, cy0 = PY + PH / 2 + 6;
    /* 위에서 본 구름 */
    if (S.cl > .03) { for (var k = 0; k < 26; k++) { var rr2 = hsh(k + 9) * 78 * (.5 + S.cl * .7), aa = hsh(k + 3) * 6.2832 - t * .25 * s; puff(c, cx0 + Math.cos(aa) * rr2, cy0 + Math.sin(aa) * rr2 * .9, 20 + 22 * S.cl * hsh(k + 21), .75 * S.cl); } }
    /* 등압선 */
    if (Math.abs(S.d) >= 1) { var li = 0; for (var L = 996; L <= 1028; L += 4) { if (L === P0) continue; var q = S.d / (L - P0); if (q <= 1) continue; var r = R * Math.sqrt(Math.log(q)); if (r < 6) continue;
        c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2.4; c.beginPath(); c.ellipse(cx0, cy0, r * 1.1, r * .95, 0, 0, 6.2832); c.stroke();
        if (r > 16) { var la = -.75 + (li++) * .62; tagBox(c, L + '', cx0 + Math.cos(la) * r * 1.1, cy0 + Math.sin(la) * r * .95 + 7, '#fff', 16, 'rgba(10,14,22,.78)'); } } }
    /* 공기 흐름 */
    if (s > .02) S.P.forEach(function (p) { var x = cx0 + Math.cos(p.a) * p.r * 1.1, y = cy0 + Math.sin(p.a) * p.r * .95, sg = low ? -1 : 1;
      /* 저기압: 시계 반대(화면 각 감소) + 안쪽 · 고기압: 시계 방향 + 바깥쪽 */
      var tx = -Math.sin(p.a) * sg, ty = Math.cos(p.a) * sg, rx = Math.cos(p.a) * sg, ry = Math.sin(p.a) * sg, mx = tx * .9 + rx * .7, my = ty * .9 + ry * .7, mL = Math.hypot(mx, my), Lg = 8 + 16 * s;
      var al = clamp(Math.min(p.r - 10, R * 1.75 - p.r) / 30, 0, 1) * clamp(s * 3, 0, 1); c.globalAlpha = al; arrow(c, x - mx / mL * Lg, y - my / mL * Lg, x + mx / mL * Lg * .3, y + my / mL * Lg * .3, '#ffffff', 2.4); c.globalAlpha = 1; });
    c.restore();
    c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 2; rr(c, PX, PY, PW, PH, 16); c.stroke();
    tagBox(c, '주위 ' + P0 + ' hPa', PX + 12, PY + 34, '#c7c7cc', 16, 'rgba(10,14,22,.7)', 'left');
    txt(c, '북 ↑', PX + PW - 14, PY + 30, 'rgba(255,255,255,.8)', 16, 'right', 800);
    if (S.reveal && s > .15) tagBox(c, low ? '저기압' : '고기압', cx0, cy0 + 8, low ? '#ffb37a' : '#64d2ff', 24, 'rgba(10,14,22,.9)');
    else if (s > .15) dot(c, cx0, cy0, 6, '#ffd60a');
    if (s > .15) txt(c, '북반구에서 관측되는 모양 · 휘는 까닭은 5차시 도전', PX + PW - 12, PY + PH - 12, 'rgba(255,255,255,.85)', 15, 'right', 700);
    /* --- 옆에서 본 모습 --- */
    txt(c, '옆에서 본 모습 (가운데를 자른 단면)', XX + 4, XY - 12, '#e5e5ea', 19, 'left', 800);
    var GYd = XY + XH - 46, top = XY + 8, mx0 = XX + XW / 2;
    var cs = S.cl, sk = c.createLinearGradient(0, XY, 0, GYd); sk.addColorStop(0, cs > .5 ? '#3b4656' : '#1d4a7a'); sk.addColorStop(1, cs > .5 ? '#7d8796' : '#7fb3e0');
    rr(c, XX, XY, XW, XH, 16, sk); c.save(); c.beginPath(); c.roundRect(XX, XY, XW, XH, 16); c.clip();
    if (cs > .5) { c.globalAlpha = (cs - .5) * 1.4; c.fillStyle = '#2c3440'; c.fillRect(XX, XY, XW, XH); c.globalAlpha = 1; }
    sun(c, XX + XW - 70, XY + 62, 26, clamp(1 - cs * 1.6, 0, 1), t);
    c.fillStyle = '#4e6e36'; c.fillRect(XX, GYd, XW, XH); for (k = 0; k < 6; k++) { house(c, XX + 46 + k * 104, GYd + 2, 1.1); if (k % 2) tree(c, XX + 92 + k * 104, GYd + 2, 1.1); }
    /* 공기 움직임 */
    if (s > .03) { var al2 = clamp(s * 2.6, 0, 1), ph = (t * (.35 + .5 * s)) % 1;
      c.globalAlpha = al2;
      for (k = 0; k < 2; k++) { var u = (ph + k * .5) % 1, side;
        for (side = -1; side <= 1; side += 2) {
          if (low) { var xa = mx0 + side * lerp(280, 60, u); arrow(c, xa, GYd - 22, xa - side * 46, GYd - 22, '#ffd27a', 4);
            var yy = lerp(GYd - 50, top + 70, u); arrow(c, mx0 + side * 26, yy + 24, mx0 + side * 26, yy - 22, '#ffd27a', 4);
            c.globalAlpha = al2 * .45; var xt = mx0 + side * lerp(60, 260, u); arrow(c, xt, top + 34, xt + side * 40, top + 34, '#ffd27a', 3); c.globalAlpha = al2; }
          else { var xb = mx0 + side * lerp(60, 280, u); arrow(c, xb, GYd - 22, xb + side * 46, GYd - 22, '#8fd0ff', 4);
            var y2 = lerp(top + 70, GYd - 50, u); arrow(c, mx0 + side * 26, y2 - 24, mx0 + side * 26, y2 + 22, '#8fd0ff', 4);
            c.globalAlpha = al2 * .45; var xt2 = mx0 + side * lerp(260, 60, u); arrow(c, xt2, top + 34, xt2 - side * 40, top + 34, '#8fd0ff', 3); c.globalAlpha = al2; } } }
      c.globalAlpha = 1; }
    /* 구름 · 비 */
    if (cs > .03) { var base = GYd - 140; tower(c, mx0, base, lerp(base - 20, top + 40, cs), 120 + 120 * cs, clamp(cs * 1.3, 0, 1)); if (cs > .72) rain(c, mx0 - 90, mx0 + 90, base, GYd, 2, t, (cs - .72) * 3.5); }
    if (high && s < .45 && s > .05) { puff(c, XX + 110, XY + 120, 18, .5 * (1 - s * 2)); puff(c, XX + 134, XY + 116, 14, .5 * (1 - s * 2)); }
    c.restore(); c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 2; rr(c, XX, XY, XW, XH, 16); c.stroke();
    if (S.reveal && s > .15) { if (low) { tagBox(c, '모여서 올라가요 → 식어 구름', mx0, XY + 36, '#ffd27a', 18); } else { tagBox(c, '내려와 퍼져요 → 구름이 생기기 어려워요', mx0, XY + 36, '#8fd0ff', 18); } }
    else if (low && s > .3) tagBox(c, '올라가며 식어요', mx0 + 120, XY + 140, '#fff', 17);
    txt(c, '공기 움직임 빠르기 · 구름 높이는 과장', XX + XW - 12, XY + XH - 10, 'rgba(255,255,255,.85)', 15, 'right', 700);
    /* --- 기압 그래프 --- */
    rr(c, GX, GY, GW, GH, 16, 'rgba(255,255,255,.06)');
    txt(c, '땅 가까이의 기압 (hPa)', GX + 18, GY + 34, '#fff', 22, 'left', 900);
    txt(c, '(가운데를 지나는 선을 따라)', GX + 18, GY + 58, '#c7c7cc', 16, 'left', 700);
    var ax0 = GX + 76, ax1 = GX + GW - 22;
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(ax0, gy0 - 10); c.lineTo(ax0, gy1 + 10); c.lineTo(ax1, gy1 + 10); c.stroke();
    [1000, 1012, 1024].forEach(function (p) { txt(c, p + '', ax0 - 8, yOf(p) + 6, p === P0 ? '#fff' : '#c7c7cc', 16, 'right', 700); });
    
    c.setLineDash([8, 7]); c.strokeStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(ax0, yOf(P0)); c.lineTo(ax1, yOf(P0)); c.stroke(); c.setLineDash([]);
    tagBox(c, '주위', ax1 - 22, yOf(P0) - 14, '#c7c7cc', 15, 'rgba(10,14,22,.85)');
    var gm = (ax0 + ax1) / 2, half = (ax1 - ax0) / 2;
    c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.beginPath(); for (var i = 0; i <= 60; i++) { var xx = lerp(ax0, ax1, i / 60), rr3 = Math.abs(xx - gm) / half * R * 1.75, yy2 = yOf(P(rr3)); if (i) c.lineTo(xx, yy2); else c.moveTo(xx, yy2); } c.stroke();
    var hy = yOf(P0 + S.d); dot(c, gm, hy, 22, S.drag ? '#ffd60a' : '#ff9f0a'); dot(c, gm, hy, 8, '#1c1c1e');
    if (!S.ever) { hand(c, gm + 30, hy + 24, 1.2); tagBox(c, '가운데를 위아래로 끌어요', gm, gy1 - 28, '#ffd60a', 19); }
    txt(c, '가장자리 → 가운데 → 가장자리', (ax0 + ax1) / 2, gy1 + 36, '#c7c7cc', 15, 'center', 700);
    /* 지금 상태 */
    rr(c, GX, GY + GH + 14, GW, 276, 16, 'rgba(255,255,255,.06)');
    var by = GY + GH + 50;
    if (!S.ever) { txt(c, '가운데 기압을 바꾸면', GX + GW / 2, by + 50, '#c7c7cc', 21, 'center', 800); txt(c, '무엇이 달라질까요?', GX + GW / 2, by + 84, '#c7c7cc', 21, 'center', 800); }
    else { var dd = S.d, pc = P0 + dd;
      txt(c, '가운데 ' + pc + ' hPa', GX + 20, by, '#fff', 22, 'left', 900);
      txt(c, dd === 0 ? '주위와 같아요' : '주위보다 ' + Math.abs(dd) + ' hPa ' + (dd < 0 ? '낮아요' : '높아요'), GX + 20, by + 32, dd < 0 ? '#ffb37a' : dd > 0 ? '#64d2ff' : '#c7c7cc', 20, 'left', 800);
      var rows = s < .1 ? [['땅 가까이', '공기가 거의 그대로'], ['가운데', '오르내림이 거의 없음']] : low ? [['땅 가까이', '가운데로 모여들어요'], ['가운데', '공기가 올라가요']] : [['땅 가까이', '바깥으로 퍼져 나가요'], ['가운데', '공기가 내려와요']];
      rows.push(['하늘', sky()]);
      rows.forEach(function (r2, j) { txt(c, r2[0], GX + 20, by + 82 + j * 40, '#c7c7cc', 18, 'left', 800); txt(c, r2[1], GX + 120, by + 82 + j * 40, '#fff', 19, 'left', 800); });
      if (S.reveal) txt(c, '주위보다 낮으면 저기압, 높으면 고기압', GX + GW / 2, by + 216, '#ffd60a', 18, 'center', 900); }
  }
  function setD(y) { S.d = Math.round(clamp(pOf(y) - P0, -16, 16)); }
  function down(x, y) { if (x > GX && x < GX + GW && y > GY + 60 && y < GY + GH) { S.drag = true; S.ever = true; setD(y); return true; } return false; }
  function move(x, y) { if (S.drag) setD(y); }
  function up() { if (!S.drag) return; S.drag = false; var d = S.d; if (Math.abs(d) < 4) return; var k = d < 0 ? 'L' : 'H';
    if (S.last !== null && Math.abs(S.last - d) < 3) return; S.last = d; S.kinds[k] = 1;
    out.push('가운데 <b>' + (P0 + d) + ' hPa</b> (주위보다 ' + Math.abs(d) + ' hPa ' + (d < 0 ? '낮음' : '높음') + ') → ' + (d < 0 ? '공기가 <b>모여 올라가요</b> · 구름이 생겨요' + (d <= -10 ? ' · 비' : '') : '공기가 <b>내려와 퍼져요</b> · 맑아요'));
    if (Object.keys(S.kinds).length === 2 && !S.both) { S.both = 1; out.push('낮게도, 높게도 해 봤어요. 어느 쪽에 구름이 생겼나요?'); } }
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
    take: function () { var o = out; out = []; return o; }, info: function () { return { n: Object.keys(S.kinds).length, reveal: S.reveal }; }, reveal: function (v) { S.reveal = v; } };
}

/* ============================================================
   2. 위성 사진에 일기도 겹치기
   ============================================================ */
var SYS = [{ k: 'A', x: 210, y: 250, d: -14, R: 160 }, { k: 'B', x: 530, y: 430, d: 14, R: 190 }, { k: 'C', x: 160, y: 540, d: 9, R: 130 }, { k: 'D', x: 560, y: 118, d: -8, R: 120 }];
var SW = 720, SH = 640;
function pAt(x, y) { var p = 1012; SYS.forEach(function (s) { var dx = x - s.x, dy = y - s.y; p += s.d * Math.exp(-(dx * dx + dy * dy) / (s.R * s.R)); }); return p; }
/* 구름 양 (0~1): 기압이 낮을수록 · 큰 저기압에는 쉼표 모양 꼬리 */
function cloudAt(x, y) { var def = 1012 - pAt(x, y), a = sm((def - 2.5) / 7);
  var A = SYS[0], dx = x - A.x, dy = y - A.y, r = Math.hypot(dx, dy), th = Math.atan2(dy, dx);
  for (var k = 0; k < 2; k++) { var want = 26 + 30 * ((th - k * 6.2832 + 12.566) % 6.2832); if (Math.abs(r - want) < 26 && r < 190) a = Math.max(a, .85 * (1 - Math.abs(r - want) / 26)); }
  var tx = x - (A.x - 40), ty = y - (A.y + 60); if (tx < 0 && ty > 0) { var along = (ty - (-tx) * 1.7); if (Math.abs(along) < 34 && ty < 330) a = Math.max(a, .7 * (1 - Math.abs(along) / 34)); }
  return clamp(a, 0, 1); }
var ISO = null;
function contours() { if (ISO) return ISO; ISO = []; var st = 10, nx = SW / st, ny = SH / st, G = [], i, j;
  for (j = 0; j <= ny; j++) { G.push([]); for (i = 0; i <= nx; i++) G[j].push(pAt(i * st, j * st)); }
  for (var L = 1000; L <= 1024; L += 4) { var segs = [];
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { var v = [G[j][i], G[j][i + 1], G[j + 1][i + 1], G[j + 1][i]], P = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], cut = [];
      for (var e = 0; e < 4; e++) { var a = v[e], b = v[(e + 1) % 4]; if ((a - L) * (b - L) < 0) { var u = (L - a) / (b - a), pa = P[e], pb = P[(e + 1) % 4]; cut.push([lerp(pa[0], pb[0], u) * st, lerp(pa[1], pb[1], u) * st]); } }
      if (cut.length === 2) segs.push(cut); else if (cut.length === 4) { segs.push([cut[0], cut[1]]); segs.push([cut[2], cut[3]]); } }
    ISO.push({ L: L, segs: segs }); }
  var placed = [];
  ISO.forEach(function (o) { var best = null, bd = -1; o.segs.forEach(function (sg) { var mx = (sg[0][0] + sg[1][0]) / 2, my = (sg[0][1] + sg[1][1]) / 2; if (mx < 40 || mx > SW - 40 || my < 30 || my > SH - 30) return;
      var dmin = 1e9; placed.concat(SYS.map(function (s) { return [s.x, s.y]; })).forEach(function (p) { dmin = Math.min(dmin, Math.hypot(p[0] - mx, p[1] - my)); }); if (dmin > bd) { bd = dmin; best = [mx, my]; } });
    o.lab = best; if (best) placed.push(best); });
  return ISO; }
var SATP = null;
function satPuffs() { if (SATP) return SATP; SATP = []; for (var y = 6; y < SH; y += 15) for (var x = 6; x < SW; x += 15) { var i = x * 7 + y * 13, jx = x + (hsh(i) - .5) * 12, jy = y + (hsh(i + 1) - .5) * 12, a = cloudAt(jx, jy); if (a > .05) SATP.push([jx, jy, 9 + 10 * a + hsh(i + 2) * 5, a]); } return SATP; }
function satLand(c, ox, oy) { c.fillStyle = '#26351f';
  c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox + 330, oy); c.lineTo(ox + 360, oy + 90); c.lineTo(ox + 310, oy + 200); c.lineTo(ox + 350, oy + 320); c.lineTo(ox + 300, oy + 420); c.lineTo(ox + 240, oy + 640); c.lineTo(ox, oy + 640); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(ox + 420, oy + 230); c.lineTo(ox + 460, oy + 210); c.lineTo(ox + 470, oy + 330); c.lineTo(ox + 430, oy + 360); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(ox + 560, oy + 280); c.lineTo(ox + 640, oy + 240); c.lineTo(ox + 700, oy + 260); c.lineTo(ox + 620, oy + 330); c.lineTo(ox + 540, oy + 360); c.closePath(); c.fill(); }
function createSheet() {
  var W = 1120, H = 760, out = [], S, t = 0, MX = 20, MY = 60;
  function reset() { S = { ox: 250, oy: 170, drag: null, al: false, ever: false, rows: {}, tip: '', tipT: 0, reveal: S ? S.reveal : 0 }; }
  reset(); contours(); satPuffs();
  function step(dt) { t += dt; if (S.tipT > 0) S.tipT -= dt; }
  function sysOf(k) { for (var i = 0; i < SYS.length; i++) if (SYS[i].k === k) return SYS[i]; }
  function draw(c) {
    c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
    txt(c, '꾸민 위성 사진 (구름이 하얗게 보여요)', MX + 4, MY - 16, '#e5e5ea', 18, 'left', 800);
    rr(c, MX, MY, SW, SH, 14, '#0a1a2c'); c.save(); c.beginPath(); c.roundRect(MX, MY, SW, SH, 14); c.clip();
    satLand(c, MX, MY);
    SATP.forEach(function (p) { puff(c, MX + p[0], MY + p[1], p[2], .9 * p[3]); });
    SYS.forEach(function (s) { var x = MX + s.x, y = MY + s.y + (s.k === 'A' ? 0 : 0); c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 20, 0, 6.2832); c.stroke(); txt(c, s.k, x, y + 8, '#ffd60a', 22, 'center', 900); });
    /* 투명 일기도 */
    var ox = MX + S.ox, oy = MY + S.oy; c.fillStyle = 'rgba(255,255,255,' + (S.al ? .06 : .14) + ')'; c.fillRect(ox, oy, SW, SH);
    c.strokeStyle = S.al ? 'rgba(48,209,88,.9)' : 'rgba(255,255,255,.7)'; c.lineWidth = 3; c.setLineDash(S.al ? [] : [10, 8]); c.strokeRect(ox + 1, oy + 1, SW - 2, SH - 2); c.setLineDash([]);
    c.strokeStyle = 'rgba(255,255,255,.92)'; c.lineWidth = 2.4; ISO.forEach(function (o) { c.beginPath(); o.segs.forEach(function (sg) { c.moveTo(ox + sg[0][0], oy + sg[0][1]); c.lineTo(ox + sg[1][0], oy + sg[1][1]); }); c.stroke(); });
    ISO.forEach(function (o) { if (o.lab) tagBox(c, o.L + '', ox + o.lab[0], oy + o.lab[1] + 6, '#fff', 15, 'rgba(10,14,22,.85)'); });
    if (S.reveal) SYS.forEach(function (s) { tagBox(c, s.d < 0 ? '저' : '고', ox + s.x + 34, oy + s.y - 18, s.d < 0 ? '#ffb37a' : '#64d2ff', 22, 'rgba(10,14,22,.9)'); });
    if (!S.al) { rr(c, ox + SW / 2 - 130, oy + 10, 260, 40, 10, 'rgba(255,214,10,.92)'); txt(c, '일기도 · 끌어서 겹쳐요', ox + SW / 2, oy + 37, '#1c1c1e', 19, 'center', 900); }
    c.restore(); c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 2; rr(c, MX, MY, SW, SH, 14); c.stroke();
    txt(c, '사진과 일기도는 꾸민 예시 · 등압선 숫자는 hPa', MX + SW - 8, MY + SH + 26, 'rgba(255,255,255,.8)', 15, 'right', 700);
    if (!S.ever) { hand(c, ox + 120, oy + 140, 1.3); }
    /* 오른쪽 표 */
    var TX = 760, TW = 340; rr(c, TX, MY, TW, SH, 16, 'rgba(255,255,255,.06)');
    txt(c, '곳마다 기압과 하늘', TX + TW / 2, MY + 38, '#fff', 22, 'center', 900);
    txt(c, S.al ? 'A~D 동그라미를 눌러요' : '먼저 일기도를 사진에 맞춰 겹쳐요', TX + TW / 2, MY + 68, S.al ? '#30d158' : '#ffd60a', 17, 'center', 800);
    ['A', 'B', 'C', 'D'].forEach(function (k, i) { var y = MY + 96 + i * 120, r = S.rows[k]; rr(c, TX + 12, y, TW - 24, 106, 12, r ? 'rgba(255,255,255,.1)' : 'rgba(255,255,255,.04)');
      txt(c, k, TX + 40, y + 62, '#ffd60a', 34, 'center', 900);
      if (!r) { txt(c, '?', TX + 200, y + 64, 'rgba(255,255,255,.4)', 30, 'center', 900); return; }
      txt(c, '기압 ' + r.p + ' hPa', TX + 72, y + 34, '#fff', 19, 'left', 900);
      txt(c, r.lo ? '둘레보다 낮아요' : '둘레보다 높아요', TX + 72, y + 62, r.lo ? '#ffb37a' : '#64d2ff', 18, 'left', 800);
      txt(c, '하늘: ' + (r.cl ? '구름이 많아요' : '구름이 거의 없어요'), TX + 72, y + 90, '#e5e5ea', 18, 'left', 800); if (r.cl) puff(c, TX + 300, y + 40, 16, .9); else sun(c, TX + 300, y + 38, 10, 1, t); });
    if (S.reveal) { rr(c, TX + 12, MY + 584, TW - 24, 46, 10, 'rgba(10,14,22,.92)'); txt(c, '저기압 → 구름 · 고기압 → 맑음', TX + TW / 2, MY + 615, '#ffd60a', 18, 'center', 900); }
    if (S.tipT > 0 && S.tip) tagBox(c, S.tip, MX + SW / 2, MY + SH - 22, '#ff9f0a', 19);
  }
  function down(x, y) {
    if (S.al) { for (var i = 0; i < SYS.length; i++) { var s = SYS[i]; if (Math.hypot(x - (MX + s.x), y - (MY + s.y)) < 40) { tap(s); return true; } } }
    else { for (i = 0; i < SYS.length; i++) { s = SYS[i]; if (Math.hypot(x - (MX + s.x), y - (MY + s.y)) < 30 && !(x > MX + S.ox && y > MY + S.oy)) { S.tip = '먼저 일기도를 사진에 딱 맞게 겹쳐요'; S.tipT = 2; return true; } } }
    var ox = MX + S.ox, oy = MY + S.oy; if (x > Math.max(MX, ox) && x < Math.min(MX + SW, ox + SW) && y > Math.max(MY, oy) && y < Math.min(MY + SH, oy + SH)) { S.drag = { dx: S.ox - x, dy: S.oy - y }; S.ever = true; S.al = false; return true; }
    return false; }
  function tap(s) { var p = Math.round(pAt(s.x, s.y)), cl = cloudAt(s.x, s.y) > .3, first = !S.rows[s.k]; S.rows[s.k] = { p: p, lo: s.d < 0, cl: cl };
    if (first) { out.push('<b>' + s.k + '</b> · 기압 ' + p + ' hPa (둘레보다 ' + (s.d < 0 ? '낮음' : '높음') + ') · ' + (cl ? '구름이 많아요' : '구름이 거의 없어요'));
      if (Object.keys(S.rows).length === 4) out.push('네 곳을 모두 봤어요. 기압이 낮은 곳과 높은 곳의 하늘은 어떻게 달랐나요?'); } }
  function move(x, y) { if (!S.drag) return; S.ox = clamp(x + S.drag.dx, -SW + 120, SW - 120); S.oy = clamp(y + S.drag.dy, -SH + 120, SH - 120); }
  function up() { if (!S.drag) return; S.drag = null; if (Math.hypot(S.ox, S.oy) < 34) { S.ox = 0; S.oy = 0; if (!S.al) { S.al = true; out.push('일기도를 위성 사진에 겹쳤어요. 이제 A~D를 눌러 봐요.'); } } }
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
    take: function () { var o = out; out = []; return o; }, info: function () { return { n: Object.keys(S.rows).length, reveal: S.reveal }; }, reveal: function (v) { S.reveal = v; } };
}

/* ============================================================
   3. 중위도 저기압 보내기 : 한 마을의 하늘과 기온
   ============================================================ */
var TY = 270, TX0 = 720;                                     /* 마을 자리 (지도) */
function fronts(lx, ly) { ly = ly || 150;
  return { W: [[lx + 18, ly + 8], [lx + 80, ly + 46], [lx + 150, ly + 96], [lx + 205, ly + 150], [lx + 250, ly + 214], [lx + 280, ly + 270]],
           C: [[lx - 4, ly + 16], [lx - 30, ly + 70], [lx - 70, ly + 130], [lx - 104, ly + 190], [lx - 140, ly + 250], [lx - 170, ly + 300]] }; }
/* 마을과 두 전선의 거리 (전선은 동쪽으로 감) : dw > 0 온난 전선이 아직 서쪽에 있어 안 옴 · dc > 0 한랭 전선이 동쪽으로 지나감 */
function rel(lx, tx, ty) { var f = fronts(lx), xw = xAtY(f.W, ty), xc = xAtY(f.C, ty); return { dw: tx - xw, dc: xc - tx, xw: xw, xc: xc }; }
var STG = [
  { k: 'before', n: '맑음', d: '아직 맑아요' },
  { k: 'cloudy', n: '구름이 끼기 시작', d: '하늘에 얇은 구름이 끼기 시작해요' },
  { k: 'light', n: '넓은 곳에 약한 비', d: '층운형 구름 · 약한 비가 오래 내려요' },
  { k: 'warm', n: '맑고 따뜻함', d: '비가 그치고 맑아지며 기온이 올라요' },
  { k: 'heavy', n: '좁은 곳에 강한 비', d: '적운형 구름 · 소나기가 세게 쏟아져요' },
  { k: 'cold', n: '맑고 쌀쌀함', d: '맑아지고 기온이 내려가 쌀쌀해요' }];
var WZ = 210, CZ = 60, CLD = 380;                            /* 온난 전선 앞 비 구역 · 한랭 전선 뒤 비 구역 · 구름이 끼기 시작하는 거리 */
function stageOf(r) { if (r.dc > 0) return r.dc < CZ ? 4 : 5; if (r.dw < 0) return 3; if (r.dw < WZ) return 2; if (r.dw < CLD) return 1; return 0; }
function tempOf(r) { return 12 + 7 * sm((10 - r.dw) / 34) - 12 * sm((r.dc + 6) / 46); }
/* 마을 하늘 (연속값) */
function skyOf(r) { var lay = sm((CLD - r.dw) / 170) * sm((r.dw + 24) / 30), lrain = sm((WZ - r.dw) / 40) * sm((r.dw + 4) / 14),
  cb = sm((r.dc + 50) / 40) * sm((CZ + 50 - r.dc) / 40), hrain = sm((r.dc + 2) / 10) * sm((CZ - r.dc) / 12);
  return { lay: lay, lrain: lrain, cb: cb, hrain: hrain, over: Math.max(lay * sm((WZ + 60 - r.dw) / 120), cb) }; }
function drawFrontMap(c, o) {
  /* o: {x,y,w,h, lx, t, reveal, towns:[{x,y,name,hi}], noLab} */
  var g = c.createLinearGradient(0, o.y, 0, o.y + o.h); g.addColorStop(0, '#5a7a40'); g.addColorStop(1, '#45642f'); rr(c, o.x, o.y, o.w, o.h, 16, g);
  c.save(); c.beginPath(); c.roundRect(o.x, o.y, o.w, o.h, 16); c.clip();
  for (var i = 0; i < 14; i++) { c.fillStyle = 'rgba(255,255,255,.035)'; c.beginPath(); c.ellipse(o.x + hsh(i) * o.w, o.y + hsh(i + 5) * o.h, 70 + hsh(i + 9) * 90, 24 + hsh(i + 2) * 30, 0, 0, 6.2832); c.fill(); }
  var lx = o.lx, ly = o.ly || o.y + 100, f = fronts(lx, ly);
  /* 따뜻한 공기 · 찬 공기 (옅은 색 + 정답 뒤 글자) */
  c.globalAlpha = .16; c.fillStyle = '#ff8a3d'; c.beginPath(); c.moveTo(lx, ly); f.W.forEach(function (p) { c.lineTo(p[0], p[1]); }); c.lineTo(f.W[f.W.length - 1][0], o.y + o.h); c.lineTo(f.C[f.C.length - 1][0], o.y + o.h); for (i = f.C.length - 1; i >= 0; i--) c.lineTo(f.C[i][0], f.C[i][1]); c.closePath(); c.fill(); c.globalAlpha = 1;
  /* 정답: 비 구역 */
  if (o.reveal) { var band = function (P, off0, off1, col) { c.fillStyle = col; c.beginPath(); P.forEach(function (p, j) { if (j) c.lineTo(p[0] + off0, p[1]); else c.moveTo(p[0] + off0, p[1]); }); for (var j = P.length - 1; j >= 0; j--) c.lineTo(P[j][0] + off1, P[j][1]); c.closePath(); c.fill(); };
    band(f.W, 6, WZ, 'rgba(130,190,255,.28)'); band(f.C, -6, -CZ, 'rgba(90,150,255,.5)'); }
  /* 등압선 (저기압 둘레) */
  c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; [46, 92, 140].forEach(function (r) { c.beginPath(); c.ellipse(lx + r * .25, ly + r * .2, r * 1.25, r * .95, .2, 0, 6.2832); c.stroke(); });
  frontPath(c, f.W, 'W'); frontPath(c, f.C, 'C');
  /* 둘레 바람 (북반구 · 시계 반대 방향으로 돌며 모여듦) */
  for (i = 0; i < 6; i++) { var a = i / 6 * 6.2832 - (o.t || 0) * .5, r1 = 110, x1 = lx + Math.cos(a) * r1 * 1.1, y1 = ly + Math.sin(a) * r1 * .8, a2 = a - .35, x2 = lx + Math.cos(a2) * (r1 - 22) * 1.1, y2 = ly + Math.sin(a2) * (r1 - 22) * .8;
    c.globalAlpha = .75; arrow(c, x1, y1, x2, y2, '#fff', 2.6); c.globalAlpha = 1; }
  dot(c, lx, ly, 26, 'rgba(10,14,22,.85)'); txt(c, '저', lx, ly + 9, '#ffb37a', 26, 'center', 900);
  c.restore();
  if (o.reveal && !o.noLab) { var wl = f.W[3], cl = f.C[2]; tagBox(c, '온난 전선', clamp(wl[0] + 70, o.x + 70, o.x + o.w - 70), wl[1] - 8, '#ff8a80', 18); tagBox(c, '한랭 전선', clamp(cl[0] - 70, o.x + 70, o.x + o.w - 70), cl[1], '#8fc2ff', 18);
    tagBox(c, '넓은 곳 · 약한 비', clamp(wl[0] + 250, o.x + 90, o.x + o.w - 110), wl[1] - 50, '#cfe6ff', 16); var cb2 = f.C[4]; tagBox(c, '좁은 곳 · 강한 비', clamp(cb2[0] - 30, o.x + 90, o.x + o.w - 130), Math.min(cb2[1] + 40, o.y + o.h - 24), '#cfe6ff', 16); }
  (o.towns || []).forEach(function (tw) { dot(c, tw.x, tw.y, tw.hi ? 11 : 8, tw.hi ? '#ffd60a' : '#fff'); c.strokeStyle = '#1c1c1e'; c.lineWidth = 2; c.beginPath(); c.arc(tw.x, tw.y, tw.hi ? 11 : 8, 0, 6.2832); c.stroke(); tagBox(c, tw.name, tw.x, tw.y + 36, tw.hi ? '#ffd60a' : '#fff', 17); });
  c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 2; rr(c, o.x, o.y, o.w, o.h, 16); c.stroke();
}
/* 마을 하늘 창 */
function drawSky(c, x, y, w, h, r, t, name) {
  var s = skyOf(r), T = tempOf(r), ov = s.over, g = c.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, ov > .5 ? '#3c4552' : '#2f6fb0'); g.addColorStop(1, ov > .5 ? '#7a8492' : (r.dc > CZ ? '#a9d4f5' : '#8cc3ec')); rr(c, x, y, w, h, 16, g);
  c.save(); c.beginPath(); c.roundRect(x, y, w, h, 16); c.clip();
  if (ov > .5) { c.globalAlpha = (ov - .5) * 1.2; c.fillStyle = '#262d37'; c.fillRect(x, y, w, h); c.globalAlpha = 1; }
  sun(c, x + w - 70, y + 60, 26, clamp(1 - ov * 1.5 - s.lay * .6, 0, 1), t);
  var GYs = y + h - 52;
  /* 얇은 구름 → 두꺼운 층운형 */
  if (s.lay > .03) { var thick = sm((WZ + 60 - r.dw) / 140); layer(c, x - 20, x + w + 20, lerp(y + 70, y + 140, thick), lerp(16, 90, thick), s.lay, thick > .6); }
  if (s.cb > .03) tower(c, x + w * .45, y + 150, y + 6, 240, s.cb);
  rain(c, x, x + w, y + 120, GYs, 1, t, s.lrain); rain(c, x, x + w, y + 130, GYs, 2, t, s.hrain);
  c.fillStyle = '#4e6e36'; c.fillRect(x, GYs, w, h); house(c, x + 120, GYs + 2, 1.6); tree(c, x + 70, GYs + 2, 1.4); tree(c, x + 190, GYs + 2, 1.2); house(c, x + 300, GYs + 2, 1.3);
  c.restore(); c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 2; rr(c, x, y, w, h, 16); c.stroke();
  tagBox(c, name || '우리 마을 하늘', x + 12, y + 34, '#fff', 18, 'rgba(10,14,22,.8)', 'left');
  /* 온도계 */
  var tx = x + w - 40, ty = y + 110; rr(c, tx - 9, ty, 18, 92, 9, 'rgba(255,255,255,.25)'); var lv = 92 * clamp((T - 2) / 22, .05, 1); rr(c, tx - 9, ty + 92 - lv, 18, lv, 9, T > 15 ? '#ff8a3d' : '#5ab8ff'); dot(c, tx, ty + 100, 14, T > 15 ? '#ff8a3d' : '#5ab8ff');
  tagBox(c, Math.round(T) + ' ℃', tx - 4, ty - 14, '#fff', 17, 'rgba(10,14,22,.8)');
}
function createPass() {
  var W = 1120, H = 760, out = [], S, t = 0;
  var MXp = 20, MYp = 50, MWp = 1080, MHp = 372, LY = MYp + 100, X0 = 70, X1 = 1010;
  var KX = 560, KY = 470, KW = 540, KH = 270;                /* 기온 그래프 */
  function reset() { S = { lx: X0, drag: null, ever: false, rec: [], far: X0, seen: {}, st: 0, reveal: S ? S.reveal : 0 }; }
  reset();
  function step(dt) { t += dt; }
  function R() { return rel(S.lx, TX0, TY + MYp - 50); }
  function draw(c) {
    c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
    txt(c, '위에서 본 지도', MXp + 4, MYp - 14, '#e5e5ea', 18, 'left', 800);
    drawFrontMap(c, { x: MXp, y: MYp, w: MWp, h: MHp, lx: S.lx, ly: LY, t: t, reveal: S.reveal, towns: [{ x: TX0, y: TY + MYp - 50, name: '우리 마을', hi: true }] });
    tagBox(c, '편서풍 →  (서쪽 → 동쪽)', MXp + MWp / 2, MYp + 34, '#fff', 19, 'rgba(10,14,22,.75)');
    txt(c, '서', MXp + 16, MYp + MHp - 14, 'rgba(255,255,255,.85)', 18, 'left', 900); txt(c, '동', MXp + MWp - 16, MYp + MHp - 14, 'rgba(255,255,255,.85)', 18, 'right', 900);
    if (!S.ever) { hand(c, S.lx + 40, LY + 30, 1.3); tagBox(c, '「저」를 끌어 동쪽으로 보내요', S.lx + 230, LY - 30, '#ffd60a', 20); }
    var r = R();
    drawSky(c, 20, KY, 520, KH, r, t);
    /* 기온 그래프 */
    rr(c, KX, KY, KW, KH, 16, 'rgba(255,255,255,.06)');
    txt(c, '우리 마을 기온 기록', KX + 16, KY + 30, '#fff', 20, 'left', 900);
    var gx0 = KX + 56, gx1 = KX + KW - 20, gy0 = KY + 50, gy1 = KY + KH - 62;
    var yT = function (T) { return lerp(gy1, gy0, (T - 4) / 18); }, xL = function (lx) { return lerp(gx0, gx1, (lx - X0) / (X1 - X0)); };
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(gx0, gy0); c.lineTo(gx0, gy1); c.lineTo(gx1, gy1); c.stroke();
    [5, 10, 15, 20].forEach(function (T) { txt(c, T + '', gx0 - 8, yT(T) + 5, '#c7c7cc', 14, 'right', 700); });
    txt(c, '℃', gx0 - 8, gy0 - 6, '#c7c7cc', 14, 'right', 700); txt(c, '시간 →', gx1, gy1 + 22, '#c7c7cc', 15, 'right', 700);
    if (S.rec.length > 1) { c.strokeStyle = '#ffd60a'; c.lineWidth = 3.5; c.beginPath(); S.rec.forEach(function (p, i) { var x = xL(p[0]), y = yT(p[1]); if (i) c.lineTo(x, y); else c.moveTo(x, y); }); c.stroke();
      /* 비 띠 */ S.rec.forEach(function (p, i) { if (!i || !p[2]) return; var x0 = xL(S.rec[i - 1][0]), x1 = xL(p[0]); c.fillStyle = p[2] === 2 ? '#3d9bff' : 'rgba(159,216,255,.55)'; c.fillRect(x0, gy1 + 30, x1 - x0 + .5, p[2] === 2 ? 16 : 10); });
      txt(c, '비', gx0 - 8, gy1 + 44, '#9fd8ff', 14, 'right', 800); }
    var cxr = xL(S.lx); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(cxr, gy0); c.lineTo(cxr, gy1 + 48); c.stroke(); c.setLineDash([]);
    if (S.lx < S.far - 4) tagBox(c, '시간 되감기', cxr, gy0 + 4, '#ff9f0a', 15);
    if (!S.rec.length) txt(c, '저기압을 보내면 기록돼요', (gx0 + gx1) / 2, (gy0 + gy1) / 2, 'rgba(255,255,255,.5)', 18, 'center', 800);
    txt(c, '크기·빠르기 과장 · 실제로는 하루~이틀에 걸쳐 지나가요 · 기온은 꾸민 예시', W - 16, H - 6, 'rgba(255,255,255,.75)', 14, 'right', 700);
  }
  function sample(lx) { var r = rel(lx, TX0, TY + MYp - 50), st = stageOf(r), s = skyOf(r), rn = s.hrain > .4 ? 2 : s.lrain > .4 ? 1 : 0;
    if (lx > S.far) { S.rec.push([lx, tempOf(r), rn]); S.far = lx; if (!S.seen[st] && st > 0) { S.seen[st] = 1; out.push('<b>' + STG[st].n + '</b> · ' + STG[st].d); if (st === 5 && Object.keys(S.seen).length >= 4) out.push('중위도 저기압이 다 지나갔어요. 날씨가 어떤 차례로 바뀌었나요?'); } } }
  function setX(x) { var nx = clamp(x + S.drag.dx, X0, X1), a = S.lx; if (nx > a) { for (var v = a; v < nx; v += 3) sample(v); sample(nx); } S.lx = nx; }
  function down(x, y) { if (y > MYp && y < MYp + MHp && x > MXp && x < MXp + MWp && Math.abs(x - S.lx) < 220) { S.drag = { dx: S.lx - x }; S.ever = true; if (!S.rec.length) S.rec.push([S.lx, tempOf(R()), 0]); return true; } return false; }
  function move(x) { if (S.drag) setX(x); }
  function up() { S.drag = null; }
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
    take: function () { var o = out; out = []; return o; }, info: function () { return { n: Object.keys(S.seen).length, reveal: S.reveal }; }, reveal: function (v) { S.reveal = v; } };
}

window.WX13 = { createPress: createPress, createSheet: createSheet, createPass: createPass,
  /* 장면 그림용 */
  frontPath: frontPath, fronts: fronts, drawFrontMap: drawFrontMap, drawSky: drawSky, rel: rel, stageOf: stageOf, tempOf: tempOf, skyOf: skyOf, STG: STG, WZ: WZ, CZ: CZ,
  tower: tower, layer: layer, rain: rain, puff: puff, sun: sun, house: house, tree: tree, drops: drops, hand: hand };
})();
