/* 빛과 파동 9차시 「소리를 눈으로 보기」 실험 도구 (전역 LT9) · 교사 화면과 학생 태블릿이 같이 씀 · 10차시도 빌려 씀
   createCount : 흔들리는 판을 1초 동안 지켜보며 횟수 세기(느리게 보기)
   createScope : 악기·세기·음을 골라 소리를 내고 화면에 나타난 모양 비교하기
   SND.play(f, 세기 0~1, 악기) · shape(악기, 위상) : 소리와 그림이 같은 배음 값을 씀
   과학 약속: 세로는 떨림(공기 압력 변화)의 크기, 가로는 시간. 악기 모양은 간단히 만든 모형. 소리는 누를 때만 남.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
var LT9 = (function () {
  var TAU = 6.2831853;
  function font(c, px, wt) { c.font = (wt || 800) + ' ' + px + 'px "Pretendard Variable",Pretendard,system-ui,sans-serif'; }
  function txt(c, s, x, y, col, px, al) { font(c, px); c.fillStyle = col || '#fff'; c.textAlign = al || 'center'; c.fillText(s, x, y); }
  function btn(c, b, label, on, px) { c.fillStyle = on ? '#0a84ff' : '#1d2a40'; c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 14); c.fill(); c.strokeStyle = on ? '#fff' : '#8fb4ff'; c.lineWidth = on ? 4 : 2.5; c.stroke(); txt(c, label, b.x + b.w / 2, b.y + b.h / 2 + 10, '#fff', px || 28); }
  function inB(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  var HARM = { fork: [1], rec: [1, .28, .12], vio: [1, .55, .36, .26, .2, .16] };
  var NAME = { fork: '소리굽쇠', rec: '리코더', vio: '바이올린' };
  var PEAK = {};
  function raw(k, p) { var h = HARM[k], v = 0, i; for (i = 0; i < h.length; i++) v += h[i] * Math.sin(TAU * (i + 1) * p); return v; }
  function shape(k, p) { if (!PEAK[k]) { var m = 0, i; for (i = 0; i < 400; i++) m = Math.max(m, Math.abs(raw(k, i / 400))); PEAK[k] = m; } return raw(k, p) / PEAK[k]; }
  var SND = (function () {
    var ac = null;
    return { play: function (f, vol, kind, dur) {
      try {
        if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
        if (ac.state === 'suspended') ac.resume();
        var h = HARM[kind] || HARM.fork, n = h.length + 1, re = new Float32Array(n), im = new Float32Array(n), i;
        for (i = 0; i < h.length; i++) im[i + 1] = h[i];
        var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime, d = dur || .9;
        o.setPeriodicWave(ac.createPeriodicWave(re, im)); o.frequency.value = f;
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(.0002, .22 * vol * vol), t + .03); g.gain.setValueAtTime(Math.max(.0002, .22 * vol * vol), t + d - .2); g.gain.exponentialRampToValueAtTime(.0001, t + d);
        o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + .05);
      } catch (e) {}
    } };
  })();

  function createCount() {
    var F = [1, 2, 4], f, run, t, peaks, out, seen;
    var BT = F.map(function (v, i) { return { x: 40 + i * 215, y: 650, w: 200, h: 80, f: v }; }), GO = { x: 730, y: 650, w: 350, h: 80 };
    function reset() { f = 2; run = false; t = 0; peaks = 0; out = []; seen = {}; }
    reset();
    var X0 = 330, X1 = 1070, MID = 340, A = 160, SLOW = 4;
    function yv(s) { return Math.sin(TAU * f * s); }
    function step(dt) {
      if (!run) return; var a = t; t = Math.min(1, t + dt / SLOW);
      for (var k = 0; k < f; k++) { var p = (k + .25) / f; if (a < p && t >= p) peaks++; }
      if (t >= 1) { run = false; seen[f] = 1; out.push('1초 동안 <b>' + f + '번</b> 진동 → <b>' + f + ' Hz</b>'); }
    }
    function draw(c) {
      var i, x;
      c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
      var y = MID - A * yv(run || t >= 1 ? t : 0);
      c.strokeStyle = '#26405e'; c.lineWidth = 3; c.beginPath(); c.moveTo(150, MID - A - 30); c.lineTo(150, MID + A + 30); c.stroke();
      c.fillStyle = '#ff8a3d'; c.beginPath(); c.roundRect(80, y - 22, 140, 44, 14); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke();
      txt(c, '흔들리는 판', 150, 110, '#cfe0ff', 26);
      for (i = 0; i <= 4; i++) { x = X0 + (X1 - X0) * i / 4; c.strokeStyle = 'rgba(255,255,255,.14)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, MID - A - 30); c.lineTo(x, MID + A + 30); c.stroke(); txt(c, i === 0 ? '0' : i === 4 ? '1초' : '', x, MID + A + 70, '#8fa4c2', 28); }
      c.save(); c.setLineDash([12, 9]); c.strokeStyle = '#ffd60a'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(X0, MID); c.lineTo(X1, MID); c.stroke(); c.restore();
      txt(c, '시간에 따른 판의 위치', (X0 + X1) / 2, 110, '#cfe0ff', 26);
      if (t > 0) { c.strokeStyle = '#59c8ff'; c.lineWidth = 6; c.beginPath(); for (i = 0; i <= 300 * t; i++) { var s = i / 300; x = X0 + (X1 - X0) * s; if (i) c.lineTo(x, MID - A * yv(s)); else c.moveTo(x, MID - A * yv(s)); } c.stroke(); }
      txt(c, t > 0 ? '꼭대기까지 간 횟수  ' + peaks : '빠르기를 고르고 [1초 재기]', 560, 606, t > 0 ? '#7cf29a' : '#8fa4c2', 34);
      BT.forEach(function (b, k) { btn(c, b, ['느리게 떨기', '중간 떨기', '빠르게 떨기'][k], f === b.f, 26); });
      btn(c, GO, run ? '재는 중…' : '1초 재기 (느리게 보기)', run, 26);
    }
    return {
      reset: reset, step: step, draw: draw,
      down: function (x, y) {
        if (run) return false;
        for (var i = 0; i < 3; i++) if (inB(BT[i], x, y)) { f = BT[i].f; t = 0; peaks = 0; return false; }
        if (inB(GO, x, y)) { t = 0; peaks = 0; run = true; }
        return false;
      },
      move: function () {}, up: function () {},
      take: function () { var o = out; out = []; return o; },
      info: function () { var n = 0; for (var k in seen) n++; return { n: n }; }
    };
  }

  var NOTES = [{ k: '낮은 도', f: 262 }, { k: '솔', f: 392 }, { k: '높은 도', f: 523 }], VOL = [{ k: '살살', v: .42 }, { k: '세게', v: .95 }], INS = ['fork', 'rec', 'vio'];
  var WIN = .01;
  function scope(c, x, y, w, h, s, col, lw, ph) {
    var i, n = Math.round(w / 2);
    c.strokeStyle = col; c.lineWidth = lw || 5; c.lineJoin = 'round'; c.beginPath();
    for (i = 0; i <= n; i++) { var u = i / n, v = y - h * VOL[s.v].v * shape(INS[s.i], u * WIN * NOTES[s.n].f - (ph || 0)); if (i) c.lineTo(x + u * w, v); else c.moveTo(x + u * w, v); }
    c.stroke();
  }
  function createScope() {
    var sel, cur, prev, out, seen, cnt, t;
    var BI = INS.map(function (k, i) { return { x: 40 + i * 190, y: 550, w: 180, h: 66 }; });
    var BV = VOL.map(function (v, i) { return { x: 640 + i * 225, y: 550, w: 215, h: 66 }; });
    var BN = NOTES.map(function (v, i) { return { x: 40 + i * 190, y: 650, w: 180, h: 76 }; });
    var GO = { x: 640, y: 650, w: 440, h: 76 };
    function reset() { sel = { i: 0, v: 1, n: 0 }; cur = null; prev = null; out = []; seen = {}; cnt = 0; t = 0; }
    reset();
    function name(s) { return NAME[INS[s.i]] + ' · ' + NOTES[s.n].k + ' · ' + VOL[s.v].k; }
    function play() {
      SND.play(NOTES[sel.n].f, VOL[sel.v].v, INS[sel.i]);
      var s = { i: sel.i, v: sel.v, n: sel.n };
      if (cur && (cur.i !== s.i || cur.v !== s.v || cur.n !== s.n)) prev = cur;
      cur = s; t = 0;
      if (prev) {
        var d = [prev.i !== s.i, prev.v !== s.v, prev.n !== s.n], nd = d[0] + d[1] + d[2];
        if (nd === 1) {
          var key = d[0] ? 'i' : d[1] ? 'v' : 'n', line = d[1] ? '<b>세기</b>만 바꿈 → <b>위아래 폭</b>이 달라짐' : d[2] ? '<b>음 높이</b>만 바꿈 → 같은 시간의 <b>되풀이 횟수</b>가 달라짐' : '<b>악기</b>만 바꿈 → 되풀이되는 <b>곡선 모양</b>이 달라짐';
          if (!seen[key]) { seen[key] = 1; cnt++; out.push(line); }
        } else if (nd > 1) out.push('<span style="opacity:.7">한 번에 <b>한 가지만</b> 바꿔야 비교할 수 있어요</span>');
      }
    }
    function step(dt) { t += dt; }
    function draw(c) {
      var i;
      c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
      c.fillStyle = '#05100c'; c.beginPath(); c.roundRect(40, 60, 1040, 440, 18); c.fill();
      c.strokeStyle = 'rgba(124,242,154,.18)'; c.lineWidth = 1.5;
      for (i = 0; i <= 10; i++) { c.beginPath(); c.moveTo(40 + i * 104, 60); c.lineTo(40 + i * 104, 500); c.stroke(); }
      for (i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(40, 60 + i * 55); c.lineTo(1080, 60 + i * 55); c.stroke(); }
      c.save(); c.setLineDash([12, 9]); c.strokeStyle = '#ffd60a'; c.lineWidth = 2; c.beginPath(); c.moveTo(40, 280); c.lineTo(1080, 280); c.stroke(); c.restore();
      txt(c, '소리 분석 화면 (가로: 시간 · 세로: 떨림의 크기)', 560, 40, '#cfe0ff', 26);
      if (prev) scope(c, 40, 280, 1040, 200, prev, 'rgba(160,175,200,.55)', 4);
      if (cur) scope(c, 40, 280, 1040, 200, cur, '#7cf29a', 6);
      else txt(c, '악기·세기·음을 고르고 [소리 내기]', 560, 250, '#6f87a8', 34);
      c.fillStyle = 'rgba(5,16,12,.9)'; if (cur) c.fillRect(48, 66, 470, 40); if (prev) c.fillRect(48, 452, 520, 40);
      if (cur) txt(c, '지금: ' + name(cur), 60, 95, '#7cf29a', 26, 'left');
      if (prev) txt(c, '바로 전(회색): ' + name(prev), 60, 480, '#b6c2d8', 24, 'left');
      INS.forEach(function (k, i) { btn(c, BI[i], NAME[k], sel.i === i, 26); });
      VOL.forEach(function (v, i) { btn(c, BV[i], v.k, sel.v === i, 26); });
      NOTES.forEach(function (v, i) { btn(c, BN[i], v.k, sel.n === i, 28); });
      btn(c, GO, '♪ 소리 내기', false, 32);
    }
    return {
      reset: reset, step: step, draw: draw,
      down: function (x, y) {
        var i;
        for (i = 0; i < 3; i++) { if (inB(BI[i], x, y)) { sel.i = i; return false; } if (inB(BN[i], x, y)) { sel.n = i; return false; } }
        for (i = 0; i < 2; i++) if (inB(BV[i], x, y)) { sel.v = i; return false; }
        if (inB(GO, x, y)) play();
        return false;
      },
      move: function () {}, up: function () {},
      take: function () { var o = out; out = []; return o; },
      info: function () { return { n: cnt }; }
    };
  }
  return { createCount: createCount, createScope: createScope, SND: SND, shape: shape };
})();
if (typeof window !== 'undefined') window.LT9 = LT9;
