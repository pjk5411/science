/* 수권과 해수의 순환 5차시 「해수의 염류와 염분」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   OC5.createDish : 증발 접시 — 바닷물 병을 끌어 접시(저울 위)에 1000 g 붓고, 불 세기 손잡이를 밀면 물이 증발해 저울 눈금이 연속으로 줄어듦.
                    물이 다 날아가면 흰 고체(염류)만 남음. 병마다 남는 양이 다름(예시값 35·37·31 g). 결과는 기록에 쌓임.
   OC5.createBox  : 바닷물 한 덩이(확대·과장) — 해(높이 = 증발), 비구름(낮을수록 비 많음), 강 수문, 빙하 앞면을 끌면
                    물의 양이 바뀌고 염류 알갱이 35개(35 g)는 그대로, 염분 = 1000 × 염류 ÷ (물 + 염류) 가 연속으로 변함.
   OC5.createLat  : 위도별 강수량·증발량(예시 곡선)과 염분 — 위도 자를 끌어 그 위도의 증발량·강수량을 읽고 기록, 여러 위도대를 기록한 뒤
                    [염분 지도 보기]로 염분 분포(예시값)와 비교. 염분은 그 전에는 보이지 않음.
   OC5.cup · OC5.SALT · OC5.sal · OC5.ev · OC5.pr : 개념·정리·게임 그림용
   과학 약속 (지도서 2-3 해수에 녹아 있는 물질)
   - 염류: 해수에 녹아 있는 여러 가지 물질(염화 나트륨이 가장 많음, 짠맛 · 염화 마그네슘 쓴맛).
   - 염분: 해수 1000 g 에 녹아 있는 염류의 총량을 g 수로 나타낸 것, 단위 psu, 평균 35 psu. 염류(물질)와 염분(양을 나타낸 수)을 구분.
   - 증발하면 물만 빠져나가고 염류는 남음 → 염분 높아짐. 비·강물·녹은 빙하는 물을 더함 → 염분 낮아짐. 염류의 양·종류는 그대로.
   - 염분 분포는 위도에 따른 강수량과 증발량의 차이에 초점(지도서 유의점 3: 해류·수심 등 복합 요인으로 넓히지 않음).
   - 염분이 높아도 바닷물 색은 그대로 그린다(「짠물 = 진한 색」 오개념 금지). 지도의 색은 자료를 나타낸 것이라고 밝힘.
   - 수치는 모두 예시값. 염류 종류별 양은 외우지 않음(지도서 유의점 2). 화학적 성질로 넓히지 않음.
   - 이 차시에서 다루지 않음: 염분비 일정 법칙(저장소 CLAUDE.md), 해류(7차시), 우리나라 주변 바다(6차시), 밀도, 이온.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2, W = 1120, H = 760;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 22; c.fillStyle = bg || 'rgba(12,14,20,.85)'; rr(c, x - w / 2, y - px * 1.05, w, px * 1.55, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function inB(b, x, y) { return b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function btn(c, b, s, hot, px, off) {
    c.globalAlpha = off ? .4 : 1;
    c.fillStyle = hot ? '#0A84FF' : 'rgba(255,255,255,.12)'; rr(c, b.x, b.y, b.w, b.h, 14); c.fill();
    if (!hot) { c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2; rr(c, b.x, b.y, b.w, b.h, 14); c.stroke(); }
    txt(c, s, b.x + b.w / 2, b.y + b.h / 2 + 8, '#fff', px || 22, 'center', 800); c.globalAlpha = 1;
  }
  function arrow(c, x1, y1, x2, y2, col, w) { w = w || 4; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.fill(); }
  function hash(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

  /* 염류 (해수 1000 g, 염분 35 psu 일 때 · 지도서 그림 3-7 의 값, 외우지 않음) · 모양으로도 구분 */
  var SALT = [
    { n: '염화 나트륨', g: 27.2, k: 0, col: '#f5f5f7', note: '짠맛' },
    { n: '염화 마그네슘', g: 3.8, k: 1, col: '#ffd27a', note: '쓴맛' },
    { n: '황산 마그네슘', g: 1.7, k: 2, col: '#9fe0ff', note: '' },
    { n: '황산 칼슘', g: 1.3, k: 3, col: '#c9a7ff', note: '' },
    { n: '황산 칼륨', g: .9, k: 4, col: '#7cf29a', note: '' },
    { n: '기타', g: .1, k: 5, col: '#c8c8cc', note: '' }];
  /* 알갱이 35개 = 35 g (과장) : 염화 나트륨 27 · 염화 마그네슘 4 · 황산 마그네슘 2 · 황산 칼슘 1 · 황산 칼륨 1 */
  var GRAIN = (function () { var a = [], n = [27, 4, 2, 1, 1]; n.forEach(function (m, k) { for (var i = 0; i < m; i++) a.push(k); }); return a.map(function (k, i) { return { k: k, u: hash(i + 3), v: hash(i + 41), p: hash(i + 77) * TAU }; }); })();
  function grain(c, x, y, k, r) {
    c.fillStyle = SALT[k].col; c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = 1.2; c.beginPath();
    if (k === 0) c.arc(x, y, r, 0, TAU);
    else if (k === 1) { c.moveTo(x, y - r * 1.15); c.lineTo(x + r * 1.05, y + r * .75); c.lineTo(x - r * 1.05, y + r * .75); c.closePath(); }
    else if (k === 2) { c.rect(x - r * .9, y - r * .9, r * 1.8, r * 1.8); }
    else if (k === 3) { c.moveTo(x, y - r * 1.2); c.lineTo(x + r, y); c.lineTo(x, y + r * 1.2); c.lineTo(x - r, y); c.closePath(); }
    else { for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .5 : r * 1.2; if (i) c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); else c.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); }
    c.fill(); c.stroke();
  }
  /* 바닷물 한 덩이 통 : water(g) 만큼 물 높이, 염류 알갱이 35개(위치는 물 높이에 맞춰 늘고 줄어듦). 물 색은 염분과 관계없이 같음 */
  var CUPMAX = 1400;
  function cup(c, x, y, w, h, water, t, o) {
    o = o || {}; var hw = h * cl(water / CUPMAX, 0, 1), top = y + h - hw;
    c.fillStyle = 'rgba(255,255,255,.05)'; c.fillRect(x, y, w, h);
    var g = c.createLinearGradient(0, top, 0, y + h); g.addColorStop(0, 'rgba(70,150,225,.78)'); g.addColorStop(1, 'rgba(30,95,170,.9)'); c.fillStyle = g; c.fillRect(x, top, w, hw);
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2.5; c.beginPath(); for (var xx = 0; xx <= w; xx += 6) { var yy = top + Math.sin(xx * .07 + t * 2) * 2.2; if (xx) c.lineTo(x + xx, yy); else c.moveTo(x + xx, yy); } c.stroke();
    if (o.grains !== false) GRAIN.forEach(function (p) { var gx = x + 14 + p.u * (w - 28) + Math.sin(t * .9 + p.p) * 4, gy = top + 12 + p.v * Math.max(4, hw - 24) + Math.cos(t * .8 + p.p) * 3; grain(c, gx, gy, p.k, o.r || 7); });
    c.strokeStyle = 'rgba(220,235,255,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y - 6); c.lineTo(x, y + h); c.lineTo(x + w, y + h); c.lineTo(x + w, y - 6); c.stroke();
    return top;
  }
  function salOf(water) { return 1000 * 35 / (water + 35); }

  /* =====================================================================
     증발 접시 (병 끌어 붓기 · 불 세기 손잡이)
     ===================================================================== */
  function createDish() {
    var BOT = [{ name: '바닷물 A', s: 35, col: '#64d2ff' }, { name: '바닷물 B', s: 37, col: '#7cf29a' }, { name: '바닷물 C', s: 31, col: '#ffd27a' }];
    var HOME = [{ x: 96, y: 300 }, { x: 206, y: 300 }, { x: 316, y: 300 }];
    var DX = 600, DY = 404, DR = 150;              /* 증발 접시 가운데 · 반지름 */
    var KX0 = 470, KX1 = 730, KY = 592;            /* 불 세기 손잡이 길 */
    var S, logs = [], T = 0, done = {}, steam = [];
    function reset() { S = { sel: -1, water: 0, salt: 0, pour: 0, heat: 0, kx: KX0, seen: false, fin: false, drag: null, bx: 0, by: 0 }; steam = []; }
    reset();
    function bpos(i) { return S.drag && S.drag.b === i ? { x: S.bx, y: S.by } : HOME[i]; }
    function bottle(c, x, y, b, empty) {
      c.save(); c.translate(x, y);
      c.fillStyle = 'rgba(210,230,250,.18)'; rr(c, -34, -110, 68, 150, 16); c.fill();
      if (!empty) { c.fillStyle = 'rgba(70,150,225,.75)'; rr(c, -32, -70, 64, 108, 14); c.fill(); }
      c.strokeStyle = 'rgba(230,240,255,.9)'; c.lineWidth = 3; rr(c, -34, -110, 68, 150, 16); c.stroke();
      c.fillStyle = '#d0d4da'; c.fillRect(-14, -128, 28, 20); c.fillStyle = b.col; rr(c, -30, -46, 60, 32, 6); c.fill();
      txt(c, b.name.slice(-1), 0, -22, '#0d1520', 22, 'center', 900);
      c.restore();
      txt(c, b.name, x, y + 84, '#fff', 17, 'center', 800); txt(c, '1000 g', x, y + 106, 'rgba(255,255,255,.65)', 15, 'center', 700);
    }
    function finish() {
      S.fin = true; var b = BOT[S.sel]; done[S.sel] = 1;
      logs.push('<b>' + b.name + '</b> 1000 g → 물은 모두 증발, 남은 흰 고체 <b>' + S.salt.toFixed(1) + ' g</b>');
      var k = Object.keys(done).length;
      if (k === 1) logs.push('[처음으로]를 누르고 다른 병으로도 해 봐요.');
      if (k === 3) logs.push('세 병 모두 1000 g 이었는데 남은 흰 고체의 양이 달라요.');
    }
    var core = {
      reset: reset,
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: Object.keys(done).length }; },
      step: function (dt) {
        T += dt;
        if (S.sel >= 0 && S.pour < 1) { S.pour = Math.min(1, S.pour + dt * .9); var b = BOT[S.sel]; S.salt = b.s; S.water = (1000 - b.s) * S.pour; }
        else if (S.sel >= 0 && !S.fin && S.heat > .02 && S.water > 0) {
          S.seen = true; S.water = Math.max(0, S.water - S.heat * 150 * dt);
          if (Math.random() < S.heat * .45) steam.push({ x: DX + (Math.random() - .5) * DR * 1.4, y: DY - 6, a: 1, s: .6 + Math.random() * .6 });
          if (S.water <= 0) finish();
        }
        steam.forEach(function (p) { p.y -= 60 * dt * p.s; p.x += Math.sin(T * 2 + p.y * .05) * .5; p.a -= dt * .45; }); steam = steam.filter(function (p) { return p.a > 0; });
      },
      down: function (x, y) {
        if (S.sel < 0) for (var i = 0; i < 3; i++) { var p = HOME[i]; if (Math.abs(x - p.x) < 46 && y > p.y - 135 && y < p.y + 50) { S.drag = { b: i, ox: x - p.x, oy: y - p.y }; S.bx = p.x; S.by = p.y; return true; } }
        if (S.sel >= 0 && S.pour >= 1 && Math.abs(x - S.kx) < 44 && Math.abs(y - KY - 60) < 44) { S.drag = { k: 1 }; return true; }
        if (S.sel >= 0 && S.fin && Math.abs(x - DX) < DR && Math.abs(y - DY) < 80) { logs.push('다시 하려면 [처음으로]를 눌러요.'); return true; }
        return false;
      },
      move: function (x, y) {
        if (!S.drag) return;
        if (S.drag.k) { S.kx = cl(x, KX0, KX1); S.heat = (S.kx - KX0) / (KX1 - KX0); return; }
        S.bx = x - S.drag.ox; S.by = y - S.drag.oy;
      },
      up: function () {
        if (S.drag && S.drag.b != null) { if (Math.abs(S.bx - DX) < DR + 30 && S.by < DY + 40 && S.by > DY - 260) { S.sel = S.drag.b; S.pour = 0; } }
        S.drag = null;
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        txt(c, '같게 한 것: 바닷물의 질량 1000 g', 1092, 40, 'rgba(255,255,255,.75)', 17, 'right', 700);
        /* 병 선반 */
        c.fillStyle = '#3b2f26'; c.fillRect(40, 340, 340, 12);
        for (var i = 0; i < 3; i++) if (!(S.drag && S.drag.b === i) && i !== S.sel) { var p = HOME[i]; bottle(c, p.x, p.y, BOT[i], false); if (done[i]) tagBox(c, '해 봤어요', p.x, p.y - 150, '#7cf29a', 15); }
        if (S.sel >= 0) { var q = HOME[S.sel]; c.globalAlpha = .35; bottle(c, q.x, q.y, BOT[S.sel], true); c.globalAlpha = 1; }
        /* 저울 + 가열판 + 증발 접시 */
        c.fillStyle = '#2a2f36'; rr(c, DX - 210, 470, 420, 140, 18); c.fill(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; rr(c, DX - 210, 470, 420, 140, 18); c.stroke();
        c.fillStyle = '#0b1a10'; rr(c, DX - 120, 492, 240, 52, 8); c.fill();
        var reading = S.sel >= 0 ? S.water + S.salt * S.pour : 0;
        txt(c, reading.toFixed(1) + ' g', DX + 104, 530, '#7cf29a', 30, 'right', 800);
        txt(c, '전자저울 · 접시 무게는 뺌', DX, 580, 'rgba(255,255,255,.6)', 14, 'center', 700);
        c.fillStyle = S.heat > .02 && S.sel >= 0 && !S.fin ? 'rgb(' + Math.round(120 + 135 * S.heat) + ',60,40)' : '#4a4f57'; rr(c, DX - 170, 444, 340, 26, 8); c.fill();
        txt(c, '가열판', DX - 160, 463, 'rgba(255,255,255,.7)', 14, 'left', 700);
        /* 접시 */
        c.fillStyle = '#e6e2da'; c.beginPath(); c.ellipse(DX, DY, DR, 34, 0, 0, Math.PI); c.lineTo(DX - DR, DY); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(DX - DR, DY); c.quadraticCurveTo(DX, DY + 90, DX + DR, DY); c.fillStyle = '#d8d3c9'; c.fill();
        if (S.sel >= 0) {
          var f = cl(S.water / 1000, 0, 1), rw = DR * (.25 + .7 * Math.sqrt(f));
          if (f > .002) { c.fillStyle = 'rgba(70,150,225,.8)'; c.beginPath(); c.ellipse(DX, DY + 4, rw, 26 * (rw / DR), 0, 0, TAU); c.fill(); }
          /* 흰 고체: 물이 아주 적어지면(포화) 생기기 시작 */
          var cr = S.water > 0 ? cl(1 - S.water / 110, 0, 1) : 1;
          if (S.seen && cr > 0) { var n = Math.round(60 * cr * S.salt / 35); for (var j = 0; j < n; j++) { var a = hash(j) * TAU, rad = Math.sqrt(hash(j + 9)) * DR * .72; c.fillStyle = 'rgba(250,250,252,.95)'; c.fillRect(DX + Math.cos(a) * rad - 3, DY + 6 + Math.sin(a) * rad * .2 - 3, 6, 6); } }
          if (S.pour < 1) { var bp = { x: DX + 40, y: DY - 150 }; c.save(); c.translate(bp.x, bp.y); c.rotate(-1.1); c.translate(-bp.x, -bp.y); bottle(c, bp.x, bp.y, BOT[S.sel], false); c.restore(); c.strokeStyle = 'rgba(90,170,240,.9)'; c.lineWidth = 8; c.beginPath(); c.moveTo(DX - 50, DY - 200); c.quadraticCurveTo(DX - 40, DY - 80, DX - 20, DY); c.stroke(); }
        }
        c.strokeStyle = '#bfb8ac'; c.lineWidth = 3; c.beginPath(); c.ellipse(DX, DY, DR, 34, 0, 0, TAU); c.stroke();
        steam.forEach(function (p) { c.globalAlpha = p.a * .3; c.fillStyle = '#fff'; c.beginPath(); c.arc(p.x, p.y, 7 + (1 - p.a) * 12, 0, TAU); c.fill(); }); c.globalAlpha = 1;
        if (steam.length) tagBox(c, '수증기(물)가 날아가요', DX, DY - 150, '#fff', 16);
        /* 불 세기 손잡이 */
        c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(KX0, KY + 60); c.lineTo(KX1, KY + 60); c.stroke();
        var act = S.sel >= 0 && S.pour >= 1;
        c.globalAlpha = act ? 1 : .35;
        c.fillStyle = S.drag && S.drag.k ? '#ffd60a' : '#ffb340'; c.beginPath(); c.arc(S.kx, KY + 60, 26, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke();
        txt(c, '불', S.kx, KY + 67, '#2a1a00', 19, 'center', 900); c.globalAlpha = 1;
        txt(c, '불 세기  약 ← → 강', KX0 - 30, KY + 116, 'rgba(255,255,255,.7)', 16, 'left', 700);
        /* 안내 */
        if (S.sel < 0 && !S.drag) tagBox(c, '병을 끌어 접시에 부어요 →', 210, 170, '#ffd60a', 18);
        else if (act && !S.seen) tagBox(c, '노란 손잡이를 오른쪽으로 밀어요', S.kx + 130, KY + 20, '#ffd60a', 17);
        /* 오른쪽: 지금 접시 속 */
        var RX = 820, RY = 120; c.fillStyle = 'rgba(255,255,255,.06)'; rr(c, RX, RY, 280, 330, 16); c.fill();
        txt(c, '지금 접시 속', RX + 140, RY + 36, '#fff', 20, 'center', 800);
        if (S.sel >= 0) {
          txt(c, '넣은 바닷물', RX + 20, RY + 80, 'rgba(255,255,255,.7)', 16, 'left', 700); txt(c, (1000 * S.pour).toFixed(0) + ' g', RX + 260, RY + 80, '#fff', 20, 'right', 800);
          if (S.seen) { txt(c, '증발한 물', RX + 20, RY + 122, 'rgba(255,255,255,.7)', 16, 'left', 700); txt(c, (1000 - S.salt - S.water).toFixed(1) + ' g', RX + 260, RY + 122, '#9fd3ff', 20, 'right', 800); }
          if (S.fin) { c.fillStyle = 'rgba(255,214,10,.14)'; rr(c, RX + 10, RY + 150, 260, 160, 12); c.fill();
            txt(c, '남은 흰 고체', RX + 140, RY + 190, '#ffd60a', 18, 'center', 800); txt(c, S.salt.toFixed(1) + ' g', RX + 140, RY + 248, '#fff', 44, 'center', 900);
            txt(c, '바닷물 1000 g 에 녹아 있던 양', RX + 140, RY + 290, 'rgba(255,255,255,.7)', 14, 'center', 700); }
          else if (S.seen) txt(c, '물이 다 날아갈 때까지', RX + 140, RY + 200, 'rgba(255,255,255,.6)', 16, 'center', 700);
        } else txt(c, '병을 부으면 보여요', RX + 140, RY + 170, 'rgba(255,255,255,.55)', 17, 'center', 700);
        txt(c, '시간은 빨리 감기 · 남는 양은 예시값', 1092, H - 14, 'rgba(255,255,255,.5)', 15, 'right', 700);
        if (S.drag && S.drag.b != null) bottle(c, S.bx, S.by, BOT[S.drag.b], false);
      }
    };
    return core;
  }

  /* =====================================================================
     바닷물 한 덩이 (해 · 비구름 · 강 수문 · 빙하)
     ===================================================================== */
  var SEA_Y = 360;
  function wordE(v) { return v < .34 ? '약함' : v < .67 ? '보통' : '강함'; }
  function wordA(v) { return v < .05 ? '없음' : v < .4 ? '조금' : v < .75 ? '보통' : '많음'; }
  function wordP(v) { return v < .34 ? '적음' : v < .67 ? '보통' : '많음'; }
  /* 민물 수지 F = 2(비 − 증발) + 1.5 강물 + 1.2 녹은 빙하 · 물 = 965 + 80F (g) */
  function waterOf(e, p, r, m) { return 965 + 80 * (2 * (p - e) + 1.5 * r + 1.2 * m); }
  /* 바다 그림 (게임도 씀) : e 증발(해 세기) · p 비 · r 강물 · m 녹는 빙하 · 0~1 */
  function seaScene(c, x, y, w, h, e, p, r, m, t, o) {
    o = o || {}; var sy = y + h * .5;
    var sk = c.createLinearGradient(0, y, 0, sy); sk.addColorStop(0, p > .6 ? '#3d4c5e' : '#3e78b6'); sk.addColorStop(1, p > .6 ? '#8d9aa8' : '#b9daf3'); c.fillStyle = sk; c.fillRect(x, y, w, sy - y);
    var sg = c.createLinearGradient(0, sy, 0, y + h); sg.addColorStop(0, '#2f86d8'); sg.addColorStop(1, '#0a2a52'); c.fillStyle = sg; c.fillRect(x, sy, w, y + h - sy);
    /* 해 : 클수록·높을수록 증발 많음 */
    var sx = x + w * (o.sunx || .62), syy = y + (sy - y) * (o.suny != null ? o.suny : (.78 - .55 * e)), sr = (o.sr || 1) * (16 + 16 * e);
    var g = c.createRadialGradient(sx, syy, 2, sx, syy, sr * 3); g.addColorStop(0, 'rgba(255,245,200,1)'); g.addColorStop(.3, 'rgba(255,214,80,.95)'); g.addColorStop(1, 'rgba(255,214,80,0)'); c.fillStyle = g; c.fillRect(sx - sr * 3, syy - sr * 3, sr * 6, sr * 6);
    c.fillStyle = '#ffd34d'; c.beginPath(); c.arc(sx, syy, sr, 0, TAU); c.fill();
    /* 증발 (수증기 위로) */
    var nE = Math.round(10 * e); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2.5;
    for (var i = 0; i < nE; i++) { var ex = x + w * (.35 + .55 * hash(i + 5)), u = (t * .35 + hash(i + 2)) % 1, ey = sy - 8 - u * (sy - y) * .45; c.globalAlpha = (1 - u) * .9; c.beginPath(); c.moveTo(ex, ey); c.bezierCurveTo(ex - 6, ey - 10, ex + 6, ey - 18, ex, ey - 28); c.stroke(); }
    c.globalAlpha = 1;
    /* 비구름 + 비 */
    var cx0 = x + w * (o.cloudx || .3), cy0 = y + (sy - y) * (o.cloudy != null ? o.cloudy : (.22 + .3 * p)), cs = (o.cs || 1) * (.7 + .5 * p);
    if (p > .03) { var nr = Math.round(26 * p); c.strokeStyle = 'rgba(190,220,255,.85)'; c.lineWidth = 2.5;
      for (var j = 0; j < nr; j++) { var rx = cx0 - 70 * cs + hash(j + 31) * 140 * cs, v = (t * 1.6 + hash(j + 13)) % 1, ry = cy0 + 20 + v * (sy - cy0 - 20); c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 3, ry + 12); c.stroke(); } }
    var cc = Math.round(235 - 120 * p); c.fillStyle = 'rgb(' + cc + ',' + (cc + 4) + ',' + (cc + 10) + ')';
    [[-50, 6, 34], [-14, -12, 44], [30, -2, 38], [62, 10, 28], [6, 16, 40]].forEach(function (q) { c.beginPath(); c.arc(cx0 + q[0] * cs, cy0 + q[1] * cs, q[2] * cs, 0, TAU); c.fill(); });
    /* 강 (왼쪽 육지에서 흘러듦) */
    c.fillStyle = '#6b8a4a'; c.beginPath(); c.moveTo(x, sy - h * .16); c.lineTo(x + w * .17, sy - h * .1); c.lineTo(x + w * .22, sy); c.lineTo(x, sy); c.closePath(); c.fill();
    c.fillStyle = '#7a5a3c'; c.fillRect(x, sy, w * .2, 10);
    if (r > .03) { var rw = 4 + 16 * r; c.fillStyle = 'rgba(90,170,240,.95)'; c.beginPath(); c.moveTo(x, sy - h * .16 + 8); c.quadraticCurveTo(x + w * .1, sy - h * .12, x + w * .2, sy - 2); c.lineTo(x + w * .2, sy + rw * .3); c.quadraticCurveTo(x + w * .1, sy - h * .12 + rw, x, sy - h * .16 + 8 + rw); c.closePath(); c.fill();
      for (var k2 = 0; k2 < 3; k2++) { var uu = (t * .7 + k2 / 3) % 1; c.globalAlpha = 1 - uu; arrow(c, x + w * (.03 + .15 * uu), sy - h * .14 + h * .12 * uu + rw * .4, x + w * (.06 + .15 * uu), sy - h * .14 + h * .12 * uu + rw * .4 + 4, '#fff', 2.5); } c.globalAlpha = 1; }
    /* 빙하 (오른쪽 끝) : m 만큼 녹아 바다로 */
    if (o.ice !== false) { var ix = x + w * .86; c.fillStyle = '#e8f4ff'; c.beginPath(); c.moveTo(ix, sy); c.lineTo(ix + 8, sy - h * .18); c.lineTo(x + w, sy - h * .22); c.lineTo(x + w, sy); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(140,190,230,.9)'; c.lineWidth = 2; c.stroke();
      if (m > .03) { for (var b2 = 0; b2 < Math.round(5 * m); b2++) { var bx = ix - 20 - hash(b2 + 51) * w * .16, by = sy + 4 + Math.sin(t + b2) * 2, bs = 6 + 10 * hash(b2 + 61); c.fillStyle = '#f3faff'; c.beginPath(); c.moveTo(bx - bs, by); c.lineTo(bx - bs * .4, by - bs * .7); c.lineTo(bx + bs, by - bs * .3); c.lineTo(bx + bs * .8, by); c.closePath(); c.fill(); }
        c.strokeStyle = 'rgba(200,235,255,.8)'; c.lineWidth = 2; for (var d2 = 0; d2 < 3; d2++) { var uu2 = (t * .5 + d2 / 3) % 1; c.globalAlpha = 1 - uu2; c.beginPath(); c.moveTo(ix - 4, sy + 6 + uu2 * 30); c.lineTo(ix - 30 - uu2 * 40, sy + 10 + uu2 * 34); c.stroke(); } c.globalAlpha = 1; } }
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 2.5; c.beginPath(); for (var xx = 0; xx <= w; xx += 8) { var yy = sy + Math.sin(xx * .05 + t * 1.6) * 2.5; if (xx) c.lineTo(x + xx, yy); else c.moveTo(x + xx, yy); } c.stroke();
    return { sx: sx, sy: syy, sr: sr, cx: cx0, cy: cy0, cs: cs, seaY: sy };
  }
  function createBox() {
    var SX = 20, SY0 = 70, SW = 640, SH = 600;
    var RB = { x: 700, y: 120, w: 380, h: 380 }, REC = { x: 440, y: 690, w: 220, h: 56 };
    var S, logs = [], T = 0, cats = {}, recs = 0;
    function reset() { S = { e: .5, p: .5, r: 0, m: 0, seen: false, drag: null }; }
    reset();
    function water() { return waterOf(S.e, S.p, S.r, S.m); }
    /* 손잡이 자리 (그림 좌표) */
    function H_() {
      var sy = SY0 + SH * .5;
      return { sun: { x: SX + SW * .62, y: SY0 + (sy - SY0) * (.78 - .55 * S.e) }, cloud: { x: SX + SW * .3, y: SY0 + (sy - SY0) * (.22 + .3 * S.p) },
        river: { x: SX + SW * .05, y: sy - SH * .16 - 50 - 90 * S.r }, ice: { x: SX + SW * .93, y: sy - SH * .22 - 40 + 120 * S.m } };
    }
    function cat(s) { return s > 36 ? '높음' : s < 34 ? '낮음' : '평균 근처'; }
    var core = {
      reset: reset,
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: Object.keys(cats).length }; },
      step: function (dt) { T += dt; },
      down: function (x, y) {
        var h = H_(), sy = SY0 + SH * .5;
        if (inB(REC, x, y)) { if (!S.seen) { logs.push('먼저 해·비구름·강 수문·빙하 중 하나를 끌어 봐요.'); return true; }
          var s = salOf(water()); recs++; cats[cat(s)] = 1;
          logs.push('증발 ' + wordE(S.e) + ' · 비 ' + wordP(S.p) + ' · 강물 ' + wordA(S.r) + ' · 녹은 빙하 ' + wordA(S.m) + ' → 염분 <b>' + s.toFixed(1) + ' psu</b> (' + cat(s) + ')');
          if (Object.keys(cats).length === 3 && !S.told) { S.told = 1; logs.push('높음 · 평균 근처 · 낮음을 모두 만들었어요. 무엇이 물을 빼고, 무엇이 물을 더했나요?'); }
          return true; }
        var best = null, bd = 70;
        [['sun', 60], ['cloud', 80], ['river', 50], ['ice', 50]].forEach(function (q) { var p = h[q[0]], d = Math.hypot(x - p.x, y - p.y); if (d < q[1] && d < bd) { bd = d; best = q[0]; } });
        if (best) { S.drag = best; return true; }
        return false;
      },
      move: function (x, y) {
        if (!S.drag) return; var sy = SY0 + SH * .5; S.seen = true;
        if (S.drag === 'sun') S.e = cl((.78 - (y - SY0) / (sy - SY0)) / .55, 0, 1);
        else if (S.drag === 'cloud') S.p = cl(((y - SY0) / (sy - SY0) - .22) / .3, 0, 1);
        else if (S.drag === 'river') S.r = cl((sy - SH * .16 - 50 - y) / 90, 0, 1);
        else if (S.drag === 'ice') S.m = cl((y - (sy - SH * .22 - 40)) / 120, 0, 1);
      },
      up: function () { S.drag = null; },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        c.save(); rr(c, SX, SY0, SW, SH, 16); c.clip(); seaScene(c, SX, SY0, SW, SH, S.e, S.p, S.r, S.m, T); c.restore();
        var h = H_(), sy = SY0 + SH * .5;
        /* 강 수문 · 빙하 손잡이 */
        c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 6; c.lineCap = 'round';
        c.beginPath(); c.moveTo(h.river.x, sy - SH * .16 - 50); c.lineTo(h.river.x, sy - SH * .16 - 140); c.stroke();
        c.beginPath(); c.moveTo(h.ice.x, sy - SH * .22 - 40); c.lineTo(h.ice.x, sy - SH * .22 + 80); c.stroke();
        c.fillStyle = S.drag === 'river' ? '#ffd60a' : '#5aa9ff'; rr(c, h.river.x - 24, h.river.y - 14, 48, 28, 8); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2; rr(c, h.river.x - 24, h.river.y - 14, 48, 28, 8); c.stroke();
        txt(c, '수문', h.river.x, h.river.y + 7, '#08203f', 15, 'center', 900);
        c.fillStyle = S.drag === 'ice' ? '#ffd60a' : '#dff2ff'; rr(c, h.ice.x - 24, h.ice.y - 14, 48, 28, 8); c.fill(); c.strokeStyle = '#5a8fb8'; rr(c, h.ice.x - 24, h.ice.y - 14, 48, 28, 8); c.stroke();
        txt(c, '빙하', h.ice.x, h.ice.y + 7, '#08203f', 15, 'center', 900);
        if (S.drag === 'sun') { c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.beginPath(); c.arc(h.sun.x, h.sun.y, 44, 0, TAU); c.stroke(); }
        if (S.drag === 'cloud') { c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.beginPath(); c.arc(h.cloud.x, h.cloud.y, 64, 0, TAU); c.stroke(); }
        /* 이름표 */
        tagBox(c, '증발 ' + wordE(S.e), h.sun.x + 92, h.sun.y + 8, '#ffd60a', 16);
        tagBox(c, '비 ' + wordP(S.p), h.cloud.x, h.cloud.y + 58 * (.7 + .5 * S.p) + 24, '#cfe6ff', 16);
        tagBox(c, '강물 ' + wordA(S.r), SX + 80, sy + 50, '#9fd3ff', 16);
        tagBox(c, '녹은 빙하 ' + wordA(S.m), SX + SW - 84, sy + 50, '#e8f4ff', 16);
        /* 따라가 볼 바닷물 한 덩이 */
        c.setLineDash([8, 6]); c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.strokeRect(SX + SW * .5 - 50, sy + 110, 100, 100); c.setLineDash([]);
        arrow(c, SX + SW * .5 + 56, sy + 160, RB.x + 20, sy + 120, 'rgba(255,214,10,.8)', 3);
        txt(c, '이 바닷물 한 덩이', SX + SW * .5, sy + 232, '#ffd60a', 16, 'center', 800);
        if (!S.seen) tagBox(c, '해 · 비구름 · 수문 · 빙하를 끌어 봐요', SX + SW / 2, SY0 + SH - 16, '#ffd60a', 18);
        txt(c, '바다 그림은 모형', SX + 12, SY0 + SH + 22, 'rgba(255,255,255,.5)', 14, 'left', 700);
        /* 오른쪽 : 바닷물 한 덩이 */
        txt(c, '바닷물 한 덩이 (확대 · 과장)', RB.x + RB.w / 2, RB.y - 40, '#fff', 19, 'center', 800);
        var wv = water();
        cup(c, RB.x + 30, RB.y, RB.w - 60, RB.h, wv, T, { r: 8 });
        c.setLineDash([8, 6]); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; var y0 = RB.y + RB.h - RB.h * 965 / CUPMAX; c.beginPath(); c.moveTo(RB.x + 16, y0); c.lineTo(RB.x + RB.w - 16, y0); c.stroke(); c.setLineDash([]);
        txt(c, '처음', RB.x + RB.w + 36, y0 + 5, 'rgba(255,255,255,.6)', 13, 'right', 700);
        /* 알갱이 모양 설명 */
        var ly = RB.y + RB.h + 28;
        grain(c, RB.x + 12, ly - 5, 0, 7); txt(c, '염화 나트륨', RB.x + 26, ly, 'rgba(255,255,255,.75)', 13, 'left', 700);
        grain(c, RB.x + 140, ly - 5, 1, 7); txt(c, '염화 마그네슘', RB.x + 154, ly, 'rgba(255,255,255,.75)', 13, 'left', 700);
        [2, 3, 4].forEach(function (k, i) { grain(c, RB.x + 290 + i * 18, ly - 5, k, 6); }); txt(c, '기타', RB.x + 340, ly, 'rgba(255,255,255,.75)', 13, 'left', 700);
        var by = ly + 22;
        if (S.seen) {
          txt(c, '물 ' + wv.toFixed(0) + ' g', RB.x + 20, by + 10, '#9fd3ff', 19, 'left', 800);
          txt(c, '염류 35 g (알갱이 35개)', RB.x + RB.w - 10, by + 10, '#fff', 17, 'right', 800);
          var s = salOf(wv);
          c.fillStyle = 'rgba(255,214,10,.14)'; rr(c, RB.x, by + 24, RB.w, 64, 12); c.fill();
          txt(c, '염분', RB.x + 20, by + 66, '#ffd60a', 22, 'left', 800); txt(c, s.toFixed(1) + ' psu', RB.x + RB.w - 18, by + 68, '#fff', 34, 'right', 900);
          txt(c, '염분 = 바닷물 1000 g 속 염류의 g 수', RB.x + RB.w / 2, by + 112, 'rgba(255,255,255,.6)', 14, 'center', 700);
        } else txt(c, '끌어 보면 물의 양과 염분이 보여요', RB.x + RB.w / 2, by + 40, 'rgba(255,255,255,.6)', 17, 'center', 700);
        btn(c, REC, '기록하기', S.seen, 22, !S.seen);
        txt(c, '물 색은 염분과 관계없어요 · 값은 예시', 1092, H - 14, 'rgba(255,255,255,.5)', 15, 'right', 700);
      }
    };
    return core;
  }

  /* =====================================================================
     위도에 따른 강수량 · 증발량 과 염분 (예시 곡선, 지도서 해 보기 를 새로 그림)
     ===================================================================== */
  function ev(lat) { var a = Math.sqrt(lat * lat + 25); return 300 + 1350 * Math.exp(-Math.pow((a - 18) / 28, 2)); }
  function pr(lat) { return 380 + 1900 * Math.exp(-Math.pow((lat - 3) / 10, 2)) + 700 * Math.exp(-Math.pow((Math.abs(lat) - 48) / 14, 2)); }
  function sal(lat) { return cl(34.8 + .0012 * (ev(lat) - pr(lat)), 32.5, 37.5); }
  function scol(s) { var u = cl((s - 33.4) / 3.2, 0, 1), st = [[40, 110, 170], [70, 170, 190], [220, 210, 120], [235, 140, 70], [200, 70, 70]];
    var k = u * (st.length - 1), i = Math.min(st.length - 2, Math.floor(k)), f = k - i, a = st[i], b = st[i + 1]; return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * f) + ',' + Math.round(a[1] + (b[1] - a[1]) * f) + ',' + Math.round(a[2] + (b[2] - a[2]) * f) + ')'; }
  function latW(l) { var a = Math.round(Math.abs(l)); return a === 0 ? '적도 0°' : (l > 0 ? '북위 ' : '남위 ') + a + '°'; }
  function band(l) { var a = Math.abs(l); return a < 12 ? 'eq' : a >= 15 && a <= 35 ? 'sub' : a >= 45 ? 'high' : 'mid'; }
  function createLat() {
    var MX = 20, MY = 90, MW = 600, MH = 520, L0 = 75, L1 = -75;
    var GX = 680, GW = 380, PMAX = 2500;
    var REC = { x: 20, y: 674, w: 250, h: 58 }, REV = { x: 290, y: 674, w: 250, h: 58 };
    var S, logs = [], T = 0, landP = null;
    function reset() { S = { lat: 40, seen: false, drag: false, recs: [], rev: false, revT: 0 }; }
    reset();
    function py(l) { return MY + (L0 - l) / (L0 - L1) * MH; } function latAt(y) { return L0 - (y - MY) / MH * (L0 - L1); }
    function px(lon) { return MX + (lon + 180) / 360 * MW; } function gx(v) { return GX + v / PMAX * GW; }
    function sx(s) { return GX + (s - 32.5) / 5 * GW; }
    function ready() { var b = {}; S.recs.forEach(function (r) { b[band(r)] = 1; }); return S.recs.length >= 4 && b.eq && b.sub && b.high; }
    function land(c) {
      if (!window.OCW) return;
      if (!landP && window.Path2D) { landP = new Path2D(); OCW.LAND.forEach(function (poly) { poly.forEach(function (q, i) { var x = px(q[0]), y = py(cl(q[1], L1 - 4, L0 + 4)); if (i) landP.lineTo(x, y); else landP.moveTo(x, y); }); landP.closePath(); }); }
      c.fillStyle = '#7a8f5a'; c.strokeStyle = 'rgba(30,40,20,.5)'; c.lineWidth = 1; if (landP) { c.fill(landP); c.stroke(landP); }
    }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: S.rev ? 10 + S.recs.length : Math.min(9, S.recs.length) }; },
      step: function (dt) { T += dt; if (S.rev) S.revT = Math.min(1, S.revT + dt / 1.2); },
      down: function (x, y) {
        if (inB(REC, x, y)) { if (!S.seen) { logs.push('먼저 노란 위도 자를 위아래로 끌어 봐요.'); return true; }
          var l = Math.round(S.lat); if (S.recs.indexOf(l) >= 0) { logs.push(latW(l) + '은 이미 기록했어요. 다른 위도로 옮겨 봐요.'); return true; }
          S.recs.push(l); var e = ev(l), p = pr(l);
          logs.push('<b>' + latW(l) + '</b> · 증발량 약 ' + Math.round(e / 10) * 10 + ' mm · 강수량 약 ' + Math.round(p / 10) * 10 + ' mm → ' + (e > p + 80 ? '<b>증발량이 더 많아요</b>' : p > e + 80 ? '<b>강수량이 더 많아요</b>' : '둘이 비슷해요') + (S.rev ? ' · 염분 약 <b>' + sal(l).toFixed(1) + ' psu</b>' : ''));
          if (!S.rev && ready() && !S.told) { S.told = 1; logs.push('저위도 · 중위도(20~30°) · 고위도를 모두 기록했어요. [염분 지도 보기]를 눌러 봐요.'); }
          return true; }
        if (inB(REV, x, y)) { if (!ready()) { logs.push('적도 근처, 위도 20~30°, 위도 50° 넘는 곳을 모두 포함해 네 곳 넘게 기록해요.'); return true; }
          if (!S.rev) { S.rev = true; S.revT = 0; logs.push('염분 지도(예시값)와 비교해요.'); S.recs.forEach(function (l) { logs.push(latW(l) + ' → 염분 약 <b>' + sal(l).toFixed(1) + ' psu</b> (' + (ev(l) > pr(l) + 80 ? '증발량 > 강수량' : pr(l) > ev(l) + 80 ? '강수량 > 증발량' : '비슷') + ')'); }); }
          return true; }
        if (Math.abs(y - py(S.lat)) < 34 && x > MX && x < GX + GW + 40) { S.drag = true; return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; S.seen = true; S.lat = cl(latAt(y), -70, 70); },
      up: function () { S.drag = false; },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        txt(c, S.rev ? '해수의 염분 분포 (예시값)' : '세계 지도', MX + MW / 2, MY - 22, '#fff', 19, 'center', 800);
        txt(c, '위도에 따른 강수량과 증발량', GX + GW / 2, MY - 52, '#fff', 19, 'center', 800);
        /* 바다 바탕 / 염분 색 */
        c.save(); c.beginPath(); c.rect(MX, MY, MW, MH); c.clip();
        c.fillStyle = '#1f5f9e'; c.fillRect(MX, MY, MW, MH);
        if (S.rev) { c.globalAlpha = S.revT; for (var l = L0; l > L1; l -= 2) { c.fillStyle = scol(sal(l - 1)); c.fillRect(MX, py(l), MW, MH / 75 + .8); } c.globalAlpha = 1; }
        land(c); c.restore();
        c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.strokeRect(MX, MY, MW, MH);
        [60, 30, 0, -30, -60].forEach(function (l) { c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = 1; c.beginPath(); c.moveTo(MX, py(l)); c.lineTo(GX + GW, py(l)); c.stroke(); txt(c, (l === 0 ? '0°' : Math.abs(l) + '°' + (l > 0 ? 'N' : 'S')), MX + MW + 30, py(l) + 6, 'rgba(255,255,255,.7)', 14, 'center', 700); });
        if (S.rev) { /* 범례 */ var lx = MX + 20, ly = MY + MH + 22; for (var k = 0; k < 40; k++) { c.fillStyle = scol(33.4 + k / 40 * 3.2); c.fillRect(lx + 120 + k * 6, ly - 14, 6, 16); }
          txt(c, '염분 낮음', lx + 112, ly, '#cfe6ff', 14, 'right', 700); txt(c, '높음', lx + 368, ly, '#ffc9a3', 14, 'left', 700); txt(c, '지도의 색은 자료 표시 · 실제 바닷물 색이 아님', 20, H - 14, 'rgba(255,255,255,.55)', 14, 'left', 700); }
        /* 그래프 */
        c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; c.strokeRect(GX, MY, GW, MH);
        [0, 1000, 2000].forEach(function (v) { txt(c, v + '', gx(v), MY + MH + 22, 'rgba(255,255,255,.7)', 14, 'center', 700); });
        txt(c, '(mm/년)', GX + GW, MY + MH + 44, 'rgba(255,255,255,.6)', 13, 'right', 700);
        [[ev, '#ff9f6b', []], [pr, '#64d2ff', [10, 6]]].forEach(function (q) { c.strokeStyle = q[1]; c.lineWidth = 3.5; c.setLineDash(q[2]); c.beginPath(); for (var l = L0; l >= L1; l -= 1) { var xx = gx(q[0](l)), yy = py(l); if (l < L0) c.lineTo(xx, yy); else c.moveTo(xx, yy); } c.stroke(); c.setLineDash([]); });
        c.lineWidth = 3.5; c.strokeStyle = '#ff9f6b'; c.beginPath(); c.moveTo(GX + 10, MY - 28); c.lineTo(GX + 50, MY - 28); c.stroke(); txt(c, '증발량', GX + 58, MY - 22, '#ff9f6b', 16, 'left', 800);
        c.strokeStyle = '#64d2ff'; c.setLineDash([10, 6]); c.beginPath(); c.moveTo(GX + GW - 110, MY - 28); c.lineTo(GX + GW - 70, MY - 28); c.stroke(); c.setLineDash([]); txt(c, '강수량', GX + GW - 10, MY - 22, '#64d2ff', 16, 'right', 800);
        if (S.rev) { c.globalAlpha = S.revT; c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); for (var l2 = L0; l2 >= L1; l2 -= 1) { var x2 = sx(sal(l2)), y2 = py(l2); if (l2 < L0) c.lineTo(x2, y2); else c.moveTo(x2, y2); } c.stroke();
          [33, 35, 37].forEach(function (s) { txt(c, s + '', sx(s), MY + 18, '#fff', 13, 'center', 800); }); txt(c, '흰 선: 염분 (psu, 위 눈금)', GX + GW - 8, MY + 38, '#fff', 13, 'right', 800); c.globalAlpha = 1; }
        /* 기록한 위도 */
        S.recs.forEach(function (l) { c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(MX + 10, py(l), 6, 0, TAU); c.fill(); });
        /* 위도 자 */
        var yy = py(S.lat);
        c.strokeStyle = S.drag ? '#ffd60a' : 'rgba(255,214,10,.85)'; c.lineWidth = 4; c.beginPath(); c.moveTo(MX, yy); c.lineTo(GX + GW, yy); c.stroke();
        c.fillStyle = '#ffd60a'; rr(c, GX + GW + 6, yy - 20, 44, 40, 10); c.fill(); arrow(c, GX + GW + 28, yy - 6, GX + GW + 28, yy - 18, '#2a1a00', 3); arrow(c, GX + GW + 28, yy + 6, GX + GW + 28, yy + 18, '#2a1a00', 3);
        if (S.seen) {
          var e = ev(S.lat), p = pr(S.lat);
          c.fillStyle = '#ff9f6b'; c.beginPath(); c.arc(gx(e), yy, 8, 0, TAU); c.fill();
          c.fillStyle = '#64d2ff'; c.beginPath(); c.moveTo(gx(p), yy - 9); c.lineTo(gx(p) + 9, yy); c.lineTo(gx(p), yy + 9); c.lineTo(gx(p) - 9, yy); c.closePath(); c.fill();
          tagBox(c, latW(S.lat), MX + 70, yy - 14, '#ffd60a', 17);
          var big = e > p + 80 ? '증발량 > 강수량' : p > e + 80 ? '강수량 > 증발량' : '비슷해요';
          var ty = yy > MY + MH - 110 ? yy - 74 : yy + 40;
          tagBox(c, '증발 ' + Math.round(e / 10) * 10 + ' · 강수 ' + Math.round(p / 10) * 10 + ' mm', GX + GW / 2, ty, '#fff', 15);
          tagBox(c, big, GX + GW / 2, ty + 32, e > p + 80 ? '#ffc9a3' : p > e + 80 ? '#9fe0ff' : '#fff', 16);
        } else tagBox(c, '노란 위도 자를 위아래로 끌어요', MX + MW / 2, yy - 18, '#ffd60a', 18);
        btn(c, REC, '이 위도 기록하기', S.seen, 21, !S.seen);
        btn(c, REV, S.rev ? '염분 지도 보는 중' : '염분 지도 보기', S.rev, 21, !ready());
        txt(c, '기록 ' + S.recs.length + '곳', REV.x + REV.w + 20, REV.y + 38, 'rgba(255,255,255,.75)', 17, 'left', 800);
        txt(c, '곡선 모양은 실제 자료의 경향을 따른 예시값', 1092, H - 14, 'rgba(255,255,255,.5)', 15, 'right', 700);
      }
    };
    return core;
  }

  window.OC5 = { createDish: createDish, createBox: createBox, createLat: createLat, cup: cup, grain: grain, SALT: SALT, salOf: salOf, waterOf: waterOf, seaScene: seaScene,
    ev: ev, pr: pr, sal: sal, scol: scol, wordE: wordE, wordP: wordP, wordA: wordA, CUPMAX: CUPMAX };
})();
