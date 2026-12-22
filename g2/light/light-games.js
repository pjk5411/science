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

const GAMES = { aim: AIM }; let G = GAMES[root.dataset.game]; if (!G) return;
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
