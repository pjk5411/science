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
  ph: '예) 화면은 광원이라 전등 카드를 안 열어도 됐어요. 다음에는 물체가 광원인지부터 따져 볼래요.',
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
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 증거를 열고 답을 골라요.' : '물체가 광원인지부터 따져 봐요.', '');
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
  if (!S[top]) return { hint: '빛의 길을 잘 따져 봤어요.' };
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

const GAMES = { aim: AIM, why: WHY, deep: DEEP }; let G = GAMES[root.dataset.game]; if (!G) return;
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
