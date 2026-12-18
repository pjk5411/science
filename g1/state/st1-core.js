/* 물질의 상태 변화 1차시 · 증발 실험 core (교사 화면과 학생 태블릿이 같이 씀) → window.ST1
   createPerfume : 거름종이의 향수를 햇빛·그늘로 옮기며 저울 숫자 보기 + 돋보기(표면 입자)
   createFlask   : 마개로 막은 플라스크 속 에탄올 + 헤어드라이어 (저울 숫자 그대로) + 입자 보기
   makeLiquid    : 액체 입자 모형 (표면에서 운동이 활발한 입자가 떨어져 나가 기체가 됨)
   - 입자 크기·수·시간은 과장. 공기 입자는 그리지 않음. 수증기·에탄올 기체는 눈에 보이지 않으므로 「김」을 그리지 않음.
   - 같은 온도에서 액체 입자와 기체 입자의 빠르기는 같은 범위로 둠 (떨어져 나가는 입자는 그중 빠른 것)
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 20; c.fillStyle = bg || 'rgba(12,14,20,.82)'; rr(c, x - w / 2, y - px * 1.05, w, px * 1.55, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); }
  function btn(c, b, label, on) { c.fillStyle = on ? '#ffd60a' : 'rgba(10,132,255,.95)'; rr(c, b.x, b.y, b.w, b.h, 14); c.fill(); txt(c, label, b.x + b.w / 2, b.y + b.h / 2 + 8, on ? '#000' : '#fff', 22, 'center', 800); }
  function inB(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ball(c, x, y, r, fill, edge) { var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .15, x, y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(.35, fill); g.addColorStop(1, edge); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }

  /* ---------- 액체 입자 모형 ----------
     o: {x0,x1,yb, n, r, v0, top, col, edge}  · 가로 x0~x1, 바닥 yb 에 n개 입자가 쌓인 액체
     step(dt, T): T(온도 배율)가 클수록 입자가 빨라짐 · launch(): 표면 띠에서 가장 빠른 입자 하나가 떨어져 나감 */
  function makeLiquid(o) {
    var L = { liq: [], gas: [], o: o, flash: [] };
    var area = Math.pow(o.r * 2.05, 2) * .92;
    L.surf = function () { return o.yb - L.liq.length * area / (o.x1 - o.x0); };
    function sp(T) { return o.v0 * T * (.55 + .9 * Math.random()); }
    L.fill = function (n) {
      L.liq = []; L.gas = []; L.flash = [];
      var cols = Math.max(1, Math.floor((o.x1 - o.x0) / (o.r * 2.1))), k = 0;
      for (var i = 0; i < n; i++) {
        var row = Math.floor(k / cols), col = k % cols; k++;
        var a = Math.random() * TAU, s = sp(1);
        L.liq.push({ x: o.x0 + o.r * 1.1 + col * o.r * 2.1 + (row % 2) * o.r * .5, y: o.yb - o.r * 1.1 - row * o.r * 1.9, vx: Math.cos(a) * s, vy: Math.sin(a) * s, s: s });
      }
    };
    L.fill(o.n);
    L.step = function (dt, T) {
      var sY = L.surf(), r = o.r, arr = L.liq, n = arr.length, i, j, p, q;
      for (i = 0; i < n; i++) {
        p = arr[i];
        if (Math.random() < dt * 1.6) p.s = sp(T);              /* 이웃과 부딪히며 빠르기가 계속 바뀜 */
        var a = Math.atan2(p.vy, p.vx) + randn() * 2.4 * dt;
        p.vx = Math.cos(a) * p.s; p.vy = Math.sin(a) * p.s;
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x < o.x0 + r) { p.x = o.x0 + r; p.vx = Math.abs(p.vx); }
        if (p.x > o.x1 - r) { p.x = o.x1 - r; p.vx = -Math.abs(p.vx); }
        if (p.y > o.yb - r) { p.y = o.yb - r; p.vy = -Math.abs(p.vy); }
        if (p.y < sY + r * .55) { p.y = sY + r * .55; p.vy = Math.abs(p.vy); }   /* 표면의 다른 입자들이 붙잡음 */
      }
      for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) {
        p = arr[i]; q = arr[j]; var dx = q.x - p.x, dy = q.y - p.y, d2 = dx * dx + dy * dy, m = r * 1.95;
        if (d2 < m * m && d2 > .01) { var d = Math.sqrt(d2), push = (m - d) / 2, ux = dx / d, uy = dy / d; p.x -= ux * push; p.y -= uy * push; q.x += ux * push; q.y += uy * push;
          var t1 = p.vx * ux + p.vy * uy, t2 = q.vx * ux + q.vy * uy; if (t1 - t2 > 0) { p.vx += (t2 - t1) * ux; p.vy += (t2 - t1) * uy; q.vx += (t1 - t2) * ux; q.vy += (t1 - t2) * uy; } }
      }
      for (i = L.gas.length - 1; i >= 0; i--) { p = L.gas[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.age += dt;
        if (p.x < o.x0 + r && p.vx < 0) p.vx = -p.vx; if (p.x > o.x1 - r && p.vx > 0) p.vx = -p.vx;
        if (p.y < o.top - r * 2) L.gas.splice(i, 1); }
      for (i = L.flash.length - 1; i >= 0; i--) { L.flash[i].t -= dt; if (L.flash[i].t <= 0) L.flash.splice(i, 1); }
    };
    L.launch = function () {
      if (!L.liq.length) return false;
      var sY = L.surf(), best = -1, bs = -1;
      L.liq.forEach(function (p, i) { if (p.y < sY + o.r * 2.4 && p.s > bs) { bs = p.s; best = i; } });
      if (best < 0) best = L.liq.reduce(function (b, p, i, a) { return p.y < a[b].y ? i : b; }, 0);
      var p = L.liq.splice(best, 1)[0], a = -Math.PI / 2 + (Math.random() - .5) * 1.3, s = Math.max(p.s, o.v0 * .9);
      L.gas.push({ x: p.x, y: p.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, age: 0 });
      L.flash.push({ x: p.x, y: p.y, t: .9, g: L.gas[L.gas.length - 1] });
      return true;
    };
    L.draw = function (c, show) {
      var r = o.r;
      L.liq.forEach(function (p) { ball(c, p.x, p.y, r, o.col, o.edge); });
      L.gas.forEach(function (p) { ball(c, p.x, p.y, r, o.col, o.edge); });
      if (show !== false) L.flash.forEach(function (f) { var g = f.g; c.strokeStyle = 'rgba(255,214,10,' + cl(f.t / .9, 0, 1) + ')'; c.lineWidth = 3.5; c.beginPath(); c.arc(g.x, g.y, r + 6, 0, TAU); c.stroke(); });
    };
    return L;
  }
  function randn() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); }

  /* ---------- 공통 그림: 실험실 벽 · 탁자 · 전자저울 ---------- */
  var TY = 566;                                    /* 탁자 윗면 */
  function room(c, W, H) {
    var g = c.createLinearGradient(0, 0, 0, TY); g.addColorStop(0, '#2b3038'); g.addColorStop(1, '#3b4049'); c.fillStyle = g; c.fillRect(0, 0, W, TY);
    c.fillStyle = 'rgba(255,255,255,.035)'; for (var x = 0; x < W; x += 80) c.fillRect(x, 0, 2, TY);
    var t = c.createLinearGradient(0, TY, 0, H); t.addColorStop(0, '#8a6544'); t.addColorStop(.06, '#6f4f34'); t.addColorStop(1, '#4b3523'); c.fillStyle = t; c.fillRect(0, TY, W, H - TY);
    c.fillStyle = '#a27a55'; c.fillRect(0, TY, W, 6);
    c.strokeStyle = 'rgba(0,0,0,.16)'; c.lineWidth = 2; for (var i = 0; i < 6; i++) { c.beginPath(); c.moveTo(0, TY + 30 + i * 30); c.bezierCurveTo(W * .3, TY + 24 + i * 30, W * .6, TY + 40 + i * 30, W, TY + 30 + i * 30); c.stroke(); }
  }
  function scale(c, x, reading, lit) {           /* 전자저울: 아래 가운데가 (x, TY) */
    c.save(); c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(x, TY + 8, 150, 14, 0, 0, TAU); c.fill();
    var g = c.createLinearGradient(0, TY - 74, 0, TY); g.addColorStop(0, '#e9ebee'); g.addColorStop(1, '#b9bec6'); c.fillStyle = g; rr(c, x - 140, TY - 74, 280, 74, 14); c.fill();
    c.fillStyle = '#9aa0a8'; rr(c, x - 116, TY - 86, 232, 14, 6); c.fill(); c.fillStyle = '#d7dbe0'; rr(c, x - 110, TY - 92, 220, 10, 5); c.fill();
    c.fillStyle = '#1b2a22'; rr(c, x - 118, TY - 64, 186, 50, 8); c.fill();
    txt(c, reading, x + 30, TY - 28, lit ? '#7dff9b' : '#4d6b55', 30, 'right', 800);
    txt(c, 'g', x + 38, TY - 28, lit ? '#7dff9b' : '#4d6b55', 20, 'left', 800);
    c.fillStyle = '#5a6068'; [[94, '켜기'], [122, '영점']].forEach(function (b) { c.beginPath(); c.arc(x + b[0], TY - 40, 9, 0, TAU); c.fill(); });
    c.restore();
  }

  /* ============================================================
     실험 1 · 향수의 증발 (거름종이 · 전자저울 · 햇빛과 그늘 · 돋보기)
     ============================================================ */
  function createPerfume() {
    var W = 1120, H = 760, M0 = 0.60, KS = 0.010, KB = 0.030;   /* g · g/분(그늘) · 햇빛에서 더해지는 빠르기 (1초 = 1분) */
    var IX = 760, IY = 262, IR = 170;                              /* 돋보기로 본 모습 (가로 2IR · 세로 IR*1.7 네모 창) */
    var IT = IY - IR * .85, IB = IY + IR * .85;
    var NP = 72;
    var S, logs = [];
    var liq = makeLiquid({ x0: IX - IR, x1: IX + IR, yb: IB - 10, n: NP, r: 10, v0: 70, top: IT, col: '#d9b8ff', edge: '#7c4fc4' });
    function reset() {
      S = { sx: 760, m: 0, tm: 0, spr: false, sprT: 0, bx: 1010, by: 470, bHome: true, lx: 500, ly: 470, drag: null, gone: false, seg: null, did: {}, n: 0, lensSeen: false, lensSun: false, lensShade: false, esc: 0, mist: [] };
      liq.fill(NP);
    }
    reset();
    function sun(x) { return cl((470 - x) / 140 + .5, 0, 1); }      /* 저울 자리의 햇빛 정도 (0 그늘 ~ 1 햇빛) */
    function zone(f) { return f > .6 ? '햇빛' : (f < .25 ? '그늘' : '햇빛 가장자리'); }
    function paper() { return { x: S.sx, y: TY - 104 }; }
    function say(s) { logs.push(s); }
    function closeSeg() {
      var g = S.seg; S.seg = null; if (!g) return;
      var mins = S.tm - g.t0, dm = g.m0 - S.m; if (mins < 2 || dm <= 0) return;
      say('<b>' + g.z + '</b>에 ' + Math.round(mins) + '분: ' + g.m0.toFixed(2) + ' → ' + S.m.toFixed(2) + ' g · 1분에 약 <b>' + (dm / mins).toFixed(3) + ' g</b>씩 줄었어요');
      if (g.z === '그늘' && !S.did.shade) { S.did.shade = 1; S.n++; }
      if (g.z === '햇빛' && !S.did.sun) { S.did.sun = 1; S.n++; }
    }
    function openSeg() { if (S.spr && S.m > 0) S.seg = { z: zone(sun(S.sx)), t0: S.tm, m0: S.m }; }
    function lensOn() { var p = paper(); return Math.hypot(S.lx - p.x, S.ly - (p.y - 8)) < 84; }
    var core = {
      reset: reset,
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: S.n }; },
      step: function (dt) {
        var f = sun(S.sx), T = 1 + .35 * f;
        if (S.sprT > 0) { S.sprT -= dt; S.m = Math.min(M0, S.m + M0 * dt / .9); if (S.sprT <= 0) { S.m = M0; S.spr = true; S.tm = 0; liq.fill(NP); S.esc = 0; openSeg(); say('향수를 뿌렸어요. 저울: <b>' + M0.toFixed(2) + ' g</b>'); } }
        S.mist.forEach(function (d) { d.x += d.vx * dt; d.y += d.vy * dt; d.vy += 300 * dt; d.t -= dt; }); S.mist = S.mist.filter(function (d) { return d.t > 0; });
        if (S.spr && S.m > 0) {
          S.tm += dt;
          S.m = Math.max(0, S.m - (KS + KB * f) * dt);
          var want = Math.floor(NP * (1 - S.m / M0) + 1e-6);              /* 줄어든 질량만큼 표면 입자가 떨어져 나감 */
          while (S.esc < want) { liq.launch(); S.esc++; }
          if (S.m <= 0) { closeSeg(); S.gone = true; say('흔적이 모두 사라졌어요. 저울: ' + M0.toFixed(2) + ' → <b>0.00 g</b>'); if (!S.did.gone) { S.did.gone = 1; S.n++; } }
        }
        liq.step(dt, T);
        if (S.spr && lensOn() && !S.drag) {
          if (!S.lensSeen) { S.lensSeen = true; S.n++; say('돋보기: <b>표면</b>의 입자만 떨어져 나와 날아가요. 액체 속 입자는 그 자리에서 움직여요.'); }
          if (f > .6 && !S.lensSun && S.lensShade) { S.lensSun = true; say('돋보기(햇빛): 입자가 더 활발하게 움직이고, 더 자주 떨어져 나가요.'); }
          if (f < .25) S.lensShade = true;
        }
      },
      down: function (x, y) {
        if (S.sprT > 0) return false;
        if (Math.hypot(x - S.lx, y - S.ly) < 60 || (x > S.lx + 26 && x < S.lx + 120 && y < S.ly - 26 && y > S.ly - 120)) { S.drag = 'lens'; S.ox = x - S.lx; S.oy = y - S.ly; return true; }
        if (x > S.bx - 40 && x < S.bx + 40 && y > S.by - 120 && y < S.by + 10) { S.drag = 'bottle'; S.ox = x - S.bx; S.oy = y - S.by; return true; }
        if (x > S.sx - 150 && x < S.sx + 150 && y > TY - 150 && y < TY + 10) { S.drag = 'scale'; S.ox = x - S.sx; closeSeg(); return true; }
        return false;
      },
      move: function (x, y) {
        if (S.drag === 'scale') { var was = lensOn(); S.sx = cl(x - S.ox, 160, 960); if (was) { S.lx = S.sx; S.ly = paper().y - 8; } }
        else if (S.drag === 'lens') { S.lx = cl(x - S.ox, 60, 1060); S.ly = cl(y - S.oy, 330, 650); }
        else if (S.drag === 'bottle') {
          S.bx = cl(x - S.ox, 60, 1060); S.by = cl(y - S.oy, 140, 560);
          var p = paper();
          if (!S.spr && S.sprT <= 0 && Math.abs(S.bx - 34 - p.x) < 70 && S.by < p.y - 30 && S.by > p.y - 230) {   /* 분무구가 거름종이 위에 오면 뿌려짐 */
            S.sprT = .9; for (var i = 0; i < 26; i++) S.mist.push({ x: S.bx - 34, y: S.by - 112, vx: (Math.random() - .5) * 140, vy: 120 + Math.random() * 160, t: .5 + Math.random() * .4 });
          }
        }
      },
      up: function () {
        if (S.drag === 'scale') openSeg();
        if (S.drag === 'bottle') { S.bx = 1010; S.by = 470; }
        if (S.drag === 'lens' && lensOn()) { S.lx = paper().x; S.ly = paper().y - 8; }
        S.drag = null;
      },
      draw: function (c) {
        room(c, W, H);
        /* 창문과 햇빛 */
        c.fillStyle = '#1a1f27'; rr(c, 34, 34, 330, 300, 8); c.fill();
        var sky = c.createLinearGradient(0, 44, 0, 324); sky.addColorStop(0, '#6fb6ff'); sky.addColorStop(1, '#cfe9ff'); c.fillStyle = sky; c.fillRect(46, 46, 306, 276);
        c.fillStyle = 'rgba(255,255,255,.75)'; [[120, 110, 34], [150, 98, 28], [178, 112, 26]].forEach(function (b) { c.beginPath(); c.arc(b[0], b[1], b[2], 0, TAU); c.fill(); });
        var sg = c.createRadialGradient(290, 92, 6, 290, 92, 70); sg.addColorStop(0, '#fffbe0'); sg.addColorStop(.3, '#ffe27a'); sg.addColorStop(1, 'rgba(255,226,122,0)'); c.fillStyle = sg; c.fillRect(200, 20, 180, 160);
        c.fillStyle = '#d9dde3'; c.fillRect(195, 46, 8, 276); c.fillRect(46, 180, 306, 8);
        c.save(); var bg = c.createLinearGradient(200, 300, 360, TY); bg.addColorStop(0, 'rgba(255,236,170,.30)'); bg.addColorStop(1, 'rgba(255,226,140,.20)'); c.fillStyle = bg;
        c.beginPath(); c.moveTo(46, 322); c.lineTo(352, 322); c.lineTo(560, TY); c.lineTo(90, TY); c.closePath(); c.fill();
        c.fillStyle = 'rgba(255,224,140,.28)'; c.beginPath(); c.moveTo(90, TY); c.lineTo(560, TY); c.lineTo(600, TY + 40); c.lineTo(120, TY + 40); c.closePath(); c.fill(); c.restore();
        txt(c, '햇빛', 300, TY + 120, '#ffe27a', 26, 'center', 900); txt(c, '그늘', 860, TY + 120, '#b9c3d0', 26, 'center', 900);
        /* 저울 · 페트리 접시 · 거름종이 · 향수 흔적 */
        var f = sun(S.sx);
        scale(c, S.sx, S.m.toFixed(2), true);
        var p = paper();
        c.fillStyle = 'rgba(210,230,240,.55)'; c.beginPath(); c.ellipse(p.x, p.y + 4, 112, 22, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; c.stroke();
        c.fillStyle = '#f7f5ee'; c.beginPath(); c.ellipse(p.x, p.y + 2, 96, 17, 0, 0, TAU); c.fill();
        if (S.m > 0) { var k = Math.sqrt(S.m / M0); c.fillStyle = 'rgba(176,128,214,' + (.28 + .3 * k) + ')'; c.beginPath(); c.ellipse(p.x + 4, p.y + 3, 74 * k + 6, 12 * k + 2, 0, 0, TAU); c.fill(); }
        if (f > .25) { c.fillStyle = 'rgba(255,240,180,' + (.18 * f) + ')'; c.beginPath(); c.ellipse(p.x, p.y + 2, 100, 19, 0, 0, TAU); c.fill(); }
        /* 향수 병 */
        var bx = S.bx, by = S.by;
        c.save(); c.translate(bx, by);
        var bgr = c.createLinearGradient(-36, 0, 36, 0); bgr.addColorStop(0, 'rgba(200,170,235,.55)'); bgr.addColorStop(.5, 'rgba(235,220,255,.85)'); bgr.addColorStop(1, 'rgba(170,135,215,.6)'); c.fillStyle = bgr; rr(c, -36, -86, 72, 86, 14); c.fill();
        c.fillStyle = 'rgba(160,110,210,.55)'; rr(c, -30, -50, 60, 46, 10); c.fill();
        c.fillStyle = '#c9a86a'; rr(c, -14, -104, 28, 20, 4); c.fill(); c.fillStyle = '#2c2c30'; rr(c, -18, -122, 36, 20, 6); c.fill();
        c.fillStyle = '#8f8f96'; c.fillRect(-34, -116, 18, 6);
        c.restore();
        if (S.bHome && !S.spr && S.sprT <= 0 && S.drag !== 'bottle') tagBox(c, '끌어서 거름종이 위로', bx, by + 34, '#e5d4ff', 18);
        S.mist.forEach(function (d) { c.fillStyle = 'rgba(220,200,255,' + cl(d.t * 1.6, 0, .9) + ')'; c.beginPath(); c.arc(d.x, d.y, 2.6, 0, TAU); c.fill(); });
        /* 시간 */
        if (S.spr) { rr(c, 410, 22, 330, 50, 12); c.fillStyle = 'rgba(10,12,18,.78)'; c.fill(); txt(c, '향수를 뿌린 뒤 ' + Math.floor(S.tm) + '분', 575, 56, '#fff', 24, 'center', 800); }
        else if (S.sprT <= 0) { rr(c, 410, 22, 330, 50, 12); c.fillStyle = 'rgba(10,12,18,.78)'; c.fill(); txt(c, '저울은 영점을 맞췄어요', 575, 56, '#c8d2dc', 22, 'center', 700); }
        if (S.drag !== 'scale' && !S.spr) tagBox(c, '↔ 저울도 끌 수 있어요', S.sx, TY + 44, '#d8f5e0', 17);
        /* 돋보기 */
        var on = S.spr && lensOn() && !S.drag;
        c.save(); c.strokeStyle = '#3a2a1c'; c.lineWidth = 15; c.lineCap = 'round'; c.beginPath(); c.moveTo(S.lx + 34, S.ly - 34); c.lineTo(S.lx + 100, S.ly - 100); c.stroke();
        c.fillStyle = 'rgba(200,230,255,.16)'; c.beginPath(); c.arc(S.lx, S.ly, 46, 0, TAU); c.fill(); c.strokeStyle = '#c0c6cf'; c.lineWidth = 8; c.stroke();
        c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 4; c.beginPath(); c.arc(S.lx, S.ly, 36, 3.6, 4.4); c.stroke(); c.restore();
        if (!on && S.drag !== 'lens') tagBox(c, '돋보기', S.lx - 10, S.ly + 76, '#fff', 17);
        if (on) {
          c.save(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.setLineDash([6, 6]);
          c.beginPath(); c.moveTo(S.lx - 40, S.ly - 24); c.lineTo(IX - IR, IB); c.moveTo(S.lx + 40, S.ly - 24); c.lineTo(IX + IR, IB); c.stroke(); c.restore();
          c.save(); rr(c, IX - IR, IT, IR * 2, IB - IT, 16); c.fillStyle = f > .5 ? '#2a2418' : '#141a24'; c.fill(); c.clip();
          var sY = liq.surf(); if (liq.liq.length) { c.fillStyle = 'rgba(160,110,220,.22)'; c.fillRect(IX - IR, sY - 6, IR * 2, IB - sY + 6); }
          c.fillStyle = '#efece2'; c.fillRect(IX - IR, IB - 10, IR * 2, 12);
          liq.draw(c, true); c.restore();
          c.strokeStyle = '#c0c6cf'; c.lineWidth = 7; rr(c, IX - IR, IT, IR * 2, IB - IT, 16); c.stroke();
          txt(c, '공기 중', IX - IR + 18, IT + 34, '#c8d2dc', 18, 'left', 800);
          if (liq.liq.length) tagBox(c, '향수(액체)', IX + IR - 66, Math.min(IB - 30, sY - 16), '#f3e8ff', 16);
          tagBox(c, '돋보기로 크게 본 모습 · 입자 크기 과장', IX, IT - 22, '#fff', 16);
        }
      }
    };
    return core;
  }

  /* ============================================================
     실험 2 · 마개로 막은 플라스크 속 에탄올 + 헤어드라이어
     ============================================================ */
  function createFlask() {
    var W = 1120, H = 760, FX = 640, FB = TY - 92, FT = FB - 330, NECK = 44, BASE = 150, N = 36, R = 9;
    var READ = '132.48';
    var S, logs = [], liq, BTN = { x: 880, y: 26, w: 210, h: 58 };
    function hw(y) { /* 플라스크 안쪽 반폭 */
      var nb = FT + 70; if (y < nb) return NECK - 6; var u = (y - nb) / (FB - nb); return NECK - 6 + (BASE - 10 - NECK + 6) * Math.pow(u, .9); }
    function reset() {
      S = { dx: 190, dy: 430, drag: null, Tf: 20, show: false, n: 0, did: {}, gas: [], nl: N, evA: 0, retA: 0, heat: 0, t: 0 };
      liq = makeLiquid({ x0: FX - 104, x1: FX + 104, yb: FB - 4, n: N, r: R, v0: 60, top: FT, col: '#bfe8ff', edge: '#3f88c9' });
    }
    reset();
    function say(s) { logs.push(s); }
    function heatOf() { var nx = S.dx + 128, ny = S.dy - 18; var d = Math.hypot(nx - (FX - 120), ny - (FB - 60)); return cl(1 - (d - 40) / 200, 0, 1); }
    function geq(T) { return 9 * Math.exp((T - 20) / 8); }
    var core = {
      reset: reset,
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: S.n }; },
      step: function (dt) {
        S.t += dt; S.heat = heatOf();
        if (S.heat > .05 && !S.did.start) { S.did.start = 1; S.n++; say('처음 저울: <b>' + READ + ' g</b> · 헤어드라이어를 켰어요'); }
        S.Tf += (20 + 32 * S.heat - S.Tf) * dt / (S.heat > .05 ? 6 : 90);
        var ng = liq.gas.length, nl = liq.liq.length, G = geq(S.Tf), E = .35 * Math.pow(G / 9, .4);
        if (nl > 0) { S.evA += E * dt; while (S.evA >= 1 && liq.liq.length) { S.evA -= 1; liq.launch(); } } else S.evA = 0;
        S.retA += E * (ng / G) * dt;                                   /* 기체 입자 가운데 일부는 가끔 액체로 돌아감 */
        liq.step(dt, 1 + (S.Tf - 20) / 60);
        /* 기체 입자: 플라스크 벽에 튕김 (밖으로 나가지 못함) */
        liq.gas.forEach(function (p) {
          var h = hw(p.y);
          if (p.x < FX - h + R) { p.x = FX - h + R; p.vx = Math.abs(p.vx); }
          if (p.x > FX + h - R) { p.x = FX + h - R; p.vx = -Math.abs(p.vx); }
          if (p.y < FT + 26 + R) { p.y = FT + 26 + R; p.vy = Math.abs(p.vy); }
          var bot = FB - 4 - R; if (p.y > bot) { p.y = bot; p.vy = -Math.abs(p.vy); }
          if (Math.random() < dt * .8) { var a = Math.atan2(p.vy, p.vx) + randn() * .5, s = Math.hypot(p.vx, p.vy); p.vx = Math.cos(a) * s; p.vy = Math.sin(a) * s; }
        });
        if (S.retA >= 1) { var sY = liq.surf(); for (var i = 0; i < liq.gas.length; i++) { var g = liq.gas[i]; if (g.y > sY - 26 && g.vy > 0 && g.age > .8) { liq.gas.splice(i, 1); liq.liq.push({ x: g.x, y: sY + R, vx: g.vx, vy: Math.abs(g.vy), s: Math.hypot(g.vx, g.vy) }); S.retA -= 1; break; } } }
        if (S.retA > 3) S.retA = 3;
        if (liq.liq.length === 0 && !S.did.gone && S.did.start) { S.did.gone = 1; S.n++; say('액체 에탄올이 모두 사라졌어요. 저울: ' + READ + ' → <b>' + READ + ' g</b> (그대로)'); }
      },
      down: function (x, y) {
        if (inB(BTN, x, y)) { S.show = !S.show; if (S.show && !S.did.show) { S.did.show = 1; S.n++; say(liq.gas.length > 4 ? '입자 보기: 기체가 된 에탄올 입자 <b>' + liq.gas.length + '개</b>가 플라스크 안을 날아다녀요.' : '입자 보기: 아직 대부분 액체 속에 있어요. 드라이어를 대 봐요.'); } return false; }
        if (x > S.dx - 60 && x < S.dx + 150 && y > S.dy - 70 && y < S.dy + 150) { S.drag = 1; S.ox = x - S.dx; S.oy = y - S.dy; return true; }
        return false;
      },
      move: function (x, y) { if (S.drag) { S.dx = cl(x - S.ox, 70, FX - 260); S.dy = cl(y - S.oy, 180, TY - 60); } },
      up: function () { S.drag = null; },
      draw: function (c) {
        room(c, W, H);
        scale(c, FX, READ, true);
        /* 플라스크 */
        var nb = FT + 70;
        c.save();
        c.beginPath(); c.moveTo(FX - NECK, FT + 24); c.lineTo(FX - NECK, nb); c.quadraticCurveTo(FX - BASE + 30, FB - 60, FX - BASE, FB - 10); c.quadraticCurveTo(FX - BASE + 2, FB + 4, FX - BASE + 20, FB + 4);
        c.lineTo(FX + BASE - 20, FB + 4); c.quadraticCurveTo(FX + BASE - 2, FB + 4, FX + BASE, FB - 10); c.quadraticCurveTo(FX + BASE - 30, FB - 60, FX + NECK, nb); c.lineTo(FX + NECK, FT + 24); c.closePath();
        c.fillStyle = 'rgba(200,230,255,.10)'; c.fill(); c.strokeStyle = 'rgba(225,240,255,.85)'; c.lineWidth = 5; c.stroke();
        c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 6; c.beginPath(); c.moveTo(FX - NECK + 12, nb + 6); c.quadraticCurveTo(FX - BASE + 60, FB - 80, FX - BASE + 30, FB - 26); c.stroke();
        c.restore();
        /* 고무마개 */
        c.fillStyle = '#7b3b33'; c.beginPath(); c.moveTo(FX - NECK - 10, FT - 30); c.lineTo(FX + NECK + 10, FT - 30); c.lineTo(FX + NECK - 2, FT + 30); c.lineTo(FX - NECK + 2, FT + 30); c.closePath(); c.fill();
        c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(FX - NECK - 6, FT - 26, 10, 50);
        txt(c, '고무마개', FX + NECK + 22, FT + 6, '#e2c4bd', 18, 'left', 700);
        /* 액체 에탄올 (보이는 모습) */
        var nl = liq.liq.length;
        if (nl > 0) { var k = nl / N, w = 30 + 96 * Math.sqrt(k), hh = 4 + 14 * k; c.fillStyle = 'rgba(190,225,255,.55)'; c.beginPath(); c.ellipse(FX, FB - hh / 2, w, hh, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.beginPath(); c.ellipse(FX, FB - hh, w * .9, 3, 0, Math.PI, TAU); c.stroke(); }
        if (!S.show) txt(c, nl > 0 ? '액체 에탄올' : '', FX, FB + 36, '#cfe8ff', 18, 'center', 700);
        /* 입자 보기 */
        if (S.show) {
          c.save(); c.beginPath(); c.moveTo(FX - NECK + 3, FT + 26); c.lineTo(FX - NECK + 3, nb); c.quadraticCurveTo(FX - BASE + 33, FB - 60, FX - BASE + 3, FB - 10); c.lineTo(FX - BASE + 22, FB + 1); c.lineTo(FX + BASE - 22, FB + 1); c.lineTo(FX + BASE - 3, FB - 10); c.quadraticCurveTo(FX + BASE - 33, FB - 60, FX + NECK - 3, nb); c.lineTo(FX + NECK - 3, FT + 26); c.closePath(); c.clip();
          c.fillStyle = 'rgba(8,12,20,.55)'; c.fillRect(FX - BASE, FT, BASE * 2, FB - FT + 10);
          liq.draw(c, true); c.restore();
          tagBox(c, '에탄올 입자 · 기체 ' + liq.gas.length + '개 · 액체 ' + nl + '개 · 모두 ' + (liq.gas.length + nl) + '개', FX, FT - 52, '#bfe8ff', 18);
        }
        btn(c, BTN, S.show ? '입자 숨기기' : '입자 보기', S.show);
        txt(c, '입자 크기·수 과장 · 공기 입자는 그리지 않음', BTN.x + BTN.w, BTN.y + BTN.h + 28, 'rgba(255,255,255,.6)', 15, 'right', 600);
        /* 헤어드라이어와 따뜻한 바람 */
        var h = S.heat, dx = S.dx, dy = S.dy;
        if (h > .02) { c.save(); c.globalAlpha = .25 + .5 * h; c.strokeStyle = '#ffb067'; c.lineWidth = 3;
          for (var i = 0; i < 5; i++) { c.beginPath(); for (var s = 0; s <= 1; s += .05) { var xx = dx + 130 + s * 190, yy = dy - 34 + i * 9 + Math.sin(s * 9 - S.t * 10 + i) * 6 * s + s * 38; if (!s) c.moveTo(xx, yy); else c.lineTo(xx, yy); } c.stroke(); }
          c.restore(); txt(c, '따뜻한 바람', dx + 190, dy - 60, '#ffb067', 18, 'center', 800); }
        c.save(); c.translate(dx, dy);
        var bd = c.createLinearGradient(0, -60, 0, 40); bd.addColorStop(0, '#5d6470'); bd.addColorStop(1, '#2f343c'); c.fillStyle = bd;
        c.beginPath(); c.ellipse(0, -16, 62, 54, 0, 0, TAU); c.fill();
        c.fillStyle = '#3a3f48'; rr(c, 40, -46, 92, 56, 14); c.fill(); c.fillStyle = '#1d2026'; rr(c, 122, -50, 18, 64, 6); c.fill();
        c.fillStyle = '#2a2e35'; c.beginPath(); c.moveTo(-26, 26); c.lineTo(10, 26); c.lineTo(22, 128); c.quadraticCurveTo(4, 140, -14, 128); c.closePath(); c.fill();
        c.fillStyle = '#ff9f0a'; rr(c, -6, 52, 16, 26, 5); c.fill();
        c.fillStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.ellipse(-12, -40, 30, 12, -.3, 0, TAU); c.fill();
        c.restore();
        if (!S.drag && !S.did.start) tagBox(c, '끌어서 플라스크 바닥 쪽으로', dx + 30, dy + 170, '#ffd8b0', 18);
      }
    };
    return core;
  }

  window.ST1 = { createPerfume: createPerfume, createFlask: createFlask, makeLiquid: makeLiquid };
})();
