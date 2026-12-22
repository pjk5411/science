/* 지권의 변화 1차시 「지구계와 지권의 층상 구조」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   CR1.createSort : 지구계 나누기 — 여행지(산·바다) 풍경 속 카드 10장을 지권·수권·기권·생물권·외권 상자로 끌어 놓음. 틀리면 힌트와 함께 제자리로.
   CR1.createLink : 서로 영향을 주고받아요 — 현상 카드를 다섯 요소 사이의 선에 끌어 놓음(현상 중심, 물질 순환·에너지 이동은 다루지 않음).
   CR1.createDive : 지구 속으로 — 탐사 장치를 끌어 지표에서 지구 중심까지 내려감. 실제 비율 단면 + 0~60 km 확대 기둥.
                    지나간 깊이까지만 층이 드러나고, 깊이·층·상태·알아낸 방법(시추 / 지진파로 추정)이 바뀜. 대륙·바다 출발점 고르기.
   과학 약속
   - 지구 반지름 약 6400 km. 지각: 대륙 평균 약 35 km · 해양 평균 약 5 km, 고체(여러 가지 암석). 맨틀: ~약 2900 km, 고체, 지구 부피의 약 80 %.
     외핵: 약 2900~5100 km, 액체로 추정. 내핵: 약 5100 km~중심, 고체로 추정. 핵은 철·니켈 같은 금속 성분으로 추정. (교과서 대략값)
   - 가장 깊은 시추공 약 12 km(지각의 일부). 그보다 깊은 곳은 지진파로 간접 추정. 지진파의 특성은 다루지 않음.
   - 맨틀은 고체로 그림(녹은 마그마 바다처럼 그리지 않음). 외핵만 흐르는 무늬. 색만으로 구분하지 않고 무늬·이름을 함께 씀.
   - 빙하·지하수는 수권, 사람은 생물권. 생물권은 지권·수권·기권에 걸쳐 있음. 외권은 기권 바깥의 우주 공간.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2, F = 'px Pretendard Variable, Pretendard, system-ui';
  function rr(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + F; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function fit(c, s, x, y, mw, col, px, al, wt) { var p = px || 20; c.font = (wt || 700) + ' ' + p + F; while (p > 11 && c.measureText(s).width > mw) { p--; c.font = (wt || 700) + ' ' + p + F; } txt(c, s, x, y, col, p, al, wt); }
  function pill(c, s, x, y, col, px, bg) { px = px || 19; c.font = '800 ' + px + F; var w = c.measureText(s).width + 30; c.fillStyle = bg || 'rgba(10,14,22,.9)'; rr(c, x - w / 2, y - px * 1.25, w, px * 1.9, 12); c.fill(); txt(c, s, x, y, col, px, 'center', 800); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function hs(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function wrap(c, s, x, y, mw, lh, col, px, wt) { c.font = (wt || 700) + ' ' + px + F; var ws = s.split(' '), line = '', n = 0; ws.forEach(function (w) { var t = line ? line + ' ' + w : w; if (c.measureText(t).width > mw && line) { txt(c, line, x, y + n * lh, col, px, 'left', wt); n++; line = w; } else line = t; }); if (line) { txt(c, line, x, y + n * lh, col, px, 'left', wt); n++; } return n; }
  function fmt(n) { return Math.round(n).toLocaleString('ko-KR'); }

  /* ================= 그림 도구 ================= */
  /* 풍경·지구·층 무늬는 정밀 그림 도구(CRA, cr-art.js)로 그림 */
  /* 지구계 다섯 요소 기호 (색과 모양을 함께) */
  var SPH = [
    { k: 'geo', n: '지권', s: '땅', col: '#c98a4b', bg: '#4a3220' },
    { k: 'hyd', n: '수권', s: '물', col: '#5fb4ff', bg: '#163b5e' },
    { k: 'atm', n: '기권', s: '공기', col: '#cfe7ff', bg: '#2c4056' },
    { k: 'bio', n: '생물권', s: '생물', col: '#7ee07a', bg: '#1f4a24' },
    { k: 'ext', n: '외권', s: '우주', col: '#c9a7ff', bg: '#2a2050' }];
  function icon(c, k, x, y, r, t) {
    t = t || 0; c.save(); c.translate(x, y);
    if (k === 'geo') { c.fillStyle = '#8a5a34'; c.beginPath(); c.moveTo(-r, r * .55); c.lineTo(-r * .35, -r * .55); c.lineTo(0, -r * .15); c.lineTo(r * .4, -r * .7); c.lineTo(r, r * .55); c.closePath(); c.fill(); c.strokeStyle = '#d8a874'; c.lineWidth = r * .1; c.beginPath(); c.moveTo(-r * .7, r * .2); c.lineTo(r * .75, r * .2); c.moveTo(-r * .5, r * .42); c.lineTo(r * .85, r * .42); c.stroke(); }
    else if (k === 'hyd') { c.fillStyle = '#5fb4ff'; c.beginPath(); c.moveTo(0, -r * .85); c.bezierCurveTo(r * .65, -r * .05, r * .6, r * .7, 0, r * .72); c.bezierCurveTo(-r * .6, r * .7, -r * .65, -r * .05, 0, -r * .85); c.fill(); c.strokeStyle = '#e6f4ff'; c.lineWidth = r * .1; c.beginPath(); c.arc(-r * .18, r * .2, r * .3, 2.4, 3.6); c.stroke(); }
    else if (k === 'atm') { c.strokeStyle = '#e8f4ff'; c.lineWidth = r * .13; c.lineCap = 'round'; for (var i = 0; i < 3; i++) { var yy = -r * .45 + i * r * .42, o = Math.sin(t * 2 + i) * r * .08; c.beginPath(); c.moveTo(-r * .8 + o, yy); c.lineTo(r * .35 + o, yy); c.arc(r * .35 + o, yy - r * .18, r * .18, Math.PI / 2, -Math.PI * .9, true); c.stroke(); } }
    else if (k === 'bio') { c.fillStyle = '#6ad36a'; c.beginPath(); c.moveTo(-r * .7, r * .6); c.bezierCurveTo(-r * .8, -r * .4, r * .2, -r * .9, r * .78, -r * .72); c.bezierCurveTo(r * .7, r * .1, -r * .1, r * .7, -r * .7, r * .6); c.fill(); c.strokeStyle = '#1f5a22'; c.lineWidth = r * .09; c.beginPath(); c.moveTo(-r * .7, r * .6); c.quadraticCurveTo(0, 0, r * .6, -r * .56); c.stroke(); }
    else { c.fillStyle = '#ffd66b'; c.beginPath(); for (var p = 0; p < 10; p++) { var a = -Math.PI / 2 + p * TAU / 10, rd = p % 2 ? r * .3 : r * .72; c.lineTo(Math.cos(a) * rd - r * .2, Math.sin(a) * rd - r * .15); } c.closePath(); c.fill(); dot(c, r * .5, r * .45, r * .26, '#c9a7ff'); c.strokeStyle = '#efe2ff'; c.lineWidth = r * .06; c.beginPath(); c.ellipse(r * .5, r * .45, r * .44, r * .12, -.4, 0, TAU); c.stroke(); }
    c.restore();
  }

  /* ---- 지구 단면 · 층 ---- */
  var RE = 6400, OUT = 2900, INN = 5100;
  var LAY = [
    { k: 'crust', n: '지각', st: '고체', mat: '여러 가지 암석', col: '#a06a3c', col2: '#6e4422' },
    { k: 'mantle', n: '맨틀', st: '고체', mat: '지각보다 밀도가 큰 암석', col: '#8a4a2e', col2: '#5a2c1a' },
    { k: 'outer', n: '외핵', st: '액체로 추정', mat: '철·니켈 같은 금속으로 추정', col: '#e0953a', col2: '#b8661c' },
    { k: 'inner', n: '내핵', st: '고체로 추정', mat: '철·니켈 같은 금속으로 추정', col: '#f2d68a', col2: '#c9a74a' }];
  function layerAt(d, cb) { return d < cb ? 0 : d < OUT ? 1 : d < INN ? 2 : 3; }
  /* 층 무늬: 맨틀 = 고체 암석 알갱이(녹은 것처럼 그리지 않음), 외핵 = 흐르는 액체 금속, 내핵 = 단단한 금속 */
  function shell(c, cx, cy, r0, r1, L) { CRA.layer(c, cx, cy, r0, r1, L.k); }
  /* 상태 작은 그림: 고체(제자리 떨림) / 액체(자리를 바꾸며 움직임) */
  function stateBox(c, x, y, w, h, li, t) {
    var L = LAY[li]; rr(c, x, y, w, h, 12); c.fillStyle = 'rgba(0,0,0,.35)'; c.fill(); c.save(); rr(c, x, y, w, h, 12); c.clip();
    var liq = li === 2, n = 0, col = li >= 2 ? '#d9c38a' : (li === 0 ? '#c79a6e' : '#a8735a');
    for (var r = 0; r < 4; r++) for (var k = 0; k < 6; k++) { n++; var bx = x + 20 + k * (w - 40) / 5, by = y + 18 + r * (h - 36) / 3, ox, oy;
      if (liq) { ox = Math.sin(t * .9 + n * 1.7) * 16 + Math.sin(t * .37 + n) * 10; oy = Math.cos(t * .8 + n * 2.3) * 9; } else { ox = Math.sin(t * 9 + n * 2.1) * 1.6; oy = Math.cos(t * 8 + n * 1.3) * 1.6; }
      dot(c, bx + ox, by + oy, 8.5, col); c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 1.5; c.stroke(); }
    c.restore();
  }

  /* ================= 1. 지구계 나누기 ================= */
  function createSort() {
    var W = 1120, H = 760, TOP = 460;
    var BOX = SPH.map(function (s, i) { return { x: 12 + i * 221, y: 520, w: 210, h: 228, s: s, i: i, got: [] }; });
    var IT = [
      { n: '바위 봉우리', a: 0, x: 250, y: 96, h: '바위는 땅을 이루는 단단한 물질이에요' },
      { n: '모래사장의 모래', a: 0, x: 930, y: 432, h: '모래는 바위가 잘게 부서진 알갱이예요' },
      { n: '동해 바닷물', a: 1, x: 930, y: 346, h: '지구에 있는 물이에요' },
      { n: '계곡물', a: 1, x: 392, y: 312, h: '지구에 있는 물이에요' },
      { n: '남극의 빙하', a: 1, x: 112, y: 172, h: '빙하는 무엇이 얼어서 생겼을까요?' },
      { n: '땅속 지하수', a: 1, x: 220, y: 440, h: '땅속에 있어도 무엇인지 생각해 봐요' },
      { n: '시원한 바람', a: 2, x: 580, y: 128, h: '바람은 무엇이 움직이는 것일까요?' },
      { n: '산의 야생화', a: 3, x: 566, y: 322, h: '살아 있는 것이에요' },
      { n: '갈매기', a: 3, x: 840, y: 182, h: '살아 있는 것이에요' },
      { n: '등산하는 나', a: 3, x: 452, y: 236, h: '사람도 살아 있는 생물이에요' },
      { n: '달이 있는 우주 공간', a: 4, x: 930, y: 64, h: '공기가 있는 곳(대기)의 바깥은 어디일까요?' }];
    var S, logs = [], g = null, clock = 0;
    function reset() { S = { it: IT.map(function (o, i) { return { o: o, i: i, x: o.x, y: o.y, box: -1, back: 0, miss: 0 }; }), msg: '카드를 끌어 알맞은 상자에 넣어요', mt: 4, ok: 0, shake: -1, st: 0 }; BOX.forEach(function (b) { b.got = []; }); g = null; }
    reset();
    function say(m, d) { S.msg = m; S.mt = d || 3.4; }
    function cw(c, s) { c.font = '800 19' + F; return Math.max(110, c.measureText(s).width + 30); }
    var MC = document.createElement('canvas').getContext('2d');
    function hit(x, y) { for (var i = S.it.length - 1; i >= 0; i--) { var q = S.it[i]; if (q.box >= 0) continue; var w = cw(MC, q.o.n); if (x > q.x - w / 2 - 8 && x < q.x + w / 2 + 8 && y > q.y - 28 && y < q.y + 22) return q; } return null; }
    function down(x, y) { var q = hit(x, y); if (!q) return false; g = { q: q, dx: q.x - x, dy: q.y - y }; S.it.splice(S.it.indexOf(q), 1); S.it.push(q); return true; }
    function move(x, y) { if (!g) return; g.q.x = cl(x + g.dx, 60, W - 60); g.q.y = cl(y + g.dy, 30, H - 20); }
    function up() {
      if (!g) return; var q = g.q; g = null;
      var b = BOX.filter(function (b) { return q.x > b.x && q.x < b.x + b.w && q.y > b.y - 20 && q.y < b.y + b.h; })[0];
      if (!b) { if (q.y > TOP) { q.back = 1; } return; }
      if (b.i === q.o.a) { q.box = b.i; b.got.push(q); S.ok++; logs.push('<b>' + q.o.n + '</b> → ' + SPH[b.i].n + (q.miss ? ' (다시 해서 맞힘)' : '')); say(S.ok === IT.length ? '모두 나눴어요! 상자마다 무엇이 모였는지 비교해 봐요' : SPH[b.i].n + '에 넣었어요', 3); }
      else { q.miss++; q.back = 1; S.shake = b.i; S.st = .5; say('힌트 · ' + q.o.h, 4.5); logs.push('<span style="color:#ffb4a8">' + q.o.n + ' → ' + SPH[b.i].n + '? 다시 생각해 봐요</span>'); }
    }
    function step(dt) { clock += dt; if (S.mt > 0) S.mt -= dt; if (S.st > 0) S.st -= dt; S.it.forEach(function (q) { if (q.back) { q.x += (q.o.x - q.x) * Math.min(1, dt * 9); q.y += (q.o.y - q.y) * Math.min(1, dt * 9); if (Math.hypot(q.o.x - q.x, q.o.y - q.y) < 1) { q.x = q.o.x; q.y = q.o.y; q.back = 0; } } }); }
    function land(c, t) {
      c.save(); rr(c, 8, 8, W - 16, TOP - 8, 18); c.clip(); c.save(); c.translate(8, 8); c.scale((W - 16) / 1120, (TOP - 8) / 460);
      CRA.scene(c, t, { space: 1, soil: 'gw', trail: 1 });
      /* 다음 여행지 사진: 남극의 빙하 */
      c.save(); c.translate(36, 20); c.rotate(-.04); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 10; c.fillStyle = '#f4f4f0'; c.fillRect(0, 0, 152, 122); c.shadowBlur = 0; CRA.glacier(c, 7, 7, 138, 90); txt(c, '다음 여행지', 76, 115, '#333', 15, 'center', 800); c.restore();
      c.restore(); c.restore();
    }
    function draw(c) {
      var t = clock; c.clearRect(0, 0, W, H); c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H); land(c, t);
      BOX.forEach(function (b) {
        var sx = S.shake === b.i && S.st > 0 ? Math.sin(S.st * 60) * 6 : 0;
        c.save(); c.translate(sx, 0); rr(c, b.x, b.y, b.w, b.h, 16); c.fillStyle = b.s.bg; c.fill(); c.strokeStyle = b.s.col; c.lineWidth = 3; c.stroke();
        icon(c, b.s.k, b.x + 34, b.y + 32, 22, t); txt(c, b.s.n, b.x + 62, b.y + 32, '#fff', 25, 'left', 900); txt(c, b.s.s, b.x + 64, b.y + 56, b.s.col, 17, 'left', 700);
        b.got.forEach(function (q, j) { var yy = b.y + 88 + j * 34; c.fillStyle = 'rgba(255,255,255,.12)'; rr(c, b.x + 8, yy - 22, b.w - 16, 30, 9); c.fill(); fit(c, q.o.n, b.x + b.w / 2, yy, b.w - 26, '#fff', 17, 'center', 700); });
        c.restore();
      });
      S.it.forEach(function (q) { if (q.box >= 0) return; var w = cw(c, q.o.n), on = g && g.q === q; c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = on ? 18 : 8; rr(c, q.x - w / 2, q.y - 24, w, 38, 12); c.fillStyle = on ? '#ffe27a' : 'rgba(255,255,255,.95)'; c.fill(); c.restore(); c.strokeStyle = '#ffd60a'; c.lineWidth = 2.5; rr(c, q.x - w / 2, q.y - 24, w, 38, 12); c.stroke(); txt(c, q.o.n, q.x, q.y + 2, '#1b2430', 19, 'center', 800); });
      if (S.mt > 0) pill(c, S.msg, W / 2, 500, '#ffe27a', 19);
      txt(c, S.ok + ' / ' + IT.length, W - 22, 498, '#a1a1a8', 18, 'right', 700);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: S.ok }; }, _: function () { return S; } };
  }

  /* ================= 2. 서로 영향을 주고받아요 ================= */
  var LINKS = [
    { t: '강물이 흐르며 강가의 땅을 깎아요', a: [1, 0] },
    { t: '화산재가 햇빛을 가려 기온이 낮아져요', a: [0, 2] },
    { t: '나무가 공기를 깨끗하게 해요', a: [3, 2] },
    { t: '바람이 불어 바다에 파도가 일어요', a: [2, 1] },
    { t: '비가 오지 않으면 강물이 줄어 식물이 말라요', a: [1, 3] },
    { t: '우주에서 운석이 떨어져 땅에 큰 구덩이가 생겨요', a: [4, 0] }];
  function createLink() {
    var W = 1120, H = 760, CX = 330, CY = 390, RN = 250, NR = 62;
    var ND = SPH.map(function (s, i) { var a = -Math.PI / 2 + i * TAU / 5; return { x: CX + Math.cos(a) * RN, y: CY + Math.sin(a) * RN, s: s, i: i }; });
    var ED = []; for (var i = 0; i < 5; i++) for (var j = i + 1; j < 5; j++) ED.push({ a: i, b: j, on: [] });
    var CARD = LINKS.map(function (o, k) { return { o: o, k: k, x0: 908, y0: 72 + k * 106 }; });
    var S, logs = [], g = null, clock = 0;
    function reset() { S = { c: CARD.map(function (q) { return { q: q, x: q.x0, y: q.y0, done: false, back: 0, miss: 0 }; }), hov: null, msg: '현상 카드를 끌어, 서로 영향을 주고받는 두 요소 사이의 선에 놓아요', mt: 5, ok: 0, pulse: null, pt: 0 }; ED.forEach(function (e) { e.on = []; }); g = null; }
    reset();
    function say(m, d) { S.msg = m; S.mt = d || 3.6; }
    function segD(px, py, e) { var A = ND[e.a], B = ND[e.b], vx = B.x - A.x, vy = B.y - A.y, u = cl(((px - A.x) * vx + (py - A.y) * vy) / (vx * vx + vy * vy), .15, .85); return Math.hypot(A.x + vx * u - px, A.y + vy * u - py); }
    function near(x, y) { var best = null, bd = 56; ED.forEach(function (e) { var d = segD(x, y, e); if (d < bd) { bd = d; best = e; } }); return best; }
    function down(x, y) { for (var k = S.c.length - 1; k >= 0; k--) { var q = S.c[k]; if (q.done) continue; if (Math.abs(x - q.x) < 196 && Math.abs(y - q.y) < 46) { g = { q: q, dx: q.x - x, dy: q.y - y }; return true; } } return false; }
    function move(x, y) { if (!g) return; g.q.x = cl(x + g.dx, 120, W - 60); g.q.y = cl(y + g.dy, 40, H - 40); S.hov = near(g.q.x - 150, g.q.y); }
    function up() {
      if (!g) return; var q = g.q, e = S.hov; g = null; S.hov = null;
      if (!e) { q.back = 1; return; }
      var A = q.q.o.a, ok = (e.a === Math.min(A[0], A[1]) && e.b === Math.max(A[0], A[1]));
      var nm = SPH[e.a].n + ' ↔ ' + SPH[e.b].n;
      if (ok) { q.done = true; e.on.push(q.q.k); S.ok++; S.pulse = e; S.pt = 1.6; logs.push('<b>' + q.q.o.t + '</b><br>→ ' + nm); say(S.ok === LINKS.length ? '모두 이었어요! 지구계의 요소는 서로 영향을 주고받아요' : nm + ' 사이에 놓았어요', 3.4); }
      else { q.miss++; q.back = 1; say('힌트 · 이 현상에서 무엇이 무엇을 바꾸었는지 두 가지를 찾아봐요', 4.2); logs.push('<span style="color:#ffb4a8">' + q.q.o.t + ' → ' + nm + '? 다시 생각해 봐요</span>'); }
    }
    function step(dt) { clock += dt; if (S.mt > 0) S.mt -= dt; if (S.pt > 0) S.pt -= dt; S.c.forEach(function (q) { if (q.back) { q.x += (q.q.x0 - q.x) * Math.min(1, dt * 9); q.y += (q.q.y0 - q.y) * Math.min(1, dt * 9); if (Math.hypot(q.q.x0 - q.x, q.q.y0 - q.y) < 1) { q.x = q.q.x0; q.y = q.q.y0; q.back = 0; } } }); }
    function draw(c) {
      var t = clock; c.clearRect(0, 0, W, H); c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
      c.save(); rr(c, 8, 8, 650, H - 16, 18); c.clip(); var bg = c.createRadialGradient(CX, CY, 40, CX, CY, 420); bg.addColorStop(0, '#16324c'); bg.addColorStop(1, '#0a1622'); c.fillStyle = bg; c.fillRect(0, 0, 660, H); c.restore();
      ED.forEach(function (e) { var A = ND[e.a], B = ND[e.b], lit = e.on.length > 0, hv = S.hov === e;
        c.strokeStyle = hv ? '#ffd60a' : lit ? '#7cf29a' : 'rgba(255,255,255,.18)'; c.lineWidth = hv ? 8 : lit ? 7 : 3; c.setLineDash(lit || hv ? [] : [10, 10]); c.beginPath(); c.moveTo(A.x, A.y); c.lineTo(B.x, B.y); c.stroke(); c.setLineDash([]);
        if (lit) { var mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2; e.on.forEach(function (k, j) { dot(c, mx + j * 30 - (e.on.length - 1) * 15, my, 17, '#1d3b26'); c.strokeStyle = '#7cf29a'; c.lineWidth = 3; c.beginPath(); c.arc(mx + j * 30 - (e.on.length - 1) * 15, my, 17, 0, TAU); c.stroke(); txt(c, String.fromCharCode(9312 + k), mx + j * 30 - (e.on.length - 1) * 15, my + 8, '#fff', 22, 'center', 900); }); } });
      ND.forEach(function (n) { var pr = S.pt > 0 && S.pulse && (S.pulse.a === n.i || S.pulse.b === n.i) ? 1 + .12 * Math.sin(S.pt * 12) : 1, r = NR * pr;
        c.save(); c.shadowColor = n.s.col; c.shadowBlur = pr > 1 ? 30 : 10; dot(c, n.x, n.y, r, n.s.bg); c.restore(); c.strokeStyle = n.s.col; c.lineWidth = 4; c.beginPath(); c.arc(n.x, n.y, r, 0, TAU); c.stroke();
        icon(c, n.s.k, n.x, n.y - 12, 26, t); txt(c, n.s.n, n.x, n.y + 40, '#fff', 22, 'center', 900); });
      S.c.forEach(function (q) { if (q.done) return; var on = g && g.q === q, w = 392, h = 92, x = q.x - w / 2, y = q.y - h / 2;
        c.save(); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = on ? 22 : 6; rr(c, x, y, w, h, 14); c.fillStyle = on ? '#fff3b0' : '#f4f6f8'; c.fill(); c.restore(); c.strokeStyle = '#ffd60a'; c.lineWidth = on ? 4 : 2; rr(c, x, y, w, h, 14); c.stroke();
        txt(c, String.fromCharCode(9312 + q.q.k), x + 26, y + 38, '#b8860b', 26, 'center', 900); wrap(c, q.q.o.t, x + 50, y + 34, w - 64, 28, '#1b2430', 21, 800);
        if (on) { arrow(c, x - 4, q.y, x - 140, q.y, '#ffd60a'); } });
      if (S.mt > 0) pill(c, S.msg, 330, H - 34, '#ffe27a', 18);
    }
    function arrow(c, x1, y1, x2, y2, col) { c.strokeStyle = col; c.lineWidth = 4; c.setLineDash([8, 8]); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 + 12, y2); c.stroke(); c.setLineDash([]); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 + 13, y2 - 7); c.lineTo(x2 + 13, y2 + 7); c.fill(); }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: S.ok }; }, _: function () { return S; } };
  }

  /* ================= 3. 지구 속으로 ================= */
  function createDive() {
    var W = 1120, H = 760, CX = 330, CY = 402, R = 314, ZX = 680, ZY = 96, ZW = 428, ZH = 300, Z0 = 150, ZK = 4, DRILL = 12;
    var S, logs = [], g = null, clock = 0;
    function reset() { S = { d: 0, max: 0, mode: 0, cb: 35, found: [0, 0, 0, 0], crustM: [0, 0], center: 0, moved: false, drillMsg: false, msg: '노란 탐사 장치를 아래로 끌어 보세요', mt: 5, flash: 0 }; g = null; }
    reset();
    function say(m, d) { S.msg = m; S.mt = d || 3.6; }
    function cbOf(m) { return m ? 5 : 35; }
    function mainY(d) { return CY - R + d / RE * R; }
    function zoomY(d) { return ZY + Z0 - 48 + d * ZK; }
    var BT = [{ x: ZX, y: 18, w: 206, h: 56, m: 0, n: '대륙에서 출발' }, { x: ZX + 222, y: 18, w: 206, h: 56, m: 1, n: '바다에서 출발' }];
    function setD(d) {
      d = cl(d, 0, RE); var prev = S.d; S.d = d; if (d > 0.3) S.moved = true; S.max = Math.max(S.max, d);
      var la = layerAt(Math.min(prev, d), S.cb), lb = layerAt(Math.max(prev, d), S.cb);
      if (S.moved) for (var li = la; li <= lb; li++) if (!S.found[li]) { S.found[li] = 1; S.flash = 1.2; var L = LAY[li]; logs.push('새 층 · <b>' + L.n + '</b> · ' + L.st + (li ? ' · 깊이 약 ' + fmt(li === 1 ? S.cb : li === 2 ? OUT : INN) + ' km부터' : '')); }
      if (prev < S.cb && d >= S.cb && !S.crustM[S.mode]) { S.crustM[S.mode] = 1; logs.push((S.mode ? '해양' : '대륙') + ' 지각의 두께 · <b>약 ' + S.cb + ' km</b>'); }
      if (prev <= DRILL && d > DRILL && !S.drillMsg) { S.drillMsg = true; logs.push('시추는 약 <b>12 km</b>까지 · 더 깊은 곳은 지진파로 추정해요'); say('여기부터는 지진파로 알아낸 모습이에요', 4); }
      if (d >= RE - 1 && !S.center) { S.center = 1; logs.push('<b>지구 중심</b> 도착 · 약 6,400 km'); }
    }
    function down(x, y) {
      for (var i = 0; i < 2; i++) { var b = BT[i]; if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { if (S.mode !== b.m) { S.mode = b.m; S.cb = cbOf(b.m); setD(0); S.d = 0; say(b.m ? '바다 밑 땅(해저)에서 출발해요' : '대륙의 땅에서 출발해요', 3); } return true; } }
      var py = mainY(S.d); if (Math.hypot(x - CX, y - py) < 46 || (Math.abs(x - CX) < 40 && y > CY - R - 30 && y < CY + 10)) { g = 'm'; setD((y - (CY - R)) / R * RE); return true; }
      if (x > ZX && x < ZX + ZW && y > ZY + Z0 - 60 && y < ZY + ZH) { g = 'z'; if (S.d <= 62) setD((y - (ZY + Z0 - 48)) / ZK); return true; }
      return false;
    }
    function move(x, y) { if (g === 'm') setD((y - (CY - R)) / R * RE); else if (g === 'z') { var d = (y - (ZY + Z0 - 48)) / ZK; if (S.d <= 62 || d < 62) setD(cl(d, 0, 62)); } }
    function up() { g = null; }
    function step(dt) { clock += dt; if (S.mt > 0) S.mt -= dt; if (S.flash > 0) S.flash -= dt; }
    function earth(c, t) {
      /* 아직 모르는 곳 */
      var u = c.createRadialGradient(CX, CY, 10, CX, CY, R); u.addColorStop(0, '#1f2530'); u.addColorStop(1, '#2b3442'); dot(c, CX, CY, R, '#2b3442'); c.fillStyle = u; c.beginPath(); c.arc(CX, CY, R, 0, TAU); c.fill();
      var cb = S.cb, rv = S.max;
      /* 지나간 깊이까지 층이 드러남 (층은 둥글게 이어져 있다고 봄) */
      var shells = [[RE - INN, 0, 3], [RE - OUT, RE - INN, 2], [RE - cb, RE - OUT, 1], [RE, RE - cb, 0]];
      shells.forEach(function (s) { var li = s[2], top = li === 0 ? 0 : li === 1 ? cb : li === 2 ? OUT : INN; if (rv <= top) return; var r1 = s[0] / RE * R, r0 = Math.max(s[1] / RE * R, (RE - rv) / RE * R);
        if (li === 0) { c.strokeStyle = LAY[0].col; c.lineWidth = 3; c.beginPath(); c.arc(CX, CY, R - 1, 0, TAU); c.stroke(); return; }
        shell(c, CX, CY, r0, r1, LAY[li], t); });
      /* 모르는 곳 표시 */
      if (rv < RE - 40) { var rr0 = (RE - rv) / RE * R; c.fillStyle = 'rgba(255,255,255,.28)'; c.font = '900 ' + Math.min(110, rr0 * .7) + F; c.textAlign = 'center'; c.fillText('?', CX, CY + Math.min(110, rr0 * .7) * .35); }
      /* 바깥 테두리와 표면 */
      c.strokeStyle = '#5ba6e6'; c.lineWidth = 3; c.beginPath(); c.arc(CX, CY, R + 2, 0, TAU); c.stroke();
      /* 경계 깊이 · 층 이름 (지나간 뒤에만) */
      [[cb, 1], [OUT, 2], [INN, 3]].forEach(function (b) { if (rv < b[0]) return; if (b[1] > 1) { var r = (RE - b[0]) / RE * R; c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 1.5; c.setLineDash([6, 6]); c.beginPath(); c.arc(CX, CY, r, 0, TAU); c.stroke(); c.setLineDash([]); fit(c, '약 ' + fmt(b[0]) + ' km', CX + r * .7 + 12, CY - r * .7 + 4, 140, '#fff', 17, 'left', 800); } });
      var NP = [[1, (RE - (cb + OUT) / 2) / RE * R], [2, (RE - (OUT + INN) / 2) / RE * R], [3, 0]];
      NP.forEach(function (p) { if (!S.found[p[0]]) return; var y = p[0] === 3 ? CY + 6 : CY + p[1]; pill(c, LAY[p[0]].n, CX - (p[0] === 3 ? 0 : 0), y + 8, '#fff', 20, 'rgba(10,12,18,.72)'); });
      if (S.found[0]) { pill(c, '지각 (아주 얇아요)', CX - 210, CY - R + 70, '#ffd9b0', 17, 'rgba(10,12,18,.78)'); c.strokeStyle = '#ffd9b0'; c.lineWidth = 2; c.beginPath(); c.moveTo(CX - 160, CY - R + 50); c.lineTo(CX - 90, CY - R + 18); c.stroke(); }
      /* 탐사 줄 · 장치 */
      var py = mainY(S.d); c.strokeStyle = 'rgba(255,214,10,.85)'; c.lineWidth = 3; c.setLineDash([8, 7]); c.beginPath(); c.moveTo(CX, CY - R - 8); c.lineTo(CX, py); c.stroke(); c.setLineDash([]);
      probe(c, CX, py, 1, t);
      txt(c, '실제 비율로 그린 지구 단면', 22, 40, '#cfd8e3', 21, 'left', 800);
      if (!S.moved) { c.save(); c.globalAlpha = .6 + .4 * Math.sin(t * 4); txt(c, '아래로 끌어요 ↓', CX + 70, CY - R + 56, '#ffd60a', 20, 'left', 900); c.restore(); }
    }
    function probe(c, x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = 'rgba(255,214,10,.18)'; c.beginPath(); c.arc(0, 0, 30 + 3 * Math.sin(t * 4), 0, TAU); c.fill();
      var g2 = c.createLinearGradient(-12, 0, 12, 0); g2.addColorStop(0, '#c99a00'); g2.addColorStop(.5, '#ffe36a'); g2.addColorStop(1, '#b38600'); c.fillStyle = g2; c.beginPath(); c.moveTo(0, 22); c.lineTo(-12, 6); c.lineTo(-12, -18); c.quadraticCurveTo(0, -26, 12, -18); c.lineTo(12, 6); c.closePath(); c.fill(); c.strokeStyle = '#5a4300'; c.lineWidth = 2; c.stroke(); dot(c, 0, -6, 5, '#28465e'); c.restore(); }
    function zoom(c, t) {
      c.save(); rr(c, ZX, ZY, ZW, ZH, 16); c.clip(); c.fillStyle = '#121a24'; c.fillRect(ZX, ZY, ZW, ZH);
      var y0 = zoomY(0), cb = S.cb, rv = Math.min(S.max, 62);
      /* 땅 위: 대륙 = 산과 시추 장치, 바다 = 바닷물(수권) */
      if (S.mode) { var sg = c.createLinearGradient(0, ZY, 0, y0); sg.addColorStop(0, '#2d78b4'); sg.addColorStop(1, '#123f62'); c.fillStyle = sg; c.fillRect(ZX, ZY, ZW, y0 - ZY); txt(c, '바닷물 (수권 · 지권 아님)', ZX + 14, ZY + 28, '#d7ecff', 16, 'left', 800); }
      else { var kg = c.createLinearGradient(0, ZY, 0, y0); kg.addColorStop(0, '#4f8cc8'); kg.addColorStop(1, '#bcdcef'); c.fillStyle = kg; c.fillRect(ZX, ZY, ZW, y0 - ZY);
        var gg = c.createLinearGradient(0, y0 - 14, 0, y0); gg.addColorStop(0, '#6f9a48'); gg.addColorStop(1, '#3f6a2e'); c.fillStyle = gg; c.fillRect(ZX, y0 - 8, ZW, 8); }
      /* 시추 탑 */
      var rx = ZX + 110; if (S.mode) { c.fillStyle = '#5c6470'; c.fillRect(rx - 40, ZY + 40, 80, 9); c.strokeStyle = '#c7cdd4'; c.lineWidth = 3; c.beginPath(); c.moveTo(rx, ZY + 49); c.lineTo(rx, y0); c.stroke(); CRA.rig(c, rx, ZY + 40, .2); } else CRA.rig(c, rx, y0 - 6, .26);
      /* 땅속: 아직 모르는 곳은 어둡게 */
      c.fillStyle = '#242c37'; c.fillRect(ZX, y0, ZW, ZH);
      if (S.moved) { var cBot = Math.min(rv, cb); CRA.rect(c, ZX, y0, ZW, cBot * ZK, 'crust');
        if (rv > cb) { CRA.rect(c, ZX, y0 + cb * ZK, ZW, (rv - cb) * ZK, 'mantle');
          c.strokeStyle = '#fff'; c.lineWidth = 2; c.setLineDash([8, 6]); c.beginPath(); c.moveTo(ZX, y0 + cb * ZK); c.lineTo(ZX + ZW, y0 + cb * ZK); c.stroke(); c.setLineDash([]); pill(c, '지각 | 맨틀 경계 · 약 ' + cb + ' km', ZX + 286, y0 + cb * ZK + 6, '#fff', 15, 'rgba(10,12,18,.8)'); } }
      /* 시추관: 12 km 까지만 */
      var dd = Math.min(S.d, DRILL); c.strokeStyle = '#d0d6de'; c.lineWidth = 4; c.beginPath(); c.moveTo(rx, y0); c.lineTo(rx, y0 + dd * ZK); c.stroke();
      if (S.max > DRILL) { c.strokeStyle = '#ffd60a'; c.lineWidth = 2; c.beginPath(); c.moveTo(rx - 22, y0 + DRILL * ZK); c.lineTo(rx + 22, y0 + DRILL * ZK); c.stroke(); txt(c, '가장 깊은 시추공 약 12 km', rx + 28, y0 + DRILL * ZK + 6, '#ffe27a', 15, 'left', 800); }
      if (S.d <= 62) { var zy = zoomY(S.d); c.strokeStyle = 'rgba(255,214,10,.8)'; c.lineWidth = 2; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(ZX + 300, y0); c.lineTo(ZX + 300, zy); c.stroke(); c.setLineDash([]); probe(c, ZX + 300, zy, .8, t); }
      /* 눈금 */
      for (var k = 0; k <= 60; k += 10) { var ty = zoomY(k); if (ty > ZY + ZH - 4) continue; c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(ZX + ZW - 16, ty); c.lineTo(ZX + ZW, ty); c.stroke(); txt(c, k + '', ZX + ZW - 20, ty + 6, '#cfd8e3', 14, 'right', 700); }
      c.restore(); c.strokeStyle = '#3c4b5c'; c.lineWidth = 3; rr(c, ZX, ZY, ZW, ZH, 16); c.stroke();
      pill(c, '확대: 지표 ~ 약 60 km', ZX + ZW / 2, ZY + ZH - 12, '#cfd8e3', 15, 'rgba(10,12,18,.8)');
    }
    function panel(c, t) {
      var x = ZX, y = 412, w = ZW, h = 336; rr(c, x, y, w, h, 16); c.fillStyle = '#16202c'; c.fill();
      if (!S.moved) { wrap(c, '탐사 장치를 끌면 깊이와 그곳의 모습이 여기에 나와요.', x + 22, y + 52, w - 44, 32, '#a1a1a8', 22, 700); return; }
      var li = layerAt(S.d, S.cb), L = LAY[li];
      txt(c, '깊이', x + 22, y + 40, '#a1a1a8', 18, 'left', 700); txt(c, '약 ' + fmt(S.d) + ' km', x + 22, y + 84, '#fff', 38, 'left', 900);
      txt(c, L.n, x + w - 22, y + 84, '#ffd60a', 38, 'right', 900);
      txt(c, '상태 · ' + L.st, x + 22, y + 126, '#fff', 22, 'left', 800); fit(c, L.mat, x + 22, y + 158, 250, '#cfd8e3', 18, 'left', 700);
      stateBox(c, x + 270, y + 104, 138, 84, li, t);
      var dir = S.d <= DRILL; rr(c, x + 18, y + 206, w - 36, 56, 12); c.fillStyle = dir ? '#1f3d2a' : '#3a2f12'; c.fill();
      fit(c, dir ? '시추로 직접 확인할 수 있는 깊이' : '지진파로 알아낸 모습 (추정)', x + w / 2, y + 242, w - 60, dir ? '#7cf29a' : '#ffd60a', 21, 'center', 800);
      var nf = S.found.reduce(function (a, b) { return a + b; }, 0); txt(c, '찾은 층 ' + nf + ' / 4', x + 22, y + 300, '#a1a1a8', 19, 'left', 700); txt(c, '지각 두께: 대륙 ' + (S.crustM[0] ? '✓' : '·') + '  바다 ' + (S.crustM[1] ? '✓' : '·'), x + w - 22, y + 300, '#a1a1a8', 19, 'right', 700);
    }
    function draw(c) {
      var t = clock; c.clearRect(0, 0, W, H); c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
      c.save(); rr(c, 8, 8, 652, H - 16, 18); c.clip(); c.fillStyle = '#05080f'; c.fillRect(0, 0, 660, H); for (var i = 0; i < 40; i++) dot(c, hs(i) * 660, hs(i * 3) * H, 1 + hs(i * 7), 'rgba(255,255,255,.5)'); earth(c, t); c.restore();
      BT.forEach(function (b) { var on = S.mode === b.m; rr(c, b.x, b.y, b.w, b.h, 14); c.fillStyle = on ? '#0a84ff' : '#1c2733'; c.fill(); c.strokeStyle = on ? '#9fd3ff' : '#3c4b5c'; c.lineWidth = 2.5; c.stroke(); txt(c, (on ? '● ' : '○ ') + b.n, b.x + b.w / 2, b.y + 37, '#fff', 21, 'center', 800); });
      zoom(c, t); panel(c, t);
      if (S.mt > 0) pill(c, S.msg, CX, H - 34, '#ffe27a', 17);
      txt(c, '탐사 장치·글자 크기는 과장', 650, 64, '#8a96a3', 15, 'right', 700);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: S.found.reduce(function (a, b) { return a + b; }, 0) + (S.crustM[0] && S.crustM[1] ? 1 : 0) }; }, _: function () { return S; }, set: setD };
  }

  window.CR1 = { createSort: createSort, createLink: createLink, createDive: createDive, icon: icon, SPH: SPH, LAY: LAY, shell: shell, stateBox: stateBox, RE: RE, OUT: OUT, INN: INN, hs: hs, rr: rr, LINKS: LINKS };
})();
