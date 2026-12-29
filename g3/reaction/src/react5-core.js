/* 화학 반응 5차시 · 교사 화면과 학생 태블릿이 함께 쓰는 실험 3가지 (원본: g3/reaction/src/react5-core.js)
   RX5.createPpt()   탐구 1 · 아이오딘화 칼륨 + 질산 은 (앙금 생성)
                     병 옆 손잡이를 끌어 두 수용액의 양을 5~10 mL 사이에서 고르고, 두 병을 끌어 전자저울에 올린다 → 반응 전 질량 기록
                     한 병을 들어 다른 병 쪽으로 가져가면 저절로 부어지고 빈 병은 실험대에 놓인다 → 노란색 앙금 → 빈 병도 저울에 다시 올리면 반응 후 질량 기록
   RX5.createEgg()   탐구 2 · 달걀 껍데기 + 묽은 염산 (기체 발생), 단단한 플라스틱병
                     뚜껑을 끌어 병 입구에 닫거나 저울 위 빈자리에 둔다 → 병을 옆으로 끌어 기울이면 유리병 속 염산이 쏟아져 반응
                     생긴 이산화 탄소 입자가 닫힌 병에서는 갇히고, 열린 병에서는 빠져나간다 → 저울 숫자와 질량-시간 그래프가 함께 변한다
   RX5.createNeut()  다르게 해 보기 · 수산화 나트륨(페놀프탈레인) + 묽은 염산. 기울이면 붉은색 → 무색, 질량은 그대로
   공통: step(dt) draw(c) down(x,y) move(x,y) up() reset() info() take()   ·  캔버스 좌표 1120×760
   과학 약속: 저울 숫자는 저울 위에 있는 것의 질량을 모두 더한 값이다. 물질을 옮기거나 섞어도 질량은 그대로 더해진다.
              기체 입자가 병 밖으로 나가 저울을 떠날 때만 숫자가 줄어든다. 병은 단단해 부풀지 않는다(부력 변화 없음).
   과장: 입자는 아주 크게, 수는 아주 적게 그린다. 반응 시간은 줄여서 보여 준다.
   이 차시에서 다루지 않는 것: 원자 모형으로 까닭 설명(6차시), 화학 반응식, 이온, 강철 솜 연소, 질량 계산 */
