/* 빛과 파동 8차시 「파동이 실어 나르는 것」 실험 도구 (전역 LT8) · 교사 화면과 학생 태블릿이 같이 씀
   createFloat : 막대로 물결을 만들어 멀리 떨어진 배가 흔들리는지 보기
   createEcho  : 배에서 신호를 보내 되돌아오는 시간으로 바다 바닥 알아내기
   과학 약속: 물은 물결을 따라 가지 않음. 신호는 느리게 바꿔 그림. 바닥 모양은 재기 전에는 보이지 않음.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
var LT8 = (function () {
  var TAU = 6.2831853;
  function font(c, px, wt) { c.font = (wt || 800) + ' ' + px + 'px "Pretendard Variable",Pretendard,system-ui,sans-serif'; }
  function txt(c, s, x, y, col, px, al) { font(c, px); c.fillStyle = col || '#fff'; c.textAlign = al || 'center'; c.fillText(s, x, y); }
  function pill(c, s, x, y, col, px) { font(c, px); var w = c.measureText(s).width + 28, z = parseFloat((/([\d.]+)px/.exec(c.font) || [0, px])[1]); c.fillStyle = 'rgba(5,10,18,.92)'; c.beginPath(); c.roundRect(x - w / 2, y - z * 1.05, w, z * 1.5, 12); c.fill(); c.fillStyle = col; c.textAlign = 'center'; c.fillText(s, x, y); }
  function btn(c, b, label, on) { c.fillStyle = on ? '#0a84ff' : '#1d2a40'; c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 16); c.fill(); c.strokeStyle = '#8fb4ff'; c.lineWidth = 3; c.stroke(); txt(c, label, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', 28); }
  function inB(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function boat(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s || 1, s || 1);
    c.fillStyle = '#c8553d'; c.beginPath(); c.moveTo(-62, -18); c.lineTo(62, -18); c.lineTo(40, 20); c.lineTo(-40, 20); c.closePath(); c.fill();
    c.fillStyle = '#f1e7d3'; c.fillRect(-22, -48, 40, 30); c.strokeStyle = '#f1e7d3'; c.lineWidth = 5; c.beginPath(); c.moveTo(30, -18); c.lineTo(30, -74); c.stroke();
    c.fillStyle = '#ffd60a'; c.beginPath(); c.moveTo(30, -74); c.lineTo(62, -64); c.lineTo(30, -54); c.closePath(); c.fill(); c.restore();
  }

  function createFloat() {
    var SURF = 360, X0 = 130, V = 230, CELL = 40, T = 1.1;
    var t, hist, bx, burst, amp, drag, hand, out, seen, tr;
    var BT = [{ x: 90, y: 640, w: 440, h: 86, a: 40, k: '살살 흔들기' }, { x: 590, y: 640, w: 440, h: 86, a: 80, k: '세게 흔들기' }];
    function reset() { t = 0; hist = [[0, 0]]; bx = 760; burst = null; amp = 40; drag = null; hand = 0; out = []; seen = {}; tr = null; }
    reset();
    function at(time) {
      if (time <= 0 || time <= hist[0][0]) return 0; var lo = 0, hi = hist.length - 1; if (time >= hist[hi][0]) return hist[hi][1];
      while (hi - lo > 1) { var m = (lo + hi) >> 1; if (hist[m][0] < time) lo = m; else hi = m; }
      var a = hist[lo], b = hist[hi]; return a[1] + (b[1] - a[1]) * (time - a[0]) / (b[0] - a[0] || 1);
    }
    function yAt(x) { return at(t - (x - X0) / V); }
    function step(dt) {
      t += dt;
      if (drag !== 'hand') {
        if (burst !== null) { var p = t - burst; hand = p < T * 3 ? amp * Math.sin(p * TAU / T) : 0; if (p >= T * 3) burst = null; }
        else { hand *= Math.max(0, 1 - dt * 6); if (Math.abs(hand) < .5) hand = 0; }
      }
      hist.push([t, hand]); while (hist.length > 2 && hist[1][0] < t - 6) hist.shift();
      var y = yAt(bx);
      if (tr) { tr.max = Math.max(tr.max, Math.abs(y)); if (Math.abs(y) > 8) { tr.on = true; tr.still = 0; } else if (tr.on) { tr.still += dt; if (tr.still > 1) {
        var w = Math.round(tr.max / CELL * 2) / 2 || .5, key = tr.name;
        out.push('<b>' + tr.name + '</b> : 멈춰 있던 배가 <b>' + w + '칸</b> 폭으로 흔들림 · 배를 따라간 물 <b>없음</b>'); seen[key] = 1; tr = null; } } }
    }
    function draw(c) {
      var x, y;
      var g = c.createLinearGradient(0, 0, 0, SURF); g.addColorStop(0, '#0c1824'); g.addColorStop(1, '#15304a'); c.fillStyle = g; c.fillRect(0, 0, 1120, 760);
      c.fillStyle = '#12456e'; c.beginPath(); c.moveTo(0, 590); c.lineTo(0, SURF + yAt(X0)); for (x = X0; x <= 1120; x += 6) c.lineTo(x, SURF + yAt(x)); c.lineTo(1120, 590); c.closePath(); c.fill();
      c.strokeStyle = '#9fd3ff'; c.lineWidth = 5; c.beginPath(); c.moveTo(X0, SURF + yAt(X0)); for (x = X0; x <= 1120; x += 6) c.lineTo(x, SURF + yAt(x)); c.stroke();
      /* 물 속 표시 점: 제자리에서 오르내림 */
      for (x = 250; x <= 1050; x += 130) { y = SURF + 70 + yAt(x) * .6; c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(x, y, 9, 0, TAU); c.fill(); c.strokeStyle = 'rgba(255,214,10,.45)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, SURF + 40); c.lineTo(x, SURF + 130); c.stroke(); }
      c.strokeStyle = '#d8c9b0'; c.lineWidth = 14; c.beginPath(); c.moveTo(X0 - 40, 180 + hand); c.lineTo(X0, SURF + hand - 10); c.stroke();
      c.fillStyle = '#ff8a3d'; c.beginPath(); c.arc(X0, SURF + hand, 32, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke();
      pill(c, '손잡이', X0 - 30, 150 + hand, '#fff', 26);
      boat(c, bx, SURF + yAt(bx) - 16);
      pill(c, '배', bx, SURF + yAt(bx) - 120, '#ffd60a', 28);
      pill(c, '물통을 옆에서 본 모습', 560, 50, '#cfe0ff', 26);
      txt(c, '손잡이를 흔들거나 단추를 눌러요 · 배는 옆으로 옮길 수 있어요', 560, 622, '#8fa4c2', 26);
      btn(c, BT[0], BT[0].k); btn(c, BT[1], BT[1].k);
    }
    return {
      reset: reset, step: step, draw: draw,
      down: function (x, y) {
        for (var i = 0; i < 2; i++) if (inB(BT[i], x, y)) { if (burst !== null || Math.abs(yAt(bx)) > 8) return false; amp = BT[i].a; burst = t; tr = { name: BT[i].k, max: 0, on: false, still: 0 }; return false; }
        if (Math.abs(x - X0) < 80 && Math.abs(y - (SURF + hand)) < 90) { drag = 'hand'; burst = null; tr = { name: '손으로 흔들기', max: 0, on: false, still: 0 }; return true; }
        if (Math.abs(x - bx) < 80 && Math.abs(y - (SURF + yAt(bx) - 30)) < 90) { drag = 'boat'; return true; }
        return false;
      },
      move: function (x, y) { if (drag === 'hand') hand = Math.max(-90, Math.min(90, y - SURF)); else if (drag === 'boat') { bx = Math.max(330, Math.min(1040, x)); tr = null; } },
      up: function () { drag = null; },
      take: function () { var o = out; out = []; return o; },
      info: function () { var n = 0; for (var k in seen) n++; return { n: n }; }
    };
  }

  function bed(x) { return 500 + 70 * Math.sin((x - 60) / 190) + 30 * Math.sin(x / 71) - (x > 700 ? 60 * Math.exp(-Math.pow((x - 860) / 90, 2)) : 0); }
  var FISH = { x0: 390, x1: 500, y: 330 };
  function hitY(x) { return x > FISH.x0 && x < FISH.x1 ? FISH.y : bed(x); }
  function createEcho() {
    var SEA = 170, SP = 330, bx, sig, pts, drag, out, last;
    var SEND = { x: 360, y: 668, w: 400, h: 78 };
    function reset() { bx = 160; sig = null; pts = []; drag = false; out = []; last = null; }
    reset();
    function done() { return pts.length >= 6; }
    function step(dt) {
      if (!sig) return; sig.t += dt;
      var d = sig.hy - SEA, one = d / SP;
      if (sig.t >= one * 2) {
        var time = Math.round(one * 2 * 10) / 10; last = time;
        var near = -1; pts.forEach(function (p, i) { if (Math.abs(p.x - sig.x) < 45) near = i; });
        var fish = sig.hy === FISH.y, p = { x: sig.x, y: sig.hy, fish: fish };
        if (near >= 0) pts[near] = p; else pts.push(p);
        out.push('<b>' + pts.length + '번 자리</b> : 되돌아온 시간 <b>' + time.toFixed(1) + '</b>' + (fish ? ' · 주변보다 훨씬 <b>짧아요</b>' : ''));
        sig = null;
      }
    }
    function draw(c) {
      var i, x;
      c.fillStyle = '#15304a'; c.fillRect(0, 0, 1120, SEA);
      var g = c.createLinearGradient(0, SEA, 0, 650); g.addColorStop(0, '#0f4266'); g.addColorStop(1, '#04121f'); c.fillStyle = g; c.fillRect(0, SEA, 1120, 650 - SEA);
      c.fillStyle = '#070b12'; c.fillRect(0, 650, 1120, 110);
      c.strokeStyle = '#9fd3ff'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, SEA); c.lineTo(1120, SEA); c.stroke();
      if (done()) { c.fillStyle = 'rgba(155,115,75,.75)'; c.beginPath(); c.moveTo(0, 650); for (x = 0; x <= 1120; x += 8) c.lineTo(x, bed(x)); c.lineTo(1120, 650); c.closePath(); c.fill();
        for (i = 0; i < 8; i++) { var fx = FISH.x0 + 12 + (i % 4) * 28, fy = FISH.y + 6 + Math.floor(i / 4) * 24; c.fillStyle = 'rgba(210,230,255,.85)'; c.beginPath(); c.ellipse(fx, fy, 11, 6, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(fx + 10, fy); c.lineTo(fx + 19, fy - 6); c.lineTo(fx + 19, fy + 6); c.closePath(); c.fill(); } }
      else txt(c, '바다 속은 어두워서 보이지 않아요', 560, 636, '#6f87a8', 26);
      pts.forEach(function (p) { c.fillStyle = p.fish ? '#ff8a3d' : '#ffd60a'; c.beginPath(); c.arc(p.x, p.y, 11, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.stroke(); });
      boat(c, bx, SEA - 12);
      if (sig) {
        var d = sig.hy - SEA, one = d / SP, back = sig.t > one, yy = back ? sig.hy - (sig.t - one) * SP : SEA + sig.t * SP;
        c.strokeStyle = back ? '#7cf29a' : '#59c8ff'; c.lineWidth = 7;
        for (i = 0; i < 3; i++) { var ry = yy + (back ? i * 16 : -i * 16); if (ry < SEA || ry > sig.hy) continue; c.globalAlpha = 1 - i * .3; c.beginPath(); c.arc(sig.x, back ? ry + 34 : ry - 34, 44, back ? Math.PI * 1.25 : Math.PI * .25, back ? Math.PI * 1.75 : Math.PI * .75); c.stroke(); }
        c.globalAlpha = 1;
      }
      var tv = sig ? sig.t : last || 0;
      pill(c, '되돌아오는 데 걸린 시간 (느리게 바꾼 값)', 330, 48, '#cfe0ff', 26);
      c.fillStyle = '#26364f'; c.fillRect(640, 28, 340, 24); c.fillStyle = sig ? '#59c8ff' : '#7cf29a'; c.fillRect(640, 28, 340 * Math.min(1, tv / 3.2), 24);
      txt(c, tv ? tv.toFixed(1) : '–', 1040, 52, '#fff', 34);
      txt(c, done() ? '점들을 이으니 바닥 모양이 드러났어요' : '배를 끌어 옮기고 신호를 보내요 (6곳)', 560, 98, done() ? '#7cf29a' : '#8fa4c2', 28);
      btn(c, SEND, sig ? '되돌아오는 중…' : '아래로 신호 보내기', !!sig);
    }
    return {
      reset: reset, step: step, draw: draw,
      down: function (x, y) {
        if (inB(SEND, x, y)) { if (!sig) sig = { x: bx, hy: hitY(bx), t: 0 }; return false; }
        if (!sig && Math.abs(x - bx) < 90 && y > 60 && y < 230) { drag = true; return true; }
        return false;
      },
      move: function (x) { if (drag) bx = Math.max(70, Math.min(1050, x)); },
      up: function () { drag = false; },
      take: function () { var o = out; out = []; return o; },
      info: function () { return { n: pts.length }; }
    };
  }
  return { createFloat: createFloat, createEcho: createEcho, boat: boat };
})();
if (typeof window !== 'undefined') window.LT8 = LT8;
