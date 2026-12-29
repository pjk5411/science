/* 날씨와 기후 변화 6차시 「위도별 에너지와 대기 대순환의 역할」 실험 core (교사 화면 · 학생 태블릿 공용, 전역 WX6)
   - createBeam  : 나란한 햇빛 다발을 위아래로 끌어 위도를 바꾸면, 같은 햇빛이 비추는 땅 넓이와 땅 한 칸이 받는 에너지가 변함
   - createLat   : 북반구 위도 핀을 끌어 위도마다 1년 동안 흡수·방출하는 복사 에너지양을 재고 그래프에 점을 모음, 흡수=방출 경계선 끌어 놓기
   - createCarry : 대기 대순환을 켜고 끄며(생각 실험) 저위도·고위도 온도와 온도 차, 흡수·방출·운반 막대를 봄
   모형(화면에 식·수치·단위는 보이지 않음, 1년 평균의 예시 모형):
     x = sin(위도)  (x 는 적도에서 그 위도까지 땅 넓이의 비율과 같음 → 그래프 가로축을 x 로 그리면 넓이로 비교할 수 있음)
     흡수 A(x) = 1 − 0.72x²   (적도 1, 극 0.28)
     방출 E(x) = A(x) − 0.5(X0^p − x^p),  X0 = sin38°,  p 는 ∫₀¹(X0^p − x^p)dx = 0 이 되게 정함 (약 2.7)
       → 38°에서 흡수 = 방출, 저위도는 흡수 > 방출(남음), 고위도는 흡수 < 방출(부족)
       → 흡수·방출 모두 적도에서 더 크고, 방출이 위도에 따라 덜 변함
       → 지구 전체(넓이로 더함)는 흡수 합 = 방출 합 (복사 평형)
     대순환 끄기(생각 실험): 저위도(0~38°)·고위도(38~90°) 두 칸 모형, 방출은 온도에 따라 늘어남.
       끄면 저위도는 방출이 흡수와 같아질 때까지 따뜻해지고, 고위도는 차가워짐 → 온도 차가 커지다가 멈춤.
     대기 대순환은 에너지를 옮길 뿐 새로 만들지 않음. 공기의 흐름(5차시 순환 3개)과 에너지가 옮겨지는 방향(적도 → 극)을 따로 그림.
     해류도 에너지를 옮기지만 다음 단원에서 다룸. 시간은 크게 줄여 보여 줌(화면에 밝힘).
   공통 틀: step(dt) · draw(c) · down(x,y) · move(x,y) · up() · take() · info() · reveal(n) · reset() · 캔버스 1120×760
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
var F = 'Pretendard Variable, Pretendard, system-ui, sans-serif', RAD = Math.PI / 180;
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 24) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function rr(c, x, y, w, h, r, fill) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } }
function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
function arrow(c, x1, y1, x2, y2, col, w) { w = w || 4; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .45, Math.max(10, w * 2.4)), hw = h * .55, bx = x2 - ux * h, by = y2 - uy * h;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.closePath(); c.fill(); }
function tagBox(c, s, x, y, col, px, bg, al) { px = px || 20; c.font = '700 ' + px + 'px ' + F; var w = c.measureText(s).width + 22, x0 = al === 'left' ? x : al === 'right' ? x - w : x - w / 2; rr(c, x0, y - px * 1.05, w, px * 1.55, 9, bg || 'rgba(10,14,22,.82)'); txt(c, s, x0 + w / 2, y, col, px); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function btn(c, b, s, on) { rr(c, b.x, b.y, b.w, b.h, 14, on ? '#0a84ff' : 'rgba(10,132,255,.22)'); c.strokeStyle = '#0a84ff'; c.lineWidth = 2; c.stroke(); txt(c, s, b.x + b.w / 2, b.y + b.h / 2 + 8, '#fff', 22, 'center', 800); }
function hit(b, x, y) { return b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
function latName(l) { var a = Math.round(Math.abs(l)); return a === 0 ? '적도' : (l >= 0 ? '북위 ' : '남위 ') + a + '°'; }
var SUN = '#ffd60a', ABS = '#ffcf3f', EMI = '#ff7a59', MORE = '#ffb340', LESS = '#64d2ff', ENERGY = '#ff9f0a';

/* ---------- 위도별 1년 평균 에너지 (예시 모형, 상대값) ---------- */
var X0 = Math.sin(38 * RAD);
var P = (function () { var lo = 1.5, hi = 5; for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2, f = Math.pow(X0, m) - 1 / (m + 1); if (f > 0) lo = m; else hi = m; } return (lo + hi) / 2; })();
function Ax(x) { return 1 - 0.72 * x * x; }
function Ex(x) { return Ax(x) - 0.5 * (Math.pow(X0, P) - Math.pow(x, P)); }
function A(lat) { return Ax(Math.sin(Math.abs(lat) * RAD)); }
function E(lat) { return Ex(Math.sin(Math.abs(lat) * RAD)); }
function integ(f, a, b) { var n = 200, s = 0, h = (b - a) / n; for (var i = 0; i < n; i++) s += f(a + (i + .5) * h) * h; return s; }

/* 무늬: 남음 = 빗금, 부족 = 점 (색만으로 구분하지 않음) */
function hatch(c, path, col) { c.save(); path(); c.clip(); c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); for (var k = -800; k < 1600; k += 14) { c.moveTo(k, 0); c.lineTo(k + 760, 760); } c.stroke(); c.restore(); }
function dots(c, path, col) { c.save(); path(); c.clip(); c.fillStyle = col; for (var y = 0; y < 760; y += 13) for (var x = (y / 13 % 2) * 6.5; x < 1120; x += 13) { c.beginPath(); c.arc(x, y, 2.2, 0, 6.2832); c.fill(); } c.restore(); }

