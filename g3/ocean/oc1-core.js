/* 수권과 해수의 순환 1차시 「수권의 분포」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   OC1.createDish   : 겉보기에 같은 두 컵의 물을 증발 접시에 붓고 데우면 무엇이 남을까 (도입)
   OC1.createSort   : 물 카드 분류 — 기준(상태·맛·있는 곳)을 골라 다섯 가지 물 카드를 상자에 끌어 넣고 [확인하기]
   OC1.createDrops  : 지구의 물 1만 방울 — 경계선을 끌어 해수·빙하·지하수·하천과 호수로 나눠 예상 → [정답 보기]
   OC1.createGround : 땅속 돋보기 — 돋보기를 끌어 땅 위의 물, 흙 속, 지하수, 암석 틈을 들여다보기
   OC1.section      : 바다·빙하·하천·호수·지하수가 함께 보이는 단면 그림 (개념 장면이 같이 씀)
   OC1.icon         : 다섯 가지 물 그림
   과학 약속
   - 수권: 해수, 빙하, 지하수, 하천수, 호수 등 지구에 분포하는 물. 빙하(고체)와 지하수(땅속)도 수권.
   - 비율(지도서 자료, 국토교통부 2012): 해수 97.47 %, 빙하 1.76 %, 지하수 0.76 %, 하천수와 호수 0.01 %
     → 1만 방울: 9747 · 176 · 76 · 1 (합 10000). 담수 253방울 = 빙하 176 · 지하수 76 · 하천·호수 1 (약 70 % · 30 % · 0.4 %)
     해수 비율에는 짠 호수·짠 지하수도 들어 있다(지도서 해설) → 화면에 밝힘. 「담수는 대부분 짠맛이 나지 않는다」.
   - 지하수는 동굴 속 강이 아니라 흙 알갱이 사이·암석의 작은 틈을 채운 물이며 아주 느리게 움직인다(움직임은 과장해 그림).
   - 바닷물을 증발시키면 녹아 있던 염류가 흰 가루로 남는다. 강물은 거의 남지 않는다(아주 적은 양은 보이지 않을 만큼).
     실제로 맛보지 않는다. 증발 시간은 빠르게(과장).
   - 결과·정답·비율은 조작하고 [확인하기]·[정답 보기]를 누른 뒤에만 보인다. 색만으로 구분하지 않고 이름을 함께 쓴다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2, W = 1120, H = 760;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 22; c.fillStyle = bg || 'rgba(12,14,20,.85)'; rr(c, x - w / 2, y - px * 1.05, w, px * 1.55, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ease(u) { u = cl(u, 0, 1); return u * u * (3 - 2 * u); }
  function inB(b, x, y) { return b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function btn(c, b, s, hot) {
    c.fillStyle = hot ? '#0A84FF' : 'rgba(255,255,255,.12)'; rr(c, b.x, b.y, b.w, b.h, 14); c.fill();
    if (!hot) { c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2; rr(c, b.x, b.y, b.w, b.h, 14); c.stroke(); }
    txt(c, s, b.x + b.w / 2, b.y + b.h / 2 + 9, '#fff', 25, 'center', 800);
  }

  /* ---------- 다섯 가지 물 그림 (카드·게임·정리가 같이 씀) ---------- */
  var NAMES = { sea: '해수', ice: '빙하', ground: '지하수', river: '하천수', lake: '호수' };
  function icon(c, id, x, y, s, t) {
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

  /* ---------- 단면 그림: 바다 · 빙하 · 하천 · 호수 · 지하수 (개념 장면·땅속 돋보기가 같이 씀) ----------
     o: {show: {sea, ice, river, lake, ground} 이름표, wt: 지하수면 높이} · 크기 W×H 안에 그림 */
  function surfY(x) { /* 땅 표면 높이 (왼쪽 바다 → 오른쪽 높은 산) */
    if (x < 250) return 300 + (250 - x) * .0;
    return 300 - Math.max(0, x - 250) * .12 - Math.max(0, x - 820) * .55 + Math.sin(x * .02) * 6;
  }
  function section(c, Wd, Hd, t, o) {
    o = o || {}; var sh = o.show || {};
    var sk = c.createLinearGradient(0, 0, 0, 300); sk.addColorStop(0, '#2a4e7a'); sk.addColorStop(1, '#9cc6e8'); c.fillStyle = sk; c.fillRect(0, 0, Wd, Hd);
    /* 구름 */
    c.fillStyle = 'rgba(255,255,255,.85)'; [[180, 70], [520, 50], [860, 80]].forEach(function (p, i) { var x = p[0] + Math.sin(t * .2 + i) * 14; c.beginPath(); c.ellipse(x, p[1], 54, 18, 0, 0, TAU); c.ellipse(x - 30, p[1] + 6, 30, 14, 0, 0, TAU); c.ellipse(x + 34, p[1] + 6, 34, 14, 0, 0, TAU); c.fill(); });
    /* 땅 층: 흙(지하수면 위) · 지하수가 찬 층 · 암석 */
    var wt = o.wt || 430;
    c.beginPath(); c.moveTo(0, Hd); for (var x = 0; x <= Wd; x += 8) c.lineTo(x, x < 250 ? 470 : surfY(x)); c.lineTo(Wd, Hd); c.closePath();
    var soil = c.createLinearGradient(0, 250, 0, Hd); soil.addColorStop(0, '#c69a62'); soil.addColorStop(1, '#a8794a'); c.fillStyle = soil; c.fill();
    /* 지하수 층 (흙 알갱이 사이 틈이 물로 참) */
    c.save(); c.beginPath(); c.moveTo(250, wt); c.lineTo(Wd, wt - 40); c.lineTo(Wd, 600); c.lineTo(250, 600); c.closePath(); c.clip();
    c.fillStyle = '#7d6a55'; c.fillRect(0, 0, Wd, Hd); c.fillStyle = 'rgba(60,140,230,.45)'; c.fillRect(0, 0, Wd, Hd);
    for (var k = 0; k < 170; k++) { var gx = 250 + ((Math.abs(Math.sin(k*12.9898+4.1)*43758.5453)%1)*(Wd - 250)), gy = wt - 40 + ((Math.abs(Math.sin(k*78.233+1.3)*24634.6345)%1)*200); c.fillStyle = 'rgba(205,170,120,.75)'; c.beginPath(); c.arc(gx, gy, 4 + (k % 3), 0, TAU); c.fill(); }
    c.restore();
    /* 지하수면 */
    c.strokeStyle = 'rgba(140,210,255,.95)'; c.lineWidth = 3; c.setLineDash([12, 8]); c.beginPath(); c.moveTo(250, wt); c.lineTo(Wd, wt - 40); c.stroke(); c.setLineDash([]);
    /* 암석 */
    c.fillStyle = '#5b5550'; c.beginPath(); c.moveTo(0, 600); for (var xr = 0; xr <= Wd; xr += 40) c.lineTo(xr, 600 + Math.sin(xr * .05) * 6); c.lineTo(Wd, Hd); c.lineTo(0, Hd); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(80,160,240,.8)'; c.lineWidth = 3; [[300, 620, 340, 700], [520, 615, 500, 690], [700, 625, 760, 710], [900, 612, 880, 680]].forEach(function (s) { c.beginPath(); c.moveTo(s[0], s[1]); c.lineTo((s[0] + s[2]) / 2 + 8, (s[1] + s[3]) / 2); c.lineTo(s[2], s[3]); c.stroke(); });
    /* 바다 (왼쪽) */
    var sg = c.createLinearGradient(0, 300, 0, 470); sg.addColorStop(0, '#3a86d6'); sg.addColorStop(1, '#173f73'); c.fillStyle = sg;
    c.beginPath(); c.moveTo(0, 300); for (var xs = 0; xs <= 256; xs += 4) c.lineTo(xs, 300 + Math.sin(xs * .08 + t * 1.6) * 3); c.lineTo(256, 300); c.lineTo(250, 470); c.lineTo(0, 470); c.closePath(); c.fill();
    c.fillStyle = '#b78f5b'; c.beginPath(); c.moveTo(250, 470); c.lineTo(250, 300); c.lineTo(300, surfY(300)); c.lineTo(300, 470); c.closePath(); c.fill();
    /* 풀 */
    c.strokeStyle = '#6fae55'; c.lineWidth = 8; c.beginPath(); for (var xg = 252; xg <= Wd; xg += 8) { if (xg === 252) c.moveTo(xg, surfY(xg)); else c.lineTo(xg, surfY(xg)); } c.stroke();
    /* 호수 */
    var lx = 470, ly = surfY(470); c.fillStyle = '#3a86d6'; c.beginPath(); c.ellipse(lx, ly + 4, 70, 22, 0, 0, Math.PI); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(lx - 40 + Math.sin(t) * 4, ly + 8, 24, 3);
    /* 하천: 산에서 바다 쪽으로 흘러내림 */
    c.strokeStyle = '#3f8fe0'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath();
    for (var xv = 1000; xv >= 300; xv -= 10) { var yv = surfY(xv) + 4; if (xv === 1000) c.moveTo(xv, yv); else c.lineTo(xv, yv); } c.stroke();
    c.fillStyle = 'rgba(255,255,255,.7)'; for (var f = 0; f < 6; f++) { var uu = ((t * .12 + f / 6) % 1), xf = 1000 - uu * 700; c.fillRect(xf - 6, surfY(xf) + 1, 12, 3); }
    /* 빙하: 높은 산 꼭대기 */
    c.fillStyle = '#6a6460'; c.beginPath(); c.moveTo(860, surfY(860)); c.lineTo(1000, 150); c.lineTo(1080, 120); c.lineTo(Wd, 160); c.lineTo(Wd, surfY(Wd)); c.closePath(); c.fill();
    c.fillStyle = '#f2faff'; c.beginPath(); c.moveTo(950, 205); c.lineTo(1000, 150); c.lineTo(1080, 120); c.lineTo(Wd, 160); c.lineTo(Wd, 230); c.quadraticCurveTo(1060, 210, 1010, 250); c.quadraticCurveTo(985, 225, 950, 205); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(160,200,230,.9)'; c.lineWidth = 2; c.stroke();
    /* 이름표 */
    if (sh.sea) tagBox(c, '해수 (바다)', 128, 360, '#cfe8ff', 22);
    if (sh.ice) tagBox(c, '빙하 (얼음)', 1030, 104, '#ffffff', 22);
    if (sh.river) tagBox(c, '하천수', 700, surfY(700) - 22, '#bfe3ff', 22);
    if (sh.lake) tagBox(c, '호수', lx, ly - 22, '#bfe3ff', 22);
    if (sh.ground) { tagBox(c, '지하수 (땅속 틈의 물)', 700, wt + 70, '#9fe0ff', 22); tagBox(c, '지하수면', 330, wt - 14, '#9fe0ff', 17); }
  }

  /* =====================================================================
     도입 · 증발 접시 : 컵 A·B를 끌어 접시에 붓고 [가열]하면 무엇이 남을까
     ===================================================================== */
  function createDish() {
    var CUPS = [{ id: 'A', salt: true, home: { x: 200, y: 200 } }, { id: 'B', salt: false, home: { x: 420, y: 200 } }];
    var DISH = [{ x: 330, y: 560 }, { x: 790, y: 560 }];
    var S, logs = [], T = 0, nseen = 0, seen = {};
    function reset() { S = { put: [null, null], at: [0, 0], heat: [false, false], dry: [0, 0], drag: null, dx: 0, dy: 0, used: {} }; }
    reset();
    var HB = [{ x: 240, y: 670, w: 180, h: 60 }, { x: 700, y: 670, w: 180, h: 60 }];
    function cupAt(x, y) { for (var i = 0; i < 2; i++) { var h = CUPS[i].home; if (!S.used[CUPS[i].id] && x > h.x - 70 && x < h.x + 70 && y > h.y - 90 && y < h.y + 80) return i; } return -1; }
    function dishAt(x, y) { for (var i = 0; i < 2; i++) if (Math.abs(x - DISH[i].x) < 170 && Math.abs(y - DISH[i].y) < 150) return i; return -1; }
    function cup(c, x, y, lab, full) {
      c.save(); c.translate(x, y);
      c.fillStyle = 'rgba(210,235,255,.18)'; c.beginPath(); c.moveTo(-50, -70); c.lineTo(50, -70); c.lineTo(40, 70); c.lineTo(-40, 70); c.closePath(); c.fill();
      if (full) { c.fillStyle = 'rgba(150,200,240,.55)'; c.beginPath(); c.moveTo(-46, -30); c.lineTo(46, -30); c.lineTo(40, 66); c.lineTo(-40, 66); c.closePath(); c.fill(); }
      c.strokeStyle = 'rgba(235,245,255,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(-50, -70); c.lineTo(-40, 70); c.lineTo(40, 70); c.lineTo(50, -70); c.stroke();
      txt(c, '컵 ' + lab, 0, 112, '#fff', 28, 'center', 900); c.restore();
    }
    function dish(c, i) {
      var d = DISH[i], x = d.x, y = d.y;
      /* 가열 장치(전기 가열판) */
      c.fillStyle = '#3a3d44'; rr(c, x - 150, y + 30, 300, 50, 10); c.fill(); c.fillStyle = S.heat[i] ? '#ff6b3a' : '#5a5f69'; rr(c, x - 120, y + 26, 240, 10, 5); c.fill();
      if (S.heat[i] && S.put[i] !== null && S.dry[i] < 1) { c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; for (var k = 0; k < 4; k++) { var u = (T * .7 + k / 4) % 1; c.globalAlpha = 1 - u; c.beginPath(); c.moveTo(x - 60 + k * 40, y - 20 - u * 90); c.quadraticCurveTo(x - 50 + k * 40, y - 40 - u * 90, x - 60 + k * 40, y - 60 - u * 90); c.stroke(); } c.globalAlpha = 1; }
      /* 증발 접시 */
      c.fillStyle = '#aab4c0'; c.beginPath(); c.ellipse(x, y, 130, 30, 0, 0, Math.PI); c.lineTo(x - 130, y); c.fill();
      c.beginPath(); c.ellipse(x, y, 130, 14, 0, 0, TAU); c.fillStyle = '#7f8b99'; c.fill(); c.strokeStyle = '#d5dbe2'; c.lineWidth = 2; c.stroke();
      if (S.put[i] !== null) {
        var lv = Math.min(1, S.at[i] / .6) * (1 - S.dry[i]);
        if (lv > .02) { c.fillStyle = 'rgba(120,180,235,' + (.35 + .4 * lv) + ')'; c.beginPath(); c.ellipse(x, y + 2, 110 * Math.sqrt(lv), 10 * Math.sqrt(lv), 0, 0, TAU); c.fill(); }
        if (CUPS[S.put[i]].salt && S.dry[i] > .35) { var a = cl((S.dry[i] - .35) / .5, 0, 1); for (var q = 0; q < 90; q++) { var r = 104 * Math.sqrt((q * 37 % 90) / 90), an = q * 2.4; c.fillStyle = 'rgba(255,255,255,' + a + ')'; c.fillRect(x + Math.cos(an) * r - 2.5, y + 1 + Math.sin(an) * r * .1 - 2.5, 5, 5); }
          if (S.dry[i] >= 1) tagBox(c, '흰 가루가 남음', x, y - 46, '#ffffff', 22); }
        else if (S.dry[i] >= 1) tagBox(c, '거의 남지 않음', x, y - 46, '#c8d2dc', 22);
      }
      txt(c, '접시 ' + (i + 1), x, y + 120, 'rgba(255,255,255,.8)', 22, 'center', 800);
      if (S.put[i] !== null && !S.heat[i]) btn(c, HB[i], '가열하기', true);
    }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: nseen }; },
      step: function (dt) { T += dt; for (var i = 0; i < 2; i++) { if (S.put[i] !== null) S.at[i] += dt; if (S.heat[i] && S.dry[i] < 1) { S.dry[i] = Math.min(1, S.dry[i] + dt / 5); if (S.dry[i] >= 1) { var cu = CUPS[S.put[i]]; logs.push('<b>컵 ' + cu.id + '</b>의 물을 다 증발시켰어요 → 접시에 ' + (cu.salt ? '<b>흰 가루가 남았어요</b>.' : '<b>거의 아무것도 남지 않았어요</b>.')); if (!seen[cu.id]) { seen[cu.id] = 1; nseen++; if (nseen === 2) logs.push('두 컵을 모두 해 봤어요. 어느 컵이 바닷물일지 기록을 비교해 봐요.'); } } } } },
      down: function (x, y) {
        for (var i = 0; i < 2; i++) if (S.put[i] !== null && !S.heat[i] && inB(HB[i], x, y)) { S.heat[i] = true; return true; }
        var k = cupAt(x, y); if (k < 0) return false; S.drag = k; S.dx = x; S.dy = y; return true;
      },
      move: function (x, y) { if (S.drag === null) return; S.dx = x; S.dy = y; },
      up: function () {
        if (S.drag === null) return; var k = S.drag, d = dishAt(S.dx, S.dy); S.drag = null;
        if (d < 0 || S.put[d] !== null) return; S.put[d] = k; S.at[d] = 0; S.used[CUPS[k].id] = 1;
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        txt(c, '두 컵 모두 맑고 냄새도 없어요. 맛은 보지 않아요.', 20, 40, '#c8d2dc', 22, 'left', 800);
        txt(c, '컵을 끌어 접시에 붓고 [가열하기]', W - 20, 40, '#ffd60a', 22, 'right', 800);
        CUPS.forEach(function (cu, i) { cup(c, cu.home.x, cu.home.y, cu.id, !S.used[cu.id] && S.drag !== i); });
        DISH.forEach(function (d, i) { dish(c, i); });
        if (S.drag !== null) { cup(c, S.dx, S.dy - 40, CUPS[S.drag].id, true); var d = dishAt(S.dx, S.dy); if (d >= 0 && S.put[d] === null) { c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.setLineDash([10, 8]); rr(c, DISH[d].x - 160, DISH[d].y - 60, 320, 150, 14); c.stroke(); c.setLineDash([]); } }
        txt(c, '증발 시간은 실제보다 훨씬 빠르게 보여 줘요', W - 20, H - 16, 'rgba(255,255,255,.6)', 18, 'right', 700);
      }
    };
    return core;
  }

  /* =====================================================================
     물 카드 분류 : 기준 탭 → 카드를 상자에 끌어 넣기 → [확인하기]
     ===================================================================== */
  function createSort() {
    var IDS = ['sea', 'ice', 'ground', 'river', 'lake'];
    var CRIT = [
      { id: 'state', name: '상태', q: '물의 상태는?', box: ['액체', '고체'], a: { sea: 0, ice: 1, ground: 0, river: 0, lake: 0 } },
      { id: 'salt', name: '맛', q: '짠맛이 날까?', box: ['짠맛이 난다', '짠맛이 거의 나지 않는다'], a: { sea: 0, ice: 1, ground: 1, river: 1, lake: 1 } },
      { id: 'where', name: '있는 곳', q: '어디에 있을까?', box: ['바다', '육지의 땅 위', '땅속'], a: { sea: 0, ice: 1, ground: 2, river: 1, lake: 1 } }
    ];
    var TABS = CRIT.map(function (k, i) { return { x: 20 + i * 190, y: 18, w: 176, h: 56 }; });
    var CHK = { x: 900, y: 18, w: 200, h: 56 };
    var S, logs = [], done = {}, ndone = 0, T = 0;
    function home(i) { return { x: 112 + i * 224, y: 168 }; }
    function boxes() { var k = CRIT[S.k], n = k.box.length, gw = 1080, w = (gw - (n - 1) * 20) / n; return k.box.map(function (s, i) { return { x: 20 + i * (w + 20), y: 268, w: w, h: 470 }; }); }
    function reset(keepK) { var kk = S ? S.k : 0; S = { k: keepK ? kk : kk, at: {}, drag: null, dx: 0, dy: 0, judged: false, res: {} }; }
    reset();
    function slot(bi, id) { /* 상자 안 자리 */ var B = boxes()[bi], list = IDS.filter(function (q) { return S.at[q] === bi; }), j = list.indexOf(id), per = Math.max(1, Math.floor((B.w - 20) / 150)); return { x: B.x + 85 + (j % per) * 150, y: B.y + 120 + Math.floor(j / per) * 130 }; }
    function pos(id) { if (S.drag === id) return { x: S.dx, y: S.dy }; if (S.at[id] !== undefined) return slot(S.at[id], id); return home(IDS.indexOf(id)); }
    function cardAt(x, y) { for (var i = IDS.length - 1; i >= 0; i--) { var p = pos(IDS[i]); if (Math.abs(x - p.x) < 70 && Math.abs(y - p.y) < 62) return IDS[i]; } return null; }
    function boxAt(x, y) { var B = boxes(); for (var i = 0; i < B.length; i++) if (inB(B[i], x, y)) return i; return -1; }
    function card(c, id, p, mark) {
      c.save(); c.fillStyle = 'rgba(20,26,36,.95)'; rr(c, p.x - 68, p.y - 60, 136, 122, 14); c.fill(); c.strokeStyle = S.drag === id ? '#ffd60a' : 'rgba(255,255,255,.35)'; c.lineWidth = 2.5; rr(c, p.x - 68, p.y - 60, 136, 122, 14); c.stroke();
      icon(c, id, p.x, p.y - 12, .92, T); txt(c, NAMES[id], p.x, p.y + 52, '#fff', 24, 'center', 900);
      if (mark === 'ok') { c.fillStyle = '#30d158'; c.beginPath(); c.arc(p.x + 58, p.y - 52, 17, 0, TAU); c.fill(); txt(c, '✓', p.x + 58, p.y - 44, '#000', 22, 'center', 900); }
      if (mark === 'no') { c.fillStyle = '#ff6b6b'; c.beginPath(); c.arc(p.x + 58, p.y - 52, 17, 0, TAU); c.fill(); txt(c, '✗', p.x + 58, p.y - 44, '#000', 22, 'center', 900); }
      c.restore();
    }
    function judge() {
      var k = CRIT[S.k], bad = [];
      IDS.forEach(function (id) { var ok = S.at[id] === k.a[id]; S.res[id] = ok ? 'ok' : 'no'; if (!ok) bad.push(NAMES[id]); });
      S.judged = true;
      if (bad.length) { logs.push('기준 「' + k.name + '」: ' + bad.join('·') + ' 카드가 다른 상자에 있어요. ✗ 카드를 다시 옮겨 [확인하기]를 눌러요.'); return; }
      var parts = k.box.map(function (b, i) { return '<b>' + b + '</b> ' + IDS.filter(function (id) { return k.a[id] === i; }).map(function (id) { return NAMES[id]; }).join('·'); });
      logs.push('기준 「' + k.name + '」 ✓ ' + parts.join(' / ') + (k.id === 'salt' ? ' <span style="opacity:.75">(바다보다 짠 호수·짠 지하수도 일부 있어요)</span>' : ''));
      if (!done[k.id]) { done[k.id] = 1; ndone++; if (ndone === 3) logs.push('세 기준을 모두 해 봤어요. 기준마다 묶음이 어떻게 달라졌는지 비교해 봐요.'); }
    }
    var core = {
      reset: function () { S = null; reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: ndone }; },
      step: function (dt) { T += dt; },
      down: function (x, y) {
        for (var i = 0; i < TABS.length; i++) if (inB(TABS[i], x, y)) { if (S.k !== i) { S.k = i; S.at = {}; S.judged = false; S.res = {}; } return true; }
        var all = IDS.every(function (id) { return S.at[id] !== undefined; });
        if (all && inB(CHK, x, y)) { judge(); return true; }
        var id = cardAt(x, y); if (!id) return false; S.drag = id; S.dx = x; S.dy = y; return true;
      },
      move: function (x, y) { if (S.drag === null) return; S.dx = x; S.dy = y; },
      up: function () {
        if (S.drag === null) return; var id = S.drag, b = boxAt(S.dx, S.dy); S.drag = null;
        if (b < 0) delete S.at[id]; else S.at[id] = b; delete S.res[id];
        if (S.judged) S.judged = IDS.some(function (q) { return S.res[q]; });
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        TABS.forEach(function (b, i) { var on = S.k === i; c.fillStyle = on ? '#ffd60a' : 'rgba(255,255,255,.1)'; rr(c, b.x, b.y, b.w, b.h, 14); c.fill(); txt(c, '기준: ' + CRIT[i].name, b.x + b.w / 2, b.y + 37, on ? '#000' : '#fff', 23, 'center', 900); });
        var all = IDS.every(function (id) { return S.at[id] !== undefined; });
        if (all) btn(c, CHK, '확인하기', true); else txt(c, '카드를 모두 상자에 넣어요', W - 20, 54, 'rgba(255,255,255,.7)', 20, 'right', 700);
        var k = CRIT[S.k];
        boxes().forEach(function (B, i) { c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, B.x, B.y, B.w, B.h, 18); c.fill(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.setLineDash([12, 8]); rr(c, B.x, B.y, B.w, B.h, 18); c.stroke(); c.setLineDash([]);
          txt(c, k.box[i], B.x + B.w / 2, B.y + 44, '#ffd60a', 27, 'center', 900); });
        txt(c, k.q, 20, 112, '#fff', 26, 'left', 900);
        IDS.forEach(function (id) { if (S.drag !== id) card(c, id, pos(id), S.res[id]); });
        if (S.drag) card(c, S.drag, pos(S.drag));
      }
    };
    return core;
  }

  /* =====================================================================
     지구의 물 1만 방울 : 경계 손잡이 3개를 끌어 나누기 → [정답 보기] → [담수만 크게 보기]
     ===================================================================== */
  var CAT = [
    { id: 'sea', name: '해수', col: '#2f6fd0', ink: '#cfe3ff', real: 9747 },
    { id: 'ice', name: '빙하', col: '#e6f3ff', ink: '#ffffff', real: 176 },
    { id: 'ground', name: '지하수', col: '#b07a3f', ink: '#f0c890', real: 76 },
    { id: 'lake', name: '하천·호수', col: '#2fd0c0', ink: '#9ff5ea', real: 1 }
  ];
  function createDrops() {
    var GX = 30, GY = 96, CS = 6.2, N = 100;                 /* 100×100 = 1만 방울, 한 칸 6.2 */
    var REAL = [9747, 9923, 9999];                             /* 경계(누적) */
    var RB = { x: 720, y: 600, w: 370, h: 62 }, FB = { x: 720, y: 676, w: 370, h: 62 };
    var S, logs = [], nrev = 0, T = 0;
    function reset() { S = { b: [2500, 5000, 7500], drag: -1, moved: false, rev: 0, revT: 0, from: null, fresh: false }; }
    reset();
    function cur() { if (!S.rev) return S.b; var u = ease(S.revT / 1.6); return S.from.map(function (v, i) { return Math.round(v + (REAL[i] - v) * u); }); }
    function counts(b) { return [b[0], b[1] - b[0], b[2] - b[1], 10000 - b[2]]; }
    function cellXY(i) { return [GX + (i % N) * CS, GY + Math.floor(i / N) * CS]; }
    function idxAt(x, y) { var col = cl(Math.floor((x - GX) / CS), 0, N - 1), row = cl(Math.floor((y - GY) / CS), 0, N - 1); return row * N + col + ((x - GX) / CS - col > .5 ? 1 : 0); }
    function handleXY(v) { var row = Math.floor(v / N), col = v % N; return [GX + col * CS, GY + row * CS + CS / 2]; }
    function drawGrid(c, b) {
      var cuts = [0, b[0], b[1], b[2], 10000];
      for (var k = 0; k < 4; k++) {
        c.fillStyle = CAT[k].col; c.beginPath();
        for (var i = cuts[k]; i < cuts[k + 1]; i++) { var p = cellXY(i); c.rect(p[0] + .6, p[1] + .6, CS - 1.2, CS - 1.2); }
        c.fill();
      }
    }
    function drawFresh(c) {
      /* 담수 253방울을 23×11 칸으로 크게 */
      var X0 = 40, Y0 = 150, cs = 27, cols = 23, cut = [176, 252, 253], k = 0;
      txt(c, '담수 253방울만 크게 봤어요 (1만 방울 중)', X0, 120, '#fff', 26, 'left', 900);
      for (var i = 0; i < 253; i++) { k = i < 176 ? 1 : i < 252 ? 2 : 3; var x = X0 + (i % cols) * cs, y = Y0 + Math.floor(i / cols) * cs; c.fillStyle = CAT[k].col; c.beginPath(); c.arc(x + cs / 2, y + cs / 2, cs / 2 - 2, 0, TAU); c.fill(); }
      var lx = X0 + (252 % cols) * cs + cs / 2, ly = Y0 + Math.floor(252 / cols) * cs + cs / 2;
      c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.beginPath(); c.arc(lx, ly, cs * .9 + Math.sin(T * 4) * 2, 0, TAU); c.stroke();
      tagBox(c, '하천·호수 1방울', lx - 40, ly + 56, '#9ff5ea', 20);
      var rows = [['빙하', 176, '약 70 %', 1], ['지하수', 76, '약 30 %', 2], ['하천·호수', 1, '약 0.4 %', 3]];
      rows.forEach(function (r, j) { var y = 556 + j * 52; c.fillStyle = CAT[r[3]].col; rr(c, X0, y - 26, 30, 30, 6); c.fill(); txt(c, r[0], X0 + 44, y - 2, '#fff', 25, 'left', 800); txt(c, r[1] + '방울', X0 + 230, y - 2, '#fff', 25, 'left', 800); txt(c, '담수의 ' + r[2], X0 + 380, y - 2, '#ffd60a', 25, 'left', 900); });
    }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: nrev }; },
      step: function (dt) { T += dt; if (S.rev && S.revT < 1.6) S.revT = Math.min(1.6, S.revT + dt); },
      down: function (x, y) {
        if (!S.rev && S.moved && inB(RB, x, y)) { S.rev = 1; S.revT = 0; S.from = S.b.slice(); nrev++;
          var g = counts(S.b), r = counts(REAL);
          logs.push('내 예상 → 실제 (1만 방울 중): ' + CAT.map(function (k, i) { return k.name + ' ' + g[i] + ' → <b>' + r[i] + '</b>'; }).join(' · '));
          logs.push('하천·호수는 1만 방울 중 <b>1방울</b>뿐이에요. 담수는 모두 253방울이에요.'); return true; }
        if (S.rev && S.revT >= 1.6 && inB(FB, x, y)) { S.fresh = !S.fresh; return true; }
        if (S.rev) return false;
        if (x < GX - 10 || x > GX + N * CS + 10 || y < GY - 10 || y > GY + N * CS + 10) return false;
        var v = idxAt(x, y), best = -1, bd = 1e9;
        for (var i = 0; i < 3; i++) { var h = handleXY(S.b[i]), d = Math.hypot(h[0] - x, h[1] - y); if (d < bd - 1 || (Math.abs(d - bd) <= 1 && v >= S.b[i])) { bd = Math.min(bd, d); best = i; } }
        if (bd > 60) { var di = 1e9; for (var j = 0; j < 3; j++) { var dd = Math.abs(S.b[j] - v); if (dd < di) { di = dd; best = j; } } }
        S.drag = best; core.move(x, y); return true;
      },
      move: function (x, y) {
        if (S.drag < 0) return; var v = cl(idxAt(x, y), 0, 10000), i = S.drag;
        var lo = i ? S.b[i - 1] : 0, hi = i < 2 ? S.b[i + 1] : 10000; S.b[i] = cl(v, lo, hi); S.moved = true;
      },
      up: function () { S.drag = -1; },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        if (S.fresh) { drawFresh(c); }
        else {
          txt(c, S.rev ? '지구의 물 1만 방울 · 실제 나눔' : '지구의 물 1만 방울을 네 가지로 나눠 예상해요', GX, 60, '#fff', 25, 'left', 900);
          var b = cur(); drawGrid(c, b);
          if (!S.rev) for (var i = 0; i < 3; i++) { var h = handleXY(S.b[i]); c.fillStyle = '#ffd60a'; c.fillRect(h[0] - 3, h[1] - 14, 6, 28); c.beginPath(); c.arc(h[0], h[1] - 22, 15, 0, TAU); c.fill(); c.strokeStyle = '#000'; c.lineWidth = 2; c.stroke(); txt(c, String(i + 1), h[0], h[1] - 15, '#000', 18, 'center', 900); }
          if (S.rev && S.revT >= 1.6) {
            var p = cellXY(9999), lx = p[0] + CS / 2, ly = p[1] + CS / 2;
            c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.beginPath(); c.arc(lx, ly, 12 + Math.sin(T * 4) * 2, 0, TAU); c.stroke();
            /* 돋보기: 맨 아래 줄 끝 확대 */
            var MX = 540, MY = 560, MR = 92; c.save(); c.beginPath(); c.arc(MX, MY, MR, 0, TAU); c.fillStyle = '#0d1520'; c.fill(); c.clip();
            for (var q = 9988; q < 10000; q++) { var k = q < 9923 ? 1 : q < 9999 ? 2 : 3, col = q % N - 88, rw = Math.floor(q / N) - 99; c.fillStyle = CAT[k].col; c.beginPath(); c.arc(MX - 66 + col * 13, MY + 10 + rw * 13, 5.6, 0, TAU); c.fill(); }
            for (var q2 = 9888; q2 < 9900; q2++) { var col2 = q2 % N - 88, k2 = q2 < 9747 ? 0 : q2 < 9923 ? 1 : 2; c.fillStyle = CAT[k2].col; c.beginPath(); c.arc(MX - 66 + col2 * 13, MY - 3, 5.6, 0, TAU); c.fill(); }
            c.restore(); c.strokeStyle = '#ffd60a'; c.lineWidth = 6; c.beginPath(); c.arc(MX, MY, MR, 0, TAU); c.stroke(); c.lineWidth = 3; c.beginPath(); c.moveTo(MX + 40, MY + 4); c.lineTo(lx - 10, ly - 4); c.stroke();
            tagBox(c, '하천·호수 1방울', MX, MY + MR + 30, '#9ff5ea', 20);
          }
        }
        /* 오른쪽 칸: 방울 수 (예상 중에는 내 예상, 정답 뒤에는 실제) */
        c.fillStyle = 'rgba(255,255,255,.06)'; rr(c, 712, 96, 390, 480, 16); c.fill();
        txt(c, S.rev ? '실제 (1만 방울 중)' : '내 예상 (1만 방울 중)', 732, 138, S.rev ? '#ffd60a' : '#fff', 24, 'left', 900);
        var cc = counts(cur());
        CAT.forEach(function (k, i) { var y = 196 + i * 92; c.fillStyle = k.col; rr(c, 732, y - 30, 40, 40, 8); c.fill(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.5; rr(c, 732, y - 30, 40, 40, 8); c.stroke();
          txt(c, k.name, 786, y - 2, '#fff', 25, 'left', 800); txt(c, cc[i] + '방울', 1086, y - 2, '#fff', 27, 'right', 900);
          if (S.rev && S.revT >= 1.6) txt(c, '약 ' + (k.real / 100).toFixed(2).replace(/0$/, '') + ' %', 1086, y + 26, 'rgba(255,255,255,.7)', 18, 'right', 700); });
        txt(c, '담수 = 빙하 + 지하수 + 하천·호수', 732, 560, 'rgba(255,255,255,.7)', 19, 'left', 700);
        if (!S.rev) { if (S.moved) btn(c, RB, '정답 보기', true); else txt(c, '노란 손잡이 ①②③을 끌어요', 905, 640, '#ffd60a', 22, 'center', 800); }
        else if (S.revT >= 1.6) btn(c, FB, S.fresh ? '1만 방울로 돌아가기' : '담수만 크게 보기', false);
        txt(c, '자료: 국토교통부(2012) · 해수에는 짠 호수·짠 지하수도 포함 · 방울 크기는 모형', 20, H - 10, 'rgba(255,255,255,.55)', 16, 'left', 700);
      }
    };
    return core;
  }

  /* =====================================================================
     땅속 돋보기 : 돋보기를 끌어 단면 여러 곳을 들여다보기
     ===================================================================== */
  function createGround() {
    var SW = 700, ZX = 905, ZY = 330, ZR = 180;
    var ZONES = {
      air: { name: '땅 위 공기', note: '물이 아니라 공기예요.' },
      sea: { name: '해수', note: '짠 바닷물이에요. 수권에서 가장 많아요.' },
      surf: { name: '하천수·호수', note: '땅 위를 흐르거나 고여 있는 물이에요. 우리가 가장 쉽게 쓰지만 양은 아주 적어요.' },
      dry: { name: '흙 (지하수면 위)', note: '흙 알갱이 사이 틈에 공기와 물이 섞여 있어요.' },
      wet: { name: '지하수', note: '흙 알갱이 사이 틈을 물이 <b>가득</b> 채우고 <b>아주 느리게</b> 움직여요. 땅속 동굴의 강이 아니에요.' },
      rock: { name: '암석 틈의 지하수', note: '단단한 암석의 갈라진 작은 틈에도 물이 차 있어요.' },
      ice: { name: '빙하', note: '고체인 얼음이지만 물이에요. 수권에 속해요.' }
    };
    var S, logs = [], seen = {}, nseen = 0, T = 0;
    function reset() { S = { lx: 600, ly: 150, drag: false, zone: null, hold: 0 }; }
    reset();
    var k = SW / W;   /* 단면을 왼쪽 700px 안에 줄여 그림 */
    function mtY(X) { /* 산 윤곽(단면 좌표) */ var s0 = surfY(860); if (X < 860) return surfY(X); if (X < 1000) return s0 + (150 - s0) * (X - 860) / 140; if (X < 1080) return 150 - 30 * (X - 1000) / 80; return 120 + 40 * (X - 1080) / 40; }
    function zoneAt(x, y) {
      var X = x / k, Y = (y - 60) / k;
      if (X < 250) { if (Y < 300) return 'air'; if (Y < 470) return 'sea'; return Y > 600 ? 'rock' : null; }
      var sy = surfY(X), my = mtY(X);
      if (Y < Math.min(sy, my) - 2) return 'air';
      if (X > 950 && Y < 232) return 'ice';
      if (X > 860 && Y < sy) return 'rock';
      if (Math.abs(X - 470) < 70 && Y < sy + 26) return 'surf';
      if (X > 300 && X < 1000 && Y < sy + 10) return 'surf';
      if (Y > 600) return 'rock';
      return Y > 430 - (X - 250) / (W - 250) * 40 ? 'wet' : 'dry';
    }
    function zoom(c, z) {
      c.save(); c.beginPath(); c.arc(ZX, ZY, ZR, 0, TAU); c.clip();
      c.fillStyle = '#0a121c'; c.fillRect(ZX - ZR, ZY - ZR, ZR * 2, ZR * 2);
      var i, gx, gy;
      if (!z) { txt(c, '돋보기를 끌어', ZX, ZY - 6, '#fff', 26, 'center', 800); txt(c, '단면 위에 놓아요', ZX, ZY + 28, '#fff', 26, 'center', 800); }
      else if (z === 'air') { c.fillStyle = '#5f8fbd'; c.fillRect(ZX - ZR, ZY - ZR, ZR * 2, ZR * 2); for (i = 0; i < 26; i++) { c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.arc(ZX - ZR + ((((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*(ZR * 2)+T * 60)%(ZR * 2))), ZY - ZR + ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*(ZR * 2)), 4, 0, TAU); c.fill(); } }
      else if (z === 'sea' || z === 'surf') { c.fillStyle = z === 'sea' ? '#1f5fa8' : '#2f86d8'; c.fillRect(ZX - ZR, ZY - ZR, ZR * 2, ZR * 2); for (i = 0; i < 40; i++) { c.fillStyle = 'rgba(190,225,255,.5)'; c.beginPath(); c.arc(ZX - ZR + ((i * 53 + T * 40 * (z === 'surf' ? 2 : .6)) % (ZR * 2)), ZY - ZR + (i * 37) % (ZR * 2), 3, 0, TAU); c.fill(); } }
      else if (z === 'ice') { c.fillStyle = '#e8f5ff'; c.fillRect(ZX - ZR, ZY - ZR, ZR * 2, ZR * 2); c.strokeStyle = 'rgba(150,190,220,.6)'; c.lineWidth = 2; for (i = 0; i < 10; i++) { c.beginPath(); c.moveTo(ZX - ZR + i * 40, ZY - ZR); c.lineTo(ZX - ZR + i * 40 - 60, ZY + ZR); c.stroke(); } }
      else if (z === 'rock') { c.fillStyle = '#5b5550'; c.fillRect(ZX - ZR, ZY - ZR, ZR * 2, ZR * 2); c.strokeStyle = '#3c3733'; c.lineWidth = 3;
        var cr = [[-190, -60, -20, 10, 60, -30, 190, 10], [-190, 80, -60, 50, 30, 110, 190, 70]];
        cr.forEach(function (p) { c.strokeStyle = 'rgba(90,170,245,.95)'; c.lineWidth = 9; c.beginPath(); c.moveTo(ZX + p[0], ZY + p[1]); for (var q = 2; q < p.length; q += 2) c.lineTo(ZX + p[q], ZY + p[q + 1]); c.stroke(); });
        /* 틈을 따라 아주 느리게 움직이는 물 (오른쪽 → 왼쪽) */
        cr.forEach(function (p, ci) { for (var m = 0; m < 5; m++) { var u = 1 - ((T * .03 + m / 5 + ci * .1) % 1), seg = Math.min(2, Math.floor(u * 3)), f = u * 3 - seg, ax = p[seg * 2], ay = p[seg * 2 + 1], bx = p[seg * 2 + 2], by = p[seg * 2 + 3];
          c.fillStyle = '#e6f4ff'; c.beginPath(); c.arc(ZX + ax + (bx - ax) * f, ZY + ay + (by - ay) * f, 3.5, 0, TAU); c.fill(); } }); }
      else { /* 흙: 알갱이 + 틈 (dry: 공기 많음, wet: 물로 가득) */
        c.fillStyle = z === 'wet' ? '#2e6fb8' : '#cbd8e3'; c.fillRect(ZX - ZR, ZY - ZR, ZR * 2, ZR * 2);
        for (i = 0; i < 46; i++) { gx = ZX - ZR + 10 + ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*(ZR * 2 - 10)); gy = ZY - ZR + 10 + ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*(ZR * 2 - 10)); var r = 22 + (i * 7) % 12;
          if (z === 'dry') { c.fillStyle = 'rgba(70,150,235,.65)'; c.beginPath(); c.arc(gx, gy, r + 4, 0, TAU); c.fill(); }
          var g = c.createRadialGradient(gx - r * .3, gy - r * .3, 2, gx, gy, r); g.addColorStop(0, '#e2c08c'); g.addColorStop(1, '#9c7444'); c.fillStyle = g; c.beginPath(); c.arc(gx, gy, r, 0, TAU); c.fill(); }
        if (z === 'wet') for (i = 0; i < 18; i++) { var u2 = (T * .025 + i / 18) % 1; c.fillStyle = '#dff1ff'; c.beginPath(); c.arc(ZX + ZR - u2 * ZR * 2, ZY - ZR + 20 + (i * 53) % (ZR * 2 - 40) + Math.sin(T + i) * 6, 4, 0, TAU); c.fill(); }
      }
      c.restore();
      c.strokeStyle = '#ffd60a'; c.lineWidth = 7; c.beginPath(); c.arc(ZX, ZY, ZR, 0, TAU); c.stroke();
      if (z) { var Z = ZONES[z]; tagBox(c, Z.name, ZX, ZY + ZR + 40, '#ffd60a', 26); }
    }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: nseen }; },
      step: function (dt) { T += dt; if (!S.drag && S.zone && S.zone !== 'air' && !seen[S.zone]) { S.hold += dt; if (S.hold > .3) { seen[S.zone] = 1; nseen++; logs.push('<b>' + ZONES[S.zone].name + '</b>: ' + ZONES[S.zone].note); if (seen.wet && seen.rock && !seen._t) { seen._t = 1; logs.push('지하수는 흙 알갱이 사이와 암석 틈을 채운 물이에요. 동굴 속을 흐르는 강이 아니에요.'); } } } },
      down: function (x, y) { if (Math.hypot(x - S.lx, y - S.ly) < 70 || (x < SW && y < 540)) { S.drag = true; S.lx = cl(x, 10, SW - 10); S.ly = cl(y, 70, 530); S.zone = zoneAt(S.lx, S.ly); S.hold = 0; return true; } return false; },
      move: function (x, y) { if (!S.drag) return; S.lx = cl(x, 10, SW - 10); S.ly = cl(y, 70, 530); var z = zoneAt(S.lx, S.ly); if (z !== S.zone) { S.zone = z; S.hold = 0; } },
      up: function () { S.drag = false; },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        c.save(); c.translate(0, 60); c.scale(k, k); rr(c, 0, 0, W, H, 18 / k); c.clip(); section(c, W, H, T, { show: {} }); c.restore();
        txt(c, '땅을 잘라 옆에서 본 모습 (크기 과장)', 10, 40, '#c8d2dc', 22, 'left', 800);
        /* 돋보기 (단면 위) */
        /* 아래 칸: 들여다본 곳 (본 뒤에만 이름이 나옴) */
        var ZK = ['surf', 'dry', 'wet', 'rock', 'ice', 'sea'], SHORT = { surf: '하천·호수', dry: '지하수면 위 흙', wet: '지하수', rock: '암석 틈', ice: '빙하', sea: '해수' };
        txt(c, '들여다본 곳 ' + ZK.filter(function (z) { return seen[z]; }).length + ' / ' + ZK.length, 10, 580, '#c8d2dc', 22, 'left', 800);
        ZK.forEach(function (z, i) { var bx = 10 + (i % 3) * 232, by = 600 + Math.floor(i / 3) * 70, on = seen[z]; c.fillStyle = on ? 'rgba(255,214,10,.16)' : 'rgba(255,255,255,.06)'; rr(c, bx, by, 220, 58, 12); c.fill(); c.strokeStyle = on ? '#ffd60a' : 'rgba(255,255,255,.25)'; c.lineWidth = 2; rr(c, bx, by, 220, 58, 12); c.stroke(); txt(c, on ? SHORT[z] : '?', bx + 110, by + 38, on ? '#fff' : 'rgba(255,255,255,.45)', 22, 'center', 800); });
        c.strokeStyle = '#ffd60a'; c.lineWidth = 6; c.beginPath(); c.arc(S.lx, S.ly, 30, 0, TAU); c.stroke(); c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(S.lx, S.ly, 4, 0, TAU); c.fill(); c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(S.lx + 22, S.ly + 22); c.lineTo(S.lx + 46, S.ly + 46); c.stroke(); c.lineCap = 'butt';
        if (!S.zone) tagBox(c, '돋보기를 끌어요', S.lx, S.ly - 44, '#ffd60a', 20);
        zoom(c, S.zone);
        if (S.zone === 'wet' || S.zone === 'rock' || S.zone === 'surf') txt(c, '물 움직임은 과장 · 실제 지하수는 아주 느려요', ZX, H - 22, 'rgba(255,255,255,.65)', 18, 'center', 700);
      }
    };
    return core;
  }

  window.OC1 = { createDish: createDish, createSort: createSort, createDrops: createDrops, createGround: createGround, section: section, surfY: surfY, icon: icon, NAMES: NAMES, CAT: CAT };
})();
