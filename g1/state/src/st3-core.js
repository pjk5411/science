/* 물질의 상태 변화 3차시 「세 가지 상태」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   ST3.createPour : 용기 옮기기 — 얼음·물·공기·소금 가루를 끌어다 컵·긴 통·넓은 그릇에 놓고 모양·부피 보기
   ST3.createLens : 입자 렌즈 — 돋보기를 얼음·물·풍선 속 공기에 끌어다 놓으면 입자 모형(입자 36개)이 나옴
   ST3.createDraw : 입자 모형 그리기 — 빈 용기 세 칸에 같은 입자 12개씩 놓고 [확인] 뒤에 판정
   ST3.stateCloud : 한 상태의 입자 모형 (개념·정리 장면도 같이 씀)
   과학 약속
   - 세 상태 모두 같은 종류 입자 36개, 같은 크기·색으로 그린다(수·크기·종류 보존). 달라지는 것은 입자 사이 거리·배열·움직임.
   - 고체: 서로 매우 가깝고 규칙적으로 늘어선 채 제자리에서 떨림. 액체: 가깝지만 불규칙하고 이웃과 자리를 바꾸며 미끄러짐.
     기체: 서로 매우 멀고 불규칙하며 용기 안을 자유롭게 곧게 날다 부딪히면 방향이 바뀜(용기 전체에 퍼짐).
   - 세 상태 모두 같은 온도의 모형이라 입자의 평균 빠르기는 같게 그렸다(상태의 차이는 「움직일 수 있는 범위」).
   - 입자 크기·기체의 듬성한 정도는 과장(화면에 밝힘). 분자라는 말은 쓰지 않는다.
   - 용기 옮기기: 모눈 칸 하나가 부피 1칸. 얼음 4칸, 물 12칸. 기체는 용기 전체(용기마다 칸 수가 다름).
     소금 가루: 쌓인 모양은 달라져도 알갱이 하나는 고체(모양·부피 그대로).
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 22; c.fillStyle = bg || 'rgba(12,14,20,.85)'; rr(c, x - w / 2, y - px * 1.05, w, px * 1.55, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); }
  function ball(c, x, y, r, fill, edge) { var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .15, x, y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(.35, fill); g.addColorStop(1, edge); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
  var PCOL = ['#6fc0ff', '#1f5fa8'];             /* 입자 색: 세 상태 모두 같음 */
  var N = 36, RP = 13, SV = 90;                  /* 입자 36개 · 반지름 13 · 한 방향 빠르기(px/초) */

  /* ---------- 한 상태의 입자 모형 ----------
     o: {x0,y0,x1,y1}  (용기 안쪽 · 위에서 아래로 중력 방향)  kind: 'solid' | 'liquid' | 'gas' */
  function stateCloud(o, kind) {
    var S = { o: o, kind: kind, P: [], trail: null, tt: 0 };
    var cw = o.x1 - o.x0, chh = o.y1 - o.y0, i, j, sp = 40, P = S.P;
    function mk(x, y) { return { x: x, y: y, vx: gauss() * SV, vy: gauss() * SV, hx: x, hy: y }; }
    if (kind === 'solid') {                         /* 6×6 규칙 배열 · 바닥 가운데 */
      var w6 = sp * 5, bx = (o.x0 + o.x1) / 2 - w6 / 2, by = o.y1 - RP - 14 - w6;
      for (j = 0; j < 6; j++) for (i = 0; i < 6; i++) P.push(mk(bx + i * sp, by + j * sp));
    } else if (kind === 'liquid') {                 /* 같은 입자 36개가 바닥 쪽에 불규칙하게 */
      var area = N * sp * sp * 1.3, hh = Math.min(chh, area / cw);
      S.top = o.y1 - hh;
      var cols = Math.floor(cw / (sp * 1.05)), k = 0;
      for (j = 0; k < N; j++) for (i = 0; i < cols && k < N; i++, k++) P.push(mk(o.x0 + RP + 6 + (i + (j % 2) * .5) * (cw - 2 * RP - 12) / (cols - .5) + gauss() * 4, o.y1 - RP - 6 - j * (hh - 2 * RP) / Math.max(1, Math.ceil(N / cols) - 1) + gauss() * 4));
    } else {                                        /* 용기 전체에 듬성하게 */
      for (i = 0; i < N; i++) {
        var tries = 0, x, y, ok;
        do { x = o.x0 + RP + Math.random() * (cw - 2 * RP); y = o.y0 + RP + Math.random() * (chh - 2 * RP); ok = true; for (j = 0; j < P.length; j++) if (Math.hypot(P[j].x - x, P[j].y - y) < 2.4 * RP) { ok = false; break; } } while (!ok && ++tries < 60);
        P.push(mk(x, y));
      }
    }
    S.track = function () { S.trail = { p: P[14], pts: [] }; };
    S.step = function (dt) {
      var n = Math.max(1, Math.ceil(dt / (1 / 120))), h = dt / n, s, a, b, d, f, dx, dy;
      for (s = 0; s < n; s++) {
        if (kind === 'solid') {
          for (a = 0; a < P.length; a++) { var p = P[a]; p.vx += (-1000 * (p.x - p.hx) - 2.5 * p.vx) * h + Math.sqrt(2 * 2.5 * SV * SV * h) * gauss(); p.vy += (-1000 * (p.y - p.hy) - 2.5 * p.vy) * h + Math.sqrt(2 * 2.5 * SV * SV * h) * gauss(); p.x += p.vx * h; p.y += p.vy * h; }
        } else if (kind === 'liquid') {
          var F = P.map(function () { return [0, 0]; });
          for (a = 0; a < P.length; a++) for (b = a + 1; b < P.length; b++) { dx = P[b].x - P[a].x; dy = P[b].y - P[a].y; d = Math.hypot(dx, dy); if (d < 36 && d > 1e-4) { f = 900 * (36 - d) / d; F[a][0] -= f * dx; F[a][1] -= f * dy; F[b][0] += f * dx; F[b][1] += f * dy; } }
          for (a = 0; a < P.length; a++) { var q = P[a]; q.vx += (F[a][0] - 6 * q.vx) * h + Math.sqrt(2 * 6 * SV * SV * h) * gauss(); q.vy += (F[a][1] - 6 * q.vy) * h + Math.sqrt(2 * 6 * SV * SV * h) * gauss(); q.x += q.vx * h; q.y += q.vy * h;
            if (q.x < o.x0 + RP) { q.x = o.x0 + RP; q.vx = Math.abs(q.vx); } if (q.x > o.x1 - RP) { q.x = o.x1 - RP; q.vx = -Math.abs(q.vx); }
            if (q.y < S.top + RP) { q.y = S.top + RP; q.vy = Math.abs(q.vy); } if (q.y > o.y1 - RP) { q.y = o.y1 - RP; q.vy = -Math.abs(q.vy); } }
        } else {
          for (a = 0; a < P.length; a++) { var g = P[a]; g.x += g.vx * h; g.y += g.vy * h;
            if (g.x < o.x0 + RP) { g.x = o.x0 + RP; g.vx = Math.abs(g.vx); } if (g.x > o.x1 - RP) { g.x = o.x1 - RP; g.vx = -Math.abs(g.vx); }
            if (g.y < o.y0 + RP) { g.y = o.y0 + RP; g.vy = Math.abs(g.vy); } if (g.y > o.y1 - RP) { g.y = o.y1 - RP; g.vy = -Math.abs(g.vy); } }
          for (a = 0; a < P.length; a++) for (b = a + 1; b < P.length; b++) { dx = P[b].x - P[a].x; dy = P[b].y - P[a].y; d = Math.hypot(dx, dy);
            if (d < 2 * RP && d > 1e-4) { var nx = dx / d, ny = dy / d, rv = (P[b].vx - P[a].vx) * nx + (P[b].vy - P[a].vy) * ny;
              if (rv < 0) { P[a].vx += rv * nx; P[a].vy += rv * ny; P[b].vx -= rv * nx; P[b].vy -= rv * ny; }
              var ov = (2 * RP - d) / 2; P[a].x -= nx * ov; P[a].y -= ny * ov; P[b].x += nx * ov; P[b].y += ny * ov; } }
        }
      }
      if (S.trail) { S.trail.pts.push([S.trail.p.x, S.trail.p.y]); if (S.trail.pts.length > 110) S.trail.pts.shift(); }
    };
    S.draw = function (c, opt) {
      opt = opt || {};
      var i;
      if (S.trail) { c.strokeStyle = 'rgba(255,214,10,.9)'; c.lineWidth = 4; c.lineJoin = 'round'; c.beginPath(); S.trail.pts.forEach(function (q, k) { if (k) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); }); c.stroke(); }
      for (i = 0; i < P.length; i++) ball(c, P[i].x, P[i].y, opt.r || RP, opt.col ? opt.col[0] : PCOL[0], opt.col ? opt.col[1] : PCOL[1]);
      if (S.trail) { c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.beginPath(); c.arc(S.trail.p.x, S.trail.p.y, RP + 4, 0, TAU); c.stroke(); }
    };
    return S;
  }

  /* =====================================================================
     입자 렌즈 : 돋보기를 얼음 · 물 · 풍선 속 공기 위로 끌어다 놓기
     ===================================================================== */
  function createLens() {
    var W = 1120, H = 760;
    var OBJ = [
      { k: 'solid', name: '얼음', x: 30, y: 66, w: 360, h: 190 },
      { k: 'liquid', name: '물', x: 30, y: 266, w: 360, h: 190 },
      { k: 'gas', name: '풍선 속 공기', x: 30, y: 466, w: 360, h: 190 }
    ];
    var BOX = { x0: 470, y0: 110, x1: 1090, y1: 666 };
    var HOME = { x: 130, y: 700 };
    var INFO = {
      solid: ['고체 · 얼음', '이웃과 거리: 매우 가까워요', '배열: 규칙적이에요', '움직임: 제자리에서 떨려요'],
      liquid: ['액체 · 물', '이웃과 거리: 가까워요(고체보다 조금 느슨)', '배열: 불규칙해요', '움직임: 이웃과 자리를 바꾸며 미끄러져요'],
      gas: ['기체 · 공기', '이웃과 거리: 매우 멀어요', '배열: 매우 불규칙해요', '움직임: 용기 안을 자유롭게 날아다녀요']
    };
    var S, M = {}, logs = [], seen = {}, nseen = 0, T = 0;
    function reset() { S = { lx: HOME.x, ly: HOME.y, drag: false, on: null, show: null, t: 0 }; }
    reset();
    function build(k) { M[k] = stateCloud(BOX, k); M[k].track(); }
    function inObj(x, y) { for (var i = 0; i < OBJ.length; i++) { var o = OBJ[i]; if (x > o.x - 20 && x < o.x + o.w + 20 && y > o.y - 20 && y < o.y + o.h + 20) return o; } return null; }
    function art(c, o, t) {
      var cx = o.x + o.w / 2 + 40, cy = o.y + o.h / 2 + 16;
      c.save(); rr(c, o.x, o.y, o.w, o.h, 16); c.clip();
      var g = c.createLinearGradient(0, o.y, 0, o.y + o.h); g.addColorStop(0, '#16202e'); g.addColorStop(1, '#0e1520'); c.fillStyle = g; c.fillRect(o.x, o.y, o.w, o.h);
      if (o.k === 'solid') {
        c.fillStyle = '#2a3340'; rr(c, cx - 130, cy + 50, 260, 24, 8); c.fill();
        c.fillStyle = 'rgba(190,230,250,.75)'; rr(c, cx - 62, cy - 56, 124, 110, 12); c.fill();
        c.fillStyle = 'rgba(255,255,255,.55)'; rr(c, cx - 50, cy - 46, 30, 86, 8); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 3; rr(c, cx - 62, cy - 56, 124, 110, 12); c.stroke();
        c.fillStyle = 'rgba(190,230,250,.5)'; c.beginPath(); c.ellipse(cx + 80, cy + 64, 12, 6, 0, 0, TAU); c.fill();
      } else if (o.k === 'liquid') {
        c.fillStyle = 'rgba(210,230,245,.18)'; c.beginPath(); c.moveTo(cx - 70, cy - 66); c.lineTo(cx + 70, cy - 66); c.lineTo(cx + 54, cy + 66); c.lineTo(cx - 54, cy + 66); c.closePath(); c.fill();
        c.fillStyle = 'rgba(70,150,230,.8)'; c.beginPath(); c.moveTo(cx - 64, cy - 28); c.quadraticCurveTo(cx, cy - 28 + 5 * Math.sin(t * 2), cx + 64, cy - 28); c.lineTo(cx + 54, cy + 64); c.lineTo(cx - 54, cy + 64); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 4; c.beginPath(); c.moveTo(cx - 70, cy - 66); c.lineTo(cx - 54, cy + 66); c.lineTo(cx + 54, cy + 66); c.lineTo(cx + 70, cy - 66); c.stroke();
      } else {
        var s = 1 + .03 * Math.sin(t * 2);
        c.fillStyle = 'rgba(255,120,150,.88)'; c.beginPath(); c.ellipse(cx, cy - 8, 70 * s, 82 * s, 0, 0, TAU); c.fill();
        c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(cx - 24, cy - 36, 14, 24, .5, 0, TAU); c.fill();
        c.fillStyle = 'rgba(255,120,150,.88)'; c.beginPath(); c.moveTo(cx - 8, cy + 72); c.lineTo(cx + 8, cy + 72); c.lineTo(cx, cy + 82); c.fill();
        c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(cx, cy + 82); c.quadraticCurveTo(cx - 14, cy + 106, cx + 4, cy + 128); c.stroke();
      }
      c.restore();
      c.strokeStyle = S.show === o.k ? '#ffd60a' : 'rgba(255,255,255,.28)'; c.lineWidth = S.show === o.k ? 5 : 2; rr(c, o.x, o.y, o.w, o.h, 16); c.stroke();
      tagBox(c, o.name, o.x + 16 + (o.name.length * 11 + 14), o.y + 34, '#f5f5f7', 24);
    }
    function glass(c, x, y, big) {
      var r = big ? 34 : 30;
      c.save(); c.translate(x, y);
      c.strokeStyle = '#8b6a3e'; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.moveTo(r * .7, r * .7); c.lineTo(r * 1.9, r * 1.9); c.stroke();
      c.fillStyle = 'rgba(190,225,250,.28)'; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill();
      c.strokeStyle = '#d6dbe3'; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; c.beginPath(); c.arc(0, 0, r - 9, 3.6, 4.6); c.stroke();
      c.restore();
    }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: nseen }; },
      step: function (dt) { T += dt; S.t += dt; if (S.show && M[S.show]) M[S.show].step(dt); },
      down: function (x, y) { if (Math.hypot(x - S.lx, y - S.ly) < 70) { S.drag = true; S.ox = x - S.lx; S.oy = y - S.ly; return true; } return false; },
      move: function (x, y) { if (!S.drag) return; S.lx = cl(x - S.ox, 20, W - 20); S.ly = cl(y - S.oy, 40, H - 10); },
      up: function () {
        if (!S.drag) return; S.drag = false;
        var o = inObj(S.lx, S.ly);
        if (o) {
          S.on = o; S.lx = o.x + o.w - 70; S.ly = o.y + o.h - 60;
          if (S.show !== o.k) { S.show = o.k; build(o.k); S.t = 0;
            var I = INFO[o.k]; logs.push('<b>' + I[0] + '</b> 속 입자 · ' + I[1].split(': ')[1] + ' · ' + I[2].split(': ')[1] + ' · ' + I[3].split(': ')[1]);
            if (!seen[o.k]) { seen[o.k] = 1; nseen++; if (nseen === 3) logs.push('세 가지를 모두 들여다봤어요. 달라진 것(거리·배열·움직임)과 그대로인 것(입자의 수·크기)을 비교해 봐요.'); } }
        } else { S.lx = HOME.x; S.ly = HOME.y; }
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        OBJ.forEach(function (o) { art(c, o, T); });
        /* 입자 모형 칸 */
        var b = BOX;
        c.fillStyle = 'rgba(150,170,190,.07)'; rr(c, b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0, 14); c.fill();
        c.strokeStyle = 'rgba(220,235,255,.85)'; c.lineWidth = 6; c.beginPath(); c.moveTo(b.x0, b.y0 - 8); c.lineTo(b.x0, b.y1); c.lineTo(b.x1, b.y1); c.lineTo(b.x1, b.y0 - 8); c.stroke();
        if (!S.show) txt(c, '입자 모형 (보이지 않는 입자를 크게 그림)', (b.x0 + b.x1) / 2, 80, '#c8d2dc', 22, 'center', 800);
        if (!S.show) {
          txt(c, '돋보기를 왼쪽 그림에 놓아요', (b.x0 + b.x1) / 2, 380, 'rgba(255,255,255,.8)', 28, 'center', 800);
          txt(c, '그 안의 입자를 들여다봐요', (b.x0 + b.x1) / 2, 424, 'rgba(255,255,255,.6)', 22, 'center', 700);
        } else {
          var m = M[S.show];
          if (S.show === 'liquid') { c.fillStyle = 'rgba(70,150,230,.18)'; c.fillRect(b.x0, m.top, b.x1 - b.x0, b.y1 - m.top); }
          m.draw(c);
          var I = INFO[S.show];
          tagBox(c, I[0] + ' · 입자 36개', (b.x0 + b.x1) / 2, 92, '#ffd60a', 24);
          if (S.t > .5) { txt(c, '노란 선: 입자 하나가 지나간 길', b.x1 - 10, 712, 'rgba(255,255,255,.65)', 18, 'right', 700); }
        }
        txt(c, '입자 크기·기체의 듬성함은 과장', b.x1, 738, 'rgba(255,255,255,.5)', 16, 'right', 600);
        glass(c, S.lx - 18, S.ly - 18, true);
        if (!S.show && !S.drag) tagBox(c, '돋보기', HOME.x - 10, HOME.y - 56, '#fff', 20);
      }
    };
    return core;
  }

  /* =====================================================================
     용기 옮기기 : 얼음 · 물 · 공기 · 소금 가루를 컵 · 긴 통 · 넓은 그릇에
     ===================================================================== */
  function createPour() {
    var W = 1120, H = 760, CELL = 30, BASE = 704;
    var CON = [
      { id: 'cup', name: '컵', cw: 4, ch: 6, cx: 170 },
      { id: 'tall', name: '긴 통', cw: 3, ch: 9, cx: 430 },
      { id: 'bowl', name: '넓은 그릇', cw: 7, ch: 4, cx: 800 }
    ];
    CON.forEach(function (k) { k.cap = k.cw * k.ch; k.x = k.cx - k.cw * CELL / 2; k.y = BASE - k.ch * CELL; k.w = k.cw * CELL; k.h = k.ch * CELL; });
    var IT = [
      { id: 'ice', name: '얼음', home: { x: 100, y: 124 } },
      { id: 'water', name: '물', home: { x: 290, y: 124 } },
      { id: 'air', name: '공기', home: { x: 480, y: 124 } },
      { id: 'salt', name: '소금 가루', home: { x: 670, y: 124 } }
    ];
    var S, logs = [], seen = {}, nseen = 0, ndrop = 0, T = 0;
    function reset() { S = { fill: [null, null, null], at: [0, 0, 0], drag: null, dx: 0, dy: 0, ox: 0, oy: 0 }; }
    reset();
    function sh(id) { return { ice: '고체', water: '액체', air: '기체', salt: '고체(알갱이)' }[id]; }
    function result(it, k) {
      var h = it === 'water' ? 12 / k.cw : 0;
      if (it === 'ice') return '<b>얼음</b> → ' + k.name + ': 모양은 <b>그대로</b>(가로 2칸·세로 2칸), 부피도 <b>4칸 그대로</b>예요. → 고체';
      if (it === 'water') return '<b>물</b> → ' + k.name + ': 모양이 <b>용기를 따라</b> 바뀌었어요(높이 ' + (h) + '칸). 그래도 부피는 <b>12칸 그대로</b>예요. → 액체';
      if (it === 'air') return '<b>공기</b> → ' + k.name + ': 용기를 <b>가득</b> 채웠어요. 모양도 부피(' + k.cap + '칸)도 용기에 따라 달라져요. → 기체';
      return '<b>소금 가루</b> → ' + k.name + ': 쌓인 모양은 담는 곳에 따라 달라 보여도, <b>알갱이 하나하나는 모양·부피가 그대로</b>예요. → 고체';
    }
    function itemPos(i) { return IT[i].home; }
    function itemAt(x, y) { for (var i = 0; i < IT.length; i++) { var p = itemPos(i); if (x > p.x - 80 && x < p.x + 80 && y > p.y - 56 && y < p.y + 56) return i; } return -1; }
    function conAt(x, y) { for (var i = 0; i < CON.length; i++) { var k = CON[i]; if (x > k.x - 50 && x < k.x + k.w + 50 && y > k.y - 70 && y < BASE + 30) return i; } return -1; }
    function icon(c, id, x, y, sc) {
      c.save(); c.translate(x, y); c.scale(sc || 1, sc || 1);
      if (id === 'ice') { c.fillStyle = 'rgba(190,230,250,.85)'; rr(c, -26, -26, 52, 52, 8); c.fill(); c.fillStyle = 'rgba(255,255,255,.6)'; rr(c, -20, -20, 12, 38, 5); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2.5; rr(c, -26, -26, 52, 52, 8); c.stroke(); }
      if (id === 'water') { c.fillStyle = 'rgba(70,150,230,.9)'; c.beginPath(); c.moveTo(0, -32); c.bezierCurveTo(26, -2, 26, 26, 0, 28); c.bezierCurveTo(-26, 26, -26, -2, 0, -32); c.fill(); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-8, 6, 5, 11, .3, 0, TAU); c.fill(); }
      if (id === 'air') { c.fillStyle = 'rgba(255,120,150,.9)'; c.beginPath(); c.ellipse(0, -6, 26, 32, 0, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(-9, -16, 5, 10, .4, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 26); c.quadraticCurveTo(-8, 40, 2, 48); c.stroke(); }
      if (id === 'salt') { c.fillStyle = '#e9edf3'; c.beginPath(); c.moveTo(-34, 28); c.quadraticCurveTo(-18, -20, 0, -26); c.quadraticCurveTo(18, -20, 34, 28); c.closePath(); c.fill(); for (var q = 0; q < 14; q++) { c.fillStyle = q % 2 ? '#fff' : '#cfd6e0'; c.fillRect(-26 + (q * 17) % 52, 6 + (q * 7) % 20 - (q % 3) * 4, 5, 5); } }
      c.restore();
    }
    function glassBox(c, k) {
      c.fillStyle = 'rgba(210,230,245,.08)'; c.fillRect(k.x, k.y, k.w, k.h);
      c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 1;
      for (var i = 1; i < k.cw; i++) { c.beginPath(); c.moveTo(k.x + i * CELL, k.y); c.lineTo(k.x + i * CELL, BASE); c.stroke(); }
      for (var j = 1; j < k.ch; j++) { c.beginPath(); c.moveTo(k.x, BASE - j * CELL); c.lineTo(k.x + k.w, BASE - j * CELL); c.stroke(); }
    }
    function content(c, k, i) {
      var it = S.fill[i]; if (!it) return; var u = Math.min(1, S.at[i] / .8);
      if (it === 'ice') { var x = k.x + k.w / 2 - CELL, y = BASE - 2 * CELL * u; c.fillStyle = 'rgba(190,230,250,.85)'; rr(c, x, y, 2 * CELL, 2 * CELL, 6); c.fill(); c.fillStyle = 'rgba(255,255,255,.5)'; rr(c, x + 6, y + 6, 10, 2 * CELL - 14, 4); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; rr(c, x, y, 2 * CELL, 2 * CELL, 6); c.stroke(); }
      if (it === 'water') { var hh = 12 / k.cw * CELL * u; c.fillStyle = 'rgba(70,150,230,.78)'; c.fillRect(k.x + 2, BASE - hh, k.w - 4, hh); c.fillStyle = 'rgba(190,225,255,.8)'; c.fillRect(k.x + 2, BASE - hh, k.w - 4, 4); }
      if (it === 'air') { c.fillStyle = 'rgba(255,150,175,.2)'; c.fillRect(k.x + 2, k.y + (1 - u) * k.h, k.w - 4, k.h * u); c.fillStyle = 'rgba(255,170,190,.6)'; for (var q = 0; q < 14 * u; q++) { c.beginPath(); c.arc(k.x + 14 + ((q * 53) % (k.w - 28)), k.y + 14 + ((q * 37 + Math.sin(T * 1.5 + q) * 6) % (k.h - 28)), 4, 0, TAU); c.fill(); } }
      if (it === 'salt') {
        /* 쌓인 모양: 좁은 곳은 높고 뾰족하게, 넓은 곳은 낮고 퍼지게 (부피 12칸 분량의 모양 예시) */
        var pw = Math.min(k.w - 10, 150 + k.w * .2), ph = Math.min(k.h - 10, 12 * CELL * CELL / pw * 1.15) * u;
        c.fillStyle = '#e9edf3'; c.beginPath(); c.moveTo(k.x + k.w / 2 - pw / 2, BASE); c.quadraticCurveTo(k.x + k.w / 2 - pw / 4, BASE - ph, k.x + k.w / 2, BASE - ph); c.quadraticCurveTo(k.x + k.w / 2 + pw / 4, BASE - ph, k.x + k.w / 2 + pw / 2, BASE); c.closePath(); c.fill();
        for (var z = 0; z < 36; z++) { c.fillStyle = z % 2 ? '#fff' : '#c4ccd8'; c.fillRect(k.x + k.w / 2 - pw / 2 + 8 + ((Math.abs(Math.sin(z*12.9898+4.1)*43758.5453)%1)*(pw - 20)), BASE - 8 - (((Math.abs(Math.sin(z*78.233+1.3)*24634.6345)%1)*Math.max(10, ph - 14))), 4, 4); }
        if (S.at[i] > .8) { c.fillStyle = 'rgba(12,14,20,.9)'; rr(c, k.x + k.w / 2 - 74, k.y - 130, 148, 104, 12); c.fill(); c.strokeStyle = '#ffd60a'; c.lineWidth = 2; rr(c, k.x + k.w / 2 - 74, k.y - 130, 148, 104, 12); c.stroke(); c.fillStyle = '#fff'; c.save(); c.translate(k.x + k.w / 2, k.y - 90); c.rotate(.3); c.fillRect(-20, -20, 40, 40); c.fillStyle = '#c4ccd8'; c.fillRect(-20, 6, 40, 14); c.restore(); txt(c, '알갱이 하나', k.x + k.w / 2, k.y - 44, '#ffd60a', 17, 'center', 800); }
      }
    }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: nseen, m: ndrop }; },
      step: function (dt) { T += dt; for (var i = 0; i < 3; i++) if (S.fill[i]) S.at[i] += dt; },
      down: function (x, y) { var i = itemAt(x, y); if (i < 0) return false; S.drag = i; S.dx = x; S.dy = y; return true; },
      move: function (x, y) { if (S.drag === null) return; S.dx = x; S.dy = y; },
      up: function () {
        if (S.drag === null) return; var it = IT[S.drag].id, k = conAt(S.dx, S.dy); S.drag = null;
        if (k < 0) return;
        S.fill[k] = it; S.at[k] = 0; ndrop++;
        logs.push(result(it, CON[k]));
        if (!seen[it]) { seen[it] = 1; nseen++; if (nseen === 4) logs.push('네 가지를 모두 해 봤어요. 위 기록에서 모양과 부피가 어떻게 되었는지 비교해 봐요.'); }
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        txt(c, '아래 용기로 끌어다 놓아요', 20, 34, '#c8d2dc', 22, 'left', 800);
        IT.forEach(function (it, i) { var p = it.home, on = S.drag === i;
          c.fillStyle = on ? 'rgba(255,214,10,.14)' : 'rgba(255,255,255,.07)'; rr(c, p.x - 85, p.y - 62, 170, 124, 16); c.fill(); c.strokeStyle = on ? '#ffd60a' : 'rgba(255,255,255,.3)'; c.lineWidth = 2; rr(c, p.x - 85, p.y - 62, 170, 124, 16); c.stroke();
          icon(c, it.id, p.x, p.y - 8, 1); txt(c, it.name, p.x, p.y + 50, '#fff', 26, 'center', 800); });
        CON.forEach(function (k, i) { glassBox(c, k); content(c, k, i);
          c.strokeStyle = 'rgba(235,245,255,.9)'; c.lineWidth = 6; c.lineJoin = 'round'; c.beginPath(); c.moveTo(k.x, k.y - 6); c.lineTo(k.x, BASE); c.lineTo(k.x + k.w, BASE); c.lineTo(k.x + k.w, k.y - 6); c.stroke();
          txt(c, k.name, k.x + k.w / 2, BASE + 40, '#f5f5f7', 28, 'center', 800); });
        txt(c, '모눈 한 칸 = 부피 1칸', W - 20, 34, 'rgba(255,255,255,.65)', 20, 'right', 700);
        if (S.drag !== null) { icon(c, IT[S.drag].id, S.dx, S.dy, 1.15); var k = conAt(S.dx, S.dy); if (k >= 0) { var q = CON[k]; c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.setLineDash([10, 8]); rr(c, q.x - 10, q.y - 16, q.w + 20, q.h + 24, 10); c.stroke(); c.setLineDash([]); } }
      }
    };
    return core;
  }

  /* =====================================================================
     입자 모형 그리기 : 빈 용기 세 개에 같은 입자 12개씩 끌어다 놓기 → [확인] 뒤에 판정
     ===================================================================== */
  function createDraw() {
    var W = 1120, H = 760, D = 30, NP = 12;
    var CT = [
      { k: 'solid', name: '고체', x: 40, y: 176, w: 320, h: 400 },
      { k: 'liquid', name: '액체', x: 400, y: 176, w: 320, h: 400 },
      { k: 'gas', name: '기체', x: 760, y: 176, w: 320, h: 400 }
    ];
    var OK = { x: 380, y: 646, w: 360, h: 74 };
    var S, logs = [], T = 0, tried = 0, good = {};
    function reset() { S = { P: [[], [], []], drag: null, res: [null, null, null], done: false }; }
    reset();
    function ctOf(x, y) { for (var i = 0; i < 3; i++) { var c = CT[i]; if (x > c.x - 6 && x < c.x + c.w + 6 && y > c.y - 6 && y < c.y + c.h + 6) return i; } return -1; }
    function fit(i, p) { var c = CT[i], r = D / 2; p.x = cl(p.x, c.x + r + 3, c.x + c.w - r - 3); p.y = cl(p.y, c.y + r + 3, c.y + c.h - r - 3);
      for (var n = 0; n < 6; n++) S.P[i].forEach(function (q) { if (q === p) return; var dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy); if (d < D) { if (d < 1e-3) { dx = 1; dy = 0; d = 1; } p.x = q.x + dx / d * D; p.y = q.y + dy / d * D; p.x = cl(p.x, c.x + r + 3, c.x + c.w - r - 3); p.y = cl(p.y, c.y + r + 3, c.y + c.h - r - 3); } }); }
    function judge(i) {
      var P = S.P[i], nn = P.map(function (a, ia) { var d = 1e9; P.forEach(function (b, ib) { if (ia !== ib) d = Math.min(d, Math.hypot(a.x - b.x, a.y - b.y)); }); return d; });
      var m = nn.reduce(function (a, b) { return a + b; }, 0) / NP, sd = Math.sqrt(nn.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / NP), mx = Math.max.apply(null, nn);
      var k = CT[i].k;
      if (k === 'solid') { if (m > 38 || mx > 46) return [false, '입자 사이가 너무 멀어요. 고체는 입자가 서로 <b>매우 가까워요</b>.']; if (sd > 3.2) return [false, '배열이 흐트러졌어요. 고체는 입자가 <b>규칙적으로</b> 줄지어 있어요.']; return [true, '서로 매우 가깝고 규칙적으로 늘어섰어요.']; }
      if (k === 'liquid') { if (mx > 50 || m > 42) return [false, '입자가 너무 떨어져 있어요. 액체는 입자가 <b>비교적 가까워요</b>.']; if (sd < 2.6 && m < 34) return [false, '너무 규칙적이에요. 액체는 고체보다 <b>불규칙해요</b>.']; return [true, '가깝지만 고체보다 불규칙해요.']; }
      if (m < 62) return [false, '입자가 너무 가까워요. 기체는 입자 사이가 <b>매우 멀어요</b>.']; return [true, '입자 사이가 매우 멀고 용기 안에 흩어져 있어요.'];
    }
    var core = {
      reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: tried, ok: Object.keys(good).length }; },
      step: function (dt) { T += dt; },
      down: function (x, y) {
        if (x > OK.x && x < OK.x + OK.w && y > OK.y && y < OK.y + OK.h) { core.check(); return false; }
        var i = ctOf(x, y); if (i < 0) return false;
        var P = S.P[i], hit = -1; P.forEach(function (p, n) { if (Math.hypot(p.x - x, p.y - y) < D * .7) hit = n; });
        if (hit >= 0) { S.drag = { i: i, p: P[hit] }; S.res[i] = null; return true; }
        if (P.length >= NP) { logs.push('<b>' + CT[i].name + '</b> 칸에는 입자를 12개까지만 놓아요. 입자를 잡아 옮기거나 칸 밖으로 끌어내 지울 수 있어요.'); return false; }
        var p = { x: x, y: y }; fit(i, p); P.push(p); S.res[i] = null; S.drag = { i: i, p: p }; return true;
      },
      move: function (x, y) { if (!S.drag) return; S.drag.p.x = x; S.drag.p.y = y; S.drag.out = ctOf(x, y) !== S.drag.i; if (!S.drag.out) fit(S.drag.i, S.drag.p); },
      up: function () { if (!S.drag) return; var d = S.drag; S.drag = null; if (d.out) { S.P[d.i] = S.P[d.i].filter(function (q) { return q !== d.p; }); } },
      check: function () {
        var miss = []; for (var i = 0; i < 3; i++) if (S.P[i].length !== NP) miss.push(CT[i].name + ' ' + S.P[i].length + '개');
        if (miss.length) { logs.push('입자를 칸마다 <b>12개씩</b> 모두 놓은 뒤에 확인해요. (' + miss.join(', ') + ')'); return; }
        tried++;
        for (var j = 0; j < 3; j++) { var r = judge(j); S.res[j] = r; if (r[0]) good[CT[j].k] = 1; logs.push((r[0] ? '✅ ' : '❌ ') + '<b>' + CT[j].name + '</b> · ' + r[1]); }
        if (Object.keys(good).length === 3) logs.push('세 가지를 모두 맞게 그렸어요. 입자의 수(12개)와 크기는 그대로, 거리·배열·움직임만 달라졌어요.');
      },
      draw: function (c) {
        c.fillStyle = '#0d1520'; c.fillRect(0, 0, W, H);
        txt(c, '칸마다 같은 입자 12개를 놓아요', W / 2, 44, '#e8eef6', 24, 'center', 800);
        txt(c, '누르면 입자가 생겨요 · 끌어 옮겨요 · 칸 밖으로 끌면 지워져요', W / 2, 80, '#aeb8c6', 18, 'center', 700);
        CT.forEach(function (ct, i) {
          c.fillStyle = 'rgba(150,170,190,.08)'; rr(c, ct.x, ct.y, ct.w, ct.h, 12); c.fill();
          c.strokeStyle = S.res[i] ? (S.res[i][0] ? '#7cf29a' : '#ff8a80') : 'rgba(220,235,255,.85)'; c.lineWidth = 6; c.beginPath(); c.moveTo(ct.x, ct.y - 6); c.lineTo(ct.x, ct.y + ct.h); c.lineTo(ct.x + ct.w, ct.y + ct.h); c.lineTo(ct.x + ct.w, ct.y - 6); c.stroke();
          txt(c, ct.name + (S.res[i] ? (S.res[i][0] ? ' · 맞아요' : ' · 다시 해 봐요') : ''), ct.x + ct.w / 2, ct.y - 22, S.res[i] ? (S.res[i][0] ? '#7cf29a' : '#ff8a80') : '#ffd60a', 26, 'center', 900);
          S.P[i].forEach(function (p) { ball(c, p.x, p.y, D / 2, PCOL[0], PCOL[1]); });
          if (!S.P[i].length) txt(c, '여기를 눌러요', ct.x + ct.w / 2, ct.y + ct.h / 2, 'rgba(255,255,255,.35)', 26, 'center', 700);
          tagBox(c, '입자 ' + S.P[i].length + ' / ' + NP, ct.x + ct.w / 2, ct.y + ct.h + 34, S.P[i].length === NP ? '#7cf29a' : '#fff', 24);
        });
        c.fillStyle = '#0A84FF'; rr(c, OK.x, OK.y, OK.w, OK.h, 18); c.fill(); txt(c, '확인하기', OK.x + OK.w / 2, OK.y + 50, '#fff', 28, 'center', 900);
        txt(c, '입자 크기는 과장했어요 · 12개는 같은 입자예요', W - 20, 748, 'rgba(255,255,255,.5)', 15, 'right', 600);
      }
    };
    return core;
  }

  window.ST3 = { createDraw: createDraw, createPour: createPour, createLens: createLens, stateCloud: stateCloud, ball: ball, PCOL: PCOL, N: N, RP: RP };
})();
