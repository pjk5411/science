/* 지권의 변화 2차시 「광물의 특성」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   CR2.createStreak  : 색과 조흔색 — 광물 조각을 조흔판에 끌어 긁으면 지나간 길에 광물 가루(조흔)가 남음. 「암석 속 광물」과 「색이 여러 가지인 석영」 두 묶음.
   CR2.createScratch : 굳기 — 석영과 방해석을 서로 문지름. 문지른 만큼 흠집·가루가 생기고, 가루를 닦으면 흠집만 남음.
   CR2.createTest    : 염산 반응과 자성 — 보안경·장갑을 쓰고 묽은 염산을 떨어뜨림 / 광물을 클립에 가져감. 결과가 아래 표에 차례로 쌓임.
   과학 약속
   - 조흔색: 석영·방해석·장석·흑운모 흰색, 자철석 검은색, 적철석 적갈색. 석영은 겉색이 여러 가지여도 조흔색은 흰색.
     (석영은 조흔판보다 단단해 가루가 아주 적게 남음 → 흐리게 그림)
   - 굳기: 지도서 유의점대로 석영과 방해석의 상대적 비교만. 석영이 방해석보다 단단함(방해석에 흠집). 방해석으로 석영을 문지르면 흰 가루가 묻을 뿐 흠집 없음.
   - 염산 반응: 다섯 광물 중 방해석만 거품(이산화 탄소 기체). 자성: 자철석만 클립을 끌어당김(적철석은 끌어당기지 않음).
   - 색만으로 구분하지 않고 이름·글을 함께 씀. 광물 모양·크기는 그림으로 단순하게.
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
  function btn(c, b, s, on, col) { rr(c, b.x, b.y, b.w, b.h, 14); c.fillStyle = on ? (col || '#0a84ff') : '#1c2733'; c.fill(); c.strokeStyle = on ? '#9fd3ff' : '#4a5a6c'; c.lineWidth = 2.5; c.stroke(); fit(c, s, b.x + b.w / 2, b.y + b.h / 2 + 8, b.w - 18, '#fff', 21, 'center', 800); }
  function inB(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function rgb(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  function shade(h, f, a) { var v = rgb(h).map(function (k) { return Math.round(f >= 0 ? k + (255 - k) * f : k * (1 + f)); }); return 'rgba(' + v[0] + ',' + v[1] + ',' + v[2] + ',' + (a == null ? 1 : a) + ')'; }

  /* ================= 광물 자료 ================= */
  var M = {
    quartz: { n: '석영', col: '#d3e0e8', sty: 'glass', cn: '무색·흰색', st: '#fbfbf8', sn: '흰색', faint: true },
    calcite: { n: '방해석', col: '#e4e2d4', sty: 'cleave', cn: '무색·흰색', st: '#fdfdfb', sn: '흰색' },
    feld: { n: '장석', col: '#e3b8a6', sty: 'cleave', cn: '분홍색·흰색', st: '#fdfbf9', sn: '흰색' },
    biotite: { n: '흑운모', col: '#342e29', sty: 'flaky', cn: '검은색', st: '#f4f2ee', sn: '흰색' },
    magnetite: { n: '자철석', col: '#35373c', sty: 'metal', cn: '검은색', st: '#1f1e20', sn: '검은색' },
    hematite: { n: '적철석', col: '#3c3538', sty: 'metal', cn: '검은색', st: '#93311f', sn: '적갈색' },
    gold: { n: '금', col: '#dfae32', sty: 'gold', cn: '노란색', st: '#e2b63b', sn: '노란색' },
    pyrite: { n: '황철석', col: '#cfae46', sty: 'gold', cn: '노란색', st: '#232c24', sn: '검은색' },
    hornblende: { n: '각섬석', col: '#263029', sty: 'cleave', cn: '검은색', st: '#f4f2ee', sn: '흰색' },
    augite: { n: '휘석', col: '#3b3d2b', sty: 'cleave', cn: '검은색', st: '#f4f2ee', sn: '흰색' },
    olivine: { n: '감람석', col: '#667d2c', sty: 'glass', cn: '녹색', st: '#fbfbf8', sn: '흰색' },
    q0: { n: '석영 (무색)', col: '#d6e6f0', sty: 'glass', cn: '무색', st: '#fbfbf8', sn: '흰색', faint: true },
    q1: { n: '석영 (흰색)', col: '#eceae2', sty: 'glass', cn: '흰색', st: '#fbfbf8', sn: '흰색', faint: true },
    q2: { n: '석영 (보라색)', col: '#8d63b5', sty: 'glass', cn: '보라색', st: '#fbfbf8', sn: '흰색', faint: true },
    q3: { n: '석영 (갈색)', col: '#7b6352', sty: 'glass', cn: '갈색', st: '#fbfbf8', sn: '흰색', faint: true },
    q4: { n: '석영 (분홍색)', col: '#dc9ba8', sty: 'glass', cn: '분홍색', st: '#fbfbf8', sn: '흰색', faint: true }
  };

  /* ================= 그림 도구 ================= */
  /* 광물 덩어리: 꼭짓점 여러 개 + 면마다 다른 밝기(왼쪽 위에서 빛) + 종류별 무늬 */
  function lump(c, x, y, r, key, seed, noShadow) {
    var m = M[key] || { col: key, sty: 'plain' }, col = m.col, sty = m.sty, N = 9, P = [];
    seed = seed || 1;
    for (var i = 0; i < N; i++) { var a = -Math.PI / 2 + i * TAU / N + (hs(seed + i) - .5) * .34, k = r * (.86 + .26 * hs(seed * 3 + i * 7)); P.push([x + Math.cos(a) * k * 1.08, y + Math.sin(a) * k * .9]); }
    if (!noShadow) { c.fillStyle = 'rgba(0,0,0,.33)'; c.beginPath(); c.ellipse(x + r * .12, y + r * .86, r * 1.02, r * .24, 0, 0, TAU); c.fill(); }
    var cx = x - r * .12 + (hs(seed * 5) - .5) * r * .2, cy = y - r * .14;
    var Q = P.map(function (p) { return [cx + (p[0] - cx) * .56, cy + (p[1] - cy) * .56]; });
    var alpha = sty === 'glass' ? .93 : 1;
    for (i = 0; i < N; i++) {
      var j = (i + 1) % N, mx = (P[i][0] + P[j][0]) / 2 - cx, my = (P[i][1] + P[j][1]) / 2 - cy, L = Math.hypot(mx, my) || 1;
      var light = -(mx * .6 + my * .8) / L, f = light * (sty === 'metal' || sty === 'gold' ? .34 : .22) + (hs(seed + i * 11) - .5) * .14;
      c.fillStyle = shade(col, f, alpha); c.strokeStyle = shade(col, f - .18, .9); c.lineWidth = 1.2; c.beginPath(); c.moveTo(P[i][0], P[i][1]); c.lineTo(P[j][0], P[j][1]); c.lineTo(Q[j][0], Q[j][1]); c.lineTo(Q[i][0], Q[i][1]); c.closePath(); c.fill(); c.stroke();
    }
    var g = c.createLinearGradient(x - r, y - r, x + r * .6, y + r * .6); g.addColorStop(0, shade(col, .28, alpha)); g.addColorStop(1, shade(col, -.06, alpha));
    c.fillStyle = g; c.beginPath(); Q.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); c.fill();
    c.save(); c.beginPath(); P.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); c.clip();
    if (sty === 'glass') {
      c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = Math.max(1, r * .025); for (i = 0; i < 5; i++) { var bx = x + (hs(seed + i * 3) - .5) * r * 1.4, by = y + (hs(seed + i * 5) - .5) * r * 1.2; c.beginPath(); c.arc(bx, by, r * (.2 + .25 * hs(i + seed)), 3.5 + hs(i) , 5 + hs(i)); c.stroke(); }
      c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(x - r * .62, y - r * .24); c.lineTo(x - r * .2, y - r * .66); c.lineTo(x - r * .08, y - r * .54); c.lineTo(x - r * .52, y - r * .14); c.closePath(); c.fill();
    } else if (sty === 'cleave') {
      c.strokeStyle = shade(col, -.2, .65); c.lineWidth = Math.max(1, r * .02); for (i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(x - r * 1.2, y + i * r * .3 - r * .35); c.lineTo(x + r * 1.2, y + i * r * .3 + r * .35); c.stroke(); }
      c.strokeStyle = 'rgba(255,255,255,.5)'; for (i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x + i * r * .46 - r * .2, y - r); c.lineTo(x + i * r * .46 + r * .2, y + r); c.stroke(); }
    } else if (sty === 'flaky') {
      c.lineWidth = Math.max(1, r * .028); for (i = -9; i <= 9; i++) { var yy = y + i * r * .11; c.strokeStyle = i % 3 === 0 ? 'rgba(196,160,110,.55)' : 'rgba(0,0,0,.45)'; c.beginPath(); c.moveTo(x - r * 1.2, yy + r * .1); c.lineTo(x - r * .2, yy - r * .04); c.lineTo(x + r * 1.2, yy + r * .02); c.stroke(); }
      c.fillStyle = 'rgba(255,240,200,.28)'; c.beginPath(); c.ellipse(x - r * .25, y - r * .25, r * .42, r * .09, -.25, 0, TAU); c.fill();
    } else if (sty === 'metal' || sty === 'gold') {
      for (i = 0; i < 16; i++) { var sx = x + (hs(seed * 2 + i) - .5) * r * 1.7, sy = y + (hs(seed * 7 + i) - .5) * r * 1.4, s = r * (.03 + .07 * hs(i + seed)); c.fillStyle = sty === 'gold' ? 'rgba(255,246,190,.8)' : 'rgba(225,232,244,.5)'; c.beginPath(); c.moveTo(sx, sy - s); c.lineTo(sx + s * 1.5, sy); c.lineTo(sx, sy + s); c.lineTo(sx - s * 1.5, sy); c.closePath(); c.fill(); }
    }
    c.restore();
    c.strokeStyle = shade(col, -.45, .85); c.lineWidth = 1.6; c.beginPath(); P.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }); c.closePath(); c.stroke();
  }
  /* 조흔판: 초벌구이 도자기 판 */
  function plate(c, x, y, w, h) {
    c.fillStyle = 'rgba(0,0,0,.4)'; rr(c, x + 8, y + 14, w, h, 22); c.fill();
    c.fillStyle = '#b9b5a8'; rr(c, x, y + 8, w, h, 22); c.fill();
    var g = c.createLinearGradient(x, y, x + w * .5, y + h); g.addColorStop(0, '#ebe7dc'); g.addColorStop(1, '#d6d1c4'); c.fillStyle = g; rr(c, x, y, w, h, 22); c.fill();
    for (var i = 0; i < 420; i++) dot(c, x + 10 + hs(i) * (w - 20), y + 10 + hs(i * 3.7) * (h - 20), .7 + 1.2 * hs(i * 5), hs(i * 9) > .5 ? 'rgba(120,112,96,.28)' : 'rgba(255,255,255,.55)');
  }
  /* 광물 가루 자국 한 토막 */
  function powder(c, x0, y0, x1, y1, key, seed) {
    var m = M[key], n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 3));
    for (var i = 0; i < n; i++) {
      var u = (i + 1) / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u, K = m.faint ? 4 : 9;
      for (var k = 0; k < K; k++) {
        var h1 = hs(seed + i * 17 + k * 3), h2 = hs(seed * 1.7 + i * 5 + k * 13), a = h1 * TAU, d = h2 * h2 * 13, r = .8 + 2.4 * hs(seed + k * 7 + i);
        if (m.sn === '흰색') { dot(c, x + Math.cos(a) * d + 1.4, y + Math.sin(a) * d + 1.8, r, 'rgba(120,110,92,' + (m.faint ? .14 : .2) + ')'); dot(c, x + Math.cos(a) * d, y + Math.sin(a) * d, r, 'rgba(255,255,255,' + (m.faint ? .7 : .95) + ')'); }
        else dot(c, x + Math.cos(a) * d, y + Math.sin(a) * d, r, shade(m.st, (h1 - .5) * .18, .62));
      }
    }
  }
  function swatch(col) { return '<span style="display:inline-block;width:22px;height:22px;border-radius:6px;vertical-align:-3px;margin:0 6px 0 2px;background:' + col + ';border:2px solid rgba(255,255,255,.7)"></span>'; }
  /* 클립 */
  function clip(c, x, y, a, s) {
    c.save(); c.translate(x, y); c.rotate(a); c.scale(s || 1, s || 1); c.lineCap = 'round'; c.lineJoin = 'round';
    function path() { c.beginPath(); c.moveTo(-10, -5); c.lineTo(14, -5); c.arc(14, 0, 5, -Math.PI / 2, Math.PI / 2); c.lineTo(-18, 5); c.arc(-18, -2, 7, Math.PI / 2, Math.PI * 1.5); c.lineTo(17, -9); c.arc(17, 0, 9, -Math.PI / 2, Math.PI / 2); c.lineTo(-8, 9); }
    c.strokeStyle = '#59636f'; c.lineWidth = 4.2; path(); c.stroke(); c.strokeStyle = '#cfd8e2'; c.lineWidth = 2.2; path(); c.stroke(); c.restore();
  }

  /* ================= 1) 색과 조흔색 ================= */
  function createStreak() {
    var W = 1120, H = 760, PX = 24, PY = 216, PW = 760, PH = 424, NEED = 160;
    var SETS = [['quartz', 'calcite', 'feld', 'biotite', 'magnetite', 'hematite'], ['q0', 'q1', 'q2', 'q3', 'q4']];
    var TABS = [{ x: 20, y: 12, w: 300, h: 56, n: '암석 속 광물' }, { x: 336, y: 12, w: 420, h: 56, n: '색이 여러 가지인 석영' }];
    var WIPE = { x: 830, y: 682, w: 266, h: 62 };
    var S, logs = [], clock = 0, layer = document.createElement('canvas');
    layer.width = PW * 2; layer.height = PH * 2; var lc = layer.getContext('2d');
    function home(set, i) { var n = SETS[set].length, gap = 1120 / n; return { x: gap * (i + .5), y: 134 }; }
    function mk(set) { return SETS[set].map(function (k, i) { var h = home(set, i); return { k: k, i: i, set: set, x: h.x, y: h.y, back: false }; }); }
    function wipe() { lc.setTransform(1, 0, 0, 1, 0, 0); lc.clearRect(0, 0, layer.width, layer.height); lc.setTransform(2, 0, 0, 2, 0, 0); S.dirty = false; }
    function reset() { S = { tab: 0, it: [mk(0), mk(1)], drag: null, len: {}, done: {}, cur: null, seed: 1, msg: '광물 조각을 끌어 조흔판에 대고 문질러 긁어요', mt: 6 }; wipe(); }
    function onPlate(x, y) { return x > PX + 14 && x < PX + PW - 14 && y > PY + 14 && y < PY + PH - 14; }
    function step(dt) {
      clock += dt; if (S.mt > 0) S.mt -= dt;
      S.it[S.tab].forEach(function (s) { if (!s.back) return; var h = home(s.set, s.i); s.x += (h.x - s.x) * Math.min(1, dt * 10); s.y += (h.y - s.y) * Math.min(1, dt * 10); if (Math.hypot(h.x - s.x, h.y - s.y) < 2) { s.x = h.x; s.y = h.y; s.back = false; } });
    }
    function down(x, y) {
      for (var t = 0; t < 2; t++) if (inB(TABS[t], x, y)) { if (S.tab !== t) { S.tab = t; S.cur = null; wipe(); S.msg = t ? '겉색이 서로 다른 석영을 하나씩 긁어 봐요' : '광물 조각을 끌어 조흔판에 긁어요'; S.mt = 4; } return false; }
      if (inB(WIPE, x, y)) { wipe(); S.msg = '조흔판을 깨끗이 닦았어요'; S.mt = 2.5; return false; }
      var list = S.it[S.tab];
      for (var i = 0; i < list.length; i++) { var s = list[i]; if (Math.hypot(x - s.x, y - s.y) < 62) { S.drag = { s: s, dx: s.x - x, dy: s.y - y, px: null, py: null }; s.back = false; S.cur = s.k; return true; } }
      return false;
    }
    function move(x, y) {
      var d = S.drag; if (!d) return; var s = d.s; s.x = cl(x + d.dx, 50, W - 50); s.y = cl(y + d.dy, 50, H - 60);
      /* 광물 조각의 아래쪽 끝이 판에 닿아 긁힘 */
      var tx = s.x, ty = s.y + 40;
      if (onPlate(tx, ty)) {
        if (d.px != null) {
          var seg = Math.hypot(tx - d.px, ty - d.py);
          if (seg >= 2) {
            S.seed++; powder(lc, d.px - PX, d.py - PY, tx - PX, ty - PY, s.k, S.seed * 7.3); S.dirty = true;
            S.len[s.k] = (S.len[s.k] || 0) + Math.min(seg, 60); d.px = tx; d.py = ty;
            if (!S.done[s.k] && S.len[s.k] >= NEED) { S.done[s.k] = 1; var m = M[s.k]; logs.push('<b>' + m.n + '</b> · 겉색 ' + swatch(m.col) + m.cn + ' → 가루 색 ' + swatch(m.st) + '<b>' + m.sn + '</b>'); }
          }
        } else { d.px = tx; d.py = ty; }
      } else d.px = null;
    }
    function up() { if (!S.drag) return; S.drag.s.back = true; S.drag = null; }
    function draw(c) {
      c.clearRect(0, 0, W, H); c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
      TABS.forEach(function (b, t) { btn(c, b, (S.tab === t ? '● ' : '○ ') + b.n, S.tab === t); });
      c.fillStyle = '#1b2634'; rr(c, 10, 78, 1100, 122, 16); c.fill();
      var list = S.it[S.tab];
      list.forEach(function (s) { var h = home(s.set, s.i); fit(c, M[s.k].n, h.x, 196, 1100 / list.length - 10, '#dfe8f2', 19, 'center', 800); });
      plate(c, PX, PY, PW, PH);
      c.drawImage(layer, PX, PY, PW, PH);
      if (!S.dirty) txt(c, '조흔판', PX + PW / 2, PY + PH / 2 + 10, 'rgba(110,102,88,.75)', 30, 'center', 900);
      /* 오른쪽: 지금 긁는 광물 */
      var X = 806, Y = 216; c.fillStyle = '#16202c'; rr(c, X, Y, 296, 446, 16); c.fill();
      if (S.cur) {
        var m = M[S.cur];
        fit(c, m.n, X + 148, Y + 46, 270, '#fff', 30, 'center', 900);
        txt(c, '겉색', X + 24, Y + 96, '#a1a1a8', 20); lump(c, X + 90, Y + 170, 48, S.cur, list_seed(S.cur)); fit(c, m.cn, X + 215, Y + 178, 130, '#fff', 25, 'center', 800);
        txt(c, '가루 색 (조흔색)', X + 24, Y + 276, '#a1a1a8', 20);
        c.fillStyle = '#e4e0d4'; rr(c, X + 30, Y + 296, 120, 112, 14); c.fill();
        if (S.done[S.cur]) { powder(c, X + 56, Y + 376, X + 126, Y + 326, S.cur, 31); fit(c, m.sn, X + 219, Y + 362, 126, '#ffd60a', 30, 'center', 900); }
        else { txt(c, '?', X + 90, Y + 376, '#8a8474', 56, 'center', 900); txt(c, '더 긁어 봐요', X + 219, Y + 360, '#a1a1a8', 19, 'center'); }
      } else { txt(c, '광물 조각을', X + 148, Y + 200, '#a1a1a8', 24, 'center'); txt(c, '끌어 보세요', X + 148, Y + 240, '#a1a1a8', 24, 'center'); }
      btn(c, WIPE, '조흔판 닦기', false);
      list.forEach(function (s) { if (!S.drag || S.drag.s !== s) lump(c, s.x, s.y, 44, s.k, list_seed(s.k), Math.abs(s.y - 134) > 4); });
      if (S.drag) lump(c, S.drag.s.x, S.drag.s.y, 46, S.drag.s.k, list_seed(S.drag.s.k), true);
      if (S.mt > 0) pill(c, S.msg, 405, 716, '#ffe27a', 19);
      else txt(c, '광물 모양은 그림으로 단순하게 나타냈어요', 24, 724, '#6f7b88', 15, 'left', 700);
    }
    reset();
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: Object.keys(S.done).length }; }, _: function () { return S; } };
  }
  function list_seed(k) { return ({ quartz: 3, calcite: 8, feld: 14, biotite: 22, magnetite: 31, hematite: 47, gold: 55, pyrite: 63, q0: 3, q1: 11, q2: 19, q3: 27, q4: 39 })[k] || 5; }

  /* ================= 2) 굳기: 석영과 방해석 ================= */
  function createScratch() {
    var W = 1120, H = 760, R = 108, NEED = 260;
    var HOME = { quartz: [270, 208], calcite: [850, 208] };
    var WIPE = { x: 452, y: 372, w: 216, h: 64 };
    var S, logs = [], clock = 0;
    function reset() { S = { p: { quartz: { x: 270, y: 208, g: [], d: [], back: false }, calcite: { x: 850, y: 208, g: [], d: [], back: false } }, drag: null, rub: { qc: 0, cq: 0 }, done: {}, wiped: false, msg: '한 광물을 끌어 다른 광물에 대고 문질러요', mt: 6, k: 0 }; }
    function step(dt) { clock += dt; if (S.mt > 0) S.mt -= dt; ['quartz', 'calcite'].forEach(function (k) { var s = S.p[k]; if (!s.back) return; var h = HOME[k]; s.x += (h[0] - s.x) * Math.min(1, dt * 9); s.y += (h[1] - s.y) * Math.min(1, dt * 9); if (Math.hypot(h[0] - s.x, h[1] - s.y) < 2) { s.x = h[0]; s.y = h[1]; s.back = false; } }); }
    function down(x, y) {
      if (inB(WIPE, x, y)) {
        var had = S.p.quartz.d.length > 0;
        S.p.quartz.d = []; S.p.calcite.d = [];
        if (had && !S.done.wipe) { S.done.wipe = 1; logs.push('가루를 닦고 보니 <b>석영에는 흠집이 없어요</b>.'); }
        S.msg = '묻은 가루를 닦았어요. 표면을 다시 살펴봐요'; S.mt = 3; return false;
      }
      var ks = ['quartz', 'calcite'];
      for (var i = 0; i < 2; i++) { var s = S.p[ks[i]]; if (Math.hypot(x - s.x, y - s.y) < R) { S.drag = { k: ks[i], dx: s.x - x, dy: s.y - y }; s.back = false; return true; } }
      return false;
    }
    function add(list, v, max) { list.push(v); if (list.length > max) list.shift(); }
    function move(x, y) {
      var d = S.drag; if (!d) return; var a = S.p[d.k], ok = d.k === 'quartz' ? 'calcite' : 'quartz', b = S.p[ok];
      var nx = cl(x + d.dx, R, W - R), ny = cl(y + d.dy, R, 380), mv = Math.hypot(nx - a.x, ny - a.y), vx = nx - a.x, vy = ny - a.y; a.x = nx; a.y = ny;
      var gap = Math.hypot(a.x - b.x, a.y - b.y);
      if (gap < R * 1.55 && mv > .5) {
        var u = [(a.x - b.x) / (gap || 1), (a.y - b.y) / (gap || 1)], key = d.k === 'quartz' ? 'qc' : 'cq';
        S.rub[key] += Math.min(mv, 50); S.k++;
        var lx = (a.x - b.x) / 2 + (hs(S.k) - .5) * 30, ly = (a.y - b.y) / 2 + (hs(S.k * 3) - .5) * 30, dirx = vx / mv, diry = vy / mv, L = 14 + 16 * hs(S.k * 7);
        lx = cl(lx, -R * .6, R * .6); ly = cl(ly, -R * .5, R * .5);
        if (d.k === 'quartz') {
          /* 방해석(b)에 흠집 + 방해석 가루 */
          if (S.k % 3 === 0) add(b.g, [lx, ly, lx + dirx * L, ly + diry * L], 46);
          if (S.k % 2 === 0) add(b.d, [lx + (hs(S.k * 9) - .5) * 26, ly + (hs(S.k * 11) - .5) * 26], 70);
        } else {
          /* 석영(b)에는 방해석 가루만 묻고, 끄는 방해석(a) 모서리에 흠집 */
          if (S.k % 2 === 0) add(b.d, [lx + dirx * L * hs(S.k), ly + diry * L * hs(S.k)], 110);
          var ax = cl(-u[0] * R * .5 + (hs(S.k * 13) - .5) * 34, -R * .6, R * .6), ay = cl(-u[1] * R * .42 + (hs(S.k * 17) - .5) * 34, -R * .5, R * .5);
          if (S.k % 3 === 0) add(a.g, [ax, ay, ax + dirx * L, ay + diry * L], 46);
        }
        if (S.rub[key] >= NEED && !S.done[key]) {
          S.done[key] = 1;
          logs.push(key === 'qc' ? '<b>석영으로 방해석</b>을 문질렀더니 → 방해석에 <b>흠집</b>이 생겼어요.' : '<b>방해석으로 석영</b>을 문질렀더니 → 석영에 <b>흰 자국</b>이 생기고, 방해석 모서리에 흠집이 났어요.');
          if (key === 'cq') { S.msg = '흰 자국이 흠집일까요? [닦기]를 눌러 확인해요'; S.mt = 5; }
        }
      }
    }
    function up() { if (!S.drag) return; S.p[S.drag.k].back = true; S.drag = null; }
    function marks(c, s, sc, ox, oy) {
      s.g.forEach(function (g) { c.lineCap = 'round'; c.strokeStyle = 'rgba(70,66,56,.85)'; c.lineWidth = 2.6 * sc * .8; c.beginPath(); c.moveTo(ox + g[0] * sc, oy + g[1] * sc); c.lineTo(ox + g[2] * sc, oy + g[3] * sc); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 1.2 * sc; c.beginPath(); c.moveTo(ox + g[0] * sc + 2, oy + g[1] * sc + 2.4); c.lineTo(ox + g[2] * sc + 2, oy + g[3] * sc + 2.4); c.stroke(); });
      s.d.forEach(function (p, i) { dot(c, ox + p[0] * sc + 1, oy + p[1] * sc + 1.5, (2.2 + 2 * hs(i)) * sc * .9, 'rgba(120,110,95,.3)'); dot(c, ox + p[0] * sc, oy + p[1] * sc, (2.2 + 2 * hs(i)) * sc * .9, 'rgba(255,255,255,.93)'); });
    }
    function lens(c, k, x, y, r) {
      var s = S.p[k], m = M[k];
      c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
      var g = c.createLinearGradient(x - r, y - r, x + r, y + r); g.addColorStop(0, shade(m.col, .24)); g.addColorStop(1, shade(m.col, -.12)); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r);
      for (var i = 0; i < 14; i++) { c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - r + hs(i + 2) * 2 * r, y - r + hs(i * 3) * 2 * r); c.lineTo(x - r + hs(i + 2) * 2 * r + 30, y - r + hs(i * 3) * 2 * r + (k === 'calcite' ? 10 : -16)); c.stroke(); }
      marks(c, s, 1.45, x, y);
      c.restore(); c.strokeStyle = '#c3ccd6'; c.lineWidth = 7; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.strokeStyle = '#5a6674'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r + 5, 0, TAU); c.stroke();
    }
    function draw(c) {
      c.clearRect(0, 0, W, H); c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
      var g = c.createLinearGradient(0, 270, 0, 350); g.addColorStop(0, '#6a513a'); g.addColorStop(1, '#3f2f22'); c.fillStyle = g; c.fillRect(0, 296, W, 56);
      var order = S.drag && S.drag.k === 'calcite' ? ['quartz', 'calcite'] : ['calcite', 'quartz'];
      order.forEach(function (k) { var s = S.p[k]; lump(c, s.x, s.y, R, k, list_seed(k), Math.abs(s.y - HOME[k][1]) > 6); marks(c, s, 1, s.x, s.y); });
      order.forEach(function (k) { var s = S.p[k]; pill(c, M[k].n, s.x, Math.max(48, s.y - R - 6), '#fff', 24); });
      btn(c, WIPE, '묻은 가루 닦기', false);
      lens(c, 'quartz', 270, 570, 138); lens(c, 'calcite', 850, 570, 138);
      txt(c, '석영 표면 (크게 보기)', 270, 744, '#cfd8e3', 20, 'center', 800); txt(c, '방해석 표면 (크게 보기)', 850, 744, '#cfd8e3', 20, 'center', 800);
      txt(c, '면장갑을 끼고', 560, 540, '#8e99a8', 18, 'center'); txt(c, '손을 조심해요', 560, 572, '#8e99a8', 18, 'center');
      if (S.mt > 0) pill(c, S.msg, 560, 40, '#ffe27a', 19);
    }
    reset();
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: (S.done.qc ? 1 : 0) + (S.done.cq ? 1 : 0) }; }, _: function () { return S; } };
  }

  /* ================= 3) 염산 반응과 자성 ================= */
  function createTest() {
    var W = 1120, H = 760, KEYS = ['quartz', 'calcite', 'feld', 'magnetite', 'hematite'];
    var GOG = { x: 20, y: 14, w: 228, h: 60 }, GLV = { x: 262, y: 14, w: 250, h: 60 };
    var BOT = [1020, 92], PILE = [560, 446];
    var S, logs = [], clock = 0;
    function hx(i) { return 116 + i * 222; }
    function reset() {
      S = { it: KEYS.map(function (k, i) { return { k: k, i: i, x: hx(i), y: 250, back: false, drop: 0, fizz: 0, b: [], acid: null, mag: null, near: 0 }; }), gog: false, glv: false, drag: null, fall: null, dx: BOT[0], dy: BOT[1], dback: false,
        cl: [], msg: '보안경과 장갑을 먼저 쓰고, 스포이트를 끌어 광물 위에서 놓아요', mt: 7 };
      for (var i = 0; i < 17; i++) S.cl.push({ hx: PILE[0] - 150 + (i % 6) * 58 + (hs(i) - .5) * 26, hy: PILE[1] + Math.floor(i / 6) * 30 + (hs(i * 3) - .5) * 18, x: 0, y: 0, a: (hs(i * 5) - .5) * 2.4, on: null, ox: 0, oy: 0 });
      S.cl.forEach(function (q) { q.x = q.hx; q.y = q.hy; });
    }
    function step(dt) {
      clock += dt; if (S.mt > 0) S.mt -= dt;
      S.it.forEach(function (s) {
        if (s.back) { s.x += (hx(s.i) - s.x) * Math.min(1, dt * 9); s.y += (250 - s.y) * Math.min(1, dt * 9); if (Math.hypot(hx(s.i) - s.x, 250 - s.y) < 2) { s.x = hx(s.i); s.y = 250; s.back = false; } }
        if (s.fizz > 0) { s.fizz -= dt; if (Math.random() < dt * 90 * Math.min(1, s.fizz / 2)) s.b.push({ x: (Math.random() - .5) * 58, y: -34 + Math.random() * 18, r: 4 + Math.random() * 7, l: .6 + Math.random() * .7, t: 0 }); }
        s.b.forEach(function (b) { b.t += dt; b.y -= dt * 34; }); s.b = s.b.filter(function (b) { return b.t < b.l; });
      });
      if (S.dback) { S.dx += (BOT[0] - S.dx) * Math.min(1, dt * 7); S.dy += (BOT[1] - S.dy) * Math.min(1, dt * 7); if (Math.hypot(BOT[0] - S.dx, BOT[1] - S.dy) < 2) { S.dx = BOT[0]; S.dy = BOT[1]; S.dback = false; } }
      if (S.fall) { S.fall.t += dt; if (S.fall.t > .3) { var s = S.it[S.fall.i]; s.drop = 1; S.fall = null; var bub = s.k === 'calcite'; if (bub) s.fizz = 7; if (s.acid == null) { s.acid = bub; logs.push('<b>' + M[s.k].n + '</b> + 묽은 염산 → ' + (bub ? '<b style="color:#7cf29a">거품이 생겨요</b>' : '거품이 생기지 않아요')); } S.dback = true; } }
      /* 클립: 자철석에만 끌려감 */
      var mg = S.it[3];
      S.cl.forEach(function (q, i) {
        if (q.on) { q.x += (mg.x + q.ox - q.x) * Math.min(1, dt * 22); q.y += (mg.y + q.oy - q.y) * Math.min(1, dt * 22); return; }
        var d = Math.hypot(mg.x - q.x, mg.y + 40 - q.y), held = S.drag && S.drag.s === mg;
        if (held && d < 120) {
          var pull = (120 - d) / 120; q.x += (mg.x - q.x) * pull * dt * 16; q.y += (mg.y + 40 - q.y) * pull * dt * 16;
          if (d < 62) { q.on = true; var a = .25 + hs(i * 7) * (Math.PI - .5); q.ox = Math.cos(a) * (46 + 14 * hs(i)) ; q.oy = Math.sin(a) * (40 + 12 * hs(i * 2)); }
        } else { q.x += (q.hx - q.x) * Math.min(1, dt * 1.2); q.y += (q.hy - q.y) * Math.min(1, dt * 1.2); }
      });
      /* 클립에 가져가 본 기록 */
      if (S.drag && S.drag.s) {
        var s = S.drag.s, over = Math.abs(s.x - PILE[0]) < 210 && s.y + 40 > PILE[1] - 30 && s.y < PILE[1] + 80;
        if (over) { s.near += dt; var stuck = s.k === 'magnetite' && S.cl.some(function (q) { return q.on; });
          if (s.mag == null && (stuck || (s.k !== 'magnetite' && s.near > .6))) { s.mag = stuck; logs.push('<b>' + M[s.k].n + '</b>을 클립에 댔더니 → ' + (stuck ? '<b style="color:#7cf29a">클립이 붙어요</b>' : '클립이 붙지 않아요')); }
        } else s.near = 0;
      }
    }
    function down(x, y) {
      if (inB(GOG, x, y)) { S.gog = !S.gog; return false; }
      if (inB(GLV, x, y)) { S.glv = !S.glv; return false; }
      if (Math.abs(x - S.dx) < 46 && Math.abs(y - S.dy) < 76) {
        if (!S.gog || !S.glv) { S.msg = '먼저 보안경과 실험용 장갑을 눌러 착용해요'; S.mt = 3.5; return false; }
        if (S.fall) return false; S.drag = { dr: true, dx: S.dx - x, dy: S.dy - y }; S.dback = false; return true;
      }
      for (var i = 0; i < S.it.length; i++) { var s = S.it[i]; if (Math.hypot(x - s.x, y - s.y) < 74) { S.drag = { s: s, dx: s.x - x, dy: s.y - y }; s.back = false; s.near = 0; s.b = []; s.fizz = 0; s.drop = 0; return true; } }
      return false;
    }
    function move(x, y) { var d = S.drag; if (!d) return; if (d.dr) { S.dx = cl(x + d.dx, 40, W - 40); S.dy = cl(y + d.dy, 80, 330); if (Math.hypot(S.dx - BOT[0], S.dy - BOT[1]) > 14) d.moved = true; } else { d.s.x = cl(x + d.dx, 70, W - 70); d.s.y = cl(y + d.dy, 150, 500); } }
    function up() {
      var d = S.drag; if (!d) return; S.drag = null;
      if (d.dr) {
        if (!d.moved) { S.dback = true; return; }
        var hit = -1; S.it.forEach(function (s, i) { if (Math.abs(S.dx - s.x) < 72 && S.dy + 66 < s.y + 30 && S.dy + 66 > s.y - 150) hit = i; });
        if (hit >= 0) S.fall = { i: hit, t: 0, x: S.dx, y: S.dy + 66 }; else { S.dback = true; S.msg = '스포이트 끝을 광물 바로 위에 두고 놓아요'; S.mt = 3; }
      } else d.s.back = true;
    }
    function dropper(c, x, y) {
      c.fillStyle = '#c0392b'; rr(c, x - 17, y - 66, 34, 40, 15); c.fill(); c.fillStyle = 'rgba(255,255,255,.3)'; rr(c, x - 10, y - 60, 8, 24, 4); c.fill();
      c.fillStyle = '#2b333d'; rr(c, x - 21, y - 30, 42, 12, 4); c.fill();
      c.fillStyle = 'rgba(215,235,255,.22)'; c.strokeStyle = 'rgba(230,242,255,.95)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 11, y - 18); c.lineTo(x - 11, y + 36); c.lineTo(x - 3, y + 62); c.lineTo(x + 3, y + 62); c.lineTo(x + 11, y + 36); c.lineTo(x + 11, y - 18); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = 'rgba(190,230,255,.6)'; c.fillRect(x - 8, y + 8, 16, 28);
    }
    function draw(c) {
      c.clearRect(0, 0, W, H); c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
      btn(c, GOG, (S.gog ? '✓ 보안경 착용' : '○ 보안경 쓰기'), S.gog, '#1f7a46'); btn(c, GLV, (S.glv ? '✓ 실험용 장갑 착용' : '○ 실험용 장갑 끼기'), S.glv, '#1f7a46');
      txt(c, '묽은 염산', BOT[0] - 40, 64, '#ffb4a8', 20, 'right', 800);
      S.it.forEach(function (s) {
        var x = hx(s.i);
        c.fillStyle = 'rgba(190,220,255,.1)'; c.beginPath(); c.ellipse(x, 296, 98, 26, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(210,232,255,.7)'; c.lineWidth = 2.5; c.stroke();
        c.beginPath(); c.ellipse(x, 290, 98, 26, 0, 0, TAU); c.stroke();
        pill(c, M[s.k].n, x, 356, '#fff', 22, '#1b2634');
      });
      /* 클립 더미 */
      c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, PILE[0] - 200, PILE[1] - 30, 400, 110, 20); c.fill();
      txt(c, '클립 ▶', PILE[0] - 214, PILE[1] + 34, '#cfd8e3', 22, 'right', 800);
      txt(c, '광물을 끌어다 대 봐요', PILE[0] + 214, PILE[1] + 34, '#8e99a8', 17, 'left', 700);
      S.cl.forEach(function (q) { if (!q.on) clip(c, q.x, q.y, q.a, 1); });
      S.it.forEach(function (s) {
        lump(c, s.x, s.y, 56, s.k, list_seed(s.k), Math.abs(s.y - 250) > 6);
        if (s.fizz > 0) { c.fillStyle = 'rgba(240,250,255,' + (.85 * Math.min(1, s.fizz / 2)) + ')'; for (var f = 0; f < 16; f++) dot(c, s.x + (hs(f) - .5) * 52, s.y - 34 + (hs(f * 3) - .5) * 14, 3 + 4 * hs(f * 5) + Math.sin(clock * 14 + f), c.fillStyle); }
        if (s.drop) { c.fillStyle = 'rgba(195,232,255,.62)'; c.beginPath(); c.ellipse(s.x, s.y - 32, 24, 10, 0, 0, TAU); c.fill(); dot(c, s.x - 8, s.y - 35, 3, 'rgba(255,255,255,.95)'); }
        s.b.forEach(function (b) { var a = 1 - b.t / b.l; c.strokeStyle = 'rgba(255,255,255,' + (.95 * a) + ')'; c.lineWidth = 2.6; c.fillStyle = 'rgba(220,242,255,' + (.6 * a) + ')'; c.beginPath(); c.arc(s.x + b.x, s.y + b.y, b.r, 0, TAU); c.fill(); c.stroke(); });
      });
      S.cl.forEach(function (q) { if (q.on) clip(c, q.x, q.y, q.a, 1); });
      if (S.fall) { var u = S.fall.t / .3, t = S.it[S.fall.i], yy = S.fall.y + (t.y - 34 - S.fall.y) * u * u; c.fillStyle = 'rgba(200,235,255,.95)'; c.beginPath(); c.arc(S.fall.x + (t.x - S.fall.x) * u, yy, 7, 0, TAU); c.fill(); }
      dropper(c, S.dx, S.dy);
      /* 표 */
      var ty = 572; c.fillStyle = '#16202c'; rr(c, 6, ty, 1108, 182, 16); c.fill();
      txt(c, '염산', 24, ty + 56, '#ffb4a8', 22, 'left', 900); txt(c, '거품?', 24, ty + 88, '#ffb4a8', 18, 'left', 700);
      txt(c, '클립', 24, ty + 136, '#9fd3ff', 22, 'left', 900); txt(c, '붙나?', 24, ty + 168, '#9fd3ff', 18, 'left', 700);
      S.it.forEach(function (s) {
        var x = 190 + s.i * 204;
        fit(c, M[s.k].n, x, ty + 30, 180, '#fff', 20, 'center', 800);
        [[s.acid, '생겨요', '없어요', 46], [s.mag, '붙어요', '안 붙어요', 118]].forEach(function (r) {
          var v = r[0]; c.fillStyle = v == null ? 'rgba(255,255,255,.07)' : v ? '#1f5c37' : '#2c3644'; rr(c, x - 92, ty + r[3], 184, 58, 10); c.fill();
          fit(c, v == null ? '?' : v ? '○ ' + r[1] : '× ' + r[2], x, ty + r[3] + 38, 170, v == null ? '#7d8794' : '#fff', 22, 'center', 800);
        });
      });
      if (S.mt > 0) pill(c, S.msg, 560, 118, '#ffe27a', 19);
    }
    reset();
    return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: S.it.reduce(function (a, s) { return a + (s.acid != null ? 1 : 0) + (s.mag != null ? 1 : 0); }, 0) }; }, _: function () { return S; } };
  }

  window.CR2 = { createStreak: createStreak, createScratch: createScratch, createTest: createTest, M: M, lump: lump, plate: plate, powder: powder, clip: clip, rr: rr, hs: hs, shade: shade, seed: list_seed };
})();
