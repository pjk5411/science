/* 빛과 파동 2차시 「물체가 보이는 길」 실험 도구 (전역 LT2) · 교사 화면과 학생 태블릿이 같이 씀
   createShade : 전등을 켜고 가림판을 끌어 어디를 가리면 공이 안 보이는지 알아보기
   createPath  : 물건에서 물건으로 끌어 빛의 길(화살표)을 그리고 [확인하기] (가로등과 공 · 휴대 기기 · 꽃 · 안경)
   과학 약속: 눈에서는 빛이 나가지 않음. 빛의 길과 「보이는 모습」은 해 본 뒤에만 보임. 방 안의 다른 빛은 없다고 정한 모형.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
var LT2 = (function () {
  var TAU = 6.2832;
  function font(c, px, wt) { c.font = (wt || 800) + ' ' + px + 'px "Pretendard Variable",Pretendard,system-ui,sans-serif'; }
  function txt(c, s, x, y, col, px, al, wt) { font(c, px, wt); c.fillStyle = col || '#fff'; c.textAlign = al || 'center'; c.fillText(s, x, y); }
  function pill(c, s, x, y, col, px) { font(c, px); var w = c.measureText(s).width + 28, z = parseFloat((/([\d.]+)px/.exec(c.font) || [0, px])[1]); c.fillStyle = 'rgba(5,10,18,.9)'; c.beginPath(); c.roundRect(x - w / 2, y - z * 1.05, w, z * 1.5, 12); c.fill(); c.fillStyle = col; c.textAlign = 'center'; c.fillText(s, x, y); }
  function btn(c, b, s, fill, px) { c.fillStyle = fill; c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 16); c.fill(); c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2.5; c.stroke(); txt(c, s, b.x + b.w / 2, b.y + b.h / 2 + (px || 30) * .36, '#fff', px || 30, 'center', 900); }
  function inB(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function line(c, x1, y1, x2, y2, col, w, dash) { c.save(); if (dash) c.setLineDash(dash); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.restore(); }
  function head(c, x, y, ux, uy, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x + ux * 14, y + uy * 14); c.lineTo(x - uy * 9, y + ux * 9); c.lineTo(x + uy * 9, y - ux * 9); c.closePath(); c.fill(); }
  function beam(c, x1, y1, x2, y2, a, t) {
    a = a == null ? 1 : a; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 1) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    c.save(); c.globalAlpha = a;
    line(c, x1, y1, x2, y2, 'rgba(255,190,60,.28)', 16); line(c, x1, y1, x2, y2, '#ffc23a', 5); line(c, x1, y1, x2, y2, '#fff4cf', 1.8);
    head(c, x1 + ux * L * .56, y1 + uy * L * .56, ux, uy, '#fff4cf');
    if (t != null) for (var d = (t * 150) % 70; d < L; d += 70) { c.fillStyle = '#fff'; c.beginPath(); c.arc(x1 + ux * d, y1 + uy * d, 4, 0, TAU); c.fill(); }
    c.restore();
  }
  function glow(c, x, y, r, col) { var g = c.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,215,120,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }

  /* ---------- 물건 그림 (가운데가 (x,y)) ---------- */
  /* 눈: 옆에서 본 모습, 왼쪽을 봄. 눈동자(빛이 들어가는 곳)는 (x-40, y) */
  function eye(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k || 1, k || 1);
    var g = c.createRadialGradient(-6, -12, 6, 8, 0, 56); g.addColorStop(0, '#ffffff'); g.addColorStop(.75, '#e9eef5'); g.addColorStop(1, '#b9c3d2');
    c.fillStyle = g; c.beginPath(); c.arc(8, 0, 46, 0, TAU); c.fill();
    c.fillStyle = 'rgba(200,225,255,.5)'; c.beginPath(); c.ellipse(-37, 0, 13, 23, 0, 0, TAU); c.fill();
    var ig = c.createRadialGradient(-30, 0, 2, -28, 0, 20); ig.addColorStop(0, '#6b4a2b'); ig.addColorStop(1, '#3a2514');
    c.fillStyle = ig; c.beginPath(); c.ellipse(-30, 0, 9, 20, 0, 0, TAU); c.fill();
    c.fillStyle = '#0a0706'; c.beginPath(); c.ellipse(-33, 0, 5, 10, 0, 0, TAU); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(-36, -6, 2.6, 0, TAU); c.fill();
    c.fillStyle = '#e0ab85'; c.strokeStyle = '#8a5a3c'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(-38, -23); c.bezierCurveTo(-18, -66, 44, -66, 62, -8); c.bezierCurveTo(38, -40, -6, -46, -38, -23); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-38, 23); c.bezierCurveTo(-14, 60, 40, 60, 60, 14); c.bezierCurveTo(36, 40, -4, 44, -38, 23); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = '#3a2514'; c.lineWidth = 3; c.lineCap = 'round';
    for (var i = 0; i < 4; i++) { var u = i / 3; c.beginPath(); c.moveTo(-36 + u * 20, -26 - u * 17); c.quadraticCurveTo(-48 + u * 20, -34 - u * 20, -50 + u * 22, -44 - u * 22); c.stroke(); }
    c.restore();
  }
  function ball(c, x, y, r, dark) {
    var g = c.createRadialGradient(x - r * .35, y - r * .45, r * .08, x, y, r);
    if (dark) { g.addColorStop(0, '#1d232e'); g.addColorStop(1, '#0d1118'); } else { g.addColorStop(0, '#ffd9a6'); g.addColorStop(.55, '#ee8b32'); g.addColorStop(1, '#a34e12'); }
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    c.strokeStyle = dark ? 'rgba(120,130,150,.35)' : 'rgba(80,35,8,.7)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x - r, y); c.quadraticCurveTo(x, y + r * .45, x + r, y); c.moveTo(x, y - r); c.quadraticCurveTo(x + r * .5, y, x, y + r); c.stroke();
  }
  /* 가로등: 전구(빛이 나오는 곳)가 (x,y) */
  function street(c, x, y, on, floor) {
    if (on) glow(c, x, y + 8, 110, 'rgba(255,225,140,.75)');
    c.strokeStyle = '#6b7686'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 92, floor); c.lineTo(x - 92, y - 34); c.quadraticCurveTo(x - 90, y - 66, x - 40, y - 58); c.lineTo(x, y - 34); c.stroke();
    c.fillStyle = '#4c5667'; c.beginPath(); c.moveTo(x - 40, y - 8); c.quadraticCurveTo(x, y - 52, x + 40, y - 8); c.closePath(); c.fill();
    c.fillStyle = on ? '#fff2bd' : '#596170'; c.beginPath(); c.ellipse(x, y - 4, 24, 12, 0, 0, TAU); c.fill();
  }
  /* 책상 전등: 전구가 (x,y) */
  function desk(c, x, y, on) {
    if (on) glow(c, x, y + 12, 100, 'rgba(255,225,140,.7)');
    c.strokeStyle = '#8b97a8'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 80, y + 120); c.lineTo(x - 66, y - 34); c.lineTo(x - 8, y - 34); c.stroke();
    c.fillStyle = '#6b7686'; c.beginPath(); c.roundRect(x - 118, y + 116, 78, 14, 7); c.fill();
    c.fillStyle = on ? '#ffd66b' : '#59616f'; c.beginPath(); c.moveTo(x - 44, y + 4); c.quadraticCurveTo(x - 34, y - 46, x, y - 46); c.quadraticCurveTo(x + 34, y - 46, x + 44, y + 4); c.closePath(); c.fill();
    c.fillStyle = on ? '#fff6d0' : '#40454f'; c.beginPath(); c.ellipse(x, y + 5, 20, 9, 0, 0, Math.PI); c.fill();
  }
  function book(c, x, y, k) {
    c.save(); c.translate(x, y); c.scale(k || 1, k || 1);
    c.fillStyle = '#2e6fb5'; c.beginPath(); c.moveTo(-104, 2); c.quadraticCurveTo(-52, -22, 0, 4); c.quadraticCurveTo(52, -22, 104, 2); c.lineTo(104, 26); c.quadraticCurveTo(52, 6, 0, 32); c.quadraticCurveTo(-52, 6, -104, 26); c.closePath(); c.fill();
    c.fillStyle = '#f6f1e3'; c.beginPath(); c.moveTo(-96, -6); c.quadraticCurveTo(-50, -30, 0, -4); c.quadraticCurveTo(50, -30, 96, -6); c.lineTo(96, 16); c.quadraticCurveTo(50, -6, 0, 20); c.quadraticCurveTo(-50, -6, -96, 16); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(70,80,95,.55)'; c.lineWidth = 2.5; line(c, 0, -4, 0, 20, 'rgba(70,80,95,.55)', 2.5);
    [-1, 1].forEach(function (s) { for (var i = 0; i < 2; i++) { c.beginPath(); c.moveTo(s * 80, -2 + i * 8); c.quadraticCurveTo(s * 50, -14 + i * 8, s * 16, 0 + i * 8); c.stroke(); } });
    c.restore();
  }
  function device(c, x, y) {
    glow(c, x, y, 130, 'rgba(120,200,255,.45)');
    c.fillStyle = '#20252e'; c.beginPath(); c.roundRect(x - 46, y - 80, 92, 160, 16); c.fill(); c.strokeStyle = '#8b97a8'; c.lineWidth = 2.5; c.stroke();
    var g = c.createLinearGradient(x, y - 68, x, y + 68); g.addColorStop(0, '#bfe6ff'); g.addColorStop(1, '#5ea8ee'); c.fillStyle = g; c.beginPath(); c.roundRect(x - 38, y - 68, 76, 136, 8); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(x + 14, y - 30, 12, 0, TAU); c.fill();
    c.fillStyle = '#2f7f5a'; c.beginPath(); c.moveTo(x - 38, y + 40); c.quadraticCurveTo(x - 10, y - 6, x + 10, y + 26); c.quadraticCurveTo(x + 24, y + 4, x + 38, y + 28); c.lineTo(x + 38, y + 62); c.lineTo(x - 38, y + 62); c.closePath(); c.fill();
  }
  function flower(c, x, y) {
    c.strokeStyle = '#3f9b58'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y + 14); c.quadraticCurveTo(x - 10, y + 70, x + 2, y + 122); c.stroke();
    c.fillStyle = '#4fb56b'; [[-1, 76], [1, 98]].forEach(function (v) { c.beginPath(); c.moveTo(x - 3, y + v[1]); c.quadraticCurveTo(x + v[0] * 36, y + v[1] - 34, x + v[0] * 62, y + v[1] - 12); c.quadraticCurveTo(x + v[0] * 30, y + v[1] + 12, x - 3, y + v[1]); c.fill(); });
    for (var i = 0; i < 8; i++) { c.save(); c.translate(x, y); c.rotate(i * TAU / 8); var g = c.createLinearGradient(0, -12, 0, -58); g.addColorStop(0, '#c92f5e'); g.addColorStop(1, '#ff7fa4'); c.fillStyle = g; c.beginPath(); c.moveTo(0, -8); c.bezierCurveTo(-28, -24, -22, -62, 0, -54); c.bezierCurveTo(22, -62, 28, -24, 0, -8); c.fill(); c.restore(); }
    c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(x, y, 18, 0, TAU); c.fill();
  }
  function sun(c, x, y) { glow(c, x, y, 110, 'rgba(255,205,90,.8)'); var g = c.createRadialGradient(x, y, 3, x, y, 50); g.addColorStop(0, '#fff6c8'); g.addColorStop(1, '#ffb21e'); c.fillStyle = g; c.beginPath(); c.arc(x, y, 50, 0, TAU); c.fill(); }
  /* 오목한 안경 렌즈(가운데가 얇음)를 옆에서 본 모습 */
  function lens(c, x, y) {
    c.fillStyle = 'rgba(170,220,255,.3)'; c.strokeStyle = '#d6efff'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 20, y - 92); c.lineTo(x + 20, y - 92); c.quadraticCurveTo(x + 4, y, x + 20, y + 92); c.lineTo(x - 20, y + 92); c.quadraticCurveTo(x - 4, y, x - 20, y - 92); c.closePath(); c.fill(); c.stroke();
    line(c, x, y - 92, x, y - 108, '#9aa6b8', 5); line(c, x, y - 108, x + 52, y - 112, '#9aa6b8', 5);
  }
  /* 눈에 보이는 모습 창 */
  function viewBox(c, x, y, w, h, title) { c.fillStyle = '#000'; c.beginPath(); c.roundRect(x, y, w, h, 18); c.fill(); c.strokeStyle = '#8fa4c2'; c.lineWidth = 3; c.stroke(); pill(c, title, x + w / 2, y + 36, '#cfe0ff', 26); }

  /* ================= 실험 1 · 가림판 ================= */
  function createShade() {
    var L = { x: 210, y: 190 }, B = { x: 500, y: 560, r: 58 }, TOP = { x: 500, y: 502 }, E = { x: 920, y: 340 }, PU = { x: 880, y: 340 };
    var HOME = { x: 330, y: 660 }, FLOOR = 622, BH = 180;
    var BT = { x: 26, y: 672, w: 210, h: 68 }, SEE = { x: 764, y: 672, w: 330, h: 68 };
    var on, bd, drag, moved, show, recs, out, t = 0;
    function reset() { on = false; bd = { x: 690, y: 600 }; drag = false; moved = false; show = false; recs = []; out = []; }
    reset();
    function cross(p, q) { /* 선분 pq 가 세워 든 가림판(폭 26, 높이 BH)을 지나는가 */
      var x0 = bd.x - 13, x1 = bd.x + 13, y0 = bd.y - BH / 2, y1 = bd.y + BH / 2, a = 0, b = 1, d = [q.x - p.x, q.y - p.y], s = [p.x, p.y], lo = [x0, y0], hi = [x1, y1];
      for (var i = 0; i < 2; i++) { if (Math.abs(d[i]) < 1e-6) { if (s[i] < lo[i] || s[i] > hi[i]) return false; continue; } var u = (lo[i] - s[i]) / d[i], v = (hi[i] - s[i]) / d[i]; a = Math.max(a, Math.min(u, v)); b = Math.min(b, Math.max(u, v)); if (a > b) return false; }
      return true;
    }
    function state() { return !on ? 'off' : cross(L, TOP) ? 'in' : cross(TOP, PU) ? 'out' : 'see'; }
    var MSG = { in: '<b>전등과 공 사이</b>를 가림 → 공이 <b>안 보여요</b>', out: '<b>공과 눈 사이</b>를 가림 → 공이 <b>안 보여요</b>', see: '<b>다른 곳</b>에 둠 → 공이 <b>보여요</b>', off: '<b>전등을 끔</b> → 공이 <b>안 보여요</b>' };
    function rec(k) { if (recs.indexOf(k) < 0) { recs.push(k); out.push(MSG[k]); } }
    function draw(c) {
      c.fillStyle = '#0c1420'; c.fillRect(0, 0, 1120, 760);
      c.fillStyle = '#1b2432'; c.fillRect(0, FLOOR, 1120, 760 - FLOOR);
      var s = state(), lit = on && s !== 'in';
      if (show && on) {
        if (lit) {
          beam(c, L.x, L.y, TOP.x, TOP.y, 1, t);
          [[320, 190], [470, 150], [650, 190]].forEach(function (p) { beam(c, TOP.x, TOP.y, p[0], p[1] + 130, .34); });
          if (s === 'see') beam(c, TOP.x, TOP.y, PU.x, PU.y, 1, t); else beam(c, TOP.x, TOP.y, bd.x - 13, TOP.y + (PU.y - TOP.y) * (bd.x - 13 - TOP.x) / (PU.x - TOP.x), 1, t);
        } else beam(c, L.x, L.y, bd.x - 13, L.y + (TOP.y - L.y) * (bd.x - 13 - L.x) / (TOP.x - L.x), 1, t);
      }
      desk(c, L.x, L.y, on);
      ball(c, B.x, B.y, B.r, !lit);
      eye(c, E.x, E.y, 1);
      /* 가림판 */
      var g = c.createLinearGradient(bd.x - 13, 0, bd.x + 13, 0); g.addColorStop(0, '#b98a57'); g.addColorStop(1, '#7a5630'); c.fillStyle = g; c.beginPath(); c.roundRect(bd.x - 13, bd.y - BH / 2, 26, BH, 7); c.fill(); c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.stroke();
      pill(c, '가림판', bd.x, bd.y - BH / 2 - 16, '#ffd60a', 26);
      pill(c, '전등', L.x - 52, L.y - 72, '#fff', 28); pill(c, '공', B.x + 96, B.y + 34, '#fff', 28); pill(c, '눈', E.x + 96, E.y + 8, '#fff', 28);
      viewBox(c, 800, 24, 296, 230, '눈에 보이는 모습');
      if (s === 'see') ball(c, 948, 160, 54, false);
      else if (s === 'out') { c.fillStyle = '#8a6238'; c.beginPath(); c.roundRect(918, 82, 60, 150, 10); c.fill(); }
      txt(c, s === 'see' ? '공이 보여요' : '공이 안 보여요', 948, 286, s === 'see' ? '#7cf29a' : '#ffb4a8', 30);
      btn(c, BT, on ? '전등 끄기' : '전등 켜기', on ? '#2c3a4d' : '#0a84ff');
      if (recs.length >= 2) btn(c, SEE, show ? '빛의 길 숨기기' : '빛의 길 보기', show ? '#2c3a4d' : '#0a84ff');
      if (!on) pill(c, '[전등 켜기]를 눌러요', 500, 90, '#fff', 30); else if (!recs.some(function (k) { return k === 'in' || k === 'out'; })) pill(c, '가림판을 끌어 옮겨 봐요', 500, 90, '#fff', 30);
    }
    return {
      reset: reset, step: function (dt) { t += dt; }, draw: draw,
      down: function (x, y) {
        if (inB(BT, x, y)) { on = !on; if (on) rec(state()); else if (recs.length) rec('off'); return false; }
        if (recs.length >= 2 && inB(SEE, x, y)) { show = !show; return false; }
        if (Math.abs(x - bd.x) < 50 && Math.abs(y - bd.y) < BH / 2 + 30) { drag = true; moved = false; return true; }
        return false;
      },
      move: function (x, y) { if (!drag) return; bd.x = Math.max(60, Math.min(770, x)); bd.y = Math.max(150, Math.min(590, y)); moved = true; },
      up: function () { if (!drag) return; drag = false; if (moved && on) rec(state()); },
      take: function () { var o = out; out = []; return o; },
      info: function () { return { n: recs.filter(function (k) { return k === 'in' || k === 'out' || k === 'see'; }).length, on: on, state: state() }; }
    };
  }

  /* ================= 실험 2 · 빛의 길 그리기 ================= */
  var CASES = [
    { key: '가로등과 공', say: '밤에 가로등 아래의 공을 봐요.', nodes: { a: { n: '가로등', x: 210, y: 230 }, o: { n: '공', x: 520, y: 560 }, e: { n: '눈', x: 930, y: 330 } }, ans: ['a>o', 'o>e'], good: '가로등 → 공에서 <b>반사</b> → 눈' },
    { key: '휴대 기기', say: '불을 끈 방에서 켜진 휴대 기기 화면을 봐요.', nodes: { a: { n: '꺼진 전등', x: 230, y: 250 }, o: { n: '휴대 기기', x: 470, y: 520 }, e: { n: '눈', x: 930, y: 330 } }, ans: ['o>e'], good: '휴대 기기 화면(광원) → <b>바로</b> 눈' },
    { key: '꽃', say: '맑은 낮에 꽃을 봐요.', nodes: { a: { n: '해', x: 210, y: 220 }, o: { n: '꽃', x: 510, y: 520 }, e: { n: '눈', x: 930, y: 330 } }, ans: ['a>o', 'o>e'], good: '해 → 꽃에서 <b>반사</b> → 눈' },
    { key: '안경과 책', say: '안경을 끼고 전등 아래의 책을 봐요.', nodes: { a: { n: '전등', x: 220, y: 230 }, o: { n: '책', x: 300, y: 590 }, g: { n: '안경', x: 770, y: 330 }, e: { n: '눈', x: 940, y: 330 } }, ans: ['a>o', 'o>g', 'g>e'], good: '전등 → 책에서 <b>반사</b> → 안경에서 <b>굴절</b> → 눈' }
  ];
  /* 화살표가 닿는 점 */
  function port(ci, id) {
    var n = CASES[ci].nodes[id];
    if (id === 'e') return { x: n.x - 42, y: n.y };
    if (id === 'g') return { x: n.x, y: 362 };
    if (id === 'o') return { x: n.x, y: n.y - (ci === 0 ? 52 : ci === 1 ? 46 : ci === 2 ? 16 : 14) };
    return { x: n.x, y: n.y + (ci === 2 ? 0 : 6) };
  }
  function createPath() {
    var ci, ar, drag, ok, msg, wrong, solved, out, t = 0;
    var TABS = CASES.map(function (v, i) { return { x: 20 + i * 272, y: 16, w: 262, h: 64 }; });
    var CHK = { x: 866, y: 670, w: 228, h: 70 }, CLR = { x: 26, y: 670, w: 200, h: 70 };
    function open(i) { ci = i; ar = []; drag = null; ok = false; msg = ''; wrong = false; }
    function reset() { open(0); solved = {}; out = []; }
    reset();
    function near(x, y) { var N = CASES[ci].nodes, best = null, bd = 100; for (var id in N) { var d = Math.hypot(x - N[id].x, y - N[id].y), p = port(ci, id); d = Math.min(d, Math.hypot(x - p.x, y - p.y)); if (d < bd) { bd = d; best = id; } } return best; }
    function check() {
      var A = CASES[ci].ans, got = ar.slice();
      wrong = true;
      if (!got.length) msg = '물건에서 물건으로 끌어 화살표를 먼저 그려요.';
      else if (got.some(function (a) { return a.charAt(0) === 'e'; })) msg = '눈에서는 빛이 나가지 않아요. 빛이 어디에서 시작할까요?';
      else if (ci === 1 && got.some(function (a) { return a.charAt(0) === 'a'; })) msg = '꺼진 전등에서는 빛이 나오지 않아요.';
      else if (A.every(function (a) { return got.indexOf(a) >= 0; }) && got.length === A.length) { wrong = false; ok = true; msg = '맞아요! 눈에 빛이 들어와 보여요.'; if (!solved[ci]) { solved[ci] = 1; out.push('<b>' + CASES[ci].key + '</b> : ' + CASES[ci].good); } }
      else if (!got.some(function (a) { return a.slice(-1) === 'e'; })) msg = '보려면 마지막에 빛이 눈으로 들어와야 해요.';
      else if (ci !== 1 && !got.some(function (a) { return a.charAt(0) === 'a'; })) msg = (ci === 0 ? '공' : ci === 2 ? '꽃' : '책') + '은 스스로 빛을 내지 않아요. 빛은 어디에서 왔을까요?';
      else if (ci === 3 && A.every(function (a) { return a === 'o>g' || a === 'g>e' || got.indexOf(a) >= 0; }) && got.indexOf('o>e') >= 0) msg = '안경을 끼고 있어요. 책에서 온 빛은 어디를 지나 눈에 들어갈까요?';
      else msg = '필요 없는 화살표가 있거나 빠진 길이 있어요.';
    }
    function draw(c) {
      c.fillStyle = '#0c1420'; c.fillRect(0, 0, 1120, 760);
      var K = CASES[ci], N = K.nodes, night = ci < 2 || ci === 3;
      if (ci === 2) { var sk = c.createLinearGradient(0, 90, 0, 660); sk.addColorStop(0, '#1f4a78'); sk.addColorStop(1, '#2c5b80'); c.fillStyle = sk; c.fillRect(0, 90, 1120, 560); c.fillStyle = '#2f5a3c'; c.fillRect(0, 642, 1120, 118); }
      else { c.fillStyle = '#1b2432'; c.fillRect(0, 640, 1120, 120); }
      TABS.forEach(function (b, i) { btn(c, b, (solved[i] ? '✓ ' : '') + CASES[i].key, i === ci ? '#0a84ff' : '#2c3a4d', 28); });
      txt(c, K.say, 560, 128, '#ffd60a', 32);
      if (ci === 0) { street(c, N.a.x, N.a.y, true, 640); ball(c, N.o.x, N.o.y, 52, false); }
      if (ci === 1) { desk(c, N.a.x, N.a.y, false); device(c, N.o.x, N.o.y + 30); }
      if (ci === 2) { sun(c, N.a.x, N.a.y); flower(c, N.o.x, N.o.y); }
      if (ci === 3) { desk(c, N.a.x, N.a.y, true); book(c, N.o.x, N.o.y, 1); lens(c, N.g.x, N.g.y); }
      eye(c, N.e.x, N.e.y, 1);
      ar.forEach(function (a) { var p = port(ci, a.split('>')[0]), q = port(ci, a.split('>')[1]); beam(c, p.x, p.y, q.x, q.y, 1, ok ? t : null); });
      if (drag) { var p0 = port(ci, drag.from); line(c, p0.x, p0.y, drag.x, drag.y, '#ffc23a', 5, [12, 9]); }
      for (var id in N) { var p = port(ci, id); c.fillStyle = 'rgba(255,214,10,.95)'; c.beginPath(); c.arc(p.x, p.y, 9, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.stroke(); }
      var NY = { a: ci === 2 ? 96 : -76, o: ci === 0 ? 100 : ci === 1 ? 154 : ci === 2 ? -84 : 70, g: 130, e: 96 };
      for (var k in N) pill(c, N[k].n, N[k].x + (k === 'a' && ci !== 2 ? -30 : k === 'o' && ci === 2 ? -106 : 0), N[k].y + (k === 'o' && ci === 2 ? 14 : NY[k]), '#fff', 28);
      btn(c, CLR, '화살표 지우기', '#2c3a4d', 28);
      btn(c, CHK, '확인하기', ar.length ? '#0a84ff' : '#2c3a4d', 32);
      pill(c, msg || '노란 점에서 다음 노란 점까지 끌어요', 546, 716, msg ? (wrong ? '#ffb4a8' : '#7cf29a') : '#cfe0ff', msg.length > 26 ? 22 : 26);
    }
    return {
      reset: reset, step: function (dt) { t += dt; }, draw: draw,
      down: function (x, y) {
        for (var i = 0; i < TABS.length; i++) if (inB(TABS[i], x, y)) { open(i); return false; }
        if (inB(CHK, x, y)) { check(); return false; }
        if (inB(CLR, x, y)) { open(ci); return false; }
        var id = near(x, y); if (!id) return false; drag = { from: id, x: x, y: y }; return true;
      },
      move: function (x, y) { if (drag) { drag.x = x; drag.y = y; } },
      up: function () {
        if (!drag) return; var to = near(drag.x, drag.y), from = drag.from; drag = null;
        if (!to || to === from) return;
        ok = false; msg = ''; ar = ar.filter(function (a) { return a !== from + '>' + to && a !== to + '>' + from; }); ar.push(from + '>' + to);
      },
      take: function () { var o = out; out = []; return o; },
      info: function () { return { n: Object.keys(solved).length, c: ci }; }
    };
  }
  return { createShade: createShade, createPath: createPath, beam: beam, eye: eye, ball: ball, street: street, desk: desk, book: book, device: device, flower: flower, sun: sun, lens: lens, glow: glow };
})();
if (typeof window !== 'undefined') window.LT2 = LT2;
