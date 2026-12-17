/* 날씨와 기후 변화 11차시 「기단」 실험 core (교사 화면 · 학생 태블릿 공용, 전역 WX11)
   - createStay   : 공기 덩어리를 끌어 간단한 동아시아 지도 위에 놓고 머무르게 하기
                    → 머문 시간만큼 기온·습도 막대가 아래 지표면(위도·대륙/바다)의 성질을 연속으로 닮아 감
   - createSeason : 달력 바퀴를 돌려 계절을 바꾸기 → 네 기단의 세력(크기)이 연속으로 바뀌고, 서울·동해안 날씨 카드가 바뀜
   과학 약속
   · 기단: 넓은 대륙이나 바다 위에 오래 머물러 그 지표면의 성질을 닮은 큰 공기 덩어리
   · 기온은 발원지의 위도(고위도 → 차가움, 저위도 → 따뜻함), 습도는 지표면(대륙 → 건조, 바다 → 습함)이 정함
   · 시베리아(고위도 대륙, 한랭 건조, 겨울) · 오호츠크해(고위도 바다, 한랭 다습, 늦봄~초여름 동해안) ·
     양쯔강(저위도 대륙, 온난 건조, 봄·가을 · 이동성 고기압으로 설명하기도 함) · 북태평양(저위도 바다, 고온 다습, 여름)
   · 오호츠크해 기단은 겨울 기단이 아님(오개념). 겨울에는 더 차갑고 센 시베리아 기단이 덮음
   · 성질이 닮아 가는 모형: dX/dt = k·(지표 − X), 움직이는 동안은 k가 작아짐(잠깐 지나가면 조금만 닮음)
   · 계절 세력은 달마다 부드럽게 커졌다 작아지는 꾸민 모형(실제 일기도 아님). 전선은 12차시라 그리지 않음
   지도는 간단히 그렸고(실제 기단은 수천 km), 시간은 아주 빠르게(1초 ≈ 며칠) 돌림. 기온·습도는 숫자 없이 막대와 말로만.
   공통 틀: step(dt) · draw(c) · down(x,y) · move(x,y) · up() · take() · info() · reset() · reveal(n) · 캔버스 1120×760
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
var F = 'Pretendard Variable, Pretendard, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 24) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function rr(c, x, y, w, h, r, fill) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } }
function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
function arrow(c, x1, y1, x2, y2, col, w) { w = w || 4; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .45, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.fill(); }
function tagBox(c, s, x, y, col, px, bg, al) { px = px || 20; c.font = '700 ' + px + 'px ' + F; var w = c.measureText(s).width + 22, x0 = al === 'left' ? x : al === 'right' ? x - w : x - w / 2; rr(c, x0, y - px * 1.05, w, px * 1.55, 9, bg || 'rgba(10,14,22,.82)'); txt(c, s, x0 + w / 2, y, col, px); }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function lerp(a, b, u) { return a + (b - a) * u; }
function mix(c1, c2, u) { var a = [parseInt(c1.slice(1, 3), 16), parseInt(c1.slice(3, 5), 16), parseInt(c1.slice(5, 7), 16)], b = [parseInt(c2.slice(1, 3), 16), parseInt(c2.slice(3, 5), 16), parseInt(c2.slice(5, 7), 16)];
  return 'rgb(' + Math.round(lerp(a[0], b[0], u)) + ',' + Math.round(lerp(a[1], b[1], u)) + ',' + Math.round(lerp(a[2], b[2], u)) + ')'; }
function tcol(T) { return T < .5 ? mix('#5ab8ff', '#e8e2c8', T * 2) : mix('#e8e2c8', '#ff8a3d', (T - .5) * 2); }

/* ---------- 간단한 동아시아 지도 (틀 740 × 640, 위 = 북쪽) ---------- */
var FW = 740, FH = 640;
var LAND = [[0, 0], [740, 0], [740, 38], [668, 50], [628, 84], [604, 140], [590, 200], [566, 246], [528, 274], [492, 280],
  [480, 300], [494, 340], [502, 384], [498, 420], [484, 446], [462, 452], [440, 444], [430, 420], [436, 384], [424, 350], [432, 318], [414, 304],
  [388, 300], [356, 312], [334, 296], [318, 318], [342, 352], [336, 392], [316, 426], [326, 470], [300, 528], [270, 580], [250, 640], [0, 640]];
