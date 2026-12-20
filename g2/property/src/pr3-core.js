/* 물질의 특성 3차시 「기체의 용해도」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   PR3.createFizz    : 온도에 따른 기체의 용해도 (지도서 해 보기) — 같은 양의 탄산수가 든 시험관 ①②③을 끌어
                       얼음물(약 5 °C) · 실온 물(약 20 °C) · 따뜻한 물(약 50 °C) 비커에 넣고 기포가 생기는 정도를 비교.
                       돋보기 원에는 고른 시험관의 입자 모형(물 입자 ○, 이산화 탄소 입자 O=C=O)이 함께 움직임.
   PR3.createSyringe : 압력에 따른 기체의 용해도 (지도서 보충 · 감압 용기와 같은 원리) — 마개로 막은 주사기에 탄산수와
                       이산화 탄소 기체가 들어 있음. 피스톤 손잡이를 끌어 당기면(압력 낮아짐) 기포가 생기고,
                       누르면(압력 높아짐) 기체가 물에 더 녹아 들어감. 압력 센서 바늘과 「물속 입자 수–압력」 점이 함께 변함.
   과학 약속
   - 기체의 용해도는 온도가 높을수록, 압력이 낮을수록 작다(지도서). 이산화 탄소 용해도 자료(1기압, 물 100 g, 대략값):
     0 °C 0.335 · 10 °C 0.232 · 20 °C 0.169 · 30 °C 0.126 · 40 °C 0.097 · 50 °C 0.076 · 60 °C 0.058 g (아래 CO2T).
   - 열린 시험관의 탄산수는 그 온도에서 녹아 있을 수 있는 양보다 많이 녹아 있는 만큼 기포로 빠져나온다(빠르기는 차이에 비례).
     시험관 온도는 비커 물 온도를 따라 천천히 바뀐다. 빠져나온 이산화 탄소는 다시 생기지 않는다(시험관마다 처음 양은 같음).
   - 주사기 속 이산화 탄소 입자는 모두 20개로 늘 같다(기체 + 물속). 압력은 기체 부분의 입자 수 ÷ 부피에 비례(처음 1.0기압).
     물속에 녹아 있을 수 있는 입자 수는 압력에 비례(처음 12개 = 1.0기압). 온도는 실온으로 일정.
   - 분자 모형의 원자는 맞닿게 그린다. 입자 크기·개수·시간은 과장(화면에 밝힘). 결과(기포 수·막대·점)는 조작한 뒤에만 나온다.
   - 이 차시에서 다루지 않음: 용해도 계산식(헨리 법칙 이름·식), 기체 부분 압력, 녹는점·끓는점(4차시).
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 22; c.fillStyle = bg || 'rgba(12,14,20,.88)'; rr(c, x - w / 2, y - px * 1.05, w, px * 1.5, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function inB(b, x, y) { return x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h; }
  function hash(i) { var s = Math.sin(i * 12.9898 + 4.1414) * 43758.5453; return s - Math.floor(s); }
  var CIRC = ['①', '②', '③'];

  /* ---------- 이산화 탄소 용해도 (1기압, 물 100 g, g, 0·10·…·60 °C, 대략값) ---------- */
  var CO2T = [0.335, 0.232, 0.169, 0.126, 0.097, 0.076, 0.058];
  function co2(T) { T = cl(T, 0, 60); var i = Math.min(5, Math.floor(T / 10)), f = (T - i * 10) / 10; return CO2T[i] + (CO2T[i + 1] - CO2T[i]) * f; }
  /* 산소 (1기압 순수 산소 기준, 대략값) — 개념 그림용 */
  var O2T = [0.0069, 0.0054, 0.0043, 0.0036, 0.0031, 0.0027, 0.0023];
  function o2(T) { T = cl(T, 0, 60); var i = Math.min(5, Math.floor(T / 10)), f = (T - i * 10) / 10; return O2T[i] + (O2T[i + 1] - O2T[i]) * f; }

  /* ---------- 그림 도구 ---------- */
  function bench(c, W, H, y) {
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#142032'); g.addColorStop(1, '#0c1420'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = '#2a2f38'; c.fillRect(0, y, W, H - y); c.fillStyle = '#3a414d'; c.fillRect(0, y, W, 6);
  }
  function beakerGlass(c, x, y, w, h) {
    c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 4; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(x - w / 2 - 10, y - h - 6); c.lineTo(x - w / 2, y - h + 6); c.lineTo(x - w / 2, y - 8); c.quadraticCurveTo(x - w / 2, y, x - w / 2 + 8, y); c.lineTo(x + w / 2 - 8, y); c.quadraticCurveTo(x + w / 2, y, x + w / 2, y - 8); c.lineTo(x + w / 2, y - h); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 2; for (var k = 1; k <= 4; k++) { var yy = y - h * k / 5; c.beginPath(); c.moveTo(x + w / 2 - 6, yy); c.lineTo(x + w / 2 - 22, yy); c.stroke(); }
    c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - w / 2 + 12, y - h + 20); c.lineTo(x - w / 2 + 12, y - 24); c.stroke();
  }
  function tubePath(c, x, y, h, w) { c.beginPath(); c.moveTo(x - w / 2, y - h); c.lineTo(x - w / 2, y - w / 2); c.arc(x, y - w / 2, w / 2, Math.PI, 0, true); c.lineTo(x + w / 2, y - h); }
  function tubeGlass(c, x, y, h, w) {
    tubePath(c, x, y, h, w); c.strokeStyle = 'rgba(225,240,255,.92)'; c.lineWidth = 3; c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - w / 2 + 6, y - h + 10); c.lineTo(x - w / 2 + 6, y - w / 2); c.stroke();
    c.strokeStyle = 'rgba(225,240,255,.92)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - w / 2 - 5, y - h); c.lineTo(x + w / 2 + 5, y - h); c.stroke();
  }
  /* 물 입자 ○ */
  function wP(c, x, y, r) { c.strokeStyle = 'rgba(190,225,255,.85)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r || 6, 0, TAU); c.stroke(); }
  /* 이산화 탄소 분자 O=C=O (원자 셋이 맞닿음) · 가운데 탄소(검은 회색) 양옆 산소(빨강) */
  function co2M(c, x, y, s, ang, a) {
    s = s || 7; c.save(); c.translate(x, y); c.rotate(ang || 0); if (a != null) c.globalAlpha = a;
    c.fillStyle = '#e8504a'; c.strokeStyle = '#ffd2cc'; c.lineWidth = 1.4;
    c.beginPath(); c.arc(-s * 1.55, 0, s, 0, TAU); c.fill(); c.stroke(); c.beginPath(); c.arc(s * 1.55, 0, s, 0, TAU); c.fill(); c.stroke();
    c.fillStyle = '#4a4f58'; c.strokeStyle = '#c9ced6'; c.beginPath(); c.arc(0, 0, s * .92, 0, TAU); c.fill(); c.stroke();
    c.restore();
  }
  /* 산소 분자 O=O (개념 그림용) */
  function o2M(c, x, y, s, ang, a) {
    s = s || 7; c.save(); c.translate(x, y); c.rotate(ang || 0); if (a != null) c.globalAlpha = a;
    c.fillStyle = '#e8504a'; c.strokeStyle = '#ffd2cc'; c.lineWidth = 1.4;
    c.beginPath(); c.arc(-s * .8, 0, s, 0, TAU); c.fill(); c.stroke(); c.beginPath(); c.arc(s * .8, 0, s, 0, TAU); c.fill(); c.stroke(); c.restore();
  }
  function bubble(c, x, y, r, a) { c.strokeStyle = 'rgba(235,248,255,' + (a == null ? .85 : a) + ')'; c.lineWidth = 1.6; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.fillStyle = 'rgba(255,255,255,' + (.25 * (a == null ? 1 : a)) + ')'; c.beginPath(); c.arc(x - r * .35, y - r * .35, r * .3, 0, TAU); c.fill(); }
  /* 온도계 (밑 x, y, 길이 L, 0~1 눈금) */
  function thermo(c, x, y, L, u) {
    c.fillStyle = 'rgba(240,245,255,.9)'; rr(c, x - 5, y - L, 10, L, 5); c.fill();
    c.fillStyle = '#e53935'; c.beginPath(); c.arc(x, y, 9, 0, TAU); c.fill(); c.fillRect(x - 2.5, y - L * (.08 + .85 * cl(u, 0, 1)), 5, L * (.08 + .85 * cl(u, 0, 1)));
  }
  /* 얼음 조각 */
  function ice(c, x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot || 0); c.fillStyle = 'rgba(230,246,255,.78)'; rr(c, -s / 2, -s / 2, s, s, s * .2); c.fill(); c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 2; c.stroke(); c.restore(); }
  function steam(c, x, y, t, n) { c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 4; c.lineCap = 'round'; for (var i = 0; i < (n || 3); i++) { var ph = (t * .5 + i / 3) % 1; c.globalAlpha = .9 * (1 - ph); c.beginPath(); c.moveTo(x - 30 + i * 30, y - ph * 60); c.bezierCurveTo(x - 40 + i * 30, y - 20 - ph * 60, x - 20 + i * 30, y - 40 - ph * 60, x - 30 + i * 30, y - 60 - ph * 60); c.stroke(); } c.globalAlpha = 1; }

  /* =====================================================================
     온도에 따른 기체의 용해도 — 탄산수 시험관 ①②③ · 얼음물 · 실온 물 · 따뜻한 물
     ===================================================================== */
  function createFizz() {
    var W = 1120, H = 760, BY = 620;
    var BATH = [{ n: '얼음물', T: 5, x: 372, k: 'ice' }, { n: '실온 물', T: 20, x: 542, k: 'room' }, { n: '따뜻한 물', T: 50, x: 712, k: 'warm' }];
    var BW = 150, BH = 236, WL = 168;      /* 비커 폭 · 높이 · 물 높이 */
    var TH = 236, TW = 40, LV = .62;        /* 시험관 높이 · 폭 · 탄산수 높이 비율 */
    var RACK = [96, 150, 204], RY = BY - 6;
    var MG = { x: 948, y: 172, r: 128 }, BAR = { x: 806, y: 462, w: 292, h: 140 };
    var NM = 12;                            /* 돋보기 속 이산화 탄소 입자 수(처음) */
    var S, logs = [], seen;
    function mkTube(i) {
      var m = [], w = [];
      for (var k = 0; k < NM; k++) m.push({ x: .15 + .7 * hash(k * 7 + i * 31 + 1), y: .42 + .5 * hash(k * 13 + i * 17 + 2), a: hash(k * 3 + i) * 6, inW: true, lv: 0 });
      return { i: i, place: -1, T: 20, D: 1, put: 0, tIn: 0, cnt: 0, cnt0: 0, D0: 1, logged: true, used: false, mol: m, bub: [], acc: 0, x: RACK[i], y: RY };
    }
    function reset() { S = { tubes: [mkTube(0), mkTube(1), mkTube(2)], sel: 0, drag: null, dx: 0, dy: 0, t: 0, msg: '', msgT: 0 }; seen = { ice: false, room: false, warm: false }; }
    reset();
    function say(s) { S.msg = s; S.msgT = 3.4; }
    function seq(T) { return .62 * co2(T) / co2(20); }       /* 열린 시험관에서 녹아 있을 수 있는 양(처음 양 = 1) */
    function home(tb) { if (tb.place < 0) return { x: RACK[tb.i], y: RY }; var b = BATH[tb.place]; return { x: b.x, y: BY - 14 }; }
    function liquidTop(tb, y) { return y - TH * LV; }
    function step(dt) {
      S.t += dt; if (S.msgT > 0) S.msgT -= dt;
      S.tubes.forEach(function (tb) {
        var env = tb.place < 0 ? 20 : BATH[tb.place].T;
        if (S.drag === tb) env = 20;
        tb.T += (env - tb.T) * (1 - Math.exp(-dt * .9));
        var ex = Math.max(0, tb.D - seq(tb.T)), rate = .06 * ex + .002 * tb.D;
        tb.D = Math.max(0, tb.D - rate * dt);
        /* 기포: 넘치는 양에 비례 */
        tb.acc += ex * 40 * dt;
        var lh = TH * LV;   /* 기포 y 는 시험관 밑에서 잰 값(음수) */
        while (tb.acc >= 1) { tb.acc -= 1; tb.cnt++; tb.bub.push({ x: (hash(tb.cnt * 3.1 + tb.i) - .5) * (TW - 12), y: -8 - hash(tb.cnt * 7.7) * (lh - 8) * .7, r: 1.6 + 2.6 * hash(tb.cnt * 1.3), v: 60 + 70 * hash(tb.cnt * 5.1) }); }
        tb.bub.forEach(function (b) { b.y -= b.v * dt; b.r += dt * 1.2; }); tb.bub = tb.bub.filter(function (b) { return b.y > -lh + 3; });
        if (tb.bub.length > 90) tb.bub.splice(0, tb.bub.length - 90);
        /* 입자 모형: 물속 입자 수 = round(12 × D) */
        var want = Math.round(NM * tb.D), inside = tb.mol.filter(function (m) { return m.inW; }).length;
        if (inside > want) { var cand = tb.mol.filter(function (m) { return m.inW; }); var m0 = cand[Math.floor(hash(S.t * 13 + inside) * cand.length) % cand.length]; m0.inW = false; m0.lv = 0; }
        tb.mol.forEach(function (m) { if (!m.inW) m.lv = Math.min(1, m.lv + dt * .45); m.a += dt * (.4 + tb.T / 40); });
        /* 기록: 비커에 넣고 10초가 지나면 */
        if (tb.place >= 0 && S.drag !== tb) {
          tb.tIn += dt;
          if (!tb.logged && tb.tIn >= 10) {
            tb.logged = true; var b = BATH[tb.place], n = tb.cnt - tb.cnt0, lost = Math.round((tb.D0 - tb.D) * 100);
            var word = n < 15 ? "거의 없어요" : n < 60 ? "조금 생겨요" : n < 140 ? "꽤 생겨요" : "많이 생겨요";
            logs.push(CIRC[tb.i] + ' ' + b.n + '(약 ' + b.T + ' °C) · 10초 동안 기포 <b>' + n + '개</b> · ' + word + (tb.D0 < .9 ? ' <span style="opacity:.7">(이미 기체가 빠져나간 시험관)</span>' : ''));
            seen[b.k] = true;
          }
        }
      });
    }
    function tubeAt(x, y) {
      for (var k = S.tubes.length - 1; k >= 0; k--) { var tb = S.tubes[k], p = home(tb); if (Math.abs(x - p.x) < TW / 2 + 16 && y > p.y - TH - 20 && y < p.y + 10) return tb; }
      return null;
    }
    function down(x, y) {
      var tb = tubeAt(x, y); if (!tb) return false;
      S.drag = tb; S.sel = tb.i; S.dx = x; S.dy = y + 60; return true;
    }
    function move(x, y) { if (S.drag) { S.dx = cl(x, 30, 780); S.dy = cl(y + 60, 280, BY + 40); } }
    function up() {
      var tb = S.drag; if (!tb) return; S.drag = null;
      var to = -1; BATH.forEach(function (b, k) { if (Math.abs(S.dx - b.x) < BW / 2 + 10 && S.dy > BY - BH - 60) to = k; });
      if (to >= 0) {
        var other = S.tubes.filter(function (o) { return o !== tb && o.place === to; })[0];
        if (other) { other.place = -1; other.logged = true; say(CIRC[other.i] + ' 시험관은 시험관대로 돌아갔어요.'); }
        if (tb.place !== to) { tb.place = to; tb.tIn = 0; tb.cnt0 = tb.cnt; tb.D0 = tb.D; tb.logged = false; tb.used = true; say(CIRC[tb.i] + ' 시험관을 ' + BATH[to].n + '에 넣었어요. 10초 동안 기포를 세요.'); }
      } else { if (tb.place >= 0 && !tb.logged) say('10초가 지나기 전에 꺼냈어요. 다시 넣어 봐요.'); tb.place = -1; tb.logged = true; }
    }
    function drawTube(c, tb, x, y) {
      var top = liquidTop(tb, y);
      c.save(); tubePath(c, x, y, TH, TW); c.closePath(); c.fillStyle = 'rgba(200,225,255,.06)'; c.fill(); c.clip();
      c.fillStyle = 'rgba(205,232,255,.36)'; c.fillRect(x - TW, top, 2 * TW, y - top + 4); c.fillStyle = 'rgba(230,248,255,.9)'; c.fillRect(x - TW, top, 2 * TW, 2);
      tb.bub.forEach(function (b) { bubble(c, x + b.x, y + b.y, b.r); });
      c.restore(); tubeGlass(c, x, y, TH, TW);
      txt(c, CIRC[tb.i], x, y - TH - 12, S.sel === tb.i ? '#ffd60a' : '#e8eef6', 22, 'center', 900);
    }
    function drawBath(c, b, k) {
      var x = b.x, y = BY - 2, top = y - WL;
      var col = b.k === 'ice' ? 'rgba(150,205,255,.38)' : b.k === 'warm' ? 'rgba(150,195,240,.3)' : 'rgba(130,190,240,.32)';
      return function after() {
        c.save(); c.beginPath(); c.rect(x - BW / 2 + 3, top, BW - 6, WL - 2); c.clip(); c.fillStyle = col; c.fillRect(x - BW / 2, top, BW, WL); c.restore();
        c.fillStyle = 'rgba(230,245,255,.75)'; c.fillRect(x - BW / 2 + 3, top, BW - 6, 2);
        if (b.k === 'ice') { ice(c, x - 46, top + 6, 26, .3); ice(c, x + 44, top + 10, 24, -.4); ice(c, x - 20, y - 26, 22, .8); }
        beakerGlass(c, x, y, BW, BH);
        thermo(c, x + BW / 2 - 26, y - 26, 150, b.T / 60);
        if (b.k === 'warm') steam(c, x, top - 30, S.t, 3);
        txt(c, b.n, x, BY + 40, '#e8eef6', 20, 'center', 800); txt(c, '약 ' + b.T + ' °C', x, BY + 68, b.k === 'warm' ? '#ffb06b' : b.k === 'ice' ? '#9fd3ff' : '#c7d2e0', 18, 'center', 800);
      };
    }
    function drawMag(c) {
      var tb = S.tubes[S.sel], m = MG;
      c.fillStyle = 'rgba(6,12,22,.9)'; c.beginPath(); c.arc(m.x, m.y, m.r, 0, TAU); c.fill();
      c.save(); c.beginPath(); c.arc(m.x, m.y, m.r - 4, 0, TAU); c.clip();
      var sy = m.y - m.r * .42;                      /* 수면 */
      c.fillStyle = 'rgba(70,130,210,.28)'; c.fillRect(m.x - m.r, sy, 2 * m.r, m.r * 2);
      c.fillStyle = 'rgba(220,240,255,.8)'; c.fillRect(m.x - m.r, sy, 2 * m.r, 2);
      var amp = 2 + 7 * cl(tb.T / 50, 0, 1.2);
      for (var i = 0; i < 26; i++) { var u = hash(i * 11 + 3), v = hash(i * 17 + 5); wP(c, m.x - m.r * .85 + u * m.r * 1.7 + Math.sin(S.t * (1.5 + tb.T / 25) + i) * amp, sy + 16 + v * (m.r * 1.3) + Math.cos(S.t * (1.3 + tb.T / 25) + i * 2) * amp, 6.5); }
      tb.mol.forEach(function (q, k) {
        var bx = m.x - m.r * .78 + q.x * m.r * 1.56, by = sy + 22 + (q.y - .42) / .5 * m.r * 1.2;
        if (q.inW) co2M(c, bx + Math.sin(q.a * 1.7 + k) * amp, by + Math.cos(q.a * 1.3 + k) * amp, 6.5, q.a * .4);
        else { var gy = sy - 20 - q.lv * 120, gx = bx + Math.sin(q.a + k) * 14; if (q.lv < 1) { var yy = by + (gy - by) * Math.min(1, q.lv * 2.2); if (yy > sy) bubble(c, gx, yy, 13, .7); co2M(c, gx, yy, 6.5, q.a * .4); } }
      });
      c.restore();
      c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.beginPath(); c.arc(m.x, m.y, m.r, 0, TAU); c.stroke();
      var inside = tb.mol.filter(function (q) { return q.inW; }).length;
      txt(c, CIRC[tb.i] + ' 시험관 속 · ' + Math.round(tb.T) + ' °C', m.x, m.y + m.r + 28, '#ffd60a', 19, 'center', 800);
      txt(c, '물속 이산화 탄소 ' + inside + ' / ' + NM + '개', m.x, m.y + m.r + 56, '#e8eef6', 17, 'center', 700);
    }
    function drawBars(c) {
      var B = BAR;
      c.fillStyle = 'rgba(8,14,24,.85)'; rr(c, B.x - 10, B.y - 40, B.w + 20, B.h + 108, 14); c.fill();
      txt(c, '빠져나온 이산화 탄소', B.x + B.w / 2, B.y - 12, '#c7d2e0', 18, 'center', 800);
      var base = B.y + B.h;
      c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(B.x, base); c.lineTo(B.x + B.w, base); c.stroke();
      S.tubes.forEach(function (tb, k) {
        var x = B.x + 18 + k * 96, w = 64;
        if (!tb.used) { txt(c, '?', x + w / 2, base - 18, 'rgba(255,255,255,.35)', 26, 'center', 900); }
        else { var h = B.h * cl((1 - tb.D) / .6, 0, 1); var pat = ['#9fd3ff', '#c7d2e0', '#ffb06b'][tb.place < 0 ? 1 : tb.place];
          c.fillStyle = pat; c.globalAlpha = .85; c.fillRect(x, base - h, w, h); c.globalAlpha = 1;
          if (k === 1) { c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; for (var yy = base - 6; yy > base - h; yy -= 10) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy); c.stroke(); } }
          if (k === 2) { c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 2; for (var xx = x + 6; xx < x + w; xx += 10) { c.beginPath(); c.moveTo(xx, base); c.lineTo(xx, base - h); c.stroke(); } } }
        txt(c, CIRC[tb.i], x + w / 2, base + 26, S.sel === k ? '#ffd60a' : '#e8eef6', 20, 'center', 900);
        txt(c, tb.place < 0 ? '시험관대' : BATH[tb.place].n, x + w / 2, base + 50, '#aeb8c6', 15, 'center', 700);
      });
    }
    function draw(c) {
      bench(c, W, H, BY);
      /* 시험관대 */
      c.fillStyle = '#6b5a48'; rr(c, 56, BY - 96, 188, 14, 4); c.fill(); rr(c, 56, BY - 30, 188, 14, 4); c.fill(); c.fillRect(60, BY - 96, 10, 96); c.fillRect(230, BY - 96, 10, 96);
      txt(c, '시험관대 (실온)', 150, BY + 40, '#c7d2e0', 18, 'center', 800);
      var afters = BATH.map(drawBath.bind(null, c));
      /* 비커 안 시험관 먼저 → 물 덮기 */
      S.tubes.forEach(function (tb) { if (tb.place >= 0 && S.drag !== tb) { var p = home(tb); drawTube(c, tb, p.x, p.y); } });
      afters.forEach(function (f) { f(); });
      S.tubes.forEach(function (tb) { if (tb.place < 0 && S.drag !== tb) { var p = home(tb); drawTube(c, tb, p.x, p.y); } });
      c.fillStyle = '#7a6753'; rr(c, 56, BY - 96, 188, 14, 4); c.fill();
      if (S.drag) drawTube(c, S.drag, S.dx, S.dy);
      drawMag(c); drawBars(c);
      txt(c, '시험관마다 같은 양의 탄산수', 400, 40, '#c7d2e0', 18, 'center', 700);
      if (S.msgT > 0) tagBox(c, S.msg, 400, 84, '#ffd60a', 18);
      else if (!S.tubes.some(function (t) { return t.used; })) tagBox(c, '시험관을 끌어 비커 물에 넣어요', 400, 84, '#ffd60a', 18);
      txt(c, '입자 크기·개수 과장 · 시간은 빠르게', W - 14, H - 12, 'rgba(255,255,255,.5)', 15, 'right', 600);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: (seen.ice ? 1 : 0) + (seen.warm ? 1 : 0), ice: seen.ice, warm: seen.warm, room: seen.room }; }   /* n: 얼음물·따뜻한 물 중 잰 수(학생 태블릿은 n 만 보냄) */ };
  }

  /* =====================================================================
     압력에 따른 기체의 용해도 — 마개로 막은 주사기 속 탄산수 · 피스톤 당기기/누르기 · 압력 센서
     ===================================================================== */
  function createSyringe() {
    var W = 1120, H = 760, BY = 700;
    var SX = 300, SW = 170, STOP = 196, SBOT = 650, WS = 470;   /* 주사기 가운데 x · 안쪽 폭 · 통 위 · 통 밑 · 수면 */
    var VMIN = 24, VMAX = 246, V0 = 112, ROD = 150, NT = 20, ND0 = 12;
    var GA = { x: 744, y: 160, r: 104 }, GR = { x0: 650, x1: 1060, y0: 420, y1: 616 };
    var S, logs = [], flags;
    function reset() {
      var mol = [];
      for (var k = 0; k < NT; k++) mol.push({ w: k < ND0, x: hash(k * 7 + 1), y: hash(k * 13 + 2), vx: (hash(k * 3) - .5) * 2, vy: (hash(k * 5) - .5) * 2, a: hash(k) * 6, tr: 0, ty: 0, tx: 0 });
      S = { V: V0, nd: ND0, mol: mol, drag: false, t: 0, bub: [], acc: 0, pts: [], hold: 0, rel: false, relP: 1, relType: '', bubSince: 0, disSince: 0, msg: '', msgT: 0, moved: false, used: false };
      flags = { pull: false, push: false };
    }
    reset();
    function say(s) { S.msg = s; S.msgT = 3.2; }
    function ng() { return NT - S.nd; }
    function press(nd, V) { return ((NT - nd) / V) / ((NT - ND0) / V0); }
    function eq() { /* 평형: nd = 12 p, p = (20 − nd)·V0 / (8 V) */ var a = 12 * V0 / ((NT - ND0) * S.V); return a * NT / (1 + a); }
    function yp() { return WS - S.V; }
    function step(dt) {
      S.t += dt; if (S.msgT > 0) S.msgT -= dt;
      var e = eq(), d = e - S.nd;
      S.nd += d * (1 - Math.exp(-dt * .55));
      if (d < -.05) { S.acc += (-d) * 26 * dt; S.bubSince += -d * dt; } else if (d > .05) S.disSince += d * dt;
      while (S.acc >= 1) { S.acc -= 1; S.bub.push({ x: (Math.random() - .5) * (SW - 30), y: SBOT - 10 - Math.random() * (SBOT - WS - 30), r: 2 + Math.random() * 4, v: 50 + Math.random() * 60 }); }
      S.bub.forEach(function (b) { b.y -= b.v * dt; b.r += dt * 1.5; }); S.bub = S.bub.filter(function (b) { return b.y > WS + 4; }); if (S.bub.length > 120) S.bub.splice(0, S.bub.length - 120);
      /* 입자: 물속 개수를 round(nd) 에 맞춤 — 빠져나가는 입자는 기포에 싸여 올라감, 녹아 드는 입자는 수면을 지나 내려감 */
      var want = Math.round(S.nd), inW = S.mol.filter(function (m) { return m.w && !m.tr; }).length + S.mol.filter(function (m) { return m.tr === 1; }).length;
      if (inW > want) { var c1 = S.mol.filter(function (m) { return m.w && !m.tr; }); if (c1.length) { var m1 = c1[Math.floor(Math.random() * c1.length)]; m1.tr = -1; } }
      else if (inW < want) { var c2 = S.mol.filter(function (m) { return !m.w && !m.tr; }); if (c2.length) { var m2 = c2[Math.floor(Math.random() * c2.length)]; m2.tr = 1; } }
      var top = yp(), gh = WS - top;
      S.mol.forEach(function (m) {
        m.a += dt;
        if (m.tr === -1) { m.y -= dt * .55; if (m.y <= 0) { m.w = false; m.tr = 0; m.y = .95; } }
        else if (m.tr === 1) { m.y += dt * .55; if (m.y >= 1) { m.w = true; m.tr = 0; m.y = .05; } }
        else { var sp = m.w ? .12 : .55; m.x += m.vx * sp * dt; m.y += m.vy * sp * dt * (m.w ? 1 : 120 / Math.max(40, gh));
          if (m.x < .05 || m.x > .95) { m.vx = -m.vx; m.x = cl(m.x, .05, .95); } if (m.y < .06 || m.y > .94) { m.vy = -m.vy; m.y = cl(m.y, .06, .94); } }
      });
      var p = press(S.nd, S.V);
      if (S.used && Math.abs(d) < .18) { var k = Math.round(p * 20) / 20; if (!S.pts.some(function (q) { return Math.abs(q.p - k) < .03; })) S.pts.push({ p: k, n: S.nd }); }
      /* 손을 뗀 뒤 거의 평형이 되면 기록 */
      if (S.rel && Math.abs(d) < .12) {
        S.rel = false; var pr = Math.round(p * 10) / 10, n = Math.round(S.nd);
        var how = S.bubSince > .4 ? '기포가 생겨 기체로 빠져나왔어요' : S.disSince > .4 ? '기포 없이 기체가 물에 녹아 들어갔어요' : '거의 변화가 없어요';
        logs.push('피스톤을 ' + S.relType + ' · 압력 <b>' + pr.toFixed(1) + '기압</b> · 물속 이산화 탄소 입자 <b>' + n + '개</b> · ' + how);
        if (S.relType === '당겼어요' && S.bubSince > .4 && pr < .95) flags.pull = true;
        if (S.relType === '눌렀어요' && S.disSince > .4 && pr > 1.05) flags.push = true;
      }
    }
    function down(x, y) {
      var hy = yp() - ROD;
      if (Math.abs(x - SX) < 110 && y > hy - 40 && y < yp() + 20) { S.drag = true; S.used = true; S.sy = y; S.sV = S.V; S.relP = press(S.nd, S.V); S.bubSince = 0; S.disSince = 0; S.rel = false; return true; }
      return false;
    }
    function move(x, y) { if (!S.drag) return; S.V = cl(S.sV - (y - S.sy), VMIN, VMAX); }
    function up() {
      if (!S.drag) return; S.drag = false;
      var dV = S.V - S.sV; if (Math.abs(dV) < 6) return;
      S.relType = dV > 0 ? '당겼어요' : '눌렀어요'; S.rel = true;
    }
    function drawMol(c, m, top) {
      var x = SX - SW / 2 + 14 + m.x * (SW - 28), y;
      if (m.tr === -1) { y = WS + (SBOT - WS - 10) * m.y; bubble(c, x, y, 15, .75); co2M(c, x, y, 7, m.a * .5); return; }
      if (m.tr === 1) { co2M(c, x, top + 10 + cl(m.y, 0, 1) * (WS - top - 10), 7, m.a * .5); return; }
      if (m.w) y = WS + 14 + m.y * (SBOT - WS - 28); else y = top + 10 + m.y * (WS - top - 20);
      co2M(c, x, y, 7, m.a * (m.w ? .3 : 1.2));
    }
    function draw(c) {
      bench(c, W, H, BY);
      var top = yp(), hy = top - ROD, L = SX - SW / 2, R = SX + SW / 2;
      /* 받침 · 고무마개 */
      c.fillStyle = '#5a5f68'; rr(c, SX - 130, BY - 14, 260, 16, 6); c.fill(); c.fillRect(SX + 110, 250, 12, BY - 260); c.fillStyle = '#6b7380'; rr(c, R - 4, 430, 132, 16, 6); c.fill();
      c.fillStyle = '#3c4048'; rr(c, SX - 22, SBOT + 26, 44, 30, 8); c.fill();
      /* 통 안: 물 · 기체 */
      c.save(); c.beginPath(); c.rect(L, top, SW, SBOT - top); c.clip();
      c.fillStyle = 'rgba(205,232,255,.30)'; c.fillRect(L, WS, SW, SBOT - WS); c.fillStyle = 'rgba(230,248,255,.9)'; c.fillRect(L, WS, SW, 2);
      c.fillStyle = 'rgba(255,255,255,.04)'; c.fillRect(L, top, SW, WS - top);
      S.bub.forEach(function (b) { bubble(c, SX + b.x, b.y, b.r); });
      S.mol.forEach(function (m) { drawMol(c, m, top); });
      c.restore();
      /* 통 · 눈금 · 끝 */
      c.strokeStyle = 'rgba(225,240,255,.92)'; c.lineWidth = 4; c.beginPath(); c.moveTo(L - 14, STOP); c.lineTo(L, STOP); c.lineTo(L, SBOT); c.lineTo(SX - 18, SBOT + 26); c.lineTo(SX - 18, SBOT + 30); c.moveTo(R + 14, STOP); c.lineTo(R, STOP); c.lineTo(R, SBOT); c.lineTo(SX + 18, SBOT + 26); c.lineTo(SX + 18, SBOT + 30); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2; for (var y = SBOT - 30; y > STOP + 10; y -= 30) { c.beginPath(); c.moveTo(R - 4, y); c.lineTo(R - (y % 60 ? 14 : 26), y); c.stroke(); }
      /* 피스톤 · 막대 · 손잡이 */
      c.fillStyle = '#2b2f36'; rr(c, L + 2, top - 22, SW - 4, 22, 5); c.fill(); c.fillStyle = '#16181c'; c.fillRect(L + 2, top - 6, SW - 4, 6);
      c.fillStyle = 'rgba(235,240,248,.9)'; c.fillRect(SX - 9, hy, 18, top - 22 - hy);
      c.fillStyle = S.drag ? '#ffd60a' : '#e9edf3'; rr(c, SX - 80, hy - 18, 160, 22, 10); c.fill(); c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.stroke();
      if (!S.used) txt(c, '손잡이를 위아래로 끌어요', SX, hy - 30, '#ffd60a', 18, 'center', 800);
      /* 압력 센서 */
      var p = press(S.nd, S.V);
      c.strokeStyle = '#8a929e'; c.lineWidth = 5; c.beginPath(); c.moveTo(R, top + 18 > WS - 10 ? WS - 10 : top + 18); c.bezierCurveTo(R + 60, top + 18, GA.x - 140, GA.y + 120, GA.x - 70, GA.y + 90); c.stroke();
      c.fillStyle = '#1b2230'; c.beginPath(); c.arc(GA.x, GA.y, GA.r, 0, TAU); c.fill(); c.strokeStyle = '#c7d2e0'; c.lineWidth = 4; c.stroke();
      var ang = function (v) { return Math.PI * (.8 + 1.4 * cl((v - .4) / 1.6, 0, 1)); };
      for (var v = .5; v <= 2.01; v += .5) { var a = ang(v); c.strokeStyle = '#c7d2e0'; c.lineWidth = 3; c.beginPath(); c.moveTo(GA.x + Math.cos(a) * (GA.r - 8), GA.y + Math.sin(a) * (GA.r - 8)); c.lineTo(GA.x + Math.cos(a) * (GA.r - 22), GA.y + Math.sin(a) * (GA.r - 22)); c.stroke();
        txt(c, v.toFixed(1), GA.x + Math.cos(a) * (GA.r - 42), GA.y + Math.sin(a) * (GA.r - 42) + 6, '#c7d2e0', 15, 'center', 700); }
      var a1 = ang(1); c.strokeStyle = '#7cf29a'; c.lineWidth = 4; c.beginPath(); c.arc(GA.x, GA.y, GA.r - 4, a1 - .04, a1 + .04); c.stroke();
      var an = ang(p); c.strokeStyle = '#ffd60a'; c.lineWidth = 5; c.beginPath(); c.moveTo(GA.x, GA.y); c.lineTo(GA.x + Math.cos(an) * (GA.r - 26), GA.y + Math.sin(an) * (GA.r - 26)); c.stroke();
      c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(GA.x, GA.y, 8, 0, TAU); c.fill();
      txt(c, (Math.round(p * 10) / 10).toFixed(1) + ' 기압', GA.x, GA.y + GA.r + 36, '#fff', 24, 'center', 900);
      txt(c, '압력 센서', GA.x, GA.y - GA.r - 14, '#c7d2e0', 18, 'center', 800);
      /* 입자 수 */
      var bx = 906, by = 92; c.fillStyle = 'rgba(8,14,24,.85)'; rr(c, bx - 14, by - 30, 214, 196, 14); c.fill();
      txt(c, '이산화 탄소 입자', bx, by, '#c7d2e0', 18, 'left', 800);
      var nG = S.mol.filter(function (m) { return !m.w && m.tr !== 1; }).length, nW = NT - nG;
      co2M(c, bx + 18, by + 40, 7); txt(c, '기체 속 ' + nG + '개', bx + 44, by + 47, '#e8eef6', 20, 'left', 800);
      co2M(c, bx + 18, by + 84, 7); txt(c, '물속 ' + nW + '개', bx + 44, by + 91, '#9fd3ff', 20, 'left', 800);
      c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(bx, by + 110); c.lineTo(bx + 186, by + 110); c.stroke();
      txt(c, '모두 ' + NT + '개 (그대로)', bx, by + 142, '#7cf29a', 19, 'left', 800);
      /* 그래프: 압력 – 물속 입자 수 (손을 떼고 자리 잡은 점만) */
      var G = GR; c.fillStyle = 'rgba(8,14,24,.85)'; rr(c, G.x0 - 60, G.y0 - 50, G.x1 - G.x0 + 76, G.y1 - G.y0 + 110, 14); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(G.x0, G.y0); c.lineTo(G.x0, G.y1); c.lineTo(G.x1, G.y1); c.stroke();
      var X = function (v) { return G.x0 + (G.x1 - G.x0) * (v - .4) / 1.2; }, Y = function (n) { return G.y1 - (G.y1 - G.y0) * n / 20; };
      for (var t2 = .6; t2 <= 1.61; t2 += .2) txt(c, t2.toFixed(1), X(t2), G.y1 + 24, '#aeb8c6', 15, 'center', 700);
      for (var n2 = 0; n2 <= 20; n2 += 5) txt(c, '' + n2, G.x0 - 10, Y(n2) + 6, '#aeb8c6', 15, 'right', 700);
      txt(c, '압력(기압)', G.x1, G.y1 + 50, '#c7d2e0', 16, 'right', 800); txt(c, '물속 이산화 탄소 입자 수', G.x0 - 50, G.y0 - 18, '#c7d2e0', 16, 'left', 800);
      S.pts.forEach(function (q) { c.fillStyle = '#9fd3ff'; c.beginPath(); c.arc(X(q.p), Y(q.n), 6, 0, TAU); c.fill(); });
      if (!S.pts.length || S.pts.length === 1) txt(c, '피스톤을 움직이면 점이 찍혀요', (G.x0 + G.x1) / 2, (G.y0 + G.y1) / 2, 'rgba(255,255,255,.45)', 17, 'center', 700);
      if (S.msgT > 0) tagBox(c, S.msg, SX, 40, '#ffd60a', 18);
      txt(c, '입자 크기·개수 과장 · 온도는 실온으로 일정', W - 14, H - 12, 'rgba(255,255,255,.5)', 15, 'right', 600);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: (flags.pull ? 1 : 0) + (flags.push ? 1 : 0), pull: flags.pull, push: flags.push }; } };
  }

  window.PR3 = { createFizz: createFizz, createSyringe: createSyringe, CO2T: CO2T, co2: co2, o2: o2,
    bench: bench, beakerGlass: beakerGlass, tubeGlass: tubeGlass, tubePath: tubePath, wP: wP, co2M: co2M, o2M: o2M, bubble: bubble, thermo: thermo, ice: ice, steam: steam };
})();
