/* 열 단원 기록 게임 (수업 화면 안 게임 장면) · 힘 단원 games.js 와 같은 틀
   - 장면 안 <div class="gm" data-game="temp|..."> 에 게임을 그림
   - 학생 혼자 해 보기(solo)에서는 한 판이 끝날 때마다 기록을 학생 앱으로 보냄 → TV 순위표 · 수업 기록
   - 주소의 tries=N 이면 N판까지만 (선생님이 보낼 때 고른 기회 수)
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
var root = document.querySelector('.gm[data-game]'); if (!root) return;
var css = document.createElement('style');
css.textContent = ".gm{display:flex;gap:24px;color:#fff;align-items:flex-start}.gm *{box-sizing:border-box}" +
  ".gm .gst{position:relative;width:1100px;height:619px;background:#000;border-radius:18px;overflow:hidden;flex:none;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;box-shadow:0 0 0 2px #2c2c2e}" +
  ".gm canvas{position:absolute;inset:0;width:100%;height:100%}.gm .ghud{position:absolute;left:16px;top:12px;right:16px;display:flex;justify-content:space-between;font-size:22px;pointer-events:none}.gm .ghud b{font-size:26px}" +
  ".gm .gside{flex:1;min-width:0;display:flex;flex-direction:column;gap:14px;font-size:22px;max-height:760px;overflow:auto;padding-right:4px}" +
  ".gm .ghow{line-height:1.5;color:#d6d6db}.gm .gnote{font-size:20px;font-weight:700;color:#FFD60A;line-height:1.45}" +
  ".gm .gctl{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.gm .gb{min-height:60px;padding:10px 22px;border-radius:16px;border:0;background:#0A84FF;color:#fff;font-size:24px;font-weight:700;line-height:1.2;font-family:inherit;cursor:pointer}" +
  ".gm .gb.gh{background:transparent;border:2px solid #0A84FF;color:#64aaff;min-width:60px}.gm .gb:disabled{opacity:.4;cursor:default}" +
  ".gm input[type=range]{flex:1;min-width:150px;height:50px;accent-color:#0A84FF}.gm .val{font-weight:800;font-size:28px;font-variant-numeric:tabular-nums}" +
  ".gm .gmsg{min-height:30px;font-weight:700;line-height:1.45}.gm .gmsg.ok{color:#30d158}.gm .gmsg.no{color:#ff6b6b}" +
  ".gm .gres{background:#1c1c1f;border-radius:16px;padding:16px 18px;line-height:1.45}.gm .gres:empty{display:none}.gm .gres textarea{width:100%;min-height:90px;font-size:22px;line-height:1.4;font-family:inherit;border-radius:12px;background:#000;color:#fff;border:1px solid #3a3a3c;padding:10px;margin-top:8px}" +
  ".gm .chipb{background:#FFD60A;color:#000;border-radius:12px;padding:8px 14px;font-weight:800;font-size:24px}.gm .qtx{font-size:26px;font-weight:600;line-height:1.45;margin:0 0 12px}" +
  ".gm .opts{display:grid;grid-template-columns:1fr 1fr;gap:12px}.gm .opts .gb{background:#2c2c2e;border:2px solid #48484a}.gm .new{background:#FFD60A;color:#000;border-radius:8px;padding:0 8px;margin-left:8px;font-weight:800}" +
  ".gm .grow{display:flex;gap:10px;align-items:center;width:100%}.gm .mute{color:#a1a1a8}.gm .small{font-size:19px}";
document.head.appendChild(css);
root.innerHTML = '<div class="gst"><canvas></canvas><div class="ghud"><span class="hl"></span><span class="hr"></span></div></div>' +
  '<div class="gside"><div class="ghow"></div><div class="gctl"></div><div class="gmsg"></div><div class="gres"></div><div class="gnote"></div></div>';
var $ = function (s) { return root.querySelector(s); };
var stage = $('.gst'), cv = $('canvas'), cx = cv.getContext('2d'), CTL = $('.gctl');
var W = stage.clientWidth || 1100, H = stage.clientHeight || 619, RW = 0;
var UQ = new URLSearchParams(location.search), SOLO = UQ.get('s') === '1' && UQ.get('solo') === '1', LIM = SOLO && UQ.has('tries'), T = +UQ.get('tries') || 0, used = 0;
// 무대는 1920×1080 장면 안에서 축소되어 보이므로, 그리기는 장면 좌표(1100×619)로 하고 화면 크기에 맞춰 선명하게
function fit() { var r = cv.getBoundingClientRect(); if (!r.width) return; RW = r.width; W = stage.clientWidth; H = stage.clientHeight; var k = r.width / W * (devicePixelRatio || 1); cv.width = Math.round(W * k); cv.height = Math.round(H * k); cx.setTransform(k, 0, 0, k, 0, 0); }
function ensureFit() { var r = cv.getBoundingClientRect(); if (r.width && Math.abs(r.width - RW) > .5) fit(); }
addEventListener('resize', function () { RW = 0; if (G && G.ready) G.draw(); });
const g = 9.8, esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hud = (l, r) => { $('.hl').innerHTML = l; $('.hr').innerHTML = r || ''; };
const msg = (t, k) => { const m = $('.gmsg'); m.textContent = t; m.className = 'gmsg ' + (k || ''); };
function arrow(x1, y1, x2, y2, col, w, label) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return;
  cx.strokeStyle = cx.fillStyle = col; cx.lineWidth = w || 4; cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2 - Math.cos(a) * 10, y2 - Math.sin(a) * 10); cx.stroke();
  cx.beginPath(); cx.moveTo(x2, y2); cx.lineTo(x2 - Math.cos(a - .45) * 16, y2 - Math.sin(a - .45) * 16); cx.lineTo(x2 - Math.cos(a + .45) * 16, y2 - Math.sin(a + .45) * 16); cx.fill();
  if (label) { cx.font = '600 15px system-ui'; cx.textAlign = 'center'; const nx = -Math.sin(a), ny = Math.cos(a); cx.fillText(label, (x1 + x2) / 2 + nx * 18, (y1 + y2) / 2 + ny * 18 + 5); }
}
const text = (t, x, y, col, size, al) => { cx.fillStyle = col || '#fff'; cx.font = (size ? '600 ' + size : '600 15') + 'px system-ui'; cx.textAlign = al || 'left'; cx.fillText(t, x, y); };
let raf = 0; const loop = (f) => { cancelAnimationFrame(raf); let t0 = performance.now(); const step = (t) => { const dt = Math.min(.05, (t - t0) / 1000); t0 = t; if (f(dt) !== false) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
const pt = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
const post = (o) => { try { parent.postMessage(o, '*'); } catch (e) {} };

/* 한 판이 끝났을 때: 기록 보내기 · 돌아보기 · 다시 하기 */
function finish(v, line) {
  const R = $('.gres'), low = G.better === 'low';
  if (SOLO) { used++; post({ type: 'game', game: G.id, v: v, low: low, txt: G.fmt(v) }); }
  const left = LIM ? T - used : null, more = !LIM || left > 0;
  R.innerHTML = '<b style="font-size:26px">내 기록 ' + esc(G.fmt(v)) + '</b><div class="mute small">' + esc(line) + '</div>' +
    (SOLO ? '<div style="margin-top:12px">다음에 한다면 무엇을 바꿔 볼까? 왜?</div><textarea maxlength="200" placeholder="예) 얼음에서는 너무 멀리 가서 미는 속력을 줄여 볼래요. 마찰력이 작으니까요."></textarea><div class="gctl" style="margin-top:8px"><button class="gb" data-r="send">돌아보기 보내기</button></div>' : '') +
    '<div class="gctl" style="margin-top:10px"><button class="gb gh" data-r="again"' + (more ? '' : ' disabled') + '>' + (more ? '다시 하기' + (LIM ? ' (남은 기회 ' + left + '번)' : '') : '기회를 다 썼어요') + '</button></div>';
  const sb = R.querySelector('[data-r=send]');
  if (sb) sb.onclick = () => { const t = R.querySelector('textarea').value.trim(); if (!t) { R.querySelector('textarea').focus(); return; } post({ type: 'gamerefl', game: G.id, refl: t.slice(0, 200) }); sb.disabled = true; sb.textContent = '보냈어요'; };
  R.querySelector('[data-r=again]').onclick = () => start();
}
/* ---------- 열 1차시 온도 탐정 ----------
   상자 세 개에 같은 기체(질소)가 들어 있고 온도만 다르다. 입자 속력은 실제 비율(√T) 그대로.
   온도가 높은 상자부터 차례로 누른다. 5단계 · 틀리면 +5초 · 기록 = 걸린 시간 (짧을수록 위) */