var ISL = [
  [[640, 214], [660, 206], [676, 250], [672, 300], [654, 304], [648, 262]],                                    /* 북쪽 섬 */
  [[668, 318], [700, 312], [712, 340], [690, 372], [664, 380], [628, 402], [590, 432], [552, 450], [530, 446], [536, 428], [574, 410], [616, 382], [650, 350]], /* 일본 열도 */
  [[512, 468], [540, 462], [546, 494], [524, 506], [506, 494]]                                                  /* 남쪽 섬 */
];
function inPoly(P, x, y) { var o = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) { var a = P[i], b = P[j]; if (((a[1] > y) !== (b[1] > y)) && (x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0])) o = !o; } return o; }
function isLand(fx, fy) { if (inPoly(LAND, fx, fy)) return true; for (var i = 0; i < ISL.length; i++) if (inPoly(ISL[i], fx, fy)) return true; return false; }
var NY = 250, SY = 420;                                 /* 북쪽 띠 < 250 · 남쪽 띠 > 420 (틀 좌표) */
function surfT(fy) { return clamp((fy - 40) / 560, 0, 1); }
function surfH(fx, fy) { return isLand(fx, fy) ? .12 : .92; }
/* 네 기단 (발원지 틀 좌표 · 성질) */
var AM = [
  { k: 'S', name: '시베리아 기단', short: '시베리아', at: [190, 130], T: .06, H: .12, where: '북쪽 대륙', prop: '차갑고 건조', col: '#5ab8ff', when: '겨울' },
  { k: 'O', name: '오호츠크해 기단', short: '오호츠크해', at: [684, 150], T: .34, H: .86, where: '북쪽 바다', prop: '차갑고 습함', col: '#7fe0d6', when: '늦봄~초여름' },
  { k: 'Y', name: '양쯔강 기단', short: '양쯔강', at: [170, 470], T: .64, H: .24, where: '남쪽 대륙', prop: '따뜻하고 건조', col: '#ffd27a', when: '봄·가을' },
  { k: 'P', name: '북태평양 기단', short: '북태평양', at: [618, 560], T: .95, H: .92, where: '남쪽 바다', prop: '덥고 습함', col: '#ff8a5c', when: '여름' }
];
var KOR = [462, 372], EAST = [500, 352], SEOUL = [446, 330];
function path(c, P, M) { c.beginPath(); P.forEach(function (p, i) { var q = M(p[0], p[1]); if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.closePath(); }
/* ox, oy: 지도 왼쪽 위 · s: 배율 · o.lat: 위도 띠 글자 · o.words: 대륙/바다 글자 */
function drawMap(c, ox, oy, s, o) {
  o = o || {}; var M = function (x, y) { return [ox + x * s, oy + y * s]; };
  var g = c.createLinearGradient(0, oy, 0, oy + FH * s); g.addColorStop(0, '#173a5c'); g.addColorStop(1, '#1f5f8e');
  rr(c, ox, oy, FW * s, FH * s, 14 * s, g); c.save(); c.beginPath(); c.roundRect(ox, oy, FW * s, FH * s, 14 * s); c.clip();
  var gl = c.createLinearGradient(0, oy, 0, oy + FH * s); gl.addColorStop(0, '#8a8f6a'); gl.addColorStop(.45, '#7d8f55'); gl.addColorStop(1, '#6f8a45');
  path(c, LAND, M); c.fillStyle = gl; c.fill(); c.strokeStyle = 'rgba(20,30,20,.55)'; c.lineWidth = 2; c.stroke();
  ISL.forEach(function (P) { path(c, P, M); c.fillStyle = '#76904c'; c.fill(); c.stroke(); });
  /* 산맥 느낌 (한반도 동쪽 · 대륙 안쪽) */
  c.strokeStyle = 'rgba(60,50,30,.45)'; c.lineWidth = 2.4 * s;
  [[470, 300, 484, 360], [484, 360, 478, 410]].forEach(function (L) { var a = M(L[0], L[1]), b = M(L[2], L[3]); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); });
  if (o.lat !== false) { c.setLineDash([7 * s, 9 * s]); c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 1.6;
    [NY, SY].forEach(function (y) { var a = M(0, y), b = M(FW, y); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }); c.setLineDash([]); }
  c.restore();
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; rr(c, ox, oy, FW * s, FH * s, 14 * s); c.stroke();
  if (o.lat !== false) { var px = Math.max(15, 19 * s);
    tagBox(c, '북쪽 (고위도)', ox + 12 * s, oy + 34 * s, '#bfe6ff', px, 'rgba(10,14,22,.7)', 'left');
    tagBox(c, '남쪽 (저위도)', ox + 12 * s, oy + (FH - 14) * s, '#ffd9b0', px, 'rgba(10,14,22,.7)', 'left'); }
  if (o.words) { var q = Math.max(15, 20 * s), a1 = M(250, 220), a2 = M(600, 520), a3 = M(150, 330), a4 = M(705, 245);
    txt(c, '대륙', a1[0], a1[1], 'rgba(30,40,20,.85)', q, 'center', 900); txt(c, '대륙', a3[0], a3[1], 'rgba(30,40,20,.85)', q, 'center', 900);
    txt(c, '바다', a2[0], a2[1], 'rgba(220,240,255,.85)', q, 'center', 900); txt(c, '바다', a4[0], a4[1], 'rgba(220,240,255,.85)', q, 'center', 900); }
  if (o.korea !== false) { var k = M(KOR[0], KOR[1]); txt(c, '한반도', k[0] - 74 * s, k[1] + 84 * s, 'rgba(255,255,255,.9)', Math.max(14, 18 * s), 'center', 800); }
  return M;
}
/* 물방울 아이콘 (습도를 색 말고 개수로) */
function drops(c, x, y, n, s) { s = s || 1; for (var i = 0; i < n; i++) { var dx = x + (i - (n - 1) / 2) * 15 * s; c.fillStyle = '#9fd8ff'; c.beginPath(); c.moveTo(dx, y - 9 * s); c.quadraticCurveTo(dx + 6 * s, y, dx, y + 5 * s); c.quadraticCurveTo(dx - 6 * s, y, dx, y - 9 * s); c.fill(); } }
function tWord(T) { return T < .25 ? '몹시 차가움' : T < .45 ? '차가운 편' : T < .58 ? '중간' : T < .8 ? '따뜻한 편' : '몹시 더움'; }
function hWord(H) { return H < .35 ? '건조함' : H < .62 ? '중간' : '습함'; }
function bar(c, x, y, w, v, a, b, lab, col1, col2) {
  txt(c, lab, x, y - 16, '#e5e5ea', 20, 'left', 800);
  var g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, col1); g.addColorStop(1, col2); rr(c, x, y, w, 26, 13, g);
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.stroke();
  var px = x + 13 + (w - 26) * clamp(v, 0, 1); dot(c, px, y + 13, 17, '#fff'); dot(c, px, y + 13, 10, '#1c1c1e');
  txt(c, a, x, y + 54, '#c7c7cc', 17, 'left', 700); txt(c, b, x + w, y + 54, '#c7c7cc', 17, 'right', 700);
}

