/* 수권과 해수의 순환 2차시 「수자원과 지하수」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   OC2.createUses  : 물 쓰임 지도 — 다섯 가지 물 카드를 마을의 쓰는 곳(집·논·공장·발전소·담수화 시설·생수 공장)에 끌어 잇기, 결과가 쌓임
   OC2.createFresh : 바로 쓸 수 있는 담수(지하수·하천수·호수) 100칸 — 칸을 끌어 하천·호수 몫을 예상 → [정답 보기] 98.7 : 1.3
   OC2.createWell  : 마을 우물 단면 — 비(장마·보통·가뭄)·땅 표면(흙·아스팔트·물이 스며드는 보도블록)·펌프 손잡이 → 10년 동안 지하수면
   OC2.createSpill : 오염 물질 떨어뜨리기 — 하천(위에서 본 모습)과 땅속(잘라 본 모습)에 떨어뜨려 퍼지는 빠르기 비교
   OC2.village     : 마을 그림(개념 장면·물 쓰임 지도가 같이 씀) · OC2.icon : 다섯 가지 물 그림(1차시 OC1.icon 과 같은 모양)
   OC2.wellModel   : 지하수 물 셈(게임이 같이 씀)
   과학 약속 (지도서 2·3차시)
   - 수자원: 사람이 살아가는 데 활용할 수 있는 물. 해수도 냉각수 같은 공업 용수로 쓰이고, 짠맛을 없애면(담수화) 담수가 부족한 곳에서 쓸 수 있다.
     해수를 바로 마시거나 논에 대지는 않는다. 담수(빙하·지하수·하천수·호수)는 짠맛을 없앨 필요가 없다.
   - 바로 쓸 수 있는 담수 100 % = 지하수 98.70 % + 하천수와 호수 1.30 % (지도서 그림 3-3). 1차시 1만 방울의 76 : 1 과 같은 비.
   - 지하수 물 셈(모형): 지하수 변화 = 스며든 빗물 − 퍼 올린 물 − 강으로 빠져나간 물. 스며드는 몫은 땅 표면에 따라 다름
     (흙·풀 > 스며드는 보도블록 > 아스팔트). 채워지는 만큼보다 많이 퍼 올리면 지하수면이 계속 내려가고 우물이 마를 수 있다.
     지하수면이 오래 낮으면 땅이 천천히 내려앉을 수 있다(지반 침하, 과장해 그림). 다시 물이 차도 내려앉은 땅은 돌아오지 않는다.
     도시의 갑작스러운 땅꺼짐(싱크홀)은 다른 원인도 많아 그리지 않는다.
   - 지하수는 동굴 속 강이 아니라 흙 알갱이 사이 틈을 채운 물이며 아주 느리게 움직인다. 오염되면 정화되는 데 아주 오래 걸린다.
   - 양은 단위 없는 막대(모형)로만 보이고, 시간은 빨리 감기(예시). 결과는 조작한 뒤에만 보인다. 색만으로 구분하지 않고 이름을 함께 쓴다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2, W = 1120, H = 760;
  var OCV_IMG = new Image(); OCV_IMG.src = '../../assets/img/ocean-village.png';   /* AI 해안 마을 배경 */
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 22; c.fillStyle = bg || 'rgba(12,14,20,.85)'; rr(c, x - w / 2, y - px * 1.05, w, px * 1.55, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function inB(b, x, y) { return b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function btn(c, b, s, hot, px) {
    c.fillStyle = hot ? '#0A84FF' : 'rgba(255,255,255,.12)'; rr(c, b.x, b.y, b.w, b.h, 14); c.fill();
    if (!hot) { c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2; rr(c, b.x, b.y, b.w, b.h, 14); c.stroke(); }
    txt(c, s, b.x + b.w / 2, b.y + b.h / 2 + 9, '#fff', px || 24, 'center', 800);
  }
  function chip(c, b, s, on, px) {
    c.fillStyle = on ? '#ffd60a' : 'rgba(255,255,255,.1)'; rr(c, b.x, b.y, b.w, b.h, 12); c.fill();
    c.strokeStyle = on ? '#ffd60a' : 'rgba(255,255,255,.35)'; c.lineWidth = 2; rr(c, b.x, b.y, b.w, b.h, 12); c.stroke();
    txt(c, s, b.x + b.w / 2, b.y + b.h / 2 + 8, on ? '#000' : '#fff', px || 21, 'center', 800);
  }
  function arrowL(c, x1, y1, x2, y2, col, w) { w = w || 4; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.lineCap = 'butt'; c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.closePath(); c.fill(); }

  /* ---------- 다섯 가지 물 그림 (1차시 OC1.icon 과 같은 모양 · 학생 태블릿은 이 파일만 불러서 따로 둠) ---------- */
  var NAMES = { sea: '해수', ice: '빙하', ground: '지하수', river: '하천수', lake: '호수' };
  var IDS = ['sea', 'ice', 'ground', 'river', 'lake'];
  function icon(c, id, x, y, s, t) {
    if (window.OC1 && OC1.icon) { OC1.icon(c, id, x, y, s, t); return; }
    t = t || 0; c.save(); c.translate(x, y); c.scale(s || 1, s || 1);
    c.save(); rr(c, -60, -42, 120, 84, 14); c.clip();
    if (id === 'sea') {
      var g = c.createLinearGradient(0, -42, 0, 42); g.addColorStop(0, '#9fd3ff'); g.addColorStop(.38, '#cfe9ff'); g.addColorStop(.4, '#2f7fd0'); g.addColorStop(1, '#14427a'); c.fillStyle = g; c.fillRect(-60, -42, 120, 84);
      c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3;
      for (var k = 0; k < 3; k++) { c.beginPath(); for (var xx = -60; xx <= 60; xx += 4) { var yy = -6 + k * 16 + Math.sin(xx * .12 + t * 2 + k) * 3; if (xx === -60) c.moveTo(xx, yy); else c.lineTo(xx, yy); } c.stroke(); }
    } else if (id === 'ice') {
      c.fillStyle = '#8ec9ff'; c.fillRect(-60, -42, 120, 84);
      c.fillStyle = '#f4fbff'; c.beginPath(); c.moveTo(-60, 42); c.lineTo(-38, -10); c.lineTo(-22, -26); c.lineTo(-4, -4); c.lineTo(12, -34); c.lineTo(34, -8); c.lineTo(60, -18); c.lineTo(60, 42); c.closePath(); c.fill();
      c.fillStyle = '#bfe2f7'; c.beginPath(); c.moveTo(-22, -26); c.lineTo(-14, 42); c.lineTo(-38, 42); c.closePath(); c.fill(); c.beginPath(); c.moveTo(12, -34); c.lineTo(24, 42); c.lineTo(4, 42); c.closePath(); c.fill();
      c.fillStyle = 'rgba(40,110,190,.8)'; c.fillRect(-60, 30, 120, 12);
    } else if (id === 'ground') {
      c.fillStyle = '#7bb661'; c.fillRect(-60, -42, 120, 12); c.fillStyle = '#b98d5a'; c.fillRect(-60, -30, 120, 30); c.fillStyle = '#8f6a40'; c.fillRect(-60, 0, 120, 42);
      for (var j = 0; j < 30; j++) { var gx = -56 + ((Math.abs(Math.sin(j*12.9898+4.1)*43758.5453)%1)*112), gy = 4 + (((Math.abs(Math.sin(j*78.233+1.3)*24634.6345)%1)*36)); c.fillStyle = '#c8a06c'; c.beginPath(); c.arc(gx, gy, 5, 0, TAU); c.fill(); }
      c.fillStyle = 'rgba(70,160,255,.75)'; for (var q = 0; q < 14; q++) { c.beginPath(); c.arc(-50 + (q * 37) % 104 + Math.sin(t + q) * 1.5, 8 + (q * 11) % 30, 3, 0, TAU); c.fill(); }
      c.strokeStyle = 'rgba(120,200,255,.9)'; c.setLineDash([6, 5]); c.lineWidth = 2; c.beginPath(); c.moveTo(-60, 0); c.lineTo(60, 0); c.stroke(); c.setLineDash([]);
    } else if (id === 'river') {
      c.fillStyle = '#7bb661'; c.fillRect(-60, -42, 120, 84);
      c.fillStyle = '#3f8fe0'; c.beginPath(); c.moveTo(-60, -20); c.bezierCurveTo(-20, -30, -10, 10, 20, 0); c.bezierCurveTo(40, -6, 50, 20, 60, 24); c.lineTo(60, 42); c.bezierCurveTo(46, 34, 36, 14, 18, 18); c.bezierCurveTo(-12, 26, -26, -8, -60, 0); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; for (var r = 0; r < 3; r++) { var u = ((t * .4 + r / 3) % 1); var px = -54 + u * 108, py = -12 + Math.sin(u * 5) * 10 + u * 22; c.beginPath(); c.moveTo(px - 6, py); c.lineTo(px + 6, py + 1); c.stroke(); }
    } else if (id === 'lake') {
      c.fillStyle = '#7bb661'; c.fillRect(-60, -42, 120, 84); c.fillStyle = '#5c9a4c'; for (var tr = 0; tr < 5; tr++) { c.beginPath(); c.arc(-50 + tr * 26, -32, 10, 0, TAU); c.fill(); }
      c.fillStyle = '#3a86d6'; c.beginPath(); c.ellipse(0, 8, 46, 24, 0, 0, TAU); c.fill(); c.strokeStyle = '#d9c28f'; c.lineWidth = 4; c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(-20 + Math.sin(t) * 3, 4); c.lineTo(-6 + Math.sin(t) * 3, 4); c.moveTo(6, 14); c.lineTo(22, 14); c.stroke();
    }
    c.restore(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2.5; rr(c, -60, -42, 120, 84, 14); c.stroke();
    c.restore();
  }

  /* ---------- 마을의 물 쓰는 곳 (건물 그림) ---------- */
  var PLACES = [
    { id: 'plant', name: '발전소', use: '공업 용수 · 냉각수', x: 150, y: 300 },
    { id: 'desal', name: '담수화 시설', use: '짠맛 없애기', x: 330, y: 300 },
    { id: 'factory', name: '공장', use: '공업 용수', x: 510, y: 300 },
    { id: 'home', name: '집', use: '생활 용수', x: 690, y: 300 },
    { id: 'farm', name: '논', use: '농업 용수', x: 870, y: 300 },
    { id: 'bottle', name: '생수 공장', use: '먹는 샘물', x: 1040, y: 300 }
  ];
  function building(c, id, x, y, t, s) {
    s = s || 1; c.save(); c.translate(x, y); c.scale(s, s);
    if (id === 'home') {
      c.fillStyle = '#e9dcc6'; c.fillRect(-46, -40, 92, 62); c.fillStyle = '#c0533f'; c.beginPath(); c.moveTo(-58, -38); c.lineTo(0, -84); c.lineTo(58, -38); c.closePath(); c.fill();
      c.fillStyle = '#7fc4ff'; c.fillRect(-34, -26, 22, 20); c.fillRect(12, -26, 22, 20); c.fillStyle = '#6b4a2e'; c.fillRect(-10, -2, 20, 24);
      c.strokeStyle = '#ccd'; c.lineWidth = 4; c.beginPath(); c.moveTo(30, -60); c.lineTo(30, -76); c.stroke();
    } else if (id === 'farm') {
      c.fillStyle = '#6b8f3a'; c.beginPath(); c.moveTo(-64, 22); c.lineTo(-48, -30); c.lineTo(48, -30); c.lineTo(64, 22); c.closePath(); c.fill();
      c.fillStyle = 'rgba(90,170,240,.55)'; c.beginPath(); c.moveTo(-58, 16); c.lineTo(-45, -24); c.lineTo(45, -24); c.lineTo(58, 16); c.closePath(); c.fill();
      c.strokeStyle = '#a9d86e'; c.lineWidth = 3; for (var i = -4; i <= 4; i++) for (var j = 0; j < 4; j++) { var px = i * 12 * (1 + j * .12), py = -18 + j * 10; c.beginPath(); c.moveTo(px, py + 6); c.lineTo(px - 3, py - 4 + Math.sin(t * 2 + i) * 1.2); c.moveTo(px, py + 6); c.lineTo(px + 3, py - 4); c.stroke(); }
    } else if (id === 'factory') {
      c.fillStyle = '#8a94a3'; c.fillRect(-58, -36, 116, 58); c.fillStyle = '#6c7582'; c.beginPath(); c.moveTo(-58, -36); for (var k = 0; k < 4; k++) { c.lineTo(-58 + k * 29, -56); c.lineTo(-58 + k * 29 + 29, -36); } c.closePath(); c.fill();
      c.fillStyle = '#596270'; c.fillRect(34, -84, 14, 48); c.fillStyle = 'rgba(220,220,230,.5)'; for (var q = 0; q < 3; q++) { var u = (t * .3 + q / 3) % 1; c.beginPath(); c.arc(41 + u * 26, -90 - u * 40, 8 + u * 10, 0, TAU); c.fill(); }
      c.fillStyle = '#ffd36b'; c.fillRect(-46, -20, 16, 14); c.fillRect(-20, -20, 16, 14); c.fillRect(6, -20, 16, 14);
    } else if (id === 'plant') {
      c.fillStyle = '#b9c2cc'; c.beginPath(); c.moveTo(-50, 22); c.quadraticCurveTo(-38, -20, -46, -66); c.lineTo(-6, -66); c.quadraticCurveTo(-14, -20, -2, 22); c.closePath(); c.fill();
      c.fillStyle = 'rgba(240,244,250,.55)'; for (var m = 0; m < 3; m++) { var v = (t * .25 + m / 3) % 1; c.beginPath(); c.arc(-26 + v * 18, -74 - v * 36, 12 + v * 12, 0, TAU); c.fill(); }
      c.fillStyle = '#8d97a5'; c.fillRect(6, -30, 54, 52); c.fillStyle = '#ffd36b'; c.beginPath(); c.moveTo(30, -22); c.lineTo(22, -2); c.lineTo(31, -2); c.lineTo(26, 14); c.lineTo(42, -8); c.lineTo(32, -8); c.lineTo(38, -22); c.closePath(); c.fill();
    } else if (id === 'desal') {
      c.fillStyle = '#9fb3c8'; c.fillRect(-60, -30, 70, 52); c.fillStyle = '#7f93a8'; c.fillRect(-60, -38, 70, 10);
      c.fillStyle = '#d9e6f2'; c.beginPath(); c.ellipse(36, -10, 22, 30, 0, 0, TAU); c.fill(); c.fillRect(14, -10, 44, 32); c.strokeStyle = '#5b7a99'; c.lineWidth = 3; c.beginPath(); c.moveTo(10, 6); c.lineTo(-2, 6); c.stroke();
      c.fillStyle = '#3a86d6'; for (var d = 0; d < 3; d++) { c.beginPath(); c.arc(-46 + d * 20, -8, 5, 0, TAU); c.fill(); }
    } else if (id === 'bottle') {
      c.fillStyle = '#c7d3df'; c.fillRect(-56, -30, 112, 52); c.fillStyle = '#a8b6c4'; c.fillRect(-56, -40, 112, 12);
      for (var b = 0; b < 4; b++) { var bx = -42 + b * 28; c.fillStyle = 'rgba(160,215,255,.9)'; rr(c, bx - 8, -22, 16, 34, 5); c.fill(); c.fillStyle = '#2f7fd0'; c.fillRect(bx - 4, -28, 8, 7); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(bx - 6, -8, 12, 7); }
    }
    c.restore();
  }
  /* 마을 그림: 왼쪽 바다 → 해안(발전소·담수화 시설) → 공장 · 집 · 논 → 오른쪽 산(빙하)과 생수 공장. 하천이 산에서 바다로, 호수 하나.
     o.labels: 건물 이름표 · o.dim: 흐리게 할 건물 id 목록 */
  function village(c, Wd, Hd, t, o) {
    o = o || {};
    if (OCV_IMG.complete && OCV_IMG.naturalWidth) { c.drawImage(OCV_IMG, 0, 0, Wd, Hd); }
    else {
    var sk = c.createLinearGradient(0, 0, 0, 260); sk.addColorStop(0, '#2a4e7a'); sk.addColorStop(1, '#a6cdec'); c.fillStyle = sk; c.fillRect(0, 0, Wd, Hd);
    c.fillStyle = 'rgba(255,255,255,.85)'; [[260, 60], [640, 44], [900, 74]].forEach(function (p, i) { var x = p[0] + Math.sin(t * .2 + i) * 12; c.beginPath(); c.ellipse(x, p[1], 50, 16, 0, 0, TAU); c.ellipse(x - 28, p[1] + 5, 28, 12, 0, 0, TAU); c.ellipse(x + 30, p[1] + 5, 30, 12, 0, 0, TAU); c.fill(); });
    /* 산과 빙하 (오른쪽 위) */
    c.fillStyle = '#6a6460'; c.beginPath(); c.moveTo(900, 260); c.lineTo(1010, 120); c.lineTo(1060, 150); c.lineTo(1120, 100); c.lineTo(1120, 260); c.closePath(); c.fill();
    c.fillStyle = '#f2faff'; c.beginPath(); c.moveTo(985, 152); c.lineTo(1010, 120); c.lineTo(1060, 150); c.lineTo(1120, 100); c.lineTo(1120, 150); c.quadraticCurveTo(1060, 170, 1030, 178); c.quadraticCurveTo(1005, 160, 985, 152); c.closePath(); c.fill();
    /* 땅 */
    c.fillStyle = '#7fb35f'; c.fillRect(200, 250, Wd - 200, Hd - 250);
    var gg = c.createLinearGradient(0, 330, 0, Hd); gg.addColorStop(0, '#6fa553'); gg.addColorStop(1, '#5a8c43'); c.fillStyle = gg; c.fillRect(200, 330, Wd - 200, Hd - 330);
    /* 바다 */
    var sg = c.createLinearGradient(0, 250, 0, Hd); sg.addColorStop(0, '#3a86d6'); sg.addColorStop(1, '#173f73'); c.fillStyle = sg;
    c.beginPath(); c.moveTo(0, 250); c.lineTo(70, 250); c.quadraticCurveTo(60, 420, 90, Hd); c.lineTo(0, Hd); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; for (var w = 0; w < 5; w++) { var wy = 280 + w * 70; c.beginPath(); c.moveTo(8, wy + Math.sin(t + w) * 3); c.lineTo(46, wy + 2 + Math.sin(t + w) * 3); c.stroke(); }
    c.fillStyle = '#d8c79a'; c.beginPath(); c.moveTo(70, 250); c.lineTo(200, 250); c.lineTo(200, Hd); c.lineTo(90, Hd); c.quadraticCurveTo(60, 420, 70, 250); c.closePath(); c.fill();
    /* 하천: 산 → 바다 (아래쪽을 지나 왼쪽 바다로) */
    c.strokeStyle = '#3f8fe0'; c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.moveTo(1040, 185); c.bezierCurveTo(980, 300, 1060, 380, 900, 420); c.bezierCurveTo(700, 470, 520, 420, 360, 470); c.bezierCurveTo(240, 505, 170, 470, 80, 500); c.stroke(); c.lineCap = 'butt';
    c.fillStyle = 'rgba(255,255,255,.65)'; for (var f = 0; f < 8; f++) { var u = (t * .06 + f / 8) % 1; var px, py; if (u < .5) { px = 900 - u * 2 * 540; py = 430 + Math.sin(u * 9) * 18; } else { px = 360 - (u - .5) * 2 * 280; py = 470 + (u - .5) * 40; } c.fillRect(px - 6, py - 1, 12, 3); }
    /* 호수 */
    c.fillStyle = '#3a86d6'; c.beginPath(); c.ellipse(700, 560, 90, 34, 0, 0, TAU); c.fill(); c.strokeStyle = '#d9c28f'; c.lineWidth = 4; c.stroke();
    }
    /* 땅속 지하수가 있는 곳 (작은 단면 창) */
    c.save(); rr(c, 880, 470, 200, 110, 14); c.clip(); c.fillStyle = '#b98d5a'; c.fillRect(880, 470, 200, 110); c.fillStyle = '#7d6a55'; c.fillRect(880, 520, 200, 60); c.fillStyle = 'rgba(60,140,230,.5)'; c.fillRect(880, 520, 200, 60);
    for (var g = 0; g < 40; g++) { c.fillStyle = 'rgba(215,180,130,.85)'; c.beginPath(); c.arc(886 + ((Math.abs(Math.sin(g*12.9898+4.1)*43758.5453)%1)*190), 474 + ((Math.abs(Math.sin(g*78.233+1.3)*24634.6345)%1)*104), 5, 0, TAU); c.fill(); }
    c.strokeStyle = 'rgba(140,210,255,.95)'; c.lineWidth = 2; c.setLineDash([8, 6]); c.beginPath(); c.moveTo(880, 520); c.lineTo(1080, 520); c.stroke(); c.setLineDash([]); c.restore();
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; rr(c, 880, 470, 200, 110, 14); c.stroke();
    tagBox(c, '땅속 (지하수)', 980, 462, '#9fe0ff', 16);
    /* 건물 */
    var dim = o.dim || [];
    PLACES.forEach(function (p) { c.globalAlpha = dim.indexOf(p.id) >= 0 ? .35 : 1; building(c, p.id, p.x, p.y - 30, t); c.globalAlpha = 1;
      if (o.labels) tagBox(c, p.name, p.x, p.y + 30, '#fff', 19); });
  }

  /* =====================================================================
     물 쓰임 지도 : 물 카드를 끌어 쓰는 곳에 놓으면 그 자리에서 판단 → 기록이 쌓임
     ===================================================================== */
  var USE = { /* [맞음?, 설명] */
    sea: { plant: [1, '뜨거워진 기계를 바닷물로 식혀요(냉각수, 공업 용수).'], desal: [1, '짠맛을 없애면 담수가 부족한 곳에서 마시고 쓸 수 있어요.'], factory: [1, '바닷가 공장에서 기계를 식히는 공업 용수로 써요.'],
      home: [0, '짜서 바로 마시거나 씻지는 않아요. 담수화 시설을 거치면 쓸 수 있어요.'], farm: [0, '짠물은 벼가 자라기 어려워 논에 바로 대지 않아요.'], bottle: [0, '바로는 안 돼요. 짠맛을 없앤 뒤에야 먹는 물로 쓸 수 있어요.'] },
    ice: { plant: [1, '높은 산의 빙하가 녹은 물이 강과 호수로 흘러 공업 용수·냉각수로도 쓰여요.'], desal: [0, '빙하는 이미 짠맛이 거의 없는 담수라 짠맛을 없앨 필요가 없어요.'], factory: [1, '빙하가 녹은 물이 강으로 흘러 공업 용수로 쓰여요.'],
      home: [1, '빙하를 녹이거나 빙하가 녹은 물을 담수가 부족한 고산 지대에서 생활 용수로 써요.'], farm: [1, '빙하가 녹은 물이 강으로 흘러 농업 용수로 쓰여요.'], bottle: [1, '빙하가 녹아 생긴 지하수를 먹는 샘물로 쓰기도 해요.'] },
    ground: { plant: [1, '지하수를 끌어 올려 기계를 식히는 데 쓰기도 해요.'], desal: [0, '지하수는 대부분 짠맛이 거의 없는 담수라 짠맛을 없앨 필요가 없어요.'], factory: [1, '지하수를 공업 용수로 써요.'],
      home: [1, '지하수를 끌어 올려 마시고 씻는 생활 용수로 써요. 수질이 비교적 깨끗해요.'], farm: [1, '지하수를 끌어 올려 논밭에 대요(농업 용수). 가뭄 때 특히 쓸모가 있어요.'], bottle: [1, '깊은 땅속에서 끌어 올린 지하수를 먹는 샘물로 만들어요.'] },
    river: { plant: [1, '댐에 물을 가두어 떨어지는 물로 전기를 만들고(수력 발전), 기계를 식히는 데도 써요.'], desal: [0, '하천수는 짠맛이 거의 없는 담수라 짠맛을 없앨 필요가 없어요.'], factory: [1, '하천수를 공업 용수로 써요.'],
      home: [1, '정수장에서 깨끗하게 걸러 수돗물(생활 용수)로 써요.'], farm: [1, '하천수를 논에 대요(농업 용수). 농업 용수는 쓰임 가운데 가장 많아요.'], bottle: [0, '하천수는 정수해 수돗물로 쓰고, 먹는 샘물은 주로 지하수로 만들어요.'] },
    lake: { plant: [1, '저수지·호수의 물을 수력 발전이나 기계를 식히는 데 써요.'], desal: [0, '호수는 대부분 담수라 짠맛을 없앨 필요가 없어요(짠 호수는 일부예요).'], factory: [1, '호수의 물을 공업 용수로 써요.'],
      home: [1, '저수지·호수의 물을 정수해 생활 용수로 써요.'], farm: [1, '저수지에 가둔 물을 가뭄 때 논에 대요(농업 용수).'], bottle: [0, '먹는 샘물은 주로 지하수로 만들어요.'] }
  };
  function createUses() {
    var TRAY = IDS.map(function (id, i) { return { id: id, x: 112 + i * 224, y: 690 }; });
    var S, logs = [], done = {}, nOk = 0, seaOk = {}, T = 0;
    function reset() { S = { drag: null, dx: 0, dy: 0, at: {}, flash: null, hot: null }; }
    reset();
    function placeAt(x, y) { for (var i = 0; i < PLACES.length; i++) { var p = PLACES[i]; if (Math.abs(x - p.x) < 88 && y > p.y - 130 && y < p.y + 70) return p; } return null; }
    function card(c, id, x, y, s) { icon(c, id, x, y - 10, s || .82, T); txt(c, NAMES[id], x, y + 44, '#fff', 22, 'center', 900); }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: nOk, sea: Object.keys(seaOk).length }; },
      step: function (dt) { T += dt; if (S.flash) { S.flash.t -= dt; if (S.flash.t <= 0) S.flash = null; } },
      down: function (x, y) { for (var i = 0; i < TRAY.length; i++) { var b = TRAY[i]; if (Math.abs(x - b.x) < 80 && Math.abs(y - b.y) < 66) { S.drag = b.id; S.dx = x; S.dy = y; return true; } } return false; },
      move: function (x, y) { if (!S.drag) return; S.dx = x; S.dy = y; var p = placeAt(x, y); S.hot = p ? p.id : null; },
      up: function () {
        if (!S.drag) return; var id = S.drag, p = placeAt(S.dx, S.dy); S.drag = null; S.hot = null; if (!p) return;
        var r = USE[id][p.id], key = id + '>' + p.id;
        S.flash = { place: p.id, ok: !!r[0], t: 1.6 };
        if (r[0]) { S.at[p.id] = S.at[p.id] || []; if (S.at[p.id].indexOf(id) < 0) S.at[p.id].push(id); if (!done[key]) { done[key] = 1; nOk++; if (id === 'sea') seaOk[p.id] = 1; } }
        logs.push('<b>' + NAMES[id] + ' → ' + p.name + '</b> ' + (r[0] ? '✓ ' : '✗ ') + r[1]);
        if (nOk === 6) logs.push('여섯 가지를 이었어요. 물은 마시는 데만이 아니라 농사·공장·전기에도 쓰여요.');
        if (id === 'sea' && r[0] && Object.keys(seaOk).length === 1 && !done._sea) { done._sea = 1; logs.push('짠 바닷물도 쓰임이 있어요. 해수도 <b>수자원</b>이에요.'); }
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        c.save(); rr(c, 0, 0, W, 600, 18); c.clip(); village(c, W, 600, T, {}); c.restore();
        PLACES.forEach(function (p) {
          var hot = S.hot === p.id, fl = S.flash && S.flash.place === p.id;
          c.strokeStyle = fl ? (S.flash.ok ? '#30d158' : '#ff6b6b') : hot ? '#ffd60a' : 'rgba(255,255,255,.35)'; c.lineWidth = fl || hot ? 5 : 2; if (!fl && !hot) c.setLineDash([10, 8]);
          rr(c, p.x - 84, p.y - 128, 168, 196, 16); c.stroke(); c.setLineDash([]);
          tagBox(c, p.name, p.x, p.y + 24, '#ffd60a', 20);
          var got = S.at[p.id] || []; got.slice(0, 5).forEach(function (id, i) { var gx = p.x - 64 + (i % 3) * 64, gy = p.y + 52 + Math.floor(i / 3) * 0; if (i >= 3) gx = p.x - 32 + (i - 3) * 64; tagBox(c, NAMES[id], gx, gy + (i >= 3 ? 30 : 0), '#9fe0ff', 15); });
          if (fl) tagBox(c, S.flash.ok ? '✓ 쓰여요' : '✗ 바로는 안 돼요', p.x, p.y - 140, S.flash.ok ? '#30d158' : '#ff8a80', 19);
        });
        txt(c, '물 카드를 끌어 쓰는 곳에 놓아요 · 카드는 여러 번 쓸 수 있어요', 20, 628, '#c8d2dc', 20, 'left', 800);
        TRAY.forEach(function (b) { c.fillStyle = 'rgba(255,255,255,.06)'; rr(c, b.x - 80, b.y - 58, 160, 120, 14); c.fill(); if (S.drag !== b.id) card(c, b.id, b.x, b.y); });
        if (S.drag) card(c, S.drag, S.dx, S.dy, .9);
      }
    };
    return core;
  }

  /* =====================================================================
     바로 쓸 수 있는 담수 100칸 : 칸을 눌러(끌어) 하천·호수 몫을 정해 예상 → [정답 보기]
     ===================================================================== */
  var FRESH = { ground: 98.7, surf: 1.3 };
  function createFresh() {
    var GX = 60, GY = 110, CS = 52, RB = { x: 680, y: 560, w: 400, h: 62 }, CB = { x: 680, y: 640, w: 400, h: 62 };
    var S, logs = [], nrev = 0, T = 0;
    function reset() { S = { k: 50, moved: false, drag: false, rev: false, revT: 0, cmp: false }; }
    reset();
    function idxAt(x, y) { var i = Math.floor((x - GX) / CS), j = Math.floor((y - GY) / CS); if (i < 0 || i > 9 || j < 0 || j > 9) return -1; return j * 10 + i; }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: nrev }; },
      step: function (dt) { T += dt; if (S.rev) S.revT += dt; },
      down: function (x, y) {
        if (!S.rev && S.moved && inB(RB, x, y)) { S.rev = true; S.revT = 0; nrev++; logs.push('내 예상: 지하수 <b>' + (100 - S.k) + '칸</b> · 하천·호수 <b>' + S.k + '칸</b> → 실제는 지하수 <b>98.7칸</b> · 하천·호수 <b>1.3칸</b>이에요.'); return true; }
        if (S.rev && S.revT > 1.6 && inB(CB, x, y)) { S.cmp = !S.cmp; if (S.cmp && !S._c) { S._c = 1; logs.push('1차시 1만 방울에서 지하수 76방울, 하천·호수 1방울이었어요. 77방울 가운데 76방울이 지하수 → 약 98.7 %로 같아요.'); } return true; }
        if (S.rev) return false;
        var i = idxAt(x, y); if (i < 0) return false; S.drag = true; S.k = 100 - i; S.moved = true; return true;
      },
      move: function (x, y) { if (!S.drag) return; var i = idxAt(cl(x, GX, GX + CS * 10 - 1), cl(y, GY, GY + CS * 10 - 1)); if (i >= 0) S.k = 100 - i; },
      up: function () { S.drag = false; },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        txt(c, '바로 쓸 수 있는 담수(지하수 + 하천수 + 호수) = 100칸', 20, 44, '#fff', 25, 'left', 900);
        txt(c, S.rev ? '실제 비율' : '칸을 누르거나 끌어 하천·호수 몫을 정해요 (뒤에서부터 칠해져요)', 20, 84, S.rev ? '#ffd60a' : '#c8d2dc', 21, 'left', 800);
        var u = S.rev ? Math.min(1, S.revT / 1.4) : 0, kk = S.rev ? S.k + (FRESH.surf - S.k) * u : S.k;
        for (var j = 0; j < 10; j++) for (var i = 0; i < 10; i++) {
          var n = j * 10 + i, x = GX + i * CS, y = GY + j * CS, fromEnd = 100 - n;  /* 이 칸 뒤에 남은 칸 수 */
          var part = cl(kk - (fromEnd - 1), 0, 1);  /* 하천·호수가 이 칸을 차지한 몫 */
          c.fillStyle = '#b07a3f'; rr(c, x + 2, y + 2, CS - 4, CS - 4, 6); c.fill();
          if (part > 0) { c.save(); rr(c, x + 2, y + 2, CS - 4, CS - 4, 6); c.clip(); c.fillStyle = '#2fd0c0'; c.fillRect(x + 2 + (CS - 4) * (1 - part), y + 2, (CS - 4) * part, CS - 4); c.restore(); }
        }
        c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 1; c.strokeRect(GX, GY, CS * 10, CS * 10);
        /* 범례 + 칸 수 */
        var LX = 680;
        c.fillStyle = '#b07a3f'; rr(c, LX, 130, 44, 44, 8); c.fill(); txt(c, '지하수', LX + 60, 162, '#fff', 26, 'left', 800);
        c.fillStyle = '#2fd0c0'; rr(c, LX, 200, 44, 44, 8); c.fill(); txt(c, '하천수와 호수', LX + 60, 232, '#fff', 26, 'left', 800);
        txt(c, S.rev ? '실제' : '내 예상', LX, 300, S.rev ? '#ffd60a' : '#fff', 24, 'left', 900);
        if (!S.rev) { txt(c, '지하수 ' + (100 - S.k) + '칸', LX, 344, '#f0c890', 30, 'left', 900); txt(c, '하천·호수 ' + S.k + '칸', LX, 388, '#9ff5ea', 30, 'left', 900); }
        else if (S.revT > 1.4) { txt(c, '지하수 약 98.7 %', LX, 344, '#f0c890', 30, 'left', 900); txt(c, '하천·호수 약 1.3 %', LX, 388, '#9ff5ea', 30, 'left', 900); txt(c, '(내 예상: 하천·호수 ' + S.k + '칸)', LX, 424, 'rgba(255,255,255,.7)', 20, 'left', 700); }
        if (S.rev && S.revT > 1.4) { /* 마지막 두 칸을 크게 */
          var zx = 820, zy = 478; c.strokeStyle = '#ffd60a'; c.lineWidth = 3; rr(c, GX + 8 * CS, GY + 9 * CS, CS * 2, CS, 6); c.stroke();
          c.fillStyle = '#b07a3f'; rr(c, zx, zy, 120, 60, 8); c.fill(); c.save(); rr(c, zx, zy, 120, 60, 8); c.clip(); c.fillStyle = '#2fd0c0'; c.fillRect(zx + 120 * .7, zy, 120 * .3, 60); c.restore();
          c.fillStyle = '#2fd0c0'; rr(c, zx + 130, zy, 120, 60, 8); c.fill();
          txt(c, '마지막 두 칸 크게: 하천·호수 1.3칸', zx, zy - 10, 'rgba(255,255,255,.75)', 17, 'left', 700);
        }
        if (S.cmp && S.revT > 1.6) txt(c, '1만 방울에서: 지하수 76 : 하천·호수 1', 60, 680, '#ffd60a', 24, 'left', 900);
        if (!S.rev) { if (S.moved) btn(c, RB, '정답 보기', true); }
        else if (S.revT > 1.6) btn(c, CB, S.cmp ? '1만 방울 비교 닫기' : '1차시 1만 방울과 비교', false);
        txt(c, '자료: 지도서 그림(지하수·하천수·호수의 비율) · 칸은 모형', 60, H - 14, 'rgba(255,255,255,.55)', 16, 'left', 700);
      }
    };
    return core;
  }

  /* =====================================================================
     지하수 물 셈 (모형 · 단위 없음) — 우물 단면과 게임이 같이 씀
     h: 마을 아래 지하수면 높이(0 = 암석층, 10 = 땅 표면), 1년 단위
     ===================================================================== */
  var RAIN = { wet: { name: '장마철처럼 비가 많은 해', short: '장마', r: 3.0 }, mid: { name: '보통인 해', short: '보통', r: 1.6 }, dry: { name: '가뭄', short: '가뭄', r: .45 } };
  var SURF = { soil: { name: '흙·풀', f: .6 }, block: { name: '스며드는 보도블록', f: .42 }, asph: { name: '아스팔트', f: .05 } };
  var WM = { H0: 8.2, RIV: 7.4, K: 1.0, S: .32, BOT: 4.7, CONE: .35, SAFE: 6.4, SUB: 6.2, TOP: 9.6, PMAX: 2.0 };
  function wellModel(st, rain, surf, P, dt) {
    /* st: {h, sub, dryT} · 반환: {inf, out, riv, dry} (이번 dt 동안의 평균 흐름, 1년당) */
    var inf = RAIN[rain].r * SURF[surf].f, hw = st.h - WM.CONE * P, dry = hw < WM.BOT, out = dry ? 0 : P;
    var riv = Math.max(0, WM.K * (st.h - WM.RIV));
    st.h = cl(st.h + (inf - out - riv) / WM.S * dt, 2.2, WM.TOP);
    if (st.h < WM.SUB) st.sub = Math.min(1, st.sub + (WM.SUB - st.h) * .035 * dt);
    if (dry) st.dryT = (st.dryT || 0) + dt;
    return { inf: inf, out: out, riv: riv, dry: dry };
  }

  /* =====================================================================
     마을 우물 단면 : 비·땅 표면 고르기, 펌프 손잡이 끌기, [10년 흐르게 하기]
     ===================================================================== */
  var GY0 = 300, GPX = 34;                                   /* 땅 표면 y, 지하수 높이 1칸 = 34px */
  function levY(h) { return GY0 + (10 - h) * GPX; }          /* h=10 → 300, h=0 → 640 */
  function createWell() {
    var RAINB = [{ k: 'wet', x: 20, y: 14, w: 120, h: 50 }, { k: 'mid', x: 148, y: 14, w: 120, h: 50 }, { k: 'dry', x: 276, y: 14, w: 120, h: 50 }];
    var SURFB = [{ k: 'soil', x: 420, y: 14, w: 120, h: 50 }, { k: 'block', x: 548, y: 14, w: 196, h: 50 }, { k: 'asph', x: 752, y: 14, w: 140, h: 50 }];
    var GO = { x: 900, y: 14, w: 204, h: 50 };
    var WX = 330, LEV = { x: 130, top: 140, bot: 262 };       /* 우물 자리 · 펌프 손잡이 (위로 올릴수록 많이 퍼 올림) */
    var S, logs = [], runs = 0, combos = {}, T = 0, P = [];
    function reset() { S = { rain: 'mid', surf: 'soil', P: 0, h: WM.H0, sub: 0, dryT: 0, run: false, yr: 0, used: false, drag: false, f: { inf: 0, out: 0, riv: 0, dry: false }, h0: WM.H0, ch: false, everDry: false, minH: WM.H0 }; P = []; }
    reset();
    function finishRun() {
      S.run = false; runs++; combos[S.rain + S.surf] = 1;
      var d = S.h - S.h0, trend = d > .3 ? '<b>올라감</b>' : d < -.3 ? '<b>내려감</b>' : '<b>거의 그대로</b>';
      var lv = '▮'.repeat(Math.round(S.P * 4)) || '0';
      var line = '<b>' + RAIN[S.rain].short + ' · ' + SURF[S.surf].name + ' · 퍼 올리기 ' + lv + (S.ch ? ' (중간에 바꿈)' : '') + '</b> → 10년 뒤 지하수면 ' + trend;
      if (S.everDry) line += ' · <span style="color:#ff8a80">우물이 마른 때가 있었어요</span>';
      if (S.h < WM.RIV + .05) line += ' · 강물이 줄었어요';
      if (S.sub > .04) line += ' · 땅이 조금 내려앉았어요(과장)';
      logs.push(line);
      if (runs === 3) logs.push('기록을 비교해 봐요. 지하수면이 내려간 때는 스며드는 물과 퍼 올리는 물 가운데 무엇이 더 많았나요?');
    }
    function rainDrops(c, t) { var n = Math.round(RAIN[S.rain].r * 14); c.strokeStyle = 'rgba(190,225,255,.7)'; c.lineWidth = 2; for (var i = 0; i < n; i++) { var x = ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*800) + 20, y = 110 + ((((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*180+t * 300)%180)); c.beginPath(); c.moveTo(x, y); c.lineTo(x - 4, y + 14); c.stroke(); } }
    function surfDraw(c, x0, x1, y, kind) {
      if (kind === 'asph') { c.fillStyle = '#3d4046'; c.fillRect(x0, y - 4, x1 - x0, 14); c.strokeStyle = '#e6e6e6'; c.setLineDash([24, 18]); c.lineWidth = 3; c.beginPath(); c.moveTo(x0, y + 3); c.lineTo(x1, y + 3); c.stroke(); c.setLineDash([]); }
      else if (kind === 'block') { c.fillStyle = '#9aa1a8'; c.fillRect(x0, y - 4, x1 - x0, 14); c.fillStyle = '#6b5a45'; for (var x = x0; x < x1; x += 26) c.fillRect(x, y - 4, 4, 14); }
      else { c.fillStyle = '#6fae55'; c.fillRect(x0, y - 4, x1 - x0, 10); c.strokeStyle = '#8fcc6a'; c.lineWidth = 2; for (var g = x0; g < x1; g += 9) { c.beginPath(); c.moveTo(g, y - 3); c.lineTo(g - 2, y - 10); c.stroke(); } }
    }
    function tableY(x) { /* 지하수면 모양: 마을 쪽 h, 강 쪽으로 강물 높이에 가까워짐, 우물 둘레는 깔때기 */
      var hr = Math.min(S.h, WM.RIV + .6), u = cl((x - 600) / 340, 0, 1), base = S.h + (hr - S.h) * u * u;
      var cone = WM.CONE * S.P * (S.f.dry ? .4 : 1) * Math.exp(-Math.pow((x - WX) / 70, 2));
      return levY(base - cone) + (x < 820 ? S.sub * 14 : 0);
    }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: runs, k: Object.keys(combos).length }; },
      state: function () { return S; },
      step: function (dt) {
        T += dt;
        if (S.run) {
          var yd = dt * 1.0;   /* 1초 = 1년 (빨리 감기) */
          var f = wellModel(S, S.rain, S.surf, S.P, yd); S.f = f; if (f.dry) S.everDry = true; S.yr += yd;
          if (S.yr >= 10) { S.yr = 10; finishRun(); }
        }
        /* 흐름 점: 스며드는 물(아래로) · 퍼 올리는 물(관을 따라 위로) · 강으로 빠져나가는 물(땅속에서 오른쪽으로) */
        if (S.run) {
          var fi = S.f;
          if (Math.random() < fi.inf * dt * 9) P.push({ k: 'in', x: 60 + Math.random() * 520, y: GY0 + 8, v: 26 + Math.random() * 10 });
          if (Math.random() < RAIN[S.rain].r * (1 - SURF[S.surf].f) * dt * 5) P.push({ k: 'run', x: 80 + Math.random() * 500, y: GY0 - 6 });
          if (fi.out > 0 && Math.random() < fi.out * dt * 9) P.push({ k: 'up', x: WX, y: tableY(WX) - 2 });
          if (fi.riv > 0 && Math.random() < fi.riv * dt * 8) P.push({ k: 'riv', x: 640 + Math.random() * 120, y: tableY(700) + 14 + Math.random() * 40 });
        }
        for (var i = P.length - 1; i >= 0; i--) { var p = P[i];
          if (p.k === 'in') { p.y += p.v * dt; if (p.y >= tableY(p.x)) P.splice(i, 1); }
          else if (p.k === 'run') { p.x += 160 * dt; if (p.x > 880) P.splice(i, 1); }
          else if (p.k === 'up') { p.y -= 120 * dt; if (p.y < 196) P.splice(i, 1); }
          else { p.x += 24 * dt; if (p.x > 880) P.splice(i, 1); } }
        if (P.length > 260) P.splice(0, P.length - 260);
      },
      down: function (x, y) {
        for (var i = 0; i < 3; i++) { if (inB(RAINB[i], x, y)) { if (S.run && S.rain !== RAINB[i].k) S.ch = true; S.rain = RAINB[i].k; return true; } if (inB(SURFB[i], x, y)) { if (S.run && S.surf !== SURFB[i].k) S.ch = true; S.surf = SURFB[i].k; return true; } }
        if (inB(GO, x, y) && !S.run) { S.run = true; S.yr = 0; S.h0 = S.h; S.ch = false; S.everDry = false; S.used = true; return true; }
        if (Math.abs(x - LEV.x) < 60 && y > LEV.top - 40 && y < LEV.bot + 40) { S.drag = true; this.move(x, y); return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; var u = cl((LEV.bot - y) / (LEV.bot - LEV.top), 0, 1), np = Math.round(u * WM.PMAX * 4) / 4; if (S.run && np !== S.P) S.ch = true; S.P = np; },
      up: function () { S.drag = false; },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        /* 하늘 */
        c.save(); rr(c, 0, 76, W, 590, 16); c.clip();
        var sk = c.createLinearGradient(0, 76, 0, GY0); sk.addColorStop(0, S.rain === 'dry' ? '#4f86b8' : '#3a4d63'); sk.addColorStop(1, S.rain === 'dry' ? '#c4dcef' : '#8aa3b8'); c.fillStyle = sk; c.fillRect(0, 76, W, GY0 - 76);
        if (S.rain === 'dry') { c.fillStyle = '#ffd34d'; c.beginPath(); c.arc(1040, 130, 30, 0, TAU); c.fill(); }
        c.fillStyle = S.rain === 'dry' ? 'rgba(255,255,255,.6)' : 'rgba(200,210,222,.95)'; var nc = S.rain === 'wet' ? 6 : S.rain === 'mid' ? 4 : 2;
        for (var k = 0; k < nc; k++) { var cxp = 90 + k * 150 + Math.sin(T * .3 + k) * 10, cyp = 104 + (k % 2) * 10; c.beginPath(); c.ellipse(cxp, cyp, 64, 20, 0, 0, TAU); c.ellipse(cxp - 34, cyp + 6, 34, 15, 0, 0, TAU); c.ellipse(cxp + 36, cyp + 6, 38, 15, 0, 0, TAU); c.fill(); }
        if (S.run && S.rain !== 'dry') rainDrops(c, T); else if (S.run) rainDrops(c, T);
        /* 땅 (마을 쪽은 내려앉은 만큼 내려감) */
        var sd = S.sub * 14;
        c.fillStyle = '#c69a62'; c.beginPath(); c.moveTo(0, GY0 + sd); c.lineTo(820, GY0 + sd); c.lineTo(840, GY0); c.lineTo(W, GY0); c.lineTo(W, 640); c.lineTo(0, 640); c.closePath(); c.fill();
        /* 흙 알갱이 */
        for (var g = 0; g < 260; g++) { var gx = ((Math.abs(Math.sin(g*12.9898+4.1)*43758.5453)%1)*W), gy = GY0 + 14 + ((Math.abs(Math.sin(g*78.233+1.3)*24634.6345)%1)*320); if (gy > 636) continue; c.fillStyle = 'rgba(225,190,140,.7)'; c.beginPath(); c.arc(gx, gy + (gx < 820 ? sd : 0), 3 + (g % 3), 0, TAU); c.fill(); }
        /* 지하수가 찬 층 (지하수면 아래) */
        c.save(); c.beginPath(); c.moveTo(0, 640); for (var xs = 0; xs <= W; xs += 8) c.lineTo(xs, tableY(xs)); c.lineTo(W, 640); c.closePath(); c.clip();
        c.fillStyle = 'rgba(45,115,220,.6)'; c.fillRect(0, 280, W, 380);
        for (var g2 = 0; g2 < 260; g2++) { var hx = ((Math.abs(Math.sin(g2*12.9898+4.1)*43758.5453)%1)*W), hy = GY0 + 14 + ((Math.abs(Math.sin(g2*78.233+1.3)*24634.6345)%1)*320); c.fillStyle = 'rgba(225,190,140,.85)'; c.beginPath(); c.arc(hx, hy + (hx < 820 ? sd : 0), 3 + (g2 % 3), 0, TAU); c.fill(); }
        c.restore();
        c.strokeStyle = 'rgba(140,210,255,.95)'; c.lineWidth = 3; c.setLineDash([12, 8]); c.beginPath(); for (var xt = 0; xt <= W; xt += 8) { var yt = tableY(xt); if (!xt) c.moveTo(xt, yt); else c.lineTo(xt, yt); } c.stroke(); c.setLineDash([]);
        tagBox(c, '지하수면', 470, tableY(470) - 14, '#9fe0ff', 17);
        /* 처음 지하수면 (실험 시작 때) */
        if (S.used) { c.strokeStyle = 'rgba(255,214,10,.55)'; c.lineWidth = 2; c.setLineDash([4, 6]); c.beginPath(); c.moveTo(20, levY(S.h0)); c.lineTo(180, levY(S.h0)); c.stroke(); c.setLineDash([]); txt(c, '시작 때', 186, levY(S.h0) + 6, 'rgba(255,214,10,.8)', 15, 'left', 800); }
        /* 암석층 */
        c.fillStyle = '#5b5550'; c.fillRect(0, 640, W, 30);
        /* 강 (오른쪽) */
        var rq = S.run || S.used ? S.f.riv : WM.K * (WM.H0 - WM.RIV), rd = cl(6 + rq * 22, 3, 40);
        var RB0 = levY(WM.RIV) + 6, RQ = 2 * RB0 - GY0; c.fillStyle = '#8f6a40'; c.beginPath(); c.moveTo(900, GY0); c.quadraticCurveTo(990, RQ, 1080, GY0); c.closePath(); c.fill();
        c.save(); c.beginPath(); c.moveTo(900, GY0); c.quadraticCurveTo(990, RQ, 1080, GY0); c.closePath(); c.clip(); c.fillStyle = '#3f8fe0'; c.fillRect(880, RB0 - rd, 220, 120); c.restore();
        tagBox(c, rq < .05 ? '강 (물이 줄었어요)' : '강', 990, GY0 - 14, '#bfe3ff', 18);
        /* 땅 표면 (마을 쪽) */
        surfDraw(c, 0, 820, GY0 + sd, S.surf); surfDraw(c, 840, 900, GY0, 'soil'); surfDraw(c, 1080, W, GY0, 'soil');
        /* 집 두 채 · 논 */
        [[520, 1], [660, 1]].forEach(function (h) { building(c, 'home', h[0], GY0 + sd - 24, T, .62); });
        /* 우물: 관 + 펌프 + 물탱크 */
        var wy = tableY(WX); c.fillStyle = 'rgba(180,190,200,.9)'; c.fillRect(WX - 7, 196 + sd, 14, levY(WM.BOT) - 196 - sd + 6); c.strokeStyle = '#4b5563'; c.lineWidth = 2; c.strokeRect(WX - 7, 196 + sd, 14, levY(WM.BOT) - 196 - sd + 6);
        c.fillStyle = '#4b5563'; c.fillRect(WX - 18, levY(WM.BOT) + 2, 36, 8); txt(c, '우물 바닥', WX + 26, levY(WM.BOT) + 10, 'rgba(255,255,255,.75)', 15, 'left', 800);
        if (!S.f.dry && S.P > 0) { c.fillStyle = 'rgba(70,160,255,.85)'; c.fillRect(WX - 5, Math.max(196 + sd, wy), 10, levY(WM.BOT) - Math.max(196 + sd, wy)); }
        c.fillStyle = '#6b7280'; rr(c, WX - 30, 176 + sd, 60, 30, 8); c.fill(); c.fillStyle = '#9ca3af'; rr(c, WX + 30, 140 + sd, 70, 52, 8); c.fill(); txt(c, '물탱크', WX + 65, 172 + sd, '#111', 16, 'center', 900);
        /* 펌프 손잡이 (위로 올릴수록 많이 퍼 올림) */
        c.fillStyle = 'rgba(12,14,20,.55)'; rr(c, LEV.x - 26, LEV.top - 28, 52, LEV.bot - LEV.top + 56, 14); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 3; c.beginPath(); c.moveTo(LEV.x, LEV.top); c.lineTo(LEV.x, LEV.bot); c.stroke();
        for (var nt = 0; nt <= 8; nt++) { var ny = LEV.bot - (LEV.bot - LEV.top) * nt / 8; c.beginPath(); c.moveTo(LEV.x - 8, ny); c.lineTo(LEV.x + 8, ny); c.stroke(); }
        var ky = LEV.bot - (LEV.bot - LEV.top) * S.P / WM.PMAX; c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(LEV.x, ky, 20, 0, TAU); c.fill(); c.strokeStyle = '#000'; c.lineWidth = 3; c.beginPath(); c.moveTo(LEV.x - 8, ky); c.lineTo(LEV.x + 8, ky); c.stroke();
        c.fillStyle = 'rgba(255,214,10,.45)'; c.fillRect(LEV.x - 4, ky + 20, 8, Math.max(0, LEV.bot - ky - 20));
        tagBox(c, '펌프 손잡이', LEV.x, LEV.top - 42, '#ffd60a', 17);
        if (!S.used) tagBox(c, '노란 손잡이를 위로 끌어요', LEV.x + 40, LEV.bot + 54, '#ffd60a', 17);
        /* 흐름 점 */
        P.forEach(function (p) { c.fillStyle = p.k === 'run' ? 'rgba(190,225,255,.9)' : p.k === 'up' ? '#7cc4ff' : '#bfe7ff'; c.beginPath(); c.arc(p.x, p.y, p.k === 'riv' ? 3 : 3.5, 0, TAU); c.fill(); });
        if (S.f.dry) tagBox(c, '우물이 말랐어요!', WX, levY(WM.BOT) + 46, '#ff8a80', 20);
        if (S.sub > .04) tagBox(c, '땅이 천천히 내려앉음 (과장)', 600, GY0 + sd + 34, '#ffb4a8', 17);
        c.restore();
        /* 위 단추 */
        RAINB.forEach(function (b) { chip(c, b, RAIN[b.k].short, S.rain === b.k); }); SURFB.forEach(function (b) { chip(c, b, SURF[b.k].name, S.surf === b.k, 19); });
        if (!S.run) btn(c, GO, S.used ? '10년 더 흐르게' : '10년 흐르게 하기', true, 21);
        else { c.fillStyle = 'rgba(255,255,255,.08)'; rr(c, GO.x, GO.y, GO.w, GO.h, 14); c.fill(); txt(c, Math.floor(S.yr) + '년째 (빨리 감기)', GO.x + GO.w / 2, GO.y + 34, '#ffd60a', 21, 'center', 900); }
        /* 아래 막대: 실험을 시작한 뒤에만 */
        var BY = 690; txt(c, '1년 동안의 물 (모형 · 단위 없음)', 20, BY - 6, '#c8d2dc', 17, 'left', 800);
        if (S.used) { var f = S.f, items = [['스며드는 빗물 ↓', f.inf, '#7cc4ff'], ['퍼 올리는 물 ↑', f.out, '#ffd60a'], ['강으로 나가는 물 →', f.riv, '#2fd0c0']];
          items.forEach(function (it, i) { var bx = 20 + i * 366; txt(c, it[0], bx, BY + 28, '#fff', 19, 'left', 800); c.fillStyle = 'rgba(255,255,255,.1)'; rr(c, bx, BY + 40, 340, 20, 8); c.fill(); c.fillStyle = it[2]; rr(c, bx, BY + 40, Math.max(0, 340 * Math.min(1, it[1] / 2.2)), 20, 8); c.fill(); }); }
        else txt(c, '[10년 흐르게 하기]를 누르면 나와요', 20, BY + 40, 'rgba(255,255,255,.5)', 19, 'left', 700);
        txt(c, '잘라 본 모습 · 크기 과장', W - 16, 690 - 6, 'rgba(255,255,255,.5)', 15, 'right', 700);
      }
    };
    return core;
  }

  /* =====================================================================
     오염 물질 떨어뜨리기 : 하천(위에서 본 모습) / 땅속(잘라 본 모습)
     시간은 함께 흐름(예시): 처음 며칠은 천천히, 그 뒤 해(년) 단위로 빨리 감기
     ===================================================================== */
  function clockText(s) { /* s: 떨어뜨린 뒤 흐른 시간(초) → 글 */
    if (s < 1.5) return '며칠';
    if (s < 3) return '몇 주';
    if (s < 4.5) return '몇 달';
    var y = Math.floor((s - 4.5) * 2) + 1; return y + '년';
  }
  function createSpill() {
    var CAN = { x: 560, y: 690 }, RIV = { x: 20, y: 96, w: 520, h: 520 }, GND = { x: 580, y: 96, w: 520, h: 520 };
    var S, logs = [], did = {}, T = 0;
    function reset() { S = { drag: false, dx: CAN.x, dy: CAN.y, r: null, g: null, fast: false }; }
    reset();
    var GWT = 300, WELLX = 400;   /* 땅속 패널 안: 지하수면 y(패널 좌표), 우물 x */
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: (did.r ? 1 : 0) + (did.g ? 1 : 0) }; },
      step: function (dt) {
        T += dt; var k = S.fast ? 3 : 1;
        if (S.r) { S.r.t += dt * k; var r = S.r; if (r.t > 3 && !r.logd) { r.logd = 1; logs.push('<b>하천</b>에 떨어뜨림 → <b>몇 주</b> 만에 물에 실려 아래쪽으로 흘러가며 옅어졌어요. 대신 아래쪽 마을의 물을 더럽힐 수 있어요.'); } }
        if (S.g) { S.g.t += dt * k; var g = S.g;
          if (!g.m1 && g.t > 5) { g.m1 = 1; logs.push('<b>땅</b>에 떨어뜨림 → 흙 틈으로 아주 천천히 스며들어 <b>' + clockText(g.t) + '</b>쯤 뒤 지하수면에 닿았어요(시간은 예시).'); }
          if (!g.m2 && g.t > 11) { g.m2 = 1; logs.push('오염된 지하수가 틈을 따라 느리게 퍼져 <b>' + clockText(g.t) + '</b>쯤 뒤 우물에 닿았어요. 우물물을 쓸 수 없어요.'); }
          if (!g.m3 && g.t > 17) { g.m3 = 1; logs.push('<b>' + clockText(g.t) + '</b>이 지나도 땅속에 남아 있어요. 지하수는 한번 오염되면 깨끗해지기까지 아주 오래 걸려요.'); } }
      },
      down: function (x, y) {
        if (x > 900 && y > 650) { S.fast = !S.fast; return true; }
        if (Math.hypot(x - CAN.x, y - CAN.y) < 70) { S.drag = true; S.dx = x; S.dy = y; return true; } return false;
      },
      move: function (x, y) { if (!S.drag) return; S.dx = x; S.dy = y; },
      up: function () {
        if (!S.drag) return; S.drag = false;
        if (inB(RIV, S.dx, S.dy)) { S.r = { x: S.dx - RIV.x, y: S.dy - RIV.y, t: 0 }; did.r = 1; }
        else if (inB(GND, S.dx, S.dy) && S.dy - GND.y < 140) { S.g = { x: cl(S.dx - GND.x, 40, GND.w - 40), t: 0 }; did.g = 1; }
        else if (inB(GND, S.dx, S.dy)) { logs.push('땅 위(풀이 있는 곳)에 놓아요. 땅속에는 직접 넣지 않아요.'); }
        S.dx = CAN.x; S.dy = CAN.y;
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        /* ---- 하천 (위에서 본 모습) ---- */
        txt(c, '하천 · 위에서 본 모습', RIV.x, 80, '#fff', 22, 'left', 900);
        c.save(); rr(c, RIV.x, RIV.y, RIV.w, RIV.h, 16); c.clip(); c.translate(RIV.x, RIV.y);
        c.fillStyle = '#6fa553'; c.fillRect(0, 0, RIV.w, RIV.h);
        c.fillStyle = '#3f8fe0'; c.beginPath(); c.moveTo(0, 170); c.bezierCurveTo(160, 140, 300, 260, RIV.w, 220); c.lineTo(RIV.w, 360); c.bezierCurveTo(300, 400, 160, 290, 0, 320); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; for (var f = 0; f < 10; f++) { var u = (T * .25 + f / 10) % 1, fx = u * RIV.w, fy = 245 + Math.sin(u * 6 + f) * 26 + (u > .5 ? 20 : 0); c.beginPath(); c.moveTo(fx - 10, fy); c.lineTo(fx + 10, fy); c.stroke(); }
        arrowL(c, 360, 450, 480, 450, 'rgba(255,255,255,.8)', 4); txt(c, '물이 흐르는 방향', 420, 484, 'rgba(255,255,255,.85)', 17, 'center', 800);
        if (S.r) { var r = S.r, mv = Math.min(r.t, 4) * 150, spread = 18 + r.t * 34, a = Math.max(0, .85 - r.t * .22); if (a > 0) { var g = c.createRadialGradient(r.x + mv, 250, 2, r.x + mv, 250, spread); g.addColorStop(0, 'rgba(120,80,20,' + a + ')'); g.addColorStop(1, 'rgba(120,80,20,0)'); c.fillStyle = g; c.beginPath(); c.ellipse(r.x + mv, 255, spread * 1.6, spread * .7, 0, 0, TAU); c.fill(); } }
        c.restore();
        /* ---- 땅속 (잘라 본 모습) ---- */
        txt(c, '땅속 · 잘라 본 모습', GND.x, 80, '#fff', 22, 'left', 900);
        c.save(); rr(c, GND.x, GND.y, GND.w, GND.h, 16); c.clip(); c.translate(GND.x, GND.y);
        c.fillStyle = '#8fb8de'; c.fillRect(0, 0, GND.w, 110); c.fillStyle = '#c69a62'; c.fillRect(0, 110, GND.w, GND.h - 110);
        c.fillStyle = '#6fae55'; c.fillRect(0, 104, GND.w, 10);
        for (var q = 0; q < 160; q++) { c.fillStyle = 'rgba(225,190,140,.75)'; c.beginPath(); c.arc(((Math.abs(Math.sin(q*12.9898+4.1)*43758.5453)%1)*GND.w), 120 + ((Math.abs(Math.sin(q*78.233+1.3)*24634.6345)%1)*390), 3 + (q % 3), 0, TAU); c.fill(); }
        c.fillStyle = 'rgba(50,120,215,.5)'; c.fillRect(0, GWT, GND.w, GND.h - GWT);
        c.strokeStyle = 'rgba(140,210,255,.95)'; c.lineWidth = 3; c.setLineDash([12, 8]); c.beginPath(); c.moveTo(0, GWT); c.lineTo(GND.w, GWT); c.stroke(); c.setLineDash([]); txt(c, '지하수면', 12, GWT - 8, '#9fe0ff', 16, 'left', 800);
        /* 우물 */
        c.fillStyle = 'rgba(180,190,200,.9)'; c.fillRect(WELLX - 7, 60, 14, 380); c.fillStyle = '#6b7280'; rr(c, WELLX - 26, 54, 52, 24, 6); c.fill(); txt(c, '우물', WELLX, 46, '#fff', 18, 'center', 900);
        if (S.g) { var gg = S.g, d = Math.min(1, gg.t / 5), y = 112 + d * (GWT - 112 + 20), sp = 16 + gg.t * 4, side = gg.t > 5 ? Math.min(1, (gg.t - 5) / 6) : 0;
          c.fillStyle = 'rgba(120,80,20,.65)'; c.beginPath(); c.ellipse(gg.x, (112 + y) / 2, sp * .6, (y - 112) / 2 + 10, 0, 0, TAU); c.fill();
          if (gg.t > 5) { var tx = gg.x + (WELLX - gg.x) * side; c.beginPath(); c.moveTo(gg.x - 20, GWT + 6); c.quadraticCurveTo((gg.x + tx) / 2, GWT + 60, tx + (tx > gg.x ? 20 : -20), GWT + 30); c.quadraticCurveTo((gg.x + tx) / 2, GWT + 10, gg.x + 20, GWT + 6); c.closePath(); c.fill(); }
          if (gg.t > 11) tagBox(c, '우물물 오염', WELLX, 140, '#ff8a80', 18); }
        c.restore();
        c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2; rr(c, RIV.x, RIV.y, RIV.w, RIV.h, 16); c.stroke(); rr(c, GND.x, GND.y, GND.w, GND.h, 16); c.stroke();
        /* 시계 */
        if (S.r) txt(c, S.r.t > 3.5 ? '몇 주 만에 흘러가 옅어졌어요' : '흐른 시간 ' + clockText(S.r.t), RIV.x + 14, RIV.y + 34, '#ffd60a', 22, 'left', 900);
        if (S.g) txt(c, '흐른 시간 ' + clockText(S.g.t), GND.x + 14, GND.y + 34, '#ffd60a', 22, 'left', 900);
        /* 오염 물질 통 */
        var cx2 = S.drag ? S.dx : CAN.x, cy2 = S.drag ? S.dy : CAN.y;
        c.fillStyle = '#7c5a2a'; rr(c, cx2 - 30, cy2 - 38, 60, 70, 10); c.fill(); c.fillStyle = '#d6a24a'; c.fillRect(cx2 - 30, cy2 - 14, 60, 18); txt(c, '오염 물질', cx2, cy2 + 1, '#2a1a05', 14, 'center', 900);
        if (!S.drag) txt(c, '통을 끌어 하천이나 땅 위에 놓아요', cx2 - 60, cy2 + 6, '#ffd60a', 19, 'right', 800);
        chip(c, { x: 910, y: 658, w: 190, h: 56 }, S.fast ? '빨리 감기 ×3 켬' : '빨리 감기 ×3', S.fast, 19);
        txt(c, '시간은 빨리 감기(예시) · 퍼지는 모양은 모형', 20, H - 12, 'rgba(255,255,255,.55)', 16, 'left', 700);
      }
    };
    return core;
  }

  window.OC2 = { createUses: createUses, createFresh: createFresh, createWell: createWell, createSpill: createSpill, village: village, building: building, icon: icon, NAMES: NAMES, IDS: IDS, PLACES: PLACES, USE: USE,
    wellModel: wellModel, WM: WM, RAIN: RAIN, SURF: SURF };
})();