const KB = 1.380649e-23, MN2 = 28.014 * 1.66054e-27;
const vMean = (Tc) => Math.sqrt(8 * KB * (Tc + 273.15) / (Math.PI * MN2));
const randn = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.2832 * Math.random());
const H1 = { gate: true, id: 'temp', n: 1, title: '온도 탐정', link: '1차시 온도와 입자 운동',
  how: '세 상자에 같은 기체가 들어 있고 온도만 달라요. 입자의 움직임을 보고 온도가 가장 높은 상자부터 차례로 눌러요. 「자취 보기」를 켜면 노란 입자가 지나간 길이 보여요. 같은 시간에 더 먼 길을 가면 더 빠른 거예요.',
  note: '기록 기준: 5단계를 모두 맞히는 데 걸린 시간이에요. 틀리면 5초가 더해져요. 입자의 빠르기는 실제 비율 그대로예요.',
  ph: '예) 입자가 빠르게 움직이는 상자가 온도가 높다고 생각하고 골랐어요. 다음에는 자취의 길이도 같이 비교해 볼래요.',
  better: 'low', fmt: (v) => v.toFixed(1) + '초',
  rounds: [[-170, 30, 400], [-100, 50, 300], [-50, 60, 220], [-20, 70, 200], [0, 80, 180]],
  ui() { return '<button class="gb gh" data-r="trail">자취 보기</button><button class="gb gh" data-r="undo">다시 고르기</button><button class="gb" data-r="next" style="display:none">다음 단계 → <span data-r=nexttxt></span></button>'; },
  bind() {
    CTL.querySelector('[data-r=trail]').onclick = (e) => { this.trail = !this.trail; e.target.style.background = this.trail ? '#0A84FF' : ''; e.target.style.color = this.trail ? '#fff' : ''; this.B.forEach((b) => (b.tr = [])); };
    CTL.querySelector('[data-r=undo]').onclick = () => { if (!this.lock) { this.pick = []; this.draw(); } };
    CTL.querySelector('[data-r=next]').onclick = () => this.advance();
  },
  init() { this.r = 0; this.t = 0; this.pen = 0; this.trail = this.trail || false; this.lock = false; this.newRound(); this.timer(); },
  geo(i) { const w = (W - 80) / 3; return { x: 20 + i * (w + 20), y: 100, w: w, h: H - 190 }; },
  newRound() {
    const T = this.rounds[this.r].slice(); for (let i = 2; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [T[i], T[j]] = [T[j], T[i]]; }
    this.pick = []; this.reveal = false; this.lock = false;
    const nb = CTL.querySelector('[data-r=next]'); if (nb) nb.style.display = 'none';
    this.B = T.map((Tc, i) => { const g = this.geo(i), n = 22, r = 8, p = [], s = 95 * vMean(Tc) / vMean(20) / Math.sqrt(Math.PI / 2);
      for (let k = 0; k < n; k++) p.push({ x: r + (k % 5 + .5) * (g.w - 2 * r) / 5, y: r + (Math.floor(k / 5) + .5) * (g.h - 2 * r) / 5, vx: randn() * s, vy: randn() * s });
      return { T: Tc, g: g, p: p, r: r, tr: [] }; });
  },
  timer() { let last = performance.now(); loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.04, (now - last) / 1000); last = now; if (!this.lock) this.t += dt; this.sim(dt); this.draw(); }); },
  sim(dt) {
    this.B.forEach((b) => { const g = b.g, r = b.r, P = b.p; for (let s = 0; s < 2; s++) { const h = dt / 2;
      P.forEach((q) => { q.x += q.vx * h; q.y += q.vy * h; if (q.x < r) { q.x = r; q.vx = Math.abs(q.vx); } if (q.x > g.w - r) { q.x = g.w - r; q.vx = -Math.abs(q.vx); } if (q.y < r) { q.y = r; q.vy = Math.abs(q.vy); } if (q.y > g.h - r) { q.y = g.h - r; q.vy = -Math.abs(q.vy); } });
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const a = P[i], c = P[j], dx = c.x - a.x, dy = c.y - a.y, d2 = dx * dx + dy * dy; if (d2 < 4 * r * r && d2 > 1e-6) { const L = Math.sqrt(d2), nx = dx / L, ny = dy / L, ov = (2 * r - L) / 2; a.x -= nx * ov; a.y -= ny * ov; c.x += nx * ov; c.y += ny * ov; const pr = (a.vx - c.vx) * nx + (a.vy - c.vy) * ny; if (pr > 0) { a.vx -= pr * nx; a.vy -= pr * ny; c.vx += pr * nx; c.vy += pr * ny; } } } }
      b.tr.push([P[0].x, P[0].y, performance.now()]); while (b.tr.length && performance.now() - b.tr[0][2] > 1500) b.tr.shift(); });
  },
  down(e) {
    if (this.lock || this.done) return; const q = pt(e);
    for (let i = 0; i < 3; i++) { const g = this.B[i].g; if (q.x > g.x && q.x < g.x + g.w && q.y > g.y && q.y < g.y + g.h && this.pick.indexOf(i) < 0) { this.pick.push(i); break; } }
    if (this.pick.length === 3) this.check();
  },
  check() {
    const ok = this.pick.every((i, k) => k === 0 || this.B[this.pick[k - 1]].T > this.B[i].T);
    if (!ok) { this.pen += 5; msg('틀렸어요! 5초가 더해져요. 다시 골라 보세요.', 'no'); this.lock = true; setTimeout(() => { this.pick = []; this.lock = false; }, 900); return; }
    this.reveal = true; this.lock = true; msg((this.r + 1) + '단계 정답! 실제 온도를 확인하고 「다음 단계」를 눌러요.', 'ok');
    const nb = CTL.querySelector('[data-r=next]'); if (nb) { nb.style.display = ''; nb.querySelector('[data-r=nexttxt]').textContent = (this.r + 1 >= this.rounds.length) ? '결과 보기' : (this.r + 2) + '단계'; }
  },
  advance() {
    const nb = CTL.querySelector('[data-r=next]'); if (nb) nb.style.display = 'none';
    this.r++; if (this.r >= this.rounds.length) { this.done = true; this.draw(); const v = Math.round((this.t + this.pen) * 10) / 10; finish(v, '걸린 시간 ' + this.t.toFixed(1) + '초 + 틀려서 더한 시간 ' + this.pen + '초'); return; } this.newRound(); msg('');
  },
  draw() {
    cx.clearRect(0, 0, W, H);
    if (!this.B) return;
    this.B.forEach((b, i) => { const g = b.g, k = this.pick.indexOf(i);
      cx.fillStyle = '#0d2236'; cx.fillRect(g.x, g.y, g.w, g.h); cx.strokeStyle = k >= 0 ? '#FFD60A' : '#3a4a5a'; cx.lineWidth = k >= 0 ? 5 : 3; cx.strokeRect(g.x, g.y, g.w, g.h);
      cx.save(); cx.beginPath(); cx.rect(g.x, g.y, g.w, g.h); cx.clip();
      if (this.trail && b.tr.length > 1) { cx.strokeStyle = '#FFD60A'; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(g.x + b.tr[0][0], g.y + b.tr[0][1]); b.tr.forEach((p) => cx.lineTo(g.x + p[0], g.y + p[1])); cx.stroke(); }
      b.p.forEach((q, j) => { cx.fillStyle = (this.trail && j === 0) ? '#FFD60A' : '#9ad3ff'; cx.beginPath(); cx.arc(g.x + q.x, g.y + q.y, b.r, 0, 6.2832); cx.fill(); });
      cx.restore();
      text(String.fromCharCode(65 + i), g.x + 14, g.y - 14, '#a1a1a8', 22);
      if (k >= 0) { cx.fillStyle = '#FFD60A'; cx.beginPath(); cx.arc(g.x + g.w - 30, g.y - 26, 20, 0, 6.2832); cx.fill(); text(String(k + 1), g.x + g.w - 30, g.y - 18, '#000', 22, 'center'); }
      if (this.reveal) text(b.T + ' ℃ · 평균 ' + Math.round(vMean(b.T)) + ' m/s', g.x + g.w / 2, g.y + g.h + 34, '#FFD60A', 22, 'center');
    });
    if (!this.reveal) text('뜨거운 상자부터 1 → 2 → 3 차례로 눌러요', W / 2, H - 22, '#a1a1a8', 18, 'center');
    hud('<b>' + Math.min(5, this.r + 1) + ' / 5단계</b>', '<b>' + (this.t + this.pen).toFixed(1) + '초</b>' + (this.pen ? ' (+' + this.pen + ')' : ''));
  } };



