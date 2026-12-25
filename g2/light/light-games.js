/* 빛과 파동 단원 기록 게임 (수업 화면 안 게임 장면) · 열·힘·화학 반응 단원 games.js 와 같은 틀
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
/* ---------- 빛과 파동 1차시 · 빛 배달 (손맛 조준: 빛이 닿을 곳을 끌어 정하고 발사해 별·물고기 맞히기) ----------
   거울 판: 광원에서 나온 빛이 거울의 어느 곳에 닿아야 별에 가는지 (입사각 = 반사각)
   물 판: 물 표면의 어느 곳에 닿아야 물속 물고기에게 가는지 (공기 → 물 굴절, 물의 굴절률 1.333)
   발사 전에는 조준선(들어가는 빛의 길)만 보이고, 반사·굴절한 길·법선·각도는 발사한 뒤에만 보임.
   빗나간 거리로 3·2·1·0점. 3점이 아니면 한 번 더 고칠 수 있음(−1점). 60초, 첫 판은 연습. */
const AIM_STAT = { mirror: 0, water: 0 };
const AIM_BTN = { go: { x: 868, y: 546, w: 214, h: 62 }, again: { x: 606, y: 546, w: 250, h: 62 }, next: { x: 868, y: 546, w: 214, h: 62 } };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="aim"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="aim"] .ghud,.gm[data-game="aim"] .ghud *{font-size:30px!important}.gm[data-game="aim"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="aim"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="aim"] .gnote{font-size:24px}.gm[data-game="aim"] .gside .small{font-size:23px}' +
    '.gm[data-game="aim"] .gb{min-height:68px;font-size:26px}.gm[data-game="aim"].playing .ghow{display:none}' +
    '#sc-game[data-game="aim"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="aim"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const AIM = { gate: true, id: 'aim', title: '빛 배달', link: '1차시 빛이 가는 길',
  how: '① 노란 손잡이를 끌어 빛이 거울이나 물 표면에 닿을 곳을 정해요. ② [발사!]를 눌러요. ③ 거울 판은 별, 물 판은 물고기 모양 과녁에 빛을 보내요. 첫 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 과녁 가운데에 가까울수록 커요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 물 판에서 과녁을 똑바로 겨눴더니 빗나갔어요. 물에서는 꺾이니까 더 멀리 겨눌래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, s, fill) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 2.5; cx.stroke(); this.fit(s, b.x + b.w / 2, b.y + 42, b.w - 16, 30, '#fff', 900); },
  tag(s, x, y, col, px) { cx.font = '800 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; const w = cx.measureText(s).width + 22; cx.fillStyle = 'rgba(5,10,18,.9)'; cx.beginPath(); cx.roundRect(x - w / 2, y - px, w, px * 1.42, 10); cx.fill(); cx.fillStyle = col; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  cover() {
    this.score = 0; this.R = null; this.prac = false; this.left = 60; this.draw(true);
    const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = 'rgba(6,10,16,.95)'; cx.beginPath(); cx.roundRect(190, 190, 720, 240, 24); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke();
    this.fit('빛 배달', 550, 298, 660, 70, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !AIM._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; AIM_STAT.mirror = 0; AIM_STAT.water = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 손잡이를 끌고 [발사!]를 눌러요.' : '빛이 가는 길을 생각하며 겨눠요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.res.t += dt; if (this.pause > 0) { this.pause -= dt; if (this.pause <= 0 && !this.res.retry) { if (this.prac) { this.endPrac(); return false; } this.next(); } } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 과녁 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (AIM._pracDone) return; AIM._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  /* 조준점 ax 에서 과녁 깊이(높이)까지 갔을 때의 x */
  land(R, ax) {
    const t1 = Math.atan((ax - R.sx) / (R.line - R.sy));
    if (R.kind === 'mirror') return ax + Math.tan(t1) * (R.line - R.ty);
    const t2 = Math.asin(Math.sin(t1) / 1.333); return ax + Math.tan(t2) * (R.ty - R.line);
  },
  solve(R) { let lo = Math.min(R.sx, R.tx), hi = Math.max(R.sx, R.tx); const up = this.land(R, hi) > this.land(R, lo); for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if ((this.land(R, m) < R.tx) === up) lo = m; else hi = m; } return (lo + hi) / 2; },
  next() {
    this.round++; this.res = null; this.tries = 0; this.got = 0; this.drag = false; if (this.round > 1) msg('');
    const rnd = (a, b) => a + Math.random() * (b - a), flip = Math.random() < .5, mx = (x) => flip ? 1100 - x : x;
    const water = !this.prac && this.round % 2 === 0;
    const R = water ? { kind: 'water', line: 250, sx: mx(rnd(110, 210)), sy: rnd(80, 130), tx: mx(rnd(760, 920)), ty: rnd(430, 505) }
      : { kind: 'mirror', line: 500, sx: mx(rnd(110, 210)), sy: rnd(100, 260), tx: mx(rnd(720, 960)), ty: rnd(100, 340) };
    this.R = R; R.ans = this.solve(R);
    let a; do { a = rnd(Math.min(R.sx, R.tx) + 40, Math.max(R.sx, R.tx) - 40); } while (Math.abs(a - R.ans) < 140);
    this.ax = a;
  },
  judge() {
    const R = this.R, hx = this.land(R, this.ax), d = Math.abs(hx - R.tx);
    const pts = d <= 28 ? 3 : d <= 60 ? 2 : d <= 110 ? 1 : 0;
    this.tries++;
    const val = this.tries > 1 ? Math.max(0, pts - 1) : pts, add = Math.max(0, val - this.got);
    this.got += add; this.score += add;
    const retry = !this.prac && this.tries < 2 && pts < 3;
    if (!retry) this.close(pts);
    this.res = { pts, add, hx, retry, t: 0 };
    if (pts === 3) msg('정확해요! +' + add + '점', 'ok');
    else msg((R.kind === 'water' ? '물속에서는 법선 쪽으로 꺾여요. ' : '들어간 각과 나온 각을 비교해 봐요. ') + (add ? '(+' + add + '점)' : ''), pts ? 'ok' : 'no');
    this.pause = pts === 3 ? 2.2 : 3.4;
  },
  close(pts) { if (this.prac) return; if (this.got > 0) this.hit++; if (pts < 2) AIM_STAT[this.R.kind]++; },
  down(e) {
    if (this.done || !this.R) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    if (this.res) {
      if (this.res.retry) { if (hit(AIM_BTN.again)) { this.res = null; msg('손잡이를 옮겨 다시 쏴요.', ''); } else if (hit(AIM_BTN.next)) { this.close(this.res.pts); this.next(); msg(''); } }
      return;
    }
    if (hit(AIM_BTN.go)) { this.judge(); return; }
    if (Math.abs(p.y - this.R.line) < 80) { this.drag = true; this.set(p.x); }
  },
  set(x) { this.ax = Math.max(30, Math.min(1070, x)); },
  move(e) { if (this.drag && !this.res) this.set(this.p(e).x); },
  up() { this.drag = false; },
  beam(x1, y1, x2, y2, a) { cx.save(); cx.globalAlpha = a == null ? 1 : a; cx.lineCap = 'round'; [['rgba(255,90,70,.28)', 16], ['#ff5a46', 6], ['#ffd9d2', 2]].forEach(([c, w]) => { cx.strokeStyle = c; cx.lineWidth = w; cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke(); }); cx.restore(); },
  star(x, y, r, col) { cx.fillStyle = col; cx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; cx.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } cx.closePath(); cx.fill(); },
  fish(x, y, col) { cx.fillStyle = col; cx.beginPath(); cx.ellipse(x, y, 34, 20, 0, 0, 7); cx.fill(); cx.beginPath(); cx.moveTo(x + 28, y); cx.lineTo(x + 54, y - 20); cx.lineTo(x + 54, y + 20); cx.closePath(); cx.fill(); cx.fillStyle = '#12202e'; cx.beginPath(); cx.arc(x - 18, y - 5, 4.5, 0, 7); cx.fill(); },
  draw(still) {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    if (still !== true) hud(this.prac ? '연습 · 기록 없음' : '과녁 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const R = this.R;
    if (!R) { this.star(880, 170, 46, '#ffd60a'); this.fish(240, 470, '#ffb36b'); cx.restore(); return; }
    if (R.kind === 'water') { const g = cx.createLinearGradient(0, R.line, 0, 619); g.addColorStop(0, 'rgba(70,160,235,.38)'); g.addColorStop(1, 'rgba(30,90,170,.55)'); cx.fillStyle = g; cx.fillRect(0, R.line, 1100, 400); cx.fillStyle = 'rgba(200,235,255,.85)'; cx.fillRect(0, R.line - 2, 1100, 4); this.tag('물 표면', R.sx < 550 ? 1030 : 70, R.line - 18, '#9fd3ff', 26); }
    else { cx.fillStyle = '#bfe0ef'; cx.fillRect(20, R.line, 1060, 12); cx.strokeStyle = 'rgba(160,190,210,.55)'; cx.lineWidth = 3; for (let x = 30; x < 1070; x += 34) { cx.beginPath(); cx.moveTo(x + 16, R.line + 14); cx.lineTo(x, R.line + 34); cx.stroke(); } this.tag('거울', R.sx < 550 ? 60 : 1040, R.line - 18, '#bfe6ff', 26); }
    if (R.kind === 'water') this.fish(R.tx, R.ty, this.res && this.res.pts === 3 ? '#7cf29a' : '#ffb36b'); else this.star(R.tx, R.ty, 34, this.res && this.res.pts === 3 ? '#7cf29a' : '#ffd60a');
    /* 광원 */
    const an = Math.atan2(R.line - R.sy, this.ax - R.sx);
    cx.save(); cx.translate(R.sx, R.sy); cx.rotate(an); cx.fillStyle = '#6d7789'; cx.beginPath(); cx.roundRect(-58, -22, 60, 44, 9); cx.fill(); cx.fillStyle = '#ffd60a'; cx.fillRect(-4, -9, 10, 18); cx.restore();
    if (!this.res && !this.done) {
      cx.save(); cx.setLineDash([12, 10]); cx.strokeStyle = '#ff8a75'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(R.sx, R.sy); cx.lineTo(this.ax, R.line); cx.stroke(); cx.restore();
      cx.fillStyle = '#ffd60a'; cx.beginPath(); cx.arc(this.ax, R.line, 20, 0, 7); cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.stroke();
      this.box(AIM_BTN.go, '발사!', '#0a84ff');
      this.tag('◀ 손잡이를 끌어요 ▶', Math.max(160, Math.min(940, this.ax)), R.line + 62, '#ffd60a', 24);
    } else if (this.res) {
      const u = Math.min(1, this.res.t / .7), u1 = Math.min(1, u * 2), u2 = Math.max(0, u * 2 - 1);
      cx.save(); cx.setLineDash([10, 9]); cx.strokeStyle = 'rgba(255,255,255,.75)'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(this.ax, R.line - 150); cx.lineTo(this.ax, R.kind === 'water' ? R.line + 150 : R.line); cx.stroke(); cx.restore();
      this.beam(R.sx, R.sy, R.sx + (this.ax - R.sx) * u1, R.sy + (R.line - R.sy) * u1);
      if (u2 > 0) this.beam(this.ax, R.line, this.ax + (this.res.hx - this.ax) * u2, R.line + (R.ty - R.line) * u2);
      if (u >= 1) {
        const t1 = Math.round(Math.abs(Math.atan((this.ax - R.sx) / (R.line - R.sy))) * 180 / Math.PI), t2 = R.kind === 'water' ? Math.round(Math.asin(Math.sin(t1 * Math.PI / 180) / 1.333) * 180 / Math.PI) : t1;
        this.tag(R.kind === 'water' ? '입사각 ' + t1 + '° → 굴절각 ' + t2 + '°' : '입사각 ' + t1 + '° = 반사각 ' + t2 + '°', 550, 66, '#7cf29a', 30);
      }
      if (this.res.retry) { this.box(AIM_BTN.again, '한 번 더 (−1점)', '#0a84ff'); this.box(AIM_BTN.next, '다음 과녁', '#2c2c2e'); }
      this.tag(this.res.pts === 3 ? '정확해요! +' + this.res.add + '점' : this.res.pts ? '가까워요! +' + this.res.add + '점' : '빗나갔어요', 160, 596, this.res.pts ? '#7cf29a' : '#ffb4a8', 28);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.aim = function () {
  const S = AIM_STAT;
  if (S.water && S.water >= S.mirror) return { weak: '물에서 꺾이는 길', hint: '물속에서는 빛이 법선 쪽으로 꺾여요. 똑바로 겨눌 때보다 표면의 더 먼 곳을 겨눠요.' };
  if (S.mirror) return { weak: '거울에서 되돌아 나오는 길', hint: '닿는 점에 법선을 떠올리고, 양쪽 각이 같아지는 곳을 찾아요.' };
  return { hint: '빛이 가는 길을 잘 읽었어요.' };
};

/* ---------- 빛과 파동 10차시 · 울음소리 수사대 (사건 추리) ----------
   기준 소리(리코더)와 견준 말 증거(세기 · 높낮이 · 악기)를 하나씩 열고, 후보 네 모양 가운데 알맞은 것을 고름.
   점수 4 − 연 증거 수. 연 증거만으로 하나로 좁혀지지 않는데 맞히면 1점, 틀리면 −1. 60초, 연습 1문제. 모양은 lt9-core.js(LT9) */
const CRY_STAT = { amp: 0, freq: 0, ins: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="cry"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="cry"] .ghud,.gm[data-game="cry"] .ghud *{font-size:30px!important}.gm[data-game="cry"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="cry"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="cry"] .gnote{font-size:24px}' +
    '.gm[data-game="cry"] .gb{min-height:68px;font-size:26px}.gm[data-game="cry"].playing .ghow{display:none}' +
    '#sc-game[data-game="cry"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="cry"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const CRY = { gate: true, id: 'cry', title: '울음소리 수사대', link: '10차시 소리의 표현',
  how: '수수께끼 소리는 어떤 모양일까요? 증거를 눌러 열고, 기준 소리와 비교해 후보 ㉠~㉣ 가운데 하나를 골라요. 증거를 적게 열고 맞힐수록 점수가 높아요(4 − 연 수). 증거가 모자란데 맞히면 1점, 틀리면 −1점. 첫 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 높은 소리를 위아래 폭이 큰 것으로 골라서 틀렸어요. 높낮이는 되풀이 횟수를 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); },
  clue(i) { return { x: 390, y: 62 + i * 58, w: 690, h: 50 }; },
  cand(i) { return { x: 20 + (i % 2) * 535, y: 242 + Math.floor(i / 2) * 186, w: 525, h: 176 }; },
  wave(x0, x1, mid, A, cyc, ins, col, lw) { const L = window.LT9; cx.strokeStyle = col; cx.lineWidth = lw || 4; cx.lineJoin = 'round'; cx.beginPath(); for (let x = x0; x <= x1; x += 2) { const y = mid - A * L.shape(ins, cyc * (x - x0) / (x1 - x0)); if (x > x0) cx.lineTo(x, y); else cx.moveTo(x, y); } cx.stroke(); },
  draws(v, x0, x1, mid, col) { this.wave(x0, x1, mid, v.amp ? 62 : 24, v.freq ? 6 : 2.5, v.ins ? 'vio' : 'rec', col); },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box({ x: 190, y: 190, w: 720, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('울음소리 수사대', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !CRY._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in CRY_STAT) CRY_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 증거를 눌러 열어요.' : '증거를 열고 후보를 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (CRY._pracDone) return; CRY._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.open = [false, false, false];
    const mix = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const all = mix([0, 1, 2, 3, 4, 5, 6, 7].map((n) => ({ amp: n & 1, freq: (n >> 1) & 1, ins: (n >> 2) & 1 })));
    this.C = all.slice(0, 4); this.a = Math.floor(Math.random() * 4);
    const t = this.C[this.a];
    this.text = [t.amp ? '기준보다 큰 소리였다' : '기준보다 작은 소리였다', t.freq ? '기준보다 높은 소리였다' : '기준보다 낮은 소리였다', t.ins ? '기준과 다른 악기였다' : '기준과 같은 악기였다'];
  },
  keys: ['amp', 'freq', 'ins'],
  names: ['증거 1 · 세기', '증거 2 · 높낮이', '증거 3 · 악기'],
  left2() { const t = this.C[this.a]; return this.C.filter((c) => this.keys.every((k, i) => !this.open[i] || c[k] === t[k])).length; },
  down(e) {
    if (this.done || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.clue(i))) { this.open[i] = true; return; }
    for (let i = 0; i < 4; i++) if (hit(this.cand(i))) { this.answer(i); return; }
  },
  answer(i) {
    const ok = i === this.a, n = this.open.filter(Boolean).length, sure = this.left2() === 1;
    const s = ok ? (sure ? 4 - n : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + s); if (ok) this.hit++; else this.keys.forEach((k) => { if (this.C[i][k] !== this.C[this.a][k]) CRY_STAT[k]++; }); }
    this.res = { ok, i }; this.open = [true, true, true]; this.pause = ok ? 2.4 : 4;
    msg(ok ? '해결! +' + s + '점' + (sure ? '' : ' (증거가 모자랐어요)') : '아쉬워요. 폭은 세기, 횟수는 높낮이, 모양은 악기를 봐요.', ok ? 'ok' : 'no');
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.C || !window.LT9) { cx.restore(); return; }
    this.box({ x: 20, y: 62, w: 355, h: 166 }, '#05100c', '#59c8ff'); this.wave(34, 361, 160, 42, 4, 'rec', '#59c8ff'); this.fit('기준 소리', 198, 96, 300, 28, '#59c8ff', 900);
    for (let i = 0; i < 3; i++) { const b = this.clue(i), on = this.open[i]; this.box(b, on ? '#3a2f10' : '#2c2c2e', on ? '#ffd60a' : '#8e8e93'); this.fit(on ? this.names[i] + ' : ' + this.text[i] : this.names[i] + ' (눌러서 열기)', b.x + b.w / 2, b.y + 35, b.w - 20, 28, on ? '#ffd60a' : '#fff', 900); }
    for (let i = 0; i < 4; i++) { const b = this.cand(i), r = this.res, right = r && i === this.a, wrong = r && r.i === i && !r.ok; this.box(b, right ? '#10331f' : wrong ? '#3a1614' : '#05100c', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#8fb4ff'); this.draws(this.C[i], b.x + 70, b.x + b.w - 16, b.y + b.h / 2, '#7cf29a'); this.fit(['㉠', '㉡', '㉢', '㉣'][i], b.x + 36, b.y + b.h / 2 + 14, 50, 40, '#fff', 900); }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.cry = function () {
  const S = CRY_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '증거를 파동의 모습과 잘 연결했어요.' };
  return { amp: { weak: '세기와 진폭', hint: '큰 소리는 위아래 폭이 커요.' }, freq: { weak: '높낮이와 진동수', hint: '높은 소리는 같은 시간에 더 여러 번 되풀이돼요.' }, ins: { weak: '음색과 파형', hint: '악기가 다르면 곡선의 생긴 모양이 달라요.' } }[top];
};

/* ---------- 빛과 파동 2차시 · 보일까? 빛 탐정 (사건 추리: 증거 카드를 적게 열고 「보이는지, 왜인지」 알아맞히기) ----------
   물체가 광원인지(이름으로 앎)에 따라 꼭 필요한 증거가 달라짐. 증거 3장: 광원 켜짐 / 광원–물체 사이 / 물체–눈 사이.
   까닭이 하나로 정해질 만큼 열고 맞히면 5 − 연 장수, 근거가 모자란데 맞히면 1점, 틀리면 −1. 60초, 첫 사건은 연습.
   빛의 길은 답한 뒤에만 보임. 방 안의 다른 빛은 없다고 정한 모형. 그림 도구는 lt2-core.js(LT2) */
const WHY_STAT = { src: 0, other: 0, dark: 0, block: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="why"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="why"] .ghud,.gm[data-game="why"] .ghud *{font-size:30px!important}.gm[data-game="why"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="why"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="why"] .gnote{font-size:24px}.gm[data-game="why"] .gside .small{font-size:23px}' +
    '.gm[data-game="why"] .gb{min-height:68px;font-size:26px}.gm[data-game="why"].playing .ghow{display:none}' +
    '#sc-game[data-game="why"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="why"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const WHY_ANS = [['direct', '보여요 · 광원의 빛이 바로 눈에'], ['reflect', '보여요 · 반사한 빛이 눈에'], ['dark', '안 보여요 · 비추는 빛이 없어요'], ['block', '안 보여요 · 빛의 길이 막혔어요']];
/* on 광원 켜짐, sb 광원–물체 사이 가림, eb 물체–눈 사이 가림. 안 보이는 까닭은 하나뿐 */
const whyAns = (c) => c.emit ? (c.eb ? 'block' : 'direct') : !c.on ? 'dark' : (c.sb || c.eb) ? 'block' : 'reflect';
const WHY_ALL = (() => { const a = []; [true, false].forEach((emit) => [true, false].forEach((on) => [[0, 0], [1, 0], [0, 1]].forEach(([sb, eb]) => { if (!emit && !on && (sb || eb)) return; a.push({ emit, on, sb: !!sb, eb: !!eb }); }))); return a; })();
const WHY_KEY = ['on', 'sb', 'eb'];
const WHY_OBJ = { phone: ['휴대 기기 화면', true], candle: ['켜진 촛불', true], fly: ['빛을 내는 반딧불이', true], book: ['책', false], ball: ['공', false], flower: ['꽃', false] };
const WHY = { gate: true, id: 'why', title: '보일까? 빛 탐정', link: '2차시 물체가 보이는 길',
  how: '① 눈이 물건을 볼 수 있을까요? ② 증거 카드를 눌러 열어요(적게 열수록 점수가 커요). ③ 알맞은 답을 골라요. 첫 사건은 연습이에요. 방 안에 다른 빛은 없어요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 꼭 필요한 증거만 골라 열면 커요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 화면은 광원이라 전등 카드를 안 열어도 됐어요. 다음에는 물체가 광원인지부터 확인해 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); },
  cardB(i) { return { x: 20 + i * 357, y: 304, w: 346, h: 122 }; },
  ansB(i) { return { x: 20 + (i % 2) * 535, y: 440 + Math.floor(i / 2) * 88, w: 525, h: 78 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    cx.fillStyle = 'rgba(6,10,16,.95)'; cx.beginPath(); cx.roundRect(190, 190, 720, 240, 24); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke();
    this.fit('보일까? 빛 탐정', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !WHY._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in WHY_STAT) WHY_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.t = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 증거를 열고 답을 골라요.' : '물체가 광원인지부터 확인해 봐요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (WHY._pracDone) return; WHY._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  /* 사건 주머니: 네 가지 답이 고루 나오게 섞어서 꺼냄 */
  next() {
    this.round++; this.res = null; this.open = {};
    if (!this.bag.length) this.bag = WHY_ANS.map((a) => a[0]).sort(() => Math.random() - .5);
    const want = this.prac ? 'reflect' : this.bag.pop(), pick = (a) => a[Math.floor(Math.random() * a.length)];
    let c, key;
    do {
      c = Object.assign({}, pick(WHY_ALL.filter((v) => whyAns(v) === want)));
      key = pick(Object.keys(WHY_OBJ).filter((k) => WHY_OBJ[k][1] === c.emit));
    } while (this.prac ? key !== 'book' : key === this.lastKey);
    this.lastKey = key; c.obj = key; c.sun = key === 'flower'; this.C = c;
  },
  /* 연 증거만으로 답이 하나로 정해지는가 */
  enough() { const C = this.C, set = new Set(WHY_ALL.filter((v) => v.emit === C.emit && WHY_KEY.every((k) => !this.open[k] || v[k] === C[k])).map(whyAns)); return set.size === 1; },
  cardText(k) {
    const C = this.C;
    if (k === 'on') return C.sun ? (C.on ? '해가 떠 있어요' : '빛이 없는 밤이에요') : (C.on ? '전등이 켜져 있어요' : '전등이 꺼져 있어요');
    if (k === 'sb') return C.sb ? '판이 가로막고 있어요' : '가리는 것이 없어요';
    return C.eb ? '판이 가로막고 있어요' : '가리는 것이 없어요';
  },
  cardTitle(k) { const s = this.C.sun ? '해' : '전등'; return k === 'on' ? '① ' + s + (s === '해' ? '는?' : '은?') : k === 'sb' ? '② ' + s + '과 물체 사이' : '③ 물체와 눈 사이'; },
  answer(i) {
    const right = whyAns(this.C), ok = WHY_ANS[i][0] === right, n = Object.keys(this.open).length, en = this.enough();
    const add = ok ? (en ? 5 - n : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else { WHY_STAT[right === 'dark' ? 'dark' : right === 'block' ? 'block' : this.C.emit ? 'src' : 'other']++; } }
    this.res = { ok, i, right, add }; this.pause = ok ? 2.6 : 4;
    const why = right === 'direct' ? '광원의 빛은 바로 눈에 들어와요.' : right === 'reflect' ? '광원의 빛이 물체에서 반사해 눈에 들어와요.' : right === 'dark' ? '광원이 아닌 물체는 비추는 빛이 없으면 안 보여요.' : '눈까지 오는 빛의 길이 끊겼어요.';
    msg(ok ? (en ? '해결! +' + add + '점 ' : '맞았지만 증거가 모자라요. +1점 ') + why : why, ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.C || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.cardB(i))) { this.open[WHY_KEY[i]] = true; return; }
    for (let i = 0; i < 4; i++) if (hit(this.ansB(i))) { this.answer(i); return; }
  },
  scene() {
    const C = this.C, L = window.LT2, show = !!this.res, OX = 540, OY = 228, EX = 950, EY = 128, SX = 160, SY = 112;
    const srcSeen = show || this.open.on, lit = C.emit || (C.on && !C.sb);
    /* 빛의 길 (답한 뒤) */
    if (show) {
      if (!C.emit && C.on) {
        if (C.sb) L.beam(cx, SX, SY, 340, SY + (OY - SY) * (340 - SX) / (OX - SX), 1, this.t);
        else L.beam(cx, SX, SY, OX, OY - 30, 1, this.t);
      }
      if (lit) { const y0 = C.emit ? OY : OY - 30; if (C.eb) L.beam(cx, OX, y0, 736, y0 + (EY - y0) * (736 - OX) / (EX - 44 - OX), 1, this.t); else L.beam(cx, OX, y0, EX - 44, EY, 1, this.t); }
    }
    /* 광원 자리 */
    if (C.sun) { if (srcSeen && !C.on) { cx.fillStyle = '#cfd6e6'; cx.beginPath(); cx.arc(SX, SY, 40, 0, 7); cx.fill(); cx.fillStyle = '#0c1824'; cx.beginPath(); cx.arc(SX + 18, SY - 10, 36, 0, 7); cx.fill(); } else if (srcSeen) L.sun(cx, SX, SY); else { cx.fillStyle = '#39465c'; cx.beginPath(); cx.arc(SX, SY, 46, 0, 7); cx.fill(); } }
    else L.desk(cx, SX, SY - 6, srcSeen && C.on);
    if (!srcSeen) this.fit('?', SX, SY + (C.sun ? 20 : -2), 80, 54, '#ffd60a', 900);
    /* 물체 */
    const dark = show && !lit;
    if (C.obj === 'ball') L.ball(cx, OX, OY, 52, dark);
    else {
      cx.save(); if (dark) cx.filter = 'brightness(.22)';
      if (C.obj === 'book') L.book(cx, OX, OY, 1.05);
      else if (C.obj === 'phone') { cx.translate(OX, OY); cx.scale(.85, .85); L.device(cx, 0, 0); }
      else if (C.obj === 'flower') { cx.translate(OX, OY - 26); cx.scale(.82, .82); L.flower(cx, 0, 0); }
      else if (C.obj === 'candle') { L.glow(cx, OX, OY - 34, 80, 'rgba(255,205,90,.85)'); const g = cx.createLinearGradient(OX - 24, 0, OX + 24, 0); g.addColorStop(0, '#f4ead2'); g.addColorStop(1, '#c9b98f'); cx.fillStyle = g; cx.beginPath(); cx.roundRect(OX - 24, OY, 48, 54, 7); cx.fill(); cx.strokeStyle = '#4a3b22'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(OX, OY); cx.lineTo(OX, OY - 14); cx.stroke(); cx.fillStyle = '#ffb02e'; cx.beginPath(); cx.moveTo(OX, OY - 68); cx.bezierCurveTo(OX + 30, OY - 34, OX + 16, OY - 12, OX, OY - 12); cx.bezierCurveTo(OX - 16, OY - 12, OX - 30, OY - 34, OX, OY - 68); cx.fill(); cx.fillStyle = '#fff2b8'; cx.beginPath(); cx.ellipse(OX, OY - 28, 8, 16, 0, 0, 7); cx.fill(); }
      else { L.glow(cx, OX + 18, OY + 6, 74, 'rgba(200,255,90,.9)'); cx.fillStyle = 'rgba(220,235,255,.6)'; cx.beginPath(); cx.ellipse(OX - 22, OY - 24, 34, 12, -.6, 0, 7); cx.fill(); cx.beginPath(); cx.ellipse(OX + 4, OY - 28, 30, 11, .5, 0, 7); cx.fill(); cx.fillStyle = '#5a4526'; cx.beginPath(); cx.ellipse(OX - 14, OY, 34, 18, -.15, 0, 7); cx.fill(); cx.beginPath(); cx.arc(OX - 50, OY - 2, 12, 0, 7); cx.fill(); cx.fillStyle = '#e9ff8a'; cx.beginPath(); cx.ellipse(OX + 22, OY + 6, 20, 15, -.15, 0, 7); cx.fill(); }
      cx.restore();
    }
    L.eye(cx, EX, EY, .95);
    /* 사이의 판 (연 증거 또는 답한 뒤) */
    [[340, 'sb'], [750, 'eb']].forEach(([x, k]) => {
      const seen = show || this.open[k];
      if (!seen) { this.fit('?', x, 205, 60, 52, '#ffd60a', 900); return; }
      if (C[k]) { const g = cx.createLinearGradient(x - 13, 0, x + 13, 0); g.addColorStop(0, '#b98a57'); g.addColorStop(1, '#7a5630'); cx.fillStyle = g; cx.beginPath(); cx.roundRect(x - 13, 98, 26, 180, 7); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke(); }
    });
    this.fit(C.sun ? '해' : '전등', SX - 30, 292, 120, 28, '#dfeaff');
    this.fit(WHY_OBJ[C.obj][0], OX, 292, 330, 30, '#ffd60a', 900);
    this.fit('눈', EX + 10, 292, 80, 28, '#dfeaff');
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.C) { cx.restore(); return; }
    this.scene();
    for (let i = 0; i < 3; i++) {
      const b = this.cardB(i), key = WHY_KEY[i], on = this.res || this.open[key];
      this.box(b.x, b.y, b.w, b.h, on ? '#22344c' : '#0a84ff', on ? '#7fa2cc' : '#fff');
      this.fit(this.cardTitle(key), b.x + b.w / 2, b.y + 44, b.w - 24, 30, '#fff', 900);
      this.fit(on ? this.cardText(key) : '눌러서 열기', b.x + b.w / 2, b.y + 92, b.w - 24, 30, on ? '#ffd60a' : '#e4f0ff', 800);
    }
    for (let i = 0; i < 4; i++) {
      const b = this.ansB(i), r = this.res, right = r && WHY_ANS[i][0] === r.right, wrong = r && r.i === i && !r.ok;
      this.box(b.x, b.y, b.w, b.h, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#2c2c2e', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#8e8e93');
      this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + WHY_ANS[i][1], b.x + b.w / 2, b.y + 50, b.w - 24, 31, '#fff', 800);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.why = function () {
  const S = WHY_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '빛의 길을 잘 생각해 봤어요.' };
  return { src: { weak: '광원을 보는 길', hint: '광원은 빛이 바로 눈에 와요. 전등이 꺼져 있어도 보여요.' }, other: { weak: '물체를 보는 길', hint: '광원 → 물체에서 반사 → 눈, 세 곳이 모두 이어지는지 확인해요.' }, dark: { weak: '비추는 빛이 없는 경우', hint: '광원이 아닌 물체는 비추는 빛이 없으면 안 보여요.' }, block: { weak: '빛의 길이 막힌 경우', hint: '눈까지 오는 길 가운데 하나만 끊겨도 안 보여요.' } }[top];
};

/* ---------- 빛과 파동 3차시 · 거울 속 좌표 (확신 걸기: 확신 1·2·3을 걸고 답. 맞히면 +건 수, 틀리면 −(건 수 − 1)) ----------
   문제: 상의 자리 고르기 · 물체와 상 사이의 칸 수 · 다가가거나 멀어질 때 · 작은 거울로 보일까(반사 법칙으로 계산)
   상의 자리와 빛의 길은 답한 뒤에만 보임. 60초, 연습 2문제. 그림 도구는 lt2-core.js·lt3-core.js */
const DEEP_STAT = { place: 0, dist: 0, size: 0, see: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="deep"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="deep"] .ghud,.gm[data-game="deep"] .ghud *{font-size:30px!important}.gm[data-game="deep"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="deep"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="deep"] .gnote{font-size:24px}.gm[data-game="deep"] .gside .small{font-size:23px}' +
    '.gm[data-game="deep"] .gb{min-height:68px;font-size:26px}.gm[data-game="deep"].playing .ghow{display:none}' +
    '#sc-game[data-game="deep"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="deep"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const DEEP = { gate: true, id: 'deep', title: '거울 속 좌표', link: '3차시 거울 속 모습',
  how: '① 확신 1·2·3 가운데 하나를 걸어요. ② 답을 골라요. 맞히면 건 만큼 얻고, 틀리면 (건 수 − 1)점을 잃어요. 모눈 한 칸은 모두 같아요. 첫 두 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 확실할 때 크게 걸어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 상의 자리를 거울 면에 골라서 틀렸어요. 다음에는 거울 뒤로 같은 칸 수를 세어 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); },
  bet(i) { return { x: 300 + i * 190, y: 440, w: 170, h: 66 }; },
  ans(i) { const n = this.Q.opts.length, w = (1060 - (n - 1) * 14) / n; return { x: 20 + i * (w + 14), y: 522, w, h: 82 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box({ x: 190, y: 190, w: 720, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('거울 속 좌표', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !DEEP._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in DEEP_STAT) DEEP_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신을 먼저 걸어요.' : '확신을 먼저 걸고 답을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (DEEP._pracDone) return; DEEP._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  make(kind) {
    const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), mix = (a) => a.sort(() => Math.random() - .5);
    if (kind === 'place') {
      const d = R(2, 5), row = R(2, 4), good = { d: d, row }, cand = mix([good, { d: 0, row }, { d: d + 3, row }, { d: d, row: row > 2 ? row - 2 : row + 2 }]);
      return { kind, d, row, cand, text: '이 물체의 상은 어디에 있는 것처럼 보일까?', opts: ['㉠', '㉡', '㉢', '㉣'], a: cand.indexOf(good) };
    }
    if (kind === 'dist') {
      const d = R(2, 7), type = R(0, 2), m = R(1, d - 1);
      const val = type === 0 ? 2 * d : type === 1 ? 2 * (d - m) : 2 * (d + m);
      const text = type === 0 ? '거울에서 ' + d + '칸 앞의 물체. 물체와 상 사이는?' : '거울 ' + d + '칸 앞에서 ' + m + '칸 ' + (type === 1 ? '다가갔어요' : '멀어졌어요') + '. 물체와 상 사이는?';
      const base = type === 0 ? d : type === 1 ? d - m : d + m, set = new Set([val, base, type === 0 ? 4 * d : 2 * d, val + 1]); let x = val + 2; while (set.size < 4) set.add(x++);
      const nums = [...set].sort((a, b) => a - b);
      return { kind, d: base, row: 3, text, opts: nums.map((v) => v + '칸'), a: nums.indexOf(val) };
    }
    if (kind === 'size') {
      const far = Math.random() < .5;
      return { kind, d: R(2, 5), row: 3, far, text: '물체를 거울에' + (far ? '서 더 멀리' : ' 더 가까이') + ' 옮기면, 상의 실제 크기는?', opts: ['작아져요', '그대로예요', '커져요'], a: 1 };
    }
    /* 작은 거울: 눈(왼쪽 아래)에 상이 보이려면, 상과 눈을 잇는 선이 거울을 지나야 함 */
    const yes = Math.random() < .5; let q, g = 0;
    do { const d = R(2, 5), row = R(0, 2), eye = { d: R(2, 5), row: R(4, 5) }, top = R(0, 4) + .0, len = 2;
      const hy = row + (eye.row - row) * d / (d + eye.d); q = { kind, d, row, eye, top, len, hy, see: hy > top + .25 && hy < top + len - .25, miss: hy < top - .35 || hy > top + len + .35 }; g++;
    } while (g < 300 && !(yes ? q.see : q.miss));
    q.text = '작은 거울이에요. 눈은 이 물체의 상을 볼 수 있을까?'; q.opts = ['볼 수 있어요', '볼 수 없어요']; q.a = q.see ? 0 : 1; return q;
  },
  next() {
    this.round++; this.res = null; this.stake = 0;
    if (!this.bag.length) this.bag = ['place', 'dist', 'size', 'see'].sort(() => Math.random() - .5);
    this.Q = this.make(this.prac ? (this.round === 1 ? 'place' : 'see') : this.bag.pop());
  },
  answer(i) {
    if (!this.stake) { msg('먼저 확신 1·2·3 가운데 하나를 걸어요.', 'no'); return; }
    const Q = this.Q, ok = i === Q.a, add = ok ? this.stake : -(this.stake - 1);
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else DEEP_STAT[Q.kind]++; }
    this.res = { ok, i }; this.pause = ok ? 2.2 : 4;
    const why = Q.kind === 'place' ? '거울 뒤로 같은 칸 수인 곳이에요.' : Q.kind === 'dist' ? '물체에서 거울까지의 두 배예요.' : Q.kind === 'size' ? '상의 크기는 늘 물체와 같아요.' : (Q.see ? '반사하는 곳에 거울이 있어요.' : '반사해야 할 곳에 거울이 없어요.');
    msg((ok ? '정답! +' + this.stake + '점 ' : '아쉬워요' + (add ? ' ' + add + '점. ' : '. ')) + why, ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.bet(i))) { this.stake = i + 1; return; }
    for (let i = 0; i < this.Q.opts.length; i++) if (hit(this.ans(i))) { this.answer(i); return; }
  },
  scene() {
    const Q = this.Q, L3 = window.LT3, L = window.LT2, MX = 550, S = 56, Y = (r) => 130 + r * S, X = (d) => MX - d * S, show = !!this.res;
    L3.grid(cx, 110, 102, 990, 438, S, MX);
    const see = Q.kind === 'see', y0 = see ? Y(Q.top) : 108, y1 = see ? Y(Q.top + Q.len) : 432;
    cx.fillStyle = '#bfe0ef'; cx.fillRect(MX - 6, y0, 12, y1 - y0); this.fit('거울', MX, 98, 100, 26, '#bfe6ff');
    const ox = X(Q.d), oy = Y(Q.row);
    if (see) {
      const ex = X(Q.eye.d), ey = Y(Q.eye.row), hy = Y(Q.hy);
      if (show) {
        cx.save(); cx.setLineDash([11, 9]); cx.strokeStyle = '#9fd3ff'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(MX, hy); cx.lineTo(MX + Q.d * S, oy); cx.stroke(); cx.restore();
        if (Q.see) { L.beam(cx, ox, oy, MX, hy, 1); L.beam(cx, MX, hy, ex, ey, 1); } else { L.beam(cx, ox, oy, MX, hy, .5); cx.fillStyle = '#ff5a46'; cx.beginPath(); cx.arc(MX, hy, 11, 0, 7); cx.fill(); }
        L3.candle(cx, MX + Q.d * S, oy + 26, 56, true, .5);
      }
      L3.topEye(cx, ex, ey, Math.atan2(hy - ey, MX - ex), 22); this.fit('눈', ex - 56, ey + 9, 60, 28, '#fff');
    }
    L3.candle(cx, ox, oy + 26, 56, true); this.fit('물체', ox - 62, oy + 8, 80, 26, '#ffd60a');
    if (Q.kind === 'place') Q.cand.forEach((v, i) => {
      const x = MX + v.d * S, y = Y(v.row), good = show && i === Q.a;
      cx.fillStyle = good ? '#1f7a44' : '#2c3a4d'; cx.beginPath(); cx.arc(x, y, 25, 0, 7); cx.fill(); cx.strokeStyle = good ? '#7cf29a' : '#fff'; cx.lineWidth = 3; cx.stroke();
      this.fit(Q.opts[i], x, y + 11, 46, 32, '#fff', 900);
    });
    else if (show && !see) L3.candle(cx, MX + Q.d * S, oy + 26, 56, true, .5);
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.Q) { cx.restore(); return; }
    this.scene();
    this.fit(this.Q.text, 550, 68, 1040, 32, '#fff', 900);
    this.fit('확신 걸기', 190, 484, 200, 32, '#ffd60a', 900);
    for (let i = 0; i < 3; i++) { const b = this.bet(i), on = this.stake === i + 1; this.box(b, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#8e8e93'); this.fit((i + 1) + ' 걸기', b.x + b.w / 2, b.y + 44, b.w - 12, 30, on ? '#000' : '#fff', 900); }
    this.Q.opts.forEach((o, i) => { const b = this.ans(i), r = this.res, right = r && i === this.Q.a, wrong = r && r.i === i && !r.ok; this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#0a84ff', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#fff'); this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + o, b.x + b.w / 2, b.y + 53, b.w - 16, 34, '#fff', 900); });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.deep = function () {
  const S = DEEP_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '거울 뒤의 자리를 잘 읽었어요.' };
  return { place: { weak: '상의 자리', hint: '거울 뒤로, 물체와 마주 보는 곳에 같은 칸 수를 세어요.' }, dist: { weak: '물체와 상 사이의 거리', hint: '거울까지의 거리를 구한 뒤 두 배로 해요.' }, size: { weak: '상의 크기', hint: '눈에 작게 보여도 상의 크기는 물체와 같아요.' }, see: { weak: '거울로 보이는 범위', hint: '입사각과 반사각이 같은 곳에 거울이 있어야 보여요.' } }[top];
};

/* ---------- 빛과 파동 4차시 · 요술 거울 대소동 (반 협동 보스전) ----------
   ▲ 모양 → 이름 · ● 보이는 상 → 거울·렌즈 · ■ 쓰임새 → 거울·렌즈, 마지막 한 방 ★ 가까이·멀리 두 모습으로 짝 찾기.
   60초, 처음 세 문제는 연습. 그림 도구는 lt4-core.js(LT4) */
const LN_STAT = { shape: [0, 0], img: [0, 0], use: [0, 0], fin: [0, 0] };
const LN_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const LN_KIND = ['shape', 'img', 'use'];
function LN_Q(kind, seed) {
  let s = (seed * 7919 + 101) % 2147483646 + 1; const R = () => (s = s * 16807 % 2147483647) / 2147483647, I = (n) => Math.floor(R() * n);
  const shuf = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = I(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const NM = { pm: '평면거울', cm: '볼록 거울', vm: '오목 거울', cl: '볼록 렌즈', vl: '오목 렌즈' };
  const make = (good, pool) => { const o = shuf([good].concat(shuf(pool.filter((k) => k !== good)).slice(0, 2))); return { opts: o.map((k) => NM[k]), ans: o.indexOf(good) }; };
  if (kind === 'shape') { const k = Object.keys(NM)[I(5)]; return Object.assign({ kind, k, q: '옆에서 자른 모양이에요', sub: '무엇일까? (빛은 왼쪽에서, 빗금은 뒷면)', why: '거울은 빛을 받는 면, 렌즈는 가운데 두께를 봐요.', hint: '빗금이 있으면 거울, 투명하면 렌즈예요.' }, make(k, k === 'cl' || k === 'vl' ? ['cl', 'vl', 'cm', 'vm'] : ['pm', 'cm', 'vm', 'cl'])); }
  if (kind === 'img') { const c = [['cm', 440, '거울', '멀리 놓았더니'], ['vm', 60, '거울', '아주 가까이 놓았더니'], ['vm', 440, '거울', '멀리 놓았더니'], ['cl', 60, '렌즈', '아주 가까이 놓았더니'], ['cl', 440, '렌즈', '멀리 놓았더니'], ['vl', 440, '렌즈', '멀리 놓았더니']][I(6)], k = c[0];
    const pool = c[2] === '거울' ? ['pm', 'cm', 'vm'] : ['cl', 'vl'];
    const o = c[2] === '거울' ? shuf(['pm', 'cm', 'vm']) : shuf(['cl', 'vl']);
    return { kind, k, u: c[1], q: '양초를 ' + c[3] + ' 이렇게 보여요', sub: '어느 ' + c[2] + '일까? (점선은 실제 크기)', opts: o.map((x) => NM[x]), ans: o.indexOf(k), why: '볼록 거울·오목 렌즈는 늘 작고 바로, 오목 거울·볼록 렌즈는 거리에 따라 달라요.', hint: '바로 섰는지, 크기가 어떤지 차례로 봐요.' }; }
  if (kind === 'use') { const u = [['cm', '굽은 길의 안전 거울'], ['pm', '전신 거울'], ['vm', '치과에서 이를 크게 보는 거울'], ['cl', '작은 글씨를 키워 보는 확대경'], ['vl', '근시용 안경'], ['cm', '자동차 옆 거울'], ['cl', '현미경의 렌즈']][I(7)], k = u[0];
    return Object.assign({ kind, q: '이것에는 무엇이 쓰일까?', sub: '넓게 볼까, 크게 볼까, 그대로 볼까?', use: u[1], why: '넓게 보면 볼록 거울, 가까이 크게 보면 오목 거울·볼록 렌즈예요.', hint: '넓게 보려는지, 크게 보려는지 생각해요.' }, make(k, k === 'cl' || k === 'vl' ? ['cl', 'vl', 'cm', 'pm'] : ['pm', 'cm', 'vm', 'vl'])); }
  const moving = I(2) === 0, good = moving ? '오목 거울, 볼록 렌즈' : '볼록 거울, 오목 렌즈', opts = shuf(['오목 거울, 볼록 렌즈', '볼록 거울, 오목 렌즈', '오목 거울, 오목 렌즈']);
  return { kind: 'fin', moving, q: moving ? '가까이선 크고 바로, 멀리선 거꾸로' : '가까이서도 멀리서도 작고 바로', sub: '이런 상이 보이는 것끼리 고르면?', opts, ans: opts.indexOf(good), why: '실험 기록처럼 두 무리로 나뉘어요.', hint: '돋보기와 근시 안경을 떠올려 봐요.' };
}
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="lens"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="lens"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const LNG = { gate: true, id: 'lens', n: 4, title: '요술 거울 대소동', link: '4차시 거울과 렌즈',
  how: '반 전체가 요술 거울 대왕과 싸워요. 문제를 읽고 알맞은 답을 눌러요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 볼록 렌즈는 늘 크게 보인다고 생각해서 틀렸어요. 멀리 있는 것은 거꾸로 보인다는 걸 떠올릴래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !LNG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !LNG._hooked) { LNG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== LNG._lastHp) { LNG._lastHp = h; LNG._fresh = true; } }); }
    LNG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 알맞은 답을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.sel = -1; } } if (this.fbT > 0) this.fbT -= dt;
      if (LNG._fresh) { LNG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 요술 거울 대왕을 물리쳤어요!' : '대마왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (LNG._pracDone) return; LNG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : LN_KIND[(this.team + this.qn) % 3];
    this.q = LN_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  btn(i) { const n = this.q.opts.length, w = (1068 - (n - 1) * 16) / n; return { x: 16 + i * (w + 16), y: 478, w, h: 108 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = LN_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.1; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('요술 거울 대왕을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 1.3; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  devil(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    cx.fillStyle = '#c9a46a'; cx.beginPath(); cx.ellipse(0, -6, 44, 54, 0, 0, 6.2832); cx.fill(); cx.fillRect(-9, 44, 18, 20);
    const g = cx.createLinearGradient(-30, -50, 30, 40); g.addColorStop(0, '#cfe8ff'); g.addColorStop(1, '#6e4bb0'); cx.fillStyle = g; cx.beginPath(); cx.ellipse(0, -6, 35, 45, 0, 0, 6.2832); cx.fill();
    cx.fillStyle = '#1c1c1e'; [-13, 13].forEach((a) => { cx.beginPath(); cx.arc(a, -14, 5, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(-23, -30); cx.lineTo(-6, -22); cx.moveTo(23, -30); cx.lineTo(6, -22); cx.moveTo(-14, 12); cx.quadraticCurveTo(0, 24, 14, 12); cx.stroke(); cx.restore(); },
  /* 둥근 틀 안에 보이는 모습: m>0 바로, m<0 거꾸로, 크기는 |m| × 실제 양초(높이 104) */
  round1(x, y, R, col, m) { const h = 104 * Math.abs(m); cx.save(); cx.beginPath(); cx.arc(x, y, R, 0, 6.2832); cx.fillStyle = '#1d3552'; cx.fill(); cx.clip(); cx.translate(x, y); if (m < 0) cx.scale(1, -1); window.LT3.candle(cx, 0, h / 2, h, true); cx.restore(); cx.strokeStyle = col; cx.lineWidth = 10; cx.beginPath(); cx.arc(x, y, R, 0, 6.2832); cx.stroke(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q, L = window.LT4; if (!q || !L) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; LN_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 114); cx.scale(.66, .66); this.devil(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '요술 거울 대왕을 물리쳤어요!' : '요술 거울 대왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; LN_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { LN_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    text(q.q, 550, 204, '#fff', 34, 'center'); text(q.sub, 550, 248, '#ffd60a', 28, 'center');
    cx.fillStyle = '#16253a'; LN_RR(140, 268, 820, 196, 16); cx.fill();
    if (q.kind === 'shape') L.prof(cx, q.k, 550, 366, 168);
    else if (q.kind === 'img') { const near = q.u < 200, sz = (m) => Math.sign(m) * Math.max(.46, Math.min(1.5, Math.abs(m)));
      this.round1(400, 366, 94, q.k === 'cl' || q.k === 'vl' ? '#d6efff' : '#c9a46a', near ? sz(1.3) : sz(q.k === 'cm' || q.k === 'vl' ? .45 : -.55));
      cx.save(); cx.setLineDash([9, 8]); cx.strokeStyle = 'rgba(255,255,255,.65)'; cx.lineWidth = 3; cx.strokeRect(640, 310, 56, 112); cx.restore(); window.LT3.candle(cx, 668, 418, 104, true, .45); text('실제 크기', 668, 452, '#cfe0ff', 22, 'center'); }
    else if (q.kind === 'use') text(q.use, 550, 378, '#cfe0ff', 40, 'center');
    else { this.round1(330, 352, 76, '#8fa4c2', q.moving ? 1.15 : .62); this.round1(770, 352, 76, '#8fa4c2', q.moving ? -.55 : .46);
      text('가까이', 330, 456, '#cfe0ff', 24, 'center'); text('멀리', 770, 456, '#cfe0ff', 24, 'center'); text('▶', 550, 364, '#cfe0ff', 40, 'center'); }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel;
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      cx.fillStyle = bg; LN_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && this.fb.ok && i === q.ans ? ' ✓' : ''), bt.x + bt.w / 2, bt.y + 66, '#fff', q.kind === 'fin' ? 27 : 34, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.lens = function () {
  const nm = { shape: '모양으로 나누기', img: '상을 보고 알아내기', use: '쓰임새', fin: '가까이·멀리 비교' },
    tip = { shape: '빗금(거울)인지 투명(렌즈)인지 먼저, 다음에 가운데 모양을 봐요.', img: '바로·거꾸로를 먼저, 다음에 크기를 봐요.', use: '넓게 볼지 크게 볼지 생각해요.', fin: '볼록 거울·오목 렌즈와 오목 거울·볼록 렌즈, 두 무리로 기억해요.' };
  let worst = null, wr = 0; Object.keys(LN_STAT).forEach((k) => { const s = LN_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '모양과 상의 특징을 잘 연결했어요.' };
};

/* ---------- 빛과 파동 5차시 · 숨은 색 탐정 (사건 추리: 조명 카드를 적게 열고 물체의 진짜 색 알아맞히기) ----------
   빨간·초록·파란 조명 아래 모습만 보여 줌. 까닭이 하나로 정해질 만큼 열고 맞히면 5 − 연 장수, 근거가 모자란데 맞히면 1점, 틀리면 −1.
   60초, 첫 사건은 연습. 색에는 늘 이름을 함께 씀. 그림 도구는 lt5-core.js(LT5) */
const HUE_STAT = { R: 0, G: 0, B: 0, W: 0, K: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="hue"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="hue"] .ghud,.gm[data-game="hue"] .ghud *{font-size:30px!important}.gm[data-game="hue"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="hue"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="hue"] .gnote{font-size:24px}.gm[data-game="hue"] .gside .small{font-size:23px}' +
    '.gm[data-game="hue"] .gb{min-height:68px;font-size:26px}.gm[data-game="hue"].playing .ghow{display:none}' +
    '#sc-game[data-game="hue"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="hue"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const HUE_C = ['R', 'G', 'B', 'W', 'K'];
const HUE_L = ['R', 'G', 'B'];
const HUE = { gate: true, id: 'hue', title: '숨은 색 탐정', link: '5차시 물체의 색',
  how: '① 흰색 빛 아래에서 이 물체는 무슨 색일까요? ② 조명 카드를 눌러 그 조명 아래 모습을 봐요(적게 열수록 점수가 커요). ③ 진짜 색을 골라요. 첫 사건은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 두 장만 열어도 알 수 있는 경우가 많아요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 검게 보인 한 장만 보고 검은색이라고 골랐어요. 다른 조명도 켜 봐야 했어요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); },
  cardB(i) { return { x: 20 + i * 357, y: 320, w: 346, h: 122 }; },
  ansB(i) { return { x: 20 + i * 214, y: 484, w: 204, h: 96 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    cx.fillStyle = 'rgba(6,10,16,.95)'; cx.beginPath(); cx.roundRect(190, 190, 720, 240, 24); cx.fill(); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.stroke();
    this.fit('숨은 색 탐정', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !HUE._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in HUE_STAT) HUE_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.t = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 조명을 켜 보고 진짜 색을 골라요.' : '조명을 적게 켜고 알아내요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '알아낸 물체 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (HUE._pracDone) return; HUE._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.open = {};
    if (!this.bag.length) this.bag = HUE_C.slice().sort(() => Math.random() - .5);
    let c = this.prac ? 'R' : this.bag.pop(); if (!this.prac && c === this.last) c = HUE_C[(HUE_C.indexOf(c) + 1) % 5];
    this.last = c; this.C = c; this.obj = ['berry', 'cactus', 'pot', 'cup'][Math.floor(Math.random() * 4)];
  },
  enough() { const L = window.LT5; return HUE_C.filter((c) => HUE_L.every((l) => !this.open[l] || L.look(c, l) === L.look(this.C, l))).length === 1; },
  answer(i) {
    const ok = HUE_C[i] === this.C, n = Object.keys(this.open).length, en = this.enough(), add = ok ? (en ? 5 - n : 1) : -1, N = window.LT5.NAME;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else HUE_STAT[this.C]++; }
    this.res = { ok, i }; this.pause = ok ? 2.6 : 4;
    const why = this.C === 'W' ? '흰 물체는 모든 조명의 색으로 보여요.' : this.C === 'K' ? '검은 물체는 어느 조명에서도 검게 보여요.' : N[this.C] + ' 물체는 ' + N[this.C] + ' 빛에서만 색이 보여요.';
    msg(ok ? (en ? '해결! +' + add + '점 ' : '맞았지만 증거가 모자라요. +1점 ') + why : why, ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.C || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.cardB(i))) { this.open[HUE_L[i]] = true; return; }
    for (let i = 0; i < 5; i++) if (hit(this.ansB(i))) { this.answer(i); return; }
  },
  /* 물체를 겉보기 색 하나로 그림 */
  thing(x, y, col, hidden) {
    const L = window.LT5;
    cx.save(); cx.translate(x, y);
    const g = col ? L.fill(cx, col, 0, 0, 60) : '#3a4358';
    cx.fillStyle = g; cx.strokeStyle = 'rgba(180,200,235,.6)'; cx.lineWidth = 2.5; cx.beginPath();
    if (this.obj === 'berry') cx.arc(0, 0, 60, 0, 6.2832);
    else if (this.obj === 'cactus') { cx.roundRect(-24, -62, 48, 124, 24); cx.roundRect(-58, -26, 26, 58, 13); cx.roundRect(32, -44, 26, 58, 13); }
    else if (this.obj === 'pot') { cx.moveTo(-58, -44); cx.lineTo(58, -44); cx.lineTo(40, 58); cx.lineTo(-40, 58); cx.closePath(); }
    else { cx.roundRect(-44, -50, 88, 108, 16); cx.moveTo(44, -22); cx.arc(46, 2, 24, -1.45, 1.45); }
    cx.fill(); cx.stroke(); cx.restore();
    if (hidden) this.fit('?', x, y + 20, 80, 56, '#ffd60a', 900);
  },
  draw() {
    const k = this.k(), L = window.LT5; cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#06080d'; cx.fillRect(0, 0, 1100, 619);
    if (!this.C || !L) { cx.restore(); return; }
    this.thing(550, 160, this.res ? this.C : null, !this.res);
    this.fit(this.res ? '흰색 빛 아래 : ' + L.NAME[this.C] : '흰색 빛 아래에서는 무슨 색?', 550, 280, 700, 32, '#fff', 900);
    const LN = { R: '빨간 조명', G: '초록 조명', B: '파란 조명' };
    for (let i = 0; i < 3; i++) {
      const b = this.cardB(i), l = HUE_L[i], on = this.res || this.open[l], a = L.look(this.C, l);
      this.box(b.x, b.y, b.w, b.h, on ? '#1b2537' : '#22406e', L.HEX[l]);
      this.fit(LN[l], b.x + b.w / 2, b.y + 44, b.w - 24, 30, L.HEX[l], 900);
      if (on) { cx.fillStyle = L.fill(cx, a, b.x + 70, b.y + 84, 24); cx.beginPath(); cx.arc(b.x + 70, b.y + 84, 24, 0, 7); cx.fill(); cx.strokeStyle = '#8fa4c2'; cx.lineWidth = 2; cx.stroke(); this.fit(a === 'K' ? '검게 보임' : L.NAME[a] + '으로 보임', b.x + 208, b.y + 94, 220, 28, '#fff', 800); }
      else this.fit('눌러서 켜기', b.x + b.w / 2, b.y + 92, b.w - 24, 28, '#e4f0ff', 800);
    }
    for (let i = 0; i < 5; i++) {
      const b = this.ansB(i), c = HUE_C[i], r = this.res, right = r && c === this.C, wrong = r && r.i === i && !r.ok;
      this.box(b.x, b.y, b.w, b.h, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#2c2c2e', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#8e8e93');
      cx.fillStyle = L.HEX[c]; cx.fillRect(b.x + 62, b.y + 14, 80, 22); cx.strokeStyle = '#fff'; cx.lineWidth = 2; cx.strokeRect(b.x + 62, b.y + 14, 80, 22);
      this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + L.NAME[c], b.x + b.w / 2, b.y + 76, b.w - 16, 32, '#fff', 900);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.hue = function () {
  const S = HUE_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '반사하는 빛으로 색을 잘 찾았어요.' };
  return top === 'W' ? { weak: '흰 물체', hint: '흰 물체는 켠 조명의 색으로 보여요.' } : top === 'K' ? { weak: '검은 물체', hint: '한 조명에서 검게 보인 것만으로는 몰라요. 세 조명에서 모두 검어야 검은 물체예요.' } : { weak: '색이 있는 물체', hint: '자기 색과 같은 빛이 있을 때만 색이 보여요.' };
};

/* ---------- 빛과 파동 6차시 · 색 조율사 (손맛 조준: 빨강·초록·파랑 단추를 꾹 눌러 빛의 세기를 올려 목표 색 만들기) ----------
   누르는 동안 세기가 0→100 으로 오르고 다시 0 으로 내려옴. 손을 떼면 멈춤. 다시 누르면 처음부터.
   세 빛 가운데 가장 많이 어긋난 값이 12 이하 5점 · 25 이하 3점 · 40 이하 1점. 5점이 아니면 한 번 더(−1점). 60초, 첫 판은 연습.
   목표의 세기 값은 비교한 뒤에만 보임 */
const RGB_STAT = { one: 0, two: 0, ratio: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="rgb"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="rgb"] .ghud,.gm[data-game="rgb"] .ghud *{font-size:30px!important}.gm[data-game="rgb"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="rgb"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="rgb"] .gnote{font-size:24px}.gm[data-game="rgb"] .gside .small{font-size:23px}' +
    '.gm[data-game="rgb"] .gb{min-height:68px;font-size:26px}.gm[data-game="rgb"].playing .ghow{display:none}' +
    '#sc-game[data-game="rgb"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="rgb"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const RGB_GOAL = [['노란색', [100, 100, 0], 'two'], ['청록색', [0, 100, 100], 'two'], ['자홍색', [100, 0, 100], 'two'], ['흰색', [100, 100, 100], 'two'], ['주황색', [100, 50, 0], 'ratio'], ['보라색', [50, 0, 100], 'ratio'], ['연두색', [50, 100, 0], 'ratio'], ['하늘색', [50, 75, 100], 'ratio'], ['어두운 노란색', [50, 50, 0], 'ratio'], ['분홍색', [100, 50, 75], 'ratio']];
const RGB_N = ['빨간색', '초록색', '파란색'], RGB_P = ['#ff0000', '#00ff00', '#0000ff'];
const RGBG = { gate: true, id: 'rgb', title: '색 조율사', link: '6차시 빛의 합성',
  how: '① 빨강·초록·파랑 단추를 꾹 눌러 빛의 세기를 올리고, 원하는 곳에서 손을 떼요. ② 세 빛을 맞춰 목표 색과 같게 만들어요. ③ [비교하기]를 눌러요. 첫 판은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 목표 색에 가까울수록 커요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 주황색을 만들 때 초록색을 너무 많이 켰어요. 다음에는 빨간색은 다 켜고 초록색은 절반쯤 켤래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 3; cx.stroke(); },
  btn(i) { return { x: 24 + i * 268, y: 470, w: 252, h: 110 }; },
  goBtn() { return { x: 838, y: 470, w: 238, h: 110 }; },
  nextBtns() { return [{ x: 290, y: 536, w: 250, h: 62 }, { x: 560, y: 536, w: 250, h: 62 }]; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box({ x: 190, y: 190, w: 720, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('색 조율사', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !RGBG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in RGB_STAT) RGB_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 단추를 꾹 눌러 봐요.' : '어떤 빛을 얼마나 켤까요?', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.hold >= 0) { this.ph2 = (this.ph2 + dt * 55) % 200; this.v[this.hold] = Math.round(this.ph2 <= 100 ? this.ph2 : 200 - this.ph2); }
      if (this.res && this.res.wait > 0) { this.res.wait -= dt; if (this.res.wait <= 0) { if (this.prac) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac && !this.res) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞춘 색 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (RGBG._pracDone) return; RGBG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.hold = -1; this.v = [0, 0, 0]; this.tries = 0; this.got = 0;
    if (!this.bag.length) { this.bag = RGB_GOAL.slice().sort(() => Math.random() - .5); }
    this.G = this.prac ? RGB_GOAL[0] : this.bag.pop();
  },
  judge() {
    const d = Math.max(...this.v.map((x, i) => Math.abs(x - this.G[1][i]))), pts = d <= 12 ? 5 : d <= 25 ? 3 : d <= 40 ? 1 : 0;
    this.tries++; const val = this.tries > 1 ? Math.max(0, pts - 1) : pts, add = Math.max(0, val - this.got); this.got += add;
    const retry = !this.prac && this.tries < 2 && pts < 5;
    if (!this.prac) { this.score += add; if (!retry) { if (this.got) this.hit++; if (pts < 3) RGB_STAT[this.G[2]]++; } }
    this.res = { pts, add, retry, wait: retry ? 0 : pts === 5 ? 2.2 : 3.6 };
    msg(pts === 5 ? '거의 똑같아요! +' + add + '점' : (pts ? '가까워요 +' + add + '점. ' : '') + '아래 눈금을 비교해 봐요.', pts ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.G) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    if (this.res) { if (this.res.retry) { const [a, b] = this.nextBtns(); if (hit(a)) { this.res = null; msg('세기를 다시 맞춰요.', ''); } else if (hit(b)) { if (this.got) this.hit++; if (this.res.pts < 3) RGB_STAT[this.G[2]]++; this.next(); msg(''); } } return; }
    for (let i = 0; i < 3; i++) if (hit(this.btn(i))) { this.hold = i; this.ph2 = 0; this.v[i] = 0; return; }
    if (hit(this.goBtn())) this.judge();
  },
  up() { this.hold = -1; },
  draw() {
    const k = this.k(), L = window.LT6; cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '색 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const G0 = this.G; if (!G0 || !L) { cx.restore(); return; }
    this.fit('목표 : ' + G0[0], 250, 92, 420, 40, '#fff', 900); this.fit('내가 만든 색', 640, 92, 300, 34, '#cfe0ff', 800);
    cx.fillStyle = L.rgb(...G0[1]); cx.beginPath(); cx.roundRect(90, 112, 320, 210, 22); cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 3; cx.stroke();
    cx.fillStyle = L.rgb(...this.v); cx.beginPath(); cx.roundRect(480, 112, 320, 210, 22); cx.fill(); cx.stroke();
    L.pixel(cx, 860, 112, 180, 210, ...this.v); this.fit('화소', 950, 352, 160, 28, '#cfe0ff');
    for (let i = 0; i < 3; i++) {
      const b = this.btn(i), x = b.x, w = b.w, y = 390;
      cx.fillStyle = '#1b2433'; cx.beginPath(); cx.roundRect(x, y, w, 34, 10); cx.fill(); cx.fillStyle = RGB_P[i]; if (this.v[i] > 0) { cx.beginPath(); cx.roundRect(x, y, w * this.v[i] / 100, 34, 10); cx.fill(); }
      if (this.res) { const tx = x + 6 + (w - 12) * G0[1][i] / 100; cx.strokeStyle = '#fff'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(tx, y - 8); cx.lineTo(tx, y + 42); cx.stroke(); }
      this.fit(RGB_N[i] + ' ' + this.v[i] + (this.res ? ' / 목표 ' + G0[1][i] : ''), x + w / 2, 462, w, 26, '#fff', 800);
      if (!this.res) { this.box(b, this.hold === i ? '#3a4d70' : '#1d2a40', i === 2 ? '#6c8cff' : RGB_P[i]); this.fit(RGB_N[i], x + w / 2, b.y + 48, w - 16, 36, '#fff', 900); this.fit('꾹 누르기', x + w / 2, b.y + 88, w - 16, 26, '#cfe0ff', 700); }
    }
    if (!this.res) { this.box(this.goBtn(), '#0a84ff'); this.fit('비교하기', 957, 537, 220, 36, '#fff', 900); }
    else {
      this.fit(this.res.pts === 5 ? '거의 똑같아요! +' + this.res.add + '점' : this.res.pts ? '가까워요! +' + this.res.add + '점' : '조금 달라요', 550, 516, 700, 32, this.res.pts ? '#7cf29a' : '#ffb4a8', 900);
      if (this.res.retry) this.nextBtns().forEach((b, i) => { this.box(b, i ? '#2c2c2e' : '#0a84ff'); this.fit(i ? '다음 색' : '한 번 더 (−1점)', b.x + b.w / 2, b.y + 42, b.w - 16, 30, '#fff', 900); });
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.rgb = function () {
  const S = RGB_STAT;
  if (S.ratio && S.ratio >= S.two) return { weak: '밝기 비율이 다른 색', hint: '가장 센 빛을 먼저 정하고, 나머지는 그보다 얼마나 약해야 할지 정해요.' };
  if (S.two) return { weak: '두세 빛의 합성', hint: '노란색은 빨강+초록, 청록색은 초록+파랑, 자홍색은 파랑+빨강이에요.' };
  return { hint: '빛의 합성을 잘 맞췄어요.' };
};

/* ---------- 빛과 파동 7차시 · 파도 관측소 (확신 걸기: 확신 1·2·3을 걸고 답. 맞히면 +건 수, 틀리면 −(건 수 − 1)) ----------
   문제: 물 위의 점은 어떻게 움직일까 · 진폭 비교 · 파장 비교 · 진동수 비교(실제로 흔들림) · 파장/진폭을 나타낸 화살표 고르기
   점의 움직임은 답한 뒤에만 보임. 60초, 연습 2문제 */
const SURF_STAT = { move: 0, amp: 0, len: 0, freq: 0, mark: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="surf"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="surf"] .ghud,.gm[data-game="surf"] .ghud *{font-size:30px!important}.gm[data-game="surf"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="surf"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="surf"] .gnote{font-size:24px}.gm[data-game="surf"] .gside .small{font-size:23px}' +
    '.gm[data-game="surf"] .gb{min-height:68px;font-size:26px}.gm[data-game="surf"].playing .ghow{display:none}' +
    '#sc-game[data-game="surf"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="surf"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const SURF = { gate: true, id: 'surf', title: '파도 관측소', link: '7차시 파동의 발생',
  how: '① 확신 1·2·3 가운데 하나를 걸어요. ② 답을 골라요. 맞히면 건 만큼 얻고, 틀리면 (건 수 − 1)점을 잃어요. 모눈 한 칸은 모두 같아요. 첫 두 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 확실할 때 크게 걸어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 마루에서 골까지를 진폭으로 골라서 틀렸어요. 다음에는 진동 중심에서부터 재 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); },
  bet(i) { return { x: 300 + i * 190, y: 440, w: 170, h: 66 }; },
  ans(i) { const n = this.Q.opts.length, w = (1060 - (n - 1) * 14) / n; return { x: 20 + i * (w + 14), y: 522, w, h: 82 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box({ x: 190, y: 190, w: 720, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('파도 관측소', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !SURF._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in SURF_STAT) SURF_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = []; this.t = 0;
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신을 먼저 걸어요.' : '확신을 먼저 걸고 답을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.t += dt;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (SURF._pracDone) return; SURF._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  make(kind) {
    const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), mix = (a) => a.sort(() => Math.random() - .5);
    if (kind === 'move') {
      const opts = mix(['제자리에서 위아래로', '오른쪽으로 떠내려가요', '왼쪽으로 떠내려가요']);
      return { kind, A: R(2, 3), L: R(8, 10), px: R(10, 16), text: '물결이 오른쪽으로 퍼져요. 물에 뜬 공은?', opts, a: opts.indexOf('제자리에서 위아래로') };
    }
    if (kind === 'amp' || kind === 'len') {
      /* 진폭과 파장을 따로 정해, 하나가 크다고 다른 것도 크지 않게 */
      const same = Math.random() < .2, A = mix([1, 2, 3]).slice(0, 2), L = mix([4, 6, 10]).slice(0, 2);
      if (same) { if (kind === 'amp') A[1] = A[0]; else L[1] = L[0]; }
      const v = kind === 'amp' ? A : L;
      return { kind, A, L, text: kind === 'amp' ? '진폭이 더 큰 파동은?' : '파장이 더 긴 파동은?', opts: ['가', '나', '같아요'], a: v[0] > v[1] ? 0 : v[0] < v[1] ? 1 : 2 };
    }
    if (kind === 'freq') {
      const same = Math.random() < .2, f = mix([.5, 1, 1.5]).slice(0, 2); if (same) f[1] = f[0];
      const A = mix([40, 80]);
      return { kind, f, A, text: '두 공이 흔들려요. 진동수가 더 큰 쪽은?', opts: ['가', '나', '같아요'], a: f[0] > f[1] ? 0 : f[0] < f[1] ? 1 : 2 };
    }
    const want = Math.random() < .5 ? 'len' : 'amp', order = mix(['len', 'amp', 'half', 'double']);
    return { kind: 'mark', want, order, text: (want === 'len' ? '파장' : '진폭') + '을 나타낸 화살표는?', opts: ['㉠', '㉡', '㉢', '㉣'], a: order.indexOf(want) };
  },
  next() {
    this.round++; this.res = null; this.stake = 0; this.t = 0;
    if (!this.bag.length) this.bag = ['move', 'amp', 'len', 'freq', 'mark'].sort(() => Math.random() - .5);
    this.Q = this.make(this.prac ? (this.round === 1 ? 'amp' : 'mark') : this.bag.pop());
  },
  answer(i) {
    if (!this.stake) { msg('먼저 확신 1·2·3 가운데 하나를 걸어요.', 'no'); return; }
    const Q = this.Q, ok = i === Q.a, add = ok ? this.stake : -(this.stake - 1);
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else SURF_STAT[Q.kind]++; }
    this.res = { ok, i }; this.pause = ok ? 2.4 : 4.2; this.t = 0;
    const why = Q.kind === 'move' ? '매질은 제자리에서 진동해요.' : Q.kind === 'amp' ? '진폭은 중심에서 마루까지의 높이예요.' : Q.kind === 'len' ? '파장은 마루에서 다음 마루까지예요.' : Q.kind === 'freq' ? '같은 시간에 더 여러 번 흔들리는 쪽이에요.' : (Q.want === 'len' ? '마루에서 이웃한 마루까지예요.' : '진동 중심에서 마루까지예요.');
    msg((ok ? '정답! +' + this.stake + '점 ' : '아쉬워요' + (add ? ' ' + add + '점. ' : '. ')) + why, ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.bet(i))) { this.stake = i + 1; return; }
    for (let i = 0; i < this.Q.opts.length; i++) if (hit(this.ans(i))) { this.answer(i); return; }
  },
  grid(x0, y0, nx, ny, g) { cx.strokeStyle = 'rgba(255,255,255,.1)'; cx.lineWidth = 1.5; for (let i = 0; i <= nx; i++) { cx.beginPath(); cx.moveTo(x0 + i * g, y0); cx.lineTo(x0 + i * g, y0 + ny * g); cx.stroke(); } for (let j = 0; j <= ny; j++) { cx.beginPath(); cx.moveTo(x0, y0 + j * g); cx.lineTo(x0 + nx * g, y0 + j * g); cx.stroke(); } },
  mid(x0, x1, y) { cx.save(); cx.setLineDash([12, 9]); cx.strokeStyle = '#ffd60a'; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(x0, y); cx.lineTo(x1, y); cx.stroke(); cx.restore(); },
  wave(x0, x1, y, A, L, ph) { cx.strokeStyle = '#59c8ff'; cx.lineWidth = 6; cx.beginPath(); for (let x = x0; x <= x1; x += 3) { const v = y - A * Math.sin(6.2831853 * ((x - x0) / L - ph)); if (x > x0) cx.lineTo(x, v); else cx.moveTo(x, v); } cx.stroke(); },
  ball(x, y, col) { cx.fillStyle = col; cx.beginPath(); cx.arc(x, y, 19, 0, 7); cx.fill(); cx.strokeStyle = '#fff'; cx.lineWidth = 3; cx.stroke(); },
  arr(x, y, x2, y2, col) { const a = Math.atan2(y2 - y, x2 - x); cx.strokeStyle = col; cx.fillStyle = col; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x2, y2); cx.stroke(); for (const [px, py, d] of [[x2, y2, a], [x, y, a + Math.PI]]) { cx.beginPath(); cx.moveTo(px, py); cx.lineTo(px - 15 * Math.cos(d - .45), py - 15 * Math.sin(d - .45)); cx.lineTo(px - 15 * Math.cos(d + .45), py - 15 * Math.sin(d + .45)); cx.closePath(); cx.fill(); } },
  scene() {
    const Q = this.Q, r = this.res;
    if (Q.kind === 'move') {
      const g = 40, x0 = 70, y = 260, ph = r ? this.t * .45 : 0, bx = x0 + Q.px * g, L = Q.L * g, by = y - Q.A * g * Math.sin(6.2831853 * ((bx - x0) / L - ph));
      this.grid(x0, 100, 24, 8, g); this.mid(x0, x0 + 24 * g, y); this.wave(x0, x0 + 24 * g, y, Q.A * g, L, ph);
      if (r) { cx.save(); cx.setLineDash([8, 8]); cx.strokeStyle = '#7cf29a'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(bx, y - Q.A * g); cx.lineTo(bx, y + Q.A * g); cx.stroke(); cx.restore(); }
      this.ball(bx, by - 8, '#ff8a3d'); this.arr2(440, 404, 660, 404);
    } else if (Q.kind === 'amp' || Q.kind === 'len') {
      [0, 1].forEach((i) => { const g = 26, y = 180 + i * 172, x0 = 100; this.grid(x0, y - 78, 36, 6, g); this.mid(x0, x0 + 36 * g, y); this.wave(x0, x0 + 36 * g, y, Q.A[i] * g, Q.L[i] * g, 0); this.fit(['가', '나'][i], 56, y + 14, 60, 40, '#fff', 900); });
    } else if (Q.kind === 'freq') {
      [0, 1].forEach((i) => { const x = 370 + i * 360, y = 262, v = y - Q.A[i] * Math.sin(6.2831853 * Q.f[i] * this.t); cx.strokeStyle = 'rgba(255,255,255,.3)'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(x, y - 100); cx.lineTo(x, y + 100); cx.stroke(); this.mid(x - 110, x + 110, y); this.ball(x, v, '#59c8ff'); this.fit(['가', '나'][i], x, 400, 80, 42, '#fff', 900); });
    } else {
      const g = 40, x0 = 150, y = 272, A = 3 * g, L = 8 * g, c1 = x0 + L / 4, c2 = c1 + L, tr = x0 + L * 3 / 4, c3 = c2 + L;
      this.grid(x0, 112, 20, 8, g); this.mid(x0, x0 + 20 * g, y); this.wave(x0, x0 + 20 * g, y, A, L, 0);
      const pos = { len: [c1, y - A - 24, c2, y - A - 24, (c1 + c2) / 2, y - A - 40], amp: [c3, y - A, c3, y, c3 + 34, y - A / 2 + 12], half: [c1, y + A + 24, tr, y + A + 24, (c1 + tr) / 2, y + A + 14], double: [tr + L, y - A, tr + L, y + A, tr + L - 34, y + A / 2 + 12] };
      Q.order.forEach((k, i) => { const p = pos[k], col = r && i === Q.a ? '#7cf29a' : '#ffd60a'; this.arr(p[0], p[1], p[2], p[3], col); this.fit(Q.opts[i], p[4], p[5], 50, 34, col, 900); });
    }
  },
  arr2(x, y, x2) { cx.strokeStyle = '#9fd3ff'; cx.fillStyle = '#9fd3ff'; cx.lineWidth = 7; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x2 - 14, y); cx.stroke(); cx.beginPath(); cx.moveTo(x2 + 8, y); cx.lineTo(x2 - 16, y - 13); cx.lineTo(x2 - 16, y + 13); cx.closePath(); cx.fill(); },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.Q) { cx.restore(); return; }
    this.scene();
    this.fit(this.Q.text, 550, 72, 1040, 32, '#fff', 900);
    this.fit('확신 걸기', 190, 484, 200, 32, '#ffd60a', 900);
    for (let i = 0; i < 3; i++) { const b = this.bet(i), on = this.stake === i + 1; this.box(b, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#8e8e93'); this.fit((i + 1) + ' 걸기', b.x + b.w / 2, b.y + 44, b.w - 12, 30, on ? '#000' : '#fff', 900); }
    this.Q.opts.forEach((o, i) => { const b = this.ans(i), r = this.res, right = r && i === this.Q.a, wrong = r && r.i === i && !r.ok; this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#0a84ff', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#fff'); this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + o, b.x + b.w / 2, b.y + 53, b.w - 16, 34, '#fff', 900); });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.surf = function () {
  const S = SURF_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '파동의 모습을 잘 읽었어요.' };
  return { move: { weak: '매질의 움직임', hint: '파동은 나아가도 물은 제자리에서 오르내려요.' }, amp: { weak: '진폭 비교', hint: '진동 중심에서 마루까지의 높이를 비교해요.' }, len: { weak: '파장 비교', hint: '마루에서 다음 마루까지 몇 칸인지 세어요.' }, freq: { weak: '진동수', hint: '흔들리는 폭이 아니라 같은 시간에 몇 번 흔들리는지 봐요.' }, mark: { weak: '파장과 진폭 찾기', hint: '파장은 옆으로 마루에서 마루, 진폭은 중심에서 마루까지예요.' } }[top];
};

/* ---------- 빛과 파동 8차시 · 먹통 대왕 물리치기 (반 협동 보스전) ----------
   ▲ 에너지·정보 나누기 · ● 어떤 파동 · ■ 되돌아온 시간으로 깊이 비교, 마지막 한 방 ★ 공기가 없는 곳에서도 전해지는 것.
   60초, 처음 세 문제는 연습 */
const MT_STAT = { sort: [0, 0], wave: [0, 0], echo: [0, 0], fin: [0, 0] };
const MT_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const MT_KIND = ['sort', 'wave', 'echo'];
function MT_Q(kind, seed) {
  let s = (seed * 7919 + 101) % 2147483646 + 1; const R = () => (s = s * 16807 % 2147483647) / 2147483647, I = (n) => Math.floor(R() * n);
  const shuf = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = I(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  if (kind === 'sort') { const u = [['전자레인지로 음식 데우기', 0], ['초음파로 몸속 결석 부수기', 0], ['파도가 바위를 깎기', 0], ['지진파가 건물을 흔들기', 0], ['초음파로 뱃속 아기 살펴보기', 1], ['어군 탐지기로 물고기 찾기', 1], ['친구에게 말 전하기', 1], ['지진파로 땅속 알아보기', 1], ['휴대 전화로 문자 보내기', 1]][I(9)];
    return { kind, big: u[0], q: '무엇을 전달하는 것을 이용할까?', sub: '바꾸려는 것인지, 알리려는 것인지', opts: ['에너지', '정보'], ans: u[1], why: '데우고 부수고 흔드는 건 에너지, 알아내고 알리는 건 정보예요.', hint: '무언가를 바꾸나요, 알아내나요?' }; }
  if (kind === 'wave') { const u = [['전자레인지의 마이크로파', 1], ['휴대 전화의 전파', 1], ['손전등의 빛', 1], ['어군 탐지기의 초음파', 0], ['교실에서 듣는 선생님 목소리', 0], ['몸속 진단 장치의 초음파', 0], ['땅을 따라 건물에 온 흔들림', 2]][I(7)], names = ['소리', '전자기파', '지진파'], o = shuf([0, 1, 2]);
    return { kind, big: u[0], q: '어떤 파동일까?', sub: '무엇이 떨리며 오는 걸까?', opts: o.map((x) => names[x]), ans: o.indexOf(u[1]), why: '초음파는 소리, 마이크로파·전파·빛은 전자기파예요.', hint: '공기나 물의 떨림인지 먼저 생각해요.' }; }
  if (kind === 'echo') { const same = I(5) === 0; let a = 2 + I(5), b = 2 + I(5); while (b === a) b = 2 + I(5); if (same) b = a; const deep = I(2) === 0;
    return { kind, a, b, q: deep ? '더 깊은 곳은?' : '더 얕은 곳은?', sub: '신호가 되돌아오는 데 걸린 시간 (칸이 길수록 오래)', opts: ['가', '나', '같아요'], ans: a === b ? 2 : (a > b) === deep ? 0 : 1, why: '오래 걸릴수록 더 멀리 갔다 온 거예요.', hint: '시간 막대의 길이를 비교해요.' }; }
  const good = ['전등의 빛', '무전기의 전파'][I(2)], bad = shuf(['사람의 목소리', '손뼉 소리', '종소리']).slice(0, 2), o = shuf([good].concat(bad));
  return { kind: 'fin', q: '공기가 없는 곳에서도 전해지는 것은?', sub: '통 속의 공기를 모두 뺐어요', opts: o, ans: o.indexOf(good), why: '전자기파는 매질이 없어도 퍼져 나가요.', hint: '소리는 매질이 있어야 해요.' };
}
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="mute"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="mute"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const MTG = { gate: true, id: 'mute', n: 8, title: '먹통 대왕 물리치기', link: '8차시 파동의 쓰임',
  how: '반 전체가 먹통 대왕과 싸워요. 문제를 읽고 알맞은 답을 눌러요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 초음파로 아기를 보는 것을 에너지라고 골라서 틀렸어요. 알아내려는 것은 정보라는 걸 떠올릴래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !MTG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !MTG._hooked) { MTG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== MTG._lastHp) { MTG._lastHp = h; MTG._fresh = true; } }); }
    MTG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 알맞은 답을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.sel = -1; } } if (this.fbT > 0) this.fbT -= dt;
      if (MTG._fresh) { MTG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 먹통 대왕을 물리쳤어요!' : '대왕 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (MTG._pracDone) return; MTG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : MT_KIND[(this.team + this.qn) % 3];
    this.q = MT_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0)); this.qn++; this.sel = -1; },
  btn(i) { const n = this.q.opts.length, w = (1068 - (n - 1) * 16) / n; return { x: 16 + i * (w + 16), y: 478, w, h: 108 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = MT_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.1; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('먹통 대왕을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 1.3; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  devil(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    const g = cx.createLinearGradient(-40, -40, 40, 40); g.addColorStop(0, '#8d9ab5'); g.addColorStop(1, '#3b2f55'); cx.fillStyle = g; MT_RR(-44, -40, 88, 88, 26); cx.fill();
    cx.strokeStyle = '#8d9ab5'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(-20, -40); cx.lineTo(-34, -62); cx.moveTo(20, -40); cx.lineTo(34, -62); cx.stroke();
    cx.fillStyle = '#ffd60a'; [-17, 17].forEach((a) => { cx.beginPath(); cx.arc(a, -8, 8, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#fff'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(-22, 24); for (let i = 1; i <= 6; i++) cx.lineTo(-22 + i * 7.4, i % 2 ? 16 : 28); cx.stroke(); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; MT_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 116); cx.scale(.62, .62); this.devil(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '먹통 대왕을 물리쳤어요!' : '먹통 대왕' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; MT_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { MT_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    text(q.q, 550, 204, '#fff', 34, 'center'); text(q.sub, 550, 248, '#ffd60a', 28, 'center');
    cx.fillStyle = '#16253a'; MT_RR(140, 268, 820, 196, 16); cx.fill();
    if (q.big) text(q.big, 550, 378, '#cfe0ff', 40, 'center');
    else if (q.kind === 'echo') [['가', q.a, 320], ['나', q.b, 396]].forEach((v) => { text(v[0], 200, v[2] + 14, '#fff', 38, 'center'); for (let i = 0; i < 7; i++) { cx.fillStyle = i < v[1] ? '#59c8ff' : 'rgba(255,255,255,.1)'; MT_RR(260 + i * 92, v[2] - 20, 84, 40, 8); cx.fill(); } });
    else { cx.strokeStyle = '#9fd3ff'; cx.lineWidth = 5; MT_RR(440, 290, 220, 160, 60); cx.stroke(); cx.fillStyle = '#566179'; MT_RR(512, 380, 76, 56, 10); cx.fill(); cx.beginPath(); cx.fillStyle = '#111a27'; cx.arc(550, 408, 18, 0, 6.2832); cx.fill(); cx.strokeStyle = '#9fd3ff'; cx.lineWidth = 16; cx.beginPath(); cx.moveTo(660, 370); cx.lineTo(730, 370); cx.stroke(); text('공기를 빼요', 810, 380, '#cfe0ff', 26, 'center'); }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel;
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      cx.fillStyle = bg; MT_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && this.fb.ok && i === q.ans ? ' ✓' : ''), bt.x + bt.w / 2, bt.y + 66, '#fff', 34, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.mute = function () {
  const nm = { sort: '에너지와 정보 나누기', wave: '파동의 종류', echo: '되돌아온 시간', fin: '매질' },
    tip = { sort: '무언가를 바꾸면 에너지, 알아내거나 알리면 정보예요.', wave: '초음파는 소리, 전파·빛·마이크로파는 전자기파예요.', echo: '오래 걸릴수록 더 깊어요.', fin: '소리는 매질이 있어야 하고 전자기파는 없어도 돼요.' };
  let worst = null, wr = 0; Object.keys(MT_STAT).forEach((k) => { const s = MT_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '파동의 쓰임을 잘 연결했어요.' };
};

/* ---------- 빛과 파동 9차시 · 파형 맞춤 조준 (손맛 조준) ----------
   ① 「진폭」 단추를 꾹 눌러 위아래 폭을 정하고 → ② 「진동수」 단추를 꾹 눌러 되풀이 횟수를 정함. 점선 목표에 가까울수록 높은 점수.
   각 5·3점, 3점 미만이면 한 번 더(−1점). 연습 1문제 + 60초. 그림은 lt9-core.js(LT9) */
const TUNE_STAT = { amp: 0, freq: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="tune"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="tune"] .ghud,.gm[data-game="tune"] .ghud *{font-size:30px!important}.gm[data-game="tune"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="tune"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="tune"] .gnote{font-size:24px}' +
    '.gm[data-game="tune"] .gb{min-height:68px;font-size:26px}.gm[data-game="tune"].playing .ghow{display:none}' +
    '#sc-game[data-game="tune"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="tune"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const TUNE = { gate: true, id: 'tune', title: '소리 모양 맞춤', link: '9차시 소리의 관찰',
  how: '노란 점선이 목표예요. ① 「진폭」 단추를 꾹 눌러 위아래 폭을 맞추고 떼요. ② 「진동수」 단추를 꾹 눌러 되풀이 횟수를 맞추고 떼요. 아주 가까우면 5점, 가까우면 3점. 첫 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 진동수를 올려야 하는데 진폭만 키웠어요. 다음에는 폭과 되풀이 횟수를 따로 볼래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); },
  BA: { x: 30, y: 512, w: 510, h: 90 }, BF: { x: 560, y: 512, w: 510, h: 90 },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#05100c'; cx.fillRect(0, 0, 1100, 619);
    this.box({ x: 190, y: 190, w: 720, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('소리 모양 맞춤', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !TUNE._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; TUNE_STAT.amp = 0; TUNE_STAT.freq = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.last2 = '';
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 진폭부터 꾹 눌러요.' : '진폭부터 꾹 눌러 맞춰요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.hold === 'a') { this.a += dt * .42 * this.dir; if (this.a >= 1) { this.a = 1; this.dir = -1; } if (this.a <= .06) { this.a = .06; this.dir = 1; } }
      if (this.hold === 'f') { this.f += dt * 2.6 * this.dir; if (this.f >= 9) { this.f = 9; this.dir = -1; } if (this.f <= 1) { this.f = 1; this.dir = 1; } }
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } if (this.res.retry) this.again(); else this.next(); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞춘 모양 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (TUNE._pracDone) return; TUNE._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.try = 0;
    let A, F, g = 0; do { A = [.25, .45, .65, .9][Math.floor(Math.random() * 4)]; F = 2 + Math.floor(Math.random() * 6); g++; } while (A + ':' + F === this.last2 && g < 20);
    this.last2 = A + ':' + F; this.T = { a: A, f: F }; this.again(true);
  },
  again(fresh) { if (!fresh) this.try = 1; this.res = null; this.a = .06; this.f = 1; this.stage = 'a'; this.hold = null; this.dir = 1; },
  down(e) {
    if (this.done || this.res || this.hold) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    if (this.stage === 'a' && hit(this.BA)) { this.hold = 'a'; this.dir = 1; } else if (this.stage === 'f' && hit(this.BF)) { this.hold = 'f'; this.dir = 1; }
  },
  up() {
    if (!this.hold) return; const h = this.hold; this.hold = null;
    if (h === 'a') { this.stage = 'f'; msg('이제 「진동수」를 꾹 눌러요.', ''); return; }
    this.judge();
  },
  judge() {
    const da = Math.abs(this.a - this.T.a), df = Math.abs(this.f - this.T.f);
    const sa = da <= .05 ? 5 : da <= .12 ? 3 : 0, sf = df <= .25 ? 5 : df <= .6 ? 3 : 0;
    let s = Math.min(sa, sf); if (this.try && s) s -= 1;
    const retry = !s && !this.try && !this.prac;
    if (!this.prac) { this.score += s; if (s) this.hit++; else { if (!sa) TUNE_STAT.amp++; if (!sf) TUNE_STAT.freq++; } }
    this.res = { s, retry }; this.pause = s ? 1.8 : 3.2;
    const why = (sa ? '' : (this.a < this.T.a ? '진폭이 작았어요. ' : '진폭이 컸어요. ')) + (sf ? '' : (this.f < this.T.f ? '진동수가 작았어요.' : '진동수가 컸어요.'));
    msg(s ? '좋아요! +' + s + '점' : why + (retry ? ' 한 번 더!' : ''), s ? 'ok' : 'no');
  },
  draw() {
    const k = this.k(), L = window.LT9; cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#05100c'; cx.fillRect(0, 0, 1100, 619);
    if (!this.T || !L) { cx.restore(); return; }
    const M = 282, AM = 180, line = (a, f, col, lw, dash) => { cx.save(); cx.setLineDash(dash || []); cx.strokeStyle = col; cx.lineWidth = lw; cx.beginPath(); for (let x = 30; x <= 1070; x += 2) { const y = M - AM * a * Math.sin(6.2831853 * f * (x - 30) / 1040); if (x > 30) cx.lineTo(x, y); else cx.moveTo(x, y); } cx.stroke(); cx.restore(); };
    cx.strokeStyle = 'rgba(124,242,154,.15)'; cx.lineWidth = 1.5; for (let i = 0; i <= 8; i++) { cx.beginPath(); cx.moveTo(30 + i * 130, 90); cx.lineTo(30 + i * 130, 474); cx.stroke(); }
    cx.strokeStyle = 'rgba(255,255,255,.25)'; cx.beginPath(); cx.moveTo(30, M); cx.lineTo(1070, M); cx.stroke();
    line(this.T.a, this.T.f, '#ffd60a', 6, [14, 10]); line(this.a, this.f, '#7cf29a', 6);
    this.fit('점선(목표)에 내 선(초록)을 맞춰요', 550, 78, 900, 30, '#fff', 900);
    const b = (r, label, on, lit) => { this.box(r, on ? '#ff9f0a' : lit ? '#0a84ff' : '#2c2c2e', lit ? '#fff' : '#8e8e93'); this.fit(label, r.x + r.w / 2, r.y + 57, r.w - 20, 34, '#fff', 900); };
    b(this.BA, '① 진폭: 꾹 눌러요', this.hold === 'a', this.stage === 'a' && !this.res); b(this.BF, '② 진동수: 꾹 눌러요', this.hold === 'f', this.stage === 'f' && !this.res);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.tune = function () {
  const S = TUNE_STAT;
  if (!S.amp && !S.freq) return { hint: '폭과 되풀이 횟수를 잘 맞췄어요.' };
  return S.amp > S.freq ? { weak: '진폭', hint: '가운데 선에서 꼭대기까지의 높이를 비교해요.' } : { weak: '진동수', hint: '같은 시간 동안 산이 몇 개인지 세어요.' };
};

const GAMES = { aim: AIM, cry: CRY, why: WHY, deep: DEEP, lens: LNG, hue: HUE, rgb: RGBG, surf: SURF, mute: MTG, tune: TUNE }; let G = GAMES[root.dataset.game]; if (!G) return;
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
