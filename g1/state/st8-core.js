/* 물질의 상태 변화 8차시 「열의 이용과 단원 정리」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   ST8.createUse  : 온도 재기 — 온도 센서를 끌어 네 곳(아이스팩 도시락 가방 · 물 뿌린 한여름 선로 · 물 뿌린 이글루 · 뜨거운 김이 닿은 찬 접시) 가운데 한 곳에 놓으면
                    주위 온도 그래프와 물 입자 모형(36개 그대로)이 시간에 따라 변하고, 기록이 아래에 하나씩 쌓임
   ST8.createCase : 사례 분류 — 생활 속 사례 카드 여덟 장을 「열 흡수 → 주위가 시원」「열 방출 → 주위가 따뜻」 상자에 끌어 놓기
   ST8.art        : 사례 그림(아이스팩·선로·드라이아이스·이글루·오렌지 나무·찬 접시)을 개념·정리·게임 장면과 같이 씀
   과학 약속
   - 입자는 36개 그대로(종류·수·크기 보존). 달라지는 것은 상태(배열·움직일 수 있는 범위)뿐이다.
   - 열을 흡수하는 변화(융해·기화·고체→기체 승화)는 주위의 온도를 낮추고, 열을 방출하는 변화(응고·액화·기체→고체 승화)는 주위의 온도를 높인다.
   - 결과(온도 숫자·그래프·열 표시·입자 변화)는 센서를 한 곳에 놓은 뒤에만 나온다. 놓기 전에는 숫자·그래프·열 화살표가 없다.
   - 온도 값·걸리는 시간은 모형(예시)이고 시간은 빠르게 보여 준다(화면에 밝힘). 열량 계산·비열·분자·과냉각 용어는 쓰지 않는다. 수증기 그림은 점선 물결로만 그리고 눈에 보이지 않는다고 밝힌다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 22; c.fillStyle = bg || 'rgba(12,14,20,.85)'; rr(c, x - w / 2, y - px * 1.02, w, px * 1.5, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); }
  function ball(c, x, y, r, fill, edge) { var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .15, x, y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(.35, fill); g.addColorStop(1, edge); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function fmtT(v) { return (Math.round(v * 10) / 10).toFixed(1); }
  var N = 36, RP = 13, SV = 90, PCOL = ['#6fc0ff', '#1f5fa8'];

  /* ---------------------------------------------------------------
     사례 그림 : 262×236 칸 안에 그림 (o.f 변한 정도 0~1, o.t 시간, o.go 물 뿌리기·김 나오기 켜짐)
     --------------------------------------------------------------- */
  function drop(c, x, y, r, a) { c.fillStyle = 'rgba(150,205,255,' + a + ')'; c.beginPath(); c.moveTo(x, y - r * 1.5); c.quadraticCurveTo(x + r * 1.1, y, x, y + r); c.quadraticCurveTo(x - r * 1.1, y, x, y - r * 1.5); c.fill(); }
  function spray(c, x, y, dx, dy, t, n, a) { for (var i = 0; i < n; i++) { var ph = ((t * 1.1 + i * .137) % 1), px = x + dx * ph * (.8 + .4 * ((i * 31) % 7) / 7), py = y + dy * ph + ph * ph * 60; c.fillStyle = 'rgba(150,205,255,' + (a * (1 - ph * .5)) + ')'; c.beginPath(); c.arc(px, py, 3.2, 0, TAU); c.fill(); } }
  function wisp(c, x, y, len, t, k) { c.save(); c.strokeStyle = 'rgba(225,235,250,.8)'; c.lineWidth = 3; c.setLineDash([6, 7]); c.lineCap = 'round'; c.beginPath(); for (var i = 0; i <= 20; i++) { var q = i / 20, px = x + Math.sin(q * 7 + t * 3 + k) * 9, py = y - q * len; if (i) c.lineTo(px, py); else c.moveTo(px, py); } c.stroke(); c.restore(); }
  var ART = {
    pack: function (c, o) {
      var f = o.f || 0, t = o.t || 0;
      c.fillStyle = '#c98f4a'; rr(c, 36, 76, 190, 128, 16); c.fill(); c.strokeStyle = '#8a5a24'; c.lineWidth = 5; rr(c, 36, 76, 190, 128, 16); c.stroke();
      c.strokeStyle = '#8a5a24'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.arc(131, 78, 52, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
      c.fillStyle = '#2f2418'; rr(c, 50, 90, 162, 100, 10); c.fill();
      /* 도시락 */
      c.fillStyle = '#e8c46a'; rr(c, 134, 128, 66, 46, 8); c.fill(); c.fillStyle = '#6cc070'; c.fillRect(138, 143, 58, 7); c.fillStyle = '#d75a4a'; c.fillRect(138, 152, 58, 5);
      /* 아이스팩 */
      var a = .92 - .5 * f, w = 70 - 14 * f;
      c.fillStyle = 'rgba(150,210,255,' + a + ')'; rr(c, 62, 112, w, 68 - 10 * f, 10); c.fill(); c.strokeStyle = 'rgba(235,248,255,.9)'; c.lineWidth = 3; rr(c, 62, 112, w, 68 - 10 * f, 10); c.stroke();
      c.strokeStyle = 'rgba(235,248,255,' + (.8 - .6 * f) + ')'; c.lineWidth = 2; for (var i = 1; i < 4; i++) { c.beginPath(); c.moveTo(62 + w * i / 4, 118); c.lineTo(62 + w * i / 4, 172 - 10 * f); c.stroke(); }
      if (f > .08) { for (var k = 0; k < 4; k++) drop(c, 70 + k * 16, 186 - ((t * 30 + k * 9) % 14), 4, .85); }
    },
    rail: function (c, o) {
      var f = o.f || 0, t = o.t || 0, go = o.go, hot = 1 - f;
      c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(44, 44, 20, 0, TAU); c.fill(); c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.lineCap = 'round';
      for (var i = 0; i < 8; i++) { var a = i * TAU / 8 + t * .3; c.beginPath(); c.moveTo(44 + Math.cos(a) * 28, 44 + Math.sin(a) * 28); c.lineTo(44 + Math.cos(a) * 38, 44 + Math.sin(a) * 38); c.stroke(); }
      for (i = 0; i < 5; i++) { c.fillStyle = '#6a4a30'; rr(c, 18 + i * 50, 174, 30, 22, 4); c.fill(); }
      c.fillStyle = '#4b5057'; c.fillRect(8, 196, 246, 14);
      var col = 'rgb(' + Math.round(mix(138, 200, hot)) + ',' + Math.round(mix(146, 112, hot)) + ',' + Math.round(mix(158, 92, hot)) + ')';
      c.fillStyle = col; rr(c, 8, 152, 246, 14, 4); c.fill(); c.fillRect(100, 166, 62, 8); rr(c, 8, 174, 246, 6, 3); c.fill();
      c.fillStyle = 'rgba(255,255,255,.3)'; c.fillRect(12, 155, 238, 3);
      if (hot > .15) { c.strokeStyle = 'rgba(255,200,150,' + (.5 * hot) + ')'; c.lineWidth = 3; for (i = 0; i < 4; i++) { c.beginPath(); for (var x = 0; x <= 40; x++) { var px = 30 + i * 62 + x * 1.2, py = 134 - 8 + Math.sin(x * .5 + t * 4 + i) * 5; if (x) c.lineTo(px, py); else c.moveTo(px, py); } c.stroke(); } }
      c.fillStyle = '#6b7380'; c.fillRect(226, 84, 8, 68); c.fillStyle = '#8a929e'; rr(c, 214, 78, 30, 12, 4); c.fill();
      if (go) spray(c, 214, 86, -90, 18, t, 16, .95);
    },
    dry: function (c, o) {
      var f = o.f || 0, s = 1 - .6 * f;
      c.fillStyle = '#2f6fa8'; rr(c, 34, 110, 194, 100, 14); c.fill(); c.strokeStyle = '#1d4a73'; c.lineWidth = 5; rr(c, 34, 110, 194, 100, 14); c.stroke();
      c.fillStyle = '#244f78'; rr(c, 46, 100, 170, 24, 8); c.fill();
      [[70, 150, 50], [128, 160, 44], [176, 148, 40]].forEach(function (b, i) { var w = b[2] * s, h = (b[2] - 8) * s; c.fillStyle = '#e6edf5'; c.fillRect(b[0] - w / 2, b[1] - h / 2 + (1 - s) * 18, w, h); c.strokeStyle = '#9fb3c8'; c.lineWidth = 3; c.strokeRect(b[0] - w / 2, b[1] - h / 2 + (1 - s) * 18, w, h); });
      c.fillStyle = '#f0c14a'; rr(c, 92, 56, 78, 56, 10); c.fill(); c.fillStyle = '#e05a7a'; rr(c, 102, 66, 58, 20, 6); c.fill();
    },
    igloo: function (c, o) {
      /* 반으로 잘라 본 이글루: 얼음 벽(바깥 112 · 안 82)과 속 공간. 물은 안쪽 벽에 뿌린다 */
      var f = o.f || 0, t = o.t || 0, go = o.go, X = 131, Y = 190, i, a;
      c.fillStyle = '#eef6ff'; c.beginPath(); c.arc(X, Y, 112, Math.PI, 0); c.closePath(); c.fill();
      c.fillStyle = '#24405c'; c.beginPath(); c.arc(X, Y, 82, Math.PI, 0); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(120,150,180,.85)'; c.lineWidth = 2.5;
      [112, 97, 82].forEach(function (r) { c.beginPath(); c.arc(X, Y, r, Math.PI, 0); c.stroke(); });
      for (i = 1; i < 8; i++) { a = Math.PI + i * Math.PI / 8; c.beginPath(); c.moveTo(X + Math.cos(a) * 82, Y + Math.sin(a) * 82); c.lineTo(X + Math.cos(a) * 97, Y + Math.sin(a) * 97); c.stroke(); }
      for (i = 0; i < 8; i++) { a = Math.PI + (i + .5) * Math.PI / 8; c.beginPath(); c.moveTo(X + Math.cos(a) * 97, Y + Math.sin(a) * 97); c.lineTo(X + Math.cos(a) * 112, Y + Math.sin(a) * 112); c.stroke(); }
      c.strokeStyle = 'rgba(150,215,255,' + (.2 + .7 * f) + ')'; c.lineWidth = 3 + 8 * f; c.beginPath(); c.arc(X, Y, 79 - 3 * f, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
      c.fillStyle = '#cfe0ee'; c.fillRect(0, 189, 262, 47);
      c.fillStyle = '#6b7380'; rr(c, 121, 166, 20, 25, 5); c.fill(); c.fillStyle = '#8a929e'; rr(c, 115, 158, 32, 11, 4); c.fill();
      if (go) { spray(c, 120, 162, -36, -97, t, 11, .95); spray(c, 142, 162, 36, -97, t + .45, 11, .95); }
    },
    orchard: function (c, o) {
      var f = o.f || 0, t = o.t || 0, go = o.go;
      c.fillStyle = '#1c2c24'; c.fillRect(0, 196, 262, 40);
      c.fillStyle = '#5a3d28'; c.fillRect(120, 130, 16, 70); c.fillStyle = '#2f7d3e'; c.beginPath(); c.ellipse(128, 106, 78, 62, 0, 0, TAU); c.fill(); c.fillStyle = '#3d9650'; c.beginPath(); c.ellipse(108, 94, 50, 38, 0, 0, TAU); c.fill();
      [[88, 100], [140, 80], [168, 118], [112, 124], [150, 134], [76, 126]].forEach(function (q) { var r = 12;
        if (f > .02) { c.fillStyle = 'rgba(205,235,255,' + (.35 + .5 * f) + ')'; c.beginPath(); c.arc(q[0], q[1], r + 5 * f, 0, TAU); c.fill(); }
        var g = c.createRadialGradient(q[0] - 4, q[1] - 5, 2, q[0], q[1], r); g.addColorStop(0, '#ffc766'); g.addColorStop(1, '#f08a0a'); c.fillStyle = g; c.beginPath(); c.arc(q[0], q[1], r, 0, TAU); c.fill();
        if (f > .02) { c.strokeStyle = 'rgba(235,248,255,.95)'; c.lineWidth = 2.5; c.beginPath(); c.arc(q[0], q[1], r + 5 * f, 0, TAU); c.stroke(); } });
      c.fillStyle = '#6b7380'; c.fillRect(220, 104, 8, 96); c.fillStyle = '#8a929e'; rr(c, 208, 98, 30, 12, 4); c.fill();
      if (go) spray(c, 208, 104, -90, 0, t, 16, .95);
    },
    plate: function (c, o) {
      var f = o.f || 0, t = o.t || 0, go = o.go;
      c.fillStyle = '#6b7380'; rr(c, 66, 164, 130, 58, 12); c.fill(); c.fillStyle = 'rgba(90,160,230,.85)'; rr(c, 74, 172, 114, 12, 6); c.fill();
      c.fillStyle = '#4b5057'; rr(c, 196, 176, 30, 10, 5); c.fill();
      for (var k = 0; k < 4; k++) wisp(c, 86 + k * 30, 164, 70 + (k % 2) * 8, go ? t : 0, k);
      var cold = 1 - f; c.fillStyle = 'rgb(' + Math.round(mix(196, 200, f)) + ',' + Math.round(mix(220, 150, f)) + ',' + Math.round(mix(250, 120, f)) + ')'; c.beginPath(); c.ellipse(131, 78, 96, 14, 0, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(40,60,90,.7)'; c.lineWidth = 3; c.beginPath(); c.ellipse(131, 78, 96, 14, 0, 0, TAU); c.stroke();
      var n = Math.round(f * 10); for (var i = 0; i < n; i++) drop(c, 56 + i * 15, 98 + ((i * 7) % 3) * 4 + ((t * 20 + i * 5) % 6) * (f > .4 ? 1 : 0), 4, .9);
    }
  };
  function art(c, k, x, y, w, h, o) { var s = Math.min(w / 262, h / 236); c.save(); c.translate(x + (w - 262 * s) / 2, y + (h - 236 * s) / 2); c.scale(s, s); c.beginPath(); c.rect(0, 0, 262, 236); c.clip(); ART[k](c, o || {}); c.restore(); }

  /* =====================================================================
     온도 재기 : 센서를 끌어 네 곳 가운데 한 곳에 놓기
     ===================================================================== */
  var STN = [
    { k: 'pack', name: '도시락 가방', sub: '아이스팩이 들어 있어요', what: '가방 속 공기', ch: '융해', heat: 'abs', mat: 'melt', T0: 28, T1: 11, ymin: 0, ymax: 32, M: 30, FM: .85,
      say: '아이스팩이 녹으며(<b>융해</b>) 주위에서 열을 <b>흡수</b>해요 · 주위의 온도가 낮아져요' },
    { k: 'rail', name: '한여름 선로', sub: '물을 뿌려요', what: '선로 겉', ch: '기화', heat: 'abs', mat: 'evap', T0: 56, T1: 38, ymin: 30, ymax: 60, M: 30, FM: .7,
      say: '뿌린 물이 마르며(<b>기화</b>) 선로에서 열을 <b>흡수</b>해요 · 선로의 온도가 낮아져요' },
    { k: 'igloo', name: '이글루', sub: '안쪽 벽에 물을 뿌려요', what: '이글루 속 공기', ch: '응고', heat: 'rel', mat: 'freeze', T0: -12, T1: -3, ymin: -16, ymax: 2, M: 60, FM: 1,
      say: '뿌린 물이 얼며(<b>응고</b>) 열을 <b>방출</b>해요 · 방출한 열로 이글루 안의 온도가 높아져요' },
    { k: 'plate', name: '찬 접시', sub: '뜨거운 김이 닿아요', what: '접시 겉', ch: '액화', heat: 'rel', mat: 'cond', T0: 10, T1: 36, ymin: 0, ymax: 40, M: 5, FM: .7,
      say: '수증기가 물방울이 되며(<b>액화</b>) 열을 <b>방출</b>해요 · 닿은 접시의 온도가 높아져요' }];
  var SW = 262, SH = 250, SY = 54;
  function stX(i) { return 22 + i * 274; }
  function createUse() {
    var W = 1120, H = 760;
    var BOX = { x0: 700, y0: 408, x1: 1092, y1: 700 }, SP = 44, DUR = 14;
    var GX = { x0: 84, y0: 440, w: 520, h: 224 };
    var HOME = { x: 120, y: 340 };
    var S, P, logs = [], doneN = 0, doneSet = {};
    function pstep(dt) {
      var n = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / n, s, a, b, dx, dy, d, f, F = P.map(function () { return [0, 0]; });
      for (s = 0; s < n; s++) {
        for (a = 0; a < P.length; a++) { F[a][0] = 0; F[a][1] = 0; }
        for (a = 0; a < P.length; a++) for (b = a + 1; b < P.length; b++) { dx = P[b].x - P[a].x; dy = P[b].y - P[a].y; d = Math.hypot(dx, dy); if (d < 34 && d > 1e-4) { f = 900 * (34 - d) / d; F[a][0] -= f * dx; F[a][1] -= f * dy; F[b][0] += f * dx; F[b][1] += f * dy; } }
        for (a = 0; a < P.length; a++) {
          var p = P[a], gs;
          if (p.m === 'S') { gs = 2.5; p.vx += (-1000 * (p.x - p.hx) - gs * p.vx + F[a][0] * .25) * h + Math.sqrt(2 * gs * SV * SV * h) * gauss(); p.vy += (-1000 * (p.y - p.hy) - gs * p.vy + F[a][1] * .25) * h + Math.sqrt(2 * gs * SV * SV * h) * gauss(); }
          else if (p.m === 'L') { gs = 6; p.vx += (F[a][0] - gs * p.vx) * h + Math.sqrt(2 * gs * SV * SV * h) * gauss(); p.vy += (F[a][1] + 1200 - gs * p.vy) * h + Math.sqrt(2 * gs * SV * SV * h) * gauss(); }
          else { p.vx += F[a][0] * h; p.vy += F[a][1] * h; var sp = Math.hypot(p.vx, p.vy) || 1, tg = cl(sp, SV * .8, SV * 1.5); p.vx *= tg / sp; p.vy *= tg / sp; }
          p.x += p.vx * h; p.y += p.vy * h;
          if (p.x < BOX.x0 + RP) { p.x = BOX.x0 + RP; p.vx = Math.abs(p.vx); } if (p.x > BOX.x1 - RP) { p.x = BOX.x1 - RP; p.vx = -Math.abs(p.vx); }
          if (p.y < BOX.y0 + RP) { p.y = BOX.y0 + RP; p.vy = Math.abs(p.vy); } if (p.y > BOX.y1 - RP) { p.y = BOX.y1 - RP; p.vy = -Math.abs(p.vy); }
        }
      }
    }
    function build(mat) {
      var w6 = SP * 5, bx = (BOX.x0 + BOX.x1) / 2 - w6 / 2, by = BOX.y1 - RP - 6 - w6, i, j, mx = (BOX.x0 + BOX.x1) / 2, my = by + w6 / 2;
      P = [];
      for (j = 0; j < 6; j++) for (i = 0; i < 6; i++) P.push({ x: bx + i * SP, y: by + j * SP, hx: bx + i * SP, hy: by + j * SP, vx: gauss() * SV * .7, vy: gauss() * SV * .7, m: mat === 'melt' ? 'S' : (mat === 'cond' ? 'G' : 'L'), rank: 0 });
      if (mat === 'cond') P.forEach(function (p) { p.x = BOX.x0 + RP + Math.random() * (BOX.x1 - BOX.x0 - 2 * RP); p.y = BOX.y0 + RP + 10 + Math.random() * 120; var a = Math.random() * TAU; p.vx = Math.cos(a) * SV; p.vy = Math.sin(a) * SV; });
      var ord;
      if (mat === 'melt') ord = P.map(function (p, n) { return n; }).sort(function (a, b) { return (P[a].hy + gauss() * 14) - (P[b].hy + gauss() * 14); });
      else ord = P.map(function (p, n) { return n; }).sort(function (a, b) { return (Math.hypot(P[a].hx - mx, P[a].hy - my) + gauss() * 8) - (Math.hypot(P[b].hx - mx, P[b].hy - my) + gauss() * 8); });
      ord.forEach(function (n, k) { P[n].rank = k; });
      if (mat === 'evap' || mat === 'freeze') for (i = 0; i < 40; i++) pstep(.05);
    }
    function count(m) { var n = 0; P.forEach(function (p) { if (p.m === m) n++; }); return n; }
    function sync(f) {
      var st = STN[S.si], tg = Math.round(N * f * st.FM / 1), i;
      if (st.mat === 'melt') { P.forEach(function (p) { if (p.m === 'S' && p.rank < tg) p.m = 'L'; }); }
      else if (st.mat === 'freeze') { P.forEach(function (p) { if (p.m === 'L' && p.rank < tg) p.m = 'S'; }); }
      else if (st.mat === 'evap') { while (count('G') < tg) { var best = null; P.forEach(function (p) { if (p.m === 'L' && (!best || p.y < best.y)) best = p; }); if (!best) break; best.m = 'G'; best.vx = gauss() * SV; best.vy = -Math.abs(gauss() * SV) - 40; } }
      else if (st.mat === 'cond') { while (count('L') < tg) { var b2 = null; P.forEach(function (p) { if (p.m === 'G' && (!b2 || p.y < b2.y)) b2 = p; }); if (!b2) break; b2.m = 'L'; b2.vy = 0; } }
    }
    function reset() { S = { si: -1, drag: false, sx: HOME.x, sy: HOME.y, ox: 0, oy: 0, t: 0, hover: -1, gt: [], gT: [], logged: false, ts: 0, msg: '', mt: 0 }; P = []; doneSet = doneSet || {}; }
    reset(); doneSet = {}; doneN = 0;
    function dock(i) { S.si = i; S.t = 0; S.gt = []; S.gT = []; S.logged = false; build(STN[i].mat); S.sx = stX(i) + SW / 2; S.sy = SY + SH - 20; }
    function stAt(x, y) { for (var i = 0; i < 4; i++) { if (x > stX(i) - 6 && x < stX(i) + SW + 6 && y > SY - 6 && y < SY + SH + 6) return i; } return -1; }
    function tempAt(i, u) { var st = STN[i], tn = (1 - Math.exp(-3 * u)) / (1 - Math.exp(-3)); return st.T0 + (st.T1 - st.T0) * tn; }
    var core = {
      reset: function () { var keepDone = doneSet, kn = doneN; reset(); doneSet = keepDone; doneN = kn; },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: doneN }; },
      step: function (dt) {
        S.ts += dt; if (S.mt > 0) S.mt -= dt;
        if (S.si >= 0) {
          if (!S.drag && S.t < DUR) { S.t = Math.min(DUR, S.t + dt); var u = S.t / DUR; sync(u); S.gt.push(u); S.gT.push(tempAt(S.si, u)); if (S.gt.length > 400) { S.gt.shift(); S.gT.shift(); } }
          pstep(Math.min(dt, .05));
          if (S.t >= DUR && !S.logged) {
            S.logged = true; var st = STN[S.si];
            if (!doneSet[S.si]) { doneSet[S.si] = 1; doneN++; }
            logs.push('<b>' + st.name + ' · ' + st.ch + '</b> (' + st.what + ') ' + fmtT(st.T0) + ' → ' + fmtT(st.T1) + ' °C ' + (st.T1 < st.T0 ? '▼' : '▲') + ' · ' + st.say);
            if (doneN === 4 && !S.summ) { S.summ = 1; logs.push('열을 <b>흡수</b>하는 변화(융해·기화)에서는 주위의 온도가 <b>낮아지고</b>, 열을 <b>방출</b>하는 변화(응고·액화)에서는 주위의 온도가 <b>높아져요</b>.'); }
          }
        }
      },
      down: function (x, y) { if (Math.abs(x - S.sx) < 62 && Math.abs(y - S.sy) < 30) { S.drag = true; S.ox = x - S.sx; S.oy = y - S.sy; return true; } return false; },
      move: function (x, y) { if (!S.drag) return; S.sx = cl(x - S.ox, 50, W - 50); S.sy = cl(y - S.oy, 30, H - 30); S.hover = stAt(S.sx, S.sy); },
      up: function () {
        if (!S.drag) return; S.drag = false; var i = stAt(S.sx, S.sy); S.hover = -1;
        if (i < 0) { S.si = -1; S.sx = HOME.x; S.sy = HOME.y; P = []; S.gt = []; S.gT = []; S.t = 0; S.msg = '센서를 위의 네 곳 가운데 한 곳에 놓아 봐요'; S.mt = 3; return; }
        if (i === S.si) { S.sx = stX(i) + SW / 2; S.sy = SY + SH - 20; return; }
        dock(i);
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        var i, st, hv, dk = S.si;
        for (i = 0; i < 4; i++) {
          st = STN[i]; var x = stX(i), on = dk === i; hv = S.hover === i;
          c.fillStyle = hv ? 'rgba(255,255,255,.16)' : 'rgba(150,170,190,.08)'; rr(c, x, SY, SW, SH, 14); c.fill();
          c.strokeStyle = on ? '#ffd60a' : (hv ? '#fff' : 'rgba(200,215,235,.45)'); c.lineWidth = on || hv ? 5 : 3; rr(c, x, SY, SW, SH, 14); c.stroke();
          var f = on ? S.t / DUR * st.FM : 0;
          art(c, st.k, x, SY + 60, SW, 156, { f: on ? Math.min(1, f / st.FM) * (st.mat === 'melt' ? .9 : 1) : 0, t: S.ts, go: on });
          txt(c, st.name, x + SW / 2, SY + 28, '#fff', 22, 'center', 900);
          txt(c, st.sub, x + SW / 2, SY + 54, '#cfe0f5', 17, 'center', 700);
        }
        /* 센서 쉼터 */
        c.fillStyle = 'rgba(255,255,255,.05)'; rr(c, 22, 312, 1076, 56, 12); c.fill();
        txt(c, '온도 센서를 끌어 위의 한 곳에 놓아요', 250, 349, '#e8eef6', 24, 'left', 900);
        /* 센서 */
        var sx = S.sx, sy = S.sy, lift = S.drag;
        c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, sx - 56, sy - 9, 118, 26, 12); c.fill();
        c.fillStyle = lift ? '#fff' : '#e8eef6'; rr(c, sx - 36, sy - 12, 100, 24, 12); c.fill(); c.fillStyle = '#ff6a4a'; c.beginPath(); c.arc(sx - 40, sy, 15, 0, TAU); c.fill();
        c.fillStyle = '#ff6a4a'; c.fillRect(sx - 36, sy - 4, 44, 8); c.strokeStyle = '#1b2638'; c.lineWidth = 3; for (var k = 0; k < 5; k++) { c.beginPath(); c.moveTo(sx + 14 + k * 9, sy - 12); c.lineTo(sx + 14 + k * 9, sy - 4); c.stroke(); }
        /* 아래 : 그래프 + 입자 모형 */
        if (S.si < 0) {
          c.fillStyle = 'rgba(255,255,255,.04)'; rr(c, 22, 384, 1076, 356, 14); c.fill();
          txt(c, '센서를 놓으면 주위 온도 그래프와 물 입자 모형이 나와요', 560, 560, '#8e97a5', 28, 'center', 800);
          txt(c, '시간은 빠르게 보여 줘요 · 온도는 예시 값이에요', 560, 604, '#8e97a5', 22, 'center', 700);
          if (S.mt > 0 && S.msg) tagBox(c, S.msg, 560, 650, '#ffd60a', 22);
          return;
        }
        st = STN[S.si]; var u = S.t / DUR;
        var head = '잰 곳 : ' + st.what + ' (예시 값)', hpx = 24;
        c.font = '900 ' + hpx + 'px Pretendard Variable, system-ui'; while (hpx > 17 && c.measureText(head).width > 400) { hpx--; c.font = '900 ' + hpx + 'px Pretendard Variable, system-ui'; }
        txt(c, head, 84, 404, '#e8eef6', hpx, 'left', 900);
        txt(c, '경과 ' + Math.round(u * st.M) + '분', 604, 404, '#ffd60a', 24, 'right', 900);
        /* 그래프 */
        c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(GX.x0, GX.y0 - 6); c.lineTo(GX.x0, GX.y0 + GX.h); c.lineTo(GX.x0 + GX.w + 6, GX.y0 + GX.h); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,.1)'; c.lineWidth = 1.5;
        for (k = 0; k <= 2; k++) { var yv = st.ymin + (st.ymax - st.ymin) * k / 2, yy = GX.y0 + GX.h - GX.h * k / 2; c.beginPath(); c.moveTo(GX.x0, yy); c.lineTo(GX.x0 + GX.w, yy); c.stroke(); txt(c, String(Math.round(yv)), GX.x0 - 10, yy + 7, '#aeb8c6', 18, 'right', 700); }
        txt(c, '°C', GX.x0 - 10, GX.y0 - 12, '#aeb8c6', 18, 'right', 800); txt(c, '시간(분)', GX.x0 + GX.w / 2, GX.y0 + GX.h + 28, '#aeb8c6', 18, 'center', 700);
        txt(c, '0', GX.x0, GX.y0 + GX.h + 28, '#aeb8c6', 18, 'center', 700); txt(c, String(st.M), GX.x0 + GX.w, GX.y0 + GX.h + 28, '#aeb8c6', 18, 'center', 700);
        var col = st.heat === 'abs' ? '#7ab8ff' : '#ff9f6a';
        c.strokeStyle = col; c.lineWidth = 6; c.lineJoin = 'round'; c.beginPath();
        S.gt.forEach(function (uu, q) { var px = GX.x0 + GX.w * uu, py = GX.y0 + GX.h - GX.h * (S.gT[q] - st.ymin) / (st.ymax - st.ymin); if (q) c.lineTo(px, py); else c.moveTo(px, py); }); c.stroke();
        var cur = tempAt(S.si, u), cx2 = GX.x0 + GX.w * u, cy2 = GX.y0 + GX.h - GX.h * (cur - st.ymin) / (st.ymax - st.ymin);
        c.fillStyle = '#fff'; c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.arc(cx2, cy2, 9, 0, TAU); c.fill(); c.stroke();
        tagBox(c, fmtT(cur) + ' °C', cl(cx2, 130, 560), cl(cy2 - 22, 440, 650), '#fff', 26, 'rgba(12,14,20,.9)');
        /* 입자 모형 */
        txt(c, '물 입자 모형 · ' + N + '개 그대로', (BOX.x0 + BOX.x1) / 2, 404, '#e8eef6', 22, 'center', 900);
        c.strokeStyle = 'rgba(220,235,255,.85)'; c.lineWidth = 6; c.beginPath(); c.moveTo(BOX.x0, BOX.y0 - 6); c.lineTo(BOX.x0, BOX.y1); c.lineTo(BOX.x1, BOX.y1); c.lineTo(BOX.x1, BOX.y0 - 6); c.stroke();
        if (st.mat === 'cond') { c.fillStyle = '#9fb7d0'; rr(c, BOX.x0 - 2, BOX.y0 - 14, BOX.x1 - BOX.x0 + 4, 12, 5); c.fill(); txt(c, '차가운 접시 면', BOX.x1 - 8, BOX.y0 - 22, '#9fb7d0', 16, 'right', 800); }
        P.forEach(function (p) { ball(c, p.x, p.y, RP, PCOL[0], PCOL[1]); });
        var nS = count('S'), nL = count('L'), nG = count('G');
        txt(c, '고체 ' + nS + ' · 액체 ' + nL + ' · 기체 ' + nG + ' (합계 ' + (nS + nL + nG) + '개)', (BOX.x0 + BOX.x1) / 2, BOX.y1 + 30, '#cfe0f5', 18, 'center', 800);
        /* 열 출입 표시 (센서를 놓은 뒤에만) */
        if (u > .08) {
          var ab = st.heat === 'abs', hc = ab ? '#7ab8ff' : '#ff9f6a', al = .6 + .4 * Math.sin(S.ts * 4);
          c.globalAlpha = al; arrow(c, ab ? 640 : 690, 560, ab ? 690 : 640, 560, hc, 8); c.globalAlpha = 1;
          txt(c, ab ? '열 흡수' : '열 방출', 665, 536, hc, 22, 'center', 900);
                  }
        if (S.t >= DUR) tagBox(c, st.ch + ' · ' + (st.heat === 'abs' ? '열 흡수 · 주위 온도 ▼' : '열 방출 · 주위 온도 ▲'), 330, 738, '#ffd60a', 21);
      }
    };
    return core;
  }

  /* =====================================================================
     사례 분류 : 카드 여덟 장을 「열 흡수」「열 방출」 상자에 끌어 놓기
     ===================================================================== */
  function createCase() {
    var W = 1120, H = 760, CW = 262, CHh = 112;
    var BINS = [{ k: 'abs', x: 22, y: 92, w: 531, h: 362, t: '열을 흡수해요', sub: '주위에서 열이 들어와 주위가 시원해져요', col: '#7ab8ff' }, { k: 'rel', x: 567, y: 92, w: 531, h: 362, t: '열을 방출해요', sub: '주위로 열이 나가 주위가 따뜻해져요', col: '#ff9f6a' }];
    var DEFS = [
      { n: '아이스팩이 녹아요', s: '도시락 가방 속', ch: '융해', k: 'abs', say: '고체인 아이스팩이 액체로 녹는 <b>융해</b>예요 · 주위에서 열을 <b>흡수</b>해 가방 속이 시원해져요' },
      { n: '땀이 말라요', s: '운동한 뒤', ch: '기화', k: 'abs', say: '액체인 땀이 기체로 변하는 <b>기화</b>예요 · 몸에서 열을 <b>흡수</b>해 몸의 온도가 낮아져요' },
      { n: '선로에 물을 뿌려요', s: '한여름 낮', ch: '기화', k: 'abs', say: '뿌린 물이 마르는 <b>기화</b>예요 · 선로에서 열을 <b>흡수</b>해 선로의 온도가 낮아져요' },
      { n: '드라이아이스', s: '포장 속에서 작아져요', ch: '승화(고체→기체)', k: 'abs', say: '고체에서 기체로 바로 변하는 <b>승화</b>예요 · 열을 <b>흡수</b>해 주위가 차가워져요' },
      { n: '이글루에 물을 뿌려요', s: '안쪽 벽이 얼어요', ch: '응고', k: 'rel', say: '뿌린 물이 어는 <b>응고</b>예요 · 열을 <b>방출</b>해 이글루 안의 온도가 높아져요' },
      { n: '수증기가 물방울로', s: '찬 접시에 닿아요', ch: '액화', k: 'rel', say: '기체가 액체로 변하는 <b>액화</b>예요 · 열을 <b>방출</b>해 닿은 곳의 온도가 높아져요' },
      { n: '창문에 성에가 껴요', s: '추운 겨울 아침', ch: '승화(기체→고체)', k: 'rel', say: '수증기가 고체로 바로 변하는 <b>승화</b>예요 · 열을 <b>방출</b>해요' },
      { n: '오렌지 나무에 물', s: '한파에 뿌려요', ch: '응고', k: 'rel', say: '뿌린 물이 어는 <b>응고</b>예요 · 열을 <b>방출</b>해 오렌지가 어는 것을 막아요' }];
    var ORD = [4, 0, 5, 2, 6, 1, 7, 3];
    var S, logs = [], placedN = 0;
    function home(i) { var p = ORD.indexOf(i); return { x: 22 + (p % 4) * (CW + 12), y: 504 + Math.floor(p / 4) * (CHh + 12) }; }
    function reset() { S = { c: DEFS.map(function (d, i) { var h = home(i); return { i: i, x: h.x, y: h.y, put: '', shake: 0 }; }), drag: -1, ox: 0, oy: 0, msg: '', mt: 0, hov: '' }; placedN = 0; }
    reset();
    function binAt(x, y) { for (var i = 0; i < 2; i++) { var b = BINS[i]; if (x > b.x - 10 && x < b.x + b.w + 10 && y > b.y - 10 && y < b.y + b.h + 10) return b.k; } return ''; }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: placedN }; },
      step: function (dt) { S.c.forEach(function (cd) { if (cd.shake > 0) cd.shake -= dt; }); if (S.mt > 0) S.mt -= dt; },
      down: function (x, y) {
        for (var i = S.c.length - 1; i >= 0; i--) { var cd = S.c[i]; if (!cd.put && x > cd.x && x < cd.x + CW && y > cd.y && y < cd.y + CHh) { var t = S.c.splice(i, 1)[0]; S.c.push(t); S.drag = S.c.length - 1; S.ox = x - cd.x; S.oy = y - cd.y; return true; } }
        return false;
      },
      move: function (x, y) { if (S.drag < 0) return; var cd = S.c[S.drag]; cd.x = cl(x - S.ox, 0, W - CW); cd.y = cl(y - S.oy, 60, H - CHh); S.hov = binAt(cd.x + CW / 2, cd.y + CHh / 2); },
      up: function () {
        if (S.drag < 0) return; var cd = S.c[S.drag]; S.drag = -1; var b = binAt(cd.x + CW / 2, cd.y + CHh / 2); S.hov = '';
        var h = home(cd.i);
        if (!b) { cd.x = h.x; cd.y = h.y; return; }
        var d = DEFS[cd.i];
        if (b === d.k) { cd.put = b; placedN++; logs.push('<b>' + d.n + '</b> · ' + d.say); S.msg = ''; if (placedN === 8) logs.push('상태 변화에서 <b>열을 흡수</b>하면 주위가 시원해지고, <b>열을 방출</b>하면 주위가 따뜻해져요. 이 열의 출입을 생활에서 이용해요.'); }
        else { cd.shake = .5; cd.x = h.x; cd.y = h.y; S.msg = b === 'abs' ? '이 변화는 입자 배열이 더 규칙적으로 바뀌어요. 규칙적으로 바뀔 때 열은 어떻게 될까요?' : '이 변화는 입자 배열이 더 불규칙해져요. 불규칙해지려면 열이 필요해요.'; S.mt = 4.5; }
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        txt(c, '카드를 끌어 알맞은 상자에 놓아요', 22, 52, '#e8eef6', 28, 'left', 900);
        BINS.forEach(function (b) {
          var hv = S.hov === b.k; c.fillStyle = hv ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.06)'; rr(c, b.x, b.y, b.w, b.h, 16); c.fill();
          c.strokeStyle = b.col; c.lineWidth = hv ? 6 : 3; if (!hv) c.setLineDash([10, 8]); rr(c, b.x, b.y, b.w, b.h, 16); c.stroke(); c.setLineDash([]);
          txt(c, b.t, b.x + 22, b.y + 40, b.col, 29, 'left', 900); txt(c, b.sub, b.x + 22, b.y + 74, '#cfe0f5', 19, 'left', 700);
          var n = 0; S.c.forEach(function (cd) { if (cd.put === b.k) { var yy = b.y + 92 + n * 66; c.fillStyle = 'rgba(10,14,22,.9)'; rr(c, b.x + 18, yy, b.w - 36, 58, 12); c.fill(); c.strokeStyle = b.col; c.lineWidth = 2.5; rr(c, b.x + 18, yy, b.w - 36, 58, 12); c.stroke(); txt(c, DEFS[cd.i].n, b.x + 34, yy + 26, '#fff', 20, 'left', 900); txt(c, DEFS[cd.i].ch, b.x + 34, yy + 49, b.col, 16, 'left', 800); n++; } });
        });
        if (S.mt > 0 && S.msg) tagBox(c, S.msg, 560, 486, '#ffb4a8', 20);
        if (placedN === 8) tagBox(c, '열 흡수 → 주위가 시원 · 열 방출 → 주위가 따뜻', 560, 486, '#ffd60a', 22);
        if (!(S.mt > 0 && S.msg)) txt(c, '생활 속 사례 카드', 22, 492, '#aeb8c6', 17, 'left', 800);
        S.c.forEach(function (cd) {
          if (cd.put) return;
          var d = DEFS[cd.i], sh = cd.shake > 0 ? Math.sin(cd.shake * 60) * 6 : 0, x = cd.x + sh, y = cd.y, lift = S.drag >= 0 && S.c[S.drag] === cd;
          c.fillStyle = 'rgba(0,0,0,.3)'; rr(c, x + 3, y + 5, CW, CHh, 14); c.fill();
          c.fillStyle = lift ? '#2b3a52' : '#1b2638'; rr(c, x, y, CW, CHh, 14); c.fill(); c.strokeStyle = lift ? '#fff' : 'rgba(200,215,235,.7)'; c.lineWidth = lift ? 5 : 3; rr(c, x, y, CW, CHh, 14); c.stroke();
          txt(c, d.n, x + 14, y + 46, '#fff', 20, 'left', 900); txt(c, d.s, x + 14, y + 86, '#aeb8c6', 17, 'left', 700);
        });
      }
    };
    return core;
  }

  window.ST8 = { createUse: createUse, createCase: createCase, art: art, STN: STN, ball: ball, PCOL: PCOL, N: N, RP: RP };
})();