/* ---------- 열 2차시 최종 온도 맞히기 ----------
   같은 물 두 덩어리를 섞으면 열평형 온도 = (m1T1 + m2T2) / (m1 + m2) (밖으로 새는 열 없음)
   5판 · 예상 온도와 실제의 차이를 더함 (작을수록 위) */
const H2 = { gate: true, id: 'mix', n: 2, title: '최종 온도 맞히기', link: '2차시 열평형',
  how: '두 비커의 물을 큰 통에 부어 섞어요. 섞은 뒤 몇 ℃에서 열평형이 될지 막대를 움직여 고르고 「섞기」를 눌러요. 질량이 큰 쪽의 온도에 더 가까워져요.',
  note: '기록 기준: 다섯 판에서 예상 온도와 실제 열평형 온도의 차이를 모두 더한 값이에요. 작을수록 위예요. 열은 밖으로 빠져나가지 않아요.',
  ph: '예) 질량이 큰 물 쪽의 온도에 가깝게 섞인다고 생각했어요. 다음에는 두 물의 질량 차이를 더 생각해 볼래요.',
  better: 'low', fmt: (v) => '오차 ' + v.toFixed(1) + ' ℃',
  ui() { return '<div class="grow"><span>예상</span><input type="range" min="0" max="100" step="1" value="50" data-r="g"><span class="val" data-r="gv">50 ℃</span></div><button class="gb" data-r="mix">섞기</button>'; },
  bind() {
    const g = CTL.querySelector('[data-r=g]'), gv = CTL.querySelector('[data-r=gv]');
    g.oninput = () => { this.guess = +g.value; gv.textContent = g.value + ' ℃'; this.draw(); };
    CTL.querySelector('[data-r=mix]').onclick = () => this.mix();
  },
  init() { this.r = 0; this.err = 0; this.guess = 50; this.newRound(); },
  newRound() {
    const pick = (a) => a[Math.floor(Math.random() * a.length)];
    this.q = { T1: 50 + Math.floor(Math.random() * 41), T2: 5 + Math.floor(Math.random() * 21), m1: pick([100, 150, 200, 300, 400]), m2: pick([100, 150, 200, 300, 400]) };
    if (this.r === 0) { this.q.m1 = 200; this.q.m2 = 200; }
    this.q.Te = (this.q.m1 * this.q.T1 + this.q.m2 * this.q.T2) / (this.q.m1 + this.q.m2);
    this.anim = -1; this.lock = false;
    const b = CTL.querySelector('[data-r=mix]'); if (b) b.disabled = false;
  },
  mix() {
    if (this.lock) return; this.lock = true; CTL.querySelector('[data-r=mix]').disabled = true; this.anim = 0;
    loop((dt) => { this.anim = Math.min(1, this.anim + dt / 1.6); this.draw(); if (this.anim >= 1) { this.result(); return false; } });
  },
  result() {
    const e = Math.abs(this.guess - this.q.Te); this.err += e;
    msg((this.r + 1) + '판: 열평형 ' + this.q.Te.toFixed(1) + ' ℃ · 내 예상 ' + this.guess + ' ℃ · 오차 ' + e.toFixed(1) + ' ℃', e < 2 ? 'ok' : '');
    setTimeout(() => { this.r++; if (this.r >= 5) { this.done = true; this.draw(); finish(Math.round(this.err * 10) / 10, '다섯 판 오차의 합 ' + this.err.toFixed(1) + ' ℃'); return; } this.newRound(); this.draw(); }, 1900);
  },
  draw() {
    cx.clearRect(0, 0, W, H); const q = this.q; if (!q) return;
    const beaker = (x, m, T, col, lab) => { const bw = 180, bh = 230, y = 120, lv = bh * m / 450;
      cx.fillStyle = col; cx.globalAlpha = .55; cx.fillRect(x + 6, y + bh - lv, bw - 12, lv); cx.globalAlpha = 1;
      cx.strokeStyle = '#d2d2d7'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x, y + bh); cx.lineTo(x + bw, y + bh); cx.lineTo(x + bw, y); cx.stroke();
      text(lab, x + bw / 2, y - 40, '#a1a1a8', 20, 'center'); text(T + ' ℃ · ' + m + ' g', x + bw / 2, y - 12, col, 24, 'center'); };
    const a = this.anim;
    if (a < 0) { beaker(80, q.m1, q.T1, '#FF6A3D', '뜨거운 물'); beaker(340, q.m2, q.T2, '#64D2FF', '찬물'); }
    // 큰 통과 그래프
    const x0 = 620, y0 = 380, gw = 440, gh = 260; cx.strokeStyle = '#8e8e93'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(x0, y0 - gh); cx.lineTo(x0, y0); cx.lineTo(x0 + gw, y0); cx.stroke();
    text('온도(℃)', x0 - 6, y0 - gh - 10, '#a1a1a8', 16, 'left'); text('시간', x0 + gw, y0 + 22, '#a1a1a8', 16, 'right');
    const Y = (T) => y0 - T / 100 * gh;
    for (let T = 0; T <= 100; T += 25) text(String(T), x0 - 8, Y(T) + 5, '#6e6e73', 14, 'right');
    cx.setLineDash([6, 6]); cx.strokeStyle = '#FFD60A'; cx.beginPath(); cx.moveTo(x0, Y(this.guess)); cx.lineTo(x0 + gw, Y(this.guess)); cx.stroke(); cx.setLineDash([]);
    text('내 예상 ' + this.guess + ' ℃', x0 + gw - 4, Y(this.guess) - 8, '#FFD60A', 18, 'right');
    if (a >= 0) {
      const k = 4, N = 60, upto = Math.round(N * a);
      [[q.T1, '#FF6A3D'], [q.T2, '#64D2FF']].forEach(([T0, col]) => { cx.strokeStyle = col; cx.lineWidth = 4; cx.beginPath();
        for (let i = 0; i <= upto; i++) { const f = i / N, T = q.Te + (T0 - q.Te) * Math.exp(-k * f); i ? cx.lineTo(x0 + f * gw, Y(T)) : cx.moveTo(x0, Y(T)); } cx.stroke(); });
      if (a >= 1) text('열평형 ' + q.Te.toFixed(1) + ' ℃', x0 + gw / 2, Y(q.Te) + 30, '#fff', 22, 'center');
      // 섞인 통
      const bx = 140, by = 150, bw = 300, bh = 240, lv = bh * (q.m1 + q.m2) / 900; const f = Math.exp(-4 * a), Tm = q.Te;
      cx.fillStyle = 'rgb(' + Math.round(100 + 155 * (Tm / 100)) + ',140,' + Math.round(255 - 155 * (Tm / 100)) + ')'; cx.globalAlpha = .55; cx.fillRect(bx + 6, by + bh - lv, bw - 12, lv); cx.globalAlpha = 1;
      cx.strokeStyle = '#d2d2d7'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(bx, by); cx.lineTo(bx, by + bh); cx.lineTo(bx + bw, by + bh); cx.lineTo(bx + bw, by); cx.stroke();
      text('섞는 중… ' + (q.m1 + q.m2) + ' g', bx + bw / 2, by - 14, '#a1a1a8', 20, 'center'); if (f < .05) text(Tm.toFixed(1) + ' ℃', bx + bw / 2, by + bh - lv / 2 + 8, '#fff', 30, 'center');
    }
    hud('<b>' + Math.min(5, this.r + 1) + ' / 5판</b>', '오차 합 <b>' + this.err.toFixed(1) + ' ℃</b>');
  } };


