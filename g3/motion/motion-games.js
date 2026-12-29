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

/* ---------- 운동과 에너지 2차시 · 속력 확신 걸기 (확신 걸기) ----------
   먼저 확신 카드(1 · 2 · 3)를 고르고 답함 — 1차시 손맛 조준과 다른 방식.
   확신 1: 맞으면 +1, 틀리면 0 · 확신 2: +2 / −1 · 확신 3: +3 / −2 (0점 아래로는 안 내려감). 60초, 처음 두 문제는 연습(기록 없음).
   핵심 관계: 시간–속력 그래프의 모양·기울기, 알짜힘의 방향과 속력 변화.
   과학 약속: 힘(실선)과 운동 방향(점선)을 다르게 그림. 빗면 문제는 마찰이 없다고 봄. 정답 그림은 답한 뒤에만. */
const VB_STAT = { m: 0, mx: 0, r: 0, rx: 0, w: 0, wx: 0, f: 0, fx: 0, h: 0, hx: 0, b3: 0, b3x: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="vbet"] .ghud,.gm[data-game="vbet"] .ghud *{font-size:28px!important}.gm[data-game="vbet"] .ghud b{font-size:32px!important}' +
    '.gm[data-game="vbet"] .gside{font-size:28px;gap:16px}.gm[data-game="vbet"] .gnote{font-size:24px}.gm[data-game="vbet"] .gb{min-height:68px;font-size:26px}.gm[data-game="vbet"].playing .ghow{display:none}' +
    '#sc-game[data-game="vbet"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="vbet"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const VBET = { gate: true, id: 'vbet', title: '속력 확신 걸기', link: '2차시 속력이 변하는 물체의 운동',
  how: '그래프나 그림을 보고 먼저 확신 카드를 골라요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 처음 두 문제는 연습이에요.',
  note: '60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 선이 높이 있으면 빨리 변한다고 생각해 틀렸어요. 다음에는 기울기를 먼저 보고 확신을 걸래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return W / 1100; },
  p(e) { const q = pt(e), k = this.k(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 650 + i * 146, y: 92, w: 134, h: 106, c: i + 1 })); },
  btns() { return this.q ? this.q.o.map((t, i) => ({ x: 650, y: 262 + i * 98, w: 426, h: 86, v: i, t })) : []; },
  fit(s, x, y, mw, px, col, al) { let p = px; const f = () => { cx.font = '800 ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = al || 'center'; cx.fillText(s, x, y); },
  rbox(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 14); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.scale(k, k); cx.fillStyle = '#0d1a2e'; cx.fillRect(0, 0, 1100, 619);
    this.rbox(220, 170, 660, 240, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('속력 확신 걸기', 550, 275, 620, 62); this.fit('시작하기를 누르면 시간이 흘러요', 550, 350, 620, 32, '#ffd60a'); cx.restore();
  },
  init() {
    this.prac = !VBET._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(VB_STAT).forEach((k) => { VB_STAT[k] = 0; }); }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.t = 0; this.rt = 0; this.bag = []; this.lastK = ''; this.used = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '기울기와 힘의 방향을 살펴요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.rt += dt; this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (VBET._pracDone) return; VBET._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  rnd(a) { return a[Math.floor(Math.random() * a.length)]; },
  make(k) {
    const MO = ['점점 빨라져요', '점점 느려져요', '속력이 일정해요'];
    let q;
    if (k === 'm') { const c = this.rnd([[2, 8, 0], [0, 6, 0], [8, 2, 1], [6, 0, 1], [5, 5, 2], [3, 3, 2]]); q = { k, v0: c[0], v1: c[1], o: MO, a: c[2], ask: '이 시간–속력 그래프의 운동은?' };
      q.why = ['선이 올라가요. 세로축이 속력이니 점점 빨라져요.', '선이 내려가요. 세로축이 속력이니 점점 느려져요.', '선이 시간축에 나란해요. 속력이 0보다 크니 일정한 속력으로 가요.'][c[2]]; }
    else if (k === 'r') { const c = this.rnd([[0, 8], [8, 0], [2, 10], [10, 4], [1, 7], [9, 3], [0, 6], [12, 0]].filter((x) => Math.max(x[0], x[1]) <= 12)); const d = Math.abs(c[1] - c[0]) / 4, up = c[1] > c[0];
      const set = [d, Math.abs(c[1] - c[0]), Math.max(c[0], c[1])]; let i = 0; while (new Set(set).size < 3) { set[2] = d + 1 + (i++); }
      const vals = set.slice().sort((a, b) => a - b); q = { k, v0: c[0], v1: c[1], o: vals.map((v) => v + ' m/s씩'), a: vals.indexOf(d), ask: '속력이 1초마다 얼마씩 ' + (up ? '커질까?' : '작아질까?'), why: '4초 동안 ' + Math.abs(c[1] - c[0]) + ' m/s 변했으니 1초마다 ' + d + ' m/s씩이에요.' }; }
    else if (k === 'w') { const c = this.rnd([[[9, 11], [0, 8], 1], [[10, 8], [1, 9], 1], [[0, 10], [8, 11], 0], [[12, 4], [2, 5], 0], [[6, 10], [0, 4], 2], [[11, 5], [7, 1], 2]]);
      q = { k, A: c[0], B: c[1], o: ['(가)', '(나)', '두 그래프가 같아요'], a: c[2], ask: '속력이 더 빨리 변하는 것은?', why: '1초마다 (가)는 ' + Math.abs(c[0][1] - c[0][0]) / 4 + ' m/s, (나)는 ' + Math.abs(c[1][1] - c[1][0]) / 4 + ' m/s씩 변해요. 높이가 아니라 기울기를 봐요.' }; }
    else if (k === 'f') { const dir = this.rnd([1, -1]), f = this.rnd([1, -1, 0]); q = { k, dir, f, o: MO, a: f === 0 ? 2 : f === 1 ? 0 : 1, ask: '지금 이 수레의 속력은 어떻게 될까?' };
      q.why = f === 0 ? '알짜힘이 0이면 속력이 그대로예요.' : f === 1 ? '알짜힘이 운동 방향과 같으니 빨라져요.' : '알짜힘이 운동 방향과 반대라서 느려져요.'; }
    else { const dir = this.rnd([1, -1]); q = { k, dir, o: ['빗면 위쪽', '빗면 아래쪽', '알짜힘은 0'], a: 1, ask: (dir > 0 ? '빗면을 내려가는' : '밀어 올린 뒤 올라가는') + ' 수레의 알짜힘 방향은?', why: '올라갈 때도 내려갈 때도 알짜힘은 빗면 아래쪽이에요.' }; }
    return q;
  },
  next() {
    this.round++; this.res = null; this.conf = 0; this.rt = 0;
    let k;
    if (this.prac) k = ['m', 'f'][(this.round - 1) % 2];
    else { if (!this.bag.length) this.bag = ['m', 'r', 'w', 'f', 'h'].sort(() => Math.random() - .5); if (this.bag[this.bag.length - 1] === this.lastK) this.bag.unshift(this.bag.pop()); k = this.bag.pop(); }
    let q, n = 0; do { q = this.make(k); q.sig = JSON.stringify([q.k, q.v0, q.v1, q.A, q.B, q.dir, q.f]); } while (this.used.indexOf(q.sig) >= 0 && ++n < 12);
    this.used.push(q.sig); this.q = q; this.lastK = k;
  },
  answer(v) {
    if (this.res) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const q = this.q, good = v === q.a, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good, gain, v };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++; VB_STAT[q.k]++; if (!good) VB_STAT[q.k + 'x']++; if (c === 3) { VB_STAT.b3++; if (!good) VB_STAT.b3x++; } }
    msg((good ? '정답!' : '아쉬워요.') + (this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : ' ' + gain + '점')), good ? 'ok' : 'no'); this.pause = good ? 2.6 : 3.8;
  },
  down(e) {
    if (this.done || !this.q || this.res) return; const p = this.p(e);
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) { this.conf = b.c; msg(''); } });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  lines(q) { const M = window.MV1; const g = M.graph(cx, { x: 110, y: 122, w: 440, h: 264 }, { xm: 4, ym: 12, xs: 1, ys: 2, yn: 4, xl: '시간 (s)', yl: '속력 (m/s)', px: 24 });
    const near = q.k === 'w' && Math.abs(q.A[1] - q.B[1]) < 2.5;
    const seg = (a, col, dash, lab, other) => { M.ln(cx, g.X(0), g.Y(a[0]), g.X(4), g.Y(a[1]), col, 8, dash); if (lab) this.fit(lab, g.X(4) + 32, g.Y(a[1]) + 10 + (near ? (a[1] >= other ? -16 : 16) : 0), 60, 28, col); };
    if (q.k === 'w') { seg(q.A, '#64d2ff', null, '(가)', q.B[1]); seg(q.B, '#ff9ac2', [18, 10], '(나)', q.A[1]); } else seg([q.v0, q.v1], '#64d2ff');
  },
  cart(q) {
    const M = window.MV1, N = window.MV2, u = this.res ? Math.min(1, this.rt / 1.8) : 0;
    if (q.k === 'f') {
      cx.fillStyle = '#4a5466'; cx.fillRect(40, 340, 560, 16);
      const acc = q.f, s = u * 120 + acc * u * u * 40, x = 320 + q.dir * s;
      cx.save(); cx.translate(x, 340); if (q.dir < 0) cx.scale(-1, 1); M.car(cx, 92, 0, 1.3, s, ['#ffc078', '#f08c1a', '#a85708']); cx.restore();
      if (q.f) { const d = q.f * q.dir; N.arr(cx, x, 288, x + d * 130, 288, '#ff9f0a', 13); }
      M.disc(cx, x, 288, 8, '#fff');
      N.arr(cx, 320 - q.dir * 80, 160, 320 + q.dir * 80, 160, '#64d2ff', 7, [18, 12]); this.fit('운동 방향', 320, 132, 300, 30, '#64d2ff');
      this.fit(q.f ? '주황 화살표: 알짜힘' : '알짜힘 0', 320, 410, 400, 30, '#ff9f0a');
    } else {
      const th = 20 * Math.PI / 180, R = N.ramp(590, 400, th * 1), k = .56;
      cx.save(); cx.translate(320, 300); cx.scale(k, k); cx.translate(-600, -340);
      const R2 = N.ramp(1060, 516, th); N.board(cx, R2, 560, false);
      const s = q.dir > 0 ? 40 + 70 * u * u : 80 - 60 * u * (2 - u);
      N.cartAt(cx, R2, s, .9);
      const c = R2.at(s, 34), cs = Math.cos(th), sn = Math.sin(th), cxp = c[0] - cs * 42, cyp = c[1] - sn * 42;
      const m = R2.at(s - 6, 140), ux = q.dir * cs * 90, uy = q.dir * sn * 90; N.arr(cx, m[0] - ux, m[1] - uy, m[0] + ux, m[1] + uy, '#64d2ff', 11, [24, 16]);
      if (this.res) { N.arr(cx, cxp, cyp, cxp + cs * 150, cyp + sn * 150, '#ff9f0a', 20); M.disc(cx, cxp, cyp, 13, '#fff'); }
      cx.restore();
      this.fit('파란 점선: 운동 방향' + (this.res ? ' · 주황: 알짜힘' : ''), 320, 440, 580, 28, '#cfe0ff');
    }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const q = this.q, R = this.res; if (!q || !window.MV1) { cx.restore(); return; }
    this.rbox(16, 58, 608, 400, '#14263f');
    if (q.k === 'm' || q.k === 'r' || q.k === 'w') this.lines(q); else this.cart(q);
    this.rbox(16, 470, 608, 134, R ? (R.good ? '#143524' : '#3a1b1d') : '#1c1c1f');
    if (!R) this.wrap(q.ask, 36, 528, 570, 30, '#fff', 40);
    else { this.fit(R.good ? '○ 맞았어요' : '✕ 정답은 ' + q.o[q.a], 36, 505, 570, 26, R.good ? '#7cf29a' : '#ffb4a8', 'left'); this.wrap(q.why, 36, 545, 572, 23, '#e5e5ea', 34); }
    this.fit('① 얼마나 확신해요?', 650, 80, 420, 24, '#c7c7cc', 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; this.rbox(b.x, b.y, b.w, b.h, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#48484a', on ? 4 : 2);
      this.fit((on ? '✓ ' : '') + '확신 ' + b.c, b.x + b.w / 2, b.y + 45, b.w - 10, 30, on ? '#000' : '#fff'); this.fit('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 85, b.w - 10, 24, on ? '#000' : '#aeaeb2'); });
    this.fit('② 답 고르기', 650, 244, 420, 24, '#c7c7cc', 'left');
    this.btns().forEach((b) => { const right = R && b.v === q.a, mine = R && b.v === R.v;
      this.rbox(b.x, b.y, b.w, b.h, right ? '#1f7a3d' : mine ? '#8a2f2b' : (!this.conf || R) ? '#3a3a3c' : '#0A84FF', right || mine ? '#fff' : null, 3);
      this.fit((right ? '○ ' : mine ? '✕ ' : '') + b.t, b.x + b.w / 2, b.y + 56, b.w - 24, 34, !this.conf && !R ? '#aeaeb2' : '#fff'); });
    this.fit(R ? (this.prac ? '연습' : (R.gain > 0 ? '+' : '') + R.gain + '점') : this.conf ? '답을 눌러요' : '확신 카드를 먼저 골라요', 863, 592, 420, R ? 32 : 24, R ? (R.good ? '#7cf29a' : '#ff8a80') : '#8e8e93');
    cx.restore();
  },
  wrap(s, x, y, w, size, col, lh) { cx.font = '700 ' + size + 'px "Pretendard Variable",Pretendard,sans-serif'; let line = '', yy = y; const put = () => { cx.fillStyle = col; cx.textAlign = 'left'; cx.fillText(line, x, yy); };
    for (const wd of s.split(' ')) { const tr = line ? line + ' ' + wd : wd; if (cx.measureText(tr).width > w && line) { put(); line = wd; yy += lh; } else line = tr; } if (line) put(); }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.vbet = function () {
  const S = VB_STAT, r = (k) => S[k] ? S[k + 'x'] / S[k] : 0;
  if (!S.mx && !S.rx && !S.wx && !S.fx && !S.hx) return { hint: S.b3 ? '모두 맞혔어요. 확신 3도 잘 걸었어요.' : '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const mx = Math.max(r('m'), r('r'), r('w'), r('f'), r('h'));
  if (mx === r('h')) return { weak: '빗면의 알짜힘 방향', hint: '빗면에서는 올라갈 때도 내려갈 때도 알짜힘이 빗면 아래쪽이에요.' };
  if (mx === r('f')) return { weak: '힘의 방향과 운동 방향', hint: '알짜힘이 운동 방향과 같으면 빨라지고, 반대면 느려져요.' };
  if (mx === r('w')) return { weak: '기울기 비교하기', hint: '선의 높이가 아니라 1초 동안 얼마나 변하는지를 봐요.' };
  if (mx === r('r')) return { weak: '1초 동안의 속력 변화', hint: '속력이 변한 양을 걸린 시간으로 나눠요.' };
  return { weak: '속력 그래프 읽기', hint: '세로축이 속력이에요. 올라가면 빨라지고, 내려가면 느려져요.' };
};

/* ---------- 운동과 에너지 3차시 · 낙하 장소 수사대 (사건 추리) ----------
   떨어뜨린 곳(지구의 진공 관 · 지구의 공기 중 · 달)을 단서 4장으로 알아냄 — 2차시 확신 걸기와 다른 방식.
   점수: 단서만으로 한 곳이 남을 때 맞히면 5 − 연 단서 수(최소 1), 단서가 모자란데 맞히면 1점, 틀리면 −1 (0점 아래로 안 내려감).
   60초, 처음 두 사건은 연습(기록 없음).
   핵심 관계: 진공에서는 물체와 관계없이 1초마다 속력이 같은 만큼 커짐(지구 9.8, 달 약 1.6), 공기 중에서는 일정하지 않음.
   과학 약속: 공기 중 값은 공기 저항을 받는 물체의 예시 값. 달에는 공기가 없어 깃털과 쇠구슬이 함께 닿음. */
const FL_STAT = { n: 0, early: 0, wm: 0, wa: 0, we: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="fall"] .ghud,.gm[data-game="fall"] .ghud *{font-size:28px!important}.gm[data-game="fall"] .ghud b{font-size:32px!important}' +
    '.gm[data-game="fall"] .gside{font-size:28px;gap:16px}.gm[data-game="fall"] .gnote{font-size:24px}.gm[data-game="fall"] .gb{min-height:68px;font-size:26px}.gm[data-game="fall"].playing .ghow{display:none}' +
    '#sc-game[data-game="fall"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="fall"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const FALL = { gate: true, id: 'fall', title: '낙하 장소 수사대', link: '3차시 자유 낙하 하는 물체의 운동',
  how: '어떤 물체를 지구의 진공 관, 지구의 공기 중, 달 가운데 한 곳에서 떨어뜨렸어요. 단서 카드를 열어 어디인지 골라요. 적게 열고 맞힐수록 점수가 높고, 단서만으로 알 수 없을 때 맞히면 1점, 틀리면 1점이 깎여요. 처음 두 사건은 연습이에요.',
  note: '60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 1초 때 1.6 m/s만 보고 달이라고 했는데 틀렸어요. 다음에는 2초 때 속력도 열어 속력 변화량을 비교할래요.',
  OBJ: [{ n: '커피 거름종이', m: '1 g', air: [1.6, 1.6] }, { n: '배드민턴 셔틀콕', m: '5 g', air: [6.0, 6.7] }, { n: '탁구공', m: '2.7 g', air: [7.2, 8.8] }],
  PL: ['지구의 진공 관', '지구의 공기 중', '달'],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return W / 1100; },
  p(e) { const q = pt(e), k = this.k(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2, 3].map((i) => ({ x: 24 + (i % 2) * 336, y: 130 + Math.floor(i / 2) * 154, w: 324, h: 142, i })); },
  btns() { return this.PL.map((t, i) => ({ x: 724, y: 136 + i * 104, w: 352, h: 90, v: i, t })); },
  combos() { const a = []; this.OBJ.forEach((o, oi) => { [0, 1, 2].forEach((p) => { const v = p === 0 ? [9.8, 19.6] : p === 2 ? [1.6, 3.2] : o.air; a.push({ p, oi, ev: [o.n + ' ' + o.m, v[0].toFixed(1) + ' m/s', v[1].toFixed(1) + ' m/s', p === 1 ? '깃털이 늦게 도달' : '동시에 도달'] }); }); }); return a; },
  left_() { const q = this.q, set = []; this.combos().forEach((c) => { if (q.open.every((i) => c.ev[i] === q.ev[i]) && set.indexOf(c.p) < 0) set.push(c.p); }); return set; },
  fit(s, x, y, mw, px, col, al) { let p = px; const f = () => { cx.font = '800 ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = al || 'center'; cx.fillText(s, x, y); },
  rbox(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 14); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.scale(k, k); cx.fillStyle = '#0d1a2e'; cx.fillRect(0, 0, 1100, 619);
    this.rbox(220, 170, 660, 240, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('낙하 장소 수사대', 550, 275, 620, 62); this.fit('시작하기를 누르면 시간이 흘러요', 550, 350, 620, 32, '#ffd60a'); cx.restore();
  },
  init() {
    this.prac = !FALL._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(FL_STAT).forEach((k) => { FL_STAT[k] = 0; }); }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.q = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 단서를 열고 장소를 골라요.' : '단서를 적게 열고 맞혀 봐요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (FALL._pracDone) return; FALL._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null;
    if (!this.bag.length) this.bag = this.combos().sort(() => Math.random() - .5);
    const c = this.bag.pop(); this.q = { p: c.p, oi: c.oi, ev: c.ev, open: [] };
  },
  answer(v) {
    const q = this.q, good = v === q.p, set = this.left_(), sure = set.length === 1, n = q.open.length;
    const gain = good ? (sure ? Math.max(1, 5 - n) : 1) : -1;
    this.res = { good, gain, v, sure };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++; else FL_STAT[['we', 'wa', 'wm'][q.p]]++; FL_STAT.n++; if (!sure) FL_STAT.early++; }
    msg((good ? (sure ? '정답!' : '맞았지만 단서가 모자랐어요.') : '아쉬워요.') + (this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : ' ' + gain + '점')), good ? 'ok' : 'no'); this.pause = good && sure ? 3 : 4.2;
  },
  why() {
    const q = this.q, o = this.OBJ[q.oi];
    if (q.p === 0) return '속력이 1초에 9.8 m/s씩 증가하고 깃털도 동시에 도달하니 지구의 진공 관이에요.';
    if (q.p === 2) return '속력이 1초에 약 1.6 m/s씩 증가하고 깃털도 동시에 도달해요. 중력이 작은 달이에요.';
    return o.n + '은(는) 속력이 일정하게 증가하지 않고 깃털이 늦게 도달해요. 공기 저항이 있는 곳이에요.';
  },
  down(e) {
    if (this.done || !this.q || this.res) return; const p = this.p(e);
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b) && this.q.open.indexOf(b.i) < 0) { this.q.open.push(b.i); msg(''); } });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const q = this.q, R = this.res; if (!q) { cx.restore(); return; }
    this.fit('① 단서 열기 (적게 열수록 높은 점수)', 26, 106, 640, 28, '#c7c7cc', 'left');
    const NAME = ['떨어뜨린 것', '1초 때의 속력', '2초 때의 속력', '함께 놓은 깃털과 쇠구슬'];
    this.cards().forEach((b) => { const on = q.open.indexOf(b.i) >= 0, show = on || !!R;
      this.rbox(b.x, b.y, b.w, b.h, on ? '#17324f' : R ? '#141d2b' : '#2c2c2e', on ? '#ffd60a' : '#55555a', on ? 3 : 2);
      this.fit(NAME[b.i], b.x + b.w / 2, b.y + 45, b.w - 20, 30, '#cfe0ff');
      if (show) this.fit(q.ev[b.i], b.x + b.w / 2, b.y + 108, b.w - 20, 44, on ? '#fff' : '#8e8e93');
      else this.fit('눌러서 열기', b.x + b.w / 2, b.y + 106, b.w - 20, 32, '#64aaff'); });
    this.fit('② 떨어뜨린 곳', 724, 106, 352, 28, '#c7c7cc', 'left');
    this.btns().forEach((b) => { const right = R && b.v === q.p, mine = R && b.v === R.v;
      this.rbox(b.x, b.y, b.w, b.h, right ? '#1f7a3d' : mine ? '#8a2f2b' : R ? '#3a3a3c' : '#0A84FF', right || mine ? '#fff' : null, 3);
      this.fit((right ? '○ ' : mine ? '✕ ' : '') + b.t, b.x + b.w / 2, b.y + 57, b.w - 24, 34, '#fff'); });
    this.rbox(24, 452, 1052, 150, R ? (R.good ? '#143524' : '#3a1b1d') : '#1c1c1f');
    if (!R) { this.fit('어디에서 떨어뜨렸을까?', 550, 515, 1000, 44, '#fff'); const n = q.open.length; this.fit('지금 맞히면: 단서가 충분할 때 ' + Math.max(1, 5 - n) + '점', 550, 572, 1000, 30, '#ffd60a'); }
    else { this.fit((R.good ? '○ 맞았어요' : '✕ 정답은 ' + this.PL[q.p]) + (this.prac ? '' : ' · ' + (R.gain > 0 ? '+' : '') + R.gain + '점') + (R.sure ? '' : ' · 연 단서만으로는 한 곳을 정할 수 없었어요'), 550, 500, 1010, 30, R.good ? '#7cf29a' : '#ffb4a8'); this.fit(this.why(), 550, 560, 1010, 32, '#fff'); }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.fall = function () {
  const S = FL_STAT;
  if (S.early > S.n / 2) return { weak: '근거 모으기', hint: '맞히기 전에, 남은 곳이 하나뿐인지 확인해 봐요.' };
  if (!S.wm && !S.wa && !S.we) return { hint: '1초 동안의 속력 변화와 깃털 단서를 잘 읽었어요.' };
  if (S.wa >= S.wm && S.wa >= S.we) return { weak: '공기 중의 낙하', hint: '공기 중에서는 속력이 일정하게 증가하지 않고, 깃털이 늦게 도달해요.' };
  return { weak: '지구와 달의 속력 변화', hint: '진공에서 1초마다 지구는 9.8 m/s, 달은 약 1.6 m/s씩 증가해요.' };
};

