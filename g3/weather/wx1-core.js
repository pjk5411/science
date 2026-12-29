/* 날씨와 기후 변화 1차시 실험 core (교사 화면과 학생 태블릿이 함께 씀) · 전역 WX1
   - createProbe : 풍선(라디오존데)과 관측 로켓을 끌어 올려 높이에 따른 기온을 재고 그래프로 그림, 꺾이는 곳 표시
   - createLayers: 현상 카드를 알맞은 권역으로 끌어 놓기
   기온 값: 예시값 (0~50 km 미국 표준 대기 1976, 50 km 위는 가장 추운 곳을 약 80 km 경계에 맞춤, 위도·계절에 따라 다름). 경계는 교과서처럼 약 11·50·80 km.
   과학 약속: 대기권은 높이에 따른 기온 변화로 나눈다. 열권은 기온이 높아도 공기가 매우 희박하다(입자 수는 과장해서 그림).
   공통 틀: step(dt) · draw(c) · down(x,y) · move(x,y) · up() · take() · info() · reset() · 캔버스 1120×760
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
var F = 'Pretendard Variable, Pretendard, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 24) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function rr(c, x, y, w, h, r, fill) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } }
function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
function arrow(c, x1, y1, x2, y2, col, w) { w = w || 4; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.fill(); }
function tagBox(c, s, x, y, col, px, bg) { px = px || 20; c.font = '700 ' + px + 'px ' + F; var w = c.measureText(s).width + 22; rr(c, x - w / 2, y - px * 1.05, w, px * 1.55, 9, bg || 'rgba(10,14,22,.82)'); txt(c, s, x, y, col, px); }

/* ---------- 높이(km) → 기온(℃) : 예시값 ----------
   0~50 km 는 미국 표준 대기(1976) 값. 50 km 위는 교과서 경계(약 80 km)에서 기온이 가장 낮도록 맞춘 예시값
   (실제 기온이 가장 낮은 높이는 위도·계절에 따라 약 80~100 km로 달라짐. 지도서: 중간권에서 대기권 내 가장 낮은 기온) */