/* ---------- 열 3차시 어느 쪽이 더 차가울까? ----------
   손(33 ℃)이 닿은 면의 온도 Tc = (e손·33 + e물체·T)/(e손 + e물체), e = √(kρc) 실제 값
   Tc 가 낮은 쪽이 더 차갑게 느껴진다. 8문제 · 틀리면 +5초 · 기록 = 걸린 시간 */
const FEEL_M = [['스티로폼', 36, '#e8e8ea'], ['나무', 310, '#b07a45'], ['플라스틱', 490, '#4f8fd6'], ['유리', 1450, '#9fd6e0'], ['대리석', 2580, '#cfcac2'], ['철', 16800, '#8a8f96'], ['알루미늄', 24000, '#c4c9cf'], ['구리', 37200, '#c87533']];
const feelTc = (e, T) => (1000 * 33 + e * T) / (1000 + e);
const H3 = { gate: true, id: 'feel', n: 3, title: '어느 쪽이 더 차가울까?', link: '3차시 전도',
  how: '두 물체를 손으로 만진다고 생각해요. 재질과 온도를 보고 더 차갑게 느껴질 쪽을 눌러요. 온도가 같으면 열을 잘 전도하는 쪽이 더 차갑게 느껴져요. 온도가 다르면 잘 생각해 보세요!',
  note: '기록 기준: 8문제를 맞히는 데 걸린 시간이에요. 틀리면 5초가 더해져요. 느끼는 온도는 실제 피부와 물질의 열 성질로 계산해요.',
  ph: '예) 온도가 같으면 열이 잘 전해지는 물체가 더 차갑게 느껴져요. 다음에는 재질부터 먼저 살펴볼래요.',
  better: 'low', fmt: (v) => v.toFixed(1) + '초',
  ui() { return ''; }, bind() {},
  init() { this.r = 0; this.t = 0; this.pen = 0; this.lock = false; this.newRound(); let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); if (!this.lock) this.t += Math.min(.05, (now - last) / 1000); last = now; this.draw(); }); },
  newRound() {
    const pick = () => FEEL_M[Math.floor(Math.random() * FEEL_M.length)];
    for (let k = 0; k < 50; k++) {
      const a = pick(), b = pick(), same = this.r < 3;
      const Ta = same ? 10 + 5 * Math.floor(Math.random() * 3) : 0 + 5 * Math.floor(Math.random() * 9), Tb = same ? Ta : 0 + 5 * Math.floor(Math.random() * 9);
      const ca = feelTc(a[1], Ta), cb = feelTc(b[1], Tb);
      if (a[0] !== b[0] && Math.abs(ca - cb) > 1.2) { this.q = [{ m: a, T: Ta, tc: ca }, { m: b, T: Tb, tc: cb }]; break; }
    }
    this.reveal = false; this.lock = false;
  },
  down(e) { if (this.lock || this.done) return; const p = pt(e); const i = p.x < W / 2 ? 0 : 1; if (p.y < 80 || p.y > 520) return; this.answer(i); },
  answer(i) {
    const ok = this.q[i].tc < this.q[1 - i].tc; this.lock = true; this.reveal = true;
    if (!ok) { this.pen += 5; msg('아쉬워요! 5초가 더해져요. 느끼는 온도를 확인해요.', 'no'); } else msg('정답!', 'ok');
    setTimeout(() => { this.r++; if (this.r >= 8) { this.done = true; this.draw(); const v = Math.round((this.t + this.pen) * 10) / 10; finish(v, '걸린 시간 ' + this.t.toFixed(1) + '초 + 틀려서 더한 시간 ' + this.pen + '초'); return; } this.newRound(); msg(''); }, ok ? 900 : 1700);
  },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    this.q.forEach((o, i) => { const x = i ? W * .75 : W * .25;
      cx.fillStyle = '#2c2c2e'; cx.beginPath(); cx.roundRect(x - 230, 90, 460, 420, 26); cx.fill();
      cx.fillStyle = o.m[2]; cx.beginPath(); cx.roundRect(x - 150, 150, 300, 170, 20); cx.fill();
      text(o.m[0], x, 250, '#000', 40, 'center');
      text(o.T + ' ℃', x, 400, '#f5f5f7', 56, 'center');
      text('물체의 온도', x, 440, '#a1a1a8', 20, 'center');
      if (this.reveal) text('손이 느끼는 온도 ' + o.tc.toFixed(1) + ' ℃', x, 490, o.tc < this.q[1 - i].tc ? '#64D2FF' : '#FFB36B', 24, 'center'); });
    text('더 차갑게 느껴질 쪽을 눌러요', W / 2, 560, '#a1a1a8', 20, 'center');
    hud('<b>' + Math.min(8, this.r + 1) + ' / 8문제</b>', '<b>' + (this.t + this.pen).toFixed(1) + '초</b>' + (this.pen ? ' (+' + this.pen + ')' : ''));
  } };


/* ---------- 열 4차시 열 이동 분류왕 ----------
   40초 동안 생활 속 상황을 전도·대류·복사로 분류 · 점수 = 맞힌 수 − 틀린 수 (높을수록 위) */
const SORT_Q = [
  ['뜨거운 국에 담근 금속 숟가락 손잡이가 뜨거워진다', 0], ['프라이팬 바닥만 가열해도 팬 전체가 뜨거워진다', 0], ['전기장판 위에 누우면 등이 따뜻하다', 0],
  ['겨울에 철봉을 잡으면 손이 금방 차가워진다', 0], ['감자에 쇠젓가락을 꽂으면 빨리 익는다', 0], ['찜질방 뜨거운 바닥에 앉으면 엉덩이가 따뜻하다', 0],
  ['냄비 아래만 가열해도 물 전체가 끓는다', 1], ['난방기를 켜면 방 전체 공기가 따뜻해진다', 1], ['에어컨 바람에 방 전체가 시원해진다', 1],
  ['라면 국물 위의 파가 냄비 속에서 빙글빙글 돈다', 1], ['따뜻한 공기가 위로 올라가 열기구가 뜬다', 1], ['지붕 환기구로 더운 공기가 빠져나간다', 1],
  ['난로 앞에 서면 닿지 않아도 따뜻하다', 2], ['햇볕이 드는 곳이 그늘보다 따뜻하다', 2], ['태양의 열이 우주를 건너 지구로 온다', 2],
  ['열화상 카메라로 사람의 체온을 잰다', 2], ['모닥불 앞을 친구가 가리면 덜 따뜻하다', 2], ['토스터 안의 빨간 열선이 빵을 굽는다', 2]];
