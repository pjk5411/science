/* 운동과 에너지 단원 기록 게임 (수업 화면 안 게임 장면) · 다른 단원 games.js 와 같은 틀
   - 장면 안 <div class="gm" data-game="fric|induc|circuit|rank|ohm"> 에 게임을 그림
   - 학생 혼자 해 보기(solo)에서는 한 판이 끝날 때마다 기록을 학생 앱으로 보냄 → TV 순위표 · 수업 기록
   - 주소의 tries=N 이면 N판까지만 (선생님이 보낼 때 고른 기회 수)
   만든 사람: jaeverse 과학 박재국 · 무단 복제·배포 금지 */
(function () {
var root = document.querySelector('.gm[data-game]'); if (!root) return;
var css = document.createElement('style');
css.textContent = ".gm{display:flex;gap:24px;color:#fff;align-items:flex-start}.gm *{box-sizing:border-box}" +
  ".gm .gst{position:relative;width:1100px;height:619px;background:#000;border-radius:18px;overflow:hidden;flex:none;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;box-shadow:0 0 0 2px #2c2c2e}" +
  ".gm canvas{position:absolute;inset:0;width:100%;height:100%}.gm .ghud{position:absolute;left:16px;top:12px;right:16px;display:flex;justify-content:space-between;font-size:22px;pointer-events:none}.gm .ghud b{font-size:26px}" +
  ".gm .gside{flex:1;min-width:0;display:flex;flex-direction:column;gap:14px;font-size:22px;max-height:622px;overflow:auto;padding-right:4px}" +
  ".gm .ghow{line-height:1.5;color:#d6d6db}.gm .gnote{font-size:20px;font-weight:700;color:#FFD60A;line-height:1.45}" +
  ".gm .gctl{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.gm .gb{min-height:60px;padding:10px 22px;border-radius:16px;border:0;background:#0A84FF;color:#fff;font-size:24px;font-weight:700;line-height:1.2;font-family:inherit;cursor:pointer}" +
  ".gm .gb.gh{background:transparent;border:2px solid #0A84FF;color:#64aaff;min-width:60px}.gm .gb:disabled{opacity:.4;cursor:default}" +
  ".gm input[type=range]{flex:1;min-width:150px;height:50px;accent-color:#0A84FF}.gm .val{font-weight:800;font-size:28px;font-variant-numeric:tabular-nums}" +
  ".gm .gmsg{min-height:30px;font-weight:700;line-height:1.45}.gm .gmsg.ok{color:#30d158}.gm .gmsg.no{color:#ff6b6b}" +
  ".gm .gres{background:#1c1c1f;border-radius:16px;padding:16px 18px;line-height:1.45}.gm .gres:empty{display:none}.gm .gres textarea{width:100%;min-height:90px;font-size:22px;line-height:1.4;font-family:inherit;border-radius:12px;background:#000;color:#fff;border:1px solid #3a3a3c;padding:10px;margin-top:8px}" +
  ".gm .chipb{background:#FFD60A;color:#000;border-radius:12px;padding:8px 14px;font-weight:800;font-size:24px}.gm .qtx{font-size:26px;font-weight:600;line-height:1.45;margin:0 0 12px}" +
  ".gm .opts{display:grid;grid-template-columns:1fr 1fr;gap:12px}.gm .opts .gb{background:#2c2c2e;border:2px solid #48484a}.gm .new{background:#FFD60A;color:#000;border-radius:8px;padding:0 8px;margin-left:8px;font-weight:800}" +
  ".gm .grow{display:flex;gap:10px;align-items:center;width:100%}.gm .mute{color:#a1a1a8}.gm .small{font-size:19px}";
// data-big="1" (글자를 키운 차시): 무대를 줄이고(960×540) 옆 칸 글자를 키움. 글자 크기는 !important 로 고정해 bigtext 가 다시 키우지 않게.
// 게임이 시작되면 게임 방법(.ghow)은 접어 두고, 시작 전 화면에서만 보임.
var BIG = root.dataset.big === '1';
if (BIG) css.textContent += ".gm .gst{width:960px;height:540px}.gm .ghud,.gm .ghud *{font-size:30px!important}.gm .ghud b{font-size:34px!important}" +
  ".gm .gside,.gm .gside *{font-size:30px!important}.gm .gside .gnote{font-size:26px!important}.gm .gside .small{font-size:24px!important}" +
  ".gm .gside .gres b{font-size:32px!important}.gm .gside textarea{font-size:26px!important}.gm .gside .val{font-size:34px!important}" +
  ".gm .gb{min-height:72px;padding:10px 24px}.gm .gside{gap:16px}.gm.playing .ghow{display:none}";
// data-stw="1240" (게임마다 고름): 무대를 넓혀 여백 없이 크게. 게임 그림은 W/1100 배율로 그리므로 그대로 커짐 (2026-12-22)
var STW = +root.dataset.stw || 0;
if (STW) css.textContent += ".gm .gst{width:" + STW + "px;height:" + Math.round(STW * 619 / 1100) + "px}.gm .gside{max-height:" + Math.round(STW * 619 / 1100) + "px}";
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
    (SOLO ? '<div style="margin-top:12px">다음에 한다면 무엇을 바꿔 볼까? 왜?</div><textarea maxlength="200" placeholder="' + esc(G.ph || '예) 얼음에서는 너무 멀리 가서 미는 속력을 줄여 볼래요. 마찰력이 작으니까요.') + '"></textarea><div class="gctl" style="margin-top:8px"><button class="gb" data-r="send">돌아보기 보내기</button></div>' : '') +
    '<div class="gctl" style="margin-top:10px"><button class="gb gh" data-r="again"' + (more ? '' : ' disabled') + '>' + (more ? '다시 하기' + (LIM ? ' (남은 기회 ' + left + '번)' : '') : '기회를 다 썼어요') + '</button></div>';
  const sb = R.querySelector('[data-r=send]');
  if (sb) sb.onclick = () => { const t = R.querySelector('textarea').value.trim(); if (!t) { R.querySelector('textarea').focus(); return; } post({ type: 'gamerefl', game: G.id, refl: t.slice(0, 200) }); sb.disabled = true; sb.textContent = '보냈어요'; };
  R.querySelector('[data-r=again]').onclick = () => start();
}
/* ---------- 운동과 에너지 1차시 · 그래프대로 달려라 (손맛 조준: 꾹 눌러 속력을 올리고 알맞은 값에서 손을 뗌) ----------
   핵심 관계: 이동 거리 그래프의 기울기 = 속력, 속력 = 이동 거리 ÷ 걸린 시간.
   첫 번에 0.2 m/s 안이면 3점, 0.5 m/s 안이면 2점, 두 번째에 0.5 m/s 안이면 1점. 60초, 연습 2문제.
   맞는 값은 손을 뗀 뒤에만 나옴. 그림은 mv1-core.js(MV1) */
const PA_STAT = { d: 0, s: 0, w: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="pace"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="pace"] .ghud,.gm[data-game="pace"] .ghud *{font-size:30px!important}.gm[data-game="pace"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="pace"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="pace"] .gnote{font-size:24px}.gm[data-game="pace"] .gside .small{font-size:23px}' +
    '.gm[data-game="pace"] .gb{min-height:68px;font-size:26px}.gm[data-game="pace"].playing .ghow{display:none}' +
    '#sc-game[data-game="pace"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="pace"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const PACE = { gate: true, id: 'pace', title: '그래프대로 달려라', link: '1차시 속력이 일정한 물체의 운동',
  how: '그래프나 문장을 읽고 필요한 속력을 정해요. 「꾹 눌러 속력 올리기」를 누르다가 알맞은 값에서 손을 떼면 자동차가 달려요. 첫 번에 딱 맞으면 3점, 가까우면 2점, 두 번째는 1점이에요.',
  note: '60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 이동 거리 그래프의 끝 값을 속력으로 읽었어요. 다음에는 거리를 시간으로 나눠 볼래요.',
  Q: {
    d: [1, 1.5, 2, 2.5, 3, 3.5, 4].map((v) => ({ t: 'd', v: v, s: 4 })),
    s: [0.5, 1, 1.5, 2.5, 3, 3.5, 4].map((v) => ({ t: 's', v: v, s: 4 })),
    w: [{ t: 'w', v: 3, s: 4, m: 12 }, { t: 'w', v: 2.5, s: 2, m: 5 }, { t: 'w', v: 4, s: 3, m: 12 }, { t: 'w', v: 1.5, s: 4, m: 6 }, { t: 'w', v: 2, s: 5, m: 10 }, { t: 'w', v: 3.5, s: 2, m: 7 }]
  },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  BTN: { x: 630, y: 290, w: 440, h: 130 },
  bg() { cx.fillStyle = '#0d1a2e'; cx.fillRect(0, 0, 1100, 619); },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    this.bg(); const M = window.MV1; if (M) { cx.fillStyle = '#4a5466'; cx.fillRect(0, 500, 1100, 30); M.ln(cx, 0, 515, 1100, 515, '#fff', 4, [40, 30]); M.car(cx, 620, 500, 1.6, 0); }
    this.box({ x: 250, y: 120, w: 600, h: 220 }, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('그래프대로 달려라', 550, 220, 560, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 292, 560, 32, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !PACE._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; PA_STAT.d = PA_STAT.s = PA_STAT.w = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.hold = false; this.t = 0; this.cur = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음).' : '문제를 읽고 시작해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.run = Math.min(1, this.run + dt / 1.2); this.pause -= dt; if (this.pause <= 0) { if (this.res.retry) { this.res = null; this.v = 0; this.run = 0; msg('한 번 더! 속력을 다시 정해요.', ''); } else if (this.prac && this.round >= 2) { this.endPrac(); return false; } else { this.next(); msg(''); } } }
      else if (this.hold) { this.v = Math.min(5, this.v + dt * 1.1); if (this.v >= 5) this.release(); }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.hold = false; this.v = 0; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (PACE._pracDone) return; PACE._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.v = 0; this.run = 0; this.hold = false; this.try = 1;
    const want = this.prac ? ['s', 'd'][(this.round - 1) % 2] : ['d', 'w', 's', 'd', 'w'][(this.round - 1) % 5];
    let pool = this.Q[want].filter((q) => this.bag.indexOf(q) < 0 && (!this.cur || q.v !== this.cur.v));
    if (!pool.length) { this.bag = this.bag.filter((q) => q.t !== want); pool = this.Q[want].filter((q) => q !== this.cur); }
    this.cur = pool[Math.floor(Math.random() * pool.length)]; this.bag.push(this.cur);
  },
  why() { const q = this.cur, v = String(q.v);
    if (q.t === 'd') return q.s + '초에 ' + q.v * q.s + ' m → ' + q.v * q.s + ' ÷ ' + q.s + ' = ' + v + ' m/s';
    if (q.t === 's') return '속력 그래프의 세로 값 그대로 ' + v + ' m/s';
    return q.m + ' m ÷ ' + q.s + ' s = ' + v + ' m/s'; },
  val() { return Math.round(this.v * 10) / 10; },
  release() {
    if (!this.hold) return; this.hold = false;
    if (this.val() < .2) { this.v = 0; return; }
    const err = Math.abs(this.val() - this.cur.v), ok = err <= .501, add = ok ? (this.try === 2 ? 1 : err <= .201 ? 3 : 2) : 0;
    if (!this.prac) { this.score += add; if (ok) this.hit++; else PA_STAT[this.cur.t]++; }
    const retry = !ok && this.try === 1; if (retry) this.try = 2;
    this.res = { ok, retry }; this.run = 0; this.pause = ok ? 2.6 : retry ? 2.2 : 4;
    msg(ok ? (err <= .201 ? '딱 맞았어요! +' : '좋아요! +') + add + '점' : (this.val() < this.cur.v ? '더 빨라야 해요.' : '더 느려야 해요.') + (retry ? ' 한 번 더 해요.' : ''), ok ? 'ok' : 'no');
  },
  down(e) { if (this.done || !this.cur || this.res) return; const p = this.p(e), b = this.BTN; if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { this.hold = true; this.v = 0; msg(''); } },
  up() { if (this.cur && !this.done) this.release(); },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.bg();
    const M = window.MV1; if (!this.cur || !M) { cx.restore(); return; }
    const q = this.cur, r = this.res, v = this.val(), u = this.run * q.s;
    this.fit(q.t === 'w' ? '문장대로 달리게 해요' : '이 그래프처럼 달리게 해요', 330, 88, 560, 34, '#ffd60a', 900);
    if (q.t === 'w' && !r) {
      this.box({ x: 60, y: 130, w: 540, h: 290 }, '#172a44', '#ffd60a', 3);
      this.fit(q.s + '초 동안 ' + q.m + ' m를', 330, 250, 490, 54, '#fff', 900); this.fit('같은 속력으로 가요', 330, 330, 490, 54, '#fff', 900);
    } else {
      const sg = q.t === 's', R = { x: 110, y: 170, w: 400, h: 240 };
      const g = M.graph(cx, R, sg ? { xm: 4, ym: 5, xs: 1, ys: 1, xl: '시간 (s)', yl: '속력 (m/s)', px: 24 } : { xm: q.t === 'w' ? 5 : 4, ym: 20, xs: 1, ys: 2, yn: 4, xl: '시간 (s)', yl: '이동 거리 (m)', px: 24 });
      if (sg) M.ln(cx, g.X(0), g.Y(q.v), g.X(q.s), g.Y(q.v), '#64d2ff', 9); else if (q.t === 'd' || (r && !r.retry)) M.ln(cx, g.X(0), g.Y(0), g.X(q.s), g.Y(q.v * q.s), '#64d2ff', 9);
      if (r) { if (sg) M.ln(cx, g.X(0), g.Y(v), g.X(u), g.Y(v), '#ffd60a', 6, [14, 10]); else M.ln(cx, g.X(0), g.Y(0), g.X(u), g.Y(Math.min(20, v * u)), '#ffd60a', 6, [14, 10]); this.fit('노란 점선 = 내 자동차', 330, 512, 420, 24, '#ffd60a', 800); }
    }
    /* 속력계 */
    this.box({ x: 630, y: 92, w: 440, h: 170 }, '#101f36', '#8ea6c4');
    this.fit('정한 속력', 850, 134, 400, 28, '#cfe0ff', 800); this.fit(v.toFixed(1) + ' m/s', 850, 210, 400, 68, '#fff', 900);
    cx.fillStyle = '#2b3e5e'; cx.fillRect(660, 230, 380, 16); cx.fillStyle = '#64d2ff'; cx.fillRect(660, 230, 380 * this.v / 5, 16);
    const b = this.BTN;
    if (r && !r.retry) { this.box({ x: 610, y: 290, w: 480, h: 130 }, 'rgba(5,10,18,.95)', r.ok ? '#7cf29a' : '#ffb4a8', 3); this.fit(this.why(), 850, 368, 450, 34, '#fff', 900); }
    else { this.box(b, this.hold ? '#30a14e' : r ? '#2c3a4e' : '#0a66c2', '#fff', 4); this.fit(this.hold ? '떼면 달려요' : '꾹 눌러 속력 올리기', b.x + b.w / 2, b.y + 82, b.w - 30, 42, '#fff', 900);
      if (this.try === 2) this.fit('두 번째 · 맞히면 1점', 850, 460, 400, 26, '#cfe0ff', 800); }
    /* 길 */
    cx.fillStyle = '#4a5466'; cx.fillRect(0, 578, 1100, 14);
    const d = r ? v * u : 0, X = 150 + d * 45;
    for (let i = 0; i <= 20; i += 4) { M.ln(cx, 150 + i * 45, 578, 150 + i * 45, 594, '#fff', 3); this.fit(i + ' m', 150 + i * 45, 616, 90, 22, '#fff', 800); }
    M.car(cx, X, 578, .62, d * 45);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.pace = function () {
  const S = PA_STAT;
  if (!S.d && !S.s && !S.w) return { hint: '그래프와 문장에서 속력을 잘 읽었어요.' };
  if (S.d >= S.s && S.d >= S.w) return { weak: '이동 거리 그래프에서 속력 구하기', hint: '끝 점의 이동 거리를 걸린 시간으로 나눠요.' };
  return S.w >= S.s ? { weak: '거리와 시간으로 속력 구하기', hint: '속력 = 이동 거리 ÷ 걸린 시간' } : { weak: '속력 그래프 읽기', hint: '속력 그래프는 세로 값이 바로 속력이에요.' };
};

