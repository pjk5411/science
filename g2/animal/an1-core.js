/* 동물과 에너지 1차시 「음식물 속 영양소」 · 그림 도구와 실험 (전역 AN1)
   과학 약속
   - 검출 결과는 용액의 색 변화로만 판단한다. 증류수 칸이 「반응이 없을 때의 색」의 기준이다.
   - 당 검출(베네딕트 용액)은 뜨거운 물(80~90 ℃)에 담근 뒤에야 색이 달라진다. 설탕은 반응하지 않는다.
   - 식용유와 검출 용액(물에 녹인 것)은 섞이지 않는다. 용액은 방울이 되어 기름 아래에 가라앉는다.
   - 음료 속 영양소는 지도서의 예시 결과이며 제품마다 다를 수 있다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = 6.283185, F = 'Pretendard Variable, Pretendard, system-ui';
  function T(c, s, x, y, col, px, al, wt, max) { c.font = (wt || 800) + ' ' + (px || 30) + 'px ' + F; c.textAlign = al || 'center'; c.fillStyle = col || '#fff'; var w = c.measureText(s).width; if (max && w > max) { c.save(); c.translate(x, y); c.scale(max / w, 1); c.fillText(s, 0, 0); c.restore(); } else c.fillText(s, x, y); }
  function box(c, x, y, w, h, r, fill, line, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = lw || 2; c.stroke(); } }
  function lg(c, x1, y1, x2, y2, st) { var g = c.createLinearGradient(x1, y1, x2, y2); for (var i = 0; i < st.length; i++) g.addColorStop(st[i][0], st[i][1]); return g; }
  function rg(c, x, y, r0, r1, st) { var g = c.createRadialGradient(x, y, r0, x, y, r1); for (var i = 0; i < st.length; i++) g.addColorStop(st[i][0], st[i][1]); return g; }
  function rnd(seed) { var s = seed || 1; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function btn(c, b, label, on, col, off) { box(c, b.x, b.y, b.w, b.h, 18, off ? '#2a3340' : (on ? (col || '#0a84ff') : '#27364d'), off ? '#55606e' : '#9fb6d6', 3); T(c, label, b.x + b.w / 2, b.y + b.h / 2 + 11, off ? '#8b95a3' : '#fff', 31, 'center', 800, b.w - 20); }
  function inb(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function el(c, x, y, rx, ry, rot, fill, line, lw) { c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.strokeStyle = line; c.lineWidth = lw || 2; c.stroke(); } }
  function shadow(c, x, y, rx, ry) { c.fillStyle = rg(c, x, y, 2, rx, [[0, 'rgba(0,0,0,.45)'], [1, 'rgba(0,0,0,0)']]); c.save(); c.translate(x, y); c.scale(1, ry / rx); c.beginPath(); c.arc(0, 0, rx, 0, TAU); c.restore(); c.fill(); }

  /* ================= 음식 그림 ================= : (x,y) = 바닥 가운데 */
  function riceBall(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k); shadow(c, 0, 0, 120, 20);
    function path() { c.beginPath(); c.moveTo(-28, -170); c.bezierCurveTo(-8, -192, 14, -192, 34, -170); c.bezierCurveTo(66, -128, 104, -74, 108, -42); c.bezierCurveTo(112, -8, 84, 2, 50, 2); c.lineTo(-50, 2); c.bezierCurveTo(-88, 2, -112, -10, -106, -44); c.bezierCurveTo(-100, -78, -60, -132, -28, -170); c.closePath(); }
    path(); c.fillStyle = rg(c, -28, -120, 10, 190, [[0, '#ffffff'], [.6, '#f3efe2'], [1, '#cfc7b0']]); c.fill();
    c.save(); path(); c.clip(); var r = rnd(21), i;
    for (i = 0; i < 260; i++) { var px = -110 + r() * 220, py = -188 + r() * 192; el(c, px, py, 8, 4.4, r() * 3.14, i % 3 ? '#fffefa' : '#e9e3d0', 'rgba(150,140,110,.35)', 1); }
    c.beginPath(); c.moveTo(-48, 6); c.lineTo(-44, -66); c.quadraticCurveTo(0, -76, 44, -66); c.lineTo(48, 6); c.closePath(); c.fillStyle = lg(c, -48, 0, 48, 0, [[0, '#0f2418'], [.4, '#25503a'], [1, '#0b1a12']]); c.fill();
    for (i = 0; i < 70; i++) { c.fillStyle = r() > .5 ? 'rgba(120,180,130,.25)' : 'rgba(0,0,0,.3)'; c.fillRect(-42 + r() * 84, -66 + r() * 68, 3 + r() * 6, 2 + r() * 3); }
    c.restore(); c.restore();
  }
  function boiledEgg(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k); shadow(c, 0, 0, 120, 18);
    function half(px, py, rot) {
      c.save(); c.translate(px, py); c.rotate(rot);
      c.beginPath(); c.moveTo(0, -62); c.bezierCurveTo(40, -58, 56, -8, 52, 18); c.bezierCurveTo(46, 58, -46, 58, -52, 18); c.bezierCurveTo(-56, -8, -40, -58, 0, -62); c.closePath();
      c.fillStyle = rg(c, -10, -10, 8, 80, [[0, '#ffffff'], [1, '#dcd8c8']]); c.fill(); c.strokeStyle = 'rgba(140,130,100,.5)'; c.lineWidth = 2; c.stroke();
      el(c, 0, 10, 29, 28, 0, rg(c, -8, 2, 3, 36, [[0, '#ffe27a'], [.7, '#f4b526'], [1, '#d99310']]));
      el(c, -9, 0, 8, 5, -.6, 'rgba(255,255,255,.55)');
      c.restore();
    }
    half(-48, -54, -.18); half(52, -48, .24); c.restore();
  }
  function bread(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k); shadow(c, 0, 0, 115, 18);
    function path(o) { c.beginPath(); c.moveTo(-72 + o, -4); c.lineTo(-78 + o, -92); c.bezierCurveTo(-112 + o, -112, -92 + o, -170, -40 + o, -162); c.bezierCurveTo(-18 + o, -180, 30 + o, -180, 48 + o, -160); c.bezierCurveTo(96 + o, -170, 114 + o, -116, 80 + o, -94); c.lineTo(72 + o, -4); c.quadraticCurveTo(o, 6, -72 + o, -4); c.closePath(); }
    path(14); c.fillStyle = '#9a5f23'; c.fill();
    path(0); c.fillStyle = '#c4813a'; c.fill();
    c.save(); c.translate(0, -84); c.scale(.87, .87); c.translate(0, 84); path(0); c.fillStyle = rg(c, -10, -90, 10, 130, [[0, '#fff0c8'], [1, '#ecca88']]); c.fill(); c.clip();
    var r = rnd(8); for (var i = 0; i < 90; i++) el(c, -90 + r() * 180, -170 + r() * 170, 2 + r() * 5, 1.5 + r() * 3, r() * 3, r() > .4 ? 'rgba(185,135,65,.45)' : 'rgba(255,250,225,.8)');
    c.restore(); c.restore();
  }
  function milk(c, x, y, k, col, name) {
    c.save(); c.translate(x, y); c.scale(k, k); shadow(c, 8, 0, 100, 18);
    /* 옆면 */
    c.beginPath(); c.moveTo(52, 0); c.lineTo(86, -18); c.lineTo(86, -212); c.lineTo(52, -200); c.closePath(); c.fillStyle = '#b9c3cf'; c.fill();
    c.beginPath(); c.moveTo(52, -200); c.lineTo(86, -212); c.lineTo(40, -250); c.lineTo(8, -244); c.closePath(); c.fillStyle = '#cfd8e2'; c.fill();
    box(c, -58, -202, 110, 202, 4, lg(c, -58, 0, 52, 0, [[0, '#dfe6ee'], [.3, '#ffffff'], [1, '#e3e9f0']]));
    c.beginPath(); c.moveTo(-58, -200); c.lineTo(52, -200); c.lineTo(8, -244); c.lineTo(-30, -244); c.closePath(); c.fillStyle = '#eef3f8'; c.fill(); c.strokeStyle = '#c4ced8'; c.lineWidth = 1.5; c.stroke();
    box(c, -30, -258, 40, 16, 3, '#e8eef5', '#c4ced8', 1.5);
    c.fillStyle = col; c.fillRect(-58, -150, 110, 66); c.beginPath(); c.moveTo(52, -150); c.lineTo(86, -164); c.lineTo(86, -98); c.lineTo(52, -84); c.closePath(); c.globalAlpha = .75; c.fill(); c.globalAlpha = 1;
    T(c, name || '우유', -3, -105, '#fff', 36, 'center', 900, 104);
    c.fillStyle = col; c.globalAlpha = .35; c.beginPath(); c.moveTo(-58, -34); c.bezierCurveTo(-20, -64, 14, -14, 52, -44); c.lineTo(52, -20); c.bezierCurveTo(14, 8, -20, -40, -58, -12); c.fill(); c.globalAlpha = 1;
    c.restore();
  }
  function oilBottle(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k); shadow(c, 0, 0, 80, 16);
    function path() { c.beginPath(); c.moveTo(-48, -6); c.lineTo(-48, -150); c.bezierCurveTo(-48, -186, -18, -188, -18, -214); c.lineTo(-18, -236); c.lineTo(18, -236); c.lineTo(18, -214); c.bezierCurveTo(18, -188, 48, -186, 48, -150); c.lineTo(48, -6); c.quadraticCurveTo(0, 8, -48, -6); c.closePath(); }
    path(); c.fillStyle = 'rgba(220,240,255,.18)'; c.fill();
    c.save(); path(); c.clip(); c.fillStyle = lg(c, -48, 0, 48, 0, [[0, '#c98a00'], [.3, '#ffd94d'], [.65, '#f4bb12'], [1, '#b87800']]); c.fillRect(-60, -184, 120, 200); el(c, 0, -184, 40, 6, 0, '#ffe680');
    c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(-36, -225, 10, 218); c.restore();
    path(); c.strokeStyle = 'rgba(235,248,255,.8)'; c.lineWidth = 3; c.stroke();
    box(c, -22, -262, 44, 28, 6, lg(c, -22, 0, 22, 0, [[0, '#1d6b34'], [.4, '#4fbf6b'], [1, '#17522a']]));
    box(c, -46, -118, 92, 56, 8, '#fff8e0'); T(c, '식용유', 0, -80, '#6b4a00', 28, 'center', 900, 86);
    c.restore();
  }
  function meat(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k); shadow(c, 0, 0, 110, 16);
    function path() { c.beginPath(); c.moveTo(-92, -40); c.bezierCurveTo(-96, -96, -30, -108, 20, -92); c.bezierCurveTo(70, -104, 108, -62, 90, -30); c.bezierCurveTo(70, 8, -20, -2, -46, 0); c.bezierCurveTo(-78, 2, -90, -14, -92, -40); c.closePath(); }
    path(); c.fillStyle = lg(c, -90, -100, 60, 0, [[0, '#e8766a'], [1, '#a83a34']]); c.fill(); c.strokeStyle = '#f6e3c8'; c.lineWidth = 9; c.stroke();
    c.save(); path(); c.clip(); c.strokeStyle = 'rgba(255,225,205,.8)'; c.lineCap = 'round'; var r = rnd(3); for (var i = 0; i < 16; i++) { var px = -70 + r() * 150, py = -86 + r() * 70; c.lineWidth = 1.5 + r() * 3; c.beginPath(); c.moveTo(px, py); c.quadraticCurveTo(px + 14, py - 8, px + 26 + r() * 14, py + 4); c.stroke(); } c.restore(); c.restore();
  }
  function beans(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k); shadow(c, 0, 0, 90, 14); var r = rnd(17);
    [[-50, -18], [-10, -16], [32, -20], [58, -12], [-32, -46], [8, -48], [42, -48], [-8, -76], [22, -72]].forEach(function (p) { var a = (r() - .5) * 1.2; el(c, p[0], p[1], 25, 20, a, rg(c, p[0] - 8, p[1] - 8, 3, 30, [[0, '#fbe6a4'], [1, '#c9973c']]), '#8d6420', 1.5); el(c, p[0] + 7, p[1] + 2, 3, 9, a, '#8a6a3a'); });
    c.restore();
  }
  function nuts(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k); shadow(c, 0, 0, 80, 14); var r = rnd(29);
    [[-44, -20, -.5], [2, -18, .2], [46, -22, .7], [-20, -52, .4], [26, -52, -.6]].forEach(function (p) {
      c.save(); c.translate(p[0], p[1]); c.rotate(p[2]); c.beginPath(); c.moveTo(-32, 0); c.bezierCurveTo(-24, -26, 24, -24, 34, 0); c.bezierCurveTo(24, 22, -24, 26, -32, 0); c.fillStyle = lg(c, 0, -22, 0, 22, [[0, '#c98a4e'], [1, '#7a4a22']]); c.fill(); c.strokeStyle = 'rgba(70,38,14,.55)'; c.lineWidth = 1.2; for (var i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(-28, i * 3); c.quadraticCurveTo(0, i * 9 + (r() - .5) * 3, 30, i * 2); c.stroke(); } c.restore();
    });
    c.restore();
  }
  function potato(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k); shadow(c, 0, 0, 90, 14);
    c.beginPath(); c.moveTo(-74, -34); c.bezierCurveTo(-72, -84, -10, -96, 30, -84); c.bezierCurveTo(84, -76, 90, -28, 62, -10); c.bezierCurveTo(24, 10, -74, 6, -74, -34); c.fillStyle = rg(c, -20, -62, 8, 110, [[0, '#ecca8e'], [1, '#a9783f']]); c.fill();
    var r = rnd(41); for (var i = 0; i < 40; i++) el(c, -60 + r() * 130, -76 + r() * 68, 1.5 + r() * 2.5, 1 + r() * 1.5, r() * 3, 'rgba(100,66,28,.5)'); c.restore();
  }
  function glass(c, x, y, k, liquid, level) {
    c.save(); c.translate(x, y); c.scale(k, k); shadow(c, 0, 0, 70, 12);
    function path() { c.beginPath(); c.moveTo(-52, -166); c.lineTo(-40, -6); c.quadraticCurveTo(0, 8, 40, -6); c.lineTo(52, -166); }
    c.save(); path(); c.clip(); var ly = -166 + 166 * (1 - (level || .76)); c.fillStyle = liquid || 'rgba(150,210,255,.45)'; c.fillRect(-60, ly, 120, 180); el(c, 0, ly, 48, 7, 0, 'rgba(255,255,255,.35)'); c.fillStyle = 'rgba(255,255,255,.28)'; c.fillRect(-36, -160, 9, 150); c.restore();
    path(); c.strokeStyle = 'rgba(230,246,255,.85)'; c.lineWidth = 3.5; c.stroke(); el(c, 0, -166, 52, 9, 0, null, 'rgba(230,246,255,.85)', 3); c.restore();
  }
  function anchovy(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k);
    [[0, -18, 0], [14, -46, -.12], [-10, -72, .1]].forEach(function (p) {
      c.save(); c.translate(p[0], p[1]); c.rotate(p[2]);
      c.beginPath(); c.moveTo(-78, 0); c.bezierCurveTo(-56, -20, 20, -18, 58, -3); c.lineTo(80, -16); c.lineTo(74, 0); c.lineTo(80, 16); c.lineTo(58, 3); c.bezierCurveTo(20, 17, -56, 18, -78, 0); c.fillStyle = lg(c, 0, -15, 0, 14, [[0, '#56707f'], [.45, '#c9d7de'], [1, '#eef3f4']]); c.fill(); c.strokeStyle = '#46606f'; c.lineWidth = 1.2; c.stroke();
      el(c, -60, -3, 5, 5, 0, '#10181d'); el(c, -61.5, -4.5, 1.6, 1.6, 0, '#fff'); c.strokeStyle = 'rgba(60,80,95,.6)'; c.beginPath(); c.moveTo(-46, -10); c.quadraticCurveTo(-40, 0, -46, 10); c.stroke(); c.restore();
    });
    c.restore();
  }
  function orange(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k); shadow(c, 0, 0, 90, 14);
    el(c, -26, -52, 52, 50, 0, rg(c, -44, -72, 6, 72, [[0, '#ffc466'], [1, '#e0770a']])); var r = rnd(61); for (var i = 0; i < 60; i++) { var a = r() * TAU, d = Math.sqrt(r()) * 45; el(c, -26 + Math.cos(a) * d, -52 + Math.sin(a) * d, 1.2, 1.2, 0, 'rgba(160,70,0,.35)'); }
    el(c, -30, -100, 6, 4, 0, '#4d7a2a');
    el(c, 44, -34, 38, 38, 0, '#f28c18'); el(c, 44, -34, 32, 32, 0, '#fff0cf');
    for (i = 0; i < 9; i++) { var a1 = i * TAU / 9; c.beginPath(); c.moveTo(44, -34); c.arc(44, -34, 27, a1 + .07, a1 + TAU / 9 - .07); c.closePath(); c.fillStyle = '#ffb03a'; c.fill(); }
    c.restore();
  }

  function broccoli(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k, k); shadow(c, 0, 0, 80, 13);
    c.beginPath(); c.moveTo(-20, -2); c.bezierCurveTo(-12, -30, -16, -48, -46, -74); c.lineTo(-30, -86); c.quadraticCurveTo(-14, -68, -8, -62); c.lineTo(-10, -92); c.lineTo(10, -92); c.lineTo(10, -62); c.quadraticCurveTo(22, -72, 32, -88); c.lineTo(48, -74); c.bezierCurveTo(20, -50, 14, -32, 22, -2); c.quadraticCurveTo(0, 8, -20, -2); c.closePath();
    c.fillStyle = lg(c, -30, 0, 34, 0, [[0, '#b9d98a'], [.5, '#a3c96c'], [1, '#6f9a44']]); c.fill(); c.strokeStyle = 'rgba(60,95,35,.6)'; c.lineWidth = 1.5; c.stroke();
    var r = rnd(33);
    [[-56, -88, 30], [56, -90, 30], [-30, -116, 34], [32, -118, 34], [2, -134, 36], [-4, -102, 32], [-44, -96, 26], [42, -100, 26]].forEach(function (p) {
      el(c, p[0], p[1], p[2], p[2] * .82, 0, '#2f6b2a');
      for (var i = 0; i < 90; i++) { var a = r() * TAU, d = Math.sqrt(r()) * p[2], px = p[0] + Math.cos(a) * d, py = p[1] + Math.sin(a) * d * .82, lit = (p[1] - py) / p[2] + (p[0] - px) / p[2] * .5; el(c, px, py, 3.6, 3.3, 0, lit > .35 ? '#79b858' : lit > -.25 ? '#4f9339' : '#356f2b'); }
    });
    c.restore();
  }
  function pipette(c, x, y, col, k) { /* (x,y) = 뾰족한 끝 */
    c.save(); c.translate(x, y); c.scale(k || 1, k || 1);
    c.beginPath(); c.moveTo(-2, 0); c.lineTo(2, 0); c.lineTo(10, -34); c.lineTo(10, -120); c.lineTo(-10, -120); c.lineTo(-10, -34); c.closePath(); c.fillStyle = 'rgba(225,242,255,.28)'; c.fill();
    c.beginPath(); c.moveTo(-1.5, -4); c.lineTo(1.5, -4); c.lineTo(7, -34); c.lineTo(7, -74); c.lineTo(-7, -74); c.lineTo(-7, -34); c.closePath(); c.fillStyle = col; c.fill();
    c.beginPath(); c.moveTo(-2, 0); c.lineTo(2, 0); c.lineTo(10, -34); c.lineTo(10, -120); c.lineTo(-10, -120); c.lineTo(-10, -34); c.closePath(); c.strokeStyle = 'rgba(240,250,255,.9)'; c.lineWidth = 2; c.stroke();
    box(c, -15, -130, 30, 12, 4, '#20262e'); el(c, 0, -154, 19, 29, 0, lg(c, -19, 0, 19, 0, [[0, '#8a2f2a'], [.4, '#e0695c'], [1, '#6e201c']]));
    c.restore();
  }

  /* ================= 실험 도구 그림 ================= */
  var SAMPLES = [
    { k: 'water', n: '증류수', col: 'rgba(170,215,245,.38)', solid: '#8fbbd8' },
    { k: 'rice', n: '쌀 음료수', col: 'rgba(240,232,208,.92)', solid: '#e9e0c4' },
    { k: 'soy', n: '두유', col: 'rgba(240,221,176,.98)', solid: '#e8d2a0' },
    { k: 'oil', n: '식용유', col: 'rgba(244,196,40,.88)', solid: '#eebd2a' }
  ];
  /* 지도서 예시 결과 */
  var HAS = { water: {}, rice: { starch: 1, sugar: 1 }, soy: { protein: 1, fat: 1 }, oil: { fat: 1 } };
  var REAG = {
    starch: { n: '녹말 검출', f: '아이오딘-아이오딘화 칼륨', col: '#b8862c', pos: '#1f2668', name: '청람색' },
    protein: { n: '단백질 검출', f: '수산화 나트륨+황산 구리', col: '#6fb7e8', pos: '#7a3a9c', name: '보라색' },
    fat: { n: '지방 검출', f: '수단 Ⅲ', col: '#c23a2e', pos: '#e8433c', name: '선홍색' }
  };
  /* 홈(위에서 본 모습): 가운데 (x,y), 반지름 R. p = 반응 진행 0~1 */
  function well(c, x, y, R, sk, rk, p) {
    var S = SAMPLES.filter(function (s) { return s.k === sk; })[0];
    el(c, x, y, R + 10, R + 10, 0, rg(c, x - R * .4, y - R * .4, 4, R * 1.6, [[0, '#ffffff'], [1, '#b9c4cf']]), '#8895a3', 2);
    el(c, x, y, R, R, 0, '#dfe7ee');
    el(c, x, y, R - 3, R - 3, 0, S.col);
    if (rk && p > 0) {
      var R2 = REAG[rk], pos = !!HAS[sk][rk], a = Math.min(1, p), i, r = rnd(sk.length * 13 + rk.length);
      c.save(); c.beginPath(); c.arc(x, y, R - 3, 0, TAU); c.clip();
      if (rk === 'fat') {
        if (pos) { c.globalAlpha = a * (sk === 'oil' ? .9 : .68); el(c, x, y, R, R, 0, rg(c, x, y, 2, R, [[0, '#ff5a50'], [1, '#d92f36']])); }
        else { /* 물·물이 대부분인 음료: 붉은 알갱이가 녹지 않고 떠 있다가 가라앉음 */
          c.globalAlpha = (1 - .72 * a) * .5; el(c, x, y, R * .7, R * .7, 0, '#d9463c'); c.globalAlpha = .9;
          for (i = 0; i < 16; i++) el(c, x + (r() - .5) * R * 1.25, y + (r() - .5) * R * .9 + a * R * .3, 2.6, 2.6, 0, '#a02620');
        }
      } else if (sk === 'oil') { /* 섞이지 않는 방울 */
        [[-.24, .12, .24], [.2, .28, .18], [.18, -.2, .13]].forEach(function (d) { el(c, x + d[0] * R, y + d[1] * R, d[2] * R * (.5 + .5 * a), d[2] * R * (.5 + .5 * a), 0, R2.col, 'rgba(255,255,255,.6)', 1.5); });
      } else {
        var rad = R * (.25 + .85 * a);
        if (pos) { c.globalAlpha = .96; el(c, x, y, rad, rad, 0, rg(c, x, y, 2, rad, [[0, R2.pos], [1, R2.pos]])); }
        else { c.globalAlpha = sk === 'water' ? .72 : .42; el(c, x, y, rad, rad, 0, R2.col); }
      }
      c.restore();
    }
    el(c, x - R * .35, y - R * .45, R * .3, R * .14, -.6, 'rgba(255,255,255,.55)');
  }
  /* 점적병: 바닥 가운데 (x,y) */
  function bottle(c, x, y, col, k) {
    c.save(); c.translate(x, y); c.scale(k || 1, k || 1);
    box(c, -36, -84, 72, 84, 12, 'rgba(215,235,250,.22)', 'rgba(235,248,255,.85)', 3);
    box(c, -31, -58, 62, 53, 8, col);
    box(c, -18, -104, 36, 22, 4, '#20262e');
    c.fillStyle = lg(c, -13, 0, 13, 0, [[0, '#333a44'], [.45, '#8b95a3'], [1, '#2a3039']]); el(c, 0, -123, 14, 22, 0, c.fillStyle);
    c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-27, -76, 7, 68);
    c.restore();
  }
  function drop(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x, y - r * 1.8); c.bezierCurveTo(x + r * .3, y - r, x + r, y - r * .5, x + r, y); c.arc(x, y, r, 0, Math.PI); c.bezierCurveTo(x - r, y - r * .5, x - r * .3, y - r, x, y - r * 1.8); c.fill(); }
  /* 시험관: 윗입구 가운데 (x,y). layers: [[색, 높이비율(아래부터)]] */
  function tube(c, x, y, w, h, layers, ppt) {
    function path() { c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w / 2, y + h - w / 2); c.arc(x, y + h - w / 2, w / 2, Math.PI, 0, true); c.lineTo(x + w / 2, y); }
    c.save(); path(); c.clip(); var yy = y + h;
    layers.forEach(function (l) { var hh = h * l[1]; c.fillStyle = l[0]; c.fillRect(x - w / 2, yy - hh, w, hh); yy -= hh; });
    if (ppt > 0) { var r = rnd(5); c.globalAlpha = ppt; el(c, x, y + h - 8, w * .55, 18, 0, '#a8361a'); for (var i = 0; i < 24; i++) el(c, x + (r() - .5) * w * .8, y + h - 14 - r() * h * .3, 3, 3, 0, '#b8431c'); c.globalAlpha = 1; }
    c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(x - w * .34, y, w * .13, h);
    c.restore();
    path(); c.strokeStyle = 'rgba(230,244,255,.9)'; c.lineWidth = 3.5; c.stroke(); el(c, x, y, w / 2 + 3, 6, 0, null, 'rgba(230,244,255,.9)', 3);
  }
  function goggles(c, x, y, on) {
    c.save(); c.translate(x, y); c.strokeStyle = on ? '#7cf29a' : '#dbe9f8'; c.lineWidth = 5;
    box(c, -46, -17, 40, 32, 14, 'rgba(150,210,255,.35)', c.strokeStyle, 5); box(c, 6, -17, 40, 32, 14, 'rgba(150,210,255,.35)', c.strokeStyle, 5);
    c.beginPath(); c.moveTo(-6, -4); c.quadraticCurveTo(0, -11, 6, -4); c.moveTo(-46, -6); c.lineTo(-60, -12); c.moveTo(46, -6); c.lineTo(60, -12); c.stroke(); c.restore();
  }
  function msgBox(c, s, x, y) { if (!s) return; c.font = '800 29px ' + F; var w = c.measureText(s).width + 36; box(c, x - w / 2, y - 36, w, 54, 14, 'rgba(10,14,20,.95)', '#ff9d8f', 2); T(c, s, x, y, '#ff9d8f', 29); }

  /* ================= 실험 1: 12홈판 (녹말 · 단백질 · 지방) ================= */
  function createPlate() {
    var S, out = [], done = {}, KEYS = ['starch', 'protein', 'fat'];
    var SAFE = { x: 40, y: 640, w: 330, h: 84 }, CX = [360, 560, 760, 960], CY = [196, 340, 484], R = 52;
    function home(i) { return { x: 500 + i * 220, y: 718 }; }
    function reset() { S = { safe: false, w: {}, drag: null, t: 0, msg: '', mt: 0 }; }
    reset();
    function say(m) { S.msg = m; S.mt = 3; }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        S.msg = '';
        if (!S.safe && inb(SAFE, x, y)) { S.safe = true; return false; }
        for (var i = 0; i < 3; i++) { var h = home(i); if (Math.abs(x - h.x) < 70 && y > h.y - 150 && y < h.y + 20) { if (!S.safe) { say('먼저 보안경과 장갑을 착용해요'); return false; } S.drag = { i: i, x: x, y: y }; return true; } }
        return false;
      },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null;
        var rk = KEYS[d.i], ci = -1, ri = -1, i;
        for (i = 0; i < 4; i++) if (Math.abs(d.x - CX[i]) < 90) ci = i;
        for (i = 0; i < 3; i++) if (Math.abs(d.y + 40 - CY[i]) < 80) ri = i;
        if (ci < 0 || ri < 0) return;
        if (ri !== d.i) { say('이 병은 「' + REAG[rk].n + '」 줄에 떨어뜨려요'); return; }
        var key = SAMPLES[ci].k + ':' + rk; if (!S.w[key]) S.w[key] = { p: 0, fall: .45, ci: ci, ri: ri };
      },
      step: function (dt) {
        S.t += dt; if (S.mt > 0) { S.mt -= dt; if (S.mt <= 0) S.msg = ''; }
        Object.keys(S.w).forEach(function (key) {
          var w = S.w[key]; if (w.fall > 0) { w.fall -= dt; return; }
          if (w.p < 1) {
            w.p = Math.min(1, w.p + dt / 1.6);
            if (w.p >= 1) {
              var a = key.split(':'), sn = SAMPLES[w.ci].n, pos = !!HAS[a[0]][a[1]]; done[key] = 1;
              out.push('<b>' + sn + '</b> · ' + REAG[a[1]].n + ' → ' + (pos ? '<b style="color:#ffd60a">' + REAG[a[1]].name + '으로 달라졌어요</b>' : a[0] === 'water' ? '용액의 색 그대로 (비교 기준)' : '색이 달라지지 않았어요'));
            }
          }
        });
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        box(c, 20, 20, 1080, 560, 24, lg(c, 0, 20, 0, 580, [[0, '#f4f7fa'], [1, '#d8e0e8']]), '#94a3b3', 3);
        SAMPLES.forEach(function (s, i) { box(c, CX[i] - 92, 40, 184, 62, 14, '#203247'); T(c, s.n, CX[i], 82, '#fff', 34); });
        KEYS.forEach(function (k, j) {
          var y = CY[j]; box(c, 40, y - 62, 232, 124, 16, '#203247', REAG[k].col, 4);
          T(c, REAG[k].n.split(' ')[0], 156, y - 4, '#fff', 40, 'center', 900, 210); T(c, '검출 줄', 156, y + 40, '#cfe0ff', 30, 'center', 800, 210);
          SAMPLES.forEach(function (s, i) { var w = S.w[s.k + ':' + k]; well(c, CX[i], y, R, s.k, k, w ? w.p : 0); if (w && w.fall > 0) { var f = 1 - w.fall / .45; drop(c, CX[i], y - 62 + f * 62, 9, REAG[k].col); } });
        });
        if (S.safe) { box(c, SAFE.x, SAFE.y, SAFE.w, SAFE.h, 18, '#14452a', '#7cf29a', 3); goggles(c, SAFE.x + 74, SAFE.y + 42, true); T(c, '착용 완료', SAFE.x + 228, SAFE.y + 54, '#7cf29a', 32); }
        else { box(c, SAFE.x, SAFE.y, SAFE.w, SAFE.h, 18, '#7a4a00', '#ffd60a', 4); goggles(c, SAFE.x + 74, SAFE.y + 42, false); T(c, '보안경·장갑 착용', SAFE.x + 236, SAFE.y + 53, '#fff', 26, 'center', 900, 172); }
        KEYS.forEach(function (k, i) { var h = home(i); if (!(S.drag && S.drag.i === i)) bottle(c, h.x, h.y - 12, REAG[k].col, .92); T(c, REAG[k].n + ' 용액', h.x, h.y + 26, '#fff', 28); });
        T(c, '병을 끌어 홈에 떨어뜨려요', 205, 612, 'rgba(255,255,255,.75)', 27, 'center', 700);
        msgBox(c, S.msg, 660, 556);
        if (S.drag) { var k = KEYS[S.drag.i]; bottle(c, S.drag.x, S.drag.y + 40 - 90, REAG[k].col, .9); drop(c, S.drag.x, S.drag.y + 40 - 90 + 26, 8, REAG[k].col); }
      }
    };
  }

  /* ================= 실험 2: 당 검출 (베네딕트 용액 + 뜨거운 물) ================= */
  function createSugar() {
    var S, out = [], done = {}, TX = [96, 236, 376, 516], TY = 190, TW = 74, TH = 300;
    var BATH = { x: 620, y: 300, w: 470, h: 300 }, BX = [682, 798, 914, 1030], BY = 190, SAFE = { x: 40, y: 640, w: 330, h: 84 }, BOT = { x: 420, y: 742 };
    function reset() { S = { safe: false, tb: [0, 1, 2, 3].map(function () { return { r: false, inb: false, h: 0, done: false }; }), drag: null, t: 0, msg: '', mt: 0, fall: null }; }
    reset();
    function say(m) { S.msg = m; S.mt = 3; }
    function pos(i) { var t = S.tb[i]; return t.inb ? { x: BX[i], y: BY } : { x: TX[i], y: TY }; }
    function mix(a, b, f) { return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * f); }).join(',') + ')'; }
    function hot(f, a) { var st = [a, [70, 160, 110], [205, 180, 40], [208, 82, 28]], n = Math.min(2, Math.floor(f * 3)); return mix(st[n], st[n + 1], Math.min(1, f * 3 - n)); }
    function layers(i) {
      var s = SAMPLES[i], t = S.tb[i];
      if (!t.r) return [[s.col, .62]];
      if (s.k === 'oil') return [['#3f9fd8', .09], [s.col, .57]];
      var blue = { water: [105, 180, 235], rice: [150, 195, 220], soy: [178, 196, 196] }[s.k];
      return [[s.k === 'rice' ? hot(t.h, blue) : mix(blue, blue, 0), .65]];
    }
    function drawTube(c, i, x, y) {
      var t = S.tb[i]; tube(c, x, y, TW, TH, layers(i), i === 1 ? Math.max(0, t.h - .55) / .45 * .9 : 0);
      box(c, x - 56, y - 62, 112, 46, 10, '#fff'); T(c, SAMPLES[i].n, x, y - 29, '#111', 26, 'center', 900, 102);
    }
    return {
      reset: reset,
      info: function () { return { n: Object.keys(done).length }; },
      take: function () { var o = out; out = []; return o; },
      down: function (x, y) {
        S.msg = '';
        if (!S.safe && inb(SAFE, x, y)) { S.safe = true; return false; }
        if (Math.abs(x - BOT.x) < 70 && y > BOT.y - 150 && y < BOT.y + 30) { if (!S.safe) { say('먼저 보안경과 장갑을 착용해요'); return false; } S.drag = { type: 'bottle', x: x, y: y }; return true; }
        for (var i = 0; i < 4; i++) { var p = pos(i); if (Math.abs(x - p.x) < 58 && y > p.y - 64 && y < p.y + TH + 8) { if (!S.safe) { say('먼저 보안경과 장갑을 착용해요'); return false; } S.drag = { type: 'tube', i: i, x: x, y: y, dx: p.x - x, dy: p.y - y }; return true; } }
        return false;
      },
      move: function (x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
      up: function () {
        var d = S.drag; if (!d) return; S.drag = null;
        if (d.type === 'bottle') {
          for (var i = 0; i < 4; i++) { var p = pos(i); if (Math.abs(d.x - p.x) < 62 && d.y > 40 && d.y < p.y + TH) { if (S.tb[i].inb) { say('뜨거운 물에 담그기 전에 넣어요'); return; } if (!S.tb[i].r) { S.tb[i].r = true; S.fall = { i: i, t: .4 }; } return; } }
          return;
        }
        var t = S.tb[d.i], nx = d.x + d.dx;
        if (nx > 590) { if (!t.r) { say('먼저 베네딕트 용액을 넣어요'); return; } t.inb = true; } else t.inb = false;
      },
      step: function (dt) {
        S.t += dt; if (S.mt > 0) { S.mt -= dt; if (S.mt <= 0) S.msg = ''; }
        if (S.fall) { S.fall.t -= dt; if (S.fall.t <= 0) S.fall = null; }
        S.tb.forEach(function (t, i) {
          if (t.inb && !t.done && !(S.drag && S.drag.type === 'tube' && S.drag.i === i)) {
            t.h = Math.min(1, t.h + dt / 5);
            if (t.h >= 1) { t.done = true; done[i] = 1; out.push('<b>' + SAMPLES[i].n + '</b> · 베네딕트 용액 + 뜨거운 물 → ' + (i === 1 ? '<b style="color:#ff9a5c">황적색으로 달라졌어요</b>' : i === 0 ? '푸른색 그대로 (비교 기준)' : '황적색이 되지 않았어요')); }
          }
        });
      },
      draw: function (c) {
        c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
        box(c, 20, 20, 560, 580, 24, 'rgba(255,255,255,.05)', 'rgba(255,255,255,.28)', 3); T(c, '시험관대', 300, 72, '#cfe0ff', 30);
        box(c, 40, 430, 530, 34, 10, lg(c, 0, 430, 0, 464, [[0, '#c99b6a'], [1, '#7a5433']])); box(c, 40, 500, 530, 26, 10, '#6d4a2d');
        box(c, 600, 20, 500, 600, 24, 'rgba(255,140,60,.07)', 'rgba(255,190,140,.45)', 3); T(c, '80~90 ℃의 뜨거운 물', 850, 72, '#ffd2b0', 30);
        /* 비커 뒤 */
        box(c, BATH.x, BATH.y, BATH.w, BATH.h, 18, 'rgba(130,190,250,.14)');
        S.tb.forEach(function (t, i) { if (S.drag && S.drag.type === 'tube' && S.drag.i === i) return; var p = pos(i); drawTube(c, i, p.x, p.y); });
        /* 비커 앞: 물과 유리 */
        c.fillStyle = 'rgba(120,185,250,.16)'; c.fillRect(BATH.x, BATH.y + 60, BATH.w, BATH.h - 60);
        box(c, BATH.x, BATH.y, BATH.w, BATH.h, 18, null, 'rgba(225,240,255,.85)', 4);
        c.strokeStyle = 'rgba(225,240,255,.7)'; c.lineWidth = 3; c.beginPath(); c.moveTo(BATH.x, BATH.y + 60); c.quadraticCurveTo(BATH.x + BATH.w / 2, BATH.y + 70, BATH.x + BATH.w, BATH.y + 60); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 4; c.lineCap = 'round'; for (var s = 0; s < 4; s++) { var sx = 650 + s * 130, f = (S.t * .35 + s * .27) % 1; c.globalAlpha = 1 - f; c.beginPath(); c.moveTo(sx, 298 - f * 90); c.bezierCurveTo(sx + 18, 280 - f * 90, sx - 18, 262 - f * 90, sx, 244 - f * 90); c.stroke(); } c.globalAlpha = 1;
        var busy = S.tb.filter(function (t) { return t.inb && !t.done; });
        if (busy.length) { var m = Math.min.apply(null, busy.map(function (t) { return t.h; })); box(c, 660, 640, 380, 20, 10, '#27364d'); box(c, 660, 640, Math.max(20, 380 * m), 20, 10, '#ffb04a'); T(c, '데우는 중이에요', 850, 696, '#ffd2b0', 29); }
        else T(c, '시험관을 끌어 물에 담가요', 850, 668, 'rgba(255,255,255,.75)', 28, 'center', 700);
        if (S.safe) { box(c, SAFE.x, SAFE.y, SAFE.w, SAFE.h, 18, '#14452a', '#7cf29a', 3); goggles(c, SAFE.x + 74, SAFE.y + 42, true); T(c, '착용 완료', SAFE.x + 228, SAFE.y + 54, '#7cf29a', 32); }
        else { box(c, SAFE.x, SAFE.y, SAFE.w, SAFE.h, 18, '#7a4a00', '#ffd60a', 4); goggles(c, SAFE.x + 74, SAFE.y + 42, false); T(c, '보안경·장갑 착용', SAFE.x + 236, SAFE.y + 53, '#fff', 26, 'center', 900, 172); }
        if (!(S.drag && S.drag.type === 'bottle')) bottle(c, BOT.x, BOT.y, '#3f9fd8', .9);
        T(c, '베네딕트 용액', 548, 696, '#fff', 27, 'center', 800, 200);
        if (S.fall) { var fp = pos(S.fall.i), ff = 1 - S.fall.t / .4; drop(c, fp.x, fp.y - 20 + ff * (TH * .4), 9, '#3f9fd8'); }
        msgBox(c, S.msg, 560, 572);
        if (S.drag) { if (S.drag.type === 'tube') drawTube(c, S.drag.i, S.drag.x + S.drag.dx, S.drag.y + S.drag.dy); else { bottle(c, S.drag.x, S.drag.y + 40, '#3f9fd8', .9); } }
      }
    };
  }

  window.AN1 = { T: T, box: box, lg: lg, rg: rg, rnd: rnd, el: el, shadow: shadow, riceBall: riceBall, boiledEgg: boiledEgg, bread: bread, milk: milk, oilBottle: oilBottle, meat: meat, beans: beans, nuts: nuts, potato: potato, glass: glass, anchovy: anchovy, orange: orange, broccoli: broccoli, pipette: pipette, bottle: bottle, drop: drop, well: well, tube: tube, goggles: goggles, SAMPLES: SAMPLES, HAS: HAS, REAG: REAG, createPlate: createPlate, createSugar: createSugar };
})();