/* ============================================================
   1. 공기 덩어리 머무르기
   ============================================================ */
function createStay() {
  var W = 1120, H = 760, out = [], S, t = 0;
  var MX = 20, MY = 60, MS = 1;                         /* 지도 자리 (740 × 640) */
  var PAD = [946, 640];
  function fr(x, y) { return [(x - MX) / MS, (y - MY) / MS]; }
  function onMap(x, y) { var f = fr(x, y); return f[0] >= 0 && f[0] <= FW && f[1] >= 0 && f[1] <= FH; }
  function reset() { S = { x: PAD[0], y: PAD[1], T: .5, H: .5, drag: null, spd: 0, stay: 0, recs: {}, logged: null, reveal: 0, ever: false, hintShort: false, lastDrop: 0, chg: 0 }; }
  reset();
  function zone(x, y) { if (!onMap(x, y)) return null; var f = fr(x, y), l = isLand(f[0], f[1]);
    if (f[1] < NY) return l ? 'NL' : 'NS'; if (f[1] > SY) return l ? 'SL' : 'SS'; return 'M'; }
  var ZN = { NL: '북쪽 대륙', NS: '북쪽 바다', SL: '남쪽 대륙', SS: '남쪽 바다', M: '가운데 위도' };
  function prop(T, H) { var a = T < .4 ? '차갑' : T > .6 ? '따뜻하' : '선선하', b = H < .4 ? '건조해요' : H > .6 ? '습해요' : '보통이에요'; return a + '고 ' + b; }
  function step(dt) {
    t += dt; S.spd *= Math.exp(-dt * 6);
    if (onMap(S.x, S.y)) {
      var f = fr(S.x, S.y), Ts = surfT(f[1]), Hs = surfH(f[0], f[1]), still = Math.exp(-S.spd / 70), k = 1.3 * still;
      var dT = (Ts - S.T) * (1 - Math.exp(-k * dt)), dH = (Hs - S.H) * (1 - Math.exp(-k * dt)); S.T += dT; S.H += dH; S.chg += Math.abs(dT) + Math.abs(dH);
      if (!S.drag) S.stay += dt; else S.stay = Math.max(0, S.stay - dt * 3);
      var z = zone(S.x, S.y);
      if (!S.drag && z && S.logged !== z && Math.abs(Ts - S.T) < .08 && Math.abs(Hs - S.H) < .08) {
        S.logged = z;
        if (z === 'M') out.push('<b>가운데 위도</b>(' + (isLand(f[0], f[1]) ? '땅' : '바다') + ')에 오래 머묾 → <b>' + prop(S.T, S.H) + '</b>');
        else { var first = !S.recs[z]; S.recs[z] = { T: S.T, H: S.H, x: S.x, y: S.y };
          out.push('<b>' + ZN[z] + '</b>에 오래 머묾 → <b>' + prop(S.T, S.H) + '</b>');
          if (first && Object.keys(S.recs).length === 4) out.push('네 곳을 모두 해 봤어요. 무엇이 기온을, 무엇이 습도를 정했을까요?'); }
      }
    } else S.stay = 0;
  }
  function blob(c, x, y, T, Hh, r, ghost) {
    c.globalAlpha = ghost ? .8 : 1;
    var g = c.createRadialGradient(x - r * .3, y - r * .35, r * .2, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.85)'); g.addColorStop(1, tcol(T));
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); c.strokeStyle = ghost ? 'rgba(255,255,255,.7)' : '#fff'; c.lineWidth = ghost ? 2 : 3; c.stroke();
    var n = Math.round(clamp((Hh - .1) / .8, 0, 1) * 5); if (n) drops(c, x, y + r * .15, n, r / 46);
    c.globalAlpha = 1;
  }
  function draw(c) {
    c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
    txt(c, '간단히 그린 지도', MX + 4, MY - 16, 'rgba(255,255,255,.7)', 17, 'left', 700);
    drawMap(c, MX, MY, MS, { words: true });
    /* 기록된 곳: 작은 덩어리와 말 */
    Object.keys(S.recs).forEach(function (z) { var r = S.recs[z]; if (S.drag || Math.hypot(r.x - S.x, r.y - S.y) > 60) { blob(c, r.x, r.y, r.T, r.H, 24, true); tagBox(c, prop(r.T, r.H), r.x, r.y + 52, '#fff', 17); } });
    /* 정답 그림 */
    if (S.reveal) {
      AM.forEach(function (a) { var p = [MX + a.at[0] * MS, MY + a.at[1] * MS]; tagBox(c, a.name, p[0], p[1] - 34, a.col, 20); tagBox(c, a.prop, p[0], p[1] - 2, '#fff', 17); });
      arrow(c, 772, 120, 772, 690, 'rgba(255,214,10,.8)', 4);
    }
    /* 오른쪽 칸 */
    rr(c, 790, 20, 316, 720, 18, 'rgba(255,255,255,.06)');
    txt(c, '공기 덩어리의 성질', 948, 60, '#fff', 24, 'center', 900);
    var z = zone(S.x, S.y), f = fr(S.x, S.y);
    txt(c, z ? '지금 아래: ' + (isLand(f[0], f[1]) ? '땅' : '바다') + (f[1] < NY ? ' · 북쪽' : f[1] > SY ? ' · 남쪽' : ' · 가운데') : '지금 아래: 지도 밖', 948, 96, '#c7c7cc', 19, 'center', 700);
    bar(c, 812, 160, 272, S.T, '차가움', '따뜻함', '기온', '#5ab8ff', '#ff8a3d');
    txt(c, tWord(S.T), 948, 244, tcol(S.T), 21, 'center', 900);
    bar(c, 812, 300, 272, S.H, '건조함', '습함', '습도', '#c9a56b', '#5ab8ff');
    txt(c, hWord(S.H), 948, 384, '#bfe6ff', 21, 'center', 900);
    /* 머문 시간 */
    var u = clamp(S.stay / 3.2, 0, 1);
    txt(c, '머문 시간', 948, 432, '#e5e5ea', 19, 'center', 800); rr(c, 832, 446, 232, 18, 9, 'rgba(255,255,255,.14)'); if (u > 0) rr(c, 832, 446, 232 * u, 18, 9, '#30d158');
    if (S.reveal) { rr(c, 806, 486, 284, 116, 12, 'rgba(10,14,22,.9)');
      txt(c, '위도 → 기온', 948, 520, '#ffd60a', 20, 'center', 900); txt(c, '북쪽 차갑게 · 남쪽 따뜻하게', 948, 546, '#e5e5ea', 17, 'center', 700);
      txt(c, '대륙·바다 → 습도', 948, 574, '#9fd8ff', 20, 'center', 900); txt(c, '대륙 건조하게 · 바다 습하게', 948, 598, '#e5e5ea', 17, 'center', 700); }
    /* 출발 자리 */
    c.setLineDash([6, 6]); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2; c.beginPath(); c.arc(PAD[0], PAD[1], 52, 0, 6.2832); c.stroke(); c.setLineDash([]);
    txt(c, '출발', PAD[0], PAD[1] + 78, 'rgba(255,255,255,.7)', 17, 'center', 700);
    /* 공기 덩어리 */
    if (S.stay > 0 && !S.drag && onMap(S.x, S.y)) { c.strokeStyle = '#30d158'; c.lineWidth = 5; c.beginPath(); c.arc(S.x, S.y, 52, -1.5708, -1.5708 + 6.2832 * u); c.stroke(); }
    blob(c, S.x, S.y, S.T, S.H, 44, false);
    if (!onMap(S.x, S.y) || S.drag) txt(c, '공기 덩어리', S.x, S.y - 54, '#fff', 18, 'center', 800);
    if (!S.ever) tagBox(c, '공기 덩어리를 끌어 지도 위에 놓고 기다려요', 380, 200, '#ffd60a', 22);
    if (S.hintShort) tagBox(c, '잠깐 머물면 조금만 닮아요. 오래 머물러 봐요', 380, 720, '#ff9f0a', 19);
    txt(c, '지도는 간단히 · 실제 기단은 수천 km · 시간은 아주 빠르게(1초 ≈ 며칠)', W - 16, H - 8, 'rgba(255,255,255,.7)', 15, 'right', 700);
  }
  function down(x, y) { if (Math.hypot(x - S.x, y - S.y) < 62) { if (onMap(S.x, S.y) && S.stay > .1 && S.stay < 1.2 && S.chg < .25) S.hintShort = true; else S.hintShort = false;
      S.drag = { dx: S.x - x, dy: S.y - y, px: x, py: y, t: t }; S.ever = true; S.logged = null; S.chg = 0; return true; } return false; }
  function move(x, y) { if (!S.drag) return; var nx = clamp(x + S.drag.dx, 30, W - 30), ny = clamp(y + S.drag.dy, 30, H - 30), d = Math.hypot(nx - S.x, ny - S.y), dt = Math.max(.016, t - S.drag.t); S.drag.t = t;
    S.spd = Math.max(S.spd, d / dt); S.x = nx; S.y = ny; }
  function up() { if (!S.drag) return; S.drag = null; S.stay = 0; }
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { var r = S.reveal; reset(); S.reveal = r; },
    take: function () { var o = out; out = []; return o; }, info: function () { return { n: Object.keys(S.recs).length, reveal: S.reveal }; }, reveal: function (v) { S.reveal = v; } };
}

