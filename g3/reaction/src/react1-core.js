/* 화학 반응 1차시 · 교사 화면과 학생 태블릿이 함께 쓰는 실험 3가지 (원본: g3/reaction/src/react1-core.js)
   RX1.createBench()  마그네슘 리본: 구부리기 · 태우기 · 묽은 염산
   RX1.createLens()   입자 돋보기: 얼음 가열 · 물 전기 분해 (원자의 종류와 수는 보존)
   RX1.createCandle() 양초: 돋보기를 끌어 세 곳 관찰
   공통: step(dt) draw(c) down(x,y) move(x,y) up() reset() info() take()   ·  캔버스 좌표 1120×760 */
(function () {
var W = 1120, H = 760, TAU = 6.2832;
var F = 'Pretendard Variable, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 28) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function box(c, x, y, w, h, r, fill, stroke, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } }
function disc(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function lerp(a, b, u) { return a + (b - a) * u; }
function ease(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
function hash(i) { var s = Math.sin(i * 127.1 + 31.7) * 43758.5453; return s - Math.floor(s); }
function bg(c) { var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#101d2b'); g.addColorStop(1, '#0a131d'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function atom(c, x, y, el, r) {
  var col = { O: ['#ff8a80', '#d93025', '#fff'], H: ['#ffffff', '#b9c7d6', '#1d2a38'], C: ['#9aa0a8', '#4a4f57', '#fff'] }[el];
  var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]);
  disc(c, x, y, r, g);
  c.fillStyle = col[2]; c.font = '800 ' + Math.round(r * 1.1) + 'px ' + F; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(el, x, y + 1); c.textBaseline = 'alphabetic';
}
function flameShape(c, x, y, s, t) {
  var f = 1 + .07 * Math.sin(t * 9) + .04 * Math.sin(t * 23);
  c.save(); c.translate(x, y); c.scale(s, s * f);
  var g = c.createRadialGradient(0, -42, 4, 0, -60, 100); g.addColorStop(0, '#fff8d6'); g.addColorStop(.4, '#ffd60a'); g.addColorStop(.75, '#ff7a30'); g.addColorStop(1, 'rgba(255,69,58,0)');
  c.fillStyle = g; c.beginPath(); c.moveTo(0, -150); c.bezierCurveTo(52, -88, 58, -22, 0, 0); c.bezierCurveTo(-58, -22, -46, -92, 0, -150); c.fill();
  c.fillStyle = 'rgba(80,140,255,.55)'; c.beginPath(); c.ellipse(0, -14, 20, 14, 0, 0, TAU); c.fill();
  c.restore();
}

/* ================= 1. 마그네슘 리본 ================= */
function createBench() {
  var DX = [200, 560, 920], DY = 330, NUM = ['①', '②', '③'];
  var HOME = [{ k: 'bend', x: 200, y: 630, name: '집게 (구부리기)' }, { k: 'fire', x: 560, y: 630, name: '점화기 (태우기)' }, { k: 'acid', x: 920, y: 630, name: '묽은 염산' }];
  var S, t = 0, queue = [], drag = null, note = '', noteT = 0;
  function reset() { S = DX.map(function () { return { bend: 0, burn: 0, lit: false, acid: false, at: 0, crush: 0, said: {} }; }); queue = []; drag = null; seen = {}; note = ''; }
  var seen = {};
  function say(s) { note = s; noteT = 3; }
  function log(i, key, text) { if (S[i].said[key]) return; S[i].said[key] = 1; queue.push('<b>접시 ' + NUM[i] + '</b> ' + text); }
  function kind(d) { return d.burn >= 1 ? '태우고 남은 재' : d.bend > .35 ? '구부린 리본' : '그대로 둔 리본'; }
  function tip() { return drag ? { x: drag.x, y: drag.y } : null; }
  function over(p) { for (var i = 0; i < 3; i++) if (Math.abs(p.x - DX[i]) < 150 && p.y > DY - 130 && p.y < DY + 110) return i; return -1; }
  function step(dt) {
    t += dt; if (noteT > 0) noteT -= dt;
    S.forEach(function (d, i) {
      if (d.lit && d.burn < 1) { d.burn = Math.min(1, d.burn + dt / 3.2); if (d.burn >= 1) { d.lit = false; log(i, 'burn', '태우기: 밝은 빛과 열이 나고, <b>흰색 가루</b>가 남았어요. 광택이 없고 잘 부스러져요.'); } }
      if (d.acid) {
        d.at += dt;
        if (d.at > 2) {
          var k = d.burn >= 1 ? 'ash' : d.bend > .35 ? 'bent' : 'orig'; seen[k] = 1;
          log(i, 'acid', kind(d) + ' + 묽은 염산: ' + (k === 'ash' ? '<b>기체 방울이 보이지 않아요.</b>' : '<b>기체 방울이 생겨요.</b>'));
        }
      }
    });
    if (drag && drag.k === 'fire') { var i = over(tip()); if (i >= 0) { var d = S[i]; if (d.acid) say('염산을 떨어뜨린 접시는 태우지 않아요'); else if (d.burn < 1) { d.heat = (d.heat || 0) + dt; if (d.heat > .8) d.lit = true; } } }
    if (drag && drag.k === 'acid') { var j = over(tip()); if (j >= 0 && !S[j].acid) { if (S[j].lit) say('다 탄 뒤에 떨어뜨려요'); else { drag.hold = (drag.hold || 0) + dt; if (drag.hold > .45) { S[j].acid = true; S[j].at = 0; drag.hold = 0; } } } }
  }
  function ribbonPath(c, i, d) {
    var x0 = DX[i] - 100, x1 = DX[i] + 100, y = DY, h = 78 * d.bend;
    c.beginPath(); c.moveTo(x0, y);
    c.bezierCurveTo(x0 + 55, y + h * .25, DX[i] - 38, y - h * 1.35, DX[i], y - h);
    c.bezierCurveTo(DX[i] + 38, y - h * .65, x1 - 55, y + h * .25, x1, y);
  }
  function dish(c, i) {
    var d = S[i], x = DX[i];
    c.fillStyle = 'rgba(160,205,255,.09)'; c.beginPath(); c.ellipse(x, DY + 6, 152, 72, 0, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(200,228,255,.6)'; c.lineWidth = 4; c.stroke();
    if (d.acid) { c.fillStyle = 'rgba(190,230,255,.17)'; c.beginPath(); c.ellipse(x, DY + 8, 134, 58, 0, 0, TAU); c.fill(); }
    var thin = d.acid && d.burn < 1 ? 1 - .45 * ease((d.at - 1) / 14) : 1;
    c.lineCap = 'round';
    if (d.burn < 1) {
      c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 26 * thin; c.save(); c.translate(0, 8); ribbonPath(c, i, d); c.stroke(); c.restore();
      var g = c.createLinearGradient(x - 100, DY - 12, x + 100, DY + 12); g.addColorStop(0, '#aab4bf'); g.addColorStop(.3, '#f3f7fb'); g.addColorStop(.55, '#b9c3ce'); g.addColorStop(.8, '#eef3f8'); g.addColorStop(1, '#98a2ad');
      c.strokeStyle = g; c.lineWidth = 22 * thin; ribbonPath(c, i, d); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 3; c.save(); c.translate(0, -5 * thin); ribbonPath(c, i, d); c.stroke(); c.restore();
    }
    if (d.burn > 0) {
      var n = Math.round(46 * d.burn), fade = d.acid ? 1 - .6 * ease((d.at - 1) / 12) : 1;
      c.globalAlpha = fade;
      for (var k = 0; k < n; k++) {
        var u = (k % 46) / 45, v = hash(k + i * 50), px = x + (u - .5) * 200 * (.5 / Math.max(.5, d.burn)) * (d.burn < 1 ? d.burn * 2 : 1) + (v - .5) * 10 + (d.crush * (hash(k * 3) - .5) * 70);
        var py = DY + (hash(k * 7 + 1) - .5) * (14 + d.crush * 40) - 78 * d.bend * (1 - Math.abs(u - .5) * 2) * (1 - d.crush);
        disc(c, px, py, 8 + 4 * v - d.crush * 3, v > .5 ? '#f4f4f1' : '#dcdcd6');
      }
      c.globalAlpha = 1;
    }
    if (d.lit) {
      var gl = c.createRadialGradient(x, DY - 20, 4, x, DY - 20, 150 + 12 * Math.sin(t * 30)); gl.addColorStop(0, 'rgba(255,255,255,1)'); gl.addColorStop(.25, 'rgba(240,248,255,.85)'); gl.addColorStop(1, 'rgba(200,225,255,0)');
      disc(c, x, DY - 20, 165, gl);
    }
    if (d.acid && d.burn < 1) {
      for (var b = 0; b < 26; b++) { var ph = (t * (.7 + hash(b) * .6) + hash(b * 5)) % 1, bx = x + (hash(b * 11 + i) - .5) * 196; disc(c, bx + Math.sin(t * 6 + b) * 3, DY - 6 - ph * 56 - 78 * d.bend * (1 - Math.abs(bx - x) / 100), 3 + 4 * hash(b * 13), 'rgba(235,248,255,' + (.9 * (1 - ph)) + ')'); }
    }
    txt(c, '접시 ' + NUM[i], x, DY + 118, '#a1b4c8', 30);
  }
  function tool(c, k, x, y) {
    c.save(); c.translate(x, y);
    if (k === 'bend') {
      c.strokeStyle = '#c9d3de'; c.lineWidth = 11; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-4, 0); c.quadraticCurveTo(22, 26, 62, 68); c.moveTo(4, -6); c.quadraticCurveTo(34, 8, 82, 40); c.stroke();
      c.strokeStyle = '#2997ff'; c.lineWidth = 17; c.beginPath(); c.moveTo(36, 40); c.lineTo(66, 72); c.moveTo(50, 18); c.lineTo(86, 42); c.stroke();
      disc(c, 26, 20, 8, '#6f7b88');
    } else if (k === 'fire') {
      flameShape(c, 0, 4, .52, t);
      box(c, -10, 4, 20, 40, 6, '#c9d3de'); box(c, -20, 40, 40, 62, 12, '#ff9f0a', '#a35a00', 2); box(c, -8, 54, 16, 26, 6, '#7a4300');
    } else {
      c.fillStyle = 'rgba(190,230,255,.8)'; c.beginPath(); c.moveTo(-3, 0); c.lineTo(3, 0); c.lineTo(9, -34); c.lineTo(-9, -34); c.fill();
      box(c, -14, -86, 28, 54, 8, 'rgba(190,230,255,.28)', 'rgba(220,240,255,.85)', 3); box(c, -9, -74, 18, 38, 5, 'rgba(170,215,255,.6)');
      c.fillStyle = '#ff6a3d'; c.beginPath(); c.ellipse(0, -104, 22, 22, 0, 0, TAU); c.fill();
      if (drag && drag.k === 'acid' && over({ x: x, y: y }) >= 0) disc(c, 0, 10 + (t * 90) % 26, 6, '#cfeaff');
    }
    c.restore();
  }
  function draw(c) {
    bg(c);
    box(c, 20, 16, 1080, 58, 14, 'rgba(255,214,10,.12)', 'rgba(255,214,10,.4)', 2);
    txt(c, note && noteT > 0 ? note : '아래 도구를 끌어 접시의 마그네슘 리본에 가져가요', 560, 55, '#ffd60a', 28);
    for (var i = 0; i < 3; i++) dish(c, i);
    box(c, 20, 500, 1080, 244, 20, 'rgba(255,255,255,.045)', 'rgba(255,255,255,.12)', 2);
    HOME.forEach(function (h) {
      txt(c, h.name, h.x, 728, '#f5f5f7', 28);
      if (!drag || drag.k !== h.k) tool(c, h.k, h.x, h.k === 'acid' ? h.y + 52 : h.y - 42);
    });
    if (drag) tool(c, drag.k, drag.x, drag.y);
    txt(c, '가상 실험 · 빛과 방울은 크게 그렸어요', 1080, 530, '#7f93a8', 21, 'right', 600);
  }
  function down(x, y) {
    for (var i = 0; i < 3; i++) { var h = HOME[i]; if (Math.abs(x - h.x) < 130 && y > 505) { drag = { k: h.k, x: x, y: y - 70, px: x, py: y }; return true; } }
    return false;
  }
  function move(x, y) {
    if (!drag) return; var ny = y - 70, dist = Math.hypot(x - drag.x, ny - drag.y); drag.x = x; drag.y = ny;
    if (drag.k !== 'bend') { if (drag.k === 'acid' && over(drag) < 0) drag.hold = 0; return; }
    var i = over(drag); if (i < 0) return; var d = S[i];
    if (d.acid) { say('염산을 떨어뜨린 접시는 그대로 두어요'); return; }
    if (d.lit) return;
    if (d.burn >= 1) { d.crush = Math.min(1, d.crush + dist / 500); return; }
    d.bend = Math.min(1, d.bend + dist / 600);
    if (d.bend >= .7) log(i, 'bend', '구부리기: <b>모양만 휘어졌어요.</b> 은백색 광택은 그대로예요.');
  }
  function up() { if (drag) drag = null; S.forEach(function (d) { d.heat = 0; }); }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, info: function () { return { n: Object.keys(seen).length }; }, take: function () { return queue.splice(0); } };
}

/* ================= 2. 입자 돋보기 ================= */
function createLens() {
  var N = 12, t = 0, p, q, drag, queue, said;
  var BX = [30, 590], BY = 76, BW = 500, BH = 420;
  var HEAT = { x: 130, y: 700, hx: 270, hy: 626 }, PLUG = { x: 636, y: 700, hx: 830, hy: 626 };
  var heatOn, plugOn, hp, pp;
  function reset() { p = 0; q = 0; drag = null; queue = []; said = {}; heatOn = false; plugOn = false; hp = { x: HEAT.x, y: HEAT.y }; pp = { x: PLUG.x, y: PLUG.y }; }
  function water(c, x, y, a) { atom(c, x + Math.cos(a - .91) * 30, y + Math.sin(a - .91) * 30, 'H', 16); atom(c, x + Math.cos(a + .91) * 30, y + Math.sin(a + .91) * 30, 'H', 16); atom(c, x, y, 'O', 26); }
  function solid(i) { var col = i % 4, row = Math.floor(i / 4); return { x: BX[0] + 80 + col * 112 + (row % 2) * 30 - 15, y: BY + 170 + row * 96, a: 1.571 + (row % 2) * .5 }; }
  function liquid(x0, i, sp) {
    var col = i % 4, row = Math.floor(i / 4);
    return { x: x0 + 84 + col * 108 + 18 * Math.sin(t * sp * (1 + hash(i)) + i * 2) + (row % 2) * 18 - 10, y: BY + 186 + row * 82 + 14 * Math.cos(t * sp * (1.2 + hash(i + 3)) + i), a: t * sp * (hash(i + 9) - .5) * 2 + i };
  }
  function step(dt) {
    t += dt;
    if (heatOn && p < 1) { p = Math.min(1, p + dt / 7); if (p >= 1 && !said.p) { said.p = 1; queue.push('<b>얼음 → 물</b> 물 분자 ' + N + '개 그대로'); } }
    if (plugOn && q < 1) { q = Math.min(1, q + dt / 10); if (q >= 1 && !said.q) { said.q = 1; queue.push('<b>전기 분해</b> 수소 12 · 산소 6개'); } }
  }
  function frame(c, i, title) {
    box(c, BX[i], BY, BW, BH, 22, 'rgba(140,190,240,.07)', 'rgba(190,225,255,.45)', 3);
    txt(c, title, BX[i] + BW / 2, 52, '#f5f5f7', 40);
  }
  function drawIce(c) {
    frame(c, 0, '얼음을 가열하기');
    for (var i = 0; i < N; i++) {
      var s = solid(i), l = liquid(BX[0], i, 1.1), u = ease(p * (N + 2) - (N - 1 - i));
      var jx = Math.sin(t * 21 + i * 5) * 2.2, jy = Math.cos(t * 19 + i * 3) * 2.2;
      water(c, lerp(s.x + jx, l.x, u), lerp(s.y + jy, l.y, u), lerp(s.a, l.a, u));
    }
  }
  /* 전기 분해: 물 2개 → 수소 분자 2개 + 산소 분자 1개 (6번) */
  function drawSplit(c) {
    frame(c, 1, '물에 전류 흘리기');
    var x0 = BX[1];
    if (plugOn || q > 0) {
      box(c, x0 + 12, BY + 14, 22, BH - 40, 8, '#6f7b88'); box(c, x0 + BW - 34, BY + 14, 22, BH - 40, 8, '#6f7b88');
      txt(c, '(−)극', x0 + 80, BY + 36, '#9fd0ff', 34); txt(c, '(+)극', x0 + BW - 80, BY + 36, '#ffb199', 34);
    }
    for (var k = 0; k < 6; k++) {
      var u = ease(q * 7.2 - k - .2);
      var A = liquid(x0, k * 2, 1.1), B = liquid(x0, k * 2 + 1, 1.1);
      var wob = Math.sin(t * 2 + k) * 6;
      var h1 = { x: x0 + 76 + (k % 3) * 70, y: BY + 92 + Math.floor(k / 3) * 110 + wob }, h2 = { x: h1.x, y: h1.y + 52 - wob * .5 };
      var o = { x: x0 + BW - 90 - (k % 2) * 108, y: BY + 100 + Math.floor(k / 2) * 92 - wob };
      if (u <= 0) { water(c, A.x, A.y, A.a); water(c, B.x, B.y, B.a); continue; }
      [[A, h1, k], [B, h2, k]].forEach(function (m, mi) {
        var w = m[0], tgt = m[1];
        var Ha = { x: w.x + Math.cos(w.a - .91) * 30, y: w.y + Math.sin(w.a - .91) * 30 }, Hb = { x: w.x + Math.cos(w.a + .91) * 30, y: w.y + Math.sin(w.a + .91) * 30 };
        atom(c, lerp(Ha.x, tgt.x - 13, u), lerp(Ha.y, tgt.y, u), 'H', 16); atom(c, lerp(Hb.x, tgt.x + 13, u), lerp(Hb.y, tgt.y, u), 'H', 16);
        atom(c, lerp(w.x, o.x + (mi ? 23 : -23), u), lerp(w.y, o.y, u), 'O', 26);
      });
    }
  }
  function counts(c, i, lines) { lines.forEach(function (s, k) { txt(c, s, BX[i] + BW / 2, 532 + k * 38, '#ffd60a', 32); }); }
  function heater(c, x, y, on) {
    box(c, x - 74, y - 14, 148, 46, 12, '#3b4550', '#97a6b6', 3);
    box(c, x - 58, y - 24, 116, 12, 6, on ? '#ff6a3d' : '#69737e');
    disc(c, x - 40, y + 10, 8, on ? '#ffd60a' : '#7f8a96');
  }
  function plug(c, x, y, on) {
    c.strokeStyle = '#5b6773'; c.lineWidth = 10; c.beginPath(); c.moveTo(x, y + 20); c.quadraticCurveTo(x + 40, y + 62, x + 96, y + 30); c.stroke();
    box(c, x - 34, y - 14, 68, 42, 12, '#2997ff', '#bfe0ff', 3); box(c, x - 18, y - 34, 10, 22, 3, '#d8dee6'); box(c, x + 8, y - 34, 10, 22, 3, '#d8dee6');
  }
  function draw(c) {
    bg(c); drawIce(c); drawSplit(c);
    /* 꽂는 자리 */
    c.setLineDash([9, 9]); box(c, HEAT.hx - 86, HEAT.hy - 34, 172, 76, 16, null, 'rgba(255,214,10,.55)', 3); box(c, PLUG.hx - 66, PLUG.hy - 40, 132, 80, 16, null, 'rgba(255,214,10,.55)', 3); c.setLineDash([]);
    txt(c, '← 가열 장치 자리', HEAT.hx + 104, HEAT.hy + 12, '#a9bbcf', 30, 'left', 600); txt(c, '← 전원 자리', PLUG.hx + 86, PLUG.hy + 12, '#a9bbcf', 30, 'left', 600);
    heater(c, hp.x, hp.y, heatOn); plug(c, pp.x, pp.y, plugOn);
    if (!heatOn && drag !== 'h') txt(c, '끌어서 자리에', HEAT.x + 90, HEAT.y + 14, '#f5f5f7', 30, 'left'); if (!plugOn && drag !== 'p') txt(c, '끌어서 자리에', PLUG.x + 130, PLUG.y + 14, '#f5f5f7', 30, 'left');
    if (p > 0) counts(c, 0, ['물 분자 ' + N + '개', 'H ' + N * 2 + '개 · O ' + N + '개']);
    if (q > 0) { var n = 0; for (var k = 0; k < 6; k++) if (q * 7.2 - k - .2 >= 1) n++; counts(c, 1, ['물 ' + (N - n * 2) + ' · 수소 ' + n * 2 + ' · 산소 ' + n, 'H 24개 · O 12개']); }
    txt(c, '입자 모형 · 색과 크기는 실제와 달라요', 1110, 754, '#93a6ba', 19, 'right', 600);
  }
  function down(x, y) {
    if (Math.hypot(x - hp.x, y - hp.y) < 100) { drag = 'h'; heatOn = false; return true; }
    if (Math.hypot(x - pp.x, y - pp.y) < 90) { drag = 'p'; plugOn = false; return true; }
    return false;
  }
  function move(x, y) { if (drag === 'h') hp = { x: x, y: y }; else if (drag === 'p') pp = { x: x, y: y }; }
  function up() {
    if (drag === 'h') { if (Math.hypot(hp.x - HEAT.hx, hp.y - HEAT.hy) < 110) { hp = { x: HEAT.hx, y: HEAT.hy }; heatOn = true; } else hp = { x: HEAT.x, y: HEAT.y }; }
    if (drag === 'p') { if (Math.hypot(pp.x - PLUG.hx, pp.y - PLUG.hy) < 110) { pp = { x: PLUG.hx, y: PLUG.hy }; plugOn = true; } else pp = { x: PLUG.x, y: PLUG.y }; }
    drag = null;
  }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, info: function () { return { n: (said.p ? 1 : 0) + (said.q ? 1 : 0) }; }, take: function () { return queue.splice(0); } };
}