/* 해 그림 */
function sun(c, x, y, r, t) { var g = c.createRadialGradient(x, y, 4, x, y, r * 1.8); g.addColorStop(0, 'rgba(255,230,120,.9)'); g.addColorStop(1, 'rgba(255,200,60,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 1.8, 0, 6.2832); c.fill(); dot(c, x, y, r, SUN); }

/* =====================================================================
   실험 1 · 햇빛 다발 끌기
   ===================================================================== */
function createBeam() {
  var W = 1120, H = 760, CX = 690, CY = 330, R = 262, BH = 64, SX = 120, out = [], S, t = 0;
  function reset() { S = { lat: 0, drag: null, moved: false, seen: {}, reveal: 0, ever: false, last: null }; }
  reset();
  function yOf(lat) { return CY - R * Math.sin(lat * RAD); }
  function latOf(y) { return Math.asin(clamp((CY - y) / R, -1, 1)) / RAD; }
  /* 다발 위·아래 끝이 닿는 위도 */
  function span(lat) { var yc = yOf(lat), y1 = yc - BH / 2, y2 = yc + BH / 2; return [latOf(y1), latOf(y2)]; }
  function ratio(lat) { var s = span(lat), e = span(0); return (e[0] - e[1]) / (s[0] - s[1]); }   /* 땅 한 칸이 받는 에너지(적도 = 1) */
  function bin(lat) { return Math.round(Math.abs(lat) / 10) * 10; }
  function note(lat) {
    var a = Math.round(Math.abs(lat)), r = ratio(lat), k = bin(lat);
    if (S.seen[k]) return; S.seen[k] = 1;
    var word = r > .93 ? '적도와 거의 같아요' : '적도의 약 ' + (Math.round(r * 10) / 10).toFixed(1) + '배';
    out.push((a < 3 ? '적도 부근' : latName(lat)) + ' · 태양 고도 약 ' + (90 - a) + '° · 같은 햇빛이 비추는 땅이 ' + (a < 3 ? '가장 좁아요' : '<b>넓어져요</b>') + ' · 땅 한 칸이 받는 에너지: <b>' + word + '</b>');
  }
  function drawGlobe(c) {
    var ag = c.createRadialGradient(CX, CY, R, CX, CY, R + 26); ag.addColorStop(0, 'rgba(120,190,255,.5)'); ag.addColorStop(1, 'rgba(120,190,255,0)'); c.fillStyle = ag; c.beginPath(); c.arc(CX, CY, R + 26, 0, 6.2832); c.fill();
    var g = c.createRadialGradient(CX - 70, CY - 80, 30, CX, CY, R); g.addColorStop(0, '#3f7fb8'); g.addColorStop(1, '#17375a');
    c.fillStyle = g; c.beginPath(); c.arc(CX, CY, R, 0, 6.2832); c.fill();
    /* 밤 쪽 그림자 */
    c.fillStyle = 'rgba(0,0,0,.42)'; c.beginPath(); c.arc(CX, CY, R, -Math.PI / 2, Math.PI / 2); c.closePath(); c.fill();
    [0, 30, 60, -30, -60].forEach(function (l) { var y = yOf(l), hw = R * Math.cos(l * RAD); c.strokeStyle = l ? 'rgba(255,255,255,.3)' : 'rgba(255,214,10,.75)'; c.lineWidth = 2; c.setLineDash(l ? [7, 7] : []); c.beginPath(); c.moveTo(CX - hw, y); c.lineTo(CX + hw, y); c.stroke(); c.setLineDash([]);
      txt(c, l === 0 ? '적도' : (l > 0 ? '북위 ' : '남위 ') + Math.abs(l) + '°', CX + hw + 12, y + 7, l ? 'rgba(255,255,255,.8)' : '#ffd60a', 17, 'left', 800); });
    txt(c, '북극', CX, CY - R - 12, '#fff', 18, 'center', 800); txt(c, '남극', CX, CY + R + 28, '#fff', 18, 'center', 800);
  }
  function draw(c) {
    c.fillStyle = '#05070d'; c.fillRect(0, 0, W, H);
    for (var i = 0; i < 40; i++) { var a = (Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1), b = (Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1); c.globalAlpha = .25 + .4 * Math.abs(Math.sin(t * .9 + i)); dot(c, a * W, b * H, 1.3, '#fff'); } c.globalAlpha = 1;
    sun(c, 46, CY, 34, t);
    txt(c, '태양', 46, CY + 66, SUN, 18, 'center', 800);
    /* 다른 햇빛(흐리게): 모두 나란히 */
    c.strokeStyle = 'rgba(255,214,10,.16)'; c.lineWidth = 2;
    for (var y = CY - R + 10; y <= CY + R - 10; y += 26) { var xe = CX - Math.sqrt(Math.max(0, R * R - (CY - y) * (CY - y))); c.beginPath(); c.moveTo(SX, y); c.lineTo(xe, y); c.stroke(); }
    drawGlobe(c);
    /* 햇빛 다발 */
    var yc = yOf(S.lat), y1 = yc - BH / 2, y2 = yc + BH / 2, sp = span(S.lat);
    c.fillStyle = 'rgba(255,214,10,.22)'; c.beginPath(); c.moveTo(SX, y1);
    var n = 24, k, la, pts = [];
    for (k = 0; k <= n; k++) { la = sp[0] + (sp[1] - sp[0]) * k / n; pts.push([CX - R * Math.cos(la * RAD), CY - R * Math.sin(la * RAD)]); }
    pts.forEach(function (p) { c.lineTo(p[0], p[1]); }); c.lineTo(SX, y2); c.closePath(); c.fill();
    var ph = (t * 140) % 40;
    for (k = 0; k < 5; k++) { var yy = y1 + 6 + k * (BH - 12) / 4, xe2 = CX - Math.sqrt(Math.max(0, R * R - (CY - yy) * (CY - yy)));
      c.strokeStyle = SUN; c.lineWidth = 3; c.beginPath(); c.moveTo(SX, yy); c.lineTo(xe2, yy); c.stroke();
      for (var xx = SX + ph; xx < xe2 - 20; xx += 40) arrow(c, xx, yy, xx + 16, yy, SUN, 3); }
    /* 다발 손잡이 */
    rr(c, SX - 34, y1 - 4, 30, BH + 8, 10, S.drag ? '#ffd60a' : 'rgba(255,214,10,.85)');
    txt(c, '↕', SX - 19, yc + 9, '#000', 22, 'center', 900);
    if (!S.ever) tagBox(c, '햇빛 다발을 위아래로 끌어요', SX + 160, y1 - 18, SUN, 20);
    /* 비추는 땅: 굵은 선과 땅 칸 */
    c.strokeStyle = '#fff'; c.lineWidth = 7; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke();
    var r = ratio(S.lat), cell = 5;   /* 땅 칸: 위도 5°씩 (같은 넓이로 보기) */
    var lo = Math.min(sp[0], sp[1]), hi = Math.max(sp[0], sp[1]), cnt = 0;
    for (la = Math.ceil(lo / cell) * cell; la <= hi; la += cell) { var px = CX - R * Math.cos(la * RAD), py = CY - R * Math.sin(la * RAD); dot(c, px, py, 4, '#0b1626'); cnt++; }
    /* 태양 고도 (지표에서 본 햇빛 각도) */
    var hx = CX - R * Math.cos(S.lat * RAD), hy = yc;
    if (S.ever) {
      var fr = S.lat * RAD, tt = S.lat >= 0 ? [-Math.sin(fr), Math.cos(fr)] : [Math.sin(fr), -Math.cos(fr)];   /* 지평선(접선) 중 햇빛이 오는 쪽 */
      c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3; c.beginPath(); c.moveTo(hx - tt[0] * 70, hy - tt[1] * 70); c.lineTo(hx + tt[0] * 70, hy + tt[1] * 70); c.stroke();
      var ang = Math.atan2(tt[1], tt[0]); if (ang < 0) ang += 2 * Math.PI;
      c.strokeStyle = SUN; c.lineWidth = 3; c.beginPath(); c.arc(hx, hy, 46, Math.min(ang, Math.PI), Math.max(ang, Math.PI)); c.stroke();
      tagBox(c, '태양 고도 약 ' + (90 - Math.round(Math.abs(S.lat))) + '°', hx - 150, hy + (S.lat >= 0 ? 58 : -40), SUN, 19);
    }
    /* 아래 막대: 비추는 땅 넓이 · 땅 한 칸이 받는 에너지 */
    rr(c, 20, 648, W - 40, 104, 16, 'rgba(255,255,255,.06)');
    txt(c, '같은 햇빛이 비추는 땅 넓이', 40, 680, '#e5e5ea', 19, 'left', 800);
    txt(c, '땅 한 칸이 받는 에너지', 590, 680, '#e5e5ea', 19, 'left', 800);
    if (S.ever) {
      var wA = Math.min(470, 160 / r), wE = 400 * r;
      rr(c, 40, 696, 470, 26, 8, 'rgba(255,255,255,.08)'); rr(c, 40, 696, wA, 26, 8, '#c7c7cc');
      rr(c, 590, 696, 470, 26, 8, 'rgba(255,255,255,.08)'); rr(c, 590, 696, wE, 26, 8, SUN);
      c.strokeStyle = 'rgba(255,255,255,.75)'; c.setLineDash([4, 4]); c.lineWidth = 2;
      c.beginPath(); c.moveTo(200, 690); c.lineTo(200, 728); c.moveTo(990, 690); c.lineTo(990, 728); c.stroke(); c.setLineDash([]);
      txt(c, '적도', 200, 744, 'rgba(255,255,255,.8)', 15, 'center', 800); txt(c, '적도', 990, 744, 'rgba(255,255,255,.8)', 15, 'center', 800);
      txt(c, r > .93 ? '적도와 거의 같음' : '적도의 약 ' + (Math.round(r * 10) / 10).toFixed(1) + '배', 600, 744, SUN, 17, 'left', 800);
    } else { txt(c, '햇빛 다발을 끌면 나타나요', 560, 722, 'rgba(255,255,255,.55)', 19, 'center', 700); }
    if (S.reveal >= 2) {
      /* 정답: 적도 다발을 흐리게 함께 보여 비교 */
      var e = span(0), q = [];
      for (k = 0; k <= n; k++) { la = e[0] + (e[1] - e[0]) * k / n; q.push([CX - R * Math.cos(la * RAD), CY - R * Math.sin(la * RAD)]); }
      c.setLineDash([6, 6]); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; c.strokeRect(SX, yOf(0) - BH / 2, q[0][0] - SX, BH); c.setLineDash([]);
      tagBox(c, '고위도일수록 같은 햇빛이 넓게 퍼져요', 330, 44, '#fff', 20);
    }
  }
  return {
    step: function (dt) { t += dt; },
    draw: draw,
    down: function (x, y) { var yc = yOf(S.lat); if (x < SX + 260 && Math.abs(y - yc) < BH / 2 + 34) { S.drag = { dy: yc - y }; S.ever = true; return true; } return false; },
    move: function (x, y) { if (!S.drag) return; S.lat = clamp(latOf(y + S.drag.dy), -72, 72); if (Math.abs(S.lat) < 1.2) S.lat = 0; },
    up: function () { if (!S.drag) return; S.drag = null; note(S.lat); },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: Object.keys(S.seen).length, reveal: S.reveal }; },
    reveal: function (n) { S.reveal = n | 0; },
    reset: reset
  };
}

