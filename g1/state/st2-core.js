/* 물질의 상태 변화 2차시 · 확산 실험 core (교사 화면과 학생 태블릿이 같이 씀) → window.ST2
   createPopcorn : 위에서 본 교실. 팝콘 통을 끌어 놓고 뚜껑을 열면 냄새 입자가 공기 입자 사이를 이리저리 움직이며 퍼지고,
                   냄새가 닿은 학생이 차례로 손을 듦. 창문·문을 열면(바람) 결과를 비교함. 판마다 결과가 기록으로 쌓임.
   createMedia   : 같은 통에 물(액체) · 공기(기체) · 진공을 바꿔 가며 잉크·향 입자를 넣고, 같은 시간 동안 퍼진 폭을 비교.
   makeCloud     : 냄새 입자 + 공기 입자 모형 (개념·정리 화면도 같이 씀)
   과학 약속
   - 입자는 스스로 끊임없이 운동한다. 기체·액체 속에서는 다른 입자와 자주 부딪혀 방향이 수시로 바뀐다(곧게 바깥으로 날아가지 않음).
     퍼짐은 이렇게 아무 방향으로나 움직인 결과로만 나타난다. 진공에서는 부딪힐 입자가 없어 곧게 날아가다 벽에 부딪힌다.
   - 바람이 없으면 공기 전체가 한쪽으로 흐르지 않는다(공기 입자의 평균 흐름 0). 바람은 모든 입자를 한쪽으로 함께 실어 나른다.
   - 입자의 종류·크기·색·개수는 그대로. 고르게 퍼진 뒤에도 멈추지 않는다. 냄새 입자는 교실 밖으로 나가도 없어지지 않는다(밖으로 나간 수를 셈).
   - 입자 크기·수는 과장, 시간은 빠르게. 매질에 따른 빠르기 차이는 실제보다 훨씬 작게 줄였다(실제 물속은 훨씬 더 느림).
   - 분자라는 말, 확산 빠르기 계산은 쓰지 않는다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 20; c.fillStyle = bg || 'rgba(12,14,20,.82)'; rr(c, x - w / 2, y - px * 1.05, w, px * 1.55, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); }
  function btn(c, b, label, on, dim) { c.fillStyle = dim ? 'rgba(80,84,92,.9)' : (on ? '#ffd60a' : 'rgba(10,132,255,.95)'); rr(c, b.x, b.y, b.w, b.h, 14); c.fill(); txt(c, label, b.x + b.w / 2, b.y + b.h / 2 + 8, on ? '#000' : (dim ? '#c7c7cc' : '#fff'), 22, 'center', 800); }
  function inB(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); }
  function ball(c, x, y, r, fill, edge) { var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .15, x, y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(.35, fill); g.addColorStop(1, edge); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  /* 화살표 머리는 작게 (길이 max(10, 굵기×2.3), 폭은 길이의 절반, 선 길이의 42% 이하) */
  function arrow(c, x1, y1, x2, y2, col, w) { w = w || 4; var L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(L * .42, Math.max(10, w * 2.3)), hw = h * .5, bx = x2 - ux * h, by = y2 - uy * h;
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke(); c.fillStyle = col; c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.fill(); }

  var ODOR = ['#ffc062', '#c7741a'], AIRC = 'rgba(205,215,228,.42)';

  /* ---------- 냄새 입자 + 공기 입자 모형 ----------
     o: {x0,y0,x1,y1, air, v, tau, ra, ro, wind}
     v: 냄새 입자 빠르기, tau: 부딪혀 방향이 바뀌기까지 평균 시간(짧을수록 자주 부딪힘) · tau<=0 이면 진공(곧게 날아감)
     공기 입자는 같은 온도라 같은 범위의 빠르기로 아무 방향으로나 움직임(평균 흐름 0). wind 는 모든 입자에 같이 더해짐 */
  function makeCloud(o) {
    var C = { air: [], od: [], out: 0, o: o, wind: o.wind || 0, trail: null };
    function rnd(p, v, a) { a = Math.random() * TAU; p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v; }
    C.fillAir = function (n) { C.air = []; for (var i = 0; i < n; i++) { var p = { x: o.x0 + Math.random() * (o.x1 - o.x0), y: o.y0 + Math.random() * (o.y1 - o.y0) }; rnd(p, o.v * (.6 + .8 * Math.random())); C.air.push(p); } };
    C.fillAir(o.air || 0);
    C.clear = function () { C.od = []; C.out = 0; C.trail = null; };
    C.release = function (x, y, n, spread) { for (var i = 0; i < n; i++) { var p = { x: x + gauss() * (spread || 6), y: y + gauss() * (spread || 6), s: .6 + .8 * Math.random() }; rnd(p, o.v * p.s); C.od.push(p); } };
    C.track = function () { if (!C.od.length) return; C.trail = { p: C.od[Math.floor(Math.random() * C.od.length)], pts: [] }; };
    function move(p, dt, tau, v, isOd) {
      if (tau > 0 && Math.random() < dt / tau) rnd(p, v * (p.s || (.6 + .8 * Math.random())));
      p.x += (p.vx + C.wind) * dt; p.y += p.vy * dt;
      var r = isOd ? o.ro : o.ra;
      if (p.y < o.y0 + r) { p.y = o.y0 + r; p.vy = Math.abs(p.vy); }
      if (p.y > o.y1 - r) { p.y = o.y1 - r; p.vy = -Math.abs(p.vy); }
      if (p.x < o.x0 + r) { if (C.wind > 0 && !isOd) { p.x = o.x1 - r - Math.random() * 4; } else { p.x = o.x0 + r; p.vx = Math.abs(p.vx); } }
      if (p.x > o.x1 - r) {
        if (C.wind > 0) { if (isOd && o.door && p.y > o.door[0] && p.y < o.door[1]) { p.gone = true; return; } if (!isOd) { p.x = o.x0 + r + Math.random() * 4; return; } }
        p.x = o.x1 - r; p.vx = -Math.abs(p.vx);
      }
    }
    C.step = function (dt) {
      var i;
      for (i = 0; i < C.air.length; i++) move(C.air[i], dt, o.tau > 0 ? o.tau : 0, o.v, false);
      for (i = 0; i < C.od.length; i++) move(C.od[i], dt, o.tau, o.v, true);
      var before = C.od.length; C.od = C.od.filter(function (p) { return !p.gone; }); C.out += before - C.od.length;
      if (C.trail) { var q = C.trail.p; if (q.gone) C.trail = null; else { C.trail.pts.push([q.x, q.y]); if (C.trail.pts.length > 260) C.trail.pts.shift(); } }
    };
    C.draw = function (c, opt) {
      opt = opt || {};
      var i;
      if (opt.air !== false) { c.fillStyle = opt.airCol || AIRC; for (i = 0; i < C.air.length; i++) { c.beginPath(); c.arc(C.air[i].x, C.air[i].y, o.ra, 0, TAU); c.fill(); } }
      if (C.trail && C.trail.pts.length > 1) { c.save(); c.strokeStyle = 'rgba(255,214,10,.85)'; c.lineWidth = 2.5; c.lineJoin = 'round'; c.beginPath(); C.trail.pts.forEach(function (q, k) { if (!k) c.moveTo(q[0], q[1]); else c.lineTo(q[0], q[1]); }); c.stroke(); c.restore(); }
      var col = opt.col || ODOR;
      if (opt.odor !== false) for (i = 0; i < C.od.length; i++) ball(c, C.od[i].x, C.od[i].y, o.ro, col[0], col[1]);
      if (C.trail && !C.trail.p.gone) { c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.beginPath(); c.arc(C.trail.p.x, C.trail.p.y, o.ro + 5, 0, TAU); c.stroke(); }
    };
    return C;
  }

  /* ---------- 위에서 본 학생 (칠판 쪽 = 위를 봄) ---------- */
  var HAIR = ['#2b211b', '#3b2a1f', '#1d1a18', '#4a3224', '#26201c', '#5a3b26'], SHIRT = [['#e9eef5', '#b7c2d1'], ['#2d4f7c', '#1d3557'], ['#e9eef5', '#b7c2d1'], ['#3c5a3a', '#25402a']], SKIN = '#f0c4a0', SKIN2 = '#d99e76';
  function student(c, x, y, k, raised, order, t, noChair) {
    var hair = HAIR[k % HAIR.length], sh = SHIRT[(k * 7) % SHIRT.length];
    /* 의자 */
    if (!noChair) { c.fillStyle = '#6d6f76'; rr(c, x - 24, y + 14, 48, 16, 6); c.fill(); }
    /* 책상 */
    var dg = c.createLinearGradient(0, y - 64, 0, y - 28); dg.addColorStop(0, '#c99b66'); dg.addColorStop(1, '#a87848'); c.fillStyle = dg; rr(c, x - 44, y - 64, 88, 36, 6); c.fill();
    c.strokeStyle = 'rgba(70,45,20,.45)'; c.lineWidth = 2; rr(c, x - 44, y - 64, 88, 36, 6); c.stroke();
    /* 몸통 · 어깨 (위에서 본 모습) */
    var g = c.createLinearGradient(x - 30, 0, x + 30, 0); g.addColorStop(0, sh[1]); g.addColorStop(.5, sh[0]); g.addColorStop(1, sh[1]);
    c.fillStyle = g; c.beginPath(); c.moveTo(x - 30, y + 4); c.bezierCurveTo(x - 32, y - 14, x - 20, y - 20, x, y - 20); c.bezierCurveTo(x + 20, y - 20, x + 32, y - 14, x + 30, y + 4); c.bezierCurveTo(x + 22, y + 14, x - 22, y + 14, x - 30, y + 4); c.fill();
    /* 팔 (책상 위) */
    function arm(side) { var sx = x + side * 24, sy = y - 10; c.strokeStyle = sh[1]; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(sx + side * 6, sy - 18, x + side * 12, y - 40); c.stroke();
      c.fillStyle = SKIN; c.beginPath(); c.ellipse(x + side * 10, y - 44, 7, 8, side * .3, 0, TAU); c.fill(); }
    arm(-1); if (!raised) arm(1);
    /* 머리 (뒤통수와 귀) */
    c.fillStyle = SKIN2; c.beginPath(); c.ellipse(x - 14, y - 8, 4, 6, 0, 0, TAU); c.ellipse(x + 14, y - 8, 4, 6, 0, 0, TAU); c.fill();
    var hg = c.createRadialGradient(x - 4, y - 14, 2, x, y - 8, 17); hg.addColorStop(0, '#6b5446'); hg.addColorStop(.45, hair); hg.addColorStop(1, hair);
    c.fillStyle = hg; c.beginPath(); c.ellipse(x, y - 8, 14, 16, 0, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 2; c.beginPath(); c.arc(x - 2, y - 10, 8, 3.6, 4.9); c.stroke();
    if (raised) {
      /* 든 손: 카메라(위) 쪽으로 가까워 조금 크게 보임 · 어깨 위에 손바닥과 손가락 */
      var hx = x + 30, hy = y - 30, w = Math.sin((t || 0) * 5 + k) * .08;
      c.strokeStyle = sh[0]; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 24, y - 8); c.lineTo(hx - 2, hy + 10); c.stroke();
      c.save(); c.translate(hx, hy); c.rotate(-.2 + w);
      c.fillStyle = SKIN; c.strokeStyle = SKIN2; c.lineWidth = 1.5;
      c.beginPath(); c.ellipse(0, 4, 10, 11, 0, 0, TAU); c.fill(); c.stroke();
      [[-8, -6, -.35], [-3, -10, -.12], [3, -11, .05], [8, -8, .25]].forEach(function (f) { c.save(); c.translate(f[0], f[1]); c.rotate(f[2]); c.beginPath(); c.ellipse(0, -4, 3.2, 7, 0, 0, TAU); c.fill(); c.stroke(); c.restore(); });
      c.save(); c.translate(-11, 8); c.rotate(-1); c.beginPath(); c.ellipse(0, -2, 3.4, 6.5, 0, 0, TAU); c.fill(); c.stroke(); c.restore();
      c.restore();
      if (order) { c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(x - 30, y - 34, 15, 0, TAU); c.fill(); c.strokeStyle = '#000'; c.lineWidth = 2; c.stroke(); txt(c, String(order), x - 30, y - 27, '#000', order > 9 ? 15 : 18, 'center', 900); }
    }
  }
  /* 위에서 본 팝콘 통 (뚜껑 닫힘/열림) */
  function bucket(c, x, y, open, t) {
    c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(x + 5, y + 7, 34, 34, 0, 0, TAU); c.fill();
    for (var i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#f4f1ea' : '#d8322f'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, 33, i / 16 * TAU, (i + 1) / 16 * TAU); c.closePath(); c.fill(); }
    c.strokeStyle = '#8f1d1b'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 33, 0, TAU); c.stroke();
    if (!open) {
      var lg = c.createRadialGradient(x - 8, y - 10, 3, x, y, 30); lg.addColorStop(0, '#f2f4f7'); lg.addColorStop(1, '#9aa1ab'); c.fillStyle = lg; c.beginPath(); c.arc(x, y, 29, 0, TAU); c.fill();
      c.fillStyle = '#6f7680'; rr(c, x - 12, y - 4, 24, 8, 4); c.fill();
    } else {
      c.fillStyle = '#f7e7c4'; c.beginPath(); c.arc(x, y, 28, 0, TAU); c.fill();
      for (var j = 0; j < 22; j++) { var a = j * 2.4, r = 5 + (j * 7.3) % 20, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r, wob = Math.sin(t * 3 + j) * .6;
        c.fillStyle = j % 3 ? '#fff6dc' : '#f1d48f'; c.beginPath(); c.arc(px + wob, py, 4.2, 0, TAU); c.arc(px + 3 + wob, py - 2, 3.4, 0, TAU); c.arc(px - 2 + wob, py + 3, 3, 0, TAU); c.fill(); }
    }
  }

  /* ============================================================
     실험 1 · 교실 팝콘 냄새 (위에서 본 교실)
     ============================================================ */
  function createPopcorn() {
    var W = 1120, H = 760, RX0 = 70, RY0 = 78, RX1 = 1050, RY1 = 640, DOOR = [470, 600];
    var COLS = 6, ROWS = 5, SEAT = 135, TMAX = 45, CAP = 280;
    var B_OPEN = { x: 70, y: 670, w: 250, h: 62 }, B_WIN = { x: 340, y: 670, w: 330, h: 62 };
    var seats = [];
    for (var j = 0; j < ROWS; j++) for (var i = 0; i < COLS; i++) seats.push({ x: RX0 + (RX1 - RX0) * (i + .5) / COLS, y: 190 + j * 100 });
    var S, cloud, logs = [];
    function say(s) { logs.push(s); }
    function reset() {
      S = { bx: 233, by: 548, open: false, t: 0, wind: false, drag: false, emit: 0, n: S ? S.n : 0, did: S ? S.did : {}, raised: [], order: 0, ended: false, first: null, pos: S ? S.pos : [], tt: 0 };
      seats.forEach(function (s) { s.r = 0; s.at = 0; });
      cloud = makeCloud({ x0: RX0 + 8, y0: RY0 + 8, x1: RX1 - 8, y1: RY1 - 8, air: 150, v: 230, tau: .21, ra: 3.6, ro: 5.2, door: DOOR });
      cloud.wind = 0;
    }
    S = null; reset(); S.n = 0; S.did = {}; S.pos = [];
    function where(x, y) {
      var h = x < RX0 + (RX1 - RX0) / 3 ? '왼쪽' : (x > RX0 + 2 * (RX1 - RX0) / 3 ? '오른쪽' : '가운데');
      var v = y < RY0 + (RY1 - RY0) / 3 ? '앞' : (y > RY0 + 2 * (RY1 - RY0) / 3 ? '뒤' : '가운데');
      return v === '가운데' && h === '가운데' ? '교실 한가운데' : (v === '가운데' ? h + ' 가운데' : (h === '가운데' ? v + ' 가운데' : h + ' ' + v));
    }
    function dist(s) { return Math.hypot(s.x - S.bx, s.y - S.by) / SEAT; }
    function endRun(why) {
      if (S.ended) return; S.ended = true;
      var got = seats.filter(function (s) { return s.r; }).sort(function (a, b) { return a.r - b.r; });
      var lab = S.wind ? '창문·문 열림(바람)' : '바람 없음';
      var head = '<b>' + lab + '</b> · 통: ' + where(S.bx, S.by) + ' · ';
      head += got.length === seats.length ? '<b>' + Math.round(S.t) + '초</b> 만에 30명 모두 손 들었어요' : '<b>' + TMAX + '초</b>까지 ' + got.length + '명이 손 들었어요';
      say(head);
      if (got.length >= 10) {
        var f5 = got.slice(0, 5), l5 = got.slice(-5), av = function (a) { return a.reduce(function (s, q) { return s + dist(q); }, 0) / a.length; };
        say('먼저 든 5명: 통에서 평균 <b>' + av(f5).toFixed(1) + '칸</b> · 나중에 든 5명: 평균 <b>' + av(l5).toFixed(1) + '칸</b>');
      }
      var e10 = got.filter(function (s) { return s.at <= 12; });
      var L = e10.filter(function (s) { return s.x < S.bx - 20; }).length, R = e10.filter(function (s) { return s.x > S.bx + 20; }).length, F = e10.filter(function (s) { return s.y < S.by - 20; }).length, Bk = e10.filter(function (s) { return s.y > S.by + 20; }).length;
      say('12초까지 손 든 학생 ' + e10.length + '명 · 통보다 왼쪽 ' + L + ' · 오른쪽 ' + R + ' · 앞 ' + F + ' · 뒤 ' + Bk + (cloud.out ? ' · 문밖으로 나간 냄새 입자 ' + cloud.out + '개' : ''));
      if (!S.wind) {
        var far = S.pos.some(function (p) { return Math.hypot(p[0] - S.bx, p[1] - S.by) > SEAT * 2; });
        if (!S.did.calm) { S.did.calm = 1; S.n++; } else if (far && !S.did.calm2) { S.did.calm2 = 1; S.n++; }
        S.pos.push([S.bx, S.by]);
      } else if (!S.did.wind) { S.did.wind = 1; S.n++; }
      if (why) say(why);
    }
    var core = {
      reset: reset,
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: S.n }; },
      step: function (dt) {
        S.tt += dt;
        if (S.open && !S.ended) S.t += dt;
        if (S.open) {
          S.emit += dt * 10;
          while (S.emit >= 1 && cloud.od.length + cloud.out < CAP && S.t < 32) { S.emit -= 1; cloud.release(S.bx, S.by, 1, 12); }
          if (S.emit > 1) S.emit = 1;
        }
        cloud.wind = S.wind ? 58 : 0;
        cloud.step(dt);
        if (S.open && !S.ended) {
          seats.forEach(function (s) {
            if (s.r) return; var k = 0;
            for (var i = 0; i < cloud.od.length; i++) { var p = cloud.od[i]; if (Math.abs(p.x - s.x) < 60 && Math.abs(p.y - (s.y - 8)) < 60 && Math.hypot(p.x - s.x, p.y - s.y + 8) < 60) { k++; if (k >= 3) break; } }
            if (k >= 3) { s.r = ++S.order; s.at = S.t; if (S.order === 1) say('<b>1번째</b> 손: 열고 ' + S.t.toFixed(1) + '초 · 통에서 약 ' + dist(s).toFixed(1) + '칸'); }
          });
          if (S.order >= seats.length) endRun();
          else if (S.t >= TMAX) endRun();
        }
      },
      down: function (x, y) {
        if (inB(B_OPEN, x, y)) { if (!S.open) { S.open = true; S.t = 0; say('뚜껑을 열었어요 · ' + (S.wind ? '<b>창문·문 열림(바람)</b>' : '<b>창문·문 닫힘(바람 없음)</b>')); } return false; }
        if (inB(B_WIN, x, y)) { if (S.open) { say('창문은 뚜껑을 열기 전에 정해요. [처음으로]를 눌러 다시 해요.'); return false; } S.wind = !S.wind; return false; }
        if (Math.hypot(x - S.bx, y - S.by) < 48) { if (S.open) { if (!S.warn) { S.warn = 1; say('뚜껑을 연 뒤에는 통을 옮기지 않아요. [처음으로]를 누르면 다시 놓을 수 있어요.'); } return false; } S.drag = true; S.ox = x - S.bx; S.oy = y - S.by; return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; S.bx = cl(x - S.ox, RX0 + 40, RX1 - 40); S.by = cl(y - S.oy, RY0 + 40, RY1 - 40); },
      up: function () { S.drag = false; },
      draw: function (c) {
        c.fillStyle = '#0d1219'; c.fillRect(0, 0, W, H);
        /* 바닥 */
        var fg = c.createLinearGradient(0, RY0, 0, RY1); fg.addColorStop(0, '#5a4734'); fg.addColorStop(1, '#4a3a2b'); c.fillStyle = fg; c.fillRect(RX0, RY0, RX1 - RX0, RY1 - RY0);
        c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 1; for (var yy = RY0 + 24; yy < RY1; yy += 24) { c.beginPath(); c.moveTo(RX0, yy); c.lineTo(RX1, yy); c.stroke(); }
        /* 벽 */
        c.strokeStyle = '#c9ced6'; c.lineWidth = 12; c.strokeRect(RX0 - 6, RY0 - 6, RX1 - RX0 + 12, RY1 - RY0 + 12);
        /* 칠판 (앞) · 교탁 */
        c.fillStyle = '#1f4a36'; rr(c, 330, RY0 - 4, 460, 18, 4); c.fill(); c.strokeStyle = '#8a6a44'; c.lineWidth = 4; rr(c, 330, RY0 - 4, 460, 18, 4); c.stroke();
        txt(c, '칠판', 560, RY0 + 11, 'rgba(255,255,255,.75)', 14, 'center', 800);
        /* 창문 (왼쪽 벽) */
        for (var k = 0; k < 4; k++) { var wy = RY0 + 50 + k * 140; c.fillStyle = S.wind ? '#9fd8ff' : '#6d8fae'; c.fillRect(RX0 - 12, wy, 12, 100); c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(RX0 - 12, wy + 48, 12, 4);
          if (S.wind) { c.strokeStyle = '#9fd8ff'; c.lineWidth = 3; c.beginPath(); c.moveTo(RX0, wy); c.lineTo(RX0 + 40, wy + 18); c.stroke(); } }
        txt(c, '창문 ' + (S.wind ? '열림' : '닫힘'), RX0 - 6, RY0 - 22, S.wind ? '#9fd8ff' : '#c8d2dc', 20, 'left', 800);
        /* 문 (오른쪽 벽) */
        c.fillStyle = '#0d1219'; c.fillRect(RX1 - 2, DOOR[0], 16, DOOR[1] - DOOR[0]);
        if (S.wind) { c.strokeStyle = '#d9b380'; c.lineWidth = 6; c.beginPath(); c.moveTo(RX1 + 6, DOOR[0]); c.lineTo(RX1 + 6 + 52, DOOR[0] + 104); c.stroke(); c.strokeStyle = 'rgba(217,179,128,.35)'; c.lineWidth = 2; c.beginPath(); c.arc(RX1 + 6, DOOR[0], 116, .9, 1.6); c.stroke(); }
        else { c.fillStyle = '#b48a5a'; c.fillRect(RX1 - 2, DOOR[0], 14, DOOR[1] - DOOR[0]); }
        txt(c, '문 ' + (S.wind ? '열림' : '닫힘'), RX1 + 4, DOOR[1] + 30, S.wind ? '#d9b380' : '#c8d2dc', 18, 'right', 800);
        /* 바람 표시 (창문을 열었을 때만) */
        /* 공기 입자 · 학생 · 냄새 입자 */
        cloud.draw(c, { odor: false });
        seats.forEach(function (s, i) { student(c, s.x, s.y, i, !!s.r, s.r, S.tt); });
        bucket(c, S.bx, S.by, S.open, S.tt);
        if (S.wind) { for (var q = 0; q < 3; q++) { var ax = RX0 + 20 + ((S.tt * 60 + q * 320) % 900); c.globalAlpha = .85; arrow(c, ax, RY0 + 26, ax + 56, RY0 + 26, '#9fd8ff', 4); c.globalAlpha = 1; } txt(c, '바람', RX0 + 16, RY0 + 54, '#9fd8ff', 18, 'left', 800); }
        c.save(); var cl0 = cloud.od; for (var m = 0; m < cl0.length; m++) ball(c, cl0[m].x, cl0[m].y, 5.2, ODOR[0], ODOR[1]); c.restore();
        if (!S.open && !S.drag) tagBox(c, '팝콘 통 · 끌어서 옮겨요', S.bx, S.by + 62, '#ffe0b0', 18);
        /* 단추 · 시간 */
        btn(c, B_OPEN, S.open ? '뚜껑 열림' : '뚜껑 열기', S.open, S.open);
        btn(c, B_WIN, S.wind ? '창문·문: 열림(바람)' : '창문·문: 닫힘', S.wind, S.open);
        rr(c, 690, 670, 360, 62, 14); c.fillStyle = 'rgba(10,12,18,.8)'; c.fill();
        txt(c, S.open ? '열고 ' + Math.floor(S.t) + '초 · 손 든 학생 ' + S.order + ' / 30' : '눈을 감고 앉아 있어요', 870, 710, '#fff', 22, 'center', 800);
        txt(c, '입자 크기·수 과장 · 시간은 빠르게 · 색은 구분용', W - 20, 32, 'rgba(255,255,255,.6)', 17, 'right', 600);
        if (S.open) { ball(c, 262, 30, 6, ODOR[0], ODOR[1]); txt(c, '냄새 입자', 276, 37, '#ffd8a0', 18, 'left', 800); c.fillStyle = 'rgba(205,215,228,.8)'; c.beginPath(); c.arc(400, 30, 4, 0, TAU); c.fill(); txt(c, '공기 입자', 412, 37, '#d5dde8', 18, 'left', 800); }
      }
    };
    return core;
  }

  /* ============================================================
     실험 2 · 물(액체) · 공기(기체) · 진공에서 퍼지는 폭 비교
     ============================================================ */
  function createMedia() {
    var W = 1120, H = 760, X0 = 90, Y0 = 120, X1 = 930, Y1 = 600, CELL = 84, TM = 6, N = 70;
    var MED = {
      water: { name: '물(액체)', med: 420, v: 72, tau: .04, ra: 9, col: '#3f88c9', tool: 'ink' },
      air: { name: '공기(기체)', med: 90, v: 170, tau: .12, ra: 5, col: 'rgba(205,215,228,.5)', tool: 'vial' },
      vac: { name: '진공', med: 0, v: 260, tau: 0, ra: 4, col: '', tool: 'vial' }
    };
    var BT = { water: { x: 90, y: 24, w: 240, h: 62 }, air: { x: 350, y: 24, w: 240, h: 62 }, vac: { x: 610, y: 24, w: 200, h: 62 } };
    var HOME = { x: 1025, y: 440 };
    var S, cloud, liqP = [], logs = [], keep = { n: 0, seen: {} };
    function say(s) { logs.push(s); }
    function build(m) {
      var M = MED[m];
      cloud = makeCloud({ x0: X0, y0: Y0, x1: X1, y1: Y1, air: m === 'air' ? M.med : 0, v: M.v, tau: M.tau, ra: M.ra, ro: 6 });
      liqP = [];
      if (m === 'water') { /* 물 입자: 빽빽하게 모여 제자리 근처에서 흔들림 */
        var cols = Math.floor((X1 - X0) / 20), rows = Math.floor((Y1 - Y0) / 20);
        for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) liqP.push({ hx: X0 + 10 + i * 20 + (j % 2) * 6, hy: Y0 + 10 + j * 20, p: Math.random() * TAU, q: Math.random() * TAU });
      }
    }
    function reset(m) { S = { m: m || (S && S.m) || 'water', tx: HOME.x, ty: HOME.y, drag: false, rel: false, t: 0, meas: null, tt: 0 }; build(S.m); }
    reset('water');
    function measure() {
      var xs = cloud.od.map(function (p) { return p.x; }).sort(function (a, b) { return a - b; });
      if (!xs.length) return null;
      var a = xs[Math.floor(xs.length * .05)], b = xs[Math.min(xs.length - 1, Math.floor(xs.length * .95))];
      return { a: a, b: b, w: Math.round((b - a) / CELL * 2) / 2 };
    }
    function toolTip() { return { x: S.tx - 2, y: S.ty + 60 }; }
    var core = {
      reset: function () { reset('water'); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: keep.n }; },
      step: function (dt) {
        S.tt += dt;
        if (S.rel) { S.t += dt; if (!S.meas && S.t >= TM) { S.meas = measure(); var M = MED[S.m];
          say('<b>' + M.name + '</b> · ' + TM + '초 동안 퍼진 폭: 약 <b>' + S.meas.w + '칸</b>' + (S.meas.w >= 8.5 ? ' (통 끝까지 닿음)' : ''));
          if (!keep.seen[S.m]) { keep.seen[S.m] = 1; keep.n++; if (keep.n === 3) say('세 가지를 모두 해 봤어요. 위 기록에서 퍼진 폭을 비교해 봐요.'); } } }
        cloud.step(dt);
      },
      down: function (x, y) {
        for (var k in BT) if (inB(BT[k], x, y)) { if (k !== S.m || S.rel) reset(k); return false; }
        if (!S.rel && Math.hypot(x - S.tx, y - (S.ty + 10)) < 60) { S.drag = true; S.ox = x - S.tx; S.oy = y - S.ty; return true; }
        return false;
      },
      move: function (x, y) { if (!S.drag) return; S.tx = cl(x - S.ox, 60, 1090); S.ty = cl(y - S.oy, 70, 640); },
      up: function () {
        if (!S.drag) return; S.drag = false;
        var p = toolTip();
        if (!S.rel && p.x > X0 + 30 && p.x < X1 - 30 && p.y > Y0 + 30 && p.y < Y1 - 30) {
          S.rel = true; S.t = 0; S.meas = null; S.rx = p.x; S.ry = p.y; cloud.release(p.x, p.y, N, 7);
          say((MED[S.m].tool === 'ink' ? '잉크를 떨어뜨렸어요' : '향 입자를 넣었어요') + ' · <b>' + MED[S.m].name + '</b> 통');
        }
        S.tx = HOME.x; S.ty = HOME.y;
      },
      draw: function (c) {
        var M = MED[S.m];
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        for (var k in BT) btn(c, BT[k], MED[k].name, k === S.m);
        /* 통 */
        c.fillStyle = S.m === 'water' ? 'rgba(60,140,220,.28)' : (S.m === 'air' ? 'rgba(150,170,190,.10)' : '#05070b'); c.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
        c.strokeStyle = 'rgba(255,255,255,.06)'; c.lineWidth = 1; for (var gx = X0 + CELL; gx < X1; gx += CELL) { c.beginPath(); c.moveTo(gx, Y0); c.lineTo(gx, Y1); c.stroke(); }
        for (var i = 0; i < 10; i++) txt(c, String(i + 1), X0 + CELL * (i + .5), Y1 + 30, 'rgba(255,255,255,.45)', 16, 'center', 700);
        txt(c, '칸', X1 + 14, Y1 + 30, 'rgba(255,255,255,.45)', 16, 'left', 700);
        if (S.m === 'water') { c.fillStyle = M.col; liqP.forEach(function (p) { var x = p.hx + Math.sin(S.tt * 7 + p.p) * 3.2, y = p.hy + Math.cos(S.tt * 6 + p.q) * 3.2; c.globalAlpha = .55; c.beginPath(); c.arc(x, y, M.ra, 0, TAU); c.fill(); }); c.globalAlpha = 1; }
        cloud.draw(c, { air: S.m === 'air', col: ['#e7b8ff', '#8a3fd1'] });
        c.strokeStyle = 'rgba(220,235,255,.85)'; c.lineWidth = 6; c.strokeRect(X0 - 3, Y0 - 3, X1 - X0 + 6, Y1 - Y0 + 6);
        if (S.m === 'vac' && !S.rel) txt(c, '공기를 모두 뺀 통 · 부딪힐 입자가 없어요', (X0 + X1) / 2, (Y0 + Y1) / 2, 'rgba(255,255,255,.5)', 22, 'center', 700);
        /* 측정 */
        if (S.meas) { var m = S.meas, yy = Y1 - 22; c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.setLineDash([8, 6]); c.beginPath(); c.moveTo(m.a, Y0 + 6); c.lineTo(m.a, Y1 - 6); c.moveTo(m.b, Y0 + 6); c.lineTo(m.b, Y1 - 6); c.stroke(); c.setLineDash([]);
          arrow(c, (m.a + m.b) / 2, yy, m.a + 2, yy, '#ffd60a', 3); arrow(c, (m.a + m.b) / 2, yy, m.b - 2, yy, '#ffd60a', 3); tagBox(c, TM + '초 뒤 퍼진 폭 약 ' + m.w + '칸', cl((m.a + m.b) / 2, X0 + 150, X1 - 150), yy - 24, '#ffd60a', 20); }
        /* 도구 */
        var tx = S.tx, ty = S.ty;
        c.save(); c.translate(tx, ty);
        if (M.tool === 'ink') {
          c.fillStyle = '#2b2b30'; rr(c, -14, -64, 28, 42, 10); c.fill();
          var gg = c.createLinearGradient(-8, 0, 8, 0); gg.addColorStop(0, 'rgba(200,220,240,.55)'); gg.addColorStop(.5, 'rgba(240,248,255,.9)'); gg.addColorStop(1, 'rgba(190,210,230,.55)'); c.fillStyle = gg; rr(c, -8, -24, 16, 70, 6); c.fill();
          c.fillStyle = '#7b2fc2'; rr(c, -5, 0, 10, 40, 4); c.fill(); c.beginPath(); c.moveTo(-5, 40); c.lineTo(5, 40); c.lineTo(1, 60); c.lineTo(-1, 60); c.closePath(); c.fill();
          if (!S.rel) { c.fillStyle = '#7b2fc2'; c.beginPath(); c.ellipse(0, 66, 3.5, 5, 0, 0, TAU); c.fill(); }
        } else {
          var vg = c.createLinearGradient(-26, 0, 26, 0); vg.addColorStop(0, 'rgba(200,170,235,.6)'); vg.addColorStop(.5, 'rgba(240,228,255,.9)'); vg.addColorStop(1, 'rgba(170,135,215,.6)'); c.fillStyle = vg; rr(c, -26, -10, 52, 64, 12); c.fill();
          c.fillStyle = 'rgba(160,100,220,.6)'; rr(c, -20, 20, 40, 30, 8); c.fill(); c.fillStyle = '#c9a86a'; rr(c, -10, -24, 20, 16, 4); c.fill();
          txt(c, '뚜껑 열린 향 병', 0, 80, '#e5d4ff', 15, 'center', 700);
        }
        c.restore();
        if (!S.rel && !S.drag) tagBox(c, '끌어서 통 안에 놓아요', HOME.x, HOME.y + 128, '#e5d4ff', 17);
        /* 상태 */
        rr(c, 830, 24, 270, 62, 14); c.fillStyle = 'rgba(10,12,18,.8)'; c.fill();
        txt(c, S.rel ? '넣고 ' + Math.min(99, Math.floor(S.t)) + '초' : '아직 넣지 않았어요', 965, 64, '#fff', 22, 'center', 800);
        txt(c, (S.m === 'water' ? '물 입자' : (S.m === 'air' ? '공기 입자' : '공기를 뺀 통')) + ' · 보라 = ' + (M.tool === 'ink' ? '잉크 입자' : '향 입자') + ' · 크기 과장', X0, Y1 + 64, 'rgba(255,255,255,.6)', 17, 'left', 600);
        txt(c, '시간은 빠르게, 빠르기 차이는 실제보다 작게 줄였어요', X1, Y1 + 64, 'rgba(255,255,255,.6)', 17, 'right', 600);
        if (S.m === 'water') txt(c, '잉크가 가라앉는 흐름은 빼고 퍼지는 것만 보여 줘요', X0, Y1 + 90, 'rgba(255,255,255,.5)', 16, 'left', 600);
      }
    };
    return core;
  }

  window.ST2 = { createPopcorn: createPopcorn, createMedia: createMedia, makeCloud: makeCloud, student: student, bucket: bucket, ball: ball };
})();
