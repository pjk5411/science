/* 물질의 구성 8차시 「이온의 이동」 · 실험 (전역 EL8, 글씨 도구는 EL1, 전자 모형은 EL4, 식 글씨는 EL7)
   과학 약속
   - 전선에서는 전자가, 수용액·곤약 속에서는 이온이 움직인다. 용액 속으로 전자를 지나가게 그리지 않는다.
   - 양이온은 (−)극 쪽, 음이온은 (+)극 쪽으로 이동한다. 전하가 없는 설탕 분자는 어느 극으로도 쏠리지 않는다.
   - 색: 과망가니즈산 이온(MnO4−)은 보라색, 구리 이온(Cu2+)은 파란색. K+ · NO3− · SO4 2− · Na+ · Cl− · Ca2+ 는 색이 없다.
     색이 없는 이온도 똑같이 이동한다.
   - 고체 소금에도 이온은 이미 있다. 제자리에 붙들려 있어 전류가 흐르지 않는다.
   - 증류수와 설탕물은 전류가 거의 흐르지 않아 이 장치의 불이 켜지지 않는다.
   - 이동 빠르기와 시간은 과장한 모형이다. 전극에서 일어나는 변화는 다루지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var E = window.EL1, A = window.EL4, K = window.EL7, T = E.T, box = E.box, TAU = 6.283185;

  /* 알갱이 자료: q 전하 · col 용액에서의 색(null = 색 없음) */
  var ION = {
    Na: { n: '나트륨 이온', q: 1, f: [['Na', 0], ['+', 1]], col: null },
    K: { n: '칼륨 이온', q: 1, f: [['K', 0], ['+', 1]], col: null },
    Ca: { n: '칼슘 이온', q: 2, f: [['Ca', 0], ['2+', 1]], col: null },
    Cu: { n: '구리 이온', q: 2, f: [['Cu', 0], ['2+', 1]], col: '#2f7fe0' },
    Cl: { n: '염화 이온', q: -1, f: [['Cl', 0], ['−', 1]], col: null },
    NO3: { n: '질산 이온', q: -1, f: [['NO', 0], ['3', -1], ['−', 1]], col: null },
    SO4: { n: '황산 이온', q: -2, f: [['SO', 0], ['4', -1], ['2−', 1]], col: null },
    MnO4: { n: '과망가니즈산 이온', q: -1, f: [['MnO', 0], ['4', -1], ['−', 1]], col: '#8a2fb8' },
    Sugar: { n: '설탕 분자', q: 0, f: [['설탕', 0]], col: null }
  };
  /* 알갱이 모형 하나. 색 있는 이온은 그 색, 색 없는 것은 흰 테두리의 옅은 공 */
  /* 화학식 글씨: 글꼴 문자열을 되읽지 않고 그때마다 새로 지정(작은 화면의 글자 키움이 두 번 걸리지 않게) */
  function formula(c, x, y, parts, px, col, max) {
    function font(p) { c.font = '900 ' + (p[1] ? px * .62 : px) + 'px Pretendard Variable, Pretendard, system-ui'; }
    var ws = parts.map(function (p) { font(p); return c.measureText(p[0]).width; }), w = ws.reduce(function (a, b) { return a + b; }, 0);
    var fit = Math.min(1, max / w), cx = -w / 2;
    c.save(); c.translate(x, y); c.scale(fit, fit); c.textAlign = 'left'; c.fillStyle = col || '#fff';
    parts.forEach(function (p, i) { font(p); c.fillText(p[0], cx, p[1] < 0 ? px * .18 : p[1] > 0 ? -px * .42 : 0); cx += ws[i]; });
    c.restore();
  }
  function ion(c, k, x, y, r) {
    var d = ION[k];
    if (d.col) {
      var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
      g.addColorStop(0, '#fff'); g.addColorStop(.3, d.col); g.addColorStop(1, d.col);
      c.fillStyle = g;
    } else c.fillStyle = k === 'Sugar' ? '#5b6270' : '#2c4766';
    c.beginPath(); if (k === 'Sugar') { for (var i = 0; i < 6; i++) c[i ? 'lineTo' : 'moveTo'](x + Math.cos(i * TAU / 6) * r * 1.08, y + Math.sin(i * TAU / 6) * r * 1.08); c.closePath(); } else c.arc(x, y, r, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = Math.max(1.5, r * .07); c.stroke();
    formula(c, x, y + r * .22, d.f, r * (k === 'Sugar' ? .7 : .84), '#fff', r * 1.84);
  }
  function water(c, x, y, r) { c.fillStyle = 'rgba(160,200,255,.22)'; [[0, 0, 1], [-.95, .55, .6], [.95, .55, .6]].forEach(function (p) { c.beginPath(); c.arc(x + p[0] * r, y + p[1] * r, p[2] * r, 0, TAU); c.fill(); }); }
  function wire(c, pts, col, w) { c.strokeStyle = col; c.lineWidth = w || 7; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); pts.forEach(function (p, i) { c[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); c.stroke(); }
  function bulb(c, x, y, r, on) {
    if (on) { var g = c.createRadialGradient(x, y, r * .3, x, y, r * 2.6); g.addColorStop(0, 'rgba(255,225,110,.75)'); g.addColorStop(1, 'rgba(255,225,110,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 2.6, 0, TAU); c.fill(); }
    c.fillStyle = on ? '#ffe27a' : '#3b4656'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.strokeStyle = '#d7dee8'; c.lineWidth = 3; c.stroke();
    wire(c, [[x - r * .4, y + r * .35], [x - r * .15, y - r * .2], [x + r * .15, y + r * .2], [x + r * .4, y - r * .3]], on ? '#a05a00' : '#9aa6b5', 3);
    box(c, x - r * .45, y + r * .85, r * .9, r * .6, 5, '#8d97a5');
  }
  function btn(c, b, label, on, col) { box(c, b.x, b.y, b.w, b.h, 18, on ? (col || '#0a84ff') : '#1d2a40', '#fff', on ? 3 : 2); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', 30, 'center', 800, b.w - 14); }
  function hit(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function bg(c) { c.clearRect(0, 0, 1120, 760); c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760); }

  /* ---------- 실험 1: 전기가 통할까? ---------- */
  var CUPS = [
    { n: '증류수', on: false, p: [], say: '불이 안 켜짐 · 전류가 거의 흐르지 않아요' },
    { n: '설탕물', on: false, p: ['Sugar', 'Sugar', 'Sugar', 'Sugar', 'Sugar', 'Sugar'], say: '불이 안 켜짐 · 설탕 분자는 전하가 없어요' },
    { n: '고체 소금', on: false, p: 'solid', say: '불이 안 켜짐 · 전하를 띤 입자가 제자리에 붙들려 있어요' },
    { n: '소금물', on: true, p: ['Na', 'Cl', 'Na', 'Cl', 'Na', 'Cl'], say: '<b>불이 켜짐</b> · 전하를 띤 입자가 물속에 흩어져 있어요' },
    { n: '이온 음료', on: true, p: ['Na', 'Cl', 'K', 'Sugar', 'Ca', 'Cl', 'Cl'], say: '<b>불이 켜짐</b> · 여러 가지 전하를 띤 입자가 들어 있어요' }
  ];
  function createProbe() {
    var CW = 196, HOME = { x: 935, y: 132 }, S, out = [];
    function cupX(i) { return 24 + i * 218; }
    function reset() { S = { at: -1, x: HOME.x, y: HOME.y, drag: null, wait: 0, shown: false, seen: (S && S.seen) || {}, t: 0 }; }
    reset();
    function cup(c, i) {
      var x = cupX(i), y = 250, d = CUPS[i];
      if (i !== 2) { c.fillStyle = i === 4 ? 'rgba(255,240,190,.28)' : 'rgba(130,190,255,.22)'; c.beginPath(); c.moveTo(x + 24, y + 30); c.lineTo(x + CW - 24, y + 30); c.lineTo(x + CW - 34, y + 140); c.lineTo(x + 34, y + 140); c.fill(); }
      else { for (var j = 0; j < 60; j++) { var a = x + 40 + ((Math.abs(Math.sin(j*12.9898+4.1)*43758.5453)%1)*110), b = y + 136 - (((Math.abs(Math.sin(j*78.233+1.3)*24634.6345)%1)*44)) * (1 - Math.abs(a - x - 98) / 80); c.fillStyle = j % 3 ? '#e4eaf2' : '#fff'; c.fillRect(a, b, 9, 9); } }
      wire(c, [[x + 16, y], [x + 32, y + 144], [x + CW - 32, y + 144], [x + CW - 16, y]], '#cfd8e3', 4);
      T(c, d.n, x + CW / 2, y + 190, '#fff', 30, 'center', 800, CW);
      if (S.seen[i]) T(c, d.on ? '켜짐' : '안 켜짐', x + CW / 2, y + 226, d.on ? '#ffd60a' : '#9aa6b5', 28);
    }
    function tester(c, x, y, lit) {
      wire(c, [[x - 30, y], [x - 30, y + 105]], '#aeb6c2', 10); wire(c, [[x + 30, y], [x + 30, y + 105]], '#aeb6c2', 10);
      box(c, x - 62, y - 62, 124, 66, 14, '#27466b', S.drag ? '#ffd60a' : '#fff', 3);
      bulb(c, x, y - 92, 27, lit);
      T(c, '전기 검사기', x, y - 19, '#fff', 22);
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(S.seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) { if (Math.abs(x - S.x) < 80 && y > S.y - 140 && y < S.y + 120) { S.drag = { dx: S.x - x, dy: S.y - y }; S.at = -1; S.shown = false; return true; } return false; },
      move: function (x, y) { if (!S.drag) return; S.x = Math.max(70, Math.min(1050, x + S.drag.dx)); S.y = Math.max(130, Math.min(300, y + S.drag.dy)); },
      up: function () {
        if (!S.drag) return; S.drag = null;
        for (var i = 0; i < CUPS.length; i++) if (Math.abs(S.x - (cupX(i) + CW / 2)) < 100 && S.y > 165) { S.at = i; S.x = cupX(i) + CW / 2; S.y = 262; S.wait = .5; return; }
        S.x = HOME.x; S.y = HOME.y;
      },
      step: function (dt) {
        S.t += dt;
        if (S.at >= 0 && !S.shown) { S.wait -= dt; if (S.wait <= 0) { S.shown = true; S.seen[S.at] = 1; var d = CUPS[S.at]; out.push('✓ <b>' + d.n + '</b>: ' + d.say); } }
      },
      draw: function (c) {
        bg(c); T(c, '검사기를 끌어 컵에 담가 봐요', 410, 56, '#ffd60a', 34);
        for (var i = 0; i < CUPS.length; i++) cup(c, i);
        tester(c, S.x, S.y, S.shown && CUPS[S.at].on);
        box(c, 24, 500, 1072, 240, 20, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.3)', 3);
        if (!S.shown) { T(c, '확대 창 · 검사기를 담근 곳의 입자가 보여요', 560, 634, 'rgba(255,255,255,.55)', 30); return; }
        var d = CUPS[S.at];
        T(c, '확대: ' + d.n, 44, 540, '#ffd60a', 28, 'left');
        if (d.p === 'solid') { for (var a = 0; a < 3; a++) for (var b = 0; b < 8; b++) ion(c, (a + b) % 2 ? 'Cl' : 'Na', 340 + b * 62 + Math.sin(S.t * 22 + b * 3 + a) * 1.2, 570 + a * 62, 30); return; }
        for (var w = 0; w < 34; w++) water(c, 60 + (w * 191) % 1000 + Math.sin(S.t * 1.3 + w) * 8, 570 + (w * 67) % 150 + Math.cos(S.t * 1.1 + w) * 8, 13);
        d.p.forEach(function (k, j) { ion(c, k, 120 + j * (880 / Math.max(1, d.p.length - 1)) + Math.sin(S.t * 1.7 + j * 2) * 22, 630 + ((j % 2) * 2 - 1) * 42 + Math.cos(S.t * 1.4 + j) * 16, 34); });
      }
    };
  }

  /* ---------- 실험 2: 곤약 속 색의 이동 ---------- */
  var SUB = {
    k: { n: '과망가니즈산 칼륨', col: '138,47,184', cn: '보라색', q: -1, ion: 'MnO4', other: 'K' },
    c: { n: '황산 구리(Ⅱ)', col: '47,127,224', cn: '파란색', q: 2, ion: 'Cu', other: 'SO4' }
  };
  function createKonjac() {
    var L = 190, R = 930, CX = 560, CY = 300, S, out = [];
    var JAR = { k: { x: 40, y: 560, w: 250, h: 80 }, c: { x: 40, y: 660, w: 250, h: 80 } };
    var PLUG = { p: { x: 420, y: 640 }, m: { x: 700, y: 640 } };
    var SW = { x: 850, y: 560, w: 240, h: 80 }, LENS = { x: 850, y: 660, w: 240, h: 80 };
    function reset() { S = { sub: '', plug: { p: '', m: '' }, on: false, p: 0, t: 0, drag: null, lens: false, logged: false, msg: '', seen: (S && S.seen) || {} }; }
    reset();
    function clipPos(side) { return { x: side === 'L' ? L : R, y: CY }; }
    function plugPos(k) { var s = S.plug[k]; return s ? { x: s === 'L' ? L - 62 : R + 62, y: CY + 78 } : PLUG[k]; }
    function ready() { return S.sub && S.plug.p && S.plug.m; }
    /* 색 있는 이온이 가는 쪽: +1 오른쪽, −1 왼쪽 */
    function dir() { var plusRight = S.plug.p === 'R'; return SUB[S.sub].q < 0 ? (plusRight ? 1 : -1) : (plusRight ? -1 : 1); }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(S.seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        var k;
        for (k in JAR) if (hit(JAR[k], x, y)) { if (S.sub) { S.msg = '다른 물질은 [처음으로]를 누르고 새 곤약에 올려요.'; return false; } S.drag = { type: 'sub', v: k, x: x, y: y }; S.msg = ''; return true; }
        for (k in PLUG) { var p = plugPos(k); if (Math.hypot(x - p.x, y - p.y) < 56) { if (S.on) { S.msg = '전원을 끄고 집게를 바꿔요.'; return false; } S.drag = { type: 'plug', v: k, x: x, y: y }; S.plug[k] = ''; S.msg = ''; return true; } }
        if (hit(SW, x, y)) {
          if (S.on) { S.on = false; return false; }
          if (!ready()) { S.msg = !S.sub ? '먼저 곤약 가운데에 물질을 올려요.' : '빨간 집게와 검은 집게를 양쪽 클립에 연결해요.'; return false; }
          if (S.p >= 1) { S.msg = '다시 보려면 [처음으로]를 눌러요.'; return false; }
          S.on = true; S.msg = ''; return false;
        }
        if (hit(LENS, x, y) && S.logged) S.lens = !S.lens;
        return false;
      },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var g = S.drag; if (!g) return; S.drag = null;
        if (g.type === 'sub') { if (Math.abs(g.x - CX) < 170 && Math.abs(g.y - CY) < 140) S.sub = g.v; return; }
        var side = Math.hypot(g.x - L, g.y - CY) < 150 ? 'L' : Math.hypot(g.x - R, g.y - CY) < 150 ? 'R' : '';
        if (!side) return;
        var o = g.v === 'p' ? 'm' : 'p'; if (S.plug[o] === side) S.plug[o] = '';
        S.plug[g.v] = side;
      },
      step: function (dt) {
        S.t += dt;
        if (S.on && S.p < 1) {
          S.p = Math.min(1, S.p + dt / 7);
          if (S.p >= 1) {
            var s = SUB[S.sub], d = dir(); S.logged = true; S.seen[S.sub + d] = 1;
            out.push('✓ <b>' + s.n + '</b> · 왼쪽 ' + (S.plug.p === 'L' ? '(+)' : '(−)') + ', 오른쪽 ' + (S.plug.p === 'R' ? '(+)' : '(−)') + ' → ' + s.cn + '이 <b>' + (d > 0 ? '오른쪽' : '왼쪽') + ((d > 0) === (S.plug.p === 'R') ? ' (+)극' : ' (−)극') + '</b>으로 이동');
          }
        }
      },
      draw: function (c) {
        bg(c);
        T(c, '질산 칼륨 수용액에 적신 곤약 (위에서 본 모습)', 560, 46, '#fff', 30);
        c.fillStyle = 'rgba(200,225,255,.08)'; c.beginPath(); c.ellipse(CX, CY, 470, 232, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(220,235,255,.55)'; c.lineWidth = 4; c.stroke();
        box(c, 190, 150, 740, 300, 26, '#8d9297', '#c6ccd2', 3);
        for (var i = 0; i < 170; i++) { c.fillStyle = 'rgba(60,64,70,.35)'; c.fillRect(200 + ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*716), 158 + ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*280), 4, 4); }
        c.fillStyle = 'rgba(60,66,74,.45)'; c.beginPath(); c.ellipse(CX, CY, 40, 30, 0, 0, TAU); c.fill();
        if (S.sub) {
          var s = SUB[S.sub], d = S.p > 0 ? dir() : 0, head = CX + d * S.p * 270, n = 26, j, age = Math.min(1, S.t / 20);
          c.save(); c.beginPath(); c.roundRect(190, 150, 740, 300, 26); c.clip();
          for (j = 0; j <= n; j++) {
            var f = j / n, x = CX + (head - CX) * f, rad = 40 + 34 * f * S.p, al = (.12 + .3 * f * f) * (S.p > 0 ? 1 : 0);
            if (!al) continue;
            var g = c.createRadialGradient(x, CY, 4, x, CY, rad); g.addColorStop(0, 'rgba(' + s.col + ',' + al + ')'); g.addColorStop(1, 'rgba(' + s.col + ',0)'); c.fillStyle = g; c.beginPath(); c.arc(x, CY, rad, 0, TAU); c.fill();
          }
          var g2 = c.createRadialGradient(CX, CY, 4, CX, CY, 56); g2.addColorStop(0, 'rgba(' + s.col + ',' + (.95 - S.p * .5) + ')'); g2.addColorStop(1, 'rgba(' + s.col + ',0)'); c.fillStyle = g2; c.beginPath(); c.arc(CX, CY, 56, 0, TAU); c.fill();
          for (j = 0; j < 16; j++) { c.fillStyle = 'rgba(' + s.col + ',' + (1 - S.p * .6) + ')'; c.beginPath(); c.arc(CX - 20 + (j * 13) % 40, CY - 14 + (j * 7) % 28, 5.5 - age * 2, 0, TAU); c.fill(); }
          c.restore();
          if (S.lens) {
            box(c, 204, 164, 712, 272, 20, 'rgba(8,16,28,.93)', '#ffd60a', 3);
            T(c, '곤약 속을 아주 크게 본 모형', CX, 198, '#ffd60a', 28);
            var cyc = (S.t % 6) / 6, plusR = S.plug.p === 'R';
            [[s.ion, 248], [s.other, 320], [s.ion === 'MnO4' ? 'NO3' : 'K', 392]].forEach(function (row, r) {
              var q = ION[row[0]].q, dd = (q < 0) === plusR ? 1 : -1;
              for (var m = 0; m < 3; m++) ion(c, row[0], 420 + m * 140 + dd * (cyc - .5) * 110, row[1], 33);
              T(c, dd > 0 ? '→' : '←', 830, row[1] + 14, '#fff', 44); T(c, r ? '색 없음' : s.cn, 262, row[1] + 10, r ? '#cfd8e3' : '#fff', 26);
            });
          }
        }
        [['L', L], ['R', R]].forEach(function (v) {
          box(c, v[1] - 14, CY - 74, 28, 148, 10, '#c9d2de', '#59636f', 3);
          var who = S.plug.p === v[0] ? '(+)극' : S.plug.m === v[0] ? '(−)극' : '';
          if (who) T(c, who, v[1] + (v[0] === 'L' ? -84 : 84), CY - 38, S.plug.p === v[0] ? '#ff8a75' : '#cfe0ff', 34);
        });
        function at(k) { return S.drag && S.drag.type === 'plug' && S.drag.v === k ? S.drag : plugPos(k); }
        ['p', 'm'].forEach(function (k) { var p = at(k), sx = k === 'p' ? 410 : 710; wire(c, [[sx, 600], [sx, 620], [p.x, p.y]], k === 'p' ? '#e0483a' : '#5b6472', 7); });
        box(c, 370, 520, 380, 80, 18, '#27364d', '#9aa6b5', 3); T(c, '전원 장치 ' + (S.on ? '켜짐' : '꺼짐'), 560, 572, S.on ? '#ffd60a' : '#fff', 32);
        ['p', 'm'].forEach(function (k) {
          var p = at(k), col = k === 'p' ? '#e0483a' : '#1b1f26';
          c.fillStyle = col; c.beginPath(); c.arc(p.x, p.y, 34, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke();
          T(c, k === 'p' ? '+' : '−', p.x, p.y + 14, '#fff', 44);
        });
        T(c, '집게를 끌어 클립에', 560, 720, 'rgba(255,255,255,.65)', 26, 'center', 700, 200);
        for (var k in JAR) { var J = JAR[k]; box(c, J.x, J.y, J.w, J.h, 16, 'rgb(' + SUB[k].col + ')', '#fff', S.sub === k ? 4 : 2); T(c, SUB[k].n, J.x + J.w / 2, J.y + 50, '#fff', 28, 'center', 800, J.w - 12); }
        T(c, '끌어서 가운데에', 165, 540, '#fff', 26);
        btn(c, SW, S.on ? '전원 끄기' : '전원 켜기', S.on, '#c2541b');
        if (S.logged) btn(c, LENS, S.lens ? '돋보기 닫기' : '돋보기', S.lens);
        if (S.drag && S.drag.type === 'sub') { c.fillStyle = 'rgb(' + SUB[S.drag.v].col + ')'; c.beginPath(); c.arc(S.drag.x, S.drag.y, 30, 0, TAU); c.fill(); c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.stroke(); }
        if (S.msg) T(c, S.msg, 560, 104, '#ff9d8f', 30, 'center', 800, 1080);
        else if (S.on && S.p < 1) T(c, '몇 분 동안의 변화를 빠르게 보여요', 560, 104, '#ffd60a', 30);
      }
    };
  }

  /* ---------- 실험 3: 어느 쪽으로 갈까? ---------- */
  var CARDS = ['Na', 'Cl', 'Cu', 'Sugar', 'MnO4', 'K', 'SO4', 'NO3'];
  function createGo() {
    var W = 262, H = 176, S, out = [];
    var BOX = [{ x: 14, y: 404, w: 372, h: 346, g: 1, n: '(−)극 쪽으로', col: '#9fd3ff' }, { x: 396, y: 404, w: 328, h: 346, g: 0, n: '쏠리지 않음', col: '#cfd8e3' }, { x: 734, y: 404, w: 372, h: 346, g: -1, n: '(+)극 쪽으로', col: '#ff9d8f' }];
    function home(i) { return { x: 14 + (i % 4) * 277, y: 10 + Math.floor(i / 4) * 188 }; }
    function reset() { S = { c: CARDS.map(function (k, i) { var h = home(i); return { k: k, i: i, x: h.x, y: h.y, in: -1 }; }), drag: null, shake: null, t: 0 }; }
    reset();
    function sign(q) { return q > 0 ? 1 : q < 0 ? -1 : 0; }
    return {
      reset: reset,
      info: function () { return { n: S.c.filter(function (k) { return k.in >= 0; }).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) { for (var i = S.c.length - 1; i >= 0; i--) { var k = S.c[i]; if (k.in < 0 && x > k.x && x < k.x + W && y > k.y && y < k.y + H) { S.drag = { k: k, dx: k.x - x, dy: k.y - y }; return true; } } return false; },
      move: function (x, y) { var d = S.drag; if (!d) return; d.k.x = Math.max(0, Math.min(1120 - W, x + d.dx)); d.k.y = Math.max(0, Math.min(760 - H, y + d.dy)); },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null; var k = d.k, mx = k.x + W / 2, my = k.y + H / 2, h = home(k.i), v = ION[k.k];
        for (var b = 0; b < 3; b++) {
          var B = BOX[b];
          if (mx > B.x && mx < B.x + B.w && my > B.y - 30) {
            if (B.g === sign(v.q)) { k.in = b; out.push('✓ <b>' + v.n + '</b> → ' + (v.q > 0 ? '(+)전하 · (−)극 쪽' : v.q < 0 ? '(−)전하 · (+)극 쪽' : '전하 없음 · 어느 극에도 쏠리지 않음')); }
            else { S.shake = { k: k, t: 0 }; out.push('✗ <b>' + v.n + '</b> 다시! 어떤 전하를 띠었는지, 어느 전하끼리 끌어당기는지 봐요.'); }
            break;
          }
        }
        k.x = h.x; k.y = h.y;
      },
      step: function (dt) { S.t += dt; if (S.shake) { S.shake.t += dt; if (S.shake.t > .8) S.shake = null; } },
      draw: function (c) {
        bg(c);
        BOX.forEach(function (B, b) {
          box(c, B.x, B.y, B.w, B.h, 20, 'rgba(255,255,255,.05)', B.col, 3);
          T(c, B.n, B.x + B.w / 2, B.y + 44, B.col, 32, 'center', 800, B.w - 20);
          var list = S.c.filter(function (k) { return k.in === b; }), cols = b === 1 ? 2 : 3;
          list.forEach(function (k, i) { ion(c, k.k, B.x + (i % cols + .5) * B.w / cols + Math.sin(S.t * 2 + i) * 5, B.y + 110 + Math.floor(i / cols) * 104, 48); });
          if (!list.length) T(c, '카드를 끌어 넣어요', B.x + B.w / 2, B.y + 190, 'rgba(255,255,255,.4)', 28, 'center', 700, B.w - 24);
        });
        var rest = S.c.filter(function (k) { return k.in < 0; });
        rest.sort(function (a, b) { return (S.drag && a === S.drag.k) ? 1 : (S.drag && b === S.drag.k) ? -1 : 0; });
        rest.forEach(function (k) {
          var x = k.x, sh = S.shake && S.shake.k === k; if (sh) x += Math.sin(S.shake.t * 40) * 10;
          box(c, x, k.y, W, H, 16, '#17283c', sh ? '#ff6b6b' : (S.drag && S.drag.k === k ? '#ffd60a' : 'rgba(255,255,255,.4)'), 3);
          ion(c, k.k, x + W / 2, k.y + 70, 52);
          T(c, ION[k.k].n, x + W / 2, k.y + H - 18, '#fff', 30, 'center', 800, W - 14);
        });
        if (!rest.length) { T(c, '모두 보냈어요!', 560, 180, '#7cf29a', 54); T(c, '색이 없는 이온도 이동했나요?', 560, 262, '#fff', 36); }
      }
    };
  }
  window.EL8 = { ION: ION, ion: ion, water: water, wire: wire, bulb: bulb, createProbe: createProbe, createKonjac: createKonjac, createGo: createGo };
})();