/* =====================================================================
   실험 2 · 위도 핀 끌기 → 흡수·방출 막대와 그래프
   ===================================================================== */
function createLat() {
  var W = 1120, H = 760, out = [], S, t = 0;
  var GX = 40, GY = 700, GR = 380;               /* 북반구 4분의 1 지구: 중심(GX,GY), 적도 = 오른쪽 아래 */
  var PX = 540, PY = 96, PW = 540, PH = 520;      /* 그래프 칸 */
  function reset() { S = { lat: 5, drag: null, seen: {}, pts: {}, ever: false, line: null, ldrag: false, reveal: 0, put: 0 }; }
  reset();
  function gx(x) { return PX + 40 + (PW - 60) * x; }                  /* x = sin(위도) */
  function gy(v) { return PY + PH - 50 - (PH - 90) * (v - .1) / 1.0; } /* 에너지(상대값) 0.1~1.1 */
  function onG(lat) { return [GX + GR * Math.cos(lat * RAD), GY - GR * Math.sin(lat * RAD)]; }
  function bin(lat) { return Math.round(lat / 3) * 3; }
  function curve(c, f, col, w, dash) { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath(); for (var i = 0; i <= 90; i++) { var x = i / 90, X = gx(x), Y = gy(f(x)); if (i) c.lineTo(X, Y); else c.moveTo(X, Y); } c.stroke(); c.setLineDash([]); }
  function axes(c) {
    rr(c, PX, PY - 60, PW + 20, PH + 70, 16, 'rgba(255,255,255,.05)');
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(gx(0), gy(1.12)); c.lineTo(gx(0), gy(.1)); c.lineTo(gx(1) + 6, gy(.1)); c.stroke();
    txt(c, '1년 동안 에너지양', gx(0) - 6, PY - 30, '#e5e5ea', 18, 'left', 800);
    [0, 10, 20, 30, 45, 60, 90].forEach(function (l) { var X = gx(Math.sin(l * RAD)); c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1; c.beginPath(); c.moveTo(X, gy(1.12)); c.lineTo(X, gy(.1)); c.stroke(); txt(c, l + '°', X, gy(.1) + 24, 'rgba(255,255,255,.85)', 16, 'center', 800); });
    txt(c, '위도 (적도 → 북극)', gx(.5), gy(.1) + 48, '#e5e5ea', 17, 'center', 800);
  }
  function legend(c) {
    dot(c, PX + 300, PY - 36, 8, ABS); txt(c, '흡수', PX + 314, PY - 29, ABS, 18, 'left', 800);
    rr(c, PX + 372, PY - 44, 16, 16, 3, EMI); txt(c, '방출', PX + 394, PY - 29, EMI, 18, 'left', 800);
  }
  function drawGlobe(c) {
    c.fillStyle = 'rgba(120,190,255,.12)'; c.beginPath(); c.arc(GX, GY, GR + 40, -Math.PI / 2, 0); c.lineTo(GX, GY); c.closePath(); c.fill();
    var g = c.createRadialGradient(GX + 60, GY - 60, 30, GX, GY, GR); g.addColorStop(0, '#3f7fb8'); g.addColorStop(1, '#17375a');
    c.fillStyle = g; c.beginPath(); c.moveTo(GX, GY); c.arc(GX, GY, GR, -Math.PI / 2, 0); c.closePath(); c.fill();
    [0, 30, 60].forEach(function (l) { var p = onG(l); c.strokeStyle = l ? 'rgba(255,255,255,.35)' : 'rgba(255,214,10,.8)'; c.lineWidth = 2; c.setLineDash([7, 7]); c.beginPath(); c.moveTo(GX, p[1]); c.lineTo(p[0], p[1]); c.stroke(); c.setLineDash([]);
      txt(c, l ? '북위 ' + l + '°' : '적도', p[0] + 46 * Math.cos(l * RAD) + 8, p[1] - 46 * Math.sin(l * RAD) + 8, l ? '#fff' : '#ffd60a', 17, 'left', 800); });
    txt(c, '북극', GX + 8, GY - GR - 50, '#fff', 17, 'left', 800);
  }
  function drawGraph(c) {
    axes(c); legend(c);
    if (S.reveal >= 2) {
      /* 남음(빗금) · 부족(점) */
      var path = function (a, b) { return function () { c.beginPath(); var i, x; for (i = 0; i <= 60; i++) { x = a + (b - a) * i / 60; if (i) c.lineTo(gx(x), gy(Ax(x))); else c.moveTo(gx(x), gy(Ax(x))); } for (i = 60; i >= 0; i--) { x = a + (b - a) * i / 60; c.lineTo(gx(x), gy(Ex(x))); } c.closePath(); }; };
      c.globalAlpha = .9; hatch(c, path(0, X0), MORE); dots(c, path(X0, 1), LESS); c.globalAlpha = 1;
      curve(c, Ax, ABS, 4); curve(c, Ex, EMI, 4, [10, 6]);
      var bx = gx(X0); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(bx, gy(1.12)); c.lineTo(bx, gy(.1)); c.stroke();
      tagBox(c, '약 38°', bx, gy(1.12) + 4, '#fff', 19);
      tagBox(c, '남음 (흡수 > 방출)', gx(X0 / 2) + 10, gy(.32), MORE, 18);
      tagBox(c, '부족', gx((1 + X0) / 2) + 6, gy(.3), LESS, 18);
    } else if (S.reveal >= 1) {
      tagBox(c, '노란 점과 주황 네모가 만나는 곳은?', gx(.62), gy(1.0), '#fff', 18);
    }
    /* 모은 점 */
    Object.keys(S.pts).forEach(function (k) { var l = +k, x = Math.sin(l * RAD); dot(c, gx(x), gy(A(l)), 6.5, ABS); c.fillStyle = EMI; c.fillRect(gx(x) - 6, gy(E(l)) - 6, 12, 12); });
    /* 지금 핀 위치 */
    if (S.ever) { var xx = gx(Math.sin(S.lat * RAD)); c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2; c.setLineDash([4, 5]); c.beginPath(); c.moveTo(xx, gy(1.12)); c.lineTo(xx, gy(.1)); c.stroke(); c.setLineDash([]); }
    /* 학생이 놓은 경계선 */
    if (S.line != null) { var lx = gx(Math.sin(S.line * RAD)); c.strokeStyle = '#30d158'; c.lineWidth = 4; c.beginPath(); c.moveTo(lx, gy(1.12)); c.lineTo(lx, gy(.1)); c.stroke();
      rr(c, lx - 16, gy(.1) - 40, 32, 34, 8, '#30d158'); txt(c, '↔', lx, gy(.1) - 16, '#000', 20, 'center', 900);
      tagBox(c, '내 경계선 약 ' + Math.round(S.line) + '°', lx, gy(.1) - 58, '#30d158', 17); }
    else if (Object.keys(S.pts).length >= 8) {
      rr(c, gx(.04), gy(.1) - 40, 260, 34, 8, 'rgba(48,209,88,.85)'); txt(c, '↔ 경계선 끌어 놓기', gx(.04) + 130, gy(.1) - 16, '#000', 18, 'center', 900);
    }
  }
  function drawBars(c) {
    /* 왼쪽 위: 지금 위도의 흡수 · 방출 막대 */
    rr(c, 20, 20, 460, 206, 16, 'rgba(255,255,255,.06)');
    if (!S.ever) { txt(c, '핀을 끌어 위도를 골라요', 250, 128, 'rgba(255,255,255,.6)', 20, 'center', 700); return; }
    var a = A(S.lat), e = E(S.lat), bw = 300 / 1.05;
    txt(c, latName(S.lat) + ' · 1년 동안', 40, 56, '#fff', 20, 'left', 900);
    txt(c, '흡수', 40, 104, ABS, 19, 'left', 800); rr(c, 100, 84, bw * a, 26, 8, ABS);
    txt(c, '방출', 40, 150, EMI, 19, 'left', 800); rr(c, 100, 130, bw * e, 26, 8, EMI);
    for (var k = 0; k < 6; k++) { c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(100 + (k * 47 + t * 40) % (bw * e), 136, 6, 14); }
    var d = a - e, s = Math.abs(d) < .012 ? '흡수 ≈ 방출' : d > 0 ? '흡수 > 방출 → 에너지 남음' : '흡수 < 방출 → 에너지 부족';
    tagBox(c, s, 250, 204, Math.abs(d) < .012 ? '#fff' : d > 0 ? MORE : LESS, 19);
  }
  function draw(c) {
    c.fillStyle = '#05070d'; c.fillRect(0, 0, W, H);
    drawGlobe(c); drawBars(c); drawGraph(c);
    /* 핀 */
    var p = onG(S.lat), q = [p[0] + 38 * Math.cos(S.lat * RAD), p[1] - 38 * Math.sin(S.lat * RAD)];
    c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke();
    dot(c, q[0], q[1], S.drag ? 20 : 16, S.drag ? '#ffd60a' : '#ff453a'); dot(c, q[0], q[1], 6, '#fff');
    if (!S.ever) tagBox(c, '핀을 끌어 북극 쪽으로', q[0] + 30, q[1] - 34, '#fff', 18, null, 'right');
    txt(c, '1년 평균 · 예시 모형 · 가로축은 땅 넓이에 비례', W - 20, H - 14, 'rgba(255,255,255,.7)', 16, 'right', 700);
  }
  function pinHit(x, y) { var p = onG(S.lat), q = [p[0] + 38 * Math.cos(S.lat * RAD), p[1] - 38 * Math.sin(S.lat * RAD)]; return Math.hypot(x - q[0], y - q[1]) < 44; }
  function lineHit(x, y) {
    if (y < gy(.1) - 50 || y > gy(.1) + 4) return false;
    if (S.line != null) return Math.abs(x - gx(Math.sin(S.line * RAD))) < 30;
    return Object.keys(S.pts).length >= 8 && x > gx(.04) && x < gx(.04) + 260;
  }
  /* 10° 띠마다 처음 지날 때 기록 한 줄 (그 띠 가운데쯤에 왔을 때) */
  function seen(lat) { var k = Math.round(lat / 10) * 10; if (S.seen[k] || Math.abs(lat - k) > 2.5) return; S.seen[k] = 1; var a = A(k), e = E(k), d = a - e;
    out.push(latName(k) + ' · 흡수 ' + (Math.abs(d) < .012 ? '≈' : d > 0 ? '>' : '<') + ' 방출 · ' + (Math.abs(d) < .012 ? '거의 같아요' : d > 0 ? '<b>에너지가 남아요</b>' : '<b>에너지가 부족해요</b>')); }
  function addPt(lat) { var k = bin(lat); if (S.pts[k] == null) S.pts[k] = 1; }
  return {
    step: function (dt) { t += dt; },
    draw: draw,
    down: function (x, y) {
      if (pinHit(x, y)) { S.drag = true; S.ever = true; return true; }
      if (lineHit(x, y)) { S.ldrag = true; if (S.line == null) S.line = 15; return true; }
      return false;
    },
    move: function (x, y) {
      if (S.drag) { var a = Math.atan2(GY - y, x - GX) / RAD; S.lat = clamp(a, 0, 88); addPt(S.lat); seen(S.lat); return; }
      if (S.ldrag) { var u = clamp((x - PX - 40) / (PW - 60), 0, 1); S.line = clamp(Math.asin(u) / RAD, 0, 88); }
    },
    up: function () {
      if (S.drag) { S.drag = false; seen(S.lat); }
      if (S.ldrag) { S.ldrag = false; S.put++; out.push('경계선을 <b>북위 약 ' + Math.round(S.line) + '°</b>에 놓았어요.'); }
    },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: Object.keys(S.seen).length, line: S.line, put: S.put, reveal: S.reveal }; },
    reveal: function (n) { S.reveal = n | 0; },
    reset: reset
  };
}

