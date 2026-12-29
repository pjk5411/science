/* 식물과 에너지 5차시 「양분의 저장과 이용」 · 그림 도구와 실험 (전역 PL5, 글씨·잎 그림은 PL1)
   과학 약속
   - 광합성으로 처음 만든 포도당은 많은 식물에서 녹말로 바뀌어 잎의 엽록체에 잠시 저장된다.
     녹말은 주로 밤에 설탕으로 바뀌어 체관을 따라 옮겨 간다(낮에도 일부는 옮겨 간다).
   - 그래서 잎의 녹말은 저녁에 가장 많고, 밤을 지낸 이른 아침에는 거의 없다. 색의 진하기는 예시이다.
   - 옮긴 양분은 호흡의 에너지원, 몸을 이루는 재료(자람), 저장에 쓰인다.
   - 콩(대두)은 단백질, 땅콩은 지방을 많이 저장한다. 저장 물질은 「주로 저장하는 것」이다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, P = window.PL1, T = P.T, box = P.box, lg = P.lg, leaf = P.leaf;
  function btn(c, b, label, on, col, off) { box(c, b.x, b.y, b.w, b.h, 18, off ? '#2a3340' : (on ? (col || '#0a84ff') : '#27364d'), off ? '#55606e' : '#cfe0ff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 11, off ? '#8b95a3' : '#fff', 30, 'center', 800, b.w - 16); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function ell(c, x, y, rx, ry, rot, fill, line, lw) { c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = lw || 2; c.stroke(); } }
  function rg(c, x, y, r, a, b) { var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .08, x, y, r); g.addColorStop(0, a); g.addColorStop(1, b); return g; }
  function curve(c, p, col, w) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(p[0], p[1]); for (var i = 2; i + 5 < p.length; i += 6) c.bezierCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3], p[i + 4], p[i + 5]); c.stroke(); }

  /* ---------- 저장 작물 그림 : (x,y) 가운데, k = 크기(1 ≒ 폭 150) ---------- */
  function crop(c, key, x, y, k) {
    var i, j, a;
    c.save(); c.translate(x, y); c.scale(k, k); c.lineCap = 'round'; c.lineJoin = 'round';
    if (key === 'sweet') {
      c.rotate(-.18);
      c.beginPath(); c.moveTo(-72, 6); c.bezierCurveTo(-52, -20, -20, -40, 22, -34); c.bezierCurveTo(52, -30, 62, -12, 76, -10); c.bezierCurveTo(60, 8, 46, 34, 6, 34); c.bezierCurveTo(-30, 34, -50, 18, -72, 6); c.closePath();
      c.fillStyle = lg(c, 0, -38, 0, 36, [[0, '#c4587a'], [.5, '#96345a'], [1, '#5e1c38']]); c.fill(); c.strokeStyle = '#45132a'; c.lineWidth = 2; c.stroke();
      curve(c, [-72, 6, -82, 10, -88, 8, -96, 14], '#c99a6a', 3); curve(c, [76, -10, 86, -12, 90, -20, 98, -20], '#c99a6a', 3);
      [[-34, 20, -40, 36, -36, 44, -46, 50], [10, 34, 16, 46, 10, 52, 18, 60], [36, 24, 48, 34, 46, 40, 58, 44], [-10, -37, -12, -46, -4, -50, -10, -58]].forEach(function (p) { curve(c, p, '#d3a777', 2); });
      for (i = 0; i < 9; i++) ell(c, -46 + i * 12, -10 + (i % 3) * 13, 6, 1.6, .2, 'rgba(50,10,25,.45)');
    } else if (key === 'potato') {
      c.beginPath(); c.moveTo(-68, 2); c.bezierCurveTo(-70, -40, -20, -52, 24, -42); c.bezierCurveTo(70, -32, 80, 6, 58, 30); c.bezierCurveTo(32, 54, -30, 46, -52, 32); c.bezierCurveTo(-64, 24, -68, 14, -68, 2); c.closePath();
      c.fillStyle = rg(c, 0, 0, 80, '#eacb8a', '#a57b41'); c.fill(); c.strokeStyle = '#7a5527'; c.lineWidth = 2; c.stroke();
      [[-34, -18], [6, -28], [36, -6], [-8, 14], [26, 28], [-46, 14]].forEach(function (p) { curve(c, [p[0] - 8, p[1] - 3, p[0] - 3, p[1] + 5, p[0] + 4, p[1] + 5, p[0] + 8, p[1] - 2], '#72501f', 2.4); ell(c, p[0], p[1] + 1, 3, 2.4, 0, '#d9d3a0'); });
      for (i = 0; i < 26; i++) ell(c, -50 + ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*104), -30 + ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*62), 1.6, 1.6, 0, 'rgba(110,75,30,.45)');
    } else if (key === 'onion') {
      [[-12, -44, -22, -70, -26, -80, -38, -92], [2, -46, 2, -74, 10, -84, 8, -98], [12, -42, 24, -62, 34, -66, 44, -82]].forEach(function (p, i) { curve(c, p, i === 1 ? '#7cc454' : '#579a3c', 8); });
      c.beginPath(); c.moveTo(0, -48); c.bezierCurveTo(10, -36, 60, -22, 60, 10); c.bezierCurveTo(60, 40, 28, 52, 0, 52); c.bezierCurveTo(-28, 52, -60, 40, -60, 10); c.bezierCurveTo(-60, -22, -10, -36, 0, -48); c.closePath();
      c.fillStyle = rg(c, 0, 4, 70, '#f6cf85', '#a9661f'); c.fill(); c.strokeStyle = '#7d4a13'; c.lineWidth = 2; c.stroke();
      [-38, -19, 0, 19, 38].forEach(function (d) { curve(c, [0, -46, d * .5, -28, d * 1.35, -8, d * 1.3, 14], 'rgba(120,66,12,.5)', 1.6); curve(c, [d * 1.3, 14, d * 1.25, 34, d * .7, 46, d * .2, 51], 'rgba(120,66,12,.5)', 1.6); });
      for (i = -4; i <= 4; i++) curve(c, [i * 3, 52, i * 5, 60, i * 4, 62, i * 7, 70], '#e3d3b0', 1.8);
    } else if (key === 'grape') {
      curve(c, [0, -62, -2, -50, 4, -44, 0, -32], '#6d8c3a', 6);
      leaf(c, 3, -52, 46, 34, -.15, { noStem: true });
      [[-36, -26], [-6, -30], [24, -26], [-46, 0], [-18, -4], [12, -2], [40, 0], [-30, 24], [0, 24], [30, 24], [-14, 48], [14, 48], [0, 68]].forEach(function (p) { ell(c, p[0], p[1], 18, 19, 0, rg(c, p[0], p[1], 20, '#b084d8', '#46206a'), '#2f1248', 1.4); ell(c, p[0] - 6, p[1] - 7, 4, 3, -.5, 'rgba(255,255,255,.55)'); });
    } else if (key === 'soy') {
      c.rotate(-.12);
      c.beginPath(); c.moveTo(-76, -6); c.bezierCurveTo(-60, -40, -34, -26, -24, -30); c.bezierCurveTo(-6, -42, 12, -26, 24, -30); c.bezierCurveTo(44, -40, 66, -26, 78, -2); c.bezierCurveTo(56, 34, 14, 38, -10, 36); c.bezierCurveTo(-40, 34, -66, 20, -76, -6); c.closePath();
      c.fillStyle = lg(c, 0, -36, 0, 38, [[0, '#c6b06a'], [1, '#8b7436']]); c.fill(); c.strokeStyle = '#5d4b1c'; c.lineWidth = 2.5; c.stroke();
      ell(c, 1, 2, 66, 25, 0, '#6e5a27');
      [-42, 1, 44].forEach(function (d) { ell(c, d, 2, 20, 19, 0, rg(c, d, 2, 21, '#fff2b8', '#d2a83e'), '#8a6a1c', 1.5); ell(c, d, 14, 7, 2.6, 0, '#7a5a1e'); });
      curve(c, [-76, -6, -84, -10, -88, -18, -96, -20], '#6d8c3a', 5);
    } else if (key === 'peanut') {
      function shell(dx, dy, rot) { c.save(); c.translate(dx, dy); c.rotate(rot); c.beginPath(); c.moveTo(-56, 0); c.bezierCurveTo(-58, -30, -18, -32, -4, -16); c.bezierCurveTo(8, -34, 56, -30, 56, 0); c.bezierCurveTo(56, 30, 8, 34, -4, 16); c.bezierCurveTo(-18, 32, -58, 30, -56, 0); c.closePath(); c.fillStyle = rg(c, 0, 0, 62, '#f0d29a', '#b4854a'); c.fill(); c.strokeStyle = '#80592a'; c.lineWidth = 2; c.stroke(); for (i = -4; i <= 4; i++) curve(c, [i * 11, -20, i * 11 + 4, -8, i * 11 - 4, 8, i * 11, 20], 'rgba(125,85,40,.45)', 1.4); c.restore(); }
      shell(-10, -28, -.12);
      [[-20, 30, -.2], [42, 24, .35]].forEach(function (p) { ell(c, p[0], p[1], 27, 18, p[2], rg(c, p[0], p[1], 28, '#e6937a', '#8f3a2c'), '#6b261c', 1.6); curve(c, [p[0] - 18, p[1] + 2, p[0] - 6, p[1] - 4, p[0] + 6, p[1] - 4, p[0] + 18, p[1] - 2], 'rgba(255,220,200,.55)', 1.6); });
    } else if (key === 'cane') {
      [[-30, .1], [6, -.04], [42, -.16]].forEach(function (s, n) {
        c.save(); c.translate(s[0], 0); c.rotate(s[1]);
        box(c, -13, -70, 26, 142, 5, lg(c, -13, 0, 13, 0, [[0, n === 1 ? '#566b25' : '#5a2f4a'], [.4, n === 1 ? '#c6d668' : '#b9708c'], [1, n === 1 ? '#52641f' : '#4d2440']]), '#2f3512', 1.6);
        for (j = -46; j <= 46; j += 36) { box(c, -15, j, 30, 7, 3, '#d8c98a', '#6b5a26', 1.2); }
        ell(c, 0, 72, 13, 6, 0, '#efe3b8', '#8a7a3a', 1.4);
        c.restore();
      });
      curve(c, [8, -70, 20, -92, 48, -92, 66, -78], '#6fae3e', 6); curve(c, [6, -70, -8, -96, -34, -96, -56, -82], '#579a3c', 6);
    }
    c.restore();
  }

  /* ================= 실험 1: 잎의 하루 (아이오딘 확인) ================= */
  var TIMES = [{ a: '아침', b: '6시', lv: .08, say: '청람색이 거의 안 보여요' }, { a: '낮', b: '12시', lv: .6, say: '청람색으로 변해요' }, { a: '저녁', b: '6시', lv: 1, say: '아주 진한 청람색이에요' }, { a: '밤', b: '12시', lv: .5, say: '청람색이 옅어졌어요' }, { a: '이튿날', b: '6시', lv: .06, say: '청람색이 거의 안 보여요' }];
  function mix(a, b, f) { var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16), o = 0; [16, 8, 0].forEach(function (s) { o |= Math.round(((x >> s) & 255) * (1 - f) + ((y >> s) & 255) * f) << s; }); return '#' + (o | 0x1000000).toString(16).slice(1); }
  function iodCol(lv) { return { a: mix('#ecd28a', '#4a5aa8', lv), b: mix('#cf9f45', '#232f70', lv), c: mix('#a2722a', '#121a48', lv), v: 'rgba(120,90,60,.45)' }; }
  function createDay() {
    var S, out = [], seen = {}, TR = { x: 70, y: 646, w: 520 }, BT = { x: 714, y: 628, w: 340, h: 84 };
    function reset() { S = { i: 0, td: false, p: -1, shown: -1, t: 0 }; }
    reset();
    function sky(c) {
      var cols = [['#5a6da0', '#f3b98c'], ['#3f7fb8', '#a9cfe2'], ['#41508a', '#f29a62'], ['#0d1430', '#27355e'], ['#5a6da0', '#f3b98c']][S.i];
      box(c, 18, 24, 604, 520, 22, lg(c, 0, 24, 0, 544, [[0, cols[0]], [1, cols[1]]]), '#7e93ad', 3);
      if (S.i === 1) P.sun(c, 320, 100, 34, S.t);
      else if (S.i === 2) P.sun(c, 540, 300, 34, S.t);
      else if (S.i === 3) { ell(c, 500, 110, 34, 34, 0, '#f2efd5'); ell(c, 486, 100, 30, 30, 0, '#141d40'); for (var k = 0; k < 14; k++) ell(c, 50 + ((Math.abs(Math.sin(k*12.9898+4.1)*43758.5453)%1)*540), 50 + ((Math.abs(Math.sin(k*78.233+1.3)*24634.6345)%1)*190), 2.4, 2.4, 0, 'rgba(255,255,255,.75)'); }
      else P.sun(c, 100, 320, 34, S.t);
    }
    return {
      reset: function () { seen = {}; reset(); },
      info: function () { return { n: Object.keys(seen).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(BT, x, y)) { if (S.p < 0) { S.p = 0; S.shown = -1; } return false; }
        if (y > TR.y - 50 && y < TR.y + 100 && x > TR.x - 46 && x < TR.x + TR.w + 46) { if (S.p >= 0) return false; S.td = true; this.move(x, y); return true; }
        return false;
      },
      move: function (x) { if (S.td) { var i = Math.max(0, Math.min(4, Math.round((x - TR.x) / TR.w * 4))); if (i !== S.i) { S.i = i; S.shown = -1; } } },
      up: function () { S.td = false; },
      step: function (dt) {
        S.t += dt;
        if (S.p >= 0) { S.p += dt / 2.6; if (S.p >= 1) { S.p = -1; S.shown = S.i; var T0 = TIMES[S.i]; if (!seen[S.i]) { seen[S.i] = 1; out.push('<b>' + T0.a + ' ' + T0.b + '</b> 잎 → ' + T0.say); } } }
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        sky(c);
        c.fillStyle = '#4b3424'; c.fillRect(21, 500, 598, 42);
        curve(c, [320, 506, 312, 420, 330, 320, 320, 190], '#4f8a34', 14);
        [[318, 440, -2.75, 170], [320, 390, -.4, 180], [322, 300, -2.6, 160], [324, 260, -.55, 150], [320, 196, -1.7, 100]].forEach(function (l) { leaf(c, l[0], l[1], l[3], l[3] * .62, l[2], { shadow: true }); });
        if (S.i === 3) { c.fillStyle = 'rgba(5,10,30,.3)'; c.fillRect(21, 180, 598, 360); }
        box(c, 40, 40, 270, 56, 14, 'rgba(8,14,24,.8)');
        T(c, TIMES[S.i].a + ' ' + TIMES[S.i].b, 175, 80, '#ffd60a', 34, 'center', 900, 250);
        /* 지금까지 확인한 잎 */
        TIMES.forEach(function (m, i) { var hx = TR.x + TR.w * i / 4; if (seen[i]) leaf(c, hx - 36, 590, 62, 44, 0, { col: iodCol(m.lv), noStem: true }); else T(c, '·', hx, 600, 'rgba(255,255,255,.35)', 40); });
        box(c, TR.x, TR.y - 7, TR.w, 14, 7, '#33475f');
        TIMES.forEach(function (m, i) { var hx = TR.x + TR.w * i / 4; ell(c, hx, TR.y, 8, 8, 0, '#9fb6d6'); T(c, m.a, hx, TR.y + 62, i === S.i ? '#ffd60a' : '#cfe0ff', 26, 'center', 800, 110); T(c, m.b, hx, TR.y + 96, i === S.i ? '#ffd60a' : '#cfe0ff', 26, 'center', 800, 110); });
        var kx = TR.x + TR.w * S.i / 4; ell(c, kx, TR.y, 30, 30, 0, '#ffd60a', '#fff', 4); T(c, '↔', kx, TR.y + 11, '#000', 30);
        /* 확인 접시 */
        box(c, 646, 24, 462, 590, 22, 'rgba(255,255,255,.04)', 'rgba(255,255,255,.3)', 2);
        T(c, '아이오딘 용액으로 확인', 877, 72, '#cfe0ff', 30, 'center', 800, 430);
        ell(c, 877, 330, 196, 190, 0, 'rgba(235,245,255,.92)', '#9fb6d6', 8); ell(c, 877, 330, 170, 165, 0, null, 'rgba(120,150,190,.35)', 3);
        if (S.p >= 0) {
          var p = S.p, col = p < .45 ? { a: mix('#8fd062', '#f4f1d8', p / .45), b: mix('#3f9a3a', '#e4dfbb', p / .45), c: mix('#1f6a2b', '#c9c299', p / .45), v: 'rgba(120,130,90,.5)' } : p < .65 ? { a: '#f4f1d8', b: '#e4dfbb', c: '#c9c299', v: 'rgba(120,130,90,.5)' } : iodCol(TIMES[S.i].lv * (p - .65) / .35);
          leaf(c, 737, 370, 260, 170, -.22, { col: col, shadow: true });
          if (p > .55 && p < .8) for (var q = 0; q < 4; q++) P.drop(c, 830 + q * 30, 150 + ((p * 900 + q * 37) % 150), 9, '#c8862c');
          box(c, 690, 536, 374, 58, 14, '#10202e'); T(c, p < .45 ? '에탄올 물중탕으로 색 빼기' : '아이오딘 용액 떨어뜨리기', 877, 576, '#ffd60a', 27, 'center', 800, 350);
        } else if (S.shown >= 0) {
          leaf(c, 737, 370, 260, 170, -.22, { col: iodCol(TIMES[S.shown].lv), shadow: true });
          box(c, 690, 536, 374, 58, 14, '#10202e', '#ffd60a', 2); T(c, TIMES[S.shown].say, 877, 576, '#fff', 28, 'center', 800, 350);
        } else {
          T(c, '?', 877, 368, '#54708f', 110, 'center', 900);
          T(c, '이 시각의 잎을 따 봐요', 877, 576, 'rgba(255,255,255,.65)', 28, 'center', 700, 420);
        }
        btn(c, BT, S.p >= 0 ? '확인하는 중' : '잎 따서 확인', S.p < 0, '#0a84ff', S.p >= 0);
        T(c, '색의 진하기는 예시예요', 884, 754, 'rgba(255,255,255,.55)', 24, 'center', 700, 440);
      }
    };
  }

  /* ================= 실험 2: 양분이 가는 길 모형 ================= */
  var SL = [
    { x: 40, y: 92, w: 250, cap: '① 광합성으로 처음', ans: '포도당' },
    { x: 40, y: 246, w: 250, cap: '② 낮에 잎에 잠시', ans: '녹말' },
    { x: 40, y: 400, w: 250, cap: '③ 옮길 때의 모습', ans: '설탕' },
    { x: 400, y: 400, w: 250, cap: '④ 지나가는 길', ans: '체관' },
    { x: 832, y: 92, w: 250, cap: '새싹: 새 세포, 자람', ans: '몸 만들기' },
    { x: 832, y: 246, w: 250, cap: '살아 있는 모든 세포', ans: '호흡' },
    { x: 832, y: 400, w: 250, cap: '땅속 감자: 남은 것', ans: '저장' }];
  var TK = ['저장', '설탕', '물관', '포도당', '호흡', '체관', '산소', '몸 만들기', '녹말'];
  function createRoute() {
    var S, out = [], best = 0, B = { x: 900, y: 590, w: 200, h: 152 };
    function home(i) { return { x: 20 + (i % 5) * 172, y: 582 + Math.floor(i / 5) * 86, w: 162, h: 74 }; }
    function reset() { S = { at: TK.map(function () { return -1; }), ok: {}, drag: null, tries: 0, msg: '', t: 0 }; }
    reset();
    function count() { return Object.keys(S.ok).length; }
    function chip(c, s, x, y, w, h, ok) { box(c, x, y, w, h, 14, ok ? '#1f5236' : '#27415f', ok ? '#7cf29a' : '#cfe0ff', 3); T(c, s, x + w / 2, y + h / 2 + 11, '#fff', 30, 'center', 800, w - 22); }
    function flow(c, pts, col, n) { var i, L = [], sum = 0; for (i = 1; i < pts.length; i++) { var d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); sum += d; } for (var k = 0; k < n; k++) { var s = ((S.t * 130 + k * sum / n) % sum), j = 0; while (j < L.length - 1 && s > L[j]) { s -= L[j]; j++; } var f = s / L[j]; ell(c, pts[j][0] + (pts[j + 1][0] - pts[j][0]) * f, pts[j][1] + (pts[j + 1][1] - pts[j][1]) * f, 10, 10, 0, col, '#5a3a00', 2); } }
    return {
      reset: function () { best = 0; reset(); },
      info: function () { return { n: best }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(B, x, y)) {
          if (count() === 7) return false;
          var put = S.at.filter(function (s) { return s >= 0; }).length;
          if (put === count()) { S.msg = '카드를 칸에 먼저 올려요'; return false; }
          S.tries++; var bad = 0;
          TK.forEach(function (w, i) { var s = S.at[i]; if (s < 0 || S.ok[i]) return; if (SL[s].ans === w) S.ok[i] = 1; else { S.at[i] = -1; bad++; } });
          best = Math.max(best, count());
          S.msg = count() === 7 ? '모형 완성! 말로 이어서 설명해 봐요' : bad ? '틀린 카드는 아래로 돌아왔어요' : '좋아요, 남은 칸도 채워요';
          out.push('<b>' + S.tries + '번째 확인</b> · 맞은 칸 <b style="color:#7cf29a">' + count() + '/7</b>');
          if (count() === 7) out.push('잎에서 만든 포도당 → 녹말(잠시) → 설탕 → 체관 → 호흡 · 몸 만들기 · 저장');
          return false;
        }
        for (var i = 0; i < TK.length; i++) {
          if (S.ok[i]) continue;
          var r = S.at[i] < 0 ? home(i) : { x: SL[S.at[i]].x, y: SL[S.at[i]].y, w: SL[S.at[i]].w, h: 80 };
          if (inb(r, x, y)) { S.drag = { i: i, x: x, y: y }; S.at[i] = -1; S.msg = ''; return true; }
        }
        return false;
      },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null;
        for (var s = 0; s < SL.length; s++) { var r = SL[s]; if (d.x >= r.x - 10 && d.x <= r.x + r.w + 10 && d.y >= r.y - 46 && d.y <= r.y + 90) { var o = S.at.indexOf(s); if (o >= 0) { if (S.ok[o]) return; S.at[o] = -1; } S.at[d.i] = s; return; } }
      },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        box(c, 16, 14, 298, 500, 24, 'rgba(110,220,120,.12)', '#8fe08a', 3); T(c, '잎', 165, 46, '#b7f2a8', 32);
        box(c, 808, 14, 298, 500, 24, 'rgba(255,200,90,.10)', '#e8c070', 3); T(c, '식물의 여러 곳', 957, 46, '#ffe0a0', 30, 'center', 800, 270);
        /* 줄기 그림과 길 */
        curve(c, [560, 516, 548, 400, 574, 250, 560, 80], '#3f7a34', 46); curve(c, [560, 516, 548, 400, 574, 250, 560, 80], '#69a84a', 30);
        leaf(c, 556, 200, 190, 112, -2.75, { shadow: true }); leaf(c, 566, 130, 130, 80, -.6, { shadow: true });
        T(c, '줄기', 640, 320, '#b7f2a8', 28, 'center', 800);
        arrow(c, 165, 180, 165, 204); arrow(c, 165, 334, 165, 358); arrow(c, 296, 440, 392, 440); arrow(c, 656, 440, 800, 440); arrow(c, 656, 424, 800, 300); arrow(c, 656, 408, 800, 160);
        SL.forEach(function (s, k) {
          box(c, s.x - 6, s.y - 34, s.w + 12, 34, 8, 'rgba(8,14,24,.85)'); T(c, s.cap, s.x + s.w / 2, s.y - 8, '#cfe0ff', 25, 'center', 800, s.w);
          if (S.at.indexOf(k) < 0) { c.save(); c.setLineDash([10, 8]); box(c, s.x, s.y, s.w, 80, 14, 'rgba(10,20,32,.9)', 'rgba(255,255,255,.5)', 3); c.restore(); T(c, '?', s.x + s.w / 2, s.y + 53, 'rgba(255,255,255,.35)', 38); }
        });
        TK.forEach(function (w, i) { if (S.drag && S.drag.i === i) return; var s = S.at[i]; if (s >= 0) chip(c, w, SL[s].x, SL[s].y, SL[s].w, 80, !!S.ok[i]); else { var h = home(i); chip(c, w, h.x, h.y, h.w, h.h, false); } });
        if (count() === 7) { flow(c, [[302, 132], [318, 226], [302, 286]], '#ffd60a', 3); flow(c, [[302, 440], [392, 440]], '#ffb4e0', 2); flow(c, [[656, 440], [820, 440]], '#ffb4e0', 3); flow(c, [[656, 424], [820, 292]], '#ffb4e0', 3); flow(c, [[656, 408], [820, 146]], '#ffb4e0', 3); }
        btn(c, B, count() === 7 ? '완성!' : '확인하기', count() < 7, '#0a84ff', count() === 7);
        if (S.msg) { box(c, 270, 526, 580, 46, 12, 'rgba(8,12,20,.95)', '#ffd60a', 2); T(c, S.msg, 560, 559, '#ffd60a', 27, 'center', 800, 550); }
        if (S.drag) chip(c, TK[S.drag.i], S.drag.x - 92, S.drag.y - 40, 184, 80, false);
      }
    };
    function arrow(c, x1, y1, x2, y2) { var a = Math.atan2(y2 - y1, x2 - x1), h = 14; c.strokeStyle = c.fillStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - Math.cos(a) * h, y2 - Math.sin(a) * h); c.stroke(); c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - Math.cos(a) * h + Math.sin(a) * 8, y2 - Math.sin(a) * h - Math.cos(a) * 8); c.lineTo(x2 - Math.cos(a) * h - Math.sin(a) * 8, y2 - Math.sin(a) * h + Math.cos(a) * 8); c.fill(); }
  }

  /* ================= 실험 3: 어디에, 무엇으로 저장할까 ================= */
  var ORG = ['뿌리', '줄기', '잎', '열매', '씨'];
  var CROPS = [
    { k: 'potato', n: '감자', o: 1, s: '녹말', h: '싹이 트는 「눈」이 여러 개 있어요. 눈은 어디에 생길까요?' },
    { k: 'grape', n: '포도', o: 3, s: '포도당', h: '꽃이 지고 난 자리에 맺혀요.' },
    { k: 'peanut', n: '땅콩', o: 4, s: '지방', h: '껍데기 속 알맹이를 심으면 싹이 나요.' },
    { k: 'sweet', n: '고구마', o: 0, s: '녹말', h: '겉에 가는 뿌리들이 나 있고, 끝이 뿌리처럼 이어져요.' },
    { k: 'cane', n: '사탕수수', o: 1, s: '설탕', h: '마디가 있는 긴 대를 눌러 즙을 짜요.' },
    { k: 'onion', n: '양파', o: 2, s: '포도당', h: '겹겹이 포갠 조각마다 위의 초록 부분과 이어져요.' },
    { k: 'soy', n: '콩', o: 4, s: '단백질', h: '꼬투리 속에 들어 있고, 심으면 싹이 나요.' }];
  function createStore() {
    var S, out = [], best = 0;
    function bin(i) { return { x: 12 + i * 220, y: 14, w: 212, h: 424 }; }
    function home(i) { return { x: 12 + i * 158, y: 524, w: 148, h: 226 }; }
    function reset() { S = { at: CROPS.map(function () { return -1; }), drag: null, msg: '', bad: false }; }
    reset();
    function count() { return S.at.filter(function (a) { return a >= 0; }).length; }
    function slot(i) { var o = CROPS[i].o, n = 0; for (var j = 0; j < CROPS.length; j++) { if (j === i) break; if (CROPS[j].o === o) n++; } var b = bin(o); return { x: b.x + b.w / 2, y: b.y + 130 + n * 180 }; }
    return {
      reset: function () { best = 0; reset(); },
      info: function () { return { n: best }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) { for (var i = 0; i < CROPS.length; i++) if (S.at[i] < 0 && inb(home(i), x, y)) { S.drag = { i: i, x: x, y: y }; S.msg = ''; return true; } return false; },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null;
        for (var b = 0; b < 5; b++) if (inb(bin(b), d.x, d.y)) {
          var C = CROPS[d.i];
          if (b === C.o) { S.at[d.i] = b; best = Math.max(best, count()); S.bad = false; S.msg = C.n + ': ' + ORG[b] + '에 주로 ' + C.s + '을 저장해요'; out.push('<b>' + C.n + '</b> · ' + ORG[b] + (b === 2 ? '(비늘잎)' : '') + ' · ' + C.s); }
          else { S.bad = true; S.msg = '힌트: ' + C.h; }
          return;
        }
      },
      step: function () {},
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        ORG.forEach(function (n, i) { var b = bin(i); box(c, b.x, b.y, b.w, b.h, 20, 'rgba(255,255,255,.05)', 'rgba(190,220,255,.55)', 3); box(c, b.x + 10, b.y + 10, b.w - 20, 52, 12, '#245a3a'); T(c, n, b.x + b.w / 2, b.y + 48, '#fff', 34); });
        CROPS.forEach(function (C, i) {
          var h = home(i);
          if (S.at[i] >= 0) { var p = slot(i); crop(c, C.k, p.x, p.y, .84); box(c, p.x - 96, p.y + 66, 192, 46, 10, '#10202e', '#ffd60a', 2); T(c, C.n + ' · ' + C.s, p.x, p.y + 99, '#ffe98a', 27, 'center', 800, 180); c.save(); c.setLineDash([8, 8]); box(c, h.x, h.y, h.w, h.h, 16, null, 'rgba(255,255,255,.2)', 2); c.restore(); return; }
          box(c, h.x, h.y, h.w, h.h, 16, '#1b2c44', '#7e93ad', 3);
          if (!(S.drag && S.drag.i === i)) crop(c, C.k, h.x + h.w / 2, h.y + 98, .78);
          T(c, C.n, h.x + h.w / 2, h.y + h.h - 22, '#fff', 29, 'center', 800, h.w - 12);
        });
        box(c, 12, 448, 1096, 64, 14, '#10202e', S.msg ? (S.bad ? '#ff9d8f' : '#7cf29a') : '#55708f', 2);
        T(c, S.msg || '작물을 끌어, 양분을 저장한 부분의 칸에 놓아요', 560, 491, S.msg ? (S.bad ? '#ffc2b4' : '#b7f2a8') : '#cfe0ff', 29, 'center', 800, 1070);
        if (S.drag) crop(c, CROPS[S.drag.i].k, S.drag.x, S.drag.y, .9);
      }
    };
  }
  window.PL5 = { crop: crop, iodCol: iodCol, createDay: createDay, createRoute: createRoute, createStore: createStore };
})();