const H4 = { gate: true, id: 'sort', n: 4, title: '열 이동 분류왕', link: '4차시 대류와 복사',
  how: '생활 속 상황이 하나씩 나와요. 열이 주로 어떤 방식으로 이동하는지 전도·대류·복사 중 하나를 빠르게 눌러요. 40초 동안 계속돼요.',
  note: '기록 기준: 40초 동안 맞힌 개수에서 틀린 개수를 뺀 점수예요. 높을수록 위예요.',
  ph: '예) 공기나 물이 움직이며 열을 옮기면 대류로 골랐어요. 헷갈리면 물질이 직접 움직이는지부터 확인할래요.',
  better: 'high', fmt: (v) => v + '점',
  ui() { return ['전도', '대류', '복사'].map((n, i) => '<button class="gb" data-r="s' + i + '" style="min-width:120px">' + n + '</button>').join(''); },
  bind() { [0, 1, 2].forEach((i) => { CTL.querySelector('[data-r=s' + i + ']').onclick = () => this.pick(i); }); },
  init() { this.ok = 0; this.no = 0; this.left = 40; this.deck = []; this.next(); this.fb = null; let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(); this.left -= Math.min(.05, (now - last) / 1000); last = now;
      if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const v = this.ok - this.no; finish(v, '맞힘 ' + this.ok + '개 · 틀림 ' + this.no + '개'); return false; } this.draw(); }); },
  next() { if (!this.deck.length) { this.deck = SORT_Q.slice().sort(() => Math.random() - .5); } this.q = this.deck.pop(); },
  pick(i) { if (this.done || !this.q) return; const ok = this.q[1] === i; ok ? this.ok++ : this.no++;
    this.fb = { ok: ok, a: ['전도', '대류', '복사'][this.q[1]], t: performance.now() }; this.next(); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    cx.fillStyle = '#2c2c2e'; cx.beginPath(); cx.roundRect(60, 140, W - 120, 220, 26); cx.fill();
    const words = this.q[0]; const mid = Math.ceil(words.length / 2), sp = words.lastIndexOf(' ', mid + 4);
    if (words.length > 18 && sp > 0) { text(words.slice(0, sp), W / 2, 238, '#f5f5f7', 36, 'center'); text(words.slice(sp + 1), W / 2, 292, '#f5f5f7', 36, 'center'); }
    else text(words, W / 2, 265, '#f5f5f7', 36, 'center');
    if (this.fb && performance.now() - this.fb.t < 900) text(this.fb.ok ? '정답!' : '아쉬워요 · 답은 ' + this.fb.a, W / 2, 430, this.fb.ok ? '#30D158' : '#FF6A3D', 30, 'center');
    cx.fillStyle = '#3a3a3c'; cx.fillRect(60, 500, W - 120, 16); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(60, 500, (W - 120) * this.left / 40, 16);
    hud('<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', '맞힘 <b>' + this.ok + '</b> · 틀림 <b>' + this.no + '</b>');
  } };


/* ---------- 열 5차시 보온 컵 설계 ----------
   코코아 0.3 kg(85 ℃), 방 20 ℃. 10분 뒤 온도 T = 20 + 65·exp(−G·600/C), C = 0.3 × 4186
   G(W/K) = 벽(전도·대류) + 뚜껑 + 벽 사이 복사(이중벽일 때, 은색 코팅이면 거의 0). 예산 15,000원.
   가장 비싼 진공 벽 + 뚜껑(14,500원)은 코팅을 살 돈이 없어 복사가 새어 79.3 ℃.
   공기층 벽 + 뚜껑 + 은색 코팅 + 슬리브(12,300원)가 79.8 ℃로 더 높다: 막는 방식을 골고루 막아야 이긴다. */
const CUP_OPT = [
  { k: 'wall', name: '벽', o: [['종이컵', 200, .9], ['도자기 머그', 3000, .6], ['이중벽 · 공기층', 7000, .10], ['이중벽 · 진공', 12000, .015]] },
  { k: 'lid', name: '뚜껑', o: [['없음', 0, 1.1], ['뚜껑 닫기', 2500, .08]] },
  { k: 'coat', name: '벽 안쪽', o: [['그대로', 0, 0], ['은색 코팅', 2000, 0]] },
  { k: 'slv', name: '바깥', o: [['그대로', 0, 0], ['골판지 슬리브', 800, 0]] }];
const WON = (n) => n.toLocaleString('ko-KR') + '원', BUDGET = 15000;
const H5 = { gate: true, id: 'cup', n: 5, title: '보온 컵 설계', link: '5차시 단열',
  how: '85 ℃ 코코아를 담을 컵을 설계해요. 줄마다 하나씩 골라요. 예산은 15,000원이에요. 가장 비싼 것만 고른다고 가장 따뜻하지는 않아요. 다 고르면 「10분 기다리기」를 눌러요. 은색 코팅은 이중벽일 때 벽 사이의 복사를 막아요. 슬리브는 한 겹 벽일 때 손으로 가는 전도를 줄여요.',
  note: '기록 기준: 10분 뒤 코코아의 온도예요. 높을수록 위예요. 식는 빠르기는 실제 컵들과 비슷하게 맞췄어요.',
  ph: '예) 벽 사이를 진공으로 하면 열이 덜 전해져요. 다음에는 예산을 어디에 쓰면 가장 따뜻할지 다시 나눠 볼래요.',
  better: 'high', fmt: (v) => v.toFixed(1) + ' ℃',
  ui() { return '<button class="gb" data-r="run">10분 기다리기</button>'; },
  bind() { CTL.querySelector('[data-r=run]').onclick = () => this.run(); },
  init() { this.sel = { wall: 0, lid: 0, coat: 0, slv: 0 }; this.anim = -1; this.draw(); },
  cost() { return CUP_OPT.reduce((s, r) => s + r.o[this.sel[r.k]][1], 0); },
  G() { const w = CUP_OPT[0].o[this.sel.wall], dbl = this.sel.wall >= 2; let g = w[2] * (this.sel.slv ? (dbl ? .9 : .6) : 1);
    g += CUP_OPT[1].o[this.sel.lid][2]; if (dbl) g += this.sel.coat ? .005 : .10; return g; },
  T(t) { return 20 + 65 * Math.exp(-this.G() * t / (0.3 * 4186)); },
  down(e) { if (this.anim >= 0) return; const p = pt(e);
    CUP_OPT.forEach((r, i) => { const y = 70 + i * 110; if (p.y < y || p.y > y + 80) return; const n = r.o.length, bw = (W * .62 - 140) / n;
      r.o.forEach((o, j) => { const x = 140 + j * bw; if (p.x > x && p.x < x + bw - 10) this.sel[r.k] = j; }); });
    this.draw(); },
  run() { if (this.anim >= 0) return; if (this.cost() > BUDGET) { msg('예산을 넘었어요! 15,000원 안으로 골라 주세요.', 'no'); return; }
    this.anim = 0; CTL.querySelector('[data-r=run]').disabled = true; msg('');
    loop((dt) => { this.anim = Math.min(1, this.anim + dt / 2.5); this.draw(); if (this.anim >= 1) { const v = Math.round(this.T(600) * 10) / 10; this.done = true; finish(v, '10분 뒤 ' + v.toFixed(1) + ' ℃ · 쓴 돈 ' + WON(this.cost())); return false; } }); },
  draw() {
    cx.clearRect(0, 0, W, H);
    CUP_OPT.forEach((r, i) => { const y = 70 + i * 110, n = r.o.length, bw = (W * .62 - 140) / n;
      text(r.name, 20, y + 48, '#a1a1a8', 22, 'left');
      r.o.forEach((o, j) => { const x = 140 + j * bw, on = this.sel[r.k] === j; cx.fillStyle = on ? '#0A84FF' : '#2c2c2e'; cx.beginPath(); cx.roundRect(x, y, bw - 10, 80, 14); cx.fill();
        text(o[0], x + (bw - 10) / 2, y + 36, on ? '#fff' : '#d1d1d6', 19, 'center'); text(WON(o[1]), x + (bw - 10) / 2, y + 64, on ? '#fff' : '#8e8e93', 17, 'center'); }); });
    const c$ = this.cost(); text('쓴 돈 ' + WON(c$) + ' / ' + WON(BUDGET), 20, 540, c$ > BUDGET ? '#FF453A' : '#FFD60A', 24, 'left');
    // 오른쪽: 온도계와 그래프
    const gx = W * .68, gy = 115, gw = W * .29, gh = 350; cx.strokeStyle = '#8e8e93'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(gx, gy); cx.lineTo(gx, gy + gh); cx.lineTo(gx + gw, gy + gh); cx.stroke();
    const Y = (T) => gy + gh - (T - 20) / 70 * gh; [20, 40, 60, 80].forEach((T) => text(String(T), gx - 6, Y(T) + 5, '#6e6e73', 14, 'right'));
    text('0', gx, gy + gh + 18, '#6e6e73', 14, 'center'); text('10분', gx + gw, gy + gh + 18, '#6e6e73', 14, 'center');
    if (this.anim >= 0) { cx.strokeStyle = '#FF6A3D'; cx.lineWidth = 4; cx.beginPath(); const N = 60, up = Math.round(N * this.anim);
      for (let k = 0; k <= up; k++) { const t = k / N * 600, x = gx + k / N * gw; k ? cx.lineTo(x, Y(this.T(t))) : cx.moveTo(x, Y(this.T(t))); } cx.stroke();
      text(this.T(600 * this.anim).toFixed(1) + ' ℃', gx + gw / 2, gy - 20, '#FF6A3D', 30, 'center'); }
    else text('85 ℃에서 시작', gx + gw / 2, gy - 20, '#a1a1a8', 22, 'center');
    hud('<b>보온 컵 설계</b>', '쓴 돈 <b>' + WON(c$) + '</b>');
  } };


