/* 자극과 반응 10차시 「일정하게 유지되는 몸」 · 그림과 실험 (전역 SE10, 글씨·뇌는 SE1, 몸 윤곽은 SE7, 기관은 SE9 를 빌림)
   SE10.skin        : 피부를 세로로 잘라 본 모습 (혈관 굵기 · 땀 · 나가는 열)
   SE10.createSugar : 밥·운동 카드를 끌어 주고 혈액 속 포도당이 달라졌다가 돌아오는 것 보기
   SE10.createTemp  : 주위의 더위·추위를 끌어 바꾸며 피부·근육·갑상샘의 변화 보기
   SE10.createLoop  : 조절 과정 카드를 끌어 두 길 완성하기
   과학 약속
   - 혈당량이 높아지면 이자에서 인슐린이 더 분비되어 간(글라이코젠으로 저장)과 세포(흡수)에 작용한다.
     혈당량이 낮아지면 이자에서 글루카곤이 더 분비되어 간에 작용한다. 글루카곤은 세포에 흡수시키지 않는다.
   - 체온 조절: 뇌에서 알아차리고, 더우면 피부 혈관 확장·땀, 추우면 피부 혈관 수축·근육 떨림.
     타이록신에 의한 세포호흡 촉진은 천천히 나타난다. 자율신경은 다루지 않는다.
   - 땀은 마를 때(기화) 열을 빼앗는다. 추울 때에도 몸 밖으로 열은 나가며, 양이 줄어드는 것이다.
   - 체온·혈당량의 변화 크기와 빠르기, 알갱이 수는 알아보기 쉽게 바꾼 모형이다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, E = window.SE1, T = E.T, bx = E.box, dot = E.dot, lg = E.lg, rg = E.rg;
  var SIG = '#ffd60a';
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var hit = function (b, x, y) { return x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h; };

  /* ---------- 피부 단면: 왼쪽 위 (x,y), 크기 w×h. o: {dil 0~1, sweat 0~1, heat 0~1} ---------- */
  function skin(c, x, y, w, h, t, o) {
    o = o || {}; var d = o.dil == null ? .5 : o.dil, sw = o.sweat || 0, ht = o.heat == null ? d * .7 : o.heat, i, k = w / 500;
    var top = y + h * .27;
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    function surf() { c.beginPath(); c.moveTo(x, top); c.bezierCurveTo(x + w * .2, top - 9, x + w * .34, top + 8, x + w * .52, top); c.bezierCurveTo(x + w * .7, top - 8, x + w * .86, top + 7, x + w, top - 2); }
    surf(); c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.closePath(); c.fillStyle = lg(c, 0, top, 0, y + h, [[0, '#f2c3a2'], [.55, '#e7a489'], [1, '#e9c27c']]); c.fill();
    surf(); c.lineTo(x + w, top + h * .09); c.bezierCurveTo(x + w * .7, top + h * .13, x + w * .34, top + h * .08, x, top + h * .11); c.closePath(); c.fillStyle = '#d99a76'; c.fill();
    surf(); c.strokeStyle = '#8c5640'; c.lineWidth = 4; c.stroke();
    /* 혈관: 깊은 곳에서 올라와 피부 겉 가까이를 지나 내려감 */
    var vw = (7 + 27 * d) * k, P = [[-.04, .9], [.14, .86], [.17, .52], [.34, .47], [.5, .45], [.68, .46], [.8, .53], [.85, .86], [1.04, .9]];
    function path() { c.beginPath(); c.moveTo(x + P[0][0] * w, y + P[0][1] * h); for (var j = 1; j < P.length - 1; j++) c.quadraticCurveTo(x + P[j][0] * w, y + P[j][1] * h, x + (P[j][0] + P[j + 1][0]) / 2 * w, y + (P[j][1] + P[j + 1][1]) / 2 * h); c.lineTo(x + P[P.length - 1][0] * w, y + P[P.length - 1][1] * h); }
    c.lineCap = 'round'; c.lineJoin = 'round';
    path(); c.strokeStyle = '#7d2327'; c.lineWidth = vw + 7 * k; c.stroke(); path(); c.strokeStyle = '#d4545a'; c.lineWidth = vw; c.stroke();
    c.save(); c.setLineDash([5 * k, (78 - 60 * d) * k]); c.lineDashOffset = -t * 46; path(); c.strokeStyle = '#ffd3cf'; c.lineWidth = Math.max(3, vw * .5); c.stroke(); c.restore();
    /* 땀샘과 땀구멍 */
    var sx = x + w * .6, sy = y + h * .72;
    c.strokeStyle = '#4f7fae'; c.lineWidth = 7 * k; c.beginPath();
    for (i = 0; i <= 40; i++) { var a = i / 40 * TAU * 3, rr_ = (26 - i * .35) * k; var px = sx + Math.cos(a) * rr_, py = sy + Math.sin(a) * rr_ * .6 + (i - 20) * .5 * k; if (i) c.lineTo(px, py); else c.moveTo(px, py); } c.stroke();
    c.beginPath(); c.moveTo(sx + 6 * k, sy - 18 * k); c.bezierCurveTo(sx + 36 * k, sy - 60 * k, sx - 10 * k, top + 60 * k, sx + 14 * k, top); c.stroke();
    if (sw > .05) for (i = 0; i < 7; i++) {
      if (i / 7 > sw) continue;
      var dx = x + w * [.62, .24, .82, .42, .1, .72, .92][i], dr = (7 + 6 * sw) * k * (.8 + .2 * Math.sin(t * 2 + i));
      c.fillStyle = '#8fd0ff'; c.beginPath(); c.moveTo(dx, top - dr * 2.2); c.bezierCurveTo(dx + dr * 1.3, top - dr * .4, dx + dr, top + dr * .5, dx, top + dr * .4); c.bezierCurveTo(dx - dr, top + dr * .5, dx - dr * 1.3, top - dr * .4, dx, top - dr * 2.2); c.fill(); c.strokeStyle = '#2f78ae'; c.lineWidth = 1.5; c.stroke();
    }
    /* 나가는 열 */
    var n = Math.round(1 + ht * 6);
    for (i = 0; i < n; i++) {
      var hx = x + w * (i + .5) / n, u = (t * .5 + i * .37) % 1, hy = top - 14 - u * (top - y - 40);
      c.strokeStyle = 'rgba(255,150,90,' + (1 - u * .8) + ')'; c.lineWidth = 5 * k; c.beginPath(); c.moveTo(hx, hy); c.bezierCurveTo(hx - 12 * k, hy - 10, hx + 12 * k, hy - 20, hx, hy - 30); c.stroke();
    }
    c.restore();
  }
  function liver(c, x, y, s) { window.SE9.liver(c, x, y, s); }
  function pancreas(c, x, y, s) { window.SE9.pancreas(c, x, y, s); }
  function hexa(c, x, y, r) { window.SE9.hexa(c, x, y, r); }
  function rice(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#fbfaf2'; c.beginPath(); c.ellipse(0, -8, 38, 24, 0, Math.PI, TAU); c.fill(); c.strokeStyle = '#c9c3a8'; c.lineWidth = 2; c.stroke();
    c.fillStyle = lg(c, -40, 0, 40, 30, [[0, '#7fb6e8'], [1, '#2f6ea8']]); c.beginPath(); c.moveTo(-44, -8); c.bezierCurveTo(-40, 30, -16, 34, 0, 34); c.bezierCurveTo(16, 34, 40, 30, 44, -8); c.closePath(); c.fill(); c.strokeStyle = '#1d4a74'; c.stroke();
    c.restore();
  }
  function shoe(c, x, y, s) { /* 운동화 */
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = lg(c, 0, -24, 0, 18, [[0, '#ff9d6b'], [1, '#d0542b']]); c.beginPath(); c.moveTo(-42, 10); c.bezierCurveTo(-46, -24, -30, -26, -18, -18); c.bezierCurveTo(-6, -4, 6, -6, 22, -2); c.bezierCurveTo(46, 2, 48, 8, 44, 14); c.lineTo(-40, 16); c.closePath(); c.fill(); c.strokeStyle = '#6e2410'; c.lineWidth = 2; c.stroke();
    c.fillStyle = '#f2f4f8'; c.beginPath(); c.roundRect(-43, 12, 88, 12, 6); c.fill(); c.stroke();
    c.strokeStyle = '#fff'; c.lineWidth = 3; [-10, 2, 14].forEach(function (a) { c.beginPath(); c.moveTo(a, -10); c.lineTo(a - 6, 0); c.stroke(); });
    c.restore();
  }
  function btn(c, b, label, on, col) { bx(c, b.x, b.y, b.w, b.h, 16, on ? '#5a4a08' : col || '#0a66c2', on ? SIG : '#fff', 2.5); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', 30, 'center', 900, b.w - 14); }

  /* ================= 실험 1: 혈당량 ================= */
  function createSugar() {
    var S, out = [], seen = {}, TRAY = { food: { x: 20, y: 18, w: 250, h: 112 }, ex: { x: 290, y: 18, w: 250, h: 112 } };
    var BLOCK = { x: 596, y: 36, w: 500, h: 76 };
    function reset() { S = { t: 0, g: 1, hist: [1], acc: 0, ev: null, evT: 0, drag: null, p: [0, 0], store: .5, block: false, msg: '' }; }
    reset();
    function start(k) { S.ev = k; S.evT = 0; S.done = false; S.msg = ''; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (hit(BLOCK, x, y)) { S.block = !S.block; S.g = 1; S.hist = [1]; S.ev = null; S.store = .5; S.msg = S.block ? '가상: 이자의 호르몬이 작용하지 않아요.' : '호르몬이 다시 작용해요.'; return false; }
        for (var k in TRAY) if (hit(TRAY[k], x, y)) { if (S.ev && !S.done) { S.msg = '조금 기다린 뒤에 해요.'; return false; } if (Math.abs(S.g - 1) > .06) { S.msg = S.block ? '먼저 「처음으로」를 눌러요.' : '정상 범위로 돌아온 뒤에 해요.'; return false; } S.drag = k; S.p = [x, y]; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) S.p = [x, y]; },
      up: function () { if (!S.drag) return; var k = S.drag; S.drag = null; if (S.p[0] < 300 && S.p[1] > 150) start(k); else S.msg = '카드를 사람에게 끌어다 놓아요.'; },
      step: function (dt) {
        S.t += dt;
        if (S.ev) {
          S.evT += dt;
          var push = S.evT < 3 ? (S.ev === 'food' ? .2 : -.15) * dt : 0; S.g += push;
          if (!S.block && S.evT > 1.2) { var d = (S.g - 1) * Math.min(1, dt * .55); S.g -= d; S.store = clamp(S.store + d * .6, .08, .95); }
          if (!S.done && !S.block && S.evT > 4 && Math.abs(S.g - 1) < .05) {
            S.done = true; seen[S.ev] = 1;
            out.push(S.ev === 'food' ? '<b style="color:#b06a00">밥 먹기</b> · 혈당량 높아짐 → 이자에서 <b>인슐린</b> → 간에 저장·세포가 흡수 → 정상 범위' : '<b style="color:#1667b0">오래 걷기</b> · 혈당량 낮아짐 → 이자에서 <b>글루카곤</b> → 간에서 포도당 내보냄 → 정상 범위');
          }
          if (!S.done && S.block && S.evT > 7) { S.done = true; out.push('<b style="color:#c0392b">가상</b> · ' + (S.ev === 'food' ? '밥 먹기: 혈당량이 <b>높아진 채로</b> 남아요' : '오래 걷기: 혈당량이 <b>낮아진 채로</b> 남아요')); }
        }
        S.acc += dt; if (S.acc > .1) { S.acc = 0; if (S.ev && S.evT < 12) S.hist.push(S.g); }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        var food = TRAY.food, ex = TRAY.ex;
        bx(c, food.x, food.y, food.w, food.h, 16, '#173454', '#8fb8ee', 3); rice(c, food.x + 66, food.y + 56, .95); T(c, '밥 먹기', food.x + 172, food.y + 68, '#fff', 32, 'center', 900, 130);
        bx(c, ex.x, ex.y, ex.w, ex.h, 16, '#173454', '#8fb8ee', 3); shoe(c, ex.x + 50, ex.y + 56, .8); T(c, '오래 걷기', ex.x + 168, ex.y + 68, '#fff', 32, 'center', 900, 140);
        btn(c, BLOCK, S.block ? '가상: 호르몬 막음 (눌러 되돌리기)' : '가상 실험: 호르몬 막기', S.block, '#3a3a3c');
        window.SE7.body(c, 164, 170, .76, { plain: true });
        if (S.ev === 'food' && S.evT < 3) rice(c, 164, 250, .7); if (S.ev === 'ex' && S.evT < 3) shoe(c, 204, 720 - 4 - Math.abs(Math.sin(S.t * 8)) * 26, .8);
        T(c, '카드를 사람에게', 164, 752, SIG, 24, 'center', 800);
        /* 그래프 */
        var gx = 330, gy = 160, gw = 766, gh = 258, Y = function (v) { return gy + gh / 2 - (v - 1) * 170; };
        bx(c, gx, gy, gw, gh, 16, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.25)', 2);
        c.fillStyle = 'rgba(124,242,154,.18)'; c.fillRect(gx + 2, Y(1.08), gw - 4, Y(.92) - Y(1.08));
        T(c, '혈당량', gx + 16, gy + 36, '#fff', 28, 'left', 900); T(c, '정상 범위', gx + gw - 14, Y(1) + 9, '#7cf29a', 24, 'right', 800);
        c.strokeStyle = SIG; c.lineWidth = 6; c.lineJoin = 'round'; c.beginPath(); var H = S.hist.slice(-121); for (var i = 0; i < H.length; i++) { var px = gx + 24 + i * (gw - 190) / 120; if (i) c.lineTo(px, Y(H[i])); else c.moveTo(px, Y(H[i])); } c.stroke();
        dot(c, gx + 24 + (H.length - 1) * (gw - 190) / 120, Y(H[H.length - 1]), 9, SIG);
        T(c, '시간 →', gx + gw - 14, gy + gh - 12, '#8fa0b8', 22, 'right', 700);
        /* 이자 · 혈관 · 간 · 세포 */
        var sec = !S.block && S.ev && S.evT > 1.2 && !S.done && Math.abs(S.g - 1) > .04 ? (S.g > 1 ? 'ins' : 'glu') : null;
        bx(c, 330, 516, 766, 70, 34, '#6d1f25', '#c4544c', 5);
        var n = Math.round(clamp(12 + (S.g - 1) * 26, 3, 24));
        for (i = 0; i < n; i++) hexa(c, 356 + ((i * 197 + S.t * 40) % 714), 533 + (i % 3) * 18, 10);
        T(c, '혈관', 1076, 508, '#ff9d8f', 24, 'right', 800);
        pancreas(c, 420, 466, 1.1); T(c, '이자', 420, 444, '#fff', 26, 'center', 900);
        liver(c, 690, 664, 1.15); T(c, '간', 690, 738, '#fff', 28, 'center', 900);
        window.SE9.cell(c, 1040, 664, .8, 'x', 0, false); T(c, '세포', 1040, 744, '#fff', 28, 'center', 900);
        bx(c, 790, 608, 34, 120, 8, 'rgba(255,255,255,.08)', 'rgba(255,255,255,.4)', 2); bx(c, 793, 725 - 114 * S.store, 28, 114 * S.store, 5, '#d9a441');
        T(c, '간에 저장된', 834, 650, '#e9d8a6', 22, 'left', 800); T(c, '글라이코젠', 834, 680, '#e9d8a6', 22, 'left', 800);
        if (sec) {
          var name = sec === 'ins' ? '인슐린 분비' : '글루카곤 분비', col = sec === 'ins' ? '#9fd3ff' : '#c9b6ff';
          bx(c, 490, 432, 270, 56, 14, 'rgba(5,10,18,.96)', col, 3); T(c, name, 625, 471, col, 30, 'center', 900);
          for (i = 0; i < 4; i++) { var u = (S.t * .8 + i / 4) % 1; dot(c, 440 + u * 20, 476 + u * 52, 7, col); }
          for (i = 0; i < 4; i++) {
            var v = (S.t * .7 + i / 4) % 1;
            if (sec === 'ins') { hexa(c, 690 - 20 + i * 8, 560 + v * 76, 10); hexa(c, 1030 + i * 7, 560 + v * 76, 10); }
            else hexa(c, 680 + i * 10, 640 - v * 80, 10);
          }
        }
        if (S.msg) T(c, S.msg, 713, 140, S.block ? '#ffb4a8' : SIG, 26, 'center', 800, 760);
        if (S.drag) { if (S.drag === 'food') rice(c, S.p[0], S.p[1], 1.3); else shoe(c, S.p[0], S.p[1], 1.3); }
      }
    };
  }

  /* ================= 실험 2: 체온 ================= */
  function createTemp() {
    var S, out = [], seen = {}, X0 = 190, X1 = 930, TY = 76, BTN = { x: 800, y: 672, w: 300, h: 74 };
    function reset() { S = { t: 0, e: .5, re: .5, dil: .5, sw: 0, sh: 0, th: 0, drag: false, msg: '' }; }
    reset();
    var zone = function () { return S.e > .72 ? 'hot' : S.e < .28 ? 'cold' : 'mild'; };
    var ZN = { hot: '더운 곳', cold: '추운 곳', mild: '덥지도 춥지도 않은 곳' };
    function settled() { return !S.drag && Math.abs(S.e - S.re) < .06; }
    function sun(c, x, y) { for (var i = 0; i < 8; i++) { var a = i * TAU / 8 + S.t * .3; c.strokeStyle = '#ffb02e'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + Math.cos(a) * 30, y + Math.sin(a) * 30); c.lineTo(x + Math.cos(a) * 42, y + Math.sin(a) * 42); c.stroke(); } dot(c, x, y, 23, '#ffd23f'); }
    function snow(c, x, y) { c.strokeStyle = '#cfe8ff'; c.lineWidth = 4; c.lineCap = 'round'; for (var i = 0; i < 6; i++) { var a = i * TAU / 6, ex = x + Math.cos(a) * 36, ey = y + Math.sin(a) * 36; c.beginPath(); c.moveTo(x, y); c.lineTo(ex, ey); c.stroke(); [-1, 1].forEach(function (s) { var mx = x + Math.cos(a) * 22, my = y + Math.sin(a) * 22; c.beginPath(); c.moveTo(mx, my); c.lineTo(mx + Math.cos(a + s * .8) * 12, my + Math.sin(a + s * .8) * 12); c.stroke(); }); } }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (hit(BTN, x, y)) {
          if (!settled()) { S.msg = '몸의 반응이 나타날 때까지 잠깐 기다려요.'; return false; }
          var z = zone(); seen[z] = 1; S.msg = '기록했어요.';
          out.push(z === 'hot' ? '<b style="color:#c0392b">더운 곳</b> · 피부 혈관 넓어짐 · 땀 많아짐 · 떨림 없음' : z === 'cold' ? '<b style="color:#1667b0">추운 곳</b> · 피부 혈관 좁아짐 · 땀 거의 없음 · 근육 떨림 · 타이록신 늘어남' : '<b style="color:#667">' + ZN.mild + '</b> · 혈관 보통 · 땀 거의 없음 · 떨림 없음');
          return false;
        }
        if (Math.abs(y - TY) < 70 && x > X0 - 50 && x < X1 + 50) { S.drag = true; S.msg = ''; S.e = clamp((x - X0) / (X1 - X0), 0, 1); return true; }
        return false;
      },
      move: function (x) { if (S.drag) S.e = clamp((x - X0) / (X1 - X0), 0, 1); },
      up: function () { S.drag = false; },
      step: function (dt) {
        S.t += dt; var e = S.e, a = 1 - Math.exp(-dt / 1.1), f = function (v, to) { return v + (to - v) * a; };
        S.re += (e - S.re) * (1 - Math.exp(-dt / 1.6));
        S.dil = f(S.dil, clamp(.5 + (e - .5) * 1.25, 0, 1)); S.sw = f(S.sw, clamp((e - .58) / .36, 0, 1)); S.sh = f(S.sh, clamp((.36 - e) / .3, 0, 1));
        S.th += (clamp((.4 - e) / .35, 0, 1) - S.th) * (1 - Math.exp(-dt / 2.6));
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        snow(c, 90, TY); sun(c, 1030, TY);
        bx(c, X0, TY - 14, X1 - X0, 28, 14, lg(c, X0, 0, X1, 0, [[0, '#3d7fd0'], [.5, '#566b80'], [1, '#d96a32']]), 'rgba(255,255,255,.5)', 2);
        var hx = X0 + (X1 - X0) * S.e; dot(c, hx, TY, 38, '#fff'); c.strokeStyle = SIG; c.lineWidth = 6; c.beginPath(); c.arc(hx, TY, 38, 0, TAU); c.stroke();
        T(c, '나', hx, TY + 12, '#1c1c1e', 34, 'center', 900);
        T(c, '동그라미를 끌어 주위를 춥게, 덥게', 560, 146, SIG, 26, 'center', 800);
        /* 피부 */
        bx(c, 14, 164, 690, 494, 18, 'rgba(255,255,255,.04)', 'rgba(255,255,255,.22)', 2);
        skin(c, 26, 214, 666, 434, S.t, { dil: S.dil, sweat: S.sw, heat: .12 + .88 * S.dil });
        T(c, '피부를 잘라 본 모습', 34, 202, '#fff', 28, 'left', 900); T(c, '〰 나가는 열', 686, 202, '#ffb08a', 26, 'right', 800);
        T(c, '혈관', 120, 620, '#7d2327', 28, 'center', 900); T(c, '땀샘', 508, 628, '#24557d', 28, 'center', 900);
        /* 근육 */
        bx(c, 716, 164, 190, 340, 18, 'rgba(255,255,255,.04)', 'rgba(255,255,255,.22)', 2);
        var j = S.sh * 8 * Math.sin(S.t * 34);
        window.SE9.muscle(c, 811 + j, 322, 220, 4);
        if (S.sh > .3) { c.strokeStyle = SIG; c.lineWidth = 4; [-1, 1].forEach(function (s) { [280, 330, 380].forEach(function (y) { c.beginPath(); c.moveTo(811 + s * 56, y - 14); c.quadraticCurveTo(811 + s * 70, y, 811 + s * 56, y + 14); c.stroke(); }); }); }
        T(c, '근육', 811, 202, '#fff', 28, 'center', 900); T(c, S.sh > .3 ? '떨려요' : '떨림 없음', 811, 480, S.sh > .3 ? SIG : '#8fa0b8', 28, 'center', 900);
        /* 갑상샘 */
        bx(c, 916, 164, 190, 340, 18, 'rgba(255,255,255,.04)', 'rgba(255,255,255,.22)', 2);
        T(c, '갑상샘', 1011, 202, '#fff', 28, 'center', 900);
        window.SE9.thyroid(c, 1011, 262, 2);
        T(c, '타이록신', 1011, 340, '#ff9d8f', 26, 'center', 800);
        var lv = .3 + .6 * S.th; bx(c, 990, 354, 42, 126, 8, 'rgba(255,255,255,.08)', 'rgba(255,255,255,.4)', 2); bx(c, 994, 476 - 118 * lv, 34, 118 * lv, 5, '#ff9d8f');
        /* 체온 */
        var temp = 36.5 + (S.e - S.re) * 1.6;
        bx(c, 716, 516, 390, 142, 18, 'rgba(255,255,255,.04)', 'rgba(255,255,255,.22)', 2);
        T(c, '체온', 736, 554, '#fff', 28, 'left', 900); T(c, '36.5 ℃ 안팎', 1090, 554, '#7cf29a', 24, 'right', 800);
        bx(c, 740, 590, 342, 22, 11, 'rgba(255,255,255,.14)'); bx(c, 866, 590, 90, 22, 6, 'rgba(124,242,154,.55)');
        var mx = 911 + clamp(temp - 36.5, -1.1, 1.1) * 150; c.fillStyle = SIG; c.beginPath(); c.moveTo(mx, 588); c.lineTo(mx - 15, 564); c.lineTo(mx + 15, 564); c.closePath(); c.fill();
        T(c, '낮음', 756, 646, '#9fd3ff', 24, 'center', 800); T(c, '높음', 1066, 646, '#ffb4a8', 24, 'center', 800);
        btn(c, BTN, '지금 모습 기록', false);
        T(c, S.msg || '변화의 크기와 빠르기는 바꾼 모형이에요.', 30, 718, S.msg ? SIG : 'rgba(255,255,255,.6)', 26, 'left', 800, 750);
      }
    };
  }

  /* ================= 실험 3: 조절 과정 길 만들기 ================= */
  var CARD = [
    { t: '뇌가 신호를 보내요', k: 'b' }, { t: '피부 혈관 확장', k: 'h' }, { t: '근육 떨림', k: 'c' }, { t: '뇌가 신호를 보내요', k: 'b' },
    { t: '피부 혈관 수축', k: 'c' }, { t: '땀 분비 늘어남', k: 'h' }, { t: '세포호흡 촉진', k: 'c' }
  ];
  function createLoop() {
    var S, out = [];
    var SL = [
      { k: 'b', r: 0, x: 24, y: 96, w: 260, h: 90 }, { k: 'h', r: 0, x: 340, y: 96, w: 240, h: 90 }, { k: 'h', r: 0, x: 596, y: 96, w: 240, h: 90 },
      { k: 'b', r: 1, x: 24, y: 320, w: 260, h: 90 }, { k: 'c', r: 1, x: 340, y: 320, w: 240, h: 90 }, { k: 'c', r: 1, x: 596, y: 320, w: 240, h: 90 }, { k: 'c', r: 1, x: 596, y: 420, w: 240, h: 90 }
    ];
    var HOME = CARD.map(function (_, i) { return { x: 24 + (i % 4) * 274, y: 564 + Math.floor(i / 4) * 98 }; });
    function reset() { S = { t: 0, in: {}, at: {}, drag: null, p: [0, 0], off: [0, 0], msg: '', col: SIG, done: {} }; }
    reset();
    function cpos(i) { if (S.drag === i) return { x: S.p[0] + S.off[0], y: S.p[1] + S.off[1] }; if (S.at[i] != null) { var s = SL[S.at[i]]; return { x: s.x + (s.w - 250) / 2, y: s.y + 4 }; } return HOME[i]; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(S.at).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 0; i < CARD.length; i++) { if (S.at[i] != null) continue; var p = cpos(i); if (x > p.x && x < p.x + 250 && y > p.y && y < p.y + 82) { S.drag = i; S.p = [x, y]; S.off = [p.x - x, p.y - y]; S.msg = ''; return true; } }
        return false;
      },
      move: function (x, y) { if (S.drag != null) S.p = [x, y]; },
      up: function () {
        if (S.drag == null) return; var i = S.drag, p = cpos(i), cx_ = p.x + 125, cy_ = p.y + 41, k = -1; S.drag = null;
        SL.forEach(function (s, j) { if (k < 0 && S.in[j] == null && cx_ > s.x - 8 && cx_ < s.x + s.w + 8 && cy_ > s.y - 8 && cy_ < s.y + s.h + 8) k = j; });
        if (k < 0) { if (cy_ < 548) S.msg = '빈 칸 위에 놓아요.'; return; }
        var s = SL[k], C = CARD[i];
        if (C.k !== s.k) { S.col = '#ffb4a8'; S.msg = C.k === 'b' ? '힌트: 뇌는 맨 먼저 알아차려요.' : s.k === 'b' ? '힌트: 변화를 먼저 알아차리는 곳은?' : '힌트: 열을 더 내보낼 때일까, 덜 내보내고 더 만들 때일까?'; return; }
        S.in[k] = i; S.at[i] = k; S.col = '#7cf29a'; S.msg = '맞는 자리예요.';
        [0, 1].forEach(function (r) {
          var need = r ? [3, 4, 5, 6] : [0, 1, 2];
          if (!S.done[r] && need.every(function (j) { return S.in[j] != null; })) {
            S.done[r] = 1;
            out.push(r ? '<b style="color:#1667b0">체온이 낮아졌을 때</b> · 뇌 → 피부 혈관 수축(열 방출 줄어듦), 근육 떨림·세포호흡 촉진(열 발생 늘어남) → 체온 올라감' : '<b style="color:#c0392b">체온이 높아졌을 때</b> · 뇌 → 피부 혈관 확장, 땀 분비(열 방출 늘어남) → 체온 내려감');
          }
        });
      },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        [['체온이 높아졌을 때', 14, 14, 204, '#ff9d8f', 'rgba(255,120,90,.08)'], ['체온이 낮아졌을 때', 14, 238, 284, '#9fd3ff', 'rgba(110,180,255,.08)']].forEach(function (q) { bx(c, q[1], q[2], 1092, q[3], 18, q[5], q[4], 2); T(c, q[0], 30, q[2] + 48, q[4], 34, 'left', 900); });
        SL.forEach(function (s, j) { bx(c, s.x, s.y, s.w, s.h, 16, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.45)', 2.5); if (S.in[j] == null) T(c, '?', s.x + s.w / 2, s.y + 60, '#6b7890', 44, 'center', 900); });
        [[0, 141], [1, 365]].forEach(function (q) {
          var col = S.done[q[0]] ? '#7cf29a' : 'rgba(255,255,255,.45)';
          [[290, 334], [846, 890]].forEach(function (a) { c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 8; c.beginPath(); c.moveTo(a[0], q[1]); c.lineTo(a[1] - 16, q[1]); c.stroke(); c.beginPath(); c.moveTo(a[1], q[1]); c.lineTo(a[1] - 20, q[1] - 13); c.lineTo(a[1] - 20, q[1] + 13); c.closePath(); c.fill(); });
          bx(c, 896, q[1] - 56, 200, 112, 18, S.done[q[0]] ? '#1f5a38' : 'rgba(255,255,255,.07)', col, 3);
          T(c, '체온이', 996, q[1] - 8, '#fff', 30, 'center', 900); T(c, q[0] ? '올라가요' : '내려가요', 996, q[1] + 34, '#fff', 30, 'center', 900);
        });
        T(c, S.msg || '카드를 끌어 빈 칸에 놓아요.', 560, 551, S.msg ? S.col : SIG, 27, 'center', 800, 1060);
        for (var i = 0; i < CARD.length; i++) { if (S.drag === i) continue; card(c, i); }
        if (S.drag != null) card(c, S.drag);
      }
    };
    function card(c, i) { var p = cpos(i), on = S.at[i] != null; bx(c, p.x, p.y, 250, 82, 14, on ? '#24476e' : '#0a66c2', on ? '#7cf29a' : '#fff', 2.5); T(c, CARD[i].t, p.x + 125, p.y + 52, '#fff', 29, 'center', 900, 232); }
  }

  window.SE10 = { skin: skin, rice: rice, shoe: shoe, createSugar: createSugar, createTemp: createTemp, createLoop: createLoop };
})();