/* ---------- 운동과 에너지 4차시 · 멈춤 괴물 움직이기 (반 협동 보스전) ----------
   ▲ 일을 했을까 · ● 일의 양 · ■ 일과 에너지, 마지막 한 방 ★ A~D 그림 고르기. 60초, 처음 세 문제는 연습. (3차시 사건 추리와 다른 방식)
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다.
   과학 약속: 「어느 힘이 한 일」인지 밝혀 묻는다. 수직이면 0, 이동한 거리가 0이면 0. */
const WK_STAT = { zero: [0, 0], calc: [0, 0], energy: [0, 0], fin: [0, 0] };
const WK_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const WK_KIND = ['zero', 'calc', 'energy'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const WK_BANK = {
  zero: [
    ['벽을 밀었지만 움직이지 않았다. 미는 힘이 벽에 한 일은?', '0이다: 이동한 거리가 0', '0이다: 힘이 0', '일을 했다', '이동한 거리가 0이면 일의 양도 0이에요.'],
    ['상자를 든 채 옆으로 걸었다. 드는 힘이 상자에 한 일은?', '0이다: 힘과 이동 방향이 수직', '일을 했다', '0이다: 힘이 0', '드는 힘은 위, 이동은 수평이에요.'],
    ['수레를 밀어 앞으로 이동했다. 미는 힘이 수레에 한 일은?', '일을 했다', '0이다: 힘과 이동 방향이 수직', '0이다: 이동한 거리가 0', '미는 방향으로 이동했어요.'],
    ['역기를 든 채 가만히 있다. 드는 힘이 역기에 한 일은?', '0이다: 이동한 거리가 0', '일을 했다', '0이다: 힘이 0', '힘은 있지만 이동하지 않았어요.'],
    ['마찰 없는 얼음판의 일정한 속력 운동. 이동 방향의 힘이 한 일은?', '0이다: 이동 방향의 힘이 0', '일을 했다', '0이다: 이동한 거리가 0', '이동 방향으로 작용하는 힘이 없어요.'],
    ['크레인이 상자를 위로 옮겼다. 크레인의 힘이 상자에 한 일은?', '일을 했다', '0이다: 힘과 이동 방향이 수직', '0이다: 힘이 0', '힘의 방향(위)으로 이동했어요.']],
  calc: [
    ['10 N의 힘으로 밀어 힘의 방향으로 3 m 이동했다. 일의 양은?', '30 J', '13 J', '3 J', '10 N × 3 m = 30 J이에요.'],
    ['무게 20 N인 상자를 일정한 속력으로 2 m 들어 올린 일의 양은?', '40 J', '10 J', '22 J', '20 N × 2 m = 40 J이에요.'],
    ['무게 8 N인 물체를 일정한 속력으로 0.5 m 들어 올린 일의 양은?', '4 J', '16 J', '8 J', '8 N × 0.5 m = 4 J이에요.'],
    ['30 N의 힘으로 밀었지만 움직이지 않았다. 미는 힘이 한 일은?', '0 J', '30 J', '60 J', '이동한 거리가 0이에요.'],
    ['20 N의 힘이 한 일이 60 J이다. 힘의 방향으로 이동한 거리는?', '3 m', '40 m', '80 m', '20 N × 3 m = 60 J이에요.'],
    ['15 N의 힘으로 상자를 든 채 옆으로 4 m 갔다. 드는 힘의 일은?', '0 J', '60 J', '19 J', '힘의 방향으로는 이동하지 않았어요.']],
  energy: [
    ['일을 할 수 있는 능력을 무엇이라고 할까?', '에너지', '힘', '속력', '에너지는 일을 할 수 있는 능력이에요.'],
    ['추를 들어 올리는 일을 하면 추의 에너지는?', '증가한다', '감소한다', '변하지 않는다', '일을 받은 만큼 증가해요.'],
    ['추가 떨어지며 말뚝을 박을 때, 추의 에너지는?', '일로 전환된다', '새로 만들어진다', '무게로 바뀐다', '추가 말뚝에 일을 해요.'],
    ['에너지의 단위는?', 'J (줄)', 'N (뉴턴)', 'kg (킬로그램)', '에너지와 일은 단위가 같아요.'],
    ['같은 추를 더 높은 곳에서 놓으면 말뚝은?', '더 깊이 박힌다', '더 얕게 박힌다', '똑같이 박힌다', '들어 올린 일이 더 많아요.'],
    ['같은 높이에서 더 무거운 추를 놓으면 말뚝은?', '더 깊이 박힌다', '더 얕게 박힌다', '똑같이 박힌다', '들어 올린 일이 더 많아요.']],
  fin: [
    ['A~D 중 힘이 한 일의 양이 가장 많은 것은?', 'C', '', '', 'C는 4 N × 2 m = 8 J이에요.'],
    ['A~D 중 힘과 이동 방향이 수직이어서 일이 0인 것은?', 'B', '', '', '드는 힘은 위, 이동은 옆이에요.'],
    ['A~D 중 이동한 거리가 0이어서 일이 0인 것은?', 'D', '', '', 'D는 가만히 있어요.'],
    ['A~D 중 힘이 한 일의 양이 6 J인 것은?', 'A', '', '', 'A는 2 N × 3 m = 6 J이에요.']]
};
/* 마지막 한 방 그림: [글자, 힘의 크기, 힘의 방향, 이동한 거리, 이동 방향] */
const WK_PIC = [['A', '2 N', 'up', '3 m', 'up'], ['B', '10 N', 'up', '5 m', 'right'], ['C', '4 N', 'right', '2 m', 'right'], ['D', '50 N', 'up', '0 m', null]];
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="stuck"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="stuck"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const STUCK = { gate: true, id: 'stuck', title: '멈춤 괴물 움직이기', link: '4차시 물체에 한 일',
  how: '반 전체가 멈춤 괴물과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 상자를 들고 옆으로 가면 일이라고 골랐어요. 힘과 이동 방향이 수직이라 0이었어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !STUCK._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !STUCK._hooked) { STUCK._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== STUCK._lastHp) { STUCK._lastHp = h; STUCK._fresh = true; } }); }
    STUCK._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (STUCK._fresh) { STUCK._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 멈춤 괴물을 물리쳤어요!' : '멈춤 괴물 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (STUCK._pracDone) return; STUCK._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : WK_KIND[(this.team + this.qn) % 3], bank = WK_BANK[kind];
    let i = (this.seed + this.round * 7 + this.team * 2 + Math.floor(this.qn / 3) + (kind === 'fin' ? this.qn : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i];
    if (kind === 'fin') { this.q = { kind, q: a[0], right: a[1], opts: ['A', 'B', 'C', 'D'], ans: 'ABCD'.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1; return; }
    const opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return this.q && this.q.kind === 'fin' ? { x: 30 + (i % 2) * 530, y: 262 + Math.floor(i / 2) * 170, w: 510, h: 160 } : { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  pic(d, b) { const [, f, fd, m, md] = d, x = b.x + 190, y = b.y + 112;
    const ar = (x1, y1, x2, y2, col, dash) => { const a = Math.atan2(y2 - y1, x2 - x1); cx.strokeStyle = col; cx.lineWidth = 7; cx.setLineDash(dash || []); cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2 - Math.cos(a) * 14, y2 - Math.sin(a) * 14); cx.stroke(); cx.setLineDash([]); cx.fillStyle = col; cx.beginPath(); cx.moveTo(x2, y2); cx.lineTo(x2 - Math.cos(a - .45) * 20, y2 - Math.sin(a - .45) * 20); cx.lineTo(x2 - Math.cos(a + .45) * 20, y2 - Math.sin(a + .45) * 20); cx.fill(); };
    cx.fillStyle = '#c58a4a'; WK_RR(x, y - 16, 62, 44, 6); cx.fill(); cx.strokeStyle = '#6b451f'; cx.lineWidth = 3; cx.stroke();
    if (fd === 'up') { ar(x + 31, y - 16, x + 31, y - 84, '#ffd60a'); text('힘 ' + f, x + 14, y - 58, '#ffd60a', 28, 'right'); }
    else { ar(x + 62, y + 6, x + 140, y + 6, '#ffd60a'); text('힘 ' + f, x + 100, y - 14, '#ffd60a', 28, 'center'); }
    if (md === 'up') { ar(x + 100, y + 26, x + 100, y - 70, '#64d2ff', [12, 8]); text(m + ' 이동', x + 118, y - 14, '#64d2ff', 28, 'left'); }
    else if (md === 'right' && fd === 'up') { ar(x + 76, y + 6, x + 180, y + 6, '#64d2ff', [12, 8]); text(m + ' 이동', x + 190, y + 16, '#64d2ff', 28, 'left'); }
    else if (md === 'right') { ar(x, y - 60, x + 130, y - 60, '#64d2ff', [12, 8]); text(m + ' 이동', x + 144, y - 50, '#64d2ff', 28, 'left'); }
    else text('가만히 있음', x + 84, y + 12, '#64d2ff', 28, 'left'); },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = WK_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('멈춤 괴물을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { cx.save(); cx.translate(x, y + Math.sin(t * 2.4) * 3);
    const g = cx.createRadialGradient(-16, -20, 4, 0, 0, 62); g.addColorStop(0, '#c9d2de'); g.addColorStop(1, '#4b5568'); cx.fillStyle = g;
    cx.beginPath(); cx.moveTo(-56, 36); cx.lineTo(-48, -16); cx.lineTo(-18, -44); cx.lineTo(26, -40); cx.lineTo(52, -10); cx.lineTo(58, 36); cx.closePath(); cx.fill();
    cx.fillStyle = '#fff'; [-17, 17].forEach((a) => { cx.beginPath(); cx.arc(a, -8, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-15, 15].forEach((a) => { cx.beginPath(); cx.arc(a, -6, 5, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(-20, 20); cx.quadraticCurveTo(0, 12 + Math.sin(t * 5) * 4, 20, 20); cx.stroke(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; WK_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '멈춤 괴물을 물리쳤어요!' : '멈춤 괴물' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; WK_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { WK_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; WK_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      const mark = this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : '';
      if (q.kind === 'fin') { this.pic(WK_PIC[i], bt); text(q.opts[i] + mark, bt.x + 40, bt.y + 46, '#fff', 40, 'center'); }
      else text(q.opts[i] + mark, bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 38, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 608, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 608, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.stuck = function () {
  const nm = { zero: '일을 했는지 구별하기', calc: '일의 양 구하기', energy: '일과 에너지', fin: '그림에서 일의 양 알기' },
    tip = { zero: '힘, 이동한 거리, 두 방향을 차례로 확인해요.', calc: '일의 양 = 힘의 크기 × 힘의 방향으로 이동한 거리예요.', energy: '일을 받으면 에너지가 증가해요. 그 에너지로 다시 일을 할 수 있어요.', fin: '힘의 방향과 이동 방향을 먼저 비교해요.' };
  let worst = null, wr = 0; Object.keys(WK_STAT).forEach((k) => { const s = WK_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '힘의 방향과 이동 방향을 잘 확인했어요.' };
};

/* ---------- 운동과 에너지 5차시 · 딱 그 높이까지 (손맛 조준: 꾹 눌러 짐을 올리고 알맞은 높이에서 손을 뗌) ----------
   핵심 관계: 위치 에너지 = 9.8 × 질량 × 기준면에서의 높이.
   첫 번에 0.15 m 안이면 3점, 0.35 m 안이면 2점, 두 번째에 0.35 m 안이면 1점. 60초, 연습 2문제. 1차시(손맛 조준) 뒤 2~4차시는 다른 방식.
   눈금은 바닥에서 잰 값이고, 기준면은 바닥·1 m 발판·2 m 발판. 높이 값은 손을 뗀 뒤에만 나옴. */
const HG_STAT = { e: 0, r: 0, s: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="height"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="height"] .ghud,.gm[data-game="height"] .ghud *{font-size:30px!important}.gm[data-game="height"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="height"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="height"] .gnote{font-size:24px}.gm[data-game="height"] .gside .small{font-size:23px}' +
    '.gm[data-game="height"] .gb{min-height:68px;font-size:26px}.gm[data-game="height"].playing .ghow{display:none}' +
    '#sc-game[data-game="height"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="height"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const HEIGHT = { gate: true, id: 'height', title: '딱 그 높이까지', link: '5차시 중력에 대해서 한 일과 위치 에너지',
  how: '짐의 질량, 기준면, 목표 위치 에너지를 읽고 기준면에서 몇 m인지 구해요. 「꾹 눌러 올리기」를 누르다가 알맞은 높이에서 손을 떼요. 첫 번에 딱 맞으면 3점, 가까우면 2점, 두 번째는 1점이에요. 눈금은 바닥에서 잰 값이에요.',
  note: '60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 기준면이 1 m 발판인데 바닥에서 재서 낮게 올렸어요. 다음에는 기준면부터 확인할래요.',
  Q: {
    e: [{ t: 'e', m: 1, h: 2, p: 0 }, { t: 'e', m: 2, h: 1.5, p: 0 }, { t: 'e', m: 2, h: 3, p: 0 }, { t: 'e', m: 4, h: 2.5, p: 0 }, { t: 'e', m: 1, h: 3.5, p: 0 }, { t: 'e', m: 4, h: 1, p: 0 }],
    r: [{ t: 'r', m: 1, h: 2, p: 1 }, { t: 'r', m: 2, h: 1.5, p: 2 }, { t: 'r', m: 4, h: 2, p: 1 }, { t: 'r', m: 2, h: 3, p: 1 }, { t: 'r', m: 1, h: 2.5, p: 2 }, { t: 'r', m: 4, h: 1, p: 2 }],
    s: [{ t: 's', m: 2, h: 2, p: 0, m0: 1, h0: 4 }, { t: 's', m: 1, h: 4, p: 0, m0: 2, h0: 2 }, { t: 's', m: 4, h: 1.5, p: 0, m0: 2, h0: 3 }, { t: 's', m: 2, h: 3, p: 0, m0: 4, h0: 1.5 }]
  },
  PL: ['바닥', '1 m 발판', '2 m 발판'],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  BTN: { x: 510, y: 330, w: 560, h: 130 },
  FY: 570, PM: 100,
  stage(planeI, hv, load) {
    const M = window.MV1; if (!M) return; const FY = this.FY, PM = this.PM, X = 290;
    cx.fillStyle = '#0d1a2e'; cx.fillRect(0, 0, 1100, 619); cx.fillStyle = '#4a5466'; cx.fillRect(0, FY, 1100, 619 - FY); M.ln(cx, 0, FY, 1100, FY, '#aab4c4', 4);
    M.ln(cx, 110, FY - 5 * PM, 110, FY, '#fff', 3);
    for (let i = 0; i <= 10; i++) { const y = FY - i / 2 * PM; M.ln(cx, 110, y, i % 2 ? 122 : 136, y, '#fff', 3); if (i % 2 === 0) M.T(cx, (i / 2) + ' m', 98, y + 9, '#fff', 28, 'right', 900); }
    if (planeI) { const py = FY - planeI * PM; cx.fillStyle = '#c58c50'; cx.fillRect(360, py, 120, 16); M.ln(cx, 376, py + 14, 376, FY, '#7a4f27', 12); M.ln(cx, 464, py + 14, 464, FY, '#7a4f27', 12); }
    const zy = FY - planeI * PM; M.ln(cx, 140, zy, 486, zy, '#7cf29a', 6, [16, 10]); M.T(cx, '기준면', 488, zy - 14, '#7cf29a', 28, 'right', 900);
    const y = FY - hv * PM;
    M.ln(cx, X, 0, X, y - 72, '#e8f0ff', 4); M.box(cx, X - 46, y - 64, 92, 64, 8, M.lg(cx, 0, y - 64, 0, y, [[0, '#e3ad6a'], [1, '#a86c33']]), '#5d3a19', 4);
    M.ln(cx, X, y - 90, X - 40, y - 64, '#e8f0ff', 3); M.ln(cx, X, y - 90, X + 40, y - 64, '#e8f0ff', 3);
    M.T(cx, load, X, y - 22, '#1c1006', 28, 'center', 900);
    M.ln(cx, 140, y, X - 50, y, '#ffd60a', 3, [6, 6]);
  },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    this.stage(0, 0, '');
    this.box({ x: 520, y: 140, w: 540, h: 220 }, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('딱 그 높이까지', 790, 240, 500, 60, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 790, 312, 500, 30, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !HEIGHT._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; HG_STAT.e = HG_STAT.r = HG_STAT.s = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.hold = false; this.cur = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음).' : '질량과 기준면부터 확인해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.res.retry) { this.res = null; this.v = 0; msg('한 번 더! 처음부터 다시 올려요.', ''); } else if (this.prac && this.round >= 2) { this.endPrac(); return false; } else { this.next(); msg(''); } } }
      else if (this.hold) { this.v = Math.min(5, this.v + dt * 1.1); if (this.v >= 5) this.release(); }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.hold = false; this.v = 0; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (HEIGHT._pracDone) return; HEIGHT._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.v = 0; this.hold = false; this.try = 1;
    const want = this.prac ? ['e', 'r'][(this.round - 1) % 2] : ['e', 'r', 's', 'r', 'e'][(this.round - 1) % 5];
    let pool = this.Q[want].filter((q) => this.bag.indexOf(q) < 0 && q !== this.cur);
    if (!pool.length) { this.bag = this.bag.filter((q) => q.t !== want); pool = this.Q[want].filter((q) => q !== this.cur); }
    this.cur = pool[Math.floor(Math.random() * pool.length)]; this.bag.push(this.cur);
  },
  J(m, h) { return Math.round(9.8 * m * h * 10) / 10; },
  why() { const q = this.cur;
    if (q.t === 's') return q.m0 + ' kg × ' + q.h0 + ' m = ' + q.m + ' kg × ' + q.h + ' m';
    return '9.8 × ' + q.m + ' × ' + q.h + ' = ' + this.J(q.m, q.h) + ' J → 기준면에서 ' + q.h + ' m'; },
  above() { return this.v - this.cur.p; },
  release() {
    if (!this.hold) return; this.hold = false;
    if (this.v < .2) { this.v = 0; return; }
    const err = Math.abs(this.above() - this.cur.h), ok = err <= .351, add = ok ? (this.try === 2 ? 1 : err <= .151 ? 3 : 2) : 0;
    if (!this.prac) { this.score += add; if (ok) this.hit++; else HG_STAT[this.cur.t]++; }
    const retry = !ok && this.try === 1; if (retry) this.try = 2;
    this.res = { ok, retry, got: this.above() }; this.pause = ok ? 3 : retry ? 2.4 : 4.5;
    msg(ok ? (err <= .151 ? '딱 맞았어요! +' : '좋아요! +') + add + '점' : (this.above() < this.cur.h ? '더 높아야 해요.' : '더 낮아야 해요.') + (retry ? ' 한 번 더 해요.' : ''), ok ? 'ok' : 'no');
  },
  down(e) { if (this.done || !this.cur || this.res) return; const p = this.p(e), b = this.BTN; if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { this.hold = true; this.v = 0; msg(''); } },
  up() { if (this.hold) this.release(); },
  move() {},
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    const q = this.cur, R = this.res; if (!q) { cx.restore(); return; }
    this.stage(q.p, this.v, q.m + ' kg');
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.box({ x: 510, y: 70, w: 560, h: 236 }, 'rgba(6,10,16,.94)', '#64d2ff');
    this.fit('짐 ' + q.m + ' kg · 기준면: ' + this.PL[q.p], 790, 125, 530, 36, '#cfe0ff', 800);
    if (q.t === 's') { this.fit(q.m0 + ' kg을 ' + q.h0 + ' m 올린 것과', 790, 190, 530, 40); this.fit('위치 에너지가 같게!', 790, 250, 530, 44, '#ffd60a', 900); }
    else { this.fit('목표 위치 에너지', 790, 178, 530, 30, '#cfe0ff'); this.fit(this.J(q.m, q.h) + ' J', 790, 268, 530, 80, '#ffd60a', 900); }
    if (!R) { this.box(this.BTN, this.hold ? '#c2410c' : '#0A84FF', '#fff', 3); this.fit(this.hold ? '손을 떼면 멈춰요' : '꾹 눌러 올리기', 790, 410, 520, 44, '#fff', 900); }
    else {
      this.box({ x: 510, y: 330, w: 560, h: 220 }, R.ok ? '#143524' : '#3a1b1d', R.ok ? '#30d158' : '#ff6b6b', 3);
      this.fit(R.got < -.005 ? '올린 곳: 기준면보다 ' + (-R.got).toFixed(2) + ' m 아래' : '올린 곳: 기준면에서 ' + Math.abs(R.got).toFixed(2) + ' m', 790, 395, 530, 36, '#fff', 800);
      this.fit(R.got < -.005 ? '기준면까지 더 올려야 해요' : '그때의 위치 에너지 ' + this.J(q.m, Math.max(0, R.got)).toFixed(1) + ' J', 790, 450, 530, 34, '#cfe0ff', 800);
      this.fit(R.retry ? '다시 계산해 볼까요?' : this.why(), 790, 515, 530, 32, '#ffd60a', 800);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.height = function () {
  const S = HG_STAT;
  if (!S.e && !S.r && !S.s) return { hint: '질량과 기준면을 보고 높이를 잘 구했어요.' };
  if (S.r >= S.e && S.r >= S.s) return { weak: '기준면에서의 높이', hint: '눈금은 바닥에서 잰 값이에요. 기준면의 높이를 더해서 올려요.' };
  if (S.s >= S.e) return { weak: '질량·높이와의 비례 관계', hint: '질량이 2배이면 높이는 절반이어야 위치 에너지가 같아요.' };
  return { weak: '위치 에너지로 높이 구하기', hint: '높이 = 위치 에너지 ÷ (9.8 × 질량)이에요.' };
};

/* ---------- 운동과 에너지 6차시 · 에너지 확신 걸기 (확신 걸기) ----------
   먼저 확신 카드(1 · 2 · 3)를 고르고 답함 — 5차시 손맛 조준과 다른 방식.
   확신 1: 맞으면 +1, 틀리면 0 · 확신 2: +2 / −1 · 확신 3: +3 / −2 (0점 아래로는 안 내려감). 60초, 처음 두 문제는 연습(기록 없음).
   핵심 관계: 중력이 한 일 = 9.8 × 질량 × 낙하 거리 = 운동 에너지 = ½ × 질량 × 속력². 정답과 풀이는 답한 뒤에만. */
const KB_STAT = { w: 0, wx: 0, k: 0, kx: 0, r: 0, rx: 0, c: 0, cx: 0, e: 0, ex: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="kbet"] .ghud,.gm[data-game="kbet"] .ghud *{font-size:28px!important}.gm[data-game="kbet"] .ghud b{font-size:32px!important}' +
    '.gm[data-game="kbet"] .gside{font-size:28px;gap:16px}.gm[data-game="kbet"] .gnote{font-size:24px}.gm[data-game="kbet"] .gb{min-height:68px;font-size:26px}.gm[data-game="kbet"].playing .ghow{display:none}' +
    '#sc-game[data-game="kbet"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="kbet"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const KBET = { gate: true, id: 'kbet', title: '에너지 확신 걸기', link: '6차시 중력이 한 일과 운동 에너지',
  how: '문제를 읽고 먼저 확신 카드를 골라요. 확신 1은 맞으면 1점, 확신 2는 맞으면 2점·틀리면 1점 깎임, 확신 3은 맞으면 3점·틀리면 2점 깎여요. 처음 두 문제는 연습이에요.',
  note: '60초 동안 모은 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 속력이 2배면 운동 에너지도 2배라고 골랐어요. 다음에는 속력의 제곱부터 계산할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return W / 1100; },
  p(e) { const q = pt(e), k = this.k(); return { x: q.x / k, y: q.y / k }; },
  cards() { return [0, 1, 2].map((i) => ({ x: 650 + i * 146, y: 92, w: 134, h: 106, c: i + 1 })); },
  btns() { return this.q ? this.q.o.map((t, i) => ({ x: 650, y: 262 + i * 98, w: 426, h: 86, v: i, t })) : []; },
  fit(s, x, y, mw, px, col, al) { let p = px; const f = () => { cx.font = '800 ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = al || 'center'; cx.fillText(s, x, y); },
  rbox(x, y, w, h, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 14); cx.fill(); if (line) { cx.strokeStyle = line; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.scale(k, k); cx.fillStyle = '#0d1a2e'; cx.fillRect(0, 0, 1100, 619);
    this.rbox(220, 170, 660, 240, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('에너지 확신 걸기', 550, 275, 620, 62); this.fit('시작하기를 누르면 시간이 흘러요', 550, 350, 620, 32, '#ffd60a'); cx.restore();
  },
  init() {
    this.prac = !KBET._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; Object.keys(KB_STAT).forEach((k) => { KB_STAT[k] = 0; }); }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.lastK = ''; this.used = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신 카드를 고르고 답을 눌러요.' : '식을 떠올리고 확신을 걸어요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (KBET._pracDone) return; KBET._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  rnd(a) { return a[Math.floor(Math.random() * a.length)]; },
  num(v) { return String(Math.round(v * 100) / 100); },
  opts(q, right, wrong, unit) {
    const set = [right]; wrong.concat([right * 3, right * 5]).forEach((v) => { if (set.length < 3 && set.indexOf(v) < 0) set.push(v); });
    set.sort((a, b) => a - b); q.o = set.map((v) => this.num(v) + unit); q.a = set.indexOf(right); return q;
  },
  make(k) {
    let q = { k };
    if (k === 'w') { const c = this.rnd([[1, 2], [2, 5], [3, 1], [1, 10], [2, 3], [5, 2], [4, 1]]), v = Math.round(9.8 * c[0] * c[1] * 100) / 100;
      q.ask = '질량 ' + c[0] + ' kg인 물체가 ' + c[1] + ' m 자유 낙하 할 때 중력이 한 일은?'; q.why = '9.8 × ' + c[0] + ' × ' + c[1] + ' = ' + this.num(v) + ' J이에요.';
      this.opts(q, v, [c[0] * c[1], Math.round(v / 2 * 100) / 100], ' J'); }
    else if (k === 'k') { const c = this.rnd([[2, 3], [1, 4], [4, 2], [2, 5], [1, 10], [6, 2], [4, 3]]), v = .5 * c[0] * c[1] * c[1];
      q.ask = '질량 ' + c[0] + ' kg, 속력 ' + c[1] + ' m/s인 수레의 운동 에너지는?'; q.why = '½ × ' + c[0] + ' × ' + c[1] + '² = ' + this.num(v) + ' J이에요.';
      this.opts(q, v, [c[0] * c[1] * c[1], .5 * c[0] * c[1]], ' J'); }
    else if (k === 'r') { const c = this.rnd([
        ['속력은 같고 질량이 2배가 되면 운동 에너지는?', 2, '운동 에너지는 질량에 비례해요.'], ['속력은 같고 질량이 3배가 되면 운동 에너지는?', 3, '운동 에너지는 질량에 비례해요.'],
        ['질량은 같고 속력이 2배가 되면 운동 에너지는?', 4, '속력의 제곱에 비례해서 2 × 2 = 4배예요.'], ['질량은 같고 속력이 3배가 되면 운동 에너지는?', 9, '속력의 제곱에 비례해서 3 × 3 = 9배예요.'],
        ['자유 낙하 하는 공의 낙하 거리가 3배가 되면 운동 에너지는?', 3, '중력이 한 일이 3배라서 운동 에너지도 3배예요.'], ['자유 낙하 하는 공의 낙하 거리가 2배가 되면 운동 에너지는?', 2, '중력이 한 일이 2배라서 운동 에너지도 2배예요.']]);
      q.ask = c[0]; q.why = c[2]; const set = c[1] === 2 ? [1, 2, 4] : c[1] === 3 ? [3, 6, 9] : c[1] === 4 ? [2, 4, 8] : [3, 6, 9]; q.o = set.map((v) => v + '배'); q.a = set.indexOf(c[1]); }
    else if (k === 'c') { const c = this.rnd([[[2, 2], [1, 4]], [[4, 1], [1, 2]], [[1, 6], [4, 3]], [[2, 4], [8, 2]], [[3, 2], [1, 3]], [[1, 4], [2, 3]], [[9, 1], [1, 3]], [[5, 2], [2, 3]]]);
      const sw = Math.random() < .5, A = sw ? c[1] : c[0], B = sw ? c[0] : c[1], ea = .5 * A[0] * A[1] * A[1], eb = .5 * B[0] * B[1] * B[1];
      q.ask = 'A: ' + A[0] + ' kg, ' + A[1] + ' m/s · B: ' + B[0] + ' kg, ' + B[1] + ' m/s. 운동 에너지가 더 큰 것은?'; q.o = ['A', 'B', '같아요']; q.a = ea === eb ? 2 : ea > eb ? 0 : 1; q.why = 'A는 ' + this.num(ea) + ' J, B는 ' + this.num(eb) + ' J이에요.'; }
    else { const c = this.rnd([[1, 49], [2, 98], [1, 19.6], [3, 147], [2, 39.2], [1, 196]]);
      q.ask = '자유 낙하 하는 ' + c[0] + ' kg인 공에 중력이 ' + c[1] + ' J의 일을 했다. 이때 공의 운동 에너지는?'; q.why = '중력이 한 일만큼 운동 에너지가 증가해요. ' + c[1] + ' J이에요.';
      this.opts(q, c[1], [Math.round(c[1] / 2 * 100) / 100, Math.round(c[1] * 9.8 * 100) / 100], ' J'); }
    q.ask = q.ask.replace(/(\d) (kg|m\/s|m|J)(?![a-z])/g, '$1\u00a0$2'); /* 숫자와 단위가 줄에서 갈리지 않게 */
    return q;
  },
  next() {
    this.round++; this.res = null; this.conf = 0;
    let k;
    if (this.prac) k = ['w', 'r'][(this.round - 1) % 2];
    else { if (!this.bag.length) this.bag = ['w', 'k', 'r', 'c', 'e'].sort(() => Math.random() - .5); if (this.bag[this.bag.length - 1] === this.lastK) this.bag.unshift(this.bag.pop()); k = this.bag.pop(); }
    let q, n = 0; do { q = this.make(k); } while (this.used.indexOf(q.ask) >= 0 && ++n < 12);
    this.used.push(q.ask); this.q = q; this.lastK = k;
  },
  answer(v) {
    if (this.res) return;
    if (!this.conf) { msg('먼저 확신 카드(1 · 2 · 3)를 골라요.', 'no'); return; }
    const q = this.q, good = v === q.a, c = this.conf, gain = good ? c : -(c - 1);
    this.res = { good, gain, v };
    if (!this.prac) { this.score = Math.max(0, this.score + gain); if (good) this.hit++; KB_STAT[q.k]++; if (!good) KB_STAT[q.k + 'x']++; }
    msg((good ? '정답!' : '아쉬워요.') + (this.prac ? '' : (gain > 0 ? ' +' + gain + '점' : ' ' + gain + '점')), good ? 'ok' : 'no'); this.pause = good ? 2.8 : 4.2;
  },
  down(e) {
    if (this.done || !this.q || this.res) return; const p = this.p(e);
    const hit = (b) => p.x > b.x && p.x < b.x + b.w && p.y > b.y && p.y < b.y + b.h;
    this.cards().forEach((b) => { if (hit(b)) { this.conf = b.c; msg(''); } });
    this.btns().forEach((b) => { if (hit(b)) this.answer(b.v); });
  },
  move() {}, up() {},
  wrap(s, x, y, w, size, col, lh) { cx.font = '700 ' + size + 'px "Pretendard Variable",Pretendard,sans-serif'; let line = '', yy = y; const put = () => { cx.fillStyle = col; cx.textAlign = 'left'; cx.fillText(line, x, yy); };
    for (const wd of s.split(' ')) { const tr = line ? line + ' ' + wd : wd; if (cx.measureText(tr).width > w && line) { put(); line = wd; yy += lh; } else line = tr; } if (line) put(); },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0b1320'; cx.fillRect(0, 0, 1100, 619);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    const q = this.q, R = this.res; if (!q) { cx.restore(); return; }
    this.rbox(16, 58, 608, 400, '#14263f');
    this.wrap(q.ask, 46, 160, 548, 44, '#fff', 66);
    this.rbox(16, 470, 608, 134, R ? (R.good ? '#143524' : '#3a1b1d') : '#1c1c1f');
    if (!R) this.fit('중력이 한 일 · 운동 에너지', 320, 548, 580, 30, '#8ea6c4');
    else { this.fit(R.good ? '○ 맞았어요' : '✕ 정답은 ' + q.o[q.a], 36, 508, 570, 30, R.good ? '#7cf29a' : '#ffb4a8', 'left'); this.wrap(q.why, 36, 550, 572, 26, '#e5e5ea', 36); }
    this.fit('① 얼마나 확신해요?', 650, 80, 420, 24, '#c7c7cc', 'left');
    this.cards().forEach((b) => { const on = this.conf === b.c; this.rbox(b.x, b.y, b.w, b.h, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#48484a', on ? 4 : 2);
      this.fit((on ? '✓ ' : '') + '확신 ' + b.c, b.x + b.w / 2, b.y + 45, b.w - 10, 30, on ? '#000' : '#fff'); this.fit('+' + b.c + ' / ' + (b.c === 1 ? '0' : '−' + (b.c - 1)), b.x + b.w / 2, b.y + 85, b.w - 10, 24, on ? '#000' : '#aeaeb2'); });
    this.fit('② 답 고르기', 650, 244, 420, 24, '#c7c7cc', 'left');
    this.btns().forEach((b) => { const right = R && b.v === q.a, mine = R && b.v === R.v;
      this.rbox(b.x, b.y, b.w, b.h, right ? '#1f7a3d' : mine ? '#8a2f2b' : (!this.conf || R) ? '#3a3a3c' : '#0A84FF', right || mine ? '#fff' : null, 3);
      this.fit((right ? '○ ' : mine ? '✕ ' : '') + b.t, b.x + b.w / 2, b.y + 56, b.w - 24, 34, !this.conf && !R ? '#aeaeb2' : '#fff'); });
    this.fit(R ? (this.prac ? '연습' : (R.gain > 0 ? '+' : '') + R.gain + '점') : this.conf ? '답을 눌러요' : '확신 카드를 먼저 골라요', 863, 592, 420, R ? 32 : 24, R ? (R.good ? '#7cf29a' : '#ff8a80') : '#8e8e93');
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.kbet = function () {
  const S = KB_STAT, K = ['w', 'k', 'r', 'c', 'e'], r = (k) => S[k] ? S[k + 'x'] / S[k] : 0;
  if (K.every((k) => !S[k + 'x'])) return { hint: '모두 맞혔어요. 확실할 때는 확신 3을 걸어 봐요.' };
  const worst = K.reduce((a, b) => (r(b) > r(a) ? b : a), 'w');
  return { w: { weak: '중력이 한 일 구하기', hint: '9.8 × 질량 × 낙하 거리예요.' }, k: { weak: '운동 에너지 구하기', hint: '½ × 질량 × 속력²이에요. 속력을 두 번 곱해요.' }, r: { weak: '비례 관계', hint: '질량에 비례하고, 속력의 제곱에 비례해요.' }, c: { weak: '운동 에너지 비교', hint: '두 물체의 값을 각각 구해서 비교해요.' }, e: { weak: '중력이 한 일과 운동 에너지', hint: '자유 낙하에서는 중력이 한 일만큼 운동 에너지가 증가해요.' } }[worst];
};

/* ---------- 운동과 에너지 7차시 · 마찰 괴물 물리치기 (반 협동 보스전) ----------
   ▲ 에너지 전환 · ● 에너지 구하기 · ■ 보존과 마찰, 마지막 한 방 ★ 롤러코스터의 A~D 고르기. 60초, 처음 세 문제는 연습. (6차시 확신 걸기와 다른 방식)
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다.
   과학 약속: 역학적 에너지 보존은 마찰·공기 저항이 없을 때. 가장 높은 곳에서도 중력은 작용한다. */
const EB_STAT = { turn: [0, 0], sum: [0, 0], law: [0, 0], fin: [0, 0] };
const EB_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const EB_KIND = ['turn', 'sum', 'law'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const EB_BANK = {
  turn: [
    ['위로 던진 공이 올라갈 때 에너지 전환은?', '운동 → 위치 에너지', '위치 → 운동 에너지', '전환되지 않는다', '속력이 느려지고 높이가 높아져요.'],
    ['위로 던진 공이 내려올 때 에너지 전환은?', '위치 → 운동 에너지', '운동 → 위치 에너지', '전환되지 않는다', '높이가 낮아지고 속력이 빨라져요.'],
    ['그네가 가장 낮은 곳으로 내려갈 때 증가하는 것은?', '운동 에너지', '위치 에너지', '역학적 에너지', '속력이 빨라지니 운동 에너지가 증가해요.'],
    ['롤러코스터가 언덕을 올라갈 때 감소하는 것은?', '운동 에너지', '위치 에너지', '질량', '속력이 느려지니 운동 에너지가 감소해요.'],
    ['공을 위로 던졌다. 가장 높은 곳에서 0인 것은?', '운동 에너지', '위치 에너지', '중력', '속력이 0이에요. 중력은 계속 작용해요.'],
    ['자유 낙하 하는 동안 위치 에너지는?', '감소한다', '증가한다', '일정하다', '높이가 낮아져요.']],
  sum: [
    ['역학적 에너지 50 J, 위치 에너지 20 J이다. 운동 에너지는?', '30 J', '70 J', '50 J', '50 − 20 = 30 J이에요.'],
    ['위치 에너지 15 J, 운동 에너지 25 J이다. 역학적 에너지는?', '40 J', '10 J', '25 J', '15 + 25 = 40 J이에요.'],
    ['처음 위치 에너지 80 J인 공을 놓았다. 바닥에 닿기 직전 운동 에너지는?', '80 J', '40 J', '0 J', '마찰이 없으면 모두 운동 에너지로 전환돼요.'],
    ['처음 운동 에너지 60 J로 던졌다. 가장 높은 곳의 위치 에너지는?', '60 J', '30 J', '0 J', '운동 에너지가 모두 위치 에너지로 전환돼요.'],
    ['위치 에너지가 30 J 감소했다. 운동 에너지의 변화는?', '30 J 증가', '30 J 감소', '변화 없음', '줄어든 만큼 늘어나요.'],
    ['10 m에서 놓은 공이 5 m를 지난다. 위치 : 운동 에너지는?', '1 : 1', '2 : 1', '1 : 2', '절반이 운동 에너지로 전환됐어요.']],
  law: [
    ['역학적 에너지가 보존되는 조건은?', '마찰·공기 저항이 없을 때', '마찰이 있을 때', '항상', '마찰과 공기 저항이 없어야 해요.'],
    ['마찰이 있는 빗면에서 미끄러질 때 역학적 에너지는?', '감소한다', '증가한다', '일정하다', '일부가 열에너지 등으로 전환돼요.'],
    ['마찰로 줄어든 역학적 에너지는?', '열에너지 등으로 전환된다', '사라진다', '질량이 된다', '에너지는 없어지지 않아요.'],
    ['마찰 없는 진자를 5 cm 높이에서 놓았다. 반대편 최고 높이는?', '5 cm', '10 cm', '2.5 cm', '역학적 에너지가 보존돼요.'],
    ['실제 진자를 놓으면 반대편에서는?', '조금 낮게 올라간다', '더 높게 올라간다', '똑같이 올라간다', '공기 저항과 마찰이 있어요.'],
    ['자유 낙하 실험값이 조금 다를 때 알맞은 태도는?', '오차의 원인을 분석한다', '값을 고쳐 적는다', '실험을 버린다', '공기 저항, 측정 오차를 살펴봐요.']],
  fin: [
    ['A에서 가만히 출발(마찰 없음). 운동 에너지가 가장 큰 곳은?', 'B', '', '', '가장 낮은 B에서 속력이 가장 빨라요.'],
    ['기준면은 B의 높이. 위치 에너지가 0인 곳은?', 'B', '', '', 'B는 기준면에 있어요.'],
    ['A에서 가만히 출발(마찰 없음). 반대편에서 속력이 0이 되는 곳은?', 'D', '', '', 'D는 A와 높이가 같아요.'],
    ['A에서 출발(마찰 없음). 두 에너지가 모두 0이 아닌 곳은?', 'C', '', '', 'C는 높이도 있고 속력도 있어요.']]
};
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="eboss"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="eboss"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const EBOSS = { gate: true, id: 'eboss', title: '마찰 괴물 물리치기', link: '7차시 역학적 에너지의 전환과 보존',
  how: '반 전체가 마찰 괴물과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 올라갈 때 위치 에너지가 감소한다고 골랐어요. 높이가 높아지면 위치 에너지가 증가해요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !EBOSS._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !EBOSS._hooked) { EBOSS._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== EBOSS._lastHp) { EBOSS._lastHp = h; EBOSS._fresh = true; } }); }
    EBOSS._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (EBOSS._fresh) { EBOSS._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 마찰 괴물을 물리쳤어요!' : '마찰 괴물 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (EBOSS._pracDone) return; EBOSS._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : EB_KIND[(this.team + this.qn) % 3], bank = EB_BANK[kind];
    let i = (this.seed + this.round * 7 + this.team * 2 + Math.floor(this.qn / 3) + (kind === 'fin' ? this.qn : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i];
    if (kind === 'fin') { this.q = { kind, q: a[0], right: a[1], opts: ['A', 'B', 'C', 'D'], ans: 'ABCD'.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1; return; }
    const opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return this.q && this.q.kind === 'fin' ? { x: 70 + i * 250, y: 510, w: 210, h: 84 } : { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  pic() { const P = [[150, 290], [400, 470], [610, 375], [760, 450], [950, 290]];
    cx.strokeStyle = '#e4ecf8'; cx.lineWidth = 8; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(P[0][0], P[0][1]);
    for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], m = (a[0] + b[0]) / 2; cx.bezierCurveTo(m, a[1], m, b[1], b[0], b[1]); } cx.stroke();
    cx.setLineDash([10, 8]); cx.strokeStyle = 'rgba(255,255,255,.4)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(190, 290); cx.lineTo(910, 290); cx.moveTo(430, 470); cx.lineTo(1000, 470); cx.stroke(); cx.setLineDash([]);
    [['A', 0, -42, 12], ['B', 1, 0, -26], ['C', 2, 0, -26], ['D', 4, 42, 12]].forEach((a) => { const p = P[a[1]]; cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(p[0], p[1], 14, 0, 6.2832); cx.fill(); text(a[0], p[0] + a[2], p[1] + a[3], '#fff', 38, 'center'); }); },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = EB_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('마찰 괴물을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { cx.save(); cx.translate(x, y + Math.sin(t * 2.4) * 3);
    const g = cx.createRadialGradient(-16, -20, 4, 0, 0, 62); g.addColorStop(0, '#c9d2de'); g.addColorStop(1, '#4b5568'); cx.fillStyle = g;
    cx.beginPath(); cx.moveTo(-56, 36); cx.lineTo(-48, -16); cx.lineTo(-18, -44); cx.lineTo(26, -40); cx.lineTo(52, -10); cx.lineTo(58, 36); cx.closePath(); cx.fill();
    cx.fillStyle = '#fff'; [-17, 17].forEach((a) => { cx.beginPath(); cx.arc(a, -8, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-15, 15].forEach((a) => { cx.beginPath(); cx.arc(a, -6, 5, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(-20, 20); cx.quadraticCurveTo(0, 12 + Math.sin(t * 5) * 4, 20, 20); cx.stroke(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; EB_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '마찰 괴물을 물리쳤어요!' : '마찰 괴물' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; EB_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { EB_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    if (q.kind === 'fin') this.pic();
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; EB_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      const mark = this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : '';
      text(q.opts[i] + mark, bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 38, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 608, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 608, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.eboss = function () {
  const nm = { turn: '에너지 전환의 방향', sum: '에너지 구하기', law: '보존과 마찰', fin: '롤러코스터에서 에너지 비교' },
    tip = { turn: '높이와 속력이 어떻게 변하는지 먼저 확인해요.', sum: '마찰이 없으면 위치 에너지 + 운동 에너지가 일정해요.', law: '마찰이 있으면 일부가 열에너지 등으로 전환돼요.', fin: '가장 낮은 곳에서 속력이 가장 빨라요.' };
  let worst = null, wr = 0; Object.keys(EB_STAT).forEach((k) => { const s = EB_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '에너지의 전환 방향을 잘 읽었어요.' };
};

/* ---------- 운동과 에너지 8차시 · 폭죽 높이 맞추기 (손맛 조준: 꾹 눌러 처음 속력을 올리고 손을 떼면 쏘아 올림) ----------
   핵심 관계: 공기 저항이 없을 때 처음 운동 에너지 = 가장 높은 곳의 위치 에너지 → 높이는 속력의 제곱에 비례하고 질량과 관계없다.
   첫 번에 0.6 m/s 안이면 3점, 1.5 m/s 안이면 2점, 두 번째에 1.5 m/s 안이면 1점. 60초, 연습 2문제. 7차시(보스전)와 다른 방식.
   올라간 높이와 터지는 모습은 손을 뗀 뒤에만 나옴. */
const FW_STAT = { x: 0, d: 0, m: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="fwork"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="fwork"] .ghud,.gm[data-game="fwork"] .ghud *{font-size:30px!important}.gm[data-game="fwork"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="fwork"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="fwork"] .gnote{font-size:24px}.gm[data-game="fwork"] .gside .small{font-size:23px}' +
    '.gm[data-game="fwork"] .gb{min-height:68px;font-size:26px}.gm[data-game="fwork"].playing .ghow{display:none}' +
    '#sc-game[data-game="fwork"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="fwork"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const FWORK = { gate: true, id: 'fwork', title: '폭죽 높이 맞추기', link: '8차시 운동 예측하기',
  how: '기준 폭죽의 처음 속력과 높이를 보고, 목표 높이에서 터지려면 처음 속력이 얼마여야 하는지 구해요. 「꾹 눌러 속력 올리기」를 누르다가 알맞은 속력에서 손을 떼요. 첫 번에 딱 맞으면 3점, 가까우면 2점, 두 번째는 1점이에요. 공기 저항은 없다고 봐요.',
  note: '60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 높이가 4배라서 속력도 4배로 했더니 너무 높이 갔어요. 속력은 2배면 돼요.',
  Q: {
    x: [{ t: 'x', r: [9.8, 4.9], H: 19.6, v: 19.6, k: '4배' }, { t: 'x', r: [4.9, 1.2], H: 4.9, v: 9.8, k: '4배' }, { t: 'x', r: [4.9, 1.2], H: 11.0, v: 14.7, k: '9배' }, { t: 'x', r: [4.9, 1.2], H: 19.6, v: 19.6, k: '16배' }],
    d: [{ t: 'd', r: [19.6, 19.6], H: 4.9, v: 9.8, k: '4분의 1' }, { t: 'd', r: [9.8, 4.9], H: 1.2, v: 4.9, k: '4분의 1' }, { t: 'd', r: [14.7, 11.0], H: 1.2, v: 4.9, k: '9분의 1' }, { t: 'd', r: [19.6, 19.6], H: 1.2, v: 4.9, k: '16분의 1' }],
    m: [{ t: 'm', r: [9.8, 4.9], H: 4.9, v: 9.8, k: '2배' }, { t: 'm', r: [14.7, 11.0], H: 11.0, v: 14.7, k: '절반' }, { t: 'm', r: [19.6, 19.6], H: 19.6, v: 19.6, k: '3배' }]
  },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  BTN: { x: 510, y: 372, w: 560, h: 130 },
  FY: 570, PM: 21,
  stage(v, target, shot) {
    const M = window.MV1; if (!M) return; const FY = this.FY, PM = this.PM, X = 250;
    cx.fillStyle = M.lg(cx, 0, 0, 0, FY, [[0, '#070f22'], [1, '#2b4a74']]); cx.fillRect(0, 0, 1100, 619);
    for (let i = 0; i < 36; i++) M.disc(cx, ((Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1)*460) + 20, ((Math.abs(Math.sin(i*78.233+1.3)*24634.6345)%1)*450) + 70, 1.5, 'rgba(255,255,255,.4)');
    cx.fillStyle = '#3b4a33'; cx.fillRect(0, FY, 1100, 619 - FY); M.ln(cx, 0, FY, 1100, FY, '#c9d79a', 4);
    M.ln(cx, 92, FY - 20 * PM, 92, FY, '#e8f0ff', 3);
    for (let i = 0; i <= 20; i += 1) { const y = FY - i * PM; M.ln(cx, 92, y, i % 5 ? 102 : 114, y, '#e8f0ff', 3); if (i % 5 === 0) M.T(cx, i + ' m', 84, y + (i ? 9 : -2), '#cfe0ff', 26, 'right', 800); }
    M.box(cx, X - 22, FY - 36, 44, 36, 6, '#7a4a2a', '#d9a06a', 3);
    if (target != null) { const ty = FY - target * PM; M.ln(cx, 120, ty, 410, ty, '#ffd60a', 4, [12, 9]); M.T(cx, '목표 ' + target.toFixed(1) + ' m', 488, ty - 10, '#ffd60a', 28, 'right', 900); }
    if (shot) {
      const hh = shot.v * shot.v / 19.6, p = Math.min(1, shot.t / .9), h = hh * (1 - (1 - p) * (1 - p)), y = FY - h * PM;
      if (p < 1) { M.ln(cx, X, y, X, Math.min(FY - 36, y + 50), 'rgba(255,220,150,.6)', 6); M.disc(cx, X, y, 11, '#fff3c4'); }
      else { const R = 24 + 46 * Math.min(1, (shot.t - .9) * 2.5), col = shot.ok ? '#7cf29a' : '#ff9ac2';
        for (let i = 0; i < 16; i++) { const g = i * .3927; M.ln(cx, X + Math.cos(g) * R * .4, y + Math.sin(g) * R * .4, X + Math.cos(g) * R, y + Math.sin(g) * R, col, 4); }
        M.disc(cx, X, y, 9, '#fff'); M.T(cx, hh.toFixed(1) + ' m', X + 90, y + 34, '#9fdcff', 30, 'left', 900); }
    } else M.disc(cx, X, FY - 46, 11, '#fff3c4');
    M.box(cx, 120, 578, 330, 36, 10, '#0d1b2e', '#8ea6c4', 2); M.T(cx, '처음 속력 ' + v.toFixed(1) + ' m/s', 285, 606, '#fff', 28, 'center', 900);
  },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    this.stage(0, null, null);
    this.box({ x: 520, y: 140, w: 540, h: 220 }, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('폭죽 높이 맞추기', 790, 240, 500, 60, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 790, 312, 500, 30, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !FWORK._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; FW_STAT.x = FW_STAT.d = FW_STAT.m = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.hold = false; this.cur = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음).' : '기준 폭죽과 몇 배인지 비교해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.res) { this.res.t += dt; this.pause -= dt; if (this.pause <= 0) { if (this.res.retry) { this.res = null; this.v = 0; msg('한 번 더! 처음부터 다시 올려요.', ''); } else if (this.prac && this.round >= 2) { this.endPrac(); return false; } else { this.next(); msg(''); } } }
      else if (this.hold) { this.v = Math.min(22, this.v + dt * 4.5); if (this.v >= 22) this.release(); }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.hold = false; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (FWORK._pracDone) return; FWORK._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.v = 0; this.hold = false; this.try = 1;
    const want = this.prac ? ['x', 'm'][(this.round - 1) % 2] : ['x', 'd', 'm', 'x', 'd'][(this.round - 1) % 5];
    let pool = this.Q[want].filter((q) => this.bag.indexOf(q) < 0 && q !== this.cur);
    if (!pool.length) { this.bag = this.bag.filter((q) => q.t !== want); pool = this.Q[want].filter((q) => q !== this.cur); }
    this.cur = pool[Math.floor(Math.random() * pool.length)]; this.bag.push(this.cur);
  },
  why() { const q = this.cur;
    if (q.t === 'm') return '질량이 달라도 높이가 같으면 속력도 같아요';
    return q.t === 'x' ? '높이 ' + q.k + ' → 속력 ' + Math.round(q.v / q.r[0]) + '배' : '높이 ' + q.k + ' → 속력 ' + Math.round(q.r[0] / q.v) + '분의 1'; },
  release() {
    if (!this.hold) return; this.hold = false;
    if (this.v < .5) { this.v = 0; return; }
    const err = Math.abs(this.v - this.cur.v), ok = err <= 1.501, add = ok ? (this.try === 2 ? 1 : err <= .601 ? 3 : 2) : 0;
    if (!this.prac) { this.score += add; if (ok) this.hit++; else FW_STAT[this.cur.t]++; }
    const retry = !ok && this.try === 1; if (retry) this.try = 2;
    this.res = { ok, retry, v: this.v, t: 0 }; this.pause = ok ? 3 : retry ? 2.6 : 4.5;
    msg(ok ? (err <= .601 ? '딱 맞았어요! +' : '좋아요! +') + add + '점' : (this.v < this.cur.v ? '더 빨라야 해요.' : '더 느려야 해요.') + (retry ? ' 한 번 더 해요.' : ''), ok ? 'ok' : 'no');
  },
  down(e) { if (this.done || !this.cur || this.res) return; const p = this.p(e), b = this.BTN; if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { this.hold = true; this.v = 0; msg(''); } },
  up() { if (this.hold) this.release(); },
  move() {},
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    const q = this.cur, R = this.res; if (!q) { cx.restore(); return; }
    this.stage(this.v, q.H, R);
    hud(this.prac ? '연습 ' + this.round + ' / 2 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.box({ x: 510, y: 70, w: 560, h: 282 }, 'rgba(6,10,16,.94)', '#64d2ff');
    this.fit('기준 폭죽' + (q.t === 'm' ? ' (1 kg)' : ''), 790, 112, 530, 28, '#cfe0ff', 800);
    this.fit(q.r[0].toFixed(1) + ' m/s → ' + q.r[1].toFixed(1) + ' m', 790, 164, 530, 42, '#fff', 900);
    this.fit(q.t === 'm' ? '질량이 ' + q.k + '인 폭죽을' : '질량이 같은 폭죽을', 790, 220, 530, 34, q.t === 'm' ? '#ff9ac2' : '#cfe0ff', 800);
    this.fit(q.H.toFixed(1) + ' m까지!', 790, 280, 530, 56, '#ffd60a', 900);
    this.fit('처음 속력은?', 790, 330, 530, 32, '#cfe0ff', 800);
    if (!R) { this.box(this.BTN, this.hold ? '#c2410c' : '#0A84FF', '#fff', 3); this.fit(this.hold ? '손을 떼면 쏘아요' : '꾹 눌러 속력 올리기', 790, 452, 520, 42, '#fff', 900); }
    else {
      this.box({ x: 510, y: 372, w: 560, h: 180 }, R.ok ? '#143524' : '#3a1b1d', R.ok ? '#30d158' : '#ff6b6b', 3);
      this.fit('처음 속력 ' + R.v.toFixed(1) + ' m/s', 790, 424, 530, 36, '#fff', 800);
      this.fit('올라간 높이 ' + (R.v * R.v / 19.6).toFixed(1) + ' m', 790, 474, 530, 34, '#cfe0ff', 800);
      this.fit(R.retry ? '몇 배인지 다시 볼까요?' : this.why(), 790, 528, 530, 30, '#ffd60a', 800);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.fwork = function () {
  const S = FW_STAT;
  if (!S.x && !S.d && !S.m) return { hint: '높이와 속력의 관계를 잘 이용했어요.' };
  if (S.m >= S.x && S.m >= S.d) return { weak: '질량과 최고 높이', hint: '공기 저항이 없으면 올라가는 높이는 질량과 관계없어요.' };
  if (S.x >= S.d) return { weak: '높이가 몇 배일 때의 속력', hint: '높이는 속력의 제곱에 비례해요. 높이 4배는 속력 2배예요.' };
  return { weak: '낮은 목표의 속력', hint: '높이가 4분의 1이면 속력은 절반이에요.' };
};

const GAMES = { pace: PACE, vbet: VBET, fall: FALL, stuck: STUCK, height: HEIGHT, kbet: KBET, eboss: EBOSS, fwork: FWORK }; let G = GAMES[root.dataset.game]; if (!G) return;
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