/* ---------- 열 6차시 찜질팩 만들기 ----------
   전자레인지가 주는 열 E = 60 kJ, 팩 부피 500 mL. 질량 m = 밀도 × 부피 × 채운 비율
   가장 높은 온도 Tmax = 20 + E/(m·c) · 60 ℃를 넘으면 화상 위험(0분)
   식는 모형 G = 0.35 W/K → 40 ℃ 이상 유지 시간 = (m·c/G)·ln((Tmax−20)/20) · 기록 = 분(높을수록 위) */
const PACK_M = [['물', 1.0, 4186, '#64D2FF'], ['모래', 1.6, 830, '#E3B04B'], ['식용유', .92, 1970, '#d9b23a'], ['철 가루', 3.0, 450, '#8a8f96']];
const H6 = { gate: true, id: 'pack', n: 6, title: '찜질팩 만들기', link: '6차시 비열',
  how: '찜질팩에 넣을 재료를 누르고, 아래 막대로 얼마나 채울지 정해요. 「데우고 재기」를 누르면 전자레인지로 똑같은 열을 준 뒤 식는 모습을 보여 줘요. 60 ℃가 넘으면 화상 위험이라 실패예요. 40 ℃ 이상을 오래 지킬수록 좋아요.',
  note: '기록 기준: 찜질팩이 40 ℃ 이상을 유지한 시간(분)이에요. 높을수록 위예요. 재료의 실제 비열과 밀도로 계산해요.',
  ph: '예) 비열이 큰 재료는 열을 더 많이 품어요. 다음에는 채우는 양을 바꿔서 40 ℃ 유지 시간을 비교해 볼래요.',
  better: 'high', fmt: (v) => v.toFixed(1) + '분',
  ui() { return '<div class="grow"><span>채우기</span><input type="range" min="20" max="100" step="2" value="60" data-r="f"><span class="val" data-r="fv">60 %</span></div><button class="gb" data-r="run">데우고 재기</button>'; },
  bind() { const f = CTL.querySelector('[data-r=f]'); f.oninput = () => { this.fill = +f.value; CTL.querySelector('[data-r=fv]').textContent = f.value + ' %'; this.draw(); };
    CTL.querySelector('[data-r=run]').onclick = () => this.run(); },
  init() { this.mi = 0; this.fill = 60; this.anim = -1; this.draw(); },
  calc() { const m = PACK_M[this.mi], mass = m[1] * .5 * this.fill / 100, C = mass * m[2], Tmax = 20 + 60000 / C, tau = C / .35;
    const keep = Tmax > 60 ? 0 : Tmax <= 40 ? 0 : tau * Math.log((Tmax - 20) / 20) / 60; return { mass, C, Tmax, tau, keep }; },
  down(e) { if (this.anim >= 0) return; const p = pt(e); PACK_M.forEach((m, i) => { const x = 30 + i * 150; if (p.x > x && p.x < x + 136 && p.y > 70 && p.y < 150) this.mi = i; }); this.draw(); },
  run() { if (this.anim >= 0) return; this.anim = 0; CTL.querySelector('[data-r=run]').disabled = true;
    loop((dt) => { this.anim = Math.min(1, this.anim + dt / 6); this.draw(); if (this.anim >= 1) { const r = this.calc(), v = Math.round(r.keep * 10) / 10; this.done = true;
      finish(v, PACK_M[this.mi][0] + ' ' + Math.round(r.mass * 1000) + ' g · 최고 ' + r.Tmax.toFixed(0) + ' ℃' + (r.Tmax > 60 ? ' (화상 위험)' : '')); return false; } }); },
  draw() {
    cx.clearRect(0, 0, W, H); const r = this.calc();
    PACK_M.forEach((m, i) => { const x = 30 + i * 150, on = i === this.mi; cx.fillStyle = on ? '#0A84FF' : '#2c2c2e'; cx.beginPath(); cx.roundRect(x, 70, 136, 80, 14); cx.fill();
      text(m[0], x + 68, 118, on ? '#fff' : '#d1d1d6', 22, 'center'); });
    // 찜질팩 그림
    const px = 60, py = 200, pw = 500, ph = 220; cx.strokeStyle = '#d1d1d6'; cx.lineWidth = 4; cx.beginPath(); cx.roundRect(px, py, pw, ph, 40); cx.stroke();
    cx.save(); cx.beginPath(); cx.roundRect(px, py, pw, ph, 40); cx.clip(); cx.fillStyle = PACK_M[this.mi][3]; cx.globalAlpha = .75; cx.fillRect(px, py + ph * (1 - this.fill / 100), pw, ph * this.fill / 100); cx.restore(); cx.globalAlpha = 1;
    text(PACK_M[this.mi][0] + ' ' + Math.round(r.mass * 1000) + ' g', px + pw / 2, py + ph + 40, '#f5f5f7', 24, 'center');
    // 그래프
    const gx = W * .6, gy = 70, gw = W * .36, gh = 380, Y = (T) => gy + gh - (T - 20) / 100 * gh; cx.strokeStyle = '#8e8e93'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(gx, gy); cx.lineTo(gx, gy + gh); cx.lineTo(gx + gw, gy + gh); cx.stroke();
    [[60, '#FF453A', '60 ℃ 화상 위험'], [40, '#30D158', '40 ℃']].forEach(([T, col, l]) => { cx.setLineDash([6, 6]); cx.strokeStyle = col; cx.beginPath(); cx.moveTo(gx, Y(T)); cx.lineTo(gx + gw, Y(T)); cx.stroke(); cx.setLineDash([]); text(l, gx + gw, Y(T) - 6, col, 15, 'right'); });
    text('0', gx, gy + gh + 18, '#6e6e73', 14, 'center'); text('2시간', gx + gw, gy + gh + 18, '#6e6e73', 14, 'center');
    if (this.anim >= 0) { const N = 80, up = Math.round(N * this.anim); cx.strokeStyle = '#FF9F0A'; cx.lineWidth = 4; cx.beginPath();
      for (let k = 0; k <= up; k++) { const t = k / N * 7200, T = 20 + (r.Tmax - 20) * Math.exp(-t / r.tau), x = gx + k / N * gw; k ? cx.lineTo(x, Y(Math.min(120, T))) : cx.moveTo(x, Y(Math.min(120, T))); } cx.stroke();
      text('최고 ' + r.Tmax.toFixed(0) + ' ℃', gx + gw / 2, gy - 18, r.Tmax > 60 ? '#FF453A' : '#FF9F0A', 26, 'center'); }
    hud('<b>' + PACK_M[this.mi][0] + '</b>', '채우기 <b>' + this.fill + ' %</b>');
  } };


