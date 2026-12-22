/* 빛과 파동 1차시 「빛이 가는 길」 실험 도구 (전역 LT1) · 교사 화면과 학생 태블릿이 같이 씀
   createMirror : 광원 장치를 끌어 거울에 비추기. 각은 거울에 수직인 선(0° 선)에서 잼. 들어간 각 = 나온 각
   createWater  : 반원형 접시에 물을 붓고 가운데로 빛 비추기. 공기 → 물 굴절(물의 굴절률 1.333). 둥근 면에는 수직으로 닿아 꺾이지 않음
   과학 약속: 각의 숫자와 기록은 손을 뗀 뒤에만 보임. 경계면에서는 일부 빛이 반사됨(약하게 그림). 굴절 법칙 식은 쓰지 않음.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
var LT1 = (function () {
  var D = Math.PI / 180, N = 1.333;
  function font(c, px, wt) { c.font = (wt || 800) + ' ' + px + 'px "Pretendard Variable",Pretendard,system-ui,sans-serif'; }
  function txt(c, s, x, y, col, px, al, wt) { font(c, px, wt); c.fillStyle = col || '#fff'; c.textAlign = al || 'center'; c.fillText(s, x, y); }
  function pill(c, s, x, y, col, px) { font(c, px); var w = c.measureText(s).width + 28, z = parseFloat((/([\d.]+)px/.exec(c.font) || [0, px])[1]); c.fillStyle = 'rgba(5,10,18,.88)'; c.beginPath(); c.roundRect(x - w / 2, y - z * 1.05, w, z * 1.5, 12); c.fill(); c.fillStyle = col; c.textAlign = 'center'; c.fillText(s, x, y); }
  function line(c, x1, y1, x2, y2, col, w, dash) { c.save(); if (dash) c.setLineDash(dash); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.restore(); }
  function beam(c, x1, y1, x2, y2, a, head) {
    a = a == null ? 1 : a; c.save(); c.globalAlpha = a;
    line(c, x1, y1, x2, y2, 'rgba(255,90,70,.28)', 18); line(c, x1, y1, x2, y2, '#ff5a46', 6); line(c, x1, y1, x2, y2, '#ffd9d2', 2);
    if (head !== false) { var L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, mx = x1 + (x2 - x1) * .56, my = y1 + (y2 - y1) * .56;
      c.fillStyle = '#ffd9d2'; c.beginPath(); c.moveTo(mx + ux * 16, my + uy * 16); c.lineTo(mx - uy * 9, my + ux * 9); c.lineTo(mx + uy * 9, my - ux * 9); c.closePath(); c.fill(); }
    c.restore();
  }
  /* 광원 장치: (x,y) 에서 (tx,ty) 를 향함 */
  function source(c, x, y, tx, ty, on, glow) {
    var an = Math.atan2(ty - y, tx - x); c.save(); c.translate(x, y); c.rotate(an);
    if (glow) { c.shadowColor = '#ffd60a'; c.shadowBlur = 26; }
    var g = c.createLinearGradient(0, -30, 0, 30); g.addColorStop(0, '#8793a5'); g.addColorStop(1, '#3a4455'); c.fillStyle = g; c.beginPath(); c.roundRect(-78, -30, 80, 60, 12); c.fill(); c.shadowBlur = 0;
    c.fillStyle = '#20262f'; c.fillRect(0, -13, 12, 26); c.fillStyle = on ? '#ff5a46' : '#59606c'; c.beginPath(); c.arc(-52, 0, 9, 0, 6.2832); c.fill();
    c.strokeStyle = '#ffd60a'; c.lineWidth = 3; for (var i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-34 + i * 9, -14); c.lineTo(-34 + i * 9, 14); c.stroke(); }
    c.restore();
  }
  function bg(c) { c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760); }
  /* 각도판: 중심 (x,y), 반지름 r, up=위쪽 반원 / down=아래쪽 반원. 0° 는 수직선 */
  function scale(c, x, y, r, up) {
    var s = up ? -1 : 1;
    c.strokeStyle = 'rgba(200,220,255,.4)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r, up ? Math.PI : 0, up ? 2 * Math.PI : Math.PI); c.stroke();
    for (var a = -80; a <= 80; a += 10) {
      var sn = Math.sin(a * D), cs = Math.cos(a * D), L = a % 20 ? 10 : 18;
      line(c, x + r * sn, y + s * r * cs, x + (r - L) * sn, y + s * (r - L) * cs, 'rgba(220,235,255,.6)', 2);
      if (a % 20 === 0 && a !== 0) txt(c, Math.abs(a) + '°', x + (r - 46) * sn, y + s * (r - 46) * cs + 9, 'rgba(230,240,255,.85)', 26, 'center', 700);
    }
  }
  function arcMark(c, x, y, r, a1, a2, col) { c.save(); c.strokeStyle = col; c.lineWidth = 6; c.beginPath(); c.arc(x, y, r, Math.min(a1, a2), Math.max(a1, a2)); c.stroke(); c.restore(); }
  function clampA(a) { a = Math.max(-80, Math.min(80, a)); var r = Math.round(a / 10) * 10; return Math.abs(a - r) <= 2 ? r : Math.round(a); }

  function createMirror() {
    var P = { x: 560, y: 620 }, R = 440, a, lit, drag, shown, recs, out;
    function reset() { a = -50; lit = false; drag = false; shown = false; recs = []; out = []; }
    reset();
    function sp() { return { x: P.x + R * Math.sin(a * D), y: P.y - R * Math.cos(a * D) }; }
    function set(x, y) { a = clampA(Math.atan2(x - P.x, Math.max(20, P.y - y)) / D); }
    function draw(c) {
      bg(c); scale(c, P.x, P.y, R, true);
      /* 거울 */
      var g = c.createLinearGradient(0, P.y, 0, P.y + 22); g.addColorStop(0, '#eaf7ff'); g.addColorStop(1, '#7fa8bf'); c.fillStyle = g; c.fillRect(90, P.y, 940, 22);
      for (var i = 100; i < 1030; i += 34) line(c, i + 18, P.y + 24, i, P.y + 46, 'rgba(160,190,210,.55)', 3);
      txt(c, '거울', 150, P.y + 90, '#bfe6ff', 32);
      line(c, P.x, P.y, P.x, 66, 'rgba(255,255,255,.75)', 3, [12, 10]);
      txt(c, '거울에 수직인 선 (0°)', P.x, 46, '#fff', 30);
      var s = sp(), ux = Math.sin(a * D), uy = -Math.cos(a * D);
      if (lit) {
        beam(c, P.x + ux * (R - 6), P.y + uy * (R - 6), P.x, P.y);
        beam(c, P.x, P.y, P.x - ux * R, P.y + uy * R);
      }
      source(c, s.x, s.y, P.x, P.y, lit, !lit);
      txt(c, '광원 장치', Math.max(100, Math.min(1020, s.x + (a <= 0 ? -30 : 30))), s.y - 62, '#ffd60a', 28);
      if (lit && shown) {
        var b = Math.abs(a);
        if (b >= 4) {
          arcMark(c, P.x, P.y, 130, -Math.PI / 2, -Math.PI / 2 + a * D, '#ffd60a');
          arcMark(c, P.x, P.y, 130, -Math.PI / 2, -Math.PI / 2 - a * D, '#7cf29a');
          var side = a < 0 ? -1 : 1;
          pill(c, '들어간 각 ' + b + '°', P.x + side * 190, P.y - 40, '#ffd60a', 30);
          pill(c, '나온 각 ' + b + '°', P.x - side * 190, P.y - 40, '#7cf29a', 30);
        } else pill(c, '들어간 길 그대로 되돌아 나와요', P.x, P.y - 230, '#7cf29a', 30);
      }
      if (!lit) pill(c, '광원 장치를 끌어 비춰요', P.x, P.y - 160, '#fff', 30);
      pill(c, '빛을 눈에 직접 비추지 않아요', 920, 735, '#ffb4a8', 26);
    }
    return {
      reset: function () { a = -50; lit = false; drag = false; shown = false; recs = []; out = []; },
      step: function () {}, draw: draw,
      down: function (x, y) { var s = sp(), d = Math.hypot(x - P.x, y - P.y); if (Math.hypot(x - s.x, y - s.y) > 90 && !(y < P.y && d > 260 && d < R + 90)) return false; drag = true; lit = true; shown = false; set(x, y); return true; },
      move: function (x, y) { if (drag) set(x, y); },
      up: function () {
        if (!drag) return; drag = false; shown = true;
        var b = Math.abs(a), side = a < 0 ? '왼쪽에서' : a > 0 ? '오른쪽에서' : '똑바로';
        if (!recs.some(function (v) { return Math.abs(v - a) < 4; })) { recs.push(a); out.push('<b>' + side + '</b> 들어간 각 <b>' + b + '°</b> → 나온 각 <b>' + b + '°</b>'); }
      },
      take: function () { var o = out; out = []; return o; },
      info: function () { return { n: recs.length, a: a, lit: lit }; }
    };
  }

  function createWater() {
    var P = { x: 560, y: 370 }, R = 310, a, lit, drag, shown, water, level, recs, out;
    var BT = { x: 850, y: 640, w: 240, h: 84 };
    function reset() { a = -40; lit = false; drag = false; shown = false; water = false; level = 0; recs = []; out = []; }
    reset();
    function sp() { return { x: P.x + R * Math.sin(a * D), y: P.y - R * Math.cos(a * D) }; }
    function set(x, y) { a = clampA(Math.atan2(x - P.x, Math.max(20, P.y - y)) / D); }
    function inner(v, full) { return Math.asin(Math.sin(Math.abs(v) * D) / (full ? N : 1)) / D; }
    function record() {
      var full = level >= 1, b = Math.abs(a), key = (full ? 'w' : 'e') + b;
      if (recs.indexOf(key) >= 0) return; recs.push(key);
      var r = Math.round(inner(a, full));
      out.push(full ? '<b>물 있음</b> 공기에서 <b>' + b + '°</b> → 물속에서 <b>' + r + '°</b>' + (b === 0 ? ' (곧게)' : '') : '<b>빈 접시</b> 들어간 각 <b>' + b + '°</b> → 지나간 각 <b>' + b + '°</b>');
    }
    function draw(c) {
      bg(c); scale(c, P.x, P.y, R, true); scale(c, P.x, P.y, R, false);
      /* 반원형 접시 */
      c.save(); c.beginPath(); c.arc(P.x, P.y, R, 0, Math.PI); c.closePath();
      c.fillStyle = 'rgba(190,225,255,.07)'; c.fill(); c.clip();
      if (level > 0) { var top = P.y + R * (1 - level); var g = c.createLinearGradient(0, P.y, 0, P.y + R); g.addColorStop(0, 'rgba(70,160,235,.42)'); g.addColorStop(1, 'rgba(40,110,200,.55)'); c.fillStyle = g; c.fillRect(P.x - R, top, R * 2, R); line(c, P.x - R, top, P.x + R, top, 'rgba(200,235,255,.8)', 3); }
      c.restore();
      c.strokeStyle = '#cfeaff'; c.lineWidth = 4; c.beginPath(); c.arc(P.x, P.y, R, 0, Math.PI); c.closePath(); c.stroke();
      line(c, P.x, P.y - R + 20, P.x, P.y + R - 4, 'rgba(255,255,255,.65)', 3, [12, 10]);
      txt(c, '0°', P.x + 30, P.y - R + 52, '#fff', 28);
      txt(c, '0°', P.x + 30, P.y + R - 24, '#fff', 28);
      txt(c, '공기', 130, P.y - 36, '#dfeaff', 34);
      txt(c, level >= 1 ? '물' : level > 0 ? '물 붓는 중' : '빈 접시', 130, P.y + 66, '#9fd3ff', 34);
      var s = sp(), ux = Math.sin(a * D), uy = -Math.cos(a * D), full = level >= 1;
      if (lit) {
        beam(c, P.x + ux * (R - 6), P.y + uy * (R - 6), P.x, P.y);
        if (level === 0 || full) {
          var r = inner(a, full) * D, sg = a > 0 ? -1 : 1, qx = P.x + sg * Math.sin(r) * R, qy = P.y + Math.cos(r) * R;
          beam(c, P.x, P.y, qx, qy);
          beam(c, qx, qy, qx + sg * Math.sin(r) * 74, qy + Math.cos(r) * 74, .9, false);
          if (full) beam(c, P.x, P.y, P.x - ux * (R - 40), P.y + uy * (R - 40), .14 + .3 * Math.pow(Math.abs(a) / 80, 4), false);
        }
      }
      source(c, s.x, s.y, P.x, P.y, lit, !lit);
      if (lit && shown && (level === 0 || full)) {
        var b = Math.abs(a), r2 = Math.round(inner(a, full)), side = a <= 0 ? -1 : 1;
        if (b >= 4) {
          arcMark(c, P.x, P.y, 118, -Math.PI / 2, -Math.PI / 2 + a * D, '#ffd60a');
          arcMark(c, P.x, P.y, 118, Math.PI / 2, Math.PI / 2 + (a <= 0 ? -r2 : r2) * D, '#7cf29a');
          pill(c, '공기 ' + b + '°', P.x + side * 160, P.y - 34, '#ffd60a', 30);
          pill(c, (full ? '물속 ' : '접시 속 ') + r2 + '°', P.x - side * 140, P.y + 62, '#7cf29a', 30);
        } else pill(c, '곧게 지나가요', P.x + 200, P.y + 90, '#7cf29a', 30);
      }
      if (!lit) pill(c, '광원 장치를 끌어 비춰요', P.x, P.y - 130, '#fff', 30);
      c.fillStyle = water ? '#2c3a4d' : '#0a84ff'; c.beginPath(); c.roundRect(BT.x, BT.y, BT.w, BT.h, 18); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.stroke();
      txt(c, water ? '물 비우기' : '물 붓기', BT.x + BT.w / 2, BT.y + 54, '#fff', 34, 'center', 900);
      pill(c, '빛을 눈에 직접 비추지 않아요', 190, 735, '#ffb4a8', 26);
    }
    return {
      reset: reset,
      step: function (dt) { var t = water ? 1 : 0; if (level !== t) { level = t > level ? Math.min(1, level + dt * 1.4) : Math.max(0, level - dt * 1.8); if (level === t && lit && !drag) { shown = true; record(); } } },
      draw: draw,
      down: function (x, y) {
        if (x >= BT.x && x <= BT.x + BT.w && y >= BT.y && y <= BT.y + BT.h) { water = !water; shown = false; return false; }
        var s = sp(), d = Math.hypot(x - P.x, y - P.y); if (Math.hypot(x - s.x, y - s.y) > 90 && !(y < P.y && d > 150 && d < R + 80)) return false;
        drag = true; lit = true; shown = false; set(x, y); return true;
      },
      move: function (x, y) { if (drag) set(x, y); },
      up: function () { if (!drag) return; drag = false; if (level === 0 && !water || level >= 1) { shown = true; record(); } },
      take: function () { var o = out; out = []; return o; },
      info: function () { return { n: recs.filter(function (k) { return k.charAt(0) === 'w'; }).length, water: water, a: a, lit: lit }; }
    };
  }
  return { createMirror: createMirror, createWater: createWater, beam: beam, source: source, N: N };
})();
if (typeof window !== 'undefined') window.LT1 = LT1;
