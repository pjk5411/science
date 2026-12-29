/* 힘 단원 「정리 · 오늘 배운 것」 카드마다 들어가는 모션그래픽 (코드로 새로 그림 · 출판사 그림 사용 안 함)
   카드는 누를 때마다 하나씩 나타나고(.st), 나타난 카드 안의 canvas.endc 가 계속 움직인다.
   그림은 모두 472×260. 힘 화살표 머리는 작게(길이 ≈ max(10, 굵기×2.3), 화살표 길이의 42 % 이하). */
(function () {
  'use strict';
  var C = { r: '#FF5A4E', b: '#4DA3FF', g: '#34C759', y: '#FFD60A', w: '#f5f5f7', m: '#a1a1a6', wood: '#E0A866', wd: '#5a3a10', gr: '#48484a' };
  var FONT = "Pretendard Variable,Pretendard,system-ui,-apple-system,'Apple SD Gothic Neo','Malgun Gothic',sans-serif";
  function cl(u) { return Math.max(0, Math.min(1, u)); }
  function sm(u) { u = cl(u); return u * u * (3 - 2 * u); }
  function T(c, s, x, y, col, sz, al) { c.fillStyle = col || C.w; c.font = '600 ' + (sz || 24) + 'px ' + FONT; c.textAlign = al || 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y); }
  function arrow(c, x1, y1, x2, y2, col, lw) {
    var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy); if (L < 3) return; lw = lw || 6;
    var hl = Math.min(L * .42, Math.max(10, lw * 2.3)), hw = hl / 2, ux = dx / L, uy = dy / L, bx = x2 - ux * hl, by = y2 - uy * hl;
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = lw; c.lineCap = 'butt';
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(bx, by); c.stroke();
    c.beginPath(); c.moveTo(x2, y2); c.lineTo(bx - uy * hw, by + ux * hw); c.lineTo(bx + uy * hw, by - ux * hw); c.closePath(); c.fill();
  }
  function rr(c, x, y, w, h, r, f) { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }
  function circ(c, x, y, r, f) { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 6.2832); c.fill(); }
  function line(c, x1, y1, x2, y2, col, lw, dash) { c.strokeStyle = col; c.lineWidth = lw || 2; c.setLineDash(dash || []); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.setLineDash([]); }
  function ground(c, y, x1, x2, rough) {
    c.fillStyle = '#3a3a3c'; c.fillRect(x1, y, x2 - x1, 40);
    if (rough) { c.fillStyle = '#3a3a3c'; for (var x = x1; x < x2; x += 10) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 5, y - 6); c.lineTo(x + 10, y); c.closePath(); c.fill(); } }
  }
  function hspring(c, x1, x2, y, n, amp) {
    c.strokeStyle = C.m; c.lineWidth = 3; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x1, y);
    var a = x1 + 8, b = x2 - 8; c.lineTo(a, y);
    for (var i = 0; i < n; i++) { c.lineTo(a + (b - a) * (i + .5) / n, y + (i % 2 ? amp : -amp)); }
    c.lineTo(b, y); c.lineTo(x2, y); c.stroke();
  }
  function vspring(c, x, y1, y2, n, amp) {
    c.strokeStyle = C.m; c.lineWidth = 3; c.lineJoin = 'round'; c.beginPath(); c.moveTo(x, y1);
    var a = y1 + 8, b = y2 - 8; c.lineTo(x, a);
    for (var i = 0; i < n; i++) { c.lineTo(x + (i % 2 ? amp : -amp), a + (b - a) * (i + .5) / n); }
    c.lineTo(x, b); c.lineTo(x, y2); c.stroke();
  }
  function block(c, x, y, w, h, label) { rr(c, x, y, w, h, 6, C.wood); if (label) T(c, label, x + w / 2, y + h / 2, C.wd, 24); }
  function chip(c, s, x, y, col) { c.font = '600 24px ' + FONT; var w = c.measureText(s).width + 28; rr(c, x - w / 2, y - 18, w, 36, 18, col); T(c, s, x, y, '#111', 24); }
  function dots(c, pts, r, col) { pts.forEach(function (p) { circ(c, p[0], p[1], r, col); }); }

  /* ================= 2차시 · 힘의 평형(알짜힘) ================= */
  function eqBox(c) { ground(c, 210, 10, 462); block(c, 186, 146, 100, 64, '물체'); }
  var F2 = [
    function (c, w, h, t) { var u = (t % 5) / 5, g = sm(u * 5), n = sm((u - .35) * 5); eqBox(c);
      arrow(c, 286, 168, 286 + 52 * g, 168, C.b, 7); arrow(c, 286, 192, 286 + 78 * g, 192, C.b, 7);
      if (g > .9) { T(c, '2 N', 350, 168, C.w, 24, 'left'); T(c, '3 N', 376, 192, C.w, 24, 'left'); }
      c.globalAlpha = n; if (n > .02) { arrow(c, 236, 108, 236 + 130 * n, 108, C.y, 9); T(c, '알짜힘 5 N', 300, 80, C.y, 28); } c.globalAlpha = 1; },
    function (c, w, h, t) { var u = (t % 5) / 5, g = sm(u * 5), n = sm((u - .35) * 5); eqBox(c);
      arrow(c, 186, 178, 186 - 52 * g, 178, C.b, 7); arrow(c, 286, 178, 286 + 130 * g, 178, C.b, 7);
      if (g > .9) { T(c, '2 N', 160, 154, C.w, 24); T(c, '5 N', 352, 154, C.w, 24); }
      c.globalAlpha = n; if (n > .02) { arrow(c, 236, 108, 236 + 78 * n, 108, C.y, 9); T(c, '알짜힘 3 N', 276, 80, C.y, 28); } c.globalAlpha = 1; },
    function (c, w, h, t) { var u = (t % 5) / 5, g = sm(u * 5), n = sm((u - .35) * 5); eqBox(c);
      arrow(c, 186, 178, 186 - 104 * g, 178, C.b, 7); arrow(c, 286, 178, 286 + 104 * g, 178, C.b, 7);
      if (g > .9) { T(c, '4 N', 134, 154, C.w, 24); T(c, '4 N', 338, 154, C.w, 24); }
      c.globalAlpha = n; if (n > .02) { T(c, '알짜힘 0', 236, 96, C.y, 40); T(c, '그대로 정지', 236, 128, C.m, 24); } c.globalAlpha = 1; }
  ];

  /* ================= 3차시 · 중력 ================= */
  var EAI = new Image(); EAI.src = '../../assets/img/earth-globe.png';
  function earth(c, cx, cy, r) {
    if (EAI.complete && EAI.naturalWidth > 0) { c.save(); c.beginPath(); c.arc(cx, cy, r, 0, 6.2832); c.clip(); c.drawImage(EAI, cx - r * 1.01, cy - r * 1.01, r * 2.02, r * 2.02); c.restore(); return; }
    var g = c.createRadialGradient(cx - r * .3, cy - r * .3, r * .1, cx, cy, r); g.addColorStop(0, '#6db6ff'); g.addColorStop(1, '#1f5fb8');
    circ(c, cx, cy, r, g); c.save(); c.beginPath(); c.arc(cx, cy, r, 0, 6.2832); c.clip(); c.fillStyle = '#34a853';
    c.beginPath(); c.ellipse(cx - r * .3, cy - r * .25, r * .33, r * .22, .5, 0, 6.2832); c.fill();
    c.beginPath(); c.ellipse(cx + r * .35, cy + r * .2, r * .3, r * .25, -.4, 0, 6.2832); c.fill();
    c.beginPath(); c.ellipse(cx - r * .1, cy + r * .55, r * .22, r * .12, 0, 0, 6.2832); c.fill(); c.restore();
  }
  function apple(c, x, y) { circ(c, x, y, 10, '#8bd450'); line(c, x, y - 9, x + 3, y - 15, '#6b4a2a', 3); }
  var F3 = [
    function (c, w, h, t) { var cx = 236, cy = 134; earth(c, cx, cy, 58);
      for (var k = 0; k < 4; k++) { var a = (-90 + k * 90) * Math.PI / 180, u = ((t + k * .6) % 2.4) / 2.4, r = 112 - 34 * sm(u), x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
        arrow(c, x, y, x - 34 * Math.cos(a), y - 34 * Math.sin(a), C.r, 5); apple(c, x, y); }
      T(c, '모두 지구 중심으로', 10, 20, C.y, 22, 'left'); },
    function (c, w, h, t) { var u = (t % 3) / 3;
      chip(c, '지구', 118, 28, C.b); chip(c, '달', 354, 28, C.m);
      c.save(); c.beginPath(); c.rect(0, 0, 236, h); c.clip(); circ(c, 118, 400, 224, '#1f5fb8'); c.restore();
      c.save(); c.beginPath(); c.rect(236, 0, 236, h); c.clip(); circ(c, 354, 400, 224, '#6e6e73'); c.restore();
      [118, 354].forEach(function (x) { rr(c, x - 38, 104, 76, 76, 8, C.wood);
        for (var i = 0; i < 9; i++) { var gx = x - 24 + (i % 3) * 24, gy = 118 + Math.floor(i / 3) * 24; circ(c, gx + Math.sin(t * 5 + i) * 1.6, gy + Math.cos(t * 4 + i * 2) * 1.6, 6, C.wd); }
        T(c, '6 kg', x, 218, C.w, 32); });
      var s = 1 + .12 * Math.sin(t * 4); c.save(); c.translate(236, 142); c.scale(s, s); T(c, '=', 0, 0, C.y, 52); c.restore(); },
    function (c, w, h, t) { var u = (t % 5) / 5, g = sm(u * 4);
      chip(c, '지구', 118, 28, C.b); chip(c, '달', 354, 28, C.m);
      [118, 354].forEach(function (x) { rr(c, x - 24, 58, 48, 44, 6, C.wood); T(c, '6 kg', x, 80, C.wd, 20); });
      arrow(c, 118, 102, 118, 102 + 104 * g, C.r, 8); arrow(c, 354, 102, 354, 102 + 20 * g, C.r, 8);
      if (g > .9) { T(c, '58.8 N', 118, 232, C.w, 30); T(c, '9.8 N', 354, 154, C.w, 30); T(c, '지구의 약 1/6', 354, 186, C.m, 22); } }
  ];

  /* ================= 4차시 · 탄성력 ================= */
  function wall(c) { rr(c, 14, 120, 16, 92, 3, '#6e6e73'); ground(c, 212, 10, 462); }
  var F4 = [
    function (c, w, h, t) { var u = t % 6, bx, cap; wall(c);
      if (u < 1.6) { bx = 190 + 100 * sm(u / 1.6); cap = '잡아당겨서 늘려요'; } else { var v = u - 1.6; bx = 190 + 100 * Math.exp(-v * .8) * Math.cos(v * 5); cap = '놓으면 원래대로 돌아가요'; }
      hspring(c, 30, bx, 180, 9, 12); block(c, bx, 152, 70, 60); T(c, cap, 236, 40, C.y, 26); },
    function (c, w, h, t) { var u = t % 6, st = u < 3, bx = st ? 290 : 110, k = Math.min(1, ((u % 3) / .5)); wall(c);
      hspring(c, 30, bx, 166, st ? 9 : 9, st ? 10 : 14); block(c, bx, 140, 70, 72);
      line(c, 190, 96, 190, 220, C.m, 2, [5, 5]); T(c, '원래 위치', 190, 84, C.m, 20);
      var d = (bx - 190) * k; arrow(c, 190, 128, 190 + d, 128, C.g, 6); T(c, '변형 방향', 190 + d / 2, 108, C.g, 22);
      var f = -(bx - 190) * .8 * k; arrow(c, bx, 192, bx + f, 192, C.b, 7); T(c, '탄성력', bx + f / 2 + (st ? 0 : 0), 236, C.b, 24); },
    function (c, w, h, t) { var u = (t % 5) / 5, g = sm(u * 3); line(c, 30, 18, 442, 18, C.m, 8);
      [1, 2, 3].forEach(function (n) { var x = 80 + 156 * (n - 1), L = 28 + 30 * n * g; vspring(c, x, 22, 22 + L, 9, 11);
        for (var i = 0; i < n; i++) rr(c, x - 22, 22 + L + i * 26, 44, 24, 4, C.wood);
        arrow(c, x + 36, 22 + L, x + 36, 22 + L - 28 * n * g, C.b, 7);
        T(c, '추 ' + n + '개', x, 244, C.w, 24); }); }
  ];

  /* ================= 5차시 · 마찰력 ================= */
  var F5 = [
    function (c, w, h, t) { var u = (t % 4) / 4, bx = 90 + 150 * sm(u * 1.2); ground(c, 206, 10, 462, true); block(c, bx, 142, 100, 64);
      c.fillStyle = C.wood; for (var x = bx; x < bx + 100; x += 10) { c.beginPath(); c.moveTo(x, 206); c.lineTo(x + 5, 212); c.lineTo(x + 10, 206); c.closePath(); c.fill(); }
      arrow(c, bx + 100, 172, bx + 190, 172, C.b, 7); T(c, '당기는 힘', bx + 146, 148, C.b, 22);
      arrow(c, bx + 92, 228, bx + 20, 228, C.r, 7); T(c, '마찰력', bx + 56, 250, C.r, 22); T(c, '움직이려는 것을 방해해요', 236, 36, C.y, 24); },
    function (c, w, h, t) { var u = (t % 6) / 6, a = u < .5, p = (a ? u : u - .5) * 2, x = a ? 110 + 150 * sm(p) : 260 - 150 * sm(p), al = Math.min(sm(p * 8), sm((1 - p) * 8)); ground(c, 206, 10, 462, true);
      c.globalAlpha = al; block(c, x, 142, 100, 64); var s = a ? 1 : -1;
      arrow(c, x + 50 - s * 30, 112, x + 50 + s * 50, 112, C.g, 7); T(c, '운동 방향', x + 50, 84, C.g, 24);
      arrow(c, x + 50 + s * 10, 226, x + 50 - s * 62, 226, C.r, 7); T(c, '마찰력', x + 50 - s * 26, 250, C.r, 22); c.globalAlpha = 1; },
    function (c, w, h, t) { var ph = Math.floor((t % 9) / 3), u = (t % 3) / 3, al = Math.min(sm(u * 6), sm((1 - u) * 6)), g = sm(u * 3);
      c.globalAlpha = al;
      var ttl = ['거칠수록 커요', '무거울수록 커요', '넓이와는 관계없어요'][ph]; T(c, ttl, 236, 26, C.y, 26);
      ground(c, 200, 10, 236, ph === 0 ? false : false); ground(c, 200, 236, 462, ph === 0);
      if (ph === 0) { block(c, 68, 136, 100, 64); block(c, 304, 136, 100, 64); arrow(c, 118, 226, 118 - 40 * g, 226, C.r, 7); arrow(c, 354, 226, 354 - 90 * g, 226, C.r, 7); T(c, '매끈', 118, 112, C.m, 22); T(c, '거침', 354, 112, C.m, 22); }
      if (ph === 1) { block(c, 68, 136, 100, 64, '1'); block(c, 304, 136, 100, 64, '1'); block(c, 304, 72, 100, 64, '2'); T(c, '블록 1개', 118, 112, C.m, 22); arrow(c, 118, 226, 118 - 45 * g, 226, C.r, 7); arrow(c, 354, 226, 354 - 90 * g, 226, C.r, 7); T(c, '블록 2개', 354, 50, C.m, 22); }
      if (ph === 2) { block(c, 52, 156, 130, 44); block(c, 326, 100, 56, 100); T(c, '넓게', 117, 132, C.m, 22); T(c, '좁게', 354, 76, C.m, 22); arrow(c, 117, 226, 117 - 66 * g, 226, C.r, 7); arrow(c, 354, 226, 354 - 66 * g, 226, C.r, 7); if (g > .8) T(c, '=', 236, 226, C.y, 40); }
      if (ph < 2 && g > .8) T(c, ph === 0 ? '<' : '<', 236, 226, C.y, 34);
      c.globalAlpha = 1; }
  ];

  /* ================= 6차시 · 부력 ================= */
  function tank(c, x, y, w, h, sy, t) { c.fillStyle = 'rgba(77,163,255,.32)'; c.beginPath(); c.moveTo(x, sy);
    for (var i = 0; i <= w; i += 8) c.lineTo(x + i, sy + Math.sin(i * .09 + t * 2) * 2.5); c.lineTo(x + w, y + h); c.lineTo(x, y + h); c.closePath(); c.fill();
    c.strokeStyle = C.m; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + h); c.lineTo(x + w, y + h); c.lineTo(x + w, y); c.stroke(); }
  var F6 = [
    function (c, w, h, t) { var sy = 120, b = Math.sin(t * 2.2) * 5, by = 85 + b; block(c, 186, by, 100, 70); tank(c, 60, 50, 352, 190, sy, t);
      arrow(c, 236, by + 35, 236, by + 35 - 72, C.b, 8); arrow(c, 236, by + 35, 236, by + 35 + 72, C.r, 8);
      T(c, '부력', 270, by - 8, C.b, 26, 'left'); T(c, '중력', 270, by + 100, C.r, 26, 'left'); T(c, '물이 위로 밀어 올려요', 236, 28, C.y, 24); },
    function (c, w, h, t) { var u = (t % 6) / 6, d = sm(u * 1.6), top = 96 + 70 * d, fr = cl((top + 50 - 156) / 50), rd = 5 - 2 * fr;
      vspring(c, 118, 14, 90, 9, 11); block(c, 90, 90, 56, 50, '5'); T(c, '공기 중 5 N', 118, 170, C.w, 24);
      vspring(c, 354, 14, top, 9, 11); block(c, 326, top, 56, 50, '5');
      c.fillStyle = 'rgba(77,163,255,.32)'; c.fillRect(272, 156, 164, 70); c.strokeStyle = C.m; c.lineWidth = 3; c.beginPath(); c.moveTo(272, 120); c.lineTo(272, 226); c.lineTo(436, 226); c.lineTo(436, 120); c.stroke();
      T(c, '물속 ' + rd.toFixed(1) + ' N', 354, 246, C.w, 24);
      if (u > .62) { T(c, '부력', 118, 205, C.b, 26); T(c, '5 − 3 = 2 N', 118, 236, C.y, 28); } },
    function (c, w, h, t) { var u = (t % 6) / 6, d = sm(u / .75), top = 36 + 124 * d, fr = cl((top + 60 - 130) / 60);
      block(c, 196, top, 80, 60); tank(c, 100, 110, 272, 140, 130, t);
      if (fr > .02) { arrow(c, 236, top + 30, 236, top + 30 - 84 * fr, C.b, 8); if (fr > .15) T(c, '부력', 290, top - 8 + 30 - 42 * fr + 4, C.b, 26, 'left'); }
      T(c, fr < .99 ? '잠긴 부피 ↑ 부력 ↑' : '다 잠기면 그대로', 10, 22, C.y, 22, 'left'); }
  ];

  /* ================= 7차시 · 힘과 운동 ================= */
  function trail(c, f, T0, step, r) { for (var s = 0; s <= T0; s += step) { var p = f(s); circ(c, p[0], p[1], r, 'rgba(245,245,247,.35)'); } }
  var F7 = [
    function (c, w, h, t) { var u = t % 6, ph = u < 3, s = ph ? u : u - 3, f = ph ? function (q) { return [30 + 40 * q + 30 * q * q, 150]; } : function (q) { return [30 + 210 * q - 35 * q * q, 150]; }, p = f(s);
      line(c, 10, 180, 462, 180, C.gr, 4); trail(c, f, s, .3, 5); circ(c, p[0], p[1], 15, C.wood);
      arrow(c, p[0] + (ph ? 18 : -18), 150, p[0] + (ph ? 78 : -78), 150, C.b, 7); T(c, '힘', p[0] + (ph ? 48 : -48), 126, C.b, 22);
      var v = ph ? 40 + 60 * s : 210 - 70 * s; arrow(c, p[0] + 2, 205, p[0] + 2 + v * .5, 205, C.g, 6);
      T(c, ph ? '같은 방향 → 빨라져요' : '반대 방향 → 느려져요', 236, 36, C.y, 26); T(c, '운동 방향', 40, 232, C.g, 20, 'left'); },
    function (c, w, h, t) { var cx = 236, cy = 140, R = 78, a0 = t * 1.1, x = cx + R * Math.cos(a0), y = cy + R * Math.sin(a0);
      c.strokeStyle = 'rgba(245,245,247,.25)'; c.lineWidth = 2; c.setLineDash([4, 6]); c.beginPath(); c.arc(cx, cy, R, 0, 6.2832); c.stroke(); c.setLineDash([]);
      circ(c, cx, cy, 4, C.m); circ(c, x, y, 15, C.wood);
      arrow(c, x, y, x - 46 * Math.cos(a0), y - 46 * Math.sin(a0), C.b, 7); arrow(c, x, y, x - 56 * Math.sin(a0), y + 56 * Math.cos(a0), C.g, 6);
      T(c, '속력 그대로 · 방향만 변해요', 236, 26, C.y, 24); T(c, '힘 (운동 방향에 수직)', 236, 240, C.b, 22); },
    function (c, w, h, t) { var u = t % 3.6, f = function (q) { return [30 + 60 * q + 20 * q * q, 210 - 12 * q * q]; }, p = f(u), vx = 60 + 40 * u, vy = -24 * u;
      trail(c, f, u, .3, 5); circ(c, p[0], p[1], 15, C.wood);
      arrow(c, p[0], p[1], p[0] + 50, p[1] - 30, C.b, 7); arrow(c, p[0], p[1], p[0] + vx * .55, p[1] + vy * .55, C.g, 6);
      T(c, '속력과 방향이 모두 변해요', 236, 30, C.y, 24); }
  ];

  /* ================= 8차시 · 힘의 평형 (정리 장면) ================= */
  function pair(c, cx, y, len, g, lab) { arrow(c, cx - 50, y, cx - 50 - len * g, y, C.b, 7); arrow(c, cx + 50, y, cx + 50 + len * g, y, C.b, 7); }
  var EQ = [
    function (c, w, h, t) { var u = (t % 6) / 6, g = sm(u * 4); ground(c, 210, 10, 462); block(c, 186, 146, 100, 64, '물체');
      arrow(c, 186, 178, 186 - 100 * g, 178, C.b, 7); arrow(c, 286, 178, 286 + 100 * g, 178, C.b, 7);
      [[bkOpen(0) ? '크기 같다' : '크기 ?', 80], [bkOpen(1) ? '방향 반대' : '방향 ?', 236], [bkOpen(2) ? '한 직선' : '위치 ?', 392]].forEach(function (a, i) { var al = sm((u - .3 - i * .12) * 8); c.globalAlpha = al; chip(c, a[0], a[1], 40, C.y); c.globalAlpha = 1; });
      if (u > .7) T(c, '알짜힘 0 → 평형', 236, 108, C.w, 26); },
    function (c, w, h, t) {
      T(c, bkOpen(3) ? '정지는 계속 정지' : '가만히 있던 물체', 12, 24, C.y, 22, 'left'); c.fillStyle = '#3a3a3c'; c.fillRect(10, 112, 452, 8); block(c, 186, 52, 100, 60); arrow(c, 186, 82, 146, 82, C.b, 6); arrow(c, 286, 82, 326, 82, C.b, 6);
      T(c, bkOpen(4) ? '운동은 같은 빠르기로 계속' : '움직이던 물체', 12, 140, C.y, 22, 'left'); c.fillStyle = '#3a3a3c'; c.fillRect(10, 232, 452, 8); var x = 40 + 70 * (t % 5); block(c, x, 172, 100, 60); arrow(c, x, 202, x - 40, 202, C.b, 6); arrow(c, x + 100, 202, x + 140, 202, C.b, 6);
      for (var k = 1; k < 4; k++) { var tx = x - 70 * .5 * k; if (tx > 8) circ(c, tx + 50, 164, 4, 'rgba(245,245,247,.4)'); } },
    function (c, w, h, t) { var P = 3.2, k = Math.floor(t / P) % 3, u = (t % P) / P, al = Math.min(sm(u * 8), sm((1 - u) * 8)); c.globalAlpha = al;
      if (k === 0) { ground(c, 150, 70, 402); rr(c, 100, 150, 272, 14, 3, '#6e6e73'); block(c, 186, 84, 100, 66); T(c, '책', 158, 117, C.w, 24); arrow(c, 236, 117, 236, 117 + 70, C.r, 7); arrow(c, 236, 150, 236, 150 - 62, C.b, 7); T(c, '중력', 290, 190, C.r, 24, 'left'); T(c, '떠받치는 힘', 290, 70, C.b, 24, 'left'); }
      if (k === 1) { var by = 120 + Math.sin(t * 2) * 4; c.fillStyle = C.r; c.beginPath(); c.ellipse(236, by, 40, 50, 0, 0, 6.2832); c.fill(); line(c, 236, by + 50, 236, by + 112, C.m, 2); arrow(c, 236, by, 236, by + 78, C.r, 7); arrow(c, 236, by, 236, by - 78, C.b, 7); T(c, '중력', 296, by + 64, C.r, 24, 'left'); T(c, '부력', 296, by - 64, C.b, 24, 'left'); }
      if (k === 2) { ground(c, 190, 10, 462, true); var xx = 40 + 150 * u; block(c, xx, 126, 100, 64); arrow(c, xx + 100, 150, xx + 190, 150, C.b, 7); arrow(c, xx + 90, 214, xx + 10, 214, C.r, 7); T(c, '당기는 힘', xx + 146, 126, C.b, 22); T(c, '마찰력', xx + 50, 244, C.r, 22); }
      var cap = ['책상 위의 책', '떠 있는 풍선', '일정한 속력으로 끌기'][k]; if (k !== 2) T(c, cap, 236, 24, C.y, 24); else T(c, cap, 236, 24, C.y, 24); c.globalAlpha = 1; }
  ];

  /* ================= 8차시 · 단원 마무리 (마지막 장면) ================= */
  function cycle(fns, names, P, nameY) { return function (c, w, h, t) { var k = Math.floor(t / P) % fns.length, u = (t % P) / P, al = Math.min(sm(u * 16), sm((1 - u) * 16));
    c.save(); c.globalAlpha = al; fns[k](c, w, h, t % P); c.restore(); if (names) { c.globalAlpha = al; chip(c, names[k], 408, 26, C.y); c.globalAlpha = 1; } }; }
  var F8 = [
    cycle([F3[0], F4[1], F5[1], F6[0]], ['중력', '탄성력', '마찰력', '부력'], 3, 26),
    EQ[0],
    cycle([F7[0], F7[1], F7[2]], null, 3.6)
  ];


  /* ---------- 1차시: 힘이란 · 화살표 · 단위 ---------- */
  function ball(c, x, y, rx, ry) { c.fillStyle = '#FF9F0A'; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 6.2832); c.fill(); c.strokeStyle = '#ffd08a'; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y, rx * .6, ry * .6, 0, 3.5, 4.6); c.stroke(); }
  var F1 = [
    /* 위: 막대로 누르면 모양이 변함 · 아래: 치는 동안만 힘, 떨어진 뒤에는 힘 없이 움직임 */
    function (c, w, h, t) {
      var u = t % 5, k = sm((u - .6) / 1.0) * (1 - sm((u - 3.2) / 1.0));
      T(c, '모양이 변함', 16, 22, C.m, 22, 'left');
      rr(c, 200, 108, 220, 14, 3, '#3a3a3c');
      var rx = 30 + 14 * k, ry = 30 - 12 * k, cy = 108 - ry, top = cy - ry;
      ball(c, 310, cy, rx, ry);
      var py = u < .6 ? 28 + (48 - 28) * sm(u / .6) : (u > 4.2 ? 48 - 20 * sm((u - 4.2) / .6) : top);
      rr(c, 272, py - 14, 76, 14, 5, C.gr);
      if (k > .15) { arrow(c, 372, top - 34, 372, top + 2, C.r, 6); T(c, '힘', 396, top - 18, C.r, 22); }
      T(c, '운동이 변함', 16, 154, C.m, 22, 'left');
      ground(c, 220, 20, 452);
      var hitA = .9, hitB = 1.8, x0 = 130, V = 110, x, rod;
      if (u < hitA) { x = x0; rod = x0 - 28 - 40 * (1 - sm(u / hitA)); }
      else if (u < hitB) { var q = u - hitA, D = hitB - hitA; x = x0 + V * q * q / (2 * D); rod = x - 28; }
      else { var xr = x0 + V * (hitB - hitA) / 2; x = xr + V * (u - hitB); rod = xr - 28 - 30 * sm((u - hitB) / .5); }
      rr(c, rod - 70, 182, 70, 16, 6, C.gr);
      if (x < 480) ball(c, x, 192, 28, 28);
      if (u >= hitA && u < hitB) { arrow(c, x - 28, 192, x + 36, 192, C.r, 6); T(c, '힘', x + 52, 192, C.r, 22); }
      if (u >= hitB && x < 340) { arrow(c, x - 18, 148, x + 30, 148, C.g, 5); T(c, '운동 방향', x + 38, 148, C.g, 20, 'left'); }
    },
    /* 작용점 고정 · 힘의 크기에 비례해 길이 변화 · 방향 변화 */
    function (c, w, h, t) {
      var u = t % 9, n = 2 + 2 * sm((u - 2) / .8), dir = u < 5.6 ? 1 : -1;
      if (u > 8.2) n = 4 - 2 * sm((u - 8.2) / .8);
      var px = dir > 0 ? 276 : 196, y = 130, U = 40;
      ground(c, 170, 20, 452);
      block(c, 196, 90, 80, 80);
      arrow(c, px, y, px + dir * n * U, y, C.r, 8);
      circ(c, px, y, 8, C.y);
      line(c, px, y - 10, px, 62, C.y, 2, [4, 4]); T(c, '작용점', px, 46, C.y, 24);
      line(c, px, 210, px + dir * n * U, 210, C.m, 2);
      line(c, px, 202, px, 218, C.m, 2); line(c, px + dir * n * U, 202, px + dir * n * U, 218, C.m, 2);
      T(c, '길이 = 크기', px + dir * n * U / 2, 236, C.w, 22);
    },
    /* 용수철저울: 당기는 힘이 커질수록 용수철이 일정하게 늘어남 */
    function (c, w, h, t) {
      var u = t % 8, f = sm((u - .8) / .8) + sm((u - 2.8) / .8) + sm((u - 4.8) / .8);
      if (u > 7) f *= 1 - sm((u - 7) / .8);
      var cx = 190, y0 = 58, U = 30;
      rr(c, cx - 50, 6, 100, 10, 4, C.gr); line(c, cx, 16, cx, 28, C.m, 3);
      rr(c, cx - 32, 28, 64, 150, 10, '#2c2c2e');
      for (var i = 0; i <= 3; i++) { var yy = y0 + i * U; line(c, cx + 12, yy, cx + 30, yy, C.m, 2); T(c, i + ' N', cx + 58, yy, C.m, 20, 'left'); }
      var p = y0 + f * U;
      vspring(c, cx - 8, 32, p, 9, 11);
      line(c, cx - 22, p, cx + 30, p, C.y, 4);
      line(c, cx - 8, p, cx - 8, p + 30, C.m, 4);
      var hy = p + 30; circ(c, cx - 8, hy, 6, C.w);
      if (f > .2) { arrow(c, cx - 8, hy, cx - 8, hy + f * 22, C.r, 6); T(c, '당기는 힘', cx - 24, hy + 14, C.r, 22, 'right'); }
      chip(c, f.toFixed(0) + ' N', 370, 130, C.y);
    }
  ];

  var D = { 'force-1': F1, 'force-2': F2, 'force-3': F3, 'force-4': F4, 'force-5': F5, 'force-6': F6, 'force-7': F7, 'force-8': F8, 'force-8-eq': EQ };

  /* ---------- 실행: 정리 장면이 열려 있는 동안만 그린다 ---------- */
  var meta = document.querySelector('meta[name="lesson"]'), lid = meta ? meta.content : '';
  /* 정리 그림의 글씨는 번호 빈칸이 열린 뒤에만 답을 보여 줌 (빈칸이 없으면 늘 보임) */
  function bkOpen(i) { var e = document.querySelectorAll('#sc-eqsum .blank.bk')[i]; return !e || e.classList.contains('on'); }
  var sets = [['sc-end', D[lid]], ['sc-eqsum', D[lid + '-eq']]].filter(function (s) { return s[1] && document.getElementById(s[0]); });
  if (!sets.length) return;
  function hi(cv) { var w = +cv.dataset.w, h = +cv.dataset.h, d = Math.min(2, window.devicePixelRatio || 1) * 1.25; cv.width = Math.round(w * d); cv.height = Math.round(h * d); cv.style.width = w + 'px'; cv.style.height = h + 'px'; var c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); return c; }
  sets.forEach(function (s) { s.cvs = Array.prototype.slice.call(document.getElementById(s[0]).querySelectorAll('canvas.endc')); s.ctx = s.cvs.map(hi); });
  var rf = 0, t0 = 0, cur = null;
  function loop(ts) { if (!t0) t0 = ts; var t = (ts - t0) / 1000;
    cur.cvs.forEach(function (cv, i) { var fn = cur[1][i]; if (!fn) return; var c = cur.ctx[i], w = +cv.dataset.w, h = +cv.dataset.h; c.save(); c.clearRect(0, 0, w, h); try { fn(c, w, h, t); } catch (e) { } c.restore(); });
    rf = requestAnimationFrame(loop); }
  function onScene(i) { var id = window.LESSON && window.LESSON.scenes[i] ? window.LESSON.scenes[i].id : '', s = null;
    sets.forEach(function (x) { if (x[0] === id) s = x; });
    if (s === cur) return; cancelAnimationFrame(rf); cur = s; t0 = 0; if (s) rf = requestAnimationFrame(loop); }
  if (window.LESSON) { window.LESSON.onChange.push(function (i) { onScene(i); }); onScene(window.LESSON.cur); }
})();
