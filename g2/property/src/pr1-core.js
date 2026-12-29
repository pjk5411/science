/* 물질의 특성 1차시 「물질의 특성과 밀도」 · 실험 핵심 (교사 화면·학생 태블릿이 같이 씀)
   PR1.createWater : 물의 양에 따른 성질 — 노란 손잡이로 플라스크의 물 양을 정하고, 플라스크를 끌어 전자저울·눈금실린더·가열 장치에 놓으면 질량·부피·끓는 온도를 잼
   PR1.createIron  : 단위 부피당 질량 — 철 조각 두 개·알루미늄 조각 두 개를 끌어 저울과 물이 든 눈금실린더에 넣어 질량·부피를 재고, 1 cm³당 질량을 표와 질량–부피 그래프로 비교
   PR1.createFloat : 뜨고 가라앉기 — 큰 통나무·작은 나무 조각·쇠못·알루미늄 조각·스타이로폼을 끌어 물에 넣고, 식용유 병을 끌어 부어 봄
   과학 약속
   - 1기압에서 물이 끓는 온도는 물의 양과 관계없이 약 100 °C(측정값 99.9~100.1). 양이 많을수록 끓기까지 오래 걸릴 뿐이다. 끓는 동안 온도는 거의 일정하다.
   - 질량은 물의 양에 비례(20 °C 물 1 mL = 0.998 g), 부피는 눈금실린더로 1 mL 단위로 읽는다.
   - 끓인 물은 증발로 양이 줄었을 수 있으므로 같은 물로 질량·부피를 다시 재지 않는다(새 물을 담게 함).
   - 철 7.9 g/cm³, 알루미늄 2.7 g/cm³(지도서 예시값 11.8 g/1.5 cm³ · 55.3 g/7.0 cm³). 같은 물질은 크기가 달라도 1 cm³당 질량이 같다. 부피는 물이 든 눈금실린더에서 늘어난 물의 부피(1 mL = 1 cm³).
   - 뜨고 가라앉음은 무게가 아니라 밀도 비교. 물에 뜬 물체가 잠기는 비율 = 물체 밀도 ÷ 액체 밀도(층이 있으면 층마다 나눠 계산). 식용유(0.92)는 물(1.0)과 섞이지 않고 위에 층을 이룬다.
   - 결과(숫자·그래프·떴다/가라앉았다 기록)는 끌어 놓은 뒤에만. 크기는 실제와 달라 화면에 밝힌다. 시간은 빠르게 보여 준다.
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
  var TAU = Math.PI * 2;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function txt(c, s, x, y, col, px, al, wt) { c.fillStyle = col || '#fff'; c.font = (wt || 700) + ' ' + (px || 20) + 'px Pretendard Variable, system-ui'; c.textAlign = al || 'left'; c.fillText(s, x, y); }
  function tagBox(c, s, x, y, col, px, bg) { px = px || 18; c.font = '700 ' + px + 'px Pretendard Variable, system-ui'; var w = c.measureText(s).width + 22; c.fillStyle = bg || 'rgba(12,14,20,.88)'; rr(c, x - w / 2, y - px * 1.05, w, px * 1.5, 9); c.fill(); txt(c, s, x, y, col, px, 'center'); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function btn(c, b, s, on, px) { c.fillStyle = on ? '#0A84FF' : 'rgba(255,255,255,.1)'; rr(c, b.x, b.y, b.w, b.h, 12); c.fill(); c.strokeStyle = on ? '#64aaff' : 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.stroke(); txt(c, s, b.x + b.w / 2, b.y + b.h / 2 + 8, '#fff', px || 20, 'center', 800); }
  function inB(b, x, y) { return x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h; }
  function fmt1(v) { return (Math.round(v * 10) / 10).toFixed(1); }
  function mmss(s) { s = Math.round(s); return Math.floor(s / 60) + '분 ' + (s % 60 < 10 ? '0' : '') + (s % 60) + '초'; }
  var CIRC = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'];
  var DASH = [[], [14, 8], [4, 7], [18, 6, 4, 6], [8, 8], [2, 4]];

  /* ---------- 실험대 ---------- */
  function bench(c, W, H, y) {
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#142032'); g.addColorStop(1, '#0c1420'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = '#2a2f38'; c.fillRect(0, y, W, H - y); c.fillStyle = '#3a414d'; c.fillRect(0, y, W, 6);
  }
  /* ---------- 삼각 플라스크 (밑면 가운데 x, 밑면 y), fill 0~1 = 몸통에 찬 물 높이 비율 ---------- */
  function flaskPath(c, x, y) { c.beginPath(); c.moveTo(x - 78, y); c.lineTo(x - 24, y - 128); c.lineTo(x - 24, y - 178); c.lineTo(x + 24, y - 178); c.lineTo(x + 24, y - 128); c.lineTo(x + 78, y); c.closePath(); }
  function flask(c, x, y, fill, opt) {
    opt = opt || {};
    c.save(); flaskPath(c, x, y); c.fillStyle = 'rgba(200,225,255,.08)'; c.fill(); c.clip();
    if (fill > 0) {
      var top = y - 4 - 150 * fill; var g = c.createLinearGradient(0, top, 0, y); g.addColorStop(0, 'rgba(110,180,255,.55)'); g.addColorStop(1, 'rgba(40,110,210,.75)');
      c.fillStyle = g; c.fillRect(x - 90, top, 180, y - top);
      c.fillStyle = 'rgba(200,235,255,.7)'; c.fillRect(x - 90, top, 180, 3);
      if (opt.bub) { for (var i = 0; i < 16; i++) { var ph = (opt.t * (.8 + (i % 5) * .17) + i * .37) % 1, bx = x - 50 + ((i * 37) % 100), by = y - 8 - ph * (y - 8 - top); c.strokeStyle = 'rgba(230,245,255,.85)'; c.lineWidth = 2; c.beginPath(); c.arc(bx + Math.sin(ph * 9 + i) * 4, by, 3 + (i % 3) * 2 * ph, 0, TAU); c.stroke(); } }
    }
    c.restore();
    flaskPath(c, x, y); c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 4; c.lineJoin = 'round'; c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 60, y - 14); c.lineTo(x - 20, y - 120); c.stroke();
  }
  /* 물 양(mL) → 플라스크 채움 비율 (40~250 mL) */
  function fillOf(V) { return 0.12 + 0.78 * (V - 40) / 210; }

  /* ---------- 전자저울 (밑면 가운데 x, 받침 위 y) ---------- */
  function scale(c, x, y, w, read, hot) {
    c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(x, y + 66, w * .58, 12, 0, 0, TAU); c.fill();
    c.fillStyle = '#c9ced6'; rr(c, x - w * .42, y - 4, w * .84, 12, 6); c.fill();
    var g = c.createLinearGradient(0, y + 8, 0, y + 64); g.addColorStop(0, '#8d949f'); g.addColorStop(1, '#5d636d'); c.fillStyle = g; rr(c, x - w * .5, y + 8, w, 56, 12); c.fill();
    c.fillStyle = '#08120c'; rr(c, x - w * .4, y + 16, w * .8, 40, 7); c.fill();
    if (read != null) txt(c, read, x + w * .36, y + 45, hot ? '#7cf29a' : '#5aa06e', 26, 'right', 800);
  }

  /* =====================================================================
     물의 양에 따른 성질 비교하기
     ===================================================================== */
  function createWater() {
    var W = 1120, H = 760, BY = 700;
    var HOME = { x: 190, y: BY }, SC = { x: 545, y: 640 }, CY = { x: 720, y0: 430, y1: BY, w: 72 }, HT = { x: 965, y: 600 };
    var GP = { x: 440, y: 16, w: 664, h: 350 }, PL = { x0: 520, x1: 1080, y0: 74, y1: 318 };
    var FF = { x: 24, y: 308, w: 200, h: 54 };
    var S, logs = [], samples, runs, cur;
    function newSample(V) { cur = { no: samples.length, V: V, m: null, v: null, bp: null, tb: null, used: false }; samples.push(cur); }
    function reset() {
      S = { x: HOME.x, y: HOME.y, at: 'home', drag: null, ox: 0, oy: 0, t: 0, ff: false, act: null, msg: '', msgT: 0 };
      samples = []; runs = []; newSample(100);
    }
    reset();
    function say(s) { S.msg = s; S.msgT = 3.2; }
    function handle() { return { x: S.x + 92, y: S.y - 4 - 150 * fillOf(cur.V) }; }
    function log(s) { logs.push(s); }
    function nm() { return '물 ' + CIRC[cur.no % 9]; }
    function summary() {
      if (cur.m != null && cur.v != null && cur.bp != null && !cur.sum) {
        cur.sum = true; log('<b>' + nm() + ' 정리</b> · 질량 ' + fmt1(cur.m) + ' g · 부피 ' + cur.v + ' mL · 끓는 온도 ' + fmt1(cur.bp) + ' °C');
      }
    }
    function temp(r, t) {
      if (t < r.tb) { var s = t / r.tb; return 20 + 80 * (1 - Math.pow(1 - s, 1.18)); }
      return r.bp + Math.sin(t * 3.1) * .04;
    }
    function startAct(k) {
      if (k === 'scale') { S.act = { k: k, t: 0 }; S.x = SC.x; S.y = SC.y - 4; }
      else if (k === 'cyl') { S.act = { k: k, t: 0 }; }
      else if (k === 'heat') {
        var r = { no: cur.no, tb: 1.6 * cur.V, bp: 100 + [-0.1, 0, 0.1][Math.floor(Math.random() * 3)], t: 0, pts: [], done: false, dash: DASH[runs.length % DASH.length] };
        runs.push(r); S.act = { k: k, run: r }; S.x = HT.x; S.y = HT.y; cur.used = true;
      }
      S.at = k;
    }
    function step(dt) {
      S.t += dt; if (S.msgT > 0) S.msgT -= dt;
      var a = S.act; if (!a) return;
      if (a.k === 'scale') {
        a.t += dt; if (a.t > .9 && cur.m == null) { cur.m = Math.round(cur.V * .998 * 10) / 10; log(nm() + ' · 질량 ' + fmt1(cur.m) + ' g'); summary(); }
        if (a.t > 1.6) S.act = null;
      } else if (a.k === 'cyl') {
        a.t += dt;
        if (a.t > 1.8 && cur.v == null) { cur.v = Math.round(cur.V); log(nm() + ' · 부피 ' + cur.v + ' mL (눈금실린더)'); summary(); }
        if (a.t > 4.2) { S.act = null; S.at = 'home'; S.x = HOME.x; S.y = HOME.y; }
      } else if (a.k === 'heat') {
        var r = a.run, sp = S.ff ? 80 : 20;
        r.t = Math.min(r.tb + 90, r.t + dt * sp);
        var tt = r.pts.length ? r.pts[r.pts.length - 1][0] : -1;
        if (r.t - tt >= 2) r.pts.push([r.t, temp(r, r.t)]);
        if (r.t >= r.tb && !r.boil) { r.boil = true; }
        if (r.t >= r.tb + 90 && !r.done) {
          r.done = true; r.pts.push([r.t, temp(r, r.t)]);
          cur.bp = r.bp; cur.tb = r.tb;
          log(nm() + ' · 끓는 온도 ' + fmt1(r.bp) + ' °C · 끓기 시작까지 ' + mmss(r.tb));
          summary(); S.act = null;
        }
      }
    }
    function busy() { return S.act && (S.act.k === 'cyl' || (S.act.k === 'heat' && !S.act.run.done)); }
    function down(x, y) {
      if (inB(FF, x, y)) { S.ff = !S.ff; return true; }
      if (busy()) { if (Math.hypot(x - S.x, y - (S.y - 90)) < 110) { say(S.act.k === 'heat' ? '끓는 모습을 끝까지 지켜봐요.' : '물을 옮기는 중이에요.'); return true; } return false; }
      var h = handle();
      if (S.at === 'home' && Math.hypot(x - h.x, y - h.y) < 34) { S.drag = 'lvl'; return true; }
      if (x > S.x - 84 && x < S.x + 84 && y > S.y - 185 && y < S.y + 6) { S.drag = 'flask'; S.ox = x - S.x; S.oy = y - S.y; S.act = null; if (S.at !== 'home') S.at = 'move'; return true; }
      return false;
    }
    function move(x, y) {
      if (S.drag === 'lvl') {
        var f = cl((S.y - 4 - y) / 150, fillOf(40), fillOf(250)), V = 40 + (f - .12) / .78 * 210;
        if (cur.m != null || cur.v != null || cur.used) newSample(V); else cur.V = V;
        cur.V = V;
      } else if (S.drag === 'flask') { S.x = cl(x - S.ox, 80, W - 80); S.y = cl(y - S.oy, 200, BY); S.at = 'move'; }
    }
    function up() {
      if (S.drag === 'flask') {
        var k = null;
        if (S.y > 470) { if (S.x > 450 && S.x < 650) k = 'scale'; else if (S.x > 650 && S.x < 800) k = 'cyl'; else if (S.x > 840) k = 'heat'; }
        if (k && cur.used && k !== 'heat') { say('끓인 물은 양이 줄었을 수 있어요. 노란 손잡이로 새 물을 담아요.'); k = null; }
        if (k === 'heat' && cur.used) { say('이 물은 이미 끓였어요. 노란 손잡이로 새 물을 담아요.'); k = null; }
        if (k) startAct(k); else { S.at = 'home'; S.x = HOME.x; S.y = HOME.y; }
      }
      S.drag = null;
    }
    function drawGraph(c) {
      rr(c, GP.x, GP.y, GP.w, GP.h, 16); c.fillStyle = 'rgba(8,14,24,.85)'; c.fill(); c.strokeStyle = 'rgba(255,255,255,.15)'; c.lineWidth = 2; c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(PL.x0, PL.y0 - 6); c.lineTo(PL.x0, PL.y1); c.lineTo(PL.x1 + 4, PL.y1); c.stroke();
      var X = function (t) { return PL.x0 + (PL.x1 - PL.x0) * t / 600; }, Y = function (T) { return PL.y1 - (PL.y1 - PL.y0) * T / 120; };
      for (var T = 0; T <= 120; T += 20) { c.strokeStyle = 'rgba(255,255,255,.07)'; c.beginPath(); c.moveTo(PL.x0, Y(T)); c.lineTo(PL.x1, Y(T)); c.stroke(); txt(c, '' + T, PL.x0 - 8, Y(T) + 6, '#aeb8c6', 16, 'right', 600); }
      for (var m = 0; m <= 10; m += 2) txt(c, '' + m, X(m * 60), PL.y1 + 22, '#aeb8c6', 16, 'center', 600);
      txt(c, '온도(°C)', GP.x + 14, GP.y + 30, '#c7d2e0', 17, 'left', 700); txt(c, '시간(분)', PL.x1, PL.y1 + 42, '#c7d2e0', 17, 'right', 700);
      runs.forEach(function (r) {
        if (r.pts.length < 2) return;
        c.save(); c.setLineDash(r.dash); c.strokeStyle = '#ff9f0a'; c.lineWidth = 4; c.lineJoin = 'round'; c.beginPath();
        r.pts.forEach(function (p, i) { if (i) c.lineTo(X(p[0]), Y(p[1])); else c.moveTo(X(p[0]), Y(p[1])); }); c.stroke(); c.restore();
        var e = r.pts[r.pts.length - 1]; tagBox(c, '물 ' + CIRC[r.no % 9], Math.min(X(e[0]) + 4, PL.x1 - 30), Y(e[1]) + (r.no % 2 ? 34 : -14), '#ffd60a', 16);
      });
      var a = S.act;
      if (a && a.k === 'heat') { var r = a.run, T = temp(r, r.t); txt(c, '온도 센서 ' + fmt1(T) + ' °C · ' + mmss(r.t), GP.x + GP.w - 16, GP.y + 30, '#7cf29a', 19, 'right', 800); }
      else if (!runs.length) txt(c, '플라스크를 가열 장치에 놓으면 그래프가 그려져요', (PL.x0 + PL.x1) / 2, (PL.y0 + PL.y1) / 2, 'rgba(255,255,255,.45)', 18, 'center', 600);
    }
    function drawCyl(c) {
      var x0 = CY.x - CY.w / 2, k = (CY.y1 - 12 - CY.y0 - 24) / 250;
      var a = S.act, lv = 0;
      if (a && a.k === 'cyl') { var u = a.t < 1.6 ? a.t / 1.6 : (a.t < 2.8 ? 1 : Math.max(0, 1 - (a.t - 2.8) / 1.2)); lv = cur.V * u; }
      c.fillStyle = 'rgba(200,225,255,.07)'; c.fillRect(x0, CY.y0, CY.w, CY.y1 - 12 - CY.y0);
      if (lv > 0) { var top = CY.y1 - 12 - lv * k; c.fillStyle = 'rgba(60,140,235,.62)'; c.fillRect(x0 + 3, top, CY.w - 6, CY.y1 - 12 - top); c.fillStyle = 'rgba(200,235,255,.8)'; c.fillRect(x0 + 3, top, CY.w - 6, 3); }
      for (var v = 0; v <= 250; v += 10) { var yy = CY.y1 - 12 - v * k; c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = v % 50 ? 1.5 : 2.5; c.beginPath(); c.moveTo(x0 + 4, yy); c.lineTo(x0 + (v % 50 ? 16 : 26), yy); c.stroke(); if (v % 50 === 0 && v) txt(c, '' + v, x0 + 30, yy + 6, 'rgba(255,255,255,.7)', 14, 'left', 600); }
      c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(x0 - 6, CY.y0 - 4); c.lineTo(x0, CY.y0 + 6); c.lineTo(x0, CY.y1 - 12); c.lineTo(x0 + CY.w, CY.y1 - 12); c.lineTo(x0 + CY.w, CY.y0); c.stroke();
      c.fillStyle = '#c9d3df'; rr(c, CY.x - 54, CY.y1 - 14, 108, 14, 6); c.fill();
      txt(c, 'mL', x0 - 8, CY.y0 + 30, 'rgba(255,255,255,.6)', 15, 'right', 700);
      if (a && a.k === 'cyl' && a.t > 1.8 && a.t < 3.0) tagBox(c, '부피 ' + Math.round(cur.V) + ' mL', CY.x, CY.y0 - 14, '#7cf29a', 20);
    }
    function drawHeater(c) {
      var on = S.act && S.act.k === 'heat' && !S.act.run.done;
      c.fillStyle = '#4a515d'; rr(c, HT.x - 105, HT.y + 6, 210, BY - HT.y - 6, 12); c.fill();
      c.fillStyle = on ? '#ff6b3d' : '#6b7380'; rr(c, HT.x - 92, HT.y - 2, 184, 12, 6); c.fill();
      if (on) { c.fillStyle = 'rgba(255,120,60,.25)'; rr(c, HT.x - 96, HT.y - 8, 192, 20, 8); c.fill(); }
      c.fillStyle = on ? '#ff9f0a' : '#2d333c'; c.beginPath(); c.arc(HT.x + 70, HT.y + 54, 12, 0, TAU); c.fill();
      txt(c, '가열 장치', HT.x - 82, HT.y + 60, '#d5dbe3', 18, 'left', 700);
    }
    function draw(c) {
      bench(c, W, H, BY);
      drawGraph(c);
      /* 왼쪽 위: 지금 물의 기록 */
      rr(c, 16, 16, 410, 278, 16); c.fillStyle = 'rgba(8,14,24,.85)'; c.fill();
      txt(c, '지금 플라스크의 ' + nm(), 34, 54, '#ffd60a', 24, 'left', 800);
      [['질량', cur.m != null ? fmt1(cur.m) + ' g' : '—'], ['부피', cur.v != null ? cur.v + ' mL' : '—'], ['끓는 온도', cur.bp != null ? fmt1(cur.bp) + ' °C' : '—']].forEach(function (r, i) {
        txt(c, r[0], 34, 108 + i * 56, '#c7d2e0', 22, 'left', 700); txt(c, r[1], 404, 108 + i * 56, r[1] === '—' ? 'rgba(255,255,255,.35)' : '#7cf29a', 24, 'right', 800); });
      txt(c, '노란 손잡이: 물의 양 정하기', 34, 274, 'rgba(255,255,255,.6)', 17, 'left', 600);
      btn(c, FF, S.ff ? '빨리 감기 켬' : '빨리 감기', S.ff, 20);
      /* 실험 도구 */
      scale(c, SC.x, SC.y, 190, S.at === 'scale' && S.act && S.act.t > .9 ? fmt1(cur.m != null ? cur.m : 0) + ' g' : (S.at === 'scale' && cur.m != null ? fmt1(cur.m) + ' g' : '0.0 g'), S.at === 'scale');
      txt(c, '전자저울', SC.x, BY + 34, '#d5dbe3', 18, 'center', 700);
      drawCyl(c); txt(c, '눈금실린더', CY.x, BY + 34, '#d5dbe3', 18, 'center', 700);
      drawHeater(c);
      /* 플라스크 */
      var a = S.act, fv = fillOf(cur.V);
      if (a && a.k === 'cyl') {
        var u = a.t < 1.6 ? a.t / 1.6 : (a.t < 2.8 ? 1 : Math.max(0, 1 - (a.t - 2.8) / 1.2));
        var px = CY.x - 118, py = CY.y0 - 40, ang = -(a.t < 2.8 ? Math.min(1, a.t / .5) : Math.max(0, 1 - (a.t - 3.6) / .5)) * 1.05;
        c.save(); c.translate(px, py); c.rotate(-ang); flask(c, 0, 178, fv * (1 - u)); c.restore();
        if (u > 0 && u < 1) { c.strokeStyle = 'rgba(90,170,255,.8)'; c.lineWidth = 6; c.beginPath(); c.moveTo(px + 14, py + 6); c.quadraticCurveTo(CY.x - 14, py + 10, CY.x - 8, CY.y0 + 50); c.stroke(); }
      } else {
        var boil = a && a.k === 'heat' && a.run.t >= a.run.tb * .97 && !a.run.done;
        flask(c, S.x, S.y, fv, { bub: boil, t: S.t });
        if (a && a.k === 'heat') { c.strokeStyle = '#d5dbe3'; c.lineWidth = 4; c.beginPath(); c.moveTo(S.x + 6, S.y - 230); c.lineTo(S.x + 6, S.y - 26); c.stroke(); c.fillStyle = '#7cf29a'; rr(c, S.x - 2, S.y - 34, 16, 18, 5); c.fill(); }
        if (S.at === 'home') { var h = handle(); c.strokeStyle = 'rgba(255,214,10,.6)'; c.lineWidth = 3; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(S.x + 40, h.y); c.lineTo(h.x - 16, h.y); c.stroke(); c.setLineDash([]);
          c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(h.x, h.y, 17, 0, TAU); c.fill(); txt(c, '▲', h.x, h.y - 24, '#ffd60a', 16, 'center'); txt(c, '▼', h.x, h.y + 38, '#ffd60a', 16, 'center'); }
      }
      if (S.msgT > 0) tagBox(c, S.msg, 560, 440, '#ffb4a8', 20);
      txt(c, '기구 크기·시간은 실제와 달라요 · 1기압', W - 14, 394, 'rgba(255,255,255,.5)', 15, 'right', 600);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; },
      info: function () { return { n: samples.filter(function (s) { return s.sum; }).length }; } };
  }

  /* =====================================================================
     단위 부피당 질량 비교하기 (철 조각 두 개 · 알루미늄 조각 두 개)
     ===================================================================== */
  var PIECES = [
    { n: '철 ⓐ', mat: '철', m: 11.8, v: 1.5, seed: 3 },
    { n: '철 ⓑ', mat: '철', m: 55.3, v: 7.0, seed: 7 },
    { n: '알루미늄 ⓒ', mat: '알루미늄', m: 13.5, v: 5.0, seed: 11 },
    { n: '알루미늄 ⓓ', mat: '알루미늄', m: 5.4, v: 2.0, seed: 5 }
  ];
  function blobPts(seed, r) { var p = [], k = 9; for (var i = 0; i < k; i++) { var a = i / k * TAU, f = .78 + .22 * Math.abs(Math.sin(seed * 12.9898 + i * 78.233)); p.push([Math.cos(a) * r * f, Math.sin(a) * r * f * .86]); } return p; }
  function metal(c, x, y, r, mat, seed) {
    var p = blobPts(seed, r); c.beginPath(); p.forEach(function (q, i) { if (i) c.lineTo(x + q[0], y + q[1]); else c.moveTo(x + q[0], y + q[1]); }); c.closePath();
    var g = c.createLinearGradient(x - r, y - r, x + r, y + r);
    if (mat === '철') { g.addColorStop(0, '#9aa3ae'); g.addColorStop(.5, '#5b636e'); g.addColorStop(1, '#353b44'); } else { g.addColorStop(0, '#ffffff'); g.addColorStop(.5, '#d3dae3'); g.addColorStop(1, '#9ba7b5'); }
    c.fillStyle = g; c.fill(); c.strokeStyle = mat === '철' ? '#262b32' : '#7f8a97'; c.lineWidth = 2.5; c.stroke();
    if (mat === '철') { c.fillStyle = 'rgba(0,0,0,.18)'; for (var i = 0; i < 5; i++) { c.beginPath(); c.arc(x + Math.sin(seed + i * 2.1) * r * .45, y + Math.cos(seed * 1.3 + i) * r * .35, 2 + i % 2, 0, TAU); c.fill(); } }
  }
  function createIron() {
    var W = 1120, H = 760, BY = 712;
    var TRAY = { x: 16, y: 16, w: 530, h: 200 }, SC = { x: 160, y: 600 }, CY = { x: 420, y0: 300, y1: BY, w: 118, cap: 50, w0: 20 };
    var TB = { x: 562, y: 16, w: 542, h: 266 }, GR = { x: 562, y: 298, w: 542, h: 446 };
    var P, logs = [], S;
    function home(i) { return { x: 84 + i * 128, y: 104 }; }
    function rad(p) { return 19 * Math.cbrt(p.v); }
    function reset() {
      P = PIECES.map(function (q, i) { var h = home(i); return { n: q.n, mat: q.mat, m: q.m, v: q.v, seed: q.seed, x: h.x, y: h.y, i: i, mm: null, vv: null, at: 'tray' }; });
      S = { drag: null, ox: 0, oy: 0, act: null, last: null, msg: '', msgT: 0, done: 0 };
    }
    reset();
    function say(s) { S.msg = s; S.msgT = 3; }
    function k() { return (CY.y1 - 14 - CY.y0 - 30) / CY.cap; }
    function level() { var a = S.act; if (a && a.k === 'cyl') { var u = cl((a.t - .3) / 1.2, 0, 1); if (a.t > 3.4) u = cl(1 - (a.t - 3.4) / .6, 0, 1); return CY.w0 + a.p.v * u; } return CY.w0; }
    function step(dt) {
      if (S.msgT > 0) S.msgT -= dt;
      var a = S.act; if (!a) return; a.t += dt; var p = a.p;
      if (a.k === 'scale') {
        if (a.t > .9 && p.mm == null) { p.mm = p.m; logs.push(p.n + ' · 질량 ' + fmt1(p.m) + ' g'); fin(p); }
        if (a.t > 2.0) { back(p); S.act = null; }
      } else if (a.k === 'cyl') {
        var bottom = CY.y1 - 14 - rad(p) * .8 - 4; p.x = CY.x; p.y = Math.min(bottom, CY.y0 - 40 + a.t * 260);
        if (a.t > 1.7 && p.vv == null) { p.vv = p.v; S.last = [CY.w0, CY.w0 + p.v]; logs.push(p.n + ' · 부피 ' + fmt1(CY.w0 + p.v) + ' mL − ' + fmt1(CY.w0) + ' mL = ' + fmt1(p.v) + ' cm³'); fin(p); }
        if (a.t > 3.4) p.y = Math.max(CY.y0 - 40, bottom - (a.t - 3.4) * 400);
        if (a.t > 4.0) { back(p); S.act = null; }
      }
    }
    function fin(p) { if (p.mm != null && p.vv != null && !p.sum) { p.sum = true; S.done++; logs.push('<b>' + p.n + '</b> · 1 cm³당 질량 = ' + fmt1(p.m) + ' g ÷ ' + fmt1(p.v) + ' cm³ ≈ <b>' + fmt1(p.m / p.v) + ' g</b>'); } }
    function back(p) { var h = home(p.i); p.x = h.x; p.y = h.y; p.at = 'tray'; }
    function down(x, y) {
      if (S.act) { say('측정이 끝날 때까지 기다려요.'); return true; }
      for (var i = P.length - 1; i >= 0; i--) { var p = P[i]; if (Math.hypot(x - p.x, y - p.y) < rad(p) + 14) { S.drag = p; S.ox = x - p.x; S.oy = y - p.y; p.at = 'drag'; return true; } }
      return false;
    }
    function move(x, y) { var p = S.drag; if (!p) return; p.x = cl(x - S.ox, 30, W - 30); p.y = cl(y - S.oy, 30, BY - 20); }
    function up() {
      var p = S.drag; if (!p) return; S.drag = null;
      if (p.x > 40 && p.x < 300 && p.y > 420) { p.x = SC.x; p.y = SC.y - 8 - rad(p) * .8; p.at = 'scale'; S.act = { k: 'scale', t: 0, p: p }; }
      else if (Math.abs(p.x - CY.x) < 90 && p.y > 230) { p.at = 'cyl'; S.act = { k: 'cyl', t: 0, p: p }; }
      else back(p);
    }
    function drawCyl(c) {
      var x0 = CY.x - CY.w / 2, kk = k(), base = CY.y1 - 14, lv = level(), top = base - lv * kk;
      c.fillStyle = 'rgba(200,225,255,.07)'; c.fillRect(x0, CY.y0, CY.w, base - CY.y0);
      c.fillStyle = 'rgba(60,140,235,.55)'; c.fillRect(x0 + 3, top, CY.w - 6, base - top); c.fillStyle = 'rgba(200,235,255,.85)'; c.fillRect(x0 + 3, top, CY.w - 6, 3);
      for (var v = 0; v <= CY.cap; v += 1) { var yy = base - v * kk; c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = v % 5 ? 1 : 2.2; c.beginPath(); c.moveTo(x0 + 4, yy); c.lineTo(x0 + (v % 10 === 0 ? 30 : v % 5 ? 12 : 20), yy); c.stroke(); if (v % 10 === 0 && v) txt(c, '' + v, x0 + 34, yy + 6, 'rgba(255,255,255,.75)', 15, 'left', 600); }
      c.strokeStyle = 'rgba(225,240,255,.9)'; c.lineWidth = 4; c.beginPath(); c.moveTo(x0 - 8, CY.y0 - 4); c.lineTo(x0, CY.y0 + 6); c.lineTo(x0, base); c.lineTo(x0 + CY.w, base); c.lineTo(x0 + CY.w, CY.y0); c.stroke();
      c.fillStyle = '#c9d3df'; rr(c, CY.x - 76, base - 2, 152, 16, 6); c.fill();
      txt(c, 'mL', x0 + CY.w - 8, CY.y0 + 26, 'rgba(255,255,255,.6)', 15, 'right', 700);
      txt(c, '눈금실린더', CY.x, BY + 34, '#d5dbe3', 18, 'center', 700);
      if (S.last) tagBox(c, '물 ' + fmt1(S.last[0]) + ' → ' + fmt1(S.last[1]) + ' mL', CY.x, CY.y0 - 54, '#7cf29a', 19);
      else tagBox(c, '물 ' + fmt1(CY.w0) + ' mL', CY.x, CY.y0 - 54, '#9fd3ff', 19);
    }
    function drawTable(c) {
      rr(c, TB.x, TB.y, TB.w, TB.h, 16); c.fillStyle = 'rgba(8,14,24,.85)'; c.fill();
      var cx = [TB.x + 16, TB.x + 238, TB.x + 340, TB.x + 524];
      txt(c, '조각', cx[0], TB.y + 34, '#aeb8c6', 18, 'left', 700); txt(c, '질량(g)', cx[1], TB.y + 34, '#aeb8c6', 18, 'right', 700); txt(c, '부피(cm³)', cx[2] + 20, TB.y + 34, '#aeb8c6', 18, 'right', 700); txt(c, '1 cm³당 질량', cx[3], TB.y + 34, '#aeb8c6', 18, 'right', 700);
      P.forEach(function (p, i) {
        var y = TB.y + 86 + i * 50; c.strokeStyle = 'rgba(255,255,255,.1)'; c.lineWidth = 1; c.beginPath(); c.moveTo(TB.x + 12, y - 34); c.lineTo(TB.x + TB.w - 12, y - 34); c.stroke();
        txt(c, p.n, cx[0], y, p.mat === '철' ? '#c7d2e0' : '#ffffff', 19, 'left', 800);
        txt(c, p.mm != null ? fmt1(p.mm) : '—', cx[1], y, p.mm != null ? '#e8eef6' : 'rgba(255,255,255,.3)', 20, 'right', 700);
        txt(c, p.vv != null ? fmt1(p.vv) : '—', cx[2] + 20, y, p.vv != null ? '#e8eef6' : 'rgba(255,255,255,.3)', 20, 'right', 700);
        txt(c, p.sum ? fmt1(p.m / p.v) + ' g' : '—', cx[3], y, p.sum ? '#ffd60a' : 'rgba(255,255,255,.3)', 22, 'right', 800);
      });
    }
    function drawGraph(c) {
      rr(c, GR.x, GR.y, GR.w, GR.h, 16); c.fillStyle = 'rgba(8,14,24,.85)'; c.fill();
      var x0 = GR.x + 70, x1 = GR.x + GR.w - 24, y0 = GR.y + 50, y1 = GR.y + GR.h - 56;
      var X = function (v) { return x0 + (x1 - x0) * v / 8; }, Y = function (m) { return y1 - (y1 - y0) * m / 60; };
      for (var m = 0; m <= 60; m += 10) { c.strokeStyle = 'rgba(255,255,255,.07)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x0, Y(m)); c.lineTo(x1, Y(m)); c.stroke(); txt(c, '' + m, x0 - 8, Y(m) + 6, '#aeb8c6', 15, 'right', 600); }
      for (var v = 0; v <= 8; v += 2) txt(c, '' + v, X(v), y1 + 22, '#aeb8c6', 15, 'center', 600);
      c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, y0 - 8); c.lineTo(x0, y1); c.lineTo(x1 + 4, y1); c.stroke();
      txt(c, '질량(g)', GR.x + 14, GR.y + 32, '#c7d2e0', 17, 'left', 700); txt(c, '부피(cm³)', x1, y1 + 44, '#c7d2e0', 17, 'right', 700);
      ['철', '알루미늄'].forEach(function (mat) {
        var q = P.filter(function (p) { return p.mat === mat && p.sum; });
        if (q.length >= 2) { var d = q[0].m / q[0].v, ve = Math.min(8, 60 / d); c.save(); c.setLineDash(mat === '철' ? [] : [12, 8]); c.strokeStyle = mat === '철' ? 'rgba(200,210,225,.8)' : 'rgba(255,255,255,.75)'; c.lineWidth = 3; c.beginPath(); c.moveTo(X(0), Y(0)); c.lineTo(X(ve), Y(ve * d)); c.stroke(); c.restore();
          tagBox(c, mat + (mat === '철' ? ' (실선)' : ' (점선)'), X(ve) - (mat === '철' ? 70 : 60), Y(ve * d) + (mat === '철' ? 4 : -16), '#ffd60a', 16); }
      });
      P.forEach(function (p) { if (!p.sum) return; var px = X(p.v), py = Y(p.m);
        if (p.mat === '철') { c.fillStyle = '#ffd60a'; c.beginPath(); c.arc(px, py, 9, 0, TAU); c.fill(); } else { c.fillStyle = '#ffd60a'; c.fillRect(px - 8, py - 8, 16, 16); }
        txt(c, p.n.slice(-1), px + 14, py + 22, '#fff', 15, 'left', 700); });
      if (!P.some(function (p) { return p.sum; })) txt(c, '질량과 부피를 모두 재면 점이 찍혀요', (x0 + x1) / 2, (y0 + y1) / 2, 'rgba(255,255,255,.45)', 17, 'center', 600);
      txt(c, '● 철   ■ 알루미늄', x1, GR.y + 32, '#c7d2e0', 16, 'right', 700);
    }
    function draw(c) {
      bench(c, W, H, BY);
      rr(c, TRAY.x, TRAY.y, TRAY.w, TRAY.h, 16); c.fillStyle = 'rgba(8,14,24,.75)'; c.fill();
      txt(c, '조각을 끌어 저울과 눈금실린더에 넣어요', TRAY.x + 16, TRAY.y + 30, '#c7d2e0', 18, 'left', 700);
      P.forEach(function (p, i) { var h = home(i); txt(c, p.n, h.x, TRAY.y + 186, '#e8eef6', 15, 'center', 800);
        var mk = (p.mm != null ? '질량' : '') + (p.mm != null && p.vv != null ? '·' : '') + (p.vv != null ? '부피' : ''); if (mk) { txt(c, mk, h.x - 8, TRAY.y + 160, '#7cf29a', 13, 'center', 700); c.font = '700 13px Pretendard Variable, system-ui'; var mw = c.measureText(mk).width / 2 + 4; c.strokeStyle = '#7cf29a'; c.lineWidth = 3; c.beginPath(); c.moveTo(h.x - 8 + mw, TRAY.y + 154); c.lineTo(h.x - 8 + mw + 5, TRAY.y + 159); c.lineTo(h.x - 8 + mw + 13, TRAY.y + 147); c.stroke(); } });
      scale(c, SC.x, SC.y, 210, S.act && S.act.k === 'scale' && S.act.t > .9 ? fmt1(S.act.p.m) + ' g' : '0.0 g', !!(S.act && S.act.k === 'scale'));
      txt(c, '전자저울', SC.x, BY + 34, '#d5dbe3', 18, 'center', 700);
      drawCyl(c);
      P.forEach(function (p) { if (p.at === 'cyl') { c.strokeStyle = '#e8e0c8'; c.lineWidth = 2; c.beginPath(); c.moveTo(p.x, CY.y0 - 70); c.lineTo(p.x, p.y - rad(p) * .7); c.stroke(); } });
      var x0 = CY.x - CY.w / 2;
      P.forEach(function (p) { var s = p.at === 'cyl' ? .8 : 1; metal(c, p.x, p.y, rad(p) * s, p.mat, p.seed); });
      /* 실린더 안 물을 조각 위에 반투명하게 한 번 더 */
      var a = S.act; if (a && a.k === 'cyl') { var kk = k(), base = CY.y1 - 14, top = base - level() * kk; c.fillStyle = 'rgba(60,140,235,.28)'; c.fillRect(x0 + 3, top, CY.w - 6, base - top); }
      drawTable(c); drawGraph(c);
      if (S.msgT > 0) tagBox(c, S.msg, 290, 260, '#ffb4a8', 20);
      txt(c, '1 mL = 1 cm³ · 조각 크기 과장', 22, 252, 'rgba(255,255,255,.55)', 15, 'left', 600);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: S.done }; } };
  }

  /* =====================================================================
     뜨고 가라앉기 : 물체를 끌어 물에 넣고, 식용유를 부어 봄
     ===================================================================== */
  var THINGS = [
    { n: '큰 통나무', m: 15000, v: 30000, w: 250, h: 70, kind: 'log' },
    { n: '작은 나무 조각', m: 5, v: 10, w: 56, h: 24, kind: 'wood' },
    { n: '쇠못', m: 3.95, v: .5, w: 80, h: 12, kind: 'nail' },
    { n: '알루미늄 조각', m: 13.5, v: 5, w: 36, h: 32, kind: 'al' },
    { n: '스타이로폼 조각', m: 1.5, v: 50, w: 70, h: 36, kind: 'foam' }
  ];
  function thing(c, o, x, y) {
    var w = o.w, h = o.h;
    if (o.kind === 'log' || o.kind === 'wood') {
      var g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#c08a55'); g.addColorStop(1, '#7a4f2b'); c.fillStyle = g; rr(c, x, y, w, h, h * .45); c.fill();
      c.strokeStyle = 'rgba(70,40,20,.6)'; c.lineWidth = 2; for (var i = 1; i < 4; i++) { c.beginPath(); c.moveTo(x + h * .4, y + h * i / 4); c.lineTo(x + w - h * .6, y + h * i / 4 + (i % 2 ? 2 : -2)); c.stroke(); }
      c.fillStyle = '#e0b27c'; c.beginPath(); c.ellipse(x + w - h * .32, y + h / 2, h * .3, h * .48, 0, 0, TAU); c.fill(); c.strokeStyle = '#8a5a30'; c.beginPath(); c.ellipse(x + w - h * .32, y + h / 2, h * .16, h * .26, 0, 0, TAU); c.stroke();
    } else if (o.kind === 'nail') {
      c.fillStyle = '#c3cad3'; rr(c, x + 8, y + 2, w - 18, h - 4, 3); c.fill(); c.fillStyle = '#9aa3ae'; rr(c, x, y - 2, 10, h + 4, 2); c.fill();
      c.beginPath(); c.moveTo(x + w - 10, y + 2); c.lineTo(x + w, y + h / 2); c.lineTo(x + w - 10, y + h - 2); c.closePath(); c.fill();
    } else if (o.kind === 'al') {
      var g2 = c.createLinearGradient(x, y, x + w, y + h); g2.addColorStop(0, '#ffffff'); g2.addColorStop(1, '#9ba7b5'); c.fillStyle = g2; rr(c, x, y, w, h, 5); c.fill(); c.strokeStyle = '#7f8a97'; c.lineWidth = 2; c.stroke();
    } else {
      c.fillStyle = '#f4f6f8'; rr(c, x, y, w, h, 6); c.fill(); c.fillStyle = 'rgba(180,190,205,.6)'; for (var j = 0; j < 9; j++) { c.beginPath(); c.arc(x + 8 + ((Math.abs(Math.sin(j*12.9898+4.1)*43758.5453)%1)*(w - 14)), y + 8 + ((Math.abs(Math.sin(j*78.233+1.3)*24634.6345)%1)*(h - 12)), 3, 0, TAU); c.fill(); }
      c.strokeStyle = '#b9c2cd'; c.lineWidth = 2; rr(c, x, y, w, h, 6); c.stroke();
    }
  }
  function createFloat() {
    var W = 1120, H = 760, BY = 724;
    var T = { x0: 380, x1: 1096, y0: 150, y1: 700 }, WS = 330, OIL = 64, RHO_O = .92;
    var TRAY = { x: 16, y: 16, w: 346, h: 690 };
    var O, S, logs = [], seen;
    function home(i) { return { x: 40, y: [100, 216, 306, 396, 486][i] }; }
    var BOT = { x: 250, y: 660 };
    function reset() {
      O = THINGS.map(function (q, i) { var h = home(i); return { n: q.n, m: q.m, v: q.v, w: q.w, h: q.h, kind: q.kind, rho: q.m / q.v, x: h.x, y: h.y, i: i, at: 'tray', vy: 0 }; });
      S = { drag: null, ox: 0, oy: 0, oil: 0, pour: -1, bx: BOT.x, by: BOT.y, t: 0 }; seen = {};
    }
    reset();
    function surf() { return WS - S.oil * OIL; }
    /* 물체 위쪽 y 에서 잠긴 부분이 받는 「밀도×길이」 합 */
    function sub(y, h) {
      var top = y, bot = y + h, s = 0, ws = WS, os = surf();
      s += Math.max(0, Math.min(bot, T.y1) - Math.max(top, ws)) * 1.0;
      if (S.oil > 0) s += Math.max(0, Math.min(bot, ws) - Math.max(top, os)) * RHO_O;
      return s;
    }
    function eqY(o) {
      if (o.rho >= 1) return T.y1 - o.h;
      var need = o.rho * o.h, lo = surf() - o.h - 5, hi = T.y1 - o.h;
      for (var k = 0; k < 40; k++) { var mid = (lo + hi) / 2; if (sub(mid, o.h) < need) lo = mid; else hi = mid; }
      return (lo + hi) / 2;
    }
    function step(dt) {
      S.t += dt;
      if (S.pour >= 0) { S.pour += dt; S.oil = cl(S.pour / 2.2, 0, 1); if (S.pour > 2.6) { S.pour = -1; S.bx = BOT.x; S.by = BOT.y; } }
      O.forEach(function (o) {
        if (o.at !== 'tank') return;
        var ty = eqY(o);
        if (o.rho >= 1) { o.y = Math.min(ty, o.y + (o.y < surf() - o.h ? 360 : 70) * dt); }
        else { if (o.y < surf() - o.h - 10 && ty > o.y) o.y = Math.min(ty, o.y + 320 * dt); else o.y += (ty - o.y) * Math.min(1, dt * 2.5); }
        if (!o.logd && Math.abs(o.y - ty) < 2) { o.logd = true; var fl = o.rho < 1;
          logs.push(o.n + ' · 질량 ' + (o.m >= 1000 ? o.m.toLocaleString() : o.m) + ' g · 부피 ' + (o.v >= 1000 ? o.v.toLocaleString() : o.v) + ' cm³ → <b>' + (fl ? '떴어요' : '가라앉았어요') + '</b> · 1 cm³당 ' + (o.rho < .1 ? o.rho.toFixed(2) : fmt1(o.rho)) + ' g');
        }
      });
    }
    function down(x, y) {
      if (S.pour < 0 && S.oil === 0 && Math.hypot(x - S.bx, y - (S.by - 50)) < 70) { S.drag = 'bottle'; S.ox = x - S.bx; S.oy = y - S.by; return true; }
      for (var i = O.length - 1; i >= 0; i--) { var o = O[i]; if (x > o.x - 12 && x < o.x + o.w + 12 && y > o.y - 16 && y < o.y + o.h + 16) { S.drag = o; S.ox = x - o.x; S.oy = y - o.y; o.at = 'drag'; o.vy = 0; return true; } }
      return false;
    }
    function move(x, y) {
      if (S.drag === 'bottle') { S.bx = cl(x - S.ox, 60, W - 60); S.by = cl(y - S.oy, 120, BY); return; }
      var o = S.drag; if (!o) return; o.x = cl(x - S.ox, 10, W - o.w - 10); o.y = cl(y - S.oy, 10, T.y1 - o.h);
    }
    function up() {
      var o = S.drag; S.drag = null; if (!o) return;
      if (o === 'bottle') {
        if (S.bx > T.x0 && S.by < WS + 60) { S.pour = 0; S.bx = cl(S.bx, T.x0 + 60, T.x1 - 60); S.by = T.y0 + 10; logs.push('식용유를 부었어요 → <b>물과 섞이지 않고 위에 층을 이뤄요</b> · 1 cm³당 0.92 g'); seen.oil = 1; }
        else { S.bx = BOT.x; S.by = BOT.y; }
        return;
      }
      var cx = o.x + o.w / 2;
      if (cx > T.x0 + 10 && cx < T.x1 - 10) { o.at = 'tank'; o.x = freeX(o, cl(o.x, T.x0 + 6, T.x1 - o.w - 6)); o.logd = false; seen[o.n] = 1; if (o.y > surf() - o.h) o.y = Math.min(o.y, surf() - o.h - 6); }
      else { var h = home(o.i); o.x = h.x; o.y = h.y; o.at = 'tray'; }
    }
    /* 같은 높이(뜨는 것끼리, 가라앉는 것끼리)에서 겹치지 않는 가로 자리 */
    function freeX(o, x0) {
      var oth = O.filter(function (q) { return q !== o && q.at === 'tank' && (q.rho < 1) === (o.rho < 1); });
      function ok(x) { return x >= T.x0 + 6 && x + o.w <= T.x1 - 6 && oth.every(function (q) { return x + o.w + 10 < q.x || x > q.x + q.w + 10; }); }
      for (var d = 0; d < 720; d += 6) { if (ok(x0 + d)) return x0 + d; if (ok(x0 - d)) return x0 - d; }
      return x0;
    }
    function bottle(c, x, y, tilt) {
      c.save(); c.translate(x, y); c.rotate(tilt);
      c.fillStyle = 'rgba(255,214,90,.85)'; rr(c, -34, -110, 68, 110, 14); c.fill(); c.strokeStyle = 'rgba(255,240,200,.9)'; c.lineWidth = 3; c.stroke();
      c.fillStyle = 'rgba(255,214,90,.85)'; rr(c, -12, -140, 24, 34, 6); c.fill(); c.fillStyle = '#e8572a'; rr(c, -14, -150, 28, 14, 4); c.fill();
      c.fillStyle = 'rgba(255,255,255,.85)'; rr(c, -26, -76, 52, 30, 6); c.fill(); txt(c, '식용유', 0, -54, '#6a4a10', 15, 'center', 800);
      c.restore();
    }
    function draw(c) {
      bench(c, W, H, BY);
      rr(c, TRAY.x, TRAY.y, TRAY.w, TRAY.h, 16); c.fillStyle = 'rgba(8,14,24,.75)'; c.fill();
      txt(c, '끌어서 물에 넣어요', TRAY.x + 16, TRAY.y + 30, '#c7d2e0', 19, 'left', 700);
      O.forEach(function (o, i) { var h = home(i); txt(c, o.n, 40, h.y - 12, seen[o.n] ? '#7cf29a' : '#e8eef6', 18, 'left', 800); });
      /* 수조 */
      var os = surf();
      c.fillStyle = 'rgba(200,225,255,.05)'; c.fillRect(T.x0, T.y0, T.x1 - T.x0, T.y1 - T.y0);
      var g = c.createLinearGradient(0, WS, 0, T.y1); g.addColorStop(0, 'rgba(80,160,240,.45)'); g.addColorStop(1, 'rgba(30,90,190,.7)'); c.fillStyle = g; c.fillRect(T.x0, WS, T.x1 - T.x0, T.y1 - WS);
      if (S.oil > 0) { var g2 = c.createLinearGradient(0, os, 0, WS); g2.addColorStop(0, 'rgba(255,210,80,.62)'); g2.addColorStop(1, 'rgba(235,180,40,.62)'); c.fillStyle = g2; c.fillRect(T.x0, os, T.x1 - T.x0, WS - os); c.fillStyle = 'rgba(255,240,180,.9)'; c.fillRect(T.x0, os, T.x1 - T.x0, 3); }
      c.fillStyle = 'rgba(210,240,255,.85)'; c.fillRect(T.x0, WS, T.x1 - T.x0, 3);
      O.forEach(function (o) { if (o.at === 'tank' || o.at === 'drag') return; thing(c, o, o.x, o.y); });
      O.forEach(function (o) { if (o.at === 'tank') thing(c, o, o.x, o.y); });
      /* 물·기름을 물체 위에 반투명하게 덮어 잠긴 모습 */
      c.fillStyle = 'rgba(40,120,220,.22)'; c.fillRect(T.x0, WS, T.x1 - T.x0, T.y1 - WS);
      if (S.oil > 0) { c.fillStyle = 'rgba(240,190,60,.2)'; c.fillRect(T.x0, os, T.x1 - T.x0, WS - os); }
      c.strokeStyle = 'rgba(225,240,255,.85)'; c.lineWidth = 5; c.beginPath(); c.moveTo(T.x0, T.y0); c.lineTo(T.x0, T.y1); c.lineTo(T.x1, T.y1); c.lineTo(T.x1, T.y0); c.stroke();
      if (Object.keys(seen).length) { tagBox(c, '물 · 1 cm³당 1.0 g', T.x0 + 120, WS + 50, '#9fd3ff', 17); if (S.oil >= 1) tagBox(c, '식용유', T.x1 - 60, os + 40, '#ffd60a', 17); }
      if (S.pour >= 0 && S.pour < 2.2) { c.strokeStyle = 'rgba(255,210,80,.9)'; c.lineWidth = 7; c.beginPath(); c.moveTo(S.bx + 40, S.by - 10); c.lineTo(S.bx + 44, os); c.stroke(); }
      if (S.oil === 0 || S.pour >= 0) bottle(c, S.bx, S.by, S.pour >= 0 ? 1.9 : 0);
      if (S.oil === 0 && S.pour < 0 && S.drag !== 'bottle') txt(c, '식용유 병도 끌어 부어 봐요', BOT.x - 6, BOT.y + 34, 'rgba(255,255,255,.6)', 15, 'center', 600);
      O.forEach(function (o) { if (o.at === 'drag') thing(c, o, o.x, o.y); });
      txt(c, '물체 크기는 실제와 달라요(통나무는 줄여 그림)', W - 14, H - 10, 'rgba(255,255,255,.5)', 15, 'right', 600);
    }
    return { step: step, draw: draw, down: down, move: move, up: up, reset: function () { reset(); },
      take: function () { var o = logs; logs = []; return o; }, info: function () { return { n: Object.keys(seen).length }; } };
  }

  window.PR1 = { createWater: createWater, createIron: createIron, createFloat: createFloat, flask: flask, scale: scale, metal: metal, thing: thing, bench: bench };
})();