const GAMES = { pace: PACE }; let G = GAMES[root.dataset.game]; if (!G) return;
const draw0 = G.draw; G.draw = function () { ensureFit(); draw0.apply(G, arguments); };
function start() {
  cancelAnimationFrame(raf); root.classList.remove('playing'); G.done = false; G.dr = false; G.drag = null; G.end = false; G.q = null;
  $('.ghow').textContent = G.how; $('.gnote').textContent = G.note; $('.gres').innerHTML = ''; msg('');
  if (LIM && used >= T) { CTL.innerHTML = ''; G.ready = false; fit(); cx.clearRect(0, 0, W, H); text('기회를 다 썼어요', W / 2, H / 2 - 10, '#fff', BIG ? 42 : 34, 'center'); text('선생님이 다시 보내면 새로 할 수 있어요', W / 2, H / 2 + (BIG ? 44 : 34), '#a1a1a8', BIG ? 28 : 20, 'center'); hud(''); return; }
  if (G.gate && !G._go) { CTL.innerHTML = '<button class="gb" data-r="go" style="min-width:220px">시작하기' + (LIM ? ' (기회 ' + (T - used) + '번)' : '') + '</button>'; G.ready = false; fit(); cx.clearRect(0, 0, W, H); if (G.cover) G.cover(); else { text(G.title, W / 2, H / 2, '#fff', BIG ? 50 : 40, 'center'); text('시작하기를 누르면 시간이 흘러요', W / 2, H / 2 + (BIG ? 54 : 44), '#a1a1a8', BIG ? 28 : 20, 'center'); } hud('');
    CTL.querySelector('[data-r=go]').onclick = () => { G._go = true; start(); }; return; }
  root.classList.add('playing'); G._go = false; CTL.innerHTML = G.ui ? G.ui() : ''; G.ready = false; fit(); G.init(); G.ready = true; if (G.bind) G.bind(); G.draw();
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