(function () {
var W = 1120, H = 760, TAU = 6.2832, DEG = Math.PI / 180;
var F = 'Pretendard Variable, system-ui, sans-serif';
function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#f5f5f7'; c.font = (wt || 700) + ' ' + (px || 28) + 'px ' + F; c.textAlign = al || 'center'; c.textBaseline = 'alphabetic'; c.fillText(s, x, y); }
function box(c, x, y, w, h, r, fill, stroke, lw) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 2; c.stroke(); } }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function lerp(a, b, u) { return a + (b - a) * u; }
function ease(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
function bg(c) { var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#101d2b'); g.addColorStop(1, '#0a131d'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function banner(c, s) { box(c, 20, 16, 1080, 58, 14, 'rgba(255,214,10,.12)', 'rgba(255,214,10,.4)', 2); var px = 26; c.font = '700 ' + px + 'px ' + F; while (px > 16 && c.measureText(s).width > 1040) { px--; c.font = '700 ' + px + 'px ' + F; } txt(c, s, 560, 55, '#ffd60a', px); }
function tag(c, s, x, y, col, px) { px = px || 20; c.font = '700 ' + px + 'px ' + F; var w = c.measureText(s).width + 20; box(c, x - w / 2, y - px * 1.05, w, px * 1.5, 9, 'rgba(10,16,24,.82)'); txt(c, s, x, y, col || '#f5f5f7', px); }
function g1(v) { return (Math.round(v * 10 + 1e-6) / 10).toFixed(1); }
function bench(c, y) { var g = c.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#3a3128'); g.addColorStop(1, '#241d17'); c.fillStyle = g; c.fillRect(0, y, W, H - y); c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(0, y, W, 3); }
/* 전자저울: 몸통(x0~x1, 접시 높이 py), 표시창에 저울 위 전체 질량 */
function balance(c, x0, x1, py, by, val, on) {
  box(c, x0 + 20, py + 6, x1 - x0 - 40, by - py - 6, 14, '#d9dde2', '#9aa3ad', 2);
  box(c, x0 + 20, by - 26, x1 - x0 - 40, 26, 10, '#c3c9d0');
  box(c, x0, py - 10, x1 - x0, 14, 7, '#eef1f4', '#aab3bd', 2);
  var cx = (x0 + x1) / 2, dw = 220, dy = py + 26;
  box(c, cx - dw / 2, dy, dw, 66, 10, '#1f2a1f', '#5a6a5a', 3);
  c.save(); c.font = '800 46px ui-monospace, Menlo, Consolas, monospace'; c.textAlign = 'right'; c.fillStyle = on ? '#c8ffb0' : '#6f8f6a'; c.fillText(val, cx + 58, dy + 51); c.restore();
  txt(c, 'g', cx + 84, dy + 50, on ? '#c8ffb0' : '#6f8f6a', 28, 'center', 800);
  txt(c, '전자저울', x1 - 70, by - 36, '#4a535c', 18, 'center', 800);
}
/* 이산화 탄소 분자 모형 O=C=O (탄소 회색, 산소 빨강, 글자 함께) */
function co2(c, x, y, a, s) {
  s = s || 1; c.save(); c.translate(x, y); c.rotate(a || 0); c.scale(s, s);
  [[-19, '#e5484d', 'O', 10], [19, '#e5484d', 'O', 10], [0, '#8d939a', 'C', 11]].forEach(function (q) {
    c.beginPath(); c.arc(q[0], 0, q[3], 0, TAU); c.fillStyle = q[1]; c.fill(); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 1.5; c.stroke();
    c.fillStyle = '#fff'; c.font = '800 12px ' + F; c.textAlign = 'center'; c.fillText(q[2], q[0], 4.5);
  });
  c.restore();
}

/* =====================================================================
   1. 앙금 생성 · 아이오딘화 칼륨 + 질산 은
   ===================================================================== */
function createPpt() {
  var BY0 = 670, PY = 548, BX0 = 110, BX1 = 690;           // 실험대 높이, 저울 접시 높이, 저울 좌우
  var PAN = [270, 530], DESK = [830, 1000];                 // 접시 위 자리, 실험대 위 자리 (병 가운데 x)
  var BW = 120, BH = 160, CAP = 24;                         // 병 크기, 병 하나의 들이(mL)
  var DEN = { ki: 1.036, ag: 1.042 }, GLASS = [23.05, 23.08];
  var S, queue = [], runs = 0, drag = null, t = 0;
  function bottle(i) { var k = i ? 'ag' : 'ki', v = 5, o = { i: i, k: k, g: GLASS[i], v: v, comp: {}, m: v * DEN[k], x: DESK[i], y: BY0, at: 'd' + i, tilt: 0, cloud: 0, sed: 0, mixT: 0 }; o.comp[k] = v; return o; }
  function reset() { S = { B: [bottle(0), bottle(1)], ph: 0, hold: 0, before: null, after: null, msg: '', msgT: 0, pour: null, auto: null, src: null }; drag = null; }
  function say(m, d) { S.msg = m; S.msgT = d || 3.6; }
  function onPan(b) { return b.at === 'p0' || b.at === 'p1'; }
  function reading() { var s = 0, n = 0; S.B.forEach(function (b) { if (onPan(b) && !(drag && drag.b === b)) { s += b.g + b.m; n++; } }); return { v: s, n: n }; }
  function vol(b) { var s = 0; for (var k in b.comp) s += b.comp[k]; return s; }
  function name(k) { return k === 'ki' ? '아이오딘화 칼륨' : '질산 은'; }
  function spots() { return [['p0', PAN[0], PY], ['p1', PAN[1], PY], ['d0', DESK[0], BY0], ['d1', DESK[1], BY0]]; }
  function free(id, me) { return !S.B.some(function (b) { return b !== me && b.at === id; }); }
  function mouth(b) { var a = b.tilt * DEG, cx = b.x, cy = b.y - BH / 2, dx = 0, dy = -BH / 2 - 4; return { x: cx + dx * Math.cos(a) - dy * Math.sin(a), y: cy + dx * Math.sin(a) + dy * Math.cos(a) }; }
  function grip(b) { var lv = b.y - 6 - vol(b) / CAP * 128; return { x: b.x + BW / 2 + 22, y: lv }; }
  /* 다른 병 쪽으로 가져가면: 붓는 자세 → 다 붓고 → 빈 병은 실험대에 내려놓음 */
  function startPour(b) { var o = S.B[1 - b.i]; b.at = 'air'; S.auto = { from: b, to: o, dir: b.x < o.x ? 1 : -1, back: null }; drag = null; }
  /* 큰 버튼: 다음 할 일을 한 번 누르면 실행 (병을 끌기 어려울 때) */
  var BTN = { x: 740, y: 210, w: 350, h: 120 };
  function freePan() { return spots().filter(function (s) { return s[0].charAt(0) === 'p' && !S.B.some(function (b) { return b.at === s[0] || (b.go && b.go[0] === s[0]); }); })[0]; }
  function toPan(b) { if (onPan(b) || b.go) return; var s = freePan(); if (!s) return; b.go = s; b.at = 'air'; }
  function busy() { return !!(S.auto || drag || S.B.some(function (b) { return b.go; })); }
  function action() {
    if (S.ph === 0 && S.B.some(function (b) { return !onPan(b); })) return { label: '두 병 저울에 올리기', run: function () { S.B.forEach(toPan); } };
    if (S.ph === 1) return { label: '▶ 붓기', run: function () { var a = S.B.filter(function (b) { return vol(b) > 0.01; })[0]; if (a) startPour(a); } };
    if (S.ph === 2 && !S.B.every(onPan)) return { label: '빈 병 저울에 올리기', run: function () { S.B.forEach(toPan); } };
    return null;
  }
  function autoStep(dt) {
    S.B.forEach(function (b) {
      if (!b.go) return; var k = Math.min(1, dt * 7); b.x += (b.go[1] - b.x) * k; b.y += (b.go[2] - b.y) * k;
      if (Math.hypot(b.go[1] - b.x, b.go[2] - b.y) < 4) { b.at = b.go[0]; b.x = b.go[1]; b.y = b.go[2]; b.go = null; }
    });
    var u = S.auto; if (!u) return; var A = u.from, T = u.to, k = Math.min(1, dt * 7);
    if (!u.back && S.ph === 2) { S.pour = null; u.back = spots().filter(function (s) { return s[0].charAt(0) === 'd' && free(s[0], A); })[0]; }
    var tx = u.back ? u.back[1] : T.x - u.dir * 82, ty = u.back ? u.back[2] : T.y - 170;
    A.x += (tx - A.x) * k; A.y += (ty - A.y) * k;
    if (Math.hypot(tx - A.x, ty - A.y) < 4) {
      if (u.back) { A.at = u.back[0]; A.x = tx; A.y = ty; S.auto = null; }
      else S.pour = { from: A, to: T, dir: u.dir };
    }
  }
  function step(dt) {
    t += dt; if (S.msgT > 0) S.msgT -= dt;
    autoStep(dt);
    S.B.forEach(function (b) {
      var want = 0;
      if (S.pour && S.pour.from === b) want = S.pour.dir * 112;
      b.tilt += (want - b.tilt) * Math.min(1, dt * 7);
      if (b.mixT > 0) { b.mixT += dt; b.cloud = Math.min(1, b.cloud + dt * 1.2); if (b.mixT > 3) b.sed = Math.min(1, b.sed + dt * .25); }
    });
    /* 붓기: 기울어진 병의 입구에서 다른 병으로 흘러든다 */
    S.flow = 0;
    if (S.pour && Math.abs(S.pour.from.tilt) > 80) {
      var A = S.pour.from, Bt = S.pour.to, va = vol(A);
      if (va > 0.001) {
        var dv = Math.min(va, 6 * dt), f = dv / va;
        for (var k in A.comp) { var d = A.comp[k] * f; A.comp[k] -= d; Bt.comp[k] = (Bt.comp[k] || 0) + d; }
        var dm = A.m * f; A.m -= dm; Bt.m += dm; S.flow = 1;
        if (Bt.comp.ki > 0 && Bt.comp.ag > 0 && !Bt.mixT) { Bt.mixT = .001; say('두 용액이 만나자 노란색 앙금이 생겨요', 4); }
        if (vol(A) < 0.02) { for (var q in A.comp) { Bt.comp[q] = (Bt.comp[q] || 0) + A.comp[q]; A.comp[q] = 0; } Bt.m += A.m; A.m = 0; if (S.ph === 1) { S.ph = 2; say('다 부었어요. 빈 병도 저울에 다시 올려요', 5); } }
      }
    }
    /* 기록: 두 병이 모두 접시 위에서 잠시 멈추면 */
    var both = S.B.every(function (b) { return onPan(b) && !(drag && drag.b === b); });
    if (both && (S.ph === 0 || S.ph === 2)) { S.hold += dt; if (S.hold > .7) record(); } else S.hold = 0;
  }
  function record() {
    var r = g1(reading().v);
    if (S.ph === 0) {
      S.before = r; S.ph = 1; S.vols = [S.B[0].comp.ki, S.B[1].comp.ag];
      queue.push('<b>① 반응 전</b> 아이오딘화 칼륨 ' + Math.round(S.vols[0]) + ' mL · 질산 은 ' + Math.round(S.vols[1]) + ' mL → 전체 <b>' + r + ' g</b>');
      say('반응 전 질량을 기록했어요. 이제 [붓기]를 눌러요', 6);
    } else {
      S.after = r; S.ph = 3; runs++;
      queue.push('<b>② 반응 후</b> 노란색 앙금 · 전체 <b>' + r + ' g</b> (반응 전 ' + S.before + ' g)');
      say('반응 후 전체 질량을 기록했어요. [처음으로]를 눌러 양을 바꿔 또 해 봐요', 7);
    }
  }
  function bannerText() {
    if (S.msgT > 0) return S.msg;
    if (S.ph === 0) return '병 옆 손잡이로 양(5~10 mL)을 정하고, 두 병을 끌어 저울 위에 올려요';
    if (S.ph === 1) return '[붓기]를 누르거나, 병을 눌러요';
    if (S.ph === 2) return '빈 병도 저울 위에 다시 올려요';
    return '반응 전 ' + S.before + ' g · 반응 후 ' + S.after + ' g · [처음으로]로 양을 바꿔 또 해요';
  }
  function liquidCol(b) {
    if (b.mixT) return 'rgba(245,214,90,' + (0.35 + 0.45 * b.cloud * (1 - b.sed * .5)) + ')';
    return 'rgba(190,220,255,.38)';
  }
  function drawBottle(c, b) {
    var a = b.tilt * DEG, cx = b.x, cy = b.y - BH / 2, v = vol(b);
    c.save(); c.translate(cx, cy); c.rotate(a);
    /* 병 안쪽(액체): 병 모양으로 자르고, 수면은 늘 수평 */
    c.save(); c.translate(0, 10); c.beginPath(); c.roundRect(-BW / 2 + 8, -(BH - 32) / 2, BW - 16, BH - 32, 10); c.clip();
    c.rotate(-a);
    var span = Math.abs((BH - 32) * Math.cos(a)) + Math.abs((BW - 16) * Math.sin(a)), frac = v / CAP;
    if (Math.abs(b.tilt) > 60) frac = Math.min(frac, .25);
    var top = span / 2 - frac * span;
    if (v > 0.01) {
      c.fillStyle = liquidCol(b); c.fillRect(-200, top, 400, 400);
      if (b.mixT) { /* 노란 앙금 알갱이 */
        for (var i = 0; i < 40 * b.cloud; i++) { var px = -44 + (((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*88)), py0 = top + 8 + (((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*Math.max(8, span / 2 - top - 10))), py = lerp(py0, span / 2 - 6 - (i % 4) * 3, b.sed); c.beginPath(); c.arc(px, py, 2.6, 0, TAU); c.fillStyle = '#e9b81c'; c.fill(); }
      }
      c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-200, top, 400, 2);
    }
    c.restore();
    /* 유리병 */
    c.lineWidth = 3.5; c.strokeStyle = 'rgba(220,240,255,.85)';
    c.beginPath(); c.roundRect(-BW / 2, -BH / 2 + 20, BW, BH - 20, 16); c.stroke();
    c.beginPath(); c.roundRect(-36, -BH / 2, 72, 24, 6); c.stroke();
    c.fillStyle = 'rgba(220,240,255,.08)'; c.fill();
    c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(-BW / 2 + 10, -BH / 2 + 34, 8, BH - 58);
    c.restore();
  }
  function draw(c) {
    bg(c); banner(c, bannerText()); bench(c, BY0);
    var r = reading();
    balance(c, BX0, BX1, PY, BY0, r.n ? g1(r.v) : '0.0', true);
    /* 실험대 자리 표시 */
    DESK.forEach(function (x, i) { if (free('d' + i)) { c.save(); c.setLineDash([8, 8]); box(c, x - BW / 2 - 6, BY0 - BH - 6, BW + 12, BH + 10, 14, null, 'rgba(255,255,255,.18)', 2); c.restore(); } });
    var held = drag ? drag.b : S.auto ? S.auto.from : null, order = S.B.slice().sort(function (p, q) { return held === p ? 1 : held === q ? -1 : 0; });
    order.forEach(function (b) {
      drawBottle(c, b);
      var lift = (drag && drag.b === b) || (S.auto && S.auto.from === b);
      if (!lift || Math.abs(b.tilt) < 30) {
        var lab = b.mixT ? '섞인 용액' : vol(b) < 0.05 ? '빈 병' : name(b.k);
        tag(c, lab, b.x, b.y - BH - 40, b.mixT ? '#ffe08a' : '#f5f5f7', 20);
        if (vol(b) >= 0.05) tag(c, Math.round(vol(b)) + ' mL', b.x, b.y - BH - 12, '#cfe0f1', 20);
      }
      if (S.ph === 0 && !onPan(b) && !lift) { var gp = grip(b); box(c, gp.x - 16, gp.y - 22, 32, 44, 10, 'rgba(41,151,255,.9)'); txt(c, '↕', gp.x, gp.y + 9, '#fff', 24, 'center', 800); }
    });
    if (S.flow && S.pour) { var m0 = mouth(S.pour.from), m1 = { x: S.pour.to.x, y: S.pour.to.y - BH + 30 }; c.strokeStyle = 'rgba(190,220,255,.7)'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(m0.x, m0.y); c.quadraticCurveTo(m0.x + (m1.x - m0.x) * .7, m0.y, m1.x, m1.y); c.stroke(); }
    S.B.forEach(function (b) { if (b.mixT && b.cloud > .5 && !(drag && drag.b === b)) { var tx = b.x + BW / 2 + 62; c.strokeStyle = '#ffe08a'; c.lineWidth = 2; c.beginPath(); c.moveTo(b.x + 30, b.y - 14); c.lineTo(tx - 50, b.y - 40); c.stroke(); tag(c, '노란색 앙금', tx, b.y - 34, '#ffe08a', 20); } });
    var act = !busy() && action();
    if (act) { box(c, BTN.x, BTN.y, BTN.w, BTN.h, 24, '#2997ff', 'rgba(255,255,255,.55)', 3); txt(c, act.label, BTN.x + BTN.w / 2, BTN.y + BTN.h / 2 + 13, '#fff', 34, 'center', 800); }
    txt(c, '병을 끌어 옮겨요', (DESK[0] + DESK[1]) / 2, BY0 + 40, '#9fb3c8', 20, 'center', 700);
    txt(c, '완성 ' + runs + '번', (DESK[0] + DESK[1]) / 2, BY0 + 72, '#9fb3c8', 20, 'center', 700);
  }
  function hitB(b, x, y) { return Math.abs(x - b.x) < BW / 2 + 6 && y < b.y + 4 && y > b.y - BH - 6; }
  function down(x, y) {
    if (S.auto || S.B.some(function (b) { return b.go; })) return false;
    var act = action(); if (act && x > BTN.x && x < BTN.x + BTN.w && y > BTN.y && y < BTN.y + BTN.h) { act.run(); return false; }
    if (S.ph === 0) for (var i = 0; i < 2; i++) { var b = S.B[i]; if (onPan(b)) continue; var gp = grip(b); if (Math.abs(x - gp.x) < 30 && Math.abs(y - gp.y) < 34) { drag = { b: b, grip: true }; return true; } }
    for (var j = 1; j >= 0; j--) { var bb = S.B[j]; if (hitB(bb, x, y)) { drag = { b: bb, dx: bb.x - x, dy: bb.y - y, x0: x, y0: y, moved: false }; return true; } }
    return false;
  }
  function move(x, y) {
    if (!drag) return; var b = drag.b;
    if (drag.grip) { var v = clamp(Math.round((b.y - 6 - y) / 128 * CAP), 5, 10); b.comp[b.k] = v; b.m = v * DEN[b.k]; return; }
    if (Math.hypot(x - drag.x0, y - drag.y0) > 14) drag.moved = true;
    b.x = clamp(x + drag.dx, 70, W - 70); b.y = clamp(y + drag.dy, BH + 90, BY0);
    var o = S.B[1 - b.i];
    if (vol(b) > 0.01 && Math.abs(b.x - o.x) < 210 && Math.abs(b.y - o.y) < 300) {
      if (S.ph === 0) { if (S.msgT <= 0) say('먼저 두 병을 저울에 올려 반응 전 질량을 재요', 3); }
      else if (S.ph === 1) startPour(b);
    }
  }
  function up() {
    if (!drag) return; var b = drag.b; S.pour = null;
    if (drag.grip) { drag = null; return; }
    if (!drag.moved) {                       // 끌지 않고 누르기만 함
      if (S.ph === 1 && vol(b) > 0.01) { startPour(b); return; }
      if ((S.ph === 0 || S.ph === 2) && !onPan(b)) { drag = null; toPan(b); return; }
    }
    var best = null, bd = 140; spots().forEach(function (s) { if (!free(s[0], b)) return; var d = Math.hypot(s[1] - b.x, s[2] - b.y); if (d < bd) { bd = d; best = s; } });
    if (!best) best = spots().filter(function (s) { return s[0] === b.at; })[0];
    b.at = best[0]; b.x = best[1]; b.y = best[2];
    drag = null;
  }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: reset, info: function () { return { n: runs }; }, take: function () { return queue.splice(0); } };
}

/* =====================================================================
   2·3. 플라스틱병 속 반응 (달걀 껍데기 + 염산 / 수산화 나트륨 + 염산)
   ===================================================================== */
function bottleLab(kind) {
  var EGG = kind === 'egg';
  var BY0 = 690, PY = 568, BX0 = 40, BX1 = 650;
  var CX = 250, BW = 230, BH = 300, MW = 150;               // 플라스틱병 (아래 가운데 CX, PY)
  var CAPON = { x: CX, y: PY - BH - 10 }, CAPOFF = { x: 548, y: PY - 16 };
  var IN = { l: CX - BW / 2 + 10, r: CX + BW / 2 - 10, t: PY - BH + 40, b: PY - 8 };
  var NG = 20, GM = 0.01;                                    // 그린 이산화 탄소 입자 수, 입자 하나가 나타내는 질량(g)
  var BASE = EGG ? 70.7 : 77.8, CAPM = 3.0;
  var GX = 690, GY = 104, GW = 400, GH = 440, TMAX = 24;   // 그래프
  var S, queue = [], done = {}, runs = 0, drag = null, t = 0;
  function reset() {
    S = { tilt: 0, cap: EGG ? 'off' : 'none', capX: CAPOFF.x, capY: CAPOFF.y, tip: 0, spilt: false, p: 0, pt: 0, parts: [], out: [], bub: [], esc: 0, spawned: 0,
      ph: 0, before: null, capAt: null, capChanged: false, graph: [], gt: 0, endT: 0, after: null, later: null, colorU: 0, msg: '', msgT: 0 };
    drag = null;
  }
  function say(m, d) { S.msg = m; S.msgT = d || 3.6; }
  function mass() { return BASE - S.esc * GM; }
  function closed() { return S.cap === 'on'; }
  function local2world(x, y) { var a = S.tilt * DEG, dx = x - CX, dy = y - PY; return { x: CX + dx * Math.cos(a) - dy * Math.sin(a), y: PY + dx * Math.sin(a) + dy * Math.cos(a) }; }
  function spawn() {
    var x = CX + 30 + Math.random() * 60, y = IN.b - 50;
    S.parts.push({ x: x, y: y, vx: (Math.random() - .5) * 160, vy: -60 - Math.random() * 80, a: Math.random() * 6, va: (Math.random() - .5) * 3 });
  }
  function step(dt) {
    t += dt; if (S.msgT > 0) S.msgT -= dt;
    if (!(drag && drag.what === 'bottle')) S.tilt += (0 - S.tilt) * Math.min(1, dt * 6);
    if (drag && drag.what === 'cap') { /* 들고 있는 동안 */ }
    else if (S.cap === 'on') { S.capX = CAPON.x; S.capY = CAPON.y; } else if (S.cap === 'off') { S.capX = CAPOFF.x; S.capY = CAPOFF.y; }
    /* 기울이면 안쪽 유리병이 넘어져 염산이 쏟아진다 */
    if (!S.spilt && Math.abs(S.tilt) > 20) {
      S.spilt = true; S.tipDir = S.tilt > 0 ? 1 : -1; S.before = g1(mass()); S.capAt = S.cap; S.ph = 1; S.gt = 0; S.graph = [[0, mass()]];
      queue.push('<b>① 반응 전</b> ' + (EGG ? (closed() ? '뚜껑 닫음' : '뚜껑 열어 둠') + ' · ' : '') + '전체 <b>' + S.before + ' g</b>');
      say(EGG ? '염산이 쏟아져 달걀 껍데기에 닿았어요' : '두 용액이 섞였어요', 4);
    }
    if (S.spilt) S.tip = Math.min(1, S.tip + dt * 2.5);
    if (S.ph >= 1 && S.ph < 3) {
      S.gt += dt;
      if (EGG) {
        S.p = Math.min(1, S.p + dt / 12);
        while (S.spawned < Math.round(S.p * NG)) { spawn(); S.spawned++; }
        if (Math.random() < dt * 14 * (1 - S.p) * S.tip) S.bub.push({ x: CX + 20 + Math.random() * 80, y: IN.b - 4, r: 2 + Math.random() * 3 });
      } else { S.colorU = Math.min(1, S.colorU + dt / 3); S.p = S.colorU; }
    } else if (S.ph === 3 && S.gt < 90) S.gt += dt;
    if (S.ph >= 1 && S.gt < 90 && S.gt - S.graph[S.graph.length - 1][0] >= .1) S.graph.push([S.gt, mass()]);
    S.bub.forEach(function (b) { b.y -= dt * 60; }); S.bub = S.bub.filter(function (b) { return b.y > IN.b - 30; });
    /* 이산화 탄소 입자: 병 안에서 튕기고, 뚜껑이 없으면 입구로 빠져나간다 */
    var mouthL = CX - MW / 2 + 12, mouthR = CX + MW / 2 - 12, gasB = IN.b - 34;
    S.parts.forEach(function (q) {
      if (!closed()) q.vy -= 110 * dt;
      q.x += q.vx * dt; q.y += q.vy * dt; q.a += q.va * dt;
      if (q.x < IN.l + 22) { q.x = IN.l + 22; q.vx = Math.abs(q.vx); } if (q.x > IN.r - 22) { q.x = IN.r - 22; q.vx = -Math.abs(q.vx); }
      if (q.y > gasB) { q.y = gasB; q.vy = -Math.abs(q.vy); }
      var inMouth = q.x > mouthL && q.x < mouthR;
      if (q.y < IN.t - 6) {
        if (closed() || !inMouth) { if (closed() && inMouth) { if (q.y < PY - BH + 24) { q.y = PY - BH + 24; q.vy = Math.abs(q.vy); } } else { q.y = IN.t - 6; q.vy = Math.abs(q.vy); if (!closed()) q.vx += (CX - q.x) * .8; } }
        else if (q.y >= PY - BH - 4) q.vy = Math.min(q.vy, -140);
        else { q.gone = true; var w = local2world(q.x, q.y); S.out.push({ x: w.x, y: w.y, vx: (Math.random() - .5) * 40 + 30, vy: -70 - Math.random() * 40, a: q.a, life: 3 }); S.esc++; }
      }
      var sp = Math.hypot(q.vx, q.vy); if (sp < 70) { q.vx *= 1.4; q.vy *= 1.4; } if (sp > 200) { q.vx *= .8; q.vy *= .8; }
    });
    S.parts = S.parts.filter(function (q) { return !q.gone; });
    S.out.forEach(function (q) { q.x += q.vx * dt; q.y += q.vy * dt; q.a += dt; q.life -= dt; }); S.out = S.out.filter(function (q) { return q.life > 0 && q.y > 104; });
    /* 끝: 반응이 끝나고 저울 숫자가 더 바뀌지 않으면 기록 */
    if (S.ph === 1 && S.p >= 1) { S.ph = 2; S.endT = 0; }
    if (S.ph === 2) { S.endT += dt; if (S.endT > (closed() || !EGG ? 1.5 : 1.2) && (closed() || !S.parts.length || S.endT > 8)) finish(); }
    if (S.ph === 3 && EGG && S.later && !S.later.done) { S.later.t += dt; if (!S.parts.length || S.later.t > 8) laterDone(); }
  }
  function finish() {
    S.ph = 3; S.after = g1(mass()); runs++;
    var same = S.after === S.before, d = g1(+S.before - +S.after);
    var mode = !EGG ? 'neut' : S.capChanged ? 'mix' : S.capAt === 'on' ? 'closed' : 'open'; done[mode] = 1;
    queue.push('<b>② 반응 후</b> ' + (EGG ? (S.capChanged ? '반응 중 뚜껑을 바꿈' : S.capAt === 'on' ? '뚜껑 닫음' : '뚜껑 열어 둠') + ' · ' : '붉은색 → 무색 · ') + '전체 <b>' + S.after + ' g</b> ' + (same ? '(반응 전과 같아요)' : '(반응 전보다 ' + d + ' g 줄었어요)'));
    say(EGG ? (closed() ? '반응이 끝났어요. 이제 뚜껑을 열면 어떻게 될까요?' : '반응이 끝났어요. [처음으로]로 뚜껑을 바꿔 또 해요') : '반응이 끝났어요. 반응 전과 후의 질량을 비교해요', 7);
  }
  function laterDone() { S.later.done = true; done.later = 1; queue.push('<b>③ 반응이 끝난 뒤 뚜껑을 열었더니</b> ' + S.later.from + ' g → <b>' + g1(mass()) + ' g</b>'); }
  function bannerText() {
    if (S.msgT > 0) return S.msg;
    if (S.ph === 0) return EGG ? '뚜껑을 닫을지 정해요. 그다음 병을 옆으로 끌어 기울여요' : '병을 옆으로 끌어 기울여 두 용액을 섞어요';
    if (S.ph < 3) return EGG ? (S.parts.length || S.p < 1 ? '기포가 생겨요. 저울 숫자와 그래프를 지켜봐요' : '거의 끝났어요') : '용액의 색이 변해요. 저울 숫자를 지켜봐요';
    return '반응 전 ' + S.before + ' g · 반응 후 ' + S.after + ' g · ' + (EGG ? '[처음으로]로 뚜껑을 바꿔 또 해요' : '[처음으로]로 다시 할 수 있어요');
  }
  function drawGraph(c) {
    box(c, GX - 20, GY - 24, GW + 40, GH + 100, 18, 'rgba(255,255,255,.045)', 'rgba(255,255,255,.14)', 2);
    txt(c, '저울 숫자의 변화', GX + GW / 2, GY + 10, '#f5f5f7', 24, 'center', 800);
    var x0 = GX + 64, y0 = GY + 54, w = GW - 84, h = GH - 84, lo = BASE - .3, hi = BASE + .1, tm = TMAX;
    if (S.graph.length) tm = Math.max(TMAX, S.graph[S.graph.length - 1][0] + 2);
    if (!S.graph.length) { c.save(); c.setLineDash([10, 9]); box(c, x0, y0, w, h, 12, null, 'rgba(255,255,255,.22)', 2); c.restore(); txt(c, '반응이 시작되면', x0 + w / 2, y0 + h / 2 - 6, '#9fb3c8', 22, 'center', 700); txt(c, '그래프가 그려져요', x0 + w / 2, y0 + h / 2 + 26, '#9fb3c8', 22, 'center', 700); return; }
    c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 1;
    for (var k = 0; k <= 4; k++) { var v = lo + k * .1, yy = y0 + h - (v - lo) / (hi - lo) * h; c.beginPath(); c.moveTo(x0, yy); c.lineTo(x0 + w, yy); c.stroke(); txt(c, g1(v), x0 - 8, yy + 7, '#9fb3c8', 18, 'right', 700); }
    c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0, y0 + h); c.lineTo(x0 + w, y0 + h); c.stroke();
    txt(c, '질량(g)', x0 + 4, y0 - 18, '#cfe0f1', 18, 'center', 700); txt(c, '시간 →', x0 + w - 30, y0 + h + 30, '#cfe0f1', 18, 'center', 700);
    c.strokeStyle = '#ffd60a'; c.lineWidth = 4; c.lineJoin = 'round'; c.beginPath();
    S.graph.forEach(function (p, i) { var xx = x0 + p[0] / tm * w, yy = y0 + h - (clamp(p[1], lo, hi) - lo) / (hi - lo) * h; if (i) c.lineTo(xx, yy); else c.moveTo(xx, yy); }); c.stroke();
    var l = S.graph[S.graph.length - 1]; c.beginPath(); c.arc(x0 + l[0] / tm * w, y0 + h - (clamp(l[1], lo, hi) - lo) / (hi - lo) * h, 7, 0, TAU); c.fillStyle = '#ffd60a'; c.fill();
    txt(c, '시간은 줄여서 보여 줘요', x0 + w / 2, y0 + h + 62, '#7f93a8', 17, 'center', 600);
  }
  function drawBottle(c) {
    var a = S.tilt * DEG;
    c.save(); c.translate(CX, PY); c.rotate(a); c.translate(-CX, -PY);
    /* 바닥 용액 */
    var ly = IN.b, lh = S.spilt ? 34 * S.tip + (EGG ? 0 : 20) : (EGG ? 0 : 20);
    if (lh > 0) {
      var col;
      if (EGG) col = 'rgba(190,220,255,.4)';
      else { var u = S.colorU; col = 'rgba(' + Math.round(lerp(225, 200, u)) + ',' + Math.round(lerp(45, 225, u)) + ',' + Math.round(lerp(110, 255, u)) + ',' + lerp(.75, .4, u) + ')'; }
      box(c, IN.l + 2, ly - lh, IN.r - IN.l - 4, lh, 8, col);
    }
    /* 달걀 껍데기 조각 */
    if (EGG) for (var i = 0; i < 7; i++) { var s = (11 + (i % 3) * 3) * (1 - S.p * .85), x = CX + 22 + i * 13, y = IN.b - 6 - (i % 2) * 7; if (s < 1) continue; c.beginPath(); c.moveTo(x - s, y + s * .4); c.lineTo(x - s * .2, y - s * .7); c.lineTo(x + s, y - s * .2); c.lineTo(x + s * .5, y + s * .6); c.closePath(); c.fillStyle = '#f3ead8'; c.fill(); c.strokeStyle = '#b9ab90'; c.lineWidth = 1.5; c.stroke(); }
    S.bub.forEach(function (b) { c.beginPath(); c.arc(b.x, b.y, b.r, 0, TAU); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 1.5; c.stroke(); });
    /* 안쪽 유리병 (염산) */
    c.save(); var gx = CX - 60, gy = IN.b, dir = S.tipDir || 1; c.translate(gx + (dir < 0 ? 96 * S.tip : 0), gy - 38 * S.tip); c.rotate(dir * S.tip * 90 * DEG);
    if (!S.spilt || S.tip < .6) { var fr = S.spilt ? 1 - S.tip / .6 : 1; box(c, -32, -8 - 56 * fr, 64, 56 * fr, 6, 'rgba(190,220,255,.4)'); }
    box(c, -38, -96, 76, 96, 10, 'rgba(220,240,255,.08)', 'rgba(220,240,255,.85)', 3); box(c, -24, -110, 48, 16, 4, null, 'rgba(220,240,255,.85)', 3);
    c.restore();
    /* 이산화 탄소 입자 (병 안) */
    S.parts.forEach(function (q) { co2(c, q.x, q.y, q.a, 1); });
    /* 플라스틱병 */
    c.lineWidth = 4; c.strokeStyle = 'rgba(200,230,255,.9)';
    c.beginPath(); c.moveTo(CX - MW / 2, PY - BH); c.lineTo(CX - MW / 2, PY - BH + 22); c.quadraticCurveTo(CX - BW / 2, PY - BH + 26, CX - BW / 2, PY - BH + 50); c.lineTo(CX - BW / 2, PY - 14); c.quadraticCurveTo(CX - BW / 2, PY, CX - BW / 2 + 14, PY); c.lineTo(CX + BW / 2 - 14, PY); c.quadraticCurveTo(CX + BW / 2, PY, CX + BW / 2, PY - 14); c.lineTo(CX + BW / 2, PY - BH + 50); c.quadraticCurveTo(CX + BW / 2, PY - BH + 26, CX + MW / 2, PY - BH + 22); c.lineTo(CX + MW / 2, PY - BH); c.stroke();
    c.fillStyle = 'rgba(200,230,255,.06)'; c.fill();
    c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(CX - BW / 2 + 12, PY - BH + 60, 9, BH - 90);
    if (S.cap === 'on' && !(drag && drag.what === 'cap')) drawCap(c, CAPON.x, CAPON.y);
    c.restore();
  }
  function drawCap(c, x, y) { box(c, x - 88, y - 16, 176, 30, 8, '#2f7de1', '#1b4f93', 3); for (var i = -70; i <= 70; i += 14) { c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(x + i, y - 12, 4, 22); } txt(c, '뚜껑', x, y + 9, '#fff', 18, 'center', 800); }
  function draw(c) {
    bg(c); banner(c, bannerText()); bench(c, BY0);
    var on = true;
    balance(c, BX0, BX1, PY, BY0, g1(mass() + 0), on);
    if (EGG && S.cap === 'off' && !(drag && drag.what === 'cap')) drawCap(c, CAPOFF.x, CAPOFF.y);
    if (EGG && S.cap !== 'on') { c.save(); c.setLineDash([8, 7]); box(c, CAPON.x - 92, CAPON.y - 20, 184, 38, 9, null, 'rgba(255,255,255,.3)', 2); c.restore(); }
    drawBottle(c);
    S.out.forEach(function (q) { c.save(); c.globalAlpha = clamp(q.life / 1.5, 0, 1); co2(c, q.x, q.y, q.a, 1); c.restore(); });
    if (drag && drag.what === 'cap') drawCap(c, S.capX, S.capY);
    /* 이름표 */
    if (EGG) {
      tag(c, closed() ? '뚜껑 닫음' : '뚜껑 열림', CX, PY - BH - 46, closed() ? '#9fd0ff' : '#ffd08a', 20);
      if (!S.spilt) { tag(c, '묽은 염산', CX - 58, IN.b - 130, '#cfe0f1', 18); tag(c, '달걀 껍데기', CX + 62, IN.b - 40, '#f3ead8', 18); }
      if (S.parts.length || S.out.length || S.spawned) tag(c, '이산화 탄소 입자 (크게 그림)', 140, 150, '#f5f5f7', 18);
    } else {
      if (!S.spilt) tag(c, '묽은 염산', CX - 58, IN.b - 130, '#cfe0f1', 18);
      tag(c, S.colorU > .95 ? '무색' : S.spilt ? '색이 변하는 중' : '붉은색 (페놀프탈레인)', CX + 40, IN.b - 50, '#f5f5f7', 18);
      tag(c, '묽은 수산화 나트륨 용액', CX, PY - BH - 46, '#f5f5f7', 18);
    }
    txt(c, EGG ? '뚜껑과 병을 끌어요' : '병을 옆으로 끌어요', GX + GW / 2, 664, '#9fb3c8', 20, 'center', 700);
    txt(c, '단단한 병이라 부풀지 않아요', GX + GW / 2, 698, '#9fb3c8', 18, 'center', 600);
    drawGraph(c);
  }
  function hitCap(x, y) { return Math.abs(x - S.capX) < 95 && Math.abs(y - S.capY) < 30; }
  function down(x, y) {
    if (EGG && hitCap(x, y)) { drag = { what: 'cap', dx: S.capX - x, dy: S.capY - y }; return true; }
    if (Math.abs(x - CX) < BW / 2 + 10 && y > PY - BH - 20 && y < PY + 10) { drag = { what: 'bottle', x0: x }; return true; }
    return false;
  }
  function move(x, y) {
    if (!drag) return;
    if (drag.what === 'cap') { S.capX = x + drag.dx; S.capY = y + drag.dy; return; }
    S.tilt = clamp((x - drag.x0) / 4, -32, 32);
  }
  function up() {
    if (!drag) return;
    if (drag.what === 'cap') {
      var was = S.cap, dOn = Math.hypot(S.capX - CAPON.x, S.capY - CAPON.y);
      S.cap = dOn < 110 ? 'on' : 'off';
      if (S.cap !== was) {
        if (S.ph === 1 || S.ph === 2) S.capChanged = true;
        if (S.ph === 3 && S.cap === 'off' && !S.later && S.parts.length) S.later = { from: g1(mass()), t: 0 };
        say(S.cap === 'on' ? '뚜껑을 닫았어요' : '뚜껑을 열었어요', 2.4);
      }
    }
    drag = null;
  }
  reset();
  return { step: step, draw: draw, down: down, move: move, up: up, reset: reset,
    info: function () { return { n: EGG ? Object.keys(done).length : runs }; }, take: function () { return queue.splice(0); } };
}

window.RX5 = { createPpt: createPpt, createEgg: function () { return bottleLab('egg'); }, createNeut: function () { return bottleLab('neut'); }, co2: co2, balance: balance, g1: g1 };
})();
