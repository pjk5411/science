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

/* ---------- 별과 우주 2차시 · 별빛 확신 걸기 (확신 1·2·3을 걸고 밝기를 내다봄. 맞히면 +건 수, 틀리면 −(건 수 − 1)) ----------
   핵심 관계: 같은 넓이가 받는 빛 = 내는 빛 ÷ (거리 × 거리). 60초, 연습 2문제.
   계산과 눈에 보이는 밝기는 답한 뒤에만 나옴. 그림은 sr1-core.js(SR1) · sr2-core.js(SR2) */
const GW_STAT = { dist: 0, both: 0, emit: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="glow"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="glow"] .ghud,.gm[data-game="glow"] .ghud *{font-size:30px!important}.gm[data-game="glow"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="glow"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="glow"] .gnote{font-size:24px}.gm[data-game="glow"] .gside .small{font-size:23px}' +
    '.gm[data-game="glow"] .gb{min-height:68px;font-size:26px}.gm[data-game="glow"].playing .ghow{display:none}' +
    '#sc-game[data-game="glow"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="glow"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const GLOW = { gate: true, id: 'glow', title: '별빛 확신 걸기', link: '2차시 별의 밝기와 거리',
  how: '① 별의 거리와 내는 빛을 살펴요. ② 확신 1·2·3 가운데 하나를 걸어요. ③ 답을 골라요. 맞히면 건 만큼 얻고, 틀리면 (건 수 − 1)점을 잃어요. 첫 두 문제는 연습이에요.',
  note: '별과 거리는 가상의 모형이에요. 중간에 빛을 막는 것은 없어요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 거리가 3배일 때 3분의 1이라고 골랐어요. 다음에는 가로와 세로가 함께 늘어 9분의 1인 것을 떠올릴래요.',
  /* t: 'c' 두 별 [빛, 거리] 가운데 밝게 보이는 쪽, 'd' 같은 전등의 거리, 'e' 똑같이 보일 때 내는 빛. k: 약한 유형 */
  POOL: [
    { t: 'c', s: [[1, 1], [1, 3]], k: 'dist' },
    { t: 'c', s: [[1, 2], [4, 2]], k: 'emit' },
    { t: 'c', s: [[1, 1], [4, 2]], k: 'both' },
    { t: 'c', s: [[9, 3], [1, 1]], k: 'both' },
    { t: 'c', s: [[1, 1], [9, 2]], k: 'both' },
    { t: 'c', s: [[4, 4], [1, 1]], k: 'both' },
    { t: 'c', s: [[4, 3], [1, 2]], k: 'both' },
    { t: 'c', s: [[16, 2], [9, 3]], k: 'both' },
    { t: 'd', q: ['같은 전등, 거리가 2배가 되면', '같은 넓이가 받는 빛은?'], o: ['½', '¼', '2배'], a: 1, why: '2×2 = 4칸에 퍼져 ¼이에요.', k: 'dist' },
    { t: 'd', q: ['같은 전등, 거리가 3배가 되면', '같은 넓이가 받는 빛은?'], o: ['1/9', '⅓', '9배'], a: 0, why: '3×3 = 9칸에 퍼져 1/9이에요.', k: 'dist' },
    { t: 'd', q: ['같은 전등, 거리를 절반으로 줄이면', '같은 넓이가 받는 빛은?'], o: ['2배', '¼', '4배'], a: 2, why: '¼ 넓이에 모여 4배가 돼요.', k: 'dist' },
    { t: 'd', q: ['같은 전등에서 4배 먼 곳,', '전등이 내는 빛의 양은?'], o: ['¼이 된다', '그대로다', '1/16이 된다'], a: 1, why: '내는 빛은 그대로, 퍼질 뿐이에요.', k: 'emit' },
    { t: 'e', q: ['눈에 똑같이 보이는 두 별.', '나가 가보다 3배 멀다면, 나가 내는 빛은?'], o: ['3배', '똑같다', '9배'], a: 2, why: '1/9로 약해지니 9배를 내야 해요.', k: 'emit' },
    { t: 'e', q: ['내는 빛이 똑같은 두 별. 나가 가의 1/4 밝기로 보이면', '나까지의 거리는 가의?'], o: ['2배', '4배', '16배'], a: 0, why: '2×2 = 4 이므로 2배 거리예요.', k: 'dist' }
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); } },
  opt(i) { return { x: 40 + i * 346, y: 398, w: 328, h: 96 }; },
  bet(i) { return { x: 315 + i * 188, y: 514, w: 170, h: 66 }; },
  orb(x, y, name) { const g2 = cx.createRadialGradient(x - 7, y - 7, 2, x, y, 30); g2.addColorStop(0, '#fff'); g2.addColorStop(.6, '#ffe9a8'); g2.addColorStop(1, '#f0b64a'); cx.fillStyle = g2; cx.beginPath(); cx.arc(x, y, 27, 0, 7); cx.fill(); this.fit(name, x, y + 12, 44, 32, '#14203a', 900); },
  sky() { const P = window.SR1; if (P) cx.drawImage(P.sky(1100, 619, 37, false), 0, 0); else { cx.fillStyle = '#0a1220'; cx.fillRect(0, 0, 1100, 619); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    this.sky(); const P = window.SR1; if (P) { P.star(cx, 130, 130, 13, '#fff2d8'); P.star(cx, 960, 470, 7, '#dbe6ff'); P.star(cx, 940, 110, 4, '#dbe6ff'); }
    this.box({ x: 210, y: 190, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('별빛 확신 걸기', 550, 298, 640, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !GLOW._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in GW_STAT) GW_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신을 먼저 걸어요.' : '확신을 먼저 걸고 답을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (GLOW._pracDone) return; GLOW._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.stake = 0;
    if (this.prac) { this.Q = this.POOL[this.round === 1 ? 0 : 8]; }
    else {
      if (!this.bag.length) { this.bag = this.POOL.slice(); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } }
      this.Q = this.bag.pop();
    }
    this.swap = this.Q.t === 'c' && !this.prac && Math.random() < .5;
  },
  stars() { const s = this.Q.s; return this.swap ? [s[1], s[0]] : s; },
  bright(s) { return s[0] / (s[1] * s[1]); },
  right() { if (this.Q.t !== 'c') return this.Q.a; const s = this.stars(), a = this.bright(s[0]), b = this.bright(s[1]); return Math.abs(a - b) < 1e-9 ? 2 : a > b ? 0 : 1; },
  opts() { return this.Q.t === 'c' ? ['가가 더 밝다', '나가 더 밝다', '똑같이 보인다'] : this.Q.o; },
  frac(s) { let n = s[0], m = s[1] * s[1], a = n, b = m; while (b) { const c = a % b; a = b; b = c; } n /= a; m /= a; return m === 1 ? String(n) : n + '/' + m; },
  why() { if (this.Q.t !== 'c') return this.Q.why; const s = this.stars(); return '빛÷(거리×거리): 가 ' + this.frac(s[0]) + ', 나 ' + this.frac(s[1]); },
  answer(i) {
    if (!this.stake) { msg('먼저 확신 1·2·3 가운데 하나를 걸어요.', 'no'); return; }
    const ok = i === this.right(), add = ok ? this.stake : -(this.stake - 1);
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else GW_STAT[this.Q.k]++; }
    this.res = { ok, i }; this.pause = ok ? 2.6 : 4.4;
    msg((ok ? '정답! +' + this.stake + '점 ' : '아쉬워요' + (add ? ' ' + add + '점. ' : '. ')) + this.why(), ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.bet(i))) { this.stake = i + 1; return; }
    for (let i = 0; i < 3; i++) if (hit(this.opt(i))) { this.answer(i); return; }
  },
  scene() {
    const Q = this.Q, r = this.res, P = window.SR1, S2 = window.SR2, t = performance.now() / 1000;
    if (Q.t !== 'c') {
      this.box({ x: 40, y: 64, w: 1020, h: 316 }, 'rgba(10,20,38,.95)', '#ffd60a');
      this.fit(Q.q[0], 550, 170, 980, 44, '#fff', 900); this.fit(Q.q[1], 550, 240, 980, 44, '#fff', 900);
      if (S2 && Q.t === 'd') { S2.lamp(cx, 170, 320); }
      if (r) { this.box({ x: 260, y: 290, w: 690, h: 68 }, 'rgba(5,10,18,.96)', '#7cf29a'); this.fit(Q.why, 605, 336, 660, 34, '#7cf29a', 900); }
      return;
    }
    const s = this.stars(), U = 140, OX = 120, names = ['가', '나'];
    this.box({ x: 40, y: 64, w: 1020, h: 316 }, 'rgba(10,20,38,.85)', '#4d6488');
    this.fit('눈에 더 밝게 보이는 별은?', 550, 112, 700, 38, '#ffd60a', 900);
    for (let d = 1; d <= 4; d++) { cx.strokeStyle = 'rgba(190,210,255,.25)'; cx.lineWidth = 2; cx.setLineDash([5, 8]); cx.beginPath(); cx.moveTo(OX + d * U, 160); cx.lineTo(OX + d * U, 330); cx.stroke(); cx.setLineDash([]); this.fit(d + '칸', OX + d * U, 364, 90, 28, '#cfe0ff', 800); }
    if (P) P.camera(cx, OX, 250, 1, null, '#7cf29a'); this.fit('보는 곳', OX, 332, 130, 26, '#cfe0ff', 800);
    for (let i = 0; i < 2; i++) { const x = OX + s[i][1] * U, y = 182 + i * 112; cx.strokeStyle = i ? 'rgba(159,211,255,.55)' : 'rgba(255,214,10,.55)'; cx.lineWidth = 2.5; cx.setLineDash([8, 8]); cx.beginPath(); cx.moveTo(OX + 34, 250); cx.lineTo(x - 30, y); cx.stroke(); cx.setLineDash([]); this.orb(x, y, names[i]); this.box({ x: x + 36, y: y - 26, w: 132, h: 52 }, 'rgba(5,10,18,.9)', 0); this.fit('빛 ' + s[i][0], x + 102, y + 11, 124, 32, i ? '#9fd3ff' : '#ffd60a', 900); }
    if (r && S2) { this.box({ x: 850, y: 130, w: 200, h: 236 }, 'rgba(2,5,12,.96)', '#8aa4c8'); this.fit('눈에는', 950, 162, 180, 24, '#cfe0ff', 800);
      for (let i = 0; i < 2; i++) { S2.glow(cx, 912, 218 + i * 98, Math.min(4, this.bright(s[i])), t, 46); this.fit(names[i] + ' ' + this.frac(s[i]), 1000, 228 + i * 98, 90, 28, '#fff', 900); } }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.sky();
    const Q = this.Q, r = this.res; if (!Q) { cx.restore(); return; }
    this.scene();
    const o = this.opts(), a = this.right();
    for (let i = 0; i < 3; i++) { const b = this.opt(i), right = r && i === a, wrong = r && i === r.i && !r.ok; this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6'); this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + o[i], b.x + b.w / 2, b.y + 61, b.w - 24, 36, '#fff', 900); }
    this.box({ x: 90, y: 514, w: 920, h: 66 }, 'rgba(5,10,18,.8)', 0);
    this.fit('확신 걸기', 200, 558, 200, 32, '#ffd60a', 900);
    for (let i = 0; i < 3; i++) { const b = this.bet(i), on = this.stake === i + 1; this.box(b, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#8e8e93'); this.fit((i + 1) + ' 걸기', b.x + b.w / 2, b.y + 44, b.w - 12, 30, on ? '#000' : '#fff', 900); }
    this.fit(r ? (r.ok ? '✓ 맞았어요' : '초록 칸이 정답') : this.stake ? '답 고르기' : '확신 먼저!', 955, 556, 136, 26, r && r.ok ? '#7cf29a' : '#fff', 800);
    if (Q.t === 'c') this.fit('「빛」은 별이 내는 빛의 양', 550, 608, 700, 23, 'rgba(255,255,255,.6)', 700);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.glow = function () {
  const S = GW_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '거리와 내는 빛을 함께 잘 생각했어요.' };
  return { dist: { weak: '거리에 따른 빛의 세기', hint: '거리가 2배면 ¼, 3배면 1/9이에요.' }, both: { weak: '거리와 내는 빛 함께 비교하기', hint: '내는 빛을 (거리 × 거리)로 나눠 비교해요.' }, emit: { weak: '내는 빛과 보이는 밝기 구별', hint: '멀어져도 별이 내는 빛의 양은 그대로예요.' } }[top];
};

/* ---------- 별과 우주 3차시 · 수배 중인 별 X (사건 추리: 단서를 적게 열고 맞힐수록 높은 점수) ----------
   핵심 관계: 겉보기 등급 = 눈에 보이는 밝기, 절대 등급 = 10 pc에 놓았을 때의 밝기. 숫자가 작을수록 밝고,
   겉보기 < 절대이면 10 pc보다 가깝고 겉보기 > 절대이면 더 멀다. 1·2·5등급 차 = 약 2.5·6.3·100배.
   단서 하나만으로는 늘 두 별 이상이 남고, 네 단서를 모두 열면 한 별만 남게 문제를 만든다. 별은 가상의 값.
   만든 사람: jaeverse 과학 박재국 */
const WT_STAT = { dist: 0, eye: 0, real: 0, ratio: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="wanted"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="wanted"] .ghud,.gm[data-game="wanted"] .ghud *{font-size:30px!important}.gm[data-game="wanted"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="wanted"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="wanted"] .gnote{font-size:24px}.gm[data-game="wanted"] .gside .small{font-size:23px}' +
    '.gm[data-game="wanted"] .gb{min-height:68px;font-size:26px}.gm[data-game="wanted"].playing .ghow{display:none}' +
    '#sc-game[data-game="wanted"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="wanted"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const WANTED = { gate: true, id: 'wanted', title: '수배 중인 별 X', link: '3차시 겉보기 등급과 절대 등급',
  how: '① 용의 별 네 개의 두 등급을 살펴요. ② 단서 카드를 눌러 열어요. ③ 별 X라고 생각하는 별 카드를 눌러요. 단서를 적게 열고 맞힐수록 점수가 높아요(5 − 연 수). 틀리면 −1점. 첫 두 사건은 연습이에요.',
  note: '별은 가상의 별이에요. 연 단서만으로 한 별을 정할 수 없는데 맞히면 1점이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 10 pc보다 멀다는 단서를 반대로 읽었어요. 다음에는 겉보기 숫자가 절대보다 큰 별을 먼저 찾을래요.',
  KEYS: ['dist', 'eye', 'real', 'ratio'],
  LAB: { dist: '거리', eye: '눈에 보이는 밝기', real: '10 pc에 세우면', ratio: '몇 배일까' },
  TIMES: { 1: '2.5', 2: '6.3', 5: '100' },
  NM: ['가', '나', '다', '라'],
  mt(v) { return (v < 0 ? '−' : '') + Math.abs(v); },
  zone(s) { return s.m < s.M ? 0 : s.m === s.M ? 1 : 2; },
  make() {
    const R = (n) => Math.floor(Math.random() * n);
    for (let tries = 0; tries < 4000; tries++) {
      const S = [], seen = {};
      while (S.length < 4) { const s = { m: R(9) - 2, M: R(10) - 4 }, key = s.m + ',' + s.M; if (!seen[key]) { seen[key] = 1; S.push(s); } }
      const x = R(4), X = S[x], others = [0, 1, 2, 3].filter((i) => i !== x), C = {};
      const set = (f) => [0, 1, 2, 3].filter(f);
      const z = this.zone(X);
      C.dist = { t: [['10 pc보다 가까이 있다', '거리가 10 pc이다', '10 pc보다 멀리 있다'][z]], c: set((i) => this.zone(S[i]) === z) };
      for (const k of ['eye', 'real']) {
        const p = k === 'eye' ? 'm' : 'M', ref = others.filter((i) => S[i][p] !== X[p]); if (!ref.length) break;
        const r = ref[R(ref.length)], br = X[p] < S[r][p];
        C[k] = { t: k === 'eye' ? ['눈에는 별 ' + this.NM[r] + '보다', (br ? '밝게' : '어둡게') + ' 보인다'] : ['10 pc에 세우면', '별 ' + this.NM[r] + '보다 ' + (br ? '밝다' : '어둡다')],
          c: set((i) => i !== r && (br ? S[i][p] < S[r][p] : S[i][p] > S[r][p])) };
      }
      const pairs = [];
      for (const p of ['m', 'M']) for (const r of others) { const d = S[r][p] - X[p]; if (this.TIMES[Math.abs(d)]) pairs.push([p, r, d]); }
      if (!pairs.length || !C.eye || !C.real) continue;
      const [p, r, d] = pairs[R(pairs.length)], n = this.TIMES[Math.abs(d)];
      C.ratio = { t: [(p === 'm' ? '눈에는 별 ' : '10 pc에서 별 ') + this.NM[r] + (d > 0 ? '보다' : ' 밝기의'), d > 0 ? '약 ' + n + '배 밝다' : '약 ' + n + '분의 1이다'], c: set((i) => S[r][p] - S[i][p] === d) };
      if (this.KEYS.some((k) => C[k].c.length < 2)) continue;
      if (this.meet(C, this.KEYS).length !== 1) continue;
      return { S, x, C };
    }
    /* 만약을 위한 고정 문제 */
    const S = [{ m: 1, M: 4 }, { m: 1, M: -3 }, { m: 3, M: 3 }, { m: 3, M: -3 }];
    return { S, x: 1, C: { dist: { t: ['10 pc보다 멀리 있다'], c: [1, 3] }, eye: { t: ['눈에는 별 다보다', '밝게 보인다'], c: [0, 1] }, real: { t: ['10 pc에 세우면', '별 다보다 밝다'], c: [1, 3] }, ratio: { t: ['눈에는 별 다보다', '약 6.3배 밝다'], c: [0, 1] } } };
  },
  meet(C, keys) { return [0, 1, 2, 3].filter((i) => keys.every((k) => C[k].c.indexOf(i) >= 0)); },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, dash) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; if (dash) cx.setLineDash(dash); cx.stroke(); cx.setLineDash([]); } },
  sus(i) { return { x: 30 + i * 264, y: 108, w: 248, h: 162 }; },
  clue(i) { return { x: 30 + (i % 2) * 528, y: 316 + Math.floor(i / 2) * 116, w: 512, h: 106 }; },
  sky() { const P = window.SR1; if (P) cx.drawImage(P.sky(1100, 619, 41, false), 0, 0); else { cx.fillStyle = '#0a1220'; cx.fillRect(0, 0, 1100, 619); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    this.sky(); const P = window.SR1; if (P) { P.star(cx, 130, 130, 13, '#fff2d8'); P.star(cx, 960, 470, 8, '#dbe6ff'); P.star(cx, 930, 110, 5, '#dbe6ff'); }
    this.box({ x: 210, y: 190, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('수배 중인 별 X', 550, 298, 640, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !WANTED._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in WT_STAT) WT_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 단서를 먼저 열어요.' : '단서를 열고 별 X를 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (WANTED._pracDone) return; WANTED._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() { this.round++; this.res = null; this.open = []; this.Q = this.make(); },
  answer(i) {
    if (!this.open.length) { msg('단서를 하나 이상 열어요.', 'no'); return; }
    const Q = this.Q, ok = i === Q.x, sure = this.meet(Q.C, this.open).length === 1, add = ok ? (sure ? 5 - this.open.length : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; }
    let bad = null;
    if (!ok) { bad = this.open.find((k) => Q.C[k].c.indexOf(i) < 0) || this.KEYS.find((k) => Q.C[k].c.indexOf(i) < 0) || null; if (bad && !this.prac) WT_STAT[bad]++; }
    this.res = { ok, i, sure, add, bad }; this.pause = ok ? 2.8 : 5;
    msg(ok ? (sure ? '해결! +' + add + '점' : '맞았지만 근거가 모자랐어요. +1점') : '별 X는 ' + this.NM[Q.x] + '였어요. −1점', ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (hit(this.clue(i))) { const k = this.KEYS[i]; if (this.open.indexOf(k) < 0) { this.open.push(k); msg(''); } return; }
    for (let i = 0; i < 4; i++) if (hit(this.sus(i))) { this.answer(i); return; }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.sky();
    const Q = this.Q, r = this.res; if (!Q) { cx.restore(); return; }
    this.fit('용의 별 가운데 별 X는 누구? (별 카드를 눌러요)', 550, 92, 900, 30, '#ffd60a', 900);
    for (let i = 0; i < 4; i++) {
      const b = this.sus(i), s = Q.S[i], right = r && i === Q.x, wrong = r && i === r.i && !r.ok, mid = b.x + b.w / 2;
      this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6');
      this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + '별 ' + this.NM[i], mid, b.y + 44, b.w - 20, 36, '#fff', 900);
      this.fit('겉보기 ' + this.mt(s.m), mid, b.y + 92, b.w - 20, 34, '#ffd60a', 900);
      this.fit('절대 ' + this.mt(s.M), mid, b.y + 138, b.w - 20, 34, '#9fd3ff', 900);
    }
    this.fit('별 X의 단서', 100, 304, 160, 26, '#cfe0ff', 900);
    this.fit(r ? '' : '지금 맞히면 ' + (this.open.length ? 5 - this.open.length + '점' : '? 점 (단서를 열어요)'), 860, 304, 440, 26, '#cfe0ff', 800);
    for (let i = 0; i < 4; i++) {
      const b = this.clue(i), key = this.KEYS[i], on = this.open.indexOf(key) >= 0 || !!r, mid = b.x + b.w / 2;
      if (!on) { this.box(b, 'rgba(44,44,46,.95)', '#ffd60a', [9, 7]); this.fit(this.LAB[key], mid, b.y + 48, b.w - 30, 36, '#fff', 900); this.fit('눌러서 열기', mid, b.y + 86, b.w - 30, 26, '#ffd60a', 800); continue; }
      const bad = r && r.bad === key, seen = this.open.indexOf(key) >= 0, t = Q.C[key].t;
      this.box(b, bad ? '#5a241f' : 'rgba(10,20,38,.96)', bad ? '#ffb4a8' : seen ? '#ffd60a' : '#4d6488');
      if (t.length === 1) this.fit(t[0], mid, b.y + 66, b.w - 26, 36, seen ? '#fff' : '#a9b4c6', 900);
      else { this.fit(t[0], mid, b.y + 45, b.w - 26, 33, seen ? '#fff' : '#a9b4c6', 900); this.fit(t[1], mid, b.y + 87, b.w - 26, 33, seen ? '#fff' : '#a9b4c6', 900); }
    }
    this.box({ x: 30, y: 552, w: 1040, h: 56 }, 'rgba(5,10,18,.88)', 0);
    let line = '겉보기와 절대 숫자를 비교하면 거리를 알 수 있어요';
    if (r) line = r.ok ? (r.sure ? '✓ 단서 ' + this.open.length + '장으로 별 ' + this.NM[Q.x] + '를 찾았어요' : '연 단서만으로는 ' + this.meet(Q.C, this.open).map((i) => this.NM[i]).join(', ') + ' 모두 가능했어요') : (r.bad ? '별 ' + this.NM[r.i] + '는 빨간 단서에 맞지 않아요' : '✓ 초록 카드가 별 X예요');
    this.fit(line, 550, 590, 1000, 28, r ? (r.ok ? '#7cf29a' : '#ffb4a8') : 'rgba(255,255,255,.7)', 800);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.wanted = function () {
  const S = WT_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '두 등급을 잘 구별해서 읽었어요.' };
  return { dist: { weak: '두 등급으로 거리 비교하기', hint: '겉보기 숫자가 더 작으면 10 pc보다 가까워요.' }, eye: { weak: '겉보기 등급 읽기', hint: '눈에 보이는 밝기는 겉보기 등급, 숫자가 작을수록 밝아요.' }, real: { weak: '절대 등급 읽기', hint: '10 pc에 세웠을 때는 절대 등급을 비교해요.' }, ratio: { weak: '등급 차와 밝기의 배수', hint: '1등급 차 약 2.5배, 2등급 차 약 6.3배, 5등급 차 약 100배예요.' } }[top];
};

/* ---------- 별과 우주 4차시 · 색깔 먹보를 물리쳐라 (반 협동 보스전) ----------
   ▲ 별 견주기 · ● 색과 온도 · ■ 바른 생각, 마지막 한 방 ★ A~D 별 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다. 별에는 색 이름을 함께 쓴다.
   만든 사람: jaeverse 과학 박재국 */
const HG4_STAT = { pair: [0, 0], name: [0, 0], idea: [0, 0], fin: [0, 0] };
const HG4_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const HG4_KIND = ['pair', 'name', 'idea'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const HG4_BANK = {
  pair: [
    ['표면 온도가 더 높은 별은?', '청색 별', '적색 별', '황색 별', '청색 쪽일수록 높아요.'],
    ['표면 온도가 더 낮은 별은?', '적색 별', '백색 별', '청백색 별', '적색 쪽일수록 낮아요.'],
    ['태양(황색)보다 표면 온도가 높은 별은?', '백색 시리우스', '적색 베텔게우스', '주황색 알데바란', '백색은 황색보다 높아요.'],
    ['태양(황색)보다 표면 온도가 낮은 별은?', '주황색 알데바란', '청백색 리겔', '백색 시리우스', '주황색은 황색보다 낮아요.'],
    ['리겔(청백색)과 베텔게우스(적색) 가운데 겉이 더 뜨거운 별은?', '리겔', '베텔게우스', '둘이 같다', '청백색이 적색보다 높아요.'],
    ['황백색 별과 청백색 별 가운데 온도가 높은 것은?', '청백색 별', '황백색 별', '둘이 같다', '청백색이 더 높아요.']],
  name: [
    ['표면 온도가 아주 높은 별의 색은?', '청색', '적색', '주황색', '아주 뜨거우면 청색이에요.'],
    ['표면 온도가 낮은 별의 색은?', '적색', '청색', '백색', '낮으면 적색 쪽이에요.'],
    ['표면 온도가 약 5,500 ℃인 태양의 색 이름은?', '황색', '청색', '적색', '태양은 황색 별이에요.'],
    ['온도가 낮은 것부터 바른 순서는?', '적색 · 황색 · 백색', '백색 · 황색 · 적색', '황색 · 적색 · 백색', '적색이 가장 낮아요.'],
    ['적색과 백색 사이의 온도에 알맞은 색은?', '황색', '청색', '청백색', '적색 다음 주황색, 황색이에요.'],
    ['달군 쇠가 더 뜨거워지면?', '붉은색에서 노란색 쪽으로', '노란색에서 붉은색 쪽으로', '색은 그대로', '온도가 높아지면 색이 바뀌어요.']],
  idea: [
    ['별의 색이 서로 다른 가장 큰 까닭은?', '표면 온도가 달라서', '거리가 달라서', '보는 시각이 달라서', '색은 표면 온도와 관계있어요.'],
    ['별의 색으로 비교할 수 있는 것은?', '표면 온도', '별까지의 거리', '연주 시차', '색은 온도를 알려 줘요.'],
    ['파란색 별에 대해 옳은 것은?', '겉이 아주 뜨겁다', '얼음처럼 차갑다', '언제나 가장 가깝다', '느낌과 반대예요.'],
    ['붉은색 별에 대해 옳은 것은?', '별 가운데 표면 온도가 낮은 편이다', '별 가운데 가장 뜨겁다', '빛을 내지 않는다', '낮아도 수천 ℃예요.'],
    ['밝게 보이는 적색 별과 어두운 청색 별, 겉이 더 뜨거운 것은?', '청색 별', '적색 별', '밝기만으로 정한다', '온도는 색으로 비교해요.'],
    ['색이 온도로 정해지지 않는 것은?', '햇빛을 반사하는 행성', '달군 쇠', '스스로 빛나는 별', '행성은 반사한 색이에요.']],
  fin: [
    ['A~D 가운데 표면 온도가 가장 높은 별은?', 'C', '', '', '청색 별이에요.'],
    ['A~D 가운데 표면 온도가 가장 낮은 별은?', 'B', '', '', '적색 별이에요.'],
    ['A~D 가운데 태양과 색 이름이 같은 별은?', 'A', '', '', '태양은 황색이에요.'],
    ['A~D 가운데 두 번째로 온도가 높은 별은?', 'D', '', '', '청색 다음이 백색이에요.']]
};
/* A 황색 · B 적색 · C 청색 · D 백색 */
const HG4_STARS = [['A', '황색', '#ffd93b'], ['B', '적색', '#ff5a3c'], ['C', '청색', '#5b93ff'], ['D', '백색', '#ffffff']];
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="hungry"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="hungry"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const HUNGRY = { gate: true, id: 'hungry', n: 4, title: '색깔 먹보를 물리쳐라', link: '4차시 별의 색이 알려 주는 것',
  how: '반 전체가 별빛의 색을 삼키는 먹보와 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 파란색 별이 차갑다고 골랐어요. 별은 청색 쪽일수록 표면 온도가 높아요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !HUNGRY._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !HUNGRY._hooked) { HUNGRY._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== HUNGRY._lastHp) { HUNGRY._lastHp = h; HUNGRY._fresh = true; } }); }
    HUNGRY._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (HUNGRY._fresh) { HUNGRY._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 색깔 먹보를 물리쳤어요!' : '색깔 먹보 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (HUNGRY._pracDone) return; HUNGRY._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : HG4_KIND[(this.team + this.qn) % 3], bank = HG4_BANK[kind];
    let i = (this.seed + this.round * 7 + this.team * 2 + Math.floor(this.qn / 3) + (kind === 'fin' ? this.qn : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i];
    if (kind === 'fin') { this.q = { kind, q: a[0], right: a[1], opts: ['A', 'B', 'C', 'D'], ans: 'ABCD'.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1; return; }
    const opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return this.q && this.q.kind === 'fin' ? { x: 520 + (i % 2) * 280, y: 300 + Math.floor(i / 2) * 140, w: 260, h: 118 } : { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = HG4_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('색깔 먹보를 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    const g = cx.createRadialGradient(-14, -18, 4, 0, 0, 60); g.addColorStop(0, '#9aa3b5'); g.addColorStop(1, '#3a4054'); cx.fillStyle = g;
    cx.beginPath(); cx.moveTo(-50, 40); cx.bezierCurveTo(-66, -20, -36, -50, -26, -44); cx.lineTo(-30, -62); cx.lineTo(-10, -48); cx.bezierCurveTo(6, -54, 24, -48, 30, -40); cx.lineTo(46, -58); cx.lineTo(44, -30); cx.bezierCurveTo(62, -6, 62, 24, 46, 40); cx.quadraticCurveTo(34, 30, 22, 44); cx.quadraticCurveTo(8, 32, -4, 46); cx.quadraticCurveTo(-18, 32, -30, 46); cx.quadraticCurveTo(-40, 32, -50, 40); cx.fill();
    cx.fillStyle = '#fff'; [-18, 16].forEach((a) => { cx.beginPath(); cx.ellipse(a, -18, 11, 9, 0, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-15, 13].forEach((a) => { cx.beginPath(); cx.arc(a, -16, 5, 0, 6.2832); cx.fill(); });
    cx.beginPath(); cx.ellipse(0, 12, 26, 9 + Math.abs(Math.sin(t * 5)) * 7, 0, 0, 6.2832); cx.fill();
    cx.fillStyle = '#fff'; [-16, -4, 8, 20].forEach((a) => { cx.beginPath(); cx.moveTo(a - 6, 5); cx.lineTo(a, 14); cx.lineTo(a + 2, 5); cx.fill(); }); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; HG4_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '색깔 먹보를 물리쳤어요!' : '색깔 먹보' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; HG4_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { HG4_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    if (q.kind === 'fin') {
      HG4_STARS.forEach((v, i) => { const x = 130 + (i % 2) * 230, y = 345 + Math.floor(i / 2) * 150;
        const gr = cx.createRadialGradient(x, y, 0, x, y, 78); gr.addColorStop(0, v[2]); gr.addColorStop(.38, v[2]); gr.addColorStop(.4, 'rgba(255,255,255,.16)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = gr; cx.fillRect(x - 80, y - 80, 160, 160);
        text(v[0], x, y + 13, '#111', 38, 'center'); text(v[1], x, y + 66, '#fff', 32, 'center'); });
    }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; HG4_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : ''), bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.hungry = function () {
  const nm = { pair: '두 별의 온도 비교하기', name: '색과 온도 순서', idea: '색으로 알 수 있는 것', fin: '네 별 비교하기' },
    tip = { pair: '적색 → 주황색 → 황색 → 황백색 → 백색 → 청백색 → 청색 순으로 높아요.', name: '낮으면 적색, 높으면 청색이에요.', idea: '색은 표면 온도를 알려 주고, 거리나 밝기는 알려 주지 않아요.', fin: '색 이름을 읽고 순서에 놓아 봐요.' };
  let worst = null, wr = 0; Object.keys(HG4_STAT).forEach((k) => { const s = HG4_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '별의 색과 온도를 잘 지켜냈어요.' };
};

/* ---------- 별과 우주 5차시 · 우리은하 길 찾기 (손맛 조준: 꾹 눌러 탐사선을 보내거나 화살표를 돌리고 알맞은 곳에서 손을 뗌) ----------
   핵심 관계: 태양계의 자리(중심에서 약 8,500 pc), 지름 약 30,000 pc, 보는 방향에 따라 달라지는 은하수.
   첫 번에 딱 맞으면 3점, 가까우면 2점, 빗나가면 한 번 더 해서 1점. 60초, 연습 2문제.
   맞는 자리는 손을 뗀 뒤에만 나옴. 그림은 sr5-core.js(SR5) */
const GA_STAT = { dist: 0, dir: 0, side: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="gaim"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="gaim"] .ghud,.gm[data-game="gaim"] .ghud *{font-size:30px!important}.gm[data-game="gaim"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="gaim"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="gaim"] .gnote{font-size:24px}.gm[data-game="gaim"] .gside .small{font-size:23px}' +
    '.gm[data-game="gaim"] .gb{min-height:68px;font-size:26px}.gm[data-game="gaim"].playing .ghow{display:none}' +
    '#sc-game[data-game="gaim"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="gaim"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const GAIM = { gate: true, id: 'gaim', title: '우리은하 길 찾기', link: '5차시 태양계가 있는 우리은하',
  how: '문제를 읽고 아래의 큰 단추를 꾹 눌러요. 탐사선이 나아가거나 화살표가 돌아가요. 알맞은 곳에서 손을 떼요. 딱 맞으면 3점, 가까우면 2점, 두 번째는 1점이에요.',
  note: '우리은하 그림은 모형이에요. 밖에서 찍은 사진은 없어요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 지름 30,000 pc를 중심에서의 거리로 착각했어요. 다음에는 가장자리까지는 그 절반이라고 먼저 생각할래요.',
  /* m: 'r' 중심에서 거리(kpc) · 'a' 위에서 본 방향(0 = 중심 쪽) · 's' 옆에서 본 방향(90 = 위·아래) */
  Q: [
    { m: 'r', t: 8.5, k: 'dist', a: '태양계가 있는 거리까지', why: '중심에서 약 8,500 pc예요.' },
    { m: 'r', t: 15, k: 'dist', a: '원반의 가장자리까지', why: '지름 30,000 pc의 절반, 약 15,000 pc예요.' },
    { m: 'r', t: 4.25, k: 'dist', a: '중심과 태양계의 한가운데까지', why: '8,500 pc의 절반, 약 4,250 pc예요.' },
    { m: 'a', t: [0], k: 'dir', a: '은하수가 가장 넓고 밝은 쪽', why: '은하 중심 쪽이에요.' },
    { m: 'a', t: [180], k: 'dir', a: '은하수가 가장 흐린 쪽', why: '중심의 반대쪽이에요.' },
    { m: 'a', t: [0], k: 'dir', a: '여름 밤 궁수자리 쪽', why: '궁수자리는 은하 중심 쪽에 있어요.' },
    { m: 'a', t: [180], k: 'dir', a: '겨울 밤 은하수 쪽', why: '겨울 밤에는 중심의 반대쪽을 봐요.' },
    { m: 's', t: [90, 270], k: 'side', a: '별이 가장 적게 보이는 쪽', why: '원반의 위나 아래 쪽이에요.' },
    { m: 's', t: [0, 180], k: 'side', a: '별이 겹쳐 띠로 보이는 쪽', why: '원반을 따라 보는 쪽이에요.' }
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); } },
  line(x1, y1, x2, y2, col, w, dash) { cx.strokeStyle = col; cx.lineWidth = w || 3; cx.setLineDash(dash || []); cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke(); cx.setLineDash([]); },
  dot(x, y, r, col) { cx.fillStyle = col; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill(); },
  CX: 330, CY: 312, U: 18, BTN: { x: 690, y: 400, w: 380, h: 150 },
  sky() { const P = window.SR1; if (P) cx.drawImage(P.sky(1100, 619, 89, false), 0, 0); else { cx.fillStyle = '#0a1220'; cx.fillRect(0, 0, 1100, 619); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    this.sky(); if (window.SR5) window.SR5.galaxy(cx, 550, 310, 30, 1.15, .4);
    this.box({ x: 210, y: 190, w: 680, h: 240 }, 'rgba(6,10,16,.93)', '#ffd60a'); this.fit('우리은하 길 찾기', 550, 298, 640, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !GAIM._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in GA_STAT) GA_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 큰 단추를 꾹 눌렀다 떼요.' : '꾹 눌렀다가 알맞은 곳에서 떼요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.hold) { const h = Math.min(.05, dt); if (this.Q.m === 'r') { this.v += h * 4.2 * this.dirR; if (this.v >= 17) { this.v = 17; this.dirR = -1; } if (this.v <= 0) { this.v = 0; this.dirR = 1; } } else this.v = (this.v + h * 80) % 360; }
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.res.retry) { this.res = null; this.v = this.start0; this.dirR = 1; msg('한 번 더! (맞히면 1점)'); } else { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.hold = false; this.draw(); msg(''); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (GAIM._pracDone) return; GAIM._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.hold = false; this.tries = 0;
    if (this.prac) { this.Qi = this.round === 1 ? 0 : 3; }
    else {
      if (!this.bag.length) { this.bag = this.Q_.map((_, i) => i); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } }
      this.Qi = this.bag.pop();
    }
    this.Q = this.Q_[this.Qi];
    /* 방향 문제: 처음 화살표는 정답에서 45° 넘게 떨어진 곳에서 */
    this.v = this.Q.m === 'r' ? 0 : (this.Q.t[0] + 100 + Math.random() * 60) % 360; this.start0 = this.v; this.dirR = 1;
  },
  err() { const Q = this.Q; if (Q.m === 'r') return Math.abs(this.v - Q.t); return Math.min(...Q.t.map((t) => { const d = Math.abs(this.v - t) % 360; return Math.min(d, 360 - d); })); },
  release() {
    if (!this.hold) return; this.hold = false; this.tries++;
    const e = this.err(), r = this.Q.m === 'r', exact = e <= (r ? 1 : 12), near = e <= (r ? 2.2 : 30);
    const add = this.tries === 1 ? (exact ? 3 : near ? 2 : 0) : (near ? 1 : 0);
    if (!add && this.tries === 1) { this.res = { retry: true }; this.pause = 1.4; msg(r ? (this.v < this.Q.t ? '아직 모자라요.' : '지나쳤어요.') : '방향이 달라요. 우리가 어디서 보는지 생각해요.', 'no'); if (!this.prac) GA_STAT[this.Q.k]++; return; }
    if (!this.prac) { this.score += add; if (add) this.hit++; else GA_STAT[this.Q.k]++; }
    this.res = { add }; this.pause = add === 3 ? 2 : 3.4;
    msg((add ? '좋아요! +' + add + '점. ' : '아쉬워요. ') + this.Q.why, add ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), b = this.BTN;
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) this.hold = true;
  },
  up() { this.release(); },
  polar(cxx, cyy, r, deg) { /* 0 = 위(중심 쪽, 위에서 본 지도) */ const a = deg * Math.PI / 180; return [cxx + Math.sin(a) * r, cyy - Math.cos(a) * r]; },
  scene() {
    const Q = this.Q, r = this.res && !this.res.retry, P5 = window.SR5, U = this.U, X = this.CX, Y = this.CY;
    if (Q.m === 's') {
      if (P5) P5.galaxy(cx, X, Y, U, Math.PI / 2, 0);
      const sx = X + 8.5 * U; /* 0° = 중심 쪽(왼쪽), 90° = 위 */
      const vec = (deg, L) => [sx - Math.cos(deg * Math.PI / 180) * L, Y - Math.sin(deg * Math.PI / 180) * L];
      if (r) Q.t.forEach((t) => { const q = vec(t, 150); this.line(sx, Y, q[0], q[1], '#7cf29a', 12); });
      const q = vec(this.v, 160); arrow(sx, Y, q[0], q[1], '#ffd60a', 7); this.dot(sx, Y, 11, '#ffd60a');
      this.box({ x: sx - 62, y: Y + 62, w: 124, h: 42 }, 'rgba(5,10,18,.9)', 0); this.fit('태양계', sx, Y + 92, 116, 28, '#ffd60a', 900);
      this.fit('옆에서 본 모형', 140, 92, 250, 26, '#cfe0ff', 800);
    } else {
      if (P5) P5.top(cx, X, Y, U);
      this.dot(X, Y, 8, '#ff9f1c'); this.box({ x: X - 44, y: Y - 56, w: 88, h: 40 }, 'rgba(5,10,18,.85)', 0); this.fit('중심', X, Y - 27, 80, 27, '#fff', 900);
      if (Q.m === 'r') {
        this.line(X, Y, X, Y + 17 * U, 'rgba(255,255,255,.4)', 2, [6, 7]);
        if (r) { cx.strokeStyle = '#7cf29a'; cx.lineWidth = 6; cx.setLineDash([12, 9]); cx.beginPath(); cx.arc(X, Y, Q.t * U, 0, 7); cx.stroke(); cx.setLineDash([]); }
        const y = Y + this.v * U; this.line(X, Y, X, y, '#ffd60a', 5); this.dot(X, y, 13, '#ffd60a'); this.dot(X, y, 5, '#14203a');
      } else {
        const sy = Y + 8.5 * U;
        if (r) { const q = this.polar(X, sy, 130, Q.t[0]); this.line(X, sy, q[0], q[1], '#7cf29a', 14); }
        const q = this.polar(X, sy, 130, this.v); arrow(X, sy, q[0], q[1], '#ffd60a', 7); this.dot(X, sy, 11, '#ffd60a');
        this.box({ x: X + 22, y: sy - 4, w: 114, h: 40 }, 'rgba(5,10,18,.9)', 0); this.fit('태양계', X + 79, sy + 25, 106, 27, '#ffd60a', 900);
      }
      this.fit('위에서 본 모형', 130, 92, 220, 26, '#cfe0ff', 800);
    }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.sky();
    const Q = this.Q; if (!Q) { cx.restore(); return; }
    this.scene();
    this.box({ x: 660, y: 70, w: 420, h: 300 }, 'rgba(8,16,32,.96)', '#ffd60a');
    this.fit(Q.m === 'r' ? '탐사선을 보내요' : '화살표를 돌려요', 870, 120, 390, 28, '#cfe0ff', 800);
    this.fit(Q.a, 870, 196, 392, 38, '#fff', 900);
    this.fit(Q.m === 'r' ? '지름: 약 30,000 pc' : '태양계에서 보는 방향', 870, 262, 390, 28, '#9fd3ff', 800);
    if (this.res && !this.res.retry) this.fit(Q.why, 870, 332, 396, 28, '#7cf29a', 900);
    else this.fit(this.tries ? '두 번째 도전 (1점)' : '딱 맞으면 3점', 870, 332, 390, 26, '#ffd60a', 800);
    const b = this.BTN; this.box(b, this.res ? '#2a3340' : this.hold ? '#ffd60a' : '#0a66c2', '#cfe0ff');
    this.fit(Q.m === 'r' ? '꾹 눌러 보내기' : '꾹 눌러 돌리기', b.x + b.w / 2, b.y + 70, b.w - 30, 40, this.hold ? '#000' : '#fff', 900);
    this.fit('손을 떼면 멈춰요', b.x + b.w / 2, b.y + 118, b.w - 30, 26, this.hold ? '#000' : '#cfe0ff', 800);
    cx.restore();
  }
};
GAIM.Q_ = GAIM.Q; GAIM.Q = null;
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.gaim = function () {
  const S = GA_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '거리와 방향을 정확히 조준했어요.' };
  return { dist: { weak: '우리은하의 크기와 태양계의 거리', hint: '지름은 약 30,000 pc, 태양계는 중심에서 약 8,500 pc예요.' }, dir: { weak: '태양계에서 본 은하수의 방향', hint: '중심 쪽이 넓고 밝고, 반대쪽이 흐려요.' }, side: { weak: '원반을 옆에서 본 모습', hint: '원반을 따라 보면 띠, 위·아래를 보면 별이 적어요.' } }[top];
};

/* ---------- 별과 우주 6차시 · 구름·별 무리 정체 수사대 (사건 추리: 단서를 적게 열고 맞힐수록 높은 점수) ----------
   핵심 관계: 빛이 보이는 까닭(스스로·튕김·가림)과 모여 있는 모습으로 성운 3가지·성단 2가지를 가른다.
   단서 하나로는 늘 두 가지 이상이 남고, 네 단서를 모두 열면 하나만 남게 문제를 만든다.
   만든 사람: jaeverse 과학 박재국 */
const NB_STAT = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="neb"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="neb"] .ghud,.gm[data-game="neb"] .ghud *{font-size:30px!important}.gm[data-game="neb"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="neb"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="neb"] .gnote{font-size:24px}.gm[data-game="neb"] .gside .small{font-size:23px}' +
    '.gm[data-game="neb"] .gb{min-height:68px;font-size:26px}.gm[data-game="neb"].playing .ghow{display:none}' +
    '#sc-game[data-game="neb"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="neb"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const NEB = { gate: true, id: 'neb', title: '구름·별 무리 정체 수사대', link: '6차시 성운과 성단',
  how: '① 단서 카드를 눌러 열어요. ② 정체라고 생각하는 카드를 눌러요. 단서를 적게 열고 맞힐수록 점수가 높아요(5 − 연 수). 틀리면 −1점. 첫 두 사건은 연습이에요.',
  note: '연 단서만으로 하나를 정할 수 없는데 맞히면 1점이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 밝게 보인다는 단서만 보고 방출 성운을 골랐어요. 다음에는 스스로 빛나는지까지 확인할래요.',
  NM: [['방출', '성운'], ['반사', '성운'], ['암흑', '성운'], ['산개', '성단'], ['구상', '성단']],
  /* [첫 줄, 둘째 줄, 해당하는 것(0 방출 1 반사 2 암흑 3 산개 4 구상)] */
  CLUES: [
    ['뿌연 구름처럼', '밝게 보여요', [0, 1]],
    ['구름 모양으로', '퍼져 보여요', [0, 1, 2]],
    ['곁의 별 덕분에', '밝게 보여요', [0, 1]],
    ['기체와 티끌 같은', '성간 물질이에요', [0, 1, 2]],
    ['스스로 빛을', '내지는 않아요', [1, 2]],
    ['티끌이 별빛의', '길을 바꾸거나 막아요', [1, 2]],
    ['붉은빛이', '눈에 띄기도 해요', [0, 4]],
    ['자외선을 많이 내는', '별이 있기도 해요', [0, 3]],
    ['푸른빛이', '눈에 띄어요', [1, 3]],
    ['주로 우리은하의', '나선팔에 있어요', [0, 1, 2, 3]],
    ['곁에서 비춰 주는 빛이', '없어도 알아볼 수 있어요', [2, 3, 4]],
    ['별 하나하나가', '모여 있어요', [3, 4]],
    ['별이 수만 개', '모인 것도 있어요', [3, 4]]
  ],
  meet(C, open) { return [0, 1, 2, 3, 4].filter((i) => open.every((k) => C[k][2].indexOf(i) >= 0)); },
  make(prev) {
    let x; do { x = Math.floor(Math.random() * 5); } while (x === prev);
    const pool = this.CLUES.filter((c) => c[2].indexOf(x) >= 0);
    for (let n = 0; n < 4000; n++) {
      const C = pool.slice().sort(() => Math.random() - .5).slice(0, 4);
      if (C.length === 4 && this.meet(C, [0, 1, 2, 3]).length === 1) return { x, C };
    }
    return { x: 0, C: [this.CLUES[0], this.CLUES[6], this.CLUES[7], this.CLUES[3]] };
  },
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line, dash) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; if (dash) cx.setLineDash(dash); cx.stroke(); cx.setLineDash([]); } },
  clue(i) { return { x: 30 + (i % 2) * 528, y: 76 + Math.floor(i / 2) * 134, w: 512, h: 122 }; },
  sus(i) { return { x: 30 + i * 211, y: 382, w: 196, h: 158 }; },
  sky() { const P = window.SR1; if (P) cx.drawImage(P.sky(1100, 619, 47, false), 0, 0); else { cx.fillStyle = '#0a1220'; cx.fillRect(0, 0, 1100, 619); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    this.sky();
    this.box({ x: 170, y: 190, w: 760, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('정체 수사대', 550, 298, 700, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 700, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !NEB._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in NB_STAT) NB_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.Q = null;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 단서를 먼저 열어요.' : '단서를 열고 정체를 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (NEB._pracDone) return; NEB._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() { this.round++; this.res = null; this.open = []; this.Q = this.make(this.Q ? this.Q.x : -1); },
  name(i) { return this.NM[i][0] + ' ' + this.NM[i][1]; },
  answer(i) {
    if (!this.open.length) { msg('단서를 하나 이상 열어요.', 'no'); return; }
    const Q = this.Q, ok = i === Q.x, sure = this.meet(Q.C, this.open).length === 1, add = ok ? (sure ? 5 - this.open.length : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else NB_STAT[Q.x]++; }
    const bad = ok ? -1 : [...this.open, 0, 1, 2, 3].find((k) => Q.C[k][2].indexOf(i) < 0);
    this.res = { ok, i, sure, add, bad }; this.pause = ok ? 2.8 : 5;
    msg(ok ? (sure ? '해결! +' + add + '점' : '맞았지만 근거가 모자랐어요. +1점') : '정체는 ' + this.name(Q.x) + '. −1점', ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (hit(this.clue(i))) { if (this.open.indexOf(i) < 0) { this.open.push(i); msg(''); } return; }
    for (let i = 0; i < 5; i++) if (hit(this.sus(i))) { this.answer(i); return; }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.sky();
    const Q = this.Q, r = this.res; if (!Q) { cx.restore(); return; }
    for (let i = 0; i < 4; i++) {
      const b = this.clue(i), on = this.open.indexOf(i) >= 0 || !!r, mid = b.x + b.w / 2;
      if (!on) { this.box(b, 'rgba(44,44,46,.95)', '#ffd60a', [9, 7]); this.fit('단서 ' + (i + 1), mid, b.y + 56, b.w - 30, 38, '#fff', 900); this.fit('눌러서 열기', mid, b.y + 100, b.w - 30, 28, '#ffd60a', 800); continue; }
      const bad = r && r.bad === i, seen = this.open.indexOf(i) >= 0, t = Q.C[i];
      this.box(b, bad ? '#5a241f' : 'rgba(10,20,38,.96)', bad ? '#ffb4a8' : seen ? '#ffd60a' : '#4d6488');
      this.fit(t[0], mid, b.y + 52, b.w - 26, 36, seen ? '#fff' : '#a9b4c6', 900); this.fit(t[1], mid, b.y + 98, b.w - 26, 36, seen ? '#fff' : '#a9b4c6', 900);
    }
    this.fit(r ? '정체는?' : '정체를 골라요 · 지금 맞히면 ' + (this.open.length ? 5 - this.open.length + '점' : '? 점 (단서를 열어요)'), 550, 364, 1000, 28, '#ffd60a', 900);
    for (let i = 0; i < 5; i++) {
      const b = this.sus(i), right = r && i === Q.x, wrong = r && i === r.i && !r.ok, mid = b.x + b.w / 2;
      this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#1c2d45', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#9fb6d6');
      this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + this.NM[i][0], mid, b.y + 72, b.w - 20, 46, '#fff', 900);
      this.fit(this.NM[i][1], mid, b.y + 124, b.w - 20, 40, i < 3 ? '#ffb4c0' : '#ffd60a', 900);
    }
    this.box({ x: 30, y: 552, w: 1040, h: 56 }, 'rgba(5,10,18,.88)', 0);
    let line = '빛이 보이는 까닭과 모여 있는 모습을 떠올려요';
    if (r) line = r.ok ? (r.sure ? '✓ 단서 ' + this.open.length + '장으로 ' + this.name(Q.x) + '을 찾았어요' : '연 단서만으로는 ' + this.meet(Q.C, this.open).map((i) => this.NM[i][0]).join(', ') + ' 모두 가능했어요') : this.name(r.i) + '은 빨간 단서에 맞지 않아요';
    this.fit(line, 550, 590, 1000, 28, r ? (r.ok ? '#7cf29a' : '#ffb4a8') : 'rgba(255,255,255,.7)', 800);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.neb = function () {
  const S = NB_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '성운과 성단을 잘 구별했어요.' };
  return { 0: { weak: '방출 성운', hint: '뜨거운 별의 빛을 받아 기체가 스스로 빛을 내요.' }, 1: { weak: '반사 성운', hint: '스스로 빛나지 않고 곁의 별빛을 반사해요.' }, 2: { weak: '암흑 성운', hint: '뒤에서 오는 별빛을 가로막아 어둡게 보여요.' }, 3: { weak: '산개 성단', hint: '수십~수만 개의 별이 엉성하게 모여 있고 나선팔에 많아요.' }, 4: { weak: '구상 성단', hint: '수만~수십만 개의 별이 공 모양으로 빽빽해요.' } }[top];
};

/* ---------- 별과 우주 7차시 · 은하 거리 예보관 (확신 1·2·3을 걸고 내다봄. 맞히면 +건 수, 틀리면 −(건 수 − 1)) ----------
   핵심 관계: 팽창하면 모든 먼 은하 사이가 멀어지고 멀던 것일수록 많이, 특별한 중심 없음, 모형에서 우주는 표면. 60초, 연습 2문제.
   그림은 sr1-core.js(SR1) · sr7-core.js(SR7). 그림에는 답 단서를 그리지 않음 */
const EX_STAT = { model: 0, dist: 0, center: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="expand"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="expand"] .ghud,.gm[data-game="expand"] .ghud *{font-size:30px!important}.gm[data-game="expand"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="expand"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="expand"] .gnote{font-size:24px}.gm[data-game="expand"] .gside .small{font-size:23px}' +
    '.gm[data-game="expand"] .gb{min-height:68px;font-size:26px}.gm[data-game="expand"].playing .ghow{display:none}' +
    '#sc-game[data-game="expand"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="expand"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const EXPAND = { gate: true, id: 'expand', title: '은하 거리 예보관', link: '7차시 팽창하는 우주',
  how: '① 상황을 읽어요. ② 확신 1·2·3 가운데 하나를 걸어요. ③ 답을 골라요. 맞히면 건 만큼 얻고, 틀리면 (건 수 − 1)점을 잃어요. 첫 두 문제는 연습이에요.',
  note: '풍선과 은하는 크게 줄인 모형이에요. 60초 점수가 기록돼요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 다른 딱지에서 보면 가까워진다고 골랐어요. 다음에는 어느 딱지를 기준으로 재도 거리가 늘어난 기록을 떠올릴래요.',
  /* p: 'b' 풍선 그림, 'g' 은하 그림. k: 약한 유형 */
  POOL: [
    { p: 'b', q: ['풍선을 더 크게 불면', '딱지 A와 B 사이의 거리는?'], o: ['멀어진다', '그대로다', '가까워진다'], a: 0, why: '표면이 늘어나 딱지 사이가 멀어져요.', k: 'dist' },
    { p: 'b', q: ['A–B는 2 cm, A–C는 6 cm.', 'A–B가 4 cm가 되게 불면, 더 많이 늘어난 것은?'], o: ['A–B', 'A–C', '똑같다'], a: 1, why: '모두 2배: A–B +2 cm, A–C +6 cm예요.', k: 'dist' },
    { p: 'b', q: ['풍선을 부는 동안', 'B 딱지에서 본 A 딱지는?'], o: ['다가온다', '그대로다', '멀어진다'], a: 2, why: '어느 딱지에서 보아도 멀어져요.', k: 'center' },
    { p: 'b', q: ['풍선 모형에서', '우주에 해당하는 것은?'], o: ['속 공기', '풍선의 표면', '풍선 바깥'], a: 1, why: '우주는 풍선의 표면이에요.', k: 'model' },
    { p: 'b', q: ['이 모형에서 풍선을 불 때', '은하인 붙임딱지의 크기는?'], o: ['커진다', '작아진다', '그대로다'], a: 2, why: '은하 자체는 커지지 않아요.', k: 'model' },
    { p: 'g', q: ['팽창해 온 우주의 옛날,', '먼 은하 사이의 거리는 지금보다?'], o: ['가까웠다', '멀었다', '같았다'], a: 0, why: '시간을 거꾸로 돌리면 가까워져요.', k: 'dist' },
    { p: 'g', q: ['같은 시간 동안 거리가', '대체로 더 많이 늘어나는 은하는?'], o: ['가까운 은하', '먼 은하', '모두 같다'], a: 1, why: '먼 은하일수록 더 빨리 멀어져요.', k: 'dist' },
    { p: 'g', q: ['팽창하는 우주의', '특별한 중심은?'], o: ['우리은하', '태양', '없다'], a: 2, why: '어디서 보아도 비슷해요. 중심이 없어요.', k: 'center' },
    { p: 'g', q: ['아주 먼 은하에서 관측하면', '우리은하는 어떻게 보일까?'], o: ['멀어진다', '다가온다', '제자리다'], a: 0, why: '그곳에서 보아도 서로 멀어져요.', k: 'center' },
    { p: 'g', q: ['중력으로 묶여 있는', '우리은하와 안드로메다은하 사이는?'], o: ['멀어지고 있다', '가까워지고 있다', '늘 그대로다'], a: 1, why: '가까이 묶인 은하는 예외예요. 다가오고 있어요.', k: 'model' },
    { p: 'g', q: ['우주가 팽창할 때', '지구와 태양 사이의 거리는?'], o: ['팽창 때문에 빠르게 는다', '팽창 때문에 준다', '팽창으로 늘지 않는다'], a: 2, why: '중력으로 묶인 태양계는 팽창으로 커지지 않아요.', k: 'model' }
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); if (line !== 0) { cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); } },
  opt(i) { return { x: 40 + i * 346, y: 398, w: 328, h: 96 }; },
  bet(i) { return { x: 315 + i * 188, y: 514, w: 170, h: 66 }; },
  sky() { const P = window.SR1; if (P) cx.drawImage(P.sky(1100, 619, 47, false), 0, 0); else { cx.fillStyle = '#0a1220'; cx.fillRect(0, 0, 1100, 619); } },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    this.sky(); const Q = window.SR7; if (Q) { Q.galaxy(cx, 130, 130, 80, 0); Q.galaxy(cx, 970, 480, 70, 1); Q.galaxy(cx, 950, 110, 40, 3); }
    this.box({ x: 210, y: 190, w: 680, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('은하 거리 예보관', 550, 298, 640, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 620, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !EXPAND._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in EX_STAT) EX_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신을 먼저 걸어요.' : '확신을 먼저 걸고 답을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (EXPAND._pracDone) return; EXPAND._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.stake = 0;
    if (this.prac) { this.Q = this.POOL[this.round === 1 ? 0 : 3]; return; }
    if (!this.bag.length) { this.bag = this.POOL.slice(); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } }
    this.Q = this.bag.pop();
  },
  answer(i) {
    if (!this.stake) { msg('먼저 확신 1·2·3 가운데 하나를 걸어요.', 'no'); return; }
    const ok = i === this.Q.a, add = ok ? this.stake : -(this.stake - 1);
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else EX_STAT[this.Q.k]++; }
    this.res = { ok, i }; this.pause = ok ? 2 : 3.2;
    msg(ok ? '맞았어요! +' + this.stake + '점' : '아쉬워요. ' + (this.stake > 1 ? '−' + (this.stake - 1) + '점' : '점수는 그대로'), ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), inside = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) { if (inside(this.bet(i))) { this.stake = i + 1; msg(''); return; } if (inside(this.opt(i))) { this.answer(i); return; } }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    this.sky();
    const S = window.SR7; if (!this.Q || !S) { cx.restore(); return; }
    const r = this.res, q = this.Q;
    if (q.p === 'b') S.balloon(cx, 550, 160, 92, 17, -1); else { S.galaxy(cx, 340, 150, 74, 0); S.galaxy(cx, 540, 185, 56, 2); S.galaxy(cx, 760, 130, 84, 1); }
    this.box({ x: 60, y: 272, w: 980, h: 112 }, 'rgba(10,18,32,.96)', '#ffd60a');
    this.fit(q.q[0], 550, 318, 950, 36, '#fff', 900); this.fit(q.q[1], 550, 365, 950, 36, '#fff', 900);
    for (let i = 0; i < 3; i++) {
      const b = this.opt(i); let fill = '#1f3149', line = '#8ea6c4';
      if (r && i === q.a) { fill = '#1f7a3a'; line = '#7cf29a'; } else if (r && i === r.i) { fill = '#8a2b2b'; line = '#ffb4a8'; }
      this.box(b, fill, line); this.fit((r && i === q.a ? '○ ' : r && i === r.i ? '✕ ' : '') + q.o[i], b.x + b.w / 2, b.y + 60, b.w - 20, 36, '#fff', 900);
    }
    if (r) { this.box({ x: 60, y: 508, w: 980, h: 80 }, 'rgba(5,10,18,.95)', r.ok ? '#7cf29a' : '#ffb4a8'); this.fit(q.why, 550, 560, 950, 34, '#fff', 800); }
    else { this.fit('확신', 250, 558, 100, 32, '#cfe0ff', 900); for (let i = 0; i < 3; i++) { const b = this.bet(i), on = this.stake === i + 1; this.box(b, on ? '#c2410c' : '#1a2940', on ? '#ffd60a' : '#8ea6c4'); this.fit((on ? '✓ ' : '') + (i + 1), b.x + b.w / 2, b.y + 46, b.w - 20, 36, '#fff', 900); } }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.expand = function () {
  const S = EX_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '모형과 실제 우주를 잘 연결했어요.' };
  return { model: { weak: '모형이 뜻하는 것과 예외', hint: '우주는 풍선의 표면, 은하는 커지지 않아요.' }, dist: { weak: '거리 변화 비교', hint: '멀던 사이일수록 더 많이 늘어나요.' }, center: { weak: '팽창의 중심', hint: '어느 은하에서 보아도 먼 은하들은 멀어져요.' } }[top];
};

/* ---------- 별과 우주 8차시 · 깜깜 안개 대왕 물리치기 (반 협동 보스전, 단원 마지막) ----------
   ▲ 누구를 보낼까 · ● 생활과 영향 · ■ 단원 정리, 마지막 한 방 ★ A~D 그림 고르기. 60초, 처음 세 문제는 연습.
   보기는 옳은 것 하나와 헷갈리는 것 두 개. 답하기 전에는 정답 표시가 없다.
   만든 사람: jaeverse 과학 박재국 */
const FG8_STAT = { send: [0, 0], life: [0, 0], unit: [0, 0], fin: [0, 0] };
const FG8_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const FG8_KIND = ['send', 'life', 'unit'];
/* [묻는 말, 옳은 답, 틀린 답, 틀린 답, 까닭] */
const FG8_BANK = {
  send: [
    ['화성의 돌을 옮겨 다니며 조사하려면?', '탐사 차', '우주 망원경', '날씨 위성', '탐사 차는 땅 위를 다녀요.'],
    ['아주 먼 은하의 빛을 공기 밖에서 모으려면?', '우주 망원경', '탐사 차', '땅의 쌍안경', '우주 망원경은 대기 밖에서 봐요.'],
    ['지구의 태풍을 계속 지켜보려면?', '지구 둘레의 인공위성', '달 위의 탐사 차', '화성 탐사선', '지구를 내려다보는 위성이 알맞아요.'],
    ['달까지 날아가 달 둘레를 돌며 살피려면?', '달 탐사선(궤도선)', '땅의 천체 망원경', '우주 정거장', '달 궤도선은 달 둘레를 돌아요.'],
    ['사람이 우주에 오래 머물며 실험하려면?', '우주 정거장', '우주 망원경', '탐사 차', '우주 정거장에는 사람이 머물러요.'],
    ['처음으로 우주에 올린 인공위성은?', '스푸트니크 1호', '아폴로 11호', '다누리', '1957년의 스푸트니크 1호예요.']],
  life: [
    ['휴대전화 지도가 위치를 알 때 받는 것은?', '위성의 신호', '별의 빛', '달의 빛', '위성 여러 대의 신호를 받아요.'],
    ['일기 예보의 구름 사진을 보내 주는 것은?', '날씨 위성', '우주 망원경', '탐사 차', '날씨 위성이 지구를 내려다봐요.'],
    ['우주를 알아보는 일의 의의는?', '우주와 지구를 더 잘 이해한다', '우주를 모두 알아냈다', '지구와는 관계가 없다', '지구를 이해하는 데도 도움이 돼요.'],
    ['우주용 기술이 생활에 쓰인 예는?', '휴대전화의 작은 사진 센서', '연필심', '나무 젓가락', '우주용 작은 사진기 기술이 옮겨 왔어요.'],
    ['우주 쓰레기가 문제인 까닭은?', '일하는 위성과 부딪힐 수 있어서', '별빛을 만들어 내서', '우주를 팽창시켜서', '빠르게 돌고 있어 부딪히면 위험해요.'],
    ['국제 우주 정거장은 어떻게 운영될까?', '여러 나라가 협력해서', '한 사람이 혼자서', '사람 없이 버려진 채', '15개 나라가 참여해요.']],
  unit: [
    ['가까운 별일수록 연주 시차는?', '크다', '작다', '모두 같다', '거리에 반비례해요.'],
    ['별의 실제 밝기를 비교하는 것은?', '절대 등급', '겉보기 등급', '보는 시각', '10 pc에 세운 밝기예요.'],
    ['표면 온도가 가장 높은 별의 색은?', '청색', '적색', '주황색', '청색 쪽일수록 높아요.'],
    ['태양계가 있는 곳은?', '우리은하의 중심에서 떨어진 곳', '우리은하의 한가운데', '우리은하의 바깥', '중심에서 약 8500 pc 떨어져 있어요.'],
    ['기체와 티끌이 모여 구름처럼 보이는 것은?', '성운', '성단', '행성', '성단은 별의 무리예요.'],
    ['팽창하는 우주에서 먼 은하들은?', '서로 멀어진다', '한 곳으로 모인다', '거리가 그대로다', '우주 공간이 넓어져요.']],
  fin: [
    ['A~D 가운데 다른 천체의 땅 위를 다니는 것은?', 'C', '', '', '탐사 차예요.'],
    ['A~D 가운데 지구 둘레를 돌며 지구를 살피는 것은?', 'B', '', '', '인공위성이에요.'],
    ['A~D 가운데 대기 밖에서 먼 천체를 보는 것은?', 'A', '', '', '우주 망원경이에요.'],
    ['A~D 가운데 사람이 오래 머무는 곳은?', 'D', '', '', '우주 정거장이에요.']]
};
/* A 우주 망원경 · B 인공위성 · C 탐사 차 · D 우주 정거장 */
const FG8_PIC = [['A', 'tele'], ['B', 'sat'], ['C', 'rover'], ['D', 'iss']];
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="fog"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="fog"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const FOG = { gate: true, id: 'fog', n: 8, title: '깜깜 안개 대왕 물리치기', link: '8차시 우주로 보낸 눈과 손',
  how: '반 전체가 별과 우주를 가리는 안개 대왕과 싸워요. 옳은 것 하나를 골라요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 우주 망원경이 별 옆까지 간다고 생각했는데, 대기 밖에서 관측하는 것이었어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !FOG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0; this.q = null;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !FOG._hooked) { FOG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== FOG._lastHp) { FOG._lastHp = h; FOG._fresh = true; } }); }
    FOG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 옳은 것을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.newQ(); } } if (this.fbT > 0) this.fbT -= dt;
      if (FOG._fresh) { FOG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 안개 대왕을 물리쳤어요!' : '안개 대왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (FOG._pracDone) return; FOG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() {
    const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : FG8_KIND[(this.team + this.qn) % 3], bank = FG8_BANK[kind];
    let i = (this.seed + this.round * 7 + this.team * 2 + Math.floor(this.qn / 3) + (kind === 'fin' ? this.qn : 0)) % bank.length;
    if (this.q && this.q.q === bank[i][0] && this.q.right === bank[i][1]) i = (i + 1) % bank.length;
    const a = bank[i];
    if (kind === 'fin') { this.q = { kind, q: a[0], right: a[1], opts: ['A', 'B', 'C', 'D'], ans: 'ABCD'.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1; return; }
    const opts = [a[1], a[2], a[3]];
    for (let j = opts.length - 1; j > 0; j--) { const k = Math.floor(Math.random() * (j + 1)), t = opts[j]; opts[j] = opts[k]; opts[k] = t; }
    this.q = { kind, q: a[0], right: a[1], opts, ans: opts.indexOf(a[1]), why: a[4] }; this.qn++; this.sel = -1;
  },
  btn(i) { return this.q && this.q.kind === 'fin' ? { x: 520 + (i % 2) * 280, y: 300 + Math.floor(i / 2) * 140, w: 260, h: 118 } : { x: 140, y: 290 + i * 102, w: 820, h: 90 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = FG8_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.3; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('안개 대왕을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 2.2; msg('아쉬워요. ' + q.why, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    const g = cx.createRadialGradient(-14, -18, 4, 0, 0, 60); g.addColorStop(0, '#7b7f9c'); g.addColorStop(1, '#232640'); cx.fillStyle = g;
    cx.beginPath(); cx.moveTo(-50, 40); cx.bezierCurveTo(-66, -20, -36, -50, -26, -44); cx.lineTo(-30, -62); cx.lineTo(-10, -48); cx.bezierCurveTo(6, -54, 24, -48, 30, -40); cx.lineTo(46, -58); cx.lineTo(44, -30); cx.bezierCurveTo(62, -6, 62, 24, 46, 40); cx.quadraticCurveTo(34, 30, 22, 44); cx.quadraticCurveTo(8, 32, -4, 46); cx.quadraticCurveTo(-18, 32, -30, 46); cx.quadraticCurveTo(-40, 32, -50, 40); cx.fill();
    cx.fillStyle = '#fff'; [-18, 16].forEach((a) => { cx.beginPath(); cx.ellipse(a, -18, 11, 9, 0, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-15, 13].forEach((a) => { cx.beginPath(); cx.arc(a, -16, 5, 0, 6.2832); cx.fill(); });
    cx.beginPath(); cx.ellipse(0, 12, 26, 9 + Math.abs(Math.sin(t * 5)) * 7, 0, 0, 6.2832); cx.fill();
    cx.fillStyle = '#fff'; [-16, -4, 8, 20].forEach((a) => { cx.beginPath(); cx.moveTo(a - 6, 5); cx.lineTo(a, 14); cx.lineTo(a + 2, 5); cx.fill(); }); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; FG8_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 110); cx.scale(.66, .66); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '안개 대왕을 물리쳤어요!' : '깜깜 안개 대왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; FG8_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { FG8_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    let px = 40; cx.font = '600 40px system-ui'; while (px > 28 && cx.measureText(q.q).width > 1040) { px--; cx.font = '600 ' + px + 'px system-ui'; }
    text(q.q, 550, 236, '#ffd60a', px, 'center');
    if (q.kind === 'fin') {
      FG8_PIC.forEach((v, i) => { const x = 140 + (i % 2) * 230, y = 345 + Math.floor(i / 2) * 150;
        cx.fillStyle = 'rgba(40,62,100,.7)'; FG8_RR(x - 105, y - 68, 210, 136, 16); cx.fill();
        if (window.SR8) SR8.machine(cx, v[1], x + 16, y, .9, this.t);
        text(v[0], x - 82, y - 30, '#ffd60a', 36, 'center'); });
    }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, showOk = this.fb && i === q.ans && (this.fb.ok || isS);
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      if (this.fb && !this.fb.ok && i === q.ans) { bg = 'rgba(48,209,88,.25)'; bd = '#30d158'; }
      cx.fillStyle = bg; FG8_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && i === q.ans ? ' ✓' : this.fb && isS ? ' ✗' : ''), bt.x + bt.w / 2, bt.y + bt.h / 2 + 14, '#fff', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.fog = function () {
  const nm = { send: '알맞은 방법 고르기', life: '생활과 영향', unit: '단원 정리', fin: '그림에서 고르기' },
    tip = { send: '어디에 있는 도구인지(지구 둘레, 대기 밖, 다른 천체의 둘레와 땅)부터 떠올려요.', life: '위성이 보내 주는 것과 기술이 옮겨 온 것을 나눠 봐요.', unit: '연주 시차, 등급, 색, 우리은하, 팽창을 한 줄씩 말해 봐요.', fin: '땅 위를 다니면 탐사 차, 지구 둘레를 돌면 인공위성이에요.' };
  let worst = null, wr = 0; Object.keys(FG8_STAT).forEach((k) => { const s = FG8_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '별과 우주를 잘 지켜냈어요.' };
};

const GAMES = { range: RANGE, glow: GLOW, wanted: WANTED, hungry: HUNGRY, gaim: GAIM, neb: NEB, expand: EXPAND, fog: FOG }; let G = GAMES[root.dataset.game]; if (!G) return;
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