/* ---------- 열 7차시 철로 틈 설계 ----------
   레일(철) 선팽창 계수 12e-6 /℃ · 한여름 레일 온도 60 ℃, 한겨울 영하 20 ℃
   여름 틈 = 틈 − α·L·(60 − 깐 날 온도) < 0 이면 레일이 휨(30 mm 벌점)
   겨울 틈 = 틈 + α·L·(깐 날 온도 + 20) · 기록 = 세 구간 겨울 틈의 합(mm, 작을수록 위) */
const RAIL_R = [[25, 20], [25, 35], [40, 10]];
const H7 = { gate: true, id: 'rail', n: 7, title: '철로 틈 설계', link: '7차시 열팽창',
  how: '레일을 까는 날의 온도와 레일 길이를 보고, 레일 사이의 틈(mm)을 정해요. 한여름(레일 60 ℃)에 틈이 0보다 작아지면 레일이 휘어 버려요. 한겨울(영하 20 ℃)에는 틈이 넓어져 덜컹거려요. 휘지 않는 범위에서 가장 좁게!',
  note: '기록 기준: 세 구간의 겨울 틈을 더한 값(mm)이에요. 작을수록 위예요. 레일이 휘면 30 mm가 더해져요. 철의 실제 열팽창 정도로 계산해요.',
  ph: '예) 한여름에는 레일이 늘어나니까 틈을 남겨야 해요. 다음에는 겨울 틈이 너무 크지 않게 줄여 볼래요.',
  better: 'low', fmt: (v) => v.toFixed(1) + ' mm',
  ui() { return '<div class="grow"><span>틈</span><input type="range" min="0" max="30" step="0.5" value="10" data-r="g"><span class="val" data-r="gv">10.0 mm</span></div><button class="gb" data-r="lay">깔기</button>'; },
  bind() { const g = CTL.querySelector('[data-r=g]'); g.oninput = () => { this.gap = +g.value; CTL.querySelector('[data-r=gv]').textContent = this.gap.toFixed(1) + ' mm'; this.draw(); };
    CTL.querySelector('[data-r=lay]').onclick = () => this.lay(); },
  init() { this.r = 0; this.sum = 0; this.gap = 10; this.res = null; this.lock = false; this.draw(); },
  lay() { if (this.lock) return; const [L, Ti] = RAIL_R[this.r], a = 12e-6 * L * 1000, s = this.gap - a * (60 - Ti), w = this.gap + a * (Ti + 20), bent = s < 0;
    this.res = { s, w, bent }; this.sum += bent ? w + 30 : w; this.lock = true;
    msg(bent ? '한여름에 레일이 휘었어요! 30 mm 벌점' : '좋아요! 여름 틈 ' + s.toFixed(1) + ' mm · 겨울 틈 ' + w.toFixed(1) + ' mm', bent ? 'no' : 'ok'); this.draw();
    setTimeout(() => { this.r++; this.res = null; this.lock = false; if (this.r >= RAIL_R.length) { this.done = true; this.draw(); const v = Math.round(this.sum * 10) / 10; finish(v, '세 구간 겨울 틈의 합 ' + v.toFixed(1) + ' mm'); return; } msg(''); this.draw(); }, 2200); },
  draw() {
    cx.clearRect(0, 0, W, H); const rr = RAIL_R[Math.min(this.r, RAIL_R.length - 1)];
    text('구간 ' + Math.min(this.r + 1, 3) + ' · 레일 길이 ' + rr[0] + ' m · 까는 날 레일 온도 ' + rr[1] + ' ℃', W / 2, 60, '#f5f5f7', 24, 'center');
    const row = (y, label, gp, col, bent) => { text(label, 40, y - 20, '#a1a1a8', 20, 'left'); const g = Math.max(0, gp) * 8, cxm = W / 2;
      cx.fillStyle = '#6b4a2b'; for (let i = 0; i < 8; i++) cx.fillRect(60 + i * (W - 120) / 8, y + 6, 40, 40);
      cx.fillStyle = col; if (bent) { cx.save(); cx.translate(cxm - 4, y); cx.rotate(-.12); cx.fillRect(-(cxm - 60), 0, cxm - 60, 18); cx.restore(); cx.save(); cx.translate(cxm + 4, y); cx.rotate(.12); cx.fillRect(0, 0, cxm - 60, 18); cx.restore(); }
      else { cx.fillRect(60, y, cxm - 60 - g / 2, 18); cx.fillRect(cxm + g / 2, y, cxm - 60 - g / 2, 18); }
      text(bent ? '휘었어요!' : gp.toFixed(1) + ' mm', cxm, y + 70, bent ? '#FF453A' : '#FFD60A', 22, 'center'); };
    row(150, '까는 날', this.gap, '#c7c7cc', false);
    if (this.res) { row(300, '한여름 (60 ℃)', this.res.s, '#FF9F0A', this.res.bent); row(450, '한겨울 (영하 20 ℃)', this.res.w, '#64D2FF', false); }
    else text('틈을 정하고 「깔기」를 눌러요', W / 2, 360, '#6e6e73', 22, 'center');
    hud('<b>' + Math.min(this.r + 1, 3) + ' / 3구간</b>', '겨울 틈 합 <b>' + this.sum.toFixed(1) + ' mm</b>');
  } };


/* ---------- 열 8차시 열 단원 서바이벌 ----------
   문제마다 10초 · 틀리거나 시간이 지나면 하트 −1 · 하트 3개 · 기록 = 맞힌 개수 (높을수록 위) */