function T(z) {
  if (z <= 11) return 15 - 6.5 * z;
  if (z <= 20) return -56.5;
  if (z <= 32) return -56.5 + (z - 20);
  if (z <= 47) return -44.5 + 2.8 * (z - 32);
  if (z <= 50) return -2.5;
  if (z <= 70) return -2.5 - 2.8 * (z - 50);
  if (z <= 80) return -58.5 - 2.75 * (z - 70);
  var s = Math.min(z, 120) - 80;
  return -86 + 0.8 * s + 0.0022 * s * s * s;
}
/* 공기 입자 수(그림용, 과장): 실제 밀도는 약 7 km마다 1/e 로 줄어듦. 화면에는 (밀도)^0.3 로 줄여서 보여 줌 */
function nAir(z) { return Math.round(36 * Math.pow(Math.exp(-z / 7.2), 0.3)); }
var BOUND = [11, 50, 80], NAMES = ['대류권', '성층권', '중간권', '열권'];
var LCOL = ['rgba(90,170,255,.20)', 'rgba(191,90,242,.18)', 'rgba(255,159,67,.16)', 'rgba(255,69,58,.16)'];
function fmtT(v) { var r = Math.round(v); return (r < 0 ? '−' + (-r) : String(r)) + ' ℃'; }
/* 시드 고정 난수(mulberry32) · 공기 입자 자리: 격자점(j*.618, j*.382) 대각선 줄 대신 고른 랜덤 분포 */
function rng32(seed) { var s = seed >>> 0; return function () { s = (s + 0x6D2B79F5) >>> 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
var PAIR1 = (function () { var r = rng32(1116), a = []; for (var i = 0; i < 36; i++) a.push([r(), r()]); return a; })();

/* ============================================================
   1. 풍선과 관측 로켓으로 기온 재기
   ============================================================ */
function createProbe() {
  var W = 1120, H = 760;
  var Y = function (z) { return 690 - z * 5; }, Z = function (y) { return (690 - y) / 5; };
  var GX0 = 520, GX1 = 1090, X = function (t) { return 805 + t * 2.85; };
  var COLX0 = 70, COLX1 = 420, BX = 190, RX = 330;
  var S, out = [], t = 0;
  function reset() {
    S = { z: 0, inst: 'balloon', maxZ: 0, started: false, burst: -1, fall: 0, rocketOK: false, drag: null, pred: [], predOn: false,
      marks: [], judged: false, allOk: false, reveal: false, logged: {}, complete: false, prevZ: 0, up: 0, stars: [] };
    for (var i = 0; i < 46; i++) S.stars.push([COLX0 + (Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1) * (COLX1 - COLX0), 92 + (Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1) * 200, ((i * 7.3) % 1)]);
  }
  reset();
  function say(s) { out.push(s); }
  function zMax() { return S.inst === 'balloon' ? 35 : 120; }
  function setZ(z) {
    z = Math.max(0, Math.min(zMax(), z));
    S.up = z - S.z; S.z = z;
    if (!S.started && z > 0.3) { S.started = true; say('지표에서 출발 · 높이 0 km · 기온 <b>' + fmtT(T(0)) + '</b>'); }
    if (z > S.maxZ) {
      for (var k = 10; k <= 120; k += 10) if (S.maxZ < k && z >= k && !S.logged[k]) { S.logged[k] = 1; say('높이 ' + k + ' km · 기온 <b>' + fmtT(T(k)) + '</b>' + (S.inst === 'rocket' ? ' (로켓)' : '')); }
      S.maxZ = z;
    }
    if (S.inst === 'balloon' && z >= 35 && S.burst < 0) {
      S.burst = t; S.drag = null;
      say('풍선이 높이 약 35 km에서 크게 부풀다가 <b>터졌어요</b>. 더 높은 곳은 관측 로켓으로 재요.');
    }
    if (S.maxZ >= 119.9 && !S.complete) {
      S.complete = true;
      say('120 km까지 다 쟀어요. 이제 그래프에서 <b>기온이 낮아지다 높아지거나, 높아지다 낮아지는 곳</b> 3곳을 눌러 표시해요.');
    }
  }
  function judge() {
    var wins = [[8, 23], [43, 57], [72, 90]], hit = [0, 0, 0], res = [];
    S.marks.slice().sort(function (a, b) { return a - b; }).forEach(function (m) {
      var k = -1; wins.forEach(function (w, i) { if (m >= w[0] && m <= w[1] && !hit[i]) k = i; });
      if (k >= 0) hit[k] = 1;
      res.push(m + ' km ' + (k >= 0 ? '✓' : '✗'));
    });
    S.judged = true; S.allOk = hit[0] && hit[1] && hit[2];
    if (S.allOk) say('표시한 곳: ' + res.join(' · ') + ' · 세 곳 모두 기온 변화의 방향이 바뀌는 곳이에요. 「권역 이름 보기」를 눌러 봐요.');
    else say('표시한 곳: ' + res.join(' · ') + ' · 힌트: 그래프 선이 오른쪽(따뜻)으로 가다 왼쪽(차가움)으로 꺾이는 곳을 찾아요. 표시를 눌러 지우고 다시 해 봐요.');
  }
  function doReveal() {
    if (S.reveal) return; S.reveal = true;
    say('대기권은 높이에 따른 <b>기온 변화</b>로 대류권 · 성층권 · 중간권 · 열권으로 나눠요. 경계는 약 11 km, 약 50 km, 약 80 km예요.');
  }
  var BTN = { x: 900, y: 466, w: 186, h: 50 };
  function btnOn() { return S.complete && (S.judged && S.marks.length === 3); }

  function sky(c) {
    var g = c.createLinearGradient(0, 690, 0, 80);
    g.addColorStop(0, '#8cc4ef'); g.addColorStop(.1, '#4f8fd0'); g.addColorStop(.35, '#1d3f78'); g.addColorStop(.62, '#0b1736'); g.addColorStop(1, '#03050b');
    rr(c, COLX0, 80, COLX1 - COLX0, 610, 0, g);
    S.stars.forEach(function (s) { c.globalAlpha = .35 + .4 * Math.abs(Math.sin(t * 1.3 + s[2] * 9)); dot(c, s[0], s[1], 1.6, '#fff'); }); c.globalAlpha = 1;
    /* 구름 (지표 가까이, 대류권 안) */
    function cloud(x, y, k) { c.fillStyle = 'rgba(255,255,255,.85)'; [[0, 0, 22], [20, -8, 18], [40, 0, 20], [18, 6, 18]].forEach(function (q) { c.beginPath(); c.arc(x + q[0] * k, y + q[1] * k, q[2] * k, 0, 6.2832); c.fill(); }); }
    cloud(260 + Math.sin(t * .2) * 8, 664, .7); cloud(360, 650, .55);
    /* 산 (높이 약 8.8 km) */
    c.fillStyle = '#56606c'; c.beginPath(); c.moveTo(COLX0, 690); c.lineTo(COLX0 + 50, Y(8.8)); c.lineTo(COLX0 + 120, 690); c.fill();
    c.fillStyle = '#eef3f8'; c.beginPath(); c.moveTo(COLX0 + 50, Y(8.8)); c.lineTo(COLX0 + 39, Y(6.4)); c.lineTo(COLX0 + 60, Y(6.6)); c.fill();
    rr(c, COLX0, 690, COLX1 - COLX0, 20, 0, '#3f6a28');
    /* 발사대 */
    rr(c, RX - 26, 684, 52, 8, 3, '#8a96a3');
  }
  function axes(c) {
    c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1;
    for (var z = 10; z <= 120; z += 10) { c.beginPath(); c.moveTo(GX0, Y(z)); c.lineTo(GX1, Y(z)); c.stroke(); }
    for (var v = -100; v <= 100; v += 50) { c.beginPath(); c.moveTo(X(v), 90); c.lineTo(X(v), 690); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; c.beginPath(); c.moveTo(GX0, 90); c.lineTo(GX0, 690); c.lineTo(GX1, 690); c.stroke();
    for (z = 0; z <= 120; z += 20) { txt(c, String(z), COLX0 - 10, Y(z) + 8, '#c8d2dc', 20, 'right', 600); txt(c, String(z), GX0 - 10, Y(z) + 8, '#c8d2dc', 20, 'right', 600);
      c.strokeStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.moveTo(COLX0 - 6, Y(z)); c.lineTo(COLX0, Y(z)); c.stroke(); }
    for (v = -100; v <= 100; v += 50) txt(c, v < 0 ? '−' + (-v) : String(v), X(v), 722, '#c8d2dc', 20, 'center', 600);
    txt(c, '높이(km)', COLX0 - 54, 70, '#c8d2dc', 20, 'left', 700); txt(c, '높이(km)', GX0 - 50, 70, '#c8d2dc', 20, 'left', 700);
    txt(c, '기온(℃)', GX1, 754, '#c8d2dc', 22, 'right', 700);
    txt(c, '기온: 예시값(가장 추운 곳을 교과서 경계 약 80 km에 맞춤) · 위도·계절에 따라 달라요', 12, 752, 'rgba(255,255,255,.7)', 17, 'left', 600);
  }
  function drawBalloon(c, x, y, z) {
    var r = 17 * (1 + z / 35 * 1.7);
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y - 18); c.lineTo(x, y - 40); c.stroke();
    var g = c.createRadialGradient(x - r * .35, y - 40 - r * 1.3, 2, x, y - 40 - r, r * 1.2); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#c9d6e3');
    c.fillStyle = g; c.beginPath(); c.ellipse(x, y - 40 - r, r * .92, r, 0, 0, 6.2832); c.fill();
    rr(c, x - 12, y - 18, 24, 18, 4, '#f2b233'); rr(c, x - 6, y - 13, 12, 6, 2, '#2a2f36');
  }
  function drawRocket(c, x, y, active, flame) {
    c.save(); c.globalAlpha = active ? 1 : .45;
    if (flame) { c.fillStyle = 'rgba(255,159,10,.9)'; c.beginPath(); c.moveTo(x - 7, y); c.lineTo(x, y + 26 + Math.sin(t * 40) * 5); c.lineTo(x + 7, y); c.fill(); }
    rr(c, x - 9, y - 70, 18, 66, 6, '#e9edf2'); c.fillStyle = '#ff453a'; c.beginPath(); c.moveTo(x - 9, y - 66); c.lineTo(x, y - 92); c.lineTo(x + 9, y - 66); c.fill();
    c.fillStyle = '#ff453a'; c.beginPath(); c.moveTo(x - 9, y - 22); c.lineTo(x - 19, y - 2); c.lineTo(x - 9, y - 6); c.fill(); c.beginPath(); c.moveTo(x + 9, y - 22); c.lineTo(x + 19, y - 2); c.lineTo(x + 9, y - 6); c.fill();
    c.restore();
  }
  function draw(c) {
    c.clearRect(0, 0, W, H); c.fillStyle = '#0c1824'; c.fillRect(0, 0, W, H);
    sky(c); axes(c);
    /* 정답(권역) */
    if (S.reveal) {
      var e = [0].concat(BOUND).concat([120]);
      for (var i = 0; i < 4; i++) { rr(c, COLX0, Y(e[i + 1]), COLX1 - COLX0, Y(e[i]) - Y(e[i + 1]), 0, LCOL[i]); rr(c, GX0, Y(e[i + 1]), GX1 - GX0, Y(e[i]) - Y(e[i + 1]), 0, LCOL[i]); }
      c.setLineDash([10, 8]); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2;
      BOUND.forEach(function (b) { c.beginPath(); c.moveTo(COLX0, Y(b)); c.lineTo(GX1, Y(b)); c.stroke(); tagBox(c, '약 ' + b + ' km', GX1 - 56, Y(b) + 7, '#fff', 17); });
      c.setLineDash([]);
      for (i = 0; i < 4; i++) tagBox(c, NAMES[i], 300, (Y(e[i]) + Y(e[i + 1])) / 2 + 9, '#fff', i === 0 ? 20 : 26, 'rgba(10,14,22,.7)');
    }
    /* 예상 선 */
    if (S.pred.length > 1) {
      c.setLineDash([12, 9]); c.strokeStyle = '#bf5af2'; c.lineWidth = 4; c.beginPath();
      S.pred.forEach(function (p, k) { if (k) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); c.setLineDash([]);
      var lp = S.pred[S.pred.length - 1]; tagBox(c, '내 예상', Math.min(1040, Math.max(570, lp[0])), Math.max(112, lp[1] - 14), '#d9a5ff', 18);
    }
    /* 잰 값 */
    if (S.maxZ > 0) {
      c.strokeStyle = '#ff9f43'; c.lineWidth = 5; c.lineJoin = 'round'; c.beginPath();
      for (var z = 0; z <= S.maxZ + 1e-6; z += .5) { var x = X(T(z)), y = Y(z); if (z) c.lineTo(x, y); else c.moveTo(x, y); }
      c.lineTo(X(T(S.maxZ)), Y(S.maxZ)); c.stroke();
      dot(c, X(T(S.maxZ)), Y(S.maxZ), 7, '#ffd60a');
    }
    /* 표시 */
    S.marks.forEach(function (m, k) {
      c.setLineDash([6, 6]); c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.beginPath(); c.moveTo(GX0, Y(m)); c.lineTo(GX1, Y(m)); c.stroke(); c.setLineDash([]);
      if (!S.reveal) tagBox(c, '표시 ' + (k + 1) + ' · ' + m + ' km', 980, Y(m) - 8, '#ffd60a', 17);
    });
    /* 지금 높이의 공기 입자 (과장) */
    if (S.started) {
      /* 그래프 왼쪽 아래(0~20 km에서 선이 지나지 않는 곳) */
      rr(c, 524, 520, 118, 166, 12, 'rgba(10,14,22,.88)'); txt(c, '지금 높이의 공기', 583, 540, '#c8d2dc', 15, 'center', 700); txt(c, '(입자 수 과장)', 583, 560, 'rgba(255,255,255,.6)', 13, 'center', 600);
      rr(c, 532, 570, 102, 108, 8, '#10213a');
      var n = nAir(S.z);
      for (var j = 0; j < n; j++) { var a = PAIR1[j][0], b = PAIR1[j][1]; dot(c, 542 + a * 82 + Math.sin(t * 3 + j) * 4, 580 + b * 88 + Math.cos(t * 2.6 + j * 1.7) * 4, 5, '#8fd3ff'); }
      if (n === 0) txt(c, '거의 없음', 583, 630, '#8fd3ff', 18, 'center', 700);
    }
    /* 풍선 · 로켓 */
    var by = S.inst === 'balloon' ? Y(S.z) : 0;
    if (S.inst === 'balloon' && S.burst < 0) drawBalloon(c, BX, Math.min(690, by + 0), S.z);
    if (S.burst >= 0) {
      var bt = t - S.burst;
      if (bt < .6) { for (var q = 0; q < 10; q++) { var ang = q / 10 * 6.2832; dot(c, BX + Math.cos(ang) * bt * 140, Y(35) - 120 + Math.sin(ang) * bt * 140, 4, '#e3ebf3'); } }
      if (S.fall < 1) { var fz = 35 * (1 - S.fall), fy = Y(fz); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(BX - 18, fy - 40); c.lineTo(BX, fy - 16); c.lineTo(BX + 18, fy - 40); c.stroke();
        c.fillStyle = '#ff9f0a'; c.beginPath(); c.arc(BX, fy - 40, 20, Math.PI, 0); c.fill(); rr(c, BX - 12, fy - 18, 24, 18, 4, '#f2b233'); }
    }
    var rz = S.inst === 'rocket' ? S.z : 0;
    drawRocket(c, RX, Y(rz) - 2, S.rocketOK, S.inst === 'rocket' && S.drag && S.up > 0.01);
    /* 끌기 안내 (움직이지 않을 때만) */
    if (!S.drag) {
      var pulse = .55 + .45 * Math.sin(t * 4);
      c.globalAlpha = pulse;
      if (S.inst === 'balloon' && S.burst < 0 && S.z < 34) { arrow(c, BX + 46, Y(S.z) - 30, BX + 46, Y(S.z) - 92, '#ffd60a', 5); }
      if (S.rocketOK && S.z < 119) { arrow(c, RX + 40, Y(rz) - 30, RX + 40, Y(rz) - 92, '#ffd60a', 5); }
      c.globalAlpha = 1;
      if (!S.started) tagBox(c, '풍선을 위로 끌어요', BX, 610, '#ffd60a', 20);
      if (S.rocketOK && rz < .5) tagBox(c, '로켓을 위로 끌어요', RX - 20, 610, '#ffd60a', 20);
    }
    if (!S.started && S.pred.length < 2) txt(c, '먼저 예상 선을 그려 봐도 좋아요', 805, 400, 'rgba(217,165,255,.9)', 22, 'center', 700);
    /* 위쪽 읽기 */
    txt(c, '높이에 따라 재 보기', COLX0, 32, '#f5f5f7', 24, 'left', 800);
    txt(c, '높이–기온 그래프', GX0, 32, '#f5f5f7', 24, 'left', 800);
    if (S.started) tagBox(c, '지금 ' + (Math.round(S.z * 2) / 2).toFixed(1).replace('.0', '') + ' km · ' + fmtT(T(S.z)), 925, 34, '#ffd60a', 22);
    if (S.complete && !S.judged) tagBox(c, '그래프를 눌러 표시 ' + S.marks.length + ' / 3', 805, 66, '#ffd60a', 20);
    if (btnOn() && !S.reveal) { rr(c, BTN.x, BTN.y, BTN.w, BTN.h, 14, '#0a84ff'); txt(c, '권역 이름 보기', BTN.x + BTN.w / 2, BTN.y + 33, '#fff', 22, 'center', 800); }
  }
  function inGraph(x, y) { return x >= GX0 && x <= GX1 && y >= 86 && y <= 694; }
  return {
    step: function (dt) {
      t += dt;
      if (S.burst >= 0 && S.fall < 1 && t - S.burst > .5) { S.fall = Math.min(1, S.fall + dt / 2.2); if (S.fall >= 1 && !S.rocketOK) { S.rocketOK = true; S.inst = 'rocket'; S.z = 0; } }
    },
    draw: draw,
    down: function (x, y) {
      if (btnOn() && !S.reveal && x >= BTN.x && x <= BTN.x + BTN.w && y >= BTN.y && y <= BTN.y + BTN.h) { doReveal(); return true; }
      var px = S.inst === 'balloon' ? BX : RX, py = Y(S.z);
      var r = S.inst === 'balloon' ? 17 * (1 + S.z / 35 * 1.7) + 30 : 60;
      var canDrag = (S.inst === 'balloon' && S.burst < 0) || (S.inst === 'rocket' && S.rocketOK);
      if (canDrag && Math.abs(x - px) < Math.max(60, r) && y < py + 30 && y > py - 110 - r) { S.drag = { dy: py - y }; return true; }
      if (inGraph(x, y) && !S.started) { S.predOn = true; S.pred = [[x, y]]; return true; }
      if (inGraph(x, y) && S.complete && !(x > 896 && y > 460)) {
        var z = Math.max(0, Math.min(120, Math.round(Z(y))));
        var k = -1; S.marks.forEach(function (m, i) { if (Math.abs(m - z) <= 3) k = i; });
        if (k >= 0) { S.marks.splice(k, 1); S.judged = false; }
        else if (S.marks.length < 3) { S.marks.push(z); if (S.marks.length === 3) judge(); }
        return true;
      }
      return false;
    },
    move: function (x, y) {
      if (S.drag) { setZ(Z(y + S.drag.dy)); return; }
      if (S.predOn) { var l = S.pred[S.pred.length - 1]; if (Math.hypot(x - l[0], y - l[1]) > 6) S.pred.push([Math.max(GX0, Math.min(GX1, x)), Math.max(90, Math.min(690, y))]); }
    },
    up: function () { S.drag = null; S.predOn = false; S.up = 0; },
    take: function () { var o = out; out = []; return o; },
    info: function () { var n = !S.started ? 0 : S.burst < 0 ? 1 : !S.complete ? 2 : S.marks.length < 3 ? 3 : (S.allOk || S.reveal) ? 5 : 4; return { n: n, z: S.z, maxZ: S.maxZ, reveal: S.reveal }; },
    reveal: function (on) { if (on) doReveal(); else S.reveal = false; },
    reset: reset
  };
}

/* ============================================================
   2. 현상 카드를 알맞은 권역에 놓기 (높이 비율 아님)
   ============================================================ */
var CARDS = [
  ['구름이 생기고 비나 눈이 내려요', 0, '구름·비·눈', '수증기가 있고 대류가 활발해 기상 현상이 나타나요.', '구름이 생기려면 수증기가 있어야 해요. 수증기는 어느 층에 있을까요?'],
  ['대기 전체 공기의 대부분이 모여 있어요', 0, '공기 대부분', '지표 가까운 대류권에 공기의 약 80 %가 모여 있어요.', '공기 입자는 아래쪽과 위쪽 중 어디에 많았나요? (풍선 실험의 공기 상자)'],
  ['오존층이 태양의 자외선을 흡수해요', 1, '오존층', '오존층이 자외선을 흡수해 공기를 데워서, 위로 갈수록 기온이 높아져요.', '위로 갈수록 기온이 높아지는 두 층 가운데 아래쪽 층이에요.'],
  ['이 층의 오존이 줄면 땅에 닿는 자외선이 늘어나요', 1, '자외선 막기', '성층권의 오존층이 자외선을 흡수해 지상의 생물을 보호해요.', '오존층이 있는 층을 찾아요.'],
  ['유성이 빛을 내요', 2, '유성', '우주의 티끌이 대기와 부딪치며 빛을 내요. 주로 중간권에서 보여요.', '유성은 공기와 부딪쳐 빛나요. 오로라보다는 낮은 곳이에요.'],
  ['대류는 일어나지만 수증기가 거의 없어 비나 눈이 없어요', 2, '대류 O · 비 X', '위로 갈수록 기온이 낮아져 대류는 있지만, 수증기가 거의 없어 기상 현상이 없어요.', '대류는 위로 갈수록 기온이 낮아지는 층에서 일어나요. 그중 수증기가 거의 없는 층은?'],
  ['대기권에서 가장 낮은 기온이 나타나요', 2, '가장 낮은 기온', '중간권 꼭대기 부근에서 기온이 가장 낮아요.', '그래프에서 가장 왼쪽(가장 차가운) 점이 어느 층에 있었나요?'],
  ['오로라가 나타나요', 3, '오로라', '태양에서 온 전기를 띤 입자가 공기와 부딪쳐 빛을 내요.', '오로라는 가장 높은 층에서 생겨요.'],
  ['공기가 매우 희박하고, 낮과 밤의 기온 차가 매우 커요', 3, '공기 희박', '열권은 공기가 매우 희박하고 태양 에너지를 직접 받아 낮과 밤의 기온 차가 커요.', '풍선 실험에서 공기 입자가 「거의 없음」이 된 높이를 떠올려 봐요.']
];
function createLayers() {
  var W = 1120, H = 760;
  var BAND = [[600, 690], [430, 600], [280, 430], [96, 280]]; /* 아래부터 대류권·성층권·중간권·열권 (높이 비율 아님) */
  var CX = 30, CW = 560;
  var S, out = [], t = 0;
  function reset() { S = { order: CARDS.map(function (_, i) { return i; }).sort(function () { return Math.random() - .5; }), k: 0, placed: [], drag: null, cx: 0, cy: 0, shake: 0, tries: 0, right: 0 }; home(); }
  function home() { S.cx = 855; S.cy = 250; }
  reset();
  function cur() { return S.k < S.order.length ? CARDS[S.order[S.k]] : null; }
  function bandAt(y) { for (var i = 0; i < 4; i++) if (y >= BAND[i][0] && y <= BAND[i][1]) return i; return -1; }
  function wrap(c, s, w, px) { c.font = '700 ' + px + 'px ' + F; var words = s.split(' '), lines = [], l = ''; words.forEach(function (wd) { var tt = l ? l + ' ' + wd : wd; if (c.measureText(tt).width > w && l) { lines.push(l); l = wd; } else l = tt; }); if (l) lines.push(l); return lines; }
  function draw(c) {
    c.clearRect(0, 0, W, H); c.fillStyle = '#0c1824'; c.fillRect(0, 0, W, H);
    var g = c.createLinearGradient(0, 690, 0, 96); g.addColorStop(0, '#3f7fc0'); g.addColorStop(.35, '#1c3a70'); g.addColorStop(1, '#04060d'); rr(c, CX, 96, CW, 594, 16, g);
    for (var i = 0; i < 4; i++) {
      var b = BAND[i], hl = S.drag && bandAt(S.cy) === i;
      rr(c, CX + 4, b[0] + 3, CW - 8, b[1] - b[0] - 6, 12, hl ? 'rgba(255,214,10,.22)' : LCOL[i]);
      if (hl) { c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.beginPath(); c.roundRect(CX + 4, b[0] + 3, CW - 8, b[1] - b[0] - 6, 12); c.stroke(); }
      txt(c, NAMES[i], CX + 22, b[0] + 40, '#fff', 30, 'left', 800);
    }
    c.setLineDash([10, 8]); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2;
    [[600, 11], [430, 50], [280, 80]].forEach(function (q) { c.beginPath(); c.moveTo(CX, q[0]); c.lineTo(CX + CW, q[0]); c.stroke(); tagBox(c, '약 ' + q[1] + ' km', CX + CW - 64, q[0] + 7, '#fff', 17); });
    c.setLineDash([]);
    rr(c, CX, 690, CW, 18, 0, '#3f6a28');
    txt(c, '높이 비율 아님', CX + CW - 8, 86, 'rgba(255,255,255,.7)', 18, 'right', 600);
    txt(c, '대기권', CX + 8, 86, '#c8d2dc', 22, 'left', 800);
    /* 놓은 카드 조각 */
    var cnt = [0, 0, 0, 0];
    S.placed.forEach(function (ci) { var cd = CARDS[ci], bi = cd[1], k = cnt[bi]++, b = BAND[bi];
      var cw = 250, px = CX + 22 + (k % 2) * 262, py = b[0] + 74 + Math.floor(k / 2) * 46;
      if (bi === 0) { cw = 180; px = CX + 166 + k * 196; py = b[0] + 54; }
      rr(c, px, py - 26, cw, 38, 10, 'rgba(48,209,88,.9)'); txt(c, '✓ ' + cd[2], px + cw / 2, py, '#04210d', 19, 'center', 800); });
    /* 지금 카드 */
    var cd = cur();
    txt(c, '현상 카드', 855, 80, '#c8d2dc', 22, 'center', 800);
    txt(c, '남은 카드 ' + (S.order.length - S.k), 855, 108, '#c8d2dc', 20, 'center', 600);
    if (cd) {
      var sx = S.shake > 0 ? Math.sin(t * 60) * 10 * S.shake : 0, small = !!S.drag, w = small ? 330 : 420, lines = wrap(c, cd[0], w - 40, small ? 24 : 30), h = 40 + lines.length * (small ? 32 : 40);
      c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 18; rr(c, S.cx - w / 2 + sx, S.cy - h / 2, w, h, 18, '#f5f5f7'); c.restore();
      lines.forEach(function (l, j) { txt(c, l, S.cx + sx, S.cy - h / 2 + 46 + j * (small ? 32 : 40) - (small ? 6 : 0), '#1d1d1f', small ? 24 : 30, 'center', 800); });
      if (!S.drag && S.k === 0 && S.tries === 0) { c.globalAlpha = .55 + .45 * Math.sin(t * 4); arrow(c, 660, 250, 610, 250, '#ffd60a', 6); c.globalAlpha = 1; tagBox(c, '알맞은 층으로 끌어요', 855, 380, '#ffd60a', 22); }
    } else { rr(c, 640, 190, 430, 120, 18, 'rgba(48,209,88,.2)'); txt(c, '모두 놓았어요!', 855, 262, '#30d158', 34, 'center', 800); }
  }
  return {
    step: function (dt) { t += dt; if (S.shake > 0) S.shake = Math.max(0, S.shake - dt * 2); },
    draw: draw,
    down: function (x, y) { var cd = cur(); if (!cd) return false; if (Math.abs(x - S.cx) < 220 && Math.abs(y - S.cy) < 110) { S.drag = { dx: S.cx - x, dy: S.cy - y }; return true; } return false; },
    move: function (x, y) { if (!S.drag) return; S.cx = Math.max(40, Math.min(W - 40, x + S.drag.dx)); S.cy = Math.max(60, Math.min(H - 30, y + S.drag.dy)); },
    up: function () {
      if (!S.drag) return; S.drag = null; var cd = cur(), bi = S.cx < CX + CW + 20 ? bandAt(S.cy) : -1;
      if (bi < 0) { home(); return; }
      S.tries++;
      if (bi === cd[1]) { S.placed.push(S.order[S.k]); S.k++; S.right++; out.push('✓ 「' + cd[0] + '」 → <b>' + NAMES[bi] + '</b> · ' + cd[3]); if (S.k >= S.order.length) out.push('9장을 모두 알맞은 층에 놓았어요. (시도 ' + S.tries + '번)'); }
      else { S.shake = 1; out.push('다시 · 「' + cd[0] + '」은(는) ' + NAMES[bi] + '이 아니에요. 힌트: ' + cd[4]); }
      home();
    },
    take: function () { var o = out; out = []; return o; },
    info: function () { return { n: S.right }; },
    reset: reset
  };
}

window.WX1 = { createProbe: createProbe, createLayers: createLayers, T: T };
})();