/* ================= 3. 양초 ================= */
function createCandle() {
  var ZONE = [{ x: 290, y: 466, r: 62, name: '양초 윗부분을' }, { x: 290, y: 392, r: 52, name: '심지 끝을' }, { x: 290, y: 262, r: 76, name: '불꽃을' }, { x: 196, y: 566, r: 56, name: '흘러내린 촛농을' }];
  var t = 0, lens, drag, queue, said, dwell, zi;
  function reset() { lens = { x: 490, y: 610 }; drag = null; queue = []; said = {}; dwell = 0; zi = -1; }
  var MSG = ['<b>양초 윗부분</b> 단단한 고체가 액체 촛농이 돼요(융해). 분자 모양은 그대로예요.', '<b>심지 끝</b> 올라온 액체가 기체가 돼요(기화). 분자 모양은 그대로예요.', '<b>불꽃</b> 산소와 만나 원자가 다시 짝지어져 이산화 탄소와 물이 생겨요. 빛과 열이 나요.', '<b>흘러내린 촛농</b> 액체가 식어 다시 고체가 돼요(응고). 분자 모양은 그대로예요.'];
  function zoneAt() { var best = -1, bd = 1e9; ZONE.forEach(function (z, i) { var d = Math.hypot(lens.x - z.x, lens.y - z.y); if (d < z.r && d < bd) { bd = d; best = i; } }); return best; }
  function step(dt) { t += dt; var z = zoneAt(); if (z !== zi) { zi = z; dwell = 0; } else if (z >= 0) { dwell += dt; if (dwell > (z === 2 ? 3 : 2) && !said[z]) { said[z] = 1; queue.push(MSG[z]); } } }
  /* 파라핀 분자의 한 도막 */
  function chain(c, x, y, a) {
    c.save(); c.translate(x, y); c.scale(1.3, 1.3); x = 0; y = 0;
    var dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx;
    for (var i = -1; i <= 1; i++) { var cx = x + dx * i * 26 + nx * (i ? -4 : 4), cy = y + dy * i * 26 + ny * (i ? -4 : 4); atom(c, cx + nx * 19, cy + ny * 19, 'H', 9); atom(c, cx - nx * 19, cy - ny * 19, 'H', 9); atom(c, cx, cy, 'C', 15); }
    c.restore();
  }
  function candle(c) {
    box(c, 150, 690, 280, 26, 12, '#56606b');
    var g = c.createLinearGradient(190, 0, 390, 0); g.addColorStop(0, '#d9cfae'); g.addColorStop(.35, '#fff6dc'); g.addColorStop(1, '#b9ad89');
    c.fillStyle = g; c.beginPath(); c.moveTo(196, 462); c.lineTo(196, 690); c.lineTo(384, 690); c.lineTo(384, 462); c.fill();
    c.fillStyle = '#efe6c8'; c.beginPath(); c.ellipse(290, 462, 94, 22, 0, 0, TAU); c.fill();
    c.fillStyle = '#e9d58e'; c.beginPath(); c.ellipse(290, 464, 66, 13, 0, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(268, 460, 22, 4, 0, 0, TAU); c.fill();
    /* 옆면을 타고 흘러내리다가 식어 굳은 촛농 */
    c.fillStyle = '#f6ecca'; c.strokeStyle = '#c8bb90'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(212, 466); c.bezierCurveTo(194, 474, 192, 512, 198, 540); c.bezierCurveTo(180, 556, 176, 590, 196, 596); c.bezierCurveTo(218, 600, 220, 566, 210, 548); c.bezierCurveTo(208, 522, 208, 490, 226, 472); c.closePath(); c.fill(); c.stroke();
    var dr = (t * .16) % 1; c.fillStyle = '#e9d58e'; c.beginPath(); c.ellipse(204, 472 + dr * 76, 6, 10, 0, 0, TAU); c.fill();
    c.strokeStyle = '#4a3a2a'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.moveTo(290, 464); c.quadraticCurveTo(286, 420, 296, 388); c.stroke();
    var gl = c.createRadialGradient(290, 280, 10, 290, 280, 190); gl.addColorStop(0, 'rgba(255,190,60,.32)'); gl.addColorStop(1, 'rgba(255,190,60,0)'); disc(c, 290, 280, 190, gl);
    flameShape(c, 292, 384, 1.35, t);
  }
  function view(c) {
    var X = 810, Y = 330, R = 270;
    c.save(); c.beginPath(); c.arc(X, Y, R, 0, TAU); c.fillStyle = '#0d1a27'; c.fill(); c.clip();
    if (zi === 0 || zi === 3) {
      for (var i = 0; i < 6; i++) { var col = i % 2, row = Math.floor(i / 2), u = ease(((t * .22) % 1.5) - (col ? 0 : .35)); if (zi === 3) u = 1 - u; var sx = X - 90 + col * 180, sy = Y - 110 + row * 100; chain(c, lerp(sx, sx + 40 * Math.sin(t + i * 2), u), lerp(sy, sy + 40 + 22 * Math.cos(t * 1.3 + i), u), lerp(0, (hash(i) - .5) * 1.8, u)); }
    } else if (zi === 1) {
      for (var j = 0; j < 5; j++) { var ph = (t * .13 + j / 5) % 1; chain(c, X + (hash(j) - .5) * 220 * (0.3 + ph) + 14 * Math.sin(t * 2 + j), Y + 220 - ph * 440, (hash(j + 4) - .5) * 3 + t * (hash(j) - .5)); }
    } else if (zi === 2) {
      /* C 2 · H 4 + 산소 분자 3 → 이산화 탄소 2 + 물 2 (원자 수 같음) */
      var cyc = (t % 7) / 7, u2 = ease((cyc - .3) / .35);
      /* 같은 분자의 원자는 서로 겹쳐 붙여 그리고, 결합이 끊어져 다시 짝지을 때만 떨어져 움직인다 */
      var from = { H: [[-33, -21], [-33, 21], [33, -21], [33, 21]], C: [[-16, 0], [16, 0]], O: [[-167, -120], [-137, -136], [137, -136], [167, -120], [-17, 160], [17, 160]] };
      var to = { H: [[-112, 107], [-68, 107], [68, 107], [112, 107]], C: [[-100, -80], [100, -80]], O: [[-133, -80], [-67, -80], [67, -80], [133, -80], [-90, 90], [90, 90]] };
      var MID = [[-152, -128], [152, -128], [0, 160]], near = ease(cyc / .3) * .4;
      ['H', 'C', 'O'].forEach(function (el) { from[el].forEach(function (f, k) { var g = to[el][k], fx = f[0], fy = f[1];
        if (el === 'O') { var m = MID[Math.floor(k / 2)]; fx -= m[0] * near; fy -= m[1] * near; }
        atom(c, X + lerp(fx, g[0], u2), Y + lerp(fy, g[1], u2), el, el === 'H' ? 14 : el === 'O' ? 21 : 19); }); });
      txt(c, u2 < .5 ? '파라핀의 한 도막 + 산소' : '이산화 탄소 + 물', X, Y + 205, '#ffd60a', 27);
    } else {
      txt(c, '돋보기를 양초의', X, Y - 8, '#8ea2b8', 30); txt(c, '여러 곳에 대 보세요', X, Y + 36, '#8ea2b8', 30);
    }
    c.restore();
    c.strokeStyle = zi >= 0 ? '#ffd60a' : 'rgba(255,255,255,.2)'; c.lineWidth = 5; c.beginPath(); c.arc(X, Y, R, 0, TAU); c.stroke();
    if (zi >= 0) txt(c, ZONE[zi].name + ' 크게 본 모형', X, 640, '#f5f5f7', 30);
  }
  function draw(c) {
    bg(c); candle(c); view(c);
    c.save(); c.translate(lens.x, lens.y);
    c.strokeStyle = '#d8e4f0'; c.lineWidth = 9; c.beginPath(); c.arc(0, 0, 46, 0, TAU); c.stroke(); c.fillStyle = 'rgba(170,215,255,.14)'; c.fill();
    c.strokeStyle = '#2997ff'; c.lineWidth = 17; c.lineCap = 'round'; c.beginPath(); c.moveTo(35, 35); c.lineTo(86, 86); c.stroke();
    c.restore();
    txt(c, '입자 모형 · 실제 분자는 더 길고, 눈에 보이지 않아요', 1100, 745, '#7f93a8', 20, 'right', 600);
  }
  var off = null;
  function down(x, y) { if (Math.hypot(x - lens.x, y - lens.y) < 70) off = { x: lens.x - x, y: lens.y - y }; else if (Math.hypot(x - lens.x - 66, y - lens.y - 66) < 60) off = { x: lens.x - x, y: lens.y - y }; else return false; drag = true; return true; }
  function move(x, y) { if (drag) lens = { x: clamp(x + off.x, 50, 520), y: clamp(y + off.y, 60, 700) }; }
  function up() { drag = null; }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, info: function () { return { n: Object.keys(said).length }; }, take: function () { return queue.splice(0); } };
}

window.RX1 = { createBench: createBench, createLens: createLens, createCandle: createCandle, flame: flameShape, atom: atom };
})();