const SURV_Q = [
  ['온도는 물체를 이루는 입자의 무엇을 나타낼까?', ['운동이 활발한 정도', '입자의 크기', '입자의 개수'], 0],
  ['찬물 속 입자는?', ['느리게 계속 움직인다', '멈춰 있다', '크기가 작아진다'], 0],
  ['온도가 다른 두 물체가 닿으면 열은 어디로?', ['높은 쪽 → 낮은 쪽', '낮은 쪽 → 높은 쪽', '움직이지 않는다'], 0],
  ['두 물체의 온도가 같아진 상태는?', ['열평형', '열팽창', '단열'], 0],
  ['열평형일 때 두 물체 사이에서는?', ['주고받는 열의 양이 같다', '열이 전혀 오가지 않는다', '열이 한쪽으로만 간다'], 0],
  ['국에 담근 숟가락 손잡이가 뜨거워지는 방식은?', ['전도', '대류', '복사'], 0],
  ['냄비 물 전체가 데워지는 주된 방식은?', ['대류', '전도', '복사'], 0],
  ['태양의 열이 지구로 오는 방식은?', ['복사', '대류', '전도'], 0],
  ['열이 가장 빠르게 전도되는 것은?', ['구리', '유리', '나무'], 0],
  ['방 전체를 데우려면 난방기는?', ['아래쪽에', '위쪽에', '어디든 같다'], 0],
  ['보온병의 진공층이 막는 것은?', ['전도와 대류', '복사만', '아무것도 못 막는다'], 0],
  ['보온병의 은색 면이 막는 것은?', ['복사', '전도', '대류'], 0],
  ['오리털 패딩이 따뜻한 까닭은?', ['갇힌 공기가 열을 잘 전도하지 않아서', '깃털이 열을 만들어서', '차가운 기운을 막아서'], 0],
  ['같은 열을 받았을 때 온도가 더 많이 오르는 것은? (질량 같음)', ['식용유', '물', '똑같다'], 0],
  ['비열이 큰 물질은?', ['온도가 잘 변하지 않는다', '온도가 잘 변한다', '잘 팽창한다'], 0],
  ['한낮 해수욕장에서 더 뜨거운 것은?', ['모래', '바닷물', '똑같다'], 0],
  ['낮에 바다에서 육지로 부는 바람은?', ['해풍', '육풍', '계절풍'], 0],
  ['프라이팬을 금속으로 만드는 까닭은?', ['비열이 작아 빨리 뜨거워져서', '비열이 커서', '열팽창이 작아서'], 0],
  ['가열하면 입자 사이의 거리는?', ['멀어진다', '가까워진다', '그대로다'], 0],
  ['열팽창할 때 입자 하나의 크기는?', ['그대로다', '커진다', '작아진다'], 0],
  ['바이메탈은 가열하면 어느 쪽으로 휠까?', ['열팽창이 작은 금속 쪽', '열팽창이 큰 금속 쪽', '휘지 않는다'], 0],
  ['철로 사이에 틈을 두는 까닭은?', ['여름에 늘어나 휘지 않게', '물이 빠지게', '소리를 줄이려고'], 0],
  ['안 열리는 금속 뚜껑 유리병은?', ['뚜껑을 뜨거운 물에 담근다', '찬물에 담근다', '얼린다'], 0],
  ['온수 매트에 물을 쓰는 까닭과 관계있는 것은?', ['비열', '열팽창', '복사'], 0]];
const H8 = { gate: true, id: 'surv', n: 8, title: '열 단원 서바이벌', link: '8차시 단원 정리',
  how: '문제가 나오면 10초 안에 답을 눌러요. 틀리거나 시간이 지나면 하트가 하나 줄어요. 하트 세 개가 다 없어질 때까지, 또는 모든 문제를 풀 때까지 계속돼요.',
  note: '기록 기준: 맞힌 개수예요. 높을수록 위예요.',
  ph: '예) 열이 이동하는 방식을 헷갈려서 틀렸어요. 다음에는 전도·대류·복사의 차이를 먼저 떠올리고 누를래요.',
  better: 'high', fmt: (v) => v + '문제',
  ui() { return ''; }, bind() {},
  init() { this.ok = 0; this.life = 3; this.deck = SURV_Q.slice().sort(() => Math.random() - .5); this.lock = false; this.next();
    loop((dt) => { if (this.done) return false; if (!this.lock) { this.left -= dt; if (this.left <= 0) this.answer(-1); } this.draw(); }); },
  next() { const q = this.deck.pop(); if (!q) { this.end(); return; } const idx = q[1].map((_, i) => i).sort(() => Math.random() - .5);
    this.q = { t: q[0], o: idx.map((i) => q[1][i]), a: idx.indexOf(q[2]) }; this.left = 10; this.pick = -1; this.lock = false; },
  end() { this.done = true; this.draw(); finish(this.ok, '맞힌 개수 ' + this.ok + ' / 남은 하트 ' + this.life); },
  down(e) { if (this.lock || this.done) return; const p = pt(e); this.q.o.forEach((_, i) => { const y = 260 + i * 90; if (p.y > y && p.y < y + 72 && p.x > 80 && p.x < W - 80) this.answer(i); }); },
  answer(i) { this.lock = true; this.pick = i; const ok = i === this.q.a; if (ok) this.ok++; else this.life--;
    msg(ok ? '정답!' : (i < 0 ? '시간 초과! ' : '아쉬워요! ') + '답: ' + this.q.o[this.q.a], ok ? 'ok' : 'no');
    setTimeout(() => { msg(''); if (this.life <= 0) { this.end(); return; } this.next(); }, ok ? 700 : 1500); },
  draw() {
    cx.clearRect(0, 0, W, H); if (!this.q) return;
    text(this.q.t, W / 2, 200, '#f5f5f7', 30, 'center');
    this.q.o.forEach((o, i) => { const y = 260 + i * 90, sel = this.lock && (i === this.q.a ? '#30D158' : i === this.pick ? '#FF453A' : null);
      cx.fillStyle = sel || '#2c2c2e'; cx.beginPath(); cx.roundRect(80, y, W - 160, 72, 16); cx.fill(); text(o, W / 2, y + 46, '#fff', 26, 'center'); });
    cx.fillStyle = '#3a3a3c'; cx.fillRect(80, 120, W - 160, 12); cx.fillStyle = this.left < 3 ? '#FF453A' : '#0A84FF'; cx.fillRect(80, 120, (W - 160) * Math.max(0, this.left) / 10, 12);
    hud('<b>' + '♥'.repeat(Math.max(0, this.life)) + '<span style="opacity:.3">' + '♥'.repeat(3 - Math.max(0, this.life)) + '</span></b>', '맞힘 <b>' + this.ok + '</b>');
  } };

const GAMES = { temp: H1, mix: H2, feel: H3, sort: H4, cup: H5, pack: H6, rail: H7, surv: H8 }; let G = GAMES[root.dataset.game]; if (!G) return;
const draw0 = G.draw; G.draw = function () { ensureFit(); draw0.apply(G, arguments); };
function start() {
  cancelAnimationFrame(raf); G.done = false; G.dr = false; G.drag = null; G.end = false; G.q = null;
  $('.ghow').textContent = G.how; $('.gnote').textContent = G.note; $('.gres').innerHTML = ''; msg('');
  if (LIM && used >= T) { CTL.innerHTML = ''; G.ready = false; fit(); cx.clearRect(0, 0, W, H); text('기회를 다 썼어요', W / 2, H / 2 - 10, '#fff', 34, 'center'); text('선생님이 다시 보내면 새로 할 수 있어요', W / 2, H / 2 + 34, '#a1a1a8', 20, 'center'); hud(''); return; }
  if (G.gate && !G._go) { CTL.innerHTML = '<button class="gb" data-r="go" style="min-width:220px">시작하기' + (LIM ? ' (기회 ' + (T - used) + '번)' : '') + '</button>'; G.ready = false; fit(); cx.clearRect(0, 0, W, H); text(G.title, W / 2, H / 2, '#fff', 40, 'center'); text('시작하기를 누르면 시간이 흘러요', W / 2, H / 2 + 44, '#a1a1a8', 20, 'center'); hud('');
    CTL.querySelector('[data-r=go]').onclick = () => { G._go = true; start(); }; return; }
  G._go = false; CTL.innerHTML = G.ui ? G.ui() : ''; G.ready = false; fit(); G.init(); G.ready = true; if (G.bind) G.bind(); G.draw();
}
cv.addEventListener('pointerdown', (e) => { if (!G.ready) return; e.preventDefault(); cv.setPointerCapture(e.pointerId); G.down && G.down(e); });
cv.addEventListener('pointermove', (e) => G.ready && G.move && G.move(e));
cv.addEventListener('pointerup', (e) => G.ready && G.up && G.up(e));
cv.addEventListener('pointercancel', (e) => G.ready && G.up && G.up(e));
// 장면에 들어올 때 다시 그리기 (축소 배율이 바뀌었을 수 있음)
const sc = root.closest('section');
if (window.LESSON && LESSON.onChange) LESSON.onChange.push(function (i) { if (LESSON.scenes[i] === sc) { RW = 0; if (G.ready) G.draw(); else start(); } });
start();
})();
