/* 날씨와 기후 변화 14차시 「일기도 · 위성 영상 · 레이더 영상 해석」 실험 core (교사 화면 · 학생 태블릿 · 게임 공용, 전역 WX14)
   - make(spec|seed) : 같은 시각의 예시 날씨 하나(기압 배치 · 구름 · 비)를 만든다. 세 자료는 모두 이 한 상황에서 나온다.
   - render(S, 'chart'|'sat'|'radar', s) : 그 상황의 일기도 · 위성 영상(가시) · 레이더 영상을 그림으로 만든다(한 번 만들어 두고 다시 씀).
   - createLayers : 겹쳐 보기 창. 가운데 칸막이를 좌우로 끌어 왼쪽은 일기도, 오른쪽은 위성 또는 레이더로 본다.
                    관측 핀을 끌어 놓은 곳의 기압 · 구름 · 비를 표에 모으고, 맑음 · 흐림 · 비를 고른다.
   과학 약속
   · 세 자료는 같은 시각의 한 상황: 저기압 둘레에 구름이 많고, 비는 두꺼운 구름 아래에서만 온다(구름이 있어도 비가 안 오는 곳이 있다).
   · 일기도 = 같은 시각에 여러 곳에서 잰 값으로 그린 기압 배치(등압선 · 저 · 고). 단위 hPa.
   · 위성 영상은 가시 영상으로 그린다: 구름이 두꺼울수록 더 하얗게 보인다. (적외 영상은 구름 꼭대기 높이 → 「더 알아보기」 한 줄만)
   · 레이더 영상 = 땅의 레이더가 쏜 전파가 빗방울에 부딪쳐 돌아온 것 → 지금 비가 오는 곳과 세기(파랑·초록 약함, 노랑·빨강 강함).
     레이더가 닿는 범위 밖은 비가 와도 보이지 않는다.
   · 맑음은 구름이 하나도 없다는 뜻이 아니다(구름이 조금 있어도 맑음). 숫자 기준은 쓰지 않는다.
   · 지도와 해안선은 새로 간단히 그린 것, 모든 값은 꾸민 예시. 전선 · 일기 기호(풍향 · 풍속) · 강수량 수치 · 태풍은 다루지 않음.
   공통 틀(실험): step(dt) · draw(c) · down(x,y) · move(x,y) · up() · take() · info() · reset() · reveal(n) · 캔버스 1120×760
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
var F = 'Pretendard Variable, Pretendard, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 24) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function rr(c, x, y, w, h, r, fill) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } }
function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
function tagBox(c, s, x, y, col, px, bg, al) { px = px || 20; c.font = '700 ' + px + 'px ' + F; var w = c.measureText(s).width + 20, x0 = al === 'left' ? x : al === 'right' ? x - w : x - w / 2; rr(c, x0, y - px * 1.05, w, px * 1.5, 8, bg || 'rgba(10,14,22,.85)'); txt(c, s, x0 + w / 2, y, col, px); return w; }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function lerp(a, b, u) { return a + (b - a) * u; }
function nz(x, y) { return .5 * Math.sin(x * .031 + y * .017 + 1.3) + .3 * Math.sin(x * .013 - y * .041) + .2 * Math.sin(x * .057 + y * .049 + 2.1); }  /* 구름 가장자리를 울퉁불퉁하게 */
function sm(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
function hsh(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function rng(seed) { var a = (seed >>> 0) || 1; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function puff(c, x, y, r, a, tint) { if (a < .02 || r < 1) return; var g = c.createRadialGradient(x - r * .3, y - r * .35, r * .1, x, y, r); g.addColorStop(0, 'rgba(255,255,255,' + a + ')'); g.addColorStop(.65, (tint || 'rgba(220,226,234,') + a * .9 + ')'); g.addColorStop(1, (tint || 'rgba(210,218,228,') + '0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
function hand(c, x, y, s, col) { s = s || 1; c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col || '#ffd60a'; c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 2;
  c.beginPath(); c.roundRect(-11, -4, 22, 24, 7); c.fill(); c.stroke(); [[-10, -16], [-4, -22], [2, -22], [8, -18]].forEach(function (p) { c.beginPath(); c.roundRect(p[0], p[1], 5.5, 22, 3); c.fill(); c.stroke(); }); c.restore(); }

/* ---------- 지도 (새로 간단히 그린 한반도 둘레 · 지도 좌표 700×560, 위가 북쪽) ---------- */
var MW = 700, MH = 560;
var LAND = [[205, 0], [470, 0], [455, 60], [440, 110], [448, 160], [462, 210], [470, 260], [478, 310], [486, 360], [480, 400], [462, 425], [430, 438], [400, 445], [370, 440], [345, 452], [320, 448], [295, 455], [272, 440],
  [280, 410], [262, 380], [275, 345], [258, 310], [270, 275], [255, 240], [262, 205], [245, 175], [255, 150], [235, 120], [225, 80], [200, 50]];
var WEST = [[0, 0], [70, 0], [92, 70], [62, 150], [84, 235], [44, 330], [0, 370]];          /* 서쪽 대륙 가장자리 */
var EAST = [[560, 560], [598, 478], [646, 438], [700, 418], [700, 560]];                     /* 남동쪽 섬 */
var JEJU = { x: 318, y: 520, rx: 40, ry: 17 };
var CITIES = [{ n: '서울', x: 292, y: 162 }, { n: '강릉', x: 430, y: 170 }, { n: '대전', x: 320, y: 272 }, { n: '대구', x: 412, y: 330 }, { n: '광주', x: 300, y: 400 }, { n: '부산', x: 452, y: 412 }, { n: '제주', x: 318, y: 520 }];
var RADARS = [[268, 168], [430, 150], [300, 335], [440, 385], [330, 505]], RR = 150;
function covered(x, y) { for (var i = 0; i < RADARS.length; i++) if (Math.hypot(x - RADARS[i][0], y - RADARS[i][1]) < RR) return true; return false; }
function poly(c, P, ox, oy, s) { c.beginPath(); P.forEach(function (p, i) { var X = ox + p[0] * s, Y = oy + p[1] * s; if (i) c.lineTo(X, Y); else c.moveTo(X, Y); }); c.closePath(); }
function lands(c, ox, oy, s, fill, stroke, lw) { [LAND, WEST, EAST].forEach(function (P) { poly(c, P, ox, oy, s); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } });
  c.beginPath(); c.ellipse(ox + JEJU.x * s, oy + JEJU.y * s, JEJU.rx * s, JEJU.ry * s, -.1, 0, 6.2832); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } }

/* ---------- 상황 만들기 ----------
   spec = { L:{x,y,d,R}, H:{x,y,d,R}, B:[{x,y,a,r}] }  (B: 따로 떠 있는 구름 덩어리, a < .6 이면 얇은 구름 · 비 없음) */
function make(spec) {
  if (typeof spec === 'number') spec = gen(spec);
  var L = spec.L, H = spec.H, B = spec.B || [];
  var S = { spec: spec, L: L, H: H, B: B, cache: {} };
  S.p = function (x, y) { var a = x - L.x, b = y - L.y, e = x - H.x, f = y - H.y; return 1012 - L.d * Math.exp(-(a * a + b * b) / (L.R * L.R)) + H.d * Math.exp(-(e * e + f * f) / (H.R * H.R)); };
  /* 구름: 저기압 둘레(동쪽으로 조금 치우침) + 따로 뜬 구름. 고기압 가까이는 걷힘 */
  S.c = function (x, y) { var a = x - L.x - 28, b = y - L.y, def = L.d * Math.exp(-(a * a + b * b) / (L.R * L.R * .8)) * (1 + .14 * nz(x, y)), v = sm((def - 4) / 7);
    B.forEach(function (o) { var dx = x - o.x, dy = y - o.y; v = Math.max(v, o.a * Math.exp(-(dx * dx + dy * dy) / (o.r * o.r) * (1 - .25 * nz(x + o.x, y)))); });
    var e = x - H.x, f = y - H.y; v *= 1 - .6 * Math.exp(-(e * e + f * f) / (H.R * H.R * .5)); return clamp(v, 0, 1); };
  /* 비 세기 0~1 : 저기압 한가운데의 아주 두꺼운 구름 아래, 또는 비를 품은 구름 덩어리(w) 아래에서만. 두꺼운 구름이어도 비가 없는 곳이 남는다 */
  S.ri = function (x, y) { var a = x - L.x - 28, b = y - L.y, def = L.d * Math.exp(-(a * a + b * b) / (L.R * L.R * .8)) * (1 + .14 * nz(x, y)), v = sm((def - 8.5) / 5);
    B.forEach(function (o) { if (!o.w) return; var dx = x - o.x, dy = y - o.y; v = Math.max(v, o.w * sm((Math.exp(-(dx * dx + dy * dy) / (o.r * o.r)) - .55) / .3)); });
    return Math.min(v, sm((S.c(x, y) - .6) / .15)); };
  S.at = function (x, y) { var p = S.p(x, y), cv = S.c(x, y), ri = S.ri(x, y), cov = covered(x, y), cl = cv < .2 ? 0 : cv < .6 ? 1 : 2, rl = ri < .04 ? 0 : ri < .55 ? 1 : 2;
    return { p: p, c: cv, ri: ri, cov: cov, cl: cl, rl: rl, wx: rl ? 2 : cl === 2 ? 1 : 0 }; };
  S.city = function (i) { var C = CITIES[i], o = S.at(C.x, C.y); o.n = C.n; o.i = i; o.dL = Math.hypot(C.x - L.x, C.y - L.y); return o; };
  return S;
}
/* 문제용 무작위 상황 (같은 seed → 같은 상황) */
function gen(seed) { var R = rng(seed), L, H, k;
  L = { x: 150 + R() * 340, y: 90 + R() * 320, d: 9 + R() * 7, R: 160 + R() * 50 };
  for (k = 0; k < 30; k++) { H = { x: 60 + R() * 600, y: 50 + R() * 480, d: 6 + R() * 6, R: 200 + R() * 60 }; if (Math.hypot(H.x - L.x, H.y - L.y) > 300) break; }
  var B = [], n = 1 + Math.floor(R() * 3);
  for (k = 0; k < 12 && B.length < n; k++) { var th = R() < .5, b = { x: 230 + R() * 270, y: 120 + R() * 400, a: th ? .72 + R() * .2 : .32 + R() * .2, r: 45 + R() * 30, w: th && R() < .4 ? .5 + R() * .5 : 0 };
    if (Math.hypot(b.x - L.x, b.y - L.y) > 200 && Math.hypot(b.x - H.x, b.y - H.y) > 120) B.push(b); }
  if (R() < .5) B.push({ x: 70 + R() * 50, y: 220 + R() * 160, a: .95, r: 55 + R() * 20, w: 1 });   /* 서해 먼바다 두꺼운 비구름(레이더 범위 밖) */
  return { L: L, H: H, B: B };
}
/* 실험 · 개념 장면에 쓰는 정해진 예시 */
var LAB = { L: { x: 215, y: 205, d: 14, R: 200 }, H: { x: 600, y: 470, d: 10, R: 240 }, B: [{ x: 440, y: 160, a: .85, r: 60 }, { x: 412, y: 335, a: .45, r: 55 }, { x: 92, y: 300, a: .95, r: 62, w: 1 }] };

/* ---------- 세 자료 그리기 (지도 좌표 → 배율 s, 미리 그려 두고 다시 씀) ---------- */
var K = 2;  /* 미리 그린 그림의 해상도 배율 */
function off(w, h) { var o = document.createElement('canvas'); o.width = Math.round(w * K); o.height = Math.round(h * K); var c = o.getContext('2d'); c.scale(K, K); return [o, c]; }
function isobars(S) { if (S.cache.iso) return S.cache.iso; var st = 8, nx = MW / st, ny = MH / st, G = [], i, j, out = [];
  for (j = 0; j <= ny; j++) { G.push([]); for (i = 0; i <= nx; i++) G[j].push(S.p(i * st, j * st)); }
  for (var Lv = 992; Lv <= 1028; Lv += 4) { var segs = [];
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { var v = [G[j][i], G[j][i + 1], G[j + 1][i + 1], G[j + 1][i]], P = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], cut = [];
      for (var e = 0; e < 4; e++) { var a = v[e], b = v[(e + 1) % 4]; if ((a - Lv) * (b - Lv) < 0) { var u = (Lv - a) / (b - a), pa = P[e], pb = P[(e + 1) % 4]; cut.push([lerp(pa[0], pb[0], u) * st, lerp(pa[1], pb[1], u) * st]); } }
      if (cut.length === 2) segs.push(cut); else if (cut.length === 4) { segs.push([cut[0], cut[1]]); segs.push([cut[2], cut[3]]); } }
    if (segs.length) out.push({ L: Lv, segs: segs }); }
  var placed = [[S.L.x, S.L.y], [S.H.x, S.H.y]].concat(CITIES.map(function (C) { return [C.x, C.y]; }));
  out.forEach(function (o) { var best = null, bd = -1; o.segs.forEach(function (sg) { var mx = (sg[0][0] + sg[1][0]) / 2, my = (sg[0][1] + sg[1][1]) / 2; if (mx < 30 || mx > MW - 30 || my < 24 || my > MH - 24) return;
      var dm = 1e9; placed.forEach(function (p) { dm = Math.min(dm, Math.hypot(p[0] - mx, p[1] - my)); }); if (dm > bd) { bd = dm; best = [mx, my]; } }); o.lab = best; if (best) placed.push(best); });
  S.cache.iso = out; return out; }
function render(S, kind, s) {
  var key = kind + ':' + s; if (S.cache[key]) return S.cache[key];
  var w = MW * s, h = MH * s, oc = off(w, h), o = oc[0], c = oc[1];
  if (kind === 'chart') {
    c.fillStyle = '#e9eef2'; c.fillRect(0, 0, w, h); lands(c, 0, 0, s, '#d5dcc4', '#8a9784', 1.6);
    c.strokeStyle = '#2c2c2e'; c.lineWidth = 1.8; c.lineCap = 'round';
    var iso = isobars(S); iso.forEach(function (o2) { c.beginPath(); o2.segs.forEach(function (sg) { c.moveTo(sg[0][0] * s, sg[0][1] * s); c.lineTo(sg[1][0] * s, sg[1][1] * s); }); c.stroke(); });
    iso.forEach(function (o2) { if (o2.lab) tagBox(c, o2.L + '', o2.lab[0] * s, o2.lab[1] * s + 6, '#1c1c1e', 14, 'rgba(233,238,242,.95)'); });
    [[S.L, '저', '#c81e1e'], [S.H, '고', '#1a4fc4']].forEach(function (q) { var x = clamp(q[0].x, 20, MW - 20) * s, y = clamp(q[0].y, 24, MH - 10) * s; txt(c, q[1], x, y + 14, q[2], 40 * Math.max(.8, s), 'center', 900); });
  } else if (kind === 'sat' || kind === 'cloud') {   /* cloud: 구름만(배경 없음) · 표지에서 땅 위로 흘려 보낼 때 */
    if (kind === 'sat') { c.fillStyle = '#081320'; c.fillRect(0, 0, w, h); lands(c, 0, 0, s, '#1f2b1d', null); }
    var st = 13; for (var y = 4; y < MH; y += st) for (var x = 4; x < MW; x += st) { var i = x * 7 + y * 13, jx = x + (hsh(i) - .5) * 10, jy = y + (hsh(i + 1) - .5) * 10, a = S.c(jx, jy) * (.88 + .2 * hsh(i + 5));
      if (a > .06) puff(c, jx * s, jy * s, (8 + 8 * a + hsh(i + 2) * 4) * s, Math.min(.95, Math.pow(a, 1.35) * 1.05), a > .6 ? 'rgba(238,242,248,' : 'rgba(150,160,176,'); }
  } else {
    c.fillStyle = '#0e1218'; c.fillRect(0, 0, w, h);
    /* 범위 밖 빗금: 전체에 빗금을 긋고, 레이더가 닿는 곳만 다시 칠한다 */
    c.strokeStyle = 'rgba(255,255,255,.1)'; c.lineWidth = 2; for (var q = -h; q < w; q += 16) { c.beginPath(); c.moveTo(q, h); c.lineTo(q + h, 0); c.stroke(); }
    c.beginPath(); RADARS.forEach(function (r) { c.moveTo((r[0] + RR) * s, r[1] * s); c.arc(r[0] * s, r[1] * s, RR * s, 0, 6.2832); }); c.fillStyle = '#18202b'; c.fill();
    lands(c, 0, 0, s, null, '#5b6672', 1.8);
    var g = 5; for (y = 0; y < MH; y += g) for (x = 0; x < MW; x += g) { var cx = x + g / 2, cy = y + g / 2; if (!covered(cx, cy)) continue; var ri = S.ri(cx, cy); if (ri < .04) continue;
      c.fillStyle = ri < .3 ? '#3e9dff' : ri < .55 ? '#35c46a' : ri < .8 ? '#ffd60a' : '#ff453a'; c.fillRect(x * s, y * s, g * s + .6, g * s + .6); }
    /* 레이더 범위의 바깥 테두리만 점선으로 */
    c.save(); c.setLineDash([7, 6]); c.strokeStyle = 'rgba(200,210,224,.6)'; c.lineWidth = 1.6; c.beginPath();
    RADARS.forEach(function (r, ri0) { var on = false; for (var k = 0; k <= 180; k++) { var an = k / 180 * 6.2832, px = r[0] + RR * Math.cos(an), py = r[1] + RR * Math.sin(an), inside = false;
      RADARS.forEach(function (o, j) { if (j !== ri0 && Math.hypot(px - o[0], py - o[1]) < RR - .5) inside = true; });
      if (!inside) { if (on) c.lineTo(px * s, py * s); else c.moveTo(px * s, py * s); on = true; } else on = false; } }); c.stroke(); c.restore();
  }
  S.cache[key] = o; return o; }
function drawData(c, S, kind, ox, oy, s) { var o = render(S, kind, s); c.drawImage(o, ox, oy, MW * s, MH * s); }
/* 도시 이름 (모든 자료 위에) : hl = 강조할 도시 번호 목록 */
function drawCities(c, ox, oy, s, light, hl, px) { px = px || 17;
  CITIES.forEach(function (C, i) { var x = ox + C.x * s, y = oy + C.y * s, on = hl && hl.indexOf(i) >= 0;
    dot(c, x, y, on ? 7 : 5, on ? '#ffd60a' : (light ? '#1c1c1e' : '#fff')); c.strokeStyle = light ? '#fff' : '#000'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, on ? 7 : 5, 0, 6.2832); c.stroke();
    var right = C.x < 380 && C.n !== '제주'; tagBox(c, C.n, x + (right ? -10 : 10), y - 8, on ? '#1c1c1e' : (light ? '#1c1c1e' : '#fff'), px, on ? 'rgba(255,214,10,.95)' : (light ? 'rgba(255,255,255,.88)' : 'rgba(10,14,22,.78)'), right ? 'right' : 'left'); }); }
var NAMES = { chart: '일기도', sat: '위성 영상(가시)', radar: '레이더 영상' };
var CLW = ['구름 거의 없음', '얇은 구름 조금', '두꺼운 구름'], RLW = ['비 없음', '약한 비', '강한 비'], WXW = ['맑음', '흐림', '비'];
/* 레이더 범례 */
function radarLegend(c, x, y, px) { px = px || 16; var cols = ['#3e9dff', '#35c46a', '#ffd60a', '#ff453a'], w = 40;
  txt(c, '약함', x, y + px * .4 + 18, '#e5e5ea', px, 'left', 800); cols.forEach(function (k, i) { rr(c, x + 44 + i * (w + 4), y, w, 22, 5, k); }); txt(c, '강함', x + 44 + 4 * (w + 4) + 4, y + px * .4 + 18 - 9 + 9, '#e5e5ea', px, 'left', 800); }

/* ============================================================
   겹쳐 보기 창 (실험)
   ============================================================ */
function createLayers() {
  var W = 1120, H = 760, out = [], S0 = make(LAB), St, t = 0;
  var s = .96, MX = 14, MY = 78, MWs = MW * s, MHs = MH * s;           /* 지도 674×538 */
  var PX = 706, PW = 400;                                              /* 오른쪽 칸 */
  var DOCK = { x: PX + PW / 2, y: 150 };
  function reset() { St = { dv: MWs / 2, kind: 'sat', drag: null, pin: null, cells: null, tries: 0, picked: null, n: 0, rows: [], tip: '', tipT: 0, ever: false, foundDry: false, reveal: St ? St.reveal : 0 }; }
  reset();
  function step(dt) { t += dt; if (St.tipT > 0) St.tipT -= dt; }
  function look() { var P = St.pin; if (!P) return; var mx = (P.x - MX) / s, my = (P.y - MY) / s, A = S0.at(mx, my), left = P.x - MX < St.dv;
    if (!St.cells) St.cells = { a: A };
    if (left) St.cells.p = 1; else if (St.kind === 'sat') St.cells.c = 1; else St.cells.r = 1; }
  function done() { var k = St.cells; return k && k.p && k.c && k.r; }
  var BT = [{ k: 'sat', x: 330, w: 160 }, { k: 'radar', x: 502, w: 180 }];
  function draw(c) {
    c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
    /* 위 단추: 오른쪽 자료 고르기 */
    txt(c, '왼쪽: 일기도', MX + 4, 46, '#e5e5ea', 20, 'left', 800); txt(c, '오른쪽:', 318, 46, '#e5e5ea', 20, 'right', 800);
    BT.forEach(function (b) { var on = St.kind === b.k; rr(c, b.x, 18, b.w, 42, 12, on ? '#0A84FF' : 'rgba(255,255,255,.1)'); if (!on) { c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.stroke(); } txt(c, (on ? '✓ ' : '') + (b.k === 'sat' ? '위성 영상' : '레이더 영상'), b.x + b.w / 2, 46, '#fff', 20, 'center', 800); });
    /* 지도: 칸막이 왼쪽 일기도, 오른쪽 위성/레이더 */
    var dvx = MX + St.dv;
    c.save(); rr(c, MX, MY, MWs, MHs, 14); c.clip();
    c.save(); c.beginPath(); c.rect(MX, MY, St.dv, MHs); c.clip(); drawData(c, S0, 'chart', MX, MY, s); drawCities(c, MX, MY, s, true); c.restore();
    c.save(); c.beginPath(); c.rect(dvx, MY, MWs - St.dv, MHs); c.clip(); drawData(c, S0, St.kind, MX, MY, s); drawCities(c, MX, MY, s, false); c.restore();
    if (St.reveal) { CITIES.forEach(function (C, i) { var A = S0.city(i), x = MX + C.x * s, y = MY + C.y * s; tagBox(c, WXW[A.wx], x, y + 30, A.wx === 2 ? '#9fd0ff' : A.wx === 1 ? '#e5e5ea' : '#ffd60a', 17, 'rgba(10,14,22,.9)'); }); }
    c.restore();
    c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 2; rr(c, MX, MY, MWs, MHs, 14); c.stroke();
    /* 칸막이 손잡이 */
    c.fillStyle = '#ffd60a'; c.fillRect(dvx - 2.5, MY, 5, MHs); var hy = MY + MHs - 46; dot(c, dvx, hy, 26, '#ffd60a'); c.strokeStyle = '#1c1c1e'; c.lineWidth = 2; c.beginPath(); c.arc(dvx, hy, 26, 0, 6.2832); c.stroke();
    txt(c, '◀ ▶', dvx, hy + 7, '#1c1c1e', 18, 'center', 900);
    if (!St.ever) hand(c, dvx + 20, hy + 26, 1.2);
    /* 시각 표시 (UTC → 우리나라 시각) */
    tagBox(c, '06:00 UTC = 우리나라 15:00', MX + MWs - 10, MY + 30, '#fff', 16, 'rgba(10,14,22,.82)', 'right');
    /* 아래 설명 줄 */
    var ly = MY + MHs + 32;
    if (St.kind === 'radar') { radarLegend(c, MX + 330, ly - 22, 17); txt(c, '빗금 = 레이더가 닿지 않는 곳', MX + 4, ly, 'rgba(255,255,255,.85)', 17, 'left', 700); }
    else txt(c, '위성(가시) 영상: 구름이 두꺼울수록 더 하얗게 보여요', MX + 4, ly, 'rgba(255,255,255,.85)', 17, 'left', 700);
    txt(c, '지도는 간단히 그린 것 · 세 자료는 같은 시각의 꾸민 예시 · 기압 단위 hPa', MX + 4, ly + 34, 'rgba(255,255,255,.62)', 15, 'left', 700);
    /* 오른쪽 칸: 관측 핀 기록 */
    rr(c, PX, 18, PW, 724, 16, 'rgba(255,255,255,.06)');
    txt(c, '관측 핀', PX + PW / 2, 56, '#fff', 24, 'center', 900);
    txt(c, St.pin ? '핀을 다른 곳으로 옮겨도 돼요' : '노란 핀을 지도로 끌어 놓아요', PX + PW / 2, 88, St.pin ? '#a1a1a8' : '#ffd60a', 17, 'center', 800);
    if (!St.pin || St.drag === 'pin') { rr(c, DOCK.x - 60, DOCK.y - 48, 120, 96, 14, 'rgba(255,214,10,.08)'); c.setLineDash([6, 6]); c.strokeStyle = 'rgba(255,214,10,.5)'; c.stroke(); c.setLineDash([]); }
    var P = St.pin || DOCK; pinIcon(c, P.x, P.y);
    if (!St.pin && St.ever) hand(c, DOCK.x + 26, DOCK.y + 34, 1.2);
    var k = St.cells, A = k && k.a, Y0 = 212;
    var rows = [['기압', 'p', '일기도에서 읽어요', A && (Math.round(A.p) + ' hPa')], ['구름', 'c', '위성 영상에서 읽어요', A && CLW[A.cl]], ['비', 'r', '레이더 영상에서 읽어요', A && (A.cov ? RLW[A.rl] : '레이더 범위 밖')]];
    rows.forEach(function (r, i) { var y = Y0 + i * 92, got = k && k[r[1]]; rr(c, PX + 14, y, PW - 28, 80, 12, got ? 'rgba(255,255,255,.1)' : 'rgba(255,255,255,.03)');
      txt(c, r[0], PX + 54, y + 50, '#ffd60a', 24, 'center', 900);
      if (got) txt(c, r[3], PX + 100, y + 50, '#fff', 23, 'left', 900); else { txt(c, '?', PX + 100, y + 38, 'rgba(255,255,255,.45)', 24, 'left', 900); txt(c, r[2], PX + 100, y + 64, '#a1a1a8', 15, 'left', 700); } });
    /* 날씨 고르기 */
    var by = Y0 + 3 * 92 + 10, ok = done();
    txt(c, '이 곳의 날씨는?', PX + PW / 2, by + 26, ok ? '#fff' : 'rgba(255,255,255,.35)', 21, 'center', 900);
    WXW.forEach(function (w, i) { var x = PX + 18 + i * 124, sel = St.picked === i; rr(c, x, by + 42, 116, 66, 14, !ok ? 'rgba(255,255,255,.04)' : sel ? '#0A84FF' : 'rgba(255,255,255,.12)'); txt(c, w, x + 58, by + 86, ok ? '#fff' : 'rgba(255,255,255,.3)', 24, 'center', 900); });
    if (k && !ok && St.pin) txt(c, '칸막이를 끌어 세 자료를 모두 핀 위에 비춰 봐요', PX + PW / 2, by + 138, '#ffd60a', 16, 'center', 800);
    txt(c, '기록한 곳 ' + St.n + '곳', PX + PW / 2, 724, '#a1a1a8', 18, 'center', 800);
    if (St.reveal) { rr(c, PX + 14, 616, PW - 28, 78, 12, 'rgba(10,14,22,.92)'); txt(c, '비 = 레이더 색 · 구름 = 위성의 흰색', PX + PW / 2, 648, '#ffd60a', 18, 'center', 900); txt(c, '구름이 있어도 비가 안 오는 곳이 있어요', PX + PW / 2, 678, '#ffd60a', 17, 'center', 800); }
    if (St.tipT > 0 && St.tip) tagBox(c, St.tip, MX + MWs / 2, MY + MHs - 96, '#ff9f0a', 18);
  }
  function pinIcon(c, x, y) { c.save(); c.translate(x, y); c.fillStyle = '#ffd60a'; c.strokeStyle = '#1c1c1e'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-6, -10, -16, -18, -16, -30); c.arc(0, -30, 16, Math.PI, 0); c.bezierCurveTo(16, -18, 6, -10, 0, 0); c.fill(); c.stroke(); dot(c, 0, -30, 6, '#1c1c1e'); c.restore(); }
  function inMap(x, y) { return x > MX && x < MX + MWs && y > MY && y < MY + MHs; }
  function down(x, y) {
    for (var i = 0; i < BT.length; i++) { var b = BT[i]; if (x > b.x && x < b.x + b.w && y > 18 && y < 60) { St.kind = b.k; look(); return true; } }
    var P = St.pin || DOCK; if (Math.hypot(x - P.x, y - (P.y - 24)) < 34) { St.drag = 'pin'; St.ever = true; return true; }
    var dvx = MX + St.dv; if (Math.abs(x - dvx) < 30 && y > MY && y < MY + MHs) { St.drag = 'dv'; St.ever = true; return true; }
    var by = 212 + 3 * 92 + 10; if (done() && y > by + 42 && y < by + 108) { for (i = 0; i < 3; i++) { var bx = PX + 18 + i * 124; if (x > bx && x < bx + 116) { pick(i); return true; } } }
    if (inMap(x, y)) { St.drag = 'dv'; St.dv = clamp(x - MX, 0, MWs); look(); St.ever = true; return true; }
    return false; }
  function move(x, y) { if (St.drag === 'dv') { St.dv = clamp(x - MX, 0, MWs); look(); } else if (St.drag === 'pin') { St.pinTmp = { x: x, y: y }; St.pin = { x: clamp(x, 0, W), y: clamp(y, 30, H) }; } }
  function up() { if (St.drag === 'pin') { var P = St.pin; if (P && inMap(P.x, P.y - 2)) { St.cells = null; St.tries = 0; St.picked = null; look(); }
      else { St.pin = null; St.cells = null; St.tip = '핀은 지도 위에 놓아요'; St.tipT = 1.6; } }
    St.drag = null; }
  function pick(i) { var A = St.cells.a, ans = A.wx, outR = !A.cov, good = i === ans || (outR && A.cl === 2 && i >= 1);
    St.picked = i;
    var where = St.pin ? spot(St.pin) : '';
    if (good) { St.n++; var line = '<b>' + where + '</b> · ' + Math.round(A.p) + ' hPa · ' + CLW[A.cl] + ' · ' + (A.cov ? RLW[A.rl] : '레이더 범위 밖') + ' → <b>' + WXW[i] + '</b> ✓';
      if (outR && A.cl === 2) line += ' (레이더가 닿지 않아 비가 오는지는 알 수 없어요)';
      out.push(line); if (A.cl >= 1 && A.rl === 0 && A.cov && !St.foundDry) { St.foundDry = true; out.push('구름은 있는데 레이더에 색이 없는 곳을 찾았어요. 이곳에는 비가 오지 않아요.'); }
      St.tip = '맞아요!'; St.tipT = 1.2; St.cells = null; St.pin = null; St.picked = null; St.tries = 0; return; }
    St.tries++;
    if (St.tries === 1) { St.tip = ans === 2 ? '힌트: 레이더에 색이 있으면 비가 와요' : A.cl === 0 || A.cl === 1 && ans === 0 ? '힌트: 구름이 조금 있어도 맑음일 수 있어요' : '힌트: 두꺼운 구름인데 레이더에 색이 없다면?'; St.tipT = 2.4; }
    else { St.tip = '정답은 「' + WXW[ans] + '」이에요. ' + (ans === 2 ? '레이더에 색이 있어요.' : ans === 1 ? '두꺼운 구름이 덮였지만 비는 없어요.' : '구름이 거의 없거나 조금뿐이에요.'); St.tipT = 3;
      St.n++; out.push('<b>' + where + '</b> · ' + CLW[A.cl] + ' · ' + (A.cov ? RLW[A.rl] : '레이더 범위 밖') + ' → <b>' + WXW[ans] + '</b> (정답 보고 기록)'); St.cells = null; St.pin = null; St.picked = null; St.tries = 0; } }
  function spot(P) { var mx = (P.x - MX) / s, my = (P.y - MY) / s, best = null, bd = 1e9; CITIES.forEach(function (C) { var d = Math.hypot(C.x - mx, C.y - my); if (d < bd) { bd = d; best = C; } });
    if (bd < 40) return best.n; var land = false; [LAND].forEach(function (Pp) { land = land || inPoly(Pp, mx, my); }); if (!land && mx < 230) return '서해 ' + (covered(mx, my) ? '바다' : '먼바다'); if (!land && mx > 440) return '동해 바다'; if (!land) return '남해 바다'; return best.n + ' 둘레'; }
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
    take: function () { var o = out; out = []; return o; }, info: function () { return { n: St.n, dry: St.foundDry, reveal: St.reveal }; }, reveal: function (v) { St.reveal = v; } };
}
function inPoly(P, x, y) { var ins = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) { var a = P[i], b = P[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) ins = !ins; } return ins; }

window.WX14 = { make: make, gen: gen, LAB: LAB, render: render, drawData: drawData, drawCities: drawCities, radarLegend: radarLegend, lands: lands, covered: covered,
  CITIES: CITIES, RADARS: RADARS, RR: RR, MW: MW, MH: MH, NAMES: NAMES, CLW: CLW, RLW: RLW, WXW: WXW, rng: rng, puff: puff, hand: hand, inPoly: inPoly, LAND: LAND,
  createLayers: createLayers };
})();