/* =====================================================================
   실험 3 · 대기 대순환 켜고 끄기 (생각 실험)
   ===================================================================== */
/* 두 칸 모형: 저위도(0~38°, 넓이 X0) · 고위도(38~90°, 넓이 1−X0) */
var AL = integ(Ax, 0, X0) / X0, AH = integ(Ax, X0, 1) / (1 - X0), EL = integ(Ex, 0, X0) / X0, EH = integ(Ex, X0, 1) / (1 - X0);
var F0 = X0 * (AL - EL);                    /* 평소 대순환이 옮기는 에너지 = 저위도에서 남는 양 = 고위도에서 부족한 양 */
var TL0 = .70, TH0 = .34, DT = .16;         /* 온도계 눈금(상대값), 끄면 저위도는 DT 만큼 오름 */
var BK = (AL - EL) / DT, KC = F0 / (TL0 - TH0), TAU = 2.6;
function createCarry() {
  var W = 1120, H = 760, out = [], S, t = 0;
  var GX = 40, GY = 690, GR = 300, HS = 80;
  var SW = { x: 40, y: 20, w: 280, h: 64 };
  function reset() { S = { on: true, TL: TL0, TH: TH0, hist: [], ht: 0, ev: 0, flag: {}, reveal: 0, pk: [], ever: false, tOff: 0, tOn: 0 }; for (var i = 0; i < 14; i++) S.pk.push(i / 14); }
  reset();
  function eL(T) { return EL + BK * (T - TL0); }
  function eH(T) { return EH + BK * (T - TH0); }
  function flux() { return S.on ? KC * (S.TL - S.TH) : 0; }
  function P(lat, z) { var f = lat * RAD, r = GR + z * HS; return [GX + r * Math.cos(f), GY - r * Math.sin(f)]; }
  function sim(dt) {
    var C = BK * TAU, f = flux();
    var dL = (AL - eL(S.TL) - f / X0) / C, dH = (AH - eH(S.TH) + f / (1 - X0)) / C;
    S.TL += dL * dt; S.TH += dH * dt;
    return Math.abs(dL) + Math.abs(dH);
  }
  function step(dt) {
    t += dt; var sp = 0; for (var i = 0; i < 4; i++) sp = sim(dt / 4);
    S.ht += dt; if (S.ht > .25) { S.ht = 0; S.hist.push([S.TL, S.TH, S.on]); if (S.hist.length > 120) S.hist.shift(); }
    var gap = S.TL - S.TH;
    if (!S.on) { S.tOff += dt; if (!S.flag.off && S.tOff > 3 && sp < .004) { S.flag.off = 1; S.ev++; out.push('대순환을 끈 뒤 · 저위도는 따뜻해지고 고위도는 차가워져 <b>온도 차가 커지다가 멈췄어요</b>. 저위도·고위도 모두 방출 = 흡수가 되었어요.'); } }
    else if (S.flag.off) { S.tOn += dt; if (!S.flag.on && S.tOn > 3 && Math.abs(gap - (TL0 - TH0)) < .015) { S.flag.on = 1; S.ev++; out.push('대순환을 다시 켠 뒤 · 남는 에너지가 고위도로 옮겨져 <b>원래 온도 차로 돌아왔어요</b>.'); } }
    if (S.on) S.pk = S.pk.map(function (u) { return ((u + dt * .12) % 1 + 1) % 1; });
  }
  function drawCells(c) {
    /* 5차시에서 본 공기의 흐름: 순환 3개 (흐리게) */
    [0, 1, 2].forEach(function (i) { var a0 = i * 30, pts = []; for (var k = 0; k <= 48; k++) { var th = k / 48 * 6.2832, s = .5 + .38 * Math.cos(th), z = .5 + .34 * Math.sin(th); pts.push(P(a0 + s * 30, z)); }
      c.strokeStyle = 'rgba(200,220,255,.35)'; c.lineWidth = 3; c.setLineDash([6, 6]); c.beginPath(); pts.forEach(function (p, k) { if (k) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); c.setLineDash([]);
      var sg = i % 2 === 0 ? -1 : 1; [36, 12].forEach(function (k) { var p0 = pts[k], p1 = pts[sg < 0 ? k - 3 : k + 3]; arrow(c, p0[0], p0[1], p1[0], p1[1], 'rgba(200,220,255,.5)', 3); }); });
    tagBox(c, '공기의 흐름 (5차시 순환 3개)', P(68, 1.55)[0] + 10, P(68, 1.55)[1], 'rgba(220,230,255,.9)', 16, null, 'left');
  }
  function drawEnergy(c) {
    /* 에너지가 옮겨지는 방향: 저위도 → 고위도 (공기의 흐름과 다른 화살표) */
    var path = []; for (var k = 0; k <= 60; k++) { var la = 6 + 78 * k / 60; path.push(P(la, 1.22)); }
    var on = S.on;
    c.strokeStyle = on ? 'rgba(255,159,10,.35)' : 'rgba(255,255,255,.12)'; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); path.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke();
    var e = path[60], f = path[54]; arrow(c, f[0], f[1], e[0] - (e[0] - f[0]) * -.4, e[1] - (e[1] - f[1]) * -.4, on ? ENERGY : 'rgba(255,255,255,.25)', 10);
    if (on) S.pk.forEach(function (u) { var p = path[Math.floor(u * 58)]; rr(c, p[0] - 9, p[1] - 9, 18, 18, 4, '#fff3c4'); c.strokeStyle = ENERGY; c.lineWidth = 3; c.stroke(); });
    tagBox(c, on ? '에너지 운반: 저위도 → 고위도' : '대순환 꺼짐: 에너지 운반 없음', 40, 128, on ? ENERGY : '#c7c7cc', 18, null, 'left');
  }
  function thermo(c, x, y, h, v, name, col) {
    rr(c, x - 14, y, 28, h, 14, 'rgba(255,255,255,.14)'); dot(c, x, y + h + 10, 22, col);
    var lv = clamp(v, 0, 1); rr(c, x - 7, y + 8 + (h - 16) * (1 - lv), 14, (h - 16) * lv + 12, 7, col);
    for (var k = 1; k < 10; k++) { c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x + 16, y + h * k / 10, 8, 2); }
    txt(c, name, x, y + h + 58, '#fff', 18, 'center', 800);
  }
  function drawRight(c) {
    /* 온도계 두 개 + 시간 그래프 */
    thermo(c, 590, 120, 300, S.TL, '저위도', '#ff9f6a'); thermo(c, 680, 120, 300, S.TH, '고위도', '#7fc8ff');
    txt(c, '따뜻함', 562, 140, 'rgba(255,255,255,.7)', 15, 'right', 800); txt(c, '차가움', 562, 410, 'rgba(255,255,255,.7)', 15, 'right', 800);
    var X0g = 750, Y0g = 120, Wg = 350, Hg = 300;
    rr(c, X0g - 10, Y0g - 10, Wg + 20, Hg + 20, 12, 'rgba(255,255,255,.05)');
    txt(c, '시간에 따른 온도', X0g, Y0g - 18, '#e5e5ea', 17, 'left', 800);
    function Yg(v) { return Y0g + Hg * (1 - clamp(v, 0, 1)); }
    var n = S.hist.length, i, xs = function (k) { return X0g + Wg * k / 119; };
    for (i = 1; i < n; i++) if (!S.hist[i][2]) { c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(xs(i - 1), Y0g, xs(i) - xs(i - 1) + .5, Hg); }
    [[0, '#ff9f6a', []], [1, '#7fc8ff', [8, 5]]].forEach(function (s) { c.strokeStyle = s[1]; c.lineWidth = 4; c.setLineDash(s[2]); c.beginPath(); for (i = 0; i < n; i++) { var X = xs(i), Y = Yg(S.hist[i][s[0]]); if (i) c.lineTo(X, Y); else c.moveTo(X, Y); } c.stroke(); c.setLineDash([]); });
    c.strokeStyle = '#ff9f6a'; c.lineWidth = 4; c.beginPath(); c.moveTo(X0g, Y0g + Hg + 30); c.lineTo(X0g + 30, Y0g + Hg + 30); c.stroke(); txt(c, '저위도', X0g + 38, Y0g + Hg + 36, '#ff9f6a', 15, 'left', 800);
    c.strokeStyle = '#7fc8ff'; c.setLineDash([8, 5]); c.beginPath(); c.moveTo(X0g + 120, Y0g + Hg + 30); c.lineTo(X0g + 150, Y0g + Hg + 30); c.stroke(); c.setLineDash([]); txt(c, '고위도', X0g + 158, Y0g + Hg + 36, '#7fc8ff', 15, 'left', 800);
    c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(X0g + 236, Y0g + Hg + 22, 16, 16); txt(c, '끈 동안', X0g + 258, Y0g + Hg + 36, 'rgba(255,255,255,.75)', 15, 'left', 800);
    /* 온도 차 막대 */
    var gap = S.TL - S.TH; txt(c, '저위도와 고위도의 온도 차', X0g, 494, '#e5e5ea', 17, 'left', 800);
    rr(c, X0g, 506, Wg, 24, 8, 'rgba(255,255,255,.08)'); rr(c, X0g, 506, Wg * clamp(gap / .8, 0, 1), 24, 8, '#ffd60a');
    c.strokeStyle = '#fff'; c.setLineDash([4, 4]); c.lineWidth = 2; var ox = X0g + Wg * (TL0 - TH0) / .8; c.beginPath(); c.moveTo(ox, 500); c.lineTo(ox, 536); c.stroke(); c.setLineDash([]);
    txt(c, '평소', ox, 554, 'rgba(255,255,255,.75)', 14, 'center', 800);
  }
  function drawBudget(c) {
    /* 아래: 칸마다 흡수 · 방출 · 운반 (상대값) */
    rr(c, 560, 570, 540, 176, 14, 'rgba(255,255,255,.05)');
    var f = flux(), k = 360;
    function row(y, nm, a, e, col) { txt(c, nm, 576, y + 2, col, 17, 'left', 900);
      txt(c, '흡수', 660, y - 10, ABS, 14, 'left', 800); rr(c, 700, y - 24, k * a, 14, 5, ABS);
      txt(c, '방출', 660, y + 12, EMI, 14, 'left', 800); rr(c, 700, y - 2, k * e, 14, 5, EMI); }
    row(612, '저위도', AL, eL(S.TL), '#ff9f6a'); row(672, '고위도', AH, eH(S.TH), '#7fc8ff');
    txt(c, '운반', 576, 728, ENERGY, 17, 'left', 900); rr(c, 700, 714, Math.min(380, k * 4 * f), 14, 5, ENERGY);
    if (!S.on) txt(c, '없음', 706, 727, '#c7c7cc', 15, 'left', 800);
  }
  function draw(c) {
    c.fillStyle = '#05070d'; c.fillRect(0, 0, W, H);
    /* 4분의 1 지구 + 대기 */
    c.fillStyle = 'rgba(120,190,255,.12)'; c.beginPath(); c.arc(GX, GY, GR + HS, -Math.PI / 2, 0); c.lineTo(GX, GY); c.closePath(); c.fill();
    var g = c.createRadialGradient(GX + 60, GY - 60, 30, GX, GY, GR); g.addColorStop(0, '#3f7fb8'); g.addColorStop(1, '#17375a'); c.fillStyle = g; c.beginPath(); c.moveTo(GX, GY); c.arc(GX, GY, GR, -Math.PI / 2, 0); c.closePath(); c.fill();
    /* 저위도 · 고위도 칸 색 (온도) */
    function zone(a0, a1, v, warm) { c.fillStyle = warm ? 'rgba(255,120,60,' + (.15 + .5 * clamp(v, 0, 1)) + ')' : 'rgba(120,200,255,' + (.15 + .5 * clamp(1 - v, 0, 1)) + ')'; c.beginPath(); c.moveTo(GX, GY); c.arc(GX, GY, GR, -a1 * RAD, -a0 * RAD); c.closePath(); c.fill(); }
    zone(0, 38, S.TL, true); zone(38, 90, S.TH, false);
    var b = P(38, 0), b2 = P(38, 1.05); c.strokeStyle = '#fff'; c.lineWidth = 2; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(GX, GY); c.lineTo(b2[0], b2[1]); c.stroke(); c.setLineDash([]);
    txt(c, '약 38°', b2[0] + 8, b2[1] - 6, '#fff', 16, 'left', 800);
    txt(c, '저위도', P(16, -.9)[0], P(16, -.9)[1], '#fff', 19, 'center', 900); txt(c, '고위도', P(66, -1.2)[0], P(66, -1.2)[1], '#fff', 19, 'center', 900);
    drawCells(c); drawEnergy(c); drawRight(c); drawBudget(c);
    /* 스위치 */
    rr(c, SW.x, SW.y, SW.w, SW.h, 32, S.on ? 'rgba(48,209,88,.25)' : 'rgba(255,255,255,.1)'); c.strokeStyle = S.on ? '#30d158' : '#8e8e93'; c.lineWidth = 3; c.stroke();
    dot(c, S.on ? SW.x + SW.w - 32 : SW.x + 32, SW.y + 32, 24, S.on ? '#30d158' : '#8e8e93');
    txt(c, S.on ? '대순환 켜짐' : '대순환 꺼짐', SW.x + SW.w / 2 + (S.on ? -18 : 18), SW.y + 41, '#fff', 22, 'center', 900);
    if (!S.ever && S.reveal < 1) tagBox(c, '눌러서 꺼 봐요', SW.x + SW.w + 14, SW.y + 42, '#fff', 18, null, 'left');
    if (S.reveal >= 2) tagBox(c, '대순환은 남는 에너지를 고위도로 옮겨 온도 차가 계속 커지지 않게 해요', 700, 66, '#fff', 17);
    else if (S.reveal >= 1) tagBox(c, '끈 뒤 온도가 멈춘 까닭: 아래 흡수·방출 막대를 봐요', 700, 66, '#fff', 17);
    txt(c, '생각 실험 · 시간은 크게 줄임 · 대기 두께 과장', 1100, 26, 'rgba(255,255,255,.65)', 15, 'right', 700);
  }
  return {
    step: step, draw: draw,
    down: function (x, y) { if (hit(SW, x, y)) { S.on = !S.on; S.ever = true; if (S.on) S.tOn = 0; else { S.tOff = 0; S.flag.on = 0; S.flag.off = 0; }
      out.push(S.on ? '대순환을 <b>다시 켰어요</b>.' : '대순환을 <b>껐어요</b> (생각 실험).'); return true; } return false; },
    move: function () {}, up: function () {},
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: S.ev, on: S.on, reveal: S.reveal }; },
    reveal: function (n) { S.reveal = n | 0; },
    reset: reset
  };
}

window.WX6 = { createBeam: createBeam, createLat: createLat, createCarry: createCarry, A: A, E: E, Ax: Ax, Ex: Ex, X0: X0, P: P, integ: integ, hatch: hatch, dots: dots, sun: sun,
  colors: { SUN: SUN, ABS: ABS, EMI: EMI, MORE: MORE, LESS: LESS, ENERGY: ENERGY } };
})();
