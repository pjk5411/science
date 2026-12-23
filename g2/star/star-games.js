/* 별과 우주 단원 기록 게임 (수업 화면 안 게임 장면) · 열·힘·화학 반응 단원 games.js 와 같은 틀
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
/* ---------- 별과 우주 1차시 · 별 거리 조준 (손맛 조준: 꾹 눌러 별을 멀리 보내고 알맞은 거리에서 손을 뗌) ----------
   핵심 관계: 6개월 간격 사진의 자리 차이의 절반 = 연주 시차, 거리(pc) = 1 ÷ 연주 시차(″).
   첫 번에 0.3 pc 안이면 3점, 0.8 pc 안이면 2점, 두 번째에 0.8 pc 안이면 1점. 60초, 연습 2문제.
   맞는 자리와 계산은 손을 뗀 뒤에만 나옴. 그림은 sr1-core.js(SR1) */
const RA_STAT = { half: 0, dist: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="range"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="range"] .ghud,.gm[data-game="range"] .ghud *{font-size:30px!important}.gm[data-game="range"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="range"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="range"] .gnote{font-size:24px}.gm[data-game="range"] .gside .small{font-size:23px}' +
    '.gm[data-game="range"] .gb{min-height:68px;font-size:26px}.gm[data-game="range"].playing .ghow{display:none}' +
    '#sc-game[data-game="range"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="range"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const RANGE = { gate: true, id: 'range', title: '별 거리 조준', link: '1차시 연주 시차와 별까지의 거리',
  how: '문제를 읽고 별까지의 거리를 정해요. 「꾹 눌러 멀리 보내기」를 누르다가 알맞은 거리에서 손을 떼요. 첫 번에 딱 맞으면 3점, 가까우면 2점, 두 번째는 1점이에요.',
  note: '별까지의 거리와 그림은 크게 줄인 모형이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 사진에서 0.5″ 차이 난 것을 그대로 연주 시차로 썼어요. 다음에는 먼저 절반을 구해 볼래요.',
  /* t: 'h' 사진의 자리 차이 → 절반 → 거리, 'p' 연주 시차 → 거리, 'r' 기준 별과 견주기 */
  Q: [
    { t: 'h', d: 2, a: ['6개월 간격 두 사진에서', '자리가 1″ 차이 난 별'] },
    { t: 'h', d: 4, a: ['6개월 간격 두 사진에서', '자리가 0.5″ 차이 난 별'] },
    { t: 'h', d: 5, a: ['6개월 간격 두 사진에서', '자리가 0.4″ 차이 난 별'] },
    { t: 'h', d: 10, a: ['6개월 간격 두 사진에서', '자리가 0.2″ 차이 난 별'] },
    { t: 'p', d: 2, a: ['연주 시차가', '0.5″인 별'] },
    { t: 'p', d: 4, a: ['연주 시차가', '0.25″인 별'] },
    { t: 'p', d: 5, a: ['연주 시차가', '0.2″인 별'] },
    { t: 'p', d: 10, a: ['연주 시차가', '0.1″인 별'] },
    { t: 'p', d: 8, a: ['연주 시차가', '0.125″인 별'] },
    { t: 'r', d: 6, a: ['3 pc인 별보다', '연주 시차가 절반인 별'] },
    { t: 'r', d: 3, a: ['6 pc인 별보다', '연주 시차가 2배인 별'] },
    { t: 'r', d: 9, a: ['3 pc인 별보다', '연주 시차가 ⅓인 별'] }
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, lw) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = lw || 2.5; cx.stroke(); } },
  X0: 120, U: 84, TY: 372, BTN: { x: 300, y: 478, w: 500, h: 122 },
  sky() { const P = window.SR1; if (P) cx.drawImage(P.sky(1100, 619, 13, false), 0, 0); else { cx.fillStyle = '#0a1220'; cx.fillRect(0, 0, 1100, 619); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    this.sky(); const P = window.SR1; if (P) { P.sun(cx, 180, 470, 40, 0); P.earth(cx, 300, 470, 24, 180, 470); P.star(cx, 900, 130, 14, '#ffe9a8'); }
    this.box({ x: 250, y: 190, w: 600, h: 220 }, 'rgba(6,10,16,.94)', '#ffd60a'); this.fit('별 거리 조준', 550, 290, 560, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 362, 560, 32, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !RANGE._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; RA_STAT.half = 0; RA_STAT.dist = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.hold = false; this.t = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음).' : '문제를 읽고 시작해요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.res.retry) { this.res = null; this.v = 0; msg('한 번 더! 다시 보내요.', ''); } else if (this.prac && this.round >= 2) { this.endPrac(); return false; } else { this.next(); msg(''); } } }
      else {
        if (this.hold) { this.v += dt * 2; if (this.v >= 11) { this.v = 11; this.release(); } }
        if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 별 ' + this.hit + '개'); return false; } }
      }
      this.draw(); });
  },
  endPrac() { if (RANGE._pracDone) return; RANGE._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.v = 0; this.hold = false; this.try = 1;
    if (this.prac) { this.cur = this.round === 1 ? this.Q[4] : this.Q[1]; return; }
    const want = ['h', 'p', 'h', 'r'][(this.round - 1) % 4];
    let pool = this.Q.filter((q) => q.t === want && this.bag.indexOf(q) < 0 && (!this.cur || q.d !== this.cur.d));
    if (!pool.length) { this.bag = this.bag.filter((q) => q.t !== want); pool = this.Q.filter((q) => q.t === want && q !== this.cur); }
    this.cur = pool[Math.floor(Math.random() * pool.length)]; this.bag.push(this.cur);
  },
  why() { const d = this.cur.d, p = String(Math.round(1000 / d) / 1000), P = String(Math.round(2000 / d) / 1000);
    if (this.cur.t === 'h') return '차이 ' + P + '″의 절반 → 연주 시차 ' + p + '″ → ' + d + ' pc';
    if (this.cur.t === 'p') return '1 ÷ ' + p + ' = ' + d + ' → ' + d + ' pc';
    return '거리와 연주 시차는 반비례 → ' + d + ' pc'; },
  release() {
    if (!this.hold) return; this.hold = false;
    if (this.v < .25) { this.v = 0; return; }
    const err = Math.abs(this.v - this.cur.d), ok = err <= .8, add = ok ? (this.try === 2 ? 1 : err <= .3 ? 3 : 2) : 0;
    if (!this.prac) { this.score += add; if (ok) this.hit++; else RA_STAT[this.cur.t === 'h' ? 'half' : 'dist']++; }
    const retry = !ok && this.try === 1; if (retry) this.try = 2;
    this.res = { ok, retry }; this.pause = ok ? 2.2 : retry ? 1.9 : 3.6;
    msg(ok ? (err <= .3 ? '딱 맞았어요! +' : '좋아요! +') + add + '점' : (this.v < this.cur.d ? '더 멀리 있어요.' : '더 가까이 있어요.') + (retry ? ' 한 번 더 해요.' : ''), ok ? 'ok' : 'no');
  },
  down(e) { if (this.done || !this.cur || this.res) return; const p = this.p(e), b = this.BTN; if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) { this.hold = true; this.v = 0; msg(''); } },
  up() { if (this.cur && !this.done) this.release(); },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.sky();
    const P = window.SR1; if (!this.cur || !P) { cx.restore(); return; }
    const r = this.res, X0 = this.X0, U = this.U, y = this.TY, sx = X0 + this.v * U;
    this.box({ x: 180, y: 62, w: 740, h: 196 }, '#172a44', '#ffd60a', 3);
    this.fit(this.cur.a[0], 550, 120, 700, 46, '#fff', 900); this.fit(this.cur.a[1], 550, 184, 700, 46, '#fff', 900);
    this.fit('이 별은 몇 pc?', 550, 242, 700, 28, '#ffd60a', 800);
    if (this.v > .25) { cx.strokeStyle = 'rgba(159,211,255,.6)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(X0, y - 44); cx.lineTo(sx, y); cx.lineTo(X0, y + 44); cx.stroke(); }
    cx.strokeStyle = '#8aa4c8'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(X0, y); cx.lineTo(X0 + 11 * U, y); cx.stroke();
    for (let i = 1; i <= 11; i++) { cx.beginPath(); cx.moveTo(X0 + i * U, y - 10); cx.lineTo(X0 + i * U, y + 10); cx.stroke(); this.fit(String(i), X0 + i * U, y + 52, 60, 30, '#fff', 800); }
    this.fit('pc', X0 + 11 * U + 38, y + 52, 50, 30, '#cfe0ff', 800);
    P.sun(cx, X0, y, 15, this.t); P.earth(cx, X0, y - 44, 11, X0, y); P.earth(cx, X0, y + 44, 11, X0, y);
    this.fit('6개월 간격', X0 - 10, y + 92, 190, 26, '#cfe0ff', 800);
    if (r && !r.retry) { const tx = X0 + this.cur.d * U; cx.strokeStyle = '#7cf29a'; cx.lineWidth = 5; cx.beginPath(); cx.arc(tx, y, 24 + 3 * Math.sin(this.t * 7), 0, 6.3); cx.stroke(); }
    P.star(cx, this.v > .01 ? sx : X0 + 34, y, 11, '#ffe9a8');
    const b = this.BTN;
    if (r && !r.retry) { this.box({ x: 150, y: 490, w: 800, h: 100 }, 'rgba(5,10,18,.95)', r.ok ? '#7cf29a' : '#ffb4a8', 3); this.fit(this.why(), 550, 554, 760, 40, '#fff', 900); }
    else { this.box(b, this.hold ? '#30a14e' : r ? '#2c3a4e' : '#0a66c2', '#fff', 4); this.fit(this.hold ? '떼면 멈춰요' : '꾹 눌러 멀리 보내기', b.x + b.w / 2, b.y + 76, b.w - 30, 44, '#fff', 900);
      if (this.try === 2) this.fit('두 번째 · 맞히면 1점', 950, 550, 270, 26, '#cfe0ff', 800); }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.range = function () {
  const S = RA_STAT;
  if (!S.half && !S.dist) return { hint: '절반을 구하고 거리로 바꾸는 것을 잘했어요.' };
  return S.half >= S.dist ? { weak: '사진의 자리 차이에서 연주 시차 구하기', hint: '두 사진의 자리 차이를 먼저 절반으로 나눠요.' } : { weak: '연주 시차와 거리의 관계', hint: '거리(pc) = 1 ÷ 연주 시차(″). 각이 작을수록 먼 별이에요.' };
};

const GAMES = { range: RANGE }; let G = GAMES[root.dataset.game]; if (!G) return;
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