/* ============================================================
   2. 계절 바퀴 : 달을 돌리면 네 기단의 세력이 바뀜
   ============================================================ */
/* m: 0 = 1월 1일 … 12 = 다음 해 1월 1일 */
function cdist(a, b) { var d = Math.abs(a - b) % 12; return Math.min(d, 12 - d); }
function bump(m, c, w) { var d = cdist(m, c); return d < w ? Math.pow(Math.cos(Math.PI / 2 * d / w), 2) : 0; }
function weights(m) { return { S: bump(m, .5, 3.2), O: bump(m, 5.3, 1.1), Y: Math.max(bump(m, 4.0, 1.4), bump(m, 9.6, 1.3)), P: bump(m, 7.3, 1.8) }; }
function monthName(m) { m = ((m % 12) + 12) % 12; var k = Math.floor(m), f = m - k; return (k + 1) + '월 ' + (f < .34 ? '초순' : f < .67 ? '중순' : '하순'); }
function season(m) { m = ((m % 12) + 12) % 12; return m >= 11 || m < 2 ? '겨울' : m < 4.7 ? '봄' : m < 6 ? '초여름' : m < 8.7 ? '여름' : '가을'; }
function AND(s) { return s.replace('추워요', '춥고').replace('무더워요', '무덥고').replace('해요', '하고'); }
function amOf(k) { for (var i = 0; i < AM.length; i++) if (AM[i].k === k) return AM[i]; }
/* 지점 날씨 (꾸민 모형): 동해안은 오호츠크해 기단을 세게, 서울(산맥 서쪽)은 약하게 받음 */
function placeWx(m, east) {
  var w = weights(m), ks = ['S', 'O', 'Y', 'P'], sw = 0, T = 0, Hh = 0;
  ks.forEach(function (k) { var a = amOf(k), v = w[k] * (k === 'O' ? (east ? 1.3 : .15) : 1); sw += v; T += v * a.T; Hh += v * a.H; });
  if (sw < .35) { var b = .35 - sw; sw += b; T += b * .66; Hh += b * .38; }       /* 뚜렷한 기단이 없을 때 그 무렵 보통 날씨 */
  T /= sw; Hh /= sw; var top = ks.slice().sort(function (a, b) { return w[b] * (b === 'O' ? (east ? 1.3 : .15) : 1) - w[a] * (a === 'O' ? (east ? 1.3 : .15) : 1); })[0];
  var tw = T < .2 ? '몹시 추워요' : T < .45 ? '서늘해요' : T < .78 ? '따뜻해요' : '무더워요', hw = Hh < .4 ? '건조해요' : Hh < .62 ? '조금 습해요' : '습해요';
  var ev = ''; if (top === 'S' && w.S > .7) ev = '한파가 오기도 해요'; else if (top === 'P' && w.P > .7) ev = '폭염·열대야가 와요'; else if (top === 'O' && east && w.O > .55) ev = '흐리고 서늘한 날이 많아요'; else if (top === 'Y' && w.Y > .55) ev = '맑은 날이 많아요';
  return { T: T, H: Hh, tw: tw, hw: hw, ev: ev, top: top, w: w };
}
function createSeason() {
  var W = 1120, H = 760, out = [], S, t = 0;
  var MX = 14, MY = 96, MS = .9;                        /* 지도 666 × 576 */
  var WC = [902, 226], WR = 116;
  function reset() { S = { m: 0, drag: false, ever: false, seen: {}, reveal: 0, last: null }; }
  reset();
  function ang(m) { return m / 12 * 6.2832 - 1.5708; }
  function hp() { var a = ang(S.m); return [WC[0] + Math.cos(a) * WR, WC[1] + Math.sin(a) * WR]; }
  function step(dt) { t += dt; }
  function card(c, y, nm, wx) {
    rr(c, 708, y, 400, 132, 16, 'rgba(255,255,255,.08)'); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 2; c.stroke();
    txt(c, nm, 724, y + 30, '#fff', 20, 'left', 900);
    if (!S.ever) { txt(c, '?', 908, y + 92, '#ffd60a', 44, 'center', 900); return; }
    /* 온도계와 물방울 (글로도 적음 · 색만으로 구분하지 않음) */
    var tx = 740, ty = y + 54; rr(c, tx - 7, ty, 14, 52, 7, 'rgba(255,255,255,.2)'); var lv = 52 * clamp(wx.T, .05, 1); rr(c, tx - 7, ty + 52 - lv, 14, lv, 7, tcol(wx.T)); dot(c, tx, ty + 58, 11, tcol(wx.T));
    var n = Math.round(clamp((wx.H - .1) / .8, 0, 1) * 4); drops(c, 782, y + 96, Math.max(1, n), .9); if (!n) { c.strokeStyle = '#1c1c1e'; c.lineWidth = 3; c.beginPath(); c.moveTo(772, y + 100); c.lineTo(792, y + 84); c.stroke(); }
    txt(c, wx.tw + ' · ' + wx.hw, 814, y + 68, tcol(wx.T), 19, 'left', 900);
    if (wx.ev) txt(c, wx.ev, 814, y + 106, '#e5e5ea', 16, 'left', 700);
  }
  function draw(c) {
    c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
    var M = drawMap(c, MX, MY, MS, { lat: false });
    txt(c, '간단히 그린 지도 · 기단 크기는 세력을 나타낸 그림', MX + 4, MY - 14, 'rgba(255,255,255,.7)', 16, 'left', 700);
    if (S.ever) {
      var w = weights(S.m), k0 = M(KOR[0], KOR[1]);
      AM.slice().sort(function (a, b) { return w[a.k] - w[b.k]; }).forEach(function (a) {
        var v = w[a.k], o = M(a.at[0], a.at[1]), reach = a.k === 'O' ? M(EAST[0] + 10, EAST[1]) : k0, cx = lerp(o[0], reach[0], .5 * v), cy = lerp(o[1], reach[1], .5 * v), r = (34 + 120 * v) * MS;
        c.globalAlpha = .18 + .5 * v; var g = c.createRadialGradient(cx, cy, r * .2, cx, cy, r); g.addColorStop(0, a.col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, r, 0, 6.2832); c.fill(); c.globalAlpha = 1;
        c.setLineDash([5, 5]); c.strokeStyle = a.col; c.lineWidth = v > .5 ? 3 : 1.5; c.beginPath(); c.arc(cx, cy, r * .78, 0, 6.2832); c.stroke(); c.setLineDash([]);
        if (v > .35) arrow(c, o[0], o[1], lerp(o[0], reach[0], .85 * v), lerp(o[1], reach[1], .85 * v), a.col, 4);
        tagBox(c, a.short + (v > .5 ? ' · ' + a.prop : ''), o[0], o[1] - 8, a.col, v > .5 ? 19 : 16, v > .5 ? 'rgba(10,14,22,.9)' : 'rgba(10,14,22,.6)');
      });
    } else tagBox(c, '오른쪽 달력 바퀴의 손잡이를 돌려 봐요', MX + 333, MY + 300, '#ffd60a', 22);
    var e = M(EAST[0], EAST[1]), s = M(SEOUL[0], SEOUL[1]); dot(c, e[0], e[1], 7, '#fff'); dot(c, s[0], s[1], 7, '#fff');
    txt(c, '동해안', e[0] + 12, e[1] - 8, '#fff', 17, 'left', 800); txt(c, '서울', s[0] - 12, s[1] - 8, '#fff', 17, 'right', 800);
    /* 달력 바퀴 */
    var sc = [['겨울', 11, 14, '#5ab8ff'], ['봄', 2, 4.7, '#9be08a'], ['초여름', 4.7, 6, '#7fe0d6'], ['여름', 6, 8.7, '#ff8a5c'], ['가을', 8.7, 11, '#ffd27a']];
    sc.forEach(function (q) { c.strokeStyle = q[3]; c.globalAlpha = .55; c.lineWidth = 20; c.beginPath(); c.arc(WC[0], WC[1], WR + 26, ang(q[1]), ang(q[2])); c.stroke(); c.globalAlpha = 1;
      var am = ang((q[1] + q[2]) / 2); txt(c, q[0], WC[0] + Math.cos(am) * (WR + 60), WC[1] + Math.sin(am) * (WR + 60) + 7, q[3], 17, 'center', 900); });
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; c.beginPath(); c.arc(WC[0], WC[1], WR, 0, 6.2832); c.stroke();
    for (var i = 0; i < 12; i++) { var a = ang(i + .5); txt(c, (i + 1) + '월', WC[0] + Math.cos(a) * (WR - 26), WC[1] + Math.sin(a) * (WR - 26) + 6, '#e5e5ea', 14, 'center', 800);
      var b = ang(i); c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2; c.beginPath(); c.moveTo(WC[0] + Math.cos(b) * (WR - 10), WC[1] + Math.sin(b) * (WR - 10)); c.lineTo(WC[0] + Math.cos(b) * (WR + 6), WC[1] + Math.sin(b) * (WR + 6)); c.stroke(); }
    var h = hp(); c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.beginPath(); c.moveTo(WC[0], WC[1]); c.lineTo(h[0], h[1]); c.stroke();
    dot(c, h[0], h[1], 24, S.drag ? '#ffd60a' : '#ff9f0a'); dot(c, h[0], h[1], 9, '#fff');
    tagBox(c, S.ever ? monthName(S.m) : '1월', WC[0], WC[1] + 8, '#fff', 20, 'rgba(10,14,22,.9)');
    card(c, 436, '서울 (산맥 서쪽)', placeWx(S.m, false));
    card(c, 584, '동해안 (강릉)', placeWx(S.m, true));
    if (S.reveal) { rr(c, MX + 10, MY + 150, 330, 148, 12, 'rgba(10,14,22,.92)');
      ['겨울 · 시베리아', '봄·가을 · 양쯔강', '초여름 동해안 · 오호츠크해', '여름 · 북태평양'].forEach(function (s2, j) { txt(c, s2, MX + 24, MY + 182 + j * 32, AM[[0, 2, 1, 3][j]].col, 19, 'left', 900); }); }
    txt(c, '세력 변화는 꾸민 모형 · 두 기단이 만나는 곳(전선)은 12차시', W - 16, H - 8, 'rgba(255,255,255,.7)', 15, 'right', 700);
  }
  function setM(x, y) { var a = Math.atan2(y - WC[1], x - WC[0]) + 1.5708; S.m = ((a / 6.2832 * 12) % 12 + 12) % 12; }
  function down(x, y) { var h = hp(); if (Math.hypot(x - h[0], y - h[1]) < 50 || (Math.hypot(x - WC[0], y - WC[1]) > WR - 50 && Math.hypot(x - WC[0], y - WC[1]) < WR + 50)) { S.drag = true; S.ever = true; setM(x, y); return true; } return false; }
  function move(x, y) { if (S.drag) setM(x, y); }
  function up() { if (!S.drag) return; S.drag = false;
    var se = season(S.m), e = placeWx(S.m, true), so = placeWx(S.m, false), key = monthName(S.m); if (key === S.last) return; S.last = key; S.seen[se] = 1;
    var w = weights(S.m), top = AM.slice().sort(function (a, b) { return w[b.k] - w[a.k]; })[0];
    out.push('<b>' + key + '</b>(' + se + ') · 서울 ' + AND(so.tw) + ' ' + so.hw + ' · 동해안 ' + AND(e.tw) + ' ' + e.hw + ' · 가장 센 기단: ' + top.name); }
  return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { var r = S.reveal; reset(); S.reveal = r; },
    take: function () { var o = out; out = []; return o; }, info: function () { return { n: Object.keys(S.seen).length, reveal: S.reveal }; }, reveal: function (v) { S.reveal = v; } };
}

window.WX11 = { createStay: createStay, createSeason: createSeason, drawMap: drawMap, AM: AM, KOR: KOR, EAST: EAST, SEOUL: SEOUL, FW: FW, FH: FH,
  weights: weights, placeWx: placeWx, isLand: isLand, drops: drops, tcol: tcol, NY: NY, SY: SY };
})();
