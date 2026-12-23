/* 물질의 구성 단원 기록 게임 (수업 화면 안 게임 장면) · 열·힘·화학 반응 단원 games.js 와 같은 틀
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
/* ---------- 물질의 구성 1차시 · 원소? 화합물? 혼합물? (확신 걸기: 확신 1·2·3을 걸고 답. 맞히면 +건 수, 틀리면 −(건 수 − 1)) ----------
   문제: 입자 모형 보고 가려내기 · 설명 읽고 가려내기. 풀이는 답한 뒤에만 보임. 60초, 연습 2문제. 그림 도구는 el1-core.js(window.EL1) */
const WHICH_STAT = { e: 0, c: 0, m: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="which"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="which"] .ghud,.gm[data-game="which"] .ghud *{font-size:30px!important}.gm[data-game="which"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="which"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="which"] .gnote{font-size:24px}.gm[data-game="which"] .gside .small{font-size:23px}' +
    '.gm[data-game="which"] .gb{min-height:68px;font-size:26px}.gm[data-game="which"].playing .ghow{display:none}' +
    '#sc-game[data-game="which"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="which"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const WHICH = { gate: true, id: 'which', title: '원소? 화합물? 혼합물?', link: '1차시 물질을 이루는 성분',
  how: '① 확신 1·2·3 가운데 하나를 걸어요. ② 원소·화합물·혼합물 가운데 골라요. 맞히면 건 만큼 얻고, 틀리면 (건 수 − 1)점을 잃어요. 같은 색·글자는 같은 종류의 원자예요. 첫 두 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 확실할 때 크게 걸어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 원자 2개가 붙어 있어서 화합물을 골랐어요. 다음에는 개수 말고 종류를 세어 볼래요.',
  POOL: [
    { m: 'O2', a: 0 }, { m: 'H2', a: 0 }, { m: 'S', a: 0 }, { m: 'Cu', a: 0 }, { m: 'Fe', a: 0 },
    { m: 'H2O', a: 1 }, { m: 'CO2', a: 1 }, { m: 'CH4', a: 1 }, { m: 'NaCl', a: 1 },
    { m: 'mixHO', a: 2 }, { m: 'mixCuS', a: 2 }, { m: 'mixWO', a: 2 },
    { t: ['어떤 방법으로도', '더 다른 물질로 분해되지 않아요.'], a: 0 },
    { t: ['전류를 흘렸더니 분해되어', '두 가지 물질이 되었어요.'], a: 1 },
    { t: ['철 가루와 황 가루를 섞었어요.', '자석을 대면 철 가루만 붙어요.'], a: 2 },
    { t: ['탄소와 산소가 결합해', '새로운 성질의 물질이 되었어요.'], a: 1 },
    { t: ['소금을 물에 녹였어요.', '물을 날리면 소금이 다시 남아요.'], a: 2 },
    { t: ['순수한 금 덩어리예요.', '금 원자 한 종류뿐이에요.'], a: 0 }
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); },
  bet(i) { return { x: 300 + i * 190, y: 424, w: 170, h: 70 }; },
  ans(i) { return { x: 20 + i * 358, y: 516, w: 344, h: 88 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box({ x: 150, y: 190, w: 800, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('원소? 화합물? 혼합물?', 550, 298, 740, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !WHICH._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in WHICH_STAT) WHICH_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신을 먼저 걸어요.' : '확신을 먼저 걸고 답을 골라요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (WHICH._pracDone) return; WHICH._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.stake = 0;
    if (this.prac) { this.Q = this.POOL[this.round === 1 ? 0 : 6]; return; }
    if (!this.bag.length) { this.bag = this.POOL.slice(); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } }
    this.Q = this.bag.pop();
  },
  answer(i) {
    if (!this.stake) { msg('먼저 확신 1·2·3 가운데 하나를 걸어요.', 'no'); return; }
    const Q = this.Q, ok = i === Q.a, add = ok ? this.stake : -(this.stake - 1);
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else WHICH_STAT['ecm'[Q.a]]++; }
    this.res = { ok, i }; this.pause = ok ? 2.2 : 4;
    const why = ['원소예요. 한 종류의 원자뿐이에요.', '화합물이에요. 두 가지 이상의 원소가 결합했어요.', '혼합물이에요. 결합하지 않고 섞여만 있어요.'][Q.a];
    msg((ok ? '정답! +' + this.stake + '점 ' : '아쉬워요' + (add ? ' ' + add + '점. ' : '. ')) + why, ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.bet(i))) { this.stake = i + 1; return; }
    for (let i = 0; i < 3; i++) if (hit(this.ans(i))) { this.answer(i); return; }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const Q = this.Q; if (!Q) { cx.restore(); return; }
    this.box({ x: 180, y: 70, w: 740, h: 330 }, '#14263c', 'rgba(255,255,255,.4)');
    if (Q.m) { window.EL1.model(cx, Q.m, 550, 235, Q.m === 'S' ? 40 : 38); }
    else Q.t.forEach((s, i) => this.fit(s, 550, 215 + i * 62, 700, 38, '#fff', 800));
    this.fit('확신 걸기', 180, 470, 200, 32, '#ffd60a', 900);
    for (let i = 0; i < 3; i++) { const b = this.bet(i), on = this.stake === i + 1; this.box(b, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#8e8e93'); this.fit((i + 1) + ' 걸기', b.x + b.w / 2, b.y + 46, b.w - 12, 30, on ? '#000' : '#fff', 900); }
    ['원소', '화합물', '혼합물'].forEach((o, i) => { const b = this.ans(i), r = this.res, right = r && i === Q.a, wrong = r && r.i === i && !r.ok; this.box(b, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#0a84ff', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#fff'); this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + o, b.x + b.w / 2, b.y + 57, b.w - 16, 38, '#fff', 900); });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.which = function () {
  const S = WHICH_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '원자의 종류와 결합 여부를 잘 살폈어요.' };
  return { e: { weak: '원소 가려내기', hint: '원자가 몇 개 붙어 있든 종류가 하나면 원소예요.' }, c: { weak: '화합물 가려내기', hint: '서로 다른 원자가 결합해 있으면 화합물이에요.' }, m: { weak: '혼합물 가려내기', hint: '결합하지 않고 섞여만 있으면 혼합물이에요.' } }[top];
};

/* ---------- 물질의 구성 2차시 · 뒤죽박죽 기호 괴물 (반 협동 보스전) ----------
   ▲ 바르게 쓴 기호 · ● 이름 철자를 보고 될 수 있는 기호 · ■ 쓰는 방법·유래, 마지막 한 방 ★ 세 원소를 한꺼번에.
   이름 철자와 이미 쓰는 기호를 화면에 보여 주므로 외우기 게임이 아니다. 60초, 처음 세 문제는 연습. */
const SY_STAT = { write: [0, 0], name: [0, 0], why: [0, 0], fin: [0, 0] };
const SY_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const SY_KIND = ['write', 'name', 'why'];
function SY_Q(kind, seed) {
  let s = (seed * 7919 + 101) % 2147483646 + 1; const R = () => (s = s * 16807 % 2147483647) / 2147483647, I = (n) => Math.floor(R() * n);
  const shuf = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = I(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const make = (good, bad) => { const o = shuf([good].concat(bad)); return { opts: o, ans: o.indexOf(good) }; };
  if (kind === 'write') {
    const e = [['염소', 'Chlorine', 'Cl'], ['칼슘', 'Calcium', 'Ca'], ['규소', 'Silicon', 'Si'], ['마그네슘', 'Magnesium', 'Mg'], ['알루미늄', 'Aluminium', 'Al'], ['아연', 'Zinc', 'Zn'], ['헬륨', 'Helium', 'He'], ['망가니즈', 'Manganese', 'Mn'], ['네온', 'Neon', 'Ne'], ['아르곤', 'Argon', 'Ar']][I(10)];
    const a = e[2];
    return Object.assign({ kind, big: e[0] + '  ' + e[1], q: '원소 기호를 바르게 쓴 것은?', sub: '대문자와 소문자를 살펴요', why: '첫 글자는 대문자, 둘째 글자는 소문자예요.', hint: '어느 글자가 크고 어느 글자가 작아야 할까요?' }, make(a, [a.toUpperCase(), a.toLowerCase(), a[0].toLowerCase() + a[1].toUpperCase()]));
  }
  if (kind === 'name') {
    const e = [['칼슘', 'Calcium', 'Ca', ['C', 'Cr'], 'C는 탄소가 쓰고 있어요'], ['염소', 'Chlorine', 'Cl', ['C', 'Ca'], 'C는 탄소, Ca는 칼슘이 쓰고 있어요'], ['규소', 'Silicon', 'Si', ['S', 'Sa'], 'S는 황이 쓰고 있어요'],
      ['네온', 'Neon', 'Ne', ['N', 'Na'], 'N은 질소가 쓰고 있어요'], ['알루미늄', 'Aluminium', 'Al', ['Au', 'Ar'], 'Au는 금이 쓰고 있어요'], ['구리', 'Cuprum (라틴어)', 'Cu', ['C', 'Co'], 'C는 탄소가 쓰고 있어요'],
      ['철', 'Ferrum (라틴어)', 'Fe', ['F', 'Ir'], 'F는 플루오린이 쓰고 있어요'], ['헬륨', 'Helium', 'He', ['H', 'Ha'], 'H는 수소가 쓰고 있어요'], ['마그네슘', 'Magnesium', 'Mg', ['Ng', 'Mk'], '첫 글자부터 살펴요']][I(9)];
    return Object.assign({ kind, big: e[0] + '  ' + e[1], q: '이 원소의 기호가 될 수 있는 것은?', sub: e[4], why: '첫 글자를 대문자로, 겹치면 이름 속 글자를 덧붙여요.', hint: '이름에 있는 글자인지, 이미 쓰는 기호는 아닌지 봐요.' }, make(e[2], e[3]));
  }
  if (kind === 'why') {
    const e = [['원소 기호를 쓰면 좋은 점은?', '나라가 달라도 통해요', ['원소의 색을 알 수 있어요', '원자 크기를 알 수 있어요']],
      ['철의 기호 Fe는 어디에서 왔을까?', '라틴어 이름 Ferrum', ['우리말 이름 철', '영어 이름 iron']],
      ['금의 기호 Au는 어디에서 왔을까?', '라틴어 이름 Aurum', ['영어 이름 gold', '우리말 이름 금']],
      ['첫 글자가 같은 원소는 어떻게 구별할까?', '소문자를 하나 덧붙여요', ['글자를 크게 써요', '숫자를 붙여요']],
      ['지금처럼 알파벳을 쓰자고 한 사람은?', '베르셀리우스', ['돌턴', '연금술사']],
      ['돌턴이 원소를 나타낸 방법은?', '원 안에 무늬나 글자', ['알파벳 두 글자', '숫자']],
      ['둘째 글자는 어떻게 정해질까?', '세계가 함께 약속해요', ['쓰는 사람 마음대로', '나라마다 따로']]][I(7)];
    return Object.assign({ kind, big: '', q: e[0], sub: '알맞은 것을 골라요', why: '원소 기호는 세계가 함께 쓰는 약속이에요.', hint: '기호를 왜, 어떻게 정했는지 떠올려요.' }, make(e[1], e[2]));
  }
  const g = [['탄소', 'Carbon', 'C'], ['칼슘', 'Calcium', 'Ca'], ['염소', 'Chlorine', 'Cl']];
  const txt = (f) => g.map((e, i) => f(e[2], i)).join(' · ');
  return Object.assign({ kind: 'fin', big: 'Carbon · Calcium · Chlorine', q: '탄소 · 칼슘 · 염소 순서로 모두 바른 것은?', sub: '한 글자라도 틀리면 안 돼요', why: 'C, Ca, Cl — 대문자 하나, 덧붙인 글자는 소문자예요.', hint: '둘째 글자의 크기를 하나씩 봐요.' },
    make(txt((a) => a), [txt((a) => a.toUpperCase()), txt((a) => a.toLowerCase())]));
}
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="sym"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="sym"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const SYG = { gate: true, id: 'sym', n: 2, title: '뒤죽박죽 기호 괴물', link: '2차시 원소를 나타내는 약속',
  how: '반 전체가 글자를 뒤섞는 기호 괴물과 싸워요. 이름의 철자를 보고 알맞은 답을 눌러요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 급해서 CL을 눌렀어요. 둘째 글자는 작게 쓴다는 걸 먼저 확인할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !SYG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !SYG._hooked) { SYG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== SYG._lastHp) { SYG._lastHp = h; SYG._fresh = true; } }); }
    SYG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 알맞은 답을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.sel = -1; } } if (this.fbT > 0) this.fbT -= dt;
      if (SYG._fresh) { SYG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 기호 괴물을 물리쳤어요!' : '기호 괴물 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (SYG._pracDone) return; SYG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : SY_KIND[(this.team + this.qn) % 3];
    let q, n = 0; do { q = SY_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0) + n * 977); n++; } while (kind !== 'fin' && this.q && q.q + q.big === this.q.q + this.q.big && n < 8);
    this.q = q; this.qn++; this.sel = -1; },
  btn(i) { const n = this.q.opts.length; if (this.q.kind === 'fin' || this.q.kind === 'why') return { x: 140, y: 318 + i * 94, w: 820, h: 82 }; const w = (1068 - (n - 1) * 16) / n; return { x: 16 + i * (w + 16), y: 424, w, h: 150 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = SY_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.1; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('기호 괴물을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 1.3; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    const g = cx.createRadialGradient(-12, -16, 4, 0, 0, 56); g.addColorStop(0, '#c9a7ff'); g.addColorStop(1, '#5a2f9e'); cx.fillStyle = g; cx.beginPath();
    for (let i = 0; i <= 24; i++) { const a = i / 24 * 6.2832, r = 46 + Math.sin(a * 5 + t * 3) * 6; cx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } cx.fill();
    cx.fillStyle = '#fff'; [-15, 15].forEach((a) => { cx.beginPath(); cx.arc(a, -10, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-13, 13].forEach((a) => { cx.beginPath(); cx.arc(a, -8, 5, 0, 6.2832); cx.fill(); });
    cx.strokeStyle = '#1c1c1e'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(-18, 18); cx.quadraticCurveTo(0, 6, 18, 18); cx.stroke();
    cx.fillStyle = '#ffd60a'; cx.font = '900 24px Pretendard Variable, sans-serif'; cx.textAlign = 'center';
    [['a', -52, -28], ['B', 52, -22], ['c', 46, 40]].forEach((l, i) => cx.fillText(l[0], l[1], l[2] + Math.sin(t * 3 + i * 2) * 5)); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; SY_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 112); cx.scale(.62, .62); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '기호 괴물을 물리쳤어요!' : '기호 괴물' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; SY_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { SY_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    const list = q.kind === 'fin' || q.kind === 'why';
    text(q.q, 550, list ? 228 : 214, '#fff', 36, 'center'); text(q.sub, 550, list ? 280 : 262, '#ffd60a', 28, 'center');
    if (!list) { cx.fillStyle = '#16253a'; SY_RR(140, 290, 820, 110, 16); cx.fill(); text(q.big, 550, 362, '#cfe0ff', 48, 'center'); }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel;
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      cx.fillStyle = bg; SY_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      text(q.opts[i] + (this.fb && this.fb.ok && i === q.ans ? ' ✓' : ''), bt.x + bt.w / 2, bt.y + (list ? 54 : 102), '#fff', list ? 36 : 72, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.sym = function () {
  const nm = { write: '대·소문자 쓰기', name: '이름에서 기호 찾기', why: '쓰는 까닭과 유래', fin: '한꺼번에 확인' },
    tip = { write: '첫 글자는 대문자, 둘째 글자는 소문자예요.', name: '이름 속 글자인지, 이미 쓰는 기호는 아닌지 봐요.', why: '세계 공통의 약속이라는 점을 떠올려요.', fin: '기호를 한 글자씩 천천히 확인해요.' };
  let worst = null, wr = 0; Object.keys(SY_STAT).forEach((k) => { const s = SY_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '기호 쓰는 약속을 잘 살폈어요.' };
};

/* ---------- 물질의 구성 3차시 · 비밀 화학식 수사대 (사건 추리: 증거 카드를 적게 열고 화학식 알아맞히기) ----------
   후보 식 6개, 증거 3장: 들어 있는 원소 / 알갱이 하나의 원자 수 / 산소 원자 수.
   후보가 하나로 좁혀질 만큼 열고 맞히면 5 − 연 장수, 근거가 모자란데 맞히면 1점, 틀리면 −1. 60초, 첫 사건은 연습.
   입자 모형은 답한 뒤에만 보임. 그림 도구는 el3-core.js(EL3) */
const FM_STAT = { elem: [0, 0], count: [0, 0], oxy: [0, 0] };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="formula"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="formula"] .ghud,.gm[data-game="formula"] .ghud *{font-size:30px!important}.gm[data-game="formula"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="formula"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="formula"] .gnote{font-size:24px}.gm[data-game="formula"] .gside .small{font-size:23px}' +
    '.gm[data-game="formula"] .gb{min-height:68px;font-size:26px}.gm[data-game="formula"].playing .ghow{display:none}' +
    '#sc-game[data-game="formula"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="formula"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const FM_LIST = { H2: '수소 기체', N2: '질소 기체', O2: '산소 기체', O3: '오존', H2O: '물', H2O2: '과산화 수소', CO: '일산화 탄소', CO2: '이산화 탄소', CH4: '메테인', NH3: '암모니아', HCl: '염화 수소', SO2: '이산화 황', NO2: '이산화 질소' };
const FM_ELEM = { H: '수소', C: '탄소', N: '질소', O: '산소', S: '황', Cl: '염소' };
const FM_KEY = ['elem', 'count', 'oxy'];
const FM_TITLE = { elem: '① 들어 있는 원소', count: '② 원자는 모두', oxy: '③ 산소 원자는' };
function fmCount(f) { const p = f.match(/[A-Z][a-z]?|\d+/g), o = {}; for (let i = 0; i < p.length; i++) if (!/\d/.test(p[i])) o[p[i]] = /\d/.test(p[i + 1] || '') ? +p[i + 1] : 1; return o; }
const fmEv = (f, k) => { const o = fmCount(f); return k === 'elem' ? Object.keys(o).map((e) => FM_ELEM[e]).sort().join(', ') : k === 'count' ? Object.values(o).reduce((a, b) => a + b, 0) + '개' : (o.O || 0) + '개'; };
const FORMULA = { gate: true, id: 'formula', title: '비밀 화학식 수사대', link: '3차시 물질을 기호로 나타내기',
  how: '① 비밀 물질은 후보 여섯 개 중 하나예요(알갱이 하나를 조사해요). ② 증거 카드를 눌러 열어요(적게 열수록 점수가 커요). ③ 알맞은 화학식을 골라요. 첫 사건은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 꼭 필요한 증거만 골라 열면 커요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 원소만 보고 골랐더니 H₂O와 H₂O₂가 헷갈렸어요. 원자 수까지 확인할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); },
  cardB(i) { return { x: 20 + i * 357, y: 176, w: 346, h: 130 }; },
  ansB(i) { return { x: 20 + (i % 3) * 357, y: 340 + Math.floor(i / 3) * 128, w: 346, h: 116 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box(190, 190, 720, 240, '#08101a', '#ffd60a');
    this.fit('비밀 화학식 수사대', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !FORMULA._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in FM_STAT) FM_STAT[k] = [0, 0]; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.last = ''; this.next(); msg(this.prac ? '연습이에요(기록 없음). 증거를 열고 식을 골라요.' : '후보를 갈라 주는 증거부터 열어요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (FORMULA._pracDone) return; FORMULA._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  /* 후보 6개: 답 + 원소가 같거나 원자 수가 같은 것을 먼저 넣어 증거를 골라 열게 함 */
  next() {
    this.round++; this.res = null; this.open = {};
    const all = Object.keys(FM_LIST), mix = (a) => a.map((v) => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map((v) => v[1]);
    let ans; do { ans = this.prac ? 'H2O' : all[Math.floor(Math.random() * all.length)]; } while (!this.prac && ans === this.last);
    this.last = ans; this.ans = ans;
    const near = mix(all.filter((f) => f !== ans && (fmEv(f, 'elem') === fmEv(ans, 'elem') || fmEv(f, 'count') === fmEv(ans, 'count')))).slice(0, 4);
    const rest = mix(all.filter((f) => f !== ans && !near.includes(f)));
    this.cand = mix([ans].concat(near, rest).slice(0, 6));
  },
  left1() { return this.cand.filter((f) => FM_KEY.every((k) => !this.open[k] || fmEv(f, k) === fmEv(this.ans, k))); },
  answer(i) {
    const ok = this.cand[i] === this.ans, n = Object.keys(this.open).length, en = this.left1().length === 1;
    const add = ok ? (en ? 5 - n : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++;
      if (!ok) { const p = this.cand[i], bad = FM_KEY.find((k) => fmEv(p, k) !== fmEv(this.ans, k)) || 'count'; FM_STAT[bad][1]++; } }
    this.res = { ok, i, add }; this.pause = ok ? 2.6 : 4;
    const why = FM_LIST[this.ans] + ': ' + fmEv(this.ans, 'elem') + ' · 원자 ' + fmEv(this.ans, 'count');
    msg(ok ? (en ? '해결! +' + add + '점 ' : '맞았지만 증거가 모자라요. +1점 ') + why : '아쉬워요. ' + why, ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.ans || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.cardB(i))) { this.open[FM_KEY[i]] = true; return; }
    for (let i = 0; i < 6; i++) if (hit(this.ansB(i))) { this.answer(i); return; }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.ans) { cx.restore(); return; }
    const E = window.EL3, r = this.res;
    this.fit(r ? '비밀 물질은 ' + FM_LIST[this.ans] : '비밀 물질의 화학식은?', r ? 420 : 550, 122, r ? 660 : 900, 46, '#ffd60a', 900);
    if (r) E.mol(cx, this.ans, 900, 112, 28);
    for (let i = 0; i < 3; i++) {
      const b = this.cardB(i), key = FM_KEY[i], on = r || this.open[key];
      this.box(b.x, b.y, b.w, b.h, on ? '#22344c' : '#0a84ff', on ? '#7fa2cc' : '#fff');
      this.fit(FM_TITLE[key], b.x + b.w / 2, b.y + 46, b.w - 24, 30, '#fff', 900);
      this.fit(on ? fmEv(this.ans, key) : '눌러서 열기', b.x + b.w / 2, b.y + 98, b.w - 24, 34, on ? '#ffd60a' : '#e4f0ff', 800);
    }
    for (let i = 0; i < 6; i++) {
      const b = this.ansB(i), f = this.cand[i], right = r && f === this.ans, wrong = r && r.i === i && !r.ok;
      this.box(b.x, b.y, b.w, b.h, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#2c2c2e', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#8e8e93');
      E.form(cx, f, b.x + b.w / 2, b.y + 76, 62, '#fff');
      if (right || wrong) this.fit(right ? '✓' : '✗', b.x + 40, b.y + 72, 50, 44, '#fff', 900);
    }
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.formula = function () {
  const S = FM_STAT, top = Object.keys(S).sort((a, b) => S[b][1] - S[a][1])[0];
  if (!S[top][1]) return { hint: '원소의 종류와 원자 수를 잘 읽었어요.' };
  return { elem: { weak: '원소의 종류 읽기', hint: '원소 기호가 어떤 원소인지 하나씩 확인해요. C는 탄소, Cl은 염소예요.' }, count: { weak: '원자 수 세기', hint: '작은 숫자는 바로 앞 원소의 원자 수예요. 숫자가 없으면 1개예요.' }, oxy: { weak: '산소 원자 수 읽기', hint: 'O 바로 뒤의 숫자를 확인해요. 숫자가 없으면 1개예요.' } }[top];
};

/* ---------- 물질의 구성 4차시 · 원자 조립 조준 (손맛 조준: 단추를 꾹 눌러 양성자·전자를 넣고 손을 떼어 멈춤) ----------
   주문(원소 이름 / 원자핵의 전하 / 전자 수)에 맞는 원자를 만듦. 핵심 관계: 원소 = 양성자 수, 원자는 양성자 수 = 전자 수.
   알갱이는 5개씩 줄지어 들어가 세어 볼 수 있고, 숫자는 [완성] 뒤에만 보임. 다시 누르면 그 알갱이는 처음부터.
   어긋난 개수 합이 0 이면 5점 · 1 이면 3점 · 2 면 1점. 5점이 아니면 한 번 더(−1점). 60초, 첫 주문은 연습. 그림 도구는 el4-core.js(EL4) */
const AT_STAT = { name: 0, charge: 0, elec: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="atomaim"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="atomaim"] .ghud,.gm[data-game="atomaim"] .ghud *{font-size:30px!important}.gm[data-game="atomaim"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="atomaim"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="atomaim"] .gnote{font-size:24px}.gm[data-game="atomaim"] .gside .small{font-size:23px}' +
    '.gm[data-game="atomaim"] .gb{min-height:68px;font-size:26px}.gm[data-game="atomaim"].playing .ghow{display:none}' +
    '#sc-game[data-game="atomaim"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="atomaim"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const AT_EL = ['', '수소', '헬륨', '리튬', '베릴륨', '붕소', '탄소', '질소', '산소', '플루오린', '네온'];
const ATOMG = { gate: true, id: 'atomaim', title: '원자 조립 조준', link: '4차시 원자의 구조',
  how: '① 주문을 읽어요. ② [양성자] 단추를 꾹 눌러 넣고 알맞은 때 손을 떼요. ③ [전자]도 똑같이 넣어요. ④ [완성]을 눌러요. 첫 주문은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 주문과 똑같이 만들수록 커요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 전자 수를 주문의 양성자 수와 다르게 넣었어요. 원자는 두 수가 같으니 먼저 양성자 수부터 정할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 3; cx.stroke(); },
  holdB(i) { return { x: 20 + i * 374, y: 420, w: 360, h: 112 }; },
  goBtn() { return { x: 768, y: 420, w: 312, h: 112 }; },
  nextBtns() { return [{ x: 768, y: 420, w: 312, h: 54 }, { x: 768, y: 480, w: 312, h: 54 }]; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box({ x: 190, y: 190, w: 720, h: 240 }, '#08101a', '#ffd60a'); this.fit('원자 조립 조준', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !ATOMG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in AT_STAT) AT_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.lastZ = 0; this.next(); msg(this.prac ? '연습이에요(기록 없음). 단추를 꾹 눌러 봐요.' : '주문을 읽고 꾹 눌러요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now;
      if (this.hold >= 0) { this.t += dt; const rate = Math.min(6, 2.2 + this.t * 1.1); this.acc += dt * rate; while (this.acc >= 1 && this.v[this.hold] < 12) { this.acc -= 1; this.v[this.hold]++; } }
      if (this.res && this.res.wait > 0) { this.res.wait -= dt; if (this.res.wait <= 0) { if (this.prac) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac && !this.res) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '완성한 원자 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (ATOMG._pracDone) return; ATOMG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.hold = -1; this.v = [0, 0]; this.tries = 0; this.got = 0;
    let z; do { z = 2 + Math.floor(Math.random() * 9); } while (z === this.lastZ);
    if (this.prac) z = 3; this.lastZ = z; this.z = z;
    this.kind = this.prac ? 'name' : ['name', 'charge', 'elec'][(this.round + Math.floor(Math.random() * 2)) % 3];
  },
  order() { const z = this.z; return this.kind === 'name' ? AT_EL[z] + ' 원자를 만들어 주세요' : this.kind === 'charge' ? '원자핵의 전하가 +' + z + '인 원자' : '전자가 ' + z + '개인 원자'; },
  judge() {
    if (!this.v[0] && !this.v[1]) { msg('먼저 단추를 꾹 눌러 알갱이를 넣어요.', 'no'); return; }
    const d = Math.abs(this.v[0] - this.z) + Math.abs(this.v[1] - this.z), pts = d === 0 ? 5 : d === 1 ? 3 : d === 2 ? 1 : 0;
    this.tries++; const val = this.tries > 1 ? Math.max(0, pts - 1) : pts, add = Math.max(0, val - this.got); this.got += add;
    const retry = !this.prac && this.tries < 2 && pts < 5;
    if (!this.prac) { this.score += add; if (!retry) { if (this.got) this.hit++; } if (pts < 5) AT_STAT[this.kind]++; }
    this.res = { pts, add, retry, wait: retry ? 0 : pts === 5 ? 2.4 : 4 };
    msg(pts === 5 ? AT_EL[this.z] + ' 원자 완성! +' + add + '점' : (pts ? '아깝다 +' + add + '점. ' : '') + '양성자 수 = 전자 수 = ' + this.z, pts === 5 ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.z) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    if (this.res) { if (this.res.retry) { const [a, b] = this.nextBtns(); if (hit(a)) { this.res = null; msg('다시 넣어요.', ''); } else if (hit(b)) { if (this.got) this.hit++; this.next(); msg(''); } } return; }
    for (let i = 0; i < 2; i++) if (hit(this.holdB(i))) { this.hold = i; this.t = 0; this.acc = .7; this.v[i] = 0; return; }
    if (hit(this.goBtn())) this.judge();
  },
  up() { this.hold = -1; },
  draw() {
    const k = this.k(), A = window.EL4; cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    hud(this.prac ? '연습 · 기록 없음' : '주문 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.z || !A) { cx.restore(); return; }
    this.box({ x: 150, y: 58, w: 800, h: 74 }, '#22344c', '#ffd60a'); this.fit('주문 : ' + this.order(), 550, 108, 770, 40, '#ffd60a', 900);
    for (let i = 0; i < 2; i++) {
      const x = 20 + i * 550;
      this.box({ x, y: 146, w: 510, h: 260 }, 'rgba(255,255,255,.05)', i ? '#4aa8ee' : '#e8735f');
      this.fit((i ? '전자 (−)' : '양성자 (+) · 원자핵') + (this.res ? '  ' + this.v[i] + '개' : ''), x + 255, 184, 480, 30, i ? '#9fd3ff' : '#ff9d8f', 900);
      for (let j = 0; j < this.v[i]; j++) { const col = j % 5, row = Math.floor(j / 5); A.bead(cx, i ? 'e' : 'p', x + 121 + col * 67, 224 + row * 58, i ? 22 : 26); }
      if (this.res && this.v[i] !== this.z) this.fit('주문은 ' + this.z + '개', x + 255, 398, 480, 26, '#ffd60a', 900);
    }
    for (let i = 0; i < 2; i++) { const b = this.holdB(i); this.box(b, this.hold === i ? '#3a4d70' : '#1d2a40', i ? '#4aa8ee' : '#e8735f'); this.fit(i ? '전자 넣기' : '양성자 넣기', b.x + b.w / 2, b.y + 52, b.w - 16, 38, this.res ? '#77808e' : '#fff', 900); this.fit('꾹 누르기', b.x + b.w / 2, b.y + 92, b.w - 16, 26, '#cfe0ff', 700); }
    if (!this.res) { this.box(this.goBtn(), '#0a84ff'); this.fit('완성!', 924, 491, 280, 42, '#fff', 900); }
    else if (this.res.retry) this.nextBtns().forEach((b, i) => { this.box(b, i ? '#2c2c2e' : '#0a84ff'); this.fit(i ? '다음 주문' : '한 번 더 (−1점)', b.x + b.w / 2, b.y + 38, b.w - 16, 28, '#fff', 900); });
    else { this.box(this.goBtn(), this.res.pts === 5 ? '#1f7a44' : '#5a3030'); this.fit(this.res.pts === 5 ? '완성! +' + this.res.add : AT_EL[this.z] + ' 원자는', 924, 468, 290, 34, '#fff', 900); this.fit(this.res.pts === 5 ? AT_EL[this.z] + ' 원자' : '+' + this.z + ' 와 −' + this.z, 924, 512, 290, 32, '#fff', 800); }
    this.fit('양성자 수 표', 550, 562, 300, 24, 'rgba(255,255,255,.65)', 800);
    for (let z = 2; z <= 10; z++) this.fit(AT_EL[z] + ' ' + z, 70 + (z - 2) * 120, 601, 116, 26, '#cfe0ff', 800);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.atomaim = function () {
  const S = AT_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '원자를 정확하게 조립했어요.' };
  return { name: { weak: '원소와 양성자 수 잇기', hint: '아래 표에서 원소의 양성자 수를 먼저 찾아요. 전자도 같은 수예요.' }, charge: { weak: '원자핵의 전하', hint: '양성자 하나가 +1이에요. 원자핵이 +6이면 양성자 6개, 전자 6개예요.' }, elec: { weak: '전자 수에서 양성자 수 찾기', hint: '원자는 전기적으로 중성이라 양성자 수와 전자 수가 같아요.' } }[top];
};

/* ---------- 물질의 구성 5차시 · 빈칸 주소 확신 걸기 (확신 1·2·3을 걸고 빈 표의 칸을 누름. 맞히면 +건 수, 틀리면 −(건 수 − 1)) ----------
   단서: 원자 번호 / ○주기 ○족 / 어떤 원소와 같은 족. 핵심 관계: 원자 번호 차례로 놓기, 가로줄 = 주기, 세로줄 = 족. 60초, 연습 2문제. 표는 el5-core.js(EL5) */
const PT_STAT = { n: 0, a: 0, g: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="ptable"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="ptable"] .ghud,.gm[data-game="ptable"] .ghud *{font-size:30px!important}.gm[data-game="ptable"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="ptable"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="ptable"] .gnote{font-size:24px}.gm[data-game="ptable"] .gside .small{font-size:23px}' +
    '.gm[data-game="ptable"] .gb{min-height:68px;font-size:26px}.gm[data-game="ptable"].playing .ghow{display:none}' +
    '#sc-game[data-game="ptable"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="ptable"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const PTABLE = { gate: true, id: 'ptable', title: '빈칸 주소 확신 걸기', link: '5차시 원소를 배치한 표',
  how: '① 단서를 읽어요. ② 확신 1·2·3 가운데 하나를 걸어요. ③ 빈 표에서 그 원소의 칸을 눌러요. 맞히면 건 만큼 얻고, 틀리면 (건 수 − 1)점을 잃어요. 첫 두 문제는 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 확실할 때 크게 걸어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 3~12번째 세로줄의 빈 곳을 세지 않아서 틀렸어요. 다음에는 2·3주기는 2족 다음이 13족인 것을 먼저 볼래요.',
  POOL: [
    { k: 'n', z: 4 }, { k: 'n', z: 7 }, { k: 'n', z: 9 }, { k: 'n', z: 12 }, { k: 'n', z: 14 }, { k: 'n', z: 16 }, { k: 'n', z: 18 }, { k: 'n', z: 20 },
    { k: 'a', z: 2 }, { k: 'a', z: 6 }, { k: 'a', z: 8 }, { k: 'a', z: 11 }, { k: 'a', z: 15 }, { k: 'a', z: 17 }, { k: 'a', z: 26 }, { k: 'a', z: 35 },
    { k: 'g', z: 11, f: 3 }, { k: 'g', z: 19, f: 3 }, { k: 'g', z: 17, f: 9 }, { k: 'g', z: 18, f: 10 }, { k: 'g', z: 12, f: 4 }, { k: 'g', z: 16, f: 8 }
  ],
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 14); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); },
  tb() { return { x: 64, y: 190, cw: 56.5, ch: 76, max: 36 }; },
  bet(i) { return { x: 330 + i * 190, y: 508, w: 170, h: 66 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box({ x: 150, y: 190, w: 800, h: 240 }, 'rgba(6,10,16,.95)', '#ffd60a'); this.fit('빈칸 주소 확신 걸기', 550, 298, 740, 62, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !PTABLE._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in PT_STAT) PT_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.bag = [];
    this.next(); msg(this.prac ? '연습이에요(기록 없음). 확신을 먼저 걸어요.' : '확신을 먼저 걸고 칸을 눌러요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '맞힌 문제 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (PTABLE._pracDone) return; PTABLE._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.stake = 0;
    if (this.prac) { this.Q = this.POOL[this.round === 1 ? 1 : 11]; return; }
    if (!this.bag.length) { this.bag = this.POOL.slice(); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)), t = this.bag[i]; this.bag[i] = this.bag[j]; this.bag[j] = t; } }
    this.Q = this.bag.pop();
  },
  clue() {
    const P = window.EL5, Q = this.Q, q = P.pos(Q.z);
    return Q.k === 'n' ? '원자 번호 ' + Q.z + '번 원소의 칸은?' : Q.k === 'a' ? q.p + '주기 ' + q.g + '족 원소의 칸은?' : '원자 번호 ' + Q.f + '번과 같은 족, ' + q.p + '주기 원소의 칸은?';
  },
  answer(z) {
    if (!this.stake) { msg('먼저 확신 1·2·3 가운데 하나를 걸어요.', 'no'); return; }
    const P = window.EL5, Q = this.Q, ok = z === Q.z, add = ok ? this.stake : -(this.stake - 1);
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else PT_STAT[Q.k]++; }
    this.res = { ok, z }; this.pause = ok ? 2.2 : 4;
    msg((ok ? '정답! +' + this.stake + '점 ' : '아쉬워요' + (add ? ' ' + add + '점. ' : '. ')) + Q.z + '번 ' + P.KO[Q.z - 1] + ' · ' + P.addr(Q.z), ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.Q || this.res) return; const p = this.p(e), P = window.EL5, hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 3; i++) if (hit(this.bet(i))) { this.stake = i + 1; return; }
    const z = P.hitCell(p.x, p.y, this.tb(), 36); if (z) this.answer(z);
  },
  draw() {
    const k = this.k(), P = window.EL5; cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.beginPath(); cx.rect(0, 0, 1100, 619); cx.clip();
    hud(this.prac ? '연습 · 기록 없음' : '문제 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const Q = this.Q, r = this.res, tb = this.tb(); if (!Q || !P) { cx.restore(); return; }
    this.box({ x: 120, y: 62, w: 860, h: 76 }, '#22344c', '#ffd60a'); this.fit(this.clue(), 550, 113, 830, 40, '#ffd60a', 900);
    P.table(cx, { x: tb.x, y: tb.y, cw: tb.cw, ch: tb.ch, max: 36, sym: false, col: (z) => r && z === Q.z ? ['#1f7a44', '#7cf29a', '#fff'] : r && z === r.z && !r.ok ? ['#8a2f2a', '#ffb4a8', '#fff'] : ['#1c2d45', 'rgba(255,255,255,.55)', '#fff'] });
    for (let g = 1; g <= 18; g++) this.fit(String(g), tb.x + (g - .5) * tb.cw, 176, tb.cw - 4, 24, 'rgba(255,255,255,.8)', 800);
    for (let p = 1; p <= 4; p++) this.fit(p + '주기', 32, tb.y + (p - .5) * tb.ch + 8, 60, 23, 'rgba(255,255,255,.8)', 800);
    this.fit('족 →', 32, 176, 60, 23, '#9fd3ff', 800);
    if (r) { const c = P.cellXY(Q.z, tb); this.fit(P.SYM[Q.z - 1], c.x + tb.cw / 2, c.y + tb.ch / 2 + 10, tb.cw - 8, 30, '#fff', 900); }
    this.fit('확신 걸기', 200, 552, 200, 32, '#ffd60a', 900);
    for (let i = 0; i < 3; i++) { const b = this.bet(i), on = this.stake === i + 1; this.box(b, on ? '#ffd60a' : '#2c2c2e', on ? '#fff' : '#8e8e93'); this.fit((i + 1) + ' 걸기', b.x + b.w / 2, b.y + 44, b.w - 12, 30, on ? '#000' : '#fff', 900); }
    this.fit(r ? (r.ok ? '✓ 맞았어요' : '✓ 초록 칸이 정답') : this.stake ? '이제 칸을 눌러요' : '먼저 확신을 걸어요', 990, 552, 200, 26, r && r.ok ? '#7cf29a' : '#fff', 800);
    this.fit('1·2·3주기의 빈 곳에는 원소가 없어요', 550, 606, 700, 23, 'rgba(255,255,255,.55)', 700);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.ptable = function () {
  const S = PT_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '원소의 자리를 정확하게 찾았어요.' };
  return { n: { weak: '원자 번호로 자리 세기', hint: '1번부터 차례로 세고, 2·3주기는 2족 다음이 13족이에요.' }, a: { weak: '주기와 족 읽기', hint: '주기는 가로줄, 족은 세로줄이에요.' }, g: { weak: '같은 족 찾기', hint: '먼저 주어진 원소의 세로줄을 찾고, 그 줄에서 주기를 따라 가요.' } }[top];
};

/* ---------- 물질의 구성 6차시 · 원소 X의 가족 찾기 (사건 추리: 증거를 적게 열고 1족 / 18족 / 둘 다 아님 고르기) ----------
   증거 4장: 겉모습 · 물에 넣으면 · 다른 물질과 만나면 (값 1) · 주기율표 자리 (값 2). 근거가 충분하면 5 − 연 값, 모자란데 맞히면 1점, 틀리면 −1. 60초, 첫 사건은 연습.
   수소는 1족 칸이지만 성질이 달라 후보에서 뺌. 표는 el5-core.js(EL5) */
const KN_STAT = { a: 0, b: 0, c: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="kin"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="kin"] .ghud,.gm[data-game="kin"] .ghud *{font-size:30px!important}.gm[data-game="kin"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="kin"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="kin"] .gnote{font-size:24px}.gm[data-game="kin"] .gside .small{font-size:23px}' +
    '.gm[data-game="kin"] .gb{min-height:68px;font-size:26px}.gm[data-game="kin"].playing .ghow{display:none}' +
    '#sc-game[data-game="kin"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="kin"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const KN_A = ['은백색 광택의 무른 고체', '기체(수소)가 생겨요', '산소·물과 활발히 반응'], KN_B = ['색이 없는 기체', '새 기체가 생기지 않아요', '거의 반응하지 않아요'];
const KN_X = [
  ['리튬', 'a', 3].concat(KN_A), ['나트륨', 'a', 11].concat(KN_A), ['칼륨', 'a', 19].concat(KN_A), ['루비듐', 'a', 37].concat(KN_A),
  ['헬륨', 'b', 2].concat(KN_B), ['네온', 'b', 10].concat(KN_B), ['아르곤', 'b', 18].concat(KN_B), ['크립톤', 'b', 36].concat(KN_B),
  ['철', 'c', 26, '은회색의 단단한 고체', '새 기체가 바로 생기지 않아요', '산소와 반응해 녹슬어요'],
  ['구리', 'c', 29, '붉은색 광택의 고체', '새 기체가 생기지 않아요', '가열하면 산소와 반응해요'],
  ['알루미늄', 'c', 13, '은백색 광택의 단단한 고체', '새 기체가 바로 생기지 않아요', '산소와 반응해 겉에 막이 생겨요'],
  ['산소', 'c', 8, '색이 없는 기체', '새 기체가 생기지 않아요', '물질이 타는 것을 도와요'],
  ['탄소(숯)', 'c', 6, '검은색 고체', '새 기체가 생기지 않아요', '태우면 산소와 반응해요'],
  ['황', 'c', 16, '노란색 고체', '새 기체가 생기지 않아요', '태우면 산소와 반응해요']
];
const KN_TITLE = ['겉모습', '물에 넣으면', '다른 물질과', '표의 자리'], KN_ANS = ['a', 'b', 'c'], KN_NAME = { a: '1족 (리튬과 한 가족)', b: '18족 (헬륨과 한 가족)', c: '둘 다 아니에요' };
const KIN = { gate: true, id: 'kin', title: '원소 X의 가족 찾기', link: '6차시 닮은 원소 찾기',
  how: '① 원소 X의 증거 카드를 눌러 열어요(적게 열수록 점수가 커요. 표의 자리는 두 장 값). ② 1족, 18족, 둘 다 아님 가운데 골라요. 첫 사건은 연습이에요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 갈라 주는 증거를 골라 열어요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 색 없는 기체만 보고 18족이라 했는데 산소였어요. 반응하는지도 확인할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(x, y, w, h, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(x, y, w, h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 2.5; cx.stroke(); },
  /* 문장을 두 줄로 */
  two(s, x, y, mw, px, col) { cx.font = '800 ' + px + 'px "Pretendard Variable",Pretendard,sans-serif'; if (cx.measureText(s).width <= mw) return this.fit(s, x, y + px * .6, mw, px, col); const w = s.split(' '); let i = 1; while (i < w.length - 1 && cx.measureText(w.slice(0, i + 1).join(' ')).width <= cx.measureText(s).width / 2 + px) i++; this.fit(w.slice(0, i).join(' '), x, y, mw, px, col); this.fit(w.slice(i).join(' '), x, y + px * 1.3, mw, px, col); },
  cardB(i) { return { x: 20 + i * 268, y: 142, w: 256, h: 250 }; },
  ansB(i) { return { x: 20 + i * 357, y: 440, w: 346, h: 140 }; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box(190, 190, 720, 240, '#08101a', '#ffd60a');
    this.fit('원소 X의 가족 찾기', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !KIN._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in KN_STAT) KN_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.pause = 0; this.last = null; this.next(); msg(this.prac ? '연습이에요(기록 없음). 증거를 열고 가족을 골라요.' : '갈라 주는 증거부터 열어요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(1, (now - last) / 1000); last = now;
      if (this.res) { this.pause -= dt; if (this.pause <= 0) { if (this.prac) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); finish(this.score, '해결한 사건 ' + this.hit + '개'); return false; } }
      this.draw(); });
  },
  endPrac() { if (KIN._pracDone) return; KIN._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.open = {};
    let x; do { const c = KN_ANS[Math.floor(Math.random() * 3)], l = KN_X.filter((v) => v[1] === c); x = l[Math.floor(Math.random() * l.length)]; } while (x === this.last);
    this.X = this.prac ? KN_X[5] : x; this.last = this.X;
  },
  enough() { if (this.open[3]) return true; const l = KN_X.filter((v) => [0, 1, 2].every((i) => !this.open[i] || v[3 + i] === this.X[3 + i])); return Object.keys(this.open).length > 0 && l.every((v) => v[1] === this.X[1]); },
  answer(c) {
    const ok = c === this.X[1], cost = Object.keys(this.open).reduce((a, i) => a + (+i === 3 ? 2 : 1), 0), en = this.enough();
    const add = ok ? (en ? Math.max(1, 5 - cost) : 1) : -1;
    if (!this.prac) { this.score = Math.max(0, this.score + add); if (ok) this.hit++; else KN_STAT[this.X[1]]++; }
    this.res = { ok, c }; this.pause = ok ? 2.6 : 4;
    msg((ok ? (en ? '해결! +' + add + '점 ' : '맞았지만 증거가 모자라요. +1점 ') : '아쉬워요. ') + this.X[0] + ' → ' + KN_NAME[this.X[1]], ok ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.X || this.res) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    for (let i = 0; i < 4; i++) if (hit(this.cardB(i))) { this.open[i] = true; return; }
    for (let i = 0; i < 3; i++) if (hit(this.ansB(i))) { this.answer(KN_ANS[i]); return; }
  },
  draw() {
    const k = this.k(); cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    hud(this.prac ? '연습 · 기록 없음' : '사건 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    const X = this.X, r = this.res, P = window.EL5; if (!X || !P) { cx.restore(); return; }
    this.fit(r ? '원소 X는 ' + X[0] + ' (원자 번호 ' + X[2] + ')' : '원소 X는 어느 가족일까?', 550, 112, 1000, 46, '#ffd60a', 900);
    for (let i = 0; i < 4; i++) {
      const b = this.cardB(i), on = r || this.open[i];
      this.box(b.x, b.y, b.w, b.h, on ? '#22344c' : '#0a84ff', on ? '#7fa2cc' : '#fff');
      this.fit(KN_TITLE[i] + (i === 3 ? ' (2장 값)' : ''), b.x + b.w / 2, b.y + 48, b.w - 20, 29, '#fff', 900);
      if (!on) this.fit('눌러서 열기', b.x + b.w / 2, b.y + 150, b.w - 24, 30, '#e4f0ff', 800);
      else if (i < 3) this.two(X[3 + i], b.x + b.w / 2, b.y + 126, b.w - 20, 27, '#ffd60a');
      else { const q = P.pos(X[2]); P.table(cx, { x: b.x + 11, y: b.y + 72, cw: 13, ch: 14, sym: false, gap: 3, col: (z) => z === X[2] ? ['#ffd60a', '#fff', '#000'] : ['#3a5478', 'rgba(255,255,255,.2)', '#fff'] }); this.fit(q.p + '주기 ' + q.g + '족', b.x + b.w / 2, b.y + 232, b.w - 24, 27, '#ffd60a', 800); }
    }
    this.fit('가족을 골라요', 550, 424, 500, 28, '#9fd3ff', 800);
    KN_ANS.forEach((c, i) => {
      const b = this.ansB(i), right = r && c === X[1], wrong = r && r.c === c && !r.ok;
      this.box(b.x, b.y, b.w, b.h, right ? '#1f7a44' : wrong ? '#8a2f2a' : '#2c2c2e', right ? '#7cf29a' : wrong ? '#ffb4a8' : '#8e8e93');
      this.fit((right ? '✓ ' : wrong ? '✗ ' : '') + ['1족', '18족', '둘 다 아니에요'][i], b.x + b.w / 2, b.y + (i < 2 ? 68 : 86), b.w - 24, i < 2 ? 50 : 38, '#fff', 900);
      if (i < 2) this.fit(i ? '헬륨과 한 가족' : '리튬과 한 가족', b.x + b.w / 2, b.y + 114, b.w - 24, 27, 'rgba(255,255,255,.75)', 700);
    });
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.kin = function () {
  const S = KN_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '증거로 원소의 가족을 잘 가려냈어요.' };
  return { a: { weak: '1족 알아보기', hint: '무른 은백색 금속이고 물에서 수소가 생기는지 확인해요.' }, b: { weak: '18족 알아보기', hint: '색 없는 기체라고 모두 18족은 아니에요. 거의 반응하지 않는지 확인해요.' }, c: { weak: '닮은 것과 다른 것 가르기', hint: '겉모습이 비슷해도 반응하는 모습이 다를 수 있어요.' } }[top];
};

/* ---------- 물질의 구성 7차시 · 전자 먹보를 잡아라 (반 협동 보스전) ----------
   ▲ 알갱이 구별 · ● 전자를 잃고 얻으면 · ■ 기호에서 전자 수, 마지막 한 방 ★ 모형을 기호로. 양성자·전자 수를 보여 주므로 외우기 게임이 아니다.
   이온 자료·전하는 el7-core.js 의 EL7.IONS 에서 계산. 60초, 처음 세 문제는 연습. */
const EA_STAT = { kind: [0, 0], move: [0, 0], read: [0, 0], fin: [0, 0] };
const EA_RR = (x, y, w, h, r) => { cx.beginPath(); cx.roundRect(x, y, w, h, r); };
const EA_KIND = ['kind', 'move', 'read'];
function EA_Q(kind, seed) {
  let s = (seed * 7919 + 101) % 2147483646 + 1; const R = () => (s = s * 16807 % 2147483647) / 2147483647, I = (n) => Math.floor(R() * n);
  const shuf = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = I(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const make = (good, bad) => { const o = shuf([good].concat(bad)); return { opts: o, ans: o.indexOf(good) }; };
  const K = window.EL7, keys = ['Li', 'O', 'F', 'Na', 'Mg', 'Cl'], k = keys[I(6)], v = K.IONS[k], q = K.charge(k), n = Math.abs(q);
  if (kind === 'kind') {
    const G = [['원자가 하나씩 따로 있는 물질은?', ['헬륨', '네온', '아르곤'], ['산소', '물', '염화 나트륨', '이산화 탄소']],
      ['분자로 이루어진 물질은?', ['산소', '물', '오존', '이산화 탄소'], ['헬륨', '아르곤', '염화 나트륨', '염화 칼슘']],
      ['이온으로 이루어진 물질은?', ['염화 나트륨', '염화 칼슘', '탄산 칼슘'], ['헬륨', '산소', '물', '이산화 탄소']]][I(3)];
    const bad = shuf(G[2].slice()).slice(0, 2);
    return Object.assign({ kind, q: G[0], sub: '알갱이의 모습을 떠올려요', why: '원자, 분자, 이온을 구별해요.', hint: '원자가 붙어 있는지, 전하를 띠는지 떠올려요.' }, make(G[1][I(G[1].length)], bad));
  }
  if (kind === 'move') {
    return Object.assign({ kind, q: v.atom + ' 원자가 전자 ' + n + '개를 ' + (q > 0 ? '잃으면?' : '얻으면?'), sub: '전자는 (−)전하를 띠어요', big: v.atom + ' 원자  ·  양성자 ' + v.p + '개, 전자 ' + v.p + '개',
      why: q > 0 ? '전자를 잃으면 (+)전하를 띠어요.' : '전자를 얻으면 (−)전하를 띠어요.', hint: '(−)를 잃었나요, 얻었나요? 몇 개인가요?' }, make([k, q], [[k, -q], [k, q > 0 ? (n === 1 ? 2 : 1) : (n === 1 ? -2 : -1)]]));
  }
  if (kind === 'read') {
    return Object.assign({ kind, q: '이 이온의 전자는 몇 개일까?', sub: '원자일 때 전자는 ' + v.p + '개였어요', ion: [k, q], why: (q > 0 ? '전자를 ' + n + '개 잃어서 ' : '전자를 ' + n + '개 얻어서 ') + v.e + '개예요.', hint: '(+)는 전자를 잃은 것, (−)는 얻은 것이에요.' },
      make(v.e + '개', [(v.p + q) + '개', v.p + '개']));
  }
  return Object.assign({ kind: 'fin', q: '이 모형을 기호로 나타내면?', sub: '', model: [v.p, v.e], why: '전자 수와 양성자 수의 차이가 전하예요.', hint: '원자핵의 (+) 수와 전자 수를 견줘요.' },
    make([k, q], [[k, -q], [k, q > 0 ? (n === 1 ? 2 : 1) : (n === 1 ? -2 : -1)]]));
}
(function () { const st = document.createElement('style'); st.textContent = '#sc-game[data-game="eat"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="eat"] .lvb .board{padding:6px 20px}'; document.head.appendChild(st); })();
const EATG = { gate: true, id: 'eat', n: 7, title: '전자 먹보를 잡아라', link: '7차시 알갱이와 전하',
  how: '반 전체가 전자를 훔치는 전자 먹보와 싸워요. 알갱이의 모습과 전자 수를 따져 알맞은 답을 눌러요. 맞히면 보스 체력이 줄고, 틀리면 조금 회복돼요. 체력이 거의 없어지면 「마지막 한 방」이 나와요. 60초 동안 풀어요.',
  note: '기록 기준: 60초 동안 맞힌 점수예요(마지막 한 방 2점). 높을수록 위예요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) 전자를 잃으면 (−)라고 눌렀어요. 잃는 것이 (−)라서 (+)가 남는다고 먼저 생각할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip" style="min-height:64px;font-size:24px">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  net() { const B = window.BOSSNET; return !this.prac && B && B.live && B.cfg ? B : null; },
  init() {
    this.prac = !EATG._pracDone; CTL.innerHTML = this.ui(); this.bind();
    const B = this.net();
    this.team = B ? B.team % 3 : Math.floor(Math.random() * 3); this.seed = B ? B.cfg.seed : Math.floor(Math.random() * 1e6);
    this.qn = 0; this.pts = 0; this.okN = 0; this.noN = 0; this.left = 60; this.t = 0; this.lock = 0; this.fb = null; this.fbT = 0; this.pend = 0;
    this.loc = { hit: 0, miss: 0, fhit: 0, max: this.prac ? 3 : 14, fin: this.prac ? 1 : 3 }; this.wasBeat = false;
    if (B && !EATG._hooked) { EATG._hooked = true; B.on(() => { const h = B.hp ? B.hp.hp + ':' + B.hp.beat : ''; if (h !== EATG._lastHp) { EATG._lastHp = h; EATG._fresh = true; } }); }
    EATG._fresh = false; this.round = (used | 0) + (this.prac ? 0 : 1); this.newQ();
    msg(this.prac ? '연습이에요(기록 없음). 알맞은 답을 눌러요.' : (B ? '반 보스전 시작!' : '혼자 하는 보스전이에요.'), '');
    loop((dt) => { if (this.done) return false; this.t += dt; if (this.lock > 0) { this.lock -= dt; if (this.lock <= 0 && this.fb && !this.fb.ok) { this.fb = null; this.sel = -1; } } if (this.fbT > 0) this.fbT -= dt;
      if (EATG._fresh) { EATG._fresh = false; this.pend = 0; }
      if (!this.prac) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.draw(); const b = this.boss();
        finish(this.pts, '맞힘 ' + this.okN + '개 · 틀림 ' + this.noN + '개 · ' + (b.hp <= 0 ? '반이 전자 먹보을 물리쳤어요!' : '전자 먹보 체력 ' + b.hp + ' 남음')); return false; } }
      if (this.fb && this.fb.ok && this.fbT <= 0) { this.fb = null; this.newQ(); }
      this.draw(); });
  },
  endPrac() { if (EATG._pracDone) return; EATG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 보스전이에요.', 'ok'); setTimeout(() => start(), 700); },
  boss() { const B = this.net();
    if (B) { const h = B.hp || { hp: B.cfg.max, max: B.cfg.max, fin: B.cfg.fin, beat: 0 }; return { hp: h.beat ? 0 : Math.max(0, h.hp - this.pend), max: h.max, fin: h.fin, live: true }; }
    const L = this.loc, ord = Math.min(L.max, Math.max(L.fin, L.max - L.hit + Math.floor(L.miss / 2))); return { hp: Math.max(0, ord - L.fhit), max: L.max, fin: L.fin, live: false }; },
  newQ() { const b = this.boss(), fin = b.hp > 0 && b.hp <= b.fin, kind = fin ? 'fin' : EA_KIND[(this.team + this.qn) % 3];
    let q, n = 0; do { q = EA_Q(kind, this.seed + this.round * 1000 + this.qn * 7 + this.team * 131 + (this.prac ? 50000 : 0) + n * 977); n++; } while (kind !== 'fin' && this.q && q.q + q.opts[q.ans] === this.q.q + this.q.opts[this.q.ans] && n < 8);
    this.q = q; this.qn++; this.sel = -1; },
  btn(i) { const n = this.q.opts.length; if (this.q.kind === 'kind') return { x: 140, y: 318 + i * 94, w: 820, h: 82 }; const w = (1068 - (n - 1) * 16) / n; return { x: 16 + i * (w + 16), y: 424, w, h: 150 }; },
  down(e) { if (this.done || this.lock > 0 || (this.fb && this.fb.ok)) return; const p = pt(e), k = W / 1100, x = p.x / k, y = p.y / k;
    for (let i = 0; i < this.q.opts.length; i++) { const b = this.btn(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) { this.pick(i); return; } } },
  pick(i) { const q = this.q, good = i === q.ans, fin = q.kind === 'fin', st = EA_STAT[q.kind]; this.sel = i;
    if (good) { st[0]++; this.okN++; if (!this.prac) this.pts += fin ? 2 : 1;
      if (this.net()) { this.net().hit(true, fin); this.pend++; } else if (fin) this.loc.fhit++; else this.loc.hit++;
      this.fb = { ok: true }; this.fbT = 1.1; msg('정답! ' + q.why, 'ok');
      const b = this.boss(); if (b.hp <= 0 && !this.wasBeat) { this.wasBeat = true; msg('전자 먹보을 물리쳤어요! 시간이 남으면 계속 풀어 점수를 모아요.', 'ok'); }
      if (this.prac && this.okN >= 3) setTimeout(() => this.endPrac(), 1000); }
    else { st[1]++; this.noN++; if (this.net()) this.net().hit(false, fin); else this.loc.miss++;
      this.fb = { ok: false }; this.lock = 1.3; msg('아쉬워요. 힌트: ' + q.hint, 'no'); } },
  monster(x, y, t) { const wob = Math.sin(t * 2.4) * 3; cx.save(); cx.translate(x, y + wob);
    const g = cx.createRadialGradient(-12, -16, 4, 0, 0, 56); g.addColorStop(0, '#ffd3a1'); g.addColorStop(1, '#c2541b'); cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, 50, 0, 6.2832); cx.fill();
    cx.fillStyle = '#3a1206'; const m = 14 + Math.sin(t * 5) * 7; cx.beginPath(); cx.ellipse(0, 18, 26, m, 0, 0, 6.2832); cx.fill();
    cx.fillStyle = '#fff'; [-17, 17].forEach((a) => { cx.beginPath(); cx.arc(a, -16, 11, 0, 6.2832); cx.fill(); });
    cx.fillStyle = '#1c1c1e'; [-15, 15].forEach((a) => { cx.beginPath(); cx.arc(a, -14, 5, 0, 6.2832); cx.fill(); });
    [0, 1, 2].forEach((i) => { const p = (t * .5 + i / 3) % 1; window.EL4.bead(cx, 'e', (i - 1) * 40 * (1 - p) + 70 * (1 - p), 18 - 20 * (1 - p) * (i - 1), 9); }); cx.restore(); },
  draw() { const k = W / 1100; cx.clearRect(0, 0, W, H); cx.save(); cx.scale(k, k);
    cx.fillStyle = '#0d1520'; cx.fillRect(0, 0, 1100, 619);
    const q = this.q; if (!q) { cx.restore(); return; }
    const b = this.boss(), f = b.max ? b.hp / b.max : 0, fin = b.hp > 0 && b.hp <= b.fin;
    cx.fillStyle = b.hp <= 0 ? 'rgba(48,209,88,.22)' : fin ? 'rgba(255,159,10,.2)' : 'rgba(255,255,255,.07)'; EA_RR(16, 66, 1068, 92, 16); cx.fill();
    if (b.hp > 0) { cx.save(); cx.translate(80, 112); cx.scale(.62, .62); this.monster(0, 0, this.t); cx.restore(); }
    text(b.hp <= 0 ? '전자 먹보을 물리쳤어요!' : '전자 먹보' + (b.live ? ' · 반 보스' : this.prac ? ' · 연습' : ''), 146, 100, b.hp <= 0 ? '#30d158' : '#fff', 26, 'left');
    cx.fillStyle = '#3a3a3c'; EA_RR(146, 114, 700, 24, 12); cx.fill(); cx.fillStyle = fin ? '#ff9f0a' : '#ff453a'; if (f > 0) { EA_RR(146, 114, Math.max(14, 700 * f), 24, 12); cx.fill(); }
    text('체력 ' + b.hp + ' / ' + b.max, 866, 134, '#e5e5ea', 22, 'left');
    if (fin) text('마지막 한 방!', 1068, 100, '#ff9f0a', 24, 'right'); else if (b.live) text(['가 ▲', '나 ●', '다 ■'][this.team] + ' 모둠', 1068, 100, '#a1a1a8', 22, 'right');
    const list = q.kind === 'kind', K = window.EL7;
    text(q.q, 550, list ? 228 : 206, '#fff', 36, 'center');
    if (q.sub) text(q.sub, 550, list ? 280 : 250, '#ffd60a', 28, 'center');
    if (q.big) { cx.fillStyle = '#16253a'; EA_RR(140, 290, 820, 106, 16); cx.fill(); text(q.big, 550, 355, '#cfe0ff', 36, 'center'); }
    if (q.ion) { cx.fillStyle = '#16253a'; EA_RR(360, 276, 380, 132, 16); cx.fill(); K.ionText(cx, 550, 374, q.ion[0], q.ion[1], 84, '#fff'); }
    if (q.model) { K.particle(cx, 390, 312, q.model[0], q.model[1], 100, this.t); text('양성자 ' + q.model[0] + '개', 530, 296, '#ff9d8f', 32, 'left'); text('전자 ' + q.model[1] + '개', 530, 352, '#9fd3ff', 32, 'left'); }
    for (let i = 0; i < q.opts.length; i++) { const bt = this.btn(i), isS = i === this.sel, o = q.opts[i];
      let bg = 'rgba(255,255,255,.12)', bd = 'rgba(255,255,255,.3)';
      if (this.fb && isS) { bg = this.fb.ok ? 'rgba(48,209,88,.45)' : 'rgba(255,69,58,.4)'; bd = this.fb.ok ? '#30d158' : '#ff453a'; }
      cx.fillStyle = bg; EA_RR(bt.x, bt.y, bt.w, bt.h, 18); cx.fill(); cx.strokeStyle = bd; cx.lineWidth = 3; cx.stroke();
      if (Array.isArray(o)) K.ionText(cx, bt.x + bt.w / 2, bt.y + 102, o[0], o[1], 68, '#fff'); else text(o, bt.x + bt.w / 2, bt.y + (list ? 54 : 100), '#fff', list ? 36 : 60, 'center');
      if (this.fb && this.fb.ok && i === q.ans) text('✓', bt.x + bt.w - 46, bt.y + (list ? 54 : 48), '#30d158', 40, 'center'); }
    if (!this.prac) { cx.fillStyle = '#3a3a3c'; cx.fillRect(16, 606, 1068, 8); cx.fillStyle = this.left < 10 ? '#FF453A' : '#0A84FF'; cx.fillRect(16, 606, 1068 * this.left / 60, 8); }
    cx.restore();
    hud(this.prac ? '<b>연습</b> · 기록에 남지 않아요' : '<b>남은 시간 ' + Math.ceil(this.left) + '초</b>', this.prac ? '맞힌 문제 <b>' + this.okN + '</b>/3' : '내 점수 <b>' + this.pts + '</b>');
  } };
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.eat = function () {
  const nm = { kind: '알갱이 구별', move: '전자를 잃고 얻기', read: '기호에서 전자 수 읽기', fin: '모형을 기호로' },
    tip = { kind: '원자가 붙어 있는지, 전하를 띠는지 떠올려요.', move: '전자를 잃으면 (+), 얻으면 (−)예요.', read: '(+)는 그만큼 전자가 줄고, (−)는 늘어요.', fin: '양성자 수와 전자 수의 차이를 세어요.' };
  let worst = null, wr = 0; Object.keys(EA_STAT).forEach((k) => { const s = EA_STAT[k]; if (s[1] && s[1] / (s[0] + s[1]) >= wr) { wr = s[1] / (s[0] + s[1]); worst = k; } });
  return worst ? { weak: nm[worst], hint: tip[worst] } : { hint: '전자가 오가는 것을 잘 따졌어요.' };
};

/* ---------- 물질의 구성 8차시 · 이온 택배 배달 (손맛 조준: 전극을 정하고 전원 단추를 꾹 눌러 이온을 옮기고, 손을 떼어 배달 칸에 세움) ----------
   핵심 관계: 양이온은 (−)극 쪽, 음이온은 (+)극 쪽. 전하가 없는 설탕 분자는 [안 움직여요].
   칸 가운데 3점 · 칸 안 2점. 빗나가면 한 번 더(많아야 2점). 60초, 처음 두 건은 연습. 알갱이 모형은 el8-core.js(EL8.ion). 빠르기·거리는 과장. */
const PORT_STAT = { pos: 0, neg: 0, zero: 0 };
(function () {
  const st = document.createElement('style');
  st.textContent = '.gm[data-game="port"]:not(.gfull) .gst{width:1290px;height:724px}' +
    '.gm[data-game="port"] .ghud,.gm[data-game="port"] .ghud *{font-size:30px!important}.gm[data-game="port"] .ghud b{font-size:34px!important}' +
    '.gm[data-game="port"] .gside{font-size:28px;max-height:724px;gap:16px}.gm[data-game="port"] .gnote{font-size:24px}.gm[data-game="port"] .gside .small{font-size:23px}' +
    '.gm[data-game="port"] .gb{min-height:68px;font-size:26px}.gm[data-game="port"].playing .ghow{display:none}' +
    '#sc-game[data-game="port"] .lvb[data-k="board"]{left:120px!important;top:956px!important;width:1290px!important}#sc-game[data-game="port"] .lvb .board{padding:6px 20px}';
  document.head.appendChild(st);
})();
const PORTG = { gate: true, id: 'port', title: '이온 택배 배달', link: '8차시 이온의 이동',
  how: '① 알갱이의 전하를 봐요. ② 어느 쪽을 (+)극으로 할지 골라요. ③ [전원]을 꾹 누르면 움직이고, 손을 떼면 멈춰요. 배달 칸에 세워요. 움직이지 않는 알갱이는 [안 움직여요]를 눌러요.',
  note: '기록 기준: 60초 동안 모은 점수예요. 배달 칸 가운데에 세울수록 커요.',
  better: 'high', fmt: (v) => v + '점',
  ph: '예) (−)전하를 띤 염화 이온인데 가는 쪽을 (−)극으로 골랐어요. 음이온은 (+)극 쪽이니 배달 칸 쪽을 (+)로 정할래요.',
  ui() { return this.prac ? '<button class="gb gh" data-r="skip">연습 건너뛰기</button>' : ''; },
  bind() { const b = CTL.querySelector('[data-r=skip]'); if (b) b.onclick = () => this.endPrac(); },
  k() { return Math.min(W / 1100, H / 619); },
  p(e) { const q = pt(e), k = this.k(); return { x: (q.x - (W - 1100 * k) / 2) / k, y: (q.y - (H - 619 * k) / 2) / k }; },
  fit(s, x, y, mw, px, col, wt) { let p = px; const f = () => { cx.font = (wt || 800) + ' ' + p + 'px "Pretendard Variable",Pretendard,sans-serif'; }; f(); while (p > 14 && cx.measureText(s).width > mw) { p--; f(); } cx.fillStyle = col || '#fff'; cx.textAlign = 'center'; cx.fillText(s, x, y); },
  box(b, fill, line) { cx.fillStyle = fill; cx.beginPath(); cx.roundRect(b.x, b.y, b.w, b.h, 16); cx.fill(); cx.strokeStyle = line || '#fff'; cx.lineWidth = 3; cx.stroke(); },
  polB(i) { return { x: 20 + i * 242, y: 430, w: 228, h: 108 }; },
  powerB() { return { x: 510, y: 430, w: 330, h: 108 }; },
  zeroB() { return { x: 854, y: 430, w: 226, h: 108 }; },
  nextBtns() { return [{ x: 510, y: 430, w: 330, h: 108 }, { x: 854, y: 430, w: 226, h: 108 }]; },
  cover() {
    cx.clearRect(0, 0, W, H); const k = this.k(); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    this.box({ x: 190, y: 190, w: 720, h: 240 }, '#08101a', '#ffd60a'); this.fit('이온 택배 배달', 550, 298, 660, 66, '#fff', 900); this.fit('시작하기를 누르면 시간이 흘러요', 550, 378, 660, 34, '#ffd60a', 800); cx.restore();
  },
  init() {
    this.prac = !PORTG._pracDone; if (this.prac) { CTL.innerHTML = this.ui(); this.bind(); } else { CTL.innerHTML = ''; for (const k in PORT_STAT) PORT_STAT[k] = 0; }
    this.score = 0; this.hit = 0; this.left = 60; this.round = 0; this.bag = []; this.key = ''; this.next(); msg(this.prac ? '연습이에요(기록 없음). 전극을 먼저 골라요.' : '전극을 고르고 꾹 눌러요.', '');
    let last = performance.now();
    loop(() => { if (this.done) return false; const now = performance.now(), dt = Math.min(.1, (now - last) / 1000); last = now; this.clock += dt;
      if (this.hold) { this.t += dt; const q = window.EL8.ION[this.key].q; if (q) { const toPlus = q < 0, dir = (toPlus ? 1 : -1) * (this.plus === 1 ? 1 : -1); this.x = Math.max(110, Math.min(990, this.x + dir * Math.min(250, 70 + this.t * 130) * dt)); } }
      if (this.res && this.res.wait > 0) { this.res.wait -= dt; if (this.res.wait <= 0) { if (this.prac && this.round >= 2) { this.endPrac(); return false; } this.next(); msg(''); } }
      else if (!this.prac && !this.res) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.done = true; this.hold = false; this.draw(); finish(this.score, '배달 성공 ' + this.hit + '건'); return false; } }
      this.draw(); });
  },
  endPrac() { if (PORTG._pracDone) return; PORTG._pracDone = true; this.done = true; cancelAnimationFrame(raf); msg('연습 끝! 이제 본 게임이에요.', 'ok'); setTimeout(() => start(), 700); },
  next() {
    this.round++; this.res = null; this.hold = false; this.x = 550; this.plus = -1; this.tries = 0; this.clock = 0;
    if (!this.bag.length) { const a = ['Na', 'Cl', 'Cu', 'MnO4', 'K', 'NO3', 'SO4', 'Ca']; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } a.splice(1 + Math.floor(Math.random() * 3), 0, 'Sugar'); this.bag = a; }
    let k = this.bag.shift(); if (k === this.key) k = this.bag.shift(); if (this.prac) k = this.round === 1 ? 'Cu' : 'Cl'; this.key = k;
    this.side = Math.random() < .5 ? -1 : 1; this.tx = 550 + this.side * (210 + Math.floor(Math.random() * 130));
  },
  finishTry(pts) {
    this.tries++; const val = this.tries > 1 ? Math.min(2, pts) : pts, retry = !this.prac && this.tries < 2 && val === 0, q = window.EL8.ION[this.key].q;
    if (!this.prac) { this.score += val; if (val) this.hit++; if (!val) PORT_STAT[q > 0 ? 'pos' : q < 0 ? 'neg' : 'zero']++; }
    this.res = { pts: val, retry, wait: retry ? 0 : val ? 2 : 3.6 };
    const why = q > 0 ? '(+)전하를 띤 이온은 (−)극 쪽으로 가요.' : q < 0 ? '(−)전하를 띤 이온은 (+)극 쪽으로 가요.' : '설탕 분자는 전하가 없어 어느 극으로도 쏠리지 않아요.';
    msg((val === 3 ? '딱 가운데! +3점. ' : val ? '배달 성공 +' + val + '점. ' : '아쉬워요. ') + why, val ? 'ok' : 'no');
  },
  down(e) {
    if (this.done || !this.key) return; const p = this.p(e), hit = (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
    if (this.res) { if (this.res.retry) { const [a, b] = this.nextBtns(); if (hit(a)) { this.res = null; this.x = 550; this.plus = -1; msg('전극부터 다시 골라요.', ''); } else if (hit(b)) { this.next(); msg(''); } } return; }
    for (let i = 0; i < 2; i++) if (hit(this.polB(i))) { this.plus = i; msg(''); return; }
    if (hit(this.powerB())) { if (this.plus < 0) { msg('먼저 어느 쪽을 (+)극으로 할지 골라요.', 'no'); return; } this.hold = true; this.t = 0; return; }
    if (hit(this.zeroB())) this.finishTry(window.EL8.ION[this.key].q === 0 ? 3 : 0);
  },
  up() {
    if (!this.hold) return; this.hold = false;
    if (window.EL8.ION[this.key].q === 0) { msg('전원을 켜도 한쪽으로 가지 않네요.', ''); return; }
    if (Math.abs(this.x - 550) < 8) return;
    const d = Math.abs(this.x - this.tx); this.finishTry(d <= 28 ? 3 : d <= 72 ? 2 : 0);
  },
  draw() {
    const k = this.k(), M = window.EL8; cx.clearRect(0, 0, W, H); cx.save(); cx.translate((W - 1100 * k) / 2, (H - 619 * k) / 2); cx.scale(k, k);
    hud(this.prac ? '연습 · 기록 없음' : '배달 <b>' + this.round + '</b> · 점수 <b>' + this.score + '</b>점', this.prac ? '' : '남은 시간 <b>' + Math.ceil(this.left) + '</b>초');
    cx.fillStyle = '#0c1824'; cx.fillRect(0, 0, 1100, 619);
    if (!this.key || !M) { cx.restore(); return; }
    const d = M.ION[this.key];
    this.box({ x: 80, y: 60, w: 940, h: 76 }, '#22344c', '#ffd60a'); this.fit('주문 : ' + d.n + ' → ' + (this.side < 0 ? '왼쪽' : '오른쪽') + ' 배달 칸', 550, 111, 900, 40, '#ffd60a', 900);
    this.box({ x: 20, y: 156, w: 1060, h: 254 }, 'rgba(90,160,240,.14)', 'rgba(200,225,255,.6)');
    for (let i = 0; i < 14; i++) M.water(cx, 120 + (i * 191) % 860, 186 + (i * 67) % 200 + Math.sin(this.clock * 1.3 + i) * 6, 12);
    cx.fillStyle = 'rgba(255,214,10,.14)'; cx.fillRect(this.tx - 72, 166, 144, 234); cx.fillStyle = 'rgba(255,214,10,.3)'; cx.fillRect(this.tx - 28, 166, 56, 234);
    cx.strokeStyle = '#ffd60a'; cx.lineWidth = 3; cx.setLineDash([10, 8]); cx.strokeRect(this.tx - 72, 166, 144, 234); cx.setLineDash([]);
    this.fit('배달 칸', this.tx, 196, 130, 28, '#ffd60a', 900);
    for (let i = 0; i < 2; i++) { const x = i ? 1038 : 38, on = this.plus >= 0, plus = this.plus === i; cx.fillStyle = '#aeb6c2'; cx.fillRect(x, 190, 24, 190); if (on) this.fit(plus ? '(+)' : '(−)', x + 12, 182, 70, 30, plus ? '#ff9d8f' : '#cfe0ff', 900); }
    const jit = d.q === 0 && this.hold ? Math.sin(this.clock * 7) * 6 : Math.sin(this.clock * 3) * 2;
    M.ion(cx, this.key, this.x + jit, 290 + Math.cos(this.clock * 2.3) * 3, 46);
    this.fit(this.hold ? '전원 켜짐' : '전원 꺼짐', 550, 396, 300, 24, this.hold ? '#ffd60a' : 'rgba(255,255,255,.6)', 800);
    if (!this.res) {
      for (let i = 0; i < 2; i++) { const b = this.polB(i); this.box(b, this.plus === i ? '#8a3b2e' : '#1d2a40', this.plus === i ? '#ffd60a' : '#8d97a5'); this.fit(i ? '오른쪽을' : '왼쪽을', b.x + b.w / 2, b.y + 46, b.w - 16, 32, '#fff', 900); this.fit('(+)극으로', b.x + b.w / 2, b.y + 88, b.w - 16, 32, '#ff9d8f', 900); }
      const pw = this.powerB(); this.box(pw, this.hold ? '#c2541b' : '#0a84ff'); this.fit('전원', pw.x + pw.w / 2, pw.y + 52, pw.w - 16, 40, '#fff', 900); this.fit('꾹 누르기', pw.x + pw.w / 2, pw.y + 90, pw.w - 16, 26, '#fff', 700);
      const z = this.zeroB(); this.box(z, '#2c2c2e'); this.fit('안 움직여요', z.x + z.w / 2, z.y + 66, z.w - 16, 32, '#fff', 900);
    } else if (this.res.retry) this.nextBtns().forEach((b, i) => { this.box(b, i ? '#2c2c2e' : '#0a84ff'); this.fit(i ? '다음 주문' : '한 번 더', b.x + b.w / 2, b.y + 66, b.w - 16, 34, '#fff', 900); });
    else { this.box(this.powerB(), this.res.pts ? '#1f7a44' : '#5a3030'); this.fit(this.res.pts ? '배달 완료 +' + this.res.pts : '배달 실패', 675, 496, 310, 36, '#fff', 900); }
    this.fit('칸 가운데 3점 · 칸 안 2점', 550, 578, 900, 28, 'rgba(255,255,255,.7)', 700);
    this.fit('움직이는 빠르기와 거리는 과장한 모형이에요', 550, 610, 900, 20, 'rgba(255,255,255,.45)', 700);
    cx.restore();
  }
};
window.GAME_REVIEW = window.GAME_REVIEW || {};
window.GAME_REVIEW.port = function () {
  const S = PORT_STAT, top = Object.keys(S).sort((a, b) => S[b] - S[a])[0];
  if (!S[top]) return { hint: '전하를 보고 전극을 잘 정했어요.' };
  return { pos: { weak: '양이온 보내기', hint: '(+)전하를 띤 이온은 (−)극 쪽으로 가요. 가야 할 쪽을 (−)극으로 정해요.' }, neg: { weak: '음이온 보내기', hint: '(−)전하를 띤 이온은 (+)극 쪽으로 가요. 가야 할 쪽을 (+)극으로 정해요.' }, zero: { weak: '전하가 없는 알갱이', hint: '전하가 없으면 어느 극으로도 쏠리지 않아요.' } }[top];
};

const GAMES = { which: WHICH, sym: SYG, formula: FORMULA, atomaim: ATOMG, ptable: PTABLE, kin: KIN, eat: EATG, port: PORTG }; let G = GAMES[root.dataset.game]; if (!G) return;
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
