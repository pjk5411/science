/* 생식과 유전 8차시 「멘델의 유전 실험」 · 그림 도구와 실험 (전역 RP8)
   글씨·도형은 rp3-core.js(RP3)를 빌려 씀
   RP8.createPollen : 핀셋과 붓을 끌어 완두 꽃의 암술머리에 꽃가루를 묻히기(같은 그루 / 다른 그루)
   RP8.createPure   : 완두씨를 심어 자가수분을 되풀이하며 같은 색 씨만 나오는지 확인
   RP8.createCross  : 노란 씨 순종 × 초록 씨 순종 → 자손 1대 → 자가수분 → 자손 2대의 씨 세기
   과학 약속
   - 자가수분 = 같은 그루의 꽃가루가 암술머리에 붙음, 타가수분 = 다른 그루의 꽃가루가 붙음.
   - 완두 꽃은 꽃잎이 암술과 수술을 감싸고 있다. 교배할 때는 꽃가루가 나오기 전에 수술을 없앤다.
   - 씨의 색은 수분하여 맺힌 꼬투리 속 씨에서 바로 볼 수 있다.
   - 자손 2대의 씨 색은 씨마다 확률로 정해진다(초록색 1/4). 비율 이름·값은 화면에 쓰지 않는다(9차시).
   - 꽃잎 색은 씨 색과 관계없으므로 모든 그루를 같은 색으로 그린다. 꽃 구조·씨 수·세대는 간단한 모형.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var R = window.RP3, T = R.T, box = R.box, dot = R.dot, el = R.el, line = R.line;
  var TAU = 6.283185;
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function near(x, y, a, b, r) { return Math.hypot(x - a, y - b) <= r; }
  function button(c, b, label, col) { box(c, b.x, b.y, b.w, b.h, 18, col || '#0a66c2', '#fff', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', 32, 'center', 800, b.w - 16); }
  function path(c, pts, fill, ln, lw) { /* pts: [시작x,y, (c1x,c1y,c2x,c2y,x,y)...] */
    c.beginPath(); c.moveTo(pts[0], pts[1]);
    for (var i = 2; i < pts.length; i += 6) c.bezierCurveTo(pts[i], pts[i + 1], pts[i + 2], pts[i + 3], pts[i + 4], pts[i + 5]);
    if (fill) { c.closePath(); c.fillStyle = fill; c.fill(); }
    if (ln) { c.strokeStyle = ln; c.lineWidth = lw || 3; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); }
  }

  /* ---------- 완두씨 · 꼬투리 ---------- */
  function seed(c, x, y, r, col, o) {
    o = o || {}; var Y = col === 'Y';
    var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
    g.addColorStop(0, Y ? '#fff3a6' : '#c8ee8f'); g.addColorStop(.55, Y ? '#f1c933' : '#6fae3a'); g.addColorStop(1, Y ? '#b98d12' : '#3d721f');
    if (o.wrinkle) {
      c.beginPath(); for (var i = 0; i <= 40; i++) { var a = i / 40 * TAU, k = 1 - .1 * Math.abs(Math.sin(a * 4.5)); var px = x + Math.cos(a) * r * k, py = y + Math.sin(a) * r * k; if (i) c.lineTo(px, py); else c.moveTo(px, py); }
      c.closePath(); c.fillStyle = g; c.fill();
      path(c, [x - r * .5, y - r * .1, x - r * .2, y - r * .4, x, y + r * .1, x + r * .35, y - r * .25], null, Y ? '#9a730b' : '#335f19', Math.max(1.5, r * .08));
      path(c, [x - r * .35, y + r * .4, x - r * .1, y + r * .15, x + r * .2, y + r * .55, x + r * .5, y + r * .2], null, Y ? '#9a730b' : '#335f19', Math.max(1.5, r * .08));
    } else el(c, x, y, r, r, g);
    if (o.name) T(c, Y ? '노' : '초', x, y + r * .36, Y ? '#3b2b00' : '#fff', Math.round(r * 1.05), 'center', 900);
  }
  /* 벌어진 꼬투리. seeds = ['Y','G',...] */
  function pod(c, x, y, w, seeds, o) {
    o = o || {}; var h = o.h || w * .14, L = x - w / 2, Rt = x + w / 2, n = seeds.length;
    var col = o.yellowPod ? ['#e7d45a', '#8d7d1c', '#f6eba0'] : ['#5f9e38', '#2f5c1a', '#a9d877'];
    path(c, [L, y - h * .1, L + w * .18, y - h * 1.25, Rt - w * .2, y - h * 1.3, Rt, y - h * .35, Rt - w * .12, y + h * 1.35, L + w * .2, y + h * 1.4, L, y - h * .1], col[0], col[1], Math.max(2, w * .012));
    path(c, [L + w * .06, y, L + w * .22, y - h * .8, Rt - w * .22, y - h * .85, Rt - w * .06, y - h * .22, Rt - w * .18, y + h * .82, L + w * .22, y + h * .88, L + w * .06, y], col[2]);
    for (var i = 0; i < n; i++) seed(c, L + w * .14 + (w * .72) * (n > 1 ? i / (n - 1) : .5), y + Math.sin((i + .5) / n * Math.PI) * h * .12, Math.min(h * .52, w * .72 / n * .56), seeds[i], o);
    path(c, [L, y - h * .1, L - w * .05, y - h * .3, L - w * .07, y - h * .8, L - w * .11, y - h * .9], null, col[1], Math.max(3, w * .02));
  }

  /* ---------- 꽃 (바깥 모습) ---------- */
  function bloom(c, x, y, s, hue) {
    c.save(); c.translate(x, y); c.scale(s, s);
    var f = hue === 'w' ? ['#f4f1ff', '#d8d2f0', '#ffffff'] : ['#c38be0', '#8a4fb4', '#e3c0f4'];
    path(c, [0, 14, -44, 6, -52, -36, -24, -44, -10, -50, -4, -34, 0, -30, 4, -34, 10, -50, 24, -44, 52, -36, 44, 6, 0, 14], f[0], f[1], 2);
    path(c, [-4, 14, -30, 4, -26, -18, -12, -18, -2, -18, 0, 0, -4, 14], f[2], f[1], 2);
    path(c, [4, 14, 30, 4, 26, -18, 12, -18, 2, -18, 0, 0, 4, 14], f[2], f[1], 2);
    path(c, [-14, 6, -8, 30, 8, 30, 14, 6, 6, 14, -6, 14, -14, 6], '#5f9e38', '#2f5c1a', 2);
    c.restore();
  }
  function leaf(c, x, y, a, s) {
    c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s);
    path(c, [0, 0, 14, -28, 58, -30, 74, 0, 58, 30, 14, 28, 0, 0], '#4f8f33', '#86bf5c', 2);
    line(c, 4, 0, 62, 0, '#86bf5c', 2); c.restore();
  }
  /* 완두 한 포기: (x, y)=뿌리 쪽, h=키 */
  function plant(c, x, y, h, t, o) {
    o = o || {}; var sw = Math.sin((t || 0) * .9 + x) * 6, i;
    path(c, [x, y, x - 26, y - h * .35, x + 30, y - h * .65, x + sw, y - h], null, '#6ca544', Math.max(4, h * .028));
    var n = Math.max(2, Math.round(h / 90));
    for (i = 0; i < n; i++) {
      var k = (i + .7) / (n + .4), px = x + Math.sin(k * 6) * 6 + sw * k * k, py = y - h * k, s = Math.min(1, h / 300) * (i % 2 ? .9 : 1);
      leaf(c, px, py, -.35, s); leaf(c, px, py, Math.PI + .35, s);
      var d = i % 2 ? 1 : -1;
      path(c, [px, py, px + d * 30, py - 40, px + d * 70, py - 6, px + d * 54, py - 30], null, '#86bf5c', 2.5);
    }
    if (o.flowers !== false) { bloom(c, x + sw + 4, y - h - 6, Math.min(1.1, h / 260), o.hue); bloom(c, x - 42 + sw * .5, y - h * .66, Math.min(.9, h / 300), o.hue); }
  }
  function pot(c, x, y, w) {
    path(c, [x - w / 2, y, x - w * .45, y + w * .2, x - w * .38, y + w * .45, x - w * .34, y + w * .55, x - w * .1, y + w * .6, x + w * .1, y + w * .6, x + w * .34, y + w * .55, x + w * .38, y + w * .45, x + w * .45, y + w * .2, x + w / 2, y], '#b4683f', '#7d4226', 3);
    box(c, x - w * .55, y - w * .08, w * 1.1, w * .14, 6, '#c77a4d', '#7d4226', 3);
  }

  /* ---------- 꽃 속(세로로 자른 모형) ---------- 암술머리 = (52,-92), 꽃밥 = ANTH */
  var ANTH = [[-6, -72], [14, -54], [34, -46], [66, -60], [74, -80]];
  var STIG = [44, -98];
  function inside(c, x, y, s, o) {
    o = o || {};
    c.save(); c.translate(x, y); c.scale(s, s);
    /* 뒤 꽃잎 */
    path(c, [-20, 90, -190, 60, -200, -130, -80, -170, -10, -195, 30, -140, 40, -120, 60, -160, 130, -190, 180, -130, 230, -40, 130, 80, -20, 90], '#a76ccd', '#d9b3ef', 4);
    /* 옆 꽃잎 */
    path(c, [-60, 92, -150, 40, -130, -60, -60, -50, -10, -40, -20, 40, -60, 92], '#bd87dc', '#e6cbf5', 3);
    /* 아래 꽃잎(속이 보이게 자름) */
    path(c, [-90, 70, -60, 150, 110, 140, 150, 20, 165, -30, 140, -60, 120, -50, 90, 40, -20, 60, -90, 70], 'rgba(233,213,247,.9)', '#8a4fb4', 4);
    /* 꽃받침 · 꽃자루 */
    path(c, [-100, 66, -130, 100, -130, 130, -150, 165], null, '#5f9e38', 18);
    path(c, [-112, 62, -70, 60, -55, 90, -40, 108, -70, 110, -105, 112, -112, 62], '#5f9e38', '#2f5c1a', 3);
    /* 암술: 씨방 · 암술대 · 암술머리 */
    path(c, [-78, 80, -50, 48, 20, 40, 60, 34, 66, 56, 20, 84, -78, 80], '#9fd068', '#4f8f33', 3);
    [-40, -12, 16].forEach(function (px, i) { dot(c, px, 66 - i * 6, 8, '#e8f7c8'); });
    path(c, [56, 44, 100, 20, 80, -50, STIG[0] + 4, STIG[1] + 8], null, '#9fd068', 13);
    el(c, STIG[0], STIG[1], 17, 13, '#d8f29a', '#4f8f33', 3);
    /* 수술 */
    if (!o.noStamen) ANTH.forEach(function (a, i) {
      path(c, [-72 + i * 10, 78, -30 + i * 14, 20, a[0] - 16, a[1] + 40, a[0], a[1]], null, '#f7f0c8', 5);
      el(c, a[0], a[1], 11, 14, '#f2b632', '#9a6d08', 2);
      dot(c, a[0] - 3, a[1] - 4, 3, '#fff3b0'); dot(c, a[0] + 4, a[1] + 3, 3, '#fff3b0');
    });
    (o.pollen || []).forEach(function (p, i) { dot(c, STIG[0] - 12 + (i % 5) * 6, STIG[1] - 12 + Math.floor(i / 5) * 6, 4.5, p === '나' ? '#ff8f5a' : '#ffd60a'); });
    c.restore();
  }
  function bag(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    path(c, [-205, 100, -240, -60, -200, -220, 0, -228, 200, -220, 245, -60, 215, 100, 120, 130, -110, 130, -205, 100], 'rgba(255,250,235,.22)', 'rgba(255,250,235,.85)', 4);
    line(c, -130, 118, 120, 118, '#d9a441', 7); c.restore();
  }
  function brush(c, x, y, has) {
    c.save(); c.translate(x, y); c.rotate(.75);
    box(c, -8, 34, 16, 110, 7, '#c98b4b', '#7d4f22', 3); box(c, -11, 20, 22, 20, 4, '#cfd6de', '#7b8490', 2);
    path(c, [-12, 22, -20, 0, -8, -14, 0, -22, 8, -14, 20, 0, 12, 22], '#f3ead8', '#8d806a', 2);
    if (has) [[-6, -8], [5, -3], [0, -15], [-10, 3], [9, 8], [-1, 5]].forEach(function (p) { dot(c, p[0], p[1], 4.5, has === '나' ? '#ff8f5a' : '#ffd60a'); });
    c.restore();
  }
  function tweezers(c, x, y, has) {
    c.save(); c.translate(x, y); c.rotate(-.7);
    path(c, [-4, 0, -16, 40, -22, 90, -10, 138], null, '#cfd6de', 9); path(c, [4, 0, 16, 40, 22, 90, 10, 138], null, '#cfd6de', 9);
    path(c, [-10, 138, -4, 150, 4, 150, 10, 138], null, '#cfd6de', 9);
    if (has) { line(c, 0, 4, 14, -30, '#f7f0c8', 4); el(c, 16, -34, 9, 12, '#f2b632', '#9a6d08', 2); }
    c.restore();
  }

  /* ---------- 실험 1: 암술머리에 꽃가루 묻히기 ---------- */
  function createPollen() {
    var S, out = [], got = {};
    var FA = { x: 285, y: 370 }, FB = { x: 840, y: 370 }, SC = 1.18;
    var HB = { x: 470, y: 640 }, HT = { x: 180, y: 640 };
    var BWAIT = { x: 620, y: 672, w: 220, h: 66 }, BBAG = { x: 860, y: 672, w: 230, h: 66 };
    function reset() { S = { no: false, pol: [], brush: null, tool: null, p: { x: 0, y: 0 }, bag: false, done: null, t: 0 }; }
    reset();
    function loc(F, p) { return [F.x + p[0] * SC, F.y + p[1] * SC]; }
    function record(from, hand) {
      var key = from === '가' ? 'self' : 'cross'; got[key] = 1; S.done = key;
      var s = from === '가' ? '<b>같은 그루(가)의 꽃가루</b> → 가의 암술머리' + (hand ? ' (붓으로 옮김)' : ' (그대로 두었더니 저절로)') : '<b>다른 그루(나)의 꽃가루</b> → 가의 암술머리';
      if (from === '나' && !S.no) s += '<br>수술이 남아 있어 가의 꽃가루도 함께 묻었어요. 누구의 꽃가루로 맺힌 씨인지 알기 어려워요.';
      if (from === '나' && S.no) s += S.pol.indexOf('가') < 0 ? '<br>수술을 없앴으므로 나의 꽃가루만 묻었어요.' : '<br>수술을 없애기 전에 가의 꽃가루가 이미 묻었어요. [처음으로] 뒤 수술부터 없애 봐요.';
      out.push(s);
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(got).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(BWAIT, x, y)) {
          if (S.bag) out.push('봉지를 씌웠어요. [처음으로]를 누르고 다시 해 봐요.');
          else if (S.no) out.push('가의 수술을 없애서, 그대로 두면 꽃가루가 묻지 않아요.');
          else if (!S.pol.length) { S.pol = ['가', '가', '가', '가', '가', '가', '가']; record('가', false); }
          return false;
        }
        if (inb(BBAG, x, y)) {
          if (!S.bag) { S.bag = true; out.push(S.pol.length ? '봉지를 씌움: 다른 꽃가루가 더 묻지 않게 해요.' : '꽃가루를 묻히기 전에 봉지를 씌웠어요.'); }
          return false;
        }
        if (near(x, y, HB.x, HB.y + 30, 90)) { S.tool = 'b'; S.p = { x: x, y: y }; S.brush = null; return true; }
        if (near(x, y, HT.x, HT.y + 30, 90)) { S.tool = 't'; S.p = { x: x, y: y }; return true; }
        return false;
      },
      move: function (x, y) {
        if (!S.tool) return; S.p = { x: x, y: y };
        if (S.tool === 't') {
          var a = loc(FA, [30, -62]);
          if (!S.no && near(x, y, a[0], a[1], 80)) { if (S.bag) return; S.no = true; out.push('<b>핀셋으로 가의 수술을 없앰</b>'); }
          return;
        }
        var A = loc(FA, [30, -55]), B = loc(FB, [30, -55]), st = loc(FA, STIG);
        if (!S.brush && near(x, y, B[0], B[1], 70)) S.brush = '나';
        else if (!S.brush && !S.no && near(x, y, A[0], A[1] + 14, 42)) S.brush = '가';
        if (S.brush && near(x, y, st[0], st[1], 44) && !S.bag && S.pol.indexOf(S.brush) < 0) {
          for (var i = 0; i < 7; i++) S.pol.push(S.brush);
          if (S.brush === '나' && !S.no && S.pol.indexOf('가') < 0) for (var j = 0; j < 4; j++) S.pol.push('가');
          record(S.brush, true);
        }
      },
      up: function () { S.tool = null; },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        T(c, '「가」 그루의 꽃', 285, 60, '#ffd9a8', 42, 'center', 900);
        T(c, '「나」 그루의 꽃', 840, 60, '#9fe8c4', 42, 'center', 900);
        line(c, 562, 80, 562, 560, 'rgba(255,255,255,.2)', 3);
        inside(c, FA.x, FA.y, SC, { noStamen: S.no, pollen: S.pol });
        inside(c, FB.x, FB.y, SC, {});
        var st = loc(FB, STIG), an = loc(FB, [-6, -72]);
        line(c, st[0] + 14, st[1] - 14, 925, 150, '#fff', 2); T(c, '암술머리', 975, 138, '#fff', 30, 'center', 800);
        line(c, an[0] - 10, an[1] - 12, 735, 150, '#fff', 2); T(c, '수술', 700, 138, '#fff', 30, 'center', 800);
        if (S.bag) bag(c, FA.x, FA.y, 1.05);
        box(c, 20, 590, 1080, 160, 20, 'rgba(255,255,255,.07)');
        if (S.tool !== 't') tweezers(c, HT.x - 40, HT.y - 10);
        if (S.tool !== 'b') brush(c, HB.x - 40, HB.y - 10, null);
        T(c, '핀셋', HT.x + 80, 684, '#cfd8ea', 30, 'center', 800); T(c, '붓', HB.x + 62, 684, '#cfd8ea', 30, 'center', 800);
        button(c, BWAIT, '그대로 두기'); button(c, BBAG, '봉지 씌우기', S.bag ? '#4a5568' : '#0a66c2');
        if (S.tool === 't') tweezers(c, S.p.x, S.p.y, S.no);
        if (S.tool === 'b') brush(c, S.p.x, S.p.y, S.brush);
      }
    };
  }

  /* ---------- 실험 2: 같은 색 씨만 나올까 ---------- */
  function createPure() {
    var S, out = [], got = {};
    var NM = ['가', '나', '다'], KIND = ['YY', 'Yg', 'gg'], X = [200, 560, 920];
    var BTN = X.map(function (x) { return { x: x - 150, y: 674, w: 300, h: 66 }; });
    function reset() { S = { g: [[], [], []], t: 0 }; }
    reset();
    function sow(i) {
      var k = KIND[i], a = [], n = 0, j;
      if (k === 'YY') for (j = 0; j < 8; j++) a.push('Y');
      else if (k === 'gg') for (j = 0; j < 8; j++) a.push('G');
      else {
        do { a = []; n = 0; for (j = 0; j < 8; j++) { var g = Math.random() < .25 ? 'G' : 'Y'; if (g === 'G') n++; a.push(g); } } while (n < 1 || n > 4);
      }
      return a;
    }
    function mixed(a) { return a.indexOf('Y') >= 0 && a.indexOf('G') >= 0; }
    function over(i) { var g = S.g[i]; return g.length >= 3 || g.some(mixed); }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(got).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        for (var i = 0; i < 3; i++) if (inb(BTN[i], x, y) && !over(i)) {
          var a = sow(i); S.g[i].push(a);
          var n = a.filter(function (s) { return s === 'G'; }).length;
          out.push('「' + NM[i] + '」 ' + S.g[i].length + '번째 자가수분: 노란색 ' + (8 - n) + '개 · 초록색 ' + n + '개');
          if (over(i)) { got[i] = 1; out.push('<b>「' + NM[i] + '」: ' + (mixed(a) ? '다른 색 씨가 섞여 나옴' : '세 번 모두 ' + (n ? '초록색' : '노란색') + ' 씨만 나옴') + '</b>'); }
        }
        return false;
      },
      move: function () {}, up: function () {},
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        for (var i = 0; i < 3; i++) {
          var x = X[i], col = i === 2 ? 'G' : 'Y';
          box(c, x - 170, 14, 340, 732, 24, 'rgba(255,255,255,.06)');
          T(c, '「' + NM[i] + '」 ' + (col === 'Y' ? '노란색 씨' : '초록색 씨'), x, 62, '#fff', 36, 'center', 900, 320);
          seed(c, x - 100, 150, 32, col, { name: true });
          plant(c, x + 30, 232, 120, S.t); pot(c, x + 30, 232, 74);
          for (var j = 0; j < 3; j++) {
            var y = 334 + j * 112;
            box(c, x - 155, y - 34, 310, 104, 14, 'rgba(0,0,0,.28)');
            T(c, (j + 1) + '번째', x, y - 6, '#cfd8ea', 24, 'center', 700);
            if (S.g[i][j]) pod(c, x + 6, y + 36, 270, S.g[i][j], { name: true, h: 28 });
          }
          button(c, BTN[i], over(i) ? '확인 끝' : '기르고 자가수분', over(i) ? '#4a5568' : '#0a66c2');
        }
      }
    };
  }

  /* ---------- 실험 3: 멘델의 교배 실험 ---------- */
  function createCross() {
    var S, out = [], got = {};
    var FY = { x: 250, y: 260 }, FG = { x: 870, y: 260 };
    var HB = { x: 540, y: 420 };
    var BNEXT = { x: 360, y: 676, w: 400, h: 68 };
    function reset() { S = { st: 0, tool: false, brush: null, p: { x: 0, y: 0 }, f1: null, pods: [], y: 0, g: 0, t: 0 }; }
    reset();
    function cross(mom) {
      S.f1 = mom; S.st = 1; got[1] = 1;
      out.push('<b>자손 1대</b> <br>' + (mom === 'Y' ? '초록색 씨 완두의 꽃가루 → 노란색 씨 완두' : '노란색 씨 완두의 꽃가루 → 초록색 씨 완두') + '<br>꼬투리 속 씨 8개: 노란색 8개 · 초록색 0개');
    }
    function selfOne() {
      var a = [], j;
      for (j = 0; j < 8; j++) a.push(Math.random() < .25 ? 'G' : 'Y');
      if (!S.pods.length && a.indexOf('G') < 0) a[Math.floor(Math.random() * 8)] = 'G';
      S.pods.push(a); if (S.pods.length > 4) S.pods.shift();
      var n = a.filter(function (s) { return s === 'G'; }).length; S.g += n; S.y += 8 - n; got[2] = 1;
      out.push('<b>자손 2대</b> 꼬투리: 노란색 ' + (8 - n) + '개 · 초록색 ' + n + '개<br>모두 합하면 노란색 ' + S.y + '개 · 초록색 ' + S.g + '개');
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(got).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        if (inb(BNEXT, x, y) && S.st >= 1) { if (S.st === 1) S.st = 2; else selfOne(); return false; }
        if (S.st === 0 && near(x, y, HB.x, HB.y + 40, 100)) { S.tool = true; S.brush = null; S.p = { x: x, y: y }; return true; }
        return false;
      },
      move: function (x, y) {
        if (!S.tool) return; S.p = { x: x, y: y };
        var fl = [['Y', FY], ['G', FG]];
        for (var i = 0; i < 2; i++) {
          var k = fl[i][0], F = fl[i][1];
          if (!S.brush && near(x, y, F.x + 30, F.y - 30, 62)) S.brush = k;
          else if (S.brush && S.brush !== k && near(x, y, F.x + STIG[0], F.y + STIG[1], 60)) { S.tool = false; cross(k); return; }
        }
      },
      up: function () { S.tool = false; },
      step: function (dt) { S.t += dt; },
      draw: function (c) {
        var i;
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        if (S.st < 2) {
          T(c, '노란색 씨 순종', 250, 54, '#ffe680', 40, 'center', 900);
          T(c, '초록색 씨 순종', 870, 54, '#b8ec86', 40, 'center', 900);
          inside(c, FY.x, FY.y, 1, { noStamen: S.f1 === 'Y' || (S.tool && S.brush === 'G'), pollen: S.f1 === 'Y' ? [1, 1, 1, 1, 1, 1] : [] });
          inside(c, FG.x, FG.y, 1, { noStamen: S.f1 === 'G' || (S.tool && S.brush === 'Y'), pollen: S.f1 === 'G' ? [1, 1, 1, 1, 1, 1] : [] });
          seed(c, 90, 90, 30, 'Y', { name: true }); seed(c, 1030, 90, 30, 'G', { name: true });
          if (S.st === 0) {
            T(c, '붓', 560, 330, '#cfd8ea', 30, 'center', 800);
            if (!S.tool) brush(c, HB.x - 30, HB.y - 30, null);
            T(c, '붓을 한쪽 꽃의 수술에 댄 뒤', 560, 612, '#fff', 36, 'center', 800);
            T(c, '다른 쪽 꽃의 암술머리로 끌어요', 560, 660, '#fff', 36, 'center', 800);
          } else {
            T(c, '맺힌 꼬투리 (자손 1대)', 560, 478, '#ffd60a', 38, 'center', 900);
            pod(c, 570, 566, 520, ['Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y'], { name: true });
            button(c, BNEXT, '자손 1대를 심기');
          }
          if (S.tool) brush(c, S.p.x, S.p.y, S.brush ? '가' : null);
        } else {
          T(c, '자손 1대 (노란색 씨에서 자람)', 560, 54, '#ffe680', 40, 'center', 900);
          plant(c, 150, 540, 340, S.t); pot(c, 150, 540, 140);
          for (i = 0; i < 4; i++) {
            box(c, 310, 92 + i * 140, 780, 126, 16, 'rgba(255,255,255,.07)');
            if (S.pods[i]) pod(c, 706, 155 + i * 140, 600, S.pods[i], { name: true, h: 44 });
          }
          if (!S.pods.length) T(c, '자가수분을 시켜 봐요', 700, 170, '#cfd8ea', 34, 'center', 800);
          box(c, 20, 660, 320, 84, 16, 'rgba(5,14,24,.95)', '#ffd60a', 3);
          T(c, '노랑 ' + S.y + ' · 초록 ' + S.g, 180, 714, '#ffd60a', 34, 'center', 900, 300);
          button(c, BNEXT, '자가수분 시키기');
        }
      }
    };
  }

  window.RP8 = { seed: seed, pod: pod, bloom: bloom, leaf: leaf, plant: plant, pot: pot, inside: inside, bag: bag, brush: brush, tweezers: tweezers, path: path, STIG: STIG, createPollen: createPollen, createPure: createPure, createCross: createCross };
})();
