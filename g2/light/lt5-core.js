/* 빛과 파동 5차시 「물체의 색」 실험 도구 (전역 LT5) · 교사 화면과 학생 태블릿이 같이 씀
   createBox   : 흰 상자 바닥에 색종이를 끌어 넣고 흰색 빛을 비춰 종이가 반사하는 빛의 색 보기
   createStage : 조명(흰·빨강·초록·파랑)을 끌어 끼우고 딸기·선인장·화분·컵의 보이는 색 비교
   과학 약속: 빛의 삼원색과 같은 색의 물체만 다루는 단순 모형(실제 물감·종이는 다른 색도 조금 반사). 색에는 늘 이름을 함께 씀. 결과는 해 본 뒤에만.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
var LT5 = (function () {
  var TAU = 6.2832;
  var NAME = { R: '빨간색', G: '초록색', B: '파란색', W: '흰색', K: '검은색' };
  var HEX = { R: '#ff4a3d', G: '#2fd45a', B: '#3f8cff', W: '#f5f7fb', K: '#17181d' };
  function font(c, px, wt) { c.font = (wt || 800) + ' ' + px + 'px "Pretendard Variable",Pretendard,system-ui,sans-serif'; }
  function txt(c, s, x, y, col, px, al, wt) { font(c, px, wt); c.fillStyle = col || '#fff'; c.textAlign = al || 'center'; c.fillText(s, x, y); }
  function pill(c, s, x, y, col, px) { font(c, px); var w = c.measureText(s).width + 28, z = parseFloat((/([\d.]+)px/.exec(c.font) || [0, px])[1]); c.fillStyle = 'rgba(5,10,18,.9)'; c.beginPath(); c.roundRect(x - w / 2, y - z * 1.05, w, z * 1.5, 12); c.fill(); c.fillStyle = col; c.textAlign = 'center'; c.fillText(s, x, y); }
  function inB(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function ray(c, x1, y1, x2, y2, col, w, t) {
    var L = Math.hypot(x2 - x1, y2 - y1); if (L < 1) return; var ux = (x2 - x1) / L, uy = (y2 - y1) / L; c.save(); c.lineCap = 'round';
    c.strokeStyle = col; c.globalAlpha = .3; c.lineWidth = (w || 7) * 2.6; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.globalAlpha = 1; c.lineWidth = w || 7; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    var mx = x1 + ux * L * .56, my = y1 + uy * L * .56; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(mx + ux * 15, my + uy * 15); c.lineTo(mx - uy * 8, my + ux * 8); c.lineTo(mx + uy * 8, my - ux * 8); c.closePath(); c.fill();
    if (t != null) for (var d = (t * 140) % 60; d < L; d += 60) { c.beginPath(); c.arc(x1 + ux * d, y1 + uy * d, 3.4, 0, TAU); c.fill(); }
    c.restore();
  }
  /* 조명 light 아래에서 본 색 obj 의 겉보기 색 */
  function look(obj, light) { if (!light || obj === 'K') return 'K'; if (light === 'W') return obj; return obj === 'W' || obj === light ? light : 'K'; }
  var SH = { R: ['#ff9a8c', '#e8362a', '#8d120d'], G: ['#9af0a8', '#25b34a', '#0d5a25'], B: ['#9cc8ff', '#2d74e8', '#123a86'], W: ['#ffffff', '#e8ecf4', '#aab3c4'], K: ['#2b2e38', '#17181e', '#08090c'] };
  function fill(c, k, x, y, r) { var g = c.createRadialGradient(x - r * .35, y - r * .4, r * .08, x, y, r * 1.2); g.addColorStop(0, SH[k][0]); g.addColorStop(.5, SH[k][1]); g.addColorStop(1, SH[k][2]); return g; }
  function edge(c) { c.strokeStyle = 'rgba(180,200,235,.45)'; c.lineWidth = 2.5; c.stroke(); }
  /* 딸기: 열매(빨강) + 꼭지(초록) */
  function berry(c, x, y, r, light) {
    var a = look('R', light), g = look('G', light);
    c.beginPath(); c.moveTo(x, y + r * 1.15); c.bezierCurveTo(x - r * .75, y + r * .75, x - r * 1.2, y - r * .15, x - r * .8, y - r * .62); c.bezierCurveTo(x - r * .45, y - r * .95, x + r * .45, y - r * .95, x + r * .8, y - r * .62); c.bezierCurveTo(x + r * 1.2, y - r * .15, x + r * .75, y + r * .75, x, y + r * 1.15); c.closePath(); c.fillStyle = fill(c, a, x, y, r); c.fill(); edge(c);
    c.fillStyle = a === 'K' ? '#343844' : a === 'W' ? '#8a92a4' : 'rgba(255,240,200,.8)'; [[-.45, -.2], [0, -.3], [.45, -.2], [-.3, .2], [.25, .18], [0, .55], [-.55, .12], [.55, .12]].forEach(function (p) { c.beginPath(); c.ellipse(x + p[0] * r, y + p[1] * r, r * .035, r * .06, 0, 0, TAU); c.fill(); });
    c.beginPath(); c.moveTo(x, y - r * .7); for (var i = 0; i < 6; i++) { var an = -Math.PI + i * Math.PI / 5; c.quadraticCurveTo(x + Math.cos(an - .25) * r * .3, y - r * .72 + Math.sin(an) * r * .06, x + Math.cos(an) * r * .72, y - r * .62 + Math.sin(an) * r * .42); c.quadraticCurveTo(x + Math.cos(an + .3) * r * .25, y - r * .62, x, y - r * .7); } c.fillStyle = fill(c, g, x, y - r * .8, r * .7); c.fill(); edge(c);
    c.strokeStyle = SH[g][1]; c.lineWidth = r * .11; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y - r * .72); c.quadraticCurveTo(x + r * .05, y - r * 1.05, x + r * .22, y - r * 1.2); c.stroke();
  }
  /* 선인장(초록) */
  function cactus(c, x, y, k, light) {
    var g = look('G', light); c.save(); c.translate(x, y); c.scale(k, k);
    function stem(px, py, w, h) { c.beginPath(); c.roundRect(px - w / 2, py - h, w, h, w / 2); c.fillStyle = fill(c, g, px, py - h / 2, w); c.fill(); edge(c); }
    stem(-52, -30, 34, 76); c.fillStyle = SH[g][1]; c.fillRect(-52, -62, 40, 20); stem(52, -58, 34, 70); c.fillStyle = SH[g][1]; c.fillRect(14, -90, 40, 20); stem(0, 2, 66, 170);
    c.strokeStyle = g === 'K' ? '#3a3e4a' : g === 'W' ? '#8a92a4' : 'rgba(235,255,225,.8)'; c.lineWidth = 2.2; [[-14, -140], [14, -118], [-10, -90], [16, -62], [-16, -40], [6, -20], [-52, -88], [52, -108]].forEach(function (p) { c.beginPath(); c.moveTo(p[0] - 6, p[1] - 5); c.lineTo(p[0], p[1]); c.lineTo(p[0] + 6, p[1] - 5); c.stroke(); });
    c.restore();
  }
  /* 화분(파랑) */
  function pot(c, x, y, k, light) {
    var b = look('B', light); c.save(); c.translate(x, y); c.scale(k, k);
    c.beginPath(); c.moveTo(-66, 0); c.lineTo(66, 0); c.lineTo(48, 92); c.quadraticCurveTo(0, 104, -48, 92); c.closePath(); c.fillStyle = fill(c, b, 0, 40, 90); c.fill(); edge(c);
    c.beginPath(); c.roundRect(-76, -18, 152, 26, 8); c.fillStyle = fill(c, b, 0, -6, 90); c.fill(); edge(c); c.restore();
  }
  /* 흰 컵 */
  function cup(c, x, y, k, light) {
    var w = look('W', light); c.save(); c.translate(x, y); c.scale(k, k);
    c.strokeStyle = SH[w][1]; c.lineWidth = 14; c.beginPath(); c.arc(50, 56, 26, -1.5, 1.5); c.stroke();
    c.beginPath(); c.moveTo(-52, 0); c.lineTo(52, 0); c.lineTo(46, 104); c.quadraticCurveTo(0, 118, -46, 104); c.closePath(); c.fillStyle = fill(c, w, 0, 50, 90); c.fill(); edge(c);
    c.beginPath(); c.ellipse(0, 0, 52, 11, 0, 0, TAU); c.fillStyle = SH[w][2]; c.fill(); edge(c); c.restore();
  }

  function createBox() {
    var PAPER = ['R', 'G', 'B', 'W', 'K'], cur, drag, pos, recs, out, t = 0;
    var BOX = { x: 330, y: 190, w: 460, h: 350 };
    function home(i) { return { x: 40 + i * 214, y: 628, w: 190, h: 104 }; }
    function reset() { cur = null; drag = null; recs = []; out = []; }
    reset();
    function paper(c, k, x, y, w, h, label) { c.fillStyle = HEX[k]; c.beginPath(); c.roundRect(x, y, w, h, 10); c.fill(); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 3; c.stroke(); if (label) txt(c, label, x + w / 2, y + h / 2 + 10, k === 'W' || k === 'G' ? '#14181f' : '#fff', 28); }
    function draw(c) {
      c.fillStyle = '#0c1420'; c.fillRect(0, 0, 1120, 760);
      /* 흰 상자 단면: 안쪽 면은 종이가 반사한 빛의 색을 띰 */
      var inner = cur && cur !== 'K' ? HEX[cur] : null;
      c.fillStyle = '#2a3140'; c.fillRect(BOX.x, BOX.y, BOX.w, BOX.h);
      if (inner) { var g = c.createLinearGradient(0, BOX.y + BOX.h, 0, BOX.y); g.addColorStop(0, inner); g.addColorStop(1, inner); c.save(); c.globalAlpha = cur === 'W' ? .55 : .4; c.fillStyle = g; c.fillRect(BOX.x, BOX.y, BOX.w, BOX.h); c.restore(); }
      c.strokeStyle = '#eef2f8'; c.lineWidth = 16; c.beginPath(); c.moveTo(BOX.x + 180, BOX.y); c.lineTo(BOX.x, BOX.y); c.lineTo(BOX.x, BOX.y + BOX.h); c.moveTo(BOX.x + 280, BOX.y); c.lineTo(BOX.x + BOX.w, BOX.y); c.lineTo(BOX.x + BOX.w, BOX.y + BOX.h); c.stroke();
      /* 손전등 */
      c.fillStyle = '#8793a5'; c.beginPath(); c.roundRect(522, 40, 76, 100, 12); c.fill(); c.fillStyle = '#c9d2e0'; c.beginPath(); c.moveTo(512, 140); c.lineTo(608, 140); c.lineTo(596, 170); c.lineTo(524, 170); c.closePath(); c.fill();
      pill(c, '손전등 (흰색 빛)', 760, 96, '#fff', 28); pill(c, '흰 상자 (옆에서 자른 모습)', 180, 220, '#cfe0ff', 24);
      if (cur) {
        paper(c, cur, BOX.x + 40, BOX.y + BOX.h - 16, BOX.w - 80, 32);
        var py = BOX.y + BOX.h - 18;
        /* 흰색 빛 = 빨강·초록·파랑 빛이 함께 */
        ['R', 'G', 'B'].forEach(function (k, i) {
          var x0 = 540 + i * 20, x1 = 500 + i * 60; ray(c, x0, 172, x1, py, HEX[k], 6, t);
          if (cur === 'W' || cur === k) ray(c, x1, py, x1 + (i - 1) * 110 + (i === 1 ? 70 : 0), BOX.y + 70, HEX[k], 6, t);
        });
        var say = cur === 'W' ? '세 색의 빛을 모두 반사' : cur === 'K' ? '거의 반사하지 않고 흡수' : NAME[cur] + ' 빛을 반사, 나머지는 흡수';
        pill(c, say, 560, 590, cur === 'K' ? '#cfd6e6' : HEX[cur], 30);
      } else pill(c, '색종이를 끌어 상자 바닥에 놓아요', 560, 590, '#fff', 28);
      PAPER.forEach(function (k, i) { var h = home(i); if (!(drag === k)) paper(c, k, h.x, h.y, h.w, h.h, NAME[k]); });
      if (drag) paper(c, drag, pos.x - 95, pos.y - 52, 190, 104, NAME[drag]);
    }
    return {
      reset: reset, step: function (dt) { t += dt; }, draw: draw,
      down: function (x, y) { for (var i = 0; i < 5; i++) if (inB(home(i), x, y)) { drag = PAPER[i]; pos = { x: x, y: y }; return true; } return false; },
      move: function (x, y) { if (drag) pos = { x: x, y: y }; },
      up: function () {
        if (!drag) return; var k = drag; drag = null;
        if (pos.x > BOX.x - 40 && pos.x < BOX.x + BOX.w + 40 && pos.y > BOX.y && pos.y < 610) { cur = k; if (recs.indexOf(k) < 0) { recs.push(k); out.push('<b>' + NAME[k] + ' 종이</b> → ' + (k === 'W' ? '세 색 빛을 모두 <b>반사</b>' : k === 'K' ? '거의 반사 안 함(<b>흡수</b>)' : '<b>' + NAME[k] + ' 빛</b>을 반사')); } }
      },
      take: function () { var o = out; out = []; return o; },
      info: function () { return { n: recs.length }; }
    };
  }

  function createStage() {
    var LAMPS = ['W', 'R', 'G', 'B'], LN = { W: '흰색 조명', R: '빨간 조명', G: '초록 조명', B: '파란 조명' }, cur, drag, pos, recs, out;
    var SOCK = { x: 560, y: 110 };
    function home(i) { return { x: 62 + i * 262, y: 640, w: 210, h: 96 }; }
    function reset() { cur = null; drag = null; recs = []; out = []; }
    reset();
    function lamp(c, k, x, y) { c.fillStyle = '#59616f'; c.beginPath(); c.roundRect(x - 26, y - 46, 52, 26, 6); c.fill(); c.fillStyle = HEX[k]; c.beginPath(); c.arc(x, y, 30, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke(); }
    function name(k) { return k === 'K' ? '검게' : NAME[k]; }
    function draw(c) {
      c.fillStyle = '#06080d'; c.fillRect(0, 0, 1120, 760);
      if (cur) { var g = c.createRadialGradient(SOCK.x, SOCK.y, 10, SOCK.x, 420, 620); g.addColorStop(0, HEX[cur]); g.addColorStop(1, 'rgba(0,0,0,0)'); c.save(); c.globalAlpha = .2; c.fillStyle = g; c.fillRect(0, 0, 1120, 600); c.restore(); }
      c.fillStyle = '#151a24'; c.fillRect(0, 512, 1120, 60);
      berry(c, 160, 420, 84, cur); cactus(c, 420, 406, 1.05, cur); pot(c, 420, 420, 1, cur); cup(c, 740, 398, 1.02, cur); berry(c, 980, 440, 62, cur);
      c.strokeStyle = '#3c4556'; c.lineWidth = 8; c.beginPath(); c.moveTo(SOCK.x, 0); c.lineTo(SOCK.x, SOCK.y - 40); c.stroke();
      if (cur) lamp(c, cur, SOCK.x, SOCK.y); else { c.save(); c.setLineDash([9, 8]); c.strokeStyle = '#8fa4c2'; c.lineWidth = 4; c.beginPath(); c.arc(SOCK.x, SOCK.y, 36, 0, TAU); c.stroke(); c.restore(); }
      pill(c, cur ? LN[cur] : '전구를 끌어 끼워요', SOCK.x + 190, SOCK.y + 10, '#fff', 28);
      if (cur) { pill(c, '열매 ' + name(look('R', cur)), 160, 552, '#fff', 25); pill(c, '선인장 ' + name(look('G', cur)), 370, 552, '#fff', 25); pill(c, '화분 ' + name(look('B', cur)), 560, 552, '#fff', 25); pill(c, '컵 ' + name(look('W', cur)), 755, 552, '#fff', 25); pill(c, '꼭지 ' + name(look('G', cur)), 975, 552, '#fff', 25); }
      LAMPS.forEach(function (k, i) { var h = home(i); c.fillStyle = '#1d2a40'; c.beginPath(); c.roundRect(h.x, h.y, h.w, h.h, 16); c.fill(); c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2.5; c.stroke(); if (drag !== k) lamp(c, k, h.x + 48, h.y + 60); txt(c, LN[k], h.x + 138, h.y + 58, '#fff', 24); });
      if (drag) lamp(c, drag, pos.x, pos.y);
    }
    return {
      reset: reset, step: function () {}, draw: draw,
      down: function (x, y) { for (var i = 0; i < 4; i++) if (inB(home(i), x, y)) { drag = LAMPS[i]; pos = { x: x, y: y }; return true; } return false; },
      move: function (x, y) { if (drag) pos = { x: x, y: y }; },
      up: function () {
        if (!drag) return; var k = drag; drag = null;
        if (pos.y < 420) { cur = k; if (recs.indexOf(k) < 0) { recs.push(k); out.push('<b>' + LN[k] + '</b> : 열매 ' + name(look('R', k)) + ' · 선인장 ' + name(look('G', k)) + ' · 화분 ' + name(look('B', k)) + ' · 컵 ' + name(look('W', k))); } }
      },
      take: function () { var o = out; out = []; return o; },
      info: function () { return { n: recs.length }; }
    };
  }
  return { createBox: createBox, createStage: createStage, look: look, berry: berry, cactus: cactus, pot: pot, cup: cup, ray: ray, fill: fill, NAME: NAME, HEX: HEX };
})();
if (typeof window !== 'undefined') window.LT5 = LT5;
