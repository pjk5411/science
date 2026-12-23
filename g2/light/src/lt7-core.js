/* 빛과 파동 7차시 「파동의 발생과 전달」 실험 도구 (전역 LT7) · 교사 화면과 학생 태블릿이 같이 씀
   createRope    : 용수철(위에서 본 모습) 끝을 흔들어 파동을 보내고 리본이 어떻게 움직이는지 보기
   createMeasure : 멈춘 파동 그림에서 두 점을 끌어 놓아 길이 재기(파장·진폭)
   과학 약속: 매질의 각 점은 제자리에서 흔들릴 뿐 파동을 따라가지 않음. 끝에서의 반사는 그리지 않음. 결과 글은 해 본 뒤에만.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
var LT7 = (function () {
  var TAU = 6.2831853;
  function font(c, px, wt) { c.font = (wt || 800) + ' ' + px + 'px "Pretendard Variable",Pretendard,system-ui,sans-serif'; }
  function txt(c, s, x, y, col, px, al) { font(c, px); c.fillStyle = col || '#fff'; c.textAlign = al || 'center'; c.fillText(s, x, y); }
  function pill(c, s, x, y, col, px) { font(c, px); var w = c.measureText(s).width + 28, z = parseFloat((/([\d.]+)px/.exec(c.font) || [0, px])[1]); c.fillStyle = 'rgba(5,10,18,.92)'; c.beginPath(); c.roundRect(x - w / 2, y - z * 1.05, w, z * 1.5, 12); c.fill(); c.fillStyle = col; c.textAlign = 'center'; c.fillText(s, x, y); }
  function btn(c, b, label, on) { c.fillStyle = on ? '#0a84ff' : '#1d2a40'; c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 16); c.fill(); c.strokeStyle = '#8fb4ff'; c.lineWidth = 3; c.stroke(); txt(c, label, b.x + b.w / 2, b.y + b.h / 2 + 11, '#fff', 28); }
  function inB(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  /* 용수철: yf(x) 모양을 따라 감긴 선 */
  function spring(c, x0, x1, yf, r) {
    for (var pass = 0; pass < 2; pass++) {
      c.strokeStyle = pass ? '#e8edf5' : '#7c8798'; c.lineWidth = pass ? 3.5 : 6; c.beginPath();
      for (var s = 0, x = x0; x <= x1; s++, x += 2) { var a = (x - x0) * TAU / 30, px = x + Math.sin(a) * 9, py = yf(x) - Math.cos(a) * r; if (s) c.lineTo(px, py); else c.moveTo(px, py); }
      c.stroke();
    }
  }
  function ribbon(c, x, y, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, 14, 0, TAU); c.fill(); c.beginPath(); c.moveTo(x, y); c.lineTo(x - 26, y + 54); c.lineTo(x - 2, y + 40); c.lineTo(x + 20, y + 58); c.closePath(); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y, 14, 0, TAU); c.stroke(); }

  function createRope() {
    var X0 = 110, MID = 340, V = 300, CELL = 50, T = 1.2;
    var t, hist, rib, big, auto, pulse, drag, hand, out, recs, tr;
    var BT = [{ x: 40, y: 640, w: 330, h: 86, k: 'one' }, { x: 395, y: 640, w: 330, h: 86, k: 'auto' }, { x: 750, y: 640, w: 330, h: 86, k: 'big' }];
    function reset() { t = 0; hist = [[0, 0]]; rib = 520; big = false; auto = null; pulse = null; drag = null; hand = 0; out = []; recs = 0; tr = { on: false, max: 0, min: 0, still: 0, time: 0, how: '' }; }
    reset();
    function amp() { return big ? 2 * CELL : CELL; }
    function at(time) {
      if (time <= 0) return 0; var lo = 0, hi = hist.length - 1; if (time >= hist[hi][0]) return hist[hi][1];
      if (time <= hist[0][0]) return 0;
      while (hi - lo > 1) { var m = (lo + hi) >> 1; if (hist[m][0] < time) lo = m; else hi = m; }
      var a = hist[lo], b = hist[hi]; return a[1] + (b[1] - a[1]) * (time - a[0]) / (b[0] - a[0] || 1);
    }
    function yAt(x) { return at(t - (x - X0) / V); }
    function step(dt) {
      t += dt;
      if (drag !== 'hand') {
        if (auto !== null) hand = amp() * Math.sin((t - auto) * TAU / T);
        else if (pulse !== null) { var p = t - pulse; hand = p < T ? amp() * Math.sin(p * TAU / T) : 0; if (p >= T) pulse = null; }
        else hand *= Math.max(0, 1 - dt * 6);
        if (Math.abs(hand) < .3 && auto === null && pulse === null) hand = 0;
      }
      hist.push([t, hand]); while (hist.length > 2 && hist[1][0] < t - 5) hist.shift();
      /* 리본 관찰: 파동이 지나간 뒤 기록 */
      var y = yAt(rib);
      if (Math.abs(y) > 8) { if (!tr.on) tr = { on: true, max: 0, min: 0, still: 0, time: 0, how: auto !== null ? '계속 흔들기' : drag === 'hand' || tr.drag ? '손으로 흔들기' : '한 번 흔들기', done: false }; tr.still = 0; }
      if (tr.on) {
        tr.time += dt; tr.max = Math.max(tr.max, y); tr.min = Math.min(tr.min, y);
        var w = Math.max(.5, Math.round(Math.max(tr.max, -tr.min) / CELL * 2) / 2);
        if (auto !== null && tr.time > 2.6 && !tr.done) { tr.done = true; recs++; out.push('<b>계속 흔들기</b> : 리본은 <b>제자리에서</b> 되풀이해 흔들려요. 옆으로 간 거리 <b>0칸</b>'); }
        if (Math.abs(y) <= 8) { tr.still += dt; if (tr.still > .8) { if (!tr.done) { recs++; out.push('<b>' + tr.how + '</b> : 리본이 흔들린 폭 <b>' + w + '칸</b> · 옆으로 간 거리 <b>0칸</b>'); } tr = { on: false }; } }
      }
    }
    function draw(c) {
      c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
      c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 1.5;
      for (var x = X0; x <= 1120; x += CELL) { c.beginPath(); c.moveTo(x, 90); c.lineTo(x, 590); c.stroke(); }
      for (var y = MID - 250; y <= MID + 250; y += CELL) { c.beginPath(); c.moveTo(0, y); c.lineTo(1120, y); c.stroke(); }
      pill(c, '용수철을 위에서 본 모습', 560, 44, '#cfe0ff', 26);
      c.save(); c.setLineDash([10, 9]); c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.beginPath(); c.moveTo(rib, 110); c.lineTo(rib, 580); c.stroke(); c.restore();
      pill(c, '리본의 처음 자리', rib, 108, '#ffd60a', 24);
      spring(c, X0, 1130, function (x) { return MID + yAt(x); }, 24);
      ribbon(c, rib, MID + yAt(rib), '#ff5a8a');
      c.fillStyle = '#e0b48c'; c.beginPath(); c.arc(X0 - 30, MID + hand, 34, 0, TAU); c.fill(); c.fillStyle = '#4f6d9a'; c.fillRect(0, MID + hand - 24, X0 - 52, 48);
      pill(c, '손', X0 - 40, MID + hand - 56, '#fff', 26);
      txt(c, '손을 위아래로 끌어 흔들거나 단추를 눌러요', 560, 620, '#8fa4c2', 26);
      btn(c, BT[0], '한 번 흔들기'); btn(c, BT[1], auto !== null ? '그만 흔들기' : '계속 흔들기', auto !== null); btn(c, BT[2], big ? '폭: 크게' : '폭: 작게');
    }
    return {
      reset: reset, step: step, draw: draw,
      down: function (x, y) {
        for (var i = 0; i < 3; i++) if (inB(BT[i], x, y)) {
          if (BT[i].k === 'one') { auto = null; pulse = t; tr = { on: false }; }
          else if (BT[i].k === 'auto') { auto = auto === null ? t : null; pulse = null; tr = { on: false }; }
          else big = !big;
          return false;
        }
        if (x < 210 && Math.abs(y - (MID + hand)) < 90) { drag = 'hand'; auto = null; pulse = null; tr = { on: false, drag: true }; return true; }
        if (Math.abs(x - rib) < 60 && Math.abs(y - (MID + yAt(rib))) < 90) { drag = 'rib'; return true; }
        return false;
      },
      move: function (x, y) { if (drag === 'hand') hand = Math.max(-2 * CELL, Math.min(2 * CELL, y - MID)); else if (drag === 'rib') { rib = Math.max(260, Math.min(960, x)); tr = { on: false }; } },
      up: function () { drag = null; },
      take: function () { var o = out; out = []; return o; },
      info: function () { return { n: recs }; }
    };
  }

  var WAVES = [{ A: 3, L: 8 }, { A: 2, L: 12 }, { A: 4, L: 6 }];
  function createMeasure() {
    var G = 40, X0 = 80, MID = 340, N = 24, w, pts, drag, out, seen, msg;
    var NEXT = { x: 750, y: 646, w: 330, h: 80 };
    function reset() { w = 0; place(); out = []; seen = {}; }
    function place() { pts = [{ x: 150, y: 686, s: null, n: '가' }, { x: 290, y: 686, s: null, n: '나' }]; drag = null; msg = null; }
    reset();
    /* 점 고르는 자리: 마루(c)·골(t)·그 아래 진동 중심(f)·파동이 중심을 지나는 곳(z) · u 는 칸 */
    function spots() {
      var W = WAVES[w], q = W.L / 4, list = [], i, u;
      for (i = 0; (u = i * q) <= N; i++) {
        var m = i % 4;
        if (m === 1) { list.push({ u: u, v: W.A, k: 'c' }); list.push({ u: u, v: 0, k: 'f' }); }
        else if (m === 3) { list.push({ u: u, v: -W.A, k: 't' }); list.push({ u: u, v: 0, k: 'f' }); }
        else list.push({ u: u, v: 0, k: 'z' });
      }
      return list;
    }
    function judge() {
      var a = pts[0].s, b = pts[1].s, W = WAVES[w]; if (!a || !b) { msg = null; return; }
      if (a.u > b.u) { var tmp = a; a = b; b = tmp; }
      var du = b.u - a.u, kk = a.k + b.k, NM = { c: '마루', t: '골' }, key = null, s, good = false;
      if (du === 0 && (kk === 'cf' || kk === 'fc' || kk === 'tf' || kk === 'ft')) { key = 'amp' + w; good = true; s = '진동 중심 ↔ ' + (kk.indexOf('c') >= 0 ? '마루' : '골') + ' : 진폭 ' + W.A + '칸'; }
      else if ((kk === 'cc' || kk === 'tt') && du === W.L) { key = 'len' + w; good = true; s = '이웃한 ' + NM[a.k] + ' ↔ ' + NM[a.k] + ' : 파장 ' + W.L + '칸'; }
      else if (kk === 'cc' || kk === 'tt') s = '한 칸 건너뛰었어요. 이웃한 ' + NM[a.k] + '끼리 재요';
      else if ((kk === 'ct' || kk === 'tc') && du === W.L / 2) s = '마루 ↔ 골의 옆 거리는 파장의 절반이에요';
      else s = '파장이나 진폭이 아니에요. 다른 두 점을 골라 봐요';
      msg = { s: s, good: good };
      if (good && !seen[key]) { seen[key] = 1; out.push('<b>파동 ' + (w + 1) + '</b> · ' + s); }
    }
    function XY(s) { return { x: X0 + s.u * G, y: MID - s.v * G }; }
    function draw(c) {
      var W = WAVES[w], i;
      c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
      c.strokeStyle = 'rgba(255,255,255,.1)'; c.lineWidth = 1.5;
      for (i = 0; i <= N; i++) { c.beginPath(); c.moveTo(X0 + i * G, MID - 5 * G); c.lineTo(X0 + i * G, MID + 5 * G); c.stroke(); }
      for (i = -5; i <= 5; i++) { c.beginPath(); c.moveTo(X0, MID - i * G); c.lineTo(X0 + N * G, MID - i * G); c.stroke(); }
      c.save(); c.setLineDash([14, 10]); c.strokeStyle = '#ffd60a'; c.lineWidth = 3; c.beginPath(); c.moveTo(X0, MID); c.lineTo(X0 + N * G, MID); c.stroke(); c.restore();
      pill(c, '멈춘 파동 ' + (w + 1) + ' · 노란 점선은 진동 중심', 560, 62, '#cfe0ff', 26);
      c.strokeStyle = '#59c8ff'; c.lineWidth = 7; c.lineJoin = 'round'; c.beginPath();
      for (var x = 0; x <= N * G; x += 4) { var y = MID - W.A * G * Math.sin(TAU * x / (W.L * G)); if (x) c.lineTo(X0 + x, y); else c.moveTo(X0 + x, y); }
      c.stroke();
      if (drag !== null) spots().forEach(function (s) { var p = XY(s); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(p.x, p.y, 7, 0, TAU); c.fill(); });
      if (pts[0].s && pts[1].s && msg) { c.strokeStyle = msg.good ? '#7cf29a' : '#ffb4a8'; c.lineWidth = 6; c.beginPath(); c.moveTo(pts[0].x, pts[0].y); c.lineTo(pts[1].x, pts[1].y); c.stroke(); }
      if (msg) pill(c, msg.s, 560, 600, msg.good ? '#7cf29a' : '#ffb4a8', 28);
      else txt(c, '점 가, 나를 파동 위로 끌어 놓아요', 560, 600, '#8fa4c2', 28);
      pts.forEach(function (p, i) { c.fillStyle = i ? '#ff8a3d' : '#ff5a8a'; c.beginPath(); c.arc(p.x, p.y, 25, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke(); txt(c, p.n, p.x, p.y + 10, '#fff', 26); });
      btn(c, NEXT, '다른 파동 보기');
    }
    return {
      reset: reset, step: function () {}, draw: draw,
      down: function (x, y) {
        if (inB(NEXT, x, y)) { w = (w + 1) % WAVES.length; place(); return false; }
        var best = null, bd = 60; pts.forEach(function (p, i) { var d = Math.hypot(x - p.x, y - p.y); if (d <= bd) { bd = d; best = i; } });
        if (best === null) return false; drag = best; msg = null; return true;
      },
      move: function (x, y) { if (drag === null) return; var p = pts[drag]; p.x = Math.max(30, Math.min(1090, x)); p.y = Math.max(60, Math.min(730, y)); p.s = null; },
      up: function () {
        if (drag === null) return; var p = pts[drag], best = null, bd = 34;
        spots().forEach(function (s) { var q = XY(s), d = Math.hypot(p.x - q.x, p.y - q.y); if (d < bd) { bd = d; best = s; } });
        if (best) { var q = XY(best); p.x = q.x; p.y = q.y; p.s = best; }
        drag = null; judge();
      },
      take: function () { var o = out; out = []; return o; },
      info: function () { var n = 0; for (var k in seen) n++; return { n: n }; }
    };
  }
  return { createRope: createRope, createMeasure: createMeasure, spring: spring, ribbon: ribbon };
})();
if (typeof window !== 'undefined') window.LT7 = LT7;
