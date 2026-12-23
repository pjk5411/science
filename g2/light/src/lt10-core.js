/* 빛과 파동 10차시 「소리를 과학의 말로」 실험 도구 (전역 LT10) · 교사 화면과 학생 태블릿이 같이 씀 · LT9(소리·모양)를 빌려 씀
   createBars  : 길이가 다른 막대를 두드려 소리를 듣고, 공기 속에 퍼진 모양의 마루 사이 거리 비교
   createScore : 악보의 세 음 가운데 (나)를 보고 (가)(다)의 모양을 점을 끌어 그리기
   과학 약속: 같은 공기 속 소리. 거리 모양은 비교를 위해 줄여 그림. 정답은 [확인하기] 뒤에만.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
var LT10 = (function () {
  var TAU = 6.2831853;
  function font(c, px, wt) { c.font = (wt || 800) + ' ' + px + 'px "Pretendard Variable",Pretendard,system-ui,sans-serif'; }
  function txt(c, s, x, y, col, px, al) { font(c, px); c.fillStyle = col || '#fff'; c.textAlign = al || 'center'; c.fillText(s, x, y); }
  function btn(c, b, label, on, px) { c.fillStyle = on ? '#0a84ff' : '#1d2a40'; c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 14); c.fill(); c.strokeStyle = on ? '#fff' : '#8fb4ff'; c.lineWidth = on ? 4 : 2.5; c.stroke(); txt(c, label, b.x + b.w / 2, b.y + b.h / 2 + 10, '#fff', px || 28); }
  function inB(b, x, y) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }
  function curve(c, x0, x1, mid, A, cyc, col, lw, ins) { c.strokeStyle = col; c.lineWidth = lw || 5; c.lineJoin = 'round'; c.beginPath(); for (var x = x0; x <= x1; x += 2) { var y = mid - A * LT9.shape(ins || 'fork', cyc * (x - x0) / (x1 - x0)); if (x > x0) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); }

  var BARS = [{ f: 262, h: 250 }, { f: 330, h: 215 }, { f: 392, h: 185 }, { f: 440, h: 165 }, { f: 523, h: 135 }];
  function createBars() {
    var strong, cur, prev, out, seen, cnt, hit;
    var V = [{ x: 700, y: 668, w: 180, h: 72 }, { x: 900, y: 668, w: 180, h: 72 }];
    function reset() { strong = 1; cur = null; prev = null; out = []; seen = {}; cnt = 0; hit = -1; }
    reset();
    function B(i) { return { x: 70 + i * 122, y: 440, w: 92, h: BARS[i].h }; }
    var X0 = 60, X1 = 1060, K = 100000;
    function lam(i) { return K / BARS[i].f; }
    function row(c, i, v, mid, col, label) {
      var L = lam(i), A = v ? 62 : 28;
      c.save(); c.setLineDash([10, 9]); c.strokeStyle = 'rgba(255,214,10,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(X0, mid); c.lineTo(X1, mid); c.stroke(); c.restore();
      curve(c, X0, X1, mid, A, (X1 - X0) / L, col, 5);
      var a = X0 + L / 4, b = a + L, y = mid - A - 16;
      c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(a, y); c.lineTo(b, y); c.moveTo(a, y - 10); c.lineTo(a, y + 10); c.moveTo(b, y - 10); c.lineTo(b, y + 10); c.stroke();
      txt(c, label, b + 14, y + 8, col, 26, 'left');
    }
    function draw(c) {
      var i;
      c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
      txt(c, '공기 속에 퍼진 소리의 모양 (옆으로: 거리)', 560, 40, '#cfe0ff', 26);
      if (cur) row(c, cur.i, cur.v, 150, '#7cf29a', '지금 · 마루 사이'); else txt(c, '막대를 두드려 봐요', 560, 180, '#6f87a8', 34);
      if (prev) row(c, prev.i, prev.v, 335, '#b6c2d8', '바로 전');
      for (i = 0; i < 5; i++) { var r = B(i); var g = c.createLinearGradient(r.x, 0, r.x + r.w, 0); g.addColorStop(0, '#8a97ab'); g.addColorStop(.5, '#e8edf5'); g.addColorStop(1, '#8a97ab'); c.fillStyle = g; c.beginPath(); c.roundRect(r.x, r.y, r.w, r.h, 18); c.fill(); if (hit === i) { c.strokeStyle = '#ffd60a'; c.lineWidth = 6; c.stroke(); } txt(c, String(i + 1), r.x + r.w / 2, r.y + 50, '#1c2a3c', 36); }
      txt(c, '두드리는 세기', 890, 646, '#cfe0ff', 26);
      btn(c, V[0], '살살', strong === 0); btn(c, V[1], '세게', strong === 1);
    }
    return {
      reset: reset, step: function () {}, draw: draw,
      down: function (x, y) {
        var i;
        for (i = 0; i < 2; i++) if (inB(V[i], x, y)) { strong = i; return false; }
        for (i = 0; i < 5; i++) if (inB(B(i), x, y)) {
          hit = i; LT9.SND.play(BARS[i].f, strong ? .95 : .42, 'fork');
          if (cur && (cur.i !== i || cur.v !== strong)) prev = cur;
          cur = { i: i, v: strong };
          if (prev && prev.i !== i && prev.v === strong) {
            var key = Math.min(prev.i, i) + ':' + Math.max(prev.i, i);
            if (!seen[key]) { seen[key] = 1; cnt++; var sh = i > prev.i;
              out.push('<b>' + (prev.i + 1) + '번 → ' + (i + 1) + '번</b> : 막대가 ' + (sh ? '짧아지니 소리가 <b>높아지고</b> 마루 사이가 <b>좁아짐</b>' : '길어지니 소리가 <b>낮아지고</b> 마루 사이가 <b>넓어짐</b>')); }
          } else if (prev && prev.i === i && prev.v !== strong) { if (!seen.v) { seen.v = 1; cnt++; out.push('<b>' + (i + 1) + '번</b> 세기만 바꿈 : <b>위아래 폭</b>만 달라지고 마루 사이는 <b>그대로</b>'); } }
          return false;
        }
        return false;
      },
      move: function () {}, up: function () {},
      take: function () { var o = out; out = []; return o; },
      info: function () { return { n: cnt }; }
    };
  }

  /* 세 음: (가) 낮고 작게 · (나) · (다) 높고 크게. 미 · 솔 · 시 */
  var REF = { A: 34, cyc: 4 };
  function createScore() {
    var p, drag, res, out, ok;
    var X0 = 230, X1 = 870, MID = [330, 460, 590];
    var CHECK = { x: 40, y: 670, w: 500, h: 74 }, PLAY = { x: 580, y: 670, w: 500, h: 74 };
    function reset() { p = [{ A: 34, cyc: 4, m: false }, { A: 34, cyc: 4, m: false }]; drag = null; res = null; out = []; ok = 0; }
    reset();
    function handle(k) { var v = p[k], m = MID[k ? 2 : 0]; return { x: X0 + (X1 - X0) / v.cyc / 4, y: m - v.A }; }
    function draw(c) {
      var i, y;
      c.fillStyle = '#0c1824'; c.fillRect(0, 0, 1120, 760);
      c.fillStyle = '#f4efe2'; c.beginPath(); c.roundRect(40, 24, 1040, 190, 16); c.fill();
      c.strokeStyle = '#6b6455'; c.lineWidth = 2; for (i = 0; i < 5; i++) { y = 46 + i * 17; c.beginPath(); c.moveTo(80, y); c.lineTo(1040, y); c.stroke(); }
      [[260, 114, '(가) 미'], [560, 97, '(나) 솔'], [860, 80, '(다) 시']].forEach(function (n) { c.fillStyle = '#1c1c1e'; c.beginPath(); c.ellipse(n[0], n[1], 17, 12, -.35, 0, TAU); c.fill(); c.strokeStyle = '#1c1c1e'; c.lineWidth = 3.5; c.beginPath(); c.moveTo(n[0] + 15, n[1] - 3); c.lineTo(n[0] + 15, n[1] - 54); c.stroke(); txt(c, n[2], n[0], 152, '#1c1c1e', 28); });
      c.strokeStyle = '#1c1c1e'; c.lineWidth = 3; c.beginPath(); c.moveTo(880, 170); c.lineTo(280, 188); c.lineTo(880, 206); c.stroke(); txt(c, '점점 세게', 970, 198, '#1c1c1e', 28);
      [['(가)', 0], ['(나)', 1], ['(다)', 2]].forEach(function (v) {
        var m = MID[v[1]], k = v[1] === 0 ? 0 : v[1] === 2 ? 1 : -1;
        c.save(); c.setLineDash([10, 9]); c.strokeStyle = 'rgba(255,214,10,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(X0, m); c.lineTo(X1, m); c.stroke(); c.restore();
        txt(c, v[0], 130, m + 12, '#fff', 36);
        if (k < 0) { curve(c, X0, X1, m, REF.A, REF.cyc, '#59c8ff', 6); txt(c, '보기', 975, m + 10, '#59c8ff', 28); return; }
        curve(c, X0, X1, m, p[k].A, p[k].cyc, p[k].m ? '#7cf29a' : 'rgba(124,242,154,.45)', 6);
        var h = handle(k); c.fillStyle = '#ff8a3d'; c.beginPath(); c.arc(h.x, h.y, 19, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke();
        if (res) txt(c, res[k] ? '✓ 알맞아요' : '✗ 다시', 975, m + 10, res[k] ? '#7cf29a' : '#ffb4a8', 28);
      });
      txt(c, '주황 점을 끌어요 (위아래 · 좌우)', 560, 252, '#8fa4c2', 26);
      btn(c, CHECK, '확인하기'); btn(c, PLAY, '♪ 세 음 이어 듣기');
    }
    function judge() {
      var a = p[0], d = p[1], ra = a.A < REF.A - 6 && a.cyc < REF.cyc - .35, rd = d.A > REF.A + 6 && d.cyc > REF.cyc + .35;
      res = [ra, rd]; ok = (ra ? 1 : 0) + (rd ? 1 : 0);
      function say(n, v, r, low) { var s = []; if (low) { if (!(v.A < REF.A - 6)) s.push('폭'); if (!(v.cyc < REF.cyc - .35)) s.push('되풀이 횟수'); } else { if (!(v.A > REF.A + 6)) s.push('폭'); if (!(v.cyc > REF.cyc + .35)) s.push('되풀이 횟수'); }
        out.push(r ? '<b>' + n + '</b> : 진폭과 진동수가 (나)보다 <b>' + (low ? '작음' : '큼') + '</b>' : '<b>' + n + '</b> : ' + (s.length > 1 ? '폭과 되풀이 횟수를' : s[0] === '폭' ? '폭을' : '되풀이 횟수를') + ' (나)와 다시 비교해요. 음 높이와 「점점 세게」를 봐요'); }
      say('(가)', a, ra, true); say('(다)', d, rd, false);
      if (ra && rd) out.push('같은 악기라서 <b>파형</b>은 셋 다 같아요');
    }
    return {
      reset: reset, step: function () {}, draw: draw,
      down: function (x, y) {
        if (inB(CHECK, x, y)) { judge(); return false; }
        if (inB(PLAY, x, y)) { [[330, .4], [392, .65], [494, .95]].forEach(function (n, i) { setTimeout(function () { LT9.SND.play(n[0], n[1], 'rec', .6); }, i * 650); }); return false; }
        for (var k = 0; k < 2; k++) { var h = handle(k); if (Math.hypot(x - h.x, y - h.y) < 50) { drag = k; return true; } }
        return false;
      },
      move: function (x, y) { if (drag === null) return; var m = MID[drag ? 2 : 0], v = p[drag]; v.A = Math.max(8, Math.min(62, m - y)); v.cyc = Math.max(1.5, Math.min(8, (X1 - X0) / 4 / Math.max(10, x - X0))); v.m = true; res = null; },
      up: function () { drag = null; },
      take: function () { var o = out; out = []; return o; },
      info: function () { return { n: ok }; }
    };
  }
  return { createBars: createBars, createScore: createScore };
})();
if (typeof window !== 'undefined') window.LT10 = LT10;
