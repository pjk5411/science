/* 물질의 구성 1차시 「물질을 이루는 성분」 · 그림 도구와 실험 (전역 EL1)
   과학 약속
   - 입자 모형의 색·크기·글자는 구별하려는 표시일 뿐 실제 모습이 아니다.
   - 수소·산소 기체는 원자가 2개씩 붙은 알갱이(분자)로 그린다. 낱개 원자로 떠다니게 그리지 않는다.
   - 물 분해: (−)극 수소, (+)극 산소, 부피 비 2 : 1. 물에는 수산화 나트륨을 조금 녹였다.
   - 염화 나트륨은 분자가 아니라 두 입자가 번갈아 규칙 있게 쌓인 모습으로 그린다.
   - 기체 이름은 성냥불·향불로 확인하기 전에는 화면에 쓰지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185;
  var F = 'Pretendard Variable, Pretendard, system-ui';
  function T(c, s, x, y, col, px, al, wt, mw) {
    c.font = (wt || 800) + ' ' + px + 'px ' + F; c.textAlign = al || 'center'; c.fillStyle = col || '#fff';
    if (mw) c.fillText(s, x, y, mw); else c.fillText(s, x, y);
  }
  function box(c, x, y, w, h, r, fill, line, lw) {
    c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); }
    if (line) { c.strokeStyle = line; c.lineWidth = lw || 2.5; c.stroke(); }
  }
  /* 원자 모형: k = H O C S Cu Fe Na Cl · u = 산소 원자 반지름(px) */
  var K = {
    H: { r: .7, a: '#ffffff', b: '#b9c7d8', d: '#6d7f94', t: '수', tc: '#10233b' },
    O: { r: 1, a: '#ffc2b8', b: '#e24b3b', d: '#84170f', t: '산', tc: '#fff' },
    C: { r: 1, a: '#c4ccd6', b: '#525b68', d: '#1d232b', t: '탄', tc: '#fff' },
    N: { r: 1, a: '#c7d4ff', b: '#4a66d6', d: '#1d2a7a', t: '질', tc: '#fff' },
    S: { r: 1.08, a: '#fff7bd', b: '#f1cf2e', d: '#96750a', t: '황', tc: '#3a2c00' },
    Cu: { r: 1.05, a: '#ffd9bd', b: '#d5793f', d: '#7a3a14', t: '구', tc: '#2b1204' },
    Fe: { r: 1.05, a: '#dfe8f2', b: '#8796aa', d: '#414c5c', t: '철', tc: '#0d1622' },
    Na: { r: .95, a: '#e8d2ff', b: '#9b62dd', d: '#4b2384', t: '나', tc: '#fff' },
    Cl: { r: 1.2, a: '#d3ffcf', b: '#4cb953', d: '#1b6524', t: '염', tc: '#06280b' }
  };
  function atom(c, k, x, y, u, noT) {
    var a = K[k], r = a.r * u;
    var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .08, x, y, r);
    g.addColorStop(0, a.a); g.addColorStop(.55, a.b); g.addColorStop(1, a.d);
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = Math.max(1, u * .06); c.stroke();
    if (!noT && r >= 9) { c.font = '800 ' + Math.round(r * 1.05) + 'px ' + F; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = a.tc; c.fillText(a.t, x, y + r * .05); c.textBaseline = 'alphabetic'; }
  }
  /* 분자 하나: 원자는 서로 맞닿거나 겹치게 */
  function mol(c, kind, x, y, u, rot, noT) {
    var list = [];
    if (kind === 'H2') list = [['H', -.55, 0], ['H', .55, 0]];
    else if (kind === 'O2') list = [['O', -.78, 0], ['O', .78, 0]];
    else if (kind === 'H2O') list = [['H', -1.0, .78], ['H', 1.0, .78], ['O', 0, 0]];
    else if (kind === 'CO2') list = [['O', -1.55, 0], ['O', 1.55, 0], ['C', 0, 0]];
    else if (kind === 'CH4') list = [['H', -1.1, -.6], ['H', 1.1, -.6], ['C', 0, 0], ['H', -.55, 1.0], ['H', .72, .92]];
    var co = Math.cos(rot || 0), si = Math.sin(rot || 0);
    list.forEach(function (p) { atom(c, p[0], x + (p[1] * co - p[2] * si) * u, y + (p[1] * si + p[2] * co) * u, u, noT); });
  }
  /* 물질의 입자 모형: (cx,cy) 가운데, 폭 약 u*11, 높이 약 u*7 */
  function model(c, key, cx, cy, u, noT) {
    var i, j;
    var spread = function (kind, pts) { pts.forEach(function (p) { mol(c, kind, cx + p[0] * u, cy + p[1] * u, u, p[2], noT); }); };
    if (key === 'Cu' || key === 'Fe') {
      for (j = 0; j < 3; j++) for (i = 0; i < 5 - (j % 2); i++) atom(c, key, cx + (i - (4 - (j % 2)) / 2) * u * 2.05, cy + (j - 1) * u * 1.8, u, noT);
    } else if (key === 'S') {
      for (i = 0; i < 8; i++) atom(c, 'S', cx + Math.cos(i * TAU / 8 + .39) * u * 2.6, cy + Math.sin(i * TAU / 8 + .39) * u * 2.6, u, noT);
    } else if (key === 'H2') spread('H2', [[-3.4, -2, .5], [1.6, -2.3, -.4], [-1.2, .1, 1.3], [3.4, .3, .9], [-3.3, 2, -.6], [1.3, 2.2, .2]]);
    else if (key === 'O2') spread('O2', [[-3, -2, .5], [2.4, -2.1, -.4], [-.3, .1, 1.4], [3.2, 2, .9], [-3.1, 2.1, -.6]]);
    else if (key === 'H2O') spread('H2O', [[-3.2, -1.9, .3], [2.3, -2.1, -.5], [-.4, .2, 2.6], [3.3, 1.6, .8], [-3, 2, -.7]]);
    else if (key === 'CO2') spread('CO2', [[-2.6, -2, .35], [2.6, -.7, -.9], [-2, 1.6, -.25], [2.2, 2.3, .15]]);
    else if (key === 'CH4') spread('CH4', [[-3, -1.6, .2], [1, -1.4, -.5], [-1.3, 1.5, .9], [3.1, 1.3, -.2]]);
    else if (key === 'NaCl') {
      for (j = 0; j < 3; j++) for (i = 0; i < 5; i++) atom(c, (i + j) % 2 ? 'Na' : 'Cl', cx + (i - 2) * u * 2.16, cy + (j - 1) * u * 2.16, u * .98, noT);
    } else if (key === 'mixHO') { spread('H2', [[-3.8, -2.3, .4], [3.6, -2.4, -.3], [-.2, 2.6, .1], [3.9, 2.4, .5]]); spread('O2', [[-.1, -1.9, .1], [-3.4, 1.1, -.4], [2.1, .3, .1]]); }
    else if (key === 'mixCuS') { [[-4, -2], [-2, -2], [-3, -.3], [-4, 1.5], [-2, 1.6]].forEach(function (p) { atom(c, 'Cu', cx + p[0] * u, cy + p[1] * u, u, noT); }); for (i = 0; i < 8; i++) atom(c, 'S', cx + u * 2.2 + Math.cos(i * TAU / 8) * u * 2.5, cy + Math.sin(i * TAU / 8) * u * 2.5, u * .9, noT); }
    else if (key === 'mixWO') { spread('H2O', [[-4.3, -2.1, .3], [4.3, -2.1, -.4], [0, 1.8, 2.9]]); spread('O2', [[0, -1.9, .25], [-4.3, 1.9, -.3], [4.3, 1.9, .3]]); }
  }

  /* ---------- 실험 1: 물에 전류 흘리기 ---------- */
  function createSplit() {
    var TX = [210, 520], TOP = 196, BOT = 560, FULL = 270;
    var HOME = [{ x: 800, y: 300 }, { x: 800, y: 470 }];
    var S, out = [];
    function reset() {
      S = { on: false, power: 1, gas: [0, 0], tool: [{ x: HOME[0].x, y: HOME[0].y }, { x: HOME[1].x, y: HOME[1].y }], drag: null, fx: null, t: 0, known: {}, bub: [], tried: (S && S.tried) || {} };
    }
    function nozzle(i) { return { x: TX[i], y: 118 }; }
    var TOOL = ['성냥불', '꺼져 가는 향불'];
    function say(i, tool) {
      var side = i ? '(+)극' : '(−)극', s;
      if (i === 0) s = tool === 0 ? '<b>\'퍽\' 소리</b>를 내며 타요.' : '불씨가 다시 타오르지 <b>않아요</b>.';
      else s = tool === 0 ? '성냥불이 <b>더 밝게</b> 타요. \'퍽\' 소리는 없어요.' : '불씨가 <b>다시 활활</b> 타올라요.';
      return side + ' 기체 + ' + TOOL[tool] + ' → ' + s;
    }
    function test(i, tool) {
      if (S.gas[i] < 24) { out.push((i ? '(+)극' : '(−)극') + '에 기체가 아직 적어요. 전원을 켜고 더 모아요.'); return; }
      S.fx = { i: i, tool: tool, t: 0 }; S.gas[i] = 0;
      if (i === tool) S.known[i] = 1;
      out.push(say(i, tool));
    }
    reset();
    return {
      reset: function () { reset(); },
      info: function () { return { n: Object.keys(S.known).length, known: S.known }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (x > 640 && x < 1060 && y > 600 && y < 700) {
          if (x < 850) { S.on = !S.on; if (!S.on && S.gas[0] > 5) out.push('전원을 끔 · 모인 기체의 부피 (−)극 <b>' + Math.round(S.gas[0]) + '칸</b>, (+)극 <b>' + Math.round(S.gas[1]) + '칸</b>'); }
          else S.power = S.power % 3 + 1;
          return false;
        }
        for (var i = 0; i < 2; i++) if (Math.hypot(x - S.tool[i].x, y - S.tool[i].y) < 80) { S.drag = { i: i, dx: S.tool[i].x - x, dy: S.tool[i].y - y }; return true; }
        return false;
      },
      move: function (x, y) { var d = S.drag; if (!d) return; S.tool[d.i].x = Math.max(40, Math.min(1080, x + d.dx)); S.tool[d.i].y = Math.max(40, Math.min(720, y + d.dy)); },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null; var p = S.tool[d.i];
        for (var i = 0; i < 2; i++) { var n = nozzle(i); if (Math.hypot(p.x - n.x, p.y - n.y) < 90) { test(i, d.i); break; } }
        p.x = HOME[d.i].x; p.y = HOME[d.i].y;
      },
      step: function (dt) {
        S.t += dt;
        if (S.fx) { S.fx.t += dt; if (S.fx.t > 1.8) S.fx = null; }
        if (S.on) {
          /* 두 극에서 늘 2 : 1 로 모인다. 어느 한 관이 가득 차면 전원을 끄고 부피를 기록한다 */
          var v = Math.min(6 * S.power * dt, 100 - S.gas[0], (100 - S.gas[1]) * 2); S.gas[0] += v; S.gas[1] += v / 2;
          if (S.gas[0] >= 99.999 || S.gas[1] >= 99.999) { S.on = false; out.push('관이 가득 차 전원을 끔 · 모인 기체의 부피 (−)극 <b>' + Math.round(S.gas[0]) + '칸</b>, (+)극 <b>' + Math.round(S.gas[1]) + '칸</b>'); }
          for (var i = 0; i < 2; i++) if (S.on && Math.random() < dt * S.power * (i ? 7 : 14)) S.bub.push({ i: i, x: TX[i] + (Math.random() - .5) * 46, y: BOT - 36, r: 3 + Math.random() * 4, v: 90 + Math.random() * 60 });
        }
        S.bub = S.bub.filter(function (b) { b.y -= b.v * dt; return b.y > TOP - 20 + S.gas[b.i] / 100 * (FULL + 20) + 6; });
      },
      draw: function (c) {
        c.clearRect(0, 0, 1120, 760); c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var i, x;
        /* 아래 연결관(물이 이어짐) */
        box(c, TX[0] - 20, 520, TX[1] - TX[0] + 40, 52, 20, 'rgba(90,170,235,.45)', 'rgba(220,240,255,.6)', 3);
        /* 가운데 관(위가 열림): 기체에 밀려난 물이 올라옴 */
        var mid = 330 - (S.gas[0] + S.gas[1]) * .95;
        box(c, 349, mid, 32, 522 - mid, 4, 'rgba(90,170,235,.45)');
        c.strokeStyle = 'rgba(225,242,255,.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(336, 128); c.lineTo(349, 156); c.lineTo(349, 522); c.moveTo(394, 128); c.lineTo(381, 156); c.lineTo(381, 522); c.stroke();
        for (i = 0; i < 2; i++) {
          x = TX[i]; var lv = TOP - 20 + S.gas[i] / 100 * (FULL + 20);
          box(c, x - 46, TOP - 24, 92, BOT - TOP + 36, 24, 'rgba(200,225,255,.07)');
          box(c, x - 46, lv, 92, BOT - lv + 12, lv > TOP + 4 ? 4 : 24, 'rgba(90,170,235,.45)');
          box(c, x - 46, TOP - 24, 92, BOT - TOP + 36, 24, null, 'rgba(225,242,255,.8)', 4);
          for (var m = 1; m < 10; m++) { c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 24, TOP + m * FULL / 10); c.lineTo(x + (m % 5 ? 36 : 44), TOP + m * FULL / 10); c.stroke(); }
          /* 꼭지 */
          box(c, x - 9, 122, 18, TOP - 144, 5, 'rgba(225,242,255,.35)', 'rgba(225,242,255,.8)', 2);
          box(c, x - 30, 140, 60, 16, 8, '#c9d2de', '#66707e', 2);
          /* 전극 */
          box(c, x - 13, BOT - 34, 26, 60, 6, '#aeb6c2', '#4c5561', 2);
          T(c, i ? '(+)극' : '(−)극', x + (i ? 112 : -112), 530, i ? '#ff9d8f' : '#9fd3ff', 36);
          T(c, Math.round(S.gas[i]) + '칸', x + (i ? 108 : -108), TOP + 40, '#fff', 34);
          c.strokeStyle = i ? '#e2503f' : '#3f8fe2'; c.lineWidth = 7; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x, BOT + 26); c.lineTo(x, i ? 632 : 668); c.lineTo(642, i ? 632 : 668); c.stroke();
        }
        S.bub.forEach(function (b) { c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2; c.beginPath(); c.arc(b.x, b.y, b.r, 0, TAU); c.stroke(); });
        /* 전원 장치 */
        box(c, 640, 600, 420, 100, 18, '#27384c', '#8fa6c4', 3);
        box(c, 660, 618, 170, 64, 32, S.on ? '#1f7a44' : '#4a5568', '#fff', 3);
        T(c, S.on ? '전원 켜짐' : '전원 켜기', 745, 661, '#fff', 30, 'center', 800, 156);
        box(c, 850, 618, 192, 64, 14, '#1b2a3c', '#ffd60a', 2);
        T(c, '세기 ' + '●●●'.slice(0, S.power) + '○○○'.slice(0, 3 - S.power), 946, 661, '#ffd60a', 28, 'center', 800, 180);
        T(c, '수산화 나트륨을 조금 녹인 물', 365, 726, 'rgba(255,255,255,.7)', 27);
        /* 도구 */
        box(c, 680, 140, 400, 430, 20, 'rgba(255,255,255,.06)', 'rgba(255,255,255,.25)', 2);
        T(c, '기체 확인 도구', 880, 196, '#ffd60a', 34);
        T(c, '꼭지 위로 끌어요', 880, 236, 'rgba(255,255,255,.75)', 27);
        for (i = 0; i < 2; i++) {
          var p = S.tool[i];
          c.save(); c.translate(p.x, p.y);
          box(c, -12, -8, 150, 16, 8, i ? '#8a5b34' : '#d7b27a', '#5a3a1c', 2);
          if (i === 0) { flame(c, -14, 0, 1, S.t); c.fillStyle = '#7a1f14'; c.beginPath(); c.arc(-10, 0, 11, 0, TAU); c.fill(); }
          else {
            var g = c.createRadialGradient(-14, 0, 2, -14, 0, 26); g.addColorStop(0, '#fff1a8'); g.addColorStop(.35, '#ff7a1a'); g.addColorStop(1, 'rgba(255,90,20,0)');
            c.fillStyle = g; c.beginPath(); c.arc(-14, 0, 26, 0, TAU); c.fill();
            c.strokeStyle = 'rgba(220,230,240,.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-16, -14); c.bezierCurveTo(-34, -34, 2, -46, -18, -68 + Math.sin(S.t * 3) * 4); c.stroke();
          }
          c.restore();
          if (!S.drag || S.drag.i !== i) T(c, TOOL[i], 880, p.y + 62, '#fff', 30);
        }
        if (S.fx) {
          var f = S.fx, n = nozzle(f.i), a = Math.max(0, 1 - f.t / 1.8);
          c.save(); c.globalAlpha = a;
          if (f.i === 0 && f.tool === 0) {
            c.strokeStyle = '#ffd60a'; c.lineWidth = 7; for (var k = 0; k < 10; k++) { var an = k * TAU / 10; c.beginPath(); c.moveTo(n.x + Math.cos(an) * 24, n.y - 20 + Math.sin(an) * 24); c.lineTo(n.x + Math.cos(an) * (50 + f.t * 40), n.y - 20 + Math.sin(an) * (50 + f.t * 40)); c.stroke(); }
            T(c, '퍽!', n.x + 130, n.y - 10, '#ffd60a', 62);
          } else if (f.i === 1) { flame(c, n.x, n.y - 14, 2.3, S.t); T(c, f.tool ? '다시 활활!' : '더 밝게!', n.x + (f.tool ? 150 : 130), n.y - 16, '#ffd60a', 44); }
          else { c.fillStyle = '#c56a30'; c.beginPath(); c.arc(n.x, n.y - 8, 10, 0, TAU); c.fill(); T(c, '변화 없음', n.x + 140, n.y - 4, '#cfd8e6', 38); }
          c.restore();
        }
        if (!S.on && !S.fx && S.gas[0] < 1) T(c, '▼ 전원을 켜요', 745, 590, '#ffd60a', 28);
      }
    };
  }
  function flame(c, x, y, k, t) {
    var w = 1 + .08 * Math.sin(t * 17) + .05 * Math.sin(t * 29);
    c.save(); c.translate(x, y); c.scale(k, k * w);
    c.fillStyle = 'rgba(255,130,30,.92)'; c.beginPath(); c.moveTo(0, -52); c.bezierCurveTo(22, -24, 22, 2, 0, 8); c.bezierCurveTo(-22, 2, -20, -22, 0, -52); c.fill();
    c.fillStyle = '#ffe36b'; c.beginPath(); c.moveTo(0, -30); c.bezierCurveTo(12, -12, 11, 3, 0, 6); c.bezierCurveTo(-11, 3, -11, -12, 0, -30); c.fill();
    c.restore();
  }

  /* ---------- 실험 2: 입자 모형 카드를 원소 / 화합물로 나누기 ---------- */
  var CARDS = [
    { k: 'Cu', n: '구리', e: 1, why: '구 원자 한 종류' },
    { k: 'H2O', n: '물', e: 0, why: '수소·산소 두 종류' },
    { k: 'O2', n: '산소 기체', e: 1, why: '2개씩 붙어 있어도 산소 원자 한 종류' },
    { k: 'NaCl', n: '염화 나트륨', e: 0, why: '나트륨·염소 두 종류' },
    { k: 'S', n: '황', e: 1, why: '8개가 고리여도 황 원자 한 종류' },
    { k: 'CO2', n: '이산화 탄소', e: 0, why: '탄소·산소 두 종류' },
    { k: 'H2', n: '수소 기체', e: 1, why: '2개씩 붙어 있어도 수소 원자 한 종류' },
    { k: 'CH4', n: '메테인', e: 0, why: '탄소·수소 두 종류' }
  ];
  function createSort() {
    var W = 262, H = 196, S, out = [];
    function home(i) { return { x: 14 + (i % 4) * 277, y: 8 + Math.floor(i / 4) * 206 }; }
    var BOX = [{ x: 14, y: 430, w: 540, h: 320, e: 1, n: '원소' }, { x: 566, y: 430, w: 540, h: 320, e: 0, n: '화합물' }];
    function reset() { S = { c: CARDS.map(function (q, i) { var h = home(i); return { q: q, x: h.x, y: h.y, i: i, in: null }; }), drag: null, shake: null, t: 0 }; }
    function done(e) { return S.c.filter(function (k) { return k.in === e; }); }
    reset();
    return {
      reset: function () { reset(); },
      info: function () { return { n: S.c.filter(function (k) { return k.in !== null; }).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = S.c.length - 1; i >= 0; i--) { var k = S.c[i]; if (k.in === null && x > k.x && x < k.x + W && y > k.y && y < k.y + H) { S.drag = { k: k, dx: k.x - x, dy: k.y - y }; return true; } }
        return false;
      },
      move: function (x, y) { var d = S.drag; if (!d) return; d.k.x = Math.max(0, Math.min(1120 - W, x + d.dx)); d.k.y = Math.max(0, Math.min(760 - H, y + d.dy)); },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null; var k = d.k, mx = k.x + W / 2, my = k.y + H / 2, h = home(k.i);
        for (var b = 0; b < 2; b++) {
          var B = BOX[b];
          if (mx > B.x && mx < B.x + B.w && my > B.y - 20) {
            if (B.e === k.q.e) { k.in = B.e; out.push('✓ <b>' + k.q.n + '</b> → ' + B.n + ' · ' + k.q.why); }
            else { S.shake = { k: k, t: 0 }; out.push('✗ <b>' + k.q.n + '</b> 다시! 원자의 <b>종류</b>가 몇 가지인지 세어 봐요.'); }
            break;
          }
        }
        k.x = h.x; k.y = h.y;
      },
      step: function (dt) { S.t += dt; if (S.shake) { S.shake.t += dt; if (S.shake.t > .8) S.shake = null; } },
      draw: function (c) {
        c.clearRect(0, 0, 1120, 760); c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        BOX.forEach(function (B) {
          box(c, B.x, B.y, B.w, B.h, 20, B.e ? 'rgba(80,170,255,.12)' : 'rgba(255,170,80,.12)', B.e ? '#7cc4ff' : '#ffbf6b', 3);
          T(c, B.n + ' 상자', B.x + B.w / 2, B.y + 46, B.e ? '#9fd3ff' : '#ffd08f', 38);
          done(B.e).forEach(function (k, i) {
            var x = B.x + 12 + (i % 2) * 262, y = B.y + 62 + Math.floor(i / 2) * 126;
            box(c, x, y, 254, 120, 12, '#17283c', 'rgba(255,255,255,.35)', 2);
            model(c, k.q.k, x + 127, y + 45, 9.5);
            T(c, k.q.n, x + 127, y + 111, '#fff', 25);
          });
          if (!done(B.e).length) T(c, '카드를 끌어 넣어요', B.x + B.w / 2, B.y + 190, 'rgba(255,255,255,.4)', 30);
        });
        var list = S.c.filter(function (k) { return k.in === null; });
        list.sort(function (a, b) { return (S.drag && a === S.drag.k) ? 1 : (S.drag && b === S.drag.k) ? -1 : 0; });
        list.forEach(function (k) {
          var x = k.x, sh = S.shake && S.shake.k === k; if (sh) x += Math.sin(S.shake.t * 40) * 10;
          box(c, x, k.y, W, H, 16, '#17283c', sh ? '#ff6b6b' : (S.drag && S.drag.k === k ? '#ffd60a' : 'rgba(255,255,255,.4)'), 3);
          model(c, k.q.k, x + W / 2, k.y + 78, 18);
          T(c, k.q.n, x + W / 2, k.y + H - 16, '#fff', 30);
        });
        if (!list.length) T(c, '모두 나누었어요!', 560, 220, '#7cf29a', 54);
      }
    };
  }
  window.EL1 = { atom: atom, mol: mol, model: model, flame: flame, T: T, box: box, createSplit: createSplit, createSort: createSort };
})();
